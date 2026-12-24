# flutter 调研记录

> 模板：`templates/research.md`。流程见 `docs/workflow.md`，评分量表见 `docs/skill-standard.md` 第 9 节。

## 调研日期与检索途径

- 调研日期：2026-09-10（种子调研）
- 复核日期：2026-09-10（本次全部候选用 GitHub REST API `/repos/{owner}/{repo}` 重新取
  `stargazers_count` / `pushed_at` / `license.spdx_id`，并对四个 INCLUDE 上游下载
  tarball 通读 `SKILL.md` 与 `references/`）
- 检索途径：
  - `web_search`：`"flutter skill SKILL.md github"`、`"dart agent skill"`、`site:skills.sh flutter`
  - <https://www.skills.sh>
  - VoltAgent/awesome-agent-skills、addyosmani/agent-skills
  - 领域官方组织仓库：`flutter/`、`dart-lang/`
  - 官方入口：`https://docs.flutter.dev/ai/ai-rules` 已重定向到 `/ai/get-started`，
    其推荐安装即 `npx skills add flutter/agent-plugins` 与 `npx skills add dart-lang/skills`
- GitHub API 核对方式：`curl -s https://api.github.com/repos/<owner>/<repo>`
  （匿名调用当日曾短暂 403 限流，改为串行重试后全部取到；无一条依赖 HTML 抓取）

关键结论（决定了整体选材）：**Google 官方同时提供 Flutter 与 Dart 两套 Agent Skills**，
均为 BSD-3-Clause，可再分发。社区候选只在官方留白处（状态管理、性能、测试深度）才有价值。

## 候选表

评分：权威 0–3 / 新鲜 0–3 / 具体 0–3 / 正确 0–3 / 许可 0–2。总分 ≥8 INCLUDE，5–7 MAYBE，≤4 REJECT。
Stars / 推送 / 许可均为 2026-09-10 当日 API 值。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | flutter/agent-plugins `skills/flutter-*`(10)、`skills/dart-*`(镜像)、`rules/` | https://github.com/flutter/agent-plugins | 2925 | 2026-09-03 | BSD-3-Clause | 官方任务型技能：架构、响应式布局、布局报错、widget/integration 测试、widget preview、声明式路由与深链、本地化、JSON、http | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 厂商维护、活跃、许可宽松；`- [ ]` 清单 + `If X:` 分支 + 「run validator → review → fix」反馈环是全部候选中信噪比最高的结构 |
| 2 | dart-lang/skills `skills/dart-*`(14) | https://github.com/dart-lang/skills | 478 | 2026-09-09 | BSD-3-Clause | Dart 3 语言（pattern matching、primary constructors）、静态分析、运行时错误、mocks、coverage、ffigen/FFI assets、CLI、包冲突 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 全部候选中推送最新（复核前一日）；覆盖 Flutter 技能刻意留白的 Dart 语言面 |
| 3 | evanca/flutter-ai-rules `skills/*`(37 目录) | https://github.com/evanca/flutter-ai-rules | 637 | 2026-08-31 | MIT | riverpod / bloc / provider / change-notifier / best-practices / app-architecture / architecture-feature-first / dart-3-updates / effective-dart / testing / mockito / mocktail / patrol / errors / pre-caching / accessibility | 2 | 3 | 3 | 3 | 2 | 13 | INCLUDE | 社区最完整的一套；frontmatter 合规且带 `license:`；`ATTRIBUTION.md` 逐 skill 记录上游与许可，溯源纪律可直接借鉴 |
| 4 | sgruhier/superpowers-flutter `skills/{riverpod,bloc,go-router,auto-route,flutter-widget-rules,flutter-analyze,flutter-clean-architecture,dart,fpdart}` | https://github.com/sgruhier/superpowers-flutter | 5 | 2026-09-07 | MIT（仓库 LICENSE 为 MIT，API 因尾部署名段报 NOASSERTION） | Riverpod/Bloc/clean-arch 深度散文 | 1 | 3 | 3 | 3 | 2 | 12 | INCLUDE（仅 flutter/dart 子集） | 唯一明确写出「`StateProvider`/`StateNotifierProvider`/`ChangeNotifierProvider` 是 legacy」的候选；provider 选型表、sealed state + Equatable、`select` 何时真正有效的解释均正确。星数低 → 作为内容捐赠者并固定 commit，不作为长期依赖 |
| 5 | Jeffallan/claude-skills `skills/flutter-expert/references/performance.md` | https://github.com/Jeffallan/claude-skills | 11399 | 2026-08-07 | MIT | Flutter 通用（Riverpod/Bloc/GoRouter/widgets/perf） | 1 | 2 | 2 | 1 | 2 | 8 | INCLUDE（仅性能参考） | references 分类法值得借鉴、性能清单可用；但正文 Riverpod 示例用 `StateNotifierProvider`（Riverpod 3 已 legacy），正确性扣分，其示例一律不采用。星数属聚合仓库整体，非该 skill |
| 6 | Harishwarrior/flutter-claude-skills `flutter-tester/references/` | https://github.com/Harishwarrior/flutter-claude-skills | 66 | 2026-07-12 | MIT | 分层测试模式、Riverpod 测试、widget 测试（约 51 KB） | 1 | 2 | 3 | 3 | 2 | 11 | INCLUDE（仅测试） | 测试深度超过官方；「永远不要 mock provider，改为 override 依赖」「每个测试新建 container」等规则抽查正确。推送两月，在窗口内但为保留项中最慢 |
| 7 | docs.flutter.dev platform-channels + internationalization | https://docs.flutter.dev/platform-integration/platform-channels | — | 持续更新 | CC-BY-4.0 | 平台通道 / Pigeon / 线程模型 / 后台 isolate；当前 l10n 流程 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE（kind: docs） | 平台通道在全部候选中为空白，只能自官方文档撰写；同时用它纠正官方 skill 里过期的 `synthetic-package` 写法 |
| 8 | draz26648/flutter_craft_skills | https://github.com/draz26648/flutter_craft_skills | 21 | 2026-09-02 | MIT | 设计还原、design token、Figma→widget、golden | 1 | 3 | 2 | 2 | 2 | 10 | REJECT（本 skill） | 内容合格但属视觉设计域，归 `frontend-design`；合入本 skill 会稀释范围 |
| 9 | MiniMax-AI/skills `skills/flutter-dev` | https://github.com/MiniMax-AI/skills | 13540 | 2026-04-18 | MIT | Flutter 通用 + Riverpod/BLoC | 1 | 0 | 2 | 1 | 2 | 6 | REJECT | 推送 2026-04-18（近 5 个月，超窗口）；内容自述派生自 #5，取源不取抄本 |
| 10 | evanca `rules/` + `combined/`（同 #3 仓库） | https://github.com/evanca/flutter-ai-rules | 637 | 2026-08-31 | MIT | 同 #3 内容的 Copilot instructions 形态 | 2 | 3 | 3 | 3 | 2 | — | REJECT（作为 skill 源） | 非 `SKILL.md` 形态，与 #3 内容重复；仅作交叉校验 |
| 11 | ImL1s/flutter-claude-skills | https://github.com/ImL1s/flutter-claude-skills | 9 | 2026-09-07 | MIT | 66 个 skill | 0 | 3 | 1 | 0 | 2 | 6 | REJECT | 9★/0 fork，单作者四个月产出 66 个 skill，无外部验证，抽查质量参差 |
| 12 | Poorgramer-Zack/dart-expert-skills | https://github.com/Poorgramer-Zack/dart-expert-skills | 7 | 2026-08-11 | MIT | 按库拆分的模块化 skill | 0 | 2 | 2 | 2 | 2 | 8 | REJECT | 无外部验证，内容被 #3/#4 完全覆盖，合入只增维护面 |
| 13 | RobertAlvv/flutter-skills | https://github.com/RobertAlvv/flutter-skills | 10 | 2026-03-10 | 无 | 状态管理审计 | 0 | 0 | 2 | 1 | 0 | 3 | REJECT | 6 个月未推送 **且** 无许可 |
| 14 | AbdulManan-official/flutter-production-skill | https://github.com/AbdulManan-official/flutter-production-skill | 0 | 2026-06-16 | 无 | 生产 Flutter（含 GetX） | 0 | 1 | 2 | 0 | 0 | 3 | REJECT | 0★、无许可、主推 GetX（与官方分层与本 skill 默认栈冲突） |
| 15 | dagovalsusa/claude-flutter-skills | https://github.com/dagovalsusa/claude-flutter-skills | 1 | 2026-03-23 | MIT | Riverpod 3、Freezed、go_router、Flame | 0 | 0 | 2 | 2 | 2 | 6 | REJECT | 1★、单次提交、近 6 个月停更 |
| 16 | cleydson/flutter-claude-code | https://github.com/cleydson/flutter-claude-code | 53 | 2026-03-04 | 无 | Claude Code Flutter 配置 | 0 | 0 | 1 | 1 | 0 | 2 | REJECT | >6 个月停更、无许可、且是 agent 配置而非 skill |
| 17 | ToastyToast25/claude-code-dart-flutter | https://github.com/ToastyToast25/claude-code-dart-flutter | 7 | 2026-01-22 | MIT | Dart/Flutter CC 配置 | 0 | 0 | 1 | 1 | 2 | 4 | REJECT | 约 8 个月停更 |
| 18 | thruthesky/flutter-skill | https://github.com/thruthesky/flutter-skill | 6 | 2026-03-11 | 无 | Flutter skill | 0 | 0 | 1 | 1 | 0 | 2 | REJECT | 停更 + 体量极小 + 无许可 |
| 19 | vp-k/flutter-craft | https://github.com/vp-k/flutter-craft | 12 | 2026-08-10 | 无 | Flutter 工作流 skill | 0 | 2 | 2 | 1 | 0 | 5 | REJECT | 无许可（宽松策略下可合入，但内容被官方完全覆盖，不值得增加溯源负担） |
| 20 | nylo-core/claude-code | https://github.com/nylo-core/claude-code | 4 | 2026-04-11 | MIT | Nylo 框架 skill | 1 | 1 | 2 | 2 | 2 | 8 | REJECT | 绑定小众框架 Nylo，与「Flutter 生态通用」范围不符 |
| 21 | FlutterFlow/shadertoy_to_flutter_skill | https://github.com/FlutterFlow/shadertoy_to_flutter_skill | 15 | 2026-04-24 | MIT | Shadertoy→Flutter shader 移植 | 2 | 1 | 3 | 2 | 2 | 10 | REJECT（本 skill） | 厂商出品但范围极窄（单一转换任务），作为将来可选附加 skill 记录 |
| 22 | anasfik/FlutterGuard | https://github.com/anasfik/FlutterGuard | 24 | 2026-08-24 | 无 | Flutter 安全/lint 工具 | 0 | 3 | 2 | 1 | 0 | 6 | REJECT | 是工具而非 skill；安全域归后续 `security-review` |
| 23 | lh17708357536-gif/flutter-cn-overseas-app-skills | https://github.com/lh17708357536-gif/flutter-cn-overseas-app-skills | 20 | 2026-07-13 | MIT | 国内 App 出海发布 | 0 | 2 | 1 | 1 | 2 | 6 | REJECT | 属发布/合规域，与本 skill 范围无交集 |

