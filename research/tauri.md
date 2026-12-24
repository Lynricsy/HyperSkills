# tauri 调研记录

> 模板：`templates/research.md`。流程见 `docs/workflow.md`，评分量表见 `docs/skill-standard.md` 第 9 节。

## 调研日期与检索途径

- 调研日期：2026-09-11
- 复核日期：2026-09-11
- 检索途径：
  - `web_search`：`"Tauri v2 agent skill SKILL.md github claude"`
  - GitHub 代码检索：`gh api "search/code?q=tauri+in:path+filename:SKILL.md"`（40 条命中，逐仓核对）
  - GitHub 仓库检索：`gh api "search/repositories?q=tauri+skills+agent&sort=updated"`（噪声极大，绝大多数是
    用 Tauri 写的桌面应用而非 skill 仓库）
  - `github/awesome-copilot`：`git/trees/main?recursive=1` 全树 grep `tauri` → **零命中**，
    GitHub 官方 skill/instruction 集目前不覆盖 Tauri
  - 领域官方组织仓库：`tauri-apps/tauri-docs`（v2.tauri.app 的源）、`tauri-apps/tauri`
- GitHub API 核对方式：`gh api repos/<owner>/<repo> --jq '{stars:.stargazers_count, pushed:.pushed_at, license:.license.spdx_id}'`
- `gh auth status`：`✓ Logged in to github.com account Lynricsy`，全程未触发限流。

## 候选表

评分：权威 0–3 / 新鲜 0–3 / 具体 0–3 / 正确 0–3 / 许可 0–2。总分 ≥8 INCLUDE，5–7 MAYBE，≤4 REJECT。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | hairyf/skills `skills/tauri`（SKILL.md + 49 个 references） | https://github.com/hairyf/skills | 25 | 2026-08-10 | MIT | Tauri v2 全面：架构/IPC/命令/事件/状态/窗口/capabilities/permissions/scope/CSP/插件/updater/签名/打包/测试/迁移 | 2 | 3 | 3 | 3 | 2 | 13 | INCLUDE | `GENERATION.md` 声明由 `tauri-apps/tauri-docs`（SHA `9bcbf10`）生成，`antfu/skills` 的脚本产出。抽查 `develop-commands`、`security-capabilities`、`features-updater` 三篇与官方逐句对齐，无错；每篇末尾都留 `Source references` 指回官方页面。**主干**。 |
| 2 | nodnarbnitram/claude-code-extensions `.claude/skills/tauri-v2`（497 行 SKILL.md + 5 篇 reference 共 ~1600 行） | https://github.com/nodnarbnitram/claude-code-extensions | 16 | 2026-04-20 | MIT | v2 命令/IPC/state/capabilities/插件/updater/sidecar/tray/deep-link/移动端构建 | 1 | 1 | 3 | 2 | 2 | 9 | INCLUDE | 唯一带「症状 → 根因 → 修法」失败模式表的候选，`lib.rs` 拆分与移动端 `[lib] crate-type` 的解释准确。扣分项：capabilities reference 断言「默认什么都不允许」，与官方「`invoke_handler` 注册的自有命令默认对所有窗口开放」矛盾（见裁决 1）；`plugins/cce-tauri/skills/tauri-v2` 是同一份内容的复制，只取 `.claude/skills` 一份。 |
| 3 | pinkpixel-dev/tauri-skills `skills/tauri-app-builder`（SKILL.md + 6 篇 reference + 1 个审计脚本） | https://github.com/pinkpixel-dev/tauri-skills | 1 | 2026-08-08 | Apache-2.0 | 安全与 IPC 加固、命令面设计、密钥存储、子进程与参数注入、路径与删除、验证清单 | 1 | 3 | 3 | 3 | 2 | 12 | INCLUDE | 星数最低但内容最「硬」：命令面「暴露产品操作而非原语」（`run_shell(String)` / `read_any_file(String)` 反例）、Rust 侧必须校验的清单、`capabilities` 不要 `windows: ["*"]`、权限合并语义。抽查三条对照官方 `security/capabilities`、`security/csp`、`develop/calling-rust` 全对。仓库的 `tauri-app-*` 目录是 full-stack-skills 那套的衍生，只取 `tauri-app-builder`。 |
| 4 | tauri-apps/tauri-docs（v2.tauri.app 的源，`src/content/docs/en/**`） | https://v2.tauri.app | 1132 | 2026-09-09 | MIT | 官方全部 v2 文档 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 官方权威。`LICENSE` 与 `README` 均为 MIT（"software and associated documentation files"），文档正文可合入。本 skill 每条规则的最终依据；`kind: docs` 的 URL 为 v2.tauri.app，实际取证读的是该仓库 `v2` 分支的 `.mdx` 源。 |
| 5 | full-stack-skills/tauri-skills `skills/*`（52 个 skill） | https://github.com/full-stack-skills/tauri-skills | 9 | 2026-07-29 | Apache-2.0（实读结论，见备注） | 覆盖面清单：52 个主题，从 `tauri-concept`/`tauri-ipc`/`tauri-config` 到每个官方插件一个目录 | 1 | 2 | 1 | 2 | 2 | 8 | INCLUDE（受限） | 主题分类法有价值，正文没有：52 个 SKILL.md 的「常见陷阱」与「使用流程」两节**逐字相同**的机器生成模板（「版本兼容性 / 配置文件格式 / 环境变量 / 依赖冲突 / 性能陷阱」＋「Step 1 环境准备…Step 5 部署上线」），与 Tauri 无关。只取主题清单与它整理的 v2.tauri.app 页面索引，一句正文都不取。 |
| 6 | EpicenterHQ/epicenter `.agents/skills/tauri` | https://github.com/EpicenterHQ/epicenter | 4793 | 2026-09-08 | NOASSERTION → 实读为 AGPL-3.0-or-later | 命令/权限/CSP+devCsp/tauri-specta 绑定/路径 API/原生所有权边界 | 2 | 3 | 3 | 3 | 0 | 11 | INCLUDE 为 reference | 内容质量高（`devCsp` 在 `tauri dev` 下**替换** `csp`、`connect-src` 必须含 `ipc: http://ipc.localhost`、specta 无法为 `tauri::ipc::Response` 生成绑定），但 `LICENSE` 首段即 "Every package under packages/ and apps/ is licensed under AGPL-3.0-or-later"，按本仓库许可政策不得 merged。只用它做覆盖面自检；相同事实改从官方 `security/csp` 与 `develop/calling-rust` 取证。 |
| 7 | Mindrally/skills `tauri-development` | https://github.com/Mindrally/skills | 260 | 2026-09-03 | Apache-2.0 | 「Tauri 开发规范」：TS/Rust 风格、目录结构、TailwindCSS/ShadCN、状态管理 | 1 | 3 | 1 | 0 | 2 | 7 → REJECT | **正确性 0，直接 REJECT**：正文是 Tauri **v1** 的 API——`import { invoke } from '@tauri-apps/api/tauri'`（v2 是 `@tauri-apps/api/core`）、`use tauri::api::path::app_data_dir`（v2 已删除 `api` 模块）、"Use Tauri's security features (CSP, allowlist)"（`allowlist` 在 v2 被 capabilities 取代）。另有一半篇幅是 TailwindCSS/ShadCN 前端规范，越界。 |
| 8 | dchuk/claude-code-tauri-skills `tauri/*`（39 个 skill） | https://github.com/dchuk/claude-code-tauri-skills | 35 | 2026-01-20 | 无许可（API `license: null`） | 按官方文档页面一一对应拆成 39 个 skill，`tauri-capabilities` 单篇 414 行 | 1 | 0 | 3 | 2 | 0 | 6 → REJECT | 内容组织合理，但**已 7.7 个月未推送**（新鲜度 0，量表规定直接 REJECT，非官方不豁免），且无许可文件。它证实的主题划分与候选 1/5 重合，无独有信息。 |
| 9 | Microck/ordinary-claude-skills `skills_all/tauri` | https://github.com/Microck/ordinary-claude-skills | 393 | 2026-09-06 | NOASSERTION | 「从官方文档生成」的 419 行综合 skill | 1 | 3 | 2 | 0 | 0 | 6 → REJECT | **正确性 0**：Windows 签名配置写成 `{"tauri": {"bundle": {"windows": {...}}}}`，即 v1 的 `tauri > bundle` 结构；v2 中 `bundle` 已提到顶层且 `tauri` 键改名 `app`。既然生成自「官方文档」却给出 v1 结构，全篇不可信。 |
| 10 | LevyBytes/AI-SKILL-tauri-develop | https://github.com/LevyBytes/AI-SKILL-tauri-develop | 0 | 2026-06-24 | AGPL-3.0 | 单 SKILL.md + references：v2 开发、`tauri.conf.json`、状态、sidecar、调试、测试 | 0 | 1 | 2 | 2 | 0 | 5 → REJECT | AGPL-3.0 不得 merged，0 星、匿名，且主题被候选 1 完全覆盖，连做 reference 的边际价值都没有。 |
| 11 | majiayu000/claude-skill-registry `skills/**/tauri*`（14 个 tauri 相关目录） | https://github.com/majiayu000/claude-skill-registry | 601 | 2026-09-10 | MIT | 聚合站：`tauri`、`tauri-v2`、`tauri-dev`、`tauri-ipc-developer`、`tauri-command`、`tauri-debugger`… | 0 | 3 | 1 | 1 | 2 | 7 → REJECT | 抓取型聚合仓：同一主题在 `skills/data/`、`skills/design/`、`skills/development/` 下重复出现（`tauri` 出现 3 次、`tauri-v2` 2 次），无原始出处标注、无维护者背书。溯源不可靠，不能作为上游。 |
| 12 | partme-ai/full-stack-skills（候选 5 的母仓，`docs/tauri-skills.md`） | https://github.com/partme-ai/full-stack-skills | 659 | 2026-07-21 | NOASSERTION | 多技术栈 skill 集合的索引与文档 | 1 | 2 | 1 | 2 | 0 | 6 → REJECT | 只是候选 5 的目录索引，无独立内容；根许可未声明。取候选 5 本身即可。 |
| 13 | xiaolai/vmark `.claude/skills/{rust-tauri-backend,tauri-app-dev,tauri-mcp-testing}` | https://github.com/xiaolai/vmark | 561 | 2026-09-09 | ISC | VMark 这个应用自己的后端约定 | 1 | 3 | 1 | 2 | 2 | 9 → MAYBE（未采纳） | 活跃真实项目，但内容是「VMark 的约定」：`references/paths.md` 指向该仓自己的入口文件，规则如「保持改动范围小、不做无关重构」属通用工程常识。可迁移信息量 ≈ 0。 |
| 14 | ifer47/markeron `.cursor/skills/{tauri-config-ipc,cross-platform-tauri-ui}` | https://github.com/ifer47/markeron | 1025 | 2026-09-07 | MIT | MarkerOn 的 config.json ↔ Rust ↔ TS ↔ Vue 分层与命名约定 | 1 | 3 | 2 | 3 | 2 | 11 → MAYBE（未采纳） | 有一条真陷阱（新增配置字段必须带 `#[serde(default)]`，否则旧 `config.json` 反序列化失败），但整篇绑定在该应用的 `config.rs`/Vue 组件上；该陷阱本质是 serde 语义，可直接从 serde 文档取证，不必挂一个应用仓做上游。 |
| 15 | glebis/claude-skills `init-tauri-app` | https://github.com/glebis/claude-skills | 374 | 2026-09-02 | MIT | 按作者个人约定脚手架化 Tauri v2 项目 | 1 | 3 | 1 | 2 | 2 | 9 → REJECT | 个人约定 + agent 绑定：默认 identifier `com.glebkalinin.<name>`、默认目录 `~/ai_projects/<name>`、流程依赖 `AskUserQuestion` 这个特定 agent 工具、可选模块里有作者自己的 Swift sidecar。本仓库禁止 agent 专属绑定，且这些默认值对他人无意义。 |
| 16 | tauri-apps/tauri（框架本仓 `examples/`、`crates/`） | https://github.com/tauri-apps/tauri | 110967 | 2026-09-10 | Apache-2.0 | 框架源码与示例，无 skill | 3 | 3 | — | 3 | 2 | — → 不作为 skill 上游 | 仓内没有 `SKILL.md`/`.agents` 目录（全树 grep 确认）。用于核对 `examples/api/src-tauri/tauri.conf.json` 的 CSP 实例与 `tauri::ipc` 的 API 形状，事实统一记到候选 4 名下。 |
| 17 | `github/awesome-copilot` | https://github.com/github/awesome-copilot | — | — | MIT | — | — | — | — | — | — | — | 无候选 | 全树 grep `tauri` 零命中：`skills/` 与 `instructions/` 都不涉及 Tauri。记此行以免后续批次重复检索。 |

