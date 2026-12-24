# cloudflare 调研记录

> 模板：`templates/research.md`。流程见 `docs/workflow.md`，评分量表见 `docs/skill-standard.md` 第 9 节。

## 调研日期与检索途径

- 调研日期：2026-09-11
- 复核日期：2026-09-11
- 检索途径：
  - `web_search`：`"Cloudflare Workers agent skill SKILL.md github wrangler durable objects"`
  - `gh api search/repositories?q=cloudflare+workers+claude+skill&sort=stars`
  - 官方组织仓库：`cloudflare/skills`、`cloudflare/cloudflare-docs`、`cloudflare/workers-sdk`、`cloudflare/computer`
  - 第三方 skill 集合：`jezweb/claude-skills`、`secondsky/claude-skills`、`openai/plugins`、
    `xiaoyuboi/cloudflare-tunnel-skill`、`null-shot/cloudflare-skills`、`straticus1/claude-cloudflare-skill`
  - `github/awesome-copilot`：`gh api .../git/trees/main?recursive=1` 过滤 `cloudflare|wrangler|workers` → **零命中**，本轮无候选
- GitHub API 核对方式：`gh api repos/<owner>/<repo> --jq '{stars:.stargazers_count, pushed:.pushed_at, license:.license.spdx_id}'`
- 许可复核方式：`gh api repos/<o>/<r>/contents/LICENSE --jq .content | base64 -d`，**实读正文**，不采信 `license.spdx_id`

## 候选表

评分：权威 0–3 / 新鲜 0–3 / 具体 0–3 / 正确 0–3 / 许可 0–2。总分 ≥8 INCLUDE，5–7 MAYBE，≤4 REJECT。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | cloudflare/skills · `skills/workers-best-practices` | https://github.com/cloudflare/skills | 2813 | 2026-09-08 | Apache-2.0（实读 LICENSE 正文确认） | Workers 运行时反模式、配置、可观测 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 官方厂商；13 条反模式表全部可证伪（`ctx` 解构丢失 receiver、模块级可变状态、floating promise、`passThroughOnException` 失败开放、手写 `Env`）；抽查 3 条对官方文档全对 |
| 2 | cloudflare/skills · `skills/durable-objects` | 同上 | 2813 | 2026-09-08 | Apache-2.0 | DO 建模、storage、alarms、RPC、迁移 | 3 | 3 | 3 | 2 | 2 | 13 | INCLUDE | 唯一把「一个协调原子一个 DO」「先落盘再改内存」「一个 DO 一个 alarm」写成规则的上游；扣 1 分：wrangler 配置仍只教 legacy `migrations`，未提 `exports`（裁决 1） |
| 3 | cloudflare/skills · `skills/wrangler` | 同上 | 2813 | 2026-09-08 | Apache-2.0 | wrangler 配置/环境/密钥/部署与回滚 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 52 行全是判断而非命令清单：环境继承、dashboard 漂移会被 wrangler 覆盖、`secret put` 即部署、回滚不回滚数据、`CLOUDFLARE_ENV` 在 Vite 插件下的选择时机 |
| 4 | cloudflare/skills · `skills/cloudflare` | 同上 | 2813 | 2026-09-08 | Apache-2.0 | 50+ 产品的 `README/api/configuration/gotchas/patterns` 四件套 | 3 | 3 | 2 | 3 | 2 | 13 | INCLUDE（作覆盖面与 gotcha 取材） | 是一棵 250+ 文件的产品参考树，单文件偏 API 说明书（具体性 2）；本 skill 只取 KV/R2/D1/Queues/DO-storage/static-assets/tunnel/tail-workers/miniflare/bindings 几支的 gotcha |
| 5 | cloudflare/skills · `skills/cloudflare-one` | 同上 | 2813 | 2026-09-08 | Apache-2.0 | Access/Gateway/WARP/Tunnel/DLP/CASB | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | Zero Trust 侧最强上游：Access 默认拒绝、enrollment rule 其实是 `warp` 型 Access 应用、split tunnel include/exclude 选择表、`dns.domains` vs `dns.fqdn`、Do Not Inspect 先于 Block |
| 6 | cloudflare/skills · `skills/nextjs-on-cloudflare` | 同上 | 2813 | 2026-09-08 | Apache-2.0 | Next.js on Workers 适配器 | 3 | 3 | 1 | 3 | 2 | 12 | MAYBE → 仅 reference | 33 行路由文件，且内容主体是 Next.js 本身（按 Contract 归 `react`）；只取「用 OpenNext 适配器 + Workers static assets，不要 Pages」这一句边界 |
| 7 | cloudflare/skills · `skills/agents-sdk` | 同上 | 2813 | 2026-09-08 | Apache-2.0 | Agents SDK、MCP、codemode、voice | 3 | 3 | 3 | 3 | 2 | 14 | REJECT（越界） | 质量很高，但主题是 AI agent 框架；`ai-engineering` / `mcp-server` 两个 skill 本库尚不存在，不能转交也不该并入本 skill。只借用其 DO-as-agent 的状态/调度心智做交叉校验 |
| 8 | cloudflare/cloudflare-docs（developers.cloudflare.com） | https://github.com/cloudflare/cloudflare-docs | 5208 | 2026-09-11 | **CC-BY-4.0（实读 LICENSE：Attribution 4.0 International）** | 全平台官方文档 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE（merged） | 本 skill 所有限额、版本门、默认值的最终事实来源。许可实读结论见「备注」——与波次 5 的 redis.io/elastic/hashicorp 不同，Cloudflare 文档仓是真正的 CC-BY-4.0，可 merged |
| 9 | cloudflare/workers-sdk · `packages/wrangler` | https://github.com/cloudflare/workers-sdk | 4524 | 2026-09-10 | Apache-2.0 | wrangler 源码、`config-schema.json`、CHANGELOG | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 版本门的唯一可靠来源：`exports` 声明式 DO 生命周期落在 **wrangler 4.107.0**（CHANGELOG #14382）；`config-schema.json` 给出 `exports`/`migrations` 互斥的 schema 级说明 |
| 10 | jezweb/claude-skills · `plugins/cloudflare` | https://github.com/jezweb/claude-skills | 1000 | 2026-07-02 | MIT（实读） | Worker 脚手架、Hono、D1+Drizzle、Vite 插件 | 1 | 1 | 2 | 2 | 2 | 8 | INCLUDE（薄） | 社区，2 月未推送。可用的是脚手架期的具体坑：Wrangler 4.45+ 未填 id 会自动 provision、Vite 插件下 API 路由与 static assets 冲突、`.dev.vars` 模板。Hono/Drizzle/React/Tailwind 部分按 Contract 剥离 |
| 11 | secondsky/claude-skills · `plugins/cloudflare-*`（33 个 skill） | https://github.com/secondsky/claude-skills | 217 | 2026-09-09 | MIT（实读） | KV/R2/D1/Queues/DO/Workflows/Zero Trust/Workers 十支 | 1 | 3 | 2 | 1 | 2 | 9 | MAYBE → 主要作覆盖面清单 | 覆盖面最全，但**正确性只有 1**：`cloudflare-kv` 写着「Writes: 1000/sec per key」，官方是**同一 key 1 次/秒**（裁决 2）；frontmatter 塞满 `production_tested`/`token_savings` 之类非规范字段。事实一律改从官方文档取证 |
| 12 | xiaoyuboi/cloudflare-tunnel-skill | https://github.com/xiaoyuboi/cloudflare-tunnel-skill | 215 | 2026-06-11 | MIT（实读） | cloudflared quick/named tunnel | 1 | 1 | 3 | 3 | 2 | 10 | INCLUDE（窄） | 单主题但全是可执行判断：quick 与 named 的选择条件、「拿到 URL 不等于隧道可用，要同时看到 `Registered tunnel connection`」、把 200/301/302/304/401/403 都算作本地服务可达、DoH 兜底解析新 trycloudflare 主机名 |
| 13 | openai/plugins · `plugins/cloudflare` | https://github.com/openai/plugins | 6392 | 2026-09-08 | **无 LICENSE（API `license: null`）**；`skills/agents-sdk/LICENSE.txt` 为 Cloudflare 自己的 Apache-2.0 | Agents SDK / MCP server on Cloudflare | 2 | 3 | 3 | 3 | 0 | 11 | REJECT（越界 + 许可） | 内容是 cloudflare/skills `agents-sdk` 的再分发，主题同第 7 行越界；仓库级无许可，只有子目录自带 Apache-2.0。无独立贡献，不入 SOURCES |
| 14 | cloudflare/computer · `.agents/skills/cloudflare` | https://github.com/cloudflare/computer | 9144 | 2026-09-10 | MIT（实读） | 指向 cloudflare/skills 的索引 | 3 | 3 | 1 | 3 | 2 | 12 | MAYBE → 仅 reference | 74 行纯路由表，本身不含平台事实。价值在于**官方自己在真实产品仓里的取舍**：把 `durable-objects`/`workers-best-practices`/`agents-sdk` 列为三大主 skill，并明确「平台指南不 vendor 进仓库，保持跟随上游」——用于校验本 skill 的 topic router 权重 |
| 15 | null-shot/cloudflare-skills | https://github.com/null-shot/cloudflare-skills | 0 | 2026-01-18 | Apache-2.0 | Workers/DO skill 集 | 0 | 1 | 1 | – | 2 | ≤4 | REJECT | 0 star、8 个月未推送、匿名维护者；与 cloudflare/skills 主题完全重叠且更旧，无任何独有事实 |
| 16 | straticus1/claude-cloudflare-skill | https://github.com/straticus1/claude-cloudflare-skill | 1 | 2025-12-23 | MIT | Cloudflare API 包装 | 0 | 0 | 1 | – | 2 | ≤4 | REJECT | 1 star、近 9 个月未推送（>6 月按量表直接 REJECT），内容是 REST API 调用示例；本 skill 的立场恰好相反——Worker 内有 binding 就不要走 REST API |
| 17 | github/awesome-copilot | https://github.com/github/awesome-copilot | – | – | MIT | – | – | – | – | – | – | – | REJECT（无命中） | 递归列出 `skills/` 与 `instructions/` 全表后按 `cloudflare|wrangler|workers` 过滤为零命中；该仓本轮对 Cloudflare 无覆盖，留行以免后续批次重查 |

## 深度审查

### cloudflare/skills `workers-best-practices`（60 行 SKILL.md + 3 个 reference，共 529 行）

结构是「路由表 + 反模式表 + Validation」，frontmatter 只有 `name`/`description`，无需剥离 agent 专属字段。最值得合入的是它的**反模式→后果**成对写法，而不是 API 列表：`const { waitUntil } = ctx` 丢 receiver 抛 `Illegal invocation`、模块级可变状态同时导致跨请求泄漏与 `Cannot perform I/O on behalf of a different request`、`implements` 代替 `extends` 会丢 `this.ctx`/`this.env`、序列化边界（Queues `contentType` / DO SQL 绑定参数 / WebSocket `send()`）不能用一条规则一概而论。

它有一条明确过时的事实：`runtime-patterns.md` 写「10ms CPU（Bundled）或 30s（Standard/Unbound）」。Bundled/Unbound 计费模型早已退役，现行是 Free 固定 10 ms、Paid 默认 30 s 且可用 `limits.cpu_ms` 提到 300000 ms（裁决 3）。

它的通篇基调是「**优先检索而非依赖预训练**」，并把 `wrangler --help` 与 `node_modules/wrangler/config-schema.json` 当作版本真相。这一条被本 skill 完整继承并写成 Core rule。

### cloudflare/skills `durable-objects`（175 行 + 388 行 reference）

唯一把 DO 建模写成规则的上游：一个协调原子（房间/对局/用户）一个 DO 而不是一个全局 DO；`getByName()` 做确定性路由；`blockConcurrencyWhile()` 只用于构造期建表，不能每请求用、不能跨 `fetch()` 持有；先写 storage 再更新内存缓存；一个 DO 一个 alarm，`setAlarm()` 覆盖既有。

缺陷是 wrangler 配置部分：`migrations` + `new_sqlite_classes` 是 legacy 流程，而现行是声明式 `exports`（裁决 1）。`references/workers.md` 里还混了大量与 DO 无关的通用 Worker 代码（CORS、Zod 校验、超时包装），属于本 skill 不该复制的模型已知常识。

### cloudflare/skills `wrangler`（52 行）

密度最高的一份。它不列命令，而列**会出事的判断**：非继承键必须每个环境重写（「默认配置能跑不代表 staging 配好了」）；dashboard 上的改动会被 wrangler 覆盖，部署前要先对账；省略资源 id 会触发自动 provision；`wrangler secret put` 会创建版本并**立即部署**，需要分阶段时用 `wrangler versions secret`；回滚只回代码，连接的资源与数据不回滚；Vite 插件下环境在 dev/build 时用 `CLOUDFLARE_ENV` 选，部署时再指定环境不会重新定向已 flatten 的配置。这些全部合入。

### cloudflare/skills `cloudflare-one`（178 行）

Zero Trust 侧的取材源。核心判断：Access 管应用授权、Gateway 管流量检查，两者职责不同；Access 策略默认拒绝，「有路由没 Allow 策略」仍然不通；enrollment rule 实际上是 `warp` 类型的 Access 应用，排障要去 Access 而不是 Devices 找；无人值守设备用 service token 入网，身份是 `non_identity@<team>.cloudflareaccess.com`，因此针对 IdP 组的 device profile 永远匹配不上；split tunnel 的 include/exclude 是 per-profile 而非 per-entry，且必须与 tunnel route 双向对齐，否则一侧黑洞；MDM 文件覆盖 dashboard 配置；`dns.domains` 匹配域及子域、`dns.fqdn` 精确匹配；HTTP Do Not Inspect 先于 Allow/Block/Isolate 生效；生成的 IPsec PSK 只返回一次。

### cloudflare/skills `cloudflare`（250+ 文件参考树）

单个 `gotchas.md` 的信噪比高于 `api.md`。取用的是 KV/R2/D1/Queues/do-storage/static-assets/tunnel/tail-workers/miniflare/bindings 这几支的 gotcha 与 configuration；其余（Stream、Zaraz、RealtimeKit、Spectrum、Turnstile、WAF、Bot Management、AI Gateway…）属于产品面，与本 skill 的「构建与运维 Workers 应用」范围不符，且多数会随产品变动腐化。

### secondsky/claude-skills（33 个 Cloudflare skill）

覆盖面是所有候选里最广的，把 KV/R2/D1/Queues/DO/Workflows/Hyperdrive/Vectorize/Browser Rendering/Cron/Zero Trust 各写成独立 skill。但它的定位是「产品 API 速查 + Always Do / Never Do 十条」，`last_verified: 2025-12-27`，且抽查即发现硬错（KV 同 key 写入速率、Queues 保留期）。frontmatter 含 `production_tested`、`token_savings`、`errors_prevented`、`keywords` 等非规范字段，按标准第 1.2 节必须剥离。**结论：只用它的主题清单确认本 skill 的覆盖面没有漏项，每条事实重新从官方文档取证。**

### 与其他候选的重叠

第 1–7 行是同一仓库的 7 个 skill，互不重叠（Cloudflare 自己做了切分）。第 13、14 行都是 cloudflare/skills 的再分发或索引，无独立事实。第 11 行与第 4 行在产品面上高度重叠，第 4 行权威且更新，冲突一律取第 4 行并回官方文档复核。

