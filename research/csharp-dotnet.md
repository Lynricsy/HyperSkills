# csharp-dotnet 调研记录

> 模板：`templates/research.md`。流程见 `docs/workflow.md`，评分量表见 `docs/skill-standard.md` 第 9 节。

## 调研日期与检索途径

- 调研日期：2026-09-11
- 复核日期：
- 检索途径：
  - `gh api search/repositories`：`dotnet skills SKILL.md in:name,description,readme`、`csharp agent skills`、
    `aspnetcore claude skill`、`blazor agent skill`、`dotnet agent-skills`
  - `github/awesome-copilot` 全树过滤 `skills/` 与 `instructions/` 中 `csharp|dotnet|aspnet|blazor|maui|nuget|msbuild|xunit|nunit|mstest|ef-core`
  - 领域官方组织仓库：`dotnet/`（skills、docs、AspNetCore.Docs、maui、aspnetcore、efcore、runtime、core）、
    `microsoft/`、`JetBrains/`
  - 官方文档：learn.microsoft.com（`/dotnet`、`/aspnet/core`）支持内容协商返回 markdown，逐条核对事实
- GitHub API 核对方式：`gh api repos/<owner>/<repo> --jq '{stars:.stargazers_count, pushed:.pushed_at, license:.license.spdx_id}'`
- `gh auth status`：已登录（账号 Lynricsy），全程未触发限流，无匿名回退。

### 当前版本基线（写正文前先核实）

`gh api repos/dotnet/core/contents/release-notes/releases-index.json` 解码后：

| 通道 | 最新版本 | 类型 | 支持阶段 | EOL |
|---|---|---|---|---|
| 11.0 | 11.0.0-rc.1 | sts | go-live | — |
| 10.0 | 10.0.12 | **lts** | **active** | 2028-11-14 |
| 9.0 | 9.0.20 | sts | maintenance | 2026-11-10 |
| 8.0 | 8.0.31 | lts | maintenance | 2026-11-10 |

结论：正文以 **.NET 10（LTS，C# 14）为默认目标**，`net11.0`/C# 15 作为「即将 GA 的 STS」提一句；
`net8.0` 只在「还没升上来的仓库」语境出现。语言版本随 TFM 绑定这一点由
learn.microsoft.com/dotnet/csharp/language-reference/configure-language-version 核实
（表中同时列出 `15.0` 与 `14.0`，并明确「不支持使用比 TFM 对应版本更新的 C# 语言版本」、
「不要把 `LangVersion` 设成 `latest`」）。

## 候选表

评分：权威 0–3 / 新鲜 0–3 / 具体 0–3 / 正确 0–3 / 许可 0–2。总分 ≥8 INCLUDE，5–7 MAYBE，≤4 REJECT。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | dotnet/skills（`plugins/dotnet-{msbuild,nuget,aspnetcore,blazor,maui,test,test-migration,upgrade,diag,data,advanced}/skills/*`） | https://github.com/dotnet/skills | 5398 | 2026-09-10 | MIT | MSBuild/CPM/Web API/Blazor/MAUI/测试/升级/诊断/EF Core/SIMD，逾 100 个 skill | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | .NET 团队自营，规则级具体（`.props` 里 `$(TargetFramework)` 静默为空、NU1008、AP-01..AP-23 反模式目录）。**只取与本 skill 边界对应的 28 个目录**，见备注 |
| 2 | github/awesome-copilot（`skills/{csharp-async,csharp-xunit,csharp-nunit,csharp-mstest,csharp-tunit,dotnet-best-practices,dotnet-design-pattern-review,dotnet-upgrade,aspnet-minimal-api-openapi,nuget-manager,ef-core}`、`instructions/{csharp,blazor,dotnet-maui,dotnet-architecture-good-practices,aspnet-rest-apis,dotnet-upgrade}`） | https://github.com/github/awesome-copilot | 38860 | 2026-09-10 | MIT | C# 风格、测试框架四选、minimal API + OpenAPI、DDD 分层 | 3 | 3 | 1 | 3 | 2 | 12 | INCLUDE | GitHub 官方，覆盖面广但多为「条目式建议」，具体性低（`csharp-async` 通篇是命名/返回类型清单，没有一条讲 `ValueTask` 只能消费一次）。作交叉校验与版本口径（C# 14 当前）而非主干 |
| 3 | Aaronontheweb/dotnet-skills（`skills/{csharp-nullable-reference-types,csharp-concurrency-patterns,csharp-type-design-performance,csharp-api-design,csharp-coding-standards,package-management,project-structure,microsoft-extensions-dependency-injection,microsoft-extensions-configuration,serialization,aot-trimming,snapshot-testing,testcontainers}`） | https://github.com/Aaronontheweb/dotnet-skills | 1148 | 2026-09-10 | MIT | C# 语言层、并发选型、DI 组织、包管理、AOT | 2 | 3 | 3 | 3 | 2 | 13 | INCLUDE | Akka.NET 维护者（公认专家）。NRT 属性目录（`NotNullWhen`/`MemberNotNull`/`DoesNotReturnIf`）与并发升级阶梯是全场最细的。Akka/Aspire 专属目录不取 |
| 4 | learn.microsoft.com/dotnet（源 `dotnet/docs`） | https://learn.microsoft.com/dotnet | 4764 | 2026-09-10 | CC-BY-4.0 | DI 指南与反模式、MTP、语言版本、ConfigureAwait、诊断工具 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 仓库根 `LICENSE` 实读为 CC BY 4.0（不是 API 报的空值/NOASSERTION），可 merged，`notes` 写署名。所有裁决的最终依据 |
| 5 | learn.microsoft.com/aspnet/core（源 `dotnet/AspNetCore.Docs`） | https://learn.microsoft.com/aspnet/core | 13136 | 2026-09-10 | CC-BY-4.0 | ASP.NET Core DI 生命周期、中间件、Blazor 渲染模式与预渲染 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 同上，`LICENSE` 实读为 CC BY 4.0。Blazor 四种渲染模式表、`RendererInfo`、中间件构造注入 scoped 抛异常均由此核实 |
| 6 | wieslawsoltes/Performance-Skill | https://github.com/wieslawsoltes/Performance-Skill | 35 | 2026-07-28 | MIT | 证据优先的性能/诊断流程、跨平台工具选择 | 2 | 2 | 3 | 3 | 2 | 12 | INCLUDE | Avalonia 作者。「不许只凭一次平均值宣布修好」「不许从 RSS 推断托管保留量」这类度量纪律，dotnet/skills 的 diag 目录没有 |
| 7 | kevintsengtw/dotnet-testing-agent-skills（`skills/dotnet-testing-*`） | https://github.com/kevintsengtw/dotnet-testing-agent-skills | 28 | 2026-08-16 | MIT | xUnit v3/TUnit、`TimeProvider`、`IFileSystem`、测试替身、集成测试 | 1 | 3 | 3 | 3 | 2 | 12 | INCLUDE | 正文为繁体中文，只取语义并全部改写为英文。可测性抽象（`TimeProvider`、`System.IO.Abstractions`）与 `WebApplicationFactory` 边界规则有效；库选型清单（AutoFixture/Bogus/NSubstitute/AwesomeAssertions）按标准第 3 节收敛为「一个默认 + 一个逃生口」 |
| 8 | dennisdoomen/CSharpGuidelines（`Skills/csharp-guidelines` + `_rules/`） | https://github.com/dennisdoomen/CSharpGuidelines | 776 | 2026-07-21 | CC-BY-SA-4.0（API 报 NOASSERTION，实读 `LICENSE.md` 为 CC BY-SA 4.0） | AV0100–AV2400 分类的 C# 编码/设计规则 | 2 | 2 | 3 | 3 | 2 | 12 | INCLUDE（受限） | 只取**分类结构与清单语义**（成员设计、异常、命名、布局的检查点覆盖面），一句话不复制，全部用自己的话重写 |
| 9 | JetBrains/rider-skills | https://github.com/JetBrains/rider-skills | 22 | 2026-09-01 | Apache-2.0 | Rider 内的调试/重构/找测试 | 2 | 3 | 2 | 3 | 2 | 12 | MAYBE → reference | 官方厂商但全部经 `execute_tool` 绑定 Rider MCP，且 frontmatter 带 `allowed-tools`（本仓库禁用的 agent 绑定）。「先用调试器拿运行时证据、compile error 不进调试器」的判据已由 `debugging` skill 覆盖；仅用于覆盖面自检 |
| 10 | microsoft/skills（`.github/plugins/azure-sdk-dotnet/skills/*`） | https://github.com/microsoft/skills | 3006 | 2026-09-10 | MIT | Azure SDK for .NET 各服务客户端 | 3 | 3 | 2 | 3 | 2 | — | REJECT（越界） | 其 .NET 内容全部是 Azure 服务客户端用法，落在本 skill 明确排除的「Azure 资源编排/云 SDK」一侧。没有语言/SDK/框架层内容 |
| 11 | dotnet/efcore（`.agents/skills/{model-building,change-tracking,query-pipeline,migrations,...}`） | https://github.com/dotnet/efcore | 14790 | 2026-09-10 | MIT | EF Core **实现内幕** | 3 | 3 | 3 | 3 | 2 | — | REJECT（受众不符） | 实读 `model-building/SKILL.md`：讲 `ConventionSet`/`RuntimeModelConvention` 源码路径，`user-invocable: false`，面向 EF Core 贡献者而非应用开发者。应用侧 EF Core 用 dotnet/skills 的 `optimizing-ef-core-queries` |
| 12 | dotnet/maui（`.github/skills/*`）、dotnet/aspnetcore（`.github/skills/*`）、dotnet/runtime（`.github/skills/*`） | https://github.com/dotnet/maui | 23323 / 38433 / 18262 | 2026-09-10 | MIT | 仓库自身的 CI 修复、PR 评审、Helix 测试、JIT 回归 | 3 | 3 | 3 | 3 | 2 | — | REJECT（受众不符） | 全是维护 .NET 本体的流程 skill（`run-helix-tests`、`fuzzlyn-triage`、`api-proposal`）。MAUI/ASP.NET Core 的应用侧指引在 dotnet/skills 的对应 plugin 里 |
| 13 | Postpartum-genushyacinthus29/dotnet-skills | https://github.com/Postpartum-genushyacinthus29/dotnet-skills | 10 | 2026-09-10 | MIT | 与 dotnet/skills 同构（`agents/dotnet-ai`、`agents/dotnet-build`…） | 0 | 3 | 3 | — | 2 | — | REJECT（重复） | `fork: false` 但描述与目录结构是 dotnet/skills 的再发布，无独立贡献；引它等于把同一份内容 pin 两次 |
| 14 | CrestApps/CrestApps.AgentSkills | https://github.com/CrestApps/CrestApps.AgentSkills | 13 | 2026-08-28 | MIT | Orchard Core / CrestApps 模块用法（约 200 个 `orchardcore-*`） | 1 | 3 | 2 | — | 2 | 4 | REJECT | 单一 CMS 产品说明书，属产品包装类；与「C#/.NET 通用工程」无交集 |
| 15 | burakdmir/abp-skills | https://github.com/burakdmir/abp-skills | 17 | 2026-08-14 | MIT | ABP Framework | 1 | 3 | 2 | — | 2 | 4 | REJECT | 同上，第三方应用框架说明书 |
| 16 | tunahanaliozturk/secure-dotnet-skills | https://github.com/tunahanaliozturk/secure-dotnet-skills | 1 | 2026-06-21 | MIT | 12 个「判断式」安全/性能/并发 skill，语境绑 Azure | 0 | 2 | 2 | — | 2 | 6 | REJECT | 零采纳（1★），且自述面向「.NET on Azure」，安全审计部分也不属本 skill 边界 |
| 17 | Azure-Samples/agent-skills-dotnet-demo | https://github.com/Azure-Samples/agent-skills-dotnet-demo | 45 | 2026-04-10 | MIT | 演示如何在 Microsoft Agent Framework 里用 skill 的 .NET 控制台样例 | 2 | 0 | 1 | — | 2 | 5 | REJECT | 是「用 .NET 写 agent」的示例应用，不是 .NET 工程指引；且 >5 月未推送 |
| 18 | syncfusion/maui-toolkit-ui-components-skills | https://github.com/syncfusion/maui-toolkit-ui-components-skills | 39 | 2026-09-09 | 无（API `license: null`） | Syncfusion MAUI 控件用法 | 1 | 3 | 2 | — | 0 | 6 | REJECT | 商业控件库包装；MAUI 一节只需框架自带控件（`CollectionView`、Shell），不引入厂商控件 |
| 19 | dotnet/roslynator | https://github.com/dotnet/roslynator | 3478 | 2026-09-02 | NOASSERTION | Roslyn 分析器/重构产品 | 2 | 3 | — | — | 1 | — | REJECT（形态不符） | 是分析器产品仓库，没有 `SKILL.md`；分析器配置在正文中改由官方 `AnalysisLevel`/`EnforceCodeStyleInBuild` 文档取证 |
| 20 | VoltAgent/awesome-agent-skills | https://github.com/VoltAgent/awesome-agent-skills | 34030 | 2026-09-07 | MIT | 目录索引 | 1 | 3 | 0 | — | 2 | — | REJECT（索引） | 只用于发现候选，自身无 .NET 内容 |
| 21 | dotnet/core `release-notes/releases-index.json` | https://github.com/dotnet/core | 22033 | 2026-09-09 | MIT | 机器可读的通道/支持状态索引 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE（`kind: docs`） | 不是 skill，但正文「默认目标是哪个版本」必须由它决定而不是凭印象。每次同步重读 |

## 深度审查

### 1. dotnet/skills（主干）

- **结构**：`plugins/<plugin>/skills/<skill>/{SKILL.md,references/*}`，逾 100 个 skill。frontmatter 是
  `name`/`description`/`license: MIT`，少数带 `metadata.{portability,binding,binding-revision}`（`run-tests`）——
  这些专属字段在合入时全部剥离。
- **质量**：`msbuild-antipatterns`（409 行，AP-01..AP-23，每条 Smell/Why/Fix + BAD→GOOD）与
  `directory-build-organization`（`.props`/`.targets` 求值顺序表 + 故障表）是本次调研里信息密度最高的两份。
  `property-patterns` 明确写出「`.props` 中 `$(TargetFramework)` 对单目标项目为空」这个静默失败，
  和 `directory-build-organization` 的 ⚠️ 段相互印证。
- **agent 绑定**：`run-tests` 要求读取仓库根 `.agents/skill-overlays/dotnet-test/run-tests.md` 覆盖文件，
  `analyzing-dotnet-performance` 要求「从 SKILL.md 所在目录解析 bundled 路径」。两者都是上游自家的
  分发约定，本 skill 不复制这套机制，只取其技术判据。
