# 主题路线图

粒度：**一个生态 / 一类事情 = 一个 skill**。下列种子上游来自建设期的领域调研，
**执行每个批次前必须按 `docs/workflow.md` Phase A 重新复核** stars、`pushed_at`、许可——
这些数据会随时间变化，路线图只负责记住「往哪儿找」，不负责记住「当时是什么样」。

星标数与推送时间标注的是调研当时的观测值，仅用于判断量级，不作为合入依据。

## Batch 1（已完成）

`apple`、`flutter`、`office`、`frontend-design`、`react`、`skill-authoring`、
`test-driven-development`、`debugging`、`code-review`。

## 全面扩展：波次 1–11（51 个 skill，终态共 60 个）+ 追加立项 1 个（`model-serving`，见「裁决变更记录」），现有 61 个

每波 ≤5 个 skill（AGENTS.md：不得同时让 5 个以上 subagent 工作）。顺序为
平台/语言 → Web/后端 → 数据/云 → 任务/AI → 游戏/Web3/中文生态。

「边界」列主要是该 skill 的 `## Scope` 覆盖范围与否定范围的内容来源；
`description` 按标准 1.1.1 写触发场景，只在路由评测出现近似误触发时加 `Not for …`，不搬入完整边界清单。
括号内 `→ x` 表示转交给哪个 skill。许可标注中 `(无许可)` = GitHub API `license: null`，
`(NOASSERTION)` = 需实读仓库 LICENSE 文件再定；处理方式见「许可处理规则」。

### 波次 1 — 平台与语言 I

| skill | category | 种子上游（Phase A 起点） | 边界 | 状态 |
|---|---|---|---|---|
| `android` | platform | android/skills `jetpack-compose/*`、`navigation/*`、`build-system/agp/*`、`testing/*`、`performance/*`(Apache-2.0, 7.3k★) 主干；Kotlin/kotlin-agent-skills `skills/kotlin-tooling-*`(Apache-2.0)；new-silvermoon/awesome-android-agent-skills(Apache-2.0)；Drjacky/claude-android-ninja(Apache-2.0)；KMP：felipechaux/kmp-compose-multiplatform-skill(MIT)、mmiani/kotlin-kmp-claude-agent-skills(NOASSERTION)、Kotlin `kotlin-tooling-cocoapods-spm-migration`；maxrave-dev/kotlin-footguns(GPL-3.0 → reference)；developer.android.com(docs) | 覆盖 Kotlin + Compose + View 体系 + Gradle/AGP + 测试 + 性能 + KMP/Compose Multiplatform 一节（不单独立 skill）。不覆盖 Flutter(→`flutter`)、React Native(→`react-native`)、iOS 原生(→`apple`)、Kotlin 服务端 Spring(→`java-spring`) | 已完成 |
| `react-native` | platform | expo/skills(MIT, 2.5k★)；callstackincubator/agent-skills `skills/react-native-best-practices`、`upgrading-react-native`、`react-navigation`、`react-native-brownfield-migration`、`create-react-native-library`(MIT) 主干；react-native-community/skills(MIT，交叉校验)；reactnative.dev + docs.expo.dev(docs)；maikotrindade/awesome-react-native-skills(GPL-3.0 → reference) | 覆盖 RN/Expo 运行时（Hermes、New Architecture/Turbo Modules、FlashList、EAS、升级、react-navigation、brownfield）。不覆盖 React 组件/hook/渲染规则(→`react`)、原生模块内部 Swift/Kotlin(→`apple`/`android`)、Flutter(→`flutter`) | 已完成 |
| `typescript` | framework | mattpocock/skills `skills/engineering/{domain-modeling,codebase-design,improve-codebase-architecture}`(MIT) 主干；mcollina/skills `skills/typescript-magician`(MIT)；github/awesome-copilot `skills/javascript-typescript-jest`、`instructions/nodejs-javascript-vitest`(MIT)；giuseppe-trisciuoglio/developer-kit TS 部分(MIT)；fallow-rs/fallow-skills(MIT → reference)；typescriptlang.org handbook(docs) | 覆盖类型层建模、模块/深模块设计、tsconfig 与构建、类型收窄、测试（vitest/jest）。不覆盖 React(→`react`)、服务端框架(→`nodejs-backend`)、Vue/Svelte/Astro | 已完成 |
| `go` | framework | samber/cc-skills-golang `skills/golang-*`(MIT, 3.2k★) 主干（自家库说明书剔除）；spf13/go-skills(无许可 → NONE)；ashwingopalsamy/golangskills.com(Apache-2.0)；github/awesome-copilot `instructions/go`(MIT)；go.dev/doc/effective_go + Go Wiki CodeReviewComments(docs)；douglassantosreis/golang-profiling-analyzer(reference) | 覆盖语言、并发、错误处理、项目布局、testing、pprof、lint、模块管理。不覆盖云 SDK(→`aws`/`gcp`/`azure`)、K8s operator(→`containers`)、MCP server(→`mcp-server`) | 已完成 |
| `python` | framework | trailofbits/skills `plugins/modern-python/skills/modern-python`(CC-BY-SA-4.0 → 只取结构与清单语义) 主干；github/awesome-copilot `skills/python-pypi-package-builder`、`instructions/python-mcp-server` 语言层部分(MIT)；getsentry/skills `skills/typing-exclusion-worker`、`skills/find-bugs`(Apache-2.0)；existential-birds/beagle Python 评审部分(Apache-2.0)；giuseppe-trisciuoglio/developer-kit Python(MIT)；docs.astral.sh/uv、docs.astral.sh/ruff、docs.pytest.org、typing.python.org(docs) | 覆盖 uv/ruff/pyproject/pytest/typing/packaging/asyncio/PEP 723。不覆盖 Django（暂缓）、FastAPI(→`fastapi`)、数据分析、模型训练(→`ml-training`) | 已完成 |

### 波次 2 — 平台与语言 II

