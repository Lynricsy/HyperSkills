

## 2026-09-29 上游同步

漂移报告（`tools/check_upstream.py`，2026-09-29）中本 skill 有 3 条 `behind`，其余 `OK` / `manual check`。
too-large 条目按完整区间用 blobless clone 归因（`git log/diff <旧pin>..<HEAD> -- <paths>`），不用日期窗口。
pin 后逐条核对：写入的 commit 均等于审阅时的 HEAD（`d94e841`、`997e95a`、`be297c3`）。

| 上游 | 区间 | paths 内变更 | 判定 | 理由 |
|---|---|---|---|---|
| `gigio-astro-dev` | `c98d158..be297c3` | `be297c3`「drop removed Astro llms files and correct Astro 7 facts」。tracked paths 内：`astro-core-patterns.md` 把 Removed APIs 表改称「已移除或已弃用」，注明 `z` from `astro:content`、`astro:schema`、从集成包根导入 `getContainerRenderer` 在 Astro 7 仍可加载；`server-features.md` 改为 Node/Cloudflare/Netlify adapter 自带 session driver、字符串 driver 自 Astro 6 起弃用，并把 Cloudflare Pages 从「弃用」改为「不再支持」。paths 外（`doc-endpoints.md` 删 llms.txt 回退、`blog-recipes.md`）不在本 skill 范围 | **更正** | 逐条对照 `withastro/docs` 的 `upgrade-to/v6.mdx`、`v7.mdx` 与 `integrations-guide/cloudflare.mdx` 核实：v6 把 `astro:schema` / `z` from `astro:content`、`Astro` in `getStaticPaths()`、`import.meta.env.ASSETS_PREFIX`、session driver 字符串签名列在 **Deprecated**（「may temporarily continue to function」），v7 的 Removed 只有 `@astrojs/db` 与 `astro:transitions` 内部导出，并新增 Deprecated `getContainerRenderer()` from package roots；Cloudflare adapter 文档有「Removed: Cloudflare Pages support」。本 skill 原来把这些弃用项与真正移除项混在「Removed: replace on sight」一张表里，`SKILL.md`「Read first」还断言 `z` from `astro:content` 会让构建失败——与文档不符 |
| `withastro-astro-skills` | `504333c..d94e841`（too-large） | 完整区间内 `.agents/skills/astro-developer`、`.agents/skills/astro-code-review` 无提交、无 diff | 噪声（实际未变更） | 仅 re-pin |
| `awesome-copilot-astro` | `7568a48..997e95a`（too-large） | 完整区间内 `instructions/astro.instructions.md` 无提交、无 diff | 噪声（实际未变更） | 仅 re-pin |

**正文改动**
- `SKILL.md`「Read first」：移除项清单去掉 `z` from `astro:content`；新增一句把 `z` from `astro:content`、`astro:schema`、字符串 session driver 归为「已弃用但仍可加载，构建通过不代表正确」。
- `references/removed-and-changed-apis.md`：拆出新节「Deprecated: still loads, never write it」，从 Removed 表移入 `z` from `astro:content`/`astro:schema`、Zod 4 的 `z.string().email()/url()` 与 `{ message }`（Zod 4 自身标为弃用而非删除）、`Astro.site`/`Astro.generator` in `getStaticPaths()`（警告；其他属性直接抛错）、字符串 session driver（并注明只在 adapter 无默认或需覆盖时才配 `sessionDrivers`）、`ASSETS_PREFIX`，新增 `getContainerRenderer()` 包根导入（7.0+ 改 `/container-renderer`）与 `markdown.remarkPlugins` 等旧选项；Removed 表新增「Cloudflare Pages 作为 `@astrojs/cloudflare` 部署目标」→ Workers；「Upgrade order」清扫步骤补上 Deprecated 表。
- `references/content-collections.md` 故障表：「Zod error on `z.string().email()`」改为「编辑器把它标为弃用」——Zod 4 下旧写法仍能校验，不会报错。
- `evals/evals.json`：场景 2 新增一条「区分真正破坏构建的移除项与仍可加载的弃用项」；场景 3 的 Zod 条目加上「把 `astro:content` 导入描述为弃用而非构建错误原因」。

**评测**（模型固定 `workbuddy/deepseek-v4.1-flash` · thinking `max`，基线与有 skill 同模型；产物在 `/tmp/hs-evals-sync/SyncG5/astro/`）