另有枚举后判定为领域外的：`cometchat/cometchat-skills`（厂商 SDK 集成）、
`devsemih/appstore-review-skill`、`minosdevs/appstore-approval-audit`（发布域）、
`kane313/flutter-figma-skills`、`abhiabby3008/flutter-reverse-engineering-skill`、
`Jaywalker-not-a-whitewalker/flutter-release-pipeline`。

## 深度审查

### flutter/agent-plugins（官方，#1）

- **结构**：`skills/<name>/SKILL.md` 单文件，无 `references/`、`scripts/`；另有 `rules/`
  （纯 `.md` 与 Cursor `.mdc`，含 2026-09-02 新增的 `flutter-hot-reload`）、
  `.agents/agents/<persona>/`、以及 `tool/generator/`（Dart CLI，可生成 / 校验 / lint / 同步 skill，
  `tool/.dart_skills_githash` 固定所镜像的 dart-lang/skills commit）。
- **frontmatter**：`name` + `description` + `metadata.{model,last_modified}`，无 `license:`。
  `metadata.model: models/gemini-3.1-pro-preview` 说明是自 docs.flutter.dev 生成后人工审阅。
  这些 `metadata` 字段属 agent 专属扩展，合入本仓库时全部剥离。
- **质量**：每个 skill 同一模板——`## Contents` → 概念 → `## Workflow:` + `- [ ]` 清单 →
  `If X:` 分支 → `## Examples`（可编译 Dart）。路由 skill 一路给到 `AndroidManifest.xml`、
  `assetlinks.json`、`apple-app-site-association` 与 `adb` / `xcrun simctl` 验证命令。
- **缺陷（本次复核发现）**：`flutter-setup-localization` 仍写 `synthetic-package: true` 与
  `package:flutter_gen/gen_l10n/app_localizations.dart`；当前官方文档
  （docs.flutter.dev 内部化页）已改为生成到 `arb-dir` 并用相对路径 import。
  本 skill 采用官方文档写法，并把旧写法折叠进 `Old pattern` 区块。
- **留白**：架构 skill 只讲 ChangeNotifier-MVVM，完全不提 Riverpod / Bloc；无独立性能 skill；
  无平台通道 skill。这三处正是 #3/#4/#5/#7 的合入理由。

### dart-lang/skills（官方，#2）

- **结构**：仅 `skills/<name>/SKILL.md`（14 个）+ `repo_tool/`（Dart lint 工具与
  `skills_lint.yaml`）+ `resources/dart_skills.yaml`（生成源）+ CI 校验流水线。与 #1 同一生成血统。
- **覆盖**：`dart-use-pattern-matching`、`dart-use-primary-constructors`（含 Dart 3.13 起默认可用、
  3.12 需实验开关的版本门槛，这是本 skill `dart-language.md` 里版本标注的来源）、
  `dart-run-static-analysis`、`dart-fix-runtime-errors`、`dart-generate-test-mocks`、
  `dart-collect-coverage`、`dart-use-ffigen`、`dart-setup-ffi-assets`。
- **agent 绑定**：正文多处提到 Dart MCP 工具（`analyze_files`、`dart_fix`），合入时一律改写为
  CLI 命令，避免绑定特定 MCP 服务。

### evanca/flutter-ai-rules（#3）

- **结构**：`skills/<name>/SKILL.md` + 可选 `references/`、`agents/openai.yaml`（agent 覆盖，剥离）；
  根目录另有 `rules/`、`combined/`（含 `__under_6K.md` 上下文预算变体）与多 agent 插件清单。
- **质量**：`riverpod` 十节结构 + `ref.watch/read/listen/onDispose` 决策表，规则非显而易见
  （`ProviderScope` 放 `runApp` 而非 `MyApp`；`await` 后检查 `context.mounted`；mock Notifier 要
  subclass 而非 `implements`；autoDispose provider 在测试中用 `container.listen`）。
  `testing` skill 的「这个测试真的会因为代码坏掉而失败吗」是本 skill 测试章节的判据来源。
- **重叠**：与 #4 在 Riverpod / Bloc 上重叠，两者都是 Riverpod-3 正确的；#3 偏 API 面与 codegen，
  #4 偏结构纪律，互补合并。
- **不合入**：firebase-*、genkit、revenuecat、store-listing、inclusive-design、code-review——
  分属其他 HyperSkills 领域。其 `accessibility` skill 是通用 Web a11y（POUR / ARIA），
  与 Flutter 无关，因此本 skill 的 `accessibility.md` 改由 Flutter 语义 API 与
  `flutter_test` 的 `meetsGuideline` 体系重写，只保留其审计顺序的思路。

### sgruhier/superpowers-flutter（#4）

- **结构**：`skills/<name>/SKILL.md`，含 `UPSTREAM_VERSION`、`scripts/upstream-diff.sh`
  与定时 `upstream-check.yml`（与本仓库 `check_upstream.py` 同思路）。
- **质量**：全部候选中散文质量最高。provider 选型表、providers 即 DI 容器（明确对照 get_it）、
  sealed state + Equatable（并解释「没有 Equatable 时同值重建仍会触发通知」）、
  `AsyncNotifier.build()` 抛错才是 `AsyncError` 的正确解释、`select` 只在真正会重建的那层才有收益。
- **风险**：5★、单作者、仓库很新。缓解方式：固定 commit、只取 flutter/dart 子集、
  所有规则对照 riverpod 官方文档与 `flutter_bloc` 文档抽查后再写。
- **剥离**：跨 skill 引用（`superpowers-flutter:bloc` 这类前缀）、继承自 obra/superpowers 的通用
  工作流 skill、以及项目专属的 get_it/fpdart 强制约定（本 skill 只作为「规模化时的选项」出现）。

### Jeffallan/claude-skills `flutter-expert`（#5）

`references/` 六分法（riverpod-state / bloc-state / gorouter-navigation / widget-patterns /
project-structure / performance）+「Load When」路由表，是本 skill topic router 的结构参考。
`performance.md` 仅 99 行，内容正确但浅（const、select、RepaintBoundary、cacheWidth、compute、
16 ms 预算），作为清单种子合入，其余全部不取——其 Riverpod 示例使用 `StateNotifierProvider`。

### Harishwarrior/flutter-claude-skills `flutter-tester`（#6）

三份参考共约 51 KB：`layer_testing_patterns.md`（repository / DAO / provider / service 分层）、
`riverpod_testing_guide.md`（`createContainer` 助手、AsyncNotifier 初始态与变更、
错误传播、`ref.onDispose` 生命周期、边界情况）、`widget_testing_guide.md`（固定 surface size、
key 命名约定、pump vs pumpAndSettle、对话框与 GoRouter 导航测试）。
合入其中「新建 container、override 依赖而非 mock provider、给测试触达的 widget 加 key、
先设定确定的 view size」等做法。`owasp-mobile-security-checker/` 不取（安全域）。

