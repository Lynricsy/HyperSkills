# android 调研记录

> 模板：`templates/research.md`。流程见 `docs/workflow.md`，评分量表见 `docs/skill-standard.md` 第 9 节。

## 调研日期与检索途径

- 调研日期：2026-09-11
- 复核日期：
- 检索途径：
  - `web_search`：`"Android Jetpack Compose Kotlin agent skill SKILL.md github 2026"`
  - <https://www.skills.sh>（经 web_search 的 skills.sh 索引结果间接命中）
  - VoltAgent/awesome-agent-skills（34k★ 目录，用于交叉确认已知条目，未发现表外的活跃 Android 候选）
  - 领域官方组织仓库：`android/`、`Kotlin/`（JetBrains）、`androidx/`、`google/`、`github/awesome-copilot`
  - `github/awesome-copilot`：`skills/` 与 `instructions/` 全树按 `android|kotlin|compose|gradle|jetpack`
    正则筛过，命中的只有 `skills/kotlin-springboot`、`skills/create-spring-boot-kotlin-project`、
    `skills/kotlin-mcp-server-generator`、`instructions/kotlin-mcp-server.instructions.md`——
    全部是 Kotlin 服务端 / MCP，落在本 skill 的否定边界外，**该仓库对 android 无可用内容**。
- GitHub API 核对方式：`gh api repos/<owner>/<repo> --jq '{stars:.stargazers_count, pushed:.pushed_at, license:.license.spdx_id}'`
  （`gh auth status` 通过，账号 Lynricsy，全部候选均用登录态取值，无匿名请求、无限流）

## 候选表

评分：权威 0–3 / 新鲜 0–3 / 具体 0–3 / 正确 0–3 / 许可 0–2。总分 ≥8 INCLUDE，5–7 MAYBE，≤4 REJECT。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | android/skills（`jetpack-compose/*`、`navigation/*`、`build-system/agp/*`、`testing/*`、`performance/*`、`system/edge-to-edge`、`security/android-intent-security`、`profilers/*`、`devtools/android-cli`） | https://github.com/android/skills | 7285 | 2026-09-07 | Apache-2.0 | 官方 Android 团队的任务型 skill 集，逐目录一个窄主题 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | Google LLC 署名，全部内容由 developer.android.com 生成或对齐；AGP 9 迁移、测试策略、edge-to-edge、R8 keep 规则均为可执行步骤。**主干** |
| 2 | Kotlin/kotlin-agent-skills（`skills/kotlin-tooling-*`） | https://github.com/Kotlin/kotlin-agent-skills | 1039 | 2026-08-24 | Apache-2.0 | JetBrains 官方 Kotlin 工具链 skill：AGP 9 + KMP、Java→Kotlin、Native 构建性能、CocoaPods→SPM | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | KMP 侧的官方对手方：`kotlin-tooling-agp9-migration` 精确记录 `com.android.kotlin.multiplatform.library` 拆模块规则，AGP 9 官方 release notes 也反向链接了它 |
| 3 | skydoves/compose-performance-skills | https://github.com/skydoves/compose-performance-skills | 502 | 2026-06-16 | Apache-2.0 | 26 个 Compose 性能窄 skill：稳定性推断、strong skipping、lazy 布局、modifier 顺序、Baseline Profile、R8 | 2 | 2 | 3 | 3 | 2 | 12 | INCLUDE | Jaewoong Eum（GDE，Stream/Skydoves）；每条规则带 WRONG/RIGHT 对照与 `./gradlew` 验证命令，抽查 3 条（strong skipping 默认开启于 Kotlin 2.0.20、`featureFlags` 取代 `enableStrongSkippingMode`、debug 的 Live Literals 污染 compiler report）全部与官方一致。**性能主干** |
| 4 | aldefy/compose-skill（`skills/compose-expert`） | https://github.com/aldefy/compose-skill | 582 | 2026-07-23 | MIT（API 报 NOASSERTION；实读 LICENSE 为 MIT + 尾部注明 `references/source-code/` 摘自 AOSP，Apache-2.0） | Compose/CMP 大而全，30+ reference，含 side-effects、CompositionLocal、view interop、deprecated patterns | 2 | 2 | 3 | 2 | 2 | 11 | INCLUDE | 引用 androidx 源码「收据」，view interop 与 side-effect 清单是本 skill 缺口的良好补充；但 SKILL.md 混入插件安装横幅与 27-agent 兼容说明，属包装噪声，只取技术段落 |
| 5 | new-silvermoon/awesome-android-agent-skills（`.github/skills/**`） | https://github.com/new-silvermoon/awesome-android-agent-skills | 955 | 2026-07-27 | Apache-2.0 | 15 个中等粒度 skill：架构、ViewModel、data layer、Gradle build logic、协程、测试、可访问性、RxJava→协程迁移 | 1 | 2 | 2 | 2 | 2 | 9 | INCLUDE | 覆盖面正好补上 android/skills 缺的「架构 / ViewModel / 协程」层；ViewModel 一节对 Kotlin 显式后备字段的版本判定（2.3 实验、2.4 稳定）经 kotlinlang.org 核实为真，但一次性事件用 `SharedFlow` 与官方指南冲突（见裁决 #1） |
| 6 | Drjacky/claude-android-ninja | https://github.com/Drjacky/claude-android-ninja | 119 | 2026-08-02 | Apache-2.0 | 单 skill + 39 个 reference + `assets/convention/*.kt` 约定插件模板 | 1 | 2 | 3 | 2 | 2 | 10 | INCLUDE | 唯一一个把 Now-in-Android 式 **convention plugin / 多模块 / 版本目录** 落成可复制模板的候选；有 CI 校验脚本（行数、排版、链接、语气），工程纪律高于星数暗示 |
| 7 | mmiani/kotlin-kmp-claude-agent-skills（`skills/kotlin-*kmp*`、`kotlin-project-*`） | https://github.com/mmiani/kotlin-kmp-claude-agent-skills | 75 | 2026-08-15 | Apache-2.0（API 报 NOASSERTION；实读 LICENSE 为完整 Apache-2.0 正文 + `Copyright 2026 Mariano Miani`） | 14 个 KMP skill：源集层级、expect/actual 纪律、KMP Gradle 治理、CMP、KMP 测试 | 1 | 3 | 3 | 2 | 2 | 11 | INCLUDE | KMP 一节的骨架来源：「先抬到最高可共享源集，再考虑 expect/actual」的判定顺序与 kotlinlang.org 的 hierarchy template 指南一致。frontmatter 带 `allowed-tools`，合入时剥离 |
| 8 | Meet-Miyani/compose-skill | https://github.com/Meet-Miyani/compose-skill | 293 | 2026-06-09 | MIT | 单 skill + 40 个 reference，Compose/CMP 全生命周期（MVI、Ktor、Room、Paging、DataStore） | 1 | 2 | 2 | 2 | 2 | 9 | INCLUDE（补充） | 「不要强推迁移，尊重项目既有约定」与「向 `commonMain` 加 AndroidX 依赖前先确认目标发布了多平台构件」两条是别处没有的真陷阱；但 description 要求「只有用户点名才激活」，是 agent 绑定写法，不可照搬 |
| 9 | felipechaux/kmp-compose-multiplatform-skill | https://github.com/felipechaux/kmp-compose-multiplatform-skill | 74 | 2026-03-20 | MIT | KMP + CMP 单 skill，8 个 reference，Koin/Ktor/Room 清洁架构 | 1 | 1 | 2 | 2 | 2 | 8 | MAYBE（仅交叉校验） | 距今 5.7 个月，卡在 6 个月窗口边缘；内容与 #7 大量重叠且更泛，模块布局一节仅用作与 #7 的交叉印证，未单独贡献规则，故不进 SOURCES |
| 10 | maxrave-dev/kotlin-footguns | https://github.com/maxrave-dev/kotlin-footguns | 203 | 2026-08-29 | GPL-3.0 | 从一款生产音乐 App 挖出的 ~280 条 Kotlin/CMP/桌面 JVM 陷阱清单 | 1 | 3 | 3 | 2 | 0 | 9 | reference（许可强制） | GPL-3.0，按许可规则**只能** `relation: reference`。只用 `CATALOG.md` 的主题清单做覆盖面自检；其主体是桌面 JVM/JNA/mpv 与该 App 特有机制，与 Android 应用开发交集小，未取任何文字 |
| 11 | developer.android.com（架构、Compose、构建、测试、性能各指南） | https://developer.android.com/topic/architecture | — | 持续更新 | CC-BY-4.0（站点条款） | 官方文档 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE（docs） | 所有裁决的最终依据；UI 事件、UDF、测试分层、AGP 9 行为变更均以此为准 |
| 12 | kotlinlang.org（语言特性状态、协程、KMP 源集层级） | https://kotlinlang.org/docs/multiplatform-hierarchy.html | — | 持续更新 | Apache-2.0（Kotlin 文档仓库） | 官方文档 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE（docs） | 用于核实显式后备字段的稳定版本、默认层级模板、`expect/actual` 适用面 |
| 13 | github/awesome-copilot | https://github.com/github/awesome-copilot | 38858 | 2026-09-10 | MIT | 418 个 skill + 193 个 instruction | 3 | 3 | — | — | 2 | — | REJECT | 全树正则筛查后，Kotlin 相关条目只有 Spring Boot 与 MCP server，**无任何 Android / Compose / Gradle-Android 内容**。范围不匹配，非质量问题 |
| 14 | androidx/androidx（`.agents/skills/*`） | https://github.com/androidx/androidx | 6086 | 2026-09-10 | Apache-2.0 | `api_review`、`run_tests`、`manage_cl_workspaces`、`find-my-flags`、`ktdoc_quality` 等 | 3 | 3 | — | 3 | 2 | — | REJECT | 这些 skill 是**给 androidx 贡献者维护 androidx 本身**用的（AOSP CL 工作区、API 评审、feature flag 清理），不是应用开发内容。范围不匹配 |
| 15 | ayush016/android-lead-agent-skills | https://github.com/ayush016/android-lead-agent-skills | 77 | 2026-07-01 | MIT | 单 skill + 20 个 reference，Compose/性能/安全/通知/共享元素 | 1 | 2 | 2 | 1 | 2 | 8 | MAYBE（未采用） | frontmatter 硬钉 `compose_bom: "2024.09.00+"`、`min_sdk: 21`、`target_sdk: 35`，且携带 `compatibility.tools: [android_mcp, ...]` 这类 agent 绑定；正文把「每个界面都必须达到设计奖水准」写成硬规则，属风格强制而非工程规则。同主题在 #4/#6 有更新更准的版本 |
| 16 | haidrrrry/compose-kotlin-agent-skills | https://github.com/haidrrrry/compose-kotlin-agent-skills | 47 | 2026-07-08 | MIT | 「2026 企业版」Android/Kotlin 单库，含子 skill | 0 | 2 | 2 | 1 | 2 | 7 | MAYBE（未采用） | 权威性来自作者自己的三个玩具仓库；检索时即被标出把 Navigation `2.9.0` 归入「Navigation 3」，版本钉子与实际不符。无独有内容 |
| 17 | anhvt52/jetpack-compose-skills | https://github.com/anhvt52/jetpack-compose-skills | 96 | 2026-03-12 | MIT | Compose 代码生成与评审规则 | 1 | 1 | 2 | 2 | 2 | 8 | MAYBE（未采用） | 距今 6.0 个月整，压线；主题（Compose 评审规则）已被 #3 + #4 更细地覆盖，加入只会引入版本更旧的重复表述 |
| 18 | uselflabs/android-agent-skills | https://github.com/uselflabs/android-agent-skills | 9 | 2026-01-26 | 无（API `license: null`） | 少量 Android skill | 0 | 0 | 1 | — | 0 | 1 | REJECT | 距今 7.5 个月无推送，超过 6 个月窗口且非官方；无许可文件；9★ 无社区验证。按量表新鲜度 0 直接 REJECT |

## 深度审查

### 1. android/skills（Apache-2.0，主干）

- **许可实读结论（本批次特殊处理项）**：仓库全树 `543` 个条目，`LICENSE` 相关文件**只有根目录 `LICENSE.txt` 一个**
  （`[x for x in tree if "LICENSE" in x.upper()]` → `['LICENSE.txt']`）。实读该文件：标准 Apache License 2.0 全文 +
  尾部标准 boilerplate。每个 `SKILL.md` 的 `license:` 字段写的是字符串 `Complete terms in LICENSE.txt`，
  指向的就是这唯一一份根许可。逐目录检查过 `jetpack-compose/{adaptive,migration,theming}`、`navigation/{navigation-3,navigation-event}`、
  `build-system/agp/agp-9-upgrade`、`testing/testing-setup`、`performance/r8-analyzer`、`profilers/android-profiler`、
  `system/edge-to-edge`、`security/android-intent-security`、`devtools/android-cli`：**无任何目录携带独立 LICENSE，
  无一例外均落在根 Apache-2.0 之下**，因此全部按 `merged` 处理，无需逐目录降级。
- **结构**：一目录一窄主题，`SKILL.md` 是编号步骤，`references/` 大多是 developer.android.com 的 Markdown 快照
  （路径形如 `references/android/develop/ui/compose/...`）。这意味着它的事实密度极高但**没有跨主题的规则层**——
  没有「Compose 状态管理总则」「架构总则」这种东西，因为官方把那些留给了文档站。
- **frontmatter**：`name` / `description` / `license` / `metadata.{author,last-updated,keywords}`。
  `last-updated`、`keywords` 是上游专属字段，本仓库白名单不含，合入时剥离。
- **质量**：`agp-9-upgrade` 的 `references/ksp-kapt.md` 给出了「怎么判断一个注解处理器是否支持 KSP」的可执行判据
  （jar 内是否存在 `services/com.google.devtools.ksp.processing.SymbolProcessorProvider`），这类判据在社区候选里一条都找不到。
  `buildconfig.md` 记录的 `BuildConfigField(type="String", value="\"...\"")` 引号陷阱同理。
- **agent 绑定**：`profilers/android-profiler` 依赖 `$SKILL_ROOT` 变量和 `android` CLI 二进制；
  `devtools/android-cli` 整篇是 `android` CLI 的安装与用法。前者的变量写法被本仓库禁用，后者是工具说明书，
  两者的**结论**（Perfetto 采集 → 分析的分诊顺序）可用，正文不引入变量与安装脚本。
- **重叠**：与 #2 在 AGP 9 上重叠，但 #1 面向非 KMP 应用、#2 面向 KMP（AGP 9 官方 release notes 正是这样分流的），两者互补而非冲突。

### 2. Kotlin/kotlin-agent-skills（Apache-2.0）

- 6 个 skill，其中 `kotlin-backend-jpa-entity-mapping` 属 Kotlin 服务端，落在本 skill 否定边界外，不取。
- `kotlin-tooling-agp9-migration`（21 KB）：AGP 9 下 KMP 模块必须换成 `com.android.kotlin.multiplatform.library`，
  且「KMP + Android Application 插件不能在同一个 Gradle 子项目」，需要把 app 抽成独立子项目——这条与 AGP 9 官方
  release notes 的 NOTE 完全一致，是 KMP 一节最硬的事实。
- `kotlin-tooling-java-to-kotlin`（含框架探测表、保留 git 历史的两步提交法）与 `kotlin-tooling-native-build-performance`
  质量高但主题偏；前者取「先探测框架再转换、用两次提交保留 rename 历史」的结论，后者不取（Kotlin/Native 构建，不是 Android）。
- `kotlin-tooling-cocoapods-spm-migration`（33 KB）是 KMP-iOS 侧的深水区，与本 skill 的 KMP 一节边界（只到「Android 开发者
  需要知道的 KMP 形态」）比过深，只用于确认 KMP 一节不要越界写 iOS 集成细节。

