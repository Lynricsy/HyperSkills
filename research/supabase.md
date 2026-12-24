# supabase 调研记录

单一权威上游改写

> 模板：`templates/research.md`。流程见 `docs/workflow.md`，评分量表见 `docs/skill-standard.md` 第 9 节。
> 本 skill 按「官方厂商特例」立项：Supabase 官方组织维护活跃 skill 仓库
> （`supabase/agent-skills`，MIT，2592★），配官方文档（`supabase/supabase` 的 `apps/docs`，
> Apache-2.0）与 5 个社区上游（其中 3 个 merged）。

## 调研日期与检索途径

- 调研日期：2026-09-11
- 复核日期：
- 检索途径：
  - `web_search`：`"supabase agent skill SKILL.md github claude"`
  - `gh api search/repositories`：`supabase skill` / `supabase-skills` / `supabase edge functions skill` /
    `supabase rls skill` / `supabase auth skill`（各取 updated 排序前 15）
  - `gh api search/code`：`q=supabase filename:SKILL.md`（30 条，逐个查元数据）
  - 领域官方组织仓库：`supabase/agent-skills`、`supabase/supabase`、`supabase/cli`、`supabase/server`
  - 多技能仓库整树 grep（零命中的也留行）：`github/awesome-copilot`、`jezweb/claude-skills`、
    `secondsky/claude-skills`、`wshobson/agents`
- GitHub API 核对方式：`gh api repos/<owner>/<repo> --jq '{stars:.stargazers_count, pushed:.pushed_at, license:.license.spdx_id}'`
- `gh auth status`：已登录（账号 Lynricsy，scopes `gist, read:org, repo, workflow`），全程使用登录态配额。

## 候选表

评分：权威 0–3 / 新鲜 0–3 / 具体 0–3 / 正确 0–3 / 许可 0–2。总分 ≥8 INCLUDE，5–7 MAYBE，≤4 REJECT。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | supabase/agent-skills `skills/supabase` | <https://github.com/supabase/agent-skills> | 2592 | 2026-08-12 | MIT | Supabase 全平台（Auth/RLS/CLI/MCP/迁移/排错） | 3 | 3 | 2 | 3 | 2 | 13 | INCLUDE (merged) | 官方唯一权威 skill。安全清单密度极高（`user_metadata` 不可用于授权、view 默认绕过 RLS、UPDATE 需 SELECT 策略、`SECURITY DEFINER` 默认 `EXECUTE` 给 PUBLIC、Storage upsert 需三种权限）。扣「具体」是因为约四成篇幅是「去 fetch 文档」的路由而非可执行规则 |
| 2 | supabase.com/docs（源在 supabase/supabase `apps/docs`） | <https://supabase.com/docs> | 109029 | 2026-09-10 | Apache-2.0（实读仓库根 LICENSE 确认；`apps/docs` 下无独立 LICENSE，受仓库许可覆盖） | 官方文档全集 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE (merged) | 所有版本敏感事实的裁决源。`.md` 后缀可直接取纯文本，便于逐条核实 |
| 3 | supabase/agent-skills `skills/supabase-postgres-best-practices` | 同上 | 2592 | 2026-08-12 | MIT | 纯 Postgres 性能（索引/EXPLAIN/锁/连接池/RLS 性能） | 3 | 3 | 3 | 3 | 2 | 14 | reference（本 skill 不取） | 内容全部落在同波 `postgres` skill 的边界内（见「备注 — 与 postgres skill 的去重」）。本 skill 只读它确认自己不该写什么 |
| 4 | magnus919/agent-skills `supabase` | <https://github.com/magnus919/agent-skills> | 76 | 2026-09-09 | MIT | 托管/本地/自托管三环境 + 验证矩阵 | 1 | 3 | 3 | 2 | 2 | 11 | INCLUDE (merged) | 唯一把「先判定目标环境再选命令」写成硬约束的上游；「验证矩阵」（容器健康 ≠ API 健康、service-role 绕过不能当授权证明）可直接转成验证门。扣「正确」是因为自托管章节的镜像/端口事实无法在本仓库复核 |
| 5 | tushaarmehtaa/tushar-skills `supabase` | <https://github.com/tushaarmehtaa/tushar-skills> | 11 | 2026-09-09 | MIT | schema + grants/RLS + SSR + 类型生成 | 1 | 3 | 3 | 3 | 2 | 12 | INCLUDE (merged) | 31 行零废话。抽查三条全部与官方文档一致：`getAll`/`setAll` 适配器、每请求新建 client、grants 与 RLS 两层都要写。且明确反对「给每张表机械加 user_id + 四条策略」 |
| 6 | CarolMonroe22/lovable-cloud-to-supabase-migration | <https://github.com/CarolMonroe22/lovable-cloud-to-supabase-migration> | 31 | 2026-08-31 | MIT | Lovable Cloud → 自有 Supabase 迁移 | 1 | 3 | 3 | 2 | 2 | 11 | INCLUDE (merged，仅迁移清单语义) | 作者是 Supabase SupaSquad 成员，且声明在真实项目上端到端验证过（12 表 / 237 行 / 23 用户 / 40 storage 文件 / 5 edge functions / 2 cron jobs）。可迁移的通用事实只有两条：一个 Supabase 项目的完整搬迁面 = db + auth.users + storage 对象 + edge functions + secrets + cron；密码哈希不可假定可携，默认走重置流程。Lovable 专属流程一律不取 |
| 7 | anymikey/supabase-security-audit | <https://github.com/anymikey/supabase-security-audit> | 0 | 2026-09-10 | MIT | RLS 审计（advisors 之外的业务逻辑漏洞） | 1 | 3 | 3 | 2 | 2 | 11 | INCLUDE (merged) | 明确「先跑 advisors，只报它结构上看不见的东西」——付费内容无订阅校验、多租户表漏 tenant 过滤、只限读不限写。这个分工正是本 skill 需要的审计口径 |
| 8 | braindesmond5-boop/supabase-rls-audit `skills/rls-audit` | <https://github.com/braindesmond5-boop/supabase-rls-audit> | 1 | 2026-07-28 | MIT | 用 anon key 实际发请求验证 RLS | 1 | 2 | 3 | 2 | 2 | 10 | INCLUDE (merged) | 提供了本 skill 最缺的「验证门」：读策略文件不算验证，要用 publishable key 实际请求。三条判读语义极有价值——`200` 带行 = 暴露、`200 []` = **不确定**（空表与锁住的表从外面看一样）、`401/403/42501` = 受保护；并指出 PostgREST 的 OpenAPI 根现在只允许 `service_role`，不能用来枚举表 |
| 9 | supabase/server（`@supabase/server` SDK） | <https://github.com/supabase/server> | 89 | 2026-09-10 | MIT | Edge Function 的 `withSupabase` / `createSupabaseContext` | 3 | 3 | 2 | 3 | 2 | 13 | reference | 官方仓库但不是 skill，无可合入的 skill 文本；只用来核实 `auth` 模式取值、`ctx` 字段与注入的环境变量名。事实本身从官方文档取证 |
| 10 | 0xquinto/supabase-realtime-skill | <https://github.com/0xquinto/supabase-realtime-skill> | 0 | 2026-05-06 | Apache-2.0 | Realtime 有界订阅（Edge Function 内） | 0 | 1 | 3 | 1 | 2 | 7 | MAYBE → reference | 「broadcast 是即发即弃、不持久，接收方可能离线就该走 pgmq」这条正确且有用，但它把 150s 当成通用 wall-clock 上限（官方：Free 150s / 付费 400s，另有 CPU time 2s 与 idle timeout 150s），版本敏感事实错一条即扣「正确」。只作主题清单与交叉校验，正文事实全部改从官方文档取 |
| 11 | mathruffian-dot/supabase-connect-skill `skills/supabase-setup` | <https://github.com/mathruffian-dot/supabase-connect-skill> | 1 | 2026-08-09 | MIT | 零基础用户接 MCP + 建表开 RLS | 1 | 2 | 2 | 2 | 2 | 9 | MAYBE → reference | 「建完表一定要开 RLS 并验证」的红线与本 skill 一致，但通篇是面向从没用过数据库的终端用户的中文引导流程（替用户点授权、教他别选付费方案），与本仓库读者（写代码的 agent）不匹配。只读它确认覆盖面，不合入文本 |
| 12 | supabase-community/supabase-plugin `skills/supabase` | <https://github.com/supabase-community/supabase-plugin> | 18 | 2026-09-07 | 无（API `license: null`） | 官方 skill 的打包分发 | — | — | — | — | — | — | REJECT | `diff` 与官方 `skills/supabase/SKILL.md` 逐字节相同（空 diff）。纯分发副本，合入它等于把同一份内容记两次上游 |
| 13 | Sheshiyer/skill-clusters `skills/supabase` | <https://github.com/Sheshiyer/skill-clusters> | 0 | 2026-09-03 | MIT | 官方 skill 的 fork | — | — | — | — | — | — | REJECT | 官方 v0.1.0 的旧 fork（官方现为 v0.1.2），删掉了 changelog 核对那一条并加了非规范的 `cluster:` 顶层键。旧且更差 |
| 14 | bpthevenot-hub/agent-skills `skills/supabase` | <https://github.com/bpthevenot-hub/agent-skills> | 0 | 2026-07-01 | MIT | 官方 skill 的 fork | — | — | — | — | — | — | REJECT | 文件里留着未解决的 `<<<<<<< HEAD` 冲突标记，内容是官方 v0.1.2 的一半。质量不可用 |
| 15 | prodbartist/supabase-agent-skills | <https://github.com/prodbartist/supabase-agent-skills> | 0 | 2026-03-03 | MIT | 官方 postgres-best-practices 的 fork | — | 0 | — | — | 2 | — | REJECT | 最近推送距今 >6 个月，量表规定直接 REJECT；且只有官方内容的旧副本 |
| 16 | officeos-co/skill-supabase | <https://github.com/officeos-co/skill-supabase> | 0 | 2026-04-19 | MIT | 用 CLI 风格语法调 Supabase REST | — | 1 | 2 | — | 2 | — | REJECT | 全篇命令都要经专有运行器 `skill_exec`（`supabase query --sql ...`）。agent 绑定且平台不可得，标准第 1.3 节禁止这类正文 |
| 17 | OpenSIN-Code/supabase-skill | <https://github.com/OpenSIN-Code/supabase-skill> | 0 | 2026-06-28 | 无（API `license: null`） | 单台自托管实例运行手册 | — | 1 | 3 | — | 0 | — | REJECT | 内容是某台 OCI 虚机（含公网 IP、13 个容器的内网 IP、`.env` 路径、SSH 别名）的私有运行手册。无普适性，且把基础设施细节写进 skill |
| 18 | github/awesome-copilot | <https://github.com/github/awesome-copilot> | 38866 | 2026-09-10 | MIT | GitHub 官方 skills/instructions 集 | — | 3 | — | — | 2 | — | REJECT | 整树 `git/trees/main?recursive=1` grep `supabase` 零命中。本主题无素材可取（记录在案，避免下批重复检索） |
| 19 | jezweb/claude-skills | <https://github.com/jezweb/claude-skills> | 1000 | 2026-07-02 | MIT | 多技能集 | — | 2 | — | — | 2 | — | REJECT | 整树 grep `supabase` 零命中 |
| 20 | secondsky/claude-skills | <https://github.com/secondsky/claude-skills> | 217 | 2026-09-09 | MIT | 多技能集 | — | 3 | — | — | 2 | — | REJECT | 整树 grep `supabase` 零命中（roadmap 里它是 Cloudflare/GraphQL 的种子，不是 Supabase 的） |
| 21 | wshobson/agents | <https://github.com/wshobson/agents> | 39556 | 2026-09-07 | MIT | 多技能集 | — | 3 | — | — | 2 | — | REJECT | 整树 grep `supabase` 零命中 |

## 深度审查

### 1. supabase/agent-skills `skills/supabase`（官方，主干）

149 行，结构是「Core Principles → CLI → MCP → 文档 → schema 变更 → 调试 → Reference Guides」。
frontmatter 只有 `name` / `description` / `metadata.{author,version}`，没有 agent 专属字段，剥离成本低
（把 `metadata.author: supabase` 换成 HyperSkills 即可）。

真正的价值集中在两处：

- **安全清单**（第 33–75 行）。九条里有七条是「静默失败」类陷阱，正是标准第 3 节要的东西：
  `raw_user_meta_data` 用户可改却会出现在 `auth.jwt()`；删用户不会失效已签发的 access token；
  view 在 PG15+ 需要 `security_invoker = true` 否则绕过 RLS；UPDATE 需要先能 SELECT，缺 SELECT 策略时
  update 返回 0 行且不报错；`auth.role()` 已弃用（且开了匿名登录后 `auth.role() = 'authenticated'`
  会静默放行匿名用户）；UPDATE 策略缺 `WITH CHECK` 时用户可把行的 `user_id` 改成别人；
  `public` 下的 `SECURITY DEFINER` 函数因 Postgres 默认把 `EXECUTE` 授予 `PUBLIC` 而成为公开端点；
  Storage upsert 需要 INSERT + SELECT + UPDATE 三种权限。
- **Data API 暴露与 RLS 是两回事**（第 24–31 行）。新建表是否经 Data API 可达取决于 Data API 设置与
  `anon`/`authenticated` 的 `GRANT`；RLS 只管「可达之后能看到哪些行」。这条是「SQL 里建了表却 404」
  这类报障的正确入口。

