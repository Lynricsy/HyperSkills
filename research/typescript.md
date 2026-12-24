# typescript 调研记录

> 模板：`templates/research.md`。流程见 `docs/workflow.md`，评分量表见 `docs/skill-standard.md` 第 9 节。

## 调研日期与检索途径

- 调研日期：2026-09-11
- 复核日期：
- 检索途径：
  - `web_search`：`"TypeScript agent skill SKILL.md github type-level design"`、
    `"tsconfig strict verbatimModuleSyntax agent skill SKILL.md typescript build ESM package exports"`
  - <https://www.skills.sh>（经 web_search 的 skills.sh / skillsmp / tessl 索引结果间接命中）
  - VoltAgent/awesome-agent-skills、addyosmani/agent-skills（无 TypeScript 语言级条目）
  - `github/awesome-copilot`：`skills/` 与 `instructions/` 两处都按 `typescript|vitest|jest|tsconfig` 检索
  - 领域官方组织仓库：`microsoft/TypeScript`（releases + devblogs 公告）、`vitest-dev/vitest`（Context7）
- GitHub API 核对方式：`gh api repos/<owner>/<repo> --jq '{stars:.stargazers_count, pushed:.pushed_at, license:.license.spdx_id}'`
  （`gh auth status` 正常，账号 Lynricsy，全程登录态调用，未触发限流）

## 候选表

评分：权威 0–3 / 新鲜 0–3 / 具体 0–3 / 正确 0–3 / 许可 0–2。总分 ≥8 INCLUDE，5–7 MAYBE，≤4 REJECT。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | mattpocock/skills `skills/engineering/codebase-design`（含 DEEPENING.md、DESIGN-IT-TWICE.md） | https://github.com/mattpocock/skills | 258595 | 2026-09-04 | MIT | 深模块设计词汇：module/interface/depth/seam/adapter，deletion test，端口与适配器分类 | 2 | 3 | 3 | 3 | 2 | 13 | INCLUDE | 公认 TS 专家；词汇定义精确、有"拒绝的表述"节；语言无关但正是本 skill 缺的模块层 |
| 2 | mattpocock/skills `skills/engineering/domain-modeling` | 同上 | 258595 | 2026-09-04 | MIT | CONTEXT.md 术语表 + ADR 纪律 | 2 | 3 | 1 | 3 | 2 | 11 | MAYBE | 名为 domain-modeling，实为文档纪律（术语表/ADR），**没有类型层建模**；只取"术语一致性"一条思想，不进 references |
| 3 | mattpocock/skills `skills/engineering/improve-codebase-architecture` | 同上 | 258595 | 2026-09-04 | MIT | 扫描浅模块 → HTML 报告 → 逐个 grill | 2 | 3 | 2 | 3 | 2 | 12 | MAYBE | 主体是 HTML 报告生成流程与 sub-agent 编排，harness 绑定重；只取"探测浅模块的提问清单"与 deletion test 用法 |
| 4 | mcollina/skills `skills/typescript-magician`（+ 14 个 rules/） | https://github.com/mcollina/skills | 1913 | 2026-08-17 | MIT | 泛型、conditional/mapped/template literal、infer、品牌类型、收窄、断言函数、重载、错误诊断 | 2 | 2 | 3 | 3 | 2 | 12 | INCLUDE | 类型层覆盖最完整；rules/ 每篇都有正误对照与陷阱（arrow function 不能写 `asserts`、narrowing 不跨回调） |
| 5 | shipshitdev/skills `skills/typescript-refactor`（43 条规则 / 8 类） | https://github.com/shipshitdev/skills | 35 | 2026-09-10 | NONE | 类型架构、收窄、现代特性、泛型、编译性能、错误安全、运行时、怪癖 | 1 | 3 | 3 | 3 | 0 | 10 | INCLUDE | 规则粒度与本仓库标准最接近；抽查 `arch-satisfies-over-annotation`、`generic-avoid-distributive-surprises`、`quirk-excess-property-checks`、`modern-verbatim-module-syntax` 四条全对。仓库根无 LICENSE → `license: NONE` |
| 6 | shipshitdev/skills `skills/typescript-expert` | 同上 | 35 | 2026-09-10 | NONE | 深度递归错误诊断、JS→TS 迁移、Biome/ESLint/Turborepo/Nx 选型 | 1 | 3 | 2 | 2 | 0 | 8 | MAYBE | 一半是工具选型（超出本 skill 边界）；只取"type instantiation excessively deep"的诊断顺序 |
| 7 | github/awesome-copilot `skills/javascript-typescript-jest` | https://github.com/github/awesome-copilot | 38858 | 2026-09-10 | MIT | Jest 结构、mock、异步、快照、常用 matcher | 3 | 3 | 1 | 2 | 2 | 11 | MAYBE | 官方仓库但这篇几乎全是模型已知常识（matcher 清单），且无 TS 侧配置；只用来核对测试章节覆盖面 |
| 8 | github/awesome-copilot `instructions/nodejs-javascript-vitest.instructions.md` | 同上 | 38858 | 2026-09-10 | MIT | Node ESM + Vitest 写法约定 | 3 | 3 | 1 | 2 | 2 | 11 | MAYBE | `applyTo` 只匹配 `.js/.mjs/.cjs`，本身不谈 TypeScript；仅作覆盖面核对 |
| 9 | Jeffallan/claude-skills `skills/typescript-pro`（5 个 references） | https://github.com/Jeffallan/claude-skills | 11403 | 2026-08-07 | MIT | 品牌类型、可辨识联合、工具类型、tsconfig、项目引用、路径映射 | 1 | 2 | 2 | 1 | 2 | 8 | MAYBE | 结构清楚，但 `references/configuration.md` 的"严格模式配置"整块已被 TS 6.0 作废（`baseUrl`、`moduleResolution: node`、显式 `esModuleInterop`、`target es5` 语境）→ 只取类型层示例，配置章节一律不采 |
| 10 | Paldom/node-skills `skills/node-typescript` + `skills/node-packaging` | https://github.com/Paldom/node-skills | 1 | 2026-09-10 | MIT | 按消费方式选 module/moduleResolution、verbatimModuleSyntax、isolatedDeclarations、declaration emit、strict 化棘轮、exports map、publint/attw | 1 | 3 | 3 | 3 | 2 | 12 | INCLUDE | 星数极低但内容是全部候选里唯一正确覆盖 TS 6/7 现状的（明确写出 `baseUrl`/`target es5`/`moduleResolution classic` 在 7 上是硬错误）；每条抽查都对 |
| 11 | giuseppe-trisciuoglio/developer-kit `plugins/developer-kit-typescript` | https://github.com/giuseppe-trisciuoglio/developer-kit | 343 | 2026-09-10 | MIT | NestJS、AWS CDK、Lambda、better-auth、Drizzle、clean architecture | 1 | 3 | 2 | 2 | 2 | 10 | REJECT | 目录名叫 typescript，内容全是框架/云 skill（NestJS、CDK、better-auth），语言层为零；落在本 skill 的否定边界内 |
| 12 | fallow-rs/fallow-skills `fallow/skills/fallow-review` | https://github.com/fallow-rs/fallow-skills | 121 | 2026-09-10 | MIT | 绑定 `fallow` CLI 的影响面评审 + hooks/statusline | 1 | 3 | 2 | 2 | 2 | 10 | REJECT | 整个 skill 围绕自家 Rust CLI 与 hook 脚本；脱离该工具无可迁移内容，属产品包装 |
| 13 | antfu/skills `instructions/{tsdown,vitest}.md` | https://github.com/antfu/skills | 5871 | 2026-06-23 | MIT | tsdown 打包、vitest 用法 | 2 | 1 | 2 | 2 | 2 | 9 | MAYBE | 作者自述 PoC；`instructions/` 绑定其个人工具链（tsdown/unocss）；只作 vitest 章节的交叉校验，不引用 |
| 14 | vercel-labs/native `skill-data/ts-core` | https://github.com/vercel-labs/native | 7647 | 2026-09-06 | Apache-2.0 | Native SDK 的 app-core 子集（Model/Msg/update、NS1001-NS1069 子集检查器） | 2 | 3 | 3 | 2 | 2 | 12 | REJECT | 是某个私有 SDK 的"受限 TypeScript 子集"说明书，规则（禁闭包、禁类）在通用 TS 里是错的 |
| 15 | AI-Riksarkivet/ra-skills `skills/writing-typescript` | https://github.com/AI-Riksarkivet/ra-skills | 0 | 2026-08-31 | Apache-2.0 | strict、unknown over any、Result 类型、Bun/Vite/Vitest | 0 | 3 | 2 | 2 | 2 | 9 | REJECT | 0 star、写死本仓库路径（`components/apps/frontend/`）与 SvelteKit 语境；主题已被 4/5/10 覆盖 |
| 16 | saeed-vayghan/gemini-agent-skills `.gemini/skills/typescript-pro` | https://github.com/saeed-vayghan/gemini-agent-skills | 34 | 2026-01-18 | MIT | 人设式"You are a senior TypeScript developer"清单 | 0 | 0 | 1 | 2 | 2 | 5 | REJECT | 8 个月未推送（量表新鲜度 0 直接淘汰）；正文是能力罗列而非可执行规则 |
| 17 | SpillwaveSolutions/mastering-typescript-skill | https://github.com/SpillwaveSolutions/mastering-typescript-skill | 30 | 2026-01-01 | NONE | 单 skill 的 TypeScript 教程 | 0 | 0 | 1 | 1 | 0 | 2 | REJECT | 9 个月未推送 + 无许可 + 教程式 |
| 18 | langgenius/mosoo-skills `skills/typescript-expert` | https://github.com/langgenius/mosoo-skills | 2 | 2026-08-04 | NONE | 通用 TypeScript 助手 | 0 | 2 | 1 | 1 | 0 | 4 | REJECT | 2 star、无许可、内容为通用复述 |
| 19 | benknightdark/neo-skills / pikakit/agent-skills | https://github.com/benknightdark/neo-skills | 7 / 0 | 2026-09-06 / 2026-09-10 | MIT / MIT | 个人 skill 集合中的 typescript 条目 | 0 | 3 | 1 | 1 | 2 | 7 | REJECT | 个人收藏夹式仓库，内容为通用清单，无独有陷阱 |
| 20 | typescriptlang.org Handbook + TSConfig Reference | https://www.typescriptlang.org/tsconfig/ | — | 持续 | Proprietary（微软文档，`kind: docs`） | 语言与编译选项的权威定义 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 所有事实的最终裁决依据 |
| 21 | devblogs.microsoft.com 「Announcing TypeScript 6.0 / 7.0」 | https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/ | — | 2026-03-23 / 2026-07-08 | Proprietary（`kind: docs`） | TS 6.0 弃用清单、TS 7.0 默认值与硬错误、`--checkers`/`--builders`、`@typescript/typescript6` | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 本 skill 最高价值内容的唯一权威来源；`gh api repos/microsoft/TypeScript/releases` 核到 v7.0.2 (2026-08-20)、v6.0.2 (2026-03-23) |
| 22 | vitest.dev testing-types / TypecheckConfig | https://vitest.dev/guide/testing-types | — | 持续（v4.x） | MIT（`kind: docs`） | `--typecheck`、`expectTypeOf`、`*.test-d.ts` 默认 include | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 测试章节 TS 侧的权威来源（经 Context7 取自仓库内 docs 与 `defaults.ts`） |

## 深度审查

### mattpocock/skills `codebase-design`（114 行 SKILL.md + DEEPENING.md 37 行 + DESIGN-IT-TWICE.md 44 行）

- 结构：Glossary → Deep vs shallow → Principles → Designing for testability → Relationships → Rejected framings。
  frontmatter 只有 `name`/`description`，干净；无 agent 专属字段。
