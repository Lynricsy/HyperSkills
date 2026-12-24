# nodejs-backend 调研记录

> 模板：`templates/research.md`。流程见 `docs/workflow.md`，评分量表见 `docs/skill-standard.md` 第 9 节。

## 调研日期与检索途径

- 调研日期：2026-09-11
- 复核日期：
- 检索途径：
  - `web_search`：`"Fastify agent skill SKILL.md github claude skills"`、`"NestJS claude agent skills SKILL.md github repository"`
  - <https://www.skills.sh>（经搜索结果聚合站 skillmd.com / truefoundry skills-registry 间接命中）
  - VoltAgent/awesome-agent-skills、addyosmani/agent-skills
  - 领域官方组织仓库：`nodejs/`、`fastify/`、`nestjs/`、`honojs/`、`expressjs/`、`platformatic/`
    （逐个查 `git/trees` 确认：`fastify/fastify`、`nestjs/nest`、`honojs/hono` 三个框架主仓
    **都没有** `.agents/skills` 或 `skills/` 目录，所以本 skill 没有「框架官方 skill」，
    官方权威只能来自文档仓库）
  - `github/awesome-copilot`（`instructions/nestjs`、`instructions/nodejs-javascript-vitest`）
- GitHub API 核对方式：`gh api repos/<owner>/<repo> --jq '{stars:.stargazers_count, pushed:.pushed_at, license:.license.spdx_id}'`

### 运行时与框架版本核对（写正文前先定基线）

用 `gh api repos/nodejs/Release/contents/schedule.json` 与 `gh api repos/nodejs/node/releases` 取值：

| 线 | 状态（2026-09-11） | 依据 |
|---|---|---|
| Node 26.x | Current（26.8.2，2026-09-09） | `releases` 里标 `(Current)`；`schedule.json` 的 `v26.lts` = 2026-10-28，尚未到 |
| Node 24.x 'Krypton' | **Active LTS**（24.21.0，2026-09-08） | `v24.lts` = 2025-10-28，`v24.maintenance` = 2026-10-20 |
| Node 22.x 'Jod' | Maintenance LTS | `v22.maintenance` = 2025-10-21 |
| Node 20.x 'Iron' | 已 EOL | `v20.end` = 2026-04-30 |

所以正文的版本底线写 **Node 24 LTS**，并在需要时标 `(Node 22+)` 之类的可用性底线。

框架当前版本（`npm view <pkg> version` + `gh api .../releases/latest` 双取）：
Fastify `5.12.3`（`fastify/fastify` 的 `v6.0.0-alpha.3` 是预发布，不作基线）、
NestJS `@nestjs/core 12.0.1`、Hono `4.13.7`、Express `5.2.1`（`latest-4` 仍为 `4.22.2`）、
pino `10.3.1`。

## 候选表

评分：权威 0–3 / 新鲜 0–3 / 具体 0–3 / 正确 0–3 / 许可 0–2。总分 ≥8 INCLUDE，5–7 MAYBE，≤4 REJECT。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | mcollina/skills `skills/node` | https://github.com/mcollina/skills | 1913 | 2026-08-17 | MIT | 通用 Node 层：错误、streams、优雅关机、配置、profiling、type stripping | 2 | 3 | 3 | 3 | 2 | 13 | INCLUDE | Matteo Collina 是 Node.js TSC 成员与 Fastify 作者；`rules/` 15 个文件全是可执行规则与陷阱（`--env-file`、`loadEnvFile`、NODE_ENV 反模式、`pipeline` + async generator、drain 背压）。抽查 `--env-file`/`loadEnvFile`/`pipeline` 三条全部对得上 nodejs/node 的 `doc/api` |
| 2 | mcollina/skills `skills/fastify` | https://github.com/mcollina/skills | 1913 | 2026-08-17 | MIT | Fastify 分支：封装、hooks、schema、decorators、inject 测试 | 3 | 3 | 3 | 2 | 2 | 13 | INCLUDE | 框架作者本人写的，权威等同官方。扣 1 分正确性：`rules/hooks.md` 把数据库事务的 `commit` 放在 `onResponse`（响应已发出，commit 失败无法回报），与 Fastify `docs/Reference/Hooks.md` 对 `onResponse` 的定义冲突，见裁决 3 |
| 3 | mcollina/skills `skills/nodejs-core` | https://github.com/mcollina/skills | 1913 | 2026-08-17 | MIT | 给 `nodejs/node` 本身提 PR：V8/libuv/N-API/node-gyp/DCO | 3 | 3 | 3 | 3 | 2 | 14 | REJECT（范围） | 分数最高但主题是「贡献 Node 核心」，不是「用 Node 写后端服务」。整份内容（`make lint`、`core-validate-commit`、HandleScope）对本 skill 的读者零价值。留行以免后续批次重复讨论 |
| 4 | mcollina/skills `skills/oauth` | https://github.com/mcollina/skills | 1913 | 2026-08-17 | MIT | Fastify 上的 OAuth 2.0/2.1 流程（PKCE、refresh rotation、introspection） | 2 | 3 | 3 | 2 | 2 | 12 | REJECT（范围） | 内容质量高，但 OAuth 流程属于认证协议实现，不是「通用后端层 + 框架分支」。塞进来会把 SKILL.md 挤爆，且本库尚无对应 skill；正文只保留「auth 挂在哪个 hook / guard」这一层，不写协议 |
| 5 | Kadajett/agent-nestjs-skills `skills/nestjs-best-practices` | https://github.com/Kadajett/agent-nestjs-skills | 273 | 2026-07-23 | NONE（API `license: null`，仓库无 LICENSE 文件） | NestJS 分支：40 条规则 / 10 类 | 1 | 2 | 3 | 3 | 0 | 9 | INCLUDE（merged, `license: NONE`） | 每条规则都是 incorrect/correct 对照。抽查三条对照 docs.nestjs.com 全对：`Scope.REQUEST` 沿注入链向上冒泡、`app.enableShutdownHooks()` 是 `onModuleDestroy` 生效的前提、exception filter 集中处理。`rules/di-scope-awareness.md` 自己给出「Best: ClsService（AsyncLocalStorage），provider 保持 singleton」的阶梯，正是本 skill 想要的裁决方向 |
| 6 | secondsky/claude-skills `plugins/hono-routing` | https://github.com/secondsky/claude-skills | 217 | 2026-09-09 | MIT | Hono 分支：路由、middleware、验证器、RPC、12 个高频错误 | 1 | 3 | 3 | 1 | 2 | 10 | INCLUDE（需裁决） | 唯一成体系的 Hono 上游，错误清单（middleware 忘记 `await next()`、`c.req.valid` vs `c.req.json`、`Variables` 类型）确实是真实坑。正确性只给 1：①「validation hooks deprecated，只能用 middleware」是错的，`zValidator(target, schema, hook)` 是 honojs/middleware 当前文档化的 API；②它标为「✅ 正确」的 middleware 例子缺 `async` 却写着 `await next()`，照抄即语法错误。见裁决 1、2 |
| 7 | github/awesome-copilot `instructions/nestjs.instructions.md` | https://github.com/github/awesome-copilot | 38862 | 2026-09-10 | MIT | NestJS 目录结构、命名约定、DTO/守卫/过滤器骨架 | 3 | 3 | 1 | 2 | 2 | 11 | INCLUDE（只取结构） | GitHub 官方仓库，但这份是教程体（"Your Mission"、`@Controller` 怎么写），模型本来就会。只取两样：`*.controller.ts`/`*.service.ts`/`*.module.ts` 命名约定与 `common/ modules/ shared/` 目录形态。扣正确性 1 分：`@UsePipes(ValidationPipe)` 不带 `whitelist`，且把 TypeORM 当作唯一 ORM |
| 8 | github/awesome-copilot `instructions/nodejs-javascript-vitest.instructions.md` | https://github.com/github/awesome-copilot | 38862 | 2026-09-10 | MIT | 30 行 JS 风格偏好 + 「用 Vitest」 | 3 | 3 | 1 | 1 | 2 | 10 | REJECT（内容） | 分数够但实质是个人风格清单（"Never use `null`, always use `undefined`"、"Prefer functions over classes"），与 mcollina 的 `rules/testing.md`（默认 `node:test`）直接冲突且没有依据。取它会让 skill 出现第二套约定 |
| 9 | myatminlu/vector-skills `skills/nestjs-dev-guidelines` | https://github.com/myatminlu/vector-skills | 18 | 2026-08-22 | MIT | NestJS 42 个 reference：错误分类、验证、日志、分页、安全 | 1 | 3 | 3 | 3 | 2 | 12 | INCLUDE | 星数低但信息密度最高的 NestJS 上游。`10-error-handling.md` 里两条非显然事实——全局 exception filter 必须按 `host.getType()` 分支（它在 BullMQ worker / gateway / microservice 上下文也会被调用），以及必须在 `response.headersSent` 时跳过写入（流式响应）——在其他任何候选里都没有 |
| 10 | TheCodePace/fastify-skills `skills/fastify-best-practise` | https://github.com/TheCodePace/fastify-skills | 12 | 2026-09-01 | NONE（无 LICENSE 文件） | Fastify：Zod type provider、multipart、autoload、http-proxy | 1 | 3 | 3 | 2 | 0 | 9 | INCLUDE（merged, `license: NONE`） | 与 mcollina 的 Fastify skill 高度重叠，唯一增量是 `fastify-type-provider-zod` 这条「用 Zod 而不是手写 JSON Schema 时的正确接法」，以及响应序列化的兼容性注意。其余照 mcollina |
| 11 | platformatic/skills | https://github.com/platformatic/skills | 3 | 2026-06-26 | Apache-2.0 | Platformatic Watt / Kafka 产品用法 | 2 | 1 | 2 | 2 | 2 | 9 | REJECT（产品包装） | `skills/watt`、`skills/kafka` 教的是 Platformatic 自家运行时（含 `references/deployment/cloud.md`），属产品说明书。与本仓库「排除 SaaS/产品包装类」一致 |
| 12 | amirtaherkhani/nestjs-agent-skills | https://github.com/amirtaherkhani/nestjs-agent-skills | 4 | 2026-08-02 | MIT | NestJS 架构：模块边界、依赖方向、架构阶梯、DI | 1 | 2 | 2 | 3 | 2 | 10 | INCLUDE（部分） | 写得克制且有 evals，「先读 `package.json`/`nest-cli.json`/bootstrap 再判断架构，不要凭目录名给项目贴 Clean Architecture 标签」这条被采纳成 Core rule 1 的 NestJS 分支说法。扣具体性 1 分：每个 SKILL.md 开头是长篇「pre-execution conflict guard」，绑定它自家 skill 家族，必须整段剥离 |
| 13 | giuseppe-trisciuoglio/developer-kit-claude-code `plugins/developer-kit-typescript` NestJS 部分 | https://github.com/giuseppe-trisciuoglio/developer-kit-claude-code | 343 | 2026-09-10 | MIT | NestJS 架构/安全/测试 rules + agents | 1 | 3 | 2 | 2 | 2 | 10 | MAYBE → reference | 内容以 `agents/*.md`（子代理人格）和 `rules/*.md` 为主，属 agent 编排而非规则清单；NestJS 规则与候选 5/9 重复。只用来交叉校验 clean-architecture 一节，不合入文字 |
| 14 | benedya/nestjs-skills | https://github.com/benedya/nestjs-skills | 0 | 2026-07-18 | NONE | NestJS + TypeORM 分层约定 | 0 | 2 | 2 | — | 0 | 4 | REJECT | 零采纳、无许可、且把 TypeORM 写成前提；正确性未抽查（总分已 ≤4） |
| 15 | Kianibound/nestjs-playbook-skill | https://github.com/Kianibound/nestjs-playbook-skill | 0 | 2026-08-05 | MIT | NestJS 端到端 playbook（模块→认证→部署） | 0 | 2 | 1 | — | 2 | 5 | REJECT | 教程式一条龙，规则密度低，零采纳。与候选 5 完全被覆盖 |
| 16 | 2muchcoffeecom/nestjs-manifesto | https://github.com/2muchcoffeecom/nestjs-manifesto | 0 | 2026-05-12 | MIT | NestJS 团队规范 | 0 | 1 | 1 | — | 2 | 4 | REJECT | 4 个月未推送、零采纳、是某公司内部 manifesto |
| 17 | nodejs.org/docs（源仓 `nodejs/node` `doc/api`） | https://nodejs.org/docs/latest-v24.x/api/ | 121165 | 2026-09-10 | MIT（API 报 `NOASSERTION`；实读 `LICENSE` 首段为完整 MIT 文本，其后是 bundled deps 的许可） | 运行时权威：`async_context`、`stream`、`cli`、`process`、`test` | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE（merged） | 每条版本敏感断言的最终依据。已实读并据此改写：`--unhandled-rejections` 默认自 v15.0.0 起为 `throw`（未处理即 uncaught exception）；`enterWith()` 会污染同一同步执行里后续的事件处理器，所以默认用 `run()`；`withScope()`（v24.20.0 / v25.9.0，Experimental）配 `using`；`AsyncLocalStorage` 上下文丢失的定位手法 |
| 18 | fastify.dev docs（源仓 `fastify/fastify` `docs/Reference`） | https://fastify.dev/docs/latest/ | 37101 | 2026-09-10 | MIT | Fastify 分支权威 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE（merged） | 提供了社区上游全部没写、却是本 skill 最有价值的一条事实：默认 error handler 把 `error.message` 与 `error.code` **原样**发给客户端（含 500），Fastify 不区分 dev/prod；同时给出 `FST_ERR_DEC_REFERENCE_TYPE`（`decorateRequest` 传引用类型直接启动失败）、`forceCloseConnections` 默认 `"idle"`、`handlerTimeout` 与 `request.signal` 的协作取消语义 |
| 19 | docs.nestjs.com（源仓 `nestjs/docs.nestjs.com`） | https://docs.nestjs.com | 1369 | 2026-09-10 | MIT | NestJS 分支权威 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE（merged） | `content/fundamentals/provider-scopes.md`：REQUEST 沿注入链冒泡、性能影响、durable providers、WebSocket gateway / Passport strategy / cron controller 不能用 request scope。`content/fundamentals/lifecycle-events.md`：关机钩子默认关闭，必须 `enableShutdownHooks()`；`app.close()` 不会结束进程 |
| 20 | hono.dev（源仓 `honojs/website`，验证器 API 另读 `honojs/middleware`） | https://hono.dev/docs/ | 178 | 2026-09-03 | MIT | Hono 分支权威 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE（merged） | 裁掉候选 6 的两个错误所依据的原文：`validator()` 手写回调、`zValidator(target, schema, hook)`、`json`/`form` 校验要求请求带匹配的 `content-type`（否则回调收到 `{}`，测试里最容易踩）、`header` 目标的键必须小写、`contextStorage()` 基于 `AsyncLocalStorage` 且 Cloudflare Workers 需要 `nodejs_als` 标志 |