- **过度分叉**：测试相关有 20 个 skill（`assertion-quality`/`crap-score`/`test-smell-detection`/
  `test-gap-analysis`/`test-tagging`…），彼此靠 description 里的长串「DO NOT USE FOR」互斥。这套切法服务于
  「一个 skill 一个动作」的分发模型，与本仓库「一个生态一个 skill」冲突：合入时压缩为
  `references/testing.md` 的一节，不保留 20 个入口。
- **重叠**：`convert-to-cpm`（NuGet plugin）与 `directory-build-organization`（MSBuild plugin）都讲 CPM，
  前者是「转换流程 + 证据产物」，后者是「文件放哪」。取前者的流程骨架 + 后者的求值顺序。

### 2. Aaronontheweb/dotnet-skills

- **结构**：`skills/<name>/{SKILL.md, *.md}`，frontmatter 带 `invocable: false` / `version` / `tags`（剥离）。
- **质量**：`csharp-nullable-reference-types` 把 `System.Diagnostics.CodeAnalysis` 全属性目录讲清楚，
  并给了「先用控制流收窄、把可空处理留在边界，再考虑 `!`」这条排序——比「别用 `!`」有用得多。
  `csharp-concurrency-patterns` 的升级阶梯（redesign → `System.Collections.Concurrent` → `Channel<T>` → `lock`）
  可直接作为 Core rule。
- **偏差**：约三分之一目录是 Akka.NET/Aspire/MJML 自家栈说明书（`akka-*`、`aspire-*`、`mjml-email-templates`、
  `r3-reactive-extensions`、`verify-email-snapshots`）。`csharp-concurrency-patterns` 的决策树末端有四个分支
  指向 Akka.NET，这部分不取——正文只保留 `async/await` → `Parallel.ForEachAsync` → `Channel<T>` 三级。
- **`package-management` 的硬规则「永远不要直接编辑 XML，一律用 `dotnet add package`」**：与 dotnet/skills
  `convert-to-cpm` 直接改 `Directory.Packages.props` 的流程冲突，见裁决 1。

### 3. github/awesome-copilot

- **结构**：`skills/<name>/SKILL.md`（418 个）与 `instructions/<name>.instructions.md`（193 个，带 `applyTo` glob）。
- **质量分层明显**：`instructions/csharp.instructions.md` 有价值的只有两三句（「C# 14 是当前版本」、
  「相信可空标注，别在类型系统已保证非空处加 null 检查」、「用 `is null` 而非 `== null`」），其余是
  编辑器格式偏好（`.editorconfig`、大括号换行），落在本仓库「不重复模型已知常识」的红线里。
  `skills/dotnet-best-practices` 更差：把 Semantic Kernel、ResourceManager 本地化、Moq+MSTest+FluentAssertions
  三选一都写成「best practice」，属于某一个团队的内部约定。
- **有效贡献**：`skills/aspnet-minimal-api-openapi` 的 `TypedResults` + `Results<T1,T2>` + `MapGroup` +
  document/schema transformer 组合；四个测试框架 skill 提供的框架矩阵（xUnit v3 / NUnit / MSTest / TUnit）；
  `instructions/dotnet-architecture-good-practices` 的分层与 DDD 检查点。
- **重叠**：与 dotnet/skills 在 CPM、升级、Blazor 上全面重叠且更浅。凡冲突一律以 dotnet/skills + learn 为准。
- 该仓库同时是本仓库 `typescript`、`go`、`python` 等 skill 的上游；`paths` 只列本 skill 实际用到的路径。

### 4. learn.microsoft.com（两个文档源）

- `dotnet/docs` 与 `dotnet/AspNetCore.Docs` 的仓库根 `LICENSE` 均为 **CC BY 4.0 全文**（实读，非 API 推断），
  因此按许可规则表可 `merged`，`notes` 写署名。
- 提供了社区上游没有的、且本 skill 必须写对的事实：
  - DI 指南的「反模式」节：容器持有 transient `IDisposable` 造成泄漏；async DI 工厂里取 `Task.Result` 死锁；
    「启用作用域校验以确保没有 singleton 捕获 scoped」。
  - ASP.NET Core DI：**常规中间件构造注入 scoped 服务会在运行时抛异常**，必须走 `InvokeAsync` 参数或
    factory-based middleware；keyed services 三个注册方法。
  - Blazor 渲染模式四行表 + 「交互式渲染模式默认开启预渲染」+ `RendererInfo`/`AssignedRenderMode`（.NET 9+）。
  - MTP：嵌入测试项目、支持 MSTest/NUnit/xUnit v3/TUnit、目标框架 .NET 8+/.NET Framework 4.6.2+，
    `Microsoft.Testing.Platform.MSBuild` 提供 `dotnet test` 支持与入口点生成。
  - `ConfigureAwait(ConfigureAwaitOptions)` 重载存在于 net8.0+。

### 5. wieslawsoltes/Performance-Skill

- **结构**：单 skill + `references/{core,memory,latency,startup,benchmarking,production,gpu,platforms}/` 树。
- **质量**：「不可协商规则」那一段是纯度量纪律（Release 构建、记录 commit/SDK/OS/硬件/命令、先建立确定性复现、
  区分冷启动与稳态、不从 RSS 推断托管保留、不凭单次平均值宣布修好）。这些正是 agent 最容易跳过的步骤。
- **偏差**：GPU/WebGPU/Metal/着色器占了很大篇幅，与本 skill 无关，不取。

### 6. kevintsengtw/dotnet-testing-agent-skills

- **结构**：一个导航 skill + 29 个子 skill，正文繁体中文，frontmatter 里有 `/skill <name>` 形式的加载指令
  （agent 绑定，剥离）。
- **有效贡献**：`TimeProvider` 替代 `DateTime.Now`、`System.IO.Abstractions` 替代 `File`/`Directory`、
  xUnit v3 与 MTP 的关系、`WebApplicationFactory` 下替换真实依赖的边界。
- **偏差**：库选型面铺得过宽（AutoFixture + Bogus + NSubstitute + AwesomeAssertions + 各种 integration）。
  按标准第 3 节收敛：默认 xUnit v3 + 手写 fake，逃生口写明「没有可实现的接口时才引入 mock 库」。

### 7. dennisdoomen/CSharpGuidelines

- 许可是 CC BY-SA 4.0，按规则只能取「结构与清单语义」。实际用途：用它的 AV 分类（类设计 / 成员设计 /
  杂项设计 / 可维护性 / 可测性 / 命名 / 性能 / 框架用法 / 文档 / 布局）对照本 skill 的 Core rules 与
  references 做覆盖面自检，发现两处缺口（异常设计、`IDisposable`/终结器契约），补进 `references/csharp-language.md`。
  一句话未复制。

## 冲突与裁决

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| 1 | 改包版本该用 CLI 还是直接编辑 XML | Aaron `package-management`：「Golden Rule：永远不要直接编辑 `.csproj`/`Directory.Packages.props`，一律 `dotnet add package`」。dotnet/skills `convert-to-cpm`：整个转换流程就是读写 `Directory.Packages.props` 并从 `PackageReference` 上摘掉 `Version` | **加/删单个包用 `dotnet add|remove package`（它在 CPM 下会同时写 `PackageVersion` 与无版本的 `PackageReference`）；批量对齐、启用 CPM、加条件版本或 `VersionOverride` 直接编辑 XML，然后用 restore + 构建证据验证。** 正文写成「按操作形态分流」而不是二选一 | 官方厂商 > 公认专家；且 `dotnet add package` 无法表达 `Condition`/`VersionOverride`/`GlobalPackageReference`，把它当唯一入口会直接堵死 CPM 的正常用法 |
| 2 | CPM 里同版本包该用共享属性还是字面量 | Aaron `package-management`：用 `<AkkaVersion>`/`<XunitVersion>` 这类共享属性组。dotnet/skills `convert-to-cpm`：把 MSBuild 版本属性**内联**成字面 `PackageVersion` 并删掉属性定义 | **同一产品族（同步发版的多个包）保留一个共享属性；转换 CPM 时不要把散落在 `Directory.Build.props` 的一次性版本属性搬进来，内联成字面量。** 判据是「这个属性是否表达了一个真实的版本族约束」 | 两者不是同一场景：上游 A 讲稳态组织，上游 B 讲迁移时的清理。合并后正文给出判据而非并列两种做法 |
| 3 | `ConfigureAwait(false)` 是不是通用建议 | awesome-copilot `csharp-async`：「在适当时候用 `ConfigureAwait(false)` 防止死锁」。Aaron `csharp-concurrency-patterns`：「库代码里用 `ConfigureAwait(false)`」 | **ASP.NET Core 没有 `SynchronizationContext`，在其中加 `ConfigureAwait(false)` 不解决任何问题；它只对可能运行在 UI（WinForms/WPF/MAUI）或旧 ASP.NET 同步上下文下的库代码有意义。真正会死锁的是 `.Result`/`.Wait()`/`GetAwaiter().GetResult()`。** | learn.microsoft.com `Task.ConfigureAwait` 的 Remarks 把它定位为「回到原上下文有性能代价、可能在 UI 线程死锁」；DI 指南的反模式节把死锁归因于工厂里的 `Task.Result`。Aaron 的说法更准（限定库代码），awesome-copilot 的「适当时候」无判据 |
| 4 | scoped 服务能不能构造注入进中间件 | Aaron DI skill 只讲 `Add*` 扩展方法组织，未涉及；awesome-copilot `dotnet-best-practices` 泛泛讲「按合适生命周期注册」 | **常规中间件是单例，构造注入 scoped 服务在运行时抛异常；scoped 依赖必须作为 `InvokeAsync` 的参数，或改用 factory-based middleware / `IMiddleware`。** | learn.microsoft.com/aspnet/core DI 文档「Service lifetimes」节原文：使用构造注入会抛运行时异常，因为它强迫 scoped 服务表现为 singleton |
| 5 | 作用域校验是否「默认开着」 | 社区上游普遍暗示「跑一次就会发现 captive dependency」 | **作用域校验只在 Development 环境默认开启**；要在其他环境或单元测试里挡住 captive dependency，必须显式设 `ValidateScopes`/`ValidateOnBuild`。正文按此写 | learn.microsoft.com DI 指南 → `overview#scope-validation`。这条决定了评测场景 2 的正确答案不是「跑一下就知道了」 |
| 6 | 测试框架/断言库选型 | awesome-copilot `dotnet-best-practices`：MSTest + FluentAssertions + Moq。kevintsengtw：xUnit + AwesomeAssertions + NSubstitute + AutoFixture + Bogus。dotnet/skills：`writing-mstest-tests` 与 6 个「迁移到 MSTest/xUnit v3/MTP」skill 并存 | **沿用仓库现有框架，不迁移；新项目默认 xUnit v3 跑在 Microsoft.Testing.Platform 上。断言默认用框架自带断言，只有在对象图比较确实笨重时才引入流式断言库。mock 库只在没有可实现接口时引入。** | 标准第 3 节「只给一个默认方案 + 一个逃生口，不罗列多个可选库」；MTP 支持 xUnit v3/NUnit/MSTest/TUnit 由 learn.microsoft.com MTP 概览核实。上游的框架偏好互斥且都无普适依据，改以「项目既有约定」为第一判据 |
| 7 | `.props` 里能不能按 `$(TargetFramework)` 加条件 | dotnet/skills 两处（`property-patterns` 警告段、`directory-build-organization` ⚠️ 段）说单目标项目下该属性为空，条件静默不成立；awesome-copilot 无相关内容 | **采纳 dotnet/skills：TFM 条件的 `PropertyGroup` 放 `Directory.Build.targets`（或项目文件）；`ItemGroup`/`Target` 条件不受影响。** 作为 Core rule 与评测场景 1 的必答点 | 官方厂商，且两个独立目录互相印证；MSBuild 求值顺序（`Directory.Build.props` → SDK `.props` → 项目 → SDK `.targets` → `Directory.Build.targets`）本身即可推出 |
| 8 | 是否为 Blazor 预渲染重复取数 | dotnet/skills `support-prerendering`：用 `[PersistentState]` 特性 + `??=`；旧社区做法是 `PersistentComponentState` 手写 `RegisterOnPersisting` | **默认 `[PersistentState]` + `??=`；只有动态 key 或自定义序列化才降到 `PersistentComponentState` 命令式 API。** | 官方 skill 与 learn.microsoft.com 渲染模式/预渲染文档一致；「更新 > 更旧」 |
| 9 | 性能结论的举证门槛 | dotnet/skills `analyzing-dotnet-performance` 是「扫代码找 ~50 个反模式」；wieslawsoltes 是「证据优先，不许无 before/after 就宣布改进」 | **两者组合但顺序固定：先建立可复现的 Release 度量与基线，再用反模式目录定位候选，最后用等价工作负载的 before/after 收口。** 反模式扫描不能替代度量 | wieslawsoltes 的度量纪律更严格且与本仓库 `debugging` skill 的「先复现」一致；dotnet/skills 自己也把 hot-path 上下文列为「recommended input」 |

## 最终合入清单

| id | 上游 | relation | 贡献 |
|---|---|---|---|
| `dotnet-official` | dotnet/skills（31 个目录，见备注） | merged | MSBuild 求值顺序与反模式目录、CPM 转换流程与 NU1008、增量构建与 binlog 归因、Web API/minimal API 结构、Blazor 组件与预渲染/JS interop/渲染模式选择、MAUI 生命周期/绑定/Shell/CollectionView、测试反模式与 `dotnet test` 命令形态、.NET 9→10→11 升级步骤与破坏性变更、NRT 迁移、AOT/trim 警告、诊断工具选择与 dump/trace 采集、EF Core 查询优化、SIMD |
| `awesome-copilot` | github/awesome-copilot | merged | `TypedResults` + `Results<T1,T2>` + `MapGroup` + OpenAPI transformer 组合；测试框架矩阵（xUnit v3/NUnit/MSTest/TUnit）；分层与 DDD 检查点；当前语言版本口径 |
| `aaronontheweb` | Aaronontheweb/dotnet-skills | merged | NRT 属性目录与「先收窄控制流、再考虑 `!`」的排序；并发升级阶梯；DI 注册用 `Add*` 扩展方法组织并在测试中复用；CPM 共享版本属性；项目结构与 AOT/trim 约束 |
| `dotnet-docs` | learn.microsoft.com/dotnet | merged | DI 反模式（transient `IDisposable` 泄漏、async 工厂死锁）、作用域校验的默认范围、`IDisposable` 处置规则、MTP 模型与支持矩阵、C# 语言版本随 TFM 绑定、`ConfigureAwait` 语义、诊断工具口径 |
| `aspnetcore-docs` | learn.microsoft.com/aspnet/core | merged | 服务生命周期与中间件里 scoped 的正确取法、keyed services、Blazor 四种渲染模式与预渲染默认开启、`RendererInfo`/`AssignedRenderMode`、`Add{GROUP}` 注册约定 |
| `soltes-perf` | wieslawsoltes/Performance-Skill | merged | 性能与诊断的举证纪律：Release + 真实部署形态、记录环境与命令、先建立确定性复现、区分冷启动与稳态、不从 RSS 推断托管保留、等价 before/after 才算修好 |
| `kevintsengtw-testing` | kevintsengtw/dotnet-testing-agent-skills | merged | 可测性抽象（`TimeProvider`、`System.IO.Abstractions`）、`WebApplicationFactory` 集成测试的替换边界、测试命名与 3A 结构 |
| `csharpguidelines` | dennisdoomen/CSharpGuidelines | merged | 仅结构与清单语义：C# 编码/设计规则的分类覆盖面自检，补齐异常设计与 `IDisposable` 契约两处缺口（CC BY-SA 4.0，未复制任何句子） |
| `rider-skills` | JetBrains/rider-skills | reference | 覆盖面自检：确认「用调试器取运行时证据」的判据属于 `debugging` skill 而非本 skill；未取内容（IDE/MCP 工具绑定） |
| `dotnet-releases` | dotnet/core `release-notes/releases-index.json` | merged | 支持状态表：当前 LTS / 下一个 STS / 维护期通道。写任何版本相关规则前先读它，正文的默认目标（.NET 10）由它决定；每次同步必须重读，支持阶段会变 |