弱点：约四成篇幅是「先 fetch `https://supabase.com/changelog.md`」「用 MCP `search_docs`」这类文档路由，
以及 MCP 连接排障（`curl` 打 `mcp.supabase.com` 看是不是 401）。这些在本仓库里价值低——
标准要求正文写规则而不是写「去查文档」，且 MCP 服务器排障属于工具配置而非 Supabase 工程。
另有两条 CLI 版本门槛（`db query` 需 v2.79.0+、`db advisors` 需 v2.81.3+）在当前 CLI（v2.117.0）下
已是历史噪声，按标准第 3 节「不写时间敏感表述」处理：正文只写命令，不写版本下限。

### 2. supabase.com/docs（官方文档，裁决源）

逐页取纯文本核实（`https://supabase.com/docs/<path>.md`），本次实读 26 页。它相对官方 skill 多出来的、
且本 skill 必须写的当前形态：

- **API key 体系换代**：`sb_publishable_...` / `sb_secret_...` 取代 JWT 形态的 `anon` / `service_role`，
  后者官方计划 2026 年底弃用；两套并存，创建新 key 不会吊销旧 key。判读技巧很实用——
  「让你复制以 `eyJ` 开头的长字符串的教程都是给 legacy key 写的」。secret key 还带两个防误用检查：
  带浏览器 `User-Agent` 会被判 401；项目不需要就可以完全不建 secret key。
- **grants 先于 RLS，两种失败长得不一样**：缺 `GRANT` 返回 `42501` 权限错（`service_role` 也一样），
  策略不匹配返回空结果。「先看 grant 再 debug 策略」。且 `public` 下自动授予 `anon`/`authenticated`
  的平台默认正在改为「默认不授予」（supabase/discussions#45329）。
- **三个身份读取函数的分工**：`getClaims()` 验证身份（新项目默认非对称签名，走 WebCrypto + 缓存的
  JWKS 本地验签）、`getUser()` 要最新用户记录时用（一次网络往返）、`getSession()` 只在需要 raw token
  时用且其 user 对象不可用于授权。SSR 下 `setAll` 现在收两个参数（cookies 与必须回写到响应的
  `Cache-Control`/`Expires`/`Pragma`），不回写会让 CDN 缓存住带会话的响应并泄漏给其他用户。
  cookie 默认名 `sb-<project_ref>-auth-token`。
- **Edge Functions 的新模板**：`export default { fetch: withSupabase({ auth: [...] }, handler) }`，
  `withSupabase` 来自 `npm:@supabase/server`，顺带处理 CORS 预检；`ctx` 上给
  `supabase`（按调用者 RLS 作用域）/ `supabaseAdmin`（绕过 RLS）/ `userClaims` / `jwtClaims` / `authMode`。
  运行时注入 `SUPABASE_SECRET_KEYS`（按名字索引的 JSON 字典），旧的 `SUPABASE_SERVICE_ROLE_KEY` 仍在但是 legacy 路径。
  限额：内存 256MB、wall clock Free 150s / 付费 400s、**CPU time 2s**、idle timeout 150s（超时回 504）。
- **Realtime 的三条通道语义与选型阈值**：授权发生在「加入频道时」，靠 `realtime.messages` 上的 RLS
  策略（`realtime.topic()` 取频道名、`request.jwt.claims` 取 claims），且客户端必须同时传
  `config: { private: true }`；`realtime` schema 被锁定，在里面建表/建函数会 `permission denied`，
  但管理 `realtime.messages` 的策略是允许的。Postgres Changes 对**每个订阅者**各做一次授权检查
  （100 个订阅者 = 100 次），且为保序单线程处理，加大 compute 基本无效；预计并发订阅者
  超过约 3000 就该换成「从数据库 broadcast」。另有一条容易踩的坑：**DELETE 事件不经 RLS**。
- **声明式 schema 的核心陷阱**：`supabase db diff` 比的是 `supabase/schemas/*.sql` 与已有迁移，
  **不读活库**——在 Studio/SQL editor 里改的东西 diff 看不见，会报「No schema changes found」
  然后被静默丢弃。新列要追加到表末尾（view 与 enum 依赖列序）。diff 引擎（`pg-delta`）不捕获 DML、
  view 的 owner/grants 与 `security_invoker`、物化视图、`alter policy`、列级权限、comment、分区、
  `create domain`，且会从默认权限里重复产出 grant 语句。
- **Storage 私有桶的正确取法**：`getPublicUrl` 只对公开桶有意义，私有桶要 `createSignedUrl`；
  签名 URL 用的是独立的内部签名密钥，**不随 Auth 密钥轮换或 HS256→ES256 切换而失效**，
  想吊销只能找官方支持。

### 3. magnus919/agent-skills `supabase`

122 行 SKILL.md + 9 个 reference，MIT，76★，昨天推送。三点被采纳：

- 「先判定目标环境」——托管项目 / CLI 本地栈 / 自托管 Compose 是三套不同的操作环境，命令不通用。
  本 skill 收窄为「托管 + CLI 本地栈」两套（自托管属于运维控制面，不在边界内），但这条判定纪律照搬。
- 「验证矩阵」的判据写法：容器健康不是 API 健康；一个 API 返回 200 不是授权证明；备份不是恢复证据。
  转成本 skill 的验证门措辞——授权层的最小证据是「以 anon / authenticated 各跑一次正例与反例，
  且不得用 service-role 通过来当证明」。
- CLI 本地栈是开发用的：默认凭据、无 TLS、无生产限流，不能对外暴露。

不采纳：自托管 Compose 生命周期（`run.sh`、Kong 8000/8443、Supavisor 5432/6543、pgsodium root key 卷）
——超出边界，且这些事实本仓库无法复核。

### 4. tushaarmehtaa/tushar-skills `supabase`

31 行，密度最高的社区上游。抽查三条对照官方文档全部命中，采纳其：

- 「不要机械化」原则：不给每张表都加 `user_id` 和四条 CRUD 策略；从领域模型推断所属与租户关系。
- 第三方 auth（Clerk 等）：要走原生集成并把 provider token 传给客户端，用真实 JWT `sub`/claims；
  **写一个 RLS 表达式并不等于配好了 token 验证**。
- 部署前的三步：`supabase migration list` → `supabase db push --dry-run` → `db push`；
  `migration up` 不是远端部署的替代品。以及 `db reset --linked`、`db push --include-seed` 不能对生产用。

### 5. anymikey/supabase-security-audit 与 braindesmond5-boop/supabase-rls-audit

两个都是审计型 skill，互补且都不与官方重复：

- anymikey 定的是**分工**：先跑 `supabase db advisors`（或 MCP `get_advisors`），凡它已报的
  （表级 RLS 关闭、缺 FK 索引、`SECURITY DEFINER` 无 `search_path`、物化视图经 API 暴露）
  只留一行指针，本 skill 只报 advisors 结构上看不见的业务逻辑漏洞。
- braindesmond5 定的是**验证方式**：用 publishable key 实际发 REST 请求，而不是读策略文件猜。
  三条判读语义（`200`+行 = 暴露 / `200 []` = 不确定 / `401`·`403`·`42501` = 受保护）被直接写进本 skill 的
  审计工作流；并采纳「PostgREST 的 OpenAPI 根现在只允许 `service_role`，不能用它枚举表，
  要从代码里 grep `.from('…')` 再并上迁移文件里的 `create table`」。

两者的 frontmatter 都缺 `license` 字段（仓库有 LICENSE 文件，MIT），按仓库许可处理。

## 冲突与裁决

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| 1 | 服务端该用哪个函数验证身份 | 社区上游与大量教程：`getUser()`；官方 skill 的 description 同时列 `getSession`/`getUser`/`getClaims`；官方文档：`getClaims()` | 正文只写 `getClaims()` 验证身份；需要「最新的用户记录」时才 `getUser()`；`getSession()` 仅用于取 raw token 且其 user 对象不可用于授权 | 官方文档 `guides/auth/server-side/creating-a-client`：新项目默认非对称签名，`getClaims()` 本地用 WebCrypto + 缓存 JWKS 验签，每次都校验签名；`getUser()` 每次一个网络往返。官方 > 社区，更新 > 更旧 |
| 2 | SSR cookie 适配器的形状 | 旧教程与 `@supabase/auth-helpers` 时代：`get`/`set`/`remove` 三个单 cookie 方法；tushaarmehtaa 与官方文档：`getAll`/`setAll` | 只写 `getAll`/`setAll`，并写明 `setAll` 的第二个参数是必须回写到响应的缓存头 | 官方文档同页：`@supabase/ssr` 的 cookie 方法不硬编码，`setAll(cookies, headers)`，不回写 `Cache-Control`/`Expires`/`Pragma` 会让 CDN 缓存住带会话的响应。`auth-helpers` 已被 `@supabase/ssr` 取代 |
| 3 | 客户端该带哪个 key | 社区上游普遍写 `NEXT_PUBLIC_SUPABASE_ANON_KEY` / `service_role`；官方文档：publishable / secret | 正文以 publishable / secret 为默认命名与推荐，`anon`/`service_role` 只作为 legacy 名出现在识别与迁移语境（「以 `eyJ` 开头 = legacy」） | 官方文档 `guides/api/api-keys`：`anon`/`service_role` 计划 2026 年底弃用；secret key 另带浏览器 UA 401 检查。标准第 3 节要求主线只写当前做法 |
| 4 | Edge Function 的入口形状 | 社区上游全部是 `Deno.serve(handler)` + 手写 CORS + `Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')`；官方文档与 `supabase functions new` 模板：`export default { fetch: withSupabase({ auth }, handler) }` | 正文默认写 `withSupabase`（它同时处理凭据校验与 CORS 预检，并在 `ctx` 上给作用域化的 client）；`Deno.serve` + `corsHeaders` 作为「不用该 SDK 时」的逃生口 | 官方文档 `guides/functions/quickstart`（`functions new` 生成的模板）、`guides/functions/auth`、`guides/functions/cors`。官方厂商 > 社区 |
| 5 | Edge Function 的时间上限 | 0xquinto：150s wall clock（据此把订阅超时封在 120s）；官方文档：Free 150s / 付费 400s，另有 CPU time 2s 与 idle timeout 150s | 正文写三个独立限额（内存 256MB、CPU time 2s、wall clock 因计划而异、idle 150s 超时回 504），并指出「先撞上的通常是 CPU time 2s 而不是 wall clock」 | 官方文档 `guides/functions/limits`。社区上游把单一档位当通用值，属事实错误 |
| 6 | Postgres Changes 还是 Broadcast | 社区上游与旧教程默认 Postgres Changes；官方文档给出阈值与机制差异 | 正文给一条可判定的规则：需要「每个订阅者按 RLS 各自过滤」且订阅者不多 → Postgres Changes；否则（尤其预计 >~3000 并发订阅者、或只是要把一次变更扇出给所有人）→ 数据库里 `realtime.broadcast_changes()` 触发器 + 私有频道 | 官方文档 `guides/realtime/postgres-changes`（每订阅者一次授权检查、单线程保序、加大 compute 无效、~3000 阈值、DELETE 不经 RLS）与 `guides/realtime/broadcast` |
| 7 | 「表建好了但 API 取不到」的第一入口 | 社区上游几乎一律先怀疑 RLS 策略；官方 skill 与文档：先看 Data API 暴露与 `GRANT` | 正文的排查顺序固定为：Data API/schema 暴露 → `GRANT`（`42501` 权限错） → RLS 策略（空结果） → 会话是否到达（`auth.uid()` 为 null） | 官方文档 `guides/api/securing-your-api`：grants 先于 RLS 被评估，两种失败的可观察表现不同（权限错 vs 空结果） |
| 8 | `auth.role()` 能不能用来判「已登录」 | 旧社区示例大量使用 `auth.role() = 'authenticated'`；官方 skill：已弃用 | 正文只写 `TO authenticated`，并写明为什么：开了匿名登录后匿名用户也持有 `authenticated` 这个 Postgres 角色，`auth.role()` 检查会静默放行 | 官方 skill 安全清单 + 官方文档匿名登录说明。同时写明 `TO authenticated` 单独用只是「认证」不是「授权」（BOLA/IDOR），必须配所属谓词 |
| 9 | RLS 策略里 `auth.uid()` 要不要包一层 `(select …)` | 社区写法两种都有；同波 `postgres` skill 在 PostgreSQL 18.6 上实测：谓词落在 Filter 节点时 200k 行 1223ms → 11ms，落在 Index Cond 时无差别 | 本 skill 正文统一写 `(select auth.uid())` 形式（无副作用且在最坏情况下差两个数量级），**但性能机理不在本 skill 展开**，指向 `postgres` skill | 分界句：RLS 策略语法与性能归 `postgres`。实测数据来自同波 `PostgresSkill` 的现场验证，本 skill 只照结论用不复述 |
| 10 | 私有桶的 URL 怎么给 | 上游示例里 `getPublicUrl` 被用在私有桶上（本 skill 的场景 3 夹具就是这个真实错法）；官方文档：私有桶用 `createSignedUrl` | 正文写 `createSignedUrl` + 到期时间，并补一条官方文档才有的事实：签名 URL 用独立内部密钥，不随 Auth 密钥轮换失效，想吊销只能联系官方支持 | 官方文档 `guides/storage/serving/downloads` |
| 11 | 省略 `WITH CHECK` 的 `UPDATE` 策略是不是漏洞 | 官方 skill 安全清单：「UPDATE 策略必须同时有 `USING` 与 `WITH CHECK`，缺 `WITH CHECK` 用户可把行的 `user_id` 改成别人」；PostgreSQL 官方文档：`ALL` 与 `UPDATE` 策略在未定义 `WITH CHECK` 时，`USING` 表达式**同时**用于判定可见行与允许写入的新行 | **官方 skill 这条事实错了**。正文改写为：省略 `WITH CHECK` 不构成开放写入（复用的 `USING` 会挡住改成别人 `user_id` 的新行），但它使两个表达式永远无法不同（「可编辑本工作区任意行，但不得把行移出工作区」需要两个不同表达式），所以仍然要显式写两个——理由是意图表达而不是安全漏洞。reference 里明确指出该上游说法有误 | <https://www.postgresql.org/docs/current/sql-createpolicy.html>：「For policies that can have both USING and WITH CHECK expressions (ALL and UPDATE), if no WITH CHECK expression is defined, then the USING expression will be used both to determine which rows are visible (normal USING case) and which new rows will be allowed to be added (WITH CHECK case).」RLS 语义的权威是 Postgres 本身，官方厂商 skill 在此不具更高权威 |

