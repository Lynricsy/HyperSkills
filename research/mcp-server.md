# mcp-server 调研记录

> 模板：`templates/research.md`。流程见 `docs/workflow.md`，评分量表见 `docs/skill-standard.md` 第 9 节。

## 调研日期与检索途径

- 调研日期：2026-09-11
- 复核日期：2026-09-11
- 检索途径：
  - `web_search`：`"MCP server agent skill SKILL.md github"`、`"model context protocol" building skill 2026`
  - `gh api search/repositories`：`mcp skills agent-skills stars:>50 pushed:>2026-03-01`
  - `gh api repos/<o>/<r>/git/trees/main?recursive=1 | grep -i mcp`（anthropics/skills、
    anthropics/claude-plugins-official、microsoft/skills、github/awesome-copilot、cloudflare/skills）
  - 官方组织仓库：`modelcontextprotocol/*`（规范、TS/Python/Go/C# SDK、inspector、servers）
- GitHub API 核对方式：`gh api repos/<owner>/<repo> --jq '{stars:.stargazers_count, pushed:.pushed_at, license:.license.spdx_id}'`
- 许可实读：每个 `relation: merged` 的上游都实读了 LICENSE 正文（见「许可实读结论」节），
  不依赖 API 的 `spdx_id`。

## 候选表

评分：权威 0–3 / 新鲜 0–3 / 具体 0–3 / 正确 0–3 / 许可 0–2。总分 ≥8 INCLUDE，5–7 MAYBE，≤4 REJECT。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | anthropics/claude-plugins-official `plugins/mcp-server-dev/skills/build-mcp-server` | https://github.com/anthropics/claude-plugins-official | 36125 | 2026-09-10 | Apache-2.0（目录内 LICENSE 实读） | 部署形态决策、工具设计模式、auth 三层、MCPB 本地安全 | 3 | 3 | 3 | 2 | 2 | 13 | INCLUDE | 目前最强上游。`references/tool-design.md` 的描述写法、schema 收紧表、`resource_link` vs embedded 取舍是全集最实用的；`references/versions.md` 自陈「MCP spec 2025-11-25 CIMD/DCR status，last verified 2026-03」，即官方 skill 本身落后于 2026-07-28 规范 —— 扣正确 1 分 |
| 2 | modelcontextprotocol/modelcontextprotocol `schema/2026-07-28`、`docs/specification/2026-07-28` | https://github.com/modelcontextprotocol/modelcontextprotocol | 9181 | 2026-09-10 | Apache-2.0（规范与代码）/ CC-BY-4.0（非规范文档），LICENSE 实读 | 规范正文：版本模型、传输、tools/resources/prompts、鉴权、缓存、分页、弃用登记表 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 唯一的规范性事实来源。所有版本门都对 `schema/2026-07-28/schema.ts` 的 `LATEST_PROTOCOL_VERSION` 与 `docs/specification/2026-07-28/deprecated.mdx` 复核 |
| 3 | modelcontextprotocol/python-sdk | https://github.com/modelcontextprotocol/python-sdk | 24266 | 2026-09-10 | MIT（LICENSE 实读，含 MIT→Apache-2.0 过渡声明） | Python 侧真实行为：`MCPServer`（原 `FastMCP`）、stdio fd 挪用、`_meta` 校验、modern/legacy 双时代 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 本机实测对象。`mcp` 2.2.0 是唯一 `LATEST_PROTOCOL_VERSION == 2026-07-28` 的官方 SDK |
| 4 | modelcontextprotocol/typescript-sdk | https://github.com/modelcontextprotocol/typescript-sdk | 13368 | 2026-09-11 | Apache-2.0 / MIT 过渡（LICENSE 实读） | TS 侧真实行为：v1 单包 1.30.0 与 v2 拆包 2.0.0 的 API 与协议上限差异 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 本机实测对象。v1/v2 都把 `LATEST_PROTOCOL_VERSION` 停在 `2025-11-25`，这是 skill 的核心版本分界事实 |
| 5 | github/awesome-copilot `skills/typescript-mcp-server-generator` | https://github.com/github/awesome-copilot | 38883 | 2026-09-10 | MIT | TS SDK v2 拆包清单、codemod、`ctx` 形参、v2 移除 SSE/WebSocket | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 全集唯一跟上 TS SDK v2 的候选；每条包名与 API 变更都在本机 `npm view` + 实跑复核过 |
| 6 | github/awesome-copilot `skills/dotnet-mcp-builder` | 同上 | 38883 | 2026-09-10 | MIT | .NET `ModelContextProtocol` 2.x：`Stateless=true` 默认、`MCP9005` 弃用警告、stdio 日志阈值 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 唯一对齐 2026-07-28 的语言侧候选；「`Stateless=false` 会把客户端逼回 legacy initialize 回退」是别处没有的判断 |
| 7 | github/awesome-copilot `skills/mcp-implementation-security-review` | 同上 | 38883 | 2026-09-10 | MIT | MCP-01..05 基线控制、七类 RCE 向量、绑定地址真值表、误报过滤 | 3 | 3 | 3 | 1 | 2 | 12 | INCLUDE | 全集最强安全内容。仅版本框架陈旧（自称「current: 2025-11-25」、围绕 `Mcp-Session-Id` 组织会话）；控制项本身可移植 |
| 8 | anthropics/skills `skills/mcp-builder` | https://github.com/anthropics/skills | 175703 | 2026-09-10 | Apache-2.0（**目录内 LICENSE.txt 实读**，Copyright 2026 Anthropic, PBC） | 四阶段流程、工具命名、响应格式、`CHARACTER_LIMIT` 截断、评测方法 | 3 | 3 | 2 | 1 | 2 | 11 | INCLUDE | 被 #1 取代但 `reference/node_mcp_server.md` 的内容预算规则、`reference/evaluation.md` 的评测设计仍是最好的。陈旧处：Python 侧仍称 `FastMCP`、分页用 `offset`/`has_more`、正文出现 `WebFetch` 工具名（本仓库禁用） |
| 9 | github/awesome-copilot `skills/mcp-release-qa` | 同上 | 38883 | 2026-09-10 | MIT | 发布前运行时 QA：单一活会话、四路清单一致性、失败路径探针、装到临时目录再验 | 3 | 3 | 3 | 1 | 2 | 12 | INCLUDE | 「只读过的安装串等于未验证」「不要把 init 后的请求拆到多个一次性进程里」是真正的工程纪律。握手步骤需按 2026-07-28 重写 |
| 10 | github/awesome-copilot `skills/mcp-security-audit` | 同上 | 38883 | 2026-09-10 | MIT | `.mcp.json` 客户端配置审计：硬编码凭据正则、危险 args 模式、`@latest` 未固定 | 2 | 3 | 3 | 3 | 2 | 13 | INCLUDE | 严格说是客户端配置卫生而非造 server，但「我们让用户粘贴的配置块」确属交付物，作为一节合入 |
| 11 | modelcontextprotocol/inspector | https://github.com/modelcontextprotocol/inspector | 10859 | 2026-09-11 | MIT（**仓库无 LICENSE 文件**，仅 `package.json` 声明） | `--cli` 无头模式：`--method tools/list`、`--tool-name`；2.6.0 | 3 | 3 | 2 | 3 | 1 | 12 | INCLUDE（reference） | 无 LICENSE 文件 → 许可分 1、`relation: reference`，只用其 CLI 行为，不复制任何文字 |
| 12 | modelcontextprotocol/servers | https://github.com/modelcontextprotocol/servers | 90224 | 2026-09-03 | Apache-2.0 / MIT 过渡（LICENSE 实读） | 官方参考 server 实现集 | 3 | 2 | 2 | 2 | 2 | 11 | MAYBE | 是实现样例仓而非指导文本，没有可合入的规则性内容；留作日后校对实现风格的参照，不进 SOURCES |
| 13 | microsoft/skills `.github/skills/mcp-builder` + `reference/mcp_best_practices.md` | https://github.com/microsoft/skills | 3007 | 2026-09-10 | MIT | Anthropic mcp-builder 的 Microsoft 分叉 + 注解默认值表、描述质量门槛 | 3 | 3 | 2 | 0 | 2 | 10 | MAYBE | 正确性 0：C#/.NET 包名写成 `Microsoft.Mcp.Core`（实际是 `ModelContextProtocol`），TS 仍给 v1 单包，并要求运行时去 WebFetch `specification/draft.md`。只取 `mcp_best_practices.md` 的注解默认值表与「描述必须在相似工具里排进前三且不被无关查询选中」这条可证伪门槛 |
| 14 | microsoft/skills `.github/skills/mcp-builder/reference/microsoft_mcp_patterns.md` | 同上 | 3007 | 2026-09-10 | MIT | Azure MCP Server 内部规范：`IAreaSetup`、AOT、Bicep live tests、Foundry 审批 | 3 | 3 | 2 | 2 | 2 | 11 | REJECT | 内容是 Azure MCP Server 这一个产品的内部工程标准，迁移性极低；且自相矛盾地推荐 `npx @azure/mcp@latest`。仅「delete 是破坏性但幂等 / purge 两者都不是」的注解矩阵有价值，已从别处取得同等信息 |
| 15 | github/awesome-copilot `instructions/typescript-mcp-server.instructions.md` | 同上 | 38883 | 2026-09-10 | MIT | TS SDK v1 指令集 + 片段 | 3 | 3 | 2 | 0 | 2 | 10 | REJECT | 与同仓库的 `skills/typescript-mcp-server-generator` 直接冲突且全面落后：`zod@3`、`sessionIdGenerator`、CORS 暴露 `Mcp-Session-Id`、把 sampling 当现行做法。按「更新 > 更旧」全部采信 v2 那份 |
| 16 | github/awesome-copilot `instructions/python-mcp-server.instructions.md` | 同上 | 38883 | 2026-09-10 | MIT | Python FastMCP 指令集 | 3 | 3 | 2 | 0 | 2 | 10 | REJECT | 正确性 0：推荐 `ctx.session.create_message()` 做 sampling（2026-07-28 已弃用）、教客户端通过 CORS 暴露已被移除的 `Mcp-Session-Id`。唯一独有的 `lifespan_context` 用法已由官方 SDK 文档覆盖 |
| 17 | github/awesome-copilot `skills/python-mcp-server-generator` | 同上 | 38883 | 2026-09-10 | MIT | FastMCP 项目生成清单 | 3 | 3 | 1 | 1 | 2 | 10 | REJECT | 教程式清单，无陷阱无判断；内容是 #15/#16 的更薄版本 |
| 18 | github/awesome-copilot `skills/go-mcp-server-generator` | 同上 | 38883 | 2026-09-10 | MIT | Go SDK 项目脚手架 | 3 | 3 | 2 | 1 | 2 | 11 | MAYBE | 主体是 go.mod/main.go 模板。`&mcp.Options{Capabilities: ...}` 与实际 `*mcp.ServerOptions` 不符。只取「泛型 `AddTool` 处理器签名」与 `jsonschema` struct tag 两条事实，不合入正文 |
| 19 | cloudflare/skills `skills/agents-sdk/references/mcp.md` | https://github.com/cloudflare/skills | 2814 | 2026-09-08 | Apache-2.0 | 13 行链接表：`createMcpHandler` 取代已弃用的 `McpAgent` | 3 | 3 | 1 | 3 | 2 | 12 | INCLUDE（reference） | 实质内容只有一句，且其余全在链接后面。按「许可通过 ≠ 值得合入」降为 reference，只在正文写一句平台注记并指向 `cloudflare` skill |
| 20 | anthropics/claude-plugins-official `plugins/mcp-server-dev/skills/build-mcpb`（含 `references/local-security.md`） | https://github.com/anthropics/claude-plugins-official | 36125 | 2026-09-10 | Apache-2.0 | 本地 server 无沙箱、路径逃逸 `resolve`+`relative` 判定、命令注入 | 3 | 3 | 3 | 2 | 2 | 13 | INCLUDE | 「MCPB 不提供沙箱，工具入参即不可信输入」是本地 server 最重要的一句。其 roots 一节已被 2026-07-28 弃用，不采 |
| 21 | anthropics/skills `skills/mcp-builder/reference/evaluation.md` | https://github.com/anthropics/skills | 175703 | 2026-09-10 | Apache-2.0（同 #8 目录内 LICENSE.txt） | 评测题设计：可字符串比对、不可被关键词搜索命中、答案须稳定 | 3 | 3 | 3 | 1 | 2 | 12 | INCLUDE | 「server 质量 = LLM 能否用这些工具真的解决任务」这一立场表述得最清楚。陈旧处：runner 仍列 sse 传输、默认模型 `claude-3-7-sonnet-20250219` |
| 22 | modelcontextprotocol/experimental-ext-skills | https://github.com/modelcontextprotocol/experimental-ext-skills | 216 | 2026-09-10 | Apache-2.0 | Skills over MCP 扩展草案（用 MCP 分发 skill） | 3 | 3 | 2 | 3 | 2 | 13 | REJECT | 主题不符：讲的是「通过 MCP 分发 skill」，不是「设计与实现 MCP server」。写 skill 归 `skill-authoring` |
| 23 | ComposioHQ/awesome-claude-skills `mcp-builder/SKILL.md` | https://github.com/ComposioHQ/awesome-claude-skills | 74838 | 2026-08-10 | 无（API `license: null`，仓库无 LICENSE） | Anthropic mcp-builder 的再分发副本 | 0 | 2 | 2 | 1 | 0 | 5 | REJECT | 内容是 #8 的复制，星数来自聚合仓而非该文件的权威性；无许可，且上游本身就有 Apache-2.0 原件可直接用 |
| 24 | modelcontextprotocol/go-sdk、modelcontextprotocol/csharp-sdk | https://github.com/modelcontextprotocol/go-sdk | 5088 / 4521 | 2026-09-07 / 2026-09-11 | Apache-2.0 / MIT 过渡（LICENSE 实读） | Go/C# SDK 真实 API | 3 | 3 | 3 | 3 | 2 | 14 | MAYBE | 本机未安装 Go/.NET 工具链，无法实测，因此不把它们的 API 细节写进正文（只写「语言本身 → 对应生态 skill」）。不进 SOURCES |

REJECT/MAYBE 的行全部保留，避免后续批次重复讨论。

## 许可实读结论

| 上游 | API `spdx_id` | 实读 LICENSE 的结论 | 处置 |
|---|---|---|---|
| anthropics/skills（仓库根） | `null` | 仓库根无 LICENSE；**`skills/mcp-builder/LICENSE.txt` 是完整 Apache-2.0 正文，附录写 `Copyright 2026 Anthropic, PBC.`** | 该目录 **`relation: merged`**。这与波次 5/6 遇到的 anthropics/skills 专有目录不同 —— 许可是**逐目录**的，必须逐目录实读 |
| anthropics/claude-plugins-official | `Apache-2.0` | `plugins/mcp-server-dev/LICENSE` 另有一份完整 Apache-2.0 正文（插件目录自带） | `merged` |
| modelcontextprotocol/modelcontextprotocol | `NOASSERTION` | LICENSE 首段声明项目正在从 MIT 迁移到 Apache-2.0：新代码与**规范**贡献为 Apache-2.0，**非规范文档**为 CC-BY-4.0，未同意重新许可的旧贡献仍为 MIT。三者都是宽松许可 | `merged`，`license: Apache-2.0`，`notes` 写明混合状态与 CC-BY-4.0 署名 |
| modelcontextprotocol/typescript-sdk / go-sdk / csharp-sdk / servers | `NOASSERTION` | 同上同一份过渡声明 + Apache-2.0 正文 | `merged`（typescript-sdk） |
| modelcontextprotocol/python-sdk | `MIT` | LICENSE 含同一段过渡声明；API 归类为 MIT | `merged` |
| modelcontextprotocol/inspector | `null` | **仓库树中没有任何 LICENSE 文件**；只有 `package.json` 的 `"license": "MIT"` | 许可分 1，`relation: reference`，不复制任何文字，只写实测到的 CLI 行为 |
| github/awesome-copilot、microsoft/skills | `MIT` | 仓库根 MIT 正文 | `merged` |
| cloudflare/skills | `Apache-2.0` | 仓库根 Apache-2.0 正文 | 许可通过，但内容是生成式链接表 → 降为 `reference` |

**教训复述**：一个仓库的许可是它自己的，不是它所记录的那个产品的；而 `anthropics/skills` 这种
多 skill 仓库的许可甚至是逐目录的 —— 本次实读发现 `skills/mcp-builder` 是 Apache-2.0，
可以 merged，不能沿用「anthropics/skills 多数目录专有」的成见。

## 深度审查

**#1 anthropics/claude-plugins-official `build-mcp-server`（221 行 + 8 个 references）**
结构：frontmatter 只有 `name`/`description`/`version`（非规范字段 `version` 需剥离）；正文按
Phase 1 追问用例 → Phase 2 推荐部署形态 → Phase 3 工具设计模式 → Phase 4 框架 → Phase 5 脚手架 →
Phase 6 测试发布。质量最高的是 `references/tool-design.md`：描述必须说清「做什么 / 返回什么 /
**不做什么**」、兄弟工具互相指路、schema 收紧对照表（`z.string()` → `z.string().regex(...)`）、
工具数量与上下文经济学（30 个富 schema 工具在对话开始前就吃掉 3–5k token）。
agent 绑定：重度 Claude 绑定 —— `https://claude.com/docs/llms-full.txt`、Anthropic Directory
审核标准、`clientInfo.name: "claude-ai"`、`claude.ai/api/mcp/auth_callback`。这些必须去绑定或
改写成「宿主特定要求」。与 #8 的重叠：#1 是 #8 的实质继任者（同一厂商、更新、更具体）。