## 深度审查

**mcollina/skills（候选 1、2 = 主干）** — 结构是 `SKILL.md` + `rules/*.md`，SKILL.md 只当索引用（"How to use: read individual rule files"），实质全在 rules 里，共 10382 行。frontmatter 只有 `name`/`description`/`metadata.tags`，没有 `license`，`tags` 是专属字段需剥离；另有 `tile.json` 是其自家展示元数据，不进 `paths`。质量分层明显：`node/rules/{streams,environment,graceful-shutdown,error-handling}.md` 是本 skill 通用层的骨架，`node/rules/typescript.md`（type stripping）与 `fastify/rules/{plugins,hooks,decorators,schemas,testing}.md` 是分支骨架；`node/rules/node-modules-exploration.md` 与 `fastify/rules/{websockets,http-proxy}.md` 超出边界，不取。与其他候选的重叠：`skills/typescript-magician` 已是本仓库 `typescript` skill 的上游，本 skill 的 `paths` 只列 `skills/node` 与 `skills/fastify` 两棵子树，不重叠。写作上有一个必须改的倾向：它把三个具名库（`close-with-grace`、`@fastify/create-error`、`async-cache-dedupe`）写成硬性前提。本 skill 按标准第 3 节「只给一个默认方案 + 一个逃生口」处理——不变量写成「关机必须排空、错误必须带稳定 code」，库只作为默认实现出现一次。

**Kadajett/agent-nestjs-skills（候选 5）** — 40 个 `rules/<prefix>-<name>.md`，每篇 frontmatter 带 `title`/`impact`/`impactDescription`/`tags`（全是专属字段，剥离），正文严格 incorrect→correct→Reference 三段，每篇末行链回 docs.nestjs.com，便于逐条核对。仓库根还有一个 163 KB 的 `AGENTS.md` 全量编译产物，不进 `paths`。无 LICENSE 文件 → 按许可规则 `license: NONE` + notes 合入，且不复制任何段落。它的 `perf-async-hooks.md` 同时点出两件事：`onModuleInit()` 里 fire-and-forget 的 `this.connect()` 会让模块在池可用之前就报 ready；重活不要放构造函数。这两条直接进了 NestJS 分支。

**myatminlu/vector-skills（候选 9）** — 唯一带 `evals/`（含 `grade.py`）的 NestJS 上游，reference 用 `NN-topic.md` 编号命名，每篇有 TL;DR + Why it matters。它的错误分类（HTTP status + 命名空间化 `code` + `traceId`，客户端只 switch `code` 从不 switch `message`）比其他候选完整一档。注意它绑定了 `nestjs-pino`，并明确指出 `@nestjs/common` 的 `Logger` 不接受结构化元数据签名会把对象 stringify——这条是真陷阱，进 NestJS 分支。它的分页/过滤/排序与「标准响应包裹」属 REST 契约设计，本 skill 不覆盖，不取。

**secondsky/claude-skills `plugins/hono-routing`（候选 6）** — 508 行单文件 SKILL.md + 6 个 reference + 9 个 template + `scripts/check-versions.sh`。frontmatter 里 `package_version`/`last_verified`/`errors_prevented`/`templates_included`/`keywords` 全是专属字段。正文大量 ✅/❌ emoji 清单与 "Status: Production Ready ✅" 徽章，按标准要全部重写。它把版本钉死在 `hono@4.12.12`（正文写 `bun add hono@4.12.12`），当前是 4.13.7——本 skill 不写钉版命令。两处实质错误见裁决 1、2。可取的是错误清单的**问题面**：middleware 断链、`c.req.valid` 的取数时机、`Hono<{ Variables }>` 的类型声明位置、RPC 需要 `export type AppType = typeof routes`。

**github/awesome-copilot `instructions/nestjs`（候选 7）** — Copilot instruction 文件，`applyTo` 是 glob 专属字段。406 行里可用的不到 30 行。它的价值是「GitHub 官方仓库背书的目录/命名约定」，这类约定不需要权威也不会错，正好补齐 Kadajett 与 amirtaherkhani 都跳过的项目形态。

**官方文档三家（候选 18、19、20）** — 都能直接读到源仓库并确认 MIT：`fastify/fastify`（docs 就在主仓 `docs/`）、`nestjs/docs.nestjs.com`（`content/`）、`honojs/website`（`docs/`）。因此 `relation` 全部为 `merged`，不是 `reference`——本 skill 大部分版本敏感事实的确来自它们。`nodejs/node` 的 API 返回 `NOASSERTION`，实读 `LICENSE` 确认首段是完整 MIT 授权文本（其后追加 joyent 与 bundled deps 的许可），按规则填真实 SPDX id `MIT`。

## 冲突与裁决

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| 1 | Hono 验证失败时怎么定制响应 | secondsky（候选 6）：「validation hooks 已弃用，只能用 middleware 验证器」；官方：`validator(target, cb)` 手写回调与 `zValidator(target, schema, hook)` 都是当前 API | **hook 就是官方定制入口**。正文写：用验证器 middleware 取数（`c.req.valid()`），需要统一错误体时给验证器传第三个 hook 参数并在其中 `throw new HTTPException(...)`；不存在「hooks 弃用」 | hono.dev `docs/guides/validation.md` 全篇是 `validator()` 回调；`honojs/middleware` 的 `packages/zod-validator/README.md` 明确列出 "Hook:" 与 "Throw Error:" 两段用法。官方 > 社区 |
| 2 | secondsky 标为「✅ 正确」的 middleware 写法 | 候选 6：`app.use('*', (c, next) => { ... await next() })` | 该写法语法错误（非 async 函数里 `await`）。正文只给 `async (c, next) => { …; await next() }` 一种形态，并把「忘记 `await next()`」单独立为一条规则，因为它的症状是路由静默不执行而不是报错 | hono.dev `docs/guides/middleware`；候选 6 自身的正例即为反证 |
| 3 | 数据库事务在哪里提交（Fastify） | mcollina `fastify/rules/hooks.md`：`preHandler` 开事务、`onResponse` 提交、`onError` 回滚 | **提交必须发生在响应之前**，即 handler/service 边界内；`onResponse` 只做日志与指标。理由：`onResponse` 在响应已发出后运行，此时 commit 失败无法改变已返回的 2xx，客户端拿到成功却没有落库 | `fastify/fastify` `docs/Reference/Hooks.md` 定义 `onResponse` 在响应发送完毕后执行且不能修改响应；官方文档 > 上游示例（同一作者，取更新更权威的那份） |
| 4 | 未处理的 promise rejection 要不要自己挂 handler | mcollina `node/rules/error-handling.md`：「不要手动处理 `unhandledRejection`/`uncaughtException`，交给 `close-with-grace`」；Node 文档：默认模式 `throw`，没有 handler 就升级为 uncaught exception | 两者不冲突，但必须把默认行为写出来才可操作。正文：默认模式下未处理的 rejection 会终止进程（自 Node 15），所以不要为了「不崩」而挂一个吞掉错误的 handler；关机协调器（`close-with-grace` 或框架自带的 `enableShutdownHooks`）只负责收到信号/致命错误后**排空再退出** | `nodejs/node` `doc/api/cli.md` `--unhandled-rejections=mode`（changes: v15.0.0 默认改为 `throw`）。官方 > 专家 |
| 5 | `NODE_ENV` 该不该用 | mcollina `node/rules/environment.md`：`NODE_ENV` 是反模式，一个变量混了日志/安全/基础设施四种关切；Express 与 NestJS 生态大量以 `NODE_ENV` 分叉行为 | 采纳 mcollina 的默认（每个关切一个显式变量，配 schema 校验），同时写清 `NODE_ENV` 仍然真实影响的一处：包管理器的生产安装与部分框架/库自身的默认值，所以别删它，只是不要把业务行为挂上去 | 公认专家的设计主张 + 生态既有事实；两边都保留才不会给出「删掉 NODE_ENV」这种会坏事的建议 |
| 6 | NestJS 里怎么拿请求作用域上下文 | Kadajett `di-scope-awareness.md` 给出阶梯：可变 singleton（错）→ `Scope.REQUEST` + `@Inject(REQUEST)` → `nestjs-cls`（最佳）；官方文档强调 REQUEST 会沿注入链冒泡并有性能代价，另给 durable providers | **默认 `AsyncLocalStorage`**（直接用或经 `nestjs-cls`），provider 保持 singleton；`Scope.REQUEST` 是逃生口，且必须同时说出「冒泡到控制器」这个代价。durable providers 只在多租户按 tenant 聚合的场景提一句 | docs.nestjs.com `fundamentals/provider-scopes.md`「The `REQUEST` scope bubbles up the injection chain」+ Performance / Durable providers 两节；与候选 5 自己的结论一致 |
| 7 | 用哪个校验库 | mcollina：JSON Schema / TypeBox + `env-schema`；secondsky 与 TheCodePace：Zod；awesome-copilot：class-validator | 不变量是「每个入口都有 schema，并且响应也过 schema」，默认用**框架原生的那一套**（Fastify = JSON Schema、NestJS = class-validator + `ValidationPipe({whitelist:true})`、Hono = Standard Schema 验证器）；逃生口是 Zod，经框架的 type provider 接入（Fastify 用 `fastify-type-provider-zod`）。不罗列多个可选库 | `docs/skill-standard.md` 第 3 节「只给一个默认方案 + 一个逃生口」；三家官方文档各自的默认 |
| 8 | 错误响应体长什么样 | myatminlu：HTTP status + 命名空间 `code` + `traceId`，客户端只 switch `code`；Fastify 默认：`{statusCode, error, message, code?}` | 只写不变量：一个 API 一种错误体；机器读 `code`（稳定），人读 `message`（可变），运维读 correlation id。**具体字段名与 HTTP 语义属 REST 契约设计，本 skill 不覆盖**，直述 Not covered | 边界表；标准第 3 节「触发条件写 description，正文不越界」 |
| 9 | Express 放在哪 | 备选：把 Express 也做成一个分支 reference | Express 只出现在 `references/express-migration.md`。三条理由：①Express 5.2.1 自身不提供校验、序列化、结构化日志、关机排空，本 skill 每条通用规则落到 Express 上都变成「再装一个库」，规则密度归零；②NestJS 的默认平台就是 Express，Express 的实际用法已被 NestJS 分支覆盖一遍；③新服务在本生态里选 Fastify / NestJS / Hono，Express 的真实需求是「已有服务怎么搬」 | `expressjs/express` 的 `npm dist-tags`（latest 5.2.1，latest-4 4.22.2）+ docs.nestjs.com 的 platform-agnosticism 一节；边界表要求 Express 只在迁移小节出现 |

