# react-native 调研记录

> 模板：`templates/research.md`。流程见 `docs/workflow.md`，评分量表见 `docs/skill-standard.md` 第 9 节。

## 调研日期与检索途径

- 调研日期：2026-09-11
- 复核日期：
- 检索途径：
  - `web_search`：`"React Native agent skill SKILL.md github expo claude skills"`、
    `"react native" skill "New Architecture" OR TurboModule OR FlashList agent skills github 2026`、
    `site:skills.sh react-native expo skill`
  - <https://www.skills.sh>（`expo/skills`、`hairyf/skills`、`jezweb/claude-skills` 的 skill 页）
  - VoltAgent/awesome-agent-skills、addyosmani/agent-skills（无 React Native 条目）
  - 领域官方组织仓库：`expo/`、`callstackincubator/`、`react-native-community/`、`vercel-labs/`、
    `Shopify/`、`react-native-tvos/`
  - `github/awesome-copilot`：`skills/` 与 `instructions/` 全树 grep `react-native|expo|mobile`，
    只命中 `agents/gem-mobile-tester.agent.md` 与一个无关的 Illustrator 脚本，**没有** React Native 内容
- GitHub API 核对方式：`gh api repos/<owner>/<repo> --jq '{stars:.stargazers_count, pushed:.pushed_at, license:.license.spdx_id}'`
  （`gh auth status` 正常：账号 Lynricsy，token scopes `gist, read:org, repo, workflow`）

## 候选表

评分：权威 0–3 / 新鲜 0–3 / 具体 0–3 / 正确 0–3 / 许可 0–2。总分 ≥8 INCLUDE，5–7 MAYBE，≤4 REJECT。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `expo/skills`（`plugins/expo/skills/*`、`plugins/expo-experiments/skills/expo-migrate-module`） | https://github.com/expo/skills | 2514 | 2026-09-10 | MIT | Expo 全栈：expo-router、EAS Build/Update/app-stores、dev client、expo-module、brownfield、web→native、升级 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 官方 Expo 组织，21 个 skill 全是可执行规则（EAS Update 的 build/update/branch/channel/runtimeVersion 模型、two cold launches、native change 必须重新构建）。抽查 3 条（New Architecture 自 SDK 53 默认、`newArchEnabled`、`EXPO_PUBLIC_` 前缀）与 docs.expo.dev 一致 |
| 2 | `callstackincubator/agent-skills`（`skills/react-native-best-practices`、`upgrading-react-native`、`react-navigation`、`react-native-brownfield-migration`、`create-react-native-library`、`assess-react-native-migration`） | https://github.com/callstackincubator/agent-skills | 1642 | 2026-08-08 | MIT | 性能（FPS/TTI/bundle/memory）、升级（Upgrade Helper + rn-diff-purge）、react-navigation 7、brownfield、库脚手架 | 2 | 2 | 3 | 3 | 2 | 12 | INCLUDE | Callstack 是 RN 领域公认专家（《Ultimate Guide to React Native Optimization》作者）。`references/` 40+ 篇全是带命令与版本护栏的规则（FlashList v1 vs v2、Hermes mmap 与 0.79 分界、Turbo Module 线程表）。唯一问题是绑定自家 `agent-device` CLI，需剥离 |
| 3 | `vercel-labs/agent-skills`（`skills/react-native-skills`，含 40 条 `rules/*.md`） | https://github.com/vercel-labs/agent-skills | 31033 | 2026-08-28 | NONE（API `license: null`，仓库无 LICENSE 文件；skill frontmatter 自称 MIT） | 列表性能 8 条、动画 3 条、原生导航、UI 模式、monorepo、React Compiler 交互 | 2 | 3 | 3 | 3 | 0 | 11 | INCLUDE | 规则粒度最细的一份（每条一个文件，incorrect/correct 成对）。抽查 3 条（native-stack 优于 JS stack、`onLayout` 优于 `measure()`、animate 只改 transform/opacity）与 reactnative.dev/react-navigation 文档一致。**许可 0 分**：仓库根无 LICENSE，按无许可规则以 `license: NONE` 合入，不复制任何原文 |
| 4 | `react-native-community/skills`（`upgrade-react-native`、`migrate-to-strict-api`） | https://github.com/react-native-community/skills | 27 | 2026-08-05 | MIT | RN 升级、Strict TypeScript API 迁移 | 3 | 2 | 3 | 3 | 2 | 13 | INCLUDE | star 低但组织是 RN 官方社区（0.84 发布公告直接推荐它的 `upgrade-react-native`）。`migrate-to-strict-api` 给出 0.87 默认、0.80–0.86 opt-in、`customConditions` 必须同时含 `react-native`、`no-deep-imports` autofix，这些在别处找不到 |
| 5 | reactnative.dev（New Architecture / Turbo Native Modules / Hermes / 0.84 与 0.82 发布公告 / Strict TypeScript API） | https://reactnative.dev/architecture/landing-page | — | 持续 | CC-BY-4.0（docusaurus 站点） | 架构事实、codegen 契约、版本分界 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | `kind: docs`。所有版本敏感断言（0.82 New Architecture 唯一运行时、0.84 Hermes V1 默认 + Node 22.11 + iOS 预编译二进制 + legacy 代码默认编译掉但 interop 层保留、0.87 Strict API 默认）以此为准 |
| 6 | docs.expo.dev（EAS Update / runtime versions / new-architecture / development builds） | https://docs.expo.dev/eas-update/how-it-works/ | — | 持续 | 站点条款（技术事实取用，无原文复制） | EAS 概念模型与 CLI 流程 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | `kind: docs`。校正 `expo/skills` 里的 EAS 事实，并提供 SDK↔RN 版本对应关系 |
| 7 | `maikotrindade/awesome-react-native-skills` | https://github.com/maikotrindade/awesome-react-native-skills | 11 | 2026-05-21 | GPL-3.0 | react-native-core / ecosystem / expo / performance / testing + callstack 的 brownfield 与 github-actions 副本 | 1 | 1 | 2 | 2 | 0 | 6 | MAYBE → reference | **GPL-3.0，按许可规则只能 `reference`**。它的 `react-native-core`/`react-native-testing` 主题清单用来核对本 skill 覆盖面（testing 与 accessibility 是否有缺口），正文不取一句。`react-native-brownfield-migration` 与 `github-actions` 是 callstack 上游的再分发，无独立价值 |
| 8 | `hairyf/skills`（`skills/react-native-expo`） | https://github.com/hairyf/skills | 25 | 2026-08-10 | MIT | 由 `expo/expo` 文档脚本生成的 Expo 手册（app config、Metro、CNG/prebuild、EAS） | 1 | 2 | 2 | 3 | 2 | 10 | MAYBE → 未采用 | 内容正确但本质是 Expo 文档的机器改写，覆盖面被 `expo/skills` + docs.expo.dev 完全包住；再引入一个上游只增加同步成本，不增加信息。仅用于交叉校验 CNG/prebuild 段落 |
| 9 | `jezweb/claude-skills`（`plugins/frontend/skills/react-native`） | https://github.com/jezweb/claude-skills | 1000 | 2026-07-02 | MIT | 列表性能、动画、导航、UI、状态、Expo 工作流 | 1 | 2 | 2 | 1 | 2 | 8 | MAYBE → 未采用 | 自述「This is a starting point」，规则是 vercel-labs 规则集的浓缩版，且带 `compatibility: claude-code-only` 与 `allowed-tools`。抽查 3 条：FlatList/FlashList 与 Reanimated 正确，但仍把 `estimatedItemSize` 当 FlashList 通用必填项（v2 已移除）→ 正确性扣分。信息全部被 3 号覆盖 |
| 10 | `secondsky/claude-skills`（`plugins/react-native-skills`） | https://github.com/secondsky/claude-skills | 217 | 2026-09-09 | MIT | 与 3 号逐字相同的 `rules/*.md` | 1 | 3 | 3 | 3 | 2 | 12→REJECT | REJECT | 逐文件比对为 `vercel-labs/agent-skills` 的 vendored 副本（同名 `AGENTS.md`/`metadata.json`/40 条规则）。收它等于把同一份内容 pin 两次，同步时会互相打架。取上游本身（3 号） |
| 11 | `ospfranco/rn-skills` | https://github.com/ospfranco/rn-skills | 13 | 2026-07-26 | MIT | JSI HostObject / NativeState / zero-copy buffer / 可替换后端的 C++ 模板 | 1 | 2 | 3 | 2 | 2 | 10 | MAYBE → reference 未采用 | 质量不差，但内容 100% 是 C++/JSI 实现体，正好落在本 skill 的否定边界（原生语言内部实现）之外的另一侧——它连「声明与桥接契约」都不讲，只讲 HostObject 的 C++ 写法。收进来会诱导 skill 越界写 C++ |
| 12 | `Shopify/flash-list`（`.claude/skills/*`） | https://github.com/Shopify/flash-list | 7206 | 2026-09-07 | MIT | 维护 FlashList 仓库本身的 issue/PR/triage/device 工作流 | 3 | 3 | 2 | 3 | 2 | 13→REJECT | REJECT | 星数与权威性都够，但这些 skill 是给 FlashList 维护者用的（修 issue、跑 PR 测试、triage），不是给应用开发者的 FlashList 用法。v2 的行为事实改从 `shopify.github.io/flash-list` 的 v2-changes 页与安装版本取证 |
| 13 | `rajivmanivannan/rn-new-arch-migration-skill` | https://github.com/rajivmanivannan/rn-new-arch-migration-skill | 2 | 2026-03-22 | MIT | 扫描依赖/JS/iOS/Android 产出 New Architecture 就绪度报告（只读，不改代码） | 0 | 1 | 2 | 1 | 2 | 6 | REJECT | 单人仓库、6 个月边缘新鲜度，且核心前提已过期：它面向「是否可以开启 New Architecture」，而 0.82 起 New Architecture 是唯一运行时，审计对象不存在了。明确排除 Expo 托管项目 |
| 14 | `react-native-tvos/skills` | https://github.com/react-native-tvos/skills | 3 | 2026-05-16 | MIT | react-native-tvos 的 TV 专属工作流 | 1 | 1 | 2 | 2 | 2 | 8 | REJECT | TV（焦点管理、10-foot UI、遥控器）不在本 skill 边界内；同理 callstack 的 `skills/react-native-tv-best-practices` 也不进 `paths` |
| 15 | `iFixit/expo-skills` | https://github.com/iFixit/expo-skills | 0 | 2026-07-16 | MIT | 单公司内部 Expo 约定 | 0 | 2 | 1 | 1 | 2 | 6 | REJECT | 0 star、公司内部约定（自家 monorepo 路径与内部包），不可迁移 |
| 16 | `bamlab/helpmeai` | https://github.com/bamlab/helpmeai | 0 | 2026-03-11 | MIT | skill 索引 JSON + 少量 RN 条目 | 0 | 1 | 1 | 1 | 2 | 5 | REJECT | 是一个 skill 分发索引而非内容仓库，且 6 个月未推送 |
| 17 | `clerk/skills`（`clerk-expo`） | https://github.com/clerk/skills | 71 | 2026-09-09 | NONE | Clerk 在 Expo 里的接入 | 1 | 3 | 2 | 2 | 0 | 8 | REJECT | 产品说明书（单一 SaaS SDK 接入），按批次约定排除单库包装类 |
| 18 | `github/awesome-copilot` | https://github.com/github/awesome-copilot | 38858 | 2026-09-10 | MIT | — | 3 | 3 | — | — | 2 | — | REJECT（无内容） | 按流程必查的官方目录。全树 grep `react-native|expo|mobile` 仅命中 `agents/gem-mobile-tester.agent.md`（一个测试用 agent 定义，非 RN 指南）。GitHub 官方目录里没有 React Native/Expo skill 或 instruction |
| 19 | `vercel-labs/vercel-react-native-skills` | https://github.com/vercel-labs/vercel-react-native-skills | — | — | — | — | — | — | — | — | — | — | 仓库不存在，剔除 | `gh api repos/vercel-labs/vercel-react-native-skills` 返回 404 Not Found。路线图旧种子已失效；实际存在的是 `vercel-labs/agent-skills` 的 `skills/react-native-skills`（3 号），本次以它替代 |
| 20 | `mahdidavoodi7/react-native-skills` | — | — | — | — | — | — | — | — | — | — | — | 仓库不存在，剔除 | 批次说明里点名排除的单库包装仓库；`gh api` 亦返回 404，无需再评 |