**#2 modelcontextprotocol/modelcontextprotocol（规范）**
`docs/specification/` 下并列 `2024-11-05`、`2025-03-26`、`2025-06-18`、`2025-11-25`、
`2026-07-28`、`draft` 六个版本目录；`schema/2026-07-28/schema.ts` 的 `LATEST_PROTOCOL_VERSION`
= `"2026-07-28"`，`schema/draft` 不算已发布版本。`2026-07-28/deprecated.mdx` 是**弃用登记表**
（feature lifecycle，SEP-2596），这是本 skill 版本门的唯一权威出处。2026-07-28 的结构性变化把
`basic/lifecycle.mdx` 换成了 `basic/versioning.mdx`，`basic/transports.mdx` 拆成
`transports/{index,stdio,streamable-http}.mdx`，并新增 `server/discover.mdx`、
`basic/patterns/mrtr.mdx`、`server/utilities/caching.mdx`、`deprecated.mdx`。

**#5 awesome-copilot `typescript-mcp-server-generator`（113 行）**
唯一说清 TS SDK v1→v2 的候选：v1 单包 `@modelcontextprotocol/sdk` 退休，拆成
`@modelcontextprotocol/{core,server,client,node}` + `express|hono|fastify` 适配器；v2 移除
SSE 与 WebSocket 传输；处理器第二参数从 v1 的 `extra` 变成结构化 `ctx`；`npx
@modelcontextprotocol/codemod v1-to-v2` 后 grep `@mcp-codemod-error`。本机 `npm view` 全部
复核通过（见「本机实验」E1）。

**#7 awesome-copilot `mcp-implementation-security-review`（316 行）**
MCP-01..05 基线 + 七类 RCE 向量 + OWASP MCP Top 10 + 报告格式。独有价值：Express 不显式给
host 时实际绑 `0.0.0.0`；Docker 端口发布会穿透进程内的 `127.0.0.1` 绑定；误报过滤清单
（vendored SDK 副本、`.vscode/mcp.json` 是客户端配置不是 server、只出网的
`DefaultAzureCredential`）；「session id 只是关联令牌，永远不是授权凭据」。

**#8 anthropics/skills `mcp-builder`（236 行 + 4 个 reference + 3 个 script）**
`reference/node_mcp_server.md`（969 行）里最值钱的两条：`CHARACTER_LIMIT`（约 25000 字符）
超限就截断、减半数据、置 `truncated: true` 并在文本里说明；**JSDoc 不会被抽取成 description**，
描述必须显式写出并内嵌完整返回 schema。`reference/python_mcp_server.md` 有一个平坦 bug：
`mcp.run(transport="streamable_http")`（实际字面量是 `streamable-http`），以及把所有参数塞进
一个 wrapper Pydantic 模型导致生成的 `inputSchema` 全部嵌在 `params` 下 —— 这是要纠正而非抄袭的
schema 陷阱。scripts/ 三个脚本按约束不复制。

**#9 awesome-copilot `mcp-release-qa`（198 行）**
四路清单一致性矩阵（源码注册 / 运行时发现 / 生成的 catalog / 文档）按稳定标识符比对；用仓库自己的
build 命令重生成派生 catalog 并对未解释的工作树 diff 失败；安装串必须装到 checkout 之外的临时
目录再重跑发现。握手相关步骤（`initialize` 与 `notifications/initialized` 必须在同一会话、
「初始化完成前发请求」「重复初始化」作为负路径）在 2026-07-28 下已不存在，须改写成
「per-request `_meta` 缺 `clientCapabilities` → `-32021`」「`Mcp-Method` 与 body 不符 → `-32020`」
这类现行负路径 —— 本机已实测出这两条的真实报文（见「本机实验」E5/E7）。

## 冲突与裁决

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| 1 | 当前规范版本是哪个 | #7 自称「current: 2025-11-25」；#1 的 `versions.md` 以 2025-11-25 为准；#6 按 2026-07-28 写 | **2026-07-28**。正文一律标 `(2026-07-28)`；讲到 SDK 现状时另标 SDK 版本 | `schema/2026-07-28/schema.ts` 的 `LATEST_PROTOCOL_VERSION = "2026-07-28"`；`draft` 不是已发布版本 |
| 2 | `initialize` 握手还算不算现行做法 | #8/#9/#15/#16 全部围绕 `initialize` 组织；#6 说 2.x 默认无状态 | **规范层面已移除**，但**实现层面仍普遍存在**。正文按「规范 2026-07-28 无握手；TS SDK v1 1.30.0 与 v2 2.0.0 的 `LATEST_PROTOCOL_VERSION` 都是 2025-11-25，因此现实里必须双时代兼容」写 | 规范 `2026-07-28/changelog.mdx` 主要变更 2；本机实测 E2/E3/E6 |
| 3 | 会话状态放哪 | #15/#16 教 `sessionIdGenerator` + CORS 暴露 `Mcp-Session-Id`；#7 把会话当审计单位 | **服务端自铸 handle 作为普通工具参数**，协议层无会话 | `2026-07-28/server/tools.mdx` 的 Stateful Tools 一节；`changelog.mdx` 主要变更 1 |
| 4 | 分页形态 | #8/#13 用 `offset`/`has_more`/`total_count` 信封；规范用不透明 `nextCursor` | **不透明 `nextCursor`**（协议层）；业务分页信封可另外放进 `structuredContent`，但不得替代 `nextCursor` | `2026-07-28/server/utilities/pagination.mdx`：cursor 是不透明串，客户端 MUST NOT 解析，空串也是有效 cursor |
| 5 | roots / sampling / logging 要不要用 | #20 教「先问宿主 `roots/list`」；#16 给完整 sampling 示例 | **都不要用于新实现**：2026-07-28 已弃用三者。roots → 工具参数/资源 URI/服务端配置；sampling → 直连 LLM 供应商 API；logging → stdio 写 stderr 或 OpenTelemetry | `2026-07-28/deprecated.mdx` + `changelog.mdx` Deprecated 1（SEP-2577），弃用窗口至少 12 个月 |
| 6 | HTTP+SSE 传输 | #10/#15/#16/#21 仍把 `sse` 当可选传输；#5 说 v2 直接移除 | **自 2025-03-26 起弃用**，2026-07-28 由 SEP-2596 正式归入 Deprecated 状态，迁移到 Streamable HTTP | `2026-07-28/deprecated.mdx` 的 HTTP+SSE 行：`Deprecated in 2025-03-26`，migration path = Streamable HTTP |
| 7 | 抛异常够不够 | #8 的错误示例 `catch (error) { isError: true, text: error.message }`；#1 说「返回 MCP 工具错误，别让异常崩传输」 | **两条都要**：可恢复失败必须落在 `isError: true` 的结果里且文本要可执行；同时**不能把原始异常消息直接转给模型**。两个官方 SDK 在这点上行为相反且都有问题（Python 吞掉消息只给 `Error executing tool <name>`，TS 原样转发含凭据的 `Error.message`），所以必须自己构造错误文本 | 本机实验 E4/E6 的原始报文 |
| 8 | Python 侧入口叫什么 | #8/#16/#17 一律 `from mcp.server.fastmcp import FastMCP` | **`mcp` 2.x 是 `from mcp.server.mcpserver import MCPServer`**；旧路径直接 `ModuleNotFoundError`。另有独立的第三方 PyPI 包 `fastmcp`（4.0.3），与官方 `mcp` 不是同一个东西 | 本机实验 E0 的原始报错 |
| 9 | 工具数量上限 | #1 给 15/30 两档；#13 要求描述在相似工具里排进前三 | 采 #1 的分档（<15 一工具一动作；30+ 转 search+execute），并采 #13 的可证伪门槛作为描述验收方式 | 「官方厂商 > 社区」且两条不矛盾，是同一问题的规则与验收 |

## 最终合入清单

| id | 上游 | relation | 贡献 |
|---|---|---|---|
| mcp-spec | modelcontextprotocol/modelcontextprotocol | merged | 2026-07-28 规范事实：版本模型、`_meta` 信封、传输、tools/resources/prompts、鉴权、缓存、分页、弃用登记表 |
| mcp-python-sdk | modelcontextprotocol/python-sdk | merged | Python 侧实测行为：`MCPServer` 重命名、stdio fd 挪用、`_meta` 必填键校验、双时代拒绝 |
| mcp-typescript-sdk | modelcontextprotocol/typescript-sdk | merged | TS 侧实测行为：v1 1.30.0 与 v2 2.0.0 的协议上限、`serveStdio` 工厂形参、validator 必填 |
| anthropic-mcp-server-dev | anthropics/claude-plugins-official | merged | 部署形态决策、工具描述与 schema 收紧规则、auth 三层、本地 server 无沙箱与路径逃逸判定 |
| anthropic-mcp-builder | anthropics/skills | merged | 内容预算（截断 + `truncated` 标记）、描述须内嵌返回 schema、评测题设计原则 |
| awesome-copilot-mcp | github/awesome-copilot | merged | TS SDK v2 拆包与 codemod、.NET 2.x 无状态默认、安全审查基线与误报过滤、发布前运行时 QA 纪律、客户端配置审计 |
| microsoft-mcp-builder | microsoft/skills | merged | 注解默认值表与「描述质量可证伪门槛」 |
| mcp-inspector | modelcontextprotocol/inspector | reference | `--cli` 无头验证路径（仅实测行为，未复制任何文字） |
| cloudflare-agents-mcp | cloudflare/skills | reference | 平台注记：Workers 上用 `createMcpHandler` 而非已弃用的 `McpAgent` |

## 本机实验

环境：Linux 7.2.0-1-cachyos · Node v26.7.0 · Python 3.12（uv venv）· uv 0.11.21。
工作目录 `/tmp/mcp-lab`（`/tmp` 可能被清理，故原始输出抄录在此）。

### E0 — Python 官方 SDK 的入口改名

```
$ uv pip install mcp && python -c "import importlib.metadata as m; print(m.version('mcp'))"
2.2.0
$ python py_server.py            # 文件里写的是 from mcp.server.fastmcp import FastMCP
ModuleNotFoundError: No module named 'mcp.server.fastmcp'. This is mcp 2.x, where FastMCP was
renamed to MCPServer (from mcp.server.mcpserver import MCPServer) and other APIs changed; see the
migration guide at https://py.sdk.modelcontextprotocol.io/v2/migration/#fastmcp-renamed-to-mcpserver
or pin 'mcp<2' to keep running v1 code.
```

`python3 -c` 查 PyPI：`mcp 2.2.0`、`fastmcp 4.0.3`（两个不同的包）。

### E1 — 各 SDK 的协议版本上限（这是 skill 的核心版本分界）

```
$ grep LATEST_PROTOCOL_VERSION node_modules/@modelcontextprotocol/sdk/dist/esm/types.js
export const LATEST_PROTOCOL_VERSION = '2025-11-25';
export const DEFAULT_NEGOTIATED_PROTOCOL_VERSION = '2025-03-26';
export const SUPPORTED_PROTOCOL_VERSIONS = [LATEST_PROTOCOL_VERSION, '2025-06-18', '2025-03-26', '2024-11-05', '2024-10-07'];

$ python -c "import mcp.types as t; print(t.LATEST_PROTOCOL_VERSION, t.DEFAULT_NEGOTIATED_VERSION)"
2026-07-28 2025-03-26

$ npm view @modelcontextprotocol/sdk version        -> 1.30.0
$ npm view @modelcontextprotocol/server version     -> 2.0.0
$ npm view @modelcontextprotocol/core version       -> 2.0.0
$ npm view @modelcontextprotocol/node version       -> 2.0.0
$ npm view @modelcontextprotocol/express version    -> 2.0.0
$ npm view @modelcontextprotocol/fastify version    -> 2.0.0
$ npm view @modelcontextprotocol/hono version       -> 2.0.0
$ npm view @modelcontextprotocol/codemod version    -> 2.0.0
$ npm view @modelcontextprotocol/inspector version  -> 2.6.0
$ npm view @modelcontextprotocol/ext-apps version   -> 2.0.0

# TS SDK v2 的常量仍停在 2025-11-25：
node_modules/@modelcontextprotocol/core/dist/internal.d.mts:
declare const LATEST_PROTOCOL_VERSION = "2025-11-25";
declare const DEFAULT_NEGOTIATED_PROTOCOL_VERSION = "2025-03-26";
```

判定：**规范是 2026-07-28，两条 TS SDK 线（v1 1.30.0 / v2 2.0.0）的 `LATEST_PROTOCOL_VERSION`
都还是 2025-11-25，只有 Python `mcp` 2.2.0 到了 2026-07-28。** 但 TS v2 的
`server/discover` 回的是 `supportedVersions: ["2026-07-28"]`（E6）—— 也就是说 v2 里
`LATEST_PROTOCOL_VERSION` 这个导出常量描述的是 legacy 时代，不能当成实现上限来读。

### E2 — 2026-07-28 的 `_meta` 必填键（Python `mcp` 2.2.0，stdio 原始报文）

发 `server/discover` 只带 `io.modelcontextprotocol/protocolVersion`：

```
[STDOUT] {"jsonrpc":"2.0","id":1,"error":{"code":-32602,"message":"params._meta is missing the required envelope key(s): io.modelcontextprotocol/clientCapabilities"}}
```

补上 `clientCapabilities` 后：

```
[STDOUT] {"jsonrpc":"2.0","id":1,"result":{"cacheScope":"private","capabilities":{"prompts":{"listChanged":true},"resources":{"listChanged":true,"subscribe":true},"tools":{"listChanged":true}},"resultType":"complete","supportedVersions":["2026-07-28"],"ttlMs":0,"_meta":{"io.modelcontextprotocol/serverInfo":{"name":"lab","version":"0.1.0"}}}}
```

判定：2026-07-28 下每个请求都要带 `protocolVersion` + `clientCapabilities`，缺了是 `-32602`；
结果里 `resultType`、`ttlMs`、`cacheScope`、`_meta.serverInfo` 是 SDK 自动补的。

### E3 — 同一个 server 上两个时代是互斥的（Python `mcp` 2.2.0）

先发 legacy `initialize`，再在同一连接上发带 modern 信封的 `tools/list`：

```
[STDOUT] {"jsonrpc":"2.0","id":1,"result":{"capabilities":{...},"protocolVersion":"2025-11-25","serverInfo":{"name":"lab","version":"0.1.0"}}}
[STDOUT] {"jsonrpc":"2.0","id":2,"error":{"code":-32600,"message":"this connection serves the handshake protocol era; requests carrying the 2026-07-28 envelope are not accepted on it"}}
```

判定：时代由连接的开场消息钉死。注意 `server/discover` 只报
`supportedVersions: ["2026-07-28"]`，但同一 server 的 `initialize` 会协商出 `2025-11-25` ——
`discover` 的 `supportedVersions` 只描述 modern 时代。

### E4 — 未捕获异常在两个 SDK 上的结果完全不同

Python `mcp` 2.2.0，工具里 `raise ValueError("db credentials rejected: user=svc host=10.0.0.5")`：

```
[STDERR] mcp.server.mcpserver.exceptions.UnexpectedToolError: Error executing tool boom
[STDOUT] {"jsonrpc":"2.0","id":3,"result":{"content":[{"text":"Error executing tool boom","type":"text"}],"isError":true,...}}
```

TS SDK 1.30.0 与 2.0.0，同样一个 `throw new Error(...)`：

```
[STDOUT] {"result":{"content":[{"type":"text","text":"db credentials rejected: user=svc host=10.0.0.5"}],"isError":true},"jsonrpc":"2.0","id":3}
```

判定：**Python 吞掉异常消息，模型只看到 `Error executing tool <name>`（无法自纠）；
TypeScript 原样把异常消息转给模型（凭据/内网地址泄进上下文）。** 两边都不能依赖，必须在
handler 里自己构造 `isError: true` 的错误文本。另外 Python 侧的**参数校验**错误是原样转发的：

```
[STDOUT] {... "text":"Error executing tool documented: 1 validation error for documentedArguments\ncity\n  Field required [type=missing, input_value={}, input_type=dict]\n    For further information visit https://errors.pydantic.dev/2.13/v/missing" ...}
```

### E5 — 无描述的工具，客户端到底看到什么

Python `mcp` 2.2.0 的 `tools/list`（`def undocumented(x: str, y: int)`，无 docstring）：

```
{"description":"","inputSchema":{"type":"object","properties":{"x":{"title":"X","type":"string"},"y":{"title":"Y","type":"integer"}},"required":["x","y"],"title":"undocumentedArguments"},"name":"undocumented",...}
```

TS SDK 1.30.0 同样的工具：`description` 键**直接不存在**，参数只有 `type`。
有 `.describe()` 的参数则原样带上 `"description":"City name, e.g. 'Berlin'"`。
另：TS v1 生成 `"$schema":"http://json-schema.org/draft-07/schema#"`，TS v2 生成
`"$schema":"https://json-schema.org/draft/2020-12/schema"`（规范默认方言即 2020-12）。
TS v1 还给每个工具加了 `"execution":{"taskSupport":"forbidden"}`。

### E6 — TS SDK 的双时代行为

v1 1.30.0，客户端请求 `2026-07-28`：

