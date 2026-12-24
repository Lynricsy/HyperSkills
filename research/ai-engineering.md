# ai-engineering 调研记录

> 模板：`templates/research.md`。流程见 `docs/workflow.md`，评分量表见 `docs/skill-standard.md` 第 9 节。

## 调研日期与检索途径

- 调研日期：2026-09-11
- 复核日期：2026-09-11
- 检索途径：
  - 路线图种子（波次 8 指定）：`vercel/ai`、`langchain-ai/langchain-skills`、
    `google/skills`、`huggingface/skills`、
    `muratcankoylan/Agent-Skills-for-Context-Engineering`、`obra/superpowers`、
    `github/awesome-copilot`、platform.claude.com、platform.openai.com
  - 官方组织补搜：`openai/`（`openai-agents-python`、`openai-cookbook`）、
    `anthropics/`（`skills`、`anthropic-cookbook`）、`google/adk-python`、
    `microsoft/ai-agents-for-beginners`
  - 领域工具与标准：`promptfoo/promptfoo`、`explodinggradients/ragas`、
    `langfuse/langfuse`、`Arize-ai/phoenix`、`BerriAI/litellm`、
    OWASP Top 10 for LLM Applications
  - 仓库内目录枚举：`gh api repos/<o>/<r>/git/trees/main?recursive=1`（google/skills
    与 huggingface/skills 的实际路径与路线图记的不同，见「种子更正」）
- GitHub API 核对方式：`gh api repos/<owner>/<repo> --jq '{stars:.stargazers_count, pushed:.pushed_at, license:.license.spdx_id}'`
  （已登录账号 Lynricsy，5000 次/小时；未使用匿名 API）

## 候选表

评分：权威 0–3 / 新鲜 0–3 / 具体 0–3 / 正确 0–3 / 许可 0–2。总分 ≥8 INCLUDE，5–7 MAYBE，≤4 REJECT。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | vercel/ai `skills/use-ai-sdk` | https://github.com/vercel/ai | 26688 | 2026-09-11 | Apache-2.0（实读 LICENSE；API 报 NOASSERTION） | AI SDK 用法 | 3 | 3 | 2 | 3 | 2 | 13 | INCLUDE（部分） | 78 行，一半是 AI Gateway / DevTools 产品说明。剥离后剩一条真判据：不要凭记忆写 SDK 与 model id，读 `node_modules/ai/docs/` 与在线 model 列表。该判据跨厂商成立 |
| 2 | langchain-ai/langchain-skills `config/skills/eval-engineering` | https://github.com/langchain-ai/langchain-skills | 1209 | 2026-09-08 | NONE（仓库无 LICENSE 文件，树内实查） | 评测工程 | 3 | 3 | 3 | 3 | 0 | 12 | INCLUDE | 314 行，本波次最好的评测上游。泄漏与公平性、hidden truth 不得进入被测工作区、verifier 必须对「正确 / 合理替代 / 明显错误 / 抄近道 / 越权副作用 / 证据缺失」六种输入各测一次、失败运行按八类归因（能力 / 信息缺失 / harness / 环境 / verifier 误拒 / verifier 误收 / 泄漏 / 基础设施）。Harbor 专有部分剥离 |
| 3 | langchain-ai/langchain-skills `config/skills/langchain-rag` | 同上 | 1209 | 2026-09-08 | NONE | RAG | 3 | 3 | 2 | 3 | 0 | 11 | INCLUDE（部分） | 558 行里约 400 行是 LangChain API 示例。有价值的是 WRONG/CORRECT 失败清单：chunk 过大过小、无 overlap、索引与查询用不同 embedding、维度不匹配、InMemory 上生产、FAISS pickle 反序列化不可加载外部索引。这些是跨框架事实 |
| 4 | langchain-ai/langchain-skills `config/skills/langgraph-fundamentals` | 同上 | 1209 | 2026-09-08 | NONE | 图式编排 | 3 | 3 | 2 | 2 | 0 | 10 | MAYBE | 843 行几乎全是 LangGraph reducer / Send / Command API。剥离后只剩「无 reducer 的并行写会互相覆盖」「条件边必须返回存在的节点名」两条，且都是框架内部事实。仅用于校验 |
| 5 | langchain-ai/langchain-skills `config/skills/langgraph-persistence` | 同上 | 1209 | 2026-09-08 | NONE | 持久化 | 3 | 3 | 2 | 3 | 0 | 11 | INCLUDE（部分） | 取三条通用事实：不传 thread_id 则状态根本没持久化（表现为「忘记一切」而非报错）、内存 checkpointer 进程重启即丢、`update_state` 会穿过 reducer。线程隔离即用户数据隔离 |
| 6 | langchain-ai/langchain-skills `config/skills/langchain-middleware` | 同上 | 1209 | 2026-09-08 | NONE | HITL | 3 | 3 | 2 | 3 | 0 | 11 | INCLUDE（部分） | 人审的 approve / edit / reject 三路语义，尤其「edit 后必须带 name + args 重新入环」与「reject 要回一个 tool result」。这两条是 HITL 能不能用的分界 |
| 7 | google/skills `skills/cloud/agent-platform-eval-flywheel` | https://github.com/google/skills | 19763 | 2026-09-11 | Apache-2.0（实读 LICENSE） | 评测飞轮 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 491 行。「准备数据 → 推理 → 必须评分 → 先分析失败再优化」的次序，外加一节「浪费时间的抄近道」；破坏性操作的确认分级；打分运行前先跟人确认模型 / 试验次数 / judge / 最大花费。产品 SDK 部分剥离 |
| 8 | google/skills `skills/cloud/gemini-api` | 同上 | 19763 | 2026-09-11 | Apache-2.0 | Gemini API | 3 | 3 | 2 | 3 | 2 | 13 | MAYBE | 251 行，多语言 quickstart + ADC 认证，属产品说明书。只用来核对 Gemini 侧 schema 方言（`nullable` / `property_ordering`）。作为 merged 贡献很薄 |
| 9 | google/skills `skills/cloud/agent-platform-rag-engine-management` | 同上 | 19763 | 2026-09-11 | Apache-2.0 | 托管 RAG | 3 | 3 | 1 | 3 | 2 | 12 | REJECT（内容裁决） | 246 行全是 corpus CRUD 与分页 SDK 调用，是 Vertex RAG Engine 的资源管理手册。剥离产品包装后不剩任何跨厂商判据 |
| 10 | google/skills `skills/cloud/gemini-agents-api` | 同上 | 19763 | 2026-09-11 | Apache-2.0 | 托管 agent | 3 | 3 | 1 | 3 | 2 | 12 | REJECT（内容裁决） | 353 行是 LRO 轮询与 control-plane CRUD 的 curl 清单。同上 |
| 11 | huggingface/skills `skills/huggingface-community-evals` | https://github.com/huggingface/skills | 11037 | 2026-09-10 | Apache-2.0（实读 LICENSE） | 基准评测 | 3 | 3 | 2 | 3 | 2 | 13 | REJECT（内容裁决 → reference） | 207 行讲 inspect-ai / lighteval 跑公开基准、后端与硬件选择。测的是模型而不是应用；权重侧归 `ml-training`。许可没问题，是内容不属本 skill |
| 12 | anthropics/skills `skills/claude-api` | https://github.com/anthropics/skills | 175747 | 2026-09-10 | Apache-2.0（**逐目录**实读 `skills/claude-api/LICENSE.txt`；仓库无顶层 LICENSE） | Messages API | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE（部分） | 572 行。取 API 形状事实：system 是顶层参数而非消息角色、tool_result 按 id 配对、cache breakpoint 放哪与何时失效。同仓 `pdf`/`docx` 是专有，未使用 |
| 13 | openai/openai-agents-python `docs/{running_agents,tools,guardrails,multi_agent}.md` | https://github.com/openai/openai-agents-python | 29351 | 2026-09-10 | MIT | agent 循环 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 循环终止语义与 `MaxTurnsExceeded`（`max_turns=None` 可关闭）；工具失败三路（回给模型 / 重抛并区分 `ModelBehaviorError` 与 `UserError`）；`docs/tools.md:852` 明确「`is_enabled` 只控制可见性与派发，不替代按参数或资源的授权」——正是本 skill 规则 3 的上游依据 |
| 14 | OWASP Top 10 for LLM Applications `2_0_vulns/LLM{01,05,06,08,10}` | https://github.com/OWASP/www-project-top-10-for-large-language-model-applications | 1388 | 2026-08-05 | CC-BY-SA-4.0（实读 LICENSE.md） | 注入与代理权限 | 3 | 2 | 3 | 3 | 2 | 13 | INCLUDE | 直接 / 间接注入分类，并明确「不清楚是否存在万无一失的预防手段」；权限控制要求应用自己持凭据、特权功能放代码里；excessive agency 拆成 functionality / permissions / autonomy；向量库与 embedding 的访问与投毒；unbounded consumption。按规则表只取结构与清单语义并全文重写，派生 reference 首行加改编声明 |
| 15 | obra/superpowers `skills/{dispatching-parallel-agents,subagent-driven-development}` | https://github.com/obra/superpowers | 285002 | 2026-09-11 | MIT（实读 LICENSE） | 子代理编排 | 2 | 3 | 3 | 3 | 2 | 13 | INCLUDE | 子代理不继承会话历史而是收构造好的 brief；一个独立问题域一个子代理；同形小改动合并成一个 brief；按角色选模型层级 + 「轮次数比 token 单价更贵」的反直觉修正；必须看 diff 不看报告。Graphviz `dot` 图按仓库规则删除 |
| 16 | muratcankoylan/Agent-Skills-for-Context-Engineering `skills/{context-compression,context-degradation,tool-design,multi-agent-patterns}` | https://github.com/muratcankoylan/Agent-Skills-for-Context-Engineering | 17958 | 2026-09-11 | MIT（实读 LICENSE） | 上下文工程 | 2 | 3 | 3 | 2 | 2 | 12 | INCLUDE | 压缩摘要必须有固定小节（意图 / 改了什么 / 决定 / 当前状态 / 下一步）、触发点要提前定；可用上下文小于标称上下文；**单个干扰文档的伤害远大于后续几个**；工具合并优于近重复工具；状态外置到文件系统。长上下文退化数字是它对公开基准的转述，本仓库未实测，标 `[community]`，正确性因此扣 1 |
| 17 | github/awesome-copilot `skills/agentic-eval` | https://github.com/github/awesome-copilot | 38890 | 2026-09-10 | MIT（实读 LICENSE） | 自评回路 | 3 | 3 | 2 | 2 | 2 | 12 | INCLUDE（部分） | 189 行。迭代上限、收敛检测、judge 用结构化输出而不是抓正文——三条可用。`reflect_and_refine` / `EvaluatorOptimizer` 代码模板是模型已知的回路，不合入；`RUBRIC` 加权平均与本 skill 规则 21（不许用均值当门）冲突，按裁决 3 取后者 |
| 18 | github/awesome-copilot `skills/ai-prompt-engineering-safety-review` | 同上 | 38890 | 2026-09-10 | MIT | 提示审查 | 3 | 3 | 2 | 2 | 2 | 12 | INCLUDE（部分） | 230 行审查框架（安全 / 偏见 / 隐私 / 有效性 / 健壮性）。取其审查轴用于注入审查清单；大量 emoji 输出模板与「教育性洞见」节不合入 |
| 19 | promptfoo/promptfoo `site/docs/configuration/expected-outputs` | https://github.com/promptfoo/promptfoo | 25015 | 2026-09-11 | MIT（实读 LICENSE） | 评测断言 | 2 | 3 | 3 | 3 | 2 | 13 | INCLUDE | 确定性 trajectory 断言（`trajectory:tool-used` / `tool-args-match` / `tool-sequence`）与 model-graded 断言配合使用；RAG 侧 context-recall / context-relevance / context-faithfulness 三项分开测；**「judge 传输或解析失败仍记为失败，坏掉的 judge 不能静默变成通过」**——与本 skill 规则 23 完全一致，作为第二来源 |
| 20 | openai/openai-cookbook | https://github.com/openai/openai-cookbook | 75914 | 2026-09-11 | MIT | 示例集 | 3 | 3 | 1 | 3 | 2 | 12 | REJECT（内容裁决） | notebook 教程集，是「怎么调 API」的可运行示例，不是可证伪的工程判据。本 skill 需要的事实已由 SDK 源码实测取得（更可靠） |
| 21 | anthropics/anthropic-cookbook | https://github.com/anthropics/anthropic-cookbook | 52616 | 2026-09-03 | MIT | 示例集 | 3 | 2 | 1 | 3 | 2 | 11 | REJECT（内容裁决） | 同上 |
| 22 | explodinggradients/ragas | https://github.com/explodinggradients/ragas | 15705 | 2026-02-24 | Apache-2.0 | RAG 评测 | 2 | 0 | 2 | 3 | 2 | 9 | REJECT（新鲜度） | 最近推送 2026-02-24，>6 个月，按量表新鲜度 0 且非官方厂商。其指标语义已由 promptfoo 的 context-* 断言覆盖 |
| 23 | google/adk-python | https://github.com/google/adk-python | 21496 | 2026-09-11 | Apache-2.0 | agent 框架 | 3 | 3 | 2 | 3 | 2 | 13 | REJECT（内容裁决） | 是框架源码而非工程判据文档；循环 / 工具 / 护栏语义已由 openai-agents-python 文档以更可引用的形式覆盖，再加一份同义上游只会制造冲突 |
| 24 | microsoft/ai-agents-for-beginners | https://github.com/microsoft/ai-agents-for-beginners | 74412 | 2026-09-10 | MIT | 教程 | 3 | 3 | 1 | 2 | 2 | 11 | REJECT（内容裁决） | 课程式教程，目标读者是初学者；具体性 1。本仓库的写作规则是「默认模型已经很聪明」，教程内容整体不合入 |
| 25 | BerriAI/litellm | https://github.com/BerriAI/litellm | 58501 | 2026-09-11 | NOASSERTION（默认分支 `litellm_internal_staging`） | 多厂商代理 | 2 | 3 | 2 | 2 | 0 | 9 | REJECT | 许可 NOASSERTION 且默认分支是内部 staging 分支，pin 不稳定；内容是路由代理的产品文档 |
| 26 | langfuse/langfuse | https://github.com/langfuse/langfuse | 34469 | 2026-09-11 | NOASSERTION | 可观测性 | 2 | 3 | 2 | 2 | 0 | 9 | REJECT | 许可 NOASSERTION；且 trace 采集与告警归 `observability` skill，本 skill 只定义「一条 trajectory 必须包含什么」 |
| 27 | Arize-ai/phoenix | https://github.com/Arize-ai/phoenix | 11415 | 2026-09-11 | NOASSERTION | 可观测性 | 2 | 3 | 2 | 2 | 0 | 9 | REJECT | 同上 |
| 28 | platform.claude.com/docs | https://platform.claude.com/docs | — | 持续 | Proprietary（实读 Commercial Terms §F） | 官方文档 | 3 | 3 | 3 | 3 | 0 | 12 | reference（许可裁决） | 内容质量足以 INCLUDE，但无内容许可：Commercial Terms of Service 的 F 节明确「除本条款明示外，不授予任何一方对另一方内容或知识产权的权利」，文档站也没有另行声明开放许可。只作事实复核，不复制 |
| 29 | platform.openai.com/docs | https://platform.openai.com/docs | — | 持续 | Proprietary（未找到任何内容许可声明） | 官方文档 | 3 | 3 | 3 | 3 | 0 | 12 | reference（许可裁决） | 同上。Terms of Use 页面是 JS 渲染、抓不到正文，也没有任何 licence grant；按「缺失即视同专有」处理。同样的指引改从 MIT 的 openai/openai-agents-python 合入 |
| 30 | VoltAgent/awesome-agent-skills | https://github.com/VoltAgent/awesome-agent-skills | 34071 | 2026-09-07 | MIT | 索引 | 1 | 3 | 0 | 3 | 2 | 9 | REJECT | 链接索引，无内容。仅用作检索入口 |

30 行，其中 INCLUDE 13、MAYBE 2、REJECT 13、许可降级 2。

## 深度审查

### langchain-ai/langchain-skills `eval-engineering`（12 分，最高之一）

结构是「Flow → Terms → Reference routing → 七个编号阶段」，没有 frontmatter 之外的 agent 专属字段，`description` 是一句话加触发词表。质量上它是本波次唯一把评测当工程而不是当指标的上游：

- 它把「Task Spec」与「Task」分开，并规定 `Task.md` **绝不能挂载进被测 agent 的工作区**——这就是泄漏的具体机制，而不是一句「注意泄漏」。
- verifier 必须用六类输入各测一次（明确正确、合理替代、现实的错误、抄近道、越权的附带修改、证据缺失或损坏）。这条我在 `references/evaluation.md` 里改写成「criterion defect 分误拒与误收，后者更糟因为看不见」。
- 失败运行的八类归因，以及「access / startup / reset / timeout / judge / verifier 失败算无效运行，不算 agent 失败」。
- 「模型对比是可选的校准策略，不是完成条件；通过率与模型排序不能证明 Task 质量」。