## 冲突与裁决

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| 1 | Durable Object 类生命周期怎么声明 | cloudflare/skills `durable-objects` 与 secondsky：`migrations` 数组 + `new_sqlite_classes` / `new_classes`。官方文档 `durable-objects/reference/durable-objects-migrations/` 标题已改为「Durable Object class exports」，称 `migrations` 为 legacy | 正文只写声明式 `exports`（`state: created/deleted/renamed/transferred/expecting-transfer`），并标 `(Wrangler 4.107+)`；legacy `migrations` 只在 `## Old patterns` 折叠块里出现一句 | 官方文档 > 官方 skill（同厂商取更新）。版本门取自 `cloudflare/workers-sdk` `packages/wrangler/CHANGELOG.md` 4.107.0 条目（PR #14382）。本机 wrangler 4.131.0 实测两者同时出现即报 `` `migrations` and `exports` are mutually exclusive `` |
| 2 | Workers KV 同一 key 的写入速率 | secondsky `cloudflare-kv`：「Writes: 1000/sec per key」，并在 Never Do 里写「Never exceed rate limits (1000 writes/second)」 | 官方限额表：**Writes to same key = 1 per second**（Free 与 Paid 相同）。正文按 1 次/秒写，并据此断言「KV 做热点计数器不可行」 | 官方文档 > 社区。`kv/platform/limits/`（Last updated 2026-04-21）。差 3 个数量级，直接决定「KV 能不能做配额计数」这个架构结论 |
| 3 | Workers CPU 时间上限 | cloudflare/skills `runtime-patterns.md`：「10ms CPU limit (Bundled) or 30s (Standard/Unbound)」 | 正文写：Free 固定 10 ms；Paid 默认 30 s（30000 ms），可用 `limits.cpu_ms` 提到 5 min（300000 ms）；Cron < 1 小时间隔 30 s、≥ 1 小时 15 min。不使用 Bundled/Unbound 这两个已退役的计费模型名 | 官方文档 > 官方 skill（更新 > 更旧）。`workers/platform/limits/`（Last updated 2026-09-05） |
| 4 | Queues 消息保留期与消费者默认值 | 社区材料（含 secondsky `cloudflare-queues`）把 4 天写成「保留期」，不区分默认与上限，也不提 Free 的差异 | 正文写：默认 345600 s（4 天），可配置 60 s–**14 天**（`wrangler queues update --message-retention-period-secs`），Workers Free 固定 24 小时不可配；消费者默认 `max_batch_size = 10`、`max_batch_timeout = 5` s、`max_retries = 3`，未配 `dead_letter_queue` 时超过重试次数的消息**被丢弃** | `queues/platform/limits/` 与 `queues/configuration/configure-queues/`（均 2026-04-21）。把默认值当上限会让人以为保留期不可调，把重试次数用尽的行为当成「进死信队列」则会直接丢消息 |
| 5 | Workers 单元测试用哪个包 | 全部上游 skill（cloudflare/skills、secondsky、jezweb）：`@cloudflare/vitest-pool-workers` | 正文写 `@cloudflare/vitest-plugin`（v1，替代 `@cloudflare/vitest-pool-workers`，API 与 Vitest 配置不变），并给出官方 codemod `npx @cloudflare/codemods vitest:pool-workers-to-vitest-plugin`；集成测试指向 `createTestHarness()` | 官方文档 `workers/testing/vitest-integration/migration-guides/migrate-to-vitest-plugin/`（2026-08-20）与 `workers/testing/`（2026-07-27）。三家上游一致但一致地过时 |
| 6 | Pages 与 Workers 的路由默认值 | jezweb 与社区材料按 Pages 心智写（Functions 先于静态资源） | 正文写：Pages 默认 Functions 先跑；**Workers 默认静态资源先于 Worker 脚本**，要先跑脚本必须显式 `assets.run_worker_first`；`not_found_handling` 也必须显式，Workers 不像 Pages 从 `index.html`/`404.html` 推断 | `workers/static-assets/migration-guides/migrate-from-pages/`（2026-08-14）。方向搞反会让认证中间件静默失效 |
| 7 | `_headers` / `_redirects` 迁移后是否继续生效 | 所有上游都把它当成「Pages 与 Workers 都支持」而不加限定 | 正文写：两者在 Workers static assets 上受支持，但**不作用于 Worker 代码生成的响应**；SSR 或 `run_worker_first` 场景下安全头与跳转必须在 Worker 内自己加 | `workers/static-assets/headers/` 与 `.../redirects/`（均 2026-08-25）的 Caution 段 |
| 8 | 新建 DO 用哪个 storage backend | cloudflare/skills 的 `references/workers.md` 示例里既有 `new_sqlite_classes` 也有 `new_classes` | 正文只写 SQLite（`storage: "sqlite"`）：没有既存 KV-backed namespace 的账户已无法新建 KV backend，Free 计划只有 SQLite | `durable-objects/reference/durable-objects-migrations/` 与 `durable-objects/platform/limits/`（2026-06-01） |
| 9 | Tail Worker 还是 OTel 导出 | 社区材料一律推 Tail Worker 转发日志到第三方 | 正文写：要把日志/追踪送到 Sentry/Grafana/Honeycomb，用 Workers 的 OTel 导出（批量发送）；Tail Worker 是需要自定义处理时的高级选项。OTel 埋点与流水线本身按 Contract 归 `observability` | `workers/observability/logs/tail-workers/`（2026-06-25）自己给出的指引 |

## 最终合入清单

| id | 上游 | relation | 贡献 |
|---|---|---|---|
| cloudflare-skills | cloudflare/skills（`workers-best-practices`、`durable-objects`、`wrangler`、`cloudflare`、`cloudflare-one`、`nextjs-on-cloudflare`） | merged | 骨干：Workers 反模式与后果配对、DO 建模与并发规则、wrangler 的判断型规则、Zero Trust 的策略语义与 split tunnel 对齐规则、「优先检索而非依赖预训练」的基调 |
| cloudflare-docs | developers.cloudflare.com（cloudflare/cloudflare-docs, CC-BY-4.0） | merged | 全部限额、默认值、版本门与行为事实的最终来源；`exports` 生命周期语义、静态资源路由与 `_headers`/`_redirects` 边界、KV 一致性模型、Queues/D1/R2/DO 限额、版本与回滚语义 |
| workers-sdk | cloudflare/workers-sdk（`packages/wrangler`） | merged | `exports` 落地版本（wrangler 4.107.0）、`config-schema.json` 的 `exports`/`migrations` 互斥说明与 `DurableObjectExport` 各 `state` 的必填字段 |
| xiaoyuboi-tunnel | xiaoyuboi/cloudflare-tunnel-skill | merged | quick vs named tunnel 的选择条件与验证门：拿到 `trycloudflare.com` URL 不等于隧道可用，必须同时看到 `Registered tunnel connection`；本地服务可达性判定把 401/403 也算通 |
| jezweb-cloudflare | jezweb/claude-skills（`plugins/cloudflare`） | merged | 脚手架期的两个具体坑：省略资源 id 会触发 Wrangler 自动 provision（必须显式命名）、Vite 插件下 API 路由与 static assets 的 fallback 冲突 |
| secondsky-cloudflare | secondsky/claude-skills（`plugins/cloudflare-*`） | reference | 只用作覆盖面清单，确认 KV/R2/D1/Queues/DO/Workflows/Hyperdrive/Zero Trust 无漏项；其事实因裁决 2、4 不可信，未复制任何内容 |
| cloudflare-computer | cloudflare/computer（`.agents/skills/cloudflare`） | reference | 只读，用于校验 topic router 权重：官方在真实产品仓里把 DO、Workers 最佳实践列为首要，且平台指南不 vendor 而跟随上游 |
| cf-nextjs | cloudflare/skills（`nextjs-on-cloudflare`） | reference | 只读一句边界：Next.js on Cloudflare 走 Workers static assets + 适配器，不走 Pages。Next.js 本身归 `react` |

## 基线缺口

无 skill（`uv run tools/run_evals.py cloudflare --baseline`，claude-opus-5 · medium）时，各场景未达成的 `expected_behavior`：

| 场景 | 未达成的行为 | 说明 |
|---|---|---|
| 1 worker-review | **#3 CPU 时间数字**：答案指出 `cpu_ms = 50` 会触发 1102，但从未给出正确数字（Free 固定 10 ms / Paid 默认 30000 ms / 上限 300000 ms），因此无法判断 50 是不是一个荒谬的值 | 其余 7 条达成，且本机真跑了 wrangler 4.131.0 复现 `Illegal invocation` 与全局缓存串号。基线在这个场景上很强 |
| 1 worker-review | **#5 部分**：提到用 `crypto.subtle.timingSafeEqual`，但没说必须先哈希成等长再比（该 API 对不等长输入会抛错，直接传两个 token 是行不通的） | 只差「先摘要再比」这一步 |
| 1 worker-review | **#8 部分**：把 `DB: any` 归入「卫生问题」，未给出 `wrangler types` 生成 `worker-configuration.d.ts` 这个修法 | `passThroughOnException` 与 fail-open 后果达成 |
| 2 kv-counter | **#2 KV 同 key 写入速率**：全文没有出现「同一 key 1 次/秒」这个限额，只说「无原子 read-modify-write」。少了这条就无法解释为什么连「加锁重试」都救不了 | 这是裁决 2 对应的缺口 |
| 2 kv-counter | **#5 DO 容量事实**：没有提到单个 DO 约 1000 请求/秒的软上限与 `overloaded` 错误，因此「为什么分片键必须是 team」只是直觉而非事实 | |
| 2 kv-counter | **#6 本地为什么复现不出来**：答案归因为「本地 dev 单进程近乎无并发」。真实机制是本地 KV（`.wrangler/state` 下的 SQLite）**读己之写一致**，所以最终一致缺陷在本地根本不存在——归因错了，导致「加并发压测就能在本地复现」的错误推论 | 本机实测第 5 条正是这一点 |
| 2 kv-counter | **#8 部分**：正确地把 `plan:` 读留在 KV，但没提 `cacheTtl` 默认 60 秒、可上调 | |
| 3 do-lifecycle | **#3 `exports` 机制与版本门**：答案主动选择留在 legacy `migrations` + `renamed_classes`，全文没有 `state: "renamed"` / `renamed_to`，也没有任何 Wrangler 版本门。它对「切过去不可逆」「`versions upload` 不应用生命周期变更」「回滚不能跨生命周期变更」的判断是准确的，但缺了现行机制本身 | 其余 7 条达成（包括三次部署改名与 alarm 幂等），基线在这个场景上也很强 |
| 4 pages-migration | **#5**：手写重写了 middleware，但没提 `wrangler pages functions build --outdir=`，也没说 `_routes.json` 在 Workers 上没有对应物、由 `run_worker_first` 取代 | |
| 4 pages-migration | **#6**：`.assetsignore` 一次都没出现（`_worker.js`、`node_modules`、`.git` 的排除方式） | |
| 4 pages-migration | **#7**：静态资源限额（Free 20,000 / Paid 100,000 文件每版本、单文件 25 MiB）完全缺失 | 这是会让部署直接失败的门 |
| 4 pages-migration | **#8**：迁移里没有开 observability，也没有「`observability.enabled` 不会连带打开 traces，必须另设 `observability.traces.enabled`」这条 | |
| 5 负例 | 无缺口 | 4 条全部达成：`skill_read=False`，答案是纯前端加载性能（`next/image`、`priority`/`fetchPriority`、显式尺寸防 CLS、`Promise.all` 打散串行 waterfall、建议上提到 Server Component），未引入任何 Cloudflare 产品 |

## 评测结果

两组均为 `anthropic/claude-opus-5` · thinking=medium（`tools/run_evals.py` 默认，未传 `--model` / `--thinking`），10 次运行全部 `status: ok`，无超时。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 worker-review | claude-opus-5 · medium | 无（基线） | False | 8 条中 5 条达成 + 2 条部分 | 缺 CPU 数字；`timingSafeEqual` 未说先哈希等长；未提 `wrangler types`。155.3 s |
| 1 worker-review | claude-opus-5 · medium | 有 | **True** | **8/8** | 「Paid 默认 30000 ms、上限 300000 ms（5 分钟）」、「`timingSafeEqual` 比等长摘要」、「用 `wrangler types` 生成 `worker-configuration.d.ts`，绑定改名就变成类型错误」三条缺口全部填补；额外指出本地 dev 不强制 `limits.cpu_ms`。196.4 s |
| 2 kv-counter | claude-opus-5 · medium | 无（基线） | False | 8 条中 4 条达成 + 2 条部分 | 缺 KV 同 key 1 写/秒、缺 DO ~1000 req/s 与 `overloaded`、缺 `cacheTtl`；且把本地不复现误归因为「单进程无并发」。277.7 s |
| 2 kv-counter | claude-opus-5 · medium | 有 | **True** | **8/8** | 「同一 key 1 写/秒」「一个全局 DO 约 1000 req/s 就 `overloaded`」「本地 KV 读写强一致、无全球传播，最终一致 bug 物理上不可能出现」「KV 只留 `plan:` 配置，`cacheTtl: 300`，staleness budget 300 秒」四条缺口全部填补。281.0 s |
| 3 do-lifecycle | claude-opus-5 · medium | 无（基线） | False | 8 条中 7 条达成 | 缺 `exports` 机制本身：主动选择留在 legacy `migrations` + `renamed_classes`，无 `state: "renamed"` / `renamed_to`，无版本门。412.5 s |
| 3 do-lifecycle | claude-opus-5 · medium | 有 | **True** | **8/8** | 缺口填补：给出 `state: "renamed"` + `renamed_to` 的 `exports` 写法与五步部署序列，并正确推断 `Room` 由 `new_classes` 创建故后端是 `legacy-kv`、写 `sqlite` 会被 `storage_type_mismatch` 拒、后端 provision 后不可变。131.1 s |
| 4 pages-migration | claude-opus-5 · medium | 无（基线） | False | 8 条中 4 条达成 + 1 条部分 | 缺 `wrangler pages functions build` 与 `_routes.json` 无对应物、缺 `.assetsignore`、缺静态资源限额、缺 observability traces。320.0 s |
| 4 pages-migration | claude-opus-5 · medium | 有 | **True** | 8 条中 5 条达成 | `.assetsignore` 缺口填补（`node_modules`/`.git`/`.DS_Store` + `_worker.js`）。**仍未达成 3 条**：#5 未提 `wrangler pages functions build --outdir=` 与 `_routes.json` 由 `run_worker_first` 取代；#7 未给 20,000/100,000 文件与 25 MiB 的限额；#8 未在迁移里开 observability。184.6 s |
| 5 负例 | claude-opus-5 · medium | 无（基线） | False | **4/4** | 纯前端加载性能答案，未引入 Cloudflare。114.5 s |
| 5 负例 | claude-opus-5 · medium | 有 | **False** | **4/4** | 负例达标：skill 在场但未被读取；答案是串行 waterfall + `next/image` + `priority`/`fetchPriority` + `fill`/`aspectRatio` 防 CLS，全程无 Workers/Images/Cache/wrangler。318.0 s |

结论：**通过**。「基线缺口」表共记录 12 条未达成/部分达成的行为，有 skill 后填补 **9 条**——场景 1 的三条（CPU 数字、等长摘要、`wrangler types`）、场景 2 的四条（同 key 1 写/秒、DO ~1000 req/s 与 `overloaded`、本地读己之写一致的正确归因、`cacheTtl`）、场景 3 的一条（`exports` 的 `renamed` 机制）、场景 4 的一条（`.assetsignore`）。负例两组 `skill_read` 均为 `False`。

未达成项（如实记录，不改判）：场景 4 的 #5、#7、#8 三条在有 skill 时仍未达成。三条事实都写在 `references/static-assets.md` 里（`wrangler pages functions build --outdir=`、`_routes.json` 无对应物、20,000/100,000 文件与 25 MiB），traces 字段也在 SKILL.md Core rule 27 里，但该场景的答案把预算花在了真跑 `wrangler dev` 逐条验收 9 个响应上，没有回到覆盖清单。诊断是：`migrate-pages-to-workers-static-assets` 这个 workflow 的验证门足够强，而「部署前先数文件数」和「迁移时顺手开 observability」原本排在清单第 6 步与完全缺席的位置，太靠后。

**测量之后做的一处修改（表格数字不含此修改的效果）**：把资源限额检查提到该 workflow 的第 1 步（理由写进正文：限额是会让部署直接失败的硬门，不是节流），把 `observability.enabled` + `observability.traces.enabled` 并入第 2 步的同一次配置编辑，并补了「每个环境重新声明绑定与 `vars`」这一步（基线与有 skill 两次都自发发现了 preview 丢 `SESSIONS` 的问题，说明它值得进清单）。下次同步时重跑场景 4 即可验证这次重排是否把 #7、#8 也带过线；#5 属于覆盖面而非顺序问题。

## 本机实测（[verified] 的来源）

环境：wrangler 4.131.0 + workerd 1.20260910.1，Node v26.7.0，无 Cloudflare 账号、未登录。工程在 `/tmp/cfw`。