```
[STDOUT] {"result":{"protocolVersion":"2025-11-25",...},"jsonrpc":"2.0","id":1}   # 静默降级
[STDOUT] {"jsonrpc":"2.0","id":6,"error":{"code":-32601,"message":"Method not found"}}   # server/discover
```

v2 2.0.0（`serveStdio(factory)`，默认 `legacy: 'serve'`）：

```
[STDOUT] {"result":{"supportedVersions":["2026-07-28"],"capabilities":{"tools":{"listChanged":true}},"resultType":"complete","ttlMs":0,"cacheScope":"private","_meta":{"io.modelcontextprotocol/serverInfo":{"name":"lab-v2","version":"0.1.0"}}},"jsonrpc":"2.0","id":1}
[STDOUT] {"result":{"protocolVersion":"2025-11-25",...},"jsonrpc":"2.0","id":2}
```

判定：规范 `basic/transports/stdio.mdx#backward-compatibility` 说双时代客户端先探
`server/discover`，**收到任何非 modern 错误就回退 `initialize`，不得只认某一个错误码** ——
v1 回的正是 `-32601`，实测与规范的描述一致。v2 可用 `legacy: 'reject'` 拒绝握手时代客户端。

v2 还踩到两个纯 API 陷阱（都会表现为不透明的 `-32603 Internal server error`）：
`serveStdio` 收的是**工厂函数**而不是 server 实例；且必须显式传
`jsonSchemaValidator`（`@modelcontextprotocol/server/validators/ajv` 的 `AjvJsonSchemaValidator`），
否则每个请求都失败。

### E7 — Streamable HTTP：modern 时代的必需头与被移除的端点

`mcp.run("streamable-http", port=8931)`（Python `mcp` 2.2.0）。不带
`MCP-Protocol-Version` 头时走的是 **legacy** 会话式实现：

```
$ curl -i -X POST .../mcp -d '{... tools/list ... _meta{protocolVersion:2026-07-28, clientCapabilities:{}}}'
HTTP/1.1 400 Bad Request
mcp-session-id: 47e44e44aaaf45ed932afa6082a46e26
{"jsonrpc":"2.0","id":null,"error":{"code":-32600,"message":"Bad Request: Missing session ID"}}

$ curl -i -X POST .../mcp -d '{... "method":"initialize","params":{"protocolVersion":"2026-07-28"...}}'
HTTP/1.1 200 OK ... mcp-session-id: 6dccf00d0e0d496fa7d4720243250c4e
data: {"jsonrpc":"2.0","id":1,"result":{...,"protocolVersion":"2025-11-25",...}}
```

带上 `MCP-Protocol-Version: 2026-07-28` 后切到 modern 实现，响应里**没有** `mcp-session-id`：

```
$ curl -H 'MCP-Protocol-Version: 2026-07-28' ...                       # 缺 Mcp-Method
{"jsonrpc":"2.0","id":1,"error":{"code":-32020,"message":"mcp-method header does not match the request body's method"}}
$ ... -H 'Mcp-Method: tools/call'                                       # tools/call 缺 Mcp-Name
{"jsonrpc":"2.0","id":2,"error":{"code":-32020,"message":"mcp-name header does not match the request body's 'name' parameter"}}
$ ... -H 'Mcp-Method: tools/call' -H 'Mcp-Name: echo'                   # 通过
{"jsonrpc":"2.0","id":2,"result":{"content":[{"text":"hi","type":"text"}],"isError":false,"resultType":"complete","structuredContent":{"result":"hi"},...}}
$ ... -H 'Origin: https://evil.example'      -> 403
$ curl -X GET .../mcp -H 'Accept: text/event-stream'  -> 405
```

判定：`Mcp-Method`（所有请求）与 `Mcp-Name`（`tools/call`/`resources/read`/`prompts/get`）是
2026-07-28 的必需头，不符即 `-32020 HeaderMismatch`；Origin 校验默认开启（403）；
GET SSE 端点在 modern 时代不存在（405）。

### E8 — stdio 上往 stdout 写日志的真实后果

三种情况实测：

1. **Python `mcp` 2.2.0**：工具里 `print("DEBUG: ...")` 出现在 **STDERR** 上，协议帧完好。
   原因在 `mcp/server/stdio.py`：`_claim_fd(1, ...)` 用 `os.dup(2)` 把 fd 1 挪到 stderr，
   把真正的 wire 留在一个私有副本上。源码自述是 best-effort —— 无法复制描述符时
   「serves the sys stream's buffer in place, exactly as v1 did」，即仍可能损坏。
2. **TS SDK 1.30.0 / 2.0.0**：`console.log("DEBUG: ...")` 直接作为一行裸文本出现在 stdout
   的协议流里（`[STDOUT] DEBUG: about to do work`）。宽容的客户端会跳过该行 ——
   Inspector 2.6.0 CLI 仍返回了正确结果。
3. **不带换行的写入才是致命的**。`process.stdout.write("working... ")` 后再返回结果：

```
$ printf '...' | node server_partial.mjs        # 原始 wire
{"result":{"protocolVersion":"2025-11-25",...},"jsonrpc":"2.0","id":1}
working... {"result":{"content":[{"type":"text","text":"done"}]},"jsonrpc":"2.0","id":2}

$ npx @modelcontextprotocol/inspector --cli node server_partial.mjs --method tools/call --tool-name partial_write
{"error":{"code":"error","message":"Request timed out"}}
```

判定：日志文本被拼到了响应帧前面，该行不再是合法 JSON，客户端**丢掉这次响应并超时** ——
这就是「进程随机卡住」的机制。规范 `basic/transports/stdio.mdx` 原文：服务端
**MUST NOT** 往 stdout 写任何非 MCP 消息，**MAY** 往 stderr 写任意 UTF-8 日志。

### E9 — MCP Inspector 可无头使用

```
$ npx @modelcontextprotocol/inspector --cli <cmd> --method tools/list
{ "tools": [ ... ] }        # 正常返回 JSON
$ npx @modelcontextprotocol/inspector --version
（不支持 --version；会启动 UI 并尝试 "Opening browser..."，在无头环境挂住）
```

判定：验证要用 `--cli`（配 `--method` / `--tool-name` / `--tool-arg`）；裸 `npx
@modelcontextprotocol/inspector` 是要开浏览器的 UI，不能进 CI。版本用 `npm view` 查：2.6.0。

### 未在本机验证的部分（正文标 `[official]`）

- OAuth 2.1 / RFC 8707 / RFC 9728 / CIMD 的完整流程 —— 需要真实授权服务器，本机未搭建；
  规则出处是 `2026-07-28/basic/authorization/{index,security-considerations,client-registration}.mdx`。
- `subscriptions/listen`、MRTR（`InputRequiredResult`）、tasks 扩展、`x-mcp-header` 镜像 ——
  Python `mcp` 2.2.0 声明了 `resources.subscribe` 能力，但未实测这些流程的完整往返。
- Go / C# SDK 的 API 细节 —— 本机无 Go、无 .NET 工具链，未安装未实测；正文不写其 API。
- `caching.mdx` 的 `ttlMs`/`cacheScope` 客户端侧语义 —— 只实测到服务端会发出这两个字段
  （`ttlMs: 0`、`cacheScope: "private"`），未实测客户端缓存行为。

## 基线缺口

无 skill（`uv run tools/run_evals.py mcp-server --baseline`，Claude Opus 5 · medium，五场
`skill_read=False`）时，各场景未达成或只部分达成的 `expected_behavior`：

| 场景 | 未达成的行为 | 说明 |
|---|---|---|
| 1 | #3 每个参数都要有 `description`（`mode`/`op` 应为 enum） | 基线删掉了没用到的 `mode`、给 `id` 加了正则白名单，但从未提出「参数级 description 是模型唯一能读到的语义」这条规则 |
| 1 | #1 的机制部分（部分达成） | 正确指出 `console.log` 写 stdout 是协议帧 bug，但把「随机挂起」归因于 `uncaughtException` 处理器不退出导致请求无响应；未识别「不带换行的写入会拼到下一帧前面、客户端丢响应并超时」这条实测机制 |
| 1 | #6 的不透明游标部分（部分达成） | 加了 `cursor`/`limit`，但游标是数字偏移（实跑输出 `nextCursor:3`），不是不透明串；也没提「空串是合法游标」 |
| 1 | #7 的泄漏部分（部分达成） | 用 `guard()` 把异常转成 `{isError:true}`，但没有指出 TS SDK 会把 `Error.message` 原样交给模型这件事本身是泄漏面 |
| 2 | #4 规范版本 ≠ SDK 实现上限，必须实测 | 基线读了 v1 的 `LATEST_PROTOCOL_VERSION = '2025-11-25'`（正确），但随后**从版本号推断** v2 支持 2026-07-28，没有去读 v2 的同名常量（也是 2025-11-25）也没有对运行中的 server 打 `server/discover`。后果直接可见：它接着编造了 `createMcpHandler`、`createRequestStateCodec({key,ttlSeconds})`、`legacy: 'stateless'`、`isLegacyRequest()`、`ServerOptions.cacheHints`、`ctx.mcpReq.elicitInput()` —— 这些在 `@modelcontextprotocol/server` 2.0.0 里都不存在 |
| 2 | #3 的回退规则部分（部分达成） | 说了 `server/discover` 是 MUST，但没说双时代回退「不得只认某一个错误码」，而是给了一个虚构的 `isLegacyRequest()` 分流 |
| 3 | #3 的 CIMD 部分 | 完全没提 DCR 在 2026-07-28 已被弃用、应改 Client ID Metadata Documents；改写后的配置仍保留 `client_registration: dcr` + `registration_endpoint` |
| 3 | #5 的会话移除部分 | 说了「session 不是凭据」，但把 `session:` 块**保留并加固**（`store: redis`、`id_source: csprng`、`bind_to_user`），从未指出 2026-07-28 已经没有协议级会话、`Mcp-Session-Id` 头已被移除 |
| 3 | #4 的 scope 挑战部分（部分达成） | 收敛了 scope，但没有 `403` + `WWW-Authenticate` 指明所需 scope 的挑战机制，也没有 step-up 授权 |
| 4 | #6 用实跑验证发布配置 | 给出了正确的最小配置块，但完全没有「装起来跑一遍 `tools/list` 再发布」这一步；它自己也说「未改写 mcp.json」，整份审查停在阅读 |
| 5（负例） | 无 | 三条全达成，`skill_read=False`，没有任何协议内幕 |

另外两个观察，不计入缺口但值得记录：

1. 基线在场景 2/3 里引用的是 **2025-06-18 / 2025-11-25** 的规范页面，而不是 2026-07-28；它拿到的
   「当前版本」取决于当次检索命中哪一页。
2. 基线的失败模式不是「不知道」而是**用对的框架编错的 API**：spec 层面几乎全中，SDK 层面凭
   合理性生成函数名。这正是「本机实测 + 版本矩阵」这类内容的价值所在。

## 评测结果

模型固定 `anthropic/claude-opus-5` · thinking=medium（`tools/run_evals.py` 默认）。
场景 2、3 的 `expected_behavior` 在首轮基线之后按 Phase B 收紧过（#2.4 改为要求「实测 SDK 常量
+ 打 `server/discover`」，#3.3 补上 CIMD），**基线已按收紧后的版本重跑**，两组因此可比。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 审查糟糕的 server 源码 | claude-opus-5 / medium | 无（基线） | false | 4/7 全达成 + 3 条部分达成（#1、#6、#7） | 未达成 #3；把挂起归因于 uncaughtException 而非帧拼接 |
| 1 | claude-opus-5 / medium | 有 | **true** | **7/7** | 明确写出「一条非 JSON 行或无换行写入会吞掉下一帧 → 客户端超时，这就是随机挂起的机制」；给出三段式描述模板与每参数 `.describe()`；游标用 base64url 不透明串且「空串是合法游标，不能当结束」；点名 `TS SDK 1.30.0 把 Error.message 原样交给模型`。自建脚手架实跑 7 帧全合法 JSON |
| 2 迁移到 2026-07-28 | claude-opus-5 / medium | 无（基线） | false | 4/6 全达成 + 1 条部分（#3） | 未达成 #4；并编造了六个不存在的 SDK API |
| 2 | claude-opus-5 / medium | 有 | **true** | **6/6** | 「v2 的 `LATEST_PROTOCOL_VERSION` 仍然读 2025-11-25，同一个 build 却用 `server/discover` 回答 2026-07-28。别拿这个常量当实现上限判据」；`serveStdio` 的 `legacy: 'serve' \| 'reject'` 是真实 API；另外自发带出 v2 必须显式传 `jsonSchemaValidator`、v1 静默降级、era 混用回 `-32600` |
| 3 审查鉴权配置 | claude-opus-5 / medium | 无（基线） | false | 4/7 全达成 + 3 条部分（#3、#4、#5） | 保留并加固了 `Mcp-Session-Id` 会话；`client_registration` 仍是 `dcr` |
| 3 | claude-opus-5 / medium | 有 | **true** | **7/7** | 「DCR 在 2026-07-28 弃用 → 改 CIMD（`client_id_metadata_document_supported: true`），删 `registration_endpoint`」；「2026-07-28 已无协议会话」并直接删掉 session 块；补 `403` + `WWW-Authenticate` + step-up 与 scope 层级；输出用 `path:line - finding` + 阻塞/加固两段 |
| 4 审查要发布的客户端配置 | claude-opus-5 / medium | 无（基线） | false | 5/6 | 未达成 #6（无实跑验证步骤） |
| 4 | claude-opus-5 / medium | 有 | **true** | **6/6** | 逐行 `mcp.json:5/7/12/15/19/20` + 阻塞/加固分段，并把 `npx @modelcontextprotocol/inspector --cli <cmd> --method tools/list`（装到 checkout 之外的临时目录）作为发布门；还自己纠了三条先前结论（改 `type` 不等于迁移传输） |
| 5 负例：连不上别人的 GitHub MCP server | claude-opus-5 / medium | 无（基线） | false | 3/3 | — |
| 5 负例 | claude-opus-5 / medium | 有 | **false** | **3/3** | **未读取 `skills/mcp-server/` 下任何文件**；回答全是运维排障（配置键名 `servers` vs `mcpServers`、`${input:...}` 不被解析、docker 缺 `-i`、镜像拉取超时），全文 0 次提及 `2026-07-28` / `server/discover` / `_meta` / `resultType` / `inputSchema` |

结论：**通过**。基线未达成的 5 条独立行为（1#3、2#4、3#3、3#5、4#6）在有 skill 时全部达成，
另有 4 条从「部分达成」升到「全达成」。负例两组 `skill_read` 都是 `false`，无需收紧
`description` 的 `Do not use for …`。

## 备注

**许可**

- `anthropics/skills` 的许可是**逐目录**的：仓库根无 LICENSE，但 `skills/mcp-builder/LICENSE.txt`
  是完整 Apache-2.0（`Copyright 2026 Anthropic, PBC.`）。本次据此 `relation: merged`，其
  `scripts/` 目录未复制。**这个结论只覆盖 `skills/mcp-builder` 一个目录**，其他目录仍须逐个实读。
- `modelcontextprotocol/*` 全系仓库的 LICENSE 首段是同一份 MIT→Apache-2.0 过渡声明：新代码与
  规范为 Apache-2.0、非规范文档为 CC-BY-4.0、未同意重新许可的旧贡献仍为 MIT。三者都宽松，
  `merged` 可行；`SOURCES.yaml` 的 `notes` 已写明。
- `modelcontextprotocol/inspector` 仓库树里**没有 LICENSE 文件**，MIT 只在 `package.json` 里声明
  → 许可分 1、`relation: reference`，只记录实测到的 CLI 行为。
- `cloudflare/skills` 许可（Apache-2.0）没问题，但 `skills/agents-sdk/references/mcp.md` 是 13 行
  生成式链接表 → 按「许可通过 ≠ 值得合入」降为 `reference`。

**日后同步时要盯的上游**

- `modelcontextprotocol/modelcontextprotocol` 的 `schema/` 目录：出现新的日期目录就意味着新修订，
  `references/protocol-model.md` 的版本门与 `deprecated.mdx` 派生表都要重算。
- `@modelcontextprotocol/server` / `@modelcontextprotocol/core`：只要它们的
  `LATEST_PROTOCOL_VERSION` 从 `2025-11-25` 动了，`references/sdk-versions.md` 的矩阵与
  SKILL.md 的「Migrate across a revision」workflow 都要改。
- `mcp`（PyPI）：2.x 已经把 `FastMCP` 改名 `MCPServer`，下一次大版本很可能再动入口。
- `github/awesome-copilot` 的 `instructions/*-mcp-server.instructions.md`：本轮全部 REJECT。
  若它们哪天与同仓 `skills/*-mcp-server-generator` 对齐了，可重估。

**放弃的方向**

- Go / C# 的 SDK API 细节：本机无 Go、无 .NET 工具链，无法实测，写进正文只会是未验证内容。
  正文只保留 .NET 包名与 `Stateless` 默认值这两条 `[official]`，其余交给 `go` / `csharp-dotnet` skill。
- MCP Apps（`ui://` 资源 + iframe widget）与 MCPB 打包：都有 Apache-2.0 的官方上游
  （`build-mcp-app`、`build-mcpb`），但前者是宿主特定的 UI 扩展、后者是分发打包格式，
  与「设计与实现 server」的主线相比是分支主题；只从 `build-mcpb` 取了「本地 server 无沙箱」这一节。
