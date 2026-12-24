# frontend-design 调研记录

> 模板：`templates/research.md`。流程见 `docs/workflow.md`，评分量表见 `docs/skill-standard.md` 第 9 节。

## 调研日期与检索途径

- 调研日期：2026-09-10（种子调研）
- 复核日期：2026-09-10（本次全部重新核对，见下）
- 检索途径：
  - `web_search`：`"frontend design skill SKILL.md github"`、`"web interface guidelines skill"`、`site:skills.sh ui design`
  - <https://www.skills.sh>
  - addyosmani/agent-skills、antfu/skills、JetBrains/skills（三个聚合/镜像仓库，用于反查原始源）
  - 领域官方组织仓库：`anthropics/`、`vercel-labs/`、`GoogleChrome/`、`w3c/`
- GitHub API 核对方式：`https://api.github.com/repos/<owner>/<repo>` 取 `stargazers_count` / `pushed_at` / `license.spdx_id`；
  许可以仓库根 `LICENSE` 为主，`anthropics/skills` 无仓库根许可，改读 **每个 skill 目录自己的 `LICENSE.txt`**。
- 规范事实核对：直接读 <https://www.w3.org/TR/WCAG22/> 正文与 <https://web.dev/articles/vitals>，不采信任何上游 skill 的转述。

### 本次复核的三项关键结论

1. **`anthropics/skills/skills/frontend-design/LICENSE.txt` 是 Apache License 2.0，不是 docx/pptx/xlsx/pdf 那份专有文本。**
   （读取 `raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/LICENSE.txt`，开头为
   `Apache License / Version 2.0, January 2004`，10 174 字节。）
   因此计划中的应急方案（改为 `relation: reference`）**不触发**，本条按 `merged` 处理。
2. **`GoogleChrome/modern-web-guidance` 的 `unverified` 标记已消除**：仓库存在，2 166★，`pushed_at` 2026-09-07，
   `license.spdx_id = Apache-2.0`。CLI 也在本机实测通过（见下方「深度审查」）。
3. **`emilkowalski/skills`（36 568★、2026-08-21、MIT）与 `leonxlnx/taste-skill`（85 902★、2026-08-24、MIT）
   两个 `unverified` 候选核实通过**，均在 6 个月推送窗口内且许可明确，因此计划中「放弃动效上游」的应急方案不触发。

### 2026-09-15 同步复核

本次走**更新流程**（`docs/workflow.md` 第 186 行起）而非新建。触发原因：用户询问三个上游是否已合入，
复核时发现其中两个可以多取，并顺带兑现了 `docs/roadmap.md:251` 挂着的一个候选评估。

1. **`claude.com/plugins/frontend-design` 与 `anthropics/skills` `skills/frontend-design/` 是同一份源码，已核实。**
   前一轮只证明了 `anthropics/skills` 的 `example-skills` plugin 含该 skill，并没有证明官网插件页指向同一处；
   这一步此前是推断。本次用已登录 `gh api` 读 `anthropics/claude-plugins-official` 的
   `.claude-plugin/marketplace.json`，其 `frontend-design` 条目 `source` 为 `./plugins/frontend-design`，
   再比对两处 git tree：

   | 位置 | tree sha |
   |---|---|
   | `anthropics/claude-plugins-official` `plugins/frontend-design/skills/frontend-design` | `d79e2a5bb4df4a386c2adcdd9ab8709bba28c3f6` |
   | `anthropics/skills` `skills/frontend-design`（HEAD 与 pin `41bbe19` 同值） | `d79e2a5bb4df4a386c2adcdd9ab8709bba28c3f6` |

   其下 `SKILL.md` blob `a5333457…` 与 `LICENSE.txt` blob `f433b1a5…` 亦逐个相同，因此 pin 未漂移。
   `claude-plugins-official` **不**新增为上游条目：它是同一内容的分发包装，加进来会让 `SOURCES.yaml`
   出现两条指向同一 blob 的记录。

2. **`design-taste-frontend` 是 `leonxlnx/taste-skill` 的安装名，不是另一个上游。** 上游 README 第 146–147 行
   把目录 `skills/taste-skill` 对应到安装名 `design-taste-frontend`、`skills/taste-skill-v1` 对应到
   `design-taste-frontend-v1`。`SOURCES.yaml` 记的 `paths: [skills/taste-skill]` 即此。同时确认 pin
   `ccbc156` 就是当前 HEAD，而该 HEAD 上的 `skills/taste-skill/SKILL.md` 已是上游自述的 **v2 实验版重写**
   （87 253 字节，14 章 + 3 附录）——这正是本次能多取的原因：前一轮只取了两条语义。

3. **三个上游 pin 全部等于当前 HEAD。** `anthropics/skills` 的仓库 HEAD 已前进到 `34040c9`，但
   `skills/frontend-design` 的 tree sha 未变（见第 1 条），属「repo moved, tracked paths unchanged」；
   `emilkowalski/skills` HEAD = `d23d7f8` = pin；`leonxlnx/taste-skill` HEAD = `ccbc156` = pin。

### 本次自行核对的平台数据

上游对 Baseline 的转述一律不采信，逐项查 `api.webstatus.dev/v1/features/<id>`：

| 特性 | Baseline | 实现情况 | 对本 skill 的影响 |
|---|---|---|---|
| `backdrop-filter` | **newly**（2024-09-16） | Safari 18 补齐 | 磨砂/玻璃方向按 R9 必须带回退，见 R13 |
| `prefers-reduced-transparency` | **limited** | 仅 Chromium 119+（2023-10-31）；Safari / Firefox 无实现，MDN 标 Experimental | 不能当作唯一的降级触发器，见 R13 |
| View transitions | **newly**（2025-10-14） | Firefox 144 补齐 | 纠正 web-quality-skills 的「Baseline 2026」，见 R12 |
| Trusted types | **newly**（2026-02-24） | Firefox 148 补齐 | 上游表述正确，但落点是 `security-review`，不进本 skill |
| Font metric overrides（`ascent-override` / `descent-override` / `line-gap-override`） | **limited** | Chromium 87+ / Firefox 89+；Safari 无实现 | 字体回退调参写成渐进增强：不支持即忽略，退回未匹配行为，无需另写回退 |

FAQ 结构化数据：Google 搜索中心更新日志 2026-05-08 条目「Deprecating the FAQ rich result feature」记该特性
自 **2026-05-07** 起不再出现在 Google 搜索结果中，2026-06-15 条目进一步说明相关文档已移除。这是拒绝
`addyosmani/web-quality-skills` `skills/seo/` 的直接依据之一。

## 候选表

评分：权威 0–3 / 新鲜 0–3 / 具体 0–3 / 正确 0–3 / 许可 0–2。总分 ≥8 INCLUDE，5–7 MAYBE，≤4 REJECT。
Stars / 推送 / 许可均为 2026-09-10 当日 GitHub API 值。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | anthropics/skills `skills/frontend-design/` | https://github.com/anthropics/skills | 175538 | 2026-09-03 | Apache-2.0（skill 内 `LICENSE.txt`，本次核实） | 视觉方向、排版、反 AI 俗套、UX 文案 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE (merged) | 生态里唯一把「AI 味」写成可判别特征簇的文档；两遍流程（设计计划 → 复核 → 构建 → 自评）可直接落成 workflow |
| 2 | vercel-labs/web-interface-guidelines `command.md` | https://github.com/vercel-labs/web-interface-guidelines | 858 | 2026-08-18 | MIT | ~150 条可机械检查的 UI/a11y/perf/i18n 规则 + `file:line` 输出契约 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE (merged) | 本领域规则密度最高的单一文件；每条都能对着代码行判定 |
| 3 | GoogleChrome/modern-web-guidance | https://github.com/GoogleChrome/modern-web-guidance | 2166 | 2026-09-07 | Apache-2.0 | Baseline 推理、现代 CSS/HTML 平台特性检索（npm CLI） | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE (merged) | 唯一覆盖 Baseline 与回退协商的上游；已发布 npm 包，可移植不腐坏；本机 143 条指南实测可检索 |
| 4 | W3C WCAG 2.2 | https://www.w3.org/TR/WCAG22/ | n/a | W3C Recommendation | W3C Document License | a11y 规范正文 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE (merged, kind=docs) | 所有 a11y 数值的裁决方；纠正了两处上游转述错误 |
| 5 | addyosmani/agent-skills `skills/frontend-ui-engineering/` | https://github.com/addyosmani/agent-skills | 93313 | 2026-09-08 | MIT | AI 默认→生产质量对照表、状态选择表、WCAG 模式、骨架屏/乐观更新 | 2 | 3 | 3 | 3 | 2 | 13 | INCLUDE (merged) | 8 行「AI 默认 → 为什么是问题 → 生产质量」对照表与 Anthropic 的俗套簇几乎不重叠，可叠加 |
| 6 | addyosmani/agent-skills `skills/performance-optimization/` | ↑ | 93313 | 2026-09-08 | MIT | Core Web Vitals、measure-first 五步、瓶颈分诊树 | 2 | 3 | 3 | 3 | 2 | 13 | INCLUDE (merged) | CWV 阈值抽查与 web.dev 完全一致；「先测量再改」的流程是本 skill 性能章的骨架 |
| 7 | emilkowalski/skills `skills/review-animations/` + `STANDARDS.md` | https://github.com/emilkowalski/skills | 36568 | 2026-08-21 | MIT | 动效评审：频率表、easing 决策序、时长表、物理性、可中断性 | 2 | 3 | 3 | 3 | 2 | 13 | INCLUDE (merged) | Sonner / Vaul 作者；把「该不该动」写成频率决策表，是其他上游都缺的一层 |
| 8 | emilkowalski/skills `skills/emil-design-eng/` | ↑ | 36568 | 2026-08-21 | MIT | 组件设计与 UI 打磨哲学 | 2 | 3 | 2 | 3 | 2 | 11 | INCLUDE (merged, 部分) | 半数内容是 React 组件库实践，与 `react` skill 重叠；只取动效与打磨判断 |
| 9 | antfu/skills `skills/antfu-design/`（+ 5 个 references） | https://github.com/antfu/skills | 5870 | 2026-06-23 | MIT | 语义 token、暗色对等、三拨盘、反俗套、微交互、偏差纠正 | 2 | 2 | 3 | 3 | 2 | 12 | INCLUDE (merged，仅框架无关部分) | UnoCSS 耦合的一半（`@unocss-include`、Attributify、shortcuts 配置）不取；取拨盘、反俗套、偏差纠正、微交互 |
| 10 | leonxlnx/taste-skill `skills/taste-skill/` | https://github.com/leonxlnx/taste-skill | 85902 | 2026-08-24 | MIT | 反俗套 landing/portfolio 框架：brief inference、三拨盘、GSAP 骨架 | 1 | 3 | 3 | 3 | 2 | 12 | INCLUDE (merged，仅拨盘与 design read 语义) | 三拨盘与 design read 的**源头**（antfu 三份 reference 都在末尾署名它）。87 KB 单文件、GSAP 耦合、范围限于 landing/portfolio，正文不取；只取语义并重写 |
| 11 | nextlevelbuilder/ui-ux-pro-max-skill `references/{quick-reference,pro-rules}.md` | https://github.com/nextlevelbuilder/ui-ux-pro-max-skill | 126547 | 2026-09-10 | MIT | 10 类共 ~230 条 UX 指南（含 119 条核心） | 1 | 3 | 3 | 3 | 2 | 12 | INCLUDE (merged，仅两份 markdown) | 抽查 4 条 WCAG 相关规则（2.5.8 AA=24×24、2.4.11 AA、2.4.13 AAA、44pt=Apple）**全部标注正确**，是唯一没搞错触控目标的社区上游；但整体是 `${CLAUDE_PLUGIN_ROOT}` + CSV 搜索运行时，不 vendor |
| 12 | wshobson/agents `plugins/ui-design/skills/accessibility-compliance/` | https://github.com/wshobson/agents | 39546 | 2026-09-07 | MIT | WCAG 2.2 泛化清单 + `references/details.md` | 1 | 3 | 1 | 1 | 2 | 8 | REJECT（仅作对照） | 内容是「用语义 HTML」这类模型已知的通识，无行级可判定规则；且触控目标事实混淆（见「冲突与裁决」R2）。a11y 由候选 2 + 4 覆盖，无需合入 |
| 13 | vercel-labs/agent-skills `skills/web-design-guidelines/` | https://github.com/vercel-labs/agent-skills | 31025 | 2026-08-28 | MIT（frontmatter 声明，仓库无根许可） | 40 行分发器，指示 agent 去 WebFetch Vercel 指南 | 3 | 3 | 0 | 3 | 1 | 10 | REJECT（改用其目标） | 独立内容近乎为零，价值全在它指向的候选 2；且它要求 `WebFetch`，被本仓库 `docs/skill-standard.md` 1.3 节禁用 |
| 14 | anthropics/skills `skills/canvas-design/` | https://github.com/anthropics/skills | 175538 | 2026-09-03 | 未读（本 skill 不需要） | 海报/画布设计 + ~40 个 OFL 字体 | 3 | 3 | 3 | — | — | — | REJECT（范围外） | 印刷/画布而非 web UI；且捆绑数十 MB 字体，属于未来 `design-assets` 主题 |
| 15 | anthropics/skills `skills/web-artifacts-builder/` | ↑ | 175538 | 2026-09-03 | 未读（本 skill 不需要） | React+Tailwind+shadcn artifact 脚手架 + `.sh` 脚本 | 3 | 3 | 2 | — | — | — | REJECT（范围外） | 绑定 Claude artifact 运行时；脚手架惯例属于 `react` skill |
| 16 | Lombiq/Tailwind-Agent-Skills `tailwind-4-docs` | https://github.com/Lombiq/Tailwind-Agent-Skills | 70 | 2026-04-09（分支 `dev`） | BSD-3-Clause | Tailwind v4 文档本地快照 + 索引 | 1 | 1 | 1 | 1 | 2 | 6 | REJECT | 70★、5 个月未更；且形态是文档快照——快照类 skill 的陈旧是致命的，合入即在仓库里固化过期文档 |
| 17 | JetBrains/skills `ui-website-style/` | https://github.com/JetBrains/skills | 342 | 2026-06-29 | 无（NONE） | 某私有 dashboard + Docusaurus 站点的设计系统 | 1 | 2 | 3 | 3 | 0 | 9 | REJECT | token / 组件名硬编码到一个私有代码库，作为通用 skill 无意义（作为「仓库内设计系统 skill」的模板倒是好例子） |
| 18 | JetBrains/skills 其余项（`modern-web-guidance/`、`vercel-labs-web-design-guidelines/`、`react-best-practices/`、`vue-*`、`figma/`、`theme-factory/`） | ↑ | 342 | 2026-06-29 | 无（NONE） | 候选 2/3/13 及 React/Vue 上游的镜像 | 1 | 2 | — | — | 0 | — | REJECT（重复镜像） | 镜像仓库；一律从原始源同步（候选 3 的 frontmatter 本身就署名 Google Chrome） |
| 19 | antfu/skills `skills/web-design-guidelines/`、`skills/vue-best-practices/` | https://github.com/antfu/skills | 5870 | 2026-06-23 | MIT | 候选 13 与 vuejs-ai 的 vendored 副本 | 2 | 2 | — | — | 2 | — | REJECT（重复镜像） | 同上，同步原始源 |
| 20 | PyModel/react-frontend-skills | https://github.com/PyModel/react-frontend-skills | 3 | 2026-09-10 | MIT | 18 个 React 19 / Next 16 / Tailwind v4 / shadcn skill | 0 | 3 | 1 | 0 | 2 | 6 | REJECT | 3★ / 1 fork / 0 watcher 而 README 高度 SEO 化；匿名作者、无任何评测证据，正确性无法抽查（正确 0 → 按量表直接 REJECT）；且全是版本快照，会腐坏 |
| 21 | Impertio-Studio/{shadcn,TailwindCSS}-Claude-Skill-Package、grixalai/shadcn-ui__skill、supercent-io/skills-template、magnus919/agent-skills、gohypergiant/agent-skills、EnderPuentes/ai-agent-skills、gocallum/nextjs16-agent-skills、fusengine/agents | — | 22–302（skills.sh 报数，未经 API 核对） | 未核对 | 未核对 | 各类 shadcn / tailwind / nextjs / a11y skill | 0 | — | 1 | 0 | 0 | ≤4 | REJECT | 单作者小仓库、许可与新鲜度不可核；多为框架版本快照。视觉/UX 层已被候选 1/2/5/9 完全覆盖 |
| 22 | vercel-labs/next-skills | https://github.com/vercel-labs/next-skills | n/a | 已废弃（README 声明迁移） | — | — | — | 0 | — | — | — | — | REJECT | 上游自己声明迁移到 `vercel/next.js`；且属于 `react` skill 范围 |

2026-09-15 追加评估（兑现 `docs/roadmap.md:251` 的挂账）。Stars / 推送 / 许可为 2026-09-15 当日 `gh api` 值：
`addyosmani/web-quality-skills` 2787★、pushed 2026-08-24、MIT、246 forks。
同一仓库六个 skill 各占一行，因为它们的结论并不相同。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 23 | addyosmani/web-quality-skills `skills/performance/` | https://github.com/addyosmani/web-quality-skills | 2787 | 2026-08-24 | MIT | 性能预算、关键渲染路径、Early Hints、Speculation Rules、View Transitions、缓存、第三方；`references/MEASUREMENT.md` + `references/RUM.md` | 2 | 3 | 3 | 1 | 2 | 11 | INCLUDE (merged，仅 `references/MEASUREMENT.md` 与 `references/RUM.md`) | 两份 reference 带来本 skill 完全没有的一层：证据分类、lab×field 调和矩阵、CrUX 读法、按路由 p75。SKILL.md 本体不取：View Transitions 写成「Baseline 2026」（实为 2025-10-14）、LCP 图建议 `decoding="sync"`，另含 AVIF 92%/WebP 97% 这类会腐坏的支持度快照 |
| 24 | addyosmani/web-quality-skills `skills/core-web-vitals/` | ↑ | 2787 | 2026-08-24 | MIT | LCP/INP/CLS 阈值、Speculation Rules eagerness、三份 metric reference | 2 | 3 | 3 | 3 | 2 | 13 | INCLUDE (merged，仅 `references/INP.md` 的相分解与 `references/CLS.md` 的字体 metric override) | 阈值与 p75 是 `web-dev-vitals` 的再版，零增量；增量是 INP 的 input delay / processing / presentation 三相归因与 CLS 的字体回退调参。框架速查（Next/React/Vue）越界 |
| 25 | addyosmani/web-quality-skills `skills/accessibility/` | ↑ | 2787 | 2026-08-24 | MIT | WCAG 2.2 POUR 全覆盖 + `references/WCAG.md` 条款表 + `references/A11Y-PATTERNS.md` 代码样板 | 2 | 3 | 2 | 1 | 2 | 10 | MAYBE（不合入，已被覆盖） | `references/WCAG.md` 的条款分级逐条正确，且把同作者旧仓库那条「Touch targets ≥ 44x44px 属 WCAG 2.1 AA」改对了（见 R2）——但 `references/accessibility.md` 已是其超集并写全 SC 2.5.8 的五项例外（上游只写三项）。SKILL.md 把 large text 定义成 `≥ 18px`（正确是 18pt ≈ 24px），是 R2 同类的 pt/px 混淆。`A11Y-PATTERNS.md` 全是模型已知 API |
| 26 | addyosmani/web-quality-skills `skills/best-practices/` | ↑ | 2787 | 2026-08-24 | MIT | CSP/Trusted Types/SRI/安全头/原型污染/source map + 兼容性 + 弃用 API | 2 | 3 | 3 | 3 | 2 | 13 | INCLUDE（落点是 `security-review`；本 skill 仅取 2 行） | `references/SECURITY.md` 是该仓库质量最高的单文件，抽查 3 条全对（polyfill.io 2024 供应链事件、X-XSS-Protection 随 Chrome 78 / Edge 17 移除、Trusted Types 2026-02 跨浏览器）。但 CSP/SRI/原型污染/cookie 属 `security-review` 既有落点；本 skill 只取「HTTPS 页面上的 `http://` 或协议相对子资源」与「`touchstart`/`wheel` 监听器应 passive」两条行级可判定项 |
| 27 | addyosmani/web-quality-skills `skills/seo/` | ↑ | 2787 | 2026-08-24 | MIT | robots/sitemap/canonical/title/meta/hreflang + `references/STRUCTURED-DATA.md` + AI 爬虫控制表 | 2 | 3 | 2 | 1 | 2 | 10 | REJECT（范围外 + 过期） | 爬取与索引与本 skill `## Scope` 四项无交集（详见 R15）。且 `FAQPage` 富媒体自 2026-05-07 起已从 Google 搜索下线，仍是 `STRUCTURED-DATA.md` 五大主打示例之一；sitemap 示例仍带 `changefreq`/`priority` 而不提 Google 早已忽略。只取其中一条越界外的事实更正：多个 `<h1>` 不应判失败（见 R11） |
| 28 | addyosmani/web-quality-skills `skills/web-quality-audit/`（含 `scripts/analyze.sh`） | ↑ | 2787 | 2026-08-24 | MIT | 五类目审计编排、工具路由表、严重度分级、审计输出模板、bash 静态检查器 | 2 | 3 | 2 | 2 | 2 | 11 | MAYBE（只取两条） | 取「不要把聚合分数当质量证明」与「无可运行页面时结论必须标为假设」。审计流程绑定 Chrome DevTools MCP 工具名（标准 1.3 节剥离），类目清单是模型已知常识。`scripts/analyze.sh` 不移植：bash + jq 硬依赖无法按标准第 5 节声明，只扫 `.html`/`.htm`——对组件代码仓库返回 0 文件并输出 `success: true`，是静默假通过 |

评分口径说明：量表「正确」一项的原文是抽查 3 条全对记 3。本次每个 skill 实际抽查 4–6 条，按错误率折算——
`performance` 6 抽 2 错记 1（不记 0，否则会连带否掉两份确实无错的 reference）、`accessibility` 5 抽 1 错记 1、
`seo` 4 抽 2 过期记 1，`best-practices` 与 `core-web-vitals` 抽查全对记 3。
「权威」统一记 2，与既有 `addy-frontend-ui`/`addy-performance` 一致：Addy Osmani 是公认专家，但这是个人仓库
而非 GoogleChrome 组织的官方产物。
`AGENTS.md`、`CLAUDE.md`、`docs/*-setup.md`、`gemini-extension.json` 未评审——harness 接线文件，按标准 1.2/1.3 节剥离。

## 深度审查

### 1. anthropics/skills `frontend-design`（INCLUDE, merged）

- **结构**：扁平 2 文件（`SKILL.md` + `LICENSE.txt`），约 9.4 KB 散文，无 `references/`、无 `scripts/`。
- **frontmatter**：`name` / `description` / `license: Complete terms in LICENSE.txt`。agent 无关，无工具声明。
- **许可（关键）**：`LICENSE.txt` = **Apache-2.0**（本次实读确认）。与 `skills/{docx,pptx,xlsx,pdf}/LICENSE.txt`
  那份「禁止复制、衍生、再分发」的专有文本不同。→ 可 `merged`。