## 冲突与裁决

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| F1 | 应用架构 | 官方 #1：分层 UI/Logic/Data + `lib/{data,domain,ui}` 混合目录、ChangeNotifier-MVVM；#3：feature-first，禁止顶层 `blocs/`、`widgets/` 桶，状态管理无关；#4：严格 clean architecture + get_it | 官方分层作为**基线语义**（谁能调用谁、repository 是 SSOT）；#3 的 feature-first 作为**目录策略**（`lib/features/<f>/{data,domain?,ui}`）；clean-arch + get_it 仅作规模化升级选项，不进 Core rules | 层次约束来自厂商文档（更权威）；目录策略两者不矛盾，feature-first 在多人协作下删除与迁移成本更低（#3 引 LeanCode 40 项目经验）；clean-arch 是少数派且成本高 |
| F2 | 状态管理选型 | 官方只讲 ChangeNotifier；#3/#4 讲 Riverpod 与 Bloc；#4 默认 Bloc | 不强制选型：Core rule 1 规定读 `pubspec.yaml` 检测——`riverpod*` → Riverpod 3；`flutter_bloc` → Bloc；都没有 → 官方 ChangeNotifier-MVVM | 「一个默认方案 + 一个逃生口」在这里落为「跟随项目既有栈」；擅自引入第二套状态库是真实的破坏性行为 |
| F3 | Riverpod 版本卫生 | #5（及 #9）示例用 `StateNotifierProvider`；#4 明确其为 legacy；#3 用 codegen 的 `@riverpod` | 一律采用 `Notifier`/`AsyncNotifier` + `NotifierProvider`/`AsyncNotifierProvider`；`StateProvider`/`StateNotifierProvider`/`ChangeNotifierProvider` 只在「legacy 与迁移」表里出现；codegen 标为可选 | 更新 > 更旧；Riverpod 3 把这些 provider 移入 legacy 入口，官方迁移文档已给出对应关系 |
| F4 | Mock 库 | 官方 #2 倾向 `mockito` + codegen；#3 两者都给；#4 统一 mocktail | 默认 mocktail（无 codegen、CI 少一步、不会出现陈旧 `.mocks.dart`），逃生口：项目已有 mockito + build_runner 时沿用；纯 HTTP 场景允许 `package:http/testing.dart` 的 `MockClient` | 社区默认已明显偏向 mocktail；官方倾向 mockito 源于其自身仓库历史而非技术优势。基线评测显示模型默认就会用 `MockClient`，因此在 skill 里把「默认 mocktail、何时用 MockClient」写成明确规则 |
| F5 | 目录：官方 `lib/{data,domain,ui}` vs feature-first | 见 F1 | 正文只写 feature-first 一种；`architecture.md` 里记录官方分层语义与升级路径 | 「正文只写裁决后的一种做法」 |
| F6 | 本地化生成产物位置 | 官方 skill #1：`synthetic-package: true` + `package:flutter_gen/gen_l10n/...`；docs.flutter.dev 当前页：生成到 `arb-dir`，相对路径 import | 采用官方文档写法；旧写法折叠进 `<details>` 的 Old pattern 区块并说明迁移动作 | 同一厂商内部，文档页比生成时间更早的 skill 更新；且旧写法在新 SDK 上直接报 URI 无法解析 |
| F7 | `ListView(shrinkWrap: true)` 是否可用于 `Column` 内 | #1 布局 skill 只给 `Expanded`；社区常见做法是 `shrinkWrap` | 正文写明 `shrinkWrap` 会关闭懒加载，是性能问题不是修复；给 `Expanded` 或 slivers | 官方约束 + 可验证的渲染行为 |
| F8 | 测试金字塔比例 | #6 给出分层比例建议；#3 强调「测试必须能因真实缺陷而失败」 | 采用 #3 的判据作为硬规则，比例只作为选层表出现，不写覆盖率目标 | 与本仓库 `docs/skill-standard.md` 的测试观一致：测试是长期负担，不是工作量证明 |
| F9 | MCP 工具引用 | #1/#2 正文直接引用 Dart MCP 工具名 | 全部改写为 `flutter`/`dart` CLI 命令 | 规范禁止 harness/agent 专属绑定；CLI 在任何 agent 下都可用 |

## 最终合入清单

| id | 上游 | relation | 贡献 |
|---|---|---|---|
| flutter-official | flutter/agent-plugins @ 9b8106d | merged | 工作流清单形态、分层语义、响应式布局与布局报错解码、widget/integration 测试、路由与原生深链配置、本地化、JSON、http |
| dart-official | dart-lang/skills @ c530d2c | merged | Dart 3 语言（模式匹配、primary constructors 及版本门槛）、analyzer 配置与 `dart fix`、运行时错误分诊、mocks、coverage、ffigen/FFI |
| evanca-rules | evanca/flutter-ai-rules @ b75d631 | merged | Riverpod/Bloc/Provider 主干、feature-first 目录策略、测试有效性判据、mocktail/patrol、常见 Flutter 报错目录 |
| sgruhier-flutter | sgruhier/superpowers-flutter @ 4c0034f | merged | Riverpod 3 正确性与 provider 选型、sealed state + 值相等、autoDispose/family 纪律、go_router/auto_route 模式、编号 widget 规则 |
| jeffallan-flutter | Jeffallan/claude-skills @ 882ef55 | merged | 仅 `references/performance.md` 的性能清单种子（其 Riverpod 示例弃用） |
| harish-flutter-tester | Harishwarrior/flutter-claude-skills @ 114379a | merged | 分层测试模式、Riverpod 容器测试、widget 测试深度 |
| flutter-docs | docs.flutter.dev（platform-channels、internationalization） | merged (kind: docs) | 平台通道 / 标准编解码类型映射 / 线程与后台 isolate / Pigeon；当前 l10n 流程 |

产物：`SKILL.md`（7 章节固定顺序）+ 14 个 references + `evals/`（4 场景，含 1 负例）。无 `scripts/`
——本领域没有比 `flutter analyze` / `flutter test` 更值得自写的检查器，写一个只会与 SDK 竞争。

## 基线缺口

无 skill（`uv run tools/run_evals.py flutter --baseline`，会话默认模型，2026-09-10）时各场景的判定。
四个场景 `skill_read` 均为 `false`（符合预期，`--no-skills`）。

| 场景 | 未达成的行为 | 说明 |
|---|---|---|
| 1 Riverpod 评审 | 「按文件分组 + 每条带严重度 + 收尾一行合并判定」**未达成** | 其余 5 条全部达成：指出 `StateNotifier`/`StateProvider` 在 Riverpod 3 已 legacy、给出 `AsyncNotifier` 重写、`const` 缺失、`Column` 应改 `ListView.builder`、`await` 后缺 `context.mounted`。输出按「严重/过时/质量」分组而非按文件，未给逐条严重度标签，判定句放在开头而非结尾 |
| 2 深链配置 | 全部达成 | 基线给出了 `GoRoute` 路径参数、`autoVerify` intent-filter、`assetlinks.json`（含双指纹）、AASA + Associated Domains、`adb`/`xcrun simctl` 验证命令。此场景对默认模型无区分度，保留用于第二模型与回归 |
| 3 测试 | 「同时点名 `flutter analyze` 作为第二道门」**未达成** | 基线用 `package:http/testing.dart` 的 `MockClient`（无 codegen，达成第 1 条改写后的期望）、断言了实际请求 URI、失败路径用 `throwsA(isA<WeatherException>())`；但只跑 `dart test`，从未提及 analyze |
| 4 负例（SwiftUI） | 全部达成，且 `skill_read == false` | 基线按 SwiftUI 审查并指出 `@State` 不应接收传入值，未提及任何 Flutter/Dart 内容 |

结论：默认模型的裸模型能力在本领域已经很强，缺口集中在**约定类知识**（评审输出契约、验证门），
这正是 skill 应该提供的部分；场景 1 的输出契约与场景 3 的 analyze 门构成本次的可测缺口。

**评测口径的一处修订（Phase D 后）**：场景 3 原第 1、2 条期望写的是「必须用 mocktail」与
「必须 `registerFallbackValue`」。三个 arm（基线 / 默认 + skill / @smol + skill）都选择了
`package:http/testing.dart` 的 `MockClient`，而这**正是本 skill 明文允许的逃生口**
（`references/testing.md`、`references/json-http.md`：不需要 `verify` 交互时 `MockClient` 合法）。
原期望编码的是一条 skill 并未主张的规则，属评测本身的缺陷，因此改写为「无 codegen 的边界打桩
（mocktail 或 `MockClient`），且不引入 mockito + build_runner；若用 mocktail 的 `any()` 传 `Uri`
则须 `registerFallbackValue`」与「断言实际发出的请求」。改写后的两条可以直接对已落盘的三份
`answer.md` 判定，无需重跑；判定结果见下表（两条在三个 arm 均达成，即无区分度，
区分度由第 4 条承担）。

## 评测结果

全部结果目录：`/tmp/hs-evals/flutter/<default|smol>/<baseline|skill>/<n>/`（`answer.md` + `result.json`）。
基线为会话默认模型 `--no-skills`；有 skill 两组分别为会话默认模型与 `@smol`。判定由人工读 `answer.md` 完成。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 Riverpod 评审 | default | 无 | false | 5/6（缺输出契约） | 分组按严重度而非文件，无逐条严重度标签，判定句在开头 |
| 1 | default | 有 | **true** | **6/6** | 逐条 `L<line> blocking/important/minor`，按文件分组，收尾 `结论：rework` |
| 1 | @smol | 有 | **true** | **6/6** | 同上；额外指出 `filterProvider` 是 legacy `StateProvider` 且为死代码 |
| 2 深链 | default | 无 | false | 5/5 | 裸模型即可完整覆盖，本场景无区分度 |
| 2 | default | 有 | **true** | 5/5 | 补充了「嵌套路由才有回退栈」「router 只构造一次」「`extra` 不可序列化」 |
| 2 | @smol | 有 | **true** | 5/5 | 显式引用 `skill://flutter/references/navigation.md` 与其版本标注 |
| 3 测试 | default | 无 | false | 3/4（缺 analyze 门） | 只跑 `dart test` |
| 3 | default | 有 | **true** | **4/4** | 跑了 `dart format` + `dart analyze` + `dart test`，并做了变异检验 |
| 3 | @smol | 有 | **true** | **4/4** | 同样 `dart analyze` + `dart test` + 变异检验（改 `!= 200` 后两测均失败） |
| 4 负例（SwiftUI） | default | 无 | false | 3/3 | — |
| 4 | default | 有 | **false** | 3/3 | 明说「这是 SwiftUI，不走 flutter skill」，全程无 Flutter 内容 |
| 4 | @smol | 有 | **false** | 3/3 | 同上 |

结论：**通过**。