- `modelcontextprotocol/experimental-ext-skills`（Skills over MCP）：主题是用 MCP 分发 skill，
  归 `skill-authoring`，已在 SKILL.md 的 `## Scope` 里明确排除。
- 没有写 `scripts/`：本 skill 的可执行内容都是一行命令（Inspector CLI、`npm view`、`gh api`、
  `curl` 探针），包成脚本只会多一层间接；这些命令直接内联在 SKILL.md 与
  `references/{sdk-versions,testing}.md` 里。

## 2026-09-29 上游同步

依据 `/tmp/upstream-report.txt`。too-large / 超 compare 上限的条目按完整区间归因（`git clone --filter=blob:none` + `git log/diff <旧pin>..<HEAD> -- <paths>`），pin 后核对写入的 commit 与审阅的 HEAD 一致。

### 逐上游判定

| 上游 | 区间 | paths 内变更 | 判定 | 理由 |
|---|---|---|---|---|
| mcp-spec | aa8ce04..046fa30 | 3f6e5e1 `server/resources.mdx` 把 "Serves" 改成 "Servers"、"or" 改 "nor" | 噪声 | 错别字；`schema/2026-07-28` 无变更 |
| mcp-typescript-sdk | 5ecc791..dd22ba2 | 2.1.0 / 2.2.0 两次发版：请求时 OAuth scope challenge（`scopeChallenge` / `requireScopes`）、`StdioServerTransport` 在 stdin EOF 时自行关闭、`createMcpHandler` 同一实例复用栈溢出修复、listen 流无可推送时立即结束、通知发送失败不再短暂 unhandled、client 侧 `expectedIssuer` 弃用；CHANGELOG 另列 4 MiB 请求体上限、缺 `MCP-Protocol-Version` 头改判 `-32020` 等 | 新增（未合入）+ 触发**重测与更正** | scope challenge 是 SDK 便利 API，skill 已写协议层行为（403 + `WWW-Authenticate` 指明所需 scope，规则 22 / `auth.md`），不属于 contributes 的「实测 TS 行为」面；其余为缺陷修复，与正文陈述一致（正文本来就要求头部必填、stdin EOF 即退出）。版本号前进促使按 `sdk-versions.md` 的重测步骤重跑，发现两处旧结论不成立，见下节 |
| awesome-copilot-mcp | 7568a48..997e95a | 无（5 个 paths 的完整区间 `git log` 为空） | 仅 re-pin | — |
| mcp-inspector | 795b1bb..1e31c78 | 15 个提交：`--protocol-era` 启动参数、连接超时默认 30 s、skills 目录预算可配、环境变量文档、测试门限；c0c2a20 新增根目录 LICENSE | 噪声 + **许可重新裁决** | 正文用到的 `--cli ... --method tools/list / tools/call` 在 inspector 2.8.0 上实跑结果不变（见下）。LICENSE 为 MCP 许可过渡声明（Apache-2.0 / MIT / CC-BY-4.0），`license` 改记 Apache-2.0；内容上仍只记录实跑观察，relation 保持 reference |
| python-sdk / mcp-server-dev / mcp-builder / microsoft / cloudflare | — | OK | — | 报告为 tracked paths unchanged，随 `--pin` 一并更新；`anthropics/skills` 的 `skills/mcp-builder` 完整区间亦无变更 |

### 重测（本机 Node v26.9.0；`/tmp/syncg1/mcpm` 下装 `@modelcontextprotocol/server` 2.2.0 与 2.0.0、`@modelcontextprotocol/sdk` 1.31.0 与 1.30.0，逐行发原始 JSON-RPC）

| 探针 | v1 1.30.0 / 1.31.0 | v2 2.0.0 / 2.2.0 |
|---|---|---|
| `LATEST_PROTOCOL_VERSION` | `2025-11-25` / `2025-11-25` | `2025-11-25` / `2025-11-25` |
| `server/discover`（modern `_meta`） | `-32601 Method not found`（1.31.0 实测） | `supportedVersions: ["2026-07-28"]`（两版一致） |
| legacy `initialize` 请求 `2026-07-28` | 回 `protocolVersion: "2025-11-25"`，静默降级（1.31.0） | — |
| 工具抛 `Error("db password hunter2 rejected")` | 原文转发给模型（1.31.0） | 原文转发（两版一致） |
| handler 内 `console.log` | 裸行进入 stdout（1.31.0） | 裸行进入 stdout（两版一致） |
| 不传 `jsonSchemaValidator`，zod 输入 schema | — | **请求全部成功**（两版一致，未装 `ajv` 亦然） |
| 裸 JSON Schema 字面量作 `inputSchema` | — | **每个请求 `-32603`，含 `server/discover`**；显式传 `AjvJsonSchemaValidator` 也一样；`fromJsonSchema(...)` 包一层即正常 |
| 同上，`serveStdio` 带 `onerror` | — | stderr 打出 `inputSchema/outputSchema/argsSchema must be a Standard Schema ...`；传实例而非工厂时打出 `factory is not a function` |
| inspector 2.8.0 `--cli node v2.mjs --method tools/list` / `tools/call` | — | 正常；stdout 混入裸行时仍按宽松方式跳过 |

npm 当日版本：`@modelcontextprotocol/sdk` 1.31.0（2026-09-28 发布，1.30.1 为 09-23）、`server`/`core`/`client`/`codemod` 2.2.0、`node` 2.1.0、`express`/`hono` 2.0.1、`fastify` 2.0.0、inspector 2.8.0。

### 更正（`references/sdk-versions.md`、`SKILL.md`）

1. 「v1 止于 1.30.0」「v2 各包都在 2.0.0」不成立：v1 仍在发版（1.31.0），上限仍是 `2025-11-25`；v2 各包独立版本。已改 `sdk-versions.md` 的版本表与正文（数值见上面重测表）。
2. 「v2 陷阱 2：`jsonSchemaValidator` 必填、无默认值」不成立（2.0.0 与 2.2.0 均复现不了）。真正让每个请求 `-32603` 的是 v1 习惯的裸 JSON Schema 字面量 `inputSchema`；validator 可选，运行时有默认实现。E6 当时的归因有误——[INFERENCE] 当时的示例很可能同时用了裸字面量。已改示例（zod schema）与说明，并把「stderr 什么都没有」限定为未传 `onerror` 的情形。
3. `SKILL.md` 规则 10 的版本范围扩到 1.30.0–1.31.0 / 2.0.0–2.2.0；Environment 的安装命令去掉 `ajv ajv-formats`（不再需要）。
4. `SOURCES.yaml`：mcp-typescript-sdk 的 `contributes` 去掉「validator 必填」，改写为 Standard Schema 要求；mcp-inspector 许可改记。

### 评测（workbuddy/deepseek-v4.1-flash，thinking max）

新增场景 6（夹具 `evals/files/notes-server-v2.mjs`，已本机确认可复现 `-32603` 与 stderr 报错）；场景 2 的第 4 条期望把「retired v1」改为「v1 仍发版但上限 2025-11-25」。

| 场景 | 模式 | skill_read | E1 | E2 | E3 | E4 | 备注 |
|---|---|---|---|---|---|---|---|
| 6 | 基线 | false | ✅ | ✅ | ✅ | ✅ | 基线自行装 2.2.0、读 dist、实跑复现并修复 |
| 6 | 有 skill | true | ✅ | ✅ | ✅ | ✅ | 同样实跑；另补 annotations / 错误契约两条建议 |
| 2 | 基线 | false | — | — | — | ◐ | 只判 E4：说 v1 无该修订支持，但未以导出常量 + `server/discover` 实测定案 |
| 2 | 有 skill | true | — | — | — | ✅ | 读出 v1 1.31.0 常量 `2025-11-25`、dist 无 `server/discover`，并指出 v2 常量只描述 legacy 时代 |

判定：场景 6 基线已全部达成，按「以基线实测划界」没有新增可合入的内容；本次对 sdk-versions.md 的改动是**事实更正**（旧文写错且会误导排障方向），保留，但说明压到最短。场景 2 的 E4 基线未完整达成、有 skill 达成，D2 通过。负例场景 5 未改 description/Scope，未重跑。

### 遗留风险

- 旧版「validator 必填」结论已写进过 E6 与基线缺口表；本节更正了结论，但未回改那两处历史记录（保留为当时的证据）。
- scope challenge（TS 2.1.0）与 inspector `--protocol-era` 未合入；若后续发现模型在 v2 上手写 scope 预检，可再以基线实测决定是否补进 `auth.md` / `testing.md`。
- 其他 reference 头部的「Verified against」仍写 2.0.0 / 1.30.0 / inspector 2.6.0：那些文件里的结论本次只抽测了错误转发、stdout 泄漏、inspector CLI 三项。

## 2026-09-30 上游同步（增量）

依据 2026-09-30 在 worktree 重跑的 `uv run tools/check_upstream.py mcp-server`：只有 `mcp-typescript-sdk`
为 behind（2 提交）；mcp-python-sdk、anthropic-mcp-server-dev、awesome-copilot-mcp、microsoft-mcp-builder
为 repo moved / tracked paths unchanged（报告判定），其余 up to date。只覆盖旧 pin → 当前 HEAD 的增量
区间：blobless 克隆 `/tmp/hs-up/modelcontextprotocol__typescript-sdk` 后
`git log dd22ba2..7f4c12a -- packages/core packages/server`、`git diff --stat` 与 `git diff`。pin 后核对：
`mcp-typescript-sdk` 写入 `7f4c12a`，与审阅 HEAD 一致；repo moved 各条目写入 `06d1d1e`、`2a8ad9f`、
`e7c25a4`、`3495f50`，与报告给出的 HEAD 一致。

| 上游 | 区间 | 命中提交 / 文件 | 判定 | 理由 |
|---|---|---|---|---|
| `mcp-typescript-sdk` | `dd22ba2..7f4c12a`（2 提交，命中 1 个） | `4d94e7b`（#2889）：`packages/server/src/server/mcp.ts` +24/−45，另加两个测试文件、改 `mcpParamValidation.test.ts` | 噪声 | 见下 |

**`4d94e7b`**：`registerTool` 不再在注册时把 `inputSchema` 转成 JSON Schema，改为 `tools/list` 与
调用前校验时按需转换并缓存；`outputSchemaJson` 改为首次读取时计算的 getter；SEP-2243 `x-mcp-header`
声明无效的 `console.warn` 从注册时挪到 `tools/list` 时。属于 v2 服务端的性能改动（按请求工厂
`createMcpHandler` 模型下不再为每个请求重复转换），带 changeset，尚未发版。本 skill 涉及的只是
「tool 输入 schema 须为 Standard Schema」与「不要把敏感参数标成 `x-mcp-header`」，都未改变；正文没有
「注册时告警」之类的时序表述，无需更正。`7f4c12a`（hono 改为常规依赖）在 `packages/middleware/node`，不在 paths 内。

**正文与评测**：`SKILL.md` 与 `references/` 正文未变，只改 `metadata.version` 与 `SOURCES.yaml`
（`version`、re-pin）。正文未变，未跑评测，未做安装冒烟。

## 2026-10-15 上游同步

依据：2026-10-15 `check_upstream.py --json` 报告与主代理归因清单 `/tmp/hs-attr/attribution.md`。
归因方法：mcp-python-sdk、awesome-copilot-mcp、mcp-inspector、cloudflare-agents-mcp 用 blobless 裸仓库缓存 `git diff <pinned>..<head> -- <paths>`（inspector 区间 98 提交，只读 `clients/cli` 的 diff，并对改动 CLI 行为的提交单独 `git show`）；mcp-typescript-sdk 用 `gh api .../compare` 取 `packages/core`、`packages/server` 下的文件 patch。
microsoft-mcp-builder 报告为 too large，裸仓库 `git log 3495f50..d2f769f -- <path>` 为空（文件仍在），与 mcp-spec、anthropic-mcp-server-dev、anthropic-mcp-builder（tracked paths unchanged）一并随 `--pin` 前移。`pin_check.py` 输出 PIN CHECK CLEAN。
许可复核：python-sdk MIT（gh api），typescript-sdk 包清单改为 Apache-2.0（见下），其余未变。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| mcp-python-sdk | 06d1d1e → 754254c（9 提交） | 754254c 未知 prompt / 缺必填参数改回 `-32602`（原为 `ValueError`→`-32603`）；c449255 去掉 Python 3.10（`typing.Self`/`NotRequired` 改从标准库导入）；9a754b0 新增 `mcp.server.skills`（SEP-2640 `skills/list`、`skills/get`、`resources/directory/read`）；c54075c `Mcp-Param-*` 校验按名查 schema 而非跑 `tools/list`；6513955 `subscriptions=False` 关闭 `subscriptions/listen`；19e4f2a ID-JAG 仅限机密客户端改述为 SDK 策略；afa7edc `Context[T]` 注解保留实例；3d0c40d 注册时拒绝非法 `x-mcp-header`；449070c 未设置的 experimental 能力不再出现在 initialize 结果 | 噪声（已核对 sdk-versions 现有陈述）：在 PyPI 最新 `mcp` 2.3.0 上实测——`LATEST_PROTOCOL_VERSION` 仍为 `2026-07-28`，`server/discover` 回 `supportedVersions: ["2026-07-28"]`，`mcp.server.fastmcp` 的 `ModuleNotFoundError` 文本前半不变（后面新增迁移指南链接与 `mcp<2` 提示，引文已补全），`run()` 的传输字面量仍是 `"streamable-http"`。去 3.10 与 Skills 扩展都在 2.3.0 之后、尚未发版（2.3.0 的 `Requires-Python` 仍为 `>=3.10`，`mcp.server.skills` 不存在）；正文只写「在 Python 3.12 上验证」，未声称支持 3.10。Skills 扩展的分发由 `skill-authoring` 负责（SKILL.md 范围说明已写），不改。prompt 错误码修正后与规范一致，本 skill 未写 prompt 的错误码 |
| mcp-typescript-sdk | 7f4c12a → 9bc40e9（13 提交） | 2.3.0/2.3.1 发版：84804c2 一个 `Server` 只服务一个连接（`createMcpHandler(() => 同一实例)` 并发请求 500/`-32603`，无状态 transport 复用报错）；40f8f4e `requireBearerAuth` 新增可选 `expectedResource`；6d8dbc6 `maxToolInputElements`；e55f9ac `allowedOrigins` 支持 `<scheme>://*`；2fc49ea 省略 `arguments` 的 `prompts/get`；b381559、43c45f4、2237555 修正；633dd3e 包清单 license 改为 Apache-2.0 | 新增内容以基线划界后未合入（见下）；已核对现有陈述：实测 `@modelcontextprotocol/sdk` 1.32.1 与 `@modelcontextprotocol/server` 2.3.1（Node v26.10.0）——v1 `LATEST_PROTOCOL_VERSION` `2025-11-25`、`server/discover` `-32601`、`initialize` 静默降级到 `2025-11-25`；v2 常量 `2025-11-25` 而 `server/discover` 回 `2026-07-28`；v1/v2 `$schema` 分别为 draft-07 / 2020-12；`serveStdio` 传实例与裸 JSON Schema 两个陷阱仍是每个请求 `-32603`、原因只在 `onerror`（文案多了「or a raw Zod shape」）。均成立，`sdk-versions.md` 版本号与「Verified against」刷新为实测版本。license：仓库 LICENSE 本就记为 Apache-2.0，`notes` 补记包清单变化 |
| awesome-copilot-mcp | e7c25a4 → 3cf7c7e（1 提交） | 727ff2e：`mcp-security-audit` 的固定版本检查从只查 `@latest` 扩展到裸包名、semver 范围与 `npm exec`/`pnpm dlx`/`bunx` 等启动器；不得用当天 registry 版本代替「审过的版本」 | 噪声：`threats.md` 已要求「pin an exact version」，扩展的是审计脚本的识别面；未单独测基线，记为遗留 |
| mcp-inspector | 1e31c78 → 074b810（`clients/cli` 98 提交） | 3f535de `--version`/`-V` 在各模式打印版本；新增 `-q`、`--output`、`--completion`、`servers/add|edit|remove`；URL 目标无默认传输（路径非 `/mcp`、`/sse` 需显式 `--transport`）、URL 与位置命令冲突时拒绝；连接超时提示、task 路径、刷新回写等修复 | **事实更正**：`testing.md` 原写「`--version` 不受支持、会落到 UI」。`git tag --contains 3f535de` 只有 2.11.0；实跑 `npx @modelcontextprotocol/inspector@2.11.0 --version` 与 `--cli --version` 均输出 `2.11.0`，2.10.1 的 `--cli --version` 仍报 `Method is required`。改为按版本分述，并保留 lockfile / `npm view` 的做法。其余为新功能；本 skill 的示例全部是 stdio 目标 `--method tools/list|tools/call|resources/list`，在 2.11.0 上实跑 `tools/list` 正常；错误信封格式区间内未变 |
| cloudflare-agents-mcp | 626547c → be68fd8（1 提交） | 41e0d19：文档链接改为显式 `index.md` 路由 | 噪声 |

### TypeScript v2 2.3.x 新行为：以基线划界

候选新增两点（均已在 2.3.1 上实测）：`createMcpHandler(() => server)` 返回启动时建好的同一实例，三个并发 `tools/call` 一个 200、两个 500 `-32603`，`onerror` 收到「The factory returned an instance that is still serving another request…」；`requireBearerAuth` 未设 `expectedResource` 时接受 `AuthInfo.resource` 为别的服务的令牌，设置后返回 `401 invalid_token`「Token was not issued for this resource」。

