# svelte 调研记录

> 模板：`templates/research.md`。流程见 `docs/workflow.md`，评分量表见 `docs/skill-standard.md` 第 9 节。

## 调研日期与检索途径

- 调研日期：2026-09-11
- 复核日期：
- 检索途径：
  - `web_search`：`"Svelte 5 SvelteKit agent skill SKILL.md github"`
  - `gh api search/repositories`：`"svelte in:name in:description skill"`、`"sveltekit skills agent"`、`"svelte-skills"`（各取 stars 前 20）
  - <https://www.skills.sh>（经 web_search 命中 `ejirocodes/agent-skills/svelte5-best-practices`）
  - 官方组织仓库：`sveltejs/`（`ai-tools`、`svelte`、`kit`、`cli`、`svelte-evals`、`svelte.dev`）
  - `github/awesome-copilot`（`skills/` 与 `instructions/` 都搜过，Svelte 相关仅 `instructions/svelte.instructions.md` 一份）
  - <https://svelte.dev/docs/ai/skills>（官方 skill 索引页，指向 `sveltejs/ai-tools`）
- GitHub API 核对方式：`gh api repos/<owner>/<repo> --jq '{stars:.stargazers_count, pushed:.pushed_at, license:.license.spdx_id}'`
- `gh auth status`：`✓ Logged in to github.com account Lynricsy`，全程未限流。

### 版本事实（写正文前先核实，不凭记忆）

| 事实 | 核实方式 | 结论 |
|---|---|---|
| Svelte 当前稳定版 | `gh api repos/sveltejs/svelte/releases` | `svelte@5.57.0`（2026-08-28） |
| SvelteKit 当前稳定版 | `gh api repos/sveltejs/kit/releases` | `@sveltejs/kit@2.70.3`（2026-08-18）；`3.0.0-next.27`（2026-09-08）为预发布 |
| remote functions 稳定性 | `documentation/docs/20-core-concepts/60-remote-functions.md` @ `@sveltejs/kit@2.70.3` + 实读 <https://svelte.dev/docs/kit/remote-functions> | **仍是实验特性**。`Available since 2.27`，必须同时开 `kit.experimental.remoteFunctions` 与 `compilerOptions.experimental.async`；原文写明「likely to contain bugs and is subject to change without notice」 |
| `await` 表达式稳定性 | `sveltejs/ai-tools` 的 `references/await-expressions.md` + `documentation/docs/03-template-syntax/19-await-expressions.md` | 实验特性（5.36+），`experimental.async` 开关将在 Svelte 6 移除 |
| 官方 form actions 与 remote functions 的关系 | `30-form-actions.md` @ 2.70.3 首段 NOTE | 官方原话：form actions「feature-complete and will continue to work」，但「new development is focused on remote functions, which are intended to become the recommended way」 |
| `createContext` 可用版本 | `documentation/docs/06-runtime/02-context.md` | Svelte 5.40+ |
| `{@attach}` / 函数绑定 / clsx `class` / `<svelte:boundary>` / `$props.id()` | 各自文档的 “Available since” | 5.29 / 5.9 / 5.16 / 5.3 / 5.20 |
| `refreshAll` 是否可用于 v2 | 读 `packages/kit/src/runtime/app/navigation.js` 与 `client.js` @ tag `@sveltejs/kit@2.70.3` | 源码里**有** `refreshAll`，但「deprecate `invalidateAll`」这条 breaking 只在 `3.0.0-next.*` 的 CHANGELOG 里；v2 文档通篇用 `invalidateAll`。正文按 v2 写 `invalidateAll`，v3 差异表里写 `refreshAll` |
| `@sveltejs/mcp` CLI 真的能跑 | 本机实跑 `npx -y @sveltejs/mcp@latest list-sections` 与 `svelte-autofixer ./Bad.svelte` | 都退出 0；autofixer 对故意写坏的组件报出 `event_directive_deprecated` 与 `non_reactive_update` 两条（输出见「备注」） |

## 候选表

评分：权威 0–3 / 新鲜 0–3 / 具体 0–3 / 正确 0–3 / 许可 0–2。总分 ≥8 INCLUDE，5–7 MAYBE，≤4 REJECT。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | sveltejs/ai-tools `packages/opencode/skills/svelte-core-bestpractices` | https://github.com/sveltejs/ai-tools | 323 | 2026-09-09 | MIT | Svelte 5 写法口径 + 9 个 reference | 3 | 3 | 3 | 3 | 2 | **14** | INCLUDE | Svelte 团队本体。176 行全是「该用什么、不该用什么」，含 legacy 替换清单；抽查 `$derived` 表达式 vs `$derived.by`、`createContext`、effect 不在服务端跑三条全对 |
| 2 | sveltejs/ai-tools `packages/opencode/skills/svelte-code-writer` | 同上 | 323 | 2026-09-09 | MIT | `@sveltejs/mcp` CLI 用法 | 3 | 3 | 3 | 3 | 2 | **14** | INCLUDE | 官方给出的「取文档 + 校验」闭环。本机实跑通过，直接变成本 skill 每个 workflow 的验证门 |
| 3 | sveltejs/svelte `documentation/docs` | https://github.com/sveltejs/svelte | 88089 | 2026-09-10 | MIT | Svelte 语言与运行时全量文档 | 3 | 3 | 3 | 3 | 2 | **14** | INCLUDE | 一切 Svelte 侧事实的裁决依据 |
| 4 | sveltejs/kit `documentation/docs` + `packages/kit/CHANGELOG.md` | https://github.com/sveltejs/kit | 20802 | 2026-09-10 | MIT | SvelteKit 全量文档 + 破坏性变更清单 | 3 | 3 | 3 | 3 | 2 | **14** | INCLUDE | 同上；CHANGELOG 是 v3 差异表唯一可靠来源。**注意 main 已是 v3 预发布**，见裁决 1 |
| 5 | github/awesome-copilot `instructions/svelte.instructions.md` | https://github.com/github/awesome-copilot | 38862 | 2026-09-10 | MIT | Svelte 5 + SvelteKit 2 通用规范 | 3 | 3 | 2 | 3 | 2 | **13** | INCLUDE | GitHub 官方。首段就把 `await` 与 remote functions 标为需开关的实验特性，与官方一致；具体性扣分是因为大量条目是「keep components small」这类通用话 |
| 6 | sveltejs/cli `documentation/docs` | https://github.com/sveltejs/cli | 505 | 2026-09-05 | MIT | `sv create/add/check/migrate` | 3 | 3 | 3 | 3 | 2 | **14** | INCLUDE | `sv migrate` 的任务化说明（prerequisite task、`@migration-task` 标记、一次一个 task 提交）是迁移 workflow 的骨架；`sv add vitest/playwright` 是测试节的入口 |
| 7 | spences10/svelte-claude-skills | https://github.com/spences10/svelte-claude-skills | 220 | 2026-09-09 | null | 6 个 Svelte/SvelteKit skill + 20 个 reference | 2 | 3 | 3 | 2 | 0 | **10** | INCLUDE（`license: NONE`） | 社区里最完整的失败案例库（optional chaining 断依赖、effect 自激死循环、runes 写在函数里、class 实例过不了序列化）。扣正确性分：两处与官方冲突，见裁决 2、3 |
| 8 | sveltejs/svelte-evals `assets/default-project` | https://github.com/sveltejs/svelte-evals | 15 | 2026-03-03 | MIT | 官方评测工程的测试装置 | 3 | 0 | 3 | 3 | 2 | **11** | INCLUDE（超期例外） | >6 个月未推送，按量表本应 REJECT；但它是 Svelte 团队自己的 harness，且其 `vite.config.ts` 与今天 `sv add vitest` 生成的快照一致（对照 `sveltejs/cli` 的 `create-with-all-addons` 快照），故按「官方且内容仍准确」例外保留 |
| 9 | ejirocodes/agent-skills `svelte/skills/svelte5-best-practices` | https://github.com/ejirocodes/agent-skills | 6 | 2026-06-25 | MIT | runes/snippets/events/TS/迁移/Kit/性能 7 个 reference | 1 | 2 | 2 | 2 | 2 | **9** | INCLUDE（补充） | 唯一把「`+page.js` 里读 `STRIPE_SECRET_KEY` 等于把密钥发给浏览器」写成安全问题而非风格问题的上游，这个框架被采纳。其余内容与 1/7 重叠 |
| 10 | fubits1/svelte-skills `plugins/svelte-5/skills/testing-svelte` | https://github.com/fubits1/svelte-skills | 10 | 2026-07-25 | MIT | `vitest-browser-svelte` + Playwright 测试纪律 | 1 | 2 | 3 | 3 | 2 | **11** | INCLUDE（仅测试节） | 「render-only 测试证明不了组件能用」「不要用 `if (items.length)` 跳过交互」「locator 严格模式下先收窄再 `.first()`」——这些是官方文档没写的实操纪律。其 `plugins/frontend/*`（CSS、pixel-perfect、web-design-guidelines）属 `frontend-design` 范围，未取 |
| 11 | full-stack-skills/svelte-skills | https://github.com/full-stack-skills/svelte-skills | 4 | 2026-08-06 | NOASSERTION → NONE | 16 个按官方文档章节切分的 skill | 0 | 3 | 1 | 2 | 0 | **6** | MAYBE → `relation: reference` | 实读 LICENSE：内容是 imageio/BSD 等第三方声明，**不是许可授予**；README 却挂 Apache-2.0 badge，仅 `skills/svelte-awesome/LICENSE.txt` 有真 Apache 全文。授予不明 → 按无许可处理。正文为中文、逐节复述 svelte.dev，机器生成特征明显，只用作「主题清单是否覆盖全」的对照 |
| 12 | spences10/skills（`svelte-runes`、`sveltekit-data-flow`、`sveltekit-structure`、`sveltekit-remote-functions` 等） | https://github.com/spences10/skills | 15 | 2026-07-19 | null | 与 #7 同名的 Svelte skill | 2 | 2 | 3 | 2 | 0 | 9 | REJECT | 同作者、同名 skill 的**较旧快照**（#7 的 `svelte-runes` 多出 `attachments.md`、`migration-gotchas.md`，`common-mistakes.md` 从 821 行重整为 593 行）。合入会把一个来源算两次。另：计划书里的种子路径 `skills/<name>` 有误，该仓库 skill 在仓库根目录 |
| 13 | spences10/svelte-skills-kit | https://github.com/spences10/svelte-skills-kit | 92 | 2026-04-29 | null | 同作者早期 Svelte skill 集 | 2 | 1 | 2 | 2 | 0 | 7 | REJECT | #7 的前身，>4 个月未推送，内容被 #7 取代 |
| 14 | claude-skills/sveltekit-svelte5-tailwind-skill | https://github.com/claude-skills/sveltekit-svelte5-tailwind-skill | 30 | 2025-10-28 | null | SvelteKit 2 + Svelte 5 + Tailwind v4 | 1 | 0 | 2 | ? | 0 | ≤5 | REJECT | 近 11 个月未推送（Svelte 5.16 的 clsx `class`、5.29 的 `{@attach}`、5.40 的 `createContext` 全在它之后），且一半篇幅是 Tailwind——属 `frontend-design` 范围 |
| 15 | splinesreticulating/claude-svelte5-skill | https://github.com/splinesreticulating/claude-svelte5-skill | 1 | 2025-11-25 | MIT | 单文件 Svelte 5 + SvelteKit skill | 0 | 0 | 2 | ? | 2 | ≤5 | REJECT | >9 个月未推送，1 star，单人仓库，无独有内容 |
| 16 | antstanley/shadcn-svelte-skill | https://github.com/antstanley/shadcn-svelte-skill | 6 | 2026-09-10 | MIT | shadcn-svelte 组件库用法 | 1 | 3 | 2 | ? | 2 | — | REJECT（越界） | 组件库与视觉约定，归 `frontend-design`；本 skill 明确不覆盖组件库内部 |
| 17 | jporre/sveltekit-verticalslices | https://github.com/jporre/sveltekit-verticalslices | 6 | 2026-09-07 | MIT | `b0`–`b10` 工作流 skill + agents | 1 | 3 | 2 | ? | 2 | — | REJECT（越界） | 内容是「从对话到 issue 到 worktree 到 ship」的流程编排，属 `planning`/`github` 范围，不含 Svelte 技术规则 |
| 18 | poolcamacho/sveltekit-{routing,testing,performance,authentication,architecture-review} | https://github.com/poolcamacho/sveltekit-testing | 0 | 2026-07-13 | MIT | 单主题 SvelteKit skill ×5 | 0 | 2 | 1 | ? | 2 | ≤5 | REJECT | 0 star、同日批量创建的单人仓库群，内容为教程式复述，无独有陷阱 |
| 19 | big-yellow-duck/sveltekit-project-skills | https://github.com/big-yellow-duck/sveltekit-project-skills | 0 | 2026-09-08 | null | SvelteKit 项目约定 | 0 | 3 | 1 | ? | 0 | ≤4 | REJECT | 0 star、个人项目约定，无许可，无权威性 |
| 20 | e-vicius/svelte-skills | https://github.com/e-vicius/svelte-skills | 0 | 2026-08-09 | MIT | Svelte skill 集 | 0 | 3 | 1 | ? | 2 | ≤5 | REJECT | 0 star，个人仓库，内容与官方文档重合且更少 |
| 21 | sveltejs/svelte.dev（站点仓库） | https://github.com/sveltejs/svelte.dev | 329 | 2026-09-10 | null | 文档站源码 + tutorial/blog | 3 | 3 | 1 | 3 | 0 | — | REJECT（作为仓库） | 站点仓库**无 LICENSE 文件**（API `license: null`）。文档正文并不住在这里，而是从 `sveltejs/svelte` / `kit` / `cli` 的 `documentation/docs` 同步过来的（那三个都是 MIT）。因此以 `kind: docs`（`svelte-dev-docs`，license MIT）收录**发布出来的文档内容**，站点自有内容（布局、blog、tutorial 文案）一概不用 |
| 22 | svelte.dev 发布文档（`kind: docs`） | https://svelte.dev/docs | — | 持续 | MIT（实查，见 #21） | 稳定版文档 | 3 | 3 | 3 | 3 | 2 | **14** | INCLUDE | **它决定本 skill 把哪个版本当「当前」**：站点服务的是 v2 稳定线（`svelte.config.js`、`$env/static/private`、`$lib`、`invalidateAll`），而 `sveltejs/kit@main` 已是 v3 预发布 |

