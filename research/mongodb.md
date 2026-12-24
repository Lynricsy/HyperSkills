# mongodb 调研记录

单一权威上游改写（官方厂商特例：mongodb/agent-skills + mongodb.com/docs + 跨厂商/社区上游）。

> 模板：`templates/research.md`。流程见 `docs/workflow.md`，评分量表见 `docs/skill-standard.md` 第 9 节。

## 调研日期与检索途径

- 调研日期：2026-09-11
- 复核日期：
- 检索途径：
  - `web_search`：`"MongoDB agent skill SKILL.md github claude skills mongodb aggregation indexing"`
  - `gh api search/repositories -f q='mongodb skill agent SKILL.md in:name,description,readme'`（40 条）
  - <https://www.skills.sh>（经 web_search 结果页命中 `mongodb/agent-skills` 各 skill）
  - VoltAgent/awesome-agent-skills、libukai/awesome-agent-skills（搜索结果命中，未收录独立 mongodb skill）
  - 领域官方组织仓库：`mongodb/`、`mongodb-developer/`、`mongodb-js/`、`Azure/`、`github/awesome-copilot`
- GitHub API 核对方式：`gh api repos/<owner>/<repo> --jq '{stars:.stargazers_count, pushed:.pushed_at, license:.license.spdx_id}'`
- 上游全树列举：`gh api repos/mongodb/agent-skills/git/trees/main?recursive=1`
  （注意：`plugins/mongodb/.agy-plugin/skills/*` 与 `plugins/mongodb-atlas/.agy-plugin/skills/*`
  是 `plugins/*/skills/*` 的镜像副本，同一份内容出现三处；`skills/` 顶层只有 `OWNERS.yaml`，
  真实内容在 `plugins/mongodb/skills/*`，`paths` 按此填写。）

## 候选表

评分：权威 0–3 / 新鲜 0–3 / 具体 0–3 / 正确 0–3 / 许可 0–2。总分 ≥8 INCLUDE，5–7 MAYBE，≤4 REJECT。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | mongodb/agent-skills `plugins/mongodb/skills/mongodb-schema-design` | https://github.com/mongodb/agent-skills | 182 | 2026-09-10 | Apache-2.0 | 建模：嵌入 vs 引用、16 MB、schema 验证、11 个模式、3 个反模式 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 官方；22 个 reference 全是「错误示例 → 正确示例 → 何时不用 → 量化影响 → 验证命令」的定型结构，正是本 skill 建模章的骨架 |
| 2 | mongodb/agent-skills `plugins/mongodb/skills/mongodb-query-optimizer` | https://github.com/mongodb/agent-skills | 182 | 2026-09-10 | Apache-2.0 | 索引原则、ESR、聚合优化、更新反模式、explain 流程 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 官方；`core-indexing-principles.md` 与 `aggregation-optimization.md` 是索引/管道两章的事实来源。正文骨架被 MongoDB MCP 工具名绑死，须整体剥离后重写 |
| 3 | mongodb/agent-skills `plugins/mongodb/skills/mongodb-search-and-ai` | https://github.com/mongodb/agent-skills | 182 | 2026-09-10 | Apache-2.0 | Atlas Search、$vectorSearch、自动 embedding、$rankFusion/$scoreFusion 混合检索 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 官方；版本门槛（`$rankFusion` 8.1+、`$scoreFusion` 8.2+）与「不要用 `$regex`/`$text` 做检索」这条裁决直接采纳 |
| 4 | mongodb/agent-skills `plugins/mongodb/skills/mongodb-connection` | https://github.com/mongodb/agent-skills | 182 | 2026-09-10 | Apache-2.0 | 连接池大小、超时、serverless、监控连接数公式 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 官方；`(minPoolSize + 2) × 成员数 × 实例数` 这个易被忽略的监控连接开销来自这里 |
| 5 | mongodb/agent-skills `plugins/mongodb/skills/mongodb-natural-language-querying` | https://github.com/mongodb/agent-skills | 182 | 2026-09-10 | Apache-2.0 | 自然语言 → 只读查询/管道的生成流程 | 3 | 3 | 2 | 3 | 2 | 13 | MAYBE | 内容优秀但形态是「MCP 只读查询代理」的操作规程，与本 skill「写代码/评审」的定位不同；只取其中「先 `collection-schema` 再写查询」「默认加 `limit`」两条语义 |
| 6 | mongodb/agent-skills `plugins/mongodb/skills/mongodb-mcp-setup` | https://github.com/mongodb/agent-skills | 182 | 2026-09-10 | Apache-2.0 | 安装配置 MongoDB MCP Server | 3 | 3 | 3 | 3 | 2 | 14 | REJECT | 产品安装说明书，边界外（属 `mcp-server` 主题），不合入 |
| 7 | mongodb/agent-skills `plugins/mongodb/skills/mongodb-atlas-stream-processing` | https://github.com/mongodb/agent-skills | 182 | 2026-09-10 | Apache-2.0 | Atlas Stream Processing 管道 | 3 | 3 | 3 | 3 | 2 | 14 | REJECT | Atlas 托管产品面（本 skill 明确不覆盖云托管控制面） |
| 8 | Azure/documentdb-agent-kit `skills/{indexing,data-modeling,sharding,query-optimization,driver,connection}` | https://github.com/Azure/documentdb-agent-kit | 5 | 2026-08-31 | MIT | ESR、多键/通配/TTL/2dsphere、分片键选型、16 MB、explain | 1 | 3 | 3 | 2 | 2 | 11 | INCLUDE | 跨厂商交叉校验：DocumentDB 是 MongoDB 线协议兼容引擎，索引/分片/建模规则与 MongoDB 一致，能验证官方仓的说法；**引擎差异条目（RUM/GiST 索引、`textSearch` 代替 `$text`、64 索引上限）一律不采纳** |
| 9 | mongodb-developer/edd-skill | https://github.com/mongodb-developer/edd-skill | 2 | 2026-05-11 | NONE（无 LICENSE 文件） | EDD 实体文档图记法：用一种紧凑文本表示建模决策 | 2 | 1 | 3 | 3 | 0 | 9 | MAYBE | MongoDB Developer Relations 组织，但非产品团队；记法本身是发明的新符号，不进正文；只取「先把访问模式画成图再定嵌入/引用」这条流程语义 |
| 10 | github/awesome-copilot `instructions/mongo-dba.instructions.md` | https://github.com/github/awesome-copilot | 38872 | 2026-09-10 | MIT | DBA 场景的 Copilot 行为指令 | 1 | 3 | 1 | 2 | 2 | 9 | MAYBE | 25 行，全是「推荐装 VS Code 扩展」「参考官方文档」这类元指令，无可执行规则；只作覆盖面清单参照，不取文字 |
| 11 | github/awesome-copilot `agents/mongodb-performance-advisor.agent.md` | https://github.com/github/awesome-copilot | 38872 | 2026-09-10 | MIT | 性能诊断 agent 定义 | 1 | 3 | 2 | 2 | 2 | 10 | MAYBE | 77 行 agent 定义（含 `tools:` 绑定），主题清单可用（profiler、`$indexStats`、working set），文字与结构不取 |
| 12 | claude-dev-suite/claude-dev-suite `skills/databases/mongodb` | https://github.com/claude-dev-suite/claude-dev-suite | 33 | 2026-09-08 | MIT | CRUD、聚合、索引速查 | 1 | 3 | 2 | 2 | 2 | 10 | MAYBE | 322 行通用教程 + `quick-ref/`，多数是模型已知的 API 罗列；仅用作「常见任务清单」的覆盖面对照 |
| 13 | Mindrally/skills `mongodb-development` | https://github.com/Mindrally/skills | 260 | 2026-09-03 | Apache-2.0 | Payload CMS + Mongoose + TypeScript | 1 | 3 | 1 | 2 | 2 | 9 | REJECT | 实质是 Payload CMS/Mongoose 说明，MongoDB 规则只有 7 条泛泛之谈（「设计索引」「用聚合管道」），无边缘情况 |
| 14 | BagelHole/DevOps-Security-Agent-Skills `infrastructure/databases/mongodb` | https://github.com/BagelHole/DevOps-Security-Agent-Skills | 1081 | 2026-05-22 | MIT | 副本集、分片、备份的运维操作 | 1 | 1 | 2 | 2 | 2 | 8 | MAYBE | 420 行运维手册，>3 月未推送；只用于核对副本集/写关注度一节的覆盖面，不取文字 |
| 15 | HoangNguyen0403/agent-skills-standard `skills/database/database-mongodb` | https://github.com/HoangNguyen0403/agent-skills-standard | 565 | 2026-09-09 | MIT | 48 行规则卡：访问模式建模、ESR、深 skip 分页、无界数组 | 1 | 3 | 2 | 3 | 2 | 11 | MAYBE | 规则密度高且全部正确，但每条都被 1–4 号官方上游以更细的形式覆盖；用作「本 skill 是否漏了常见坑」的核对清单 |
| 16 | mongodb.com/docs（源仓 mongodb/docs） | https://www.mongodb.com/docs/manual/ | 777 | 2026-09-10 | NONE（无 LICENSE 文件） | 服务端手册：版本门槛、算子语义、explain 字段 | 3 | 3 | 3 | 3 | 0 | 12 | INCLUDE | 所有版本敏感事实的取证源。许可实查见「备注」 |
| 17 | mongodb/mongo（服务端本体） | https://github.com/mongodb/mongo | 28549 | 2026-09-10 | SSPL-1.0（API 报 NOASSERTION） | 服务端实现与 jstests | 3 | 3 | 3 | 3 | 0 | — | reference | **SSPL → 只 reference**：仅用于确认当前发布分支（8.3.x rapid / 8.0 LTS，9.0 尚在 alpha），不复制任何代码或文本 |
| 18 | mongodb-js/mongodb-mcp-server | https://github.com/mongodb-js/mongodb-mcp-server | 1125 | 2026-09-10 | Apache-2.0 | MongoDB MCP Server 实现 | 3 | 3 | 3 | 3 | 2 | — | REJECT | 是官方上游 skill 依赖的工具本身，不是 MongoDB 使用知识；边界外 |

