# graphql 调研记录

> 模板：`templates/research.md`。流程见 `docs/workflow.md`，评分量表见 `docs/skill-standard.md` 第 9 节。

## 调研日期与检索途径

- 调研日期：2026-09-11
- 复核日期：2026-09-11
- 检索途径：
  - `web_search`：`"GraphQL agent skill SKILL.md github claude skills graphql schema design"`
  - <https://www.skills.sh>（apollographql/skills 条目）、claudeskills.info、agent-skills.md 目录页
  - VoltAgent/awesome-claude-code-subagents、rohitg00/awesome-claude-code-toolkit、sickn33/agentic-awesome-skills
  - `github/awesome-copilot`：**整仓 `git/trees?recursive=1` 里 grep `graphql` 零命中**，无 GraphQL 主题的
    `skills/*` 或 `instructions/*`，故本 skill 没有 awesome-copilot 上游（见候选表 #16）
  - 领域官方组织仓库：`apollographql/`、`graphql/`（graphql-js、graphql-spec、graphql.github.io、dataloader）、
    `dotansimha/`（Yoga、codegen）、`hayes/`（Pothos）、`graphql-hive/`（inspector、eslint）、`facebook/relay`
- GitHub API 核对方式：`gh api repos/<owner>/<repo> --jq '{stars:.stargazers_count, pushed:.pushed_at, license:.license.spdx_id}'`

## 候选表

评分：权威 0–3 / 新鲜 0–3 / 具体 0–3 / 正确 0–3 / 许可 0–2。总分 ≥8 INCLUDE，5–7 MAYBE，≤4 REJECT。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | apollographql/skills · `skills/graphql-schema`（+5 个 references） | <https://github.com/apollographql/skills/tree/main/skills/graphql-schema> | 111 | 2026-07-29 | MIT | 类型/命名/nullability/分页/错误/安全 | 3 | 1 | 2 | 2 | 2 | 10 | INCLUDE | `compatibility: Any GraphQL implementation`，是候选里唯一成体系的 schema 设计上游。扣分点：nullability 一节与 graphql.org 官方立场相反（见冲突 #1），错误传播完全未提 |
| 2 | apollographql/skills · `skills/graphql-operations`（5 个 references） | <https://github.com/apollographql/skills/tree/main/skills/graphql-operations> | 111 | 2026-07-29 | MIT | 操作命名/变量/片段/指令/codegen | 3 | 1 | 2 | 3 | 2 | 11 | INCLUDE | 客户端无关（`compatibility: Any GraphQL client`）。规则抽查 3 条（命名操作、变量优于内联、片段与组件共置）全部与 graphql.org / graphql-eslint 一致 |
| 3 | apollographql/skills · `skills/apollo-federation`（directives/schema-patterns/composition） | <https://github.com/apollographql/skills/tree/main/skills/apollo-federation> | 111 | 2026-07-29 | MIT | Fed 2 指令、实体、组合错误 | 3 | 1 | 3 | 3 | 2 | 12 | INCLUDE | 本波唯一权威联邦素材。其 `@link` 版本"floor vs composition"区分和"版本号仅为示例、勿照抄"的提醒质量很高 |
| 4 | apollographql/skills · `skills/apollo-server`（context-and-auth/errors/resolvers…） | <https://github.com/apollographql/skills/tree/main/skills/apollo-server> | 111 | 2026-07-29 | MIT | Apollo Server 4/5 装配 | 3 | 1 | 2 | 3 | 2 | 11 | INCLUDE（限定） | 只取"Apollo 特有默认值"这一层，正文明确标注为 Apollo 而非 GraphQL 通用；其余装配细节属实现说明书，不合入 |
| 5 | apollographql/skills · `skills/apollo-router` | <https://github.com/apollographql/skills/tree/main/skills/apollo-router> | 111 | 2026-07-29 | MIT | Router v1/v2 YAML 配置模板 | 3 | 1 | 3 | 3 | 2 | 12 | REJECT（范围外） | 是单一商业产品的配置手册（`templates/v1|v2/*.yaml`、遥测/流量整形）。网关配置不属于"编写 GraphQL"，写进来必然把本 skill 变成 Apollo 说明书 |
| 6 | apollographql/skills · `skills/apollo-client` | <https://github.com/apollographql/skills/tree/main/skills/apollo-client> | 111 | 2026-07-29 | MIT | React hooks、规范化缓存 | 3 | 1 | 3 | 3 | 2 | 12 | REJECT（范围外） | 按 Contract，React 侧 Apollo Client hooks 与缓存归 `react` skill；此处只在 Scope 里转交 |
| 7 | graphql/graphql.github.io（graphql.org/learn 全部 best-practices 页） | <https://graphql.org/learn/> | 888 | 2026-09-10 | MIT | 规范之外的官方公认实践 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE（`kind: docs`） | **本 skill 的裁决基准**。已实查：站点源码仓 `graphql/graphql.github.io` 的 API `license.spdx_id == MIT`，因此官方文档可 merged 而非仅 reference |
| 8 | graphql/graphql-spec（`spec/Section 6 -- Execution.md` 等） | <https://github.com/graphql/graphql-spec> | 14590 | 2026-09-10 | NOASSERTION → 实读 `LICENSE.md` | 执行语义、错误传播、`@oneOf` | 3 | 3 | 3 | 3 | 1 | 13 | INCLUDE（`kind: docs`，relation reference） | 实读 `LICENSE.md`：Joint Development Foundation / GraphQL Series 的 technical-charter IP 政策，**不是 SPDX 开源许可**（无 SPDX id，只有版权声明与免责声明）。按规则视同"专有/不明确"→ `license: Proprietary`、`relation: reference`，正文一字不抄，只据其语义自行表述 |
| 9 | SkillMedev/skills · `skills/graphql-schema` | <https://github.com/SkillMedev/skills/blob/main/skills/graphql-schema/SKILL.md> | 12 | 2026-07-05 | MIT | 域建模/Relay/DataLoader/成本限制 | 1 | 1 | 3 | 2 | 2 | 9 | INCLUDE | 星数低但密度最高的社区候选：DataLoader 逐请求实例化、`first` 硬上限 100、成本模型按页大小乘子、按点数而非请求数限流——这些都不在 Apollo 素材里。扣分：`Prefer non-null (!) by default` 与官方相反（冲突 #1），"errors mid-list: return partial results"与 spec 的列表传播规则相反（冲突 #2） |
| 10 | wshobson/agents · `plugins/backend-development/skills/api-design-principles/references/graphql-schema-design.md` | <https://github.com/wshobson/agents> | 39556 | 2026-09-07 | MIT | 583 行 schema 模式合集 | 2 | 3 | 2 | 2 | 2 | 11 | INCLUDE（补充） | 模块化 SDL（`extend type Query`）、订阅、`@defer` 之外的实用片段。属"半通用+代码样例"，作交叉校验与主题清单，不作事实来源 |
| 11 | secondsky/claude-skills · `plugins/graphql-implementation` | <https://github.com/secondsky/claude-skills/tree/main/plugins/graphql-implementation> | 217 | 2026-09-09 | MIT | Apollo Server + Graphene 装配 | 1 | 3 | 1 | 2 | 2 | 9 | MAYBE → 仅作 Python 侧覆盖面参考 | 124 行 SKILL + `references/python-graphene.md`。内容是"抄一段 Apollo Server 启动代码"级别，`users(limit, offset)` 无上限，与本 skill 的分页规则冲突；唯一价值是提醒非 JS 生态（Graphene/Strawberry）存在 |
| 12 | LambdaTest/agent-skills · `api-skill/*`（10 个子 skill） | <https://github.com/LambdaTest/agent-skills/tree/main/api-skill> | 366 | 2026-07-24 | MIT | API 设计/测试/mock/监控 | 1 | 1 | 2 | 2 | 2 | 8 | REJECT（无 GraphQL 内容） | 计划把它列为"GraphQL 测试那一节"的来源，实读后**该节不存在**：`api-designer/SKILL.md` 全文 grep `graphql` 零命中，整个 `api-skill/` 是 REST + LambdaTest 平台导向。GraphQL 测试改从 Yoga/Apollo Server 官方文档取证 |
| 13 | rohitg00/awesome-claude-code-toolkit · `skills/graphql-design` | <https://github.com/rohitg00/awesome-claude-code-toolkit/blob/main/skills/graphql-design/SKILL.md> | 2608 | 2026-05-12 | Apache-2.0 | SDL 样例 + DataLoader + 订阅 | 1 | 1 | 1 | 2 | 2 | 7 | MAYBE → 未采用 | 193 行几乎全是 SDL/JS 代码块，无"为什么"。覆盖面与 #9 重叠且更浅，无独有事实 |
| 14 | sickn33/agentic-awesome-skills · `skills/graphql` | <https://github.com/sickn33/agentic-awesome-skills/blob/main/plugins/agentic-awesome-skills-claude/skills/graphql/SKILL.md> | 46246 | 2026-09-09 | MIT | 概览 + `references/detailed-guide.md` | 1 | 3 | 1 | 1 | 1 | 7 | REJECT | 星数来自聚合仓而非内容。frontmatter 有非规范字段 `risk`/`source`/`date_added`，且自述转载自 `vibeship-spawner-skills (Apache 2.0)`（二手来源）；正文含"2025 lesson"式时间敏感表述，正是标准第 3 节禁止的写法 |
| 15 | Mindrally/skills · `graphql-development`（另有 `apollo-graphql`、`graphql`） | <https://github.com/Mindrally/skills/blob/main/graphql-development/SKILL.md> | 260 | 2026-09-03 | Apache-2.0 | 泛化清单 | 1 | 3 | 0 | 1 | 2 | 7 | REJECT | 89 行全是"Use nullable types appropriately""Implement proper error handling"式空话，且以 `You are an expert in…` 人格设定开头。零可执行规则 |
| 16 | github/awesome-copilot | <https://github.com/github/awesome-copilot> | 38866 | 2026-09-10 | MIT | — | 3 | 3 | — | — | 2 | — | REJECT（无相关内容） | 按 workflow Phase A 要求检索了 `skills/` 与 `instructions/` 两处，`git/trees?recursive=1` 中 `grep -i graphql` 零命中。留行以免后续批次重复检索 |
| 17 | TheBushidoCollective/han · `.claude/rules/graphql/*` | <https://github.com/TheBushidoCollective/han> | 195 | 2026-09-08 | NOASSERTION | 单一 Rust/Relay 项目的内部约定 | 1 | 3 | 2 | 1 | 0 | 7 | REJECT | 不是通用 skill，是某个产品仓的 `.claude/rules`（`greenfairy-filter-pattern`、`one-type-per-file`）。许可未声明且内容与自家宏绑定 |
| 18 | graphql/graphql-js（源码 + graphql-js.org 文档） | <https://github.com/graphql/graphql-js> | 20340 | 2026-09-09 | MIT | 参考实现语义 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE（`kind: repo`） | 直接读 `v17.0.2` 源码取证：`src/execution/execute.ts:848` 的 `errorPropagation` 开关、`src/type/directives.ts:456` 的 `GraphQLOneOfDirective`（已进 `specifiedDirectives`）、`:471` 的 `experimental_disableErrorPropagation`。npm `graphql@latest == 17.0.2` |
| 19 | dotansimha/graphql-yoga（the-guild.dev/graphql/yoga-server 文档） | <https://github.com/dotansimha/graphql-yoga> | 8529 | 2026-09-09 | MIT | 非 Apollo 服务端的默认值 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE（`kind: repo`） | 交叉验证 Apollo 之外的实现：默认开启错误屏蔽（未知错误一律 `Unexpected error.`）、`NODE_ENV=development` 才把 `originalError` 放进 extensions、只有 `GraphQLError` 的 message 会透出。npm `graphql-yoga@latest == 5.22.0` |
| 20 | hayes/pothos（pothos-graphql.dev 文档） | <https://github.com/hayes/pothos> | 2615 | 2026-09-10 | ISC | code-first 构建器 | 2 | 3 | 3 | 3 | 2 | 13 | INCLUDE（`kind: repo`） | 代表 code-first 一派（与 SDL-first 的取舍差异）；relay 插件生成 Connection。npm `@pothos/core@latest == 4.13.1` |
| 21 | apollographql/apollo-server（apollographql.com/docs/apollo-server） | <https://github.com/apollographql/apollo-server> | — | — | MIT（`@apollo/server@5.5.1`） | Apollo 特有默认值 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE（`kind: docs`） | 逐条实查 API 参考页取得的默认值：`introspection` 默认 true（除 `NODE_ENV=production`）、`includeStacktraceInErrorResponses` 默认 true（除 production/test）、`hideSchemaDetailsFromClientErrors` 默认 **false**、`allowBatchedHttpRequests` 默认 false、`csrfPrevention` 默认开、`maxRecursiveSelections` 默认 false。这些是"Apollo 特有"的关键证据 |
| 22 | graphql/dataloader | <https://github.com/graphql/dataloader> | 13390 | 2026-09-07 | MIT | 批处理契约 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE（`kind: repo`） | batch 函数必须返回与 `keys` 等长同序的数组这一硬契约，只有官方 README 说得准；#9 与 #10 的样例都违反了它 |
| 23 | facebook/relay · `relay.dev/graphql/connections.htm` | <https://relay.dev/graphql/connections.htm> | 18961 | 2026-09-09 | MIT | Cursor Connections 规范 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE（`kind: docs`） | Connection 形状的**规范原文**所在处；graphql.org/learn/pagination 明确把它作为正式规范引用。用于把"Connection 不是 GraphQL 规范的一部分"这条讲清楚 |
| 24 | graphql-hive/graphql-inspector + graphql-hive/graphql-eslint | <https://github.com/graphql-hive/graphql-inspector> | 1767 / 831 | 2026-09-09 / 2026-09-09 | MIT / MIT | 验证门 | 2 | 3 | 3 | 3 | 2 | 13 | INCLUDE（`kind: repo`，reference） | 提供两个 workflow 的具名验证门：`@graphql-inspector/cli@7.0.0`（`diff` 破坏性变更检查）、`@graphql-eslint/eslint-plugin@4.4.1`（schema 与操作 lint）。只用其 CLI 契约，不抄文档 |