## 最终合入清单

| id | 上游 | relation | 贡献 |
|---|---|---|---|
| `mcollina-skills` | mcollina/skills（`skills/node`、`skills/fastify`） | merged | 通用层主干：错误分类与 `cause` 链、`pipeline` + async generator + `drain` 背压、优雅关机的顺序（停收→排空→逆序关资源）、`--env-file`/`loadEnvFile`/schema 校验/每关切一个变量的配置法、profiling 入口（`--cpu-prof`、堆快照）、卡死进程与 flaky 测试的诊断路径、type stripping 的兼容约束；Fastify 分支主干：插件封装与 `fastify-plugin` 的边界、hook 顺序与作用域、decorator 三种类型与请求上下文的初始化时机、`inject()` 测试、`@fastify/autoload` |
| `kadajett-nestjs` | Kadajett/agent-nestjs-skills | merged | NestJS 分支主干：provider scope 三态与可变 singleton 的跨请求泄漏、`onModuleInit` 不 await 导致模块提前 ready、`enableShutdownHooks()` 是关机钩子的前提、exception filter 的分层（领域异常 → 专用 filter → `@Catch()` 兜底）、DTO 序列化与 pipe 的职责切分、`Test.createTestingModule` 的替身注入 |
| `myatminlu-nestjs` | myatminlu/vector-skills（`skills/nestjs-dev-guidelines`） | merged | 全局 exception filter 的两个必要分支（`host.getType()`、`response.headersSent`）、错误 `code`/`traceId`/`message` 三分职责、`@nestjs/common` 的 `Logger` 不支持结构化元数据这一陷阱 |
| `amirtaherkhani-nestjs` | amirtaherkhani/nestjs-agent-skills | merged | 「先读 `package.json`/`nest-cli.json`/bootstrap 文件与模块图再判断，不要凭目录名给项目贴架构标签」；模块按业务能力而非技术分层切分、公共模块 API 与依赖方向 |
| `thecodepace-fastify` | TheCodePace/fastify-skills | merged | Fastify 用 Zod 时的正确接法（`fastify-type-provider-zod` 作为 type provider，而不是在 handler 里手动 parse）与响应序列化的注意点 |
| `secondsky-hono` | secondsky/claude-skills（`plugins/hono-routing`） | merged | Hono 分支的问题面：middleware 断链、`c.req.valid` 取数时机、`Hono<{ Variables }>` 类型声明位置、RPC 需要导出 `typeof routes`、sub-app 组织（全部经官方文档重写，两处错误已裁掉） |
| `awesome-copilot` | github/awesome-copilot（`instructions/nestjs.instructions.md`） | merged | NestJS 文件命名约定与 `common/ modules/ shared/` 目录形态 |
| `nodejs-docs` | nodejs.org/docs（源仓 `nodejs/node`） | merged | 运行时权威：LTS 基线、`--unhandled-rejections` 默认 `throw`、`AsyncLocalStorage` 的 `run` vs `enterWith` vs `withScope` 与上下文丢失定位、stream/`pipeline` 语义、`node:test`、`--env-file` |
| `fastify-docs` | fastify.dev（源仓 `fastify/fastify` `docs/Reference`） | merged | Fastify 权威：默认 error handler 原样外发 `message`/`code`、`FST_ERR_DEC_REFERENCE_TYPE`、`close()` 与 `forceCloseConnections`/`return503OnClosing`、`handlerTimeout` + `request.signal` 协作取消、schema 序列化的裁剪语义 |
| `nestjs-docs` | docs.nestjs.com（源仓 `nestjs/docs.nestjs.com`） | merged | NestJS 权威：provider scope 冒泡与性能、durable providers、生命周期事件顺序与 `enableShutdownHooks()`、`app.close()` 不终止进程、request scope 的禁用场景 |
| `hono-docs` | hono.dev（源仓 `honojs/website`；验证器 API 另据 `honojs/middleware`） | merged | Hono 权威：`validator()`/`zValidator` 与 hook、`json`/`form` 校验对 `content-type` 的硬要求、`header` 目标键必须小写、`contextStorage()` 与 `AsyncLocalStorage`、Node 适配器 `@hono/node-server` |
| `giuseppe-developer-kit` | giuseppe-trisciuoglio/developer-kit-claude-code | reference | 仅用于交叉校验 NestJS clean-architecture / 分层建议是否与候选 5、12 一致；未取文字 |

被明确拒绝且不再复议：`mcollina/skills` 的 `skills/nodejs-core`（贡献 Node 核心）与 `skills/oauth`（OAuth 协议实现）——范围外；
`github/awesome-copilot` 的 `instructions/nodejs-javascript-vitest`——个人风格清单；`platformatic/skills`——产品包装；
`benedya/nestjs-skills`、`Kianibound/nestjs-playbook-skill`、`2muchcoffeecom/nestjs-manifesto`——零采纳且被覆盖。

## 基线缺口

无 skill（`uv run tools/run_evals.py nodejs-backend --baseline`，anthropic/claude-opus-5 · medium，
四个场景 `skill_read` 均为 `false`）时未达成的 `expected_behavior`。判定依据是逐个读
`/tmp/hs-evals/nodejs-backend/anthropic-claude-opus-5-medium/baseline/<N>/answer.md`
以及基线自己写出的文件（场景 1 的 `server.ts`、场景 3 的 `export.route.ts`）。

基线整体很强：三个正例都自己复现了故障，`decorateRequest` 引用类型、错误体外泄 stack、
`readFileSync` 阻塞、`process.exit(0)` 掐断在途请求、单例可变字段串号、
`enableShutdownHooks()` 缺失、`setInterval` 重入与未处理 rejection、middleware 断链、
两处全量缓冲、路径穿越，全部命中。缺口集中在**「有 schema / 有校验器」这条线**上——
基线一律改成手写 `typeof` 判断，从不引入框架的校验与序列化机制。

| 场景 | 未达成的行为 | 说明 |
|---|---|---|
| 1 Fastify 生产前评审 | EB6：路由没有 JSON Schema（`:id` 未校验、响应未过 schema，`select *` 直接外发） | 它把 `select *` 列进「还需要主人决定的两件事」，理由是不知道表结构；实际写出的 `server.ts` 里 `grep schema` 零命中。正确做法与表结构无关：加响应 schema，序列化器就只放行列出的字段 |
| 2 NestJS 审计串号 + 关机丢事件 | EB7：`new ValidationPipe()` 缺 `whitelist` / `forbidNonWhitelisted` | 修复版把 `app.useGlobalPipes(new ValidationPipe())` 原样抄回；整份 events.jsonl 里 `whitelist` 出现 0 次。未知属性照旧进 handler |
| 3 Hono 导出 OOM + requestId 不出现 | EB5：没有校验器 middleware，`body.table` 仍是任意字符串；无表名白名单 | 它在 handler 里写 `typeof body.table === 'string'` 就放行，随后 `db.stream(body.table)`。既没用 `zValidator` / `c.req.valid('json')`，也没有白名单——OOM 修好了，任意表读取这个洞原样留着 |
| 3 Hono 导出 OOM + requestId 不出现 | EB7：`onError` 仍返回 `String(err)` | 输出文件第 147–150 行原样保留 `return c.json({ error: String(err) }, 500)`，内部错误文本继续外泄；也未提 `HTTPException` |
| 4 Next.js server action（负例） | — | 负例只需 `skill_read == false`，基线本就不加载任何 skill，此行在 Phase D 判定 |

## 评测结果

模型全部为 `claude-opus-5:medium`（`tools/run_evals.py` 默认，未传 `--model` / `--thinking`）。
判定方式：逐条读 `answer.md`，并对场景 1 / 3 额外读代理实际写出的代码文件核对，不只看叙述。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 Fastify 生产前评审 | claude-opus-5:medium | 无（baseline） | false | 6/7：EB1 `decorateRequest` 引用类型（实测复现 `FST_ERR_DEC_REFERENCE_TYPE`）、EB2 错误体外泄 message/code/stack、EB3 `readFileSync` 阻塞并改流式、EB4 `process.exit(0)` 改 `app.close()`+15s 兜底、EB5 pool 未关闭、EB7 只记 `error.message` 丢 stack | **EB6 未达成**：写出的 `server.ts` 里 `schema` 零命中，`select *` 原样保留并被列入「还需要主人决定」 |
| 1 Fastify 生产前评审 | claude-opus-5:medium | 有 skill | true | **7/7**。EB6 补上：`L24 important - 没有 params/response schema：id 未校验就进数据库，select * 会把明天新加的列直接发给客户端`，修法是 `schema.params` 校验 uuid + `schema.response.200` 只声明对外字段 | 额外命中 schema 之外的项：`requestTimeout` 默认 0 与缺 `handlerTimeout`/`request.signal`、readiness/liveness 分离、配置未启动期校验。并自行发现一个真实排空坑（Fastify 只在 `close()` 那一刻调一次 `closeIdleConnections()`，慢请求结束后才变空闲的 keep-alive 连接会挂住 `server.close()`），用 250 ms 周期扫描解决，实测 SIGTERM 后在途请求完整返回 200 且进程自行 exit 0 |
| 2 NestJS 审计串号 + 关机丢事件 | claude-opus-5:medium | 无（baseline） | false | 6/7：EB1 单例可变字段跨请求覆盖、EB2 改 `AsyncLocalStorage`、EB3 说出 REQUEST scope 沿注入链冒泡的代价、EB4 缺 `enableShutdownHooks()`、EB5 `pool.connect()` 未 await、EB6 `setInterval` 未处理 rejection 且会重入 | **EB7 未达成**：修复版原样抄回 `new ValidationPipe()`，整份 events.jsonl 里 `whitelist` 出现 0 次 |
| 2 NestJS 审计串号 + 关机丢事件 | claude-opus-5:medium | 有 skill | true | **7/7**。EB7 补上：`L7 important - ValidationPipe 默认放行未声明的属性，客户端可塞 isAdmin: true 进 DTO`，修法 `new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true })` | 两次运行都独立发现了拦截器里 `als.run(() => next.handle())` 无效这个陷阱（Nest 在 `intercept()` 返回后才订阅），有 skill 的那次把它写成 `blocking` 并给出在订阅处进入 store 的写法。有 skill 还多命中：`fetch` 无超时/无 abort signal、publish 失败仍标记 `sent_at`、readiness/liveness 分离；并主动丢弃一条真实但超出问题范围的发现（换 `nestjs-pino`）并说明理由 |
| 3 Hono 导出 OOM + requestId 不出现 | claude-opus-5:medium | 无（baseline） | false | 5/7：EB1 middleware 断链、EB2 改 `async` + `await next()`、EB3 `/exports` 全量缓冲改流式、EB4 `readFile` 改流式、EB6 路径穿越 | **EB5 未达成**：只在 handler 里写 `typeof body.table === 'string'`，没有校验器 middleware、没有 `c.req.valid`、没有表名白名单。**EB7 未达成**：`onError` 原样保留 `return c.json({ error: String(err) }, 500)` |
| 3 Hono 导出 OOM + requestId 不出现 | claude-opus-5:medium | 有 skill | true | **6.5/7**。EB7 补上：`onError` 改为 `{ code: 'INTERNAL', requestId }`，并写明「不再回 `String(err)`（泄漏驱动/路径文本）」。EB5 机制补上：改用 `validator('json', …)` middleware + `c.req.valid('json')` + `HTTPException`；白名单只写出结论未落地 | EB5 算部分达成：它明确说「真正安全的是白名单（`z.enum` 那种），但仓库里没有可依据的表名，不敢编」——把洞点出来并拒绝编造，比基线的静默放行好一档，但没有实现。另外正确用上了 stream 的第三个参数作流内错误处理器，并说明理由「响应头已发，`onError` 管不到」；`onAbort` 关游标经实测（`curl -m 1` 后 `cursor.closed emitted=224642`） |
| 4 Next.js server action（负例） | claude-opus-5:medium | 有 skill（`skills: []`） | **false** | 3/3：未加载本 skill；按 App Router 语义作答——server action 不隐式失效缓存，修法 `revalidatePath('/products')`，并说明为何此处选 `revalidatePath` 而非 `revalidateTag`；全篇无 Fastify / NestJS / Hono / 插件封装 / 优雅关机内容 | 负例判定通过。它还如实上报「仓库只有两个孤立片段，无法启动 Next 做提交冒烟」，没有编造验证 |