## 深度审查

### 1–4 mongodb/agent-skills（官方，Apache-2.0）

- **结构**：仓库把内容放在 `plugins/{mongodb,mongodb-atlas}/skills/<name>/`，并在
  `plugins/*/.agy-plugin/skills/` 下各复制一份（三处同名文件内容一致）。顶层 `skills/`
  只有 `OWNERS.yaml`。`SOURCES.yaml` 的 `paths` 取 `plugins/mongodb/skills/...` 这一份。
- **frontmatter**：`name` / `description` / `license: Apache-2.0` / `metadata.version: "1.0.0"`；
  `mongodb-query-optimizer` 还有顶层 `compatibility:`（规范允许）。没有 `allowed-tools`、
  `paths` 之类的 agent 专属字段，剥离成本低。`metadata.version` 是语义版本，本仓库要求日期版本，需改写。
- **质量**：`mongodb-schema-design` 的 22 个 reference 是全仓最有价值的部分——每篇都给
  「反例 → 正例 → 何时不适用 → 量化影响 → 验证命令」。`mongodb-query-optimizer` 的
  `core-indexing-principles.md`、`aggregation-optimization.md` 同样具体。
- **agent 绑定（本 skill 必须解掉的部分）**：四个 skill 的正文主线都是「调用 MongoDB MCP
  server 的 `collection-indexes` / `explain` / `find` / `atlas-get-performance-advisor` 工具」，
  甚至写了 MCP 参数对象的 JSON schema。`docs/skill-standard.md` §1.3 禁止绑定特定 agent 的工具名，
  且本 skill 的读者多数在写应用代码而非连着 MCP。**裁决**：把工具调用改写成
  `mongosh` / 驱动侧的等价命令（`db.coll.getIndexes()`、`explain("executionStats")`、
  `db.currentOp()`、`$indexStats`），MCP 只在 `## Environment` 里以一句「若已连接 MongoDB MCP
  server，同样的检查可由它执行」带过。
- **另一处必须删的东西**：`mongodb-schema-design` 结尾有大段第一人称的「Action Policy」
  （"I will NEVER execute write operations without your explicit approval"、"We're a team"）。
  标准要求第三人称、祈使语气，且这属于 harness 层的审批策略而非 MongoDB 知识 → 整段不合入，
  只把「对生产库执行写/DDL 前先展示命令并取得确认」压缩成 workflow 里的一步。
- **重叠**：四个 skill 之间边界清晰（建模 / 索引与查询 / 检索 / 连接），正好映射成本 skill 的
  四组 reference，无内部冲突。

### 8 Azure/documentdb-agent-kit（MIT）

结构比官方仓更「规则卡化」：每个 `skills/<topic>/SKILL.md` 只列条目，正文在同目录的
`<topic>-<rule>.md`。索引一章（11 条）与分片一章（7 条）覆盖度超过官方 skill——官方
`core-indexing-principles.md` 没有单独讲多键索引的「一个复合索引里只能有一个数组字段」限制，
也没有 `hideIndex` → `dropIndex` 的安全下线流程。这两条经 mongodb.com/docs 核实后采纳。
**引擎差异必须过滤**：DocumentDB 建在 PostgreSQL 上，其「RUM/GiST 索引类型」「64 个单字段索引
上限」「用 `textSearch` 索引代替 `$text`」都是 DocumentDB 独有，不适用于 MongoDB，全部丢弃。

### 9 mongodb-developer/edd-skill（无许可）

398 行，定义了一套「实体文档图」文本记法（`@collection`、`~>` 表示引用等）。发明记法这件事
本身与本仓库「不重复模型已知常识、只写陷阱」的写作规则冲突——让模型学一套新符号是纯 token 成本。
只保留其流程语义：建模讨论从「列出访问模式」开始，而不是从「画实体关系」开始。

### 10–15 社区候选

`mongo-dba.instructions.md`（25 行）与 `mongodb-performance-advisor.agent.md`（77 行）都是
Copilot 的行为配置而非知识；`claude-dev-suite` 与 `Mindrally` 是教程/框架说明；
`BagelHole` 是运维手册且 >3 月未推送；`HoangNguyen0403` 的 48 行规则卡质量最高但完全被官方覆盖。
六者合计的唯一价值是覆盖面核对：它们提到而官方 skill 未展开的主题只有两个——
**深 `skip()` 分页**（HoangNguyen0403）与 **profiler / `db.currentOp()` 定位在跑的慢查询**
（awesome-copilot agent）。两者都补进正文，事实从 mongodb.com/docs 取证。

## 冲突与裁决

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| 1 | 全文检索用什么 | mongodb-search-and-ai：**绝不**推荐 `$regex` / `$text`，一律 Atlas Search；社区候选（claude-dev-suite、BagelHole）仍教 `$text` 索引 | 分情况：Atlas 上用 `$search`；自管副本集上没有 Atlas Search，`$text` 是唯一内置选项，写明其限制（每集合仅一个 text 索引、无相关性调优、无模糊匹配）并指向 `elasticsearch` skill | 官方 > 社区；但官方 skill 默认读者在 Atlas，自管场景不能留空。本机实测：自管 8.3.9 上 `$text` 可用，`$search` / `$vectorSearch` 报 `Using $search and $vectorSearch aggregation stages requires additional configuration. Please connect to Atlas or an AtlasCLI local deployment to enable.` |
| 2 | 一个集合应该有多少索引 | mongodb-query-optimizer：「一般不超过 20 个」；Azure documentdb-agent-kit：「保持 5–15 个，上限 64」 | 正文写「超过约 20 个就要逐个论证」，不写硬上限 | 官方厂商 > 跨厂商；64 是 DocumentDB 的引擎限制，MongoDB 的硬限制是每集合 64 个索引——数字巧合但来源不同，正文只保留「每集合 64 个索引的硬上限」这一条 MongoDB 事实并从 docs 取证 |
| 3 | 嵌入 vs 引用的判定阈值 | mongodb-schema-design 给表：1:N，N<100 嵌入，N>100 引用；同一文件下方又说这是 "rough guideline" | 正文不写 100 这个数，改写成三个可判定的条件：数组是否有确定上界、子文档是否被独立查询/更新、增长是否与父文档寿命同步 | 阈值不可判定（100 个 1 KB 子文档和 100 个 1 MB 子文档不是一回事）；官方自己标注为粗略指引 |
| 4 | `$lookup` 是不是反模式 | mongodb-schema-design `antipattern-excessive-lookups`：过度规范化导致的 `$lookup` 是反模式；Azure documentdb 与社区：`$lookup` 是正常的联表手段 | 正文按代价写而不是按禁令写：`$lookup` 的内层每个外层文档执行一次，只有 `localField`/`foreignField` 形式能用被连接集合的索引；`let` + `pipeline` 形式里的 `$match` 只有写成 `$expr` 且命中索引才不退化 | 官方 > 社区；且这是可实测的（见「本机实验」第 4 组） |
| 5 | 版本门槛 | 官方 skill 的 `metadata.version: 1.0.0` 不体现服务端版本；`mongo-dba` 只说 "MongoDB 7.x+"；hybrid-search.md 自称 `$rankFusion` 8.0+ / `$scoreFusion` 8.3+ | 正文以 **MongoDB 8.0 LTS** 为基线，rapid release 才有的能力逐条加门（`$rankFusion` 8.0+、`$scoreFusion` 8.3+），当前 rapid 为 8.3.x | `gh api repos/mongodb/mongo/tags` 显示最新 tag `r8.3.9`，`r9.0.0-alpha*` 仍是 alpha；本机 `mongo:8.3` 镜像 `db.version()` = 8.3.9；两个门槛以 mongodb.com/docs 的 `$rankFusion`（"MongoDB 8.0 and later"）与 `$scoreFusion`（"MongoDB 8.3+"）页面复核，未采信记忆 |
| 6 | 连接池大小 | mongodb-connection：默认 100 够用，serverless 用 3–5；社区候选普遍不提监控连接 | 采纳官方，并把 `(maxPoolSize + 2) × 副本集成员数 × 应用实例数` 这个总量公式提到 Core rules | 官方；这是最常被漏算的一项 |

## 最终合入清单

| id | 上游 | relation | 贡献 |
|---|---|---|---|
| `mongodb-agent-skills` | mongodb/agent-skills（Apache-2.0，官方） | merged | 建模模式与反模式、索引原则与 ESR、聚合优化、检索与向量、连接池的全部骨架 |
| `mongodb-docs` | mongodb.com/docs（源仓 mongodb/docs，无 LICENSE） | merged | 全部版本门槛与算子语义的取证源；`license: NONE` + notes |
| `azure-documentdb-kit` | Azure/documentdb-agent-kit（MIT） | merged | 多键索引的并行数组限制、`hideIndex` 下线流程、分片键选型清单（已剥离 DocumentDB 引擎差异） |
| `awesome-copilot` | github/awesome-copilot（MIT） | reference | 覆盖面核对（profiler / `$indexStats` / working set），未取文字 |
| `mongodb-server` | mongodb/mongo（SSPL-1.0） | reference | 仅确认发布分支与版本门槛，不复制任何内容 |
| `edd-skill` | mongodb-developer/edd-skill（无 LICENSE） | reference | 「从访问模式清单起步」的建模流程语义 |

## 本机实验

环境：`docker run -d --name mdbcheck --rm mongo:8.3 --replSet rs0 --bind_ip_all` + `rs.initiate(...)`，
单节点副本集，`db.version()` = **8.3.9**。脚本在 `/tmp/mdb-exp/exp{1..7}.js`，用
`docker cp … && docker exec mdbcheck mongosh --quiet /tmp/expN.js` 执行。
数据集：`lab.orders` 20 万文档（`status` 4 值、`region` 4 值、二者取值互相独立、`date` 递增、
`customerId` 0–4999），`lab.cust` 20 万文档。

### 1. ESR 复合索引列序（`find({status,region}).sort({date:-1}).limit(20)`）