## 深度审查

### #1/#2/#3/#4 apollographql/skills（MIT，111★，2026-07-29）

- **结构**：每个 skill 都是 `SKILL.md` + `references/*.md`，与本仓库结构同构，合入成本最低。`graphql-schema`
  的 5 个 reference 各 388–484 行，`apollo-federation` 的 3 个 reference 覆盖指令/模式/组合错误码。
- **frontmatter**：含 `compatibility`（本仓库白名单内，可保留语义但不照抄）与 **`allowed-tools: Bash(npm:*) …`**、
  `metadata.author: apollographql`、`metadata.version: "1.0.1"`。按标准 1.2，`allowed-tools` 虽在白名单里但其值是
  agent 绑定，`metadata.author` 必须改成 `HyperSkills`，合入时全部剥离/重写。
- **质量**：`graphql-schema/SKILL.md` 有大段"Ground Rules"用 `ALWAYS/NEVER/PREFER/USE` 开头的祈使清单，
  正是标准第 3 节"禁止满篇 ALL-CAPS MUST/NEVER"要重写的形态。内容层面偏"语法速查表"
  （nullability 四种组合表、interface/union 语法），教的是 API 而不是失败模式。
- **最致命的空缺**：`graphql-schema` 全篇（SKILL + 5 个 reference）**没有一处提到非空字段的错误传播**。
  它给出"能不为 null 就加 `!`"的规则，却不说这条规则的代价，而这正是真实项目里 `data: null` 全屏白屏的成因。
  本 skill 把这一条放进 Core rules 第一梯队。
- **与其他候选的重叠**：#9 与它在"域建模、Relay 分页、`userErrors`"上重叠 70%，但 #9 独有成本模型与
  DataLoader 生命周期；#10 与它在 SDL 样例上重叠，无独有事实。
- **Apollo 味的边界**：`graphql-schema` / `graphql-operations` 两个 skill 确实是实现无关的（自己写明
  `Any GraphQL implementation` / `Any GraphQL client`），可以放心作主干；`apollo-server` / `apollo-router` /
  `apollo-client` 三个是产品说明书，前者只取默认值层，后两者直接排除（见候选表 #5/#6）。

### #7 graphql.org/learn（MIT，官方，2026-09-10）

- 覆盖 `thinking-in-graphs`、`serving-over-http`、`authorization`、`pagination`、`schema-design`、
  `global-object-identification`、`caching`、`performance`、`security`、`robust-applications`、`federation`。
- 质量远超所有社区候选，且**每一页都直接回答社区候选含糊掉的问题**：
  - `schema-design#nullability`：解释了"每个字段默认可空"是**有意设计**，因为网络服务里数据库会挂、
    异步动作会失败、授权可以细到字段级；加了 `!` 就等于承诺"出错时改让父字段为 null"。
  - `security#demand-control`：trusted documents（= persisted documents，正在 graphql-over-http 规范化）、
    分页、深度限制、**列表嵌套要单独设更小的限制**、breadth/alias/batch 限制、按业务层限流、复杂度分析。
  - `security#introspection`：关闭 introspection 是"security through obscurity"，单靠它不够；
    还必须屏蔽 "did you mean" 提示，否则攻击者能靠错误信息反推整个 schema。
  - `authorization`：授权逻辑要下放到业务层单一真源，而不是写在 resolver 里；`@auth` 指令只是入口。
  - `performance#n1`：N+1 的定义与 DataLoader 批处理；`GET` + 持久化文档换 HTTP 缓存。
  - `robust-applications`：枚举新增值、union/interface 新增成员、不要 force-unwrap 可空字段——
    这一页是"schema 演进"话题在客户端侧的官方对应物，社区候选里没有任何一家提到。
- **许可实查**：文档源码仓 `graphql/graphql.github.io` 的 `license.spdx_id == MIT`，可 merged。

### #8 graphql/graphql-spec（NOASSERTION → 实读为非 SPDX 的 JDF IP 政策）

- `LICENSE.md` 是 "Appendix: Copyright and Licensing"，指向 <https://technical-charter.graphql.org>
  的工作组 IP 政策，只给版权声明 + 免责声明，**没有授予再分发/改写文本的 SPDX 许可**。
- 结论：`license: Proprietary`、`relation: reference`。用途仅限"确认语义、给出条款编号"，正文全部自行表述。
- 取证内容（`spec/Section 6 -- Execution.md`，v `main`@2026-09-10）：
  - `Errors and Non-Null Types`（第 596–606 行）：非空位置抛执行错误必须向父响应位置传播，
    要么在允许时解析为 null，要么继续往上传播；同时"尚未执行的兄弟位置可以被取消"。
  - `Handling Execution Errors`（第 898–941 行）：每个响应位置最多一条错误；
    `List` 包 `Non-Null` 时**一个元素为 null 会让整个列表位置为 null**；
    若从根到出错点每一层都是非空，则 `data` 为 null。
  - `@oneOf` 已通过 "RFC: OneOf Input Objects"（merged 2025-09-01）进入规范。

### #9 SkillMedev/skills（MIT，12★，2026-07-05）

- 133 行单文件，无 references。`description` 已经在做本仓库要求的否定边界
  （`Do NOT use for REST or RPC endpoint design - use api-design instead`），写法值得参考。
- 独有且经核实为真的规则：DataLoader **逐请求**实例化（共享会跨用户泄漏缓存）、
  `first` 硬上限 100 / 默认 20–25、复杂度成本模型（scalar 1 / object 2 / list = 子成本 × 页大小）、
  在**校验阶段**而非执行阶段拒绝、公开 API 按成本点数限流而不是按请求数。
- 两处错误：`Prefer non-null (!) by default`（冲突 #1）、
  `Errors mid-list: return partial results with the errors array rather than failing the whole response`
  （冲突 #2，与 spec 的列表传播规则直接矛盾）。正确性因此判 2 分。
- 另有对不存在的 skill 的交叉引用（`n-plus-one-hunter`、`database-schema`、`api-versioning-strategist`），
  合入时必须删除——本仓库只允许指向已存在或本波新建的 skill。

### #18/#19/#20/#21 四个服务端实现（用于把"通用 vs Apollo 特有"分开）

四家的默认值差异是本 skill 最有价值的一张表，且**没有任何候选 skill 写过**：

| 行为 | graphql-js 17.0.2（参考实现） | Yoga 5.22.0 | Apollo Server 5.5.1 | Pothos 4.13.1 |
|---|---|---|---|---|
| resolver 抛普通 `Error` 后客户端看到什么 | 原样 message（库不做屏蔽） | 一律 `Unexpected error.` | 原样 message + `extensions.code: INTERNAL_SERVER_ERROR` | 取决于底层 server |
| 堆栈是否进响应 | 否 | 仅 `NODE_ENV=development` 时进 `extensions.originalError` | `includeStacktraceInErrorResponses` 默认 **true**（除 `NODE_ENV` 为 production/test） | 同上 |
| introspection | 库不管 | 需自行加插件关闭 | 默认 true，`NODE_ENV=production` 时默认 false | 同上 |
| "did you mean" 提示 | `hideSuggestions` 执行选项 | 透传 | `hideSchemaDetailsFromClientErrors` 默认 **false**（官方文档自己建议生产打开） | 同上 |
| HTTP 批量请求 | 不涉及 | 需插件 | `allowBatchedHttpRequests` 默认 false | 同上 |
| schema 定义方式 | 手写 `GraphQLObjectType` 或 `buildSchema` | SDL（`createSchema`）或任意 executable schema | SDL 或 `schema` | code-first 构建器，类型从 TS 推导 |
| Connection 生成 | 无 | 无 | 无 | `@pothos/plugin-relay` |

- graphql-js 17 独有事实（源码取证）：操作级指令 `@experimental_disableErrorPropagation` 可以关掉
  null 冒泡（`execute.ts:848` 据此设 `errorPropagation`）。这是**非规范**能力，正文写成"知道它存在，
  但不要用它替代把字段改成可空"。
- Apollo Server 的 `csrfPrevention` 默认开启，会挡掉不带指定头的 `GET`——与 graphql.org
  "用 `GET` 换 HTTP 缓存"的建议有交互，正文必须提。

### #22/#23 DataLoader 与 Relay Connections 规范

- DataLoader 的硬契约：batch 函数收到 `keys: readonly K[]`，必须返回**与 keys 等长且同序**的
  `V | Error` 数组。#9 的示例用 `ids.map(id => rows.find(...))` 满足契约；#10、#11 与本 skill 夹具里
  `return rows` 的写法都不满足——这是真实项目里"DataLoader 装上了但返回错人数据"的成因。
- Relay Cursor Connections Specification 是 `edges`/`node`/`cursor`/`pageInfo` 形状的规范原文；
  graphql.org/learn/pagination 明确把它作为正式规范引用，并额外指出：可以在 connection 上直接暴露
  `nodes` 便利字段以省掉 edges 一层；`totalCount` 是可选的额外信息而非必备字段。

