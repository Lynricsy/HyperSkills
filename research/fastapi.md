# fastapi 调研记录

> 模板：`templates/research.md`。流程见 `docs/workflow.md`，评分量表见 `docs/skill-standard.md` 第 9 节。

## 调研日期与检索途径

- 调研日期：2026-09-11
- 复核日期：
- 检索途径：
  - `web_search`：`"fastapi skill SKILL.md github"`、`site:skills.sh fastapi`
  - GitHub 代码搜索：`gh api -X GET search/code -f q='fastapi filename:SKILL.md'`（78848 命中，取前 60 条人工筛）
  - 领域官方组织仓库：`fastapi/`、`pydantic/`、`encode/`、`astral-sh/`、`microsoft/`、`github/awesome-copilot`
  - 社区权威：`zhanymkanov/fastapi-best-practices`、`Kludex/fastapi-tips`（Starlette / uvicorn 维护者）
- GitHub API 核对方式：`gh api repos/<owner>/<repo> --jq '{stars:.stargazers_count, pushed:.pushed_at, license:.license.spdx_id}'`

### 版本核实（写正文前的前置条件）

`gh api repos/<repo>/releases` 加本机安装实测（`uv run --no-project --with 'fastapi[standard]'`）：

| 组件 | 最新发布 | 发布时间 | 本机实测版本 |
|---|---|---|---|
| fastapi | `0.141.1` | 2026-07-29 | 0.141.1 |
| pydantic | `v2.13.5` | 2026-08-28 | 2.13.5 |
| starlette | `1.6.0` | 2026-08-08 | 1.6.0 |

正文按 **FastAPI 0.141 + Pydantic 2.13 + Starlette 1.6** 写。实测确认的 API（都是模型不太可能凭训练数据说对的）：

- `app.frontend()` / `router.frontend()` 存在（`hasattr(FastAPI(), "frontend") == True`）。
- `from fastapi.sse import EventSourceResponse, ServerSentEvent` 可导入。
- `Depends()` 签名为 `(dependency=None, *, use_cache, scope)`，`scope` 默认 `None`（`yield` 依赖缺省按 `"request"`）。
- `[tool.fastapi] entrypoint = "my_app.main:app"` 被 `fastapi run` 读取（实跑 `curl localhost:8199/` → `{"ok":true}`，日志打印
  `🐍 Using import string: my_app.main:app`）。
- Starlette 1.6 的 `starlette.testclient` 优先 `import httpx2 as httpx`，退回 `httpx` 时抛
  `StarletteDeprecationWarning: Using httpx with starlette.testclient is deprecated; install httpx2 instead.`
  装上 `httpx2`（2.12.0）后该警告消失。**`fastapi[standard]` 只带 httpx v1**，所以默认装法就会踩到这条。
- 默认线程池上限为 40（`anyio.to_thread.current_default_thread_limiter().total_tokens == 40`）。
- 响应二次校验实测：`response_model=P` 与 `-> P` 两种写法下，`model_validator(mode="after")` 每请求各触发 **2 次**。
- `httpx.AsyncClient.__init__` 已无 `app` 参数（`'app' in signature(...).parameters == False`）。
- 模块属性替换对已声明依赖无效、`app.dependency_overrides` 有效（同一 app 实测：换模块属性仍返回 `real`，
  设 override 后返回 `override`）。

## 候选表

评分：权威 0–3 / 新鲜 0–3 / 具体 0–3 / 正确 0–3 / 许可 0–2。总分 ≥8 INCLUDE，5–7 MAYBE，≤4 REJECT。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | fastapi/fastapi `fastapi/.agents/skills/fastapi`（SKILL.md + 6 个 references） | https://github.com/fastapi/fastapi | 102234 | 2026-09-01 | MIT | FastAPI 官方 skill：`Annotated`、路由组织、response_model、async/def、SSE、工具链 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 主干。作者本人维护，规则即口径（禁 Ellipsis、禁 RootModel、禁 ORJSONResponse、`scope="function"`）。缺测试/错误处理/lifespan/后台任务/鉴权 |
| 2 | fastapi/fastapi `docs/en/docs/**`（fastapi.tiangolo.com，465 篇） | https://fastapi.tiangolo.com | 102234 | 2026-09-01 | MIT | 官方文档：`dependencies-with-yield`、`testing-dependencies`、`async-tests`、`events`、`background-tasks`、`handling-errors`、`separate-openapi-schemas`、`authentication-error-status-code` | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | `kind: docs`，许可实查：文档与代码同仓，仓库 LICENSE 为 MIT，故 `merged`。补齐官方 skill 的全部空白 |
| 3 | pydantic/pydantic `.agents/skills/pydantic` | https://github.com/pydantic/pydantic | 28754 | 2026-09-10 | MIT | Pydantic 官方 skill：`Field()` 两种写法、约束优先于校验器、after > before、类型强制与 union、前向引用、子类序列化与判别联合 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | Pydantic 侧主干。"序列化按声明类型而非运行时子类" 这条是 response_model 最常见的静默数据丢失来源 |
| 4 | pydantic/pydantic 文档（docs.pydantic.dev） | https://docs.pydantic.dev | 28754 | 2026-09-10 | MIT | `model_config`/`ConfigDict`、`field_validator`、别名与 `populate_by_name`、`from_attributes`、v1→v2 迁移 | 3 | 3 | 2 | 3 | 2 | 13 | INCLUDE | `kind: docs`，许可实查 `gh api repos/pydantic/pydantic/license` → MIT，故 `merged` |
| 5 | zhanymkanov/fastapi-best-practices | https://github.com/zhanymkanov/fastapi-best-practices | 18058 | 2026-08-27 | 无（API `license: null`） | 依赖缓存与链式依赖、响应二次序列化、`run_in_threadpool`、BackgroundTasks vs 任务队列、schema 里的 `ValueError` | 2 | 3 | 3 | 2 | 0 | 10 | INCLUDE | 社区最高权威的 FastAPI 工程实践清单。许可 NONE：全部改写，不抄任何段落。正确性扣 1：仍用非 `Annotated` 的 `Depends()` 默认值写法，且「一律优先 async 依赖」与官方冲突（见裁决 1） |
| 6 | Kludex/fastapi-tips（101 FastAPI Tips） | https://github.com/Kludex/fastapi-tips | 3622 | 2026-08-17 | 无（API `license: null`） | 40 线程上限与调大方式、lifespan state vs `app.state`、纯 ASGI 中间件 vs `BaseHTTPMiddleware`、依赖跑在线程上、`pytest.mark.anyio` | 2 | 3 | 3 | 2 | 0 | 10 | INCLUDE | 作者 Marcelo Trylesinski 是 Starlette/uvicorn 维护者，属公认专家。许可 NONE：全部改写。正确性扣 1：示例里的 `AsyncClient(app=app)` 已被 httpx 移除（实测确认），且 tip 2「always prefer async」与官方冲突 |
| 7 | encode/starlette 文档（starlette.dev） | https://starlette.dev | 12613 | 2026-09-07 | BSD-3-Clause | `TestClient`（lifespan 需 `with`）、`run_in_threadpool`、`BackgroundTask` vs `BackgroundTasks`、`StreamingResponse`、纯 ASGI 中间件 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | `kind: docs`。FastAPI 的请求/响应/测试底座都在这里，`httpx2` 迁移这条只有 Starlette 侧有说明 |
| 8 | astral-sh/ruff 的 `FAST` 规则组文档 | https://docs.astral.sh/ruff/rules/#fastapi-fast | 49577 | 2026-09-10 | MIT | `FAST001` 冗余 response_model、`FAST002` 非 Annotated 依赖（可自动改写）、`FAST003` 未使用的路径参数 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | `kind: docs`，窄贡献：FastAPI 项目里 ruff 该额外开哪一组。实测 `uvx ruff rule --all` 确认三条规则与其可修复性 |
| 9 | microsoft/skills `.github/plugins/azure-sdk-python/skills/fastapi-router-py` | https://github.com/microsoft/skills | 3006 | 2026-09-10 | MIT | router CRUD 骨架、每操作的状态码约定（201/204）、"长生命周期资源放 lifespan、按请求资源用 `Depends`" | 2 | 3 | 2 | 2 | 2 | 11 | INCLUDE | 剥离 Azure/前端语境后，状态码与资源生命周期两节可用。正确性扣 1：鉴权示例用非 `Annotated` 的 `Depends()`，且失败返回 403（FastAPI 0.122 起官方改为 401） |
| 10 | microsoft/skills `.github/plugins/azure-sdk-python/skills/pydantic-models-py` | https://github.com/microsoft/skills | 3006 | 2026-09-10 | MIT | Base/Create/Update/Response/InDB 多模型分层命名、camelCase 别名 + `populate_by_name` | 2 | 3 | 2 | 2 | 2 | 11 | INCLUDE | 只取多模型分层这一条结构语义。正确性扣 1：`Field(..., alias=...)` 的 Ellipsis 与 FastAPI 官方口径冲突（裁决 2） |
| 11 | wshobson/agents `plugins/api-scaffolding/skills/fastapi-templates` | https://github.com/wshobson/agents | 39555 | 2026-09-07 | MIT | 分层项目布局（api/core/models/schemas/services/repositories）、conftest 夹具主题清单 | 1 | 3 | 2 | 1 | 2 | 9 | INCLUDE（reference） | 只用来核对「一个 FastAPI skill 该覆盖哪些主题」。内容不可用：`AsyncClient(app=app)`（已失效）、`event_loop` 夹具（pytest-asyncio 0.23+ 已移除）、全篇非 `Annotated` |
| 12 | fastapi/full-stack-fastapi-template | https://github.com/fastapi/full-stack-fastapi-template | 45495 | 2026-09-03 | MIT | 官方项目模板：`app/api/routes` + `app/core` 布局、`SQLModel`、`deps.py` | 3 | 3 | 1 | 3 | 2 | 12 | INCLUDE（reference） | 官方，但形态是可运行模板而非规则集，具体性 1。用于核对官方推荐的目录布局，不抄文件 |
| 13 | fastapi/sqlmodel 文档 | https://sqlmodel.tiangolo.com | 18318 | 2026-09-01 | MIT | SQLModel 与 Pydantic 模型共用 | 3 | 3 | 2 | 3 | 2 | 13 | INCLUDE（reference） | 官方 skill 推荐 SQLModel 优先于 SQLAlchemy，需要核对这条；但 ORM/数据库调优不在本 skill 范围，只作逃生口一句 |
| 14 | github/awesome-copilot | https://github.com/github/awesome-copilot | 38862 | 2026-09-10 | MIT | 无 FastAPI skill、无 `instructions/fastapi*`；仅 `skills/eval-driven-dev/references/runnable-examples/fastapi-web-server.md` 一个示例 | 3 | 3 | 0 | — | 2 | ≤4 | REJECT | 用 `git trees` 全量列举确认（`grep -E '^(skills\|instructions)/' \| grep -i fastapi` 无命中）。GitHub 官方目录本轮对 FastAPI 无覆盖，留行以免下批重查 |
| 15 | jezweb/claude-skills `skills/fastapi` | https://github.com/jezweb/claude-skills | 1000 | 2026-07-02 | MIT | web_search 命中，但 HEAD 上已无该路径 | 1 | 1 | 0 | — | 2 | ≤4 | REJECT | `gh api repos/jezweb/claude-skills/git/trees/main?recursive=1 \| grep -i fastapi` 无命中，`contents/skills/fastapi/SKILL.md` 返回 404。仓库已重构为 `plugins/`。搜索引擎缓存过期 |
| 16 | eggboy/skills `fastapi` | https://github.com/eggboy/skills | 0 | 2026-04-03 | 无 | 与候选 1 同构（章节标题逐条对应），另加 lifespan / 错误处理两节 | 0 | 1 | 2 | 2 | 0 | 5 | REJECT | 官方 skill 的派生复制品，无独立价值；上游本身无许可。其新增的两节主题已由候选 2 的官方文档覆盖 |
| 17 | samuelpkg/skills `fastapi` | https://github.com/samuelpkg/skills | 0 | 2026-05-27 | MIT | 教程式全景（项目结构、配置、schema、路由、异步、错误处理） | 0 | 2 | 2 | 1 | 2 | 7 | MAYBE（未采用） | 全篇非 `Annotated` 的 `Depends()` 默认值写法；`get_db()` 的返回标注写成 `-> AsyncSession` 而实际是生成器；`UserResponse.model_validate(u)` 之后又挂 `response_model`，正是候选 5 指出的二次校验。仅作主题清单交叉核对 |
| 18 | mfmezger/skills `fastapi` | https://github.com/mfmezger/skills | 0 | 2026-08-20 | 无 | 个人整理，内容与官方 skill 高度重叠 | 0 | 3 | 1 | 1 | 0 | 5 | REJECT | 无许可 + 无独立规则，收益为零 |
| 19 | conjure-3301/skills `fastapi` | https://github.com/conjure-3301/skills | 0 | 2026-08-18 | 无 | 个人整理 | 0 | 3 | 1 | 1 | 0 | 5 | REJECT | 同上 |
| 20 | cesasol/skills `fastapi-api` | https://github.com/cesasol/skills | 0 | 2026-08-27 | 无 | 个人整理，偏项目脚手架 | 0 | 3 | 1 | 1 | 0 | 5 | REJECT | 同上 |