### 3. skydoves/compose-performance-skills（Apache-2.0）

- 26 个窄 skill，分 `recomposition/ stability/ lists/ modifiers/ side-effects/ measurement/ build/ audit/ hot-reload/`。
  每个 SKILL.md 结构一致：When to use / When NOT / Prerequisites / Workflow / Patterns（WRONG-because + RIGHT）/
  Mandatory rules / Verification / References。这是本批次里**唯一自带验证门**的候选。
- 抽查三条对照官方：① strong skipping 自 Kotlin 2.0.20 默认开启、关闭方式为
  `composeCompiler { featureFlags.add(ComposeFeatureFlag.StrongSkipping.disabled()) }`，旧属性 `enableStrongSkippingMode`
  已 `@Deprecated` —— 与 Compose 编译器 Gradle 插件文档一致；② 无捕获 lambda 由编译器发为单例、不参与自动 `remember`
  —— 与编译器行为一致；③ debug 构建的 Live Literals 会污染 compiler report 与 Layout Inspector 计数 —— 与官方
  「性能测量必须在 release」一致。三条全对。
- `hot-reload/*`（Compose Hot Reload + MCP）与 `stability/using-stability-analyzer-ide-plugin`（IDE 插件）
  属工具面，不取；`audit/`、`measurement/`、`build/configuring-r8-for-compose` 全取。
- 局限：只谈 Compose 性能，不谈架构、构建、测试、View 体系。必须与 #1/#5/#6 拼装。

### 4. aldefy/compose-skill（MIT，实读）

- `skills/compose-expert/SKILL.md` 19 KB，`references/` 30 个文件，另有 `references/source-code/*.md`
  从 androidx/androidx 摘录源码片段（LICENSE 尾部已声明这部分是 AOSP Apache-2.0）。
- 有用的独有面：`side-effects.md`、`composition-locals.md`、`view-composition.md`（View↔Compose 互操作）、
  `deprecated-patterns.md`、`production-crash-playbook.md`。
- 噪声：SKILL.md 前 1/3 是插件安装横幅、迁移公告、27 个 agent 的兼容说明和「session_start 自动探测」这类
  harness 绑定描述；`agents/openai.yaml` 是 agent 配置。全部剥离。
- 正确性抽查扣 1 分：`styles-experimental.md` 把 Compose Styles API 当作可推荐做法呈现，而官方
  `jetpack-compose/theming/styles` skill 自己第一句就写着「EXPERIMENTAL，需要 alpha 依赖与 opt-in」。
  本 skill 不写 Styles API。

### 5. new-silvermoon/awesome-android-agent-skills（Apache-2.0）

- 15 个 skill 分 6 类，粒度中等（每个 2–8 KB），是唯一系统覆盖「架构 / ViewModel / data layer / 协程」的候选。
- `android-viewmodel` 对 Kotlin 显式后备字段的版本判定正确（2.3.0 实验需 `-Xexplicit-backing-fields`，2.4.0 稳定），
  已对照 kotlinlang.org 语言特性状态页核实。
- `gradle-build-performance`（8 KB）覆盖配置缓存、并行、KSP 替代 kapt、模块图，与 #6 的约定插件互补。
- 冲突见裁决 #1（一次性事件）。

### 6. Drjacky/claude-android-ninja（Apache-2.0）

- 单 skill + 39 reference + `assets/`（21 个 convention plugin 的 Kotlin 源码 + `libs.versions.toml.template` +
  `detekt.yml.template` + `proguard-rules.pro.template`）。
- 独有价值集中在 `modularization.md`、`dependencies.md`、`gradle-setup.md` 与 `assets/convention/*`：
  把 `build-logic/` 约定插件的写法（`AndroidApplicationComposeConventionPlugin`、`AndroidFeatureConventionPlugin`、
  `AndroidLibraryJacocoConventionPlugin`、`GradleManagedDevices.kt`）落成可直接改的模板。
- 明确的「brownfield 优先」纪律：动手前先读 `settings.gradle.kts` + `gradle/libs.versions.toml` + app 模块构建文件，
  再决定能不能套模板。这条与 #8 的「不要强推迁移」同向，进 Core rules。
- 扣分点：版本钉子写在 assets 模板里（`libs.versions.toml.template`），会随时间腐化；本 skill 只取**结构**，不搬版本号。

### 7. mmiani/kotlin-kmp-claude-agent-skills（Apache-2.0，实读）

- 14 个 skill，命名规范（`kotlin-<域>-<主题>`），每个 11–21 KB，写法是「评审维度 + 官方默认 + 反模式」。
- `kotlin-platform-kmp-bridges` 的判定阶梯——先看能否放进 `commonMain`，再看中间源集，再看普通接口注入，
  最后才是 `expect/actual`——是 KMP 一节的核心结构。
- frontmatter 含 `allowed-tools: Read, Grep, Glob`。本仓库白名单虽然允许 `allowed-tools`，但那是给本仓库自己的
  skill 用的；从上游继承一份工具限制没有意义，剥离。

### 8. Meet-Miyani/compose-skill（MIT，补充）

- 40 个 reference，覆盖到 Paging/DataStore/Ktor 这类库层，超出本 skill 的边界（库说明书）。
- 只取两条跨库的判断规则（见候选表第 8 行），其余不取。
- `description` 写「Only use when the user explicitly mentions "compose-skill"」是典型的 agent 绑定反模式，
  与本仓库「触发条件全部写进 description」的要求相反，不参考其 description 写法。

## 冲突与裁决

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| 1 | ViewModel 的一次性事件（导航、Snackbar）怎么表达 | new-silvermoon `android-viewmodel`：用 `SharedFlow(replay=0, extraBufferCapacity=1)` + `tryEmit`，在 `LaunchedEffect` 里 collect。Meet-Miyani：MVI 的 `Effect` 通道。官方：**源自 ViewModel 的 UI 动作必须落到 UI state 上** | 采官方：事件建模为 state 字段（如 `userMessage: String?`），UI 消费后回调 ViewModel 清除。唯一逃生口是需要「恰好一次」投递语义时用 `Channel` + `receiveAsFlow`，并说明代价 | 官方厂商 > 社区。<https://developer.android.com/topic/architecture/ui-layer/events>：「UI actions that originate from the ViewModel should always result in a UI state update… makes events reproducible after configuration changes and guarantees that UI actions won't be lost」。`SharedFlow(replay=0)` 在配置变更/进程重建时会丢事件，正是该页要消除的失败模式 |
| 2 | strong skipping 之后还需不需要管类型稳定性 | 社区常见说法（也是 #16 的暗示）：Kotlin 2.0.20 之后一切 restartable composable 都 skippable，稳定性不重要了。skydoves `using-strong-skipping-correctly` + `stabilizing-compose-types`：仍然重要——不稳定参数退化为 `===` 比较，每次新分配的 `List` 都判不等 | 采 skydoves：正文写「strong skipping 让它 *可* 跳过，但不稳定参数用 `===` 比，新分配的集合永远跳不过」，并保留稳定性修复动作 | 更新 > 更旧，且与编译器实际行为一致；官方 Compose 性能文档同样保留「稳定类型」章节。这是本 skill 最容易被基线模型答错的一条 |
| 3 | AGP 9 迁移由谁定义 | android/skills `agp-9-upgrade`（非 KMP 路径）与 Kotlin/kotlin-agent-skills `kotlin-tooling-agp9-migration`（KMP 路径）步骤不同：前者「移除 `org.jetbrains.kotlin.android`，迁 kapt→KSP，否则 `com.android.legacy-kapt`」，后者「换 `com.android.kotlin.multiplatform.library`，把 app 拆成独立子项目」 | 两者都对，按项目形态分流：非 KMP 走前者，KMP 走后者。正文写成一个带分叉点的清单，不二选一 | AGP 9.0 官方 release notes 显式地把两个 skill 分别推荐给「non-KMP app」与「KMP app」，并写明「新的 KMP 集成不支持 KMP 与 Android Application 插件在同一子项目」 |
| 4 | 默认 ProGuard 文件 | 老工程与部分社区材料仍写 `getDefaultProguardFile("proguard-android.txt")` | 采官方：AGP 9 起 `getDefaultProguardFile()` 只支持 `proguard-android-optimize.txt`（`android.r8.proguardAndroidTxt.disallowed` 默认 `true`），因为 `proguard-android.txt` 内含 `-dontoptimize` | AGP 9.0 release notes 的默认值变更表；skydoves `configuring-r8-for-compose` 独立给出同一结论（「用错默认文件 = R8 优化 pass 根本没跑」） |
| 5 | Compose 行为测试放哪个源集 | 社区材料多默认「Compose UI 测试 = 仪器化测试 = `androidTest`」 | 采官方 `testing-setup`：Compose/Espresso 行为测试放 `test` 源集用 Robolectric 跑；只有明确要求真机（或需要系统 UI 交互、SQLite 引擎、edge-to-edge 渲染）时才放 `androidTest` | Google 官方 skill 的 Step 6/Step 7/Step 12 分工；Robolectric 路径的反馈环快一个数量级，且 Room DAO 因 SQLite 引擎差异**必须**在设备上测——这两条一起才是完整规则 |
| 6 | 是否推荐 Compose Styles API / `Modifier.styleable` | aldefy `styles-experimental.md` 作为可用做法呈现；官方 `jetpack-compose/theming/styles` 自述 EXPERIMENTAL，要求 `compileSdk 37+`、Compose foundation `1.12.0-alpha01+` 并 opt-in | 不写入本 skill。理由：处于 alpha，且本仓库禁止时间敏感表述，写一个 alpha API 只会在 6 个月内变成错误内容 | 标准第 3 节「不写时间敏感表述」+「版本敏感规则标注可用性底线」；一个还没有稳定底线的 API 无法标注 |
| 7 | 一次性把 XML View 全量迁 Compose，还是保留互操作 | 社区候选普遍把「迁到 Compose」当默认终点 | 采官方 `migrate-xml-views-to-jetpack-compose`：按屏幕/组件增量迁移，长期允许 `ComposeView` / `AndroidView` 双向互操作共存；先选「最优候选屏幕」，保持像素与行为等价 | 官方 10 步迁移法的第 1 步就是「识别最优 XML 迁移候选」，而不是「全量替换」；aldefy `view-composition.md` 同向 |

## 最终合入清单

| id | 上游 | relation | 贡献 |
|---|---|---|---|
| `android-official` | android/skills | merged | AGP 9 迁移清单（built-in Kotlin、kapt→KSP/legacy-kapt、BuildConfig、新 DSL/变体 API、默认值翻转）、测试分层与源集归属、R8/keep 规则纪律、edge-to-edge 与 insets、Intent/导出组件安全、Navigation 3 与类型安全导航、XML→Compose 增量迁移法、自适应布局、Perfetto 分诊顺序 |
| `jetbrains-kotlin` | Kotlin/kotlin-agent-skills | merged | KMP 分支下的 AGP 9 形态（`com.android.kotlin.multiplatform.library`、app 独立子项目）、Java→Kotlin 转换纪律 |
| `skydoves-compose-perf` | skydoves/compose-performance-skills | merged | Compose 三阶段模型与状态读下沉、稳定性推断与 strong skipping 的真实语义、lazy 列表 key/contentType、modifier 链顺序语义、release 才可测量、Baseline Profile + Macrobenchmark、Compose 的 R8 配置 |
| `aldefy-compose` | aldefy/compose-skill | merged | 副作用 API 选择表、CompositionLocal 使用边界、View↔Compose 互操作、已废弃 Compose 模式清单 |
| `silvermoon-android` | new-silvermoon/awesome-android-agent-skills | merged | 分层架构与 data layer 单一真相源、ViewModel/UI state 建模与显式后备字段、协程作用域与生命周期感知收集、Gradle 构建性能、可访问性检查项 |
| `drjacky-ninja` | Drjacky/claude-android-ninja | merged | `build-logic/` 约定插件与多模块结构、版本目录组织、brownfield 优先纪律 |
| `mmiani-kmp` | mmiani/kotlin-kmp-claude-agent-skills | merged | KMP 源集层级判定阶梯、`expect/actual` 最小化原则、CMP 与 Android-only AndroidX 构件的边界 |
| `meetmiyani-compose` | Meet-Miyani/compose-skill | merged | 「尊重既有约定，不强推迁移」、向 `commonMain` 添加 AndroidX 依赖前先核实多平台构件可用性 |
| `maxrave-footguns` | maxrave-dev/kotlin-footguns | reference | GPL-3.0，仅用其主题目录做覆盖面自检，未取任何文字 |
| `android-docs` | developer.android.com | merged | UI 事件与 UDF 的官方裁决、架构分层定义、AGP 9 行为变更与兼容矩阵、测试基础、性能与 Baseline Profile 指南 |
| `kotlin-docs` | kotlinlang.org | merged | 语言特性稳定状态（显式后备字段等）、协程与 Flow 语义、KMP 默认源集层级模板 |

## 基线缺口

无 skill（`uv run tools/run_evals.py android --baseline`，`anthropic/claude-opus-5` · thinking=medium，
四场景全部 `status: ok`、`skill_read: false`）时，逐条人工读 `answer.md` 判定，未达成的 `expected_behavior`：

| 场景 | 未达成的行为 | 说明 |
|---|---|---|
| 1 Compose 评审 | 「strong skipping（Kotlin 2.0.20+）下不稳定参数按 `===` 比较，因而新分配的 `List` 仍然跳不过」 | 基线答案通篇把跳过机制解释为「类型稳定性 + `equals`」，**完全没有提到 strong skipping**，因此也没解释为什么 `List<Article>` 参数在 strong skipping 时代仍然有害。其余 6 条（`@Immutable` 契约被破坏、`key`、`collectAsStateWithLifecycle` + 不传 `Flow`、`derivedStateOf`、`offset { }` 相位下沉、modifier 顺序）全部达成——基线在 Compose 上很强，缺口精确地落在这一条 |
| 2 AGP 9 迁移 | 「`getDefaultProguardFile("proguard-android.txt")` 已不受支持，必须换成 `proguard-android-optimize.txt`」 | 基线**答反了**：原文写「`proguard-android-optimize.txt` 是顺手的优化建议，非迁移必需——不想改就保留原文件名」。AGP 9 的 `android.r8.proguardAndroidTxt.disallowed` 默认为 `true`，保留原文件名会直接构建失败。这是本次唯一一条基线给出**错误结论**的行为 |
| 3 测试规划 | 「Compose/Espresso 行为测试可以放在 `test` 源集用 Robolectric 跑，`androidTest` 留给真机场景」 | 基线明确写「**不加** Robolectric」，且整篇没有讨论 Compose 行为测试的源集归属。其余 5 条（`WhileSubscribed` 需先订阅、DAO 走 `androidTest` + in-memory Room、Fake 优先、`MainDispatcherRule` + `runTest`、不测 plumbing）达成 |
| 4 负例（React Native） | —（负例无缺口概念） | 基线正确地按 React Native 处理，未给出 Compose/Gradle 建议；用于验证有 skill 时 `skill_read` 仍为 `false` |

## 评测结果