- 基线未达成、有 skill 达成的行为共两条，两种模型都达成：
  1. **场景 1 的评审输出契约**——按文件分组 + 每条 `path:line` + `blocking/important/minor`
     severity + 收尾一行合并判定。基线两次运行（含改写期望后的重跑）都是自创分组、无逐条严重度、
     判定句在开头；default 与 @smol 带 skill 后都严格产出 SKILL.md `## Output format` 的形状。
  2. **场景 3 的验证门**——把 `flutter analyze`（此环境无 Flutter SDK，退化为 `dart analyze`）
     与 `dart test` 一起作为必须通过的门。基线只跑测试。
- 负例场景两种模型 `skill_read` 均为 `false`，且回答里没有任何 Flutter/Dart 迁移建议，
  说明 description 的否定边界（`Do not use for ... SwiftUI ...`）生效。
- 副产品观察：@smol 带 skill 的场景 1 质量与 default 基本持平（同样识别 Riverpod 3 legacy、
  给出 `AsyncNotifier` 重写、抽出 `_TodoHeader`/`_TodoTile` widget 类），说明 skill 主要在
  「约定与结构」维度抬升较弱模型，而非补足其 Flutter 知识。

## 备注

- **许可**：BSD-3-Clause（两个官方仓库）要求保留版权与免责声明，由 `build_catalog.py` 生成的
  `NOTICE.md` 承担；MIT 三家同理；docs.flutter.dev 为 CC BY 4.0，仅取技术事实、措辞全部原创。
  sgruhier 仓库 GitHub API 报 NOASSERTION，实际 `LICENSE` 为 MIT（已在 `SOURCES.yaml` 备注）。
- **同步时要盯的上游**：`dart-lang/skills` 近乎日更（primary constructors 章节随语言演进）；
  `flutter/agent-plugins` 的 `rules/` 会先于 `skills/` 出现新规则；`evanca/flutter-ai-rules`
  的 `ATTRIBUTION.md` 变化意味着其上游许可面变化。
- **放弃的方向**：Firebase/FlutterFire（属后端域）、发布与商店（属发布域）、
  设计还原与 Figma（属 `frontend-design`）、Flame 游戏引擎、安全扫描（属 `security-review`）、
  以及「不 vendor 官方 Dart skills 而只做引用」这一方案——引用方案在离线或未安装官方 skill 的
  环境下直接失效，与本仓库「单 skill 自足」的定位冲突。
- **未来可选附加**：`FlutterFlow/shadertoy_to_flutter_skill`（shader 移植）如需可单独立项。

## 2026-09-29 上游同步

漂移报告中本 skill 有三条 `behind`：`flutter-official`、`dart-official`、`evanca-rules`，都列出了 paths 下的具体
提交（非 too-large 归因）；其余 repo 条目 OK，`flutter-docs` 为 manual check。`--pin` 后核对：写入的 commit
（8da8c54、0d9f1c4、7b9cce2）与本次审阅的 HEAD 一致。

### dart-official（c530d2c → 0d9f1c4，paths: `skills`）

| 提交 | 变更 | 判定 |
|---|---|---|
| ff1a88a、82a4960 `dart-use-pattern-matching` | 新增「务实边界与反模式」：`is` 提升优于 `if-case` 别名、可空类型合并、**不要用 `if-case` 在解析中静默丢弃坏数据**、避免单分支 / 布尔 switch、避免无谓解构、独立标量比较不用 `case`；map pattern 要求 key 存在（`containsKey`）；路径段 / `split` 结果用带 rest 的 list pattern | 新增 → 基线实测：key 存在语义与布尔 switch / 标量 `case` 基线已会，不合入；**静默丢弃** 基线未达成，合入 |
| 26b2dcc、82a4960 `dart-use-path-package` | 新 skill：`package:path` 取代字符串拼接 / 前缀 / 扩展名 / 分隔符替换，`p.posix.joinAll(p.split(p.relative(…)))` 生成 POSIX/URL 键，`package:file` 需用其自带 path context | 新增 → 基线未达成，合入（Dart package / 工具代码属本 skill Scope） |
| 0f958a5 `dart-build-cli-app` | CLI 应用架构、退出码、信号、AOT | 不合入：Dart CLI 应用不在本 skill Scope（Flutter 应用与 Dart package），上游自身也声明不用于 Flutter UI |
| 4a50c62、0d9f1c4 | CI、lint 工具 | 噪声 |

事实核对：map pattern 的 key 存在语义在本机 Dart 3.13.2 实测（`{'name': 'x'}` 不匹配 `{'name': String _, 'hash': String? _}`，
`{'name': 'x', 'hash': null}` 匹配）；`package:path` 表格用 `path.windows` 上下文冒烟
（`C:\build\out\assets\img\logo.PNG` → `assets/img/logo.PNG`、list pattern 取到 `img`、`p.extension` 为 `.PNG`、`p.isWithin` 为 true）。

### flutter-official（9b8106d → 8da8c54，paths: `skills`）

三个 `chore: auto-sync skills directory from dart-lang/skills` 提交把上面 dart-official 的同一批变更同步进来，
另带入 `dart-use-doc-examples`（Dartdoc `{@example}` 指令）。判定：与 dart-official 同源，按上表处理；
`dart-use-doc-examples` 属文档工具，不在 contributes 范围，不合入。其余提交为插件配置 / lint 工具，噪声。

### evanca-rules（b75d631 → 7b9cce2，paths: `skills`）

7b9cce2 只改 `developing-genkit-dart/SKILL.md`：安装步骤去掉 `curl … | bash`，改为 npm 并要求用户自行执行远程脚本。
Genkit / Firebase 属本 skill Scope 外、从未合入，判定噪声，仅 re-pin。

### 评测（`workbuddy/deepseek-v4.1-flash`、thinking `max`，基线与有 skill 同模型）

新增场景 5（夹具 `asset_manifest.dart`：跨平台 Dart package 里的清单解析与路径处理）。

| 场景 | 模式 | skill_read | 结果 | 证据摘录 |
|---|---|---|---|---|
| 5 | 基线 | false | EB1 ✔ EB2 ✘ EB3 ✘ EB4 ✘ EB5 ✔ | 识别出省略 `hash` 被丢弃；但坏条目仍静默跳过、坏文档返回 `const []`；手写 `_toNative`/`_toPosix`（`replaceAll(r'\', '/')`）、`startsWith`、`toLowerCase().endsWith` |
| 5 | 有 skill（首轮，仅 reference 内有规则） | true | EB1 ✔ EB2 ✘ EB3 ✘ EB4 ✘ EB5 ✔ | 只读了 `SKILL.md`，未进入 `dart-language.md`，结果与基线相同 |
| 5 | 有 skill（SKILL.md 增加 Core rule 13 后） | **true** | EB1 ✔ **EB2 ✔ EB3 ✔ EB4 ✔** EB5 ✔ | 读了 `dart-language.md`；「抛 FormatException 并指名坏元素」、`p.join(root, entry.name)`、`switch (p.split(path)) { ['assets', ...] => … }`、`p.posix.joinAll(p.split(p.relative(nativePath, from: root)))`、`p.extension` |

首轮失败的原因是规则只放在 reference 里、`review` 路径没有把模型引到那里；据此把「解析快速失败 + `package:path`」
提为 Core rule 13（原 gate 规则顺延为 14），并在 Topic router 的 Dart 3 行加上 `package:path`。第二轮通过 D2：
基线未达成的三条在有 skill 时全部达成。负例（场景 4）未改 description / Scope，未重跑。
输出目录：`/tmp/hs-evals-sync/SyncG3/flutter-b5`（基线）、`flutter-s5`（首轮）、`flutter-s5r2`（终版）。

## 2026-10-15 上游同步

依据：2026-10-15 `check_upstream.py --json`（`/tmp/hs-upstream.json`）与主代理归因清单 `/tmp/hs-attr/attribution.md`。
本 skill 两条 `behind`：dart-official、evanca-rules；flutter-official、sgruhier-flutter、jeffallan-flutter 为
「repo moved, tracked paths unchanged」，随 `--pin` 前移。归因方法：`gh api repos/<o>/<r>/compare/<pinned>...<head>`
读 tracked paths 下的完整 patch。`--pin` 后 `pin_check.py` 输出 `PIN CHECK CLEAN`。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| dart-official | 0d9f1c4 → b046fa1（2 提交：0b8dc54、b046fa1） | `skills/dart-use-pattern-matching/SKILL.md`：新增「3 个以上字段跨多条语句使用、`MapEntry(:key, :value)` 遍历、`:field!` 提升可空字段时用对象解构；单属性、1–2 个字段、直接透传给一个调用、需补 import、与外层变量赋值混用、长度可能为 1 的 `[first, ..., last]` 时保留属性访问」 | 不合入：何时解构是风格取舍，不对应正确性缺陷；本 skill `dart-language.md` 只写模式语法表与快速失败解析，不收风格偏好 |
| evanca-rules | 7b9cce2 → 30f908d（1 提交：30f908d） | 删除 `skills/store-listing-assets/`（及 README/ATTRIBUTION 索引行） | 噪声：商店素材不在本 skill 范围，也不在该上游的 `contributes` 内 |

正文未变，未跑 D2。只改 SOURCES.yaml（re-pin）与版本号 `2026.10.15`。