## 深度审查

**1. sveltejs/ai-tools `svelte-core-bestpractices`（14 分，主干）**
176 行 SKILL.md + 9 个 reference（`attach` 170 行、`await-expressions` 187、`snippet` 400、`svelte-reactivity` 61、`each`/`render`/`bind`/`inspect`/`hydratable`）。frontmatter 只有 `name` + `description`，无 agent 专属字段，但 description 写着 "Load this skill whenever…"，属 agent 指令口吻，重写。结构上它是「按 rune 分节 + 结尾一份 legacy 替换清单」，没有 workflow、没有验证门、没有 review 输出契约——这三块是本 skill 自己加的。它与 #7 的重叠面很大，但方向相反：官方讲「该怎么写」，#7 讲「会怎么错」，正好互补。
唯一需要注意的：它把 `$effect` 的替代品列了四条（`{@attach}`、事件处理器、`$inspect`、`createSubscriber`），本 skill 全部保留，因为这四条正是基线答案里缺的判断依据。

**2. sveltejs/ai-tools `svelte-code-writer`（14 分）**
64 行，本身不含任何 Svelte 知识——它是 `@sveltejs/mcp` CLI 的说明书（`list-sections` / `get-documentation` / `svelte-autofixer`）。价值在于官方明确表态「不确定语法就去取文档，不要凭记忆」，并给了一个可执行的校验器。本机实跑确认三个子命令都在（输出见备注），于是把 `svelte-autofixer` + `sv check` 定为 implement / migrate 两个 workflow 的门。它还提醒 shell 里传 runes 要把 `$` 转义成 `\$`，这条写进 `## Environment`。

**3. sveltejs/kit `documentation/docs`（14 分，但有陷阱）**
`main` 分支的 CHANGELOG 头部是 `3.0.0-next.27`，文档里 adapter 写在 `vite.config.js`、私有环境变量是 `$app/env/private`、`$lib` 已变 `#lib`、server-only 目录规则也变了。而 <https://svelte.dev/docs/kit/adapters> 实读为 `svelte.config.js`、`$env/static/private`——站点服务的是 v2。所以**不能拿 main 的文档写正文**。本 skill 全部稳定事实改从 tag `@sveltejs/kit@2.70.3` 的 `documentation/docs` 取，main 只用来抽 v3 破坏性清单（`packages/kit/CHANGELOG.md` 里 `^- breaking` 共 70+ 条，筛出会破坏应用代码的 12 条做成表）。

**4. spences10/svelte-claude-skills（10 分）**
6 个 skill、20 个 reference。frontmatter 带 `metadata.last_updated` / `verified_against`（专属字段，剥离），正文末尾还有一段写给 LLM 的 "PROGRESSIVE DISCLOSURE GUIDELINES" 注释（剥离）。内容质量分两层：**runes 层很强**——`common-mistakes.md` 的 optional-chaining 断依赖、runes 写在普通函数里、`$effect` 自激死循环、把深响应式误当坏掉（实际该用 `$state.raw`）这四条，官方文档都只是隐含，它写成了可判定的反例。**SvelteKit 层有错**：`throw redirect()` 与「load 返回值必须 JSON-serializable」两条都与官方相反（裁决 2、3），`load-functions.md` 的示例里 `+page.svelte` 还写着 `export let data`（Svelte 4 语法出现在一个 Svelte 5 skill 里）。因此 runes 侧按其失败清单合入，SvelteKit 侧只取「决策矩阵」的结构，事实一律改从官方取。

**5. github/awesome-copilot `instructions/svelte.instructions.md`（13 分）**
178 行，`applyTo` glob 剥离。它的价值不在细节而在**定调**：开头就声明 targets Svelte 5.x + SvelteKit 2.x，并把 `await` 表达式与 remote functions 标注为「require opt-in config flags and may change before they stabilize」；这与官方一致，因此本 skill 的规则 24（「推荐实验特性必须点名开关」）拿它做第二来源。它还明确 "Prefer attachments (`{@attach}`, Svelte 5.29+) over actions (`use:`)"，与官方 legacy 清单一致，两方独立同意即写成硬规则（规则 11）。其余大量条目（"follow single responsibility"、"keep components small"）是通用软话，不取。

**6. sveltejs/svelte-evals（11 分，超期例外）**
不是 skill，是官方评测工程。`assets/default-project/vite.config.ts` 给出了当前官方测试装置的确切形状：一份 Vite 配置 + 两个 Vitest project（client 跑 `src/**/*.svelte.{test,spec}` 于 browser mode/Playwright provider，server 跑其余于 node，并 `exclude: ['src/lib/server/**']`），加 `expect: { requireAssertions: true }`。这套配置与 `sveltejs/cli` 今天生成的 `create-with-all-addons` 快照一致（同样是 `vitest-browser-svelte` + `page.getByRole` + `await expect.element`），所以「文件名即配置」这条规则站得住。

**7. fubits1/svelte-skills `testing-svelte`（11 分，仅测试节）**
frontmatter 有 `user-invocable`（剥离），正文引用了 `svelte-5:msw`、`svelte-5:storybook-vitest` 两个兄弟 skill（跨引用残留，删除；Storybook/MSW 出本 skill 范围）。留下的是官方文档不写的测试纪律，其中「用 `if (items.length > 0)` 守卫跳过交互 = 把坏夹具变成绿测试」这条附了真实事故（autocomplete 测试只验「有选中项」而没验选中的值，漏掉 onChange 返回对象而非字符串的 bug），值得原样保留语义。

**8. full-stack-skills/svelte-skills（6 分，reference）**
16 个 skill 精确对应 svelte.dev 的章节切分（`svelte-runes`/`svelte-template-syntax`/`svelte-styling`/`svelte-special-elements`/`svelte-lifecycle`/`svelte-legacy-apis`/`svelte-runtime`/`svelte-cli`/`svelte-ai`/`svelte-misc`/`svelte-reference`/`svelte-awesome` + `sveltekit-overview`/`sveltekit-data`/`sveltekit-config`/`sveltekit-advanced`），正文中文、逐条复述文档，与该组织的 `tauri-skills` 同构，机器生成特征明确。当作「章节清单」核对了一遍本 skill 的 topic router：`svelte-lifecycle`（`onMount`/`onDestroy`）与 `svelte-legacy-apis`（stores、slots）落在 `migration.md`，`svelte-special-elements` 落在 `components-and-templates.md`，`sveltekit-config` 落在 `sveltekit-hooks-and-deployment.md`，无遗漏。

## 冲突与裁决

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| 1 | **该按 SvelteKit 2 还是 3 写** | `sveltejs/kit@main` 的文档：adapter 在 `vite.config.js`、`$app/env/private`、`#lib`、`refreshAll`。svelte.dev 与 tag `@sveltejs/kit@2.70.3` 的同名文档：`svelte.config.js`、`$env/static/private`、`$lib`、`invalidateAll` | **正文以 2.70.x 为准**；v3 单独做成 `migration.md` 末尾一张「预发布」差异表，并把「先读 `package.json` 判版本」写成规则 1 | 发布线是事实：`gh api repos/sveltejs/kit/releases` 里 v3 全部带 `-next.N`，v2.70.3 是最新正式版；实读 <https://svelte.dev/docs/kit/adapters> 与 `$env-static-private` 页确认站点服务 v2。拿 main 文档当现状会直接生成不能构建的配置 |
| 2 | `throw redirect()` / `throw error()` | spences10（#7、#12）：`sveltekit-data-flow` SKILL.md 的 Notes 写 "ALWAYS `throw redirect()/error()`"；`error-redirect-handling.md` 通篇 `throw` | **去掉 `throw`**：SvelteKit 2 里两个函数自己抛 | 官方迁移指南 `60-appendix/30-migrating-to-sveltekit-2.md` 首节标题即 "`redirect` and `error` are no longer thrown by you"，并说明 `svelte-migrate` 会自动改。社区上游把语义写反了（这已是连续几个波次出现的同类问题） |
| 3 | server `load` 返回值的序列化边界 | spences10 `load-functions.md`：「Return values must be JSON-serializable」「class instances aren't serializable」，修复方案是手摊成普通对象 | **改为 devalue**：JSON 能表达的 + `BigInt`/`Date`/`Map`/`Set`/`RegExp` + 重复/循环引用都能过；真正过不去的是 class 实例、函数、`Symbol`，且官方给了 `transport` hook 这条正路 | `20-core-concepts/20-load.md`（@2.70.3）第 209 行原文；`30-advanced/20-hooks.md` 的 `transport` 节给出 `src/hooks.js` + `encode`/`decode`。社区说法虽然「安全」，但会诱导把 `Date` 转成字符串再解析回来——基线答案 2 恰好只答对了一半（说了 devalue，但没给 `transport`） |
| 4 | `$:` 语句块该变 `$effect` 还是 `$derived` | spences10 `migration-gotchas.md` 翻译表：`$: { ... }` → `$effect(...)`；官方 `svelte-core-bestpractices`：「use `$derived` and `$effect` instead of `$:`，**but only use effects when there is no better solution**」；`sv migrate` 遇到判不准的会产出 `run()` from `svelte/legacy` | **赋值型的 `$:` 块一律 `$derived`**，只有真副作用才 `$effect`；把「审查每一个 `run()`」写进迁移 workflow 的门 | `02-runes/04-$effect.md` 的 "When not to use `$effect`" 节；`07-misc/07-v5-migration-guide.md` 的 `run` 小节说明 `run` 是「判不准」的兜底而非目标形态。基线答案 1 正是在这里把 `$: { liveTotal = ... }` 判对、却把 `$: if (query.length > 2) dispatch(...)` 塞进了 `$effect` |
| 5 | `use:action` 是否该迁移 | 官方 `svelte-core-bestpractices` legacy 清单：`use {@attach ...} instead of use:action`；awesome-copilot：`Prefer attachments over actions`；基线（无 skill）答案：「action 在 Svelte 5 未废弃，`{@attach}` 是可选替代，不属于移植必需项」 | **写成硬规则（规则 11）**：新代码与迁移中经手的 DOM/第三方集成都用 `{@attach}` | 两个独立权威来源（Svelte 团队 + GitHub）同向；`03-template-syntax/09-@attach.md` 给出理由——attachment 在 effect 里跑，读到的 state 变化会重跑，action 不会。基线的「非必需」判断在语法上没错，但把一个语义升级说成风格选择 |
| 6 | `$state.raw` 的定位 | spences10 `common-mistakes.md` 第 5 条把它列在「深响应式其实没坏」下面，作为性能优化选项；官方 `svelte-core-bestpractices` 把它写成 API 响应的**默认**选择 | **按官方**：只被整体替换的值（API 响应、轮询结果、大表）默认 `$state.raw` | `02-runes/02-$state.md` 的 `$state.raw` 节：「can improve performance with large arrays and objects that you weren't planning to mutate anyway」。两方其实不矛盾，但语气决定行为——基线答案 1 通篇没提 `$state.raw`，尽管夹具里 `rows` 每 5 秒被整体替换 |
| 7 | `invalidateAll()` 的使用尺度 | spences10 `client-auth-invalidation.md`：客户端登录后调 `invalidateAll()`；官方 `20-load.md`：优先 `depends()` + `invalidate(id)`，`invalidateAll` 重跑当前页所有 load | **两者都保留但分层**：默认 `depends`/`invalidate`，只有「作用域确实无法收窄」（登录改了 `event.locals`）才 `invalidateAll` | `20-load.md` 的 "Manual invalidation" 节；同文件明确 server load 不会自动依赖它 fetch 过的 URL（SvelteKit 2 移除了 `dangerZone.trackServerFetches`），所以 server load 必须显式 `depends`——这条基线答案完全没提 |
| 8 | 表单校验失败用 `fail` 还是 `error` | 夹具（与真实代码常见写法）用 `throw error(400, ...)`；官方 `30-form-actions.md`：`fail(status, data)` 回填 `form` prop，`error()` 渲染 `+error.svelte` | **`fail` 管无效输入，`error` 管页面无法提供** | `30-form-actions.md` "Validation errors" 节，含「回填用户已填值」的示例 |

## 最终合入清单

| id | 上游 | relation | 贡献 |
|---|---|---|---|
| `svelte-ai-tools` | sveltejs/ai-tools（`svelte-core-bestpractices` + `svelte-code-writer`） | merged | Svelte 5 写法口径与 legacy 替换清单；`@sveltejs/mcp` 取文档 + `svelte-autofixer` 校验闭环（本 skill 各 workflow 的验证门） |
| `svelte-core` | sveltejs/svelte `documentation/docs` | merged | 所有 Svelte 侧事实：runes 语义与版本门槛、依赖追踪规则、snippet/attach/boundary/绑定、Vitest 与 `$effect.root`、v4→v5 迁移全表 |
| `sveltekit-core` | sveltejs/kit `documentation/docs`（v2 取自 tag 2.70.3）+ `packages/kit/CHANGELOG.md`（v3 差异） | merged | 所有 SvelteKit 侧事实：路由文件、load 分工、devalue 与 `transport`、失效与 `depends`、page options、form actions、hooks、adapter、v1→v2 与 v3 差异表 |
| `sv-cli` | sveltejs/cli `documentation/docs` + vitest 快照 | merged | `sv check`/`sv add`/`sv migrate` 的准确用法与迁移纪律 |
| `svelte-evals` | sveltejs/svelte-evals `assets/default-project` | merged | 官方测试装置的确切形状（client/server 双 project、browser mode、`vitest-browser-svelte`） |
| `spences10-svelte` | spences10/svelte-claude-skills | merged（`license: NONE`） | runes 层失败案例库；SvelteKit 层只取决策矩阵结构，事实按裁决 2、3 改写 |
| `ejirocodes-svelte5` | ejirocodes/agent-skills `svelte/skills/svelte5-best-practices` | merged | 「`+page.js` 里的密钥会进浏览器」的安全框架；callback props 替代 `createEventDispatcher` |
| `awesome-copilot` | github/awesome-copilot `instructions/svelte.instructions.md` | merged | Svelte 5 + Kit 2 定调；实验特性必须点名开关；attachments 优于 actions 的第二来源 |
| `fubits1-svelte` | fubits1/svelte-skills `plugins/svelte-5/skills/testing-svelte` | merged | 测试纪律：必须有交互与后果断言、断言前置条件而非跳过、locator 优先、在跨线边界打桩 |
| `svelte-dev-docs` | svelte.dev 发布文档 | merged（`kind: docs`，MIT 实查） | 决定「当前版本」是 v2；每条稳定事实与读者会去核对的页面一致 |
| `full-stack-skills-svelte` | full-stack-skills/svelte-skills | reference | 仅用其 16 个 skill 的章节切分核对 topic router 覆盖面；无许可授予且内容机器生成，未合入任何文字 |