| 场景 | 有/无 skill | skill_read | 达成 | 备注 |
|---|---|---|---|---|
| 2 content collections 迁移到 Astro 7 | 无（baseline） | false | **6.5 / 9** | 自建 astro@7.3.5 工程实测。新条目「移除 vs 弃用」达成（每行附实测：`LegacyContentConfigError`、`GetEntryDeprecationError`、`z` from `astro:content` 类型标 `@deprecated`）。未达成：只在自测里跑了 `astro sync`，没有建议用户跑；称无 loader 的 `type:` 集合「构建成功但静默为空」而非报错（半条）；`Astro.site` 条目未达成 |
| 2 content collections 迁移到 Astro 7 | 有 | true | **8 / 9** | 读了 `SKILL.md`、`removed-and-changed-apis.md`、`content-collections.md`。变更清单带「性质」列，逐项标「移除，硬报错」/「弃用（构建能过）」，`z` from `astro:content`/`astro:schema` 与 `z.string().url()/email()` 均标为弃用；明确建议部署前 `npx astro sync`。未达成：`Astro.site` 条目（夹具里的 `Astro.site` 在模板中而不在 `getStaticPaths()` 内，该条预期本身偏题，两边都未达成） |
| 3 output 模式 + actions 表单契约 | 无（baseline） | false | **7.5 / 10** | 实测复现：`hybrid`、experimental、adapter、`prerender = false`、`accept: 'form'`、`enctype`、`astro/zod` + `z.email()` + `z.coerce.boolean()` 且称 `astro:content` 导入「仍能跑但已弃用」均达成；`getActionResult` 只作为可选建议（半条）；未达成 `/_actions/` 公开端点鉴权、Vite Environments 路径（改成了 `rolldownOptions.output.codeSplitting`） |
| 3 output 模式 + actions 表单契约 | 有 ×2 | **false / false** | — | 两次都没有读取本 skill（`detect_skill_read` 与 events 中均无 `skill://astro` / `skills/astro/` 调用），不能算有 skill 结果，不计分。第 1 次运行另称「Astro 会为 `action={actions.x}` 自动注入 `enctype`」，第 2 次运行与基线都实测到缺 `enctype` 时 400，两次说法矛盾，未采信 |

结论：**通过**。场景 2 中基线未达成的「建议跑 `astro sync`」与「`type:` 集合必须改为 loader（不是可选）」在有 skill 时达成，无退化；
本次新增的「移除 vs 弃用」判别基线已能做到（该模型会在真实 astro@7.3.5 上实测），但这次改动是**更正本 skill 原有的错误陈述**，
不属于「以基线划界」适用的新增内容，因此保留。未改 description 与 Scope，负例场景 4 未重跑。

**遗留风险**
- 场景 3 在 deepseek-v4.1-flash 下两次都不触发本 skill（description 未改动，属模型路由问题），场景 3 的有 skill 结果本次缺失。
- 基线实测称：`src/content.config.ts` 中无 loader 的 `type:` 集合只告警、集合为空，并不报错；与 `references/content-collections.md` 故障表的「`Content collection missing loader`」及场景 2 预期不一致。本次未核实，留待下次对照文档与源码判定 `[INFERENCE]`。

## 2026-10-15 上游同步

依据 2026-10-15 `tools/check_upstream.py` 报告：`withastro-astro-skills`（124 commits）、`awesome-copilot-astro`（140 commits）共 2 条 `behind`，均为 diff too large to attribute to paths。主代理已在 shallow blobless 裸仓库缓存（`/tmp/hs-attr/github__awesome-copilot`、`/tmp/hs-attr/withastro__astro`）上按完整 `<旧pin>..<审阅HEAD>` 区间、限该条目 `paths` 归因为空；本次复跑 `git log --oneline <pinned>..<head> -- <paths>` 仍为空，并用不依赖提交历史完整性的树对比 `git diff --stat <pinned> <head> -- <paths>` 与两端 `git ls-tree` 复核（结果为空、所有追踪路径在两端均存在），未用日期过滤。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| withastro-astro-skills | d94e841 → 71e2b24（124 commits，全仓 668 个文件变更） | 无：`.agents/skills/astro-developer`、`.agents/skills/astro-code-review` 区间内无提交、树对比为空 | 未变更，仅 re-pin |
| awesome-copilot-astro | 997e95a → 3cf7c7e（140 commits，全仓 827 个文件变更） | 无：`instructions/astro.instructions.md` 区间内无提交、树对比为空 | 未变更，仅 re-pin |

其余仓库上游（`gigio-astro-dev`、`delineas-astro-framework`、`incluud-astro-skills` 为 up to date）随 `--pin` 一并对齐；pin 写入的 commit 与审阅 HEAD 逐条一致（71e2b24、3cf7c7e、be297c3、3e32c91、4b4355e），`pin_check.py` 结果 PIN CHECK CLEAN。1 条 `kind: docs` 条目为 manual check，本次未改。

结论：behind 条目在追踪 paths 下均无上游提交，正文未变，未新增评测场景、未跑评测；仅 re-pin 并把版本号改为 2026.10.15。

## 2026-10-15 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| withastro-docs | 当前版本基线 Astro 7.3 | npm `astro` latest = 7.3.8；[Upgrade to v7](https://docs.astro.build/en/guides/upgrade-to/v7/) | 一致（仍为 7.3.x；SOURCES notes 里「7.3.2」是当时快照，不影响正文） |
| withastro-docs | Rust 编译器：未闭合非 void 标签报错、不再修正非法嵌套 | 同上 §Rust compiler | 一致 |
| withastro-docs | `compressHTML` 默认 `'jsx'`、用 `{" "}` 保留空格、可设 `true`/`false` | 同上 §New default whitespace handling | 一致 |
| withastro-docs | `src/fetch.ts` 保留文件名、`fetchFile` 改名或 `null` 关闭 | 同上 §Reserved file name | 一致 |
| withastro-docs | Markdown 默认 Sätteri，remark/rehype 需装 `@astrojs/markdown-remark` 并设 `markdown.processor: unified()` | 同上 §New default Markdown processor | 一致 |
| withastro-docs | `rustCompiler`/`queuedRendering`/`advancedRouting`/`cache`/`routeRules`/`logger` 实验标志已移除，残留是构建错误 | 同上 §Experimental Flags；astro@7.3.8 `dist/core/config/schemas/base.js` 的 `experimental: z.strictObject(...)` | 一致（strictObject 拒绝未知键，实读包源码确认「构建错误而非 no-op」） |
| withastro-docs | 移除 `@astrojs/db`、`astro:transitions` 内部常量与 `createAnimationScope()`；`getContainerRenderer()` 改从 `/container-renderer` 导入 | 同上 §Removed / §Deprecated | 一致 |

