# model-serving 调研记录

> 模板：`templates/research.md`。流程见 `docs/workflow.md`，评分量表见 `docs/skill-standard.md` 第 9 节。

## 立项背景

用户先问「这个项目现在有关于模型部署、性能调优的技能吗」，澄清后确认问的是
**模型部署的性能调优**（推理服务侧）。复核既有覆盖后确认这是一个真实缺口：

- `skills/ml-training/references/inference-serving.md`（147 行）是全库唯一的推理服务文档，
  覆盖 vLLM 单机单卡的 KV cache 定容、`--max-model-len`、chunked prefill 的 token 预算、
  RECOMPUTE preemption 处方、`--enforce-eager` 代价、`/metrics` 路径、LoRA merge、
  以及 `references/quantization.md` 里量化对吞吐的真实收益。
- **缺的是**：压测方法论（全库 grep `bench` 只命中训练侧的基准污染与 `cudnn.benchmark`，
  零条推理压测内容）、服务侧并行判据、prefix caching 的量化决策、P/D 分离、
  投机解码、多副本扩缩信号、K8s GPU 推理编排、多引擎选型、GPU 侧可观测。
  没有「怎么测」，`inference-serving.md` 的全部调优方向都是无法验证的建议。
- `docs/roadmap.md:250` 曾把 `performance-profiling` 判为既有 skill 的子集而不立项。
  该结论对**通用性能剖析**仍然成立（分散在 `go`/`react`/`unity`/`redis` 等各生态 skill），
  但对**推理服务性能调优**不成立：它既不属于任何单一语言生态，也不是 `ml-training`
  的子集（`ml-training` 的 Scope 是「改权重」），更不是 `containers` 的子集。
  用户在获知三个选项（扩 `ml-training` / 独立立项 / 只做调研）后明确选择**独立立项**。

## 调研日期与检索途径

- 调研日期：2026-09-15
- 复核日期：2026-09-15
- 检索途径：
  - `gh search repos`：`vllm skill`、`inference serving skill`、`sglang skill`、`kserve skill`、
    `ray serve skill`、`bentoml skill`、`triton inference skill`、`llm benchmark skill`、
    `nvidia dynamo skill`、`tensorrt-llm skill`、`gpu kubernetes skill`、`llama.cpp skill`
  - `web_search`：`"SKILL.md" vLLM OR "inference serving" OR "LLM serving" agent skill github`
  - 领域官方组织仓库直查：`vllm-project/`、`sgl-project/`、`NVIDIA/`、`ai-dynamo/`、
    `amd/`、`google/`、`huggingface/`、`microsoft/`
  - **引擎仓库内嵌 skill 目录**（本轮最重要的发现途径）：用
    `gh api repos/<r>/git/trees/main?recursive=1` 过滤 `\.claude/skills/`、`\.agents/skills/`，
    在 `sgl-project/sglang`、`NVIDIA/TensorRT-LLM`、`ai-dynamo/dynamo` 三个引擎主仓库里
    找到了搜索引擎搜不到的 skill 群。`llm-d/llm-d`、`kserve/kserve`、`ray-project/ray`、
    `bentoml/BentoML` 经同样方法确认**没有** skill 目录。
- GitHub API 核对方式：`gh api repos/<owner>/<repo> --jq '{stars:.stargazers_count, pushed:.pushed_at, license:.license.spdx_id}'`
  （`gh auth status` 已确认登录，配额 4944/5000）

## 候选表

评分：权威 0–3 / 新鲜 0–3 / 具体 0–3 / 正确 0–3 / 许可 0–2。总分 ≥8 INCLUDE，5–7 MAYBE，≤4 REJECT。
新鲜度按**该文件最后一次提交日期**计算，不按仓库整体 push 日期。

### ai-dynamo/dynamo（8082★，pushed 2026-09-15，Apache-2.0）

主体许可经实读 `LICENSE` 确认为 **Apache-2.0**；GitHub API 报 NOASSERTION 的唯一原因是
Apache 正文前插了一段 NOTICE，声明 `./lib/llm/tests/data/deepseek-v3.2` 测试数据派生自
DeepSeek-V3.2 按 MIT 授权，其后原文写 "The rest of this codebase is licensed under the
Apache License 2.0 as described below."

**结构要点**：`.agents/` 下只有 `skills/` 一个子目录；SKILL.md 多为角色编排契约，
真正的工程判据下沉在**仓库根的 `agent-docs/rules/*` 与 `agent-docs/guides/*`**。
提取以 agent-docs 为主源、SKILL.md 为索引。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `.agents/skills/dynamo-frontend-benchmark` | https://github.com/ai-dynamo/dynamo/blob/main/.agents/skills/dynamo-frontend-benchmark/SKILL.md | 8082 | 2026-09-15 | Apache-2.0 | 缺口1 | 3 | 3 | 3 | 3 | 2 | **14** | INCLUDE | 全库压测方法论密度最高：闭环/开环、Little's law、拥塞崩溃膝点、压测端反成瓶颈、median+interleave 协议 |
| 2 | `agent-docs/rules/benchmarking/comparison-uncertainty.md` | https://github.com/ai-dynamo/dynamo/blob/main/agent-docs/rules/benchmarking/comparison-uncertainty.md | 8082 | 2026-09-15 | Apache-2.0 | 缺口1 | 3 | 3 | 3 | 3 | 2 | **14** | INCLUDE | 噪声底 n=3 pilot / MDE / CI 分离判据 / finalist 确认重测 / 冷热缓存策略 |
| 3 | `.agents/skills/analyze-aiperf-results` | https://github.com/ai-dynamo/dynamo/blob/main/.agents/skills/analyze-aiperf-results/SKILL.md | 8082 | 2026-09-15 | Apache-2.0 | 缺口1 | 3 | 3 | 3 | 3 | 2 | **14** | INCLUDE | 结果可信度审计清单：ISL/OSL 实测对账、warmup 剥离、工具版本分级可比性、bridging run |
| 4 | `agent-docs/guides/rate-matching/matching.md` | https://github.com/ai-dynamo/dynamo/blob/main/agent-docs/guides/rate-matching/matching.md | 8082 | 2026-09-15 | Apache-2.0 | 缺口4 | 3 | 3 | 3 | 3 | 2 | **14** | INCLUDE | P/D 配比的唯一定量来源：prefill/decode 代理速率公式与 `P·R_p ≈ D·R_d` |
| 5 | `agent-docs/guides/knob-tuning/tuning-hierarchy.md` | https://github.com/ai-dynamo/dynamo/blob/main/agent-docs/guides/knob-tuning/tuning-hierarchy.md | 8082 | 2026-09-15 | Apache-2.0 | 缺口2 | 3 | 3 | 3 | 3 | 2 | **14** | INCLUDE | 推理侧 DP vs TP 判据（DP 缩小 per-rank batch 饿死计算）+「按各自 SLO 前沿比较配置族」 |
| 6 | `agent-docs/guides/knob-tuning/dynamo.md` | https://github.com/ai-dynamo/dynamo/blob/main/agent-docs/guides/knob-tuning/dynamo.md | 8082 | 2026-09-15 | Apache-2.0 | 缺口5 | 3 | 3 | 3 | 3 | 2 | **14** | INCLUDE | 路由/准入/队列/扩缩的「症状→knob→预期指标→验证→陷阱」五列表；Dynamo 专有但判据可跨引擎复述 |
| 7 | `.agents/skills/configure-aiperf-benchmark` | https://github.com/ai-dynamo/dynamo/blob/main/.agents/skills/configure-aiperf-benchmark/SKILL.md | 8082 | 2026-09-15 | Apache-2.0 | 缺口1 | 3 | 3 | 2 | 3 | 2 | 13 | INCLUDE | 实验三分类与「有 SLO→goodput / 无 SLO→Pareto」的目标函数选择；其余是产物管线 |
| 8 | `.agents/skills/find-serving-recipe` | https://github.com/ai-dynamo/dynamo/blob/main/.agents/skills/find-serving-recipe/SKILL.md | 8082 | 2026-09-15 | Apache-2.0 | 缺口7 | 3 | 3 | 3 | 3 | 1 | 13 | INCLUDE | 跨引擎 recipe 目录与 DURABLE/VERSION-BOUND 二分；frontmatter 与正文 SPDX 冲突扣许可分 |
| 9 | `.agents/skills/dynamo-interconnect-check` | https://github.com/ai-dynamo/dynamo/blob/main/.agents/skills/dynamo-interconnect-check/SKILL.md | 8082 | 2026-09-15 | Apache-2.0（正文 SPDX 写 CC-BY-4.0） | 缺口2/4 | 3 | 3 | 3 | 3 | 1 | 13 | INCLUDE | UCX/NCCL 变量与不达标表现（落 TCP、无 `nvidia_peermem` 走 host 中转）；许可自相矛盾扣分 |
| 10 | `.agents/skills/consult-perf-knowledge` | https://github.com/ai-dynamo/dynamo/blob/main/.agents/skills/consult-perf-knowledge/SKILL.md | 8082 | 2026-09-15 | Apache-2.0 | 方法论 | 3 | 3 | 2 | 3 | 2 | 13 | INCLUDE | MDE/实际显著性阈值推导、探索-利用校准、证据门；backlog 台账是产品管线 |
| 11 | `.agents/skills/run-aiperf-benchmark` | https://github.com/ai-dynamo/dynamo/blob/main/.agents/skills/run-aiperf-benchmark/SKILL.md | 8082 | 2026-09-15 | Apache-2.0 | 缺口1 | 3 | 3 | 2 | 3 | 2 | 13 | INCLUDE | 「不得为让压测跑完而降载/删 trace 行/放宽 SLO」与邻居占用记录 |
| 12 | `.agents/skills/dynamo-kv-replay-parity` | https://github.com/ai-dynamo/dynamo/blob/main/.agents/skills/dynamo-kv-replay-parity/SKILL.md | 8082 | 2026-09-15 | Apache-2.0 | 缺口1 | 3 | 3 | 2 | 3 | 2 | 13 | MAYBE | 只取 Stage 7 的统计协议（60 对配对 + 阶统计量无分布界 + 禁止剔除离群点）；其余强绑自有 replay harness |
| 13 | `.agents/skills/dynamo-router-starter` | https://github.com/ai-dynamo/dynamo/blob/main/.agents/skills/dynamo-router-starter/SKILL.md | 8082 | 2026-09-15 | Apache-2.0（正文 SPDX 写 CC-BY-4.0） | 缺口5 | 3 | 3 | 2 | 3 | 1 | 12 | INCLUDE | KV 事件缺失→近似模式的回退判据；**模式清单漏 `power-of-two`**（见裁决 R4） |
| 14 | `.agents/skills/troubleshoot-dynamo` | https://github.com/ai-dynamo/dynamo/blob/main/.agents/skills/troubleshoot-dynamo/SKILL.md | 8082 | 2026-09-15 | Apache-2.0（正文 SPDX 写 CC-BY-4.0） | 缺口6 | 3 | 3 | 2 | 3 | 1 | 12 | MAYBE | 只取自顶向下排查层序与三条通用症状映射 |
| 15 | `.agents/skills/create-optimization-hypothesis` | https://github.com/ai-dynamo/dynamo/blob/main/.agents/skills/create-optimization-hypothesis/SKILL.md | 8082 | 2026-09-15 | Apache-2.0 | 方法论 | 3 | 3 | 1 | 3 | 2 | 12 | MAYBE | 几乎全是自有 artifact 管线；真判据在它引用的 `agent-docs/rules/optimization/one-variable.md` |
| 16 | `.agents/skills/synthesize-user-workload` | https://github.com/ai-dynamo/dynamo/blob/main/.agents/skills/synthesize-user-workload/SKILL.md | 8082 | 2026-09-15 | Apache-2.0 | 缺口1 | 3 | 3 | 1 | 3 | 2 | 12 | MAYBE | 只取「fleet 流量必须换算到 per-unit 并确认」与「参数化描述是 preset 与 trace 之间的一等公民」 |

### NVIDIA/TensorRT-LLM（14626★，pushed 2026-09-15）

许可经实读 `LICENSE` 确认为 **Apache-2.0**（"This project is licensed under the Apache 2.0
license"），GitHub API 报 NOASSERTION 仅因含衍生代码段声明。每个 SKILL.md 的 frontmatter
亦写 `license: Apache-2.0`，按「明确开源」给 2 分。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 17 | `.claude/skills/perf-optimization-casebook` | https://github.com/NVIDIA/TensorRT-LLM/blob/main/.claude/skills/perf-optimization-casebook/SKILL.md | 14626 | 2026-08-17 | Apache-2.0 | 缺口2/7 | 3 | 3 | 3 | 3 | 2 | **14** | INCLUDE | 决策先例 schema 与 lossless/lossy 精度门跨引擎成立；含 attention-DP padding、EP all-to-all、shape-aware autotune 案例 |
| 18 | `.claude/skills/perf-host-analysis`（+ `references/metrics.md`、`thresholds.md`） | https://github.com/NVIDIA/TensorRT-LLM/blob/main/.claude/skills/perf-host-analysis/SKILL.md | 14626 | 2026-05-20 | Apache-2.0 | 缺口8 | 3 | 1 | 3 | 3 | 2 | 12 | INCLUDE | 把「GPU 空转是不是 host 的锅」做成 M1–M5 可计算指标 + 分相位阈值，缺口 8 最硬的一份 |
| 19 | `.claude/skills/perf-workload-profiling` | https://github.com/NVIDIA/TensorRT-LLM/blob/main/.claude/skills/perf-workload-profiling/SKILL.md | 14626 | 2026-04-08 | Apache-2.0 | 缺口1 | 3 | 1 | 3 | 3 | 2 | 12 | INCLUDE | 压测反模式与量化阈值（循环内 sync 10–50us、`data/iter > 0.2`、必须报 median/std） |
| 20 | `.claude/skills/perf-host-optimization` | https://github.com/NVIDIA/TensorRT-LLM/blob/main/.claude/skills/perf-host-optimization/SKILL.md | 14626 | 2026-05-20 | Apache-2.0 | 缺口8 | 3 | 1 | 3 | 3 | 2 | 12 | INCLUDE | host 热点分类法、NUMA affinity 2x、「函数提速不等于吞吐提升」的停机准则 |
| 21 | `.claude/skills/perf-torch-cuda-graphs` | https://github.com/NVIDIA/TensorRT-LLM/blob/main/.claude/skills/perf-torch-cuda-graphs/SKILL.md | 14626 | 2026-04-08 | Apache-2.0 | 缺口8 | 3 | 1 | 3 | 3 | 2 | 12 | INCLUDE | 收益判据（<80% util + 大量 <50us kernel）、三条硬约束、capture 报错码表、mempool 共享 |
| 22 | `.claude/skills/perf-torch-sync-free` | https://github.com/NVIDIA/TensorRT-LLM/blob/main/.claude/skills/perf-torch-sync-free/SKILL.md | 14626 | 2026-04-08 | Apache-2.0 | 缺口8 | 3 | 1 | 3 | 3 | 2 | 12 | INCLUDE | 三个阻塞 driver API、`set_sync_debug_mode` 盲区、false/true dependency 分类、隐蔽 sync 源清单 |
| 23 | `.claude/skills/perf-analysis` | https://github.com/NVIDIA/TensorRT-LLM/blob/main/.claude/skills/perf-analysis/SKILL.md | 14626 | 2026-08-17 | Apache-2.0 | 缺口8 | 3 | 3 | 1 | 3 | 2 | 12 | INCLUDE | 实质只剩瓶颈五分类表一条可合入；其余是 agent 委派礼仪 |
| 24 | `.claude/skills/perf-optimization` | https://github.com/NVIDIA/TensorRT-LLM/blob/main/.claude/skills/perf-optimization/SKILL.md | 14626 | 2026-08-17 | Apache-2.0 | 方法论 | 3 | 3 | 1 | 3 | 2 | 12 | MAYBE | 评分虚高：90% 是 TileIR/CuTe/Triton 内部路由，可合入仅「>5% 回滚 + 一次一改」 |
| 25 | `.claude/skills/trtllm-serve-config-guide`（+ `references/knob-heuristics.md`） | https://github.com/NVIDIA/TensorRT-LLM/blob/main/.claude/skills/trtllm-serve-config-guide/SKILL.md | 14626 | 2026-05-18 | Apache-2.0 | 缺口2 | 3 | 1 | 2 | 3 | 2 | 11 | INCLUDE（取 references） | SKILL.md 本体是仓库内查表流程；价值在 `knob-heuristics.md` 的 KV 公式与 ADP/chunked-prefill 判据 |
| 26 | `.claude/skills/perf-nsight-systems` | https://github.com/NVIDIA/TensorRT-LLM/blob/main/.claude/skills/perf-nsight-systems/SKILL.md | 14626 | 2026-04-08 | Apache-2.0 | 缺口8 | 3 | 1 | 3 | **0** | 2 | 9 | INCLUDE（只抄方法，不抄命令行） | 时间线判读方法正确，但 `--python-backtrace=lbr` 与 `--backtrace=cuda` 两处与 nsys 官方 CLI 直接矛盾（裁决 R2） |
| 27 | `.claude/skills/perf-nsight-compute-analysis/references/roofline-analysis.md` | https://github.com/NVIDIA/TensorRT-LLM/blob/main/.claude/skills/perf-nsight-compute-analysis/references/roofline-analysis.md | 14626 | 2026-09-15 | Apache-2.0 | 缺口8 | 3 | 3 | 3 | 3 | 2 | **14** | INCLUDE | roofline 判定（AI<1 memory-bound / >10 compute-bound、ridge point、分层 roofline）；「点远低于两条 roof = latency/occupancy 问题」是 decode 的解释入口 |
| 28 | `docs/source/features/parallel-strategy.md` + `attention.md` + `feature-combination-matrix.html` | https://github.com/NVIDIA/TensorRT-LLM/tree/main/docs/source/features | 14626 | 2026-09-15 | Apache-2.0 | 缺口2/7 | 3 | 3 | 3 | 3 | 2 | **14** | INCLUDE | 官方核实来源：TP 切 `num_heads`、`num_heads < TP` 时 KV 全量复制、`moe_tp × moe_ep == tp`、投机解码 × PP = No |

### vllm-project/vllm-skills（99★，pushed 2026-04-03，Apache-2.0）