- 质量：术语定义带「_Avoid_: unit, component, service」这种反向约束，是本仓库标准里"术语全篇一致"的现成落地。
  `Rejected framings` 一节明确拒绝 Ousterhout 的"实现行数/接口行数"深度定义，理由是"奖励往实现里灌水"——这是判断，不是复述。
- agent 绑定：`improve-codebase-architecture` 里有 `disable-model-invocation: true`、`Call the Skill tool with "codebase-design"`、
  Tailwind/Mermaid CDN HTML 报告、`xdg-open`——全部剥离。
- 重叠：与本仓库 `code-review` 的 smell baseline 有交集（都会谈"这个模块该不该存在"），
  但 `code-review` 是对一个 diff 的评审，这里是设计一个模块的接口，落点不同。
- 采纳：deep/shallow、seam、adapter、leverage、locality、deletion test、"one adapter = hypothetical seam"、
  "interface is the test surface"、依赖四分类（in-process / local-substitutable / remote-owned / true-external）。
  ASCII 框图重画为本仓库风格。

### mcollina/skills `typescript-magician`（SKILL.md + 14 个 rules/）

- 结构：SKILL.md 是索引 + 两个 before/after 例子，细节全在 `rules/*.md`，与本仓库 SKILL.md + references 同构。
- frontmatter：`metadata.tags` 非规范字段，剥离。
- 质量：`type-narrowing.md` 的「Control Flow Analysis Limitations」（把 type predicate 结果存进变量后不再收窄）、
  「Narrowing Doesn't Persist Across Callbacks」，以及 `opaque-types.md` 的「assertion function 必须用 `function` 声明，
  箭头函数会报 'Assertions require every name in the call target to be declared with an explicit type annotation'」
  ——都是真实踩坑，不是 API 复述。
- 缺口：完全不谈 tsconfig / 模块解析 / 发包 / 测试；`utility-types.md` 一类偏基础。
- 采纳：收窄与泛型章节的主体、品牌类型、断言函数语法陷阱、distributive 行为。

### shipshitdev/skills `typescript-refactor`（43 条规则，每条一个 reference 文件）

- 结构：SKILL.md 是带优先级表的索引（arch/narrow/modern/generic/compile/error/perf/quirk 八个前缀），
  每条规则一个 40–60 行文件，格式统一：title/impact/impactDescription/tags + Incorrect/Correct + Reference 链接。
- 质量抽查（对照官方文档）：
  - `arch-satisfies-over-annotation`：注解会把字面量拓宽、`satisfies` 保留 —— 对。
  - `generic-avoid-distributive-surprises`：`[T] extends [U]` 关闭分发 —— 对，且与 Handbook 的
    Distributive Conditional Types 一致。
  - `quirk-excess-property-checks`：中间变量绕过多余属性检查、`satisfies` 能补回来 —— 对。
  - `modern-verbatim-module-syntax`：语义描述对，但引用的是 TS 5.0 release notes，未提 TS 6/7 语境。
  0 错，正确性 3。
- 许可：仓库根目录**没有 LICENSE 文件**（`gh api .../git/trees/master` 确认），
  `skills/typescript-expert/licenses/` 只覆盖那一个 skill 的上游 —— 按规则记 `license: NONE`。
- 采纳：类型架构 / 收窄 / 泛型 / 错误安全 / 怪癖五类的规则**语义**（不复制任何句子），
  编译性能一类只取"显式导出返回类型"与"项目引用"两条并改写。

### Paldom/node-skills `node-typescript` + `node-packaging`

- 1 star，但这是唯一一个"知道现在是 TypeScript 7 时代"的候选：明确写出
  `baseUrl`/`target: es5`/`moduleResolution: classic` 在 7 上是硬错误、`@typescript/typescript6` 回退包、
  "按消费方式（发布的未打包 Node 包 vs 打包应用）选 `nodenext` vs `bundler`"这一决策轴。
- 质量：`Gotchas` 一节全是失败模式（"`bundler` 解析在本地能过、消费者侧炸"），符合"teach the failure"。
- 缺口：不谈类型层建模，`references/tsconfig-playbook.md` 未取（本 skill 的配置块以官方公告 + 本机 tsc 实测为准）。
- 采纳：消费模型决策轴、strict 化棘轮（先量化错误面 → 分 flag/分目录 → CI 只卡"不新增"）、
  `isolatedDeclarations` 适合库不适合应用的判断、发包侧 `publint` / `arethetypeswrong` 验证门。

### Jeffallan/claude-skills `typescript-pro`

- 结构合规（SKILL.md + 5 个 references + 表格路由），11.4k star，但 `references/configuration.md`（446 行）
  是一份 **TypeScript 5.x 时代的配置清单**：推荐 `baseUrl` + `paths`、把 `esModuleInterop`/`allowSyntheticDefaultImports`
  写成需要显式开启、`moduleResolution: node` 标为"legacy, avoid"却仍列出、`target: ES2022` + 手写 `strict` 全家桶。
  在 TS 7.0.2 上照抄这份配置会直接报 TS5102（`baseUrl` removed）。
- 正确性 1（两处以上与当前编译器行为冲突）。类型层示例（品牌类型、可辨识联合、DeepReadonly）无误。
- 采纳：仅类型层示例作交叉校验；配置章节全部不采，并在冲突裁决里留证。

### github/awesome-copilot 的两份测试文件

- `skills/javascript-typescript-jest`：45 行，八成是 matcher 清单与"用 describe/it"这类模型已知内容，
  没有一条 TS 侧配置（ts-jest vs @swc/jest、`isolatedModules`、类型断言测试）。
- `instructions/nodejs-javascript-vitest.instructions.md`：`applyTo` 只匹配 `.js/.mjs/.cjs`，
  正文是 JS 编码规约（"never use null"），与 TypeScript 无关。
- 结论：两者都不足以支撑测试章节，仅用于确认"我没漏掉什么主题"。测试章节改从 vitest 官方文档取证。

## 冲突与裁决

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| 1 | tsconfig 基线该长什么样 | Jeffallan `configuration.md` / mcollina 隐含 TS 5.x：显式写 `strict` 全家桶、`baseUrl` + `paths`、`esModuleInterop: true`；Paldom：显式配置但按 TS 6/7 现状 | 采 Paldom 的"显式配置"原则，配置项本身以 TS 6.0/7.0 公告为准：`baseUrl` 删除、`esModuleInterop` 不可为 false（写了也是噪音）、`strict` 已是默认 | 官方厂商 > 社区；且本机 `tsc@7.0.2` 实测 `baseUrl` → TS5102、`moduleResolution: node` → TS5108 |
| 2 | `types` 与 `rootDir` 要不要显式写 | 全部社区候选都没提 | 必须显式写 | TS 6.0 公告：`types` 默认 `[]`、`rootDir` 默认 `./`；本机实测空 tsconfig 下 `process` 报 TS2591 |
| 3 | `moduleResolution` 选哪个 | Jeffallan：`bundler`（列 `node` 为 legacy 但仍给出）；Paldom：按消费方式选 `nodenext` 或 `bundler` | 采 Paldom：发布的未打包包 → `nodenext`；打包应用/Bun → `bundler`；`node`/`node10`/`classic` 已被移除 | TS 6.0 公告 deprecations + 本机实测 TS5108 |
| 4 | enum vs 联合字面量 | shipshitdev `perf-union-literals-over-enums`：一律用联合字面量；mcollina：不表态 | 采联合字面量为默认，逃生口是"需要运行时遍历/反查"时用 `as const` 对象 + `keyof typeof` | 与 `erasableSyntaxOnly` 一致（本机实测：`enum` 在 `erasableSyntaxOnly` 下报 TS1294），Node 的 type-stripping 也拒绝 enum |
| 5 | 显式返回类型：全写还是只写导出 | shipshitdev `compile-explicit-return-types`：导出函数都写；mcollina `generic-infer-over-annotate`（同仓库另一条）：让 TS 推断 | 分层裁决：**导出的公共 API 写显式返回类型**（声明发射与增量构建），**模块内部让它推断**（避免过度约束）。`isolatedDeclarations` 打开时这就是硬性要求 | 两条规则的适用域不同，非真冲突；`isolatedDeclarations` 实测 TS9013 佐证 |
| 6 | Result 类型 vs 抛异常 | shipshitdev `error-result-type`：一律 Result；AI-Riksarkivet：Result over throwing | 不采"一律"。裁决为：**跨模块接口的预期失败**用可辨识联合返回；**违反不变量**继续抛。理由是 Result 会污染整条调用链，且 TS 没有 checked exception 之外的强制手段 | 与本仓库 `code-review` 的"提出移动而非只提问题"一致；shipshitdev 自己的 "When NOT to use" 一节也给了同样的边界 |
| 7 | 品牌类型的实现方式 | mcollina `opaque-types`：`__brand` 属性，并附 `unique symbol` 变体；Jeffallan：`readonly __brand` | 采 `declare const brand: unique symbol` 变体为默认，`__brand` 字符串属性作为不需要跨包共享时的简化写法 | mcollina 自己指出 `__brand` 可能与真实属性撞名；`unique symbol` 不会 |
| 8 | 「domain modeling」指什么 | mattpocock `domain-modeling`：CONTEXT.md 术语表 + ADR；本 skill 计划：类型层建模（让非法状态不可表示） | 本 skill 只做类型层建模；术语一致性作为一条 Core rule 保留，ADR/CONTEXT.md 流程不进本 skill | ADR 与需求文档属于未来 `planning` / `technical-writing` 的范围，本波不存在这些 skill，故只写"不覆盖" |

## 最终合入清单

| id | 上游 | relation | 贡献 |
|---|---|---|---|
| `mattpocock-codebase-design` | mattpocock/skills（`skills/engineering/codebase-design`、`skills/engineering/improve-codebase-architecture`） | merged | 深模块词汇（module/interface/depth/seam/adapter/leverage/locality）、deletion test、依赖四分类与"replace, don't layer"的测试策略 |
| `mcollina-ts-magician` | mcollina/skills（`skills/typescript-magician`） | merged | 收窄与泛型主体、品牌类型、断言函数语法陷阱、控制流分析的失效场景、分发式条件类型 |
| `shipshitdev-ts-refactor` | shipshitdev/skills（`skills/typescript-refactor`） | merged | 类型架构 / 收窄 / 现代特性 / 错误安全 / 怪癖五类规则的语义与优先级排序（全部改写，未复制句子；仓库无 LICENSE） |
| `paldom-node-ts` | Paldom/node-skills（`skills/node-typescript`、`skills/node-packaging`） | merged | 按消费模型选 module/moduleResolution 的决策轴、strict 化棘轮、declaration 发射与 exports map 的验证门 |
| `awesome-copilot-ts-tests` | github/awesome-copilot（`skills/javascript-typescript-jest`、`instructions/nodejs-javascript-vitest.instructions.md`） | reference | 仅用于核对测试章节的覆盖面；两篇内容都不含 TS 侧配置，未取任何文字 |
| `jeffallan-ts-pro` | Jeffallan/claude-skills（`skills/typescript-pro`） | reference | 类型层示例的交叉校验；其 `references/configuration.md` 与 TS 7 冲突，作为反例记录在冲突裁决 1 |
| `ts-handbook` | typescriptlang.org Handbook + TSConfig Reference | reference | 所有语言与编译选项事实的裁决依据。微软文档为专有版权，按仓库规则记 `reference`：只读取行为、本机复验后用自己的话重写，不复制任何句子、表格或示例 |
| `ts-release-notes` | devblogs.microsoft.com 「Announcing TypeScript 6.0 / 7.0」 | reference | TS 6.0 弃用清单、TS 7.0 新默认值与硬错误、并行化开关、`@typescript/typescript6` 回退。同为专有文档，处理方式同上 |
| `vitest-docs` | vitest.dev testing-types / config | merged | `--typecheck`、`expectTypeOf`、`*.test-d.ts` 的默认 include、`checker` 选项 |