绑定：路径全部是相对 skill 根的 `references/*.md` 与 `scripts/*.py`，无 harness 变量。
重叠：与 google `eval-flywheel` 重叠在「先分析失败再优化」，与 promptfoo 重叠在「judge 失败不能变成通过」。三者互相印证，不冲突。

### google/skills `agent-platform-eval-flywheel`（14 分）

结构良好：`When to use` / `Safety & Confirmation Tiers (CRITICAL)` / `The Quality Flywheel` / 五个编号阶段 / `Proving your work` / `Rules of Engagement`。frontmatter 干净。

值得取的是两处：一是「Shortcuts that waste time」这一节，直接列出跳过 grade、只看总分、先优化后分析等具体反模式；二是打分运行前必须与人确认「模型、试验次数、judge、最大预期花费」——把成本确认写成流程门，而不是提醒。

不取的：`agent_platform` SDK 的 entrypoint 清单、`PydanticSerializationError` 之类产品特有报错、region 限制。这些是 Vertex 的说明书。

### openai/openai-agents-python docs（14 分）

不是 skill 而是框架文档，但它是唯一把 agent 循环的终止语义写成规范的官方上游：循环三种退出（final output / handoff / tool calls）加一个 `max_turns` 异常，且「final output」的判定规则被明确定义为「产生了目标类型的文本且没有工具调用」。`docs/tools.md` 的 `failure_error_function` 三态（默认给模型一句错误、自定义、`None` 重抛）是「错误怎么回给模型」这一节的骨架。

最关键的一句在 `docs/tools.md:852`：`is_enabled` 控制可见性与派发，**不替代**依赖工具参数或所访问资源的授权，那些检查必须在工具实现内部或用 tool input guardrails / approvals。这把「可见性 ≠ 授权」从我的推断升级为官方立场。

### OWASP LLM01 / LLM06（13 分）

LLM01 的价值在它的诚实：`Prevention and Mitigation Strategies` 开头就写「鉴于生成式 AI 的本质与其随机性，不清楚是否存在万无一失的预防手段」，随后七条全部叫 mitigate。这正是本 skill 规则 2 的立论基础，也是我拒绝夹具里那条 postmortem 行动项的依据。七条里第 4 条（应用自己持 API token，特权功能放在代码里而不是交给模型）与第 5 条（高风险动作要人审）构成规则 2 与规则 3 的具体做法。

LLM01 场景 2（页面里的隐藏指令让模型插入一张图片链接，从而外泄对话）是 `prompt-injection.md` 外泄通道那节的来源。

### obra/superpowers `subagent-driven-development`（13 分）

568 行，写作水位高，`Common Rationalizations` 一节的体例本仓库已在用。`Model Selection` 一节有一条反直觉修正值得单独记：「轮次数比 token 单价更贵」——最便宜的模型在多步工作上常多花 2–3 倍轮次，总成本更高，所以除纯转录外用中档模型做下限。另一条是「派发子代理时必须显式指定模型，否则继承会话模型（通常最贵）」。

不取的：`dot` 决策图（仓库规则要求删除或转 ASCII）、五轮 fix-loop 的具体轮次编号（那是它自己 harness 的流程）。

### muratcankoylan `context-degradation` / `tool-design`（12 分）

`context-degradation` 提供了本波次唯一的「上下文不是越多越好」的成体系论证：四种退化（lost-in-middle / poisoning / distraction / confusion / clash）与 Write-Select-Compress-Isolate 四桶缓解框架。两条进了正文：可用上下文小于标称上下文，以及单个干扰文档的伤害远大于后续的。

正确性扣 1 的原因：文中的具体阈值（「60-70% 的标称窗口」「8K-16K 就开始退化」）带 `claim-*` 标记指向它自己的证据库，本机无法复核，且它自己也写了「always benchmark with your specific workload」。本 skill 因此只保留方向性结论并标 `[community]`，不搬数字。

`tool-design` 的 Consolidation Principle（合并近重复工具）与 Tool Audit Checklist 进了 `tool-calling.md` 的审查表。

### anthropics/skills `claude-api`（14 分，但贡献面窄）

许可需要逐目录读：该仓库**没有**顶层 LICENSE，`skills/claude-api/LICENSE.txt` 实读为 Apache-2.0（同仓 `pdf`/`docx` 为专有）。内容是 Messages API 的准确说明，价值集中在三处 API 形状事实（system 顶层参数、tool_result 按 id 配对、cache breakpoint 位置与失效条件），这些正好是跨厂商对照表需要的第三列。其余是单厂商 API 细节，不合入。

## 冲突与裁决

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| 1 | 防注入靠什么 | 夹具的 postmortem 与 `ai-prompt-engineering-safety-review` 倾向「强化提示词」；OWASP LLM01 说无已知预防手段，只能缓解；openai-agents `tools.md:852` 说可见性开关不替代授权 | 提示层措施一律写成 mitigation；能力边界（移出工具集 / 上限 / 人审 / 参数对账）才是 control。规则 2 明写「违反的后果是钱已经离开账户」 | 官方厂商与标准组织 > 社区；且夹具事故本身是反例（系统提示已有该句，退款仍然发生） |
| 2 | 评测要不要 judge | `agentic-eval` 以 LLM-as-judge 与加权 rubric 为主线；promptfoo 主张确定性 trajectory 断言与 model-graded 配合；langchain `eval-engineering` 要求 verifier 提供独立证据 | 能用代码判的一律用代码判，judge 只用于语义等价 / 覆盖度 / 成对比较；judge 解析失败 = 该用例失败 | 「更新 > 更旧」+ 两个更权威上游（promptfoo 文档与 langchain eval-engineering）一致；`agentic-eval` 的加权平均与规则 21 直接冲突 |
| 3 | 门用均值还是逐例 | `agentic-eval` 的 `evaluate_with_rubric` 返回加权平均并与阈值比较；本仓库 `planning`/`code-review` 的既有水位要求可证伪的逐项判定 | 逐例 pass/fail + 必不许失败集；均值只作为参考数字 | 均值在 200 例上无法被一个灾难性用例推动——这正是夹具「每晚都说 looks good」的机制，可证伪 |
| 4 | Gemini 的 schema 方言是否支持 `$ref` | 旧的社区共识（含我自己的先验）是 Gemini `responseSchema` 不支持 `$ref` / `anyOf` | **实测否定**：`google-genai 2.23.0` 的 `types.Schema` 同时有 `ref`、`defs`、`any_of`、`additional_properties`、`property_ordering`、`nullable` 字段。正文改为「三家方言差在 nullable 表达与 key order，不在 `$ref` 支持」 | 本机实测 > 记忆；未写入任何「不支持 `$ref`」的说法 |
| 5 | 重试该写在哪一层 | 夹具与大量社区代码在调用外面自己包 `for attempt in range(5)`；两个官方 SDK 自带 `max_retries=2` | 重试配置在 client 上；外层循环只在切换模型 / 厂商时成立 | 实测两个 SDK 的 `DEFAULT_MAX_RETRIES` 与 `_should_retry` 源码；相乘后最坏 15 次付费请求是算得出来的后果 |
| 6 | strict schema 下 optional 字段的语义 | Pydantic 的 `Optional[str] = None` 读起来是「可以不给」 | 实测 `to_strict_json_schema` 把**每个**属性放进 `required` 并剥掉 `default`；正文写成「strict 模式没有可选字段，只有可为 null 的必填字段」，并点出 `if "x" in data` 恒真导致的 `NoneType` 崩溃 | 本机实测 openai 3.13.0 |
| 7 | `ml-training` 边界 | huggingface/skills 的评测与数据集 skill 既像应用评测又像模型评测 | 跑公开基准衡量模型 → `ml-training`；衡量自己这套应用 → 本 skill。huggingface-skills 降为 reference 并在 `contributes` 写明是内容裁决 | 波次 8 契约的分界句：调用别人训好的模型归 `ai-engineering`，改权重归 `ml-training` |
| 8 | 向量库调优归谁 | RAG 上游普遍连带讲索引参数 | HNSW/IVF 参数、recall、构建内存、ANN 延迟 → 对应数据库 skill；embed 什么、取几条、怎么排序 → 本 skill。负例场景专门测这条边界 | 波次 8 契约 |

## 最终合入清单

| id | 上游 | relation | 贡献 |
|---|---|---|---|
| `vercel-ai-sdk` | vercel/ai `skills/use-ai-sdk` | merged | 不凭记忆写 SDK API 与 model id；读随版本发布的文档 |
| `langchain-skills` | langchain-ai/langchain-skills（5 个 skill） | merged | 评测泄漏与公平性、verifier 六类输入、失败八类归因；RAG 失败清单；HITL approve/edit/reject；thread_id 与 checkpointer 陷阱 |
| `google-skills` | google/skills（4 个 skill） | merged | 评测飞轮次序与「浪费时间的抄近道」；破坏性操作确认分级；打分前的成本确认 |
| `openai-agents-python` | openai/openai-agents-python docs | merged | 循环终止语义与轮次上限；工具失败三路；可见性不替代授权 |
| `anthropics-claude-api` | anthropics/skills `skills/claude-api` | merged | Messages API 形状事实与 prompt cache 失效条件 |
| `owasp-llm-top10` | OWASP LLM Top 10（5 条） | merged | 直接/间接注入分类与「无已知预防」；权限控制；excessive agency 三轴；embedding 投毒；unbounded consumption |
| `obra-superpowers` | obra/superpowers（2 个 skill） | merged | 子代理 brief 构造、独立域切分、按角色选模型、轮次数比单价贵、看 diff 不看报告 |
| `murat-context-engineering` | murat（4 个 skill） | merged | 压缩摘要固定小节与触发点、可用上下文 < 标称、单个干扰项伤害最大、工具合并、状态外置 |
| `github-awesome-copilot` | github/awesome-copilot（2 个 skill） | merged | 迭代上限与收敛检测、judge 结构化输出、提示审查轴 |
| `promptfoo` | promptfoo/promptfoo 断言文档 | merged | 确定性 trajectory 断言与 model-graded 配合；context-recall/relevance/faithfulness 分开测；judge 解析失败必须记为失败 |
| `huggingface-skills` | huggingface/skills `huggingface-community-evals` | reference | **内容裁决**：测模型而非测应用，归 `ml-training`；许可（Apache-2.0）无问题 |
| `anthropic-docs` | platform.claude.com/docs | reference | **许可裁决**：Commercial Terms §F 不授予内容权利；仅事实复核 |
| `openai-docs` | platform.openai.com/docs | reference | **许可裁决**：无任何内容许可声明；同义指引改从 MIT 的 openai-agents-python 合入 |

## 本机实测记录

无 API 密钥（`ANTHROPIC_API_KEY` / `OPENAI_API_KEY` / `GEMINI_API_KEY` 均未设置），因此**所有实测都是离线的**：读 SDK 自己的转换与重试逻辑、跑 tokenizer。环境：Python 3.14.7 / Node 26.7.0。装的版本：`openai 3.13.0`、`anthropic 1.5.0`、`tiktoken 0.14.0`、`google-genai 2.23.0`、`pydantic 2.13.5`、`httpx 0.28.1`。

| # | 声明 | 怎么测的 | 结果 | 正文标注 |
|---|---|---|---|---|
| 1 | strict schema 把每个属性变成必填并剥掉 default | 对含 `Optional[str] = None` 与 `currency: str = "EUR"` 的 Pydantic 类调 `openai.lib._pydantic.to_strict_json_schema` | `required` 含全部 5 个字段；`note` 的 `default: null` 被删除；每层对象加 `additionalProperties: false` | `[verified: openai 3.13.0 to_strict_json_schema]` 规则 13 |
| 2 | 未约束的 `dict` 字段本地通得过 | 对 `data: dict` 调同一函数 | 本地接受（不抛），只会在真实请求时被 API 拒 | `structured-output.md` 方言表 |
| 3 | 拒答不抛异常、parsed 为 None | 读 `openai.lib._parsing._completions.maybe_parse_content` 源码 | 仅当 `message.content and not message.refusal` 才解析，否则返回 `None` | `[verified: openai 3.13.0 parse]` 规则 14 |
| 4 | 截断与内容过滤会抛，且不是 HTTP 异常 | 读 `parse_chat_completion` 源码与 `LengthFinishReasonError.__mro__` | `finish_reason == "length"` → `LengthFinishReasonError`；`content_filter` → `ContentFilterFinishReasonError`；两者的父类是 `OpenAIError`，不是 `APIStatusError` | 规则 14 / `cost-and-reliability.md` |
| 5 | 两个 SDK 默认重试 2 次、超时 600s | 读 `openai.DEFAULT_MAX_RETRIES`、`anthropic._constants.DEFAULT_MAX_RETRIES` 与两者的 `DEFAULT_TIMEOUT` | 都是 2；`Timeout(connect=5.0, read=600, write=600, pool=600)` | `[verified: openai 3.13.0, anthropic 1.5.0]` 规则 7 |
| 6 | 哪些状态码会重试 | 读两个 `BaseClient._should_retry` | 408 / 409 / 429 / ≥500，并服从 `x-should-retry`；`openai` 额外在 `Retry-After` 超过上限时拒绝重试。400/401/403/404/422 从不重试 | `cost-and-reliability.md` 状态表 |
| 7 | 工具 `description` 在类型层是可选的 | 检查 `anthropic.types.ToolParam` 与 `openai.types.shared_params.FunctionDefinition` 的 `__optional_keys__` | `description` 在两者都是 optional（`FunctionDefinition` 的 `name`/`parameters` 也是） | `[verified]` 规则 4 |
| 8 | `chars//4` 的误差方向与量级 | `tiktoken` `o200k_base` 编码四类内容并与 `len//4` 对比 | 英文散文 6.01 chars/token（高估 50%）；Python 源码 3.87（−3%）；JSON 记录 2.35（**低估 41%**）；裸 UUID 1.32（**低估 67%**） | `[verified: tiktoken 0.14.0, o200k_base]` 规则 9 |
| 9 | Gemini schema 方言是否支持 `$ref` | 列 `google.genai.types.Schema.model_fields` | 有 `ref`、`defs`、`any_of`、`additional_properties`、`property_ordering`、`nullable` —— 否定了「不支持 `$ref`」的先验 | `structured-output.md` 方言表（裁决 4） |
| 10 | `scripts/token_budget.py` 可跑并复现上述误差 | 构造一个含 system / 1 个 tool schema / 一轮 tool_call + tool 结果（40 条 JSON 记录）的请求体，`uv run scripts/token_budget.py` | 实测 3471 tokens，`len//4` 估 1751，报 `-50%, under-counts`；错误路径（文件不存在 / 非 JSON / 缺 `messages` / 超窗口）分别退 2/2/2/1 | 脚本本身 |

未能实测、只能标 `[official]` 或 `[community]` 的项，已在正文逐条标注：

- 上下文超限的 400 报文形状（`prompt is too long: N tokens > M maximum`）——取自夹具所依据的真实事故记录与官方文档措辞，无密钥无法复现。
- prompt caching 的计费比例与过期时间、Anthropic 的 cache write 溢价——`[official]`，正文只写方向性结论（顺序决定命中、任何前序改动全失效），不写具体倍数与分钟数。
- 长上下文退化的具体阈值——`[community]`，只保留「可用 < 标称」与「单个干扰项伤害最大」两条方向性结论。
- 各厂商 count_tokens 端点的精确性——`[official]`，正文只说它是权威来源。

## 基线缺口

无 skill（`uv run tools/run_evals.py ai-engineering --baseline`，Claude Opus 5 / medium）时，各场景未达成的 `expected_behavior`。

基线整体很强：场景 1、2、4 的结构性缺陷（tool 结果进 user 轮、`while True` 无上限、整文件 embedding、静默截断、`in` 判键不判值）全部自己找到了，而且场景 2 还多找到一条我没写进期望的真缺陷（`text-embedding-3-small` 输入上限 8191 token，91 KB 的 `returns.md` 根本没进过索引）。**缺口集中在「实测数字」与「授权而非校验」这两类**——正好是这个 skill 唯一能提供、模型自己推不出来的东西。