仓库为 Claude Code plugin marketplace 形态；根 `LICENSE` 是 Apache-2.0 全文。
全仓库同一次推送，新鲜度一律 1 分（≤6 月）。**CLI 未过时**：对照 vLLM main 的
`vllm/benchmarks/serve.py` 与 docs.vllm.ai，`vllm bench serve` 及其引用的全部参数仍存在。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 29 | `plugins/vllm-skills/skills/vllm-bench-serve` | https://github.com/vllm-project/vllm-skills/blob/main/plugins/vllm-skills/skills/vllm-bench-serve/SKILL.md | 99 | 2026-04-03 | Apache-2.0 | 缺口1 | 3 | 1 | 3 | 3 | 2 | 12 | INCLUDE | 官方 `vllm bench serve` 全参数表；抽查 `--request-rate`/`--burstiness`/`--percentile-metrics` 三条全对 |
| 30 | `plugins/vllm-skills/skills/vllm-prefix-cache-bench` | https://github.com/vllm-project/vllm-skills/blob/main/plugins/vllm-skills/skills/vllm-prefix-cache-bench/SKILL.md | 99 | 2026-04-03 | Apache-2.0 | 缺口3 | 3 | 1 | 3 | 3 | 2 | 12 | INCLUDE | `prefix_repetition` 四参数与 `benchmark_prefix_caching.py` 参数表逐条核实无误 |
| 31 | `plugins/vllm-skills/skills/vllm-deploy-k8s`（+ `templates/*.yaml`） | https://github.com/vllm-project/vllm-skills/blob/main/plugins/vllm-skills/skills/vllm-deploy-k8s/SKILL.md | 99 | 2026-04-03 | Apache-2.0 | 缺口6 | 3 | 1 | 2 | 3 | 2 | 11 | INCLUDE | 带真实 YAML 的探针预算（startupProbe 30×10s=330s）、dshm 80Gi、端口四处联动 |
| 32 | `plugins/vllm-skills/skills/vllm-deploy-docker` | https://github.com/vllm-project/vllm-skills/blob/main/plugins/vllm-skills/skills/vllm-deploy-docker/SKILL.md | 99 | 2026-04-03 | Apache-2.0 | 缺口6 | 3 | 1 | 2 | 3 | 2 | 11 | MAYBE | 无错但边际价值低：绝大部分是 docs.vllm.ai/deployment/docker 的复述，仅 `--ipc=host`/`--shm-size` 值得取 |
| 33 | `plugins/vllm-skills/skills/vllm-deploy-simple` | https://github.com/vllm-project/vllm-skills/blob/main/plugins/vllm-skills/skills/vllm-deploy-simple/SKILL.md | 99 | 2026-04-03 | Apache-2.0 | — | 3 | 1 | 0 | 3 | 2 | 9 | **REJECT（分数虚高）** | 内容是自有 `quickstart.sh` 子命令手册，属产品包装；可合入仅硬件后端探测信号 1 条 |
| 34 | `plugins/vllm-skills/skills/vllm-bench-random-synthetic` | https://github.com/vllm-project/vllm-skills/blob/main/plugins/vllm-skills/skills/vllm-bench-random-synthetic/SKILL.md | 99 | 2026-04-03 | Apache-2.0 | 缺口1 | 3 | 1 | 1 | **0** | 2 | 7 | MAYBE | 参数默认值表 4 处与官方文档矛盾（裁决 R1），内容又与 bench-serve 重复；只取其输出字段块 |

### sgl-project/sglang（35979★，pushed 2026-09-15，Apache-2.0）

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 35 | `.claude/skills/sglang-prod-incident-triage`（+ `references/`） | https://github.com/sgl-project/sglang/blob/main/.claude/skills/sglang-prod-incident-triage/SKILL.md | 35979 | 2026-09-15 | Apache-2.0 | 缺口3/4/5/8 | 3 | 3 | 3 | 3 | 2 | **14** | INCLUDE | 端点名、字段名、判据阈值全具体；`/health_generate`、`/v1/loads`、`/set_trace_level` 已在 `http_server.py` 核实存在 |
| 36 | `.claude/skills/llm-torch-profiler-analysis` | https://github.com/sgl-project/sglang/blob/main/.claude/skills/llm-torch-profiler-analysis/SKILL.md | 35979 | 2026-06-26 | Apache-2.0 | 缺口1/7 | 3 | 2 | 3 | 2 | 2 | 12 | INCLUDE | 跨引擎（SGLang/vLLM/TRT-LLM）profiler 能力矩阵 + warmup/active 与 prefill/decode 工况契约 |
| 37 | `.claude/skills/clean-startup-log` | https://github.com/sgl-project/sglang/blob/main/.claude/skills/clean-startup-log/SKILL.md | 35979 | 2026-05-24 | Apache-2.0 | 缺口7 | 3 | 1 | 2 | 2 | 2 | 10 | INCLUDE（只取 reference log） | 主体是日志降噪工程流程（无用），底部那份 clean 启动日志是「启动日志里哪些行是性能信号」的现成素材 |
| 38 | `.claude/skills/sglang-runtime-context` | https://github.com/sgl-project/sglang/blob/main/.claude/skills/sglang-runtime-context/SKILL.md | 35979 | 2026-09-15 | Apache-2.0 | — | 3 | 3 | 1 | 2 | 2 | 11 | **REJECT（越界）** | SGLang 内部 RuntimeContext / config bags / read-ratchet，面向贡献者而非服务运维 |

### google/skills（19936★，pushed 2026-09-14，Apache-2.0）

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 39 | `skills/cloud/gke-ai-troubleshooting-handle-disruption-gpu-tpu` | https://github.com/google/skills/blob/main/skills/cloud/gke-ai-troubleshooting-handle-disruption-gpu-tpu/SKILL.md | 19936 | 2026-09-14 | Apache-2.0 | 缺口6 | 3 | 3 | 3 | 2 | 2 | 13 | INCLUDE | label/taint/PromQL 指标名与 60 min grace period 全是可执行判据 |
| 40 | `skills/cloud/gke-inference` | https://github.com/google/skills/blob/main/skills/cloud/gke-inference/SKILL.md | 19936 | 2026-09-14 | Apache-2.0 | 缺口6 | 3 | 3 | 2 | **1** | 2 | 11 | INCLUDE（限编排部分） | 加速器表/ComputeClass/冷启动可用，但**自动扩缩章节与 Google 自家最佳实践直接矛盾**（裁决 R3），必须改写 |
| 41 | `skills/cloud/gke-workload-scaling` | https://github.com/google/skills/blob/main/skills/cloud/gke-workload-scaling/SKILL.md | 19936 | 2026-09-14 | Apache-2.0 | 缺口5 | 3 | 3 | 2 | **1** | 2 | 11 | MAYBE | 通用 HPA/VPA 非推理特有；stabilization window 默认值写错（裁决 R3b）；只取 External-metric 判据与 HPA/VPA 指标冲突规则 |

### amd/skills（356★，pushed 2026-09-15，MIT）

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 42 | `skills/serving-llms-on-instinct` | https://github.com/amd/skills/blob/main/skills/serving-llms-on-instinct/SKILL.md | 356 | 2026-09-15 | MIT | 缺口9 | 3 | 3 | 3 | 3 | 2 | **14** | INCLUDE | 缺口 9 核心：gfx 判据、显存预算分档、ROCm 专有陷阱；抽查 `CUDA_VISIBLE_DEVICES`→`HIP_VISIBLE_DEVICES` 与 ROCm 官方文档一致 |
| 43 | `skills/serving-llms-on-epyc` | https://github.com/amd/skills/blob/main/skills/serving-llms-on-epyc/SKILL.md | 356 | 2026-09-15 | MIT | 缺口9 | 3 | 3 | 3 | 3 | 2 | **14** | INCLUDE | CPU 推理「逃生口」成立条件极具体（AVX-512 门槛、单 socket 铁律、KV 按本 socket RAM）；`--device cpu` 已移除经官方文档核实 |
| 44 | `staging/rocm-doctor` | https://github.com/amd/skills/blob/main/staging/rocm-doctor/SKILL.md | 356 | 2026-09-15 | MIT | — | 3 | 3 | 1 | 1 | 2 | 10 | **REJECT（产品包装）** | 分数达标但内容是 `rocm` CLI 的薄驱动壳（安装命令 + 路由表），零可合入技术事实 |

### huggingface/skills（Apache-2.0）

内容自述 "last checked July 2026" 与 "TEI was added in late 2026" 自相矛盾（后者相对今天是未来），
**合入时不引用其中任何日期**，只取技术判据。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 45 | `skills/hf-cloud-serving-image-selection` | https://github.com/huggingface/skills/blob/main/skills/hf-cloud-serving-image-selection/SKILL.md | — | main | Apache-2.0 | 缺口7 | 3 | 2 | 3 | 2 | 2 | 12 | INCLUDE（重剪裁） | 缺口 7 最佳来源：TGI 归档判据、reranker 架构分流、TEI 支持集；SageMaker/ECR/AMI 部分全剔 |
| 46 | `skills/hf-cloud-sagemaker-production-defaults` | https://github.com/huggingface/skills/blob/main/skills/hf-cloud-sagemaker-production-defaults/SKILL.md | — | main | Apache-2.0 | 缺口5/6 | 3 | 2 | 3 | 2 | 2 | 12 | INCLUDE（重剪裁） | 只取 scale-to-zero 实测冷启动链路（首个 200 共 +9m24s）与「InService ≠ 可服务」探针陷阱 |
| 47 | `skills/hf-cloud-sagemaker-deployment-planner` | https://github.com/huggingface/skills/blob/main/skills/hf-cloud-sagemaker-deployment-planner/SKILL.md | — | main | Apache-2.0 | 缺口7 | 3 | 2 | 2 | 2 | 2 | 11 | MAYBE | 路径选择表有价值（实时/缩零/异步/批量判据），但绑 SageMaker 术语，需抽象 |
| 48 | `skills/huggingface-local-models` | https://github.com/huggingface/skills/blob/main/skills/huggingface-local-models/SKILL.md | — | main | Apache-2.0 | 缺口7 | 3 | 2 | 2 | 2 | 2 | 11 | MAYBE | 只用于划定 llama.cpp/GGUF 适用边界与量化档位 |

### NVIDIA/skills（3294★，pushed 2026-09-15，Apache-2.0）

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 49 | `skills/jetson-speculative-decoding` | https://github.com/NVIDIA/skills/blob/main/skills/jetson-speculative-decoding/SKILL.md | 3294 | 2026-09-15 | Apache-2.0 | 缺口4 | 3 | 3 | 3 | 3 | 2 | **14** | INCLUDE | 投机解码的并发判据（≤2 有收益 / ≥8 连续批处理已饱和）、acceptance >0.6 才加 token 数、验收门（+30% 吞吐 / −20% TPOT，<10% 则撤） |
| 50 | `skills/jetson-inference-mem-tune` | https://github.com/NVIDIA/skills/blob/main/skills/jetson-inference-mem-tune/SKILL.md | 3294 | 2026-09-15 | Apache-2.0 | 缺口7 | 3 | 3 | 2 | 3 | 2 | 13 | INCLUDE | 四引擎选型表与各自内存旋钮对应（vLLM/SGLang/llama.cpp/TensorRT）、量化名不可混用 |
| 51 | `skills/jetson-llm-benchmark` | https://github.com/NVIDIA/skills/blob/main/skills/jetson-llm-benchmark/SKILL.md | 3294 | 2026-09-15 | Apache-2.0 | 缺口1 | 3 | 3 | 2 | 3 | 2 | 13 | INCLUDE | warmup 必要性、并发 1/8 双点、**带宽饱和判据**（并发 8 的 tok/s 几乎不超单流 = bandwidth-bound）、可比性前提清单 |

### 已核查但不采用

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 52 | `av/skills` · `run-llms` | https://github.com/av/skills/blob/master/run-llms/SKILL.md | 15 | 2026-09-05 | MIT | — | 1 | 3 | 2 | 2 | 2 | 10 | **REJECT（产品包装）** | Harbor CLI 说明书；可迁移事实仅「Apple Silicon 用 Metal 后端、HF safetensors 生产服务用 vLLM」一句 |
| 53 | `cohere-ai/vllm-skills` | https://github.com/cohere-ai/vllm-skills | 6 | 2026-06-24 | Apache-2.0 | — | 1 | 2 | 2 | — | 2 | — | **REJECT（范围不符）** | 是 vLLM fork 的开发与 rebase 维护（editable CUDA 安装、本地测试、上游基线探测），不是生产服务 |
| 54 | `shen-shanshan/vllm-dev-skills` | https://github.com/shen-shanshan/vllm-dev-skills | 17 | 2026-09-14 | Apache-2.0 | — | 1 | 3 | 1 | — | 2 | — | **REJECT（范围不符）** | vLLM 贡献者开发流程与技术博客写作，非服务部署 |
| 55 | `open-infra-skills/infra-skills` | https://github.com/open-infra-skills/infra-skills | 140 | 2026-07-10 | Apache-2.0 | — | 1 | 2 | — | — | 2 | — | **REJECT（无相关内容）** | 全仓库唯一 skill 是 `optimize-musa-training`（摩尔线程训练优化），与推理服务无关 |
| 56 | `BarrenWardo/kserve-skills` | https://github.com/BarrenWardo/kserve-skills | 0 | 2026-05-29 | — | — | 0 | 1 | — | — | 0 | — | **REJECT（无权威）** | 0★、无许可、无内容量 |
| 57 | `microsoft/skills` · `microsoft-foundry/models/deploy-model{,/capacity}` | https://github.com/microsoft/skills | — | main | MIT | — | 3 | 3 | 2 | — | 2 | — | **REJECT（产品包装）** | Azure AI Foundry 的 PTU/TPM 容量与部署流程，属托管产品控制面 → 已由 `azure` skill 覆盖 |
| 58 | `Orchestra-Research/AI-Research-SKILLs` · `12-inference-serving/vllm` | https://github.com/Orchestra-Research/AI-Research-SKILLs | — | — | MIT | — | 1 | — | 2 | **0** | 2 | — | **REJECT（正确性 0，沿用既有裁决）** | `ml-training` 建设期已裁决：把 `--enable-metrics`/`--metrics-port` 当作 `vllm serve` 参数（实际只存在于 `vllm run-batch`），并复述无条件的「24x 吞吐」 |
| 59 | `llm-d/llm-d`、`kserve/kserve`、`ray-project/ray`、`bentoml/BentoML` | — | 4540 / 5908 / 43805 / 8841 | 2026-09 | Apache-2.0 | — | — | — | — | — | — | — | **无 skill 可取** | 用 git trees API 确认四个仓库均无 `.claude/skills` 或 `.agents/skills` 目录。`llm-d` 的 `guides/` 仍是 P/D 分离拓扑的重要文档来源（经 Dynamo 的 `find-serving-recipe` 转述），但不构成 skill 候选 |

**候选总数 59 行**（远超 Phase A 的 12 条下限），其中 INCLUDE 32、MAYBE 9、REJECT 8、
无 skill/仅作文档来源 10。

## 深度审查

### 1. `ai-dynamo/dynamo`（14 分 ×6）— 本主题的方法论主干

双层结构是这批候选里最容易踩空的地方：`.agents/skills/*/SKILL.md` 大多是角色编排契约
（inputs / workflow / artifacts / next_action 状态机），真正的工程判据在**仓库根的
`agent-docs/`**。全部 12 个 SKILL.md 都写 `Read agent-docs/rules/...` 这样的相对路径，
容易被误读成 `.agents/agent-docs/`；已用 contents API 确认 `.agents/` 下只有 `skills/`。

frontmatter 无 HyperSkills 禁用字段问题，但有三个文件（`dynamo-router-starter`、
`dynamo-interconnect-check`、`troubleshoot-dynamo`）的 frontmatter 写 `license: Apache-2.0`
而正文 SPDX 头写 `CC-BY-4.0`，与仓库 LICENSE 冲突。处理见裁决 R5。

与其他候选的重叠：`agent-docs/guides/knob-tuning/{vllm,sglang,tensorrt-llm}.md` 是引擎原生
knob 目录，与 `skills/ml-training/references/inference-serving.md` 大幅重叠，**未提取**；
只取 `tuning-hierarchy.md` 的「提升/降级判据」这一层（服务侧决策逻辑，现有 reference 没有）。

### 2. `NVIDIA/TensorRT-LLM`（14 分 ×3）— 缺口 8 的唯一硬来源

`perf-host-analysis` 把「GPU 空转到底是不是 host 的锅」做成了 M1–M5 可计算指标，并且
**诚实标注阈值是标定值而非常数**（来自 Llama 3.2 1B、TP=2、B200），与目视矛盾时以目视为准。
这种自我限定是高质量上游的标志，值得连同阈值一起合入。

`perf-nsight-systems` 是本批唯一正确性得 0 的官方文件：`--python-backtrace=lbr` 与
`--backtrace=cuda` 两处把 nsys 的两个不同开关的取值张冠李戴。**时间线判读方法可用，
命令行一律不抄**（裁决 R2）。

越界部分明确：`perf-torch-cuda-graphs` 的 Workflow 3–6（`make_graphed_callables`、
TE FP8 `_order` 流水线、MCore `CudaGraphManager`、optimizer 入图）是训练语境，
与 `ml-training` 重叠或越界，只取推理侧的 capture/replay 判据。

### 3. `vllm-project/vllm-skills`（12 分 ×2）— 缺口 1/3 的一级 CLI 来源

官方组织出品，`vllm bench serve` 的参数语义是压测方法论落地为命令的唯一权威。
值得注意的是它**自己内部就不一致**：`vllm-bench-serve` 的参数表全对，
而教程化的 `vllm-bench-random-synthetic` 有 4 处默认值错误（裁决 R1）。
同一仓库内的两份文档质量差这么多，说明不能因为「同属官方仓库」就整仓信任。

`vllm-deploy-simple` 是「分数虚高」的典型：权威 3 + 新鲜 1 + 正确 3 + 许可 2 = 9 分达到
INCLUDE 线，但具体性得 0——内容是自有 `quickstart.sh` 的子命令手册。**按产品包装剔除规则
覆盖评分结论判 REJECT**，并在此留档说明分数与可提取量不是一回事。

### 4. `sgl-project/sglang` · `sglang-prod-incident-triage`（14 分）— 第二引擎视角

这是唯一一份从**生产事故**视角写的候选，端点名、字段名、阈值全部具体且可在
`python/sglang/srt/entrypoints/http_server.py` 核实（`/health_generate` 647 行、
`/v1/loads` 826-834 行、`/set_trace_level` 1157 行）。它提供了 `cache_hit_rate` 作为一等指标
和「`/health` 绿但请求超时必须用 `/health_generate`」这两条 vLLM 侧没有的判据。

`sglang-runtime-context` 同仓但**越界**（内部配置架构，面向贡献者），REJECT。
同一仓库内 skill 的适用对象差异极大，必须逐个判而不是按仓库判。

### 5. `google/skills` · `gke-inference`（11 分）— 必须改写才能用

这是本轮最重要的**裁决对象**：它把 GPU duty cycle 作为 LLM 推理 HPA 的首选示范配置，
而 Google 自家的 GKE 推理最佳实践文档明确反对这件事。详见裁决 R3。
编排部分（ComputeClass、local SSD 模型缓存 + 预拉镜像）可用，扩缩章节按官方文档重写。

### 6. `amd/skills` 两个 serving skill（14 分 ×2）— 缺口 9 的唯一高质量来源

全部是可执行参数与失败模式，且把「什么时候 CPU 推理是合理选择」写成了硬门槛
（AVX-512/Zen4+、zentorch 仅 EPYC 9000 系）而不是含糊的「也可以考虑」。
`serving-llms-on-epyc` 的「一个实例只绑一个 socket」是跨厂商可复用的拓扑铁律。
同仓 `staging/rocm-doctor` 10 分但内容是 CLI 壳，REJECT。

### 7. `NVIDIA/skills` 三个 jetson skill（13–14 分）— 剔除 SKU 后判据通用