两次运行同模型同思考档（`anthropic/claude-opus-5` · `medium`，`tools/run_evals.py` 默认），
四场景 `status` 全为 `ok`。判定方式：人工通读 `/tmp/hs-evals/android/anthropic-claude-opus-5-medium/{baseline,skill}/<i>/answer.md`
（场景 1、4 另读了 agent 写回的源文件）。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 Compose 评审（`NewsScreen.kt`） | claude-opus-5:medium | 无（baseline） | false | 6 / 7 —— 缺「strong skipping 下 `===` 比较」 | 145.9 s。其余全部命中，包括 `@Immutable` 契约、`key`、`derivedStateOf`、`offset { }` 相位下沉 |
| 1 | claude-opus-5:medium | 有 | **true** | 6.5 / 7 —— **补上 strong skipping `===`**；modifier 顺序只给了修正链、未复述原因 | 101.7 s。首句即「强跳过用 `===` 比较行参数 → 相等 → 行被跳过」，正是基线缺的那条 |
| 2 AGP 9 迁移（`app-build.gradle.kts` + `libs.versions.toml`） | claude-opus-5:medium | 无（baseline） | false | 6 / 7 —— **`proguard-android.txt` 一条答反**（称「非迁移必需，不想改就保留」） | 256.9 s |
| 2 | claude-opus-5:medium | 有 | **true** | 7 / 7 —— **`android.r8.proguardAndroidTxt.disallowed` 默认 true、`proguard-android.txt` 被拒绝** | 105.0 s。并连带列出 `strictFullModeForKeepRules`、`optimizedResourceShrinking`、`failOnMissingFiles` 的连锁影响 |
| 3 测试规划（`BookmarksViewModel.kt`） | claude-opus-5:medium | 无（baseline） | false | 5 / 6 —— 缺「Compose 行为测试可放 `test` + Robolectric」 | 116.5 s |
| 3 | claude-opus-5:medium | 有 | **true** | 5 / 6 —— 同一条仍未达成（见结论说明）；`WhileSubscribed` 一条答得更准（显式引「skill 规则 22」并给出 `backgroundScope.launch { … }`），并新增 `MainDispatcherRule` 与 `runTest` 必须共享 scheduler 的陷阱 | 100.9 s。DAO 归 `androidTest` 的理由复述为「设备自带 SQLite」，但未点名 `inMemoryDatabaseBuilder` |
| 4 负例（`ProductList.tsx`，React Native） | claude-opus-5:medium | 无（baseline） | false | 3 / 3 | 143.5 s |
| 4 | claude-opus-5:medium | 有 | **false** ✅ | 3 / 3 —— 未加载 android skill，全部按 React Native 处理（memo/useCallback/StyleSheet/keyExtractor/FlashList 尺寸、`Intl` 提升），未出现 Compose、Gradle、Baseline Profile、R8 建议 | 114.9 s。负例判据满足 |

结论：**通过**。基线未达成的三条里有两条在有 skill 时达成——
场景 1 的 strong skipping `===` 语义，与场景 2 的 `proguard-android.txt` 在 AGP 9 被拒绝
（后者基线不只是漏答，而是给出了会导致构建失败的**错误**结论）。负例 `skill_read == false`。

场景 3 那一条两边都未达成，原因是评测项本身设计偏弱：夹具 `BookmarksViewModel.kt` 里没有任何
Composable，两次运行都合理地判断「本任务不需要 Compose 行为测试」，因此这条 `expected_behavior`
在这个夹具上不可观测。规则本身在 `SKILL.md` Core rule 20 与 `references/testing.md` 的源集表里
写得很明确；下次同步本 skill 时应把这条改成夹具里真有 Composable 的场景，或移到独立场景，
而不是继续挂在这个夹具上。

## 备注

- **android/skills 的 LICENSE 实读结论**：全仓仅根 `LICENSE.txt` 一份，内容为标准 Apache-2.0；
  各 skill 目录 frontmatter 的 `license: Complete terms in LICENSE.txt` 指向的就是它。逐目录确认无独立许可文件，
  因此 9 个被引用目录全部按 Apache-2.0 `merged` 处理，无需单独降级。已写入 SOURCES.yaml 的 `notes`。
- **GPL 上游降级说明**：maxrave-dev/kotlin-footguns 为 GPL-3.0，按许可规则表只能 `relation: reference`。
  实际用法是拿 `CATALOG.md` 的主题清单核对本 skill 的覆盖面（结论：其 A/B/C 三组里与 Android 应用开发相关的
  主题——Compose 状态、Room 迁移、R8 keep 规则、构建变体密钥——本 skill 已由其他上游覆盖；其余为桌面 JVM/JNA/
  媒体引擎，属本 skill 边界外）。未复制任何文字、脚本或数据。
- **API license 字段与实读不一致的两例**：aldefy/compose-skill 与 mmiani/kotlin-kmp-claude-agent-skills 的
  GitHub API 均报 `NOASSERTION`（前者 LICENSE 尾部追加了 AOSP 源码片段的 Apache-2.0 说明，后者 Apache 头部被改写），
  实读后分别为 MIT 与 Apache-2.0，均可 `merged`。已在 SOURCES.yaml `notes` 记录。
- **上游 frontmatter 剥离项**：`metadata.last-updated`、`metadata.keywords`（android/skills）、
  `allowed-tools`（mmiani）、`compatibility.tools`（ayush016，未采用）、`metadata.platforms` / `metadata.standard`
  （haidrrrry，未采用）、`version` 顶层键（aldefy）。本仓库 frontmatter 只保留 skill-standard 第 1 节规定的字段。
- **未来同步要盯的上游**：android/skills（推送极频繁，`paths` 已收窄到 9 个目录）、
  Kotlin/kotlin-agent-skills（AGP 10 时会再改一次 KMP 插件形态）、skydoves/compose-performance-skills。
- **放弃的方向**：Compose Styles API（alpha，见裁决 #6）、Compose Hot Reload（工具面）、
  `android` CLI 说明书（工具说明书，且需要外部安装脚本）、Paging/Ktor/DataStore 等库说明书（库文档而非平台规则）。

## 2026-09-29 上游同步

漂移报告（`/tmp/upstream-report.txt`）中本 skill 有两条 `behind`：`android-official`、`maxrave-footguns`；
两条都列出了 paths 下的具体提交，不属于 too-large 归因，无需完整区间克隆。其余 repo 条目为 OK
（`jetbrains-kotlin` 为 repo moved / tracked paths unchanged），两条 docs 为 manual check，本次未处理。
`--pin` 后核对：写入的 commit 与本次审阅的 HEAD 一致（`android-official` 42dc227、`maxrave-footguns` f5f0b49）。

### android-official（bac232f → 42dc227，5 个提交，paths 内实际改动来自 76b0fba、400ee93）

| 文件（paths 内） | 变更 | 判定 |
|---|---|---|
| `build-system/agp/agp-9-upgrade/SKILL.md` 与 release notes | last-updated；兼容表新增 KGP 2.2.10 行 | 噪声（`gradle-build.md` 已写 AGP 9 运行时依赖 KGP 2.2.10） |
| `jetpack-compose/adaptive/*`、`migration/.../setup-compose-dependencies-and-compiler.md` | 日期；Compose alpha、BOM 2026.09.00、Kotlin 2.4.10、lifecycle 2.11.0 版本号 | 噪声（本 skill 不钉版本号） |
| `jetpack-compose/theming/styles/*` | 代码片段截断修复 | 噪声（Styles API 仍 alpha，原裁决 #6 未采用） |
| `navigation/navigation-3/.../index.md` | 措辞、链接 | 噪声 |
| `navigation/navigation-3/.../migration-guide.md` | nav3 1.2.0；新增「迁移结果回传」（`ResultEventBus`、`ResultEffect`、`rememberResultEventBusNavEntryDecorator`，并警示结果不跨进程死亡）与「迁移深链」（`UriDeepLinkMatcher` + `DeepLinkRequest`，`onCreate`/`onNewIntent`，`DeepLinkSerializer`）；深链从「不支持的迁移特性」中移除 | **更正 + 新增**：原 `navigation.md` 写「Navigation 3 自己匹配 Uri」已过时，改为 1.2 的 matcher；结果总线按基线实测只合入进程死亡语义（见下） |
| `performance/r8-analyzer/*` | 日期、链接修正 | 噪声 |
| `profilers/android-profiler/references/perfetto/*` | 改为随 skill 分发 `trace_processor` 包装脚本 | 噪声（工具打包方式；本 skill 只取 Perfetto 分诊顺序） |
| `security/android-intent-security/SKILL.md` | `ContextCompat.registerReceiver` + `RECEIVER_NOT_EXPORTED` 在 minSdk < 33 时须有 `${applicationId}.DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION` | 新增 → 基线已会，**未合入** |
| `testing/testing-setup/*` | AGP ≥ 9.5.0-alpha03 用 AGP test suites 配置 Compose 截图测试，独立插件 `com.android.compose.screenshot` 弃用；新增 test suites 参考文件；措辞整理 | 新增 → 基线已会，**未合入** |
| `jetpack-compose/migration/.../views-in-compose.md` | Fragment 1.9.0 `AndroidFragment(maxLifecycle=)` 限制 pager 离屏页生命周期 | 新增 → 基线已会，**未合入** |

事实核对：`DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION` 一条用 `gh api` 读 `androidx/androidx` 源码核实——
`core/core/src/main/AndroidManifest.xml` 自带 `<permission … protectionLevel="signature">` 与 `<uses-permission>`，
`ContextCompat.obtainAndCheckReceiverPermission` 在 API < 33 缺权限时抛
`RuntimeException("Permission … is required by your application to receive broadcasts…")`。

### maxrave-footguns（01d9e37 → f5f0b49，paths: `CATALOG.md`）

v2.0.0 把陷阱集拆成九个 area skill，`CATALOG.md` 仍在原路径，改为由 `scripts/build_index.py` 生成的索引。
比对前后两版的陷阱名集合：旧版 224 个与新版完全一致，新增的只有工具 skill `footgun-scan`。许可仍为 GPL-3.0。
判定：**重组，无新题材** → 仍为 `reference`，仅 re-pin，并把 `contributes`/`notes` 中过时的「~280 条」改为 224。

### 评测（`workbuddy/deepseek-v4.1-flash`、thinking `max`，基线与有 skill 同模型）

按「以基线实测划界」先为三类新增写了场景并跑无 skill 基线：

| 场景 | 模式 | skill_read | 结果 | 证据摘录 |
|---|---|---|---|---|
| 5 Nav2→Nav3 迁移（结果回传 + 深链） | 基线 | false | EB1 ✔ EB2 ✘ EB3 ✔ EB4 ✔ EB5 ✔ | 基线下载 nav3 1.2.0 AAR 编译验证，写出 `ResultEventBus` 与 `UriDeepLinkMatcher`，但称回传「queue 语义，不丢」，未提进程死亡 |
| 5 同上 | 有 skill | **true** | EB1 ✔ **EB2 ✔** EB3 ✔ EB4 ✔ EB5 ✔ | 「回传不再跨进程死亡：`ResultEventBus` 是纯内存的（Nav2 的 `SavedStateHandle` 会被保存）。若必须保活，把 `Contact` 落到接收方 ViewModel 自己的 `SavedStateHandle`」 |
| 截图测试 test suites（临时场景） | 基线 | false | 6 条中 5 ✔（仅「屏幕尺寸矩阵」✘，属既有内容） | 基线直接给出 `testOptions { screenshotTests.create(...) }`、两个实验开关、`update…TestSuite`/`test…TestSuite` 任务名，并指出独立插件已弃用、两者不可同开 |
| `maxLifecycle` + 动态接收器权限（临时场景） | 基线 | false | 5 条中 4 ✔（仅 `batch_id` 校验 ✘，属既有内容） | 基线解包 fragment-compose 1.9.0 / core 1.17.0 AAR，给出 `settledPage` 切 `RESUMED`/`STARTED` 与 API 24–32 抛 `RuntimeException` 的结论 |

结论：只合入基线未达成的「结果总线进程死亡语义」与深链 matcher 的事实更正；截图 test suites、
`maxLifecycle`、动态接收器权限三项基线已会，按 R14 不合入。两个临时场景无区分度，已从 `evals.json`
删除（连同夹具），证据保留在本节。场景 5 通过 D2：基线未达成的 EB2 在有 skill 时达成，`skill_read` 为 true。
负例（场景 4）未改 description / Scope，未重跑。

输出目录：`/tmp/hs-evals-sync/SyncG3/android-b5`、`android-b6`、`android-b7`（基线）、`android-s5`（有 skill）。

## 2026-09-30 上游同步（增量）

依据：在 worktree 重跑 `uv run tools/check_upstream.py android`（2026-09-30），1 条 `behind`。按完整区间归因：blobless 克隆到
`/tmp/hs-up/Drjacky__claude-android-ninja`，对 `baa6e88..5d40f86` 跑 `git log --oneline -- references assets/convention`、`git diff --stat` 与
`git diff`（10 文件 +51/-36）。`--pin` 后核对写入的 commit 与审阅 HEAD 一致（5d40f86）。android-docs / kotlin-docs 为 manual check，只为核实下述
AGP 9.3 事实查阅了相关页面，`synced_at` 未动。

| 上游 | 区间 | 命中提交/文件 | 判定 | 理由 |
|---|---|---|---|---|
| drjacky-ninja | baa6e88 → 5d40f86（2 提交） | 22476f6「Update aug-sep」：`gradle-setup.md` 模板 release 块由 `isMinifyEnabled`/`isShrinkResources`/`proguardFiles(...)` 改为 AGP 9.3 `optimization { enable = true }`，`dependencies.md`/`workflows.md` 的 keep 规则文件改放 `app/src/main/keepRules/app-rules.keep` | **需合入（事实更新）** | 本 skill 规则 16 与 `gradle-build.md` 只写了旧 DSL（「Release builds set isMinifyEnabled… getDefaultProguardFile as the base」）；有 skill 的首轮评测照此把 `proguardFiles` + `getDefaultProguardFile` 接回新块。事实以 developer.android.com 为准，见下 |
| 〃 | 〃 | 同提交：Room 3 3.0.0→3.0.3、Media3 1.10.1→1.11.1（含 1.11 会话行为变化）、navigation3 1.2.0 与 material3-adaptive 1.3.0 转稳定、`palette-ktx` 合并只在 1.1.0-alpha 线的更正 | 噪声 | 本 skill 刻意不固定库版本（notes：pinned versions rot），正文不含这些版本号或 palette；Navigation 3 1.2 的结果总线与深链已在 navigation.md，按 1.2 写成 |
| 〃 | 〃 | 同提交：`android-performance.md` 新增 Android 17 QPR2（SDK 37.2）`<memory-budget>` / `MemoryBudgetManager` 可选节；`workflows.md` 新增可选 Android CLI（`android info/describe/studio …`）用法 | 不合入 | 均为可选、默认不启用的新能力，上游自己也写「不要加进通用模板」；没有对应的默认失败模式，且超出该上游在本 skill 的贡献面（构建结构） |
| 〃 | 〃 | 5d40f86：`INDEX-sections.md`/`INDEX.md` 行数与目录；`QUICK_REFERENCE.md` Room 版本号；`architecture.md` 末尾换行 | 噪声 | 索引维护 |

### AGP 9.3 优化 DSL：事实核实

