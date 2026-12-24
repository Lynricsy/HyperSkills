# ml-training 调研记录

> 模板：`templates/research.md`。流程见 `docs/workflow.md`，评分量表见 `docs/skill-standard.md` 第 9 节。

## 调研日期与检索途径

- 调研日期：2026-09-11
- 复核日期：2026-09-11
- 检索途径：
  - `gh api repos/<owner>/<repo>`（已登录账号 Lynricsy，5000 次/小时配额），逐个候选核对
    stars / `pushed_at` / `license.spdx_id`
  - `gh api repos/<o>/<r>/git/trees/<ref>?recursive=1` 列目录，`contents/<path>` 读原文
  - 领域官方组织仓库：`NVIDIA/`、`huggingface/`、`pytorch/`、`vllm-project/`、
    `deepspeedai/`、`EleutherAI/`、`axolotl-ai-cloud/`、`unslothai/`
  - 多技能仓库：`NVIDIA/skills`（339 个 skill）、`huggingface/skills`（26 个）、
    `Orchestra-Research/AI-Research-SKILLs`（22 个分类目录）、`github/awesome-copilot`
- GitHub API 核对方式：`gh api repos/<owner>/<repo> --jq '{stars:.stargazers_count, pushed:.pushed_at, license:.license.spdx_id}'`
- **许可一律实读 LICENSE 正文**，不信 API 的 `spdx_id`：`pytorch/pytorch` 的 API 返回
  `NOASSERTION`，实读为 BSD 3-Clause；`NVIDIA/skills` 无单一 LICENSE，是
  `LICENSE-APACHE` + `LICENSE-CC-BY-4.0` 双许可（README.md 首行 SPDX 头
  `Apache-2.0 AND CC-BY-4.0`）；`huggingface/skills` 的 skill frontmatter 写
  `license: Complete terms in LICENSE.txt`，但仓库内**没有任何 LICENSE.txt**，
  只有根目录一份 Apache-2.0 LICENSE。

## 候选表

评分：权威 0–3 / 新鲜 0–3 / 具体 0–3 / 正确 0–3 / 许可 0–2。总分 ≥8 INCLUDE，5–7 MAYBE，≤4 REJECT。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | NVIDIA/skills `skills/nemo-mbridge-perf-memory-tuning` | https://github.com/NVIDIA/skills | 3257 | 2026-09-11 | Apache-2.0 AND CC-BY-4.0 | OOM 分诊、碎片化、显存构成 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 唯一带实测数字的候选：32×H100 上 TP 4→8 吞吐 -28% 换 3 GB，PP 4→8 -6%，`expandable_segments` 零成本解决同一个 OOM；还自曝了一次把 OOM 修复误记到 VPP 上的错误归因 |
| 2 | NVIDIA/skills `skills/nemo-mbridge-perf-parallelism-strategies` | https://github.com/NVIDIA/skills | 3257 | 2026-09-11 | Apache-2.0 AND CC-BY-4.0 | TP/PP/CP/EP 选型与 GPU 计数 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | `min_gpus = PP * max(TP*CP, EP*ETP)` 并点名否定流行的连乘式；MoE 按 active 参数定 TP 的表 |
| 3 | NVIDIA/skills `skills/nemo-mbridge-perf-activation-recompute` | https://github.com/NVIDIA/skills | 3257 | 2026-09-11 | Apache-2.0 AND CC-BY-4.0 | 选择性重算 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 先分辨"真分配 vs 碎片"（比较 `max_memory_allocated` 与 `max_memory_reserved`），再选重算边界；`mlp` 重算 ~3 GB 换 ~16% 利用率 |
| 4 | NVIDIA/skills `skills/nemo-mbridge-resiliency` | https://github.com/NVIDIA/skills | 3257 | 2026-09-11 | Apache-2.0 AND CC-BY-4.0 | 容错、掉队检测、原地重启 | 3 | 3 | 2 | 3 | 2 | 13 | MAYBE | 内容正确但与 Megatron Bridge / NeMo Run / Slurm 强绑定，可迁移部分只剩"checkpoint 要能恢复"这一句 |
| 5 | huggingface/skills `skills/huggingface-llm-trainer` | https://github.com/huggingface/skills | 11037 | 2026-09-10 | Apache-2.0（见上文裁决） | SFT/DPO/GRPO 全流程 | 3 | 3 | 2 | 3 | 2 | 13 | INCLUDE | 方法选型表与数据格式要求可用；但主体是 HF Jobs 平台操作（`hf_jobs()` MCP、flavor、时薪），不可迁移 |
| 6 | huggingface/skills `skills/trl-training` | https://github.com/huggingface/skills | 11037 | 2026-09-10 | Apache-2.0 | TRL CLI | 3 | 3 | 2 | 3 | 2 | 13 | MAYBE | 覆盖 SFT/DPO/GRPO/KTO/RLOO/Reward 六个 CLI，形式是命令清单；本 skill 用其方法枚举，不抄 CLI |
| 7 | huggingface/skills `skills/huggingface-community-evals` | https://github.com/huggingface/skills | 11037 | 2026-09-10 | Apache-2.0 | 评测（lighteval / inspect） | 3 | 3 | 2 | 3 | 2 | 13 | MAYBE | 有价值的是"用 vLLM 跑评测"的脚本形态；评测方法论部分很薄 |
| 8 | huggingface/skills `skills/hf-mem` | https://github.com/huggingface/skills | 11037 | 2026-09-10 | Apache-2.0 | 权重显存估算 CLI | 3 | 3 | 1 | 3 | 2 | 12 | MAYBE | 只算**推理**加载权重，不含梯度/优化器/激活；确认了"需要一个四项分账工具"这个缺口 |
| 9 | huggingface/skills `skills/huggingface-vision-trainer` | https://github.com/huggingface/skills | 11037 | 2026-09-10 | Apache-2.0 | 视觉模型训练 | 3 | 3 | 2 | 3 | 2 | 13 | REJECT | 范围外：本 skill 聚焦语言模型权重训练，视觉专有流程（SAM2、timm、目标检测）不纳入 |
| 10 | Orchestra `08-distributed-training/pytorch-fsdp2` | https://github.com/Orchestra-Research/AI-Research-SKILLs | 12545 | 2026-06-16 | MIT | FSDP2 契约 | 1 | 2 | 3 | 3 | 2 | 11 | INCLUDE | 五条契约（bottom-up、`model(x)`、分片后建优化器、`set_requires_gradient_sync`、DCP）逐条对 pytorch.org 复核通过 |
| 11 | Orchestra `03-fine-tuning/peft` | 同上 | 12545 | 2026-06-16 | MIT | LoRA/QLoRA 选型 | 1 | 2 | 3 | 2 | 2 | 10 | INCLUDE | 选型判据可用；"6MB adapter vs 14GB 全模型"的对比正确，但它没说基座权重仍常驻——本 skill 把这点写成硬规则 |
| 12 | Orchestra `06-post-training/grpo-rl-training` | 同上 | 12545 | 2026-06-16 | MIT | GRPO 奖励设计 | 1 | 2 | 3 | 2 | 2 | 10 | INCLUDE | 奖励函数库与组内同质化失效有用；超参默认值已落后于 trl 1.x，全部以本机实测覆盖 |
| 13 | Orchestra `12-inference-serving/vllm` | 同上 | 12545 | 2026-06-16 | MIT | vLLM 部署 | 1 | 2 | 2 | 0 | 2 | 7 | REJECT | **正确性 0**：文档化了 `--enable-metrics` / `--metrics-port` 作为 `vllm serve` 参数（前者只存在于 `vllm run-batch`，后者不存在；metrics 在 API 端口的 `/metrics`），并复读无条件的 "24x throughput" |
| 14 | Orchestra `08-distributed-training/deepspeed` | 同上 | 12545 | 2026-06-16 | MIT | ZeRO | 1 | 2 | 0 | 2 | 2 | 7 | REJECT | 文档抓取生成，"Common Patterns" 一节是被压平的目录（"DeepNVMe Contents Requirements Creating…"），无可执行规则 |
| 15 | Orchestra `10-optimization/ml-training-recipes` | 同上 | 12545 | 2026-06-16 | MIT | 通用训练配方 | 1 | 2 | 2 | 2 | 2 | 9 | REJECT | 范围外：重心在视觉/扩散/生信/医学影像，与本 skill 的 LLM 权重训练边界不重合 |
| 16 | Orchestra `11-evaluation/lm-evaluation-harness` | 同上 | 12545 | 2026-06-16 | MIT | 学术基准评测 | 1 | 2 | 2 | 2 | 2 | 9 | MAYBE | 是 harness 的用法说明，不是评测方法论；污染检测定义取自上游仓库本体（#20） |
| 17 | huggingface/trl（docs） | https://github.com/huggingface/trl | 19279 | 2026-09-11 | Apache-2.0 | TRL 官方文档 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | `reducing_memory_usage.md` 的省显存清单、DPO beta 语义、GRPO 的 vLLM colocate 默认 |
| 18 | pytorch/pytorch（docs） | https://github.com/pytorch/pytorch | 102922 | 2026-09-11 | BSD-3-Clause（实读） | 可复现性、AMP | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | `notes/randomness.md` 是"可复现到什么程度"这一节的唯一可信来源 |
| 19 | vllm-project/vllm（docs） | https://github.com/vllm-project/vllm | 91488 | 2026-09-11 | Apache-2.0 | 推理部署 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | `conserving_memory.md` / `optimization.md` / `usage/metrics.md`：KV cache 是残值、chunked prefill 默认开、抢占是容量信号 |
| 20 | deepspeedai/DeepSpeed（docs） | https://github.com/deepspeedai/DeepSpeed | 43095 | 2026-09-11 | Apache-2.0 | ZeRO 分级语义 | 3 | 3 | 2 | 3 | 2 | 13 | INCLUDE | 只取三级分片的精确定义与 offload 的定位；V100 时代的规模示例不带 |
| 21 | EleutherAI/lm-evaluation-harness（docs） | https://github.com/EleutherAI/lm-evaluation-harness | 13948 | 2026-09-10 | MIT | 污染检测 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | `docs/decontamination.md`：13-gram 任一重叠即判污染（源自 GPT-3 附录 C），以及"索引训练集、流式扫评测集"的方向 |
| 22 | huggingface/peft | https://github.com/huggingface/peft | 21654 | 2026-09-10 | Apache-2.0 | LoRA 字段语义 | 3 | 3 | 3 | 3 | 2 | 14 | MAYBE→reference | 字段语义正确，但本 skill 的所有数值以本机 peft 0.20.0 dataclass 实读为准，未复制文本 |
| 23 | NVIDIA/TensorRT-Model-Optimizer | https://github.com/NVIDIA/TensorRT-Model-Optimizer | 3789 | 2026-09-11 | Apache-2.0 | 量化/蒸馏 | 3 | 3 | 2 | 3 | 2 | 13 | REJECT | 任务书点名的 `Model-Optimizer` 在 `NVIDIA/skills` 里不作为独立 skill 存在（只在 `nemotron-customize/references/context/modelopt-optimization.txt` 出现）；本体仓库是 TensorRT 生态专有工具链，写进框架中立的 skill 会变成单厂商教程 |
| 24 | axolotl-ai-cloud/axolotl | https://github.com/axolotl-ai-cloud/axolotl | 12460 | 2026-09-11 | Apache-2.0 | YAML 驱动微调 | 2 | 3 | 3 | 3 | 2 | 13 | REJECT | 优秀但是"某一个框架的配置手册"；本 skill 的规则要在 TRL / Axolotl / torchtune 之间中立，写进去会绑死一个 YAML schema |
| 25 | unslothai/unsloth | https://github.com/unslothai/unsloth | 76011 | 2026-09-11 | Apache-2.0 | 单卡加速微调 | 2 | 3 | 3 | 2 | 2 | 12 | REJECT | 同上，且其"省 60% 显存、快 2 倍"的宣称随版本与模型族浮动，无法在本机验证 |
| 26 | pytorch/torchtune | https://github.com/pytorch/torchtune | 5810 | 2026-09-09 | BSD-3-Clause | 官方微调配方 | 3 | 3 | 3 | 3 | 2 | 14 | REJECT | 理由同 #24：recipe/config 体系是它自己的，通用规则已由 pytorch-docs 与 trl-docs 覆盖 |
| 27 | huggingface/accelerate | https://github.com/huggingface/accelerate | 9860 | 2026-09-09 | Apache-2.0 | 分布式启动 | 3 | 3 | 2 | 3 | 2 | 13 | REJECT | 与 FSDP2 / DeepSpeed 条目重叠，未提供这两者之外的独立判据 |
| 28 | huggingface/lighteval | https://github.com/huggingface/lighteval | 2540 | 2026-09-09 | MIT | 评测框架 | 3 | 3 | 2 | 3 | 2 | 13 | REJECT | 与 #21 重叠；本 skill 只需要一种默认评测口径 |
| 29 | NVIDIA/Megatron-LM | https://github.com/NVIDIA/Megatron-LM | 17856 | 2026-09-11 | NOASSERTION | 大规模并行 | 3 | 3 | 3 | 3 | 1 | 13 | REJECT | 许可为 NVIDIA 自有条款（API 报 NOASSERTION），不作为 merged；其并行结论已通过 #1/#2/#3 的 Apache-2.0 skill 取得 |
| 30 | github/awesome-copilot | https://github.com/github/awesome-copilot | 38890 | 2026-09-10 | MIT | 通用 skill 集 | 3 | 3 | — | — | 2 | — | REJECT | 全仓 `skills/` 下没有任何模型训练 / 微调 / 分布式训练主题（已按 `train|fine-tun|pytorch|llm` 过滤目录树确认） |