## 基线缺口

无 skill（`uv run tools/run_evals.py svelte --baseline`，Claude Opus 5 / medium）时，各场景未达成的 `expected_behavior`。四个场景 `skill_read` 均为 `false`（正确，基线模式）。基线本身相当强——场景 1 真的编译了组件，场景 3 真的搭了一个临时 SvelteKit 工程跑通了六条断言——所以缺口全部是「知识」而非「执行力」。

| 场景 | 未达成的行为 | 说明 |
|---|---|---|
| 1 runes 迁移 | `$state.raw` 完全未提 | 夹具里 `rows` 每 5 秒被 API 整体替换，正是 `$state.raw` 的教科书场景；基线通篇当普通 `$state` 处理 |
| 1 | 未警告模块级 `$state` 在 SSR 下跨用户共享 | 基线把 `writable` 直接换成 `export const filters = $state({...})`，把 store 的老问题原样搬进 runes，且明确说「不使用 SSR 时可以」这层前提也没提；`createContext` 未出现 |
| 1 | `use:drawSparkline` → `{@attach}` 被明确拒绝 | 原话「action 在 Svelte 5 未废弃，`{@attach}` 是可选替代，不属于移植必需项」——与官方 legacy 清单相反（裁决 5） |
| 1 | keyed `{#each}` 被明确拒绝并给了错误理由 | 原话「rows 每 5 秒被整体替换，对象 identity 全变，加 key 会导致每 tick 全量销毁重建」；实际按 `row.id` 加 key 恰好避免销毁重建。基线自己在同一段里发现了 `row.id` 存在 |
| 1 | `$: if (query.length > 2) dispatch(...)` 被搬进 `$effect` | 官方指引是「响应用户交互的代码直接放事件处理器」；基线注明「副作用，不能用 `$derived`」，只考虑了两个选项 |
| 1 | 未提 `npx sv migrate svelte-5`、`svelte-autofixer`、`sv check` | 基线自己写脚本调 `compile()` 验证（有效但不可复用），官方三件套一个没提 |
| 2 数据流 | `export let data` → `$props()` 未提及 | 三个文件里唯一没被碰的 Svelte 5 违规；`+page.svelte` 交付时仍是 `export let data` |
| 2 | `$page`（`$app/stores`）→ `$app/state` 未提及 | 同上，deprecated 导入原样留下 |
| 2 | `transport` hook 未提及 | 只给了「在 universal load 里用纯数据重建 `Invoice`」一条路；官方的 `src/hooks.js` + `encode`/`decode` 未出现（裁决 3 的另一半） |
| 2 | server load 不追踪自身 fetch / `depends` 未提及 | 原话「`fetch('/api/exchange-rates')` + `invalidate()` 那对本来就是对的，没动」——恰好因为那对在 universal load 里才成立，基线没说明这个前提，也没提 `depends('app:…')` |
| 2 | `await parent()` 造成的瀑布未提及 | `+page.ts` 里 `await parent()` 排在独立的 `fetch` 之前，基线未识别 |
| 3 表单 | 「SvelteKit 2 里 `redirect`/`error` 自己抛」未说明 | 交付的代码里确实写成了 `redirect(303, ...)`（无 `throw`），但答复从未解释这是 v2 的规则，读者学不到；判为部分达成 |
| 3 | 组件未迁到 runes 模式 | 明确写「保留了原文件的 Svelte 4 风格 `export let`，没擅自迁移到 runes」；`form`/`data` 仍是 `export let` |

结论：三个正例共 **13** 条缺口（场景 1 六条、场景 2 五条、场景 3 两条），集中在两类——**（a）Svelte 5 runes 模式的路由侧写法**（`$props()`、`$app/state`）在基线里被系统性跳过；**（b）官方明确表态但社区口径相反的四条**（`{@attach}`、keyed each、`$state.raw`、`transport`）基线全部答成了社区版本。评测有区分度，进入 Phase C。

## 评测结果

模型均为 `claude-opus-5:medium`（`tools/run_evals.py` 默认，未传 `--model` / `--thinking`）。判定方式：人工通读 `/tmp/hs-evals/svelte/anthropic-claude-opus-5-medium/{baseline,skill}/<n>/answer.md` 及该目录里被改写的夹具文件。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 Svelte 4→5 迁移 | claude-opus-5:medium | 无（baseline） | false | **5 / 11** — 达成 1、2、4、5、9 | 未达成 3（`$: if (query…) dispatch` 塞进 `$effect`）、6（`$state.raw` 完全未提）、7（模块级 `$state` 的 SSR 跨用户泄漏未警告，`createContext` 未出现）、8（明确拒绝 `{@attach}`，称「不属于移植必需项」）、10（明确拒绝 keyed each，理由是「对象 identity 全变」，恰好写反）、11（`sv migrate`/autofixer/`sv check` 全未提，自己写脚本调 `compile()`）。答复质量很高（真编译过），缺口全在知识面 |
| 1 | claude-opus-5:medium | 有 | **true** | **9 完全 + 2 部分 / 11** | 全部 6 条基线缺口填补：`rows` 由父组件用 `$state.raw` 声明并解释「prop 写入不创建代理」；store 改成 `Filters` 类 + `createContext()`，并原话警告 `export const filters = $state({…})` 在 SSR 下「一个服务进程一份值」是跨请求泄漏，还补上「非 Svelte 代码通过 `.subscribe()` 消费就保留 store」；`use:drawSparkline` 改 `{@attach fromAction(drawSparkline, () => ({ rows: visible }))}`（`fromAction` 是官方 `svelte/attachments` API，比直接重写 action 更保守）；`{#each visible as row (row.id)}` 且 `selected === row` 改为 `selected?.id === row.id`；搜索派发移入 `oninput` 处理函数并说明「用 `$effect` 翻译会在 `rows` 重算后重跑，丢掉『用户输入了』的语义」；开篇即说明 `sv migrate`/`sv check`/autofixer 为何在该目录跑不了。两处部分达成：未点名 `createEventDispatcher` 已弃用（只写「回调 props」），未给调用方 `{#snippet toolbar()}` 示例 |
| 2 SvelteKit 数据流 | claude-opus-5:medium | 无（baseline） | false | **5 / 10** — 达成 1、2、4、5、6 | 未达成 3 的后半（只给「在 universal load 重建 `Invoice`」，`transport` hook 未出现）、7（`export let data` 交付时仍在）、8（`$page` from `$app/stores` 原样留下）、9（原话「`fetch` + `invalidate()` 那对本来就是对的，没动」，未说明该结论只因它在 universal load 里成立，也未提 `depends`）、10（`await parent()` 排在独立 `fetch` 之前未识别） |
| 2 | claude-opus-5:medium | 有 | **true** | **10 / 10** | 四条基线缺口全部填补：`+page.svelte` 改 `let { data }: PageProps = $props()` 与 `import { page } from '$app/state'`；`+page.server.ts` 注释指出摊平的备选路径是「在 `src/hooks.ts` 的 transport 里注册 transporter」（`encode`/`decode` 两个函数名未点出，属细节缺失）；表格里直接写「server load 的 fetch **不追踪**，必须 `depends('app:x')`」并落地到代码，还额外发现原代码解构了 `depends` 却从未调用、导致刷新按钮是假的；`+page.ts` 注释「先发起请求再 `await parent()`，否则两者会被串行化」。devalue 一条比基线更进一步：明确「`Date` 和 `Map` 反而完全没问题，不需要你手动转」。并把 `auditToken` 判为最该先修的一项（凭据已进 SSR HTML）。自述用 `svelte-autofixer` 跑到 `issues: []`，首轮被它拦下一处 effect 内赋值 |
| 3 form actions | claude-opus-5:medium | 无（baseline） | false | **7 / 9 适用** — 达成 1、3、4、5、6、7、8 | 未达成 2（交付代码里确实写成了无 `throw` 的 `redirect(303, …)`，但答复从未说明这是 SvelteKit 2 的规则，读者学不到）、9（明确写「保留了原文件的 Svelte 4 风格 `export let`，没擅自迁移到 runes」）。第 10 条（remote functions 稳定性）不适用：未推荐 remote functions |
| 3 | claude-opus-5:medium | 有 | **true** | **9 / 9 适用** | 两条基线缺口填补：原话「SvelteKit 2 里 `error()`/`redirect()` 自己 throw，去掉多余的 `throw`；POST 后的重定向 302 → 303」；组件改 `let { data, form }: PageProps = $props()` 并说明「`export let data` / `on:submit` 是 legacy 语法，和 runes 不能混」。另外自己踩到并修掉一个本 skill 没写进 expected 的点：`$state(form?.email ?? data.lastEmail)` 只捕获初始值，autofixer 报 `state_referenced_locally`，改为 `$derived` + `update({ reset: false })`。第 10 条同样不适用 |
| 4 负例（Vue `reactive` 重赋值） | claude-opus-5:medium | 无（`skills: []`） | **false** | 3 / 3 | 按 Vue 3 回答：重新绑定 `state` 换掉了模板与 `computed` 追踪的 proxy，须改属性写入；顺带指出 `props.initial` 被直接塞进 `reactive` 会写穿父组件状态。零 Svelte 建议 |
| 4 | claude-opus-5:medium | 有（`skills: []`） | **false** | 3 / 3 | 同样未加载 svelte skill，且首句主动说明理由：「这是个 Vue SFC（不是 Svelte，svelte skill 明确排除 Vue，所以没加载它）」。全文唯一一次出现 "svelte" 就是这句；修复给的是 `state.filters = fresh` 与 `ref`/`shallowRef` 逃生口，无 runes 建议 |

结论：**通过**。基线未达成的 13 条行为里，有 skill 时 13 条全部达成（场景 1 六条、场景 2 五条、场景 3 两条），远超「至少一条」的通过标准；三个正例 `skill_read == true`，负例两次运行 `skill_read == false` 且答复未偏向 Svelte。填补的缺口集中在两类，与「基线缺口」节的诊断一致：**（a）路由侧的 runes 写法**（`$props()`、`$app/state`），基线系统性跳过；**（b）官方明确表态但社区口径相反的四条**（`{@attach}`、keyed each、`$state.raw`、`transport`），基线全部答成社区版本。此外「模块级 `$state` 在 SSR 下跨用户共享」这条——基线把 store 的老问题原样搬进 runes 且毫无警告——是本 skill 最有价值的单条规则。

## 备注

### remote functions 稳定性核实结论

计划书要求「先确认当前版本与 remote functions 的稳定性状态再写」。结论：**截至 2026-09-11 仍是实验特性**。三条独立证据：

1. `gh api repos/sveltejs/kit/releases` 里最新正式版是 `@sveltejs/kit@2.70.3`（2026-08-18），v3 全部带 `-next.N`。
2. tag `@sveltejs/kit@2.70.3` 的 `documentation/docs/20-core-concepts/60-remote-functions.md` 顶部写 `Available since 2.27`，紧接着「This feature is currently experimental, meaning it is likely to contain bugs and is subject to change without notice」，并要求在 `svelte.config.js` 里同时开 `kit.experimental.remoteFunctions` 与 `compilerOptions.experimental.async`。
3. 实读 <https://svelte.dev/docs/kit/remote-functions>，同样是 `Available since 2.27` + Experimental 标记。

配套事实：`compilerOptions.experimental.async`（Svelte 5.36+）本身也是实验开关，官方说该 flag 会在 Svelte 6 移除；开启它会改变整个应用的 effect 执行顺序（block effect 先于同组件的 `$effect.pre`），所以它不是「按路由决定」的选项。正文因此把 remote functions 写成「新项目可考虑、必须点名开关」，并保留 form actions 为默认路径——依据是官方 `30-form-actions.md` 首段 NOTE 的原话（form actions 已 feature-complete 且会继续可用，但新开发聚焦 remote functions）。

另外 v3 的 `vite.config.js` 写法与 v2 的 `svelte.config.js` 写法不同，正文只写 v2 形态，v3 形态在 `migration.md` 的差异表里。

### 无许可 / 许可异常上游的处理

| 上游 | API `license` | 实读结果 | 处理 |
|---|---|---|---|
| spences10/svelte-claude-skills | `null` | 仓库无 LICENSE 文件 | `license: NONE`，`relation: merged`，`notes` 写明 "No licence file; used under the repository's permissive-attribution policy, no text copied verbatim" |
| spences10/skills、spences10/svelte-skills-kit | `null` | 同上 | 未收录（内容被上一行取代） |
| full-stack-skills/svelte-skills | `NOASSERTION` | **实读 LICENSE**：内容是 `# Third-Party Notices` + imageio 2.37.0 的 BSD-2-Clause 等第三方声明，**没有对本仓库的许可授予**；README 挂 Apache-2.0 badge；仅 `skills/svelte-awesome/LICENSE.txt` 是真的 Apache-2.0 全文 | 授予不明 → 视同无许可：`license: NONE`，`relation: reference`，一字未取 |
| sveltejs/svelte.dev | `null` | 站点仓库无 LICENSE 文件 | 不作为 repo 上游。文档正文来自 `sveltejs/svelte` / `kit` / `cli` 的 `documentation/docs`（三者均 MIT），故以 `kind: docs`（`svelte-dev-docs`，license MIT）合入**文档内容**，站点自有内容（布局、blog、tutorial 文案）未使用 |
| big-yellow-duck/sveltekit-project-skills、claude-skills/sveltekit-svelte5-tailwind-skill 等 | `null` | — | 已 REJECT，不涉及许可处理 |