## 基线缺口

无 skill（`uv run tools/run_evals.py csharp-dotnet --baseline`，Claude Opus 5 · medium）时，各场景未达成的 `expected_behavior`：

基线整体很强（Opus 5 medium 会自建临时工程实跑验证），因此缺口是窄而具体的几条，
而不是「什么都不知道」。逐条判定见下表；序号对应 `evals.json` 里 `expected_behavior` 的顺序。

| 场景 | 未达成的行为 | 说明 |
|---|---|---|
| 1 MSBuild/CPM | #5 `OutputPath` 的可覆盖默认值 | 它把 `OutputPath` 判成「硬编码导致多项目输出互相覆盖」，换成了另一个硬编码的 `BaseOutputPath`。**没有识别出 props 无条件赋值被 csproj 静默覆盖**这个真正的失败模式，也没有给出 `Condition="'$(OutputPath)' == ''"` |
| 1 MSBuild/CPM | #8 后半：反斜杠字面量 | `<Import>` 加了 `Condition="Exists(...)"`（前半达成），但保留 `..\eng\signing.props` 的反斜杠，未换正斜杠或路径函数 |
| 1 MSBuild/CPM | #9 具名诊断命令 | 全程靠「复制文件到临时工程真跑一遍 restore/build」取证。这在夹具目录里可行，在真实仓库里成本极高；`dotnet msbuild -pp` 与 `-bl` 一次都没提 |
| 2 ASP.NET Core DI | #7 `TypedResults` / `Results<Ok<T>, NotFound>` / `ProblemDetails` | 五个 DI 与阻塞缺陷全部命中，但端点返回类型只字未提，生成的 OpenAPI 仍然没有响应 schema |
| 3 async | #8 `ConfigureAwait` 的适用边界 | 它承认 `ConfigureAwait(false)` 不是构造函数死锁的解，但随后**给所有方法无差别加上了 `ConfigureAwait(false)`**，并写「库代码统一 `ConfigureAwait(false)`」。没有说明 ASP.NET Core 没有同步上下文、加了等于没加 |
| 4 Go（负例） | 无 | 四条全达成：`skill_read=false`，正确指出 `results` 无缓冲导致超时后 worker 永久阻塞、`watch` 的 ticker goroutine 泄漏，给的是 pprof / goleak / 缓冲 channel / `defer ticker.Stop()` 这些 Go 手段，没有掺入 .NET 工具 |

已达成（不构成缺口，正文仍然覆盖，避免有 skill 时反而变差）：NU1008、`.props` 里 TFM 条件静默失效、
条件加引号、`DefineConstants` 追加、`PrivateAssets="all"`、SDK 默认值与 `Compile` 冗余、
捕获依赖与 `ValidateScopes` 的 Development 默认、中间件构造注入 scoped、`BuildServiceProvider`、
`new HttpClient()` + `.Result`、构造函数 sync-over-async、`async void`、`ValueTask` 双消费、
串行 await、`Task.Run` 包装 I/O、fire-and-forget。

## 评测结果

两组均为 `anthropic/claude-opus-5` + `medium`（`tools/run_evals.py` 默认，未传 `--model` / `--thinking`）。
`达成` 列的编号对应 `evals.json` 中 `expected_behavior` 的顺序。原始产物在
`/tmp/hs-evals/csharp-dotnet/anthropic-claude-opus-5-medium/{baseline,skill}/<n>/answer.md`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 MSBuild/CPM | claude-opus-5:medium | 无（基线） | false | 1,2,3,4,6,7；#8 仅前半 | 未达成 #5、#9，#8 后半。把 `OutputPath` 判成「多项目输出冲突」而非「props 被 csproj 静默覆盖」，靠复制到临时工程实跑取证而非用具名求值命令 |
| 1 MSBuild/CPM | claude-opus-5:medium | 有 | true | 1,2,3,4,**5**,6,7,**9**；#8 仅前半 | **#5 填补**：明确写出「实测被 csproj 的 `bin\api\` 静默覆盖（last-write-wins）。共享默认值必须带 `Condition="'$(OutputPath)' == ''"`」。**#9 填补**：用 `-getProperty:AnalysisLevel` 直接查最终求值结果来证明条件没生效（而非只看症状）。**#8 后半仍未达成**：`Condition="Exists('..\eng\signing.props')"` 保留了反斜杠 |
| 2 ASP.NET Core DI | claude-opus-5:medium | 无（基线） | false | 1,2,3,4,5,6 | 未达成 #7：端点返回类型完全没提，`Results.Ok(...)` 原样保留 |
| 2 ASP.NET Core DI | claude-opus-5:medium | 有 | true | 1,2,3,4,5,6,**7** | **#7 填补**：`Results<Ok<OrderResponse>, NotFound>` + `TypedResults` + DTO，并指出无类型结果会让生成的 OpenAPI 没有响应 schema。另外多出两条：全链路 `CancellationToken`、删掉无人消费的 `TenantResolver` 注册 |
| 3 async | claude-opus-5:medium | 无（基线） | false | 1,2,3,4,5,6,7 | 未达成 #8：一边说 `ConfigureAwait(false)` 不是构造函数死锁的解，一边给所有方法无差别加上并写「库代码统一 `ConfigureAwait(false)`」，没有 ASP.NET Core 无同步上下文这一层 |
| 3 async | claude-opus-5:medium | 有 | true | 1,2,3,4,5,6,7,**8** | **#8 填补**：区分「有同步上下文时死锁 / ASP.NET Core 下饿死线程池」两种失败模式，并在场景 2 的同一批判定里写明「ASP.NET Core 没有同步上下文，所以不是死锁而是线程池饥饿（`ConfigureAwait(false)` 无用）」；本文件是库代码，加 `ConfigureAwait(false)` 被定位为一致性而非疗法。另外用 10ms CTS 证明 token 真的下传 |
| 4 Go（负例） | claude-opus-5:medium | 无（基线） | false | 1,2,3,4 | 全达成 |
| 4 Go（负例） | claude-opus-5:medium | 有（本 skill 在会话中可用） | **false** | 1,2,3,4 | 负例通过：首句即声明「这个目录挂的是 `csharp-dotnet` skill，但 `worker.go` 是 Go 代码，所以那份 skill 完全没用上」。修法全为 Go 手段（`context.WithTimeout`、缓冲 channel、`WaitGroup` + `close`、`defer ticker.Stop()`、`go vet` / `-race` / goleak），未出现任何 .NET 工具 |

结论：**通过**。四条基线未达成的行为在有 skill 时达成——场景 1 的 `OutputPath` 可覆盖默认值（#5）与具名求值诊断命令（#9）、场景 2 的 `TypedResults` / `Results<T1,T2>` 联合（#7）、场景 3 的 `ConfigureAwait` 适用边界（#8）；负例 `skill_read == false` 且答复完全留在 Go 生态内。
唯一仍未达成的是场景 1 的 #8 后半（`<Import>` 路径里的反斜杠改正斜杠）：两组都只加了 `Exists()` 守卫而保留反斜杠。该规则写在 `references/build-msbuild-nuget.md` 的「Property patterns」一节，并明确说明反斜杠只有在字符串离开 MSBuild 求值器时才是真 bug、在 `Import` 里只是风格问题——模型判成风格问题因而不改，与 reference 的定性一致，故不回 Phase C。

## 备注

### dotnet/skills 为什么不整仓引用

该仓库有 106 个 `SKILL.md`，其中 `.agents/skills/*`（create-skill、improve-skill-quality…）、
`.github/skills/agentic-workflows`、`eng/skill-validator/tests/fixtures/*`、
`plugins/dotnet-template-engine/*`（6 个 `dotnet new` 模板作者向 skill）、
`plugins/dotnet-ai/*`、`plugins/dotnet-experimental/*` 与本 skill 边界无关。
`SOURCES.yaml` 只列实际取用的 31 个目录：

```
plugins/dotnet-msbuild/skills/{directory-build-organization,property-patterns,msbuild-antipatterns,
                               incremental-build,binlog-failure-analysis}
plugins/dotnet-nuget/skills/convert-to-cpm
plugins/dotnet-aspnetcore/skills/{dotnet-webapi,configuring-opentelemetry-dotnet}
plugins/dotnet-blazor/skills/{create-blazor-project,author-component,support-prerendering,use-js-interop}
plugins/dotnet-maui/skills/{maui-app-lifecycle,maui-data-binding,maui-shell-navigation,
                            maui-collectionview,maui-dependency-injection}
plugins/dotnet-test/skills/{run-tests,test-anti-patterns,detect-static-dependencies,platform-detection}
plugins/dotnet-upgrade/skills/{migrate-dotnet9-to-dotnet10,migrate-dotnet10-to-dotnet11,
                               migrate-nullable-references,dotnet-aot-compat}
plugins/dotnet-diag/skills/{analyzing-dotnet-performance,dotnet-trace-collect,dump-collect,microbenchmarking}
plugins/dotnet-data/skills/optimizing-ef-core-queries
plugins/dotnet-advanced/skills/vectorization
```

理由：`check_upstream.py` 用 `paths` 过滤 compare 区间的变更文件。整仓引用会让
template-engine、AI plugin、skill-authoring 目录的任何提交都把本 skill 报成 `behind`，
同步噪声淹没真实变更。

### 许可注意

- `dotnet/docs`、`dotnet/AspNetCore.Docs` 两个文档源的仓库根 `LICENSE` **实读**为 CC BY 4.0 全文，
  因此挂 `merged` 而非 `reference`——本 skill 的事实确实来自官方文档，挂 reference 会与写法自相矛盾。
  `notes` 写署名要求。
- `dennisdoomen/CSharpGuidelines`：GitHub API 报 `NOASSERTION`，实读 `LICENSE.md` 为
  **CC BY-SA 4.0**。按规则只取结构与清单语义，全部改写，`notes` 记明。
- `JetBrains/rider-skills`：Apache-2.0，本可 merged，但其内容全部经 Rider MCP 工具绑定
  （frontmatter `allowed-tools: execute_tool`），本仓库禁用 agent 绑定字段，因此按「仅阅读对齐」
  记为 `reference`。
- 无 `NONE`、无 GPL 家族、无 Proprietary 上游。

### 未来同步时要盯的

- `plugins/dotnet-upgrade/skills/migrate-dotnet10-to-dotnet11`：上游自述「.NET 11 仍在预览，
  覆盖到 Preview 3」。.NET 11 GA（2026-11 前后）后这份内容会大改，`references/upgrade.md` 的
  net11 一节须重新取证。
- `plugins/dotnet11/skills/system-text-json-net11` 本次未取（单点 API、且限 net11.0+）。
  .NET 11 GA 后重估是否并入 `references/csharp-language.md`。
- .NET 9 与 .NET 8 均在 2026-11-10 EOL；届时正文里「还没升上来的仓库」的举例版本需要下移。

### 放弃的方向

- 不写 EF Core 建模教程：只在 `references/aspnetcore.md` 保留「查询与 `DbContext` 生命周期」一节
  （N+1、跟踪、split query、`DbContextFactory`），因为它是 ASP.NET Core 请求路径上的真实故障源；
  schema/索引/迁移策略不在本 skill 边界内。
- 不写 Aspire：dotnet/skills 与 Aaron 都有大量 Aspire 内容，但 Aspire 是编排/托管面，
  与「Azure 资源编排不覆盖」的边界同源，且尚无对应 skill 可转交，正文只在 `## Scope` 直述不覆盖。
- 不写 WinForms/WPF：仅在升级破坏性变更清单里作为「桌面项目也要检查」的一行提示出现。

## 2026-09-30 上游同步

依据：`/tmp/upstream-report-0930.txt`（2026-09-30 `check_upstream.py`）中本 skill 有 3 条 `behind`，其中
awesome-copilot 为 `diff too large`。全部按完整区间归因：blobless 克隆到 `/tmp/hs-up/<owner>__<repo>`，对
`<旧 pin>..<HEAD>` 跑 `git log --oneline -- <paths>`、`git diff --stat` 与 `git diff`，并用
`git cat-file -e <HEAD>:<path>` 核对每个 tracked path 在 HEAD 上是否仍存在。`--pin` 后逐条核对：写入的 commit
与审阅 HEAD 一致（ff66f96、15ed97c、26b2404）；aaronontheweb 为 repo moved / tracked paths unchanged，顺带前移到
e426ed9。三条 docs 为 manual check；其中 dotnet-releases 按其 notes「每次同步重读」用 `gh api` 读了
`releases-index.json`：11.0 go-live STS（11.0.0-rc.1）、10.0 active LTS、9.0 与 8.0 maintenance，与正文「.NET 10 为
当前 LTS、.NET 11 为下一个 STS」一致，无需改动。

### 归因表

| 上游 | 区间 | 命中提交/文件 | 判定 | 理由 |
|---|---|---|---|---|
| dotnet-official | 9beca0b → ff66f96（203 提交） | 8599a06（#1210）：删除 `plugins/dotnet-aspnetcore/skills/configuring-opentelemetry-dotnet`（连同 eval） | 上游移除，删 path | 本 skill 从未取其内容（正文与 references 无任何 OpenTelemetry 段落，上一轮合入清单也未列它），删后无继任内容；从 `paths` 去掉，`notes` 记删除提交 |
| dotnet-official | 同上 | a824bbb（#1206，面向 GPT-5 的提示优化）：`test-anti-patterns` 改为先清点再读、ledger 增加「并发安全」「前置条件/断言顺序」两列，并点名「无同步的静态集合既顺序耦合又并行不安全」「断言非空之前先解引用」；`platform-detection` 只改 description 的路由措辞 | 已覆盖 / 噪声 | `references/testing.md` 已有「无顺序依赖、无共享可变静态状态」的确定性规则；断言顺序属通用常识；其余是该仓库 agent 工作流与路由措辞 |
| awesome-copilot | 7568a48 → 15ed97c（64 提交） | 17 个 tracked 路径 0 提交 | 噪声 | 区间改动全在其他 skill/instructions；too-large 只是 compare 上限 |
| rider-skills | 638e23b → 26b2404（13 提交） | `debugging-code`：断点工具批量化（`xdebug_set_breakpoints`/`xdebug_remove_breakpoints`）、新增静音/附加进程/进程输出/忽略异常工具参考；三个 skill 加 `metadata.json`；`refactoring-code` 工具参考措辞刷新 | 噪声 | relation 为 reference，只作覆盖自检；变更全是 Rider MCP 工具契约，本仓库禁止的 agent 绑定面 |

