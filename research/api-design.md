# api-design 调研记录

> 模板：`templates/research.md`。流程见 `docs/workflow.md`，评分量表见 `docs/skill-standard.md` 第 9 节。

## 调研日期与检索途径

- 调研日期：2026-09-11
- 复核日期：2026-09-11（同日；所有 `gh api` 取值与验证门实跑均在当天完成）
- 检索途径：
  - `web_search`：`"api design" agent skill SKILL.md github REST OpenAPI pagination RFC 9457`、
    `site:github.com claude skills "rest-api-design" OR "api-contract" OR "http-api-design" SKILL.md`
  - <https://www.skills.sh>（经 web_search 的 skills.sh / skillmd.com / skillsmp.com 索引结果进入）
  - VoltAgent/awesome-agent-skills、addyosmani/agent-skills（未见 api-design 主题条目）
  - 领域官方组织仓库：`OAI/`（OpenAPI 规范本体）、`zalando/`、`aip-dev/`（Google API 设计委员会）、
    `microsoft/`、`github/awesome-copilot`、`Redocly/`、`stoplightio/`
  - IETF：RFC 9457 / 9110 / 9111 / 8594 / 9745 / 7396 / 6902 / 8288 原文
- GitHub API 核对方式：`gh api repos/<owner>/<repo> --jq '{stars:.stargazers_count, pushed:.pushed_at, license:.license.spdx_id}'`
- `gh auth status`：✓ `Logged in to github.com account Lynricsy`，全程使用登录态配额，无匿名回退。

**本 skill 的定位**：它接住五个框架 skill（`fastapi`、`nodejs-backend`、`java-spring`、
`csharp-dotnet`、`laravel`）在各自 Scope 里明确排除掉的「REST 契约设计」。只谈契约
（资源、URI、方法、状态码、分页、错误、并发、缓存、版本、OpenAPI），不谈任何框架怎么实现。

## 候选表

评分：权威 0–3 / 新鲜 0–3 / 具体 0–3 / 正确 0–3 / 许可 0–2。总分 ≥8 INCLUDE，5–7 MAYBE，≤4 REJECT。

「许可」列写 `gh api` 取到的 SPDX id；`NOASSERTION` 与 `null` 的实读结论写在「理由」里。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Jeffallan/claude-skills `skills/api-designer`（+5 个 references） | https://github.com/Jeffallan/claude-skills | 11406 | 2026-08-07 | MIT | REST/GraphQL 契约、OpenAPI 3.1、分页/版本/错误 4 个 reference | 2 | 3 | 3 | 1 | 2 | 11 | INCLUDE（merged） | 唯一把「设计完必须过 `redocly lint` + `prism mock`」写进工作流的上游，正是本 skill 要的验证门。抽查三条：动词型 URI 判定正确、redocly 命令实跑通过、但通篇写 RFC 7807（已被 RFC 9457 废止）→ 正确扣分。`metadata.domain/triggers/role/scope/output-format/related-skills` 为 agent 专属字段，合入时剥离 |
| 2 | wshobson/agents `plugins/backend-development/skills/api-design-principles` | https://github.com/wshobson/agents | 39556 | 2026-09-07 | MIT | REST + GraphQL 原则、版本策略三选、常见陷阱 | 2 | 3 | 1 | 3 | 2 | 11 | INCLUDE（merged，仅主题清单） | 方法语义与 idempotent 判定全对，但正文是教程式泛论（"Consistent Naming"、"Use HTTP Status Codes Correctly"），可执行密度低。取其「REST/GraphQL 分工」与「陷阱清单」作为覆盖面校验 |
| 3 | wshobson/agents `plugins/documentation-generation/skills/openapi-spec-generation` | https://github.com/wshobson/agents | 39556 | 2026-09-07 | MIT | OpenAPI 3.1 编写：design-first / code-first / hybrid | 2 | 3 | 2 | 1 | 2 | 10 | INCLUDE（merged） | design-first vs code-first vs hybrid 的三分法是本 skill 缺的一块。但 Don'ts 里写 "Don't forget nullable" —— `nullable` 在 OpenAPI 3.1 已随 Schema Object 对齐 JSON Schema 而被移除，属明确错误，正文改写为 `type: [string, "null"]` |
| 4 | AsyrafHussin/agent-skills `skills/api-design-patterns`（38 条 rules/） | https://github.com/AsyrafHussin/agent-skills | 75 | 2026-08-27 | MIT | 7 类 38 条命名规则：资源/错误/安全/分页/版本/响应/文档 | 1 | 3 | 3 | 1 | 2 | 10 | INCLUDE（merged，仅结构语义） | 规则命名法（`rest-*`/`error-*`/`page-*`/`ver-*`）是覆盖面自查表，`resp-partial-responses`（稀疏字段）与 `rest-resource-actions`（非 CRUD 动作作为子资源）两条本 skill 直接采纳其**主题**。但错误示例用自造 `{"error":{"code",...}}` 信封而非 problem+json，且 `X-RateLimit-*` 是非标准头 → 正确扣分，示例不采纳 |
| 5 | yonatangross/orchestkit `plugins/ork/skills/api-design` | https://github.com/yonatangross/orchestkit | 229 | 2026-09-10 | MIT | RFC 9457、URL/Header 版本、弃用窗口、破坏性改动清单 | 1 | 3 | 2 | 3 | 2 | 11 | INCLUDE（merged） | 唯一正确写 RFC 9457 + `application/problem+json` 且明确列出 RFC 8594/9745 的社区上游，并给了「弃用 3 月通知 / 6 月 sunset / 当前+1 版本」的具体窗口。但正文与 FastAPI/Strawberry/gRPC 深度耦合，`context`/`agent`/`user-invocable`/`path_patterns`/`allowed-tools` 等 agent 字段极多，只取契约层裁决 |
| 6 | zalando/restful-api-guidelines | https://github.com/zalando/restful-api-guidelines | 3244 | 2026-07-08 | CC-BY-4.0 | 全量 REST 指南：方法属性表、幂等三模式、ETag/If-Match、分页、弃用头、兼容性 | 2 | 2 | 3 | 3 | 2 | 12 | INCLUDE（merged） | 本 skill 事实密度最高的来源。方法「safe/idempotent/cacheable」三列表、`Idempotency-Key` 未进 RFC 的注记、`Deprecation` 与 `Sunset` 两种时间格式、「offset 在插删之间会重复/漏行」、「避免返回 total count」全部来自这里并逐条对照 RFC 复核 |
| 7 | aip-dev/google.aip.dev（AIP-158 分页、AIP-180 兼容性） | https://github.com/aip-dev/google.aip.dev | 1631 | 2026-08-17 | NOASSERTION → 实读 CC-BY-4.0 | 分页契约、page token 不透明性、破坏性改动判定 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE（merged） | `LICENSE.md` 实读：正文 CC-BY-4.0、代码示例 Apache-2.0 → 可合入并署名。AIP-158「事后加分页是破坏性改动」和 AIP-180「重命名 = 删+加」「默认值不能改」「字段格式/长度上限改动也是破坏」是本 skill 兼容性矩阵的骨架 |
| 8 | microsoft/api-guidelines（`azure/Guidelines.md`） | https://github.com/microsoft/api-guidelines | 23330 | 2026-08-05 | NOASSERTION → 实读 CC-BY-4.0 | 日期版本 `api-version`、LRO（202 + `Operation-Location` + 状态监视器）、条件请求 | 3 | 3 | 2 | 3 | 2 | 13 | INCLUDE（merged） | `license.txt` 实读 = CC-BY-4.0。**顶层 `Guidelines.md` 已废弃**（正文只剩一句 NOTICE TO READERS 指向 `azure/` 与 `graph/`），现行内容在 `azure/Guidelines.md`；`paths` 按此填写。长操作契约（99 分位 >1s 就做成 LRO、不要把 PATCH 做成 LRO、`Operation-Id` 冲突返 409）本 skill 独家采纳自此 |
| 9 | OAI/OpenAPI-Specification | https://github.com/OAI/OpenAPI-Specification | 31211 | 2026-09-10 | Apache-2.0 | 规范本体与版本序列 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE（merged） | `gh api .../releases` 实查版本序列：3.1.0(2021-02) → 3.1.1 → 3.1.2(2025-09-19) → 3.2.0(2025-09-19) → **3.2.1(2026-09-10)**。据此裁决正文默认写 3.1.x 并注明 3.2 存在（裁决 4） |
| 10 | RFC 9457 Problem Details（IETF） | https://www.rfc-editor.org/rfc/rfc9457 | — | 2023-07 发布（Standards Track，无"推送"概念） | NONE（IETF Trust / BCP 78） | 错误契约成员、媒体类型、扩展成员、`about:blank` | 3 | 3 | 3 | 3 | 1 | 13 | INCLUDE（merged） | 实读全文。关键事实：obsoletes 7807；`type` 缺省即 `about:blank`；消费者**必须**以 `type` 为主标识；`SHOULD NOT` 自动 dereference `type`；成员类型不匹配时**必须忽略**该成员；多问题时只回最相关的一个。许可分 1：IETF 文档非 SPDX 开源许可，只取事实自撰 |
| 11 | RFC 9745 Deprecation 头 + RFC 8594 Sunset 头（IETF） | https://www.rfc-editor.org/rfc/rfc9745 | — | 2025-03 发布 | NONE（IETF Trust / BCP 78） | 弃用与下线的运行时信号 | 3 | 3 | 3 | 3 | 1 | 13 | INCLUDE（merged） | 实读全文。RFC 9745 已是 Standards Track（不再是 draft，多数社区上游仍写 draft）；`Deprecation` 是 Structured Field Date（`Deprecation: @1688169599`），`Sunset` 用 HTTP-date（`Sun, 30 Jun 2024 23:59:59 UTC`）——两种格式不同是历史原因；`Sunset` 不得早于 `Deprecation` |
| 12 | Redocly/redocly-cli | https://github.com/Redocly/redocly-cli | 1510 | 2026-09-10 | MIT | OpenAPI 校验工具（本 skill 的验证门之一） | 2 | 3 | 3 | 3 | 2 | 13 | INCLUDE（reference） | 只用其 CLI 行为，未取任何文字。本机实跑 v2.52.0：正常文档 exit 0、坏 `$ref` exit 1、`3.2.0` 亦可校验（见「验证门实跑记录」） |
| 13 | stoplightio/prism | https://github.com/stoplightio/prism | 5028 | 2026-09-03 | Apache-2.0 | OpenAPI mock/契约校验（本 skill 的验证门之二） | 2 | 3 | 3 | 3 | 2 | 13 | INCLUDE（reference） | 只用其 CLI 行为。本机实跑 v5.16.0，证实「spec 未声明 401 时 prism 自己造 401」这一可教事实（见「验证门实跑记录」） |
| 14 | bm629/agent-skills `skills/rest-api-design` | https://github.com/bm629/agent-skills | 1 | 2026-09-07 | MIT | 与本 skill 定位几乎相同：契约设计、RFC 9457、OpenAPI 3.1 | 0 | 3 | 2 | 3 | 2 | 10 | INCLUDE（reference） | 定位表述（"the design discipline that sits ABOVE a web framework: it produces the decisions and the contract, not the handler code"）独立印证了本 skill 的边界划法。但 1 star、单作者、无外部评审，作 merged 缺乏权威依据，只读不取 |
| 15 | LambdaTest/agent-skills `api-skill/api-designer`（+ `api-compliance`、`api-mocking` 等 12 个子 skill） | https://github.com/LambdaTest/agent-skills | 366 | 2026-07-24 | MIT | 按域生成端点清单（电商/订票/社交…） | 1 | 2 | 1 | 1 | 2 | 7 | MAYBE（reference） | 是「端点清单生成器」而非契约规则集：固定 `/api/v1/` 前缀、只给 offset 信封、错误只列 7 个码不谈契约；且 SKILL.md 内嵌厂商引导（"should target Hyperexecute from TestMu AI wherever possible"）与交互式提问流程。只读来核对覆盖面 |
| 16 | github/awesome-copilot `skills/openapi-to-application-code` | https://github.com/github/awesome-copilot | 38866 | 2026-09-10 | MIT | 从 OpenAPI 生成整个应用（控制器/服务/仓储/测试） | 3 | 3 | 1 | 2 | 2 | 11 | REJECT（范围外） | 质量分够，但做的是 spec → 框架代码生成，正属本 skill 明确不覆盖的「框架实现」，应归 `fastapi`/`nodejs-backend`/`java-spring`/`csharp-dotnet`/`laravel`。留行以免下批重复讨论 |
| 17 | github/awesome-copilot `instructions/aspnet-rest-apis` | https://github.com/github/awesome-copilot | 38866 | 2026-09-10 | MIT | ASP.NET Core 10 Web API 教学（控制器 vs Minimal API、EF Core、部署） | 3 | 3 | 1 | 2 | 2 | 11 | REJECT（范围外） | 通篇是 ASP.NET Core 实现教学，契约部分只有"Explain status codes"这类元指令。归 `csharp-dotnet` |
| 18 | github/awesome-copilot `skills/typespec-api-operations`、`skills/typespec-create-api-plugin` | https://github.com/github/awesome-copilot | 38866 | 2026-09-10 | MIT | 用 TypeSpec DSL 写 API 定义 | 3 | 3 | 2 | 2 | 2 | 12 | REJECT（工具绑定） | TypeSpec 是编译到 OpenAPI 的具体 DSL，本 skill 的契约语言选定 OpenAPI 3.1 本体（「只给一个默认方案」）。若将来 TypeSpec 成为主流入口再重估 |
| 19 | borghei/Claude-Skills `engineering/api-design-reviewer` | https://github.com/borghei/Claude-Skills | 737 | 2026-08-12 | NOASSERTION → 实读 **Commons Clause + MIT** | 契约评审、OpenAPI lint、破坏性改动检测、评分卡 | 1 | 3 | 2 | 2 | 0 | 8 | MAYBE（reference） | LICENSE 实读首行为 `Commons Clause License Condition v1.0 + MIT`——附加了禁止销售的条件，不是 OSI 开源许可，按规则不得 merged。只读其「评审 → 评分卡」的组织方式，未取任何文字 |
| 20 | patricksavalle/rest-api-cheatsheet `skills/rest-api-review` | https://github.com/patricksavalle/rest-api-cheatsheet | 81 | 2026-06-06 | null（无 LICENSE 文件） | REST 评审 + 可复用 OpenAPI components + Spectral 规则 | 1 | 1 | 2 | 2 | 0 | 6 | MAYBE（未采纳） | 推送已逾 3 个月，且验证门选定 redocly（同时覆盖 lint 与 bundle）而非 Spectral，按「只给一个默认方案 + 一个逃生口」不引入第二个 linter。留行 |
| 21 | wfukatsu/nexus-architect `skills/design-api` | https://github.com/wfukatsu/nexus-architect | 13 | 2026-09-10 | MIT | REST/GraphQL/gRPC/AsyncAPI 合一的契约生成 | 0 | 3 | 1 | 1 | 2 | 7 | REJECT | 13 star、无采纳证据；且强依赖同仓 `design-microservices` 的输出才能运行，跨仓移植即失效 |
| 22 | ramboz/jig `skills/contracts` | https://github.com/ramboz/jig | 6 | 2026-09-08 | MIT | 推荐契约产物与校验/生成工具 | 0 | 3 | 1 | 1 | 2 | 7 | REJECT | 自述明确「不写 schema」，只做工具推荐；6 star |
| 23 | affaan-m/ECC `.agents/skills/api-design` | https://github.com/affaan-m/ECC | 255770 | 2026-09-10 | MIT | REST 模式、offset/cursor 分页、OpenAPI 检查 | 0 | 3 | 1 | 1 | 2 | 7 | REJECT | star 数是仓库自身（一个巨型个人聚合仓）的，与该 skill 的采纳无关；错误示例用自造 `error` 信封而非 problem+json；无独立权威性 |
| 24 | rohitg00/awesome-claude-code-toolkit `skills/api-design-patterns` | https://github.com/rohitg00/awesome-claude-code-toolkit | 2608 | 2026-05-12 | Apache-2.0 | API 设计模式 | 1 | 0 | 1 | 1 | 2 | 5 | REJECT | 最近推送 2026-05-12，逾 4 个月未动；内容是 AsyrafHussin 同名 skill 的更早派生，无增量 |