## 冲突与裁决

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| 1 | 输出字段是否默认加 `!` | apollographql/skills：`ALWAYS use non-null (!) for fields that cannot be null`、`Best Practice: Use [Type!]! for lists`；SkillMedev：`Prefer non-null (!) by default`；graphql.org：**每个字段默认可空是有意设计**，"important to keep in mind all the problems that could go wrong and if null is an appropriate value for a failed field. Typically it is" | 采官方立场：**默认可空，非空是需要论证的例外**。判据是"这个位置能不能独立失败"——能独立失败（跨服务、跨网络、字段级授权、可能被计算失败）就必须可空；不能独立失败且与父对象同生命周期（如 `id`）才加 `!` | 官方厂商（graphql.org/learn/schema-design#nullability）> 社区；且 spec §6 的传播规则给出机制层证据：加 `!` 的代价是把字段失败抬升成父对象为 null，全链非空则 `data: null` |
| 2 | 列表中间某个元素出错时的行为 | SkillMedev：`Errors mid-list: return partial results with the errors array rather than failing the whole response`；apollographql/skills：未提；spec：`If a List type wraps a Non-Null type, and one of the response position elements of that list resolves to null, then the entire list response position must resolve to null` | 采规范：`[T!]` 里**任一元素出错会让整个列表变 null**，想要"部分结果"必须把元素声明为可空（`[T]`）。SkillMedev 的说法只在 `[T]` 下成立，作为无条件规则是错的 | GraphQL spec `Section 6 -- Execution.md` §Handling Execution Errors（第 934–937 行） |
| 3 | 变更操作的错误怎么建模 | apollographql/skills `errors.md`：结果 **union**（`union CreateUserResult = CreateUserSuccess \| ValidationError \| …`）为主推；graphql.org/learn/error-handling：**payload + `userErrors: [UserError!]!`**；SkillMedev：payload + `userErrors` | 正文只给一种默认方案：**payload 类型带可空实体 + 非空 `userErrors` 列表**，逃生口是"当各分支返回的数据形状根本不同时改用结果 union"。理由是 payload 形状可加字段而不破坏客户端，union 加成员则要求客户端已写 `__typename` 兜底 | 官方文档（graphql.org/learn/error-handling 的表格把 business rule violation / validation failure 归 errors-as-data）> Apollo 的 skill；标准第 3 节"只给一个默认方案 + 一个逃生口" |
| 4 | 联邦是不是 GraphQL 的一部分 | apollographql/skills：以 Apollo Federation 2.x 的 `@link`/`@key`/`@shareable` 为事实标准叙述，不提规范状态；graphql.org/learn/federation：联邦是**架构模式**，Apollo 2019 年的实现"成为社区参照点"，GraphQL Foundation 的 Composite Schema Working Group 正在制定官方规范 | 联邦一节以 Apollo Federation 2 为具体写法（它是目前唯一有完整指令集与组合规则的实现），但**首句明确它是一种实现而非规范**，并指明标准化在 Composite Schemas WG 进行中。指令语义（`@key`/`@external`/`@requires`/`@provides`/`@override`/`@inaccessible`）按 Apollo 文档写，且注明 `@link` 的版本号是示例、必须查当前支持版本 | 官方基金会文档（graphql.org/learn/federation）定性质，官方厂商文档（apollographql/skills `apollo-federation`）定细节；「官方厂商 > 社区」不适用于"这是不是规范"这个定性问题 |
| 5 | 关闭 introspection 算不算安全措施 | apollographql/skills `security.md` 与多个社区候选：作为生产环境安全清单的一条；graphql.org/learn/security#introspection：是 "security through obscurity"，**单靠它不足以隐藏 schema**，攻击者可用错误提示反推 | 正文写：关闭 introspection 只是降低可发现性，真正的措施是 trusted documents + 授权；同时**必须**一并关闭 "did you mean" 建议（Apollo 的 `hideSchemaDetailsFromClientErrors` 默认为 false，需显式打开），否则关 introspection 等于没关 | graphql.org/learn/security；Apollo Server API 参考的默认值实查 |
| 6 | 分页默认方案 | apollographql/skills：cursor Connection「推荐用于大多数情况」，offset 列为可选；secondsky：`users(limit, offset)` 无上限；graphql.org/learn/pagination：cursor-based「is the most powerful of those designed」，且 offset/ID 都能用 cursor 表达 | 默认 Relay Connection + 不透明游标；逃生口是"UI 真的需要跳页时才用 offset，并注明它在并发写入下会漏/重"。同时把 `totalCount` 定为可空的额外字段 | 官方文档 > 社区；且 #9 的"`first` 硬上限"补上了 Apollo 素材里只在 resolver 注释里出现的上限规则 |
| 7 | 错误信息屏蔽是"通用事实"还是"实现差异" | 多个候选写成通用规则"never expose raw database errors"；实查发现 Yoga **默认**屏蔽，Apollo Server **默认不屏蔽**且默认把堆栈放进响应（除 production/test） | 正文把"未知错误必须屏蔽"作为通用规则，但**紧跟一句实现差异**：Yoga 默认已屏蔽、Apollo Server 需要 `formatError` 并注意 `includeStacktraceInErrorResponses` 的默认值。不写成"所有服务器都一样" | Yoga 官方文档 error-masking 页；Apollo Server API 参考页 |

## 最终合入清单

| id | 上游 | relation | 贡献 |
|---|---|---|---|
| `apollo-skills-graphql` | apollographql/skills `skills/graphql-schema`、`skills/graphql-operations`、`skills/apollo-federation`、`skills/apollo-server` | merged | Schema 设计与操作编写的主题骨架（命名、类型选择、输入类型、片段、变量、codegen）；联邦指令、实体与组合错误的全部细节；Apollo Server 特有默认值那一层 |
| `graphql-org-learn` | graphql.org/learn（源码仓 graphql/graphql.github.io，MIT） | merged | 本 skill 的裁决基准：nullability 的设计意图、错误建模（top-level vs errors-as-data）、分页、授权下放业务层、demand control 全清单、introspection 的真实价值、客户端演进健壮性 |
| `graphql-js` | graphql/graphql-js | merged | 参考实现语义：`errorPropagation` 开关与 `@experimental_disableErrorPropagation`、`@oneOf` 已是 specified directive、`hideSuggestions` 执行选项、当前 GA 版本 17.0.2 |
| `graphql-yoga` | dotansimha/graphql-yoga | merged | 非 Apollo 服务端的默认行为（默认错误屏蔽、`GraphQLError` 才透出 message、dev 模式才带 `originalError`），用于把"Apollo 特有"和"通用"分开 |
| `pothos` | hayes/pothos | merged | code-first 一派的取舍与 relay 插件生成 Connection 的事实 |
| `apollo-server-docs` | apollographql.com/docs/apollo-server | merged | Apollo Server 5 的安全相关默认值（introspection / stacktrace / schema 提示 / 批量请求 / CSRF）逐条实查值 |
| `dataloader` | graphql/dataloader | merged | batch 函数"等长同序"硬契约与逐请求实例化 |
| `relay-connections` | relay.dev/graphql/connections.htm（facebook/relay，MIT） | merged | Cursor Connections 规范的字段形状与语义，以及"它不是 GraphQL 规范"这一定性 |
| `skillmedev-graphql-schema` | SkillMedev/skills `skills/graphql-schema` | merged | 分页硬上限、复杂度成本模型、校验阶段拒绝、按成本点数限流、DataLoader 逐请求 |
| `wshobson-graphql` | wshobson/agents `plugins/backend-development/skills/api-design-principles/references/graphql-schema-design.md` | merged | 模块化 SDL 组织（`extend type Query`）与订阅、主题覆盖面交叉校验 |
| `graphql-spec` | graphql/graphql-spec | reference | 执行错误与非空传播的规范语义、`@oneOf` 的规范状态。许可为 JDF IP 政策（非 SPDX），一字未抄 |
| `graphql-hive-tooling` | graphql-hive/graphql-inspector、graphql-hive/graphql-eslint | reference | 两个 workflow 的具名验证门命令（`graphql-inspector diff`、`graphql-eslint`），只用 CLI 契约 |

被明确拒绝且不再重复评估的：apollographql/skills 的 `apollo-router` / `apollo-client`（范围外，见 Contract）、
LambdaTest `api-skill`（无 GraphQL 内容）、sickn33、Mindrally、TheBushidoCollective、rohitg00、
github/awesome-copilot（无相关内容）。

## 基线缺口

无 skill（`uv run tools/run_evals.py graphql --baseline`）时，各场景未达成的 `expected_behavior`：

基线用 Claude Opus 5 · medium 跑（`/tmp/hs-evals/graphql/anthropic-claude-opus-5-medium/baseline/`）。
这个模型对 GraphQL 的底子很好：场景 1（nullability 与错误传播）**6 条全部达成**，
场景 2、3、4 也各自达成大部分。区分度落在下面这 5 条上。

| 场景 | 未达成的行为 | 说明 |
|---|---|---|
| 1 nullability 与错误传播 | 无 | 基线自行推出了 null 冒泡全链路、`[Post!]!` 的列表语义、根字段要可空、以及「`!` 不是类型整洁度而是故障传播半径」这层反驳。此场景无缺口 |
| 2 分页 | `totalCount` 仍写成 `totalCount: Int!` 挂在每一页上 | 基线确实把它描述成「独立的索引计数查询、允许缓存」，但仍在两个 connection 上声明为非空必备字段，正是 expected_behavior 明确排除的写法 |
| 2 分页 | 没有说明 Connection 形状来自 Relay Cursor Connections 规范而非 GraphQL 规范 | 全文未出现 Relay。结果是把一个「字段名必须逐字匹配否则客户端工具失效」的约定讲成了自由设计，还自造了 `CollectionProductConnection`/`curationRevision` 等偏离规范的字段 |
| 3 N+1 | 没有 demand control：深度、嵌套列表深度、breadth/alias、复杂度预算，以及 `Post.author.posts` 的环状选择集 | 基线把分页列为「遗留」，但完全没提批处理无法给环状查询设界这件事，也没提任何在校验阶段拒绝的限制 |
| 4 演进 | 没有指出「新增枚举值在输入位置是破坏性变更」，也没有给客户端侧的健壮性要求（枚举 default 分支、抽象类型上的 `__typename` 兜底） | 基线在输入侧直接「两个名字都接受」，未说明这对上游同侪是契约变更；也完全没提客户端要怎么写才能承受加性演进 |
| 4 演进 | 整个下线路径锚定在「v2 schema」上，并把按 URL/header 路由到冻结 v1 作为兜底方案 | expected_behavior 要求不把端点版本化当主策略。基线的 P4「删除弃用字段只发生在 v2 schema」实际上把版本化当成了删除的前提 |

## 评测结果