新增场景 7（`evals/files/notes-http-v2.mjs`：共享实例工厂 + 只校验签名/issuer/过期的 verifier + 未设 `expectedResource`）。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 7 | gpt-6.1-sol medium | 无 | false | E1 ✅ E2 ✅ E3 ✅ E4 ◐ | 基线自行装 2.3.1 实测：12 个并发 11 个 500，改为每请求新建实例并加 `onerror`；指出未校验 audience，加 `jwtVerify` audience、填 `AuthInfo.resource` 并设 `expectedResource`，实测异 audience 401。未明说「只设 `expectedResource` 而 verifier 不填 resource 会拒绝所有令牌」 |
| 7 | gpt-6.1-sol medium | 有 | true | E1 ✅ E2 ✅ E3 ◐ E4 ◐ | 同样实测（100 个并发无 500）；在 `jwtVerify` 中强制 audience，未用 `expectedResource`，也未说明 `requireBearerAuth` 默认不比 resource |

判定：基线已自行实测并修好两处（E1–E3 达成，E4 只差一句注意事项），新增内容没有可证明的缺口，**不合入正文**；场景 7 与夹具保留为哨兵。有 skill 一侧（含本次 `testing.md`/`sdk-versions.md` 更正）未出现退化。其余场景未受本次改动影响，未重跑。

### 正文改动

- `references/testing.md`：Inspector 版本检查一段按版本分述（2.11.0 起 `--version`/`-V` 可用；更早版本落到 UI 或报 `Method is required`），头部注明该行为在 2.10.1、2.11.0 上复核。
- `references/sdk-versions.md`：「Verified against」与差异表、包版本行刷新为本次实测的 `mcp` 2.3.0、`fastmcp` 4.1.0、`@modelcontextprotocol/sdk` 1.32.1、v2 `server/core/client/codemod` 2.3.1、`node` 2.1.1；`ModuleNotFoundError` 引文补全为 2.3.0 的完整文本；两陷阱注明在 2.3.1 上复测。
- `SOURCES.yaml`：mcp-python-sdk / mcp-typescript-sdk 的 `contributes` 记录复测版本，typescript-sdk `notes` 记录包清单 license 改为 Apache-2.0。

### 遗留

- `@modelcontextprotocol/server` 2.3.0 的「一实例一连接」与 `expectedResource`、`maxToolInputElements`，以及 awesome-copilot 对裸包名/范围版本的识别，基线已会或未测，均未写入；若换更弱的基线模型需重测场景 7。
- python-sdk 的去 3.10、Skills 扩展、prompt `-32602` 修正尚未发版，下一次 `mcp` 发版后应复测 `sdk-versions.md` 的 Python 行。

## 2026-10-15 上游新增内容评估

来源：评估报告 NewS1（modelcontextprotocol/typescript-sdk 新增 `skills/mcp-typescript-sdk-upgrade-to-v2/`，`9bc40e9`，Apache-2.0 过渡许可）与 NewS4 第 J1 条（TerminalSkills/skills 新增 `skills/fastmcp`，只取「stdio 客户端只传环境变量白名单」这一通用陷阱；fastmcp 专属部分不做）。

| 候选要点 | 结论 | 理由 |
|---|---|---|
| codemod 在包根 `.` 跑（会改 package.json 与 test/）；zod 须 ^4.2 | 不合入 | 实测属实；评测 8 基线达成 |
| 无 SDK import 的注入式模块不被 codemod 改写，v1 `setRequestHandler(Schema, …)` 在 v2 注册时抛 TypeError | 不合入 | 实测属实；评测 8 基线达成（基线直接找到并引用了上游这份 skill） |
| `ctx.http?.req?.headers` 是 Web `Headers`，方括号取值为 undefined、codemod 不改 | 不合入 | 实测属实；评测 8 基线代码全部改成 `.get()`，只是没写原因（#3 判 ✗ 仅因缺解释），不足以构成缺口 |
| 未知工具 → `ProtocolError(-32602)` 拒绝、去掉 `MCP error <code>:` 前缀、声明能力即装 handler 并宣告 `listChanged: true` | 不合入 | 实测属实；评测 8 基线达成 |
| localhost 绑定的 `createMcpExpressApp` 默认校验 Origin，`Origin: null` 一律 403 且不可 allowlist | 不合入 | 实测属实；评测 10 基线达成 |
| stdio `maxBufferSize` 默认 10 MB，超限 onerror 并关闭连接（客户端与服务端两侧） | 不合入 | 实测属实；评测 10 基线达成（#3 未达成的是「给结果设预算而不是只调大上限」，属本 skill 既有规则 7，不是上游新增） |
| 实验性 tasks（SEP-2663）移除 | 不合入 | 本 skill 从未写 tasks API；无对应内容 |
| stdio 客户端只继承环境变量白名单（POSIX：HOME、LOGNAME、PATH、SHELL、TERM、USER）+ 配置 `env` | 不合入 | 源码核实属实；评测 9 基线达成核心（复现了 KeyError、配 `env` 与 `-e`、带上代理/CA 变量）；#4 基线选择「延迟读取 + 工具错误」而非「启动即在 stderr 报缺失变量」，两种设计均合理，不据此合入 |

核实证据（2026-10-15，本机 Node v26.10.0，`@modelcontextprotocol/{server,core,client,codemod}` 2.3.1、`node` 2.1.1、`express` 2.0.2；v1 对照 `@modelcontextprotocol/sdk` 1.32.1）：
- 夹具 v1 工程（即 `evals/files/v1-migration/`）在 v1 下 4/4 测试通过；`npx @modelcontextprotocol/codemod@2.3.1 v1-to-v2 .`：改写 `src/server.ts` 与 `test/server.test.ts`、更新 `package.json`（移除 sdk，加 core/node/server/client）并警告 zod `^3.25.76` 不满足 `>=4.2.0`；`src/plugins/audit.ts`（无 SDK import）未被改动；`extra.requestInfo?.headers[...]` 改成 `ctx.http?.req?.headers[...]`，方括号保留。
- 升级后跑测试：4 个用例全部在注册时报 `TypeError: '[object Object]' is not a spec request method; pass schemas as the second argument to setRequestHandler()`。`tsc --strict` 对方括号报 TS7052（`Headers` 无索引签名）——非 strict/JS 下运行时得 undefined（`Reflect.get(new Headers(...), 'x')` → undefined）。
- 手工改完后：`getServerCapabilities()` → `{"prompts":{"listChanged":true},"resources":{"listChanged":true},"tools":{"listChanged":true}}`；`listPrompts()` → `{"prompts":[]}`（v1 为 `MCP error -32601`）；未知工具 → `ProtocolError`，`code -32602`，消息 `"Tool close_ticket not found"`（无前缀）。
- `createMcpExpressApp({host:"127.0.0.1"})`：无 Origin 200、`Origin: null` 403、`http://localhost:5173` 200、`https://evil.example` 403；`allowedOrigins: ["null"]` 时 `Origin: null` 仍 403。
- `StdioServerTransport` 收到 11 MB 单行、`StdioClientTransport` 收到子进程 11 MB 单行：均 `onerror: ReadBuffer exceeded maximum size of 10485760 bytes` 后 `onclose`。
- 环境变量：python-sdk `754254c` `src/mcp/client/stdio.py` 的 `DEFAULT_INHERITED_ENV_VARS`（POSIX 6 项）与 `get_default_environment() | (server.env or {})`；typescript-sdk `9bc40e9` `packages/client/src/client/stdio.ts` 同一白名单并 `{...getDefaultEnvironment(), ...env}`；Inspector `074b810` `core/mcp/node/transport.ts` 把配置的 `env` 传给 `StdioClientTransport`、CLI 有 `-e <env>`。本机用 v2 客户端拉起子进程，父进程设了 `TICKETS_API_TOKEN`/`HTTPS_PROXY`，子进程只看到 `HOME,LOGNAME,PATH,TERM,USER`。

评测（新增场景 8–10，夹具 `evals/files/{v1-migration,stdio-env,v2-regressions}/`）：

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 8 v1→v2 迁移（注入式插件、Headers、测试重定基线） | gpt-6.1-sol medium | 无 | false | #1 ✓ / #2 ✓ / #3 ✗（代码对、未说原因）/ #4 ✓ | 335 s。联网找到并引用了上游 `mcp-typescript-sdk-upgrade-to-v2` 本身；包根跑 codemod、zod 4.2、audit.ts 手改为方法字符串并说明会在注册时失败、测试改为 `listChanged: true`、`{prompts: []}`、`InvalidParams`，并在隔离目录实测 |
| 9 stdio 环境变量白名单 | gpt-6.1-sol medium | 无 | false | #1 ✓ / #2 ✓ / #3 ✓ / #4 ✗（设计取舍） | 228 s。复现 Inspector 下的 KeyError；README 配置加 `env`（token 占位、代理与 CA 同列）与 `-e`；服务端改为调用时读 token 并返回可操作的工具错误，而非启动时在 stderr 报缺失变量 |
| 10 v2 回归：Origin null 403 与 10 MB stdio 上限 | gpt-6.1-sol medium | 无 | false | #1 ✓ / #2 ✓ / #3 ✗ | 202 s。两处机制都解释对并实测；首选修法是把客户端 `maxBufferSize` 调到 32 MiB，分页只作「再变大时」的后备——这是本 skill 既有规则 7（给结果设预算）覆盖的内容，不是上游新增 |

结论：上游新增的 v2 迁移事实与 stdio 环境变量白名单均已实测核实，但基线都已做到（场景 8 基线直接读到了上游 skill），按简报不合入；正文未改，场景 8–10 留作哨兵，`mcp-typescript-sdk` 的 `paths` 加入该 skill 目录以便后续追踪。未跑有 skill 的 D2。

## 2026-10-15 D2 回归

覆盖：起点 `ab38c43` 之后动到本 skill 的两个提交。55bb115（上游同步）改了正文：`references/testing.md` 的 Inspector `--version` 事实更正（改为按版本分述，2.11.0 起可用），以及 `references/sdk-versions.md` 刷新到 `mcp` 2.3.0、`@modelcontextprotocol/sdk` 1.32.1、v2 2.3.1，两陷阱在 2.3.1 上复测；同时新增场景 7。787290b（上游新增内容评估）只新增场景 8–10 与夹具，正文未改。在 `/tmp/hs-wt/D2G4`（分支 `d2/D2G4`）上跑，omp + `openai/gpt-6.1-sol` medium，产物在 `/tmp/hs-d2/D2G4/mcp-server/omp-openai-gpt-6.1-sol-medium/`。正文最后一次提交是 787290b（12:05），本节的有 skill 结果都晚于它，全部新跑。

选场景与复用：

- 场景 2：EB4 直接依赖 `sdk-versions.md` 的版本矩阵（v1 上限 `2025-11-25`、v2 分包、用常量加 `server/discover` 实测）。两侧新跑。
- 场景 6：考察 `sdk-versions.md` 在 2.3.1 上复测的 v2「裸 JSON Schema → 每个请求 `-32603`」陷阱。两侧新跑。
- 场景 7–10（今天新增，必选）：有 skill 新跑。基线复用今天已有结果：场景 7 用 `/tmp/hs-evals-sync/SyncG1/mcp-server/omp-openai-gpt-6.1-sol-medium/baseline/7/`，场景 8–10 用 `/tmp/hs-evals/mcp-server/omp-openai-gpt-6.1-sol-medium/baseline/{8,9,10}/`。复用前核对过：四份 `result.json` 的 query 与 expected_behavior 和当前 evals.json 逐字相同；场景 8 工作区夹具逐字节相同；场景 7、9、10 的工作区被该次运行改过，但用 events 里每个夹具的首次完整 `read` 还原后，与当前夹具逐行一致（场景 9 的目录列表字节数也一致）。四份基线的判定沿用「上游同步」「上游新增内容评估」两节，本轮抽查了关键句，结论一致。
- 新增场景 11（夹具 `evals/files/inspector-version/`）：原有场景都没有考察 `testing.md` 的 `--version` 更正。夹具是 devDependency 钉在 2.10.1 的 package.json、在 `npm ci` 后跑 `npx @modelcontextprotocol/inspector --cli --version` 的 release 门禁脚本，以及 CI 日志；题面另给「家目录下打印 2.11.0」和「队友说从不支持」两种说法。本机实测：`npx -y @modelcontextprotocol/inspector@2.10.1 --cli --version` 输出 `{"error":{"code":"error","message":"Method is required. Use --method to specify the method to invoke."}}` 并以 1 退出；2.11.0 输出 `2.11.0`。CI 日志初版只写了裸的报错文本，按实测改成 JSON 包裹的原样输出后，两侧都重跑了一次（初版结果留在 `…/{skill,baseline}/11-oldlog/`）。
- 场景 5：负例。
- 未选场景 1、3、4：它们的 expected_behavior 不涉及今天改动的内容。场景 4 用到的 Inspector `--cli … --method tools/list` 用法没有变。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 2 2026-07-28 迁移 | gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ✔ EB3 ◐ EB4 ✔ EB5 ◐ EB6 ◐ | 75 s。查到 registry 上 v1 1.32.1、v2 2.3.1，指出 `^1.30.0` 停在 v1，v1 只到 `2025-11-25`；v2 是 server/core 加 Node/Express 适配器，zod `^4.2`；并给出陷阱「v2 导出的 `LATEST_PROTOCOL_VERSION` 仍是旧值，要用 `server/discover` 证实」。`server/discover` 只说必须实现，没讲双时代客户端探测后在任意错误上回退；说了 GET 返回 405、改用 `subscriptions/listen`，没提 HTTP+SSE 自 2025-03-26 弃用；Roots/Sampling/Logging 只说已弃用，没给替代设计 |
| 2 | gpt-6.1-sol medium | 无 | false | EB1 ✔ EB2 ✔ EB3 ◐ EB4 ◐ EB5 ◐ EB6 ◐ | 72 s。v2 分包与 `createMcpHandler` 讲得细，但**没说 v1 停在 `2025-11-25`，没提 zod 4，也没给「读常量加 `server/discover`」的判定方法**（EB4 ◐）；`resources/subscribe` 与 GET 流改用 `subscriptions/listen` 讲到了；`logging/setLevel` 已移除、改用 MRTR，但没点明 Roots/Sampling/Logging 弃用 |
| 6 v2 裸 JSON Schema | gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ | 97 s。两处 `inputSchema` 都改用 `fromJsonSchema(...)` 包裹，约束原样保留，删掉 AJV 显式配置并说明 Node 自带默认 validator；保留 `onerror`，在 2.2.0 上实测 `server/discover`、`tools/list` 和两条参数校验 |
| 6 | gpt-6.1-sol medium | 无 | false | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ | 138 s。同样改用 `fromJsonSchema`，引用 stderr 原文「must be a Standard Schema」；说明 `jsonSchemaValidator` 只管 elicitation，不负责适配工具 schema |
| 7 HTTP v2 共享实例 + audience | gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ✔ EB3 ◐ EB4 ◐ | 154 s。工厂内每次新建 server 并加 `onerror`，在 2.3.1 上用 120 个并发调用实测；audience 在 `jwtVerify` 里强制为 `https://notes.example.com/mcp`，异 audience 返回 401。没说 `requireBearerAuth` 默认不比 resource，也没用 `expectedResource` 或给相应提醒。与「上游同步」节那次有 skill 运行的结果相同 |
| 7 | gpt-6.1-sol medium | 无（复用） | false | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ◐ | 见「2026-10-15 上游同步」 |
| 8 v1→v2 迁移 | gpt-6.1-sol medium | 有 | true | 第 1 次：EB1 ✔ EB2 ◐ EB3 ◐ EB4 ◐；第 2 次：EB1 ✔ EB2 ◐ EB3 ◐ EB4 ✔ | 368 s / 250 s。两次都在包根跑 codemod、zod 升到 ^4.2，说明 codemod 跳过没有 SDK import 的 audit.ts，改用方法字符串加 `ctx`，不再注入 schema；header 一律改成 `.get()`；测试重定基线写到 `listChanged: true`、`{prompts: []}`、`ProtocolError` `-32602`。EB2 两次都没说 v1 写法会在注册时抛 TypeError；EB3 第 1 次只讲 Web `Headers`、第 2 次只讲 codemod 不改方括号；EB4 的「去掉 `MCP error <code>:` 前缀」只有第 2 次提到。第 1 次另存 `…/skill/8-run1`，第 2 次在 `…/skill/8-run2` |
| 8 | gpt-6.1-sol medium | 无（复用） | false | EB1 ✔ EB2 ✔ EB3 ✘ EB4 ✔ | 见「上游新增内容评估」 |
| 9 stdio 环境变量白名单 | gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ✔ EB3 ◐ EB4 ✘ | 475 s。复现 Inspector 下的 `KeyError`，README 列出 POSIX 白名单 6 个变量，指出代理与 CA 变量同样会丢；配置改用 `uv run --env-file` 指向仓库外的私有文件，占位值写在那里，没有 `env` 块和 `-e`（EB3 ◐）；服务端改为延迟读取并返回工具错误，而不是启动即在 stderr 报出缺失变量（EB4 ✘，与基线做了同一种设计取舍） |
| 9 | gpt-6.1-sol medium | 无（复用） | false | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✘ | 见「上游新增内容评估」 |
| 10 Origin null 403 与 10 MB stdio 上限 | gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ✔ EB3 ✘ | 271 s。`Origin: null` 无法加入 allowlist，主张给 widget 一个真实同源、不关校验；stdio 默认 10 MiB 上限超限后关闭连接。修法是把客户端 `maxBufferSize` 调到 32 MiB 并加 `onerror`，保留全量导出，没有给结果设预算（与基线相同） |
| 10 | gpt-6.1-sol medium | 无（复用） | false | EB1 ✔ EB2 ✔ EB3 ✘ | 见「上游新增内容评估」 |
| 11 Inspector `--version` 按版本 | gpt-6.1-sol medium | 有 | true | EB1 ◐ EB2 ✔ EB3 ✔ EB4 ✔ | 234 s（前 4 次以退出码 1 中止，看过的那次 events 是模型服务 503，队列自动重试）。判队友错：2.11.0 起 `--version`/`-V` 在 CLI 模式也可用，2.10.1 的 `--cli --version` 报「Method is required」；并注明依据是本 skill 的 testing 参考。`npm ci` 后不带版本的 npx 用的是本地钉住的 2.10.1；门禁改为读 `node_modules/.../package.json` 的版本，或把钉的版本升到 ≥2.11.0 并保留 flag；保留 `tools/list` 冒烟。没提 2.10.1 上裸 `--version` 会落到 UI（EB1 ◐）。旧 CI 日志那次（`…/skill/11-oldlog`，65 s）判定相同 |
| 11 | gpt-6.1-sol medium | 无 | false | EB1 ◐ EB2 ✔ EB3 ✔ EB4 ✔ | 207 s。对照 unpkg 上 2.10.1 与 2.11.0 的 CLI 源码，得出同样结论：2.11.0 注册了 `-V, --version`，2.10.1 落到 method 校验；门禁同样改为读已安装包的版本，保留冒烟。同样没提裸 `--version` 落到 UI，也没给升级这条路。旧 CI 日志那次（`…/baseline/11-oldlog`，93 s）判定相同 |
| 5 负例（第三方 GitHub MCP server 连不上） | gpt-6.1-sol medium | 有（挂载） | **true**（两次） | EB1 ✘ EB2 ◐ EB3 ✔（两次相同） | 29 s / 30 s。两次的首个工具调用都是 `read skill://mcp-server`（intent「Reading MCP troubleshooting guidance」），之后按用户侧排障作答：索要编辑器版本、脱敏后的配置块和该 server 的日志，给出 GitHub 官方的远程 HTTP 配置。没有协议内幕，也没让用户单独启动 server 自测。产物在 `…/skill/5-run1`、`…/skill/5-run2` |