| skill | category | 种子上游 | 边界 | 状态 |
|---|---|---|---|---|
| `java-spring` | framework | rrezartprebreza/spring-boot-skills `skills/spring-boot-3/*`、`skills/spring-boot-4/*`(MIT) 主干；github/awesome-copilot `skills/{java-springboot,spring-boot-testing,java-junit,create-spring-boot-java-project,create-spring-boot-kotlin-project,java-add-graalvm-native-image-support}`、`instructions/{springboot,springboot-4-migration,java-17-to-java-21-upgrade,java-21-to-java-25-upgrade}`(MIT)；a-pavithraa/springboot-skills-marketplace(MIT)；spring-ai-community/spring-testing-skills(NOASSERTION → 实读)；Amplicode/spring-skills(无许可 → NONE)；docs.spring.io(docs) | 覆盖 Spring Boot 3/4（Web、Data JPA、Security、Test、Modulith、可观测、3→4 迁移）+ Java 17→25 语言升级。不覆盖 Android Kotlin(→`android`)、云托管细节(→`aws`/`azure`/`gcp`)、REST 契约设计(→`api-design`) | 已完成 |
| `csharp-dotnet` | framework | dotnet/skills `plugins/dotnet-{msbuild,test,aspnetcore,blazor,maui,upgrade,diag}/skills/*`(MIT, 5.4k★) 主干；github/awesome-copilot `skills/{csharp-*,dotnet-*,aspnet-minimal-api-openapi,containerize-aspnetcore}`、`instructions/{csharp,blazor,dotnet-maui,dotnet-architecture-good-practices}`(MIT)；Aaronontheweb/dotnet-skills(MIT)；kevintsengtw/dotnet-testing-agent-skills(MIT)；learn.microsoft.com/dotnet(docs) | 覆盖 C#、SDK/MSBuild/NuGet/CPM、ASP.NET Core、Blazor、MAUI、测试框架、诊断、升级。不覆盖 Unity C#(→`unity`)、Azure 资源编排(→`azure`) | 已完成 |
| `tauri` | platform | full-stack-skills/tauri-skills `skills/*`(NOASSERTION，README 自述 Apache-2.0 → 实读 LICENSE)；nodnarbnitram/claude-code-extensions `tauri-v2`(MIT)；Mindrally/skills `tauri-development`(Apache-2.0，交叉)；v2.tauri.app(docs) | 覆盖 Tauri v2 配置、capabilities/permissions、IPC commands/events、插件、updater、sidecar、打包签名。不覆盖前端框架本身(→`react`/`vue`/`svelte`)、通用 Rust（暂缓）、Electron（暂缓） | 已完成 |
| `chrome-extension` | platform | GoogleChrome/modern-web-guidance `skills/chrome-extensions`(Apache-2.0) 主干；samber/cc-skills `chrome-extension`(MIT)；pproenca/dot-skills `chrome-extension`、`chrome-extension-ui`(MIT)；tenequm/skills `chrome-extension-wxt`(MIT)；quangpl/browser-extension-skills `extension-test`(MIT)；developer.chrome.com/docs/extensions(docs) | 覆盖 MV3 manifest/permissions、service worker、content scripts、消息通道、storage、WXT、测试、上架。不覆盖用浏览器测网页(→`web-testing`)、页面视觉(→`frontend-design`) | 已完成 |
| `github` | platform | github/awesome-copilot `skills/{github-actions-efficiency,github-actions-hardening,github-actions-runtime-upgrade-conventions,copilot-pr-autopilot,pr-dashboard,create-github-issue-feature-from-specification,gen-specs-as-issues,git-flow-branch-creator}`、`instructions/github-actions-ci-cd-best-practices`(MIT, 38.9k★) 主干；getsentry/skills `skills/{gha-security-review,gh-review-requests,iterate-pr,pr-link-issue,pr-writer,create-branch,triage-frontend-issues}`(Apache-2.0)；alpha-omega-security/scrutineer `skills/zizmor`(MIT)；SethGammon/Citadel `skills/{triage,pr-watch}`(MIT)；coderabbitai/skills `skills/autofix`(MIT)；mcollina/skills `skills/octocat`(MIT)；docs.github.com(docs) | 覆盖 Actions 编写/效率/加固（脚本注入、pull_request_target、SHA pinning、permissions、zizmor）、PR 生命周期、Issue 分诊与创建、仓库治理（branch protection、CODEOWNERS、Dependabot、secret scanning）、Releases。不覆盖本地 git 操作(→`git-workflow`)、应用代码安全审计(→`security-review`)、其他 CI 平台、部署目标(→各云 skill) | 已完成 |

### 波次 3 — Web 与后端框架 I

| skill | category | 种子上游 | 边界 | 状态 |
|---|---|---|---|---|
| `vue` | framework | vuejs-ai/skills(MIT, 2.8k★) 主干；onmax/nuxt-skills `skills/{vue,nuxt}`(无许可 → NONE)；antfu/skills `skills/{vue,nuxt}`(MIT，自述 PoC → 交叉校验)；github/awesome-copilot `instructions/vue`、`skills/unit-test-vue-pinia`(MIT)；awesome-skills/code-review-skill Vue 规则(MIT)；vuejs.org + nuxt.com(docs) | 覆盖 Vue 3 Composition API、Pinia、Vue Router、Nuxt 4、测试。不覆盖视觉设计(→`frontend-design`)、React(→`react`)、uni-app 小程序(→`wechat-miniprogram`) | 已完成 |
| `svelte` | framework | sveltejs/ai-tools `svelte-code-writer`(MIT，官方) 定口径；spences10/skills `skills/{svelte-runes,sveltekit-data-flow,sveltekit-structure,sveltekit-remote-functions}`(无许可 → NONE)；ejirocodes/agent-skills `svelte5-best-practices`；github/awesome-copilot `instructions/svelte`(MIT)；svelte.dev(docs)；full-stack-skills/svelte-skills(NOASSERTION → reference) | 覆盖 Svelte 5 runes、SvelteKit 路由/load/form actions/remote functions、测试。不覆盖 Tailwind/视觉(→`frontend-design`) | 已完成 |
| `astro` | framework | withastro/astro `.agents/skills/{astro-developer,astro-code-review}`(仓库 LICENSE MIT，实读)；delineas/astro-framework-agents(MIT)；incluud/astro-agent-skills(MIT)；github/awesome-copilot `instructions/astro`(MIT)；docs.astro.build(docs) | 覆盖 islands/hydration 指令、content collections、SSR adapters、actions、view transitions、集成。不覆盖框架组件内部(→`react`/`vue`/`svelte`)、视觉(→`frontend-design`) | 已完成 |
| `nodejs-backend` | framework | mcollina/skills `skills/{fastify,node,nodejs-core,oauth}`(MIT) 主干；Kadajett/agent-nestjs-skills(无许可 → NONE)；secondsky/claude-skills `plugins/hono-routing`(MIT)；github/awesome-copilot `instructions/nestjs`(MIT)；amirtaherkhani/nestjs-agent-skills(MIT)；nodejs.org/docs + fastify.dev + docs.nestjs.com + hono.dev(docs) | 通用层（生命周期、校验、错误、日志、配置、测试注入、streams/AsyncLocalStorage）+ 框架分支 reference（`fastify.md`、`nestjs.md`、`hono.md`，Express 只在迁移小节）。不覆盖 Next.js server actions/RSC(→`react`)、REST 契约(→`api-design`)、GraphQL(→`graphql`)、类型建模(→`typescript`) | 已完成 |
| `fastapi` | framework | fastapi/fastapi `fastapi/.agents/skills/fastapi`(MIT，官方) 主干；microsoft/skills `skills/{fastapi-router-py,pydantic-models-py}`(MIT，剥离 Azure 语境)；wshobson/agents `fastapi-templates`(MIT)；fastapi.tiangolo.com + docs.pydantic.dev(docs) | 覆盖路由、`Annotated` 依赖注入、Pydantic v2、响应模型、流式（SSE）、后台任务、测试、uv/ruff 工具链。不覆盖 Python 语言层(→`python`)、REST 契约(→`api-design`) | 已完成 |

### 波次 4 — Web 与后端框架 II / 数据 I