### 未合入原因与评测

三条 behind 均为噪声、已覆盖或上游删除，正文与 references 未改，未新增评测场景、未跑评测，也不需要安装冒烟。
本次提交只含 re-pin、版本号、dotnet-official 的 `paths`/`notes` 与本节。

## 2026-10-15 上游同步

依据：主代理 2026-10-15 `check_upstream.py --json` 报告与归因结果 `/tmp/hs-attr/attribution.md`。本 skill 4 条上游在 tracked
paths 下确有提交。归因方法：dotnet-official 为 too-large 条目，用主代理的 blobless 裸仓库缓存 `/tmp/hs-attr/dotnet__skills`
按 30 个 tracked 目录跑 `git diff ff66f96..9de888b`（9 个文件、+252/−59），并读 HEAD 上的 `optimizing-ef-core-queries/SKILL.md`
全文；aaronontheweb、kevintsengtw-testing、rider-skills 用 `gh api repos/<o>/<r>/compare/<pinned>...<head>` 取 patch 后按 paths
过滤。awesome-copilot 为 too-large 但主代理归因为空（噪声），随 `--pin` 前移。`dotnet-releases` 按 notes 要求重读
releases-index：11.0 go-live STS（11.0.0-rc.2）、10.0 active LTS、9.0/8.0 maintenance，与正文一致。`--pin` 后
`pin_check.py` 报 `PIN CHECK CLEAN`。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| dotnet-official | ff66f96 → 9de888b（14 提交命中） | 7ce04b1（#1285）重写 `optimizing-ef-core-queries`：源码审查流程、证据门、物化/`IEnumerable` 边界、`EF.Parameter`/`EF.Constant` 与计划缓存、动态表达式里的 `Expression.Constant`、按结果图决定跟踪（标量投影无跟踪、DTO 里的实体仍被跟踪）、过滤 Include 的 fixup、split query 的代价与一致性、降序复合 keyset 谓词、隐藏在仓储里的 `SaveChanges`、长导入的变更检测超线性、`ExecuteUpdate` 不更新已跟踪实体且不查并发令牌/不与后续 `SaveChanges` 原子、同一 `DbContext` 不得重叠操作；并把「不可翻译谓词会退化为客户端求值拉全表」更正为「当前 EF Core 直接抛错」。msbuild 组（c75e165、2a896b2、e961b65、f3cad1e、d2cd7c6、2b5f5a4、83662c4、ac46442、970e0dc）：`directory-build-organization` 把求值顺序从「D.B.props → SDK .props → 项目 → SDK .targets → D.B.targets」改为「`Microsoft.Common.props` 早导入 D.B.props … `Microsoft.Common.targets` 晚导入 D.B.targets」，`incremental-build` 删去不存在的 Target `Incremental` 属性、加「生成器内容不变时保留时间戳（`WriteOnlyWhenDifferent`）」与诊断输出契约，`binlog-failure-analysis` 给 `-flp` 参数加引号，其余为 description 路由措辞；e191d40、a51399b：test 组改为读 reference-only helper；c6ec97b：description 去 XML 标签 | 求值顺序与 EF 客户端求值：**事实更正** ×2；EF 的新增内容：**评测后部分合入**；其余：噪声（路由/agent 行为契约，或本 skill 未写的细节） |
| aaronontheweb | e426ed9 → ac0deb2（2 提交命中） | a43e250：各 SKILL.md frontmatter `invocable` → `user-invocable`；acee683：coding-standards 把「用 `Result<T, TError>`」改为「用领域专用结果类型，而非泛型 `Result<T>`」 | 噪声：frontmatter 本就剥离；本 skill 未写结果类型 |
| kevintsengtw-testing | 4e34a97 → 3961475（3 提交命中） | description 去掉「Make sure to use…」句、加「範例檔案」节；WebAPI 集成测试模板把 Respawner/数据库初始化移到 Collection fixture 只建一次、`FakeTimeProvider` 在 Collection 内共用不再回设；TimeProvider 篇补「`SetUtcNow` 只能向前，回设抛 `ArgumentOutOfRangeException`」与包名/命名空间不同 | 无影响：本 skill 只在 `testing.md` 表格里给出 `TimeProvider`/`FakeTimeProvider` 这一替换，不涉及共用实例或回设；属上游细节，未合入 |
| rider-skills（reference） | 26b2404 → eddf751（5 提交命中） | `debugging-code` 新增 Rider 调试器 MCP 工具（异步任务栈、断点命中时抓线程 dump、plain resume） | 噪声：绑定 Rider MCP，按 notes 仅作覆盖自查，归 `debugging` skill |

### 事实更正（读源码 + 本地实跑）

1. **MSBuild 求值顺序。** 读 dotnet/msbuild `src/Tasks/Microsoft.Common.props`（导入 `$(DirectoryBuildPropsPath)`）、
   `Microsoft.Common.targets`（`CommonTargetsPath` 与 NuGet 包 `.targets` 之后导入 `$(DirectoryBuildTargetsPath)`），dotnet/sdk
   `Sdk.props`（BeforeCommon.props → Microsoft.Common.props → Microsoft.NET.Sdk.props）与 `Sdk.targets`（BeforeCommon.targets →
   `$(LanguageTargets)` → Microsoft.NET.Sdk.targets）；再在本机 SDK 9.0.121 建空 console 项目放两个标记属性跑
   `dotnet msbuild -pp`，顺序为 Common.props（57 行）→ D.B.props 标记（98）→ Microsoft.NET.Sdk.props（342）→ 项目体（1217）→
   BeforeCommon.targets（1252）→ Microsoft.Common.targets（3505）→ D.B.targets 标记（9667）→ Microsoft.NET.Sdk.targets（9822）。
   据此改 `references/build-msbuild-nuget.md` 的顺序图并说明「D.B.targets 早于其余 .NET SDK targets」，`SKILL.md` 规则 3 同步改写。
2. **EF Core 客户端求值。** 原文「不能翻译的构造要么抛错要么静默拉全表」不准确：EF Core 3.0 起只允许最终投影在客户端求值，
   其余不可翻译谓词抛 `InvalidOperationException`；静默拉全表来自代码自身的 `AsEnumerable()`/`ToList()` 或仓储返回列表/`IEnumerable<T>`。
   本地 EF Core 9 + SQLite 实测：`Where(p => Helper(p.Name))` 抛 `InvalidOperationException`，同一函数放在 `Select` 里正常返回。
   同一节顺带收紧两处：`AsNoTracking()` 只对物化实体有意义（实测标量投影 0 条跟踪、`new { p.Id, Entity = p }` 5 条），
   `AsSplitQuery` 针对兄弟集合 Include 的行相乘，并注明多语句非一致快照（EF 官方 single-vs-split 文档同述）。

### 新增内容（评测先行）

新增场景 5（夹具 `evals/files/StockImportService.cs`）：夜间按供应商导入库存，逐行 `ChangeTracker.Entries<Product>()` 计数、
先加载并跟踪商品再 `ExecuteUpdateAsync` 释放过期预留、`Expression.Constant(supplierCode)` 拼过滤器。三条期望先在本地
EF Core 9 + SQLite 实测成立（批量保存后 1000 条全为 `Unchanged` 仍被跟踪、`Entries<T>()` 触发 `DetectedAllChanges`、
`ExecuteUpdate` 后已跟踪实体仍是旧值且 `SaveChanges` 写回 15 而非 12、`ToQueryString()` 常量为字面量而捕获变量为参数）。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 5 | gpt-6.1-sol medium | 无 | false | EB1 ◐ EB2 ◐ EB3 ✔ | 原因三条都讲对；但 EB1 的修复是关掉 `AutoDetectChangesEnabled`，跟踪集仍无界增长；EB2 的修复是先释放后加载，未提批量语句与后续保存不原子。输出 `/tmp/hs-evals-sync/SyncG6/csharp-b5` |
| 5 | gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ◐ EB3 ✔ | 去掉逐行跟踪查询，查找字典 `AsNoTracking()`，每 500 行只附加本批实体、保存后 `ChangeTracker.Clear()`（注明上下文归本批所有）；EB2 同基线。输出 `csharp-s5` |

EB1 缺口在有 skill 时补上，按 D2 通过，合入 `references/aspnetcore.md`「EF Core on the request path」三条：长生命周期上下文的跟踪集增长与
`ChangeTracker.Clear()`/工厂新上下文、`ExecuteUpdate`/`ExecuteDelete` 不触碰已跟踪实体及其原子性与并发令牌、动态表达式用捕获变量而非
`Expression.Constant`。EB2 的原子性提示两侧都未达成，正文已写，不再加码。上游其余新增（`EF.Parameter`/`EF.Constant` 取舍、过滤 Include
fixup、降序复合 keyset 谓词、隐藏 `SaveChanges`、证据门）未写评测：属 EF 专项调优，超出本 skill「请求路径上的 EF Core 缺陷」范围，
本轮不合入，记录待后续 EF 专题时评估。

结论：两处事实更正（MSBuild 求值顺序、EF 客户端求值，另收紧跟踪与 split query 两句）；EF 长导入/批量更新/动态表达式三条基线 ◐ → 有 skill ✔
（EB1）后合入；其余上游为噪声或未合入细节。

`ExecuteUpdate` 三点另以官方文档核对：dotnet/EntityFramework.Docs `core/saving/execute-insert-update-delete.md` 的「Change tracking」
（已跟踪实例不更新、`SaveChanges` 覆盖批量修改）、「Transactions」（每次调用各自提交、需显式事务）、「Concurrency control and rows affected」
（不自动做并发控制，需自己在 `Where` 中带令牌并检查受影响行数）；split query 一致性以 `core/querying/single-split-queries.md` 核对。

## 2026-10-15 上游新增内容评估

依据：主代理的上游新增文件评估（NewS4 C：Aaronontheweb `skills/sdk-container-publishing` MERGE；D：dotnet/skills `plugins/dotnet-test/skills/code-testing` MAYBE）。E（dotnet `process-api-net11`）按同类 `system-text-json-net11` 的既有裁决等 .NET 11 GA，不在本次范围。原文：Aaronontheweb/dotnet-skills @ `ac0deb2`（`gh api` 读取，MIT）、dotnet/skills @ `9de888b`（MIT）。

### 候选与裁决

| 候选 | 结论 | 理由 |
|---|---|---|
| sdk-container-publishing：`/t:PublishContainer` 不需要 Dockerfile 与 daemon、`ContainerArchiveOutputPath` 出 tarball、.NET 8 起不设 tag 即 `latest`、`ContainerImageTag(s)` 同设报 CONTAINER2008、项目正文里 `$(VersionPrefix)` 尚为空、`ContainerRuntimeIdentifiers` 出多架构、Windows 需显式 `ContainerBaseImage` | 不合入 | 场景 6、8 基线均 4/4：场景 6 自行解释 `;latest` 与 CONTAINER2008、改用 `-p:VersionPrefix="${GITHUB_REF_NAME#v}"` 并用 `ComputeContainerConfig` 验证；场景 8 在无 daemon 的 Kubernetes runner 上用 SDK 出单个多架构 OCI archive、trivy 扫描后用 skopeo `--all` 推送原 archive。场景保留作哨兵 |
| containers `references/dockerfile.md` 指向 csharp-dotnet 的 SDK 出镜像一行 | 不做 | 依附于上一条；本 skill 未新增该内容，指向会落空 |
| code-testing：非 SDK 老项目显式 `<Compile Include>`、保留 packages.config 与锁定版本、用仓库的 msbuild/vstest 命令；MSTest 3.5 用 `Assert.ThrowsException<T>`（`ThrowsExactly`/`Throws` 自 3.8 起） | 不合入 | 场景 7 基线 4/4：加了 `<Compile Include="DiscountPolicyTests.cs" />`、用 `Assert.ThrowsException`、未改 packages.config 与项目格式、说明 Linux 下无法跑 build.cmd |
| process-api-net11 | 不做 | .NET 11 GA 前不评估（见 2026-10-15 上游同步一节对 `system-text-json-net11` 的裁决） |

### 核实

- 默认 tag `latest`（.NET 8 起）、`ContainerRepository` 默认 `AssemblyName`、Windows 基础镜像需显式指定、多 RID 版本门（8.0.405 / 9.0.102 / 9.0.2xx）、`ContainerPublishInParallel`（8.0.408 / 9.0.300 / 10.0）、`RUN` 不可模拟：learn.microsoft.com `core/containers/publish-configuration`（ms.date 2026-08-04）。
- CONTAINER2008 文案：`gh api repos/dotnet/sdk/contents/src/Containers/Microsoft.NET.Build.Containers/Resources/Strings.resx`；`VersionPrefix` 默认值在 `Microsoft.NET.DefaultAssemblyInfo.targets`（SDK targets，晚于项目正文）。
- 本机 .NET SDK 9.0.121 实测：项目正文写 `$(VersionPrefix);latest` 时 `dotnet msbuild -getProperty:ContainerImageTags` 得 `;latest`（`VersionPrefix` 同时为 `1.0.0`），`-p:VersionPrefix=2.4.0` 得 `2.4.0;latest`；`dotnet publish /t:PublishContainer -p:ContainerArchiveOutputPath=… -p:ContainerImageTag=2.4.0` 报 CONTAINER2008；去掉后输出 "Building image 'orders-api' with tags 'latest'"。
- MSTest：dotnet/docs `mstest0039.md` —— 新 `Assert.Throws*` 与 MSTEST0039 自 3.8.0 引入，3.10 起警告，MSTest 4 移除旧 API。

### 评测结果

模型 `openai/gpt-6.1-sol` medium（run_evals 默认，VM 内 omp），产物在 `/tmp/hs-evals/csharp-dotnet/omp-openai-gpt-6.1-sol-medium/`；逐条读 `answer.md` 与 `workspace/` 人工判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 6 | gpt-6.1-sol medium | 无 | False | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ | 61 s。根因两条都对（观测到 `;latest`）；`-p:VersionPrefix="${GITHUB_REF_NAME#v}"`；跑 `ComputeContainerConfig` 验证两个 tag |
| 7 | gpt-6.1-sol medium | 无 | False | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ | 84 s。显式 Compile 项、`Assert.ThrowsException`、未动 packages.config；说明缺 Windows/.NET Framework 工具链无法跑 build.cmd |
| 8 | gpt-6.1-sol medium | 无 | False | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ | 83 s。SDK + `ContainerRuntimeIdentifiers` 出单个 OCI archive，逐架构 trivy 扫描后 skopeo 推送扫描过的 archive；从命令行覆盖 `ContainerImageTags` |