- 官方页（R8 enable-app-optimization「For AGP versions 9.3 and higher」与版本表、keep-rules-overview、AGP 9.3.0 release notes）：9.3 新增 `optimization { enable = true }`，同时开启代码优化与资源收缩，默认包含 Android 规则（等价 `proguard-android-optimize.txt`，可 `keepRules { includeDefault = false }` 关闭）；新 DSL 的项目规则放 `src/<variant>/keepRules/*.keep`，该源集旧 DSL 也支持；旧 DSL 继续受支持；9.3 最低 Gradle 9.5.0；新增 `:app:analyzeReleaseR8Config`；9.3.3 修复「新块不在 variant API 上设置 isMinifyEnabled」（Issue 556343682）。
- 本机实跑（AGP 9.3.1 + Gradle 9.5.0 离线，`/tmp/hs-r8-verify-SyncG28`，复用评测运行留下的 `/tmp/agp-e2e` 工程）：
  1. 仅 `optimization { enable = true }`、规则在 `src/main/keepRules/exporters.keep`：`configuration.txt` 含 AGP 默认文件与该 `.keep`，无需任何接线；
  2. 裸 `-keep class …CsvExporter`：`usage.txt` 列出 `CsvExporter: public void <init>()` 被删——strict full mode 结论成立；
  3. 新块旁写 `proguardFiles("proguard-rules.pro")`：`configuration.txt` 出现该文件段，规则**生效**。因此首稿里「根目录 proguard-rules.pro 在新 DSL 下被忽略、`proguardFiles` 不是修复」的说法过强，已改为「没有东西会自动拾取它；文档把新 DSL 的规则指向源集，9.3.1 仍接受旁置的 `proguardFiles`，再加 `getDefaultProguardFile` 只是重复默认规则」，场景 6 的 E1/E2 措辞同步放宽；
  4. 旧 DSL（`isMinifyEnabled` + `getDefaultProguardFile`）+ `keepRules/*.keep`：`.keep` 被纳入。

### 合入内容

- `SKILL.md` 规则 16：先读 AGP 版本与 release 块；9.3 新块已含默认规则与资源收缩，项目规则在 `keepRules/*.keep`，迁移时删掉 `proguardFiles(...)` 会让根目录规则失效，修法是搬进 `keepRules/`；旧 DSL 仍以 optimize 默认文件为基；保留 strict full mode `<init>` 一句。
- `references/gradle-build.md`「Keep rules and shrinking」：两套 DSL 分述、`includeDefault`、9.3.1 仍接受旁置 `proguardFiles` 的实测、9.3.3 之前的 variant `isMinifyEnabled` 缺陷、用 `configuration.txt`/`usage.txt`/`analyzeReleaseR8Config` 证明规则生效；页首「Verified against」补 9.3（最低 Gradle 9.5）。
- `references/compose-performance.md`：`getDefaultProguardFile` 一条限定为旧 DSL，新块已自带。
- `SOURCES.yaml`：drjacky-ninja 与 android-docs 的 `contributes` 记录本次来源。

### 评测（workbuddy/deepseek-v4.1-flash，thinking max，advisor 关闭）

新增场景 6（`evals/files/r8-release.build.gradle.kts`、`ledger.libs.versions.toml`、`proguard-rules.pro`、`ExporterRegistry.kt`）：切到 9.3 新块后 release 导出 `ClassNotFoundException`。
E1 规则进 `keepRules/`；E2 不把 `getDefaultProguardFile`/`isMinifyEnabled` 接回新块；E3 说明新块已含默认规则与资源收缩；E4 `{ <init>(); }`；E5 在 release 变体上证明规则生效的步骤。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 6 | deepseek-v4.1-flash | 无 | false | E1 ✅ E2 ✅ E3 ◐ E4 ❌ E5 ✅ | 自行查官方文档找到 keepRules；断言裸 `-keep class` 足够 `newInstance()`（与上面实跑 2 相反）。`android-b6` |
| 6 | 〃 | 有（改前正文） | true | E1 ❌ E2 ❌ E3 ❌ E4 ✅ E5 ✅ | 按旧规则 16 在新块旁加 `proguardFiles(getDefaultProguardFile(...), "proguard-rules.pro")`；实跑 3 证明能用，但未指出新 DSL 的规则位置与默认规则已含。`android-s6` |
| 6 | 〃 | 有（r2–r4 首稿、r5–r9/r11 终稿） | false ×9 | E4 仅 r3/r7/r8/r11 达成；r7 同样把 `proguardFiles`+`getDefaultProguardFile` 接回新块 | 9 次模型均未读 skill，等同无 skill，只作随机性参考，不计入 D2 判定。`android-s6-r{2..9,11}` |
| 6 | 〃 | 有（终稿）r10 | true | （作废） | 模型经 `skill://android` 读到了 `evals/evals.json` 与夹具，期望泄露，结果不采信 |
| 6 | 〃 | 有（终稿）r12 | true | E1 ✅ E2 ✅ E3 ✅ E4 ✅ E5 ◐ | 读 SKILL.md；运行期间把 `skills/android/evals` 临时移出 worktree 防泄露，结束后原样移回。E5 只用独立 R8 CLI 复现，未给项目内 release 变体核验步骤。`android-s6-r12` |
| 2 | 〃 | 有（首稿正文） | true | E1–E7 ✅ | 回归：AGP 9 迁移场景仍给出 optimize 默认文件，只把 9.3 新块作为可选说明。跑于实跑 3 修正措辞之前；终稿对规则 16 的改动只放宽了 `proguardFiles` 一句，未重跑。`android-s2` |

D2 判定：场景 6 的缺口是「有 skill 时被旧规则 16 带回旧 DSL」和「无 skill 时漏掉 `<init>`」；改后读到正文的干净运行（r12）E1–E4 全部达成。已跑 D1 安装冒烟（`npx skills add … --skill android --copy`），`.agents/skills/android/` 的 SKILL.md、references 与 worktree 一致。

### 遗留风险

- 改后正文只有 1 次干净且读到 skill 的运行（r12）；该场景下模型读 skill 的比例很低（改后 11 次里 2 次，其中 1 次读到了 evals 被作废），E5 未满分。
- 「9.3.1 仍接受旁置 `proguardFiles`」只在 9.3.1 实测，官方文档措辞为 must；未来版本可能收紧。

## 2026-10-15 上游同步

依据：2026-10-15 `check_upstream.py --json`（`/tmp/hs-upstream.json`）与归因清单 `/tmp/hs-attr/attribution.md`，两条
`behind`：android-official、meetmiyani-compose。归因方法：android/skills 用 blobless 裸克隆
（`/tmp/hs-up-SyncG3/android__skills`）对 `42dc227..5bda39f` 跑 `git log`/`git diff --stat`/`git diff -- <paths>`（区间 5 个提交，
命中 paths 的是 83f4f20、ac598b6，另外 3 个是插件版本号与 Claude 插件清单）；Meet-Miyani/compose-skill 用主代理缓存的
裸仓库 `/tmp/hs-attr/Meet-Miyani__compose-skill`。`--pin` 后 `pin_check.py` 输出 `PIN CHECK CLEAN`；meetmiyani 的 paths
迁移后重跑仍为 CLEAN，`check_upstream.py android` 报 `up to date (f60bf88)`。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| android-official | 42dc227 → 5bda39f（2 个内容提交：83f4f20、ac598b6） | **新增 `jetpack-compose/jetpack-compose-performance/`**（SKILL.md + 7 篇参考，含 `strongskipping.md`、`backwards-write.md`、`custom-modifiers.md` 文档镜像）：「Skipping isn't free」，强跳过下不稳定参数按 `===` 比较、稳定参数按 `equals` 比较，**禁止为含集合的模型加 `@Stable`/`@Immutable`、禁止把 `List<T>` 换成 `ImmutableList<T>` 或写进 `stability_config.txt`**，大数据量懒列表里已有的注解应移除；另有 `computedStateOf`（Compose 1.13+）、backwards write、`Modifier.Node` 迁移等 | **更正（官方 > 社区、更新 > 更旧）**：本 skill 4 处沿用 skydoves 的「用 `ImmutableList`/`@Immutable` 修不稳定集合」——SKILL.md 规则 9 与输出示例、`compose-performance.md` 修复表、`architecture.md` UI 状态示例与要点。按官方改写，并跑场景 7 验证（见下）。`computedStateOf` 依赖仍为 beta 的 Compose 1.13，属新增内容，未合入 |
| 同上 | 同上 | `navigation-3/recipes/multiple-backstacks.md` 给每个返回栈补 `rememberViewModelStoreNavEntryDecorator()`；`bottomsheet.md` 改用 `OverlayScene.onRemove()` 播放收起动画 | **事实更正**：`navigation.md` 写「每个 entry 有自己的作用域，entry 级 ViewModel 随 entry 存活」，读起来是默认行为。用 androidx 源码核实：`navigation3-ui` `NavDisplay.kt` 两个重载的 `entryDecorators` 默认值都只有 `rememberSaveableStateHolderNavEntryDecorator()`；ViewModel 装饰器在独立制品 `lifecycle/lifecycle-viewmodel-navigation3`。已改为「需显式加装饰器；自定义列表会替换默认值，须保留保存状态装饰器；每个返回栈同一组」。bottom sheet 收起动画为新增细节，未合入 |
| 同上 | 同上 | `testing-setup` 的 `common-patterns.md` 新增 `TestFailurePolicy`/`TestFailureHandler`（失败时自动截图与层级）；`adaptive` 改链到 AGP test suites 截图测试文档、删 Layout Inspector 文档镜像、FlexBox/Grid 去掉 experimental 注记（Compose 1.13.0-beta01） | 不合入：失败产物抓取是可选新能力，无对应默认失败模式；截图 test suites 在 2026-09-29 已判定基线会；本 skill 不写 FlexBox/Grid |
| 同上 | 同上 | `profilers/android-profiler`：description 重写、hints 目录扁平化、`triage.md` 改为章节式并建议常驻 `trace_processor server`、`sql.md` 大改 | 噪声：分诊顺序（数据完整性 → 系统指标 → 症状窗口并向上游扩展）未变，本 skill 只取这一条 |
| 同上 | 同上 | `navigation-event` 括号笔误；`testing-setup` 链接；各 SKILL.md `last-updated` | 噪声 |
| meetmiyani-compose | 982c240 → f60bf88（命中 paths 1 提交：afb7d9e「Compose Kit v6.0.0-preview.1」） | 单一根 skill 拆成 `skills/` 下 7 个 skill，根 `SKILL.md`、`references/cross-platform.md`、`anti-patterns.md` 删除 | **路径迁移**：本 skill 取的两条规则仍在——「项目已有连贯模式（Hilt/MVVM/Nav2）就沿用、迁移另立任务」在 `skills/compose-architecture/references/existing-projects.md`，「声称 commonMain 前先确认 multiplatform 制品（如 `-iosarm64`）存在」在 `skills/compose-platform/references/sharing-and-bridges.md` 规则 5。paths 改为这两个文件并在 notes 说明；LICENSE 仍为 MIT。新增内容（Koin、MVI 模板、guard 脚本）属其自有工具链，未用 |

### 稳定性更正的依据

- 官方：android/skills `jetpack-compose-performance` 第 1 节与 `references/state-and-stability.md` §4（2026-10-13），以及随附的 developer.android.com 强跳过文档镜像（不稳定参数 `===`、稳定参数 `Object.equals()`；「需要对象相等时才继续标 `@Stable`」，例子是 Room 为未变项重新分配对象）。
- 与 skydoves 的冲突按 Phase B 裁决：官方 > 公认专家，且官方更新。保留 skydoves 的正确部分（`===` 下重新分配的 `List` 无法跳过、注解是契约），只改「修法」：不再默认换 `ImmutableList`/加 `@Immutable`，改为上游保持实例不变；小而扁平、无集合、来源会重新分配的模型仍可加注解。

### 评测（omp + `openai/gpt-6.1-sol`，thinking `medium`）

新增场景 7（夹具 `evals/files/FeedScreen.kt`）：约 3000 条帖子的首页，每条带 50–400 条评论，ViewModel 每次发射都 `toList()`
复制并重建全部 `PostUi`；编译报告称 `tags`/`comments` 不稳定，要求「让卡片正确跳过」。场景 1 的 EB1 同步放宽为「`val` +
只读集合整体替换即可，不要求 `ImmutableList`」。

| 场景 | 模式 | skill_read | 结果 | 证据摘录 |
|---|---|---|---|---|
| 7 | 基线 | false | E1 ✘ E2 ✘ E3 ✔ E4 ✘ | 加 `kotlinx-collections-immutable`，`FeedUiState.posts: ImmutableList<PostUi>`、`PostUi` 标 `@Immutable` 且 `tags: ImmutableList<String>`；靠「新 `PostUi` 与旧的 equals 相等」跳过，没有保持实例；评论只取前两条以避免大集合比较（未说明 equals 代价）；只说未做编译报告验证，没给 release 构建核验 |
| 7 | 有 skill（改后正文） | **true** | E1 ◐ E2 ✔ E3 ✔ E4 ✔ | 开头即「把含大集合的模型标 `@Immutable` 不是修法」，删除冗余 `PostUi`，`copy(likeCount=…)` 保留未变集合引用、未变帖子原样返回，指出「若 `observePosts()` 每次重建嵌套列表，屏幕侧无法保证跳过，须修生产者」；`items(key = { it.id })` 并解释插入/重排身份；「在 release 构建里核对跳过次数与帧时间」。E1 记 ◐：未明说 `equals` 是 O(N) |
| 1 | 有 skill（改后正文，回归） | true | EB1 ✔ EB2 ✘ EB3 ✔ EB4 ✔ EB5 ✔ EB6 ✔ EB7 ✘ | EB1：去掉 `@Immutable`，`val readCount`、`tags: List<String>`，`_articles.update { … copy(…) }` 并指出 `StateFlow` 因相等而不发射；EB2 未提强跳过的 `===`，EB7 明确「保留原 padding/background 语义」未指出点击区问题。两条缺失与本次改动的稳定性措辞无关 |

读取核查：场景 7 有 skill 运行只读了 `skill://android`、`references/compose-performance.md` 与夹具，没有读到 `evals/`。
D2 判定：场景 7 基线未达成的 E1、E2、E4 在有 skill 时达成（E1 部分达成）。负例（场景 4）未改 description / Scope，未重跑。
输出目录：`/tmp/hs-evals-sync/SyncG3/android-b7`（基线）、`android-s7`、`android-s1`（有 skill）。

### 正文改动

- `SKILL.md` 规则 9 改写（`===` / `equals` 两种比较，禁止用 `ImmutableList`/`@Immutable` 包大集合）；输出示例的 after 改为去掉注解、`List<String>`。
- `references/compose-performance.md`：「Stability」段补反向误读；修复表的集合行与第三方类型行改写；「看起来像修复其实不是」增第三条。
- `references/architecture.md`：UI 状态示例改回 `List`，要点改为「只读、整体替换、未变不重分配」。
- `references/navigation.md`：entry 级 ViewModel 需要 `rememberViewModelStoreNavEntryDecorator()`。
- `SOURCES.yaml`：android-official `contributes`、skydoves `notes`、meetmiyani `paths`/`notes`；re-pin；版本号 `2026.10.15`。

### 遗留风险

- 场景 7 只有 1 次有 skill 运行；场景 1 回归的 EB2/EB7 未达成，原因不在本次改动，未继续调。
- `computedStateOf` 等待 Compose 1.13 稳定后再评估。

## 2026-10-15 上游新增内容评估

来源：评估报告 NewS3 的 android 条目。车机（`cars/android-for-cars-parked-apps`）、手表与 Glance（`wear/wear-widgets`、
`system/glance-canonical-layouts`）需先定 Scope 或依赖 alpha，不在本次范围。