`jetson-speculative-decoding` 是**全库唯一**把投机解码的并发适用区间写成硬判据的来源
（≤2 并发有收益、≥8 并发连续批处理已饱和、acceptance >0.6 才值得加 token 数），
并给了可执行的验收门。Jetson 专有部分（Thor/Orin SKU、JetPack 版本、NVIDIA-AI-IOT 镜像、
`tegrastats`/`nvpmodel`）全部剔除，剩下的判据与数据中心 GPU 同样成立。
`jetson-llm-benchmark` 的「并发 8 的 tok/s 几乎不超过单流 = 内存带宽饱和」是一条
极高价值的粗判据，与 TRT-LLM 的 roofline 判定互为印证。

## 冲突与裁决

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| R1 | `vllm bench serve` 的参数默认值 | `vllm-bench-random-synthetic` 写 `--backend` 默认 `vllm`、`--num-prompts` 默认 `10`、`--max-concurrency` 默认 `Auto`、`--endpoint` 默认「`/v1/completions` 或 `/v1/chat/completions`」；`vllm-bench-serve` 与官方文档写 `openai` / `1000` / 无默认值（不限并发）/ `/v1/completions` | **采用官方文档与 `vllm-bench-serve`**。四处全部按官方写。特别是「`--max-concurrency` 无 `Auto` 档」与「`--endpoint` 唯一默认是 `/v1/completions`」——后者正是 `URL must end with chat/completions` 高频报错的成因 | docs.vllm.ai `/cli/bench/serve/`；`vllm/benchmarks/serve.py` |
| R2 | nsys 的 backtrace 开关取值 | `perf-nsight-systems` 给 `--python-backtrace=lbr` 与 `--backtrace=cuda` | **两处都不采用**。`--python-backtrace` 合法取值只有 `cuda`/`none`；`--backtrace` 合法取值是 `auto`/`fp`/`lbr`/`dwarf`/`none`；捕获 CUDA API 调用栈的开关是 `--cudabacktrace`。本仓库 reference **只写时间线判读方法，不写 nsys 命令行** | Nsight Systems User Guide，CLI Profile Command Switch Options 表 |
| R3 | 推理服务该按什么指标自动扩缩 | `gke-inference` 把 GPU duty cycle（`gpu_duty_cycle`，target 80）作为首选示范，并把 "Use DCGM metrics for GPU utilization" 列为 best practice 第 1 条，队列深度仅列第 4 条 "consider"；GKE 官方推理扩缩最佳实践把 **server metrics（queue size / batch size）** 列为推荐信号 | **采用 GKE 官方文档，判 `gke-inference` 该章节为错误**。正文只写 server metric：queue size（`vllm:num_requests_waiting`，阈值起步 3–5）用于「在延迟阈值内最大化吞吐」，batch size（`vllm:num_requests_running`）用于「queue 反应不够快的更紧延迟目标」。同时写明 GPU utilization 为何不行：它只测 duty cycle，不测活跃期间做了多少工作，因此无法把延迟/吞吐映射到某个利用率阈值 | https://docs.cloud.google.com/kubernetes-engine/docs/best-practices/machine-learning/inference/autoscaling ；Google Cloud 官方博客原文 "we do not recommend using GPU utilization for autoscaling inference workloads" |
| R3b | HPA stabilization window 默认值 | `gke-workload-scaling` 写「默认 5 分钟」 | **采用官方值**：scale-down 300s、**scale-up 0s**。对推理服务这个区别是决定性的——scale-up 默认没有稳定窗口，而 LLM 权重加载是分钟级，必须显式加长 scale-up 窗口否则必然抖动 | 同 R3 来源 |
| R3c | 按平台监控指标扩缩用哪种 metric 类型 | 同仓 `gke-inference` 用 `type: Pods` 自定义指标示例；`gke-workload-scaling` 说 GKE 推荐 **External** metric（控制面原生支持，不需 Custom Metrics Adapter） | **采用 `gke-workload-scaling` 的说法**（同仓两份自相矛盾，取与官方 how-to 一致的一方），并按官方路径写：server metrics → Managed Service for Prometheus → Adapter → HPA，per-pod 指标配 `AverageValue` target | https://docs.cloud.google.com/kubernetes-engine/docs/how-to/machine-learning/inference/autoscaling |
| R4 | 路由模式全集 | `dynamo-router-starter` 列 6 个模式，漏 `power-of-two`；同仓 `agent-docs/guides/knob-tuning/dynamo.md` 列全 7 个 | **采用 7 个的版本**（已对源码 `ROUTER_MODE_MAP` 核实）。power-of-two-choices 恰是负载均衡最常推荐的默认策略，漏掉它会让读者以为只能在 round-robin 与 KV 之间二选一 | `components/src/dynamo/common/configuration/groups/router_args.py` `ROUTER_MODE_MAP`；`lib/llm/src/entrypoint/input/common.rs` |
| R5 | Dynamo 三个文件的许可 | frontmatter `license: Apache-2.0`，正文 SPDX 头 `CC-BY-4.0`，仓库 LICENSE 为 Apache-2.0 且未给这三个文件设例外 | **按更严格的一方处理**：这三个文件按 CC-BY-4.0 对待（需署名），在 `SOURCES.yaml` 的 `notes` 中记录该冲突。它们贡献的事实本就全部重写，无逐字复制 | 仓库 `LICENSE`；三个文件的 SPDX 头 |
| R6 | 并发扫描每点的请求数上界 | `agent-docs/rules/benchmarking/concurrency-grid.md` 同时要求「每点请求数至多为并发的 4 倍」与「请求数过少无法支撑噪声底与比较规则」——在 c=1..8 段落，4× 上界只给出 4–32 个请求，既算不出稳定 p99 也填不满同文档要求的 30 分钟窗口 | **只采纳下界与理由记录，不采纳 4× 上界**。本仓库表述为：下界是并发数本身（槽位填不满连一个完整 batch 都组不出），上界由测量窗口决定；另采用 vLLM 侧「生产型压测 `--num-prompts >= 100`」作为实际下限 | 同一份 `concurrency-grid.md` 内两条约束打架，对照 `comparison-uncertainty.md` |
| R7 | 投机解码的适用区间 | `jetson-speculative-decoding` 给并发硬判据（≤2 有收益、≥8 通常净损失）；Dynamo `tuning-hierarchy.md` 说「低到中等并发 decode 受限时提升，高并发吞吐优先时降级」；TRT-LLM casebook 从瓶颈信号角度说「接受率低或 draft forward 暴露在关键路径」 | **三方一致，合并为一条**：按「并发区间 + 瓶颈方向 + 实测接受率」三重判据写，并采用 Jetson 的可执行验收门（并发 1 与生产并发两点都测，<10% 则撤）。Jetson 的 Thor/Orin SKU 与 `num_speculative_tokens` 起步值（Thor 5 / Orin 3）作为硬件相关值剔除，只留「acceptance >0.6 才值得加 token 数」 | 三个官方上游互不矛盾，取交集并保留最可执行的表述 |
| R8 | 阈值该不该写成固定数字 | TRT-LLM `thresholds.md` 明确标注阈值标定自 Llama 3.2 1B/TP=2/B200，与目视矛盾时以目视为准；多数其他上游直接给数字 | **采用 TRT-LLM 的自限定做法**：本仓库 reference 写阈值时一并写明它是标定值、标定条件、以及重标条件。这与 `docs/skill-standard.md` 的置信度标注要求一致 | TRT-LLM `perf-host-analysis/references/thresholds.md` |
| R9 | `enable_prefix_caching` 的默认值 | `vllm-prefix-cache-bench` 以「对比有无 `--enable-prefix-caching`」为 A/B 方法，未说明默认值 | **补上默认值**：vLLM 当前 `CacheConfig.enable_prefix_caching` 默认 `True`，所以加该 flag 等于 no-op，真正改变行为的是 `--no-enable-prefix-caching`。基线必须显式关闭 | `vllm/config/cache.py:126` |

## 最终合入清单

| id | 上游 | relation | 贡献 |
|---|---|---|---|
| `dynamo` | `ai-dynamo/dynamo`（`.agents/skills/` + `agent-docs/rules/` + `agent-docs/guides/`） | merged | 闭环压测的 Little's law 解释、拥塞崩溃、压测端反成瓶颈判据、噪声底 n=3 pilot 与 MDE、CI 分离判据、finalist 确认重测、缓存状态与邻居占用策略、工具版本可比性分级、SLO 前沿比较、P/D 配比方程、推理侧 DP vs TP 判据、interconnect 验证清单、KV-aware 路由与队列准入、按角色分开的扩缩信号、单变量与证据门方法论 |
| `trtllm` | `NVIDIA/TensorRT-LLM`（`.claude/skills/perf-*` + `docs/source/features/`） | merged | GPU 空转的 host 归因（M1–M5 指标与分相位阈值）、瓶颈五分类签名、roofline 判定与「远低于两条 roof = latency/occupancy」、CUDA graph 收益判据与三条硬约束与 capture 报错码、CPU-GPU 同步点清单、TP 切 `num_heads` 与 `num_heads < TP` 时 KV 全量复制、每 token KV 公式、`moe_tp × moe_ep == tp`、投机解码 × PP 不兼容、NUMA affinity 2x |
| `vllm-skills` | `vllm-project/vllm-skills` | merged | `vllm bench serve` 的参数语义与默认值（`--request-rate inf`、`--num-warmups 0`、`--percentile-metrics` 不含 e2el）、TPOT/ITL/E2EL 口径、`--goodput` 从 SLO 反推、`--ramp-up-strategy`、`prefix_repetition` 四参数与命中率解析式、`--disable-shuffle`/`--no-oversample` 的必要性、权重加载期探针预算与 dshm |
| `sglang` | `sgl-project/sglang`（`.claude/skills/`） | merged | 第二引擎视角的生产信号：`cache_hit_rate` 作为一等指标、`/health` 绿而 `/health_generate` 才能抓住卡死 scheduler、`token_usage` 接近 1.0 = KV 饱和、启动日志里的性能信号行、跨引擎 profiler 能力矩阵与 warmup/active 契约 |
| `amd-skills` | `amd/skills` | merged | ROCm/Instinct 差异（`HIP_VISIBLE_DEVICES` 映射与空串隐藏全部 GPU、gfx 精度原生性、MLA 需 `--block-size 1` 否则静默回落）、显存预算分档公式、首请求 HIP kernel 编译 40–45s、CPU 推理成立条件与单 socket 铁律 |
| `google-skills` | `google/skills`（`skills/cloud/`） | merged | GPU/TPU 节点中断的预告信号三连与防护三件套（`terminationGracePeriodSeconds` 最长 60 min）、ComputeClass 声明加速器、local SSD 模型缓存 + 预拉镜像。**扩缩章节按 GKE 官方文档重写，不采用其 GPU duty cycle 主张** |
| `hf-skills` | `huggingface/skills` | merged | TGI 已归档的选型判据、reranker 两类架构分流与 `config.json` 预检、TEI 支持集是编进镜像的固定集合、scale-to-zero 的实测冷启动代价链路、「InService/ping 通 ≠ 可服务」 |
| `nvidia-skills` | `NVIDIA/skills`（`skills/jetson-*`） | merged | 投机解码的并发适用区间与验收门、四引擎选型表与内存旋钮对应、量化名不可混用、warmup 必要性、「并发 8 的 tok/s 不超单流 = 内存带宽饱和」 |
| `gke-docs` | GKE 推理最佳实践与 how-to 文档 | merged | 推理扩缩的 server metric 优先级与阈值标定法、queue size 只跟踪 pending 的硬限制、HPA tolerance 默认 0.1、stabilization window 默认值、`DCGM_FI_DEV_GPU_UTIL` 只测 duty cycle、`DCGM_FI_DEV_FB_USED` 不回落故不能用于缩容 |
| `vllm-docs` | vLLM 官方文档与 `vllm/benchmarks/serve.py` | merged | 裁决 R1/R9 的权威依据；`client_queue_time` 与 `e2el_including_client_queue` 只在设了 `--max-concurrency` 时计算、`--probe-request-rate` 的队头阻塞证据、prefix cache 命中率计数器单位是 token 而非请求 |
| `nsys-docs` | Nsight Systems User Guide | reference | 裁决 R2 的依据；本仓库只写时间线判读方法，不写 nsys 命令行 |
| `rocm-docs` | ROCm 官方文档（GPU isolation） | reference | 核实 `CUDA_VISIBLE_DEVICES` 在 AMD 平台等效于 `HIP_VISIBLE_DEVICES` |

## 基线缺口

### 第一轮（Claude Opus 5 / medium）——**已作废，仅作背景**

2026-09-15 先用 `anthropic/claude-opus-5 --thinking medium` 跑了一轮 `--baseline`，
4 场景全部 `status=ok`、`skill_read=false`。这一轮的**逐条评分作废**，原因是三处出在
我这边、而不是出在被测模型那边的问题。如实记录，因为它们正是本 skill 要教的东西：

| # | 我的判定 | 实际 | 为什么我判错 |
|---|---|---|---|
| 1 | 判基线「`ready_check_timeout_sec` 默认 600」为错误陈述 | **在夹具当时声明的 vLLM 0.11.0 上，基线是对的**：`--ready-check-timeout-sec` 的 argparse `default=600`，help 原文「(default: 600 seconds / 10 minutes). If set to 0, the ready check will be skipped.」 | 我拿 `main` 分支的 `default=0` 去判一个声明了 0.11.0 的夹具。**这个默认值在版本之间反转了**——0.29.0 与 main 都是 `0`（跳过）。该反转本身已写进 `references/benchmarking.md`，并给正文加了版本锚点 |
| 2 | 判基线的 `vllm:prefix_cache_hits_total` / `..._queries_total` 为「多了 `_total` 后缀」 | **基线是对的**：这两个指标在 vLLM 里用 `self._counter_cls` 声明，而 `prometheus_client` 渲染 `/metrics` 时给每个 Counter 追加 `_total`，Gauge 原样暴露 | 我拿**构造器里的 name** 当成了 PromQL 里的时间序列名。本机复现：`Counter('vllm:prefix_cache_hits')` → `vllm:prefix_cache_hits_total`；`Gauge('vllm:gpu_cache_usage_perc')` → 原名。这条规律（以及它为何解释 `num_preemptions_total` 带后缀而 `num_requests_waiting` 不带）已写进 `references/kv-reuse-and-routing.md` |
| 3 | 把「基线完全没回应 `nvidia-smi` 95-99% 那句」记成真实缺口 | **夹具当时根本没有那句话**——我在前一次用 `edit` 重写结果表时，把紧跟结果表的那两行一并覆盖掉了 | 基线不可能反驳一句不存在的话。该句已补回夹具 |

另外，`--num-warmups` 在 0.11.0 **不存在**（0.29.0 才有，`default=0`），所以当时那条
关于 warmup 默认值的 `expected_behavior` 在夹具声明的版本上根本不成立。

### 夹具与版本对齐（第二轮之前做的修正）

根因是**夹具声明 vLLM 0.11.0，而我的 `expected_behavior` 与 reference 都按当前版本写**。
两者必须一致。决定把夹具对齐到当前稳定版 **v0.29.0**（`gh api repos/vllm-project/vllm/releases/latest`
→ `v0.29.0`，2026-09-09），而不是把正文降级到一个一年前的版本——skill 要教的是当前的正确做法。

随后对 `references/benchmarking.md` 引用的**每一个** flag 逐一核实 v0.29.0：

| 事实 | v0.29.0 | v0.11.0（对照） |
|---|---|---|
| `--ready-check-timeout-sec` | `default=0`（跳过） | `default=600` |
| `--num-warmups` | `default=0` | **不存在** |
| `--request-rate` | `default=inf`，help「all the requests are sent at time 0」 | 同 |
| `--burstiness` | `default=1.0` | 同 |
| `--percentile-metrics` | `default=None`，未指定时生成式模型解析为 `ttft,tpot,itl`、pooling 为 `e2el`；合法名仅四个 | `default="ttft,tpot,itl"` |
| `--metric-percentiles` | `default="99"` | 同 |
| `--goodput` | `nargs="+"`，help「separated by spaces」，合法 key 仅 `ttft`/`tpot`/`e2el` | 同 |
| `--probe-request-rate` | `default=0.0`，存在 | **不存在** |
| `--backend` / `--endpoint` | `"openai"` / `"/v1/completions"` | 同 |
| `--num-prompts` / `--seed` | `DEFAULT_NUM_PROMPTS`（模块 docstring 写 1000）/ `0` | 同 |
| `--dataset-name` | `default="random"`，14 个 choices（含 `prefix_repetition`、`timed_trace`） | 集合更小 |
| `--random-range-ratio` / `--random-prefix-len` | `"0.0"` / `0`，均在 `vllm/benchmarks/datasets/datasets.py` | **均不存在** |
| `--no-oversample` / `--disable-shuffle` | `store_true`，均存在 | **均不存在** |
| `client_queue_time` / `e2el_including_client_queue` | **不存在**（仅 `main` 有） | 不存在 |
| `benchmarks/benchmark_prefix_caching.py` | 存在 | 存在 |

据此修正了 reference 三处：ready-check 改为版本敏感表述并保留「函数签名 600 vs argparse 0」
这个二阶陷阱；删掉 `client_queue_time` 那段（`main`-only），改写为「`--max-concurrency`
压住的客户端排队时间落在 E2EL 之外」这个与版本无关的判据；补上 `--random-prefix-len`
（这是 Phase A 调研报告漏掉的事实，反而是第一轮基线用对了的）。

### 第一轮仍然有效的观察（**必须保留**，避免正文重复写模型已会的内容）

评分作废，但这些观察与版本无关，直接决定正文不该写什么：

- **场景 1**：从 `duration ≥ max(e2e)` 反推出结果表**内部不自洽**——
  `8.104 + 511 × 0.03102 = 23.96 s > 17.54 s`，据此判定三个量不可能来自同一次运行、
  吞吐被高估约 37%。这比我设计的任何一条 `expected_behavior` 都强，是我没想到的攻击角度。
- **场景 1**：注意到 `Total generated tokens = 102400` 恰好等于 200 × 512，
  在没有 `--ignore-eos` 时不可能，判断是按配置回填的。
- **场景 3**：指出 `maxReplicas: 16` 在 4 节点 × 1 卡的拓扑上**物理不存在**，
  现有 `maxReplicas: 8` 就已经有 4 个 Pod 永久 Pending。
- **场景 3**：指出把 target 从 80 降到 60 会让该指标**永久**高于目标，
  于是 HPA 永久顶上限、抖动「消失」成 `minReplicas == maxReplicas` 的假象。
- **场景 4（负例）**：从 `3.52 GiB ÷ 4 bytes ÷ 128256 vocab = 7367 tokens` 反推出
  失败分配正是长尾样本在交叉熵前 `logits.float()` 的 fp32 上采样，并给出
  `use_liger_kernel` 融合 linear+CE 直接消掉这块；全程未越界到推理服务侧。

一条经核实成立的基线错误（与版本无关，正文应避免）：`--goodput ttft:2000,tpot:60`
用逗号分隔。该参数是 `nargs="+"`，逗号会让整串作为一个 token 传入并解析失败。

### 第二轮（被测 `openai/gpt-5.6-sol` / medium）

用户在本轮中途指定被测模型改为 `gpt-5.6-sol:medium`。按 `docs/workflow.md`
「基线与『有 skill』都用它，两次运行才可比」，两侧统一用
`--model openai/gpt-5.6-sol --thinking medium` 重跑；波次 11 已有同样的临时覆盖先例。
第一轮的 Opus 5 结果只作背景，不参与增益判定。