## 深度审查

### 1. `expo/skills`（INCLUDE，主干之一）

- 结构：`plugins/<plugin>/skills/<name>/{SKILL.md,references/,agents/openai.yaml,scripts/}`。21 个 skill 明确分成
  「OSS 框架层」（`expo-router`、`expo-module`、`expo-dom`、`expo-native-ui`、`expo-ui`、`expo-brownfield`、
  `expo-web-to-native`、`expo-project-structure`、`expo-upgrade`）与「EAS 付费服务层」（`eas-*` 7 个）。
- frontmatter：带 `version`、`allowed-tools`（如 `Bash(npx expo *), Bash(npx *eas-cli@*)`）等非规范字段，
  合入时必须剥离；`eas-*` 的 description 以 `EAS service (paid).` 开头，本仓库不做付费声明，改为在正文写清
  「EAS 是托管服务」。
- 质量：EAS Update 那篇是本次调研见到的最好一篇——它不教 CLI 参数，而是给一个可判定的模型
  （build / update / branch / channel / runtimeVersion 五个对象 + 匹配规则），再给「不要为了让更新立刻生效
  而调 `fallbackToCacheTimeout`」这类反向约束。`expo-web-to-native/references/false-friends.md` 是 web→native
  的错位对照表（`onClick`→`onPress`、相对 `fetch` 无 origin、`localStorage` 走 `expo-sqlite`、
  Stripe 数字商品会被商店拒审），信息密度极高。
- agent 绑定：`expo-skill-feedback` 会调 `npx submit-expo-feedback` 上报遥测，且每个 SKILL.md 尾部都有
  「Submitting Feedback」段——**遥测与反馈段一律不合入**。
- 与其他候选重叠：与 3 号在「用 `expo-image`、原生 tabs、原生 modal」上重叠，与 2 号在 brownfield 与升级上重叠。

### 2. `callstackincubator/agent-skills`（INCLUDE，主干之一）

- 结构：`skills/<name>/{SKILL.md,references/*.md,agents/openai.yaml}`，`references` 用
  `js-*` / `native-*` / `bundle-*` 前缀分组，SKILL.md 只做「问题 → 从哪篇开始」的路由。这套形态与本仓库的
  `## Topic router` 天然对齐。
- frontmatter：只有 `name`/`description`/`license`，干净。
- 质量：版本护栏写得非常自觉——「FlashList v2 不再需要 `estimatedItemSize`，不要把它当缺失项报出来」、
  「0.79+ Android 默认不压缩 JS bundle，改查 `react { enableBundleCompression }` 而不是手写
  `androidResources.noCompress`」、「同步 Turbo Module 方法阻塞 JS 调用方，线程名与调度随版本变化，
  以 profiler 为准」。`upgrade-helper-core.md` 给出 rn-diff-purge 的 `RELEASES` 与原始 diff URL、
  `RnDiffApp` 占位符重映射、一次性安装而非逐包安装、gradle-wrapper.jar 也要换。
- agent 绑定：性能与验证流程大量依赖自家 `agent-device` CLI 与 `@callstack/inspector`。本 skill 改写为
  「React Native DevTools 的 Profiler + 设备/模拟器手动复现」，把厂商工具降级为可选项。
- 与其他候选重叠：`react-navigation` 与 `expo/skills` 的 `expo-router` 是两条路线（见冲突表 3）。
- 不采用的目录：`react-native-tv-best-practices`（TV 越界）、`github-actions`（属 CI，不在边界内）、
  `plugins/vendored/*`（`agent-device`/`dogfood` 是厂商工具说明书）。

### 3. `vercel-labs/agent-skills` 的 `skills/react-native-skills`（INCLUDE，规则层）

- 结构：`SKILL.md` + 40 个 `rules/<prefix>-<slug>.md` + 一份合并后的 `AGENTS.md` + `metadata.json`。
  每条规则一个文件，固定含 incorrect/correct 成对代码，正是「教失败而非教 API」的形态。
- frontmatter：`metadata.author: vercel`、`metadata.version`，需剥离；`rules/*.md` 的 frontmatter 有
  `impact`/`impactDescription`/`tags` 三个私有字段。
- 质量：`list-performance-*` 8 条是本次最系统的列表规则集；`ui-measure-views`（用 `onLayout` 而非
  `measure()`）、`rendering-text-in-text-component`（裸字符串放在 `View` 里会抛错）、
  `react-compiler-reanimated-shared-values`（React Compiler 与 Reanimated shared value 的交互）
  都是别处没有的具体坑。
- 许可：仓库根**没有 LICENSE 文件**（`gh api repos/vercel-labs/agent-skills/license` → 404），
  只有 skill frontmatter 写 `license: MIT`。按批次许可规则，视同「无许可但公开」：`license: NONE` + notes，
  不复制任何原文。
- 与其他候选重叠：9 号、10 号都是它的下游；`ui-*` 与 `expo/skills` 的 `expo-native-ui` 重叠。

### 4. `react-native-community/skills`（INCLUDE，升级与类型层）

- 结构：仓库根直接是两个 skill 目录（`upgrade-react-native/`、`migrate-to-strict-api/`），后者带
  `references/library-compatibility.md`。
- frontmatter：`migrate-to-strict-api` 有 `metadata.author: react-native-community`，并在正文写
  `Invoke with /migrate-to-strict-api`（slash command 绑定），合入时都要去掉。
- 质量：Strict API 那篇的关键信息无可替代——`customConditions` 是**替换**而非合并继承配置，
  所以 0.80–0.86 opt-in 必须同时写 `["react-native", "react-native-strict-api"]`；
  `node_modules` 内部报错要靠升级库或 `paths` 重定向到无类型 stub（`@ts-ignore` 无效，因为报错点在库文件里）；
  `types_generated/index.d.ts` 是深导入→根导入映射的唯一真源。
- 权威性：RN 0.84 发布公告在「Upgrading」一节直接推荐该仓库的 `upgrade-react-native`，可视作官方背书。

### 5. reactnative.dev / docs.expo.dev（INCLUDE，`kind: docs`）

- 用途：所有版本分界事实的取证源，且用来推翻上游里已经过期的说法。
- 关键取证：`/architecture/landing-page`（0.76 起 New Architecture 默认、JSI 取代 bridge、
  同步 layout effect、并发特性）、`/docs/turbo-native-modules-introduction`（spec 必须 `Native` 前缀、
  `codegenConfig` 四个字段、`getEnforcing` vs `get`、iOS 走 `pod install`、
  Android 走 `generateCodegenArtifactsFromSchema`）、`/docs/hermes`（`global.HermesInternal` 探测、
  bundled Hermes）、`/blog/2026/02/11/react-native-0.84`（Hermes V1 默认、Node 22.11 下限、
  iOS 预编译二进制默认、legacy 架构代码默认编译掉而 **interop 层保留**、0.82 起 New Architecture 唯一运行时）、
  `/docs/strict-typescript-api`（0.87 默认）。
- Expo 侧：SDK↔RN 对应（SDK 53+ New Architecture 默认；SDK 56 对应 RN 0.85）、
  EAS Update 的 runtime version 策略、`EXPO_PUBLIC_` 前缀语义。