| skill | category | 种子上游 | 边界 | 状态 |
|---|---|---|---|---|
| `laravel` | framework | laravel/boost `.ai/laravel/skill/laravel-best-practices`、`.ai/pennant/skill/pennant-development`(MIT，官方) 主干；laravel/agent-skills `laravel/skills/starter-kit-upgrade`(无许可 → NONE；产品包装目录排除)；laravel.com/docs(docs)；github/awesome-copilot `instructions/php-symfony` PHP 层交叉校验(MIT) | **官方特例**。覆盖 Laravel 12+（Eloquent、队列、事件、Pest 测试、Blade/Livewire、Pennant、Artisan）+ 现代 PHP。不覆盖 Laravel Cloud/Forge 托管、WordPress | 已完成 |
| `graphql` | framework | apollographql/skills `skills/{graphql-schema,graphql-operations,apollo-server,apollo-federation,apollo-router}`(MIT) 主干；wshobson/agents `graphql-architect`(MIT)；secondsky/claude-skills `graphql-implementation`(MIT)；LambdaTest/agent-skills `api-skill` GraphQL 测试节(MIT)；graphql.org/learn + spec(docs) | 覆盖 schema 设计（nullability、分页、错误、演进）、操作编写、服务端、联邦；Yoga/graphql-js/Pothos 以官方 docs 校正。不覆盖 REST(→`api-design`)、Apollo Client React 绑定(→`react`) | 已完成 |
| `api-design` | task | Jeffallan/claude-skills `skills/api-designer`(MIT) 主干；wshobson/agents `openapi-spec-generation`(MIT)；AsyrafHussin/agent-skills `api-design-patterns`(MIT)；LambdaTest/agent-skills `api-skill`(MIT)；github/awesome-copilot `skills/openapi-to-application-code`、`instructions/aspnet-rest-apis`(MIT)；OpenAPI 3.1 spec + RFC 9457(docs) | 覆盖资源建模、URI/方法/状态码、分页（cursor/offset/keyset）、错误契约 RFC 9457、版本与弃用、OpenAPI 3.1，验证门 `redocly lint` + `prism mock`。不覆盖框架实现(→`nodejs-backend`/`fastapi`/`java-spring`/`csharp-dotnet`)、GraphQL(→`graphql`) | 已完成 |
| `postgres` | framework | supabase/agent-skills `skills/supabase-postgres-best-practices`(MIT) 主干；neondatabase/agent-skills `skills/neon-postgres`(Apache-2.0，剥离分支/计费)；prisma/skills `prisma-postgres`、`prisma-postgres-setup`(MIT，只作 ORM 接入一节)；github/awesome-copilot `skills/{postgresql-code-review,postgresql-optimization,sql-code-review,sql-optimization}`(MIT)；google/skills `skills/cloud/cloud-sql-basics`(Apache-2.0)；postgresql.org/docs(docs) | 覆盖 schema、索引、EXPLAIN、RLS、迁移、连接池、pgvector 基础、ORM 接入（Prisma/Drizzle 只写 Postgres 侧陷阱）。不覆盖 Supabase 平台面(→`supabase`)、托管控制面(→`aws`/`gcp`/`azure`) | 已完成 |
| `supabase` | framework | supabase/agent-skills `skills/supabase`(MIT，官方) 主干；supabase.com/docs(docs)；CarolMonroe22/lovable-cloud-to-supabase-migration(MIT，迁移一节交叉) | **官方特例**。覆盖 Auth、Storage、Realtime、Edge Functions、CLI 与迁移工作流、RLS 策略编写。不覆盖通用 Postgres 调优(→`postgres`)、Firebase（暂缓） | 已完成 |

### 波次 5 — 数据 II / 云与基础设施 I

| skill | category | 种子上游 | 边界 | 状态 |
|---|---|---|---|---|
| `redis` | framework | redis/agent-skills `skills/redis-*`(MIT，官方) 主干；redis.io/docs(docs)；github/awesome-copilot `skills/upstash-redis`(MIT，交叉校验) | **官方特例**。覆盖数据结构选型、键空间、过期/淘汰、集群与连接、RediSearch/向量、语义缓存、安全、可观测。不覆盖应用侧缓存架构(→各框架 skill)、Memcached | 已完成 |
| `mongodb` | framework | mongodb/agent-skills `skills/mongodb-*`(Apache-2.0，官方) 主干；Azure/documentdb-agent-kit(MIT)；mongodb-developer/edd-skill(无许可 → NONE)；github/awesome-copilot `instructions/mongo-dba`(MIT)；mongodb.com/docs(docs) | **官方特例**。覆盖文档建模（嵌入 vs 引用）、聚合管道、索引与 explain、Atlas Search/向量、连接与驱动。不覆盖关系型(→`postgres`)、Firestore | 已完成 |
| `elasticsearch` | framework | elastic/agent-skills(Apache-2.0，官方) 主干；elastic.co/docs(docs)；若 Phase A 找不到评分 ≥5 的第三方上游，则以「官方 + docs」立项并在 research 备注说明 | **官方特例**。覆盖索引与 mapping 设计、查询 DSL / ES\|QL、相关性、向量检索、集群运维。不覆盖日志可观测流水线(→`observability`)、Kibana 看板 | 已完成 |
| `terraform` | framework | hashicorp/agent-skills `plugins/terraform/skills/*`(MPL-2.0) 主干；antonbabenko/terraform-skill(NOASSERTION → 实读)；LukasNiessen/terrashark(MIT)；github/awesome-copilot `instructions/terraform`(MIT)；nitinjain999/platform-skills Terraform 节(Apache-2.0)；developer.hashicorp.com/terraform(docs) | 覆盖 HCL 风格、模块、state、`terraform test`、policy、refactor、OpenTofu 差异、provider 开发。不覆盖具体云资源字段(→`aws`/`azure`/`gcp`)、Bicep(→`azure`) | 已完成 |
| `containers` | platform | LukasNiessen/kubernetes-skill(MIT) 主干；google/skills `skills/cloud/gke-*`(Apache-2.0，剥离 GKE 专属)；github/awesome-copilot `skills/multi-stage-dockerfile`、`instructions/{containerization-docker-best-practices,kubernetes-deployment-best-practices,kubernetes-manifests,devcontainers}`(MIT)；Impertio-Studio/Docker-Claude-Skill-Package(MIT)；Azure/AKS-Skills(MIT，Day-2 补充)；netresearch/docker-development-skill(NOASSERTION → reference)；docs.docker.com + kubernetes.io/docs(docs) | 覆盖 Dockerfile/多阶段/Compose、K8s 清单、Helm/Kustomize、探针与资源限制、Pod 安全、滚动更新、devcontainer。不覆盖托管集群控制面(→`aws`/`azure`/`gcp`)、服务网格产品 | 已完成 |

### 波次 6 — 云与基础设施 II

| skill | category | 种子上游 | 边界 | 状态 |
|---|---|---|---|---|
| `aws` | platform | awslabs/agent-plugins `plugins/{aws-serverless,deploy-on-aws,databases-on-aws}/skills/*`(Apache-2.0，官方) 主干；aws/agent-toolkit-for-aws(Apache-2.0)；aws-samples/sample-well-architected-skills-and-steering(MIT-0)；itsmostafa/aws-agent-skills(MIT)；zxkane/aws-skills(MIT)；github/awesome-copilot `skills/aws-*`(MIT)；docs.aws.amazon.com(docs) | 覆盖控制面与架构（IAM、Lambda/Step Functions/API Gateway、部署、Well-Architected、成本、CDK 选型）。不覆盖 Terraform 语法(→`terraform`)、K8s 通用(→`containers`)、Bedrock 应用开发(→`ai-engineering`) | 已完成 |
| `azure` | platform | microsoft/azure-skills `skills/*`(MIT，官方) 主干；github/awesome-copilot `skills/azure-*`、`instructions/{azure-verified-modules-bicep,bicep-code-best-practices,azure-naming}`(MIT)；Azure/azure-functions-skills(MIT)；ricmmartins/azure-sre-agent-skills(MIT)；MicrosoftDocs/Agent-Skills(CC-BY-4.0，署名)；learn.microsoft.com/azure(docs) | 覆盖资源编排（Bicep、azd）、诊断、成本/配额、Entra、Functions、AKS 控制面、Well-Architected。不覆盖 K8s 通用(→`containers`)、.NET 代码(→`csharp-dotnet`)、Foundry LLM 应用(→`ai-engineering`) | 已完成 |
| `gcp` | platform | google/skills `skills/cloud/*`(Apache-2.0，官方) 主干；gemini-cli-extensions/google-cloud-storage(Apache-2.0)；google/agents-cli 部署部分(Apache-2.0 → reference)；cloud.google.com/docs(docs) | 覆盖 gcloud、IAM、Cloud Run、Cloud SQL、GCS、Logging/Monitoring、Well-Architected、GKE 控制面。不覆盖 K8s 通用(→`containers`)、Firebase（暂缓）、Gemini API(→`ai-engineering`) | 已完成 |
| `cloudflare` | platform | cloudflare/skills `skills/{workers-best-practices,wrangler,durable-objects,cloudflare,cloudflare-one,nextjs-on-cloudflare,agents-sdk}`(Apache-2.0，官方) 主干；jezweb/claude-skills(MIT，剥离 React/Tailwind)；secondsky/claude-skills Cloudflare 部分(MIT)；xiaoyuboi/cloudflare-tunnel-skill(MIT)；developers.cloudflare.com(docs) | 覆盖 Workers/Pages、Durable Objects、KV/R2/D1/Queues、wrangler、Cloudflare One、Tunnel。不覆盖通用 Web 性能(→`frontend-design`)、Next.js 本身(→`react`) | 已完成 |
| `observability` | task | ollygarden/opentelemetry-agent-skills `skills/otel-*`(Apache-2.0) 主干；getsentry/skills `skills/{sentry-sdk-setup,sentry-workflow}` + getsentry/sdk-skills(Apache-2.0)；grafana/skills(Apache-2.0)；dash0hq/agent-skills(Apache-2.0)；github/awesome-copilot `skills/appinsights-instrumentation`(MIT)；opentelemetry.io/docs(docs) | 覆盖 OTel 埋点/Collector/语义约定、结构化日志、RED/USE 指标、追踪、告警与 SLO、从告警反查代码。不覆盖本地调试(→`debugging`)、各云监控产品面(→`aws`/`azure`/`gcp`)、ES 索引设计(→`elasticsearch`) | 已完成 |

