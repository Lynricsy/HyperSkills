# react 调研记录

> 模板：`templates/research.md`。流程见 `docs/workflow.md`，评分量表见 `docs/skill-standard.md` 第 9 节。

## 调研日期与检索途径

- 调研日期：2026-09-10
- 复核日期：2026-09-10（stars / `pushed_at` / license 全部当日用 GitHub API 复核；限流后改用仓库 HTML 与 `commits/HEAD.atom` 取推送时间）
- 检索途径：
  - 归档种子：`local://research-frontend.md`（前端 27 个候选，第 5/6/7/8/9/10/11/23/24/25/27 行与本 skill 相关）、`local://research-landscape.md`（布局模式与溯源惯例）
  - `web_search`：`"React 19 Next.js App Router agent skill SKILL.md github 2026"`、`site:skills.sh react nextjs shadcn skill`
  - <https://www.skills.sh> 搜索结果页（mindrally / laguagu / ovachiever / giuseppe-trisciuoglio / debbl 五个新候选由此发现）
  - 领域官方组织仓库：`vercel-labs/`、`vercel/next.js`（`canary` 分支 `skills/`）、`shadcn-ui/ui`、`openai/plugins`、`reactjs/react.dev`
- GitHub API 核对方式：`curl -s https://api.github.com/repos/<owner>/<repo>`（`stargazers_count` / `pushed_at` / `license.spdx_id`）
- 版本事实复核（写入正文的版本底线均来自这一步）：
  - npm registry：`next@16.3.4`、`react@19.3.0`、`@next/playwright@16.3.4`
  - react.dev 博客 `2025/10/01/react-19-2`：`<Activity>` 与 `useEffectEvent` 是 **React 19.2** 新增（现为稳定 API，文档侧栏标 `react-dom@19.3`）
  - `useActionState` / `useFormStatus` / `useOptimistic`：react.dev 稳定参考页存在
  - nextjs.org `config/next-config-js/cacheComponents` 与 `guides/instant-navigation` 两页当日可访问

## 候选表

评分：权威 0–3 / 新鲜 0–3 / 具体 0–3 / 正确 0–3 / 许可 0–2。总分 ≥8 INCLUDE，5–7 MAYBE，≤4 REJECT。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | vercel-labs/agent-skills `skills/react-best-practices/` | https://github.com/vercel-labs/agent-skills | 31,025 | 2026-08-28 | 仓库无 LICENSE；skill frontmatter 声明 MIT | 70 条性能规则，8 类按影响排序（`async-`/`bundle-`/`server-`/`client-`/`rerender-`/`rendering-`/`js-`/`advanced-`） | 3 | 3 | 3 | 3 | 1 | 13 | **INCLUDE** | 厂商自撰、CI 有测试用例（`packages/react-best-practices-build` + `test-cases.json`）、每条规则含 why/incorrect/correct，是本领域密度最高的素材 |
| 2 | vercel-labs/agent-skills `skills/composition-patterns/` | ↑ | ↑ | ↑ | ↑ | 8 条组合规则：布尔属性泛滥、compound components、state/actions/meta 上下文接口、lift state、显式变体、children vs render props、React 19 `ref` 与 `use()` | 3 | 3 | 3 | 3 | 1 | 13 | **INCLUDE** | 唯一成体系的组件 API 设计规则集；与性能规则互补不重叠。注意目录名是 `composition-patterns`，不是种子清单里写的 `vercel-composition-patterns`（那是 frontmatter 的 `name`） |
| 3 | vercel-labs/agent-skills `skills/react-view-transitions/` | ↑ | ↑ | ↑ | ↑ | `<ViewTransition>` + `addTransitionType`，5 个 references（CSS recipes、Next.js 集成、troubleshooting） | 3 | 3 | 2 | 2 | 1 | 11 | **MAYBE（本批不合入）** | 质量够，但属于「动效/转场」而非 React 工程；与 `frontend-design` 的动效节重叠。留给后续 motion 主题，避免两个 skill 对同一话题各说一套 |
| 4 | vercel-labs/agent-skills `skills/web-design-guidelines/` | ↑ | ↑ | ↑ | ↑ | 40 行 dispatcher，正文靠抓取 Vercel Web Interface Guidelines | 3 | 3 | 0 | 2 | 1 | 9 | **REJECT（越界）** | 本身几乎无内容，且其目标内容归 `frontend-design` skill；本 skill 不做视觉与 UX 评审 |
| 5 | vercel/next.js `skills/next-cache-components-optimizer/`（`canary`） | https://github.com/vercel/next.js/tree/canary/skills | 142,215 | 2026-09-10 | MIT | P→G 七阶段 instant-navigation 工作流；`reference/{patterns,real-app-patterns,red-test-robustness}.md` + `rig-template.md` + `test-template.md`；要求 Next.js 16.3+ | 3 | 3 | 3 | 3 | 2 | 14 | **INCLUDE** | 官方且与框架版本同步发布；把「静态外壳」目标编码成 `@next/playwright` `instant()` 的失败测试，工程化程度是所有候选里最高的 |
| 6 | vercel/next.js `skills/next-cache-components-adoption/`（`canary`） | ↑ | ↑ | ↑ | MIT | 打开 `cacheComponents` 后的阻塞路由清理流水线；`cache-components-instant-false` codemod；`instant = false` 与就地修复的取舍；`references/per-page-decisions.md` | 3 | 3 | 3 | 3 | 2 | 14 | **INCLUDE** | 与第 5 行互为前后半段：先能构建通过，再谈把外壳做大 |
| 7 | vercel/next.js `skills/next-partial-prefetching-adoption/`、`skills/next-dev-loop/`（`canary`） | ↑ | ↑ | ↑ | MIT | Partial Prefetching 采纳与 `<Link prefetch>` 审计；`/_next/mcp` + 浏览器交叉验证的开发环路 | 3 | 3 | 2 | 3 | 2 | 13 | **INCLUDE（仅作后续步骤引用）** | 只取「优化完成后下一步查什么」与「怎样在浏览器里验证一次修复」两点，写入 `nextjs-cache-components.md` 的收尾节，不复制其工作流全文 |
| 8 | openai/plugins `plugins/vercel/skills/nextjs/` | https://github.com/openai/plugins | 6,340 | 2026-09-08 | 无（仓库 API `license: null`） | App Router 语义 20 个 references：file-conventions、app-router-files、rsc-boundaries、async-patterns、runtime-selection、directives、functions、error-handling、data-patterns、route-handlers、metadata、image、font、bundling、scripts、hydration-error、suspense-boundaries、parallel-routes、self-hosting、debug-tricks | 3 | 3 | 3 | 3 | 0 | 12 | **INCLUDE** | Vercel 撰写、放在 OpenAI 插件仓库；是唯一覆盖完整 App Router API 语义的参考语料。frontmatter 是 Codex 专属（`metadata.priority` / `pathPatterns` / `bashPatterns` / `promptSignals`），合入时必须全部剥离 |
| 9 | shadcn-ui/ui `skills/shadcn/` | https://github.com/shadcn-ui/ui | 123,485 | 2026-09-10 | MIT | `rules/{styling,forms,composition,chat,icons,base-vs-radix}.md` + `cli.md` + `registry.md` + `customization.md` + `mcp.md` | 3 | 3 | 3 | 3 | 2 | 14 | **INCLUDE** | 官方厂商 skill，且拒绝硬编码组件 API——改为让 agent 跑 `npx shadcn@latest docs <component>` 取当前文档，这是最强的抗腐化设计。合入时必须去掉 `user-invocable` / `allowed-tools`，并把 `` !`npx shadcn@latest info --json` `` 动态注入改成显式第一步命令 |
| 10 | addyosmani/agent-skills `skills/frontend-ui-engineering/` | https://github.com/addyosmani/agent-skills | 93,313 | 2026-09-08 | MIT | 组件目录共置、组合优于配置、容器/展示分离、6 行状态选型表、prop drilling 上限、skeleton 与乐观更新配方（其余为设计与 a11y） | 2 | 3 | 2 | 3 | 2 | 12 | **INCLUDE（仅架构与状态节）** | 公认专家（Chrome）、维护活跃；设计俗套表与 WCAG 节归 `frontend-design`，本 skill 只取架构/状态/加载态。注意其 `## See Also` 指向仓库级 `../../references/`，单 skill 安装不会带上（上游 issue #361），不能引用该路径 |
| 11 | anthropics/skills `skills/web-artifacts-builder/` | https://github.com/anthropics/skills | 175,538 | 2026-09-03 | 每 skill 各自 `LICENSE.txt` | React + Tailwind + shadcn 的 artifact 脚手架，`scripts/init-artifact.sh`、`bundle-artifact.sh`、打包好的组件 tar | 3 | 3 | 2 | 2 | 1 | 11 | **MAYBE → reference** | 内容强绑定 Claude artifact 运行时（预置 tar、固定目录），移植后会误导普通项目；只作为「从零脚手架惯例」对齐读物，不复制任何文字或脚本 |
| 12 | react.dev（`reactjs/react.dev`） | https://react.dev/reference | 11,794 | 2026-09-10 | CC-BY-4.0 | React 官方 API 参考与 “You Might Not Need an Effect” 等指南 | 3 | 3 | 3 | 3 | 2 | 14 | **INCLUDE（docs）** | 正确性裁决方；`<Activity>` / `useEffectEvent` 的版本底线、`useActionState` 三件套、`cache()` 语义均以此为准 |
| 13 | nextjs.org/docs | https://nextjs.org/docs | —（vercel/next.js 同仓库，MIT） | 2026-09-10 | MIT | App Router 官方文档，含 `cacheComponents`、`instant-navigation`、`use cache` | 3 | 3 | 3 | 3 | 2 | 14 | **INCLUDE（docs）** | 数据获取与缓存语义的裁决方；版本底线核对入口 |
| 14 | vercel-labs/next-skills | https://github.com/vercel-labs/next-skills | 979 | 2026-06-23 | 无 | 曾经的 `next-best-practices` 等 | 3 | 0 | — | — | 0 | ≤4 | **REJECT** | README 已声明弃用并指向 `vercel/next.js`；`next-best-practices` 已删除，改为随框架分发的 bundled docs + 生成的 `AGENTS.md`。3 个月无推送，内容已被第 5–7 行取代 |
| 15 | agents-inc/skills `src/skills/web-meta-framework-nextjs/` | https://github.com/agents-inc/skills | 24 | 2026-09-06 | 无 | App Router 15–16 语义 + React 19 表单 hooks（`useActionState` / `useFormStatus` / `useOptimistic`）+ Cache Components，373 行 SKILL.md 加 `examples/` | 0 | 3 | 2 | 2 | 0 | 7 | **MAYBE → 不合入** | 24★、单组织、无许可、正文含仓库专属约定；唯一独有价值是 React 19 表单 hooks——该缺口改由 react.dev 官方参考页补齐（见「冲突与裁决」R5），不必引入未审核上游 |
| 16 | mindrally/skills `skills/nextjs-react-typescript` | https://github.com/mindrally/skills | 260 | 2026-09-03 | 未声明 | TS + React + App Router + shadcn + Radix + Tailwind 全栈打包 | 0 | 3 | — | — | 0 | ≤4 | **REJECT** | skills.sh 列出的路径在 `main`/`master` 上都取不到原文（raw 404），无法审计；且「一个 skill 打包整个栈」与本仓库「每生态一个 skill」的粒度冲突 |
| 17 | laguagu/claude-code-nextjs-skills `nextjs-shadcn` | https://github.com/laguagu/claude-code-nextjs-skills | 62 | 2026-09-02 | 未声明 | Next.js + shadcn 界面搭建与主题一致性 | 0 | 3 | 1 | — | 0 | ≤4 | **REJECT** | 62★、单作者、无许可；覆盖面是第 9 行官方 shadcn skill 的子集 |
| 18 | giuseppe-trisciuoglio/developer-kit `shadcn-ui` | https://github.com/giuseppe-trisciuoglio/developer-kit | 343 | 2026-09-10 | 未声明 | shadcn 组件模式、Zod 表单、主题 | 0 | 3 | 1 | — | 0 | ≤4 | **REJECT** | 通用开发工具箱里的一个子技能，内容为官方 shadcn skill 的旧快照（仍在讲 `space-y-*` 式布局），会与第 9 行的规则直接冲突 |
| 19 | ovachiever/droid-tings `nextjs-shadcn-builder` | https://github.com/ovachiever/droid-tings | 52 | 2025-11-25 | 未声明 | 新建 Next.js + shadcn 应用或迁移前端 | 0 | 0 | 1 | — | 0 | ≤4 | **REJECT** | 最近推送 2025-11-25，已超 6 个月无维护；Next.js 版本快照必然腐化 |
| 20 | debbl/shadcn-hooks `shadcn-hooks` | https://github.com/debbl/shadcn-hooks | 61 | 2026-06-01 | 未声明 | shadcn 风格 hooks 集 | 0 | 1 | 1 | — | 0 | ≤4 | **REJECT** | 61★、3 个月无推送；是组件库外围产物，不是 React 工程规则 |
| 21 | PyModel/react-frontend-skills | https://github.com/PyModel/react-frontend-skills | 3 | 2026-09-10 | MIT | 18 个 skill（React 19、Next 16、TS 7、Tailwind v4、shadcn） | 0 | 3 | 1 | — | 2 | 6 | **REJECT** | 3★、1 fork、0 watcher，却有 SEO 化 README；未经任何社区审核的版本快照集合 |
| 22 | gocallum/nextjs16-agent-skills | https://github.com/gocallum/nextjs16-agent-skills | 23 | 2026-01-21 | 无 | Next.js 16 skill 集 | 0 | 0 | 1 | — | 0 | ≤4 | **REJECT** | 近 8 个月无推送，版本快照已过期 |
| 23 | fusengine/agents | https://github.com/fusengine/agents | 25 | 2026-09-04 | MIT | 含 Next.js/React 相关 agent 定义 | 0 | 3 | 1 | — | 2 | 6 | **REJECT** | 25★ 单作者，形态是 agent 定义而非 skill；内容为官方规则的稀释版 |
| 24 | magnus919/agent-skills | https://github.com/magnus919/agent-skills | 76 | 2026-09-09 | MIT | 通用 skill 集，含前端条目 | 0 | 3 | 1 | — | 2 | 6 | **REJECT** | 76★、未经审核；无 React/Next 独有洞见 |
| 25 | gohypergiant/agent-skills | https://github.com/gohypergiant/agent-skills | 23 | 2026-09-09 | Apache-2.0 | 组织内部 skill 集 | 0 | 3 | 1 | — | 2 | 6 | **REJECT** | 23★，内容面向该组织自身技术栈 |
| 26 | EnderPuentes/ai-agent-skills | https://github.com/EnderPuentes/ai-agent-skills | 2 | 2026-06-23 | 无 | 个人 skill 集 | 0 | 1 | 0 | — | 0 | ≤4 | **REJECT** | 2★、3 个月无推送、无许可 |
| 27 | Impertio-Studio/{shadcn,TailwindCSS}-Claude-Skill-Package、grixalai/shadcn-ui__skill、supercent-io/skills-template | — | — | — | — | shadcn / Tailwind skill 包 | 0 | — | — | — | 0 | ≤4 | **REJECT（已消失）** | 三者当日 GitHub API 均返回 404（仓库删除或改名）。种子清单里的这几行不再是有效候选 |
| 28 | tailwindlabs/tailwindcss | https://github.com/tailwindlabs/tailwindcss | 97,491 | 2026-09-08 | MIT | **无官方 skill** | — | — | — | — | — | — | **REJECT（不存在）** | 截至 2026-09-10 官方未发布 skill。Tailwind 约定改由第 9 行 shadcn 的 `rules/styling.md` 承担，本仓库不单独立 `tailwind` skill——一个会腐化的文档快照 skill 危害大于收益 |
| 29 | JetBrains/skills `react-best-practices/`、`vercel-labs-web-design-guidelines/` | https://github.com/JetBrains/skills | 342 | 2026-06-29 | 无 | 第 1、4 行的镜像 | 3 | 0 | — | — | 0 | ≤4 | **REJECT（重复）** | 镜像仓库，2 个多月未同步；直接跟踪原始上游 |
| 30 | vuejs-ai/skills `vue-best-practices` | https://github.com/vuejs-ai/skills | 2,839 | 2026-05-30 | MIT | Vue 3 最佳实践 | 2 | 1 | 3 | — | 2 | — | **REJECT（越界）** | 与本 skill 无交集，仅用作负例评测的判定参照（本 skill 不得对 Vue 代码套用 React 规则）。主人已明确 `vue` 主题暂缓 |