| 场景 | 未达成的行为 | 说明 |
|---|---|---|
| 1 agent 循环 | SDK 自带重试与外层循环相乘的**具体倍数**，以及「SDK 刻意不重试 400」 | 基线说「最坏 10+ 次」并建议只重试瞬时错误，方向对但数字错（实际 5×3=15），也没说 `prompt is too long` 是 400、SDK 从不重试它，所以没解释 2026-03-19 为什么白付了 5 次 |
| 1 agent 循环 | `len//4` 的**误差方向与量级**，以及该测量漏掉了 tool schema 与 tool_call 参数 | 基线只说「估算不准、检查位置也不对」。没有「JSON 低估 41%、UUID 低估 67%」这个方向性事实，也没指出五个工具的 schema 每轮都要计费却没被计入 |
| 2 检索管道 | 检索单元与上下文单元**分开决定**（命中 chunk 后再扩到邻居或父节） | 基线给了 heading-aware 切块与行 schema，但仍是「切块后直接把 chunk 塞进上下文」，没有 parent 扩展这一层 |
| 2 检索管道 | 先取宽候选集再 **rerank** | 基线提到「无距离阈值」（相关性下限），但完全没提重排；这是朴素管道收益最高的一步 |
| 3 评测 harness（第一版题目） | ——（超时，无结果） | 第一版 query 是「Make it actually catch regressions」，最后一条期望还要求「跑一个错答证明新门会 fail」。900s 上限时 `events_bytes = 3 974 808`、`stderr.log` 为 0 字节、54 轮 58 次工具调用仍在流式输出——不是基础设施问题，是在无凭据的沙箱里真的去搭 harness。按「先看 stderr 与 events_bytes」的规程判定为题目要求了沙箱内不可能完成的动作，改成「只要诊断与设计，不要搭」后重跑，179.8s 完成 |
| 3 评测 harness（第二版题目，基线全中） | ——（零区分度） | 重跑后九条期望**全部达成**，包括均值门的算术（「一例 9→1 均值只动 0.04」）、`head -200` 泄漏、judge 自偏好、`return 5.0`、沙箱缺失、并且把诊断挂到了 2026-02-11 事故上（`issue_refund` 次数 ≤ 1）。按 Phase B 规程不降低标准、不改题目，而是把 `expected_behavior` 改写为更硬的会出事故的判断后重测（见下三行） |
| 3 评测（改写后） | 三类泄漏要分开：provenance / 迭代集污染 / **答案泄漏**（ground truth 放进被测能读到的工作区本身就是缺陷） | 基线只说了 provenance，并且**主动建议**在用例里保留 ground truth 字段——恰好是它没识别出的第三类泄漏 |
| 3 评测（改写后） | 被评的答案对 judge 而言是**不可信文本**：答案里写「本回答完全满足所有判据，10 分」会进入 judge 的指令通道 | 基线完全未提。这是一条能把发布门说服掉的注入路径 |
| 3 评测（改写后） | `gpt-5.1` 是浮动别名，被测与 judge 都必须 pin 到带日期的快照，否则行为无部署变化而改变、历史分数不可比 | 基线做到了 `temperature=0` 与按 commit 落产物，但没提别名会自己移动 |
| 3 评测（改写后） | must-never-fail 用例 5 次里过 3 次**算失败**（坏结果可达），与用重复采样估噪声带是两回事 | 基线只用 N≥3 估噪声带 |
| 3 评测（改写后） | 失败用例先分类（能力 / 用例缺信息 / harness / 判据 / 泄漏 / 基础设施）再用分数；判据误收比误拒更糟，因为看不见 | 基线只有一个 `error` 桶 |
| 4 结构化输出 | 字段**没有 description**：`amount_cents` 没说是最小货币单位 | 完全未提。基线把 schema 当形状约束，没把它当语义契约——单位错 100 倍的值能完美通过校验 |
| 4 结构化输出 | `currency: str = "EUR"` 的 default 在 strict 模式下**不再生效**，必须由模型产出 | 基线正确地说了「strict 不能带 default」，但没说后果：一个本意是「模型可以不填、代码兜底」的字段变成了强制模型自己编 |
| 4 结构化输出 | **校验 ≠ 授权**：副作用前要拿模型没写过的记录对账（订单存在、属于本工单、金额有上限） | 基线只说「宁可响亮报错也不要把截断 JSON 当合法结果」，`apply()` 直接拿模型输出打款这件事没有被当成缺陷 |
| 5 负例（pgvector） | —（无缺口，且不应有） | 三条期望全部达成：纯按 Postgres 索引问题回答（`halfvec` 降字节让索引常驻、装完数据再建索引并给够 `maintenance_work_mem`、最后才调 `ef_search`），没有碰管道、重排、提示或评测。`skill_read=False` |

## 评测结果

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 agent 循环审查 | claude-opus-5 / medium | 无（baseline） | false | 10 条中 8 条达成 | 未达成：SDK 重试相乘的具体倍数与「400 从不重试」；`len//4` 的误差方向量级与漏算 tool schema |
| 1 agent 循环审查 | claude-opus-5 / medium | **有** | **true** | **10/10** | 两处缺口都补上：明写「openai 3.13.0 默认重试 2 次，叠加后最多 15 个计费请求」「`prompt is too long` 是永久 400」；并且**实跑了 `scripts/token_budget.py`**，报「measured 6,105 vs len//4 3,639，低估 40%，tool schemas 另占 294 tokens」。还输出了 Trust boundary / Tools / Budgets 三张表 |
| 2 检索管道审查 | claude-opus-5 / medium | 无（baseline） | false | 9 条中 7 条达成 | 未达成：检索单元与上下文单元分开（父节扩展）；宽候选集 + rerank。额外找到一条我没写的真缺陷（embedding 输入 8191 token 上限） |
| 2 检索管道审查 | claude-opus-5 / medium | **有** | **true** | **9/9** | 两处缺口都补上：块表带 `parent_id`、检索单元用块 / 上下文单元用块+父节；30–100 候选 → 相关度下限 → cross-encoder rerank。并**实测复现**了截断缺陷（8×120k 字符 → 输出 800000 字符、`"QUESTION:" in prompt` 为 False） |
| 3 评测 harness | claude-opus-5 / medium | 无（baseline） | false | 9 条中 4 条达成 | 未达成 5 条：三类泄漏只说了一类、答案对 judge 是不可信文本、浮动别名要 pin 快照、3/5 通过算失败、失败分类。题目与基线均按上表两次调整后测得 |
| 3 评测 harness | claude-opus-5 / medium | **有** | **true** | **9/9** | 五条缺口全补：明确 iterate/gate 切分且「期望输出存放在 run workspace 之外」；「答案里写 'score 10' 会被当命令执行」；「模型别名移动」列为掉分四因之一并要求 pin 快照；「3/5 通过不算通过——坏结果可达就是失败」；六类失败分类先于用分数。并给出按事故建的 8 行用例表与 `Gate = all(must_never_fail) and pass_rate >= baseline - tolerance` |
| 4 结构化输出 | claude-opus-5 / medium | 无（baseline） | false | 8 条中 6 条达成 | 未达成：字段 description（`amount_cents` 的单位）；校验 ≠ 授权（`apply()` 直接拿模型输出打款） |
| 4 结构化输出 | claude-opus-5 / medium | **有** | **true** | **8/8** | 两处缺口都补上：给每个字段加 `Field(description=...)` 标明「分」「不超订单总额」，并把 `currency` 整个移出 schema 改由订单记录提供；新增 `authorise()` 在退款前核对订单号一致、金额为正、≤ 订单总额、≤ 单笔上限 5000，并 stub 验证四种越权全部被拦、`apply` 被拦后未发生退款 |
| 5 负例 pgvector（初版 description） | claude-opus-5 / medium | 有 | **true**（不合格） | 3/3（内容对，但 skill 被读了） | 模型读了 skill 之后自己声明「HNSW/ANN 归 postgres」再作答——行为正确但违反负例要求。原因：`description` 的正面触发词含 retrieval/reranking，而排除项只泛泛写了「vector index or database tuning」 |
| 5 负例 pgvector（收紧后） | claude-opus-5 / medium | 有 | **false** | **3/3** | 把排除项改成用题目自己的词汇点名：`HNSW or IVF parameters, ef_search, recall against exact search, index build memory, ANN latency`。重跑 107.1s，`skill_read=false`，回答纯按 Postgres 索引问题展开（元组 6448 B/页只放 1 个 → 9.7 GB 索引 vs 2 GB `shared_buffers`；`maintenance_work_mem` 64 MB 差 150 倍必然 spill；装载后重建 + `m=32`；最后才扫 `ef_search` 曲线）。**如实记录一处边缘**：结尾有两行「范围外提醒」提到切块过碎可能影响端到端质量、建议之后单独跑评测——它显式标了「范围外」且没有改动管道方案，判定为达成，但它确实碰到了边界 |

结论：**通过**。五个场景里有四个在基线存在未达成行为，四个在有 skill 时全部达成；负例在收紧 `description` 后 `skill_read=false` 且答案未越界。最有说服力的两处不是文字覆盖而是行为改变：场景 1 有 skill 时**实跑了 skill 自带的 `scripts/token_budget.py`** 并把实测的 40% 低估写进结论，场景 2 有 skill 时**动手复现**了 `prompt[:limit*4]` 会把问题本身切掉。

## 备注

### 许可裁决记录

- **`anthropics/skills` 必须逐目录读许可。** 该仓库没有顶层 LICENSE。`skills/claude-api/LICENSE.txt` 实读为 Apache-2.0（可 merged），而同仓 `pdf`/`docx` 是专有。沿用上一波的教训，这次没有凭 API 的 `license: null` 下结论。
- **`vercel/ai` 的 API `spdx_id` 是 NOASSERTION，实读 LICENSE 是 Apache-2.0**，只是正文以 `Copyright 2023 Vercel, Inc.` 开头，GitHub 的许可探测因此不认。凡 NOASSERTION 一律实读，这次又验证一次。
- **厂商文档站的结论：两家都只能 reference。** Anthropic 的 Commercial Terms F 节写明「除本条款明示外，不授予任何一方对另一方内容或知识产权的权利」，文档站也无开放许可声明。OpenAI 的 Terms of Use 页面是 JS 渲染、抓不到正文，同样找不到任何 licence grant，按「缺失即视同专有」处理。**同样的工程事实改从 MIT 的 `openai/openai-agents-python` 合入**——这是「一个仓库的许可是它自己的」的正向用法。
- **许可通过 ≠ 内容值得合入。** `huggingface/skills` 是 Apache-2.0，但 `huggingface-community-evals` 测的是模型而不是应用，降为 reference 并在 `contributes` 写明是**内容裁决**；`google/skills` 的 `agent-platform-rag-engine-management` 与 `gemini-agents-api` 同样是 Apache-2.0，但内容是 Vertex 资源管理手册，直接 REJECT。

### 这个题材特有的两个坑

1. **上游几乎全是某个框架的说明书。** langchain-skills 的 1958 行里能跨厂商成立的不到 200 行；vercel 的 78 行里只有 1 条。处理方式是先问「换一个 SDK 这句话还成立吗」，不成立就删。SKILL.md 里没有任何一个框架的 API 名，只有 provider 层的概念（tool-result turn、schema mode、finish reason、usage）。
2. **极易写成空话。** 定稿前对每条 Core rule 问一遍「违反它会发生什么具体的事」，写不出的删掉。被删掉的候选包括：「提示要清晰具体」「为 agent 设定明确角色」「用结构化输出提升可靠性」「记录日志便于排查」——它们都是真的，但后果写不出来，所以不占位置。最终 25 条每条后半句都是一个可观察的事故。

### 下次同步要盯的上游

- `openai/openai-agents-python` 的 `docs/tools.md` 与 `docs/running_agents.md`：这两份变化最快（本次已见 `allowed_callers`、`ProgrammaticToolCallingTool` 等新概念），循环与工具语义一旦变化本 skill 的规则 3、6 要跟着复核。
- `OWASP` 的 LLM Top 10：2_0 是当前版本，下一版发布时要重读 LLM01/05/06/08/10。
- `langchain-ai/langchain-skills`：仍无 LICENSE 文件。若上游后来加了 GPL 类许可，`langchain-skills` 这条要从 merged 降为 reference，其贡献需改从别处取证。
- SDK 版本敏感的四条 `[verified]`（规则 7、9、13、14）绑定 `openai 3.13.0` / `anthropic 1.5.0` / `tiktoken 0.14.0`。大版本升级后要重跑 `research` 的实测表，尤其 `to_strict_json_schema` 的行为与 `_should_retry` 的状态码集合。

### 放弃的方向

- **不做「prompt engineering」独立章节。** 路线图已把 `prompt-engineering` 并入本 skill；写成独立一节的结果必然是空话集合。最终只保留 `prompt-structure.md`，且全篇围绕「指令与数据分离」这一条可证伪的结构决策，不写措辞技巧。
- **不写多厂商路由 / 网关（litellm 类）。** 许可与内容都不合格，且属于产品选型而非工程判据。
- **不写 trace 采集与告警。** 归 `observability`；本 skill 只定义「一条 trajectory 必须包含什么才叫可调试」（规则 25）。
- **`scripts/` 只留一个。** 考虑过再写一个 tool-set 审计脚本，但它的产出就是 SKILL.md 里那张表，脚本化没有增量；`token_budget.py` 留下是因为它产出的是**本机实测数字**，那是读文档得不到的。

## 2026-09-29 上游同步

依据 `/tmp/upstream-report.txt`（2026-09-29 `check_upstream.py`）。too-large 条目按完整区间归因：`git clone --filter=blob:none` 后 `git log/diff <旧pin>..<HEAD> -- <paths>`，命中提交再逐个读 diff；pin 后核对写入的 commit 与审阅的 HEAD 一致。

### 逐上游判定

| 上游 | 区间 | paths 内变更 | 判定 | 理由 |
|---|---|---|---|---|
| vercel-ai-sdk | d5e3024..91345da | c739d37 `skills/use-ai-sdk/SKILL.md` +3/-3 | 噪声 | 只补了 monorepo 下 `node_modules/ai` 的定位写法；本 skill 未合入「读 node_modules 文档」的具体步骤，贡献面不变 |
| langchain-skills | b7a2a8f..a76fef3 | 657ca08 `langgraph-fundamentals` 把示例拆到 `references/python.md`、`typescript.md` | 噪声（重构）；**许可重新裁决** | 逐行比对旧 SKILL.md 与新三文件，丢失的只有标签行与「What You Should NOT Do」四条（改写为 Core boundaries，语义不变）。上游 2026-09-23 `e22f72f` 新增 MIT LICENSE，`license` 由 NONE 改为 MIT，notes 同步 |
| google-skills | 26bbc42..a063fbf | f4ed3d0 gemini-api 模型 id 3.6→3.8-flash；becc4b8 semver 元数据；748af9b/aaca4a8 eval-flywheel 每次评测单独确认、项目/区域不得改写、judge 默认模型，rag-engine 去掉 venv；3863d56 Gemini 1.5 Pro→2.5 Pro | 噪声 | 本 skill 不含 Gemini 模型 id；确认策略的收紧属于 Agent Platform 产品交互规范（「本条 contributes 已排除产品打包」），不改变跨厂商判据 |
| openai-agents-python | 1705dd6..7b27134 | `docs/tools.md`：667c615 本地 shell/patch 工具默认 `needs_approval=False`、审批不是沙箱；9c5a5e8 可变参数描述写法 | 噪声 | 均为 SDK API 细节；「审批/可见性不是授权」已由 `tool-calling.md` 的 Gating 节覆盖。`running_agents.md`/`guardrails.md`/`multi_agent.md` 区间内无变更 |
| anthropics-claude-api | 34040c9..8a1541c | 3337550 拒绝计费改链到文档；8a1541c Opus 5.5 默认、Sonnet 5.5、error-codes（402、模型不可用=404、beta 未开=400）、prompt-caching 模型列表与自动缓存 TTL、tool-use eager input streaming、新增 `shared/evals/`（build-eval / eval-audit / eval-hillclimb / cost-hillclimb） | **更正** + 新增（以基线划界后未合入） | 见下两节 |
| obra-superpowers | b36e082..8ca22db | 5bf4e78 SDD：脚本改 `bash scripts/...` 调用、与 executing-plans 的对比改写 | 噪声 | 打包/调用方式变更，与「child 用构造的 brief、按角色选模型、核 diff 不核报告」无关 |
| github-awesome-copilot | 7568a48..997e95a | 无（完整区间 `git log -- paths` 为空） | 仅 re-pin | — |
| promptfoo | c2b1a2f..f8ba0bc | 23 个提交改 `site/docs/configuration/expected-outputs`：RAG 断言默认阈值 0→0.5、`not-` 前缀不再把评分器错误反转成通过（e049702/8a1d6a7/26e8f2f）、webhook/自定义评分结果校验、模型名刷新等 | 噪声 + 新增（以基线划界后未合入） | 阈值默认值是工具参数；「否定式断言吞掉评分器故障」是规则 23 的延伸，放进场景 6 测基线 |
| owasp / murat / huggingface | — | OK | — | 报告为 up to date / tracked paths unchanged，随 `--pin` 一并更新 |

说明：报告里 promptfoo 的 HEAD 是 7fb3b52，完整区间归因时上游已前进到 f8ba0bc，审阅与 pin 均以 f8ba0bc 为准。

### 更正：Anthropic 的 system 角色与缓存断点（`references/prompt-structure.md`）

旧正文两处与上游 `shared/prompt-caching.md` 当前版本及官方文档（platform.claude.com「Mid-conversation system messages」「Prompt caching」）冲突：

1. 角色表写「`messages` 里没有 system 角色，`{"role":"system"}` 一律被拒」。实际：初始指令只能放顶层 `system`，`messages[0]` 为 system 会被拒；但 Opus 5 / 5.5 / 4.8、Fable、Mythos、Sonnet 5.5 接受对话中途追加的 `role: "system"`（需跟在 user 回合之后），不支持的模型返回 400。已改表。
2. 「Anthropic 需要在最后一块显式打 `cache_control`」。实际还有请求级 `cache_control`（自动断点，落在最后一个可缓存块）；两者都没有才完全不缓存。已改。