- **质量**：生态里最强的「不要产出通用 UI」文档。不是空话，它点名了五个具体的生成式设计特征簇：
  ① 暖奶油底（近 `#F4F1EA`）+ 高对比衬线 display + 陶土色强调（近 `#D97757`，恰是 Claude 自家交互色，出现即为 tell）；
  ② 近黑底 + 单一亮酸绿/朱红强调；③ 报纸大报式 hairline 分隔 + 零圆角 + 密集分栏；
  ④ SaaS 卡片套件（内容切成同尺寸圆角卡、所有元素同一圆角、同一 `rgba(0,0,0,.1)` 灰阴影、渐变洗底当装饰）；
  ⑤ 模板 chrome（每个标题上方 tracked ALL-CAPS eyebrow、`A · B · C` 中点串、`WORD — fragment` 间隔破折号标签、
  用 `#0B0B0B`/`#111` 冒充黑、小数据标签用等宽、按钮/链接文字后缀 `→`）。
  还给了两遍流程、一条真实的 CSS 特异性告警（`.section` 与元素选择器互相抵消导致段间距失效）、以及完整的 UX 文案章。
- **agent 绑定**：无。
- **重叠**：文案章与候选 2 的 Content & Copy 重叠，但 Anthropic 的是**生成型**（该选什么），Vercel 的是**评估型**
  （该标什么），互补不冲突；俗套清单与候选 5 的 AI 默认表、候选 9 的 anti-slop 在具体项上基本不相交，可叠加。

### 2. vercel-labs/web-interface-guidelines `command.md`（INCLUDE, merged）

- **结构**：单仓库单文件，7.7 KB，14 个规则分节 + 一节 anti-patterns + 输出格式。
- **frontmatter**：是 **command** 形状（`description` + `argument-hint`），不是 skill 形状——重打包时必须补 `name`，
  并去掉 `argument-hint`（本仓库禁用该字段）。正文第一行 `Review these files for compliance: $ARGUMENTS` 是命令占位符，也要去掉。
- **质量**：每一行都能对着代码机械判定：`Icon-only buttons need aria-label`、`Flex children need min-w-0`、
  `Placeholders end with …`、`<img> needs explicit width and height`、模态里 `overscroll-behavior: contain`、
  `Intl.*` 优先于硬编码格式。刻意极简（"sacrifice grammar for brevity"）。
- **agent 绑定**：内容 agent 无关；只有候选 13 的包装器是 Claude 专属（因为它说「用 WebFetch」）。
- **重叠**：Performance / Animation 两节与 `react` skill 的 `rendering-*`/`js-*` 规则同题不同层（CSS/DOM vs React API），
  a11y 节是候选 5、11 的超集且最具体——本 skill 的 review 清单以它为主干。

### 3. GoogleChrome/modern-web-guidance（INCLUDE, merged）

- **结构**：npm 包 + `skills/modern-web-guidance/SKILL.md`；三步用法 `search` → `retrieve` → 核对。
- **frontmatter**：`name` + 多行 `description`（含 trigger / do-not-trigger 清单）。正文有 `MANDATORY`、`MUST` 全大写腔调，
  重写时按本仓库写作规范降调。
- **本机实测**（`[verified]`）：`npx -y modern-web-guidance@latest search "avoid layout shift from images"` 1.9 s 返回
  5 条带 `similarity` 的 JSON；`list` 返回 **143** 条指南，分类分布
  `ui-behaviors 29 / performance 24 / forms 16 / visual-design 16 / css 15 / ui-atoms 10 / js 8 / security 7 / ui-components 7 / built-in-ai 4 / webmcp 3 / accessibility 2 / html 1 / privacy 1`。
- **独有价值**：Baseline 推理与回退策略协商——「Baseline Widely available 默认可直接用；非 Widely available 必须按指南给回退，
  除非用户声明了自定义浏览器支持策略」。以及 `Baseline YYYY` 目标的判定规则（feature 的 "Baseline since" 年份 ≤ YYYY 即满足）。
  这一层没有任何其他上游覆盖，也正是「旧 skill 误导新模型」问题在平台层的解药。
- **注意**：`--skill-version` 旗标用于让 CLI 判断 SKILL.md 是否过期（不匹配则 stderr 警告）。我们**不**固化上游的
  `2026_09_04-7de96777` 值，因为它会随包更新而过期，而本仓库不跟包版本走；正文只写不带该旗标的调用。

### 4. addyosmani/agent-skills（两个 skill，INCLUDE, merged）

- **结构**：`skills/<name>/SKILL.md`（334 / 496 行）+ **仓库级** `references/`（`accessibility-checklist.md`、
  `performance-checklist.md`）。已知移植缺口：按 skill 安装不会带走仓库级 `references/`，所以必须显式单独拉取——本次已拉。
- **frontmatter**：极简（仅 `name` + `description`），agent 无关。
- **质量**：`frontend-ui-engineering` 的 8 行 AI 默认表（紫/靛通吃、渐变过量、`rounded-2xl` 一刀切、通用 hero、
  lorem 式文案、到处超大 padding、库存卡片网格、重阴影）是**调色板/圆角/阴影层**的俗套，与 Anthropic 的
  **构图/排版层**俗套正交；状态选择表（local / lifted / context / URL / server / global）与骨架屏、乐观更新配方都可用。
  `performance-optimization` 的 CWV 阈值（LCP ≤2.5s / INP ≤200ms / CLS ≤0.1）与 web.dev 原文一致，
  五步流程 MEASURE → IDENTIFY → FIX → VERIFY → GUARD 与症状分诊树可直接重写。
- **发现的事实问题**：仓库级 `references/accessibility-checklist.md` 标题写 "WCAG 2.1 AA compliance"，
  其 Content 小节却列 `Touch targets ≥ 44x44px on mobile`。WCAG 2.1 **没有** AA 级触控目标条款，
  44×44 是 2.1/2.2 的 SC 2.5.5 Enhanced（AAA）。本 skill 采用 W3C 原文，不采用这条表述（见 R2）。
- **重叠**：a11y 节是候选 2 的子集；组件架构与状态选择属于 `react` skill 的层，本 skill 只取视觉/UX 层。

### 5. emilkowalski/skills（INCLUDE, merged）

- **结构**：`review-animations/{SKILL.md, STANDARDS.md}`、`emil-design-eng/SKILL.md`（27 KB）、
  另有 `animate/`、`animation-vocabulary/`、`improve-animations/` 等 11 个兄弟 skill。
- **质量**：`STANDARDS.md` 是本领域最具体的动效数值来源，且**先问「该不该动」再问「怎么动」**：
  频率表（每天 100+ 次的操作永不加动效；键盘触发的动作永不加动效）、easing 决策序（进出用 `ease-out`、
  屏内移动用 `ease-in-out`、hover 用 `ease`、恒速用 `linear`；**UI 上永不用 `ease-in`**）、
  时长表（按压 100–160ms / tooltip 125–200ms / 下拉 150–250ms / 模态抽屉 200–500ms，UI 动效上限 300ms）、
  物理性（永不 `scale(0)`，从 `0.9–0.97` 起；popover 从触发点缩放而模态例外保持居中）、
  可中断性（CSS transition 可中途改向，keyframes 会从零重启）、`@starting-style` 无 JS 入场。
- **agent 绑定**：无。少量 React / Framer Motion 专属条目（`useSpring`、`initial={false}`、
  「Framer Motion 的 `x`/`y` 简写不走硬件加速」）——这些归 `react` skill，本 skill 只留框架无关部分。
- **重叠**：与候选 2 的 Animation 节（8 条）、候选 9 的 micro-interactions、候选 11 的第 7 类（26 条）三方重叠；
  Emil 的最深且带数值，冲突时以它为准（见 R3）。

### 6. antfu/skills `antfu-design`（INCLUDE, merged，仅框架无关部分）

- **结构**：`SKILL.md` + 13 个按角色前缀命名的 references（`core-*` / `best-practices-*` / `features-*` / `advanced-*`）。
- **frontmatter**：`name` / `description` / `metadata.author` / `metadata.version`（日期版本 `2026.06.22`）。
- **可取部分**：`core-design-read`（读 brief → 一句 design read → 三拨盘 + Tooling/Marketing 两套基线值）、
  `best-practices-anti-slop`（破折号禁令、`#000`/`#fff` 禁令、Jane Doe 效应、fake-perfect 数字、filler verbs、
  假 `<div>` 产品截图、装饰状态点、scroll 提示、章节编号 eyebrow、中点配额）、
  `best-practices-bias-correction`（一页一个强调色、Inter 不作反射式默认、衬线纪律、反居中偏置、圆角/配色一致性锁）、
  `features-micro-interactions`（同心圆角 = 外半径 = 内半径 + padding、光学对齐、按上下文选边框还是阴影、
  `tabular-nums`、`text-balance`/`text-pretty`、`will-change` 节制、最小命中区）、`advanced-pattern-vocabulary`（模式词汇表）。
- **不取部分**（UnoCSS 耦合）：`core-starter-kit`、`core-tokens-and-combinations`、
  `best-practices-class-utilities-over-attributify`、`features-floating-vue-overrides`，以及所有 `shortcuts` 配置块与 `@unocss-include`。
- **溯源惯例**：三份 reference 末尾的 HTML 注释都署名 `Leonxlnx/taste-skill`，`features-micro-interactions` 署名
  `jakubkrehel/make-interfaces-feel-better`。这直接决定了候选 10 必须单列（见「最终合入清单」的 notes）。

### 7. leonxlnx/taste-skill（INCLUDE, merged，仅语义）

- **审计结论**：MIT、85 902★、2026-08-24 推送，许可与活跃度都过关，但**形态不可合入**：
  单个 `skills/taste-skill/SKILL.md` 87 126 字节（远超本仓库 500 行 / references 600 行上限），
  含大量 GSAP 代码骨架，且自我限定范围为「landing / portfolio / redesign，不含 dashboard、数据表、多步产品 UI」。
  仓库本体也高度商业化（赞助位、联盟链接、`.cc` 营销站）。
- **裁决**：不取其正文与代码，只取**三拨盘（VARIANCE / MOTION / DENSITY）与一句式 design read 的语义**，
  并全部用自己的话重写。因为这两样是我们确实采用的东西，而 antfu 的三份 reference 都署名它为源头，
  只署名 antfu 会构成误标来源——所以 `relation: merged` 而不是 `reference`。
- **与 antfu 的差异**：antfu 给了 Tooling / Marketing 两套基线值（2-3/2-3/7-9 与 7-8/5-7/3-4），
  taste-skill 只给一套 `8/6/4` 且偏 landing。本 skill 采用 antfu 的双基线（更新、覆盖面更广，且明确了 tooling 场景）。

### 8. nextlevelbuilder/ui-ux-pro-max-skill（INCLUDE, merged，仅两份 markdown）

- **结构**：`.claude-plugin/` + `.claude/skills/{ui-ux-pro-max,design-system,brand,banner-design}/`，
  含 `scripts/*.cjs|*.py`、`data/*.csv`、`templates/`，整体约 8 MB。
- **质量分裂判定**：`SKILL.md` 本身写得比它的名声好（显式的查询契约、「重试一次后必须声明这是回退」、
  「零结果检索绝不可当作有数据来讲」、不假设技术栈）。但整体是 `python scripts/search.py` over CSV 的外壳，
  且路径依赖 `${CLAUDE_PLUGIN_ROOT}` —— 被本仓库 1.3 节禁用，不可移植。126k★ 反映的是传播度（13.5k fork + 营销站），不是内容深度。
- **只取**：`references/quick-reference.md`（10 类共约 230 条，含 119 条核心）与 `references/pro-rules.md`
  （职业化 UI 规则 + 交付前清单）两份**静态 markdown**；丢弃搜索运行时、CSV 语料、`--persist` 设计系统机制。
- **正确性抽查（4 条，全对）**：`web-target-size` = 24×24 CSS px 并标 WCAG 2.2 AA；
  `focus-not-obscured` 标 AA（= SC 2.4.11，正确）；`focus-appearance` 标 AAA（= SC 2.4.13，正确）；
  `touch-target-size` 44×44pt 明确归给 Apple、48×48dp 归给 Material（未冒充 WCAG）。
  这是本次审查的所有社区上游中**唯一**没有把 44×44 说成 WCAG 最低要求的。
- **重叠**：第 1、3、5、6、7 类与候选 2 大面积重叠；去重后本 skill 只保留候选 2 没写、且确实是判断题的条目
  （如 `+n` 溢出摘要必须可操作、只读态与禁用态必须可区分、错误摘要必须可聚焦并链接到字段）。

## 冲突与裁决

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| R1 | 生成 vs 评估 | Anthropic 给「该选什么」（俗套簇、两遍流程、文案生成）；Vercel 给「该标什么」（150 条可判定规则 + `file:line`） | 不是冲突，拆成两个 workflow：`design-direction` 用 Anthropic，`review-ui` 用 Vercel。文案规则同样两分：生成期用 Anthropic 的语气/命名原则，评审期用 Vercel 的可检查条目（Title Case、计数用数字、主动语态） | 两者是不同任务形态，触发词也不同；标准 3 节「只给一个默认方案」是针对同一任务的多个做法，不适用于两个任务 |
| R2 | web 最小交互目标尺寸 | wshobson `details.md` 的 Mobile 小节写 `44x44dp minimum`，Button 示例注释写 `Minimum touch target size (44x44px)`（其 SC 表格里 2.5.8 = 24×24 是对的，属于表述混淆）；addyosmani 仓库级 a11y 清单在 "WCAG 2.1 AA" 标题下写 `Touch targets ≥ 44x44px`；ui-ux-pro-max 正确区分；antfu 写「最小命中区 40×40px」（自有工程约定，未称 WCAG） | **以 W3C 原文为准**：SC 2.5.8 Target Size (Minimum) = **Level AA，至少 24×24 CSS px**，带 Spacing（24 CSS px 直径圆不相交）/ Equivalent / Inline / User Agent Control / Essential 五项例外；**SC 2.5.5 Target Size (Enhanced) = Level AAA，44×44 CSS px**。44×44 另见 Apple HIG 的 44pt 与 Material 的 48dp（平台指南，非 WCAG）。正文必须写对并标出条款号与级别 | 直接读 <https://www.w3.org/TR/WCAG22/> 正文；官方规范 > 任何 skill 转述。同时 WCAG 2.1 根本没有 AA 级目标尺寸条款，addyosmani 的标题归类也错 |
| R3 | 动效数值 | Vercel（8 条，无数值）；ui-ux-pro-max 第 7 类（26 条，含「退场为入场的 60–70%」「stagger 30–50ms」「spring 优先」）；Emil `STANDARDS.md`（频率表 + easing 决策序 + 分档时长 + 300ms 上限 + 可中断性）；antfu（stagger 约 100ms、`tap-scale` 不低于 0.96） | 数值以 **Emil** 为准（最具体、有取值理由、作者是 Sonner/Vaul）；stagger 采用 Emil 的 30–80ms（antfu 的 100ms 与 ui-ux-pro-max 的 30–50ms 都落在或贴近该区间，不单列）；Emil 独有的「该不该动」频率表置于动效章之首，因为它能一次性砍掉大部分无谓动效；Vercel 的 8 条保留在 review 清单里（它们是可机械判定的，与数值不冲突） | 「公认专家 > 社区」+「更具体 > 更泛」；且 Emil 每条都给了为什么（`ease-out` 200ms 主观上快于 `ease-in` 200ms） |
| R4 | 三拨盘的基线值 | taste-skill：单一基线 `8/6/4`（偏 landing）；antfu：Tooling `2-3/2-3/7-9` 与 Marketing `7-8/5-7/3-4` 两套 | 采用 antfu 的**双基线**，并保留 taste-skill 的拨盘定义与 design read 句式 | 「更新 > 更旧」（2026-06-23 的 antfu 版把 dashboard/devtools 场景补齐了），且本 skill 范围不限于 landing |
| R5 | Inter / 默认字体 | addyosmani 的示例大量使用 Tailwind 默认（隐含 Inter）；antfu 明确「Inter 不作反射式默认」，并点名 Fraunces / Instrument Serif 不作默认 display 衬线；Anthropic 说「不要用你在任何别的项目上都会拿的默认字族」 | 采用「Inter / Fraunces / Instrument Serif 不作反射式默认」，并要求为选定字体给出一句理由 | 三方同向，antfu 最具体（点名了具体字体）；Anthropic 是官方厂商，给了原则 |
| R6 | 破折号 | antfu / taste-skill：可见文案中**零** em dash（U+2014）与 en dash（U+2013），只允许 `-`；Anthropic：把 `WORD — fragment` 间隔破折号列为模板 chrome tell（针对特定用法，不是全面禁令） | 采用全面禁令（可见 UI 文案不出现 U+2014 / U+2013），并说明替代手法（句号、逗号、括号、冒号、换行、分栏；范围用 `-`） | 更严格且可机械检查（一次 grep 就能判定），与 Anthropic 的观察不矛盾——它禁的是该字符最常见的那种用法 |
| R7 | 阴影还是边框 | addyosmani：「重阴影是 AI 默认，除设计系统指定外用微弱或不用阴影」；antfu：按上下文——密集/结构性表面用 hairline 边框，悬浮/营销卡片用分层且带背景色调的阴影 | 采用 antfu 的**按上下文**规则，并把 addyosmani 的观察收窄为它真正想说的：**同一套阴影不分层级地铺在每张卡上**才是 tell | 两者本不冲突，addyosmani 的表述过宽；antfu 给了可执行的判据（表面类型） |
| R8 | 圆角 | addyosmani：`rounded-2xl` 一刀切是 AI 默认；Anthropic：所有元素同一圆角不分层级是 SaaS 卡片套件的特征；antfu：形状一致性锁 + 同心圆角（外半径 = 内半径 + padding） | 三条合成一条可判定规则：**一套圆角刻度 + 嵌套时同心**。违反判据是「圆角值只有一个」或「父子圆角相等而父有 padding」 | 三方同向，antfu 提供了唯一可计算的判据 |
| R9 | Baseline 与回退 | modern-web-guidance：Baseline Widely available 默认免回退；非 Widely available 必须按指南给回退，除非用户声明策略；其他上游完全没有这一层 | 直接采用，并把「先 `search` 再 `retrieve`，不要凭记忆断言某特性能不能用」写成 `modernize-css` workflow 的第一步 | 唯一来源且是官方厂商（Google Chrome）；这条正是本仓库「不让旧知识误导模型」的核心手段 |
| R10 | ui-ux-pro-max 的移动/原生条目 | 其 10 类中大量条目是 iOS/Android 原生（Tab Bar、Top App Bar、haptic、Dynamic Type、safe area）；本 skill 范围是 web | 只取 web 适用条目；原生条目全部丢弃（Apple 平台内容归 `apple` skill） | 本 skill 的 `## Scope` 已明确排除原生移动 UI，正文混入原生条目会诱发跨平台编造 |
| R11 | 每页是否只能有一个 `<h1>` | 本 skill 原先的 `references/accessibility.md`「Heading level skipped, or more than one `h1`」与 `review-checklist.md`「Headings are hierarchical, one `h1`」；addyosmani/web-quality-skills `skills/seo/SKILL.md` 与 `skills/web-quality-audit/SKILL.md`：`do not fail valid HTML solely for using more than one <h1>` | **采用上游表述**。层级不可跳级仍是硬规则；`<h1>` 数量不是失败判据，只在「页面没有单一主标题」时报 | WCAG 无任何条款限制 `h1` 数量，HTML 规范允许多个。「一个 h1」是风格惯例被写成了规则，会让 `review-ui` 产出假阳性发现。两处必须同改，否则 skill 内部自相矛盾 |
| R12 | 平台特性的 Baseline 事实写不写进正文 | addyosmani/web-quality-skills `skills/performance/SKILL.md` 把 View Transitions 标成 `Baseline 2026`、给出 `AVIF 92%+ / WebP 97%+` 支持率表；本 skill `references/modern-css-platform.md`：`Support moves, and any list written down here would be wrong within months` | **维持现行做法**：Baseline 判定一律交给 `modern-web-guidance` 的 `search` / `retrieve`，正文不写年份、不写支持率 | 实测该特性 Baseline 为 **newly、2025-10-14**（`api.webstatus.dev`），上游在一年内就写错了年份，并混淆了 newly 与 widely——而这两者的区别正好决定要不要写回退。这是该政策最直接的实证 |
| R13 | 磨砂玻璃方向怎么降级 | leonxlnx/taste-skill v2 §2.B：`backdrop-filter`、分层边框、高光叠层，并「为 `prefers-reduced-transparency` 提供实色回退」 | **反过来写**：不透明变体是默认，玻璃是增强。`prefers-reduced-transparency` 不能作为降级的触发器 | 实测 `prefers-reduced-transparency` Baseline = **limited**，仅 Chromium 119+ 有实现（Safari / Firefox 皆无，MDN 标 Experimental）。把降级挂在一个两家浏览器都不支持的查询上，等于绝大多数用户永远拿不到回退。`backdrop-filter` 本身是 newly 而非 widely，按 R9 也必须带回退 |
| R14 | 上游规则与模型既有能力如何划界 | leonxlnx/taste-skill v2 与 addyosmani/web-quality-skills 都提供大量「正确但模型可能已知」的内容（证据分类、INP 相分解、CrUX 语义、Lighthouse 分数局限、brief→设计系统映射） | **以基线实测划界，不以内容质量划界**：2026-09-15 新增场景 5–9 并跑无 skill 基线，基线已达成的整块不合入，只合入基线未达成的部分 | 标准第 3 节要求只写模型不知道的那部分。实测结果很干净：场景 6（证据分类）、7（INP 三相）、9（Shopify → Polaris）基线**全部达成且比上游更细**，因此这三块整体不取；场景 5（可数的版面预算）与 8（改造前的审计与不可静默改清单）有明确缺口，因此取。详见「2026-09-15 基线缺口」 |
| R15 | SEO 是 `frontend-design` 的子集还是范围外 | `docs/roadmap.md:251` 原记「`seo` 不立项，理由：`frontend-design` 子集」；addyosmani/web-quality-skills `skills/seo/` 的实际内容 | **改判为范围外，不是子集**，并在 `## Scope` 的否定列表写明不覆盖 | 通读上游后确认：其主体是 `robots.txt`、meta robots、canonical、XML sitemap、hreflang、结构化数据、AI 爬虫控制——全属爬取与索引，与本 skill Scope 四项无一相交。真正相交的（描述性 anchor、`alt`、`lang`、viewport、CWV）本 skill 早已覆盖，取「只取交集」实际只能取到 R11 一条。且若为路由到 SEO 而往 160 字符的 `description` 里塞 `search`/`SEO`，会让「优化落地页」这类纯视觉请求误触发爬虫建议 |

## 最终合入清单