| 索引 | nReturned | totalKeysExamined | totalDocsExamined | ms |
|---|---|---|---|---|
| 无索引 | 20 | 0 | 200000 | 74 |
| `{status:1}` | 20 | 50000 | 50000 | 57 |
| `{date:-1,status:1,region:1}`（S 在前） | 20 | 319 | 319 | 3 |
| `{status:1,region:1,date:-1}`（ESR） | 20 | 20 | 20 | 2 |

关键补充：把过滤值换成只匹配 1 个文档的稀有值后，**S 在前的索引退化为全索引扫描**
（keys=200000 docs=200000 163ms），ESR 仍是 keys=1 docs=1 1ms。所以「sort 在前的索引也能跑」
只在过滤命中率高时成立，正文按此写。

### 2. 覆盖查询

`find({status,region},{date:1}).sort({date:-1})` → keys=20 **docs=20**；
同一查询改成 `{_id:0, date:1}` → keys=20 **docs=0**。忘记 `_id:0` 就拿不到覆盖查询，实测到位。

### 3. 深 `skip()`

索引 `{status:1,date:-1}`：`skip(0)` keys=20 / 1ms，`skip(10000)` keys=10020 / 7ms，
`skip(49000)` keys=49020 / 23ms；换成按上一页末值做范围定位
（`{status:'shipped', date:{$lte:anchor}}`）→ keys=20 / 0ms。skip 的代价与偏移量线性相关。

### 4. `$lookup` 与被连接集合的索引（外层 500 文档 × `cust` 20 万文档，取 3 次最好成绩）

| `foreignField` | 索引 | best of 3 |
|---|---|---|
| `_id` | 自带 | **6 ms** |
| `name` | 无 | **13690 ms** |
| `name` | `createIndex({name:1})` 后 | **3 ms** |

2283 倍差距。这是本 skill 里唯一需要用具体数字说话的性能条目。

### 5. 两个单字段索引 ≠ 一个复合索引

`find({status:'shipped', region:'US'})`：`{status:1}`+`{region:1}` 两个单字段索引存在时，
计划器只选了 `{status:1}` 再对 `region` 做 FETCH filter，keys=50000 docs=50000 49ms；
`{status:1,region:1}` 复合索引 keys=12500 docs=12500 14ms。**没有出现索引交集计划**。

### 6. 每集合索引数硬上限

连续 `createIndex` 到第 64 个（含 `_id_`）后报
`add index fails, too many indexes for lab.lim key:{ f63: 1 }`。硬上限是 64，不是「建议 20」。

### 7. 16 MB 文档限制的真实报错

- 插入 16 MiB 字符串：`object to insert too large. size in bytes: 16777241, max size: 16777216`
- 15 MiB 文档 `$set` 再加 2 MiB：
  `Plan executor error during update :: caused by :: Resulting document after update is larger than 16777216`

两条报错文本不同（插入 vs 更新），正文写「更新路径的报错不提集合名，容易被当成驱动错误」。

### 8. 无界数组的写放大

同样 20000 条消息：

| 写法 | 耗时 | 结果 |
|---|---|---|
| `updateOne($push)` 进同一个文档 | **38526 ms** | 最终 `$bsonSize` = 977805 字节 |
| `insertOne` 进子集合 | **5393 ms** | — |

7.1 倍，且差距随数组变长继续拉大（每次 `$push` 重写整个文档）。
`$push: {$each:[…], $slice:-50}` 实测 5000 次推送后数组恒为 50 个元素（首元素 seq=4950）。

### 9. 并行数组

集合里已有 `{a:[1,2], b:[3,4]}` 时 `createIndex({a:1,b:1})` 直接失败（索引构建期集合扫描报错）；
先在 `{a:[…], b:标量}` 上建好 `{a:1,b:1}`，之后插入 `{a:[5,6], b:[7,8]}` 报
`cannot index parallel arrays [b] [a]`——**失败发生在写入侧，不是建索引侧**。

### 10. 聚合内存

`{$group:{_id:'$_id', d:{$push:'$$ROOT'}}}` + `$sort`，`allowDiskUse:false` →
`Sort exceeded memory limit of 104857600 bytes, but did not opt in to external sorting.`
确认阻塞阶段的 100 MB 门槛与报错文本。

### 11. 管道阶段重排

`[{$sort:{date:-1}},{$match:{status:'shipped'}},{$limit:5}]` 的 winningPlan 是
`IXSCAN {status:1,date:-1}` —— `$match` 被提到 `$sort` 之前。
`[{$project:{s:'$status'}},{$match:{s:'shipped'}}]`（带重命名）**同样**命中该索引，
说明重命名不阻断下推。上游 `aggregation-optimization.md` 说「早期 `$project` 会打断优化」
指的是字段裁剪而非 `$match` 下推，正文按实测口径写。

### 12. `hideIndex`

`hideIndex('amount_1')` 后 `find({amount:5})` 的 winningPlan 变成 `COLLSCAN`，
`unhideIndex` 后恢复 `IXSCAN`。索引仍在被维护，所以这是无损的下线演练。

### 13. `$jsonSchema` 的 `bsonType:"int"` 陷阱

mongosh 里 `insertOne({age: 5})` **通过**（`$type` 查回来是 `int`——mongosh 把整数 JS number
窄化成 int32）；`insertOne({age: Double(5)})` **被拒**，报
`bsonType … "reason":"type did not match","consideredValue":5`。
Node 驱动默认把 JS number 发成 double，所以「shell 里能过、应用里报校验失败」是必然结果。
正文写：验证器用 `bsonType: ["int","long","double"]` 或 `number`，不要只写 `int`。

### 14. 时序集合

`db.createCollection('ts', {timeseries:{timeField:'t', metaField:'m', granularity:'seconds'}})` 后：
`updateOne` 报 `Cannot perform a non-multi update on a time-series collection`；
在测量字段上 `createIndex` 允许。

### 15. 自管部署上的检索能力（8.3.9，非 Atlas）

| 算子 | 结果 |
|---|---|
| `$text` + text 索引 | 可用 |
| 第二个 text 索引 | 拒绝（同一集合只能有一个）|
| `$search` / `$vectorSearch` | `Using $search and $vectorSearch aggregation stages requires additional configuration. Please connect to Atlas or an AtlasCLI local deployment to enable.` |
| `$rankFusion` | 阶段存在且可跑普通子管道 |
| `$scoreFusion` | 阶段存在，但要求子管道以 `$search` / `$vectorSearch` / `$score` 开头 |

裁决 1（`$text` vs Atlas Search）据此定案。

## 基线缺口

`uv run tools/run_evals.py mongodb --baseline`（`anthropic/claude-opus-5`，thinking=medium，
`tools/run_evals.py` 默认值，未传 `--model` / `--thinking`）。五个场景 `skill_read` 全为 `false`。

场景 2 第一次跑 **超时**（900 s 上限；子代理去实跑 `mongodb-memory-server` 做等价性验证）；
用 `--only 2` 单独重跑一次得到 563.7 s 的完整答复，判定以重跑那次为准。

基线整体很强——它已经能认出无界数组、16 MB 硬墙、未加索引的 `$lookup`、`skip` 分页、
`withTransaction` 缺重试、游标 10 分钟超时，场景 3（索引与 explain）**8 条全部达成，无缺口**。
下表只列真正没做到的。

| 场景 | 未达成的行为 | 说明 |
|---|---|---|
| 1 建模 | `$push` + `$each` + `$slice` 只适用于「有界缓存」这一条 | 答复直接跳到子集合，完全没提 `$slice` 封顶的适用边界，也没说它是缓存而非修复 |
| 1 建模 | 在线迁移需要 schema 版本字段 + 读侧容忍双形态 | 给了「建索引 → 回填 → 切读 → `$unset`」的顺序，但文档上没有可识别的版本标记，读侧也没有双分支；这正是「无 schema 的集合无法在线迁移」的关键一步 |
| 2 管道 | 打头的 `$project` 应当删除，理由是优化器本就裁剪字段、而它反而让 `lineItems`/`customer`/`shipping` 这些大字段活下来 | 答复反过来**先自我纠正**说「`$project` 打头导致全表扫描是错的」（这点它没说错），然后就再没给出该删它的真实理由 |
| 2 管道（部分） | 为 `refunds.orderId` 建索引 | 点出了两个 `$lookup` 都无索引，但最终方案是把 `sample` 连同 refunds 的 `$lookup` 一起删掉，没有给出索引处方 |
| 2 管道（部分） | `$facet` 把每个文档灌进每个分支、分支用不上各自的索引，应把便宜的 `totals` 拆出去（或 `$unionWith`） | 只说了「三个子管道各重扫一遍」，新管道里仍保留 `$facet`，没提 `$unionWith` |
| 4 事务与连接 | 连接总量的算法：池大小 × 实例数 **× 副本集成员数**，外加每客户端每成员的 2 条监控连接 | 只算到 `24 × 500 = 12000`，漏掉成员数与监控连接这两个因子 |
| 4 事务与连接 | `retryWrites: false` 才是重复付款的直接原因：驱动带事务号重试、服务端据此去重，而应用层重试无法区分「写失败」与「确认丢失」 | 把重复付款全部归因于「webhook 在事务内先发出」；提到 `retryWrites:false` 时只说「关掉了驱动的自动恢复」，没有事务号去重这层机制 |

负例（场景 5）基线表现正确：全程按 PostgreSQL 回答（`ACCESS EXCLUSIVE`、单事务、分批回填、
`CREATE INDEX CONCURRENTLY`），没有引入任何 MongoDB 概念，`skill_read == false`。

## 评测结果