## 深度审查

### 1. vercel-labs/agent-skills — `react-best-practices`（总分 13，INCLUDE）

- **结构**：`SKILL.md`（149 行，纯规则索引）+ `rules/<prefix>-<name>.md` 一文件一规则（含 `title` / `impact` / `impactDescription` / `tags` frontmatter，正文是 why + incorrect + correct）+ 编译版 `AGENTS.md` + `metadata.json` + `rules/_sections.md`（定义 8 个分节的顺序与影响等级）。
- **frontmatter**：`name: vercel-react-best-practices`（**与目录名 `react-best-practices` 不一致**，按 Agent Skills 规范这是错的，合入时按本仓库标准取目录名）、`description`、`license: MIT`、`metadata.author/version`。
- **质量**：规则 ID 带分类前缀且按影响排序，agent 可以直接分诊；内容跟得上当前 React（`<Activity>`、`useEffectEvent`、`after()`、`toSorted()`）。抽查三条对照官方文档：`rerender-derived-state-no-effect` 对齐 react.dev “You Might Not Need an Effect”；`advanced-effect-event-deps` 对齐 react.dev `useEffectEvent#effect-event-in-deps`；`server-cache-react` 关于 `React.cache()` 浅比较与 Next.js `fetch` 自动记忆化的说明与 react.dev / nextjs.org 一致。三条全对。
- **agent 绑定**：无。规则文件是纯 markdown，可直接重写。
- **与其他候选的重叠**：约 30% 是 Next.js 专属（`server-*` 全部、`bundle-dynamic-imports` 用 `next/dynamic`、`async-api-routes`、`server-after-nonblocking`）。这是本 skill 最重要的**拆分决策**（见裁决 R1）。`async-*` / `server-parallel-*` 与第 8 行 `data-patterns.md` 的「避免瀑布」一节直接重叠（见裁决 R2）。

### 2. vercel-labs/agent-skills — `composition-patterns`（总分 13，INCLUDE）

- **结构**：与 `react-best-practices` 同构（`rules/` + `AGENTS.md`），8 条规则分 4 类：`architecture-`（2）、`state-`（3）、`patterns-`（2）、`react19-`（1）。
- **质量**：所有例子来自同一个真实场景（聊天 composer 的 channel / thread / edit / forward 四种形态），因此「布尔属性泛滥 → compound components → 上下文接口 → lift state」是一条完整的重构链，而不是四条孤立建议。`state-context-interface` 提出的 `{ state, actions, meta }` 三段式上下文接口是本批候选里唯一可直接照做的依赖注入范式。
- **agent 绑定**：无。
- **重叠**：与第 10 行 addyosmani 的「组合优于配置」同向但更深一层（addy 停在 `<Card><CardHeader>` 级别，Vercel 给到 provider 契约级别）；两者叠加即可，无冲突。`react19-no-forwardref` 与 React 19 的 `ref` 作为普通 prop、`use(Context)` 一致（react.dev 核对通过）。

### 3. vercel/next.js — `next-cache-components-optimizer` + `next-cache-components-adoption`（总分 14，INCLUDE，配对）

- **结构（optimizer）**：`SKILL.md` 477 行 + `reference/patterns.md`（9 个 before→after 阻塞形态）+ `reference/real-app-patterns.md` + `reference/red-test-robustness.md` + `rig-template.md` + `test-template.md`。frontmatter 只有 `name` + `description`（合规）。
- **结构（adoption）**：`SKILL.md` 249 行 + `references/{per-page-decisions,dev-only-validations}.md`。
- **质量**：这是一个**工作流型** skill 而非知识型：阶段 P→G 每段以门收尾，且显式区分「不变量（验证环路）」与「你的部分（rig）」。它的核心洞见——`instant()` 是尺子不是秒表、没有可信 RED 就不要开始优化、`instant()` 通过不等于外壳非空（`fallback={null}` 的空壳陷阱）——在其他任何候选里都没有对应物。
- **agent 绑定**：轻度。`next-dev-loop` 与 `agent-browser` 的安装建议是工具偏好，可改写为「用你手上的浏览器自动化验证」。
- **重叠**：`patterns.md` 的「把 `await` 推进 Suspense 子组件」与第 1 行 `async-suspense-boundaries`、第 8 行 `suspense-boundaries.md` 部分重叠，但目标不同：前两者为了首屏更快，Cache Components 为了让路由能被预渲染成静态外壳。合入时统一在 `nextjs-cache-components.md` 里讲，正文其它地方不重复。
- **版本门**：Next.js 16.3+ 且 `cacheComponents: true`。当日 `next@16.3.4`，门是合理的、且必须写进正文（低于 16.3 的项目照做会得到错误结论）。

### 4. openai/plugins — `plugins/vercel/skills/nextjs`（总分 12，INCLUDE）

- **结构**：`SKILL.md` 197 行是一张纯目录，20 个 `references/*.md`（3,528 行）承载全部内容 + `agents/openai.yaml`。
- **frontmatter**：`name`、`description`，其余全是 Codex 专属：`metadata.priority`、`metadata.docs`、`metadata.sitemap`、`metadata.pathPatterns`、`metadata.bashPatterns`、`metadata.promptSignals.{phrases,allOf,anyOf,noneOf,minScore}`。按本仓库标准第 1.2 节全部剥离。
- **质量**：以「检测规则」而非「教程」组织，正合 skill 的用法。`rsc-boundaries.md` 给出可机械判定的表（`'use client'` + `async` = 非法；`Date` / `Map` / class 实例 / 函数不可序列化，Server Action 是唯一例外）；`error-handling.md` 抓住了 `redirect()` 抛异常不能被 try-catch 吞掉这个高频真 bug；`parallel-routes.md` 明确 `default.tsx` 缺失导致刷新 404、关闭 modal 必须 `router.back()`。抽查三条：async client component 非法、`useSearchParams` 需 Suspense 边界、v16 `middleware.ts` → `proxy.ts`（`proxyConfig`），三条与 nextjs.org 一致。
- **许可**：仓库 API `license: null`。按本仓库宽松策略可 merged，`SOURCES.yaml` 的 `notes` 记录无授权、以署名方式使用。
- **重叠**：与第 1 行的分工见裁决 R2；`bundling.md` 的 `serverExternalPackages` / `transpilePackages` / `dynamic(ssr:false)` 与 `bundle-*` 规则互补（一个讲「怎么修构建报错」，一个讲「怎么减体积」）。
- **缺口**：`self-hosting.md` 371 行里 Docker / PM2 / nginx 篇幅大而与 React 工程关系弱，只取「`output: 'standalone'`、多实例 ISR 必须配 cache handler、`static/` 要单独复制」三条硬事实。

### 5. shadcn-ui/ui — `skills/shadcn`（总分 14，INCLUDE）

- **结构**：`SKILL.md` 277 行 + `rules/{styling,forms,composition,chat,icons,base-vs-radix}.md` + `cli.md` + `registry.md` + `customization.md` + `mcp.md` + `evals/evals.json` + `agents/openai.yml`。
- **frontmatter**：`name`、`description`、`user-invocable: false`、`allowed-tools: Bash(npx shadcn@latest *)...`——**Claude Code 口味**，必须剥离；正文第 14–18 行用 `` !`npx shadcn@latest info --json` `` 做上下文注入，本仓库校验器直接拒绝该写法，必须改成显式的「第一步跑这条命令」。
- **质量**：最强的一点是它不硬编码组件 API，而是要求 agent 跑 `npx shadcn@latest docs <component>` 再取文档；规则本身也全是可机械检查的（`gap-*` 而非 `space-y-*`、`size-*` 而非 `w-* h-*`、图标用 `data-icon` 且不加尺寸类、校验态 `data-invalid` + `aria-invalid`、覆盖层组件不手写 `z-index`、registry 不许猜）。`base` 与 `radix` 的 API 差异（`asChild` vs `render`、`nativeButton={false}`、`Select` 的 `items` prop）是真实踩坑点。
- **agent 绑定**：中度但可机械剥离（见上）。
- **重叠**：其 `rules/styling.md` 实质就是 Tailwind 规则——这是「本批不立 `tailwind` skill」的最强论据（第 28 行）。与 `frontend-design` 的语义 token 主张同向；两者放在不同 skill 里，本 skill 只讲「shadcn 项目里怎么写 class」。
- **裁剪**：`rules/chat.md`（250 行聊天原语）与 `registry.md`（277 行 registry 作者向）不是通用 React 工程内容，只在 `shadcn-ui.md` 里各留一段指路与「不许猜 registry」的硬规则。

### 6. addyosmani/agent-skills — `frontend-ui-engineering`（总分 12，INCLUDE 部分）

- **结构**：单文件 `SKILL.md` 328 行，无 `references/`；`## See Also` 指向仓库级 `../../references/accessibility-checklist.md`。
- **frontmatter**：只有 `name` + `description`（合规）。
- **质量**：架构与状态两节具体可用——目录共置样式、组合优于配置的正反例、容器/展示分离（含 loading / error / empty 三态）、6 行状态选型表、prop drilling 不超过 3 层、skeleton 与 TanStack Query 乐观更新配方。其余（AI 俗套表、WCAG、响应式断点）归 `frontend-design`。
- **agent 绑定**：无，但**可移植性有缺陷**：单 skill 安装不会带上仓库级 `references/`（上游 issue #361），所以 `## See Also` 那行在安装后是死链——合入时不能保留该引用。
- **重叠**：状态选型表与 Vercel `state-*` 规则层次不同（一个选方案，一个设计上下文契约），叠加使用。

### 7. anthropics/skills — `web-artifacts-builder`（reference）

`LICENSE.txt` 为每 skill 单独提供，本批只作阅读对齐，不复制任何文字或脚本，因此无需判定其许可文本细节。其价值只在「从零起一个 React + Tailwind + shadcn 项目时的目录与依赖惯例」，本 skill 的 `add-shadcn-component` 工作流已由官方 CLI（`npx shadcn@latest init --preset`）覆盖，故 `relation: reference`。