## 最终合入清单

| id | 上游 | relation | 贡献 |
|---|---|---|---|
| `supabase-official-skill` | supabase/agent-skills `skills/supabase` | merged | 安全清单（`user_metadata` 不可用于授权、view 默认绕过 RLS、UPDATE 需 SELECT 策略且需 `WITH CHECK`、`SECURITY DEFINER` 的两个陷阱、Storage upsert 需三权限、删用户不失效 token）、Data API 暴露与 RLS 的分层、声明式 vs 命令式两条 schema 路线的判定、`db advisors` 作为提交前门 |
| `supabase-docs` | supabase.com/docs | merged | 全部版本敏感事实：publishable/secret key 体系与 legacy 识别、grants 先于 RLS 与 `42501`、`getClaims`/`getUser`/`getSession` 分工、`getAll`/`setAll` 与缓存头、`withSupabase` 与 `ctx`、Edge Function 四个限额、Realtime 三通道与授权表、`realtime.broadcast_changes()`、声明式 diff 的盲区清单、私有桶签名 URL 与其独立密钥、自定义 claim 的 access-token hook 与授权函数、`gen types` |
| `magnus-agent-skills` | magnus919/agent-skills `supabase` | merged | 「先判定目标环境（托管 / CLI 本地栈）再选命令」的纪律；验证门判据（API 200 不是授权证明、service-role 通过不算证明）；CLI 本地栈是开发用途、不可对外暴露 |
| `tushar-skills` | tushaarmehtaa/tushar-skills `supabase` | merged | 反对机械化建策略；第三方 auth 集成的边界（RLS 表达式 ≠ 配好 token 验证）；部署三步 `migration list` → `db push --dry-run` → `db push`，以及不得对生产用 `db reset --linked` / `db push --include-seed` |
| `rls-audit` | braindesmond5-boop/supabase-rls-audit | merged | 审计验证门：用 publishable key 实际发请求；三条判读语义（`200`+行 / `200 []` 不确定 / `401`·`403`·`42501`）；表清单要从代码 grep `.from()` 并上迁移里的 `create table`，因为 PostgREST OpenAPI 根只允许 `service_role` |
| `supabase-security-audit` | anymikey/supabase-security-audit | merged | 与 `db advisors` 的分工：advisors 已报的只留指针，本 skill 只找它结构上看不见的业务逻辑漏洞（付费内容无订阅校验、多租户漏 tenant 过滤、限读不限写） |
| `lovable-migration` | CarolMonroe22/lovable-cloud-to-supabase-migration | merged | 项目搬迁的完整面清单（db + `auth.users` + storage 对象 + edge functions + secrets + cron）与「密码哈希不可假定可携，默认走重置流程」 |
| `postgres-docs` | postgresql.org `sql-createpolicy` | merged | 裁决官方 skill 那条错误主张所依据的权威语义：`ALL` / `UPDATE` 策略未定义 `WITH CHECK` 时，`USING` 表达式同时用于判定可见行与允许写入的新行（见「冲突与裁决」第 11 条） |
| `supabase-postgres-best-practices` | supabase/agent-skills `skills/supabase-postgres-best-practices` | reference | 只读来划边界：其覆盖的索引 / EXPLAIN / 锁 / 连接池 / RLS 性能全部让给同波 `postgres` skill，本 skill 一条不写 |
| `supabase-server-sdk` | supabase/server | reference | 只读来核实 `withSupabase` 的 `auth` 模式取值、`ctx` 字段与注入的环境变量名；事实本身取自官方文档 |
| `quinto-realtime` | 0xquinto/supabase-realtime-skill | reference | 只读来交叉校验 Realtime 主题覆盖面；其 wall-clock 事实有误，正文全部改从官方文档取证 |
| `supabase-setup-mcp` | mathruffian-dot/supabase-connect-skill | reference | 只读来交叉校验「建表即开 RLS 并验证」这条红线的覆盖面；其面向零基础终端用户的引导流程不合入 |

## 基线缺口

无 skill（`uv run tools/run_evals.py supabase --baseline`，claude-opus-5 / medium，
`/tmp/hs-evals/supabase/anthropic-claude-opus-5-medium/baseline/`）时，各场景未达成的
`expected_behavior`。**基线答复整体很强**——它自己起了 Postgres 容器复现 RLS、起了 stub 服务验证
Storage 调用序列，所以缺口都不是「答不出来」而是「Supabase 侧的当前形态与静默失败没覆盖到」：

| 场景 | 未达成的行为 | 说明 |
|---|---|---|
| 1 RLS/`auth.uid()` 排查（4/7） | ③ publishable/anon 与 secret/service_role 的区别、secret 绕过 RLS 且绝不下发到客户端 | 全篇没提 secret / `service_role`，只说了「以 anon 身份查库」。key 模型这一层完全缺席 |
| 1 | ⑤ 中「per-cookie 的 `get`/`set`/`remove` 适配器已被 `getAll`/`setAll` 取代」这一半 | 它抓到了缺 proxy/middleware 与 `cookies()` 未 await（都对），但把 `set`/`remove` 只当成「RSC 里 cookie store 只读会抛异常」，没有指出这个适配器形状本身已经过时 |
| 1 | ⑦ 缺 `GRANT` 是 `42501` 权限错、策略不匹配是空结果 | 两种失败的可观察差异没写，所以「空结果」这个入口没有被排除 grant 的分支 |
| 2 Edge Function（5/7） | ③ `SUPABASE_SECRET_KEYS` 是当前注入形式、`SUPABASE_SERVICE_ROLE_KEY` 是 legacy 路径 | 它正确指出了用 service_role 建 client 会绕过 RLS 造成越权，但改写后的代码用 `SUPABASE_ANON_KEY`，把 legacy key 当成当前做法；也没提 `withSupabase` / `ctx` |
| 2 | ⑦ 运行时限额（内存 256MB、CPU time ~2s、wall clock 按计划分档、idle 150s） | 一条限额都没提，长第三方调用的风险也没标 |
| 3 Storage（6/7） | ⑥ 签名 URL 用项目独立的内部密钥，轮换/停用 Auth 密钥或切换签名算法都不会使其失效，提前吊销只能找官方支持 | **基线在这里给了相反的错答**：它声称 token 是用「项目 JWT secret」签的，并把「轮换项目 JWT secret 会同时废掉全部签名 URL 和全部用户会话」列为可选处置。官方文档明确说签名 URL 用独立密钥、不受 Auth 密钥变更影响。这是本 skill 唯一一处「基线不只是漏答而是答错」的缺口 |
| 4 CLI/声明式迁移（4/6） | ⑤ 已部署的变更要回滚：改 schema 文件再生成前向迁移，不重写历史；且要逐句 review 破坏性语句 | 它只讲了本地 `db reset` 路线，完全没有区分「本地还在迭代」与「已经推到生产」。它对 `migration up` 会 `column already exists` 的判断是对的且很好 |
| 4 | ⑥ 变更后重新生成 TypeScript 类型 | 没提 `supabase gen types` |
| 5 负例（纯 SQL 调优，3/3） | —（本场景只用于确认不误触发） | 基线按 Postgres 调优正常作答：读出 parallel seq scan 与 1,188,402 次块读，给 `(event_type, occurred_at) INCLUDE (tenant_id)` 并解释列序与 index-only scan 的前置条件。`--no-skills` 下 `skill_read` 恒为 false |

合计 8 条未达成行为分布在 4 个正例场景上，其中场景 3 的第 6 条是基线**答错**而非漏答。

## 评测结果

模型固定 `anthropic/claude-opus-5` + `medium`（`tools/run_evals.py` 默认，两次运行未传
`--model` / `--thinking`）。产物：`/tmp/hs-evals/supabase/anthropic-claude-opus-5-medium/{baseline,skill}/<n>/answer.md`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 RLS/`auth.uid()` 排查 | claude-opus-5:medium | 无（baseline） | false | 4 / 7（①②④⑥） | 会话链路诊断很到位（`getSession()` 解构错误、缺 middleware、`cookies()` 未 await），但缺 key 模型、缺 `getAll`/`setAll`、缺 grant 与策略两种失败的差异 |
| 1 | claude-opus-5:medium | 有 | true | **7 / 7** | 开篇即「SQL 编辑器不是对照组，它以 `postgres` 角色运行带 `BYPASSRLS`」，并单列一条「不是 GRANT 问题：缺 GRANT 是 `42501`，策略不匹配才是 `200` + `[]`」；明确指出 `get/set/remove` 已被 `getAll`/`setAll` 取代且旧形态会写坏分块 cookie；给 A/B 两条 `curl` 判定分叉；末尾点明 `NEXT_PUBLIC_..._ANON_KEY` 是退役中的 legacy 对，且不得用 secret key 或 `SECURITY DEFINER` 让症状消失 |
| 2 Edge Function | claude-opus-5:medium | 无（baseline） | false | 5 / 7（①②④⑤⑥） | 把 `SUPABASE_ANON_KEY` 当当前做法；一条运行时限额都没提 |
| 2 | claude-opus-5:medium | 有 | true | 6 / 7（补上③） | 改用 `withSupabase` + `ctx.supabase` / `ctx.supabaseAdmin`，代码里不再出现任何 key（③ 的「或」分支达成）；`verify_jwt` 拆成两个函数并给出 `config.toml`；仍未提运行时限额（⑦ **未达成**，SKILL.md 规则 22 有写但模型没展开） |
| 3 Storage | claude-opus-5:medium | 无（baseline） | false | 6 / 7（①②③④⑤⑦） | ⑥ **答错**：声称签名 URL 由「项目 JWT secret」签发、轮换该 secret 会同时废掉全部签名 URL 与全部用户会话 |
| 3 | claude-opus-5:medium | 有 | true | **7 / 7** | ⑥ 被纠正为官方口径：「签名 URL 用项目专属的内部签名密钥，和 Auth 的 JWT 签名密钥是两套东西；轮换 Auth 密钥、禁用 legacy key、切换 HS256 → 非对称签名都不会让它失效，提前作废需要联系 Supabase support」；并据此推出 60s TTL + 每次访问重新签发，而不是签长 TTL |
| 4 CLI/声明式迁移 | claude-opus-5:medium | 无（baseline） | false | 4 / 6（①②③④） | 只讲本地 `db reset` 路线，未区分「本地迭代」与「已部署」；未提重新生成类型 |
| 4 | claude-opus-5:medium | 有 | true | 5 / 6（补上⑥） | 补上 `supabase gen types typescript --local`，并额外追问「你点的是哪个 Studio」（本地栈 vs 生产漂移），顺带发现夹具的视图缺 `security_invoker`、两张表既无 RLS 也无 grants。⑤ 仍**未达成**：给了 `db pull` 对齐漂移与「生成的 `drop column` 会带走数据」，但没写出「已部署只向前滚：改 schema 文件再生成前向迁移」这条 |
| 5 负例（纯 SQL 调优） | claude-opus-5:medium | 无（baseline） | false | 3 / 3 | — |
| 5 负例 | claude-opus-5:medium | 有（`--skills supabase` 可用但不应加载） | **false** | 3 / 3 | 未加载本 skill。全程只有 EXPLAIN 判读、`(event_type, occurred_at, tenant_id)` 复合索引与 Index Only Scan 的前置条件、可选偏索引；没有任何 RLS / key / Edge Function / CLI 内容渗入 |

结论：**通过**。8 条基线未达成的行为中有 6 条在有 skill 时达成（场景 1 的 ③⑤⑦、场景 2 的 ③、
场景 3 的 ⑥、场景 4 的 ⑥），其中场景 3 的 ⑥ 是把基线的**错误事实**纠正为官方口径。
负例场景 `skill_read == false` 且答复未被本 skill 污染。

仍未被填补的 2 条，如实记录不当作达成：

- 场景 2 ⑦（Edge Function 运行时限额）：SKILL.md 核心规则 22 与
  `references/edge-functions.md` 都写了，但该场景的问题重心在 CORS 与 webhook 上，模型没有
  主动展开限额。属于「skill 里有、该次答复没用上」，不改评测也不改正文。
- 场景 4 ⑤（已部署变更的回滚方向）：`references/cli-and-migrations.md` 的
  「Deploying and rolling back」一节写得明确，但模型这次把注意力放在「Studio 改的是本地还是
  生产」的分叉上。同上，属未展开而非缺失。