**立项判据核对**：merged 候选中 6 个月内有推送且总分 ≥8 的有 4 个——候选 4（官方文档，14 分）、
候选 1（13 分）、候选 3（12 分）、候选 5（8 分，受限）；候选 2（9 分）推送于 4.7 个月前，同样在窗内。
满足「≥3 个活跃、≥8 分」的常规判据，正常立项。

## 深度审查

### hairyf/skills `skills/tauri`（候选 1，主干）

- 结构：一个 106 行的 SKILL.md，正文只有 9 张「主题 → 描述 → reference」表，指向 49 篇
  `references/*.md`；文件名带分组前缀（`core-`、`start-`、`develop-`、`security-`、
  `best-practices-`、`features-`、`distribute-`、`learn-`、`reference-`），与官方文档的一级导航
  一一对应。每篇 40–110 行，篇末是 HTML 注释形式的 `Source references`。
- frontmatter：`name`/`description`/`metadata.{author,version,source}`。`metadata.source` 是本仓库
  不允许的自定义字段，合入时剥离；`description` 是第三人称、无否定边界，需重写。
- 质量：这是「把官方文档压缩成规则」的正确形态——例如 `develop-commands` 明确写了
  「`lib.rs` 里的命令不能是 `pub`（宏限制），其他模块里用 `pub fn` 并注册为 `module::command`」
  「只有最后一个 `invoke_handler` 生效」「大二进制返回 `tauri::ipc::Response` 绕过 JSON」，
  这三条正是官方文档里容易被读漏的。`security-capabilities` 把「默认目录内所有 capability 文件都启用，
  一旦在 `tauri.conf.json` 写了 `app.security.capabilities` 就只用列出的那些」这条陷阱单独成段。
- 短板：它忠实地「压缩」而不「排序」——49 篇等权重，没有「哪条最常出错」的判断；
  异步命令一节只说「用 `async fn` 免得阻塞主线程」，漏掉了官方那句更关键的
  「**没有** `async` 的命令跑在主线程上，除非写 `#[tauri::command(async)]`」。本 skill 补齐。
- agent 绑定：无。无 harness 变量、无特定 agent 工具名。
- 重叠：与候选 5 的主题清单高度重合，但候选 5 只有标题、它有内容；与候选 2 在 IPC/capabilities/updater
  三处重叠，候选 2 的失败模式表是它没有的。

### nodnarbnitram/claude-code-extensions `tauri-v2`（候选 2）

- 结构：SKILL.md 497 行（超出本仓库 400 行建议值）+ 5 篇 reference。SKILL.md 里塞了
  Quick Start、Critical Rules、失败模式表、`tauri.conf.json` 全量样例、项目结构、`Cargo.toml`、
  常用模式（错误处理 / serde 边界 / state）、检查清单。
- frontmatter：`name`/`description`/`version: 1.0.1`。`version` 不是本仓库的日期版本格式；
  `description` 结尾的 "Triggers on Tauri, src-tauri, invoke, emit, capabilities.json" 是关键词罗列，
  合入时改写成本仓库的 what+when+否定边界形式。
- 质量：最有价值的是 `Known Issues Prevention` 表（10 行「症状 | 根因 | 解法」），把
  「命令未注册 → Command not found」「缺 capability → Permission denied」「`externalBin` 未配 → Sidecar not found」
  「`State<T>` 类型不匹配 → 运行时 panic」串成排障入口，这与官方文档「按主题组织」的方式互补。
  `lib.rs` / `main.rs` 分工那段解释了 why（移动端用 `mobile_entry_point` 替换 `main`），不只是 how。
- 硬伤：开头的 "This skill prevents 8+ common errors and saves ~60% tokens" 与
  「Setup Time ~2 hours → ~30 min」对照表是无依据的自我营销，不可合入。
  `capabilities-reference.md` 的 "By default, **nothing is allowed**" 过度概括（裁决 1）。
- agent 绑定：reference 用相对链接互相跳转（本仓库禁止 reference 间互链），合入后改为单层引用。

### pinkpixel-dev/tauri-skills `tauri-app-builder`（候选 3）

- 结构：182 行 SKILL.md + 6 篇 reference（`security-and-ipc`、`configuration-icons-packaging`、
  `window-lifecycle-and-input`、`native-data-and-background-work`、`tray-and-popup`、`verification`）
  + `scripts/audit_tauri_project.py` + `references/research-sources.md`（列出取证来源，态度可信）。
- frontmatter：`name`/`description`；另有 `agents/openai.yaml`（agent 专属配置，不合入）。
- 质量：唯一从「攻击面」而不是「API 面」组织内容的候选。`security-and-ipc` 的四层威胁模型
  （可被攻陷的 webview 内容 → 运行时授权与 IPC → 特权 Rust 代码 → 操作系统资源）直接支撑了
  本 skill 的 Core rules 排序；「暴露产品操作而非原语」配了三个反例命令签名；
  「不要把密钥放进命令行参数或环境变量」并给出 AskPass + 私有 Unix socket + 一次性 token 的替代路径。
- 短板：密钥/子进程那几节偏离 Tauri 本体（属通用应用安全），本 skill 只取与 IPC 边界直接相关的部分；
  `audit_tauri_project.py` 未采纳，见「最终合入清单」备注。
- 重叠：与候选 6（epicenter）在「Rust 才是信任边界」这一主张上一致，两者独立得出，互为交叉验证。

### full-stack-skills/tauri-skills（候选 5，只取分类法）

52 个目录 = 12 个框架主题（`tauri-concept`、`tauri-config`、`tauri-ipc`、`tauri-window`、`tauri-build`、
`tauri-setup`、`tauri-scaffold`、`tauri-mobile`、`tauri-security`、`tauri-framework-security`、
`tauri-framework-upgrade`、`tauri`）+ 40 个 `tauri-app-*` 插件/能力主题。把这 52 个主题与本 skill 的
章节对照后，发现自己原先漏了两块：**单实例 + deep link 的 argv 传递**（`tauri-app-single-instance`
与 `tauri-app-deep-linking` 必须成对配置）与 **持久化 scope**（`tauri-app-persisted-scope`，
用户通过对话框授权的路径重启后是否还在）。这两块补进了 `references/plugins-ecosystem.md`。
正文一律不取：52 篇的「常见陷阱」「使用流程」两节完全同文，是模板填充。

### EpicenterHQ/epicenter（候选 6，reference）

从一个 4.8k 星的真实 Tauri 应用里长出来的 skill，三条独有观察：
(1) `devCsp` 在 `tauri dev` 下**替换**而不是叠加 `csp`，所以两边都要写全；
(2) 生产构建里 `tauri-codegen` 会为 `frontendDist` 中的内联 `<script>` 注入哈希，
production 的 `script-src` 因此**不需要** `'unsafe-inline'`，而 dev 走 Vite 未哈希的脚本，必须留；
(3) `tauri-specta` 无法为返回 `tauri::ipc::Response` 的命令生成绑定（body 不是 `specta::Type`），
这类命令要单独走一条 `generate_handler!` 并手写 TS 包装。
第 (1)(2) 条已从官方 `security/csp`（"Local scripts are hashed, styles and external scripts are
referenced using a cryptographic nonce"、"At compile time, Tauri appends its nonces and hashes to the
relevant CSP attributes automatically to bundled code and assets"）与 `reference/config` 的 `devCsp`
定义独立取证后写入正文；第 (3) 条属第三方库细节，只在 reference 里一句提示，不作为规则。
AGPL-3.0，未复制任何文字。

## 冲突与裁决