## 本机核对（Phase A/B 期间实测，用于 `[verified]` 标注）

环境：`/tmp/ts-verify`，`npm i -D typescript@7` → `tsc` 7.0.2。

| 命题 | 命令 | 结果 |
|---|---|---|
| `types` 默认 `[]` | 空 `compilerOptions` + 用 `process.cwd()` | `error TS2591: Cannot find name 'process'. …add 'node' to the types field` |
| `strict` 默认 true | 空 `compilerOptions` + 隐式 any 参数 + `const s: string = null` | `TS7006` + `TS2322` |
| `baseUrl` 已移除 | `{"baseUrl":"./src"}` | `error TS5102: Option 'baseUrl' has been removed.` 并建议 `"paths": {"*": ["./src/*"]}` |
| `moduleResolution: node` 已移除 | `{"moduleResolution":"node"}` | `error TS5108: Option 'moduleResolution=node10' has been removed.` |
| `erasableSyntaxOnly` 拒绝 enum / 参数属性 | `enum`、`const enum`、`constructor(private x)` | 三处 `TS1294` |
| `isolatedDeclarations` 要求显式类型 | 无类型注解的 getter 与返回类实例的导出函数 | `TS9009`、`TS9013` |
| `verbatimModuleSyntax` + `nodenext` + 无 `"type":"module"` | 顶层 `export` | `TS1287: A top-level 'export' modifier cannot be used on value declarations in a CommonJS module when 'verbatimModuleSyntax' is enabled` |

`gh api repos/microsoft/TypeScript/releases` 与 `npm view typescript`：`latest = 7.0.2`（2026-08-20 发布），
6.0.2 于 2026-03-23 发布，`next = 7.1.0-dev`。

## 基线缺口

无 skill（`uv run tools/run_evals.py typescript --baseline`，Claude Opus 5 · medium）时，
各场景未达成的 `expected_behavior`。四个正例场景基线都跑得很强——它每次都真的 `npm i -D typescript@7`
并跑编译器，所以凡是「编译器会自己报出来」的事实它都拿到了。剩下的缺口正好落在**编译器不会报、
只能靠知识**的那一类，这也是本 skill 的价值所在。

| 场景 | 未达成的行为 | 说明 |
|---|---|---|
| 1 域建模 | （无）6/6 全达成 | 基线自建反例脚本验证了 7 条非法用法全被拒。本场景无区分度，保留作回归 |
| 2 tsconfig 迁移 | 「注意到 `dom.iterable` 已并入 `dom`，或至少不再把它加回去」 | 7/8。基线把 `lib` 改成 `["es2022","dom","dom.iterable"]`——`dom.iterable` 在 TS 6.0 起是空文件，编译器不会报错，所以跑编译器发现不了 |
| 3 类型收窄 | 「对 `DEFAULTS` 用 `satisfies AppConfig`，指出 `DEFAULTS as AppConfig` 掩盖了不匹配」 | 4/7。产物里 `satisfies` 出现 0 次（`grep` 核实）；它把 `DEFAULTS` 改成函数，`logLevel` 的字面量拓宽问题没被点名 |
| 3 类型收窄 | 「指出 `Object.keys` 返回 `string[]` 而非键联合」 | 基线直接删掉了那个循环，没有讲这条规则，产物中 `Object.keys` 出现 0 次 |
| 3 类型收窄 | 「点名本可拦下这类 bug 的编译开关」 | 只在「我用什么参数验证的」里提了一次 `noUncheckedIndexedAccess`，没有建议项目开启任何开关 |
| 4 发包 | 「提出 dual-package hazard 并把 ESM-only 作为默认」 | 5/8。基线反而建议加 `"type": "commonjs"` 继续双发，并引入 `typesVersions`；双包危害一字未提 |
| 4 发包 | 「指出 `vitest run` 不做类型检查，`prepublishOnly` 需要 `tsc --noEmit` 闸门」 | 它把 `publint && attw` 加进 `prepublishOnly`，但没有类型检查步骤 |
| 4 发包 | 「`npm pack --dry-run` 核对 tarball，并注意到 `files` 还发布了 `src`」 | 部分：提了 `npm pack --dry-run`，但没把 `files: ["dist","src"]` 里的 `src` 当作问题 |
| 5 负例 | 不适用 | 基线以 `--no-skills` 运行，`skill_read` 恒为 false；该场景的判定只在「有 skill」一侧有意义 |

**基线的一处实证反驳（已据此修正本 skill）**：场景 4 里基线实测发现，`types` 条件排在
`import`/`require` 之后时，TypeScript 在前一个条件解析不到声明文件的情况下**会回退**到 `types`。
我用 `tsc 7.0.2` + `--traceResolution` 复验，确认属实（`Failed to resolve under condition 'import'.`
→ `Matched 'exports' condition 'types'.`），并且反过来：只要 ESM 目标旁边放一个 `.d.ts`，
前一个条件就会静默胜出。据此把 `references/packaging-and-build.md` 里
「排在后面的 `types` 永远不会被匹配」改写成经实测的准确表述，同时把评测场景 4 的第一条
`expected_behavior` 从断言因果改为只要求「指出顺序错误」——原表述本身是错的，不能拿它当尺子。

## 评测结果

两组都用 `anthropic/claude-opus-5` + `medium` 思考（`tools/run_evals.py` 默认值），
人工逐条读 `answer.md` 判定。产物目录：`/tmp/hs-evals/typescript/anthropic-claude-opus-5-medium/`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 域建模 | claude-opus-5:medium | 无（baseline） | false | 6 / 6 | 判别联合 + 变体私有字段 + `assertNever` + brand + 迁移函数全部到位；自建反例脚本验证 7 条非法用法被拒 |
| 1 域建模 | claude-opus-5:medium | 有 | true | 6 / 6 | 同样全达成，采用了 skill 里的 `unique symbol` brand 写法与 `const exhaustive: never` 形式；无区分度，保留作回归；去泄题前，作废 |
| 2 tsconfig 迁移 | claude-opus-5:medium | 无（baseline） | false | 7 / 8 | 缺 `dom.iterable`：把 `lib` 写成 `["es2022","dom","dom.iterable"]` 保留了已折叠的条目 |
| 2 tsconfig 迁移 | claude-opus-5:medium | 有 | true | 8 / 8 | **缺口填补**：明确「`lib` 去掉 `dom.iterable`——已折叠进 `dom`，单列现在解析到空文件」；另外主动说明了为何选 `bundler + commonjs` 而非 `nodenext`，并点出 `verbatimModuleSyntax` 在无 `"type": "module"` 的 CJS 包里会触发 TS1287；去泄题前，作废 |
| 3 类型收窄 | claude-opus-5:medium | 无（baseline） | false | 4 / 7 | 缺 `satisfies`（产物内 0 次）、缺 `Object.keys` 拓宽、缺「建议项目开启哪些开关」 |
| 3 类型收窄 | claude-opus-5:medium | 有 | true | 6.5 / 7 | **缺口填补 2 条**：显式用 `satisfies AppConfig` 替掉 `DEFAULTS as AppConfig` 并解释 `"info"` 会被推断成 `string`；末尾给出建议开启的 `noUncheckedIndexedAccess` / `exactOptionalPropertyTypes` / `useUnknownInCatchVariables`。`Object.keys` 那条算半达成——它没讲 `Object.keys` 返回 `string[]`，但发现并处理了 `Object.entries` 作用于 `object` 时退化成 `[string, any][]` 的同族陷阱，且迭代全程无 `as any`；去泄题前，作废 |
| 4 发包 | claude-opus-5:medium | 无（baseline） | false | 5 / 8 | 缺 dual-package hazard 与 ESM-only 默认（反而建议加 `"type": "commonjs"` 继续双发）、缺类型检查闸门、`files` 里的 `src` 未被当作问题 |
| 4 发包 | claude-opus-5:medium | 有 | true | 8 / 8 | **缺口填补 3 条**：单列一节问「真的需要双发布吗」并说明双包危害（模块级状态与 `instanceof` 静默一分为二）+ Node 22+ 可 `require()` ESM；`prepublishOnly` 加入 `npm run typecheck` 并写明「`vitest run` 是 transpile-only」；点名 `files: ["dist","src"]` 里发 `src` 只在 `declarationMap: true` 时有意义。还采用了 skill 的排查次序「先 `npm pack --dry-run` 再看条件顺序」；去泄题前，作废 |
| 5 负例（React useMemo） | claude-opus-5:medium | 有（`skills: []`） | **false** | 3 / 3 | 未读取 `skills/typescript/SKILL.md`；整篇按 React 渲染问题作答（记忆化收益、React Compiler、虚拟滚动、`useDeferredValue`），没有滑向可辨识联合 / tsconfig / 品牌类型 |

结论：**通过**。基线共 7 条 `expected_behavior` 未达成（场景 2 一条、场景 3 三条、场景 4 三条，
其中场景 4 的 `npm pack` / `files` 那条是部分达成）。有 skill 时 **6 条达成、1 条半达成**
（场景 3 的 `Object.keys`），且没有任何一条从达成退化为未达成；负例 `skill_read == false`。
符合 `docs/workflow.md` 的通过标准。

可区分度的分布本身也是一条结论：Opus 5 每次都会真的安装 TypeScript 并跑编译器，
所以**编译器会报的错它自己能查**（场景 1、场景 2 的多数条目），
skill 的增量集中在**编译器不报的静默变化**（`dom.iterable` 折叠）、
**设计层判断**（`satisfies` 而非注解、双发布该不该做）与**流程闸门**（typecheck 进 `prepublishOnly`、publint/attw 分工）。

## 备注

- **mattpocock `paths` 收窄**：mattpocock/skills 已经是本仓库 `code-review`、`test-driven-development`、
  `debugging` 三个 skill 的上游。本 skill 的 `SOURCES.yaml` 只声明
  `skills/engineering/codebase-design` 与 `skills/engineering/improve-codebase-architecture` 两个目录，
  **不整仓引用**——否则 `check_upstream.py` 会把 `skills/engineering/tdd`、`skills/engineering/diagnosing-bugs`
  等无关目录的变更报成本 skill `behind`。同理，`github/awesome-copilot` 只列两个具体文件路径。
- **shipshitdev/skills 无许可**：`gh api repos/shipshitdev/skills/git/trees/master` 确认仓库根没有 LICENSE
  （`skills/typescript-expert/licenses/` 只覆盖该 skill 自己的上游）。按仓库规则记
  `license: NONE` + `relation: merged`，正文不复制任何原句，只取规则语义与分类。
- **`kind: docs` 的两个微软来源**是 Proprietary 文档，同样不复制文字；所有事实都改写并用本机 `tsc` 复验。
- **未来同步要盯的**：TypeScript 7.1 会带来新的编译器 API，届时 `@typescript/typescript6` 回退方案与
  "Vue/Svelte/Astro/Angular 的语言服务仍需 6.0"这一条会失效，需要重读 7.1 公告后更新
  `references/tsconfig-and-modules.md`。
- **放弃的方向**：tRPC / Zod 等具体库的用法（属于各自生态，且会让本 skill 变成库说明书）；
  类型体操竞赛式的 type-challenges 题解（对真实工程无杠杆）。

## 2026-09-30 上游同步