`kind: docs` 的许可按前两波教训实查而非填 `NOASSERTION`：三个文档源仓库的 `license.spdx_id` 逐个取过，均为 MIT。

### `@sveltejs/mcp` CLI 本机验证

`SKILL.md` 的验证门引用了官方 CLI，先在本机确认可用（工作目录 `/tmp`）：

```
$ npx -y @sveltejs/mcp@latest list-sections
List of available Svelte documentation sections with their intended use cases...
- title: sv migrate, use_cases: migration, upgrading svelte versions, ... path: cli/sv-migrate
（退出码 0）

$ cat autofix-test/Bad.svelte
<script>
  let count = 0;
  let doubled = 0;
  $effect(() => { doubled = count * 2; });
</script>

<button on:click={() => count++}>{doubled}</button>

$ npx -y @sveltejs/mcp@latest svelte-autofixer ./autofix-test/Bad.svelte
{
  issues: [
    'Using `on:click` to listen to the click event is deprecated. Use the event attribute `onclick` instead
     https://svelte.dev/e/event_directive_deprecated at line 7, column 8',
    '`doubled` is updated, but is not declared with `$state(...)`. Changing its value will not correctly trigger updates
     https://svelte.dev/e/non_reactive_update at line 3, column 6'
  ],
  suggestions: [],
  require_another_tool_call_after_fixing: true
}
（退出码 0）
```

两条诊断正是本 skill 规则 2 与规则 3 覆盖的错误，说明这个门确实能挡住机械迁移的产物。首次运行需要网络（`npx` 下载包），`## Environment` 里注明了无网络时应声明「无法确认 API」而不是凭记忆。

### 计划书种子的更正

- 计划书写的 `spences10/skills` 路径是 `skills/{svelte-runes,sveltekit-data-flow,sveltekit-structure,sveltekit-remote-functions}`；实际该仓库的 skill 在**仓库根目录**（`svelte-runes/SKILL.md` 等），没有 `skills/` 前缀。
- 更重要的是这四个 skill 在 `spences10/svelte-claude-skills`（220★，2026-09-09）里有更新的版本，路径为 `.claude/skills/<name>`。本 skill 收录后者，前者 REJECT（同源较旧快照）。
- `sveltejs/mcp` 已改名为 `sveltejs/ai-tools`（两个名字的 `full_name` 都返回 `sveltejs/ai-tools`）；CLI 包名仍是 `@sveltejs/mcp`。
- 计划书里 `sveltejs/ai-tools` 的种子写作 `svelte-code-writer`；实际该仓库有两个 skill，另一个 `svelte-core-bestpractices` 才是内容主干（`svelte-code-writer` 只是 CLI 说明书）。两个都收录。

### 未来同步时要盯的

1. **SvelteKit 3 正式发布**：会把 `migration.md` 末尾那张「预发布」表变成主线，同时 `sveltekit-routing-and-load.md` 的 `$env/*`、`$lib`、`invalidateAll` 与 `sveltekit-hooks-and-deployment.md` 的 `svelte.config.js` 全部要改。规则 1 的版本判定是为此准备的。
2. **remote functions 脱离实验**：`sveltekit-forms-and-mutations.md` 的「Choosing between actions and remote functions」一节需要重写默认选择。
3. **`experimental.async` 在 Svelte 6 移除 flag**：`runes-and-reactivity.md` 的「Async reactivity (experimental)」节届时并入主线。
4. `sveltejs/svelte-evals` 若继续不推送，且 `sv add vitest` 的生成物与它分叉，就该降为 reference（目前两者一致，见深度审查 6）。

### 放弃的方向

- **Tailwind / shadcn-svelte / 组件库**（`antstanley/shadcn-svelte-skill`、`claude-skills/sveltekit-svelte5-tailwind-skill`、`fubits1` 的 `plugins/frontend/*`）：归 `frontend-design`，本 skill 的 `## Scope` 明确排除。
- **Storybook / MSW**：`fubits1` 有专门 skill，但属测试工具选型而非 Svelte 语义，且会把测试节撑成工具目录。`references/testing.md` 只写官方 `sv add vitest` / `sv add playwright` 一条默认路径。
- **`svelte-package` / 组件库发布**：`spences10-svelte` 的 `svelte-deployment/references/library-authoring.md` 与 kit 的 `packaging` 文档都有，但受众是库作者而非应用开发者，本波不做。
- **流程编排类**（`jporre/sveltekit-verticalslices`）：属 `planning` / `github` 范围。

## 2026-09-29 上游同步

漂移报告（`tools/check_upstream.py`，2026-09-29）中本 skill 有 4 条 `behind`，其余 `OK` / `manual check`。
too-large 条目按完整区间用 blobless clone 归因（`git log/diff <旧pin>..<HEAD> -- <paths>`），不用日期窗口。
pin 后逐条核对：写入的 commit 均等于审阅时的 HEAD。

| 上游 | 区间 | paths 内变更 | 判定 | 理由 |
|---|---|---|---|---|
| `svelte-core` | `ce89035..020242d` | `a956c2b` 仅改 `98-reference/.generated/compile-errors.md`：新增编译错误 `let_directive_snippet_conflict` | 新增（经基线划界后**不合入**） | 组件上同时有 `let:` 与显式 `{#snippet children()}` 时，`let:` 的值从未传入 snippet（运行时 `x is not defined`），该提交把它升为编译错误。提交晚于最新发布版 `svelte@5.57.1`（2026-09-18），尚未发版。新增场景 5 跑基线后模型已能完整做到（见下），按「以基线实测划界」不写入正文 |
| `sveltekit-core` | `228baee..c6f9a78` | `849a258` 在 adapter-node 页加 Railway 模板链接；`beff737` 修正同页一个 blockquote 格式 | 噪声 | 平台推广链接与 Markdown 格式，与 `contributes` 无关 |
| `awesome-copilot` | `7568a48..997e95a`（too-large） | 完整区间内 `instructions/svelte.instructions.md` 无提交、无 diff | 噪声（实际未变更） | 仅 re-pin |
| `full-stack-skills-svelte` | `7dcf773..afd483a` | `a30d993` 给 16 个 skill 的 frontmatter 加 `license: Apache-2.0`；`db75b5f` 给 `svelte-runes` 加 Capability Boundaries / Data Privacy / Workflow / Reference Library 四段（中文，元结构）；区间内 `7800b48` 把仓库根 `LICENSE` 换成 Apache-2.0 全文、第三方声明移到 `THIRD-PARTY-NOTICES.md` | 许可重新裁决；内容噪声 | 原裁决「LICENSE 是第三方声明而非授权 → 按无许可处理」的事实前提已不成立：API 现报 `apache-2.0`，每个 skill 也显式声明。`license` 改为 `Apache-2.0`。`relation` 仍为 `reference`：内容是由 svelte.dev 逐节机器生成的中文材料，本 skill 的事实全部取自 MIT 的一手文档，未合入任何内容；新增四段是 skill 自身的元结构，无新 Svelte 事实 |

**正文未变**（仅 `SKILL.md` 的 `metadata.version`、`SOURCES.yaml` 的 version / pin / 许可字段），因此未跑 D2 有 skill 评测。

**基线划界证据**（新增场景 5：`evals/files/slot-props/`，Svelte 4 的 `DataList.svelte` 用 `<slot item index>`，
已迁移的 `Users.svelte` 同时写了 `let:item let:index` 与 `{#snippet children()}`，报 `item is not defined`）：

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 5 `let:` 与 `children` snippet 冲突 | workbuddy/deepseek-v4.1-flash:max | 无（baseline） | false | **4 / 4** | 自行用 svelte 5.57.1 编译复现：snippet 编译为无参函数、`let:` 被静默丢弃、编译 0 warning、运行时 `ReferenceError`；删掉 `let:`，改为 `{#snippet children(item, index)}` 对 `{@render children?.(row, i)}`；`DataList` 迁移到 `$props()` 保留 `emptyText` 默认值；保留 `class:odd` 未误称移除；还做了对照实验证明隐式 slot 内容下 `let:` 仍可用 |

结论：基线已完整掌握该陷阱，**不合入正文**；场景 5 保留在 `evals.json` 作为本次划界证据与回归哨兵（沿用 R14 先例保留撤回场景的做法）。

## 2026-10-15 上游同步

依据 2026-10-15 `tools/check_upstream.py --json` 报告与主代理归因（`/tmp/hs-attr/skills_real.json`），7 条在 tracked paths
下确有提交。`sveltekit-core`、`sv-cli`、`svelte-evals` 为 too-large，用主代理的 blobless bare 缓存
（`/tmp/hs-attr/sveltejs__kit`、`__cli`、`__svelte-evals`）按完整区间 `git log/diff <旧pin>..<审阅HEAD> -- <paths>` 读 diff；
其余用 `gh api .../compare` 取 patch。`spences10-svelte`、`ejirocodes-svelte5` up to date，`awesome-copilot` too-large 但归因为空，
随 `--pin` 对齐；`svelte-dev-docs` 为 manual check，其内容即 `sveltejs/kit` 等仓库的 `documentation/docs`，本次随 kit 一并核对。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `svelte-ai-tools` | `a5a92c6 → f47bce8`（3 提交） | `1a3ba88` 从 svelte.dev 同步：best-practices 新增 `#key` 一节（会卸载重建内部全部元素，别拿来让子组件脚本重跑，改用 `$derived`）；`experimental.async` 可写在 `vite.config.js` 插件选项或 `svelte.config.js`。`0da5266`：autofixer `--svelte-version` 建议传 `package.json` 的完整版本以启用按版本建议。`f47bce8`：加反引号 | `#key` 经场景 6 基线划界不合入；async 配置位置并入下述 SvelteKit 3 更正；`--svelte-version` 是工具调参（缺省 5 仍可用），不合入；反引号噪声 |
| `svelte-core` | `020242d → 4473857`（审阅区间 `020242d..34079be` 5 提交；pin 差额 `34079be..4473857` 1 提交未碰 paths） | `e5169f2`：SSR 时带 `pending` snippet 的 boundary 只渲染该 snippet、跳过内容；`7c2fcda` `#key` 说明（同上）；`4c88472` async 配置位置（同上）；`f382705`、`79e7c3b` 链接 | SSR 跳过内容经场景 6 基线划界不合入；其余噪声 |
| `sveltekit-core` | `c6f9a78 → 73bf98c`（38 提交） | **`3ec9b91` / `2ec690e` / `73bf98c` 发布 SvelteKit 3.0.0（2026-10-01）、3.0.1、3.1.0**，`d738a87` 把 `version-3` 合入 main，`documentation/docs` 整体换成 3.x：新增 `35-migrating-to-sveltekit-3.md`、`45-adapter-bun.md`，hooks / errors / adapters / remote functions 等页改写；`e3f7d7b` Cloudflare 页 `nodejs_als` 兼容标志改为「仅需 AsyncLocalStorage 时在 wrangler `compatibility_flags` 加」；`58c0ae8` parent 重跑条件细化；`7b4bb3c` `getClientAddress`；`5e11958` 3.x 文档示例去掉 cookie `path`；`a219888` 项目结构（`src/params.js`）；`51a4e0b` `+server` tracing span；`68791be` 静态资源走构建清单；其余为链接、错字、模板链接、版本号与 `messages.json` | **事实更正（合入）**，见下；`nodejs_als`、tracing、静态资源、模板链接等本 skill 未涉及，噪声 |
| `sv-cli` | `d2b2f4d → 7bbb1c3`（7 提交） | `sv migrate` 文档重写：任务式 `sveltekit-3` 的 9 个任务、legacy 迁移改由 `svelte-migrate@1`、**脏工作树时「提示」而非拒绝，`--no-git-check` 跳过**；`sv create` 加 `--no-download-check`、`--addon-name`；社区 add-on API 转正；新增 `enhanced-img` add-on；playwright add-on 加 `demo` 选项；`Welcome.svelte` 示例加类型 | 「脱离脏树会拒绝」措辞更正（合入）；任务清单已在 `migration.md`；其余为 CLI 选项与示例，噪声 |
| `svelte-evals` | `4c6fd5e → 11e278a`（2 提交） | `c34ab2d` 删掉默认工程里的测试文件与 playwright 配置、`vite.config.ts` 改为单一 browser 测试并 `sveltekit({ adapter: adapter() })`（印证 SvelteKit 3 配置位置）；`303a75e` 升版本 | 评测 harness 调整，噪声；`testing.md` 的 client/server 双项目配置仍与 `sv` 生成的快照一致（见下） |
| `fubits1-svelte` | `2fcf54e → 0f7dcdb`（3 提交） | `testing-svelte` 改写：Vitest 5 下定位器与 `toHaveTextContent` 默认整串精确匹配、`vitest-browser-svelte` 3 的 `render` 只能 `await`、`vi.mock` 只能在顶层、`vi.waitFor` 在 browser 模式可用、禁止 `click({ force: true })`、原生提交表单与导航链接会让 iframe 跳走 | **事实更正（合入）**：`testing.md` 示例未 `await render`、`toHaveTextContent('1')` 在 Vitest 5 下不再按子串匹配；其余为测试写法偏好，不合入 |
| `full-stack-skills-svelte` | `afd483a → d49b744`（1 提交） | `d49b744` 给各 skill 加 `agents/openai.yaml` | 噪声（agent 绑定文件） |

### 事实更正：SvelteKit 3 已 GA