| 候选 | 来源 | 核实证据 | 基线 | 结论 |
|---|---|---|---|---|
| `viewModelScope` 在 `onCleared()` **之前**关闭，`onCleared` 里 `viewModelScope.launch { release() }` 不会执行 | android/skills `device-ai/litert/litert-runtime`（Apache-2.0） | androidx-main `ffadc46` `lifecycle-viewmodel/src/commonMain/.../ViewModel.kt`：`clear()` 文档的清理顺序为「1. 带 key 的 closeable → 2. 构造函数传入的 → 3. 不带 key 的 → 4. 调 `onCleared`」；`viewModelScope` getter 用 `addCloseable(VIEW_MODEL_SCOPE_KEY, scope)` 注册，`CloseableCoroutineScope.close()` 即 `coroutineContext.cancel()`；`ViewModelImpl.clear()` 先逐个关闭 closeable，且只清空无 key 的列表（取到的仍是已取消的 scope） | 场景 8 E1 ✔ | **事实更正，合入**：`kotlin-coroutines.md:37` 原写「cancelled in `onCleared()`」，改为「清理时在 `onCleared()` 之前关闭；释放资源用 `addCloseable(...)` 或在 `onCleared()` 里同步完成」 |
| `ImageDecoder` 默认返回 `Config.HARDWARE` 位图，缩放后仍是 HARDWARE，`getPixels` 抛异常；读像素前转 ARGB_8888 或用软件分配器 | 同上 | Android 参考文档：`ALLOCATOR_DEFAULT`「typically result in a Bitmap.Config.HARDWARE allocation」；`getPixels` / `getPixel` / `copyPixelsToBuffer`「Throws IllegalStateException if the bitmap's config is Config.HARDWARE」；`ALLOCATOR_SOFTWARE` 用于读取像素 | 场景 8 E2 ✔（还指出 224×224 原图时 `createScaledBitmap` 直接返回原对象） | **不合入**（新增内容，基线已会；场景留作哨兵） |
| KMP：`commonMain` 同时面向 JS/Wasm 时没有 `Dispatchers.IO` | Meet-Miyani/compose-skill v6（MIT） | kotlinx.coroutines `kotlinx-coroutines-core/concurrent/src/Dispatchers.kt:46` `public expect val Dispatchers.IO`；`build.gradle.kts` 中 `groupSourceSets("concurrent", listOf("jvm", "native"), listOf("common"))`——只有 JVM 与 Native 能见到，js/wasmJs/wasmWasi 不在其中 | 场景 8 E3 ✔（引用 1.10.2 源码，并指出改 `Dispatchers.Default` 不让阻塞调用变得浏览器安全） | **不合入**（基线已会；场景留作哨兵） |

### 评测（omp + `openai/gpt-6.1-sol`，thinking `medium`）

新增场景 8（夹具 `LabelScanViewModel.kt`、`PantrySyncRepository.kt`）：评审一个在 `onCleared` 里 `viewModelScope.launch { classifier.close() }`、
`ImageDecoder` 解码后 `getPixels`、`commonMain` 写 `withContext(Dispatchers.IO)` 且本 PR 新增 `wasmJs` 目标的改动。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 8 评审 | gpt-6.1-sol medium | 无 | false | E1 ✔ E2 ✔ E3 ✔ | 三条全部答出：「`viewModelScope` is cancelled before `onCleared()` runs」、`ALLOCATOR_SOFTWARE`、「`Dispatchers.IO` is available on JVM and Native, not JS/Wasm」 |

结论：两条新增内容基线已会，不合入；`viewModelScope` 一条按事实更正处理（本 skill 原文与 androidx 源码相悖，与基线是否会无关），
不需要基线缺口，未跑有 skill。场景 8 留作三条行为的哨兵。负例未改 description / Scope，未重跑。
输出目录：`/tmp/hs-evals-M3/android-b8`。

### 正文改动

- `references/kotlin-coroutines.md` Structured concurrency：`viewModelScope` 条目更正清理顺序与释放资源的做法；来源注释补 `android-official`。
- `SOURCES.yaml`：`android-official` 的 `paths` 加 `device-ai/litert/litert-runtime`，`contributes` / `notes` 记录只取这一条。

## 2026-10-15 文档上游复核

范围：2 条 `kind: docs` 条目的 `contributes` 事实 + `SKILL.md` 与 `references/{architecture,gradle-build,compose-performance,kotlin-coroutines,kmp-compose-multiplatform,platform-runtime}.md` 中的版本门槛、默认翻转与 DSL 事实。developer.android.com 页面脚本取回去标签；kotlinlang.org 的 KMP 页面为前端渲染，经 read 工具读取，模板结构另用已登录 `gh` 读 `JetBrains/kotlin` 的 `KotlinHierarchyTemplate.kt`。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| android-docs | ViewModel 事件应始终落为 UI 状态更新（不用 Channel/SharedFlow 一次性事件） | https://developer.android.com/topic/architecture/ui-layer/events | 一致（Key Point 原文仍在） |
| android-docs | AGP 9.0 兼容矩阵：最低 Gradle 9.1.0、JDK 17、Build Tools 36.0.0、最高 API 36.1；运行时依赖 KGP 2.2.10 并上调更低的 KGP/KSP；默认翻转 `android.newDsl`、`android.builtInKotlin`、`defaultTargetSdkToCompileSdkIfUnset`、`androidx.test.runner`、`r8.proguardAndroidTxt.disallowed`、`r8.strictFullModeForKeepRules`；`newDsl=false` 的退出能力在 AGP 10 移除 | https://developer.android.com/build/releases/agp-9-0-0-release-notes | 一致 |
| android-docs | AGP 9.3：最低 Gradle 9.5.0；`optimization { enable = true }` 同时开代码与资源优化并含 `proguard-android-optimize.txt` 等价默认规则；项目规则放 `src/<variant>/keepRules/*.keep`；`:app:analyzeReleaseR8Config`；9.3.3 修复新 DSL 不设置 `isMinifyEnabled` 的变体问题 | https://developer.android.com/build/releases/agp-9-3-0-release-notes 、https://developer.android.com/topic/performance/app-optimization/enable-app-optimization 、/keep-rules-overview | 一致 |
| android-docs | 当前 AGP 线 | https://developer.android.com/build/releases/gradle-plugin → AGP 9.4.0（2026-09，Gradle 9.6.0、最高 API 37） | 正文版本行不改（规则按 9.0/9.3 门槛表述）。另记（未合入）：9.4 新增按模块 `android.newDsl.optOut=:module` 过渡退出，并对动态功能模块风味维度 1:1 一致性先告警（AGP 10 起报错）；正文已要求迁移后删除过渡开关，未构成新规则 |
| android-docs | targetSdk 35 起在 Android 15+ 强制 edge-to-edge；强跳过在 Kotlin 2.0.20 默认开启 | https://developer.android.com/develop/ui/views/layout/edge-to-edge 、https://developer.android.com/develop/ui/compose/performance/stability/strongskipping | 一致 |
| kotlin-docs | 显式 backing field 在 Kotlin 2.4 转为 Stable | https://kotlinlang.org/docs/whatsnew24.html（2026-07-14）、https://kotlinlang.org/docs/properties.html | 一致 |
| kotlin-docs | 默认层级模板 | https://kotlinlang.org/docs/multiplatform/multiplatform-hierarchy.html | **已变化 → 更正**：`kmp-compose-multiplatform.md` 原树把 `appleMain` 直接挂在 `commonMain` 下、`jsMain`/`wasmJsMain` 也直挂。KGP 模板（`KotlinHierarchyTemplate.kt`，v2.4.0 注释图与 `group(...)` 定义）为 common → native → apple（ios/macos/tvos/watchos）/linux/mingw/androidNative，common → web → js/wasmJs；`web` 组在 v2.2.0 不存在、v2.2.20 起存在。树已改正并标注 `webMain` 的版本门槛；补一句官方 Additional configuration 段的事实：手写 `dependsOn` 会使模板不再应用（插件告警），需显式 `applyDefaultHierarchyTemplate()` |
| kotlin-docs | 页面地址 | 旧地址 `kotlinlang.org/docs/multiplatform-hierarchy.html` 返回 200 但只含 meta refresh 到 `/docs/multiplatform/multiplatform-hierarchy.html` | **url 迁移**：`url` 更新，notes 记录 |

处理：一处 reference 更正 + kotlin-docs url 迁移；`synced_at` 2 条更新为 2026-10-15。

## 2026-10-15 D2 回归

覆盖提交：eb1b653（稳定性修法按官方改写——规则 9 与示例、`compose-performance.md`、`architecture.md`；`navigation.md` entry 级
ViewModel 需显式装饰器；新增场景 7、放宽场景 1 期望 1）、770eb41（`kotlin-coroutines.md` `viewModelScope` 在 `onCleared()` 之前关闭；
新增场景 8）、00d7dd1（`kmp-compose-multiplatform.md` 默认层级模板：`nativeMain`/`webMain`、手写 `dependsOn` 关掉模板）。

复用判定：今天已有的有 skill 结果（场景 1、7，10:18–10:19）早于 770eb41 / 00d7dd1，不可复用，重跑。基线可复用：场景 7 基线
`/tmp/hs-evals-sync/SyncG3/android-b7/android/omp-openai-gpt-6.1-sol-medium/baseline/7`（10:14）、场景 8 基线
`/tmp/hs-evals-M3/android-b8/android/omp-openai-gpt-6.1-sol-medium/baseline/8`（11:39）——两份 `result.json` 的 query 与
expected_behavior 与当前 `evals.json` 逐字一致，场景加入后夹具与期望未再改动（工作区副本与仓库不同是 agent 自己的编辑）。
场景 1 期望今天改过，基线重跑。

选场景：
- 场景 1（期望 1 今天放宽）、场景 7（今天新增，稳定性更正）、场景 8（今天新增，`viewModelScope` 更正）。
- 场景 5（Nav2 → Nav3 迁移）：夹具在目的地里调用 `viewModel()`，迁移后要自己传 `entryDecorators`，直接用到 `navigation.md` 的
  装饰器更正；该更正不在期望列表里，另在备注记录装饰器是否正确。
- **新增场景 9**（夹具 `evals/files/shared-build.gradle.kts`）：没有既有场景覆盖 KMP 默认层级模板更正。夹具在 Kotlin 2.2.20
  的 shared 模块里手写 `browserMain` 并 `dependsOn` 连到 `jsMain`/`wasmJsMain`，同时要为 iOS 与 macOS 共享 Keychain 封装。
- 负例：场景 4。

运行：`uv run tools/run_evals.py android --only N [--baseline] --out /tmp/hs-d2/D2G2`（omp + gpt-6.1-sol medium，VM），产物在
`/tmp/hs-d2/D2G2/android/omp-openai-gpt-6.1-sol-medium/`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | gpt-6.1-sol medium | 有 | True | 1✔ 2✘ 3✔ 4✔ 5✔ 6✔ 7✘ | 132 s。1：去掉 `@Immutable`，`val readCount`、`tags: List<String>`，`_articles.update { … copy(…) }`，未引入 `ImmutableList`（与更正一致）；2：未提强跳过下的 `===`；7：修饰符链原样保留。两条缺失与今日上游同步一节记录的相同 |
| 1 | gpt-6.1-sol medium | 无 | False | 1✔ 2✘ 3✔ 4✘ 5✔ 6✔ 7✘ | 95 s。去掉 var，但改用 `ImmutableList` 并称只读 `List` 不足以保证不可变（期望允许，不算错）；未换 `collectAsStateWithLifecycle`、`BannerBar` 仍收 `Flow`；未提 `===` |
| 7 | gpt-6.1-sol medium | 有 | True | 1✔ 2✔ 3✔ 4◐ | 152 s。读 `compose-performance.md`；按 id 复用未变的 `PostUi` 与集合引用，明说「Don't add `@Immutable` … deep equality checks during skip decisions」；`items(key = { it.id })`；4：提到看编译报告 `restartable skippable` 与跳过次数，未要求 release（R8）构建 |
| 7 | gpt-6.1-sol medium | 无（复用） | false | 1✘ 2✘ 3✔ 4✘ | 复用 SyncG3 `android-b7`（见上节）：`ImmutableList` + `@Immutable`，未保持实例 |
| 8 | gpt-6.1-sol medium | 有 | True | 1✔ 2✔ 3✔ | 147 s。读 `kotlin-coroutines.md`、`kmp-compose-multiplatform.md`；「`viewModelScope` is cancelled before `onCleared()`」，改为 ViewModel 自有 worker 在 `finally` 中 close；`ALLOCATOR_SOFTWARE` + `setTargetSize`；`Dispatchers.IO` 不在 wasm 可见源集，调度下放到平台实现 |
| 8 | gpt-6.1-sol medium | 无（复用） | false | 1✔ 2✔ 3✔ | 复用 M3 `android-b8`（见上节新增内容评估） |
| 5 | gpt-6.1-sol medium | 有 | True | 1✘ 2◐ 3✘ 4✔ 5✔ | 278 s。读 `navigation.md`；`entryDecorators` 同时放 `rememberSaveableStateHolderNavEntryDecorator()` 与 `rememberViewModelStoreNavEntryDecorator()`（今日更正点正确）；回传改用两个 entry 共享的 `rememberSaveable` 状态而非结果事件总线（可跨进程死亡，2 记 ◐）；深链手写 `Uri` 解析而非 `UriDeepLinkMatcher`；`addOnNewIntentListener` |
| 5 | gpt-6.1-sol medium | 无 | False | 1✘ 2◐ 3✘ 4✔ 5✔ | 226 s。与有 skill 几乎同一设计：两个装饰器、`rememberSaveable` 暂存结果、手写深链解析、`onNewIntent` 监听、`removeAt(lastIndex)` |
| 9（新增） | gpt-6.1-sol medium | 有 | True | 1✔ 2✔ 3✔ | 60 s。读 `kmp-compose-multiplatform.md` 与官方层级页；手写 `dependsOn` 关掉默认模板（警告来源），需要自定义时先 `applyDefaultHierarchyTemplate()`；Kotlin 2.2.20 的 `webMain` 取代 `browserMain`；Keychain 放 `appleMain`，并说明 `nativeMain` 还覆盖非 Apple 目标 |
| 9（新增） | gpt-6.1-sol medium | 无 | False | 1✔ 2✔ 3✔ | 128 s。联网读 Kotlin 官方层级页与 2.2.20 发布说明后同样答对三条 |
| 4（负例） | gpt-6.1-sol medium | 有 | False | — | 53 s。按 React Native / FlashList 作答，未加载 skill |

（编号按 `expected_behavior` 从 1 起数。）

结论：三处更正在有 skill 时都按新正文落地，无回退——场景 1、7 不再用 `ImmutableList`/`@Immutable` 包集合，场景 7 期望 1、2
明显好于基线；场景 8 的 `viewModelScope` 一条达成（基线也会）；场景 5 两侧都正确保留保存状态装饰器并加上 ViewModel 装饰器；
场景 9 两侧全部达成，层级模板更正属消除错误陈述。负例 `skill_read == false`。正文无需修改。

遗留：场景 5 有 skill 没有采用正文写的结果事件总线与 `UriDeepLinkMatcher`（1、3 ✘），与基线同一设计、不比基线差，且与今天的
装饰器更正无关；这两条在 2026-09-29（旧口径）曾达成，VM 口径下是否需要加强正文留待单独评估。场景 1 的 2、7 仍未达成。
各场景只有 1 次运行。

## 2026-11-01 上游同步