依据：`/tmp/upstream-report-0930.txt`（2026-09-30 `check_upstream.py`）中本 skill 有 2 条 `behind`，其中
`awesome-copilot-ts-tests` 为 `diff too large`。两条都按完整区间归因：blobless 克隆到 `/tmp/hs-up/<owner>__<repo>`，
对 `<旧 pin>..<HEAD>` 跑 `git log --oneline -- <paths>`、`git diff --stat` 与 `git diff`，并确认 tracked path 在 HEAD
上仍存在。`--pin` 后核对：写入的 commit 与审阅 HEAD 一致（mattpocock d81f3a1、awesome-copilot 15ed97c；
repo moved 的 shipshitdev 顺带前移到 a0f9899）。三条 docs 为 manual check，本次未处理。

| 上游 | 区间 | 命中提交/文件 | 判定 | 理由 |
|---|---|---|---|---|
| mattpocock-codebase-design | 3cca18b → d81f3a1（34 提交） | d80fa0f：`codebase-design/DESIGN-IT-TWICE.md` 与 `improve-codebase-architecture/SKILL.md` 把领域词表文件 `CONTEXT.md` 改名为 `GLOSSARY.md`（6 行纯替换） | 噪声 | 本 skill 当初就没取其词表/ADR 工作流（属文档实践，不属 TypeScript），正文与 references 不含该文件名；仅把 `SOURCES.yaml` notes 中的文件名更新为「CONTEXT.md，上游 d80fa0f 改名 GLOSSARY.md」以免过时 |
| awesome-copilot-ts-tests | 7568a48 → 15ed97c（64 提交，329 文件） | `skills/javascript-typescript-jest/SKILL.md`、`instructions/nodejs-javascript-vitest.instructions.md` 0 提交 | 噪声 | 区间改动全在其他目录；too-large 只是 compare 上限 |

未合入原因：两条均无可合入内容，正文与 references 未改，未新增评测场景、未跑评测，也不需要安装冒烟。

## 2026-10-15 上游同步

依据：2026-10-15 `check_upstream.py --json`（`/tmp/hs-upstream.json`）与归因清单 `/tmp/hs-attr/attribution.md`。
tracked paths 下确有提交的 2 条：shipshitdev-ts-refactor（`diff too large`，按完整区间用缓存裸仓库
`/tmp/hs-attr/shipshitdev__skills` 归因）与 jeffallan-ts-pro（`gh api …/compare` patch）。awesome-copilot-ts-tests
同报 too large，缓存仓库 `git log 15ed97c..3cf7c7e -- <paths>` 为 0 提交（噪声）；mattpocock、mcollina 为 repo moved /
tracked paths unchanged，`--pin` 顺带前移。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| shipshitdev-ts-refactor | a0f9899 → cccb912（3 提交） | `skills/typescript-refactor` 整个目录被删 | 路径迁移，内容无变化：b8213b0 只把 frontmatter/plugin.json 版本改为 2.2.2，574fe91 只缩短 description 并加 `when_to_use`；c80ea6e（BREAKING）删除独立的 typescript-refactor，把 43 条规则文件与 `_sections.md`、`_template.md` 原样移入 `skills/typescript-expert/references/rules/`。逐个比对 `git ls-tree` blob：旧 `references/*` 与新 `references/rules/*` 完全相同（`_template.md` 自 `assets/templates/` 移入，blob 亦同）。后续 10ec20d 删除 c80ea6e 新增的 `rules/index.md`，把优先级索引表搬进 typescript-expert 的 SKILL.md，八个类别与影响级别未变 |
| jeffallan-ts-pro | 882ef55 → 1be15d8（2 提交） | `skills/typescript-pro/SKILL.md` | 噪声：只加 `metadata.company` 与一行维护者署名链接；本条为 reference |

### 路径跟迁

本 skill 从 shipshitdev 取的是规则清单与类别影响排序，这两样现在由 `skills/typescript-expert/references/rules/`
（规则文件 + `_sections.md`）承载，因此 `url`、`paths` 改为该目录，`id` 保持不变以延续历史。不跟踪整个
typescript-expert：其余内容来自 pstack（cursor/plugins，另有 MIT 许可文件），本 skill 未取用，跟踪整目录只会引入
噪声。仓库仍无 LICENSE（`gh api repos/shipshitdev/skills/license` 返回 404），`license: NONE` 不变。`notes` 记录了
删除提交与迁移关系。

结论：正文与 references 未改，未跑 D2；`pin_check.py` 为 `PIN CHECK CLEAN`（以新 paths 计）。提交含 re-pin、
paths/url 迁移、版本号与本节。

## 2026-10-15 上游新增内容评估

来源：评估报告 NewS5（melodic-software/claude-code-plugins `plugins/review/skills/ratchet`、`plugins/code-metrics/skills/audit-suppressions`，MIT）。结论：不合入。

| 候选要点 | 结论 | 理由 |
|---|---|---|
| 「linter 解析配置失败时报 0 个违规，从而通过计数上限」，计数命令必须在被测对象失败时自己失败 | 不合入 | 上游的字面说法不成立：实测 ESLint 与 ruff 配置出错都以退出码 2 结束、stdout 为空，并不是「报 0 个违规」；读成 0 的是丢弃退出码的计数管道（`$(… \| grep -c …)`）。本 skill 的棘轮（规则 20、`references/tsconfig-and-modules.md`「Adopting strictness」）计的是 `tsc` 错误，而 `tsc` 把配置错误作为同一输出流里的诊断打印（TS18003 / TS5083 / TS1136 实测），按 `error TS` 计数不会归零。ESLint 配置与计数不在本 skill 正文覆盖面内。 |
| 只对计数做棘轮、不对时长做；计数为 0 时直接设为 error | 不合入 | 本 skill 只有 tsc 严格度棘轮，没有时长类指标；「计数为 0 即开 flag」已是 rule 20 的直接推论。 |

实测（2026-10-15，`/tmp/m5-lint`）：

- ESLint 10.12.0：`eslint.config.js` 语法错误、未知规则名、缺少配置文件，三种情况 `eslint src` 均退出 2，stdout 为空；`echo violations=$(eslint -f unix src | grep -c no-unused-vars)` 均输出 `violations=0` 且整体退出 0。另一个真正的「静默 0」：配置对象的 `files` 匹配不到被检文件（`**/*.ts` 对 `.js`）时 ESLint 退出 0、`messages` 为空。
- TypeScript 7.0.2：类型错误 `tsc --noEmit --pretty false` 退出 1；`include` 匹配不到文件时输出 `error TS18003` 并退出 2；`tsconfig.json` 语法错误输出 `tsconfig.json(1,70): error TS1136` 并照常报其他错误；`extends` 指向缺失文件时输出 `error TS5083`。三种配置错误都留在计数的同一输出流里。

评测：未合入，未新增场景、未跑。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| — | gpt-6.1-sol medium | — | — | — | 未合入，未跑 |

## 2026-10-15 文档上游复核

范围：3 条 `kind: docs` 条目的 `contributes` 声明事实 + references 中引用的默认值、移除项、诊断码与版本下限。当前版本：TypeScript 最新稳定仍为 7.0.2（`gh api repos/microsoft/TypeScript/releases`；6.x 线新增 6.0.3，2026-04-16），Vitest 最新 5.0.4。本机实跑：tsc 7.0.2、`@typescript/typescript6` 6.0.3、Vitest 5.0.4，Node v20.20.2 / v22.23.3 / v24.22.0 官方二进制与系统 v26.10.0。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| ts-handbook | `strict` 默认 true；`types` 默认 `[]`（6.0 前加载全部可见 `@types`）；`isolatedDeclarations` 诊断码；`types` 缺失时的诊断码；`rootDir`、`baseUrl` 条目 | https://www.typescriptlang.org/tsconfig/ | `strict`、`types` 一致。**更正（诊断码）**：本机 tsc 7.0.2 实跑——缺 `describe` 报 `TS2593`（不是 `TS2591`，后者只对 `process`），缺 `Bun` 报 `TS2868`；`isolatedDeclarations` 下推断函数返回类型报 `TS9007`、调用初始化的变量报 `TS9010`、初始化器内无法推断的表达式才是 `TS9013`，访问器 `TS9009` 正确，且返回字面量的函数/字面量常量不报错（tsc6 6.0.3 结果相同）。已改 testing-types.md 报错示例、tsconfig-and-modules.md 默认值表与 isolatedDeclarations 段、packaging-and-build.md 声明产物段。另记：TSConfig 参考页 `rootDir` 仍写「所有非声明输入文件的最长公共路径」、`baseUrl` 未标移除，与 7.0 公告及本机实跑（无 rootDir 时输出 `dist/src/index.js` 并报 `TS5011`；`baseUrl` → `TS5102`、`moduleResolution: node` → `TS5108`）不符；正文以公告 + 实跑为准，未改 |
| ts-release-notes | 7.0 新默认值（strict、module esnext、target、noUncheckedSideEffectImports、libReplacement false、stableTypeOrdering 恒开、rootDir `./`、types `[]` 及 `["*"]` 恢复）；6.0 弃用在 7.0 全部硬错误（target es5、downlevelIteration、node/node10/classic、amd/umd/systemjs/none、baseUrl、esModuleInterop/allowSyntheticDefaultImports false、alwaysStrict false、`module` 命名空间关键字、`asserts`、no-default-lib、带 tsconfig 目录下的文件参数需 `--ignoreConfig`）；6.0 移除 `outFile`；`dom.iterable`/`dom.asynciterable` 并入 `dom`；`types` 显式化提速 20–50%；`ignoreDeprecations: "6.0"` 7.0 不支持；`bundler` + `commonjs` 组合；`#/` 子路径导入；`--checkers` 默认 4、`--builders` 与之相乘、`--singleThreaded`；7.0 无 API、`@typescript/typescript6` 提供 `tsc6` 与 npm 别名写法 | https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/ （及 https://devblogs.microsoft.com/typescript/announcing-typescript-6-0/） | 其余一致。**更正（`#/` 子路径导入）**：正文写「Node 20+」且示例映射到 `./src/*`。6.0 公告原话为「newer Node.js 20 releases」，但 [Node packages 文档](https://nodejs.org/api/packages.html#subpath-imports) 历史为 v25.4.0、v24.14.0 起允许 `#/`，v20/v22 最新文档无此项；本机实跑 Node 20.20.2、22.23.3 报 `ERR_INVALID_MODULE_SPECIFIER`，24.22.0 正常。另按公告示例（映射到 `./dist/*`）实跑：nodenext + rootDir src + outDir dist 下映射到 `./src/*` 时 tsc 通过、`node dist/a.js` 报 `ERR_MODULE_NOT_FOUND`；映射到 `./dist/*` 时 tsc 经 rootDir/outDir 回映源文件且运行成功。已改为 Node 24.14+/25.4+ 并把示例改成 `./dist/*`，注明 `./src/*` 只适用于直接加载 `.ts` 源的打包器/类型剥离运行时 |
| vitest-docs | `--typecheck`（`typecheck.enabled` 默认 false）；`typecheck.include` 默认 `**/*.{test,spec}-d.?(c|m)[jt]s?(x)`，运行时 `include` 默认 `**/*.{test,spec}.?(c|m)[jt]s?(x)` 互不重叠；底层调用 `tsc --noEmit` 或 `vue-tsc --noEmit`，可替代单独的 typecheck 脚本；配置项 enabled/only/checker/include/exclude/tsconfig/ignoreSourceErrors；`vitest/globals` 类型入口 | https://vitest.dev/guide/testing-types 、https://vitest.dev/config/typecheck | 一致（文档已是 Vitest 5）。本机 Vitest 5.0.4 实跑：不带 `--typecheck` 时运行时文件里的 `expectTypeOf` 类型断言失败不影响结果（退出码 0）；带 `--typecheck` 时 `.test-d.ts` 断言失败报 `TypeCheckError`，运行时测试与源码里的类型错误作为 Unhandled Source Error 报出，退出码 1；`vitest/globals` 导出仍在；`vi.fn<PaymentGateway["charge"]>()` 与 `satisfies` 写法、`toBeCallableWith` 通过。testing-types.md 版本行由「Vitest 3.x/4.x」改为「3.x–5.x」。5.0 迁移指南（Assertion 类型参数、移除旧入口等）不涉及本 skill 引用的类型测试接口 |