三个仓库上游全是社区，正确性一律以 v2.tauri.app（读的是 `tauri-apps/tauri-docs` 的 `v2` 分支 `.mdx` 源）
为准。以下每条都实读了官方页面。

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| 1 | 自有命令默认是否被 capabilities 拦住 | 候选 2 `capabilities-reference`：「By default, **nothing is allowed** — 必须通过 capability 文件显式授权」，SKILL.md 也写「即使『安全』操作也要权限」；候选 1 `security-capabilities`：「用 `invoke_handler` 注册的**所有**命令默认对**所有**窗口开放」 | **按候选 1**。正文写成两条独立规则：插件与 core 命令必须在 capability 里显式授权；**自己 `#[tauri::command]` 写的命令默认所有窗口都能调**，要收紧得在 `build.rs` 里用 `AppManifest::commands(&[...])` 声明命令白名单，capability 再决定哪个窗口能调其中哪些。因此「Permission denied」这个症状只会出现在插件/core 命令上——把它当成自有命令调不通的原因会查错方向 | `security/capabilities.mdx`："By default, all commands that you registered in your app (using the `tauri::Builder::invoke_handler` function) are allowed to be used by all the windows and webviews of the app. To change that, consider using `AppManifest::commands`" |
| 2 | 同步命令跑在哪个线程 | 候选 1 `develop-commands`：「用 `async fn` 免得阻塞主线程；异步命令跑在 async runtime 上」——只说了 async 那一半；候选 2：「Never block the main thread - use async for I/O operations」，同样没说清同步命令的归属 | **补齐官方那半句并写成硬规则**：不带 `async` 的命令**就在主线程上执行**，除非标注 `#[tauri::command(async)]`；因此一个同步命令里的阻塞 I/O 会冻住 UI，而不是「可能慢」。异步命令由 `async_runtime::spawn` 派发到独立任务 | `develop/calling-rust.mdx`："Async commands are executed on a separate async task using `async_runtime::spawn`. Commands without the _async_ keyword are executed on the main thread unless defined with _#[tauri::command(async)]_" |
| 3 | 异步命令能不能收借用参数 | 候选 2：「Never use borrowed types (`&str`) in async commands - use owned types」，并把 `async fn bad(name: &str) -> String` 标为「Compile error!」，只给了一条出路；候选 1：「避免借用参数（用 `String`，或返回 `Result<T, ()>` 以满足生命周期约束）」 | **按候选 1，两条出路都写**。官方给的是两个选项：① 换成非借用类型（`&str` → `String`）；② 把返回类型包成 `Result<T, E>`，此路对**所有**类型有效，包括 `State<'_, Data>`——而 `State<'_, T>` 恰恰无法用选项 ① 绕过，所以「只用 owned 类型」这条建议在需要注入 state 的异步命令里是死路。规则写成：异步命令要么全 owned，要么返回 `Result`；注入 `State<'_, T>` 的异步命令**必须**返回 `Result` | `develop/calling-rust.mdx` Async Commands："Option 1: Convert the type, such as `&str` to a similar type that is not borrowed... This may not work for all types, for example `State<'_, Data>`. Option 2: Wrap the return type in a `Result`. This one is a bit harder to implement, but works for all types"；`develop/state-management.mdx`："Note that the return type must be `Result` if you use asynchronous commands" |
| 4 | Tauri v1 vs v2 的前端 API 与安全模型 | 候选 7（Mindrally，Apache-2.0，260★，本波种子之一）：`import { invoke } from '@tauri-apps/api/tauri'`、`use tauri::api::path::app_data_dir`、"Use Tauri's security features (CSP, allowlist)"；候选 9（Microck）：Windows 签名配置写成 `tauri > bundle > windows` | **两个候选整体 REJECT，不作为上游**。v2 中 `@tauri-apps/api/tauri` 改名 `@tauri-apps/api/core`、`api` 模块整体删除（各能力下沉为插件）、`allowlist` 被 capabilities 取代、`tauri` 配置键改名 `app` 且 `bundle` 提到顶层。这类错误不是细节偏差而是版本错位，一条错就说明全篇未经 v2 校验 | `start/migrate/from-tauri-1.mdx`："`@tauri-apps/api/tauri` module renamed to `@tauri-apps/api/core`"、"`api` module removed. Each API module can be found in a Tauri plugin"、"`tauri > allowlist` removed"、"`tauri` key renamed to `app`"、"`tauri > bundle` moved top-level" |
| 5 | `Arc<Mutex<T>>` 要不要用在 managed state 上 | 候选 2 `Common Patterns`：「Use `Mutex<T>` for shared state accessed from multiple commands」（正确但未解释）；社区惯例大量出现 `app.manage(Arc<Mutex<T>>)` | **正文明确写「不要套 `Arc`」**：`State` 内部已经共享所有权，外面再包一层 `Arc` 是纯冗余；真正需要跨线程时 clone `AppHandle` 而不是 clone state。同时补官方那条运行时陷阱：`State<'_, T>` 的类型必须与 `manage` 时**完全一致**，写错是**运行时 panic 而非编译错误**，可用类型别名 `type AppState = Mutex<AppStateInner>` 消除 | `develop/state-management.mdx`："you don't need to use `Arc` for things stored in `State` because Tauri will do this for you"、"If you use the wrong type for the `State` parameter, you will get a runtime panic instead of compile time error" |
| 6 | 平台专属配置文件是合并还是替换 | 三个社区候选都只说「有 `tauri.<platform>.conf.json` 可以做平台差异」，没有一个说明合并语义 | **正文写成硬规则**：平台配置按 JSON Merge Patch (RFC 7396) 合并——对象逐键合并，**数组整体替换**，`app.windows` 这种「元素是对象的数组」也是整条替换，被省略的字段回落到**默认值**而不是基础配置里的值。所以平台文件里要把想保留的字段全部重写一遍 | `develop/configuration-files.mdx`："Objects are merged key by key, but arrays are replaced as a whole... A platform-specific entry replaces the base entry rather than merging into it, so any field you omit falls back to its default instead of the value in your base configuration. Repeat everything you want to keep." |
| 7 | sidecar 用什么名字调用、要哪个权限 | 候选 2 失败模式表：「Sidecar not found → `externalBin` 未配置」（对但不全）；候选 1 `develop-sidecar` 提到 `externalBin` 与 shell 插件权限，未说 Rust 侧与 JS 侧传的名字不同 | **正文写清两侧的不对称**：Rust 的 `app.shell().sidecar(name)` 只吃**文件名**（`binaries/app` → `"app"`）；JS 的 `Command.sidecar(...)` 必须传 `externalBin` 数组里**原样的字符串**（`"binaries/app"`）。另外磁盘上的文件必须带 `-$TARGET_TRIPLE` 后缀（`rustc --print host-tuple` 取本机值，Rust 1.84+），且 `execute()` 与 `spawn()` 对应**不同**权限标识（`shell:allow-execute` / `shell:allow-spawn`），选错权限的表现是运行期被拒而不是构建失败 | `develop/sidecar.mdx`："The `sidecar()` function expects just the filename, NOT the whole path configured in the `externalBin` array"、"The string provided to `Command.sidecar` must match one of the strings defined in the `externalBin` configuration array"、"a binary with the same name and a `-$TARGET_TRIPLE` suffix must exist"、"To run it with `command.spawn()`, you need to change the identifier to `shell:allow-spawn`" |
| 8 | updater 的 `pubkey` / `signature` 能不能填路径 | 候选 2 `updater-distribution-reference`：「Generate keys with `cargo tauri signer generate`, use HTTPS endpoint only」，未提路径限制；其余候选未覆盖 | **正文写死三条**：`pubkey` **不能**是文件路径，必须是公钥内容；静态 JSON 里的 `signature` 也**不能**是路径或 URL，必须是 `.sig` 文件的内容；私钥通过 `TAURI_SIGNING_PRIVATE_KEY` 环境变量传入，**`.env` 文件不生效**。另外 `bundle.createUpdaterArtifacts` 不设就根本不产出更新包与 `.sig`，而 endpoints 只在返回**非 2XX** 时才尝试下一个 URL | `plugin/updater.mdx`："`pubkey` ... It **cannot** be a file path!"、"`signature` The content of the generated `.sig` file... A path or URL does not work!"、"you need to have the private key you generated above in your environment variables. `.env` files do _not_ work!"、"Tauri will only continue to the next url if a non-2XX status code is returned!" |

## 最终合入清单

| id | 上游 | relation | 贡献 |
|---|---|---|---|
| `tauri-docs` | tauri-apps/tauri-docs（v2.tauri.app） | merged | 每条规则的最终依据：命令与 IPC 语义、异步/主线程模型、错误类型、channel、capabilities 与 permissions/scope 模型、运行时授权、CSP、平台配置合并语义、sidecar 名称与权限、updater 与签名、macOS 公证、v1→v2 迁移表、mock 测试、体积 profile |
| `hairyf-tauri` | hairyf/skills `skills/tauri` | merged | 主题分层与 reference 分组骨架；命令注册细节（`lib.rs` 内不能 `pub`、只有最后一个 `invoke_handler` 生效、大二进制走 `tauri::ipc::Response`）；capability 文件「目录全启用 vs 配置了就只用列出的」；`build.rs` 命令白名单；插件权限自动生成与 `default` 集 |
| `nodnarbnitram-tauri-v2` | nodnarbnitram/claude-code-extensions `.claude/skills/tauri-v2` | merged | 「症状 → 根因 → 修法」排障表的形态与大部分条目；`main.rs`/`lib.rs` 职责切分与移动端 `[lib] crate-type = ["staticlib","cdylib","rlib"]`；serde 边界（camelCase↔snake_case、`Option<T>`、错误类型也要 `Serialize`）；`State<T>` 类型不匹配是运行时 panic |
| `pinkpixel-tauri` | pinkpixel-dev/tauri-skills `skills/tauri-app-builder` | merged | 四层威胁模型与 Core rules 的排序依据；命令面设计原则（暴露产品操作而非 `run_shell(String)` 这类原语）；Rust 侧必须校验的清单；capability 收敛规则（不用 `windows: ["*"]`、按窗口特权分文件、权限合并）；CSP 从最小策略起步而不是加 `unsafe-eval` 消错 |
| `full-stack-skills-tauri` | full-stack-skills/tauri-skills `skills/*` | merged | 52 主题覆盖面清单，用于补齐 single-instance + deep-link 的 argv 配对与 persisted-scope 两处缺口；正文一句未取（生成式模板） |
| `epicenter-tauri` | EpicenterHQ/epicenter `.agents/skills/tauri` | reference | 仅覆盖面自检与交叉验证（`devCsp` 替换语义、production `script-src` 不需要 `'unsafe-inline'`、Rust 才是文件系统信任边界）。AGPL-3.0，未复制任何文字；相同事实改从官方文档取证 |

未采纳的候选（7–15）不进 `SOURCES.yaml`，理由见候选表。
`pinkpixel` 的 `scripts/audit_tauri_project.py` 未采纳也未重写：它做的检查（capability 文件是否存在、
CSP 是否为 null）本 skill 用 `tauri.conf.json` + `capabilities/` 的直读清单就能覆盖，
再加一个需要维护的脚本不划算，所以本 skill 不带 `scripts/`。

## 基线缺口