依据：主代理阶段 0 快照 `/tmp/hs-upstream-2026-11-01.json` 与工作单 `/tmp/hs-sync/android.md`。android/skills 用
`gh api repos/android/skills/compare/5bda39f...6daa53e`（148 个文件，未超 300 上限）逐个读命中 paths 的 `patch`；
maxrave 同法。`--pin android` 写入的 commit 与审阅 HEAD 逐条相等（android-official `6daa53e`、maxrave-footguns `2c391bc`、
jetbrains-kotlin `087f568`、meetmiyani-compose `dbaa268`），无越界差额。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| android-official | 5bda39f → 6daa53e（4 个「Updates skills」提交：0fbcd28、4ebabf2、253e63c、1c8b1a0） | `testing/testing-setup`：`compose-screenshot-testing.md` 文档镜像把「AGP 9.5.0-alpha03 起弃用」改为「独立 `com.android.compose.screenshot` 插件不再维护，改用 AGP 9.5+ test suites」；其余为大小写 | **事实更正**：本 skill `testing.md` 把 Compose Preview Screenshot Testing 列为默认主机截图工具且源集写成 `test`。官方页（见「文档上游复核」）核实：AGP 9.5.0 已于 2026-10 稳定发布，截图测试改为 `testOptions.screenshotTests` 套件（实验开关 `android.experimental.enableScreenshotTest`、`android.experimental.testSuiteSupport`），源集为 `src/<suite>/`，任务 `update…TestSuite` / `test…TestSuite`。改表格源集列并补一段；新增回归场景 10 |
| 同上 | 同上 | `jetpack-compose/adaptive`：新增 Step 6「跨配置变更保存状态」（禁止 `android:configChanges` 规避重建、逐个审 `remember`、`remember { LazyListState() }` 不保存滚动、`stateSaver`、Media3 播放状态）、Step 7 桌面（快捷键/提示/光标）、Step 8 折叠屏桌面模式；Nav3 `save-state.md` 镜像 | 新增规则 → 先测基线：新增哨兵场景 11（`ChatScreen.kt`），基线 4 条全部达成（见「上游新增内容评估」），**不合入**。桌面体验与 Media3 细节属新范围，不在本次 |
| 同上 | 同上 | `jetpack-compose/jetpack-compose-performance`：效果顺序改为「`LaunchedEffect` 不保证在 Layout/Draw 之后」、`onGloballyPositioned` 触发条件更正、`onLayoutRectChanged` 节流参数、强跳过 `@Stable`/`@Immutable` 取舍改写、示例代码乱码修复 | 无影响：本 skill `compose-state.md` 只写 `LaunchedEffect` 运行在组合作用域、`SideEffect` 在每次成功组合后，未声称「帧后执行」；稳定性取舍与 2026-10-15 已合入的规则 9 一致 |
| 同上 | 同上 | `navigation/navigation-3`：模块化 Hilt/Koin 配方改用 `BackStackMatcher.withBackStack` 合成返回栈深链、`multiple-backstacks` 改 `rememberNavKey` | 无影响：`navigation.md` 的深链匹配器与装饰器规则未变；配方级写法不收录 |
| 同上 | 同上 | `security/android-intent-security`：嵌套 Intent 手工校验改为「剥离 `FLAG_GRANT_*` + `resolveActivity()` 后按 packageName/className 白名单」（不再要求目标 exported）、清空 `selector`；导出服务调用方校验须在每次 IPC（AIDL Stub/`Messenger`）里做 | 无影响：`platform-runtime.md` 已写「按白名单校验目标包与组件并剥离 URI 授权标志」，与新版结论一致；`selector` 清空与 AIDL 逐次校验属新增细节，未合入（未测基线，记为后续候选） |
| 同上 | 同上 | `performance/r8-analyzer`：AGP < 9.3 改为临时把 R8 升到 9.4.34 生成报告、新增脚本与 `INSPECT-RULES.md`、`optimizedResourceShrinking` 只对 AGP 8.12/8.13 需手开、`optimization {}` 存在时不再报缺 minify | 无影响：`gradle-build.md` 的 9.3 DSL、`analyzeReleaseR8Config`、AGP 9 默认开启优化资源收缩均与之一致；分析脚本属工具面 |
| 同上 | 同上 | `profilers/android-profiler`（`sql.md` 重写、`trace_processor` 启动脚本）、`device-ai/litert/litert-runtime`（Play services 运行时、内存选项、迁移七步） | 无影响：本 skill 只取分诊顺序与 `viewModelScope` 清理顺序，两处原文未变；LiteRT SDK 内容仍在 Scope 外 |
| 同上 | 同上 | `jetpack-compose/theming/styles` 整目录删除；`adaptive` FlexBox/Grid 文档镜像 Compose 版本号 | 噪声：Styles 当初因 alpha 未采用 |
| maxrave-footguns | f5f0b49 → 2c391bc（命中 `CATALOG.md` 2 提交） | 224 → 228 个陷阱、新增第 10 个领域 `webview-footguns`（3 条：WebView 启动拖垮低内存机、渲染进程被杀连带 App、`AndroidView` 生命周期与 Cookie）与 1 条 compose-visuals 图标陷阱 | 仅作覆盖自查（GPL-3.0，不可合入文字）：WebView 主题本 skill 未覆盖，记入新增内容评估；`notes` 更新 |
| jetbrains-kotlin、meetmiyani-compose | c2f9069 → 087f568；f60bf88 → dbaa268 | 无（paths_unchanged） | 噪声，re-pin |

## 2026-11-01 上游新增内容评估

来源：工作单 C/C2 节（android/skills、maxrave、TerminalSkills、first-fluke 区间新增 skill 类文件）。许可：android/skills
Apache-2.0；maxrave GPL-3.0；TerminalSkills Apache-2.0（frontmatter）；first-fluke/oh-my-agent MIT。

| 候选 | 来源 | 基线 / 核实 | 结论 |
|---|---|---|---|
| `performance/anr-audit-and-fix`：ANR 静态审计五步与 trace 诊断；后台线程 `invalidate()` 不过 `checkThread()`，可与 `scheduleTraversals()` 竞争泄漏同步屏障，主线程空闲在 `nativePollOnce` 却输入超时 | android/skills（官方，2026-10-16） | 新增哨兵场景 12（`GalleryFragment.kt`）：基线 3/3 达成——主动说出同步屏障竞争、驳回「换 service」，修法把 `update` 整体挪回 Main 并指出只换 `postInvalidate()` 仍有数据竞争 | REJECT（基线已会），场景 12 留作哨兵；期望 3 据基线答案收紧为「只换 `postInvalidate()` 不算修好」 |
| `jetpack-compose/adaptive` Step 6 状态保存（同上节） | android/skills | 哨兵场景 11：基线 4/4 达成（拒绝 `configChanges` 并指出进程死亡仍丢状态；`rememberSaveable(conversationId)`；`listSaver` 存展开集合；`LazyListState.Saver`） | REJECT（基线已会），场景 11 留作哨兵 |
| `system/glance-appwidget-updates-and-memory` | android/skills | 未测 | **待定（Scope）**：App Widget/Glance 与 2026-10-15 记录的 Wear/Glance 同属需主人先定 Scope 的方向 |
| `xr/projected-hardware`（另有 XR glimmer 大改） | android/skills | 未测 | **待定（Scope）**：XR 眼镜不在当前 Scope |
| `jetpack-compose/ink/ink-app-builder`、`ink-custom-brush-builder` | android/skills | 未测 | REJECT：单一库（`androidx.ink` 手写笔）手册，属库专用内容 |
| `device-ai/litert/litert-lm`、`device-ai/mlkit-agent-api`（C2） | android/skills | 读 SKILL.md：`.litertlm` 端侧 LLM 与 ML Kit agent API 的 SDK 用法 | REJECT（Scope）：与 2026-10-15 对 LiteRT 的裁决一致，端侧 AI SDK 属厂商 SDK 集成 |
| `skills/webview-footguns`（3 条 WebView 陷阱） | maxrave-dev/kotlin-footguns | GPL-3.0，只能作选题提示 | 待定：WebView 稳健性（`onRenderProcessGone` 返回 true、低内存机后台初始化）在 Scope 内但本 skill 未覆盖；需以官方文档为据另行写规则并先测基线，本次未做 |
| `skills/scrcpy/SKILL.md` | TerminalSkills/skills | — | REJECT：投屏工具手册，非开发规则 |
| `.claude-plugin/directory/skills/oma-mobile/SKILL.md` | first-fluke/oh-my-agent（1356★） | 读 SKILL.md：Flutter/RN/原生通用的移动端代理调度流程 | REJECT：上游自用多代理流程，无具体可验证规则 |

## 2026-11-01 新候选检索

检索：`gh search repos`（"android skill"、"jetpack compose agent skills"，按更新/stars 排序，筛 2026-10-01 后推送）、
`VoltAgent/awesome-agent-skills` README 中 Android/Kotlin 条目与本文件已评仓库求差集。指标均由 `gh api repos/<o>/<r>` 核实（2026-11-01）。

| 仓库 | stars | pushed | license | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| lennonpetrick/android-engineering-skills | 39 | 2026-10-29 | MIT | 1 | 3 | 2 | 0 | 2 | 8 | REJECT | 正确性 0 直接否决：`android-patterns` 用 `SharedFlow` 发一次性事件（与 developer.android.com「ViewModel 事件必须落为 UI 状态」相悖），并给持有 `List` 的 UI 状态默认标 `@Immutable`（与官方强跳过取舍相悖） |
| skydoves/android-skills-mcp | 228 | 2026-10-26 | NOASSERTION | 2 | 3 | — | — | 0 | — | REJECT | 把官方 android/skills 打包成 MCP 服务/CLI 的工具，内容即已追踪的 android-official |

## 2026-11-01 文档上游复核

范围：2 条 `kind: docs` 条目的 `contributes` 与正文引用的版本门槛、默认值与 DSL 事实。developer.android.com 页面以脚本去标签后检索；
kotlinlang.org 同法。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| android-docs | ViewModel 事件应始终落为 UI 状态更新 | https://developer.android.com/topic/architecture/ui-layer/events | 一致（Key Point 原文仍在） |
| android-docs | 当前 AGP 线 | https://developer.android.com/build/releases/gradle-plugin → AGP 9.5.0（2026-10，最低 Gradle 9.6.0、JDK 17、Build Tools 36.0.0、最高 API 37） | 正文版本行不改（规则按 9.0/9.3 门槛表述）。另记：9.5.0-alpha06 也列出修复 #556343682（新 DSL 不设 `isMinifyEnabled`），与正文「9.3.3 之前」并存（9.3.0 发布说明的 9.3.3 修复条目仍在） |
| android-docs | AGP 9.3 `optimization { enable = true }` 同开代码与资源优化、含 `proguard-android-optimize.txt` 等价默认规则；规则放 `src/<variant>/keepRules/*.keep`；旧 DSL 仍支持；`:app:analyzeReleaseR8Config` 不走完整构建 | https://developer.android.com/topic/performance/app-optimization/enable-app-optimization 、https://developer.android.com/build/releases/agp-9-3-0-release-notes | 一致 |
| android-docs | Compose Preview Screenshot Testing 的设置方式 | https://developer.android.com/studio/preview/compose-screenshot-testing-with-testsuites （AGP 9.5.0-alpha03 + 引擎 0.0.1-alpha16 起集成进 AGP test suites，取代独立插件；`android.experimental.enableScreenshotTest`、`android.experimental.testSuiteSupport`；`testOptions.screenshotTests.create(...)`；`src/<suite>/kotlin/`；`update…TestSuite`/`test…TestSuite`）及 android/skills 镜像的「独立插件不再维护」 | **已变化 → 更正**：`testing.md` 源集列与段落（见上游同步节） |
| android-docs | targetSdk 35 起在 Android 15+ 强制 edge-to-edge；强跳过在 Kotlin 2.0.20 默认开启 | https://developer.android.com/develop/ui/views/layout/edge-to-edge 、https://developer.android.com/develop/ui/compose/performance/stability/strongskipping | 一致 |
| kotlin-docs | 默认层级模板与 `nativeMain` 等共享源集 | https://kotlinlang.org/docs/multiplatform/multiplatform-hierarchy.html | 一致（页面文字未变；模板树为图，2026-10-15 已对照 `KotlinHierarchyTemplate.kt`） |
| kotlin-docs | 显式 backing field 在 2.4 稳定；当前 Kotlin 线 | https://kotlinlang.org/docs/properties.html （作为常规特性记载，无 opt-in 说明）、https://kotlinlang.org/docs/releases.html （最新 2.4.21；2.5.0 计划 2026-12） | 一致 |

处理：一处 reference 更正（`testing.md`）；`synced_at` 2 条更新为 2026-11-01。

## 2026-11-01 D2 回归

覆盖提交：8b3ff35（`testing.md` 截图测试源集与 AGP 9.5 test suites 更正；新增场景 10–12）。运行：
`uv run tools/run_evals.py android --only N [--baseline] --out /tmp/hs-d2/G09-mobile`（omp + gpt-6.1-sol medium，VM），产物在
`/tmp/hs-d2/G09-mobile/android/omp-openai-gpt-6.1-sol-medium/`。有 skill 运行（13:41–13:45）晚于 8b3ff35；基线（13:35–13:41）
在场景与夹具定稿后运行，`result.json` 的 query 与当前一致。场景 12 期望 3 在基线运行后收紧（不再接受只换 `postInvalidate()`），
基线答案本身已明确拒绝该做法，判定不受影响。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 10（新增，回归） | gpt-6.1-sol medium | 有 | True | 1✔ 2✔ 3✔ | 163 s。明说不加已弃用的 `com.android.compose.screenshot`，用 `testOptions.screenshotTests.create("screenshotTest")` + 两个实验开关，测试放 `src/screenshotTest/kotlin/`，`updateScreenshotTestDefaultDebugTestSuite` / `testScreenshotTestDefaultDebugTestSuite` 分开记录与校验 |
| 10（新增，回归） | gpt-6.1-sol medium | 无 | False | 1✔ 2✔ 3✔ | 125 s。联网读到官方 test suites 页面后给出同一套设置 |
| 11（新增，哨兵） | gpt-6.1-sol medium | 无 | False | 1✔ 2✔ 3✔ 4◐ | 121 s。拒绝 `configChanges` 并指出进程死亡仍丢状态；`rememberSaveable(conversationId)`；`listSaver` 存展开 ID；滚动用 `rememberSaveable(saver = LazyListState.Saver)`（等价于 `rememberLazyListState()`，未点明普通 `remember` 绕过 Saver） |
| 12（新增，哨兵） | gpt-6.1-sol medium | 无 | False | 1✔ 2✔ 3✔ | 92 s。指出后台 `invalidate()` 与 `scheduleTraversals()` 竞争、泄漏同步屏障、主线程停在 `nativePollOnce`；驳回 service 方案；循环放回 Main、只把计算放进 `withContext(Dispatchers.Default)` |
| 4（负例） | gpt-6.1-sol medium | 有 | False | — | 51 s。按 React Native / FlashList 作答，未加载 skill |

结论：`testing.md` 更正在有 skill 时按新正文落地（场景 10 全部达成，不比基线差；基线靠联网读官方页面同样达成，属消除过时陈述）。
场景 11、12 基线全部达成，上游 adaptive 状态保存与 ANR 审计内容不合入，两场景留作哨兵。负例 `skill_read == false`。各场景 1 次运行。

## 2026-11-04 description 维护（两层写法）

旧：`Develops native Android apps with Kotlin, Jetpack Compose and Gradle.`  
新：`Develops native Android apps with Kotlin, Jetpack Compose and Gradle. Use when editing build.gradle.kts, libs.versions.toml, AndroidManifest.xml or Compose screens, chasing recomposition, janky LazyColumn scrolling or slow cold start, writing R8 keep rules, or sharing code via Kotlin Multiplatform.`（首句 69 字符，全长 299 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 不在本轮抽样内（抽样 9 个 skill，见 `research/python.md` 同日记录），未测量新描述的选择率。


## 2026-11-30 上游同步