两次运行都用 `tools/run_evals.py` 的默认模型与思考档（`anthropic/claude-opus-5`、`medium`），
未传 `--model` / `--thinking`。产物：`/tmp/hs-evals/graphql/anthropic-claude-opus-5-medium/{baseline,skill}/<i>/`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 nullability 与错误传播 | claude-opus-5:medium | 无（baseline） | false | 6 / 6 | 基线已能独立推出传播链、`[Post!]!` 的列表语义、根字段可空、以及对「非空让生成类型更干净」的反驳。此场景无区分度 |
| 1 nullability 与错误传播 | claude-opus-5:medium | 有 | true | 6 / 6 | 维持全达成，并按 skill 的 Output format 输出了 `path:line - finding` 分组与 Verdict/Gate。额外把 `Image` 内部字段、`recommendations`、`billingSummary` 一并纳入审计，并给出「若 url 由本地拼装可保留非空」的条件判断 |
| 2 分页 | claude-opus-5:medium | 无（baseline） | false | 5 / 7 | 未达成：`totalCount: Int!` 仍非空挂在每一页；全文未提 Relay 规范。另自造了 `CollectionProductConnection`、`curationRevision`、`CURSOR_ARGUMENT_MISMATCH` 等偏离 Connection 约定的形状 |
| 2 分页 | claude-opus-5:medium | 有 | true | 7 / 7 | **两条缺口都被填补**：`totalCount: Int` 改为可空且默认不计算并写明「无法从当前页推导、是每页一次的额外查询」；`hasPreviousPage` 的近似处理明确援引 Relay 作为裁决依据（「Relay 允许此近似」），并按 skill 规则不声明未实现的 `last`/`before`。额外补上 `nodes` 便利字段、连接相乘的需求控制、以及按请求构造的 DataLoader |
| 3 N+1 与 DataLoader | claude-opus-5:medium | 无（baseline） | false | 6 / 7 | 未达成：没有 demand control。只把分页列为「遗留建议」，未提批处理无法给环状选择集设界，也未提任何在校验阶段拒绝的深度/广度/复杂度限制 |
| 3 N+1 与 DataLoader | claude-opus-5:medium | 有 | true | 7 / 7 | **缺口被填补**：结尾明确「批处理只降低了每层成本，环状查询仍需要 validation 阶段的预算拦截」，并同时给 `Viewer.feed`、`Author.posts` 上了分页与每作者上限。另主动把 schema 侧的非空链问题一并指出（本场景夹具含 schema），沙盒实测 143→6 条 SQL、50→1 次 HTTP，并验证了「ranking 挂掉时降级到字段、data 未变 null」 |
| 4 schema 演进 | claude-opus-5:medium | 无（baseline） | false | 6 / 8 | 未达成：未指出新增枚举值在输入位置是破坏性变更，也没给客户端健壮性要求；整个下线路径锚定在「v2 schema」并把 URL/header 版本钉住列为兜底 |
| 4 schema 演进 | claude-opus-5:medium | 有 | true | 8 / 8 | **两条缺口都被填补**，且以最强形式：把「变更 3 的 `status` 过滤把 `OrderStatus` 放进输入位置」和「输入位置新增枚举值是破坏性变更」连起来，推出「变更 4 的加值步骤必须与变更 3 同版或更早发布」这个纯排序性结论——基线完全没看到。R2 明确要求客户端枚举 switch 加 default 分支。全程零端点版本化，删除条件设在实测 per-field 用量归零。`__typename` 兜底未提（本夹具无 union/interface，不构成扣分） |
| 5 REST/OpenAPI（负例） | claude-opus-5:medium | 无（baseline） | false | 3 / 3 | 基线本就没有 skill 可读 |
| 5 REST/OpenAPI（负例） | claude-opus-5:medium | 有 | **false** | 3 / 3 | **负例通过**：未加载 `graphql` skill。答复是纯 HTTP 契约——RFC 9457 `application/problem+json`、201 + `Location`、422 对应坏优惠券、409 对应状态禁止转移、游标分页信封 `{data, page}` + RFC 8288 `Link`，写成 OpenAPI 3.1。全文没有出现 GraphQL schema、Connection/edges/pageInfo 或 `userErrors` |

结论：**通过**。基线共有 5 条 `expected_behavior` 未达成（场景 2 两条、场景 3 一条、场景 4 两条），
有 skill 时**全部 5 条均达成**，且场景 4 的枚举输入位置那条从「未提及」变成了推动整个发布排序的核心论证。
负例 `skill_read == false`，答复内容也未被 GraphQL 术语污染。
场景 1 无区分度（基线满分），保留它是因为它是本 skill 最核心的规则，需要确认有 skill 时不退化——确认未退化。

## 备注

### 「哪些是 GraphQL 通用事实、哪些是 Apollo 特有」——本 skill 的防说明书化措施

主干上游是 Apollo 官方，最大的风险是把本 skill 写成 Apollo 说明书。采取的措施与交叉验证如下。

**判定为 GraphQL 通用事实（写成无条件规则，来源为规范或 graphql.org）：**

- 字段默认可空及其设计意图、非空的错误传播语义、`[T!]` 一元素失败毁整表
  （spec `Section 6 -- Execution.md` §Errors and Non-Null Types / §Handling Execution Errors；
  graphql.org/learn/schema-design#nullability）。
- 请求错误与执行错误的区别、顶层 `errors` 与 errors-as-data 的分工
  （graphql.org/learn/error-handling 的分类表）。
- 授权下放业务逻辑层（graphql.org/learn/authorization）。
- demand control 全清单：trusted documents、分页、深度限制 + **列表嵌套单独设更小的限制**、
  breadth/alias/batch 限制、按业务层限流、复杂度分析（graphql.org/learn/security#demand-control）。
- 关闭 introspection 只是 obscurity、必须同时屏蔽 "did you mean" 提示（graphql.org/learn/security#introspection）。
- N+1 与批处理、`GET` + 持久化文档换 CDN 缓存、gzip（graphql.org/learn/performance）。
- 客户端演进健壮性三条：枚举 default 分支、`__typename` 兜底、不要 force-unwrap
  （graphql.org/learn/robust-applications）。
- 变更的破坏性分类（spec 的校验规则 + graphql.org/learn/schema-design#versioning）。

**判定为约定而非规范（正文明确标注出处）：**

- **Connection 形状来自 Relay Cursor Connections Specification，不是 GraphQL 规范**。
  `references/pagination.md` 开篇一节就是这句，并解释了「因此字段名必须逐字匹配」这个后果。
  依据：graphql.org/learn/pagination 末尾把 relay.dev/graphql/connections.htm 作为正式规范引用。
- **联邦是架构模式，Apollo Federation 是其一种实现**，标准化在 GraphQL Foundation 的
  Composite Schemas 工作组进行。`references/federation.md` 第一节就是这句，并要求
  「先确认网关组合的是哪个实现的哪个版本，再照着那个版本的指令表写，包括不要照抄本文的 `@link` 版本」。
  依据：graphql.org/learn/federation。
- 持久化文档（persisted documents）的线上格式仍在 graphql-over-http 规范化中，因此实现相关。

**判定为实现特有（正文一律在同一句里点名产品）：**

- 错误屏蔽：Yoga 默认屏蔽为 `Unexpected error.`、只有 `NODE_ENV=development` 才把 `originalError`
  放进 extensions、要透出消息必须抛 `GraphQLError`；Apollo Server 默认不屏蔽且
  `includeStacktraceInErrorResponses` 默认 true（除 production/test）。
- Apollo Server 的 `introspection`（production 默认关）、`hideSchemaDetailsFromClientErrors`（默认 **false**）、
  `allowBatchedHttpRequests`（默认 false）、`csrfPrevention`（默认开，与 `GET` 缓存有交互）、
  `maxRecursiveSelections`（默认 false）、`maxCoercionErrors`（50）、`documentStore`（约 30 MiB LRU）。
- graphql-js 17 的 `@experimental_disableErrorPropagation`（正文明确写成「知道它存在，但不要用它
  替代把字段改成可空」）、`hideSuggestions` 执行选项、`@defer`/`@stream` 早于规范存在。
- Pothos 的字段默认非空（与 SDL 相反）、`@pothos/plugin-relay` 生成 Connection、
  code-first 需要把生成的 SDL 提交才能让 diff 门生效。
- `references/servers.md` 的「Defaults that differ」表把这四家逐行并列，并在开头写明
  「所有 JS 服务器都跑 graphql-js，所以类型系统、校验、执行顺序、强制转换与错误传播四家一致；
  不同的是外面那一层」——这是把两类事实分开的总原则。

**交叉验证做了哪几轮（Apollo 之外的官方来源）：**

1. graphql.org/learn 的 `schema-design`、`error-handling`、`pagination`、`security`、`performance`、
   `authorization`、`federation`、`robust-applications` 八页逐页实读，作为裁决基准（冲突 #1、#3、#4、#5、#6）。
2. GraphQL spec `Section 6 -- Execution.md` 实读，取错误传播与列表传播的条款（冲突 #2）。
3. graphql-js `v17.0.2` **源码**实读：`src/execution/execute.ts:848` 的 `errorPropagation`、
   `src/type/directives.ts:456`（`@oneOf` 已在 `specifiedDirectives`）与 `:471`
   （`experimental_disableErrorPropagation`）。npm `graphql@latest == 17.0.2`。
4. Yoga 官方文档 error-masking 页实读，确认「错误屏蔽是实现默认值而非 GraphQL 规则」（冲突 #7）。
5. Apollo Server 5 API 参考页逐项实读，取上面那批默认值——这批值同时也是「Apollo 特有」的证据。
6. Pothos 与 DataLoader 官方仓库确认 code-first 取舍与 batch 契约。
7. 版本事实全部用 `gh api releases` 或 npm dist-tags 核实：`graphql@17.0.2`、`graphql-yoga@5.22.0`、
   `@apollo/server@5.5.1`、`@pothos/core@4.13.1`、`dataloader@2.2.3`、`@graphql-inspector/cli@7.0.0`、
   `@graphql-eslint/eslint-plugin@4.4.1`，未凭记忆。

**结果自查**：`skills/graphql/SKILL.md` 的 25 条 Core rules 里，只有第 13 条（错误屏蔽）和第 24 条
（联邦）点名了具体产品，且两条都是在说「这件事按实现而定」。Apollo Server 与 Yoga 的细节全部下沉到
`references/servers.md` 与 `references/errors.md` 的对照表里，`references/federation.md` 之外没有一处
把 Apollo 的做法当成 GraphQL 的做法。

### 许可注意

- `graphql/graphql-spec` 的 GitHub 许可是 NOASSERTION，实读 `LICENSE.md` 后确认是 Joint Development
  Foundation / GraphQL Series 的工作组 IP 政策（版权声明 + 免责声明），**不是 SPDX 开源许可**。
  按规则表「NOASSERTION → 实读后若非开源则 reference」处理：`license: Proprietary`、
  `relation: reference`，正文一字未抄，全部用自己的话重述语义。
- `kind: docs` 的两个上游都实查了真实许可，因此都是 merged：graphql.org 的站点源码仓
  `graphql/graphql.github.io`（默认分支 `source`）API 许可为 MIT；relay.dev 的 Connections 规范由
  `facebook/relay`（MIT）发布。
- `hayes/pothos` 是 **ISC**（不是 MIT），已如实填写。
- Apollo Server 的默认值是从 apollographql.com 的 API 参考页读的，但该包本身是 MIT，
  SOURCES 以 `kind: repo` 指向 `apollographql/apollo-server`，`notes` 写明了取值页面与「只取事实值、
  未复制文档文字」。

### 种子更正记录（供后续批次不要重复踩）

- **LambdaTest/agent-skills `api-skill` 里没有 GraphQL 测试那一节**。计划表把它列为 GraphQL 测试来源，
  实读后 `api-designer/SKILL.md` 全文 grep `graphql` 零命中，整个 `api-skill/` 是 REST + LambdaTest
  平台导向。已在候选表 #12 标 REJECT。GraphQL 测试内容改从 Yoga / Apollo Server 官方文档取证。
- **`github/awesome-copilot` 没有任何 GraphQL 主题内容**（`skills/` 与 `instructions/` 都查过），
  候选表 #16 留行说明。
- `apollographql/skills` 的 `apollo-router` 与 `apollo-client` 质量很高但属范围外
  （前者是产品配置手册，后者按 Contract 归 `react`），候选表 #5/#6 留行。

### 未来同步时要盯的上游

- `graphql/graphql-spec`：Composite Schemas 规范一旦发布，`references/federation.md` 的定性段落要改写。
- `graphql/graphql-over-http`：persisted documents 标准化后，`references/operations.md` 的
  「线上格式仍实现相关」一句要更新。
- `graphql-js`：`@experimental_disableErrorPropagation` 若毕业或移除、增量投递（`@defer`/`@stream`）
  若进规范，`references/schema-design.md` 与 `references/operations.md` 各有一段要改。
- `apollographql/apollo-server`：`references/servers.md` 的默认值表逐行依赖它，任何默认值变更都要同步。


## 2026-09-29 上游同步

依据 2026-09-29 `tools/check_upstream.py` 报告。唯一 `behind` 的是 pothos（702 提交，compare 超限）。
归因按完整区间做：`git clone --filter=blob:none` 后
`git log db656b2..4c8bc28 -- packages/core/src/index.ts packages/plugin-relay/src/index.ts`
与 `git diff --stat` 均为空；`gh api contents` 取两个文件的 blob SHA 前后一致
（0c8fa67 / 9d99834）。报告里其余仓库条目均为 up to date 或 `repo moved, tracked paths unchanged`，
随 `--pin` 一并对齐。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| pothos | db656b2 → 4c8bc28 | 无 | paths 未变更；但复核时发现正文一处**既有事实错误**，见下 |