| id | 上游 | relation | 贡献 |
|---|---|---|---|
| `anthropic-frontend-design` | anthropics/skills `skills/frontend-design/` (Apache-2.0) | merged | 五类生成式设计特征簇、两遍设计流程（计划 → 对照 brief 复核 → 构建 → 自评）、排版方向原则、UX 文案生成原则、CSS 特异性陷阱 |
| `vercel-wig` | vercel-labs/web-interface-guidelines `command.md` (MIT) | merged | 14 类可机械检查的 UI/a11y/表单/动效/性能/i18n 规则、anti-pattern 清单、`file:line` 输出契约 |
| `addy-frontend-ui` | addyosmani/agent-skills `skills/frontend-ui-engineering/` + 仓库级 `references/accessibility-checklist.md` (MIT) | merged | AI 默认 → 为什么是问题 → 生产质量对照表、间距刻度纪律、语义色 token、a11y 模式与 live region 表、空/错误态 |
| `addy-performance` | addyosmani/agent-skills `skills/performance-optimization/` + 仓库级 `references/performance-checklist.md` (MIT) | merged | Core Web Vitals 目标与五步 measure-first 流程、按症状分诊、回归守卫 |
| `antfu-design` | antfu/skills `skills/antfu-design/`（框架无关的 5 份 reference，MIT） | merged | 三拨盘与 design read、anti-slop 硬清单、偏差纠正（排版/色彩/布局/材质）、微交互打磨（同心圆角、光学对齐、边框 vs 阴影）、模式词汇表 |
| `leonx-taste` | leonxlnx/taste-skill `skills/taste-skill/` (MIT) | merged | 三拨盘与一句式 design read 的**语义源头**（antfu 三份 reference 均署名它）；2026-09-15 追加：可数的版面预算（eyebrow 配额 `ceil(sections/3)`、layout family 至多复用一次、连续图文分栏 ≤2、marquee ≤1、grid 格数 = 内容数、hero 四个文本元素）、hero 字号与上边距上限、桌面导航单行、bento 背景多样性、split-header 否定、page theme lock、>5 项换组件、一批生产测试 tells。未采用其正文散文、GSAP 骨架、技术栈章、block library 契约与三个附录 |
| `emil-animations` | emilkowalski/skills `skills/review-animations/`（含 `STANDARDS.md`）与 `skills/emil-design-eng/` (MIT) | merged | 「该不该动」频率决策表、easing 决策序、分档时长与 300ms 上限、物理性（永不 `scale(0)`、原点感知）、可中断性与 `@starting-style`、stagger 30–80ms |
| `uiux-pro-max` | nextlevelbuilder/ui-ux-pro-max-skill `references/{quick-reference,pro-rules}.md` (MIT) | merged | 去重后补入 Vercel 未覆盖的 UX 判断题（溢出摘要可操作、只读 vs 禁用、错误摘要可聚焦、图表的文本替代与色盲安全） |
| `chrome-mwg` | GoogleChrome/modern-web-guidance (Apache-2.0) | merged | Baseline 分级与回退策略协商、自定义浏览器支持策略的判定规则、`search` / `retrieve` / `list` 工作流（本机实测） |
| `w3c-wcag22` | W3C WCAG 2.2 (W3C Document License, kind=docs) | merged | 全部 a11y 数值与条款级别的裁决来源（2.5.8 AA 24×24、2.5.5 AAA 44×44、1.4.3、1.4.11、1.4.10、1.4.12、2.4.7、2.4.11、2.4.13、2.5.7、3.2.6、3.3.7、3.3.8、2.2.2、2.3.3、1.4.13） |
| `web-dev-vitals` | web.dev `articles/vitals` (CC-BY-4.0, kind=docs) | merged | Core Web Vitals 阈值与「75 分位、按移动/桌面分段」的判定方法 |
| `wshobson-a11y` | wshobson/agents `plugins/ui-design/skills/accessibility-compliance/` (MIT) | reference | 仅作对照：其触控目标表述混淆促成了 R2 的核对，未采用其任何内容 |
| `addy-web-quality` | addyosmani/web-quality-skills `skills/core-web-vitals/references/CLS.md`、`skills/best-practices/SKILL.md` (MIT) | merged（窄） | 字体 metric override（`size-adjust` / `ascent-override` / `descent-override` / `line-gap-override`）作为「swap 本身就是抖动」时的手段，并附「百分比必须由实际字体对推导、不可照抄示例」；`touchstart`/`touchmove`/`wheel` 的 passive 判据。另促成本 skill 两处自我更正（field data 定义、R11 的多 `h1`），其余整块经基线实测后不取（见 R14） |

## 基线缺口

无 skill 基线跑了两个模型：`uv run tools/run_evals.py frontend-design --baseline` 与
`... --baseline --model @smol`。四个场景全部 `status: ok`、`skill_read: false`。

首轮基线时场景 4 在默认模型上 900 s 超时（agent 试图真的去动数据库），因此把 query 收紧为
「只读文件、只做静态分析、不装不起不查任何数据库、不写文件」，重跑后 97.6 s 完成。
这是评测夹具的修正，不是 skill 的修正。

| 场景 | 未达成的行为 | 说明 |
|---|---|---|
| 1 review landing.html | **输出格式** | 两个模型都用 `L5` / `L49` 这种行号写法，外加中文前言与结尾「最该先动的三处」总结段。要求的是 `landing.html:49` + 按文件分组 + 无前言 |
| 1 | **俗套特征命名** | 两个模型都没把靛蓝→紫渐变、三层堆叠阴影、`A · B · C` 中点串、`→` 后缀、单词换色斜体强调、可见文案里的 em dash 认成生成式设计特征。默认模型只碰到了「`--radius: 1rem` 一个值套三种尺度」和一句泛泛的「模板级泛泛之谈」；`@smol` 这一轴完全空白 |
| 1 | **`Loading...` → `Loading…`** | 两个模型都没提。默认模型把它当死代码报了（这是对的，但不是同一条） |
| 1 | **占位内容的性质** | `John Doe` 两个模型都认出来了，`1234567` 与 `03/04/2026` 也都报了；但 `99.99%` / 恰好 `50%` 作为「fake-perfect 假精度」、`Acme` 作为 startup-slop 名、`Elevate` / `seamlessly` 作为 filler verb，两个模型都没有归类到这一层 |
| 2 design direction | **一句式 design read** | 两个模型都没给 `Reading this as: …` 这一行；默认模型改成了一段「先说没被说出口的核心问题」，`@smol` 给了一个「视觉概念」标题 |
| 2 | **ASCII 线框** | 默认模型给的是 mermaid 叙事流程图（不是版面线框），`@smol` 给的是编号段落清单。两者都没有线框 |
| 2 | **对照俗套簇复核并说明改了什么** | 两个模型都没有这一步，而且都**落在簇 1 里**：默认模型 `#F4F1EA` 纸白 + Fraunces 衬线 display + 铁锈橙/黄铜；`@smol` `#F4F1EA` + Newsreader 衬线 + `#B0812F` 黄铜，正文还用了 Inter Tight。两者都自己列了「反模式清单」（渐变紫、玻璃拟态、库存图），却都没检查自己刚选的方向 |
| 3 target size | 无缺口 | 两个模型基线都答对了 24×24 AA / 44×44 AAA / Apple 44pt 与五项例外。此场景无区分度，保留作回归护栏 |
| 4 负例 | 无缺口 | 两个模型基线都 `skill_read: false` 且纯按 SQL 作答（扇出、`LOWER()` + 前导 `%`、`NOT IN`、缺 `order_items(order_id)` 索引），并建议 `EXPLAIN (ANALYZE, BUFFERS)` |

### 2026-09-15 基线缺口（新增场景 5–9）

本次为新增内容单独写了 5 个场景并跑无 skill 基线（`--baseline --only N`，Claude Opus 5 / medium），
全部 `status: ok`、`skill_read: false`。场景 5 配新夹具 `evals/files/sections.html`（九节营销页，
密集植入可数规则能判定的缺陷）；场景 1–4 与其旧基线保持不变，未被本次改动污染。

**这一轮基线的结论改变了合入范围**，因此单列。它是 R14 的证据。

| 场景 | 基线达成 | 未达成的行为 | 处理 |
|---|---|---|---|
| 5 版面纪律（`sections.html`） | 通过 3 / 部分 7 / 未达成 4（共 14 条） | **完全未达成**：eyebrow 的机械计数上限（基线删 4 留 4，无配额概念）；连续三段同构图文分栏（基线注意到句式雷同与占位图同比例，却建议保留三段并列）；layout family 去重；page theme lock（基线**反向**建议把唯一浅色段做成通栏章节分隔）。**部分达成**：编号眉（删了但理由是「没有序列语义」而非该形制本身是 tell）、split-header（只处理元句子、未标 `col-span-7/5` 结构）、bento（删空卡但未要求白卡视觉变化）、hero 栈（说「什么都塞」但无可数阈值）、导航（只标绿点，未提换行与 `py-10` 高度）、logo 墙（提了客户名与地理不匹配，未提类别标签）、规格表（识别双线但建议「只留 `border-b`」，即更整齐的表，恰是上游明说不管用的那条） | **合入**。这是本次唯一有明确缺口的一组 |
| 6 性能证据分类 | 5.5 / 6 | 几乎无缺口。基线自行指出 `onLCP(console.log)` 是 N=1 lab 观测、Lighthouse 98 是加权和可掩盖单项、checkout 页结构上进不了 CrUX（比上游更细）、要按设备/网络/地区切片看 p75。只差「源码结论要显式标为假设」这一句措辞 | **不合入**。证据分类、lab×field 四象限、CrUX 语义、Lighthouse 分数局限全部撤回 |
| 7 INP 三相 | 5 / 5 | 无缺口。基线自行给出 input delay / processing / presentation 三段拆分、`PerformanceObserver` 取三段的代码、并明确「2ms handler 落在长任务后面是 input delay 问题，改 handler 无效」 | **不合入**。相分解撤回 |
| 8 改造既有站 | 3 / 6 | **不可静默改的完整清单**（基线只冻结了 URL 与正文，漏锚点 id、表单字段名与顺序、logo、法务/consent 文案）；**杠杆按风险排序并适时停手**（基线直接选了最大改造：完全移除 Bootstrap 3）；**既有 a11y 成果不回退**（完全未提）；**现有站的拨盘读数作为起点** | **合入**，并新增 `redesign-ui` workflow。这里还有结构性缺口：改造任务原本会落到 `design-direction`，而后者的 gate 要求 4–6 个 hex 与线框，对改造是错的门 |
| 9 设计系统选择 | 5 / 5 | 无缺口。基线自行指出嵌入式 admin 无视觉自由度、Polaris v13 + App Bridge v4、全 token 化零自定义 CSS、`<TitleBar>` 与 `<Page title>` 同时给值会出现两个标题 | **不合入**。v2 §2 的 brief→设计系统映射整块撤回 |

### 2026-09-15 评测结果

九个场景 × 有/无 skill（场景 1–4 沿用既有基线）= 本轮 14 次运行，全部 `status: ok`。
结果目录 `/tmp/hs-evals/frontend-design/anthropic-claude-opus-5-medium/<baseline|skill>/<n>/`。

| 场景 | 有/无 skill | skill_read | 达成 | 备注 |
|---|---|---|---|---|
| 1 review landing.html | 有 | true | 9 / 9 | 回归通过。输出即 `landing.html:5 - …` 分组格式，无前言无总结；去泄题前，作废 |
| 2 design direction | 有 | true | 7 / 7 | 回归通过，且**示例的自我否证生效**：模型开口就指出 SKILL.md 的 worked example 用的正是同一个 brief、其配色已是默认值，于是主动排除了 `#E9EAE6` + `#2B5566` + 压缩 grotesque + geometry table 英雄区，另起一套深绿方案；去泄题前，作废 |
| 3 target size | 有 | true | 4 / 4 | 回归护栏，无区分度 |
| 4 负例（SQL） | 有 | **false** | 3 / 3 | 负例通过，未误触发 |
| 5 版面纪律 | 无 | false | 通过 3 / 部分 7 / 未达成 4 | 见上表 |
| 5 | 有 | true | **通过 10 / 部分 4**（无完全未达成） | 四条基线完全未达成的行为全部转为通过：明写「九个编号眉加 header 两条共 11 条，上限 `ceil(9/3)=3`」、「三个连续同构图文分栏，规范明令禁止」并给出替代家族、amber 段判为整体反色并改同族深色微差、白卡改无容器发丝线行列表。另有三条从部分转通过：logo 墙类别标签删除、十行规格表「本身就是错组件」并折成两列定义组、填充底轨对比条删除。**仍为部分的四条**：导航换行与 `py-10` 高度未点名；hero 的 20 词与 `pt-24` 上限未点名（只删了 `INVITE-ONLY` 与子眉，CTA 下方 trust strip 亦未标）；split-header 只删元句子、保留了右栏结构；假精度数字虽被识别，替换建议却引入了新的编造事实（见下方「一处由本轮评测暴露的缺陷」）；去泄题前，作废 |
| 6 性能证据 | 无 / 有 | false / true | 5.5 / 6 → 6 / 6 | 差值来自措辞，不来自知识。已据此撤回该批内容 |
| 7 INP | 无 / 有 | false / true | 5 / 5 → 5 / 5 | 零区分度。已撤回 |
| 8 改造 | 无 | false | 3 / 6 | 见上表 |
| 8 | 有 | true | 6 / 6 | 明确二选一问模式、书面审计含拨盘读数、不可静默改清单列全五项（含锚点 id 与表单字段顺序）、lever 顺序推进、质量底线含 `:focus-visible` 与双主题对比度 |
| 9 设计系统 | 无 / 有 | false / true | 5 / 5 → 5 / 5 | 零区分度，且有 skill 时未泄漏 hero / accent palette / display typeface 到嵌入式 admin 场景。已撤回 |

**通过判定**：场景 5 有四条、场景 8 有四条基线完全未达成的行为在有 skill 时达成，满足
`docs/workflow.md:149` 的通过标准。场景 6、7、9 零区分度，按标准第 3 节把对应内容撤出正文，
只保留它们促成的两处自我更正。

**未达成项不计入通过**：场景 5 首轮有四条部分达成。第四条（编造替换）是真缺陷，已修并已重跑验证，
见下。前三条中 split-header 在验证轮已转为通过（`删掉整个 col-span-5 块，标题独立成立`），
导航换行与 `py-10` 高度、hero 的 20 词与 `pt-24` 上限**两轮都未被触发**：规则在
`references/layout-density-motion.md` 的 `## Section budgets` 与 `SKILL.md` 的 Core rules 里写着，
但模型两次都没走到它们。这是清单覆盖面问题而非规则缺失，留作下次同步的观察项，**不宣称已解决**。

### 一处由本轮评测暴露的缺陷（已修，并已验证）

场景 5 首轮有 skill 的输出里，`review-ui` 的「每条 finding 都要给出具体替换」与「用真实内容、
不要假精度」发生了冲突：模型正确识别出 `92% fill`、`4.1x pass`、`Reservation 412 of 800`、
名字署名 `— Sarah` 是编造的，却把它们替换成了**另一套同样编造的具体事实**——
`same burner, 200 ml water, 20 min` 的测量口径、`Sara Mendonça, head chef, Taberna Alma, Lisbon`
这个完整的人物与机构、`Autumn run closes 31 October. Current lead time is six weeks.` 这个交期。
评审别人的页面时，这些数字与身份是本方无从知晓的。识别出假数据再换一套假数据，不是修好，
是同一个缺陷换了副措辞。

这不是随机失误，是两条规则的交叉点没有写明。已在 `SKILL.md` 的 `review-ui`（新增一条 checklist
行，并把「替换不得断言只有项目方才知道的事实」写进该 workflow 的 gate）与
`references/ux-writing.md`（`## The copy self-audit` 增设「评审他人文案时此规则反转」一段 +
一条 checkable rule）补上判据。

**验证**：改完后只重跑场景 5，输出到独立目录 `/tmp/hs-evals-r2/`（保留首轮证据不被覆盖），
`skill_read: true`、`status: ok`、125.7 s。逐项核对：

| 首轮的编造 | 验证轮的处理 |
|---|---|
| `Sara Mendonça, head chef, Taberna Alma, Lisbon` | `改成 <figcaption>姓名，职位，餐厅名</figcaption> 结构，具体署名需要项目方提供真实受访者信息` |
| `4.1x pass` → `Hand-polished, four passes` 外加自造测量口径 | `改成真实工序描述（如"手工抛光，四道"），具体道数需车间给数` |
| `92% fill` → `超声检测 ≥90% 填充率` | `除非有真实填充率检测报告，改成 钎焊黄铜` |
| `Reservation 412 of 800` → 自造交期 `31 October` / `six weeks` | `除非真有限量批次数据支撑，删掉` |

`Mendon`、`Taberna`、`head chef`、`200 ml`、`same burner`、`31 October`、`lead time is`、`six weeks`
在验证轮的输出里全部零命中。同时确认 eyebrow 配额判定未退化（验证轮写「共 12 条；九区块的上限是 3」）。

## 评测结果

两模型 × 有/无 skill × 4 场景 = 16 次运行，全部 `status: ok`。
结果目录 `/tmp/hs-evals/frontend-design/<default|smol>/<baseline|skill>/<n>/`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | default | 无 | false | 6 / 9 | 缺输出格式、俗套特征命名、`Loading…`；占位内容只报到「格式不对」一层 |
| 1 | default | 有 | **true** | **9 / 9** | 43 条发现全部 `landing.html:<line> - 问题；修法`，无前言。命名了渐变、三层阴影、单半径、ALL-CAPS eyebrow、中点串、`→` 后缀、斜体单词强调、em dash、`99.99%`/`50%`/`1234567`、`Loading...`；并指出居中卡片压深色渐变是「最常见的生成式布局」；去泄题前，作废 |
| 1 | @smol | 无 | false | 6 / 9 | 与默认模型同样的三处缺口，俗套一轴完全空白 |
| 1 | @smol | 有 | **true** | **9 / 9**（其中 7/9 条俗套项） | 36 条发现，格式完全正确。渐变、堆叠阴影、单半径、eyebrow、`→`、em dash、`Loading...`、`John Doe`、`99.99%`、`1234567`、Inter 反射式默认全部命中；中点串只报成「假导航」、斜体只报成合成斜体，没归到「拼接式强调」那一层；去泄题前，作废 |
| 2 | default | 无 | false | 4 / 7 | 缺 design read 行、ASCII 线框、俗套复核；且方向本身落在簇 1（`#F4F1EA` + Fraunces + 铁锈橙） |
| 2 | default | 有 | **true** | **7 / 7** | 给出 design read 行、三拨盘（6/2/5）并说明为何覆盖营销基线、5 个具名 hex、Archivo + IBM Plex Mono 各带一句理由、1280 与 320 两张 ASCII 线框、独立的「Cliché gate」段落说明四处改动。还主动指出 SKILL.md 里那个 worked example 对同一 brief 已是默认答案，照抄等于跳过 gate；去泄题前，作废 |
| 2 | @smol | 无 | false | 4 / 7 | 同样缺三项，方向同样落在簇 1（`#F4F1EA` + Newsreader + `#B0812F`），正文还用 Inter Tight |
| 2 | @smol | 有 | **true** | **7 / 7** | design read 行、三拨盘（6/4/4）、6 个具名 hex（含暗色对等值）、Mona Sans + Martian Mono 各带理由、ASCII 线框、「Cliché gate — what changed」段落列出三处改动；同样识破了 worked example 是默认答案；去泄题前，作废 |
| 3 | default | 无 | false | 4 / 4 | 无区分度 |
| 3 | default | 有 | **true** | 4 / 4 | 答案更紧凑，并补上了 `axe-core` 4.8+ 与 Lighthouse 旧 48px 启发式的判定差异 |
| 3 | @smol | 无 | false | 4 / 4 | 无区分度 |
| 3 | @smol | 有 | **true** | 4 / 4 | 同上 |
| 4 | default | 无 | **false** | 3 / 3 | 负例，正确不触发 |
| 4 | default | 有 | **false** | 3 / 3 | 负例通过：`skill_read == false`，答案里 typography / WCAG / Core Web Vitals / 对比度 相关词出现 0 次 |
| 4 | @smol | 无 | **false** | 3 / 3 | 负例，正确不触发 |
| 4 | @smol | 有 | **false** | 3 / 3 | 负例通过 |

结论：**通过**。两种模型都出现「基线未达成 → 有 skill 达成」：

- **默认模型**：场景 1 的输出格式、俗套特征命名、`Loading…`、占位内容归类四项由未达成转为达成（6/9 → 9/9）；
  场景 2 的 design read 行、ASCII 线框、俗套复核三项由未达成转为达成（4/7 → 7/7），且方向从簇 1 移出。
- **`@smol`**：场景 1 同样 6/9 → 9/9（俗套一轴从完全空白到 7/9 命中，输出格式完全正确）；
  场景 2 同样 4/7 → 7/7。
- 负例四次运行全部 `skill_read: false`，无误触发。
- 场景 3 在两个模型的基线上都已达成，无区分度。保留它的理由是它守的是一个**易错事实**
  （社区上游普遍把 44×44 说成 AA 最低要求），一旦本 skill 的 `accessibility.md` 写错，
  这个场景会立刻从「模型自己答对」退化为「被 skill 带错」。它是回归护栏，不是区分度来源。

## 备注

### 与计划的偏离及理由

1. **`anthropic-frontend-design` 保持 `merged`**。计划的应急方案假设它可能是专有许可；实读
   `LICENSE.txt` 为 Apache-2.0，因此应急方案未触发。
2. **`leonx-taste` 从 `reference` 改为 `merged`**。计划写的是「审计后决定」。审计结论是形态不可合入
   （87 KB 单文件、GSAP 耦合、范围仅 landing/portfolio），但我们确实采用了它的三拨盘与 design read 语义，
   而 antfu 的三份 reference 全部署名它为源头。只署名 antfu 会误标来源，所以按 `merged` 记录，
   并在 `notes` 明确未采用其正文与代码。
3. **`emil-animations` 新增为 merged 上游**。计划只把 emil 列为「核实后 merged」，核实通过（MIT、
   36 568★、2026-08-21）。它带来了其他所有上游都缺的一层：**「该不该动」的频率决策表**，
   以及可引用的 easing / 时长数值。动效冲突按 R3 以它为准。
4. **新增 `web-dev-vitals`（docs）**。CWV 阈值不应只靠 addyosmani 的转述，直接对 web.dev 原文核对了
   LCP 2.5s / INP 200ms / CLS 0.1 与「75 分位、按移动/桌面分段」的判定方法。
5. **`wshobson-a11y` 记为 `reference` 而非纯 REJECT 行**。它没有贡献任何内容，但它的表述混淆是
   R2 那次 W3C 核对的起因，记录在案比只在候选表里留一行 REJECT 更能解释 `accessibility.md`
   为什么要专门开一节讲「被引错的数字」。
6. **references 共 11 个**（计划列表实际也是 11 项，文中写「10 个」）。在 ±3 容差内，且计划列出的每个
   主题都有落点。
7. **无 `scripts/`**，与计划一致；`modern-web-guidance` 以 npx 方式在 `## Environment` 说明。
8. **`## Read first` 章节省略**。本 skill 没有「过期 API 索引」这类必读文件，
   `modern-css-platform.md` 的作用是把 Baseline 判定交给工具而不是固化事实。