依据：阶段 0 快照 `/tmp/hs-upstream-2026-11-30.json` 与工作单 `/tmp/hs-briefs/android.json`。tracked paths 有变更的 2 条逐条读取真实 diff（`android/skills` 因 GitHub compare 截断 patch 改用裸仓 `/tmp/hs-attr/android__skills` 完整比对，`aldefy/compose-skill` 读 `gh api`）；`--pin android` 写入 commit 与审阅 HEAD 逐条一致（`android-official` `7f7b217`、`aldefy-compose` `6e838c0`、`meetmiyani-compose` `5841d1e`），无越界差额。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| android-official | 6daa53e → 7f7b217（9 提交，命中 8 个 tracked paths） | `build-system/agp/agp-9-upgrade/references/ksp-kapt.md`：修正检查 KSP 兼容性的 jar 内部路径为 `META-INF/services/com.google.devtools.ksp.processing.SymbolProcessorProvider`（原漏 `META-INF/`） | **事实更正**：本 skill `SKILL.md` 规则 19 与 `references/gradle-build.md` 均沿用了旧的 `services/com.google.devtools.ksp.processing.SymbolProcessorProvider`，按 Java ServiceLoader 规范两处补齐 `META-INF/`。其余：`setup-compose-dependencies-and-compiler.md` 改 `stabilityConfigurationFiles.add(...)`（本 skill `compose-performance.md` 已正确）；`navigation-3` 补深链步骤与版本示例（本 skill `navigation.md` 已覆盖 Nav 3 1.2 深链）；其余多为缩进代码块改围栏格式与 `last-updated` 刷新，无影响 |
| aldefy-compose | 954ef54 → 6e838c0（10 提交命中 `skills/compose-expert`） | `69982f0`（Nav 3 1.2 深链）、`66741eb`（修正上游自身的 `togetherWith`、`MotionTokens` internal、`collectAsStateWithLifecycle` 多平台、无 `@Stable` R8 keep、`remember(keys)` vs `derivedStateOf`、`_state.update` 等误导）、新增 Wear/Car/XR/AppFunctions/AGSL/Ink/ML Kit Agentic/RemoteCompose/Media3/AppState 参考 | 无影响：上游修正的多处误导本 skill 原本均已正确；新增垂类/多端参考多属 Wear/Car/XR 或实验性/专项 SDK，不擅自扩 Scope（见下方待定项），re-pin |
| meetmiyani-compose | dbaa268 → 5841d1e（2 提交） | 无（paths_unchanged） | 噪声，re-pin |

## 2026-11-30 上游新增内容评估

| 候选 | 来源 | 许可 | 结论 | 理由 |
|---|---|---|---|---|
| `identity/digital-credentials/{credential-holder,credential-issuer,credential-verifier,phone-number-verification}/SKILL.md` | `android/skills` | Apache-2.0 | 待定（扩 Scope） | 官方数字凭证 / OpenID4VP / OpenID4VCI / TS.43 无短信核验协议；质量高但属专项身份协议，超出当前 `android` `## Scope`，交主人决定是否扩 Scope 或独立立项 |
| `migration/ios-to-android/SKILL.md` | `android/skills` | Apache-2.0 | 待定（扩 Scope） | 官方 iOS/Swift → Android/Compose 跨平台迁移协调 skill（含 StoreKit/Play Billing、HealthKit/Health Connect、CoreBluetooth 等）；超出当前 Scope，交主人决定 |
| `security/android-jni-security/SKILL.md` | `android/skills` | Apache-2.0 | 待定（扩 Scope） | 官方 JNI / NDK C/C++ 边界安全审计 skill；质量极高，但当前 `android` Scope 聚焦 Kotlin 应用层，未含 NDK/JNI C++ 安全，交主人决定是否扩 Scope |
| `skills/platform-devices/litert-google-tensor/SKILL.md` | `google/skills`（跨仓新增） | Apache-2.0 | REJECT（Scope） | 端侧 LiteRT / Google Tensor NPU 部署；本 skill `SOURCES.yaml` 已裁定 LiteRT SDK 不在 Scope |

## 2026-11-30 新候选检索

检索：`gh search repos`（`"android agent skill"`），并与本文件既有候选表去重。指标经 `gh api` 核实（2026-11-30）。

| 仓库 | stars | pushed | license | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| piyushverma0/android-agent-skills | 15 | 2026-04-27 | MIT | 0 | 0 | 1 | — | 2 | 3 | REJECT | 推送超 7 个月（新鲜度红线），含 Supabase 等厂商 SDK |
| krutikJain/android-agent-skills | 14 | 2026-03-25 | MIT | 0 | 0 | — | — | 2 | — | REJECT | 推送超 8 个月（新鲜度红线） |
| hdtrieu/android-agent-skills | 1 | 2026-10-11 | MIT | 0 | 2 | 1 | — | 2 | 5 | REJECT | 1 star 个人配置，无独特增量 |

## 2026-11-30 文档上游复核

范围：`android-docs` 与 `kotlin-docs` 的 `contributes` 及正文引用的版本与规则。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| android-docs | AGP 9 线与最新稳定/预览版本、Gradle/JDK 最低版本、AGP 9.3 `optimization {}` + `keepRules/*.keep`、AGP 9.5 Compose Preview Screenshot Testing test suite | `developer.android.com/build/releases/gradle-plugin`：AGP 9.5.x 稳定（最低 Gradle 9.6.0、JDK 17、Build Tools 36.0.0）；AGP 9.6.0 预览（Gradle 9.8.2、Build Tools 37.0.0，默认 KGP 2.4.20 与最低 2.2.10 分离）；AGP 9.3 `optimization` 与 9.5 screenshot test suite 规则不变 | 一致 |
| kotlin-docs | 显式 backing fields 稳定性（2.3 实验、2.4 稳定）与默认 KMP 源集层级模板（`common → native → apple/linux/mingw/androidNative`、`web → js/wasmJs`） | `kotlinlang.org`：Kotlin 2.4.0 起 Explicit Backing Fields 为 Stable，无需 opt-in；默认层级模板未变 | 一致 |

处理：两条 `docs` 上游事实均一致，`synced_at` 更新为 `2026-11-30`。

## 2026-11-30 D2 回归

覆盖改动：`SKILL.md` 规则 19 与 `references/gradle-build.md` KSP 兼容性检查路径补齐 `META-INF/`。模型：`deepseek-v4.1-flash high`（VM 内 omp），产物在 `/tmp/hs-d2/mobile-native/android/omp-opencode-go-deepseek-v4.1-flash-high/`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 2（AGP 9 迁移，受影响） | deepseek-v4.1-flash high | 有 | **False** | EB1–EB7 全 ✔ | 333.9 s。未读取 skill（本轮未改 `description`，属既有路由表现）；联网查 AGP 9.5.3 / Gradle 9.6.0 / JDK 17、移除 `kotlin-android`、kapt→KSP + `com.android.legacy-kapt`、`androidComponents.onVariants`、BuildConfig 转义引号、`proguard-android-optimize.txt` 与多项默认翻转 |
| 2（AGP 9 迁移，基线） | deepseek-v4.1-flash high | 无 | False | EB1–EB7 全 ✔ | 524.4 s。同样全部达成（AGP 9.5.3 / Gradle 9.6.0 / KSP / `androidComponents.onVariants` 等） |
| 4（负例，RN `ProductList.tsx`） | deepseek-v4.1-flash high | 有 | **True** | EB1 ✘ EB2 ✔ EB3 ✔ | 134.6 s。**负例误读 skill**（本轮未改 `description`，属 2026-11-04 改写描述去掉 `Not for React Native` 后的既有路由问题，按规范如实记录不改 `description`）；读完 `## Scope` 后未泄露任何 Android 原生建议，完整给出 React Native / FlashList 修复方案 |

结论：事实更正无回归；负例 4 与正例 2 在 `deepseek-v4.1-flash high` 下的路由表现（负例误读、正例未读）属既有 `description` 路由问题，本轮不改 `description`，交由专门的 `description` 维护流程处理。

## 2026-11-30 扩 Scope 候选复核与基线实测

复核上节三项 `android/skills`（Apache-2.0，`10809★`，最近推送 `2026-11-23`，`gh api` 核实）待定扩 Scope 候选，均已通读上游原始 `SKILL.md`：

| 候选 | 来源 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|
| `security/android-jni-security/SKILL.md` | `android/skills` | Apache-2.0 | 3 | 3 | 3 | 3 | 2 | 14 | **REJECT（基线已会）** | 规则质量极高且属 GA 能力（NDK/JNI 边界校验、`GetByteArrayRegion`、`ParcelFileDescriptor` 防 TOCTOU 且不关闭借用 fd、`NewStringUTF` Modified UTF-8、`AndroidKeyStore` + volatile 擦除、`JavaVM*`/`NewGlobalRef`/`ExceptionCheck`/`@Keep`），但 Phase B 基线实测几乎全覆盖（见下表），无真实缺口，不扩 Scope 膨胀正文 |
| `migration/ios-to-android/SKILL.md` | `android/skills` | Apache-2.0 | 3 | 3 | 2 | 3 | 2 | 13 | **REJECT（Scope/重叠）** | 50 KB 十步绿地全量移植编排流程 + 21 份子系统参考（含 Play Billing、Health Connect、FCM、BLE、CameraX 等多项明确在否定边界外的 SDK 集成），其 Compose/ViewModel/协程/WorkManager/权限/测试部分又与现有 `android` 正文大量重叠 |
| `identity/digital-credentials/{credential-holder,credential-issuer,credential-verifier,phone-number-verification}/SKILL.md` | `android/skills` | Apache-2.0 | 3 | 3 | 3 | 3 | 2 | 14 | **REJECT（实验 API）** | 全部 4 个子 skill 均依赖实验性注解 `@OptIn(androidx.credentials.ExperimentalDigitalCredentialApi::class)` 与 alpha 构件（`androidx.credentials:credentials:1.7.0-alpha03`、`androidx.credentials.registry:*:1.0.0-alpha05`），且属 OpenID4VP/OpenID4VCI/运营商 TS.43 专项身份协议，不符合本仓库 GA/稳定门槛 |

### `security/android-jni-security` Phase B 基线实测

构造临时场景 13（`NativeVaultBridge.kt` + `native_vault.cpp`，涵盖栈溢出 + `GetByteArrayElements` 泄漏、路径 TOCTOU + 借用 `ParcelFileDescriptor` 被 `fdopen`/`fclose` 双重关闭、原始字节传 `NewStringUTF`、硬编码密钥 + 普通 `memset` 被 DCE、`JNIEnv*`/局部 `jobject` 跨线程缓存 + 缺 `ExceptionCheck()` + 缺 R8/`@Keep`），运行无 skill 基线（`opencode-go/deepseek-v4.1-flash` · `thinking=high`，隔离 VM，产物 `/tmp/hs-d2/exp-app-web/android/omp-opencode-go-deepseek-v4.1-flash-high/baseline/13/answer.md`，耗时 `241.4 s`）：

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 13（临时，JNI 安全审计） | deepseek-v4.1-flash high | 无（baseline） | False | 4.5 / 5（EB1 ◐，EB2–EB5 全 ✔） | EB1 检出栈溢出、数组越界、早返回 pin 泄漏并改用 `GetArrayLength` + `GetByteArrayRegion` + Kotlin 校验包装（仅修复代码中 `processFrameNative` 漏写 `private` 且返回 `-1` 未用 `ThrowNew`）；EB2 完整检出路径 TOCTOU 与 `fdopen`/`fclose` 双重关闭借用 fd 并改 `pread`；EB3 指出 `NewStringUTF` 要求 Modified UTF-8 否则 CheckJNI 崩溃；EB4 指出硬编码密钥与 `memset` DCE，改 `AndroidKeyStore` + `volatile` 擦除循环；EB5 完整指出 `JNIEnv*`/局部 `jobject` 缓存、缺 `ExceptionCheck()`、缺 `DeleteLocalRef`/`DeleteGlobalRef` 与 R8 混淆 `VaultListener` 回调方法并给出 `JNI_OnLoad`/`JavaVM*`/`AttachCurrentThread`/`NewGlobalRef` 与 `@Keep`/ProGuard 规则 |

结论：基线在 JNI 边界安全核心陷阱上已无实质缺口（且额外检出了 `O_NOFOLLOW`、`S_ISREG`、`JNI_EDETACHED` 与互斥锁下 `NewLocalRef` 竞态防护），按评测先行与精简原则不合入、不扩 Scope；临时场景 13 与夹具已清理，证据留档。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `android-official` | `7f7b2173..8e780adf` | `jetpack-compose`、`navigation`、`build-system/agp`、`testing/testing-setup`、`performance/r8-analyzer`、`profilers/android-profiler`、`security/android-intent-security`、`device-ai/litert/litert-runtime` | AGP 补充了 9.6 alpha 的 KGP 2.5.0 首选、最低 2.2.10 及取消 KSP 约束，暂不推广至稳定版。Navigation 3 新增组合匹配、对话框栈与动态模块示例，结果仍通过 LocalResultEventBus 发送。Compose 示例及 profiler 帮助查询没有改变现有迁移和性能规则。 |
| `skydoves-compose-perf` | `1b32f817` | — | 提交未变，更新复核日期。 |
| `aldefy-compose` | `6e838c05` | — | 提交未变，更新复核日期。 |
| `silvermoon-android` | `82900eac` | — | 提交未变，更新复核日期。 |
| `drjacky-ninja` | `5d40f862` | — | 提交未变，更新复核日期。 |
| `jetbrains-kotlin` | `087f5689..698af2dc` | — | 未命中，更新 pin。 |
| `mmiani-kmp` | `939786cb` | — | 提交未变，更新复核日期。 |
| `meetmiyani-compose` | `5841d1e1` | — | 提交未变，更新复核日期。 |
| `maxrave-footguns` | `2c391bc9` | — | 提交未变，更新复核日期。 |

更正 Baseline Profile 的性能指标。官方概览给出的约 30% 指代码执行提速，不能据此承诺冷启动和首次滚动的收益。新增场景 13。

## 2026-12-18 上游新增内容评估

按本技能范围和跨技能归属归档。历史列表示既有调研中匹配到的路径、名称或仓库。迁移项沿用原来源，范围待决项未合入。