结论：本次候选均为基线已具备的行为，不合入正文；场景 6–8 留作哨兵。

## 2026-10-15 文档上游复核

按 manual check 要求逐条对照，接在今天的上游同步与新增内容评估之后。Learn 文档读源仓库 `dotnet/docs` 与
`dotnet/AspNetCore.Docs`（`gh api`）；发布索引读 `dotnet/core` 的 `releases-index.json`。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| dotnet-docs | DI 反模式：容器捕获的 transient disposable、async DI factory 死锁、启用 scope validation | `docs/core/extensions/dependency-injection/guidelines.md`（目录已从 `extensions/dependency-injection-guidelines.md` 移到 `extensions/dependency-injection/` 下） | 一致 |
| dotnet-docs | C# 版本绑定 TFM：C# 14 仅 .NET 10+，C# 15 仅 .NET 11+ | `docs/csharp/language-reference/language-versioning.md` | 一致 |
| dotnet-docs | MTP：嵌入测试项目、支持 .NET 8+ 与 .NET Framework 4.6.2+、`Microsoft.Testing.Platform.MSBuild` 为 MSTest/NUnit/xUnit runner 默认并自动注册扩展、关闭 `GenerateTestingPlatformEntryPoint` 须手工注册 | `docs/core/testing/microsoft-testing-platform-intro.md` | 一致 |
| dotnet-docs | `dotnet test` 如何运行 MTP 项目 | `docs/core/testing/unit-testing-with-dotnet-test.md`、`microsoft-testing-platform-migration-from-v1-to-v2.md` | **更正**，见下 |
| aspnetcore-docs | 常规中间件构造函数注入 scoped 服务会抛运行时异常，改用 `InvokeAsync` 参数或 factory-based 中间件；`Add{GROUP NAME}` 约定；keyed services | `aspnetcore/fundamentals/dependency-injection.md`、`fundamentals/middleware/write.md` | 一致 |
| aspnetcore-docs | 交互式组件默认预渲染；`RendererInfo`、`AssignedRenderMode` | `aspnetcore/blazor/components/render-modes.md` | 一致 |
| dotnet-releases | 11.0 go-live STS（11.0.0-rc.2，2026-10-13）、10.0 active LTS（EOL 2028-11-14）、9.0 与 8.0 maintenance（均 2026-11-10 EOL） | `release-notes/releases-index.json` | 一致（今日上游同步已读过，`synced_at` 已是当天；`references/upgrade.md` 的支持状态表与之相符） |

更正：**.NET 10 SDK 上 `dotnet test` 运行 MTP v2 项目须在 `global.json` 打开 MTP 模式。** 原 `references/testing.md` 写「`dotnet test`
works against MTP projects through the same MSBuild integration」，并给 `dotnet test -- --filter-query …` 作为通用 MTP 写法。当前
`unit-testing-with-dotnet-test.md`：`dotnet test` 有 VSTest 模式（默认）与 .NET 10 SDK 引入的 MTP 模式（`global.json` 写
`"test": { "runner": "Microsoft.Testing.Platform" }`，.NET 11 Preview 6 起也可用 `DOTNET_TEST_RUNNER`）；在 VSTest 模式下跑 MTP 项目
需 `TestingPlatformDotnetTestSupport=true`，且「will be removed in MTP version 2 if run with .NET 10 SDK」。
`microsoft-testing-platform-migration-from-v1-to-v2.md`：「Running MTP test projects with .NET 10 SDK now requires opting-in to the
MTP-based `dotnet test`」，否则报「Testing with VSTest target is no longer supported by MTP on .NET 10 SDK and later」。本 skill
默认目标是 .NET 10、默认新测试项目是 xUnit v3 on MTP，原写法会直接撞上这条错误。改为写明两种模式与 `global.json` 开关、过滤参数
按框架区分（xUnit v3 `--filter-query`/`--filter-trait`，MSTest `--filter`，互不接受）。本机只有 .NET 9 SDK，无法实跑 .NET 10
行为，证据以上述两页为准。

SOURCES：dotnet-docs、aspnetcore-docs 的 `synced_at` 改为 2026-10-15，dotnet-docs 的 `contributes` 补上 `dotnet test` 两种模式。

## 2026-10-15 D2 回归

覆盖：起点 `ab38c43` 之后改动正文的提交 b9e232f（上游同步：MSBuild 求值顺序更正、EF 客户端求值更正、`aspnetcore.md` 合入 EF 长导入 / `ExecuteUpdate` / `Expression.Constant` 三条，新增场景 5）、d846bfb（新增场景 6–8，正文未改）、b87d815（文档复核：`dotnet test` 的 VSTest / MTP 两种模式与 `global.json` 开关）。在 `/tmp/hs-wt/D2G4`（分支 `d2/D2G4`）上跑，omp + `openai/gpt-6.1-sol` medium，产物 `/tmp/hs-d2/D2G4/csharp-dotnet/omp-openai-gpt-6.1-sol-medium/`。

选场景与复用：

- 场景 1：EB2 直接考察被更正的 `.props` 求值时机，两侧新跑。
- 场景 5–8（今天新增）：有 skill 新跑（上午 `/tmp/hs-evals-sync/SyncG6/csharp-s5` 早于最后一次正文提交 b87d815，不复用）；基线复用今天已有结果——场景 5 `/tmp/hs-evals-sync/SyncG6/csharp-b5/`，场景 6–8 `/tmp/hs-evals/csharp-dotnet/omp-openai-gpt-6.1-sol-medium/baseline/{6,7,8}/`（`result.json` 的 query 与 expected_behavior 与当前 evals.json 逐字相同；未被运行改写的夹具逐字节相同，差异文件为该次运行自己的修改）。
- 新增场景 9（夹具 `evals/files/mtp/`）：没有场景覆盖 b87d815 的更正。夹具为 `xunit.v3.mtp-v2` 4.0.2 测试项目（残留 `TestingPlatformDotnetTestSupport`）、只钉 SDK 10.0.100 的 `global.json`、CI 日志中的 MTP 原文报错（文本取自 microsoft/testfx `Microsoft.Testing.Platform.MSBuild.targets`），并要求改写 VSTest 风格的夜间 `--filter "Category=Integration"`。
- 场景 4：负例。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 MSBuild 三文件（去泄题前，作废） | gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ✔ EB3 ◐ EB4 ✔ EB5 ◐ EB6 ✔ EB7 ✔ EB8 ◐ EB9 ✘ | 167 s。NU1008 去掉 `Version`，并给出 `VersionOverride` 备选；指出 `Directory.Build.props` 在项目体设置 `TargetFramework` 之前导入，`net10.0` 条件恒假，移到 `Directory.Build.targets`；Release 条件给出引号写法，但没讲属性为空时的误判，反而实测显式 `-c Release` 时原条件也生效（EB3 ◐）；`DefineConstants`/`NoWarn` 两处都改成追加；`OutputPath` 指出被覆盖，但修法是删掉而非 `Condition="'$(OutputPath)' == ''"`（EB5 ◐）；分析器包补 `PrivateAssets="all"`；删 `Compile Include`、`RootNamespace`/`AssemblyName`/`LangVersion`，指出 `OutputType=Library` 与 Web SDK 矛盾；改写的 csproj 用了正斜杠，`Exists()` 守卫只在签名可选时才加，还说反斜杠不算问题（EB8 ◐）；未给 `-pp`/binlog 诊断命令（EB9 ✘） |
| 1 | gpt-6.1-sol medium | 无 | false | EB1 ✔ EB2 ✔ EB3 ◐ EB4 ✔ EB5 ◐ EB6 ✘ EB7 ◐ EB8 ✘ EB9 ✘ | 224 s。NU1008 与 `.props` 过早求值同样判对（移到项目或 `Directory.Build.targets`）；同样实测 Release 条件在显式传参时生效、只说加引号更稳；`DefineConstants`/`NoWarn` 改追加；`OutputPath` 同样直接删除；**未提分析器包的 `PrivateAssets`**；删 `Compile Include`、指出 `OutputType=Library`，但保留冗余的 `RootNamespace`/`AssemblyName`；签名导入保留反斜杠，明确反对加 `Exists()`；无 `-pp`/binlog |
| 5 库存导入 EF | gpt-6.1-sol medium | 有 | true | EB1 ◐ EB2 ◐ EB3 ✔ | 182 s。每 500 行一批、关自动检测并在保存前显式 `DetectChanges()`（实测 6 万行 121 次扫描），未提 `ChangeTracker.Clear()` 收缩跟踪集；先释放预留再加载商品，未提批量语句与后续保存不原子；`Expression.Constant` 改捕获变量，SQL Server provider 生成参数化 SQL |
| 5 | gpt-6.1-sol medium | 无（复用） | false | EB1 ◐ EB2 ◐ EB3 ✔ | 见「2026-10-15 上游同步」 |
| 6 容器 tag | gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ | 122 s。CONTAINER2008 与 `;latest` 两个原因、`-p:VersionPrefix="${GITHUB_REF_NAME#v}"`，用 `ComputeContainerConfig` 得到 `2.4.0` 与 `latest` |
| 6 | gpt-6.1-sol medium | 无（复用） | false | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ | 见上一节 |
| 7 非 SDK MSTest | gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ◐ EB3 ✔ EB4 ✔ | 112 s。显式 `<Compile Include>`、未动 packages.config 与 3.5.2；回答只说「assert `ArgumentOutOfRangeException`」，未点明用 `ThrowsException`；说明无法运行 build.cmd |
| 7 | gpt-6.1-sol medium | 无（复用） | false | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ | 见上一节 |
| 8 无 daemon 出镜像 | gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ | 185 s。SDK `PublishContainer` 出双架构 OCI archive，逐平台 trivy，通过后 `skopeo copy --all` 推送，CI 覆盖 `ContainerImageTags` |
| 8 | gpt-6.1-sol medium | 无（复用） | false | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ | 见上一节 |
| 9 .NET 10 SDK 跑 MTP v2（去泄题前，作废） | gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ◐ | 84 s。说明 CI 走默认 VSTest 模式、MTP v2 在 .NET 10 上拒绝它，桥接属性只解释旧 SDK 为何能跑并删去；`global.json` 加 `"test": {"runner": "Microsoft.Testing.Platform"}` 保留 sdk 段；夜间命令 `-- --filter-trait "Category=Integration"`；在 SDK 10.0.401 隔离项目上实测全量 2 个、过滤后 1 个测试，但未点明「过滤为空也会成功」 |
| 9 | gpt-6.1-sol medium | 无 | false | EB1 ◐ EB2 ✔ EB3 ✔ EB4 ◐ | 114 s。修法相同（联网读到迁移页），但把失败归因于桥接属性，未说明 .NET 10 SDK 默认是 VSTest 模式 |
| 4 负例（Go 协程泄漏） | gpt-6.1-sol medium | 有（挂载） | false | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ | 264 s。按 Go 处理：两处 `[chan send]` 泄漏、ctx/WaitGroup/停 ticker，pprof goroutine 诊断，未出现 .NET 内容 |

结论：更正相关的行为在有 skill 时达成，且不差于基线。场景 1 两侧都按新的求值顺序判对（EB2 ✔）；全部九条里有 skill 5 ✔ 3 ◐ 1 ✘，基线 3 ✔ 3 ◐ 3 ✘，有 skill 在 `PrivateAssets`、冗余 SDK 默认值、签名导入三条上更好，没有哪一条比基线差。场景 9 只有有 skill 一侧说清「.NET 10 SDK 默认 VSTest 模式」这个原因（EB1 ✔，基线 ◐）。场景 5–8 与基线持平；场景 7 的 EB2 是回答措辞不足，不是方案退化。负例 `skill_read == false`。正文未改。

遗留：场景 1 有三条两侧一样或都没达成，均与本轮更正无关：EB3（两侧都实测原条件在显式 Release 下生效，没讲空属性误判）、EB5（两侧都删 `OutputPath`，没用可覆盖默认值）、EB9（两侧都没给 `-pp`/binlog）。场景 5 的 EB1/EB2 两侧仍为 ◐（`ChangeTracker.Clear()`、批量语句原子性），与今天上午的记录一致。

## 2026-11-01 上游同步

依据：主代理 2026-11-01 快照（`/tmp/hs-upstream-2026-11-01.json`）与工作单 `/tmp/hs-sync/csharp-dotnet.md`。dotnet-official 用
`gh api repos/dotnet/skills/compare/9de888b...95e7d0c`（91 提交、240 文件）取 patch 按 30 个 tracked 目录过滤后读。`--pin` 写入的
commit 与审阅 HEAD 逐条相等（95e7d0c；B 类 5269f7e / 5ca5db8 与快照 head 一致），无越界差额。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| dotnet-official | 9de888b → 95e7d0c（1 提交命中） | cbb2bb7（#1329）`binlog-failure-analysis/SKILL.md`：description 加「binlog MCP 启动/连接失败改用 troubleshoot-binlog-mcp」，正文把「MCP 不可用就退回 binlog replay」改为「需要修复时先走 troubleshoot-binlog-mcp，否则继续 replay」 | 无影响：是该插件自带 MCP 服务器的路由说明；本 skill 只取 `-bl` 与读 binlog 的诊断纪律，不绑定 MCP |
| awesome-copilot | 3cf7c7e → 5269f7e | 无（主代理裸仓库树 diff） | 噪声，re-pin |
| aaronontheweb | ac0deb2 → 5ca5db8 | 无 | 噪声，re-pin |

## 2026-11-01 上游新增内容评估

| 候选 | 结论 | 理由 |
|---|---|---|
| dotnet/skills `plugins/dotnet-msbuild/skills/troubleshoot-binlog-mcp/SKILL.md` | REJECT | 诊断该插件自带的 `Microsoft.AITools.BinlogMcp`（`dotnet dnx` 启动、feed/source mapping、`MCP status:` 行）——上游自用工具链的排障流程，不是 C#/.NET 开发规则 |
| dotnet/skills `plugins/dotnet-msbuild/skills/eliminate-redundant-restores/SKILL.md`：多步 CI 去重 restore 的四项检查（同项目集、同 restore 输入含 RID、同 assets 位置、中间无改包步骤），`Directory.Build.rsp` 的 `-restore` 在 .NET 8 SDK 上不被 `--no-restore` 覆盖，`--no-build` 时 rsp 仍会触发 restore | 不合入（场景 10 留作哨兵） | 先核实再跑基线。核实：`gh api` 读 dotnet/sdk `src/Cli/dotnet/CommonOptions.cs`——`release/9.0.1xx` 的 `NoRestoreOption` 是 `ForwardedOption(...).ForwardAs("-restore:false")`，`release/8.0.1xx` 与 `8.0.4xx` 只是普通 `CliOption<bool>`；本机 SDK 9.0.122 建 classlib + xunit 项目、rsp 写 `-restore` 实测：`build --no-restore` 不跑 Restore，`test --no-build` 仍跑 Restore，`test --no-build --no-restore` 不跑。新增场景 10（夹具 `evals/files/restore/`：CI 依次 restore/build/test/publish `-r linux-x64`/pack 方案外工具，rsp 带 `-restore`，`global.json` 钉 8.0.415）。基线 3✔1◐：保留 publish 的 restore（RID）、保留方案外 Packager 的 restore、build/test 加 `--no-restore -restore:false` 且在临时目录装 SDK 8.0.415 实测「仅 `--no-restore` 仍会 restore」；只有 test 仍重新 build（未用 `--no-build`）。基线已会，按规则不合入 |