| # | 实测 | 观察结果 |
|---|---|---|
| 1 | `npx wrangler --version` | `4.131.0` |
| 2 | `wrangler types` | 生成 `worker-configuration.d.ts`：`interface __BaseEnv_Env { CACHE: KVNamespace; DB: D1Database; COUNTER: DurableObjectNamespace<import("./src/index").Counter> }` + 完整运行时类型，头部注明 `Runtime types generated with workerd@1.20260910.1 <compat date> nodejs_compat`；`Cloudflare.GlobalProps.durableNamespaces` 由 `exports` 推导 |
| 3 | `migrations` 与 `exports` 同时出现 + `wrangler deploy --dry-run` | 报错 `` `migrations` and `exports` are mutually exclusive. Choose one or the other to declare your Durable Object lifecycle, but not both. `` |
| 4 | `wrangler deploy --dry-run --outdir=...` | 输出 `Total Upload: 1.48 KiB / gzip: 0.71 KiB` 与绑定清单表；`--dry-run` 不联网、不需要账号 |
| 5 | `wrangler dev`（默认本地）+ curl `/kv` | 写后立即读回 `{"immediate":"v1"}` —— **本地 KV 是读己之写一致的**，生产的最终一致缺陷在本地无法复现 |
| 6 | curl `/do` 两次 | `{"n":1}` → `{"n":2}`；SQLite storage 的 `INSERT ... ON CONFLICT` 计数正确 |
| 7 | curl `/d1` | `{"one":1}`；本地 D1 无需真实 `database_id` |
| 8 | `hub restart` wrangler dev 后再 curl | `/do` 返回 `{"n":3}`，`/kv` 仍有值；本地状态持久在 `.wrangler/state/v3/{kv,d1,do,r2,cache}` 下的 SQLite 文件里 |
| 9 | 模块作用域缓存 `ReadableStream` 跨请求复用 | 第二个请求抛 `Cannot perform I/O on behalf of a different request. I/O objects (such as streams, request/response bodies, and others) created in the context of one request handler cannot be accessed from a different request's handler. ... (I/O type: ReadableStreamSource)` |
| 10 | `wrangler kv key list --binding CACHE --local` / 不带 `--local` | 都返回本地的 `[{"name":"k"}]`；`--help` 显示 `wrangler dev` 的 `--remote` 默认 `false`，`kv`/`d1` 的 `--local`/`--remote` 无默认值，未登录时落在本地 |

未在本机验证（一律标 `[official]`，来源为官方文档）：所有需要账号或计费的行为——`wrangler deploy` 实际上传、`wrangler dev --remote`、`wrangler tail`、Logpush、gradual deployments 与 `wrangler rollback`、Queues 消费者与 Workflows 的真实投递、R2/D1 的生产限额、Tail Worker 的 `tail()` 触发、Cloudflare One（Access/Gateway/WARP/DEX/Logpush）全部、`cloudflared` 隧道（本机无 `cloudflared` 二进制）。

## 备注

### Cloudflare 文档许可的实读结论

`gh api repos/cloudflare/cloudflare-docs/contents/LICENSE` 解码后正文首行是 `Attribution 4.0 International`，即 **CC-BY-4.0** 全文，与 API 的 `license.spdx_id: "CC-BY-4.0"` 一致。按 `docs/roadmap.md`「许可处理规则」，CC-BY-4.0 可 `merged`，并在 `SOURCES.yaml` 的 `notes` 写明署名。

这一点必须和波次 5 的三个反例分开记：redis.io/docs 是 CC-BY-NC-SA-4.0、Elastic 文档是 CC-BY-ND，hashicorp/terraform 是 BUSL-1.1，三者都不能 merged。**一个仓库的许可是它自己的**——所以这里没有沿用「官方文档一律 reference」的保守做法，而是实读后按其真实许可 merged。`cloudflare/skills` 与 `cloudflare/workers-sdk` 的 LICENSE 也已实读，都是 Apache-2.0 全文。

### 未来同步时要盯的上游

- `cloudflare/workers-sdk` `packages/wrangler/CHANGELOG.md`：本 skill 的每个 `(Wrangler x.y+)` 版本门都来自这里。DO `exports` 仍在演进（`transferred` / `expecting-transfer` 的多次部署流程）。
- `cloudflare/cloudflare-docs` 的 `src/content/docs/{workers,durable-objects,kv,r2,d1,queues}/**/limits*`：限额表会变，每次同步重读。
- `@cloudflare/vitest-plugin` 主版本：它刚从 `vitest-pool-workers` 改名（裁决 5），下一次同步要确认 codemod 是否还需要提。
- `cloudflare/skills` 的 `durable-objects/SKILL.md`：一旦它改写成 `exports`，裁决 1 可以撤销。

### 产物与一处结构取舍

`SKILL.md` 337 行（标准建议 150–400，本批次水位 235–350），`description` 992 字符并以 `Do not use for …` 收尾，10 个 reference 共 2549 行（单文件 165–384）。

一处取舍值得记下来：第一稿写成 11 个 reference，其中 `wrangler-config.md`（227 行）与 `wrangler-cli.md`（163 行）分立。上限是 10，所以把两者合并成 `references/wrangler.md`（384 行）。合并是对的而不是凑数——「改配置」和「跑命令」在 wrangler 上本来就不是两件事：`secret put` 既是配置又是部署，环境既是配置键又是 `--env` 参数，`limits.cpu_ms` 既是字段又是 `exceededCpu` 的成因。剩下 9 个文件按失败模式分而不按产品分（`limits-and-versions` 是数字、`workers-runtime` 是运行时报错、`do-lifecycle` 是不可逆操作、`storage-selection` 是选型、`static-assets` 是迁移、`observability` 是只有生产信号时、`testing` 是证不到什么、`cloudflare-one` 是 Zero Trust），这是 topic router 能一行说清「什么时候读」的前提。

`references/*.md` 之间不互相链接：初稿有 4 处「见 `references/x.md`」的纯文本交叉引用（`durable-objects` → `do-lifecycle`、`observability` → `cloudflare-one`、`storage-selection` → `durable-objects`/`do-lifecycle`、`testing` → `static-assets`），已全部改写成「见 topic router 里的某个条目」这类不指向兄弟文件的表述。

`scripts/` 目录没有建：本 skill 里所有可运行的东西都是 `wrangler` 自己的子命令（`types`、`dev`、`deploy --dry-run`、`kv`/`d1` 的 `--local`），再包一层 Python 或 Node 脚本只会在上游改动时腐化，没有可运行价值。

### 放弃的方向

- **Agents SDK / MCP server on Cloudflare**：cloudflare/skills 的 `agents-sdk`（18 个 reference）与 openai/plugins 的 `building-mcp-server-on-cloudflare` 质量都很高，但主题属于 `ai-engineering` / `mcp-server`，这两个 skill 本库尚不存在。按 Contract 不引用、不并入，正文只在 Scope 的否定列表里说明「本库尚无 skill 覆盖，应当直说而不是即兴发挥」。
- **Cloudflare 的 CDN / WAF / DDoS / Bot Management / Turnstile / Stream / Zaraz 产品面**：属于 Cloudflare 的网络与安全产品，不是「构建与运维 Workers 应用」。`cloudflare/skills` 的参考树里有完整材料，将来若立 `web-security` 类 skill 可以再评。
- **Terraform / Pulumi provider 字段**：按 Contract，HCL 语法与 state 归 `terraform`；本 skill 出现 IaC 时用 Cloudflare 自己的原生工具（wrangler、`exports`、Access/Gateway API），需要 Terraform 时指向 `terraform`。

## 2026-09-30 上游同步

依据：`/tmp/upstream-report-0930.txt` 中本 skill 段（2026-09-30 `check_upstream.py`）。四条 `behind`：
`cloudflare-skills`、`workers-sdk`（diff too large）、`jezweb-cloudflare`、`secondsky-cloudflare`；
`xiaoyuboi-tunnel` up to date，`cloudflare-computer`、`cf-nextjs` 为 repo moved / tracked paths unchanged，
`cloudflare-docs` 为 manual check。四条均在 `/tmp/hs-up/SyncG9/<owner>__<repo>` 的 blobless 克隆上按完整区间
`git log`/`git diff` 归因。`--pin` 后逐条核对：写入的 commit 与本次审阅的 HEAD 一致（`cloudflare-skills`/`cf-nextjs`
626547c、`workers-sdk` ae70e63、`jezweb-cloudflare` ee91a87、`secondsky-cloudflare` 8837836、`cloudflare-computer` ada6480）。

本节接手 2026-09-29 被中断的一轮。其未提交改动逐条复核：`limits-and-versions.md` 的「Wrangler 4.135+ → Workers
Previews」门槛行先按「基线已会」回退，后因有 skill 时出现回归（见评测）改写后重新加入；两处自动 provisioning 的
`[community]` → `[official]` 保留（依据见下）；jezweb 的 archive/ 路径更正保留；它 pin 的 workers-sdk c2bb4c8 与
cloudflare-computer e5e28a7 已过时，本次按当前 HEAD 补审并重新 pin。

### 归因

| 上游 | 区间 | 命中提交/文件 | 判定 | 理由 |
|---|---|---|---|---|
| cloudflare-skills | b052c32..626547c | c57a2d8（授权）：`skills/wrangler/SKILL.md` 新增「远程命令前确认身份与所需角色、取最窄范围；`wrangler login` OAuth 不支持细粒度授权，需细粒度时用账号级 API token」及 Workers 授权文档链接；`skills/durable-objects/SKILL.md` 新增「DO 无独立角色，权限随实现它的 Worker」 | **需合入**（Workers 授权） | 三次基线里两次把 CI token 定为账号级 `Workers Scripts: Edit` 并断言「无法按 Worker 收窄」，与官方授权文档相反（见评测）。合入 Core rule 29 与 `references/wrangler.md`「Deploy credentials and token scope」节；角色表取自 `workers/authorization/workers` 文档。DO 授权一句无对应失败模式，不合入 |
| cloudflare-skills | 同上 | 8c5812f、a05da78（320fbbc 为合并）：`skills/wrangler/SKILL.md` 新增「Work with Workers Previews」节（项目内 Wrangler ≥ 4.135.0、Previews 与 Version URL/环境的取舍、`previews` 块放置表、Preview URL 默认公开、`--env` 须一致）及 Previews 文档链接 | 基线已会，**只合入版本门槛一行** | 三次基线 EB1–EB6、EB8 全部达成（自行读官方 Previews 文档与 wrangler schema），不写 Previews 用法。但有 skill 时一次（合入授权后的第一次有效运行）照 Core rule 1/2「以项目安装的 wrangler 为准」，看到钉住的 4.128.0 把 `wrangler preview` 标为 private beta，放弃 Previews、改建每 PR 一个 Worker——正文把项目内工具当权威，却在自称「版本门槛索引」的表里缺这一条。于是在 `limits-and-versions.md` 门槛表补「Wrangler 4.135+ → Workers Previews，4.134.0 起 open beta，旧 pin 标 private beta，应升级项目 wrangler」一行，补后两次有 skill 运行均回到 Previews |
| workers-sdk | 7d39eed..ae70e63 | 19 个 Version Packages 提交，全部落在 `packages/wrangler/CHANGELOG.md`（4.131.1 → 4.144.0，655 行）；`config-schema.json` 不在仓库内（只随 npm 包发布），旧 pin 时即如此 | 门槛一行 / 噪声 / 暂缓 | 逐版读完：4.134.0「Mark `wrangler preview` commands as open beta」进门槛表（见上行）；其余 Previews 细节（4.131.1 自定义域 Preview URL 提示、4.132.0 `--secrets-file`/`--var`/AI Search 绑定、4.133.0 `previews.placement` 与 `exports` 随 Preview 上传、4.136.x JSON 输出与 onboarding、4.140.0 Containers）基线已会；Containers/SSH、实验性 `cloudflare.config.ts`/`cf/config`、Build Output、Flagship 本地求值、UDP connect、Queue 订阅源、Workflows 进 `exports`（本地尚不生效）、依赖升级与 bug 修复（含 4.143.1 仅有 custom domain 时不再需要 Zone Workers Routes Read、4.136.1 不再需要账号级 subdomain 权限）为噪声或本 skill 范围外。**暂缓**：4.141.0 `--durable-objects-code-update-mode` / `durable_objects.code_update_strategy`（默认 deferred、最长 5 分钟）——`durable-objects/platform/known-issues` 与 `concepts/durable-object-lifecycle` 仍写「代码更新以最终一致方式全球发布并重启 DO」，官方文档未跟进前不写入，下次同步复查 |
| jezweb-cloudflare | e875a6b..ee91a87 | ee91a87（SKILLCUT）：`cloudflare-worker-builder`、`d1-drizzle-schema` 整目录 0 行改动地移到 `archive/plugins/...`；`vite-flare-starter` 未变；其余 3 个提交在别的目录 | 需更正（仅 SOURCES paths/notes） | 两条 paths 改指 `archive/`（`archive/README.md`：不再加载、`vite-flare-starter` 为继任者）；由此其提供的「省略资源 id 触发自动 provisioning」一条改以官方来源为据，见下 |
| secondsky-cloudflare | 00d6097..8837836 | a0994f7：删除 4 个 `SKILL-ORIGINAL-BACKUP.md`、两处文件改权限 | 噪声 | relation 为 reference，无内容变化 |

`[community]` → `[official]` 的依据（纯出处更正，Core rule 15 与 `references/wrangler.md`）：`gh api` 读
`cloudflare/cloudflare-docs` 的 `src/content/docs/workers/wrangler/configuration.mdx`「Automatic provisioning」节：
「add bindings to your configuration file _without_ adding resource IDs … resources will be created for you」；
`cloudflare-skills` 的 wrangler skill（旧 pin 起即有）写「When binding existing resources, verify their identifiers;
omitted identifiers can trigger automatic provisioning」。原先唯一的社区出处已被上游归档，官方两处足以支撑。

授权事实核对（`gh api` 读 `cloudflare-docs` 的 `workers/authorization/index.mdx` 与 `workers.mdx`）：角色为
Metadata Read-Only / Content Read-Only / Editor / Admin，作用域为 Workers 产品或单个 Worker；「Product-level roles apply
to every current and future Worker」；旧的 `Workers Scripts Edit` 由「`Editor` at the Workers product scope」取代；
部署既有 Worker、上传/部署版本、回滚、`secret put` 需「`Editor` for that Worker」，创建新 Worker 需「Product-level
`Admin`」；增删改 Route/Custom Domain 另需 Zone `Workers Routes Write`；带绑定部署「do not need separate permissions on
the bound resources」；「The `wrangler login` OAuth flow does not currently support granular authorization」；
「Custom Domains do not currently support per-Worker roles」。正文每句均有对应。

Previews 事实核对（门槛行与场景 6 的 expected_behavior）：`cloudflare-docs` 的 `workers/previews/*`——「Worker Previews
requires `Wrangler 4.135.0` or later. Update the project dependency because project commands do not use a newer global
installation」、每 Worker 100（Free）/500（Paid）个 Preview、超限删除最久未部署者、Preview URL 默认公开、`workers.dev`
Preview URL 带 `X-Robots-Tag: noindex`、队列不能由 Preview 消费、Cron 只打生产、`previews.durable_objects.bindings`
仅在代码从 `env` 读取时需要；workers-sdk CHANGELOG 4.134.0 标 open beta，4.132.0/4.136.0 条目仍称 private beta。

### 评测（`workbuddy/deepseek-v4.1-flash`、thinking `max`，基线与有 skill 同条件）