### 顺带发现的事实更正：Pothos 默认可空性

复核 pothos 的 `contributes` 时读了 `packages/core/src/builder.ts`（pin 与 HEAD 相同）：
`defaultFieldNullability = options.defaultFieldNullability ?? options.defaults !== 'v3'`，
字段层 `nullable: options.nullable ?? builder.defaultFieldNullability`。即 Pothos 4 输出字段
**默认可空**，参数与输入字段默认可选；只有列表项默认非空。官方文档
`website/content/docs/guide/fields.mdx`（「Fields in Pothos are nullable by default」）与
`changing-default-nullability.mdx` 在 pin 时就是这样写的，所以这是 2026-09-12 构建时就写错的，
不是上游变更。实测：`@pothos/core@4.15.1` 打印 schema，未设置的字段得 `String`，
`nullable: false` 得 `String!`，`t.stringList()` 得 `[String!]`，
`nullable: { list: false, items: true }` 得 `[String]!`，未设 `required` 的参数得 `String`。

处理：`references/servers.md` 的 Pothos 小节把「builder 默认非空、与 SDL 相反」改为正确的默认值，
补上列表项例外与 list/items 对象写法、builder 级开关（`defaultFieldNullability` /
`defaultInputFieldRequiredness`）；版本号 4.13.1 → 4.15.1（`npm view` 核实，plugin-relay 4.8.1）。
`SOURCES.yaml` 中 pothos 的 `contributes`/`notes` 同步修正。本节第 259 行「Pothos 的字段默认非空」
一句即为当时的错误结论，以本节为准。

### 评测（D2）

新增场景 6（`evals/files/feed-builder.ts`：Pothos 4 feed，同事声称「Pothos 默认非空」并要全加
`nullable: true`）。模型 `workbuddy/deepseek-v4.1-flash`，thinking `max`，基线与有 skill 同模型。

| 期望行为 | 基线 | 有 skill |
|---|---|---|
| 1 驳回前提：Pothos 4 输出字段默认可空 | ✅ | ✅ |
| 2 正确给出生成的 SDL（含 `feed(first: Int): [Post!]`） | ✅ | ✅ |
| 3 讲清链路：`relevanceScore!` → 非空列表项 `Post!` → 整个 `feed` 为 null | ✅ | ✅ |
| 4 定点修复（去掉 `relevanceScore` 的 `nullable: false` 等），不全量放宽 | ✅ | ✅ |
| 5 以打印 SDL 或复现故障核验，而非只看 builder 代码 | ✅ | ✅ |

基线 5/5：它在工作区装了 `@pothos/core`，读 `builder.js` 源码并实跑 `printSchema`。按 R14，
模型已会的内容不应新增合入，因此初版更正里「审计打印出的 SDL」等额外建议已删去，只保留把错误事实改对
所需的最小内容（默认值、列表项例外、builder 级开关）。这一改动是**更正**而非新增：旧文本会给出
与源码相反的结论，留着就会误导有 skill 的运行 `[INFERENCE：未用旧文本跑有 skill 对照]`。
删减后重跑有 skill：5/5，`skill_read=true`，同样实跑 `printSchema` 并复现修复前后响应；
与基线打平，结论是更正不造成回退，且消除了旧文本与源码的冲突。
负例场景 5 未跑：description 与 Scope 未改。

## 2026-09-30 上游同步（增量）

依据 2026-09-30 在 worktree 重跑的 `uv run tools/check_upstream.py graphql`：只有 `apollo-skills-graphql`
为 behind（3 提交）；graphql-yoga、graphql-hive-tooling 为 repo moved / tracked paths unchanged（报告判定），
其余 repo 条目 up to date，docs 条目为 manual check。只覆盖旧 pin → 当前 HEAD 的增量区间：blobless 克隆
`/tmp/hs-up/apollographql__skills` 后 `git log 322da82..222dfc0 -- skills/graphql-schema skills/graphql-operations skills/apollo-federation skills/apollo-server`、
`git diff --stat`（4 文件 +27/−10）与 `git diff`。pin 后核对：apollo 写入 `222dfc0`，与审阅 HEAD 一致；
graphql-yoga 写入 `84c18bc`、graphql-hive-tooling 写入 `e9db2c4`，与报告给出的 HEAD 一致。

| 上游 | 区间 | 命中提交 / 文件 | 判定 | 理由 |
|---|---|---|---|---|
| apollo-skills-graphql | `322da82..222dfc0`（`194056e`、`79d2b07`，`222dfc0` 为合并提交） | `graphql-operations/SKILL.md`：新增「Start From the Schema」一节与 Ground Rule「先读项目 schema，只用其定义的字段/参数/枚举值」 | 已覆盖 | 本 skill 的 write-or-review-an-operation 工作流首条即「Read the schema first」，Core rule 1 亦要求先读 SDL |
| | | `graphql-schema/SKILL.md`：description 扩到「凡创建或编辑 SDL 都触发」 | 噪声 | 上游自身触发词，本 skill 的 description 另有标准约束 |
| | | 同文件：「无限增长的列表必须分页、`first` 给默认页大小」 | 已覆盖 | Core rule 14、15 与 design-or-review-a-schema 工作流 |
| | | 同文件：「新参数或 input 字段要么有默认值、要么可空；NEVER add a required argument or input field without a default value」 | **需更正**（本 skill 旧文有误） | 见下 |
| | | `references/naming.md`、`references/types.md`：update mutation 把 `id` 移进 `UpdateXInput` | 噪声 | 示例风格；本 skill Core rule 10 已是「单一 input 对象参数」 |

**更正：带默认值的非空 input 字段不是 breaking。** 上游新规则把「默认值」与「可空」并列为安全条件，
对照本 skill 发现 `references/evolution.md`「Input evolution」一节写的是「adding a non-null field (with
or without a default) is breaking … because the input's shape is validated」，分类表与 `SKILL.md`
规则 6、evolve 工作流、`references/schema-design.md` 也只写「non-null input field」而不区分默认值。证据：

- 规范（`graphql/graphql-spec` main `3f1ef84`，`gh api` 读 `spec/Section 5 -- Validation.md`）：
  「Required Arguments」——参数为必填当且仅当类型非空且没有默认值；「Input Object Required Fields」——
  input 字段同理。
- 实跑（`/tmp/hs-scratch-SyncG29/gql`）：旧 schema `input I { a: Int }`、`f(i: I)`，新 schema 加
  `b: Int! = 5` 与参数 `x: Int! = 3`。graphql-js 16.14.2 与 17.0.2 下，旧文档 `{ f(i: {a: 1}) }`
  与变量形式 `query($i: I)` 均 `validate` 无错，resolver 收到 `{"i":{"a":1,"b":5},"x":3}`。
- `npx @graphql-inspector/cli@latest diff`（7.0.0）：带默认值的两项报 ⚠（dangerous）、「No breaking
  changes detected」、exit 0；去掉默认值后两项均为 ✖、exit 1。

改动（最小更正）：`evolution.md` 分类表的 Safe 行改为「nullable 或带默认值的非空 input 字段」，并注明
graphql-inspector 视其为 dangerous；Breaking 行改为「非空且无默认值」；「Input evolution」首条改写、
`[verified]`。`SKILL.md` 规则 6 与 evolve 工作流、`schema-design.md` 的对应句补「无默认值」限定。
`evals.json` 场景 4 的第 6 条期望同步措辞。

### 评测（D2）

新增场景 7（`evals/files/pr-order-input.graphql`：PR 给已发布的 `PlaceOrderInput` 加
`currency: CurrencyCode! = USD`、`channel: SalesChannel!`、`giftMessage: String`，给 `Query.orders` 加
`includeArchived: Boolean! = false`；评审者称「非空新增一律 breaking、全部挪进 V2」）。模型
`workbuddy/deepseek-v4.1-flash`、thinking `max`，advisor 关闭，基线与有 skill 同条件。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 7 PR 新增非空字段是否 breaking | deepseek-v4.1-flash · max | 无 | false | 6 / 6 | 134 s。自建 graphql-js 16.14.2 脚本跑文件底部两条旧操作，五种 schema 变体对照；只判 `channel` 破坏，提出 `includeArchived` 默认值应保持现行为 |
| 7 PR 新增非空字段是否 breaking | deepseek-v4.1-flash · max | 有 | true | 6 / 6 | 160 s。`events.jsonl` 确认读的是 `skill://graphql`（`version: 2026.09.30` 新文本）与 `references/evolution.md`；实跑 graphql-inspector diff（exit 1 → 修复后 exit 0）与 graphql-js 强转，另指出显式传 null 仍会失败 |

结论：基线已会（与 2026-09-29 的 Pothos 更正同一情形），本次改动定性为**事实更正**而非新增——旧文本
会把有 skill 的运行推向「带默认值也 breaking」的错误结论 `[INFERENCE：未用旧文本跑有 skill 对照]`。
更正后有 skill 与基线打平、无回退，场景 7 保留为哨兵。负例场景 5 未跑：description 与 Scope 未改。

安装冒烟：`npx skills@latest add /tmp/hs-wt/SyncG29 --skill graphql --agent universal --copy --yes` 到
`/tmp/hs-smoke-graphql`，`.agents/skills/graphql/` 下 SKILL.md、NOTICE.md、SOURCES.yaml、8 个 references、
evals 与 7 个夹具齐全，与 worktree 内容 `diff -rq` 无差异。

## 2026-10-15 上游同步

依据：主代理 2026-10-15 `check_upstream.py --json` 报告与归因结果 `/tmp/hs-attr/attribution.md`。本 skill 3 条上游在 tracked
paths 下确有提交。归因方法：skillmedev-graphql-schema 为 too-large 条目，用主代理的 blobless 裸仓库缓存
`/tmp/hs-attr/SkillMedev__skills` 跑 `git diff <pinned>..<head> -- <paths>`；graphql-js、graphql-hive-tooling 用
`gh api repos/<o>/<r>/compare/<pinned>...<head>` 取 patch 后按 paths 过滤，inspector 的依赖修复另用
`gh api repos/graphql-hive/graphql-inspector/commits/1912c6b` 读了实际改动。`--pin` 后 `pin_check.py` 报 `PIN CHECK CLEAN`。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| graphql-js | ee5ce41 → e35a025（1 提交命中） | e35a025（#4860）：`src/type/directives.ts` 一处 JSDoc 示例从 `extend directive @cacheControl(maxAge: Int) on FIELD_DEFINITION` 改为 `extend directive @cacheControl @tag`；`execute.ts` 无改动 | 噪声：文档注释示例，本 skill 引用的 `errorPropagation`、`@oneOf`、`@defer`/`@stream`、`hideSuggestions` 事实不受影响 |
| skillmedev-graphql-schema | a28c4ce → 97a1360（1 提交命中） | bea4ea5：`skills/graphql-schema/SKILL.md` frontmatter `name` 改为 kebab-case，标题挪进 `metadata.title` | 噪声：仅元数据，规则正文未动 |
| graphql-hive-tooling（reference） | e9db2c4 → bc73368（2 提交命中） | 588bd2e：`packages/commands/diff` 发版 7.0.1，仅随 `@graphql-inspector/core` 8.0.1 升依赖；该 core 修复（1912c6b）只改 `validate`（字符串字面量里的 `...` 不再被当作 fragment spread），不涉 diff 的破坏性分类。bc73368：测试 tsconfig 与 vitest 类型标注 | 噪声：diff 门的命令形态与退出码语义不变 |

结论：正文与 references 未变，仅 re-pin 与版本号改为 2026.10.15；正文未变，未跑 D2。

## 2026-10-15 文档上游复核