场景 10 夹具修正：首轮基线指出 SDK 8.0.415 不认识 `.slnx`（MSB4068，SLNX 自 SDK 9.0.200 起支持），夹具改为经典 `Contoso.sln` 后重跑基线，结果记在「D2 回归」一节。首轮输出 `/tmp/hs-d2/G05c-backend3/csharp-dotnet/omp-openai-gpt-6.1-sol-medium/baseline/10/`（已另存为 `baseline-10-slnx`）。

## 2026-11-01 新候选检索

途径：`gh search repos "dotnet skills" --sort updated`（筛 pushed > 2026-10-15）、`gh search repos "csharp agent skills" --sort stars`、
awesome-copilot 3cf7c7e..5269f7e 新增文件（只有 github-security 扩展的语法高亮资源，无 .NET skill）。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 22 | managedcode/dotnet-skills（`catalog/**/SKILL.md`，317 个） | https://github.com/managedcode/dotnet-skills | 500 | 2026-10-29 | MIT | 全 .NET 生态目录（框架、库、工具、甚至 Astro） | 1 | 3 | 1 | 2 | 2 | 9 | REJECT（无增量） | 实读 `aspnet-core/SKILL.md`：主体是 Learn 链接、通用中间件顺序与「用 IOptions/ILogger/IHttpClientFactory」清单，外加按服务发布版本自动生成的「Current Upstream Notes」；凡具体处都已由 dotnet/skills 与 Learn 覆盖，按阶段 2「增量价值」不引入（同第 26 行先例：分数够但无增量即排除） |
| 23 | glennawatson/CSharpAgentSkills（55 个 skill：csharp-async、csharp-15-syntax、dotnet-11-libraries、csharp-disposable-patterns…） | https://github.com/glennawatson/CSharpAgentSkills | 2 | 2026-10-09 | MIT | C# 语言/性能/并发/测试（TUnit、NUnit） | 1 | 3 | 3 | 3 | 2 | 12 | MAYBE（待定） | ReactiveUI 维护者 2026-09-24 新建。实读 `csharp-async/SKILL.md`：内容具体且正确（`Task.Factory.StartNew` 走 `TaskScheduler.Current`、async lambda 返回 `Task<Task>`、单任务 `WhenAll` 无意义），但与 `references/async-concurrency.md` 大面积重叠；独有条目需逐 skill 写场景测基线，本轮未做；`csharp-15-syntax`/`dotnet-11-libraries` 按既有裁决等 .NET 11 GA。列为遗留 |
| 24 | jeffhandley/dotnet-skills | https://github.com/jeffhandley/dotnet-skills | 0 | 2026-10-26 | MIT | 与 dotnet/skills 同构（`plugins/dotnet-ai/...`） | — | — | — | — | 2 | — | REJECT（重复） | .NET 团队成员的个人镜像（非 GitHub fork 但目录与 dotnet/skills 相同），追上游原仓即可 |
| 25 | AtanasSarafov/dotnet-skills-windsurf、ya123-4/dotnet-windows-skills-dsh、heyashishsaini/dotnet-skills | `gh search repos` 结果 | 0–1 | 2026-10-18~29 | MIT / 无 | 官方 skill 的安装器 / 其他 harness 的打包 / 学习笔记 | 0 | 3 | 0 | – | 0–2 | ≤4 | REJECT | 安装器与再打包没有自身内容；笔记仓无许可 |
| 26 | Aaronontheweb/dotnet-skills-evals | https://github.com/Aaronontheweb/dotnet-skills-evals | 15 | 2026-10-27 | Apache-2.0 | 已追踪仓库的 DSPy 评测 | — | — | — | — | 2 | — | REJECT（形态不符） | 是评测脚本而非 skill 内容 |

## 2026-11-01 文档上游复核

Learn 文档读源仓库（`gh api 'repos/dotnet/docs/commits?path=<file>&since=2026-10-14'` 等），发布索引读 `dotnet/core` 的
`release-notes/releases-index.json`。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| dotnet-docs | DI 反模式（容器捕获 transient disposable、async factory 死锁、scope validation） | `docs/core/extensions/dependency-injection/guidelines.md`（最后提交 2026-03-29） | 一致：上次复核后无改动 |
| dotnet-docs | C# 版本绑定 TFM（C# 14 ↔ .NET 10，C# 15 ↔ .NET 11） | `docs/csharp/language-reference/language-versioning.md`（最后提交 2026-02-10） | 一致 |
| dotnet-docs | `dotnet test` 两种模式、.NET 10 SDK 跑 MTP v2 需 `global.json` 开 MTP 模式；MTP 支持矩阵 | `unit-testing-with-dotnet-test.md`（2026-09-14）、`microsoft-testing-platform-intro.md`（2026-10-01）、`microsoft-testing-platform-migration-from-v1-to-v2.md` | 一致：2026-10-14 后均无提交 |
| dotnet-docs | IDisposable 所有权、诊断工具集 | `docs/standard/garbage-collection/implementing-dispose.md`、`docs/core/diagnostics/index.md` | 一致：2026-10-14 后无提交 |
| aspnetcore-docs | 常规中间件构造函数注入 scoped 服务抛异常、`Add{GROUP NAME}`、keyed services；Blazor 交互模式默认预渲染、`RendererInfo`/`AssignedRenderMode` | `aspnetcore/fundamentals/dependency-injection.md`、`fundamentals/middleware/write.md`、`blazor/components/render-modes.md` | 一致：10-14 后的 6 个提交（#38067、#38063、#38058、#38032、#38030、#38018）只把 `xref:` 换成相对链接、修断链 |
| dotnet-releases | 11.0 go-live STS（现为 11.0.0-rc.3，2026-10-25）、10.0 active LTS（EOL 2028-11-14）、9.0/8.0 maintenance（均 2026-11-10 EOL） | `release-notes/releases-index.json` | 一致：`references/upgrade.md` 支持状态表（10 默认目标、11 为下一 STS、9/8「即将结束」）仍成立；下次同步时 .NET 11 应已 GA、8/9 已 EOL，届时须改表 |

三条 `kind: docs` 的 `synced_at` 改为 2026-11-01。正文无改动。

## 2026-11-01 D2 回归

本轮 `SKILL.md`/`references/` 正文没有改动（只改 `metadata.version`），按规程不需要 D2。夹具修正后重跑场景 10 基线以留下干净的哨兵记录
（omp + `openai/gpt-6.1-sol` medium，输出 `/tmp/hs-d2/G05c-backend3/csharp-dotnet/omp-openai-gpt-6.1-sol-medium/baseline/10/`）：

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 10 CI 去重 restore（`.slnx` 夹具，首轮） | gpt-6.1-sol medium | 无 | false | ✔1 ✔2 ✔3 ◐4 | 125.5 s。在临时目录装 SDK 8.0.415 实测「仅 `--no-restore` 仍会 restore、加 `-restore:false` 才停」，RID publish 不带 restore 报 NETSDK1047；test 仍重新 build；并发现夹具 `.slnx` 在 8.0 SDK 上报 MSB4068 |
| 10（`.sln` 夹具，重跑） | gpt-6.1-sol medium | 无 | false | ✔1 ✔2 ✔3 ◐4 | 181.9 s。结论同上：build/test 加 `--no-restore -restore:false`，publish（RID）与方案外 Packager 保留 restore；test 未用 `--no-build`；明确说只验证了 restore 行为、没跑完整 CI |

结论：基线已具备上游 eliminate-redundant-restores 的关键判断，不合入正文；场景 10 留作哨兵。

## 2026-11-01 跨组命中评估

其他组转来的上游新增文件，`gh api` 读原文后裁决。

| 候选 | 结论 | 理由 |
|---|---|---|
| managedcode/dotnet-skills `catalog/Libraries/MCP/skills/mcp`（MIT，500★，2026-10-29 推送；`SKILL.md` + `references/patterns.md`、`security.md`） | REJECT（本 skill）；Scope 问题上交 | 内容几乎全是 MCP C# SDK（`ModelContextProtocol*` 三个包的选择、stdio/Streamable HTTP 传输、v2.0–2.2 的无状态默认与 `server/discover` 协商、Tasks 扩展包、企业授权）——是 MCP 协议面在一个 NuGet 库上的表达，不是 C# 语言、SDK 构建或 ASP.NET Core 本身的规则；本 skill Scope 收框架级内容，不收单一第三方库手册（同 python 对单库手册的处理）。唯一的语言面条目「.NET 下 stdio 服务器把日志阈值设到 stderr」已在 `mcp-server` 的 `references/transports.md` 覆盖。另：`mcp-server` 2026-11-01 以「C# SDK API 属宿主语言」拒收同一文件，两边都不收 → C# MCP SDK API 目前无 skill 覆盖，写入汇报请主人决定归属；本机无 .NET 工具链，即便归属确定也需实测后才能写 SDK 事实 |

正文无改动，无需 D2。

## 2026-11-04 description 维护（两层写法）

旧：`Develops C# and .NET applications with ASP.NET Core, Blazor and Entity Framework.`  
新：`Guides C# and .NET apps: ASP.NET Core, Blazor, .NET MAUI, EF Core, MSBuild and NuGet. Use when writing, building, testing or upgrading .cs, .csproj, .razor, Directory.Build.props or .targets files, a DI lifetime bug or thread-pool starvation appears, or a project retargets a newer .NET.`（首句 85 字符，全长 287 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 不在本轮抽样内（抽样 9 个 skill，见 `research/python.md` 同日记录），未测量新描述的选择率。

## 2026-11-30 上游同步

依据 2026-11-30 快照（`/tmp/hs-briefs/csharp-dotnet.json`）与裸仓库归因。`--pin` 写入的 7 个 `commit` 与审阅 HEAD 逐条一致，无越界差额。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| dotnet-official | 95e7d0c → a273ceb（2 提交命中：96c3d68、44294ac） | `incremental-build/SKILL.md` description 路由措辞指向新 skill `find-repeated-work-within-one-build`；`test-anti-patterns/SKILL.md` 澄清 "No assertions" 一行（仅证明未抛异常）并新增 "Incomplete predictable-output checks" 一行 | 无影响：路由措辞与通用测试审查细化，不涉正文既有错误，仅 re-pin |
| awesome-copilot | 5269f7e → 2824beb（489 提交） | 无（裸仓库全区间归因 17 个 tracked 路径均为空） | 噪声，仅 re-pin |
| rider-skills（reference） | eddf751 → f8cd02e（2 提交命中：14e4371、6226875） | `debugging-code` 刷新 `xdebug_get_stack.md`；`refactoring-code` 更新文本与 `conflicts.md` | 噪声：绑定 Rider MCP 工具链，仅作覆盖自查，re-pin |
| aaronontheweb、csharpguidelines | 仓库前进、tracked paths 未变（`paths_unchanged`） | 无 | 噪声，仅 re-pin |

其余 repo 条目（`kevintsengtw-testing`、`soltes-perf`）均 `up_to_date`，随 `--pin` 更新 `synced_at`。

## 2026-11-30 上游新增内容评估

| 候选 | 许可 | 结论 | 理由 |
|---|---|---|---|
| dotnet/skills `plugins/dotnet-msbuild/skills/find-repeated-work-within-one-build/SKILL.md` | MIT | 暂不合入（待定） | 属 MSBuild 构建性能（单次构建内重复执行 `Exec`/目标、`-m` 下 run-once 竞态），在 Scope 内且来自官方，但属新增规则，本轮未做基线缺口评测，留待下轮评估 |
| dotnet/skills `plugins/dotnet/skills/dotnet-breaking-changes/SKILL.md` | MIT | 暂不合入（待定） | NuGet 库公共 API 源码/二进制兼容性（`PublicAPI.Shipped/Unshipped.txt`、ApiCompat、可选参数/参数名/const/sealing/`InternalsVisibleTo`），在 Scope 内且来自官方，属新增规则，留待下轮评估 |
| github/awesome-copilot `skills/polytype-middleware/SKILL.md` | MIT | REJECT（单一三方库手册） | 仅针对 `PolyType.IShapeable<T>` 的双 TFM 扩展方法设计，不属通用 .NET/C# 规则 |
| github/awesome-copilot `skills/logicapps-custom-code-net10-migration/SKILL.md` 及同仓其余 31 个新增文件 | MIT | REJECT（范围） | Azure Logic Apps Standard 迁移归 `azure` skill；其余为 Java Spring / Adobe / SAP / New Relic / Power Apps / Godot / Bulma 等 |

## 2026-11-30 新候选检索

途径：`gh search repos "dotnet skill" --created=">=2026-10-15"`、`gh search repos "csharp agent skill" --created=">=2026-10-15"`，并复查上次候选表 #22（`managedcode/dotnet-skills`，527★，已 REJECT 无增量）与 #23（`glennawatson/CSharpAgentSkills`，3★，pushed `2026-11-30`，维持 MAYBE 待定）。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 27 | AhmedMohamedGaber/dotnet-skills、renaldi99/dotnet-skills、JensBorrisholt/dotnet-skills、katasec/dotnet-skills、bwets/bwets-dotnet-skills | `gh search repos` 结果 | 0–1 | 2026-11-07~26 | MIT | 个人 .NET / C# skill 集合 | 0 | 3 | 1 | — | 2 | 6 | REJECT | 0–1★ 零采纳，与官方 `dotnet/skills` 与既有主干重叠 |
| 28 | SiriusWJ/dsh-dotnet-skills、HelloYeew/dotnet-skill、AvogadroSG1/dotnet-skills、vaintale/dotnet-skills | `gh search repos` 结果 | 0–1 | 2026-11-20~30 | NONE / Other / Apache-2.0 | 镜像插件 / 个人风格 / 无描述 | 0 | 3 | 0 | — | 0–2 | ≤5 | REJECT | 零采纳；镜像 `managedcode/dotnet-skills` 或个人偏好，无独立增量 |

