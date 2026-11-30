<h1>
  <picture>
    <source media="(max-width: 600px)" srcset="docs/assets/hero-mobile.svg">
    <img src="docs/assets/hero.svg" width="1000" alt="HyperSkills：把零散经验，编成完整技能。给 AI 编程助手的整合型技能库，精编重写、评测先行、来源可溯。">
  </picture>
</h1>

<p align="center">
  <a href="#skill-目录"><img src="docs/assets/badge-skills.svg" height="28" alt="技能数量"></a>
  <a href="THIRD_PARTY_NOTICES.md"><img src="docs/assets/badge-upstreams.svg" height="28" alt="上游记录数量，包含重写合入与参考对齐"></a>
  <a href="THIRD_PARTY_NOTICES.md"><img src="docs/assets/badge-repos.svg" height="28" alt="去重后的来源仓库数量"></a>
</p>

<p align="center">
  <strong><a href="#安装">开始安装</a></strong> &nbsp; / &nbsp;
  <strong><a href="#skill-目录">浏览技能</a></strong> &nbsp; / &nbsp;
  <a href="docs/skill-standard.md">编写标准</a> &nbsp; / &nbsp;
  <a href="docs/workflow.md">五阶段流水线</a>
</p>

<p align="center">
  <sub>活跃开发中，已配置 <a href=".github/workflows/ci.yml">GitHub CI</a>。<a href="LICENSE">MIT 许可</a> · 由 <a href="https://github.com/Lynricsy">@Lynricsy</a> 维护 · <a href="https://github.com/Lynricsy/HyperSkills/issues">反馈问题</a></sub>
</p>

> **skill 会以 agent 的全部权限运行。** 装之前把 `SKILL.md` 和 `scripts/` 读一遍——
> 这条对本仓库和任何第三方 skill 都一样。

## 这是什么

一个 skill 对应 agent 真正会遇到的一整类任务，而不是对某个上游仓库的搬运。

- **一个生态一个 skill。** `apple` 一个 skill 同时覆盖 SwiftUI 数据流、Swift 6 严格并发、
  SwiftData 与 Instruments，不切成 `swiftui` / `swift-concurrency` / `swiftdata` 三个——
  它们属于同一次任务，应当同时在场。
- **精编重写，不是聚合。** 60 个 `SOURCES.yaml` 里共 695 条上游记录（485 条内容重写合入、
  210 条仅阅读对齐）：514 条仓库型来自 370 个不同仓库，另有 181 条官方文档与 RFC。合入时统一
  术语、裁决冲突、删掉模型本来就会的常识，只留边缘情况、静默失败、版本差异与易错点。
- **先有评测再有正文。** 动笔前先写评测场景（每个 skill ≥3 个，含 ≥1 个「近似但不该触发」
  的负例）并跑无 skill 基线；默认以填补真实基线缺口作为增益门，没有差异就不宣称有效。
  当前 277 个场景；波次11在强基线后按用户明确决定继续建设，内容交付与增益结论分开记录。
- **上游可追溯。** 514 条仓库型记录各自固定合入时的 40 位 commit，`tools/check_upstream.py`
  能列出自那次 commit 以来上游在被引用路径下的全部变更，区分「仓库动了但引用路径没动」和
  「真的变了」；181 条文档型（`kind: docs`）只记 URL，工具报 `manual check`，靠人工比对。

## 不做什么

- **不建嵌套分类目录。** `skills/` 保持扁平（`skills/<name>/SKILL.md`），因为主流 agent 的
  skill 发现是一级扫描；分类只在 frontmatter 的 `metadata.category` 与下方目录表里表达。
- **不收陈旧或空洞的上游。** 6 个月内无推送、或正确性抽查两条以上对不上官方文档的候选直接
  REJECT，连理由留在 `research/<skill>.md`，避免下一批重复讨论同一个候选。
- **不碰专有许可的内容。** Anthropic 的 docx / pptx / xlsx / pdf skill 只作参考基准
  （`relation: reference`），未复制任何文字、脚本或数据文件。