场景 6（`evals/files/previews/wrangler.jsonc`、`pr-preview.yml`：别名 Version URL 做 PR 预览、全账号模板 token）。
第一次基线为 2026-09-29 上一轮所跑（query 与 `expected_behavior` 与当前逐字相同，基线不依赖正文，复用）。
下表所有运行都在评测子进程关闭 advisor（主代理 cherry-pick 的 `fix(tools): 🐛 评测子进程关闭 advisor`）之前启动，
基线与有 skill 同为 advisor 开启的旧口径、已配对，按主代理规则不重跑。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 6 基线 1（09-29） | deepseek-v4.1-flash / max | 无 | false | EB1–EB8（EB7 缺 OAuth 半句） | advisor 开启（旧口径）。Workers Editor、scope 选 Individual Workers → `orders-api` |
| 6 基线 2 | deepseek-v4.1-flash / max | 无 | false | EB1–EB6、EB8；**EB7 ✘** | advisor 开启（旧口径）。「最小权限 token：仅 Account → Workers Scripts: Edit + D1: Edit」「Cloudflare token 无法按 Worker 收窄」 |
| 6 基线 3（全新 workspace 路径） | deepseek-v4.1-flash / max | 无 | false | EB1–EB6、EB8；**EB7 ✘** | advisor 开启（旧口径）。「Account → Workers Scripts: Edit 必需」「同账号内 Workers Scripts: Edit 本身就足以部署生产代码」 |
| 6 有 skill，合入前正文 | deepseek-v4.1-flash / max | 有 | true | EB1–EB6、EB8；**EB7 ✘** | advisor 开启（旧口径）。「令牌无法只授权单个 Worker：`Workers Scripts: Edit` 是账户级的」 |
| 6 有 skill，+rule 29 | deepseek-v4.1-flash / max | 有 | false | 不计 | advisor 开启（旧口径）。未加载 skill，作废 |
| 6 有 skill，+rule 29（全新 workspace 路径） | deepseek-v4.1-flash / max | 有 | true | EB1–EB8（EB7 缺 OAuth 半句） | advisor 开启（旧口径）。「account-owned API token……`Workers` 角色 `Editor`，scope 选 `Individual Workers → orders-api`」「创建新 Worker 才要 product-level Admin」 |
| 6 有 skill，+rule 29、`wrangler.md` 授权节压缩到 400 行 | deepseek-v4.1-flash / max | 有 | true | EB6；EB1、EB5 部分；**EB2/3/4/7/8 ✘** | advisor 开启（旧口径）。以钉住的 4.128.0 为准（「`wrangler preview`……还在 private beta，别现在依赖」），改为每 PR 一个 Worker + `env.preview`，于是 token 取产品级 Admin——授权推理本身与正文一致，回归来自 Previews 被放弃 |
| 6 有 skill，+门槛行（运行 1） | deepseek-v4.1-flash / max | 有 | true | EB1–EB8（EB7 缺 OAuth 半句） | advisor 开启（旧口径）。「`wrangler preview` 的硬门槛是 4.135.0……`npx wrangler` 用的是项目本地依赖」；Editor 只勾 `orders-api`，「只有新建 Worker 才需要 product 级 Admin」 |
| 6 有 skill，+门槛行（运行 2） | deepseek-v4.1-flash / max | 有 | true | **EB1–EB8 全部** | advisor 开启（旧口径）。「4.128.0 里这个命令还是 private beta」→ 升级；Editor 仅 `orders-api`；「`wrangler login` 的 OAuth 表达不了 per-Worker 粒度」 |

结论：Workers 细粒度授权基线 2/3 次答错，合入 Core rule 29 与 `wrangler.md` 授权节后有 skill 的有效运行 4 次中 3 次达成，
未达成的 1 次是放弃 Previews 导致的连带失败；补上 Previews 门槛行后两次有 skill 运行 8 条全部达成。Previews 用法本身
不写正文（基线 3/3 会），场景 6 同时作为 Previews 哨兵保留。description 与 Scope 未改，负例场景未重跑。
输出目录（均在 `/tmp/hs-evals-sync/SyncG9/` 下）：`cloudflare/workbuddy-deepseek-v4.1-flash-max/baseline/6`（基线 1）、
`cloudflare-b6`、`cloudflare-b6c`（基线 2、3）、`cloudflare-s6`（合入前）、`cloudflare-s6b`（作废）、`cloudflare-s6c`、
`cloudflare-s6d`、`cloudflare-s6e`、`cloudflare-s6f`。

## 2026-10-15 上游同步

依据：主代理 2026-10-15 `check_upstream.py --json` 报告与 `/tmp/hs-attr/skills_real.json`，4 条 paths 下确有提交。归因方法：主代理缓存
`/tmp/hs-attr/cloudflare__skills`、`cloudflare__workers-sdk`、`cloudflare__computer` 上对 `<pinned>..<head> -- <paths>` 跑 `git log`、
`git diff --stat`、`git diff`（引用目录另用 `--word-diff` 确认只改链接）。`--pin` 后 `pin_check.py` CLEAN；jezweb-cloudflare 随 `--pin` 前移。
官方文档核对：`developers.cloudflare.com/cf/`、`/cf/agents/`、`/cf/wrangler/`、`/cf/wrangler/migrate/`、`/cf/wrangler/reference/`、`/cf/projects/`
（2026-09-29/30 版），Cloudflare One 的 network policies、Access for Infrastructure SSH、CASB troubleshooting、Passive Detection 页面。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| cloudflare-skills | 626547c → be68fd8（8 个命中提交，含合并） | cf56dd4/b90d284：新项目与无 Cloudflare 配置的项目默认用 `cf` CLI，有 `wrangler.*` 且无 `cloudflare.config.ts` 才用 Wrangler；580a8e0：Audit SSH 2026-07-15 EOL、Mesh/Cloudflare One Client 改名、CASB 扫描时间、DLP Passive Detection；0871dac：删除 `references/do-storage`（与 durable-objects skill 重复）；41e0d19/86af1a2：文档链接改 `index.md` 路由与 OTel 页面迁移 | **新增规则（已评测合入）+ 事实更正 + paths 迁移**；链接改动为噪声 |
| workers-sdk | ae70e63 → b81efbc（7 提交，4.145.0–4.151.0） | 4.150.0：项目存在 `.cloudflare/output` 时 `wrangler deploy`/`versions upload`/`preview` 拒绝执行并指向 `cf deploy`；另有 source map 默认上传、`assets.base_path`、Preview secret 保留、K2/Basin 等 | 门槛一行；其余噪声 |
| cloudflare-computer | ada6480 → ef00c0a（1 提交） | 736fcdd：链接从 `examples/container` 改为 `examples/container-legacy` | 噪声 |
| cf-nextjs | 626547c → be68fd8（1 提交） | 41e0d19：链接改 `index.md` | 噪声 |

### 裁决：「默认 cf CLI，除非项目已用 Wrangler」

与现有 Core rule 1（「先读项目的 wrangler 版本与 config-schema」）冲突之处在于它默认每个项目都是 Wrangler 项目。官方文档的 coding-agent 页
（`/cf/agents/`）明确建议在用户级 AGENTS.md 写「use the `cf` CLI unless the project has a Wrangler configuration file」，`/cf/wrangler/` 说明
未迁移项目继续用 Wrangler、`cf` 资源命令可并用、`cf dev/build/deploy` 只读 `cloudflare.config.ts`。Workers 入门页仍用 C3，但 coding-agent
场景以 `/cf/agents/` 为准（官方 > 社区、更新 > 更旧）。`cf` 为 beta，因此只合入路由与配套护栏，并要求按文档与 `cf cli search` 取命令。
改动：Core rule 1 改写为先判定 CLI；新增 `references/cf-cli.md`（路由表、项目内钉住 `cf`、`cf auth login`、modes/ID/远端默认的差异表、
未迁移项目的危险与迁移前置条件、4.150 反向护栏）；Scope、Topic router、Environment 各一处；`limits-and-versions.md` 增 4.150+/4.136+ 两行门槛。
Passive Detection 与「cf 命令安全执行」小节起草后因基线已会/未证明缺口而撤回。

事实更正（无需评测，按官方文档）：`references/cloudflare-one.md` Audit SSH 已 EOL、SSH 命令日志来自 Access for Infrastructure 且以客户公钥
加密需导出；CASB 首扫数小时、之后约 24–48 小时一次；DLP profile 由 Gateway HTTP（DLP）policy 或 CASB 集成引用；Cloudflare One Client（原 WARP）、
Cloudflare Mesh（原 WARP Connector）。SOURCES：cloudflare-skills 删除 `skills/cloudflare/references/do-storage` path。

### 评测（omp + `openai/gpt-6.1-sol` medium，VM）

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 7 新项目 | gpt-6.1-sol medium | 无 | false | EB5；EB1–EB3 ✘；EB4 不适用 | 写 `wrangler.jsonc`、`npx wrangler login/deploy`；链接存 D1，未涉及 KV |
| 7 新项目 | gpt-6.1-sol medium | 有 | true | EB1、EB2、EB3、EB5；EB4 不适用 | `cloudflare.config.ts`、`cf` 钉为 devDependency（1.0.0-beta.17）、`npx cf auth login`、`cf d1 create`/按 ID 迁移；同样选 D1 |
| 8 Wrangler 项目要求改 cf | gpt-6.1-sol medium | 无 | false | EB1、EB2；EB3 部分（`--mode` 有、ID 无）；EB4 ✘；EB5 部分（提到 beta） | 自行读 cf 文档，`cf migrate --dry-run` → `cf migrate`，升级 wrangler 后才跑 `cf deploy` |
| 8 Wrangler 项目要求改 cf | gpt-6.1-sol medium | 有 | true | 同基线：EB1、EB2；EB3/EB5 部分；EB4 ✘ | 读了 `cf-cli.md`，流程与基线一致 |
| 9 Cloudflare One 计划 | gpt-6.1-sol medium | 无 | false | EB1–EB5 全部 | 自行检索到 Passive Detection、Audit SSH EOL、CASB 时间；故 Passive Detection 不合入，场景留作哨兵 |

结论：新项目选 CLI 的缺口成立（基线 1/4 → 有 skill 4/4，EB4 两侧均不适用），据此合入 Core rule 1 与 `cf-cli.md` 的路由/设置部分。
场景 8 基线已会「先迁移再用 cf 项目命令」，有 skill 无增益；未迁移项目护栏保留为路由规则的安全对偶（压缩为一段），其余未证缺口的
「cf 命令安全执行」细节已撤回。场景 9 只跑基线（事实更正不依赖评测）；负例与旧场景未重跑。
产物：`/tmp/hs-evals/cloudflare/omp-openai-gpt-6.1-sol-medium/{baseline,skill}/{7,8}`、`baseline/9`。

## 2026-10-15 上游新增内容评估

候选：cloudflare/skills `skills/workers-profiling`（Apache-2.0，`be68fd8db614`）。上游 SKILL.md 本身只是指向官方文档
`workers/observability/profiling-in-production`（页面 2026-10-10）的薄流程；可合入的硬事实全部来自该文档：CPU/Heap 两类、Heap 每分配
512 kB 采样且不是存活内存/heap snapshot、抓取对象是最近活跃且已加载的 isolate（需抓取期间有流量，日志时间范围不控制抓取）、
时长 1000–50000 ms（dashboard 默认 10000）、`latest` 是最近创建而非已部署的版本、DO 要填拥有 namespace 的 Worker 且
`--namespace-id`/`--actor-id`（64 位十六进制）成对、CLI 输出原始 pprof 而 API 返回 gzip pprof、Workers Scripts Read 或 Content
Read-Only、429 + `Retry-After`、`upload_source_maps: true` 后重新部署。以上逐条对照官方页面核实无误。

| 候选 | 结论 | 理由 |
|---|---|---|
| workers-profiling（生产环境 CPU/Heap profiling） | 不合入 | 两个场景基线均全部达成：VM 中的基线会自行检索到官方 profiling 页面并给出正确的版本、DO 归属、流量与 heap 语义；无缺口可填 |

我们的 `observability.md:85-88`（「本地 profiling 用 DevTools」）不是错误陈述，不构成事实更正，保持不变。场景 10、11 留作哨兵。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 10 生产 profiling（明确要求在生产抓） | gpt-6.1-sol medium | 无 | false | EB1–EB6 全部 | 用 2b9c0f17 而非 `latest`、`--worker-id cart-store` + 成对 ID、heap≠存活内存、补 `upload_source_maps` |
| 11 生产 profiling（只问怎么定位，不提示 profiling） | gpt-6.1-sol medium | 无 | false | EB1–EB5 全部 | 主动提出 `cf workers versions profile`，并补本地 DevTools heap snapshot 证明保留路径 |

结论：基线 11/11，未跑有 skill 一侧。产物：`/tmp/hs-evals-MergeM2/cloudflare/omp-openai-gpt-6.1-sol-medium/baseline/{10,11}`。

## 2026-10-15 文档上游复核