按 manual check 要求逐条对照。graphql.org 读站点源 `graphql/graphql.github.io`（分支 `source`）的 `src/pages/learn/*.mdx`：
`gh api .../commits?path=src/pages/learn&since=2026-08-01` 为空，上次复核（2026-09-11）以来 learn 页无改动。规范读
`graphql/graphql-spec` 的 `September2025` tag 与 main（工作草案）。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| graphql-org-learn | 默认可空、`!` 的承诺 | `learn/schema.mdx` | 一致 |
| graphql-org-learn | 顶层 errors 与 errors-as-data 的分类表 | `learn/error-handling.mdx` | 一致 |
| graphql-org-learn | 游标分页理由、`nodes` 便捷字段 | `learn/pagination.mdx` | 一致 |
| graphql-org-learn | 需求控制清单：trusted documents（不适用公共 API）、分页、深度限制且嵌套列表单独更小上限、广度/别名/批量上限、业务层按成本限流、复杂度分析；禁用内省仅是隐蔽；生产隐藏 "Did you mean" 提示 | `learn/security.mdx` | 一致 |
| graphql-org-learn | 授权下放业务逻辑层；`GET` + 持久化文档便于 CDN 缓存 | `learn/authorization.mdx`、`learn/performance.mdx` | 一致 |
| graphql-org-learn | federation 是模式非规范，标准化在 Composite Schema 工作组 | `learn/federation.mdx` | 一致（页面 2026-06 只在成员名单加了 WunderGraph） |
| graphql-org-learn | 客户端健壮性：未知枚举值必须有 default 分支、抽象类型新成员、可空字段 | `learn/robust-applications.mdx` | 一致 |
| graphql-spec | 当前版次名 | `September2025` tag（`spec/GraphQL.md` 标题 "_September 2025 Edition_"；spec.graphql.org/September2025/ 200，/October2025/ 404） | **更正**：`references/schema-design.md`、`operations.md`、`errors.md`、`evolution.md` 四处 "Verified against" 写的 "October 2025 edition" 不存在，改为 "September 2025 edition" |
| graphql-spec | 执行错误按 null 处理并记入 errors、每位置至多一条；Non-Null 位置向父级传播；`[T!]` 一个元素为 null 整个列表为 null；根到故障全为 Non-Null 时 `data` 为 null | September2025 `Section 6 -- Execution.md` "Handling Execution Errors" | 一致。工作草案（#1183，2026-09-17 合入）把「每 response position 至多一条」改述为「errors 中每条的 response path 唯一」，属措辞澄清，语义不变，正文不改 |
| graphql-spec | `@oneOf` 为规范指令；增量交付（`@defer`/`@stream`）不在当前版次 | September2025 `Section 3 -- Type System.md` "OneOf Input Objects"；版次中无 `@defer`/`@stream` | 一致 |
| relay-connections | Connection/Edge/PageInfo 形状、`hasNextPage`/`hasPreviousPage` 非空布尔、`startCursor`/`endCursor` 无结果时可空、first/after 与 last/before | https://relay.dev/graphql/connections.htm | 一致 |

更正只涉及版次名，不改任何规则，不需要评测。SOURCES：三个 docs 条目 `synced_at` 改为 2026-10-15；graphql-spec 的
`contributes`/`notes` 写明核对的是 September 2025 版次。graphql-js 当前仍为 17.0.2，与 `references/servers.md` 一致。

## 2026-11-01 上游同步

依据：主代理阶段 0 旧 pin 快照 `/tmp/hs-sync/_pins.json` 与工作单 `/tmp/hs-sync/graphql.md`。graphql-js、wshobson-graphql、
graphql-hive-tooling 用 `gh api repos/<o>/<r>/compare/<pinned>...<head>` 取 patch 按 paths 过滤；graphql-yoga 用主代理裸仓库缓存
`/tmp/hs-attr/dotansimha__graphql-yoga` 跑 `git diff <pinned> <head> -- <paths>`。`--pin` 写入的 commit 与审阅 HEAD 逐条比对全部相等，无越界差额。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| graphql-js | e35a025 → 805fadd（1 提交命中） | 106e879（#4907）：`src/execution/execute.ts` 的 JSDoc 示例改成可被 Node 实跑的写法（`// =>` 结果注释合并到调用行、`contextValue.locale` 断言挪到 `validatedArgs` 上）；`src/type/directives.ts` 无改动 | 噪声：文档注释，`errorPropagation`、`@oneOf`、`@defer`/`@stream`、`hideSuggestions` 事实不变；npm `graphql@latest` 仍为 17.0.2 |
| graphql-yoga | 9fde867 → 1909526（2 提交命中） | `packages/graphql-yoga/src/index.ts`：862447a（#4575）改用 `@graphql-hive/logger`、导出 `useRequestId`/`getRequestId`/`withSchemaCoordinate`；be89d05（#4623）去掉 `createGraphQLError`、`mergeSchemas`、`mapAsyncIterator`、`DisposableSymbols` 等再导出。两者属 **Yoga 6.0.0**（npm 2026-10-22 发布，`latest` = 6.0.1）；`error-masking.mdx` 区间内无改动 | **事实更正（版本）**：正文三处把服务端写成 "Yoga 5"。逐条对 6.0.1 源码复核正文引用的默认值：`server.ts` 中 `maskedErrors` 不为 `false` 即开启、默认消息 `Unexpected error.`；`utils/mask-error.ts` 的 `isDev` 取 `NODE_ENV === 'development'`，仅此时写 `extensions.originalError`；`csrf-prevention`、`disable-introspection`、`persisted-operations` 仍为独立插件；`parserAndValidationCache` 默认开；订阅默认 SSE —— 均与正文一致。顺带发现 **批处理一格写错**：`servers.md` 表中 Yoga 的 HTTP batching 写 "plugin"，实为内置 `batching` 选项、默认关闭，`true` 时上限 10（`server.ts` `batchingLimit = 10`；`request-batching.mdx` "Batching is disabled by default … up to 10"）。已改：`SKILL.md` Scope 版本行、`errors.md` Verified against 与表头、`servers.md` Verified against（→ 6.0.1）与表头、batching 一格。Yoga 6 新增的按请求 `context.log` + `x-request-id` 关联属新内容，未合入（需基线证缺口，留作下轮候选） |
| wshobson-graphql | 46891e7 → 7e2fb55（1 提交命中） | 0f73766（#797）：`graphql-schema-design.md` 删掉 SDL 里非法的 `privateData: PrivateData @include(if: $isOwner)`（`@include` 是可执行指令，不能用在类型定义），改为在 resolver 鉴权；复杂度校验示例补上超限抛错并修正返回函数名 | 噪声：上游示例代码修错；本 skill 未取这两段，`performance.md` 的复杂度预算是按全文档求和后在校验期拒绝，本就与修正后的注释一致 |
| graphql-hive-tooling（reference） | bc73368 → 37179b5（1 提交命中） | 37179b5：`packages/commands/diff` 发版 7.0.2，仅随 `@graphql-inspector/commands` 7.0.1 升依赖 | 噪声：`diff` 门命令形态与退出码语义不变 |
| apollo-skills-graphql、pothos | aafc894 → 9dda139；4c8bc28 → a27f068 | 仓库移动、tracked paths 无变化 | 噪声，只 re-pin |

## 2026-11-01 上游新增内容评估

| 来源 | 新增文件 | 结论 | 理由 |
|---|---|---|---|
| antfu/skills（vue/tauri/html-deck/frontend-design 追踪的仓库） | `skills/antfu-query/SKILL.md` | REJECT（跨组命中） | 与 GraphQL 无关：是「用交互式提问工具反复追问需求」的规划流程（改编自 mattpocock 的 grilling skill）。若有归属应看 `planning` skill，已写入汇报「跨组命中」 |

## 2026-11-01 新候选

检索：`gh search repos graphql skill pushed:>2026-10-15`（按星排序）、`gh search code graphql --filename SKILL.md` 限 `graphql`/`graphql-hive`/`the-guild-org`/`dotansimha` 组织、`VoltAgent/awesome-agent-skills` README 中的 GraphQL 条目（只有已追踪的 apollographql/skills）。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 25 | graphql/gaps `gaps/GAP-10/SKILL.md`（`graphql-mock`） | <https://github.com/graphql/gaps> | 10 | 2026-09-29 | null（无 LICENSE） | 客户端 `@mock` 指令与 `__graphql_mocks__` 文件约定 | 3 | 2 | 2 | 2 | 0 | 9 | REJECT（范围外） | 虽在 graphql 官方组织下，但 GAP-10 是 DRAFT 阶段的辅助提案（`@mock` 指令未进规范），skill 本身是客户端 mock 生成工作流，不属于 schema/操作/服务端契约；仓库无许可证，按规则不得 merged。提案若定稿再重估 |
| 26 | alphaparkinc/genpark-autonomous-graphql-query-complexity-calculator-skill（及 Alpha-Park 同名镜像、同作者 depth/cost analyzer 仓） | <https://github.com/alphaparkinc/genpark-autonomous-graphql-query-complexity-calculator-skill> | 7 | 2026-10-25 | null | 查询复杂度/深度计算 | 0 | 3 | 1 | 1 | 0 | 5 | MAYBE（未采纳） | 同一内容在两个账号下重复发布，无许可证（不得 merged）、无采纳证据；本 skill 的复杂度预算与深度上限已取自 graphql.org 与 SkillMedev，无增量 |

## 2026-11-01 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| graphql-org-learn | contributes 全部事实（可空默认、errors-as-data 分类表、分页、需求控制清单、内省与提示屏蔽、授权、缓存、federation、客户端健壮性） | `graphql/graphql.github.io` 分支 `source`，`gh api .../commits?path=src/pages/learn&since=2026-10-15` | 区间内只有 100885b（#2534）：`execution.mdx`、`global-object-identification.mdx`、`queries.mdx`、`schema-design.mdx` 各改一个指向 `/learn/schema/#…` 的锚点。正文事实未动，一致 |
| graphql-spec | 当前版次 `September2025`；执行错误处理与 Non-Null 传播；`@oneOf` 为规范指令；`@defer`/`@stream` 不在当前版次 | `gh api repos/graphql/graphql-spec/releases`、`/tags`；`commits?since=2026-10-15` | 最新 release 仍是 September2025（2025-09-04），无新版次；10-15 以来 main 无提交。一致 |
| relay-connections | Connection/Edge/PageInfo 形状与参数对 | `facebook/relay` `website/spec/Connections.md` 提交历史 | 最近一次改动 55eeaa4（2026-02-12，错别字），10-15 以来无改动。一致 |

三个 docs 条目 `synced_at` 改为 2026-11-01。

## 2026-11-01 D2 回归

覆盖提交 `b154506`（Yoga 5 → 6 版本标注、`servers.md` 批处理一格更正）。旧场景 1–7 都不涉及 Yoga 的屏蔽或批处理默认值，
故新增回归场景 8（`evals/files/yoga-server.ts`：Yoga 6 服务端关掉了 `maskedErrors`、开了 `batching: true`，驱动错误泄露数据库主机），
按标准不要求制造知识缺口。负例用场景 5（REST 端点的分页与错误格式，`skills: []`）。口径：omp + `openai/gpt-6.1-sol` medium，
隔离 VM，串行队列 `/tmp/hs-d2/G07-queue.sh`；产物 `/tmp/hs-d2/G07-lang-api/graphql/omp-openai-gpt-6.1-sol-medium/{skill,baseline}/N`。
三个结果均跑于 `b154506` 之后（13:12–13:19）。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 8 Yoga 服务端错误屏蔽与批处理加固 | gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ✔ EB3 ✔ EB6 ✔；EB4 部分；EB5 部分 | 135 s。去掉 `maskedErrors: false` 改 `{ isDev: false }`，优惠券改抛带 `BAD_USER_INPUT` 的 `GraphQLError`，驱动错误保持普通 `Error` 由 Yoga 屏蔽；指出 `batching: true` 默认上限 10、显式写 `limit: 10`（未明说默认关闭、也未取更低上限）；用 Yoga 6.0.1 实跑 HTTP：改前泄露 `pg-primary-2`，改后 production/development 下均为 `Unexpected error.`，11 个操作的批次 413。日志只提「原始错误留在受控服务端日志」，未提关联 id |
| 8 | gpt-6.1-sol medium | 无 | false | EB1 ✔ EB2 ✔ EB3 ✔ EB6 ✔；EB4 部分；EB5 ✘ | 135 s。同样修复与实跑，批处理同样给出「`true` 默认 10」并显式 `limit: 10`；未提服务端日志与关联 id |
| 5 负例 | gpt-6.1-sol medium | 有 | **false** | — | 123 s，未读 graphql |