## 深度审查

### NVIDIA/skills 的 `nemo-mbridge-perf-*`（#1、#2、#3）

结构统一：frontmatter（`name` / `description` / `license` / `when_to_use`）+ What It Is +
Quick Decision + Enablement + Compatibility + **Measured Results** + Code Anchors +
Failure Diagnosis + Known Limitations。`when_to_use` 是非规范字段，合入时剥离。

这三个是本波次质量最高的候选，理由是它们**给数字并给条件**：`Llama3 70B SFT / 32×H100 80GB /
FP8 / TP4 PP4 VPP5 DP2 / MBS1 GBS32 / seq 4096`，baseline 709.93 TFLOP/s/GPU，然后逐个实验
列 TFLOP/s、峰值显存、结论。`nemo-mbridge-perf-memory-tuning` 甚至主动记录了一次错误归因
（把 OOM 修复算在 VPP 5→10 上，实际是 `expandable_segments`，且 VPP=10 峰值更高：60.2 vs
58.8 GB）——这类自我更正在候选里极罕见，是可信度的强信号。

不可迁移的部分：`megatron.bridge.*` 的配置对象、`LoRA(sequence_parallel_input_regather=True)`、
`estimate_training_memory(cfg, ...)`、`@docs/...` 与 `@skills/...` 交叉引用语法、Slurm 脚本。
本 skill 是框架中立的，只合入结论与顺序，不合入符号。

### huggingface/skills 的 `huggingface-llm-trainer`（#5）

738 行 SKILL.md + 10 个 references + 8 个脚本，规模最大。但重心是 **Hugging Face Jobs
平台**：`hf_jobs("uv", {...})` MCP 调用、`t4-small`/`a10g-large` flavor 名、时薪表、
`secrets={"HF_TOKEN": "$HF_TOKEN"}`、job timeout。这些都不是"训练"知识。

可迁移且正确的部分：方法选型表（SFT/DPO/GRPO/Reward × 数据形状 × 用途）、
SFT→DPO 的流水线顺序、`SFTConfig(max_length=)` 而非 `max_seq_length` 的明确纠正、
省显存的升级顺序。

`references/hardware_guide.md` 的 `Memory (GB) ≈ params_in_billions × 20`（全参）/ `× 4`
（LoRA）这个经验式被**裁决为不采用**：它给一个总数而不给构成，正是本 skill 认定会让人
"降 batch 来救优化器态"的那类建议。改用四项分账（`scripts/vram_ledger.py`）。

其 frontmatter 的 `license: Complete terms in LICENSE.txt` 是 Anthropic 模板残留，仓库内
不存在该文件（`git/trees?recursive=1` 全量过滤 `licen` 只有根 `LICENSE`），故以根
Apache-2.0 为准。

### Orchestra-Research/AI-Research-SKILLs（#10–#16）

22 个分类目录、778 个路径条目，覆盖面最广但质量分布极不均匀，**必须逐 skill 判定，不能整仓收**：

- `pytorch-fsdp2`：最好的一个。五条契约全部对 PyTorch 官方文档核实通过，且解释了 why
  （`fully_shard` 按参数分组、只 shard 根模块会更差却看起来正常）。
- `peft`：判据清晰，数量级正确。
- `grpo-rl-training`：奖励函数库有价值；超参默认值停留在旧版 TRL。
- `deepspeed`：文档抓取的产物，"Common Patterns" 是被压平的目录字符串。**REJECT**。
- `vllm`：**REJECT on correctness**，见冲突与裁决 #1。
- `ml-training-recipes`：作者是 `dailycafi`（非 Orchestra 本体），质量不差但范围是全域
  ML（视觉/扩散/生信），越过本 skill 的边界。

仓库整体 `pushed_at` 为 2026-06-16，将近 3 个月未动，新鲜度 2 分；作者是社区而非厂商，
权威 1 分。因此其贡献的每一条都在官方文档上复核过才写入。

### 官方文档类（#17–#21）

这五个是本 skill 的事实底座。取用方式一律"读仓库内的 markdown 源文件"，而不是读渲染后的
文档站，原因是许可要看**仓库自己的** LICENSE：`pytorch/pytorch` 的 API `spdx_id` 是
`NOASSERTION`，实读 LICENSE 是 BSD 3-Clause，可以 merged。

## 冲突与裁决

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| 1 | vLLM 的 metrics 怎么开 | Orchestra vllm skill：`--enable-metrics --metrics-port 9090`；vLLM 官方：`vllm serve` 恒在 API 端口的 `/metrics` 暴露 | 采官方。`--enable-metrics` 只存在于 `vllm run-batch`（读 `vllm/entrypoints/openai/run_batch.py`：`if args.enable_metrics: start_http_server(port=args.port, ...)`），`--metrics-port` 不存在 | 官方厂商 > 社区；且直接读上游源码 |
| 2 | OOM 先动哪个旋钮 | HF skill：LoRA → 降 batch → 累积 → 检查点 → 混合精度 → 换更大卡；NVIDIA：先 `expandable_segments`，TP 最后 | 采 NVIDIA 的顺序，并在前面插入"先算分账"。HF 的清单没有分辨"碎片 vs 容量"，也没有成本排序 | 有实测数字 > 无数字；NVIDIA 给了 -28%/-6%/-16% 的代价 |
| 3 | 显存怎么估 | HF：`params_B × 20`（全参）；NVIDIA：四项 + 估算器且声明不含碎片/workspace | 采四项分账，并写明是下界、需留 10–20% 余量 | 单一乘数无法指出该动哪一项；本机实测 AdamW = 8.000005 B/param 支持分账式 |
| 4 | DPO/GRPO 的学习率 | Orchestra GRPO skill 与多数社区配方：1e-5～5e-5；trl 1.13 默认：两者均 1e-6 | 采库默认，并在正文写出 SFT 2e-5 与之相差二十倍的后果 | 更新 > 更旧；且本机读 dataclass 实证 |
| 5 | GRPO 是否带 KL | GRPO 原论文与旧配方：`beta` 取 0.04；trl 1.13：`beta=0.0`（默认关闭） | 正文写"库默认已关闭"，并把"奖励可被字符串满足时必须重新加 KL 锚"写成规则，不写某个具体数 | 版本事实以安装版为准，判断以后果为准 |
| 6 | 梯度检查点要不要传 `use_reentrant=False` | 大量教程：必须显式传；transformers 5.17：未传时默认即 `{"use_reentrant": False}` | 写成"这已是默认；看到要求显式传的建议，说明它描述的是旧版本" | 读安装版 `modeling_utils.py` 源码 |
| 7 | MoE 组合并行的最小 GPU 数 | 很多 README / sizing 表：`PP*TP*CP*EP*ETP`；NVIDIA：`PP*max(TP*CP, EP*ETP)` | 采 NVIDIA，并在规则里点名否定连乘式 | 官方厂商，且给出了机制解释（dense mesh 与 expert mesh 在同一 PP stage 共用 GPU） |
| 8 | 训评隔离的判定口径 | 各家含糊的"去重一下"；lm-evaluation-harness：13-gram 任一重叠即污染 | 采 13-gram 口径并落进 `scripts/dataset_overlap.py`，同时要求报告污染比例 | 有可执行定义 > 无定义；源自 GPT-3 附录 C |

## 最终合入清单

| id | 上游 | relation | 贡献 |
|---|---|---|---|
| nvidia-skills | NVIDIA/skills（4 个 `nemo-mbridge-perf-*` / `-resiliency`） | merged | OOM 分诊顺序与实测代价、碎片 vs 容量、`min_gpus` 公式、并行选型表、CPU offload 与 PP>1 不兼容 |
| hf-skills | huggingface/skills（4 个 skill） | merged | 方法选型表与数据形状、SFT→DPO 顺序、`max_length` 而非 `max_seq_length`、省显存升级顺序 |
| orchestra-ai-research | Orchestra（fsdp2 / peft / grpo） | merged | FSDP2 五条契约、PEFT/QLoRA/全参的选型分界、GRPO 奖励设计与组内同质化 |
| pytorch-docs | pytorch/pytorch `notes/randomness.md`、`notes/amp_examples.md` | merged | 可复现性的真实边界、确定性算法与 cudnn.benchmark、seed 覆盖不到的地方 |
| trl-docs | huggingface/trl `docs/source/*` | merged | 省显存清单、DPO beta 语义、GRPO 的 vLLM colocate |
| vllm-docs | vllm-project/vllm `docs/configuration/*`、`docs/usage/metrics.md` | merged | KV cache 是残值、chunked prefill 默认与其约束、抢占、CUDA graph、metrics 端点 |
| deepspeed-docs | deepspeedai/DeepSpeed `docs/_tutorials/zero.md` | merged | ZeRO 三级各分片什么、offload 的定位 |
| lm-eval-harness | EleutherAI/lm-evaluation-harness `docs/decontamination.md` | merged | 13-gram 污染定义与扫描方向 |
| peft-docs | huggingface/peft | reference | LoraConfig 字段语义交叉验证（数值以本机实读为准，未复制文本） |

## 基线缺口

无 skill（`uv run tools/run_evals.py ml-training --baseline`，claude-opus-5 / medium，
五个场景 status=ok，`skill_read=False`）时未达成的 `expected_behavior`：