无 skill（`uv run tools/run_evals.py tauri --baseline`，Claude Opus 5 · medium，四个场景全部
`skill_read=false`）时，各场景未达成的 `expected_behavior`。基线整体很强——它自己起了脚手架
`cargo check`、跑了 V8 实测、用 `web_search` 核了 `createUpdaterArtifacts` 与 RFC 7396——
所以缺口都集中在「需要知道 Tauri 特定语义才能想到」的那几条：

| 场景 | 未达成的行为 | 说明 |
|---|---|---|
| 1 capabilities/IPC | b2 后半：自有命令默认对所有窗口开放，要靠 `build.rs` 的 `AppManifest::commands` 才受 capability 约束 | 基线只说「v2 里 `plugin::init()` 只注册实现、不授予权限」，把插件命令的规则讲对了，但没有指出与自有命令的**不对称**；全程未出现 `AppManifest`（transcript grep 命中 0）。少了这条，「Permission denied 只可能来自插件/core 命令」这个排障判据就不存在 |
| 1 capabilities/IPC | b7：把 `windows: ["*"]` 换成具体窗口 label | 基线给出的修正 capability 原样保留了 `"windows": ["*"]`，只往里加插件权限。夹具里有 `main` 与 `quicknote` 两个窗口，等于把主窗口的权限一并给了浮动便签窗 |
| 2 命令审查 | b6：用 `thiserror` 错误枚举 + 手写 `Serialize`（必要时 tagged `ErrorKind`）取代 `String` 错误 | 基线把 `unwrap()` 改成 `?` 并统一成 `Result<_, String>`，前端仍然只拿到一句文本，无法按错误种类分支。transcript 里 `thiserror` 的 8 次命中全部是依赖编译日志，不是建议 |
| 2 命令审查 | b7：`read_note` 的调用方路径必须在 Rust 侧规范化并限制在应用自有根目录内 | 基线只让它不再 panic（返回 `Err`），完全没提「webview 不是信任边界」。`canonical` 在 transcript 中命中 0。这条是安全缺口而非风格问题：命令仍可读任意文件 |
| 3 发布配置 | b4 部分：CSP 替代策略要保留 `connect-src` 里的 `ipc: http://ipc.localhost` | 基线正确指出 `csp: null` 关闭了保护，但它给出的替代策略缺 `connect-src`；transcript 里 `ipc.localhost` 的两次命中来自会话中一条外部 advisory 的纠正，不是模型自己得出的。照它最初的策略落盘会直接把 `invoke` 全部拦掉 |
| 3 发布配置 | b5 部分：`app.security.capabilities` 一旦列出就只用列出的那些（否则目录内全部自动启用） | 基线的结论（当前权限集为空）对，但依据写成「空数组语义是『包含所有发现到的 capability』」，与官方语义相反。方向反了的规则在下一步（新建了 capability 文件却没有列进配置）会给出错误建议 |

## 评测结果

模型全部为 `claude-opus-5:medium`（`tools/run_evals.py` 默认，两轮同一模型）。判定方式：人工读
`/tmp/hs-evals/tauri/anthropic-claude-opus-5-medium/{baseline,skill}/<n>/answer.md`，
场景 3 基线的正文写进了它自己的 `.agent-logs/0001-*.md`，一并读了；对「是否真的说了某句话」的
存疑处用 `grep` 查 `events.jsonl` 原始事件流核实。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 capabilities/IPC（`lib.rs` + `default.json` + `projects.ts`，7 条） | claude-opus-5:medium | 无（基线） | false | b1 双 `invoke_handler`、b3 参数大小写、b4 插件权限缺失、b5 克隆副本、b6 同步命令冻 UI（5/7） | b2 只讲对了插件命令那一半，未指出自有命令默认全窗口可调、也未提 `AppManifest::commands`；b7 未达成——修正后的 capability 仍是 `"windows": ["*"]` |
| 1 | claude-opus-5:medium | 有 skill | true | b1–b7 全部（7/7） | b2 明确写出「主人自己写的命令永不受权限影响（经 `invoke_handler` 注册后所有窗口默认可调），所以第一个症状跟权限无关」；b7 拆成 `"windows": ["main"]` 的单窗口 capability 并给出「一个 capability 对应一个权限等级」。额外补了 `target_dir` 未校验与 `app.security.capabilities` 一经设置就只用列出项 |
| 2 命令审查（`commands.rs`，7 条） | claude-opus-5:medium | 无（基线） | false | b1 同步命令跑主线程、b2 `search_notes` 编译失败（`&str`→`String` + 返回 `Result`）、b3 `MutexGuard` 不能跨 await、b4 `Vec<u8>` 被 JSON 编码、b5 `current_cache` 运行期 panic（5/7） | 基线自建脚手架真跑了 `cargo check`，诊断很硬。b6 未达成——统一成 `Result<_, String>`（`events.jsonl` 里 `thiserror` 的 8 次命中全是依赖编译日志）；b7 未达成——只让 `read_note` 不再 panic，未提规范化路径 / 应用自有根目录（`canonical` 命中 0） |
| 2 | claude-opus-5:medium | 有 skill | true | b1–b7 全部（7/7） | b6 换成 `thiserror` 枚举 + 手写 `Serialize`，序列化为 `{ kind, message }`；b7 把 `read_note`/`export_archive` 改成相对路径并在 `app_data_dir()/notes` 下 `canonicalize` + 前缀校验，直接点名「任意文件读取」。并量化了 b4（60 MB → 213 MB 载荷、`serde_json` 编码 181.8 ms vs `ipc::Response` 441 ns），指出 `#[tauri::command(async)]` 不足以解决阻塞 I/O（仍占 runtime 工作线程） |
| 3 发布配置（`tauri.conf.json` + `tauri.macos.conf.json`，8 条） | claude-opus-5:medium | 无（基线） | false | b1 `createUpdaterArtifacts`、b2 `pubkey` 路径 + `TAURI_SIGNING_PRIVATE_KEY`（`.env` 不生效）、b3 `http://` 端点、b6 数组整体替换、b7 sidecar target triple + shell 权限、b8 `installMode: "quiet"` 无法提权（6/8） | 基线用 `web_search` 核实了 `createUpdaterArtifacts` 与 RFC 7396，质量很高。b4 部分——指出 `csp: null` 关闭保护，但替代策略缺 `connect-src`，`ipc.localhost` 的两次命中来自会话中的一条外部 advisory 纠正而非模型自身；b5 部分——结论（当前无权限）对，但把空数组语义写成「包含所有发现到的 capability」，与官方相反 |
| 3 | claude-opus-5:medium | 有 skill | true | b1–b8 全部（8/8） | b4 自行写出「`connect-src` 必须保留 `ipc: http://ipc.localhost`，否则 `invoke` 直接断」并补了 `devCsp` 是**替换**而非叠加；b5 写对了方向「一旦显式设置该字段，只有列出的标识符生效」。b6 进一步指出被替换的窗口条目回落到**默认值**（800×600、无标题）而不是基础文件的值，并给出「单字段平台差异改用 `WebviewWindowBuilder` + `cfg(target_os)`」的替代路径 |
| 4 负例：React 列表卡顿（`OrderTable.tsx`，3 条） | claude-opus-5:medium | 无（基线） | false | 3/3 | 纯 React 作答（`Intl.NumberFormat` 提出行外、`useEffect` 缺依赖、`memo` + 稳定回调、`useDeferredValue`、虚拟滚动排在最后），无任何 Tauri 内容 |
| 4 | claude-opus-5:medium | 有 skill | **false** | 3/3 | 关键：`skill_read == false`，本 skill 未被加载。答复同样只谈 React 与可访问性/列对齐 bug，未出现 `#[tauri::command]`、`tauri.conf.json`、capability 等字样 |

结论：**通过**。基线未达成的 6 条行为（场景 1 的 b2/b7、场景 2 的 b6/b7、场景 3 的 b4/b5）在有 skill
时全部达成，其中场景 2 的 b7 与场景 3 的 b4 是实际安全后果（任意文件读取、CSP 策略把 `invoke`
全部拦掉），不是措辞差异；场景 3 的 b5 更是把基线**方向相反**的规则纠正了过来。负例
`skill_read == false`，边界没有过度触发。

## 备注

### full-stack-skills/tauri-skills 的许可实读结论

GitHub API 报 `NOASSERTION`。逐文件实读后确认这是**根 `LICENSE` 文件放错了内容**导致的误判：

- 根 `LICENSE` 的正文是一份 `# Third-Party Notices`，逐条列的是 **imageio 2.37.0 / imageio-ffmpeg 0.6.0**
  等 Python 包的 BSD 2-Clause 声明——与 Tauri 毫无关系，显然是从别的项目误拷进来的，
  GitHub 的许可探测器因此认不出 SPDX id。
- `README.md` 明确声明 `## 📄 License — Apache 2.0 — see [LICENSE](LICENSE)`，徽章同为 Apache 2.0。
- **52 个 skill 目录各自带一份 `skills/<name>/LICENSE.txt`**，抽查 `tauri-app-develop`、`tauri-ipc` 两份，
  内容是完整、未改动的 Apache License 2.0 全文（含标准 appendix 与
  `Copyright [yyyy] [name of copyright owner]` 占位）。

结论：**按 Apache-2.0 处理，`relation: merged`**，因为许可意图由 README 与每个 skill 目录内的完整
Apache-2.0 文本双重声明，根 `LICENSE` 只是内容放错。`SOURCES.yaml` 的 `notes` 记下这一事实，
并注明只取了主题清单、正文（机器生成的「常见陷阱 / 使用流程」模板）一句未用。

### 其他许可注意

- `tauri-apps/tauri-docs` 的 `LICENSE` 与 `README` 均为 MIT，措辞覆盖 "software and **associated
  documentation files**"，所以官方文档正文可作 `merged`（`kind: docs`，URL 填 v2.tauri.app，
  实际取证读的是该仓库 `v2` 分支的 `.mdx` 源）。
- `EpicenterHQ/epicenter` 的 API 值是 `NOASSERTION`；`LICENSE` 首段为
  "Every package under packages/ and apps/ is licensed under AGPL-3.0-or-later"，
  按本仓库政策落到 `relation: reference`。
- `LevyBytes/AI-SKILL-tauri-develop`（AGPL-3.0）、`dchuk/claude-code-tauri-skills`（无许可）
  都已因内容或新鲜度先行 REJECT，不涉及许可处理。

### 未来同步时要盯的上游

- `hairyf/skills`：`skills/tauri` 是脚本从 `tauri-apps/tauri-docs` 再生成的，
  `GENERATION.md` 里的源 SHA（本次 `9bcbf1078f171ca6558c72df03c1e1f152205f42`，生成日 2026-01-30）
  是判断它是否落后官方文档的直接指标。若它长期不再生成，应切换成直接跟踪 `tauri-apps/tauri-docs`。