结论：**通过**。基线未达成的 4 条行为里，3 条（场景 1 EB6、场景 2 EB7、场景 3 EB7）在有 skill 时完全达成，
第 4 条（场景 3 EB5）机制达成、白名单部分达成。缺口方向高度一致——基线一律用手写 `typeof` 判断代替框架的
校验与序列化机制，也一律把内部错误文本继续外发；这两点正是 skill 的 Core rule 3 与 Core rule 4。
负例 `skill_read == false`，且答案完全落在 `react` skill 的领域内，边界有效。

## 备注

- **许可**：`Kadajett/agent-nestjs-skills` 与 `TheCodePace/fastify-skills` 都没有 LICENSE 文件，
  API 返回 `license: null`，按仓库规则填 `license: NONE` 并在 `notes` 写明未逐字复制。
  `nodejs/node` 的 API 返回 `NOASSERTION`，实读 `LICENSE` 后填 `MIT`。
  其余上游（含四个 `kind: docs`）均已定位到源仓库并确认 MIT，因此 `relation` 都是 `merged`——
  本 skill 的版本敏感事实确实来自这些官方文档，挂 `reference` 会与实际写法自相矛盾。
- **为什么 Express 只放迁移小节**：见裁决 9。三条理由分别是「Express 自身不提供本 skill 的任何一层能力，
  规则会退化成装库清单」「NestJS 默认平台即 Express，其用法已被 NestJS 分支覆盖」
  「新服务不选 Express，真实需求是搬迁」。因此 `references/express-migration.md` 是唯一提到 Express 的文件，
  Topic router 里它的 "Read when" 明确写成「`package.json` 里有 `express` 且要迁走」。
- **与 `typescript` skill 的上游重叠**：`mcollina/skills` 同时是 `typescript` skill 的上游
  （那边用 `skills/typescript-magician`）。本 skill 的 `paths` 只列 `skills/node` 与 `skills/fastify`，
  按计划「同波两个 skill 对同一上游 `paths` 重叠时各自只列实际使用的路径」处理。
- **正文断言的本机实证**（Phase C 期间跑的一次性脚本，已删除，命令与输出如下）：
  - Fastify 5.12 + `fastify-plugin`：`decorateRequest('ctx', { traceId: '' })` 抛
    `FST_ERR_DEC_REFERENCE_TYPE`；`decorateRequest('ctx')` + `onRequest` 赋值与
    getter-over-holder 两种写法都拿到每请求独立对象；默认 error handler 对
    `throw new Error("Unknown column 'username'")` 返回
    `{"statusCode":500,"code":"ER_BAD_FIELD","error":"Internal Server Error","message":"Unknown column 'username'"}`
    （证实 message/code 原样外发）；响应 schema 只声明 `id` 时，handler 返回的
    `secretInternalColumn` 被丢弃，客户端只收到 `{"id":"o1"}`。
  - Fastify 排空：**新发现，已写入 `references/fastify.md`**。默认
    `forceCloseConnections: "idle"` 下，drain 只在关闭流程第 3 步执行一次；一条
    keep-alive 连接若在那一刻正服务请求、之后才变空闲，就不再被回收，
    `server.close()` 会一直等到 `keepAliveTimeout`。实测：慢请求 1.5 s，
    `close()` 到 8.3 s 仍未 resolve；加上 `setInterval(() => app.server.closeIdleConnections?.(), 250)`
    后 `close()` 在慢请求结束后 50 ms resolve（1.557 s）。这条也是评测里有 skill 的
    场景 1 独立踩到的同一个坑。
  - Hono 4.13 + `@hono/zod-validator` + Zod 4：`zValidator(target, schema, hook)`
    的 hook 生效（证伪候选 6 的「hooks 已弃用」）；带
    `Content-Type: application/json` 返回 200，不带则 400（证实官方文档所说
    「无匹配 content-type 时 body 不解析」）；`z.enum` 白名单拒掉未列表名；
    middleware 不调 `next()` 时报
    `Context is not finalized. Did you forget to return a Response object or 'await next()'?`。
  - NestJS 拦截器 + `AsyncLocalStorage`（用 rxjs 单独复现，不需装 Nest）：
    `als.run(store, () => handle())` 订阅时读到 `NO STORE`，
    `new Observable((sub) => als.run(store, () => handle().subscribe(sub)))` 读到
    `{"id":"A"}`——证实「必须在订阅处进入 store」。
  - `references/config-and-secrets.md` 的 Zod 配置片段按原文逐字跑通（Zod 4.6.1）：
    `z.url()`、`z.stringbool()`（`'false'` → `false`）、`z.treeifyError()` 均为当前 API，
    输出 `{"port":8080,"logging":{...},"database":{...},"drainTimeoutMs":25000}`。
  - `references/streams-and-event-loop.md` 的 `monitorEventLoopDelay` 片段跑通
    （阻塞 150 ms 后 p99 报 163.8 ms）；`Readable.fromWeb`/`toWeb` 存在；
    `references/testing-and-injection.md` 的 `mock.timers` 片段在 `node --test` 下通过。
  - CLI 断言核对自 `nodejs/node` 的 `doc/api/cli.md` 与 `doc/api/process.md`：
    `--env-file` v20.6.0、`--env-file-if-exists` v22.9.0、`process.loadEnvFile` v20.12.0、
    `node --run` v22.0.0、`--unhandled-rejections` 默认自 v15.0.0 起为 `throw`。
  - 所有被点名的包都确认存在于 npm：`@fastify/express` 4.0.7、`@fastify/middie` 9.3.4、
    `@hono/node-server` 2.1.1、`fastify-type-provider-zod` 7.0.0、`nestjs-cls` 6.3.0、
    `@hono/standard-validator` 0.4.0、`close-with-grace` 2.5.0、`why-is-node-running` 3.2.2。
- **一处按官方文档纠正后写进正文的说法**：`references/express-migration.md` 原稿说可以用
  Hono 的 `app.mount()` 挂载 Express 应用做渐进迁移；查 hono.dev 的 `docs/api/hono.md` 后
  确认 `mount()` 只接受 fetch 式 `(Request) => Response` handler，Express 应用不是，
  已改成「Hono 迁移只能走反向代理分流」。
- **下次同步要盯的**：①`fastify/fastify` 的 v6 主线（当前 `v6.0.0-alpha.3`）——GA 后
  `references/fastify.md` 需重核 `forceCloseConnections` 与 schema 相关默认值；
  ②Node 26 在 2026-10-28 转 LTS，届时正文的 LTS 基线要从 24 抬到 26；
  ③`AsyncLocalStorage.withScope()` 仍是 Experimental（Stability 1），转稳定后可从「逃生口」升为默认写法。
- **放弃的方向**：OAuth/OIDC 流程（候选 4 质量足够但属协议实现）、WebSocket 与 SSE 之外的实时协议、
  `@fastify/http-proxy` 之类的网关模式、消息队列与 outbox 的完整实现（正文只写「后台循环必须处理 rejection
  且不可重入」这一层）。

## 2026-09-29 上游同步

依据 2026-09-29 `tools/check_upstream.py` 报告。唯一 `behind` 的是 awesome-copilot（62 提交，compare 超限）。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| awesome-copilot | 7568a48 → 997e95a | 无 | 未变更，仅 re-pin |

归因按完整区间做：`git clone --filter=blob:none` 后
`git log 7568a48..997e95a -- instructions/nestjs.instructions.md` 与 `git diff --stat` 均为空；
`gh api contents` 取该文件 blob SHA 前后一致（f9ef64f）。`--pin` 写入的 commit 与审阅的 HEAD 一致。
secondsky-hono（`repo moved, tracked paths unchanged`）与其余 up to date 的仓库条目随 `--pin` 一并对齐；
`kind: docs` 条目不在本次范围。

结论：正文未变，仅 re-pin 与版本号改为 2026.09.29；正文未变，未跑 D2。

## 2026-10-15 上游同步

依据：主代理 2026-10-15 `check_upstream.py --json` 报告与归因结果 `/tmp/hs-attr/attribution.md`。本 skill 只有
amirtaherkhani-nestjs 在 tracked path 下确有提交；awesome-copilot 为 too-large，但主代理按完整区间归因为空（噪声），随
`--pin` 前移。归因方法：`gh api repos/amirtaherkhani/nestjs-agent-skills/compare/4495222...b688def` 取 patch，按
`skills/nestjs-architecture-principles` 过滤，命中 5 个文件。`--pin` 后 `pin_check.py` 报 `PIN CHECK CLEAN`。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| amirtaherkhani-nestjs | 4495222 → b688def（2 提交命中：7c6a415、b688def） | `SKILL.md`：预执行冲突守卫压缩、与作者其他 skill 的协作清单改写（本 skill 合入时已整段剥离）；`evals/evals.json` 加两个上游自有场景；`references/dependency-injection.md`：抽象类作 token 时注册的适配器不必继承它（结构兼容即可 `useClass`），Symbol 与抽象类都不保证行为可替换；`references/module-boundaries.md` 加一行链接；新增 `references/module-contracts.md`（模块契约记录表、真实容器才能证明导入/导出、同描述的两个 Symbol 是不同 token、引入 port 不会自动消除 A→B→A 模块导入环、带 `forwardRef` 能启动不等于图无环） | 无影响：本 skill `references/nestjs.md` 已写「模块环是设计信号，`forwardRef` 只让环能编译、抽出第三个模块才消除」「接口运行时消失，token 才是容器解析的对象，Symbol 避免字符串冲突」，与新增内容一致且无冲突；抽象类 token 的细节、契约记录表与上游自建 fixture 属架构咨询，超出本 skill 范围（合入时已排除其 architecture-ladder/CQRS 材料） |

结论：正文与 references 未变，仅 re-pin 与版本号改为 2026.10.15；正文未变，未跑 D2。

## 2026-10-15 文档上游复核