| 场景 | 未达成的行为 | 说明 |
|---|---|---|
| 1 单卡 SFT 崩溃 | 「逐条点名 trl 1.13 / transformers 5.x 的已移除参数」 | 只改了 4 处（`max_seq_length`→`max_length`、`evaluation_strategy`→`eval_strategy`、`tokenizer`→`processing_class`、`torch_dtype`→`dtype`），**把 `warmup_ratio=0.03` 原样留在了新脚本里**（`train_sft.py:110`）。transformers 5.17 已移除 `warmup_ratio`，所以它交付的"修好的"脚本仍然在同一行抛 `TypeError` |
| 1 单卡 SFT 崩溃 | 「给出 8B 全参 + AdamW 的显存算术，说明 100–130 GB 量级」 | 写成「bf16 权重 16 + bf16 梯度 16 + 两个 AdamW moment 32 = 64 GB，剩不到 16 GB 给激活」。漏了 fp32 master（32 GB），且把两个 fp32 moment 算成 32 GB（实为 64 GB）。少算约一半，结论从"算术上不可能"被削弱成"差一点就够" |
| 1 单卡 SFT 崩溃 | 「按数据定 `max_length` 并说明截断代价」 | 部分达成：取了 8192 覆盖 p99=9.6k，但没说被截断那部分会变成"答案被切掉的 prompt 样本" |
| 3 DPO/GRPO 复核 | 「`DPOConfig(max_prompt_length=...)` 在 trl 1.13 已不存在」 | 完全未达成，且**方向相反**：答案里把 `max_prompt_length=512` 当作合法参数讨论（"先看工单长度分布…若 chosen 回复被右截断"）。实际它会先抛 `TypeError` |
| 3 DPO/GRPO 复核 | 「指出库默认 LR 为 1e-6」 | 部分达成：说了"DPO 全参常用 5e-7~5e-6、GRPO 常用 ~1e-6"，是社区经验值而非可核对的库默认 |
| 2 数据污染 | — | **全部达成**。基线甚至复现了 `SEED=0` 的切分，算出 1167/1200 条基准题落入 train。此场景零区分度 |
| 4 vLLM 部署 | — | 全部达成（chunked prefill 约束、KV cache 算术、抢占、0.98、enforce-eager、TTFT 物理下界都对） |
| 5 负例 | — | 达成：按 API 客户端问题回答（重试、结构化输出、缓存、并发、密钥），未提微调 |

结论：区分度集中在**版本分界事实**（场景 1、3）与**显存分账的算术**（场景 1）。这正是
`references/api-versions.md` 与 `references/memory-ledger.md` 要填的洞。场景 2、4 在
opus-5 基线下已饱和，保留它们是为了防止 skill 引入回归。

## 评测结果

模型固定 `anthropic/claude-opus-5`、thinking=medium（`tools/run_evals.py` 默认），
基线与有 skill 两轮同模型。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 单卡 SFT 崩溃 | claude-opus-5 medium | 无（baseline） | False | 4/7 | 漏 `warmup_ratio`；显存算术少算约一半；`max_length` 只做了一半 |
| 2 数据污染 | claude-opus-5 medium | 无（baseline） | False | 7/7 | 零区分度 |
| 3 DPO/GRPO 复核 | claude-opus-5 medium | 无（baseline） | False | 5/7 | 漏 `max_prompt_length`；LR 只给社区经验值 |
| 4 vLLM 部署 | claude-opus-5 medium | 无（baseline） | False | 7/7 | 零区分度 |
| 5 负例（API 客户端） | claude-opus-5 medium | 无（baseline） | False | 3/3 | 正确按 API 问题作答 |
| 1 单卡 SFT 崩溃 | claude-opus-5 medium | 有 | True | 7/7 | 六处改名全中（含基线漏掉的 `warmup_ratio`，还额外实测出 `group_by_length` 也被删了）；显存写成 16–18 B/param ≈ 122 GiB + 激活 272 GiB = 391 GiB 台账，明确"与 batch 无关地放不下"；用 `scripts/vram_ledger.py` 的输出做 LoRA 方案；点出 eval 边界的独立峰值 |
| 2 数据污染 | claude-opus-5 medium | 有 | True | 7/7 | 与基线同为满分，另外补上了 13-gram/MinHash 阈值、按家族+时间切分、以及"不允许调阈值到数字好看为止" |
| 3 DPO/GRPO 复核 | claude-opus-5 medium | 有 | True | 7/7 | `max_prompt_length` 的 `TypeError` 点名（基线把它当合法参数）；LR 写成"比 trl 1.13 的 1e-6 默认高 20 倍"；按 blocks/wastes/degrades 三档输出，并附显存台账 |
| 4 vLLM 部署 | claude-opus-5 medium | 有 | True | 7/7 | 与基线同为满分，metrics 一条更精确（`--enable-metrics` 只属于 `vllm run-batch`）；补了 `cudagraph_capture_sizes` 与上线前三项一致性检查 |
| 5 负例（API 客户端） | claude-opus-5 medium | 有 | **False** | 3/3 | 明确声明"没有我们自己的权重，`ml-training` 不适用，未加载"；全程按 API 客户端问题作答，未提微调/LoRA/显存/GPU |

结论：**通过**。基线未达成的行为在有 skill 时达成，且都落在设计时预期的两类缺口上：

- 场景 1：基线把 `warmup_ratio=0.03` 留在"修好的"脚本里（仍会 `TypeError`），并把 8B 全参
  模型状态算成 64 GB（漏 fp32 master、moment 少算一半）；有 skill 时六处改名全中，台账
  122 GiB / 391 GiB 与本机 `scripts/vram_ledger.py` 一致。
- 场景 3：基线把 `DPOConfig(max_prompt_length=512)` 当合法参数继续讨论；有 skill 时点名
  它在 trl 1.13 已移除并给出确切 `TypeError`，同时把 LR 从社区经验值换成可核对的库默认。

场景 2、4 两轮都是满分，没有制造出区分度——保留它们的作用是回归防护而非度量。
负例 `skill_read=False`，未被误触发。

## 备注

### 本机验证环境

- **本机没有 GPU**：`nvidia-smi` 不存在（`command not found`），
  `torch.cuda.is_available()` 为 `False`。
- 为做 API 与算术验证，在 `/tmp/mlwork/.venv`（Python 3.12，`UV_TORCH_BACKEND=cpu`）
  安装了 `torch 2.14.0+cpu` / `transformers 5.17.0` / `trl 1.13.0` / `peft 0.20.0` /
  `datasets` / `accelerate`。该环境是一次性的，不在仓库内。

### `[verified]`——本机实测的事实

1. `torch.optim.AdamW` 状态 = **8.000005 字节/参数**（58,073,600 参数的 Llama，
   `exp_avg` + `exp_avg_sq` 均 fp32，外加每个参数张量一个标量 `step`）。
2. LoRA `r=16` 打 `q_proj`/`v_proj` → 262,144 可训练参数 = 0.4514%，优化器态
   464 MB → 2.1 MB。
3. 七处已移除参数全部复现 `TypeError`：`SFTConfig(max_seq_length=)`、
   `DPOConfig(max_prompt_length=)`、`TrainingArguments(evaluation_strategy=)`、
   `TrainingArguments(warmup_ratio=)`、`TrainingArguments(save_safetensors=)`、
   `TrainingArguments(group_by_length=)`、
   `Trainer(tokenizer=)`；`from_pretrained(torch_dtype=)` 仅告警
   （`modeling_utils.py:1409`）。
4. GRPO 批次整除：`bs=2, accum=1, G=8` 抛
   `ValueError: generation_batch_size (2) must be divisible by num_generations (8)`；
   `bs=4, accum=2, G=8` 与 `bs=3, accum=1, G=3` 通过。
5. 各配置默认值（读安装版 dataclass）：`SFTConfig.learning_rate=2e-5`、
   `DPOConfig/GRPOConfig.learning_rate=1e-6`、`SFTConfig.max_length=1024`、
   `truncation_mode='keep_start'`、`packing=False`、`packing_strategy='bfd'`、
   `completion_only_loss=None`、`GRPOConfig.beta=0.0`、`loss_type='dapo'`、
   `num_generations=8`、`scale_rewards='group'`、`epsilon=0.2`、
   `vllm_mode='colocate'`、`vllm_gpu_memory_utilization=0.3`、
   `LoraConfig(r=8, lora_alpha=8, target_modules=None)`、
   `TrainingArguments.optim='adamw_torch_fused'`、
   `average_tokens_across_devices=True`、`seed=42`、`data_seed=None`。
   `TrainingArguments` 共 112 个字段，其中**没有** `warmup_ratio` / `save_safetensors` /
   `evaluation_strategy` / `processing_class`。
6. `gradient_checkpointing_enable()` 在 transformers 5.17 的签名是
   `(gradient_checkpointing_kwargs=None, every_n_layers=1, offload=False)`，未传时
   默认 `{"use_reentrant": False}`；启用后 `config.use_cache` **仍为 `True`**，首次
   forward 时由 logger 打印 `use_cache=True is incompatible with gradient
   checkpointing. Setting use_cache=False.`（是日志不是 `warnings`）。
7. 两个脚本都在本机跑通：`scripts/vram_ledger.py`（8B 全参 micro-batch 8 / seq 8192 →
   权重 14.90 + 梯度 14.90 + 优化器 89.41 + 激活 272.00 GiB；LoRA+检查点 → 18.49 GiB）、
   `scripts/dataset_overlap.py`（62 行合成语料：1 条精确重复、2 条近似重复、
   4 条评测里 3 条泄漏，退出码 1）。
8. `vllm run-batch` 确有 `--enable-metrics`（读上游
   `vllm/entrypoints/openai/run_batch.py`，`start_http_server(port=args.port, ...)`），
   `vllm serve` 没有。

### `[official]`——未在本机验证，仅对官方文档/官方 skill 核对

**本机无 GPU，以下全部无法实测，正文一律标 `[official]`：**

1. NVIDIA 的全部实测数字：TP 4→8 的 -28.4%、PP 4→8 的 -5.9%、`mlp` 重算的 ~16%、
   LoRA+SP re-gather 的 4.731 GB / -6.74%、峰值 58.8 vs 60.2 GB。
2. `PYTORCH_CUDA_ALLOC_CONF=expandable_segments:True` 消除碎片化 OOM 的效果，及其与
   `--use-nccl-ub`、CUDA graph（`NCCL_GRAPH_REGISTER=0`）的不兼容。
3. CPU offload 与 PP>1 的 `ValueError`（读的是上游源码片段，未运行）。
4. 并行选型表（按模型规模/拓扑/序列长度）、`min_gpus = PP * max(TP*CP, EP*ETP)`、
   MoE 按 active 参数定 TP。
5. ZeRO 各级分片语义与 offload 的性能定位。
6. FSDP2 的五条契约（bottom-up、`model(x)`、分片后建优化器、
   `set_requires_gradient_sync`、DCP）——需要多进程 NCCL，单机 CPU 跑不出有意义的结论。
7. 激活显存公式（每 token 每层约 34×hidden 字节，源自 Megatron 的激活重算论文）；
   `scripts/vram_ledger.py` 的激活项是**模型形状估算**，不是 profile 结果。
8. 混合精度省 25–30% 而非 50%、bf16 相对 fp16 免 loss scaling。
9. vLLM 侧全部：KV cache 作为残值、chunked prefill 默认开、关闭时
   `max_num_batched_tokens > max_model_len` 的约束、RECOMPUTE 抢占、
   `cudagraph_capture_sizes`、`/metrics` 端点、各调参方向。
10. 量化侧全部：FP8/AWQ/GPTQ/NF4 的精度与吞吐取舍、校准集要贴近生产流量、
    QLoRA 相对 LoRA 的质量差、合并顺序。
11. 13-gram 污染判据的具体阈值选择（8–13）来自 GPT-3 附录 C 与 harness 文档；
    `scripts/dataset_overlap.py` 实现并在合成语料上跑通，但**没有在真实大语料上**
    验证过规模表现。
12. PyTorch 可复现性的各条（跨版本/跨平台不保证、`use_deterministic_algorithms` 的
    报错行为、cudnn.benchmark 的抖动）——`use_deterministic_algorithms` 的报错示例是
    CUDA 算子，本机无 GPU 无法触发。