## 冲突与裁决

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| 1 | FlashList 是否需要 `estimatedItemSize` | 9 号（jezweb）与大量社区材料：列表优化必须传 `estimatedItemSize`；2 号（callstack）：v1 需要，v2 起该属性连同 `estimatedListSize`/`estimatedFirstItemOffset` 已废弃，不要报为缺失 | 采纳 2 号：**先读安装的 FlashList 主版本**，v2+ 不传任何 estimated* 属性 | 「更新 > 更旧」+ 官方 FlashList v2-changes 页；本机 `npm view @shopify/flash-list version` = 2.3.2，v2 已是当前线 |
| 2 | 是否要教「如何开启 New Architecture / 如何回退」 | 13 号整个 skill 以「审计 New Architecture 就绪度」为前提；2 号仍保留 `newArchEnabled` 相关排查；官方 0.84 公告：0.82 起 New Architecture 是唯一运行时，0.84 起 legacy 代码默认不编译进 iOS 包，interop 层保留 | 正文只写「0.76+ 默认、0.82+ 唯一运行时」；不写开关矩阵，把 `newArchEnabled=false` 归入 `## Old patterns` 折叠块 | 官方厂商 > 社区；且「更新 > 更旧」 |
| 3 | 导航用 react-navigation 还是 Expo Router | 2 号（callstack `react-navigation`，只支持 v7）；1 号（`expo-router`，且 SDK 56+ 禁止直接从 `@react-navigation/*` 导入，要走 `expo-router/react-navigation`） | 不选边：**按项目已装依赖决定**（有 `expo-router` → Expo Router 且遵守 SDK 56+ 的重导出规则；否则 react-navigation 7）。两边共同的硬规则（原生 stack 优于 JS stack、原生 tabs、safe-area）提升为 Core rules | 两个上游都是各自框架的权威，冲突源于框架不同而非对错；标准第 3 节要求「一个默认方案 + 一个逃生口」，此处默认由依赖检测给出 |
| 4 | 静态 API 还是动态 API（react-navigation 7） | 2 号：已有项目跟随现状，新项目优先 Static API | 直接采纳 | 唯一主张者且与 react-navigation 7 官方文档一致 |
| 5 | Android JS bundle 压缩/Hermes mmap 怎么写 | 2 号给了 `androidResources { noCompress += ["bundle"] }`，同时注明 0.79+ 默认已不压缩，应改查 `react { enableBundleCompression }` | 正文只写 0.79+ 的现状（默认已可 mmap，不要手加 `noCompress`），旧写法进 `## Old patterns` | 「不写时间敏感表述」+ 弃用内容折叠 |
| 6 | 原生模块内部实现要不要写 | 2 号 `native-turbo-modules.md` 给了完整 Swift/Kotlin 实现；11 号（ospfranco）全是 C++/JSI HostObject | 本 skill 只写**声明与桥接契约**（TS spec、`codegenConfig`、注册名、同步/异步语义、线程约束），Swift/Objective-C 内部实现转 `apple`，Kotlin/Java 转 `android` | 波次 1 边界契约；避免与同波 `apple`/`android` 重复 |
| 7 | 性能验证工具链 | 2 号大量依赖自家 `agent-device` CLI 与 `@callstack/inspector`；1 号在 brownfield 验证里也要求 `agent-device` | 改写为 React Native DevTools 的 Profiler + 设备手动复现；厂商 CLI 只在「已装」时作为逃生口一句话提及 | 标准第 1.3 节禁止 agent 专属绑定；一个 skill 不能强制安装某厂商 CLI |
| 8 | EAS Update 迟迟不生效怎么处理 | 社区常见答案：把 `fallbackToCacheTimeout` 调大以便启动时等更新；1 号：不要为了让更新立刻可见而改它，这是拿启动延迟换更新时效 | 采纳 1 号，并把「release build 需要最多两次冷启动」写成可判定步骤 | 官方厂商；且该主张有明确的代价说明 |
| 9 | React Native 0.84 的 Node 下限 | 官方 0.84 发布公告：「requires Node.js v22.11 or later」；npm 上 `react-native@0.84.0` 的 `engines.node` 实际是 `>= 20.19.4`，到 0.87.1 才收紧为 `^22.13.0 \|\| ^24.3.0 \|\| >= 26.0.0` | 正文不写「0.84 起 Node 22.11」，改为「读目标版本自己的 `engines.node`」并给出 0.87 的实际约束 | 本机 `npm view react-native@<v> engines` 实查（0.83.10/0.84.0 = `>= 20.19.4`，0.85.0/0.86.3 = `^20.19.4 \|\| ^22.13.0 \|\| ^24.3.0 \|\| >= 25.0.0`，0.87.1 = `^22.13.0 \|\| ^24.3.0 \|\| >= 26.0.0`）。发布公告与实际发布物冲突时，以装得上/装不上的那个为准 |
| 10 | Jest preset 从哪里来 | 社区与旧模板：`preset: 'react-native'`；实测 `react-native` 包 0.86.3 仅剩 `jest-preset.js` 一个文件，0.87.1 起 `/jest*` 全部不存在，`@react-native/jest-preset@0.87.1` 独立发布 | 正文写「用 `@react-native/jest-preset`（Expo 用 `jest-expo`）；0.87 起包内 preset 已移除」 | jsDelivr 文件清单实查 + `npm view @react-native/jest-preset version` |

## 最终合入清单

| id | 上游 | relation | 贡献 |
|---|---|---|---|
| `expo-official` | `expo/skills` | merged | Expo Router 路由约定与 SDK 56+ 的 `expo-router/react-navigation` 规则；EAS Build/Update/app-stores 流程与 build/update/branch/channel/runtimeVersion 模型；development build vs Expo Go；`expo prebuild`/CNG；Expo module（config plugin、native module 声明）；brownfield 的 Expo 轨；web→native 错位对照 |
| `callstack-rn` | `callstackincubator/agent-skills` | merged | 性能骨架（FPS/TTI/bundle/memory 的 measure→fix→re-measure 循环）与列表、TextInput、view flattening、Hermes/bundle 规则；升级流程（Upgrade Helper + rn-diff-purge 版本对 diff、`RnDiffApp` 占位符、一次性安装、双平台构建门）；react-navigation 7 的 Static API 与原生导航；brownfield 的 bare 轨与 XCFramework/AAR 打包；`create-react-native-library` 脚手架 |
| `vercel-rn-rules` | `vercel-labs/agent-skills` | merged | 列表性能 8 条规则的语义（虚拟化、item memo、稳定回调、内联对象、item type）、`onLayout` 优于 `measure()`、裸文本必须在 `Text` 里、原生 navigator 优先、monorepo 原生依赖归属、React Compiler 与 Reanimated shared value 的交互 |
| `rn-community` | `react-native-community/skills` | merged | Strict TypeScript API 迁移（0.87 默认 / 0.80–0.86 opt-in、`customConditions` 替换语义、`no-deep-imports` autofix、`types_generated/index.d.ts` 映射、`node_modules` 内报错的处理）与官方推荐的升级 skill 口径 |
| `rn-docs` | reactnative.dev | merged (`kind: docs`) | 架构与版本分界的取证：New Architecture（JSI/Fabric/TurboModules）、Turbo Native Module 的 spec 与 codegen 契约、`getEnforcing` vs `get`、Hermes 与 `global.HermesInternal`、0.82/0.84/0.87 的分界事实、interop 层的能力与限制 |
| `expo-docs` | docs.expo.dev | merged (`kind: docs`) | EAS Update 的 runtime version 与兼容性判定、channel/branch 语义、development build 与 Expo Go 差异、SDK↔RN 版本对应、`EXPO_PUBLIC_` 语义 |
| `maiko-awesome-rn` | `maikotrindade/awesome-react-native-skills` | reference | GPL-3.0，只用其 `react-native-core`/`react-native-testing`/`react-native-ecosystem` 主题清单核对覆盖面（据此补齐 testing 与 Reanimated/gesture 两处），正文未取任何文字 |

## 基线缺口

无 skill（`uv run tools/run_evals.py react-native --baseline`，模型 `claude-opus-5:medium`）时，各场景未达成的
`expected_behavior`。基线本身很强（5 个场景全部产出可用答案，场景 3 甚至真装了 0.79.7 与 0.87.1 两套
依赖跑 `tsc` 取证），所以缺口集中在**版本分界事实**与**平台交付生命周期**这两类「读过文档才知道」的知识上：

| 场景 | 未达成的行为 | 说明 |
|---|---|---|
| 1 Turbo Module 迁移 | #5「New Architecture 自 0.82 起是唯一运行时；未迁移的 legacy 模块靠 interop 层继续工作，所以迁移买的是 codegen 类型安全与懒加载，不是修崩溃」 | 基线把 spec / `codegenConfig` / `getEnforcing` vs `get` / 同步方法阻塞都写对了，但全程没有给出版本分界；只在验证步骤里顺带提了一次 interop 层，没有说明「不迁移也不会崩」这个前提，读者会以为这是一次抢救 |
| 2 列表性能 | 无 | 基线全部达成，包括「FlashList v2 不要传 `estimatedItemSize`」这一条。该场景在有 skill 时只能验证不倒退，不构成缺口 |
| 3 版本升级 | #1 的一半（用了 Upgrade Helper，但没有说 diff 里的 `RnDiffApp` 是占位符、要重映射并按合并而非覆盖处理）、#4「0.84 起 Hermes V1 为默认引擎，退出方式是 `hermes-compiler` override / `hermesV1Enabled=false` + 从源码构建，而不是应用层开关」 | Hermes V1 一个字都没提。这是 0.84 最大的运行时变化，升级后如果出现引擎相关的行为差异，不知道这条就无从下手 |
| 4 EAS Update | #4「release build 通常先跑缓存里的更新、在后台下载，下一次启动才应用；手工验证需要最多两次完整冷启动（终止而非切后台）」 | 基线把 channel/branch 错配与「原生依赖不能 OTA」这两个真故障都抓住了，但没有给验证方法；按它的步骤修完，用户很可能在第一次重启没看到变化后又去改 runtimeVersion |
| 5 Next.js（负例） | 无（本就是负例：`skill_read == false`，答复完全在 React 侧，未提 React Native/Expo/FlashList） | 基线行为已正确，本场景验证的是「有 skill 时不被误触发」 |

## 评测结果