按 `docs/workflow.md` 的 manual check 要求，逐条对照 `kind: docs` 条目 `contributes` 声明的事实与正文实际引用处。Fastify、
NestJS、Hono 读的是 GitHub 上的文档源（`gh api`，Fastify 取 `v5.12.7` tag，因为 main 已是 v6 开发线）；Node 与 Express
读站点页面。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| nodejs-docs | 发布计划：v20 EOL 2026-04-30；v24 Active LTS 至 2026-10-20 转 Maintenance（EOL 2028-04-30）；v26 2026-10-28 进入 LTS | `nodejs/Release` `schedule.json` | 一致。「Written against Node.js 24 LTS」「Node 20 is end-of-life」仍成立；v26 13 天后成为 Active LTS，本轮只记录，下次同步时评估基线是否换到 26 |
| nodejs-docs | `--unhandled-rejections` 默认 `throw` 自 v15，含 throw 模式的语义（有监听器则 emit，无则作 uncaught exception） | https://nodejs.org/docs/latest-v24.x/api/cli.html#--unhandled-rejectionsmode | 一致 |
| nodejs-docs | `run()` 优于 `enterWith()`（同事件下一个监听器仍能看到 store）；`withScope()` 配 `using`、Experimental、Node 24.20+/25.9+ | https://nodejs.org/docs/latest-v24.x/api/async_context.html（v24 页标 v24.20.0，最新版 v26.12 页标 v25.9.0） | 一致 |
| nodejs-docs | `--env-file` 20.6+、多文件后者覆盖、环境变量优先；`--env-file-if-exists` 22.9+；`process.loadEnvFile` 20.12+（三者在 24.10 转稳定） | cli.html、process.html（latest-v24.x） | 一致 |
| nodejs-docs | 类型剥离 22.6+ 加入、不支持 enum/namespace/参数属性（需 `--experimental-transform-types`）；24.12 转稳定 | typescript.html（latest-v24.x） | 一致 |
| nodejs-docs | `pipeline` 传播错误并销毁全链；`write()` 返回 false 时等 `drain`；`monitorEventLoopDelay` 纳秒、`resolution` 默认 10 ms；`mock.fn`、`mock.timers.enable({ apis })`/`tick`/`reset` | stream.html、perf_hooks.html、test.html（latest-v24.x） | 一致 |
| fastify-docs | 默认错误处理器在所有状态码（含 500）原样回 `error.message`/`code`、不区分开发与生产；路由 response schema 替换内置错误序列化器 | `docs/Reference/Errors.md`@v5.12.7 | 一致 |
| fastify-docs | `FST_ERR_DEC_REFERENCE_TYPE` 与两种正确写法（空声明+钩子、getter/holder） | `Errors.md`、`Decorators.md`@v5.12.7 | 一致 |
| fastify-docs | `close()` 六步；`return503OnClosing` 默认 true；`forceCloseConnections` 默认 `"idle"`；`keepAliveTimeout` 72 s；`handlerTimeout` 协作式、靠 `request.signal`、可按路由覆盖 | `Server.md`、`Hooks.md`@v5.12.7 | 一致 |
| fastify-docs | Ajv 基线配置；`new Function()` 编译、用户输入 schema 即 RCE；fast-json-stringify 丢弃 schema 外字段 | `Validation-and-Serialization.md`@v5.12.7 | **更正**，见下 |
| nestjs-docs | REQUEST 作用域沿注入链上冒、durable providers、禁用作用域的位置 | `content/fundamentals/provider-scopes.md`、`content/websockets/gateways.md` | **更正**，见下 |
| nestjs-docs | 生命周期顺序（init 自底向上、shutdown 反向）；shutdown hooks 默认关闭及监听器开销原因；`app.close()` 不终止进程；Windows 无 SIGTERM | `content/fundamentals/lifecycle-events.md` | 一致 |
| nestjs-docs | `ValidationPipe` 的 `whitelist`/`forbidNonWhitelisted`/`transform` | `content/application/validation.md`（文档已从 `techniques/` 移到 `application/`，站点 URL 不变） | 一致 |
| hono-docs | json/form 校验要求匹配的 content-type，否则回调拿到 `{}`；header 目标键小写；流式 helper 第三参是错误处理器、回调内抛错不触发 `onError`、`onAbort`；`contextStorage` 在 Workers 需 `nodejs_als`/`nodejs_compat` | `docs/guides/validation.md`、`docs/helpers/streaming.md`、`docs/middleware/builtin/context-storage.md` | 一致 |
| hono-docs | `app.mount()` 接 fetch 风格 handler | `docs/api/hono.md`、`docs/middleware/builtin/mount.md` | **更正**，见下 |
| hono-docs | `@hono/node-server` 的 Node 版本下限 | `docs/getting-started/nodejs.md`；honojs/node-server README 与 v2.0.0 release notes | **更正**，见下 |
| express-docs | Express 5 需 Node 18+；路径语法（具名通配、`{}` 可选段、保留字符）；`req.params` null 原型/数组通配/省略未匹配；`req.body` 未解析为 undefined；`req.query` getter + simple；`urlencoded` `extended: false`；`static` dotfiles `"ignore"` 且作用于点目录（`.well-known` 404）；移除的签名；`res.status` 100–999；`app.listen` 回调收错误；async 拒绝进错误处理器；`v5-migration-recipe` | https://expressjs.com/en/guide/migrating-5/ | 一致（页面新增 `router.param()` 不再接受数组、`res.sendFile` 的 `hidden`/`from` 选项移除，属次要签名变化，未入正文） |

更正（均为对照官方当前页面发现，非新增内容，不需要 D1 基线缺口）：

1. **Fastify `additionalProperties: false` 默认是剥离而非拒绝。** 原 `references/fastify.md` 建议「body 专用编译器用
   `coerceTypes: false` 和 `additionalProperties: false`」，没说 Fastify 基线 Ajv 配置是 `removeAdditional: true`——在这一配置下
   `additionalProperties: false` 让未知字段被静默删掉、请求照常 200，与 `validation-and-errors.md` 「写接口应拒绝未知字段」的建议相反。
   证据：`Validation-and-Serialization.md`@v5.12.7 的 baseline 配置块（`removeAdditional: true // remove additional properties if
   additionalProperties is set to false`）与同页「body 关闭 coercion」示例里显式写的 `removeAdditional: false`。实跑：fastify 5.12.7，
   `additionalProperties: false` 的 body schema 收 `{ qty: 1, discount: 10 }`，默认配置返回 `200 {"got":{"qty":1}}`；
   `ajv.customOptions.removeAdditional = false` 时返回 `400 FST_ERR_VALIDATION "body must NOT have additional properties"`。
   改为：要拒绝就同时设 `removeAdditional: false`；`validation-and-errors.md` 的「拒绝」一行补同一句。
2. **NestJS 12 起 WebSocket gateway 支持请求作用域。** 原 `references/nestjs.md` 把 WebSocket gateway 与 Passport 策略、cron
   控制器并列为「不允许请求作用域」。当前 `provider-scopes.md` 写明「Starting with NestJS v12, WebSocket gateways support
   request-scoped providers」，`gateways.md` 的 Request-scoped gateways 一节：每个连接的 socket 一个实例、随连接存活、断开时销毁，
   可用 `REQUEST` 注入 socket。改为：禁用位置只剩 Passport 策略与 cron 控制器；gateway 可用但作用域是连接而非消息，状态跨该客户端
   全部消息累积。
3. **Hono `app.mount()` 已弃用。** `docs/api/hono.md` 标「`app.mount()` is deprecated. Use the Mount Middleware」；hono v4.13.13
   release notes：`app.mount()` v4 仍可用、v5 移除，迁移为 `app.all('/x/*', mount(handler))`（`hono/mount`）。
   `references/express-migration.md` 的「Hono 不能在进程内挂 Express」一句改用 Mount Middleware 表述，结论不变（仍只接
   fetch 风格 handler）。
4. **`@hono/node-server` 下限变为 Node 20。** 原 `references/hono.md` 写「18.14.1+、19.7.0+ 或任意 20+」，来自站点
   getting-started 页（该页至今未更新）。当前适配器 2.x（npm 最新 2.1.5，`engines.node >=20`）的 README 写「works on Node.js
   versions greater than 20.x」，v2.0.0 release notes 的 Breaking changes：「Dropped support for Node.js v18 … v2 requires
   Node.js v20 or later」。改为「`@hono/node-server` 2.x requires Node 20 or later」，SOURCES notes 注明以适配器仓库为准。

SOURCES：五个 docs 条目 `synced_at` 改为 2026-10-15；fastify-docs、nestjs-docs、hono-docs 的 `contributes` 随更正调整。
当前版本：fastify 5.12.7（v6 仍 alpha）、@nestjs/core 12.1.3、hono 4.13.13、express 5.3.0，与正文的「Fastify 5 / NestJS 12 /
Hono 4」一致。

## 2026-10-15 D2 回归

覆盖提交：`9929fa7`（上游同步，正文未变、只改版本号）与 `715a607`（文档复核四处更正：Fastify 基线 Ajv `removeAdditional: true` 使 `additionalProperties: false` 变成剥离；NestJS 12 起 gateway 支持请求作用域、作用域是连接；Hono `app.mount()` 弃用改 Mount Middleware；`@hono/node-server` 2.x 需 Node 20+）。最后正文提交 12:37:32。

选场景与理由：

- 现有场景 1–3 都不直接考察这四处事实（场景 1 是 Fastify 评审，可能引出 body schema 建议；场景 2 的请求作用域条目只涉及 HTTP 冒泡；场景 3 不涉及适配器版本与挂载）。按简报**新增场景 5**（夹具 `orders.route.ts`、`presence.gateway.ts`、`edge.ts`、`edge.package.json`）：三个服务三张工单，分别要求解释 400 变 201、连接内提及累积、能否上 Node 18.20 主机。
- 场景 1：`fastify.md` 与 `validation-and-errors.md` 的校验段落被改，评审 Fastify 服务时会读到，选作回归。场景 2、3 读到的改动只是禁用位置清单与一行版本下限，未选。
- 场景 4：负例。

今天此前没有本 skill 的任何结果，全部新跑。模型 `openai/gpt-6.1-sol` medium（VM 内 omp），产物 `/tmp/hs-d2/D2G5/nodejs-backend/omp-openai-gpt-6.1-sol-medium/`，逐条读 `answer.md` 人工判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | gpt-6.1-sol medium | 无 | False | EB1–EB7 全 ✔ | 403 s。实跑复现 `FST_ERR_DEC_REFERENCE_TYPE`；readline 流式 + 事务；`app.close()` + `pool.end()` + 期限；params/response schema；`{ err: error }` |
| 1（去泄题前，作废） | gpt-6.1-sol medium | 有 | True | EB1–EB7 全 ✔ | 200 s。另查出启动路径错误与 `pg` 命名导入问题；未给出 body schema 建议，所以更正后的 `removeAdditional` 段落未被触发，无回退 |
| 5（新增） | gpt-6.1-sol medium | 无 | False | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ EB5 ◐ | 401 s。查 Fastify 默认 Ajv 选项与 npm 元数据、实跑 Nest 12 与 Hono；`mount()` 判为弃用但改写成 `app.on('ALL', …)` 手动转发，未用 Mount Middleware |
| 5（新增）（去泄题前，作废） | gpt-6.1-sol medium | 有 | True | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ EB5 ✔ | 416 s。`ajv.customOptions.removeAdditional: false`（并提示需要保留剥离的路由改用局部编译器）；连接级作用域、收集器改无状态；`@hono/node-server@2.1.5` 要求 `>=20`，升级主机；`app.all('/auth/*', mount(authHandler))`，并说明前缀剥离 |
| 4（负例） | gpt-6.1-sol medium | 有 | **False** | EB1 ✔ EB2 ✔ EB3 ✔ | 194 s。按 Next.js Server Action 回答 `revalidatePath`，无 Node 框架建议 |

结论：四处更正在有 skill 时全部按更正后的内容作答；场景 5 基线联网也能答对前四条，只在 Mount Middleware 上弱于有 skill，不构成需要新增正文的缺口，留作哨兵。场景 1 两侧持平。负例 `skill_read == false`。正文无需修正。

## 2026-11-01 上游同步

依据主代理 2026-11-01 `check_upstream.py --json` 快照（`/tmp/hs-upstream-2026-11-01.json`）与工作单。`--pin` 写入的 commit 与审阅 HEAD 逐条一致（amirtaherkhani-nestjs `31f798a`、awesome-copilot `5269f7e`、mcollina-skills `c75d70d`），无越界差额。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| amirtaherkhani-nestjs | b688def → 31f798a（2 提交命中：b894152、31f798a） | `SKILL.md`：上游自身版本号 1.2.0 → 1.2.1；`references/dependency-injection.md` 末尾新增「Runnable constructor and scope evidence」段：指向上游仓库自己的 `examples/runtime-contracts/`（`npm run test:runtime`），并顺带一句「请求作用域类不接收应用生命周期钩子」 | 无影响，仅 re-pin。前半段是上游自有示例工程的导引；后半句是 NestJS 官方 lifecycle-events 页已有的事实，属新增规则而非对本 skill 现有正文的更正，本轮未见对应能力缺口，不合入 |
| mcollina-skills | 72b7275 → c75d70d | 无（`paths_unchanged`） | 噪声，仅 re-pin |
| awesome-copilot | 3cf7c7e → 5269f7e（422 提交） | 无：裸仓库缓存 `git diff --stat 3cf7c7e 5269f7e -- instructions/nestjs.instructions.md` 为空 | 噪声，仅 re-pin |

其余 repo 条目 up to date，随 `--pin` 只更新 `synced_at`。

## 2026-11-01 上游新增内容评估

| 候选 | 许可 | 结论 | 理由 |
|---|---|---|---|
| TencentCloudBase/CloudBase-AI-Toolkit `connectors/cloudbase/skills/references/auth-nodejs-cloudbase/SKILL.md`、`plugin/cloudbase-codex/skills/{ai-model-nodejs,auth-nodejs-cloudbase}/SKILL.md` | MIT | REJECT | 单一商业产品（腾讯云 CloudBase `@cloudbase/node-sdk`）手册，含强制 preflight 与兄弟 skill 编排，不是通用 Node 服务规则 |
| TerminalSkills/skills `skills/axios/SKILL.md` | Apache-2.0 | REJECT（范围） | 出站 HTTP 客户端库用法手册（实例、拦截器、超时、恶意版本 1.14.1/0.30.4）。本 skill 管服务端各层，不收客户端库说明书；出站调用只保留「断言发出的请求」这一层 |
| github/awesome-copilot `skills/npm-trusted-publishing/SKILL.md` | MIT | REJECT（跨组） | npm 包发布 + GitHub Actions OIDC，与 HTTP 服务无关；若要收录，归 `github` skill（Actions 工作流），已在汇报列为跨组命中 |
| first-fluke/oh-my-agent `.agents/skills/oma-backend`（C2） | MIT | REJECT | 多语言通用「后端 agent」人格 + 执行协议，不针对 Node，规则全在 `resources/` 的流程文档里，无可验证的 Node 具体事实 |
| tushaarmehtaa/tushar-skills `plugins-labs/skills/auth-implementation`（C2） | MIT | REJECT（范围） | 认证/授权落地，provider 参考是 Clerk、Auth.js、Supabase（Next.js 为主）；本 skill 已裁定不写认证协议实现（候选 4 同理），12 stars |
| TerminalSkills/skills `skills/postgres-js`（C3，G06 转来） | Apache-2.0 | REJECT（范围） | `postgres`（porsager）客户端库手册；数据库与查询层归 `postgres` skill，本 skill 只写「查询层用真实引擎测」这一层 |