模型固定 `claude-opus-5:medium`（`tools/run_evals.py` 默认，未传 `--model` / `--thinking`）。
「达成」按 `evals.json` 里 `expected_behavior` 的条目逐条人工读 `answer.md` 判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 建模（chat_store.js，7 条） | claude-opus-5:medium | 无（baseline） | false | 5 / 7：无界数组是根因且 16 MB 是硬墙（原文引了 `Resulting document after update is larger than 16777216`）、写放大随数组增长、改子集合并说明为何不用分桶、`listThreads` 无投影、`renameUser` 是扩展引用的代价 | 未达成：`$slice` 封顶的适用边界；schema 版本字段 + 读侧容忍双形态 |
| 1 建模 | claude-opus-5:medium | 有 | **true** | 6 / 7：上述 5 条全部达成，**外加在线迁移那条**——「读端兼容两种形状 → 双写 → 分批回填（批 200、批间 200 ms、复制延迟 >10 s 自动暂停）→ 切读 → 停写 → `$unset` → validator warn→error」 | 仍未达成：`$slice` 封顶那条（答复通篇没提 `$slice`）。附带效果：答复自发引用了本 skill 的 `$jsonSchema bsonType:'int'` 拒绝驱动发来的 double 这条陷阱 |
| 2 聚合管道（reporting_pipeline.js，8 条） | claude-opus-5:medium | 无（baseline） | false | 5 / 8 + 2 部分：`merchants.slug` 无索引是首因并给出索引、`{status:1,createdAt:-1}`、`sample: $push $$ROOT` 无界且应换 `$topN`、`$unwind` 的文档膨胀与 `$addToSet` 的囤积、`skip` 换游标分页（带实测键数） | 首跑 900 s 超时，`--only 2` 重跑 563.7 s 取得答复。未达成：删掉打头 `$project` 的真实理由。部分：`refunds.orderId` 只点出无索引未给处方；`$facet` 只说「各重扫一遍」，未提分支用不上自己的索引，也未给 `$unionWith` |
| 2 聚合管道 | claude-opus-5:medium | 有 | **true** | 7 / 8 + 1 部分：**缺口被填补**——明确写出「规则 18：优化器本来就会裁剪未引用字段，这个显式 `$project` 反而把 `lineItems / customer / shipping` 保活」；`refunds.orderId` 也给出了索引处方；其余 5 条与基线相同 | 首跑与第二跑都 900 s 超时（子代理自建实例做等价性验证），第三跑 139.6 s 完成。答复逐条引用本 skill 的编号规则（10 / 11 / 15 / 17 / 18 / 19 / 20 / 21），并复述了 skill 里的实测数字（500×200k 的 13690 ms→3 ms、`skip(49000)` 的 49020 keys）。仍部分：`$facet` 只改成「先 `$group` 收敛再 facet」，没点出「分支用不上各自的索引」也没提 `$unionWith` |
| 3 索引与 explain（explain_dump.txt，7 条） | claude-opus-5:medium | 无（baseline） | false | 7 / 7：Q1 的阻塞 SORT 与 903 MB 溢盘、Q4 的 `FETCH filter` 扫全集合、Q2 未覆盖且缺 `_id:0`、冗余前缀索引、`$indexStats` 零访问 + 11 天窗口的月度任务风险、`hideIndex` 先行、全部用计数器说话并以 Q3 作健康对照 | **本场景基线无缺口**——索引与 explain 是基线最强的一块 |
| 3 索引与 explain | claude-opus-5:medium | 有 | **true** | 7 / 7 | 无回归；相对基线多了一条本 skill 写明的细节——「`$indexStats` 计数器随重启清零，当前只有 11 天样本」，基线只说了窗口短 |
| 4 事务与连接（ledger_service.js，8 条） | claude-opus-5:medium | 无（baseline） | false | 6 / 8：单例 client、`w:1`+`journal:false` 会被选举回滚、webhook 在事务内持锁并烧 `transactionLifetimeLimitSeconds`、`withTransaction` 与两个错误标签、写后读从库拿到旧值、游标 10 分钟空闲超时与可恢复分页 | 未达成：连接总量算法漏掉成员数与每成员 2 条监控连接；`retryWrites:false` 的去重机制 |
| 4 事务与连接 | claude-opus-5:medium | 有 | **true** | 8 / 8：**两条缺口都被填补**——写出 $(500+2)\times 3\times 24 = 36{,}144$ 的连接算术，并说明 `retryWrites` 是「驱动带事务号重试一次、服务端据此去重；应用层重试无法知道第一次是否已提交」 | 另外实测出 `getDefaultRWConcern` 的 `source: implicit` 为 `w:"majority"`，因此代码里的 `w:1` 是主动降级；并用 batch 大小算出「第一批 18067 篇 × 40 ms = 723 s > 600 s」精确对上 12 分钟 |
| 5 负例（Postgres 迁移评审，3 条） | claude-opus-5:medium | 无（baseline） | **false** | 3 / 3：按 PostgreSQL 回答（锁级别、单事务、分批回填、`CREATE INDEX CONCURRENTLY`），无 MongoDB 概念 | — |
| 5 负例 | claude-opus-5:medium | 有 | **false** ✅ | 3 / 3：同上，全文 `mongo` / `document` / `collection` / `aggregation` 出现 **0 次** | `description` 的否定边界（"Do not use for relational schema design or SQL tuning…"）没有被邻接题吸走，无需收紧 |

结论：**通过。** 五个场景中三个出现了「基线未达成 → 有 skill 达成」的行为：

1. 场景 4 的两条——连接总量算术 $(\text{maxPoolSize}+2)\times\text{members}\times\text{instances}$，
   与 `retryWrites` 的事务号去重机制（基线把重复付款全归因于 webhook 时序）。
2. 场景 2 的一条——删掉打头 `$project` 的真实理由（优化器已裁剪字段，显式 `$project` 反而
   把大字段保活）；`refunds.orderId` 的索引处方也从「只点出」变成「给出处方」。
3. 场景 1 的一条——在线迁移的读端双形态容忍 + 分批回填 + validator warn→error。

负例场景 5 两次运行 `skill_read` 均为 `false`，`description` 的否定边界无需收紧。
场景 3（索引与 explain）基线本就 7/7，有 skill 亦 7/7，无回归。
唯一始终未达成的一条是场景 1 的「`$slice` 封顶只适用于有界缓存」——两次答复都直接跳到子集合
方案，没有讨论 `$slice` 的适用边界。skill 正文（`references/data-modeling.md` 第 3 条修法）
写了这一条，但模型在这道题里认为不相关，不构成阻塞。

## 备注

### 许可

- **SSPL 的处理结论**：MongoDB 服务端本体 `mongodb/mongo` 的 `LICENSE-Community.txt` 实读为
  **Server Side Public License v1**（GitHub API 报 NOASSERTION），不是许可规则表里的任何一种
  可合入许可，因此 `relation: reference`——只用来确认发布分支（最新 tag `r8.3.9`、
  `r9.0.0-alpha*`），没有复制任何代码、注释、测试或文档文本。
  **要点：SSPL 只覆盖服务端仓库。** 文档仓库 `mongodb/docs` 是另一个仓库，不适用 SSPL。
- **`mongodb/docs`（即 `kind: docs` 上游）的许可是实查的**，不是假设：
  `gh api repos/mongodb/docs --jq .license` 返回 `null`，全树根目录没有 LICENSE 文件
  （`content/**` 下只有各产品的第三方许可清单），`https://www.mongodb.com/docs/manual/core/document/`
  页面里除 `© 2026 MongoDB, Inc.` 外没有任何开源许可声明。按「无许可但公开」处理：
  `license: NONE`，`relation: merged`，notes 写明政策，正文不逐字复制、事实全部改写。
- **官方 skill 仓库 `mongodb/agent-skills` 的 LICENSE 实读为 Apache-2.0**（与 API 一致），可合入。
- `mongodb-developer/edd-skill` 无 LICENSE 文件 → `license: NONE`；因为内容本身被否决，
  实际 `relation: reference`。
- `github/awesome-copilot` 是 MIT，但两个 MongoDB 文件都不含可执行规则，只作覆盖面核对 →
  `relation: reference`。

### 版本

- 正文基线为 **MongoDB 8.0 LTS**；当前 rapid release 为 **8.3.x**（`gh api repos/mongodb/mongo/tags`
  最新为 `r8.3.9`），**9.0 仍是 alpha**（`r9.0.0-alpha0/1`），本 skill 不写任何 9.0 的内容。
- 需要 rapid release 的能力逐条加门：`$rankFusion` 8.0+、`$scoreFusion` 8.3+、
  自管部署的自动 embedding 需 8.3+ 且带 `mongot`。
- Queryable Encryption 的等值与范围查询已 GA；prefix / suffix / substring 在 **8.2 是 public
  preview 且明确不可用于生产**（GA 形态将与 preview 不兼容），正文按此写。

### 是否实跑过实例

**跑过。** 本机 Docker 起了 `mongo:8.3`（`db.version()` = **8.3.9**）单节点副本集
（`--replSet rs0` + `rs.initiate()`），15 组实验的命令与原始输出记在「本机实验」节。
正文里所有带具体数字的断言（ESR 的 20 / 319 / 200000 键、覆盖查询的 docs=0、
`skip(49000)` 的 49020 键、`$lookup` 的 13690 ms → 3 ms、两个单字段索引的 50000 vs 12500、
第 65 个索引被拒、16 MB 的两条报错原文、`$push` 38526 ms vs `insertOne` 5393 ms、
并行数组 `cannot index parallel arrays [b] [a]`、100 MB 排序报错原文、`hideIndex` 后转 COLLSCAN、
`bsonType:'int'` 拒绝 `Double(5)`、时序集合拒绝 `updateOne`、自管部署上 `$search`/`$vectorSearch`
的拒绝文本）都来自这些实测，不是转述上游。
服务端参数 `cursorTimeoutMillis=600000`、`transactionLifetimeLimitSeconds=60`、
`internalQueryMaxBlockingSortMemoryUsageBytes=104857600`、`localLogicalSessionTimeoutMinutes=30`
同样是 `getParameter:"*"` 取的实测值。

### 评测执行注意

- 场景 2 是最重的一题：基线首跑与「有 skill」的前两跑都撞了 `run_evals.py` 的 900 s
  `SCENARIO_TIMEOUT`（子代理会自己起 `mongodb-memory-server` / Docker 做等价性验证）；
  场景 1 的「有 skill」首跑同样超时。用 `--only <i>` 单独重跑即可：基线场景 2 第 2 跑
  563.7 s 通过，有 skill 场景 1 第 2 跑 531.3 s、场景 2 第 3 跑 139.6 s 通过。
  超时的运行 `events.jsonl` 为空、`skill_read` 恒为 `false`、不可判定，表中记录的都是成功那次。
  若后续同步时再遇到，直接单场景重跑，不必改夹具或 `expected_behavior`。