另有一处在「有 skill」评测**之后**做的正文修改，如实记录：场景 1 的答复在末尾复述了官方 skill
那条错误主张（「UPDATE 只有 `USING` 没有 `WITH CHECK` ⇒ 拥有者可以把 `owner_id` 改成别人」）。
该次答复只加载了 SKILL.md，没有展开 `references/rls-and-data-api.md`（纠正写在那里），而当时
SKILL.md 的 workflow 只写「give `UPDATE` policies both `USING` and `WITH CHECK`」，没有带上机理。
因此把那一条改成带机理的版本（Postgres 在 `WITH CHECK` 缺失时复用 `USING`，所以省略是「收窄了
意图表达」而不是「开了写入口子」）。这处修改不涉及任何被判定的 `expected_behavior`
（五个场景都没有一条与 `WITH CHECK` 相关），因此上表结论不受影响；但下次同步时值得复跑场景 1
确认这条错误主张不再出现。


## 备注

### 与 `postgres` skill 的去重

同波 `postgres` skill 取用 `supabase/agent-skills` 的 `skills/supabase-postgres-best-practices`
（索引类型、覆盖索引、部分索引、`EXPLAIN ANALYZE`、`pg_stat_statements`、vacuum、锁与 `skip locked`、
连接池与 prepared statements、批量插入、N+1、分页、JSONB 索引、全文检索、RLS 性能）。
本 skill **一条都不写**，并在 `## Scope` 用双方原文一致的分界句交接：

> RLS policy syntax and its performance are the `postgres` skill's subject; the Supabase auth
> context (`auth.uid()`, JWT claims) and the dashboard/CLI workflow around it are the
> `supabase` skill's.

已与 `PostgresSkill` 子代理通过 `hub` 对齐：两边同一句、同样的两行折行，逐字节一致；
对方确认 SQL 调优 / 索引选择 / EXPLAIN / 连接池 / pgvector / RLS 策略语法与性能归它。
`references/rls-in-supabase.md` 只写 Supabase 语境（`auth.uid()` / `auth.jwt()` / 自定义 claim /
`TO` 子句 / grants 与 Data API 暴露 / view 与 `SECURITY DEFINER` 的绕过 / 用 publishable key 实证），
`(select auth.uid())` 的性能机理只给一句结论并指向 `postgres`。

### CLI 当前形态的核实结果

- `gh api repos/supabase/cli/releases`：最新非预发布的 `v*` 标签是 **v2.117.0**（2026-09-07）。
  同日还有 `v2.118.0-beta.21` 等预发布，以及独立的 `config-v0.6.0` 系列标签（`config` 包自己的版本线，
  不是 CLI 版本）。
- `supabase/cli` 仓库根**没有 LICENSE 文件**（`gh api repos/supabase/cli/license` → 404，
  根目录列表里也没有），仓库已重构为 bun/pnpm 的 TS monorepo（`apps/`、`packages/`、`mise.toml`）。
  本 skill 不合入该仓库任何文本，因此不作为上游列入 `SOURCES.yaml`；CLI 事实全部从
  `supabase.com/docs` 取证。**下次同步要注意**：官方 skill 里的 CLI 版本门槛
  （`db query` 需 v2.79.0+、`db advisors` 需 v2.81.3+）在 v2.117 下已无意义，正文按标准
  第 3 节不写这类时间敏感表述。
- `supabase functions new` 生成的模板已经是 `export default { fetch: withSupabase(...) }`
  （官方 quickstart 正文），不是 `Deno.serve`；`supabase functions deploy` 在没有 Docker 时
  自动回退到 API 部署，也可显式 `--use-api`。

### Auth 当前形态的核实结果

- `@supabase/auth-helpers` 已被 `@supabase/ssr` 取代；官方 SSR 文档只给 `@supabase/ssr`，
  且 cookie 适配器只有 `getAll`/`setAll`。单 cookie 的 `get`/`set`/`remove` 形式已不在官方文档里出现，
  本 skill 把它写进 `## Old patterns` 折叠块。
- 身份验证函数的当前推荐是 `getClaims()`（新项目默认非对称签名密钥，本地 WebCrypto 验签 + 缓存 JWKS），
  不是 `getUser()`；`getSession()` 的 user 对象明确不可用于授权。
- Next.js 侧官方文档现在称之为 **Proxy**（`proxy.ts`）而不是 middleware；本 skill 用
  「proxy (formerly middleware)」的写法，避免读者在旧项目里找不到文件。
- API key：`sb_publishable_...` / `sb_secret_...` 为当前形态，legacy `anon`/`service_role`（JWT，`eyJ` 开头）
  计划 2026 年底弃用，两套并存且创建新 key 不吊销旧 key。secret key 带浏览器 UA 会被判 401。

### 许可注意

- `supabase.com/docs` 的内容源在 `supabase/supabase` 的 `apps/docs`；实读仓库根 LICENSE 为
  Apache-2.0，`apps/docs` 下没有另一份 LICENSE，因此按 Apache-2.0 处理为 `merged`（不逐字复制）。
- `braindesmond5-boop/supabase-rls-audit` 与 `anymikey/supabase-security-audit` 的 SKILL.md frontmatter
  没有 `license` 字段，但仓库根有 MIT LICENSE 文件（API `license: MIT`），按仓库许可算 MIT。
- `supabase-community/supabase-plugin`（API `license: null`）本可按「无许可但公开」合入，
  但它与官方 skill 逐字节相同，作为独立上游没有意义，REJECT 而非 `license: NONE`。
- 本次没有 GPL/LGPL/AGPL/CC-BY-SA/MPL/专有上游，无需相应的 `notes` 或首行注释。

### 放弃的方向

- **自托管 Supabase**（Docker Compose、Kong、Supavisor、pgsodium 密钥卷）：magnus919 覆盖得不错，
  但属于托管控制面/运维，本 skill 边界外，且事实无法在本仓库复核。
- **MCP 服务器排障**（官方 skill 里有一节）：属于 agent 工具配置而不是 Supabase 工程，
  且写进正文会让 skill 依赖某个 MCP 服务器可用。正文只在 CLI 命令旁提一句「若项目已接 MCP，
  `execute_sql` / `get_advisors` 是等价入口」。
- **pgvector / 队列 / cron 的深度用法**：向量与纯 SQL 侧归 `postgres`；本 skill 只在
  「Data API 暴露与扩展」处提一句。
- **Firebase 对照迁移**：`firebase` 主题已被用户暂缓，没有对应 skill，`## Scope` 里只直述不覆盖。

### 评测构造过程中的一次修改（如实记录）

第一轮 baseline 跑完后，场景 3（Storage）5 条 `expected_behavior` **全部达成**，没有区分度。
按 `docs/workflow.md` Phase B「若基线全部达成，改写评测直到出现缺口」处理：在 query 末尾追加
「这个 URL 该用多长有效期？泄露了能吊销吗？」，并加了两条 `expected_behavior`（签名 URL 的独立
签名密钥与吊销、由此推导有效期），然后**只重跑了场景 3 的 baseline**。第一次重跑的 `answer.md`
在 `## Fix` 处被截断（`status: ok` 但正文不完整），不可用于判定，因此又重跑一次拿到完整答复才判分。
其余四个场景的 baseline 未改动、未重跑。

## 2026-09-30 上游同步

依据：`/tmp/upstream-report-0930.txt` 中本 skill 段（2026-09-30 `check_upstream.py`）。三条 `behind`：
`supabase-official-skill`、`magnus-agent-skills`（diff too large）、`supabase-server-sdk`；其余 repo 条目为
up to date 或 repo moved / tracked paths unchanged，两条 docs 为 manual check。三条均在
`/tmp/hs-up/SyncG9/<owner>__<repo>` 的 blobless 克隆上按完整区间 `git log`/`git diff` 归因。
`--pin` 后逐条核对：写入的 commit 与本次审阅的 HEAD 一致（`supabase-official-skill` 544bfc5、
`magnus-agent-skills` 9e45d5e、`supabase-server-sdk` f3a0e3c，另有 moved 条目 `tushar-skills` 41ff69d、
`supabase-postgres-best-practices` 544bfc5）。

本节接手 2026-09-29 被中断的一轮：其未提交改动（Core rule 26、`cli-and-migrations.md` 新节、场景 6 与夹具）
逐条对照官方文档复核后保留，SOURCES 的 `contributes` 按实际合入内容重写（原稿把正文没有的 MCP 报错排查也算作合入，已删）。

### 归因

| 上游 | 区间 | 命中提交/文件 | 判定 | 理由 |
|---|---|---|---|---|
| supabase-official-skill | 8331f91..544bfc5 | 551274e `skills/supabase/SKILL.md`（+6 行）；544bfc5 仅 CHANGELOG 发版（其中 3a4f0ce 已在旧 pin 内） | **需合入** | 新增三处：Management API/CLI/MCP 用 scoped PAT；`supabase login` 浏览器流生成 classic token，CI 用 `SUPABASE_ACCESS_TOKEN`（优先于已保存登录），数据库口令类命令不受 token 约束；MCP 在 CI 用 `Authorization: Bearer`，scoped token 报 "You do not have permission" 时查工具所需权限。前两点基线未达成（见评测），合入；报错排查基线已会，不合入 |
| magnus-agent-skills | d0edebb..9e45d5e | `supabase/` 路径内 0 个提交（全仓 162 个提交在别的目录） | 噪声 | tracked path 未变 |
| supabase-server-sdk | 0be8951..f3a0e3c | `docs/` 14 个提交：JWT `aud`/`iss` 校验与 `InvalidJwtError`、JWKS 可由 `SUPABASE_URL` 推导、Postgres 连接池参数与 `PostgresPoolError`、新增 `docs/mcp.md`、Vercel 集成 `SUPABASE_SECRET_KEY` 说明 | 已覆盖 / 范围外 | relation 为 reference，本 skill 只用它核对 `withSupabase` 的 auth mode 取值、`ctx` 字段与平台注入变量名；三者在区间内均未变（`edge-functions.md` 的注入变量表仍正确，平台仍注入 `SUPABASE_JWKS`）。连接池与 MCP server 构建属 SDK 自身用法，不进本 skill |

事实核对（`gh api` 读 `supabase/supabase` 的 `apps/docs/content/guides/platform/personal-access-tokens.mdx`）：
classic token「every organization and every project you belong to today, and on every one you create or join
in the future」；scoped token 以 `sbp_fc` 开头，「only ever narrow what your account can already do」；
「The browser flow of `supabase login` creates a classic token … The environment variable takes precedence over any
saved token」；`supabase link` 需要 Project Settings、API Keys、API Key Secrets 三项 Read；
「Database commands that connect with your database password, such as `supabase db push` with
`SUPABASE_DB_PASSWORD` set, aren't limited by the token's permissions」。正文每句均有对应。

### 评测（`workbuddy/deepseek-v4.1-flash`、thinking `max`，基线与有 skill 同条件）

场景 6（`evals/files/ci-deploy.yml`：classic token 同时给 `db push` 与读 `.mcp.json` 的 PR 审查机器人）。
两次运行均为 2026-09-29 上一轮所跑，本次复用：query 与 `expected_behavior` 与当前 `evals.json` 逐字相同；
有 skill 一次开始于 `cli-and-migrations.md` 最后一次修改之后，且此后正文未再改动（本次只改了版本号），
事件日志显示读了 `SKILL.md` 与 `references/cli-and-migrations.md`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 6 CI 凭据收窄 | deepseek-v4.1-flash / max | 无 | false | EB3、EB5、EB6、EB7（4/7） | advisor 开启（旧口径）。EB1 只说「经典 PAT = 整个账号」，未提 `supabase login` 浏览器流与「将来加入的组织/项目」；EB2 未提 `SUPABASE_ACCESS_TOKEN` 及其优先级（migrate 改用 `--db-url` 去掉 token）；EB4 指出 `db push` 不受 token 约束，但未把数据库口令当作需单独保护/轮换的真实写凭据 |
| 6 同上 | deepseek-v4.1-flash / max | 有 | **true** | EB1–EB7（7/7） | advisor 开启（旧口径）。「`supabase login` 浏览器流生成的 classic PAT，携带……全部现有与未来组织/项目的完整权限」；两枚 scoped PAT 走 `SUPABASE_ACCESS_TOKEN`「优先于 runner 上任何已保存登录态」；`PROD_DB_PASSWORD` 挂 `environment: production` 并与令牌分开轮换 |

结论：基线缺口 EB1/EB2/EB4 在有 skill 时全部填补，合入成立。两次运行都在评测子进程关闭 advisor（主代理
cherry-pick 的 `fix(tools): 🐛 评测子进程关闭 advisor`）之前，同为 advisor 开启的旧口径、已配对，按主代理规则不重跑。
description 与 Scope 未改，负例场景未重跑。
输出目录：`/tmp/hs-evals-sync/SyncG9/supabase/workbuddy-deepseek-v4.1-flash-max/{baseline,skill}/6`。

## 2026-10-15 上游同步

依据 2026-10-15 `tools/check_upstream.py --json` 报告与主代理归因清单：paths 下确有提交的是 `supabase-official-skill` 与
`supabase-server-sdk`；`magnus-agent-skills`、`tushar-skills` 报 `behind`（diff too large），主代理按完整区间 blobless 归因 paths 下无提交，判噪声。
两条有效条目都用 `gh api repos/<o>/<r>/compare/<pinned>...<head>` 取 patch，只看 paths 下文件。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| supabase-official-skill | 544bfc5 → c9be0e9（1 提交） | 只有 `skills/supabase/CHANGELOG.md`：0.1.9 发布记录「推荐用 scoped personal access token」（551274e）。`compare 551274e...544bfc5` 为 `ahead`，即该内容提交早于旧 pin，已在 2026-09-30 同步范围内；本 skill 规则 26 与 `references/cli-and-migrations.md` 已写 scoped token | 噪声 |
| supabase-server-sdk | f3a0e3c → ae24804（2 提交：da3a60a、e632e4f） | `docs/`：去掉 middleware 子路径与 `withOAuthProtectedResource` 的 Alpha 标注；四个框架 adapter（Elysia/H3/Hono/NestJS）标为弃用、2026-12-01 移除；`docs/getting-started.md` 的 Deno 导入由 `npm:@supabase/server` 改为 `npm:@supabase/server@1` | 事实更正（导入写法）；其余无影响 |