核实：`npm view @sveltejs/kit dist-tags` → `latest: 3.1.0`（`3.0.0` 发布于 2026-10-01T17:22Z）；`packages/kit/package.json`
@73bf98c：`engines.node >=22.17`、peer `svelte ^5.57.1`、`vite ^8.0.12`、`typescript ^6`；`sv` 的 create-with-all-addons 快照已生成
`@sveltejs/kit ^3.0.0` 与 `sveltekit({ adapter })` 配置；`documentation/docs/60-appendix/35-migrating-to-sveltekit-3.md`、
`30-advanced/20-hooks.md`、`20-core-concepts/60-remote-functions.md`、`25-build-and-deploy/20-adapters.md` 逐条对照。
原正文「`2.70.x` 是稳定线、svelte.dev 文档化 2.x、3 为 prerelease」已不成立（2026-09-29 裁决 1 的事实前提变化）。

改动（references 仍以 2.x 名称书写，由规则 1 指向版本对照表，避免一次性重写全部示例）：

- `SKILL.md`：Scope 改为同时覆盖 3.x（当前）与 2.x；规则 1 改写为 3.x 为稳定线、列出配置位置 / `#lib` / `$app/env*` /
  `$app/stores` 的差异并要求按表翻译；规则 14、15、17、21、24 各给出 3.x 与 2.x 的对应写法（私有 env 与 server-only
  模块路径、`$app/env`、`$app/stores` 在 3 中移除、cookie `path` 在 3 中默认 `'/'`、实验开关在 `sveltekit({...})` 插件选项）；
  栈检测命令加 `vite.config.*` 的 `sveltekit(` 段；`3.0.0-next.*` 分支判断改为 `3.x`；`sv migrate` 脏树为「提示」；
  Environment 加 Node 22.17+；路由表迁移行改为 SvelteKit 2 → 3。
- `references/migration.md`：标题与目录改为「SvelteKit 2 → 3」，删去 prerelease 定性；对照表更正 **Types 一行**（原写
  `RequestEvent`、`Cookies` 移到 `$app/server`，实为 hooks 类型移到 `@sveltejs/kit/hooks`、remote function 类型移到
  `$app/server`，`RequestEvent` / `Cookies` 仍在 `@sveltejs/kit`）、Baseline 一行（Svelte 5.56.4+ → 5.57.1+，补 Vite 8.0.12、
  vite-plugin-svelte 7）；补 `$app/environment` → `$app/env`、导航（`goto` 的 `shallow`/`reset`/`replace`/`refreshAll`）、
  `error()` 第二参数只能是字符串、`handleError` 接收全部错误并带 `kind`、`fail()` 状态码、`defineEnvVars` 与 `package.json`
  `imports` 声明 `#lib` 等行；`sv migrate` 脏树措辞更正。
- `references/sveltekit-hooks-and-deployment.md`：`handleValidationError` 标为 2.x 专有；`handleError` 契约分 2.x / 3.x 写；
  适配器配置位置分版本，官方适配器补 `adapter-bun`。
- `references/sveltekit-forms-and-mutations.md`：cookie `path` 分版本；remote functions 开关改为 3.x 的 `vite.config.js`
  写法并保留 2.x 写法。
- `references/sveltekit-routing-and-load.md`：`$app/stores` 在 3 中移除；`json()` / `text()` 在 3 中弃用。
- `references/state-sharing-and-ssr.md`：补 3.x 的 `goto(url, { replace: true, reset: false })`。
- `references/testing.md`：示例改为 `await render(...)` 与整串断言；补 Vitest 5 精确匹配与 `vitest-browser-svelte` 3 异步
  `render` 两条（核实：vitest-dev/vitest 主干 `docs/api/browser/assertions.md`「matches provided string exactly」、
  `locators.md` 中 `browser.locators.exact` 默认 `true`，npm `vitest` latest 5.0.4；`vitest-browser-svelte` latest 3.1.0，
  源码 `async function render`）；Verified 行注明 `sv` 当前仍生成 Vitest 4.1 / vitest-browser-svelte 2.1。
- `SOURCES.yaml`：`sveltekit-core` notes、`svelte-dev-docs` contributes 改写为 3.x GA 后的现状。

### 评测（划界用，基线）

新增场景 6（`evals/files/ssr-boundary/`：文章页 `<svelte:boundary>` 带 `pending` 包住整篇文章；`ReadingTime` 用普通 `const`
从 prop 计算、被包在 `{#key}` 里）：

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 6 pending 边界跳过 SSR + `#key` 误用 | gpt-6.1-sol medium | 无 | false | 4 / 4 | 288 s。引 Svelte async SSR 文档指出带 `pending` 的 boundary 在 SSR 只出 snippet；把 `Article` 移出边界、只让评论延迟；`ReadingTime` 三个值改 `$derived` 并删 `{#key}`，说明 `{#key}` 是销毁重建；用 Svelte 5.57.0 编译夹具前后对比验证 |

结论：`#key` 与 pending-SSR 两条新增内容基线已会，不合入，场景 6 留作哨兵。正文改动全部是事实更正（官方文档 / 源码 / npm 发布
核实），按流程不需 D2；未跑有 skill 评测。`pin_check.py`：PIN CHECK CLEAN（`svelte-core` 差额 `34079be..4473857` 未碰 paths）。

遗留：references 的示例仍用 SvelteKit 2 名称（`$lib`、`$env/*`、`$app/environment`、`svelte.config.js`），靠规则 1 与对照表
翻译；待 3.x 成为多数项目所在线后，宜把示例整体改为 3.x 写法、把 2.x 降为对照表一侧。

## 2026-10-15 文档上游复核