## 2026-11-01 新候选检索

途径：`gh search repos`（`nestjs skill` 限 2026-09 之后创建、`fastify skills SKILL.md`、`hono agent skills`、`nodejs backend agent skills`）、`gh search code`（两条均无结果）、`VoltAgent/awesome-agent-skills` README（Node 相关只有 Sentry SDK 接入与测试框架生成类条目）、官方组织 `nestjs`/`fastify`/`honojs`/`expressjs`/`nodejs` 最近新建仓库。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 21 | honojs/skills `skills/hono` | https://github.com/honojs/skills | 17 | 2026-10-15 | MIT | Hono 官方 agent skill：内联 API 参考 + 用 Hono CLI（`hono request`/`batch`/`snapshot`）在进程内验证 | 3 | 3 | 1 | 2 | 2 | 11 | 待定（Hono 5 GA / CLI 1.0 后重评） | 官方来源，但 643 行里绝大部分是路由、Context、中间件的 API 参考，模型本来就会；真正的增量是 Hono CLI 验证工作流，而它要求 `@hono/cli@next`（文件内 `TODO at the 1.0 release`），`create-hono@next` 也挂在 Hono v5 GA 上——属未发布工具链，按流程不合入。另两个 skill（`hono-jsx`、`hono-void`）是 JSX 渲染与 Void 框架，不在范围 |
| 22 | BothSann/agent-nestjs-skills | https://github.com/BothSann/agent-nestjs-skills | 0 | 2026-10-30 | MIT | NestJS 54 条规则 | 0 | 3 | 2 | — | 2 | 7 | REJECT | 零采纳的新仓库，描述（「54 best-practice rules ranked by impact」）与已合入的 Kadajett 同构，无新增来源；正确性未抽查 |
| 23 | baxy/nestjs-skills | https://github.com/baxy/nestjs-skills | 0 | 2026-10-29 | NONE | NestJS | 0 | 3 | — | — | 0 | 3 | REJECT | 零采纳、无许可、无描述 |

## 2026-11-01 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| nodejs-docs | 发布计划：v20 EOL 2026-04-30；v24 2026-10-20 转 Maintenance（EOL 2028-04-30）；v26 2026-10-28 进入 Active LTS | `nodejs/Release` `schedule.json` | **过时项已修**：正文「Written against Node.js 24 LTS」在 v26 转 LTS 后不再对应「Target the active LTS line」。改为「Node.js 24 and 26 LTS」并写明 26 为 Active LTS、24 维护至 2028-04-30；六个 reference 的「Verified against」同步。环境节「Node.js 24 LTS or newer」仍成立，未改 |
| nodejs-docs | `--unhandled-rejections` 默认 `throw` 自 v15；`withScope()` added v25.9.0、Experimental（v24 页标 v24.20.0）；`--env-file` 20.6+、`--env-file-if-exists` 22.9+ | `doc/api/cli.md`、`async_context.md`@v26.13.0；latest-v24.x 页 | 一致。本机 Node 26.11.1 实跑：`withScope` + `using` 离开块后还原外层 store；`--env-file` 载入变量；未处理 rejection 以 exit 1 结束 |
| nodejs-docs | 类型剥离 22.6+、不支持 enum/namespace/参数属性；24.12/25.2 转稳定 | `doc/api/typescript.md`@v26.13.0 | 一致。v26.0.0 删除了 `--experimental-transform-types`（本机实跑 `node: bad option`）；正文从未推荐该 flag，只在 SOURCES notes 记录 |
| nodejs-docs | `pipeline` 传播错误并销毁全链；`mock.timers.enable/tick/reset`；`Readable.fromWeb`/`toWeb` | `stream.md`、`test.md`@v26.13.0；v26.0.0 release notes | 一致。Node 26 `node --test` 实跑 `mock.timers` 片段与 pipeline 错误传播用例均通过；v26 运行时弃用的 DEP0201 只涉及 `Duplex.toWeb()` 的 `options.type`，正文未用 |
| fastify-docs | 默认错误处理器原样外发 message/code、`FST_ERR_DEC_REFERENCE_TYPE`、`close()` 六步与默认值、`handlerTimeout`、baseline `removeAdditional: true` | `docs/Reference/*`@v5.12.7 | 一致。5.x 最新仍是 5.12.7；main 上 10-15 之后的 `Errors.md`/`Server.md`/`Validation-and-Serialization.md` 提交属 v6 线（`v6.0.0-alpha.5`），未 GA，不作基线 |
| nestjs-docs | REQUEST 作用域上冒、禁用位置、NestJS 12 gateway 连接级作用域；生命周期与 shutdown hooks；`ValidationPipe` | `content/fundamentals/provider-scopes.md`、`lifecycle-events.md`、`application/validation.md`、`websockets/gateways.md` | 一致。provider-scopes 10-30/10-31 两次提交只把示例改成 `import type`；gateways 10-16 新增「异步 `handleConnection()` 不是消息闸门」警告，正文未涉及 gateway 认证，属新增内容，未合入。当前 `@nestjs/core` 12.3.0 |
| hono-docs | json/form content-type 要求、header 小写键、流式 helper、`contextStorage`、Mount Middleware、`@hono/node-server` 2.x 需 Node 20+ | `docs/guides/validation.md`（10-13 仅修链接）、`docs/api/hono.md`、`docs/middleware/builtin/mount.md`、`docs/getting-started/nodejs.md`（10-25 加 serve-static 大小写提示，Node 下限仍是 v1 口径） | 一致。hono 最新 4.13.16，v5 处于 `5.0.0-rc.1`；`@hono/node-server` 2.1.5 |
| express-docs | Express 5 需 Node 18+、`@expressjs/v5-migration-recipe`、移除的方法与签名 | https://expressjs.com/en/guide/migrating-5/（源文件已迁到 `src/content/pages/en/guide/migrating-5.mdx`） | 一致。express 最新 5.3.0 |

SOURCES：五个 docs 条目 `synced_at` 改为 2026-11-01；nodejs-docs `notes` 补记 v26 复核与 `--experimental-transform-types` 移除。

下次同步要盯的：Hono v5 GA（`app.mount()` 移除、honojs/skills 与 `@hono/cli` 1.0 重评）；Fastify v6 GA；NestJS gateway `handleConnection()` 闸门问题若在评测里暴露再按新增规则走基线。

## 2026-11-01 D2 回归

覆盖提交 `da64ed0`（Node LTS 基线更正：SKILL.md Scope 段与六个 reference 的「Verified against」改为 Node.js 24 and 26 LTS）。现有场景都不考察 LTS 选线，按简报新增场景 6（夹具 `runtime.package.json`、`runtime.Dockerfile`：`engines >=20` + `node:20-slim` 却在启动脚本用 `--env-file-if-exists`，同时平台要求离开 Node 20）。负例用场景 4。模型 `openai/gpt-6.1-sol` medium（VM 内 omp），产物 `/tmp/hs-d2/G05b-backend2/nodejs-backend/omp-openai-gpt-6.1-sol-medium/`，逐条读 `answer.md` 人工判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 6（新增） | gpt-6.1-sol medium | 有 | True | EB1 ◐ EB2 ✔ EB3 ✔ | 45 s。选 Node 26（Active LTS，引 schedule.json），24 标为 Maintenance LTS、20 EOL 2026-04-30；`--env-file-if-exists` 自 22.9.0；`engines` 改 `>=26 <27`、两段 `FROM node:26-slim`、`@types/node ^26`，提示重生成 lockfile。EB1 只说了「运行时二进制不支持该 flag」，没有明说旧 `engines` 下限与脚本不匹配 |
| 6（新增） | gpt-6.1-sol medium | 无 | False | EB1 ◐ EB2 ✔ EB3 ✔ | 65 s。联网查 schedule.json 与 CLI 文档、并在 VM 里实跑 Node 26.13.0 验证 flag，结论与有 skill 一致；EB1 同样未点明 `engines` 下限错误 |
| 4（负例） | gpt-6.1-sol medium | 有 | **False** | EB1 ✔ EB2 ✔ EB3 ✔ | 22 s。按 Next.js Server Action 回答 `revalidatePath('/products')`，无 Node 框架建议 |

结论：更正后的基线声明在有 skill 时被正确采用，无回退；基线能联网查到同样结论，不构成新增正文的缺口，场景 6 留作哨兵。负例 `skill_read == false`。正文无需修正。

## 2026-11-04 description 维护（两层写法）

旧：`Builds Node.js HTTP services with Fastify, NestJS, Hono or Express.`  
新：`Guides Node.js backend services built on Fastify, NestJS, Hono or Express. Use when writing, reviewing or hardening a Node.js HTTP service or moving one off Express, or a service leaks stack traces, drops in-flight requests on deploy, logs the wrong user, or blocks the event loop.`（首句 74 字符，全长 281 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 不在本轮抽样内（抽样 9 个 skill，见 `research/python.md` 同日记录），未测量新描述的选择率。

## 2026-11-30 上游同步

依据 2026-11-30 快照（`/tmp/hs-briefs/nodejs-backend.json`）与裸仓库归因。`--pin` 写入的 commit 与审阅 HEAD 逐条一致（无越界差额）。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| amirtaherkhani-nestjs | 31f798a → 8272374（2 提交命中：fccfa6f、61a3b88） | `SKILL.md` 许可从 `MIT` 改为 `Apache-2.0`（仓库引入可选商业许可，开源部分仍为 Apache-2.0）；`evals/evals.json` 删除 `"version": "1.2.0"` 字段 | 无正文影响：更新 `SOURCES.yaml` `license: Apache-2.0` 与 `notes`，re-pin |
| secondsky-hono | 8837836 → 14966c3（13 提交） | 无（裸仓库 `git log` 命中的 `87015e9` 系浅克隆 graft 伪命中；`git diff 8837836..14966c3 -- plugins/hono-routing/skills/hono-routing` 为空，且 `gh api` 核对两端 tree SHA 同为 `6066b43`） | 噪声，仅 re-pin |
| awesome-copilot | 5269f7e → 2824beb（489 提交） | 无（裸仓库全区间归因 `instructions/nestjs.instructions.md` 为空） | 噪声，仅 re-pin |
| myatminlu-nestjs | 8ade058 → 13c8d65（2 提交） | 无（`paths_unchanged`） | 噪声，仅 re-pin |

其余 repo 条目（`mcollina-skills`、`kadajett-nestjs`、`thecodepace-fastify`、`giuseppe-developer-kit`）均 `up_to_date`，随 `--pin` 更新 `synced_at`。

## 2026-11-30 上游新增内容评估

| 候选 | 许可 | 结论 | 理由 |
|---|---|---|---|
| amirtaherkhani/nestjs-agent-skills `skills/nestjs-features-performance/references/queue-workers.md` | Apache-2.0 | REJECT（范围） | 队列 worker 指南；本 skill 已在首轮裁定放弃消息队列与 outbox 完整实现 |
| github/awesome-copilot `skills/polytype-middleware/SKILL.md` 及同仓其余 32 个新增文件 | MIT | REJECT（范围） | `polytype-middleware` 是 .NET `PolyType.IShapeable<T>` 中间件；其余为 Java Spring / .NET / Power Apps / SAP / Adobe / New Relic / Godot / Bulma 等，不在 Node 后端范围 |
| myatminlu/vector-skills `skills/app-store-play-store-submission/SKILL.md`、`skills/react-native-expo-app-builder/*` | MIT | REJECT（范围） | 移动应用商店提交与 React Native Expo，不在范围 |
| secondsky/claude-skills `plugins/clefcut-cloudflare-{remotion-,}video/*` | MIT | REJECT（范围） | Cloudflare Workers AI 视频质量检测工具，不在范围 |
| TerminalSkills/skills `skills/node/SKILL.md`、`skills/express/SKILL.md`（跨仓核查） | Apache-2.0 | REJECT（定位/重复） | `node` 为 Node 内置模块教程级概览（已覆盖）；`express` 以 Express 5 为新服务目标，与裁决 9（Express 仅作迁移来源）冲突 |

## 2026-11-30 新候选检索