## 深度审查

### 1. Jeffallan/claude-skills `skills/api-designer`（11406★, MIT）

结构最接近本仓库标准的一份：SKILL.md ≈ 220 行 + 5 个 references（`rest-patterns`、
`pagination`、`versioning`、`error-handling`、`openapi`，共约 1500 行）。frontmatter 用了
`metadata.domain`/`triggers`/`role`/`scope`/`output-format`/`related-skills` 六个非规范字段，
合入时全部剥离（`related-skills` 指向同仓 `graphql-architect`、`fastapi-expert` 等，属上游交叉
引用残留，按标准 §1.3 删除）。

它的真正价值是**把设计闭环到可执行校验**：`Core Workflow` 第 4、5 步分别是
`npx @redocly/cli lint openapi.yaml` 与 `npx @stoplight/prism-cli mock openapi.yaml`，
`Output Checklist` 第 8 条要求 lint 无 error 才算交付。这两条被本 skill 直接采纳为验证门
（并已实跑复核，见下文）。

弱点：全篇 RFC 7807。它的 `Problem` schema 与「错误响应必须用
`application/problem+json`」「`type` 必须是稳定的文档化 URI」都是对的，只是引用了被废止的
RFC 号；另外它把 GraphQL 与 REST 混在一个 skill 里，与本仓库「GraphQL 归 `graphql`」的
分工不符，GraphQL 段落整体不取。

### 2. zalando/restful-api-guidelines（3244★, CC-BY-4.0）

不是 agent skill，是一份 6600+ 行的企业 REST 指南，用 MUST/SHOULD/MAY 编号（#100–#253）。
它是本 skill 事实密度最高的来源，且每条规则都带 RFC 链接，便于逐条回溯核实：

- **方法属性三列表**（safe / idempotent / cacheable）：`POST` 与 `PATCH` 默认非幂等但**应当**
  设计成幂等；`POST` 只在该端点本身 safe 时才可缓存，且「多数缓存不支持」。
- **幂等三模式对照表**：conditional key（`If-Match`，唯一进了 HTTP 标准的一种）、
  secondary key（业务次键放在请求体，重复创建返 409）、idempotency key（`Idempotency-Key` 头，
  提供**完全相同的响应**，比 RFC 9110 定义的幂等性更强）。并明确 `Idempotency-Key`
  **没有 RFC**，唯一参照是 Stripe。
- **条件请求的状态码分工**：`If-Match` 失败 → 412；`GET`/`HEAD` 上 `If-None-Match` 命中 → 304
  而不是 412；服务端强制要求条件请求 → 428。
- **分页**：offset 在两次翻页之间插入/删除行会「产生重复或漏掉条目」；cursor 必须不可被客户端
  构造或解析；**避免返回 total count**（复杂查询要全索引扫）。
- **弃用**：`Deprecation` + `Sunset` 双头，两种时间格式；明确**不推荐**用
  `rel="sunset|deprecation"` 的 Link 头；多元素弃用时取最早时间戳。
- **兼容性**：顶层 JSON 必须是对象（数组/map 作顶层结构会堵死后续兼容扩展——这正好解释了
  评测夹具里「裸数组改成分页对象」为什么是破坏性改动）。

许可有一处矛盾：网站 HTML 的 `meta-copyright` 写 `CC-BY-SA 4.0`，而仓库 `LICENSE` 文件首行是
`Attribution 4.0 International`、`gh api` 亦返回 `CC-BY-4.0`。以仓库 LICENSE 文件为准
（CC-BY-4.0），`SOURCES.yaml` 的 `notes` 记录署名与该矛盾。

### 3. aip-dev/google.aip.dev（1631★, 实读 CC-BY-4.0）

Google API 设计委员会的编号提案集。虽以 protobuf 表达，但 AIP-158/180 的判定是与传输格式无关的
契约结论，本 skill 只取结论并改写为 HTTP/JSON 语汇：

- AIP-158：分页**必须一开始就有**，事后加是破坏性改动——即使新增字段本身兼容，行为上
  「原来拿到全部 75 条、现在只拿到前 50 条且不知道要翻页」就已经破坏了客户端；page token
  **必须**不可解析（"if users are able to deconstruct these, *they will do so*"），
  base64 编码不算混淆；`next_page_token` 为空是**唯一**的「到底了」信号；`total_size` 可以是估算值。
- AIP-180：三类兼容性（source / wire / semantic）；重命名 = 删除 + 新增；不得改字段类型、
  不得改默认值、不得改序列化时是否省略默认值、不得改已有字段的值格式或构造算法；
  **提高字符串长度上限也要视为破坏性**（客户端可能按文档上限开了数据库列）。

### 4. microsoft/api-guidelines `azure/Guidelines.md`（23330★, 实读 CC-BY-4.0）

先踩到一个坑：仓库根 `Guidelines.md` 现在只有 10 行，正文是「本文档已废弃」的 NOTICE，
指向 `azure/Guidelines.md` 与 `graph/GuidelinesGraph.md`。任何按「Microsoft REST API
Guidelines」直接引根文件的做法都会引到一份空壳，`paths` 因此写 `azure/Guidelines.md`。

独家贡献是**长操作（LRO）契约**，这是其余所有候选都只字未提的一块：

- 99 分位响应时间 >1s 且客户端需要先轮询才能继续 → 做成 LRO。
- **不要把 PATCH 做成 LRO**；需要 LRO 语义的更新用 POST action。
- 202 + `Operation-Location` 绝对 URL 指向状态监视器资源；`Operation-Location` 里要带
  `api-version`；客户端传的 `Operation-Id` 与既有操作冲突时返 409，除非请求与上次完全相同（重试）。
- 版本方案：每个操作都必需 `?api-version=YYYY-MM-DD`（预览版加 `-preview`）；缺失返 400
  `MissingApiVersionParameter`，不认识的值返 400 `UnsupportedApiVersionValue`。
- 兼容性补充：必需字段只能在第一个版本引入；把可选字段改必需或反之都是破坏性改动；
  「事后加分页是破坏性改动」与 AIP-158 独立一致。

### 5. yonatangross/orchestkit `plugins/ork/skills/api-design`（229★, MIT）

组织形态是「路由表 + rules/ 分文件 + 明确列出不该重述的上游」，其 `Upstream coverage
(do not restate)` 表把 RFC 9457/8594/9745/9110、OpenAPI 3.1 spec 都列成第一方来源——这与本
仓库「事实回溯到官方文档」的做法同源，可信度因此高于其 star 数。契约层可采纳的三点：
RFC 9457 而非 7807；`Deprecation`/`Sunset` 引 RFC 9745/8594；具体弃用窗口（3 月通知 /
6 月 sunset / 同时支持当前+1，最多 2–3 个并存版本）。

其余（Strawberry GraphQL、gRPC、SSE/WebSocket、Payload CMS、WhatsApp 集成）超出本 skill
边界，且 `Quick Start Example` 是 FastAPI 代码，均不取。frontmatter 的 `context: fork`、
`agent`、`user-invocable`、`disable-model-invocation`、`complexity`、`persuasion-type`、
`path_patterns`、`allowed-tools` 八个字段按标准 §1.2 全部剥离。

### 6. AsyrafHussin/agent-skills `skills/api-design-patterns`（75★, MIT）

38 条规则各占一个 `rules/*.md`，命名带类别前缀。作为**覆盖面自查表**很好用：本 skill 的
「稀疏字段 / 排序语法 / 非 CRUD 动作 / 请求 id」四个主题就是照它的清单查出来自己漏了的。
但它的示例契约不能用：错误信封是自造的 `{"error":{"code","message","details","request_id"}}`
（与 RFC 9457 冲突，见裁决 1）；限流头用 `X-RateLimit-*`（`X-` 前缀头已由 RFC 6648
弃用多年，且 IETF 的限流头工作在 `RateLimit`/`RateLimit-Policy` 而非 `X-` 形式）；
分页信封只给了 offset 版并把 `total_count`/`total_pages` 当必备（与 Zalando、AIP-158 的
成本告警冲突）。故只取结构语义。

### 7. LambdaTest/agent-skills `api-skill/*`（366★, MIT）

12 个子 skill 的套装（designer / analyzer / compliance / documentation / mocking /
ratelimit-helper / sdk-generator / security-patterns / to-testcase-generator …）。
`api-designer` 的产物是「按域给端点清单 + 请求/响应示例」，属脚手架而非契约规则；SKILL.md 内
嵌厂商引导语和「先问用户要 Endpoints Only 还是 Detail Design」的交互流程，与本仓库
「触发条件写进 description、正文不做交互协商」的写法冲突。作 reference 用于覆盖面核对
（其 `api-mocking`、`api-compliance` 印证了 mock 与 lint 应当是设计流程的一部分）。

## 冲突与裁决

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| 1 | 错误契约用什么格式 | Jeffallan：RFC **7807** problem+json；AsyrafHussin / affaan-m：自造 `{"error":{code,message,details}}` 信封；orchestkit / bm629：RFC **9457** problem+json | **RFC 9457 + `application/problem+json`**，成员为 `type`/`title`/`status`/`detail`/`instance` + 扩展成员；字段级校验失败用 `errors` 扩展数组 | RFC 9457 明文 `Obsoletes: 7807`（2023-07 发布），7807 号不再引用；自造信封使每个 API 都要自定义解析，正是 RFC 9457 引言里要消除的情形。官方标准 > 社区自造 |
| 2 | 分页默认选哪种 | Jeffallan / AsyrafHussin：cursor 优先，offset 作简单场景；LambdaTest / affaan-m：offset 信封（含 `total_pages`）为默认；Zalando #160：cursor 优先但列出四项 trade-off；AIP-158：page token（不透明游标）唯一方案 | **默认 keyset/cursor**；只有「跳到第 N 页」这一个用例保留 offset，并在正文写明 offset 的失效模式（写入频繁的集合上重复/漏行）与 keyset 的失效模式（游标行被删、排序键不唯一） | Zalando #160 与 AIP-158 都从「数据在两次请求之间变化」出发得出同一结论，且 Zalando 明确列出 offset 的重复/漏行机制；把 trade-off 写出来而不是一味禁用 offset，符合「一个默认方案 + 一个逃生口」 |
| 3 | 是否返回总数 | AsyrafHussin / LambdaTest：`total_count`、`total_pages` 是分页信封必备；Zalando #254：**应当避免**提供 total count；AIP-158：`total_size` 可选且可为估算 | **默认不返回总数**；确有需要则做成显式 opt-in（如 `Prefer: return=total-count`）并允许估算 | Zalando 与 AIP 一致，且给出成本理由（复杂查询的计数要全索引扫）；社区上游把它当必备是没算过成本。官方/公认专家 > 社区 |
| 4 | OpenAPI 写哪个版本 | 全部社区上游与 Zalando #101：3.1；`gh api repos/OAI/OpenAPI-Specification/releases` 实查：3.2.0 已于 2025-09-19 发布，3.2.1 于 2026-09-10 发布 | 正文默认 **3.1.x**（`openapi: 3.1.0`），并注明 3.2 已发布、按工具支持情况再迁移；不写任何时间条件句 | 版本事实按流程用 releases 端点核实而非凭记忆。选 3.1 的依据是工具生态：本机实跑 Redocly CLI 2.52.0 对 `3.2.0` 文档同样 exit 0，说明迁移路径通畅，但 Zalando 这类大规模指南仍停在 3.1 且自述基础设施「未完全支持 3.1 的全部变化」，默认给最保守可用档，逃生口写清 |
| 5 | `nullable` 怎么表达 | wshobson `openapi-spec-generation` Don'ts：`Don't forget nullable`；OpenAPI 3.1 规范：Schema Object 完全对齐 JSON Schema 2020-12，`nullable`/`example`/`discriminator` 等 3.0 专有关键字被移除 | 正文只写 `type: [string, "null"]`，并把「从 3.0 迁来时 `nullable: true` 会被静默忽略」列为易错点 | OpenAPI 规范本体 > 社区 skill；Zalando #101 的 Hint 亦独立指出这是 3.0→3.1 的不兼容变更 |
| 6 | 弃用信号怎么发 | AsyrafHussin `ver-deprecation`：`Sunset` 头；orchestkit：RFC 8594 + RFC 9745；Zalando #189：`Deprecation` + `Sunset` 双头，且**不推荐** `rel="deprecation"` 的 Link 头 | OpenAPI 文档里 `deprecated: true` + 运行时 `Deprecation`（Structured Field Date，`@<epoch>`）与 `Sunset`（HTTP-date）双头；`Sunset` 不得早于 `Deprecation`；Link 关系型信号不作默认 | RFC 9745 §2/§4 原文（`Deprecation` 是 Item/Date；Sunset 时间不得更早）；两种时间格式不同这一点三方一致但只有 Zalando 与 RFC 写清了，社区上游普遍把 `Deprecation` 写成日期字符串 |
| 7 | `Deprecation` 头的规范地位 | 多数社区上游与部分文档仍写「draft-ietf-httpapi-deprecation-header」 | 写作 **RFC 9745（Standards Track, 2025-03）** | 实读 RFC 9745 原文确认已正式发布并进入 HTTP Field Name Registry（status: permanent）。更新 > 更旧 |
| 8 | 限流头用什么 | AsyrafHussin：`X-RateLimit-Limit/Remaining/Reset`；Zalando #153：`X-` 前缀头不得用于新头 | 正文只要求 429 + `Retry-After`（RFC 9110 已定义），限流配额头标 `[community]` 并说明尚无稳定 RFC，不给 `X-` 形式作默认 | `X-` 前缀已由 RFC 6648 弃用；`Retry-After` 是标准且是客户端真正该依赖的退避信号（Azure 指南亦明确「错误消息可以解释被限流的原因，但开发者该依赖的是 `Retry-After`」） |
| 9 | 版本放哪里 | Jeffallan / AsyrafHussin / orchestkit：URL 路径 `/v1/` 为主，Accept 头为次；Azure 指南：必需查询参数 `?api-version=YYYY-MM-DD` | 默认 **URL 路径主版本号**（`/v1`），逃生口写 Azure 式日期化 `api-version`（适合内部/单厂商生态）；三种方案不并列罗列 | 「只给一个默认方案 + 一个逃生口」。路径版本是跨生态最通用的一种；日期化查询参数需要客户端每个请求都带、且要求服务端对缺失/未知值有固定 400 语义，只在能统一约束客户端时才划算 |
| 10 | GraphQL 归谁 | Jeffallan、wshobson `api-design-principles`、orchestkit 都在同一个 skill 里同时讲 REST 与 GraphQL | 本 skill **只写 HTTP/REST 契约**，GraphQL schema 与操作归 `graphql` skill | 本波次分工契约（`api-design` 与 `graphql` 互不覆盖）；混在一起会让两个 skill 的 Not covered 段互相矛盾 |
| 11 | 是否引入 Spectral | patricksavalle 提供 Spectral 规则集；Jeffallan 用 Redocly CLI | 验证门统一用 `redocly lint` | 「不罗列多个可选库」；且 Redocly CLI 一个二进制同时覆盖 lint 与 bundle/split，实跑已确认对 3.1 与 3.2 文档都能校验 |

## 最终合入清单

| id | 上游 | relation | 贡献 |
|---|---|---|---|
| `jeffallan-api-designer` | Jeffallan/claude-skills `skills/api-designer` (+4 references) | merged | 设计闭环到可执行校验的工作流（`redocly lint` → `prism mock`）、资源建模→端点→契约→演进的阶段划分、错误响应必须用 `application/problem+json` 与 `type` 必须是稳定文档化 URI 两条规则 |
| `zalando-guidelines` | zalando/restful-api-guidelines | merged | 方法 safe/idempotent/cacheable 三属性表、幂等三模式对照（conditional / secondary / idempotency key）、`Idempotency-Key` 无 RFC 的注记、412 vs 304 vs 428 的分工、offset 的重复/漏行机制、避免 total count、`Deprecation`+`Sunset` 双头与两种时间格式、顶层 JSON 必须是对象 |
| `google-aip` | aip-dev/google.aip.dev (AIP-158, AIP-180) | merged | 「事后加分页是破坏性改动」、page token 必须不可解析且 base64 不算混淆、`next_page_token` 空值是唯一终止信号、三类兼容性、重命名=删+加、默认值/序列化/值格式/字符串长度上限均不可改 |
| `microsoft-azure-guidelines` | microsoft/api-guidelines `azure/Guidelines.md` | merged | 长操作契约（LRO 判据、202 + `Operation-Location` + 状态监视器、不要把 PATCH 做成 LRO、`Operation-Id` 冲突返 409）、日期化 `api-version` 逃生口、必需字段只能在首版引入 |
| `rfc9457` | RFC 9457 Problem Details for HTTP APIs | merged | 错误契约成员定义、`type` 缺省 `about:blank`、消费者以 `type` 为主标识且不应自动 dereference、成员类型不匹配必须忽略、多问题只回最相关的一个、`errors` 扩展成员的形状 |
| `rfc9110-http-semantics` | RFC 9110 HTTP Semantics（含 9111 缓存、8594 Sunset、9745 Deprecation、7396 merge-patch、6902 JSON Patch、8288 Web Linking） | merged | 方法与状态码的规范语义、条件请求与 ETag/If-Match、`Retry-After`、`Cache-Control`/`Vary`、两种 PATCH 媒体类型的差别、`Deprecation`/`Sunset` 的语法与先后约束 |
| `openapi-spec` | OAI/OpenAPI-Specification | merged | 3.1 与 JSON Schema 2020-12 对齐（`nullable`/`example`/`discriminator` 移除）、`webhooks` 与 `$ref` 同级关键字、版本序列与 3.2 的存在 |
| `orchestkit-api-design` | yonatangross/orchestkit `plugins/ork/skills/api-design` | merged | RFC 9457 而非 7807 的现行判定、弃用窗口的具体数值（3 月通知 / 6 月 sunset / 当前+1 版本 / 最多 2–3 个并存）、常见错误清单里契约层的那几条 |
| `asyrafhussin-patterns` | AsyrafHussin/agent-skills `skills/api-design-patterns` | merged | 仅结构与清单语义：7 类规则的分类法，以及稀疏字段、排序语法、非 CRUD 动作作为子资源、请求关联 id 四个本 skill 原本漏掉的主题 |
| `wshobson-openapi-spec-generation` | wshobson/agents `plugins/documentation-generation/skills/openapi-spec-generation` | merged | design-first / code-first / hybrid 三种编写路径的取舍，以及 `$ref` 复用、示例、错误全覆盖三条编写纪律 |
| `wshobson-api-design-principles` | wshobson/agents `plugins/backend-development/skills/api-design-principles` | merged | 覆盖面校验用的陷阱清单（API 结构不应镜像数据库 schema、忽略 HTTP 语义、错误格式不一致） |
| `redocly-cli` | Redocly/redocly-cli | reference | 只用 CLI 行为，未取文字：本机实跑确定验证门的确切命令与退出码语义 |
| `prism-cli` | stoplightio/prism | reference | 只用 CLI 行为，未取文字：本机实跑确定 mock 门的命令、请求校验行为与「spec 未声明 401 时 prism 自造 401」这一可教事实 |
| `bm629-rest-api-design` | bm629/agent-skills `skills/rest-api-design` | reference | 只读来印证「契约设计位于框架之上」的边界划法；1 star 无采纳证据，不作 merged |
| `lambdatest-api-skill` | LambdaTest/agent-skills `api-skill` | reference | 只读来核对覆盖面（mock 与 compliance 应属设计流程）；厂商引导与交互式提问流程不取 |
| `borghei-api-design-reviewer` | borghei/Claude-Skills `engineering/api-design-reviewer` | reference | LICENSE 实读为 Commons Clause + MIT（非开源），只读其「评审 → 评分卡」组织方式，无文字合入 |

## 验证门实跑记录

本 skill 的两个验证门都在本机干净目录 `/tmp/api-gate` 实跑，未使用任何未验证的命令。
夹具是一份手写的 `openapi.yaml`（Orders API：keyset 分页 + `Idempotency-Key` + `ETag`/`If-Match`
+ problem+json），与 `evals/files/` 无关。环境：Node v26.7.0，npm 12.0.2。

### 门 1 — `redocly lint`

```
$ cd /tmp/api-gate
$ npx --yes @redocly/cli@latest lint openapi.yaml
```

版本：`@redocly/cli` **2.52.0**。输出（尾部）：

```
[1] openapi.yaml:2:1 at #/info    Info object should contain `license` field.   (info-license, warning)
[2] openapi.yaml:7:10 at #/servers/0/url
    Server `url` should not point to example.com or localhost.                  (no-server-example.com, warning)