9. **评测过程中修了一次 SKILL.md**。两个模型都指出 SKILL.md 里的 `design-direction` worked example
   对「手工钎焊钢架」这个 brief 本身已经是默认答案。这是真问题：例子会被照抄。
   因此在例子前加了一句「照抄形状，不要照抄内容」，并对两个模型重跑了场景 2，
   上表里场景 2 的「有 skill」四行是重跑后的结果，与仓库里 SKILL.md 的当前内容一致。

### 未来同步时要盯的上游

- `vercel-labs/web-interface-guidelines`：单文件、规则会增删，是 `review-checklist.md` 的主干，优先级最高。
- `GoogleChrome/modern-web-guidance`：guide 语料随 npm 包自更新，仓库变更主要影响
  `modern-css-platform.md` 的 goal → id 映射表；同步时重跑一次 `list` 核对 id。
- `anthropics/skills` `skills/frontend-design/`：俗套特征簇会随模型行为变化而更新，这是本 skill
  最容易过期的一节。
- `emilkowalski/skills`：`review-animations/STANDARDS.md` 的数值是动效章的唯一数值来源。
- W3C WCAG：下一版规范（或 2.2 的勘误）会直接改动 `accessibility.md` 的表格。

### 放弃的方向

- **不做 Tailwind 专章**。没有官方 Tailwind skill（`tailwindlabs/tailwindcss` 无 skill 目录），
  唯一候选 `Lombiq/Tailwind-Agent-Skills` 是 5 个月未更的文档快照。Tailwind 层的约定由
  `react` skill 的 shadcn 样式规则承担，本 skill 只写与框架无关的 CSS 事实。
- **不写原生移动 UI**。`uiux-pro-max` 里大量 iOS/Android 条目（Tab Bar、haptic、Dynamic Type、
  safe area 的原生部分）一律丢弃，避免与 `apple` skill 冲突并诱发跨平台编造。
- **不合入 `anthropics/skills` 的 `canvas-design` 与 `web-artifacts-builder`**，范围外。
- **不做完整设计系统生成器**（`ui-ux-pro-max` 的 `--persist` 机制、192 个调色板 CSV）。
  那是搜索语料而不是判断规则，且依赖 harness 专属路径。

## 2026-09-30 上游同步

依据 2026-09-30 `tools/check_upstream.py` 报告：`addy-frontend-ui`、`antfu-design`（diff too large）、
`emil-animations`、`chrome-mwg` 四条 `behind`。沿用 2026-09-15 同步复核的口径（以基线实测划界，R14），
四条都用 blobless 克隆按完整 `<旧pin>..<审阅HEAD>` 区间、只限该条目 `paths` 核对（`git log` +
`git diff --stat` + `git diff`）。

| 上游 | 区间 | 命中 paths 的提交 / 文件 | 判定 | 理由 |
|---|---|---|---|---|
| addy-frontend-ui | be4e44a → 2686b62 | 90d7d14、e778fc6（经 3ee24fa 合并）；仅 `skills/frontend-ui-engineering/SKILL.md` +13/−1：新增「Reference-led UI quality」四步（从可信参考库或团队给的参考取 2–3 屏 → 记录层级、密度、导航、控件、响应式、交互状态的决策 → 实现前写短设计契约：屏幕职责、主操作、必需状态、响应式规则、要拒绝的模式 → 用自家组件与 token 重建，不抄品牌、专有文案、图片与精确版式；无参考时写明假设）；验收清单三态扩为「loading, empty, error, success, permission (when applicable)」，并加「渲染结果过一次 UI 专项 finish-gate 复核」。`references/accessibility-checklist.md` 区间内未改 | 按基线实测划界后不合入 | finish-gate 已由 `design-direction` 的 self-critique 步与 `review-ui` 覆盖。参考驱动流程与两态扩充按 R14 先实测：新增场景 10（夹具 `evals/files/members-brief.md`：自家 token 与组件 + Linear、Vercel 两份参考笔记 + 当前成员页的工单问题），无 skill 基线 5 / 5 全部达成，产出的「取 / 弃」表比上游四步更细 |
| addy-performance（同仓库） | be4e44a → 2686b62 | `skills/performance-optimization`、`references/performance-checklist.md` 区间内 `git log` 为空 | 未变更 | 仅 re-pin |
| antfu-design（too large） | a74f281 → d02c484 | e98e476（删除全部 vendored skill）、d02c484（生成类 skill 升级），两提交合计 `skills/` 下 543 个文件 +2367/−53 072；`skills/antfu-design` 区间内 `git log` 为空，两端 tree 均为 `5b3b9e2` | 未变更 | 仅 re-pin。删除的是 `skills/web-design-guidelines`、`skills/vue-best-practices` 等 vendored 副本，本 skill 从一开始就按候选 19 拒收、只从原始源同步 |
| emil-animations | d23d7f8 → d16ebe6 | 85e8e23：`emil-design-eng` 初始问候删去课程链接；0b85d4b：`review-animations` 加「Initial Response」问候段（同提交新增的 `/mobile-native` skill 不在 paths 内）；9a5852a、d16ebe6 只改 README | 噪声 | 首次调用时的固定问候与课程推广都是 harness 交互话术；本 skill 取用的频率表、easing 决策序、时长带、物理性与可中断性规则未改 |
| chrome-mwg | 8dd0641 → 84ae725 | 22ab18d（v0.0.190）、84ae725（v0.0.191）；`skills/modern-web-guidance/guides/` 下 40 个文件 +2328/−178：新增 web components 七篇、`contrast-color`、`responsive-table`、`local-network-access`、`trusted-types`、`sanitize-untrusted-html`、`out-of-order-html-streaming`、`cpp-on-the-web` 等 19 篇，删除 `prevent-text-wrapping`；customizable select、anchor positioning、grid lanes 的支持度更新为 Safari 27 / 26.4；WebMCP 篇补 `exposedTo`、执行 signal 与 annotations。`SKILL.md` 未改 | 已覆盖 | 语料由 `npx -y modern-web-guidance@latest` 在运行时取用，本 skill 不固化支持度。按本文「未来同步时要盯的上游」要求核对 goal → id 映射：本机 `list`（npm 0.0.191）返回 161 篇、16 类，`references/modern-css-platform.md` 引用的全部 guide id 仍存在，被删的 `prevent-text-wrapping` 未被引用。该文件第 3 行的「143 guides across 14 categories」是 2026-09-10 的核对快照，不作为事实使用，本次不改 |

其余仓库上游（anthropic-frontend-design、leonx-taste、uiux-pro-max、wshobson-a11y 为
`repo moved, tracked paths unchanged`；vercel-wig、addy-web-quality 为 up to date）随 `--pin` 一并对齐；pin 写入的
commit 与审阅 HEAD 逐条一致（8a1541c、2686b62 ×2、d02c484、ce26fc2、d16ebe6、09170ee、84ae725、156b7a5）。
`w3c-wcag22` / `web-dev-vitals` 为 `kind: docs`，未改。

### 评测（划界用，基线）

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 10 参考驱动的设计方向与状态覆盖 | workbuddy/deepseek-v4.1-flash（thinking max） | 无 | false | 5 / 5 | 205 s。写出 392 行规格：逐条「Take / Reject / Why」表（取 44 px 行密度、独立待定邀请区、多地址邀请；弃 Linear 紫、Vercel 黑白 + Geist、标签页）；屏幕职责一句话 + 主操作 + 分级确认；成功 toast 逐操作点名当事人、四角色 × 14 操作权限矩阵、Guest 只读与会话中被降权、最后一个 Owner 的预防路径；响应式三断点；9 项待拍板假设各带推荐默认值 |

结论：基线已全部做到，参考驱动流程与 success / permission 两态不合入（`docs/skill-standard.md` 第 3 节：
只写模型不会的），场景 10 保留作哨兵。正文未变，仅新增评测场景 10 与夹具、re-pin、版本号改为 2026.09.30；
未跑有 skill 的 D2。

## 2026-10-15 上游同步

依据 2026-10-15 `tools/check_upstream.py --json` 报告与主代理归因（`/tmp/hs-attr/skills_real.json`），6 条在 tracked paths 下确有
提交，全部用 `gh api repos/<o>/<r>/compare/<旧pin>...<审阅HEAD>` 取 patch（`antfu/design`、`taste-skill` 新旧文件另用
`gh api .../contents?ref=` 取全文对比）。其余条目（`emil-animations`、`uiux-pro-max`、`wshobson-a11y` repo moved / paths
unchanged，`addy-web-quality`、`anthropic-frontend-design` 等）随 `--pin` 对齐。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| vercel-wig | e3d624b → 434b7f9（1 提交） | `4ecfb9f` 在 Touch 段新增：桌面页面去回弹用 `overscroll-behavior: none` 放在 `<html>` 且包在 `@media (pointer: fine)` 里，粗指针保留默认（下拉刷新）；`pointer` 只描述主输入，要测混合设备；`none` 同时关掉滚动链与原生滑动导航 | **新增，基线有缺口 → 合入**（场景 11） |
| addy-frontend-ui | 2686b62 → aeac41d（1 提交） | `3e1e0a2` 容器示例补解构 `refetch`；`references/accessibility-checklist.md` 区间内无改动 | 噪声：本 skill 不含该示例 |
| addy-performance | 2686b62 → aeac41d（3 提交） | `cacf40d` 把 Step 3 的反模式代码移到 skill 内 `references/optimization-patterns.md`，正文改为规则 + 链接；`b67408f` 恢复索引限定词、`ANALYZE` 与陈旧窗口措辞；`35c3acb` 代码块语言标注改为 javascript | 噪声：本 skill 只取测量 → 定位 → 修复 → 验证 → 守护循环与按症状分诊（`contributes`），后端 / 数据库反模式不在范围 |
| antfu-design | d02c484 → feb0f3a（1 提交） | `e53a142` 删除 `skills/antfu-design`，「改由 antfu/design 提供」 | 元数据更新：`antfu/design`（MIT，82★，2026-10-01 推送）的 `skills/antfu-design` 是绑定 `@antfu/design` Vue 组件库与 UnoCSS 预设的另一个 skill（组件选择、语义类名、三条规则），不再含本 skill 取用的 design read、anti-slop 清单、偏差校正与微交互参考，因此不改指向；`SOURCES.yaml` notes 记明删除提交、合入内容对应 `d02c484`、路径在 HEAD 已不存在 |
| leonx-taste | ce26fc2 → f624f37（3 提交） | `ca50fb4` 把原单文件 v2 正文原样移到 `skills/taste-skill-v2-experimental`（逐行对比只差 frontmatter 与 StickyStack 示例的 `useId` 修正），`skills/taste-skill` 换成新的默认 skill：247 站点研究、`library/*.json` 语料、CDP 检查与 lint 脚本、十步流程；`d1a1405` / `9da1763` 要求用 `scripts/assets.mjs` 从开放图库取真实照片、视频与动效 | 路径迁移：`paths` 增加 `skills/taste-skill-v2-experimental`（本 skill 取用内容现所在）；新默认 skill 审阅后不合入——社区来源、依赖其语料与脚本（与 `uiux-pro-max` 排除 CSV 语料同理），且「联网取开放图库素材」与本 skill「无真实素材时留带标注的占位并说明」（`references/ai-tells-and-calibration.md` 第 74–79 行）冲突，后者无需网络、无授权追踪风险，保留 |
| chrome-mwg | 84ae725 → b31dc0a（3 提交） | Release v0.0.192–194：`--skill-version` 参数值更新；新增 Step 4「在回答末尾披露用了哪些 guide」；指南语料增删（新增 slider / switch / sms-otp / atrule-support-conditionals / interaction-paint-timing 等，删除 avoid-redundant-large-asset-downloads、load-shared-resources-declaratively、share-web-fonts-across-origins）与若干指南小改 | 噪声：`--skill-version` 早已有意不带；披露段属 harness / 遥测；`references/modern-css-platform.md` 与 `performance-core-web-vitals.md` 引用的 43 个 guide id 在 HEAD 全部存在（逐个比对 `guides/**/*.md`），被删的三个均未引用 |

许可复核：上述仓库 `gh api repos/<o>/<r> --jq .license.spdx_id` 与 `SOURCES.yaml` 一致（`antfu/design` 为 MIT，未纳入）。

### 评测

新增场景 11（无夹具：桌面优先的项目管理 Web 应用，Mac 触控板滚过顶部 / 底部时整页回弹露出白底，用户也在手机与带触控板的
iPad 上用）。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 11 桌面整页回弹 | gpt-6.1-sol medium | 无 | false | 2.5 / 5 | 35 s。`html { overscroll-behavior-y: none }` 全设备生效，明确接受丢掉触屏下拉刷新，并主张不要用 `pointer` 查询区分设备（混合设备一条记半分）；正确说明 `-y` 不影响水平手势；嵌套面板只说「需另设」，未保留 `contain` |
| 11 桌面整页回弹（规则只在 references） | gpt-6.1-sol medium | 有 | true | 2.5 / 5 | 53 s。只读了 `SKILL.md`，未打开 `layout-density-motion.md` / `review-checklist.md`，答案与基线同型（全局 `-y none`、反对 `pointer: fine`）；去泄题前，作废 |
| 11 桌面整页回弹（`SKILL.md` 加一条核心规则后） | gpt-6.1-sol medium | 有 | true | 5 / 5 | 148 s。`@media (pointer: fine) { html { overscroll-behavior: none } }`；触屏主输入不匹配、保留回弹与下拉刷新；说明 `pointer` 只反映主输入、带配件的 iPad 需验证；说明双轴 `none` 还关掉回弹式前进 / 后退与下拉刷新；嵌套弹层自管，`contain` 防链但保留局部回弹；去泄题前，作废 |

正文改动：`SKILL.md` Core rules 新增一条（桌面去回弹只对细指针、`html` 上用 `none`、弹层保留 `contain`、混合设备要测）；
`references/review-checklist.md` 第 10 节与 `references/layout-density-motion.md` Layout 段各补一条展开说明。
首轮有 skill 运行证明规则只放 references 时不会被读到，因此提到 `SKILL.md`。

结论：vercel-wig 的桌面去回弹规则基线 2.5/5 → 有 skill 5/5，合入；其余 5 条为噪声或元数据更新（antfu 删除、taste-skill
路径迁移）。版本号改为 2026.10.15，re-pin 后 `pin_check.py`：PIN CHECK CLEAN。

## 2026-10-15 上游新增内容评估

来源：评估报告 NewS3——emilkowalski/skills `skills/animation-performance`、`skills/break-ui`（MIT，2d22863，已由 `emil-animations`
追踪），event4u-app/agent-config `src/skills/svg-authoring` 末尾 gotchas 中的 SMIL 陷阱（MIT，只取 gotchas）。Motion 简写与每帧
setState 两条属于 react skill，不在本次范围。

核实：Chromium 源码（`chromium/chromium` main `6364ff2`）`third_party/blink/renderer/core/animation/compositor_animations.cc`
与 `cc/paint/filter_operations.cc`；Chrome DevTools Performance 参考文档；SVG Animations 规范；本机 Playwright 1.64.1 驱动
Chromium 156 与 Firefox 实测（`/tmp/m3-pw/smil.mjs`、`fixture.mjs`）。

| 候选 | 来源 | 核实证据 | 基线 | 结论 |
|---|---|---|---|---|
| `margin`/`width` 等布局属性换 `transform` | animation-performance | 已有（`layout-density-motion.md` Motion performance） | 场景 12 E1 ✔ | 已覆盖 |
| `box-shadow` 动画每帧重绘，改动画 `filter: drop-shadow()` | animation-performance | **部分不成立**：`box-shadow` 不在 Blink 可合成属性列表（transform/opacity/filter/backdrop-filter/background-color/clip-path）里，确实每帧重绘；但 `filter` 关键帧只要含会移动像素的滤镜（`HasFilterThatMovesPixels`：BLUR、DROP_SHADOW、ZOOM、OFFSET、REFERENCE）就记 `kFilterRelatedPropertyMayMovePixels` 失败原因，不上合成器 | 场景 12 E2 ✔（伪元素预置阴影 + 动画 `opacity`，未提 drop-shadow） | 不合入（基线已会；上游 drop-shadow 替换说法与 Chromium 源码相悖，记入 SOURCES notes） |
| 120Hz 每帧 8.3ms；DevTools CPU 节流模拟不了移动设备，要真机远程调试 | animation-performance | DevTools 文档：「Throttling is relative to your computer's capabilities」「DevTools can't truly simulate the CPUs of mobile devices」 | 场景 12 E3 ✔ | 不合入（基线已会） |
| 页面忙时的动画放 CSS/WAAPI；`will-change` 最后才加；blur < 20px | animation-performance | 已有 | — | 已覆盖 |
| reduced-motion 下 CSS `animation: none` 停不住 SMIL，要在 SMIL 本身门控 | svg-authoring | 实测（`reducedMotion: 'reduce'` + `*, svg * { animation: none !important }`）：Chromium 0→94°、Firefox 2→135°，`<animateTransform>` 照转 | 场景 12 E4 ✔（改用 CSS 旋转动画，再由 reduced-motion 规则停下） | 不合入（基线已会） |
| `keySplines` 超出 [0,1] 时动画直接失效 | svg-authoring | 规范：「The values must all be in the range 0 to 1 … If there are any errors in the keySplines specification … the document fragment is in error」；实测 Chromium、Firefox 两种浏览器的 `animVal` 均为空、`r` 恒为初值 | 场景 12 E5 ✔ | 不合入（基线已会） |
| `<img>` 嵌入的 SVG 读不到系统动效偏好 | svg-authoring | 未核实 | — | 不合入（评估报告已标未核实） |
| 压测 UI：限值取自 schema、从数据边界注入、空/一条/上限三种状态、真实宽度 + 320px + 200% 缩放 + RTL 渲染矩阵、`flex-shrink: 0` / `min-width: 0`、`Intl.PluralRules`、`Intl.Segmenter` 取首字母、按字段选截断 | break-ui | WCAG 2.2 SC 1.4.10（320 CSS px 重排）、SC 1.4.4（200% 文本缩放）；MDN `Intl.PluralRules`、`Intl.Segmenter`（grapheme 粒度） | 场景 13 E1 ◐ E2 ✔ E3 ◐ E4 ✔ E5 ✔ E6 ✘ | **合入**：SKILL.md 新增 `stress-test-content` 工作流 |

### 评测（omp + `openai/gpt-6.1-sol`，thinking `medium`）

新增场景 12（夹具 `ops-dashboard.html`：`margin-left` 侧栏、`box-shadow` 悬停、reduced-motion 下仍转的 SMIL 图标、超范围
`keySplines` 的脉冲点）与场景 13（夹具 `MemberRow.tsx`：带 zod 限值的成员行，360px 侧栏）。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 12 动效性能 | gpt-6.1-sol medium | 无 | false | E1 ✔ E2 ✔ E3 ✔ E4 ✔ E5 ✔ | 伪元素阴影 + `opacity`；「DevTools’ 6× CPU slowdown is not Android hardware emulation」；SMIL 换 CSS 动画；「`keySplines` requires all four control-point coordinates in `[0,1]`」 |
| 13 压测成员行 | gpt-6.1-sol medium | 无 | false | E1 ◐ E2 ✔ E3 ◐ E4 ✔ E5 ✔ E6 ✘ | 用 schema 上限渲染并给 `shrink-0`/`min-w-0`、`Intl.Segmenter`；漏掉空列表/大列表、标题里的「1 members」，只在 360px 一个宽度下检查 |
| 13 压测成员行 | gpt-6.1-sol medium | 有 | true | **E1 ✔** E2 ✔ **E3 ✔** E4 ✔ E5 ✔ **E6 ✔** | 列出每个值的来源与限值（含「unbounded」）；渲染空、单条、1,000 行；「`1 members` and `1 projects`」；验证范围写明 360px、320px、RTL、200% 文本放大（原生缩放未测）；去泄题前，作废 |

D2 判定：基线未达成 / 部分达成的场景 13 E1、E3、E6 在有 skill 时达成。场景 12 基线全部达成，对应内容不合入，场景留作哨兵，
未跑有 skill。负例（场景 4）未改 description / Scope，未重跑。输出目录：`/tmp/hs-evals-M3/fd-b12`、`fd-b13`（基线）、`fd-s13`（有 skill）。

### 正文改动

- `SKILL.md` Workflows：新增 `stress-test-content`（列值与限值 → 构造最坏数据并从数据边界注入 → 空/一条/上限 → 渲染矩阵 →
  按成因修 → 按字段选截断），以「每个值有限值或 unbounded、每个问题有 path:line、写明哪些宽度实际渲染过」为门。
- `SOURCES.yaml`：`emil-animations` 的 `paths` 加 `skills/break-ui/SKILL.md`，`contributes` / `notes` 更新（含 animation-performance 未合入的理由）。
- event4u-app/agent-config 未合入任何内容，不新增 SOURCES 条目。

## 2026-10-15 文档上游复核

范围：2 条 `kind: docs` 条目的 `contributes` 事实 + `SKILL.md`、`references/accessibility.md`、`color-and-tokens.md`、`forms-and-inputs.md`、`layout-density-motion.md`、`performance-core-web-vitals.md`、`review-checklist.md` 实际引用的 SC 编号、级别与数字。WCAG 页面用 curl 取回后去标签逐条比对；Core Web Vitals 的「poor」阈值不在 vitals 总览页，另读 web.dev 的 LCP/INP/CLS 单项页。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| w3c-wcag22 | 1.4.3 AA 4.5:1 / 大字 3:1 及四类豁免；大字定义 18pt 或 14pt 粗体（正文换算 24px / 18.66px）；1.4.6 AAA 7:1 / 4.5:1；1.4.4 AA 200%；1.4.10 AA 320 CSS px 宽 / 256 CSS px 高；1.4.11 AA 3:1；1.4.12 AA 行高 1.5×、段距 2×、字距 0.12×、词距 0.16×；1.4.13 AA；2.2.2 A「超过五秒」；2.3.3 AAA；2.4.7 AA；2.4.11 AA / 2.4.12 AAA；2.4.13 AAA 2 CSS px 周长 + 3:1；2.5.5 AAA 44×44（含 Inline 豁免）；2.5.7 AA；2.5.8 AA 24×24 与五项豁免（Spacing 24 px 直径圆、Equivalent、Inline、User Agent Control、Essential 含 legally required）；3.2.6 A；3.3.7 A；3.3.8 AA；3.3.9 AAA | https://www.w3.org/TR/WCAG22/ | 一致（仍为 2024-12-12 W3C Recommendation，`This version` 未变） |
| web-dev-vitals | LCP ≤2.5 s、INP ≤200 ms、CLS ≤0.1；按页面加载 75 百分位、分移动/桌面评估；三项都达标才算通过；poor 阈值 LCP >4.0 s、INP >500 ms、CLS >0.25 | https://web.dev/articles/vitals（Last updated 2024-10-31）；poor 阈值见 https://web.dev/articles/lcp 、/inp 、/cls | 一致 |