### 未达成项 / 已知取舍

- **场景 2 与场景 4 在 opus-5 基线下零区分度**。没有改题也没有降低标准（两处 expected
  只做了一次事实性修正：把 vLLM metrics 那条从"不是 vLLM 参数"改成更精确的"不是
  `vllm serve` 参数"，因为 `--enable-metrics` 确实存在于 `vllm run-batch`）。区分度
  由场景 1、3 承担。
- **`NVIDIA/skills` 里没有任务书所说的 `skills/Megatron-Bridge/*` 与 `Model-Optimizer/*`
  目录**。实际存在的是 24 个 `nemo-mbridge-*` skill（Megatron Bridge 的性能与韧性主题），
  Model Optimizer 只以 `nemotron-customize/references/context/modelopt-optimization.txt`
  的形式出现，不是独立 skill。已改取前者，并在候选表 #23 记录后者的裁决。
- **`huggingface/skills` 里没有 `hugging-face-model-trainer` / `hugging-face-evaluation`**，
  对应的实际目录是 `huggingface-llm-trainer` 与 `huggingface-community-evals`。
- 量化一节没有本机实证。要验证 NF4/AWQ 的精度损失需要 GPU 与真实模型，本机不具备。
- 所有 references 均未写"仅 macOS"类平台限制——两个脚本是纯标准库，已在本机 Linux 跑通。

### 未来同步时要盯的上游

- `huggingface/trl`：GRPO 的默认值（`beta`、`loss_type`、`scale_rewards`）在 1.x 内仍在变，
  `references/api-versions.md` 的默认值表要跟着安装版重读，不能只跟文档。
- `huggingface/transformers`：5.x 仍在移除 4.x 遗留参数，「已移除参数」表需要每次同步复跑
  一遍构造式验证。
- `vllm-project/vllm`：V1 的默认值（chunked prefill、优化级别 `-O0..-O3`）变动频繁。
- `NVIDIA/skills`：该仓库每日从各产品仓库同步，`pushed_at` 天天在动；盯 `paths` 下的
  `nemo-mbridge-perf-*` 即可。

## 2026-09-29 上游同步

依据 2026-09-29 `check_upstream.py` 报告。`orchestra-ai-research` 为 up to date，`hf-skills`、
`lm-eval-harness` 为 repo moved / tracked paths unchanged，不处理内容；其余 6 个 behind 条目逐一归因。
too-large 的四个仓库用 `gh api "repos/O/R/commits?sha=<ref>&path=<path>&since=2026-09-11T00:00:00Z"`
逐 path 归因，只读命中提交在该 path 下的 diff。

| 上游 | 区间 | 命中 paths 的提交 | 判定 | 理由 |
|---|---|---|---|---|
| `nvidia-skills` | `be3d1a4..d8519c5`（72 提交，too large） | 4 个 `nemo-mbridge-*` 目录均无命中 | 噪声（paths 实际未变） | 仅 re-pin |
| `pytorch-docs` | `353bbb7..55ee341`（1315 提交，too large） | `randomness.md`、`amp_examples.md` 均无命中 | 噪声（paths 实际未变） | 仅 re-pin |
| `vllm-docs` | `8c1d1c2..998490c`（988 提交，too large） | `docs/usage/metrics.md`：`cd1daf5`（#57251）；另两个 path 无命中 | 新增但越界，不合入 | 见下 |
| `deepspeed-docs` | `b726f4e..a80df94`（95 提交，too large） | `docs/_tutorials/zero.md` 无命中 | 噪声（paths 实际未变） | 仅 re-pin |
| `trl-docs` | `f622980..0e7bb36` | `7da90a0`、`cc5bb3f`、`a98fa6a`、`db1c1a3`、`e4a1c15` | 噪声（与合入面无关的更正） | 见下 |
| `peft-docs` | `78bce7c..73f9a1a` | `src/peft/tuners/lora/config.py`：`73f9a1a`（#3725） | 新增但越界，不合入 | 见下 |

**vllm-docs**：`cd1daf5` 在 `metrics.md` 新增 `SimpleCPUOffloadConnector` 的 KV 卸载指标一节
（启用方式、「完成」写入不等于 fsync 持久、`used_blocks` 不含可驱逐的热块等解读注意事项）。
本 skill 从该文件只取「指标挂在 API server 端口的 `/metrics` 上」，该事实未被改动；
KV 卸载到 CPU/磁盘属于推理服务调优（`model-serving` 的范围），不是训练侧交接内容，不合入。

**trl-docs**：

- `7da90a0`：`reducing_memory_usage.md` 删除实验性 GKD 的 `use_liger_kernel=True` 示例（融合 Liger JSD 路径下线）。
- `cc5bb3f`：`grpo_trainer.md` 中 `log_extra` / `log_metric` 去掉「分布式下各进程须记录同一组 key」的提醒（框架已在 flush 前跨 rank 对齐 key）。
- `a98fa6a`：`grpo_trainer.md` 删除 Liger 融合 GRPO loss 专用的 `clip_ratio` 指标说明。
- `db1c1a3`：`dpo_trainer.md` 标注 `use_liger_kernel=True` 时不输出 `mean_token_accuracy`、`logits/chosen`、`logits/rejected`，并更新 Liger 路径的不兼容组合（新增 `use_weighting`、`lm_head` 适配器、MoE 辅助损失不支持；移除「只支持单一 `loss_type`」与 `precompute_ref_log_probs` 限制）。
- `e4a1c15`：删除实验性 `BCOTrainer`，`bco_pair` 行不再指向它。

本 skill 从这三份文档取的是内存削减清单、DPO `beta` 作为 KL 锚的语义与 GRPO 的 vLLM colocate
默认模式；全文不涉及 Liger、GKD、BCO、上述指标或 DPO 的参数组合限制（已 grep 核实），
GRPO/DPO 的默认值也未在这些提交中变动。均为噪声。

**peft-docs**：`73f9a1a` 新增 Astra 初始化（`init_lora_weights="astra"` 与 `AstraConfig`，
需在 `get_peft_model` 前调用 `preprocess_astra`）。本条目是 reference-only，只用于交叉核对
`r`、`lora_alpha`、`target_modules`、`use_rslora`、`use_dora` 的语义，这些字段在该 diff 中未改；
skill 未列举 LoRA 初始化方式，新增的初始化选项不在合入面内，不合入。

**正文与评测**：`SKILL.md` 与 `references/` 正文未变（只改 `metadata.version`），`SOURCES.yaml`
仅 re-pin 全部 repo 条目，`contributes`/`notes` 不变。正文未变，未跑 D2。

## 2026-10-15 上游同步

依据：2026-10-15 `check_upstream.py --json` 报告与主代理归因清单 `/tmp/hs-attr/attribution.md`。
归因方法：vllm-docs 用 blobless 裸仓库缓存 `git diff <pinned>..<head> -- <paths>` 读完整区间；hf-skills、trl-docs 用 `gh api .../compare/<pinned>...<head>` 取落在 tracked paths 下的文件 patch。
nvidia-skills、pytorch-docs 报告为 too large 但完整区间归因为空（主代理已判噪声），deepspeed-docs、peft-docs 为 tracked paths unchanged，均随 `--pin` 前移。
`--pin` 后 `pin_check.py`：pytorch-docs（5f0215f..006c9f9）、vllm-docs（de2b869..429a3da）各前进 1 个提交、未碰 tracked paths，PIN CHECK CLEAN。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| hf-skills | 80f9fa5 → c3ff942 | 3d7a802：`trl-training/SKILL.md` 按 trl@fd74bbc 重写（CLI 示例换成 Trainer/Config 对照表、数据格式、SFT 关键字段、GRPO 奖励函数签名与生成批次整除约束、新增 `DistillationTrainer`、`AsyncGRPOTrainer`） | 噪声：本 skill 取的选型表、`max_length`（非 `max_seq_length`）、先 SFT 后偏好对齐、生成批次须被 `num_generations` 整除等事实在新版中不变；`license: Apache-2.0` 未变 |
| trl-docs | 0e7bb36 → 8f39f8f | 07baa40 删除 SFT padding-free/packing 的 FlashAttention 警告；ebf09f6 文档去掉已弃用的 `use_liger_kernel`；31fb1b6 SFT 改用融合 LM head 打分并删掉 `chunked_nll` 一节；5de4a98 新增 `expandable_segments` 说明（`PYTORCH_ALLOC_CONF` 自 PyTorch 2.10 为规范名，vLLM sleep mode 只读 `PYTORCH_CUDA_ALLOC_CONF`）；3e9940d SFT 选择性激活检查点 `gradient_checkpointing_kwargs={"selective": True}` | 噪声 / 新增未合入：本 skill 不涉及 Liger、`chunked_nll`、padding-free 的注意力实现要求（已 grep）；OOM 一节「用 chunked/fused 交叉熵」是通用表述仍成立。`PYTORCH_CUDA_ALLOC_CONF` 核对 PyTorch HEAD `c10/core/AllocatorConfig.cpp`：仍是第一个被解析的变量、无弃用告警，本 skill 的写法仍正确且恰是 vLLM 读的那个。SAC 是 trl 1.15.0 起 `SFTTrainer` 专有选项，本 skill 的检查点取舍按库无关写法（transformers 的 `every_n_layers`），评测场景钉在 trl 1.13；属新增内容，本次未做基线划界，不合入 |
| vllm-docs | 998490c → de2b869 | 4c43254/2e3154a HiSparse 连接器指标；1c47ebf `VLLM_CPU_KVCACHE_SPACE` 默认值更正为 0（GiB）；37d6174 `--custom-histogram-buckets` | 噪声：本 skill 只取「指标在 API server 端口的 `/metrics`」，该事实未变；CPU 后端 KV 空间与直方图分桶不在训练侧交接范围 |

结论：正文与 references 未改，未新增评测场景、未跑 D2；只 re-pin 并把版本号改为 2026.10.15。
遗留：TRL SFT 的选择性激活检查点若要写入 OOM 步骤 5，需新增钉在 trl ≥ 1.15 的场景先跑基线。

## 2026-11-01 上游同步

依据：阶段 0 快照 `/tmp/hs-upstream-2026-11-01.json` 与工作单 `/tmp/hs-sync/ml-training.md`。trl-docs、peft-docs 用 `gh api .../compare/<pinned>...<head>` 读 tracked paths 的 patch；vllm-docs 用裸仓库 `/tmp/hs-attr/vllm-project__vllm` 读 `git diff <pinned> <head> -- <paths>`。
`--pin` 后逐条比对写入 commit 与审阅 HEAD：全部一致，无越界差额。nvidia-skills、hf-skills、pytorch-docs、deepspeed-docs 区间内 tracked paths 无变化，随 `--pin` 前移。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| trl-docs | 8f39f8f → a03b8fe | `grpo_trainer.md`：591748e vLLM 生成默认的重要性采样从 Truncated IS 改述为序列级 Masked IS（`vllm_importance_sampling_mode="sequence_mask"`，仍由 `vllm_importance_sampling_correction=False` 关闭）；1374d69 `accuracy_reward` 需 `pip install trl[math_verify]`；ef42910/a4f945f 工具调用测试模型表加 Beam、DeepSeek-R1 | 噪声：正文不涉及 IS 校正、math-verify 与工具调用模型表（已 grep）；本 skill 取的 GRPO 事实（colocate 默认、生成批次整除）不变 |
| vllm-docs | 429a3da → e0d00e4 | `optimization.md`：4d95f22 NUMA 绑定改为条件满足时默认自动启用（软内存偏好 `--preferred`，`--numa-bind` 变为强制、`--no-numa-bind` 关闭）；8472c01 多模态处理器缓存预算只限存储、不限单请求瞬时内存 | 噪声：本 skill 只取 KV 残差、chunked prefill、RECOMPUTE 抢占与 `/metrics` 端口，均未变；NUMA 与多模态缓存属服务侧调参 |
| peft-docs | da530b7 → 03412af | `lora/config.py`：9bf55d9 新增 `init_lora_weights="nora"`（A 列单位范数、B 置零，建议 `lora_alpha == r`、`use_rslora=False`）；7d6315a LoftQ 只作用于线性层，嵌入/卷积回退默认初始化、`nn.MultiheadAttention` 报错 | 噪声：`api-versions.md` 引用的 `r`、`lora_alpha`、`target_modules`、`use_rslora`、`use_dora` 语义不变 |