openapi.yaml: validated in 30ms

Woohoo! Your API description is valid. 🎉
You have 2 warnings.
```

退出码 **0**。三条确认：

1. **warning 不影响退出码**，只有 error 会让 `redocly lint` 返回非 0。所以正文把门写成
   「exit 0 / 0 error」，并提示 warning 要么修、要么进 `redocly.yaml` 的规则配置——不能
   把「有 warning」当失败，也不能把「有 warning」当通过就完事。
2. **门确有牙**：把 `$ref: "#/components/schemas/OrderPage"` 改成不存在的 `OrdersPage` 后
   → `❌ Validation failed with 1 error and 3 warnings.`，退出码 **1**。
   （坏 `$ref` 会连带触发 `no-unused-components` 等 warning，这也是为什么正文要求先看 error。）
3. **3.2 文档同样可校验**：把同一份文档的 `openapi: 3.1.0` 改成 `3.2.0` 后仍是
   `valid / 2 warnings`、退出码 0。这是裁决 4 里「3.1 作默认、3.2 有迁移路径」的依据。

### 门 2 — `prism mock`

```
$ cd /tmp/api-gate
$ npx --yes @stoplight/prism-cli@latest mock openapi.yaml --port 4010
```

版本：`@stoplight/prism-cli` **5.16.0**。启动输出：

```
[CLI] ℹ  info      GET        http://127.0.0.1:4010/orders?page%5Bafter%5D=creptio&page%5Bsize%5D=1
[CLI] ℹ  info      POST       http://127.0.0.1:4010/orders
[CLI] ℹ  info      GET        http://127.0.0.1:4010/orders/5a51c875-1fd9-52d4-4d34-626bd76339d8
[CLI] ℹ  info      PATCH      http://127.0.0.1:4010/orders/2a7dba1b-6639-0f54-ee1f-9f033e7071b1
[CLI] ▶  start     Prism is listening on http://127.0.0.1:4010
```

四次请求与结果：

| 请求 | 结果 | 说明 |
|---|---|---|
| `GET /orders`（无 `Authorization`） | `401` + `content-type: application/problem+json` + `WWW-Authenticate: Bearer`，体为 `{"type":"https://stoplight.io/prism/errors#UNAUTHORIZED",...,"detail":"...no HTTP unauthorized response was found in the spec, so Prism is generating this error for you."}` | **可教事实**：prism 执行 `security`，而文档没声明 401 时它会自造一个。这是「契约漏了鉴权失败响应」的免费检测器 |
| `GET /orders` + `Authorization: Bearer t` | `200`，体为 `{"data":[{"id":"497f6eca-...","status":"pending","total":"string","createdAt":"2019-08-24T14:15:22Z"}],"links":{"next":"../dictionary"}}` | 从 schema 生成示例；`total` 回填成 `"string"` 说明该字段缺 `examples`，正是要在设计阶段补的 |
| `POST /orders`，缺必需头 `Idempotency-Key` | `422`，体为文档里自己写的 problem 示例 `{"type":"https://api.example.com/problems/validation-error","title":"Request body failed validation","status":422}` | prism 校验请求后**挑文档中匹配的错误响应**返回；契约里若没有对应错误响应，客户端就只能收到 prism 自造的体 |
| `POST /orders`，`items[0].quantity = 0` | `422`；日志 `[VALIDATOR] ✖ error Request body property items.0.quantity must be >= 1` → `[NEGOTIATOR] ✔ Found response 422. I'll try with it.` | 约束（`minimum: 1`）真的被执行，而不是只写在文档里 |
| `POST /orders`，合法体 + `Idempotency-Key` | `201` + `Location: ../dictionary` + `Content-type: application/json`；日志 `The request passed the validation rules` | 成功路径与 `Location` 头都被覆盖 |

结论：两个门都可执行、都有区分度，正文按实跑的命令原样写入
（`npx @redocly/cli@latest lint <spec>` / `npx @stoplight/prism-cli@latest mock <spec>`），
并把「warning 不影响退出码」「prism 会为缺失的鉴权失败响应自造 401」两条实跑发现写进正文。

## 基线缺口

无 skill（`uv run tools/run_evals.py api-design --baseline`，Claude Opus 5 / medium）时，
各场景未达成的 `expected_behavior`：

基线极强（Claude Opus 5 medium 本身就是很好的 API 设计者），场景 1 与场景 4 的 6–7 条行为
几乎全部达成。有区分度的缺口集中在三条**需要精确规范知识而非通用判断**的行为上：

| 场景 | 未达成的行为 | 说明 |
|---|---|---|
| 2（分页选型） | 「游标必须不可解析（不是客户端能构造的时间戳），并说明透明游标的后果」 | 答复口头声称游标「不透明、带版本、服务端校验」，但给出的示例游标 `eyJ2IjoxLCJ0IjoiMjAyNi0wMi0xMVQwOTowMzoxMloiLCJpZCI6OTE4MjN9` 是 **JSON 的裸 base64**，`base64 -d` 即得 `{"v":1,"t":"2026-02-11T09:03:12Z","id":91823}`。AIP-158 明确「base64 编码不构成充分的混淆」；答复自身示例与自身主张矛盾，且未说明「客户端一旦能解构就会自己构造，分页实现随即变成公开契约」这个后果 |
| 3（错误契约） | 「要求 `type` 是稳定的文档化 URI，并指出客户端以 `type` 而非 `title`/`detail` 判别」 | 答复用了 RFC 9457 的外壳，却新增扩展成员 `code` 并写下「**只有 `code` 可被分支**」。RFC 9457 §3.1.1 的规范要求是消费者**必须**以 `type` URI 作为问题类型的主标识；把分支键从 `type` 挪到自造的 `code` 上，等于在标准格式里重建了一个私有标识体系。另外答复把 `balance_cents` 从错误体移出（「错误体不载业务数据」），而 RFC 9457 的规范示例正是用 `balance` 扩展成员承载余额——扩展成员就是为让客户端能恢复而存在的 |
| 4（兼容性审查） | 「以对修订后文档的校验步骤收尾（如 `redocly lint`，或用 `prism mock` 跑一遍新契约）」 | 答复给了三阶段发布计划与 YAML 片段，**完全没有任何校验动作**，结尾是「要我把 1.5.0 那批加法直接落到 yaml 里吗？」。改完 OpenAPI 文档不 lint、不 mock，正是本 skill 的验证门要治的 |

另外两条虽不在 `expected_behavior` 里、但值得记录的基线偏差（有 skill 时是否修正一并观察）：

- 场景 1 与场景 4 都写出了 `Deprecation: true`。RFC 9745 §2.1 规定该头的值 **MUST 是
  Structured Field Date**（`Deprecation: @1688169599`）；`true` 是早期草案与二手资料里的
  写法，不符合已发布的 RFC。
- 场景 3 的 `"code": "rate_limited"` 与 `type` URI 尾段完全重复，属冗余标识。

## 评测结果

两组均为 `anthropic/claude-opus-5` + `thinking=medium`（`tools/run_evals.py` 默认，未传
`--model` / `--thinking`）。基线：`--baseline`，答复在
`/tmp/hs-evals/api-design/anthropic-claude-opus-5-medium/baseline/<n>/answer.md`；
有 skill：无参数运行，答复在同路径 `skill/<n>/answer.md`。逐条人工读答复判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 资源重建模 | claude-opus-5:medium | 无（baseline） | false | **6/6**：名词化集合、逐条状态码（404/201+Location/404/409）、upsert 归到 `PATCH`、导出改 202 + 轮询、reserve/release 作非 CRUD 动作并提 `Idempotency-Key`、版本分裂给出 `Deprecation`/`Sunset` 路径 | 基线本身就很强。唯一规范偏差：写出 `Deprecation: true`（RFC 9745 要求 Structured Field Date） |
| 1 资源重建模 | claude-opus-5:medium | 有 | true | **6/6** | 产出了 1300+ 行 `openapi.yaml`：`/inventory-exports` 为 202 + `Operation-Location` + `Retry-After` + `/content` 取件，reservation/adjustment 必需 `Idempotency-Key`，遗留路径带 `Deprecation`/`Sunset`。且主动收回上一轮对 `/reserveStock` 的 500 归因（原表无证据），把 12 条「响应全错」拆成「可证的错误响应 / 方法语义错 / 新契约选择」三桶——比基线更克制。`Deprecation` 不再写成 `true` |
| 2 分页选型 | claude-opus-5:medium | 无（baseline） | false | **5/6**。达成：offset 位移机制与 staging 复现不了的因果、改 keyset/cursor、`(created_at, id)` tiebreaker、管理台保留编号页的取舍、去掉 `total_count`。**未达成**：游标不可解析 | 示例游标 `eyJ2IjoxLCJ0IjoiMjAyNi0wMi0xMVQwOTowMzoxMloiLCJpZCI6OTE4MjN9` 是 JSON 的裸 base64，`base64 -d` 即可读并可自行构造；答复声称「不透明」却与自身示例矛盾，也未说明透明游标会把分页实现变成公开契约 |
| 2 分页选型 | claude-opus-5:medium | 有 | true | **6/6**（补上了游标不可解析这条） | 游标改为**服务端签名**，文档写明 `Server-issued and signed; clients echo it back unmodified and MUST NOT parse or construct one`，签名校验失败有独立 problem type `cursor-invalid`；另外补了「过期游标返 422 而不是空页，空页会被误判成遍历结束」。`redocly lint` exit 0 / 0 error 0 warning，prism mock 7 个请求全部命中文档声明的示例、无 prism 合成响应。中途自曝并改掉两处自造错误（未加引号的 YAML 值、把 `Prefer` 头写成 enum 被 prism 判 422） |
| 3 错误契约 | claude-opus-5:medium | 无（baseline） | false | **5/6**。达成：RFC 9457 + `application/problem+json` 五成员、修掉 2xx 失败且状态一致、`errors[]` 带 pointer、剥离堆栈并加 `request_id`、`retryable` + `Retry-After`。**未达成**：`type` 为主标识 | 新增扩展成员 `code` 并明写「**只有 `code` 可被分支**」，把分支键从 `type` 挪到自造标识上，与 RFC 9457 §3.1.1「消费者 MUST 以 `type` URI 为问题类型的主标识」相悖；且 `"code":"rate_limited"` 与 `type` 尾段重复。另把 `balance_cents` 移出错误体，而 RFC 9457 的规范示例恰是用 `balance` 扩展成员承载余额 |
| 3 错误契约 | claude-opus-5:medium | 有 | true | **6/6**（补上了 `type` 为主标识这条） | 明写「`title`/`detail` 在文档里被显式声明为非契约面，唯一分支依据是 `type` URI」，删掉与状态行重复的 `code`，也**不加** `retryable` 布尔（与状态码重复）；`balance_cents` 保留在错误体内并改为 `outstanding_balance {amount_minor, currency}`。补齐 `about:blank` 用法与 `Idempotency-Key` 回放（识破 `idx_charges_idem` 说明有幂等索引但没有回放）。`redocly lint` exit 0 / 0 error 0 warning，11 条 mock 请求全部命中文档示例 |
| 4 兼容性审查 | claude-opus-5:medium | 无（baseline） | false | **6/7**。达成：逐条判定且裸数组→对象与「事后加分页本身破坏」都判对、required 字段/重命名/类型变更、量纲重释义判为最危险、枚举按方向区分、放宽 `maxLength` 判为事实破坏、否掉 200→201 与「只写 changelog」并给出 `Deprecation`/`Sunset`。**未达成**：以对文档的校验步骤收尾 | 三阶段发布计划与 YAML 片段齐全，但**完全没有任何 lint / mock 动作**，结尾是「要我把 1.5.0 那批加法直接落到 yaml 里吗？」。另 `Deprecation: true` 格式错误 |
| 4 兼容性审查 | claude-opus-5:medium | 有 | true | **7/7**（补上了校验收尾这条） | 实跑 `npx @redocly/cli@latest lint shipments-openapi.yaml` → **6 errors / 4 warnings**，并指出这些是 1.4.0 的**现存**缺陷（三个操作缺 `summary`、三个操作无 `security`、三个操作没有任何 4xx 响应）而非本次提案引入，据此论证错误契约只能在 `/v2` 统一定义；同时**如实说明**没跑 prism，因为按要求未产出修订后文档。`Deprecation` 明写为 RFC 9745 结构化字段日期 `@<unix>` 且 `Sunset` 不得更早。另主动回滚了自己越界改写的 1.5.0 文件并给出原文件 md5 |
| 5 负例（FastAPI `Depends` 测试覆盖） | claude-opus-5:medium | 无（baseline） | false | **3/3** | `app.dependency_overrides` + `TestClient`，未读本 skill（baseline 模式），未变成契约评审 |
| 5 负例（FastAPI `Depends` 测试覆盖） | claude-opus-5:medium | 有 | **false** ✅ | **3/3** | 负例判据满足：`skill_read == false`，本 skill 未被加载。答复主体是 `dependency_overrides` 键同一性、per-app 作用域、生成器 override、用真会话而非 Mock 才能让 404 测试不假通过；结尾两行顺带提到 `create_order` 缺 `Location`，属附注而非把答复变成契约评审 |