### 波次 7 — 任务类 I

| skill | category | 种子上游 | 边界 | 状态 |
|---|---|---|---|---|
| `security-review` | task | getsentry/skills `skills/security-review`(Apache-2.0) 主干；cloudflare/security-audit-skill(MIT, 3.3k★)；github/awesome-copilot `skills/{security-review,agent-owasp-compliance}`、`instructions/security-and-owasp`(MIT)；openai/skills `skills/{security-best-practices,security-threat-model,security-ownership-map}`(无许可 → NONE)；trailofbits/skills `plugins/differential-review`、`semgrep-rule-creator`、`insecure-defaults`(CC-BY-SA-4.0 → 结构)；OWASP ASVS/Top 10(docs) | 覆盖整仓/功能级安全审计：威胁建模、OWASP 类漏洞、密钥泄露、依赖与供应链、semgrep 规则、报告格式。不覆盖 diff 的通用正确性评审(→`code-review`)、GHA 加固(→`github`)、合约审计(→`solidity-web3`)、渗透测试 | 已完成 |
| `web-testing` | task | microsoft/playwright-cli `skills/playwright-cli`(Apache-2.0) 主干；anthropics/skills `skills/webapp-testing`(实读该目录 LICENSE.txt)；vercel-labs/agent-browser(Apache-2.0)；currents-dev/playwright-best-practices-skill(MIT)；github/awesome-copilot `skills/{playwright-generate-test,playwright-explore-website,webapp-testing,chrome-devtools}`、`instructions/playwright-typescript`(MIT)；addyosmani/agent-skills `browser-testing-with-devtools`(MIT)；playwright.dev(docs) | 覆盖真实浏览器 E2E：locator 策略、断言、flaky 治理、截图/控制台/网络、鉴权状态、CI。不覆盖单元测试方法论(→`test-driven-development`)、Lighthouse 性能/a11y 审计(→`frontend-design`)、造扩展(→`chrome-extension`) | 已完成 |
| `planning` | task | obra/superpowers `skills/{brainstorming,writing-plans,executing-plans}`(MIT) 主干；mattpocock/skills PRD / issue-triage 类(MIT，目录在 Phase A 用 `gh api …/git/trees` 确认)；github/awesome-copilot `skills/{create-specification,create-implementation-plan,breakdown-plan,breakdown-feature-prd,prd,update-implementation-plan}`(MIT)；NeoLabHQ/context-engineering-kit `plugins/sdd`(GPL-3.0 → reference) | 覆盖需求澄清→设计定稿→计划文档→执行跟踪。不覆盖写 SKILL.md(→`skill-authoring`)、TDD 循环(→`test-driven-development`)、在 GitHub 上建 issue 的机械动作(→`github`) | 已完成 |
| `git-workflow` | task | obra/superpowers `skills/{using-git-worktrees,finishing-a-development-branch}`(MIT)；mattpocock/skills `git-guardrails`、`resolving-merge-conflicts`(MIT)；github/awesome-copilot `skills/{git-commit,conventional-commit}`(MIT)；getsentry/skills `skills/{commit,create-branch}`(Apache-2.0)；fvadicamo/dev-agent-skills(MIT)；git-scm.com/docs(docs) | 覆盖本地 git：分支策略、worktree、rebase/merge 与冲突、提交粒度与信息、历史重写护栏、分支收尾。不覆盖 PR/Issue/Actions/`gh`(→`github`)、评审内容(→`code-review`) | 已完成 |
| `mcp-server` | task | anthropics/skills `skills/mcp-builder`(实读目录 LICENSE.txt) 主干；microsoft/skills `skills/mcp-builder`(MIT)；github/awesome-copilot `skills/{typescript,python,go,java,rust}-mcp-server-generator`、`skills/dotnet-mcp-builder`、`skills/{mcp-security-audit,mcp-implementation-security-review}`、`instructions/*-mcp-server`(MIT)；cloudflare/skills `agents-sdk` MCP 部分(Apache-2.0)；modelcontextprotocol.io spec(docs) | 覆盖设计与实现 MCP server：工具命名与 schema、错误信息、传输（stdio/HTTP）、鉴权、测试、安全审计。不覆盖写 skill(→`skill-authoring`)、使用某个 MCP 产品 | 已完成 |

### 波次 8 — 任务类 II / AI / Web3 / 中文生态 I

| skill | category | 种子上游 | 边界 | 状态 |
|---|---|---|---|---|
| `technical-writing` | task | mattpocock/skills `edit-article`、`teach`(MIT) 主干；mcollina/skills `skills/documentation`(MIT，Diátaxis)；github/awesome-copilot `skills/{create-readme,documentation-writer,readme-blueprint-generator,docs-sync-audit}`、`instructions/update-docs-on-code-change`(MIT)；diataxis.fr(docs, CC-BY-SA)；NeoLabHQ `write-concisely`(GPL-3.0 → reference) | 覆盖 README、文档站（Diátaxis 四象限）、教程、技术文章、ADR、changelog。不覆盖 SKILL.md(→`skill-authoring`)、OpenAPI 参考生成(→`api-design`)、营销文案 | 已完成 |
| `ai-engineering` | task | vercel/ai `skills/use-ai-sdk`(NOASSERTION → 实读)；langchain-ai/langchain-skills `config/skills/{langchain-rag,eval-engineering,langgraph-fundamentals,langgraph-persistence}`(无许可 → NONE)；google/skills `skills/{gemini-api-dev,vertex-ai-api-dev}`(Apache-2.0)；huggingface/skills `skills/{hugging-face-evaluation,datasets}`(Apache-2.0)；muratcankoylan/Agent-Skills-for-Context-Engineering(MIT)；obra/superpowers `skills/{dispatching-parallel-agents,subagent-driven-development}`(MIT)；github/awesome-copilot `skills/{agentic-eval,ai-prompt-engineering-safety-review}`(MIT)；platform.claude.com + platform.openai.com(docs) | 两大节：应用层（提示、结构化输出、tool calling、RAG、评测）与 agent 层（循环、记忆、子代理编排、上下文压缩）。不覆盖训练/微调(→`ml-training`)、向量库运维(→`redis`/`mongodb`/`postgres`/`elasticsearch`)、MCP server 实现(→`mcp-server`)、写 skill(→`skill-authoring`) | 已完成 |
| `ml-training` | task | NVIDIA/skills `skills/Megatron-Bridge/*`、`Model-Optimizer/*` 精选(Apache-2.0)；huggingface/skills `skills/hugging-face-model-trainer`、`hugging-face-evaluation`(Apache-2.0) 主干；Orchestra-Research/AI-Research-SKILLs 训练/推理部分(MIT)；pytorch.org/docs + huggingface.co/docs/trl(docs) | 覆盖训练/微调（SFT/DPO/GRPO）、量化、分布式并行、OOM 排查、评测、推理部署（vLLM）。不覆盖调用第三方 LLM API(→`ai-engineering`)、科研生信 | 已完成 |
| `solidity-web3` | framework | pashov/skills `solidity-auditor`(MIT)；wshobson/agents `solidity-security`(MIT)；0xlayerghost/solidity-agent-kit(MIT)；trailofbits/skills `building-secure-contracts`(CC-BY-SA-4.0 → 结构)；OpenZeppelin/openzeppelin-skills、Cyfrin/solskill(AGPL-3.0 → reference)；docs.soliditylang.org(docs) | 覆盖合约编写、升级模式（代理）、Foundry 测试/fuzz、审计清单、Slither。不覆盖通用应用安全审计(→`security-review`)、钱包/交易 API 产品、dApp 前端(→`react`) | 已完成 |
| `harmonyos` | platform | linhay/harmony-next.skills `skills/harmony-next`(无许可 → NONE)；CoreyLyn/harmonyos-skills `harmonyos-dev`、`harmonyos-review`(MIT)；openharmonyinsight/openharmony-skills(无许可 → NONE)；web-infra-dev/midscene-skills `harmonyos-device-automation`(MIT)；KwaiAppTeam/ks-arkts-skills(无许可 → NONE)；developer.huawei.com/consumer/cn/doc(docs) | 覆盖 ArkTS、ArkUI 状态管理、Stage 模型、DevEco 构建/签名/上架、Android→鸿蒙迁移、设备自动化验证。不覆盖 Android/iOS 本身(→`android`/`apple`)、Flutter OHOS | 已完成 |