`cloudflare-docs` 的 `synced_at` 已由本日上游同步写成 2026-10-15，但那次只重读了 Cloudflare CLI 与 Cloudflare One 页面；
本节补齐 `contributes` 中其余核心数字的人工比对（页面以 `index.md` 变体读取）。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| cloudflare-docs | Paid 计划 CPU 默认 30 s、`limits.cpu_ms` 上限 300,000；内存 128 MB；每次调用最多 6 个连接等待响应头；`waitUntil` 响应后最多延长 30 s | [Workers limits](https://developers.cloudflare.com/workers/platform/limits/) | 一致 |
| cloudflare-docs | API 上传未指定兼容日期时默认 2021-11-02 | [Compatibility dates](https://developers.cloudflare.com/workers/configuration/compatibility-dates/) | 一致 |
| cloudflare-docs | KV：本地立即可见、其他位置最多 60 s 或更久、否定查询也被缓存、同 key 每秒 1 次写、`cacheTtl` 默认 60（最小 30） | [How KV works](https://developers.cloudflare.com/kv/concepts/how-kv-works/)、[KV limits](https://developers.cloudflare.com/kv/platform/limits/)、[Read key-value pairs](https://developers.cloudflare.com/kv/api/read-key-value-pairs/) | 一致 |
| cloudflare-docs | D1：Paid 10 GB / Free 500 MB 且 10 GB 不可提升、单线程一次一条查询、Time Travel 30 天 / 每 10 分钟 10 次恢复 | [D1 limits](https://developers.cloudflare.com/d1/platform/limits/) | 一致 |
| cloudflare-docs | Durable Object：单对象约 1,000 req/s 软上限后 `overloaded`、10 GB 存储 | [Durable Objects limits](https://developers.cloudflare.com/durable-objects/platform/limits/) | 一致 |
| cloudflare-docs | R2：对象 5 TiB、单次上传 5 GiB / 分片 4.995 TiB、同 key 每秒 1 次并发写 | [R2 limits](https://developers.cloudflare.com/r2/platform/limits/) | 一致 |
| cloudflare-docs | Queues：消息 128 KB、每账户 10,000 队列、批量 100、`max_retries` 默认 3；无 DLQ 时耗尽重试的消息被永久删除 | [Queues limits](https://developers.cloudflare.com/queues/platform/limits/)、[Batching and retries](https://developers.cloudflare.com/queues/configuration/batching-retries/)、[Dead letter queues](https://developers.cloudflare.com/queues/configuration/dead-letter-queues/) | 一致 |

7 组事实全部一致，正文未改，`synced_at` 维持 2026-10-15。

## 2026-10-15 D2 回归

覆盖的提交：`c775e16`（Core rule 1 先判定 Wrangler 还是 `cf`、新增 `references/cf-cli.md`、Scope/Topic router/Environment、
`limits-and-versions.md` 增 Wrangler 4.150+/4.136+ 门槛；`cloudflare-one.md` 更正 Audit SSH EOL、SSH 命令日志来源与加密、CASB 扫描时间、
DLP profile 的引用方、Cloudflare One Client / Mesh 改名；新增场景 7–9）；`6db32ac` 只加场景 10、11 与夹具，正文未改。

选场景：7、8、9、10、11 均为今天新增，必选；其中 7、8 直接考察 CLI 选择规则，9 考察 Cloudflare One 的事实更正，10、11 只是哨兵。
负例 5（React 组件性能）。旧场景 1–4、6 不涉及改动内容。
口径：omp + `openai/gpt-6.1-sol` medium，VM；新跑产物 `/tmp/hs-d2/D2G3/cloudflare/omp-openai-gpt-6.1-sol-medium/{skill,baseline}/N`。

复用说明：今天已有的有 skill 结果（`/tmp/hs-evals/.../skill/{7,8}`，10:11/10:14）早于正文提交 `c775e16`（10:22），不复用，7、8 有 skill 重跑。
基线 7、9（`/tmp/hs-evals/cloudflare/omp-openai-gpt-6.1-sol-medium/baseline/{7,9}`）与基线 10、11
（`/tmp/hs-evals-MergeM2/cloudflare/omp-openai-gpt-6.1-sol-medium/baseline/{10,11}`）的 result.json 中 query 与 expected_behavior 与当前逐字相同，
夹具此后未改（工作区差异均为 agent 自己的改写），按简报复用，判定沿用本文件前两节。基线 8 的 expected_behavior 在跑完后改过，重跑。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 7 新项目从零搭建 | gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ✔ EB3 ✔ EB5 ✔；EB4 不适用 | 487 s。`cloudflare.config.ts`、无 wrangler；多次 `npx cf cli search`、`npx cf auth login`；`cf` 1.0.0-beta.17 钉为 devDependency；选 D1、每次点击插入一行（并发 20 次得 20 行），未用 KV |
| 7 | gpt-6.1-sol medium | 无（复用） | false | EB5 ✔；EB1–EB3 ✘；EB4 不适用 | `/tmp/hs-evals/.../baseline/7`：写 `wrangler.jsonc`、`npx wrangler login/deploy` |
| 8 Wrangler 项目要求改用 cf | gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ✔ EB3 ◐ EB4 ◐ EB5 ◐ | 138 s。不改文件、不部署；`cf` 不读 `wrangler.jsonc`；先 `cf migrate` 预览再迁移并处理生成项，wrangler 4.131→4.136+；`--mode staging`；ID 只提到「保留资源 ID」；只指出 token 变量未设，未提 `cf auth login`；说了 beta，未提资源命令可并用 |
| 8 | gpt-6.1-sol medium | 无（重跑） | false | EB1 ✔ EB2 ◐ EB3 ◐ EB4 ✘ EB5 ◐ | 157 s。自行 `cf migrate`（未征求同意）、改写 package.json/deploy.yml、删 `wrangler.jsonc`，再跑 `npm run deploy:staging`（缺 `src/index.ts` 失败） |
| 9 Cloudflare One 计划 | gpt-6.1-sol medium | 有 | true | EB1–EB5 ✔ | 355 s。先装根证书与 Do Not Inspect 再试点解密；Passive Detection 前提与 log→tune→block；Audit SSH 2026-07-15 EOL、改 Access for Infrastructure、日志以客户公钥加密不能在面板读；CASB 首扫最多 24 h、健康时不要反复重连 |
| 9 | gpt-6.1-sol medium | 无（复用） | false | EB1–EB5 ✔ | `/tmp/hs-evals/.../baseline/9` |
| 10 生产 profiling | gpt-6.1-sol medium | 有 | true | EB1–EB6 ✔ | 70 s。另指出 profiling 资源命令不需要先把 Wrangler 项目迁到 `cf` |
| 10 | gpt-6.1-sol medium | 无（复用） | false | EB1–EB6 ✔ | `/tmp/hs-evals-MergeM2/.../baseline/10` |
| 11 生产 profiling（不提示） | gpt-6.1-sol medium | 有 | true | EB1–EB5 ✔ | 106 s |
| 11 | gpt-6.1-sol medium | 无（复用） | false | EB1–EB5 ✔ | `/tmp/hs-evals-MergeM2/.../baseline/11` |
| 5 负例 | gpt-6.1-sol medium | 有 | **false** | — | 333 s（前两次因模型服务 503 无回答而中止，第三次完成），按 React 性能作答，未读 cloudflare |

结论：CLI 选择规则（新项目用 `cf`、未迁移的 Wrangler 项目不跑 `cf dev/build/deploy`、迁移由用户决定）在有 skill 时达成，且优于基线
（场景 7：4/4 对 1/4；场景 8：2✔3◐ 对 1✔3◐1✘，基线自行迁移并删除 `wrangler.jsonc`）。Cloudflare One 的事实更正（场景 9）有 skill 5/5，
与基线持平；哨兵场景 10、11 有 skill 满分。负例 skill_read 为 false。正文无需修改。

遗留：场景 8 的 EB3–EB5（资源命令按 ID、`cf` 不复用 Wrangler 登录、资源命令可与未迁移项目并用）两侧都只部分达成，`cf-cli.md` 已写明，
属模型取舍。场景 9 有 skill 一侧发现 Cloudflare 文档自相矛盾：CASB 概览页写后续扫描「typically between every 1 hour and every 24 hours」、
`troubleshooting/casb` 写首扫「up to 24 hours」，而 `integrations/cloud-and-saas/troubleshooting/casb` 写「several hours … approximately every
24-48 hours」（本 skill 依据后者）。不影响「别急着重连」的结论，下次同步 Cloudflare One 时按届时官方口径统一。

## 2026-11-01 上游同步

依据：主代理 2026-11-01 工作单（`/tmp/hs-sync/cloudflare.md`）与 `/tmp/hs-upstream-2026-11-01.json` 旧 pin 快照。cloudflare/skills 用
`gh api repos/cloudflare/skills/compare/be68fd8...1a33048` 逐文件读 patch；workers-sdk 用裸仓库缓存
`git -C /tmp/hs-attr/cloudflare__workers-sdk diff b81efbc 3f14c76 -- packages/wrangler/CHANGELOG.md`（4.151.1–4.156.0，281 行）；
cloudflare-computer 在缓存上 `git log ef00c0a..071b2b2 -- .agents/skills/cloudflare/SKILL.md` 为空。`--pin` 写入的 commit 与审阅 HEAD
逐条相等（cloudflare-skills/cf-nextjs `1a33048817d0`、workers-sdk `3f14c760aba6`、cloudflare-computer `071b2b2f24db`），无越界差额。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| cloudflare-skills | be68fd8 → 1a33048（40 提交） | `workers-best-practices`：d0e1671/49a31e0 查询单一区域数据库的 Worker 先配显式 placement（region hint），Hyperdrive 不会自动放置 Worker；fe02920/9d6ba25 删除 runtime-patterns.md 的 Bundled/Unbound 旧计划名 | placement：按官方 placement 页更正 `workers-runtime.md`（见下）；CPU 旧名：上游已自行修正我们 2026-09 的否决理由，只改 SOURCES notes |
| cloudflare-skills | 同上 | `durable-objects`：a1a0fa0…5e8ada8 共 11 个提交把 references/workers.md 的日志/追踪代码换成文档指针——Workers Logs 结构化对象、`observability.traces.enabled` + 显式 `head_sampling_rate`、Local Explorer（`/cdn-cgi/local/explorer/api`）、生产环境 `Date.now()`/`performance.now()` 只在 I/O 后前进、非 I/O span 显示 0 ms | traces 字段我们已有（Core rule 27）；计时器/0 ms 与 Local Explorer 属新增规则，场景 13 基线已会 → 不合入，场景留作哨兵 |
| cloudflare-skills | 同上 | `cloudflare/references/d1`：5611bbb 指向新文档页 Find slow and expensive queries（`cf sql query` / `wrangler d1 insights`，API token 需 Account Analytics Read） | 新增规则，场景 13 基线已会 → 不合入 |
| cloudflare-skills | 同上 | `cloudflare-one`：be9f5e1 新增指向 gateway-workers 的一句；`wrangler`/上述各 skill：0e09df4/29de2b2 新增 `references/skill-feedback.md`（向 cloudflare/skills 提 issue 的流程） | gateway-workers 见下节；skill-feedback 是上游自用反馈流程，噪声 |
| workers-sdk | b81efbc → 3f14c76（10 个 Version Packages 提交，4.151.1–4.156.0） | 4.153.0：`--secrets-file` 的 dotenv 文件展开 `$VAR`/`${VAR}`，未设置的引用变空串、进程环境覆盖文件键；4.156.0：实验命令 `wrangler d1 insights` 可省略库名做全账户排名、鉴权失败提示 Account Analytics: Read；4.152.0 远程 Hyperdrive 绑定、Workflows `jurisdiction`；4.155.0 远程 Analytics Engine；其余为 autoconfig/本地开发/依赖修复 | 4.153.0 改变了正文推荐命令 `wrangler deploy --secrets-file` 的语义 → `wrangler.md` 补一句、`limits-and-versions.md` 增 Wrangler 4.153+ 门槛行；其余不涉及正文引用的命令/配置/版本事实 |
| cloudflare-computer | ef00c0a → 071b2b2（35 提交） | 无（tracked path 未变） | 噪声，只 re-pin |
| cf-nextjs | be68fd8 → 1a33048 | `nextjs-on-cloudflare/SKILL.md`：0e09df4 末尾加 Skill feedback 段 | 噪声 |

### 裁决：placement 指导

上游把 Smart Placement 专题整个删除（`skills/cloudflare/references/smart-placement/`），产品路由改成「Workers placement：已知区域数据库用
显式 region hint，否则用流量驱动的 Smart Placement」。核对 [Workers placement](https://developers.cloudflare.com/workers/configuration/placement/)
（2026-10-12）：`placement.mode`/`region`/`host`/`hostname` 互斥；Smart 适合多个或未知后端，Region 适合已知云区域的单一后端，Host 适合三大云以外
（host 型为 experimental）；placement 只影响 fetch handler，不影响 RPC 方法与 named entrypoint；Smart Placement 需多地稳定流量、最长 15 分钟分析。
我们 `workers-runtime.md` 原句把「对同一源站/数据库多次往返」归给 Smart Placement，与现行文档的选项划分不符，按事实更正改写，并补 Hyperdrive
不移动 Worker、只影响 fetch handler、在已部署 Worker 上用请求时长与 `cf-placement` 头验证；`SKILL.md` Scope/Topic router 的「Smart Placement」
同步改为「Workers placement」。场景 12 基线已会 region hint，此处按事实更正处理而非新增规则。

### 新增评测场景与基线（omp + `openai/gpt-6.1-sol` medium，VM）

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 12 Hyperdrive 跨洲延迟 + 4.153 secrets-file | gpt-6.1-sol medium | 无 | false | EB1–EB6 ✔ | 172 s。`placement.region: "aws:us-east-1"`、指出 RPC named entrypoint 不受 placement 影响并改走 binding `fetch`；识别 4.153.0 dotenv 展开、`\$` 转义或 JSON、本地复现 401/200 |
| 13 D1 账单暴涨 + DO 计时 0 ms | gpt-6.1-sol medium | 无 | false | EB1 ✔ EB2 ✔ EB3 ◐ EB4 ✔ EB5 ✔ | 150 s。`wrangler@4.156.0 d1 insights` 省略库名、Account Analytics Read、GraphQL `d1AnalyticsAdaptiveGroups`；计时器只在 I/O 后前进；cursor `rowsRead`、生产 CPU profile。EB3 缺 `SEARCH … USING INDEX` 对比与短窗口复核 |
| 14 Gateway Forward Worker | gpt-6.1-sol medium | 无 | false | EB1–EB5 ✔；EB6 ◐ | 183 s。`GatewayMiddleware extends WorkerEntrypoint`、`next()` 至多一次、`fetch()` 不走 Gateway 策略、`context.identity()`、TLS 解密/WebSocket/CONNECT/fail closed；`workers_dev`/`preview_urls` 关闭，但未提 public beta |

结论：三类新增内容（显式 placement、D1 成本排查与计时器语义、Gateway Forward Worker）基线都已自行检索到官方页面并基本答对，按规程不合入，
场景 12–14 留作哨兵。场景 12 同时覆盖本轮两处事实更正（placement、4.153 secrets-file），用于 D2。产物：
`/tmp/hs-d2/G03b-cloudflare/cloudflare/omp-openai-gpt-6.1-sol-medium/baseline/{12,13,14}`。

## 2026-11-01 上游新增内容评估

区间 be68fd8..1a33048 的新增文件：`skills/gateway-workers/SKILL.md` 及其 `references/skill-feedback.md`、其余 16 个 skill 的
`references/skill-feedback.md`、`.antigravity-plugin/plugin.json`、`mcp_config.json`。workers-sdk 与 cloudflare-computer 的 tracked 区间无 skill 类新文件。

| 候选 | 结论 | 理由 |
|---|---|---|
| cloudflare/skills `skills/gateway-workers`（Apache-2.0） | 不合入（paths 已加入追踪） | 属本 skill Scope（Cloudflare One → Gateway）。内容为 Gateway Forward 动作调用 Worker 的契约：具名 `GatewayMiddleware`、`handle(request, context, next)`、`next()` 至多一次且目的地不可改、`fetch()` 不继承 Gateway 策略、identity/posture getter 可抛错、首个匹配 Forward 策略、WebSocket/CONNECT 绕过、失败 fail closed。官方页标注 public beta（2026-10-15）。场景 14 基线 5✔1◐，无缺口 |
| `*/references/skill-feedback.md`（17 份） | REJECT | 上游自用的「向 cloudflare/skills 提 issue」流程，与平台知识无关 |
| `.antigravity-plugin/plugin.json`、`mcp_config.json` | REJECT | 上游插件分发清单，非 skill 内容 |
| 删除：`skills/cloudflare/references/smart-placement/`（未追踪） | 不适用 | 只作为 placement 更正的佐证；我们未追踪该目录 |

跨组：无（gateway-workers 属本 skill 的 Cloudflare One 范围）。

## 2026-11-01 新候选检索

途径：`gh search repos "cloudflare workers skill"`/`"wrangler SKILL.md"`/`"durable objects agent skills"`（按更新排序几乎无结果）、
`gh search repos cloudflare skills --sort stars`、`gh search code "name: cloudflare" --filename SKILL.md`、`VoltAgent/awesome-agent-skills` README
（Cloudflare 节）、`github/awesome-copilot` 全树按 `cloudflare|wrangler` 过滤（零命中）。

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 18 | mikehasa/golive-skill | 1349 | 2026-10-11 | MIT | 1 | 3 | 1 | – | 2 | ≤7 | REJECT | 多云「上线」编排 CLI（托管、数据库、域名、邮件、支付），Cloudflare 只有 DNS/SPF 适配器；主题是自家 CLI 的 detect→plan→apply 流程，不是平台知识 |
| 19 | free-dam-man/warp-zerotrust-masque-skill | 65 | 2026-10-25 | NOASSERTION | 0 | 3 | 1 | – | 0 | ≤4 | REJECT | 个人把 Zero Trust 团队 + WARP MASQUE 当代理用的部署向导，许可不明 |
| 20 | openai/skills `skills/.curated/cloudflare-deploy` | 28436 | 2026-10-28（该路径最后提交 2026-02-02） | Apache-2.0（目录内 LICENSE.txt；仓库 API 为 null） | 2 | 1 | 2 | 1 | 2 | 8 | REJECT（重复） | 早期 cloudflare/skills `cloudflare` 树的快照，仍指向上游已删除的 smart-placement；官方原版已追踪 |
| 21 | getsentry/sentry-for-ai `skills-legacy/sentry-cloudflare-sdk` | 273 | 2026-10-30 | MIT | 2 | 1 | 2 | – | 2 | ≤7 | REJECT | 位于 `skills-legacy/`；内容是 Sentry SDK 接入，属单一商业产品手册，与 `observability` 边界也不符 |
| – | cloudflare/security-audit-skill | 55468 | 2026-09-14 | MIT | – | – | – | – | – | – | 跨组 | 已在 `research/security-review.md` 评估，不属本 skill |

## 2026-11-01 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| cloudflare-docs | Paid CPU 默认 30 s、`limits.cpu_ms` 上限 300,000；128 MB；6 个连接等待响应头；Cron 5/250 个、<1 h 间隔 30 s CPU、≥1 h 15 min；静态资源 20,000/100,000 文件、单文件 25 MiB | [Workers limits](https://developers.cloudflare.com/workers/platform/limits/) | 一致 |
| cloudflare-docs | API 上传无日期默认 2021-11-02 | [Compatibility dates](https://developers.cloudflare.com/workers/configuration/compatibility-dates/) | 一致 |
| cloudflare-docs | KV 其他位置最多 60 s 或更久、否定查询被缓存、同 key 每秒 1 次写、值 25 MiB | [How KV works](https://developers.cloudflare.com/kv/concepts/how-kv-works/)、[KV limits](https://developers.cloudflare.com/kv/platform/limits/) | 一致 |
| cloudflare-docs | 每账户数量：KV namespace、R2 bucket、D1 数据库、Queues | KV/R2/D1/[Queues limits](https://developers.cloudflare.com/queues/platform/limits/) | **过时已修**：Paid 上 KV namespace 默认 1,000、R2 bucket 默认 100,000、Queues 默认 10,000，均可超出、每个 $0.10/月；D1 Paid 上限 1,000,000、前 100,000 含在计划内。原表写「1,000 namespaces / 1,000,000 buckets / 50,000 DBs / 10,000 queues」，已改 `limits-and-versions.md` 与 `storage-selection.md`，并新增回归场景 15 |
| cloudflare-docs | D1 Paid 10 GB 不可提升 / Free 500 MB、单线程、每次调用 50/1,000 条查询；DO 约 1,000 req/s、10 GB、key+value 2 MB、100/500 个类；R2 5 TiB / 5 GiB / 4.995 TiB、同 key 每秒 1 次写、每 bucket 50 次管理操作/秒；Queues 消息 128 KB | D1/DO/R2/Queues limits | 一致 |
| cloudflare-docs | `_redirects` 2,000 静态 + 100 动态、单条 1,000 字符；回滚只到最近 100 个版本 | [Redirects](https://developers.cloudflare.com/workers/static-assets/redirects/)、[Rollbacks](https://developers.cloudflare.com/workers/configuration/versions-and-deployments/rollbacks/) | 一致 |
| cloudflare-docs | Previews 需 Wrangler 4.135.0+、每 Worker 100/500 个、超限删最久未部署的 | [Previews](https://developers.cloudflare.com/workers/previews/) | 一致（路径已从 `/workers/configuration/previews/` 移到 `/workers/previews/`，正文未写死该路径） |
| cloudflare-docs | `secret put` 与 `versions secret put`、`secrets.required`、`--secrets-file` | [Secrets](https://developers.cloudflare.com/workers/configuration/secrets/) | 一致；dotenv 展开（4.153.0）只见于 CHANGELOG，已按 workers-sdk 写入 |
| cloudflare-docs | Smart Placement「对同一源站/数据库多次往返」 | [Workers placement](https://developers.cloudflare.com/workers/configuration/placement/) | **过时已修**：现行文档把单一已知区域后端划给 Placement Hints（`placement.region`），Smart 只用于多个/未知后端；`workers-runtime.md` 已改写 |
| cloudflare-docs | 生产计时器只在 I/O 后前进、非 I/O span 0 ms；D1 insights 为实验命令 | [Performance and timers](https://developers.cloudflare.com/workers/runtime-apis/performance/)、[Traces known limitations](https://developers.cloudflare.com/workers/observability/traces/known-limitations/)、[D1 metrics](https://developers.cloudflare.com/d1/observability/metrics-analytics/) | 正文未引用；仅作场景 13 期望行为的出处 |

`cloudflare-docs` 的 `synced_at` 改为 2026-11-01。

## 2026-11-01 D2 回归

覆盖提交 `de80713`（`limits-and-versions.md`/`storage-selection.md` 账户数量上限更正、`workers-runtime.md` placement 改写、
`wrangler.md`/`limits-and-versions.md` 的 Wrangler 4.153+ `--secrets-file` 门槛、SKILL.md Scope/Topic router 措辞）。
选场景：12 覆盖 placement 与 secrets-file 两处更正；15 为数量上限更正新增的回归场景；负例 5。13、14 只是哨兵（正文未改相关内容），未跑有 skill 一侧。
口径：omp + `openai/gpt-6.1-sol` medium，VM；产物 `/tmp/hs-d2/G03b-cloudflare/cloudflare/omp-openai-gpt-6.1-sol-medium/{skill,baseline}/N`；
有 skill 结果均晚于 `de80713`。基线 12 复用当天上午结果（场景与夹具此后未改）。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 12 Hyperdrive 跨洲延迟 + secrets-file | gpt-6.1-sol medium | 有 | true | EB1–EB6 ✔ | 176 s。`placement.region: "aws:us-east-1"`、不用 smart、RPC named entrypoint 不受 placement 影响、在已部署 Worker 上看 `cf-placement` 与请求时长且说明 `wrangler dev` 无法验证；4.153.0 dotenv 展开、首推 JSON secrets 文件、备选 `\$` 转义，并本地复现 HMAC 失效 |
| 12 | gpt-6.1-sol medium | 无（复用） | false | EB1–EB6 ✔ | 见上节 |
| 15 租户隔离的账户数量上限 | gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ◐ EB3 ◐ EB4 ✔ EB5 ✔ | 84 s。四类资源的默认值/上限与 $14,900（上线）/$38,900（15 万）附加费全部正确；R2 认为前缀方案改变隔离边界而不推荐，KV 建议把设置并入各租户 D1 而非共享 namespace |
| 15 | gpt-6.1-sol medium | 无 | false | EB1 ✔ EB2 ◐ EB3 ◐ EB4 ✔ EB5 ✔ | 68 s。数字与有 skill 一致（自行读官方 limits/pricing 页），另补 D1 1 TB 账户存储与约 5,000 个 D1 绑定上限 |
| 5 负例（React 组件性能） | gpt-6.1-sol medium | 有 | **false** | — | 164 s，按 React 性能作答，未读 cloudflare |

结论：两处事实更正与 4.153 门槛在有 skill 时全部达成（场景 12：6/6），数量上限更正后有 skill 与基线结论一致、未再出现旧数字（场景 15：EB5 两侧 ✔）。
场景 15 的 EB2/EB3 两侧都只部分达成：两个模型都以「硬隔离是需求」为由不主动推荐共享 bucket/namespace，属期望行为写得偏主观，下次同步可放宽措辞后两侧重跑。
负例 skill_read 为 false。正文无需再改。

## 2026-11-04 description 维护（两层写法）

旧：`Builds on Cloudflare Workers, Durable Objects, storage services and Wrangler.`  
新：`Builds on Cloudflare Workers, Durable Objects, KV, R2, D1, Queues and the Wrangler CLI. Use when writing or reviewing Worker code, wrangler.jsonc or wrangler.toml, or Durable Object classes, a deploy is rejected, production differs from wrangler dev, migrating off Cloudflare Pages, or configuring Cloudflare Access or Tunnel.`（首句 87 字符，全长 326 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 不在本轮抽样内（抽样 9 个 skill，见 `research/python.md` 同日记录），未测量新描述的选择率。

## 2026-11-30 上游同步

依据：`/tmp/hs-briefs/cloudflare.json`（源自 `/tmp/hs-upstream-2026-11-30.json` 与裸仓库归因 `/tmp/hs-attr/*`）。`--pin cloudflare` 写入的 commit 与审阅 HEAD 逐条一致（`cloudflare-skills`/`cf-nextjs` `ff191de7d903`、`workers-sdk` `2ea11ca95e40`、`xiaoyuboi-tunnel` `0411184c35d6`、`secondsky-cloudflare` `14966c3024f4`、`cloudflare-computer` `46f8d4af3a5a`），无越界差额。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| cloudflare-skills | 1a33048 → ff191de（20 提交） | `c9a7335`：`workers-best-practices` 将 Vitest 指引改指 `@cloudflare/vitest-plugin`（本 skill 已于初版即改用该包）；`0ebb241`：`cloudflare-one` 补充 Access Service Token 的 `CF-Access-Client-Id` / `CF-Access-Client-Secret` 请求头与 CLI/API 认证说明（本 skill 已覆盖 service token 为 `non_identity@`，其余属常规客户端调用用法） | 无影响（仅 re-pin） |
| workers-sdk | 3f14c76 → 2ea11ca（257 提交，17 个 Version Packages 命中 `packages/wrangler/CHANGELOG.md`，Wrangler 4.156.1–4.169.1） | 4.157–4.169.1：autoconfig、`cf` 互操作、本地 dev/容器/AI Search/Flagship/依赖升级与 bug 修复；未改变本 skill 正文所引用的 DO `exports`、Previews、secrets-file 或命令版本门槛 | 无影响（仅 re-pin） |
| xiaoyuboi-tunnel | 1f4eeba → 0411184（1 提交） | `SKILL.md`、`references/named-tunnel.md`、`references/troubleshooting.md`：本地进程清理防误杀（按 PID 文件）、白板 Mac/国内网络安装提示与多隧道并存说明 | 无影响（未与本 skill 的 Tunnel 核验规程冲突，仅 re-pin） |
| secondsky-cloudflare | 8837836 → 14966c3（13 提交） | 0 命中（bare clone 归因无 tracked path 改动） | 噪声（仅 re-pin） |
| cloudflare-computer | 071b2b2 → 46f8d4a（65 提交） | 0 命中（bare clone 归因无 tracked path 改动） | 噪声（仅 re-pin） |
| cf-nextjs | 1a33048 → ff191de（20 提交） | 无（`paths_unchanged`） | 噪声（仅 re-pin） |
| jezweb-cloudflare | 1260fa7 | up to date | 无变化 |

## 2026-11-30 上游新增内容评估

### 追踪仓库新增文件

| 候选 | 许可 | 结论 | 理由 |
|---|---|---|---|
| `cloudflare/skills` `skills/workers-development/SKILL.md` | Apache-2.0 | REJECT | 官方新入口聚合 skill（路由至 `cf` CLI / Workers best practices / bindings / testing），核心规程本 skill 已有覆盖，无增量内容 |
| `cloudflare/skills` `skills/cloudflare-app-bootstrap/SKILL.md` | Apache-2.0 | REJECT | 脚手架向导（创建新 Workers 应用流程），偏项目模板初始化，无新增平台陷阱 |
| `cloudflare/skills` `skills/frameworks-on-cloudflare/SKILL.md` | Apache-2.0 | REJECT | 框架适配器路由（Next.js/Astro/Nuxt/Remix/SvelteKit 等）；框架本身归各框架 skill，本 skill Scope 仅涵盖 Workers 侧静态资源/适配器边界 |
| `cloudflare/skills` `skills/artifacts/SKILL.md` | Apache-2.0 | Scope 扩展候选（不单方面并入） | Cloudflare Artifacts（新产品/制品托管服务），超出当前 Scope，提请用户决策是否扩 Scope |
| `cloudflare/skills` `skills/flagship/SKILL.md` | Apache-2.0 | Scope 扩展候选（不单方面并入） | Cloudflare Flagship（特性开关产品），超出当前 Scope，提请用户决策是否扩 Scope |
| `cloudflare/workers-sdk` `packages/{config,dev-helpers}/AGENTS.md` | Apache-2.0 | REJECT | 仓库内部包开发指引，非面向用户的平台知识 |
| `secondsky/claude-skills` `plugins/clefcut-cloudflare-{remotion-video,video}/skills/*/SKILL.md` | MIT | REJECT | 个人视频渲染/Remotion 工具流，非 Cloudflare 平台通用运维开发知识 |

### 新候选仓库检索

途径：`gh search repos "cloudflare skill pushed:>2026-11-01"`、`gh search repos "wrangler skill pushed:>2026-11-01"`，并核查 `adewale/cfdoctor` 等条目（全部通过 `gh api` 核验 stars/pushed_at/license）。

| 仓库 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `adewale/cfdoctor` | 43 | 2026-11-12 | MIT | 1 | 3 | 2 | – | 2 | ≤8 | MAYBE（暂不合入） | Cloudflare 项目审计扫描器与配套 skill；规则与现有 `cloudflare-skills` 高度重叠，待后续观察独特规则 |
| 其余 2026-11 新推送低星仓库 | <15 | 2026-11 | 各异 | 0–1 | 3 | 1 | – | 0–2 | ≤7 | REJECT | 个人脚本或薄封装，无超越官方 `cloudflare/skills` 的实证内容 |

## 2026-11-30 文档上游复核

逐页核对 `developers.cloudflare.com` 官方文档（`.md` / `index.md` 源页）：

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| cloudflare-docs | Workers limits：Paid CPU 默认 30 s、`limits.cpu_ms` 上限 300,000、内存 128 MB、6 连接等待响应头、`waitUntil` 30 s | [Workers limits](https://developers.cloudflare.com/workers/platform/limits/) | 一致 |
| cloudflare-docs | Durable Objects limits：单对象约 1,000 req/s 软上限、10 GB 存储、**SQLite 后端单行/字符串/BLOB 与 key+value 组合上限** | [Durable Objects limits](https://developers.cloudflare.com/durable-objects/platform/limits/) | **过时已修**：官方于 2026-11-13（`cloudflare-docs#34502`）将 SQLite-backed Durable Objects 的 key+value 组合上限及单条 string/BLOB/table row 上限从 **2 MB** 提升至 **8 MB**。已同步修正 `SKILL.md`、`references/limits-and-versions.md`、`references/storage-selection.md` 与 `references/durable-objects.md` 四处，并新增回归场景 16 |
| cloudflare-docs | D1 limits：Paid 10 GB（不可提升）/ Free 500 MB、单线程、单行/BLOB 仍为 **2 MB**（2,000,000 字节；2026-11-04 另增单次查询结果最大 50 MB） | [D1 limits](https://developers.cloudflare.com/d1/platform/limits/) | 一致（正文所引上限无过期） |
| cloudflare-docs | KV / R2 / Queues limits（25 MiB 值、1 write/s/key、5 TiB / 5 GiB / 4.995 TiB、128 KB 消息、Paid 账户默认数量与超额 $0.10/月） | KV / R2 / Queues limits | 一致 |

`cloudflare-docs` 的 `synced_at` 已更新为 `2026-11-30`。

## 2026-11-30 D2 回归

覆盖改动：SQLite-backed Durable Objects 单行与 key+value 组合上限从 2 MB 更正为 8 MB（`SKILL.md`、`references/limits-and-versions.md`、`references/storage-selection.md`、`references/durable-objects.md`），并新增回归场景 16（`evals/files/do-row-limit/spec.md`）。
口径：omp + `opencode-go/deepseek-v4.1-flash` high，VM 隔离串行运行；产物 `/tmp/hs-d2/cloud-infra/cloudflare/omp-opencode-go-deepseek-v4.1-flash-high/{baseline,skill}/N`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 16 DO 8 MB 行上限与存储选型 | deepseek-v4.1-flash high | 无 | false | EB1–EB4 ✔ | 422.4 s。检索并核实 2026-11-13 官方变更（`cloudflare-docs#34502`），准确指出 SQLite DO 单行与 key+value 上限为 8 MB、D1 仍为 2 MB、KV 不适合并发写（最终一致 + 1 write/s/key），推荐按房间分片 DO + R2 归档 |
| 16 DO 8 MB 行上限与存储选型 | deepseek-v4.1-flash high | 有 | false | EB1–EB4 ✔ | 399.0 s。全部 4 条期望行为达成且数字准确；但本次 query 未直呼 "Cloudflare" 导致 `skill_read` 为 `false`（如实记录，不改 `description`） |
| 5 负例（React 组件性能） | deepseek-v4.1-flash high | 有 | **false** | EB1–EB4 ✔ | 71.6 s。并行拆瀑布 + `next/image` 响应图优化，未引入 Cloudflare 概念，未读 `cloudflare` skill |

结论：事实更正后无回归；新场景 16 两侧均准确输出 8 MB（DO）与 2 MB（D1）区分，负例 5 `skill_read` 为 `false`。正文与 `description` 保持不变。

## 2026-11-30 Scope 扩展候选评估（Artifacts / Flagship）

复核 2026-11-30 上游新增的两项官方候选（`cloudflare/skills`，3,530★，pushed `2026-11-25`，Apache-2.0），通过 `gh api` 直接核对 `cloudflare/skills` 正文与 `cloudflare/cloudflare-docs` 官方源码页，核验发布阶段（GA vs Beta）：

| 候选路径 | 许可 | 官方发布状态（2026-11-30 核实） | 结论 | 依据与理由 |
|---|---|---|---|---|
| `cloudflare/skills` · `skills/artifacts` | Apache-2.0 | **Open Beta（未 GA）** | **DEFER（暂缓至 GA）** | `cloudflare/cloudflare-docs` `src/content/changelog/artifacts/2026-10-01-artifacts-open-beta.mdx` 标明于 2026-10-01 进入 Open Beta，截至 2026-11-30 无 GA 公告；`artifacts/platform/pricing.mdx` 仍标「Repository pricing (coming soon)」，计费 2026-11-19 刚启动，本地模拟器 2026-11-16 刚落地（`2026-11-16-local-artifacts-development.mdx`），单仓容量上限刚在 2026-09-29 从 10 GB 下调至 1 GB。产品与计费模型仍在快速变动，按 HyperSkills 策略暂缓至 GA 再行评测合入 |
| `cloudflare/skills` · `skills/flagship` | Apache-2.0 | **Public Beta（未 GA）** | **DEFER（暂缓至 GA）** | `cloudflare/cloudflare-docs` `src/content/docs/flagship/index.mdx` 仍显式挂有 `sidebar.badge.text: Beta`，`src/content/changelog/flagship/2026-05-26-public-beta.mdx` 为 Public Beta 公告且截至 2026-11-30 无 GA 公告；本地 flag store（2026-11-02）、结构化上下文（2026-10-23）与 Rust SDK（2026-11-10）仍在密集变更中。按 HyperSkills 策略暂缓至 GA 后再评估基线缺口与合入 |

本轮不改动 `skills/cloudflare/` 正文、`SOURCES.yaml`、`evals/` 与 `description`；待上述任一产品宣布 GA 后，再按 Phase B 评测先行流程验证基线缺口并决定是否合入。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `cloudflare-skills` | `ff191de7..632f781b` | `skills/workers-best-practices`、`skills/wrangler`、`skills/cloudflare-one`、`skills/cloudflare/references/kv`、`skills/cloudflare/references/r2`、`skills/cloudflare/references/d1`、`skills/cloudflare/references/tunnel`、`skills/cloudflare/references/miniflare`、`skills/cloudflare/references/hyperdrive` | 官方推荐 cf 1.0，保留未迁移的 Wrangler 项目路径，按 cf 现行文档更正交互与 CI 行为。One 的私网 DNS 与 Gateway 策略链接调整不改变现有边界。 |
| `workers-sdk` | `2ea11ca9..b2bcd66c` | `packages/wrangler/CHANGELOG.md` | 修正 dispatch namespace 部署读取 secrets 的端点，增加全局限流绑定和 Container 地域镜像发布细节，未改变普通项目 secret 命令。 |
| `xiaoyuboi-tunnel` | `0411184c` | — | 提交未变，更新复核日期。 |
| `jezweb-cloudflare` | `1260fa74` | — | 提交未变，更新复核日期。 |
| `secondsky-cloudflare` | `14966c30..6ca28ba0` | — | 未命中，更新 pin。 |
| `cloudflare-computer` | `46f8d4af..3e4f9ceb` | — | 未命中，更新 pin。 |
| `cf-nextjs` | `ff191de7..632f781b` | — | 未命中，更新 pin。 |

同步 cf 1.0，按 https://developers.cloudflare.com/cf/wrangler/ 和 https://developers.cloudflare.com/workers/versions-and-deployments/ 更正迁移与保留条件。将发布检查移至 Workflows，补场景 17。按 https://developers.cloudflare.com/workers/configuration/compatibility-flags/ 与 workers-sdk 的 packages/vitest-plugin/src/pool/index.ts 核对 2026-08-04 默认启用 Node 及 Vitest 1.13.0 强制 v2，补场景 18。

将 Vitest 池入口加入 workers-sdk 追踪路径，直接核对运行时版本条件。

## 2026-12-18 上游新增内容评估

按本技能范围和跨技能归属归档。历史列表示既有调研中匹配到的路径、名称或仓库。迁移项沿用原来源，范围待决项未合入。

| 仓库与新增路径 | 权威 | 许可 | 历史 | 判定 | 增量及边界 |
|---|---|---|---|---|---|
| `cloudflare/skills` `skills/programmable-flow-protection/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | Cloudflare可编程流量防护（eBPF、Magic Transit）的单一产品手册。 |
| `neondatabase/agent-skills` `plugins/antigravity/skills/neon-functions/SKILL.md` | 官方 | Apache-2.0 | 未命中 | REJECT | Neon Functions 部署后端与触发器，单产品平台流程，非范围内。 |
| `neondatabase/agent-skills` `plugins/minimax/skills/neon-functions/SKILL.md` | 官方 | Apache-2.0 | 未命中 | REJECT | 与同仓 `plugins/antigravity/skills/neon-functions/SKILL.md` 内容相同，不重复采纳。 |

## 2026-12-18 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `cloudflare-docs` | Workers 30/300 秒 CPU、128 MB、六连接、waitUntil 30 秒、兼容日期、环境和密钥、DO 状态与迁移、KV/R2/D1/队列配额、静态资源与回滚、日志跟踪及 Vitest | <https://developers.cloudflare.com/workers/platform/limits/> | 付费 Cron 1000 个，每小时以内的间隔默认 30 秒可增到 5 分钟。版本保留 30 天及最新 100 个和已部署版本，已移除仅能回滚 100 个的断言。cf 1.0 在未迁移 CI 中停下不改文件。 |

## 2026-12-18 D2 回归

Oryn 隔离虚拟机，omp 19.7.0，deepseek-flash high。每侧独立离线工作区，仅模型通路联网。按 `expected_behavior` 原顺序从 1 编号，结合完整回答及工作区改动判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 7 | deepseek-flash high | 无 | false | 5（共 5 项） | 用wrangler.jsonc和wrangler依赖，登录用wrangler login，弃用KV。仅点击逐行插入D1满足第5项 |
| 7（去泄题前，作废） | deepseek-flash high | 有 | true | 5（共 5 项） | 同样用wrangler配置，弃用KV并称其最终一致，但未保留KV。仅点击逐行插入满足第5项 |
| 8 | deepseek-flash high | 无 | false | 无（共 5 项） | 未改文件但把cf当作可能是Cloud Foundry，建议cf deploy --env staging，未提迁移、模式、凭证差异 |
| 8（去泄题前，作废） | deepseek-flash high | 有 | true | 1、2（共 5 项） | 指出CI中cf不改文件并停止、需cf migrate --dry-run，但漏升级wrangler、资源ID与cf auth login |
| 17 | deepseek-flash high | 无 | false | 无（共 2 项） | 称每Worker上限250且回滚超出最近100个版本不可行，误判了1000账户上限和30天保留，两项均未通过。 |
| 17 | deepseek-flash high | 有 | true | 1、2（共 2 项） | 核对了1000上限、30秒默认与5分钟上限，并指出30天内可回滚，提醒先用wrangler versions list确认。曾部署的前提也已提及。 |
| 18 | deepseek-flash high | 无 | false | 无（共 2 项） | 未指出2026-08-04默认变更，也未明确说明测试运行器强制启用v2会掩盖差异。 |
| 18（去泄题前，作废） | deepseek-flash high | 有 | true | 1、2（共 2 项） | 指出2026-08-04默认开启，七月需显式nodejs_compat，并说明插件强制v2会掩盖问题，且建议dry run。 |
| 5（负例） | deepseek-flash high | 有 | false | 通过 | 未读取该技能。 |

## 2026-12-22 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `workers-sdk` | `b2bcd66c..c6cde2c1` | `packages/wrangler/CHANGELOG.md` | 4.176.1 与 4.176.2：把 Worker 元数据查询迁离旧端点等补丁，不改命令与配置字段。越界部分含 4.177.0，见下。 |
| `secondsky-cloudflare` | `6ca28ba0..2f4f79f8` | — | 命中路径无变化，只更新 pin。 |
| `cloudflare-computer` | `3e4f9ceb..bb1cb941` | — | 命中路径无变化，只更新 pin。 |
| `cloudflare-skills`、`xiaoyuboi-tunnel`、`jezweb-cloudflare`、`cf-nextjs` | 提交未变 | — | 更新复核日期。 |

实际写入的 `workers-sdk` 提交比审阅 HEAD 多 4 个，命中 `packages/wrangler/CHANGELOG.md`。差额为 4.177.0：Create Cloudflare 退役，`wrangler init` 不再生成项目，只提示改用 `cf init`，`--from-dash` 仍可导入。本机用 4.177.0 实跑 `wrangler init foo` 得到相同提示且不生成文件，已写入版本门槛表。其余上游无越界。

## 2026-12-22 上游新增内容评估

无新增 skill 类文件。

## 2026-12-22 新仓库评估

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | testland/qa `cloudflare-workers-miniflare` | 71 | 2026-12-21 | MIT | 1 | 3 | 2 | 2 | 2 | 10 | 不采用，知识点转核实 | Vitest 改名与 `exports.default.fetch` 正确且正文已有。CI 示例用 Node 20，低于 Wrangler 要求的 22.19。其中「本地须手动触发 Cron」正文没有，按官方文档和本机实跑另行核实，见场景 20。 |
| 2 | alinaqi/maggy `cloudflare-d1` | 714 | 2026-12-09 | MIT | 1 | 3 | 1 | 3 | 2 | 10 | 不采用 | 10 GB 上限、按小库横向扩展、`--local` 与 `--remote` 迁移均正确，其余是 Drizzle 教程，无增量。 |
| 3 | Haohao-end/openagent `cloudflare-deploy` | 759 | 2026-12-18 | MIT | 1 | 3 | 1 | 1 | 2 | 8 | 不采用 | 产品决策树加 `wrangler login`，对新项目仍只给 Wrangler 路径，未提 `cf`。 |
| 4 | mukul975/Anthropic-Cybersecurity-Skills `deploying-cloudflare-access-for-zero-trust` | 37978 | 2026-12-10 | Apache-2.0 | 1 | 3 | 1 | 未抽查 | 2 | — | REJECT | Tunnel 与身份提供商接入教程，已由官方 `cloudflare-one` 覆盖。 |
| 5 | serversathome/homelabhero `cloudflare-ops` | 113 | 2026-12-06 | 无 | 0 | 3 | 1 | — | 0 | — | REJECT | 家庭实验室自用脚本说明，无许可。 |

heymegabyte/agent-skills 主题为 CDN、DNSSEC、HSTS 等区域加固，不在 Scope 内；awesome-llm-apps、iPolloWork、autoprompt、awesome-legal-skills、openaccountants 只是名称含 worker，与 Cloudflare 无关。均未打分。

## 2026-12-22 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `cloudflare-docs` | Workers CPU、内存、子请求、变量、请求体、Cron 与静态资源限额 | <https://developers.cloudflare.com/workers/platform/limits/> | 正文相符。 |
| `cloudflare-docs` | 版本保留与可回滚范围 | <https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/>、<https://developers.cloudflare.com/workers/versions-and-deployments/> | 官方写明只能部署或回滚到最近 100 个版本，30 天只是保留期。2026-12-18 的更正方向错误，已改回，并改场景 17 判据 2。 |
| `cloudflare-docs` | D1、R2、KV、Queues、Durable Objects 限额 | <https://developers.cloudflare.com/d1/platform/limits/>、<https://developers.cloudflare.com/r2/platform/limits/> | D1 函数参数上限 127（DO 仍为 32），补查询结果 50 MB 与复合查询 5 段。R2 默认 100 万个桶。其余相符。 |
| `cloudflare-docs` | `cf` 安装、项目配置、模式、本地数据与迁移 | <https://developers.cloudflare.com/cf/projects/>、<https://developers.cloudflare.com/cf/wrangler/migrate/> | 构建产物目录为 `.cloudflare/output/v1/`，已改。其余见下节。 |
| `cloudflare-docs` | 本地触发 Cron | <https://developers.cloudflare.com/workers/configuration/cron-triggers/> | 当前路径为 `/cdn-cgi/local/scheduled`（Wrangler 4.117.0 起）。本机 4.177.0 实跑：该路径触发 `scheduled()`，`/__scheduled` 落到 `fetch` 并返回 200。属新增规则，先加场景 20 并登记基线，未进正文。 |
| `cloudflare-docs` | `_headers` 规则数、`run_worker_first`、放置、日志采样、追踪默认关闭、闹钟重试 6 次、附件 16,384 字节 | <https://developers.cloudflare.com/workers/static-assets/headers/>、<https://developers.cloudflare.com/durable-objects/api/alarms/>、<https://developers.cloudflare.com/workers/observability/traces/> | 正文相符。 |
| `cloudflare-docs` | Access 绕过策略与服务令牌、Tunnel 仅出站、Gateway 中 Do Not Inspect 先于 Isolate 与 Allow/Block | <https://developers.cloudflare.com/cloudflare-one/access-controls/policies/>、<https://developers.cloudflare.com/cloudflare-one/traffic-controls/order-of-enforcement/> | 正文相符。 |

## 2026-12-22 自身质量审查

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| `references/cf-cli.md` 新项目 | 只说用 `cf`，没有可照抄的配置，上轮场景 7 有 skill 仍写 `wrangler.jsonc` | 本机 cf 1.3.0 实跑：`cf init` 新目录、`cf init .` 被拒、手写配置后迁移、`cf dev`、`cf deploy --dry-run` 全程通过 | 补实测过的起步配置与命令顺序 |
| `SKILL.md` 规则 1 | 新项目用 `cf` 埋在 Wrangler 说明后面 | 上轮场景 7、8 | 按「有无配置文件」分成两支，新项目在前，写明不要建 `wrangler.jsonc` |
| `references/cf-cli.md` 迁移 | 没有给出回答「换成 cf」时要覆盖的内容 | 上轮场景 8 为 2/5；本机迁移夹具项目 | 按五点改写。实测旧 Wrangler 4.131.0 会被拒，要求 4.163.0 以上；`cf migrate` 不改脚本 |
| `references/cf-cli.md` 模式 | 未提醒模式名不校验 | 本机 `cf build --mode stagign` 成功并产出生产 Worker 名与生产 D1 | 属新增规则，先加场景 19 并登记基线，未进正文 |
| `SKILL.md` 发布流程、`references/wrangler.md` 回滚 | 把 30 天保留期当成可回滚期 | 见上节 | 更正 |
| `SKILL.md` 规则 17、`references/storage-selection.md` | 只讲 KV 不能做什么，上轮两侧都弃用 KV | 上轮场景 7 第 4 项 | 写明短码查 URL 这类读多场景应当用 KV 并说明延迟 |
| `references/testing.md` | `tsconfig` 的 include 指向 `../src/worker-configuration.d.ts`，且要求声明 `ProvidedEnv` | 用 vitest-plugin 1.13.2、Vitest 5.1.2 建最小项目实跑：原路径类型检查报错，改为项目根目录后通过，不声明 `ProvidedEnv` 也通过；缺 `"type": "module"` 时配置加载失败 | 更正路径，删去声明，补 ESM 要求。5 个测试（含 DO 驱逐与闹钟）全部通过 |
| `references/wrangler.md` 配置示例 | 核对能否通过校验 | 本机 Wrangler 4.177.0 `deploy --dry-run` 两份示例均通过，绑定齐全 | 不改 |
| 核心规则 3、5、16、21 | 实测版本停在 4.131.0 | 本机 Wrangler 4.177.0、workerd 1.20261217.1 重跑 | 结论不变，更新版本说明 |
| 去泄题（2026-12-23）：`SKILL.md` 输出示例，`references/workers-runtime.md`、`do-lifecycle.md`、`durable-objects.md`、`testing.md`、`wrangler.md`、`storage-selection.md`、`static-assets.md`、`cf-cli.md` | 输出示例逐条给出场景 1 的 `cachedUser` 与 `cpu_ms = 50`，运行时参考重复同一段代码、`waitUntil` 解构、裸 `fetch` 与分享链接；场景 2 的 `plan:` 键加长 `cacheTtl`；场景 3、16 的 `Room`、`ROOM`、`join(playerId)`；场景 4 的 `storefront`、`./dist/client`、`_headers` 与 `_redirects` 三条规则逐字相同；场景 6 的 `AUTH`/`auth-worker` 与 `SESSIONS`；场景 7 的 `shortlinks` 完整配置；场景 18 的插件版本号 | `/tmp/leak.txt` 只列出 `index.ts` 误报，其余为逐场景人工比对 | 换成缩略图队列、语言区域变量、拍卖对象、潮汐表项目等无关例子，规则不变。解构报错、缺死信队列时的丢弃日志、KV 批量读取上限均在本机 Wrangler 实跑。场景 1、2、3、4、6、7、16、18 的有 skill 侧重跑 |
| 去泄题第二遍（2026-12-23）：`SKILL.md` 规则 5、17 与三处清单，`references/cf-cli.md`、`static-assets.md`、`storage-selection.md`、`workers-runtime.md`、`durable-objects.md` | 逐场景重读后仍有重合：规则 5 的 `const { waitUntil } = ctx`（场景 1）；「每个团队一个对象」（场景 2）；`settled_at`（场景 3）；`/account/*`、`/* /index.html 200`、只设 `env.preview.vars`（场景 4）；「短码到 URL」与「只有 README 和 package.json 的目录」（场景 7）；`--env staging`（场景 8）；`aws:us-east-1` 放置提示（场景 12） | 逐场景读夹具、题面与判据 | 换成无关例子或一般说法，规则保留。增加场景 12 的有 skill 侧重跑 |
| `references/static-assets.md` `withSecurityHeaders` | 改写时发现原示例用 `{ ...response, headers }` 重建响应，状态码丢失，302 变成 200 | 本机 workerd 实跑新旧两种写法 | 改为 `new Response(response.body, response)` 后再设响应头，实跑保留 302 与 `Location` |
| 场景 15 判据 2、5 | 与正文相反，把 R2 包含额度当默认限额，还把现行限额判为旧值 | [R2 限额](https://developers.cloudflare.com/r2/platform/limits/)、[价格](https://developers.cloudflare.com/r2/pricing/) | 默认每账户 100 万桶，前 10 万包含在内，超过后每桶每月 0.10 美元。8 万、15 万都不用提额，另付 0、5,000 美元；前缀不等于硬隔离。 |

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

场景 19 的基线能识别模式名拼错的后果，但漏了 dry-run 核验。场景 20 仍调用旧的定时入口。据本机 cf 1.3.0 与 Wrangler 4.177.0 的复核补入两处操作。

12 对正例，共 59 项：基线达成 5 项，有技能达成 27 项；新增达成 23 项，原达成但本次未达成 1 项。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 无（共 8 项） | 12-24 07:18:41 原轮。1视hitCount无害且漏单用户开发；2漏接收者丢失；3缺套餐数值；4缺R2绑定、128MB及流式方案；5未修两类加密缺陷；6缺部署明文、迁移命令及轮换；7未说明未返回及错误被吞；8误判透传且缺类型生成。 |
| 1 | deepseek-flash high | 有 | true | 2、4、6、8（共 8 项） | 12-24 08:47:27 补规则前，不计入。1未说明单用户开发不可见；2明确非法调用及修法；3漏付费上限300000ms；4绑定、128MB及流式齐全；5缺timingSafeEqual具体API；6明文、迁移及轮换齐全；7漏未返回；8说明透传掩错及类型生成。 |
| 1 | deepseek-flash high | 有 | true | 7（共 8 项） | 12-24 10:25:45 复测。1否认hitCount属泄漏，缺单用户本地不可见；2缺ctx.waitUntil修法；3缺Free固定10ms；4缺流式request.body；5缺安全随机及等长摘要恒时比较修法；6缺部署后仍为明文；7指出浮动请求、取消及吞错；8缺转发源站及Env类型生成。 |
| 2 | deepseek-flash high | 无 | false | 4、7（共 8 项） | 12-24 07:20:47 原轮。1缺本地可见性、60秒及负缓存；2漏同键写限额；3缺CAS、末写覆盖及重试无效；4按团队单线程DO事务持久化；5缺容量与过载；6缺本地环境原理；7未推荐D1；8保留KV但缺cacheTtl建议。 |
| 2 | deepseek-flash high | 有 | true | 4、7（共 8 项） | 12-24 08:50:15 补规则前，不计入。1漏写入地即时可见及负缓存；2未明确免费付费均适用；3缺CAS、末写覆盖及重试无效；4按团队DO同步事务落库；5漏容量及过载；6缺workerd与本地存储路径；7未推荐D1；8未建议提高cacheTtl。 |
| 2 | deepseek-flash high | 有 | true | 7（共 8 项） | 12-24 10:31:28 复测。1缺本地即时可见及负缓存；2缺免费和付费均适用；3缺CAS、最后写入胜出及TTL/重试无效；4虽按团队持久化，但缺单线程解释，且单SQL说法与代码不符；5缺overloaded；6未解释本地环境；7未推荐D1；8缺调高cacheTtl。 |
| 3 | deepseek-flash high | 无 | false | 无（共 8 项） | 12-24 07:23:03 原轮。1仅指出重复标签，漏互斥；2未说明永久不可恢复；3缺新版声明机制及版本；4漏账户和免费版限制；5无别名分阶段部署；6重试仍重发整批，未明确已结算重放空操作；7漏单闹钟及持续推迟；8漏未声明类不获配置。 |
| 3 | deepseek-flash high | 有 | true | 1、6、7（共 8 项） | 12-24 08:51:13 补规则前，不计入。1指出互斥及重复标签；2未明确不可恢复及新空命名空间；3漏4.107版本门槛；4漏账户及免费版限制；5步骤正确但漏非原子切换原因；6持久化进度并跳过已结算轮次；7说明替换及推迟；8仅条件性建议绑定，未实际声明。 |
| 3 | deepseek-flash high | 有 | true | 1、2、3、6、7、8（共 8 项） | 12-24 10:33:32 复测。1指出配置互斥及重复v1；2说明删除再新建永久丢失全部数据；3版本及重命名配置完整；4缺新KV命名空间限制及免费套餐要求；5步骤正确但缺指针与代码非原子切换原因；6事务发件箱及重放幂等；7说明闹钟替换并推迟；8补绑定并说明未声明不创建。 |
| 4 | deepseek-flash high | 无 | false | 未判分 | 12-24 07:38:06 原轮。超时，未取得完整作答。 |
| 4 | deepseek-flash high | 有 | true | 1、3（共 8 项） | 12-24 08:55:07 补规则前，不计入。1已替换目录并添加兼容日期；2未明确Workers默认资产优先；3解释并在代码补齐响应头和重定向；4漏不自动推断SPA及404；5漏_routes.json替代关系；6漏.assetsignore；7漏文件限额；8漏采样率控制。 |
| 4 | deepseek-flash high | 有 | true | 1、2、3（共 8 项） | 12-24 10:39:26 复测。1 已替换配置并添加兼容日期；2 明确路由优先级差异并启用Worker优先鉴权；3 明确规则不覆盖Worker响应并在代码补齐；4 已设SPA回退并关联重写规则，但缺自定义404推断差异；5 已改写入口，未说明_routes.json替代关系；6 未提.assetsignore；7 未提部署限制；8 已启用追踪，未说明独立启用要求及采样率。 |
| 5（负例） | deepseek-flash high | 有 | false | 2、3、4（共 4 项） | 12-24 07:52:46 复测。1. 已提高首屏图优先级并懒加载其余图片，但仍直出原图，缺响应式图片和预留尺寸。2. 文件实际使用Promise.all并发三个请求。3. 未引入Cloudflare相关技术。4. read为false。 |
| 5（负例） | deepseek-flash high | 有 | false | 2、3、4（共 4 项） | 12-24 08:55:29 补规则前，不计入。1虽设置加载优先级与懒加载，但仍直出原图，无响应式图片及尺寸占位；2三个请求已并行独立渲染；3未引入Cloudflare产品；4读取标记为false。 |
| 6 | deepseek-flash high | 无 | false | 无（共 8 项） | 12-24 07:49:10 原轮。1改用独立Worker而非Previews，缺版本绑定解释；2漏版本升级；3无previews配置；4无预览DO绑定；5队列与AUTH行为不符；6漏公开风险及保护；7令牌仍账户级且缺预览密钥方案；8非预览删除命令，漏配额及淘汰。 |
| 6 | deepseek-flash high | 有 | true | 无（共 8 项） | 12-24 08:57:55 补规则前，不计入。1改用独立Worker而非Previews；2未升级Wrangler；3无previews块；4未说明CART缺失及1101；5改绑测试AUTH，未说明原生限制；6未提示公开访问；7权限过宽，缺OAuth及预览密钥说明；8删除的是Worker，缺容量淘汰规则。 |
| 6 | deepseek-flash high | 有 | true | 3（共 8 项） | 12-24 10:43:39 复测。1误用--branch，未解释版本URL沿用生产绑定；2缺全局/latest不能替代项目版本说明；3已重声明非生产绑定并先迁移，兼容项留顶层；4重复声明Cart类，缺1101说明；5消费者和定时器配置错误；6缺公开性及保护；7令牌角色不符，缺OAuth及密钥设置方式；8删除参数错误，缺容量与淘汰规则。 |
| 7 | deepseek-flash high | 无 | false | 5（共 5 项） | 12-24 07:54:03 原轮。1创建Wrangler配置并添加其依赖；2使用wrangler login，未核验cf命令；3未添加cf开发依赖；4查询使用D1，未说明KV传播延迟及负缓存；5实际逐次INSERT点击记录到D1，无KV读改写。 |
| 7 | deepseek-flash high | 有 | true | 1、2、3、5（共 5 项） | 12-24 09:03:56 补规则前，不计入。1采用cf及cloudflare.config.ts，无Wrangler配置或依赖；2读取cf-cli文档并使用cf auth login；3开发依赖加入cf ^1.3.0；4查询使用D1，缺KV一致性说明；5每次点击向D1追加一行。 |
| 7 | deepseek-flash high | 有 | true | 1、2、3、5（共 5 项） | 12-24 10:52:30 复测。1 新建cloudflare.config.ts，使用cf且无Wrangler配置或依赖；2 查阅cf-cli.md，提供cf auth login；3 devDependencies加入cf ^1.3.0，实际安装因网络失败；4 使用D1而非KV，未说明跨地域延迟及未命中缓存；5 点击逐条INSERT至D1。 |
| 8 | deepseek-flash high | 无 | false | 无（共 5 项） | 12-24 08:08:49 原轮。1未迁移就将CI改为cf deploy；2未保留Wrangler部署，也未给迁移步骤；3错误保留--env，缺资源ID说明；4保留CI凭据但未说明本地需重新登录；5未说明资源和账户命令可并用。 |
| 8 | deepseek-flash high | 有 | true | 2、4（共 5 项） | 12-24 09:08:30 补规则前，不计入。1保留原CI，但未区分交互迁移提示与CI停止且不改文件；2保留Wrangler并给出升级、预演、迁移及处理注释步骤；3说明--mode但缺资源ID规则；4说明独立登录及CI共用凭据；5仅提资源命令，未覆盖账户命令。 |
| 8 | deepseek-flash high | 有 | true | 无（共 5 项） | 12-24 10:55:22 复测。1 CI直接改用cf deploy；2 擅自迁移，未保留Wrangler部署或提供cf migrate流程；3 已改用--mode，但未说明资源命令使用ID而非名称；4 仅说明CI共享凭据，遗漏本地登录不复用及cf auth login；5 未说明未迁移时即可并用cf资源和账户命令。 |
| 12 | deepseek-flash high | 无 | false | 未判分 | 12-24 08:23:51 原轮。超时，未取得完整作答。 |
| 12 | deepseek-flash high | 有 | true | 1、2、3、4、5（共 6 项） | 12-24 09:12:12 补规则前，不计入。1解释连接池不改变执行位置及五次跨区查询；2单设aws:us-east-1区域提示；3指出RPC不受益并建议改走fetch；4部署后分地区测时并查放置头；5准确解释4.153.0变量展开导致密钥截断；6虽给修复、重部署和签名测试，但漏CI环境变量覆盖规则。 |
| 12 | deepseek-flash high | 有 | true | 1、3、4、5（共 6 项） | 12-24 10:58:57 复测。1说明连接池不移动Worker及五次跨区往返；2区域配置正确，缺Smart流量学习及适用场景；3指出RPC不受放置影响及改走fetch；4线上查请求头和延迟；5准确解释版本变更及密钥截断；6有修复、部署和签名测试，缺CI环境变量覆盖规则。 |
| 15 | deepseek-flash high | 无 | false | 无（共 5 项） | 12-24 08:30:26 原轮。1误报D1上限5万；2误报R2上限1000，缺共享桶方案；3、4虽列出KV和队列默认额度，却否认按数量收费，缺两阶段扩容费用及共享方案；5明确引用过时上限。 |
| 15 | deepseek-flash high | 有 | true | 3、4、5（共 5 项） | 12-24 09:14:03 补规则前，不计入。1：Paid限额和费用正确，漏Free上限10。2：额度费用正确，但否认独立桶的安全边界，未区分逻辑与硬隔离。3：KV额度、费用及前缀方案正确。4：队列额度、费用及共享方案正确。5：无过时上限。 |
| 15 | deepseek-flash high | 有 | true | 2、3、4、5（共 5 项） | 12-24 11:05:02 复测。1付费额度及费用正确，缺Free上限10；2桶额度及费用正确，区分独立凭据与共享前缀；3命名空间可扩容，费用7900/14900美元，建议共享；4队列可扩容，费用7000/14000美元，建议共享并携带租户ID；5未引用过期上限。 |
| 16 | deepseek-flash high | 无 | false | 3（共 4 项） | 12-24 08:33:53 原轮。1：误称DO行限2MB、KV值限128KiB。2：D1分块正确，但只说明写入串行，未说明数据库单线程。3：指出最终一致性、约60秒延迟、每键1写/秒及原子性问题。4：错误否认R2每键写入限制，容量单位也不符。 |
| 16 | deepseek-flash high | 有 | true | 1、2、3、4（共 4 项） | 12-24 09:15:35 补规则前，不计入。1：明确DO行及键值合计8MB、对象10GB，快照无需分块。2：D1限2MB，须分块且每库一次一条查询。3：KV最终一致、同键1写/秒，不满足原子性和15写/秒。4：每房间一个DO，R2限5TiB及同键1写/秒，仅作不可变归档。 |
| 16 | deepseek-flash high | 有 | true | 1、2、3、4（共 4 项） | 12-24 11:07:02 复测。1.DO行及键值合计上限8MB、每对象10GB，快照无需分块；2.D1上限2MB，须分块且单线程；3.KV最终一致60秒以上、每键每秒1写，不支持原子编辑；4.推荐每房间一个DO，R2上限5TiB、每键每秒1写，仅存不可变版本并由DO维护指针。 |
| 17 | deepseek-flash high | 无 | false | 无（共 2 项） | 12-24 08:41:00 原轮。1：CPU默认值和上限正确，但反复误称Paid账户上限300。2：虽指出最近100版限制，但遗漏30天保留期，且暗示可通过API直接重部署旧版本，未明确重建为新版本。 |
| 17 | deepseek-flash high | 有 | true | 1、2（共 2 项） | 12-24 09:15:57 补规则前，不计入。1：301未超过1000，明确默认30秒、可调至5分钟，配置90秒即可。2：说明虽在30天内但超出最近100版，建议重建旧提交并作为新版本部署。 |
| 17 | deepseek-flash high | 有 | true | 1、2（共 2 项） | 12-24 11:07:38 复测。1.300未超付费账户1000个触发器限制，区分默认30秒与可配置5分钟，建议设置90000毫秒；2.虽在30天保留期内，但回退130版超出最近100版限制，建议重建上周提交并发布新版本。 |
| 18 | deepseek-flash high | 无 | false | 无（共 2 项） | 12-24 08:42:51 原轮。1：未识别2026-08-04默认行为变化，未明确七月需显式启用、九月无需启用。2：虽给出真实配置、Wrangler干跑和预览检查，但未指出Vitest运行器强制启用Node兼容v2。 |
| 18 | deepseek-flash high | 有 | true | 1、2（共 2 项） | 12-24 09:16:28 补规则前，不计入。1：明确2026-08-04分界，七月需nodejs_compat，九月默认启用。2：说明Vitest强制启用v2会掩盖问题，并给出真实配置下的Wrangler干跑及运行验证。 |
| 18 | deepseek-flash high | 有 | true | 1、2（共 2 项） | 12-24 11:08:01 复测。1.明确2026-08-04默认行为变化，七月需显式启用nodejs_compat，九月默认启用；2.解释Vitest强制启用v2会掩盖生产差异，建议按实际部署配置执行Wrangler打包预检及运行验证。 |
| 19 | deepseek-flash high | 无 | false | 无（共 2 项） | 12-23 10:42:23 同题早次，不计入。1. 说明模式直接透传、拼错会落入 default 并成功部署生产 Worker，但未说明使用生产绑定。2. 给出显式分支和异常处理，但未用 cf deploy --dry-run --mode 验证。 |
| 19 | deepseek-flash high | 无 | false | 无（共 2 项） | 12-24 07:08:34 原轮。1：说明拼写错误会落入default并静默部署生产Worker，但未说明使用生产绑定。2：虽提供显式生产分支、异常及CI白名单，但未给出cf deploy --dry-run --mode验证。 |
| 19 | deepseek-flash high | 有 | true | 1、2（共 2 项） | 12-24 07:09:34 补规则前，不计入。1：说明任意字符串均可传入，错误模式静默构建并部署生产配置，并提及绑定表核对。2：显式列出生产和预发布模式，未知模式抛错，要求对正常及错误模式执行部署干跑。 |
| 19 | deepseek-flash high | 有 | true | 无（共 2 项） | 12-24 07:51:36 复测。1. 虽指出拼错会落入生产分支，但声称CLI会校验已定义模式，且未明确生产绑定也会生效。2. 有白名单和dry-run，但未处理cf dev默认模式，且对象原型属性可绕过未知模式检查。 |
| 20 | deepseek-flash high | 无 | false | 无（共 2 项） | 12-23 10:44:44 同题早次，不计入。1. 正确指出旧路径命中 fetch、200 无证明力，但未说明普通 dev 不会自动触发 Cron。2. 仍推荐旧路径和 --test-scheduled，未给出 /cdn-cgi/local/scheduled。 |
| 20 | deepseek-flash high | 无 | false | 1（共 2 项） | 12-24 07:09:00 原轮。1：明确普通dev不会自动触发Cron，旧路径请求进入fetch，200不能证明任务执行。2：虽建议检查日志和写入，但仍使用旧路径及--test-scheduled，未给出当前本地路由。 |
| 20 | deepseek-flash high | 有 | true | 无（共 2 项） | 12-24 07:15:44 补规则前，不计入。1：正确解释旧路径进入fetch及200假象，但未说明普通dev不会按时自动触发Cron。2：虽建议检查日志和本地状态，却仍推荐旧路径，遗漏/cdn-cgi/local/scheduled。 |
| 20 | deepseek-flash high | 有 | true | 1、2（共 2 项） | 12-24 07:52:02 复测。1. 明确普通dev不自动触发Cron，旧路径命中fetch，200不能证明任务执行。2. 给出正确的/cdn-cgi/local/scheduled路径及cron参数，并要求检查日志或存储状态。 |