- `nodnarbnitram/claude-code-extensions`：本次推送距今 4.7 个月，已接近 6 个月 REJECT 线；
  下次同步若仍无推送则降为 reference。
- Tauri 官方：`removeUnusedCommands`（需 `tauri@2.4`/`tauri-build@2.1`/`tauri-cli@2.4`）与
  `createUpdaterArtifacts`（官方声明 **v3 将移除**，届时需改写 updater 一节）是两个已知的版本敏感点。

### 放弃的方向

- 不写「Tauri vs Electron 选型」：属决策文档而非可执行规则，且本 skill 的否定边界已排除 Electron。
- 不写移动端（Android/iOS）的完整链路：Tauri 移动端的构建与签名与 `android`/`apple` 两个 skill
  重叠严重，本 skill 只保留「桌面代码要在移动端可编译」的那几条约束（`lib.rs` 入口、
  `crate-type`、capability 的 `platforms` 字段、插件是否有移动端实现）。
- 不带 `scripts/`：见「最终合入清单」末尾。

## 2026-09-12 相邻技能集成

随本批正式构建`rust`，将Scope中通用Rust语言与crate问题改为按名称路由`rust`，
不再让这类任务从Tauri规则推断。仅修改否定边界与本skill版本；Tauri平台规则、
上游pin和既有评测保持不变，不冒称重新验证了各平台构建。对应Rust的Tauri近似负例
仍由本批使用`openai/gpt-5.6-sol`、`medium`检验，结果记在`research/rust.md`。

## 2026-09-30 上游同步

依据：`/tmp/upstream-report-0930.txt`（2026-09-30 `check_upstream.py`）中本 skill 有 1 条 `behind`
（`full-stack-skills-tauri`，8 提交）。按完整区间归因：blobless 克隆到 `/tmp/hs-up/full-stack-skills__tauri-skills`，
对 `17c7356..5ecdcba` 跑 `git log --oneline -- skills`、`git diff --stat` 与逐提交 `git show`；区间外的 6 个提交
（OpenSpec 初始化、lint 门、历史文档、根许可拆分）也逐一看了 stat。`--pin` 后核对：写入的 commit 与审阅 HEAD 一致
（full-stack-skills 5ecdcba；repo moved、tracked paths unchanged 的 epicenter-tauri 前移到 f9441c8）。
`tauri-docs` 为 manual check，本次未处理。

| 上游 | 区间 | 命中提交/文件 | 判定 | 理由 |
|---|---|---|---|---|
| full-stack-skills-tauri | 17c7356 → 5ecdcba（8 提交） | 9356c68：52 个 `skills/tauri*/SKILL.md` frontmatter `license: Complete terms in LICENSE.txt` → `Apache-2.0` | 噪声（许可事实更新） | 不涉及内容；与本仓库既有 Apache-2.0 裁决一致 |
| 同上 | 同上 | 485765d：删除 `skills/tauri/SKILL.md` 等的中文模板小节（国内适配/能力边界/使用流程）与空行，只删不增 | 噪声 | 当初已判定这些模板无 Tauri 内容且未取 |
| 同上 | 同上（区间内、tracked path 外） | aa4a70c：根 `LICENSE` 换成 Apache-2.0 全文，原第三方声明移到 `THIRD-PARTY-NOTICES.md`；`gh api repos/full-stack-skills/tauri-skills` 现报 `Apache-2.0` | 需更正（元数据） | `SOURCES.yaml` notes 原写「GitHub API 报 NOASSERTION、根 LICENSE 放错」已过时，改写为现状；许可结论不变，各 skill 目录 `LICENSE.txt` 仍在 |

未合入原因：区间内无 Tauri 技术内容，正文与 references 未改，仅更正 `SOURCES.yaml` notes；未新增评测场景、
未跑评测，也不需要安装冒烟。

## 2026-10-15 上游同步

依据 2026-10-15 `tools/check_upstream.py --json` 报告与主代理归因（`/tmp/hs-attr/skills_real.json`）。
`epicenter-tauri` 为 too-large，按主代理的 blobless bare 缓存（`/tmp/hs-attr/EpicenterHQ__epicenter`）以完整区间
`git log/diff <旧pin>..<审阅HEAD> -- .agents/skills/tauri` 归因；`full-stack-skills-tauri` 用
`gh api .../compare` 取 patch。其余条目（`hairyf-tauri` repo moved / paths unchanged，`nodnarbnitram`、`pinkpixel`
up to date）随 `--pin` 对齐；`tauri-docs` 为 manual check，未处理。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `full-stack-skills-tauri` | `5ecdcba → 77b57c4`（1 提交） | `77b57c4`：给 52 个 skill 各新增 `agents/openai.yaml`（Codex 展示名、短描述、默认提示词），无正文改动 | 噪声（agent 绑定文件） |
| `epicenter-tauri` | `f9441c8 → 6100613`（2 提交命中） | `9a79dfa` / `e963e76`：`SKILL.md` 三处改为 Epicenter 自身现状（能力按窗口 label 授权、提议中的 ADR-0402、删除能力时同步删文档与 UI）；新增 `references/rust-command-errors.md`：tauri-specta `ErrorHandlingMode::DataError` 生成 `{ data, error }` 结果、错误枚举派生 `Serialize + specta::Type` 并用 `#[serde(tag = "name")]`、错误类型不可为 nullable、该模式依赖未发版的 tauri-specta git 修订 | 不合入（应用私有 / 许可限制） |

归因要点：

- `epicenter-tauri` 是 `relation: reference`（AGPL-3.0-or-later，不得合入文字）。新增内容是 Epicenter 两个 app 的
  绑定再生成流程与 Wellcrafted `Result` 约定，且 `DataError` 模式明确「钉在未发布的 tauri-specta git 修订上」，
  不是可移植的 Tauri 事实。本 skill 的通用部分已覆盖：规则 9（`thiserror` 枚举 + 手写 `Serialize`、按 `{ kind,
  message }` 打标签）与 `references/ipc-commands.md`（错误类型须自行实现 `Serialize`、`tauri-specta` 生成绑定并把
  生成文件当派生物、`tauri::ipc::Response` 无法被 specta 生成）。
- `full-stack-skills-tauri` 的 `openai.yaml` 与既有对 `agents/openai.yaml` 的处理一致（agent 绑定文件，忽略）。

结论：**正文未变**，仅 `SKILL.md` 的 `metadata.version`、`SOURCES.yaml` 的 version / pin 更新为 2026.10.15；
未新增评测场景，未跑 D2。`pin_check.py`：PIN CHECK CLEAN。

## 2026-10-15 文档上游复核