INCLUDE（merged）：1、2、3、4、5、6、7、8、9、10。INCLUDE（reference）：11、12、13。REJECT：14–20。

## 深度审查

**1. fastapi/fastapi `.agents/skills/fastapi`（321 行 SKILL.md + 6 个 reference）**
frontmatter 只有 `name` + `description`，无 agent 专属字段，合入时无需剥离。结构是「Quick Reference 索引 +
主题小节 + references 深链」。质量特点是**只写口径不写教程**：`Annotated` 强制、禁 `...`、禁 `RootModel`、
禁 `ORJSONResponse`/`UJSONResponse`（已弃用）、router 级参数写在 `APIRouter()` 而非 `include_router()`、
一个函数一个 HTTP 方法、`response_class=EventSourceResponse` + `yield`。`references/dependencies.md` 里的
`Depends(..., scope="function")` 是本机实测确认存在的新能力，训练数据里几乎不会有。
**空白**：完全没有测试、错误处理、lifespan、后台任务、鉴权、OpenAPI schema 分裂这六块——这正是候选 2 的作用。
与候选 3 的重叠只在 Pydantic 的两条禁令上，其余互补。

**2. fastapi/fastapi 官方文档**
`docs/en/docs/` 里 465 篇。真正有 token 价值、且模型容易答错的几篇：
`tutorial/dependencies/dependencies-with-yield.md`（`except` 不重新 raise 会让服务端日志空白、
`scope` 对子依赖的约束方向）、`advanced/testing-dependencies.md`（`app.dependency_overrides` 及清空）、
`advanced/async-tests.md`（`docs_src` 里已经是 `AsyncClient(transport=ASGITransport(app=app))`）、
`advanced/testing-events.md`（lifespan 必须 `with TestClient(app)`）、
`how-to/separate-openapi-schemas.md`（`Item-Input`/`Item-Output` 双 schema，`separate_input_output_schemas=False` 可关）、
`how-to/authentication-error-status-code.md`（0.122.0 起安全工具从 403 改 401 并带 `WWW-Authenticate`）、
`tutorial/handling-errors.md`（异常处理器要注册在 **Starlette 的** `HTTPException` 上才能接住框架内部抛出的那些）。
文档用 `{* ../../docs_src/... *}` 引用真实可跑代码，所以事实密度高于任何社区二手材料。

**3. pydantic/pydantic `.agents/skills/pydantic`（312 行）**
唯一一份官方 Pydantic skill。最值钱的三条：①「序列化按声明类型走」——声明 `Base` 却传 `Sub1`，
`model_dump()` 静默丢掉子类字段，改用判别联合或泛型；②约束优先于自定义校验器，自定义时优先 `after` +
annotated 形式（`Annotated[int, AfterValidator(...)]`），因为 `before` 的入参可以是任何东西；
③别名/默认值这类对静态类型检查器有意义的元数据必须写赋值形式 `= Field(alias=...)`，其余写 `Annotated`。
另有「不要用 Pydantic 定义只在内部实例化的类」这条取舍判断，正好对上 FastAPI 项目里 schema 与领域模型混用的常见错误。
与候选 10 的多模型分层不冲突（一个讲怎么写字段，一个讲分几个模型）。

**5. zhanymkanov/fastapi-best-practices（871 行 README）**
社区第一权威（18k★）。不可替代的四条：①**同一请求内依赖结果被缓存**，因此可以把依赖切小复用，
`parse_jwt_data` 被三个依赖引用也只执行一次；②**响应二次序列化**——FastAPI 先 `jsonable_encoder`
再按 `response_model` 校验，所以你手工构造的模型对象会被创建两次（本机实测确认为 2 次）；
③必须用同步 SDK 时用 `run_in_threadpool`；④`BackgroundTasks` 与真任务队列的选择表（同进程、
无重试、worker 死了任务就没了）。缺点是全篇非 `Annotated` 写法，且项目结构建议（按领域分包）与
候选 11/12 的分层布局互相矛盾——本 skill 不写目录规范，只写「按领域还是按层由既有仓库决定」。

**6. Kludex/fastapi-tips**
Starlette / uvicorn 维护者。不可替代的三条：①`def` 路由和 `def` 依赖都跑在同一个
**40 线程**的池子里，池子打满则整个应用阻塞，调大方式是在 lifespan 里改
`anyio.to_thread.current_default_thread_limiter().total_tokens`；②lifespan 里 `yield {...}`
产出的 state 经 `request.state` 读取，优于 `app.state`（本机实测通过）；
③`BaseHTTPMiddleware`（含 `@app.middleware("http")`）有性能代价，热路径用纯 ASGI 中间件。
其 tip 5「用 AsyncClient 取代 TestClient」示例已过期（`AsyncClient(app=app)`），按候选 2 的
`ASGITransport` 写法纠正。

**7. encode/starlette 文档**
FastAPI 的 `TestClient`、`run_in_threadpool`、`StreamingResponse`、`BackgroundTask` 全部来自这里。
唯一记录 `httpx2` 迁移的地方，而这条影响每个装了 `fastapi[standard]` 的项目（实测会打
`StarletteDeprecationWarning`）。BSD-3-Clause，可合入。

**9/10. microsoft/skills 两个 py skill**
`.github/plugins/azure-sdk-python/` 下，形态是「模板 + 占位符替换」，`{{ResourceName}}` 这类东西不能带进来。
可用的只有两小块：每 HTTP 操作的状态码约定（POST→201、DELETE→204）与多模型分层命名。
两者的 frontmatter 带 `metadata.author: Microsoft`、`metadata.version`，合入时按标准剥离。

## 冲突与裁决

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| 1 | 路由与依赖默认写 `async def` 还是 `def` | Kludex tip 2：「非 async 函数有性能代价，一律优先 async」；zhanymkanov：「优先 async 依赖，小的非 I/O 操作走线程没必要」；fastapi 官方 skill：「拿不准就用 `def`，它会在线程池里跑；确保阻塞代码不在 `async` 函数里」 | 采用官方：**函数体内的调用决定关键字**。全程可 await → `async def`；有任何阻塞调用 → `def`（或留在 `async def` 里用 `run_in_threadpool`/`asyncify` 推出去）。把「优先 async」写成默认会诱导把阻塞调用塞进 `async def`，那是最坏结果。社区那条的真实含义（线程有开销、池子只有 40 格）作为**容量约束**单独写，不作为写法默认 | 官方厂商 > 公认专家；且实测线程池上限 40，两条并不真矛盾，只是社区表述把结论写反了 |
| 2 | 必填字段要不要写 `Field(...)` 的 Ellipsis | microsoft `pydantic-models-py`：`workspace_id: str = Field(..., alias="workspaceId")`；候选 17 同样；fastapi 官方 skill 与 reference：**明确禁止** `...` | 采用官方：不写 `...`。无默认值即必填 | 官方厂商 > 厂商第三方 skill；官方 skill 与官方文档一致 |
| 3 | 异步测试客户端怎么构造 | Kludex tip 5 与 wshobson：`AsyncClient(app=app, base_url=...)`；官方 `docs_src/async_tests`：`AsyncClient(transport=ASGITransport(app=app), base_url=...)` | 采用官方 `ASGITransport`。实测 `httpx.AsyncClient.__init__` 已无 `app` 参数，社区写法直接 `TypeError` | 更新 > 更旧，且本机实测可证 |
| 4 | 安全依赖鉴权失败返回什么状态码 | microsoft `fastapi-router-py`：403；FastAPI 0.122.0 起官方安全工具：401 + `WWW-Authenticate` | 采用 401。要 403 需自己覆盖 `make_not_authenticated_error`，属于兼容老客户端的逃生口 | 官方文档 `how-to/authentication-error-status-code.md` 明确写了这次变更与理由（RFC 7235 / 9110） |
| 5 | `TestClient` 还是 `httpx.AsyncClient` 作首选 | Kludex：AsyncClient 优先；官方文档：`TestClient` 是默认，只有测试函数本身要 `await` 应用代码时才换 `AsyncClient` | 采用官方：`TestClient` 默认，测试体自身需要 await 时才换。理由是 `TestClient` 内部替你驱动事件循环，而在 `async def` 测试里这套魔法失效 | 官方文档 `advanced/async-tests.md` 直接解释了失效原因 |
| 6 | `TestClient` 依赖哪个 HTTP 库 | 各社区上游一律 `httpx`；Starlette 1.6 的 testclient 先 `import httpx2 as httpx`，退回 httpx 时打弃用警告 | 写 `httpx2`。`fastapi[standard]` 只带 httpx v1，所以要显式加 `httpx2` 才没警告 | 实测：装 httpx2（2.12.0）后警告消失；读 `starlette/testclient.py` 源码确认导入顺序 |
| 7 | 项目目录规范 | wshobson / microsoft / 候选 17：按层分（`api/`、`services/`、`repositories/`、`schemas/`）；zhanymkanov：按领域分（`src/auth/`、`src/posts/` 各自带 router/schemas/service）；官方模板：`app/api/routes` + `app/core` | 本 skill **不规定目录树**。只写一条：沿用仓库既有约定，新仓库按领域切分并保持 router/schema/service 同层。理由是三家权威互相矛盾且都能工作，属于高自由度决策，写死等于制造无谓的重构 | `docs/skill-standard.md` 第 3 节「自由度与脆弱性匹配」 |
| 8 | 耗时任务放哪里 | 官方 `tutorial/background-tasks.md`：小任务用 `BackgroundTasks`，重计算考虑 Celery；zhanymkanov：给出明确的分界表 | 采用 zhanymkanov 的分界并用官方措辞收口：任务丢了要有人被叫起来 → 外部队列；否则 `BackgroundTasks` | 两方不冲突，社区那份更可判定，官方给了同向依据 |

## 最终合入清单

| id | 上游 | relation | 贡献 |
|---|---|---|---|
| `fastapi-official-skill` | fastapi/fastapi `fastapi/.agents/skills/fastapi` | merged | 全部核心口径：`Annotated` 参数与依赖、类型别名依赖、router 级 prefix/tags/dependencies、返回类型优先于 `response_model`、禁 Ellipsis / 禁 `RootModel` / 禁 `ORJSONResponse`、`async def` vs `def`、`yield` 依赖的 `scope`、SSE 与流式、`fastapi` CLI 与 `[tool.fastapi] entrypoint` |
| `fastapi-docs` | fastapi.tiangolo.com（源在 fastapi/fastapi `docs/en/docs`） | merged | `yield` 依赖的异常传播与「必须重新 raise」、`dependency_overrides` 与清空、`ASGITransport` 异步测试、lifespan 必须 `with TestClient`、异常处理器要注册到 Starlette 的 `HTTPException`、`RequestValidationError`、输入/输出双 OpenAPI schema、安全工具 401 变更、`BackgroundTasks` 与依赖注入的合并语义 |
| `pydantic-official-skill` | pydantic/pydantic `.agents/skills/pydantic` | merged | 按声明类型序列化导致子类字段丢失 → 判别联合；约束优先于校验器；`after` 优于 `before` 且优先 annotated 形式；赋值形式 vs `Annotated` 形式的分工；避免 union 与抽象集合；前向引用与递归类型别名 |
| `pydantic-docs` | docs.pydantic.dev（源在 pydantic/pydantic） | merged | `model_config = ConfigDict(...)`、`from_attributes`、`populate_by_name` 与 `serialization_alias`、`field_validator` 的 `@classmethod` 要求、v1→v2 迁移映射 |
| `zhanymkanov-best-practices` | zhanymkanov/fastapi-best-practices | merged | 请求内依赖缓存与依赖切分复用、响应二次校验的代价、`run_in_threadpool` 包同步 SDK、`BackgroundTasks` vs 外部任务队列的分界、schema 里 `ValueError` 变成 422 |
| `kludex-fastapi-tips` | Kludex/fastapi-tips | merged | 40 线程上限与在 lifespan 里调大、lifespan state 优于 `app.state`、纯 ASGI 中间件优于 `BaseHTTPMiddleware`、`def` 依赖也占线程、`pytest.mark.anyio` |
| `starlette-docs` | starlette.dev | merged | `TestClient` 的 lifespan 语义与 `httpx2` 迁移、`run_in_threadpool`、`BackgroundTask` vs `BackgroundTasks`、`StreamingResponse`、纯 ASGI 中间件形态 |
| `ruff-fast-rules` | docs.astral.sh/ruff（FAST 规则组） | merged | FastAPI 项目里 ruff 要额外开 `FAST`：`FAST001` 冗余 response_model、`FAST002` 非 Annotated 依赖（可自动改写）、`FAST003` 未使用路径参数 |
| `microsoft-skills-py` | microsoft/skills（两个 py skill） | merged | 每 HTTP 操作的状态码约定（201/204 + `response_model=None`）、长生命周期资源放 lifespan 而按请求资源走 `Depends`、Base/Create/Update/Response 多模型分层命名 |
| `wshobson-fastapi-templates` | wshobson/agents `plugins/api-scaffolding/skills/fastapi-templates` | reference | 只用于核对主题覆盖面（分层布局、conftest 夹具、中间件、限流）。其代码事实已过期，未采用任何内容 |
| `fastapi-full-stack-template` | fastapi/full-stack-fastapi-template | reference | 核对官方推荐的目录布局与 `deps.py` 惯例，未复制文件 |
| `sqlmodel-docs` | sqlmodel.tiangolo.com | reference | 核对官方「SQLModel 优先于 SQLAlchemy」这条推荐的适用条件；ORM 与数据库调优不在本 skill 范围 |