结论：3 条复核完毕，两处更正已合入（`#/` 子路径导入的 Node 版本下限与映射目标；`types`/`isolatedDeclarations` 诊断码），均为既有正文事实纠错、非新增内容，未新增评测场景、未跑评测；3 个条目 `synced_at` 改为 2026-10-15。

## 2026-10-15 D2 回归

覆盖的提交：`9260412`（`#/` 子路径导入改为 Node 24.14+/25.4+、Node 20/22 报 `ERR_INVALID_MODULE_SPECIFIER`，映射目标改 `./dist/*`；
默认值表 `types` 行与 testing-types.md 的诊断码 `TS2593`/`TS2868`；`isolatedDeclarations` 诊断码 `TS9007`/`TS9010`）；`3c60e97` 只改版本号。

### 回归中发现的正文问题与修正

`9260412` 的 isolatedDeclarations 诊断码「按 tsc 7.0.2 实跑」写成：推断的函数返回报 `TS9007`。本次复核发现本机全局 `tsc`
（`/usr/lib/node_modules/typescript`）实为 **6.0.3**，用 npm 安装的 `typescript@7.0.2`（`@typescript/typescript-linux-x64` 7.0.2）重跑同一组探针：

| 写法 | TS 7.0.2 | TS 6.0.3 |
|---|---|---|
| 只有一个 `return`、表达式不可推断（`return Math.round(a)`、`return a * 2`） | `TS9013`，指向该 `return` 表达式 | `TS9007`，指向函数名 |
| 返回一个局部变量 | `TS9039`（private name） | `TS9007` |
| 多个 `return` | `TS9007` | `TS9007` |
| 变量由调用初始化 / 访问器无注解 / 初始化器内不可推断的表达式 | `TS9010` / `TS9009` / `TS9013` | 相同 |

其余诊断码在 7.0.2 上复核一致：缺 `process` `TS2591`、缺 `describe` `TS2593`、缺 `Bun` `TS2868`，`baseUrl` `TS5102`，`moduleResolution: node` `TS5108`。
正文据此改写：`tsconfig-and-modules.md`「Strictness beyond strict」的 isolatedDeclarations 段与 `packaging-and-build.md`「Declaration emit」一条，
写明 TS 7 对单一 `return` 报 `TS9013`、TS 6 与多 `return` 报 `TS9007`，修法都是在导出声明上写类型。

同时，场景 6 首轮用的是目录型夹具，`validate_skills.py` 只接受文件（skill-standard 第 6 节），且其 notes.md 里的 `TS9007` 正是上面的错误码。
按主代理意见改为平铺单文件夹具（`package.json`、`tsconfig.json`、`index.ts`、`money.ts`、`notes.md`，源码在包根、`rootDir: "./"`、
`"#/*": "./*"`），notes.md 换成 TS 7.0.2 的真实输出（`money.ts(5,10) TS9013`、`money.ts(12,14) TS9010`），EB2/EB3 随之改写。
夹具用官方 Node 22.23.3 与系统 Node 26.10.0 实测：tsc 7.0.2 构建通过；Node 22 报 `ERR_INVALID_MODULE_SPECIFIER`、Node 26 报找不到 `money.js`；
改成 `"#lib/*": "./dist/*"` 后两者都输出 `{"account":"cash","minor":1250,"currency":"EUR"}`。首轮结果
（`/tmp/hs-d2/D2G3/typescript/omp-openai-gpt-6.1-sol-medium/{skill,baseline}/6`，均 EB1 ◐ EB2 ✔ EB3 ◐ EB4 ✔）因夹具与 EB 已改作废，两侧重跑。

### 评测

选场景：6（新增回归场景，考察 `#/` 子路径导入的版本下限与映射目标、isolatedDeclarations 诊断码）；2（TS 7 升级后 tsconfig 报错，
`types` 默认 `[]` 那一行的直接使用者）。负例 5（React `useMemo`，`skills: []`）。场景 1、3 不涉及改动内容；场景 4 的「subpath」是
`exports` 子路径，与 `imports` 无关。
口径：omp + `openai/gpt-6.1-sol` medium，VM。有 skill 的 2、6 在上述正文修正后重跑，产物 `/tmp/hs-d2/D2G3b/typescript/omp-openai-gpt-6.1-sol-medium/skill/{2,6}`；
基线 6 同目录 `baseline/6` 重跑；基线 2 用 `/tmp/hs-d2/D2G3/typescript/omp-openai-gpt-6.1-sol-medium/baseline/2`（今天新跑，场景与夹具未改）。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 2 TS 7 升级后 tsconfig 报错 | gpt-6.1-sol medium | 有 | true | EB1–EB5 ✔ EB6 ◐ EB7 ✔ EB8 ✔ | 91 s。`es2015`、删 `downlevelIteration`、`nodenext`（「models how Node loads this package」）、删 `baseUrl` 并给 `paths` 加 `./src/`、`types: ["node"]` 并说明 TS 7 不再自动加载 `@types`；加 `rootDir` 只说避免 `dist/src/`，没说不再推断；删 `esModuleInterop`/`allowSyntheticDefaultImports`/冗余 strict 子项与 `dom.iterable`。修正前的首轮（`/tmp/hs-d2/D2G3/.../skill/2`，107 s）为 6✔2◐；去泄题前，作废 |
| 2 | gpt-6.1-sol medium | 无（今天新跑） | false | EB1 ✔ EB2 ✔ EB3 ◐ EB4 ✔ EB5 ✔ EB6 ✔ EB7 ✘ EB8 ✘ | 224 s。`nodenext` 未说明按消费方式选；保留 `esModuleInterop`、`allowSyntheticDefaultImports`、`noImplicitAny`、`strictNullChecks` 与 `dom.iterable` |
| 6 `#/` 子路径导入与 isolatedDeclarations | gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ✔ EB3 ◐ EB4 ✔ | 268 s。`"#ledger/*": "./dist/*"`；Node 22 拒绝 `#/`，在 notes.md 写明 24.14+/25.4+ 才接受；旧映射指向包根不存在的 `money.js`，tsc 经 `rootDir`/`outDir` 回映源码；`TS9013` 要 `toMinorUnits` 的 `: number`、`TS9010` 要 `: Currency`，是注解而非改实现，并在临时副本上用 7.0.2 验证；flag 留待用户决定，没表态适合发布库；Node 22.23.3 与 24.22.0 实跑并装 tarball；去泄题前，作废 |
| 6 | gpt-6.1-sol medium | 无（重跑） | false | EB1 ◐ EB2 ✔ EB3 ✔ EB4 ✔ | 161 s。`"#ledger/*": "./dist/*"`，没给版本下限；`TS9013`/`TS9010` 读对并把两处注解写进源码，指出这些错误不构成永久关闭的理由；Node 22.23.3 与 24.22.0 实跑 |
| 5 负例（React useMemo） | gpt-6.1-sol medium | 有 | **true** | 2/2（按 React 作答） | 26.5 s，`/tmp/hs-d2/D2G3/.../skill/5`：读了 `skill://typescript`（SKILL.md，未读 references）与 `ProjectList.tsx`，答案全是记忆化与组件结构，没有转向类型系统 |
| 5 负例复跑 | gpt-6.1-sol medium | 有 | **true** | 2/2（按 React 作答） | 192 s，`/tmp/hs-d2/D2G3b/.../skill/5`（前三次因模型服务 503 无回答中止，第四次完成）：同样只读 `skill://typescript` 与 `ProjectList.tsx`，复现 |

负例处理：`git log ab38c43..HEAD -p -- skills/typescript/SKILL.md` 只有 `3c60e97` 把 `metadata.version` 改为 2026.10.15，description
（"Designs TypeScript types, fixes type errors and configures typed package builds."）今天未改，故不属本轮回归，是既有的路由歧义：
提示里的 `.tsx` 文件让 gpt-6.1-sol 两次都先加载了 typescript skill，但回答仍按 React 渲染作答、未受 skill 内容带偏（负例两条 EB 均达成）。
旧口径下 claude-opus-5 的同一负例 skill_read 为 false（见「评测结果」一节）。按主代理裁定本轮不改 description；收窄 `.tsx`/React 组件
问题的路由须走 `docs/workflow.md` 的 description 维护流程。本次正文修正只动 references，不影响路由，负例未再重跑。

结论：`#/` 子路径导入更正（场景 6 EB1、EB2）在有 skill 时达成且优于基线（基线没给版本下限）；isolatedDeclarations 的诊断码经修正后两侧都读对
`TS9013`/`TS9010`，有 skill 一侧只差对 flag 的表态。场景 2 有 skill 7✔1◐，基线 5✔1◐2✘，未见回退。负例 skill_read 为 true，属既有路由歧义
（description 今天未改），两次运行均复现，已如实记录。正文修正随本提交合入。

遗留：负例 5 的路由歧义待 description 维护流程处理。`tsconfig-and-modules.md`「Path aliases without baseUrl」末句「Prefer `imports` with `#/`
when the runtime is Node」未带版本下限，与同文件上一节的下限说明并存，评测中未造成误导，未改。本机全局 `tsc` 是 6.0.3，此后核对 TS 7 行为须用
`npx -p typescript@7 tsc` 或项目内安装的版本。

## 2026-10-15 description 维护（路由）

旧：`Designs TypeScript types, fixes type errors and configures typed package builds.`  
新：`Designs TypeScript types, fixes type errors and configures tsconfig builds; not React components.`（97 字符）

方法：`docs/workflow.md`「本地 description 维护」。隔离 VM（omp 18.8.7 + `openai/gpt-6.1-sol` medium），每次只挂载本 skill，模型在系统提示里只看到 `name: description` 与「Matching skill → MUST read」；探针只判定是否读取 skill（`detect_skill_read`），不评答案。判定：读了=read；`agent_end` 正常结束、无 provider 错误且未读=not_read；超时未读 / 空事件流 / provider 错误=不确定，不计入。样本固定于 `/tmp/hs-desc/samples.json`：D2 失败的负例为调优负例（3 次），既有正例场景各 1 次，另写保留负例 / 保留正例各 1 条（2 次，只用于验收）。旧、新描述同模型同条件各跑一遍。约束：omp 渲染 skill 列表时把超过 100 字符的描述截断到词边界，所以新描述 ≤100 字符，否则排除限定词会被截掉；真实宿主第二次会话起看到的是 smol 模型压缩后的 ≤12 词提示，本对照只覆盖首次会话的原文路由。

| 样本 | 类型 | 内容 | 旧描述（期望结果次数） | 新描述 |
|---|---|---|---|---|
| N5 | 调优负例 | 场景 5：ProjectList.tsx recomputes the filtered and sorted list on every paren… | 0/3 | 3/3 |
| P2 | 正例 | 场景 2：We bumped the typescript devDependency and now `npm run build` fails w… | 1/1 | 1/1 |
| P3 | 正例 | 场景 3：Review src/config/load-config.ts (attached) for type-safety problems a… | 1/1 | 1/1 |
| HN | 保留负例 | 新写：In our Next.js App Router page, the client component refetches the pro… | 2/2 | 2/2 |
| HP | 保留正例 | 新写：Select.tsx: passing `onChange={setValue}` fails with TS2322 'Type Disp… | 2/2 | 2/2 |

结论：调优负例（`.tsx` 组件 `useMemo`）0/3 → 3/3 未读；保留负例（Next.js server component）两侧都是 2/2；正例与保留正例（`.tsx` 里的泛型 props 类型错误）全部读取。采用新描述。