- **不给多选项。** 正文只写裁决后的一种做法加一个逃生口，不罗列可选库；裁决过程留在
  `research/`，不进 skill。
- **不把静态 CI 当行为评测。** CI 自动检查解析、结构和生成物一致性；模型行为与上游内容准确性仍按五阶段流水线验证。
- **正文英文。** `SKILL.md`、`references/`、`scripts/` 注释一律英文（给模型读），
  README、`docs/`、`research/` 一律中文（给人读）。

## 安装

### npx skills（任意 agent）

```bash
# 装一个
npx skills@latest add Lynricsy/HyperSkills --skill technical-writing --agent universal --copy --yes

# 装全部 62 个
npx skills@latest add Lynricsy/HyperSkills --skill '*' --agent universal --copy --yes
```

两条都装到项目内的 `./.agents/skills/`；加 `-g` 改装到用户级。

### Claude Code 插件市场

```
/plugin marketplace add Lynricsy/HyperSkills
/plugin install technical-writing@hyperskills
/plugin install all@hyperskills
```

插件名与 skill 目录名一致，`all` 是全部 62 个。清单是 `.claude-plugin/marketplace.json`。

### 手工复制

```bash
git clone https://github.com/Lynricsy/HyperSkills.git
mkdir -p ~/.agents/skills
cp -r HyperSkills/skills/technical-writing ~/.agents/skills/
```

目标目录换成你的 agent 自己的 skill 目录也可以，skill 是自包含的。

## 装完之后确认它在

```console
$ npx skills@latest ls
Project Skills

technical-writing ./.agents/skills/technical-writing
  Agents: Amp, Codex, Cursor, Droid, Gemini CLI +4 more  Source: Lynricsy/HyperSkills
```

`--agent universal` 会把 skill 写进 `./.agents/skills/`，再链接到本机识别到的 agent 目录；
上面那次运行识别到 9 个（Amp、Codex、Cursor、Droid、Gemini CLI、GitHub Copilot、
Kimi Code CLI、OpenCode、Zed），`npx skills@latest ls --json` 会列全。