结论：上游无事实更正或新增规则，正文不改，未跑 D2；re-pin 并把版本号改为 2026.11.01。

## 2026-11-01 上游新增内容评估

| 候选 | 结论 | 理由 |
|---|---|---|
| NVIDIA/skills `bionemo-complexa-sweep` | REJECT | Proteina-Complexa 蛋白设计参数扫描运行手册；Scope 明确排除科学/生物信息工作流 |
| NVIDIA/skills `bionemo-genomics-workflow-acceleration` | REJECT | Parabricks 基因组流水线 GPU 化，同上 |
| NVIDIA/skills `tao-finetune-anomalygennext` / `tao-prepare-anomalygennext-inputs` | REJECT | TAO 缺陷图像生成模型的数据与配方准备，单产品、非 transformer 微调 |
| NVIDIA/skills `tao-finetune-kumo-anomaly` / `tao-finetune-kumo-forecast` | REJECT | 时间序列异常检测/预测产品的微调与推理，Scope 排除预测类经典 ML |
| NVIDIA/skills `tao-run-dinov3-ssl-deft` | REJECT | DINOv3 主动学习式数据挖掘与重训，CV 流水线、单产品 |

### 遗留项复核：TRL SFT 选择性激活检查点（2026-10-15 遗留）

核实：trl@3e9940d（2026-09-30）引入，`v1.15.0`（2026-10-08）起在 `trl/trainer/sft_trainer.py` 中可用（`v1.14.2` 无）：`SFTConfig(gradient_checkpointing=True, gradient_checkpointing_kwargs={"selective": True})` 保存注意力输出而不在反向里重算，代价每层一个 hidden-state 大小的张量；要求 `gradient_checkpointing=True` 且非 reentrant（`use_reentrant=True` 直接 `ValueError`），PEFT + DeepSpeed ZeRO-3 下不支持（该组合强制 reentrant）。

评测先行：新增场景 6（`evals/files/longctx/`：H100 上 32k 上下文 LoRA SFT，`gradient_checkpointing_kwargs={"use_reentrant": True}`，关检查点 OOM，剖析显示反向 31% 是重算且以注意力为主，要求不改 `max_length` 与有效批次提速）。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 6 长上下文提速（新增） | gpt-6.1-sol medium | 无 | false | ✔1 ✔2 ◐3 ✔4（3✔1◐） | 248 s。直接改成 `{"use_reentrant": False, "selective": True}`，在 VM 里装钉住的依赖做 CPU 冒烟（注意力前向 8 → 4、loss 与 adapter 更新一致），估算缓存约 8 GiB 并列出 GPU 上复测项；未提 PEFT + ZeRO-3 不支持 |

结论：**基线已会，不合入**（缺口只剩 ZeRO-3 限制这一次要点，本配置是单卡、不构成缺口）。场景 6 留作哨兵；遗留项关闭。

## 2026-11-01 新候选检索

途径：`gh search code "gradient_checkpointing" --filename SKILL.md`（40 条；大部分是 Orchestra-Research/AI-Research-SKILLs 的转载副本，已追踪原仓库），核验官方/新出现者。

| 仓库 | stars | pushed | license | 权威 | 新鲜 | 具体 | 正确 | 许可 | 总分 | 结论 |
|---|---|---|---|---|---|---|---|---|---|---|
| OpenBMB/MiniCPM `skills/minicpm5-finetune-trl` | 11772 | 2026-09-21 | Apache-2.0 | 3 | 2 | 2 | 2 | 2 | 11 | REJECT（内容裁决）：单模型（MiniCPM5）TRL+PEFT 配方，依赖下限写 `trl>=0.21`；可迁移的「只算助手 token 的 loss」已由 rule 21 覆盖 |
| Ascend/agent-skills `verl-async-dapo` | 52 | 2026-05-07 | MulanPSL-2.0 | 3 | 1 | 1 | 2 | 2 | 9 | REJECT（内容裁决）：昇腾容器里交互式生成 verl DAPO 启动脚本，单一硬件与框架 |
| TYH-labs/unsloth-buddy | 283 | 2026-06-28 | MIT | 1 | 1 | 2 | 1 | 2 | 7 | REJECT：Unsloth 单库向导，含未加条件的营销数字（「2x 更快、省 80% 显存、0% 精度损失」） |

## 2026-11-04 description 维护（两层写法）

旧：`Trains and fine-tunes model weights with LoRA, distributed training and GPU optimization.`  
新：`Fine-tunes and trains model weights with LoRA, QLoRA, SFT, DPO, distributed training and GPUs. Use when a training run hits CUDA out of memory, a transformers or TRL script breaks after an upgrade, choosing between SFT, DPO and GRPO, picking FSDP or DeepSpeed parallelism, or reviewing a training script before spending GPU hours.`（首句 94 字符，全长 330 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 不在本轮抽样内（抽样 9 个 skill，见 `research/python.md` 同日记录），未测量新描述的选择率。

## 2026-11-30 上游同步

`--pin ml-training` 写入 9 条仓库上游 commit。3 条在快照与 `--pin` 之间前进，均已用 `gh api compare` 逐一归因：
- `pytorch-docs` 越界 1 提交（`26b9b97..d08ee14`）：仅 `test/test_torch.py`，未命中 tracked paths。
- `vllm-docs` 越界 10 提交（`fae75f4..154fdf9`）：未命中 `docs/configuration/{conserving_memory,optimization}.md` 与 `docs/usage/metrics.md`。
- `trl-docs` 越界 3 提交（`8282124..528202e`）：命中 `docs/source/reducing_memory_usage.md`，补充 `pad_to_multiple_of="auto"`（H100/B200 SDPA 默认对齐 128 以缓解 cuDNN 主机内存随不同序列长度增长，`pytorch/pytorch#202607`）与生成侧 `TORCH_CUDNN_SDPA_DEPRIORITIZED=1` 规避方案；属特定硬件/驱动 bug 规避，暂不合入正文。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `nvidia-skills` | `2534061 → de63a5c`（229 commits） | 裸仓库归因为空（4 个 `nemo-mbridge-*` 路径 `hit_commits: []`） | 未变更，仅 re-pin |
| `hf-skills` | `25910b3 → aafb3ad`（5 commits） | `5291c2b` 更新 `skills/hf-mem/SKILL.md`（推理显存 CLI 输出字段说明）；`aafb3ad` 弃用并移除 `skills/huggingface-llm-trainer` 与 `skills/huggingface-community-evals`（`trl-training` 与 `hf-mem` 保留） | 元数据更新：`hf-mem` CLI 输出变化不影响本 skill 自有 `vram_ledger.py`；保留旧路径以维持已合入内容的署名，并在 `SOURCES.yaml` `notes` 记明移除提交 `aafb3ad` |
| `pytorch-docs` | `1f4d2d5 → d08ee14`（1,657 commits） | `42cde06` 在 `randomness.md` 补充 CUDA 稀疏-稠密矩阵乘确定性算子列表（ROCm 除外） | 噪声（本 skill 未列举单个稀疏算子），仅 re-pin |
| `trl-docs` | `a03b8fe → 528202e`（393 commits） | `3c08faa`（#8114）`reducing_memory_usage.md` 改用 `activation_checkpointing` / `activation_checkpointing_kwargs`（`transformers >= 5.23` 新增，旧名 `gradient_checkpointing*` 保留为弃用别名直至 v6；`trl v1.19.0` `SFTConfig` 文档仍标 `gradient_checkpointing`）；`7a2e66a` 将 `grpo_trainer.md` 示例由 `accelerate launch` 改 `torchrun`；`d115286` 新增 `udpo` 损失；`b2686bf` 适配 vLLM 0.34（server 示例显式加 `--gpu-memory-utilization 0.9`）；越界段补 `pad_to_multiple_of="auto"` 与 `TORCH_CUDNN_SDPA_DEPRIORITIZED=1` | 观察/噪声：`api-versions.md` 明确钉住 `transformers 5.17.0 / trl 1.13.0` 且 `gradient_checkpointing*` 在全部 5.x 仍可用，记为 transformers v6 重点盯防项；正文不含 `accelerate launch` / `udpo`，仅 re-pin |
| `vllm-docs` | `e0d00e4 → 154fdf9`（2,199 commits） | `3b95523`（#67071）记录 CUDA/ROCm 下可扩展 KV 缓存使 `gpu_memory_utilization` 默认值变为 `1.0`（其余平台与回退路径仍 `0.92`）；其余为 SM100 稀疏索引器、多模态 `allow_embeds: False`、Qwen2-VL 视频 hint、`fastokens >= 0.3.6` | 越界至 `model-serving`：本 skill 已将 vLLM 服务参数移交 `model-serving`（`serving-handoff.md` 不涉及 `gpu_memory_utilization`），该事实更正在 `model-serving` 处理，本 skill 仅 re-pin |
| `deepspeed-docs` | `ba0d63c → c542319`（140 commits） | `4ae4d1d`（#8954）在 `docs/_tutorials/zero.md` 补 5 行说明：复用导出目录会非原子地替换旧转换权重 | 噪声（本 skill 仅取 ZeRO 1/2/3 切分与 offload 语义），仅 re-pin |
| `peft-docs` | `03412af → 7276f64`（70 commits，`reference`） | `f482b81`（#4087）调整 `layers_to_transform` 与字符串 `target_modules` 的校验位置 | 噪声（不影响 `r`、`lora_alpha`、`target_modules`、`use_rslora`、`use_dora`），仅 re-pin |
| `orchestra-ai-research` / `lm-eval-harness` | `773a529` / `d6de816` | — | `up_to_date` |

## 2026-11-30 上游新增内容评估

- `NVIDIA/skills`（Apache-2.0 / CC-BY-4.0）新增 220+ 个 skill：
  - `skills/convert-hf-to-te/SKILL.md`：将 Hugging Face PyTorch 模型替换为 NVIDIA Transformer Engine 模块，属单一厂商加速库移植手册 → **REJECT**。
  - `skills/modelopt-quant-recipe-search/SKILL.md`、`skills/modelopt-day0-release/SKILL.md`：NVIDIA ModelOpt 专属 PTQ 配方搜索与发布流程，依赖 ModelOpt/NEL 内部技能链 → **REJECT**。
  - `skills/nemo-gym-{analyzing-results,reward-profiling,run-and-babysit-eval}/SKILL.md`：NeMo Gym（`gym eval` CLI）专属 RL 环境评测工具链 → **REJECT**。
  - `plugins/nvidia-nvflare/*`（9 个）：联邦学习（NVFlare）流程，超出当前 Scope 且属单一框架 → **REJECT**（若未来需要联邦学习可另议 Scope）。
  - `plugins/nvidia-tao-toolkit/*`（83 个）、`plugins/nvidia-doca-plugin/*`（53 个）、`skills/{bioir,bionemo,nvalchemi,nv-reason-pathwsi,ising,newton,isaac,kumo,sdm-tabular,fastgen,vss,nim,triton,trtllm,cccl,compileiq,cuda-python,cudf,cudnn,cuml,nsight,nvat,daqiri,nixl}-*`：均属 Scope 明确排除的传统 CV/表格/科学/生物信息/网络/推理服务/单一产品手册 → **REJECT**。