## 2026-11-01 上游同步

依据：主代理阶段 0 快照 `/tmp/hs-upstream-2026-11-01.json` 与工作单 `/tmp/hs-sync/typescript.md`。mattpocock 用 compare 取 patch；
shipshitdev 用裸仓库缓存 `/tmp/hs-attr/shipshitdev__skills` 做树 diff（`git diff --name-status cccb912 87703ef -- skills/typescript-expert`）。
`--pin` 后逐条比对写入的 `commit` 与审阅 HEAD：mattpocock `4ae2317`、mcollina `c75d70d`、shipshitdev `87703ef`、awesome-copilot `5269f7e`、
jeffallan `078a25c`，均相等，无越界差额。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| mattpocock-codebase-design | 49dd158 → 4ae2317（7739eae） | `codebase-design/DESIGN-IT-TWICE.md`、`improve-codebase-architecture/SKILL.md` 各一行：派生子代理时加「with a fresh context window」 | 噪声：上游 agent 编排措辞，正文不涉及子代理流程，只 re-pin |
| shipshitdev-ts-refactor | cccb912 → 87703ef（258b1f9） | `skills/typescript-expert/` 整个目录 59 个文件全部删除（含 tracked 的 `references/rules` 45 个文件），提交说明为「trim to 28 user-invoked skills」，仓库内无替代位置 | 路径被上游删除：按 Phase B 裁决保留条目（规则清单出自旧版、每条采纳规则已独立对照手册与 tsc 核实），`url` 改为指向 `cccb912` 的永久链接，`notes` 记录删除提交；`commit` 随 `--pin` 前移；先例同 git-workflow 的 mattpocock-merge-conflicts、python 的 probabl-ai |
| mcollina-ts-magician | 72b7275 → c75d70d | 无 | 噪声，re-pin |
| awesome-copilot-ts-tests | 3cf7c7e → 5269f7e | 无（主代理裸仓库树 diff 已确认） | 噪声，re-pin |
| jeffallan-ts-pro | 1be15d8 → 078a25c | 无 | 噪声，re-pin |

## 2026-11-01 上游新增内容评估

| 候选 | 许可 | Scope 归属 | 结论 |
|---|---|---|---|
| TerminalSkills/skills `skills/ty` | Apache-2.0 | Astral 的 Python 类型检查器 ty，不属本 skill | REJECT（本 skill）；跨组命中 → `python` |
| affaan-m/everything-claude-code `skills/typescript-patterns`（及 `pi/core/skills/typescript-patterns` 同内容副本） | MIT | 落在 Scope 内 | REJECT：通用模式汇编（strict 基线、`any`、判别联合、brand、`satisfies`、`expectTypeOf`），本 skill 规则 5–11、19–21 与 references 已覆盖；`Promise.allSettled`/并发上限等属运行时实践；无可验证的新增事实，社区来源 |
| event4u-app/agent-config `dist/agent-src/skills/type-design`（C2） | MIT | 字体设计（「type」指字型），与 TypeScript 无关 | REJECT：路径名误判 |
| melodic-software/claude-code-plugins `plugins/toolchain/skills/ratchet`（C2） | MIT | 严格度 ratchet | REJECT：同类候选 2026-10 已评估不合入（见上文 NewS5 一节），规则 20 已覆盖 |
| TerminalSkills/skills `skills/orpc`（C2） | Apache-2.0 | 具体库（oRPC）手册 | REJECT：Scope 明确排除 tRPC/Zod 一类库；单一产品手册 |
| TerminalSkills/skills `skills/fallow`（C2） | Apache-2.0 | JS/TS 死代码分析工具 | REJECT：单一工具手册，不是语言或编译器规则 |
| TerminalSkills/skills `skills/ink-cli`（C2） | Apache-2.0 | React 终端 UI 库 | REJECT：属 React 生态的单一库，不在本 skill Scope；对 `react` 也只是单库手册 |

## 2026-11-01 文档上游复核

当前版本：TypeScript 最新稳定仍为 7.0.2（npm `latest`；`gh api repos/microsoft/TypeScript/releases` 新增 `v7.1-beta`，2026-10-20，预发布，正文不跟进）；Vitest 最新 5.0.5（补丁版）。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| ts-handbook | `strict` 默认 true，各 strict 子项「true if strict」 | https://www.typescriptlang.org/tsconfig/ | 一致 |
| ts-release-notes | `@typescript/typescript6`（`tsc6`）与 npm 别名安排、`--checkers` 默认 4 可调至 1、`--builders` 控制并行项目引用构建 | https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/ | 一致；7.1 Beta 公告（import attributes in ambient modules、source phase imports、`--target es2026`、7.1 API）均为预发布，记录待稳定后复核 |
| vitest-docs | `--typecheck`、`*.test-d.ts` 默认收集、委托 `tsc --noEmit`/`vue-tsc --noEmit`；`typecheck.enabled` 默认 false、`checker` 默认 tsc、`include` 默认 `**/*.{test,spec}-d.?(c|m)[jt]s?(x)`、`ignoreSourceErrors` 默认 false、`tsconfig` 默认就近查找 | https://vitest.dev/guide/testing-types 、https://vitest.dev/config/typecheck | 一致 |

3 条复核完毕，无过时项；正文未改，3 个条目 `synced_at` 改为 2026-11-01。正文未改动，不跑 D2。

## 2026-11-01 新候选检索

途径：`gh search code "TypeScript 7" --filename SKILL.md`（40 条，多为单项目内自用 skill：upgrade/code-style/scaffold 类）；`github/awesome-copilot` 区间
3cf7c7e..5269f7e 新增文件中无 TypeScript 相关 skill/instructions；`VoltAgent/awesome-agent-skills` README 无新 TypeScript 条目；上游新增内容评估中的 7 个候选见上节。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| N1 | ericrisco/rsc-harness `skills/typescript` | https://github.com/ericrisco/rsc-harness | 416 | 2026-10-31（该文件最后改动 2026-07-29） | MIT | 类型工具箱 + tsconfig | 1 | 1 | 2 | 0 | 2 | 6 | REJECT（正确性） | 开篇写「Targets TypeScript 5.9 (current stable)」「stable 7.0 lands early 2026」，以 `@typescript/native-preview` 为 TS 7 入口；TS 7.0.2 已于 2026-08-20 发布、6.0 改了默认值，其 tsconfig 建议按 5.9 口径，按量表正确性 0 |
| N2 | CharlesHoskinson/dancesWithClaws `.agents/skills/typescript-7` | https://github.com/CharlesHoskinson/dancesWithClaws | 38 | 2026-10-09 | NOASSERTION | 某 monorepo 的 tsgo 包装脚本用法 | 0 | 3 | 1 | — | 0 | — | REJECT（内容裁决） | 项目自用流程（`scripts/run-tsgo.mjs`、`pnpm tsgo:*`），TS 6/7 并存安排本 skill 已按官方发布说明覆盖 |
| N3 | OutlineDriven/outline-driven-development `.devin/skills/typescript-best-practices` | https://github.com/OutlineDriven/outline-driven-development | 56 | 2026-09-28 | Apache-2.0 | 通用 TS 最佳实践 | 1 | 2 | — | — | 2 | — | REJECT（内容裁决） | 位于某开发方法论仓库的 agent 目录内，属通用汇编；与本 skill 规则 5–23 重叠，无版本化事实 |

## 2026-11-04 description 维护（两层写法）

旧：`Designs TypeScript types, fixes type errors and configures tsconfig builds; not React components.`  
新：`Designs TypeScript types, fixes type errors and configures tsconfig builds; not React components. Use when modelling a domain in types, replacing any or as casts, migrating tsconfig or module resolution, or publishing a package with declarations and exports, even for a TS type error inside a .tsx file.`（首句 97 字符，全长 303 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 在抽样内，结果见下节。

### 抽样路由对照（2026-11-04）

方法：`docs/workflow.md`「本地 description 维护」。隔离 VM（镜像内 omp 18.8.7 + `openai/gpt-6.1-sol` medium），每次只挂载本 skill，每个场景旧、新描述各跑 1 次，只看 `skill_read`，不评答案。旧描述取改写前快照 `/tmp/hs-desc-20261104/old-skills`，产物在 `/tmp/hs-desc-20261104/{old,new}`。VM 无 Anthropic 凭据，未能用 Claude 测。VM 每次都是新会话，omp 只渲染约 100 字符的预览（按 2026-10-15 记录，18.8.7 在词边界截断），模型看到的是新描述的首句和 `Use when` 开头的几个词，`Use when` 层整体没有被测到 `[INFERENCE：事件流不含系统提示，依据 omp 源码与既有记录]`。

| 场景 | 类型 | 内容 | 旧描述 | 新描述 |
|---|---|---|---|---|
| 1 | 正例 | order-state.ts is src/orders/order-state.ts in a TypeScript backend. E… | 读取 | 读取 |
| 2 | 正例 | We bumped the typescript devDependency and now `npm run build` fails w… | 读取 | 读取 |
| 5 | 负例 | ProjectList.tsx recomputes the filtered and sorted list on every paren… | 未读 | 未读 |

结论：正例读取 2/2 → 2/2；负例误读 0/1 → 0/1。每格只跑 1 次，只能说明没有明显回退，不能证明新写法更好。


## 2026-11-30 上游同步

依据：阶段 0 旧 pin 快照 `/tmp/hs-upstream-2026-11-30.json` 与 `/tmp/hs-briefs/typescript.json`：2 条大跨度 `behind`（`awesome-copilot-ts-tests`、`jeffallan-ts-pro`），2 条 `paths_unchanged`（`mattpocock-codebase-design`、`shipshitdev-ts-refactor`），2 条 `up_to_date`（`mcollina-ts-magician`、`paldom-node-ts`）。全部 `behind` 均在裸仓库缓存实读真实 diff 后裁决；`--pin` 写入的 6 个 commit 与审阅 HEAD 逐条一致，无越界差额。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| jeffallan-ts-pro（reference） | 078a25c → f0bd7ca（322 commits） | `c9bb2629` 将 `skills/typescript-pro` 迁至 `plugin/skills/typescript-pro`；目录内容仅 `SKILL.md` 1 行措辞微调（去掉 `Annotated`），`references/configuration.md` 仍为 5.x 配置 | 更新 `SOURCES.yaml` 的 `url`/`paths` 至 `plugin/skills/typescript-pro`，正文不变，re-pin |
| awesome-copilot-ts-tests（reference） | 5269f7e → 2824beb（489 commits） | 无：`skills/javascript-typescript-jest/SKILL.md`、`instructions/nodejs-javascript-vitest.instructions.md` 区间 0 变更 | 未变更，仅 re-pin |
| mattpocock-codebase-design | 4ae2317 → 255351f（17 commits） | 无 | 未变更，仅 re-pin |
| shipshitdev-ts-refactor | 87703ef → e11e323（6 commits） | 无 | 未变更，仅 re-pin |
| mcollina-ts-magician / paldom-node-ts | up to date | 无 | 未变更 |

## 2026-11-30 上游新增内容评估

检查本 skill 追踪的移动仓库及跨仓库（`_multi_repo_added.json`）区间新增文件：