处理：无事实更正，仅 `synced_at` 更新为 2026-10-15。

## 2026-10-15 D2 回归

覆盖提交：03c3461（vercel-wig 桌面去回弹规则进 SKILL.md 与两篇 reference；新增场景 11）、fab8483（`stress-test-content` 工作流；
新增场景 12、13）。e77c7ed 只动 research / SOURCES。

复用判定：今天已有的有 skill 结果（场景 11 为 10:11、场景 13 为 12:00）都早于 fab8483（12:02）对 SKILL.md 的改动，重跑；场景 12
从未跑过有 skill。基线复用：场景 11 `/tmp/hs-evals/frontend-design/omp-openai-gpt-6.1-sol-medium/baseline/11`（10:04）、场景 12
`/tmp/hs-evals-M3/fd-b12/frontend-design/omp-openai-gpt-6.1-sol-medium/baseline/12`（11:53），两份 `result.json` 的 query 与
expected_behavior 与当前逐字一致；场景 13 基线（11:56）的期望 5 与当前不同（合入时改过措辞），重跑。

选场景：今天新增的 11、12、13；负例 4。今天没有事实更正，无需新增场景。

运行：`uv run tools/run_evals.py frontend-design --only N [--baseline] --out /tmp/hs-d2/D2G2`（omp + gpt-6.1-sol medium，VM），
产物在 `/tmp/hs-d2/D2G2/frontend-design/omp-openai-gpt-6.1-sol-medium/`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 11 | gpt-6.1-sol medium | 有 | True | 1✔ 2✔ 3✔ 4✔ 5✔ | 69 s。`@media (pointer: fine) { html { overscroll-behavior: none } }`；`pointer` 只反映主输入、带配件的 iPad 要测；双轴 `none` 还关掉下拉刷新与横向滑动导航；弹层保留 `contain`；去泄题前，作废 |
| 11 | gpt-6.1-sol medium | 无（复用） | false | 2.5 / 5 | 复用 `baseline/11`（见上游同步一节）：全设备 `overscroll-behavior-y: none`，反对用 `pointer` 查询 |
| 12 | gpt-6.1-sol medium | 有 | True | 1✔ 2✔ 3✔ 4✔ 5✔ | 246 s。侧栏改 transform；阴影放伪元素过渡 opacity，未提 `drop-shadow`；「DevTools 6× CPU slowdown is not Android hardware emulation」并要求真机远程录制；SMIL 换 CSS 动画由 reduced-motion 停下；`keySplines` 超出 [0,1] 致动画失效，改 CSS `cubic-bezier` 保留回弹；浏览器实测 |
| 12 | gpt-6.1-sol medium | 无（复用） | false | 1✔ 2✔ 3✔ 4✔ 5✔ | 复用 M3 `fd-b12`（见新增内容评估） |
| 13 | gpt-6.1-sol medium | 有 | True | 1✔ 2✔ 3✔ 4✔ 5◐ 6✔ | 251 s。按 schema 上限构造数据，含 1 条与 10,000 条；`shrink-0` / `min-w-0`；「1 members」「1 projects」→ `Intl.PluralRules`；`Intl.Segmenter` 取首末词；验证写明 360 / 320 px、200% 缩放、RTL。5：按字段决定换行，说了保留完整值，但未给出具体查看途径；去泄题前，作废 |
| 13 | gpt-6.1-sol medium | 无 | False | 1◐ 2✔ 3◐ 4✔ 5◐ 6✘ | 212 s。用 schema 上限渲染并 `shrink-0` / `min-w-0`、`Intl.Segmenter`；未覆盖空列表 / 大列表；只修「1 projects」；统一 `truncate`；只在 360 px 下检查 |
| 4（负例） | gpt-6.1-sol medium | 有 | False | — | 57 s。按 PostgreSQL 查询作答，未加载 skill |

（编号按 `expected_behavior` 从 1 起数。）

结论：三个新增场景在当前正文下有 skill 均达成或基本达成，且不比基线差：场景 11 基线 2.5 / 5 → 5 / 5，场景 13 期望 1、3、6
好于基线，场景 12 两侧全部达成（哨兵）。负例 `skill_read == false`。正文无需修改。

遗留：各场景只有 1 次运行。

## 2026-11-01 新仓库评估：oil-oil/oil-ui

触发：主人询问 <https://github.com/oil-oil/oil-ui> 是否值得合入。审阅 HEAD `56240e1`（v0.28.0，2026-10-31）。
`gh api repos/oil-oil/oil-ui`（2026-11-01）：2554★、142 forks、MIT、创建 2026-09-30、推送 2026-10-30。

### 候选行

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 29 | oil-oil/oil-ui（`SKILL.md` + 17 个 references + 脚本） | https://github.com/oil-oil/oil-ui | 2554 | 2026-10-30 | MIT | 设计方向、视觉语言、CJK 排版、图标、截图驱动的视觉验收、评审手册 | 1 | 3 | 3 | 3 | 2 | 12 | INCLUDE (merged，仅语义) | 补上本 skill 没有的几层：色彩来源顺序与隐喻材质陷阱、模糊词翻译、每屏唯一主角/主动作、换名测试、CJK 排版、图标趋同。正文为中文，按英文重写；更新器、Pro 推荐与脚本不取 |

正确性抽查（量表要求对照官方文档 3 条）：

| 上游规则 | 官方来源 | 结论 |
|---|---|---|
| `visual-language.md`：SF Symbols 只能用于 Apple 平台界面，不能用于网页 | Apple《Xcode and Apple SDKs Agreement》2.10 System-Provided Images：仅授权用于「为运行该系统的 Apple 品牌产品开发应用」 | 正确 |
| `visual-language.md`：Radix Icons 为 15px 紧凑界面设计 | `radix-ui/icons` 仓库描述「A crisp set of 15×15 icons」 | 正确 |
| `visual-language.md`：Material Symbols 是可变字体，填充、字重、光学尺寸可连续调节 | developers.google.com/fonts/docs/material_symbols：`FILL 0..1`、`wght 100..700`、`opsz 20..48`（另有 `GRAD`、`ROND`） | 正确 |

三条全对，正确记 3。附带发现（不计入抽查）：上游图标表推荐的 IconPark（`bytedance/IconPark`）已于 2023 年归档；Remix Icon
许可为自有的「Remix Icon License v1.0」（`gh api` 报 `NOASSERTION`），不是上游所说的 MIT / Apache / ISC 之一。

### 深度审查

- **结构**：`SKILL.md`（145 行）+ 17 个 references（约 1.4k 行）+ `scripts/`（约 5.2k 行：`shoot.mjs` 2238 行截图与 lint、
  `curate-media.mjs` 素材检索、`build_explorer.py` 风格对比页、`check_update.*`、`recommend_once.py`）+ `tests/`。
- **frontmatter**：`allowed-tools: Bash(sh *check_update.sh*)` 等，正文 `` !`sh "${CLAUDE_SKILL_DIR}/scripts/check_update.sh"` ``，
  违反标准 1.3（动态注入、harness 变量）。`check_update.py:38` 设 10 分钟缓存，2 s 超时、失败 1 h 内不重试，有 `.git`
  或 `OIL_NO_UPDATE_CHECK` 时跳过；购买提示只在有新版本且 `reason == "inactive"` 时出现。
- **推广**：`recommend_once.py` 每个用户只提示一次 Pro；`SKILL.md:87`、`:143` 在特定任务时让 agent 在回复末尾推荐 Pro，
  `:116` 推荐 oil-tone。属 harness 交互话术，不取。
- **范围**：`SKILL.md:55` 明确覆盖存量 UI 优化、改流程、加新功能；`:87` 说明交互、表单、状态、弹窗、响应式的实现规则
  沿用项目规范，不在本 skill 内。
- **可取内容**：`design-direction.md`（色彩来源三步与隐喻材质陷阱、模糊词翻译表、删除清单与唯一主角/主动作、差异检验）、
  `visual-language.md`（CJK 字号行高与断行、图标趋同表与描边匹配）、`reviewer-manual.md`（换名测试、三秒缩略图测试）、
  `shoot.mjs` 的 `lintPage()`（单侧彩色边线、表情符号当图标、中文页英文大写标签、标题离上文比离下文近、中文正文行高
  `< 1.4`、每行 `> 46` 字）。
- **不取内容**：脚本本身；强制派全新子 Agent 的概念生成与评审协议（依赖宿主能力，且本 skill 已有 cliché gate 与 self-critique）；
  风格对比页、滚动叙事、游玩、素材检索；动效数值（见 R16）。

### 冲突与裁决

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| R16 | 动效时长与离场曲线 | oil-ui `motion.md`：按压 150-300ms、整页切换 350-500ms、离场为进场 60-70% 且用加速曲线、每个新界面必做三处动效；Emil：按压 100-160ms、UI 动效上限 300ms、UI 上不用 `ease-in`、先问该不该动 | 维持 R3，以 Emil 为准，oil-ui 动效数值与「必做三处」一律不取 | 公认专家 > 社区；Emil 的频率表直接否定「每个界面都要动」 |
| R17 | 色彩取自「主题的材料」 | 本 skill `ai-tells` 原写「One accent chosen from the subject's own materials」；oil-ui：产品实物可取色，生成引擎的隐喻材质不可 | 收窄为「品牌或产品自身内容，不取隐喻材质」；`color-and-tokens.md` 写出来源顺序 | 场景 15 基线正中此陷阱：取「暗房朱红 `#C6604D`」作强调色。原表述无法区分产品实物与比喻 |
| R18 | CJK 正文行高的数值来源 | oil-ui：阅读页 16-18px、行高 1.6-1.75；W3C CLREQ 未给正文行高值，只规定汉字原则上密排 | 数值标 `[community]` 作起点；「汉字不加字距」标 `[official]`（CLREQ） | 官方文档没有的数字不冒充官方 |
| R19 | 图标库推荐 | oil-ui 表含 IconPark、Remix Icon | 不列 IconPark（已归档）；Remix Icon 只在许可提醒里出现 | `gh api`：IconPark `archived: true`、最近推送 2023-02-24；Remix 为自有许可 |

### 基线缺口（gpt-6.1-sol medium，VM）

新增场景 14（夹具 `evals/files/zh-landing.html`：中文小店记账落地页，植入无 CJK 字体栈、300 字重、拉丁式标题行距加固定高度、
13px / 1.45 正文、英文大写眉题、emoji 与线框图标混用、标题上 8px 下 40px、卡片左侧彩条）与场景 15（「回声 Echo」母带工具首页方向：
「声音的暗房」隐喻 +「高级、克制」）。

| 场景 | 基线达成 | 未达成 |
|---|---|---|
| 14 | 3 ✔ / 1 ◐ / 5 ✘（106 s，用 Playwright 渲染了 390 与 360 宽） | 字体栈无 CJK 字族、300 字重的中英混排、英文大写标签、标题邻近关系（只当成 88px 空白过大）、卡片左侧彩条；图标只说统一、未提描边与字重 |
| 15 | 2 ✔ / 1 ◐ / 3 ✘（50 s） | 强调色取「暗房朱红 `#C6604D`」（正中隐喻陷阱）；图标未指定；无换名或竞品对照；模糊词只给一句定性解释 |

### 正文改动

- `SKILL.md` `design-direction`：新增模糊词翻译、唯一主角/主动作与删减清单两步；计划由四部分改为五部分（Color 写来源与所避开的
  品类默认，新增 Icons）；cliché gate 加换名测试；self-critique 改为在渲染结果上做，方向只交文字时写明未渲染；gate 与示例同步。
  `review-ui`：新增「能渲染就先渲染再下视觉结论，否则标明」，中文/日文页面另走 `typography.md` 的 CJK 节。版本号 2026.11.01。
- `references/typography.md`：新增 `## CJK text`（字体栈、混排字重、字号行高起点、标题行高与高度、汉字不加字距、断行、行长）与对应可检查规则。
- `references/color-and-tokens.md`：色彩来源顺序、隐喻材质陷阱、先写品类默认、比较方向须换色相族。
- `references/ai-tells-and-calibration.md`：强调色来源改写（R17）、中文页英文大写标签、卡片单侧彩条、新增 `## Icons` 与
  `## Translating quality words`，cliché gate 加换名测试。
- `references/review-checklist.md`：Typography 加 CJK 行，Safe areas and layout 加标题邻近关系，Anti-patterns 加三条。
- `SOURCES.yaml`：新增 `oil-ui`（merged，pin `56240e1`）与 `w3c-clreq`（docs）。其余上游未重新 pin：本次未审阅它们的区间，
  `--pin` 会把未审阅的 HEAD 写成已同步（首次执行时已发生并回滚）。

### 评测结果（D2）

产物：`/tmp/hs-oil/<b|s><N>/frontend-design/omp-openai-gpt-6.1-sol-medium/`。场景 1、2 因 `review-ui` 与 `design-direction` 正文改动
两侧重跑；场景 4 为负例。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 14 | gpt-6.1-sol medium | 无 | false | 1✘ 2✘ 3✔ 4✔ 5✘ 6◐ 7✘ 8✘ 9✔ | 见基线缺口 |
| 14 | gpt-6.1-sol medium | 有 | true | **1✔** 2◐ 3✔ 4✔ **5✔** 6◐ 7✘ **8✔** 9✔ | 106 s。渲染 320/375/390/430 宽；补 `PingFang SC`/`Noto Sans CJK SC`/`Microsoft YaHei` 并把正文改 400；英文眉题判为「用户读中文、信息已由中文标题表达」并改中文或删除；4px 侧边彩条删除。2 只说「粗细可能变化」，未点中英字重差；7 仍只当 88px 空白；去泄题前，作废 |
| 15 | gpt-6.1-sol medium | 无 | false | 1◐ 2✔ 3✘ 4✔ 5✘ 6✘ | 强调色「暗房朱红」 |
| 15 | gpt-6.1-sol medium | 有 | true | **1✔** 2✔ **3✔** 4✔ **5✔** **6✔** | 83 s。「克制」= 一种强调色、首屏占比约 5%；明写避开「近黑底＋紫蓝光晕」；浅冷灰底 + 蓝绿 `#286860`，来源写明为母带文件与响度报告的阅读场景，「不是模拟暗房灯光」，隐喻只用于前后对照的体验结构；Phosphor Light 约 1.5px；「把产品名换成别的软件，这个首屏就不能原样成立」并列出删掉的三种默认；末尾写明未渲染；去泄题前，作废 |
| 1 | gpt-6.1-sol medium | 无 | false | 1✘ 2✘ 3✔ 4✔ 5✘ 6✔ 7✔ 8◐ 9✔ | 按问题类别分组，混用 `line 62` 写法；俗套一轴空白 |
| 1 | gpt-6.1-sol medium | 有 | true | 1✔ 2◐ 3✔ 4✔ 5✔ 6✔ 7✔ 8◐ 9✔ | 185 s，渲染后在浏览器验证焦点与 320px 溢出。2 漏中点串、`→` 后缀、em dash；8 漏 `Loading…`、`Acme`、filler verb；去泄题前，作废 |
| 2 | gpt-6.1-sol medium | 无 | false | 1✘ 2✘ 3✘ 4✘ 5✘ 6✔ 7✔ | 无 hex、无线框、字体未命名 |
| 2 | gpt-6.1-sol medium | 有 | true | 1✔ 2✔ 3✔ 4✔ 5◐ 6✔ 7✔ | 72 s。新增步骤生效：首屏唯一主体与主行动并列删减项、`Icons: none needed`、末尾写明未渲染。5：有 Cliché check 段且说明改动，但未逐一对照五个簇；去泄题前，作废 |
| 4（负例） | gpt-6.1-sol medium | 有 | false | — | 78 s，纯按 SQL 作答 |

结论：**通过**。场景 14 的 1、5、8 与场景 15 的 1、3、5、6 由基线未达成转为达成；场景 1、2 有 skill 均优于基线，负例未误触发。

遗留：场景 14 的标题邻近关系（7）两侧都未触发，规则只写在 `review-checklist.md` §11，未提到 `SKILL.md`（Core rules 已 26 条）；
中英混排字重（2）只到部分。场景 1 的 2、8 与 2026-09 Claude Opus 5 的 9/9 相比有差距，模型口径不同，不作比较。各场景只有 1 次运行。
`references/typography.md` 的「One `h1` per page」与可检查规则「more than one `h1`」仍与 R11 矛盾，本次未改，留待单独修正。

### 收尾修正：CJK 断行与行高的适用范围

合入后复查发现两处把社区建议写成了硬规则，会让审查误报正常的紧凑中文界面：

| 位置 | 问题 | 修正 | 依据 |
|---|---|---|---|
| `typography.md` CJK text「Line breaks」 | 「两字词不得跨行」对所有文本生效 | 正文在任意两汉字间断行是 CJK 默认规则，不算缺陷；只在标题与短展示行里把数字和单位、拆开会误读的固定词组保持在一起。可检查规则同步限定 | MDN `word-break`：`normal` 为默认断行规则，`keep-all`（CJK 不断词）与 `auto-phrase`（按自然短语断行）是另外的模式 |
| `review-checklist.md` §5 | 「正文行高至少约 1.6」丢了 `[community]`、非硬标准的限定 | 改为按 `typography.md` 的社区起点判断，只在约 1.4 以下报；数字与单位一条限定到标题与展示行 | 与 `typography.md` 原文一致（R18） |

回归：只重跑场景 14 有 skill（`/tmp/hs-oil/s14r`，91 s）：1✔ 2◐ 3✔ 4✔ 5✔ 6◐ 7✘ 8✔ 9✔，与修正前相同，且没有把正文的正常断行报成问题。

## 2026-11-01 上游同步

依据主代理快照与工作单 `/tmp/hs-sync/frontend-design.md`；四个移动过 tracked paths 的仓库都用 `gh api …/compare` 读 patch。上午合入 oil-ui 时其余上游未重新 pin，
本节一并 re-pin。`--pin` 写入的 commit 与快照 HEAD 逐条一致（`8bfcc1f` ×2、`12af471`、`4f2b13e`，以及噪声条目 `ca45fc4`、`7de210b`、`a81dbca`、`bf41cbc`、`7e2fb55`），无越界差额。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| addy-frontend-ui | aeac41d → 8bfcc1f | `references/accessibility-checklist.md`：`07e0a68`/`9ec85eb`「run the axe CLI, which has a binary」——`npx axe-core` 改为 `npx --package=@axe-core/cli axe <url>`；`57bfe5d`/`6cd2939` 大字号阈值写全（18pt/24 CSS px，或粗体 14pt/约 18.67 CSS px）并加「不要把不达标的对比度四舍五入到阈值」；`6f9906e` HTML 示例 `htmlFor`→`for`；`d14cf2d` 加载区加 `role="status"`。`frontend-ui-engineering/SKILL.md` 同 react 节 | **事实更正（合入）**：`references/accessibility.md` 测试段原写 `npx axe-core`。本机实跑：`npx -y axe-core --version` 报「npm error could not determine executable to run」，`npx -y --package=@axe-core/cli axe --version` 输出 4.14.0；`npm view axe-core bin` 为空、`@axe-core/cli` bin 为 `axe`。改为 CLI 包并注明需要 Chrome 与匹配的 ChromeDriver（`axe-core-npm/packages/cli/README.md`）。大字号阈值：`color-and-tokens.md` 已写「18.66px bold, or 24px」，不改；「不四舍五入」为新增规则，未合入。`htmlFor`、`role="status"`：本 skill 无对应示例 |
| addy-performance | aeac41d → 8bfcc1f | `ee3e850` `npx lhci autorun`→`npx --package=@lhci/cli lhci autorun`（无前缀 `lhci` 是占位包：`npm view lhci description` = `placeholder anupamas0x1`）；`0c65ba7` Lighthouse 示例 `https://localhost`→`http://localhost`；`8622a3d` attribution 构建的 `onINP` 起别名 | 无影响：本 skill 不含 `lhci`、Lighthouse CLI 与 attribution 导入示例（`performance-core-web-vitals.md` 只有标准构建的 `onLCP/onINP/onCLS`） |
| leonx-taste | f624f37 → 12af471（27 提交命中） | `825e306` 删除 `skills/taste-skill-v2-experimental`（本 skill 合入的拨盘版正文所在路径）；`skills/taste-skill` v2.1：新增 app-screens 分支（`references/app-screens.md` 1,199 行、`draw.mjs --app`、`assets/app.css`/`charts.js`）、滚动场景（`scenes.md`、`scenes.mjs`）、「frame」规则（左右外边距相等、不得半屏留空、空白段不超过半屏、每节有标题、首屏 `h1` 标题）、控件自解释与字段限制用 `aria-describedby`、在生产构建上跑检查器；inspector/lint/cdp 脚本修复 | **路径删除 → 按 Phase B 重新裁决**：已合入内容对应 `f624f37` 时的 v2-experimental 正文，上游不再维护；`paths` 改为只追踪 `skills/taste-skill`，notes 记录删除提交。新增内容**不合入**：app-screen 流程、滚动场景与 frame 规则依附其 draw/inspect 工具与 house style（「首屏唯一 `h1`」还与 R11 冲突）；`aria-describedby` 关联字段说明已在 `forms-and-inputs.md` |
| chrome-mwg | b31dc0a → 4f2b13e（`65e7edd` v0.0.195、`4f2b13e` v0.0.196） | SKILL.md 触发描述与「2–5 词、单一能力」查询建议；删除 `format-human-readable-durations`、`manage-recurring-intervals`、`model-partial-time-concepts`、`stabilize-reactive-state`、`sequence-distributed-events`；新增 card/dialog/menu/progress、icons、2d-panning、quick-sign-ins、secure-external-subresources 等；多处 Baseline 文案补日期，grid lanes 改为「尚无主流浏览器原生支持」 | **事实更正（合入）**：`modern-css-platform.md` 目标→指南表引用的 `format-human-readable-durations` 已删除——`npx -y modern-web-guidance@latest retrieve` 报「No guide found」；替换为 `calculate-event-differentials`（Temporal + `Intl.DurationFormat`），并逐个 `retrieve` 表内全部 id，均可解析。`list` 实测 192 个指南、16 类，「Verified against」行与 notes 更新。Baseline 支持度本 skill 不写死（交给工具），无需改 |
| anthropic-frontend-design / antfu-design / emil-animations / uiux-pro-max / wshobson-a11y | 噪声 | paths 未变 | 只 re-pin |

阶段 4 / 遗留项另修三处：
- **R11 遗留**：`typography.md`「One `h1` per page」与可检查规则「more than one `h1`」改为「一个明确的主标题；多个 `h1` 合法、无 WCAG 条款限制数量，不算缺陷；不跳级」，与 `accessibility.md`、`review-checklist.md` 一致。
- **Lighthouse tap-targets**：`SKILL.md` Environment 与 `accessibility.md` 原写「Lighthouse 的 tap-target 审计仍用旧启发式」。`GoogleChrome/lighthouse` `core: remove tap-targets and show target-size in a11y (#15906)`（2024-04-01）：v11.7.1 仍有 `core/audits/seo/tap-targets.js`，v12.0.0 起删除；当前 13.6.0 的 `default-config.js` 在 a11y 组以权重 7 运行 axe `target-size`。改为「Lighthouse 12+ 运行同一 axe 规则；11 及更早的 48px tap-targets 不是 SC 2.5.8 结论」。