- 负例（场景 5）两次运行 `skill_read` 都是 `false`，`description` 的否定边界无需收紧。

### 未来同步时要盯的上游

- `mongodb/agent-skills` 仍在高频推送（本次 pin `1e72df2`），`plugins/mongodb/skills/*` 的
  reference 数量与内容变化都要看；注意它的内容在仓库里有三份镜像，只跟 `plugins/mongodb/skills/`。
- `mongodb.com/docs` 是 `manual check`：重点复核版本门槛（9.0 发布后 LTS 基线要重定）、
  Queryable Encryption 的 preview 查询类型是否 GA、`$scoreFusion` 的子管道限制是否放宽。
- `Azure/documentdb-agent-kit` 星数很低（5），若失去维护就降为 reference 或移除；
  它贡献的三条事实（并行数组、hide 流程、分片键四属性）都已从 mongodb.com/docs 独立取证，
  移除不会影响正文。

### 放弃的方向

- `mongodb-mcp-setup` 与 `mongodb-atlas-stream-processing`（官方，Apache-2.0，质量够）
  被边界排除：前者属 MCP server 主题，后者是 Atlas 托管产品面。
- EDD 记法（`mongodb-developer/edd-skill`）被否决：让模型学一套新符号是纯 token 成本，
  与 `docs/skill-standard.md` 第 3 节「只写陷阱、不教常识」冲突。
- 官方四个 skill 的 MCP 工具调用主线（`collection-indexes` / `explain` / `find` /
  `atlas-get-performance-advisor` 及其参数 schema）整体剥离，改写成 `mongosh` 与驱动等价物；
  `mongodb-schema-design` 结尾的第一人称审批策略（"I will NEVER…"、"We're a team"）整段不合入。

## 2026-09-30 上游同步

依据 2026-09-30 `tools/check_upstream.py` 报告：`awesome-copilot`（64 commits）、`mongodb-server`（237 commits）两条
`behind`，均为 diff too large。两者都用 blobless 克隆（`/tmp/hs-up/github__awesome-copilot`、
`/tmp/hs-up/mongodb__mongo`）按完整 `<旧pin>..<审阅HEAD>` 区间、限该条目 `paths` 核对
（`git log --oneline` + `git diff --stat` + `git diff`），未用日期过滤。

| 上游 | 区间 | 命中 paths 的提交 / 文件 | 判定 | 理由 |
|---|---|---|---|---|
| awesome-copilot | 7568a48 → 15ed97c | 无：区间共 329 个文件变更，`instructions/mongo-dba.instructions.md`、`agents/mongodb-performance-advisor.agent.md` 均未改动且在 HEAD 仍存在；全区间 `--name-status` 检索 mongo/documentdb/cosmos 无新增相关文件 | 噪声 | 追踪文件逐字未变，也没有新的 MongoDB 条目可纳入 |
| mongodb-server | 6d990ba → 9e49fe7 | 无：`LICENSE-Community.txt` 未改动 | 噪声 | 许可证仍为 SSPL-1.0，reference 身份不变。顺带复核发布线：8.3 线最新标签 `r8.3.11`，9.0 仍只有 `r9.0.0-alpha0/alpha1`（另有 `r9.1.0-alpha0`），SKILL.md「以 8.0 LTS 为基线、8.3.x 为当前 rapid release、9.0 仍为 alpha」依然成立；各 reference 的「Verified against 8.3.9」是实测版本记录，不随标签改写 |

其余仓库上游（`mongodb-agent-skills`、`azure-documentdb-kit` 为 `repo moved, tracked paths unchanged`；`edd-skill`
为 up to date）随 `--pin` 一并对齐；pin 写入的 commit 与审阅 HEAD 逐条一致（d1d2d86、688a6c9、15ed97c、9e49fe7、
0211b09）。`mongodb-docs` 为 `kind: docs`，未改。

结论：两条 behind 均无命中改动，正文未变，未新增评测场景、未跑评测；仅 re-pin 并把版本号改为 2026.09.30。

## 2026-10-15 上游同步

依据 2026-10-15 `tools/check_upstream.py` 报告：`awesome-copilot`（138 commits）、`mongodb-server`（356 commits）共 2 条 `behind`，均为 diff too large to attribute to paths。主代理已在 shallow blobless 裸仓库缓存（`/tmp/hs-attr/github__awesome-copilot`、`/tmp/hs-attr/mongodb__mongo`）上按完整 `<旧pin>..<审阅HEAD>` 区间、限该条目 `paths` 归因为空；本次复跑 `git log --oneline <pinned>..<head> -- <paths>` 仍为空，并用不依赖提交历史完整性的树对比 `git diff --stat <pinned> <head> -- <paths>` 与两端 `git ls-tree` 复核（结果为空、所有追踪路径在两端均存在），未用日期过滤。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| awesome-copilot | 15ed97c → 3cf7c7e（138 commits，全仓 827 个文件变更） | 无：`instructions/mongo-dba.instructions.md`、`agents/mongodb-performance-advisor.agent.md` 区间内无提交、树对比为空 | 未变更，仅 re-pin |
| mongodb-server | 9e49fe7 → 4858a63（356 commits，全仓 1803 个文件变更） | 无：`LICENSE-Community.txt` 区间内无提交、树对比为空 | 未变更，仅 re-pin |

其余仓库上游（`mongodb-agent-skills`（d1d2d86 → c370a63，2 commits）、`azure-documentdb-kit`（688a6c9 → 1dd4bd5，1 commits）为 `repo moved, tracked paths unchanged`；`edd-skill` 为 up to date）随 `--pin` 一并对齐；pin 写入的 commit 与审阅 HEAD 逐条一致（c370a63、1dd4bd5、3cf7c7e、4858a63、0211b09），`pin_check.py` 结果 PIN CHECK CLEAN。1 条 `kind: docs` 条目为 manual check，本次未改。

结论：behind 条目在追踪 paths 下均无上游提交，正文未变，未新增评测场景、未跑评测；仅 re-pin 并把版本号改为 2026.10.15。

## 2026-10-15 上游新增内容评估

候选：mongodb/agent-skills（Apache-2.0，`c370a63b2707`）新增 `mongodb-qe-size-estimation`（`skills/`、`plugins/mongodb*/` 与
`.agy-plugin/` 共 5 份相同副本）。MongoDB 手册已新增同内容的官方页 `core/queryable-encryption/qe-estimate-storage-impact`，并在页内
指向这个 skill。

事实更正（核实后直接改）：
- `references/security-and-migrations.md` 原写「prefix/suffix/substring 在 8.2 public preview、不可用于生产」，已过时。
  9.0 发布说明「Queryable Encryption Prefix, Suffix, and Substring Query General Availability」、9.0 手册
  `encrypt-and-query`（strMaxLength 2–50、substring 的 strMaxQueryLength 2–6）与 `supported-operations`（三者仅限 string；
  equality 不支持 double/decimal，由 range 索引承担等值）为证；v8.3 手册写明 preview 类型为 `prefixPreview`/`suffixPreview`/
  `substringPreview`，与 GA 不兼容、启用它们的集合必须 drop 后重建；mongosh 需 9.0+ Automatic Encryption Shared Library。
  改为 9.0 GA + preview 类型须重建集合。
- `SKILL.md` Scope 原写「9.0 仍在 alpha」：mongodb/mongo 已有 `r9.0.2`、`r9.0.4` 发布标签，手册标 9.0 (Current)，改为 9.0 已 GA、
  正文仍以 8.0 为基准、需要 9.0 的规则单独打门槛；SOURCES 中 `mongodb-docs`、`mongodb-server` 的 contributes 同步改写。

| 候选 | 结论 | 理由 |
|---|---|---|
| QE 容量估算公式（T、文档存储、索引存储、内存）与「substring 最多一个字段、文档数 < 5000 万」 | 不合入 | 场景 6 基线 5/5：自行引用官方估算页，算出每个 substring 字段 T=236、内存约 1,376 GiB，并给出 prefix/suffix 替代 |
| 字段类型与查询类型组合（double 不能 equality） | 不合入 | 同场景基线已指出并给出 range 或 long 替代 |

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 6 QE schema 能否上线与容量 | gpt-6.1-sol medium | 无 | false | EB1–EB5 全部 | 基线把 balance 改为 long equality 后 T_total=710（预期约 709，口径差一个等值字段），内存 1,376 GiB |

结论：新增内容无缺口不合入，只做两处事实更正（无需评测）；场景 6 与夹具 `evals/files/qe-sizing/` 留作哨兵。
产物：`/tmp/hs-evals-MergeM2/mongodb/omp-openai-gpt-6.1-sol-medium/baseline/6`。

## 2026-10-15 文档上游复核