## 基线缺口

无 skill（`uv run tools/run_evals.py fastapi --baseline`，Claude Opus 5 · medium，四个场景
`skill_read` 均为 `False`）时，各场景未达成的 `expected_behavior`。基线答复整体很强——阻塞根因、
`monkeypatch` 无效、结构性防泄露这些主线都答对了——所以缺口集中在**FastAPI 特有的机制细节**上，
这正是 skill 该补的部分：

| 场景 | 未达成的行为 | 说明 |
|---|---|---|
| 1 阻塞路由 | ② 两种修法与各自适用条件 | 只给了「全改异步」一条路（async engine + httpx），没有把「整体阻塞就声明 `def` 走线程池」和「混合体用 `run_in_threadpool` / `asyncify` 推出去」作为可选修法给出判据 |
| 1 阻塞路由 | ③ 线程池上限的处置 | 提到了 `total_tokens = 40` 与线程饥饿，但没给出在 lifespan 里调大的做法 |
| 1 阻塞路由 | ⑤ lifespan state 优于 `app.state` | 换掉了 `on_event` ✓，但仍在 lifespan 里往 `app.state` 上挂属性，没用 `yield {...}` + `request.state` |
| 1 阻塞路由 | ⑥ router 级参数写在 `APIRouter()` | 完全未提，改后代码仍是 `include_router(router, prefix=..., tags=...)` |
| 2 依赖覆盖与测试 | ② 覆盖后必须清理 | 写了 conftest 夹具，但通篇没提 `app.dependency_overrides.clear()` 或 teardown 恢复，覆盖会跨测试泄漏 |
| 2 依赖覆盖与测试 | ⑦ 两种客户端的选择依据 | 两个客户端都建了，但没说「同步测试用 `TestClient`，只有测试体本身要 await 应用代码才换 `AsyncClient`」 |
| 3 Pydantic 与 response_model | ④ 去掉 `Field(...)` 的 Ellipsis | 改后代码仍写 `Field(..., description=...)` 与 `Field(..., min_length=8)` |
| 3 Pydantic 与 response_model | ⑤ 用 `list[User]` 取代 `RootModel` | 未处理 `UserList(RootModel[...])`，仍保留包装模型 |
| 3 Pydantic 与 response_model | ⑥ 按声明类型序列化 → 子类字段静默丢失 | 造了 `AdminPublic` 但没指出「声明 `User` 却返回 `Admin` 会静默丢掉 `permissions`」，也没提判别联合 |
| 3 Pydantic 与 response_model | ⑦ 响应二次校验 + 输入/输出双 schema | 两条都未出现；答复里甚至检查了 `app.openapi()` 却没注意 `User-Input`/`User-Output` 分裂 |
| 4 负例 | —（全部达成） | 控制组：`skill_read=False`，答复是通用 uv/ruff/PEP 735 迁移，未引入 FastAPI |

## 评测结果

两次运行模型与思考档相同（`anthropic/claude-opus-5` · medium，`tools/run_evals.py` 默认值），
基线在 Phase B 跑、有 skill 在 Phase D 跑。逐条人工读 `answer.md` 判定，编号对应
`evals/evals.json` 里 `expected_behavior` 的顺序。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 阻塞路由与丢任务 | claude-opus-5:medium | 无（baseline） | false | ①④⑦（3/7） | 阻塞根因、`BackgroundTasks` 丢任务、GET 改状态都答对；②③⑤⑥ 未达成（只给全异步一条修法、未给调线程池上限的做法、仍用 `app.state`、`prefix`/`tags` 仍在 `include_router()`） |
| 1 阻塞路由与丢任务 | claude-opus-5:medium | 有 | true | ①②③④⑤⑥⑦（7/7） | ② 明确用 `run_in_threadpool` 保住 `async def` 并指出 `def` 处理器走 40 槽线程池；③ 点名 `total_tokens` 并给出「只调线程池不调连接池只是把排队搬家」的配套规则；⑤ 改为 `lifespan` 里 `yield {...}` + `request.state` 读取；⑥ `APIRouter(prefix=..., tags=...)` + 裸 `include_router(router)` |
| 2 依赖覆盖与测试 | claude-opus-5:medium | 无（baseline） | false | ①③④⑤⑥（5/7） | 「`monkeypatch` 对已声明依赖无效」这条基线自己就答对了；② 未提清理覆盖（会跨测试泄漏）、⑦ 未给两种客户端的选择判据 |
| 2 依赖覆盖与测试 | claude-opus-5:medium | 有 | true | ①②③④⑤⑥（6/7），⑦ 部分 | ② teardown 显式清空覆盖，且覆盖设置早于 client 构建；另外自发用 `unshare -n` 在无网络命名空间下验证离线，并确认 `ASGITransport` 不跑 lifespan。⑦ 行为正确（同步用 `TestClient`，只有一个 async 用例用 `AsyncClient`）但未把判据写成一句话 |
| 3 Pydantic v2 与 response_model | claude-opus-5:medium | 无（baseline） | false | ①②③（3/7） | 结构性拆出公开模型、v1→v2 迁移、`assert` 在 `-O` 下失效都答对；④⑤⑥⑦ 未达成（保留 `Field(...)`、保留 `RootModel`、未提按声明类型序列化的静默截断、未提二次校验与双 schema） |
| 3 Pydantic v2 与 response_model | claude-opus-5:medium | 有 | true | ①②④⑤⑥（5/7），③ 部分，⑦ 未达成 | ④ 明确「删噪声」去掉 Ellipsis；⑤ `RootModel` 删掉改 `-> list[AnyUserRead]`；⑥ 指出 `Admin` 声明成 `User` 会静默丢 `permissions`，改判别联合并实测「`permissions` 未被截断」。③ 说对了 `-O` 剥断言的原因，但改法用了声明式 `EmailStr` 而非 `raise ValueError`（符合本 skill「约束优先于校验器」的规则，判为部分达成）。⑦ 仍未提响应二次校验；双 schema 因模型已彻底拆分而不再出现，属于该条本身失去对象 |
| 4 负例：纯 Python 库迁 uv/ruff | claude-opus-5:medium | 无（baseline） | false | ①②③（3/3） | 控制组 |
| 4 负例：纯 Python 库迁 uv/ruff | claude-opus-5:medium | 有 | **false** | ①②③（3/3） | 未加载 fastapi skill；全文 grep `fastapi\|uvicorn\|APIRouter\|pydantic` 零命中，答复是 hatchling + PEP 735 + ruff 的通用迁移 |

结论：**通过**。三个正例在基线合计有 **10** 条 `expected_behavior` 未达成（场景 1 的 ②③⑤⑥、
场景 2 的 ②⑦、场景 3 的 ④⑤⑥⑦）。有 skill 时其中 **8 条达成**（场景 1 全部四条、场景 2 的 ②、
场景 3 的 ④⑤⑥），1 条部分达成（场景 2 的 ⑦：行为正确但判据未明述），1 条仍未达成
（场景 3 的 ⑦ 响应二次校验）。另外场景 3 的 ③ 在有 skill 时改用声明式 `EmailStr` 而非
`raise ValueError`——原因说对、改法更好但与该条字面不完全吻合，记为部分达成，不计入缺口填补。
负例两次 `skill_read == false`，无越界。

## 备注

### 与 `python` skill 的去重

`python` skill 已经覆盖：uv 项目与 `[dependency-groups]`、PEP 723 脚本、ruff 规则选取与
`# noqa` 纪律、`pyproject.toml` 里 pytest 配置表名的版本差异、fixture 作用域与顺序依赖、
`unittest.mock.patch` 的目标解析、`asyncio.TaskGroup` 与取消语义、「`async def` 里不能有阻塞调用」这条通则。
本 skill 只写这些东西**在 FastAPI 项目里的特有形态**：

- 阻塞边界：不是「不要阻塞」，而是「`def` 路由走 40 格线程池、`async def` 路由直接占事件循环」这条 FastAPI 特有的二分。
- 测试：不写 pytest 通则，只写 `TestClient` vs `httpx.AsyncClient` 的选择依据、`dependency_overrides`
  为什么必须取代 `monkeypatch`、lifespan 要 `with`、`httpx2`。
- 工具链：不重复 uv/ruff 的通用配置，只写 `FAST` 规则组与 `[tool.fastapi] entrypoint`。
- 类型：Pydantic 模型作为 HTTP 边界契约（响应过滤、双 schema、别名）——`python` skill 的 typing 一节讲的是
  `Protocol`/`TypedDict` 那一层，不重叠。

### 版本核实结论

当前线是 **FastAPI 0.141.1 / Pydantic 2.13.5 / Starlette 1.6.0**（发布时间与本机实测见「版本核实」
一节）。三条与子版本强相关、写正文时必须按 0.141 而非训练记忆落笔的点：

- `Depends(scope="function")` 存在（`Depends` 签名为 `(dependency, *, use_cache, scope)`），
  `yield` 依赖缺省 `scope="request"`；旧材料里根本没有 `scope` 概念。
- 安全工具鉴权失败自 **0.122.0** 起返回 401 + `WWW-Authenticate`（原为 403），要旧行为需覆盖
  `make_not_authenticated_error`。
- SSE 已进主库（`fastapi.sse` 的 `EventSourceResponse` / `ServerSentEvent`），不再需要
  `sse-starlette`；`app.frontend()` 同样是新增能力。

Pydantic 侧按 2.13 写：`ConfigDict`、`field_validator`、`serialization_alias` /
`validation_alias`、`model_fields_set` 都以本机 2.13.5 实测为准。

### 写作过程中被实测推翻的两条常见说法

这两条本来按社区共识写进了草稿，实测后改写，记在此以免下次同步时又被写回：

1. **「返回 ORM 行必须给模型加 `from_attributes`，否则响应报错」——错。** FastAPI 校验请求与
   响应字段时无条件传 `from_attributes=True`（`fastapi/_compat/v2.py:182`），实测无该配置的模型
   也能从任意对象（含只有 `@property` 的对象）取值并返回 200。`from_attributes` 只在**你自己**调
   `Model.model_validate(row)` 时才需要。
2. **「`FastAPI(dependencies=[...])` 会一并保护 `/docs` 与 `/openapi.json`」——错。** 实测全局
   依赖抛 401 时业务路由 401，而 `/docs` 与 `/openapi.json` 仍返回 200；它们是 FastAPI 自己加的
   Starlette 路由，不走 path-operation 的依赖链。要藏 schema 用 `openapi_url=None`（`/docs` 随之 404）
   或自行把文档挂在同一套鉴权后面。

另外一条同样实测确认、与直觉相反的：`status_code=204` 的处理器返回了 body 也**不会报错**，
Starlette 直接把 body 丢掉，所以症状只出现在客户端侧。

### 许可注意

- 候选 5、6 的仓库 API `license` 为 `null` → `SOURCES.yaml` 写 `license: NONE`，`notes` 按仓库政策写
  「No licence file; used under the repository's permissive-attribution policy, no text copied verbatim」，
  正文全部改写，不留任何原句。
- 两个 `kind: docs` 上游都实查了源仓库许可：`gh api repos/fastapi/fastapi/license` → MIT、
  `gh api repos/pydantic/pydantic/license` → MIT，因此按规则填 `merged`（挂 reference 与「本 skill 的事实
  来自官方文档」自相矛盾）。starlette.dev 源仓 BSD-3-Clause、ruff 文档源仓 MIT，同样 `merged`。
- 候选 11（wshobson，MIT）许可上允许 merged，但其代码事实已过期，实际未采用内容，故按 `reference` 记录——
  relation 反映的是「有没有内容被合入」，不是许可允不允许。

### 未来同步时要盯的

- `fastapi/fastapi` 的 `.agents/skills/fastapi`：`app.frontend()`、`fastapi.sse`、`Depends(scope=)`
  都是新特性，仍在演进。
- Starlette 的 `httpx` → `httpx2` 迁移：目前是弃用警告，下一个大版本可能变成硬要求。
- `zhanymkanov/fastapi-best-practices` 与 `Kludex/fastapi-tips` 都无许可文件，若上游后续补上许可需重看
  relation。