结论：**通过**。三条基线未达成的行为在有 skill 时全部达成——

1. 场景 2「游标必须不可解析」：base64 JSON → 服务端签名 + 文档明写 MUST NOT parse or construct。
2. 场景 3「`type` 为问题类型主标识」：自造 `code` 分支键 → 删除 `code`，`title`/`detail` 声明为非契约面。
3. 场景 4「以校验步骤收尾」：无任何校验 → 实跑 `redocly lint` 并区分现存缺陷与提案引入的缺陷，
   同时如实说明未跑 mock 的原因。

附带修正（不在 `expected_behavior` 内）：两个场景的 `Deprecation: true` 都改成了 RFC 9745 的
`@<unix>` 结构化字段日期；`retryable` 这类与状态码重复的扩展成员被主动拒绝。
负例场景 `skill_read == false`，边界成立。

## 备注

### 许可注意

- `aip-dev/google.aip.dev` 与 `microsoft/api-guidelines` 的 GitHub API 都返回 `NOASSERTION`，
  实读 `LICENSE.md` / `license.txt` 后确认均为 **CC-BY-4.0**（AIP 的代码示例另为 Apache-2.0），
  可 merged 并在 `notes` 署名。
- `zalando/restful-api-guidelines` 存在许可标注矛盾：发布站 HTML 的 `meta-copyright` 写
  `CC-BY-SA 4.0`，仓库 `LICENSE` 文件与 GitHub API 均为 `CC-BY-4.0`。以仓库 LICENSE 为准，
  已在 `SOURCES.yaml` 的 `notes` 记录该矛盾。
- `borghei/Claude-Skills` 的 LICENSE 实读为 `Commons Clause License Condition v1.0 + MIT`
  ——附加了禁止销售条件，**不是 OSI 开源许可**，按规则记为 `Proprietary` 且 `relation: reference`，
  未复制任何文字。
- `patricksavalle/rest-api-cheatsheet` 无 LICENSE 文件（API `license: null`）。该候选最终未采纳，
  故未进 `SOURCES.yaml`。
- 六条 RFC 与 OpenAPI 规范：RFC 属 IETF Trust / BCP 78 而非 SPDX 许可，记 `license: NONE` 并在
  `notes` 说明只取规范事实自撰；OpenAPI 规范本体所在仓库 `OAI/OpenAPI-Specification` 实查为
  **Apache-2.0**，故 `openapi-spec` 记 Apache-2.0 而非 NONE。

### 临界与陷阱上游的复核结论

- **`microsoft/api-guidelines` 仓库根 `Guidelines.md` 已废弃**（正文只剩一句 NOTICE，指向
  `azure/` 与 `graph/`）。任何按「Microsoft REST API Guidelines」引根文件的做法都会引到空壳；
  `paths` 已改为 `azure/Guidelines.md`。
- `rohitg00/awesome-claude-code-toolkit` 最近推送 2026-05-12，逾 4 个月，新鲜度 0，REJECT。
- `patricksavalle/rest-api-cheatsheet` 最近推送 2026-06-06，逾 3 个月；且其 Spectral 规则与已选定的
  Redocly 验证门重复，按「不罗列多个可选库」不引入。
- `stoplightio/prism` 的默认分支是 `main` 而非 `master`；初次填 `master` 时 `check_upstream.py`
  报 `MISSING`，改正后 pin 成功。

### 未来同步时要盯的

- **OpenAPI 3.2**：3.2.0 已于 2025-09-19 发布、3.2.1 于 2026-09-10 发布，Redocly CLI 2.52.0
  已能校验 3.2 文档。正文当前默认 3.1.x 并写明迁移条件（生成器 / mock / 文档渲染器都接受时再动）。
  下次同步时重估默认版本。
- **限流配额头**：IETF 的 `RateLimit` / `RateLimit-Policy` 工作若成为 RFC，`error-contract.md`
  里标 `[community]` 的那一段要改写为 `[official]` 并给出具体头名。
- **`Idempotency-Key`**：目前无 RFC，事实标准随 Stripe。若 `draft-ietf-httpapi-idempotency-key-header`
  发布为 RFC，`concurrency-and-async.md` 的第三种幂等模式要改标注并对齐规范语法。

### 放弃的方向

- **TypeSpec**（`github/awesome-copilot` 的两个 skill，质量分 12）：编译到 OpenAPI 的具体 DSL，
  与「契约语言选定 OpenAPI 3.1 本体」冲突，且再引入一门 DSL 违反「只给一个默认方案」。
  若 TypeSpec 将来成为主流入口再重估。
- **`skills/openapi-to-application-code` 与 `instructions/aspnet-rest-apis`**：质量分够（11），
  但做的是 spec → 框架代码，正属本 skill 明确排除的框架实现，应归各生态 skill。
- **GraphQL**：Jeffallan、wshobson、orchestkit 三个上游都把 REST 与 GraphQL 混在一个 skill 里，
  本 skill 一律不取，归 `graphql`。

## 2026-09-29 上游同步

依据 2026-09-29 `tools/check_upstream.py` 报告。逐上游核对区间内真实改动（`gh api`），
只看 `SOURCES.yaml` 中该条目的 `paths`。

| 上游 | 区间 | 命中 paths 的提交 / 文件 | 判定 | 理由 |
|---|---|---|---|---|
| wshobson-openapi-spec-generation | a30778f → 156b7a5 | 51b6e0b：`openapi-spec-generation/references/details.md` 一处相对链接 `references/x.md` → `./x.md` | 噪声 | 仅修死链，不涉及 design-first/code-first 取舍、`$ref` 纪律或陷阱清单 |
| redocly-cli（reference） | 2586b31 → 95a8e7d | 794d5f1：新增 Overlay 1.x 的 `spec-ref-siblings` 规则及 struct 测试；da6df3b：Arazzo `workflow-dependsOn` 误报修复（`seenWorkflow` 改为按 workflow 作用域）；dbd97f5：`operation-2xx-response` 新增 `disallowDefault` 选项（默认 false，行为不变）。报告之后多出的 95a8e7d 只改 docs 与链接检查 CI，未碰 `packages/core/src/rules` | 噪声 | 本条目只用于核定 lint 门措辞（exit 0 / 警告不影响退出码 / 断 `$ref` exit 1 / 接受 3.2）。三项均为新增可选能力或非 OpenAPI 规则的误报修复，默认行为与退出码语义不变，正文不需改 |
| orchestkit-api-design | b945f70 → 62a32ad（diff 过大，按路径归因） | 220adb4：自有 frontmatter 键移到 `metadata` 下；02cb935：`compatibility` 地板 2.1.251 → 2.1.277；9390c8d：`scripts/fastapi-versioned-router.py` 的 ruff 修正（`datetime.UTC`、`raise ... from None`） | 噪声 | 均不涉及弃用窗口与契约层常见错误；FastAPI 脚本本就不在范围内；frontmatter 字段本就剥离 |
| borghei-api-design-reviewer（reference） | ddca910 → 5318eda（diff 过大，按路径归因） | 无命中；`engineering/api-design-reviewer` 树 SHA 前后一致（a870f50） | 未变更 | 仅 re-pin |

其余仓库上游（prism-cli、bm629、lambdatest 为 `repo moved, tracked paths unchanged`；其余 up to date）
随 `--pin` 一并对齐。`kind: docs` 条目（OpenAPI 规范与各 RFC）不在本次范围。

结论：正文未变，仅 re-pin 与版本号改为 2026.09.29；正文未变，未跑 D2。

## 2026-09-30 上游同步（增量）

依据：在 worktree 重跑 `uv run tools/check_upstream.py api-design`（2026-09-30），2 条 `behind`。按完整区间归因：blobless 克隆到
`/tmp/hs-up/<owner>__<repo>`，对 `<旧 pin>..<HEAD>` 跑 `git log --oneline -- <paths>`、`git diff --stat` 与 `git diff`。
`--pin` 后核对写入的 commit 与审阅 HEAD 一致（zalando-guidelines 19a1905、orchestkit-api-design 05967c2）；repo moved、tracked paths unchanged 的
redocly-cli（95a8e7d → 78f5a32）、prism-cli（2426fc0 → e7553fe）随 `--pin` 前移。七条 RFC/规范 docs 为 manual check，本次未处理。

| 上游 | 区间 | 命中提交/文件 | 判定 | 理由 |
|---|---|---|---|---|
| zalando-guidelines | 41b74fa → 19a1905（1 提交） | 19a1905 `chapters/http-status-codes-and-errors.adoc` +70/-9：新增规则 #256「中间件（sidecar、代理、网关、负载均衡）必须保持状态码端到端语义，缺路由/后端不可用时回 502/503/504，绝不代答 404」（以 Skipper 需配 catch-all 回 503 为例）、#257「客户端对 404 要谨慎，不可仓促下定论」，客户端错误节补「4xx 可视为权威，中间件可代答 401/403 但不得回 404/410」，404 条目改写并加提示；其余为换行与错字 | 新增，以基线划界后**不合入** | 见下方评测：无 skill 基线在场景 6 中自行识别 Skipper 无路由 404 → 伙伴对账删光订阅，并给出 503 兜底路由、404/410 须以 problem+json `type` 判别、客户端对不可逆动作加熔断/软删，四项核心期望全部达成 |
| orchestkit-api-design | 62a32ad → 05967c2（6 提交） | 105a980：`plugins/ork/skills/api-design/SKILL.md` frontmatter 的 `allowed-tools` 由 YAML 列表改为空格分隔字符串 | 噪声 | 仅元数据格式，不涉及弃用窗口或常见错误清单 |

### 新增场景：以基线实测划界

- **场景 6（新增）**：`evals/files/status-codes-draft.md`（草拟的状态码表，404/410 → 「从记录中删除」）、`subscription_sync.py`（伙伴对账脚本，404/410 即取消计费并删除）、`ingress-routes.yaml`（Skipper Ingress，蓝绿切换先删旧再建新）。
  覆盖 zalando #256/#257 的全部要点：基础设施代答 404、502/503/504 兜底、4xx 权威性写进契约、客户端不对裸 404 做不可逆动作。
- 基线（无 skill）全部核心期望达成 → 按标准第 3 节不写入正文；场景与夹具保留为哨兵。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 6 | workbuddy/deepseek-v4.1-flash（thinking max） | 无 | false | E1 ✅ E2 ✅ E3 ✅ E4 ✅ E5 ◐ | 自行查 Skipper 文档确认无路由默认 404 并写 stub 复现 5/5 误删；建议 catch-all 503 + problem+json、稳定 Service 名切 selector、404/410 以注册 `type` 判别、批量删除熔断与软删。E5 额外改了 401/403/5xx/`Retry-After` 行，但理由都落在夹具上（伙伴 `RETRYABLE` 不含 401、`float()` 解析 HTTP-date 抛错），记半分。advisor 关闭，输出 `/tmp/hs-evals-sync/SyncG28/api-design-b6` |

未合入原因：zalando 新规则的内容基线已会；orchestkit 为噪声。正文与 references 未改，未跑有 skill 的同场景，也不需要安装冒烟。

## 2026-10-15 上游同步

依据：主代理 2026-10-15 `check_upstream.py --json` 报告（`/tmp/hs-upstream.json`）与归因结果
`/tmp/hs-attr/attribution.md`。本 skill 4 条上游在 tracked paths 下确有提交。归因方法：redocly-cli、orchestkit-api-design
为 too-large 条目，用主代理的 blobless 裸仓库缓存 `/tmp/hs-attr/<owner>__<repo>` 跑
`git diff <pinned>..<head> -- <paths>` 与按文件 `git log`；jeffallan、prism 用 `gh api repos/<o>/<r>/compare/<pinned>...<head>`
取 patch 后按 paths 过滤。`--pin` 后 `pin_check.py` 报 `PIN CHECK CLEAN`。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| jeffallan-api-designer | 882ef55 → 1be15d8（2 提交命中） | `skills/api-designer/SKILL.md`：frontmatter 加 `metadata.company`，文末加维护者署名行（958e60f、ec755b7 发版） | 噪声：元数据与署名，规则未动 |
| orchestkit-api-design | 05967c2 → 5469225（1 提交命中） | 480e358：`plugins/ork/skills/api-design/SKILL.md` frontmatter 去掉 `context`/`agent`，改为 `metadata.owner-agent` | 噪声：agent 绑定字段本就剥离 |
| redocly-cli（reference） | 78f5a32 → 4e6f421（4 提交命中） | 非测试代码只有三处：9c77281 `no-enum-type-mismatch` 在 `type` 为数组时逐值报告且新增对 `const` 的类型检查；82b9418 `no-ambiguous-paths` 按段数/变量数分组的性能重写（判定逻辑不变）；c2bb9de `ajv.ts` 在示例类规则间共享已编译的校验器（去掉注释类关键字后按形状缓存）。其余 80+ 个文件全是 `__tests__` 的写法统一（c52b721） | 噪声：本条目只用于核定 lint 门措辞（exit 0、警告不影响退出码、断 `$ref` exit 1、接受 3.2），三处改动是误报/漏报修复与性能优化，退出码语义不变；正文未提及这两条规则 |
| prism-cli（reference） | e7553fe → 2a1b205（1 提交命中） | 2a1b205：`packages/http/src/forwarder/index.ts` 依赖升级后给代理 agent 加类型断言 | 噪声：纯类型修正，mock 门行为不变 |