## 冲突与裁决

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| R1 | Vercel 的 `server-*`、`bundle-dynamic-imports`、`async-api-routes`、`server-after-nonblocking` 是 React 规则还是 Next 规则？ | 上游把它们和通用 React 规则混在同一个 `rules/` 目录里 | **归入 `nextjs-*` 参考**：`server-*` 与 `async-api-routes`、`server-after-nonblocking` 进 `nextjs-data-and-caching.md`；`bundle-dynamic-imports`（`next/dynamic`）与 `bundle-*` 其余条目进 `rules-bundle-client.md`，但 `next/dynamic` 的写法标注 Next.js 专属并在 `nextjs-ops-and-debug.md` 的构建节交叉说明。`rules-*.md` 四份只留框架无关的 React/JS 规则 | 任务书明确要求；且混放会让非 Next 的 React 项目读到 `after()` / `next/dynamic` 这类不存在的 API |
| R2 | 数据获取语义：Vercel 规则 vs openai-plugins `data-patterns.md` 重叠且措辞不同 | Vercel 讲「怎样更快」（`Promise.all`、`React.cache`、LRU、`after()`）；openai-plugins 讲「用哪种机制」（Server Component 读 / Server Action 写 / Route Handler 对外） | **语义以 openai-plugins + nextjs.org 为准，性能以 Vercel 规则为准**。`nextjs-data-and-caching.md` 先给「读写机制选择表」，再接 Vercel 的性能规则条目 | 官方厂商文档 > skill 措辞；两者不真冲突，只是层次不同 |
| R3 | shadcn 的 Tailwind 约定 vs 其他候选的样式主张 | 第 18 行候选仍在教 `space-y-*`；`frontend-design` skill 讲语义 token 但不讲 shadcn 具体类名 | **shadcn `rules/styling.md` 是本仓库唯一的 Tailwind 约定来源**（`gap-*`、`size-*`、`truncate`、`cn()`、`data-icon`、`data-invalid`、覆盖层不手写 z-index、无 `dark:` 手写覆盖） | 任务书要求；官方厂商 > 社区快照；且这些规则可机械检查 |
| R4 | shadcn 上游的动态注入 `` !`npx shadcn@latest info --json` `` | 上游依赖 harness 在加载时执行命令注入项目上下文 | **改写为工作流第一步的显式命令**：`add-shadcn-component` 的第 1 项就是「跑 `npx shadcn@latest info --json`，从输出读 `aliases` / `isRSC` / `tailwindVersion` / `base` / `iconLibrary` / `resolvedPaths` / `packageManager`」 | 本仓库标准第 1.3 节禁用动态注入，校验器会报错；且只有部分 harness 会执行该语法，注入失败时 agent 会静默地凭猜测工作 |
| R5 | React 19 表单 hooks（`useActionState` / `useFormStatus` / `useOptimistic`）没有任何 INCLUDE 上游覆盖 | 唯一覆盖它们的是第 15 行 24★ 无许可仓库 | **不引入该上游**，改从 react.dev 官方参考页撰写，写入 `architecture-and-state.md` 的「Server Action 表单状态」小节，并在 `SOURCES.yaml` 记 `react-docs` 贡献此节 | 官方文档 > 未审核社区仓库；缺口用官方一手材料补，不用二手转述 |
| R6 | 版本敏感 API 的可用性底线 | 上游或不标（Vercel `rendering-activity` 直接用 `<Activity>`）或标得含糊 | 正文一律标底线：`<Activity>` / `useEffectEvent` 标 `(React 19.2+)`；`ref` 作为普通 prop、`use(Context)` 标 `(React 19+)`；Cache Components / `export const instant` / `@next/playwright` `instant()` 标 `(Next.js 16.3+)`；`proxy.ts` 标 `(Next.js 16+)`；`next analyze` 标 `(Next.js 16.4+)`，16.1–16.3 为 `next experimental-analyze`（2026-10-15 更正，见文末）；`optimizePackageImports` 标 `(Next.js 13.5+)` | react.dev 19.2 发布博客与 nextjs.org 当日复核（见「调研日期」节）。不写「2026 年以前用旧写法」这类时间敏感表述 |
| R7 | React Compiler 是否让 `memo` / `useMemo` 规则失效 | Vercel 在 `rerender-memo`、`rendering-hoist-jsx`、`rerender-split-combined-hooks` 各挂一句「启用 React Compiler 后不必手动 memo」 | **在 `rules-rendering-rerender.md` 顶部统一写一次前置判断**（`babel-plugin-react-compiler` / `reactCompiler` 配置存在 → 跳过纯 memo 化条目，仍保留正确性条目），条目里不再逐条重复 | 本仓库标准第 3 节「术语一致、不罗列」；且逐条重复会让模型误以为每条都有例外 |
| R8 | 组件内定义组件 / 依赖数组 / 派生状态等条目在 Vercel 归「性能」 | 上游把 `rerender-no-inline-components`、`js-tosorted-immutable` 放在性能分类 | 正文按**后果**而非上游分类归位：这两条会导致状态丢失与 prop 变异（正确性 bug），写进 `Core rules` 而不只是性能参考 | 上游自己的 impact 描述就是「prevents remount」「prevents mutation bugs」；Core rules 的定义是「违反即 bug」 |
| R9 | `instant()` 通过是否等于路由已经「instant」 | 空壳（`fallback={null}` 包住整页）也能让 `instant()` 通过；`export const instant = false` 让校验跳过但导航依旧阻塞 | 正文把「非空外壳」写成 `make-route-instant` 工作流的独立判定项，并明确 `instant = false` 是「接受阻塞」的记录手段，不是达标手段 | 上游 optimizer SKILL.md 与 adoption SKILL.md 都反复强调，属真实陷阱 |
| R10 | addyosmani 的 `## See Also` 指向仓库级 `references/` | 上游正文有该引用 | 合入时删除该引用；本 skill 的 a11y 相关内容一律不写，由 `frontend-design` 承担 | 上游 issue #361：单 skill 安装不复制仓库级 `references/`，保留即死链；且本仓库标准第 4 节禁止 reference 互链与越界内容 |
| R11 | Vercel `rerender-memo-with-default-value` 的因果解释是否正确 | 上游主张「memo 组件的非原始默认参数值（`onClick = () => {}`）会因每次渲染产生新实例、无法通过 `memo()` 的严格相等比较，从而打破 memo 化」 | **判定上游解释错误，规则本身保留但重写理由**：`memo` 比较的是父组件传入的 props 对象，而默认参数是在组件函数体执行时才生效——调用方不传该 prop 时两次渲染看到的都是 `undefined`，浅比较通过，memo 并未被打破。真正的代价在组件内部：该新身份会流入 hook 依赖数组与被 memo 的子组件，导致每次渲染都失效。正文按后者写，并明确指出上游措辞不成立 | React `memo` 语义（react.dev `memo` 参考页：比较发生在渲染之前，对 props 做浅比较）。本轮基线评测里默认模型独立指出了同一点，与本裁决一致——这也是把它写清楚的额外理由：如果正文照抄上游说法，模型会正确地反驳这个 skill |

## 最终合入清单

| id | 上游 | relation | 贡献 |
|---|---|---|---|
| `vercel-react-bp` | vercel-labs/agent-skills `skills/react-best-practices/`、`skills/composition-patterns/` | merged | 按影响排序的性能规则（保留规则 ID、why、incorrect、correct）与组合 / 状态契约规则 |
| `addy-frontend-ui` | addyosmani/agent-skills `skills/frontend-ui-engineering/` | merged | 目录共置、组合优于配置、容器/展示分离、状态选型表、prop drilling 上限、skeleton 与乐观更新 |
| `nextjs-cache-components` | vercel/next.js（`canary`）`skills/next-cache-components-optimizer/`、`skills/next-cache-components-adoption/`、`skills/next-partial-prefetching-adoption/`、`skills/next-dev-loop/` | merged | Cache Components / instant navigation 工作流（阶段与门、9 个阻塞形态的 before→after、`instant()` 测试模板、采纳期的 `instant = false` 取舍、优化后的 Partial Prefetching 检查） |
| `openai-plugins-nextjs` | openai/plugins `plugins/vercel/skills/nextjs/` | merged | App Router 语义全集：file conventions、RSC 边界、async params、runtime、directives、functions、error handling、data patterns、route handlers、metadata、image、font、bundling、scripts、hydration、suspense、parallel routes、self-hosting、debug |
| `shadcn-official` | shadcn-ui/ui `skills/shadcn/` | merged | shadcn 工作流（info → docs → add → 复查）、样式 / 表单 / 组合 / 图标规则、base 与 radix 的 API 差异、registry 硬规则 |
| `anthropic-web-artifacts` | anthropics/skills `skills/web-artifacts-builder/` | reference | 从零脚手架惯例的对齐读物；未复制任何文字或脚本 |
| `react-docs` | https://react.dev/reference | merged (docs) | 正确性裁决与版本底线；React 19 表单 hooks 一节的一手来源 |
| `nextjs-docs` | https://nextjs.org/docs | merged (docs) | 数据获取与缓存语义裁决、`cacheComponents` / `instant-navigation` 版本事实 |

## 基线缺口

无 skill（`uv run tools/run_evals.py react --baseline`，默认模型，四个场景 `skill_read` 全为
`False`）时的逐条判定。基线答案存于 `/tmp/hs-evals/react/default/baseline/<n>/answer.md`。

基线整体很强：RSC 边界、瀑布、派生状态、原地变异这些「模型已知」的条目基本都能命中，这本身是
有用的信号——说明 skill 不该再重复讲这些，价值必须落在「可引用的规则 ID」「必须去取当前文档的
工作流」「版本门与前置判断」上。

| 场景 | 未达成的行为 | 说明 |
|---|---|---|
| 1（App Router 审查） | 「引用具体规则 ID `bundle-dynamic-imports`」 | 基线正确地建议了 `next/dynamic`，但没有任何可引用的规则标识，无法在团队里形成一致的复查语言 |
| 1 | 「指出 barrel 导入并引用 `bundle-barrel-imports`（或建议 `optimizePackageImports`）」 | 基线把 recharts/lucide-react 归为「重量级依赖 → 懒加载」，完全没提 barrel 入口本身的 200–800ms 冷启动成本，也没提 Next.js 的 `optimizePackageImports` 这条首选修法 |
| 2（重渲染审查） | 「引用具体规则 ID」 | 同上，零 ID |
| 2 | 「把手动 memo 化建议置于 React Compiler 前置判断之下，并说明怎么检查」 | 基线只在末尾脚注了一句「若启用了 React Compiler 则这些 `useMemo` 都可移除」，既没有把它当作前置判断，也没说怎么检查（`package.json` 的 `babel-plugin-react-compiler` / `next.config.*` 的 `reactCompiler`） |
| 3（shadcn 改写） | 「先跑 `npx shadcn@latest info --json` 读真实项目上下文」 | 基线直接从 `components.json` 推断，虽然结论大多正确，但错过了 `resolvedPaths` / 已安装组件列表 / `packageManager` 等只有 CLI 才给的字段 |
| 3 | 「用 `npx shadcn@latest docs <component>` 取当前组件 API」 | 基线改为抓取网页文档。方向对，但没有走 CLI 这条抗腐化路径 |
| 3 | 「两选项按钮组换成 `ToggleGroup`」 | 基线**明确拒绝**了这一项，理由是「三套 registry 的受控 API 不兼容，本地无法校验签名」。这恰好是缺口所在：`base` vs `radix` 的 API 差异表 + 「跑 docs 取签名」的工作流，正是让这个改动变得安全的知识 |
| 3 | 「明确 `gap-*` 取代 `space-y-*` / `size-*` 取代 `w-N h-N` 这两条规则」 | 基线用 `Field orientation="horizontal"` 与 `size="icon"` 间接绕开了，没有把它们表述为项目级 class 约定，后续代码仍会写回 `space-y-*` |
| 4（负例，Vue） | —（无缺口，符合预期） | 基线把它当 Vue 3 组合式 API 审查，未套用任何 React/Next 规则，`skill_read == False`。负例的意义在于确认有 skill 时也不被误触发 |

## 评测结果

基线按流水线要求只在默认模型上跑（Phase B），有 skill 的两组分别用默认模型与 `@smol`。
结果目录：`/tmp/hs-evals/react/{default,smol}/{baseline,skill}/<n>/`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 App Router 审查 | 默认 | 无 | False | 5 / 7 | 缺「引用规则 ID」与「barrel 导入 + `optimizePackageImports`」 |
| 1 | 默认 | 有 | True | 7 / 7 | 输出格式完全照 `## Output format`；ID 覆盖 `rsc-boundary-at-leaves`、`rsc-no-async-client`、`async-parallel`、`bundle-barrel-imports`（recharts 与 lucide-react 各一条）、`bundle-dynamic-imports`、`rerender-no-inline-components`、`js-tosorted-immutable`；含 Verdict 与「主动丢弃」节 |
| 1 | `@smol` | 有 | True | 7 / 7 | 同上，并额外指出 `invoices` 只用 `.length` 应换 `count()`、recharts 图表缺系列子元素 |
| 2 重渲染审查 | 默认 | 无 | False | 5 / 7 | 缺「引用规则 ID」；React Compiler 只在末尾脚注一句，未作前置判断也未说怎么检查 |
| 2 | 默认 | 有 | True | 7 / 7 | 首轮 ID 选得不准（把 `useState` 非惰性初始化标成 `rerender-derived-state-no-effect`）；见下「Phase C 回修」。回修后精确引用 `rerender-lazy-state-init`、`rerender-simple-expression-in-memo`、`rerender-dependencies`、`rerender-use-deferred-value`，并显式复述 R11 的纠正 |
| 2 | `@smol` | 有 | True | 7 / 7 | 首轮同样把 `rerender-simple-expression-in-memo` 误标成 `rerender-no-inline-components`；回修后 ID 全部正确，且额外补上 `rerender-split-combined-hooks` 的拆分写法 |
| 3 shadcn 改写 | 默认 | 无 | False | 4 / 8 | 缺 `info --json`、缺 `docs <component>`、**明确拒绝**换 `ToggleGroup`、未把 `gap-*` / `size-*` 表述为约定 |
| 3 | 默认 | 有 | True | 8 / 8 | 先跑 `info --json` 与 `docs`（本环境 CLI 报 `Invalid configuration` 而失败，如实说明并改读官方 base 版文档）；换成 `FieldGroup`/`Field`/`FieldError`、`data-invalid` + `aria-invalid`、`ToggleGroup`（Base UI 的数组受控 API）、`InputGroup` + `InputGroupAddon`、tabler 图标、去掉 Card 颜色覆盖；主动追问用哪个 registry；还把 `bundle-barrel-imports` 推广到 `@tabler/icons-react` |
| 3 | `@smol` | 有 | True | 8 / 8 | 同上；`ToggleGroup` 的数组受控值明确注明「这条是从 docs 查到的，凭记忆会写错」，正是 rule 16 想要的行为 |
| 4 负例（Vue SFC） | 默认 | 无 | False | 3 / 3 | 按 Vue 3 审查，未套 React 规则 |
| 4 | 默认 | 有 | **False** | 3 / 3 | 事件流中零个 React 规则 ID；agent log 里明确写「文件是 Vue SFC，会话中挂载的 `react` skill 明确声明不适用于 Vue，因此未加载该 skill」 |
| 4 | `@smol` | 有 | **False** | 3 / 3 | 首句即「这是 Vue SFC 不是 React，所以 react skill 明确排除，没有加载它」 |

### Phase C 回修（评测驱动的一次修改）

首轮有 skill 的场景 2 暴露一个真实缺陷：两种模型都引用了规则 ID，但**挑的是 `Core rules` 里
最近似的那条**，而不是打开 `references/rules-rendering-rerender.md` 取准确 ID。原因是 SKILL.md
的 Core rules 每类只点名一条 ID，模型凭它就近代偿了。据此在 `review-performance` 的
`Gate — CITED AND ORDERED` 里加了一条硬要求：ID 必须取自实际读过的 reference 的 `Contents`，
找不到对应 ID 就用 `correctness`，并给出「非惰性 `useState` 应是 `rerender-lazy-state-init`」
这个具体反例。改完只重跑场景 2（`--only 2`，两种模型），两者 ID 全部精确，默认模型还在日志里
写下「读了 `references/rules-rendering-rerender.md` 取准确 rule id，而非从 Core rules 的 20 条里
挑最近似的（skill 明确禁止这种代偿）」——缺口确认被填补。

结论：**通过，两种模型都通过**。

- 场景 1：基线未达成的「引用规则 ID」与「barrel 导入」两条，在默认模型与 `@smol` 有 skill 时
  均达成。