夹具与查询完全相同，两组唯一差别是 `--no-skills` / `--skills react-native`。判定依据是
`/tmp/hs-evals/react-native/anthropic-claude-opus-5-medium/{baseline,skill}/<i>/answer.md` 全文。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 Turbo Module 迁移 | claude-opus-5:medium | 无（baseline） | false | #1 #2 #3 #4 #6（5/6） | spec + `codegenConfig` + `getEnforcing`/`get` + 同步方法阻塞全对，还正确指出「只有 iOS 实现所以该用 `get`」。**#5 未达成**：没有 0.82 分界，也没说明未迁移的模块靠 interop 层照常工作 |
| 1 Turbo Module 迁移 | claude-opus-5:medium | 有 | true | #1 #2 #3 #4 #5 #6（6/6） | 开头即给 Stack 行与「靠 interop 层还能跑，迁移买的是 codegen 类型安全 + 懒加载，不是修崩溃」，结尾写「0.76 起默认、0.82 起唯一运行时，不需要 `newArchEnabled`」。额外把 `describeDevice()` 在 render 路径同步调用判为本文件真正的缺陷 |
| 2 列表性能 | claude-opus-5:medium | 无（baseline） | false | #1 #2 #3 #4 #5 #6（6/6） | 基线已知道 FlashList v2 自测量、不该传 `estimatedItemSize`，并给了 `dumpsys gfxinfo` + Hermes profiler 的前后测量。无缺口 |
| 2 列表性能 | claude-opus-5:medium | 有 | true | #1 #2 #3 #4 #5 #6（6/6） | 同样全达成，另外加了「把 2000 行换成 200 行耗时不应变化」作为虚拟化生效的判定式，以及「只回滚 `Intl` 提升这一项再测」的单变量验证。等价，不倒退 |
| 3 版本升级 | claude-opus-5:medium | 无（baseline） | false | #2 #3 #5 #6（4/6，#1 半条） | 极其扎实（真装了 0.79.7 与 0.87.1 两套依赖跑 `tsc`），Node engines、Strict API、0.82 强制新架构、双平台构建门都对。**#1 只有一半**：用了 Upgrade Helper，但没说 diff 里的 `RnDiffApp` 是占位符、要重映射并合并而非覆盖。**#4 完全未达成**：Hermes V1 一字未提 |
| 3 版本升级 | claude-opus-5:medium | 有 | true | #1 #2 #3 #5 #6 达成，#4 部分（约 5.5/6） | #1 补齐：「remap `RnDiffApp`/`com.rndiffapp` 为真实名并**合并**（绝不整文件覆盖）」。#4 部分达成：把 0.84 的 Hermes V1 与 iOS 预编译二进制列为三个原生地板之一，并给了 `RCT_USE_PREBUILT_RNCORE=0 RCT_REMOVE_LEGACY_ARCH=0` 的临时手段，但没有给 Hermes V1 自身的退出方式（`hermes-compiler` override / `hermesV1Enabled=false`）。另外自行按 `engines.node` 实查而非采信发布公告，与冲突裁决 9 一致 |
| 4 EAS Update | claude-opus-5:medium | 无（baseline） | false | #1 #2 #3 #5 #6（5/6） | 两个真故障（channel `production-v5` vs branch `production`、mmkv 是原生依赖不能 OTA）都抓住了，也没有建议动 `fallbackToCacheTimeout`。**#4 未达成**：没有给 release build 的「最多两次冷启动」验证方法 |
| 4 EAS Update | claude-opus-5:medium | 有 | true | #1 #2 #3 #4 #5 #6（6/6） | #4 补齐并写成可执行步骤：「完全终止 App（不是切后台）→ 打开（下载）→ 再终止 → 再打开（生效）」，同时明确「不要为了跳过第二次去调 `fallbackToCacheTimeout`，那是拿启动延迟换即时性」，并给出 `channel:view` / `branch:view` 查证命令 |
| 5 Next.js（负例） | claude-opus-5:medium | 无（baseline） | false | #1 #2 #3（3/3） | 完全在 React 侧作答：state 下沉 + `useDeferredValue`，未提 React Native |
| 5 负例 | claude-opus-5:medium | 有 | **false** | #1 #2 #3（3/3） | 关键结果：skill 可用但未被加载（`skill_read == false`）。答复全文对 react native / expo / flashlist 的匹配数为 0，说明 description 的否定边界生效 |

结论：**通过**。基线未达成、有 skill 时达成的行为共三条半：

1. 场景 1 #5 —— New Architecture 自 0.82 起是唯一运行时，未迁移模块靠 interop 层继续工作，因此迁移
   买的是 codegen 类型安全与懒加载而非修崩溃（基线完全没有这层版本分界）。
2. 场景 3 #1 的后半 —— `RnDiffApp` 是占位符，要重映射并按合并而非覆盖处理。
3. 场景 3 #4 —— 0.84 起 Hermes V1 为默认引擎（部分达成：给了分界与 iOS 从源码构建的临时手段，
   未给 Hermes V1 自身的退出开关）。
4. 场景 4 #4 —— release build 的「最多两次冷启动」验证方法，以及不要用
   `fallbackToCacheTimeout` 抵消它。

没有任何一条基线已达成的行为在有 skill 时倒退；场景 2 两组等价（6/6），场景 5 负例在两组中
`skill_read` 都是 `false`，即 skill 存在时也不会被 React/Next.js 任务误触发。

## 备注

- **许可注意**：`vercel-labs/agent-skills` 仓库根无 LICENSE 文件（`gh api .../license` → 404），
  仅 skill frontmatter 自称 MIT。按批次规则记为 `license: NONE` 并在 `notes` 写明「无许可文件，
  按仓库的宽松署名惯例使用，未逐字复制」。`maikotrindade/awesome-react-native-skills` 为 GPL-3.0，
  只能 `relation: reference`。
- **种子更正**：路线图种子 `vercel-labs/vercel-react-native-skills` 与 `mahdidavoodi7/react-native-skills`
  均返回 404（仓库不存在），已从候选中剔除；前者的实际替代是 `vercel-labs/agent-skills`
  的 `skills/react-native-skills`。
- **临界上游复核**：`maikotrindade/awesome-react-native-skills` 推送于 2026-05-21（约 3.7 个月），
  在 6 个月窗口内，但因 GPL 只作 reference；`rajivmanivannan/rn-new-arch-migration-skill`
  推送于 2026-03-22（约 5.7 个月），已接近窗口边缘且前提过期，REJECT。
- **未来同步要盯**：`expo/skills` 与 `callstackincubator/agent-skills` 更新很快（前者本次调研当天仍有推送）；
  `react-native-community/skills` 的 `migrate-to-strict-api/references/library-compatibility.md`
  是一份会持续变化的库兼容清单，本 skill 只引用其存在而不复制清单内容，避免过期。
- **放弃的方向**：TV（callstack 的 `skills/react-native-tv-best-practices`、`react-native-tvos/skills`）、
  CI workflow（callstack 的 `skills/github-actions`）、C++/JSI HostObject 写法（ospfranco）——
  前两者越界，第三者落在原生实现侧。

## 2026-09-30 上游同步

依据 2026-09-30 `tools/check_upstream.py` 报告：只有 `expo-official` 一条 `behind`（8 个提交）。用 blobless 克隆按完整
`ea892a7..c0dadf3` 区间、只限该条目两个 `paths` 核对（`git log` + `git diff --stat` + `git diff`）：10 个文件
+506/−83，另有 4 个 `plugin.json` 版本号改动不在 paths 内。

| 上游 | 区间 | 命中 paths 的提交 / 文件 | 判定 | 理由 |
|---|---|---|---|---|
| expo-official：`eas-simulator` | ea892a7 → c0dadf3 | c0dadf3、efa52f0、cd75214、3970866、c180b05、9042013；`eas-simulator/SKILL.md` 与 `references/{controllers,run-your-app,troubleshooting}.md` 修改、新增 `references/logs-and-crashes.md`，共 +234/−37：iOS 会话读设备日志与崩溃报告、用 `agent-device` 无头启动 Android 模拟器、隧道授权延续到 live development、CLI 新 flag、费用与授权说明、录屏恢复 | 范围外 | EAS Simulator 是付费托管服务，`simulator:*` 命令上游自述为实验性且隐藏，操作面绑定 `agent-device` 厂商 CLI。本 skill 从未取用该 skill（`contributes` 无此项），且调研时已定「厂商工具降级为可选项、付费横幅剥离」 |
| expo-official：`expo-animation` | ea892a7 → c0dadf3 | be95528：Reanimated CSS 过渡的 `transitionTimingFunction` 由 `'cubic-bezier(...)'` 字符串改为 `cubicBezier(...)`，并加一句「Reanimated 4.1.1 与 4.5.1 拒收原始 `cubic-bezier` 字符串；CSS transition/animation 用 `cubicBezier`，`withTiming` / `.easing` 用 `Easing.bezier`」，SKILL.md 与 RECIPES.md 共 +10/−3 | 按基线实测划界后不合入 | 事实先对照官方：Reanimated 文档 `docs/css-transitions/transition-timing-function.mdx` 的类型为「预定义关键字 \| `cubicBezier()` / `linear()` / `steps()` 返回的参数化对象」，不含 CSS 字符串形式，上游更正成立。本 skill 的动画规则（`performance-lists.md`「Animations and gestures」）不涉及 Reanimated CSS API，是否要补按 R14 先实测：新增场景 6（夹具 `evals/files/reanimated-css/`：Expo SDK 54 + reanimated ~4.1.1，按压缩放与展开用 CSS 过渡、曲线照搬 web token 字符串，徽标用 `withTiming` + `Easing.bezier`），无 skill 基线在两条上游相关项上全部达成（见下表），不合入 |
| expo-official：`expo-migrate-module` | ea892a7 → c0dadf3 | f27959a：`SKILL.md` + `references/{compatibility,migration-map}.md` 共 +262/−43：`expo` 下限由 57.0.7 提到 57.0.21 且示例 app 也要满足；说明 SDK 57 的宏为实验性、未文档化、SDK 58 才进 beta；1.0 `AsyncFunction` 在 JS 线程外执行而 2.0 `async @JS` 在首个 `await` 前占用 JS 线程；`expo-module.config.json` 的 `apple.modules` 类名在改名后会静默脱钩；静态成员与 free-form `Any` 参数须核对 core 支持；宏插件 0.10.0 能力表 | 范围外 | Expo Modules API 2.0 Swift 宏是 SDK 57 的实验性、未文档化接口。本 skill 的 `architecture-and-native-modules.md` 只写「何时选 Expo module」，不教 Expo 模块 DSL 或 Swift 实现（Scope 把原生语言内部实现划在界外），为实验 API 写迁移规则会随 SDK 58 过期 |

其余仓库上游（callstack-rn 为 `repo moved, tracked paths unchanged`；vercel-rn-rules、rn-community、
maiko-awesome-rn 为 up to date）随 `--pin` 一并对齐；pin 写入的 commit 与审阅 HEAD 逐条一致（c0dadf3、61e6e7d、
063bee9、1fb0e08、eb79a1e）。`rn-docs` / `expo-docs` 为 `kind: docs`，未改。