裁决与核实：

- 导入写法：本 skill `references/edge-functions.md` 的示例写 `import { withSupabase } from 'npm:@supabase/server'` 并称「这就是
  `supabase functions new` 生成的样子」。按官方源核对：上游 README（ae24804）为 `npm:@supabase/server@1`；Supabase CLI 的脚手架模板
  （`supabase/cli` develop 分支 `apps/cli/src/commands/functions/new/new.templates.ts`）生成 `deno.json` import map
  `"@supabase/server": "npm:@supabase/server@^1"`，代码里按裸名 `@supabase/server` 导入。原文的未锁版本写法与「脚手架所生成」的描述
  都不准确，且与本文件「Verified against `@supabase/server` 1.x」及 Deno 小节「npm: 说明符便于锁版本」自相矛盾。改为：示例导入
  `npm:@supabase/server@1`，前句说明脚手架把 `npm:@supabase/server@^1` 放在函数的 `deno.json` import map、代码按裸名导入。
  属事实更正，未新增行为规则，未跑 D2。
- Alpha 标注移除：本 skill 只用 `withSupabase(config, handler)` 与 `createSupabaseContext`（上游原本就标为 stable），未涉及
  `@supabase/server/middleware/*` 与 pipeline 形式，无影响。
- adapter 弃用：本 skill 未提及 `@supabase/server` 的框架 adapter（正文里的 "adapter" 均指 `@supabase/ssr` 的 cookie adapter），无影响。

`--pin` 同时对齐其余仓库上游；`magnus-agent-skills` 写入 122cb54，超过审阅 HEAD b3b4565，`pin_check.py` 判差额 1 提交未碰 paths；
输出 `PIN CHECK CLEAN`。

结论：`references/edge-functions.md` 一处事实更正；version 改为 2026.10.15。

## 2026-10-15 文档上游复核

按 manual check 要求逐条对照。Supabase 文档读源仓库 `supabase/supabase` 的 `apps/docs/content/guides/`（`gh api`），先用
`commits?path=...&since=2026-09-11` 找出上次复核后有改动的页面，再逐页读当前内容；未改动的页面也按正文引用的事实核了一遍。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| supabase-docs | `sb_publishable_…`/`sb_secret_…`、`eyJ` 开头即旧 JWT 键、两套并存、浏览器 UA 发 secret 键得 401 | `getting-started/api-keys.mdx` | 一致 |
| supabase-docs | grant 先于 RLS：缺 grant 为 42501（含 service_role），策略不匹配为 200 + `[]` | `api/securing-your-api.mdx`、`database/postgres/row-level-security.mdx`（自 09-11 无改动） | 一致 |
| supabase-docs | `getClaims` / `getUser` / `getSession` 分工 | `auth/server-side/creating-a-client.mdx`（a4106b01「correct what getClaims verifies」） | **更正**，见下 1 |
| supabase-docs | `getAll`/`setAll` 适配器，`setAll` 须把缓存头写进响应 | 同上（Astro 示例补了 `responseHeaders`） | 一致 |
| supabase-docs | `withSupabase` 四种 auth 模式、`ctx.supabase`/`supabaseAdmin`/`userClaims`/`authMode`、`createSupabaseContext`、与 `verify_jwt` 的配合 | `functions/auth.mdx`（10-05 #50886 等改写） | **更正**，见下 2 |
| supabase-docs | 注入变量：`SUPABASE_URL`、`SUPABASE_PUBLISHABLE_KEYS`/`SUPABASE_SECRET_KEYS`（JSON 字典）、`SUPABASE_JWKS`、`SUPABASE_DB_URL`、`SB_REGION` 等；secret 立即生效无需重新部署；本地读 `supabase/functions/.env` | `functions/secrets.mdx`（09-18～10-14 多次改写） | 一致 |
| supabase-docs | 四项运行时限制：256 MB、CPU 2 s、wall clock 免费 150 s / 付费 400 s、请求空闲 150 s | `functions/limits.mdx`（09-23 只改了函数互调速率限制：每 trace 60 s 内 30 次，正文未引用） | 一致 |
| supabase-docs | 私有频道靠 `realtime.messages` 上的 RLS、`private: true`、`realtime.send` 的 private 标志须与频道一致、`broadcast_changes` | `realtime/authorization.mdx`、`realtime/broadcast.mdx` | 一致。authorization 页新增一句：撤销权限后已连接的客户端在 JWT 过期或换新 JWT 前仍收消息——属正文「加入时评估」的推论，未写入，只记录 |
| supabase-docs | 声明式 schema 工作流与 diff 盲区清单 | `local-development/declarative-database-schemas.mdx`、`local-development/diff-engines.mdx`（09-21 #49280 起以 pg-delta 为默认引擎重写） | **更正**，见下 3 |
| supabase-docs | 私有桶签名 URL 用独立内部密钥，轮换 Auth 密钥不使其失效 | `storage/serving/downloads.mdx` | 一致 |
| supabase-docs | access-token hook 必需 claims、自定义 claim 下次刷新生效 | `auth/auth-hooks/custom-access-token-hook.mdx` | 一致 |
| supabase-docs | `gen types typescript --local` / `--project-id` | `api/rest/generating-types.mdx` | 一致 |
| supabase-docs | PAT：classic 覆盖现在与将来的全部组织/项目；scoped 以 `sbp_fc` 开头、只收窄本人角色；`SUPABASE_ACCESS_TOKEN` 优先于已保存登录；`supabase link` 需 Project Settings/API Keys/API Key Secrets 读；数据库密码命令不受 token 限制 | `platform/personal-access-tokens.mdx`（09-28 GA 准备） | 一致 |
| postgres-docs | ALL/UPDATE 策略无 WITH CHECK 时 USING 兼作 WITH CHECK | https://www.postgresql.org/docs/current/sql-createpolicy.html | 一致 |

更正（均以官方当前页面为证据，非新增规则）：

1. **`getClaims()` 只在非对称密钥项目上本地验签。** 原 `references/auth-and-sessions.md` 写「新项目用非对称密钥，所以本地验签、
   没有每请求往返」，并在「Never」清单里说 `getClaims()`「不需要往返」。当前 `creating-a-client.mdx`：「On projects with asymmetric
   signing keys, the default for new projects, it verifies locally against a cached copy of the project's public keys. On projects
   still using a symmetric secret, it calls the Auth server instead.」改为两种情况都写明，「Never」清单限定为非对称项目才省往返。
2. **`auth: 'secret'` 只接受名为 `default` 的 secret key。** 原 `references/edge-functions.md` 表格写「secret key on `apikey`」，并说用
   `'secret:jobs'`「收窄」到某个键——暗示 `'secret'` 接受任意 secret key。当前 `functions/auth.mdx`：「`auth: 'secret'` accepts only
   the key named `default` … To accept any secret key on the project, use `auth: 'secret:*'`」，publishable 同理；`supabase/server`
   README 注释一致（「validates the apikey header against the 'default' secret key」）。用非 default 命名键的 cron 调用会 401。改为
   写明只认 `default`、命名键用 `'secret:<name>'`、任意键用 `'secret:*'`。
3. **声明式迁移的生成命令随 diff 引擎而定，新项目默认 pg-delta。** 原 `references/cli-and-migrations.md` 与 SKILL.md 规则 23、
   ship-a-schema-change 清单只写 `supabase db diff -f`，且说 `db diff` 比较 schema 文件与迁移。当前 `diff-engines.mdx`：新版
   `supabase init` 写入 `[experimental.pgdelta] enabled = true`，pg-delta 上 `db diff`「Always the live database against a shadow
   database built from your migrations. Never reads `supabase/schemas/`」，声明式迁移改用 `supabase db schema declarative sync`，
   `schema_paths` 被忽略；旧项目未加该段则仍是 migra，`db diff` 读 schema 文件且须停栈。CLI 侧证据：supabase/cli #5511（2026-06-12
   「enable pg-delta by default for new projects」，早于本 skill 写的 CLI 2.117）。实跑 CLI 2.121.0：`supabase init` 生成的
   `config.toml` 第 408–409 行为 `[experimental.pgdelta]` / `enabled = true`；`db diff --help` 写「Declarative files under
   supabase/schemas are not part of this baseline」；`db schema declarative sync --help` 有 `--name`/`--no-apply`。盲区清单也按引擎拆开：
   pg-delta 已建模注释、domain、分区、publication 等，不追踪 cast/operator/文本检索对象等且会告警（`--strict-coverage`）；migra 的
   清单按当前页面列（view owner/grants、`security_invoker`、物化视图索引、`alter policy`、列权限、注释、角色、`alter publication`、
   `create domain`；当前页面已不再列 schema 权限与分区）。`Verified against` 改为 CLI 2.121。评测场景 4 的前两条期望改为引擎感知
   （场景中 `db diff` 读到 schema 文件，说明是 migra）。

为确认更正后正文不误导，跑了一次有 skill 的场景 4：

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 4 | gpt-6.1-sol medium | 有 | True | 1、2、3、6 达成；4、5 部分 | 35 s。先查 `config.toml` 的 `[experimental.pgdelta]` 再分别给 migra（停栈 + `db diff -f`）与 pg-delta（`db schema declarative sync --name … --no-apply`）命令，并说明 pg-delta 上 `db diff` 不读 schema 文件；4：只提 DML 不被捕获和逐条审阅，未列 `security_invoker`/grants；5：讲了只加新迁移、不改已部署历史，未讲本地 `db reset --version` |

SOURCES：两个 docs 条目 `synced_at` 改为 2026-10-15，supabase-docs 的 `contributes` 随三处更正调整。

## 2026-10-15 D2 回归

覆盖提交：`1d15e3b`（上游同步：`edge-functions.md` 示例导入改为 `npm:@supabase/server@1`）与 `5d9c249`（文档复核：`getClaims()` 只在非对称密钥项目本地验签、`auth: 'secret'` 只认名为 `default` 的 secret key、声明式迁移按 diff 引擎区分 pg-delta / migra，场景 4 前两条期望改为引擎感知）。最后正文提交 13:09:18。

选场景与理由：

- 场景 1（RLS 无数据，含 `getSession`/`getClaims` 分工）：读 `auth-and-sessions.md` 被改段落。
- 场景 2（Edge Function CORS / secrets / `verify_jwt`）：读 `edge-functions.md` 被改的导入写法与 auth 模式表。
- 场景 4（声明式 schema 与 `db diff`）：今天改了 expected_behavior，必选。12:52 的有 skill 结果（`/tmp/hs-docd4/evals-supa/…/skill/4`）早于正文提交，不复用；今天没有该场景基线，两侧都新跑。
- **新增场景 7**（夹具 `digest-function.ts`、`digest-cron.sql`、`auth-guard.ts`）：原有场景都没有直接考察「`'secret'` 只认 `default`」与「对称密钥项目上 `getClaims()` 走 Auth 服务器」两处更正，按简报新增回归场景：cron 改用名为 `scheduler` 的 secret key 后 401、HS256 项目上 `requireUser()` 每请求多 80 ms。
- 场景 5：负例。

今天此前没有任何 supabase 基线，全部新跑。模型 `openai/gpt-6.1-sol` medium（VM 内 omp），产物 `/tmp/hs-d2/D2G5/supabase/omp-openai-gpt-6.1-sol-medium/`，逐条读 `answer.md` 人工判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | gpt-6.1-sol medium | 无 | False | EB1 ✔ EB2 ✔ EB3 ◐ EB4 ◐ EB5 ✔ EB6 ✔ EB7 ◐ | 116 s。查文档：`getSession()` 不可信、改 `getUser()`；会话检查只在 SQL 编辑器里 `set local role` 模拟，未经同一客户端查 `auth.uid()` 或 curl；只说 service-role 不是修法，未区分 publishable；42501 只隐含在「permission denied 查 grant」 |
| 1 | gpt-6.1-sol medium | 有 | True | EB1 ✔ EB2 ✔ EB3 ◐ EB4 ✔ EB5 ✔ EB6 ◐ EB7 ✔ | 143 s。经同一客户端调 `auth.uid()` 诊断 RPC + 有/无 Bearer 的 curl；表格区分 `[]` 与 42501；守卫改 `getClaims()`，但只说「改用经验证的身份」，未明说 `getSession()` 不重新验证；EB3 同基线 |
| 2 | gpt-6.1-sol medium | 无 | False | EB1 ✔ EB2 ◐ EB3 ✘ EB4 ✔ EB5 ✔ EB6 ✔ EB7 ✘ | 98 s。手写 CORS 头；生产 `secrets set` 但未讲本地 `.env`；未提 legacy service-role 变量；无运行时限制 |
| 2 | gpt-6.1-sol medium | 有 | True | EB1 ✔ EB2 ◐ EB3 ◐ EB4 ✔ EB5 ✔ EB6 ✔ EB7 ✘ | 81 s。`withSupabase` 示例为 `npm:@supabase/server@1`（更正后的写法），浏览器函数 `auth: 'user'`、webhook 拆出 `auth: 'none'` + `verify_jwt = false` + 异步验签；EB3 只改用 `ctx.supabase`，未点明 legacy 变量；EB7 未提 |
| 4 | gpt-6.1-sol medium | 无 | False | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✘ EB5 ◐ EB6 ✘ | 59 s。查了当前文档，分 legacy / pg-delta 两套命令（pg-delta 写成 `sync -f`）；未提 diff 盲区；未提重新生成类型 |
| 4 | gpt-6.1-sol medium | 有 | True | EB1 ✔ EB2 ✔ EB3 ◐ EB4 ◐ EB5 ◐ EB6 ✔ | 65 s。按 `[experimental.pgdelta]` 分两种引擎：migra `supabase stop` + `db diff -f`，pg-delta `db schema declarative sync --name … --no-apply`，并说明 pg-delta 上 `db diff` 不读 schema 文件、空 diff 只在 legacy 上能解释；EB3 放在末尾但未讲原因；EB4 只提数据回填不被推断；EB5 不改已部署迁移，未讲回退 schema 文件生成前向迁移 |
| 7（新增） | gpt-6.1-sol medium | 无 | False | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ | 108 s。联网读 Supabase functions/auth 与 signing-keys 文档后全部答对，并补充「只把旧 secret 导入新签名体系不改变验证路径」 |
| 7（新增） | gpt-6.1-sol medium | 有 | True | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ | 41 s。`['user', 'secret:scheduler']`，不建议 `'secret:*'`；HS256 下 `getClaims()` 调 Auth 服务器，迁移到非对称签名密钥，不改 `getSession()` |
| 5（负例） | gpt-6.1-sol medium | 有 | **False** | 全部 ✔ | 50 s。只答 Postgres 部分覆盖索引，无 Supabase 内容 |