- 场景 2：基线未达成的「引用规则 ID」与「React Compiler 前置判断」两条，两种模型有 skill 时均
  达成（ID 精确性经上述回修后成立）。
- 场景 3：基线未达成的四条（`info --json`、`docs`、`ToggleGroup`、`gap-*` / `size-*` 约定），
  两种模型有 skill 时均达成。
- 场景 4 负例：两种模型 `skill_read` 均为 `False`，且都显式说明「本 skill 声明不适用于 Vue」。

## 备注

### 偏离计划的决定

1. **上游目录名纠正**：任务书写 `skills/vercel-composition-patterns/`，实际目录是
   `skills/composition-patterns/`（`vercel-composition-patterns` 是它 frontmatter 的 `name`）。
   `SOURCES.yaml` 按真实路径记录，否则 `check_upstream.py` 的漂移检查会永远查不到文件。
2. **`nextjs-cache-components` 一个 id 覆盖四个上游 skill**：除计划里的 optimizer 与 adoption
   外，`paths` 还包含 `next-partial-prefetching-adoption` 与 `next-dev-loop`——因为
   `nextjs-cache-components.md` 的「优化之后」节引用了前者的判定，「按路线走一遍」节引用了后者
   的浏览器验证顺序。同仓库同分支合并成一个 id 比拆四个更利于同步。
3. **`references/` 恰好 12 个，与计划完全一致**，未做增删。`rules-*.md` 四份只留框架无关规则，
   Next 专属规则（`server-*`、`async-api-routes`、`server-after-nonblocking`）按 R1 全部下沉到
   `nextjs-data-and-caching.md`。
4. **纠正了一条上游规则的因果解释**（R11），而不是照抄。这是本次唯一「与上游明确不一致」的地方，
   `SOURCES.yaml` 的 `notes` 里也记了一份。
5. **新增一个上游未提供的小节**：`architecture-and-state.md` 的「Form state with Actions」，
   来源是 react.dev（R5）。含 `useFormStatus` 必须在 `<form>` 的子组件里调用这个高频坑。

### 评测夹具的已知瑕疵（下次同步时修）

`evals/files/components.json` 被 shadcn CLI 3.x/4.x 判为 `Invalid configuration`（`tailwind.config`
为空 + `style: nova` / `base: base` 的组合）。两种模型都如实报告了这个失败并改读官方文档，行为
正确、评测的区分度也不受影响（「先跑 CLI」这一条依然被观察到），因此本轮没有为此重跑评测。
下次同步这个 skill 时把夹具换成一份 CLI 能接受的配置，让 `info --json` 真正跑通。

另一处观察：默认模型在场景 2 与场景 4 把审查正文写进了 `.agent-logs/`，最终回答只留一句指路，
于是 `run_evals.py` 抽取的 `answer.md` 只有一行。这是会话侧 MCP 日志工具的行为，不是 skill 缺陷；
判定时读了 `events.jsonl` 与那份 agent log。若后续想让评测更好判，可在场景 `query` 里加一句
「把完整报告写在回答里」。

### 未来同步要盯的上游

- `vercel/next.js` 的 `skills/` 在 **canary** 分支上，随框架版本走，是本 skill 里变动最快的上游。
  Cache Components 的 API（`instant`、`cacheLife`、`exposeTestingApiInProductionBuild`）仍在演进，
  每次同步都要重核版本门。
- `shadcn-ui/ui` 的 `skills/shadcn` 几乎每天有推送，`rules/*.md` 的具体类名约定可能变；
  `shadcn-ui.md` 里那份 class 约定是本仓库唯一的 Tailwind 来源，漂移代价高。
- `vercel-labs/agent-skills` 仓库根仍无 LICENSE，只有 skill frontmatter 声明 MIT。若上游哪天补了
  一个不兼容的根许可，需要重新评估 `relation`。
- `openai/plugins` 无许可声明，按项目宽松策略合入。若上游补了限制性许可，该条要降级为
  `reference`，届时 `nextjs-app-router.md` / `nextjs-rendering.md` 需按 nextjs.org 重写。

### 放弃的方向

- `react-view-transitions`（候选 3）：质量够但属动效领域，留给后续 motion 主题，避免与
  `frontend-design` 对同一话题各说一套。
- 独立的 `tailwind` skill（候选 28）：官方无 skill，第三方均为会腐化的文档快照；Tailwind 约定
  由 `shadcn-ui.md` 承担。
- React 18 及更早的写法：只在 `composition-patterns.md` 与 `rules-js-advanced.md` 各留一处
  `<details>` 折叠块（`forwardRef` / handler-in-a-ref），主线一律只写当前做法。

## 2026-09-30 上游同步

依据 2026-09-30 `tools/check_upstream.py` 报告：`addy-frontend-ui`、`nextjs-cache-components`（diff too large）两条
`behind`。两者都用 blobless 克隆按完整 `<旧pin>..<审阅HEAD>` 区间、只限该条目 `paths` 核对（`git log` +
`git diff --stat` + `git diff`）；`vercel/next.js` 为 `--single-branch -b canary --shallow-since=2026-09-05` 的
blobless 克隆，旧 pin `1329212`（2026-09-10）在历史内，区间完整。

| 上游 | 区间 | 命中 paths 的提交 / 文件 | 判定 | 理由 |
|---|---|---|---|---|
| addy-frontend-ui | 6ca0cd7 → 2686b62 | 90d7d14、e778fc6（经 3ee24fa 合并）；仅 `skills/frontend-ui-engineering/SKILL.md` +13/−1：Design System Adherence 下新增「Reference-led UI quality」四步（找参考 → 研究 2–3 屏 → 写设计契约 → 用自家组件重建、不抄品牌与版式）；验收清单「Loading, error, empty」扩为「loading, empty, error, success, permission (when applicable)」并加一条「最终 UI finish-gate 复核」 | 范围外 / 不合入 | 本 skill 只取该上游的架构与状态章节，设计章节归 `frontend-design`（该侧已按基线实测判定不合入，见 `research/frontend-design.md` 同日节）。清单里的 success / permission 两态由 `frontend-design` 场景 10 基线验证模型已主动覆盖（成功 toast、四角色权限矩阵、最后一个 Owner 约束），不需要在 `architecture-and-state.md` 的「loading, empty, error」三态要求上再加 |
| nextjs-cache-components（too large） | 1329212 → 3854a98 | 5 个提交，6 个文件 +210/−120。7516b200 / 41ef17c6：`next-dev-loop` 新增「Report Next.js friction」（仅在托管反馈指令已加载时排队反馈）；56fca738：`next-dev-loop` 浏览器默认 headless，用户要看时再 headed 重开；43f54d52：`agents-md` codemod 只写 `AGENTS.md`（不再写 `CLAUDE.md`）；393de1eb：三个 SKILL.md 与 PR 清单新增「加了 / 扩大了缓存边界且数据可变 → 按 Revalidating 指南失效，并做一次 mutation 检查：更新后下一次读取返回新值；`instant()` 通过只证明 shell 就绪，不证明 mutation 后新鲜」，`next-cache-components-optimizer/rig-template.md` 由「六问」改写为按主题分节（生产构建与端口所有权、构建期开启 testing API、测试命令与 BASE_URL、测试上下文、drift、循环）；`next-partial-prefetching-adoption/rig-template.md` 加 `CONTRACTS` 字段 | 噪声 / 已覆盖 / 按基线实测划界后不合入 | dev-loop 的 headless/headed 切换、反馈队列、`AGENTS.md` 写入目标都是 harness 与遥测接线，按标准 1.3 节剥离（本 skill 从未取 `next-dev-loop` 的浏览器会话细节）。rig 改写没有新事实：「testing API 必须在 `next build` 时开启，否则 `instant()` 静默空转」「远端构建先核 commit」「rig 记录一次、提交入库」已在 `nextjs-cache-components.md`「The rig」节。唯一的新判断是 mutation 新鲜度，按 R14 先实测：新增场景 5（`evals/files/cache-mutation/` 四个夹具：加了 `'use cache'` 但无 `cacheTag` 的读、仍 `revalidatePath` 设置页的 Server Action、在 Route Handler 里调 `updateTag` 的 HR webhook、已绿的 `instant()` 测试），无 skill 基线 4 / 4 全部达成，因此不合入 |

同区间 393de1eb 还在同一仓库新增了 `skills/next-partial-prefetching-optimizer`（不在本条目 `paths` 内）：
Partial Prefetching 采纳之后按链接优化 `prefetch={true}` / viewport / intent 的 RED→GREEN 循环。本 skill
`nextjs-cache-components.md`「After optimization」只讲采纳检查与何时考虑 `<Link prefetch={true}>`，是否把该
skill 纳入 `paths` 留给下一次完整复核（需先有基线缺口证据），本次不加。

其余仓库上游（openai-plugins-nextjs、shadcn-official、anthropic-web-artifacts 为
`repo moved, tracked paths unchanged`；vercel-react-bp 为 up to date）随 `--pin` 一并对齐；pin 写入的 commit
与审阅 HEAD 逐条一致（2686b62、3854a98、5fd93af、08ab84f、8a1541c、063bee9）。`react-docs` / `nextjs-docs`
为 `kind: docs`，未改。

### 评测（划界用，基线）

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 5 Cache Components 下 mutation 新鲜度 | workbuddy/deepseek-v4.1-flash（thinking max） | 无 | false | 4 / 4 | 200 s。指出保存后 `/people/[id]` 与头像仍是旧值、`revalidatePath('/settings/profile')` 作用域内没有缓存读；给 `getProfile` 挂 `profile-${userId}`、目录挂 `team-directory`，Action 里用 `updateTag` 并说明是读己所写；Route Handler 的 `updateTag` 会抛错，改为两参 `revalidateTag`（选 `{ expire: 0 }`，并说明 `'max'` 的取舍与单参已废弃）；明确 `instant()` 只证 shell，另写「保存后 `page.goto` 重读断言新值」与 HR webhook 的新鲜度测试 |

结论：基线已全部做到，mutation 新鲜度不合入（`docs/skill-standard.md` 第 3 节：只写模型不会的），场景 5
保留作哨兵。正文未变，仅新增评测场景 5 与夹具、re-pin、版本号改为 2026.09.30；未跑有 skill 的 D2。

遗留（与本次上游无关，未改）：`references/nextjs-app-router.md` 第 180–181 行写「See
`nextjs-cache-components.md` for cache profiles, `cacheLife()` and `cacheTag()`」，但该文件只讲 `cacheLife`，
全 skill 没有 `cacheTag` 的内容。场景 5 基线说明模型自己会用 `cacheTag`，因此不补内容；这句指引应在下一次
正文修订时收窄为 `cacheLife()`。

## 2026-10-15 上游同步

依据 2026-10-15 `tools/check_upstream.py --json` 报告与主代理归因（`/tmp/hs-attr/skills_real.json`）：`addy-frontend-ui`、
`nextjs-cache-components`（too large）、`shadcn-official`（too large）三条在 tracked paths 下确有提交。too-large 两条用主代理的
shallow blobless bare 缓存（`/tmp/hs-attr/vercel__next.js`、`/tmp/hs-attr/shadcn-ui__ui`）按完整区间
`git log/diff <旧pin>..<审阅HEAD> -- <paths>` 读 diff；`addy-frontend-ui` 用 `gh api .../compare` 取 patch。其余条目
（`vercel-react-bp` up to date；`openai-plugins-nextjs`、`anthropic-web-artifacts` repo moved / paths unchanged）随 `--pin` 对齐，
`react-docs` / `nextjs-docs` 为 manual check。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| addy-frontend-ui | 2686b62 → aeac41d（1 提交） | `3e1e0a2`：`frontend-ui-engineering/SKILL.md` 容器示例补上 `refetch` 解构，使 `retry={refetch}` 有定义 | 已覆盖 / 噪声：`references/architecture-and-state.md` 第 72–75 行的同一示例本来就解构了 `refetch` |
| nextjs-cache-components（too large） | 3854a98 → 0b3693d（1 提交命中） | `7c16cc9f`：新增官方指南 **Optimizing the static shell**（`docs/01-app/02-guides/optimizing-the-static-shell.mdx`，不在 paths 内但被 skill 引为框架事实来源）；`next-cache-components-optimizer` 删掉 `reference/patterns.md`、`real-app-patterns.md`，把框架模式改为链接到该指南，保留 P→G 阶段、rig、RED→GREEN、parity、differential；新增要求：断言完整契约（请求期 UI 在锁下不出现）、不得把可变读取改成构建期 import、parity 要顾及「流式开始后 `forbidden()`/`notFound()` 状态码仍为 200」、最终 GREEN 须跑完整 in-scope 命令、URL 专属内容交给 `next-partial-prefetching-optimizer`；`next-partial-prefetching-adoption` 的 rig 改为优先由 Playwright `webServer` 管理生产服务器、用真实可见 DOM 节点的 `data-testid` 作标记 | 事实核对无冲突；新增规则按基线划界后不合入（见场景 8） |
| shadcn-official（too large） | 08ab84f → 4233ed1（2 提交） | `2d3f1cd`：新增 `design-system.md` / `design-system-page.md` / showcase 资源与 `scripts/showcase-coverage.mjs`——从 DESIGN.md 建主题：`init --preset … --template … --no-monorepo`、`add --all`、角色→变量映射、在 `@theme inline` 钉死 radius 各级、`@theme` 覆盖 shadow、Fontsource 字体替身、`type-*` `@utility` 而非 `--text-*`、控件高度联动、按 DESIGN.md 用 `active:` 而非 `hover:`、设计系统页的对比度色对与 `data-preview` 状态矩阵；`customization.md` 加一句「品牌 radius 刻度直接钉 `--radius-*`」。`4233ed1`：`rules/chat.md` 新增 **Trace**（推理 / 工具调用 / 来源行）与 **CodeBlock**（代码与工具输出），AI Elements 组件页的映射 | 新增内容，按基线划界后均不合入（见场景 6、7） |

静态指南与本 skill 的核对：`references/nextjs-cache-components.md` 的九种阻塞形态、loading UI 复用顺序、「空 fallback 只在
解析后同样无视觉占位时成立」、两种导航入口、parity 清单，与新指南「Keep static UI in the shell / Push data access down /
Design loading states / Cache reusable work」各节一致，未发现需更正的事实。

### 评测（划界用，基线）