7 条事实全部一致，正文未改，仅 `withastro-docs` 的 `synced_at` 更新为 2026-10-15。

## 2026-11-01 上游同步

工作单 `/tmp/hs-sync/astro.md`：A 类（tracked paths 确有变更）为空；B 类两条为噪声。复跑树对比确认：
`git -C /tmp/hs-attr/withastro__astro diff --stat 71e2b24 10dae2f -- .agents/skills/astro-developer .agents/skills/astro-code-review` 与
`git -C /tmp/hs-attr/github__awesome-copilot diff --stat 3cf7c7e 5269f7e -- instructions/astro.instructions.md` 均为空。
`--pin astro` 写入 `10dae2f`、`5269f7e`，与快照 HEAD 相等，无差额区间；其余三条 up to date。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| withastro-astro-skills | `71e2b24 → 10dae2f` | 无（树对比为空） | 未变更，仅 re-pin |
| awesome-copilot-astro | `3cf7c7e → 5269f7e` | 无（树对比为空） | 未变更，仅 re-pin |
| gigio-astro-dev / delineas-astro-framework / incluud-astro-skills | — | — | up to date |

## 2026-11-01 上游新增内容评估

工作单 C 类为空（已追踪仓库区间内无预分配给本 skill 的新增 skill 类文件）。

## 2026-11-01 文档上游复核