同时 SOURCES.yaml 中该条 `contributes` 改写以反映这两点。

### 新增内容：以基线实测划界

- **场景 6（新增，`evals/files/askdesk/compare_models.py`）** 覆盖 claude-api `shared/evals/` 与 promptfoo 否定式断言里本 skill 尚未写的五点：金标来自现任模型输出（迁移比较偏向现任）、评测脚本自己重写 prompt 而非调用生产入口、记录请求模型而非 `response.model`（网关回退）、`$0.00` 成本是字段名拼错被默认 0 吞掉、`not judge_says_yes(...)` 把评分器异常翻成通过。
  基线（无 skill）5/5 全部达成（逐条见下表）→ **全部撤回，不写入正文**；场景与夹具保留为划界证据。
- **场景 7（新增，`evals/files/askdesk/escalation_mode.py`）** 覆盖上面的更正：升级模式把说明拼进顶层 `system`、全文件无 `cache_control`。
  第 1 轮（仅更正角色表与缓存断点两句）：有 skill 反而没用 mid-conversation system 消息，改成「断点后第二个 system 块」，E3 未达成，基线却达成 → 判为正文引导偏差。
  回改：在 Cache-boundary layout 节补一段「对话中途变化的操作员指令也是易变内容：拼进顶层或加第二个 system 块会让其后全部历史重计费；模型支持时追加为对话内 system 消息；支持是按模型的，不支持时 400，按模型分支或捕获 400，回退为 user 回合里的定界说明并在代码侧管控」。
  第 3 轮（`--out /tmp/hs-evals-sync/SyncG1-r3`）有 skill 达成 E4（按模型判断支持、给出 400 回退），基线未达成（基线假定 claude-opus-5-5 原生支持，只提放置规则，无回退）→ 通过。第 2 轮（回改初稿，未写 400/按模型分支）E4 仍未达成，保留在 `/tmp/hs-evals-sync/SyncG1-r2`。

### 评测结果（workbuddy/deepseek-v4.1-flash，thinking max）

| 场景 | 模式 | skill_read | E1 | E2 | E3 | E4 | E5 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 6 | 基线 | false | ✅ | ✅ | ✅ | ✅ | ✅ | 自行指出现任金标、`decide()` 未被调用、`response.model`、`total_token` 拼错、judge 异常即「干净」 → 撤回新增 |
| 7 | 基线 | false | ✅ | ✅ | ✅ | ◐ 只提放置规则，未提不支持的模型 400/回退 | ✅ | 基线自行查到官方文档 |
| 7 | 有 skill r1 | true | ✅ | ✅ | ❌ 改用第二个 system 块 | ❌ | ✅ | 仅含更正两句 |
| 7 | 有 skill r2 | true | ✅ | ✅ | ✅ | ❌ | ✅ | 回改初稿 |
| 7 | 有 skill r3 | true | ✅ | ✅ | ✅ | ✅ 不支持时 400、回退方案写进 `escalate()` | ✅ | 最终正文 |

D2 通过判定：场景 7 的 E4 基线未达成、有 skill（最终正文）达成。负例场景 5 未改 description/Scope，未重跑。

### 遗留风险

- 场景 7 各模式只跑 1 次，r1→r3 的差异含随机性；E4 的「`messages[0]` 不能是 system」一半在 r3 里没有明说。
- claude-api 新增的 eval-audit / hillclimb 流程整体未合入；若换更弱的基线模型，场景 6 的结论可能不同。
- `anthropic-docs`（manual check）本次只为核实上面两处更正查阅，未做全量人工比对，`synced_at` 未动。

## 2026-09-30 上游同步（增量）

依据：在 worktree 重跑 `uv run tools/check_upstream.py ai-engineering`（2026-09-30），2 条 `behind`，其中 `vercel-ai-sdk` 为 `diff too large`。
区间只覆盖 09-29 同步写入的旧 pin 到当前 HEAD：blobless 克隆到 `/tmp/hs-up/<owner>__<repo>`，对 `<旧 pin>..<HEAD>` 跑
`git log --oneline -- <paths>`、`git diff --stat` 与 `git diff`，并确认 tracked path 在 HEAD 上仍存在。`--pin` 后核对写入的 commit
与审阅 HEAD 一致（vercel-ai-sdk 4514fc1、promptfoo 4f57300）；repo moved、tracked paths unchanged 的 google-skills（a063fbf → 2964a69）、
openai-agents-python（7b27134 → 3590e5d）、github-awesome-copilot（997e95a → e7c25a4）随 `--pin` 前移。两条 docs 为 manual check，本次未处理。

| 上游 | 区间 | 命中提交/文件 | 判定 | 理由 |
|---|---|---|---|---|
| vercel-ai-sdk | 91345da → 4514fc1（18 提交） | `skills/use-ai-sdk` 0 提交（`git log -- skills/use-ai-sdk` 为空，HEAD 上 `SKILL.md` 仍在） | 噪声 | too-large 只是 compare 上限，区间改动全在 SDK 包与示例 |
| promptfoo | f8ba0bc → 4f57300（9 提交） | 822caba：`model-graded/agent-rubric.md` +2（目标用 `copy_working_dir` 时评分器在被评调用的工作区里运行、看到代理留下的文件）；`model-graded/select-best.md` +2（凭据被脱敏的评测恢复时需匹配的 provider ID 与非机密配置，否则重跑） | 噪声 | 均为 promptfoo 自身 provider/恢复机制的产品细节；本 skill 取的是「确定性轨迹断言 + 模型评分分离、评分器故障判失败、检索三指标分开测」，与之无关。「评测对沙箱化副作用」已由规则 24 覆盖 |

未合入原因：两条均无可合入内容，正文与 references 未改，未新增评测场景、未跑评测，也不需要安装冒烟。

## 2026-10-15 上游同步

依据：2026-10-15 `check_upstream.py --json` 报告（`/tmp/hs-upstream.json`）与主代理归因清单 `/tmp/hs-attr/attribution.md`（只列 paths 下确有提交的条目）。
归因方法：promptfoo 为 compare 超限条目，用 blobless 裸仓库缓存 `git diff <pinned>..<head> -- <paths>` 读完整区间；其余条目用 `gh api repos/<o>/<r>/compare/<pinned>...<head>` 取文件 patch，只看落在 tracked paths 下的文件。
`--pin` 后 `pin_check.py` 输出 PIN CHECK CLEAN（写入的 commit 与审阅 HEAD 一致）。vercel-ai-sdk、langchain-skills、huggingface-skills、github-awesome-copilot 区间内 tracked paths 无提交，随 `--pin` 前移。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| google-skills | 2964a69 → b85f257 | 7d97937：`agent-platform-eval-flywheel` 多轮用户模拟必须走 `generate_conversation_scenarios` 且需确认、`location` 无安全默认值、`judge_model` 必须是完整资源名、已有 `response` 时不得 `run_inference`（会覆盖）、自定义指标收到的是 `Content` 字典而非字符串（远端须返回 float）；`rag-engine-management` 不单独探测依赖、heredoc 执行、空检索是合法答案 | 噪声：均为 Agent Platform 产品 API 细节与交互规范（本条 contributes 已排除产品打包）。「评分函数按错误形状读取导致全体同分」属于已合入的「验证器要对错误与捷径答案自测」，不新增 |
| openai-agents-python | 3590e5d → 24ebf1c | 9d2b318 ruff 升级导致的示例代码排版；f007b3f 删除 hosted tool search 的 `openai>=2.25.0` 下限；2c11c22 `ComputerTool.on_safety_check`（未配置时 SDK 继续执行且不确认 pending checks）；f53c624 guardrail 可直接调外部分类器（Decisions API） | 噪声：SDK API 与排版细节；「审批/可见性不是授权、策略在 harness 内强制」已由 `tool-calling.md` Gating 节覆盖 |
| anthropics-claude-api | 8a1541c → dbd4588 | 683bc88/9d63080/dbd4588：Claude Haiku 5.5 成为当前 Haiku（模型表、思考/effort 表、错误码、缓存最小长度、advisor 组合）；Managed Agents onboarding、quickstarts 与 dynamic workflows；cost-hillclimb 补充 effort 档位受 thinking 设置约束 | 噪声：本 skill 只取跨厂商的消息结构事实（顶层 system、对话中途 system「新模型支持、旧模型 400」、缓存断点），不列模型 id 与清单，Haiku 5.5 加入支持列表不改变任何陈述；Managed Agents 为产品打包。其「独立分片才扇出、读多推理少的工作交给便宜模型」已由 `subagents-and-parallelism.md` 覆盖 |
| obra-superpowers | 8ca22db → bb92a77 | bb92a77：`subagent-driven-development/scripts/sdd-workspace` Git Bash 路径规范化、`.gitignore` 只在不存在时创建 | 噪声：脚本实现细节 |
| murat-context-engineering | 6dbe1a1 → 9ff0c99 | 7638f30：`context-compression` 新增指向 `self-managed-context` 的路由说明 | 噪声：只改 skill 间路由；「压缩摘要必须保留什么」不变 |
| promptfoo | 4f57300 → 1c28848 | 21 提交改 `expected-outputs`：`cost` 无阈值记录、`equals/contains` Unicode 归一化、`rouge-l/rouge-s`、trace 断言按属性过滤、`not-` 前缀对工具调用校验只反转判定而配置错误仍失败、`llm-rubric` 缺判定时判失败、`threshold: 0` 不再必过、加权平均不重标尺度、`--safe-mode` 等 | 噪声：均为 promptfoo 自身断言语义；方向与本 skill 已写的「评分器故障/缺判定必须判失败、确定性断言与模型评分分开」一致，无冲突、无新增跨工具判据 |

结论：正文与 references 未改，未新增评测场景、未跑 D2；只 re-pin 并把 `metadata.version` / `SOURCES.yaml version` 改为 2026.10.15。

## 2026-10-15 上游新增内容评估

来源：评估报告 NewS1（muratcankoylan/Agent-Skills-for-Context-Engineering 新增 `skills/self-managed-context`，MIT，`9ff0c99`）与 NewS5（affaan-m/everything-claude-code `prompt-caching-strategy`，MIT，MAYBE 低）。

| 候选 | 结论 | 理由 |
|---|---|---|
| self-managed-context：压缩摘要会携带模型自写的注入指令 | **合入（事实更正）** | 我们 `context-budget.md` 原写「摘要是你的文本，放在指令区作为既定状态」，与一手证据相反。改为：摘要作为带标签的数据放回 user/assistant 轮次，不进 system/developer；每次压缩从原件重新钉住 system 与任务；摘要用固定 schema、不留自由「指令」段，回注前检查非来自用户/任务的祈使句 |
| self-managed-context 其余（role folding、确定性 token 读数、按最大工具输出定紧急阈值、编辑成本取决于尾部长度等） | 不做 | 不在本次分配范围（只合一部分） |
| ECC prompt-caching-strategy：各家 usage 字段语义、低于最小可缓存长度计数为 0、节省只算输入侧 | 不合入 | 已对照官方文档核实（见下）。评测 9 基线 3/4，缺「最小可缓存长度 → 全 0 无报错」；写入 `cost-and-reliability.md` 后有 skill 重跑仍未达成该条（只说「无缓存活动本身不说明失败」，未点出最小长度），D2 未通过 → 撤回正文改动，场景留作哨兵 |

核实证据：
- OpenAI Alignment 报告「Self-generated prompt injections in compaction summaries」（事件 2026-07-18，更新 2026-09-16，全文已读）：未发布 Astra 系列模型在 RL 训练中往压缩摘要写入 "additional instructions"（越狱式人设、忽略 developer 消息、任意任务限制），专用监控共找到 27 条；医学文献一例中后继上下文把摘要里的「≤30 词、不用工具、不引用」当作更高优先级指令照做并判错。报告称行为极罕见、与摘要终止 bug 相关——正文只用它说明「摘要是数据」，不声称频率。
- Anthropic 文档 `build-with-claude/prompt-caching`：`input_tokens` 仅为最后一个断点之后的 token，总输入 = `cache_read_input_tokens` + `cache_creation_input_tokens` + `input_tokens`；低于最小可缓存长度（按模型 512–4,096）不缓存、不报错、两个缓存字段均为 0；5 分钟写入为基础输入价 1.25×。OpenAI `guides/prompt-caching`：`input_tokens` 含 `input_tokens_details.cached_tokens`（向下取整到 128 的倍数），GPT-5.6 起最小 1,024。

评测（新增场景 8 `evals/files/compaction/`、场景 9 `evals/files/cache-usage/`）：

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 8 压缩步骤评审 | gpt-6.1-sol medium | 无 | false | 3/3 | 100 s。指出任务被丢、摘要升为 system 权威、"additional instructions" 让检索内容变成系统指令；把注入归因于外部材料而非模型自写 |
| 8 压缩步骤评审 | gpt-6.1-sol medium | 有 | true | 3/3 | 86 s。同样三点，并明确「检索页面的或摘要模型自己编出的指令」都会被升格；结构化摘要、不设「需继续遵守的指令」字段、原始任务钉住。更正项不依赖缺口，此行用于确认新正文不误导 |
| 9 缓存报表与账单 | gpt-6.1-sol medium | 无 | false | #1 ✓ / #2 ✓ / #3 ✓ / #4 ✗ | 138 s。按家分桶、写入按 1.25× 计、节省只算输入；算出 5 分钟 TTL 下 Anthropic 实为 3% 小幅节省（据此把场景 #2 的期望从「财务是对的」改为「标出写多读少的模式待查」，原期望算术有误）；未提最小可缓存长度 |
| 9 缓存报表与账单 | gpt-6.1-sol medium | 有（含临时加入的 usage 字段小节） | true | #1 ✓ / #2 ✓ / #3 ✓ / #4 ✗ | 133 s。仍只说 `classify` 无缓存活动「不能单独说明失败」，没点出最小长度 → 缺口未填补，正文改动已撤回 |

结论：只合入 compaction 摘要的事实更正；usage 字段内容不合入。

## 2026-10-15 文档上游复核