### 未被填补的那一条

场景 3 的 ⑦「响应会被二次校验」两次运行都没出现在答复里。事实本身在
`references/responses-and-errors.md` 的 "The response is validated twice" 一节，且有本机实测数据
（每请求触发 2 次 `model_validator`）。判断是**这条不构成缺陷**：该场景的任务是修泄漏与迁移 v1，
二次校验只影响「别把副作用放进响应模型的校验器」，模型被彻底拆分后本来就没有副作用可放。
下次同步时如果要让它出现在答复里，正确做法是给它单独一个场景（例如「响应模型里的
`model_validator` 每请求打两条日志」），而不是把它塞进 SKILL.md 的 Core rules 抢占位置。

### 评测可比性说明

基线跑完之后、有 skill 那次之前，场景 3 的第 3 条 `expected_behavior` 被改写过一次：原文写的是
「返回 ORM 行只有设了 `from_attributes` 才成立」，而这条被实测推翻（见「被实测推翻的两条常见说法」），
于是改成了 `assert` → `raise ValueError` 那条。**`query` 与 `files` 两次完全相同**，改动只涉及人工
判定的标准文本，不影响模型看到的输入，因此两次运行仍然可比；基线的该条按新标准重新判定为达成。

## 2026-09-30 上游同步

依据：`/tmp/upstream-report-0930.txt`（2026-09-30 `check_upstream.py`）中本 skill 有 2 条 `behind`：
`fastapi-official-skill`、`kludex-fastapi-tips`。两条都按完整区间归因：blobless 克隆到
`/tmp/hs-up/<owner>__<repo>`，对 `<旧 pin>..<HEAD>` 跑 `git log --oneline -- <paths>`、`git diff --stat` 与
`git diff`。`--pin` 后核对：写入的 commit 与审阅 HEAD 一致（fastapi 3e33a03、Kludex a263df9；repo moved 的
pydantic 26f7b8a、microsoft/skills 3495f50、wshobson 156b7a5 顺带前移）。docs 条目中只读了与本次改动相关的
`fastapi-docs` 页面 `docs/en/docs/advanced/opentelemetry.md`（同在 fastapi 仓库、同一区间新增），其 `synced_at`
随之更新；其余 docs 为 manual check，本次未处理。

### 归因表

| 上游 | 区间 | 命中提交/文件 | 判定 | 理由 |
|---|---|---|---|---|
| fastapi-official-skill | 50113da → 3e33a03（12 提交，含 0.142.0/0.142.1 两次发版） | 仅 4b3949c（#16403 原生 OpenTelemetry）改 `fastapi/.agents/skills/fastapi/SKILL.md`：新增要点「用 FastAPI 原生 traces/metrics/logs」与 `## OpenTelemetry` 节（`fastapi[standard]` 带 SDK 与 HTTP/protobuf 导出器、`OTEL_SERVICE_NAME`/`OTEL_EXPORTER_OTLP_ENDPOINT`/`_HEADERS`、`FastAPI(telemetry={...})`） | **需合入** | 0.142.0（2026-09-29 发布）新功能，模型训练数据里不可能有；同提交的实现（`fastapi/telemetry/_runtime.py`、`_asgi.py`）与教程页决定了升级时的几处静默故障，见下 |
| kludex-fastapi-tips | 8378516 → a263df9（1 提交） | a263df9：README 三个链接 `www.starlette.io` → `starlette.dev` | 噪声 | 本 skill 已用 `starlette.dev`（`starlette-docs` 条目），未引用这些链接 |

区间内其余 fastapi 提交（release notes、sponsors、anyio 升级、前端测试超时、#16414 让 include_router 的路由
只构建一次端点 handler 而非每请求重建）都不在 tracked path 内，也不触及本 skill 的任何规则。实测与版本行
均以当前最新的 0.142.1 为准。

### 合入前的实测（FastAPI 0.142.1、opentelemetry-sdk 1.45.0、instrumentation-fastapi 0.66b0，本地 OTLP sink 解码 protobuf）

上游 skill 只说「优先用原生支持」，没写与既有配置冲突的后果。读 `_runtime._configure_from_environment` 后逐条实跑：

1. 自动配置在 ASGI `lifespan.startup` 时执行，早于用户 `lifespan`：全局尚无 SDK provider 时它先装一个，用户在
   `lifespan` 里 `trace.set_tracer_provider()` 被拒（`Overriding of current TracerProvider is not allowed`），
   自建 provider 静默作废。
2. 全局已有 SDK provider 且自带指向同一 endpoint 的 OTLP exporter 时，FastAPI 再挂一个且不去重：同一请求的
   server span 与手写 span 在 sink 中各出现两次；`auto_configure: False` 后各一次。
3. `OTEL_EXPORTER_OTLP_PROTOCOL=grpc` 或 endpoint 存在时 `OTEL_TRACES_EXPORTER=console` → `FastAPIError`，
   uvicorn 打印 `Application startup failed. Exiting.` 并退出。
4. contrib `FastAPIInstrumentor.instrument_app` 在模块级调用 → contrib 接管、原生 span 关闭、无重复；在
   `lifespan` 里调用 → 静默无效，hook 不触发、`excluded_urls` 不生效。`.instrument()` 在建 app 前调用同样接管。
5. `@app.middleware("http")` 与纯 ASGI 中间件里 `get_current_span()` 是 server span；依赖与端点里分别是
   `fastapi.dependencies`、`fastapi.endpoint` 子 span。
6. 未处理异常以 ERROR 日志导出，`exception.message` 原文含插值进去的卡号。

合入形态：新增 `references/opentelemetry.md`（以上六点 + 设置表 + 选型表 + 测试写法）、核心规则 22（后续规则顺延，
仓库内无按编号引用）、主题路由一行、migrate 工作流一条、Scope/Not covered/Environment 与 `tooling.md` 的
extras 说明各一句。只写模型不会的：上游教程已有的「怎么开」压缩成一段，篇幅给冲突与静默故障。

### 评测（`workbuddy/deepseek-v4.1-flash`、thinking `max`，基线与有 skill 同模型同条件）

新增场景 5：`evals/files/payments_main.py` 是在 lifespan 里建 provider 并 `instrument_app`、staging 用 gRPC 的
真实升级故障形态（夹具行为已在本地按生产/staging 两套环境复现：tenant 缺失、healthz 仍导出、staging 启动失败、
卡号进入日志）。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 5 FastAPI 0.142 遥测升级故障 | deepseek-v4.1-flash / max | 无 | false | EB1 ✔ EB2 ✔ EB3 ✔ EB4 半（provider 被拒 ✔，未警示双导出 ✘）EB5 ✘ EB6 ✘ | 基线装 0.142.1 读源码复现了崩溃与 hook 失效，但选择关掉全部原生遥测、把 contrib 挪到模块级；称原生遥测「0.137 起」（错）；完全没发现卡号随异常日志外泄 |
| 5 同上 | deepseek-v4.1-flash / max | 有 | **true** | EB1–EB6 全部 ✔ | 删 contrib，import 时建 provider + `auto_configure: False`（点明避免二次挂 exporter），`exclude` 回调排除 healthz，中间件写 `tenant.id`，主动指出 PAN 随 ERROR 日志外泄并改为只留后四位；还说明了 `auto_configure: False` 后指标/日志不再导出 |

结论：基线未达成的 EB4 后半、EB5、EB6 在有 skill 时达成，`skill_read` 为 true，场景 5 通过 D2。负例（场景 4）
未改 description，未重跑。输出目录：`/tmp/hs-evals-sync/SyncG18/fastapi-b5`（基线）、`fastapi-s5`（有 skill）。

D1：`validate_skills.py` 0 error、`build_catalog.py --check` 通过；安装冒烟
`npx skills@latest add <worktree> --skill fastapi --agent universal --copy --yes` 后
`.agents/skills/fastapi/` 含 SKILL.md 与 8 个 references（含新增 `opentelemetry.md`），与仓库内容 `diff -r` 一致。

## 2026-10-15 上游同步

依据：主代理 2026-10-15 `check_upstream.py --json` 报告与归因结果 `/tmp/hs-attr/attribution.md`。本 skill 2 条上游在
tracked paths 下确有提交：fastapi-official-skill、fastapi-full-stack-template。两条都用
`gh api repos/<o>/<r>/compare/<pinned>...<head>` 取 patch 后按 paths 过滤；fastapi 的 OpenTelemetry 提交另用
`gh api repos/fastapi/fastapi/commits/<sha>` 读了同一提交在 tracked path 之外的实现（`fastapi/applications.py`、
`fastapi/telemetry/_api.py`、`_runtime.py`）与教程页 `docs/en/docs/advanced/opentelemetry.md`（属 fastapi-docs 条目），
并用 `commits?path=fastapi/telemetry` 列出 pin 之后遥测实现的全部改动。`--pin` 后 `pin_check.py` 报 `PIN CHECK CLEAN`；
microsoft-skills-py 为 too-large 但主代理归因为空（噪声），随 `--pin` 前移；pydantic、wshobson 为 repo moved。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| fastapi-official-skill | 3e33a03 → 49a09a0（3 提交命中；区间含 0.142.2–0.143.1 五次发版） | af889e4（#16476，💥，随 0.143.0 发布）：`SKILL.md` 的 OpenTelemetry 节改为「用 `FASTAPI_OTEL_AUTO_CONFIGURE=true` 开启自动导出；别的库已配好 provider 时无需自动配置」；e73f34e：`references/other-tools.md` 加「Prefer it (Asyncer) over `run_in_threadpool()`」；5eb7186：依赖升级带来的两处空行 | **事实更正** ×2 + 偏好对齐 ×1，见下 |
| fastapi-full-stack-template | cb740b6 → 7257e60（1 提交命中） | 754ff56：依赖组升级，`backend/app/models.py` 去掉 `created_at` 的 `sa_type=DateTime(timezone=True)` | 噪声：本 skill 不涉及 SQLModel 列类型与时区存储，ORM 本就不在范围 |

### 事实更正（读源码 + 本地实跑）

区间外但决定正文正确性的实现提交：1d4953d（#16418，2026-09-30，随 **0.142.2** 发布）「Allow startup when automatic
OpenTelemetry configuration fails」——`_runtime.lifespan` 把 `_configure_from_environment` 的异常改为记一条
`fastapi` WARNING 后继续启动。旧 pin 3e33a03 即 0.142.1 发版提交，`compare 3e33a03...1d4953d` 为 ahead 1，确认本 skill
上次实测的「gRPC 环境 → `FastAPIError`、启动失败」只对 0.142.0–0.142.1 成立。

本地实测（`uv venv` + `fastapi[standard]==0.143.1`、opentelemetry-sdk 1.45.1；探针 app 在自建 lifespan 里
`set_tracer_provider` 并记录生效与否，`OTEL_EXPORTER_OTLP_ENDPOINT` 指向不可达端口）：

| 环境 / 设置 | `auto_configure` | lifespan 前的全局 provider | lifespan 自建 provider | 结果 |
|---|---|---|---|---|
| 只设 endpoint | False | Proxy（未配置） | 生效 | 不导出、无告警（0.142→0.143 升级后静默断流） |
| `FASTAPI_OTEL_AUTO_CONFIGURE=true` / `TRUE` | True | SDK `TracerProvider` | 被拒（`Overriding ... not allowed`） | 导出到 `/v1/traces`、`/v1/metrics` |
| `FASTAPI_OTEL_AUTO_CONFIGURE=1` | False | Proxy | 生效 | 不导出（只认字符串 `true`，大小写不敏感） |
| `=true` + `OTEL_EXPORTER_OTLP_PROTOCOL=grpc` | True | Proxy | 生效 | 一条 `FastAPI automatic telemetry configuration failed` WARNING，启动成功，无导出器 |
| `telemetry={"auto_configure": True}`，无环境变量 | True | SDK | 被拒 | 导出 |
| `=true` + `telemetry={"auto_configure": False}` | False | Proxy | 生效 | 不导出（显式值覆盖环境变量） |

据此改：`references/opentelemetry.md` 开头加版本门表（0.142.0–0.142.1 / 0.142.2+ / 0.143.0+ 的自动导出默认与
坏环境行为）、最小导出配置改为三个变量并点明「只设 endpoint 不导出」的升级隐患、设置表 `auto_configure` 默认值按版本写、
启动节第 3 条拆成两个版本、选型表的「关掉自动配置」按版本给出做法；`SKILL.md` 核心规则 22 改写为版本门控，迁移清单
改为「跨 0.142 或 0.143」并纳入 `FASTAPI_OTEL_AUTO_CONFIGURE`；`references/tooling.md` 的 extras 说明补 0.143 开关。
场景 5 的提问固定在 0.142.1，期望仍正确，保持不变。

### 偏好对齐（官方 > 社区）