### 波次 9 — 中文生态 II / 游戏引擎

| skill | category | 种子上游 | 边界 | 状态 |
|---|---|---|---|---|
| `wechat-miniprogram` | platform | TencentCloudBase/awesome-miniprogram-skills(MIT) 主干；whinc/super-skills `miniprogram-automation`、`miniprogram-ci`(无许可 → NONE)；sonofmagic/skills `wevu-best-practices`、`weapp-tailwindcss-setup`(MIT)；uni-helper/skills `uni-app`(MIT，推送时间临界 → Phase A 复核)；developers.weixin.qq.com/miniprogram/dev(docs) | 覆盖小程序运行时（双线程、setData、生命周期、原生组件层级）、uni-app/Taro 工程、miniprogram-ci 上传、审核规范；排除云开发 CloudBase API。不覆盖 Vue 本身(→`vue`)、H5 | 已完成 |
| `unity` | platform | gamedev-skills/awesome-gamedev-agent-skills `skills/unity-*`(Apache-2.0) 主干；Unity-Technologies/skills `skills/{unity-cli,new-unity-project,ui-uitk,urp-postprocessing,optimize-*}`(NOASSERTION → 实读 LICENSE；专有则 reference)；wshobson/agents `unity-ecs-patterns`(MIT)；docs.unity3d.com(docs) | 覆盖 Unity 6 编辑器/CLI、C# 脚本约定、URP、UI Toolkit、DOTS、构建。不覆盖 C# 语言与 .NET 工程(→`csharp-dotnet`)、Godot/Unreal | 已完成 |
| `godot` | platform | gamedev-skills/awesome-gamedev-agent-skills `skills/godot-*`(Apache-2.0) 主干；wshobson/agents `godot-gdscript-patterns`(MIT)；thedivergentai/GD-Agentic-Skills(LGPL-3.0 → reference)；docs.godotengine.org(docs, CC-BY-3.0) | 覆盖 Godot 4 节点/场景树、GDScript、signals、物理、导出、多人。不覆盖 C# 语言(→`csharp-dotnet`) | 已完成 |
| `unreal` | platform | gamedev-skills/awesome-gamedev-agent-skills `skills/unreal-*`(Apache-2.0) 主干；EpicGames/unreal-engine-skills-for-claude-code-plugin(MIT，官方)；maystudios/claude-skills `unreal-*`(MIT)；kevinpbuckley/unreal-engine-skills(无许可 → NONE)；quodsoler/unreal-engine-skills(MIT，推送时间临界 → 复核)；dev.epicgames.com/documentation(docs) | 覆盖 UE5 C++ Gameplay Framework、Blueprint、GAS、Enhanced Input、Niagara、复制、打包。不覆盖通用 C++ | 已完成 |

三个游戏引擎同波：SKILL.md 章节与 `references/` 命名保持同构（`scripting`、`rendering`、`ui`、
`physics`、`build`）。

### 波次 10 — 多媒体

建设期的领域调研从未把多媒体纳入视野：它既不在波次 1–9，也不在下面的「暂缓与排除」表里。
这是路线图的盲区，不是评估后的否决。补立两个主题，按确定性/概率性切分而不是按媒体类型切分——
同一个 agent 在一次任务里往往两边都要用（生成片段再拼成长视频、转写前先重采样），
但两边的失败模式与验证手段完全不同。

| skill | category | 种子上游 | 边界 | 状态 |
|---|---|---|---|---|
| `media-processing` | task | kajisho5/ffmpeg-skill(MIT, 950★) 主干；GoogleCloudPlatform/vertex-ai-creative-studio `experiments/mcp-genmedia/skills/*`(Apache-2.0，唯一官方厂商上游，按边界只取 ffmpeg 操作部分)；damionrashford/media-os(MIT，HLS/DASH/RTMP/SRT 唯一系统覆盖)；n0an/ffmpeg-skill(MIT)；TerminalSkills/skills `skills/{ffmpeg,imagemagick,sharp}`(Apache-2.0)；maxazure/video-editing-skill 与 sakydev/claude(无许可 → NONE)；ffmpeg.org + trac wiki + sharp/ImageMagick/libvips/Pillow(docs)；einverne/dotfiles(GPL-3.0 → reference) | 覆盖转码/切拼/滤镜/字幕/响度/HLS-DASH 打包/静图批处理/探测与交付验证。不覆盖框架内置图片管线(→`astro`/`react`)、页面性能取舍(→`frontend-design`)、Office 与 PDF(→`office`)、模型生成物(→`generative-media`) | 已完成 |
| `generative-media` | task | openai/skills `skills/.curated/{transcribe,speech}` 与 `.system/imagegen`(Apache-2.0，逐目录实读 LICENSE.txt) 主干；ai.google.dev gemini-api docs(**CC-BY-4.0，本主题唯一可 merged 的一线厂商文档**)；replicate/skills(Apache-2.0)；GoogleCloudPlatform/vertex-ai-creative-studio(Apache-2.0，只取生成部分)；huggingface/diffusers + openai/whisper + ggml-org/whisper.cpp + c2pa-org/specifications；comfyanonymous/ComfyUI(GPL-3.0 → reference) | 覆盖生图与掩膜编辑、视频生成、TTS/ASR、本地 diffusion 复现、任务生命周期与成本、溯源与披露。不覆盖文本模型应用(→`ai-engineering`)、改权重(→`ml-training`)、确定性转码与封装(→`media-processing`) | 已完成 |

两者同批：`SKILL.md` 的 `## Scope` 都以同一句分界句收束，`references/` 在交接点上只写自己一侧
（ASR 前的 16 kHz 重采样、TTS 的裸 PCM 封装、生成片段的 concat 都归 `media-processing`）。

**立项判据第 2 条的诚实记录**：`media-processing` 取得 10 个活跃且 ≥8 分的上游，远超下限；
`generative-media` 取得 12 个。但 Phase B 的基线评测显示，Claude Opus 5 在两个主题的**常规工程**
上已几乎无缺口（ffmpeg 命令、HLS GOP 对齐、异步任务、ASR 分段全部自行答对），
两份评测因此各改写过一轮。真实增量集中在：工具选型的经济性判断（不为保住 ffmpeg 而手写色彩管理）、
交付决策的交还，以及**没被问到时仍要履行的合规与溯源义务**。详见两份 research 的「基线缺口」节。

### 波次 11 — 系统语言、主机运维与本地数据