之后不需要手动指定：agent 根据 skill 名称和 `description` 自动选择。description 首句写做什么，
随后用 `Use when …` 列具体触发场景；详细能力、适用范围和否定边界留在选中后才加载的正文里。
写法与依据见[编写标准](docs/skill-standard.md#111-description-写法)。

宿主会对常驻的 skill 列表做截断：

- **Claude Code**：整张列表的预算是上下文的 1%，超出后先删掉最少被调用的 skill 的描述。
  装了全部 skill 又发现某个 skill 从不被选中时，在 `settings.json` 里调高
  `skillListingBudgetFraction`（例如 `0.02`），用 `/context` 或 `/doctor` 确认。
- **omp**：只给模型看首句预览，之后换成小模型压缩出的 12 词以内提示。

自动选择不触发时，可在 `CLAUDE.md` / `AGENTS.md` 里写一条规则：动手之前先对照 skill 列表检查一遍。

## skill 目录

62 个：框架 23、平台 18、任务 20、元技能 1。下表由 `tools/build_catalog.py` 生成。

<picture>
  <source media="(max-width: 600px)" srcset="docs/assets/catalog-mobile.svg">
  <img src="docs/assets/catalog.svg" width="1000" alt="HyperSkills 技能目录：框架 23 个、平台 18 个、任务 18 个、元技能 1 个。技术栈配品牌标志，其余任务配用途图标；完整名称与可点击链接见下表。">
</picture>

图标采用 [Simple Icons](https://simpleicons.org/) 收录的技术品牌标志（综合生态使用代表性技术标志），无独立品牌的任务配用途图标。商标归各自权利人所有，不表示官方背书；来源链接记录于 SVG 元数据。

<!-- catalog:start -->

| Skill | 类别 | 说明 | 版本 | 上游数 |
|---|---|---|---|---|
| [`ai-engineering`](skills/ai-engineering/) | 任务 | Builds LLM apps: prompts, tool-using agents, RAG context and evals; not vector-index tuning | 2026.11.30 | 14 |
| [`android`](skills/android/) | 平台 | Develops native Android apps with Kotlin, Jetpack Compose and Gradle | 2026.11.30 | 11 |
| [`api-design`](skills/api-design/) | 任务 | Designs HTTP REST API contracts: resources, status codes, pagination, errors and OpenAPI | 2026.11.30 | 20 |
| [`apple`](skills/apple/) | 平台 | Develops Apple platform apps in Swift with SwiftUI and UIKit for iOS and macOS | 2026.11.30 | 16 |
| [`astro`](skills/astro/) | 框架 | Builds Astro sites with islands, content collections, actions and server rendering | 2026.11.30 | 6 |
| [`aws`](skills/aws/) | 平台 | Designs and operates AWS architecture, IAM, Lambda, CloudFormation and CDK stacks, and costs | 2026.11.30 | 8 |
| [`azure`](skills/azure/) | 平台 | Manages Azure architecture, Bicep deployments, identity and cloud services; not Terraform or HCL | 2026.11.30 | 13 |
| [`chrome-extension`](skills/chrome-extension/) | 平台 | Builds Chrome browser extensions with Manifest V3, service workers and content scripts | 2026.11.30 | 10 |
| [`cloudflare`](skills/cloudflare/) | 平台 | Builds on Cloudflare Workers, Durable Objects, KV, R2, D1, Queues and the Wrangler CLI | 2026.11.30 | 8 |
| [`code-review`](skills/code-review/) | 任务 | Reviews code changes, pull-request diffs and branches, and evaluates review feedback received | 2026.11.30 | 9 |
| [`containers`](skills/containers/) | 平台 | Builds Docker images and writes Compose files, Kubernetes manifests, Helm charts and Kustomize | 2026.11.30 | 20 |
| [`cpp`](skills/cpp/) | 框架 | Guides C++17/20/23 code: ownership and lifetimes, concurrency, CMake targets and ABI | 2026.11.30 | 10 |
| [`csharp-dotnet`](skills/csharp-dotnet/) | 框架 | Guides C# and .NET apps: ASP.NET Core, Blazor, .NET MAUI, EF Core, MSBuild and NuGet | 2026.11.30 | 10 |
| [`data-analysis`](skills/data-analysis/) | 任务 | Analyzes tabular data from CSV, Parquet or dataframes with pandas, Polars and DuckDB | 2026.11.30 | 14 |
| [`debugging`](skills/debugging/) | 任务 | Diagnoses and fixes software bugs, test failures, regressions, flaky tests and slowdowns | 2026.11.30 | 5 |
| [`elasticsearch`](skills/elasticsearch/) | 框架 | Designs and tunes Elasticsearch mappings, analyzers, Query DSL, ES|QL, relevance and indexes | 2026.11.30 | 9 |
| [`fastapi`](skills/fastapi/) | 框架 | Guides Python FastAPI services with Pydantic v2, dependency injection and async handlers | 2026.11.30 | 12 |
| [`flutter`](skills/flutter/) | 平台 | Develops cross-platform Flutter apps and Dart packages with widgets and state management | 2026.11.30 | 7 |
| [`frontend-design`](skills/frontend-design/) | 任务 | Designs and audits web interfaces: visual craft, motion, gestures and accessibility | 2026.11.30 | 16 |
| [`gcp`](skills/gcp/) | 平台 | Manages Google Cloud architecture, IAM, gcloud, Cloud Run, GKE clusters and managed services | 2026.11.30 | 7 |
| [`generative-media`](skills/generative-media/) | 任务 | Integrates AI image, video, speech, music generation and speech-to-text model APIs | 2026.11.30 | 14 |
| [`git-workflow`](skills/git-workflow/) | 任务 | Manages local Git branches, worktrees, commits, merges, conflicts and history recovery | 2026.11.30 | 13 |
| [`github`](skills/github/) | 平台 | Manages GitHub pull requests, issues, Actions workflows, releases and repository settings | 2026.11.30 | 15 |
| [`go`](skills/go/) | 框架 | Guides Go development: idioms, goroutines, modules, go test and pprof profiling | 2026.11.30 | 14 |
| [`godot`](skills/godot/) | 平台 | Guides Godot 4 game development in GDScript: scenes, nodes, signals and export builds | 2026.11.30 | 11 |
| [`graphql`](skills/graphql/) | 框架 | Designs GraphQL schemas, operations, resolvers, federation and query cost controls | 2026.11.30 | 12 |
| [`harmonyos`](skills/harmonyos/) | 平台 | Develops HarmonyOS NEXT apps with ArkTS, ArkUI and DevEco tooling | 2026.11.30 | 12 |
| [`html-deck`](skills/html-deck/) | 任务 | Creates browser HTML slide decks; do not load for editable PowerPoint files or responsive sites | 2026.11.30 | 20 |
| [`java-spring`](skills/java-spring/) | 框架 | Guides Java and Kotlin Spring Boot services: web, Spring Data JPA, Security and builds | 2026.11.30 | 8 |
| [`laravel`](skills/laravel/) | 框架 | Guides Laravel PHP applications: Eloquent, queues, Blade, Livewire, Pennant and Pest | 2026.11.30 | 9 |
| [`linux-ops`](skills/linux-ops/) | 平台 | Operates Linux servers: systemd services, permissions, disks, networking, firewalls and restores | 2026.11.30 | 13 |
| [`mcp-server`](skills/mcp-server/) | 任务 | Designs and builds your own MCP servers: tools, transports, auth; not using or installing others' | 2026.11.30 | 9 |
| [`media-processing`](skills/media-processing/) | 任务 | Processes existing video, audio and images with ffmpeg, libvips, sharp, ImageMagick or Pillow | 2026.11.30 | 24 |
| [`ml-training`](skills/ml-training/) | 任务 | Fine-tunes and trains model weights with LoRA, QLoRA, SFT, DPO, distributed training and GPUs | 2026.11.30 | 9 |
| [`model-serving`](skills/model-serving/) | 任务 | Tunes deployed LLM inference servers (vLLM, SGLang, TensorRT-LLM) for latency and throughput | 2026.11.30 | 11 |
| [`mongodb`](skills/mongodb/) | 框架 | Designs and tunes MongoDB document models, aggregation pipelines, indexes and sharding | 2026.11.30 | 6 |
| [`nodejs-backend`](skills/nodejs-backend/) | 框架 | Guides Node.js backend services built on Fastify, NestJS, Hono or Express | 2026.11.30 | 13 |
| [`observability`](skills/observability/) | 任务 | Instruments production systems with OpenTelemetry traces, metrics, logs, SLOs and alerts | 2026.11.30 | 15 |
| [`office`](skills/office/) | 任务 | Creates, edits and converts local Word, PowerPoint, Excel and PDF files; not Google Docs or Sheets | 2026.11.30 | 19 |
| [`planning`](skills/planning/) | 任务 | Turns vague software requests into executable plans with dependencies and acceptance criteria | 2026.11.30 | 8 |
| [`postgres`](skills/postgres/) | 框架 | Designs and tunes PostgreSQL schemas, SQL queries, indexes, locks, vacuum and connection pooling | 2026.11.30 | 12 |
| [`python`](skills/python/) | 框架 | Guides the Python language and toolchain: uv, ruff, pyproject.toml, pytest, typing, asyncio | 2026.11.30 | 19 |
| [`react`](skills/react/) | 框架 | Develops React and Next.js App Router web applications, components and server rendering | 2026.11.30 | 10 |
| [`react-native`](skills/react-native/) | 平台 | Develops React Native and Expo mobile apps, navigation and native integrations | 2026.11.30 | 7 |
| [`redis`](skills/redis/) | 框架 | Designs and operates Redis data structures, keys and TTLs, caching, locks, streams and clusters | 2026.11.30 | 6 |
| [`rust`](skills/rust/) | 框架 | Guides Rust code across ownership, async cancellation, unsafe/FFI and Cargo features | 2026.11.30 | 17 |
| [`security-review`](skills/security-review/) | 任务 | Audits source code for security vulnerabilities, access-control flaws and trust-boundary risks | 2026.11.30 | 20 |
| [`skill-authoring`](skills/skill-authoring/) | 元技能 | Authors, reviews, audits and evaluates Agent Skills and SKILL.md files | 2026.11.30 | 20 |
| [`solidity-web3`](skills/solidity-web3/) | 框架 | Writes and audits Solidity EVM smart contracts defensively with Foundry and Slither | 2026.11.30 | 20 |
| [`sqlite`](skills/sqlite/) | 框架 | Designs and operates embedded SQLite database files, transactions, WAL, migrations and backups | 2026.11.30 | 22 |
| [`supabase`](skills/supabase/) | 框架 | Builds Supabase apps with Auth, RLS policies, Storage, Realtime, Edge Functions and the CLI | 2026.11.30 | 11 |
| [`svelte`](skills/svelte/) | 框架 | Develops Svelte 5 and SvelteKit applications with runes, routing and server data flows | 2026.11.30 | 11 |
| [`tauri`](skills/tauri/) | 平台 | Builds Tauri v2 desktop apps with Rust IPC, capabilities, plugins and packaging | 2026.11.30 | 6 |
| [`technical-writing`](skills/technical-writing/) | 任务 | Writes and audits READMEs, guides, reference docs, changelogs; not site builders, profile READMEs | 2026.11.30 | 20 |
| [`terraform`](skills/terraform/) | 框架 | Writes and refactors Terraform and OpenTofu HCL: modules, state, providers and tests | 2026.11.30 | 11 |
| [`test-driven-development`](skills/test-driven-development/) | 任务 | Drives features and bug fixes test-first and reviews tests; not CI, build or test-runner config | 2026.11.30 | 7 |
| [`typescript`](skills/typescript/) | 框架 | Designs TypeScript types, fixes type errors and configures tsconfig builds; not React components | 2026.11.30 | 9 |
| [`unity`](skills/unity/) | 平台 | Guides Unity 6 game development in C#: MonoBehaviours, serialization, URP and builds | 2026.11.30 | 7 |
| [`unreal`](skills/unreal/) | 平台 | Guides Unreal Engine 5 gameplay in C++ and Blueprints: reflection, actors and replication | 2026.11.30 | 10 |
| [`vue`](skills/vue/) | 框架 | Develops Vue 3 and Nuxt web applications with the Composition API, Pinia and Vue Router | 2026.11.30 | 10 |
| [`web-testing`](skills/web-testing/) | 任务 | Tests web applications in real browsers with Playwright end-to-end automation | 2026.11.30 | 11 |
| [`wechat-miniprogram`](skills/wechat-miniprogram/) | 平台 | Develops WeChat Mini Programs with WXML, WXSS, Skyline, uni-app and Taro | 2026.11.30 | 11 |

<!-- catalog:end -->

## 规模

| 项 | 数量 | 数字来自 |
|---|--:|---|
| skill | 60 | `skills/*/SKILL.md` |
| 上游记录（合入 / 仅参考） | 695（485 / 210） | `skills/*/SOURCES.yaml` 的 `upstreams` |
| 其中仓库型（固定 commit） | 514 | 同上，`kind: repo` |
| 不同上游仓库 | 370 | 同上，按 `repo` 去重 |
| 其中文档型（人工比对） | 181 | 同上，`kind: docs` |
| references 文件 | 514 | `skills/*/references/*.md` |
| 评测场景 | 277 | `skills/*/evals/evals.json` |
| 脚本入口 | 12 | `skills/*/scripts/` 根目录的 `.py`、`.sh`、`.mjs`，不含依赖文件或辅助模块 |

## 仓库结构

```
HyperSkills/
├── skills/<name>/              # 扁平的 skill 目录
│   ├── SKILL.md                # frontmatter + 正文（英文，≤500 行）
│   ├── SOURCES.yaml            # 上游溯源，手工维护
│   ├── NOTICE.md               # 生成，勿改
│   ├── references/*.md         # 按需加载的深度内容（≤600 行，>100 行须带 Contents）
│   ├── evals/evals.json        # 行为评测场景
│   ├── evals/files/            # 评测夹具（不得命名为 SKILL.md）
│   ├── scripts/                # 可选，PEP 723 自包含
│   └── assets/                 # 可选
├── docs/
│   ├── skill-standard.md       # 结构 / 写作 / 溯源规范，校验器逐条对应
│   ├── workflow.md             # 新增与更新 skill 的五阶段流水线
│   ├── roadmap.md              # 后续批次主题路线图
│   └── assets/logo.svg         # README 首屏标记（透明底，单份资产适配明暗主题）
├── research/<name>.md          # 候选调研、冲突裁决、基线缺口、评测结果（中文）
├── templates/                  # skill 与 research 脚手架
├── tools/                      # 校验 / 上游检查 / 目录生成 / 评测运行 / 测试 VM 入口
├── vm/                         # skill 测试 VM：microsandbox 镜像 + omp，见 vm/README.md
├── .claude-plugin/             # 生成的 Claude Code 市场清单
└── THIRD_PARTY_NOTICES.md      # 生成的上游许可与署名汇总
```

## 参与维护

新增或更新一个 skill 必须依次走完 [`docs/workflow.md`](docs/workflow.md) 的五个阶段，
跳阶段的产物不接受：

| 阶段 | 做什么 | 产物 |
|---|---|---|
| A 调研 | ≥12 个候选，用 `gh api` 核对 stars / `pushed_at` / license，读原始 `SKILL.md` 再打分 | `research/<name>.md` 候选表，含 REJECT 行与理由 |
| B 审查 + 评测先行 | 通读前 5–8 名、裁决冲突、定合入清单，然后先写评测并跑无 skill 基线 | 合入清单、`evals/evals.json`、基线缺口 |
| C 重写 | 按标准写 `SKILL.md` 与 `references/`，脚本本机跑通，`--pin` 固定上游 commit | skill 正文、`SOURCES.yaml` |
| D 校验 | 静态校验 + 安装冒烟 + 有 skill 评测，与基线逐条对照 | 评测结果表；缺口未填补则回 C |
| E 记录与提交 | 记录「选了谁、拒了谁、冲突怎么裁」，单 skill 单次提交 | 日志 + commit |

波次11范围：`rust`、`data-analysis`、`linux-ops`、`sqlite`、`cpp`。此前共复核75个候选、
运行25个无skill场景；用户获知强基线后明确要求正式构建。有skill对照仍使用
`openai/gpt-5.6-sol`、`medium`，保留原场景与原始故障，不把基线已具备的能力重述为增益。
各主题随正文、4份参考和固定版本来源逐项提交；来源、逐项证据与本批决策见
[波次11建设记录](docs/roadmap.md)。已纳入目录的主题只在 `skills/<name>/evals/` 维护评测。

常用命令：

```bash
uv run tools/new_skill.py <name> --category platform   # 脚手架（platform|framework|task|meta）
uv run tools/vm.py build                               # 构建评测 VM（microsandbox + omp），评测前一次即可
uv run tools/run_evals.py <name> --baseline            # 无 skill 基线（在一次性 VM 里跑）
uv run tools/run_evals.py <name>                       # 有 skill（只读挂载被测 skill）
uv run tools/vm.py run --skill <name> "<prompt>"       # 在一次性 VM 里跑任意一条提示词
uv run tools/validate_skills.py                        # 静态质量门
uv run --locked tools/check_repository.py             # 与 CI 相同的完整内容门
uv run tools/check_upstream.py                         # 上游漂移
uv run tools/check_upstream.py --pin <name>            # 固定 commit
uv run tools/build_catalog.py                          # 生成目录与 NOTICE
```

提交前这两条必须绿：

```console
$ uv run tools/validate_skills.py | tail -1
60 skill(s): 0 error(s), 0 warning(s)
$ uv run tools/build_catalog.py --check
catalog is current (60 skill(s))
```

`NOTICE.md`、`THIRD_PARTY_NOTICES.md`、`.claude-plugin/marketplace.json`、本页的目录表区块
与 `docs/assets/badge-*.svg` 统计徽章都由 `tools/build_catalog.py` 生成，
手工编辑会在 `--check` 处报 stale。徽章分别统计 skill 数量、上游记录总数与去重后的来源仓库数。

### 自动检查

[GitHub Actions 工作流](.github/workflows/ci.yml) 在推送到 `main`、所有 PR、
合并队列请求及手动触发时运行，不按变更路径跳过检查：

| 检查任务 | 覆盖 |
|---|---|
| `Repository / Python 3.11`、`Repository / Python 3.14` | YAML / JSON 重复键与非法语法、TOML、SVG、frontmatter、Python 语法与 PEP 723 元数据；真实脚手架替换后解析 |
| 同上 | 全量 skill 规范、引用与来源、评测字段及夹具边界、Python / Node / Bash 脚本语法；`--strict` 将警告也视为失败 |
| 同上 | NOTICE、市场清单、README 目录和统计徽章一致性；校验器边界回归 |
| `Workflow checks` | actionlint 检查工作流结构、表达式及内嵌 shell；zizmor 离线检查权限、注入风险和依赖固定策略 |

本地完整内容门要求 Git、uv、Node.js 和 Bash；Python 由 uv 提供：

```bash
uv run --locked tools/check_repository.py
```

该命令包含上面的两条既有质量门，失败返回非零退出码，不重写生成文件。
依赖通过 `tools/check_repository.py.lock` 固定；更新时运行
`uv lock --script tools/check_repository.py --upgrade`，并提交锁文件。
矩阵版本在独立 runner 运行；本地同时验证多个 Python 版本时应使用各自的 `UV_CACHE_DIR`。

工作流检查可独立复现（actionlint 需要 Go 1.25+，安装后将 `go env GOPATH` 下的 `bin` 加入 PATH）：

```bash
go install github.com/rhysd/actionlint/cmd/actionlint@v1.7.12
actionlint -color
uvx zizmor==1.30.1 --offline --strict-collection --no-progress .github
```

内容扫描遵守 Git 忽略规则，也覆盖未暂存的新文件；`skills/*/evals/files/` 中故意错误的
代码与配置不做语法扫描，但评测声明的夹具路径、存在性与大小仍检查。
CI 不调用模型、不执行分发脚本和评测夹具、不联网检查外部链接或上游漂移，也不代替安装冒烟。
首次安装 Python、工具和依赖需要网络，检查内容本身不依赖模型凭据或上游 API。

所有 Action 固定到完整 commit SHA，令牌只有 `contents: read`，checkout 不保留凭据，
任务有超时与并发取消策略。[Dependabot](.github/dependabot.yml) 每周合并提出 Action
更新，设置 7 天冷却；工具版本与脚本锁文件由维护者显式更新。
工作流不会修改分支保护；若要禁止红灯合并，需在仓库规则中把上述三个任务设为必需检查。

## 许可

- 本仓库自有内容：[MIT](LICENSE)。
- 上游材料的许可与署名：见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) 与各
  `skills/<name>/NOTICE.md`。
- 专有许可的上游只作参考基准，未复制任何文字、脚本或数据文件。

## 友情链接

- [LINUX DO](https://linux.do/)