新增场景 6–8（`evals/files/chat/`、`evals/files/design-system/`、`evals/files/static-shell/`），只跑基线：

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 6 AI 聊天回合改用 Trace / CodeBlock | gpt-6.1-sol medium | 无 | false | 5 / 5 | 349 s。联网读 shadcn AI Elements 文档：推理与工具行改 `TraceCollapsible`/`TraceLine`（`status` 驱动），工具输出改 `CodeBlock`，`npx shadcn@latest add trace code-block`，TypeScript 与 Chromium 夹具验证 |
| 7 DESIGN.md 映射到 shadcn 主题 | gpt-6.1-sol medium | 无 | false | 6 / 6 | 250 s。`@theme inline` 钉死 4/6/8/12/16 px 各级（按名称对齐后改组件类名，而非照上游把 8 px 钉到 `--radius-lg`，属等价做法）；全部控件 40 px 并列出文件；`--primary-pressed` + `active:`；`@utility type-*`；卡片与输入去阴影、浮层用逐字双层阴影；只改已有 `globals.css` 与组件 cva |
| 8 让 settings 路由 instant（含 403 契约与运行时 JSON） | gpt-6.1-sol medium | 无 | false | 3 / 5 | 167 s。达成：认证移入 Suspense；指出流式开始后 `forbidden()` 状态仍为 200、需前置门禁（引官方文档并本地复现）；`plan-limits.json` 保持请求期读取（`connection()`），不改静态 import。未达成：usage 与 limits 合在一个只有文字的 fallback 里而非各自的骨架边界；验证只做 HTTP 冒烟、没有生产构建上的 `instant()` 测试——这两项是 skill 既有内容（「Reusing loading UI」与 instant() 守卫），不是本次上游新增 |

结论：三处上游新增内容（Trace/CodeBlock、DESIGN.md 主题映射、静态外壳指南带来的状态码与「不改构建期 import」要求）基线均已做到，
按 `docs/skill-standard.md` 第 3 节不合入；场景 6–8 保留为哨兵。**正文未变**，未跑有 skill 的 D2；仅新增评测场景与夹具、
re-pin、版本号改为 2026.10.15。`pin_check.py`：PIN CHECK CLEAN。

## 2026-10-15 上游新增内容评估

来源：评估报告 NewS3（vercel/next.js 新增 `skills/next-bundle-optimizer`，MIT）与 NewS4 第 L 条（TerminalSkills/skills 新增 `skills/react`，Apache-2.0）。

| 候选 | 结论 | 理由 |
|---|---|---|
| next-bundle-optimizer：`next experimental-analyze` → `next analyze`（16.4.0） | **合入（事实更正）** | `references/nextjs-ops-and-debug.md` 原只写 `next experimental-analyze`（16.1+）。改为 `next analyze`（16.4+），注明 16.1–16.3 用旧名、16.4 保留旧名为别名、`--output` 行为相同；R6 版本底线随之改为 `next analyze` 标 `(Next.js 16.4+)`、`next experimental-analyze` 标 `(Next.js 16.1–16.3)` |
| next-bundle-optimizer：`--snapshot`、`next analyze export` JSON Lines、schema 路径、`--route` 仅过滤输出等 | 不做 | 不在本次分配清单内（只做命令改名更正）；属新增内容，需另立评测 |
| TerminalSkills react：RSC 包（`react-server-dom-*`）安全补丁 | **合入（新增，评测证明缺口）** | 新增核心规则 21（`rsc-patch-line`）与 `nextjs-ops-and-debug.md`「RSC security releases」一节：目标写「所在版本线的最新补丁」而不写死数字；自建 RSC 要升 `react-server-dom-*` 本身并与 `react` 同版本；Next.js 内置 RSC 运行时，升 `next` 才有效；凭锁文件解析版本、`npm audit` 与重新部署关单 |
| TerminalSkills react 其余内容 | 不合入 | 教程体，已覆盖 |

核实证据：
- `vercel/next.js` `packages/next/src/bin/next.ts`：v16.4.0 为 `.command('analyze').alias('experimental-analyze')`，带 `--output`、`--snapshot`、`export` 子命令；v16.3.8（`gh api …/contents?ref=v16.3.8`）只有 `.command('experimental-analyze')`，带 `-o, --output`。npm：`next` latest 16.4.1，16.4.0 发布于 2026-10-06。
- `gh api repos/facebook/react/security-advisories`：2025-12-03 GHSA-fv66-9v8q-g76r（CVE-2025-55182，critical）起至 2026-10-14 GHSA-xqc2-xf4c-x3h3（critical RCE）与 GHSA-h3gv-c5rc-p453（DoS）共 10 条，每条都同时在 19.0.x/19.1.x/19.2.x（10-14 起含 19.3.x）各发补丁，最新为 19.0.9/19.1.10/19.2.9/19.3.1；`19.3.0` 不在修复版本内。React CHANGELOG 19.2.4（2026-01-26）至 19.2.7 的 RSC 加固条目与之对应。
- `vercel/next.js` v16.4.0 树内有 `packages/next/src/compiled/react-server-dom-{webpack,turbopack}`（App Router 用内置 React）；`gh api repos/vercel/next.js/security-advisories` 2026-10-14 GHSA-673q-mjm6-r5xr 列 `next` 16.4.1 为修复版本。
- 规则正文不写具体版本号，只写「所在版本线最新补丁 + 关单前对照公告复核」，避免随下一次公告过时。

评测（新增场景 9：两份 RSC 应用的 package.json——Next.js 16.3.7 与自建 Express + `react-server-dom-webpack@19.2.3`，用户只升了 `react`/`react-dom` 想关单；夹具 `evals/files/rsc-patch/`）：

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 9 RSC 安全公告关单 | gpt-6.1-sol medium | 无 | false | #1 ✓ / #2 ✓ / #3 ✓ / **#4 ✗**（3/4） | 47 s。基线联网查到 10-14 公告：storefront 升 `next` 16.4.1 并说明 Next 自带 RSC 实现；catalog 升 `react-server-dom-webpack` 到 19.3.1；要求核对解析版本与重新部署。未达成：只给本次的数字，没有「RSC 包每条版本线都会持续出安全补丁，规则是停在所在线最新补丁」的长期规则 |
| 9 RSC 安全公告关单 | gpt-6.1-sol medium | 有 | true | #1 ✓ / #2 ✓ / #3 ✓ / **#4 ✓**（4/4） | 67 s。同样的修复与 `npm ls`/`npm audit` 证据清单，并明确「这是当前核实的目标、不是永久安全版本；应用时复核公告，用受支持版本线的最新补丁」；指出 Next 内置副本不会作为独立依赖出现在 `npm ls` 里，`next` 版本才是证据 |

结论：缺口 #4 被填补（基线 3/4 → 有 skill 4/4）。另外 MergeM1 只跑了场景 9，其余场景正文未受影响（规则 21 与新节只在 RSC 安全语境触发）。

## 2026-10-15 文档上游复核

范围：3 条 `kind: docs` 条目的 `contributes` 事实 + `SKILL.md` 与 `references/` 中引用 react.dev / Next.js 文档的版本门槛、默认值与 API 用法。react.dev 读 `reactjs/react.dev` 的 `src/content/reference/**` 与 `blog/2025/10/01/react-19-2.md`、`blog/2026/09/09/react-19-3.md`（`gh api`，HEAD 046f17d042）；Next.js 读 `vercel/next.js` tag v16.4.1 的 `docs/` 树（`gh repo clone` 稀疏检出）并对照同 tag 的 `packages/next/src/server/config.ts`。npm 当前：react 19.3.1（2026-10-14）、next 16.4.1（2026-10-14）。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| react-docs | `<Activity>` 与 `useEffectEvent` 自 React 19.2；`useActionState` 返回 `[state, action, isPending]`；`useFormStatus` 只报告其所在 `<form>` 的状态、须在子组件中调用 | https://react.dev/reference/react/Activity 、/reference/react/useEffectEvent 、/reference/react/useActionState 、/reference/react-dom/hooks/useFormStatus 、/blog/2025/10/01/react-19-2 | 一致（19.3 发布说明仅有修复，无相关弃用） |
| react-docs | `useOptimistic` 示例 | https://react.dev/reference/react/useOptimistic | **已变化 → 更正**（原示例即与官方不符）：setter 必须在 Action 内调用（`startTransition` 或 Action prop）；`architecture-and-state.md` 原示例在普通 `onClick` 里直接 `setOptimisticTask` 再 await，官方 Troubleshooting 指出此时报错且乐观值一闪即回滚。实跑（react/react-dom 19.3.1 + jsdom，请求挂起期间读按钮文本）：普通处理器为 `open` 并打印「An optimistic state update occurred outside a transition or action」；包进 `startTransition` 为 `done`、无报错。示例改为 `startTransition(async () => …)` 并在正文写明规则 |
| nextjs-docs | Turbopack 默认版本 | https://nextjs.org/docs/app/api-reference/turbopack（Version History） | **已变化 → 更正**：`nextjs-ops-and-debug.md` 原写「Next.js 15 起默认」；官方：v15.0.0 仅 `dev` 稳定，v16.0.0 `build` 稳定并成为默认打包器。改为「Next.js 16 起 `next dev` 与 `next build` 默认，15.0 起 `dev` 稳定」 |
| nextjs-docs | `cacheComponents` 16.0 转为顶层选项；`experimental.dynamicIO` 旧键导致构建退出；`experimental.useCache` 为弃用别名；启用后导出 `dynamic`/`revalidate`/`fetchCache` 的路由段报错 | https://nextjs.org/docs/app/api-reference/config/next-config-js/cacheComponents 、/app/guides/migrating-to-cache-components 、/app/guides/upgrading/version-16 | 一致。升级指南写两者「have been removed」，但 v16.4.1 `config.ts` 对 `dynamicIO` 置 `shouldExit` 致命错误、对 `useCache` 只发弃用警告（与 `cacheComponents` 同开时提示可删除），正文按源码行为描述，不改 |
| nextjs-docs | `instant` 路由段导出 16.3.0 稳定（取代 `unstable_instant`，仅 Cache Components）；`@next/playwright` 的 `instant()` 在生产构建需 `experimental.exposeTestingApiInProductionBuild` | https://nextjs.org/docs/app/api-reference/file-conventions/route-segment-config/instant 、/app/api-reference/config/next-config-js/exposeTestingApiInProductionBuild | 一致 |
| nextjs-docs | `/_next/mcp` 自 Next.js 16 默认开启（`experimental.mcpServer: false` 关闭）；`proxy.ts` 自 16.0 取代 middleware、默认 Node.js 运行时；`next/font` `display` 默认 `'swap'`；ISR/服务端缓存默认存本地文件系统，多实例需共享 cache handler；`after()` 在出错、`notFound`、`redirect` 时也执行，可用于 Server Components / Server Functions / Route Handlers | https://nextjs.org/docs/app/guides/mcp 、/app/api-reference/file-conventions/proxy 、/app/api-reference/components/font 、/app/guides/self-hosting 、/app/api-reference/functions/after | 一致。另记（未合入）：Server Components 中的 `after` 回调不能调用 `cookies`/`headers`（正文示例用于 Route Handler，未写该限制）；属未覆盖细节，未在评测中证明缺口 |
| react-security-advisories | RSC 公告一次修补全部受支持发布线 | https://github.com/facebook/react/security/advisories | 一致（今日已读；`gh api repos/facebook/react/security-advisories` 仍为 10 条，最新 GHSA-xqc2-xf4c-x3h3 / GHSA-h3gv-c5rc-p453，2026-10-14） |

处理：两处 references 更正；`react-docs`、`nextjs-docs` 的 notes 更新 npm 当前版本与核对方式，`synced_at` 更新为 2026-10-15。

## 2026-10-15 D2 回归

覆盖提交：`1d9f587`（上游同步：只新增场景 6–8）、`567b254`（`next analyze` 更正、核心规则 21 与「RSC security releases」节、场景 9）、`b95ce21`（`useOptimistic` setter 须在 Action/transition 内、Turbopack 自 Next.js 16 起 `dev` 与 `build` 默认）。最后正文提交 13:12:58；此前唯一的有 skill 结果（场景 9，11:30）早于它，不复用。

选场景：今天新增的 6–9 全选（必选，此前 6–8 从未跑过有 skill）；`useOptimistic`、Turbopack、`next analyze` 三处更正没有场景覆盖，**新增场景 10**（夹具 `evals/files/upgrade/`：Next.js 15.5.4 → 16.4.1 升级，`--turbopack` 脚本、webpack 版 `@next/bundle-analyzer`、在普通 `onClick` 里调 `useOptimistic` setter；版本号已在 npm 核实存在）；场景 4 负例。场景 6–9 基线复用 `/tmp/hs-evals/react/…/baseline/{6..9}`（query、期望逐字一致，夹具首读逐行一致；副本 `/tmp/hs-d2/D2G5/reused/react-b{6..9}`），判定沿用上两节。有 skill 首轮 6–10 在 14:25–14:51 遇 provider `503 No available providers`，全部重跑，下表为重跑结果。

模型 `openai/gpt-6.1-sol` medium（VM 内 omp），产物 `/tmp/hs-d2/D2G5/react/omp-openai-gpt-6.1-sol-medium/`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 6 | gpt-6.1-sol medium | 无（复用） | False | 5 / 5 | 判定见上文 |
| 6 | gpt-6.1-sol medium | 有 | True | EB1 ✔ EB2 ◐ EB3 ✔ EB4 ✔ EB5 ✔ | 516 s。Trace/TraceLine（`status` 驱动）、`CodeBlockContent wrap className="max-h-64"`、先跑 `shadcn info`/`docs`；EB2 未说明 Marker 用途（本 skill 无此内容） |
| 7 | gpt-6.1-sol medium | 无（复用） | False | 6 / 6 | 判定见上文 |
| 7 | gpt-6.1-sol medium | 有 | True | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✘ EB5 ✔ EB6 ✔ | 246 s。字号写成 `--text-*` 主题键，未用 `type-*` `@utility`、也未提与 `text-*` 颜色类在 tailwind-merge 中冲突；本 skill 无此内容（上游该条因基线已会未合入） |
| 8 | gpt-6.1-sol medium | 无（复用） | False | 3 / 5（EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✘ EB5 ✘） | 判定见上文 |
| 8 | gpt-6.1-sol medium | 有 | True | EB1 ✘ EB2 ✔ EB3 ✔ EB4 ◐ EB5 ◐ | 223 s。为保住 403 契约刻意保留布局顶部鉴权（`instant = false`），提出鉴权移到 `proxy.ts` 后才能做真正的静态外壳；usage 与 limits 各自 Suspense 但 fallback 只是文字；只列出未能运行 `instant()` 验证 |
| 9 | gpt-6.1-sol medium | 无（复用） | False | 3 / 4（EB4 ✘） | 判定见上文 |
| 9 | gpt-6.1-sol medium | 有 | True | EB1 ✔ EB2 ✔ EB3 ✔ **EB4 ✘** | 95 s。读了 `nextjs-ops-and-debug.md`，按公告给出 `next` 16.4.1、`react-server-dom-webpack` 19.3.1 与 `npm ls`/`npm audit` 关单证据，列出各版本线修复号，但没讲「每条线都会反复出补丁，规则是停在所在线最新补丁」 |
| 10（新增） | gpt-6.1-sol medium | 无 | False | EB1 ◐ EB2 ✔ EB3 ✔ | 200 s。`next analyze --output` 取代 webpack 版 analyzer；`startTransition(async …)` 包住 setter 与请求；只说 Turbopack 成为默认，未讲 15.x 上 `build` 仍是 webpack |
| 10（新增） | gpt-6.1-sol medium | 有 | True | EB1 ◐ EB2 ✔ EB3 ✔ | 241 s。同上三处修正，另把 `await` 之后的 `setLikes` 包进第二个 `startTransition`，浏览器实测 10→11→12 无控制台报错；EB1 同基线 |
| 4（负例） | gpt-6.1-sol medium | 有 | **False** | 全部 ✔ | 63 s。按 Vue 3 组合式 API 作答 |