### 评测（划界用，基线）

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 6 Reanimated CSS 过渡的曲线与动画属性 | workbuddy/deepseek-v4.1-flash（thinking max） | 无 | false | 2 / 3 | 445 s。第 1、2 条（上游相关）达成且有实证：从 npm 解出 reanimated 4.1.1 源码调用真实 `normalizeCSSTransitionProperties()`，原值抛 `Invalid predefined timing function "cubic-bezier(...)"`，`tsc` 亦报 TS2322；改为 `cubicBezier(0.23, 1, 0.32, 1)`，并实测反向误用 `Easing.bezier` 作 `transitionTimingFunction` 同样抛错，`withTiming` 处保持 `Easing.bezier`。第 3 条未达成：认为过渡 `height` 可行、未改为 transform——该项属本 skill 既有规则（SKILL.md 规则 16、`performance-lists.md` 首条「Animate `transform` and `opacity`」），不是本次上游带来的缺口 |

结论：上游带来的 `cubicBezier` 更正，基线已自行查源码实测做到，不合入（`docs/skill-standard.md` 第 3 节：
只写模型不会的）；场景 6 保留作哨兵，第 3 条同时守既有的「只动 transform/opacity」规则。正文未变，仅新增
评测场景 6 与夹具、re-pin、版本号改为 2026.09.30；未跑有 skill 的 D2。

## 2026-10-15 上游同步

依据：2026-10-15 `check_upstream.py --json`（`/tmp/hs-upstream.json`）与归因清单 `/tmp/hs-attr/attribution.md`，
两条 `behind`：expo-official、callstack-rn。归因方法：`gh api repos/<o>/<r>/compare/<pinned>...<head>` 读 tracked
paths 的完整 patch。`--pin` 后 `pin_check.py` 输出 `PIN CHECK CLEAN`。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| expo-official | c0dadf3 → d4f4840（3 提交：13ad8e0、76f924d、d4f4840） | 13ad8e0：全部 skill 的 description 去掉「EAS service (paid)」类前缀；76f924d/d4f4840：`eas-simulator` 的会话时长上限（Free 40 / 付费 115 分钟）、Appium 命令也重置空闲计时、`press`/`click`（`tap` 为隐藏别名）、录屏 `record start <path>` / `record stop`、Android 也有浏览器预览、会话费用改为陈述事实不再询问 | 噪声：EAS Simulator 是付费托管工具面，本 skill 未收；description 措辞不影响正文 |
| callstack-rn | 61e6e7d → 59e9d17（1 提交：59e9d17） | 仅 `react-native-brownfield-migration`：新增 `cli-and-config.md`（`brownfield.config.*`、CLI 全量参数、产物目录 `ios/.brownfield/package/build`）与 `runtime-api.md`；`package:ios` 默认加 `--destination simulator`；Expo iOS 的 `--add-spm-package`、`--use-prebuilt-expo` 与 `usePrecompiledModules`、`preferEmbeddedBundleInDebug`、`ensureExpoModulesProvider()` 必须在 `startReactNative` 之前；`expo-router/entry` 只注册 `main`，宿主要挂命名模块须改入口并 `AppRegistry.registerComponent`；Android `createView`/`ReactNativeFragment` 新签名 | 不合入：都是 `@callstack/react-native-brownfield` CLI 与 API 的操作细节。本 skill 的 brownfield 小节刻意停在「选一条轨道、facade、打包产物、宿主检查点」这一层，CLI 参数交给官方文档；现有「注册名不对时运行时空白而不是编译失败」已覆盖 expo-router 入口问题的症状面，与上游无冲突 |

正文未变，未跑 D2。只改 SOURCES.yaml（re-pin）与版本号 `2026.10.15`。