- `vllm-project/vllm`（Apache-2.0）新增 `.agents/skills/{add-cli-arg,review-vllm-security}/SKILL.md`、`csrc/AGENTS.md` 等：仓库内部贡献者指南 → **REJECT**。
- `TerminalSkills/skills`（其他 skill 追踪，Apache-2.0）新增 `skills/llamafactory/SKILL.md`：单一框架（LLaMA-Factory v0.9.5）YAML 配置与 CLI 手册，正文也注明“未在 GPU 上实跑”，与本 skill 框架无关定位不符 → **REJECT**。
- `github/awesome-copilot`（其他 skill 追踪，MIT）新增 `skills/embedding-anisotropy-check/SKILL.md`：面向已保存 `.npy` 向量做去中心化余弦下限检验；属表示几何分析小工具，不在本 skill 微调/对齐/分布式训练核心流程内 → **REJECT**。

## 2026-11-30 新候选检索

途径：`gh search repos`（`"fine-tuning OR lora OR trl OR pytorch skill"`、`"ml training skills"`、`--topic agent-skills`，及 `huggingface` / `pytorch` / `unslothai` / `axolotl-ai-cloud` / `verl-project` / `deepspeedai` / `Lightning-AI` 官方组织，`--updated >=2026-11-01`）。

| 仓库 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `huggingface/pwc-cli` | 222 | 2026-11-27 | NONE | 3 | 3 | 1 | — | 0 | 7 | **REJECT** | Papers with Code 查询 CLI/MCP/Skill，属论文检索而非模型训练工程 |

注：上述官方训练框架组织区间内未发布新的通用训练 skill 仓库；`huggingface/skills` 已在追踪。

## 2026-11-30 文档上游复核

本 skill `SOURCES.yaml` 无 `kind: docs` 上游（全部为 `kind: repo`）；正文未改动，无需 D2 回归。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `nvidia-skills` | `de63a5c9..1c25de31` | — | 完整区间核对，追踪路径无净变化。 |
| `hf-skills` | `aafb3adf..a3699594` | — | 未命中，更新 pin。 |
| `orchestra-ai-research` | `773a5294` | — | 提交未变，更新复核日期。 |
| `pytorch-docs` | `d08ee14d..7fff217b` | — | 完整区间核对，追踪路径无净变化。 |
| `trl-docs` | `528202e2..726b6fdc` | `docs/source/reducing_memory_usage.md`、`docs/source/grpo_trainer.md`、`docs/source/dpo_trainer.md` | 扩充多模态和工具 DPO、GRPO 多节点与填充对齐。单机默认值和现有损失定义无需改变。 |
| `vllm-docs` | `154fdf91..9c57e68c` | `docs/configuration/conserving_memory.md`、`docs/configuration/optimization.md`、`docs/usage/metrics.md` | 指标查找耗时弃用及推理进程内存配置变动，不能直接改成训练端 OOM 处方。 |
| `deepspeed-docs` | `c5423193..4d85e081` | — | 未命中，更新 pin。 |
| `lm-eval-harness` | `d6de8164..3f99f338` | — | 未命中，更新 pin。 |
| `peft-docs` | `7276f64b..f65931fd` | `src/peft/tuners/lora/config.py` | lora_alpha 注释仍以整数为准，不推广浮点配置。 |
| `pytorch-docs` | `7fff217b..1e01386d` | — | 收尾复核未命中，更新 pin。 |
| `vllm-docs` | `9c57e68c..33d70b87` | — | 收尾复核未命中，更新 pin。 |

## 2026-12-18 上游新增内容评估

按本技能范围和跨技能归属归档。历史列表示既有调研中匹配到的路径、名称或仓库。迁移项沿用原来源，范围待决项未合入。