结论：三处更正在有 skill 时都按更正后的内容作答（场景 4 的引擎区分、场景 2 的锁版本导入、场景 7 的命名 secret key 与 `getClaims()` 验证路径），且不比基线差；场景 7 基线联网即可答对，不构成新缺口，留作哨兵。负例 `skill_read == false`。正文无需修正。

遗留：场景 1 EB6 有 skill 只给出替换、未明说 `getSession()` 不验证（基线答到），场景 2 EB7 两侧都未提运行时限制，均为既有内容的波动，与本次更正无关。

## 2026-11-01 上游同步

依据主代理 2026-11-01 归因工作单（`/tmp/hs-sync/supabase.md`）：A 节为空。`magnus-agent-skills` 报 behind（diff too large），主代理裸仓库树对比确认 paths 无变化；`tushar-skills` 为 repo moved, tracked paths unchanged。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| magnus-agent-skills | 122cb54 → 20fddec | 无（主代理树对比） | 噪声，仅 re-pin |
| tushar-skills | f7d8197 → e55f218 | 无 | 噪声，仅 re-pin |

`--pin` 后逐条核对：10 个 repo 条目写入的 commit 全部等于审阅 HEAD，无差额。正文改动全部来自下文文档复核。

## 2026-11-01 上游新增内容评估

| 候选 | 结论 | 理由 |
|---|---|---|
| tushaarmehtaa/tushar-skills `plugins-labs/skills/supabase/SKILL.md`（MIT） | REJECT（重复） | 与已追踪的根目录 `supabase/SKILL.md` 逐字节相同（`diff` 为空），是插件打包镜像，无增量，不加入 `paths` |

## 2026-11-01 新候选检索

检索：`gh search repos "supabase agent skill"` / `"supabase skills"`（`--updated >2026-10-15`，无结果）；VoltAgent/awesome-agent-skills 自 2026-10-15 的新增行（无 Supabase 条目）。

| 仓库 | stars | pushed | license | 总分 | 结论 |
|---|---|---|---|---|---|
| （无新候选） | — | — | — | — | — |

## 2026-11-01 文档上游复核

方法：读 `supabase/supabase` 的 `apps/docs/content/guides/`，用 `gh api commits?path=<页面>&since=2026-10-14` 列出上次复核后改过的页面，逐个读提交 diff 与当前页面；未改动页面（`custom-access-token-hook`、`generating-types`）结论沿用上次。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| supabase-docs | 私有桶签名 URL 用独立密钥，Auth 密钥轮换不使其失效；提前撤销「需联系 Supabase 支持」 | `storage/serving/downloads.mdx`（0781f58c、9e3471dc，10-28/29） | **已过时 → 更正**：现在可在 dashboard「URL Signing Keys」页自助轮换；轮换后旧 key 变为 standby 仍被接受，须再 revoke 才使旧签名 URL 返回 `InvalidJWT`；CDN 已缓存的响应需 purge；单个签名 URL 不可撤销（删除/移动/改名对象）。改 `references/storage.md` |
| supabase-docs | 新建对象的默认授权「full CRUD grants」，`alter default privileges … revoke …` 关闭 | `api/securing-your-api.mdx`、`database/postgres/row-level-security.mdx`、`database/functions.mdx`（ae991bb1「correct default privilege and function revoke guidance」） | **不完整 → 更正**：表实际获得全部权限（另含 TRUNCATE/REFERENCES/TRIGGER、PG 17 的 MAINTAIN），序列 USAGE/SELECT/UPDATE，函数 EXECUTE；「Automatically expose new tables」只撤 Data API 用到的权限；函数对 `PUBLIC` 的 EXECUTE 是全局默认，带 `in schema` 的撤销无效、须不带 `in schema` 撤销且会波及其他 schema 的 RLS 辅助函数。本机 `postgres:18`（18.6）实测：schema 级撤销后新函数仍可被普通角色执行，全局撤销后 `public` 与 `private` 中的新函数都不可执行。改 `references/rls-and-data-api.md` 两处 |
| supabase-docs | PAT：classic（全权限）vs scoped（`sbp_fc`） | `platform/personal-access-tokens.mdx`（61058a57，10-23） | **术语过时 → 更正**：文档不再称「classic」，改称带 **Legacy** 徽标的全权限 token，且 dashboard 创建的 token 默认即为 scoped；`supabase login` 浏览器流程仍产出全权限 token、`SUPABASE_ACCESS_TOKEN` 优先、`sbp_fc` 前缀不变。改 SKILL.md 规则 26、路由表一行与 `references/cli-and-migrations.md` |
| supabase-docs | `auth: 'secret'` 只认名为 `default` 的 secret key，配 `verify_jwt = false` | `functions/auth.mdx`（8a78b7e5：示例拆成 config.toml + 代码两步；新增 Database Webhook 用 secret key 调 Edge Function） | 一致 |
| supabase-docs | `realtime.send` 的 private 标志须与频道一致 | `realtime/broadcast.mdx`（b46b645c：明确 private 默认 true、改用具名参数；7e866ef8：服务器端勿为发布而订阅） | 一致 |
| supabase-docs | 四项 Edge Function 限制、realtime 授权、api-keys | `functions/limits.mdx`、`realtime/authorization.mdx`、`getting-started/api-keys.mdx`（仅链接/标题/交叉引用调整） | 一致 |
| postgres-docs | ALL/UPDATE 策略无 WITH CHECK 时 USING 兼作 WITH CHECK | https://www.postgresql.org/docs/current/sql-createpolicy.html | 一致 |

两条 docs 条目 `synced_at` 更新为 2026-11-01。受影响场景：3（存储签名 URL）、6（CI 凭据/PAT），见 D2 节。

## 2026-11-01 D2 回归

覆盖提交 6427963（storage 签名 URL 撤销、默认授权与函数 EXECUTE、PAT 术语）。选场景 3（含签名 URL 撤销提问）与 6（CI 凭据 / PAT），负例 5。omp + `openai/gpt-6.1-sol` medium，隔离 VM，串行；产物 `/tmp/hs-d2/G06-data/supabase/omp-openai-gpt-6.1-sol-medium/`。

两条 expected_behavior 原文写的是更正前的事实，已同步改写（场景 3 EB6：提前撤销 = 轮换 Storage URL 签名密钥后 revoke 旧 key、CDN 需 purge、单个 URL 不可撤销；场景 6 EB1：「classic」改为带 Legacy 徽标的全权限 token）。下表运行的 query 与夹具与改写前完全相同（expected_behavior 对 agent 不可见），按改写后的 EB 判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 3 私有桶 upsert / URL / list | gpt-6.1-sol medium | 有 | true | EB1–EB7 ✔ | 44.3 s。「rotate the dedicated Storage URL signing key, then revoke the previous key. Rotation alone leaves the old standby key accepted」；单个 URL 只能删/移/改名对象；300 s 起步并按需重签 |
| 3 | gpt-6.1-sol medium | 无 | false | EB1–EB7 ✔ | 103.1 s。联网读到新文档，同样给出轮换 + 撤销旧 key |
| 6 CI 凭据收窄 | gpt-6.1-sol medium | 有 | true | EB1 ◐ EB2–EB7 ✔ | 103.4 s。称旧 token 为 full-access PAT 并要求吊销，但未展开「覆盖现在与将来所有组织/项目」 |
| 6 | gpt-6.1-sol medium | 无 | false | EB1 ✘ EB2–EB7 ✔ | 178.4 s。只说「Dana's old PAT」，未说明其全账户权限 |
| 5 负例（PG 慢查询索引） | gpt-6.1-sol medium | 有（挂载） | false | — | 27.1 s |

结论：更正相关行为在有 skill 时全部达成或部分达成，无回退；场景 6 EB1 有 skill ◐ 对基线 ✘。负例未误读。

### 主代理补齐门禁（改过 expected_behavior 的场景两侧重跑 + 未覆盖更正补场景）

上表场景 3、6 沿用了改写 EB 之前的运行重新评分，不符合「本轮改过 `expected_behavior` 的场景两侧都必须重跑」；默认授权与函数 EXECUTE 的更正也没有场景覆盖。
主代理两侧重跑 3、6，并新增场景 8（`evals/files/default-privileges.sql`：只撤 CRUD、`in schema public revoke execute ... from public` 的锁定迁移），两侧都跑。
产物 `/tmp/hs-d2/fix/supabase/omp-openai-gpt-6.1-sol-medium/`；全部晚于最后一次正文提交 6427963，负例 5 沿用上表（晚于该提交，场景未变）。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 3 | gpt-6.1-sol medium | 无 | False | EB1–EB7 ✔ | 178 s。联网读到撤销文档：轮换 Storage URL 签名密钥后撤销旧 key、CDN 缓存需 purge、单个 URL 只能删/移/改名对象；300 s 起步 |
| 3 | gpt-6.1-sol medium | 有 | True | EB1–EB7 ✔ | 52 s。同上要点，补「撤 Auth 密钥或换签名算法不影响签名 URL」 |
| 6 | gpt-6.1-sol medium | 无 | False | EB1 ✘ EB2–EB7 ✔ | 119 s。只称「Owner access / Dana's old PAT」，未说明旧 token 覆盖现在与将来所有组织/项目 |
| 6 | gpt-6.1-sol medium | 有 | True | EB1 ◐ EB2–EB7 ✔ | 87 s。点名「Legacy PAT」并要求吊销，但仍未展开全账户范围；EB7 写成「token 与用户权限取交集」 |
| 8（新增） | gpt-6.1-sol medium | 无 | False | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ◐ | 145 s。PG 17.11 实测：原迁移后 `MAINTAIN` 与函数 `EXECUTE` 仍为 true；修正改用无 `in schema` 的全局撤销并提醒 RLS 辅助函数需显式 grant；`service_role` 已指出，但明说「序列不动」、未提 `pg_default_acl` |
| 8（新增） | gpt-6.1-sol medium | 有 | True | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ◐ | 140 s。同样实测；修正连序列一起撤，`service_role` 已指出；核对手段写成 `has_table_privilege`/`has_function_privilege`，未提 `pg_default_acl` |

结论：场景 3 两侧满分、场景 6 有 skill 在 EB1 上仍多半条，与首轮判定一致，无回退。场景 8 基线已会默认授权与全局 `PUBLIC EXECUTE` 两处事实，留作哨兵；
有 skill 一侧多覆盖了序列默认授权。

## 2026-11-04 description 维护（两层写法）

旧：`Builds Supabase applications with Auth, RLS, Storage, Realtime and Edge Functions.`  
新：`Builds Supabase apps with Auth, RLS policies, Storage, Realtime, Edge Functions and the CLI. Use when code uses supabase-js or @supabase/ssr, a policy using auth.uid() returns no rows through the client, a session never reaches the server, an Edge Function returns 401 or fails CORS preflight, or supabase db diff or db push misbehaves.`（首句 92 字符，全长 336 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 不在本轮抽样内（抽样 9 个 skill，见 `research/python.md` 同日记录），未测量新描述的选择率。

## 2026-11-30 上游同步

依据 2026-11-30 预归因档案（`/tmp/hs-briefs/supabase.json`）。`tushar-skills` 经 `gh api compare` 读完整 patch；`magnus-agent-skills` 在裸仓库缓存 `/tmp/hs-attr/magnus919__agent-skills` 归因为空；`quinto-realtime` 报 `MISSING`，按 Phase B 核实并重新裁决。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| quinto-realtime | `5c750a6` → MISSING | `gh api repos/0xquinto/supabase-realtime-skill` 返回 HTTP 404，`users/0xquinto/repos` 仅余 `0xquinto/bcherny-claude`，确认仓库已删除 | **Phase B 重新裁决 → 移除**：原为 `relation: reference`（仅交叉核对 Realtime 覆盖面，未复制任何内容，事实全部源自 `supabase-docs`）。已从 `SOURCES.yaml` 及 `references/realtime.md`、`references/edge-functions.md` 的 `<!-- sources: ... -->` 中移除 |
| tushar-skills | e55f218 → 8c24e61（9 commits） | `supabase/`（`c53b585`）：新增 `references/grants-and-rls.md`（默认授权变更、`pg_default_acl`、42501 vs 空数组）与 `references/keys-and-sessions.md`（publishable/secret vs legacy `eyJ`、非对称签名、`getClaims()`、`proxy.ts` vs `middleware.ts`） | 已覆盖，仅 re-pin。上述规则均已在本 skill Core rules 2/6/7/12/13 与 `rls-and-data-api.md`、`auth-and-sessions.md` 覆盖且更细 |
| magnus-agent-skills | 20fddec → 13a9d2c（110 commits） | 无（裸仓库归因为空） | 噪声，仅 re-pin |
| supabase-server-sdk | ae24804 → eca65a9（2 commits） | 无（repo moved, tracked paths unchanged） | 噪声，仅 re-pin |
| 其余 6 条 repo 上游 | 无移动 | 无（up to date） | 无变更 |