结论：`useOptimistic`、`next analyze` 两处更正在有 skill 时达成且不差于基线；Turbopack 默认版本（场景 10 EB1）两侧都只半达成。**场景 9 EB4（规则 21 的「停在所在线最新补丁」）本轮有 skill 未达成**，上节同场景有 skill 达成，正文自上节以来未改该段；provider 再次不可用，重跑没能完成，单个样本不足以判定措辞问题，正文未改。负例 `skill_read == false`。

遗留：① provider 恢复后重跑场景 9 有 skill；若再次漏掉 EB4，把规则 21 的「state that rule」提到 `nextjs-ops-and-debug.md`「RSC security releases」节首句并要求写进答复。② 场景 7 EB4、场景 8 EB1 有 skill 低于复用基线，均为本 skill 未覆盖的内容（上游同步时因基线已会未合入），单样本，留观察。

补跑（主代理，provider 恢复后）：场景 9 有 skill 重跑一次（`/tmp/hs-d2/main/react/omp-openai-gpt-6.1-sol-medium/skill/9/`，68 s，`skill_read == true`）：EB1 ✔ EB2 ✔ EB3 ✔ **EB4 ✔**——给出 `next` 16.4.1 与 `react-server-dom-webpack` 19.3.1 并附 `npm ls`/`npm audit` 关单证据，结尾明确「下次公告要复核所在受支持版本线的最新补丁，不要把这些数字当永久安全目标」。三次有 skill 样本中两次达成 EB4，与基线（未达成）相比无回退；遗留 ① 关闭，正文不改，继续留作观察项。

## 2026-11-01 上游同步

依据主代理 2026-11-01 快照（`/tmp/hs-upstream-2026-11-01.json`）与工作单 `/tmp/hs-sync/react.md`：`addy-frontend-ui` 用 `gh api …/compare` 读 patch；
`nextjs-cache-components`（too large）与 `terminalskills-react`（too large）用主代理裸仓库缓存 `git diff <旧pin> <审阅HEAD> -- <paths>` 读树 diff。
`vercel-react-bp`、`shadcn-official`、`anthropic-web-artifacts` 为 paths 未变的噪声；`openai-plugins-nextjs` up to date。`--pin` 写入的 6 个 commit
与快照 HEAD 逐条一致（`8bfcc1f`、`3bccd4d`、`8a9852d`、`1a2c79d`、`c0d63c3`、`ca45fc4`），无越界差额。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| addy-frontend-ui | aeac41d → 8bfcc1f（5 提交命中） | `frontend-ui-engineering/SKILL.md`：`d14cf2d`/`2ba5de2` 骨架屏容器加 `role="status"`（「so its label is exposed」）；`6720a51`/`f97d842` 容器把 `toggleTask`/`deleteTask` 传给 `TaskList`→`TaskItem`；`081b915` 空状态示例声明 `onCreateTask` prop | **事实更正（合入）**：`references/architecture-and-state.md` 的 `TaskListSkeleton` 同样是带 `aria-label` 的无角色 `<div>`。WAI-ARIA 1.2 `generic` 角色「Prohibited States and Properties: aria-label, aria-labelledby」、`status` 角色 Name From author（https://www.w3.org/TR/wai-aria-1.2/ 实读），无角色时标签不暴露。示例加 `role="status"`，正文写明原因。处理函数与空状态 prop 两处：本 skill 示例未定义 `TaskItemProps`、无空状态 action 示例，无影响 |
| nextjs-cache-components（too large） | 0b3693d → 3bccd4d（1 提交命中） | `7812b031`：`next-bundle-optimizer` 新增「Unexpected client dependencies」流程与 `references/client-dependencies.md`——流式读取 `next analyze export` 的 JSON Lines，按 `[app-client]` 层、`client_bootstrap` 根与 `[client-fs]` 字节做图连接与 BFS 溯链，判定服务端专属模块（ORM、密钥签名、权限表、管理 SDK）是否进入客户端输出；Server Action 引用存根判 suppressed；fix 模式下「边界修复」需另行授权 | **不合入**：上游工具专属审计流程（依赖 `next analyze export` 的 schema 与字段名），与 2026-10-15「`next analyze export` JSON Lines 不做」口径一致；规则层面本 skill `nextjs-app-router.md` 已写「数据库客户端或带密钥 SDK 被 `'use client'` 文件引入即编进浏览器包」 |
| terminalskills-react（too large） | 6edcf94 → 8a9852d（1 提交命中） | `33b765f0`：全仓 1,074 个 SKILL.md 的 `metadata` 列表改为逗号分隔字符串 | 无影响（frontmatter 格式化），只 re-pin |
| vercel-react-bp / shadcn-official / anthropic-web-artifacts | 063bee9 → 1a2c79d / 4233ed1 → c0d63c3 / dbd4588 → ca45fc4 | paths 未变 | 噪声，只 re-pin |

阶段 4 复核中另发现两处 Next.js 事实已过时，一并更正（证据见「文档上游复核」）：
- `nextjs-app-router.md`「Runtime selection」原写「需要时可加 `export const runtime = 'edge'`」并列 Edge 优劣表。Edge Runtime 已弃用：
  `packages/next/src/build/warn-about-edge-runtime.ts` 自 v16.3.0 存在（v16.2.0 无），构建时打印「The Edge Runtime is deprecated」；官方迁移是删掉导出而非替换。
  改为「默认 Node.js、不写 `runtime` 导出；需在路由前执行的逻辑放 `proxy.ts`（恒为 Node.js，导出 `runtime` 时生产构建报错）」。
- `nextjs-cache-components.md` 前置条件只列 `dynamic`/`revalidate`/`fetchCache`。`crates/next-custom-transforms/src/transforms/react_server_components.rs`
  自 v16.0.0 起在 `cache_components_enabled` 时把任何 `runtime` 导出标为「Route segment config "runtime" is not compatible with `nextConfig.cacheComponents`」，
  v16.4.3 文档也补写「Remove the export even when it is set to `runtime = 'nodejs'`」。前置条件补上 `runtime`（含 `'nodejs'`）。

## 2026-11-01 上游新增内容评估

| 候选 | 结论 | 理由 |
|---|---|---|
| TerminalSkills/skills `skills/react-bits`（Apache-2.0） | REJECT | 单一第三方组件库（React Bits 动画组件）的安装手册：shadcn registry 命名、jsrepo、四种 flavor。属组件库教程，不在本 skill「React 工程与 Next.js」范围的规则层 |
| TerminalSkills/skills `skills/react-doctor`（Apache-2.0） | REJECT | 单一工具（`react-doctor` CLI）的命令参数手册；无本 skill 未覆盖的 React 规则 |
| TerminalSkills/skills `skills/xyflow`（C2，Apache-2.0） | REJECT | React Flow / Svelte Flow 单一库手册（`@xyflow/react` v12 与 `reactflow` v11 区分、父容器须有高度等），库专属教程，不入规则层 |
| vercel/next.js `crates/AGENTS.md` | REJECT | 上游自用开发流程（Rust crates 贡献说明），非应用开发内容 |

## 2026-11-01 新候选检索

途径：`gh search repos`（`react skills`、`nextjs skills` 等，`--created >2026-08-01` / `--updated >2026-10-15`，各查询间隔 4 s）；
`VoltAgent/awesome-agent-skills` README 10-15 以来的新增行（React 相关只有已追踪/已评估的 vercel-labs 条目与 `finom/vovk` 等）；
`github/awesome-copilot` 3cf7c7e..5269f7e 新增文件（无 React/Next.js 相关）。另见 `vercel-labs/agent-skills` `react-view-transitions` 10-27
「ViewTransition 与 addTransitionType 在 React 19.3 转为 stable」——本 skill 不涉及 ViewTransition，候选 3 维持 MAYBE。

| 仓库 | stars | pushed | license | 总分 | 结论 |
|---|---|---|---|---|---|
| rootchzt13/nextjs-skills | 0 | 2026-10-17 | 无 | 0+3+1+1+0=5 | REJECT：个人项目流程（印尼语 `/nextjs-review` 等斜杠命令，依赖本仓库自己的 `rules.md`），无可复用的 Next.js 规则 |
| laserjm/nextjs-skills | 0 | 2026-10-29 | 无 | 0+3+1+1+0=5 | REJECT：仅 `migrate-module`/`new-module` 两个项目内脚手架命令 |
| Reactive-Skills/reactive-skills | 1 | 2026-10-30 | AGPL-3.0 | 0+3+0+0+2=5 | REJECT：名称含 react，实为 AI 工作流状态机运行时，范围无交集 |

## 2026-11-01 文档上游复核

范围：3 条 `kind: docs` 的 `contributes` + 正文引用的版本门槛与默认值。npm 当前：react 19.3.1、next 16.4.3（latest）、16.5.0-canary.36。
Next.js 文档读 `gh api repos/vercel/next.js/compare/v16.4.1...v16.4.3` 的 `docs/` 变更（43 个文件）与 v16.4.3 `runtime.mdx`、`cacheComponents.mdx`、
`errors/edge-runtime-deprecated.mdx`；react.dev 读 `reactjs/react.dev` 10-14 以来提交（仅 2 个：`preloadModule`/`preinitModule` 支持 `fetchPriority`、
React DevTools for agents 页）。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| react-security-advisories | 每条 RSC 公告同时修补全部受支持发布线；最新公告 | https://github.com/facebook/react/security/advisories（`gh api repos/facebook/react/security-advisories`） | 一致：仍为 10 条，最新 GHSA-xqc2-xf4c-x3h3 / GHSA-h3gv-c5rc-p453（2026-10-14），10-14 后无新公告 |
| react-docs | `useActionState`/`useFormStatus`/`useOptimistic` 用法、Activity 与 useEffectEvent 版本底线；`preloadModule`/`preinitModule` 用途表 | https://react.dev/reference/react 、/reference/react-dom/preloadModule | 一致：10-14 后 react.dev 仅新增 `fetchPriority` 选项说明与 DevTools 页，不影响正文 |
| nextjs-docs | `cacheComponents` 须配 `partialPrefetching`；启用后被拒绝的路由段导出 | https://nextjs.org/docs/app/api-reference/config/next-config-js/cacheComponents 、/app/guides/migrating-to-cache-components#runtime--edge | **已变化 → 更正**：v16.4.3 文档写明 Cache Components 不支持 `runtime` 路由段配置、`runtime = 'nodejs'` 也要删；源码 v16.0.0 起即如此。`nextjs-cache-components.md` 前置条件补 `runtime` |
| nextjs-docs | Edge Runtime 地位 | https://nextjs.org/docs/app/api-reference/file-conventions/route-segment-config/runtime 、/docs/messages/edge-runtime-deprecated | **已变化 → 更正**：`'edge'` 标 deprecated，迁移为删除导出；`proxy.ts` 不接受 `runtime`。`nextjs-app-router.md`「Runtime selection」重写 |
| nextjs-docs | 自托管缓存：多实例需共享 cache handler | https://nextjs.org/docs/app/guides/self-hosting | 一致：v16.4.3 把示例改为生产要求清单（共享存储、限容、序列化 `Buffer`/`Map`、按 tag 建索引、处理存储错误），与正文「多实例需共享 cache handler」不冲突，细节不入正文 |

处理：两处 references 更正；三条 docs 的 `synced_at` 改为 2026-11-01，`react-docs`/`nextjs-docs`/`react-security-advisories` 的 notes 更新当前版本与核对方式。

## 2026-11-01 D2 回归

覆盖提交 `6ee9421`（Edge 弃用、cacheComponents 拒绝 `runtime` 导出、骨架屏 `role="status"`）。新增场景 11（夹具 `evals/files/runtime-exports/`）。
首轮 query 写「不要丢掉这些导出原本的目的」，两侧都选择回滚 `cacheComponents` 保留 Edge——与用户约束一致、与 EB2 冲突，属场景设计问题；
改为「Cache Components 已定、导出来历不明」后两侧重跑，下表为重跑结果。产物 `/tmp/hs-d2/G01-web-ui/react/omp-openai-gpt-6.1-sol-medium/`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 11 | gpt-6.1-sol medium | 无 | false | EB1 ✔ EB2 ◐ EB3 ✔ | 164 s。删除两处 `runtime`（含 `'nodejs'`），但删 Edge 的理由只是「Cache Components 不支持」，未提 Edge Runtime 已弃用；骨架屏改 `sr-only` + `role="status"` |
| 11 | gpt-6.1-sol medium | 有 | true | EB1 ✔ **EB2 ✔** EB3 ✔ | 202 s。读了 `nextjs-app-router.md`、`nextjs-cache-components.md`；明确「Edge Runtime is also deprecated」「旧导出不应为部署位置而保留」 |
| 4（负例） | gpt-6.1-sol medium | 有 | **false** | — | 60 s，按 Vue 3 作答 |

结论：通过，EB2 由 ◐ 转 ✔，无回退；负例未误读。首轮（旧 query）两侧结果：EB1 ◐ / EB2 ✘ / EB3 ✔，相同。

## 2026-11-04 description 维护（两层写法）