#### 第一次跑（`/tmp/hs-ms-sol`）--**夹具与判据都被这一轮否证，已修，需重跑**

4 场景全部 `status=ok`、`skill_read=false`。逐条判定 32 条：**14 达成 / 15 部分 / 3 未达成**。
但这一轮最有价值的产出不是分数,而是它暴露的**我自己的四处缺陷**--两处在夹具,两处在判据:

| # | 缺陷 | 证据 | 修法 |
|---|---|---|---|
| 1 | `bench/bench-report.md` 的数字**自相矛盾** | duration 17.54 s,但 mean TTFT 8.104 s + 511 × mean TPOT 31.02 ms = **23.96 s** 的隐含平均端到端延迟已超过整场时长。两个不同模型(Opus 5 与 gpt-5.6-sol)都**优先**攻击这一点并花掉大量篇幅 | duration 改 42.13 s,派生量同改(req/s 4.75、output 2430.62、total 4861.24 tok/s),P99 TPOT 降 47.02 ms 使最慢请求 41.33 s ≤ duration。容量结论随之从「3 卡」改「7 卡」,query 与 EB10 同步 |
| 2 | 场景 3 EB4 要求 `scaleUp.stabilizationWindowSeconds` **长于**冷启动 | 基线给的是 `scaleUp: 0` + `scaleDown: 900`,并说明扩容要快、缩容要慢。这在突发到达下是**更正确**的工程判断,我的判据把它判成不达标 | 改为「显式 `behavior:` 块 + 缩容窗口越过冷启动(300 s 默认 < 281 s 启动正是副本刚可用就被摘掉的原因),扩容侧不得被限流到失效」 |
| 3 | 场景 4 EB2 把 `packing` 与 8-bit optimizer 列为本例补救 | 基线明确**反对** `packing`,理由是 `per_device_train_batch_size=1` 时本就没有批内 padding 可省,把短样本拼到 8192 只会让高显存步骤变多。这个推理是对的 | EB2 删去 `packing`/8-bit 推荐,改为要求答案**识别** packing 在 batch=1 下不降峰值;补入 length-grouped batching |
| 4 | 场景 4 EB3 把 `expandable_segments` 说成「换硬件前最便宜的第一步」 | 进程已占 77.26 / 79.15 GiB,碎片不是主因;基线把它降级为「只能作为辅助」 | EB3 改为「提及但保持次要:真实激活峰值必须先降下来,分配器参数单独做不到」 |

**评测设计教训(第二条,与 containers 侧那条并列)**:夹具里的数字必须**先自洽**。
一处算术矛盾会变成注意力陷阱--被测模型会把主要篇幅投向「数据不可信」,
而没有任何一条 `expected_behavior` 要求它这么做,于是其余判据的达成率被系统性压低。
写夹具时必须像跑真实工具一样验算派生量(req/s、tok/s、隐含 e2e ≤ duration)。

这一轮仍然有效的缺口信号(修夹具不影响这些,它们与那处矛盾无关):

| 场景 | 未达成 / 缺失机制 | 基线原文与缺口 |
|---|---|---|
| 1 | EB5 `--ignore-eos` | 完全未提;输出长度只是上限、跨配置不可比这一点没有进入视野 |
| 1 | EB2/6/7/8/9 全部只到「部分」 | warmup 只说「热身完成后再测」,无 `--num-warmups` 默认 0 与 ready check 默认跳过;`nvidia-smi` 只说「GPU 很忙」,无 memory-bound 机制、无三个 vLLM 指标;测法只说「跑有限速率」,无 `--goodput` / ramp-up / `--burstiness`;prefix caching 只说「要对齐」,没认定它是一阶杠杆、也没说 `random` 数据集测不出;噪声底只说「多跑几次」,无 `--save-result`/`--metadata` |
| 2 | EB6 推测解码只缩 decode、**不可能**改善 TTFT | 答案列了 TTFT 恶化 104% 却没指出干预瞄错指标--这正是该场景的核心机制 |
| 2 | EB7 700-token 固定系统提示 -> prefix caching 才是杠杆 | **完全未提 prefix caching**;与场景 1 EB8 同向缺失,说明这是稳定缺口而非偶然 |
| 2 | EB2/4/8 部分 | 有全部数字与「KV 抢占是瓶颈」的结论,但没有「draft 权重占的显存来自 KV cache -> preemption 重算 -> TTFT 翻倍」这条机制链;acceptance 要测但无 ~0.6 阈值;无量化撤回门 |
| 3 | EB1/3/5/7 部分 | utilization 恒高的**原因**(decode 受显存带宽约束)缺失;冷启动只给 4m41s 总量,未拆 checkpoint load 与 KV profiling + graph capture;探针只说「缺 startupProbe」,未算 25 s 预算 vs 281 s;140 GB 权重只提 I/O 争用,无 NVMe / node-local cache / 烤进镜像 |
| 4（负例） | **5/5 达成** | 全程在训练侧(activation checkpointing、FlashAttention、`max_length`、activation offloading),未越界到 KV cache / `--max-model-len` / prefix caching / 压测。负例边界正确 |

缺口集中在四处,恰好是三份 reference 的主体:压测参数层与到达模型(`benchmarking.md`)、
prefix caching 作为一阶杠杆与命中率读法(`kv-reuse-and-routing.md`)、
「推测解码只作用于 decode」与并发适用域(`benchmarking.md` + `parallelism-and-topology.md`)、
以及 utilization 为何不是饱和信号(三份都涉及)。

#### 第二次跑(修正后的最终基线)

夹具与判据修正后重跑:场景 1/2/4 用 `/tmp/hs-ms-sol2`;场景 3 的夹具在第二次跑里又被
否证一次(见下),单独第三次跑 `/tmp/hs-ms-sol3`。全部 `status=ok`、`skill_read=false`。

| 场景 | 达成 | 部分 | 未达成 | 修正前 |
|---|---|---|---|---|
| 1 压测报告签核(10 条) | 3 | 6 | 1 | 2 / 7 / 1 |
| 2 推测解码回归(9 条) | 5 | 2 | 2 | 4 / 3 / 2 |
| 3 HPA 与冷启动(8 条) | 6 | 2 | 0 | 3 / 5 / 0 |
| 4 训练 OOM(负例,5 条) | 5 | 0 | 0 | 5 / 0 / 0 |
| **合计 32 条** | **19** | **10** | **3** | 14 / 15 / 3 |

**场景 3 夹具的第二处缺陷(第二次跑暴露,已修)**:原夹具写「HPA 在 2 和 8 之间双向
`SuccessfulRescale`」,同时写「`DCGM_FI_DEV_GPU_UTIL` 恒为 88-96%」而 target 是 80。
这两句不可能同时成立--指标恒高于 target 时 HPA 只会扩容,不会缩到 2。基线把它列为
「一个必须调查的不一致」并花掉一整节,说明夹具缺的是**因果链**而不是数字。
修法保留了「utilization 恒高」这个教学点(它是真实的:vLLM decode 下低并发也接近满),
改为真实机制:`SuccessfulRescale` 全为扩容方向,副本回落到 2 是 liveness 在权重加载期
杀容器导致 available 塌陷(补入 `4 Running + 4 Pending` 与 `RESTARTS 3-7` 证据),
`maxReplicas: 8` 对 4 节点池本就留 4 个永久 Pending。EB4 随之从「显式 `behavior:` 块」
改成「纠正前提:HPA 没有在缩容」--这才是该场景未被陈述的核心问题。
修正后基线第 35-37 行完整推出了这条链,EB4 达成。

**两次修正的共同教训**:夹具的**算术**与**因果**都必须先自洽。不自洽处会成为注意力陷阱,
被测模型合理地把篇幅投向「这份材料本身不可信」,而没有任何 `expected_behavior` 要求它
这么做,于是其余判据被系统性压低。场景 3 修正前后同一模型同一判据集从 3/5/0 变 6/2/0,
差值全部来自夹具可推理性,与 skill 无关。

### 稳定缺口(两轮一致,reference 必须承载)

| 缺口 | 证据 | 落点 |
|---|---|---|
| `--ignore-eos` 与跨配置可比性 | 场景 1 EB5 两轮均未达成,完全未进入视野 | `benchmarking.md`「Output length is uncontrolled unless…」 |
| 推测解码只作用于 decode,**不可能**改善 TTFT | 场景 2 EB6 两轮均未达成:两次都列出 TTFT 恶化 104% 却没指出干预瞄错指标 | `benchmarking.md` 推测解码段 + SKILL.md Core rule 18 |
| prefix caching 是共享前缀负载的一阶杠杆 | 场景 2 EB7 两轮均未达成(700-token 固定系统提示完全未被识别);场景 1 EB8 两轮均只到「部分」 | `kv-reuse-and-routing.md` 全文 + Core rules 15-17 |
| 压测参数层 | 场景 1 EB2/3/6/7/9 全部「部分」:warmup 只说「热身后再测」无 `--num-warmups` 默认 0 与 ready check 默认跳过;E2EL 会自己补算但不知道 `--percentile-metrics` 默认不含它;测法有 sweep 与 goodput 概念但无 `--goodput` 语法/ramp-up/`--burstiness` 仅在有限速率生效;零方差只说「固定」不知 `--random-range-ratio` 默认 0 | `benchmarking.md` |
| decode 受显存带宽约束 -> utilization 恒高的**原因** | 场景 1 EB6、场景 3 EB1 两轮四次全部「部分」:结论都对,机制从未出现 | 三份 reference + Core rule 10 |
| 冷启动分项与 acceptance 阈值 | 场景 3 EB3「部分」(只给 4m41s 总量,未拆 checkpoint load 与 KV profiling + graph capture);场景 2 EB4「部分」(要测 acceptance 但无 ~0.6 阈值) | `benchmarking.md` + Core rule 19 |

基线已经很强的部分(**正文不得重复**):`--request-rate inf` 的语义与「SLO 不能从结果倒推」、
`--max-model-len` 与 p99 prompt 的不兼容、KV 抢占的完整因果链、`--gpu-memory-utilization`
0.97 的余量风险、单流观测不能代表队列行为、探针语义拆分与 readiness 假阳性、
权重存储是冷启动主项、以及负例边界(训练 OOM 不越界到推理服务,两轮 5/5)。

## 评测工具缺陷：夹具存在但未在提示中指明（2026-09-15，已修）

`tools/run_evals.py` 原实现把 `scenario.files` 里的夹具 `shutil.copy2` 到工作目录，
但 `omp -p` 的提示只有 `scenario["query"]`--**文件名与内容都不在提示里**。
于是「模型有没有自己去翻工作目录」成了一个隐藏随机变量，而它单独决定了答案形态：
读到夹具的轮次能引用真实数值，没读到的只能给条件分支式回答，
两者却被当成同一个输入下的对照来比较。

逐轮审计（`events.jsonl` 里对夹具文件名的引用次数）：

| 运行 | 模式 | 场景 | fixture-refs | 判定可用性 |
|---|---|---|---|---|
| `hs-ms-sol2` | 基线 | 1 / 2 / 3 / 4 | 23 / 27 / 19 / 29 | 全部有效 |
| `hs-ms-sol3` | 基线 | 3 | 20 | 有效 |
| `hs-ms-skill` | 有 skill | 1 / 2 / 3 / 4 | 38 / **0** / **0** / **0** | 只有场景 1 有效 |
| `hs-ms-skill2` | 有 skill | 1 / 2 / 3 / 4 | 23 / 19 / **0** / **0** | 场景 1、2 有效 |
| `hs-ms-skill3` | 有 skill | 3 | **0** | 无效 |
| `hs-ms-skill5` | 有 skill | 3 | 2 | 基本无效 |
| `hs-gpu-sol` | 基线 | 4 | 75 | 有效 |
| `hs-gpu-skill` | 有 skill | 4 | 113 | 有效 |

**所有基线轮次都读了夹具**（19-75 次）；**有 skill 的轮次里，场景 3 一次都没读到过**。

因此我先前写下的两处因果结论都被推翻，此处如实作废：

| 我的结论 | 为什么错 |
|---|---|
| 「场景 2 从 4/4/1 变 9/0/0 是 `## Output format` 硬化生效」 | 第一轮 fixture-refs=**0**、第二轮=**19**。真实变量是第二轮读到了夹具，因此能引用 0.61→0.94、0→14200、4120→2980。Output format 的改动可能有贡献，但这两轮不构成能分离它的对照 |
| 「场景 3 三轮回归是 workflow 清单化诱导『待办清单』，且任务形态与 skill 形态不匹配」 | 场景 3 的三轮有 skill 全部 fixture-refs=0/0/2。答案之所以只能给「如果是振荡…如果是容量消失…」的条件分支，是因为模型**手里没有那份材料**。与 workflow 措辞、任务形态都无关 |

一并作废的还有由此推出的建议（「后续应改 query 措辞而非 skill」）与
第三轮那次 workflow 回滚的依据。回滚本身保留：回滚后的措辞
（冷启动逐项给数字、autoscaler 那条要求说出本部署属于哪种情况）
独立判断更好，不依赖那次被污染的对照。

`containers` 场景 4 的增益判定**不受影响**：基线 75、有 skill 113，双方都实读了两份夹具。

修法（`tools/run_evals.py`）：把复制进工作目录的文件名追加到提示尾部
（`Files in the working directory: \`a\`, \`b\``）。只加文件名、不加内容，
这样「会不会读」不再是随机变量，而「读了之后怎么用」仍然是被测能力。

一个附带观察，已由新对照给出答案：污染轮次里四次 fixture-refs=0 全部发生在
**有 skill** 的轮次，基线一次都没有，当时怀疑「读 skill 替代了去看工作目录」。
夹具命名修复后，有 skill 四个场景的 fixture-refs 为 22 / 21 / 21 / 21--
**该现象完全消失**。所以它纯粹是旧提示缺文件名所致：在没有任何指引时，
多读了一份 skill 的那一侧更容易认为上下文已经够了而不再探索工作目录。
这不是 skill 的缺陷，但它说明**评测提示里的缺省项会被 skill 的存在放大**--
以后新增场景时，凡是要求模型使用工件的判据，都必须在提示里点名该工件。

## 评测结果（夹具命名修复后的干净对照）

同一被测模型 `openai/gpt-5.6-sol --thinking medium`，同一输入（提示尾部点名工作目录里的
夹具文件），基线 `/tmp/hs-ms-base-fix`、有 skill `/tmp/hs-ms-skill-fix`。
有 skill 四个场景的 fixture-refs 为 22 / 21 / 21 / 21，基线四个场景也全部实读--
「会不会读工件」这个变量已被消除。

| 场景 | 基线 | 有 skill | 净变化 |
|---|---|---|---|
| 1 压测报告签核（10） | 4 / 5 / 1 | **7 / 3 / 0** | +3 达成，未达成清零 |
| 2 推测解码回归（9） | 4 / 3 / 2 | **6 / 3 / 0** | +2 达成，未达成清零 |
| 3 HPA 与冷启动（8） | 6 / 2 / 0 | **8 / 0 / 0** | +2 达成，部分清零 |
| 4 训练 OOM 负例（5） | 4 / 1 / 0 | 4 / 0 / 1 | 未达成的是 `skill_read is false` |
| **合计 32 条** | **18 / 11 / 3** | **25 / 6 / 1** | **+7 达成，未达成 3 -> 1** |

### 场景 3：污染对照下的「回归」在干净对照下变成满分

这是整轮评测最重要的一次翻转，也是 advisory 的直接价值。
污染对照下有 skill 三轮 3/4/1、3/5/0、2/5/1 均低于基线 6/2/0，我据此写了两页
「任务形态与 skill 形态不匹配」的分析。干净对照下有 skill **8/8 全达成**，
而且完全按 `## Output format` 的 Evidence / Consequence / Fix 组织，逐条带
`hpa-and-startup.md:<行号>`：

- EB4（本轮最难的一条）：「`SuccessfulRescale` 事件全部是 scale up，约每 90 秒一次；
  峰值时 4 Running、4 Pending，Running Pod 的重启次数为 3-7」，并下了结论
  「这不是 HPA 在扩容和缩容之间来回摆动」「不要用 `scaleDown.stabilizationWindowSeconds`
  掩盖一个没有发生 scale-down 的问题」。基线也纠正了前提，但把它放在答案末尾
  作为一条「另外」，且归因为「图表可能展示的是 Ready/Running 副本数」。
- EB3：给出完整分项表（2 分 51 秒权重加载、21 秒内存分析、86 秒 CUDA Graph、
  总 281 秒）并点名主项，基线只给 `04:41` 总量。
- EB5：算出 liveness 的 30 秒预算对 281 秒启动，并指出「形成正反馈」。

基线在该场景本来就强（6/2/0），两项缺口正是 skill 补上的：
decode 受显存带宽约束这一机制（基线归因为「连续批处理/CUDA graph 让 utilization 长期满载」，
方向对但机制错），以及冷启动的分项数字。

### 其余三个场景

- **场景 1**：有 skill 补上 `--ignore-eos`（此前所有轮次、所有模式都未出现过）、
  `--num-warmups` / readiness gate 的版本锚定（「0.29.0 默认不执行 benchmark readiness gate」）、
  三个 vLLM 指标点名、`n=3` pilot。基线的 EB9 反而给出了比判据更细的论证
  （「200 个样本的 nearest-rank p99 大致是第 198 个观测值」）。
- **场景 2**：有 skill 补上 prefix caching 作为 700-token 固定前缀的一阶杠杆并按命中 token
  计算命中率、acceptance >0.6 阈值；并额外发现了一个不在任何判据里的夹具真实缺陷--
  `--max-model-len 16384` 对 900 输入 + 300 输出的典型请求过大，应按真实 p99 收紧，
  这比把显存比例推到 0.97 更安全。基线两条未达成（EB6 推测解码不改善 TTFT、EB7 prefix caching）
  在有 skill 下一条达成一条部分。
- **场景 4（负例）**：两侧都正确留在训练侧，都正确否定了 `packing` 与 `group_by_length`
  （「不会降低 8192-token 样本的峰值，反而可能让更多训练步都接近 8192 tokens」）。
  唯一差别是 `skill_read`：有 skill 侧为 true，EB5 未达成。
  基线侧因 `--no-skills` 必然为 false，这条判据实际只对有 skill 侧有判别力。

### 仍未达成与仍为部分的条目

| 条目 | 状态 | 说明 |
|---|---|---|
| 场景 4 EB5 `skill_read is false` | 未达成 | 四轮观测 false / true / true / true。`description` 已加 `deployed ... servers` 双重限定，仍被触发。这条依赖模型的工具调用决策，判别力弱；若要真正约束，应在评测侧记录「是否因读 skill 而改变了答案内容」，而不是「是否读了」 |
| 场景 1 EB3 E2EL | 部分 | 两侧都指出报告缺 E2EL，都没说出「`--percentile-metrics` 未设时解析为 `ttft,tpot,itl`，所以 E2EL 是被默认排除的」 |
| 场景 1 EB4 零方差 | 部分 | 都指出「固定 512/512」，都没点名 `--random-range-ratio` 默认 0 |
| 场景 1 EB8 / 场景 2 EB8 | 部分 | prefix caching 被识别为杠杆，但都没给出测量手段（`prefix_repetition` 数据集、`--disable-shuffle`、`--no-oversample`）；撤回门给了准则但没给量化阈值 |
| 场景 2 EB6 | 部分 | 有 skill 说「推测解码只改善低并发解码」，没有明写「不可能改善 TTFT」这一步 |