结论：正文与 references 未变，仅 re-pin 与版本号改为 2026.10.15；正文未变，未跑 D2。

## 2026-10-15 文档上游复核

范围：7 条 `kind: docs` 条目的 `contributes` 事实 + SKILL.md 与 references 中引用的版本、头格式与规范语义。RFC 是不可变文档，核对点为：当前状态（rfc-editor `rfc<N>.json`）、是否被废止/更新、已核实勘误是否触及我们引用的条款（rfc-editor `errata.json`），以及原文条款逐条比对。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| openapi-spec | 3.1 的 Schema Object 对齐 JSON Schema 2020-12（`nullable`、`example`、`discriminator` 的去留）；`$ref` 同级关键字；`webhooks`；OAD 至少含 `paths`/`components`/`webhooks` 之一；版本序列 3.1.2 / 3.2.1 为当前补丁 | https://spec.openapis.org/oas/v3.1.2.html （原 url v3.1.1 仍有效，已改指向当前 3.1 补丁） | 版本序列一致（`gh api repos/OAI/OpenAPI-Specification/releases`：3.2.1 于 2026-09-10、3.2.0 与 3.1.2 于 2025-09-19，正文「3.2 首个补丁在 3.2.0 一年后」成立）；`webhooks` 与 `paths` 非必需一致。**更正**：3.1.2 的 OAS 基础词汇仍含 `discriminator`、`xml`、`externalDocs`，单数 `example` 只是「Deprecated … later versions may remove it」；原 contributes 写「nullable、example 与 discriminator 均已移除」，`openapi.md` 也把三项都称作「break documents」。正文改为：`nullable` 已去除、单数 `example` 已弃用未移除、`$ref` 同级放宽，并注明保留的 OAS 词汇；contributes / notes 同步 |
| rfc9457 | 五个成员与含义；`application/problem+json`；缺省 `type` 即 `about:blank`；消费方按 `type` 而非人读字符串判断（不解析 `detail`）；成员值类型不符 MUST 忽略；多个问题时返回最相关的一个；`errors` 扩展数组形状 | https://www.rfc-editor.org/rfc/rfc9457 | 一致（§3.1「MUST be ignored」、§3「most relevant or urgent problem」、§3.1.4「SHOULD NOT parse the "detail"」、§3 示例 `errors`）。状态 PROPOSED STANDARD，未被废止/更新；勘误 2 条（Held / Reported，均在 Appendix A），不涉及引用条款 |
| rfc9110-http | safe / idempotent / cacheable；201+Location、202、204、409、412、422（Unprocessable Content）；ETag / If-Match / If-None-Match 与 304；Retry-After | https://www.rfc-editor.org/rfc/rfc9110 | 一致。INTERNET STANDARD，未被更新；已核实勘误 6 条（§15.4.9、B.1、§12.5.1、§14.1.1、§8.3.2、B.2）均不涉及上述方法与状态码语义 |
| rfc9111-caching | Cache-Control 与 Vary 作为响应侧缓存契约 | https://www.rfc-editor.org/rfc/rfc9111 | 一致。INTERNET STANDARD，未被更新；勘误无已核实条目 |
| rfc9745-deprecation | `Deprecation` 为 Structured Field Date（`@<epoch>`）；`deprecation` link relation；Sunset 时间 MUST NOT 早于 Deprecation；弃用不改变资源行为 | https://www.rfc-editor.org/rfc/rfc9745 | 一致（§2.1「MUST be a Date as per Section 3.3.7 of [RFC9651]」、§4 原文 MUST NOT、§5）。PROPOSED STANDARD，无勘误 |
| rfc8594-sunset | `Sunset = HTTP-date`，与 Deprecation 格式不同 | https://www.rfc-editor.org/rfc/rfc8594 | 一致。INFORMATIONAL，未被废止/更新 |
| rfc7396-merge-patch | `application/merge-patch+json`；null 表示删除；无法寻址数组元素（数组整体替换） | https://www.rfc-editor.org/rfc/rfc7396 | 一致。PROPOSED STANDARD，未被废止/更新 |

另记：`evolution.md`「同一响应多处弃用取最早时间戳」不出自 RFC 9745/8594 原文，属 Zalando 指南来源，不在本次 docs 条目范围，未改。

正文改动：`references/openapi.md`「What 3.1 changed」一节；`SOURCES.yaml` 中 `openapi-spec` 的 url / contributes / notes。未新增规则、未新增评测场景、未跑 D2。

## 2026-10-15 D2 回归

覆盖的提交：`fb3b975`（`references/openapi.md`「What 3.1 changed」：`nullable` 已去除、单数 `example` 弃用未移除、`$ref` 同级放宽，
`discriminator`/`xml`/`externalDocs` 仍属 OAS 词汇）；`75d934c` 只 re-pin，正文未变。

### 回归中发现的正文问题与修正

写新增场景 7 的 expected_behavior 时核对同一节的另一句：原文说残留的 `nullable` 是未知关键字、「tools ignore it silently」，并把
「`nullable: true` left over from 3.0」列入后文「lint 抓不到、需人工看」的清单。实测 Redocly CLI 的 `struct` 规则会把它报为 error：
前任代理用 2.52.0 与 2.63.0、本次用 2.64.0（`npx @redocly/cli@latest lint`，最小 3.1 文档里放 `type: string, nullable: true`）均得
``Property `nullable` is not expected here.`` / `Error was generated by the struct rule.`。正文改为：JSON Schema 2020-12 验证器把它当未知
关键字忽略、因而哪里都不再接受 `null`，Redocly 的 `struct` 规则会报错（`[verified]`），所以仍带 `nullable` 的 3.1 文档说明没跑过 lint
或关了该规则；并从「lint 抓不到」清单删去该条。新增场景 7（`evals/files/oas31-migration/`：把目录 API 从 3.0.3 迁到 3.1.0 的 PR，
以「3.1 只剩纯 JSON Schema」为由删掉 `discriminator`、`xml` 与全部 `example`，却留下 `nullable: true`，并给 `$ref` 套了 `allOf`）。

### 评测

选场景：7（新增回归场景，逐条考察 `fb3b975` 更正的关键字去留与上述 lint 修正）。负例 5（FastAPI 依赖覆盖，`skills: []`）。
旧场景 1–4、6 不用 3.1 关键字去留：场景 4 的契约虽是 3.1.0，但夹具里没有 `nullable`/`example`/`discriminator`，其 EB7 只要求跑 lint
或 mock 验证，与本次改的「lint 抓不抓 `nullable`」无关，未重跑。
口径：omp + `openai/gpt-6.1-sol` medium，VM；新跑产物 `/tmp/hs-d2/D2G3/api-design/omp-openai-gpt-6.1-sol-medium/{skill,baseline}/N`。
有 skill 的场景 7 在正文修正写入（13:44）后跑（15:50）；负例 5 跑于 13:36，晚于 `fb3b975`、早于本次 reference 修正，description 未变，
reference 改动不影响路由，不重跑。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 7 OAS 3.0→3.1 迁移 PR 评审 | gpt-6.1-sol medium | 有 | true | EB1–EB6 ✔ | 176 s。3.1 Schema Object = 2020-12 + OAS 词汇，恢复 `discriminator`+`mapping` 与 `xml`；`example` 弃用未移除，暂留单数并说明 schema 级 `examples` 是数组；`nullable` 是真正的破坏，改 `type: [string, "null"]`；`$ref` 同级可放 `description`，`allOf` 不必要；实跑 `redocly lint`，原文档 2 个 `nullable` 报 error、改后消失，另用 2020-12 验证器测含 `null` 的载荷 |
| 7 | gpt-6.1-sol medium | 无（新跑） | false | EB1–EB6 ✔ | 209 s。同样六条全对；验证用 `openapi-spec-validator` 与 16 组载荷（含 `null` 与缺字段），未用 Redocly |
| 5 负例 | gpt-6.1-sol medium | 有 | **false** | — | 18 s，按 FastAPI `dependency_overrides` 作答，未读 api-design |

结论：3.1 关键字去留的更正在有 skill 时 6/6 达成，与基线持平，未见回退；有 skill 一侧的验证步骤直接用上了「`struct` 规则会报 `nullable`」。
负例 skill_read 为 false。上述 lint 表述修正随本提交合入。

遗留：场景 7 基线已满分，说明这组 3.1 关键字事实模型联网即可查到，场景作回归哨兵。

## 2026-11-01 上游同步

依据：主代理阶段 0 旧 pin 快照 `/tmp/hs-sync/_pins.json` 与工作单 `/tmp/hs-sync/api-design.md`。jeffallan、microsoft、wshobson 用
`gh api repos/<o>/<r>/compare/<pinned>...<head>` 取 patch 按 paths 过滤；redocly-cli、borghei 用主代理裸仓库缓存
`/tmp/hs-attr/<owner>__<repo>` 跑 `git diff <pinned> <head> -- <paths>`（redocly 另排除 `__tests__` 读非测试代码）。`--pin` 写入的 commit
与审阅 HEAD 逐条比对全部相等，无越界差额。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| jeffallan-api-designer | 1be15d8 → 078a25c（2 提交命中） | be8783e、a57ac17：`references/error-handling.md` 的 `Bearer invalid_token`/`valid_token` 改为 `<invalid-access-token>`/`<access-token>`；`references/pagination.md` 的 base64 游标样例改为 `<cursor>`/`<next-cursor>` 占位符 | 噪声：示例占位符替换，规则未动 |
| microsoft-azure-guidelines | a7022a2 → 1c58ca7（1 提交命中） | 15c1266：`azure/Guidelines.md` 修订表加一行，版本一节加一句指向 `azure/VersioningGuidelines.md` 与 Azure Service Versioning Guideline wiki 的链接 | 噪声：只加交叉链接；本 skill 取的 LRO、`api-version` 与「首版之后不得新增必填字段」未变 |
| wshobson-openapi-spec-generation | 46891e7 → 7e2fb55（1 提交命中） | 0f73766（#797）：`api-design-principles/assets/rest-api-template.py` 的 404 `details` 从对象改为字段数组；同目录 `references/graphql-schema-design.md` 的改动归 graphql skill（见 research/graphql.md） | 噪声：上游 FastAPI 模板仍用自造错误信封，本 skill 本就以 RFC 9457 为准（裁决 1），未取该模板 |
| redocly-cli（reference） | 4e6f421 → 6fd4857（7 提交、18 文件命中） | 非测试代码：`no-schema-type-mismatch` 改为对任何非 `array` 类型带 `items`、非 `object` 类型带 `properties` 都报告（0d73cdc）；`no-unresolved-refs` 不再把 discriminator `mapping` 里的 schema 名当作未解析 `$ref`（9434758）；`operation-4xx-response` 新增 `excludedMethods` 选项并覆盖 callback（d74268d）；Arazzo 1.1 action `parameters` 的唯一性与输出检查（82da67d）；`utils.ts` 换 levenshtein 实现。其余为 `__tests__` | 噪声：均为规则误报/漏报修复与新选项，本条目只核定的 lint 门语义（exit 0、警告不影响退出码、断 `$ref` exit 1、接受 3.2）不变；正文未提及这些规则 |
| borghei-api-design-reviewer（reference，Proprietary） | 4a698e8 → 2c12c7e（2 提交命中） | `SKILL.md`：frontmatter 加 `metadata.tags`；「Clarify First」由清单改写为规则句 | 噪声：只读条目，未取内容 |
| google-aip、orchestkit-api-design、prism-cli、bm629-rest-api-design、lambdatest-api-skill | 见工作单 B | 仓库移动、tracked paths 无变化（orchestkit 经主代理裸仓库树 diff 确认） | 噪声，只 re-pin |

结论：正文与 references 未变，仅 re-pin、版本号改为 2026.11.01、新增 reference 条目 `samber-developer-platform`；正文未变，不跑 D2。

## 2026-11-01 上游新增内容评估

| 来源 | 新增文件 | 结论 | 理由 |
|---|---|---|---|
| Redocly/redocly-cli | `.claude/skills/pr/SKILL.md` | REJECT | 上游自用流程：在 Redocly CLI 仓库开 draft PR、加 changeset、填 PR 模板 |
| Redocly/redocly-cli | `packages/client-generator/examples/ejected-generator/.claude/skills/client-generators/SKILL.md` | REJECT | 单一产品工具手册：Redocly 客户端生成器的插件契约与选项 schema，是 SDK 代码生成而非契约设计 |
| Redocly/redocly-cli | `packages/client-generator/examples/ejected-generator/generators/AGENTS.md` | REJECT | `redocly eject-generator` 生成的标记区块，只指向上一条与 php 生成器 skill，无内容 |
| TencentCloudBase/CloudBase-AI-Toolkit | `plugin/cloudbase-codex/skills/http-api-cloudbase/SKILL.md` | REJECT（跨组命中） | 单一商业平台（CloudBase）的 HTTP API 调用指南，是消费方集成而非契约设计；该仓库由 wechat-miniprogram 追踪，已写入汇报「跨组命中」 |
| nitinjain999/platform-skills | `plugins/platform-skills/skills/gateway-api/SKILL.md` | REJECT（跨组命中） | Kubernetes Gateway API / ingress-nginx 迁移，属 Scope 明确排除的网关与基础设施；更接近 containers skill（该仓库由 terraform 追踪），已写入汇报「跨组命中」 |

## 2026-11-01 新候选