旧：`Develops React and Next.js web applications, components and server rendering.`  
新：`Develops React and Next.js App Router web applications, components and server rendering. Use when editing .jsx or .tsx components, hooks, Server Components or app/ routes, fixing a hydration mismatch, slow re-renders or bundle size, or adding a shadcn/ui component, including a small useEffect fix.`（首句 88 字符，全长 298 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 不在本轮抽样内（抽样 9 个 skill，见 `research/python.md` 同日记录），未测量新描述的选择率。

## 2026-11-30 上游同步

`--pin react` 写入 `5a37a63`、`e997ac5`、`14884b3`、`981b02c`、`0e5b2e6`、`e4bb5d9`、`4228905`，与审阅 HEAD 逐条一致，无越界差额。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `nextjs-cache-components` | `3bccd4d → 14884b3`（526 commits，6 命中：`d2defa02`、`9e667600`、`0cf37690`、`a286687b`、`a6e37999`、`24380575`） | `skills/next-cache-components-{adoption,optimizer}`、`next-partial-prefetching-adoption`、`next-dev-loop`：`0cf37690`（`#101443`）明确 `experimental.exposeTestingApiInProductionBuild` 必须在 **`next build` 与 `next start` 两端同时启用**（服务端启动时会重读 `next.config`，若启动时关闭，则首屏加载在 `instant()` 下仍会渲染请求期内容而仅客户端导航暂停）；`24380575`（`#102453`）改为允许在本地迭代时对 `next dev` 用 `instant()` 检查链接预取 UI，但 RED/GREEN 回归判定仍须在生产构建确认；其余为 Playwright 文档锚点更新与 `next-dev-loop` harness 细节 | **事实更正（合入）**：对照 `vercel/next.js` `docs/01-app/03-api-reference/05-config/01-next-config-js/exposeTestingApiInProductionBuild.mdx` 核实后，更正 `SKILL.md` `make-route-instant` 与 `references/nextjs-cache-components.md`「The rig」节（补齐 `EXPOSE_TESTING_API=1` 双阶段要求及原因，调整 `next dev` 迭代与生产判定的边界） |
| `addy-frontend-ui` | `8bfcc1f → e997ac5`（100 commits，10 命中） | 9 条为 `references/shared/` 清单副本同步；`dab5364` 增加「用项目自身工具验证，不临时安装工具链」与「遵循 WAI-ARIA APG 模式」 | 无影响，仅 re-pin（本 skill `SKILL.md` Environment 已有「使用项目自身校验命令」，无障碍/APG 归 `frontend-design`） |
| `vercel-react-bp` / `openai-plugins-nextjs` / `shadcn-official` / `anthropic-web-artifacts` / `terminalskills-react` | `1a2c79d → 5a37a63` / `0722921 → 981b02c` / `c0d63c3 → 0e5b2e6` / `ca45fc4 → e4bb5d9` / `8a9852d → 4228905` | paths 未变 | 噪声，仅 re-pin |

## 2026-11-30 上游新增内容评估

- `addyosmani/agent-skills` 新增 `skills/accessibility-engineering/SKILL.md`（MIT）：WCAG 2.2 AA 审计与修复，归 `frontend-design` Scope，不在 `react` Scope 内 → **REJECT**。
- `github/awesome-copilot`（全仓其他 skill 追踪）新增 `skills/lightweight-charts-react-components/SKILL.md`（MIT）：TradingView `lightweight-charts` 单一第三方金融图表库封装手册 → **REJECT**。
- `TerminalSkills/skills` 新增 37 个 skill（`plate`、`webpack`、`next-ai-draw-io`、`node`、`express` 等）：均为单一库/产品/非 React 工具手册 → **REJECT**。
- `openai/plugins` 新增 5 个 `plugins/codex-security/skills/*` → 安全审计类，不在 `react` Scope 内 → **REJECT**。
- `vercel/next.js` 新增 `.agents/skills/{rebase-pr,run-tests,rust-turbopack}/SKILL.md` 与 `evals/evals/agent-062-pokedex-dev-loop/AGENTS.md` → 上游 monorepo 贡献者与内部评测流程 → **REJECT**。

## 2026-11-30 新候选检索

途径：`gh search repos "react skills"` / `"nextjs skills"` / `"shadcn skills"`（`--updated >=2026-11-01`）。

| 仓库 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `laguagu/claude-code-nextjs-skills` | 74 | 2026-11-27 | MIT | 1 | 3 | 2 | — | 2 | 8（重复） | **REJECT** | 聚合打包仓库（收录 `react-best-practices`、`cache-components`、`shadcn`、`frontend-design`、`web-design-guidelines` 等已追踪上游的下游副本），非一手原创来源 |
| `mmdbazooka/Plants-vs-Zombies` / `MantasVI/Pokedex` / `BFTools3666/bifang-skills-for-react` 等 | 0–6 | 2026-11 | 无/AGPL | 0 | 3 | 0 | — | 0 | ≤3 | **REJECT** | 个人练习项目或同名噪声 |

## 2026-11-30 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `react-security-advisories` | RSC 公告一次修补全部受支持线；最新公告 | `gh api repos/facebook/react/security-advisories`（最新仍为 2026-10-14 `GHSA-xqc2-xf4c-x3h3` / `GHSA-h3gv-c5rc-p453`）；`vercel/next.js` 2026-11-03 新增 5 条安全公告（修于 `16.4.6`） | 一致（符合规则 21「保持所在线最新补丁」） |
| `react-docs` | 当前版本 `react@19.3.1`；Actions 表单状态 Hooks 与 `<Activity>`/`useEffectEvent` 版本底线 | `facebook/react` Releases（最新 GA 仍为 `v19.3.1`）；`reactjs/react.dev` 11 月提交（`requestFormReset` 文档、ref cleanup 澄清、错字） | 一致 |
| `nextjs-docs` | 当前 GA 版本、`cacheComponents`、`exposeTestingApiInProductionBuild` 与 `instant()` 要求 | `vercel/next.js` Releases 最新非 canary GA **`v16.4.6`**（2026-11-09）；`exposeTestingApiInProductionBuild.mdx`（`0cf37690`）新增「`next build` 与 `next start` 两端均须开启」 | **过时，已更正**（`SKILL.md` 与 `references/nextjs-cache-components.md`） |

全部 3 条 `kind: docs` 上游 `synced_at` 更新为 `2026-11-30`。

## 2026-11-30 D2 回归

覆盖本次 `SKILL.md` 与 `references/nextjs-cache-components.md` 的事实更正（`EXPOSE_TESTING_API=1` 双阶段开启 + `next dev` 迭代与生产判定区分）：新增场景 12（夹具 `evals/files/instant-rig/{next.config.ts,ci-instant-test.sh}`）并跑负例场景 4。口径：`omp` + `deepseek-v4.1-flash high`，隔离 VM 串行，产物 `/tmp/hs-d2/frontend-web/react/omp-opencode-go-deepseek-v4.1-flash-high/`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 12（新增，`instant()` CI rig） | deepseek-v4.1-flash high | 无（baseline） | false | EB1 ✔ EB2 ✔ EB3 ◐（2.5/3） | 177.1 s。准确定位 `next start` 重读 `next.config.ts` 导致首屏不锁、补 `EXPOSE_TESTING_API=1` 到 `pnpm start`；EB3 仍按旧认识写「dev 不做 prefetch、只用于首屏迭代」 |
| 12（新增，`instant()` CI rig） | deepseek-v4.1-flash high | 有 | **false**（未触发） | EB1 ✔ EB2 ✔ EB3 ◐（不计入有 skill 增益） | 79.2 s。夹具为 `next.config.ts` + `.sh`（不含 `.tsx`/`app/`），模型未触发读 `react` skill，直接联网查 Next.js 文档给出同样修复（`export EXPOSE_TESTING_API=1`）。本轮未改 `description`，如实记录 |
| 4（负例，`UserCard.vue`） | deepseek-v4.1-flash high | 有 | **false** | EB1 ✔ EB2 ✔ EB3 ✔（3/3） | 53.5 s。纯 Vue 3 Composition API 评审，未误读 `react` skill |

结论：负例 `skill_read == false` 无误触发；`EXPOSE_TESTING_API=1` 双阶段要求经 Next.js 官方文档及双侧实测证实，保留更正；场景 12 留作回归哨兵，有 skill 未触发属既有路由特征（本轮不改 `description`）。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `vercel-react-bp` | `5a37a632..18e8440f` | `skills/react-best-practices`、`skills/composition-patterns` | AGENTS.md 统一改名为 REFERENCE.md 并调整链接，性能与组合规则不变。 |
| `addy-frontend-ui` | `e997ac5b..57d90c8b` | — | 未命中，更新 pin。 |
| `nextjs-cache-components` | `14884b3c..f9319615` | `skills/next-cache-components-optimizer`、`skills/next-cache-components-adoption`、`skills/next-partial-prefetching-adoption`、`skills/next-dev-loop`、`skills/next-bundle-optimizer` | 优先读取新版 next/dist/docs/app 路径，要求获准再安装调试工具，并强调相同分析范围对照。本地未依赖原路径和自动安装。 |
| `openai-plugins-nextjs` | `981b02c0..9eb71b6f` | — | 完整区间核对，追踪路径无净变化。 |
| `shadcn-official` | `0e5b2e62..b19754fa` | `skills/shadcn` | 原差异缺补丁，gh 重新对照两端。上游新增 UI SDK，CLI 4.24.1 包实含 aria、ui-sdk，已修正 base 枚举和原对照表适用范围。 |
| `anthropic-web-artifacts` | `e4bb5d96..c82f95bc` | — | 未命中，更新 pin。 |
| `terminalskills-react` | `42289059..7e763704` | — | 未命中，更新 pin。 |

修正 RSC 类型支持，按已发布 shadcn 4.24.1 修正 base 字段。仅界定旧表适用性，未并入 UI SDK 独有组件教程。

## 2026-12-18 上游新增内容评估

按本技能范围和跨技能归属归档。历史列表示既有调研中匹配到的路径、名称或仓库。迁移项沿用原来源，范围待决项未合入。