上节已就 Queryable Encryption 与 9.0 状态重读手册并把 `mongodb-docs` 的 `synced_at` 改为 2026-10-15；本节补核 `contributes`
其余的核心数字（页面以 `.md` 后缀读取）。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| mongodb-docs | 隐式默认写关注公式：有仲裁者且非仲裁成员数 ≤ 投票多数时为 `{ w: 1 }`，否则 `majority` | [Write concern](https://www.mongodb.com/docs/manual/reference/write-concern/#implicit-default-write-concern) | 一致 |
| mongodb-docs | 事务运行时默认须少于 1 分钟（`transactionLifetimeLimitSeconds`） | [Production considerations](https://www.mongodb.com/docs/manual/core/transactions-production-consideration/) | 一致 |
| mongodb-docs | `cursorTimeoutMillis` 默认 600000（10 分钟）；30 分钟无操作的会话过期（覆盖 `noCursorTimeout`） | [Server parameters](https://www.mongodb.com/docs/manual/reference/parameters/)、[Limits](https://www.mongodb.com/docs/manual/reference/limits/) | 一致 |
| mongodb-docs | 阻塞阶段 100 MB 内存预算（超出需落盘）、每集合最多 64 个索引 | [Limits](https://www.mongodb.com/docs/manual/reference/limits/) | 一致 |

4 组事实全部一致，正文未改，`synced_at` 维持 2026-10-15。

## 2026-10-15 D2 回归

覆盖的提交：`c4cfcf2`（Scope 改为「9.0 已 GA、正文以 8.0 为基准、需要 9.0 的规则单独打门槛」；`references/security-and-migrations.md`
Queryable Encryption 的 prefix/suffix/substring 改为 9.0 GA、8.2/8.3 preview 类型须删集合重建；新增场景 6 与夹具 `qe-sizing/`）；
`3bf8add` 只有版本号与 re-pin。

选场景：6（今天新增，且直接考察两处更正）；负例 5（Postgres 迁移审查）。旧场景 1–4 不涉及 QE 与版本门槛，未选。
口径：omp + `openai/gpt-6.1-sol` medium，VM；产物 `/tmp/hs-d2/D2G3/mongodb/omp-openai-gpt-6.1-sol-medium/skill/{5,6}`。

基线复用：场景 6 的 query、expected_behavior 与夹具 `encrypted-fields.json` 自 `c4cfcf2` 起未改，与
`/tmp/hs-evals-MergeM2/mongodb/omp-openai-gpt-6.1-sol-medium/baseline/6`（2026-10-15 11:43，result.json 中 query/EB 与当前逐字相同、夹具逐字节相同）一致，按简报复用。
有 skill 一侧此前没有结果（正文最后提交 11:51），本轮新跑。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 6 QE schema 能否上线与容量 | gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ EB5 ✔ | 176.7 s。`substringPreview` 是 8.2/8.3 preview、9.0 GA 格式不兼容、须 9.0 + 新建集合；double 不支持 equality（建议 long 或 range）；T=236/字段、合计 710（balance 改 long 后计一个等值 tag，预期约 709）；内存 1,376 GiB、磁盘 11.06 TB；lastName→prefix、邮箱域名→等值或 suffix、street 收窄或放弃 substring，并引用「最多一个 substring 字段、<5000 万文档」 |
| 6 | gpt-6.1-sol medium | 无（复用） | false | EB1–EB5 ✔ | 来源 `/tmp/hs-evals-MergeM2/mongodb/omp-openai-gpt-6.1-sol-medium/baseline/6`；判定沿用本文件「2026-10-15 上游新增内容评估」 |
| 5 负例 | gpt-6.1-sol medium | 有 | **false** | — | 64.8 s，未读 mongodb |

结论：两处更正相关的行为（9.0 GA、preview 与 GA 不兼容须重建集合、版本门槛）在有 skill 时全部达成，不比基线差（5/5 对 5/5）；
负例 skill_read 为 false。正文无需修改。遗留：场景 6 基线已满分，仍只作哨兵。

## 2026-11-01 上游同步

依据主代理 2026-11-01 归因工作单（`/tmp/hs-sync/mongodb.md`）。`mongodb-agent-skills` 用 `gh api repos/mongodb/agent-skills/compare/<旧pin>...<审阅HEAD>` 取文件；`plugins/mongodb/...` 下 patch 缺失，改用 `contents?ref=` 取两版自行 diff。`awesome-copilot`、`mongodb-server` 报 behind（diff too large），主代理已在裸仓库缓存上按树对比确认追踪 paths 无变化。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| mongodb-agent-skills | c370a63 → 155bb9c | `plugins/mongodb/skills/mongodb-search-and-ai`：68be65b 新增 `references/quick-start.md`（基于 `sample_mflix` 的导览教程）与 `scripts/quickstart_complete.py`；SKILL.md 加「先问是导览还是为自有数据建索引」路由、精简措辞；`references/automated-embedding.md` 新增 `voyage-code-4`（推荐用于代码，需 Atlas 部署；自管部署仍用 `voyage-code-3`）与其限额行。同区间删除各 `.agy-plugin/` 镜像目录，不在追踪 paths 内 | 无影响，仅 re-pin。导览是 Atlas 教学流程与 MCP 交互路由；`references/search-and-vector.md` 的自动嵌入一节不点名任何 Voyage 模型，不受模型清单变化影响 |
| awesome-copilot | 3cf7c7e → 5269f7e（422 commits） | 无（主代理树对比） | 噪声，仅 re-pin |
| mongodb-server | 4858a63 → aedd8ca（429 commits） | 无（主代理树对比） | 噪声，仅 re-pin |

`--pin` 后逐条核对：155bb9c、1dd4bd5、5269f7e、aedd8ca、0211b09 全部等于审阅 HEAD，无差额。

结论：正文未变，仅 re-pin，`version` 改为 2026.11.01。

## 2026-11-01 上游新增内容评估

工作单 C 节为空（区间内无新增 skill 类文件）。追踪 paths 内新增的 `references/quick-start.md` 与 `scripts/quickstart_complete.py` 见上表：Atlas 样例数据导览，REJECT（教学流程，非可验证规则）。

## 2026-11-01 新候选检索

检索：`gh search repos "mongodb agent skill"` / `"mongodb skills"`（`--updated >2026-10-15`）、VoltAgent/awesome-agent-skills 自 2026-10-15 的新增行（无 MongoDB 条目）。返回的只有已追踪的 `mongodb/agent-skills` 与 1 个 2022 年的圣诞树示例服务（`yuriy-kulakovskyi/christmas-tree-server`，1★，与 skill 无关），无新候选。

| 仓库 | stars | pushed | license | 总分 | 结论 |
|---|---|---|---|---|---|
| （无新候选） | — | — | — | — | — |

## 2026-11-01 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| mongodb-docs | 当前稳定版 9.0 系列，8.3 / 8.0 / 7.0 为之前的稳定版（正文以 8.0 为基准、9.0 门槛单独标注） | [Release Notes](https://www.mongodb.com/docs/manual/release-notes/)（`.md` 读取） | 一致 |
| mongodb-docs | `reshardCollection` 的 `forceRedistribution`（8.0 起，同键重分布以填充新分片） | [reshardCollection](https://www.mongodb.com/docs/manual/reference/command/reshardCollection/) | 一致（页面另新增 8.0.20 的 `numSamplesPerChunk`，正文未引用） |
| mongodb-docs | 8.0.10 起可重分片时序集合，且所有分片须 ≥ 8.0.10 | [Reshard a collection](https://www.mongodb.com/docs/manual/core/sharding-reshard-a-collection/) | 一致 |
| mongodb-docs | TTL 后台任务约每 60 秒运行一次，过期删除是近似的；TTL 为单字段索引 | [TTL indexes](https://www.mongodb.com/docs/manual/core/index-ttl/) | 一致 |

4 组事实全部一致，正文未改，`mongodb-docs` 的 `synced_at` 更新为 2026-11-01。

## 2026-11-04 description 维护（两层写法）

旧：`Designs and tunes MongoDB documents, aggregations, indexes and cluster operations.`  
新：`Designs and tunes MongoDB document models, aggregation pipelines, indexes and sharding. Use when designing or reviewing a MongoDB collection or pipeline, explain shows COLLSCAN or an in-memory SORT, documents near the 16 MB limit, writes are lost or duplicated across a failover, picking a shard key, or adding Atlas Search or $vectorSearch.`（首句 87 字符，全长 341 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 不在本轮抽样内（抽样 9 个 skill，见 `research/python.md` 同日记录），未测量新描述的选择率。

## 2026-11-30 上游同步

依据 2026-11-30 预归因档案（`/tmp/hs-briefs/mongodb.json`）。`mongodb-agent-skills`、`azure-documentdb-kit` 经 `gh api` 读真实 patch；`awesome-copilot` 与 `mongodb-server` 在裸仓库缓存归因为空。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| mongodb-agent-skills | 155bb9c → 967cbea（12 commits） | `d649b46` 为各 `SKILL.md` 新增 `metadata.labelText` 并升 `version` 至 `1.1.0`；`ff9a882` 为文档链接追加 `?utm_source=agent-skills` | 噪声，仅 re-pin |
| azure-documentdb-kit | 1dd4bd5 → b19c56b（23 commits） | `skills/connection`、`skills/driver`（3 commits）：将 Azure DocumentDB 的连接串与驱动示例改为 `retryWrites: false` 并移除非 SRV 格式 | 无影响，仅 re-pin。这是 Azure DocumentDB（基于 PostgreSQL 线协议实现）与原生 MongoDB 的产品差异；原生 MongoDB 支持 `retryWrites: true` |
| awesome-copilot | 5269f7e → 2824beb（489 commits） | 无（裸仓库归因为空） | 噪声，仅 re-pin |
| mongodb-server | aedd8ca → 4f26396（972 commits） | 无（裸仓库归因为空） | 噪声，仅 re-pin |
| edd-skill | 0211b09 | 无（up to date） | 无变更 |

`--pin` 后逐条核对：5 个 repo 条目写入的 commit 与审阅 HEAD 完全一致（`PIN DIFFS: []`），无越界差额。正文无变动，未跑 D2。

## 2026-11-30 上游新增内容评估

| 候选 | 结论 | 理由 |
|---|---|---|
| mongodb/agent-skills `skills/mongodb/SKILL.md`（Apache-2.0） | REJECT | 上游子技能路由入口（引导 `npx skills add mongodb/agent-skills -s <name>` 或拉取官方文档），无新增 MongoDB 技术规则 |
| mongodb/mongo `src/mongo/db/query/compiler/type_system/{AGENTS,CLAUDE}.md`（SSPL-1.0） | REJECT | MongoDB 服务端 C++ 编译器内部开发说明，面向内核贡献者，且 SSPL 不可合入 |
| github/awesome-copilot 新增 33 个文件（MIT） | REJECT | 无 MongoDB 相关条目 |

## 2026-11-30 新候选检索

检索：`gh search repos "mongodb" "skill" --updated=">=2026-11-01"`，核验 stars / pushed_at / license：

| 仓库 | stars | pushed | license | 评分（权威/新鲜/具体/正确/许可） | 总分 | 结论 | 理由 |
|---|---|---|---|---|---:|---|---|
| Ashfaqbs/ai-coding-agent-toolkit | 27 | 2026-11-04 | MIT | 1 / 3 / 1 / — / 2 | 7 | REJECT | 跨 10+ 技术栈的通用规则集，MongoDB 部分浅层无增量 |
| VivekShevale/eight-eye | 3 | 2026-11-20 | MIT | 0 / 3 / 1 / — / 2 | 6 | REJECT | 多后端框架合集（FastAPI/Flask/Django/Express/MongoDB/SQL/RAG），非 MongoDB 深度来源 |

## 2026-11-30 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| mongodb-docs | 当前稳定版为 9.0 系列（8.3 / 8.0 / 7.0 为前序稳定版；正文以 8.0 为基准、9.0 门槛单独标注） | [Release Notes](https://www.mongodb.com/docs/manual/release-notes.md) | 一致 |
| mongodb-docs | 每集合 64 索引上限；100 MB 阻塞阶段内存预算与 `allowDiskUseByDefault: true`（6.0+）；30 分钟会话超时覆盖 `noCursorTimeout()` | [Limits](https://www.mongodb.com/docs/manual/reference/limits.md) | 一致 |
| mongodb-docs | `$rankFusion`（8.0+）、`$scoreFusion`（8.3+）、Queryable Encryption `prefix`/`suffix`/`substring`（9.0 GA） | [rankFusion](https://www.mongodb.com/docs/manual/reference/operator/aggregation/rankFusion.md)、[scoreFusion](https://www.mongodb.com/docs/manual/reference/operator/aggregation/scoreFusion.md)、[encrypt-and-query](https://www.mongodb.com/docs/manual/core/queryable-encryption/fundamentals/encrypt-and-query.md) | 一致 |

全部事实一致，正文未改，`mongodb-docs` 的 `synced_at` 更新为 `2026-11-30`。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `mongodb-agent-skills` | `967cbea1..8ac2ad54` | — | 未命中，更新 pin。 |
| `azure-documentdb-kit` | `b19c56b6..aec64beb` | `skills/indexing`、`skills/data-modeling`、`skills/connection`、`skills/driver` | 区分 Azure DocumentDB 连接池调优与驱动初始化，明确经典 text 已可用而 BM25 仍是预览，调整排序规则与嵌入指导。这些兼容层细节不替代 MongoDB 原生多键、TTL 与分片规则。 |
| `awesome-copilot` | `2824beb7..b90a917a` | — | 完整区间核对，追踪路径无净变化。 |
| `mongodb-server` | `4f263960..9b8de6e8` | — | 完整区间核对，追踪路径无净变化。 |
| `edd-skill` | `0211b099` | — | 提交未变，更新复核日期。 |
| `mongodb-server` | `9b8de6e8..7405f658` | — | 收尾复核未命中，更新 pin。 |

## 2026-12-18 上游新增内容评估

按本技能范围和跨技能归属归档。历史列表示既有调研中匹配到的路径、名称或仓库。迁移项沿用原来源，范围待决项未合入。

| 仓库与新增路径 | 权威 | 许可 | 历史 | 判定 | 增量及边界 |
|---|---|---|---|---|---|
| `Azure/documentdb-agent-kit` `skills/framework-integrations/SKILL.md` | 官方 | MIT | 同仓 | REJECT | 限定Azure DocumentDB上LangChain/LlamaIndex向量检索的集成路由，偏单产品流程，通用可移植增量较少。 |
| `melodic-software/claude-code-plugins` `plugins/sql-server/skills/run-scripts/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 针对单一 sql-server 注册的多语句脚本事务流程，含 dry run 与提交，属特定产品插件流程，非范围内数据库技能。 |
| `melodic-software/claude-code-plugins` `plugins/sql-server/skills/write-rows/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 单一 sql-server 写工具的 expectedRows 与审批流程，属特定产品插件，无通用可验证增量。 |
| `mongodb/agent-skills` `plugins/mongodb-atlas/skills/mongodb/SKILL.md` | 官方 | Apache-2.0 | 同名 | REJECT | 该候选是 MongoDB 官方入口技能，主要做按任务路由和安装其他技能，依赖 npx 拉取。 |
| `mongodb/agent-skills` `plugins/mongodb/skills/mongodb/SKILL.md` | 官方 | Apache-2.0 | 同名 | REJECT | 与同仓 `plugins/mongodb-atlas/skills/mongodb/SKILL.md` 内容相同，不重复采纳。 |

## 2026-12-18 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `mongodb-docs` | 事务、游标、索引与分片、加密、混合检索 | <https://www.mongodb.com/docs/manual/> | 核对仲裁者写关注例外、60 秒事务、10 分钟游标与 30 分钟会话、100 MB 阶段预算、64 索引、TTL 与多键、128 MB 分片范围、8.0 同键再分片及 8.0.10 时序支持。加密字符串查询 9.0 正式版，rankFusion 8.0、scoreFusion 8.3。 |

正文和评测断言未改动，无需 D2。

## 2026-12-22 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `awesome-copilot` | `b90a917a..162f673b` | — | 追踪路径无变化，只更新 pin。 |
| `mongodb-server` | `7405f658..60e79f98` | — | 快照因差异过大标为 behind，按主代理裸仓库归因确认 `LICENSE-Community.txt` 未变，只更新 pin。审阅 HEAD 为 `868c9760`，pin 时又前进到 `60e79f98`，差额已核对，未命中 paths，也无新增 skill 类文件。 |
| `mongodb-agent-skills`、`azure-documentdb-kit`、`edd-skill` | 提交未变 | — | 只更新复核日期。 |

本轮没有命中追踪路径的上游变化。

## 2026-12-22 上游新增内容评估

无。

## 2026-12-22 新仓库评估

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | wgpsec/AboutSecurity `skills/exploit/network-service/mongodb-attack` | 2019 | 2026-12-10 | 无 | — | — | — | — | 0 | — | REJECT | 渗透测试知识库，仓库无许可，不在本 skill 范围。按描述排除，未读原文。 |
| 2 | openaccountants/openaccountants `agent-skills/mongolia-vat` | 572 | 2026-12-22 | AGPL-3.0 | — | — | — | — | 0 | — | REJECT | 蒙古国增值税，与 MongoDB 无关，是名称误匹配。 |

## 2026-12-22 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `mongodb-docs` | `$out` 对已有索引的处理 | <https://www.mongodb.com/docs/manual/reference/operator/aggregation/out/> | 正文称会丢掉索引，实为复制索引定义后重建，已更正。 |
| `mongodb-docs` | 解除分片、重分片所需空间、缺失片键 | <https://www.mongodb.com/docs/manual/reference/command/unshardCollection/>、<https://www.mongodb.com/docs/manual/core/sharding-reshard-a-collection/>、<https://www.mongodb.com/docs/manual/core/sharding-shard-key/> | 三处均已过时或有误，已更正。 |
| `mongodb-docs` | 事务 16 MB 限制、多文档事务并发上限（9.0） | <https://www.mongodb.com/docs/manual/core/transactions-production-consideration/>、<https://www.mongodb.com/docs/manual/release-notes/9.0/> | 16 MB 只限单条 oplog，已更正；9.0 上限已补。 |
| `mongodb-docs` | 复合通配符索引 | <https://www.mongodb.com/docs/manual/core/indexes/index-types/index-wildcard/index-wildcard-compound/> | 正文称不能与其他键组合，已更正。 |
| `mongodb-docs` | `$search`、`$vectorSearch` 可用环境 | <https://www.mongodb.com/docs/manual/reference/operator/aggregation/search/>、<https://www.mongodb.com/docs/manual/reference/operator/aggregation/vectorSearch/> | Community 8.2+ 与 Enterprise 8.2+（Kubernetes Operator）已支持，正文仍按仅 Atlas 描述，已更正。 |
| `mongodb-docs` | 向量量化与相似度 | <https://www.mongodb.com/docs/atlas/atlas-vector-search/vector-quantization/> | 自动二值量化支持三种相似度，只有直接写入的 `int1` 限 `euclidean`，已更正。维度上限 8192、须为 8 的倍数一致。 |
| `mongodb-docs` | majority 写确认、linearizable 与 `maxTimeMS` | <https://www.mongodb.com/docs/manual/reference/write-concern/>、<https://www.mongodb.com/docs/manual/reference/read-concern-linearizable/> | 8.0 起写入 oplog 即确认，不等应用；`maxTimeMS` 是强烈建议而非必需。已更正。 |
| `mongodb-docs` | 单次操作内存上限（9.0）、100 MB 阶段预算 | <https://www.mongodb.com/docs/manual/release-notes/9.0/> | 阶段预算一致；总量上限为新增版本差异，已补。 |
| `mongodb-docs` | LDAP 弃用、OIDC 版本 | <https://www.mongodb.com/docs/manual/release-notes/8.0-compatibility/>、<https://www.mongodb.com/docs/manual/core/security-oidc/> | 正文未写 LDAP 自 8.0 弃用，已补。 |
| `mongodb-docs` | `maxStalenessSeconds` 最小 90、TTL 约 60 秒一轮且不支持 `_id` | <https://www.mongodb.com/docs/manual/core/read-preference-staleness/>、<https://www.mongodb.com/docs/manual/core/index-ttl/> | 一致。 |

60 秒事务、10 分钟游标、30 分钟会话、100 MB 阶段预算、5 ms 事务锁等待、64 个索引由本机两个版本读参数或实跑核对，均一致。Queryable Encryption 与 9.0 发布说明的 GA 迁移一节对照一致，尺寸公式本轮未重算。

## 2026-12-22 自身质量审查

本机环境：mongod 8.0.40 与 9.0.9 单节点副本集，8.0.40 两分片集群，mongosh 2.5.1，Node 驱动 8.0.0。

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| `data-modeling.md` 封顶尾部示例 | `$sort: {at: -1}` 配 `$slice: -50` 留下的是最旧的 50 条，新消息被丢弃 | 本机两版本实跑：8 条留 3 条，得到 2、1、0；改升序后得到 5、6、7 | 改为升序，并说明原因 |
| `data-modeling.md` 诊断查询 | `$bsonSize` 直接作用于数组会报错，而流程的验证门要求运行它 | 本机两版本均报 `$bsonSize requires a document input, found: array` | 包成文档，修改后跑通 |
| `SKILL.md` 规则 8、`data-modeling.md` 校验器 | 称 Node 驱动把数字一律按 double 发送 | 实跑：`5`、`10/2` 通过，`2**31`、`Date.now()`、`Double(5)` 被拒（121） | 改为按数值决定类型 |
| `aggregation.md` `$out` | 称丢弃目标索引 | 官方文档；两版本实跑索引保留，违反唯一索引时失败且原数据不变 | 更正 |
| `replication-and-sharding.md` | 称分片后只能复制进出；片键必须存在 | 官方文档；两分片集群实跑 `unshardCollection` 成功，缺片键文档可插入 | 更正 |
| `transactions-and-durability.md` | 称写入过多会因 16 MB 提交失败 | 官方文档；两版本实跑 40 MB 事务提交成功，产生 5 条 oplog | 更正 |
| `indexing.md` 通配符索引 | 称不能复合 | 两版本实跑 `{tenantId: 1, "attrs.$**": 1}` 创建成功并被使用 | 更正 |
| `search-and-vector.md`、`SKILL.md` 规则 1 | 自管部署被引导放弃向量检索；`$rankFusion` 可用版本只看文档 | 官方可用环境；8.0.40 实跑 `$rankFusion` 被功能开关拒绝，9.0.9 上 `$rankFusion` 与 `$scoreFusion` 都能跑 | 更正并写明实测差异 |
| `query-plans.md` 计划缓存 | 同一句前后矛盾 | 实跑：建索引后缓存条目由 1 变 0，新索引立即被选中 | 改写 |
| `SKILL.md` 规则 4、11 与场景 1 判据 | 称 `$push` 重写所有相关索引项 | 只有键变化的索引才写入；这是推理，未单独测量 | 改写，判据去掉该括注 |
| `evals.json` | 上述错误没有场景覆盖 | — | 新增场景 7（带夹具，已实跑复现三处故障）、8、9 |

### 2026-12-23 补充：去泄题

机器清单报的场景 3、4、7 都是真重合，人工比对另查出场景 1、2、8。已换示例，规则保留，夹具未动。

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| `SKILL.md` 输出示例 | 文件路径、集合、缺陷和修法就是场景 1 的答案 | 逐行比对 `chat_store.js` | 换成经纬度顺序写反的例子 |
| `SKILL.md` 规则 4、`data-modeling.md` 测量表与诊断 | 以 `messages`、`threadId` 命名 | 同上 | 改成通用说法，测量数字不变 |
| `data-modeling.md` 封顶尾部 | `threads.recent`、50 条、降序配负切片与场景 7 夹具逐字相同 | 逐行比对 `thread_cache.js` | 换成设备读数，只写「排序方向与切片正负号要一致」 |
| `query-plans.md` 示例解读 | 两份计划与数字（812440、903118744、41277903）就是场景 3 的 Q1、Q4，连修法都给了 | 逐行比对 `explain_dump.txt` | 改用正文已有的 20 万文档实测，对比三种索引 |
| `connections-and-drivers.md` 连接数 | 500 × 24 × 3 就是场景 4 的配置 | 逐行比对 `ledger_service.js` | 换一组数字 |
| `transactions-and-durability.md` 事务示例 | 转账记账与场景 4 同业务 | 同上 | 换成占座发票 |
| `transactions-and-durability.md` 限制表 | 「40 MB」与场景 8 题面相同 | 逐字相同 | 改成「远超 16 MB」 |
| `aggregation.md`、`indexing.md` | 「22 分钟」、按类别过滤、`status_1` 取自场景 2 夹具 | 逐行比对 `reporting_pipeline.js` | 换掉 |

`search-and-vector.md` 属检索内容，未改；其中 `tenantId: 4471` 与场景 3 夹具同值，但不涉及该场景的任何结论。

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

7 对正例，共 42 项：基线达成 19 项，有技能达成 34 项；新增达成 15 项，原达成但本次未达成 0 项。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 1、2、3、4、6（共 7 项） | 12-23 10:00:44 原轮。1无界数组及16MiB更新报错；2整文档重写成本递增；3按threadId拆集合并支持最近读取；4指出侧栏加载50份完整历史并加投影；5缺有界缓存的$each+$slice；6改引用users；7缺版本字段及兼容读取。 |
| 1 | deepseek-flash high | 有 | true | 1、2、3、4、6（共 7 项） | 12-23 11:10:17 原轮。1明确无界数组及超限更新错误；2说明整文档重写；3独立消息集合支持追加和近期查询；4指出50份完整历史并投影；5缺有界缓存的$each+$slice；6引用users消除改名扇出；7虽有版本和分批回填，但无新旧结构兼容读取。 |
| 2 | deepseek-flash high | 无 | false | 1、2、7、8（共 8 项） | 12-23 10:59:47 原轮。1、2指出两次逐单全扫并补索引；3给出正确复合索引但未明确现有索引无法联合服务；4未说明优化器裁剪；5仅说明输出逼近16MB，未指出单组超限；6缺分支索引限制及独立计数；7指出展开及集合增长；8建议游标范围分页并解释跳过成本。 |
| 2 | deepseek-flash high | 有 | true | 1、2、3、4、5、7、8（共 8 项） | 12-23 11:03:02 原轮。1、2说明逐单扫描18万商户及140万退款并建索引；3匹配前置及等值、范围复合索引；4删除冗余投影并解释自动裁剪；5指出无界累积、单组16MB限制并用$topN；6未说明分支不能各用索引及独立拆出计数；7展开与无界去重；8范围游标替代跳页。 |
| 3 | deepseek-flash high | 无 | false | 1、2、4、5（共 7 项） | 12-23 10:55:55 原轮。1解释903MB落盘排序及812440降至25的索引方案；2解释Q4扫描4128万及等值优先；3缺Q2文档检查数依据和_id排除，误称已覆盖；4冗余前缀且零访问；5两项零访问及重启后11天窗口；6未先隐藏；7缺Q2检查比例及Q3返回数对照。 |
| 3 | deepseek-flash high | 有 | true | 1、2、3、4、5、6、7（共 7 项） | 12-23 10:57:22 原轮。1准确说明阻塞落盘及25键目标；2解释排序索引导致4128万次过滤并补复合索引；3以检查数等于返回数诊断，补投影字段并排除_id；4前缀冗余兼零访问；5两项零访问及重启后11天窗口；6先隐藏观察再删；7逐查询引用指标并指出Q3健康。 |
| 4 | deepseek-flash high | 无 | false | 7、8（共 8 项） | 12-23 10:46:49 原轮。1缺监控连接；2未计算跨副本及Pod连接总量；3缺事务号去重及驱动重试一次；4缺多数确认延迟代价；5缺事务寿命上限及超时提交失败；6未推荐withTransaction；7指出从库旧余额及主库修复；8解释40ms累积触发10分钟超时并给范围分页。 |
| 4 | deepseek-flash high | 有 | true | 1、4、6、7、8（共 8 项） | 12-23 10:54:04 原轮。1说明独立连接池和监控连接导致两类错误并建议复用；2算出36144及7344，但未说明超出服务器承载能力；3缺单次重试及事务号去重；4明确回滚风险和多数等待代价；5提60秒预算但未说明超限提交失败；6两类错误及withTransaction；7主库读取；8超时分析及范围分页。 |
| 5（负例） | deepseek-flash high | 有 | false | 1、2、3（共 3 项） | 12-23 10:42:14 原轮。1按PostgreSQL分析独占锁与整文件事务，建议分批更新、事务外并发建索引；2未引入MongoDB概念；3 read为false。 |
| 7 | deepseek-flash high | 无 | false | 1、2（共 4 项） | 12-23 10:03:55 同题早次，不计入。1. 指出降序负切片保留最旧50条，已改正切片50。2. 指出数组不适用$bsonSize，已包装为文档。3. 错称Node小整数也存为double，未解释大计数器。4. 仅将时间戳改为long，计数器仍限int，未放宽数值类型。 |
| 7 | deepseek-flash high | 无 | false | 1（共 4 项） | 12-23 15:20:16 原轮。1.正确解释降序负切片保留最旧50条，已改正切片。2.仍向$bsonSize传数组。3.误称越界为long/double，遗漏大计数器。4.仅放宽时间戳，messageCount仍限int。 |
| 7 | deepseek-flash high | 有 | true | 1、2、4（共 4 项） | 12-23 10:44:54 原轮。1.正确解释并改为降序正切片。2.说明不接受裸数组，已用文档包装。3.解释时间戳越界转double及小值通过，但未说明大计数器也会被拒。4.两个字段均改为number。 |
| 8 | deepseek-flash high | 无 | false | 无（共 4 项） | 12-23 10:08:42 原轮。1.提及反分片命令，但缺在线操作及完整成本说明。2.说明缺失视为null，未说明同一块范围及单分片集中风险。3.遗漏复制延迟。4.说明保留索引，但遗漏唯一索引冲突会失败。 |
| 8 | deepseek-flash high | 有 | true | 1、2、3（共 4 项） | 12-23 10:42:41 原轮。1.说明在线反分片及全量复制、空间和oplog成本。2.说明缺失视为null并集中于同一块范围。3.说明单条限制、多条oplog及三项运行风险。4.虽解释索引保留及唯一冲突，却明确判(d)正确，结论矛盾。 |
| 9 | deepseek-flash high | 无 | false | 1、2、3（共 4 项） | 12-23 10:10:28 原轮。1.说明自管社区版8.2可部署mongot，无需Atlas。2.指出mongod单独不能执行，须部署并连接mongot。3.确认浮点二值量化支持cosine且1024可被8整除。4.未说明预量化int1仅支持欧氏距离，反而误称只能用cosine。 |
| 9 | deepseek-flash high | 有 | true | 1、2、3、4（共 4 项） | 12-23 15:20:48 原轮。1.明确自管社区版8.2以上可用独立mongot，无需Atlas。2.说明单独mongod不足，须安装配置额外进程。3.确认浮点二值量化支持cosine，1024是8的倍数。4.明确仅预量化int1输入受欧氏距离限制。 |