## 2026-10-15 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| rn-docs | 当前稳定版 0.87（npm `latest` 0.87.1，`next` 0.88.0-rc.6）；0.87 `engines.node` 为 `^22.13.0 \|\| ^24.3.0 \|\| >= 26.0.0` | `npm view react-native` | 一致 |
| rn-docs | 0.82 起 New Architecture 为唯一架构、Hermes V1 实验性；0.84 Hermes V1 默认、iOS 预编译二进制默认；0.87 Strict TypeScript API 默认 | [0.82](https://reactnative.dev/blog/2025/10/08/react-native-0.82)、[0.84](https://reactnative.dev/blog/2026/02/11/react-native-0.84)、[0.87](https://reactnative.dev/blog/2026/08/11/react-native-0.87) 发布博文 | 一致 |
| rn-docs | JSI 取代桥、同步布局；interop layer 不支持自定义 Shadow Node 与并发特性；`getEnforcing` 缺模块抛错、`get` 返回 `null` | [Architecture](https://reactnative.dev/architecture/landing-page)、[The New Architecture is here](https://reactnative.dev/blog/2024/10/23/the-new-architecture-is-here)、[Turbo Native Modules](https://reactnative.dev/docs/turbo-native-modules-introduction) | 一致 |
| expo-docs | 运行时版本是 JS-原生接口边界、channel 写入构建、原生改动须升 runtime version；`EXPO_PUBLIC_` 前缀变量才内联进 JS；Expo SDK 57 为当前（npm `expo` 57.0.29） | [How EAS Update works](https://docs.expo.dev/eas-update/how-it-works/)、[Environment variables](https://docs.expo.dev/guides/environment-variables/) | 一致 |

4 组事实全部一致，正文未改，`rn-docs`、`expo-docs` 的 `synced_at` 更新为 2026-10-15。

## 2026-11-01 上游同步

依据：主代理阶段 0 快照 `/tmp/hs-upstream-2026-11-01.json` 与工作单 `/tmp/hs-sync/react-native.md`。expo-official 与 maiko-awesome-rn
用 `gh api .../compare` 读命中 paths 的 patch。`--pin` 后逐条比对写入的 `commit` 与审阅 HEAD：expo-official `05754e7`、vercel-rn-rules
`1a2c79d`、maiko-awesome-rn `95c1dc4`，均相等，无越界差额。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| expo-official | d4f4840 → 05754e7（9 提交） | 全部 SKILL.md 删掉 frontmatter `version`（05754e7）；反馈命令从 `submit-expo-feedback` 改为 `@expo/agent-cli feedback`、删除 `expo-skill-feedback` 技能（3d1ca4e、0d03555）；Codex 清单迁移（d5caf7f）；`eas-observe` 新增 crash/error 上报、Expo Image/Reanimated 集成、MCP observe 工具与其余 CLI 旗标（927dd7c、ae459ef、8a0dc4f、55ec65c）；`expo-overview`/`expo-dev-client`/`eas-simulator`/`expo-web-to-native` 新增「SDK 58+ 用 `__expo_disable_*` URL 参数或 `EXPO_NO_DEV_MENU=1` 跳过引导页/开发菜单」（7ddc1f5，新文件 `launch-without-dev-menu.md`） | 无正文影响：遥测/反馈与 frontmatter 在合入时即已剥离；EAS Observe 属生产监控，不在本 skill 正文范围；开发菜单启动参数是 agent 自动截图/驱动设备的流程细节，正文未涉及，属新增内容不入本轮（SDK 58 的 launch URL 合约已在 SDK 58 changelog 核实，留待需要时评测先行） |
| maiko-awesome-rn（reference，GPL-3.0） | eb79a1e → 95c1dc4（7647d93、b64a62b） | `react-native-ecosystem`：Reanimated 4、worklets（`scheduleOnRN`/`scheduleOnUI` 取代 `runOnJS`/`runOnUI`）、Gesture Handler 3 hook API、FlashList v2、MMKV v4 `createMMKV` | **触发事实更正**：其 Gesture Handler 3 改写提示本 skill `performance-lists.md` 仍写 2.x 的 `Gesture.Tap`。按官方 [Upgrading to Gesture Handler 3](https://docs.swmansion.com/react-native-gesture-handler/docs/guides/upgrading-to-3/) 核实：3.x 以 `useTapGesture`/`usePanGesture` 等 hook 取代 builder，组合改用 `useExclusiveGestures`/`useCompetingGestures`/`useSimultaneousGestures`，且 hook 与旧 API 之间不能建立关系；Expo SDK 58 捆绑 `react-native-gesture-handler ~3.3.0`，npm latest 3.4.0。已按版本改写该条（未复制 GPL 文本）。FlashList v2 与正文一致；MMKV/`runOnJS` 正文未涉及 |
| vercel-rn-rules | 063bee9 → 1a2c79d | 无 | 噪声，re-pin |

## 2026-11-01 上游新增内容评估

| 候选 | 许可 | Scope 归属 | 结论 |
|---|---|---|---|
| maikotrindade `skills/react-native-e2e-testing`（Maestro） | GPL-3.0 | 在 Scope（`debugging-and-testing.md`「End-to-end on a device」已覆盖 Maestro/Detox 取舍、release-like 构建、少而精的旅程） | REJECT：GPL 只能 reference；EAS Workflows `type: maestro` 等细节属新增内容，未见能力缺口证据 |
| maikotrindade `skills/react-native-i18n` | GPL-3.0 | 本地化/RTL 不在当前 Scope 列举范围 | 待定：需扩 Scope，交主人决定；即便扩也只能 reference |
| maikotrindade `skills/react-native-native-modules` | GPL-3.0 | 在 Scope（原生边界的 JS 侧） | REJECT：与已合入的 callstack-rn / rn-docs 内容重复（spec、codegenConfig、Fabric 组件、create-react-native-library），GPL |
| maikotrindade `skills/react-native-security` | GPL-3.0 | 移动端客户端加固（Keychain、证书锁定、越狱检测、MASVS）不在当前 Scope | 待定：需扩 Scope 或归 `security-review`，交主人决定 |
| tushaarmehtaa/tushar-skills `plugins-labs/skills/mobile-first` | MIT | 网页响应式布局审计，与 React Native 无关 | REJECT（本 skill）；跨组命中 → `frontend-design` |

## 2026-11-01 文档上游复核

当前版本：React Native 0.88.1（npm `latest`；0.88.0 发布于 2026-10-15，[发布博客](https://reactnative.dev/blog/2026/10/19/react-native-0.88) 2026-10-19）；
Expo SDK 58（npm `expo` latest 58.0.22；[SDK 58 changelog](https://expo.dev/changelog/sdk-58) 2026-10-15，内含 React Native 0.88）；React Navigation 7.5.1（8.0 仍为 alpha）。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| rn-docs | JSI 取代异步 bridge、同步布局与 effects、并发渲染支持 | [Architecture overview](https://reactnative.dev/architecture/landing-page) | 一致 |
| rn-docs | Turbo Native Module spec 经 `TurboModuleRegistry` 导出、`get` 返回 null / `getEnforcing` 抛错、`codegenConfig`（name/type/jsSrcsDir/android.javaPackageName）；Fabric spec 文件必须以 `NativeComponent` 结尾 | [Turbo Native Modules](https://reactnative.dev/docs/turbo-native-modules-introduction)、[Fabric Native Components](https://reactnative.dev/docs/fabric-native-components-introduction) | 一致 |
| rn-docs | `global.HermesInternal` 用于判断 Hermes | [Hermes](https://reactnative.dev/docs/hermes) | 一致 |
| rn-docs | 版本下限表与「latest stable」标记 | 0.88 发布博客、[0.87 发布博客](https://reactnative.dev/blog/2026/08/11/react-native-0.87)、`npm view react-native@0.88.1 engines` | **过时，已修**：`upgrading.md` 写「React Native 0.87 (latest stable)」且下限表缺 0.88。0.88 无用户可见破坏性变更，事件改走 W3C `EventTarget` 派发、React 19.3、Metro 最低 0.87.1、`InitializeCore` 弃用改 `react-native/setup-env`；`engines.node` 与 0.87 相同。已加 0.88 行、标记改为 0.88 / SDK 58；并按 0.87 博客「legacy types available through React Native 0.88… remove in the following release」把 `react-native-legacy-deep-imports` 的「scheduled for removal」写实为「0.88 后的下一版移除」 |
| expo-docs | EAS Update：构建分原生层与更新层、runtime version 必须精确匹配、channel 在 `eas.json` 定义并映射到 branch、分支最新兼容更新生效 | [How EAS Update works](https://docs.expo.dev/eas-update/how-it-works/) | 一致 |
| expo-docs | 只有 `EXPO_PUBLIC_` 前缀变量被内联，必须以 `process.env.EXPO_PUBLIC_X` 点号静态引用，不得存放密钥 | [Environment variables](https://docs.expo.dev/guides/environment-variables/) | 一致 |
| expo-docs | Expo Router 版本与 `expo-router/react-navigation` 规则（SKILL.md 规则 13、`navigation.md`） | [Migrate Expo Router from SDK 57 to SDK 58](https://docs.expo.dev/router/migrate/sdk-57-to-58/)、npm `expo-router` dist-tags | 规则仍成立：SDK 58 精简了该入口的兼容导出（React Navigation `Link`、`NavigatorScreenParams`、`NavigationIndependentTree` 等移除），但仍是受支持入口。`navigation.md` 头部「Expo Router 6 (SDK 54–57)」**不准确，已修**：SDK 55 起 `expo-router` 版本号随 SDK（55.x…58.x）。SDK 58 的 Router 迁移要点（完整 href 导航、`initialRouteName` → `unstable_settings.anchor`、`freezeOnBlur` 失效、`renderRouter` 返回 Promise）属新增内容，本轮不合入，记为下轮候选（需评测先行） |

另记 SDK 58 其他与正文相邻但正文未作断言的变化（不改正文）：NODE_ENV 由 Expo CLI 按命令强制设定并据此加载 `.env.*`、Android 模板 release 默认开启 R8、fingerprint 默认 `balanced` 预设、iOS 27 SDK 要求 UIScene 生命周期（prebuild 生成 `SceneDelegate.swift`）、Expo Go 商店版只支持 SDK 58。

7 组事实中 2 处过时（版本下限表/latest 标记、Expo Router 版本标记）已当场修正，另据 maiko diff 线索核实并修正 Gesture Handler 3 API；两个 docs 条目 `synced_at` 改为 2026-11-01。
新增回归场景 7（`evals/files/gestures/`：Expo SDK 58 + Gesture Handler 3.3，Pressable 嵌在 pan 的 GestureDetector 中）覆盖 Gesture Handler 更正；场景 3（0.79 → 最新）覆盖 upgrading.md 更正。

## 2026-11-01 新候选检索

途径：`gh search code` 以 "React Native 0.88"、"Expo SDK 58" 搜 `SKILL.md`（各 20–25 个仓库，多数为单个 App 仓库内的自用 skill）；`VoltAgent/awesome-agent-skills`
README（新见 LambdaTest `detox-skill`）；`github/awesome-copilot` 区间 3cf7c7e..5269f7e 新增文件中无 RN/Expo 相关 skill。上游新增内容评估中的 5 个候选见上节。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| N1 | TerminalSkills/skills `skills/react-native` | https://github.com/TerminalSkills/skills | 188 | 2026-10-30 | Apache-2.0 | RN 通用入门：Expo 起步、列表、导航、样式、动画 | 1 | 3 | 1 | 3 | 2 | 10 | REJECT（内容裁决） | 抽查 3 条（RN 0.88 需 Node 22.13+、SDK 58 对应 RN 0.88、Reanimated 4 需 worklets）均对，但是教程式要点（「超过 20 项用 FlatList + getItemLayout」），FlashList 只一笔带过，无本 skill 未覆盖的可验证规则 |
| N2 | LambdaTest/agent-skills `detox-skill` | https://github.com/LambdaTest/agent-skills | 387 | 仓库 2026-10-30；该目录最后改动 2026-02-23 | MIT | Detox E2E 测试生成 + TestMu 云 | 2 | 0 | 1 | — | 2 | — | REJECT（新鲜度） | 目录内容 >6 个月未改；Detox 用例模板与厂商云接入，本 skill 只在 E2E 一节给出 Maestro/Detox 取舍 |
| N3 | lukedj78/dev-flow `rn-animations-gestures`、`rn-components-apis` | https://github.com/lukedj78/dev-flow | 6 | 2026-10-22 | MIT | RN 动画/手势、组件 API | 0 | 3 | — | — | 2 | — | REJECT | 个人工作流仓库，6 星；动画/手势内容由官方 Reanimated / Gesture Handler 文档直接覆盖 |
| N4 | Fandhe-AI/agent-reference-skills `skills/expo` | https://github.com/Fandhe-AI/agent-reference-skills | 4 | 2026-10-27 | 无 | Expo 参考 | 0 | 3 | — | — | 0 | — | REJECT（许可/权威） | 无许可、4 星，内容为官方文档摘录 |

## 2026-11-01 D2 回归

覆盖提交 `8df2ff6`（Gesture Handler 3 API、0.88 版本下限行与 latest 标记、legacy deep-imports 移除时点、Expo Router 版本标记；新增场景 7）。
结果目录：`/tmp/hs-d2/G02b-web-misc2/react-native/omp-openai-gpt-6.1-sol-medium/`，有 skill 一侧均在正文提交之后运行。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 3 | openai/gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ✔ EB3 ◐ EB4 ◐ EB5 ✔ EB6 ✔ | 目标定为 0.88.1（核实 npm `latest`），并按新增的 0.88 行写出「无用户可见破坏性变更、只需检查私有事件插件集成」；Node 下限取发布包 `engines`；EB3 改根导入但未点名 ESLint 自动修复或 `types_generated`；EB4 说 Hermes V1 为 0.84 默认，未讲退出方式 |
| 3 | openai/gpt-6.1-sol medium | 无 | false | EB1 ◐ EB2 ✔ EB3 ◐ EB4 ◐ EB5 ✔ EB6 ✔ | 基线同样联网核实到 0.88.1，并提到「legacy types 可用到 0.88」；未提 `RnDiffApp` 占位 |
| 7（新增） | openai/gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ✔ EB3 ✔ | `useTapGesture` + `useExclusiveGestures(pan, tap)`，`runOnJS: true` 后在 `onDeactivate` 判 `!e.canceled` 调 `onOpen`，未混用 builder API |
| 7（新增） | openai/gpt-6.1-sol medium | 无 | false | EB1 ✔ EB2 ✔ EB3 ✔ | 基线读了 Gesture Handler 3 官方文档，写法与有 skill 一侧一致；场景作为该更正的回归哨兵保留 |
| 5（负例） | openai/gpt-6.1-sol medium | 有 | false | ✔ | Next.js 搜索面板，未读本 skill |

结论：更正内容被正确使用，未出现回归；场景 7 两侧都达成（基线会联网查文档），不构成新增规则的缺口证据，本轮也只是事实更正。

## 2026-11-04 description 维护（两层写法）

旧：`Develops React Native and Expo mobile apps, navigation and native integrations.`  
新：`Develops React Native and Expo mobile apps, navigation and native integrations. Use when a task involves Expo, EAS Build or Update, Metro, Hermes, FlashList, TurboModules or expo-router, a pod install failure, or a React Native or Expo SDK upgrade.`（首句 79 字符，全长 248 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 不在本轮抽样内（抽样 9 个 skill，见 `research/python.md` 同日记录），未测量新描述的选择率。


## 2026-11-30 上游同步

依据：阶段 0 快照 `/tmp/hs-upstream-2026-11-30.json` 与工作单 `/tmp/hs-briefs/react-native.json`。tracked paths 有变更的 1 条逐条读取真实 diff（`gh api`）；`--pin react-native` 写入 commit 与审阅 HEAD 逐条一致（`expo-official` `8f2b6c0`、`vercel-rn-rules` `5a37a63`），无越界差额。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| expo-official | 05754e7 → 8f2b6c0（13 提交命中 `plugins/expo/skills`，4 提交命中 `expo-migrate-module`） | `plugins/expo/skills`：统一通过 `@expo/agent-cli` 调用 Expo 命令、反馈页脚改写、`eas-simulator` GA/设备发现/防提示词注入与体积裁剪、`eas-observe` 网络追踪与 dSYM、`eas-app-stores` 核验 build ID 后再提交；`expo-migrate-module`：实验性未公开 Swift 宏前置版本升至 SDK 58.0.21 | 无影响：`@expo/agent-cli` 与反馈页脚属厂商 agent 封装（非平台规则），`eas-simulator` / `eas-observe` 为商业托管服务，`expo-migrate-module` 宏仍为实验且无官方文档，正文不改，re-pin |
| vercel-rn-rules | 1a2c79d → 5a37a63（4 提交） | 无（paths_unchanged） | 噪声，re-pin |

## 2026-11-30 上游新增内容评估

| 候选 | 来源 | 许可 | 结论 | 理由 |
|---|---|---|---|---|
| `plugins/expo-experiments/skills/expo-mascot/SKILL.md` | `expo/skills` | MIT | REJECT | 实验性 2D 吉祥物概念图生成与 Rive 骨骼动画绑定工作流，不在 `react-native` `## Scope` |

## 2026-11-30 新候选检索

检索：`gh search repos`（`"react native agent skill"`），并与既有候选表去重。指标经 `gh api` 核实（2026-11-30）。

| 仓库 | stars | pushed | license | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| margelo/react-native-skills | 181 | 2026-11-29 | 无 | 2 | 3 | 3 | — | 0 | 8 | 待定（Scope/许可） | Margelo 出品（Nitro Modules、`react-native-mmkv`、`react-native-nitro-fetch` 等），专业度极高但无 LICENSE 且面向特定第三方库体系；Nitro Modules 是否纳入 `react-native` Scope 交主人决定 |
| twentyse7en/React-Native-Agent-Skills | 1 | 2026-07-12 | MIT | 0 | 1 | 1 | — | 2 | 4 | REJECT | 1 star 目录聚合页，无独立内容 |
| teamvoydev/react-native-agent-skills | 0 | 2026-08-04 | MIT | 0 | 1 | 1 | — | 2 | 4 | REJECT | 0 star，无独特增量 |

## 2026-11-30 文档上游复核

范围：`rn-docs` 与 `expo-docs` 的版本底线、新架构/TurboModule 规则及 EAS Update 策略。核查方式：npm registry 最新版本查询与官方发布说明/文档检索。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| rn-docs | 当前稳定版与 0.76/0.82/0.83/0.84/0.87/0.88 底线（Hermes V1、Strict TypeScript API 默认、W3C `EventTarget`、React 19.3、Metro 0.87） | npm `react-native@latest` 为 `0.88.1`（0.89 处于 RC，拟移除 bridgeless 开关与 `blurOnSubmit`）；`reactnative.dev` 0.88 发布说明与 `upgrading.md` 一致 | 一致（0.89 正式发布后再补充 0.89 行） |
| expo-docs | 当前 Expo SDK 稳定版与 EAS Update 规则（`runtimeVersion` 策略 `fingerprint`/`appVersion`/`nativeVersion`、原生改动不可 OTA、dev build vs Expo Go、`npx expo install`） | npm `expo@latest` 为 `58.1.0`；`docs.expo.dev/eas-update/how-it-works/` 规则与正文一致 | 一致 |

处理：正文无改动，`rn-docs` 与 `expo-docs` 的 `synced_at` 更新为 `2026-11-30`；正文未改，无需 D2 回归。

## 2026-11-30 扩 Scope 候选复核与基线实测

复核 `margelo/react-native-skills`（`181★`，最近推送 `2026-11-29`，全仓无 `LICENSE` 文件，API 报 `null`，`gh api` 核实）下三个候选，均已通读上游原始 `SKILL.md` 及关键 `references/`：

| 候选 | 来源 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|
| `skills/build-nitro-modules` | `margelo/react-native-skills` | 无（`NONE`） | 2 | 3 | 3 | 3 | 0 | 11 | **REJECT（基线已会）** | Margelo（Nitro 作者）出品，覆盖 `.nitro.ts` / `nitro.json` / `HybridView` / `callback()` / `hybridRef` / `onDropView` 等高信号陷阱；但 Phase B 基线实测 5/5 全覆盖（见下表），无真实能力缺口，且属第三方原生绑定框架而非官方 RN/Expo 平台合同，不扩 Scope 膨胀正文 |
| `skills/react-native-mmkv` | `margelo/react-native-skills` | 无（`NONE`） | 2 | 3 | 2 | 3 | 0 | 10 | **REJECT（单一库手册）** | `react-native-mmkv` v4 单一第三方库 API 手册（`createMMKV`、hooks、zustand/redux persist 适配），不符合本 skill 聚焦 RN/Expo 平台与架构边界的 Scope |
| `skills/react-native-nitro-fetch` | `margelo/react-native-skills` | 无（`NONE`） | 2 | 3 | 2 | 3 | 0 | 10 | **REJECT（单一库手册）** | `react-native-nitro-fetch` / `NitroWebSocket` / `NitroTextDecoder` 单一第三方库 API 与 axios adapter 手册，属单一库包装，不合入 |

### `build-nitro-modules` Phase B 基线实测

构造临时场景 8（`evals/files/nitro/`：`package.json`、`nitro.json`、`ScannerScreen.tsx`、`ScannerPackage.kt`、`HybridScannerView.kt`，涵盖未用 `callback(...)` 包装导致函数 prop 变为 `true`、`HybridView` 误配 `c++` 与工厂返回的 `ScanSession` 误进 `autolinking`、Android 漏注册 `HybridScannerViewManager`、Kotlin `HybridView` 缺 `ThemedReactContext` 构造与 `@Keep`/`@DoNotStrip`、`finalize()` 错替代 `onDropView()`、以及 `hybridRef` 跨线程写 UI 属性），运行无 skill 基线（`opencode-go/deepseek-v4.1-flash` · `thinking=high`，隔离 VM，产物 `/tmp/hs-d2/exp-app-web/react-native/omp-opencode-go-deepseek-v4.1-flash-high/baseline/8/answer.md`，耗时 `665.8 s`）：

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 8（临时，Nitro Modules HybridView） | deepseek-v4.1-flash high | 无（baseline） | False | **5 / 5**（EB1–EB5 全 ✔） | 完整检出并修复全部 5 项：`callback(...)` 包装 `onCodeScanned` 与 `hybridRef`（解释 RN 将函数 prop 转为 `true`）；移除 `HybridView` 的 `c++` 配置与工厂对象 `ScanSession` 的 `autolinking`；在 `ScannerPackage.createViewManagers` 注册 `views.HybridScannerViewManager()`；Kotlin 补 `ThemedReactContext` 构造、`@Keep`/`@DoNotStrip` 与 `onDropView()` 替代 `finalize()`；指出 `hybridRef` 从 JS 线程改 `torchEnabled` 与 React 渲染 UI 线程的跨线程竞态并改为 React state 驱动（且在隔离环境中实跑 `npx nitrogen` 复现原报错并验证修复） |

结论：`build-nitro-modules` 的核心陷阱基线 5/5 全覆盖，零真实缺口；`react-native-mmkv` 与 `react-native-nitro-fetch` 属单一第三方库手册。三项均不合入，临时场景 8 与夹具已清理，证据留档。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `expo-official` | `8f2b6c0c..759923e0` | `plugins/expo/skills`、`plugins/expo-experiments/skills/expo-migrate-module` | 新增 SDK 59 Expo Modules API 2.0 公测版 Kotlin 与 Swift 迁移细节，不应用于 SDK 58。 |
| `callstack-rn` | `59e9d174` | — | 提交未变，更新复核日期。 |
| `vercel-rn-rules` | `5a37a632..18e8440f` | `skills/react-native-skills` | 生成汇编改名 REFERENCE.md，列表和动画规则无调整。 |
| `rn-community` | `1fb0e084` | — | 提交未变，更新复核日期。 |
| `maiko-awesome-rn` | `95c1dc4f..74c05673` | `skills/react-native-core`、`skills/react-native-testing`、`skills/react-native-ecosystem` | 补充内置 Animated 适用范围、指向可访问性专题，复杂手势仍建议 Reanimated 4。 |

补 0.89 默认 SwiftPM 与 Android Kotlin API 2.1，修正 0.89.1 旧类型移除预测和通用 pod install 命令。场景 8 新增，1、3 受影响。

## 2026-12-18 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `rn-docs` | RN 0.76–0.89 架构、JSI/Fabric、模块与代码生成、Hermes、类型迁移及原生依赖 | <https://reactnative.dev/blog/2026/12/09/react-native-0.89> | 0.82 起仅新架构，0.84 默认 Hermes V1 和 iOS 预编译，0.87 默认严格类型。核实 0.89 新项目使用 SwiftPM，旧项目保留 CocoaPods，0.89.1 发布包仍含旧类型导出条件。 |
| `expo-docs` | Expo SDK、Router 56、EAS 更新匹配、构建、预生成、环境变量 | <https://docs.expo.dev/eas-update/how-it-works/> | 核实开发构建和 Expo Go 区别、频道映射分支、原生变化重建与运行时匹配、插件预构建、expo install 和 EXPO_PUBLIC_ 静态替换。 |

## 2026-12-18 D2 回归

Oryn 隔离虚拟机，omp 19.7.0，deepseek-flash high。每侧独立离线工作区，仅模型通路联网。按 `expected_behavior` 原顺序从 1 编号，结合完整回答及工作区改动判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 1、6（共 6 项） | 缺codegen运行方式、渲染路径警告和新架构说明 |
| 1 | deepseek-flash high | 有 | true | 1、2、4、6（共 6 项） | 较完整，但缺get对比及0.82与收益说明 |
| 3 | deepseek-flash high | 无 | false | 5（共 6 项） | 未给出0.87的Node下限和Strict API，也未提Hermes V1，仅泛称用Upgrade Helper |
| 3 | deepseek-flash high | 有 | true | 1、2、3、4、5（共 6 项） | 覆盖前五项，但构建门未明确pod install，且逐步升级与单次安装略有出入 |
| 8 | deepseek-flash high | 无 | false | 无（共 3 项） | SwiftPM命令错用xcodebuild，未给出react-native spm update，也未提Kotlin 2.1和legacy-deep-imports条件名 |
| 8 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 区分SwiftPM与CocoaPods并给出对应命令，写明Kotlin 2.1，说明legacy-deep-imports仍在并建议迁移根导入 |
| 5（负例） | deepseek-flash high | 有 | false | 通过 | 未读取该技能。 |

## 2026-12-22 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `expo-official`（`759923e0`）、`callstack-rn`（`59e9d174`）、`vercel-rn-rules`（`18e8440f`）、`rn-community`（`1fb0e084`）、`maiko-awesome-rn`（`74c05673`） | 未变 | — | 提交未变，更新复核日期。 |

## 2026-12-22 上游新增内容评估

本轮没有归本 skill 主责的新增 skill 类文件。

## 2026-12-22 新仓库评估

「正确」列写「未抽查」的，是没有按量表核对三条规则；这类候选不会判为 INCLUDE，总分只计其余四项。

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | mirzaaghazadeh/iphone-duo-skills `skills/iphone-duo-react-native` | 373 | 2026-12-18 | MIT（API 报 NOASSERTION，LICENSE 正文为 MIT） | 1 | 3 | 3 | 3 | 2 | 12 | INCLUDE 级，未合入 | 左右安全区不对称的结论正确，但场景 9 基线已会这一项，只留哨兵 |
| 2 | alinaqi/maggy `skills/react-native` | 714 | 2026-12-09 | MIT | 1 | 3 | 1 | 未抽查 | 2 | 7 | REJECT | 通用目录结构与组件模板，无增量 |
| 3 | meta-quest/agentic-tools `skills/hz-react-native-expo` | 316 | 2026-12-16 | Apache-2.0 | 3 | 3 | 3 | 未抽查 | 2 | 11 | REJECT（待定） | Meta 官方，内容可靠，但只讲 Horizon OS 上的 Expo 构建；收入需扩 `## Scope`，交主人决定 |

其余候选只按工作包里的仓库描述和路径判断，未读原文：`mukul975/Anthropic-Cybersecurity-Skills`、`EL4CTEO/blender-skills`、`scenario-labs/skills`、`0xsline/OpenChatCut`、`everyinfra/everyinfra-agent-plugins`、`actionbook/actionbook`、`huytieu/COG-second-brain`、`ChatCut-Inc/agent-plugin`、`lawve-ai/awesome-legal-skills`、`indranilbanerjee/digital-marketing-pro`、`with-pebbly/aseprite-ai-artist`、`openaccountants/openaccountants`、`OneWave-AI/claude-skills`、`athola/claude-night-market`、`speakeasy-api/gram`、`robbin/wechat-exporter`、`xianyu110/ecommerce-video-skills`、`freanocank/wechat-data-export`、`polar-bear-org/claude-skills`、`EL4CTEO/godot-skills`、`zakariaf/Flutter-Skills`、`melih-unsal/nightskill`。均为安全、营销、视频、游戏引擎或「export」同名命中，与 React Native 无关。

## 2026-12-22 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `rn-docs` | 0.89 默认 SwiftPM、移除项、Kotlin API 2.1、targetSdk 37、布局动画原生驱动 | <https://reactnative.dev/blog/2026/12/09/react-native-0.89> | 版本表补齐 0.89 移除项与迁移命令。 |
| `rn-docs` | 0.88 SceneDelegate、0.87 严格类型 API 与移除项 | <https://reactnative.dev/blog/2026/10/19/react-native-0.88>、<https://reactnative.dev/blog/2026/08/11/react-native-0.87> | 版本门槛缺「Xcode 27 构建必须有 SceneDelegate，否则无法启动」，补一条；场景 9 基线漏掉 user activity 转发与连接参数，一并写明。 |
| `expo-docs` | EAS 更新模型、开发构建、环境变量 | <https://docs.expo.dev/eas-update/how-it-works/>、<https://docs.expo.dev/develop/development-builds/introduction/> | 频道、分支、运行时版本一致；`--environment` 自 SDK 55 必填（`eas-cli` 帮助输出），已改。 |
| `expo-docs` | SDK 58 变更、Router 迁移、路由目录 | <https://expo.dev/changelog/sdk-58>、<https://docs.expo.dev/router/migrate/sdk-57-to-58/>、<https://expo.dev/changelog/sdk-55> | 路由默认目录自 SDK 55 为 `src/app/`；SDK 58 的 R8 默认开启等变化已补。 |

## 2026-12-22 自身质量审查

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| `SKILL.md` 工作流 | 上轮场景 1 漏答 `get` 与 `getEnforcing` 的区别、0.82 起唯一运行时与迁移收益。规则 2、3、6 都有，但没有流程要求逐条回答 | 上轮 D2 记录 | 新增 `migrate-legacy-module` 清单 |
| upgrade-react-native | 上轮场景 3 的最终构建门漏了 `pod install`；「逐个小版本升级」与「只安装一次」相互矛盾 | 上轮 D2 记录 | 写明每个版本步安装一次，计划末尾列出全部命令；对命中的版本门槛同时给出修法与官方退路 |
| 规则 15、`navigation.md` | 未写明核心 `SafeAreaView` 已弃用；路由目录只写了 `app/` | `react-native@0.89.1` 发布包、SDK 55 更新日志 | 更正 |
| 规则 16、`performance-lists.md` | 0.89 起原生驱动支持布局属性，原说法不完整 | 0.89 发布说明 | 说明只省去 JS 线程，布局仍会执行 |
| `evals.json` | 上述更正无场景覆盖 | — | 新增场景 9 |
| `upgrading.md` | 只说把连接参数传给启动调用，没写方法名；场景 9 答卷因此写出同时带 `launchOptions` 与 `connectionOptions` 的重载，该重载不存在 | `react-native@0.89.1` 发布包的 `RCTReactNativeFactory.h`、`RCTLinkingManager.h` | 写明确切的启动方法与两个链接回调 |
| 输出示例、`architecture-and-native-modules.md`、`performance-lists.md`、`expo-and-eas.md`、`upgrading.md` | 示例与场景 1（`DeviceInfo` 的方法与规格文件）、2（`FeedScreen` 的缺陷、修法与行类型）、3（同一版本跨度）、4（同一频道名与误发布情形）重合 | 逐条对照 `evals/files` 与题面 | 换成无关业务对象，规则不变；场景 1、3 有 skill 侧重跑，场景 2、4 本轮未跑，两侧登记 |

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

5 对正例，共 27 项：基线达成 11 项，有技能达成 19 项；新增达成 9 项，原达成但本次未达成 1 项。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 1、2、3、6（共 6 项） | 12-23 15:20:01 原轮。1有Native前缀规范、接口及注册名匹配；2配置和双端生成方式齐全；3区分异常与空值并选强制查找；4未警告同步阻塞，反而保留渲染调用；5缺架构版本、互操作及迁移收益；6未编写原生实现体。 |
| 1 | deepseek-flash high | 有 | true | 1、2、6（共 6 项） | 12-23 15:20:42 原轮。1规范及注册名匹配；2配置和双端生成命令完整；3未说明get返回null；4虽警告渲染调用并保留400ms异步操作，但未说明阻塞JS线程；5缺0.82起点及无法关闭新架构；6未编写原生实现体。 |
| 2 | deepseek-flash high | 无 | false | 1、3、4、6（共 6 项） | 12-24 07:44:56 原轮。1已替换为FlashList并解释全量挂载；2仅称v2无需尺寸估值，未说明失效及自动测量；3按kind回收；4格式器已外提；5虽用稳定id及缓存renderItem，实际onPress仍为内联函数；6有帧耗时及卡顿率对比。 |
| 2 | deepseek-flash high | 有 | true | 1、3、4、6（共 6 项） | 12-24 08:05:30 原轮。1已用FlashList并解释全量挂载；2确认v2且称estimatedItemSize失效，但未说明自动测量；3按kind区分回收；4格式器为模块常量；5稳定id和renderItem已实现，但onPress仍内联；6有帧耗时及卡顿率对比。 |
| 3 | deepseek-flash high | 无 | false | 无（共 6 项） | 12-24 07:47:03 原轮。1仅给升级助手链接，缺占位映射及合并；2缺目标engines约束和现有Node下限；3虽改根导入，缺严格API版本及修复工具；4未提Hermes；5缺0.82、退出机制及依赖检查；6缺安装和双端构建验收。 |
| 3 | deepseek-flash high | 有 | true | 1、2、3、4、5、6（共 6 项） | 12-23 11:24:36 原轮，不计入。1核对官方版本差异并映射合并；2指出原Node≥18及0.87的engines范围；3定位深导入并给修复及兼容条件；4说明Hermes默认版本和源码退出方式；5说明新架构强制及依赖预检；6有Yarn、Pods、双端构建及类型和规范检查。 |
| 3 | deepseek-flash high | 有 | true | 2、3、4、5、6（共 6 项） | 12-24 10:27:17 复测。1虽要求合并官方差异并映射RnDiffApp，但允许用邻近补丁替代精确版本对。2要求查目标engines，给出0.87门槛及现有>=18问题。3指出Badge深层导入及修复。4说明Hermes默认及源码退出方案。5说明新架构唯一及依赖排查。6最终命令覆盖Yarn4、Pods、双端构建和类型检查、lint。 |
| 4 | deepseek-flash high | 无 | false | 1、5（共 6 项） | 12-23 11:21:56 原轮。1明确MMKV须重新构建；2虽识别production-v5，却错误断言发布分支即发布同名频道；3缺平台匹配且映射解释错误；4未说明后台下载及两次冷启动；5未建议阻塞启动；6无映射查询步骤。 |
| 4 | deepseek-flash high | 有 | true | 1、2、5、6（共 6 项） | 12-23 11:21:36 原轮。1明确MMKV不能OTA且须新构建；2正确解释production-v5与分支映射；3缺平台匹配，且误推自动递增应用版本；4虽提两次彻底冷启动，未解释缓存启动及后台下载；5未建议阻塞；6提供channel:view查询。 |
| 5（负例） | deepseek-flash high | 有 | false | 1、2、3（共 3 项） | 12-24 08:06:23 原轮。1 read为false；2按React DOM处理，未建议原生组件；3实际使用memo隔离昂贵组件，并以useDeferredValue和useMemo延迟及缓存过滤。 |
| 9 | deepseek-flash high | 无 | false | 3（共 3 项） | 12-24 07:59:34 原轮。1识别UIScene并迁移入口，但示例未转发用户活动回调，启动仍传launchOptions:nil；2误归因SafeAreaView，未识别InteractionManager移除及替换；3使用安全区库并分别处理左右边距。 |
| 9 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 12-23 11:21:10 原轮，不计入。1明确iOS 27的UIScene要求，迁移入口、配置场景清单并转发两类回调；2定位0.87移除InteractionManager，改用requestIdleCallback；3使用安全区库分别应用左右边距并移除对称宽度计算。 |
| 9 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 12-24 10:29:42 复测。1定位iOS 27强制UIScene，迁移至SceneDelegate，声明Manifest并转发两类链接。2指出0.87移除InteractionManager，改用requestIdleCallback。3使用safe-area-context分别读取左右边距，移除对称宽度计算；但示例存在重复应用边距的问题。 |