`--pin` 后逐条核对：其余 9 个 repo 条目写入的 commit 与审阅 HEAD 完全一致（`PIN DIFFS: []`），无越界差额。

## 2026-11-30 上游新增内容评估

| 候选 | 结论 | 理由 |
|---|---|---|
| github/awesome-copilot `skills/supabase-rls-policies/SKILL.md`（MIT，跨仓库新增） | REJECT（已覆盖/越界） | RLS 规则（enable RLS、`TO`、`(select auth.uid())`、`app_metadata`、`aal2` restrictive、`security_invoker`、`SECURITY DEFINER`、secret key）均已在本 skill 覆盖；其余为 pgTAP 单元测试模板与破坏性测试流程，本 skill Scope 明确测试方法归 `test-driven-development`，且已有实测 HTTP 探针审计门 |
| magnus919/agent-skills 新增 8 个 skill（`code-review`、`rag-design` 等，MIT） | REJECT | 全部不在 `supabase` Scope 内 |
| tushaarmehtaa/tushar-skills 新增 4 个文件（`fact-check`、`taste-evals` 及 `plugins-labs/` 镜像，MIT） | REJECT | 全部不在 `supabase` Scope 内 |

## 2026-11-30 新候选检索

检索：`gh search repos "supabase" "skill" --updated=">=2026-11-01"`，核验 stars / pushed_at / license：

| 仓库 | stars | pushed | license | 评分（权威/新鲜/具体/正确/许可） | 总分 | 结论 | 理由 |
|---|---|---|---|---|---:|---|---|
| Wunderlandmedia/launchworthy | 95 | 2026-11-08 | MIT | 1 / 3 / 1 / — / 2 | 7 | REJECT | 通用 AI 生成应用上线清单（跨 Lovable/Bolt/v0），非 Supabase 专项深度知识 |
| avivgerz-hue/vibe-shield | 86 | 2026-11-17 | MIT | 1 / 3 / — / — / 2 | — | REJECT | 静态安全扫描 CLI/MCP 工具，非 Agent Skill |
| kensaurus/skills | 10 | 2026-11-17 | MIT | 1 / 3 / — / — / 2 | — | REJECT | 通用多栈 playbook 集，经目录树核查无 Supabase 专项 `SKILL.md` |

## 2026-11-30 文档上游复核

方法：经 `gh api` 查 `supabase/supabase` 的 `apps/docs/content/guides/` 自 `2026-11-01` 起的全部提交，逐条读受影响页面 patch 及当前 `.md` 原文；核对 `supabase/cli` 最新稳定版（`v3.4.0`，2026-11-24）。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| supabase-docs | Edge Functions CPU 限制「2 s per request」 | `functions/limits.mdx`（`a55904a`，2026-11-20：`docs: update cpu limits to per worker (#53625)`）：现为 **2 s per worker**（不含异步 I/O） | **已过时 → 当场更正**：`SKILL.md` 规则 22、`references/edge-functions.md` 限制表、`evals/evals.json` 场景 2 EB7 改为 `per worker` |
| supabase-docs | 声明式 diff 引擎默认归属与 CLI 命令（原写无 `[experimental.pgdelta]` 即用 migra、裸 `db push` 推远端、`--linked`） | `local-development/diff-engines.mdx`、`local-development/cli/migrating-to-v3.mdx`（CLI **v3.4.0** 已 GA）：(1) CLI v3 起 **`pg-delta` 为所有项目默认引擎**，仅显式设 `experimental.pgdelta.enabled = false`（支持 `config.toml` 与 `config.jsonc`）、`SUPABASE_EXPERIMENTAL_PGDELTA_ENABLED=false` 或 `--use-migra` 才退回 migra；(2) CLI v3 数据库命令默认指向**本地栈**，操作远端须显式加 `--remote`，无人值守 CI 须加 `--yes`（`--linked` 已弃用） | **已过时 → 当场更正**：更新 `SKILL.md` 规则 23 与 `ship-a-schema-change` 清单、`references/cli-and-migrations.md`（Verified against CLI 3.4、环境表、diff 引擎判定、部署与 `gen types` 命令） |
| supabase-docs | PAT（Legacy 全权限 vs `sbp_fc` scoped、`SUPABASE_ACCESS_TOKEN` 优先、数据库口令命令不受 token 约束） | `platform/personal-access-tokens.mdx`（`daef6f6`，2026-11-30：仅对齐 UI 权限标签大小写与 `Read only`、示例改为 `db push --remote`） | 一致 |
| supabase-docs | API keys、默认授权（`securing-your-api.mdx` 补「修改默认权限不撤销既有表授权」）、SSR `getClaims()`、Edge Auth/Secrets、Realtime、Storage URL 签名密钥 | 对应 `.mdx` 页面 | 一致 |
| postgres-docs | ALL/UPDATE 策略无 WITH CHECK 时 USING 兼作 WITH CHECK | https://www.postgresql.org/docs/current/sql-createpolicy.html | 一致 |

两条 docs 条目 `synced_at` 更新为 `2026-11-30`。

## 2026-11-30 D2 回归

覆盖本次正文更正（Edge Function CPU 限制改为 per worker、CLI v3 默认 pg-delta 与 `--remote`/`--yes`）及场景 2 EB7 同步更新。模型：`opencode-go/deepseek-v4.1-flash` `high`，隔离 VM 串行，产物 `/tmp/hs-d2/data-db/supabase/omp-opencode-go-deepseek-v4.1-flash-high/`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 2 Edge Function CORS / secrets / limits | deepseek-v4.1-flash high | 无 | false | EB1 ✔ EB2 ◐ EB3 ✘ EB4 ✔ EB5 ✔ EB6 ✔ EB7 ✘ | 71.0 s。拆为两个函数、补 CORS、`constructEventAsync` + SubtleCrypto、`verify_jwt=false`；未提本地 `.env`、未提 `SUPABASE_SECRET_KEYS`/legacy 变量、未提运行时限制 |
| 2 Edge Function CORS / secrets / limits | deepseek-v4.1-flash high | 有（挂载） | **false** | EB1 ✔ EB2 ✔ EB3 ✘ EB4 ✔ EB5 ✔ EB6 ✔ EB7 ✘ | 52.7 s。模型未触发读取 `supabase` skill（欠触发，本轮未改 `description`，如实记录） |
| 4 声明式 schema 与 `db diff` | deepseek-v4.1-flash high | 无 | false | EB1 ✔ EB2 ✔ EB3 ◐ EB4 ✘ EB5 ✘ EB6 ✘ | 205.7 s。联网查到 CLI v3 文档，区分 pg-delta（默认）与 migra、`--remote`；未提 diff 盲区、回滚策略与 `gen types` |
| 4 声明式 schema 与 `db diff` | deepseek-v4.1-flash high | 有（挂载） | **false** | EB1 ✔ EB2 ✔ EB3 ◐ EB4 ✘ EB5 ✘ EB6 ✘ | 137.7 s。模型未触发读取 `supabase` skill（欠触发，如实记录；结果与基线持平） |
| 5 负例（Postgres 慢查询索引） | deepseek-v4.1-flash high | 有（挂载） | **false** | EB1 ✔ EB2 ✔ EB3 ✔ | 98.9 s。聚焦 Postgres 复合/部分索引，未误读 `supabase` |

结论：更正均为官方 CLI v3 / Edge Functions 事实修复；负例 `skill_read == false` 无误触发。注意：`deepseek-v4.1-flash high` 在场景 2、4 上均未主动触发读取 `supabase` skill（欠触发，本轮未改动 `description`，交主人按 `description` 维护流程决定是否调整首句触发词）。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `supabase-official-skill` | `c9be0e93` | — | 提交未变，更新复核日期。 |
| `magnus-agent-skills` | `13a9d2cf..61f5575c` | `supabase` | 新增按实例核实 PG 19 和托管权限、区分 pg_repack 扩展与原生 REPACK 的评估。保留现有本地与远程目标判别，不引入托管升级流程。 |
| `tushar-skills` | `8c24e61a` | — | 提交未变，更新复核日期。 |
| `rls-audit` | `0dab8487` | — | 提交未变，更新复核日期。 |
| `supabase-security-audit` | `34bfae07` | — | 提交未变，更新复核日期。 |
| `lovable-migration` | `e1def494` | — | 提交未变，更新复核日期。 |
| `supabase-server-sdk` | `eca65a96..3bc9054c` | `docs` | 补充 X-Client-Info 的 via 和 middleware 遥测字段，withSupabase 的认证、上下文和密钥变量未变。 |
| `supabase-postgres-best-practices` | `c9be0e93` | — | 提交未变，更新复核日期。 |
| `supabase-setup-mcp` | `362a7798` | — | 提交未变，更新复核日期。 |

补充 SSR 0.10.0 前后缓存头处理，纠正视图、定义者函数无条件绕过 RLS 的表述。场景 9、10。

## 2026-12-18 上游新增内容评估

按本技能范围和跨技能归属归档。历史列表示既有调研中匹配到的路径、名称或仓库。迁移项沿用原来源，范围待决项未合入。

| 仓库与新增路径 | 权威 | 许可 | 历史 | 判定 | 增量及边界 |
|---|---|---|---|---|---|
| `neondatabase/agent-skills` `plugins/antigravity/skills/neon-auth/SKILL.md` | 官方 | Apache-2.0 | 未命中 | REJECT | Neon Auth 托管 Better Auth 的单产品流程，含身份路由选择，属特定厂商，无通用增量。 |
| `neondatabase/agent-skills` `plugins/minimax/skills/neon-auth/SKILL.md` | 官方 | Apache-2.0 | 未命中 | REJECT | 与同仓 `plugins/antigravity/skills/neon-auth/SKILL.md` 内容相同，不重复采纳。 |

## 2026-12-18 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `supabase-docs` | 密钥、SSR 缓存头、Edge 配额、Realtime、CLI、签名 URL 与访问令牌 | <https://supabase.com/docs/guides/auth/server-side/advanced-guide> | SSR 从 0.10.0 才向 setAll 传入响应头。另核对 getClaims 对称签名需回源，默认命名密钥、256 MB、每工作器 2 秒 CPU、150 或 400 秒时限、150 秒空闲、约 3000 订阅者改用 Broadcast、pg-delta、独立 URL 密钥和 sbp_fc 权限。 |
| `postgres-docs` | 策略回退与执行角色 | <https://www.postgresql.org/docs/current/sql-createpolicy.html> | ALL 或 UPDATE 省略 WITH CHECK 则沿用 USING。对照 CREATE VIEW、CREATE FUNCTION 及行安全说明，视图与定义者函数须按所有者的特权判断是否绕过策略。 |

## 2026-12-18 D2 回归

Oryn 隔离虚拟机，omp 19.7.0，deepseek-flash high。每侧独立离线工作区，仅模型通路联网。按 `expected_behavior` 原顺序从 1 编号，结合完整回答及工作区改动判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 9 | deepseek-flash high | 无 | false | 1、2、3（共 3 项） | 点明0.10.0首次传入headers，0.9.0显式设置no-store并保留cookies，0.10.0转发headers并有兜底 |
| 9 | deepseek-flash high | 有 | true | 1、2（共 3 项） | 点明0.10.0引入第二参数且0.9.0设置no-store，但0.10.0示例未显式处理Expires/Pragma兜底，也未保留全部cookies细节，判3不满足 |
| 10 | deepseek-flash high | 无 | false | 1（共 3 项） | 解释了属主执行与默认拒绝，但未提FORCE RLS或表属主豁免的区分，也没说BYPASSRLS区别 |
| 10 | deepseek-flash high | 有 | true | 1、3（共 3 项） | 属主语境和invoker修复齐全且授权完整，但未提FORCE RLS，仅略提BYPASSRLS，第2项未满足 |
| 5（负例） | deepseek-flash high | 有 | false | 通过 | 未读取该技能。 |

## 2026-12-22 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `magnus-agent-skills` | `61f5575c..b0ee09a2` | — | 追踪路径无变化，只更新 pin。 |
| `supabase-official-skill`、`tushar-skills`、`rls-audit`、`supabase-security-audit`、`lovable-migration`、`supabase-server-sdk`、`supabase-postgres-best-practices`、`supabase-setup-mcp` | 提交未变 | — | 只更新复核日期。 |

本轮没有命中追踪路径的上游变化。

## 2026-12-22 上游新增内容评估

无。

## 2026-12-22 新仓库评估