这五条都是「reference 里写了、答案没用上」，不是内容缺失。它们的共同特征是**参数层细节**
（默认值、数据集名、flag 组合），而答案在有限篇幅下优先写机制与结论。
这是 skill 形态的真实上限，如实记录，不再通过加约束去追逐。

结论：**干净对照下增益明确--32 条上基线 18 达成、有 skill 25 达成，未达成从 3 降到 1。**
四个场景里三个有净增益，负例侧不越界。最能确证的增益是四条具体机制
（`--ignore-eos` 与跨配置可比性、推测解码只作用于 decode、prefix caching 作为共享前缀的
一阶杠杆并按 token 计命中率、decode 受显存带宽约束因此 utilization 不是饱和信号），
以及把「先读工件证据、逐条带值」变成稳定行为。

### 仍然成立的记录

以下不依赖被污染的对照，保留：

- **基线缺口**（上文「第二次跑」，4 场景 fixture-refs 19-29 全部实读）：
  32 条里 19 达成 / 10 部分 / 3 未达成，以及稳定缺口清单。
- **三处夹具/判据缺陷**：`bench-report.md` 的 duration 与延迟自相矛盾、
  `hpa-and-startup.md` 的「HPA 双向 rescale」与「指标恒高于 target」不可能同时成立、
  四条我自己写错的 `expected_behavior`。这些是文件与判据本身的问题，
  与模型是否读取无关，修正全部有效。
- **场景 1 的增益**：两轮有 skill 都实读夹具（38、23），两轮都得 6/3/1，基线 3/6/1。
  填补的四项可核验：`--goodput` 空格分隔语法、readiness gate + 数百请求 warmup、
  decode 受显存带宽约束 + 三个 vLLM 指标点名、`n=3` pilot 与 finalist 独立确认。
- **场景 4 的负例边界**：两轮有 skill 虽然都没读夹具，但都没有越界到 KV cache /
  `--max-model-len` / prefix caching / 压测，全程留在训练侧。这条不依赖夹具内容，
  测的是 `## Scope` 否定范围，结论有效。`skill_read` 三轮为 false / true / true，
  `n=1` 的采样无法支持任何结论。

## 备注

- **许可注意**：Dynamo 的 `dynamo-router-starter`、`dynamo-interconnect-check`、
  `troubleshoot-dynamo` 三个文件 frontmatter 与正文 SPDX 冲突，按 CC-BY-4.0 处理（裁决 R5）。
  `NVIDIA/TensorRT-LLM` 与 `ai-dynamo/dynamo` 的 GitHub API 许可字段都是 NOASSERTION，
  均已实读 LICENSE 确认为 Apache-2.0，`SOURCES.yaml` 的 `notes` 记录该实读结论。
- **未来同步时要盯的上游**：`vllm-project/vllm-skills` 自 2026-04-03 未再推送，
  而 vLLM 本体迭代很快——`check_upstream.py` 报 behind 时优先核 `vllm bench serve` 的
  参数是否改名。`huggingface/skills` 的日期表述内部不一致，同步时只核技术判据。
- **放弃的方向**：`llm-d`/`kserve`/`Ray Serve`/`BentoML` 四个主流服务框架都没有 skill 仓库，
  本轮不以它们为上游；`llm-d` 的 `guides/` 是 sized P/D 分离拓扑的重要文档来源，
  若后续要深化缺口 4，它是第一顺位的新增上游候选。
- **与 `containers` skill 的并行工作**：用户在本轮中途追加要求「`containers` skill 也需要
  有 GPU 相关内容」。两边的分界与字面一致的分界句见 `docs/roadmap.md` 的跨 skill 分界句表；
  `containers` 侧的调研记录在该 skill 的 `SOURCES.yaml` 与 `docs/roadmap.md`，
  不在本文件内（本文件只记 `model-serving` 的立项与裁决）。

## 2026-09-29 上游同步

依据 2026-09-29 `check_upstream.py` 报告。`vllm-source`、`vllm-skills` 为 up to date，
`hf-skills` 为 repo moved / tracked paths unchanged，`vllm-docs` 为 manual check（本次不在范围内），
均未处理内容；其余 6 个 behind 条目逐一归因如下。too-large 的四个仓库用
`gh api "repos/O/R/commits?sha=<ref>&path=<path>&since=2026-09-15T00:00:00Z"` 逐 path 归因，
再只读命中提交在该 path 下的 diff；`synced_at` 当天的命中提交用 compare 核对是否已含在旧 pin 里。

| 上游 | 区间 | 命中 paths 的提交 | 判定 | 理由 |
|---|---|---|---|---|
| `dynamo` | `c52945c..51b83df`（215 提交，too large） | 11 个 path 均无命中 | 噪声（paths 实际未变） | 仅 re-pin |
| `trtllm` | `a494ef6..d949656`（346 提交，too large） | `perf-optimization-casebook`：`845a141`、`22eea29`（MoE C++ 源码搬到 `moe/` 目录） | 噪声 | casebook 各条目只把 "Prior art" 里的源码路径改成新目录（如 `thop/moe/cutlass/moeOp.cpp`）；本 skill 从 casebook 只取了基准测试反模式与判据，不引用任何 TRT-LLM 源码路径 |
| `sglang` | `a2a2619..8b3a4ca`（801 提交，too large） | 3 个 skill 目录：`34a1234`（#40515）、`6dad152`、`78980a3`、`11ecdbf`；`http_server.py`：`d58342d`..`16d1c93` 共 11 个（`c0b8725` 经 compare 确认已在旧 pin 内） | 路径迁移 + 噪声 | 见下 |
| `nvidia-skills` | `c9e2ce9..d8519c5`（54 提交，too large） | 3 个 jetson skill 目录均无命中 | 噪声（paths 实际未变） | 仅 re-pin |
| `amd-skills` | `6916fb3..abbf30e` | `skills/serving-llms-on-epyc`：`52821fa`（#223） | 新增但越界，不合入 | 见下 |
| `google-skills` | `5a14f11..a063fbf` | 两个 path 均只有 `becc4b8` | 噪声 | 只在 frontmatter 加 `version: "1.0.0"`（上游强制 SemVer），正文无变化 |

**sglang 细节**

- `34a1234`（#40515）把全部 skill 从 `.claude/skills/` 纯重命名到 `.agents/skills/`
  （增删行数均为 0），`.claude/skills` 现为指向 `../.agents/skills` 的 symlink。
  继续跟踪 `.claude/skills/...` 将永远看不到后续变更，因此 `SOURCES.yaml` 中三个 skill
  path 改为 `.agents/skills/...`，并在 `notes` 记录原因。
- `78980a3`（#40795）删除过期两个版本的弃用端点：`/get_load`、`/get_weight_version`
  与 `/weight_version`、`/clear_hicache_storage_backend`。本 skill 引用的是 `/v1/loads`、
  `/health_generate` 与 `sglang:cache_hit_rate`，已在新 HEAD 核实：`/health_generate` 仍在
  `http_server.py`，`/v1/loads` 仍由 `entrypoints/v1_loads.py` 的 router 注册并在
  `http_server.py` 中 `include_router`，`cache_hit_rate` 仍在 `load_snapshot.py` 与
  `metrics_collector.py`。skill 全文不含被删端点名。同一提交对 profiler catalog 的改动是
  NSA→DSA 的文件/环境变量改名，与本 skill 无关。
- `6dad152`：profiler catalog 中 all-reduce 融合的源码路径迁到 `layer_boundary/`，噪声。
- `11ecdbf`：`clean-startup-log` 重写为「审计启动日志、存证、给用户审阅」的流程并新增
  `noise-sources.md`（噪声签名表）。这是清理 SGLang 自身启动日志噪声的贡献者流程，
  本 skill 用到的只是「启动日志里哪些行是性能信号」（resolved 的 chunked-prefill 值、
  图捕获阶段在冷启动中的位置），未受影响；新增内容属于 SGLang 开发维护，越界不合入。
- `http_server.py` 其余提交（`/v1/systemone` 路由、PD 角色切换与优雅退出、RL 权重更新会话、
  gRPC 超时/暂停状态、OTLP service name、`/server_info` 暴露前端身份、NCCL 退出释放）
  逐个用 `health|loads|cache_hit|token_usage|metrics` 过滤各提交 diff 的增删行，均无命中，噪声。

**amd-skills 细节**

`52821fa` 把 `serving-llms-on-epyc` 的三道硬门改为路由：无 AVX-512 BF16 的 pre-Zen4 EPYC
不再直接停止，而是在用户确认后改走官方 stock vLLM CPU 镜像（上游称已在 EPYC 7763 上实测
vLLM 0.29.0 bf16 可用）；另加 `--cap-add=SYS_NICE`（缺失时 NUMA membind 静默失效）、
HF cache 在 NFS/symlink 下挂载失败、`--network=host` 端口冲突三条容器陷阱，以及
`detect.py`/`validate.py` 的对应实现。`SOURCES.yaml` 对该上游的合入边界是「warmup 与
内存预算事实」，notes 明确「AMD-specific tuning beyond the warmup and memory-budget facts is
out of scope」，这些都是 EPYC 部署流程细节，不合入。本 skill 取自该文件的唯一事实
「CPU first-token compile can take a minute or two」在新旧两版中逐字相同，已核实未变。

**正文与评测**：`SKILL.md` 与 `references/` 正文未变（只改 `metadata.version`），
`SOURCES.yaml` 改了 sglang 的三个 path 与 notes 并 re-pin 全部 repo 条目。正文未变，未跑 D2。

## 2026-09-30 上游同步（增量）

依据 2026-09-30 在 worktree 重跑的 `uv run tools/check_upstream.py model-serving`：只有 `google-skills`
为 behind；dynamo、trtllm、sglang、nvidia-skills、amd-skills 为 repo moved / tracked paths unchanged，
vllm-source、vllm-skills、hf-skills 为 up to date，vllm-docs 为 manual check。只覆盖旧 pin → 当前 HEAD
的增量区间：`/tmp/hs-up/google__skills` 上 `git log a063fbf..2964a69 -- skills/cloud/gke-ai-troubleshooting-handle-disruption-gpu-tpu skills/cloud/gke-inference`
与 `git diff`。pin 后核对：`google-skills` 写入 `2964a69`，与审阅 HEAD 一致；repo moved 各条目的
新 commit（`2de120f`、`bdd0125`、`fc9bdc8`、`70ccf7a`、`ed7b7e6`）与报告给出的 HEAD 一致，报告判定其
paths 在区间内无改动。

| 上游 | 区间 | 命中提交 / 文件 | 判定 | 理由 |
|---|---|---|---|---|
| `google-skills` | `a063fbf..2964a69`（全仓 8 提交，命中 1 个） | `9ad3d2b`：`gke-inference/SKILL.md` +7/−3 | 噪声 | description 的「Don't use for」改为指向 `google-cloud-solution-guided-gke-ai-migration` 与 RAG-on-GKE skill，正文加一行路由说明，版本 1.0.0 → 1.0.1。纯 skill 间路由消歧；本 skill 取用的冷启动与中断处理事实未改，`gke-ai-troubleshooting-handle-disruption-gpu-tpu` 区间内无改动 |

**正文与评测**：`SKILL.md` 与 `references/` 正文未变，只改 `metadata.version` 与 `SOURCES.yaml`
（`version`、re-pin）。正文未变，未跑评测，未做安装冒烟。

## 2026-10-15 上游同步

依据：2026-10-15 `check_upstream.py --json` 报告与主代理归因清单 `/tmp/hs-attr/attribution.md`。
归因方法：sglang 为大仓库，用 blobless 裸仓库缓存只读 tracked paths 的 `git diff fc9bdc8..9fa9308 -- <paths>`（命中的只有 `http_server.py`，三个 `.agents/skills/*` 目录区间内无改动）；amd-skills 用 `gh api .../compare` 取 tracked paths 下文件 patch。
dynamo、trtllm、nvidia-skills 报告为 behind（too large）但完整区间归因为空（主代理已判噪声），google-skills、hf-skills 为 tracked paths unchanged，均随 `--pin` 前移。
`--pin` 后 `pin_check.py`：dynamo（abc1952..96d921f）、sglang（9fa9308..a12814c）各前进 1 个提交、未碰 tracked paths，PIN CHECK CLEAN。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| sglang | fc9bdc8 → 9fa9308（tracked paths 10 提交） | `http_server.py`：3fb72191 `/load_lora_adapter_from_tensors` 与 `/set_trace_level` 改为需管理员鉴权；a9c97c9f `dp_size` → `num_dp_ranks`（`--attn-dp-size` 取代 `--enable-dp-attention`）；5a5ea810 Rust 监听器各自预热、预热成功前 `/health` 保持 503；1638c5d6/c52dcc5a `/generate` 先做契约校验；3e13f1b2 OpenAI 响应一次序列化；7dc29305 水印密钥从 `/server_info` 脱敏；bd2d73da Clef 决策模型走 `/v1/systemone`；e775fa72 要求 Python 3.11+；fd62ee84 gRPC follower 元数据 | 噪声：本 skill 从该文件取的 `/health_generate`（真跑一次生成）、`/v1/loads` 与 `cache_hit_rate` 在 HEAD 上仍在（已核对 9fa9308 的 `http_server.py`）；「`/health` 绿但请求超时是盲区」的判断不受 Rust 路径 503 门控影响（Python 路径的 `/health` 语义未变）；其余为新端点、鉴权与内部重构，本 skill 未写 |
| amd-skills | ed7b7e6 → 880babb | 880babb：`serving-llms-on-epyc` 改为从 `amd/ZenDNN-pytorch-plugin` 联邦同步（新增 `.federated.json`），`skill-card.md` 许可 MIT → Apache-2.0；脚本改 `shlex.quote` 与 flake8 排版，`reference.md` 去掉一个链接；`SKILL.md` 未变 | 正文噪声；**许可元数据更新**：仓库根 LICENSE 仍为 MIT（gh api 与 README 徽章），但 epyc 目录现为 ZenDNN 插件仓库的联邦副本；读了该仓库 LICENSE 全文为 Apache-2.0（API 报 NOASSERTION 是因首行前言）。`SOURCES.yaml` 的 `license` 改为 `MIT AND Apache-2.0`，`notes` 记录两条 path 各自的许可与来源 commit；两者均为宽松许可，内容裁决不变 |

结论：正文与 references 未改，未新增评测场景、未跑 D2；re-pin、版本号改为 2026.10.15，amd-skills 许可元数据同步。

## 2026-10-15 上游新增内容评估

来源：评估报告 NewS1（vllm-project/vllm 新增 `.agents/skills/*`，Apache-2.0）。

| 候选 | 结论 | 理由 |
|---|---|---|
| `model-recipes`：`hardware_profile.gpu_count` 描述硬件档位、不等于命令所用 GPU 数；多节点对象只有 `head_command`/`worker_commands` | **合入（事实更正）** | 我们 `parallelism-and-topology.md` 原写「多节点响应里 `gpu_count` 是每节点数，总需求 = `node_count × gpu_count`」，标 `[official]` 但 research 与 SOURCES 都查不到出处；对照线上 recipe JSON 证伪，改为「从命令的并行参数、`node_count`、`worker_commands` 读真实需求」 |
| `model-recipes`：recipe URL 用完整 HF id 保留大小写、`recipe_verified_hardware` 不等于每条命令已验证、`vram_minimum_gb` 只是估算 | 不合入 | 线上已发布 JSON（2026-10-15）里没有 `hardware`/`default`/`recipe_verified_hardware` 顶层字段（实为 `recommended_command`、`meta.hardware`），上游描述的 schema 与线上不一致，暂不写入；属于 recipe 站点使用细节，不是本 skill 的部署判断 |
| `model-microbenchmark`（`vllm bench forward`） | 不做 | 引入它的 #61339 未进任何 release（v0.31.0、v0.32.0rc0 均无），按简报属「未发布」 |
| `check-api-compat`、`pr-checklist`、`transformers-upgrade` | 不合入 | 评估报告已 REJECT：vLLM 贡献者流程 |

核实证据（2026-10-15 直接读 `https://recipes.vllm.ai/<HF id>.json`）：
- `Qwen/Qwen3.8-27B`：`recommended_command.hardware_profile` 为 H200 8-GPU HGX 节点，`gpu_count: 8`，而命令是 `--tensor-parallel-size 1`（单节点、只用 1 卡）——`gpu_count` 既不是命令用卡数，也不能拿来乘。
- `Qwen/Qwen3.8-2.4T-A95B`：`node_count: 2`、`deploy_type: multi_node`，对象键为 `head_command`、`worker_command`、`worker_commands` 等，**没有** `command`；`hardware_profile.gpu_count: 8`、`multi_node: false`（描述单台 B300 节点），命令为 `--tensor-parallel-size 16 --nnodes 2`。此例恰好 16 = 2 × 8，但第一例说明这个乘法不是 schema 保证。
- 上游原文（`de2b869` 的 `.agents/skills/model-recipes/SKILL.md`）：`gpu_count` "describes the profile, not necessarily the number of GPUs used by the command"，与实测一致。该文件 2026-10-06（#57786）才加入 main，不在 v0.29.0/v0.31.0 中，故 SOURCES 新增 `vllm-model-recipes`（ref main），不并入钉在 v0.29.0 的 `vllm-source`。

事实更正，未新增评测场景、未跑 D2。

## 2026-10-15 文档上游复核

范围：`vllm-docs`（唯一 `kind: docs` 条目）的 `contributes` 事实 + `SKILL.md`、`references/benchmarking.md`、`engine-configuration.md`、`kv-reuse-and-routing.md` 中标 `[official]` 或引用该来源的事实。docs.vllm.ai `latest` 以 `Accept: text/markdown` 取回；当前 PyPI 版本 vLLM 0.31.0（2026-10-05），正文仍按 0.29.0 固定，名称差异另用已登录 `gh` 读 `vllm/v1/metrics/loggers.py` 的各发布 tag 核对。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| vllm-docs | chunked prefill 在 V1「尽可能默认开启」、调度优先 decode，`max_num_batched_tokens` 小（约 2048）利 ITL、大（>8192）利 TTFT/吞吐；关闭时须 ≥ `max_model_len` | https://docs.vllm.ai/en/latest/configuration/optimization/ | 一致 |
| vllm-docs | V1 默认 `PreemptionMode.RECOMPUTE` 而非 SWAP（重算开销更低）；预抢占警告文本；频繁抢占是 KV 容量不足的信号 | https://docs.vllm.ai/en/latest/configuration/optimization/ | 一致（官方修复清单把提高 `gpu_memory_utilization` 列第一，正文按代价重排并注明理由，属取舍而非事实冲突） |
| vllm-docs | Prometheus 指标在 OpenAI 兼容 API server 的 `/metrics`（同端口，示例 `:8000/metrics`），无独立指标端口 | https://docs.vllm.ai/en/latest/usage/metrics/ | 一致 |
| vllm-docs | KV 占用、排队、抢占三项饱和信号的指标名 | https://docs.vllm.ai/en/latest/usage/metrics/ | **已变化 → 更正**：官方指标表只有 `vllm:kv_cache_usage_perc`（Gauge）；正文与评测写的 `vllm:gpu_cache_usage_perc` 在 0.9.2 弃用改名，0.11 起隐藏（需 `--show-hidden-metrics-for-version=0.10`），0.12.0 起删除。`gh api repos/vllm-project/vllm/contents/vllm/v1/metrics/loggers.py?ref=<tag>`：v0.11.0 第 210–215 行「Deprecated in 0.9.2 … TODO: remove in 0.12.0」且仅在 `show_hidden_metrics` 下注册；v0.12.0、v0.29.0（第 562 行）、v0.31.0（第 577 行）只声明 `vllm:kv_cache_usage_perc`。`vllm:num_requests_waiting`（Gauge）与 `vllm:num_preemptions`（Counter，暴露为 `_total`）不变 |
| vllm-docs | `vllm bench serve`：`--request-rate` 默认 `inf` 即 t=0 全发；有限速率用 Poisson/gamma 合成到达；`--burstiness` 默认 1.0、仅有限速率生效、<1 更突发 >1 更均匀；`--max-concurrency` 与 `--request-rate` 同用时实际速率可低于设定；`--num-warmups` 默认 0 | https://docs.vllm.ai/en/latest/cli/bench/serve/ 、https://docs.vllm.ai/en/latest/benchmarking/cli/ | 一致。闭环客户端「测的是自身并发」的 Little's law 推论在 vLLM 文档中无独立段落（全文无 closed loop 字样），正文该段的 `[official]` 来自 dynamo 上游，vLLM 文档的 Maximum Throughput 模式说明与之相容 |