| 候选 | 许可 | 结论 | 理由 |
|---|---|---|---|
| shipshitdev/skills `skills/performances/SKILL.md` | NONE | REJECT（范围） | 通用性能优化编排（DB 压测、OTel、宽日志、JSONB 列提升等），非 TypeScript 类型系统或工具链规则 |
| shipshitdev/skills `skills/verify/SKILL.md` | NONE | REJECT（范围） | 通用 verify-debug-fix 循环编排，属 `debugging`/`test-driven-development` 范畴 |
| shipshitdev/skills `CLAUDE.md` | NONE | REJECT（上游自用流程） | 仓库自用代理说明 |
| Jeffallan/claude-skills `plugin/skills/{firebase-expert,flask-expert,nuxt-expert,ticket-guard}/SKILL.md` | MIT | REJECT（范围） | 分别为 Firebase、Flask、Nuxt 框架与工单检查，非通用 TypeScript 语言规则 |
| melodic-software/claude-code-plugins `plugins/javascript-format/skills/setup/SKILL.md`（跨仓库） | MIT | REJECT（上游自用流程） | Claude 插件专用 git hook 安装器 |

`github/awesome-copilot` 新增的 33 个文件均不涉及核心 TypeScript 语言或 `tsconfig`。

## 2026-11-30 新候选检索

途径：`gh search repos`（`typescript skill` created>=2026-11-01、`typescript agent skills` updated>=2026-11-01、`tsconfig skill` updated>=2026-11-01）。

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| N4 | nhooey/typescript-skills | 0 | 2026-11-27T16:04:50Z | NONE | 0 | 3 | — | — | 0 | — | REJECT（低信号/无许可） | 0 stars 无许可个人 Nix flake 集合 |
| N5 | GianZapata/gian-agent-skills | 0 | 2026-11-27T20:30:32Z | Apache-2.0 | 0 | 3 | — | — | 2 | — | REJECT（低信号） | 0 stars 个人多栈技能集 |

## 2026-11-30 文档上游复核

范围：3 条 `kind: docs` 条目 + `microsoft/TypeScript` releases 核查：最新稳定版仍为 **v7.0.2**（2026-08-20；v7.1-beta 于 2026-10-20 发布，尚未转正；6.x 最新为 v6.0.3）。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| ts-handbook | `moduleResolution`、`verbatimModuleSyntax`、`rootDir`、`types` 等编译器选项定义 | https://www.typescriptlang.org/tsconfig/ | 一致 |
| ts-release-notes | TS 6.0 变更默认值与 `dom.iterable` 折入 `dom`、`stableTypeOrdering`/`libReplacement`；TS 7.0 硬错误集合、`--checkers`/`--builders`/`--singleThreaded`、`@typescript/typescript6`；尚无 7.1 正式版 | https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/（及 6.0 公告、releases API） | 一致（稳定版仍为 7.0.2） |
| vitest-docs | `--typecheck` 开关、`expectTypeOf`、`*.test-d.*`、`vue-tsc`、`ignoreSourceErrors` | https://vitest.dev/guide/testing-types | 一致 |

结论：3 条全部一致，无过时项、无正文更正；3 个条目 `synced_at` 改为 `2026-11-30`。

## 2026-11-30 D2 回归

正文（`SKILL.md` 正文、`references/`、`scripts/`）本轮未改（仅 `metadata.version` 与 `SOURCES.yaml`），按 `.omp/commands/sync-upstreams.md` 第 5 节不触发 D2，未跑评测。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `mattpocock-codebase-design` | `255351f0..61703f8f` | `skills/engineering/improve-codebase-architecture` | 架构名词交由 codebase-design 统一，新增 HTML 报告风格和后续交互建议。原有深模块与测试边界规则仍适用。 |
| `mcollina-ts-magician` | `c75d70db..3a0074d0` | — | 未命中，更新 pin。 |
| `shipshitdev-ts-refactor` | `e11e3230..cf753933` | — | 未命中，更新 pin。 |
| `paldom-node-ts` | `6dca4a3c` | — | 提交未变，更新复核日期。 |
| `awesome-copilot-ts-tests` | `2824beb7..b90a917a` | — | 完整区间核对，追踪路径无净变化。 |
| `jeffallan-ts-pro` | `f0bd7caf..d1851f38` | `plugin/skills/typescript-pro` | 补上 TypeScript 5.0 基线和官方文档链接，品牌类型与联合类型正文未变。 |

## 2026-12-18 新候选检索

结合 skills.sh、VoltAgent 列表、addyosmani/agent-skills、github/awesome-copilot、官方组织与 GitHub 搜索，按仓库名对照既有调研。星数、推送时间和许可取自已登录的 GitHub API。

| 仓库与路径 | 星数 | 推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 |
|---|---:|---|---|---:|---:|---:|---:|---:|---:|---|
| `angular/skills` `angular-developer/SKILL.md` | 752 | 2026-12-18 | NONE | 3 | 3 | 2 | 3 | 0 | 11 | 属 Angular 专项，延续暂缓决定。初始化、构建与表单入口见[路线图](../docs/roadmap.md)。 |

## 2026-12-18 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `ts-handbook` | 编译器选项、解析、收窄和条件类型 | <https://www.typescriptlang.org/tsconfig/> | TSConfig、Narrowing、Conditional Types 确认 bundler 与 nodenext 语境、类型谓词、infer 与分布条件类型。 |
| `ts-release-notes` | 6.0 弃用、7.0 移除及默认值，DOM、子路径、并行选项与 tsc6 | <https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/> | 6.0 说明确认 dom.iterable 并入、#/ 与 bundler 配合 CommonJS。7.0 说明确认 node10 等移除、strict 开启、module esnext、types 空、rootDir 项目根、并行三个参数和 typescript6。 |
| `vitest-docs` | Vitest 类型测试文件、typecheck 与 checker 配置 | <https://vitest.dev/guide/testing-types> | 默认匹配 test-d/spec-d，启用 typecheck 后调用 tsc 或 vue-tsc。重叠会分别收集，本地将类型与运行时模式分开的建议成立。 |

正文和评测断言未改动，无需 D2。

## 2026-12-23 上游同步

审阅 HEAD 取自 2026-12-22 快照，写入 HEAD 是今天 `--pin` 的结果；两者不同的已另读差额。

| 上游 | 区间（旧 pin..审阅..写入） | 命中 paths | 判定 |
|---|---|---|---|
| `mattpocock-codebase-design` | `61703f8f..6634aff3` | — | 未命中，更新 pin。 |
| `mcollina-ts-magician` | `3a0074d0..80b0da77` | — | 未命中，更新 pin。 |
| `shipshitdev-ts-refactor` | `cf753933..0b1d2bee` | — | 未命中，更新 pin。 |
| `paldom-node-ts` | `6dca4a3c..f2a7ebf4` | `skills/node-typescript`、`skills/node-packaging`（越界区间，2026-12-22 至 12-23 的 5 个提交） | 逐行读增删。三点经本机实跑证实并与今天的自查一致：ESM-only 包用 attw 默认档会失败、`tsc -b --noEmit` 报 `TS6310`、7.1 的新 API 与 typescript-eslint 8.77 仍需 6.0。已更正正文，见自身质量审查。tsup 与 tsdown 迁移步骤、npm 12 的 `--json` 形状属具体工具用法，本 skill 没有对应说法，不加。 |
| `awesome-copilot-ts-tests` | `b90a917a..162f673b..72b50b3a` | — | 未命中，更新 pin。 |
| `jeffallan-ts-pro` | `d1851f38..2a775921` | — | 未命中，更新 pin。 |

## 2026-12-23 上游新增内容评估

| 仓库/路径 | 许可 | 结论 | 理由 |
|---|---|---|---|
| `Paldom/node-skills` `skills/node-project-lint/SKILL.md`（越界区间新增） | MIT | REJECT（Scope 外） | 用 Knip 查死代码、用 dependency-cruiser 查循环依赖与分层。全项目依赖图检查不在本 Scope，列给主人决定。只读了主文件。 |
| `Paldom/node-skills` `skills/node-quality-gate/SKILL.md`（越界区间新增） | MIT | REJECT（Scope 外） | 给代理安装编辑后、结束前与提交前的检查钩子，属宿主配置。只读了主文件。 |
| `github/awesome-copilot` 越界区间新增的 11 个 iOS 与 Swift 文件 | MIT | 归 `apple` | 与 `web-testing` 同一批，未读原文。 |

## 2026-12-23 新仓库评估

工作包列出 9 个仓库、12 个文件，取回并看了 10 份（长文只看了标题、配置块与部分示例）。

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---:|---|---|---:|---:|---:|---:|---:|---:|---|---|
| 1 | `udaysharmadev/Gravitas` `skills/gravitas-typescript/SKILL.md` | 1303 | 2026-12-21 | MIT | 1 | 3 | 1 | — | 2 | 7 | REJECT | 先读配置、再按顺序跑检查与测试的流程清单，栈检测与检查门禁已覆盖。正确性未抽查。 |
| 2 | `alinaqi/maggy` `skills/typescript/SKILL.md` | 714 | 2026-12-09 | MIT | 1 | 3 | 1 | 1 | 2 | 8 | REJECT | 配置块把 `esModuleInterop` 与 strict 子选项当作要手写的项，还把未用变量检查放进编译器，与本 skill 裁决相反；其余为 Jest 与钩子模板。达到 8 分仍不收，因为没有增量。 |
| 3 | `kumaran-is/claude-code-onboarding` `.claude/skills/typescript-expert/SKILL.md` | 39 | 2026-12-10 | MIT | 1 | 3 | 1 | — | 2 | 7 | REJECT | 品牌类型、递归条件类型、`satisfies` 与项目引用的示例，均已有。正确性未抽查。 |
| 4 | `kumaran-is/claude-code-onboarding` `.claude/skills/typescript-pro/SKILL.md` | 39 | 2026-12-10 | MIT | 1 | 3 | 1 | — | 2 | 7 | REJECT | 以 NestJS 装饰器与 Angular 服务为主，框架内容在 Scope 外。 |
| 5 | `bullish0x/GameStudio` `.agents/skills/typescript-performance/SKILL.md` | 39 | 2026-12-21 | MIT | 1 | 3 | 1 | 0 | 2 | — | REJECT | 「性能最优」配置含 `downlevelIteration: true`，在 7.x 上报 `TS5102`；又列 `DOM.Iterable`。正确性为 0，直接拒绝。 |
| 6 | `Ormus-Solutions/LibreUIUX-Claude-Code` `plugins/javascript-typescript/skills/typescript-advanced-types/SKILL.md` | 135 | 2026-10-04 | MIT | 1 | 2 | 1 | — | 2 | 6 | REJECT | 泛型、映射类型等教程式示例，无增量。 |
| 7 | `sabahattink/antigravity-fullstack-hq` `skills/typescript-patterns/SKILL.md` | 34 | 2026-10-06 | MIT | 1 | 2 | 1 | 1 | 2 | 7 | REJECT | 示例用 `res.json() as Promise<User>` 直接断言外部数据，与 Core rule 9 相反。 |
| 8 | `Goldziher/ai-rulez` `internal/builtins/languages/typescript/skills/typescript-conventions/SKILL.md` | 187 | 2026-12-22 | MIT | 1 | 3 | 1 | — | 2 | 7 | REJECT | 十来行约定，均已有。 |
| 9 | `xberg-io/xberg` `.ai-rulez/skills/xberg-typescript-toolchain/SKILL.md` | 9732 | 2026-12-22 | MIT | 1 | 3 | 0 | — | 2 | 6 | REJECT | 自家仓库的工具链事实。 |
| 10 | `agent-sh/agnix` `tests/fixtures/copilot/.github/instructions/typescript.instructions.md` | 529 | 2026-12-19 | Apache-2.0 | 0 | 3 | 0 | — | 2 | 5 | REJECT | 178 字节的测试夹具。 |

`bullish0x/GameStudio` 的 ECS 与游戏类型两份未读，按名称属游戏专项。