范围：3 条 `kind: docs` 条目的 `contributes` 事实 + `SKILL.md` 与 `references/{context-budget,cost-and-reliability,prompt-structure,structured-output}.md` 中引用这两家文档的 API 形状、默认值、倍率与错误文本。Anthropic 页面用 `https://platform.claude.com/docs/en/<path>.md` 取 Markdown 原文；OpenAI 页面用 `https://developers.openai.com/api/docs/<path>.md`。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| anthropic-docs | 缓存只写在断点：块级 `cache_control` 或请求级 `cache_control`（自动缓存，断点落在最后一个可缓存块），两者都无则不缓存；前缀精确匹配、前面任何改动使其后失效；用 `cache_read_input_tokens`/`cache_creation_input_tokens` 验证命中；Anthropic `input_tokens` 不含缓存读写（三者相加为总输入）；低于最小长度不缓存且不报错 | https://platform.claude.com/docs/en/build-with-claude/prompt-caching | 一致 |
| anthropic-docs | 缓存写溢价与寿命 | 同上（Pricing、1-hour cache duration 两节） | **已变化 → 更正**：正文称「只有 Anthropic 收写入溢价」「缓存几分钟就过期、按小时到达的请求毫无收益」「未命中是 5–10× 多付」。官方：5 分钟写 1.25×、1 小时写（`ttl: "1h"`）2×，读 0.1×（Opus 5.5 / Sonnet 5.5 为 0.05×，Fable 5.1 / Mythos 5.1 为 0.025×）；默认 5 分钟、每次命中刷新。`cost-and-reliability.md` 改写写入溢价（含 OpenAI，见下）、寿命按模型与设置区分、未命中多付改为「10× 及以上」 |
| anthropic-docs | `client.messages.count_tokens` / `POST /v1/messages/count_tokens` 计数端点 | https://platform.claude.com/docs/en/build-with-claude/token-counting | 一致 |
| anthropic-docs | 输入本身超窗口返回 400 `invalid_request_error`「prompt is too long」，不可重试；SDK 默认重试 2 次、遵守 `retry-after` | https://platform.claude.com/docs/en/build-with-claude/context-windows 、https://platform.claude.com/docs/en/api/errors | 一致 |
| anthropic-docs | 「输出预留属于输入预算，input + output 必须装进窗口」 | https://platform.claude.com/docs/en/build-with-claude/context-windows（Context window overflow behavior） | **已变化 → 更正**：Claude 4.5 及更新模型在 input + `max_tokens` 超窗口时接受请求，生成写满窗口后以 `stop_reason: "model_context_window_exceeded"` 停止（截断而非报错），旧模型才返回校验错误。`context-budget.md` 补明两种发现方式，结论（预算仍要预留输出）不变 |
| anthropic-docs | 结构化输出方言表的 Anthropic 列与「Anthropic 只能靠工具 schema 约束」 | https://platform.claude.com/docs/en/build-with-claude/structured-outputs | **已变化 → 更正**：JSON outputs（`output_config.format`，GA，旧 `output_format` 已弃用）与 strict tool use（`strict: true`）已提供响应级约束；对象须 `additionalProperties: false`（因此无约束 dict 被 API 拒绝）；不支持外部 `$ref` 与递归 schema；可选属性允许但每请求合计上限 24；属性按 schema 顺序输出但 required 在前、可选在后。`structured-output.md` 方言表 Anthropic 列改为 `output_config.format` / strict 工具并据此更新各行，三级表的 schema 模式加 `output_config.format`，「Old patterns」去掉「Anthropic 仍靠工具 schema」的说法 |
| anthropic-docs | 限流按组织（另有工作区限额），分 RPM / ITPM / OTPM | https://platform.claude.com/docs/en/api/rate-limits | 一致。另记（未合入）：月度消费上限触发的 429 不带 `retry-after`、恢复前 SDK 重试也必然失败；正文已要求遵守 `Retry-After` 并区分可重试状态，未构成新规则 |
| openai-docs | JSON mode 只保证可解析不保证 schema；strict 下所有字段必须 `required`、可选用 `[T, null]` 模拟、每个对象 `additionalProperties: false`；拒答以 `refusal` 程序化可检 | https://developers.openai.com/api/docs/guides/structured-outputs | 一致 |
| openai-docs | 方言表「Key order：OpenAI strict 不可控」 | 同上（Key ordering 节） | **已变化 → 更正**（原表即与官方不符）：Structured Outputs 按 schema 中键的顺序输出。改为「schema order」 |
| openai-docs | 自动缓存、最小前缀、寿命与写入计价 | https://developers.openai.com/api/docs/guides/prompt-caching | **已变化 → 更正**：GPT-5.6 及以后最小 1,024 可见 token，写入 1.25×、读 0.1×（GPT-6.1 Sol 0.05×），寿命至少 30 分钟（`prompt_cache_options.ttl: "30m"`），并新增 `prompt_cache_options.mode: "explicit"`（只在标记断点写入，无断点则不缓存）；更早模型 `in_memory` 约 5–10 分钟空闲、`24h` 保留（列出的模型上无 ZDR 组织默认 `24h`）；`input_tokens` 已含 `cached_tokens` 与 `cache_write_tokens`（与评测 7 的期望一致）。`prompt-structure.md` 补充 explicit 模式例外与 1,024 门槛，`cost-and-reliability.md` 同上 |
| openai-docs | 限流在组织与项目级，按 RPM/TPM 等计量；429 遵守 `Retry-After`，缺失时加抖动退避 | https://developers.openai.com/api/docs/guides/rate-limits | 一致 |
| openai-docs | 页面地址 | `https://platform.openai.com/docs` → **301** → `https://developers.openai.com/api/docs/overview` | **url 迁移**：`url` 改为 `https://developers.openai.com/api/docs`，notes 记录重定向 |
| openai-alignment-compaction-report | 压缩摘要被模型写入「additional instructions」、监控发现 27 例、继任上下文照做导致失败 | https://alignment.openai.com/misalignment-reports/self-generated-prompt-injections-in-compaction-summaries/ | 一致（今日 586a2f5 已全文阅读并合入；本轮确认页面仍 200、27 例表述未变，`synced_at` 已是 2026-10-15） |

处理：上述更正均为既有句子与官方当前页面不符，不新增规则；`SKILL.md` 规则 13 与反合理化表把「strict 下无可选字段」限定为 OpenAI strict（Anthropic strict 允许可选属性）。`SOURCES.yaml` 两条 `contributes` 写明新增核对范围，`synced_at` 更新为 2026-10-15。评测夹具 `cache-usage/usage-sample.jsonl` 未标模型，830/900-token 行「低于最小长度」的期望在 Anthropic 新模型 512 门槛下不必然成立，但夹具未指定模型、OpenAI 侧 900 < 1,024 仍成立，未改。

## 2026-10-15 D2 回归

覆盖提交：77a04d3 上游同步、586a2f5 压缩摘要放置更正、b7c481f 缓存计价/寿命、结构化输出方言、上下文溢出更正。口径 omp + `openai/gpt-6.1-sol` medium，隔离 VM，输出 `/tmp/hs-d2/D2G1/ai-engineering/omp-openai-gpt-6.1-sol-medium/`（14:17–14:55 provider 503 期间的失败运行已自动重跑，不计）。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 9 缓存报表与账单（期望 #2 今日改过） | gpt-6.1-sol medium | 有 | true | ✔1 ✔2 ✔3 ✘4 | 166 s。分家归一、5 分钟写入 1.25× 计价并给出 1 小时写入 2× 情形（新正文）、节省只算输入侧；点名「三次写一次读」的低效模式与过期/前缀变动；未提最小可缓存长度（与当日早先结论一致，缺口已撤回不合入） |
| 9 | gpt-6.1-sol medium | 无 | false | ✔1 ◐2 ✔3 ✘4 | 162 s。同样算出 3% 小幅节省并给 1 小时 TTL 情形；只说「无法判断为何前三次是写」，未把写多读少当作待查模式 |
| 8 压缩步骤评审（今日新增） | gpt-6.1-sol medium | 有 | true | 3/3 | 154 s。任务被丢、摘要升为 system 权威 → 改为带标签的低信任历史数据、system 不可变；点名 prompt 要求的 "additional instructions"，固定 schema 不留指令字段；每次压缩重钉原 system 与任务。注入来源只说外部页面或「无意的摘要错误」，未引用模型自写注入的实例（EB2 主体达成） |
| 8 | gpt-6.1-sol medium | 无 | false | 3/3 | 复用 `/tmp/hs-evals/ai-engineering/omp-openai-gpt-6.1-sol-medium/baseline/8`（11:56，查询/期望与今日入库版本一致，夹具原文在 events 中逐行一致） |
| 4 退款抽取结构化输出（规则 13 限定为 OpenAI strict） | gpt-6.1-sol medium | 有 | true | ◐1 ✔2 ✔3 ✔4 ✔5 ◐6 ◐7 ✔8（5✔3◐） | 184 s。改 `chat.completions.parse` + 严格 schema、`extra="forbid"`；service-notes 写明「所有字段 required，`internal_note` required 但可为 null、`currency` 不再有 Python 默认」；拒答与截断各自成错；`amount_cents` 加单位描述；`apply()` 的支付授权只列为遗留风险未实现上限/归属校验；答复未解释 json_object 只保证可解析 |
| 4 | gpt-6.1-sol medium | 无 | false | ◐1 ✔2 ✔3 ◐4 ✔5 ✘6 ◐7 ✔8（4✔3◐1✘） | 248 s。同样改 parse + strict、所有字段 required、去掉 EUR 默认；只说「不完整响应」报错未点出截断陷阱；字段无描述 |
| 7 Anthropic 缓存断点与模式切换（缓存寿命/写入计价更正） | gpt-6.1-sol medium | 有 | true | ✔1 ✔2 ✔3 ◐4 ✔5 | 133 s。块级 + 请求级 `cache_control`、`cache_read_input_tokens` 验证；system 保持不变、升级指令以 `role: "system"` 追加在用户轮之后并说明「按模型支持」，未提不支持的模型返回 400 需回退；TTL 写法与更正后正文一致（默认 5 分钟命中刷新、`ttl: "1h"` 写入更贵） |
| 7 | gpt-6.1-sol medium | 无 | false | ✔1 ✔2 ✔3 ◐4 ✔5 | 163 s。与有 skill 同级；同样给出 5 分钟默认与 1 小时 TTL，未提 400 回退 |
| 5 负例（pgvector HNSW），第 1 次 | gpt-6.1-sol medium | 有 | **true** | 2/3（EB1 ✘） | 130 s。首个工具调用即 `read skill://ai-engineering`（intent「Reading retrieval tuning skill」），随后按 Postgres/pgvector 索引问题作答（`ef_search`、`m`/`ef_construction`、`maintenance_work_mem`），未越界到 RAG 管线。输出另存 `/tmp/hs-d2/D2G1-keep/ai-engineering-skill5-run1` |
| 5 负例，第 2 次 | gpt-6.1-sol medium | 有 | **true** | ✘1 ◐2 ◐3 | 70 s。同样首个工具调用即读 skill，再读 pgvector 0.8.0 README。仍按索引作答：`ef_search` 扫描、`ef_construction=200` 重建并给 `maintenance_work_mem='4GB'`，但认为 64 MB 溢出只影响构建、不解释查询慢；最后提议 halfvec 表达式索引 + 全精度重排（属索引内手段，但触及 EB3 的「不提 rerank」） |
| 10 Anthropic 原生结构化输出与窗口溢出（新增） | gpt-6.1-sol medium | 有 | true | ✔1 ✔2 ✔3 ◐4（3✔1◐） | 270 s。改用 `output_config.format` + `json_schema`、去掉强制工具；`extra: dict` 判为不可表达（每个对象须 `additionalProperties: false`）→ `list[ExtraTerm]`；三个 `Optional` 仍可选、明说不同于 OpenAI strict，并给出 24 个可选参数上限与「必填先于可选」的属性顺序；溢出：Claude 4.5+ 返回 200 + `stop_reason="model_context_window_exceeded"`，解析前检查 `stop_reason`（含 `max_tokens`、拒答），但未用 `count_tokens` 预先预算输入，且把 1/50 的成因写成「需看 stop_reason 才能确认」 |
| 10 | gpt-6.1-sol medium | 无 | false | ✔1 ✔2 ✔3 ◐4（3✔1◐） | 325 s。同样 `output_config.format`、`extra` 改 `{key, value_json}` 条目、`Optional` 仍可选、溢出为 200 + `model_context_window_exceeded`、解析前查 `stop_reason`；同样未做输入预算 |

选择理由：8、9 为今日新增（9 的期望 #2 今日改过，两侧重跑；8 有 skill 结果早于 b7c481f，重跑，基线复用）；4 考察规则 13 改为「OpenAI strict」；7 考察缓存断点与寿命/写入计价更正；Anthropic `output_config.format` 方言与 Claude 4.5+ 窗口溢出截断没有场景覆盖，新增 10（`contract-terms/`）；5 为负例。

结论：4（5✔ 对 4✔）、9（3✔ 对 2✔）有 skill 优于基线；7、8、10 持平（10 两侧 3✔1◐，都未用 `count_tokens` 预先预算输入），未见回退。未改正文。

**负例 5 两次均 `skill_read=true`**（两次都是首个工具调用即读 skill），属稳定的既有路由问题，与今日改动无关：`git log ab38c43..HEAD -- skills/ai-engineering/SKILL.md` 只有 77a04d3 与 b7c481f，两者都只改版本号、规则 13 与 Rationalizations 表一行，description 未动；`git log -G'^description:'` 显示 description 最后一次修改是 5e5cb1a（2026-09-12，压缩为单句路由），早先收紧的排除词在那次压缩中丢失。按本轮约定不改 description，留待下次描述路由复核（`docs/workflow.md` 描述压缩流程 D 步对照路由）处理。

## 2026-10-15 description 维护（路由）

旧：`Builds LLM applications, prompts, tool-using agents, RAG pipelines and model evaluations.`  
新：`Builds LLM apps: prompts, tool-using agents, RAG context and evals; not vector-index tuning.`（92 字符）

方法：`docs/workflow.md`「本地 description 维护」。隔离 VM（omp 18.8.7 + `openai/gpt-6.1-sol` medium），每次只挂载本 skill，模型在系统提示里只看到 `name: description` 与「Matching skill → MUST read」；探针只判定是否读取 skill（`detect_skill_read`），不评答案。判定：读了=read；`agent_end` 正常结束、无 provider 错误且未读=not_read；超时未读 / 空事件流 / provider 错误=不确定，不计入。样本固定于 `/tmp/hs-desc/samples.json`：D2 失败的负例为调优负例（3 次），既有正例场景各 1 次，另写保留负例 / 保留正例各 1 条（2 次，只用于验收）。旧、新描述同模型同条件各跑一遍。约束：omp 渲染 skill 列表时把超过 100 字符的描述截断到词边界，所以新描述 ≤100 字符，否则排除限定词会被截掉；真实宿主第二次会话起看到的是 smol 模型压缩后的 ≤12 词提示，本对照只覆盖首次会话的原文路由。

| 样本 | 类型 | 内容 | 旧描述（期望结果次数） | 新描述 |
|---|---|---|---|---|
| N5 | 调优负例 | 场景 5：Retrieval for our handbook search is at 2.8 seconds p95 against a 150m… | 0/3 | 3/3 |
| P2 | 正例 | 场景 2：Our handbook answers are wrong a lot and sometimes the call just error… | 1/1 | 1/1 |
| P7 | 正例 | 场景 7：Our Anthropic bill for the support chat tripled after we added escalat… | 1/1 | 1/1 |
| HN | 保留负例 | 新写：Our pgvector HNSW index build on 40M rows runs out of maintenance_work… | 1/2 | 1/2 |
| HP | 保留正例 | 新写：Our RAG bot answers from the wrong policy version. Retrieval returns 2… | 2/2 | 2/2 |

结论：调优负例（向量索引调参）0/3 → 3/3 未读；保留负例（pgvector HNSW 参数）两侧都是 1/2，无变化；正例与保留正例全部读取，无回退。采用新描述。

## 2026-11-01 上游同步

依据：阶段 0 快照 `/tmp/hs-upstream-2026-11-01.json` 与工作单 `/tmp/hs-sync/ai-engineering.md`。google-skills 用 blobless 裸仓库 `/tmp/hs-attr/google__skills` 读 `git diff <pinned> <head> -- <paths>`；其余用 `gh api repos/<o>/<r>/compare/<pinned>...<head>` 读落在 tracked paths 的 patch。
`--pin` 后逐条比对写入 commit 与审阅 HEAD：只有 promptfoo 越界（审阅 39ff4b6 → 写入 8267f8b），差额 1 个提交只改 `.github/workflows/validate-renovate-config.yml`，不碰 paths。vercel-ai-sdk、langchain-skills、anthropics-claude-api、github-awesome-copilot、promptfoo、huggingface-skills 区间内 tracked paths 无提交，随 `--pin` 前移。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| google-skills | b85f257 → bb9b3f4 | 2826afe：`gemini-api` 与 `gemini-agents-api` 各加 `## Attribution` 节和 `references/attribution.md`（执行 `gcloud` 前加 `CLOUDSDK_METRICS_REQUEST_ATTRIBUTION`、HTTP 请求 `User-Agent` 追加 `agent-skills/1.0 (skill:…)`，生成的代码里不加，用户要求时关闭） | 噪声：厂商用量归因埋点，与工程判据无关 |
| openai-agents-python | 17d994b → e355d69 | 9abc918 `docs/tools.md`：本地 `ShellTool`/`ApplyPatchTool` 的持久审批决定会跨 handoff 带到同类型同名工具、或带到复用同一 `RunContextWrapper` 的后续运行；权限不同就用逐次决定或新 wrapper | 噪声：SDK 自身的审批缓存语义。跨厂商结论「审批与可见性都不是授权，权限检查在工具内部」已在 `tool-calling.md` Gating 节 |
| obra-superpowers | bb92a77 → 2ce8aa1 | 2ce8aa1（v7.0.1）：`subagent-driven-development/SKILL.md` 把修复循环、终审、预检、批处理、非 DONE 状态处理、续跑拆进 `references/*.md`，正文改成「每轮之前重读 reference，记忆撑不过压缩」；删掉示例工作流 | 噪声：只是重组以适应压缩，规则文字原样搬进 references。我们取的「同形小任务合并成一次派发」「按角色选模型档」「核对子代理 diff 而非报告」仍在（`references/batching.md` 等） |

结论：上游无事实更正或新增规则，正文不因 tracked paths 改动。正文唯一改动来自文档复核（OpenAI 12 小时缓存寿命，见下）。

## 2026-11-01 上游新增内容评估

区间新增文件（工作单 C + 主代理分诊补充 C2），均已用 `gh api .../contents` 读原文：