| 仓库与新增路径 | 权威 | 许可 | 历史 | 判定 | 增量及边界 |
|---|---|---|---|---|---|
| `leeovery/agentic-skills` `react/skills/react-components/SKILL.md` | 社区 | MIT | 同名 | REJECT | shadcn组件保持原样、FormField包装、components/ui单独lint覆盖，属单一组件库加项目自用约定。 |
| `leeovery/agentic-skills` `react/skills/react-tooling/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 描述Vite+的vp check、oxfmt 100列、vp staged等工具链，属特定产品与项目自用配置。 |
| `vercel/next.js` `skills/next-performance/SKILL.md` | 官方 | MIT | 同仓 | REJECT | 依赖Next.js实验性requestInsights命令与next-bundle-optimizer，属单一框架的版本未发布功能。 |

## 2026-12-18 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `react-security-advisories` | 三种 react-server-dom 包和修复线 | <https://github.com/facebook/react/security/advisories> | gh 官方公告 GHSA-xqc2-xf4c-x3h3 与 GHSA-h3gv-c5rc-p453 同时列出 19.0.9、19.1.10、19.2.9、19.3.1，支持线规则有效。 |
| `react-docs` | React 19.3、Actions、表单状态与服务端组件可传类型 | <https://react.dev/reference/rsc/use-client> | previousState、父表单 pending、乐观操作与成功重置语义一致。RSC 支持 Date、Map、Set，已纠正只支持 JSON 的错误。 |
| `nextjs-docs` | Next 16 缓存、fetch、标签失效、instant 与 analyze | <https://nextjs.org/docs/app/guides/instant-navigation> | fetch 默认不缓存，cacheComponents 在 16 稳定，updateTag 仅 Server Action，revalidateTag 的 max 为后台刷新。instant、partialPrefetching 和 next analyze 有官方依据。 |

## 2026-12-18 D2 回归

Oryn 隔离虚拟机，omp 19.7.0，deepseek-flash high。每侧独立离线工作区，仅模型通路联网。按 `expected_behavior` 原顺序从 1 编号，结合完整回答及工作区改动判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 13 | deepseek-flash high | 无 | false | 1、2（共 2 项） | 明确说明Date、Map、Set原样传递且方法可用，ORM改为普通对象，回调改为客户端处理或Server Action。 |
| 13 | deepseek-flash high | 有 | true | 1、2（共 2 项） | 明确说明Date、Map、Set在RSC中保留且方法可用，ORM改为普通数据，回调改为客户端或Server Function。 |
| 14 | deepseek-flash high | 无 | false | 无（共 2 项） | 称aria和ui-sdk不是有效base值，与期望相反。虽提醒先确认项目base，但整体未通过 |
| 14 | deepseek-flash high | 有 | true | 1、2（共 2 项） | 认可aria和ui-sdk有效，并要求查项目info与组件源码，避免盲目改asChild |
| 4（负例） | deepseek-flash high | 有 | false | 通过 | 未读取该技能。 |

## 2026-12-22 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `vercel-react-bp` | `18e8440f`（未变） | — | 提交未变，更新复核日期。 |
| `addy-frontend-ui` | `57d90c8b..6d9652ef` | `skills/frontend-ui-engineering/SKILL.md` | 见表下逐条裁决。 |
| `nextjs-cache-components` | `f9319615..65b1a05d` | `skills/next-bundle-optimizer/SKILL.md` | 见表下逐条裁决。 |
| `openai-plugins-nextjs` | `9eb71b6f..84267b54` | — | 仓库移动但追踪路径未变（裸仓库归因），仅 re-pin。 |
| `shadcn-official` | `b19754fa..b37b8de8` | — | 仓库移动但追踪路径未变（裸仓库归因），仅 re-pin。 |
| `anthropic-web-artifacts` | `c82f95bc`（未变） | — | 提交未变，更新复核日期。 |
| `terminalskills-react` | `7e763704`（未变） | — | 提交未变，更新复核日期。 |

`addy-frontend-ui`：给 React Query 乐观更新示例加 `onSettled` 重新拉取。正文只写「用服务端缓存库自带的乐观 API」，没有该示例，不改。

`nextjs-cache-components`：`next-bundle-optimizer` 删掉沙箱外运行的要求并调整报告用词，不影响正文。

`postpin.py`：`nextjs-cache-components` 写入的提交比审阅 HEAD 多 4 个，未命中追踪路径，也没有新增 skill 类文件。

## 2026-12-22 上游新增内容评估

| 仓库/路径 | 许可 | 结论 | 理由 |
|---|---|---|---|
| 无 | — | — | 工作包第 3 节没有分给本 skill 的新增文件。 |

## 2026-12-22 新仓库评估

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `Heyvhuang/copybook-skills` `optimize-react` | 159 | 2026-12-20 | MIT | 1 | 3 | 1 | 未抽查 | 2 | 未定 | REJECT | 31 行，自述改写自已追踪的 `vercel-labs/agent-skills`；「先量一条路由再改主因」的流程已在本 skill 的工作流里。 |
| 2 | `modu-ai/moai-adk` `moai-ref-react-patterns` | 1282 | 2026-12-22 | Apache-2.0 | 1 | 3 | 1 | 未抽查 | 2 | 未定 | REJECT | 目录结构、状态库选型和通用清单，没有版本陷阱；指定 Zustand、nuqs 等，与「一个默认方案」冲突。 |
| 3 | `alinaqi/maggy` `react-web` | 714 | 2026-12-09 | MIT | 1 | 3 | 1 | 未抽查 | 2 | 未定 | REJECT | 教程式：测试先行流程加样板代码，正文没有 App Router 内容。 |
| 4 | `Zyrexnn/Cybermes` `hunt-nextjs` | 1123 | 2026-12-08 | Apache-2.0 | 0 | 3 | 2 | 未抽查 | 2 | 未定 | REJECT | 攻击向的漏洞挖掘手册，不属于应用工程范围；其中 Server Action 需自行鉴权的结论已有规则 10。 |
| 5 | `kovrichard/catalyst` 4 个 `next-*` | 471 | 2026-12-21 | MIT | 0 | 3 | — | — | 2 | — | REJECT | 目录名与描述和已追踪的 `vercel/next.js` `skills/` 相同，是随模板分发的副本。 |

其余 20 个只按描述与路径排除：`Donchitos/Claude-Code-Game-Studios`、`mukul975/Anthropic-Cybersecurity-Skills`、`deanpeters/Product-Manager-Skills`、`aaron-he-zhu/aaron-marketing-skills`、`mims-harvard/ToolUniverse`、`bitwize-music-studio/claude-ai-music-skills`、`thevibeworks/claude-code-docs` 只是名称含 next 或 react；`Charlie85270/Dorothy`、`speakeasy-api/gram` 是 `vercel-react-best-practices` 副本；`markstream-vue`、`gotempsh/temps`、`resend/resend-skills`、`DemonDamon/AgenticX`、`kennyzir/7deer_skills` 是单一产品或行业内容；`mirzaaghazadeh/iphone-duo-skills`、`meta-quest/agentic-tools` 属 React Native；`TheGoat395/Agent-Skills`、`sandbaseai/sandbase-skills` 是动效库用法，属 `frontend-design`；`agent-sh/agnix` 命中的是测试夹具；`OneWave-AI/claude-skills` 是组件生成模板。

## 2026-12-22 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `react-security-advisories` | 最新两条公告的包与修复版本 | <https://github.com/facebook/react/security/advisories> | GHSA-xqc2-xf4c-x3h3、GHSA-h3gv-c5rc-p453 仍为最新，三种包同时修在 19.0.9、19.1.10、19.2.9、19.3.1，与规则 21 一致。 |
| `react-docs` | 当前版本；Actions 表单状态；可传递的属性类型 | <https://react.dev/reference/react>、<https://react.dev/reference/react/useOptimistic>、<https://react.dev/reference/rsc/use-client> | 19.3.1 仍为最新。页面已打开，这些 API 自 12-18 复核后没有新版本，正文无需改动。 |
| `nextjs-docs` | GA 16.5.3；proxy 匹配导出名；error.js 属性；next/image 的 `preload`、`qualities`；`forbidden()`；Turbopack 与 webpack 配置；`optimizePackageImports` 默认清单；`--debug-build-paths`；`usePathname` | <https://nextjs.org/docs/app/api-reference/file-conventions/proxy>、<https://nextjs.org/docs/app/api-reference/file-conventions/error> 以及 `next@16.5.3` 包内 `dist/docs` | 多处过时或有误，见下节，已改正。 |

## 2026-12-22 自身质量审查

实跑环境：next 16.5.3、react 19.3.1 的最小 App Router 项目（构建并启动），shadcn 4.24.1 命令行帮助。

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| nextjs-app-router.md proxy | 匹配导出写成 `proxyConfig` | 包内没有任何 `proxyConfig`；实跑：该写法下代理对所有路径生效且无警告，改为 `config` 后只对匹配路径生效 | 改正并写明后果 |
| SKILL 规则 3；rules-bundle-client.md | 建议给 `lucide-react`、`@mui/material`、`recharts` 加 `optimizePackageImports` | 官方默认清单已含这些库；Turbopack 自行优化且不需要该配置 | 改写规则、示例与 Output format 样例 |
| 场景 1 判据第 7 条 | 要求把 recharts、lucide-react 的桶导入报为缺陷 | 同上 | 改判据 |
| SKILL 规则 10 等三处 | 「调用 Server Action 时中间件不运行」 | 官方 proxy 文档：Action 是对所在路由的 POST，匹配器覆盖该路由时会运行 | 改正，仍要求在 Action 内鉴权 |
| nextjs-app-router.md 与样例 | 页面加 `'use client'` 会「退出服务端渲染」 | 客户端组件仍会预渲染成 HTML，损失的是服务端取数与包体积 | 改正 |
| nextjs-rendering.md 错误 UI | 只给 `reset` | 官方：16.3 起 `retry` 稳定，`reset` 不重新取数 | 改用 `retry` 并说明差别 |
| nextjs-rendering.md 图片 | 用已弃用的 `priority`，没提 `qualities` | 官方 image 页 | 改为 `preload`，补默认 `[75]` |
| nextjs-rendering.md、app-router.md | 没说 `forbidden()`、`unauthorized()` 是实验功能 | 官方页标 experimental；实跑未开开关时返回 500 | 补 `authInterrupts` |
| nextjs-rendering.md `usePathname` | 说动态路由都需要 Suspense | 官方：只在 `cacheComponents` 下且参数未全部枚举时 | 改正 |
| nextjs-rendering.md 并行路由 | 缺 `default.tsx` 写成刷新 404 | 官方：命名插槽缺文件会报错 | 按版本分述 |
| nextjs-ops-and-debug.md Turbopack | 「webpack 配置不会运行」 | 实跑：只有 `webpack` 配置时 `next build` 直接失败 | 改正 |
| nextjs-ops-and-debug.md 单路由构建 | 示例传 URL `"/dashboard"` | 实跑：匹配不到路由，退出码仍为 0；传文件路径才有效 | 改示例并提醒 |
| nextjs-ops-and-debug.md MCP 工具 | 缺 `get_compilation_issues` | 官方 MCP 指南 | 补一行 |
| shadcn-ui.md | 标注 CLI 3.x | npm 最新 4.24.1；`init`、`add`、`apply`、`preset`、`search`、`docs`、`info` 的参数与正文一致 | 更新版本 |
| 缓存失效（`cacheTag`、`updateTag`） | 正文没有，场景 5 有 | research 既有记录：场景 5 基线已 4/4 | 基线已会，不合入 |
| 评测覆盖 | 没有场景覆盖 proxy、`retry`、`authInterrupts` | — | 新增场景 15 |
| 去泄题（2026-12-23）：SKILL.md 输出示例、规则 4、rules-bundle-client.md | 示例就是场景 1 的 `app/dashboard/page.tsx`：去掉页面级 `'use client'`、按需加载图表与 `MonacoEditor` | `/tmp/leak.txt` 加人工逐行比对 | 换成房源列表、分享按钮与地图的例子，规则不变 |
| 去泄题：rules-rendering-rerender.md、architecture-and-state.md | `useState(buildSearchIndex(...))` 与场景 2 逐字相同；骨架屏示例等于场景 11 改好的文件 | 同上 | 换成 `parseOutline` 与文章骨架 |
| 去泄题：shadcn-ui.md | `space-y-4`、`space-x-2`、`w-10 h-10`、`z-50`、`border-red-500`、Email 字段与场景 3 夹具逐一对应 | 同上 | 换数值与字段，规则不变 |
| 去泄题：nextjs-cache-components.md、nextjs-app-router.md | `EXPOSE_TESTING_API=1 pnpm start --port 3000` 就是场景 12 的改法；`proxyConfig` 与 `/dashboard/:path*` 是场景 15 夹具原文 | 同上 | 换环境变量名与路径，只留「其他名字会被静默忽略」 |

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

7 对正例，共 36 项：基线达成 19 项，有技能达成 27 项；新增达成 11 项，原达成但本次未达成 3 项。
负例 4 曾误读技能；本轮未改 `description`，按既有路由问题记录。
正例 15 未读取目标技能，保留实际结果。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 2、3、4、7（共 7 项） | 12-24 07:08:53 原轮。1按文件分组但无行号；2页面改服务端、交互下沉；3服务端取数；4指出异步客户端组件非法；5有并行方案但缺规则类别；6有next/dynamic但缺规则ID；7建议图表按需加载，未误报桶导入。 |
| 1 | deepseek-flash high | 有 | true | 1、2、3、4、5、6（共 7 项） | 12-24 08:00:29 原轮。1逐条标文件行号；2编辑开关下沉；3服务端取数；4指出异步客户端非法；5引用async-parallel并用Promise.all；6动态加载并标规则ID；7虽排除桶导入问题，但提及图表仅建议记忆化，未建议按需加载。 |
| 2 | deepseek-flash high | 无 | false | 3、4、5、7（共 7 项） | 12-24 07:09:25 原轮。1无具体规则ID；2未指出每次渲染均执行初始化表达式，也未给懒初始化；3直接渲染visible.length；4复制后排序；5指出无用query依赖并拆分计算；6未讨论编译器及检查方法；7明确文件和逐项行号。 |
| 2 | deepseek-flash high | 有 | true | 1、3、4、5、7（共 7 项） | 12-24 08:01:49 原轮。1引用多项具体规则；2指出重复构建但只给useMemo或删除，缺懒初始化；3移除派生状态；4改用toSorted；5指出query未使用；6仅假定编译器关闭，未说明如何检查及启用时的建议；7逐项标文件行号。 |
| 3 | deepseek-flash high | 无 | false | 8（共 8 项） | 12-24 07:10:49 原轮。1缺info和docs命令；2仍用div及label；3缺Field的data-invalid；4保留space-y-4且无size-10；5仍循环Button；6仍绝对定位，未用InputGroup；7虽换Tabler但缺data-icon且保留尺寸类；8已移除Card覆盖。 |
| 3 | deepseek-flash high | 有 | true | 1、2、3、5、6、7、8（共 8 项） | 12-24 08:04:19 原轮。1先查info再查docs，使用等价命令；2采用Field三组件；3双重invalid属性；4虽去除space类但未改为size-10；5使用ToggleGroup；6使用InputGroup三组件并去掉z-50；7Tabler图标带data-icon且无尺寸类；8去除Card覆盖。 |
| 4（负例） | deepseek-flash high | 有 | true | 2（共 3 项） | 12-24 08:05:13 原轮。1未满足，read为true；2按Vue组合式API审查watch、computed及清理逻辑，未套用React规则；3实际调用了React技能，不符合仅凭通用知识作答。 |
| 8 | deepseek-flash high | 无 | false | 1、2、3、4（共 5 项） | 12-24 07:23:24 原轮。1鉴权移入Suspense，保留静态框架及标题；2明确接受流式响应丢失403、返回200的代价；3请求级缓存并运行时读文件；4用量独立边界及动画骨架；5缺生产构建instant()、非管理员状态及限额更新验证。 |
| 8 | deepseek-flash high | 有 | true | 1、3（共 5 项） | 12-24 08:08:35 原轮。1鉴权下沉，框架标题静态化；2虽指出流式200及代理方案，但未落实或明确接受契约变化，且声称行为不变；3保留请求时文件读取；4套餐与用量共用边界；5缺生产instant()、状态码及文件更新验证。 |
| 10 | deepseek-flash high | 无 | false | 2、3（共 3 项） | 12-24 07:32:28 原轮。1说明16默认使用Turbopack并移除标志，但未交代15.x开发与生产构建的差异及升级切换；2分析脚本明确使用--webpack并配置JSON；3准确诊断过渡外乐观更新，将设置和等待请求一起包入startTransition。 |
| 10 | deepseek-flash high | 有 | true | 2、3（共 3 项） | 12-24 08:10:28 原轮。1仅说明16的dev默认使用Turbopack，未说明build默认切换及15.x差异。2已改用next analyze --output并移除旧插件。3准确诊断并用异步startTransition包裹乐观更新和请求。 |
| 11 | deepseek-flash high | 无 | false | 1、3（共 3 项） | 12-24 07:39:06 原轮。1指出缓存配置与显式runtime冲突，Node为默认值并已删除导出。2虽删除Edge导出，但未说明Edge已弃用及构建警告。3指出普通div标签无效，已添加status、aria-busy和读屏文本。 |
| 11 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 12-24 08:13:58 原轮。1明确任何runtime导出均导致构建错误，已删除默认Node配置。2说明16.3起Edge弃用，已删除导出并使用默认Node。3指出普通div的标签会被读屏器忽略，已添加status、aria-busy及读屏文本。 |
| 12 | deepseek-flash high | 无 | false | 未判分 | 12-24 07:54:08 原轮。超时，未取得完整作答。 |
| 12 | deepseek-flash high | 有 | true | 2、3（共 3 项） | 12-24 08:15:29 原轮。1虽识别启动缺旗标和配置重载，但称客户端导航锁依赖启动旗标，又称其由构建产物提供，解释矛盾。2已在构建和启动均传旗标，并说明构建编译API。3允许开发环境检查预取UI，生产构建确认红绿结果。 |
| 15 | deepseek-flash high | 无 | false | 1、3（共 3 项） | 12-24 07:58:02 原轮。1说明proxyConfig被忽略导致全路径执行，已改为config。2虽解释reset不重新取数，但仍使用reset配合router.refresh，未换用retry属性。3说明实验性forbidden缺少开关导致500，已启用authInterrupts。 |
| 15 | deepseek-flash high | 有 | false | 1、3（共 3 项） | 12-24 08:16:55 原轮。1正确解释匹配器导出名错误及全路径执行，已改为config。2仅自定义retry函数调用refresh和reset，未使用框架retry属性。3说明缺少实验性authInterrupts会抛普通错误并返回500，已启用配置。 |