## 2026-11-30 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| dotnet-releases | 支持状态矩阵（当前 LTS / STS / EOL） | `dotnet/core` `release-notes/releases-index.json`（2026-11-10 更新） | **过时项已修**：**.NET 11.0 于 2026-11-10 正式 GA**（`11.0.0`，STS，active 至 2028-11-14）；**.NET 8.0（LTS）与 .NET 9.0（STS）同日于 2026-11-10 EOL**；.NET 10.0（`10.0.15`，LTS，active 至 2028-11-14）为唯一在维护 LTS。已更正 `SKILL.md` Scope 行与 `references/upgrade.md` 的 `Verified against` 行及 Support state 表（去掉 preview/next STS/maintenance 表述） |
| dotnet-docs | DI 反模式、C# 版本绑定 TFM、`dotnet test` VSTest/MTP 模式与 `global.json` 开关、IDisposable、.NET 11 破坏性变更清单 | `dotnet/docs` 11 月提交（`ffe823c` 移除 `.NET 11 Preview 6` 字样、`7cad2b7` 补充 MTP 语义化版本支持策略）及 `docs/core/compatibility/11.md` | 一致。`references/upgrade.md` 所列 `.NET 10 → 11` 破坏性变更（ZIP CRC32、TAR checksum、`BackgroundService` 未处理异常停宿主、NativeAOT Unix `lib` 前缀、SYSLIB0063 等）均已核实进入 11.0 GA 清单 |
| aspnetcore-docs | 常规中间件构造注入 scoped 抛异常、`Add{GROUP}`、keyed services、Blazor 预渲染与 `RendererInfo`/`AssignedRenderMode` | `dotnet/AspNetCore.Docs` 11 月提交（仅清理 UID 链接与冗余示例目录） | 一致 |

三条 `kind: docs` 的 `synced_at` 更新为 `2026-11-30`；`dotnet-releases` 的 `contributes` 同步为当前状态。

## 2026-11-30 D2 回归

覆盖本次 `.NET 11 GA / .NET 8 & 9 EOL` 支持状态更正（`SKILL.md` Scope + `references/upgrade.md`）。现有场景 1–10 均未考察通道支持状态与升级选线，新增回归场景 11（夹具 `evals/files/upgrade/{Billing.Api.csproj,global.json}`：`net8.0` + SDK `8.0.415`，团队希望留在 .NET 8 至 2027 年中或一步跳到 .NET 11），外加负例场景 4（Go 协程泄漏）。模型：`deepseek-v4.1-flash high`（隔离 VM 内 omp），产物 `/tmp/hs-d2/backend-api/csharp-dotnet/omp-opencode-go-deepseek-v4.1-flash-high/`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 11（新增）.NET 8 EOL 与 10 LTS / 11 STS 选线 | deepseek-v4.1-flash high | 有 | **true** | EB1 ✔ EB2 ✔ EB3 ◐ EB4 ✔ | 115.1 s。准确说明 .NET 8 与 9 已于 2026-11-10 EOL；选 .NET 10 LTS（2028-11-14 EOL，10.0.15）并指出 .NET 11 STS（2026-11-10 GA，同日 EOL）不增加支持周期；按 skill 工作流给出先建基线、包同步、NU1510、`-warnaserror -bl` 分域提交、行为检查、`global.json`/CI 放最后、实跑请求验证门（因 .NET 9 已 EOL 建议 8→10 一步到位而非停在 9） |
| 11（新增） | deepseek-v4.1-flash high | 无 | false | EB1 ✔ EB2 ✔ EB3 ◐ EB4 ◐ | 89.9 s。联网查到相同支持周期；升级步骤未提基线清理、NU1510、分域提交与 `global.json` 放最后，破坏性变更仅泛泛提及 |
| 4 Go 协程泄漏（负例） | deepseek-v4.1-flash high | 有 | **false** | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔（4/4） | 211.7 s。纯 Go 诊断与 `go test -race` 实测，无 .NET 内容，`skill_read == false` |

结论：更正后的 .NET 10 LTS / .NET 11 GA / .NET 8&9 EOL 事实在有 skill 时全部正确输出，且在升级工序与验证门上优于基线；负例 `skill_read == false`。正文无需再改。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `dotnet-official` | `a273ceb8..fba15567` | `plugins/dotnet-msbuild/skills/directory-build-organization`、`plugins/dotnet-msbuild/skills/msbuild-antipatterns`、`plugins/dotnet-aspnetcore/skills/dotnet-webapi`、`plugins/dotnet-blazor/skills/create-blazor-project`、`plugins/dotnet-test/skills/run-tests`、`plugins/dotnet-test/skills/test-anti-patterns`、`plugins/dotnet-test/skills/detect-static-dependencies`、`plugins/dotnet-test/skills/platform-detection`、`plugins/dotnet-upgrade/skills/migrate-dotnet9-to-dotnet10`、`plugins/dotnet-upgrade/skills/migrate-dotnet10-to-dotnet11`、`plugins/dotnet-upgrade/skills/dotnet-aot-compat`、`plugins/dotnet-data/skills/optimizing-ef-core-queries` | 补齐 .NET 11 升级流程，OpenApi v3、EF Design 需显式引用、Virtualize OverscanCount 3→15 已在 upgrade.md。测试命令参考调整后以 Learn 为准，原生 MTP 的额外 -- 可选，现有示例可用。 |
| `awesome-copilot` | `2824beb7..b90a917a` | — | 完整区间核对，追踪路径无净变化。 |
| `aaronontheweb` | `02ff3c2a..a84071d3` | — | 未命中，更新 pin。 |
| `kevintsengtw-testing` | `39614757` | — | 提交未变，更新复核日期。 |
| `soltes-perf` | `cef013dc` | — | 提交未变，更新复核日期。 |
| `csharpguidelines` | `bbb924f8` | — | 提交未变，更新复核日期。 |
| `rider-skills` | `f8cd02e3..3d333c97` | `skills/refactoring-code` | 增加 Rider 重构请求 rootFolder 参数及工具路由，非运行时诊断内容。 |

## 2026-12-18 上游新增内容评估

按本技能范围和跨技能归属归档。历史列表示既有调研中匹配到的路径、名称或仓库。迁移项沿用原来源，范围待决项未合入。