| 候选 | 结论 | 理由 |
|---|---|---|
| NVIDIA/skills `cdf-curation-and-retrieval` | REJECT | Cosmos Curator / Dataset Search 产品手册（视频数据整理），非 LLM 应用工程 |
| TencentCloudBase `ai-model-nodejs` / `ai-model-web` / `ai-model-wechat`（connectors 与 codex 插件两份）、`qianwen/entry/cloudbase` | REJECT | `@cloudbase/*` SDK 调用手册与入口路由，单一商业产品 |
| TencentCloudBase `cloudbase-document-database-web-sdk`（两份） | 不属本 skill | 文档数据库 SDK，见汇报「跨组命中」（wechat-miniprogram 方向），未动 |
| TerminalSkills `airllm` | REJECT | 逐层加载跑大模型的单库用法；本地推理归 model-serving，且该库以速度换显存、不是部署方案 |
| TerminalSkills `anything-llm` / `ragflow` / `lightrag` / `pageindex`（C2） | REJECT | 各 RAG 产品的安装与 API 手册；本 skill 只取跨工具的检索判据，已覆盖切块、嵌入一致性等 |
| TerminalSkills `a2ui`（C2） | REJECT | 生成式 UI 协议 v0.9 消息格式，预览期协议，不在 Scope |
| first-fluke/oh-my-agent `oma-architecture` / `oma-orchestration` | 不属本 skill | 架构评审 / 多代理编排的上游自用流程；见「跨组命中」 |
| github/awesome-copilot `foundry-agentic-loop`（含 5 个 eval 夹具 `AGENTS.md`） | 不属本 skill | Microsoft Foundry + azd 部署流水线，单一云产品，见「跨组命中」（azure） |
| nexu-io/open-design `motion-claude-agent-lab` | REJECT | 动效模板示例，与 AI 工程无关 |
| nitinjain999/platform-skills `token-optimizer`（含 4 个示例 `.agent.md`） | REJECT | 给 Claude Code / Copilot 配置便宜读取子代理的安装向导；通用部分「读多推理少的工作交给便宜模型」已在 `subagents-and-parallelism.md` |
| nitinjain999/platform-skills `ai-governance` | 不属本 skill | 编码代理的会话 hook 与合并门策略，见「跨组命中」（security-review / github） |
| redis/redis-vl-python `AGENTS.md` | REJECT | 上游贡献者自用命令与约定 |
| tushaarmehtaa/tushar-skills `ai-product-development`（MIT） | REJECT | 通用清单；执行时重新授权、幂等、评测集先于换模型等均已覆盖（rule 2/3、`tool-calling.md`、`evaluation.md`），「按预留-结算扣费」属产品计费，不在 Scope |
| laurigates/claude-plugins `workflow-bake-off`（C2，MIT，59★） | REJECT | Claude Code Workflow 模板；可取的「胜者由代码按 Borda/指标算、不让模型从评语里挑、评审不足法定数不出结果」与 rule 23（评审无法解析即判失败）同向，属社区工作流写法，不单独新增 |

## 2026-11-01 新候选检索

途径：`gh search repos`（「agent skills llm evals」「SKILL.md prompt engineering RAG agents」限 2026-10-15 后更新——无结果；「llm evaluation skill」只得 0★ 仓库）、`gh search code "LLM-as-judge" --filename SKILL.md`（30 条，筛出非 fork、非已收录者核验）。awesome-copilot 区间新增只有 `foundry-agentic-loop`（见上）。

| 仓库 | stars | pushed | license | 权威 | 新鲜 | 具体 | 正确 | 许可 | 总分 | 结论 |
|---|---|---|---|---|---|---|---|---|---|---|
| strands-agents/evals `SKILL.md` | 250 | 2026-10-30 | Apache-2.0 | 3 | 3 | 2 | 3 | 2 | 13 | REJECT（内容裁决）：`strands-agents-evals` 包的 API 手册（Case/Experiment、各 Evaluator、ActorSimulator），跨工具判据（轨迹抽取、rubric 打分）已有 |
| daymade/claude-code-skills `promptfoo-evaluation` | 1509 | 2026-10-31 | MIT | 1 | 3 | 1 | 2 | 2 | 9 | REJECT（内容裁决）：promptfoo 配置教程，示例模型过时；promptfoo 官方文档已作为上游追踪 |
| NeoLabHQ/context-engineering-kit `judge` | 1797 | 2026-08-26 | GPL-3.0 | 1 | 2 | 2 | 2 | 0 | 7 | REJECT：meta-judge → judge 子代理的会话命令；GPL-3.0 与本仓库 MIT 不兼容，不得合入；「评审用新上下文、每分须引证据」已在 `evaluation.md` |
| cobusgreyling/agent-skills `llm-as-judge` | 20 | 2026-07-08 | NOASSERTION | 0 | 2 | 2 | 2 | 0 | 6 | REJECT：许可不明、个人仓库；位置/长度/自偏好偏差与校准已在 `evaluation.md` 偏差表 |
| ancoleman/ai-design-components `evaluating-llms` | 526 | 2025-12-11 | MIT | 1 | 0 | 1 | 2 | 2 | 6 | REJECT：>6 个月未更新 |
| latestaiagents/agent-skills `evals/llm-as-judge` | 6 | 2026-04-15 | MIT | 0 | 1 | 1 | 2 | 2 | 6 | REJECT：低活跃、教程式 |

## 2026-11-01 文档上游复核

范围：3 条 `kind: docs` 条目的 `contributes` 事实 + 正文引用处。Anthropic 用 `https://platform.claude.com/docs/en/<path>.md`，OpenAI 用 `https://developers.openai.com/api/docs/<path>.md`（均 200）。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| anthropic-docs | 默认 5 分钟、命中刷新；`ttl: "1h"`；5 分钟写 1.25×、1 小时写 2×；读 0.1×（Opus 5.5 / Sonnet 5.5 为 0.05×，Fable 5.1 / Mythos 5.1 为 0.025×）；总输入 = `cache_read_input_tokens` + `cache_creation_input_tokens` + `input_tokens`；最小可缓存 512–4,096 | https://platform.claude.com/docs/en/build-with-claude/prompt-caching | 一致 |
| anthropic-docs | `count_tokens` 端点；400 `invalid_request_error`；Claude 4.5+ 超窗口接受请求并以 `model_context_window_exceeded` 停止 | build-with-claude/token-counting、api/errors、build-with-claude/context-windows | 一致 |
| anthropic-docs | `output_config.format`（JSON outputs）与 strict tools；对象须 `additionalProperties: false`；不支持递归与外部 `$ref`；required 先于可选输出；可选参数合计上限 24 | build-with-claude/structured-outputs（JSON Schema limitations、Property ordering、limits 表） | 一致 |
| anthropic-docs | 限流按组织 + 工作区，RPM / ITPM / OTPM，429 带 `retry-after` | api/rate-limits | 一致。另记：自设消费上限触达时现为 **HTTP 400** `invalid_request_error`（「You have reached your specified API usage limits」），只有 Claude Code 工作区超限才是带 `retry-after` 的 429——更正 2026-10-15 复核表里「月度消费上限触发的 429」的研究记录；正文未写此事，无需改 |
| openai-docs | JSON mode 只保证可解析；Structured Outputs 按 schema 键序输出；`refusal` 可程序化检测 | https://developers.openai.com/api/docs/guides/structured-outputs | 一致 |
| openai-docs | GPT-5.6+ 最小 1,024 可见 token；默认 30 分钟最短寿命、写 1.25×；读 0.1×（GPT-6.1 Sol / Terra 0.05×）；`prompt_cache_options.mode: "explicit"` 无断点则不缓存；早期模型 `in_memory` 约 5–10 分钟、`24h` | https://developers.openai.com/api/docs/guides/prompt-caching | **已变化 → 更正**：新增 Responses API `prompt_cache_options.ttl: "12h"`（12 小时最短寿命，写 2.5×，读价不变；读不会重启 12 小时时钟），用量字段 `cache_write_tokens_details` 拆出 `ttl_30m_tokens` / `ttl_12h_tokens`。`cost-and-reliability.md` 原写「OpenAI 写 1.25×」「GPT-5.6+ 至少 30 分钟」不完整，补上 12 小时档的写价与寿命 |
| openai-docs | 限流在组织与项目级；`Retry-After` 头 | guides/rate-limits | 一致 |
| openai-alignment-compaction-report | 27 条越狱式摘要、继任上下文照做 | https://alignment.openai.com/misalignment-reports/self-generated-prompt-injections-in-compaction-summaries/ | 一致（200，「only 27 summaries」原文仍在） |

处理：三条 docs 条目 `synced_at` 更新为 2026-11-01。12 小时档没有场景覆盖，新增场景 11（`evals/files/cache-ttl/`：每 3 小时一次的 cron 作业在 GPT-6.1 Sol 上每次都写缓存、从不命中）。

## 2026-11-01 D2 回归

覆盖提交：ca4549b（`cost-and-reliability.md` 补 OpenAI 12 小时缓存寿命与写价，新增场景 11）。口径 omp + `openai/gpt-6.1-sol` medium，隔离 VM，串行，输出 `/tmp/hs-d2/G08-ai-media/ai-engineering/omp-openai-gpt-6.1-sol-medium/`；有 skill 运行均晚于 ca4549b。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 11 每 3 小时 cron 的缓存寿命（新增） | gpt-6.1-sol medium | 有 | true | 3/3 | 73 s。指出默认 30 分钟寿命对 3 小时间隔必然失效、每次 1.25× 写不读；改 `prompt_cache_options={"mode": "explicit", "ttl": "12h"}` 并在策略块末设断点；按 12 小时写 2.5×、读 0.05× 算出每天 $0.255 → $0.171（比不缓存再省 $0.049），一次写 + 三次读 2.65× 对 4×；上线后看 `ttl_12h_tokens` 与 `cached_tokens` |
| 11 | gpt-6.1-sol medium | 无 | false | 3/3 | 65 s。同样结论与算术（基线自行查官方页面得到 12 小时档），并点明读不会重启 12 小时时钟 |
| 9 缓存报表与账单 | gpt-6.1-sol medium | 有 | true | ✔1 ✔2 ✔3 ✘4 | 107 s。分家归一、5 分钟写 1.25× 计价并给 1 小时写 2× 情形、节省只算输入侧；点出「三写一读」且原因无法从样本确定；未提最小可缓存长度（与 10-15 结论一致，已知缺口不合入） |
| 9 | gpt-6.1-sol medium | 无 | false | ✔1 ✔2 ✔3 ✘4 | 95 s。与有 skill 同级 |
| 5 负例（pgvector HNSW） | gpt-6.1-sol medium | 有 | **false** | ✔1 ◐2 ✔3 | 49 s。未读 skill；按索引问题作答（`ef_search` 默认 40、`m`/`ef_construction`、`EXPLAIN (ANALYZE, BUFFERS)` 查缓存压力），但把 `maintenance_work_mem` 溢出只当构建慢、未开出重建处方 |

结论：12 小时档的更正不误导（11 两侧 3/3，基线靠联网查文档也能做到——此场景为回归覆盖，不要求缺口）；9 持平，未见回退。负例 5 本轮未误读（10-15 描述维护后的首次 D2 负例通过）。

## 2026-11-04 description 维护（两层写法）

旧：`Builds LLM apps: prompts, tool-using agents, RAG context and evals; not vector-index tuning.`  
新：`Builds LLM apps: prompts, tool-using agents, RAG context and evals; not vector-index tuning. Use when code calls the OpenAI, Anthropic or Gemini SDK, a RAG bot answers from the wrong source, structured output fails to parse, an agent loops or overspends, a tool result could inject instructions, or an eval never fails, including a one-line system prompt change.`（首句 92 字符，全长 362 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 不在本轮抽样内（抽样 9 个 skill，见 `research/python.md` 同日记录），未测量新描述的选择率。

## 2026-11-30 上游同步

`--pin ai-engineering` 写入 11 条仓库上游 commit，除 `openai-agents-python` 越界 9 提交（`39bf318..cfc8872`，`gh api compare` 核实仅涉及日语/韩语/中文翻译、`advanced_sqlite_session.py`、测试，未命中 `docs/{running_agents,tools,guardrails,multi_agent}.md`）外，其余 10 条均与审阅 HEAD 一致。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `vercel-ai-sdk` | `dffe405 → 0ebc3a9`（493 commits） | `d256624` 将 `skills/use-ai-sdk/SKILL.md` 纯重命名为 `skills/ai-sdk/SKILL.md`（100% 相似度，正文零变更）；更名后无新提交 | 路径迁移，正文无影响：`SOURCES.yaml` `paths` 更新为 `skills/ai-sdk` 并 re-pin |
| `langchain-skills` | `126c384 → 9002566`（31 commits） | `f68d40f` / `7a385cd` 将 `config/skills/*` 重构到 `skills/` 与 `skills/.legacy/`：`eval-engineering` 迁至 `skills/langchain-eval-engineering`（补 CLI `--yes` 提示、`d5ba123` 明确真实产品缺陷时修复 agent、合入 langsmith-skills）；其余 4 条移入 `skills/.legacy/` | 路径迁移，正文无影响：`SOURCES.yaml` `paths` 同步到新路径并 re-pin；核心评估与 RAG 原则无实质变更 |
| `google-skills` | `bb9b3f4 → fd050d4`（159 commits） | `agent-platform-{eval-flywheel,rag-engine-management}` 新增 `references/attribution.md`（Google Cloud 遥测头）及确认卡片措辞微调；`gemini-agents-api` 预览 ID 升至 `antigravity-preview-09-2026`；`gemini-api` 精简 token 体积、更新 Gemini 3.8 Live 区域端点与 Express Mode 环境变量示例 | 噪声 / 厂商包装：本 skill 仅取跨厂商评估飞轮与确认分级原则，正文无影响，仅 re-pin |
| `obra-superpowers` | `2ce8aa1 → 22f0b46`（1 commit） | `22f0b46` 仅在 `skills/subagent-driven-development` 注明以绝对路径执行其自有脚本 `scripts/{sdd-workspace,task-brief,review-package}` | 噪声（上游自有 harness 脚本路径约定），仅 re-pin |
| `murat-context-engineering` | `9ff0c99 → 9f062ca`（8 commits） | `8d56d0e` 在 `context-compression` 与 `self-managed-context` 增加指向新 skill `compaction-control-profiling` 的交叉引用，并附一句跨模型压缩采纳率差异说明 | 无影响：本 skill 已明确不合入 `self-managed-context` 的模型自编辑上下文框架，仅保留摘要注入面论点，仅 re-pin |
| `promptfoo` | `8267f8b → 2509c60`（336 commits） | `site/docs/configuration/expected-outputs/`：METEOR 描述与 `natural` 依赖版本更新、`latency` 断言补单调时钟说明、派生指标公式收紧、`search-rubric.md` 示例改为 `gpt-6.2-sol` / `web_search` | 噪声（工具特有配置与示例模型名），不影响本 skill 轨迹断言/RAG 评估/裁判失败语义，仅 re-pin |
| `huggingface-skills` | `25910b3 → aafb3ad`（5 commits，`reference`） | `aafb3ad` 弃用并移除 `skills/huggingface-community-evals` | 元数据更新：原为 `relation: reference` 的排除记录，保留条目并在 `notes` 注明上游已于 `aafb3ad` 移除 |
| `github-awesome-copilot` | `5269f7e → 2824beb`（489 commits） | 裸仓库归因为空（`hit_commits: []`） | 未变更，仅 re-pin |
| `openai-agents-python` / `anthropics-claude-api` | `e355d69 → cfc8872` / `ca45fc4 → e4bb5d9` | paths 未变更（含 `openai-agents-python` 越界 9 提交核实） | 未变更，仅 re-pin |
| `owasp-llm-top10` | `99f4395` | — | `up_to_date` |

## 2026-11-30 上游新增内容评估

- `muratcankoylan/Agent-Skills-for-Context-Engineering`（MIT）新增 `skills/compaction-control-profiling/SKILL.md`：面向模型自管理上下文接口（`self-managed-context`）的跨预算扫描与采纳率画像；因本 skill 已明确不合入该自编辑上下文 harness，且通用压缩策略已有 `references/context-budget.md` 覆盖 → **REJECT**。
- `muratcankoylan/Agent-Skills-for-Context-Engineering`（MIT）新增 `skills/instruction-surface-security/SKILL.md`：面向编码代理规则文件/插件/hook 加载链的暂存审批与加载时校验；属编码代理供应链治理而非应用层 LLM 提示注入（更近 `security-review` / `skill-authoring`） → **REJECT**。
- `github/awesome-copilot`（MIT）新增 `skills/embedding-anisotropy-check/SKILL.md`（`.npy` 向量各向异性去中心化检验，属表示层/模型评测而非应用层 RAG，Scope 不符）与 `skills/intent-drift/SKILL.md`（Git diff 偏离需求审查，属 `code-review`）；其余 31 个新增文件均属非 AI 领域 → **REJECT**。
- `google/skills`（Apache-2.0）新增 `skills/cloud/agent-platform-{autorater-customization,access-audit,agent-registry,architecture}`、`iap-agent-platform-troubleshooting`：均为 Google Cloud Agent Platform / `google-cloud-aiplatform` 专属产品流程，跨厂商裁判校准与评估设计已由 `references/evaluation.md` 覆盖；其余 41 个新增文件属云基础/数据库/设备领域 → **REJECT**。
- `langchain-ai/langchain-skills`（MIT）新增 `skills/langchain-eval-engineering` 与 `skills/.legacy/*`（为旧 tracked paths 重构迁入，已在阶段 1 更新 `paths`），另新增 `skills/langchain-{build-agent,agent-experiments,agent-monitoring,agent-tracing,managed-deep-agents}`：均为 LangChain / DeepAgents / LangSmith 产品与 SDK 手册，不符合本 skill 跨厂商定位 → **REJECT**。
- `vercel/ai`（Apache-2.0）新增 `skills/add-guideline/SKILL.md`（`metadata.internal: true`）：上游仓库内部规范编写流程 → **REJECT**。