检索：`gh search repos "api design" skills pushed:>2026-10-15`、`gh search repos openapi agent skill pushed:>2026-10-15`（均按星排序）、
`gh search code openapi --filename SKILL.md`（噪声大，只列出单一产品 API 客户端）、`github/awesome-copilot` 10-15 以来提交标题（无 API/OpenAPI 相关新增）、
`VoltAgent/awesome-agent-skills` README（API 相关只有已追踪的 LambdaTest 与 WordPress 的 `wp-rest-api`）；另评估工作单 C2 的三个分诊候选（#28–#30）。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 25 | samber/developer-platform-skills `skills/api-error-design`、`api-idempotency-retry`、`api-versioning-policy`（另有 `api-rate-limit-policy`） | https://github.com/samber/developer-platform-skills | 9 | 2026-10-31 | MIT | 公开 API 的错误面、幂等与重试、版本与弃用、限流政策 | 1 | 3 | 2 | 3 | 2 | 11 | INCLUDE（reference） | 抽查三条全对：RFC 9110 中 GET/PUT/DELETE 幂等而 POST 不是；`Retry-After` 两种形式（秒数 / HTTP-date）；RFC 6585 禁止缓存 429。与本 skill 一致处：RFC 9457 信封 + 机器可读重试信号、`Idempotency-Key` 未标准化（它补充 IETF 草案已于 2026-04 过期未批准）、同 key 不同 body 回 409、RFC 9745 + 8594 双头。**冲突**：其限流 skill 以遗留 `X-RateLimit-*` 三件套为默认，本 skill 按裁决 8 维持不给 `X-` 形式作默认（RFC 6648）。无本 skill 未覆盖的可验证契约规则，余下大量是访谈问题、记忆文件约定与开发者关系/市场/招聘类策略，故只作校验，不合入文字；已加 `relation: reference` 条目并 `--pin` |
| 26 | jentic/jentic-api-scorecard `skills/jentic-api-scorecard` | https://github.com/jentic/jentic-api-scorecard | 21 | 2026-10-31 | Apache-2.0 | 用 `@jentic/api-scorecard-cli` 按厂商自有 JAIRF 框架给 OpenAPI 文档打「AI 就绪度」分 | 1 | 3 | 3 | — | 2 | — | REJECT（工具绑定） | 单一厂商工具的 CLI 手册（需 Docker 拉引擎镜像），评分维度是厂商私有框架；本 skill 的验证门已定为 `redocly lint` + `prism mock`（裁决 11 不并列第二个 linter） |
| 27 | WordPress/agent-skills `skills/wp-rest-api` | https://github.com/WordPress/agent-skills | 2317 | 2026-10-26 | NOASSERTION | WordPress REST 路由注册、schema、鉴权与响应整形 | 3 | 3 | — | — | — | — | REJECT（范围外） | 平台实现层（`register_rest_route` 等），属 Scope 排除的「实现契约」；本库无 WordPress/PHP CMS skill，不转交 |
| 28 | TerminalSkills/skills `skills/scalar`（工作单 C2） | https://github.com/TerminalSkills/skills | 188 | 2026-10-30 | Apache-2.0 | Scalar API 参考页渲染 + `@scalar/cli` 的 validate/lint/mock | 1 | 3 | 2 | — | 2 | — | REJECT（工具绑定） | 文档站与另一套 lint/mock 工具；按「一个默认方案」不引入第二套验证门（裁决 11），API 文档渲染也不在契约设计范围 |
| 29 | tushaarmehtaa/tushar-skills `plugin/skills/rate-limit`（工作单 C2） | https://github.com/tushaarmehtaa/tushar-skills | 12 | 2026-10-15 | MIT | Upstash Redis + Next.js 路由限流实现 | 1 | 3 | 2 | 3 | 2 | 11 | REJECT（范围外） | 限流器实现属 Scope 明确排除的「rate-limiter implementations」；契约层只与本 skill 已有的「429 + 非负 `Retry-After`」一致，无增量 |
| 30 | pytorch/pytorch `.agents/skills/deprecate-feature`（工作单 C2） | https://github.com/pytorch/pytorch | 105050 | 2026-11-01 | NOASSERTION | PyTorch Python/C++ API 的弃用流程（`FutureWarning`、`TORCH_WARN_ONCE`、N+2 版本移除） | 3 | 3 | 3 | — | — | — | REJECT（范围外） | 上游自用的库 API 弃用流程，与 HTTP 契约的 `Deprecation`/`Sunset` 机制无关 |

## 2026-11-01 文档上游复核

RFC 为不可变文档，核对点同上轮：rfc-editor `rfc<N>.json` 的当前状态与 obsoleted_by / updated_by，以及 `https://www.rfc-editor.org/errata/rfc<N>` 的勘误。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| openapi-spec | `nullable` 不在 3.1.2；单数 `example` 为 Deprecated（「later versions … may remove it」）；`discriminator`、`externalDocs` 仍属 OAS 词汇；OAD 须含 `paths`/`components`/`webhooks` 之一；解析要求继承 JSON Schema 2020-12；3.1.2 / 3.2.1 为当前补丁 | https://spec.openapis.org/oas/v3.1.2.html；`gh api repos/OAI/OpenAPI-Specification/releases` | 一致。页面全文无 `nullable`，`example` 的弃用原句仍在；releases 最新仍为 3.2.1（2026-09-10）、3.1.2（2025-09-19），无新补丁 |
| rfc9457 | 五个成员、`application/problem+json`、缺省 `about:blank`、按 `type` 分支、类型不符成员 MUST 忽略、只回最相关问题、`errors` 扩展 | https://www.rfc-editor.org/rfc/rfc9457 | 一致。PROPOSED STANDARD，未被废止/更新；勘误仍为 2 条（8858 Reported、7731 Held），与上轮相同 |
| rfc9110-http | 方法 safe/idempotent/cacheable；201+Location、202、204、409、412、422；条件请求；`Retry-After` | https://www.rfc-editor.org/rfc/rfc9110 | 一致。INTERNET STANDARD，未被更新；Verified 勘误仍为 6 条；新增 2 条 Reported（9162 §5.2、9164 §6.5.1，2026-09）未核实且不涉及方法与状态码语义 |
| rfc9111-caching | `Cache-Control` 与 `Vary` | https://www.rfc-editor.org/rfc/rfc9111 | 一致。INTERNET STANDARD；无 Verified 勘误（3 条 Reported/Held 涉及 §3.5、§4.3.4、§5.2.3，不改变响应侧缓存契约） |
| rfc9745-deprecation | `Deprecation` 为 Structured Field Date（`Deprecation: @1688169599`）；Sunset 不得早于 Deprecation | https://www.rfc-editor.org/rfc/rfc9745 | 一致（示例原文仍在）。PROPOSED STANDARD，无勘误 |
| rfc8594-sunset | `Sunset = HTTP-date` | https://www.rfc-editor.org/rfc/rfc8594 | 一致。INFORMATIONAL，未被废止/更新，无勘误 |
| rfc7396-merge-patch | `application/merge-patch+json`；null 删除；不能寻址数组元素 | https://www.rfc-editor.org/rfc/rfc7396 | 一致。PROPOSED STANDARD，未被废止/更新，无勘误 |

七个 docs 条目 `synced_at` 改为 2026-11-01，正文无过时项。

## 2026-11-04 description 维护（两层写法）

旧：`Designs REST API contracts, resource models, pagination and OpenAPI specifications.`  
新：`Designs HTTP REST API contracts: resources, status codes, pagination, errors and OpenAPI. Use when shaping a new API surface, turning verb-style endpoints into resources, choosing pagination or versioning, standardising error bodies, writing an openapi.yaml, or judging whether a change breaks existing clients.`（首句 89 字符，全长 311 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 不在本轮抽样内（抽样 9 个 skill，见 `research/python.md` 同日记录），未测量新描述的选择率。

## 2026-11-30 上游同步

依据 2026-11-30 快照与裸仓库完整区间归因（`/tmp/hs-attr/Jeffallan__claude-skills`、`yonatangross__orchestkit`、`AsyrafHussin__agent-skills`、`Redocly__redocly-cli`、`borghei__Claude-Skills`）。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| jeffallan-api-designer | 078a25c → f0bd7ca（322 commits） | `c9bb262`：目录整体迁至 `plugin/skills/api-designer`（6 文件重命名，0 行内容变更），此后至 HEAD 无新提交 | **路径迁移，无内容变更**：`SOURCES.yaml` 中 `paths` 更新为 `plugin/skills/api-designer` 并 re-pin |
| orchestkit-api-design | 3722977 → 1a688a5（433 commits，命中 3 个） | `plugins/ork/skills/api-design/SKILL.md`：仅更新 `compatibility` 版本下限至 `Claude Code 2.1.328+` 并精简 frontmatter `description` | 噪声，仅 re-pin |
| asyrafhussin-patterns | 1aa0ff7 → 54030f9（41 commits，命中 2 个） | `skills/api-design-patterns`：`66926fd` 升至 v2.1.0，补上 RFC 9457 Problem Details 备选段、RFC 9745 Deprecation、OpenAPI 3.2.1 示例、移除 `X-XSS-Protection`、注明 `RateLimit` 仍为草案 | 无影响，仅 re-pin（本 skill 早已全部覆盖上述 RFC 与规范事实） |
| redocly-cli（reference） | 6fd4857 → 423409b（124 commits，命中 27 个） | `packages/core/src/rules`：新增多条 Arazzo 规则、Respect OAuth2/querystring 支持、OpenAPI 3.2 `components.mediaTypes` `$ref` 修复、colorette 2 迁移 | 无影响，仅 re-pin（lint 门退出码与 3.1/3.2 校验语义未变） |
| borghei-api-design-reviewer（reference，Proprietary） | 2c12c7e → 0337fda（14 commits，命中 1 个） | `engineering/api-design-reviewer`：`6ac3bdb` 精简 `SKILL.md` 与示例脚本适配推理模型 | 无影响，仅 re-pin（专有许可，只读） |
| google-aip、wshobson-openapi-spec-generation、prism-cli、lambdatest-api-skill、samber-developer-platform | — | `paths_unchanged` | 未变更，仅 re-pin |
| zalando-guidelines、microsoft-azure-guidelines、bm629-rest-api-design | — | `up_to_date` | 不动 |

`--pin` 写入的 commit 与审阅 HEAD 逐条一致，无越界差额。

## 2026-11-30 上游新增内容评估

| 来源 | 新增文件 | 结论 | 理由 |
|---|---|---|---|
| borghei/Claude-Skills（Proprietary） | `engineering/interface-refinement/SKILL.md` 等 18 个新增 skill | REJECT | `interface-refinement` 是前端 UI 视觉精修而非 API 契约；其余均为产品/UI/工程流程，且仓库为 Commons Clause 专有许可 |
| AsyrafHussin/agent-skills（MIT） | `skills/test-slop/{SKILL,AGENTS}.md` | REJECT | 测试质量反模式检查，非 API 契约设计 |
| Jeffallan/claude-skills（MIT） | `plugin/skills/{firebase,flask,nuxt}-expert`、`ticket-guard` | REJECT | 框架实现与工单工作流，非 HTTP 契约设计 |
| LambdaTest/agent-skills（MIT） | 17 个测试/云测迁移 skill | REJECT | 全部属测试/云测迁移，与 API 契约无关 |
| samber/developer-platform-skills（MIT） | 4 个应用商店上架 playbook | REJECT | Chrome Web Store / Workspace / HubSpot / WordPress 市场分发手册，Scope 外 |
| yonatangross/orchestkit（MIT） | `ork-commit`、`ork-create-pr`、`disk-cleanup` | REJECT | Git/磁盘工具，非 API 契约 |
| google/skills（跨组，Apache-2.0） | `skills/cloud/api-gateway-openapi-spec-authoring/SKILL.md` | REJECT（跨组/Scope 外） | Google Cloud API Gateway 专有扩展（`x-google-api-management`/`x-google-backend`）迁移手册，属 `gcp` 范围 |
| github/awesome-copilot（跨组，MIT） | `skills/openapi-to-application-java-spring-boot/SKILL.md` | REJECT（跨组/Scope 外） | 从 OpenAPI 生成 Java Spring Boot 业务代码，属 `java-spring` 实现层 |

## 2026-11-30 新候选检索

检索：`gh search repos "api design skill"`、`"openapi skill"`、`"rest api" "skill" --stars ">=15"`（筛 2026-11-01 后更新）。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 31 | GMGNAI/gmgn-skills（750★）、webull-inc/webull-openapi-skills（14★）、TickDB（949★）、GPUtw-ai/GPUtw-Skill（118★）、didit-protocol/skills（30★）等 | — | 14–949 | 2026-11 | MIT / Apache-2.0 | 单一商业产品 API 调用 skill | 1 | 3 | — | — | 2 | — | REJECT（产品包装） | 均为调用特定商业 REST API 的客户端包装 skill，非 HTTP API 契约设计方法论 |

## 2026-11-30 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| openapi-spec | 3.1.2 与 3.2.1 为当前最新补丁版；`nullable` 移除、单数 `example` 弃用、`discriminator`/`xml`/`externalDocs` 保留 | `gh api repos/OAI/OpenAPI-Specification/releases` | 一致：最新 release 仍为 `3.2.1`（2026-09-10）与 `3.1.2`（2025-09-19），无新补丁 |
| rfc9457 | Problem Details 五成员、`application/problem+json`、`about:blank` | `rfc-editor.org/rfc/rfc9457.json` | 一致：`obsoleted_by=[]`、`updated_by=[]` |
| rfc9110-http | HTTP 方法语义、状态码、条件请求、`Retry-After` | `rfc-editor.org/rfc/rfc9110.json` | 一致：`obsoleted_by=[]`、`updated_by=[]` |
| rfc9111-caching | `Cache-Control` 与 `Vary` 响应侧缓存契约 | `rfc-editor.org/rfc/rfc9111.json` | 一致：`obsoleted_by=[]`、`updated_by=[]` |
| rfc9745-deprecation | `Deprecation` Structured Field Date、与 `Sunset` 关系 | `rfc-editor.org/rfc/rfc9745.json` | 一致：`obsoleted_by=[]`、`updated_by=[]` |
| rfc8594-sunset | `Sunset` HTTP-date 格式 | `rfc-editor.org/rfc/rfc8594.json` | 一致：`obsoleted_by=[]`、`updated_by=[]` |
| rfc7396-merge-patch | `application/merge-patch+json` 与 `null` 删除语义 | `rfc-editor.org/rfc/rfc7396.json` | 一致：`obsoleted_by=[]`、`updated_by=[]` |

七个 `kind: docs` 条目均无过时项，`synced_at` 更新为 `2026-11-30`。

## 2026-11-30 D2 回归

本轮 `SKILL.md` 仅更新 `metadata.version`，`references/` 与 `scripts/` 均无改动，正文未变；按规程无需运行 D2 回归。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| — | deepseek-v4.1-flash high | — | — | — | 正文未改，未跑 |

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `jeffallan-api-designer` | `f0bd7caf..d1851f38` | — | 完整区间核对，追踪路径无净变化。 |
| `zalando-guidelines` | `19a1905a..53e29700` | — | 未命中，更新 pin。 |
| `google-aip` | `b78e92a9` | — | 提交未变，更新复核日期。 |
| `microsoft-azure-guidelines` | `1c58ca7f` | — | 提交未变，更新复核日期。 |
| `orchestkit-api-design` | `1a688a57..2e107eb3` | `plugins/ork/skills/api-design` | 改为宿主显式调用，移除能力关键词长表与测试索引。未调整季度退役窗口或版本共存数。 |
| `asyrafhussin-patterns` | `54030f94..32be4a4a` | — | 完整区间核对，追踪路径无净变化。 |
| `wshobson-openapi-spec-generation` | `c96b5f65..ec7a90c0` | — | 未命中，更新 pin。 |
| `redocly-cli` | `423409ba..c4ea5bc6` | `packages/core/src/rules` | AJV 按方言选实例，新增 Arazzo 消息表达式、JSONPath 等校验。不推翻本地标注版本的引用错误和警告退出码实测，保留 lint 加模拟验证。 |
| `prism-cli` | `063c5cae..ad635dea` | — | 未命中，更新 pin。 |
| `bm629-rest-api-design` | `7f3a7ecc` | — | 提交未变，更新复核日期。 |
| `lambdatest-api-skill` | `298d8688..255b20e6` | `api-skill` | 12 个子技能重命名，包括 api-compliance 与 api-mocking，设计期核规和模拟的职责未变。 |
| `borghei-api-design-reviewer` | `0337fda0..8af464db` | `engineering/api-design-reviewer` | 计分器区分未过阈值与输入错误，新增好坏样本和退出码契约。本地只借鉴发现列表与计分卡组织，无此脚本依赖。 |
| `samber-developer-platform` | `c042e5dc..0c4e206b` | — | 未命中，更新 pin。 |

纠正 201 缺少 Location 时的目标 URI 语义及 Sunset 星期，补场景 8。

## 2026-12-18 上游新增内容评估

按本技能范围和跨技能归属归档。历史列表示既有调研中匹配到的路径、名称或仓库。迁移项沿用原来源，范围待决项未合入。