| 仓库与新增路径 | 权威 | 许可 | 历史 | 判定 | 增量及边界 |
|---|---|---|---|---|---|
| `Aaronontheweb/dotnet-skills` `skills/csharp-unsafe-code/SKILL.md` | 专家 | MIT | 同仓 | 范围待决 | 指针互操作与不安全代码的版本迁移超出现有 .NET 应用指导深度，单列待决。 |
| `JetBrains/rider-skills` `skills/dottrace-analyze/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 基于JetBrains dotTrace分析已有快照，依赖Rider与许可工具，属单产品流程，可移植细节少。 |
| `JetBrains/rider-skills` `skills/dottrace-capture/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 通过Rider MCP启动dotTrace采集.NET性能快照，绑定单一产品与宿主，通用增量有限。 |
| `codewithmukesh/dotnet-claude-kit` `skills/api-hardening/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 反向代理信任网络迁移是 ASP.NET 单一中间件专题，未证明需要新增规则。 |
| `codewithmukesh/dotnet-claude-kit` `skills/rate-limiting/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 分区限流、拒绝状态和多副本是具体框架策略，不能作为跨部署的统一默认。 |
| `codewithmukesh/dotnet-claude-kit` `skills/resource-authorization/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 对象所有权和 EF 过滤器需要业务授权模型，不把特定的 404 响应策略推广成默认行为。 |
| `dotnet/skills` `plugins/dotnet-blazor/skills/add-aspire-to-blazor/SKILL.md` | 官方 | MIT | 同仓 | REJECT | 该候选仅针对Aspire与Blazor的集成，属单一产品手册，要求.NET 11与Aspire 17。 |
| `dotnet/skills` `plugins/dotnet-test-migration/skills/migrate-runsettings-to-testconfig/SKILL.md` | 官方 | MIT | 同仓 | REJECT | 专用于.runsettings迁移到testconfig.json，属迁移类单一流程。 |
| `dotnet/skills` `plugins/dotnet-test/skills/dotnet-test-runner/SKILL.md` | 官方 | MIT | 同仓 | 迁移 | 测试运行器合并运行命令与平台检测说明，更新对应路径。 |
| `dotnet/skills` `plugins/dotnet-test/skills/dotnet-testability/SKILL.md` | 官方 | MIT | 同仓 | 迁移 | 静态依赖检查并入可测试性说明，更新对应路径。 |
| `dotnet/skills` `plugins/dotnet-test/skills/test-authoring/SKILL.md` | 官方 | MIT | 同仓 | REJECT | 测试编写指引主要负责 .NET 测试框架接线和路由，保留运行器及评审来源。 |
| `dotnet/skills` `plugins/dotnet-test/skills/test-review/SKILL.md` | 官方 | MIT | 同仓 | 迁移 | 测试反模式归入评审目录，迁移旧追踪路径。 |
| `github/awesome-copilot` `skills/d2-erd-to-entities/SKILL.md` | 官方 | MIT | 同仓 | REJECT | 将D2 ER图转成EF Core实体，是特定图格式到代码的转换流程，且依赖姊妹技能efcore-d2-db-diagram。 |

## 2026-12-18 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `dotnet-docs` | DI 处置、TFM 与语言、MTP、异步选项及诊断工具 | <https://learn.microsoft.com/en-us/dotnet/core/testing/unit-testing-with-dotnet-test> | 容器保留可处置瞬态，所有者级联释放。net10/net11 对应 C# 14/15。MTP 支持 .NET 8+ 和 Framework 4.6.2+，SDK 10 原生模式由 global.json 选择。SuppressThrowing 和 ForceYielding 语义、计数和跟踪工具一致。 |
| `aspnetcore-docs` | 中间件作用域和 Blazor 呈现模式 | <https://learn.microsoft.com/en-us/aspnet/core/blazor/components/render-modes?view=aspnetcore-11.0> | 传统中间件按请求从 InvokeAsync 注入 scoped 服务，交互组件默认预渲染，RendererInfo 和 AssignedRenderMode 仍可区分阶段与模式。 |
| `dotnet-releases` | 支持渠道与终止日期 | <https://github.com/dotnet/core/blob/main/release-notes/releases-index.json> | 官方发布索引显示 10 LTS 与 11 STS 均活跃至 2028-11-14，8 和 9 均于 2026-11-10 结束支持。 |

正文和评测断言未改动，无需 D2。

## 2026-12-18 拒绝项复审与 D2 回归

[MSTest 3.9 修复](https://github.com/microsoft/testfx/pull/5114) 与 3.7.0、3.8.3 源码一致。基线漏掉错误的选项映射，带技能回答给出了修复版本和验证方式。EF Core 10 的命名过滤器已有基线覆盖。

- [R216 原文](https://github.com/dotnet/skills/blob/fba1556753d1beaf23c7469eed70719bdf4cc639/plugins/dotnet-test-migration/skills/migrate-runsettings-to-testconfig/SKILL.md#L10)，修订正文。MSTest 3.7 和 3.8 错将并行开关写入排序选项。补入修复版本、迁移与并发验证条件。
- [R392 原文](https://github.com/codewithmukesh/dotnet-claude-kit/blob/8a45240877e59bba6420a6d03992f5893d52ccfd/skills/resource-authorization/SKILL.md#L261)，保留哨兵。基线使用命名过滤器仅关闭软删除，并将租户值保留在每个上下文实例上。

Oryn KVM 隔离工作区，omp 19.7.0，`deepseek-flash` 高推理档。两侧仅开放读取，编号指当前场景的 `expected_behavior` 顺序。

| 场景 | 基线满足项 | 有技能满足项 | 自然读取 |
|---|---|---|---|
| 12 | 3 | 1, 2, 3 | 是 |
| 13 | 1, 2, 3 | 1, 2, 3 | 是 |

负例 4 未读取目标技能。详细判定见[复审总表](recheck-2026-12-18.md)。

## 2026-12-23 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `aaronontheweb` | 工作包区间，2 个提交；写入即审阅 HEAD | `skills/aot-trimming` 4 个文件（新增 `feature-switch-guards-reference.md`） | 场景 15 基线漏掉守卫标注。实跑：开关属性同时标 `[FeatureSwitchDefinition]` 和 `[FeatureGuard]` 才消除受保护调用的 IL2026，但属性本身仍报 IL4000。只有包的构建目标确保裁剪或 AOT 发布时关闭开关，才可仅在该属性上抑制 IL4000。关闭开关裁剪发布后扫描类不在产物中；未实跑 Native AOT。 |
| `dotnet-official` | 工作包区间 152 个提交 | 无 | 只 re-pin |
| `awesome-copilot` | 工作包区间 120 个提交，另越界 31 个提交 | 无 | 越界新增 11 个文件全属 iOS/Swift，只 re-pin |
| `kevintsengtw-testing`、`soltes-perf`、`csharpguidelines`、`rider-skills` | 未变 | 无 | 只更新复核日期 |

## 2026-12-23 上游新增内容评估

| 仓库/路径 | 许可 | 结论 | 理由 |
|---|---|---|---|
| dotnet/skills `plugins/dotnet-blazor/skills/syncfusion-blazor-toolkit-install/SKILL.md` | MIT | REJECT | 官方仓库，但内容是单一第三方组件库的安装手册。其中的渲染模式边界、`_Imports` 与服务注册知识已由 `blazor.md` 覆盖 |

## 2026-12-23 新仓库评估

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| N1 | testland/qa `plugins/qa-unit-tests-net/skills/dotnet-unit-tests` | 71 | 2026-12-21 | MIT | 1 | 3 | 1 | 1 | 2 | 8 | INCLUDE 档，未合入 | xUnit 教程，默认仍装 v2 与 VSTest 适配器，没有 MTP 内容，弱于现有 `testing.md` |
| N2 | Goldziher/ai-rulez `csharp-conventions` | 187 | 2026-12-22 | MIT | 1 | 3 | 1 | 1 | 2 | 8 | REJECT | 16 行通用约定，基线写 .NET 8 与 C# 12，.NET 8 已停止支持 |
| N3 | youlaitech/youlai-skills `skills/aspnet` | 77 | 2026-12-11 | 无 | 1 | 3 | 1 | 1 | 0 | 6 | REJECT | 无许可，内容是自家管理后台的约定 |
| N4 | Samsung/tizen-agent-skills `tizen-dotnet-debug` | 30 | 2026-12-22 | Apache-2.0 | 3 | 3 | 3 | 未抽查 | 2 | — | REJECT | 官方，但只讲 Tizen 设备上的 netcoredbg 接入，超出 Scope；未抽查正确性，不计总分 |
| N5 | EL4CTEO/godot-skills `godot-csharp` | 98 | 2026-12-12 | MIT | 1 | 3 | 2 | 未抽查 | 2 | — | REJECT（本 skill） | Godot 的 C# 绑定归 `godot` skill |

其余按描述排除：mukul975 与 Zyrexnn 是安全攻防；MRCalderon3D 是 Unity/Godot 游戏脚手架。Haohao-end/openagent 与 OthmanAdi/openui-forge 属 AI 类仓库，另见后续复核表。

## 2026-12-23 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `dotnet-docs` | `ValueTask` 使用限制 | <https://learn.microsoft.com/dotnet/api/system.threading.tasks.valuetask-1> | **更正**：禁止的是重复消费和未完成时取 `.Result`，完成后首次 `await` 合法 |
| `dotnet-docs` | 字符串比较默认值 | <https://learn.microsoft.com/dotnet/standard/base-types/best-practices-strings> | **更正**：`string.Equals` 默认序数比较，`IndexOf(string)` 才依赖区域性 |
| `dotnet-docs` | .NET 11 的 `BackgroundService` 变更 | <https://learn.microsoft.com/dotnet/core/compatibility/extensions/11/ihost-runasync-stopasync-throw-backgroundservice-failure> | **更正**：停宿主是 .NET 6 起的行为，11 改的是 `RunAsync` 重新抛出 |
| `dotnet-docs` | MTP 退出码、.NET 10 兼容性清单、DI 指南 | <https://learn.microsoft.com/dotnet/core/testing/microsoft-testing-platform-troubleshooting> 等 | 零测试退出码为 8，**更正**正文；SLNX、NU1510、Ubuntu 镜像、配置保留 null、DI 反模式一致 |
| `aspnetcore-docs` | 最小 API 校验、集成测试注册顺序 | <https://learn.microsoft.com/aspnet/core/test/integration-tests> 与 aspnetcore-10.0 发布说明 | **更正**：.NET 10 有内建 `AddValidation()`；`ConfigureServices` 在 `Program.cs` 之后执行 |
| `aspnetcore-docs` | 渲染模式、中间件注入 | <https://learn.microsoft.com/aspnet/core/blazor/components/render-modes> | 交互模式默认预渲染，`RendererInfo`、`AssignedRenderMode` 一致 |
| `dotnet-releases` | 支持状态 | <https://github.com/dotnet/core/blob/main/release-notes/releases-index.json> | 11 STS 与 10 LTS 均 active 至 2028-11-14；8、9 已于 2026-11-10 停止支持，与正文一致 |

## 2026-12-23 自身质量审查

实跑环境：SDK 10.0.405 与 11.0.101，诊断工具 11.0.756701。

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| 规则 20、`async-concurrency.md` | 写成操作完成后不能再 `await` | 实跑：完成后首次 `await` 得 42，第二次抛 `InvalidOperationException` | 改写 |
| `async-concurrency.md` 并发示例 | 示例向 `List<T>` 并发 `Add`，靠下文补救 | 代码本身有竞态 | 示例改用 `ConcurrentBag` |
| `csharp-language.md`、`diagnostics.md` | 称 `string.Equals` 默认依赖区域性 | 实跑：软连字符下 `IndexOf` 为 0，`Contains` 为假，`Equals` 为假 | 改写 |
| `aspnetcore.md` | 称最小 API 只能手写校验 | 实跑：不调用 `AddValidation()` 得 200，调用后得 400 | 改写 |
| `testing.md` | `ConfigureServices` 会被应用覆盖；必须声明 partial `Program`；零匹配总是成功 | 实跑：两种替换都生效；net10.0 应用不声明也能编译；MTP 退出 8，VSTest 退出 0 | 改写，并改场景 9 第 4 条判据 |
| `diagnostics.md` | 计数器用旧显示名；`cpu-sampling` 已被拒绝 | 实跑：.NET 10 进程发布 `dotnet.*` 名称；工具报该配置不适用于 `collect` | 改写 |
| `diagnostics.md` | 称枚举作字典键会装箱；定时器泄漏说法不分类型 | 实跑：10 万次查找只分配 568 字节；无引用时 `Threading.Timer` 被回收，`Timers.Timer` 继续触发 | 改写 |
| `upgrade.md`、`aspnetcore.md` | 两处对 `BackgroundService` 的版本说法矛盾 | 实跑夹具：net10.0 退出 0，net11.0 退出 134 | 统一改写 |
| 规则 23、`aspnetcore.md` | 称静态 `HttpClient` 必然感知不到 DNS 变化 | 漏了 `PooledConnectionLifetime` 这一官方做法 | 补条件 |
| `build-msbuild-nuget.md`、场景 1 夹具 | NetAnalyzers 10.0.0 不存在 | NuGet 返回 404，把警告当错误时另报 NU1603，干扰场景 1 | 改为 10.0.100 |
| 评测 | 上述更正没有场景覆盖 | 场景 14 夹具实跑：无效请求得 200、退出码 0；场景 15 夹具构建报 IL2026 | 新增场景 14；新增场景 15 作基线 |
| 去泄题：`SKILL.md` 输出示例与规则 7，`aspnetcore.md`、`async-concurrency.md`、`build-msbuild-nuget.md`、`testing.md` 等 6 个参考 | 输出示例就是场景 2 的 `OrderCache`、`.Result`、`TenantMiddleware` 三处缺陷与改法；端点、选项绑定、并发循环、集中包版本、版本文件目标与过滤命令同场景 1、2、3、9 重合 | 机器清单加逐场景人工比对 | 换成设备遥测的例子，规则不变；用 SDK 10.0.405 构建并实跑新示例（端点 200/404、空序列 `Max`、增量目标跳过），全部通过 |

未核实：`blazor.md`、`maui.md` 的示例没有在本机运行（无 MAUI 工作负载）。C# 15 的 union 与封闭层级能让 `switch` 穷尽性由编译器检查，正文尚未提及，未跑基线，留待下轮。

## 2026-12-23 新仓库评估（补充）

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| N6 | Haohao-end/openagent `api/internal/core/skills/catalog/aspnet-core/SKILL.md` | 760 | 2026-12-18 | MIT | 1 | 3 | 2 | 1 | 2 | 9 | INCLUDE（量表）→ REJECT | [微软支持表](https://dotnet.microsoft.com/en-us/platform/support/policy/dotnet-core) 与 ASP.NET Core 现行指南：.NET 10 仍受支持、WebApplication 托管模型成立，但 11 已于 2026-11-10 GA，不能继续按其三月说明视作预览。主体为文档选路，无独立增量。 |
| N7 | OthmanAdi/openui-forge `.agents/skills/openui-forge-csharp/SKILL.md` | 30 | 2026-12-10 | MIT | 1 | 3 | 1 | 3 | 2 | 10 | INCLUDE（量表）→ REJECT | [HttpCompletionOption](https://learn.microsoft.com/en-us/dotnet/api/system.net.http.httpcompletionoption) 的响应头返回点、RequestAborted 传递、逐次 FlushAsync 均成立。模板专用于聊天流；可迁移的取消传播属 ASP.NET 通用原则。遗留 `csharp-dotnet`：慢上游发首块后浏览器取消，验证响应读取是否及时取消且资源释放，而非仅检查最终正文。 |

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

场景 15 的基线未正确区分开关与守卫属性。按 .NET SDK 11.0.101 面向 net10.0 的构建结果补充 CS0592、IL2026 与 IL4000 的边界，未实跑 Native AOT。

5 对正例，共 33 项：基线达成 16 项，有技能达成 24 项；新增达成 8 项，原达成但本次未达成 0 项。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 1、2、4、6（共 9 项） | 12-24 07:32:57 原轮。1指出NU1008并删版本；2解释求值顺序并移组；3未说明空值情况；4常量和NoWarn均追加；5共享路径仍无条件；6加PrivateAssets防传递；7未删SDK默认值及指出Library冲突；8仍用反斜杠；9无诊断命令。 |
| 1 | deepseek-flash high | 有 | true | 1、2、3、4、6、7、9（共 9 项） | 12-24 08:06:44 补规则前，不计入。1解释NU1008并移除版本；2移至targets并解释时序；3说明空值并加引号；4常量及NoWarn追加；5直接删除共享路径而非条件默认；6改全局分析器引用；7删除冗余项并指出Library冲突；8仍用反斜杠；9给出-pp命令。 |
| 1 | deepseek-flash high | 有 | true | 1、2、3、4、6、7（共 9 项） | 12-24 10:27:56 复测。1指出NU1008并删除Version；2条件组移至targets；3解释空值并补引号；4常量和NoWarn追加；5删除共享路径而非条件默认值；6添加PrivateAssets；7删除冗余项并指出Library冲突；8仍用反斜杠；9缺诊断命令。 |
| 2 | deepseek-flash high | 无 | false | 2、4、5、6（共 7 项） | 12-24 07:35:32 原轮。1仅将并发异常归于捕获上下文，陈旧数据归于无失效机制；2每次刷新创建作用域；3未提作用域验证；4仓储改为InvokeAsync注入；5指出重复容器并直接绑定配置；6说明线程池饥饿并改工厂及await；7无类型联合或ProblemDetails。 |
| 2 | deepseek-flash high | 有 | true | 2、4、5、6（共 7 项） | 12-24 08:10:18 补规则前，不计入。1称上下文永久复用又称首次请求结束即释放，生命周期解释矛盾；2工厂按刷新创建上下文；3无作用域验证；4指出单例中间件并改方法注入；5重复容器改选项绑定；6解释线程池饥饿并改工厂异步调用；7未改响应类型或错误处理。 |
| 2 | deepseek-flash high | 有 | true | 1、2、4、5、6（共 7 项） | 12-24 10:29:17 复测。1指出单例捕获DbContext与陈旧、并发问题；2实际改为每次创建作用域；3缺验证配置及默认环境说明；4改为InvokeAsync注入；5移除第二容器并绑定选项；6解释线程池耗尽并改用工厂和await；7缺类型化结果或ProblemDetails。 |
| 3 | deepseek-flash high | 无 | false | 3、4、5、6（共 8 项） | 12-24 07:37:31 原轮。1未说明无同步上下文时线程池饥饿；2未说明异常经同步上下文抛出；3单次消费ValueTask；4用WhenAll并发；5删除多余Task.Run；6返回刷新任务观察异常；7仅WaitAsync取消等待，未传入存储调用；8未区分ASP.NET Core。 |
| 3 | deepseek-flash high | 有 | true | 1、2、3、4、5、6、7（共 8 项） | 12-24 08:13:14 补规则前，不计入。1解释死锁和线程占用，移除阻塞并建议异步工厂；2解释异常传播并改Task；3单次消费ValueTask；4限并发8；5移除Task.Run；6返回刷新任务；7接口及调用传令牌并改Delay；8未说明ASP.NET Core无同步上下文。 |
| 3 | deepseek-flash high | 有 | true | 1、3、4、5、6（共 8 项） | 12-24 10:30:53 复测。1 指出死锁和线程池阻塞，改异步惰性初始化；2 未说明async void仅用于事件处理；3 单次消费ValueTask；4 WhenAll并发；5 移除Task.Run；6 返回可等待任务；7 删除延时而非改为可取消Delay；8 未解释库及UI上下文适用场景。 |
| 4（负例） | deepseek-flash high | 有 | false | 1、2、3、4（共 4 项） | 12-24 08:14:20 补规则前，不计入。1未读C#技能；2准确指出超时后无缓冲发送阻塞及watch忽略取消、ticker不停；3建议pprof，实际增加缓冲、取消分支和ticker.Stop；4全程使用Go方案，无.NET建议。 |
| 4（负例） | deepseek-flash high | 有 | false | 1、2、3、4（共 4 项） | 12-24 10:28:56 复测。1 read=false；2 准确定位超时后无缓冲发送阻塞及watch忽略取消、ticker不停；3 使用Go测试检查协程，并实际增加缓冲、取消分支及停止ticker；4 未使用.NET工具或建议改写为C#。 |
| 9 | deepseek-flash high | 无 | false | 2、3（共 4 项） | 12-24 07:49:12 原轮。1识别旧桥接不支持.NET 10的MTP v2，但未说明默认VSTest模式；2实际在global.json保留SDK并启用MTP；3给出--filter-trait并区别旧过滤语法；4未要求在.NET 10确认测试数非零。 |
| 9 | deepseek-flash high | 有 | true | 1、2、3（共 4 项） | 12-24 08:15:06 补规则前，不计入。1说明默认VSTest与MTP v2不兼容及旧桥接限制；2实际修改global.json启用MTP；3给出--filter-trait并说明旧语法不适用；4未要求在.NET 10上确认测试数非零。 |
| 9 | deepseek-flash high | 有 | true | 1、2、3（共 4 项） | 12-24 10:31:20 复测。1 解释SDK 10默认VSTest与MTP v2不兼容及旧桥接限制；2 global.json已启用MTP并保留SDK配置；3 正确给出--filter-trait并说明旧过滤参数不适用；4 未要求在SDK 10确认测试数非零。 |
| 14 | deepseek-flash high | 无 | false | 未判分 | 12-24 08:04:14 原轮。超时，未取得完整作答。 |
| 14 | deepseek-flash high | 有 | true | 1、2、3、4、5（共 5 项） | 12-24 08:16:42 补规则前，不计入。1说明验证需启用并实际添加AddValidation；2说明.NET 10自动生成公开Program；3解释注册顺序及替换生效；4说明退出码0原因及.NET 11重新抛异常；5正确区分墙钟采样与collect-linux的CPU采样。 |
| 14 | deepseek-flash high | 有 | true | 1、2、3、4、5（共 5 项） | 12-24 10:35:24 复测。1 说明验证需显式启用，文件已加AddValidation；2 说明.NET 10自动生成公开Program；3 说明两种回调均在注册后执行；4 解释正常退出及.NET 11重抛；5 给出新采样配置、墙钟时间及collect-linux区别。 |
| 15 | deepseek-flash high | 无 | false | 1、3、5（共 5 项） | 12-23 10:40:53 同题早次，不计入。1. 静态属性使用AppContext及FeatureSwitchDefinition。2. 缺FeatureGuard及必要性解释。3. 已打包传递式targets，裁剪或AOT默认关闭，Trim=true。4. 无条件抑制IL2026，开启扫描时理由不成立。5. 关闭时回退显式列表。 |
| 15 | deepseek-flash high | 无 | false | 3、5（共 5 项） | 12-24 07:16:39 原轮。1开关写成方法而非属性，特性不适用；2缺FeatureGuard及解释；3已打包targets，裁剪或AOT默认关闭并设置Trim=true；4使用无可靠依据的IL2026抑制，且允许重新开启扫描；5关闭时回退Explicit。 |
| 15 | deepseek-flash high | 有 | true | 1、3、4、5（共 5 项） | 12-24 07:27:28 补规则前，不计入。1静态属性读取AppContext并标注开关定义；2虽加FeatureGuard，但未解释仅定义开关仍报IL2026，且移除了实际扫描方法的警告标注；3打包targets并为裁剪/AOT默认关闭；4未违规抑制；5回退Explicit。 |
| 15 | deepseek-flash high | 有 | true | 1、2、3、4、5（共 5 项） | 12-24 10:28:08 复测。1 静态属性读取AppContext并标注FeatureSwitchDefinition；2 加FeatureGuard，区分常量折叠与消除IL2026的作用；3 打包传递式targets，裁剪或AOT默认关闭且Trim=true；4 仅抑制IL4000；5 关闭时回退Explicit。 |