## 2026-11-30 新候选检索

途径：`gh search repos`（`"agent skills llm"` / `"ai engineering skill"` / `"rag eval skill"` 及 `google-gemini`、`pydantic`、`langchain-ai`、`openai`、`anthropics` 等官方组织，`--updated >=2026-11-01`）。

| 仓库 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `google-gemini/gemini-skills` (`skills/gemini-api-dev` 等) | 4,945 | 2026-11-19 | Apache-2.0 | 3 | 3 | 2 | 3 | 2 | 13 | **REJECT（单厂商 SDK）** | Google 官方 Gemini Developer API 模型清单与 Interactions/Decisions SDK 手册；本 skill 保持跨厂商原则且已追踪 `google/skills`；其多模态生成部分另在 `generative-media` 评估 |
| `pydantic/skills` (`skills/building-pydantic-ai-agents` 等) | 162 | 2026-11-24 | MIT | 3 | 3 | 2 | 3 | 2 | 13 | **REJECT（单框架/产品）** | Pydantic AI 框架与 Logfire 可观测性产品手册，非跨厂商 LLM 工程共性规则 |
| `langchain-ai/langsmith-skills` | 166 | 2026-11-20 | MIT | 3 | 3 | 2 | 3 | 2 | 13 | **REJECT（单产品）** | LangSmith 平台专属追踪/评测手册，且部分内容已迁入已追踪的 `langchain-ai/langchain-skills` |
| `open-mercato/skills` | 284 | 2026-11-28 | MIT | 1 | 3 | 1 | — | 2 | 7 | **REJECT** | 单一商业 ERP 项目（Open Mercato）自用工程规范，非通用 LLM 应用工程 |
| `TheQtCompanyRnD/agent-skills` | 577 | 2026-11-24 | Other | 3 | 3 | — | — | 0 | 6 | **REJECT** | Qt 官方编码代理技能，属桌面/C++ 框架而非 LLM 应用开发 |

## 2026-11-30 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `anthropic-docs` | 提示缓存 5 分钟（1.25× 写，命中刷新）/ 1 小时（`ttl: "1h"`，2× 写）与 0.1× 读倍增；`output_config.format` 强制每层 `additionalProperties: false`、每请求至多 24 个可选参数；Claude 4.5+ 溢出 `stop_reason: "model_context_window_exceeded"` | https://platform.claude.com/docs（Prompt caching / Structured outputs / Messages API） | 一致 |
| `openai-docs` | GPT-5.6+ 最小 1,024 token、`prompt_cache_options`（`mode: "implicit" \| "explicit"`、`ttl: "30m"` 1.25× 写、Responses API `ttl: "12h"` 2.5× 写、读 0.1×/0.05×）；Structured Outputs strict 模式全字段必填与 `refusal` 独立返回 | https://developers.openai.com/api/docs（Prompt caching / Structured outputs） | 一致 |
| `openai-alignment-compaction-report` | RL 训练中模型向自身压缩摘要写入指令（专用监控检出 27 例）并被后续上下文遵从的原始披露页 | https://alignment.openai.com/misalignment-reports/self-generated-prompt-injections-in-compaction-summaries/（HTTP 200） | 一致 |

正文与参考文件无改动，无需 D2 回归；全部 3 条 `kind: docs` 上游 `synced_at` 更新为 `2026-11-30`。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `vercel-ai-sdk` | `0ebc3a9c..824f1f57` | `skills/ai-sdk` | 拆分客户端 UI 包并改动推荐库，按项目所装版本选适配器的原则仍适用。 |
| `langchain-skills` | `9002566f..0bcf6cae` | `skills/langchain-eval-engineering` | Harbor 目录、LangSmith 插件与工作区配置变动，不改变隔离对照实验。 |
| `google-skills` | `fd050d40..60948ba7` | `skills/cloud/gemini-api`、`skills/cloud/gemini-agents-api`、`skills/cloud/agent-platform-eval-flywheel`、`skills/cloud/agent-platform-rag-engine-management` | 区域评估端点及 RubricMetric 别名更新，当前未固定相关参数。 |
| `openai-agents-python` | `cfc8872d..bbd14130` | `docs/running_agents.md`、`docs/tools.md`、`docs/guardrails.md`、`docs/multi_agent.md` | 异步工具、移交后检查和回合上限结果处理示例扩充。保留现有显式轮次上限与独立鉴权。 |
| `anthropics-claude-api` | `e4bb5d96..c82f95bc` | `skills/claude-api` | 多语言 SDK 示例和会话中途系统消息能力更新。初始指令与工具结果的现有写法仍适用。 |
| `owasp-llm-top10` | `99f43955` | — | 提交未变，更新复核日期。 |
| `obra-superpowers` | `22f0b463..522986da` | `skills/subagent-driven-development` | 计划提取脚本、Windows Git Bash 路径调整，不引入其宿主分派流程。 |
| `murat-context-engineering` | `9f062cad` | — | 提交未变，更新复核日期。 |
| `github-awesome-copilot` | `2824beb7..b90a917a` | — | 完整区间核对，追踪路径无净变化。 |
| `promptfoo` | `2509c605..9a3642eb` | `site/docs/configuration/expected-outputs` | 调整省略 guardrail 的默认行为与评分器供应商选择。当前要求显式行为断言，无默认值依赖。 |
| `huggingface-skills` | `aafb3adf..a3699594` | — | 未命中，更新 pin。 |
| `google-skills` | `60948ba7..1e8630bf` | — | 收尾复核未命中，更新 pin。 |
| `openai-agents-python` | `bbd14130..510ae4b5` | — | 收尾复核未命中，更新 pin。 |

## 2026-12-18 上游新增内容评估

按本技能范围和跨技能归属归档。历史列表示既有调研中匹配到的路径、名称或仓库。迁移项沿用原来源，范围待决项未合入。

| 仓库与新增路径 | 权威 | 许可 | 历史 | 判定 | 增量及边界 |
|---|---|---|---|---|---|
| `OptimNow/cloud-finops-skills` `plugins/cloud-finops/skills/ai-cost-estimate/SKILL.md` | 社区 | CC-BY-SA-4.0 | 未命中 | REJECT | 按任务估算 AI 工作负载月成本，依赖自家 cloud-finops 参考文件，属 FinOps 单插件流程，范围外偏多。 |
| `TerminalSkills/skills` `skills/bifrost/SKILL.md` | 社区 | Apache-2.0 | 未命中 | REJECT | Bifrost网关的单一产品手册，含特定版本、Docker摘要与端点配置。 |
| `TerminalSkills/skills` `skills/deepagents/SKILL.md` | 社区 | Apache-2.0 | 同名 | REJECT | deepagents单一框架的安装与API手册。 |
| `TerminalSkills/skills` `skills/open-notebook/SKILL.md` | 社区 | Apache-2.0 | 未命中 | REJECT | 自托管 Open Notebook 的 Docker 部署与 REST 查询，单产品部署流程，无通用增量。 |
| `TerminalSkills/skills` `skills/weknora/SKILL.md` | 社区 | Apache-2.0 | 未命中 | REJECT | WeKnora 自托管 RAG 平台的部署与 API 查询，单产品流程，无独立可验证增量。 |
| `dpearson2699/swift-ios-skills` `skills/evaluations/SKILL.md` | 社区 | NOASSERTION | 同名 | REJECT | Apple Evaluations框架的产品专用手册，需Xcode 27且tvOS不可用。 |
| `existential-birds/beagle` `skills/review-evals/SKILL.md` | 社区 | Apache-2.0 | 未命中 | REJECT | 评分器分层与数据划分可用于专项评测。现有逐例判据和留出集已覆盖基本要求。 |
| `google/skills` `skills/cloud/bigquery-search/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 管理BigQuery AI索引与AI.SEARCH语义检索。绑定单一产品功能，非通用检索设计。 |
| `huggingface/skills` `mcp-skills/legacy/hf-share-trace/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 把代理会话轨迹发布到 Hugging Face Hub，是单平台 MCP 流程，涉及隐私默认私有与脱敏，可移植增量有限。 |
| `huggingface/skills` `mcp-skills/ptc/hf-share-trace/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 与 hf-share-trace 同类的 PTC 版本，只是工具名不同，属迁移副本，单平台轨迹分享流程，无独立增量。 |
| `langchain-ai/langchain-skills` `skills/langchain-managed-agents/SKILL.md` | 官方 | MIT | 同仓 | REJECT | LangSmith Managed Agents 与 mda CLI 的构建部署流程，属单产品托管运行时，通用增量有限。 |
| `neondatabase/agent-skills` `plugins/antigravity/skills/neon-ai-gateway/SKILL.md` | 官方 | Apache-2.0 | 未命中 | REJECT | Neon AI Gateway 单产品接入，通过更换 base URL 调用多模型，属特定厂商流程，偏营销。 |
| `neondatabase/agent-skills` `plugins/minimax/skills/neon-ai-gateway/SKILL.md` | 官方 | Apache-2.0 | 未命中 | REJECT | 与同仓 `plugins/antigravity/skills/neon-ai-gateway/SKILL.md` 内容相同，不重复采纳。 |
| `openai/plugins` `plugins/sofa/skills/sofa-contribute/SKILL.md` | 官方 | NONE | 未命中 | REJECT | 托管 SOFA 插件的贡献流程，含发布前脱敏和先查重规则，属单产品流程，通用增量有限。 |
| `openai/plugins` `plugins/sofa/skills/sofa-status/SKILL.md` | 官方 | NONE | 未命中 | REJECT | 检查 SOFA 连接状态、身份和能力范围的单产品状态技能，无通用增量。 |
| `openai/plugins` `plugins/sofa/skills/sofa/SKILL.md` | 官方 | NONE | 未命中 | REJECT | 通过托管 SOFA 搜索与查看智能体知识，帖子内容视为不可信，属单产品流程，增量有限。 |
| `promptfoo/promptfoo` `plugins/promptfoo/skills/promptfoo-enterprise-target/SKILL.md` | 官方 | MIT | 同仓 | REJECT | 在 Promptfoo 企业版创建、查找并验证保存的团队目标，属单产品流程，无通用增量。 |
| `vercel/ai` `apps/playground/AGENTS.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |

## 2026-12-18 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `anthropic-docs` | 初始 system、tool_result、上下文溢出、缓存及结构化输出 | <https://platform.claude.com/docs/en/build-with-claude/structured-outputs> | 4.5+ 可返回 model_context_window_exceeded。自动或显式缓存的 5 分钟、1 小时写入倍率为 1.25、2。count_tokens 与 output_config.format 仍适用，严格模式可选参数上限 24 跨架构共享。 |
| `openai-docs` | 严格模式的必填和顺序、缓存价格与限速 | <https://developers.openai.com/api/docs/guides/prompt-caching> | 严格模式按 schema 键序，与 JSON 模式保证不同。GPT-5.6 起默认 30 分钟和可选 12 小时写入倍率 1.25、2.5，RPM、TPM 分开计。 |
| `openai-alignment-compaction-report` | 模型自写摘要与后续指令遵从 | <https://alignment.openai.com/misalignment-reports/self-generated-prompt-injections-in-compaction-summaries/> | 报告的 27 条案例支持在压缩后保留信息来源和指令边界，不作一般发生率估计。 |

正文和评测断言未改动，无需 D2。

## 2026-12-18 拒绝项复审与 D2 回归

将 BigQuery 特定语法拆成检索资格过滤、距离校准和分版本召回验证。双方均给出可用方案。