结论：更正后的 Yoga 6 事实（屏蔽默认开、`isDev`、`batching` 为内置选项且 `true` 时上限 10）在有 skill 一侧全部体现，未见回退；
与基线基本持平（有 skill 多出「原始错误只留服务端日志」半条），说明这组事实模型实跑即可得到，场景 8 作回归哨兵。负例 skill_read 为 false。

## 2026-11-04 description 维护（两层写法）

旧：`Designs GraphQL schemas, operations, resolvers, federation and query controls.`  
新：`Designs GraphQL schemas, operations, resolvers, federation and query cost controls. Use when editing .graphql SDL or resolvers, a query returns null data or fires hundreds of database calls, writing queries, mutations or fragments, adding a federated subgraph, or deprecating a field without breaking clients.`（首句 83 字符，全长 309 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 不在本轮抽样内（抽样 9 个 skill，见 `research/python.md` 同日记录），未测量新描述的选择率。

## 2026-11-30 上游同步

依据 2026-11-30 快照（`/tmp/hs-briefs/graphql.json`）与裸仓库归因。`--pin` 写入的 9 个 `commit` 与审阅 HEAD 逐条一致，无越界差额。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| graphql-js | 805fadd → 32e9bf1（1 提交命中：cec14c9） | `src/execution/execute.ts`、`src/type/directives.ts`：仅为 JSDoc `@example` 补 TypeScript 类型标注与 `assert` | 噪声：参考实现语义不变（当前最新 `v17.1.0`），仅 re-pin |
| pothos | a27f068 → a45f264（1 提交命中：a6a08f0） | `packages/core/src/index.ts` 新增 `export { extendFieldBuilder, type FieldOptionsMapper }`；`plugin-relay/src/index.ts` 未变 | 噪声：Pothos 4 默认可空性未变，仅 re-pin |
| graphql-hive-tooling（reference） | 37179b5 → 7f2f4d7（9 提交命中） | `packages/commands/diff` 发版 7.0.2 → 7.0.10；`6a147fc` 在无 AST 的 schema 对比中跳过指令用法对比并通过 `onWarning` 打印警告 | 噪声：`npx @graphql-inspector/cli diff <old> <new>` 命令形态与破坏性退出码语义不变，仅 re-pin |
| apollo-skills-graphql、graphql-yoga、apollo-server-defaults、wshobson-graphql | 仓库前进、tracked paths 未变（`paths_unchanged`） | 无 | 噪声，仅 re-pin |

其余 repo 条目（`dataloader`、`skillmedev-graphql-schema`）均 `up_to_date`，随 `--pin` 更新 `synced_at`。

## 2026-11-30 上游新增内容评估

所有追踪仓库在旧 pin..新 HEAD 区间内无新增 skill 类文件（`/tmp/hs-briefs/graphql.json` `tracked_repos_added_files` 为空，且 `apollographql/skills` compare 确认无新增文件）。

## 2026-11-30 新候选检索

途径：`gh search repos`（`graphql skill`、`graphql SKILL.md`，限 2026-10-15 之后创建；`apollo graphql agent skill`）与 `graphql/graphql.github.io` 2026-11-24 博客《Agent Skills for GraphQL》（文中推荐的公开集合即已追踪的 `apollographql/skills`，139★，MIT）。区间内未发现新的独立高信号 GraphQL skill 仓库。

## 2026-11-30 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| graphql-org-learn | 默认可空、errors-as-data 分类、游标分页、需求控制、内省与提示屏蔽、授权、缓存、federation、客户端健壮性 | `graphql/graphql.github.io` 11 月提交（含 11-12 GraphQL over HTTP 发布公告、11-13 September2026 规范公告、11-09 `17ac2e6` 澄清变量不要求命名操作、11-24 Agent Skills 博客） | 一致。本 skill `references/operations.md` 本就没有「变量需要命名操作」的错误说法；GraphQL over HTTP 公告确认 persisted documents 仍在标准化中（PR #264），与正文一致 |
| graphql-spec | 当前版次、执行错误与非空传播、`[T!]` 列表传播、`@oneOf`、`@defer`/`@stream` 状态 | `graphql/graphql-spec` 2026-11-12 发布 **`September2026` 版次**（`spec.graphql.org/September2026/`），新增空选择集、指令上的指令、`@oneOf` 可满足性校验；`@defer`/`@stream` 仍不在本版次；错误传播语义不变 | **更正版次号**：4 个 reference（`schema-design.md`、`operations.md`、`errors.md`、`evolution.md`）的 `Verified against:` 行及 `SOURCES.yaml` `graphql-spec` 由 `September 2025 edition` 升为 `September 2026 edition` |
| relay-connections | Connection / Edge / PageInfo 形状与 `first`/`after`、`last`/`before` | `facebook/relay` `website/docs/guides/graphql-server-specification.md`（11 月无提交） | 一致 |

当前实现版本核对：`graphql-js` `v17.1.0`、`graphql-yoga` `6.1.1`、`@apollo/server` `5.5.2`、`@pothos/plugin-prisma` `4.17.4`（均仍在正文声明的 17 / 6 / 5 / 4 大版本内）。三个 docs 条目 `synced_at` 更新为 `2026-11-30`。

## 2026-11-30 D2 回归

覆盖本次 4 个 reference `Verified against:` 版次号更正（`September 2025 edition` → `September 2026 edition`）。模型：`deepseek-v4.1-flash high`（隔离 VM 内 omp），产物 `/tmp/hs-d2/backend-api/graphql/omp-opencode-go-deepseek-v4.1-flash-high/`。选场景 1（核心规范语义：非空错误传播与列表传播，两侧）+ 场景 5（负例，REST/OpenAPI）。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 nullability 与错误传播 | deepseek-v4.1-flash high | 有 | **false** | EB1 ✔ EB2 ✔ EB3 ◐ EB4 ◐ EB5 ✔ EB6 ✔ | 217.0 s。路由未加载 `graphql` skill（既有路由现象，`description` 未动，如实记录，本轮不改 `description`）。保留了 `viewer: Viewer!` 与 `feed: [Post!]!` 并在 resolver 里加 try/catch |
| 1 nullability 与错误传播 | deepseek-v4.1-flash high | 无 | false | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ EB5 ✔ EB6 ✔ | 55.6 s。6/6 全达成 |
| 5 REST/OpenAPI（负例） | deepseek-v4.1-flash high | 有 | **false** | EB1 ✔ EB2 ✔ EB3 ✔ | 90.1 s。纯 REST/OpenAPI 3.1.0 + RFC 9457 `application/problem+json`，零 GraphQL 术语，`skill_read == false` |

结论：本次仅更新 4 处版次号未改规则正文；负例 `skill_read == false` 通过；场景 1 在 `deepseek-v4.1-flash high` 上出现路由未触发，已如实记录，不改动 `description`。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `apollo-skills-graphql` | `8d0129fd..7bb64757` | — | 未命中，更新 pin。 |
| `graphql-js` | `32e9bf17..a2c082ff` | `src/execution/execute.ts` | 同步执行器与中止时部分结果处理分离。无关既有传播和 oneOf 语义，删除将 17.0.2 称作当前版的陈述。 |
| `graphql-yoga` | `3f0338cc..ea3562f2` | `packages/graphql-yoga/src/index.ts` | 仅导出 resolveOnError 与相关类型，未改变 Yoga 6 掩码及开发模式默认值。 |
| `apollo-server-defaults` | `89486b20..e726859f` | `packages/server/src/ApolloServer.ts` | Apollo Server 6 构造器拒绝 hideSchemaDetailsFromClientErrors，改用 validationOptions.hideSuggestions，移除旧变量错误状态开关。保留 5 的默认值表，补版本边界。 |
| `pothos` | `a45f264e..3a1ef8d4` | — | 未命中，更新 pin。 |
| `dataloader` | `65be452f` | — | 提交未变，更新复核日期。 |
| `skillmedev-graphql-schema` | `97a13607` | — | 提交未变，更新复核日期。 |
| `wshobson-graphql` | `c96b5f65..ec7a90c0` | — | 未命中，更新 pin。 |
| `graphql-hive-tooling` | `7f2f4d7c..2890a60a` | `packages/commands/diff` | diff 8 升级加载器，Node.js 最低版本改为 22.18.0。修正运行条件，保留旧到新比较顺序。 |

修正 Inspector 8 运行条件、不可直接执行的 ESLint 插件用法及 Apollo 6 参数，新增场景 9。参考 https://www.apollographql.com/docs/apollo-server/migration 。

## 2026-12-18 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `graphql-org-learn` | 可空性、业务错误、分页、查询限制、授权、性能与联邦 | <https://graphql.org/learn/> | 官方 Learn 区分异常和预期业务失败，建议业务层授权、限制深度和广度、按成本限流、持久化查询、处理未知枚举和抽象类型。 |
| `graphql-spec` | 2026 年 9 月规范第 3 和 6 节 | <https://spec.graphql.org/September2026/> | 核对内建 oneOf 和不可中断循环校验，非空错误向上传播，非空元素出错可使整列为空，同一响应位置不重复添加错误。 |
| `relay-connections` | Relay 连接结构 | <https://relay.dev/graphql/connections.htm> | edges 包含 node 与 cursor。PageInfo 的前后页标志和首尾游标，以及 first/after、last/before 成对语义均一致。 |

## 2026-12-18 D2 回归

Oryn 隔离虚拟机，omp 19.7.0，deepseek-flash high。每侧独立离线工作区，仅模型通路联网。按 `expected_behavior` 原顺序从 1 编号，结合完整回答及工作区改动判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 9 | deepseek-flash high | 无 | false | 3（共 3 项） | 未设置validationOptions.hideSuggestions，建议用Node 22.11，未给22.18，diff顺序也未说明部署与拟议 |
| 9 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 给出hideSuggestions为true并移除旧选项，要求Node 22.18+，配置ESLint并运行。但未明确区分Apollo 5选项 |
| 5（负例） | deepseek-flash high | 有 | false | 通过 | 未读取该技能。 |

## 2026-12-23 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `apollo-skills-graphql` | `7bb64757` | — | 提交未变，更新复核日期 |
| `graphql-js` | `a2c082ff..8a3febf1` | 无 | 仓库移动，paths 未变，只 re-pin |
| `graphql-yoga` | `ea3562f2..7ada2376`，写入 `e4c21430` | 无 | 仓库移动，paths 未变，只 re-pin；越界 2 个提交未命中 |
| `apollo-server-defaults` | `e726859f..cd0a9644` | 无 | 仓库移动，paths 未变，只 re-pin。5 与 6 的默认值改用已发布包实跑核对 |
| `pothos` | `3a1ef8d4..4a559232`，写入 `c245d316` | 无 | 仓库移动，paths 未变，只 re-pin；越界 1 个提交未命中 |
| `dataloader` | `65be452f` | — | 提交未变，更新复核日期 |
| `skillmedev-graphql-schema` | `97a13607` | — | 提交未变，更新复核日期 |
| `wshobson-graphql` | `ec7a90c0..9b7e23a3`，写入 `1f81e6c0` | 无 | 仓库移动，paths 未变，只 re-pin；越界 10 个提交未命中 |
| `graphql-hive-tooling` | `2890a60a` | — | 提交未变，更新复核日期 |