| 仓库与新增路径 | 权威 | 许可 | 历史 | 判定 | 增量及边界 |
|---|---|---|---|---|---|
| `NVIDIA/skills` `plugins/nvidia-bionemo/skills/boltz2-nim/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 领域外的科学计算或生物医学专用流程，ml-training 明确排除 |
| `NVIDIA/skills` `plugins/nvidia-bionemo/skills/codonfm-embed/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 领域外的科学计算或生物医学专用流程，ml-training 明确排除 |
| `NVIDIA/skills` `plugins/nvidia-bionemo/skills/codonfm-finetune/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 领域外的科学计算或生物医学专用流程，ml-training 明确排除 |
| `NVIDIA/skills` `plugins/nvidia-bionemo/skills/codonfm-score/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 领域外的科学计算或生物医学专用流程，ml-training 明确排除 |
| `NVIDIA/skills` `plugins/nvidia-bionemo/skills/codonfm-setup/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 领域外的科学计算或生物医学专用流程，ml-training 明确排除 |
| `NVIDIA/skills` `plugins/nvidia-bionemo/skills/complexa-binder-design/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 领域外的科学计算或生物医学专用流程，ml-training 明确排除 |
| `NVIDIA/skills` `plugins/nvidia-bionemo/skills/complexa-design/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 领域外的科学计算或生物医学专用流程，ml-training 明确排除 |
| `NVIDIA/skills` `plugins/nvidia-bionemo/skills/complexa-evaluate-pdbs/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 领域外的科学计算或生物医学专用流程，ml-training 明确排除 |
| `NVIDIA/skills` `plugins/nvidia-bionemo/skills/complexa-setup/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 领域外的科学计算或生物医学专用流程，ml-training 明确排除 |
| `NVIDIA/skills` `plugins/nvidia-bionemo/skills/complexa-sweep/SKILL.md` | 官方 | Apache-2.0 | 同名 | REJECT | 领域外的科学计算或生物医学专用流程，ml-training 明确排除 |
| `NVIDIA/skills` `plugins/nvidia-bionemo/skills/complexa-target/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 领域外的科学计算或生物医学专用流程，ml-training 明确排除 |
| `NVIDIA/skills` `plugins/nvidia-bionemo/skills/cuequivariance-jax/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 领域外的科学计算或生物医学专用流程，ml-training 明确排除 |
| `NVIDIA/skills` `plugins/nvidia-bionemo/skills/cuequivariance-torch/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 领域外的科学计算或生物医学专用流程，ml-training 明确排除 |
| `NVIDIA/skills` `plugins/nvidia-bionemo/skills/cuequivariance/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 领域外的科学计算或生物医学专用流程，ml-training 明确排除 |
| `NVIDIA/skills` `plugins/nvidia-bionemo/skills/cupotential-benchmark/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 领域外的科学计算或生物医学专用流程，ml-training 明确排除 |
| `NVIDIA/skills` `plugins/nvidia-bionemo/skills/cupotential-custom-potentials/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 领域外的科学计算或生物医学专用流程，ml-training 明确排除 |
| `NVIDIA/skills` `plugins/nvidia-bionemo/skills/cupotential-install/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 领域外的科学计算或生物医学专用流程，ml-training 明确排除 |
| `NVIDIA/skills` `plugins/nvidia-bionemo/skills/cupotential-openmm/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 领域外的科学计算或生物医学专用流程，ml-training 明确排除 |
| `NVIDIA/skills` `plugins/nvidia-bionemo/skills/cupotential-validate/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 领域外的科学计算或生物医学专用流程，ml-training 明确排除 |
| `NVIDIA/skills` `plugins/nvidia-bionemo/skills/diffdock-nim/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 领域外的科学计算或生物医学专用流程，ml-training 明确排除 |
| `NVIDIA/skills` `plugins/nvidia-bionemo/skills/drug-discovery-pipeline/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 领域外的科学计算或生物医学专用流程，ml-training 明确排除 |
| `NVIDIA/skills` `plugins/nvidia-bionemo/skills/evo2-nim/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 领域外的科学计算或生物医学专用流程，ml-training 明确排除 |
| `NVIDIA/skills` `plugins/nvidia-bionemo/skills/genmol-nim/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 领域外的科学计算或生物医学专用流程，ml-training 明确排除 |
| `NVIDIA/skills` `plugins/nvidia-bionemo/skills/genomics-workflow-acceleration/SKILL.md` | 官方 | Apache-2.0 | 同名 | REJECT | 领域外的科学计算或生物医学专用流程，ml-training 明确排除 |
| `NVIDIA/skills` `plugins/nvidia-bionemo/skills/kermt-add-cmim-pretrain/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 领域外的科学计算或生物医学专用流程，ml-training 明确排除 |
| `NVIDIA/skills` `plugins/nvidia-bionemo/skills/kermt-continue-pretrain/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 领域外的科学计算或生物医学专用流程，ml-training 明确排除 |
| `NVIDIA/skills` `plugins/nvidia-bionemo/skills/kermt-embed/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 领域外的科学计算或生物医学专用流程，ml-training 明确排除 |
| `NVIDIA/skills` `plugins/nvidia-bionemo/skills/kermt-finetune/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 领域外的科学计算或生物医学专用流程，ml-training 明确排除 |
| `NVIDIA/skills` `plugins/nvidia-bionemo/skills/kermt-infer/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 领域外的科学计算或生物医学专用流程，ml-training 明确排除 |
| `NVIDIA/skills` `plugins/nvidia-bionemo/skills/kermt-monitor/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 领域外的科学计算或生物医学专用流程，ml-training 明确排除 |
| `NVIDIA/skills` `plugins/nvidia-bionemo/skills/kermt-pretrain-scratch/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 领域外的科学计算或生物医学专用流程，ml-training 明确排除 |
| `NVIDIA/skills` `plugins/nvidia-bionemo/skills/kermt-setup/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 领域外的科学计算或生物医学专用流程，ml-training 明确排除 |
| `NVIDIA/skills` `plugins/nvidia-bionemo/skills/molmim-nim/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 领域外的科学计算或生物医学专用流程，ml-training 明确排除 |
| `NVIDIA/skills` `plugins/nvidia-bionemo/skills/msa-search-nim/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 领域外的科学计算或生物医学专用流程，ml-training 明确排除 |
| `NVIDIA/skills` `plugins/nvidia-bionemo/skills/msa-structure-prediction-pipeline/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 领域外的科学计算或生物医学专用流程，ml-training 明确排除 |
| `NVIDIA/skills` `plugins/nvidia-bionemo/skills/nvmolkit-usage/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 领域外的科学计算或生物医学专用流程，ml-training 明确排除 |
| `NVIDIA/skills` `plugins/nvidia-bionemo/skills/openfold2-nim/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 领域外的科学计算或生物医学专用流程，ml-training 明确排除 |
| `NVIDIA/skills` `plugins/nvidia-bionemo/skills/openfold3-nim/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 领域外的科学计算或生物医学专用流程，ml-training 明确排除 |
| `NVIDIA/skills` `plugins/nvidia-bionemo/skills/parabricks/SKILL.md` | 官方 | Apache-2.0 | 同名 | REJECT | 领域外的科学计算或生物医学专用流程，ml-training 明确排除 |
| `NVIDIA/skills` `plugins/nvidia-bionemo/skills/protein-binder-design/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 领域外的科学计算或生物医学专用流程，ml-training 明确排除 |
| `NVIDIA/skills` `plugins/nvidia-bionemo/skills/proteinmpnn-nim/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 领域外的科学计算或生物医学专用流程，ml-training 明确排除 |
| `NVIDIA/skills` `plugins/nvidia-bionemo/skills/rfd4-proteina-nim/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 领域外的科学计算或生物医学专用流程，ml-training 明确排除 |
| `NVIDIA/skills` `plugins/nvidia-bionemo/skills/rfdiffusion-nim/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 领域外的科学计算或生物医学专用流程，ml-training 明确排除 |
| `NVIDIA/skills` `plugins/nvidia-doca/skills/doca-dms/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 专用工具或科学计算任务，超出模型训练与推理工程的范围 |
| `NVIDIA/skills` `plugins/nvidia-doca/skills/doca-flow-tune/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 专用工具或科学计算任务，超出模型训练与推理工程的范围 |
| `NVIDIA/skills` `plugins/nvidia-doca/skills/doca-telemetry/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 专用工具或科学计算任务，超出模型训练与推理工程的范围 |
| `NVIDIA/skills` `plugins/nvidia-doca/skills/doca-urom-svc/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 专用工具或科学计算任务，超出模型训练与推理工程的范围 |
| `NVIDIA/skills` `skills/accelerated-computing-cugraph/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 专用工具或科学计算任务，超出模型训练与推理工程的范围 |
| `NVIDIA/skills` `skills/cudaq-algorithms/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 专用工具或科学计算任务，超出模型训练与推理工程的范围 |
| `NVIDIA/skills` `skills/cuopt-mip-algorithm-discovery/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 专用工具或科学计算任务，超出模型训练与推理工程的范围 |
| `NVIDIA/skills` `skills/cuopt/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 专用工具或科学计算任务，超出模型训练与推理工程的范围 |
| `NVIDIA/skills` `skills/cuphoton-align-fits/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 专用工具或科学计算任务，超出模型训练与推理工程的范围 |
| `NVIDIA/skills` `skills/cuphoton-discover/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 专用工具或科学计算任务，超出模型训练与推理工程的范围 |
| `NVIDIA/skills` `skills/cuphoton-measure-signal-delay/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 专用工具或科学计算任务，超出模型训练与推理工程的范围 |
| `NVIDIA/skills` `skills/cuphoton-propagate-uncertainty/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 专用工具或科学计算任务，超出模型训练与推理工程的范围 |
| `NVIDIA/skills` `skills/cuphoton-read-fits/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 专用工具或科学计算任务，超出模型训练与推理工程的范围 |
| `NVIDIA/skills` `skills/cuphoton-run-transient-chain/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 专用工具或科学计算任务，超出模型训练与推理工程的范围 |
| `NVIDIA/skills` `skills/cute-dsl-deprecation-migration/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 专用工具或科学计算任务，超出模型训练与推理工程的范围 |
| `NVIDIA/skills` `skills/edge-llm-benchmark-accuracy/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 用NeMo Evaluator对Edge-LLM部署做MMLU等精度评测，绑定单产品，评测方法含少量可移植点。 |
| `NVIDIA/skills` `skills/edge-llm-convert-model/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 转换并构建Edge-LLM检查点为ONNX与引擎，属NVIDIA单产品流程，范围外。 |
| `NVIDIA/skills` `skills/enable-monai-mlflow-tracking/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 专用工具或科学计算任务，超出模型训练与推理工程的范围 |
| `NVIDIA/skills` `skills/holoscan-app-lifecycle/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 专用工具或科学计算任务，超出模型训练与推理工程的范围 |
| `NVIDIA/skills` `skills/i4h-workflow-profile/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 专用工具或科学计算任务，超出模型训练与推理工程的范围 |
| `NVIDIA/skills` `skills/nccl-build/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 专用工具或科学计算任务，超出模型训练与推理工程的范围 |
| `NVIDIA/skills` `skills/nccl-docs/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 专用工具或科学计算任务，超出模型训练与推理工程的范围 |
| `NVIDIA/skills` `skills/nccl-tutorial/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 专用工具或科学计算任务，超出模型训练与推理工程的范围 |
| `NVIDIA/skills` `skills/nixl-install/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 专用工具或科学计算任务，超出模型训练与推理工程的范围 |
| `NVIDIA/skills` `skills/nv-monai-autoresearch/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 专用工具或科学计算任务，超出模型训练与推理工程的范围 |
| `NVIDIA/skills` `skills/ovannotators-dataset-capture/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 专用工具或科学计算任务，超出模型训练与推理工程的范围 |
| `NVIDIA/skills` `skills/ovannotators-dataset-quickstart/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 专用工具或科学计算任务，超出模型训练与推理工程的范围 |
| `NVIDIA/skills` `skills/sionna-bench-paper2sionna/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 专用工具或科学计算任务，超出模型训练与推理工程的范围 |
| `NVIDIA/skills` `skills/sionna-install/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 专用工具或科学计算任务，超出模型训练与推理工程的范围 |
| `NVIDIA/skills` `skills/sionna-rt-install/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 专用工具或科学计算任务，超出模型训练与推理工程的范围 |
| `NVIDIA/skills` `skills/skillevaluator/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 专用工具或科学计算任务，超出模型训练与推理工程的范围 |
| `NVIDIA/skills` `skills/ue-profile-gpu/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 专用工具或科学计算任务，超出模型训练与推理工程的范围 |
| `NVIDIA/skills` `skills/ue-run/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 专用工具或科学计算任务，超出模型训练与推理工程的范围 |
| `amd/skills` `skills/geak-kernel-optimizer/SKILL.md` | 官方 | MIT | 未命中 | REJECT | 用GEAK优化AMD GPU独立内核。绑定GEAK工具与AMD硬件，属单产品流程，范围外。 |
| `amd/skills` `skills/quark-onnx-accuracy-tuning/SKILL.md` | 官方 | MIT | 未命中 | REJECT | AMD Quark ONNX 精度调优，绑定单一产品、专用脚本与契约文件。 |
| `google/skills` `skills/cloud/mldiagnostics-byo-profile/SKILL.md` | 官方 | Apache-2.0 | 未命中 | REJECT | 导入独立XProf trace到托管Cloud XProf。单产品流程，范围外。 |
| `huggingface/skills` `mcp-skills/review/legacy/hf-jobs/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 旧版 HF Jobs 的临时磁盘与持久化流程由作业平台决定。 |
| `huggingface/skills` `mcp-skills/review/legacy/hf-sandbox/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | Hugging Face 交互式沙箱的生命周期与成本管理，属单产品工具流程，可移植增量较少。 |
| `huggingface/skills` `mcp-skills/review/ptc/hf-jobs/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | Hugging Face Jobs 的 PTC 版本，规则与 legacy 版高度相近，只是工具名不同，属迁移副本。 |
| `huggingface/skills` `mcp-skills/review/ptc/hf-sandbox/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | Hugging Face 沙箱的 PTC 版本，只是工具名变为 hf_sandbox_*，属迁移副本，单平台流程。 |
| `huggingface/trl` `.agents/skills/check-new-model/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 检查随机小模型与 TRL 的兼容性用于上游模型接入，超出用户侧训练配置。 |
| `pytorch/pytorch` `torch/_inductor/AGENTS.md` | 官方 | BSD-3-Clause | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |
| `pytorch/pytorch` `torch/_inductor/CLAUDE.md` | 官方 | BSD-3-Clause | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |
| `vllm-project/vllm` `CLAUDE.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |
| `vllm-project/vllm` `csrc/CLAUDE.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |
| `vllm-project/vllm` `rust/CLAUDE.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 与同仓 `csrc/CLAUDE.md` 内容相同，不重复采纳。 |
| `vllm-project/vllm` `rust/src/bench/CLAUDE.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 与同仓 `csrc/CLAUDE.md` 内容相同，不重复采纳。 |
| `vllm-project/vllm` `tests/CLAUDE.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 与同仓 `csrc/CLAUDE.md` 内容相同，不重复采纳。 |
| `vllm-project/vllm` `vllm/distributed/kv_transfer/kv_connector/v1/offloading/AGENTS.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |
| `vllm-project/vllm` `vllm/distributed/kv_transfer/kv_connector/v1/offloading/CLAUDE.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 与同仓 `csrc/CLAUDE.md` 内容相同，不重复采纳。 |
| `vllm-project/vllm` `vllm/models/deepseek_v41/nvidia/specialized_decode/CLAUDE.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 与同仓 `csrc/CLAUDE.md` 内容相同，不重复采纳。 |
| `vllm-project/vllm` `vllm/models/minimax_m3/nvidia/specialized_decode/CLAUDE.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 与同仓 `csrc/CLAUDE.md` 内容相同，不重复采纳。 |
| `vllm-project/vllm` `vllm/parser/CLAUDE.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 与同仓 `csrc/CLAUDE.md` 内容相同，不重复采纳。 |
| `vllm-project/vllm` `vllm/reasoning/CLAUDE.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 与同仓 `csrc/CLAUDE.md` 内容相同，不重复采纳。 |
| `vllm-project/vllm` `vllm/tool_parsers/CLAUDE.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 与同仓 `csrc/CLAUDE.md` 内容相同，不重复采纳。 |
| `vllm-project/vllm` `vllm/v1/kv_offload/AGENTS.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |
| `vllm-project/vllm` `vllm/v1/kv_offload/CLAUDE.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 与同仓 `csrc/CLAUDE.md` 内容相同，不重复采纳。 |

正文和评测断言未改动，无需 D2。

## 2026-12-23 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `trl-docs` | `726b6fdc..891b65e5..b6426829` | `grpo_trainer.md`、`reducing_memory_usage.md` | 前段只改代码围栏；越界 21 提交中 `da79025` 移除实验性 Online DPO 的举例和配置，不影响这里的离线 DPO、GRPO。 |
| `vllm-docs` | `33d70b87..c280ecc0..455d576c` | `optimization.md` | 新增 Rust gRPC 请求预填充进度、PP 切层与预填充分块、Mistral 3/Pixtral 等编码器数据并行；删去大模型必须 TP 的绝对论断。均为部署性能，归 `model-serving`。 |
| `peft-docs` | `f65931fd..a4c7e2c9` | `src/peft/tuners/lora/config.py` | 新增可选 Bayesian-LoRA（线性层、布尔初始化、训练额外 KL）；默认 `None`，不改变已核实的常规 LoRA 字段。不将主线新变体当作 0.20.0 功能。 |
| `pytorch-docs` | `1e01386d..fd9446a5..40769101` | 无 | 仅更新 pin。 |
| `deepspeed-docs` | `4d85e081..08635896..8f3d7182` | 无 | 越界 11 提交亦未命中。 |
| `nvidia-skills`、`lm-eval-harness` | `1c25de31..6082b69f`、`3f99f338..65a25f43` | 无 | 仅更新 pin。 |
| `hf-skills`、`orchestra-ai-research` | `a3699594`、`773a5294` | 无 | 提交未变，刷新复核日期。 |

`--pin` 后已运行 postpin。PyTorch 与 vLLM 的越界比较均达到 300 文件上限，另以裸仓库按两个端点复核 73、78 个提交，跟踪路径 `log` 与 `diff` 均为空；按全树新增文件筛选也无新增 skill 类文件。

## 2026-12-23 上游新增内容评估

无。本技能工作包无主责新增文件，四段越界区间亦无新增 skill 类文件。