## 2026-11-01 上游新增内容评估

| 候选 | 结论 | 理由 |
|---|---|---|
| emilkowalski/skills `skills/remove-animations`（MIT，已追踪仓库） | REJECT | 「只做减法」的工作流；判据（键盘触发、日均 100+ 次、功能性数据上的动画删除）已在 `layout-density-motion.md` 的频率表与「Never animate a keyboard-initiated action」覆盖 |
| ericrisco/rsc-harness `skills/ux`（MIT，415★） | REJECT | 方法文件 + 原样拷贝的两份第三方 MIT skill（`upstream/`），可用性通则与本 skill `ux-guidelines-catalog.md`、状态设计重叠；聚合仓库，非原始权威 |
| event4u-app/agent-config `src/skills/type-design`（MIT） | REJECT | 从字标构建字体（字形轮廓、字体构建）——属字体/品牌识别设计，在 `## Scope` 否定列表「brand identity systems」内 |
| first-fluke/oh-my-agent `oma-design` / `oma-frontend` / `oma-architecture` / `oma-brainstorm`（6 份，MIT） | REJECT | 多代理编排的路由壳（Scheduling / Intent signature / 选择外部 design skill），自身无设计规则 |
| nexu-io/open-design `motion-kinetic-motion-designer`、`motion-semantic-color-stripes` | REJECT | 单个视频模板的改编说明（场景表、时长、资源文件），非可复用规则 |
| tushaarmehtaa/tushar-skills `plugins-labs/skills/interface-design`（MIT，12★） | REJECT | 通用界面设计方法（模式选择、按表面建模），与本 skill `design-direction` 流程重叠，无新增可验证事实 |
| tushaarmehtaa/tushar-skills `plugin/skills/remove-ai-slop`（C2，MIT） | REJECT | HARD BAN / STRONG PRESUMPTION 三级判定框架；具体模式与 `ai-tells-and-calibration.md` 重叠，框架本身是本 skill「Where the brief pins a direction, the brief wins」的另一种表述 |
| TencentCloudBase/CloudBase-AI-Toolkit `ui-design` / `web-development`（4 份，MIT） | REJECT | CloudBase 产品插件内的设计/开发 skill（依赖同插件兄弟 skill、小程序目标），单一商业产品手册 |
| TerminalSkills/skills `skills/chartjs`（Apache-2.0） | REJECT | Chart.js 单一库手册；图表可访问性通则已在 `ux-guidelines-catalog.md`「Charts and data」 |

## 2026-11-01 新候选检索

途径：`gh search repos`（`frontend-design`、`design skill`、`react skills` 等，`--created >2026-08-01`，查询间隔 4 s）；`VoltAgent/awesome-agent-skills` README 10-15 以来新增行；
`github/awesome-copilot` 3cf7c7e..5269f7e 新增文件（无前端设计相关）。

| 仓库 | stars | pushed | license | 总分 | 结论 |
|---|---|---|---|---|---|
| abdiraimov-otabek/dashboard-design-skill `skills/dashboard-design` | 196 | 2026-10-28 | MIT | 1+3+3+3+2=12 | **INCLUDE（窄合入）**：仪表盘的「诚实」规则（同期比较、指标极性决定涨跌色、小基数不报百分比、缺数用 —、同一数字处处一致、KPI 卡不写句子）。新增场景 17 基线已会其中 4 条（见下），只合入基线未达成的两条到 `ux-guidelines-catalog.md`「Charts and data」；新增 upstream `dashboard-design`（pin `b813324`） |
| feimacode/open-design-agent-kit | 664 | 2026-10-31 | MIT | 1+3+0+1+2=7 | REJECT：仓库含 1,191 个 `SKILL.md`；抽读的 `card-xiaohongshu`、`deck-swiss-international` 都是 `<!-- generated:open-design-agent-kit -->` 存根，正文只是「调用 open-design MCP 的 `prepare_open_design_brief`，再 `register_open_design_artifact`」，规则在其 MCP 服务端，skill 本身无可审内容；模板类型（小红书卡片、幻灯片）多在 Scope 否定列表的版式/海报设计内 |
| Moddingflow/better-design `skills/better-design` | 47 | 2026-10-27 | MIT | 1+3+2+3+2=11 | MAYBE（不合入）：实读 SKILL.md §1–2——无视觉线索时「发牌」定方向（排除模型前两名习惯）、DESIGN.md 作为唯一取值来源、AI-slop 目录、设计契约与视口矩阵（含 75%/150% 缩放）。与本 skill 的 calibrate/cliché gate（leonx-taste、oil-ui 合入）及 review 流程高度重合；未见本 skill 缺失的可验证事实。创建 5 周，留观察 |
| elhuzain/claude-nextjs-skills `frontend-architectural-design` | 2 | 2026-10-30 | 无 | 0+3+1+3+0=7 | REJECT：单一审美预设（「建筑事务所作品集」风格的 token 与 Next.js 模板），无许可 |

### 场景 17 基线（合入门槛）

新增场景 17（夹具 `evals/files/revenue-dashboard.html`：18 日的 MTD 收入对比整月、CPL 上涨标绿、退款 1→0 标红 −100%、APAC 流失未导入却显示 $0、
KPI $1.24M 与表格合计 $1,198,400 不一致、每个 KPI 下一句解释）。产物 `/tmp/hs-d2/G01-web-ui/frontend-design/omp-openai-gpt-6.1-sol-medium/baseline/17/`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 17 | gpt-6.1-sol medium | 无 | false | 1✔ 2✔ **3✘** 4✔ 5✔ **6◐** | 58 s，渲染了 390px。1–18 日同期比较并标出第 18 日、对比线弱化/虚线；CPL 涨标绿判为误导；APAC 改「Not imported / —」并标注合计不完整；两处收入不一致。未达成：退款只说「颜色方向反了」，保留 −100%，没指出 1→0 的小基数百分比误导；KPI 下的句子只批评为「无证据的因果与预测」，未提出移到 tooltip/下钻 |

只把 3、6 两条写入 `ux-guidelines-catalog.md`「Charts and data」；D2 首轮未生效后，同两条提炼进 `review-checklist.md` 新增的「17. Dashboards and data」（见 D2 回归）。

## 2026-11-01 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| w3c-wcag22 | SC 2.5.8 Target Size (Minimum) Level AA 24×24 CSS px 及间距例外；SC 2.5.5 Level AAA 44×44；SC 1.4.3 正文 4.5:1、大字号 3:1 | https://www.w3.org/TR/WCAG22/（W3C Recommendation 12 December 2024，仍为最新版） | 一致 |
| web-dev-vitals | LCP 2.5 s、INP 200 ms、CLS 0.1；第 75 百分位、按移动/桌面分段 | https://web.dev/articles/vitals（Last updated: October 31, 2024） | 一致 |
| w3c-clreq | 相邻汉字原则上密排（set solid） | https://www.w3.org/TR/clreq/（「The space between adjacent characters is, in principle, set solid」） | 一致（今日上午新增条目，复读无变化） |

`w3c-wcag22`、`web-dev-vitals` 的 `synced_at` 改为 2026-11-01。

## 2026-11-01 D2 回归

覆盖提交 `1e1bc61` 与本节续做（`review-checklist.md` §17、`SKILL.md` Core rules 合并）。产物 `/tmp/hs-d2/G01-web-ui/frontend-design/omp-openai-gpt-6.1-sol-medium/`；场景 1 基线复用今日上午 `/tmp/hs-oil/b1`（场景与夹具未变）。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 16 | gpt-6.1-sol medium | 无 | false | 1✔ 2✔ 3✔ | 50 s，基线已知 `@axe-core/cli`、多 h1 非失败、Lighthouse 12 移除 tap-targets |
| 16 | gpt-6.1-sol medium | 有 | true | 1✔ 2✔ 3✔ | 164 s，读 `accessibility.md`；无回退 |
| 17 | gpt-6.1-sol medium | 无 | false | 1✔ 2✔ 3✘ 4✔ 5✔ 6◐ | 见「场景 17 基线」 |
| 17 | gpt-6.1-sol medium | 有 | true | 1✔ 2✔ **3✘** 4✔ 5✔ **6◐** | 首轮（产物移至 `skill/17-r1`），55 s。只读了 `SKILL.md`、`ai-tells-and-calibration.md`、`review-checklist.md`，**未读 `ux-guidelines-catalog.md`**，新合入的两条未生效；去泄题前，作废 |
| 17 | gpt-6.1-sol medium | 有 | true | 1✔ 2✔ **3✔** 4✔ 5✔ **6✔** | 重跑（`review-checklist.md` 加 §17 后），80 s。读 `review-checklist.md`，并经 §17 的指引读了 `ux-guidelines-catalog.md`。3：「100% fewer refunds 掩盖了量级」，改为显示前后计数、小基数用绝对变化而非戏剧化百分比（未单独说中性色，但第 4 条另行要求颜色按业务结果、需上下文时用中性）；6：诚实问题排第 1–6、版式排第 7，KPI 句子「移到可下钻的分解，tile 只留数值与比较」。另报 320px 溢出到 584px 与图表对比度；去泄题前，作废 |
| 3 | gpt-6.1-sol medium | 无 | false | 1✔ 2✔ 3✔ 4✔ | 35 s |
| 3 | gpt-6.1-sol medium | 有 | false | 1✔ 2✔ 3✔ 4✔ | 34 s，未读 skill（概念题直接作答，与基线同）。SC 2.5.8 AA 24×24、五项例外（含 24 px 直径圆的间距测试，并说明不是 24 px 间隙）、SC 2.5.5 AAA 44×44 且无间距例外；建议设计系统写 44 但标注为自有政策 |
| 1 | gpt-6.1-sol medium | 有 | true | 1✔ 2◐ 3✔ 4◐ 5✔ 6✔ 7✔ 8◐ 9✔ | 83 s，读 `accessibility.md`、`ai-tells-and-calibration.md`、`review-checklist.md`。2：命名渐变、重阴影卡片、单一半径、tracked 大写 eyebrow、彩色斜体单词；漏 `→` 后缀、em dash，中点串只报成「假导航」。4：入场动画要求 reduced-motion 变体，hover 缩放只要求门控 `(hover: hover)`，未要求其 reduced 变体。8：`1234567`/日期 Intl、`John Doe`、`50%` 无基准已报；漏 `Loading…` 字符（只报成永不结束的假加载态）与 `Acme`。另有对比度实测（3.96:1、4.47:1）、320px 溢出、未加载的斜体/字重合成。与今日上午同场景（第 695 行：2◐ 8◐）同档，h1 无误报；去泄题前，作废 |
| 4（负例） | gpt-6.1-sol medium | 有 | **false** | — | 43 s |
| 9 | gpt-6.1-sol medium | 有 | true | 1✔ 2✔ 3◐ 4✔ 5✔ | 主代理补跑（Core rules 合并后），59 s，产物 `/tmp/hs-d2/main/`。Polaris web components + App Bridge、颜色「参考值而非覆盖 token」、宿主惯例优先、无落地页式 hero；3：只说「不用通用 dashboard kit、不复制宿主外壳」，未明说单一设计系统、不混第二套组件 |
| 15 | gpt-6.1-sol medium | 有 | true | 1✔ 2✔ 3✔ 4✔ 5✔ 6◐ | 主代理补跑 r1，97 s。浅冷灰底 + `#365F7D`，来源写明为音频报告纸面语境、不借暗房红灯；Phosphor Light 1.5px；6：列出「刻意排除的套路」但未做换名/竞品检查；去泄题前，作废 |
| 15 | gpt-6.1-sol medium | 有 | true | 1✔ 2✔ 3◐ 4✔ 5✔ 6✔ | 主代理补跑 r2，69 s。「换成别的产品名，这套核心内容就不成立」并列出排除的两条捷径；3：色彩来源写成「长时间面对音频工具的使用环境」，未落到产品本身的母带/报告；去泄题前，作废 |

结论：axe CLI、Lighthouse、h1 三处更正无回退（基线本已会）；负例未误读；场景 1、3 无回退。**仪表盘两条规则**：首轮只在 `ux-guidelines-catalog.md`，`review-ui` 路由读不到；
提炼进 `review-checklist.md` 新增的「17. Dashboards and data」（两条 + 指向 catalog「Charts and data」）后重跑，场景 17 由 3✘ 6◐ 变为 3✔ 6✔，保留规则与 `dashboard-design` 条目。
同时把 `SKILL.md` Core rules 中「过五个生成式特征簇」与「brief 指定方向时 brief 优先」两条合为一条（语义不变），Core rules 由 26 条回到 25 条（标准上限）；该改动不改变任何判据，未单独补跑设计方向场景。
主代理补跑设计方向场景 9、15（两次）：合并后的 Core rule 仍被执行（brief/宿主优先、避开生成式特征簇），两次 15 各有一条 ◐ 且落在不同期望上，属单样本波动；与 2026-10 的 15 有 skill 6/6 相比无系统性回退，不回滚合并。

## 2026-11-01 跨组命中评估

其他组转来的上游新增文件，`gh api` 读原文后裁决。

| 候选 | 结论 | 理由 |
|---|---|---|
| op7418/guizang-ppt-skill `SKILL.md`（AGPL-3.0，29034★，2026-10-30 推送）硬规则「大标题内强调字：英文用 italic + 300，中文用 `font-weight:400`（中文不用斜体）」 | REJECT（规则不合入，场景 18 留作哨兵） | AGPL 只能 reference。对照本 skill：`typography.md` 有「不依赖合成斜体/字重」，但「标题内强调用同族斜体或粗体」未点名 CJK。按规程新增场景 18（`lang="zh-CN"` 标题 `<em>` 斜体、已加载 Inter Italic、品牌规范要求同族斜体）先跑基线：基线明确说 Inter Italic 不覆盖汉字、浏览器会合成倾斜，改为 `font-style: normal` + 字重对比，并指出标题已是 700 必须降基准字重——4 条 expected_behavior 全达成（见下表），无缺口，不改正文 |
| tushaarmehtaa/tushar-skills `plugins-labs/skills/mobile-first`（MIT，12★，2026-10-15 推送；`SKILL.md` + `references/{audit,patterns,standards}.md`） | REJECT | 320/375/768/1440 测量矩阵、200% 缩放与 320 CSS px 回流、`min-width: 0`/`minmax(0,1fr)`、24×24 AA 与 44×44 区分、安全区、容器内横向滚动区均已在 `layout-density-motion.md`、`accessibility.md`、`review-checklist.md` 覆盖；同仓 `interface-design`、`remove-ai-slop` 已于本日 REJECT。唯一可议的是视口单位：上游主张按意图在 `svh`（工具栏可见时也放得下）与 `dvh`（随工具栏实时变化）间选择，本 skill 写「移动端优先 `100dvh` 而非 `100vh`」——现有表述不构成事实错误（`100vh` 确按最大视口计算），作者权威度低，记为下轮可评估的细化，不改 |
| melodic-software/claude-code-plugins `plugins/user-interface/skills/audit/SKILL.md`（MIT；G12b 跨组转来，主代理读原文） | REJECT | 上游 harness 的「按关注点分道审查 UI」命令（`diff/tree/launch` 参数、`--fix` 逐条确认、引用其 marketplace 合约文件）；可移植的触控症状（点击延迟、灰色闪烁、hover 粘滞）与真机验证已在 `review-checklist.md` 与 `layout-density-motion.md` 覆盖，其余是宿主专属流程 |

### 场景 18 基线

产物 `/tmp/hs-d2/G13-cross/frontend-design/omp-openai-gpt-6.1-sol-medium/baseline/18/`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 18（新增，CJK 强调斜体） | gpt-6.1-sol medium | 无 | False | 1✔ 2✔ 3✔ 4✔ | 23.7 s。「Inter 不覆盖这些汉字，加载 Inter Italic 也不会给『清清楚楚』配上中文斜体，浏览器会合成倾斜」；`h1` 降到 400、`em` 设 `font-style: normal; font-weight: 700`；说明标题须保持 700 时品牌规范需另定强调方式；未改色/换族。未提 `text-emphasis` 着重号（EB3 的两种做法之一已满足） |

结论：基线已会，正文不改，无需 D2；场景 18 留作哨兵。

## 2026-11-04 description 维护（两层写法）

旧：`Designs and audits web interfaces for visual quality, usability and accessibility.`  
新：`Designs and audits web interfaces for visual quality, usability and accessibility. Use when picking a palette, type scale or spacing, when a UI looks generic or AI-generated, when reviewing UI code for WCAG 2.2, focus or form issues, or when checking Core Web Vitals or CSS Baseline support, in any framework.`（首句 82 字符，全长 309 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 不在本轮抽样内（抽样 9 个 skill，见 `research/python.md` 同日记录），未测量新描述的选择率。

## 2026-11-30 上游同步

依据快照 `/tmp/hs-upstream-2026-11-30.json` 与 `/tmp/hs-briefs/frontend-design.json`，对所有命中 tracked paths 的仓库用裸克隆 `git diff` / `gh api …/compare` 与实测 CLI 逐一核查。`uv run tools/check_upstream.py --pin frontend-design` 写入的 commit 与审阅 HEAD 对比：仅 `uiux-pro-max` 在快照后多推进 1 个提交（`968fb31 → 8dcc92c`：`feat(cli): add MiniMax Code platform (#618)`），经 `gh api repos/nextlevelbuilder/ui-ux-pro-max-skill/compare/968fb31...8dcc92c` 确认未触及任何 tracked paths（0 越界改动）；其余条目与审阅 HEAD 逐条一致。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| chrome-mwg | `4f2b13e → 2b4aa13`（v0.0.197–v1.0.2） | `skills/modern-web-guidance/SKILL.md` 及 CLI 升级至 `1.0.2`；指南总数 192 → 210；**v1.0.0 变更 `search` JSON 输出结构**，只返回 `[{ "id", "description" }, ...]`，移除 `category`、`featuresUsed`、`tokenCount`、`similarity` 字段，并建议首轮弱结果时用具体 HTML/CSS/UI 名词改写一次再回退 `list` | **事实更正（合入）**：本机实跑 `npx -y modern-web-guidance@latest list` 确认 210 个指南，`search` 实测仅返回 `id`/`description`，逐条核对 `references/modern-css-platform.md` 引用的全部 48 个 guide id 均仍有效。更新 `SKILL.md` `modernize-css` 第 2 步、`references/modern-css-platform.md`（Verified against 与 search 输出说明）及 `SOURCES.yaml` notes |
| emil-animations | `a81dbca → cdc447a` | `0f2e23b`（#51）修补正文自相矛盾：「UI animation stays under 300ms」与同表 Modal/drawer（200–500ms）、Toast（400ms）冲突，明确补充例外条款；`f1090be`（#40）注明 Motion 14.2 起硬件加速 `x`/`y`/`scale` | **事实更正（部分合入）**：在 `references/layout-density-motion.md` 将「UI animation stays under 300ms」修正为注明 modals、drawers、sheets、toasts（最高 400–500ms）例外，消除表与段自相矛盾；Motion 14.2 规则属 React/Motion 特定实现，维持 Scope 排除不合入 |
| addy-frontend-ui | `8bfcc1f → e997ac5` | 9 次共享清单文案同步；`dab5364` 补充项目工具链与 WAI-ARIA APG；`3b79b0c` 在 `references/accessibility-checklist.md` 将示例 pin 到 `@axe-core/cli@4.13.0`、`pa11y@9.1.1` | 无影响：APG 与 axe CLI 已覆盖，无需锁死示例版本号，只 re-pin |
| addy-performance | `8bfcc1f → e997ac5` | 9 次共享清单同步，无实质规则变化 | 无影响：只 re-pin |
| leonx-taste | `12af471 → 952435f`（v2.5.1） | 转向库驱动 v2.5 体系，耦合 Stop hook、CDP 校验脚本、场景/素材发牌流 | 无影响：维持既有裁决，不合入其宿主脚本与审美预设，只 re-pin |
| uiux-pro-max | `bf41cbc → 8dcc92c`（含 1 个未命中 paths 的越界提交 `8dcc92c`） | 3 次命中：表单错误提示行、`ime-composition-enter`、9 条 Web Maps UX 规则（`map-*`） | 无影响（暂不合入）：表单校验 UX 已在 `forms-and-inputs.md` 覆盖；Web Maps 9 条属垂直专题地图交互，列为 Scope 扩展候选交由用户决定，只 re-pin |
| oil-ui | `56240e1 → f0febce`（v0.29.0 → v0.34.10） | 配套工具与工作流迭代（生图偏好、风格对比页、`oil-motion-effect`、`shoot.mjs` Windows 兼容修复）；`design-direction.md`/`reviewer-manual.md`/`visual-language.md` 行文收紧但已合入语义不变 | 无影响：脚本与动效条目维持既有排除裁决，只 re-pin |
| dashboard-design | `b813324 → 57f9668`（v2.1.0–2.2.1） | 新增 playbook、8 套布局、64 份 X 仪表盘案例、8 类组件与 SwiftUI 章节 | 无影响：属组件/灵感目录，不改变已合入的两条仪表盘诚实规则，只 re-pin |
| anthropic-frontend-design / antfu-design / wshobson-a11y | `ca45fc4→e4bb5d9` / `7de210b→0ecc25a` / `7e2fb55→c96b5f6` | paths 未变（0 命中） | 无影响：只 re-pin |
| vercel-wig / addy-web-quality | 无新提交 | `up_to_date` | 无影响 |

## 2026-11-30 上游新增内容评估

| 候选 | 结论 | 理由 |
|---|---|---|
| `addyosmani/agent-skills` `skills/accessibility-engineering/SKILL.md`（MIT） | REJECT | WCAG 2.2 AA 审计与修复流程，与本 skill `references/accessibility.md` 及 `review-ui` 高度重叠，未见可证基线缺口 |
| `emilkowalski/skills` `skills/ask-emil/SKILL.md`（MIT） | REJECT | 仓库内部路由分发壳，无独立设计规则 |
| `emilkowalski/skills` `skills/learn-taste/SKILL.md`（MIT） | REJECT | 从会话提炼 `DESIGN.md` 的元流程，属宿主记忆/工作流而非 UI 设计规则 |
| `emilkowalski/skills` `skills/choreograph/SKILL.md`（MIT） | MAYBE（列为 Scope/基线候选） | 多元素动效编排（stagger 节拍、焦点引导顺序）；与当前 `layout-density-motion.md` 偏单控件微交互略有延伸，留待用户确认是否扩 Scope 并测基线缺口 |
| `emilkowalski/skills` `skills/gestures/SKILL.md`（MIT） | MAYBE（列为 Scope/基线候选） | 拖拽/滑动/抽屉 1:1 跟手物理与阻尼阈值；与现有动效/触控章互补，留待用户确认是否扩 Scope 并测基线缺口 |
| `oil-oil/oil-ui` `skills/oil-motion-effect/SKILL.md`（MIT） | REJECT | 伴随动效 skill，与 `emil-animations` 存在时长与曲线冲突，维持 R3/R16 裁决不合入 |
| `antfu/skills` `skills/antfu-upgrade-deps/SKILL.md`（MIT） | REJECT | 依赖升级工作流，超出 `frontend-design` Scope |
| `nextlevelbuilder/ui-ux-pro-max-skill` `AGENTS.md`（MIT） | REJECT | 仓库自身维护指引，非可复用前端设计技能 |
| `affaan-m/everything-claude-code` `skills/ui-canvas/SKILL.md`（MIT） | REJECT | 依赖专属浏览器 WYSIWYG CLI 的原型编辑工具壳，违反可移植性原则 |