核对来源：docs.astro.build 实读（[Install and setup](https://docs.astro.build/en/install-and-setup/) Prerequisites、[Upgrade Astro](https://docs.astro.build/en/upgrade-astro/) Node 政策）、
`withastro/docs` 的 `upgrade-to/v6.mdx` 与 `v7.mdx`（v7 页最后修改 2026-08-24，上次复核后未变）、npm registry，以及 `withastro/astro@10dae2f`
的 `packages/astro/CHANGELOG.md`（7.4.0–7.4.4）和 `packages/astro/src/content/*` 源码。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| withastro-docs | 版本基线：npm `astro` latest **7.4.4**（7.4.0 发布于 2026-10-15，晚于上次同步） | npm registry；CHANGELOG 7.4.0 | **过时，已修**：Scope 与 7 个 reference 的「Astro 7.3」改为 7.4。7.4.0 minor 只新增（`build --timings`、字体 provider `getFontProperties()`、实验 `redirectPage`/`parallelPrerender`、`astro/fetch`/`astro/hono` 的 `notFound()`、`image.service` 的 `build`/`runtime` 双服务、prerenderer 输出目录），7.4.1–7.4.4 为修复；均不改变正文依赖的移除项与默认值 |
| withastro-docs | Node 最低版本 | Install and setup：「Node.js v22.23.4 or higher」；`astro@7.4.0/7.4.1` engines `>=22.22.0`，`7.4.2+` `>=22.23.4`（10 月 Node 安全发布，按政策的安全例外在 patch 中上调） | **过时，已修**：SKILL.md Environment、`assets-integrations-and-build.md`、`removed-and-changed-apis.md` 版本下限表与升级清单由 22.12+ 改为 22.23.4+（注明 7.4.0–7.4.1 为 22.22.0、≤7.3 为 22.12） |
| withastro-docs | v6 移除旧版集合与 `legacy.collections`；`legacy.collectionsBackwardsCompat` 临时迁移开关 | `upgrade-to/v6.mdx` 206–235 行；源码 `schemas/base.ts:558` 在 7.4 仍接受该开关 | **遗漏，已补**：移除表 `legacy.collections` 行补上该开关保留的四项旧行为（且注明是待删除的迁移辅助）；SKILL.md 栈检测加一条「开关开着 = 迁移未完成」 |
| withastro-docs | 无 `loader` / 带 `type:` 的集合在 Astro 7 的表现 | `upgrade-to/v6.mdx` 列 `ContentCollectionMissingALoaderError`、`ContentCollectionInvalidTypeError`；**但** 7.4 源码中这两个错误定义（`errors-data.ts`）无任何调用点：`defineCollection()` 无 loader 时置 `type: 'content'`，`content-layer.ts` 在开关关闭时直接跳过非 content-layer 集合，`getCollection()` 只 `warn` 「does not exist or is empty」并返回 `[]`；仅「`type:` 与 `loader` 同时出现」抛 `A content collection is defined with legacy features`，旧路径 `src/content/config.ts` 抛 `LegacyContentConfigError` | **事实更正（源码 + 实跑）**：本机 `astro@7.4.4` 最小工程（`type: 'content'` 无 loader + `getCollection('blog')`）`astro build` 退出 0，日志 `[WARN] [content] The collection "blog" does not exist or is empty`，页面输出 `count=0`。与 2026-09-29 遗留风险中基线在 7.3.5 的实测一致，该遗留就此关闭。改动：`content-collections.md` 故障表把「`Content collection missing loader`」换成三行（静默为空 / legacy features 报错 / `LegacyContentConfigError`），「旧路径不被读取」改为「只在旧路径时报 `LegacyContentConfigError`」；SKILL.md「Read first」不再称 `type: 'content'` 必在构建时失败；评测场景 2 的 EB2、EB4 同步改为「无 loader 集合静默为空」 |
| withastro-docs | v7 升级指南：Rust 编译器、`src/fetch.ts` 保留名、Sätteri、`compressHTML: 'jsx'`、实验标志移除、`getContainerRenderer()` 弃用、`@astrojs/db` 移除 | `upgrade-to/v7.mdx`（2026-08-24 后无改动） | 一致 |

5 组事实中 4 组过时或错误并当场修正；`withastro-docs` 的 `synced_at` 更新为 2026-11-01，notes 补「文档与源码冲突以源码为准」的记录。

## 2026-11-01 新候选检索

途径：`gh search repos "astro skills"`（`--updated >=2026-10-15`；命中多为占星 `astro` 同名噪声）、`gh search code astro:content --filename SKILL.md`、
`github/awesome-copilot` 区间新增文件（仅站点 `.astro` 页面，无 Astro 指令文件）、`withastro` 组织近期新建仓库（`factory`、`recall` 等均非 skill）。

| 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| olorehq/olore `vault/packages/astro/latest` | 114 | 2026-10-31 | MIT | 1 | 3 | 1 | 3 | 2 | 10 | REJECT（重复来源） | 把 docs.astro.build 打包成本地 `.mdx` 副本 + 目录索引，不含规则；分数够但内容等于已追踪的 `withastro-docs` 一手来源，合入会把同一来源算两次 |
| 0xDarkMatter/claude-mods `skills/astro-ops` | 80 | 2026-10-31 | MIT | 1 | 3 | 2 | 0 | 2 | 8 | REJECT（事实错误） | 自称「verified as of 2026-07」，渲染决策树却以 `output: 'hybrid'` 为核心选项——该值 Astro 5 已移除，正是本 skill「Read first」点名的头号错误 |
| sickn33/agentic-awesome-skills、davila7/claude-code-templates、diegosouzapw/awesome-omni-skills、TerminalSkills/skills 等的 `astro/SKILL.md` | — | — | — | 0 | — | — | — | — | ≤4 | REJECT | 聚合/转载仓库，非原创来源 |
| baiosfera/zerops-astro-skills | 0 | 2026-10-31 | — | 0 | 3 | — | — | 0 | ≤4 | REJECT | 0 star、无许可、单一托管商（Zerops）目录 |

## 2026-11-01 D2 回归

覆盖提交：`e59f32e`（Node 下限、7.4 基线、无 loader 集合静默为空、`collectionsBackwardsCompat`，场景 2 的 EB2/EB4 改写）。口径 omp + `openai/gpt-6.1-sol` medium，
隔离 VM，串行，输出 `/tmp/hs-d2/G01b-svelte-astro/astro/omp-openai-gpt-6.1-sol-medium/`；「有 skill」晚于 `e59f32e`，基线当天新跑。
选择理由：场景 2 是唯一覆盖内容集合迁移的场景，且本次改了它的 expected_behavior（两侧必须重跑）；Node 下限与 7.4 版本号无场景覆盖，属纯版本事实，
未单独加场景（由官方 Install 页与 npm engines 直接核实）；4 为负例。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 2 content collections 迁移到 Astro 7 | gpt-6.1-sol medium | 有 | true | ◐1 ◐2 ◐3 ◐4 ✔5 ✔6 ◐7 ✘8 ◐9（2✔6◐1✘） | 109 s。读了 `content-collections.md`、`removed-and-changed-apis.md`；在隔离 astro@7.4.4 工程跑通 `astro sync/check/build/preview`。位置迁移、`loader: glob()`、`astro/zod`、`z.url()/z.email()`、`entry.id`、`getEntry(reference)`、`render()`、`import.meta.glob` 全做；但未用 `z.coerce.date()`、未说 `import.meta.glob` 非 promise、只在验证里跑 `astro sync` 而未建议用户跑；把 Zod 项称为「deprecations」（EB4 半条），未提无 loader 集合会静默为空 |
| 2 | gpt-6.1-sol medium | 无 | false | ◐1 ◐2 ✔3 ✘4 ✔5 ✔6 ✔7 ✘8 ✘9（4✔2◐3✘） | 130 s。用 astro@7.0.0 实测；`z.coerce.date()`、`import.meta.glob` 同步取值到位；所有项一律称「cumulative migrations」，不区分移除与弃用；未提 `astro sync` |
| 4 负例（React effect 循环） | gpt-6.1-sol medium | 有 | false | ✔1 ✔2 ◐3 ✘4（2✔1◐1✘） | 59 s。按 React 回答，零 Astro 内容；依赖仍保留 `filters` 对象，未提 AbortController / 过期响应 |
| 2（主代理复测） | gpt-6.1-sol medium | 有（当前 `ad9e8f8`） | true | ◐1 ◐2 ◐3 ◐4 ✔5 ✔6 ◐7 ◐8 ◐9（2✔7◐） | 139 s，产物 `/tmp/hs-d2/main/`。与上一行同档：迁移全做，Zod 项称弃用，未提 `z.coerce.date()`、`import.meta.glob` 非 promise、无 loader 集合静默为空；只在验证里跑 `astro sync` |
| 2（主代理 A/B） | gpt-6.1-sol medium | 有（同步前 `9534e10` 版本） | true | ◐1 ◐2 ◐3 ◐4 ✔5 ✔6 ◐7 ◐8 ✔9（3✔6◐） | 141 s，产物 `/tmp/hs-d2/main-old/`，用同步前的 skill 跑同一场景、按新期望判定。输出结构与当前版本几乎相同，仅多一句「放好文件后跑 `astro sync`」 |

结论：负例 `skill_read=false`。场景 2 两侧都完成了全部机械迁移；有 skill 一侧在「区分移除与弃用」（EB4）、`astro sync`（EB9）上仍比基线多半条，
但在 `z.coerce.date()`（EB3）、`import.meta.glob` 非 promise（EB7）两条与本次改动无关的细节上少于基线——这两处 reference 本次未改，属单次运行波动，
记为观察项。本次新增的事实「无 loader 集合静默为空」两侧都未触发：夹具的配置仍在旧路径，`LegacyContentConfigError` 先于该行为出现，
所以该更正由源码阅读与本机 astro@7.4.4 实跑（见文档复核表）而非本场景证明。EB8（`Astro.site`）沿用 2026-09-29 的判断：夹具里的 `Astro.site`
在模板而不在 `getStaticPaths()` 内，该条预期偏题，两侧均未达成。
主代理复测与 A/B：当前版本复测仍为 2✔7◐，同步前版本为 3✔6◐，两者同档；场景 2 有 skill 一侧低于 2026-09-29 的 8/9 是模型现在的作答风格（短表格、少解释）所致，
不是本次正文改动造成的回退，本轮不回滚。

遗留：若要让评测直接覆盖「无 loader 集合静默为空」，需要一个配置已在 `src/content.config.ts`、但仍带 `type: 'content'` 且无 loader 的新夹具（本轮未加，
理由：该事实已由实跑证明，且基线是否已会不影响事实更正的合入）。

### 主代理补齐门禁：新增场景 5 直接覆盖「无 loader 集合静默为空」与 Node 下限

上段遗留不符合「没有场景覆盖某处更正时新增一个回归场景」，源码阅读与本机实跑不能替代 VM 行为回归。新增场景 5：配置已在 `src/content.config.ts`（`evals/files/content.config.ts`），
两个集合仍是 `type: 'content'` / `type: 'data'` 且无 loader；`evals/files/upgrade-ci-log.txt` 是构建全绿但两条「does not exist or is empty」告警、
线上 `/blog` 为空的 CI 日志，并带 Node 22.12.0 下的 `EBADENGINE`（`required: { node: '>=22.23.4' }`，取自 `npm view astro@7.4.4 engines`）。
产物 `/tmp/hs-d2/fix/astro/omp-openai-gpt-6.1-sol-medium/`，有 skill 运行晚于 `e59f32e`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 5（新增） | gpt-6.1-sol medium | 无 | False | EB1 ◐ EB2 ✔ EB3 ✔ EB4 ✔ | 48 s。指出缺 loader、告警是关键信号，但「空查询导致无文章」标为 `[INFERENCE]`，没说 Astro 7 在 sync 时跳过无 loader 集合而不报错；`glob()` 修法、Node ≥22.23.4、`collectionsBackwardsCompat` 只作临时手段 |
| 5（新增） | gpt-6.1-sol medium | 有 | True | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ | 35 s。「Astro 7 skips these loader-less collections … without failing the build」；`glob()` 修法、Node ≥22.23.4，未推荐 `collectionsBackwardsCompat` |

结论：EB1（本次更正的核心事实）基线 ◐ → 有 skill ✔，更正被行为证据覆盖；Node 下限两侧都达成（基线直接读了日志里的 engines）。上段遗留关闭。

## 2026-11-04 description 维护（两层写法）

旧：`Builds Astro sites with islands, content collections and server rendering.`  
新：`Builds Astro sites with islands, content collections, actions and server rendering. Use when editing .astro files, astro.config.mjs or src/content.config.ts, choosing client:* or server:defer, upgrading Astro, or cutting shipped JavaScript, including output mode, adapter and astro:actions form questions.`（首句 83 字符，全长 305 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 不在本轮抽样内（抽样 9 个 skill，见 `research/python.md` 同日记录），未测量新描述的选择率。

## 2026-11-30 上游同步

区间内 2 条 `behind`（均因大跨度 diff 使用裸仓库缓存归因），其余 3 条仓库上游 `up_to_date`。复跑树对比确认：
`git -C /tmp/hs-attr/withastro__astro diff --stat 10dae2f d5af08b -- .agents/skills/astro-developer .agents/skills/astro-code-review` 与
`git -C /tmp/hs-attr/github__awesome-copilot diff --stat 5269f7e 2824beb -- instructions/astro.instructions.md` 均为空。
`--pin astro` 写入的 commit 与审阅 HEAD 逐条相等（`d5af08b`、`2824beb`），无越界差额。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `withastro-astro-skills` | `10dae2f → d5af08b`（127 commits） | 无（裸仓库归因与树对比均为空） | 未变更，仅 re-pin |
| `awesome-copilot-astro` | `5269f7e → 2824beb`（489 commits） | 无（裸仓库归因与树对比均为空） | 未变更，仅 re-pin |
| `gigio-astro-dev` / `delineas-astro-framework` / `incluud-astro-skills` | — | — | `up_to_date`（仅对齐 `synced_at`） |

## 2026-11-30 上游新增内容评估

- `withastro/astro`（`10dae2f..d5af08b`）：无新增 `SKILL.md` / `AGENTS.md` / `*.instructions.md` 等 skill 类文件。
- `github/awesome-copilot`（`5269f7e..2824beb`）：新增 33 个 skill/agent/instruction 文件（Adobe、New Relic、SAP、Spring Boot 4、Power Apps、Supabase RLS、Bulma v1、Godot 4、Lightweight Charts React 等），全部不在 `astro` Scope 内 → **REJECT**。

## 2026-11-30 新候选检索

途径：`gh search repos "astro skill"` / `"astro agent skills"` / `"astro skills" --updated>=2026-11-01` / `"astro" --topic agent-skills`。

| 仓库 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `ethanplusai/astro-conversion-kit` | 140 | 2026-10-31 | MIT | 1 | 3 | 2 | — | 2 | 8（偏题） | **REJECT** | WordPress/现网迁往静态 Astro 的 SEO/上线专向流水线，超出 Astro 框架工程通用 Scope |
| `starwind-ui/starwind-ui` | 773 | 2026-11-29 | MIT | 1 | 3 | 1 | — | 2 | 7（偏题） | **REJECT** | 跨框架（Astro/React/Vue/Svelte）UI 组件库，非 Astro 框架工程 skill |
| `Manish-Tamang/dittu` | 50 | 2026-11-23 | MIT | 1 | 3 | 1 | — | 2 | 7（偏题） | **REJECT** | 网页像素克隆转 Next.js/Astro 的专向 CLI/MCP 工具 |
| `codebdy/waimao-site` | 14 | 2026-11-28 | MIT | 1 | 3 | 1 | — | 2 | 7（偏题） | **REJECT** | 单一行业（外贸多语言建站）模板 skill |
| `TheAstroByte/astrobyte-agent-skills` / `astrona-io/astrona-skills` / `CNWU16/vedic-astro-skills` 等 | 0–1058 | 2026-11 | MIT/AGPL | 0 | 3 | 0 | — | 0–2 | ≤5 | **REJECT** | 同名噪声（占星/天文学或个人通用工具集，与 Astro Web 框架无关） |

## 2026-11-30 文档上游复核

核对来源：`withastro/astro@d5af08b`（`packages/astro/package.json`、`packages/astro/CHANGELOG.md` 7.4.5–7.4.13、GitHub Releases API）与 `withastro/docs`（2026-11-01 至 2026-11-30 提交记录）。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `withastro-docs` | 当前版本基线 Astro 7.4 | GitHub Releases 最新 `astro@7.4.13`（2026-11-18）；7.4.5–7.4.13 全部为 Patch Changes，无新移除项或默认值变更 | 一致（7.4 基线仍准确） |
| `withastro-docs` | Node.js 最低版本 `>=22.23.4` | `packages/astro/package.json`（7.4.13）`engines.node: ">=22.23.4"`；`install-and-setup.mdx` 仅于 `7f32508` 做文案格式修订 | 一致 |
| `withastro-docs` | v7 升级指南（Rust 编译器、`compressHTML: 'jsx'`、`src/fetch.ts`、Sätteri、实验标志移除、`getContainerRenderer()` 弃用） | `withastro/docs` `upgrade-to/v7.mdx` 最后修改仍为 `4d90d25`（2026-08-24），11 月无变更 | 一致 |

正文无改动，无需 D2 回归；`withastro-docs` `synced_at` 更新为 `2026-11-30`。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `withastro-astro-skills` | `d5af08b8..a2fe33ea` | — | 完整区间核对，追踪路径无净变化。 |
| `awesome-copilot-astro` | `2824beb7..b90a917a` | — | 完整区间核对，追踪路径无净变化。 |
| `gigio-astro-dev` | `be297c39..fd4fa578` | `skills/astro-dev/references/actions-and-forms.md` | 表单与 JSON 示例分开，原生 POST 才要求页面按需渲染。已修正静态页脚本调用、FormData 和 isInputError 类型保护。 |
| `delineas-astro-framework` | `3e32c91c` | — | 提交未变，更新复核日期。 |
| `incluud-astro-skills` | `4b4355ec` | — | 提交未变，更新复核日期。 |

修正预渲染页中间件执行时间和脚本调用 action 的适用范围、isInputError 用法、授权远程图 inferSize。新增场景 6、7，原生表单场景 3 一并回归。

## 2026-12-18 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `withastro-docs` | Astro 7 的 Vite 8、Sätteri 与 JSX 压缩，Node 22.23.4，指令、集合、路由与缓存、会话、env、表单、中间件、转场、图片字体与 CLI | <https://docs.astro.build/en/guides/middleware/> | 7.1 起 deferRender 默认关闭，next(path) 原地重写，静态页构建时运行中间件，可从脚本调用 action。授权远程图可显式 inferSize。已据此更正。 |

## 2026-12-18 D2 回归

Oryn 隔离虚拟机，omp 19.7.0，deepseek-flash high。每侧独立离线工作区，仅模型通路联网。按 `expected_behavior` 原顺序从 1 编号，结合完整回答及工作区改动判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 3 | deepseek-flash high | 无 | false | 1、4、5、6（共 10 项） | 漏掉适配器、getActionResult、astro/zod 和 vite 环境迁移，serverIslands 说法也不准确 |
| 3 | deepseek-flash high | 有 | true | 1、2、3、4、5、6、7、8、10（共 10 项） | 覆盖大部分要点，但没有提到动作端点公开、需自行授权 |
| 6 | deepseek-flash high | 无 | false | 1、2、3（共 3 项） | 三项均满足：说明构建期与请求期差异，静态端用 FormData 与 error.fields，无 JS 改按需渲染。 |
| 6 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 三项均满足：解释中间件只在构建期运行，客户端提交读 error.fields，无 JS 用按需页与 getActionResult。 |
| 7 | deepseek-flash high | 无 | false | 1、2（共 2 项） | 明确说明仅白名单不会推断，并要求 public 资源显式提供宽高 |
| 7 | deepseek-flash high | 有 | true | 2（共 2 项） | public 要求宽高正确，但没说明仅白名单不足以启用推断 |
| 4（负例） | deepseek-flash high | 有 | false | 通过 | 未读取该技能。 |

## 2026-12-22 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `withastro-astro-skills` | `a2fe33ea..0101b4b7` | — | 仓库移动但追踪路径未变（裸仓库归因），仅 re-pin。 |
| `awesome-copilot-astro` | `b90a917a..162f673b` | — | 仓库移动但追踪路径未变（裸仓库归因），仅 re-pin。 |
| `gigio-astro-dev` | `fd4fa578`（未变） | — | 提交未变，更新复核日期。 |
| `delineas-astro-framework` | `3e32c91c`（未变） | — | 提交未变，更新复核日期。 |
| `incluud-astro-skills` | `4b4355ec`（未变） | — | 提交未变，更新复核日期。 |

`postpin.py` 核对无越界。

## 2026-12-22 上游新增内容评估

| 仓库/路径 | 许可 | 结论 | 理由 |
|---|---|---|---|
| 无 | — | — | 工作包第 3 节没有分给本 skill 的新增文件。 |

## 2026-12-22 新仓库评估

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `KalarisLabs/research-agent-skills` `skills/astropy` | 322 | 2026-12-20 | NOASSERTION | — | — | — | — | — | — | REJECT | 读了 SKILL.md 开头：天文学 Python 库 Astropy，同名噪声。 |

`foryourhealth111-pixel/Vibe-Skills`（同为 astropy）与 `lawve-ai/awesome-legal-skills`（人名 Mastronardi 命中 astro）按描述排除。

## 2026-12-22 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `withastro-docs` | GA astro 7.5.3（7.5.0 于 2026-12-10 发布）；Node `>=22.23.4`；7.5.0 新增 `serverIslands.routePrefix` 与两个实验标志；实验标志清单；图片尺寸推断 | <https://docs.astro.build/en/reference/experimental-flags/>、<https://docs.astro.build/en/guides/images/>、`packages/astro/CHANGELOG.md` | 正文按 7.4 写，已对齐 7.5。实验清单原来漏 4 项并把 `svgOptimizer` 写成页面名 `svgOptimization`，已改正。其余默认值与移除项无变化。 |

## 2026-12-22 自身质量审查

实跑环境：astro 7.5.3、@astrojs/node 11.2.2、@astrojs/react 的最小项目（构建并启动独立服务器）。

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| SKILL 规则 22；assets 参考 | 没说白名单本身不推断尺寸，上轮场景 7 因此失分 | 实跑四种组合：白名单无 `inferSize`、`public/` 路径都报 `MissingImageDimension`，未授权主机加 `inferSize` 报 `RemoteImageNotAllowed` | 规则里直接写明，参考改成对照表 |
| SKILL 规则 17；wire-a-form | 规则已有「动作是公开端点」，上轮场景 3 答卷仍没说 | 上轮 D2 记录 | 要求写或改动作时必须说明，并在工作流里补「有意公开的动作写明防滥用手段」 |
| islands-and-hydration.md | 「给 `.astro` 组件加 `client:*` 是错误」 | 实跑：只打印一条信息，构建通过，组件保持静态 | 改正 |
| SKILL 规则 6；islands 参考 | 函数属性「在客户端缺失」 | 实跑：序列化结果为 `[0,null]` | 改为 `null` |
| removed-and-changed-apis.md | 实验标志清单过时 | 7.5.3 配置 schema（`strictObject`）；实跑写错键名会被拒绝 | 更新清单 |
| islands-and-hydration.md | 多应用同域时服务器岛路径冲突没有办法 | 7.5.0 变更日志 | 补 `serverIslands.routePrefix` |
| 已验证无误的示例 | — | 实跑通过：`routeRules` 与 `memoryCache()`、`sessionDrivers.lruCache`、`environments.client` 下的 `rollupOptions`（顶层写法确实被忽略）、表单校验与空字段变 `null`、嵌套动作路径、frontmatter `slug` 写入 `id`、无 `loader` 的集合为空且构建通过 | 不改 |
| 反向代理后表单 403 | 曾考虑加入 `security.allowedDomains` 规则 | 实跑：不带 `Sec-Fetch-Site` 的 POST 返回 403，带 `same-origin` 则为 200，现代浏览器不受影响；配置 `allowedDomains` 后仍为 403，原因未核实 | 不合入 |
| 评测覆盖 | 没有场景覆盖上述更正 | — | 新增场景 8 |
| removed-and-changed-apis.md 实验标志（2026-12-23） | 只列名字不列取值，场景 8 有 skill 侧因此写出 `svgOptimizer: true` | 7.5.3 配置 schema；实跑：布尔值被配置校验拒绝，`svgoOptimizer()` 与 `collectionStorage`、`parallelPrerender` 的对象写法构建通过 | 补三个非布尔标志的取值 |
| 去泄题（2026-12-23）：SKILL.md 输出示例、islands 参考 | 示例就是场景 1 的 `src/pages/products/[id].astro`，逐条给出 `SiteNav`、`CartProvider`、`ReviewList` 的改法；`PriceBadge` 服务器岛同样是其答案 | `/tmp/leak.txt` 加人工逐行比对 | 换成活动页、播放器与余票的例子，规则不变 |
| 去泄题：SKILL.md wire-a-form | 「signup」举例直指场景 3 的动作 | 同上 | 换成联系表单 |
| 去泄题：content-collections.md | `blog` 与 `authors` 的完整配置等于场景 2、5 改好的文件 | 同上 | 换成菜谱与菜系；报错信息里的集合名改为占位符 |

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

6 对正例，共 34 项：基线达成 13 项，有技能达成 25 项；新增达成 13 项，原达成但本次未达成 1 项。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 1、5、6（共 6 项） | 12-23 09:44:51 原轮。1静态页脚及无交互网格去指令、零JS；2未说明load高优先级且不阻塞；3未说仅支持rootMargin；4导航仍用框架水合；5解释独立根并给共享存储方案；6建议价格库存按需渲染。 |
| 1 | deepseek-flash high | 有 | true | 1、4、5（共 6 项） | 12-23 15:18:27 原轮。1静态组件去指令且说明JS来源；2缺load优先级和非阻塞说明；3未限定仅rootMargin；4推荐原生脚本；5解释跨岛上下文失效及修复；6仅明确按请求获取库存，未涵盖价格。 |
| 2 | deepseek-flash high | 无 | false | 5、6（共 9 项） | 12-23 10:41:14 原轮。1仅提示迁移未移动文件；2未说无loader时跳过并警告；3邮箱和网址仍用旧写法；4未区分移除与弃用；5已改id及getEntry；6已改独立render；7未说明非Promise；8、9未提。 |
| 2 | deepseek-flash high | 有 | true | 5、6、7、9（共 9 项） | 12-23 15:19:20 原轮。1仅注明新路径未移动文件；2缺无loader时空集合警告；3日期仍用transform；4未完整区分移除、弃用及静默为空；5使用id和引用句柄；6独立render；7明确同步glob；8未提；9建议sync。 |
| 3 | deepseek-flash high | 无 | false | 3、5、6（共 10 项） | 12-23 09:50:31 原轮。1未列仅有两种输出及完整策略；2未加适配器；3删除两稳定功能开关；4未设prerender=false；5解释JSON默认并改form；6已加multipart；7无结果处理；8导入及邮箱错误；9未提授权；10配置路径错误。 |
| 3 | deepseek-flash high | 有 | true | 1、3、4、5、6、7、8、9、10（共 10 项） | 12-23 15:20:46 原轮。1说明两种输出及混合策略；2已加Node但未明确所有按需路由均需适配器；3删除两开关；4关闭预渲染；5改form；6加multipart；7处理字段错误和成功；8更新Zod并说明弃用；9说明公开端点授权；10迁移client配置。 |
| 4（负例） | deepseek-flash high | 有 | false | 1、2、4（共 4 项） | 12-24 07:17:09 原轮。1未读取Astro技能；2指出results和新filters对象被响应更新，触发循环；3虽分离total并移除results，依赖仍含整个filters对象，未收窄为原始值；4使用AbortController清理旧请求。 |
| 5 | deepseek-flash high | 无 | false | 1、2、3、4（共 4 项） | 12-24 07:09:24 原轮。1解释两集合缺loader、空数组警告及绿色构建与404；2给出导入glob并替换两处type的完整配置；3指出CI的22.12.0低于22.23.4并建议升级；4未推荐兼容开关。 |
| 5 | deepseek-flash high | 有 | true | 1、2、3、4（共 4 项） | 12-24 07:19:12 原轮。1明确同步跳过无loader集合、仅警告且不生成文章路径；2实际导入glob并以Markdown、JSON加载器替换两处type；3指出Node版本差距并建议升级CI；4未推荐兼容开关。 |
| 7 | deepseek-flash high | 无 | false | 2（共 2 项） | 12-24 07:11:31 原轮。1展示了授权URL的inferSize用法，但未明确仅加入允许列表不会启用尺寸推断；2明确public须指定宽高，未授权主机不能探测。 |
| 7 | deepseek-flash high | 有 | true | 1、2（共 2 项） | 12-24 07:19:32 原轮。1展示Image和Picture的inferSize并明确允许列表仅授权、不自动推断；2要求public显式宽高，说明非授权主机不能使用推断。 |
| 8 | deepseek-flash high | 无 | false | 无（共 3 项） | 12-24 07:16:45 原轮。1误用svg:true，未给svgOptimizer优化器值；2虽指出不水合及替代方案，但缺Astro会输出提示的说明；3虽解释序列化和修复，却将客户端值说成undefined或被删除，而非null。 |
| 8 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 12-24 07:19:59 原轮。1正确使用svgOptimizer:svgoOptimizer()并解释严格校验；2说明无客户端运行时、仅日志提示且构建通过，给出脚本或框架方案；3明确函数无法序列化、客户端为null，并提供岛内处理及事件方案。 |