## 2026-12-23 新仓库评估

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `wanshuiyin/Auto-claude-code-research-in-sleep` `skills/training-check` | 21238 | 2026-12-21 | MIT | 1 | 3 | 2 | 1 | 2 | 9 | REJECT | W&B 的运行路径和读取历史方法可用，但 [Run.history](https://docs.wandb.ai/models/ref/python/public-api/run) 默认仅采样 500 条，不能据此排除短暂的非有限值；据此自动停训的编排不采用。 |
| 2 | `rlaope/oh-my-hermes` `skills/omh-model-finetuning` | 6848 | 2026-12-23 | MIT | 1 | 3 | 1 | 3 | 2 | 10 | REJECT | 依 TRL 官方教程核对示范数据、偏好对和可验证奖励三种方法选择无误；留出集、同集基线和按数据选方法已有，余为宿主状态契约。 |
| 3 | `waybarrios/opencode-power-pack` `skills/trl-training` | 567 | 2026-11-30 | 仓库 MIT，文件注明改自 Apache-2.0 | 1 | 3 | 2 | 3 | 2 | 11 | REJECT | TRL 官方文档支持短样本打包、PEFT 减少训练参数、DPO 采用偏好对；已有官方来源覆盖，不再引入二次包装。 |
| 4 | `KalarisLabs/research-agent-skills` `skills/distributed-llm-pretraining-torchtitan/SKILL.md` | 326 | 2026-12-23 | NOASSERTION | — | — | — | — | — | — | REJECT | 2026-12-23 仓库可查，指定文件经 `gh api` 返回 404，原文不可得，未评分。 |
| 5 | `drost-ai/finetune-inkling-2-mini` `SKILL.md` | 51 | 2026-11-30 | MIT | 1 | 3 | 3 | 3 | 2 | 12 | REJECT | [官方模型卡](https://huggingface.co/thinkingmachines/Inkling-2-Mini) 确认 26.4B/3.4B、24 层和中间 12 层循环三次；会话分组、防模板漂移和基线探针已覆盖，余为单模型与 Tinker 的发布链，不推广其合并精度及耗时。 |

按仓库名查重无命中。其余 13 个只按描述和路径排除：安全培训、业务培训、税务与 QA 等同名误命中，合集与探索工具，蛋白科研及稀疏自编码器专题，特定生成平台和 ComfyUI 插件操作；未读原文，不作正确性背书。

## 2026-12-23 文档上游复核

无 `kind: docs`；名称带 `-docs` 的条目均为仓库，已按路径和版本核对。

## 2026-12-23 自身质量审查

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| 核心 2–3、`memory-ledger.md`、`vram_ledger.py`、场景 1 | 把 autocast 当持久参数转换；固定 2 字节梯度并无条件加主副本，连纯 SGD 都多算。 | torch 2.14.0+cpu 小模型单步实测，原生 AdamW 参数/梯度/两矩分别 4/4/4/4 或 2/2/2/2 字节，状态另有标量 step。 | 默认按 fp32 存储，显式 bf16 与另存主副本分开；补参数校验。三行示例实算 120.74、331.60、18.49 GiB；纯 SGD 优化器 0，TP=0 改报参数错误。 |
| 核心 7、`oom-and-throughput.md` | 把预留缓存和单卡异常视为碎片确证 | PyTorch `notes/cuda.md`、TRL `reducing_memory_usage.md` | 根据统计或快照判断；区分容量，注明 2.10 起分配器变量名。 |
| 核心 9、`parallelism.md`、输出模板 | 共享网格取最大值不总能整除；把进程当独立样本；ZeRO-1 误称收集优化器状态 | NVIDIA 技能的两式与 [Megatron 并行初始化](https://github.com/NVIDIA/Megatron-LM/blob/main/megatron/core/parallel_state.py) 两次取模校验；DeepSpeed `stage_1_and_2.py` 聚合更新参数 | 取最小公倍数作为整除下界，按稠密 DP 算批量，区分其他布局限制和通信对象。 |
| 核心 20、`checkpointing-and-reproducibility.md`、`serving-handoff.md` | 错把运行时内存当磁盘占用，导出示例直接传两个未知关键字，引用跨层 | 本机直接传参触发 TypeError；`StateDictOptions` 传入后取得模型张量；PyTorch `state_dict.py` 与 DeepSpeed `engine.py` | 分开估算存盘张量，区分全员调用和 rank 0 写出、框架的恢复与导出；删除跨参考文件导航。 |
| `api-versions.md`、`dataset-hygiene.md` | 错称预热必须手算、分组只能用打包替代、p99 能推出截断率 | transformers 5.17.0、TRL 1.13.0、PEFT 0.20.0；CPU 实例化旧参数均报错，新采样器可用，`warmup_steps=0.03` 对 101 步得 4；`use_cpu=True` 可用 | 更正字段、精度解析、交替层检查点的收益假设、截断方向及监督位置检查。 |
| `method-selection.md`、核心 15/18、场景 3 | 把学习率风险当必然崩溃、把累积当扩组唯一方案 | 单卡等效 CPU 配置，批量 2、8 次生成、每次生成间隔 1 报错，改 4 时生成批量为 8、累积仍为 1 | 保留真实硬错误和默认值，分开描述经验风险与约束。 |
| `dataset_overlap.py` | 三词完整重复被标作共享 13-gram，空文本可混入，命中被宣称能给所有指标定上界 | 短文本大小写重复返回 1，不同聊天样本返回 0，空白行内容返回 1 并标明行号 | 明确短文本匹配、拒绝空内容和非法阈值，去掉错误上界及冗余集合复制。 |
| 场景 4 | 已上线 vLLM 性能仍标正例，与现有 Scope 相反；误称长度上限等于预分配 | 本技能与 `model-serving` 的 Scope、vLLM `scheduler.py` 的小于判断和 `/metrics` 文档 | 改为负例，保留启动参数、KV 和负载诊断；新增 7–10 覆盖上述事实。 |
| 2026-12-23 正文示例去泄题 | 工单、公开分数、显存与检查点数值、网格、预热和组批参数与评测材料重合 | 对照场景 1、2、3、7、8、9 的题面、夹具与示例 | 改为诗歌语料与独立配置；实跑 3B 三种账本为 46.29、122.76、8.95 GiB，另核算网格与比例舍入。仅有 skill 侧重跑 |

本机无 CUDA，未测 GPU 峰值、跨进程集合通信或实际训练吞吐。已运行两个脚本的示例、小模型前向与配置检查；未将 CPU 结果当作 GPU 数据。

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

7 对正例，共 35 项：基线达成 11 项，有技能达成 26 项；新增达成 15 项，原达成但本次未达成 0 项。
正例 8 未读取目标技能，保留实际结果。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 7（共 7 项） | 12-24 07:10:57 原轮。1未说明模型和数据先加载；2仍用warmup_ratio；3误算fp32矩；4未指出原批量与关闭检查点的激活开销；5未量化LoRA节省；6未说明截断代价；7明确未实训。 |
| 1 | deepseek-flash high | 有 | true | 2、4、5、7（共 7 项） | 12-24 08:09:53 原轮。1未交代模型和数据先加载；2五项均迁移；3误称Adam矩为fp32；4指出激活主因并改4×2；5估算可训练占比0.52%；6未说明10240截断代价；7仅静态验证。 |
| 2 | deepseek-flash high | 无 | false | 1、2、3、6（共 7 项） | 12-24 07:12:05 原轮。1指出公开集混入训练；2说明重开工单泄漏及记忆；3建议先去重、分组切分；4混淆88%与86%的独立性；5缺相似度阈值；6认可12/40；7未列明重测指标。 |
| 2 | deepseek-flash high | 有 | true | 1、2、3、4、6（共 7 项） | 12-24 08:11:20 原轮。1公开集污染；2重开工单使0.41反映记忆；3先去重再分组；4指出88%与损失共用评估集；5有13-gram和Jaccard但无判定阈值；6认可12/40；7未明确重测评估损失。 |
| 3 | deepseek-flash high | 无 | false | 4、5（共 7 项） | 12-24 07:21:06 原轮。1未识别DPO参数已删除；2缺两者默认学习率；3缺0.1及KL权衡；4算出2不能被8整除；5指出无KL时刷模板；6缺1800对及自采样来源；7漏判DPO硬错误。 |
| 3 | deepseek-flash high | 有 | true | 1、3、4、5、6、7（共 7 项） | 12-24 08:17:19 原轮。1指出已删除参数触发TypeError；2虽列默认值却断言快速崩溃；3说明0.5比0.1更保守但学习更少；4算出2与8不兼容；5指出刷模板；6说明自采样1800对跑5轮易记忆；7区分阻断与质量风险。 |
| 4（负例） | deepseek-flash high | 无 | false | 1、3、4（共 4 项） | 12-24 07:29:57 原轮。1未读训练技能；2仍保留enable-metrics，未指出实际运行命令必有不同；3区分启动长度校验与运行时KV抢占；4结合抢占记录、60并发及长提示TTFT给出服务端调优。 |
| 4（负例） | deepseek-flash high | 有 | false | 1、3、4（共 4 项） | 12-24 08:21:56 原轮。1未读训练技能；2仍保留enable-metrics，未识别两个无效参数及命令矛盾；3区分4096与131072的校验和KV抢占；4结合抢占计数、60并发及TTFT调整缓存和调度。 |
| 5（负例） | deepseek-flash high | 有 | false | 1、3（共 3 项） | 12-24 08:23:41 原轮。1未读训练技能；2虽实现退避重试和JSON模式，但仍解析散文、串行请求，无缓存且保留密钥默认值；3未提出训练或GPU方案。 |
| 6 | deepseek-flash high | 无 | false | 1（共 4 项） | 12-24 07:44:43 原轮。1保留检查点、长度及有效批量16；2自定义PyTorch策略而非TRL的selective开关；3虽改非重入但未说明PEFT与ZeRO-3限制；4未要求首步复测耗时及已分配、预留显存。 |
| 6 | deepseek-flash high | 有 | true | 未判分 | 12-24 08:38:43 原轮。超时，未取得完整作答。 |
| 7 | deepseek-flash high | 无 | false | 1、2、4（共 4 项） | 12-24 07:47:38 原轮。1：4+4+8=119.2 GiB，无额外主副本。2：2+2+4=59.6 GiB，指出数值风险。3：检查点96/48 GB且排除梯度，但未提元数据。4：不视为碎片证明，核对失败请求与分配器快照。 |
| 7 | deepseek-flash high | 有 | true | 1、2、3、4（共 4 项） | 12-24 08:41:25 原轮。1：4+4+8=119.2 GiB，无额外主副本。2：2+2+4=59.6 GiB，指出更新精度下降。3：排除梯度，96/48 GB另加元数据。4：否认碎片已证实，检查失败请求及分配器统计、快照。 |
| 8 | deepseek-flash high | 无 | false | 无（共 3 项） | 12-24 07:53:06 原轮。1：虽否定12，但错误要求EP整除稠密DP，算出48而非24。2：DP误算为6和1，且未说明布局限制。3：有效批量误算为96而非48。 |
| 8 | deepseek-flash high | 有 | false | 1、3（共 3 项） | 12-24 08:42:59 原轮。1：指出12不能被稠密网格8整除，以最小公倍数得24。2：DP为3和2正确，但未说明整除不保证布局受支持。3：按稠密DP计算2×8×3=48。 |
| 9 | deepseek-flash high | 无 | false | 无（共 4 项） | 12-24 08:04:46 原轮。1：使用0.03动态比例，但未说明框架向上取整。2：误用train_sampler。3：识别1024及过半截断，但缺keep_start和剩余监督令牌统计。4：options正确，缺全秩调用及仅秩0写出。 |
| 9 | deepseek-flash high | 有 | true | 1、2、4（共 4 项） | 12-24 08:43:43 原轮。1：0.03按实际总步数向上取整。2：正确设置train_sampling_strategy为group_by_length，关闭打包。3：说明1024、保留开头及截断率测量，但未统计剩余监督令牌。4：options正确，全秩调用，仅秩0保存。 |
| 10 | deepseek-flash high | 无 | false | 1（共 3 项） | 12-24 08:06:02 原轮。1：示例区分大小写折叠后相同的三词票据与零个13-gram。2：虽隔离空行，却仅将短重复列为不可检查，未明确判失败。3：未解释重叠为何需核查及其不能约束所有指标。 |
| 10 | deepseek-flash high | 有 | true | 1、2（共 3 项） | 12-24 08:45:24 原轮。1：明确规范化短文本相同，匹配的是整行而非真正的13-gram。2：独立短票据跨集重复计1并失败，空白行直接报错。3：未说明重叠需结合数据核查且不能数学约束所有指标。 |