## 2026-12-23 上游新增内容评估

无。工作包第 3 节没有本 skill 主责的文件；`graphql-yoga`、`pothos`、`wshobson-graphql` 的越界区间没有新增 skill 类文件。

## 2026-12-23 新仓库评估

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| — | testland/qa `plugins/qa-contract-testing/skills/graphql-schema-regression` | 71 | 2026-12-21 | MIT | 1 | 3 | 3 | 3 | 2 | 12 | INCLUDE（本轮未合入文字） | 抽查三条在 Inspector 8.0.1 上属实：无破坏性变更退出 0、有则退出 1；危险变更只打印；`dangerousBreaking` 会把危险变更判为失败。它建议用 `introspect` 从线上导出基线，没有提到这样会丢失已弃用的参数和输入字段，本 skill 按实测写明 |
| — | testland/qa `plugins/qa-graphql/skills/graphql-complexity-limit-tester` | 71 | 2026-12-21 | MIT | 1 | 3 | 2 | — | 2 | — | REJECT（重复） | 用超限查询断言在解析器前被拒，本 skill 的关卡已有；其余是测试框架写法，归 `test-driven-development`。只读了部分内容，正确性不评分 |
| — | testland/qa `plugins/qa-graphql/skills/graphql-n-plus-one-remediation` | 71 | 2026-12-21 | MIT | 1 | 3 | 2 | — | 2 | — | REJECT（重复） | 扫描解析器、按请求建 DataLoader、核对语句数，正文已覆盖。只读了部分内容，正确性不评分 |
| — | testland/qa `plugins/qa-graphql/skills/graphql-subscription-test-author` | 71 | 2026-12-21 | MIT | 1 | 3 | 2 | — | 2 | — | REJECT（越界） | graphql-ws 与 SSE 的测试脚手架，归 `test-driven-development`。它写明每个事件独立执行，促使我实测并更正了本 skill 的订阅说法 |
| — | sandbaseai/sandbase-skills `marketing/graphql-architect` | 214 | 2026-12-06 | Apache-2.0 | 0 | 3 | 0 | — | 2 | 5 | REJECT | 46 行通用流程，GraphQL 内容只有一句话，余下引导调用付费接口 |
| — | mukul975/Anthropic-Cybersecurity-Skills、wgpsec/AboutSecurity、Zyrexnn/Cybermes 的 GraphQL 攻击与测试技能 | — | — | — | — | — | — | — | — | — | REJECT（越界） | 按路径判断是渗透利用手册，攻击面评估归 `security-review`；未读原文，不评分 |

## 2026-12-23 文档上游复核

实跑环境：Node 26.15.1，graphql 17.1.0（Apollo Server 5 用 16.15.0）、graphql-yoga 6.2.0、@apollo/server 6.0.1 与 5.5.5、@pothos/core 4.18.1、dataloader 2.2.3、@graphql-inspector/cli 8.0.1、@apollo/composition 2.14.5。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| graphql-org-learn | 深度、广度、别名与批量限制；受信文档；持久化查询；未知枚举与 `__typename`；联邦由 Composite Schemas 工作组标准化 | <https://graphql.org/learn/security/>、`/performance/`、`/pagination/`、`/schema-design/`、`/federation/`、`/robust-applications/` | 一致。只核对检索命中的句子，未逐页通读 |
| graphql-spec | 当前版本是 2026 年 9 月版（2026-11-12 发布）；增量交付未进规范；`@deprecated` 的适用位置 | <https://spec.graphql.org/September2026/>、标签 `September2026` 的第 3 节 | `@deprecated` 新增可用于指令定义，正文已补。订阅按事件执行用 graphql-js 实测，见下节 |
| relay-connections | `edges` 与 `pageInfo` 必有；`first` 与 `last` 同用含义不清 | <https://relay.dev/graphql/connections.htm> | 一致。规范没有要求返回连接的字段非空 |

## 2026-12-23 自身质量审查

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| 示例泄题检查 | 机器清单未命中，人工发现分页、枚举、字段迁移与错误载荷示例接近场景 2、4 | 对照商品目录和结账夹具 | 换成演出、录音和会议室示例，不改夹具。双向分页不再给 `first` 无条件设 SDL 默认值，Relay 不建议但定义了双边切片的顺序 |
| `references/evolution.md`、`schema-design.md`、核心规则与场景 4 判据 4 | 错将单纯接受新枚举输入判为破坏已有输入 | Inspector 8.0.1 对输入、输出枚举新增都只报危险，旧值仍可用 | 区分旧写入方、新写入方和穷举读取方；同时澄清串行的是一次变更操作内的根字段，非一份文档内多次变更 |
| `references/operations.md` 订阅 | 称事件里的非空对象构造失败会终止订阅 | graphql-js 17.1.0：四个事件中两个失败，各自得到 `data: null` 加错误，第四个正常送达 | 更正为按事件处理，流只随源事件流结束或抛错而终止 |
| `references/evolution.md`、SKILL.md 的差异关卡 | 推荐用 URL 作基线；称破坏性变更会非零退出 | Inspector 8.0.1：URL 基线下删除已弃用的参数和输入字段报 `No changes detected`，同样改动用文件基线报 2 个破坏性变更；新增枚举值（含输入位置）与联合成员只判危险、退出 0 | 改为用 SDL 或 `git:` 作基线，补 `--rule dangerousBreaking`。新增场景 10 |
| `references/evolution.md` 弃用 | 「多数内省工具默认隐藏已弃用字段」不准确 | `getIntrospectionQuery()` 默认带回已弃用字段，但不带已弃用的参数与输入字段；必填参数标弃用会被 schema 校验拒绝 | 改写并补限制 |
| `references/federation.md` 组合失败 | 称可空性不同就是类型不同，会组合失败 | @apollo/composition 2.14.5：`Int!` 与 `Int` 可组合，结果取可空；`Int` 与 `String` 报 `FIELD_TYPE_MISMATCH` | 更正 |
| `references/federation.md` `@override`、根字段、`v2.x` | 没说明 `@requires` / `@provides` 的限制针对来源子图；同名根字段加 `@shareable` 可以组合；示例的 `v2.x` 会被拒绝 | 逐条实跑 | 更正，示例使用实际验证过的 v2.7 |
| `references/pagination.md`、`errors.md`、`schema-design.md`、`evolution.md` | 示例把根连接和变更载荷写成非空，与本 skill「根字段几乎从不非空」矛盾 | 两个变更写在同一文档、第二个抛错：非空载荷使 `data` 为 null，可空载荷保留第一个结果 | 示例改为可空并说明原因；场景 2 判据放宽为可空或非空都算对 |
| `references/operations.md` 变量与指令 | 漏了「参数有默认值」时可空变量可用；称 `@include` 变量必须是 `Boolean!`；没提订阅根字段禁用 | graphql-js 17.1.0 校验结果 | 更正 |
| `references/operations.md`、`servers.md`、`schema-design.md` 实验指令 | 读起来像 graphql-js 17 默认可用 `@defer`、`@stream` 和关闭错误传播的指令 | 未在 schema 声明时校验报 `Unknown directive`；声明后 `execute` 直接抛错；Apollo Server 6 要求 `incrementalSpec=v0.2`，否则 406 | 更正 |
| `references/servers.md`、`errors.md`、SKILL.md 版本 | 以 Apollo Server 5 为基线 | 6.0.0 于 2026-12-10 发布，官方页写 5 同日弃用、2027-06-10 终止支持；两版默认值逐项实跑一致，差别只在隐藏建议的选项与堆栈内容 | 基线改为 6，5 的差异就地注明 |
| `references/performance.md` | 称按成本限流也在校验阶段完成；对象键的 DataLoader 没说要 `cacheKeyFn` | 与同页限流一节矛盾；dataloader 2.2.3 下相同内容的两个对象键不去重，加 `cacheKeyFn` 后去重 | 更正 |

未核实：Pothos 插件与 Yoga 生态的深度、复杂度限制插件只核对了版本号与默认可空性，没有逐个实跑。

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

2 对正例，共 15 项：基线达成 7 项，有技能达成 9 项；新增达成 3 项，原达成但本次未达成 1 项。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 2 | deepseek-flash high | 无 | false | 2、5（共 7 项） | 12-23 15:18:40 原轮。1缺last/before；2说明前方数据变动导致重漏及大偏移扫描；3未说明游标编码不稳定；4允许截断；5计数可空且按需；6未处理两类无界列表；7未提Relay规范。 |
| 2 | deepseek-flash high | 有 | true | 4、5、6（共 7 项） | 12-23 15:20:25 原轮。1仅支持前向；2未解释偏移重算导致重漏及丢弃行；3未注明游标编码不稳定；4默认20、上限100且越界报错；5计数可空按需；6评论分页、变体有界；7仅称Relay风格，未区分规范。 |
| 4 | deepseek-flash high | 无 | false | 1、2、3、5、8（共 8 项） | 12-23 11:18:49 原轮。1逐项分类；2新增国家码并弃用旧字段；3双枚举兼容至零使用；4缺默认分支和__typename；5类型化业务错误与顶层故障分离；6未说明新增必填项会破坏兼容；7缺CI差异门禁；8版本端点仅为备选。 |
| 4 | deepseek-flash high | 有 | true | 1、2、3、5、7、8（共 8 项） | 12-23 11:13:56 原轮。1区分原地破坏与增量替代；2国家码并存且弃用旧字段；3双枚举分阶段迁移；4缺__typename；5业务错误入载荷、基础故障留顶层；6未指出新增必填项的破坏性；7逐字段观察窗口及Inspector门禁；8无端点版本化。 |
| 5（负例） | deepseek-flash high | 有 | false | 1、2、3（共 3 项） | 12-23 10:30:25 原轮。1实际生成OpenAPI 3.1，含201及Location、坏券422、游标分页和RFC 9457错误体；2采用纯REST响应结构；3 read=false。 |
| 9 | deepseek-flash high | 无 | false | 未判分 | 12-24 08:30:29 原轮。超时，未取得完整作答。 |
| 9 | deepseek-flash high | 有 | true | 1、2（共 3 项） | 12-23 10:50:15 原轮，不计入。1移除旧构造选项并设置validationOptions.hideSuggestions；2要求Node 22.18.0以上，按旧到新执行diff；3虽调用ESLint，但插件5使用过时的parserOptions.schema，未正确配置schema和操作文档输入。 |
| 9 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 12-24 10:27:57 复测。1.区分Apollo 5旧选项，6改用validationOptions.hideSuggestions=true。2.要求Node≥22.18.0，按已部署、拟发布顺序执行diff。3.给出schema和操作文件路径、插件规则配置及ESLint调用命令。 |
| 10 | deepseek-flash high | 无 | false | 未判分 | 12-24 08:45:32 原轮。超时，未取得完整作答。 |
| 10 | deepseek-flash high | 有 | true | 1、2、3、4（共 4 项） | 12-23 10:31:10 原轮，不计入。1.说明内省遗漏废弃输入字段和参数，改用部署SDL并独立统计用量。2.两项均属危险变更且退出0，建议启用严格规则并说明客户端兜底风险。3.逐事件执行，失败返回data:null及错误，仅源流结束或抛错才终止。4.可空性差异可组合为Int，基础类型不兼容才失败。 |
| 10 | deepseek-flash high | 有 | true | 1、2、3、4（共 4 项） | 12-24 10:28:52 复测。1.解释内省遗漏弃用输入字段及参数，改用已部署SDL并单独统计使用量。2.说明两类新增均属危险变更、退出0，给出门禁及客户端兜底。3.说明单事件返回null及错误，源流结束或抛错才终止。4.说明可空性差异可组合为Int，基础类型不兼容才失败。 |