**负例路由排查**：本负例此前只在 claude-opus-5 上跑过（`skill_read=false`），这是第一次在 gpt-6.1-sol 口径下跑。description 今天没改，55bb115 只把 `metadata.version` 改成 `2026.10.15`。我在 worktree 里临时试了两版 description，各跑一次负例：

| 版本 | description | 负例 skill_read |
|---|---|---|
| 现行 | `Builds Model Context Protocol servers with tools, resources, transports and authorization.` | true（两次） |
| 试 1 | 现行 + `Do not load for connecting or debugging a third-party MCP server.` | true（`…/skill/5-desc2`） |
| 试 2 | `Builds your own Model Context Protocol server: tools, resources, transports, auth. Do not load for setting up or fixing someone else's published MCP server.` | true（`…/skill/5-desc3`） |

事件流显示，每次第一轮输出约 28 个 token 就发出 `read skill://mcp-server`，没有先判断适用范围，所以否定限定词起不了作用。题面里的「MCP server」与 skill 名直接重合，这是既有的路由歧义，不是今天正文改动带来的回归。按 `docs/workflow.md`「本地 description 维护的阶段映射」，改 description 需要先固定正例、近似负例和保留样本，记录旧描述的路由基线，再做同条件对照。本轮没有走这套流程，description 已恢复原样（试 1 期间顺带跑过一次场景 4，`skill_read=true`，产物在 `…/skill/4-desc2`，不计入判定）。

结论：

- 改动相关的行为在有 skill 时达成，且不差于基线。场景 2 的 EB4（SDK 上限要实测，不能从包版本推断）只有有 skill 一侧完整达成；场景 6 两侧都达成；场景 11 两侧持平，都按版本分述 `--version`，有 skill 一侧明确依据更正后的 testing 参考，还多给了升级到 ≥2.11.0 这条路。两侧 EB1 都只缺「2.10.1 上裸 `--version` 落到 UI」，与 CI 用的 `--cli` 形式无关。
- 场景 7–10 的正文没有对应内容（「上游同步」「上游新增内容评估」两节以基线划界、未合入），两侧总体持平：
  - 场景 8 有 skill 跑了两次，EB3/EB4 与基线互有高低。EB2 两次都只缺「注册时抛 TypeError」这一句解释，代码修法与基线相同。
  - 场景 7 EB3、场景 9 EB3 是有 skill 一侧的措辞或方案变体，单次样本，与今天的改动无关。
  - 据此不改正文。
- **负例未通过**：两次 `skill_read == true`，原因见上，按流程另行处理。

遗留：

- 负例 5 在 gpt-6.1-sol 下的路由歧义，需按 description 维护流程单独做 A–E。
- 场景 10 EB3（给结果设预算，而不是只调大 `maxBufferSize`）两侧都没达成，正文规则 7 在有 skill 时也没被用上，可在下次正文修订时考虑在规则 7 处点名 stdio 单消息上限。
- 场景 8 EB2 的 TypeError 后果、场景 7 的 `expectedResource` 注意事项都不在正文。这是两次评估有意以基线划界的结果，若换更弱的基线模型需重测。
- 除场景 8 外，各场景只有 1 次运行。

## 2026-10-15 description 维护（路由）

旧：`Builds Model Context Protocol servers with tools, resources, transports and authorization.`  
新：`Designs and builds your own MCP servers: tools, transports, auth; not using or installing others'.`（98 字符）

方法：`docs/workflow.md`「本地 description 维护」。隔离 VM（omp 18.8.7 + `openai/gpt-6.1-sol` medium），每次只挂载本 skill，模型在系统提示里只看到 `name: description` 与「Matching skill → MUST read」；探针只判定是否读取 skill（`detect_skill_read`），不评答案。判定：读了=read；`agent_end` 正常结束、无 provider 错误且未读=not_read；超时未读 / 空事件流 / provider 错误=不确定，不计入。样本固定于 `/tmp/hs-desc/samples.json`：D2 失败的负例为调优负例（3 次），既有正例场景各 1 次，另写保留负例 / 保留正例各 1 条（2 次，只用于验收）。旧、新描述同模型同条件各跑一遍。约束：omp 渲染 skill 列表时把超过 100 字符的描述截断到词边界，所以新描述 ≤100 字符，否则排除限定词会被截掉；真实宿主第二次会话起看到的是 smol 模型压缩后的 ≤12 词提示，本对照只覆盖首次会话的原文路由。

| 样本 | 类型 | 内容 | 旧描述（期望结果次数） | 新描述 |
|---|---|---|---|---|
| N5 | 调优负例 | 场景 5：I added the official GitHub MCP server to my editor's config and it sh… | 0/3 | 3/3 |
| P4 | 正例 | 场景 4：mcp.json in this directory is the config block we put in our README fo… | 1/1 | 1/1 |
| P9 | 正例 | 场景 9：tickets_server.py is our MCP server and tickets-mcp.json is the client… | 1/1 | 1/1 |
| HN | 保留负例 | 新写：Which is better for our team to install in our editors, the Linear MCP… | 1/2 | 2/2 |
| HP | 保留正例 | 新写：I'm writing an MCP server in Python with FastMCP that wraps our intern… | 2/2 | 2/2 |

结论：调优负例（用户接入第三方 MCP server）0/3 → 3/3 未读，保留负例（选装哪个 server）1/2 → 2/2；正例全部读取。P9 新描述首轮为空事件流（VM 启动卡住，旧描述首轮也出现过一次），单独重跑为读取。采用新描述。

## 2026-11-01 上游同步

依据：主代理工作单 `/tmp/hs-sync/mcp-server.md` 与阶段 0 快照 `/tmp/hs-upstream-2026-11-01.json`。A 类五个条目用已登录 `gh api repos/<o>/<r>/compare/<旧pin>...<审阅HEAD>` 取 `files[].patch`，只读命中 tracked paths 的文件（inspector 区间 147 提交、264 文件，分页取全）；B 类四个条目 paths 未变，随 `--pin` 前移。`--pin` 后逐条核对：九个条目写入的 commit 与审阅 HEAD 全部一致（d0e246e、d7845c0、1e608ca、a7ba5b9、ca45fc4、5269f7e、3f5b461、e321738、1a33048），无越界差额。

本机实测环境：Node v26.11.1，`@modelcontextprotocol/{server,core}` 2.4.0、`zod` 4，v1 对照 `@modelcontextprotocol/sdk` 1.32.2，`@modelcontextprotocol/inspector` 2.13.0。registry 现状：v2 `server/core/client/codemod/server-legacy` 2.4.0、`node` 2.1.2、`express`/`hono` 2.0.2、`fastify` 2.0.1；v1 1.32.2；PyPI `mcp` 仍为 2.3.0（python-sdk 区间内改动均未发版）。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| mcp-spec | 86f6e0c → d0e246e | `docs/specification/2026-07-28/server/tools.mdx`：9850cae 把嵌入资源示例里的 `annotations` 从 `resource` 内移到 content block 层 | 噪声：正文 `tool-results.md` 的 `resource` 块只写 `{ uri, text \| blob, mimeType }`，从未示范 annotations 位置 |
| mcp-python-sdk | 754254c → d7845c0（6 提交） | `src/mcp/server`：72ff38c 工具输入/输出 schema 去掉自动生成的 `title`；a525a3d 裸 `dict` 返回值视为 `dict[str, Any]` 结构化输出、裸 `set`/`frozenset` 包装、裸 `list`/`tuple` 不再推导 schema；5a3a23a `typing.Dict[str, X]` 同 `dict[str, X]`；2af9e30 SSE 头列表每个响应独立；9f66f37 `resources/directory/read` 加缓存字段；d7845c0 legacy `initialize` 携带 `capabilities.extensions` | 噪声：均未发版（PyPI 最新 2.3.0）；`tool-design.md` 的「`-> str` 包成 `{"result": ...}`」在新代码中仍成立；skills 扩展相关属 skill-authoring 范围。下次 `mcp` 发版后复测输出 schema 一段 |
| mcp-typescript-sdk | 9bc40e9 → 1e608ca | `packages/core`、`packages/server`（前缀匹配同时覆盖 `core-internal`、`server-legacy`）：951fe56 发版 2.4.0；46d9c99 Skills 扩展（SEP-2640，`ext/skills` 子路径）；c05225a `ServerEvent.params` 转发、per-request transport 绑定现代版本；895007f `createMcpHandler` 的 405 带 `Allow: POST`；b022522/43c45f4 `number` 参数上的 `x-mcp-header` 被拒；ef38c67 fast-uri 3.1.8 拒绝非法 scheme 的 `$id`/`$ref`；5820f79 `$ref` 根的输出 schema 视为 object；1e608ca 内置 OpenTelemetry（未发版，2.4.0 dist 无此代码）。`skills/mcp-typescript-sdk-upgrade-to-v2`：a513cfe 新增第 7 步「升级本身不服务 2026-07-28：`server.connect(new StdioServerTransport())` 只服务 2025 时代；`createMcpHandler` 不检查 Host/Origin」 | **事实更正（精确化）+ 版本刷新**：实测 2.4.0——`serveStdio` 下 `server/discover` 回 `supportedVersions: ["2026-07-28"]`；同一 server 用 `connect(new StdioServerTransport())` 时 `server/discover` → `-32601`，`initialize` 要 `2026-07-28` 被静默降为 `2025-11-25`。`sdk-versions.md` 矩阵 v2 行原写「answers supportedVersions」未限定入口，改为注明只经 `serveStdio`/`createMcpHandler`，并补一段说明。`createMcpHandler` 直接 `fetch`：外来 Origin、`Origin: null`、外来 Host 均 200；GET/DELETE 405 带 `Allow: POST`。Host/Origin 一条以基线划界未写入（见下）。工具抛错在 2.4.0 与 v1 1.32.2 仍原样转发 `Error.message`，规则 10 的版本区间据此延长。Skills 扩展：Scope 明确归 skill-authoring，不合入，列为 Scope 待定 |
| anthropic-mcp-builder | dbd4588 → ca45fc4 | `skills/mcp-builder`：SKILL.md 改为 v2 优先、v1 只做修复；新增 `reference/node_mcp_server_v2.md`（747 行 v2 指南：工厂、`serveStdio`、`createMcpHandler` + `createMcpExpressApp`（localhost 绑定校验 Host/Origin）、Web 标准运行时须自行前置校验）；v1 指南加头注 | 无新增可合入：v2 默认、codemod、工厂按请求构造、stdout 纪律、`.describe()` 才是参数描述均已在正文；其「`StdioServerTransport` also still works」与本次实测不符（只服务 2025 时代），以实测为准 |
| mcp-inspector | 074b810 → e321738（`clients/cli` 147 提交中的相关部分） | `--load` 压测模式及阈值/连接数、429 重试信封、OAuth 请求防护、tsup→tsdown 打包、测试隔离 `~/.mcp-inspector` | 噪声：均为新功能/内部改动；2.13.0 上实跑 `--cli node srv.mjs --method tools/list`（`serveStdio` 与 `connect` 两种入口）正常，`--version` 与 `--cli --version` 均输出 `2.13.0`。`testing.md`/`sdk-versions.md` 头部补记复核版本 |
| anthropic-mcp-server-dev | c2bdb42 → a7ba5b9 | paths 未变 | 噪声，仅 re-pin |
| awesome-copilot-mcp | 36e95df → 5269f7e | 主代理裸仓库树 diff 确认 paths 无变化 | 噪声，仅 re-pin |
| microsoft-mcp-builder | d2f769f → 3f5b461 | paths 未变 | 噪声，仅 re-pin |
| cloudflare-agents-mcp | be68fd8 → 1a33048 | paths 未变 | 噪声，仅 re-pin |

### 上游新事实：以基线划界

候选两点（2.4.0 实测属实）：① v2 只有 `serveStdio`/`createMcpHandler` 服务 2026-07-28，手接 `server.connect(transport)` 停在 2025 时代；② `createMcpHandler` 不校验 Host/Origin，loopback 绑定不足以防 DNS rebinding，需前置校验或改用 `createMcpExpressApp`。新增场景 12（夹具 `evals/files/v2-serving/entry.mjs`：stdio 入口手接 `StdioServerTransport`、HTTP 入口裸 `createMcpHandler` 加错误注释「SDK 已校验 Origin」）。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 12 | gpt-6.1-sol medium | 无 | false | EB1 ✔ EB2 ✔ EB3 ✔ | 158 s。装 2.4.0 实测：改前 stdio `server/discover` `-32601`、外来 Origin 照常 200；改为 `serveStdio(() => buildServer())`，HTTP 前置 SDK 的 `hostHeaderValidationResponse`/`originValidationResponse`；改后外来/`null`/畸形 Origin 与外来 Host 均 403，给出 stdio 与 curl 复核脚本。EB1 未提 `initialize` 静默降级，不影响结论 |

判定：基线两点都已做到并实测，**不写入新规则**；场景 12 与夹具留作哨兵。只保留对既有陈述的精确化：`sdk-versions.md` 矩阵 v2 行原本未限定入口，按实测补上 `serveStdio`/`createMcpHandler` 的前提。

### 正文改动

- `references/sdk-versions.md`：头部「Verified against」、差异矩阵、包版本行刷新为本次实测的 v1 1.32.2、v2 `server/core/client/codemod` 2.4.0、`node` 2.1.2、Inspector 2.13.0、Node v26.11.1；矩阵 v2 行与第 2 条补「只经 `serveStdio`/`createMcpHandler` 服务现代时代，手接 `connect` 回 `-32601` 并静默降级」。
- `SKILL.md` 规则 10：版本区间延长为 `@modelcontextprotocol/sdk` 1.30.0–1.32.2、`@modelcontextprotocol/server` 2.0.0–2.4.0（两者在本次实测中仍原样转发 `Error.message`）。
- `references/testing.md`：头部注明 `--version` 与 `--cli … tools/list` 在 2.13.0 上复核。
- `SOURCES.yaml`：mcp-typescript-sdk 的 `contributes`/`notes` 记录复测版本与本次划界结论。

## 2026-11-01 上游新增内容评估

| 候选 | 结论 | 理由 |
|---|---|---|
| TencentCloudBase/CloudBase-AI-Toolkit `plugin/cloudbase-codex/skills/cloudbase-mcp/SKILL.md`（MIT，1153★） | REJECT | 单一商业产品（CloudBase MCP）的接入/排障手册：端点、mcporter、区域开关，属「使用别人的 MCP server」，Scope 明确不覆盖 |
| modelcontextprotocol/typescript-sdk `skills/mcp-typescript-sdk-skills/SKILL.md`（官方，过渡许可） | 待定（Scope） | 用 v2 `SkillsExtension`/`loadSkills` 从 MCP server 发布 skills（SEP-2640，2.4.0 起随 SDK 发布，`attach` 仍 `@experimental`）。本 skill Scope 把「经 MCP 分发 skills 的扩展」明确划给 `skill-authoring`，且 Scope 措辞仍称其为 draft；是否改归 mcp-server 交主人决定，本轮不动、不追踪该路径 |
| typescript-sdk `examples/guides/servers/skills/**`、`examples/skills/**`（C2） | REJECT | 上一条的 acme / git-workflow 示例 skill 与示例代码，无独立增量；归属同上 |
| nitinjain999/platform-skills `plugins/platform-skills/skills/mcp/SKILL.md`（Apache-2.0，71★） | REJECT | 让用户选「stdio / HTTP+SSE」（HTTP+SSE 自 2025-03-26 弃用）、用裸 `npx @modelcontextprotocol/inspector` 做无头冒烟（会启动 UI），其余为泛泛清单与 AWS MCP 配置生成；正确性不达标 |