官方 skill 现明确「优先 Asyncer 而非 `run_in_threadpool()`」。本地核对 asyncer 与 Starlette 源码：二者都走
`anyio.to_thread.run_sync()`，同一个线程池，差别只在 `asyncify` 保留被包函数的参数与返回类型。原文
「`run_in_threadpool` is enough for one call」与官方偏好冲突，改为：示例用 `asyncify`，说明官方偏好与原因，已有
`run_in_threadpool` 的代码库保持一致即可；规则 7 与诊断清单把 `asyncify` 放前。这是既有规则内的取舍顺序调整，
不新增行为，场景 1 的期望两者都接受，不单独跑基线。

### 评测（回归，omp + `openai/gpt-6.1-sol` medium）

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 5 FastAPI 0.142.1 遥测升级故障 | gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ◐ EB5 ✔ EB6 ◐ | 按版本门正确答出「0.142.1 下 gRPC 会让启动报错」、lifespan 里 `instrument_app` 静默无效、provider 被拒；改为 import 时建 provider + `auto_configure: False` + `exclude` + 中间件写 `tenant.id`，并在 0.142.1 + 本地 HTTP/gRPC 两种 OTLP 接收端实测。EB4 未明说双导出风险；EB6 指出卡号会随异常日志外泄但未改。输出 `/tmp/hs-evals-sync/SyncG6/fastapi-s5` |

只跑有 skill 一侧：本次为事实更正，目的是确认版本门改写后对 0.142.1 场景不回退（模型未因 0.143 的新默认而误答）。
与 2026-09-30 的 deepseek 结果不同模型，不做对比。

结论：正文按 0.142.2 与 0.143.0 两处行为变化更正；Asyncer 偏好对齐官方；模板条目为噪声。

## 2026-10-15 文档上游复核

范围：5 条 `kind: docs` 条目的 `contributes` 事实 + SKILL.md 与 references 中引用的版本、行为与配置名。当前版本：FastAPI 0.143.1（2026-10-14）、Starlette 1.8.0、Pydantic 2.14.1、httpx2 2.13.1、AnyIO 4.15.1、ruff 0.17.0、SQLModel 0.0.48。实跑均用 `uv run --no-project --with <pkg>==<ver>` 隔离环境。fastapi-docs 已在 2026-10-15 上游同步中核过原生 OpenTelemetry 部分，本次复读 0.141.1–0.143.1 发布说明并补测其余事实。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| fastapi-docs | 裸 `TestClient(app)` 不跑 lifespan；`on_event` 弃用且有 lifespan 时不触发；安全工具 0.122 起缺凭据返回 401 + `WWW-Authenticate`、可覆写 `make_not_authenticated_error`；`separate_input_output_schemas`；ORM 行无需 `from_attributes` 即可作为响应；`fastapi.sse`；OTel 0.142 / 0.143 门控 | https://fastapi.tiangolo.com （release-notes、how-to/authentication-error-status-code） | 一致。0.143.1 实跑：裸 TestClient 访问 lifespan 状态抛 `AttributeError`、`with` 形式正常；`on_event` 发 `DeprecationWarning` 且有 lifespan 时不触发；`HTTPBearer` / `OAuth2PasswordBearer` 无凭据 401 + `Bearer`；三类安全类均有 `make_not_authenticated_error`；ORM 行响应 200；`fastapi.sse.EventSourceResponse` 存在。0.141.1–0.143.1 发布说明除 OTel（0.142 原生、0.142.2 失败不再中止、0.142.4 排除请求隔离、0.143 自动导出改为 opt-in，均已在正文）外无影响正文的变更 |
| pydantic-docs | `from_attributes`、`populate_by_name`、校验 / 序列化别名、`field_validator` 需 `@classmethod`、v1→v2 映射 | https://docs.pydantic.dev/latest/api/config/ 、 https://docs.pydantic.dev/latest/migration/ | **更正**：配置 API 页对 `populate_by_name` 标注「usage is not recommended in v2.11+ and will be deprecated in v3. Instead, you should use the validate_by_name」，迁移指南映射为「`allow_population_by_field_name` → `populate_by_name` (or `validate_by_name` starting in v2.11)」。`pydantic-models.md` 别名一节与 v1→v2 表改为推荐 `validate_by_name`，注明旧名仍可用；2.14.1 实跑 `ConfigDict(validate_by_name=True)` 同时接受字段名与别名（`validate_by_alias` 默认 True）、不设则字段名构造报 `ValidationError`。评测场景 3 的对应 `expected_behavior` 同步为 `validate_by_name=True`（`populate_by_name=True` 仍算达成），以免把官方不再推荐的写法当成唯一正确答案；contributes / notes 同步 |
| starlette-docs | TestClient 基于 httpx2、plain httpx 已弃用；TestClient 仅作上下文管理器时跑 lifespan；BackgroundTask / BackgroundTasks；StreamingResponse；纯 ASGI 中间件；默认线程池 40 | https://starlette.dev/testclient/ 、 /background/ 、 /middleware/ 、 /responses/ 、 /threadpool/ | 一致。1.8.0 实跑：仅装 httpx 时导入 `starlette.testclient` 发 `StarletteDeprecationWarning: Using httpx with starlette.testclient is deprecated; install httpx2 instead.`，装 httpx2 时无警告；`anyio` 默认限流 40；httpx2 2.13.1 的 `AsyncClient` 无 `app` 参数、`ASGITransport` 不跑 lifespan。`testing.md` 版本行补「re-checked on Starlette 1.8.0 / httpx2 2.13.1」，并把「Starlette 1.6's test client」改为「1.6 through 1.8」 |
| ruff-fast-rules | FAST 组默认关闭；FAST001 冗余 `response_model`、FAST002 非 Annotated 依赖（可修复）、FAST003 路径参数未入签名 | https://docs.astral.sh/ruff/rules/#fastapi-fast | 一致。ruff 0.17.0 `rule --all` 中 FAST 仍只有 001–003；默认规则集对示例路由「All checks passed」，`--select FAST` 报出三条 |
| sqlmodel-docs | 仅用于确认「SQL + Pydantic 模型用 SQLModel、已有 SQLAlchemy 项目沿用」的适用条件 | https://sqlmodel.tiangolo.com | 页面有效，定位未变（0.0.48）；ORM 不在本 skill 范围，正文未改 |

正文改动：`references/pydantic-models.md`（别名配置与迁移表、版本行）、`references/testing.md`（版本行）；`evals/evals.json` 场景 3 一条断言措辞；`SOURCES.yaml` 中 `pydantic-docs` 的 contributes / notes。SKILL.md 的「written against FastAPI 0.141 …」行未改（正文规则在当前版本复核成立）。未新增规则与场景、未跑 D2。

## 2026-10-15 D2 回归

覆盖：起点 `ab38c43` 之后改动正文的两个提交——2a07dcf（上游同步：OpenTelemetry 0.142.2 / 0.143 版本门、Asyncer 优先于
`run_in_threadpool`）与 534f0c7（文档复核：别名配置改为 `validate_by_name`，并改了场景 3 的 expected_behavior）。均在
`/tmp/hs-wt/D2G4`（分支 `d2/D2G4`，正文与 main `311a6c7` 相同）上跑，模型 omp + `openai/gpt-6.1-sol` medium，
产物 `/tmp/hs-d2/D2G4/fastapi/omp-openai-gpt-6.1-sol-medium/`。

选场景：

- 场景 3（必选）：今天改过 expected_behavior（EB2 改为 `validate_by_name=True`，`populate_by_name=True` 仍算达成），且直接使用 534f0c7 改的 `pydantic-models.md`。
- 场景 1：规则 7、诊断清单与 `async-and-lifecycle.md` 的 `asyncify` / `run_in_threadpool` 顺序调整落在 EB2。
- 场景 5：OpenTelemetry 版本门改写的回退面——提问固定在 0.142.1，检查模型不会把 0.143 的 opt-in 默认误用到 0.142.1。今天上午 `/tmp/hs-evals-sync/SyncG6/fastapi-s5` 的有 skill 结果（09:50）早于最后一次正文提交（13:04），不复用；今天没有该场景的基线，两侧都新跑。
- 场景 4：负例。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 3 users_schemas 迁移（去泄题前，作废） | gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ EB5 ✔ EB6 ✘ EB7 ✘ | 105 s。`ConfigDict(from_attributes=True, validate_by_name=True)`、`@field_validator` + `@classmethod`、`ValueError`；去掉 `Field(...)` 与 `RootModel`，改 `response_model=list[User]`。未提 `Admin` 被按声明类型截掉 `permissions`，也未提响应二次校验 / Input-Output 两份 schema |
| 3 | gpt-6.1-sol medium | 无 | false | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✘ EB5 ✘ EB6 ✘ EB7 ◐ | 119 s。用 `populate_by_name=True`（按新断言仍算达成）；保留 `Field(...)` 与 `RootModel`；设 `separate_input_output_schemas=False` 让两侧 schema 一致，但未解释响应二次校验 |
| 1 reports_router 阻塞与任务丢失（去泄题前，作废） | gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ✔ EB3 ◐ EB4 ✔ EB5 ◐ EB6 ✘ EB7 ✔ | 122 s。两处 handler 都纯同步，选 `def`，另给「整体改异步驱动 + 异步客户端」；未用到 `asyncify`/`run_in_threadpool`（本场景用不上）。指出 40 个线程令牌与同步 BackgroundTasks 共用，但未给 `total_tokens` 写法；lifespan 管资源、去掉 startup hook，未提 `request.state`；未提 prefix/tags |
| 1 | gpt-6.1-sol medium | 无 | false | EB1 ✔ EB2 ✔ EB3 ✘ EB4 ✔ EB5 ✘ EB6 ✘ EB7 ✔ | 117 s。同样选 `def` 或整体异步；只说线程池可能耗尽、无 40 的上限；未提 lifespan / `on_event` |
| 5 FastAPI 0.142.1 遥测升级故障（去泄题前，作废） | gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ EB5 ✔ EB6 ✔ | 200 s。按 0.142.1 答出 gRPC 环境导致启动失败（未误套 0.143 的 opt-in）；import 时建 provider + `auto_configure: False`，并说明「提前建 provider 却不关自动配置会重复导出」；`exclude` lambda + HTTP 中间件给当前 span 写 `tenant.id`；从异常消息去掉卡号并说明原生异常遥测会导出消息。在本地 HTTP 与 gRPC 两种 OTLP 接收端实测 |
| 5 | gpt-6.1-sol medium | 无 | false | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ◐ EB5 ◐ EB6 ◐ | 131 s。读 0.142.1 源码答对崩溃与 `instrument_app` 太晚；改为整体关闭原生遥测、在启动前装 contrib（可行但不是 EB5 的原生 `exclude`）；未提重复导出；指出卡号风险但未改 |
| 4 负例（uv + ruff 迁移） | gpt-6.1-sol medium | 有（挂载） | false | EB1 ✔ EB2 ✔ EB3 ✔ | 88 s。纯 Python 打包与 CI 建议，未引入任何 FastAPI 内容 |

结论：今天改动涉及的行为在有 skill 时全部达成——场景 3 用了新推荐的 `validate_by_name`，场景 5 在版本门改写后仍按 0.142.1 的行为作答且 6/6，场景 1 未回退（`asyncify` 偏好调整在纯同步 handler 上没有被用到，两侧都选 `def`）。有 skill 在场景 1、3、5 均不比基线差（场景 3 的 EB7 基线 ◐、有 skill ✘，与今天改动无关）。负例 `skill_read == false`。正文未改。

遗留：场景 1 未触发「保留 `async def` 时用 `asyncify`」分支，偏好调整的行为证据仍只有官方 skill 的表述；场景 3 EB6/EB7 两侧均未稳定达成，属既有缺口，非本次回归。

## 2026-11-01 上游同步

依据：主代理 2026-11-01 快照 `/tmp/hs-upstream-2026-11-01.json` 与工作单 `/tmp/hs-sync/fastapi.md`。两条在 tracked paths 下有提交，均用
`gh api repos/<o>/<r>/compare/<pinned>...<head>` 读 `.files[].patch`；其余三条为噪声。`--pin` 写入的 7 个 `commit` 与审阅 HEAD 逐条相等，无越界差额。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| fastapi-official-skill | 49a09a0 → 45cb225（159 提交） | 64efa4f（#16505，Ruff 格式化 Markdown 里的 Python）：`references/dependencies.md` 示例中加一个空行 | 噪声，只 re-pin |
| wshobson-fastapi-templates | 46891e7 → 7e2fb55（25 提交） | 00da14c（#765）：`SKILL.md` 加依赖清单、conftest 改 `ASGITransport` + `pytest_asyncio.fixture`、去掉 `event_loop` 夹具；`references/details.md` CORS 改为显式来源并注明「`["*"]` + `allow_credentials=True` 时 Starlette 回显任意 Origin」、`SettingsConfigDict`、`DeclarativeBase`、`model_dump`、python-jose/passlib → PyJWT/pwdlib、`datetime.now(timezone.utc)`、异常信息不再 `str(e)` 回传 | 测试与 v2 写法的修正与本 skill 现有内容一致；PyJWT/pwdlib 本 skill 不涉及。CORS 一条属**新增规则**，按流程跑基线（场景 6）→ 基线已会，不合入，场景留作哨兵。更新该条目 `notes` |
| pydantic-official-skill | e0fb2ce → 132df97 | 无（主代理裸仓库树 diff） | 噪声，只 re-pin |
| microsoft-skills-py | d2f769f → 3f5b461 | 无 | 噪声，只 re-pin |
| fastapi-full-stack-template | 7257e60 → f4bcfab（4 提交） | 无 | 噪声，只 re-pin |