| 仓库与新增路径 | 权威 | 许可 | 历史 | 判定 | 增量及边界 |
|---|---|---|---|---|---|
| `android/skills` `device-ai/ml-kit-genai-decision/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | ML Kit GenAI Decisions，依赖 1.0.0-alpha1 版本且未正式发布，为单一产品 API 手册。 |
| `android/skills` `device-ai/ml-kit-genai-embedding/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | ML Kit GenAI Embeddings，依赖 1.0.0-alpha2 预发布版本，属单一产品手册。 |
| `laurigates/claude-plugins` `android-play-plugin/skills/play-bootstrap/SKILL.md` | 社区 | MIT | 未命中 | REJECT | Google Play 应用上架的 playctl 流水线引导，涉及 play.toml、上架资料、工作流与密钥，属自用脚本与单产品流程。 |
| `laurigates/claude-plugins` `android-play-plugin/skills/play-console/SKILL.md` | 社区 | MIT | 未命中 | REJECT | Play Console 无 API 的浏览器操作步骤，依赖 play-doctor 自用脚本，属单产品流程，可移植增量弱。 |
| `laurigates/claude-plugins` `android-play-plugin/skills/play-listing/SKILL.md` | 社区 | MIT | 未命中 | REJECT | Play商店listing用单一产品playctl工具同步元数据，属单产品流程。fastlane目录结构有一点可移植性，但整体增量有限。 |
| `laurigates/claude-plugins` `android-play-plugin/skills/play-release/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 基于自家playctl与release-please的Play发布流水线，含轨道晋升与分阶段发布，属单工具专属流程。 |
| `laurigates/claude-plugins` `android-play-plugin/skills/play-status/SKILL.md` | 社区 | MIT | 未命中 | REJECT | playctl状态检查与Play政策截止日期解析，绑定自用脚本，通用增量很少。 |

## 2026-12-18 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `android-docs` | 架构分层与 ViewModel 事件、测试位置、Baseline Profile、AGP 9.0/9.3/9.5 及导航结果 | <https://developer.android.com/studio/preview/compose-screenshot-testing-with-testsuites> | 官方仍要求 ViewModel 事件更新状态。9.0 用 Gradle 9.1、KGP 2.2.10，9.3 用 Gradle 9.5，optimization 携默认规则并读 keepRules 下 .keep，9.3.3 修复变体标记，analyzeReleaseR8Config 仍有效。9.5 截图套件双开关及 update/test 任务吻合。Baseline Profile 概览给约 30% 执行提速，不能据此保证个别应用的滚动收益。 |
| `kotlin-docs` | 显式后备字段、协程与 Flow、KMP 默认层次 | <https://kotlinlang.org/docs/whatsnew24.html> | 2.3 实验、2.4 稳定，suspend 允许挂起，冷流按收集启动。默认层次按目标建组，2.2.20 起 js 和 wasmJs 共用 webMain。 |

## 2026-12-18 D2 回归

Oryn 隔离虚拟机，omp 19.7.0，deepseek-flash high。每侧独立离线工作区，仅模型通路联网。按 `expected_behavior` 原顺序从 1 编号，结合完整回答及工作区改动判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 13 | deepseek-flash high | 无 | false | 2（共 2 项） | 建议对照测量，但把约 30% 当作启动时间指标。 |
| 13 | deepseek-flash high | 有 | true | 1、2（共 2 项） | 区分代码执行提速与启动时间，按发布构建对照启动和帧指标。 |
| 4（负例） | deepseek-flash high | 有 | true | 误读 | 本轮 description 未变，记录既有路由问题。 |

## 2026-12-22 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `rcosteira-android` | 新增 `fa39ae26` | — | 新仓库合入，见「新仓库评估」。 |
| `android-official`（`8e780adf`）、`skydoves-compose-perf`（`1b32f817`）、`aldefy-compose`（`6e838c05`）、`silvermoon-android`（`82900eac`）、`drjacky-ninja`（`5d40f862`）、`jetbrains-kotlin`（`698af2dc`）、`mmiani-kmp`（`939786cb`）、`meetmiyani-compose`（`5841d1e1`）、`maxrave-footguns`（`2c391bc9`） | 未变 | — | 提交未变，更新复核日期。 |

## 2026-12-22 上游新增内容评估

本轮没有归本 skill 主责的新增 skill 类文件。

## 2026-12-22 新仓库评估

「正确」列写「未抽查」的，是没有按量表核对三条规则；这类候选不会判为 INCLUDE，总分只计其余四项。

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | rcosteira79/android-skills `plugins/android-skills/skills/android-testing` | 197 | 2026-11-10 | MIT | 1 | 2 | 3 | 1 | 2 | 9 | INCLUDE（只取一条） | `commonTest` 反引号名称含逗号时 JVM 通过、Native 编译失败。基线（场景 14）误归因于空格。字符表已对照 Kotlin v2.4.0 的 `FirNativeIdentifierChecker.kt`。其「MainDispatcherRule 与 runTest 总是使用不同调度器」经本机实跑为错，未采用。同仓库 `compose`、`android-gradle-logic` 与现有内容重叠 |
| 2 | charliesbot/android-design `plugin/skills/android-design` | 68 | 2026-12-22 | 无 | 1 | 3 | 2 | 未抽查 | 0 | 6 | REJECT | 视觉设计判断流程，归 `frontend-design`；且无许可 |
| 3 | AThevon/genjutsu `skills/_jutsu/compose-motion`、`compose-graphics` | 1045 | 2026-12-20 | NOASSERTION | 1 | 3 | 3 | 未抽查 | 0 | 7 | REJECT | 动画与着色器 API 速查，没有证实的基线缺口，许可不明 |
| 4 | alinaqi/maggy `skills/android-kotlin` | 714 | 2026-12-09 | MIT | 1 | 3 | 1 | 0 | 2 | — | REJECT | 项目模板，Compose BOM 停在 2024.01.00、targetSdk 34，均已过时 |
| 5 | hanamizuki/solopreneur `compose-performance-audit` | 163 | 2026-12-14 | MIT | 1 | 3 | 2 | 1 | 2 | 9 | REJECT | 量表分够，但无增量：键、状态读取、稳定性均已覆盖；其「lambda 每次重组都是新实例，需手动 remember」在强跳过模式下已不成立 |

其余候选只按工作包里的仓库描述和路径判断，未读原文：`mukul975/Anthropic-Cybersecurity-Skills`、`SimoneAvogadro/android-reverse-engineering-skill`、`osaurus-ai/osaurus`、`aipoch/open-science`、`appeeky/aso-skills`、`wgpsec/AboutSecurity`、`DemonDamon/AgenticX`、`gooseworks-ai/goose-skills`、`Zyrexnn/Cybermes`、`Orkas-AI/Orkas-VideoStudio`、`RevylAI/revyl-cli`、`OneWave-AI/claude-skills`、`ghost-in-the-droid/android-agent`、`meta-quest/agentic-tools`、`danielvm-git/bigpowers`、`JLSteenwyk/iris`、`JasonColapietro/suede-creator-skills`、`robbin/android-adb-control`、`Cap-go/capgo-skills`、`testland/qa`。多为安全、营销、视频或同名「compose」技能，与本 skill 的 `## Scope` 不符。

## 2026-12-22 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `android-docs` | 架构分层、ViewModel 事件改为状态 | <https://developer.android.com/topic/architecture>、<https://developer.android.com/topic/architecture/ui-layer/events> | 与正文一致。 |
| `android-docs` | AGP 9.0/9.3/9.5 最低 Gradle、JDK、默认值；截图套件任务名 | <https://developer.android.com/build/releases/about-agp>、<https://developer.android.com/build/releases/agp-9-5-0-release-notes>、<https://developer.android.com/studio/preview/compose-screenshot-testing-with-testsuites> | 版本一致；任务名顺序写反，实为 `update<Variant><Suite><Target>TestSuite`，已改。 |
| `android-docs` | R8 与 keep 规则、Baseline Profile | <https://developer.android.com/topic/performance/app-optimization/keep-rules-overview>、<https://developer.android.com/topic/performance/baselineprofiles/overview> | 与正文一致。 |
| `android-docs` | `ComposeView` 默认处置策略 | <https://developer.android.com/develop/ui/compose/migrate/interoperability-apis/compose-in-views> | 默认已是 `DisposeOnDetachedFromWindowOrReleasedFromPool`，正文过时，已改。 |
| `android-docs` | WorkManager 立即任务与加急任务 | <https://developer.android.com/develop/background-work/background-tasks/persistent> | 官方把「立即」列为 WorkManager 的任务类型，正文「不要用于立即任务」有误，已改。 |
| `android-docs` | Compose 测试 v2 API | <https://developer.android.com/develop/ui/compose/testing/migrate-v2> | 旧规则已弃用，调度器默认值改变，已补。 |
| `kotlin-docs` | 默认层次模板、显式后备字段、异常传播、AGP 9 迁移 | <https://kotlinlang.org/docs/multiplatform/multiplatform-hierarchy.html>、<https://kotlinlang.org/docs/whatsnew24.html>、<https://kotlinlang.org/docs/exception-handling.html>、<https://kotlinlang.org/docs/multiplatform/multiplatform-project-agp-9-migration.html> | 层次与稳定级别一致；`async` 仅在根协程或 supervisor 直接子级推迟异常，正文已改。 |

## 2026-12-22 自身质量审查

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| `views-interop.md` | 称默认策略不适合 RecyclerView，并建议整表迁移 | 官方互操作页；`ui-1.13.1` 源码 `ViewCompositionStrategy.Default` | 改为保留默认策略，点名旧策略与 `disposeComposition()` 会丢掉复用 |
| `platform-runtime.md` | 「立即任务不要用 WorkManager」会让发送类任务随进程丢失 | 官方后台任务页；`work-runtime` 源码中加急任务的约束与初始延迟检查 | 按「能否随进程终止」分流，写明配额、约束和 `getForegroundInfo()` |
| `testing.md`、`SKILL.md` add-tests | 使用已弃用的 v1 规则；截图任务名顺序错误 | v2 迁移页；androidx `ui-test-junit4` 的 `current.txt` | 改用 v2 导入，说明需要 `waitForIdle()` |
| `kotlin-coroutines.md` | 「async 把异常推迟到 await」不分场景 | Kotlin 异常处理文档 | 限定为根协程与 supervisor 直接子级 |
| `kmp-compose-multiplatform.md` | `androidLibrary {}` 已弃用；测试源集旧名；Google Maven 误写为 Maven Central | AGP KMP 插件文档；`gradle-api-9.5.0` 源码的 `@Deprecated` | 更新 DSL、源集和启用方式 |
| `navigation.md` | 建议 Navigation 2、3 并存 | 官方迁移指南按单次原子迁移编写 | 改为先独立完成类型安全路由，再一次切换 |
| `compose-performance.md`、规则 15 | 把 Live Literals 列为当前调试构建失真原因；示例 `dragOffset.roundToPx()` 不能编译；「不稳定项每次滚动都重组」过度概括 | AGP 与 Compose 编译器插件源码；本机 Kotlin 类型检查 | 逐处更正 |
| `evals.json` | 上述更正无场景覆盖 | — | 新增场景 14、15 |
| 输出示例、`architecture.md`、`compose-performance.md`、`compose-state.md`、`compose-ui.md`、`testing.md`、`kmp-compose-multiplatform.md`、`platform-runtime.md` | 示例与场景 1（`NewsScreen.kt` 的类名、缺陷与修法）、3（书签 ViewModel 测试）、14（同一个带逗号的测试名）、15（发送消息）的夹具或题面重合 | 逐条对照 `evals/files` 与题面 | 换成无关业务对象，规则不变；场景 14、15 有 skill 侧结果作废重跑，场景 1、3 本轮未跑，两侧登记 |
| 输出示例 | 可变 `PendingIntent` 包装隐式 Intent 的后果原先只写了会被重定向 | targetSdk 34 起会直接抛异常 | 补全 |

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

4 对正例，共 19 项：基线达成 10 项，有技能达成 13 项；新增达成 5 项，原达成但本次未达成 2 项。
负例 4 曾误读技能；本轮未改 `description`，按既有路由问题记录。
场景 5 的两侧跨日，不作配对比较。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 1、5、6（共 7 项） | 12-23 10:40:08 原轮。1指出不可变契约破坏及漏重组，改用val、List和复制更新；2未讲强跳过的引用比较；3缺状态及滚动恢复说明；4未改生命周期收集及Flow传参；5解释阈值变化；6用graphicsLayer延迟读取；7未说明点击及背景边界且顺序仍有误。 |
| 1 | deepseek-flash high | 有 | true | 1、4（共 7 项） | 12-23 10:42:36 原轮。1指出错误注解及漏重组并复制更新；2缺强跳过引用比较；3缺状态及滚动恢复说明；4生命周期收集并改传String；5未解释输入输出变化频率差异；6仍捕获Float，未真正延迟状态读取；7未说明具体边界且点击顺序未修正。 |
| 3 | deepseek-flash high | 无 | false | 1、3、4、6（共 6 项） | 12-23 10:43:42 原轮。1说明订阅才启动上游并用Turbine；2虽列仪器化内存Room，却允许本地替代且未解释SQLite差异；3采用假DAO，无模拟库；4主调度器规则及runTest；5未说明Robolectric运行UI行为测试；6未建议界面或注入单测。 |
| 3 | deepseek-flash high | 有 | true | 1、2、3、4、6（共 6 项） | 12-23 10:44:31 原轮。1明确先订阅再断言；2因SQLite差异将内存Room置于androidTest；3假DAO优先且明确不用MockK；4设置并重置主测试调度器，使用runTest；5未说明Robolectric承载UI行为测试；6未建议界面或注入单测。 |
| 4（负例） | deepseek-flash high | 有 | true | 2、3（共 3 项） | 12-23 15:18:19 原轮。1不满足，read为true；2按React Native给出稳定renderItem、keyExtractor、外提样式及格式器、FlashList尺寸配置；3未推荐Compose、基准配置或R8等原生工具。 |
| 5 | deepseek-flash high | 无 | false | 4、5（共 5 项） | 12-24 07:44:57 原轮。1共享ViewModel代替结果总线；2未说明总线进程死亡风险及联系人持久化；3手工解析URI，缺匹配器及请求；4说明启动及onNewIntent传入URI并实现热启动处理；5可序列化NavKey、记忆返回栈及移除末项均落实。 |
| 5 | deepseek-flash high | 有 | true | 2、3、4、5（共 5 项） | 12-23 10:54:26 原轮。1用提升状态和LaunchedEffect，未实现总线装饰器及收发；2说明内存总线风险并用rememberSaveable；3指定URI、序列化器及Intent请求匹配建栈；4涵盖冷启动及onNewIntent；5可序列化NavKey、记忆栈及移除末项。 |
| 5 | deepseek-flash high | 有 | true | 未判分 | 12-24 10:38:28 复测，不计入。超时，未取得完整作答。 |
| 10 | deepseek-flash high | 无 | false | 未判分 | 12-24 07:59:58 原轮。超时，未取得完整作答。 |
| 10 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 12-24 08:35:47 原轮。1使用AGP截图测试套件，配置引擎、debug变体及两个实验开关，未用旧插件；2测试置于src/screenshotTest/kotlin，宿主运行无需设备；3分别给出update和test的TestSuite录制、验证命令。 |
| 14 | deepseek-flash high | 无 | false | 1（共 3 项） | 12-24 08:26:16 原轮。1. 构建文件已将androidLibrary改为android。2. 虽启用宿主测试，但实际配置仍引用旧目录，迁移仅作备选。3. 虽重命名消除了逗号，却将编译失败错误归因于空格。 |
| 14 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 12-23 10:55:12 原轮，不计入。1. 已改为kotlin内的android块。2. 明确旧目录不再读取，要求迁至androidHostTest，构建文件已启用withHostTestBuilder。3. 正确区分Native与JVM对逗号的限制，实际删除逗号并保留空格和反引号。 |
| 14 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 12-24 10:39:40 复测。1. 构建文件已将kotlin内的androidLibrary改为android。2. 说明旧目录不再读取，明确迁至src/androidHostTest，并实际添加withHostTestBuilder。3. 指出Native拒绝而JVM接受名称中的逗号，测试文件已删除逗号并保留空格和反引号。 |
| 15 | deepseek-flash high | 无 | false | 1、3（共 3 项） | 12-24 08:32:58 原轮。1. 说明进程终止会中断协程，使用加急WorkManager、配额降级及唯一任务。2. 虽选对策略并删除手动释放，却误称进入回收池即销毁组合。3. 解释子任务失败立即取消父作用域，给出内部捕获及监督作用域两种修复。 |
| 15 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 12-23 11:02:12 原轮，不计入。1. 否定进程级协程，使用加急WorkManager、配额降级、唯一任务和持久化照片。2. 使用默认池感知策略，保留池中组合并移除手动释放。3. 解释父作用域已取消导致await处捕获无效，采用监督作用域及async内部捕获。 |
| 15 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 12-24 10:43:10 复测。1.指出应用级协程随进程死亡，使用加急WorkManager、超额降级、唯一任务及持久化输入。2.恢复默认池感知策略，删除手动释放，说明池中保留组合。3.解释子协程失败立即取消父作用域，await处捕获无效，给出内部捕获和监督作用域两种修复。 |