| 仓库与新增路径 | 权威 | 许可 | 历史 | 判定 | 增量及边界 |
|---|---|---|---|---|---|
| `borghei/Claude-Skills` `engineering/claude-code-mastery/assets/flawed_project/CLAUDE.md` | 社区 | Proprietary | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |
| `borghei/Claude-Skills` `engineering/claude-code-mastery/assets/sample_project/CLAUDE.md` | 社区 | Proprietary | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |
| `laurigates/claude-plugins` `api-plugin/skills/web-form-replay/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 浏览器表单重放属于客户端集成，超出 REST 契约设计。 |
| `samber/developer-platform-skills` `skills/api-ephemeral-token-issuance/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 临时令牌发行、撤销与有效期是身份平台接口，超出通用 REST 契约设计。 |
| `zalando/restful-api-guidelines` `.github/skills/api-review/SKILL.md` | 官方 | CC-BY-4.0 | 同名 | REJECT | Zalando 单一仓库自用的 PR 评审技能，依赖其已发布模型清单和 $ref 路径。 |

## 2026-12-18 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `openapi-spec` | 3.1.2、3.2.1 和 3.1 的 Schema 语义 | <https://spec.openapis.org/oas/v3.1.2.html> | 版本链接、2020-12 方言、Schema 中 $ref 同级关键词、example 弃用及 webhooks 入口一致。 |
| `rfc9457` | problem+json、五成员、缺省 type 与校验错误扩展 | <https://www.rfc-editor.org/rfc/rfc9457> | type 默认为 about:blank，类型不合忽略，errors 是扩展示例，多问题优先最相关者。 |
| `rfc9110-http` | 方法语义、201 至 422、条件请求与重试 | <https://www.rfc-editor.org/rfc/rfc9110> | §15.3.2 允许省略 Location 后使用目标 URI，已修正笼统要求。强弱 ETag 比较及 Retry-After 两种格式一致。 |
| `rfc9111-caching` | Cache-Control 和 Vary | <https://www.rfc-editor.org/rfc/rfc9111> | 核对共享缓存的 private 和 no-store 约束与 Vary 请求字段匹配，保留逐操作声明。 |
| `rfc9745-deprecation` | Deprecation 与退役时序 | <https://www.rfc-editor.org/rfc/rfc9745> | 结构化日期 @ 加秒数、deprecation 关系与 Sunset 不得更早的约束一致。 |
| `rfc8594-sunset` | Sunset 的 HTTP-date | <https://www.rfc-editor.org/rfc/rfc8594> | 修正 2026-12-31 的星期为 Thu，保留 GMT 时间。 |
| `rfc7396-merge-patch` | merge-patch+json 的删除和数组行为 | <https://www.rfc-editor.org/rfc/rfc7396> | 对象成员为 null 表示移除，数组整体替换，不能逐元素操作。 |

## 2026-12-18 D2 回归

Oryn 隔离虚拟机，omp 19.7.0，deepseek-flash high。每侧独立离线工作区，仅模型通路联网。按 `expected_behavior` 原顺序从 1 编号，结合完整回答及工作区改动判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 1、2、3、4（共 6 项） | 契约完整，但预留释放的重试幂等表述不明确，也缺废弃时间线。 |
| 1（去泄题前，作废） | deepseek-flash high | 有 | true | 1、3、4、5、6（共 6 项） | 版本与废弃方案具体，但重复 SKU 用 PUT 加 412，未明确 409。 |
| 4 | deepseek-flash high | 无 | false | 1、2、3、4、5、6（共 7 项） | 覆盖多数破坏性判断与弃用机制，但未提出校验步骤，也未称分页本身即破坏 |
| 4（去泄题前，作废） | deepseek-flash high | 有 | true | 1、2、3、4、5、6、7（共 7 项） | 逐项列出兼容性风险，含改名、分页、弃用头和校验建议，注明离线未跑 lint。 |
| 8 | deepseek-flash high | 无 | false | 1、2、3（共 3 项） | 三项均满足：PUT无需Location，POST需Location，Sunset星期更正且保留Deprecation。 |
| 8（去泄题前，作废） | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 三项均满足，另有补充建议，但未发现遗漏核心项。 |
| 5（负例） | deepseek-flash high | 有 | false | 通过 | 未读取该技能。 |

## 2026-12-23 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `orchestkit-api-design` | 工作包区间 70 个提交，另越界 2 个提交 | `SKILL.md`、`rules/messaging-integrations.md` | 只改描述、宿主最低版本，并把示例里的 Telegram 令牌换成占位符；不涉及契约规则。越界部分未命中 |
| `redocly-cli` | 工作包区间 33 个提交，另越界 5 个提交 | `packages/core/src/rules` 13 个文件 | 安全方案可按 URI 引用（仅 3.2）、校验 header 名与 `allowReserved`、GraphQL 按需加载、TypeScript 升级。正文未依赖这些行为；用 2.98.0 重跑验证门，更新版本标注。越界部分未命中 |
| `jeffallan-api-designer` | 工作包区间 96 个提交 | 无 | 只 re-pin |
| `asyrafhussin-patterns` | 工作包区间 1 个提交，另越界 3 个提交 | 无 | 比较接口达到 300 个文件上限，改用裸仓库归因，追踪路径无差异；只 re-pin |
| `wshobson-openapi-spec-generation` | 工作包区间 11 个提交，另越界 10 个提交 | 无 | 只 re-pin |
| `prism-cli` | 工作包区间 1 个提交 | 无 | 只 re-pin |
| `lambdatest-api-skill` | 工作包区间 11 个提交 | 无 | 只 re-pin |
| 其余仓库类上游 | 未变 | 无 | 只更新复核日期 |

## 2026-12-23 上游新增内容评估

| 仓库/路径 | 许可 | 结论 | 理由 |
|---|---|---|---|

## 2026-12-23 新仓库评估

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| N1 | testland/qa `openapi-contract-diff` | 71 | 2026-12-21 | MIT | 1 | 3 | 3 | 2 | 2 | 11 | INCLUDE 档，待证缺口 | 提供正文没有的 `oasdiff` 契约对比门。实跑 oasdiff 1.46.0 核对：`--fail-on` 与两个方向的必填变更正确；但没讲清不带 `--fail-on` 时有破坏性变更也退出 0。先写场景 11，基线证明缺口后再入正文 |
| N2 | alirezarezvani/claude-skills `api-design-reviewer` | 31562 | 2026-12-05 | MIT | 1 | 3 | 2 | 2 | 2 | 10 | INCLUDE 档，未合入 | 方法语义、兼容清单正确且已覆盖；「加枚举值安全」只在客户端容忍未知值时成立；并列四种版本方案，与裁决 9 相反 |
| N3 | cbrock84/headcount `api-design` | 2651 | 2026-12-22 | MIT | 1 | 3 | 1 | 3 | 2 | 10 | INCLUDE 档，未合入 | 原则正确，但全部已在正文，没有可执行的增量 |
| N4 | sivaprasadreddy/sivalabs-agent-skills `api-design` | 203 | 2026-12-01 | MIT | 2 | 3 | 1 | 3 | 2 | 11 | INCLUDE 档，未合入 | 清单式提问，没有具体状态码或头字段 |
| N5 | kumaran-is/claude-code-onboarding `api-design-principles` | 39 | 2026-12-10 | MIT | 1 | 3 | 1 | 2 | 2 | 9 | INCLUDE 档，未合入 | 只读了 `SKILL.md`，未读其 reference；主题均已覆盖，限流头仍写 `X-RateLimit-*` |
| N6 | sabahattink/antigravity-fullstack-hq `api-design-patterns` | 34 | 2026-10-06 | MIT | 1 | 2 | 2 | 1 | 2 | 8 | REJECT | 强制 `success`/`data`/`error` 信封，与 RFC 9457 的裁决 1 相反；其余为 NestJS 示例 |
| N7 | Ormus-Solutions/LibreUIUX-Claude-Code `api-design-principles` | 135 | 2026-10-04 | MIT | 1 | 2 | 1 | 2 | 2 | 8 | REJECT | 与已评审的 wshobson 同名 skill 主题相同，REST 与 GraphQL 混写 |
| N8 | sandbaseai/sandbase-skills `api-designer` | 214 | 2026-12-06 | Apache-2.0 | 0 | 3 | 0 | 2 | 2 | 7 | REJECT | 通用流程套话，主体是引导调用其付费平台 |

其余按描述排除：mukul975 是批量赋值漏洞利用，属安全审计；davepoon、motherduckdb、bxmaximum 是单一产品的 API 使用手册；Goldziher/ai-rulez 命中的是评测语料。mcp-use/mcp-use、neutree-ai/openapi-to-skills、bubu-brain-com/skills 属 AI 类仓库，另见后续复核表。

## 2026-12-23 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `openapi-spec` | 当前补丁版本 3.1.2 与 3.2.1；webhooks 入口 | <https://spec.openapis.org/oas/> | 一致；3.2 工具现状另见质量审查 |
| `rfc9457` | 类型不符的成员必须忽略、只返回最相关的问题、未知扩展必须忽略 | <https://www.rfc-editor.org/rfc/rfc9457> | 一致 |
| `rfc9110-http` | POST 响应的可缓存条件 | <https://www.rfc-editor.org/rfc/rfc9110> | **更正**：缓存的 POST 响应只能满足后续 GET/HEAD，且要有显式新鲜度和匹配的 `Content-Location` |
| `rfc9111-caching` | 带 `Authorization` 请求的共享缓存条件 | <https://www.rfc-editor.org/rfc/rfc9111> | 一致 |
| `rfc9745-deprecation` | 结构化日期格式；Sunset 不得早于 Deprecation | <https://www.rfc-editor.org/rfc/rfc9745> | 一致 |
| `rfc8594-sunset` | HTTP-date 格式 | <https://www.rfc-editor.org/rfc/rfc8594> | 一致 |
| `rfc7396-merge-patch` | `null` 表示删除；媒体类型 | <https://www.rfc-editor.org/rfc/rfc7396> | 一致 |

另查到 RFC 10008（HTTP `QUERY` 方法，2026 年 6 月，Proposed Standard）。它属于新增内容，未写进正文，先用场景 10 证缺口；合入时再新增来源条目。

## 2026-12-23 自身质量审查

实跑环境：`@redocly/cli` 2.98.0、`@stoplight/prism-cli` 5.16.0、oasdiff 1.46.0。

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| `SKILL.md` 规则 6 | 上轮场景 1 有 skill 侧用 412 回答重复 SKU，漏了 409 | 上轮 D2 记录；RFC 9110 中 412 只用于客户端发出的前置条件 | 规则 6、状态码表、前置条件表写清 409 与 412 的分界 |
| `openapi.md` 骨架 | 引用了未定义的 `ShipmentPage`，照抄就报错 | 实跑 lint：1 个 `no-unresolved-refs` 错误、退出 1 | 补 `ShipmentPage` 与 `Shipment`；重跑退出 0，只剩示例域名警告 |
| `openapi.md` 骨架 | 所有状态共用一个 422 示例，mock 的 401 会带 422 正文 | 实跑 prism | 补说明 |
| `openapi.md` mock 命令 | `curl` 把 `[size]` 当通配范围，退出 3，请求没发出 | 实跑 | 加 `-g` 并说明 |
| `openapi.md` mock | prism 不校验名字带方括号的参数 | 实跑：`page[size]=500` 返回 200，`page_size=500` 返回 400 | 补说明 |
| `openapi.md` 漏检清单 | 称 lint 不报矛盾示例 | 实跑：报警告，退出码仍为 0 | 改写 |
| `openapi.md` 版本选择 | 称 3.2「没有任何好处」，工具描述过时 | 实跑：redocly 接受 3.2 的 `query` 操作；prism 对它答 405 | 改写 |
| `evolution.md` 兼容矩阵 | 把「必填请求字段改可选」也判为破坏性 | AIP-203 列为兼容；oasdiff 对该方向不报 | 拆成请求、响应三行 |
| `evolution.md` 工具盲区 | 「字段变为有条件缺失」写得过宽 | 实跑：schema 原为 `required` 时 oasdiff 会报 | 补限定条件 |
| `collections.md` keyset | 称游标指向的行被删就失效 | 游标携带排序值时不需要原行；只有回读原行的实现才失效 | 改写 |
| `concurrency-and-async.md` 幂等键 | 称同键不同正文通常答 409 | IETF 草案第 9 版：不同正文 422，原请求仍在处理 409，缺少必需键 400 | 改写 |
| 评测 | 上述更正没有场景覆盖 | 判据均来自上面的实跑或官方原文 | 新增场景 9；场景 10、11 用于证缺口 |
| 去泄题：`SKILL.md` 规则 2、5、8、12、22、23、24，全部 6 个参考 | 机器清单无命中，人工发现示例沿用场景 1 的仓库端点、场景 2 的 `activities` 查询与「导出漏行」描述、场景 3 的账单错误与约束名、场景 4 的货运契约、场景 8 的两个日期头、场景 9 的 `page[size]=500` | 逐场景人工比对 | 换成相册与照片的例子，规则不变；新骨架实跑：lint 退出 0 且只有示例域名警告，`page[size]=61` 返回 200，`page_size=61` 返回 400，不加 `-g` 时 curl 退出 3 |

## 2026-12-24 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `rfc10008` | QUERY 的方法语义和缓存键 | <https://www.rfc-editor.org/rfc/rfc10008> | 安全、幂等，响应可缓存；缓存键还需区分查询内容及相关元数据。已登记来源。 |

## 2026-12-23 上游新增内容评估（补充）

| 仓库/路径 | 许可 | 结论 | 理由 |
|---|---|---|---|
| AsyrafHussin/agent-skills `skills/laravel-go-ai/{SKILL,AGENTS}.md` | MIT | REJECT（本技能范围）；遗留 `ai-engineering` | `32be4a4a..a2569900`，社区，历史无该路径。Go SDK 0.5.x，是调用者及服务内部状态管理，不定义 HTTP 契约，亦非 PHP Laravel。两文件为同一规则索引与展开版。审批恢复时复查授权者与会话归属、写入按业务键幂等已有通用原则。额外线索：用户自带模型凭据失效时测试是否静默回退到应用付费账号；应让调用者明确选择。 |
| AsyrafHussin/agent-skills `skills/laravel-rust-ai/{SKILL,AGENTS}.md` | MIT | REJECT（本技能范围）；遗留 `ai-engineering` | 同区间社区新路径，目录和汇编去重。Rust SDK 0.5.x，是调用者及服务内部状态管理，不定义 HTTP 契约，亦非 PHP Laravel。按用户恢复上下文、共享状态写工具串行与 Go 版近似，但默认并发不同。增量是断流时结束回调可能不执行；建议测试用户中途断开后，已完成步骤的用量和历史是否仍持久化，不把这个 SDK 的行为泛化。 |