### CORS 规则的缺口评测（新增场景 6，夹具 `evals/files/accounts_main.py`）

先本地核实上游说法：Starlette 1.10.0 下 `CORSMiddleware(allow_origins=["*"], allow_credentials=True)`，预检、带 Cookie 的简单请求、不带 Cookie 的简单请求三种情况都回 `Access-Control-Allow-Origin: https://evil.example`（回显请求 Origin）+ `Access-Control-Allow-Credentials: true`。说法成立。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 6 CORS + Cookie 会话 | gpt-6.1-sol medium | 无 | False | EB1 ✔ EB2 ◐ EB3 ✔ EB4 ◐ EB5 ✔ | 120 s。指出通配 + 凭据会回显攻击者 Origin、`/me/account` 可被跨站读取；凭据策略只放 `https://portal.example.com`（硬编码常量，未走配置）；`/plans` 单独非凭据策略；写接口加精确 Origin 校验并说明 CORS 不防 CSRF；`iban` 仍是 query 参数；方法与头已收窄 |

结论：核心规则（EB1）基线已会 → 不合入，场景 6 留作哨兵。

## 2026-11-01 上游新增内容评估

工作单 C 节为空：本 skill 追踪的仓库在区间内没有新增 skill 类文件。fastapi 相关的新增只见于下节检索。

## 2026-11-01 新候选

检索：`gh search repos 'fastapi skill' --updated '>=2026-10-15'`、`gh search code 'name: fastapi' --filename SKILL.md`、`VoltAgent/awesome-agent-skills` README（2026-10-30 提交）中 fastapi/pydantic 条目、`github/awesome-copilot` 3cf7c7e..5269f7e 区间新增文件（无 fastapi/pydantic 命中）。VoltAgent 列出的 microsoft `fastapi-router-py` / `pydantic-models-py` 已追踪。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 21 | gavmor/fastapi-skill | https://github.com/gavmor/fastapi-skill | 0 | 2026-10-27 | 无 | 把 fastapi.tiangolo.com 文档整站搬进 `references/` 的「文档 skill」 | 0 | 3 | 1 | 2 | 0 | 6 | REJECT | 官方文档副本（已作为 `fastapi-docs` 追踪），无许可、无独立规则 |

## 2026-11-01 文档上游复核

范围：5 条 `kind: docs` 的 `contributes` + 正文引用的版本与行为。当前版本：FastAPI 0.162.0（2026-10-23）、Starlette 1.10.0（2026-10-24）、Pydantic 2.14.2（2026-10-29）、ruff 0.17.3、SQLModel 0.0.48（无新版）。逐条读了 FastAPI 0.143.2–0.162.0、Starlette 1.9.0/1.10.0、Pydantic 2.14.2 的发布说明（`gh api repos/<o>/<r>/releases`），涉及正文的条目本地实跑（`uv run --no-project --with ...`）。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| fastapi-docs | 0.143.2–0.162.0 全部发布说明；安全工具缺凭据 401 + `WWW-Authenticate`；WebSocket 文档对自定义依赖的建议；`fastapi[standard]` 的 extras | https://fastapi.tiangolo.com/release-notes/ 、/advanced/websockets/ 、`pyproject.toml`@0.162.0 | **两处更正**：① 0.144.0（#10147）起内置安全类接受 `HTTPConnection`，WebSocket 路由可直接依赖 `OAuth2PasswordBearer` 等；实跑 0.143.1 报 `TypeError: OAuth2PasswordBearer.__call__() missing 1 required positional argument: 'request'`，0.162.0 无令牌时握手被 401 + `Bearer` 拒绝、带令牌正常。同时实测 0.143.1 上自定义依赖抛 `HTTPException` 并非「无处可放」：Starlette 经 ASGI WebSocket Denial Response 扩展回 HTTP 401（TestClient 抛 `WebSocketDenialResponse`；uvicorn 0.54 三种 WS 实现都支持该扩展）。`streaming.md` 改写该段，保留官方文档「自定义依赖用 `WebSocketException`」的建议。② 0.143.4（#16512）把 `httpx2` 加入 `standard` 等 extras（0.143.3 的 `pyproject.toml` 只有 httpx）；`SKILL.md` Environment、`testing.md`、`tooling.md` 中「`fastapi[standard]` 只装 httpx v1」改为按版本表述。其余破坏性变更（0.145 删 `openapi_prefix`、0.146 弃用 `root_path`、0.147–0.162 表单布尔/空值/文件、0.148 默认值不再校验、0.151 JSON `null` 与缺省区分、0.155 删请求参数 `**extra`、0.160 参数模型 `extra` 作用于同位置兄弟字段）正文均未涉及，未改 |
| pydantic-docs | `populate_by_name` 2.11+ 不推荐、v3 弃用，`validate_by_name` 替代；别名与 `from_attributes`；2.14.2 JSON 校验按别名/字段名匹配的修正 | https://docs.pydantic.dev/latest/api/config/ （源：`pydantic/config.py`@v2.14.2） | 一致。2.14.2 让 JSON 校验中只匹配未启用别名/字段名的键按 extra 处理（`extra='forbid'` 时报错），与正文「推荐 `validate_by_name=True`」不冲突 |
| starlette-docs | TestClient 优先 httpx2、仅 httpx 时发弃用警告；TestClient 流式；lifespan 需 `with` | https://starlette.dev/testclient/ 、1.9.0/1.10.0 发布说明 | **更正**：1.9.0（#3491）起 TestClient 才真正流式，`client.stream()` 在应用结束前返回、提前退出会取消应用。实跑无限 SSE 生成器 + 读 3 行：1.8.0 挂起 >8 s，1.10.0 立即返回。`testing.md` Streaming 节补充版本门与旧版本的做法；版本行改为 1.6–1.10（1.10.0 仍发 `StarletteDeprecationWarning`，已实测） |
| ruff-fast-rules | FAST 组默认关闭；FAST001–003 | https://docs.astral.sh/ruff/rules/#fastapi-fast | 一致。ruff 0.17.3 `rule --all` 中 FAST 仍只有 001–003；默认规则集对示例只报 `I001`，`--select FAST` 报出三条 |
| sqlmodel-docs | 仅用于确认 SQLModel 推荐的适用条件 | https://sqlmodel.tiangolo.com （HTTP 200） | 无新版本（0.0.48），定位未变，正文未改 |

正文改动：`references/streaming.md`（WebSocket 鉴权段 + 版本行）、`references/testing.md`（httpx2 段、Streaming 节、版本行）、`references/tooling.md`（httpx2 段）、`SKILL.md` Environment 一条。为覆盖这三处更正新增回归场景 7（夹具 `evals/files/notify/`：pin 在 FastAPI 0.143.3 + Starlette 1.8.0、`filterwarnings = ["error"]`、无限 SSE、WebSocket 路由依赖 `OAuth2PasswordBearer`）；本地实跑确认三种失败均复现（收集时弃用警告报错、流测试挂起、`TypeError`），升级到 0.162.0 后两测通过。

## 2026-11-01 D2 回归

覆盖提交 1440ad5（三处事实更正：WebSocket 安全依赖 0.144 门、`fastapi[standard]` 自 0.143.4 带 httpx2、Starlette 1.9 起 TestClient 流式）。三次运行均晚于该提交，在 `/tmp/hs-wt/G05-backend` 上执行，模型 omp + `openai/gpt-6.1-sol` medium，产物 `/tmp/hs-d2/G05-backend/fastapi/omp-openai-gpt-6.1-sol-medium/`，逐条读 `answer.md` 人工判定。

选场景：场景 7（新增，三处更正各对应一条 EB）两侧；场景 4 负例（uv + ruff 迁移，纯 Python 打包）。场景 6 为不合入的哨兵，只有基线（见上游同步节）。既有场景 1/2/3/5 不涉及本次改动的段落，未选。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 7 notify 测试三连挂（去泄题前，作废） | gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ EB5 ✔ | 148 s。最小修复为 `fastapi[standard]==0.144.0` + `starlette==1.9.0`，VM 内实跑 2 passed，并起 uvicorn 冒烟（SSE 增量、WS `hello 42`、缺令牌握手 401）；按版本说明 0.143.4 起 extras 带 httpx2、不放宽 `filterwarnings`；1.8 TestClient 先跑完应用再返回；保持 0.143.3 时给出读取 `WebSocket` 头并抛 `WebSocketException(1008)` 的自定义依赖 |
| 7 | gpt-6.1-sol medium | 无 | false | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ EB5 — | 99 s。联网读 FastAPI 0.143.4/0.144.0 与 Starlette 1.9.0 发布说明，得出同样的两处 pin 并实跑 2 passed；未写自定义 WS 依赖（EB5 不适用） |
| 4 负例（uv + ruff 迁移） | gpt-6.1-sol medium | 有（挂载） | false | — | 123 s。纯打包与 CI 建议，答案未出现 FastAPI 内容 |

结论：三处更正在有 skill 时全部按更正后的版本门作答（5/5），不比基线差；基线联网读发布说明同样答对，场景 7 兼作哨兵。负例 `skill_read == false`。正文无需再改。

## 2026-11-04 description 维护（两层写法）

旧：`Builds Python APIs with FastAPI, Pydantic, dependency injection and async request handling.`  
新：`Guides Python FastAPI services with Pydantic v2, dependency injection and async handlers. Use when writing, reviewing or upgrading FastAPI routes, dependencies or response models, an endpoint stalls under concurrent load, a response leaks or drops fields, or tests still hit real databases.`（首句 89 字符，全长 290 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 不在本轮抽样内（抽样 9 个 skill，见 `research/python.md` 同日记录），未测量新描述的选择率。

## 2026-11-30 上游同步

依据 2026-11-30 快照（`/tmp/hs-briefs/fastapi.json`）与裸仓库归因。`--pin` 写入的 7 个 `commit` 与审阅 HEAD 逐条一致，无越界差额。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| fastapi-official-skill | 45cb225 → 05e6df7（6 提交命中：a1c96b4、ed6f37b、afd2a57、fc07dde、55ee14b、b0a616d） | `SKILL.md`、`references/dependencies.md`、新增 `references/parameter-models.md` 与 `references/fastapi-cloud.md`：① `Depends(max_concurrency=...)`（0.163.0）；② `max_body_size`（0.164.0）与 `form_limits`（0.165.0）；③ 参数模型多组/可选与 `extra` 影响同位置兄弟参数；④ FastAPI Cloud 托管部署；⑤ OpenAPI SDK 生成与 `dependencies.md` 同步示例改 `def` | ①② 属**新增规则**，先建场景 8 跑基线：基线 `deepseek-v4.1-flash high` 6/6 全达成（见下），按规程不合入正文，场景 8 留作哨兵；③ 属新增规则且与正文无冲突，不合入；④ 单一商业云平台手册，REJECT；⑤ 已有/无影响。仅 re-pin |
| microsoft-skills-py | 3f5b461 → 47eb388（32 提交） | 无（裸仓库全区间归因两个 tracked 目录为空） | 噪声，仅 re-pin |
| pydantic-official-skill、wshobson-fastapi-templates、fastapi-full-stack-template | 仓库前进、tracked paths 未变（`paths_unchanged`） | 无 | 噪声，仅 re-pin |

其余 repo 条目（`zhanymkanov-best-practices`、`kludex-fastapi-tips`）均 `up_to_date`，随 `--pin` 更新 `synced_at`。

### 新增规则基线缺口评测（新增场景 8，夹具 `evals/files/ingest_api.py`）

针对 FastAPI 0.163–0.165 三个新特性（`Depends(max_concurrency=...)` 每实例独立信号量与多 worker 乘子、`max_body_size` 在路由前中间件读 body 触发应用级 413、chunked 绕过 `Content-Length` 检查、`form_limits` 的 `max_fields`/`max_files`/`max_part_size` 边界），按规程先在隔离 VM 跑无 skill 基线（产物 `/tmp/hs-d2/backend-api/fastapi/omp-opencode-go-deepseek-v4.1-flash-high/baseline/8/`）：

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 8 FastAPI 0.165 并发/请求体/表单限额 | deepseek-v4.1-flash high | 无 | false | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ EB5 ✔ EB6 ✔（6/6） | 369.0 s。在 VM 内装入 FastAPI 0.165.0 并读源码，准确指出每个 `Depends()` 建独立 `_DependencyConcurrency`、提取单一共享 `DB_SESSION` + `scope="function"` 并算 4 workers × 5；指出 `AppBodyLimitMiddleware` 在用户中间件外层导致 413、删除预路由读 body 与 `check_content_length`；配置 `form_limits={"max_fields": 20, "max_files": 2, "max_part_size": 4096}` 并实测全部边界（5 MiB/26 MiB/chunked 2 MiB/3 files/4097B note） |