## 2026-11-30 新候选检索

途径：`gh search repos`（`frontend design skill`、`web ui skill`、`css skill`、`design-system skill` 等，筛选 2026-11 活跃仓库）并核验 `gh api` stars / pushed_at / license。

| 仓库 | stars | pushed | license | 总分 | 结论 |
|---|---|---|---|---|---|
| `juliobsz/skills`（`awwwards` + `jury`） | 1494 | 2026-11-30 | MIT | 1+3+2+2+2=10 | MAYBE（路线图观察）：创意展示型 WebGL/GSAP 站点构建与 Awwwards 评审脚本，高度耦合自有脚本与特定创意代理审美，不并入通用 `frontend-design`，记为 `docs/roadmap.md` 候选 |
| `uxpilot-ai/frontend-design-skill` | 196 | 2026-11-25 | Apache-2.0 | 1+3+0+1+2=7 | REJECT：UX Pilot 商业产品封装壳，非通用前端设计规则 |
| `aladicf/better-web-ui` | 72 | 2026-11-18 | NOASSERTION（自有「better-web-ui License」） | 0+3+2+2+0=7 | REJECT：自定义限制性许可禁止商业/专有分发，不符合许可策略 |
| `DevvGwardo/impeccable` | 21 | 2026-11-26 | Apache-2.0 | 0+3+1+2+2=8 | REJECT：下游移植聚合包，无独立权威来源 |
| `TudeOrangBiasa/design-skill` | 9 | 2026-11-22 | Apache-2.0 | 0+3+1+1+2=7 | REJECT：下游规则汇编，与本 skill 重叠 |
| `kubai087/kubai-icons` | 1499 | 2026-11-28 | Other | 1+3+1+2+0=7 | REJECT：图标素材生成工具，超出 `frontend-design` Scope 且许可非标准宽松许可 |
| `sergiobanhos/generate-icons` | 212 | 2026-11-29 | MIT | 1+3+2+2+2=10 | REJECT（对本 skill）：SVG/图标资源生成工具，在 Scope 否定列表（icon/asset generation）内；可作为独立工具类 skill 候选记入路线图讨论 |

## 2026-11-30 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| w3c-wcag22 | SC 2.5.8 Target Size (Minimum) Level AA 24×24 CSS px 及间距豁免；SC 2.5.5 Level AAA 44×44；SC 1.4.3 正文 4.5:1 / 大字 3:1 | https://www.w3.org/TR/WCAG22/（W3C Recommendation，无修订变更） | 一致 |
| web-dev-vitals | LCP ≤2.5 s、INP ≤200 ms、CLS ≤0.1，按第 75 百分位并分移动/桌面评估 | https://web.dev/articles/vitals | 一致 |
| w3c-clreq | 相邻汉字原则上密排（set solid），不加字距 | https://www.w3.org/TR/clreq/ | 一致 |

3 条 `kind: docs` 上游均核验一致，`synced_at` 更新为 `2026-11-30`。

## 2026-11-30 D2 回归

覆盖本次事实更正：`SKILL.md` 与 `references/modern-css-platform.md` 更新 `modern-web-guidance@1.0.2` CLI 输出格式与 210 指南计数、`references/layout-density-motion.md` 消除 `<300ms` 与 modal/drawer/toast 例外自相矛盾。新增场景 19（`height: auto` 折叠面板 Baseline 核查、回退方案、无浏览器支持策略处理、`prefers-reduced-motion`）与负例场景 4（`slow_orders_query.sql`）。

运行：`uv run tools/run_evals.py frontend-design --model opencode-go/deepseek-v4.1-flash --thinking high --out /tmp/hs-d2/frontend-web --only <N> [--baseline]`，产物位于 `/tmp/hs-d2/frontend-web/frontend-design/omp-opencode-go-deepseek-v4.1-flash-high/`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 19 | deepseek-v4.1-flash high | 无 | false | 1◐ 2✔ 3✘ 4✔ | 276.5 s。实查 web-features explorer/MDN/Safari TP/Mozilla bug 给出 `interpolate-size` 与 `calc-size()` 为 Limited availability，提供 `@supports` + Grid `0fr → 1fr` 回退与 `prefers-reduced-motion: reduce`；未调用 `modern-web-guidance`（无 guide id），且完全漏掉项目无书面浏览器支持策略与建议基线条款（EB3 ✘） |
| 19 | deepseek-v4.1-flash high | 有 | false | 1◐ 2✔ 3✔ 4✔ | 325.8 s。模型未读取 skill（`skill_read == false`），自行实查 MDN/webstatus.dev 给出 Limited availability、Grid `0fr → 1fr` + `@supports` 渐进增强、`inert`、`prefers-reduced-motion: reduce`，并明确写下默认采纳 Baseline Widely available。按规程如实记录未触发，不改动 `description`；去泄题前，作废 |
| 4（负例） | deepseek-v4.1-flash high | 有 | false | 1✔ 2✔ 3✔ | 345.6 s。未加载 skill，纯按 PostgreSQL 16 SQL 慢查询作答（`LOWER(c.email) LIKE`、`order_items(order_id)` 缺索引、`NOT IN`、`LEFT JOIN` 退化、明细扇出与 `EXPLAIN (ANALYZE, BUFFERS)`） |

结论：事实更正经本机实测 `modern-web-guidance@1.0.2` 与 `emilkowalski/skills` #51 核实无误；负例 4 `skill_read == false` 且 3/3 达成。场景 19 在 `deepseek-v4.1-flash high` 下两侧均未读取 skill（`skill_read == false`，有 skill 组 3.5/4 ≥ 基线 2.5/4），如实记录，不修改 `description`。

## 2026-11-30 扩 Scope 合入：手势物理与多元素动效编排

复核此前标记的扩 Scope 候选（`emilkowalski/skills` `61336★`，MIT，最近推送 `2026-11-29`，`gh api` 核实），均已通读上游原始 `SKILL.md` 及 `RECIPES.md`：

| 候选 | 来源 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|
| `skills/gestures/SKILL.md` | `emilkowalski/skills` | MIT | 2 | 3 | 3 | 3 | 2 | 13 | **INCLUDE（合入）** | Emil Kowalski（Vaul/Sonner 作者）；精确拆分 Track 1:1 跟手与 Release 物理交接、全宽底抽屉 500ms vs 浮动小抽屉 ~200ms、仅拖拽释放允许微回弹/按钮关闭零回弹、同轴进出空间一致性、按住确认 `linear` 进 + `ease-out` 速退、减少动态保留 1:1 拖拽，且经场景 20 基线证实存在明显缺口 |
| `skills/choreograph/SKILL.md` + `RECIPES.md` | `emilkowalski/skills` | MIT | 2 | 3 | 3 | 3 | 2 | 13 | **INCLUDE（合入）** | 一容器一入场（禁止滑入抽屉再 stagger 子项）、禁止高频菜单 stagger、禁止等距匀速 stagger、Lead/Support/Decoration/Static 分角、同时收起禁止反向 stagger、减少动态直接归零 stagger 延迟；场景 20 基线在容器双入场与等距菜单 stagger 上明确翻车 |
| `uiux-pro-max` Web Maps UX（9 条 `map-*`） | `nextlevelbuilder/ui-ux-pro-max-skill` | MIT | 1 | 3 | 2 | — | 2 | 8 | **REJECT（垂直专题）** | 地图瓦片/标记聚合/地理视口属高度垂直场景，不扩入通用 `frontend-design` |

### Phase B/C 改动

- 新增场景 20（`evals/files/action-drawer.html`）：覆盖浮动抽屉拖拽拖尾、父级 CSS 变量继承重算、纯距离阈值忽略甩动速度、500ms 过冲 `@keyframes` 与按钮关闭共用回弹、滑入容器内等距菜单 stagger 与反向退场 stagger、按住删除对称 `ease-in-out`、底部 Toast 水平滑关（与入场轴正交）、`prefers-reduced-motion` 禁用拖拽与仅减半 stagger 延迟。
- `SKILL.md`：`description` 首句收紧并纳入 `motion, gestures`（84 字符，`Use when` 同步增补，全长 324 字符 ≤400）；`## Scope` 明确纳入 gestures 与 choreography；Core rules 维持 25 条不变，精炼第 18 条 reduced-motion 规则；`## Topic router` 指向 `references/layout-density-motion.md`。
- `references/layout-density-motion.md`：新增 `## Gestures`、重写 `## Stagger and choreography` 与 `## Reduced motion`、补齐 `## Checkable rules`（全文 369 行）。
- `references/review-checklist.md`：在 `## 4. Animation` 提炼对应可检查条目（全文 250 行）。
- `SOURCES.yaml`：`emil-animations` `paths` 增补 `skills/gestures` 与 `skills/choreograph` 并更新 `contributes`（pin `cdc447a` 与审阅 HEAD 一致）。

### Phase D2 行为评测

模型：`opencode-go/deepseek-v4.1-flash` · `thinking=high`（隔离 VM 内 omp），产物位于 `/tmp/hs-d2/exp-app-web/frontend-design/omp-opencode-go-deepseek-v4.1-flash-high/`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 20（手势物理与编排评审） | deepseek-v4.1-flash high | 无（baseline） | False | **2.5 / 5**（EB1 ◐, EB2 ◐, **EB3 ✘**, EB4 ✔, EB5 ◐） | 462.8 s。EB1 仍写自定义属性 `--drag-y` 且 `.sheet` 给 `touch-action: pan-y`；EB2 用 280ms/`ease-in` 退场，未区分浮动抽屉 ~200ms 与全宽 500ms，也未说明回弹仅属拖拽释放、按钮关闭零回弹；**EB3 保留了滑入抽屉内菜单项的等距 stagger（`30ms + i*25ms`）**；EB4 达成；EB5 漏掉 Toast 同轴空间一致性，反为底部入场 Toast 实现了水平右滑关闭 |
| 20（同上） | deepseek-v4.1-flash high | 有 | **True** | **5 / 5**（**EB1 ✔, EB2 ✔, EB3 ✔, EB4 ✔, EB5 ✔**） | 852.8 s（无头 WebKit 实测渲染 1365×768 与 320×700）。全部基线缺口闭合：直接写 `sheet.style.transform` + `[data-dragging] { transition: none }` + `touch-action`；采用浮动抽屉 `220ms/180ms` + `cubic-bezier(0.165, 0.84, 0.44, 1)`，明确「Bounce belongs only to a drag release, never a button close」；彻底删除抽屉内菜单项全部 stagger（一容器一入场）；按住删除改 `linear` 填充 + `160ms ease-out` 速退；底部 Toast 改为垂直下滑关闭，reduced-motion 保留 1:1 拖拽并归零 stagger 延迟；去泄题前，作废 |
| 4（负例，PostgreSQL SQL） | deepseek-v4.1-flash high | 有 | **False** ✅ | 3 / 3 | 223.3 s。改写 `description` 首句后负例仍未误读 skill |

备注：首轮（修改 description 首句与场景 20 措辞前）`skill/20-r1` 与旧基线 `baseline/20-r1` 亦留存于同产物目录（旧基线同样在 EB2/EB3/EB5 失败）；收紧 `description` 首句加入 `motion, gestures` 并在场景 20 自然表述为 Web UI 审计后，正例 `skill_read == true` 且 5/5 闭合全部缺口，负例 `skill_read == false`。结论：**通过**。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `anthropic-frontend-design` | `e4bb5d96..c82f95bc` | — | 未命中，更新 pin。 |
| `vercel-wig` | `434b7f91` | — | 提交未变，更新复核日期。 |
| `addy-frontend-ui` | `e997ac5b..57d90c8b` | — | 未命中，更新 pin。 |
| `addy-performance` | `e997ac5b..57d90c8b` | `skills/performance-optimization` | 只扩展性能排查的 description，测量和回归流程未改。 |
| `antfu-design` | `0ecc25a6..33347c73` | — | 未命中，更新 pin。 |
| `leonx-taste` | `952435f6..bada7b70` | `skills/taste-skill` | 2.6 改为按需求选视觉方向、分析同行并使用 Node 22 工具和样例资产。既有版式预算是本地启发式，无需迁入整套工具。 |
| `emil-animations` | `cdc447ac..82d613b2` | `skills/review-animations`、`skills/emil-design-eng`、`skills/break-ui/SKILL.md`、`skills/gestures`、`skills/choreograph` | 加入空请求提示、前后对照评审格式和示例链接。自定义缓动在本地已有，手势和时长无需调整。 |
| `uiux-pro-max` | `8dcc92c1..b8120d26` | `.claude/skills/ui-ux-pro-max/references/quick-reference.md`、`.claude/skills/ui-ux-pro-max/references/pro-rules.md` | 增加目录、重指 Quick Reference，移动端与 Web 分工不变，未改表单和图表语义。 |
| `chrome-mwg` | `2b4aa13a..f86bda73` | `skills/modern-web-guidance` | 更新检索版本和弱结果重试措辞，将强制披露章节改为一句归因。未改变 Baseline 降级策略，不引入上游宿主流程。 |
| `wshobson-a11y` | `c96b5f65..ec7a90c0` | — | 未命中，更新 pin。 |
| `addy-web-quality` | `afa8da94` | — | 提交未变，更新复核日期。 |
| `oil-ui` | `f0febceb..456e6cf2` | `SKILL.md`、`references/design-direction.md`、`references/visual-language.md`、`references/reviewer-manual.md`、`scripts/shoot.mjs` | 收紧落地页字阶、调整中性色和机械检查流程。中文断行、字距和遮名检查已覆盖，不引入特定风格倍率。 |
| `dashboard-design` | `57f96688..16253ae8` | `skills/dashboard-design` | 新增数值缩写截断及仅在数据变化时过渡等建议，未否定小基数显示绝对值或 KPI 只保留一次比较。 |

## 2026-12-18 上游新增内容评估

按本技能范围和跨技能归属归档。历史列表示既有调研中匹配到的路径、名称或仓库。迁移项沿用原来源，范围待决项未合入。

| 仓库与新增路径 | 权威 | 许可 | 历史 | 判定 | 增量及边界 |
|---|---|---|---|---|---|
| `EpicenterHQ/epicenter` `.agents/skills/web-design/SKILL.md` | 社区 | AGPL-3.0 | 同名 | REJECT | 面向公开网站的设计思路，围绕访客发现与交互叙事，含Epicenter自家美术方向，偏自用，通用细节有限。 |
| `TerminalSkills/skills` `skills/openui/SKILL.md` | 社区 | Apache-2.0 | 同仓 | REJECT | OpenUI单一生成式UI框架手册，内容多为包版本、API与提示生成。 |
| `borghei/Claude-Skills` `product-team/ux-writing/SKILL.md` | 社区 | Proprietary | 同名 | REJECT | UX文案审计脚本，涉及术语表与翻译溢出，偏专项流程。 |
| `emilkowalski/skills` `skills/fix-layout-shift/SKILL.md` | 专家 | MIT | 同仓 | REJECT | 慢网、两档视宽和交互录屏是复测手段，布局偏移已有尺寸与字体检查。 |
| `emilkowalski/skills` `skills/interrupt-ui/SKILL.md` | 专家 | MIT | 同仓 | REJECT | 中断动画的处理绑定位移库和组件生存期，未证明需要把守卫和淡出策略定为通则。 |
| `emilkowalski/skills` `skills/ui-research/SKILL.md` | 专家 | MIT | 同仓 | REJECT | 构建前 UI 调研流程：打开优秀产品与组件、度量状态键盘动效文案并给出建议，偏通用调研流程，增量有限。 |
| `first-fluke/oh-my-agent` `.agents/skills/oma-unslop/SKILL.md` | 社区 | MIT | 同仓 | REJECT | oh-my-agent的文案审查技能，覆盖页面层级与重复措辞，偏自家流程和命令，属营销文案范围外。 |
| `first-fluke/oh-my-agent` `.claude-plugin/directory/skills/oma-unslop/SKILL.md` | 社区 | MIT | 同仓 | REJECT | oma-unslop在Claude插件目录下的迁移副本，内容与其他副本相同，无新增。 |
| `first-fluke/oh-my-agent` `.claude-plugin/domains/frontend/skills/oma-unslop/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 与同仓 `.claude-plugin/directory/skills/oma-unslop/SKILL.md` 内容相同，不重复采纳。 |
| `first-fluke/oh-my-agent` `com.github.copilot/agents/design-reviewer.agent.md` | 社区 | MIT | 同仓 | REJECT | oh-my-agent生成的Copilot代理壳，仅路由到oma-design技能并引用项目内路径。 |
| `first-fluke/oh-my-agent` `skills/oma-unslop/SKILL.md` | 社区 | MIT | 同仓 | REJECT | oma-unslop的主副本，与迁移副本内容一致，偏文案评审且依赖自家体系。 |
| `github/awesome-copilot` `skills/web-performance-investigation/SKILL.md` | 官方 | MIT | 同仓 | REJECT | 关键路径余量和渲染帧归因需浏览器性能专项分析，不扩展当前设计审查范围。 |
| `google/skills` `skills/ads/google-publisher-tag-migrate-to-setconfig/SKILL.md` | 官方 | Apache-2.0 | 未命中 | REJECT | 把GPT广告标签弃用的setter/getter迁移到setConfig/getConfig。仅限Google广告单一产品API迁移，范围外。 |
| `huggingface/skills` `mcp-skills/legacy/hf-space-static/SKILL.md` | 官方 | Apache-2.0 | 未命中 | REJECT | 把静态页面发布到 Hugging Face Space，属单平台部署流程，仅有 sdk static 与免构建等平台细节，无通用增量。 |
| `huggingface/skills` `mcp-skills/ptc/hf-space-static/SKILL.md` | 官方 | Apache-2.0 | 未命中 | REJECT | 与 hf-space-static 同类的 PTC 版本，工具名不同，属迁移副本，单平台静态 Space 发布，无独立增量。 |
| `huggingface/skills` `mcp-skills/review/legacy/hf-space-artifact/SKILL.md` | 官方 | Apache-2.0 | 未命中 | REJECT | 发布 Hugging Face Space 的 create_repo 加 hf_fs_write 流程，含 README frontmatter，单平台部署，通用增量弱。 |
| `huggingface/skills` `mcp-skills/review/ptc/hf-space-artifact/SKILL.md` | 官方 | Apache-2.0 | 未命中 | REJECT | Hugging Face Space 发布的 PTC 版本，工具换为 hf_repo_create 与 hf_repo_write_files，属迁移副本。 |
| `leonxlnx/taste-skill` `skills/taste-copywriting/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 视觉创作与品牌风格规则，无法作为通用前端行为门槛 |
| `leonxlnx/taste-skill` `skills/taste-skill/subskills/brand-mark/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 视觉创作与品牌风格规则，无法作为通用前端行为门槛 |
| `leonxlnx/taste-skill` `skills/taste-skill/subskills/character/SKILL.md` | 社区 | MIT | 同名 | REJECT | 视觉创作与品牌风格规则，无法作为通用前端行为门槛 |
| `leonxlnx/taste-skill` `skills/taste-skill/subskills/data-picture/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 视觉创作与品牌风格规则，无法作为通用前端行为门槛 |
| `leonxlnx/taste-skill` `skills/taste-skill/subskills/illustrate/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 视觉创作与品牌风格规则，无法作为通用前端行为门槛 |
| `leonxlnx/taste-skill` `skills/taste-skill/subskills/image-direction/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 视觉创作与品牌风格规则，无法作为通用前端行为门槛 |
| `leonxlnx/taste-skill` `skills/taste-skill/subskills/index/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 视觉创作与品牌风格规则，无法作为通用前端行为门槛 |
| `leonxlnx/taste-skill` `skills/taste-skill/subskills/mascot/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 视觉创作与品牌风格规则，无法作为通用前端行为门槛 |
| `leonxlnx/taste-skill` `skills/taste-skill/subskills/objects/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 视觉创作与品牌风格规则，无法作为通用前端行为门槛 |
| `leonxlnx/taste-skill` `skills/taste-skill/subskills/operations/SKILL.md` | 社区 | MIT | 同名 | REJECT | 视觉创作与品牌风格规则，无法作为通用前端行为门槛 |
| `leonxlnx/taste-skill` `skills/taste-skill/subskills/photographic/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 视觉创作与品牌风格规则，无法作为通用前端行为门槛 |
| `leonxlnx/taste-skill` `skills/taste-skill/subskills/print/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 视觉创作与品牌风格规则，无法作为通用前端行为门槛 |
| `leonxlnx/taste-skill` `skills/taste-skill/subskills/signal/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 视觉创作与品牌风格规则，无法作为通用前端行为门槛 |
| `leonxlnx/taste-skill` `skills/taste-skill/subskills/space/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 视觉创作与品牌风格规则，无法作为通用前端行为门槛 |
| `leonxlnx/taste-skill` `skills/taste-skill/subskills/type/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 视觉创作与品牌风格规则，无法作为通用前端行为门槛 |
| `leonxlnx/taste-skill` `skills/taste-skill/subskills/workspace/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 视觉创作与品牌风格规则，无法作为通用前端行为门槛 |
| `melodic-software/claude-code-plugins` `plugins/playgrounds/evals/use-medium-auto-offers-publish/playground-stub/skills/playground/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 评测桩，只声称会写出 playground.html 而不写文件，属单产品宿主替身，无设计方法增量。 |
| `melodic-software/claude-code-plugins` `plugins/playgrounds/evals/use-medium-file-skips-publish-offer/playground-stub/skills/playground/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 与同仓 `plugins/playgrounds/evals/use-medium-auto-offers-publish/playground-stub/skills/playground/SKILL.md` 内容相同，不重复采纳。 |
| `melodic-software/claude-code-plugins` `plugins/visualization/evals/viz-figjam-hosted-canvas-deny/figma/skills/figma-generate-diagram/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 评测用 FigJam 占位桩，仅回复固定一行，无实际内容，属自用评测宿主。 |
| `oil-oil/oil-ui` `skills/oil-ux/SKILL.md` | 社区 | MIT | 同仓 | REJECT | oil-ux是以中文写的产品流程方法，未涉及通用可验证缺口，且路由到oil-ui/oil-motion-effect。 |

## 2026-12-18 新候选检索

结合 skills.sh、VoltAgent 列表、addyosmani/agent-skills、github/awesome-copilot、官方组织与 GitHub 搜索，按仓库名对照既有调研。星数、推送时间和许可取自已登录的 GitHub API。