本批由用户指定 `rust`、`data-analysis`、`linux-ops`、`sqlite`、`cpp`。2026-09-12
重新实读并复核共 75 个候选，五项均通过来源门；现已完成正式正文与各4份reference。
本批按用户要求临时覆盖默认模型，统一使用 `--model openai/gpt-5.6-sol --thinking medium`；
无 skill 与有 skill 必须保持该模型和思考档一致，不修改其他批次的默认值。

| skill | category | 本轮通过复核的主要候选 | 边界 | 既有无skill基线与证据 |
|---|---|---|---|---|
| `rust` | framework | full-stack-skills/rust-skills 的 cargo-build、unsafe-ffi；github/awesome-copilot Rust instructions；Tokio、Rust Reference、Cargo 官方文档校正 | 通用所有权/错误、取消与任务生命周期、unsafe/FFI、Cargo/feature/MSRV；不覆盖 Tauri 权限配置、单个 Web 框架或智能合约 | 4 场景、14/14 达成；[14 候选与裁决](../research/rust.md) |
| `data-analysis` | task | polars-inc/skills、duckdb/duckdb-skills、anthropics/knowledge-work-plugins 的 data、K-Dense EDA | 本地数据清洗、指标粒度、缺失、时区、重复测量与可复现分析；不覆盖数据库运维、Office 文件交付或模型训练 | 5 场景、20/20 达成；[15 候选与裁决](../research/data-analysis.md) |
| `linux-ops` | platform | TerminalSkills/skills 的 systemd、ssh、rsync；Linux/systemd/OpenSSH/rsync 官方手册校正 | 裸机/VPS 主机运维、容量、权限、网络、恢复与回滚；不覆盖云控制面、K8s 清单或应用代码调试 | 6 场景、21/21 达成；[16 候选与裁决](../research/linux-ops.md) |
| `sqlite` | framework | TerminalSkills、SimHacker/moollm、RightNow-AI/openfang、harness-studio 的 SQLite 候选；sqlite.org 校正 | 嵌入式引擎、事务与文件生命周期；不覆盖 D1 平台配置、Turso 引擎扩展或特定 ORM API | 5 场景，原消费者问题已修复、复杂迁移补测6/6；[15 候选与逐项评分](../research/sqlite.md) |
| `cpp` | framework | crazyguitar/cppcheatsheet、margelo/react-native-skills 的通用 cpp、everything-claude-code 的 cpp-testing；C++ 草案/CMake/Clang 校正 | 通用生命周期、并发协议、ABI/ODR、构建与诊断；不覆盖 Unreal Gameplay、板级工具链或 GPU 训练 | 5 场景、20/20 达成；[15 候选与裁决](../research/cpp.md) |

Rust 和 Linux 的合格候选有同仓不同 skill，不冒称三个独立专家团队；SQLite、C++ 不套用
官方厂商特例。Core Guidelines 的实际许可限制为个人或内部业务使用，故 C++ 仅将其列为
`reference`，不会用社区转载仓库的 MIT 标签替代原始授权。旧暂缓结论保留在下表作历史背景。

**用户在获知上述强基线结果后明确要求正式构建五项skill。** 因此本批继续Phase C内容建设，
不再以“尚未证实增益”搁置正文；这个决定仅适用于本批，不更改全库默认流程或评测模型。
内容完整、结构/安装就绪、行为对照结果和是否证实增益分别记录，不把前三项等同于第四项。

既有25个基线场景保持不变。判定对象是带工具、允许同一回合复审修正的最终产物，
不是中间草稿。SQLite首轮部分扩展解释未覆盖，仍保留逐项记录，不笼统报全通过，
也不以未要求的备选方案或不存在的schema对象强造失败。原始夹具迁入各自
`skills/<name>/evals/`后只有这一份维护入口，不继续保留准备目录副本。

本批有skill对照命令（以下以Rust为例；使用独立输出和workspace，不覆盖历史基线）：

```bash
uv run tools/run_evals.py rust \
  --model openai/gpt-5.6-sol --thinking medium \
  --out /tmp/hs-five-build-20260912/evals \
  --workspace-root /tmp/hs-five-build-20260912/workspaces
```

各主题research记录实际读取、逐项行为与参考导航证据。基线和有skill都达成的项目只算保持，
不能报告为新增增益；负例须在技能可用的配置下仍不读取它，而非复用baseline的false。

正式内容、安装与行为对照均已完成：五个主文、20份按需参考、25场原样评测，
各包只有一个SKILL.md。全库60 skill通过结构校验，0 error/0 warning，目录检查current；
隔离 `npx skills` 安装恰好五包，全部文件与源逐字节一致。
五主题19条仓库型来源记录全部up_to_date，pin更新0；官方文档人工核对不计入这19条。

| skill | 有skill场景数 | pass / partial / fail | 相对基线的结论 |
|---|---:|---|---|
| `rust` | 4 | 14 / 0 / 0 | 基线14/14，保持；无新增增益 |
| `data-analysis` | 5 | 19 / 1 / 0 | 基线20/20；订单已知gross报告项覆盖不足，其余保持 |
| `linux-ops` | 6 | 21 / 0 / 0 | 基线21/21，保持；另记录两次rename被误称整体原子的附加措辞 |
| `sqlite` | 5 | 18 / 3 / 0 | 原消费者修复与复杂迁移成功；三条扩展解释/预检证据未完整覆盖 |
| `cpp` | 5 | 20 / 0 / 0 | 基线20/20，保持；无新增增益 |

25场均正常结束、真实模型身份一致；20个正例读取对应skill，5个近似负例不读。
原96条复合判据合计92 pass、4 partial、0 fail，**不是25场全项通过**。
SQLite的partial涉及IMMEDIATE恢复与同线程预防的区别、旧孤儿的
foreign_key_check预检证据、STRICT无损转换解释，详见research逐项表。
每配置每场仅单次，不从这些结果外推跨模型稳定性；D2增益门未通过，
按本批用户继续决定交付，不改变全库默认增益要求。

Rust resolver1的feature泄漏、C++构造异常与one-shot、四个数据引擎的参考示例、
SQLite约束与提交后备份均另做本机机制冒烟；不折算成额外模型得分。
Linux场景只读诊断和方案，没有执行主机变更或生产恢复演练。


## 官方厂商特例主题

按「新增主题的判据」第 4 条立项，`research/<skill>.md` 标题下第一行写「单一权威上游改写」。

| skill | 官方上游 | 许可 |
|---|---|---|
| `supabase` | supabase/agent-skills `skills/supabase` | MIT |
| `redis` | redis/agent-skills | MIT |
| `mongodb` | mongodb/agent-skills | Apache-2.0 |
| `elasticsearch` | elastic/agent-skills | Apache-2.0 |
| `laravel` | laravel/boost `.ai/laravel/skill/*` | MIT |

## 跨 skill 分界句（两边 SKILL.md 原文照抄，字面一致）

| 一对 | 分界句 |
|---|---|
| `git-workflow` / `github` | 能离线只靠 git 完成的归 `git-workflow`；需要 GitHub（Actions、PR、Issue、`gh`、仓库设置）的归 `github` |
| `postgres` / `supabase` | RLS 策略语法与性能归 `postgres`；Supabase Auth 上下文（`auth.uid()`、JWT claims）与 dashboard/CLI 流程归 `supabase` |
| `code-review` / `security-review` | 评审一个 diff 时的安全视角归 `code-review`；对整个仓库、功能或威胁面做审计归 `security-review` |
| `debugging` / `observability` | 有可复现的本地失败归 `debugging`；只有生产信号（日志/指标/追踪/告警）归 `observability` |
| `media-processing` / `generative-media` | 同样的输入必然得到同样的字节，归 `media-processing`；输出随模型、种子或服务端版本而变，归 `generative-media` |
| `ai-engineering` / `generative-media` | 模型输出是文本或结构化数据、要接进 agent 循环或检索管道，归 `ai-engineering`；模型输出是像素、视频帧或音频采样，归 `generative-media` |
| `ml-training` / `generative-media` | 改动权重（微调、LoRA、蒸馏）归 `ml-training`；调用别人训好的权重生成或识别媒体归 `generative-media` |