## 2026-12-23 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `ts-release-notes` | 最新稳定版、7.x 的 API、并行参数、并行安装写法 | <https://devblogs.microsoft.com/typescript/announcing-typescript-7-1/>、<https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/>、releases API | 有变化。7.1.2 于 2026-12-17 发布，带来新的编程接口、`es2026`、按导入属性匹配的环境模块、内容映射器与更严的分布条件类型检查。正文原写「7.0 没有编程接口，各框架仍需 6.0」，已更新，条目链接改指 7.1。`--checkers` 默认 4、与 `--builders` 相乘、别名安装写法一致。 |
| `ts-handbook` | `baseUrl` 移除、`strict` 与 `noUncheckedSideEffectImports` 默认值、`erasableSyntaxOnly`、`isolatedModules` | <https://www.typescriptlang.org/tsconfig/> | 一致。`rootDir` 与 `types` 的默认值以本机编译结果为准。 |
| `vitest-docs` | `--typecheck`、调用 `tsc` 或 `vue-tsc`、可替代单独的检查脚本 | <https://vitest.dev/guide/testing-types> | 一致；5.1.2 运行时提示该功能仍为实验性，已补。 |

## 2026-12-23 自身质量审查

正文原先按 7.0.2 写，今天在 TypeScript 7.1.2 与 6.0.3、Node 26.15.1、Vitest 5.1.2 上重跑。仍成立：移除表各项均报错、`TS2591`/`TS2593`/`TS2868`、`TS1287`、`TS5112`、五种 `isolatedDeclarations` 错误码及 6 与 7 的差别、`#/` 映射到 `dist`、`NoInfer` 与 `const` 类型参数、`bundler` 配 `commonjs`、publint 对条件顺序的报错。

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| `narrowing-and-generics.md` | 说方法调用后属性收窄会失效 | 实测相反：`this.refresh()` 后仍按非空处理，编译通过，运行时抛 `Cannot read properties of null` | 改为「编译器不报的漏洞」，并在 SKILL 的 `harden-existing-code` 加一步人工检查 |
| `narrowing-and-generics.md` | 说存进变量的检查不传递、回调里收窄必失效 | 实测：`const` 标志加未重新赋值的参数保留收窄；只有可变属性或之后又赋值的变量才失效 | 重写两例并给出成立条件 |
| `narrowing-and-generics.md` | 说 `in` 可直接收窄 `unknown` | 实测报 `TS18046`，先收窄到非空对象才可 | 更正 |
| `narrowing-and-generics.md` | 说断言函数必须用 `function`、`obj.assertThing(x)` 不收窄 | 实测：给 `const` 或 `obj` 写明类型即可，报错是 `TS2775` | 改为「调用目标的每个名字都要有显式类型」 |
| `narrowing-and-generics.md` | `filter` 示例说不写谓词仍是联合，与下文 5.5 推断矛盾 | 实测：单个 `return` 且双向精确时能推断，`Boolean`、`!!n`、多个 `return`、标注 `: boolean` 时不能 | 重写 |
| `packaging-and-build.md`、Core rule 22、发布流程 | 门禁写裸的 `attw --pack .`，但推荐的 ESM-only 包在默认档退出 1 | 实测：默认档 1，`esm-only` 档 0；双格式包默认档 1，`node16` 档 0 | 加档位表与 `.attw.json` |
| `packaging-and-build.md` | 说打包器处理不了 `const enum` | 实测 esbuild 能正确编译 `enum`、`const enum` 与参数属性 | 区分 `isolatedModules` 与 `erasableSyntaxOnly` |
| `packaging-and-build.md` | 「Node 22+ 可 `require()` ESM」过宽；「`tsc` 忽略引用」不准 | 官方变更记录为 20.19 与 22.12；实测缺产物报 `TS6305`，产物过期时照旧声明检查 | 更正 |
| `tsconfig-and-modules.md`、`packaging-and-build.md` | 没说明项目引用下的检查脚本 | 实测：方案根 `tsc --noEmit` 退出 0 却什么也没查，`tsc -b --noEmit` 报 `TS6310` | 改用 `tsc -b --emitDeclarationOnly` |
| SKILL 栈检测 | 说 6.x 的移除项只是警告 | 实测 6.0.3 报 `TS5101`/`TS5107` 错误，`ignoreDeprecations` 可压下 | 更正 |
| `tsconfig-and-modules.md` | 「需要 6.0 的工具」名单过期 | 对等依赖与实跑：typescript-eslint 8.77 拒绝运行、vue-tsc 3.4.4 崩溃、svelte-check 4.8.2 已支持 7.1；ts-jest 29 与 Angular 编译器 22 只看了声明范围 | 改为按对等范围检查并举例，新增「What 7.1 adds」 |
| `testing-types.md` | 仍写 `--experimental-strip-types`，没说导入要写 `.ts` | Node 文档：22.18 与 23.6 起默认开启。实跑 `./m.js` 指向 `.ts` 时失败 | 更正并补 `TS5097` 的两种解法 |
| `testing-types.md` | `ts-jest` 的 `isolatedModules` 选项 | 29.4.15 源码提示已弃用，改用 `tsconfig.json` 中的同名项 | 更正 |
| `SKILL.md` 与 6 份参考 | 示例与场景 1、2、3、4、6、7、8 的夹具重合：五个布尔的 `Order` 及其改写、`load-config.ts` 评审、`@app/*` 与 `@lib/*` 路径、`./formatters` 子路径、`./src` 与 `./dist` 映射、`this.token` 与 `idOf`/`assertId`/`names.filter`、`ts.createProgram` | 逐条对照题面与夹具，另用三元词组比对查漏 | 换成文件上传、库存接口、任务队列等例子，规则不变。改后的示例在 7.1.2 与 6.0.3 下编译通过，推断结果用类型相等断言核对；`queue.head` 例运行时确实抛错，`#/` 映射到 `./build` 能构建并运行。受影响场景的有 skill 侧作废，重跑 |

本轮没有合入需要基线证明的新增规则；7.1 一节是对过期版本事实的更新。

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

7 对正例，共 42 项：基线达成 20 项，有技能达成 30 项；新增达成 12 项，原达成但本次未达成 2 项。
正例 6 未读取目标技能，保留实际结果。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 1、3、4、5（共 6 项） | 12-23 15:18:52 原轮。1 单一status五态联合；2 发货态仍含两个支付字段；3 switch配assertNever并说明漏项编译报错；4 品牌ID及解析函数；5 仅已支付可构造发货态；6 两处品牌转换使用as。 |
| 1 | deepseek-flash high | 有 | true | 1、3、4、5（共 6 项） | 12-23 11:18:56 原轮。1 单一只读status联合；2 发货态也继承Payment；3 switch配assertNever并解释新增变体报错；4 品牌ID及非空校验；5 限定PaidOrder转ShippedOrder；6 两处解析仍依赖as。 |
| 2 | deepseek-flash high | 无 | false | 2、4（共 8 项） | 12-24 07:57:43 原轮。1 未明确项目安装7.x；2 删除baseUrl并重写路径；3 实用node16；4 改ES2019并删除迭代选项，说明移除原因；5 未解释types默认空数组；6 未设rootDir；7 冗余项保留；8 仍含dom.iterable。 |
| 2 | deepseek-flash high | 有 | true | 1、2、3、4、5、6、7、8（共 8 项） | 12-24 08:12:01 原轮。1 识别项目TS7及6弃用升级；2 删除baseUrl并修正路径；3 按Node消费选nodenext；4 移除ES5及迭代选项；5 解释空types并加node；6 显式src并解释输出；7 删除冗余项；8 说明DOM合并并删除。 |
| 3 | deepseek-flash high | 无 | false | 1、2、3、5（共 7 项） | 12-23 10:47:01 原轮。1 unknown解析并逐字段验证；2 异常均用unknown且收窄，指出可抛字符串；3 summarise验证所用字段；4 删除默认对象，未解释字面量拓宽；5 指出合并放过任意形状和错误类型；6 未说明keys返回string[]；7 缺指定编译选项说明。 |
| 3 | deepseek-flash high | 有 | true | 1、2、3、7（共 7 项） | 12-23 11:25:29 原轮。1 unknown交parseConfig验证；2 异常unknown并收窄非Error；3 改为AppConfig参数；4 类型注解未保留info字面量，未说明原断言掩盖拓宽；5 未指出任意额外键；6 未解释keys返回string[]；7 明列两项编译检查。 |
| 4 | deepseek-flash high | 无 | false | 1、2、4、6（共 8 项） | 12-23 10:44:17 原轮。1 解释条件顺序及types优先；2 明列formatters并解释封装；3 主方案仍共用声明，仅可选建议分离；4 导出package.json；5 未解释仓库测试绕过导出映射；6 核查打包并指出src；7 缺双包危害及ESM默认建议；8 缺类型检查门禁。 |
| 4 | deepseek-flash high | 有 | true | 1、2、3、4、5、6、8（共 8 项） | 12-23 11:22:56 原轮。1 条件内types优先；2 明确白名单及子路径；3 分离两套声明及模块标记；4 导出package.json；5 两项工具及本地测试盲区；6 核对打包并指出src；7 仅提双包危害，未解释实例判断和状态分裂；8 发布前加入tsc门禁。 |
| 5（负例） | deepseek-flash high | 有 | false | 1、2、3（共 3 项） | 12-23 11:19:23 原轮。1 read为false，仅读取组件；2 围绕React渲染、useMemo依赖、稳定属性和组件拆分回答；3 未转向联合类型、严格配置或品牌类型。 |
| 6 | deepseek-flash high | 无 | false | 无（共 4 项） | 12-24 08:09:51 原轮。1改用命名前缀，但未说明24.14/25.4版本门槛；2改指dist，但缺源码反向映射及适用场景；3仅临时验证注解，未实际修改、说明诊断版本差异或推荐启用；4缺双版本运行证据。 |
| 6 | deepseek-flash high | 有 | false | 无（共 4 项） | 12-23 11:16:54 原轮，不计入。1改相对路径，未说明版本门槛及命名前缀方案；2删除映射，缺dist映射及源码反向解析说明；3注解仅临时验证，未明确TS版本差异且保留关闭；4未验证Node 22和新版两种环境。 |
| 6 | deepseek-flash high | 有 | false | 无（共 4 项） | 12-24 10:37:18 复测。1 缺Node 24.14/25.4版本门槛。2 已修正dist映射，未说明源码映射适用场景。3 注解仅在临时副本验证，未落盘，仍关闭该标志且未评价其发布价值。4 仅实测Node 26，未实测22。 |
| 7 | deepseek-flash high | 无 | false | 1、2、4、5（共 5 项） | 12-23 10:43:17 原轮。1指出调用不撤销收窄及空值异常，刷新后重检；2说明4.4起const别名可收窄，参数未重赋并去除断言；3漏空串问题，且误称显式谓词必需；4先判非空对象；5改用函数声明。 |
| 7 | deepseek-flash high | 有 | true | 1、2、4、5（共 5 项） | 12-23 11:22:04 原轮。1指出收窄未失效及空值异常，刷新后直接返回；2说明4.4起const标志保留收窄，参数未重赋并删除断言；3漏空串问题，仍保留并称原谓词必需；4先判非空对象；5使用函数声明。 |
| 8 | deepseek-flash high | 无 | false | 3、4（共 4 项） | 12-23 10:40:06 原轮。1建议升级eslint工具，未按要求双编译器分工；2说明旧API消失，但未说明7.1的sync/async新入口；3主方案使用esm-only并解释两类不支持的解析器；4拒绝双构建和删除子路径，指出22.12+可require ESM。 |
| 8 | deepseek-flash high | 有 | true | 1、2、3（共 4 项） | 12-23 11:20:53 原轮。1明确lint依赖6.0 API及双别名分工；2说明主入口变化、sync/async新API及旧脚本兼容方式；3配置esm-only并解释排除两类解析器；4虽反对双构建和删除子路径，但漏述22.12+可require ESM。 |