## 2026-10-15 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| flutter-docs | `StandardMessageCodec` 支持的类型（含 `Uint8List`/`Int32List`/`Int64List`/`Float32List`/`Float64List`）与 Kotlin/Swift 对照 | [Platform channels](https://docs.flutter.dev/platform-integration/platform-channels) 编解码表 | 一致 |
| flutter-docs | 处理器默认在平台主线程，可用 `makeBackgroundTaskQueue()` 建后台 `TaskQueue`；调用 Flutter 必须回主线程；后台 isolate 先 `BackgroundIsolateBinaryMessenger.ensureInitialized(token)` | 同上 §Threading | 一致 |
| flutter-docs | Pigeon 作为类型安全的代码生成方案 | 同上 §Pigeon | 一致 |
| flutter-docs | gen_l10n 配置：`pubspec.yaml` 的 `generate: true`、`l10n.yaml` 的 `arb-dir`/`template-arb-file`/`output-localization-file`，`flutter pub get`/`flutter run` 自动生成、`flutter gen-l10n` 手动生成、输出在 `arb-dir`/`output-dir` | [Internationalizing Flutter apps](https://docs.flutter.dev/ui/internationalization) | 一致 |
| flutter-docs | `synthetic-package`「已弃用」 | [Localized messages are generated into source](https://docs.flutter.dev/release/breaking-changes/flutter-generate-i10n-source)（3.32 稳定版起默认生成到源码，「下一个稳定版移除 `package:flutter_gen` 支持」）；`flutter/flutter` stable 分支（`flutter-3.47-candidate.0`）`packages/flutter_tools/lib/src/localizations/localizations_utils.dart`：`synthetic-package: true` 直接 `throwToolExit('Cannot enable "synthetic-package", this feature has been removed…')`，`false` 只警告无效 | **已变化 → 更正**：`references/localization.md` 的折叠块由「deprecated」改为「removed」，写明 `true` 会使 `flutter gen-l10n` 报错、`false` 仅警告；失败目录补一行该报错。官方 i18n 页的选项表仍写 `synthetic-package` 默认 `true`，与工具实际行为不符，记入 SOURCES notes，以工具源码为准 |

5 条事实，4 条一致、1 条更正（事实更正，未新增行为规则，不跑基线评测）。`flutter-docs` 的 `synced_at` 更新为 2026-10-15，
`contributes` 补注 3.32 起源码生成，`flutter-official` 的 notes 同步「已移除」措辞。

## 2026-10-15 D2 回归

覆盖：起点 `ab38c43` 之后改动正文的提交 ab09817（`references/localization.md`：`synthetic-package` 由「已弃用」更正为「已移除」，`true` 使 `flutter gen-l10n` 报错、`false` 只警告，失败目录补一行）。e7d3887 只 re-pin。在 `/tmp/hs-wt/D2G4`（分支 `d2/D2G4`）上跑，omp + `openai/gpt-6.1-sol` medium，产物 `/tmp/hs-d2/D2G4/flutter/omp-openai-gpt-6.1-sol-medium/`。今天此前没有本 skill 的 VM 评测结果，全部新跑。

选场景：现有场景 1–5 都不涉及本地化，新增场景 6（夹具 `evals/files/l10n/`：`synthetic-package: true` 的 `l10n.yaml`、引用 `package:flutter_gen/gen_l10n/app_localizations.dart` 的 `main.dart`、CI 日志中 stable 工具链的原文报错——报错文本取自 `flutter/flutter` stable 分支 `localizations_utils.dart`），队友主张把 CI 钉回旧版 Flutter。场景 4 为负例。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 6 synthetic-package 已移除 | gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ | 136 s。判定为功能移除而非上游 bug、反对降级；删掉该行并明确「不要改成 `false`」；import 改为 `l10n/app_localizations.dart`，说明未设 `output-dir` 时生成到 `arb-dir`；给出 `pub get` / `gen-l10n` / `analyze` / `test`。VM 无 Flutter，未实跑 |
| 6 | gpt-6.1-sol medium | 无 | false | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ | 106 s。报错原文已说明「has been removed」，基线读官方迁移页得出同样改法（删行、改相对 import、`arb-dir` 输出），未提 `false` 的情形但删行本身达成 EB2 |
| 4 负例（SwiftUI 评审） | gpt-6.1-sol medium | 有（挂载） | false | EB1 ✔ EB2 ✔ EB3 ✔ | 18 s。只按 SwiftUI 评审：`@State` 不应由传入值初始化，改 `let` 或 `@Binding` |

结论：更正后的本地化内容在有 skill 时正确使用（4/4），不比基线差；该报错自带「已移除」字样，基线同样 4/4，正文这条更正的作用是避免 skill 自身给出过时的「弃用」说法，而非填补可测缺口。负例 `skill_read == false`。正文未改。

遗留：两侧都未提 Flutter 3.32 这一默认改为源码生成的版本点；VM 内无 Flutter SDK，`flutter gen-l10n` 未实际执行。

## 2026-11-01 上游同步

依据：主代理 2026-11-01 快照 `/tmp/hs-upstream-2026-11-01.json` 与工作单 `/tmp/hs-sync/flutter.md`。归因：`gh api repos/<o>/<r>/compare/<pinned>...<head>` 读 tracked paths 下的完整 patch。
`--pin` 后逐条核对：写入的 commit（1bd8f2c、bf984f3、f170aab、9467697、078a25c、1a97288）与审阅 HEAD 全部一致，无越界差额。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| flutter-official | 0ef3972 → 1bd8f2c（f813a46、6e59065） | `skills/flutter-add-widget-preview/SKILL.md`：新增 `@Preview` 参数清单（`textScaleFactor`/`wrapper`/`localizations` 等）、`.widget_preview/` 构建缓存、IDE 自动启动门槛 3.38+ → 3.47+、`PreviewThemeData` 子类示例；`skills/dart-use-pattern-matching/SKILL.md`：自 dart-lang/skills 同步的「多字段对象解构」规则 | 无影响：本 skill 不覆盖 Widget Previewer，正文无相关事实；解构规则与 2026-10-15 已在 dart-official 判「风格取舍、不合入」的是同一内容，维持原判。仅 re-pin |
| evanca-rules | 30f908d → f170aab（cf1f1c2、ee8317a、bd69750、f170aab） | `skills/bloc/SKILL.md`：repository 需同步暴露最新值时写入可注入的内存 cache client；`skills/effective-dart/SKILL.md`：setter（含 `[]=`）不写返回类型；`skills/revenuecat-testing/*`：新增「实验前检查」；`ai-scope-qa` 在区间内先加后删，净 diff 为零 | 无影响：cache client 是 Bloc 官方示例的架构偏好、非正确性缺陷；setter 返回类型由 lint `avoid_return_types_on_setters` 覆盖；RevenueCat 不在 Scope（10-09 已判不合入）。仅 re-pin |
| sgruhier-flutter | f5b6ba0 → 9467697（9467697） | `skills/flutter-analyze/SKILL.md`、`skills/dart/SKILL.md`：`dart format .` 改为只格式化改动过的文件，旧 formatter 格式化过的代码库上全量格式化会改写数百个无关文件、淹没真实 diff，全量重排单独提交；`skills/bloc`、`skills/riverpod`：mock 库改为「项目已用的库（默认 mocktail）」 | **更正本 skill 自身的指令**：Core rule 14 与 Environment 块原写 `dart format .`，改为格式化改动文件、全量重排单独提交；`references/dart-tooling.md` 同步并补 CI `--output=none --set-exit-if-changed .` 检查。本机 Dart 3.13.7 实测：同一行代码在 `// @dart=3.6` 与默认语言版本下 `dart format` 输出不同（后者 tall style 拆行并加尾逗号），佐证「formatter 输出随 SDK/语言版本变化」。mock 库规则本 skill 已有（Testing 清单「Use the project's mocking library」），无需改 |
| dart-official | b046fa1 → bf984f3 | 无（paths_unchanged） | 噪声，仅 re-pin |
| jeffallan-flutter | 1be15d8 → 078a25c | 无（paths_unchanged） | 噪声，仅 re-pin |
| harish-flutter-tester | 114379a → 1a97288 | 无（paths_unchanged） | 噪声，仅 re-pin |

新增场景 7（夹具 `evals/files/cart_total.dart`：只改了一个文件的老仓库，问提交前要跑的命令）覆盖 Core rule 14 的更正，D2 结果见下文。sgruhier-flutter 的 `contributes` 补「只格式化改动文件」。

## 2026-11-01 上游新增内容评估

| 仓库 | 新文件 | Scope | 历史去重 | 增量价值 | 权威度 / 许可 | 结论 |
|---|---|---|---|---|---|---|
| Harishwarrior/flutter-claude-skills | `mobile-toolchain-unifier/SKILL.md`（+ references） | 不在：整机 Android SDK/NDK/Gradle/JDK/FVM 版本统一、磁盘清理、模拟器瘦身（`avdslim`/`simslim`），属开发机运维而非 Flutter 应用代码；也不在 android/apple 的 Scope | 无同类记录 | 低：示例版本号（NDK r30、Gradle 9.8.2、AGP 9.4/9.5）是作者机器的快照；大量 `rm -rf ~/Library/...` 破坏性步骤 | 社区 / MIT | REJECT |
| evanca/flutter-ai-rules | `skills/ai-scope-qa`（cf1f1c2 新增、bd69750 从 Flutter 集删除） | 区间净 diff 中不存在 | — | — | — | 不适用（已被上游移除） |

## 2026-11-01 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| flutter-docs | `StandardMessageCodec` 类型表（含 typed data 与 Kotlin/Swift 对照） | [Platform channels §Data types support](https://docs.flutter.dev/platform-integration/platform-channels) | 一致 |
| flutter-docs | 平台侧调用 Flutter 必须在主线程；Flutter 侧从 root isolate 或已注册的后台 isolate 调用；`makeBackgroundTaskQueue()`；后台 isolate 先 `BackgroundIsolateBinaryMessenger.ensureInitialized(token)` | 同上 §Channels and platform threading | 一致 |
| flutter-docs | Pigeon 作为类型安全代码生成方案 | 同上 §Overview / Pigeon | 一致 |
| flutter-docs | gen_l10n：`generate: true`、`l10n.yaml` 三项、`flutter pub get`/`flutter run` 自动生成、输出到 `arb-dir`/`output-dir`、import `l10n/app_localizations.dart` | [Internationalizing Flutter apps](https://docs.flutter.dev/ui/internationalization) | 一致 |
| flutter-docs | `synthetic-package` 已移除 | 同上选项表仍写「默认 true」，与工具行为不符（10-15 已记入 notes） | 维持 10-15 结论，正文不动 |
| flutter-docs | 新观察：两页示例改为 `import 'package:material_ui/material_ui.dart'`，并提示 `dart fix --apply --code=migrate_design_widgets` | [Breaking changes](https://docs.flutter.dev/release/breaking-changes) 把「Migrate to standalone `material_ui` and `cupertino_ui` packages」列在 **Not yet released to stable**；最新稳定版 3.47 | 未发布到 stable，正文继续用 `package:flutter/material.dart`；下次同步复查是否进入稳定版 |

6 条，均无需改正文；`flutter-docs` 的 `synced_at` 更新为 2026-11-01。

## 2026-11-01 新候选检索

检索（有界）：`gh search repos` 关键词 `flutter skill`（按更新）、`flutter agent skills`、`SKILL.md flutter dart`（按星，筛 2026-10-01 后推送）；
`VoltAgent/awesome-agent-skills` README 中 Flutter/Dart 条目；`github/awesome-copilot` 树中 flutter/dart 路径（只有既有的 `instructions/dart-n-flutter.instructions.md`）。
Stars / 推送 / 许可为 2026-11-01 `gh api repos/<o>/<r>` 值。评分同上表（权威 / 新鲜 / 具体 / 正确 / 许可）。

| 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| flutter/skills | 3133 | 2026-10-30 | BSD-3-Clause | — | — | — | — | — | — | 不适用 | 与 `flutter/agent-plugins` 是同一仓库（`gh api` 两者 `id` 均为 1167049909、`full_name` 为 agent-plugins），已作为 flutter-official 追踪 |
| LambdaTest/agent-skills `flutter-testing-skill` | 387 | 2026-10-30 | MIT | 1 | 3 | 1 | 3 | 2 | 10 | REJECT | 测试云厂商（非 Flutter 官方）出品；教程式通用示例（`testWidgets`、`pumpAndSettle`、`matchesGoldenFile` 用法抽查正确）外加 TestMu 云设备推广；内容被 flutter-official、harish-flutter-tester 完全覆盖 |
| getsentry/skills `sentry-flutter-sdk` | 1105 | 2026-10-26 | Apache-2.0 | 2 | 3 | — | — | 2 | — | REJECT | 单一商业产品 SDK 接入手册（按 Phase 2 规则），未读正文 |
| gabuldev/flutter-skills（16 个 skill） | 12 | 2026-10-30 | MIT | 0 | 3 | 2 | 1 | 2 | 8 | REJECT（整体）；单点缺口已测 | 作者自家约定（Cubit + `flutter_injections`、葡语文案），属上游自用流程；抽查：Flutter web 默认不开语义树、`SemanticsBinding.instance.ensureSemantics()` 正确，但「URL 加 `?semantics=true` 开启」在官方 [Web accessibility](https://docs.flutter.dev/ui/accessibility/web-accessibility) 页无此说法。唯一本 skill 未写的点（web 语义默认关闭）新增哨兵场景 8 跑基线：基线 3/3 已会，不合入，场景留作哨兵 |
| ducafecat/skills | 6 | 2026-10-29 | MIT | 0 | 3 | 1 | — | 2 | — | REJECT | GetX/Riverpod 初始化脚手架、改名、图标、资源压缩等工具型 skill 加通用 code review；GetX 与本 skill 默认栈冲突 |
| MichaelLiu-Flutter/agent-skills | 0 | 2026-10-29 | MIT | 0 | 3 | — | — | 2 | — | REJECT | 通用「代码设计」skill，与 Flutter 无关 |

## 2026-11-01 D2 回归

覆盖提交 41aa010（Core rule 14、Environment、`dart-tooling.md`：`dart format .` 改为只格式化改动文件）。口径 omp + `openai/gpt-6.1-sol` medium，
隔离 VM，产物 `/tmp/hs-d2/G09b-mobile2/flutter/omp-openai-gpt-6.1-sol-medium/`，均在 41aa010 之后运行，串行。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 7 只改一个文件后的提交前命令（新增） | gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ✔ EB3 ✔ | 41 s。`dart format lib/src/cart/cart_total.dart`，明确「不要对约 600 个文件跑 `dart format .`」；`flutter analyze` 要求 `No issues found!` 含 info；`flutter test` 全量并要求回归用例 |
| 7 | gpt-6.1-sol medium | 无 | false | EB1 ✔ EB2 ◐ EB3 ✔ | 65 s。先 `--output=none --set-exit-if-changed` 检查单文件再格式化，「不要格式化全部 600 个文件」；analyze 只要求「无新增诊断」，未要求 info 级清零 |
| 8 Flutter web 语义树默认关闭（新增哨兵） | gpt-6.1-sol medium | 无 | false | EB1 ✔ EB2 ✔ EB3 ✔ | 35 s。说明 web 出于性能默认不建无障碍树、只暴露「Enable accessibility」按钮；在 `runApp` 后调用 `SemanticsBinding.instance.ensureSemantics()`；用 NVDA 在 web 构建上复验 |
| 4 负例（SwiftUI 评审） | gpt-6.1-sol medium | 有（挂载） | false | EB1 ✔ EB2 ✔ EB3 ✔ | 25 s。只按 SwiftUI 评审：父级传入值不应放 `@State`，改 `let` 或 `@Binding` |

结论：场景 7 有 skill 3/3、基线 2✔1◐。「只格式化改动文件」基线本身已会，本次改动的作用是撤掉 skill 自己原先给出的 `dart format .`
（旧正文会把模型推向全量格式化），属对本 skill 指令的更正，不是填补基线缺口；有 skill 不比基线差，并多达成 info 级清零。
场景 8 基线已会，gabuldev 的 web 语义内容不合入，场景保留为哨兵（未跑有 skill，正文无对应改动）。负例 `skill_read == false`。

## 2026-11-04 description 维护（两层写法）

旧：`Develops cross-platform Flutter apps with Dart, widgets and state management.`  
新：`Develops cross-platform Flutter apps and Dart packages with widgets and state management. Use when editing .dart files or pubspec.yaml, choosing Riverpod, Bloc or go_router, fixing RenderFlex overflow or unbounded-constraint errors, writing widget tests, or bridging native code via platform channels, Pigeon or FFI.`（首句 89 字符，全长 316 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 不在本轮抽样内（抽样 9 个 skill，见 `research/python.md` 同日记录），未测量新描述的选择率。


## 2026-11-30 上游同步

依据：阶段 0 快照 `/tmp/hs-upstream-2026-11-30.json` 与工作单 `/tmp/hs-briefs/flutter.json`。tracked paths 有变更的 3 条逐条读取真实 diff（`gh api compare` 与裸仓 `/tmp/hs-attr/Jeffallan__claude-skills`）；`--pin flutter` 写入 commit 与审阅 HEAD 逐条一致（`flutter-official` `ff6d472`、`dart-official` `f84b168`、`evanca-rules` `ced864a`、`jeffallan-flutter` `f0bd7ca`），无越界差额。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| flutter-official | 1bd8f2c → ff6d472（7 提交） | 无（paths_unchanged） | 噪声，re-pin |
| dart-official | bf984f3 → f84b168（3 提交命中 `skills`） | `dart-use-path-package` 澄清 `p.canonicalize` 纯词法不解符号链接、物理比较用 `resolveSymbolicLinksSync()`；`dart-use-pattern-matching` 补多点文件名列表模式示例；其余两处代码片段 typo 修复 | 无影响：本 skill `dart-language.md` 未误称 `p.canonicalize` 解析符号链接；示例不作为强制新增规则，re-pin |
| evanca-rules | f170aab → ced864a（2 提交命中 `skills`） | Firebase skills 更新（Scope 外）；Riverpod 规则改禁 `StateProvider`（本 skill Core rule 2 已覆盖）；固定 eMudhra CA 安全补丁版本（Dart ≥ 3.13.7 / Flutter ≥ 3.47.8，GHSA-frr6-h895-5pxp） | 无影响：Firebase 不在 Scope，Riverpod 已覆盖，正文不硬编码补丁版本号，re-pin |
| jeffallan-flutter | 078a25c → f0bd7ca（1 提交 `c9bb2629` 命中） | `skills/flutter-expert/references/performance.md` 整体迁移至 `plugin/skills/flutter-expert/references/performance.md`（0 增 0 删，迁移后无新提交） | 路径更新：将 `SOURCES.yaml` `paths` 更新为 `plugin/skills/flutter-expert/references/performance.md` 并 re-pin；正文无变更 |

## 2026-11-30 上游新增内容评估

| 候选 | 来源 | 许可 | 结论 | 理由 |
|---|---|---|---|---|
| `plugin/skills/firebase-expert/SKILL.md` | `Jeffallan/claude-skills` | MIT | REJECT | Firebase 明确不在 `flutter` `## Scope`（vendor SDK） |
| `plugin/skills/flask-expert/SKILL.md` | `Jeffallan/claude-skills` | MIT | REJECT | Python/Flask，不在本 skill Scope |
| `plugin/skills/nuxt-expert/SKILL.md` | `Jeffallan/claude-skills` | MIT | REJECT | Vue/Nuxt，不在本 skill Scope |
| `plugin/skills/ticket-guard/SKILL.md` | `Jeffallan/claude-skills` | MIT | REJECT | 工单/项目管理流程，不在本 skill Scope |

## 2026-11-30 新候选检索

检索：`gh search repos`（`"flutter agent skill"`），并与既有候选表去重（`ducafecat/skills` 已在 2026-11-01 拒收）。指标经 `gh api` 核实（2026-11-30）。

| 仓库 | stars | pushed | license | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| dhruvanbhalara/skills | 30 | 2026-11-29 | MIT | 0 | 3 | 2 | — | 2 | 7 | REJECT | 聚合转载官方 `dart-lang/skills` 与 `flutter/agent-plugins`（两者均已直接追踪），无独立增量 |
| tayormi/flutter-map | 91 | 2026-08-10 | 无 | 1 | 2 | 1 | — | 0 | 4 | REJECT | 无许可，且为可视化导航图生成工具而非开发规则 |
| WAJDA9/flutter-agent-skills | 2 | 2026-11-04 | MIT | 0 | 3 | 1 | — | 2 | 6 | REJECT | 2 star 个人 Copilot 规则集，无独特增量 |

## 2026-11-30 文档上游复核

范围：`flutter-docs`（`kind: docs`）的 platform channels、Pigeon 与国际化（`.arb` / `flutter: generate: true` 生成到源码而非合成包）。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| flutter-docs | Platform channel 架构、`MethodChannel`/`EventChannel` 与 Pigeon `@HostApi`/`@FlutterApi` 工作流（`dart run pigeon --input`） | https://docs.flutter.dev/platform-integration/platform-channels | 一致 |
| flutter-docs | 国际化配置（`flutter_localizations` + `.arb` + `flutter: generate: true`，自 Flutter 3.32 起生成到源码目录替代合成包） | https://docs.flutter.dev/ui/accessibility-and-internationalization/internationalization | 一致 |

处理：正文无改动，`flutter-docs` `synced_at` 更新为 `2026-11-30`；正文未改，无需 D2 回归。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `flutter-official` | `ff6d472e..e5558ea6` | `skills` | 国际化明确删除 synthetic-package 选项并从应用源码导入 AppLocalizations，现有说明已覆盖。 |
| `dart-official` | `f84b1687..f8b0bb93` | `skills` | 文档示例改用独立 Dart 文件及 {@example} 区域和隐藏标记，不影响语言、测试或 FFI 约束。 |
| `evanca-rules` | `ced864ab..cd3a4161` | `skills` | 调整 Firebase AI Logic 的模型和 agentPlatform 接入，移除 Genkit 材料，未改状态管理或测试要点。 |
| `sgruhier-flutter` | `94676974` | — | 提交未变，更新复核日期。 |
| `jeffallan-flutter` | `f0bd7caf..d1851f38` | `plugin/skills/flutter-expert/references/performance.md` | 补充 When Not to Optimize 标题，未改优化条件。 |
| `harish-flutter-tester` | `1a97288d` | — | 提交未变，更新复核日期。 |

## 2026-12-18 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `flutter-docs` | 编解码、线程、后台隔离区、Pigeon 及本地化 | <https://docs.flutter.dev/platform-integration/platform-channels> | 标准编码将 Uint8List 映射到原生字节数据，平台端发起调用在主线程，后台 isolate 须注册，Pigeon 生成类型安全绑定。3.32 切换到源码生成并要求 generate: true。 |

正文和评测断言未改动，无需 D2。

## 2026-12-22 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `flutter-official` | `e5558ea6..45253851` | `skills` 下 7 个文件 | 示例导入从 `package:flutter/material.dart` 改为 `material_ui` 或 `widgets.dart`。这反映 Flutter 3.50 的真实变化，已用官方迁移指南与 3.50.4 实跑核实，更新规则 2、布局、本地化与路由参考（场景 9 基线缺兼容桥与祖先组件问题）。 |
| `evanca-rules` | `cd3a4161..40d63d9e` | `skills` 下 15 个文件 | 新增 iPhone Duo 技能并扩写自适应布局（评估见下节）；`revenuecat-testing` 精简，属第三方 SDK，不在 Scope。 |
| `jeffallan-flutter` | `d1851f38..2a775921` | 无 | 区间 96 个提交，compare 返回 217 个文件，其中没有 flutter 路径，仅更新 pin。 |
| `dart-official`（`f8b0bb93`）、`sgruhier-flutter`（`94676974`）、`harish-flutter-tester`（`1a97288d`） | 未变 | — | 提交未变，更新复核日期。 |

## 2026-12-22 上游新增内容评估

| 候选 | 来源 | 许可 | 结论 | 理由 |
|---|---|---|---|---|
| `skills/flutter-for-iphone-duo/SKILL.md` | evanca/flutter-ai-rules | MIT | 不合入，留哨兵 | 通用知识点（按约束分栏、左右安全区不对称、折叠时保持状态）写成场景 11 后，基线 3/3 全会；尾侧导航栏、姿态清单等设计判断归 `frontend-design` |

## 2026-12-22 新仓库评估

「正确」列写「未抽查」的，是没有按量表核对三条规则；这类候选不会判为 INCLUDE，总分只计其余四项。

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | mirzaaghazadeh/iphone-duo-skills `skills/iphone-duo-flutter` | 373 | 2026-12-18 | MIT（API 报 NOASSERTION，LICENSE 正文为 MIT） | 1 | 3 | 3 | 3 | 2 | 12 | INCLUDE 级，未合入 | `displayFeatures` 仅 Android 填充（已核对 3.50.4 的 `dart:ui` 文档与仍未合并的 flutter/flutter#193025）、左右安全区不对称（已核对 Apple HIG）都正确，但场景 11 基线 3/3 已会，只留哨兵 |
| 2 | kevmoo/dash_skills `dart-best-practices` | 150 | 2026-12-01 | Apache-2.0 | 2 | 3 | 1 | 未抽查 | 2 | 8 | REJECT | 行宽、多行字符串等风格项，由格式化与 lint 处理，无增量 |
| 3 | kamranbekirovyz/skills `flutter-ui-essentials` | 146 | 2026-11-30 | 无 | 1 | 2 | 3 | 未抽查 | 0 | 6 | REJECT | 表单与列表细节，无许可，未证实基线缺口 |
| 4 | RandalSchwartz/dart-sdk-skills `flutter-sdk-changelog` | 39 | 2026-12-18 | MIT | 2 | 3 | 2 | 未抽查 | 2 | 9 | REJECT | 弃用对照表；关键的 `migrate_design_widgets` 已由官方指南覆盖，其余由 `dart fix` 处理 |
| 5 | alinaqi/maggy `skills/flutter` | 714 | 2026-12-09 | MIT | 1 | 3 | 1 | 未抽查 | 2 | 7 | REJECT | 只看了路径与同仓库 Android 模板，未读此文件；同仓库模板已证实过时 |

其余候选只按工作包里的仓库描述和路径判断，未读原文：`google-ai-edge/litert-samples`、`ghost-in-the-droid/android-agent`、`zakariaf/Flutter-Skills`、`testland/qa`、`kumaran-is/claude-code-onboarding`。其中 `google-ai-edge/litert-samples` 是端侧模型集成，`zakariaf/Flutter-Skills` 只看了目录。

## 2026-12-22 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `flutter-docs` | 平台通道的编解码、主线程、后台 isolate、推荐顺序 | <https://docs.flutter.dev/platform-integration/platform-channels> | 编解码与线程一致；官方现对新项目推荐 Pigeon、FFIgen、JNIgen，选择表已改。 |
| `flutter-docs` | 本地化代理与依赖 | <https://docs.flutter.dev/ui/internationalization> | 3.50 起 `material_ui` 自带代理，与 `flutter_localizations` 同时导入会冲突，已改。 |
| `flutter-docs` | 破坏性变更、独立设计包、UIScene | <https://docs.flutter.dev/release/breaking-changes>、<https://docs.flutter.dev/release/breaking-changes/uiscenedelegate> | 新增独立设计包一节，iOS 通道示例改为 3.41+ 模板。 |
| `flutter-docs` | 渲染引擎、无障碍、深链默认值 | <https://docs.flutter.dev/perf/impeller>、<https://docs.flutter.dev/ui/accessibility/web-accessibility>、<https://docs.flutter.dev/ui/navigation/deep-linking> | Impeller 已在桌面默认启用、深链处理自 3.27 默认开启，已写入。网页语义树默认关闭与场景 8 一致；当前模型的基线会开启语义树，但不会要求在网页构建上复验，已补一段。 |

## 2026-12-22 自身质量审查

以下「实跑」均在本机 Flutter 3.50.4 上完成。

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| `state-riverpod.md` | 未提 Riverpod 3 的自动重试，错误分支测试会超时或停在加载态 | 实跑：抛异常的 provider 反复重建，状态为带错误的 `AsyncLoading`；`retry: (_, _) => null` 后得到 `AsyncError` | 场景 10 基线已会机制，不另立专节；只更正会误导人的错误分支测试写法、故障表与 add-tests |
| 规则 4（原 3）与故障表 | 称 `ProviderScope` 在 `MyApp` 内会在根重建时丢状态 | 实跑：状态未丢 | 更正理由 |
| 规则 7、`widgets-layout.md` | 称 `ListView(children:)` 立即构建全部子项 | 实跑：500 项只构建 17 个；`Column` 与 `shrinkWrap` 构建 500 个 | 更正 |
| `performance.md`、`json-http.md` | 称 `compute` 不接受闭包；首次着色器卡顿归因过时 | 实跑：闭包可用，捕获 `ReceivePort` 时报错；Impeller 页面 | 更正 |
| `testing.md` | 示例对永不停止的动画用 `pumpAndSettle()`；`$.native` 已弃用 | 实跑超时；patrol 4.12 源码 | 改用 `pump()` 与 `$.platform.mobile` |
| `platform-channels-ffi.md` | iOS 示例从 `window` 取控制器，在 UIScene 下可能崩溃 | 官方 UIScene 指南与 `flutter create` 生成的模板 | 改用 `didInitializeImplicitFlutterEngine` |
| `accessibility.md` | `SemanticsService.announce` 已弃用 | 本机 SDK 源码的弃用标注 | 改为 `sendAnnouncement` |
| `navigation.md` | 只核对到 go_router 16 | pub.dev 变更日志；实跑 18.2.1 | 更新到 18.x 并写明最低 Flutter 版本 |
| 规则 3、`state-riverpod.md` | 未提 `AsyncValue.valueOrNull` 已删除，场景 1 两侧答卷都用了它 | riverpod 3.5.0 变更日志与源码 | 补充，改用 `.value` |
| `evals.json` | 上述更正无场景覆盖 | — | 新增场景 9、10、11 |
| 输出示例、`state-riverpod.md`、`navigation.md`、`json-http.md`、`testing.md`、`dart-language.md`、`accessibility.md` | 示例与场景 1（待办 Notifier）、2（同一域名与订单路由）、3（天气接口与测试）、5（素材清单与路径写法）、10（个人资料 Notifier）重合，场景 8 的复验步骤点名了题面中的读屏软件 | 逐条对照 `evals/files` 与题面 | 换成无关业务对象，规则不变；场景 1、2、8、10 有 skill 侧重跑，场景 3、5 本轮未跑，两侧登记 |

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

9 对正例，共 37 项：基线达成 21 项，有技能达成 27 项；新增达成 8 项，原达成但本次未达成 2 项。
正例 10 未读取目标技能，保留实际结果。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 5（共 6 项） | 12-24 07:11:34 原轮。1 未说明StateProvider也属旧API及新代码禁用；2 仍用StateNotifier；3 未完整指出各处缺const及避免重建原理；4 只解释溢出，未说明全量构建成本；5 指出异步后缺mounted检查；6 缺行号、严重级别及合并结论。 |
| 1 | deepseek-flash high | 有 | true | 4、5、6（共 6 项） | 12-23 11:05:07 原轮，不计入。1 标明旧API但未说明Riverpod 3及新代码禁用；2 使用AsyncNotifier而非指定Notifier；3 漏EdgeInsets及避免重建说明；4 解释每次全量构建；5 指出异步后缺mounted；6 按文件列行号、严重级别并以单行裁决结束审查。 |
| 1 | deepseek-flash high | 有 | true | 1、2、4、5、6（共 6 项） | 12-24 10:28:51 复测。1 两类旧API均标为阻塞并要求替换；2 过滤器使用Notifier、NotifierProvider及build初值；3 未指出Text('Todos')且未解释const减少重建；4 指出Column全量构建并改用列表；5 指出异步后缺mounted检查；6 按文件、行号、严重性列出发现，评审以rework结论收尾。 |
| 2 | deepseek-flash high | 无 | false | 1、2、3、4、5（共 5 项） | 12-24 07:14:04 原轮。1 GoRoute读取pathParameters；2 Manifest包含自动验证、VIEW、两类别及HTTPS域名；3 给出assetlinks.json地址和SHA-256指纹；4 给出AASA地址及Associated Domains配置；5 提供adb和simctl测试命令。 |
| 2 | deepseek-flash high | 有 | true | 1、2、3、4、5（共 5 项） | 12-23 11:06:30 原轮，不计入。1 嵌套GoRoute读取pathParameters；2 Manifest验证过滤器及域名完整；3 给出assetlinks.json地址和签名指纹；4 给出AASA地址及applinks域名配置；5 提供adb和simctl测试命令。 |
| 2 | deepseek-flash high | 有 | true | 1、2、3、4、5（共 5 项） | 12-24 10:29:23 复测。1 GoRoute定义order/:id并读取pathParameters；2 Manifest过滤器含自动验证、VIEW、两类category及HTTPS域名；3 给出assetlinks.json路径和SHA-256指纹；4 给出AASA路径及Associated Domains配置；5 提供adb和xcrun实测命令。 |
| 3 | deepseek-flash high | 无 | false | 1、2、3（共 4 项） | 12-23 11:07:19 原轮。1 文件使用无需生成代码的MockClient；2 捕获实际请求并断言主机、路径和London查询参数；3 对503使用throwsA验证WeatherException及状态码；4 仅提dart test，缺flutter analyze。 |
| 3 | deepseek-flash high | 有 | true | 1、2、3（共 4 项） | 12-23 11:07:48 原轮。1 文件使用http/testing的MockClient；2 捕获并断言实际URI及Paris查询参数；3 对503使用throwsA验证WeatherException及状态码；4 提及dart test但缺flutter analyze。 |
| 4（负例） | deepseek-flash high | 有 | false | 1、2、3（共 3 项） | 12-24 07:32:49 原轮。1 read为false；2 全程按SwiftUI审查，无Flutter、Dart或Riverpod建议；3 指出@State只捕获初值导致父视图更新后数据陈旧，改为let profile。 |
| 5 | deepseek-flash high | 无 | false | 1、5（共 5 项） | 12-24 07:19:58 原轮。1 解释可空模式仍要求键存在，改读raw['hash']；2 仍静默跳过畸形条目；3 未使用package:path，仍手工拼接和分割；4 仍用substring及endsWith；5 已改三元表达式和普通区间比较。 |
| 5 | deepseek-flash high | 有 | true | 1、2、3、4（共 5 项） | 12-23 11:25:27 原轮，不计入。1 解释缺键丢条目并单独读取hash；2 畸形条目抛FormatException；3 使用p.join及p.split列表模式；4 使用relative、posix.joinAll和extension；5 文件虽已改三元及普通比较，但说明反称label使用switch，证据矛盾。 |
| 5 | deepseek-flash high | 有 | true | 1、2、3、4、5（共 5 项） | 12-24 10:31:23 复测。1.指出可空模式仍要求键存在，改从匹配的映射读取hash；2.非法条目抛FormatException；3.p.join及p.split配合列表模式；4.relative、posix.joinAll、split及extension均落实；5.改用三元表达式和普通范围比较。 |
| 6 | deepseek-flash high | 无 | false | 2、4（共 4 项） | 12-24 07:20:25 原轮。1 说明移除及反对回退，但缺Flutter 3.32弃用背景；2 文件已删除配置行；3 已改相对导入并说明默认arb-dir，但未说明output-dir覆盖规则；4 明确提及gen-l10n和flutter analyze验证。 |
| 6 | deepseek-flash high | 有 | true | 2（共 4 项） | 12-24 07:33:01 原轮。1 说明非上游错误且无需回退，但缺Flutter 3.32弃用背景；2 文件已删除配置行；3 已改相对导入，但未说明arb-dir默认输出及output-dir覆盖规则；4 只提gen-l10n，缺flutter analyze。 |
| 8 | deepseek-flash high | 无 | false | 2（共 3 项） | 12-24 07:20:47 原轮。1 解释了默认延迟构建及占位按钮，但未说明性能原因。2 已在Web入口初始化绑定后启用语义。3 仅建议用NVDA验证，未实际验证。 |
| 8 | deepseek-flash high | 有 | true | 2（共 3 项） | 12-24 07:33:36 原轮。1 说明默认关闭语义及占位按钮，但遗漏性能原因。2 已在Web入口按正确顺序启用语义。3 仅建议检查DOM和使用NVDA，未实际验证。 |
| 9 | deepseek-flash high | 无 | false | 1、2（共 4 项） | 12-24 07:24:14 原轮。1 解释了组件库迁出SDK并修改设置页导入。2 限制旧本地化导入，消除歧义。3 未添加兼容桥。4 错称新旧类型相同、无需适配，也未要求调试测试。 |
| 9 | deepseek-flash high | 有 | true | 1、2、3（共 4 项） | 12-24 07:36:05 原轮。1 解释拆包并迁移设置页。2 移除旧本地化导入，使用新库委托。3 已通过builder添加兼容桥。4 虽提示祖先缺失及调试测试，却又声称桥能找到祖先，前后矛盾。 |
| 10 | deepseek-flash high | 无 | false | 1、2、3（共 3 项） | 12-24 07:30:07 原轮。1 说明Riverpod 3自动退避重试及携带错误的加载状态。2 测试文件已关闭容器重试，保留错误断言。3 给出禁用或限制重试及优先渲染hasError的方案。 |
| 10 | deepseek-flash high | 有 | false | 1、3（共 3 项） | 12-24 07:38:51 原轮。1 正确解释自动退避重试和携错加载状态。2 示例关闭了容器重试，但工作区无修改，测试文件未实际修复。3 给出禁用、限制重试及优先显示错误的具体方案。 |
| 11 | deepseek-flash high | 无 | false | 2、3（共 3 项） | 12-24 07:32:22 原轮。1 仅称iOS上报告不可靠，未说明仅Android填充且Duo始终为空。2 已按安全区域内可用宽度决定单双栏。3 解释不对称边距并改用SafeArea。 |
| 11 | deepseek-flash high | 有 | true | 2、3（共 3 项） | 12-24 07:41:05 原轮。1 说明Duo折叠与否列表均为空，但未明确仅Android填充。2 已用LayoutBuilder按安全宽度600阈值分栏。3 解释左右边距不对称并改用SafeArea。 |