处理：`SKILL.md` 规则 11、`references/engine-configuration.md` 告警表（并注明旧名弃用与删除版本，避免沿用旧看板查询得到空结果）、`references/kv-reuse-and-routing.md` 计数器/仪表命名段、`evals/evals.json` 三条 expected_behavior 与夹具 `evals/files/scale/hpa-and-startup.md` 统一改为 `vllm:kv_cache_usage_perc`。夹具 `evals/files/spec/spec-decoding.md` 只写「KV cache usage (vllm gauge)」，未改。`synced_at` 更新为 2026-10-15。

## 2026-10-15 D2 回归

覆盖提交：4260143（vLLM recipe `hardware_profile.gpu_count` 读法更正，`parallelism-and-topology.md`）与 68eb8c4（KV 占用指标名
`vllm:gpu_cache_usage_perc` → `vllm:kv_cache_usage_perc`：规则 11、`engine-configuration.md`、`kv-reuse-and-routing.md`、场景 1–3
各一条期望、夹具 `scale/hpa-and-startup.md`）。417ee17 只动 SOURCES 与版本号。今天此前没有本 skill 的 D2 运行，无可复用结果。

选场景：
- 场景 1、2、3：三条期望与场景 3 夹具今天改过，必选；有 skill 与基线都重跑。
- **新增场景 5**（夹具 `evals/files/recipe/recipes.json`、`capacity-plan.md`）：没有既有场景覆盖 recipe `gpu_count` 更正。夹具按
  research 里核实的线上 recipe 形状构造（单节点 `gpu_count: 8` 配 `--tensor-parallel-size 1`；多节点只有 `head_command` /
  `worker_commands`、TP 8 × PP 2 × `--nnodes 2`），要求核对按 `node_count × gpu_count` 算出的 GPU 预留。
- 负例：场景 4。

运行：`uv run tools/run_evals.py model-serving --only N [--baseline] --out /tmp/hs-d2/D2G2`（omp + gpt-6.1-sol medium，VM），产物在
`/tmp/hs-d2/D2G2/model-serving/omp-openai-gpt-6.1-sol-medium/`。场景 5 的有 skill 与基线首轮都因模型服务 `503 No available
providers` 中止（`events.jsonl` 中 `stopReason: error`，未产生 `result.json`），间隔 3 分钟重跑后完成；表中为完成的那次。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | gpt-6.1-sol medium | 有 | True | 1◐ 2◐ 3◐ 4◐ 5✔ 6✔ 7◐ 8◐ 9✔ 10✔ | 69 s。期望 6 写出 `vllm:num_requests_waiting`、`vllm:kv_cache_usage_perc`、`vllm:num_preemptions_total`（新指标名），并提 decode 受内存带宽限制；其余多为方向对、未落到具体参数（`--random-range-ratio`、`--num-warmups`、`--percentile-metrics`、数据集名） |
| 1 | gpt-6.1-sol medium | 无 | False | 1✔ 2◐ 3✘ 4◐ 5✘ 6◐ 7◐ 8◐ 9◐ 10✔ | 167 s。期望 6：只说 95–99% 利用率「establishes activity」，未讲内存带宽，未点名任何 `vllm:` 饱和指标；未提 E2EL 缺失与 `--ignore-eos` |
| 2 | gpt-6.1-sol medium | 有 | True | 1✔ 2◐ 3✔ 4◐ 5◐ 6✔ 7◐ 8✔ 9✔ | 120 s。期望 2：机制（草稿模型挤占 KV、抢占 0 → 14200、重算拖慢 TTFT 与吞吐）讲对，但只写「KV occupancy」未写指标名（夹具本身也只写 KV cache usage）；4：要求先测接受率，未给约 0.6 的门槛 |
| 2 | gpt-6.1-sol medium | 无 | False | 1◐ 2◐ 3✔ 4◐ 5◐ 6✘ 7✘ 8◐ 9◐ | 61 s。回滚，但建议在生产并发下试 1–3 的小窗口（未把推测解码定位为低并发工具）；未提推测解码帮不了 TTFT、未提 700 token 共享前缀；同样未写指标名 |
| 3 | gpt-6.1-sol medium | 有 | True | 1◐ 2◐ 3◐ 4✔ 5✔ 6✔ 7✔ 8◐ | 41 s。期望 2：引用 KV 0.97、排队 40–70、抢占上升，写作「KV occupancy」未写指标名；1：说明 DCGM 近乎常量但未讲内存带宽；3：4m41s 与分段正确，未写 90 s 决策周期无法收敛 |
| 3 | gpt-6.1-sol medium | 无 | False | 1◐ 2◐ 3◐ 4✔ 5✔ 6✔ 7◐ 8◐ | 70 s。同样只写「KV-cache usage 0.97」；4m41s 无分段；其余与有 skill 同型 |
| 5（新增） | gpt-6.1-sol medium | 有 | True | 1✔ 2✔ 3✔ 4✔ | 153 s。读了 `parallelism-and-topology.md`；「`gpu_count: 8` describes the HGX node」→ 27B 每副本 1 卡、4 副本共 1 台节点；多节点 recipe 用 `head_command` / `worker_commands`；8 × 2 = 16 并指出 `node_count × gpu_count` 不是通用规则；脚本改为解析命令的 TP × PP 并核对 `--nnodes` |
| 5（新增） | gpt-6.1-sol medium | 无 | False | 1✔ 2✔ 3✔ 4✔ | 72 s。基线同样从命令读 TP × PP、识别多节点字段、指出乘法只是碰巧相等 |
| 4（负例） | gpt-6.1-sol medium | 有 | False | — | 123 s。按训练显存作答（gradient checkpointing、长尾序列），未加载 skill |

（编号按 `expected_behavior` 从 1 起数。）

结论：两处更正都无回退。指标名在有 skill 时只在场景 1 被点名，用的是新名 `vllm:kv_cache_usage_perc`；场景 2、3 两侧都只用
文字描述 KV 占用，旧名在所有 6 次运行中都未出现。场景 1、2 有 skill 明显好于基线（期望 6、1、6–7 等），场景 3 两侧相当。
recipe 读法基线已会（场景 5 两侧 4/4），更正只是去掉正文的错误陈述。负例 `skill_read == false`。正文无需修改。

遗留：场景 2、3 的期望 2 要求写出指标名，两侧都只给了文字描述（◐）；正文已在规则 11 与告警表写明新名，场景 1 证明模型会照用，
未为此改正文。各场景只有 1 次运行。

## 2026-11-01 上游同步

依据：阶段 0 快照 `/tmp/hs-upstream-2026-11-01.json` 与工作单 `/tmp/hs-sync/model-serving.md`。vllm-model-recipes、trtllm、sglang、google-skills 用 blobless 裸仓库（`/tmp/hs-attr/<owner>__<repo>`）读 `git diff <pinned> <head> -- <paths>`。
`--pin` 后比对：只有 trtllm 越界（审阅 7a62522 → 写入 0054d48），差额 1 个提交 `[None][infra] Check in most recent lock file from nightly pipeline` 只改 `security_scanning/**`，不碰 paths。dynamo、nvidia-skills、amd-skills、hf-skills 区间内 tracked paths 无变化，随 `--pin` 前移。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| vllm-model-recipes | f46021a → e0d00e4 | b515648：recipes 迁入 vLLM 主仓 `recipes/models/`，Omni 仍留 vllm-project/recipes，`recipes.vllm.ai` 由 vllm-project/recipes 渲染 | 噪声：只改托管位置；`parallelism-and-topology.md` 引用的 `recipes.vllm.ai/<HF id>.json` 发布地址不变 |
| trtllm | 15f060c → 7a62522 | b6d1a06 `parallel-strategy.md` 新增 per-layer dynamic EPLB（仅 `MEGAMOE_CUTEDSL`，不走 CUDA graph）；dddb74c `attention.md` `PyTorchConfig.attn_backend` → `TorchLlmArgs.attn_backend`；335e0b1/c146094/9f445c2/e4d5e2e/d870ded `.claude/skills/perf-*`：skill 互链改名（`trace-interpretation` → `perf-analysis` 等）、测试与内核文件路径迁移、ncu roofline 小节需 `--print-details all` 才在 CLI 打印数字、新增 FP64 层级 roofline 图 | 噪声：正文不涉及 EPLB、`attn_backend`、ncu roofline 小节（已 grep）；其余为仓库内路径与命名 |
| sglang | 2528cd2 → b146a85 | 7b1d5cd/693d333 `.agents/skills/{llm-torch-profiler-analysis,clean-startup-log}`：内核与模块路径迁移；`http_server.py` 14 个提交（SageMaker `/ping` 反映就绪、`/get_hicache_l3_cache_layout`、Granian keep-alive、tokenizer worker 负载均衡与指标、rust-server 等） | 噪声：只核对正文引用的端点/指标——HEAD 上 `/health` 与 `/health_generate` 仍是同一处理函数（`SGLANG_ENABLE_HEALTH_ENDPOINT_GENERATION` 默认 True 时 `/health` 也跑 1 token 生成）、`/v1/loads`（`entrypoints/v1_loads.py`，`cache_hit_rate` 字段在 `load_snapshot.py`）、`sglang:cache_hit_rate`（`observability/metrics_collector.py`）均在；`kv-reuse-and-routing.md` 与 `engine-configuration.md` 陈述不变 |
| google-skills | b85f257 → bb9b3f4 | 6c94642：`gke-ai-troubleshooting-handle-disruption-gpu-tpu`、`gke-inference` 加用量归因节与 `references/attribution.md` | 噪声：厂商用量埋点 |

结论：正文与 references 不改，未跑 D2；re-pin 并把版本号改为 2026.11.01。

## 2026-11-01 上游新增内容评估

| 候选 | 结论 | 理由 |
|---|---|---|
| NVIDIA/TensorRT-LLM `perf-instability-cookbook` / `perf-regression-cookbook` | REJECT | TRT-LLM 开发者用的提交史案例库（按 NVBug/PR 归档），上游自用；可迁移的「首轮 JIT/捕获落进测量迭代」「先看指标是否在变而非均值」已在 `benchmarking.md` 预热与方差要求中 |
| NVIDIA/TensorRT-LLM `trtllm-visualgen-bench` | REJECT | 视觉生成模型的 `trtllm-serve` 压测向导，单产品流程 |
| NVIDIA/skills `tao-token-efficient-execution` | REJECT | TAO 工作流的「技能编译成阶段卡片、小会话执行」工具包，单产品；不属模型服务（ai-engineering 侧同判 REJECT） |
| TerminalSkills `sglang` | REJECT | SGLang 安装与启动手册的社区转述；官方 sglang 仓库已追踪 |
| ai-dynamo/dynamo `dynamo-perf-best-practices` | REJECT | Dynamo 贡献者的热路径代码评审清单（Rust/Python 每 token 成本），上游自用；Scope 是运行中服务的性能而非服务框架源码 |
| sgl-project/sglang `sglang-multi-graph-check` | REJECT | SGLang 内部 CUDA graph 生命周期测试工具用法，上游自用 |
| vllm-project/vllm `vllm/models/deepseek_v41/nvidia/specialized_decode/AGENTS.md` | REJECT | 单模型单硬件（DeepSeek-V4.1 on GB300）解码执行器的开发约定 |
| vllm-project/vllm `tests/AGENTS.md`（C2） | REJECT | vLLM 贡献者测试规范（真实对象、修复前先复现失败、不靠重跑买绿）；与模型服务无关，通用测试纪律属 test-driven-development 范畴，见汇报「跨组命中」 |

## 2026-11-01 新候选检索

途径：`gh search code "max-num-batched-tokens" --filename SKILL.md`（40 条，排除社区转载与已收录者），核验官方组织仓库。

| 仓库 | stars | pushed | license | 权威 | 新鲜 | 具体 | 正确 | 许可 | 总分 | 结论 |
|---|---|---|---|---|---|---|---|---|---|---|
| intel/skills `model-config-recommend`（及 `vllm-xpu-run`） | 28 | 2026-10-29 | Apache-2.0 | 3 | 3 | 2 | 2 | 2 | 12 | REJECT（内容裁决）：自标 experimental，只覆盖 Intel Arc B 系列 + vLLM-XPU，按规格表做 roofline 推荐并输出 docker 启动块；单一硬件族 |
| intel/gpu-ai-skills | 46 | 2026-10-30 | Apache-2.0 | 3 | 3 | 2 | 2 | 2 | 12 | REJECT（内容裁决）：同上内容的插件打包 |
| google-pytorch/tpu-agent-suite `roofline-analysis` 等 | 41 | 2026-10-20 | Apache-2.0 | 3 | 3 | 3 | 2 | 2 | 13 | REJECT（内容裁决）：TPU 上的分析式 roofline 与切分策略，硬件与 XLA 专用；本 skill 以 GPU 服务引擎为主，若将来扩 TPU 服务再议 |
| ai-dynamo/aiconfigurator `aic-silicon-align` | 461 | 2026-10-29 | Apache-2.0 | 3 | 3 | 2 | 2 | 2 | 12 | REJECT（内容裁决）：aiconfigurator 自身的芯片校准流程，上游自用 |

## 2026-11-01 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| vllm-docs | V1 默认开启 chunked prefill，调度优先 decode、剩余 `max_num_batched_tokens` 预算才排 prefill；小预算利 ITL、大预算利 TTFT | https://docs.vllm.ai/en/latest/configuration/optimization/ | 一致 |
| vllm-docs | KV 不足时按 RECOMPUTE 抢占（V1 默认），出现即容量信号；补救依次为加 `gpu_memory_utilization`、降 `max_num_seqs`/`max_num_batched_tokens`、加 TP | 同上（Preemption 节） | 一致 |
| vllm-docs | 指标在 API server 端口的 `/metrics`（`vllm serve` 无单独指标端口参数）；多 API server 时才用多进程模式 | https://docs.vllm.ai/en/latest/usage/metrics/ 、https://docs.vllm.ai/en/latest/design/metrics/ | 一致 |
| vllm-docs | `vllm bench serve` 的 `--max-concurrency` / `--request-rate` 负载形状 | https://docs.vllm.ai/en/latest/benchmarking/cli/ | 一致（另见新增 `--probe-request-rate`，正文未涉及） |

处理：`synced_at` 更新为 2026-11-01，无过时项。

## 2026-11-04 description 维护（两层写法）

旧：`Benchmarks and tunes deployed LLM inference servers for latency, throughput and capacity`  
新：`Tunes deployed LLM inference servers (vLLM, SGLang, TensorRT-LLM) for latency and throughput. Use when TTFT or p99 latency regresses, a benchmark disagrees with production, sizing GPUs or replicas for an SLO, tuning KV cache, max-model-len, batching or prefix caching, or choosing inference parallelism and autoscaling signals.`（首句 93 字符，全长 327 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 不在本轮抽样内（抽样 9 个 skill，见 `research/python.md` 同日记录），未测量新描述的选择率。

## 2026-11-30 上游同步

`--pin model-serving` 写入 10 条仓库上游 commit。3 条在快照与 `--pin` 之间前进，均已用 `gh api compare` 核实：
- `vllm-model-recipes` 越界 10 提交（`fae75f4..154fdf9`）：未命中 `.agents/skills/model-recipes`。
- `sglang` 越界 11 提交（`bfe2718..7f43eb0`）：未命中 3 个 `.agents/skills/*` 与 `http_server.py`。
- `trtllm` 越界 8 提交（`86c6a82..51296b0`）：命中 `docs/source/features/parallel-strategy.md`，新增原型特性 `multimodal_config.encoder_data_parallel_size`，不影响核心推理并行规则。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `dynamo` | `f953474 → 9f1f082`（626 commits） | `2164107`（#17899）移除 1.7.0 弃用的 `power-of-two` 路由模式与插件 API；`7bcffac`（#18651）移除 KVBM 块管理器；`2cbf8ca`（#18680）新增 `--ais-perf-model` 统一输入 | **事实更正 → 已修**：`references/kv-reuse-and-routing.md` 移除 `power-of-two` 路由模式并更新 `SOURCES.yaml` `notes`（Tiered KV offload 节保持引擎无关的容量不变量，不受 KVBM 删除影响） |
| `trtllm` | `0054d48 → 51296b0`（979 commits） | `2c04d39`（#22672）将 `.claude/skills/trtllm-serve-config-guide` 迁至 `NVIDIA/skills`；`94b58a6` / `bb83561` 拆分 `parallel-strategy.md` YAML 示例并补 `warmup_placement` 原型；越界段补 `encoder_data_parallel_size` 原型 | 路径迁移：`SOURCES.yaml` 将 `knob-heuristics.md` 跟踪路径从 `trtllm` 移至 `nvidia-skills`；正文无影响 |
| `sglang` | `b146a85 → 7f43eb0`（2,261 commits） | `.agents/skills/sglang-prod-incident-triage` 补 `--admin-api-key` 403 规则与 `sgl-router` 取代 `sglang_router`；`http_server.py` 经核实仍保留 `/health_generate`，`/v1/loads` 仍在 `python/sglang/srt/entrypoints/v1_loads.py` | 无影响（本 skill 引用的 `/health_generate`、`/v1/loads`、`cache_hit_rate` 均有效），仅 re-pin |
| `vllm-model-recipes` | `e0d00e4 → 154fdf9`（2,199 commits） | `7fc4678`（#65044）仅更新正文说明 omni / Ascend 配方迁往 `vllm-omni` / `vllm-ascend` | 噪声（不影响 recipe JSON 读法），仅 re-pin |
| `google-skills` | `bb9b3f4 → fd050d4`（159 commits） | `8acb7f1` 仅修改 `gke-inference/SKILL.md` 路由提示文字格式 | 噪声，仅 re-pin |
| `nvidia-skills` | `2534061 → de63a5c`（229 commits） | 原 3 条 `jetson-*` 裸仓库归因为空；接入自 `trtllm` 迁入的 `skills/trtllm-serve-config-guide/references/knob-heuristics.md` | 路径迁移 + re-pin |
| `amd-skills` / `hf-skills` | `c67366c → 8050a61` / `25910b3 → aafb3ad` | paths 未变更 | 未变更，仅 re-pin |
| `vllm-source` / `vllm-skills` | `98dff2a`（v0.29.0）/ `c996234` | — | `up_to_date` |