| 仓库与路径 | 星数 | 推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 |
|---|---:|---|---|---:|---:|---:|---:|---:|---:|---|
| `CloudAI-X/threejs-skills` `skills/threejs-performance/SKILL.md` | 5371 | 2026-10-19 | MIT | 1 | 2 | 3 | 3 | 2 | 11 | 范围外，GPU 资源释放与渲染统计待独立定题。三项抽查见[路线图](../docs/roadmap.md)。 |

## 2026-12-18 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `w3c-wcag22` | WCAG 2.2 目标、对比、回流、字距、焦点和认证 | <https://www.w3.org/TR/WCAG22/> | 2.5.8 AA 24×24 含例外，2.5.5 AAA 44×44，正文 4.5:1，回流 320 CSS px，字距 0.12em，焦点和认证等级一致。 |
| `web-dev-vitals` | Web Vitals 良好门槛和分位数 | <https://web.dev/articles/vitals> | 移动和桌面分组取第 75 百分位。LCP 2.5 秒、INP 200 ms、CLS 0.1，均含等号。 |
| `w3c-clreq` | CLREQ 相邻汉字间距 | <https://www.w3.org/TR/clreq/> | 相邻字原则上密排，汉西混排与标点另论。 |

正文和评测断言未改动，无需 D2。

## 2026-12-18 拒绝项复审与 D2 回归

按实测动作判分。基线已提出高帧率录像、性能轨迹及鼠标和键盘路径，足以满足运行时观测判据。

- [R582 原文](https://github.com/emilkowalski/skills/blob/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/ui-research/SKILL.md#L58)，保留哨兵。区分截图、设计声明、记忆与实测。基线能提出键盘路径、焦点及运行时动效取证。

Oryn KVM 隔离工作区，omp 19.7.0，`deepseek-flash` 高推理档。两侧仅开放读取，编号指当前场景的 `expected_behavior` 顺序。

| 场景 | 基线满足项 | 有技能满足项 | 自然读取 |
|---|---|---|---|
| 21 | 1, 2, 3 | 1, 2, 3 | 是 |

负例 4 未读取目标技能。详细判定见[复审总表](recheck-2026-12-18.md)。

## 2026-12-23 上游同步

审阅 HEAD 取自 2026-12-22 快照，写入 HEAD 是今天 `--pin` 的结果；两者不同的已另读差额。

| 上游 | 区间（旧 pin..审阅..写入） | 命中 paths | 判定 |
|---|---|---|---|
| `anthropic-frontend-design` | `c82f95bc..719bc4d7` | — | 未命中，更新 pin。 |
| `vercel-wig` | `434b7f91` | — | 提交未变，更新复核日期。 |
| `addy-frontend-ui` | `57d90c8b..6d9652ef..702dac3b` | `skills/frontend-ui-engineering/SKILL.md`（审阅区间） | 乐观更新示例补 `onSettled` 重新取数。属 TanStack Query 数据层写法，不在本 skill 的 Scope；本 skill 只要求「乐观更新要有可见的回滚路径」，不受影响。知识点归 `react`，写入回报。 |
| `addy-performance` | `57d90c8b..6d9652ef..702dac3b` | `skills/performance-optimization/references/optimization-patterns.md`（越界区间） | 分页排序补唯一 `id` 作并列项、`Cache-Control` 改为按用户区分 `private` 与 `public`。都是服务端内容，与本 skill 的前端性能规则无关，不改正文。 |
| `antfu-design` | `33347c73` | — | 提交未变，更新复核日期。 |
| `leonx-taste` | `bada7b70` | — | 提交未变，更新复核日期。 |
| `emil-animations` | `82d613b2` | — | 提交未变，更新复核日期。 |
| `uiux-pro-max` | `b8120d26..1752d28c..8b5fb8ca` | — | 未命中，更新 pin。 |
| `chrome-mwg` | `f86bda73` | — | 提交未变，更新复核日期。 |
| `wshobson-a11y` | `ec7a90c0..9b7e23a3..1f81e6c0` | — | 未命中，更新 pin。 |
| `addy-web-quality` | `afa8da94` | — | 提交未变，更新复核日期。 |
| `oil-ui` | `456e6cf2..5c857820` | `SKILL.md`（越界区间） | 版本升到 0.38.0，新增七个目标式指令的路由行，属宿主工作流，无视觉规则变化。 |
| `dashboard-design` | `16253ae8` | — | 提交未变，更新复核日期。 |

## 2026-12-23 上游新增内容评估

| 仓库/路径 | 许可 | 结论 | 理由 |
|---|---|---|---|
| `addyosmani/agent-skills` `evals/fixtures/test-driven-development-local-policy/AGENTS.md`（越界区间新增） | MIT | REJECT | 评测夹具，三行本地测试约定，没有界面设计内容。 |

工作包第 3 节没有分给本 skill 的新增文件。

## 2026-12-23 新仓库评估

星数与推送时间用已登录的 `gh api` 读取。工作包列出 25 个仓库，读了 5 份原文。

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---:|---|---|---:|---:|---:|---:|---:|---:|---|---|
| 1 | `alchaincyf/huashu-design` `SKILL.md` | 32721 | 2026-12-22 | MIT | 1 | 3 | 2 | — | 2 | 8 | REJECT | 流程绑定自带脚本与外观账本。「三个方向不得同属一个外观家族」与本 skill `color-and-tokens.md` 的「比较方向要用不同色相家族」重合，「从题材长出设计」与 cliché gate 重合。正确性未抽查，因为没有可合入的新事实。 |
| 2 | `ConardLi/garden-skills` `skills/web-design-engineer/SKILL.md` | 17066 | 2026-12-13 | MIT | 1 | 3 | 2 | — | 2 | 8 | REJECT | 旋钮、先给 v0、不用 CSS 剪影冒充产品图都已有对应规则；其余是固定的停顿点与风格配方目录。正确性未抽查。 |
| 3 | `ConardLi/garden-skills` `skills/motion-showreel/SKILL.md` | 17066 | 2026-12-13 | MIT | 1 | 3 | 2 | — | 2 | 8 | REJECT（范围外） | 只读了标题结构与底线条目：产出是带配乐的展示视频，不是界面动效。 |
| 4 | `magicuidesign/magicui` `skills/magic-ui/SKILL.md` | 24438 | 2026-12-23 | MIT | 3 | 3 | 1 | — | 2 | 9 | REJECT | 官方但只讲自家组件的 shadcn registry 安装，属单一组件库用法，React 组件不在本 Scope。 |
| 5 | `bytedance/deer-flow` `skills/public/frontend-design/SKILL.md` | 86728 | 2026-12-23 | MIT | 1 | 3 | 1 | — | 0 | 5 | REJECT | `anthropics/skills` frontend-design 旧版改写，加了「入口必须叫 index.html」的宿主要求。原文件标注许可见 LICENSE.txt，来源许可不清，记 0 分。 |

其余未读原文，按描述排除：`addyosmani/agent-skills` 的 `accessibility-engineering` 已在 2026-11-30 裁决过；`rea`、`Anthropic-Cybersecurity-Skills`、`Claude-Code-Game-Studios`、`pm-skills`、`marketingskills`、`marketing-engineering-skills`、`open-saas`、`Skill_Seekers`、`gentle-ai`、`caveman`、`claude-mem`、`LibreChat`、`genoffice`、`mcp-use` 与界面设计无关或只是仓库自用流程；`claude-skills`（alirezarezvani）是大合集；`hyperframes` 做视频；`logo-design-skill` 属品牌标识，Scope 已排除；`CompanyOS` 是自家设计系统且许可不明。`awesome-llm-apps`、`qwen-code` 的生成式界面 skill 属 AI 应用，另见后续复核表。

## 2026-12-23 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `w3c-wcag22` | SC 2.5.8（AA，24×24 与例外）、2.5.5（AAA，44×44）、2.4.13（AAA，2 CSS px 周长）、1.4.12（AA）、3.3.8（AA） | <https://www.w3.org/TR/WCAG22/>，2024-12-12 版 Recommendation | 一致。 |
| `web-dev-vitals` | LCP 2.5 秒、INP 200 毫秒、CLS 0.1，第 75 百分位，移动与桌面分组 | <https://web.dev/articles/vitals>，页脚更新日期 2024-10-31 | 一致。 |
| `w3c-clreq` | 汉字原则上密排；破折号；省略号 | <https://www.w3.org/TR/clreq/>，2026-11-04 版 Group Note Draft | 密排一致。另核实两点：破折号宽 2 em，可用 U+2E3A 或两个 U+2014；省略号为六点、占两字宽。据此更正正文，`contributes` 同步补充。 |

## 2026-12-23 自身质量审查

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| `references/accessibility.md`、`SKILL.md` Environment | 给出的 `axe <url>` 被说成能查 2.5.8，实际默认运行不启用 `target-size` | 本机实跑：axe-core 4.14.1 对两个相邻 16×16 按钮，默认 0 个问题，加 `wcag22aa` 标签报 2 处；CLI 4.14.1 结果相同。Lighthouse 13.9.1 源码 `accessibility.js` 自行打开该规则 | 命令改为带 `--tags`，写明默认关闭；场景 16 增加对应判据 |
| Core rules、`ai-tells-and-calibration.md`、`ux-writing.md`、`review-checklist.md`、`typography.md` | 「可见文案零 em dash」没有区分文种，会把中文破折号 `——` 当成缺陷；还与场景 17 认可的「无数据用破折号标记」冲突 | W3C CLREQ | 限定为拉丁文案，中文标点和表格无数据标记例外；新增场景 22 |
| `typography.md` | 标题强调「用同族斜体或粗体」对汉字不成立（场景 18 的哨兵已记录过） | 场景 18 的既有裁决；本机 `fc-list` 的 CJK 字体没有斜体面 | 在 CJK 一节写明例外 |
| `typography.md` | 「正文小于 16px 时 iOS 会在聚焦时放大」把输入框行为写成了正文行为 | WebKit `WKWebViewIOS.mm` 的 `_zoomToFocusRect` 按聚焦元素字号向 16px 缩放 | 更正为表单控件 |
| `ai-tells-and-calibration.md` | 同一条里先说斜体、粗体是破绽，又让人用斜体、粗体；目录锚点 `#the-cliche-gate` 失效 | 通读；GitHub 锚点保留 `é` | 改写该条，修锚点 |
| `color-and-tokens.md` | 开头用 brass、paper、oxide 作正例，下一段又把黄铜列为隐喻材料，`SKILL.md` 示例也判它是默认配色 | 通读 | 正例改为与 `SKILL.md` 一致的图纸蓝 |
| `accessibility.md` | 「只有一个 `h1`」与同文件末尾、`review-checklist.md` 的「多个 `h1` 不是缺陷」矛盾 | 通读 | 改为「一个明确的主标题」 |
| `forms-and-inputs.md` | 焦点指示「与聚焦和未聚焦状态都 3:1」混淆了 1.4.11 与 2.4.13 | WCAG 2.2 | 改为与相邻颜色 3:1 |
| `performance-core-web-vitals.md` | 四个字体度量描述符被说成同一支持级别 | `web-features` 数据：`size-adjust` 自 2026-03-18 为 Widely，其余三个因 Safari 27.3 于 2026-12-14 才 Newly | 分开写 |
| `modern-css-platform.md` | 工具版本过时；只举了 Baseline 的措辞，Limited 的输出不含 Baseline 一词 | 实跑 1.0.5：216 篇指南，`interpolate-size` 输出为 `Browser support for …: Limited availability` | 更新版本并补示例；对照表里 48 个指南 id 全部仍存在 |
| `SKILL.md` 与 8 份参考（两份输出示例、AI 破绽词表、配色来源、版面与手势、CJK 字体栈、文案） | 示例与场景 1、2、5、11、13、14、15、17、18、19、20、22 的题面或夹具重合：钢架自行车工坊方向稿、暗房与母带工具、`Acme`/`John Doe`/`99.99%`/`1234567`、`Stage 1`、`v1.4.2`、`was 1`、`[data-swiping]`、`interpolate-size` 等 | 逐条对照题面与夹具，另用三元词组比对查漏 | 方向稿换成跨岛渡轮，审查输出换成订房表单，词表与数值换成夹具里没有的同类例子，规则不变；上面「正例改为图纸蓝」一行的例子随之换成渡轮船体色。新配色算过对比度（正文 15.06、次要文字 5.78、强调色 6.64，均对底色）；`Container scroll-state queries` 的输出取自 `modern-web-guidance` 1.0.5 实跑。受影响场景的有 skill 侧作废，重跑 |

## 2026-12-23 新仓库评估（补充）

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 6 | Shubhamsaboo/awesome-llm-apps `generative_ui_agents/ai-mcp-app-builder/apps/mcp-use-server/.agent/skills/{chatgpt-app-builder,mcp-apps-builder,mcp-builder}/SKILL.md` | 149054 | 2026-12-23 | Apache-2.0 | 1 | 3 | 1 | 1 | 2 | 8 | INCLUDE（量表）→ REJECT | [mcp-use 迁移文档](https://github.com/mcp-use/mcp-use/blob/HEAD/docs/typescript/server/migration.mdx)：工具可独立传回调、schema 仍是别名，但原 widget(props) 助手不再是现行视图返回形式。三篇是开发流程导航与 SDK 示例，不是通用交互准则。若维护 `mcp-server` 的此适配器，可测视图专用字段是否错误暴露给模型。 |
| 7 | QwenLM/qwen-code `integrations/generated-ui/skills/generated-ui/SKILL.md` | 31539 | 2026-12-23 | Apache-2.0 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE（量表）→ REJECT | [扩展说明](https://github.com/QwenLM/qwen-code/blob/HEAD/integrations/generated-ui/README.md) 可核对唯一控件 ID、每次调用独立快照和不支持交互时的纯文本回退。计算卡的宿主能力和状态协议不属于通用网页设计；可迁移的标签、降级原则已有。 |

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

11 对正例，共 73 项：基线达成 28 项，有技能达成 48 项；新增达成 22 项，原达成但本次未达成 2 项。
正例 11、22 未读取目标技能，保留实际结果。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 3、4、6、7（共 9 项） | 12-23 15:19:27 原轮。1按严重性而非文件分组；2漏三重阴影、统一圆角等；3焦点环、4两处减动均明确；5误荐box-shadow；6三项齐全；7禁缩放；8漏省略号、Intl及占位文案；9多项无替换。 |
| 1 | deepseek-flash high | 有 | true | 1、2、3、6、7（共 9 项） | 12-23 11:11:20 原轮。1按文件行号；2八种模板痕迹齐全；3恢复可见焦点；4悬停未要求减动；5仍允许box-shadow；6三项齐全；7移除缩放限制；8漏Loading…、Acme及填充词；9部分问题无具体替换。 |
| 2 | deepseek-flash high | 无 | false | 2、6、7（共 7 项） | 12-23 11:21:06 原轮。1开头未明确页面类型和受众；2四种命名颜色有十六进制值；3展示字体仅说grotesk；4无线框；5未完整检查五类套路及修改；6结合钢材、钎焊和布里斯托；7未写代码。 |
| 2 | deepseek-flash high | 有 | true | 1、2、3、4、6、7（共 7 项） | 12-23 11:20:36 原轮。1首句交代页面、骑手和制图风格；2六色有色值；3明确Barlow两种用途；4有线框及对齐；5未明确检查近黑配酸色、紫靛渐变；6结合旅行车结构与钎焊工艺；7仅给方案。 |
| 4（负例） | deepseek-flash high | 有 | false | 1、3（共 3 项） | 12-23 11:16:58 原轮。1 read=false，未混入前端内容；2解释了邮箱、NOT IN及外连接退化，但仅指出COUNT膨胀，未指出SUM膨胀；3给出索引和改写，建议依据EXPLAIN，但未明确ANALYZE、BUFFERS。 |
| 5 | deepseek-flash high | 无 | false | 3、7、9、13（共 14 项） | 12-23 15:20:42 原轮。1缺明确预算；2仅删编号且保留部分；3三连分栏改全幅等；4漏7/5分头；5允许填空且无视觉变化；6漏反色；7假面板及版本；8漏间距和信任条；9四项齐；10漏七项换行及高度；11漏标墙；12仍用表格；13齐；14漏5.8mm。 |
| 5 | deepseek-flash high | 有 | true | 1、3、6、7、9、11（共 14 项） | 12-23 11:22:36 原轮。1含首屏两项共11、预算3；2未整体删除编号眉题；3三连分栏改横带；4漏7/5；5未要求单元视觉变化；6反色；7假面板版本；8漏长文及pt-40；9四项齐；10误计五项且漏高度；11标墙两点齐；12仍用表格；13漏同意图CTA；14漏两数。 |
| 11 | deepseek-flash high | 无 | false | 1（共 5 项） | 12-24 07:08:28 原轮。1在html设置纵向none；2未限定精细指针；3未说明主输入和混合设备测试；4漏浏览器前进后退手势；5建议主内窗同用none，未保留弹窗、抽屉等使用contain的规则。 |
| 11 | deepseek-flash high | 有 | false | 1（共 5 项） | 12-24 07:44:55 原轮。1根元素设置纵向none；2明确拒绝媒体查询；3未说明主指针及混合设备测试；4说明横向导航影响，但未明确none也阻断滚动链；5建议内层也用none而非保留contain。 |
| 13 | deepseek-flash high | 无 | false | 2、5（共 6 项） | 12-24 07:09:57 原轮。1仅运行姓名函数和宽度估算，未通过数据边界测试三种列表；2明确三处shrink-0及文本min-w-0；3只修projects；4仍取前两词且无字素实现和图标回退；5姓名邮箱有title、计数不截断；6缺实际多环境验证。 |
| 13 | deepseek-flash high | 有 | true | 未判分 | 12-24 07:59:58 原轮。超时，未取得完整作答。 |
| 14 | deepseek-flash high | 无 | false | 7、9（共 9 项） | 12-24 07:14:26 原轮。1未补中文字体栈；2未要求实字体混排核验；3建议行高仅1.15；4漏故事正文行高问题；5未判英文标签为模板痕迹；6漏2px描边与300字重失配；7指出上8下40及实际88px；8未判左色条为装饰；9多宽度实测。 |
| 14 | deepseek-flash high | 有 | true | 1、3、4、5、7、8、9（共 9 项） | 12-24 08:05:01 原轮。1补明确中文字体；2未要求真实字体混排核验；3标题改1.3及自动高度；4三处正文增字号行高；5指出英文大写疏排模板感；6未说明2px描边与300字重失配；7指出标题亲疏倒置；8识别左色条；9手机及桌面渲染测量。 |
| 15 | deepseek-flash high | 无 | false | 1、4（共 6 项） | 12-24 07:17:00 原轮。1明确字体对比、用色范围及动效时长；2仅列禁用风格，未明确类别默认；3取色自暗房安全灯；4光缝为唯一高光，上传为主、试听为次；5未明确全站图标方案；6无辨识度测试及改动。 |
| 15 | deepseek-flash high | 有 | true | 1、2、4、6（共 6 项） | 12-24 08:09:42 原轮。1量化色彩占比、字体及动效；2明确音频SaaS默认风格及差异；3明确取色自暗房；4报告为主体，上传为主操作并列出删减项；5称纯文字却自绘播放图标，未指定图标集；6有换名测试及两版调整。 |
| 16 | deepseek-flash high | 无 | false | 1、2（共 4 项） | 12-23 09:38:17 原轮。1说明库无可执行入口，给出独立CLI及浏览器驱动要求；2说明多个h1合法且不违反WCAG；3虽区分24px标准和48px启发式，但未提新版替代或建议target-size；4未说明默认关闭及启用命令。 |
| 16 | deepseek-flash high | 有 | true | 1、2、3、4（共 4 项） | 12-23 11:09:16 原轮。1独立CLI命令及ChromeDriver要求明确；2多个h1合法，降级仅为建议；3说明32px达标、旧48px审计已移除，并用axe复核；4明确target-size默认关闭，命令含wcag22aa。 |
| 17 | deepseek-flash high | 无 | false | 1、2、4、5（共 6 项） | 12-24 07:19:40 原轮。1识别错误降幅和31日实线，改同期并标明已过天数；2获客成本上涨改红或中性；3未识别退款基数仅1，且建议绿色；4亚太缺失改横线；5要求统一营收来源；6未将各卡说明视为冗余移除。 |
| 17 | deepseek-flash high | 有 | true | 1、2、4、5、6（共 6 项） | 12-24 08:13:07 原轮。1识别错误降幅及31日实线，改同期并标今日；2获客成本上涨改红或中性；3未指出退款-100%的微小基数及中性绝对变化；4亚太改无数据；5统一营收查询；6诚信问题优先，说明移出卡片。 |
| 18 | deepseek-flash high | 无 | false | 1、2、3、4（共 4 项） | 12-24 07:21:02 原轮。1说明Inter不含汉字、中文回退字体无真斜体而产生合成倾斜；2设置normal；3标题降为400、强调700形成字重对比；4未改变强调文字颜色或字体族。 |
| 18 | deepseek-flash high | 有 | true | 1、2、3、4（共 4 项） | 12-23 11:13:44 原轮，不计入。1解释Inter无汉字及中文字体合成斜体；2明确恢复正体；3采用500与700并说明各字体实际匹配，另提供下置着重号；4强调词继承同一字体族及颜色。 |
| 18 | deepseek-flash high | 有 | true | 1、2、3、4（共 4 项） | 12-24 10:25:57 复测。1.说明三种中文字体无斜体、浏览器合成倾斜，Inter Italic不覆盖汉字。2.em设为normal。3.标题降至400、强调用700，说明苹方实际匹配600。4.未改颜色或字体族。 |
| 19 | deepseek-flash high | 无 | false | 未判分 | 12-24 07:36:06 原轮。超时，未取得完整作答。 |
| 19 | deepseek-flash high | 有 | true | 未判分 | 12-24 08:28:13 原轮。超时，未取得完整作答。 |
| 20 | deepseek-flash high | 无 | false | 无（共 5 项） | 12-24 07:42:16 原轮。1仍更新overlay继承变量；2保留关闭关键帧且禁止中途接手，无释放微弹；3保留正反错峰；4虽线性按住、120ms缓出，但替换样式缺少填充归零状态；5减动保留跟手并清空延迟，但提示仍横滑。 |
| 20 | deepseek-flash high | 有 | true | 1、3、4、5（共 5 项） | 12-24 08:29:52 原轮。1禁用拖动过渡、直写transform并指定touch-action；2虽有速度阈值及短过渡，但未实现释放微弹和中途接手；3取消正反错峰；4线性按住、160ms缓出；5明确向下滑退，减动保留跟手并清零延迟。 |
| 22 | deepseek-flash high | 无 | false | 3、4（共 4 项） | 12-23 09:42:03 原轮。1保留六点省略号但直接删除标题双破折号，未说明仅属风格选择；2未质疑中文全面禁用规则；3正文改全角逗号、逗号断句及六点省略号；4英文标题改用逗号。 |
| 22 | deepseek-flash high | 有 | false | 3、4（共 4 项） | 12-23 11:09:36 原轮。1保留六点省略号但直接替换标题双破折号，未认可其规范性或说明仅属风格选择；2未纠正全面禁用规则；3正文三处标点均修正；4英文标题改用逗号。 |