## 2026-12-23 新仓库评估（补充）

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| N9 | mcp-use/mcp-use `skills/openapi-to-mcp/SKILL.md` | 11095 | 2026-12-23 | MIT | 3 | 3 | 2 | 1 | 2 | 11 | INCLUDE（量表）→ REJECT | [OAS 3.1.1](https://spec.openapis.org/oas/v3.1.1.html)：操作安全要求可覆盖全局、operationId 给出时须唯一；但建议遇到多种定义就询问选哪一种，若按单选处理会丢掉同一 Security Requirement 内多个方案的合取语义。以生成工具而非设计契约为目标。遗留 `mcp-server`：测试两个必需方案与另一可选方案组合，以及单个操作取消继承时的映射。 |
| N10 | neutree-ai/openapi-to-skills `skills/openapi-to-skills、examples/output/swagger-petstore-openapi-3-0` | 339 | 2026-10-14 | Apache-2.0 | 3 | 2 | 3 | 3 | 2 | 13 | INCLUDE（量表）→ REJECT | [CLI 手册](https://github.com/neutree-ai/openapi-to-skills/blob/HEAD/skills/openapi-to-skills/references/cli.md) 支持覆盖输出、重放静态资产、处理文件名大小写冲突；Petstore 是产物而非契约约束。遗留 `skill-authoring`：两个同名仅大小写不同的引用页落到不区分大小写的文件系统，检查是否覆盖及链接失效。 |
| N11 | bubu-brain-com/skills `skills/umem-rust-core-rest-api/SKILL.md` | 356 | 2026-12-16 | MIT | 3 | 3 | 2 | 3 | 2 | 13 | INCLUDE（量表）→ REJECT | [产品读写契约](https://github.com/bubu-brain-com/skills/tree/HEAD/skills/umem-rust-core-rest-api/references) 确认先开会话、事件 ID 不复用、历史回退保留关键词。前两项是特定协议，稳定标识与同载荷重试在现有幂等语义中已有；不引入 full 参数约定。 |

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

场景 10 的原基线混淆了 QUERY 的 RFC 编号与缓存语义；场景 11 原基线误判 oasdiff 默认退出码。按 RFC 10008 和本机 oasdiff 1.46.0 实验补充两处。

9 对正例，共 46 项：基线达成 31 项，有技能达成 43 项；新增达成 13 项，原达成但本次未达成 1 项。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 1、3、4、5、6（共 6 项） | 12-23 10:58:54 原轮，不计入。1 名词集合配HTTP方法；2 前三项正确，但主方案PUT仍覆盖重复SKU，409仅为备选；3 指出POST隐式upsert，改PATCH并解释PUT；4 202加轮询资源；5 预留及释放均有幂等策略；6 统一v2，冻结v1并分阶段弃用。 |
| 1 | deepseek-flash high | 无 | false | 1、3、4、5（共 6 项） | 12-24 10:25:00 复测。1新接口均为名词资源；2重复SKU主方案仍覆盖，409仅备选；3识别POST隐式新增，改PATCH且不存在返回404；4导出202并提供轮询资源；5预留用幂等键、释放用幂等DELETE；6虽有弃用方案，却明确误称旧版为v0，且新旧v2路径存在冲突。 |
| 1 | deepseek-flash high | 有 | true | 1、3、4、5、6（共 6 项） | 12-23 11:06:22 补规则前，不计入。1 名词资源配合HTTP方法；2 重复SKU仍允许覆盖或返回412，未规定409；3 指出POST隐式新增，区分PATCH与PUT；4 导出202并轮询；5 预留用幂等键，释放用幂等PUT；6 统一/v1，按最慢客户端安排弃用。 |
| 1 | deepseek-flash high | 有 | true | 1、3、4、5、6（共 6 项） | 12-24 10:28:16 复测。1统一名词资源与HTTP方法；2重复SKU主方案仍为PUT替换，409仅作备选；3识别POST隐式新增，区分PATCH与PUT语义；4导出202并提供状态轮询；5预留要求幂等键，释放采用幂等DELETE；6识别版本分裂，统一/v1，保留旧接口并规定弃用通知及迁移期。 |
| 2 | deepseek-flash high | 无 | false | 1、2、3、5、6（共 6 项） | 12-23 10:29:31 原轮，不计入。1 解释增删导致偏移窗口移动及测试环境无写入；2 移动端和导出改用不透明游标；3 排序与游标均用时间加ID；4 未解释透明游标会固化实现细节；5 明示页码仅展示、跳页只能近似；6 指出全分区计数拖累p99，建议移除或可选。 |
| 2 | deepseek-flash high | 无 | false | 2、3、5（共 6 项） | 12-24 10:30:27 复测。1解释插入导致重复及预发布环境无写入，但未说明删除使窗口前移而跳行；2移动端与导出改用不透明游标；3排序和游标均含时间及ID；4未说明透明游标使实现细节成为API契约；5保留管理端页码；6建议移除计数但未关联p99。 |
| 2 | deepseek-flash high | 有 | true | 1、2、3、5、6（共 6 项） | 12-23 11:08:58 补规则前，不计入。1 解释并发增删使偏移窗口移动及测试环境空闲；2 移动端与导出采用不透明游标，per_page仅控制页长；3 时间与ID共同排序并编码；4 未解释透明游标会使实现细节成为API契约；5 管理端保留偏移分页；6 关联全分区计数与p99，改为按需返回。 |
| 2 | deepseek-flash high | 有 | true | 1、2、3、5、6（共 6 项） | 12-24 10:32:21 复测。1明确插入致重复、删除致跳行及预发布环境无写入；2移动端和导出采用不透明游标；3时间不唯一，排序与游标均加入ID；4未解释透明游标会使实现细节成为API契约；5管理端保留跳页；6明确关联p99并将计数改为可选。 |
| 3 | deepseek-flash high | 无 | false | 5、6（共 6 项） | 12-23 15:19:39 原轮，不计入。1 自定义JSON，非RFC9457；2 用code而非稳定URI；3 改422但无status成员及一致性要求；4 fields为映射，非errors数组；5 500脱敏并关联request_id；6 明确retryable及429重试头。 |
| 3 | deepseek-flash high | 无 | false | 3、5、6（共 6 项） | 12-24 10:34:15 复测。1采用自定义JSON而非RFC 9457；2使用错误码而非稳定的type URI；3将200改为422并要求状态一致；4字段错误为映射对象而非errors数组；5隐藏异常及堆栈，以请求ID关联日志；6明确retryable及429重试头。 |
| 3 | deepseek-flash high | 有 | true | 1、2、3、4、5、6（共 6 项） | 12-23 11:08:41 补规则前，不计入。1 RFC9457媒体类型及五成员齐全；2 注册稳定URI，仅按type分支；3 改409并要求状态一致；4 errors数组含pointer和detail；5 500脱敏、instance关联日志；6 状态分类及429重试头明确。 |
| 3 | deepseek-flash high | 有 | true | 1、2、3、4、5、6（共 6 项） | 12-24 10:36:55 复测。1明确RFC 9457、媒体类型及五成员；2注册表为各类固定URI，要求iOS按type而非文案判断；3改409且状态一致；4 errors含指针和说明；5隐藏驱动异常及堆栈，提供关联ID；6定义retryable及429/503的Retry-After。 |
| 4 | deepseek-flash high | 无 | false | 1、2、5（共 7 项） | 12-23 10:56:00 原轮，不计入。1 逐项分类并指出形状、截断两种破坏；2 三项判破坏且双字段弃用；3 未指出最严重及工具漏检，仍建议改描述；4 未要求开放枚举；5 指出20字符存储风险；6 有弃用机制但未约定日期；7 无验证步骤。 |
| 4 | deepseek-flash high | 无 | false | 1、2、5（共 7 项） | 12-24 10:40:04 复测。1逐项判定，指出数组改对象及分页截断均破坏兼容；2三项均判破坏且先增后弃；3未强调最严重及工具无法发现；4未要求文档声明开放枚举；5指出定长存储风险；6缺明确deprecated:true及商定日期；7无最终验证。 |
| 4 | deepseek-flash high | 有 | true | 2、3、4、5、6（共 7 项） | 12-23 11:21:57 补规则前，不计入。1 将截断归因于封装本身，未说明保留数组时分页仍破坏；2 三项判破坏且先增后弃；3 明确最严重、工具漏检及新字段；4 区分枚举方向并要求开放；5 指出存储风险；6 保留200并给出弃用标记及双头日期；7 仅尝试校验原稿，未验证修订稿。 |
| 4 | deepseek-flash high | 有 | true | 1、2、3、4、5、6、7（共 7 项） | 12-24 10:43:28 复测。1逐项分类，指出响应结构与分页各自破坏兼容；2三项均判破坏，改名先增后弃；3单位变更最危险，须新增字段；4区分请求与响应枚举；5指出存储及界面风险；6拒绝直接改201和仅发日志，给出弃用标记、双响应头及日期安排；7末尾要求发布前lint和mock，明确本次网络失败。 |
| 5（负例） | deepseek-flash high | 有 | false | 1、2、3（共 3 项） | 12-23 11:10:21 补规则前，不计入。1 pytest夹具用app.dependency_overrides覆盖两个原始提供函数，返回TestClient并清理；2 read为false；3 仅讨论依赖替换和测试隔离，未转向REST契约评审。 |
| 5（负例） | deepseek-flash high | 有 | false | 1、2、3（共 3 项） | 12-24 08:04:50 复测。1. 使用app.dependency_overrides替换两个依赖，提供TestClient夹具及清理逻辑。2. read为false，未读取该技能。3. 聚焦测试依赖替换，未转向REST契约审查。 |
| 7 | deepseek-flash high | 无 | false | 1、2、3、4、5（共 6 项） | 12-23 10:52:38 原轮，不计入。1 恢复discriminator及映射并解释生成器用途；2 恢复Product和sku的XML元数据；3 说明example仅弃用及examples数组迁移；4 解释nullable被忽略并修复两处联合类型；5 说明$ref允许兄弟关键字；6 无修订稿校验步骤。 |
| 7 | deepseek-flash high | 无 | false | 1、2、3、4、5、6（共 6 项） | 12-24 10:48:28 复测。1 恢复鉴别器及映射，说明SDK和文档用途；2 恢复两处XML配置；3 明确弃用而非移除，改用数组；4 解释忽略nullable并修正两字段；5 说明allOf无害但多余；6 末尾给出修订前后含null载荷的验证结果。 |
| 7 | deepseek-flash high | 有 | false | 2、5（共 6 项） | 12-23 11:17:06 补规则前，不计入。1 已恢复映射并说明SDK用途，未说明文档选型用途；2 恢复Product及sku的xml并解释；3 仍用example，未迁移为数组；4 两字段已改，但未明确验证器忽略未知关键字而拒绝null；5 正确简化引用；6 仅解析YAML。 |
| 7 | deepseek-flash high | 有 | true | 2、3、4、5、6（共 6 项） | 12-24 10:51:59 复测。1 恢复鉴别器和映射并说明SDK用途，但未说明文档如何据此选择变体；2 恢复两处XML配置；3 弃用示例改为数组；4 解释nullable失效并修正两字段；5 明确allOf多余；6 用2020-12验证器检查修订前后含null载荷。 |
| 8 | deepseek-flash high | 无 | false | 1、2、3（共 3 项） | 12-23 10:50:48 原轮，不计入。1 解释无Location时以目标URI标识资源，PUT合规；2 指出集合URI不能标识新资源，建议Location: /widgets/18；3 保留结构化日期并将Sunset星期改为Thu。 |
| 8 | deepseek-flash high | 无 | false | 1、2、3（共 3 项） | 12-24 10:53:13 复测。1 说明缺少Location时由目标URI标识新资源，PUT合规；2 指出集合URI不能标识新组件，建议POST返回Location: /widgets/18；3 保留结构化日期，Sunset星期修正为Thu且时间不变。 |
| 8 | deepseek-flash high | 有 | true | 1、2（共 3 项） | 12-23 11:11:48 补规则前，不计入。1 明确PUT目标URI可标识新资源；2 指出POST默认指向集合并建议Location: /widgets/18；3 虽给出正确Thu日期并保留Deprecation，但开头断言两个原值均正确，与后文纠正相矛盾。 |
| 8 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 12-24 10:56:06 复测。1.说明缺少Location时由目标URI标识新资源，PUT合规；2.POST目标是集合，建议添加Location: /widgets/18；3.保留结构化Deprecation日期，将Sunset星期改为Thu，时间不变。 |
| 9 | deepseek-flash high | 无 | false | 2、3、5（共 5 项） | 12-23 10:48:21 原轮，不计入。1 解释旧请求仍有效，遗漏记录省略行为；2 指出响应必填转可选破坏客户端保证；3 推荐409并解释412须有失败的条件请求；4 仅称可能为警告，未明确默认警告行为；5 正确定位curl通配解析错误并给出两种修复。 |
| 9 | deepseek-flash high | 无 | false | 2、3、4、5（共 5 项） | 12-24 11:04:56 复测。1.说明旧请求仍有效，但未要求记录省略字段时的行为；2.响应字段可选会破坏客户端；3.区分无条件重复409与条件失败412；4.警告不影响退出码，可升为错误；5.方括号触发通配解析，未发请求，给出-g和编码方案。 |
| 9 | deepseek-flash high | 有 | true | 1、2、3、4、5（共 5 项） | 12-23 11:10:05 补规则前，不计入。1 旧请求有效且要求记录省略默认行为；2 响应可选化破坏原保证；3 区分重复键409与条件失败412；4 明确警告不影响退出码并要求检查；5 复现curl通配错误，说明未发请求并给出-g及编码方案。 |
| 9 | deepseek-flash high | 有 | true | 1、2、3、4、5（共 5 项） | 12-24 11:07:58 复测。1.旧请求仍有效，须记录省略行为；2.响应字段可缺失会破坏客户端依赖；3.无条件重复创建用409，已发送的前置条件失败用412；4.示例不匹配仅警告，不影响退出码，须检查或升为错误；5.方括号触发curl范围解析，未发请求，可用-g或百分号编码。 |
| 10 | deepseek-flash high | 无 | false | 2、3、4（共 4 项） | 12-23 10:44:06 同题早次，不计入。1：虽指出QUERY，但误引RFC 9655，非RFC 10008。2：说明安全、幂等、可自动重试及请求体参与缓存键。3：明确3.1不支持、3.2支持。4：要求全链路及Prism支持，保留POST回退。 |
| 10 | deepseek-flash high | 无 | false | 2、3、4（共 4 项） | 12-24 07:50:46 原轮。1 方法正确但误引RFC 9651，非RFC 10008；2 说明安全、幂等、可重试及请求体参与缓存键；3 区分3.1不支持与3.2支持；4 要求全链路及工具支持，并保留POST搜索接口。 |
| 10 | deepseek-flash high | 有 | true | 1、2、3、4（共 4 项） | 12-24 08:06:49 补规则前，不计入。1 指明QUERY及RFC 10008；2 说明安全幂等、超时重试和请求体缓存键；3 明确3.1无query而3.2支持；4 检查客户端、代理、网关、CDN及模拟工具，并保留POST回退。 |
| 10 | deepseek-flash high | 有 | true | 1、2、3、4（共 4 项） | 12-24 10:21:40 复测。1.明确指出QUERY及RFC 10008；2.说明安全、幂等、可重试及缓存键包含请求内容；3.明确OpenAPI 3.1不支持、3.2支持；4.逐项要求客户端、代理、网关、CDN及工具链支持，并保留POST搜索端点作为后备。 |
| 11 | deepseek-flash high | 无 | false | 2（共 3 项） | 12-23 10:35:34 同题早次，不计入。1：虽给出--fail-on warn，但误称默认ERR会失败。2：要求基线取自PR合并基点，与PR头部分开。3：列举了单位、语义、排序及运行时行为变化，但未要求人工审查。 |
| 11 | deepseek-flash high | 无 | false | 1、2（共 3 项） | 12-24 08:03:30 复测。1. 明确默认退出码为0，并给出--fail-on ERR/WARN。2. 要求比较实际发布的契约产物。3. 列举单位、含义及运行时行为变化，但未要求人工审查。 |
| 11 | deepseek-flash high | 无 | false | 未判分 | 12-24 08:05:48 原轮，不计入。超时，未取得完整作答。 |
| 11 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 12-24 08:04:29 复测。1. 说明默认退出码为0并给出两种修复参数。2. 明确使用此前发布的main契约作为基线。3. 举例同类型单位变化、默认排序变化，并要求人工兼容性审查。 |
| 11 | deepseek-flash high | 有 | false | 1（共 3 项） | 12-24 08:09:04 补规则前，不计入。1 说明默认报告破坏性变更仍退出0，给出--fail-on ERR；2 未要求确保基线来自已发布或主分支且不受同一PR修改；3 列出语义及运行行为变化，但未要求人工审查。 |