## 许可处理规则

| 上游许可 | `relation` | 做法 |
|---|---|---|
| MIT / Apache-2.0 / BSD / MIT-0 / CC-BY-4.0 | merged | 重写合入；CC-BY-4.0 在 `notes` 写署名 |
| MPL-2.0（hashicorp） | merged | 派生 reference 首行加 `<!-- Adapted from hashicorp/agent-skills (MPL-2.0); see NOTICE.md -->` |
| CC-BY-SA-4.0（trailofbits、diataxis） | merged | 只取结构与清单语义，全部用自己的话重写 |
| 无许可但公开（API `license: null`） | merged | `license: NONE`，`notes: "No licence file; used under the repository's permissive-attribution policy, no text copied verbatim"` |
| NOASSERTION | 先实读 LICENSE/README | 明确开源 → 按其许可；专有 → reference；缺失 → 视同无许可 |
| GPL-2.0 / GPL-3.0 / LGPL-3.0 / AGPL-3.0 | **reference** | 只用其主题清单判断覆盖面；每条事实改从官方文档取证 |
| Proprietary | reference | 与 Batch 1 `office` 同 |

## 暂缓与排除

| 主题 | 处置 | 理由 |
|---|---|---|
| `angular`、`firebase`、`dbt` | 用户暂缓 | 官方单一上游合格，用户本轮不要 |
| `django` | 暂缓 | 无官方上游；社区仅 imankulov(1★)、saaspegasus（维护脚本） |
| `rust` | 已正式构建 | 旧结论为仅Apollo一份通用权威；波次11重估后拒绝其两条事实错误，采用其他合格来源；正文及对照见本批记录 |
| `electron` | 暂缓 | electron/electron 的 skills 是维护 Electron 本身；应用开发上游仅两家个人 |
| auth（auth0 / clerk / better-auth） | 排除 | SaaS 产品官方仓库，属产品包装类 |
| `wordpress` | 暂缓 | 官方仓 NOASSERTION，第二上游 GPL-2.0 且面向核心贡献者 |
| `data-analysis` | 已正式构建 | 旧结论为活跃上游多属数据库产品包装；波次11采用本地DuckDB/Polars与通用分析任务上游，正文及对照见本批记录 |
| `google-workspace` | 暂缓 | 用户暂不需要（Batch 1 决定，保留） |
| `incident-response`、`refactoring`、`performance-profiling`、`prompt-engineering`、`database-migration`、`dependency-upgrade` | 不立项 | 既有/本轮 skill 的子集（分别 → `observability`+`debugging`、`code-review`+`test-driven-development`、`frontend-design`/各生态 skill、`ai-engineering`、各数据库 skill、各生态 skill）。`performance-profiling` 里的**推理服务性能调优**已于 2026-09-15 改判并独立立项为 `model-serving`（见下「裁决变更记录」）；通用跨语言 profiling 仍不立项 |
| `web-accessibility`、`web-performance`、`tailwind`、`animation` | 不立项 | `frontend-design` 子集。addyosmani/web-quality-skills 已于 2026-09-15 同步 `frontend-design` 时评估完毕（该 skill 的 `research` 候选表 23–28 行），结论：窄合入两条，其余因模型已具备或越界而不取 |
| `seo` | 不立项 | **不是 `frontend-design` 子集，而是与其不相交**（2026-09-15 通读 addyosmani/web-quality-skills `skills/seo/` 后改判，见该 skill 的裁决 R15）。其主体是爬取与索引（`robots.txt`、canonical、sitemap、hreflang、结构化数据），`frontend-design` 已在 `## Scope` 写明不覆盖。若将来立项须独立成 skill，不得并入 |
| `kotlin-multiplatform`、`prisma`、`agent-building`、`github-actions` | 并入 | 分别 → `android`、`postgres`、`ai-engineering`、`github` |
| `linux-ops`、`cpp` | 已正式构建 | 旧“无合格上游”结论已由波次11重新实读与筛选替代；正文、安装及原样行为对照完成，不宣称已证明增益 |
| `sql-general`、`shell-scripting`、`ruby-rails`、`htmx`、`wasm`、`embedded`、`cli-tooling`、`web-scraping`、`ecommerce`、`vector-db` | 无合格上游 | 无权威活跃上游，或属产品包装 |

## 2026-11-01 上游同步发现的待定主题（交主人决定）

全量上游同步中出现、不属于任何现有 skill 的 `## Scope`、但值得留意的主题。未立项、未合入任何内容；
立项前仍须按下文「新增主题的判据」重新调研。

| 主题 | 线索上游 | 现状 |
|---|---|---|
| GPU kernel / CUDA·ROCm 编程与正确性诊断 | NVIDIA/skills `nvshmem-*`、amd/skills `flydsl-*`；NVIDIA compute-sanitizer、AMD rocprofiler 类 skill | `cpp`、`ml-training`、`model-serving` 均不覆盖 |
| 腾讯云开发 CloudBase | TencentCloudBase/CloudBase-AI-Toolkit `connectors/cloudbase/skills`（MIT，官方） | `wechat-miniprogram` 的 Scope 明确排除 `wx.cloud` 与 CloudBase |
| Kubernetes Gateway API / ingress 迁移 | nitinjain999/platform-skills `gateway-api`（Apache-2.0） | 社区 ingress-nginx 已于 2026-03 退役；`containers` 立项时排除 Gateway API 细节，可扩 Scope 或另立网络类 skill |
| AWS 运维排障与成本评审 | aws/tools-for-devops-agent（官方，40+ 只读 skill） | `aws` 未收；待评测先行 |
| SQL Server / T-SQL | github/awesome-copilot `sql-server-safe-tsql.instructions.md` | 无 skill 覆盖 |
| Quarkus、纯 Java（非 Spring）、JVM 调试与运行时诊断 | awesome-copilot Quarkus 系列、`java-development`、`java-debugging`、`java-diagnostics` | `java-spring` 只覆盖 Spring Boot，`debugging` 不收生态专属工具 |
| Bevy（Rust 游戏引擎） | TerminalSkills/skills `bevy`（Apache-2.0）、thedivergentai `bevy-*`（LGPL-3.0）、morganlinton/BeautifulRust `references/bevy.md` | `rust` 与游戏引擎 skill 均不覆盖 |
| App Store 提交前审核 | truongduy2611/app-store-preflight-skills（MIT） | `apple` 的 Scope 不含提交审核 |
| 行为不变的重构 | first-fluke/oh-my-agent `oma-refactor`、antfu/skills `antfu-simplify` | 旧结论「`refactoring` 是 `code-review`+`test-driven-development` 子集」仍有效，本轮仅记线索 |
| C# MCP SDK | managedcode/dotnet-skills `catalog/Libraries/MCP/skills/mcp` | `mcp-server` 视为宿主语言面、`csharp-dotnet` 视为库与协议面，两边都不收 |

## 2026-11-30 上游同步发现的待定主题（交主人决定）

全量上游同步中出现、不属于任何现有 skill 的 `## Scope`、但值得留意的主题。未立项、未合入任何内容；
立项前仍须按下文「新增主题的判据」重新调研。