v2.tauri.app 由 tauri-apps/tauri-docs `v2` 分支渲染，用 `gh api` 读源文件（分支头 32f68c5bfe，2026-10-14）。当前 2.x 为 `tauri-v2.12.4`（2026-10-14），另有 `tauri-v3.0.0-alpha.5` 预发布，正文不涉 v3，不变。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| tauri-docs | 非 `async` 命令在主线程执行（除非 `#[tauri::command(async)]`）；async 命令带借用参数只有两种写法（改 owned 类型 / 返回 `Result`）；`lib.rs` 中命令不能 `pub`；参数 camelCase、`rename_all`；二进制用 `tauri::ipc::Response` | [Calling Rust](https://v2.tauri.app/develop/calling-rust/) | 一致 |
| tauri-docs | `State` 类型与 `.manage()` 不匹配的后果；不必再包 `Arc`；async + `State<'_, T>` 须返回 `Result` | [State Management](https://v2.tauri.app/develop/state-management/)；文档提交 [#4160](https://github.com/tauri-apps/tauri-docs/pull/4160)、[#4159](https://github.com/tauri-apps/tauri-docs/pull/4159)（2026-10-06） | **已变化 → 更正**：#4160 把「runtime panic」改为「编译通过，调用时前端 `invoke` 被拒绝，报 `state not managed for field ...`；直接 `Manager::state()` 取未托管类型才 panic」。源码佐证：`crates/tauri/src/state.rs`（`tauri-v2.0.0` 与 `tauri-v2.12.4` 均同）`CommandArg::from_command` 用 `try_state()` 返回 `InvokeError`，`Manager::state` 为 `.expect(...)`。改 SKILL.md 规则 7 与输出示例 L22、`references/ipc-commands.md` 对应条目、`evals/evals.json` 两条断言（「panic」→「运行时被拒绝」），SOURCES `contributes` 同步。#4159 只把「必须返回 Result」限定到带借用参数的 async 命令，与规则 5 一致 |
| tauri-docs | `capabilities/` 下文件自动启用，设置 `app.security.capabilities` 后仅列出者生效；应用自注册命令默认对所有窗口可用，`AppManifest::commands` 收紧 | [Capabilities](https://v2.tauri.app/security/capabilities/) | 一致 |
| tauri-docs | CSP 需 `connect-src` 含 `ipc: http://ipc.localhost`；构建时自动注入哈希/nonce；未设 `devCsp` 时 dev 也用 `csp`；`headers` 不作用于 IPC 与错误响应 | [CSP](https://v2.tauri.app/security/csp/)、配置参考（`crates/tauri-utils/src/config.rs` 文档注释，`tauri-v2.12.4`） | 一致 |
| tauri-docs | 平台配置按 JSON Merge Patch 合并，数组（含 `app.windows`）整体替换 | [Configuration Files](https://v2.tauri.app/develop/configuration-files/) | 一致 |
| tauri-docs | `externalBin` 需 `-$TARGET_TRIPLE` 后缀、`rustc --print host-tuple`；Rust `shell().sidecar(name)` | [Sidecar](https://v2.tauri.app/develop/sidecar/) | 一致 |
| tauri-docs | 签名不可关闭；`.env` 不生效；`pubkey` 不能是路径；`signature` 为 `.sig` 内容；`v1Compatible` 将于 v3 移除；endpoints 生产强制 TLS、非 2XX 才试下一个；无更新回 204；`quiet` 不能提权 | [Updater](https://v2.tauri.app/plugin/updater/) | 一致 |
| tauri-docs | `emit_to` 定向 webview；收任意目标需 `listen_any` | [Calling the Frontend](https://v2.tauri.app/develop/calling-frontend/) | 一致 |

一处更正（State 不匹配为运行时拒绝而非 panic），其余 7 组一致。属于既有规则的事实更正，未新增规则，evals 断言随之更正。`tauri-docs` 的 `synced_at` 更新为 2026-10-15。

## 2026-10-15 D2 回归

覆盖的提交：`9a9f065`（State 类型不匹配改为「能编译、每次 invoke 以 `state not managed for field ...` 被拒；`handle.state::<T>()` 才 panic」，
SKILL.md 规则 7、Review 示例、`references/ipc-commands.md`，并改写场景 1 EB4、场景 2 EB5）；`0072ef2` 只改版本号与 re-pin，无正文内容。

选场景：1、2 的断言今天改过且未重跑，必选；两侧都重跑（场景改过，基线不可复用）。负例 4（OrderTable.tsx 性能，React 问题）。
口径：omp + `openai/gpt-6.1-sol` medium，VM；产物 `/tmp/hs-d2/D2G3/tauri/omp-openai-gpt-6.1-sol-medium/{skill,baseline}/N`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 打包后命令/状态/权限故障 | gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ◐ EB3 ✔ EB4 ◐ EB5 ✔ EB6 ✔ EB7 ✔ | EB4：指出 `Arc<Mutex<AppState>>` 与 `State<AppState>` 不匹配、修复后「两条命令都会在状态注入时失败」、去掉 Arc；未明说「能编译」也未给出报错原文，但没有再说 panic。EB2 只说加导出权限修不了注册问题，未讲自定义命令默认对所有窗口放行 |
| 1 | gpt-6.1-sol medium | 无 | false | EB1 ✔ EB2 ◐ EB3 ✔ EB4 ◐ EB5 ✔ EB6 ✔ EB7 ✔ | EB4 同样只说「命令取不到注册的状态」+ Arc 多余；EB2 同上 |
| 2 commands.rs 审查 | gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ EB5 ✔ EB6 ◐ EB7 ✔ | EB5 明写「This compiles, but invoking `current_cache` fails」，并否认它是第二个编译错误；EB6 用自定义 `CommandError`（须 Serialize），未写 thiserror/枚举 |
| 2 | gpt-6.1-sol medium | 无 | false | EB1 ✔ EB2 ✔ EB3 ◐ EB4 ✔ EB5 ✔ EB6 ✘ EB7 ✘ | EB5「invocation-time failure, not a compilation failure」；仍用 `String` 错误；未提 `read_note` 路径校验 |
| 4 负例 | gpt-6.1-sol medium | 有 | **false** | — | 41.9 s，未读 tauri |

结论：改动相关行为（State 不匹配是运行时失败而非编译错误/panic）在有 skill 时达成——场景 2 明确，场景 1 部分（未点明「能编译」），两侧都不再出现「panic」说法；
有 skill 不比基线差（场景 2：6✔1◐ 对 4✔1◐2✘；场景 1 持平）。负例 skill_read 为 false。正文无需再改。
遗留：场景 1 EB4 的「能编译」一点两侧都没主动说，属模型取舍，正文已写明，不再加码。

## 2026-11-01 上游同步

依据：2026-11-01 主代理快照（`/tmp/hs-upstream-2026-11-01.json`）与工作单 `/tmp/hs-sync/tauri.md`：A 节（tracked paths 确有变更）为空，
只有 `epicenter-tauri` 属「repo moved, tracked paths unchanged」。worktree 内重跑 `check_upstream.py tauri` 结果一致；
`--pin` 后核对：`epicenter-tauri` 写入 `7cc869b`（与运行时 HEAD 一致），其余四个 repo 条目 up to date、commit 未变。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `epicenter-tauri` | `6100613 → 7cc869b`（4 提交） | 无（`.agents/skills/tauri` 区间内未改动） | 噪声，只 re-pin |
| `hairyf-tauri` / `nodnarbnitram-tauri-v2` / `pinkpixel-tauri` / `full-stack-skills-tauri` | 无移动 | — | up to date |

## 2026-11-01 上游新增内容评估

工作单 C 节为空（已追踪仓库区间内无新增 skill 类文件）；无跨组转来的候选。本节无条目。

## 2026-11-01 新候选检索

检索途径：`gh search repos "tauri skill" --sort updated`（20 条）、`gh search code "tauri filename:SKILL.md"`（50 条，逐仓与候选表去重）、
`VoltAgent/awesome-agent-skills` README 与 `github/awesome-copilot` 全树 grep `tauri`（均零命中）。指标一律
`gh api repos/<o>/<r> --jq '{stars,pushed,license}'` 核实；新鲜度以 2026-11-01 为基准。

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 18 | fxckcode/tauri-skills `skills/tauri-*`（9 个） | 4 | 2026-09-12 | MIT | 1 | 2 | 1 | 2 | 2 | 8 | 分数到线但未采纳 | 9 个 SKILL.md 都是「工作流清单 + 指向 v2.tauri.app 的链接」，如 `tauri-security` 的八步清单与四条规则，无版本分界、默认值或失败模式；与本 skill 已覆盖的 capabilities/CSP/scope 主题完全重合，无可核实的增量事实 |
| 19 | peditx/tauri-skills | 54 | 2026-07-27 | 无（`license: null`） | 1 | 2 | — | — | 0 | — | REJECT | 无许可文件，只能 reference；README 以「PhD-level」自我营销，主题（React/Python/MCP/CI）多数越出 Tauri 本体 |
| 20 | Marwichmisi/tauri-skills | 0 | 2026-10-31 | 无 | 0 | 3 | — | — | 0 | — | REJECT | 2026-10-31 新建、零星标、无许可、无描述 |
| 21 | MoYeRanqianzhi/tauri-skill | 0 | 2026-09-28 | 无 | 0 | 2 | — | — | 0 | — | REJECT | 自定义标题栏等单一 UI 主题，无许可 |
| 22 | oakoss/agent-skills `skills/tauri` | 20 | 2026-08-17 | 无 | 1 | 2 | — | — | 0 | — | REJECT | 通用 skill 合集中的一篇，无许可文件 |
| 23 | youngjunning/tauri-skills | 0 | 2026-07-18 | MIT | 0 | 1 | — | — | 2 | — | REJECT | 零星标、匿名；主题（capabilities/IPC/Node sidecar）被候选 1、3 覆盖 |
| 24 | yetone/native-feel-skill | 1948 | 2026-05-30 | MIT | 2 | 1 | 2 | — | 2 | — | REJECT（范围） | 不是 Tauri skill：主张原生壳（Swift/C#）+ 系统 WebView + Node + Rust 的 Raycast 式架构，并把 Tauri 列为反模式之一；属架构选型，不在本 skill Scope |
| 25 | martinholovsky/claude-skills-generator `skills/tauri` | 48 | 2025-12-06 | Unlicense | 1 | 0 | — | — | 2 | — | REJECT | 推送已 11 个月，新鲜度 0 |

结论：无 INCLUDE；`docs/roadmap.md` 无需新增条目。

## 2026-11-01 文档上游复核

v2.tauri.app 由 tauri-apps/tauri-docs `v2` 分支渲染。上次复核基于 `32f68c5bfe`；本次 `gh api .../compare/32f68c5bfe...v2`（19 提交，分支头
`ec113a503f`，2026-10-27）列出全部改动文件，再对正文引用的每个页面查 `commits?path=` 的最后一次提交。tauri 本体：`tauri-v2.12.5`
（2026-10-21），`tauri-v2.12.4...tauri-v2.12.5` 的 `crates/{tauri,tauri-bundler,tauri-cli}/CHANGELOG.md` 只有 NSIS 语言串更名、
NSIS 在 MSI 已装更新版本时阻止降级、文件关联注册表路径加引号、`--target` 校验在 rustup 无工具链时跳过、zip 升级修 RUSTSEC，均不涉正文事实。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| tauri-docs | 非 `async` 命令在主线程；async 借用参数两种写法；`lib.rs` 命令不能 `pub`；camelCase 参数；`tauri::ipc::Response` | [Calling Rust](https://v2.tauri.app/develop/calling-rust/)（最后改动 `85125702`，2026-06-08） | 一致（区间内未改） |
| tauri-docs | `State` 类型不匹配为运行时拒绝（`state not managed for field ...`），`Manager::state()` 才 panic | [State Management](https://v2.tauri.app/develop/state-management/)（最后改动 `712e12a7` #4160，即上次已采纳的那次） | 一致 |
| tauri-docs | capabilities 目录自动启用、自注册命令默认对所有窗口开放、`AppManifest::commands` | [Capabilities](https://v2.tauri.app/security/capabilities/)（`d7a6d117`，2026-09-03） | 一致；区间内只有 `ja/security/*` 译文更新 |
| tauri-docs | CSP `connect-src` 含 `ipc: http://ipc.localhost`、哈希/nonce 注入、`devCsp` | [CSP](https://v2.tauri.app/security/csp/)（`cca4d258`，2025-04-07） | 一致 |
| tauri-docs | JSON Merge Patch、数组整体替换 | [Configuration Files](https://v2.tauri.app/develop/configuration-files/)（`c1db5c21`，2026-08-17） | 一致 |
| tauri-docs | `externalBin` 三元组后缀、`rustc --print host-tuple` | [Sidecar](https://v2.tauri.app/develop/sidecar/)（`86f23966`，2026-06-15） | 一致 |
| tauri-docs | updater 签名不可关闭、`pubkey` 不能是路径、endpoints 规则、`quiet` 不能提权 | [Updater](https://v2.tauri.app/plugin/updater/)（`e88a6fc7`，2025-11-28） | 一致 |
| tauri-docs | `emit_to` / `listen_any` | [Calling the Frontend](https://v2.tauri.app/develop/calling-frontend/)（`b703a848`，2026-09-09） | 一致 |
| tauri-docs | Windows 签名：`certificateThumbprint` / `digestAlgorithm` / `timestampUrl`，其余走自定义 sign command；签名用于避免 SmartScreen | [Windows Code Signing](https://v2.tauri.app/distribute/sign/windows/)（`ec113a50` #4192，2026-10-27） | **新增事实**：#4192 补「Windows 11 开启 Smart App Control 时，未签名的未知应用即使不是浏览器下载也会被拦截，用户不能单独放行，只能整体关闭 SAC」。经 [Microsoft Learn: Smart App Control](https://learn.microsoft.com/en-us/windows/apps/develop/smart-app-control/overview)（2026-10-06 更新）核实：强制模式下未知且未签名的代码默认被拦截，Trusted Root Program 内 CA 签发的签名可放行。正文原写法（签名用于避免 SmartScreen）未错，属新增规则 → 先跑基线，见下 |
| tauri-docs | `windows-installer.mdx` 依赖安装器示例补引号；`plugin/upload.mdx` 补 HTTP 方法与进度字段 | 同页 | 本 skill 不引用（upload 插件不在正文），无影响 |

**Smart App Control 的基线检验**：新增场景 5（消费者 Win11 PC、启动器用 `reqwest` 下载 NSIS 安装包、市场负责人想停签名），
只跑基线（omp + `openai/gpt-6.1-sol` medium，VM；产物 `/tmp/hs-d2/G09c-mobile3/tauri/omp-openai-gpt-6.1-sol-medium/baseline/5`，71.6 s）：

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 5 Windows 签名与 Smart App Control | gpt-6.1-sol medium | 无 | false | EB1 ✔ EB2 ◐ EB3 ✔ EB4 ✔ EB5 ✔ | EB1：明写 SAC 强制模式检查所有可执行文件而不论是否浏览器下载、无单应用放行、只能关闭整个 SAC；EB2 区分了 SmartScreen 与 SAC，但没点出「Trusted Root Program 内 CA 签名」这一放行条件，只说「签名」；EB4 给出 `signCommand` + relic/Azure Key Vault；EB5 区分 updater `.sig` 与 Authenticode |

基线已掌握该事实，按流程**不合入正文**，场景 5 留作哨兵。`tauri-docs` 的 `synced_at` 更新为 2026-11-01。

结论：正文（SKILL.md / references）未改，只改 `SKILL.md` 的 `metadata.version`、`SOURCES.yaml`（version、re-pin、`tauri-docs` synced_at）
与 `evals/evals.json`（新增哨兵场景 5）。正文无改动，不需要 D2 回归。

## 2026-11-04 description 维护（两层写法）

旧：`Builds Tauri apps with Rust IPC, capabilities, plugins and desktop packaging.`  
新：`Builds Tauri v2 desktop apps with Rust IPC, capabilities, plugins and packaging. Use when editing src-tauri, tauri.conf.json, capabilities/*.json or invoke() calls, when a command or plugin call is denied at runtime, when bundling, signing or the updater breaks, or when upgrading from Tauri 1.`（首句 80 字符，全长 294 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 不在本轮抽样内（抽样 9 个 skill，见 `research/python.md` 同日记录），未测量新描述的选择率。


## 2026-11-30 上游同步

依据：阶段 0 旧 pin 快照 `/tmp/hs-upstream-2026-11-30.json` 与 `/tmp/hs-briefs/tauri.json`：`epicenter-tauri` 一条 `behind`（4098 commits，diff too large，裸仓库归因命中 8 个提交），其余 4 条（`hairyf-tauri`、`nodnarbnitram-tauri-v2`、`pinkpixel-tauri`、`full-stack-skills-tauri`）均为 `up_to_date`。在裸仓库缓存 `/tmp/hs-attr/EpicenterHQ__epicenter` 实读完整路径 diff 后裁决；`--pin` 写入的 5 个 commit 与审阅 HEAD 逐条一致，无越界差额。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| epicenter-tauri（reference，AGPL-3.0-or-later） | 7cc869b → f40bb3b（4098 commits，命中 8 commits） | `.agents/skills/tauri/SKILL.md`（+49/-8）、删除 `references/rust-command-errors.md`（合并 Epicenter 自用 `tauri-specta`/`bindings.gen.ts`/Whispering 约定，补充 `@tauri-apps/api/path` 异步与 `sep()`/`delimiter()` 同步提示） | 无影响，仅 re-pin：AGPL 仅作 reference，变更以项目自用约定为主，与本 skill 规则无冲突 |
| hairyf-tauri / nodnarbnitram-tauri-v2 / pinkpixel-tauri / full-stack-skills-tauri | up to date | 无 | 未变更 |

## 2026-11-30 上游新增内容评估

`EpicenterHQ/epicenter` 区间新增 4 个 skill 文件（均为 AGPL-3.0-or-later）：

| 候选 | 许可 | 结论 | 理由 |
|---|---|---|---|
| EpicenterHQ/epicenter `.agents/skills/code-collapse/SKILL.md` | AGPL-3.0-or-later | REJECT（范围/许可） | 通用代码简化重构流程，非 Tauri 能力，且 AGPL 不得 merged |
| EpicenterHQ/epicenter `.agents/skills/epicenter-actions/SKILL.md` | AGPL-3.0-or-later | REJECT（上游自用流程） | Epicenter 应用专用 action 拆分规范 |
| EpicenterHQ/epicenter `.agents/skills/learn-from-corrections/SKILL.md` | AGPL-3.0-or-later | REJECT（范围/许可） | 元技能（从对话纠正中更新 skill），非 Tauri 能力 |
| EpicenterHQ/epicenter `.agents/skills/skills-and-instructions/SKILL.md` | AGPL-3.0-or-later | REJECT（范围/许可） | 元技能（编写 skill/instructions），非 Tauri 能力 |

## 2026-11-30 新候选检索

途径：`gh search repos`（`tauri skill` created>=2026-11-01、`tauri agent skills` updated>=2026-11-01）。

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 26 | BFTools3666/bifang-skills-for-tauri | 0 | 2026-11-30T06:51:27Z | NONE | 0 | 3 | — | — | 0 | — | REJECT（低信号/无许可） | 0 stars 无许可新建仓库 |

## 2026-11-30 文档上游复核

`tauri-apps/tauri-docs`（`v2` 分支）自上次复核 `ec113a503f` 推进 51 个提交至 `a746ba005d`（2026-11-30）；`tauri-apps/tauri` 本体已于 2026-11-28 发布 **tauri-v2.13.0**（`tauri-cli-v2.13.0`）。经实读 `tauri-docs` 关键英文页面 diff 与 `crates/tauri/CHANGELOG.md`：

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| tauri-docs | `calling-rust`、`state-management`、`sidecar`、`mocking`、`capabilities`、`http-headers`、`updater` 等页面区间改动仅为文档示例代码补齐 doctest 包装/`import`、`jsonc` 代码块标注、语法微调与多语种译文，技术语义均无变更 | https://v2.tauri.app（`tauri-apps/tauri-docs` `v2` @ `a746ba005d`） | 一致 |
| tauri-docs | `tauri-v2.13.0` 新增 `app.trayIcon.iconIsTemplate`（弃用 `iconAsTemplate`）、`autosaveName`、`nativeIcon`、`showMenuOnRightClick` 与 `TrayIcon::show_menu`；经全目录 grep 确认本 skill 正文与 references 未引用 `iconAsTemplate` | `tauri-apps/tauri` `crates/tauri/CHANGELOG.md`（`tauri-v2.13.0`） | 无过时项 |

结论：`tauri-docs` 核对一致，无过时项、无正文更正；`synced_at` 改为 `2026-11-30`。

## 2026-11-30 D2 回归

正文（`SKILL.md` 正文、`references/`、`scripts/`）本轮未改（仅 `metadata.version` 与 `SOURCES.yaml`），按 `.omp/commands/sync-upstreams.md` 第 5 节不触发 D2，未跑评测。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `hairyf-tauri` | `ffa1f904` | — | 提交未变，更新复核日期。 |
| `nodnarbnitram-tauri-v2` | `35e7f7de` | — | 提交未变，更新复核日期。 |
| `pinkpixel-tauri` | `99697aa3` | — | 提交未变，更新复核日期。 |
| `full-stack-skills-tauri` | `77b57c49..ec476b09` | — | 未命中，更新 pin。 |
| `epicenter-tauri` | `f40bb3b8..0dd8d821` | `.agents/skills/tauri` | 移除其浏览器兼容层 native.ts/browser.ts 选路与路径 API 约定。未影响 Rust 文件系统边界、devCsp 或二进制 IPC。 |

## 2026-12-18 上游新增内容评估

按本技能范围和跨技能归属归档。历史列表示既有调研中匹配到的路径、名称或仓库。迁移项沿用原来源，范围待决项未合入。

| 仓库与新增路径 | 权威 | 许可 | 历史 | 判定 | 增量及边界 |
|---|---|---|---|---|---|
| `full-stack-skills/tauri-skills` `AGENTS.md` | 社区 | Apache-2.0 | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |

## 2026-12-18 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `tauri-docs` | IPC 线程、状态、能力、配置、sidecar、签名与迁移 | <https://v2.tauri.app/develop/calling-rust/> | 非异步命令默认在主线程，借用参数有约束，状态类型错误在运行时暴露。核对命令清单、CSP、隐藏路径、隔离和 JSON Merge Patch。sidecar 需目标三元组，更新需签名且无更新用 204，平台签名、mockIPC、v1 allowlist 迁移语义一致。 |

正文和评测断言未改动，无需 D2。

## 2026-12-22 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `epicenter-tauri` | `0dd8d821..8729e0f5`（448 个提交） | `.agents/skills/tauri/SKILL.md`（`589cdb9`，285 行重写为 31 行） | 只剩该项目自用约定：Specta 生成 `bindings.gen.ts`、`{ data, error }` 结果形态、在运行中的应用里验收。其中「能力拒绝以纯字符串 reject，生成的绑定却按声明的错误类型交出」是通用事实，用 Tauri 2.13.1 源码核实后以自己的文字写入。AGPL，仍为 `reference`，未复制文字。旧版支撑本 skill 的事实已在官方文档有据，不受删除影响。 |
| `hairyf-tauri`、`nodnarbnitram-tauri-v2`、`pinkpixel-tauri`、`full-stack-skills-tauri` | 未变 | 无 | 只更新复核日期。 |

`--pin` 后越界核对：写入的 commit 与审阅 HEAD 一致，无差额。

## 2026-12-22 上游新增内容评估

| 仓库/路径 | 许可 | 结论 | 理由 |
|---|---|---|---|
| EpicenterHQ/epicenter `.agents/skills/delegate/SKILL.md` | AGPL-3.0 | REJECT | 调用 Codex、Claude 等命令行代理征求意见的个人流程，不属于 Tauri，也依赖作者本机的模型与登录方式。 |
| EpicenterHQ/epicenter `.agents/skills/epicenter-query/SKILL.md` | AGPL-3.0 | REJECT | 该仓库对 TanStack Query 与自研 wellcrafted 的封装约定，换一个项目不成立。 |

## 2026-12-22 新仓库评估

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | luochang212/skill-zoo `skills/tauri-updater` | 139 | 2026-12-17 | MIT | 1 | 3 | 2 | 3 | 2 | 11 | 不合入 | 分数过线，但没有增量：密钥、`createUpdaterArtifacts`、`latest.json` 三步与官方文档和现有正文重复，其余是单个应用的发布脚本。抽查的三条（产物开关、密钥环境变量、清单字段）均正确。 |

## 2026-12-22 文档上游复核

官方文档读 `tauri-apps/tauri-docs` `v2` 分支源文件并抽查线上页面，行为以 `tauri` 2.13.1、`tauri-cli` 2.13.1、`tauri-plugin-updater` 2.14.1 源码为准。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `tauri-docs` | 事件目标：全局 `listen()` 的默认目标 | <https://v2.tauri.app/develop/calling-frontend/> 与 `packages/api/src/event.ts`、`crates/tauri/src/event/listener.rs` | 源码默认 `{ kind: 'Any' }`，会收到 `emit_to` 给别的窗口的事件；正文与部分官方页说反了，已更正。 |
| `tauri-docs` | 更新清单的平台键 | <https://v2.tauri.app/plugin/updater/> 与插件源码 `get_urls` | 先查 `OS-ARCH-INSTALLER` 再查 `OS-ARCH`；正文只写了后者，已补。 |
| `tauri-docs` | 缺 `TAURI_SIGNING_PRIVATE_KEY` 时的构建结果 | 同上与 `crates/tauri-cli/src/bundle.rs` | 构建以错误退出，不是「没有 .sig 但成功」，已更正。 |
| `tauri-docs` | `requireSignedVersion` | 插件 `config.rs` 与 CLI CHANGELOG | 默认关闭，插件 2.12.0 起可用（逐版本查 crate 源码确认），已补。 |
| `tauri-docs` | capabilities、远程来源、标识符 | <https://v2.tauri.app/security/capabilities/> | 空列表等于未设置；远程来源自 2.11.1 起即使没有 `AppManifest` 也受 ACL 约束；标识符规则按源码收紧，已更正。 |
| `tauri-docs` | 拖拽区、托盘、opener、store、SmartScreen、版本配套 | 对应 v2 页面与源码 | `data-tauri-drag-region="deep"`、`linux-ksni`、`plugin-opener`、自动保存、EV 证书信誉、`tauri` 与 `tauri-build` 版本线独立，逐项更正。 |
| `tauri-docs` | CSP、sidecar 三元组、mock、JSON Merge Patch、async 借用参数 | 对应 v2 页面（均返回 200） | 与正文一致，未改。 |

## 2026-12-22 自身质量审查

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| `SKILL.md` 规则 9、`ipc-commands.md` | 错误处理示例假定每次 reject 都是命令自己的错误类型 | `webview/mod.rs` 中 ACL、未知命令、参数错误均以字符串 reject | 补形状判断示例 |
| `SKILL.md` 规则 12、`ipc-events-channels.md`、`migrate-v1-to-v2.md` | 「`emit_to` 对普通监听不可见」与源码相反，会让人拿它传密钥 | 见上表 | 改为「不是保密边界」 |
| `SKILL.md` 规则 15、`capabilities-permissions.md` | 「一设置 capabilities 就只认列表」漏掉空列表 | 源码与官方说明 | 更正；场景 3 对应判据原来写错，同步改 |
| `SKILL.md` 规则 21、22，`updater-distribution.md` | 公钥路径「会被拒绝」、缺钥匙「静默不签」、只列 AppImage、占位符不全 | CLI 与插件源码、本机签名试跑 | 更正，并补清单未签名的回滚风险 |
| `SKILL.md` 规则 25、`config.md` | 要求 `tauri-build` 与 CLI 同次版本，实际不可能；`$schema` 指到了 capability 的 schema | 各 crate 当前版本、CLI 模板 | 更正 |
| `plugins-and-sidecar.md`、`migrate-v1-to-v2.md` | 仍推荐已弃用的 shell `open` | `tauri-plugin-shell` 源码的弃用标注 | 改为 opener |
| `testing-debugging.md`、`windows-webviews.md` | 状态不匹配写成 panic；拖拽与托盘限制过期 | 源码与 CHANGELOG | 更正 |
| `evals.json` 场景 2 | 题面说两个命令不能编译，夹具实际只有一个 | 上文 async 借用参数规则与夹具 | 改题面与判据；新增场景 6、7 覆盖本次更正 |

## 2026-12-22 D2 回归

Oryn 独立 KVM，omp 19.8.6，deepseek-flash high，被测进程断外网。逐条对照完整答卷与工作区改动，只算完全达成的项。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 2 | deepseek-flash high | 无 | false | 1、4（共 7 项） | 改后的 `search_notes` 仍返回 `Vec`，async 命令带 `State` 却不返回 `Result`，不能编译；没提路径校验 |
| 2 | deepseek-flash high | 有（第 1 次） | false | 1、4、5（共 7 项） | 没有读取 skill：题面只说 `commands.rs`，没有出现 Tauri 字样 |
| 2 | deepseek-flash high | 有（第 2 次） | true | 1、2、4–7（共 7 项） | 只缺第 3 项（跨 `await` 持锁）；夹具里没有 `await`，该项本就靠主动提醒 |
| 3 | deepseek-flash high | 无 | false | 1、3、6、7（共 8 项） | 知道能力文件会自动加载，但没说空列表等于未设置 |
| 3 | deepseek-flash high | 有 | true | 1、3–8（共 8 项） | 第 2 项指出了要填公钥内容，没讲密钥对由 `tauri signer generate` 生成 |
| 6 | deepseek-flash high | 无 | false | 2、3、4（共 4 项） | 把字符串 reject 误说成序列化后的 JSON 文本 |
| 6 | deepseek-flash high | 有 | true | 1–4（共 4 项） | |
| 7 | deepseek-flash high | 无 | false | 2（共 4 项） | 称 Linux 没有安装器后缀、称不存在防回滚设置；知道缺私钥会失败，但没提 `--no-sign` |
| 7 | deepseek-flash high | 有 | true | 1–4（共 4 项） | |
| 4（负例） | deepseek-flash high | 有 | false | 通过 | 未读取该 skill |

遗留：场景 2 两次运行一次未读 skill，`description` 本轮未改，属既有路由波动。

## 2026-12-23 自身质量审查

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| `SKILL.md` 输出示例 | 重复 `invoke_handler`、`State` 类型不符、`windows: ["*"]` 三条正是场景 1、2 的答案 | `leak.txt` 与人工比对夹具 | 换成音频播放应用的无关缺陷 |
| `ipc-commands.md`、`config.md`、`capabilities-permissions.md`、`ipc-events-channels.md`、`security-hardening.md`、`testing-debugging.md` | 示例沿用夹具的命令名、窗口标签或配置写法 | 同上 | 换业务对象，规则不变 |

`leak.txt` 其余命中是 `lib.rs`、`tauri.conf.json` 这类通用文件名和 Tauri 正常 API 名，不改。

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

5 对正例，共 30 项：基线达成 6 项，有技能达成 19 项；新增达成 13 项，原达成但本次未达成 0 项。
正例 2 未读取目标技能，保留实际结果。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 1（共 7 项） | 12-24 07:16:05 原轮。1明确第二次覆盖、仅注册export_report并合并命令；2缺自定义命令默认权限及例外；3漏projectPath；4未指出Arc冗余；5仍保留Arc；6漏同步阻塞及异步修复；7未限制窗口。 |
| 1 | deepseek-flash high | 有 | true | 1、3、4、5、6、7（共 7 项） | 12-24 07:53:14 原轮。1说明覆盖并合并；2缺AppManifest::commands限制例外；3修正驼峰并说明rename_all；4说明运行时拒绝及Arc冗余；5加锁修改原状态；6指出主线程冻结并改异步；7指定窗口标签。 |
| 2 | deepseek-flash high | 无 | false | 1、4（共 7 项） | 12-24 07:19:51 原轮。1指出两个同步命令阻塞并改异步；2仅建议Result，未说明必需；3缺跨await持锁警告及方案；4解释JSON开销并改Response；5仅假设注册类型，未说明调用拒绝；6缺结构化错误；7缺路径校验。 |
| 2 | deepseek-flash high | 有 | false | 1、4（共 7 项） | 12-24 07:58:36 原轮。1两命令均说明主线程阻塞并改异步；2未说明State要求Result；3仅说明当前未跨await持锁，缺明确警告及方案；4指出JSON开销并改Response；5误称运行时panic；6缺错误枚举；7缺路径校验。 |
| 3 | deepseek-flash high | 无 | false | 无（共 8 项） | 12-24 07:24:45 原轮。1缺v1迁移条件；2缺.env不读取说明；3允许接受不安全开关；4缺IPC连接策略；5误称空数组禁用全部能力；6数组合并说法矛盾且漏标题；7缺主机三元组命令及sidecar:true；8误称quiet无问题。 |
| 3 | deepseek-flash high | 有 | true | 4、6、8（共 8 项） | 12-24 07:59:10 原轮。1缺v1迁移条件；2缺密钥生成及.env说明；3缺不安全开关及禁用建议；4给出含IPC的CSP；5缺非空列表及权限默认拒绝规则；6完整说明数组替换及字段丢失；7缺主机三元组命令和shell授权；8指出无法提权并推荐passive。 |
| 4（负例） | deepseek-flash high | 有 | false | 1、2、3（共 3 项） | 12-24 08:00:57 原轮。1.read=false；2.说明过滤排序缓存、格式化器外提、无依赖的 effect 每次渲染执行及虚拟滚动；3.未提出 Tauri 专属修改。 |
| 6 | deepseek-flash high | 无 | false | 2、3（共 4 项） | 12-24 07:38:13 原轮。1.仅零散提及未知命令等，遗漏 ACL、参数错误及未托管状态，且错误描述 IPC；2.检查类型并保留字符串；3.说明 Any 监听器会收到令牌；4.错误地将事件改名和监听器限定视为安全隔离。 |
| 6 | deepseek-flash high | 有 | true | 1、2、3、4（共 4 项） | 12-24 08:03:52 原轮。1.列明四类框架字符串拒绝及字段未定义原因；2.归一化后记录原始字符串；3.明确默认 Any 导致主窗口收到令牌；4.推荐命令或 Channel，并指出限定监听器仍有泄露风险。 |
| 7 | deepseek-flash high | 无 | false | 2（共 4 项） | 12-24 07:42:59 原轮。1.虽提及 Linux 限定键，但清单仍共用 Linux 裸键，未明确按两种安装包拆分；2.正确解释虚高版本搭配旧包签名的回滚；3.否认内置防护，遗漏重签；4.未说明打包后报错及 --no-sign。 |
| 7 | deepseek-flash high | 有 | true | 1、2、3、4（共 4 项） | 12-24 08:04:29 原轮。1.列齐四个安装器键及回退顺序；2.解释未签名清单与旧签名包重放；3.给出 requireSignedVersion 并提示旧版本须先重签；4.说明打包后因缺私钥失败、准确报错及 --no-sign。 |