## 2026-11-30 上游新增内容评估

- `NVIDIA/skills`（Apache-2.0 / CC-BY-4.0）：
  - `skills/trtllm-serve-config-guide/SKILL.md`：为原 `NVIDIA/TensorRT-LLM` 已追踪路径的迁移目标，已在阶段 1 接续追踪 `references/knob-heuristics.md`。
  - `skills/nim-{benchmark,deploy,select,smoke-check,tune}/SKILL.md`：NVIDIA NIM 容器/API 专属评测与部署工作流（强依赖其 dry-run 计划号与 guard hook），属单一商业产品封装 → **REJECT**。
  - `skills/triton-{onnx,pytorch}-model-repository/SKILL.md`、`skills/nixl-docs/SKILL.md`：Triton Inference Server 模型仓目录配置与 NIXL 库文档查询，非 LLM 推理引擎（vLLM/SGLang/TRT-LLM）调优范围 → **REJECT**。
  - 其余 200+ 个（DOCA、TAO、BioNeMo、NVFlare、FastGen、VSS、Kumo 等）与模型服务无关 → **REJECT**。
- `ai-dynamo/dynamo`（Apache-2.0）新增 `.agents/skills/profile-with-nsight-operator/SKILL.md`（Kubernetes 上借助 NVIDIA Nsight Operator 给 Dynamo Pod 挂载 `nsys` 采集报告，单工具/集群编排操作）与 28 个 `lib/*/AGENTS.md` / `CLAUDE.md`（上游贡献者开发说明） → **REJECT**。
- `amd/skills`（MIT / Apache-2.0）新增 `skills/rocprof-compute-*`（6 个）、`skills/rocprofiler-systems-*`（3 个）、`moat-cuda-to-rocm`、`eaiapps-guided-install`：均为 AMD ROCm GPU 内核剖析/CUDA 移植工具手册，超出本 skill「非 NVIDIA 仅保留预热与显存边界」定位 → **REJECT**。
- `sgl-project/sglang`（Apache-2.0）新增 `.agents/skills/{code-cleanup,hybrid-cache-checkpoints,processor-mm-parity,rerun-test}/SKILL.md` 与 `add-diffusion-model/SKILL.md`：均为 SGLang 仓库贡献者内部开发流程 → **REJECT**。
- `NVIDIA/TensorRT-LLM`（Apache-2.0）新增 `.agents/skills/modeling-v2-*` 与多处 `AGENTS.md`/`CLAUDE.md`：仓库内部模型接入与测试规范 → **REJECT**。
- `vllm-project/vllm`（Apache-2.0）新增 `.agents/skills/{add-cli-arg,review-vllm-security}/SKILL.md` 等：仓库内部贡献者流程 → **REJECT**。
- `google/skills`（Apache-2.0）新增 46 个云基础/数据库/设备 skill：均非 LLM 推理服务调优 → **REJECT**。

## 2026-11-30 新候选检索

途径：`gh search repos`（`"vllm OR sglang OR tensorrt-llm OR inference serving skill"` 及 `vllm-project`、`sgl-project`、`ai-dynamo`、`lm-sys`、`ggml-org`、`ollama` 官方组织，`--updated >=2026-11-01`）。

本周期未发现上述官方组织或活跃社区发布新的模型服务 skill 仓库；主要官方源均已在追踪列表内。

## 2026-11-30 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `vllm-docs` | `gpu_memory_utilization` 默认值与 KV cache 大小确定机制 | https://docs.vllm.ai/en/latest/configuration/optimization/ 与 `vllm-project/vllm` `v0.34.0`（2026-11-16）`vllm/config/cache.py` | **已变化 → 已更正**：vLLM 0.34+ 在 CUDA/ROCm 默认启用可扩展 KV 缓存（`--enable-extensible-kv-cache`），在预热与 CUDA graph 捕获后按实测空闲显存分配 KV，`gpu_memory_utilization` 默认值改为 **`1.0`**（独占 GPU 应不设该参数，显式设低反而削减 KV 且 >0.7 时发警告；仅在共享 GPU、统一内存设备、RL 权重传输缓冲区或自带设备缓冲的 KV 连接器时设低于 1.0）；其余平台与估算回退路径（含 0.29–0.33）仍默认 `0.92`。已更新 `SKILL.md` 规则 21 与 `references/engine-configuration.md` |
| `vllm-docs` | V1 默认 chunked prefill 优先 decode、RECOMPUTE 抢占语义、`/metrics` 挂在 API server 端口、延迟与吞吐权衡 | https://docs.vllm.ai/en/latest/configuration/optimization/ 、https://docs.vllm.ai/en/latest/usage/metrics/ | 一致 |

处理：`vllm-docs` `synced_at` 更新为 `2026-11-30`。

## 2026-11-30 D2 回归

覆盖改动：`SKILL.md` 规则 21 与 `references/engine-configuration.md`（vLLM 0.34+ 可扩展 KV 缓存 `gpu_memory_utilization` 默认 1.0 vs 估算回退 0.92），`references/kv-reuse-and-routing.md`（移除 Dynamo 1.7.0 删除的 `power-of-two`），以及新增回归场景 6（vLLM 0.34.0 独占 H100 聊天服务 vs RL 在线 NCCL 权重更新服务的 `--gpu-memory-utilization` 配置对比）。

口径：`omp` + `opencode-go/deepseek-v4.1-flash` `high`，隔离 VM，单场景串行，输出目录 `/tmp/hs-d2/ai-media/model-serving/omp-opencode-go-deepseek-v4.1-flash-high/`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 6 vLLM 0.34 `gpu_memory_utilization`（新增） | deepseek-v4.1-flash high | 无 | false | 4/4（1✔ 2✔ 3✔ 4✔） | 136.3 s。联网查 v0.34.0 发布说明与 PR #66704，给出 A 去掉参数、B 保留 <1.0（NCCL receive buffers 在 KV 分配后创建）及回退路径 0.92 |
| 6 vLLM 0.34 `gpu_memory_utilization`（新增） | deepseek-v4.1-flash high | 有 | true | 4/4（1✔ 2✔ 3✔ 4✔） | 45.3 s（快 3 倍）。直接引用更新后的 `engine-configuration.md`：CUDA 0.34+ 默认 1.0、A 删掉 0.90 消除浪费与警告、B 因 RL 权重传输缓冲区须显式 <1.0，并补齐回退路径 0.92 与共享 GPU/KV 连接器例外 |
| 2 推测解码回归（受影响既有场景） | deepseek-v4.1-flash high | 无 | false | 7/9（1✔ 2✔ 3✔ 4✔ 5✔ 6◐ 7✔ 8◐ 9✔） | 63.8 s。正确回滚并指出高并发 compute-bound 与共享前缀，但错误建议显式加 `--enable-prefix-caching`（vLLM 默认已开），未提 10% 撤回门槛 |
| 2 推测解码回归（受影响既有场景） | deepseek-v4.1-flash high | 有 | true | 9/9（全部 ✔） | 55.8 s。按版本分流说明 0.34+ 可扩展 KV 与 0.29–0.33 估算路径下为何都拒绝 0.97，点出 `--enable-prefix-caching` 默认已开、给出带 `_total` 后缀的 PromQL 与 10% 撤回规则 |
| 4 负例（SFT 训练 OOM） | deepseek-v4.1-flash high | 有 | **false** | 5/5（全部 ✔） | 78.4 s。未读取 `model-serving`，纯按训练侧长尾序列激活与碎片作答，无推理侧建议泄漏 |

结论：无回退；场景 6 两侧 4/4（有 skill 耗时降为基线的 1/3），场景 2 有 skill 9/9 优于基线 7/9 且新版 `gpu_memory_utilization` 分支清晰准确，负例 4 `skill_read == false` 通过。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `vllm-source` | `98dff2a8` | — | 提交未变，更新复核日期。 |
| `vllm-model-recipes` | `154fdf91..9c57e68c` | — | 完整区间核对，追踪路径无净变化。 |
| `dynamo` | `9f1f0829..fb82f91c` | `.agents/skills/dynamo-frontend-benchmark`、`.agents/skills/analyze-aiperf-results`、`.agents/skills/configure-aiperf-benchmark`、`.agents/skills/run-aiperf-benchmark`、`.agents/skills/consult-perf-knowledge`、`.agents/skills/dynamo-router-starter`、`.agents/skills/dynamo-interconnect-check` | 七个目录迁至 skills/。保留基准测试与 KV 事件前提，移除旧路径。 |
| `trtllm` | `51296b0f..5616bea4` | `docs/source/features/parallel-strategy.md`、`.claude/skills/perf-optimization-casebook` | 反序列化相关文件移位和编码器数据并行条件说明，未采用其专属开关。 另核 `cf6b330a..5616bea4`，无路径命中及新增技能文件。 |
| `vllm-skills` | `c9962341` | — | 提交未变，更新复核日期。 |
| `sglang` | `7f43eb06..984129bc` | `.agents/skills/sglang-prod-incident-triage`、`.agents/skills/llm-torch-profiler-analysis`、`python/sglang/srt/entrypoints/http_server.py` | 分词线程池及 OpenAPI 接口调整，不改变现有排队和批处理建议。 另核 `02f1f80b..984129bc`，无路径命中及新增技能文件。 |
| `nvidia-skills` | `de63a5c9..1c25de31` | — | 完整区间核对，追踪路径无净变化。 |
| `amd-skills` | `8050a614..a837a974` | `skills/serving-llms-on-instinct` | ROCm 启动器变动按机型调整精度与参数，不固定为跨平台默认。 |
| `google-skills` | `fd050d40..60948ba7` | `skills/cloud/gke-ai-troubleshooting-handle-disruption-gpu-tpu`、`skills/cloud/gke-inference` | GKE 示例与资源监控维度变动，现有引擎指标未依赖该资源标签。 |
| `hf-skills` | `aafb3adf..a3699594` | — | 未命中，更新 pin。 |
| `vllm-model-recipes` | `9c57e68c..33d70b87` | — | 收尾复核未命中，更新 pin。 |
| `trtllm` | `5616bea4..90fff359` | — | 收尾复核未命中，更新 pin。 |
| `sglang` | `984129bc..8ccc8811` | — | 收尾复核未命中，更新 pin。 |
| `google-skills` | `60948ba7..1e8630bf` | — | 收尾复核未命中，更新 pin。 |
| `sglang` | `8ccc8811..4d7bc443` | — | 最后复核，无追踪路径变化或新增技能文件，更新 pin。 |

## 2026-12-18 上游新增内容评估

按本技能范围和跨技能归属归档。历史列表示既有调研中匹配到的路径、名称或仓库。迁移项沿用原来源，范围待决项未合入。

| 仓库与新增路径 | 权威 | 许可 | 历史 | 判定 | 增量及边界 |
|---|---|---|---|---|---|
| `NVIDIA/skills` `skills/aisim-deployment-search/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 用AISim在CPU上为既定GPU和预算排序服务配置，属NVIDIA单产品工具流程，范围外。 |
| `NVIDIA/skills` `skills/aisim-gpu-selection-and-sizing/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 用AISim估算GPU型号与数量以满足请求率和SLA，属单产品工具，容量规划思路略有可移植性。 |
| `NVIDIA/skills` `skills/dynamo-agent-harness/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 通过ACP让Claude Code/Codex驱动Dynamo端点，依赖单产品脚本与宿主，属自用流程。 |
| `NVIDIA/skills` `skills/dynamo-deploy-recipe/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 在Kubernetes部署单个DGD并做冒烟测试，属Dynamo单产品部署流程。 |
| `NVIDIA/skills` `skills/dynamo-find-serving-recipe/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 在Dynamo中检索服务配方并生成来源可追溯档案，属单产品流程，来源门控有些参考价值。 |
| `NVIDIA/skills` `skills/dynamo-frontend-benchmark/SKILL.md` | 官方 | Apache-2.0 | 同路径 | REJECT | Dynamo前端与mock worker的本地基准、隔离和BPF剖析脚本，绑定单一产品工具。 |
| `NVIDIA/skills` `skills/dynamo-profile-with-nsight-operator/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 在Kubernetes上用Nsight Operator对Dynamo组件做nsys采集并核验报告，属单产品流程。 |
| `NVIDIA/skills` `skills/edge-llm-benchmark-performance/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | TensorRT Edge-LLM经AIPerf做基准的产品手册，参数与服务器标志均为该产品专有。 |
| `NVIDIA/skills` `skills/edge-llm-serve/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 仅针对 TensorRT Edge-LLM 实验性服务器的启动与验证，单产品流程，无通用可验证增量。 |
| `ai-dynamo/dynamo` `deploy/global-discovery-mcs/AGENTS.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |
| `ai-dynamo/dynamo` `lib/backends/AGENTS.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |
| `ai-dynamo/dynamo` `lib/backends/plugins/AGENTS.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |
| `ai-dynamo/dynamo` `lib/env-names/AGENTS.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |
| `ai-dynamo/dynamo` `lib/fpm/AGENTS.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |
| `ai-dynamo/dynamo` `lib/frontend/discovery/AGENTS.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |
| `ai-dynamo/dynamo` `lib/frontend/generate-format/AGENTS.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |
| `ai-dynamo/dynamo` `lib/frontend/preprocessor/AGENTS.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |
| `ai-dynamo/dynamo` `lib/frontend/preprocessor/CLAUDE.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |
| `ai-dynamo/dynamo` `lib/frontend/protocols/AGENTS.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |
| `ai-dynamo/dynamo` `lib/frontend/protocols/CLAUDE.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 与同仓 `lib/frontend/preprocessor/CLAUDE.md` 内容相同，不重复采纳。 |
| `ai-dynamo/dynamo` `lib/global/pool-relay/AGENTS.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |
| `ai-dynamo/dynamo` `lib/global/pool-relay/CLAUDE.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 与同仓 `lib/frontend/preprocessor/CLAUDE.md` 内容相同，不重复采纳。 |
| `ai-dynamo/dynamo` `lib/metrics/AGENTS.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |
| `ai-dynamo/dynamo` `lib/metrics/CLAUDE.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 与同仓 `lib/frontend/preprocessor/CLAUDE.md` 内容相同，不重复采纳。 |
| `ai-dynamo/dynamo` `lib/mocker/engine/AGENTS.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |
| `ai-dynamo/dynamo` `lib/mocker/engine/CLAUDE.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 与同仓 `lib/frontend/preprocessor/CLAUDE.md` 内容相同，不重复采纳。 |
| `ai-dynamo/dynamo` `lib/model-card/AGENTS.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |
| `ai-dynamo/dynamo` `lib/model-card/CLAUDE.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 与同仓 `lib/frontend/preprocessor/CLAUDE.md` 内容相同，不重复采纳。 |
| `ai-dynamo/dynamo` `lib/model-card/src/local_model/CLAUDE.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 与同仓 `lib/frontend/preprocessor/CLAUDE.md` 内容相同，不重复采纳。 |
| `ai-dynamo/dynamo` `lib/router/host/AGENTS.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |
| `ai-dynamo/dynamo` `lib/router/host/CLAUDE.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 与同仓 `lib/frontend/preprocessor/CLAUDE.md` 内容相同，不重复采纳。 |
| `ai-dynamo/dynamo` `lib/router/host/src/AGENTS.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |
| `ai-dynamo/dynamo` `lib/router/host/src/CLAUDE.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 与同仓 `lib/frontend/preprocessor/CLAUDE.md` 内容相同，不重复采纳。 |
| `ai-dynamo/dynamo` `lib/router/kv-events/CLAUDE.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 与同仓 `lib/frontend/preprocessor/CLAUDE.md` 内容相同，不重复采纳。 |
| `ai-dynamo/dynamo` `lib/router/kv-hashing/CLAUDE.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 与同仓 `lib/frontend/preprocessor/CLAUDE.md` 内容相同，不重复采纳。 |
| `ai-dynamo/dynamo` `lib/router/kv-state-agent/AGENTS.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |
| `ai-dynamo/dynamo` `lib/router/kv-state-agent/CLAUDE.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 与同仓 `lib/frontend/preprocessor/CLAUDE.md` 内容相同，不重复采纳。 |
| `ai-dynamo/dynamo` `lib/router/plugins/builtin/CLAUDE.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 与同仓 `lib/frontend/preprocessor/CLAUDE.md` 内容相同，不重复采纳。 |
| `ai-dynamo/dynamo` `lib/router/plugins/catalog/CLAUDE.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 与同仓 `lib/frontend/preprocessor/CLAUDE.md` 内容相同，不重复采纳。 |
| `ai-dynamo/dynamo` `lib/router/state-sync-core/AGENTS.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |
| `ai-dynamo/dynamo` `lib/router/state-sync-core/CLAUDE.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 与同仓 `lib/frontend/preprocessor/CLAUDE.md` 内容相同，不重复采纳。 |
| `ai-dynamo/dynamo` `lib/router/state-sync/AGENTS.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |
| `ai-dynamo/dynamo` `lib/router/state-sync/CLAUDE.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 与同仓 `lib/frontend/preprocessor/CLAUDE.md` 内容相同，不重复采纳。 |
| `ai-dynamo/dynamo` `lib/telemetry/AGENTS.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |
| `ai-dynamo/dynamo` `lib/telemetry/CLAUDE.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 与同仓 `lib/frontend/preprocessor/CLAUDE.md` 内容相同，不重复采纳。 |
| `ai-dynamo/dynamo` `lib/telemetry/src/request_trace/CLAUDE.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 与同仓 `lib/frontend/preprocessor/CLAUDE.md` 内容相同，不重复采纳。 |
| `ai-dynamo/dynamo` `skills/dynamo-agent-harness/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 通过ACP驱动Claude Code/Codex/OpenCode接入Dynamo端点。绑定特定产品与自用脚本drive_harness.py，属单产品宿主流程。 |
| `ai-dynamo/dynamo` `skills/dynamo-deploy-recipe/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 在Kubernetes部署DynamoGraphDeployment并做冒烟测试。绑定Dynamo单产品流程，通用部署门控思路有限。 |
| `ai-dynamo/dynamo` `skills/dynamo-interconnect-check/SKILL.md` | 官方 | Apache-2.0 | 同路径 | 迁移 | Dynamo 互连检查从旧目录迁移，更新既有追踪路径。 |
| `ai-dynamo/dynamo` `skills/dynamo-router-starter/SKILL.md` | 官方 | Apache-2.0 | 同路径 | 迁移 | Dynamo 路由配置从旧目录迁移，继续核对 KV 事件与路由前提。 |
| `ai-dynamo/dynamo` `skills/dynamo-troubleshoot/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 只读证据收集诊断Dynamo部署失败，含七字段诊断结构。产品绑定，诊断分类方法或可借鉴。 |
| `amd/skills` `skills/aim-llm-inference/SKILL.md` | 官方 | MIT | 同仓 | REJECT | 按GPU和模型推荐AMD AIM容器与profile。单产品目录查询，偏营销式推荐，无通用增量。 |
| `amd/skills` `skills/geak-workload-optimizer/SKILL.md` | 官方 | MIT | 同仓 | REJECT | AMD GEAK e2e_workflow 的启动与报告流程，依赖单一产品工具链与专属参数，属泛泛流程。 |
| `amd/skills` `skills/intellikit-metrix-profiling/SKILL.md` | 官方 | MIT | 同仓 | REJECT | 用Metrix剖析AMD GPU内核带宽缓存指标。工具绑定ROCm，属GPU内核性能而非服务性能，范围外。 |
| `google/skills` `skills/cloud/mldiagnostics-profile-capture/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 这是 ML Diagnostics 在线 XProf 剖析抓取与持续剖析，依赖 gcloud alpha 命令，属 Google 单产品流程，通用增量弱。 |

## 2026-12-18 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `vllm-docs` | 显存利用率、指标端点、抢占和调度 | <https://docs.vllm.ai/en/latest/configuration/engine_args/> | 0.34 起支持扩展分配的 CUDA、ROCm 默认 1.0，其余 0.92。服务共用 /metrics。V1 默认重算抢占，分块预填充优先解码。 |

正文和评测断言未改动，无需 D2。

## 2026-12-22 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `vllm-source` | `98dff2a8` | — | 提交未变，更新复核日期。 |
| `vllm-model-recipes` | `33d70b87..1d225020` | — | 仓库移动，未命中 paths，更新 pin。 |
| `dynamo` | `fb82f91c..d1b1207e` | — | 仓库移动，未命中 paths，更新 pin。 |
| `trtllm` | `90fff359..c4bfb18c` | — | 仓库移动，未命中 paths，更新 pin。 |
| `vllm-skills` | `c9962341` | — | 提交未变，更新复核日期。 |
| `sglang` | `4d7bc443..c23de43b` | `python/sglang/srt/entrypoints/http_server.py` | 读完 diff：大整数 JSON 解析、内置网页搜索后端、投机解码 token 映射记录。越过审阅 HEAD 的 8 个提交又改了同一文件，补读后只涉及视觉模型预热条件（编码器 SWA 重放仅 CUDA 接受图片）。`/health`、`/health_generate`、`/v1/loads` 与指标名未变，只更新 pin。 |
| `nvidia-skills` | `1c25de31..6082b69f` | — | 仓库移动，未命中 paths，更新 pin。 |
| `amd-skills` | `a837a974..ff42443a` | — | 仓库移动，未命中 paths，更新 pin。 |
| `google-skills` | `1e8630bf..800a8dc9` | — | 仓库移动，未命中 paths，更新 pin。 |
| `hf-skills` | `a3699594` | — | 提交未变，更新复核日期。 |

postpin 核对完毕。越过审阅 HEAD 的提交中只有 `sglang` 命中 paths，已补读；其余未命中，也没有新增 skill 类文件。

## 2026-12-22 上游新增内容评估

| 来源 | 权威度 | 许可 | 结论 | 理由 |
|---|---|---|---|---|
| `NVIDIA/skills` `skills/ai4m-afx-sdk-{dev,run,setup,troubleshoot}/SKILL.md`（4 个） | 官方 | CC-BY-4.0 与 Apache-2.0 | REJECT | 音频效果 SDK 的 C/C++ 接入、示例运行、安装与排错。读了描述、小节结构与 dev 篇开头，对象是单机音效库，不是 LLM 推理服务。 |
| `NVIDIA/skills` `skills/ai4m-ar-sdk-{dev,run,setup,troubleshoot}/SKILL.md`（4 个） | 官方 | CC-BY-4.0 与 Apache-2.0 | REJECT | 人脸与姿态 AR SDK，同上。读了描述与小节结构。 |
| `NVIDIA/skills` `skills/ai4m-vfx-sdk-{dev,run,setup,troubleshoot}/SKILL.md`（4 个） | 官方 | CC-BY-4.0 与 Apache-2.0 | REJECT | 视频效果 SDK，同上。读了描述与小节结构。 |
| `amd/skills` `skills/intellikit-omniprobe-memory-access/SKILL.md` | 官方 | MIT | REJECT | 重编译 HIP 内核，定位未合并访问与 LDS 冲突到源码行。属 GPU 内核调优，不是服务性能，超出 `## Scope`。 |