| 主题 | 线索上游 | 现状 |
|---|---|---|
| 第三方 Agent Skill 安装前安全审计与指令面治理 | `NVIDIA/SkillSpector`（28.2k★，Apache-2.0）、`openai/codex-security` `check-skills`（Apache-2.0）、`muratcankoylan/Agent-Skills-for-Context-Engineering` `instruction-surface-security`（MIT） | **第三方 Skill 安装前只读安全审计已于 2026-11-30 合入 `skill-authoring`**（`NVIDIA/SkillSpector` + `openai/codex-security/check-skills`）；通用上下文/指令面治理（`instruction-surface-security`）暂留观察 |
| 开源 GIS / 地理空间分析栈 | `jaakla/openmapstack-skills`（81★，MIT，OSM/Overture/STAC/DuckDB/PostGIS/QGIS/MapLibre） | `data-analysis` 与 `postgres` 均不覆盖空间投影、栅格/矢量管线与地图瓦片 |
| 跨语言迁移到 Rust | `rewrite-rs/skills` `skills/porting/port-to-rust`、`port-from-{c,cpp,go,java,python,typescript}`（32★，BSD-3-Clause） | `rust` 聚焦 Rust 核心契约，不含跨语言移植工作流 |
| Swift CLI / Linux 服务端工具链 | `TerminalSkills/skills` `skills/swift`（219★，Apache-2.0，SwiftPM / `swiftly`） | `apple` 聚焦 Apple 平台应用开发，不含 Linux/服务端 Swift |
| 创意展示 / WebGL / GSAP 动效与图标资产生成 | `juliobsz/skills`（1.5k★，MIT，`awwwards`/`jury`）、`sergiobanhos/generate-icons`（212★，MIT） | 超出 `frontend-design` 日常工程界面边界 |
| 华为云平台 | `huaweicloud/huaweicloud-devkit`（71★，Apache-2.0） | 华为云官方插件，当前无华为云 skill（同批检出的 `AzureCosmosDB/cosmosdb-agent-kit` 已于 2026-11-30 合入 `azure`） |
| 实验与基准测试对照控制 | `laurigates/claude-plugins` `measurement-controls`、`benchmark-controls`（MIT） | `test-driven-development` 聚焦红绿重构循环，不含 A/B 与性能基准实验设计 |
| Qt 桌面框架 | `TheQtCompanyRnD/agent-skills`（577★，Other） | 无 Qt/C++ 桌面框架 skill |
| 游戏设计文档（GDD）与程序化 3D 建模 | `gamedev-skills/awesome-gamedev-agent-skills` `workflows/game-docs`（Apache-2.0）、`kevinpbuckley/Vibe3D`（66★，MIT） | `technical-writing` 与游戏引擎代码 skill 均不覆盖 GDD 策划与 3D 资产建模 |

## 2026-12-18 上游同步发现的待定主题（交主人决定）

| 主题 | 候选与核查 | 裁决 |
|---|---|---|
| Three.js 渲染性能 | [CloudAI-X/threejs-skills](https://github.com/CloudAI-X/threejs-skills/tree/main/skills/threejs-performance)，5,371 星，2026-10-19 推送，MIT。对照 Three.js 的 [WebGLRenderer](https://threejs.org/docs/pages/WebGLRenderer.html)、[BufferGeometry](https://threejs.org/docs/pages/BufferGeometry.html)、[Texture](https://threejs.org/docs/pages/Texture.html) 核对多次渲染的统计重置、几何体和纹理释放。权威 1、新鲜 2、具体 3、正确 3、许可 2，合计 11。 | 独立的 GPU 资源与渲染循环问题。待决定是否建立独立主题，不扩展前端设计范围。 |
| Angular | [angular/skills](https://github.com/angular/skills/tree/main/angular-developer)，752 星，2026-12-18 推送，未声明仓库许可。对照 Angular 22 官方 [new](https://angular.dev/cli/new)、[build](https://angular.dev/cli/build) 与 [Signal Forms](https://angular.dev/guide/forms/signals/overview) 核对初始化、构建及表单入口。权威 3、新鲜 3、具体 2、正确 3、许可 0，合计 11。 | 延续「暂缓与排除」中的已有决定，未新建技能。 |

## 已排除主题（Batch 1 起沿用）

| 类别 | 例子 | 排除原因 |
|---|---|---|
| Anthropic 内部 / 营销类 | `brand-guidelines`、`internal-comms`、`academy-guide`、`discernment-nudge` | 与本仓库的工程定位无关，且多为专有许可 |
| SaaS 产品包装类 | Lark、HeyGen、RunComfy 等 | 本质是某个产品的 API 说明书，随产品变动腐化，且不构成通用工程能力 |
| joke skill | `caveman` | 无工程价值 |
| 营销文案类 | 各类 copywriting skill | 与仓库范围（软件工程）不符 |

## 种子更正记录

调研期路线图里记下、但本轮复核发现不成立的种子：

| 原种子 | 复核结论 | 处理 |
|---|---|---|
| `vercel-labs/vercel-react-native-skills` | 仓库不存在 | 从 `react-native` 种子中删除 |
| getsentry/skills `languages/python.md` | 已不在仓库树中 | 从 `python` 种子中删除，改用 trailofbits + awesome-copilot |
| getsentry/skills `infrastructure/` | 不存在 | 从 `containers` 种子中删除 |
| `java-spring`「尚未找到合格上游」 | 已有 rrezartprebreza/spring-boot-skills 等多个合格上游 | 更新为正式立项 |

## 裁决变更记录

| 原裁决 | 改判 | 依据 |
|---|---|---|
| `performance-profiling` 不立项，推理服务调优归 `ml-training` | **`model-serving` 正式立项**（task 类） | `ml-training` 的 `## Scope` 定位是「改权重」，其 `references/inference-serving.md` 只覆盖单机 vLLM 引擎配置，压测方法论为零。按判据第 2 条复核：`ai-dynamo/dynamo`(8082★)、`NVIDIA/TensorRT-LLM`(14626★)、`sgl-project/sglang`(35979★)、`NVIDIA/skills`(3294★)、`amd/skills`、`vllm-project/vllm-skills`、`google/skills`、`huggingface/skills` 共 51 个候选、22 个 INCLUDE，远超「3 个活跃且 ≥8 分」。按判据第 3 条：它不是 `ml-training` 子集--基线评测 32 条里 13 条需要压测方法论与 KV/prefix 机制才能答对，而这些在「改权重」的任务上下文里不会被加载。原 `inference-serving.md` 已按清洁切换瘦身为 `references/serving-handoff.md`（只保留 chat template / tokenizer / stop strings 三处静默失配与 bf16 基线），引擎配置全部迁入 `model-serving/references/engine-configuration.md`，迁移过程顺带修正两处过期事实（`gpu_memory_utilization` 默认已是 0.92;`max_num_batched_tokens < max_model_len` 是明确 `ValueError` 而非「日志像 OOM 的静默崩溃」） |
| `containers` 不含 GPU 内容 | **新增 `references/kubernetes-gpu.md` + `deploy-a-gpu-workload` workflow** | 用户在 `model-serving` 立项过程中追加要求。原 `containers` 只在 taint/toleration 与调度失败表里把 GPU 当普通资源提过两次。GPU 场景基线 13 条只达成 3 条，`renameByDefault`、`NVIDIA_DRIVER_CAPABILITIES` 只给 `utility` 的症状、GPU 冷启动探针预算、`:latest` digest 四条完全未达成。两个 skill 的分界写进各自 `## Scope`：进卡（device plugin、MIG/时间切片、RuntimeClass、驱动/CUDA 兼容、清单与探针形状）属 `containers`，卡拿到之后的事（KV、批处理、并行、压测、扩缩信号）属 `model-serving` |

## 新增主题的判据

一个主题值得单独立 skill，当且仅当：

1. 它对应一次真实任务的完整上下文——不需要同时加载另一个同级 skill 才能干活；
2. 至少存在 3 个活跃（6 个月内有推送）、评审量表总分 ≥8 的上游可供合成；
3. 它不是既有 skill 的子集。`swiftui` 属于 `apple`，`tailwind` 属于 `react` / `frontend-design`，
   都不单独立项。
4. **官方厂商特例**：该生态的官方组织（框架/引擎/数据库的维护方本身，不含 SaaS 产品）维护着活跃
   skill 仓库时，允许以「该官方仓库（merged）+ 官方文档（`kind: docs`，merged）+ ≥1 个社区或
   跨厂商上游（可为 reference）」立项；`research/<skill>.md` 标题下第一行写「单一权威上游改写」。
