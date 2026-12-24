# The memory ledger

Verified against: torch 2.14.0, transformers 5.17.0, trl 1.13.0, peft 0.20.0.

## Contents

- [Four terms, four remedies](#four-terms-four-remedies)
- [Bytes per parameter](#bytes-per-parameter)
- [What mixed precision actually costs](#what-mixed-precision-actually-costs)
- [The activation term](#the-activation-term)
- [What each remedy moves](#what-each-remedy-moves)
- [Worked ledgers](#worked-ledgers)
- [What the estimate misses](#what-the-estimate-misses)

## Four terms, four remedies

Estimate a training step from four terms:

```
weights + gradients + optimizer state + activations
```

Answering "we are out of memory" without first saying which
term dominates produces the classic wasted afternoon — halving the batch size
on a run whose optimizer state alone exceeds the card.

`scripts/vram_ledger.py` prints the split and names the dominant term.

## Bytes per parameter

Count resident bytes per **trainable** parameter, excluding scalar step
counters. Inspect the parameter, its gradient and the optimizer state after
one step; a precision flag alone does not identify the row.

| Layout | Weight | Gradient | Adam moments | Separate master | Total |
|---|---|---|---|---|---|
| Native AdamW, fp32 parameters with bf16 autocast | 4 | 4 | 8 | 0 | 16 |
| Native AdamW, explicitly bf16 parameters | 2 | 2 | 4 | 0 | 8 |
| Two-byte parameters and gradients, fp32 master and moments | 2 | 2 | 8 | 4 | 16 |

[verified] `torch.optim.AdamW` initializes both moments like the parameter.
For 3B parameters the first row is 48 GB (~44.7 GiB), the second 24 GB
(~22.4 GiB). Only the former already exceeds a 32 GiB card before activations.
Plain SGD has no moments; momentum adds one buffer.

## What mixed precision actually costs

`bf16=True` enables mixed-precision compute, not a conversion of all stored
tensors. Native autocast can save activation memory while leaving fp32
model state untouched. Loading parameters in bf16 is different: native
AdamW then updates in lower precision, which can round away small updates.
Do not assume a framework maintains a separate fp32 master. [verified]

`scripts/vram_ledger.py` defaults to the first row. For the second pass
`--weight-bytes 2`; add `--fp32-master` only for the third. The activation
estimate assumes two-byte intermediates in all three. Under LoRA the
script assumes trainable parameters have the stored weight dtype (fp32 for
an 8-bit base); check for adapter upcasts and supply the measured trainable
fraction, including adapters in the total count.

bf16 over fp16 for anything above toy scale: bf16 has fp32's exponent range,
so it does not need loss scaling and does not produce the fp16 overflow-to-inf
failure that shows up as a loss that goes NaN in the middle of a long run.
fp16 remains the only option on pre-Ampere hardware. [official]

## The activation term

Activations are what the backward pass needs and the forward pass saved. They
scale with `micro_batch x sequence_length x hidden x layers` — note
`micro_batch`, not effective batch. Gradient accumulation multiplies the
effective batch without touching this term, which is precisely why it is the
first lever when activations dominate.

Two consequences people get wrong:

- **Sequence length is linear here, not quadratic** — with FlashAttention or
  any fused attention kernel the `seq^2` score matrix is never materialised.
  A run that OOMs at 6144 tokens and survives at 3072 is telling you about the
  linear term; if it behaves quadratically, the attention implementation fell
  back to the eager path.
- **Evaluation has its own peak.** An eval pass with the same
  `per_device_eval_batch_size` as training holds activations without needing
  gradients, but the logits tensor over a 128k-token vocabulary at long
  sequence lengths is itself gigabytes. An OOM that only happens at the first
  `eval_steps` boundary is this, not a training-loop problem.

## What each remedy moves

| Remedy | Weights | Grads | Optimizer | Activations |
|---|---|---|---|---|
| LoRA / QLoRA | frozen; QLoRA quantizes the base | adapters | adapters | workload-dependent |
| Gradient checkpointing | — | — | — | large drop, ~30% slower step |
| 8-bit optimizer | — | — | two quantized moments, ~2 bytes total | — |
| ZeRO-1 / FSDP optimizer shard | — | — | / DP | — |
| ZeRO-2 | — | / DP | / DP | — |
| ZeRO-3 / FSDP full shard | / DP | / DP | / DP | — |
| Tensor parallel | / TP | / TP | / TP | / TP |
| Pipeline parallel | / PP | / PP | / PP | / PP (per stage) |
| Smaller micro-batch | — | — | — | linear drop |
| Activation offload to host | — | — | — | large drop, PCIe-bound |

The two rows that surprise people:

- **LoRA does not shrink the weights.** The base model stays resident in full;
  only gradients and optimizer state collapse to the adapter's size. A 70B
  model in bf16 still needs 140 GB of weights under LoRA. QLoRA attacks that
  term separately by keeping the frozen base in 4-bit.
- **Sharding does not shrink activations.** ZeRO and FSDP partition model
  state across the data-parallel group; each rank still computes its own
  micro-batch and stores its own activations. A run whose dominant term is
  activations gets no relief from going to more GPUs with ZeRO-3.

[verified] LoRA `r=16` on `q_proj`/`v_proj` of a 58.07M-parameter Llama leaves
262,144 trainable parameters — 0.45% — so the AdamW state drops from 464 MB to
2.1 MB for fp32 moments. The ratio depends on the architecture, rank and targets.

## Worked ledgers

3B parameters, 28 layers, hidden 3072, AdamW, one GPU, GiB from
`scripts/vram_ledger.py` (layouts in table order above):

| Configuration | Weights | Grads | Optim | Activations | Estimate |
|---|---|---|---|---|---|
| Full FT, fp32 + autocast, micro-batch 2, seq 3072, checkpointing | 11.18 | 11.18 | 22.35 | 1.58 | 46.29 |
| Full FT, explicit bf16, micro-batch 6, seq 6144 | 5.59 | 5.59 | 11.18 | 100.41 | 122.76 |
| LoRA 0.5%, bf16 + master, micro-batch 2, seq 6144, checkpointing | 5.59 | 0.03 | 0.17 | 3.16 | 8.95 |

The first run cannot fit in 32 GiB at any batch size. In the second,
activations dominate; reducing the micro-batch addresses that term.

## What the estimate misses

Terms need not peak together. Real runs can also allocate:

- allocator fragmentation — free memory exists but not contiguously
- NCCL and cuBLAS workspaces, and CUDA graph capture buffers
- the transient full-precision copy created during an optimizer step
- for MoE, token-routing imbalance: the ledger assumes even expert load

Budget 10-20% headroom, and treat "the estimator said it fits" as a reason to
launch, never as a reason to skip reading the first step's memory report.
NVIDIA's own memory estimator carries the same caveat: it excludes
fragmentation, workspace, CUDA graph buffers and dispatcher memory. [official]

<!-- sources: nvidia-skills, hf-skills, trl-docs, pytorch-docs, deepspeed-docs -->