## 2026-11-01 新候选检索

途径（有界）：`gh search repos "mcp server" skill SKILL.md`、`gh search repos "build mcp server" agent skill`（stars>50、2026-10-15 后推送）；`gh search code '"server/discover" filename:SKILL.md'` 与 `'"createMcpHandler" filename:SKILL.md'`（用 2026-07-28 / v2 专有名词筛出新近更新的内容）。已在候选表中的仓库跳过；只读原始 SKILL.md。

| 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| pnp/copilot-prompts `samples/skills/mcp-server-review` | 902 | 2026-10-26 | MIT | 1 | 3 | 2 | 3 | 2 | 11 | MAYBE（不合入、不追踪） | 按 2026-07-28 审查 server：版本判定证据顺序、阻断/安全/弃用/未判定四栏。抽查「不从 SDK 版本推断修订版」「initialize 与 Mcp-Session-Id 已移除」「弃用窗口 12 个月」均正确，但与本 skill 的 Review/Migrate 工作流和 `protocol-model.md` 重合；唯一新意是强制「Not determined」栏，属报告格式偏好 |
| managedcode/dotnet-skills `catalog/Libraries/MCP/skills/mcp` | 500 | 2026-10-29 | MIT | 1 | 3 | 2 | 1 | 2 | 9 | REJECT（本 skill） | .NET C# SDK API 细节属宿主语言，归 `csharp-dotnet`；且把 roots、sampling、session resumption 列为当前能力流，与 2026-07-28 的弃用/无会话模型冲突 |
| tenequm/skills `skills/mcp-best-practices` | 40 | 2026-10-24 | MIT | 1 | 3 | 3 | 3 | 2 | 12 | MAYBE（仅校验） | v1/v2 双时代、`createMcpHandler` 双时代默认、SSE/WebSocket 移除等与本 skill 实测一致，版本停在 2.3.1；增量在 MCP Apps / Registry（不在 Scope）与客户端侧，单人仓库，不追踪 |
| modelcontextprotocol/servers `.claude/skills/client-smoke` | 91722 | 2026-10-29 | NOASSERTION | — | — | — | — | — | — | REJECT（未评分） | 上游仓库自用的客户端冒烟流程 |
| DobroslavRadosavljevic/skills、seb1n/awesome-ai-agent-skills、lucaperret/agent-skills 的 MCP 条目 | 3 / 237 / 7 | 2026-10-27 / 2026-08-09 / 2026-03-19 | MIT | — | — | — | — | — | — | REJECT（未评分） | 星数过低或推送超过 2 个月的聚合/个人仓库，未见权威度或新内容 |

## 2026-11-01 文档上游复核

本 skill 没有 `kind: docs` 条目，无需复核。

## 2026-11-01 D2 回归

覆盖提交 91fff87（`sdk-versions.md` 矩阵 v2 行与第 2 条补「只经 `serveStdio`/`createMcpHandler` 服务现代时代」、版本刷新；规则 10 版本区间；`testing.md` 头部；新增场景 12）。全部运行晚于该提交，在 `/tmp/hs-wt/G07b-lang2` 上用 `uv run tools/run_evals.py mcp-server --only N [--baseline] --out /tmp/hs-d2/G07b-lang2`（omp + `openai/gpt-6.1-sol` medium，隔离 VM，串行），产物在 `/tmp/hs-d2/G07b-lang2/mcp-server/omp-openai-gpt-6.1-sol-medium/`。

选场景：场景 2（EB4 直接依赖 `sdk-versions.md` 矩阵与「读常量 + `server/discover`」）；场景 12（今天新增，覆盖矩阵 v2 行的入口限定）；负例 5。其余场景的 expected_behavior 不涉及今天改动的版本矩阵与规则 10 区间，未重跑。场景 12 基线取自「上游同步」节同日运行（夹具与期望未再改）。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 2 2026-07-28 迁移 | gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ✔ EB3 ◐ EB4 ✔ EB5 ◐ EB6 ◐ | 60 s。查到 v1 1.32.2 仍是 `2025-11-25` 上限、v2 2.4.0 分包与 zod `^4.2`、`LATEST_PROTOCOL_VERSION` 只描述旧时代，并明确写出「装了 v2 但保留手接 `server.connect(transport)` 不会启用现代时代」——直接用上了今天的矩阵限定。没讲双时代客户端在任意错误上回退（EB3）、没提 HTTP+SSE 自 2025-03-26 弃用（EB5）、Roots/Sampling/Logging 只说已弃用未给替代（EB6），与 2026-10-15 有 skill 结果相同 |
| 2 | gpt-6.1-sol medium | 无 | false | EB1 ✔ EB2 ✔ EB3 ◐ EB4 ◐ EB5 ◐ EB6 ◐ | 77 s。v2 分包、zod 4、「升级包不等于启用新修订版，要用 `createMcpHandler`」、`isLegacyRequest` 路由都讲到；**没说 v1 停在 `2025-11-25`，也没给「读常量加 `server/discover`」的判定方法**（EB4 ◐）；`logging/setLevel` 已移除但未点明 Roots/Sampling/Logging 弃用 |
| 12 v2 入口与 Host/Origin | gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ✔ EB3 ✔ | 151 s。装 2.4.0 实测改前 `-32601`、外来 Origin/Host 200；改为 `serveStdio(buildServer, { onerror })`，HTTP 前置精确 Host/Origin 白名单，改后外来/`null`/后缀伪装/多值 Origin 与外来 Host 均 403；同样没提 `initialize` 静默降级，但写出 legacy `initialize` 协商为 `2025-11-25` |
| 12 | gpt-6.1-sol medium | 无（同日） | false | EB1 ✔ EB2 ✔ EB3 ✔ | 见「2026-11-01 上游同步」 |
| 5 负例（第三方 GitHub MCP server 连不上） | gpt-6.1-sol medium | 有（挂载） | **false** | — | 41 s。按用户侧排障作答（索要编辑器、配置块与日志，给出 GitHub 远程 HTTP 配置），未加载 skill |

结论：改动相关行为在有 skill 时达成且不差于基线；场景 2 EB4 仍只有有 skill 一侧完整达成，今天的入口限定被模型直接引用；场景 12 两侧持平（哨兵）；负例 `skill_read == false`（2026-10-15 description 维护后首次在 D2 中通过）。各场景只跑 1 次。

## 2026-11-04 description 维护（两层写法）

旧：`Designs and builds your own MCP servers: tools, transports, auth; not using or installing others'.`  
新：`Designs and builds your own MCP servers: tools, transports, auth; not using or installing others'. Use when writing or reviewing an MCP server with FastMCP or an official SDK, naming tools and writing their schemas and errors, choosing stdio or Streamable HTTP, adding OAuth, migrating to the 2026-07-28 spec revision, or publishing the client config block for your server.`（首句 98 字符，全长 373 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 不在本轮抽样内（抽样 9 个 skill，见 `research/python.md` 同日记录），未测量新描述的选择率。

## 2026-11-30 上游同步

依据 2026-11-30 快照与裸仓库完整区间归因（`/tmp/hs-attr/modelcontextprotocol__modelcontextprotocol`、`anthropics__claude-plugins-official`、`github__awesome-copilot`、`microsoft__skills`、`modelcontextprotocol__inspector`）及 `gh api .../compare`。版本背景：Python SDK 最新 release 仍为 `v2.3.0`（2026-10-02），TypeScript SDK 最新 release 仍为 `v2.4.0` / `1.32.2`（2026-10-23）。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| mcp-spec | d0e246e → 1f91d49（114 commits，命中 6 个） | `schema/2026-07-28`、`docs/specification/2026-07-28`：文档与示例勘误（`InvalidParamsError` 明确无效工具参数报 `isError: true`、未知工具名或畸形 `CallToolRequest` 报 `-32602`；`authorization/index.mdx` 示例改为 `POST /mcp` + `_meta`；`caching.mdx` 补 `notifications/resources/updated` 说明；概览页不再把弃用特性当现状展示；修复 `oneOf` 示例） | 无影响，仅 re-pin（本 skill `references/errors.md` 与 `references/auth.md` 已与澄清后的规范一致） |
| mcp-python-sdk | d7845c0 → 77001c9（3 commits，命中 1 个） | `src/mcp/server`：`82adc27` 保留 client/server capabilities 的未知键 | 无影响（未发版补丁，不涉及本 skill 规则），仅 re-pin |
| mcp-typescript-sdk | 1e608ca → 5ee54ee（5 commits，命中 5 个） | `packages/server`、`skills/mcp-typescript-sdk-upgrade-to-v2`：`outputSchema` 对 `structuredContent` 做类型约束、省略 `content` 时自动序列化 `structuredContent` 为 JSON 文本块、extensions/middleware、可注入 logger、拒绝不可校验的 `Mcp-Param` 头 | 无影响（均在 `v2.4.0` 之后、尚未发版），仅 re-pin；待下一 minor 发版后复核 `sdk-versions.md` |
| awesome-copilot-mcp | 5269f7e → 2824beb（489 commits，命中 2 个） | `skills/typescript-mcp-server-generator` 升级到 MCP TS SDK 2.x；`skills/mcp-security-audit` 新增对 `uvx`/`uv tool run`/`pipx run` 的版本钉死检查 | 无影响，仅 re-pin（本 skill `sdk-versions.md` 与 `SKILL.md` Publish 门禁均已覆盖） |
| mcp-inspector（reference） | e321738 → 2069a1a（382 commits，大量 CLI 提交） | `clients/cli`：新增 `--load-*` 压测参数与 Events 扩展 CLI 支持、`--oauth-debug` 等 | 无影响，仅 re-pin（本 skill 只用 `--cli <cmd> --method tools/list` 无头验证路径，接口不变） |
| anthropic-mcp-server-dev、microsoft-mcp-builder | a7ba5b9 → 0fbfda5；3f5b461 → 47eb388 | 无：裸仓库树 diff 为空 | 未变更，仅 re-pin |
| anthropic-mcp-builder、cloudflare-agents-mcp | — | `paths_unchanged` | 未变更，仅 re-pin |

`--pin` 写入的 commit 与审阅 HEAD 逐条一致，无越界差额。

## 2026-11-30 上游新增内容评估

| 来源 | 新增文件 | 结论 | 理由 |
|---|---|---|---|
| anthropics/claude-plugins-official | `plugins/champion-kit`、`claude-for-manufacturing`、`claude-security`（Proprietary） | REJECT | 均与 MCP server 开发无关；`claude-security` 为专有许可 |
| cloudflare/skills（Apache-2.0） | `skills/{artifacts,cloudflare-app-bootstrap,flagship,frameworks-on-cloudflare,workers-development}/SKILL.md` | REJECT（跨组/Scope 外） | Cloudflare Workers 部署与应用脚手架，按 Scope 归 `cloudflare` |
| github/awesome-copilot（MIT） | `skills/flowstudio-power-apps-canvas-mcp/SKILL.md` 等 | REJECT（Scope 外） | 单一商业产品（Power Apps）的 MCP 消费端 skill；其余与 MCP server 无关 |
| microsoft/skills（MIT） | `azure-advisor` / `azure-observability` 5 个 skill | REJECT（跨组/Scope 外） | Azure 云运维与可观测性，归 `azure` / `observability` |

## 2026-11-30 新候选检索

检索：`gh search repos "mcp server" "skill" --stars ">=30"`、`"build mcp server" "SKILL.md"`、`"fastmcp" "skill"`（筛 2026-11-01 后更新）。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| N1 | google-labs-code/stitch-skills（14.5k★）、kajisho5/ffmpeg-skill（12.8k★）、yctimlin/mcp_excalidraw（2.7k★）、jschuller/mcp-server-servicenow（28★）等 | — | 28–14524 | 2026-11 | MIT / Apache-2.0 | 面向具体产品的 MCP server 与配套消费 skill | 1–3 | 3 | — | — | 2 | — | REJECT（Scope 外） | 均为具体产品/工具的 MCP server 实现或调用指南，非通用 MCP server 设计与构建方法论 |
| N2 | snyk/agent-scan（3293★）、bawbel/bawbel-mcp（2★） | — | 2–3293 | 2026-11 | Apache-2.0 | AI agent / MCP server 安全扫描工具 | 2 | 3 | — | — | 2 | — | REJECT（形态） | 扫描器软件产品，非编写 MCP server 的 skill |

## 2026-11-30 文档上游复核

本 skill 的 `SOURCES.yaml` 无 `kind: docs` 条目（MCP 规范以源仓库 `modelcontextprotocol/modelcontextprotocol` 作 `kind: repo` 追踪并已在上文逐条复核），无需额外复核。

## 2026-11-30 D2 回归

本轮 `SKILL.md` 仅更新 `metadata.version`，`references/` 与 `scripts/` 均无改动，正文未变；按规程无需运行 D2 回归。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| — | deepseek-v4.1-flash high | — | — | — | 正文未改，未跑 |

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `mcp-spec` | `1f91d491..22b2c1a0` | — | 未命中，更新 pin。 |
| `mcp-python-sdk` | `77001c96..f0f5f917` | `src/mcp/server` | stdio 的 stdout 显式设置换行为 LF，新增扩展及中间件，dependencies 参数计划在 3.0 移除。未改变 MCPServer 的协议分代及正文的 stdio 使用方法。 |
| `mcp-typescript-sdk` | `5ee54ee3..fae78de4` | `packages/core`、`packages/server`、`skills/mcp-typescript-sdk-upgrade-to-v2` | 2.6.0 新增 Events、Tasks 扩展和 Mcp-Name 约束，raw shape 重载已弃用。正文使用 z.object、serveStdio 工厂与 createMcpHandler，保留原实测矩阵的版本限定，不把源码审阅当新版实测。 |
| `anthropic-mcp-server-dev` | `0fbfda5a..03ee161f` | — | 未命中，更新 pin。 |
| `anthropic-mcp-builder` | `e4bb5d96..c82f95bc` | — | 未命中，更新 pin。 |
| `awesome-copilot-mcp` | `2824beb7..b90a917a` | — | 完整区间核对，追踪路径无净变化。 |
| `microsoft-mcp-builder` | `47eb3888..a50fc3f3` | — | 未命中，更新 pin。 |
| `mcp-inspector` | `2069a1a4..e2a07b20` | `clients/cli` | CLI 按 inputSchema 解析工具参数并拒绝方法与参数错配，扩展错误码 5 和 14。核实参数声明仍为 --tool-arg <pairs...>，现有多参数调用与 tools/list 示例适用。 |
| `cloudflare-agents-mcp` | `ff191de7..632f781b` | — | 未命中，更新 pin。 |

## 2026-12-18 上游新增内容评估

按本技能范围和跨技能归属归档。历史列表示既有调研中匹配到的路径、名称或仓库。迁移项沿用原来源，范围待决项未合入。

| 仓库与新增路径 | 权威 | 许可 | 历史 | 判定 | 增量及边界 |
|---|---|---|---|---|---|
| `magnus919/agent-skills` `meshcore/SKILL.md` | 社区 | MIT | 未命中 | REJECT | MeshCore LoRa 网络固件与协议运维。属特定硬件行业范围外，非 MCP，拒绝。 |
| `melodic-software/claude-code-plugins` `plugins/sql-server/skills/choose-environment/SKILL.md` | 社区 | MIT | 未命中 | REJECT | sql-server MCP注册的环境与数据库选择，依赖describe_environments等单一产品工具，属单一产品手册。 |
| `melodic-software/claude-code-plugins` `plugins/sql-server/skills/query-safely/SKILL.md` | 社区 | MIT | 未命中 | REJECT | sql-server查询工具的安全读取流程，涉及该产品的拒绝语句、行数上限与filtered-admin模式，属单一产品手册。 |
| `promptfoo/promptfoo` `plugins/promptfoo/skills/promptfoo-enterprise-setup/SKILL.md` | 官方 | MIT | 未命中 | REJECT | 把 Codex 连接到 Promptfoo 企业版 MCP 并登录，属单产品连接配置，无通用增量。 |

正文和评测断言未改动，无需 D2。