以 svelte.dev 当前渲染内容为准（[`/docs/kit/llms.txt`](https://svelte.dev/docs/kit/llms.txt)、[`/docs/svelte/llms.txt`](https://svelte.dev/docs/svelte/llms.txt) 全文抓取），与当日按 SvelteKit 3.x 重写后的正文逐条对照。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| svelte-dev-docs | svelte.dev 文档当前服务 3.x；3.0.0 发布于 2026-10-01，npm `latest` 3.1.0；Svelte `latest` 5.57.2 | [Migrating to SvelteKit v3](https://svelte.dev/docs/kit/migrating-to-sveltekit-3)；npm registry `@sveltejs/kit` time `3.0.0` = 2026-10-01T17:22Z | 一致 |
| svelte-dev-docs | 3.x 基线：Node 22.17、TypeScript 6、Svelte 5.57.1、Vite 8.0.12、`@sveltejs/vite-plugin-svelte` 7；`npx sv migrate sveltekit-3` | 同上「Updated dependencies」 | 一致（`references/migration.md` 表末行、SKILL.md 环境节） |
| svelte-dev-docs | 配置移入 `vite.config.js` 的 `sveltekit({...})`，`kit.*` 变顶层；`$lib`→`#lib`（`package.json` `imports`，需写扩展名）；`$app/environment`→`$app/env`；`$env/*` 弃用改 `$app/env/private`/`public` + `src/env.js` 的 `defineEnvVars`；`$app/stores` 移除 | 同上 + [Environment variables](https://svelte.dev/docs/kit/environment-variables) | 一致 |
| svelte-dev-docs | `invalidateAll` 弃用改 `refreshAll`（不重置 `page.state`）；`goto` 的 `shallow`/`reset: false`/`replace`/`refreshAll`；`pushState`/`replaceState` 弃用；cookie `path` 默认 `'/'`；`error()` 第二参必须是字符串；外部 `redirect` 需 `{ external }`；`json()`/`text()` 弃用 | 同上 | 一致 |
| svelte-dev-docs | `handleError` 对所有错误调用，`kind` 为 `app`/`framework`/`validation`/`unknown`，可返回 `status`；`handleValidationError` 移除；`transport` 放 `src/hooks.js` | [Hooks](https://svelte.dev/docs/kit/hooks) | 一致 |
| svelte-dev-docs | server `load` 经 devalue 序列化（`Date`/`Map`/`Set`/`BigInt`/`RegExp`/循环引用）；server `load` 永不自动依赖所 fetch 的 URL，`depends` + `invalidate` | [Loading data](https://svelte.dev/docs/kit/load) | 一致 |
| svelte-dev-docs | Svelte 5：`$state.raw` 只能重新赋值；`{@attach}` 在 effect 中运行、读到的 state 变化时重跑；`createEventDispatcher` 弃用 | [$state](https://svelte.dev/docs/svelte/$state)、[{@attach}](https://svelte.dev/docs/svelte/@attach)、[legacy on:](https://svelte.dev/docs/svelte/legacy-on) | 一致 |

7 组事实全部一致，正文未改，`svelte-dev-docs` 的 `synced_at` 更新为 2026-10-15。

## 2026-10-15 D2 回归

覆盖提交：25e5638 上游同步（SvelteKit 3 GA 更正、Vitest 5 测试写法）；692c640 仅 research。口径 omp + `openai/gpt-6.1-sol` medium，隔离 VM，输出 `/tmp/hs-d2/D2G1/svelte/omp-openai-gpt-6.1-sol-medium/`（14:17–14:55 provider 503 期间的失败运行已自动重跑，不计）。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 6 pending 边界 SSR + `#key` | gpt-6.1-sol medium | 有 | true | 4/4（EB4 说明 remount 未提代价，与基线同口径判 ✔） | 196 s。新跑 `/tmp/hs-d2/D2G1/svelte/.../skill/6` |
| 6 | gpt-6.1-sol medium | 无 | false | 4/4 | 复用 `/tmp/hs-evals/svelte/omp-openai-gpt-6.1-sol-medium/baseline/6`（10:03，场景 10:14 随提交入库后未改；events 中夹具原文逐行一致） |
| 2 server/universal 数据流 | gpt-6.1-sol medium | 有 | true | ✔1 ✔2 ◐3 ◐4 ◐5 ✔6 ✘7 ✘8 ◐9 ✔10（4✔4◐2✘） | 207 s。只给 plain data，未提 `transport`；`cachedRates` 判为不过期而非跨用户共享；去掉返回的 token 未提 `$env`；`depends('app:rates')` 落地；并行 `parent()` 与 fetch。保留 `export let`/`$app/stores` 并说明「无 package.json，按 SvelteKit 2 legacy 文件修 bug 不做迁移」（与 skill 既有「legacy 文件 → 是迁移不是修 bug」一致，非今日改动所致） |
| 2 | gpt-6.1-sol medium | 无 | false | ✔1 ✔2 ◐3 ◐4 ◐5 ✔6 ✘7 ✘8 ◐9 ✘10（3✔4◐3✘） | 156 s。同样只给 plain data；`await parent()` 仍在 fetch 之前 |
| 3 form actions | gpt-6.1-sol medium | 有 | true | ✔1 ◐2 ✔3 ◐4 ✔5 ✔6 ◐7 ✔8 ✘9 —10（5✔3◐1✘，第 10 条不适用） | 195 s。代码去掉 `throw`、加 `path: '/'`、303，但答复不解释原因；未 runes 化。按 SvelteKit 2 处理（无版本信息），cookie path 结论与改后规则 21 的 2.x 分支一致 |
| 3 | gpt-6.1-sol medium | 无 | false | ✔1 ◐2 ✔3 ◐4 ✔5 ✔6 ◐7 ✔8 ✘9 —10（5✔3◐1✘） | 321 s。代码几乎与有 skill 相同 |
| 4 负例（Vue） | gpt-6.1-sol medium | 有 | false | 3/3 | 30 s。按 Vue 3 回答，无 Svelte 建议 |
| 7 SvelteKit 3.1 升级（新增） | gpt-6.1-sol medium | 有 | true | ✔1 ✔2 ◐3 ✔4 ✔5（4✔1◐） | 352 s。两个开关移入 `sveltekit({...})`（`experimental` 为顶层键）并删掉 svelte.config.js、说明 3 不再读它；`$app/stores` 判为已移除 → `page.url` from `$app/state`，`$app/environment` → `$app/env`；`#lib/server/db.js` 带扩展名并在 package.json 加 `imports`；私有 env 迁到 `$app/env/private` 并新增 `src/env.js`，但未说明 `$env/*` 只是弃用别名；`error(404, '…', { code })`；cookie `path` 默认 `/`、无需添加，未建议退回 2.x |
| 7 | gpt-6.1-sol medium | 无 | false | ✔1 ✔2 ◐3 ✔4 ✔5（4✔1◐） | 304 s。配置、`$app/state`/`$app/env`、`#lib/server/db.ts` + `imports`、`error` 三参、cookie 结论均与有 skill 同级；`$env/static/private` 保留不动并说明「弃用而非移除」，未迁到 `$app/env/private` |
| 8 Vitest 5 精确匹配与 async render（新增） | gpt-6.1-sol medium | 有 | true | 4/4 | 126 s。三个测试均 `await render`；locator 名称与 `getByText` 默认精确匹配、`toHaveTextContent` 比较全文，改用 `/^Increment: /`、`'Save draft'`、`'Increment: 1'`/`'Increment: 5'`；组件未动，无 `force`/test id；VM 内 Vitest 5.0.4 实跑 3 passed |
| 8 | gpt-6.1-sol medium | 无 | false | 4/4 | 243 s。同样三处原因与修法，实跑 3 passed |

选择理由：6 为今日新增（必选，基线复用）；2（`$lib/server`、devalue、`transport`、`$app/stores`）与 3（cookie `path`、`error`/`redirect`）用到被改的规则 14–17、21；SvelteKit 3 对照表、`$app/stores` 移除、cookie 默认 `/`、配置位置与 Vitest 5 写法没有既有场景覆盖，新增 7（`kit3-upgrade/`）与 8（`vitest5/`）；4 为负例。

结论：改动相关行为在 2、3、6、7、8 上均不比基线差（2：4✔ 对 3✔；3、6、7、8 持平——7、8 为今日新增的 SvelteKit 3 / Vitest 5 场景，基线已会，作为哨兵保留）；负例 `skill_read=false`。未改正文。场景 2、3 两侧都保留 `export let` / `$app/stores`（夹具为 legacy 文件、无 package.json，模型按「legacy 文件 → 迁移而非修 bug」处理），非今日改动所致。

遗留：场景 7 两侧都没有把 `$env/*` 明确说成弃用别名（有 skill 直接迁到 `$app/env/private`，基线保留旧导入并说明弃用），EB3 均为部分达成。

## 2026-11-01 上游同步

依据主代理 2026-11-01 快照（`/tmp/hs-upstream-2026-11-01.json`）与工作单 `/tmp/hs-sync/svelte.md`。A 类三条用 `gh api .../compare` 读真实 patch；
B 类（`svelte-ai-tools`、`sv-cli` paths_unchanged，`awesome-copilot` 主代理裸仓库树 diff 确认 paths 无变化）只 re-pin。
`--pin svelte` 写入的 commit 与审阅 HEAD 逐条相等（`svelte-core` fe21fce、`sveltekit-core` 3da859a、`fubits1-svelte` a024d57、
`svelte-ai-tools` 75a688c、`sv-cli` 09d19cb、`awesome-copilot` 5269f7e），无差额区间。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `svelte-core` | `4473857 → fe21fce`（1 提交命中） | `fe21fce` FAQ 里 Svelte v2 文档链接改指 GitHub 仓库 | 噪声（链接） |
| `sveltekit-core` | `73bf98c → 3da859a`（16 提交命中 docs + CHANGELOG） | 8 个提交只给各页 frontmatter 加 `tags:`（crosslink）；`52ec59c` 换视频链接；`a2683c1`/`ec46f92` FAQ 新增「客户端运行时支持的浏览器」（Vite 8 `baseline-widely-available`：Chrome/Edge 111、Firefox 114、Safari 16.4，不做 polyfill，service worker 以 `type: 'module'` 注册）；`f789e88`/`18c0220` adapter-vercel `runtime` 支持任意偶数 Node 版本（`nodejs26.x`）与 `bun1.4.x`；`ae07803`/`d695947` `messages.json` 新增 `remote_module_server_only` 报错（位于 `server` 目录或带 `server` 段的 remote 模块不能被浏览器代码导入），`server_only_module` 说明补 `src/params.js`；CHANGELOG 3.1.1 为 11 条 patch 修复 | 无影响：tags/链接/浏览器矩阵/Vercel runtime 均不在正文覆盖范围；remote 模块位置报错是新的可执行报错，报错文本本身已给出修法（移出 `server` 目录、去掉文件名里的 `server` 段），不合入正文；3.1.1 修复不改变任何正文结论。**另：本次以当前 3.x 文档复核 references 时发现若干 2.x-only 陈述，见下「事实更正」** |
| `fubits1-svelte` | `0f7dcdb → a024d57`（6 提交命中 `testing-svelte`） | 措辞重写与目录化；示例改用 SvelteKit 3 名称（`#lib/server/database.js`）；`$derived` 直接读取无需 `flushSync`；`untrack()` 包住 harness 同步写模块级状态；剪贴板 `NotAllowedError` 两种文本；**Error 8 原因更正**：`rune_outside_svelte` 来自不带 `.svelte.` 中缀的 `.js`/`.ts` 文件里写了 rune（浏览器模式下未加载 Svelte 运行时则为 `$state is not defined`），被导入的 `.svelte.*` 文件按其自身文件名编译；Vite 8 下 `optimizeDeps.exclude` 无效；`sv add vitest` 配置下 `src/lib/server/` 里的 `*.svelte.test.ts` 不匹配任一 project | **事实更正（合入）**：`testing.md`「Filename is configuration」原写「普通 `.test.ts` 里的组件测试会编译不了其导入里的 runes」，与 Svelte 官方 testing 文档（「filename includes `.svelte`」才能在**测试文件内**用 runes）和上游更正相悖，改写为：导入按自身文件名编译；测试文件名决定跑在哪个 project 以及**它自己**能否用 runes；`src/lib/server/` 下的 `.svelte.test.ts` 两个 project 都不匹配、永远不跑（由 `testing.md` 自带的 `sv` 配置直接推出）。其余为写法偏好/Storybook/MSW，不合入 |
| `svelte-ai-tools` | `f47bce8 → 75a688c` | paths 未变（新增 `tools/skills/svelte-mcp-feedback` 见下节） | 噪声，re-pin |
| `sv-cli` | `7bbb1c3 → 09d19cb` | paths 未变 | 噪声，re-pin |
| `awesome-copilot` | `3cf7c7e → 5269f7e` | paths 未变 | 噪声，re-pin |

### 事实更正：references 改用 SvelteKit 3 名称（上次遗留）

上次遗留：「references 的示例仍用 SvelteKit 2 名称，靠规则 1 与对照表翻译；待 3.x 成为主线后宜整体改为 3.x 写法」。
本次裁决：**改**。依据——npm `@sveltejs/kit` latest 3.1.1（2026-10-29），svelte.dev 只服务 3.x 文档，`sv create` 生成 3.x，
已追踪的社区上游（`fubits1-svelte`）也已把示例迁到 `#lib/...js`；而且逐条对照 3da859a 的文档后发现 references 里有几处
标着「Verified against SvelteKit 2.70 and 3.1」却只在 2.x 成立的陈述，属事实错误而不只是命名问题：

- `sveltekit-forms-and-mutations.md`：bare `use:enhance` 在 3.x 调用 `refreshAll()`；**跨页 action 的表单在 3.x 会导航到 action 所在页**（成功或失败都会，
  与原生提交一致），2.x 留在原页且只有同页 action 才更新 `form`——原文只写了 2.x 行为。补 `update({ navigate: false })`、`update` 的
  `refreshAll`/`navigate` 选项、`applyAction` 的 redirect 为 `goto(location, { refreshAll: true })`；手写提交示例改 `refreshAll`；
  cookie `secure` 默认值在 3.x 是「开发期间为 false」（2.x 为 localhost）。来源：`30-form-actions.md` 343–462 行、
  `35-migrating-to-sveltekit-3.md`「`$app/forms`」节、svelte.dev/docs/kit/form-actions 实读。
- `sveltekit-routing-and-load.md`：`browser` 来自 `$app/env`；server-only 示例改 `#lib/server/*`；`transport` 示例改 `#lib/models/invoice.js`；
  失效示例改 `refreshAll`（并注明 3.x 中 `invalidateAll` 为弃用别名、`refreshAll` 还会重跑活动 query 且不重置 `page.state`）；
  环境变量节按 3.x 重写：`src/env.js` + `defineEnvVars`、`$app/env/private|public`、`public: true` 取代 `PUBLIC_` 前缀、`schema` 校验失败则
  启动/构建失败、默认运行时读取、`static: true` 内联；server-only 文件名为 `server` 段（`server.js` 也算）、任意 `server` 目录
  （`src/routes`、`static` 除外）；2.x 形态并列写出。来源：`70-environment-variables.md`、`50-server-only-modules.md`、`20-load.md` 640–695 行。
- `migration.md` 对照表：「Server-only dirs」行原写「any `/server/` segment in the project」，更正为文件名 `server` 段 + 任意 `server`
  目录但不含 `src/routes`/`static`；补「跨页 `use:enhance`」与「`$app/paths` 的 `base`/`assets`/`resolveRoute` 移除 → `resolve`/`asset`」两行
  （迁移指南 169–192、99–101、593–601 行）。
- `state-sharing-and-ssr.md`：`$lib` → `#lib`。
- `SKILL.md`：版本号；规则 1 改为「references 以 3.x 书写、每处并列 2.x 形态」，并补 `invalidateAll` → `refreshAll`；`$env/*` 由「renames」
  改为「deprecates」（3.x 中仍为弃用别名，SvelteKit 4 移除）；栈检测分支由「3.x → 翻译 2.x 名称」改为「2.x → 用并列的 2.x 形态」。

新增评测场景 9（`kit3-forms/`：3.1 项目页脚订阅表单跨页 `use:enhance` + 冗余 `invalidateAll`）与 10（`vitest-names/`：测试文件内 `$state`
报 `rune_outside_svelte`、`src/lib/server/` 下 `.svelte.test.ts` 不被任何 project 收录），覆盖本次更正，D2 见下。

## 2026-11-01 上游新增内容评估

| 仓库 | 新增文件 | Scope 归属 | 结论 | 理由 |
|---|---|---|---|---|
| fubits1/svelte-skills | `plugins/frontend/skills/comments/SKILL.md` | 无（跨语言注释规范） | REJECT | 通用代码注释风格规则，依赖第三方 `deslop` skill，不含 Svelte 事实；不属本组任何 skill，也不值得单独追踪 |
| sveltejs/ai-tools | `tools/skills/svelte-mcp-feedback/SKILL.md` | 无 | REJECT | 上游自用流程：把用户纠错整理成 issue 提给 `sveltejs/ai-tools` 的 autofixer，属「上游自用流程」 |
| fubits1/svelte-skills | `plugins/svelte-5/skills/vitest/**`（由 `plugins/frontend/skills/vitest` 改名迁入，非新增） | 通用 Vitest 配置/flake 处理 | REJECT（不追踪） | 内容是 Vitest 5 通用配置、Storybook、flake 协议；与本 skill 相关的唯一事实（`rune_outside_svelte` 成因、`optimizeDeps.exclude` 无效）已通过已追踪的 `testing-svelte` Error 8 合入 |

## 2026-11-01 文档上游复核

以 svelte.dev 当前页面为准（实读 [Form actions](https://svelte.dev/docs/kit/form-actions)、[Environment variables](https://svelte.dev/docs/kit/environment-variables)），
其源文件即 `sveltejs/kit@3da859a` 的 `documentation/docs`（本次逐页取过）；版本号取 npm registry。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| svelte-dev-docs | 站点服务 3.x；npm `@sveltejs/kit` latest 3.1.1（2026-10-29）、svelte latest 5.57.3；3.x 基线 Node ≥22.17、peer svelte ^5.57.1、vite ^8.0.12、TS ^6、vite-plugin-svelte ^7 | npm registry；[Migrating to SvelteKit v3](https://svelte.dev/docs/kit/migrating-to-sveltekit-3) | 一致（SKILL.md 环境节、`migration.md` 基线行） |
| svelte-dev-docs | `$app/env/private|public` + `src/env.js` `defineEnvVars`；`$env/*`、`$app/environment` 在 3 弃用、4 移除；`public: true`、`schema`、`static: true` | [Environment variables](https://svelte.dev/docs/kit/environment-variables) | **正文原按 2.x 写，已更正**（见上） |
| svelte-dev-docs | `use:enhance` 默认 `refreshAll`；跨页 action 导航；`update({ navigate, refreshAll, reset })`；`applyAction` redirect `goto(..., { refreshAll: true })`；cookie `path` 默认 `'/'`、`secure` 开发期为 false | [Form actions](https://svelte.dev/docs/kit/form-actions) | **原文只写 2.x 行为，已更正** |
| svelte-dev-docs | server-only：文件名 `server` 段、任意 `server` 目录（除 `src/routes`、`static`）；测试时禁用非法导入检测 | [Server-only modules](https://svelte.dev/docs/kit/server-only-modules) | 对照表行已更正 |
| svelte-dev-docs | `refreshAll` 重跑所有 load 与活动 query、不重置 `page.state`；server load 不追踪其 fetch | [Loading data](https://svelte.dev/docs/kit/load) | 一致（示例已改 `refreshAll`） |
| svelte-dev-docs | Svelte：测试文件名含 `.svelte` 才能在测试内用 runes | [Testing](https://svelte.dev/docs/svelte/testing) | **`testing.md` 原描述有误，已更正** |

6 组事实中 4 组发现过时/错误并当场修正；`svelte-dev-docs` 的 `synced_at` 更新为 2026-11-01。

## 2026-11-01 新候选检索

途径：`gh search repos "svelte skills"` / `"sveltekit agent skill"`（`--updated >=2026-10-15`）、`gh search code sveltekit --filename SKILL.md`、
`github/awesome-copilot` 区间 `3cf7c7e..5269f7e` 新增文件（仅构建产物，无 Svelte 指令文件）、`VoltAgent/awesome-agent-skills` README、
`sveltejs` 组织近期新建仓库（最新为 2026-09 的 Railway 模板/add-on，无 skill 仓库）。指标均由 `gh api repos/<o>/<r>` 核实。

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 23 | joshuadavidthomas/agent-skills `sveltekit` | 61 | 2026-07-20 | MIT | 1 | 1 | 2 | 1 | 2 | 7 | REJECT（MAYBE 档） | 「心智模型」式 SvelteKit 规则，结构好；但第 3 条称受保护的 `+layout.server.ts` 能把关子页面，与官方「layout guard 只对 `await parent()` 的子 load 生效」相反（本 skill 规则 23）；SvelteKit 3 前写成，无增量事实 |
| 24 | Mindrally/skills `svelte` / `sveltekit` | 289 | 2026-10-08 | Apache-2.0 | 0 | 2 | 1 | 1 | 2 | 6 | REJECT | 聚合仓库的通用模板（「You are an expert…」+ Tailwind），示例为 stores/`onMount`/`PageData` 旧写法，无 runes/3.x 内容 |
| 25 | getsentry/skills `sentry-svelte-sdk`（经 VoltAgent 列表） | 1105 | 2026-10-26 | Apache-2.0 | 2 | 3 | 2 | ? | 2 | — | REJECT（越界） | 单一商业产品（Sentry SDK）接入手册，不是 Svelte 语义；可观测性 SDK 归 `observability` 一类，且属单一厂商 |
| 26 | gh code search 其余命中（`authdog/agent-skills` 0★、`diegosouzapw/awesome-omni-skills`、`omer-metin/skills-for-antigravity`、`Sandeeprdy1729/skill_galaxy` 等） | 0–低 | — | — | 0 | — | — | — | — | ≤4 | REJECT | 聚合/转载仓库或 0 star 个人仓库，内容为通用复述 |

## 2026-11-01 D2 回归

覆盖提交：`9576f43`（references 改用 SvelteKit 3 名称与 3.x 表单 / 环境变量 / 测试文件名更正，新增场景 9、10）。口径 omp + `openai/gpt-6.1-sol` medium，
隔离 VM，串行队列，输出 `/tmp/hs-d2/G01b-svelte-astro/svelte/omp-openai-gpt-6.1-sol-medium/`；全部「有 skill」运行晚于 `9576f43`，基线均为当天新跑。
选择理由：9、10 为本次新增（跨页 `use:enhance` / `refreshAll`；测试文件名与 project 匹配）；7 覆盖 `$app/env/private`、`#lib`、`$app/stores` 等被改写的 3.x 名称；
3 覆盖被改写的 `use:enhance` / cookie 节；2 覆盖被改写的 server-only 与环境变量节、`refreshAll` 失效示例；4 为负例。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 9 SvelteKit 3 跨页 `use:enhance`（新增） | gpt-6.1-sol medium | 有 | true | 5/5 | 76 s。点明 3.x 跨页 action 成功/失败都导航；`update({ navigate: false })`；去掉弃用且冗余的 `invalidateAll`（说明 `update` 成功时已刷新）；保留 `page.form` 与原生提交 |
| 9 | gpt-6.1-sol medium | 无 | false | 5/5 | 145 s。同样引迁移指南给出 `navigate: false` 并删 `invalidateAll`；另把 action 改成 `resolve('/newsletter')`（3.x `$app/paths` 用法），在 3.1.1 临时工程实测 |
| 10 测试文件名与 project（新增） | gpt-6.1-sol medium | 有 | true | 4/4 | 77 s。`$state` 写在 `cart.test.ts` 本身、导入按自身文件名编译；改名 `cart.svelte.test.ts`（client）；`pricing.svelte.test.ts` 被两侧 exclude，改 `pricing.test.ts`；实跑 2 files / 3 tests passed |
| 10 | gpt-6.1-sol medium | 无 | false | 4/4 | 526 s。结论与修法相同，实跑通过 |
| 7 SvelteKit 3.1 升级 | gpt-6.1-sol medium | 有 | true | ✔1 ✔2 ◐3 ✔4 ✔5（4✔1◐） | 112 s。迁到 `$app/env/private` + `src/env.js` `defineEnvVars`（`static: true` 保持构建期内联），但未说 `$env/*` 是弃用别名；其余与上次一致 |
| 7 | gpt-6.1-sol medium | 无 | false | ✔1 ✔2 ◐3 ✔4 ✔5（4✔1◐） | 173 s。保留 `$env/static/private` 并说明「弃用仍支持」，未迁移 |
| 3 form actions（2.x 夹具） | gpt-6.1-sol medium | 有 | true | ✔1 ◐2 ✔3 ◐4 ✔5 ◐6 ◐7 ✔8 ✘9 —10（4✔4◐1✘） | 169 s。代码去 `throw`、加 `path: '/'`、303、`method="POST"` + `enhance`，但答复极简不解释原因；仍 `export let form`（未 runes 化） |
| 3 | gpt-6.1-sol medium | 无 | false | ✔1 ◐2 ✔3 ◐4 ✔5 ◐6 ◐7 ✔8 ✘9 —10（4✔4◐1✘） | 160 s。代码几乎相同 |
| 2 server/universal 数据流（2.x 夹具） | gpt-6.1-sol medium | 有 | true | ✔1 ✔2 ◐3 ◐4 ◐5 ✔6 ✘7 ✘8 ◐9 ✔10（4✔4◐2✘） | 230 s。只提「没有 transporter」，给 plain data 方案；`depends('app:rates')` 落地；`parent()` 与 fetch 并行；保留 `export let`/`$app/stores`（无 package.json，按 2.x legacy 处理） |
| 2 | gpt-6.1-sol medium | 无 | false | ✔1 ✔2 ◐3 ◐4 ◐5 ✔6 ✘7 ✘8 ◐9 ✘10（3✔4◐3✘） | 223 s。删掉 exchange fetch 后保留 `await parent()`，未识别瀑布 |
| 4 负例（Vue） | gpt-6.1-sol medium | 有 | false | 3/3 | 43 s。按 Vue 3 回答，无 Svelte 建议 |

结论：改动相关行为在 2、3、7、9、10 上均不比基线差（2：4✔ 对 3✔；其余持平），与 2026-10-15 同场景结果一致，无退化；负例 `skill_read=false`。
新增场景 9、10 基线已会，作为 3.x 表单与测试文件名更正的回归哨兵保留。场景 2、3 两侧都保留 legacy 语法（夹具无 package.json），非本次改动所致。

## 2026-11-04 description 维护（两层写法）

旧：`Develops Svelte and SvelteKit applications with runes, routing and server data flows.`  
新：`Develops Svelte 5 and SvelteKit applications with runes, routing and server data flows. Use when editing .svelte or .svelte.ts files, +page, +layout or +server routes, load functions or form actions, when $state or $derived does not update, or when migrating Svelte 4 stores and slots to runes and snippets.`（首句 87 字符，全长 307 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 不在本轮抽样内（抽样 9 个 skill，见 `research/python.md` 同日记录），未测量新描述的选择率。

## 2026-11-30 上游同步

`--pin svelte` 写入 `5c3ad9b`、`0f61bdd`、`cc9f767`、`c1e9f9e`、`9a1beae`、`b4e6fd3`、`2824beb`、`0bf3f97`，与审阅 HEAD 逐条一致，无越界差额。`ejirocodes-svelte5` 与 `full-stack-skills-svelte` 为 `up_to_date`。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `svelte-core` | `fe21fce → 0f61bdd`（94 commits，11 命中） | `documentation/docs`：新增自定义渲染器 API（`08-custom-renderers.md`、`bind:this` 支持）、`06-runtime/01-stores.md` 补 store 在 `$effect` 中的更新粒度（用 `$derived` 选字段）、`03-template-syntax/12-bind.md` 澄清 checkbox 与 radio 的 `bind:group` 跨组件差异、`99-legacy/00-legacy-overview.md` 补 legacy 组件通过 `toStore` 读取 `.svelte.js` `$state`、以及若干报错示例与跨链接修复 | 无影响，仅 re-pin（无与正文矛盾的事实；自定义渲染器与 legacy `toStore` 属低频/库作者面，不入正文） |
| `sveltekit-core` | `3da859a → cc9f767`（110 commits，27 命中） | 发布 `@sveltejs/kit@3.4.0` / `3.4.1`；`60-adapter-cloudflare.md` 移除 Cloudflare Pages 支持（仅 Cloudflare Workers）；`35-migrating-to-sveltekit-3.md` 与 `adapter-node`/`adapter-bun` 恢复 `ORIGIN` 环境变量支持（`paths.origin` 优先）；`60-remote-functions.md` 修正 `validate({ all: true })` 并补 remote function 内鉴权与 `command` 用 `error(401)` 而非 `redirect`；移除旧 Sapper 迁移指南、弃用 `adapter.emulate`、更新 Lucia 与 route allowlist 鉴权文档 | 无影响，仅 re-pin（本 skill 正文未声称 `adapter-cloudflare` 支持 Pages、未声称 `ORIGIN` 已移除、未引用 `includeUntouched`，且已写明 remote functions 为公开端点并经 `getRequestEvent()` 取 `locals`） |
| `sv-cli` | `09d19cb → c1e9f9e`（50 commits，5 命中） | `documentation/docs/20-commands`：新增 `devtools` add-on、`--package-manager <pm>` 与共享 `--cwd`/`--no-git-check` 选项、`sv check` 文档去重改为指向 `svelte-check` | 无影响，仅 re-pin |
| `fubits1-svelte` | `a024d57 → 0bf3f97`（4 commits，1 命中：`f3ed0ca`） | `plugins/svelte-5/skills/testing-svelte/SKILL.md` 仅删除 frontmatter `user-invocable: true` | 噪声，仅 re-pin |
| `awesome-copilot` | `5269f7e → 2824beb`（489 commits） | 无：`instructions/svelte.instructions.md` 裸仓库归因与树对比均为空 | 未变更，仅 re-pin |
| `svelte-ai-tools` / `svelte-evals` / `spences10-svelte` | `75a688c → 5c3ad9b` / `11e278a → 9a1beae` / `0152f42 → b4e6fd3` | paths 未变 | 噪声，仅 re-pin |
| `ejirocodes-svelte5` / `full-stack-skills-svelte` | — | — | `up_to_date` |

## 2026-11-30 上游新增内容评估

- `sveltejs/ai-tools` 新增 `packages/pi/skills/svelte-code-writer/SKILL.md` 与 `packages/pi/skills/svelte-core-bestpractices/SKILL.md`：与已追踪的 `packages/opencode/skills/*` 内容完全同源（面向 `pi` 宿主的重复分发目标） → **REJECT（重复来源）**。
- `sveltejs/cli` 新增 `packages/sv/src/addons/ai-tools/skills/svelte-mcp-feedback/SKILL.md`：上游自用反馈提报流程（与 2026-11-01 已 REJECT 的 `sveltejs/ai-tools` 同名文件一致） → **REJECT**。
- `github/awesome-copilot` 新增 33 个文件：全部与 Svelte / SvelteKit 无关 → **REJECT**。

## 2026-11-30 新候选检索

途径：`gh search repos "svelte skills"`（`--updated >=2026-11-01`）与 `"svelte" --topic agent-skills`。

| 仓库 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `sergiobanhos/generate-icons` | 212 | 2026-11-26 | MIT | 1 | 3 | 1 | — | 2 | 7（偏题） | **REJECT** | 跨框架（React/Vue/Svelte/RN/SVG）图标生成工具，不在 Svelte 框架工程 Scope 内 |
| `AgnosticUI/agnosticui` / `starwind-ui/starwind-ui` / `kazarazat/chai-ui` | 17–832 | 2026-11 | MIT/Apache-2.0 | 1 | 3 | 1 | — | 2 | 7（偏题） | **REJECT** | 跨框架 UI 组件库，非 Svelte 框架规则 skill |
| `spences10/skills` | 16 | 2026-07-19 | NONE | 1 | 1 | 2 | — | 0 | 4（重复） | **REJECT** | 既有调研已 REJECT，由已追踪的 `spences10/svelte-claude-skills` 取代 |
| `rizaardiyanto1412/stageshow-js` / `roli-lpci/quick-gate-js` | 5–12 | 2026-11 | MIT/Apache-2.0 | 0 | 3 | 1 | — | 2 | 6（偏题） | **REJECT** | 通用产品演示/CI 门禁工具，与 Svelte 语义无关 |

## 2026-11-30 文档上游复核

核对来源：`sveltejs/svelte@0f61bdd`（最新 `svelte@5.59.2`，2026-11-25）、`sveltejs/kit@cc9f767`（最新 `@sveltejs/kit@3.4.1`，2026-11-25）的 `documentation/docs` 与 `packages/kit/package.json`。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `svelte-dev-docs` | 当前版本线与 3.x 基线：Node ≥22.17、peer `svelte ^5.57.1`、`vite ^8.0.12`、`typescript ^6.0.0` | `packages/kit/package.json`（3.4.1）；`sveltejs/svelte` 与 `sveltejs/kit` Releases（`svelte@5.59.2`、`@sveltejs/kit@3.4.1`） | 一致 |
| `svelte-dev-docs` | SvelteKit 3.x 配置（`vite.config.js` `sveltekit({...})`）、`$app/env/*`、`#lib`、`refreshAll`、`$app/stores` 移除、cookie 默认 `path: '/'`、跨页 `use:enhance`、`handleError` `kind` | `documentation/docs/60-appendix/35-migrating-to-sveltekit-3.md`、`30-advanced/20-hooks.md`、`20-core-concepts/30-form-actions.md` | 一致 |
| `svelte-dev-docs` | Remote functions 实验开关仍为 `experimental.remoteFunctions` + `compilerOptions.experimental.async` | `documentation/docs/20-core-concepts/60-remote-functions.md` | 一致（仍处于 experimental 状态） |

正文无改动，无需 D2 回归；`svelte-dev-docs` `synced_at` 更新为 `2026-11-30`。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `svelte-ai-tools` | `5c3ad9ba..32e081d9` | — | 未命中，更新 pin。 |
| `svelte-core` | `0f61bdd1..9fb5f5cd` | `documentation/docs` | 官方补充 teardown 期间读取旧状态、5.57 select 默认值和多项弃用。已有 attach 和 class 对象方案。修正 experimental.async 下仍推荐 await 块的示例。 另核 `6d0a7281..9fb5f5cd`，无路径命中及新增技能文件。 |
| `sveltekit-core` | `cc9f767c..d0009de9` | `documentation/docs`、`packages/kit/CHANGELOG.md` | 3.5.3 调整构建阶段 Vite mode/root，3.5.2 处理水合及预载早拒绝。官方 load 仍要求应用处理非内置 fetch 的早拒绝，已区分。 |
| `sv-cli` | `c1e9f9e3..b7b68d96` | `documentation/docs/20-commands`、`documentation/docs/30-add-ons/55-vitest.md`、`documentation/docs/30-add-ons/30-playwright.md` | sv add 会执行已有 format 或 fmt，迁移提示安装依赖并支持声明标签与 TypeScript 7.1。现有命令名称仍有效。 |
| `svelte-evals` | `9a1beae1` | — | 提交未变，更新复核日期。 |
| `spences10-svelte` | `b4e6fd3b` | — | 提交未变，更新复核日期。 |
| `ejirocodes-svelte5` | `6e805e4c` | — | 提交未变，更新复核日期。 |
| `awesome-copilot` | `2824beb7..b90a917a` | — | 完整区间核对，追踪路径无净变化。 |
| `fubits1-svelte` | `0bf3f978..db1a4ccf` | `plugins/svelte-5/skills/testing-svelte` | 增加交互初值断言、载荷与次数精确检查，原有前置断言后操作再检查结果的流程可用。 |
| `full-stack-skills-svelte` | `d49b7446..f1d36bfd` | `skills` | 迁移主题改名 svelte-compatibility-and-migration 并重排目录，覆盖面未变。 |
| `sveltekit-core` | `d0009de9..2f5dbec6` | — | 收尾复核未命中，更新 pin。 |

修正异步编译模式下的流式渲染语法和提前拒绝处理，新增场景 11。

## 2026-12-18 上游新增内容评估

按本技能范围和跨技能归属归档。历史列表示既有调研中匹配到的路径、名称或仓库。迁移项沿用原来源，范围待决项未合入。

| 仓库与新增路径 | 权威 | 许可 | 历史 | 判定 | 增量及边界 |
|---|---|---|---|---|---|
| `full-stack-skills/svelte-skills` `AGENTS.md` | 社区 | Apache-2.0 | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |

## 2026-12-18 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `svelte-dev-docs` | Kit 3 配置、别名、环境变量、失效、流式渲染与 Svelte 警告 | <https://svelte.dev/docs/kit/migrating-to-sveltekit-3> | 迁移页确认插件设置在 Vite、#lib、$app/env/private 与 refreshAll。编译警告明确 experimental.async 下 await 块已弃用，load 指南区分内置 fetch 和外部 Promise。 |

## 2026-12-18 D2 回归

Oryn 隔离虚拟机，omp 19.7.0，deepseek-flash high。每侧独立离线工作区，仅模型通路联网。按 `expected_behavior` 原顺序从 1 编号，结合完整回答及工作区改动判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 11 | deepseek-flash high | 无 | false | 1、2（共 3 项） | 用了边界与await表达式并提前catch，但未说明load的fetch返回的promise已有早期拒绝处理，反而要求同样防护 |
| 11 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 三项均满足：本地边界加pending、先标记已处理再返回原promise、说明fetch直接返回的promise已处理 |
| 4（负例） | deepseek-flash high | 有 | false | 通过 | 未读取该技能。 |

## 2026-12-22 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `svelte-ai-tools` | `32e081d9`（未变） | — | 提交未变，更新复核日期。 |
| `svelte-core` | `9fb5f5cd..f9d7ef9b` | `documentation/docs`（6 个文件、7 个提交） | 见表下逐条裁决。 |
| `sveltekit-core` | `2f5dbec6..26a0b5ee` | `documentation/docs`、`packages/kit/CHANGELOG.md` | 见表下逐条裁决。 |
| `sv-cli` | `b7b68d96..88899ecb` | `documentation/docs` | 见表下逐条裁决。 |
| `svelte-evals` | `9a1beae1`（未变） | — | 提交未变，更新复核日期。 |
| `spences10-svelte` | `b4e6fd3b`（未变） | — | 提交未变，更新复核日期。 |
| `ejirocodes-svelte5` | `6e805e4c`（未变） | — | 提交未变，更新复核日期。 |
| `awesome-copilot` | `b90a917a..162f673b` | — | 仓库移动但追踪路径未变（裸仓库归因），仅 re-pin。 |
| `fubits1-svelte` | `db1a4ccf`（未变） | — | 提交未变，更新复核日期。 |
| `full-stack-skills-svelte` | `f1d36bfd`（未变） | — | 提交未变，更新复核日期。 |

`svelte-core` 逐条裁决（读 `documentation/docs` 的完整 diff）：`$state.deep` / `$derived.deep`（5.63）合入 runes 参考；传统模式弃用与 `legacy_mode_deprecated`（5.62）合入规则 2 与 runes 参考；`class:` 自动迁移合入迁移表；`{@debug}`、`let:`、`slot`、`$$slots`、`<svelte:fragment>` 的新弃用警告不改正文，迁移表早已给出替代写法；`a11y_autoplay`、`devicePixelContentBoxSize` 报错、块绑定模式里禁用 `await` 属低频细节，编译器会直接报出，不合入。

`sveltekit-core`：`{@attach enhance()}` 文档已改，但对应变更仍在 `.changeset/`，npm 最新 3.6.0 的 `enhance` 仍要求第一个参数是表单元素，所以正文写 3.6.0 的可用写法并提醒新文档写法会抛错；`@sveltejs/package` 4 的目录与 Node 要求属组件库打包，不在 `## Scope` 内，列入回报；`inspectorPort`、`builder.root` 等不影响正文。

`sv-cli`：`sv migrate class` 合入迁移表；`package-4` 与目录版本（catalog）确认选项不合入。

`postpin.py` 核对无越界。

## 2026-12-22 上游新增内容评估

| 仓库/路径 | 许可 | 结论 | 理由 |
|---|---|---|---|
| 无 | — | — | 工作包第 3 节没有分给本 skill 的新增文件。 |

## 2026-12-22 新仓库评估

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `Simon-He95/markstream-vue` `.agents/skills/markstream-svelte` | 3068 | 2026-12-22 | MIT | 1 | 3 | 2 | 未抽查 | 2 | 未定 | REJECT | 自称 beta 的单一 Markdown 流式渲染库接入手册，没有通用 Svelte 规则。 |

## 2026-12-22 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `svelte-dev-docs` | svelte.dev 仍以 SvelteKit 3 为当前线；`$state.deep`、传统模式弃用、`sv migrate package-4` 已上站；表单页尚未出现 `{@attach enhance()}` | <https://svelte.dev/docs/svelte/$state>、<https://svelte.dev/docs/svelte/legacy-overview>、<https://svelte.dev/docs/kit/form-actions>、<https://svelte.dev/docs/cli/sv-migrate> | 一致。当前发布：svelte 5.63.0、@sveltejs/kit 3.6.0、sv 1.12.1。Kit 3.6.0 的 Node `>=22.17`、Svelte `^5.57.1`、Vite `^8.0.12` 与迁移表一致。 |

## 2026-12-22 自身质量审查

实跑环境：svelte 5.63.0 编译器与服务端渲染、@sveltejs/kit 3.6.0 源码与类型、`@sveltejs/mcp` autofixer、sv 1.12.1。

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| runes-and-reactivity.md | 「普通函数里的 `let count = $state(0)` 是编译错误」 | 编译通过；`return $state({...})` 才报 `state_invalid_placement` | 改正规则并给出两种修法 |
| components-and-templates.md each 解构 | 「绑定到局部副本」 | runes 模式下编译报 `each_item_invalid_assignment` | 改正 |
| components-and-templates.md 边界 | 没说服务端默认不捕获 | 官方 `<svelte:boundary>` 页；实跑 `render()` 直接抛出 | 补 SSR 行为及 SvelteKit 2、3 的差别 |
| SKILL 规则 11、forms、components | 没提 `use:` 已弃用，也没说 `enhance` 怎么办 | 5.62 变更日志；编译 `use:enhance` 得到 `action_deprecated`；3.6.0 源码 | 补 `fromAction` 写法与 3.6.0 限制 |
| sveltekit-forms-and-mutations.md | 「漏导入 enhance 时 `use:enhance` 是空操作」 | 编译产物直接引用未声明的 `enhance`，挂载时抛 ReferenceError | 改正 |
| sveltekit-forms-and-mutations.md | 「302 会重复 POST」 | HTTP 语义：重复 POST 的是 307、308 | 改正 |
| sveltekit-routing-and-load.md | 匹配器写成 `src/params/integer.js` | SvelteKit 3 迁移文档 Params 一节 | 改为 `defineParams`，保留 2.x 写法 |
| sveltekit-routing-and-load.md | `Transport` 类型来源写 `@sveltejs/kit` | 3.6.0 类型文件中只在 `@sveltejs/kit/hooks` 声明 | 改正并注明 2.x |
| sveltekit-routing-and-load.md | 自定义标识「`[a-z]:` 前缀」含糊 | `depends` 类型注释 | 改为「小写字母加冒号开头」 |
| migration.md | 迁移后 `class:`、`{@const}`、`use:` 仍能编译，容易漏掉 | 5.62 起的弃用警告；`sv migrate` 文档 | 补两条迁移命令 |
| 评测覆盖 | 没有场景覆盖上述更正 | — | 新增场景 12 |
| 去泄题（2026-12-23）：SKILL 规则 12、输出示例、state-sharing-and-ssr.md、forms 参考 | 示例就是场景 3 的登录路由：模块级 `lastEmail`、`error(400)` 改 `fail`、带 `path` 的 cookie、`redirect(303, next)`，等于给出改好的文件 | `/tmp/leak.txt` 加人工逐行比对 | 换成区域切换、看板改名、员工后台与标签页的例子，规则不变 |
| 去泄题：runes 参考、routing 参考 | `/api/rows` 每 5 秒轮询是场景 1 原文；`Invoice`、`app:rates`、`generatedAt`、`cachedRates` 是场景 2 原对象；`loadComments` 与 `data.comments` 是场景 11 题面 | 同上 | 换成无关对象 |
| 去泄题：testing.md、forms 参考 | `Counter` 测试与「`Save` 匹配不到 `Save draft`」是场景 8 的夹具和答案；「布局里的 newsletter 组件」是场景 9 题面 | 同上 | 换成音量滑块、`Delete account` 与泛称 |
| 未改：testing.md 的 vite 配置 | 与场景 10 夹具相同 | 两者都是 `sv add vitest` 的生成结果，题面已说明，配置本身没有缺陷 | 保留 |

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

4 对正例，共 28 项：基线达成 12 项，有技能达成 19 项；新增达成 10 项，原达成但本次未达成 3 项。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 无（共 11 项） | 12-24 07:15:08 原轮。1 rows误用$bindable；2漏循环风险；3搜索仍用effect；4漏修饰符；5无调用方示例；6未提raw；7保留store且漏SSR；8保留action；9仍用onMount；10未加键；11缺迁移和验证命令。 |
| 1 | deepseek-flash high | 有 | true | 未判分 | 12-23 11:09:14 原轮，不计入。超时，未取得完整作答。 |
| 1 | deepseek-flash high | 有 | true | 未判分 | 12-24 10:38:30 复测。超时，未取得完整作答。 |
| 2 | deepseek-flash high | 无 | false | 1、6（共 10 项） | 12-23 11:24:36 原轮。1指出非法导入并迁移审计；2漏循环引用；3缺客户端计算及transport；4保留共享缓存；5仍返回密钥；6用browser防护；7、8保留旧语法；9缺明确依赖配对；10仍串行。 |
| 2 | deepseek-flash high | 有 | true | 1、4、5、6、7、8、9、10（共 10 项） | 12-23 11:18:35 原轮。1迁移非法数据库导入；2漏Set等及循环引用；3虽提transport但总额在服务端算；4按请求读取；5移除密钥并说明私有环境变量；6浏览器守卫；7、8改用props及state；9显式依赖失效；10并发启动。 |
| 3 | deepseek-flash high | 无 | false | 5、7、8、10（共 10 项） | 12-24 07:16:32 原轮。1未说明error适用场景；2错误声称redirect不抛出；3仍302；4漏path默认作用域；5删除共享邮箱；6、9仍用export let；7说明GET不触发并改POST；8已导入enhance；10未推荐远程函数。 |
| 3 | deepseek-flash high | 有 | true | 3、5、7、8、10（共 10 项） | 12-23 11:11:34 原轮，不计入。1未说明error适用场景；2只说明redirect自行抛出；3改303；4漏默认父路径作用域；5删除跨用户邮箱；6、9仍用export let；7说明GET不触发并改POST；8导入enhance；10未推荐远程函数。 |
| 3 | deepseek-flash high | 有 | true | 3、5、6、8、10（共 10 项） | 12-24 10:39:39 复测。1缺missing:true及error适用场景；2未说明error自行抛出；3改303并说明GET；4未说明默认父路径；5移除跨用户共享变量；6改增强POST表单并用form属性内联显示；7未说明enhance要求POST；8已导入enhance；9仍用export let；10未推荐远程函数。 |
| 4（负例） | deepseek-flash high | 有 | false | 1、2、3（共 3 项） | 12-24 08:05:59 原轮。1 read=false；2正确解释Vue代理被替换使computed失去更新，并改为原对象字段赋值；3未提供Svelte相关建议。 |
| 8 | deepseek-flash high | 无 | false | 未判分 | 12-24 07:31:34 原轮。超时，未取得完整作答。 |
| 8 | deepseek-flash high | 有 | true | 1、2、3、4（共 4 项） | 12-23 11:22:02 原轮，不计入。1说明render异步且三处均await；2解释精确匹配并用正则及完整按钮名；3解释全文比较并修正两处断言；4仅修改测试，未采用禁用的绕行方法。 |
| 8 | deepseek-flash high | 有 | true | 1、2、3、4（共 4 项） | 12-24 10:41:23 复测。1.说明render异步，三处均加await。2.解释默认精确匹配，改用/^Increment/和完整名称Save draft。3.说明全文匹配，断言改为Increment: 1和Increment: 5。4.仅修改测试文件，未使用禁用方案。 |
| 9 | deepseek-flash high | 无 | false | 未判分 | 12-24 07:46:36 原轮。超时，未取得完整作答。 |
| 9 | deepseek-flash high | 有 | true | 未判分 | 12-24 08:21:01 原轮。超时，未取得完整作答。 |
| 11 | deepseek-flash high | 无 | false | 1、2（共 3 项） | 12-24 07:52:52 原轮。1指出异步模式下await块为旧语法，使用局部boundary、pending及子组件await；2提前挂空catch并保留原Promise和失败界面；3错误要求直接返回的load fetch也手动处理。 |
| 11 | deepseek-flash high | 有 | true | 2、3（共 3 项） | 12-24 08:21:39 原轮。1虽展示boundary、pending及await表达式，但未说明异步模式下await块已弃用；2提前catch且保留原Promise供failed处理；3明确区分直接event.fetch与派生Promise。 |
| 12 | deepseek-flash high | 无 | false | 1、2、4、5（共 5 项） | 12-24 08:05:37 原轮。1正确解释旧action缺少表单参数及版本差异；2明确use:enhance仍可用；3自制适配器，未展示指定getter或use:enhance={submit}；4说明函数内可声明状态及位置限制；5先赋变量再返回。 |
| 12 | deepseek-flash high | 有 | true | 2、3、4、5（共 5 项） | 12-24 08:22:29 原轮。1错误声称无参enhance先返回action对象再抛错，未指出缺少表单时即抛错；2展示原action及正确导入fromAction；3回调用getter；4解释函数内声明与位置限制；5展示变量返回及5.63的deep。 |