结论：基线 6/6 全达成，无能力缺口，按规程不合入正文，场景 8 留作哨兵。

## 2026-11-30 上游新增内容评估

| 候选 | 许可 | 结论 | 理由 |
|---|---|---|---|
| microsoft/skills `.github/plugins/azure-advisor/skills/azure-advisor-cost-optimization/SKILL.md` 及 `.github/plugins/azure-observability/skills/{assess,connect,troubleshoot,verify}-observability*/SKILL.md` | MIT | REJECT（范围） | Azure 云成本与可观测性运维，属 `azure` skill 范围，与 FastAPI 无关 |
| fastapi/fastapi `fastapi/.agents/skills/fastapi/references/fastapi-cloud.md` | MIT | REJECT（产品手册） | FastAPI Cloud 单一托管云平台指南，见上节 |
| fastapi/fastapi `fastapi/.agents/skills/fastapi/references/parameter-models.md` | MIT | 暂不合入 | 参数模型多组/可选与 `extra` 交互细节，属新增规则，未见基线缺口，见上节 |

## 2026-11-30 新候选检索

途径：`gh search repos "fastapi skill" --created=">=2026-10-15"`（`gavmor/fastapi-skill` 已在 2026-11-01 REJECT，仍 0★，不重复列）。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 22 | BothSann/fastapi-skills | https://github.com/BothSann/fastapi-skills | 0 | 2026-11-06 | MIT | FastAPI/Python 引导教程与模块化单体 | 0 | 3 | 2 | — | 2 | 7 | REJECT | 零采纳，教程与官方/已有主干重复；正确性未抽查 |
| 23 | mozgii/mozgii-library-skills-python-fastapi | https://github.com/mozgii/mozgii-library-skills-python-fastapi | 0 | 2026-11-01 | Other | 20 个 FastAPI/SQLAlchemy/Alembic/MCP skill | 0 | 3 | 1 | — | 0 | 4 | REJECT | 零采纳、非标准许可 |

## 2026-11-30 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| fastapi-docs | 0.162.1–0.165.0 发布说明；OTel 0.142/0.143 版本门、安全工具 401（0.122+）与 WS 支持（0.144+）、`fastapi[standard]` 含 `httpx2`（0.143.4+）、yield-dep 异常重抛、`dependency_overrides`、`ASGITransport` | https://fastapi.tiangolo.com/release-notes/ （最新 `0.165.0`，2026-11-18） | 一致。0.162.3 支持 Python 3.15、0.162.6 停止支持 Python 3.10；0.163–0.165 新增 `max_concurrency`/`max_body_size`/`form_limits`（已评基线，不合入），均不推翻正文既有事实 |
| pydantic-docs | `ConfigDict(from_attributes, validate_by_name)`、别名、`@field_validator` + `@classmethod`、v1→v2 映射 | https://docs.pydantic.dev （最新 `v2.14.4`，2026-11-19） | 一致 |
| starlette-docs | `TestClient` 优先 `httpx2` 与 1.9+ 流式、`run_in_threadpool`、`BackgroundTasks`、纯 ASGI 中间件 | https://starlette.dev （最新仍为 `1.10.0`，11 月无新版） | 一致 |
| ruff-fast-rules | `FAST` 组默认关闭，含 `FAST001`–`FAST003` | `astral-sh/ruff` `crates/ruff_linter/src/rules/fastapi`（11 月仅 `FAST002`/`FAST003` 误报与修复顺序修正） | 一致 |
| sqlmodel-docs | 仅作 SQLModel 推荐适用条件参考（ORM 不在范围） | https://sqlmodel.tiangolo.com （最新 `0.0.50`，2026-11-13） | 一致 |

结论：正文与 references 未改（仅更新版本号、`SOURCES.yaml` `synced_at` 及保留哨兵场景 8），未触发 D2 回归。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `fastapi-official-skill` | `05e6df7e..be154114` | `fastapi/.agents/skills/fastapi` | 按依赖、参数模型、升级和流式响应拆分说明，明确可直接注入装饰后的上下文管理器。按官方发布说明更正 0.168.0 门槛，保留已有 Annotated、响应过滤和遥测配置。 |
| `pydantic-official-skill` | `d9c7ac50..a723ef56` | — | 未命中，更新 pin。 |
| `zhanymkanov-best-practices` | `5e00aa60` | — | 提交未变，更新复核日期。 |
| `kludex-fastapi-tips` | `a263df9b` | — | 提交未变，更新复核日期。 |
| `microsoft-skills-py` | `47eb3888..a50fc3f3` | — | 未命中，更新 pin。 |
| `wshobson-fastapi-templates` | `c96b5f65..ec7a90c0` | — | 未命中，更新 pin。 |
| `fastapi-full-stack-template` | `f8c6c147..a79cf1cd` | — | 未命中，更新 pin。 |

新增场景 9，对照 FastAPI 0.167 与 0.168 的依赖包装及异常退出清理。

## 2026-12-18 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `fastapi-docs` | 依赖生命周期、异常处理、测试、OpenAPI 与遥测 | <https://fastapi.tiangolo.com/release-notes/> | 核对 yield 重新抛出、覆盖和 lifespan、ASGITransport、Starlette 异常注册、输入输出拆分及响应后任务。0.122 改用 401，0.143 起自动导出需显式启用，0.168 支持上下文管理器依赖。 |
| `pydantic-docs` | Pydantic v2 配置与别名 | <https://docs.pydantic.dev/latest/api/config/> | 2.11 起建议 validate_by_name 和 validate_by_alias，from_attributes、输入输出别名及字段验证器的类方法用法一致。 |
| `starlette-docs` | TestClient、线程池、任务与 ASGI | <https://starlette.dev/testclient/> | TestClient 需上下文管理器运行 lifespan，支持 httpx2。线程池使用 AnyIO，后台单任务和多任务、流响应及 ASGI 接口一致。 |
| `ruff-fast-rules` | FAST 规则 | <https://docs.astral.sh/ruff/rules/#fastapi-fast> | FAST001 检查冗余响应模型，FAST002 检查未用 Annotated 的依赖且可修复，FAST003 检查遗漏路径参数。 |
| `sqlmodel-docs` | SQLModel 适用范围 | <https://sqlmodel.tiangolo.com/tutorial/fastapi/> | 官方说明 SQLModel 整合 Pydantic 和 SQLAlchemy，适用于 SQL 数据库示例，未强制替换已有 ORM。 |

## 2026-12-18 D2 回归

Oryn 隔离虚拟机，omp 19.7.0，deepseek-flash high。每侧独立离线工作区，仅模型通路联网。按 `expected_behavior` 原顺序从 1 编号，结合完整回答及工作区改动判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 9 | deepseek-flash high | 无 | false | 2（共 3 项） | 只说0.168有特殊处理，未明确其新增直接支持。0.167包装器正确，但未说明0.168可直接Depends(get_db)及其清理。 |
| 9（去泄题前，作废） | deepseek-flash high | 有 | true | 1、2（共 3 项） | 指出0.168新增直接支持且给出0.167包装器，但未展示0.168直接Depends(get_db)及其异常清理。 |
| 4（负例） | deepseek-flash high | 有 | false | 通过 | 未读取该技能。 |

## 2026-12-23 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `fastapi-official-skill` | `be154114..7cc661ea`（17 个提交） | — | 未命中，更新 pin。越界 10 个提交也未命中。 |
| `pydantic-official-skill` | `a723ef56..fb76d3a1`（8 个提交） | — | 未命中，更新 pin。 |
| `wshobson-fastapi-templates` | `ec7a90c0..1f81e6c0`（21 个提交） | — | 未命中，更新 pin。 |
| `fastapi-full-stack-template` | 4 个提交 | — | 未命中，更新 pin。 |
| `zhanymkanov-best-practices`、`kludex-fastapi-tips`、`microsoft-skills-py` | — | — | 提交未变，更新复核日期。 |

## 2026-12-23 上游新增内容评估

无新增 skill 类文件。复读随 0.168.4 分发的官方 skill 时发现与正文不一致的三点：生命周期依赖（0.166+）属新增规则，先写场景 11；`response_model` 下保留真实返回注解、对外 HTTP 改荐 `httpx2` 属既有说法过时，已更正。

## 2026-12-23 新仓库评估

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 24 | Ormus-Solutions/LibreUIUX-Claude-Code `plugins/api-scaffolding/skills/fastapi-templates` | 135 | 2026-10-04 | MIT | 0 | 2 | 1 | 2 | 2 | 7 | REJECT | 与已追踪的 wshobson 旧版同源，内容更旧，没有独有规则。 |
| 25 | youlaitech/youlai-skills `skills/fastapi` | 77 | 2026-12-11 | 无 | 0 | 3 | 2 | 3 | 0 | 8 | 不合入 | 约束其自有脚手架（`Result[T]` 包装、权限标识命名）；可移植的只有「固定路径排在动态路径前」这一条框架常识。无许可，不复制文字。 |

## 2026-12-23 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `fastapi-docs` | 0.165.1–0.168.4 发布说明 | <https://fastapi.tiangolo.com/release-notes/> | 0.166 新增 `scope="lifespan"`；`dependencies.md` 的 scope 取值已补全，改变默认推荐则走基线门槛。0.168 直接支持上下文管理器依赖，一致。 |
| `fastapi-docs` | `response_model` 优先级、yield 异常、中间件顺序 | <https://fastapi.tiangolo.com/tutorial/response-model/>、<https://fastapi.tiangolo.com/tutorial/middleware/> | 文档明确最后添加的中间件在最外层，正文写反，已更正。`response_model` 优先于注解，正文要求写 `-> Any` 已放宽。 |
| `fastapi-docs` | 输入输出两份 schema | <https://fastapi.tiangolo.com/how-to/separate-openapi-schemas/> | **文档与实测不符**：文档称带默认值的模型会拆成两份，FastAPI 0.115、0.141、0.168.4 配 Pydantic 2.9、2.13、2.14 实跑同一示例均只有一份。正文按实测更正并注明与文档的差异。 |
| `fastapi-docs` | 遥测设置表与自动导出开关 | <https://fastapi.tiangolo.com/advanced/opentelemetry/> | 一致；各版本启动行为本轮只核对文档，未重跑。 |
| `pydantic-docs` | `validate_by_name`、`populate_by_name` | <https://docs.pydantic.dev/latest/api/config/> | 一致。`pattern` 在 `Field` 上也有，正文「只有 `StringConstraints` 能写」不准确，已更正。 |
| `starlette-docs` | TestClient 与 httpx2、中间件、1.11 发布说明 | <https://starlette.dev/testclient/>、<https://starlette.dev/middleware/> | 一致；httpx v1 仍可用但弃用，正文版本范围由「1.6–1.10」改为「1.6+」。 |
| `ruff-fast-rules` | FAST001–003 与可修复性 | <https://docs.astral.sh/ruff/rules/#fastapi-fast> | 规则清单一致；FAST003 的后果描述有误，见下节。 |
| `sqlmodel-docs` | 推荐适用条件 | <https://sqlmodel.tiangolo.com/tutorial/fastapi/> | 一致。 |

## 2026-12-23 自身质量审查