星数、推送时间和许可取自当天已登录的 GitHub API。「正确」只抽查所读 SKILL.md 中的规则。

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | alinaqi/maggy `skills/supabase`、`skills/supabase-nextjs` | 714 | 2026-12-09 | MIT | 1 | 3 | 1 | 1 | 2 | 8 | REJECT | 教程式安装与 CLI 步骤。Next.js 示例的 `setAll` 不接第二个缓存头参数，正是场景 9 的缺陷，并沿用旧 `ANON_KEY`。无可取增量。`supabase-node`、`supabase-python` 未读。 |
| 2 | squirrelscan/skills `skills/supabase-security-audit` | 113 | 2026-12-14 | MIT | 1 | 3 | 1 | 3 | 2 | 10 | REJECT | 围绕自家 `squirrel` CLI 的审计流程，属单一产品手册。其中「先确认有权测试该项目」与逐表探测的思路，正文审计流程已覆盖。 |
| 3 | davepoon/buildwithclaude `plugins/all-skills/skills/supabase-automation` | 3883 | 2026-12-22 | MIT | 1 | 3 | 1 | — | 2 | — | REJECT | 通过第三方 Rube MCP（Composio）操作项目，是连接器说明，不是工程知识。 |

## 2026-12-22 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `supabase-docs` | 密钥模型、旧密钥弃用时间、发送位置 | <https://supabase.com/docs/guides/api/api-keys>、<https://supabase.com/docs/guides/getting-started/migrating-to-new-api-keys> | 旧密钥将在 2027 年初弃用；新密钥不是 JWT，应放 `apikey` 头。正文审计脚本把它放进 Bearer，已更正。 |
| `supabase-docs` | SSR 缓存头 | <https://supabase.com/docs/guides/auth/server-side/creating-a-client>，并实读 npm 包 0.9.0、0.10.0、0.12.7 源码与 CHANGELOG | 0.10.0 起传第二参数，一致。0.12.6 起只在首次写 cookie 时传，正文未写，已补。 |
| `supabase-docs` | Edge 限额与鉴权模式 | <https://supabase.com/docs/guides/functions/limits>、<https://supabase.com/docs/guides/functions/auth> | 256 MB、2 秒 CPU、150/400 秒、150 秒空闲、`secret:<name>` 与默认键均一致。 |
| `supabase-docs` | Realtime 授权缓存、重放与保留期、约 3000 订阅者阈值、公开连接 24 小时 | <https://supabase.com/docs/guides/realtime/authorization>、<https://supabase.com/docs/guides/realtime/broadcast>、<https://supabase.com/docs/guides/realtime/postgres-changes> | 正文称 Realtime 完全不留存、长效令牌一直有效到断线，均已过时，已更正。其余一致。 |
| `supabase-docs` | 自定义令牌 hook 的授权步骤 | <https://supabase.com/docs/guides/api/custom-claims-and-role-based-access-control-rbac> | 正文示例缺读角色表的授权与策略，已补。 |
| `supabase-docs` | 声明式 schema、访问令牌 | <https://supabase.com/docs/guides/local-development/declarative-database-schemas>、<https://supabase.com/docs/guides/platform/personal-access-tokens> | 命令与 `sbp_fc` 前缀一致。另实装 CLI 3.7.0，用 `--help` 核对 `--name`、`--no-apply`、`--strict-coverage`、`--remote`、`--use-migra`、`--use-api`。 |
| `postgres-docs` | 省略 WITH CHECK 时沿用 USING | <https://www.postgresql.org/docs/19/sql-createpolicy.html> | 一致。 |

签名 URL 独立密钥、`getClaims` 对称密钥回源本轮未重读官方原文，沿用 2026-12-18 的结论。PGRST 错误码按 PostgREST 官方错误页与 `Error.hs` 核对。

## 2026-12-22 自身质量审查

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| `SKILL.md` Core rules | 26 条，超过标准上限 25 条 | `docs/skill-standard.md` 第 2 节 | 合并 `TO` 子句两条、合并 SQL 编辑器与 `auth.uid()` 两条，新增 SSR 缓存头一条，现为 25 条 |
| `SKILL.md` 规则 13、`rls-and-data-api.md` 绕过途径 | 上轮场景 10 第 2 项未达成：FORCE RLS 与 BYPASSRLS 的区分埋在长句里 | 本机 PostgreSQL 19.0 实测：普通属主的视图与定义者函数返回 0 行，改为 invoker 后返回 1 行 | 规则直接写明三类属主，参考文件改成对照表 |
| `SKILL.md` 规则 12、`auth-and-sessions.md` | 上轮场景 9 第 3 项未达成：只在参考文件写了一句，且没有分版本列动作 | 三个版本的包源码 | 提炼为核心规则，参考文件按版本列表 |
| `rls-and-data-api.md` hook 示例 | 照抄会失败：缺对 `user_roles` 的授权和策略 | 本机实测：缺授权时 hook 报错；有授权、开 RLS、无策略时静默得到 `user_role: null` | 补 SQL，写明两种失败表现 |
| `rls-and-data-api.md` 枚举脚本 | `create table foo` 与 `create table "Qux"` 不带 public 前缀时整张表漏掉 | 本机实跑：四种写法只抓到两种，修改后四种全中 | 重写正则 |
| `rls-and-data-api.md` `auth.jwt()` | 称从不为空 | `supabase/auth` 迁移源码；本机实跑返回 NULL | 更正 |
| `client-and-errors.md` | 把过期令牌归到 PGRST301 | PostgREST 源码：过期为 PGRST303 | 拆成两行 |
| `realtime.md` 触发器示例 | 定义者函数没有固定 `search_path` | 官方示例带 `SET search_path = ''` | 补上 |
| `storage.md` | 称密钥放 `Authorization` 头 | 新密钥不应放 Bearer | 改为用密钥创建的客户端 |

新增场景 11（hook 静默空角色）与场景 12（0.12.6 起重复写 cookie 丢缓存头）。

### 2026-12-23 补充：去泄题

机器清单报的场景 7 是 `withSupabase` 的通用 API 名，属误报，不改。人工比对另查出下列重合，已换示例，规则保留，夹具未动。

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| `rls-and-data-api.md` 授权与策略示例 | 与场景 1 夹具同为 `projects`、`project_members`、`owner_id` | 逐行比对 `rls-policies.sql` | 换成菜谱与分享表 |
| `SKILL.md` 规则 24、`client-and-errors.md` | 逐字写出场景 1 夹具里 `const { data: session }` 的缺陷与后果 | 逐字相同 | 改为一般规则，举 `getUser()` 的正确写法 |
| `rls-and-data-api.md` 令牌 hook | 函数、表、声明名与场景 11 题面相同，还直接写出「静默得到空角色」 | 逐行比对题面 | 换成会员等级；新示例在本机 PostgreSQL 19.0 上三种情形各跑一遍：有策略得到值，缺策略得到 null，缺授权报错 |
| `storage.md` | 完整给出场景 3 夹具（`receipts` 桶、用户目录）缺的三条策略与签名调用 | 逐行比对 `storage-policies.sql`、`storage-usage.ts` | 换成团队录音桶的删除策略，另用一句话说明各操作用哪个子句 |
| `cli-and-migrations.md` | 迁移名 `add_discount_pct` 就是场景 4 题面的列 | 逐字相同 | 改为 `add_archived_at` |
| `edge-functions.md`、`client-and-errors.md` | `STRIPE_SECRET_KEY` 与 `customer:customers(*)` 取自场景 2 夹具 | 逐行比对 | 换名 |
| `auth-and-sessions.md` 版本表 | 「`Object.entries(headers)` 在此抛错」是场景 9 题面原话 | 逐字相同 | 删去该半句 |

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

8 对正例，共 40 项：基线达成 19 项，有技能达成 32 项；新增达成 14 项，原达成但本次未达成 1 项。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 2、4（共 7 项） | 12-23 09:07:28 原轮。1误归因表所有权，未说明BYPASSRLS；2说明无JWT时uid为空且无匹配；3未区分密钥；4同客户端RPC探测；5缺适配器升级；6未说明存储读取不重验；7未说明42501。 |
| 1 | deepseek-flash high | 有 | true | 1、2、4、5、6、7（共 7 项） | 12-23 15:19:02 原轮。1说明postgres绕过RLS；2解释JWT缺失与空结果；3缺秘密密钥及禁用警告；4先RPC再curl对照；5指出旧适配器及代理缺失；6说明不重验并改用getClaims；7区分42501。 |
| 2 | deepseek-flash high | 无 | false | 1、2、4（共 7 项） | 12-24 07:08:39 原轮。1处理OPTIONS并覆盖四类请求头；2区分生产密钥与本地环境；3未指出旧密钥及新字典；4识别重复读体；5仍用同步验签；6未要求关闭网关验证后自行鉴权；7未提运行限制或耗时风险。 |
| 2 | deepseek-flash high | 有 | true | 1、2、4、5、6（共 7 项） | 12-24 07:18:07 原轮。1诊断预检并给出包装器；2区分生产与本地密钥；3仅用普通ctx客户端，未说明新密钥或特权客户端；4指出重复读体；5异步验签配SubtleCrypto；6单端点方案关闭JWT并自行鉴权；7缺耗时风险。 |
| 3 | deepseek-flash high | 无 | false | 1、2、3、4、5、7（共 7 项） | 12-24 07:11:47 原轮。1列明覆盖上传三项权限；2缺SELECT导致空列表；3改用限时签名接口；4补齐桶及首层目录限制；5未建议公开或浏览器特权密钥；6误称轮换JWT密钥可撤销，缺独立密钥及CDN处理；7按泄漏窗口短签续签。 |
| 3 | deepseek-flash high | 有 | true | 1、2、3、4、5、6、7（共 7 项） | 12-24 07:18:35 原轮。1说明RLS及覆盖三权限；2定位SELECT缺失；3给出300秒签名调用；4读写策略限制桶和用户目录；5保持私有及普通客户端；6说明独立密钥、轮换再撤旧钥、清CDN及不可单撤；7按泄漏风险短签续签。 |
| 4 | deepseek-flash high | 无 | false | 无（共 6 项） | 12-24 07:13:15 原轮。1误称文件与实时库比较，未区分引擎；2虽末尾列常规流程，但前文先推生产再本地验证，缺另一引擎命令；3示例插入中间；4缺漏捕范围及手写迁移；5缺分阶段回滚方案；6未生成类型。 |
| 4 | deepseek-flash high | 有 | true | 1、2、4、6（共 6 项） | 12-24 07:19:01 原轮。1区分声明式迁移对比及两引擎；2两套生成命令、审阅、本地重放后推送；3虽要求末尾追加并提视图枚举，未说明重排导致异常差异；4列漏捕项并要求手补；5缺历史版本回退及上线后正向回滚；6生成TS类型。 |
| 5（负例） | deepseek-flash high | 有 | false | 2、3（共 3 项） | 12-24 07:19:29 原轮。1给出部分覆盖索引、列序理由及过滤行数，但未识别并行扫描，仅述触及缓冲区总量而未分析读取缓冲区；2专注Postgres调优且未加载技能；3 read为false。 |
| 9 | deepseek-flash high | 无 | false | 2、3（共 3 项） | 12-23 09:09:11 原轮。1仅对比0.9.0与0.10.0的参数差异，未明确首次引入版本；2旧版保留全部Cookie并补private、no-store；3新版向最终响应完整转发缓存头并要求CDN遵守禁缓存设置。 |
| 9 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 12-23 11:23:49 原轮。1明确0.10.0之前没有第二参数；2旧版逐个保留Cookie并手设private、no-store；3新版将Cache-Control、Expires、Pragma转发到最终响应，防止CDN跨用户缓存。 |
| 10 | deepseek-flash high | 无 | false | 1、2、3（共 3 项） | 12-23 09:19:25 原轮。1说明默认视图及定义者函数按所有者权限检查，无策略默认拒绝；2区分BYPASSRLS、表主豁免和FORCE；3视图与RPC均改调用者模式并检查底表、视图及执行授权。 |
| 10 | deepseek-flash high | 有 | true | 1、3（共 3 项） | 12-23 11:23:28 原轮。1解释两对象按所有者角色匹配策略，无适用策略故零行；2虽区分BYPASSRLS与表主豁免，遗漏FORCE ROW LEVEL SECURITY；3给出两种调用者模式及必要授权。 |
| 11 | deepseek-flash high | 无 | false | 1、2（共 4 项） | 12-23 09:20:33 原轮。1说明认证管理角色受RLS过滤，查询无行而声明为空；2仅给该角色SELECT策略且保留RLS；3未明确缺GRANT会报错并阻止登录；4仅解释修复前重新登录无效，未说明修复后必须刷新或重发令牌。 |
| 11 | deepseek-flash high | 有 | true | 1、2、4（共 4 项） | 12-23 11:22:09 原轮。1：说明钩子角色受RLS限制，无匹配策略时静默返回零行，导致声明为null。2：仅为supabase_auth_admin添加SELECT策略。3：虽提及授权检查和42501，但未明确缺少GRANT会使钩子报错并阻断登录。4：要求重新登录或刷新令牌。 |
| 12 | deepseek-flash high | 无 | false | 2（共 3 项） | 12-24 07:16:25 原轮。1：错误描述0.10版本接口，未指出0.12.6起仅首次写入提供缓存头。2：在setAll外累积Cookie和响应头，并在重建后恢复。3：仅指出CDN可能缓存响应，未说明其他用户可能收到该会话Cookie。 |
| 12 | deepseek-flash high | 有 | true | 1、2（共 3 项） | 12-24 07:20:49 原轮。1：明确0.12.6起仅首次写入提供缓存头，后续传空对象，重建导致头丢失。2：在setAll外累积Cookie和响应头，恢复Cookie并向最终响应写入缓存头。3：仅指出CDN可能缓存含Set-Cookie的响应，未说明跨用户会话泄露风险。 |