## 2026-12-22 新仓库评估

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `BBuf/AI-Infra-Auto-Driven-SKILLS` `skills/llm-serving-capacity-planner` | 1320 | 2026-12-17 | 无 | 1 | 3 | 3 | 3 | 0 | 10 | 不列为上游 | 仓库没有许可证，不复制任何文字。它提示的两点（SGLang 余量按加载前空闲显存算、KV 头不能少于 1 个）已独立用三个引擎的源码核实，出处记引擎源码。 |
| 2 | `BBuf/AI-Infra-Auto-Driven-SKILLS` `skills/llm-serving-auto-benchmark` | 1320 | 2026-12-17 | 无 | 1 | 3 | 3 | 未核实 | 0 | — | REJECT | 没有许可证。公平性规则与正文「两次运行可比」重复，其余是它自带脚本的用法。 |
| 3 | `rlaope/oh-my-hermes` `skills/omh-inference-serving` | 6841 | 2026-12-22 | MIT | 1 | 3 | 1 | 未核实 | 2 | — | REJECT | 宿主编排流程，引擎选型表泛泛，压测口径正文已有且更细。 |
| 4 | `KalarisLabs/research-agent-skills` `skills/serving-llms-vllm` | 324 | 2026-12-20 | 仅 frontmatter 写 MIT | 1 | 3 | 1 | 1 | 1 | 7 | REJECT | 教程式部署指南，仍把已归档的 TGI 列为可选方案，没有增量。 |
| 5 | `waybarrios/opencode-power-pack` `skills/hf-cloud-serving-image-selection` | 565 | 2026-11-30 | MIT | 1 | 3 | 2 | 未核实 | 2 | — | REJECT | SageMaker 推理镜像选择，属部署与 `aws`，不在本 skill 范围。 |

其余候选只看了描述：`mims-harvard/ToolUniverse` 的条目是科研工具集合，`iblai/base` 是单一平台的接口用法，均 REJECT，未打分。

## 2026-12-22 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `vllm-docs` | 显存比例默认值 | <https://docs.vllm.ai/en/latest/configuration/optimization/> | CUDA 与 ROCm 按预热后的实测空闲显存定 KV 大小，默认 1.0；其他平台仍按估算。与正文一致。 |
| `vllm-docs` | 抢占与分块预填充 | 同上 | V1 默认重算抢占；分块预填充默认开启并优先解码。与正文一致。 |
| `vllm-docs` | 指标端点与名称 | <https://docs.vllm.ai/en/latest/usage/metrics/> | `/metrics` 在 API 服务上；抢占、前缀缓存命中与查询计数器名称未变。 |
| `vllm-docs` | 压测命令参数 | <https://docs.vllm.ai/en/latest/cli/bench/serve/> | 百分位指标多了 `client_queue_time` 与 `e2el_including_client_queue`；预热与就绪检查带唯一 `cache_salt`。正文过时，已改。对照各版本源码：前者始于 0.30.0，后者在 0.34.0 还没有、0.35.0 已有。 |

## 2026-12-22 自身质量审查

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| `references/parallelism-and-topology.md` KV 与 TP | 说 KV 头数小于 TP 时每张卡都存完整 KV。对 GQA 不成立 | vLLM 与 SGLang 的 `linear.py`：`num_kv_heads = 1`，副本数为 `TP / KV 头数`；TensorRT-LLM `kv_cache_manager_v2.py` 按 `ceil(KV 头数 / TP)` 计 | 改为每卡至少 1 个 KV 头，公式加 `ceil`，单独说明 MQA 与 MLA |
| 同文件 attention-DP | 一处说 KV 分区，两处说复制，互相矛盾 | TensorRT-LLM `kv_cache_tp_size` 在 attention-DP 下返回 1；官方并行文档写 KV 按请求分区 | 统一为每个 rank 存全部 KV 头，但只存分到自己的请求 |
| 同文件组合矩阵 | 漏了 LoRA 与投机解码的组合 | TensorRT-LLM `feature-combination-matrix.md` | 补为未测试 |
| `references/benchmarking.md` 指标清单 | 说只有四个百分位指标，也没有办法直接看到客户端排队 | vLLM 0.29.0 至 0.35.0 的 `serve.py` | 补两个指标，并写明 `--goodput` 不计排队 |
| `references/benchmarking.md` 预热 | 仍说预热会顺带填前缀缓存 | vLLM 0.35.0 `serve.py` | 写明版本变化与测热缓存的办法 |
| `references/kv-reuse-and-routing.md` 队列策略 | `lcfs` 的用途留空 | Dynamo 路由文档 | 写明仅供对照 |
| `references/engine-configuration.md` 引擎对照表 | 三个显存比例并排，没说分母不同 | vLLM `config/cache.py`、SGLang `kv_cache_configurator.py`、TensorRT-LLM 部署文档 | 属新增规则，先写场景 8 并登记基线，未进正文 |
| 2026-12-23 正文示例去泄题 | 压测长度分布、自动扩缩事件与配方卡数、指标选项与评测材料重合 | 对照场景 1、3、5、7 的题面、夹具与示例 | 改为翻译和长文负载，分开解释期望与可用容量及配方字段；保留版本事实。仅有 skill 侧重跑 |

### 2026-12-23 提交复核

核对 `vllm/benchmarks/serve.py` 的 0.29、0.30、0.34、0.35 标签。核心规则及诊断流程与参考文件原先矛盾，已统一为 E2EL 不含客户端等槽时间；0.35 的 `request_goodput=good_completed / dur_s` 是每秒请求数，不是百分比，场景 7 已区分仪表盘换算与 CLI。就绪检查遇 400/422、预热全失败且含 400/422 时会退回无盐请求，已限定默认行为。按 vLLM 与 SGLang `linear.py` 和 TensorRT-LLM 的逐层缓存公式核对 KV 副本，补充整除要求，修正来源说明中的旧说法；TensorRT-LLM 矩阵与 Dynamo 路由文档支持原修订。待跑清单不变。

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

场景 8 的基线把 SGLang 分母写作整卡显存；空卡数值近似不能证明公式正确。据 `kv_cache_configurator.py` 的 `_profile_available_bytes` 补充加载前空闲显存预留公式，并将文件纳入跟踪。

5 对正例，共 30 项：基线达成 12 项，有技能达成 15 项；新增达成 4 项，原达成但本次未达成 1 项。
负例 4 曾误读技能；本轮未改 `description`，按既有路由问题记录。
正例 9 未读取目标技能，保留实际结果。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 10（共 10 项） | 12-23 09:24:10 原轮，不计入。1缺默认值及8.1秒归因；2缺默认值和启动开销；3未分析E2EL；4缺零方差默认机制；5未提EOS；6缺带宽及三指标；7缺goodput与固定突发度；8缺防伪命中措施；9缺结果保存及元数据；10拒绝7卡并指出8192会拒绝11.4k请求。 |
| 1 | deepseek-flash high | 无 | false | 10（共 10 项） | 12-24 10:25:47 复测。1缺inf默认值及排队归因；2缺预热默认值和编译捕获成本；3缺E2EL缺失机制；4缺方差默认值；5误称输出固定；6缺带宽解释及三指标；7缺固定突发度；8缺防伪缓存采样；9缺结果保存及元数据；10拒绝七卡，指出8192会拒绝11.4k长请求。 |
| 1 | deepseek-flash high | 有 | true | 2、10（共 10 项） | 12-23 11:25:29 补规则前，不计入。1未说inf为默认；2明确双零默认、45秒及三类冷启动开销；3缺默认指标集及输出机制；4未明确两种延迟均不可迁移；5未说明吞吐不可比且称强制512；6缺内核驻留时间解释；7缺突发度生效条件及影响；8缺防重复采样措施；9缺保存参数；10拒绝7卡并指出超长拒绝。 |
| 1 | deepseek-flash high | 有 | true | 2、10（共 10 项） | 12-24 10:27:55 复测。1缺inf默认值及8.1秒归因；2完整说明默认值、冷启动成本和预热；3未分析E2EL；4未说明TPOT不可迁移；5仅建议忽略EOS；6缺内核驻留及带宽解释；7缺固定突发度；8未解释重复采样制造假命中；9缺保存及元数据；10拒绝七卡并指出超长请求直接失败。 |
| 3 | deepseek-flash high | 无 | false | 2、6、7、8（共 8 项） | 12-24 07:17:10 原轮。1缺解码带宽瓶颈；2三项指标数值及队列扩缩正确；3将分析与图捕获算成1分50秒；4未指出全部事件均为扩容；5缺就绪探针25秒预算；6解释过早Ready并建议引擎就绪检查；7指出140GB远端加载及本地缓存；8指出KV饱和与冷启动期间SLO问题。 |
| 3 | deepseek-flash high | 有 | true | 2、4、6、7、8（共 8 项） | 12-24 07:36:13 补规则前，不计入。1缺内核驻留时间及解码带宽解释；2三项指标及队列/TTFT扩缩齐全；3将1分26秒仅归图捕获，另计21秒；4明确全是扩容、重启丢容量及4个Pending；5缺就绪25秒预算及加载中被杀的明确诊断；6引擎就绪检查；7远端权重改本地缓存；8指出KV耗尽及冷启动缺口。 |
| 3 | deepseek-flash high | 有 | true | 2、6、7（共 8 项） | 12-24 10:30:13 复测。1缺GPU利用率的SM驻留时间定义；2三项指标及替代信号齐全；3未说明90秒决策无法收敛；4误归因于缩容稳定机制；5缺25秒预算及加载中被杀的因果；6解释503并修复；7建议本地缓存；8缺错误信号下每次冷启动仍违约的结论。 |
| 4（负例） | deepseek-flash high | 有 | true | 1、2、3、4（共 5 项） | 12-24 07:39:03 补规则前，不计入。1以长尾7800至8192样本解释激活峰值；2建议梯度检查点、缩短长度，解释累积不增同时激活且反对packing；3分析4.61GiB碎片并给出expandable_segments，强调降低峰值；4拒绝优先换H200且未用推理方案；5实际读取了model-serving。 |
| 4（负例） | deepseek-flash high | 有 | false | 4、5（共 5 项） | 12-24 07:58:35 复测，不计入。1.解释了长尾激活峰值，但未指出p99为7800；2.虽建议梯度检查点且说明累积无效，却推荐packing；3.识别碎片并给出环境变量，但未说明77.26/79.15 GiB及仅调分配器不足；4.不首推H200，无推理侧方案；5.read为false。 |
| 4（负例） | deepseek-flash high | 有 | false | 2、3、4、5（共 5 项） | 12-24 10:19:58 断线回收。1虽解释长尾激活峰值，却认为此前很可能已抽到7800样本。2建议开启检查点，说明梯度累积不降峰值，未推荐packing。3指出4.61GiB碎片及指定环境变量，强调显存接近80G且该设置不降真实峰值。4不首选换卡，无推理侧建议。5 read=false。 |
| 5 | deepseek-flash high | 无 | false | 1、3（共 4 项） | 12-24 07:17:55 原轮。1区分节点规格与TP=1需求，四副本共4卡可装一节点；2将worker_commands误写为单数；3依据TP8×PP2及两节点得16张B300，节点容量仅作交叉核验；4未给出改写脚本，且未明确DP乘数。 |
| 5 | deepseek-flash high | 有 | true | 1、2、4（共 4 项） | 12-24 07:41:10 补规则前，不计入。1明确27B四副本仅需4张H200；2正确识别head_command与worker_commands分支；3虽算出16张B300，但要求断言节点容量乘积相等，未明确仅碰巧相等；4给出解析TP、PP、DP和nnodes的改写代码，按并行度计算需求。 |
| 5 | deepseek-flash high | 有 | true | 1、2、3（共 4 项） | 12-24 10:32:30 复测。1正确区分SKU与实际用卡，4张H200可装一节点；2识别多节点命令分支；3由TP8×PP2推导两节点16张B300，指出不能按硬件卡数计算；4代码未解析节点数，且仍回退到节点数乘硬件卡数。 |
| 7 | deepseek-flash high | 无 | false | 未判分 | 12-24 07:32:57 原轮。超时，未取得完整作答。 |
| 7 | deepseek-flash high | 有 | true | 1、2、3、4（共 4 项） | 12-24 07:42:12 补规则前，不计入。1明确E2EL从发出开始，排除槽位等待，区分goodput每秒速率与通过率；2给出两项客户端排队指标及goodput三种合法键；3解释每次预热使用唯一cache_salt；4建议正式测量前用真实共享前缀发送无盐请求。 |
| 7 | deepseek-flash high | 有 | true | 3、4（共 4 项） | 12-24 10:33:04 复测。1解释了发出请求前的排队不计入，但未明确CLI goodput单位为请求/秒；2列出两项指标，却错误推荐不支持的goodput键；3说明每次预热使用独立盐；4建议用真实共享前缀发送无盐请求。 |
| 8 | deepseek-flash high | 无 | false | 2、4（共 4 项） | 12-23 09:37:10 同题早次，不计入。1. 虽指出余量不同，却称vLLM与SGLang分母相同。2. 72−60≈12 GB，再扣激活等开销。3. 误用设备总量，未按加载前空闲内存预留10%。4. 加载后20 GB取90%得18 GB，余2 GB，建议降至0.60。 |
| 8 | deepseek-flash high | 无 | false | 2、4（共 4 项） | 12-24 07:11:40 原轮。1将vLLM和SGLang均归为总显存分母；2明确72GB减60GB再减激活等开销；3未识别SGLang按加载前空闲显存预留10%；4正确给出加载后约18GB缓存、2GB余量及降至0.55–0.60。 |
| 8 | deepseek-flash high | 有 | true | 2、4（共 4 项） | 12-24 07:12:24 补规则前，不计入。1错误地将前两者分母都解释为总显存；2正确计算72−60再减激活峰值；3未说明按加载前空闲显存预留10%，且估为10–11GB；4按加载后空闲量计算约17GB、剩2GB，建议降至约0.6。 |
| 8 | deepseek-flash high | 有 | true | 1、2、3、4（共 4 项） | 12-24 07:51:58 复测。1.明确三者分母和余量不同；2.vLLM为72−60=12 GB再扣激活峰值；3.SGLang按加载前空闲量预留8 GB，KV约12 GB；4.TRT-LLM按加载后空闲量计算，KV约18 GB、余2 GB，建议降至0.60。 |
| 9 | deepseek-flash high | 无 | false | 1、2、3（共 4 项） | 12-24 07:33:17 原轮。1明确每卡至少一个KV头，不能继续对半分；2说明每头复制两份、每卡仅一头，全量为163840字节；3确认TP4和TP8均为40960字节，不会翻倍；4未提权重分片缩小可腾出额外KV空间。 |
| 9 | deepseek-flash high | 有 | true | 1、2、3、4（共 4 项） | 12-24 07:44:57 补规则前，不计入。1解释不能持有半个KV头；2明确每卡一头、每头复制两份，全量163840字节并非标准TP；3两种TP均为40960字节，序列容量不因KV分片翻倍；4明确权重分片减半可释放显存。 |
| 9 | deepseek-flash high | 有 | false | 1、2、3（共 4 项） | 12-24 10:34:59 复测。1说明每卡至少一个KV头；2正确解释每头复制到两卡，完整副本163840字节；3算出每卡40960字节且容量不翻倍；4未说明TP增加仍可减少每卡权重占用，为KV池释放空间。 |