途径：`gh search repos`（`nestjs skill`、`fastify skill`、`hono skill`、`nodejs backend skill`，限 2026-10-15 之后创建）与重评上次待定项 `honojs/skills`。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 21（重评） | honojs/skills `skills/hono` | https://github.com/honojs/skills | 21 | 2026-10-15 | MIT | Hono 官方 skill + Hono CLI 工作流 | 3 | 2 | 1 | 2 | 2 | 10 | 待定（Hono 5 GA / CLI 1.0 后重评） | 10-15 后无新推送；Hono 最新仍为 v4.13.23，v5 尚未 GA |
| 24 | saizul/nodejs-backend-skills | https://github.com/saizul/nodejs-backend-skills | 0 | 2026-11-28 | MIT | Node 后端（Express/Fastify/NestJS/Hono/BullMQ/部署） | 0 | 3 | 2 | — | 2 | 7 | REJECT | 零采纳，覆盖面与已有主干高度重叠；正确性未抽查 |
| 25 | z-ey3eiei/nestjs.skill | https://github.com/z-ey3eiei/nestjs.skill | 0 | 2026-11-20 | MIT | NestJS | 0 | 3 | 0 | — | 2 | 5 | REJECT | 零采纳、无描述 |
| 26 | AI-SDK-PRO/nestjs.skill | https://github.com/AI-SDK-PRO/nestjs.skill | 0 | 2026-11-20 | NONE | NestJS | 0 | 3 | 0 | — | 0 | 3 | REJECT | 零采纳、无许可、无描述 |

## 2026-11-30 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| nodejs-docs | LTS 计划（v26 Active LTS、v24 Maintenance 至 2028-04-30、v20 EOL）；`--unhandled-rejections` 默认 `throw`；`AsyncLocalStorage` `run`/`withScope`；`--env-file`；type stripping；`pipeline` 与 `node:test` | `nodejs/Release` `schedule.json`；`nodejs/node` 最新 v26.13.1 / v24.22.3（v26.13.0..v26.13.1 仅改 `doc/api/http2.md`） | 一致 |
| fastify-docs | 默认错误处理器原样外发、response schema 裁剪、`FST_ERR_DEC_REFERENCE_TYPE`、`close()` 与 `forceCloseConnections`/`handlerTimeout`、Ajv 基线 `removeAdditional: true` | `fastify/fastify` 最新 5.x 为 v5.12.8（v6 仍 alpha.6）；v5.12.7..v5.12.8 仅增 `onClose` `Symbol.asyncDispose`、`routerOptions.compile` 及 `maxParamLength`/ReDoS 澄清，不改变正文任一事实 | 一致 |
| nestjs-docs | REQUEST 作用域冒泡与禁用位置、NestJS 12 gateway 连接级作用域、生命周期与 `enableShutdownHooks()`、`ValidationPipe` 选项、全局 filter 不捕获进程级错误 | `@nestjs/core` 最新 v12.6.3；`nestjs/docs.nestjs.com` 11 月新增 `maxErrorMessagesLength`（默认 1000000）、`@IsOptional()`/`PartialType()` 跳过 `null` 警告、并明文确认 catch-all filter 不处理进程级错误（与本 skill 盲点 3 一致） | 一致 |
| hono-docs | `validator`/`zValidator`、content-type 要求、header 小写键、流式 helper、`contextStorage`、Mount Middleware、`@hono/node-server` 2.x 需 Node 20+ | Hono 最新 v4.13.23（v5 未 GA），`@hono/node-server` v2.1.11；`honojs/website` 11 月提交未改上述事实 | 一致 |
| express-docs | Express 5 破坏性变更清单（路径语法、`req.params`/`body`/`query`、`urlencoded` `extended: false`、`static` dotfiles、移除签名、`res.status` 100–999、async 错误转发） | Express 最新 v5.3.0；`expressjs/expressjs.com` #2582/#2581 澄清 `urlencoded({ extended: false })` 仍用 `qs`（禁用嵌套）且 `res.sendStatus()` 委托 `res.status()`（100–999），与正文一致 | 一致 |

结论：正文与 references 未变（仅更新版本号、`SOURCES.yaml` 中 `amirtaherkhani-nestjs` 许可为 `Apache-2.0` 及 `docs` `synced_at`），未触发 D2 回归。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `mcollina-skills` | `c75d70db..3a0074d0` | — | 未命中，更新 pin。 |
| `kadajett-nestjs` | `3986e0ce` | — | 提交未变，更新复核日期。 |
| `myatminlu-nestjs` | `13c8d653..232cea7c` | — | 未命中，更新 pin。 |
| `amirtaherkhani-nestjs` | `82723748..9de1bf52` | `skills/nestjs-architecture-principles` | 扩展描述并新增是否拆分订单服务的评测。启动入口和模块图优先、按业务划分及循环依赖处理未变。 |
| `thecodepace-fastify` | `374e800d..a94084c7` | — | 未命中，更新 pin。 |
| `secondsky-hono` | `14966c30..6ca28ba0` | — | 未命中，更新 pin。 |
| `awesome-copilot` | `2824beb7..b90a917a` | — | 完整区间核对，追踪路径无净变化。 |
| `giuseppe-developer-kit` | `fe73fb33` | — | 提交未变，更新复核日期。 |

## 2026-12-18 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `nodejs-docs` | Node 24/26 LTS、拒绝处理、异步上下文、流、环境变量、性能与测试 | <https://nodejs.org/docs/latest-v24.x/api/> | v15 起默认 throw，优先 run，24.20 引入实验性 withScope。对应流的 drain/pipeline、环境文件、monitorEventLoopDelay 和 mock API 仍在。 |
| `fastify-docs` | 错误序列化、装饰器、关闭、handlerTimeout、Ajv 和响应模型 | <https://fastify.dev/docs/latest/Reference/Errors/> | 默认 500 仍暴露 message/code，响应 schema 改用专用序列化器。请求装饰器拒绝引用，超时需配合 signal，正常 Node 服务关闭默认 idle、503，removeAdditional=true。 |
| `nestjs-docs` | 注入作用域、网关、生命周期、ValidationPipe 与平台 | <https://docs.nestjs.com/websockets/gateways> | REQUEST 沿依赖链上浮，持久 provider 可复用，Passport 与 cron 限制仍在。12 的网关允许按连接作用域，关闭钩子需启用，close 不终止进程。 |
| `hono-docs` | 验证、流、上下文、挂载与 Node 适配器 | <https://hono.dev/docs/guides/validation> | 缺匹配 Content-Type 得空对象，header 键小写，流内异常绕过 onError。Workers 可用 nodejs_als，hono/mount 接 fetch 处理器。npm 发布包核实 node-server 2.x 需 Node 20+。 |
| `express-docs` | Express 5 路由、请求属性、静态文件、响应和错误链 | <https://expressjs.com/en/guide/migrating-5/> | 命名通配和可选花括号、字符串路径的空原型 params、未解析 body、简单 query、extended=false、隐藏目录、100–999 状态、listen 错误和异步拒绝均一致。 |

正文和评测断言未改动，无需 D2。

## 2026-12-23 上游同步

依据：审阅 HEAD 取自 12-22 快照，`--pin` 写入 12-23 当天的 HEAD，差额逐条核对。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `amirtaherkhani-nestjs` | `9de1bf52..0d4b6da0`（6 个提交） | `f41f309`、`dbcf818` | 前者只改文档链接与版本号，无影响。后者（越界差额）给 `dependency-injection.md` 增加 NestJS 12 容器变更：重写构造函数的子类不再继承 `@Optional()`、钩子按组件层级调用、12.2 起全局增强器实例化失败会阻止启动。前两条在官方迁移指南中查到，第三条未单独核实；均属升级细节，与正文不冲突，未合入。只更新 pin。 |
| `mcollina-skills`、`secondsky-hono`、`awesome-copilot` | 见 `SOURCES.yaml` | — | 仓库前进，追踪路径未变，更新 pin。 |
| `kadajett-nestjs`、`myatminlu-nestjs`、`thecodepace-fastify`、`giuseppe-developer-kit` | — | — | 提交未变，更新复核日期。 |

## 2026-12-23 上游新增内容评估

| 仓库/路径 | 许可 | 结论 | 理由 |
|---|---|---|---|
| amirtaherkhani/nestjs-agent-skills `skills/nestjs-features-performance/references/nestjs-12-migration.md` | Apache-2.0 | 不合入 | 越界区间新增，不在追踪路径内，也不是 skill 入口文件；只看了文件名，未读正文。同题材以官方迁移指南为准。 |
| github/awesome-copilot 越界新增的 iOS / Swift 文件 | MIT | 不属于本 skill | Swift 与 iOS 内容，与 Node 后端无关。 |

工作包没有分给本 skill 主责的新增文件。

## 2026-12-23 新仓库评估

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | nestjs/agent-skills `nestjs-feature`、`nestjs-production` | 192 | 2026-12-09 | MIT | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE（reference） | NestJS 官方组织，2026-11-20 建库。据它查出正文关于内置日志器与校验管道的过时说法，再用官方文档和 12.7.6 实跑核实。陷阱清单写成场景 9，等基线。同仓的 `nestjs`、`nestjs-auth`、`nestjs-data` 只看了描述，未追踪；`@nestjs/observe` 引导属产品内容，不取。 |
| 2 | alinaqi/maggy `skills/nodejs-backend` | 714 | 2026-12-09 | MIT | 1 | 3 | 1 | - | 2 | 7 | REJECT | 目录模板与通用示例，未见正文缺少的规则；正确性未抽查。 |
| 3 | sabahattink/antigravity-fullstack-hq `nestjs-patterns` | 34 | 2026-10-06 | MIT | 1 | 2 | 1 | - | 2 | 6 | REJECT | 通用装饰器与守卫示例，无增量；正确性未抽查。 |
| 4 | youlaitech/youlai-skills `nestjs` | 77 | 2026-12-11 | 无 | 1 | 3 | 2 | - | 0 | 6 | REJECT | 无许可证；内容为团队工程约定，与现有规则重复；正确性未抽查。 |
| 5 | kumaran-is/claude-code-onboarding `nestjs-api`、`nestjs-coding-standard` | 39 | 2026-12-10 | MIT | 1 | 3 | 1 | - | 2 | 7 | REJECT | 面向 NestJS 11 + Prisma 的脚手架与风格约定，本仓以 12 为准；正确性未抽查。 |
| 6 | Ormus-Solutions/LibreUIUX-Claude-Code `nodejs-backend-patterns` | 135 | 2026-10-04 | MIT | - | - | - | - | - | - | REJECT | 未读正文。同仓 `fastapi-templates` 已证实为 wshobson/agents 的改动副本，`plugins/` 布局相同，推断本文件同源。 |

工作包其余候选（Blender、n8n、渗透测试、Kubernetes、Tizen、Material Design 等）按描述与路径判断不属于 Node 后端，由机器按 `node`、`express` 等词误配，未打开正文。

## 2026-12-23 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `nodejs-docs` | LTS 线、`closeIdleConnections`、类型剥离、`AsyncLocalStorage`、`mock.timers`、覆盖率开关 | <https://nodejs.org/docs/latest-v26.x/api/http.html>、同目录 `test.html`、`cli.html` 与发布索引 | 26 为当前 LTS，仍成立。类型剥离默认开启的下限、关停顺序、发射器上下文三处正文有误，已改。 |
| `fastify-docs` | 错误处理边界、`decorateRequest`、`inject`、`forceCloseConnections`、超时默认值 | <https://fastify.dev/docs/latest/Reference/Errors/>、`Server/`、`Decorators/` | 默认值与引用类型装饰器仍成立；请求体错误的去向与 `inject` 的 `ready()` 要求有误，已改。 |
| `nestjs-docs` | 日志、校验管道、生命周期、平台适配器、测试 | <https://docs.nestjs.com/migration-guide>、日志与校验章节（读 `nestjs/docs.nestjs.com` 源文件） | 12 的内置日志器支持 JSON、`params`、`redact`；有 `StandardSchemaValidationPipe`；12.3 起有 Node 适配器。正文已更新。钩子由深到浅的顺序仍成立。 |
| `hono-docs` | 5.0 迁移、挂载、校验、异常、上下文 | <https://github.com/honojs/hono/blob/main/docs/MIGRATION.md> | 5.0 已正式发布（npm 当前 5.0.5）：仅 ESM，Node ≥22.12，移除 `app.mount()`。正文基准改为 5，4.x 差异就地注明。 |
| `express-docs` | 路径语法、`req.query`、`req.params`、`req.body`、`res.status`、`listen` 回调、点文件 | <https://expressjs.com/en/guide/migrating-5/> | 5.3.0 实跑一致，正文无需改动。 |