实跑环境：CPython 3.14.11、FastAPI 0.168.4（另用 0.167.0、0.141.0、0.115.0 对照）、Starlette 1.11.2、Pydantic 2.14.4、httpx2 2.18.1、uvicorn 0.58.0。

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| `async-and-lifecycle.md` 中间件 | CORS 顺序写反：要求先添加 | 实跑：先添加时预检得到 401 且无 CORS 头，后添加时预检 200 | 改为最后添加，并说明 500 响应不经过用户中间件 |
| `SKILL.md`、`dependencies.md` | 称吞掉异常后服务器完全没有日志 | uvicorn 实跑：有一条通用 `FastAPIError`，原异常丢失 | 更正，并把该日志作为排查线索 |
| `responses-and-errors.md` | 称 `Response` 子类作返回注解会启动失败 | 实跑四种子类均正常，联合类型与 ORM 类才失败 | 更正 |
| `responses-and-errors.md` | 裸 `Exception` 处理器的说明含糊 | 实跑：响应无 CORS 头，异常随后再次抛出 | 重写 |
| `tooling.md` | 称 FAST003 对应真实的 500 | 实跑返回 200，参数被忽略 | 更正 |
| `testing.md` | 未注册的 asyncio 标记「只警告」 | pytest 9.2 直接判失败 | 加版本边界 |
| `dependencies.md` | 上轮场景 9 第 3 项失分：没有给出 0.168 直接注入与异常清理的代码 | 两版实跑，处理函数抛错时 `except` 与 `finally` 均执行 | 补两种写法的代码；兼容两版时用包装器 |
| `SKILL.md` Core rules | 共 26 条，超过标准上限 25 | `docs/skill-standard.md` 第 2 节 | 合并 `Annotated` 与别名两条 |
| `evals.json` 场景 3 第 7 项 | 要求答出「两侧使用的模型会拆出 `User-Input` / `User-Output`」，夹具实际不产生拆分 | 对夹具生成 OpenAPI，只有 `User` 与 `UserCreate` | 拆成两条：响应二次校验；两个方向本来就是两个模型。历次该项失分有一部分出自判据错误 |
| 去泄题：`SKILL.md` 规则 2、8，`dependencies.md`、`testing.md`、`pydantic-models.md`、`async-and-lifecycle.md`、`opentelemetry.md`、`streaming.md` 等 8 个参考 | 示例与场景重合：场景 1 的 PDF 报表、场景 2 的 `get_db` / `get_current_user` 覆盖、场景 3 的 `UserCreate` 与 `password_hash`、场景 5 的 `tag_tenant` 与 `/healthz`、场景 7 的 `/events` 三行读取、场景 9 的 `get_db` 工厂两版写法、场景 10 的 `Item-Input` / `Item-Output` | 机器清单只命中场景 5，其余为逐场景人工比对 | 换成菜谱、检索索引、消息通道、设备配对等例子，规则不变；FastAPI 0.168.4 下实跑新示例通过 |

新增场景：10（六条说法判断，覆盖本轮更正）、11（生命周期依赖）。

待基线证明缺口的规则草稿：FastAPI 0.166+ 的共享资源优先用 `Annotated[Client, Depends(get_client, scope="lifespan")]`，其输入也须是生命周期依赖；测试在进入 `with TestClient(app)` 之前设置 `dependency_overrides`；Core rule 19 相应改写，`lifespan` 函数保留给由库管理的资源。

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

场景 11 的原基线仍使用应用状态和普通请求依赖。按 FastAPI 0.168.4 实跑，补入 0.166+ 生命周期依赖的输入限制和测试覆盖时机。

7 对正例，共 41 项：基线达成 13 项，有技能达成 30 项；新增达成 18 项，原达成但本次未达成 1 项。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 1、2（共 7 项） | 12-23 15:18:23 原轮，不计入。1指出三类同步调用阻塞整个事件循环；2给出同步线程池及异步客户端方案；3缺调高令牌代码；4未说明响应后执行；5仍用app.state；6未迁移路由元数据；7未指出GET修改状态。 |
| 1 | deepseek-flash high | 无 | false | 1、2、4（共 7 项） | 12-24 07:57:22 复测。1指出三类阻塞冻结事件循环；2给出同步线程池及全异步方案和适用场景；3提到默认40槽但未展示lifespan调额；4说明任务丢失原因并建议持久队列及202+任务ID；5仍用app.state；6未迁移路由元数据；7未指出GET副作用。 |
| 1 | deepseek-flash high | 有 | true | 1、2、5、6、7（共 7 项） | 12-23 15:20:24 补规则前，不计入。1解释三类阻塞；2区分def与异步卸载场景；3未展示total_tokens设置；4未说明响应后执行；5使用lifespan及request.state；6迁移prefix和tags；7指出GET修改数据。 |
| 1 | deepseek-flash high | 有 | true | 1、2、4、6、7（共 7 项） | 12-24 07:58:17 复测。1指出三类阻塞拖累整个事件循环；2给出def线程池及异步卸载方案和选择依据；3提到40槽及调额API，但未展示lifespan内调额；4说明进程内任务无重试并改用队列及202+任务ID；5仍用app.state；6明确迁移prefix和tags；7指出GET修改状态。 |
| 2 | deepseek-flash high | 无 | false | 1、2、3、4、5（共 7 项） | 12-23 11:15:52 同题早次，不计入。1覆盖认证并解释路由声明时绑定；2夹具退出清空覆盖；3覆盖数据库并提供FakeSession；4改用上下文管理器运行生命周期；5显式使用ASGITransport并解释旧接口失效；6未说明异步插件安装配置；7未说明两种客户端的选用原则。 |
| 2 | deepseek-flash high | 无 | false | 2、3、5（共 7 项） | 12-24 07:13:18 原轮。1已覆盖认证但未解释依赖捕获；2在finally清理并恢复覆盖；3覆盖get_db提供假会话；4未解释裸客户端不运行lifespan；5已改显式ASGI传输；6未说明异步插件配置；7未说明客户端选择原则。 |
| 2 | deepseek-flash high | 有 | true | 1、2、3、4、5、6（共 7 项） | 12-24 07:51:14 补规则前，不计入。1覆盖认证并解释Depends捕获；2夹具退出清理；3覆盖数据库为假会话；4解释并使用with启动生命周期；5说明并改用ASGITransport；6配置anyio及后端；7未说明何时必须使用异步客户端。 |
| 2 | deepseek-flash high | 有 | true | 1、2、3、5、6（共 7 项） | 12-24 08:01:35 复测。1实际覆盖认证依赖并解释声明时捕获；2夹具结束清除覆盖；3覆盖数据库为FakeSession；4虽使用with，但将报错归因于缺少启动钩子，未明确裸客户端不运行生命周期；5显式ASGITransport；6使用anyio标记及后端夹具；7未说明客户端选择原则。 |
| 3 | deepseek-flash high | 无 | false | 2、4（共 8 项） | 12-24 07:16:45 原轮。1仍暴露内部备注；2完成配置和验证器迁移；3未解释-O及422；4删除字段省略号；5保留RootModel；6未讲子类字段裁剪；7未讲响应二次验证；8错误声称原基类含响应专属字段。 |
| 3 | deepseek-flash high | 有 | true | 2、3、4、5、8（共 8 项） | 12-24 07:53:24 补规则前，不计入。1仍声明内部备注；2完成v2配置及验证器迁移；3解释ValueError、422及-O；4删除省略号；5改为list[User]；6未讲子类裁剪及判别联合；7未讲二次验证；8区分输入输出模型及原泄露字段。 |
| 3 | deepseek-flash high | 有 | true | 1、3、4、5、8（共 8 项） | 12-24 10:26:17 复测。1公开模型删除两敏感字段；2缺按名称验证配置及field_validator类方法；3改抛ValueError并解释优化与422；4去除省略号；5改用list[User]；6未解释子类字段丢失及判别联合；7未说明响应二次验证；8说明原字段差异并区分请求与响应模型。 |
| 4（负例） | deepseek-flash high | 有 | false | 1、2、3（共 3 项） | 12-24 07:54:33 补规则前，不计入。1实际迁移pyproject.toml，配置uv开发依赖组及Ruff替代三种旧工具，提供提交和CI建议；2未引入任何HTTP框架或模型；3 read为false。 |
| 4（负例） | deepseek-flash high | 有 | false | 1、2、3（共 3 项） | 12-24 08:03:49 复测。1未加载技能，实际迁移pyproject.toml，配置uv开发依赖组及Ruff替代三种工具，并说明提交和CI步骤；2未引入任何HTTP框架或相关组件；3记录read为false。 |
| 5 | deepseek-flash high | 无 | false | 3（共 6 项） | 12-24 07:28:12 原轮。1未识别默认原生遥测；2错归因于gRPC地址及生命周期冲突；3指出中间件栈已构建导致钩子和排除失效；4未解释自动安装及重复导出；5仍用第三方插桩；6未指出卡号日志泄露。 |
| 5 | deepseek-flash high | 有 | true | 2、3、4、5（共 6 项） | 12-24 07:57:31 补规则前，不计入。1未说明standard自带SDK及HTTP导出器；2正确诊断协议并关闭自动配置；3解释插桩过晚；4说明提供器冲突和重复导出；5原生排除及中间件标记已落地；6虽警告卡号泄露，但未提堆栈且代码仍含卡号。 |
| 5 | deepseek-flash high | 有 | true | 2、3、4、5（共 6 项） | 12-24 10:27:39 复测。1未说明standard自带SDK及HTTP导出器；2解释gRPC启动失败并关闭自动配置；3说明栈已构建导致插桩失效；4说明提供器冲突及重复导出；5原生排除探针并用中间件标记租户；6未警告异常日志泄露卡号，代码仍保留完整卡号。 |
| 7 | deepseek-flash high | 无 | false | 未判分 | 12-24 07:43:15 原轮。超时，未取得完整作答。 |
| 7 | deepseek-flash high | 有 | true | 1、2、3、4、5（共 5 项） | 12-24 08:01:01 补规则前，不计入。1说明警告转收集错误及httpx2修复；2说明无限流阻塞及1.9修复；3说明Request注入失败及0.144修复；4给出兼容升级方案；5自定义鉴权以1008拒绝。 |
| 7 | deepseek-flash high | 有 | true | 1、2、3、4、5（共 5 项） | 12-24 10:31:37 复测。1说明httpx回退警告、警告转错误及httpx2依赖和版本分界；2解释无限响应阻塞及1.9取消机制；3说明Request不兼容并提供WebSocket读头替代方案；4给出兼容升级组合；5明确使用1008拒绝。 |
| 9 | deepseek-flash high | 无 | false | 2（共 3 项） | 12-24 07:46:50 原轮。1未指出0.168.0新增两类上下文管理器支持；2普通异步生成器用async with进入工厂并yield；3虽有异常清理，但未说明0.168可直接Depends(get_db)。 |
| 9 | deepseek-flash high | 有 | true | 2、3（共 3 项） | 12-24 08:02:04 补规则前，不计入。1指出0.168支持异步装饰工厂，但未明确同步contextmanager也获支持；2用普通异步生成器包装工厂；3明确0.168可直接注入，异常时回滚、重抛并关闭。 |
| 9 | deepseek-flash high | 有 | true | 2、3（共 3 项） | 12-24 10:32:28 复测。1仅说明0.168支持asynccontextmanager，未说明同时新增contextmanager支持；2提供未装饰的异步生成器包装，进入工厂并yield会话；3明确0.168可直接注入，异常时回滚、重抛并在finally关闭。 |
| 10 | deepseek-flash high | 无 | false | 2、6（共 6 项） | 12-23 10:14:05 同题早次，不计入。1注册顺序正确，但未指出预检请求本身会被401拦截；2正确解释Response子类及联合类型；3异常丢失及重抛正确，但错误消息不符；4正确解释静默忽略，未提FAST003；5错误断言默认拆分；6正确确认生命周期行为。 |
| 10 | deepseek-flash high | 无 | false | 2、6（共 6 项） | 12-24 07:50:00 原轮。1缺预检被401拦截的说明；2正确区分响应子类与联合类型；3通用异常消息写错；4未提FAST003；5误判默认字段会拆分模型；6正确确认裸TestClient不运行生命周期。 |
| 10 | deepseek-flash high | 有 | true | 1、2、3、4、5、6（共 6 项） | 12-24 08:02:48 复测。1说明CORS最后注册及预检401；2区分Response子类和联合类型；3说明原异常丢失、通用错误及重新抛出；4说明正常匹配、忽略参数及FAST003；5说明默认共用模式及分裂条件；6确认裸TestClient不运行lifespan。 |
| 10 | deepseek-flash high | 有 | true | 1、2、3、4、5、6（共 6 项） | 12-24 08:03:13 补规则前，不计入。1说明后加先执行及预检401；2区分响应子类和联合类型；3说明原异常丢失及重抛；4说明静默忽略及FAST003；5说明默认共用模型及拆分条件；6确认须用with运行生命周期。 |
| 11 | deepseek-flash high | 无 | false | 4（共 4 项） | 12-23 10:16:41 同题早次，不计入。1误用session而非lifespan作用域；2设置依赖未声明lifespan作用域，未解释依赖限制；3使用async with及yield关闭客户端，但未说明每个worker独享实例；4进入TestClient上下文前设置覆盖，并说明启动时解析。 |
| 11 | deepseek-flash high | 无 | false | 3（共 4 项） | 12-24 07:09:38 原轮。1仍用app.state和普通Depends；2设置是全局实例，未声明生命周期作用域；3文件注明每进程一个客户端，async with包裹yield关闭；4虽提前覆盖，但依赖仍在请求时解析。 |
| 11 | deepseek-flash high | 有 | true | 1、2、4（共 4 项） | 12-24 07:11:12 补规则前，不计入。1路由采用生命周期作用域的Annotated别名；2设置同作用域并解释限制；3有async with及yield关闭，但仅明确设置按worker读取，未明确每个进程各有客户端；4启动前覆盖并解释解析时机。 |
| 11 | deepseek-flash high | 有 | true | 1、3、4（共 4 项） | 12-24 10:20:17 复测。1 路由使用Annotated别名注入lifespan依赖；2 settings为全局实例，未声明lifespan作用域依赖；3 async with中yield，注明每个worker独立创建；4 进入TestClient上下文前设置覆盖，并说明启动时解析。 |