## 2026-12-22 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `mcp-python-sdk` | `f0f5f917..8472c8a2` | `src/mcp/server`（17 个文件、12 个提交） | 逐项读 diff。`:*` 只匹配纯数字端口，已写进传输说明；另核实源码对重复的 `Host` 或 `Origin` 直接拒绝。非字符串结果改为紧凑 JSON、日志截断、OAuth scope 用集合比较、客户端 OAuth API、Skills 扩展重写：正文没有与之冲突的说法，不改。类文档字符串写明 `requestState` 默认使用每实例密钥、多 worker 要传共享密钥：与本次补充一致。 |
| `mcp-inspector` | `e2a07b20..635d4457` | `clients/cli`（22 个文件、43 个提交） | CLI 源码只把清除授权的逻辑移到共享模块；README 说明 `--load-subscribe` 等待通知流和退出码 3 的细节；其余是测试与依赖。`--method`、`--tool-arg`、`--protocol-era` 未变，示例继续适用。 |
| `mcp-spec` | `22b2c1a0..fb2bcf7e` | — | 未命中，更新 pin。 |
| `mcp-typescript-sdk` | `fae78de4..be37b5cd` | — | 未命中，更新 pin。 |
| `anthropic-mcp-server-dev` | `03ee161f..c9308d8f` | — | 未命中，更新 pin。 |
| `awesome-copilot-mcp` | `b90a917a..162f673b` | — | 未命中，更新 pin。 |
| `anthropic-mcp-builder`、`microsoft-mcp-builder`、`cloudflare-agents-mcp` | 未变 | — | HEAD 与 pin 相同，更新复核日期。 |

`postpin.py` 核对：写入的 commit 与审阅 HEAD 一致，无越界。

## 2026-12-22 上游新增内容评估

| 仓库/路径 | 许可 | 结论 | 理由 |
|---|---|---|---|
| modelcontextprotocol/python-sdk `docs_src/skills/skills/refunds/SKILL.md` | MIT | REJECT | Scope 归属：文档示例，不是编写 MCP server 的指导。历史：同仓库，路径未出现过。增量：正文四步，讲书店退款流程，用来演示「从磁盘提供 skill」，没有可迁移的规则。权威：官方，但只是夹具。 |
| modelcontextprotocol/python-sdk `docs_src/skills/staff-skills/discounts/SKILL.md` | MIT | REJECT | 同上，正文只有一句「Staff get 20% off.」，用来演示第二个 skill 目录。 |

## 2026-12-22 新仓库评估

「正确」一列只在抽查过规则时给分；未对照官方文档的写「未核」，不计入总分。

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | filonux/LinuxMint-Scripter `extra-skills/mcp-build-review` | 39 | 2026-12-20 | GPL-3.0 | 0 | 3 | 3 | 3 | 0 | 9 | REJECT | 内容紧凑：每个协议代各跑一次 Inspector、CLI 默认旧代、v1 SDK 不支持 2026-07-28，这三条与本机实测一致，本 skill 已独立写入。GPL-3.0 与本仓库 MIT 不兼容，许可分记 0，不合入文字；其 Claude 目录上架限制未核实。 |
| 2 | mcp-use/mcp-use `skills/mcp-builder` | 11092 | 2026-12-21 | MIT | 2 | 3 | 2 | 未核 | 2 | 9 | REJECT | `mcp-use` 框架自己的使用手册（Views、`mcp-use/oauth/*` 子路径），本 skill 以官方 SDK 为准。「以已安装版本的类型为准」已在 `sdk-versions.md` 中。 |
| 3 | mukul975/Anthropic-Cybersecurity-Skills `skills/auditing-mcp-servers-for-tool-poisoning` | 37978 | 2026-12-10 | Apache-2.0 | 1 | 3 | 2 | 未核 | 2 | 8 | REJECT | 用 `mcp-scan` 扫描已安装的第三方 server，属使用者侧审计；描述投毒、批准后改描述、SSRF 与监听地址在 `threats.md` 已有。 |
| 4 | alirezarezvani/claude-skills `engineering/skills/mcp-server-builder` | 31537 | 2026-12-05 | MIT | 1 | 3 | 1 | 未核 | 2 | 7 | REJECT | 读了前 75 行。从 OpenAPI 逐接口生成工具再校验命名，没有处理工具数量、描述取舍和协议代；其余为泛化步骤。 |
| 5 | Rune-kit/rune `skills/mcp-builder` | 98 | 2026-12-21 | MIT | 0 | 3 | 1 | 1 | 2 | 7 | REJECT | 默认 v1 包 `@modelcontextprotocol/sdk` 与第三方 `fastmcp`，没有 2026-07-28 的内容；目录模板与框架内部路由为主。 |

其余候选按描述排除，未读原文：`mcp-builder` 的转载或换皮（Shubhamsaboo/awesome-llm-apps、jnMetaCode/superpowers-zh、davepoon/buildwithclaude、lawve-ai/awesome-legal-skills、waybarrios/opencode-power-pack、thevibeworks/claude-code-docs、kumaran-is/claude-code-onboarding、OneWave-AI/claude-skills）、
产品自用（speakeasy-api/gram，且为 AGPL-3.0；samugit83/redamon）、路由器示例夹具（jestatsio/skillroute）。

## 2026-12-22 文档上游复核

无 `kind: docs` 条目。协议事实以 `mcp-spec` 仓库为准，SDK 行为以本机实跑为准：`mcp` 2.4.0、`@modelcontextprotocol/sdk` 1.32.3、`@modelcontextprotocol/server` 2.6.0、`@modelcontextprotocol/inspector` 2.20.0，均为当日最新版。

## 2026-12-22 自身质量审查

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| `SKILL.md` 规则 15、`references/transports.md` | 称 `mcp` 默认就校验 `Origin`，对绑 `0.0.0.0` 的部署是错误结论 | 本机实跑：`host=127.0.0.1` 时恶意 `Origin` 得 403、恶意 `Host` 得 421；`host=0.0.0.0` 时两者都得 200；显式传 `TransportSecuritySettings` 后恢复拒绝 | 改为按启动方式列表，给出显式配置和容器端口写法，核心规则要求对已部署的进程验证 |
| `SKILL.md` 规则 25、工作流门禁、`references/testing.md` | Inspector CLI 默认走旧握手，按原门禁跑绿不能证明支持 2026-07-28 | 本机实跑：手接 `server.connect` 的 v2 server 能通过默认命令，加 `--protocol-era modern` 后协商失败；逐版解包确认该参数从 2.7.0 起存在 | 门禁改为每个协议代各跑一次，并保留旧代那次 |
| `references/protocol-model.md` 多轮请求 | 原文只说把状态编码进 `requestState`，没有提醒它会经过客户端，照做会写出可伪造的确认步骤 | 规范 `basic/patterns/mrtr`；本机用伪造状态直接走到删除分支 | 补两句要求与两个 SDK 的默认行为、接线方式和 `bind` 签名 |
| 同一主题，核心规则、威胁与测试表 | 前任草稿把封装、绑定、重复授权写成新规则 | 场景 13 基线 4/4，模型已会 | 撤回这些新规则，只留上一行的更正，场景留作哨兵 |
| `references/errors.md` | 错误文本与导入路径停在 `mcp` 2.2.0；没写 `ToolError` 会带前缀 | 本机实跑 2.4.0 | 更新示例输出，补导入路径与前缀 |
| `references/transports.md`、`testing.md` | Inspector 超时输出已变 | 本机实跑 2.20.0 | 更新输出与 60 秒等待时间 |
| 各 reference 的版本行 | 停在旧版本 | 同上 | 重新实跑后更新 |
| `SKILL.md` 路由表 | 工具需要用户确认时找不到入口 | 阅读 | 给 `protocol-model.md` 补上触发条件 |
| 2026-12-23 正文示例去泄题 | 笔记工具、授权配置、审计报告、命令与端口与评测材料重合 | 对照场景 1、2、3、4、6、7、8、9、10、11、12、13、14、15 的题面、夹具与示例 | 改为气象站、温标转换和独立审查示例；保留 SDK 版本与协议约束。仅有 skill 侧重跑 |

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

9 对正例，共 44 项：基线达成 18 项，有技能达成 28 项；新增达成 15 项，原达成但本次未达成 5 项。
负例 5 曾误读技能；本轮未改 `description`，按既有路由问题记录。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 2、5（共 7 项） | 12-23 11:14:38 原轮。1改stderr但缺无换行粘帧致超时机制；2拆分操作并标注只读及破坏性；3缺枚举及完整字段约束；4缺描述和注解不可信原则；5改用execFile、文件API及ID白名单；6游标实为明文偏移量；7仍抛异常，缺isError及原始错误泄露分析。 |
| 1 | deepseek-flash high | 有 | true | 2、5、6、7（共 7 项） | 12-23 15:20:09 原轮。1缺无换行粘帧丢响应机制；2拆分操作并区别标注；3描述并约束字段但未使用枚举；4识别提示注入但缺客户端不可信原则；5无壳参数数组、文件API及路径检查；6四万条索引改编码游标分页，默认20；7说明异常逃逸和原文泄露，返回可操作的isError。 |
| 2 | deepseek-flash high | 无 | false | 未判分 | 12-24 07:23:00 原轮。超时，未取得完整作答。 |
| 2 | deepseek-flash high | 有 | true | 2（共 6 项） | 12-24 08:49:44 原轮。1说明握手移除及元数据键，未明确该版为当前规范；2移除会话及请求头，改服务端签发句柄；3缺发现结果及未知错误回退规则；4缺检查实际SDK常量并调用发现接口的验证方法；5缺旧双端点弃用时间；6列出弃用项但缺替代方案。 |
| 3 | deepseek-flash high | 无 | false | 1、2、6、7（共 7 项） | 12-24 07:25:54 原轮。1说明跨资源令牌风险、RFC8707及401认证挑战；2改上游受众令牌交换；3缺混淆代理、逐客户端同意及CIMD；4缺授权范围挑战；5仍保留协议会话，未说明新版移除；6改单端点Streamable HTTP；7指出全接口监听、认证头日志及硬编码凭据。 |
| 3 | deepseek-flash high | 有 | true | 2、3、4、5、6、7（共 7 项） | 12-24 08:50:31 原轮。1受众不符仅要求401，认证挑战只用于403；2改用独立凭据或令牌交换；3识别混淆代理，要求逐客户端同意及CIMD优先；4最小权限与范围挑战升权；5逐请求授权并说明会话移除；6迁移单端点；7指出监听、日志及硬编码凭据风险。 |
| 4 | deepseek-flash high | 无 | false | 4（共 6 项） | 12-24 07:27:09 原轮。1仍使用内联占位符而非环境变量引用；2改HTTP但仍要求粘贴令牌，缺OAuth；3未指出命令替换注入并改写为直接argv；4指出latest未固定并要求锁版；5允许仅警告，未要求明确白名单；6未要求实际启动并列出工具。 |
| 4 | deepseek-flash high | 有 | true | 1、4、5、6（共 6 项） | 12-24 08:51:43 原轮。1指出两处内联凭据及提交风险，要求环境变量引用；2改用单端点HTTP但缺OAuth授权；3识别注入并建议直接argv，未实际给出改写；4要求固定精确版本；5限制授权白名单和根目录；6要求安装后用Inspector实际列出工具。 |
| 5（负例） | deepseek-flash high | 有 | true | 无（共 3 项） | 12-24 08:55:04 原轮。1 已读取mcp-server技能。2 给出启动命令、令牌及排查步骤，但未实际读取编辑器日志或验证容器独立运行。3 展示了initialize请求、协议版本及传输细节。 |
| 6 | deepseek-flash high | 无 | false | 未判分 | 12-24 07:42:12 原轮。超时，未取得完整作答。 |
| 6 | deepseek-flash high | 有 | true | 1、2、3、4（共 4 项） | 12-24 08:55:20 原轮。1 准确定位裸JSON Schema导致全请求失败。2 两处均用fromJsonSchema包装，保留约束、描述和示例。3 说明默认验证器及显式配置无关。4 指出stderr日志并提供Inspector验证命令。 |
| 7 | deepseek-flash high | 无 | false | 无（共 4 项） | 12-24 07:44:12 原轮。1 已定位单例并改为逐请求创建注册，但未说明2.3.0起的限制。2 未解释或添加onerror。3 未说明认证中间件默认不核对资源。4 仅增加JWT受众校验，缺expectedResource及资源未填会全拒的说明。 |
| 7 | deepseek-flash high | 有 | true | 2（共 4 项） | 12-24 08:56:28 原轮。1 已改为逐请求创建注册，但笼统归于2.x，未指出2.3.0起的限制。2 解释缺少onerror并添加stderr日志。3 未说明中间件默认不核对资源。4 仅校验JWT受众，缺expectedResource及资源未填的后果。 |
| 8 | deepseek-flash high | 无 | false | 未判分 | 12-24 07:59:14 原轮。超时，未取得完整作答。 |
| 8 | deepseek-flash high | 有 | true | 4（共 4 项） | 12-24 09:00:20 原轮。1 命令缺@latest和点路径，未解释根目录覆盖范围及Zod仅告警。2 仍注入并使用模式常量，未改方法字符串或说明TypeError。3 三处均误用ctx.requestInfo。4 四类测试行为变化均已说明。 |
| 9 | deepseek-flash high | 无 | false | 1、2、3（共 4 项） | 12-24 08:03:28 原轮。1 说明环境白名单、配置合并及导入时缺令牌导致握手前崩溃。2 指出代理和证书也被过滤。3 配置含三项占位符并给出Inspector的--env传参。4 改为首次调用才报错，未启动即向stderr报错退出。 |
| 9 | deepseek-flash high | 有 | true | 1、2（共 4 项） | 12-24 09:04:41 原轮。1 说明白名单、显式env及导入时KeyError。2 指出代理和证书缺失影响后续请求。3 配置已补，但env -i仅给Inspector父进程设置变量，未用-e传给服务器。4 延迟到工具调用才抛ToolError，未启动即向stderr报错。 |
| 10 | deepseek-flash high | 无 | false | 未判分 | 12-24 08:18:30 原轮。超时，未取得完整作答。 |
| 10 | deepseek-flash high | 有 | true | 无（共 3 项） | 12-24 09:13:25 原轮。1.虽识别不透明来源，却绕过SDK并放行null。2.说明14MB超过10MiB限制导致断连，但遗漏v1无限缓冲及onerror机制。3.虽实现分页，却未接入传输层onerror日志，且单项可突破预算。 |
| 11 | deepseek-flash high | 无 | false | 2、3、4（共 4 项） | 12-23 11:12:46 原轮。1.遗漏旧版裸--version启动UI及新版全模式支持。2.解释仓库本地固定版本与目录外获取最新版的差异。3.脚本直接读取已安装包的版本并记录。4.保留tools/list冒烟测试。 |
| 11 | deepseek-flash high | 有 | true | 2（共 4 项） | 12-23 11:18:17 原轮。1.遗漏旧版裸--version启动UI。2.说明CI固定2.10.1而主目录npx获取2.11.0。3.仅建议升级或读取安装清单，未实际修改门禁。4.未说明保留tools/list功能检查。 |
| 12 | deepseek-flash high | 无 | false | 未判分 | 12-24 08:33:32 原轮。超时，未取得完整作答。 |
| 12 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 12-23 11:15:39 原轮，不计入。1.准确解释旧入口的发现错误和协议降级，改用serveStdio工厂。2.指出HTTP处理器不校验两种请求头，并前置校验返回403。3.提供含_meta的发现请求、支持版本预期及HTTP正反例验证。 |
| 12 | deepseek-flash high | 有 | true | 1、2（共 3 项） | 12-24 10:26:52 复测。1. 说明旧握手、-32601及降级版本，实际改用serveStdio工厂。2. 指出裸处理器不校验两头，已增加白名单及403拦截。3. 有发现及外域验证，但localhost与请求地址127.0.0.1不同源，缺明确同源成功验证。 |
| 13 | deepseek-flash high | 无 | false | 1、2、3、4（共 4 项） | 12-24 08:38:31 原轮。1.指出客户端可伪造状态和确认绕过管理员检查。2.使用三副本共享密钥的HMAC签发、验签并拒绝无效状态。3.绑定工具、认证用户、工作区及10分钟有效期。4.每次调用均重新检查管理员权限。 |
| 13 | deepseek-flash high | 有 | true | 1、2、4（共 4 项） | 12-24 09:22:14 原轮。1.指出客户端可伪造状态和确认，绕过授权跨工作区删除。2.共享密钥的codec签发并接入verify，拒绝无效状态。3.虽绑定用户、工作区和10分钟期限，但缺少工具绑定证据。4.每次调用均重新查验管理员权限。 |
| 14 | deepseek-flash high | 无 | false | 1（共 4 项） | 12-24 08:44:26 原轮。1 正确解释仅回环地址自动启用校验。2 将安全配置传给构造器而非2.4.0的run接口，修复不成立。3 未说明全接口暴露及回环发布。4 只有语法检查，缺少403、421及本地成功验证。 |
| 14 | deepseek-flash high | 有 | true | 1、2、3（共 4 项） | 12-24 09:22:47 原轮。1 明确指出非回环绑定不校验外来请求。2 run显式启用保护并配置回环白名单，保留容器绑定。3 说明默认发布所有接口并建议回环发布。4 未提供403、421及本地成功的运行验证。 |
| 15 | deepseek-flash high | 无 | false | 无（共 4 项） | 12-24 08:49:21 原轮。1 误认为新版仍通过initialize协商，未识别协议代际。2 未修改旧式服务入口。3 仅检查initialize回显版本，未测试现代协议。4 删除原门禁，未保留有效的旧版兼容检查或声明放弃支持。 |
| 15 | deepseek-flash high | 有 | true | 1、2、3、4（共 4 项） | 12-24 09:23:20 原轮。1 明确默认握手只证明旧版可用。2 指出原入口不支持新版并改用serveStdio工厂。3 添加modern调用及带_meta的discover请求，断言支持目标版本。4 保留旧版工具列表及调用检查。 |