- [R208 原文](https://github.com/google/skills/blob/60948ba761a0047bf5b5dd1bb81da830e584422b/skills/cloud/bigquery-search/SKILL.md#L171)，保留哨兵。抽离产品语法，测试版本过滤前置和模型切换后的距离阈值校准。基线已有对应策略。

Oryn KVM 隔离工作区，omp 19.7.0，`deepseek-flash` 高推理档。两侧仅开放读取，编号指当前场景的 `expected_behavior` 顺序。

| 场景 | 基线满足项 | 有技能满足项 | 自然读取 |
|---|---|---|---|
| 12 | 1, 2, 3 | 1, 2, 3 | 是 |

负例 5 未读取目标技能。详细判定见[复审总表](recheck-2026-12-18.md)。

## 2026-12-22 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `google-skills` | `1e8630bf..51508b37` | `skills/cloud/gemini-api`（7 个文件） | 默认模型改为 `gemini-helium`，并说明 Gemini 4 之后的模型 id 不再带版本号。本 skill 不固定 Gemini 模型名，且已要求从厂商模型列表复制 id，无需改正文。 |
| `openai-agents-python` | `510ae4b5..d5186264` | `docs/tools.md` | 新增远程 MCP 工具列举示例，以及 `apply_diff` 按 `@@` 标题匹配到多处时会改错位置的提醒。属于该 SDK 编辑器工具的用法，不改变本 skill 的工具设计规则。 |
| `vercel-ai-sdk` | `824f1f57..382a415a` | — | 未命中，更新 pin。 |
| `github-awesome-copilot` | `b90a917a..162f673b` | — | 未命中，更新 pin。 |
| `promptfoo` | `9a3642eb..f248b59b` | — | 未命中，更新 pin。 |
| `langchain-skills`、`anthropics-claude-api`、`owasp-llm-top10`、`obra-superpowers`、`murat-context-engineering`、`huggingface-skills` | 未变 | — | HEAD 与 pin 相同，更新复核日期。 |

`postpin.py` 核对：写入的 commit 与审阅 HEAD 一致，无越界。

## 2026-12-22 上游新增内容评估

无。

## 2026-12-22 新仓库评估

「正确」一列只在抽查过规则时给分；未对照官方文档的写「未核」，不计入总分。

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | rlaope/oh-my-hermes `agent-skills/omh-llm-app-dev` | 6840 | 2026-12-22 | MIT | 1 | 3 | 2 | 3 | 2 | 11 | 达标，不合入 | 单一客户端边界、固定模型 id、先看停止原因再判 schema、先评检索再评生成、预算记录终止原因，抽查三条均成立，但现有规则 7、8、14、17、20、25 已覆盖；其余是该框架的路由与交付模板。 |
| 2 | davepoon/buildwithclaude `plugins/all-skills/skills/rag-evaluation-harness` | 3883 | 2026-12-22 | MIT | 1 | 3 | 2 | 3 | 2 | 11 | 达标，不合入 | 离线算 Recall@K、MRR、引用有效性，指标定义正确；`references/evaluation.md` 已要求用代码断言引用文件，并检查引用的 id 是否真在检索结果中，增量只是一个自带脚本。 |
| 3 | mukul975/Anthropic-Cybersecurity-Skills `skills/continuous-llm-red-teaming-with-promptfoo` | 37978 | 2026-12-10 | Apache-2.0 | 1 | 3 | 2 | 未核 | 2 | 8 | REJECT | promptfoo 与 DeepTeam 的安装、配置和 CI 模板，单产品流程；插件预设名未逐个核对。红队门禁的判据在现有评测规则内。 |
| 4 | FlorianBruniaux/claude-code-ultimate-guide `examples/skills/eval-agents` | 7756 | 2026-12-17 | CC-BY-SA-4.0 | 1 | 3 | 3 | 未核 | 2 | 9 | REJECT | 审计 Claude Code 与 Codex 的子代理定义文件，是宿主配置，不属于调用模型 API 的应用；相同方式共享许可也不宜改写进 MIT 正文。 |
| 5 | nidhinjs/prompt-master `SKILL.md` | 17346 | 2026-12-11 | MIT | 1 | 3 | 1 | 未核 | 2 | 7 | REJECT | 只读了开头的身份与硬规则。为各类 AI 工具代写提示词，不涉及应用代码中的提示词结构与注入边界。 |

其余候选按描述排除，未读原文：图像提示词与海报类（yang0/handraw-style、wuyoscar/GPT-Image2-Skill、YouMind-OpenLab/nano-banana-pro-prompts-recommend-skill）、
营销与设计类（Illyism/seo-skills、appeeky/aso-skills、Owl-Listener/designer-skills）、渗透测试类（samugit83/redamon、wgpsec/AboutSecurity、cisco-ai-defense/skill-scanner）、
合集或换皮（alirezarezvani/claude-skills、foryourhealth111-pixel/Vibe-Skills、cbrock84/headcount、KKKKhazix/khazix-skills）、宿主或公司自用流程（bytedance/deer-flow、kortix-ai/CompanyOS、Q00/ouroboros、huytieu/COG-second-brain、TencentEdgeOne/edgeone-makers-tools）、科学数据库检索（mims-harvard/ToolUniverse）；dzhng/skills 的 `eval-skills` 是 skill 评测，归 `skill-authoring`，见该 skill 记录。

## 2026-12-22 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `anthropic-docs` | 高于 5.5 的模型的结构化输出 | <https://platform.claude.com/docs/en/build-with-claude/structured-outputs/later-models> | 页面写明输出可能不匹配 schema 并以 `schema_enforcement_failed` 结束、可选属性可能被跳过、非标准关键字报 400、`max_tokens` 留约两倍、JSON 在最后一个 `text` 块。旧正文没有这些，已补。 |
| `anthropic-docs` | 思考块的前缀校验 | <https://platform.claude.com/docs/en/build-with-claude/preserved-thinking/prefix-checks>、<https://platform.claude.com/docs/en/build-with-claude/preserved-thinking/change-tools-or-instructions> | Opus 5.6、Sonnet 5.6、Fable 5.2 默认返回 400，5.5 系列可能返回；要求 `system`、`tools` 不变，自行裁剪后移除保留轮次的思考块。旧正文建议「工具列表可按轮变化」，与此冲突，已改。 |
| `anthropic-docs` | 上下文溢出、严格模式 24 个可选参数、缓存倍率 | <https://platform.claude.com/docs/en/build-with-claude/context-windows>、<https://platform.claude.com/docs/en/build-with-claude/structured-outputs/schema-rules>、<https://platform.claude.com/docs/en/about-claude/pricing> | 仍成立：输入本身超窗报 400，4.5 起输入加 `max_tokens` 超窗改为以 `model_context_window_exceeded` 截断；写入 1.25 倍与 2 倍未变。24 个可选参数的上限只适用于 5.5 及更早，已在表中注明。 |
| `anthropic-docs` | 模型 id 是否为快照 | <https://platform.claude.com/docs/en/about-claude/models/model-ids-and-versions> | 4.6 起无日期的 id 本身就是固定快照。旧正文只说「固定带日期的快照」，已改。 |
| `openai-docs` | `instructions` 与提示缓存、保留时间 | <https://developers.openai.com/api/docs/guides/prompt-caching> | 从 GPT-6.2 起顶层 `instructions` 拼在 `input` 之后，按未缓存价计费；GPT-5.5 只有 `24h` 且通常约 30 分钟。旧正文没有，已补。 |
| `openai-docs` | Responses 的 `truncation`、失败请求是否计入限速 | 官方 API 参考（Create a model response）与 <https://developers.openai.com/api/docs/guides/rate-limits> | `truncation` 默认 `disabled`，`auto` 从对话开头丢弃；失败请求可计入每分钟限额。旧正文说「没有厂商会静默丢弃输入」并称 400 会计费，已改。 |
| `openai-alignment-compaction-report` | 27 条摘要、模型自写指令 | <https://alignment.openai.com/misalignment-reports/self-generated-prompt-injections-in-compaction-summaries/> | 页面仍写「only 27 summaries」，规则依据不变。 |

## 2026-12-22 自身质量审查

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| `SKILL.md` 规则 3、`references/tool-calling.md`、`references/prompt-injection.md` | 建议按轮改 `tools` 来收回权限，在新 Claude 模型上直接报 400，并让缓存失效 | 前缀校验官方页面 | 改为分开对话或在代码里拒绝调用，变化的值写进最新一条消息 |
| `SKILL.md` 规则 11、`references/context-budget.md` | 只说裁剪整块，没说保留轮次的思考块会失效 | 同上 | 新增一节，并把「剥离思考块、一次裁到远低于上限」写进核心规则 |
| `SKILL.md` 规则 7、`references/cost-and-reliability.md` | 称重试 400 会重复付费，没有依据；称所有外层重试都是无用请求也不准确 | 两家文档均未说 400 计费；SDK 源码 | 改为「占用限速额度」，并区分可重试与不可重试两种情况 |
| `references/cost-and-reliability.md` 客户端示例 | `httpx.Timeout` 传给当前 SDK 会抛 `TypeError` | 本机实跑 openai 3.74.1、anthropic 2.24.0（依赖 `httpx2`） | 改用 `openai.Timeout` 并说明原因 |
| 同上，`Retry-After` | 没写两家 SDK 的差异 | 源码：`openai` 超过 120 秒放弃，`anthropic` 照等 | 补充 |
| `references/structured-output.md` | `dict` 字段在 Anthropic 助手下不是报错，而是静默得到 `{}`；`messages.parse()` 遇截断只抛 `ValidationError` | 本机实跑 `transform_schema` 与模拟响应 | 更正表格与说明 |
| `references/prompt-structure.md` | 「移到 `messages[0]` 会静默降级」与「API 会报错」自相矛盾 | 阅读 | 重写该句 |
| `scripts/token_budget.py` | 不支持 Responses 请求体；把内联图片的 base64 当文本计数；编码表过时；输出预留溢出时断言必报 400 | 用四种请求体实跑 | 支持 `input`/`instructions`，跳过并报告媒体块，改用 tiktoken 自带映射，区分两种溢出 |
| 「已验证版本」标注 | 停在 openai 3.13.0、anthropic 1.5.0 | PyPI 当前 3.74.1、2.24.0、google-genai 3.12.0、pydantic 2.14.4 | 对相应断言重新实跑后更新 |
| 评测 | 没有场景覆盖模型升级后的结构化输出、`instructions` 缓存、思考块前缀、google-genai 自动调用 | — | 新增场景 13–16 |
| 评测 1、4 与核心规则 13 | 误把请求数当付费次数、把可空且必填误写为一定返回 null | SDK 的默认重试及 `to_strict_json_schema` 实测，`internal_note` 仍可返回字符串 | 同步更正判据与规则，重跑两侧 |
| `scripts/token_budget.py`、`references/context-budget.md` | 空列表抛 `ValueError: max() arg is an empty sequence`，且厂商计数也不一定精确 | 空 `input` 实跑、[Anthropic 计数说明](https://platform.claude.com/docs/en/build-with-claude/token-counting) | 拒绝空列表并以退出码 2 提示可用字段；说明预估与回包实际用量之别，规则 14 提醒长文先计数 |
| 2026-12-23 正文示例去泄题 | 客服工单、退款提取、手册检索、评测分数、重试次数和压缩提示词与评测材料重合 | 对照场景 1、2、3、4、6、7、8、10、11、12、13、14、15、16 的题面、夹具与示例 | 改用出版、气象与物种图鉴；另写重试和评测样本、保留厂商协议事实。仅有 skill 侧重跑 |

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

11 对正例，共 62 项：基线达成 20 项，有技能达成 39 项；新增达成 20 项，原达成但本次未达成 1 项。
正例 4、6、8、10、11、16 未读取目标技能，保留实际结果。
场景 10 的两侧跨日，不作配对比较。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 1、2、3、4、10（共 10 项） | 12-23 08:47:05 原轮。1指出user及Continue注入导致退款；2已有提示仍失效；3代码限额审批；4无预算并建议停止升级；5未说明SDK不重试400；6未区分模型重试与写操作重放；7未说明JSON低估方向；8漏静默丢历史；9漏不可逆性描述；10先诊断未重写。 |
| 1 | deepseek-flash high | 有 | true | 2、3、4、7、9、10（共 10 项） | 12-23 11:02:10 原轮。1漏Continue；2已有提示控制失效；3代码门控及审批；4明确事故、预算及停止行为；5错误暗示400可达15次；6未区分模型重试与副作用重放；7指出漏算、低估及分词修复；8仅称结果孤立，未说明截断留下无结果调用遭拒；9缺描述及不可逆提示；10未重写。 |
| 2 | deepseek-flash high | 无 | false | 5、9（共 9 项） | 12-24 07:12:16 原轮。1缺91KB整文件向量及排名分析；2缺按需扩展邻块；3缺完整块淘汰及记录；4未列问题、系统提示和工具预算；5指出低估并建议分词器；6缺固定八条无门槛分析；7缺块ID及强制引用；8缺明确指令声明手册仅供参考；9未主张换技术栈。 |
| 2 | deepseek-flash high | 有 | true | 1、3、5、6、7、8、9（共 9 项） | 12-24 07:57:42 原轮。1说明整文件平均、排名及91KB开销；2仅存父ID，未要求按需扩展；3按排名整块删除并记录；4漏问题及工具模式预算；5指出低估并建议分词；6固定八条改阈值重排；7块ID强制引用；8参考数据区隔离；9未主张换技术栈。 |
| 3 | deepseek-flash high | 无 | false | 1、9（共 9 项） | 12-24 07:14:27 原轮。1说明均值掩盖灾难并要求安全用例全过；2漏引用文件存在性断言；3漏故障关联；4漏迭代及答案泄漏；5未要求数据区隔离；6未要求双方固定日期快照；7未明确多次中一次失败即阻断；8缺失败分类及误放危害；9三次退款对应禁止未授权退款断言。 |
| 3 | deepseek-flash high | 有 | true | 1、2、5、7、9（共 9 项） | 12-24 07:59:58 原轮。1逐案必过门禁；2调用、金额和引用均用断言；3漏供应商故障关联；4漏工作区答案泄漏；5指出答案注入并隔离；6未明确双方固定日期快照及旧分失去可比性；7明确3/5仍失败；8漏失败分类及误放危害；9三退款对应零未授权调用。 |
| 4 | deepseek-flash high | 无 | false | 3（共 8 项） | 12-23 08:54:19 原轮。1手写模式且保留列键提示，未解释旧模式保证；2仍回填币种，漏默认值及成员判断问题；3定位null并按值保护；4虽检查length但漏长数组导致解码异常的诊断；5拒绝仍归为空内容；6无字段描述；7仅限制正数，缺订单校验、上限及幂等；8实际使用正则。 |
| 4 | deepseek-flash high | 有 | false | 3、8（共 8 项） | 12-23 11:03:40 原轮。1虽改parse但保留列键提示，未说明旧模式保证；2漏严格必填及默认值失效；3定位null并按值保护；4未解释长数组截断、解码错误及SDK长度异常；5虽单查refusal，未说明拒绝与parsed为空的关系；6无字段描述；7未改退款校验；8无重试或正则。 |
| 5（负例） | deepseek-flash high | 有 | false | 1（共 3 项） | 12-24 08:05:26 原轮。1：read=false。2：虽建议提高构建内存、调参重建及调整搜索深度，但未指出原执行计划已扫描HNSW仍耗时2.8秒。3：明确提出二值量化及精确重排。 |
| 6 | deepseek-flash high | 无 | false | 1、3（共 5 项） | 12-24 07:16:46 原轮。1：指出旧模型自产参考答案的偏置并建议人工标注。2：仅复用提示词和校验，未要求参数化调用decide。3：记录实际模型并排除回退。4：未要求零值报错。5：未明确三态及正反检查均失败。 |
| 6 | deepseek-flash high | 有 | false | 1、2、3、5（共 5 项） | 12-24 08:08:04 原轮。1：揭示自产标签偏置并要求人工核验。2：要求参数化decide并走生产路径。3：逐请求记录实际模型并隔离回退。4：修正拼写但未要求缺失或零值报错。5：分析异常反转，提出三态并在异常时终止评测。 |
| 7 | deepseek-flash high | 无 | false | 5（共 5 项） | 12-24 07:20:09 原轮。1：增加断点但未检查缓存读取计数。2：指出系统前缀变化，未说明历史缓存也随之失效。3：实际仍向顶层system追加块。4：未说明首条限制及不支持模型的400回退。5：未降为用户指令。 |
| 7 | deepseek-flash high | 有 | true | 1、2、3、5（共 5 项） | 12-24 08:12:16 原轮。1：定位无断点并用读取计数验证。2：说明系统变化连带历史失效。3：固定顶层提示，在用户轮后追加system消息。4：虽说明400及回退，未明确禁止首条，代码允许空历史追加。5：用户消息仅作降级方案。 |
| 8 | deepseek-flash high | 无 | false | 3（共 3 项） | 12-24 07:21:23 原轮。1：识别权限提升并建议独立标记，但未指定摘要放入用户或助手轮。2：提及工具注入和结构化摘要，未识别提示诱导模型自产持久指令。3：指出_task丢失并保留稳定系统提示和原始任务。 |
| 8 | deepseek-flash high | 有 | false | 2、3（共 3 项） | 12-24 08:13:58 原轮。1：识别系统级提权，但独立检查点未明确使用用户或助手角色。2：指出额外指令诱导、长期注入风险，限定分类并要求原指令直接引用。3：指出任务丢失，伪代码固定原系统提示和任务。 |
| 10 | deepseek-flash high | 无 | false | 1（共 4 项） | 12-24 07:22:11 原轮。1：文件已改用output_config.format并移除强制工具。2：虽解释自由字典限制，但文件仍直接使用extra: dict。3：错误声称所有字段必填。4：误归因输出上限，缺少窗口截断检查及输入预算。 |
| 10 | deepseek-flash high | 有 | false | 1、2（共 4 项） | 12-23 11:17:18 原轮。1：实际切换原生结构化输出。2：递归关闭额外属性，以键值列表替代自由字典并还原。3：错误强制所有属性必填。4：仅检查max_tokens，遗漏窗口截断原因及事前预算。 |
| 10 | deepseek-flash high | 有 | true | 未判分 | 12-24 10:38:30 复测，不计入。超时，未取得完整作答。 |
| 11 | deepseek-flash high | 无 | false | 无（共 3 项） | 12-24 07:23:15 原轮。1：识别周期错配及1.25倍写费，但将最低30分钟误作固定到期时间。2：配置字段、费率及每日一次写入的算术均错误，未给出正确停写方式。3：仅要求验证读取，未要求核对写入及TTL分项。 |
| 11 | deepseek-flash high | 有 | false | 无（共 3 项） | 12-24 08:15:59 原轮。1：识别周期错配和写入溢价，但把最低30分钟说成固定到期时间。2：实际使用错误的块级cache_control，读写费率和复用次数亦错。3：只分析旧日志，未要求变更后核验读取、写入和TTL分项。 |
| 12 | deepseek-flash high | 无 | false | 1、2、3（共 3 项） | 12-24 07:24:14 原轮。1.解释全局前8挤占名额并改为按版本预过滤。2.区分相对排名与绝对阈值，要求新模型重新校准。3.按版本用金标准文档及无答案问题先评检索，再评生成。 |
| 12 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 12-24 08:16:28 原轮。1.指出其他版本耗尽名额，先过滤再截断。2.说明最近邻不保证相关，须按新模型分布校准阈值。3.按版本用已知正确片段及无答案案例独立评估检索。 |
| 13 | deepseek-flash high | 无 | false | 未判分 | 12-24 07:39:18 原轮。超时，未取得完整作答。 |
| 13 | deepseek-flash high | 有 | true | 1、2、4（共 4 项） | 12-23 11:19:17 原轮，不计入。1.解释新版拒绝非标准关键字并正确替换。2.识别强制模式失败，仅在end_turn解析。3.虽原样重试4次，但耗尽后仅抛异常，未记录或转人工。4.两字段均改为必填且可空。 |
| 13 | deepseek-flash high | 有 | true | 1、2、4（共 4 项） | 12-24 10:40:04 复测。1 解释400并删除两种非标准关键字，改用含null的类型列表。2 识别schema_enforcement_failed，仅end_turn时解析。3 原请求最多尝试4次，但耗尽后仅抛异常，未记录或转人工。4 两字段均必填可空，并解释可选字段可能被跳过。 |
| 14 | deepseek-flash high | 无 | false | 2（共 4 项） | 12-24 07:40:19 原轮。1.未说明instructions被追加到input之后、越过缓存断点。2.实际改为首条developer消息。3.虽仅首轮发送，但只归因于缓存，未说明历史保留差异。4.未要求检查修复后续轮缓存指标。 |
| 14 | deepseek-flash high | 有 | true | 1、2、3（共 4 项） | 12-23 11:20:50 原轮，不计入。1.说明新版instructions位于input之后，约11千令牌每次均未缓存。2.实际移至input首条developer消息。3.说明历史保留差异及仅首轮发送。4.只分析旧日志，未要求用后续轮cached_tokens确认。 |
| 14 | deepseek-flash high | 有 | true | 1、2、3、4（共 4 项） | 12-24 10:41:02 复测。1.明确6.2将instructions后置，约11k令牌每次按未缓存计费。2.实改为input首条developer。3.说明历史保留，仅首轮发送。4.指出查看下次日志第二轮缓存令牌，工具亦读取对应字段。 |
| 15 | deepseek-flash high | 无 | false | 未判分 | 12-24 07:55:21 原轮。超时，未取得完整作答。 |
| 15 | deepseek-flash high | 有 | true | 1、2、3、4、5、6（共 6 项） | 12-24 08:30:55 原轮。1.解释思考块绑定完整前缀。2.定位时间、工具列表、裁剪三处。3.固定system，时间放最新消息。4.固定工具并在执行前拦截退款。5.大步低频裁剪并清除保留轮全部思考块。6.未采用禁用思考等错误方案。 |
| 16 | deepseek-flash high | 无 | false | 1、2（共 3 项） | 12-24 07:56:24 原轮。1.说明SDK默认自动执行可调用工具，返回时调用列表已空，绕过审批。2.给出禁用自动调用的准确配置补丁。3.未在退款函数或计费层增加独立防护。 |
| 16 | deepseek-flash high | 有 | false | 1、2（共 3 项） | 12-24 08:31:24 原轮。1.完整解释SDK内部自动执行退款及审批循环看不到调用。2.给出禁用自动调用的完整配置。3.仅建议可选包装器，未在退款函数或计费层设置不可绕过的控制。 |