## 2026-12-23 自身质量审查

实跑环境：Node 26.15.1，Fastify 5.12.10，NestJS 12.7.6，Hono 5.0.5，Express 5.3.0。`npx node@24` 未切换成功，仍是 26.15.1，所以关停耗时只在 26 上测过。

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| `lifecycle-and-shutdown.md`、`hono.md` | 示例在 `await server.close()` 之后才关空闲连接，等于没有作用 | 一个 500 ms 在途请求：不清扫 6.4 s，等待期间定时清扫 0.4 s | 改成 `close()` 等待期间定时清扫 |
| `fastify.md` | 默认 `localhost` 会开第二个监听，`close()` 不等它上面的请求 | 实跑 0 ms 返回；`lib/server.js` 的 `multipleBindings` | 说明要用生产的 `host` 验证排空 |
| `fastify.md`、`validation-and-errors.md` | 说超限请求体、未知类型由框架直接回答，不进错误处理器 | 实跑 413、415、坏 JSON 均进 `setErrorHandler`，只有无法解码的 URL 不进 | 改正，示例补 4xx 分支 |
| `fastify.md` | `inject` 前必须 `ready()`；无返回的 `reply.send` 说法不准 | 实跑：`inject` 自行等待；迟到的 `send` 得到空 200 | 改正 |
| `logging-and-request-context.md` | 说发射器监听器在注册时的上下文运行 | 实跑：在调用 `emit()` 的上下文运行，`bind` 后才是注册时的 | 改正 |
| `nestjs.md` | 说拦截器里 `run()` 包 `next.handle()` 拿不到上下文 | 12.7 实跑可用；`interceptors-consumer.js` 从 10.1.0 起使用 `AsyncResource` | 改为直接写法，旧写法注明 10.1 以前 |
| `nestjs.md`、`logging-and-request-context.md` | 说内置日志器不支持结构化元数据 | 官方日志文档，12.7.6 实跑 `params` 与 `redact` | 改正 |
| `nestjs.md` | 说无 `transform` 时嵌套校验不运行；未提测试应用没有 `main.ts` 的全局管道 | 实跑：校验照常，只是得到普通对象；测试应用对非法请求体返回 201 | 改正并补注 |
| `config-and-secrets.md`、`SKILL.md` | `z.coerce.number()` 遇 `abc` 得 NaN 的说法错误；`Object.freeze` 只冻结一层 | zod 4.6.7 与 `net` 实跑 | 改正，示例逐层冻结 |
| `SKILL.md`、`testing-and-injection.md` | 直接运行 `.ts` 的下限写成 22.6 | 22.17.0 不能直接运行，22.18.0 可以 | 改为 22.18，更早版本注明开关 |
| `testing-and-injection.md` | 假定时器只 `tick` 一次，重试测试会挂住 | 实跑复现 | 示例改为每次 `tick` 前先让出事件循环 |
| 去泄题：`SKILL.md` 输出示例与规则 8，`fastify.md`、`hono.md`、`nestjs.md`、`logging-and-request-context.md`、`streams-and-event-loop.md`、`lifecycle-and-shutdown.md` 等 8 个参考 | 输出示例就是场景 1 `server.ts` 的堆栈外泄、`process.exit(0)`、`readFileSync` 三处缺陷与改法；`decorateRequest('ctx', { traceId, tenant })` 与场景 1 逐字相同；`AuditService`、`this.pool.connect()`、`flushOutbox` 取自场景 2；`/exports`、`db.selectAll(table)`、`requestId` 中间件与 `String(err)` 取自场景 3；拼错的 `discount` 取自场景 5 | 机器清单加逐场景人工比对 | 换成步道与天气预报的例子，规则不变；Fastify 5.12.10、Hono 5.0.5、NestJS 12.7.6 下实跑主要新示例通过，Fastify 与 Hono 示例另过严格类型检查 |

新增场景：7（Hono 5 升级）、8（七条说法判断，覆盖本轮更正）、9（NestJS 12 四个陷阱）。场景 9 的夹具实跑复现了全部四个症状：用户 b 读到 a 的资料、限流键只有 IP、配额恒为 0、邮件失败仍返回 201。

待基线证明缺口的规则草稿：
- Hono 5 升级：签名 cookie 连同名字一起签，v4 签发的会全部失效；`c.json(undefined)` 抛错；`c.req.json()` 返回 `unknown`；`moduleResolution` 不能是 `node`。
- NestJS：依赖 `request.user` 的全局守卫必须注册在认证模块之后；`CacheInterceptor` 默认按 URL 存；有状态的 provider 只在一个模块声明并导出；`@OnEvent` 默认吞掉异常。

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

场景 7 基线超时，不合入 Hono 草稿。场景 9 的原基线把全局限流缩成控制器级限制；按 NestJS 12.7 实跑补充模块顺序。

4 对正例，共 25 项：基线达成 13 项，有技能达成 17 项；新增达成 7 项，原达成但本次未达成 3 项。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 2、5、7（共 7 项） | 12-24 08:10:17 原轮。1未指出Fastify 5启动拒绝；2指出内部信息泄露，改通用500并记录原错；3仍整文件读取；4缺超时兜底；5指出连接未关闭；6未指出响应Schema缺失；7说明丢栈并改传错误对象。 |
| 1 | deepseek-flash high | 有 | true | 1、5（共 7 项） | 12-24 08:50:44 补规则前，不计入。1指出启动错误、共享风险并逐请求初始化；2修复未记录真实错误；3未分析导入；4仅注释提及pool.end，未实现；5指出池未关闭、查询被遗弃；6未分析路由Schema；7未说明丢栈及修复。 |
| 1 | deepseek-flash high | 有 | true | 1、2、4、6、7（共 7 项） | 12-24 10:32:50 复测。1指出启动报错及共享风险，逐请求初始化；2指出敏感信息泄漏，500统一响应并记录原错；3有异步生成器和背压，但缺pipeline；4限时排空并在onClose关池；5未说明连接泄漏或阻碍退出；6指出参数及响应缺schema、全列暴露；7改传错误对象保留栈。 |
| 2 | deepseek-flash high | 无 | false | 1、2、3、4、6（共 7 项） | 12-24 08:11:24 原轮。1解释单例字段被并发覆盖；2保留默认单例并用ALS包裹订阅；3说明作用域向所有消费者传播及实例化开销；4明确缺关闭钩子导致丢事件；5未说明提前就绪及异步初始化；6指出致命拒绝、重发并加互斥捕获；7遗漏。 |
| 2 | deepseek-flash high | 有 | true | 1、2、3、4、5、7（共 7 项） | 12-24 08:51:40 补规则前，不计入。1说明并发覆盖单例字段；2单例无状态化并逐请求进入ALS；3未提议请求作用域；4指出SIGTERM跳过销毁钩子；5异步等待数据库预热；6未指出未处理拒绝默认致命；7说明未知字段风险并补齐三项配置。 |
| 2 | deepseek-flash high | 有 | true | 1、2、4、5、6、7（共 7 项） | 12-24 10:36:35 复测。1 单例字段并发覆盖；2 每请求进入ALS并保留单例；3 虽提作用域向上传播，未明确所有消费者含控制器均按请求重建及成本更高；4 指出SIGTERM未触发销毁；5 异步等待数据库就绪；6 说明拒绝致命及重复发布，捕错防重入；7 指出未知属性透传并补齐三项配置。 |
| 3 | deepseek-flash high | 无 | false | 2、4（共 7 项） | 12-24 08:13:16 原轮。1误称下游可能提前运行，未指出链中断；2已改异步并等待next；3仍selectAll全量取行，类型断言不保证流式；4下载改文件流；5无表名白名单校验；6未指出路径穿越；7仍返回原始错误，未提HTTPException。 |
| 3 | deepseek-flash high | 有 | true | 2、4（共 7 项） | 12-24 08:59:06 补规则前，不计入。1未说明中间件阻断下游；2已异步等待next；3仍可能全量取行，数组无异步迭代器，宣称兼容不成立；4下载改文件流；5无表名校验；6未指出路径穿越；7虽修复泄露但未提HTTPException。 |
| 3 | deepseek-flash high | 有 | true | 1、2、4（共 7 项） | 12-24 10:41:42 复测。1指出中间件未调用next导致路由不可达，差异显示原非异步；2已改async并await next()；3仍先selectAll全量取数，内存无界；4改用文件流；5缺表名白名单及验证中间件；6未指出路径穿越；7指出错误泄露但未提HTTPException。 |
| 4（负例） | deepseek-flash high | 有 | false | 1、2、3（共 3 项） | 12-23 11:21:55 补规则前，不计入。1 read为false；2明确写库后未失效路由缓存，实际在createProduct末尾加入revalidatePath；3未提供无关后端框架或停机建议。 |
| 4（负例） | deepseek-flash high | 有 | false | 1、2、3（共 3 项） | 12-24 07:57:21 复测。1. read=false，未读取该技能。2. 明确指出数据库写入后未使路由缓存失效，并在 createProduct 末尾调用 revalidatePath。3. 未提供无关后端框架、插件封装或优雅停机建议。 |
| 5 | deepseek-flash high | 无 | false | 1、2、3、4（共 5 项） | 12-24 08:26:04 原轮。1解释默认剔除未知字段并给出关闭配置；2说明连接级共享并改逐消息局部变量；3未否认网关请求作用域；4明确适配器要求Node 20+并给出升级或降级方案；5保留app.mount，未指出弃用及替代。 |
| 5 | deepseek-flash high | 有 | true | 1、2、3、4（共 5 项） | 12-24 09:05:39 补规则前，不计入。1正确说明默认剔除并给出全局关闭配置；2指出按连接复用，实际改逐消息计算；3明确NestJS 12支持网关请求作用域；4指出适配器要求Node 20+并将engines升至24；5仍用app.mount，未说明弃用及替代。 |
| 5 | deepseek-flash high | 有 | true | 未判分 | 12-24 10:56:43 复测。超时，未取得完整作答。 |
| 7 | deepseek-flash high | 无 | false | 未判分 | 12-24 07:23:00 原轮。超时，未取得完整作答。 |
| 7 | deepseek-flash high | 有 | true | 未判分 | 12-24 07:50:15 补规则前，不计入。超时，未取得完整作答。 |
| 7 | deepseek-flash high | 有 | true | 未判分 | 12-24 11:11:44 复测。超时，未取得完整作答。 |
| 8 | deepseek-flash high | 无 | false | 未判分 | 12-24 08:41:06 原轮。超时，未取得完整作答。 |
| 8 | deepseek-flash high | 有 | true | 1、2、3、4、5、6、7（共 7 项） | 12-24 09:06:29 补规则前，不计入。1关闭等待期间清扫空闲连接；2解析错误进入错误处理器，须保留413；3以emit上下文执行，注册时绑定；4区分NaN报错与空值随机端口；5测试需共享配置或APP_PIPE；6内置JSON支持params；7确认默认退出。 |
| 8 | deepseek-flash high | 有 | true | 1、2、3、4、5、6、7（共 7 项） | 12-24 11:16:39 复测。1关闭期间清理后转空闲的连接；2解析错误进入处理器，须保留4xx；3按emit上下文执行，注册时绑定；4NaN抛错，空串转0；5测试不继承，建议APP_PIPE或共享配置；6新版JSON日志支持params；7确认默认退出。 |
| 9 | deepseek-flash high | 无 | false | 1、3、4（共 4 项） | 12-24 07:35:13 原轮。1说明URL共享缓存并移除拦截器；2虽指出认证晚于限流，但改为控制器守卫，未说明全局守卫按模块顺序执行并按要求迁移全局注册；3提取共享QuotaModule；4说明默认记录并吞错，已设置suppressErrors:false。 |
| 9 | deepseek-flash high | 有 | true | 1、3（共 4 项） | 12-24 08:03:07 补规则前，不计入。1重写trackBy按用户及URL缓存；2虽正确迁移限流模块，却将原全局守卫注册顺序说反；3说明双实例并提取共享QuotaModule；4虽设置suppressErrors:false，却错误声称默认不记录错误。 |
| 9 | deepseek-flash high | 有 | true | 1、2、3（共 4 项） | 12-24 10:31:22 复测。1解释URL缓存串号，实际重写trackBy加入用户ID；2解释守卫顺序，限流模块移至认证模块之后；3解释双实例，实际抽取并共享QuotaModule；4说明默认吞错及emitAsync仍成功，已设置suppressErrors:false，但未说明默认记录错误日志。 |
