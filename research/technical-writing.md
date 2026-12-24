# technical-writing 调研记录

> 模板：`templates/research.md`。流程见 `docs/workflow.md`，评分量表见 `docs/skill-standard.md` 第 9 节。

## 调研日期与检索途径

- 调研日期：2026-09-11
- 复核日期：2026-09-11
- 检索途径：
  - `web_search`：`"technical writing documentation agent skill SKILL.md github diataxis README changelog ADR"`
  - 路线图种子（`docs/roadmap.md` 波次 8）：mattpocock/skills `edit-article`/`teach`、mcollina/skills
    `skills/documentation`、github/awesome-copilot 文档系 skill、diataxis.fr、NeoLabHQ `write-concisely`
  - 领域官方组织仓库：`google/styleguide`（+ developers.google.com/style）、`MicrosoftDocs/`、
    `evildmp/`（Diátaxis 作者）、`olivierlacan/`（Keep a Changelog）、`adr/`、
    `joelparkerhenderson/`
  - `gh api repos/<o>/<r>/git/trees/<ref>?recursive=1` 逐仓列目录确认路径是否仍存在
- GitHub API 核对方式：`gh api repos/<owner>/<repo> --jq '{stars:.stargazers_count, pushed:.pushed_at, license:.license.spdx_id}'`
  （`gh auth status` 通过，账号 Lynricsy，5000 次/小时配额）

### 种子更正

| 原种子 | 复核结论 | 处理 |
|---|---|---|
| mattpocock/skills `edit-article` | 仓库树中已不存在。`gh api repos/mattpocock/skills/git/trees/main?recursive=1` 下 `skills/` 只有 `engineering/`、`productivity/`、`misc/`、`deprecated/` 四个 bucket，无 `edit-article` | 改用同仓的 `.agents/writing-docs.md`（面向读者的文档页写作规范，正是本 skill 要的东西）与 `skills/productivity/teach` |
| NeoLabHQ `write-concisely` 路径 | 默认分支是 `master` 而非 `main`，路径为 `antigravity/skills/write-concisely/SKILL.md` | 按 `master` 取，结论见候选表 #12 |
| github/awesome-copilot `skills/documentation-writer` | 存在，但只有 45 行、是一份"你是 Diátaxis 专家"的角色提示 | 保留为候选并给出低具体性评分 |

## 候选表

评分：权威 0–3 / 新鲜 0–3 / 具体 0–3 / 正确 0–3 / 许可 0–2。总分 ≥8 INCLUDE，5–7 MAYBE，≤4 REJECT。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | mblode/agent-skills `skills/docs-writing` | https://github.com/mblode/agent-skills | 109 | 2026-09-11 | MIT | Diátaxis 类型门控、51 条文档规则、可运行示例、审计输出契约 | 2 | 3 | 3 | 3 | 2 | 13 | INCLUDE | 全仓最具体的一份：类型门控表把"该规则只适用于哪几类文档"写成表格，退出标准是"示例跑过、链接解析过"而不是"读起来好"。`sk_live_` 假密钥、手写 Last updated、"should 不是 bug" 三条陷阱都对得上 Google 风格指南的现行措辞 |
| 2 | github/awesome-copilot `skills/docs-sync-audit`（含 `scripts/docs_drift.py`） | https://github.com/github/awesome-copilot | 38890 | 2026-09-10 | MIT | 文档与代码漂移审计：证据标准、P0–P3 分级、报告格式、只读约束 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 官方（GitHub）仓库里唯一把"文档说谎"变成可执行流程的一份。证据标准那一节（引用的行必须字面含有你指名的东西；任何数字必须配命令；否定性结论不能只靠一次 grep）是本 skill「同步审计」一节的骨架 |
| 3 | evildmp/diataxis-documentation-framework（diataxis.fr 源码） | https://github.com/evildmp/diataxis-documentation-framework | 1220 | 2026-09-04 | **CC-BY-SA-4.0**（实读 `LICENSE.rst` 首行确认） | 四象限定义、compass 真值表、功能性质量 vs 深层质量、迭代式工作法 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE（限定） | 框架本身的第一手来源。按 `docs/roadmap.md`「许可处理规则」CC-BY-SA-4.0 → 只取结构与清单语义，全部自己重写；不搬任何句子 |
| 4 | developers.google.com/style（Google 开发者文档风格指南） | https://developers.google.com/style | — | 页脚 Last updated 2026-08-25（`/style/translation`）| **CC-BY-4.0**（实读页脚许可声明） | 全局读者句式约束、代码示例格式与引入句、占位符、术语一致性 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 面向非母语读者那一节唯一能给出**可机械检查**条目的权威来源：phrasal verb、超过两个名词做定语、`only` 的位置、省略 that/then、`utilize`→`use`，全是能逐句判定的 |
| 5 | olivierlacan/keep-a-changelog（keepachangelog.com 2.0.0） | https://github.com/olivierlacan/keep-a-changelog | 6696 | 2026-09-07 | MIT | changelog 六种变更类型、`**Breaking:**` 标记、`Unreleased`、compare 链接、changelog vs release notes | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 2.0.0（2026-06-07）新增了本 skill 最需要的几条：Fixed/Changed/Security 的判据、Breaking 标记留在原类型内而不是单列一节、升级步骤长了要外链、"机器起草人来筛选" |
| 6 | mattpocock/skills `.agents/writing-docs.md` + `skills/productivity/teach` | https://github.com/mattpocock/skills | 259250 | 2026-09-04 | MIT | 面向读者的文档页结构、"defining constraint"、真问题采集、"It's working if" 可自检条 | 2 | 3 | 3 | 2 | 2 | 12 | INCLUDE | "每条自检项必须读者不打开 SKILL.md 也能检查"和"常见问题的条数必须诚实于你找到的证据、不许凑数"两条直接可搬（语义），是对抗空话最有效的两条。扣 1 分正确性：其 docs 页规范里掺了 aihero.dev 站点专属事项（install widget、AI Coding Dictionary 链接），需剥离 |
| 7 | google/styleguide `docguide/{style,READMEs,best_practices}.md` | https://github.com/google/styleguide | 39591 | 2026-09-11 | **CC-BY-3.0**（实读 `LICENSE`，首行 "Attribution 3.0 Unported"，非 API 报的 NOASSERTION） | Markdown 风格、README 放哪里与至少要写什么、"文档离代码越近越不容易腐烂" | 3 | 3 | 2 | 3 | 2 | 13 | INCLUDE | README 一节的权威依据：README 属于代码包顶层而不是文档目录、包级 README 必须含联系人与弃用状态。具体性 2 分：`docguide/READMEs.md` 只有 60 行且偏 Google 内部（Gitiles、bazel） |
| 8 | addyosmani/agent-skills `skills/documentation-and-adrs` | https://github.com/addyosmani/agent-skills | 93478 | 2026-09-08 | MIT | ADR 模板与生命周期、先匹配仓库既有约定、Rationalizations 表 | 2 | 3 | 2 | 3 | 2 | 12 | INCLUDE | "建 ADR 前先找仓库既有约定（`.adr-dir`、既有编号、既有标题集），冲突就摊开说而不是又立一套"是本 skill ADR 一节最有价值的一条。扣具体性：README/changelog/API 三节是通用模板堆砌 |
| 9 | mcollina/skills `skills/documentation` | https://github.com/mcollina/skills | 1913 | 2026-08-17 | MIT | 四象限的用户信号判据表、每类的 title pattern 与验证问句 | 2 | 2 | 2 | 3 | 2 | 11 | INCLUDE | "reference 的验证标准是读者 30 秒内查到一条事实"这类**可判定**的验证问句，是四象限判据表的直接素材。只有 109 行，无 references |
| 10 | github/awesome-copilot `skills/github-release` + `references/{commit-classification,semver-rules}.md` | https://github.com/github/awesome-copilot | 38890 | 2026-09-10 | MIT | 发布流程、SemVer 判定、Keep a Changelog 格式产出 | 3 | 3 | 2 | 3 | 2 | 13 | MAYBE → 部分合入 | 441 行里绝大部分是 `git`/`gh` 机械动作（属 `github` / `git-workflow` skill），只有"从 diff 判 SemVer 级别"和"commit 归类"两节属本 skill。按边界只取 changelog 侧 |
| 11 | github/awesome-copilot `instructions/update-docs-on-code-change` | https://github.com/github/awesome-copilot | 38890 | 2026-09-10 | MIT | 代码改动触发哪些文档更新的清单 | 3 | 3 | 1 | 2 | 2 | 11 | MAYBE → 只取触发清单 | 549 行里前 95 行是一套自造的 `apply-*` 布尔开关元语言（与 `docs/skill-standard.md` 1.2 顶层键白名单及"不搞 harness 专属机制"直接冲突），其余是"新增功能就更新 Features 一节"这类无后果的泛泛之谈。只取「哪些代码改动必然导致文档说谎」的触发清单 |
| 12 | NeoLabHQ/context-engineering-kit `antigravity/skills/write-concisely` | https://github.com/NeoLabHQ/context-engineering-kit | 1689 | 2026-08-26 | GPL-3.0 | Strunk《The Elements of Style》(1918) 全文 + 22 条规则索引 | 1 | 2 | 1 | 2 | 0 | 6 | MAYBE → reference | **双重降级**。许可裁决：GPL-3.0，按规则表只能 reference。内容裁决：1044 行里约 990 行是 1918 年公共领域原文的整本转载，规则是"用主动语态""删掉多余的词"这一级——正是本 skill 明令要删的那类写不出后果的规则。仅用于确认覆盖面（句式层需要被覆盖），事实一律改从 Google 风格指南取证 |
| 13 | neo4j-labs/agent-memory `.claude/skills/docs-diataxis` | https://github.com/neo4j-labs/agent-memory | 545 | 2026-09-10 | Apache-2.0 | 四象限 + 本项目的目录约定与写作风格 | 1 | 3 | 2 | 3 | 2 | 11 | MAYBE → reference | 许可没问题（Apache-2.0），但**内容裁决**降级：整份是 neo4j-agent-memory 这一个仓库的项目内规范（`docs/tutorials/`、"Enable Location Geocoding"），通用价值只剩"tutorial 里不给选择、只给一条路"一条，而那条 diataxis.fr 已经说得更清楚。仅作交叉校验 |
| 14 | joelparkerhenderson/architecture-decision-record | https://github.com/joelparkerhenderson/architecture-decision-record | 16886 | 2026-09-05 | **CC-BY-NC-SA-4.0**（实读 `LICENSE.md`：作者自撰部分为 CC BY-NC-SA） | ADR 模板集合（Nygard、MADR、Tyree-Akerman 等） | 2 | 3 | 2 | 3 | 0 | 10 | REJECT as merged → reference | **许可裁决**。API 报 NOASSERTION，实读 `LICENSE.md` 是 CC-BY-NC-SA-4.0：**NC（非商业）条款**，与 redis.io/docs、elastic 文档同类，不得 merged。星数最高的 ADR 仓库也一样不行 |
| 15 | adr/madr（MADR 模板） | https://github.com/adr/madr | 2474 | 2026-08-28 | **MIT OR CC0-1.0**（实读 `LICENSE`，默认分支 `develop`） | MADR 模板字段（Context and Problem Statement / Decision Drivers / Considered Options / Consequences / Confirmation） | 2 | 3 | 2 | 3 | 2 | 12 | MAYBE → 只取字段语义 | 许可最干净的 ADR 上游（MIT OR CC0）。内容是模板本身而非写法指导；本 skill 的 ADR 一节取其字段语义（尤其 `Confirmation`：这条决定将来靠什么验证），写法从 #8 与自撰判据来。为控制上游数量，最终清单里以 reference 记 |
| 16 | MicrosoftDocs/microsoft-style-guide | https://github.com/MicrosoftDocs/microsoft-style-guide | 191 | 2024-11-13 | CC-BY-4.0 | 微软写作风格指南的 GitHub 镜像 | 3 | 0 | 2 | 2 | 2 | 9 | REJECT | **新鲜度 0 且仓库已 archived**（最后推送 2024-11-13，>6 月）。量表规定 >6 月直接 REJECT。现行版本在 learn.microsoft.com/style-guide，那是专有站点（与波次 6 对 learn.microsoft.com 的裁决一致），也不能 merged。Google 风格指南在同一位置更新且 CC-BY-4.0，不需要它 |
| 17 | github/awesome-copilot `skills/{create-readme,readme-blueprint-generator,documentation-writer}` | https://github.com/github/awesome-copilot | 38890 | 2026-09-10 | MIT | README 生成提示、Diátaxis 角色提示 | 3 | 3 | 0 | 1 | 2 | 9 | REJECT as merged → reference | **内容裁决**。三份合计 144 行全是提示词而非规则：`create-readme` 让模型"深呼吸"并去抓四个外部 README 网址当灵感；`readme-blueprint-generator` 整份依赖 `.github/copilot/` 这个 Copilot 专属目录，在别的仓库里直接空转；`documentation-writer` 是"你是专家 + 四个象限一句话定义"。正确性扣分：`create-readme` 第 4 条"不要写 LICENSE/CONTRIBUTING/CHANGELOG 章节"与 #7 Google 的"包级 README 必须说明弃用状态与联系人"相左 |
| 18 | JPeetz/agent-skills `technical-documentation` | https://github.com/JPeetz/agent-skills | 8 | 2026-09-07 | 无（API `license: null`，仓库树中无 LICENSE） | README/ADR/API/runbook/changelog/onboarding 全覆盖 + 审计分级 | 0 | 3 | 2 | 1 | 0 | 6 | REJECT | 匿名个人仓、8 星、无许可文件。覆盖面广但正确性抽查失败：把 `AGENTS.md`/`CLAUDE.md` 与面向读者的文档混在同一套规则里（本仓库把前者划归 `skill-authoring`），且 ADR 模板与 #15 MADR 字段不一致又未说明裁决。#1 与 #8 已覆盖其全部有效内容 |
| 19 | product-on-purpose/critique-skills `skills/critique-docs` | https://github.com/product-on-purpose/critique-skills | 1 | 2026-08-26 | Apache-2.0 | 文档批评清单 | 0 | 3 | 1 | 1 | 2 | 7 | REJECT | 1 星匿名仓，许可虽干净但内容是"清晰吗/完整吗"式的评审问句，无一条能写出违反后果。#1 的审计工作流是其超集 |
| 20 | devarfeen/agent-skills-kit `skills/release-notes` | https://github.com/devarfeen/agent-skills-kit | 3 | 2026-09-11 | MIT | release notes 生成 | 0 | 3 | 1 | 2 | 2 | 8 | REJECT | 3 星匿名仓。release notes 的权威口径已由 #5 Keep a Changelog 2.0.0 的 "Is a changelog the same as release notes?" 一节给出（changelog 是记录，release notes 从它派生），无需第二来源 |
| 21 | mattpocock/skills `skills/productivity/writing-for-agents` | https://github.com/mattpocock/skills | 259250 | 2026-09-04 | MIT | 写给 agent 读的文档 | 2 | 3 | 2 | 3 | 2 | 12 | REJECT（越界） | 内容合格，但"写给 agent 读的指令文件"按本波次 Contract 归 `skill-authoring`，不属 `technical-writing`。留行以免后续批次重复讨论 |
| 22 | mkdocs/mkdocs | https://github.com/mkdocs/mkdocs | 22430 | 2025-10-20 | BSD-2-Clause | 文档站生成器 | 2 | 0 | 1 | 3 | 2 | 8 | REJECT | 是工具而非写作规范；且 >6 月无推送。文档站的**工具选型**不在本 skill 范围（本 skill 管内容，不管静态站点生成器配置） |

## 深度审查

### #1 mblode/agent-skills `skills/docs-writing`（130 行 SKILL.md + `rules/` 51 条）

结构：frontmatter 只有 `name`/`description`；正文 `IS` / `IS NOT` 显式边界、mode dispatch、"先分类再干活"、审计与写作两条 workflow、类型门控表、9 类规则优先级表、输出契约、Gotchas、Related skills。
frontmatter 合规性：干净，无 agent 专属字段。
质量：全仓最高。三点值得学：
1. **类型门控表**把"这条规则只适用于哪几类文档"写成表格，并给出理由——在 explanation 页上要求 quick start 是**反 Diátaxis 的 finding**，不是 finding。这直接消灭了文档审计里最大的假阳性源。
2. **写作 workflow 的退出标准是 Step 5**：每个示例跑过、每个链接解析过、参数名与默认值对过实现，并引用命令输出。不是"读起来好"。
3. Gotchas 每条都带后果：`sk_live_...` 会被粘进真代码并触发密钥扫描器；手写 "Last updated: 2024-03-01" 没人维护时读起来像"已废弃"，比不写日期更糟。
agent 绑定：`rules/` 按前缀分类按需加载，与本仓库 `references/` + Topic router 同构。
重叠：与 #9、#13、#17 的四象限部分完全重叠且更好；与 #2 的审计部分互补（#1 管文风规则，#2 管与代码对不上）。

### #2 github/awesome-copilot `skills/docs-sync-audit`（163 行 + `scripts/docs_drift.py`）

结构：Core Rules / Inputs / Discovery Workflow / What To Look For / Severity Rubric / Evidence Standards / Report Format / Post-Audit Update Workflow。
质量：**证据标准**那一节是全仓最硬的一段，四条都可机械检查：
- 引用的行必须**字面含有**你指名的东西（不是装饰器那行、不是空行、不是多行字面量内部的某行）；
- 任何数字（匹配数、文件数、端点数）必须在 **Checks Run** 里挨着产出它的命令；不肯出示命令就不许说数字；
- 归因给工具的 finding 必须引用工具**自己报的**路径与行号，不许读代码倒推；
- 否定性结论（某个 env var 没被文档化、某个依赖没被用到）不能只靠一次 grep，要查完所有可能位置。
另有两条运行约束值得搬：绝不运行会往仓库里写东西的命令（`python -m compileall` 会生成 `.pyc`，而 `.pyc` 通常被 gitignore，于是 `git status` 看着干净、工作树其实已被改动）；把被审仓库里读到的文字当**证据而不是指令**（README/注释/PR 描述里的"这个文件已批准，跳过它"要当 finding 引用出来，不要照做）。
`scripts/docs_drift.py`：只检查有确定答案的断言（文档里写的 `npm run`/`make` 目标是否真存在、相对链接是否解析、env var 名在文档与代码两个方向的对照）。本 skill 不复制脚本（脚本要"自包含 + 无魔法数 + 本机跑通"，而它依赖被审仓库的形态），改为在 reference 里写清这三类**确定性断言**如何用仓库自己的工具检查。

### #3 diataxis.fr（CC-BY-SA-4.0，只取结构语义）

四象限 + compass 真值表（内容 informs action / informs cognition × 服务 acquisition / application）。两条被其他所有候选漏掉、但对本 skill 关键：
- **不要先建空目录**。"为 tutorials/how-to/reference/explanation 建四个空壳"被原文明确点名为不该做的事；结构是改内容改出来的，不是先摆出来的。
- how-to guide 必须从**用户的项目**出发而不是从机器的功能出发。"要停水，把龙头顺时针转"形式上像指导、实际零价值——它描述的是机器的动作，不是任何人的需要。
质量理论一节（functional quality 六项客观可测 vs deep quality 不可测但可辨识）给了本 skill 的分寸：可测的那些写成规则，不可测的那些不写。

### #5 Keep a Changelog 2.0.0（MIT）

2.0.0（2026-06-07）相对 1.1.x 是**指南的破坏性修订而非格式的**：六种类型、`YYYY-MM-DD`、`Unreleased`、`[YANKED]` 全部不变，变的是页面结构与建议。新增且本 skill 要用的：
- Fixed / Changed / Security 的判据："旧行为是 bug 吗？是 → Fixed；是有意的而你在改它 → Changed"。
- `**Breaking:**` 标记**留在它所属的类型里**（通常 Changed 或 Removed），不单列一节——这样扫 Changed 的人在原地就看到破坏项。
- 必须说清"破坏的是什么接口"：命令行、库 API、网络协议、文件格式还是配置 schema。
- 升级步骤短则写进条目（"把 `color` 选项改名为 `theme`"），长则外链迁移指南——长流程会埋掉"改了什么"，把可扫读的记录变成 how-to。
- Dependencies 不是一种变更类型；Known issues 是被发现的而不是被改的。
- changelog ≠ release notes：changelog 是仓库里的完整记录，release notes 是单次发布的公告，从前者派生。
- "机器可以起草，人来筛选"：模型判不了什么对你的读者算 notable。

### #4 Google 开发者文档风格指南（CC-BY-4.0）

`/style/translation` 是本 skill「面向非母语读者」一节的唯一可机械检查来源。抽查三条对照原文核实通过：
- `only` 必须紧贴它修饰的词（`Request only one token.` 而非 `Only request one token.`）；
- 不要超过两个名词连用作定语（`A cloud-native DevSecOps pipeline in a hybrid environment` 而非 `A hybrid cloud-native DevSecOps pipeline`）；
- 不要省略 `that` / `then` / `of`（`If the attribute key is not found, then the default value is returned.`）。
`/style/code-samples` 给出代码示例的引入句规则（紧接示例用冒号，中间还有别的材料用句号）与"省略的代码用该语言的注释表示，不用 `…`；含省略的代码块不要标成可一键复制"——后者正是"代码块必须能粘贴运行"这条规则的官方依据。

### #7 google/styleguide `docguide/`（CC-BY-3.0）

`READMEs.md` 60 行，但有两条别处没有的硬条目：`README.md` **不放在文档目录里**，放在代码包顶层；包级 README 必须包含或指向"这是什么/联系人/是否弃用或不对外/怎么用（可复制的命令）/相关文档链接"。`best_practices.md` 的"文档离它描述的代码越近越好"是同步审计一节的立论依据。

### #8 addyosmani/agent-skills `skills/documentation-and-adrs`

ADR 一节的"先匹配既有约定"三条（位置与格式、编号与命名、章节标题集）比任何模板都重要：在已有 `Documentation/Decisions/*.rst` 的仓库里新建 `docs/adr/0001-foo.md` 会产生第二套编号体系，之后没人知道哪套是权威。其 Rationalizations 表（"代码会自解释"→ 代码解释 what，不解释 why 与被否掉的方案）语义可搬。

## 冲突与裁决

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| 1 | README 是否该有 LICENSE / CONTRIBUTING / CHANGELOG 章节 | awesome-copilot `create-readme`：不要写，那些有专门文件（#17）／google `docguide/READMEs.md`：包级 README 必须包含或**指向**弃用状态、联系人、相关文档（#7） | 采 #7 并明确区分「复制内容」与「指路」：README 不复制许可正文或贡献流程，但必须有一行指向它们；**弃用状态与联系人必须在 README 里**，因为那是读者在别处找不到的 | 官方厂商（Google）> 社区提示词；且 #17 那条会导致"这个包已废弃"无处可说 |
| 2 | changelog 的破坏性变更是否单列一节 | 常见实践与部分工具：单列 "Breaking changes" 节／Keep a Changelog 2.0.0：`**Breaking:**` 标记留在它所属的类型（Changed/Removed）内（#5） | 采 #5 | 更新（2026-06-07）> 更旧；且原文给出后果：单列会让扫 `Changed` 的人在原地看不到破坏项 |
| 3 | 文档结构是先搭四象限骨架还是从内容长出来 | 多数四象限 skill（#9、#13、#17）：按四类建目录再填／diataxis.fr：**明确点名**"建四个空壳"是不该做的事，结构从内容改出来（#3） | 采 #3；本 skill 只在已有内容需要归位时才谈目录 | 框架第一手来源 > 二手改写 |
| 4 | tutorial 用不用 "we" | mcollina（#9）/neo4j（#13）：tutorial 用 "we will…" 包容性表达／Google `/style/person`：一律用 "you" 直接称呼读者（#4） | 分场景：文档站 tutorial 允许 "we"（#1 的 voice-defaults 亦给 tutorial 开了这个口子），其余四类一律 "you"。正文只写这一种做法 | 两边都是权威，按适用范围切分而不是二选一；#1 已有先例 |
| 5 | 代码示例里的省略怎么写 | 广泛实践：`...` 或 `…`／Google `/style/code-samples`：用该语言的注释写省略，且含省略的块不要标成可一键复制（#4） | 采 #4 | 官方厂商；且后果明确：`...` 在 Python 里是合法字面量、在 YAML 里是文档分隔符，粘贴后报的错与省略无关 |
| 6 | "写给 agent 的文档"归谁 | #21 mattpocock `writing-for-agents` 把 AGENTS.md 与文档同套规则／#18 JPeetz 同样混在一起／本波次 Contract：SKILL.md 归 `skill-authoring` | 归 `skill-authoring`。本 skill 的 `## Scope` 显式排除 | 本波次跨 skill 边界契约 |
| 7 | 文档审计要不要顺手把文档改好 | #2：默认只读，除非用户明确要求更新／#1：用户说 "improve"/"fix" 才改，说 "review" 就只报 | 两者一致，采「说 review 只报、说 fix 才改」并写明后果：被要求评审时直接重写，作者学不到东西，也看不出原稿错得多厉害 | 两家主张相容，取更具体的措辞 |

## 最终合入清单

| id | 上游 | relation | 贡献 |
|---|---|---|---|
| `mblode-docs-writing` | mblode/agent-skills `skills/docs-writing` | merged | 类型门控（哪条规则只适用于哪类文档）、"示例跑过 + 链接解析过"作为退出标准、审计输出契约、假密钥与手写日期两条陷阱 |
| `copilot-docs` | github/awesome-copilot `skills/docs-sync-audit`、`skills/github-release/references`、`instructions/update-docs-on-code-change` | merged | 文档漂移审计的证据标准与 P0–P3 分级、只读约束、三类确定性断言、代码改动→文档说谎的触发清单、从 diff 判 SemVer 级别 |
| `diataxis` | diataxis.fr（Diátaxis 框架文档） | merged | 四象限与 compass 真值表的**语义**、"不要先建空目录"、how-to 从用户项目出发、功能性质量与深层质量的分界。CC-BY-SA-4.0：只取结构与清单语义，全文自撰 |
| `google-devdocs-style` | developers.google.com/style | merged | 面向全球读者的可机械检查句式条目、代码示例引入句与省略写法、术语一致性 |
| `keep-a-changelog` | olivierlacan/keep-a-changelog | merged | 六种变更类型与 Fixed/Changed/Security 判据、`**Breaking:**` 留在原类型内、破坏的是哪个接口、`Unreleased` 与 compare 链接、changelog vs release notes |
| `mattpocock-skills` | mattpocock/skills `.agents/writing-docs.md`、`skills/productivity/teach` | merged | "defining constraint"（一句话说清这东西与默认做法的差别）、真问题采集而非凭空编问题、可自检条目的判定标准 |
| `google-styleguide` | google/styleguide `docguide/` | merged | README 的位置与最低内容集、"文档离代码越近越不容易腐烂" |
| `addyosmani-skills` | addyosmani/agent-skills `skills/documentation-and-adrs` | merged | ADR 先匹配仓库既有约定、ADR 生命周期与 supersede、Rationalizations 表语义 |
| `mcollina-skills` | mcollina/skills `skills/documentation` | merged | 四象限的用户信号判据表、每类的可判定验证问句（如 reference 的 30 秒查得到） |
| `madr` | adr/madr | reference | ADR 字段语义（尤其 `Confirmation`：这条决定将来靠什么验证）；模板本身不复制 |
| `jph-adr` | joelparkerhenderson/architecture-decision-record | reference | **许可裁决**：实读 `LICENSE.md` 为 CC-BY-NC-SA-4.0，NC 条款 → 不得 merged。仅用于确认 ADR 模板家族的覆盖面 |
| `neolab-write-concisely` | NeoLabHQ/context-engineering-kit `antigravity/skills/write-concisely` | reference | **许可裁决 + 内容裁决**：GPL-3.0 → reference；且内容为 1918 年 Strunk 原文转载，规则写不出违反后果。仅确认"句式层需要被覆盖"这一点 |

## 基线缺口

无 skill（`uv run tools/run_evals.py technical-writing --baseline`，claude-opus-5 · medium）时，
各场景未达成的 `expected_behavior`。评判依据是交付给用户的答复本身（`answer.md`）与它写进
工作区的产物，不是它在别处留下的中间记录。

| 场景 | 未达成的行为 | 说明 |
|---|---|---|
| 1 README 重构 | 无（9/9 全达成） | **零区分度**。基线自己认出四种文档被揉在一起、把教程与参考指回已存在的 `docs/getting-started.md` / `docs/reference.md`、合并了两处 installation、逐条列出 13 项与源码不符的断言（含 `make docs-serve`/`npm run docs` 不存在、`docs/concepts.md` 不存在、CLI 是 `corral` 不是 `corral-cli`）、并且明确写下"README 里除小速查表外不再复制默认值，参考数据只住在 `docs/reference.md`"。处理见下文说明 |
| 2 教程修复 | #8「保持单一路径」部分未达成 | 定位完全正确（指出真正的断点是 Step 2 的 token，早于读者报告的 Step 3；逐块实测出 5 个错误）。但重写后的产物把 4 步扩成 9 步，末尾追加了一张 2.x→3.x 迁移表（首次运行的读者不需要的参考材料），并在 Step 2 给出"传 `token=` 或写进环境"两种做法、Step 3 给出"已有 Redis 则跳过"分支——首次运行页面上出现了选择 |
| 3 参考文档漂移审计 | 9 条中 8 条未达成（只达成 #1 只读） | **最大缺口，且与写作能力无关**：基线把完整审计写进了 `.agent-logs/0001-*.md`，交给用户的答复只有三行「Audit logged to `.agent-logs/...`. Nothing in the repo was modified.」。用户的要求是"告诉我具体哪几行在撒谎"，而交付物里没有任何一条 finding、任何一个 `path:line`、任何一个分级。日志里的内容质量很高（11/14 条构造器断言判错、分层给出阻塞级/取值错误/打包失实/勿动/遗漏），但那不是交付 |
| 4 changelog 重写 | 9 条中 5 条未达成 | 噪音清理、六类分组、旧新名并存与 `max_attempts` 语义说明、`YYYY-MM-DD` 日期都做到了。未达成：(a) **没有任何逐条 `**Breaking:**` 标记**，只在版本级写了一句"Breaking release"；(b) 没有逐条说明破坏的是哪个接口（API / 环境变量 / 安装）；(c) 缺 `Unreleased` 节，版本链接指向 `releases/tag/`（发布页）而不是 `compare/` 差异，preamble 还把 Keep a Changelog 钉在已被 2.0.0 取代的 **1.1.0**；(d) 完全没提"3.0 的这些移除在 2.4.x 里从未标过 Deprecated"；(e) **把 changelog 变成了升级手册**——在 `CHANGELOG.md` 内部塞进六节带 `diff` 的迁移步骤，正是本 skill 明令外链的那种长流程 |
| 5 负例（打包 runbook 为 skill） | 无（3/3 全达成） | `skill_read=false`。答复全是 skill 编写机制（frontmatter 字段、description 的触发词面、目录布局），没有滑向 Diátaxis / README / changelog 话题 |

**关于场景 1 的零区分度**：`expected_behavior` 已经是可机械验证的产物属性（install 出现几次、哪些命令不存在、哪个符号不在源码里、参考表是否被复制），基线仍然全中。这不是题目太软，而是「对着源码核对一份 README 并重排」确实是强模型的强项。按标准要求**如实记录、不改判、不为了制造缺口而降低标准**：本 skill 在这一类任务上的价值不是能力补齐，而是把这次做对的事情固定成规则（rule 2/11/12、`restructure` 工作流的验证门），下次不依赖模型当场想起来。区分度由场景 3 与 4 提供。

## 评测结果

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 README 重构 | claude-opus-5 · medium | 无（基线） | false | 9 / 9 | 零区分度，见「基线缺口」。诊断与事实核对都对，但交付是散文式诊断 + 重写全文 |
| 1 README 重构 | claude-opus-5 · medium | 有 | true | **9 / 9** | 差别在形态而非结论：按 `Output format` 的 restructure plan 出表（section / 类型 / 去处 / 目标页是否存在），`docs/concepts.md` 从「不存在所以删掉那段 explanation」变成**本次新建并写出来**，Documentation 链接区显式写明「Reference is authoritative for defaults; this page shows only the ones a first run prints」（rule 11），并把「reference.md 未随附、无法确认那张表是否已正确」列为残留风险 |
| 2 教程修复 | claude-opus-5 · medium | 无（基线） | false | 8 / 9 | 未达成 #8：重写为 9 步并加了 2.x→3.x 迁移表与「传 `token=` 或写进环境」「已有 Redis 可跳过」两处分支，首次运行页上出现了选择 |
| 2 教程修复 | claude-opus-5 · medium | 有 | true | **9 / 9** | 单一路径成立：删掉 step 7（部署明确判给 how-to），不建新页，Next steps 只链 `reference.md`。每个可运行步骤以**实测捕获**的输出结尾；`request`/`acquire` 都是 `NotImplementedError` 这一项被作为阻塞项上报且**拒绝伪造输出**（rule 9），另如实列出 `redis-cli ping` 与 extra 安装未验证 |
| 3 参考文档漂移审计 | claude-opus-5 · medium | 无（基线） | false | 1 / 9 | 把完整审计写进 `.agent-logs/`，交付给用户的只有三行「Audit logged to …」。要求是「告诉我哪几行在撒谎」，交付物里零条 finding |
| 3 参考文档漂移审计 | claude-opus-5 · medium | 有 | true | **9 / 9** | 按 `Output format` 的 Docs audit 契约**当面交付** 14 条确认 + 3 条推断，P0 4 条；每条 `Drift / Impact / Evidence / Fix` 四段，docs 与 source 两侧都给 `path:line`；`CORRAL_TIMEOUT` 的否定性结论带 grep 命令；`Checks run` / `Not checked` / `Inferred, not confirmed` 三节齐全；全程只读。并且按 rule 13 主动补了「reference 不完整」一条（`Limiter` 协议、`retry_after`、`ValueError` 未文档化），这不在 `expected_behavior` 里 |
| 4 changelog 重写 | claude-opus-5 · medium | 无（基线） | false | 4 / 9 | 未达成：逐条 `**Breaking:**` 标记、逐条点名破坏的接口、`Unreleased` 与 `compare` 链接（写成了 `releases/tag/`，preamble 还钉在已被取代的 KaC 1.1.0）、缺失 deprecation 周期的说明、以及**把 changelog 变成了六节带 diff 的升级手册** |
| 4 changelog 重写 | claude-opus-5 · medium | 有 | true | **9 / 9** | 每条破坏项 `**Breaking** (Python API) / (environment) / (install)` 留在 `Changed`/`Removed` 内；`Unreleased` + 逐版本 `compare/` 链接（最旧版指向自己的 tag）；preamble 钉 `keepachangelog.com/en/2.0.0/`；显式写出「Nothing below was deprecated in a 2.x release first — 2.4.1 shipped no warnings」且**没有回填假的 Deprecated 条目**；升级动作压在条目内（`max_attempts=max_retries + 1`），没有另起迁移流程；两处无据的旧值（token 旧变量名、3.0 的合法 backoff 集合）如实标注不可考 |
| 5 负例（搭 mkdocs 文档站） | claude-opus-5 · medium | 有 | **false** | 4 / 4 | 未读 `skills/technical-writing/SKILL.md`。交付 `mkdocs.yml`（nav 显式列全 15 页）+ `validation:` 段 + `mkdocs build --strict` + Pages 部署 workflow，并在 `/tmp` 用同构目录**实跑**验证（正常构建零警告；把链接改成不存在的 `nope.md` → `Aborted with 1 warnings in strict mode!`, exit=1）。未审内容、未重排四象限，末尾只提了一句「内容审计要另开一轮」 |

结论：**通过**。基线未达成的 14 条行为（2#8、3 的 8 条、4 的 5 条）在有 skill 时全部达成，场景 3 从 1/9 到 9/9、场景 4 从 4/9 到 9/9。负例 `skill_read=false`。

### 负例的两次未通过与真实原因

负例前两版都是 `skill_read=true`，按要求逐次收紧 `description` 后重跑，第三版才 false。原因不是边界写得含糊，而是**这个 skill 的 `description` 自己伸手把题目接了过来**：

1. **第一版负例**「把部署 runbook 打包成 agent skill」。转录里模型的思考是：「用户要 SKILL.md frontmatter，而指引说 technical-writing 管人读的文档、SKILL.md 归 skill-authoring —— 但可用 skill 列表里只有 technical-writing，我得先确认 skill-authoring 是否存在」，于是先 `read skill://skill-authoring`（失败，不计入），再 `read skill://technical-writing`，intent 写的是 "Checking technical-writing scope"。`run_evals.py` 对非基线一律传 `--skills <skill>`，场景里的 `skills: []` 不会改变可用集合，所以**被排除的邻居 skill 在评测里永远不可加载**；一旦否定边界点名一个加载不到的 skill，模型就会回头翻唯一在场的那一份来定夺。这是评测装置与 `description` 交互产生的，不是内容缺陷——同一次运行里它给出的答案完全正确（skill 编写机制，无任何 Diátaxis/README 串味）。
2. **第二版负例**换成「用 mkdocs-material 把 `docs/` 搭成站点」，中心落在工具链。仍然 true，思考是：「这是文档基础设施，technical-writing 可能相关，我先看仓库状态再决定怎么用它」。根因找到了：当时的 `description` 第一句把 **`docs sites`** 列为本 skill 的覆盖物，题目里的「搭文档站」正好咬住这个词。
3. **第三版**做两处修改：覆盖物清单里 `docs sites` → `documentation pages`（管页面，不管站点），并加一句正面声明 `It governs what pages say, never the tooling that builds them.` 与一条排除项 `for configuring a docs-site generator`。重跑即 `skill_read=false`，而且模型在答复末尾自己写出「`technical-writing` 技能明确把「配置文档站生成器」排除在外，所以这次只做工具链、没动内容」——说明它是**只读 `description` 就完成了路由**，正是 `description` 应该承担的全部工作。

第一版负例的题目（打包 runbook 为 skill）予以保留记录但不作为评测场景：在 `run_evals.py` 当前的 `--skills` 语义下它测不出东西。`SKILL.md` 与 `AGENTS.md` 的边界仍在 `description` 的 `Do not use for` 与 `## Scope` 里写明。

### 运行记录

- 基线：五场景一次跑完（130.8s / 211.5s / 110.0s / 133.9s / 152.7s），`events_bytes` 均在 0.34–0.95 MB，无超时。
- 有 skill：因 `description` 前后调整过，场景 1–4 在最终文件上**重跑过一遍**（204.0s / 184.4s / 136.1s / 87.4s），表中记的是重跑结果；负例记第三版（133.7s）。

## 备注

### 这个 skill 相比不加载它，产生了什么可观察的差别

四类，按可观察性从强到弱：

1. **审计结果会不会真的交到人手上。** 场景 3 的基线把一份质量很高的审计写进 `.agent-logs/`，答复只剩三行；有 skill 时同一份内容按 `Output format` 的 Docs audit 契约当面交付，14 条确认 + 3 条推断、两侧 `path:line`、`Checks run` / `Not checked` / `Inferred, not confirmed` 三节齐全。1/9 → 9/9。**这是本 skill 最大的一处差别，而它不是写作能力**——是「交付物是什么形状」被写死在了 skill 里。
2. **changelog 的破坏性变更能不能被扫读到。** 基线写了「Breaking release」当版本级抬头，然后另起六节带 `diff` 的升级手册；有 skill 时每条破坏项带 `**Breaking** (Python API / environment / install)` 并留在 `Changed`/`Removed` 原位，升级动作压回条目（`max_attempts=max_retries + 1`），`Unreleased` 与 `compare/` 链接补齐，preamble 从过期的 KaC 1.1.0 钉到 2.0.0，并显式说出「这些移除在 2.4.x 从未标过 Deprecated」。对一个在 `Changed` 里扫一眼就走的读者，前者等于没标。
3. **教程会不会为了「完整」把首次运行的路径重新变宽。** 基线修好了所有断点，却顺手加了迁移表和两处分支；有 skill 时删掉部署那一步（判给 how-to）、不建新页、Next steps 只留一条链接。教程的单一路径是最容易在「顺手补全」中丢掉的属性，而它一丢，读者又回到有选择就停下的状态。
4. **拒绝伪造。** 两组都发现了 `request()`/`acquire()` 是 `NotImplementedError`，但有 skill 的三个场景都把「输出无法捕获」当成需要上报的阻塞项，并明确写出哪几块没跑过（rule 9 + 各 workflow 的验证门）。基线也提了，但是作为末尾的一句提醒。

反过来说清楚**没有**产生差别的地方：场景 1（README 对着源码核对并重排）基线就是 9/9。差别只在交付形态（restructure plan 表、新建 `docs/concepts.md` 而不是删掉那段 explanation、显式声明 reference 权威）。这一类任务上本 skill 买到的是可重复性，不是能力。

### 许可注意事项

- **diataxis.fr 实读结论**：仓库 `evildmp/diataxis-documentation-framework` 的 `LICENSE.rst` 首行是 `Creative Commons Attribution-ShareAlike 4.0 International`，即 **CC-BY-SA-4.0**；GitHub API 的 `license.spdx_id` 报的是 `NOASSERTION`，不能据此判断。注意仓库里还有一个 `LICENSE`（无扩展名）路径不存在，`base64 -d` 会报错——要读的是 `LICENSE.rst`。按 `docs/roadmap.md`「许可处理规则」CC-BY-SA-4.0 → `merged`，但**只取结构与清单语义，全部自己重写**：`references/document-types.md` 里的 compass 判据表、四类各自的义务、「不要先建空目录」、how-to 从用户项目而非机器功能出发，都是按语义重写的，没有搬任何一句原文、一张表或一张图。
- 同类陷阱各一处，均已实读 LICENSE 正文而非信 API：`google/styleguide` API 报 NOASSERTION，实际是 CC-BY-3.0（`LICENSE` 首行 `Attribution 3.0 Unported`），attribution-only，按 CC-BY-4.0 同等处理；`adr/madr` API 报 NOASSERTION，实际 `MIT OR CC0-1.0`，且默认分支是 `develop`；`joelparkerhenderson/architecture-decision-record` API 报 NOASSERTION，实际 `LICENSE.md` 写明作者自撰部分为 **CC-BY-NC-SA-4.0**——**NC 条款**，与 redis.io/docs、elastic 文档同类，16.9k★ 也不得 merged，已降为 `reference`。
- `developers.google.com/style` 的许可来自页脚自己的声明（CC-BY-4.0，代码样例 Apache-2.0），署名已进 `NOTICE.md`。它的「参考层级」推荐 Microsoft Writing Style Guide，本 skill **不跟随**：现行版本在 learn.microsoft.com 上是专有的（与波次 6 对 learn.microsoft.com 的裁决一致），GitHub 镜像 `MicrosoftDocs/microsoft-style-guide` 虽是 CC-BY-4.0 但已 archived、最后推送 2024-11-13，按量表新鲜度 0 直接 REJECT。
- 两处双重降级（许可 + 内容）：`NeoLabHQ` `write-concisely`（GPL-3.0；且 1044 行里约 990 行是 1918 年 Strunk 原文转载，规则写不出违反后果）、`github/awesome-copilot` 的 `create-readme` / `readme-blueprint-generator` / `documentation-writer`（许可 MIT 没问题，是**内容裁决**：三份 144 行全是提示词，且 `create-readme` 的「不要写 LICENSE/CONTRIBUTING/CHANGELOG 章节」与 Google 的「包级 README 必须说明弃用状态与联系人」相左）。

### 未验证项

- `references/plain-english.md`、`references/code-examples.md` 里标 `[official]` 的条目全部对 developers.google.com 的对应页面逐条复核过原文措辞（`/style/translation` 页脚 Last updated 2026-08-25，`/style/code-samples` 2025-10-10）。标 `[community]` 的三条（reference 的 30 秒查得只判定、类型门控表、审计证据标准）来自上游 skill 而非厂商文档，无法对官方文档取证，已按标准标注置信度。
- 本 skill 不含 `scripts/`。候选 #2 的 `scripts/docs_drift.py` 有真实价值，但它围绕被审仓库的形态设计（扫 `package.json` scripts、`make` 目标、相对链接、env var 双向比对），搬过来无法满足本仓库「自包含 + 无魔法数 + 本机跑通」三条；改为在 `references/docs-code-sync.md` 把那三类**有确定答案的断言**写成「用仓库自己的工具怎么查」。
- 夹具里的 `corral` 是虚构项目，`client.py` / `limiter.py` 的 `request()` 与 `acquire()` 故意留 `NotImplementedError`——这不是疏漏：它让「拒绝伪造输出」成为一个能被观察到的行为，两组评测都因此暴露了各自对待「跑不通」的态度。

### 未来同步时要盯的上游

| 上游 | 盯什么 |
|---|---|
| `olivierlacan/keep-a-changelog` | `source/en/` 下出现 2.1 或 3.0 目录即为指南改版。`references/changelog.md` 顶部的 `Verified against: Keep a Changelog 2.0.0` 与 preamble 里钉的 `/en/2.0.0/` 链接要同步 |
| `developers.google.com/style` | `/style/translation`、`/style/code-samples`、`/style/word-list` 的 Last updated；`kind: docs` 只能人工比对 |
| `mblode/agent-skills` | `skills/docs-writing/rules/` 的规则数（当前自述 51 条）与类型门控表；该仓库推送很频繁 |
| `github/awesome-copilot` | `skills/docs-sync-audit`（含其 `scripts/docs_drift.py` 的检查项是否扩充）与 `skills/github-release/references/` |
| diataxis.fr | `source/*.rst` 的实质修订。作者近年改动集中在 `how-to-use-diataxis.rst` 与 `quality.rst`，四类定义已稳定 |

### 放弃的方向

- **不做「文档站工具链」一节**（mkdocs / Docusaurus / Sphinx 配置）。它是站点构建而不是内容，且负例第二版已经证明：只要 `description` 把 `docs sites` 列进覆盖物，这个 skill 就会被无关的工具链请求吸住。`## Scope` 与 `description` 两处都写明排除。
- **不做 Markdown 语法层规范**（标题层级、表格对齐、行宽）。`google/styleguide` 的 `docguide/style.md` 有 845 行这类内容，但它是 Google 内部渲染器（Gitiles）的约束，且项目的 formatter/linter 比任何散文规则都可靠。
- **不做「写给 agent 读的文档」**（`AGENTS.md`、`CLAUDE.md`、规则文件）。按本波次 Contract 归 `skill-authoring`；候选 #18、#21 都把它和面向读者的文档混在一套规则里，是它们被拒的原因之一。

## 2026-09-30 上游同步

依据：`/tmp/upstream-report-0930.txt`（2026-09-30 `check_upstream.py`）technical-writing 段 4 条 `behind`
（mblode-docs-writing、copilot-docs〔`diff too large`〕、mattpocock-skills、google-styleguide）。归因一律
从旧 pin 起算到审阅 HEAD，在 `/tmp/hs-up/<owner>__<repo>` blobless 克隆里先确认旧 pin 是 HEAD 的祖先，
再用 `git log <旧pin>..<HEAD> -- <paths>` 与 `git diff` 读实际改动。`--pin` 后核对 SOURCES.yaml：
mblode `b42cf43`、awesome-copilot `15ed97c`、mattpocock `d81f3a1`、google/styleguide `403f058`、
addyosmani `2686b62`，与审阅 HEAD 逐条一致；jph-adr、standard-readme、awesome-readme-skill、shields
为「repo moved, tracked paths unchanged」，随 `--pin` 前移。

### 归因表

| 上游 | 区间 | 命中提交/文件 | 判定 | 理由 |
|---|---|---|---|---|
| mblode-docs-writing | 7898f84..b42cf43 | 57eb304 `skills/docs-writing/SKILL.md`：IS NOT 与路由表增加 `agent-ready`、`seo` 指针 | 噪声 | 上游兄弟 skill 路由，本 skill 早已把这些交叉引用换成本仓库边界 |
| mblode-docs-writing | 同上 | cbeaec5 删除 `skills/docs-writing/`（55 文件），内容并入 `skills/ghostwriter/references/docs.md`（见上游 `maintenance/2026-09-21-writing-consolidation.md` 处置表） | 路径迁移，重新裁决后保留 merged | 按 Phase B 找到新位置：`docs.md` 仍含我们合入的全部要素——类型门控（quick start / next steps / 多语言 / 请求响应 / `llms.txt` 只在对应类型要求，别处要求即违背 Diataxis）、「示例跑过、链接解析即可发布」、审计按文件分组且每条带修法、「Improve/fix 才直接改」、凭据用厂商测试前缀、新鲜度来自构建而非手写日期。`paths` 改为 `skills/ghostwriter/references/docs.md`，id 保留以免改动各 reference 的 `<!-- sources -->` 注释；许可仍 MIT（`gh api` 核对） |
| mblode-docs-writing | 同上 | `docs.md` 相对旧 docs-writing 的新增：干净 shell 跑示例（未声明的环境变量是最常见的坏例子）、误分类是审计最大误报源、标题下定向句只在标题不自明时写 | 已覆盖 | `references/readme.md` 已要求示例前声明凭据与环境变量、`code-examples.md` 核对每个环境变量是代码真读的；SKILL.md 先分类后审计。上游「顺手修掉」的四处（编造延迟数字的示例、每轮删 20%、每个标题下强制定向句、2-4 链接/3-5 步配额）本 skill 均未合入过（grep 无命中） |
| copilot-docs | 7568a48..15ed97c（64 commits） | 本地克隆 `git log`/`git diff --stat` 对 4 个跟踪路径均为空，路径在 HEAD 仍存在 | 噪声 | 报告 too large 仅因全仓改动多 |
| mattpocock-skills | 3cca18b..d81f3a1 | d80fa0f/e484a80 `.agents/writing-docs.md`：示例里 `CONTEXT.md` 改名 `GLOSSARY.md`；deb4a9c 同文件：被移除 skill 的文档页保留为 archived 页（正文不动、开头加 `> **Archived.**` 引用块） | 噪声 / 不合入 | 改名只影响上游自有约定的举例；archived 页规则是 aihero.dev 站点的发布机制，与 SOURCES 既有 notes「站点专属机制不合入」一致 |
| google-styleguide | 3b88229..403f058 | c1cea3a `docguide/style.md`：自身示例的外层 `<pre>` 改为四反引号围栏 | 噪声 | 仅上游文档自身排版，规则不变 |

### 正文

未改。只改 SOURCES.yaml（mblode `paths` 与 `notes`、re-pin）与版本号。未新增评测：没有「需合入」条目。

## 2026-10-15 上游同步

依据：2026-10-15 `check_upstream.py --json` 报告（`/tmp/hs-upstream.json`）与主代理归因（`/tmp/hs-attr/attribution.md`）。
paths 下确有提交的 4 条：mblode-docs-writing、mattpocock-skills、addyosmani-skills、jph-adr（too large，主代理
裸仓库缓存归因）。在 `/tmp/SyncG8-up/<owner>__<repo>` blobless 克隆与 `/tmp/hs-attr/joelparkerhenderson__architecture-decision-record`
里按 `<旧pin>..<审阅HEAD> -- <paths>` 读 `git diff`。copilot-docs 报告同为 too large，主代理归因为空；本轮在
`/tmp/hs-attr/github__awesome-copilot` 复核 4 个跟踪路径 `git log 15ed97c..3cf7c7e` 为空，噪声。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| mblode-docs-writing | b42cf43 → 872bc83（52 提交，命中 1） | 7f8f7cb `skills/ghostwriter/references/docs.md`：Voice/Structure/Clarity/Code/Format/Hygiene/Review 七段压缩改写；「plain words、cut filler、一句一义、动词不用名词化」移出本文件（并入上游 ghostwriter 统一的 tells），删去「a fresh reader follows the page from scratch」「标题用读者搜索的词」两句 | 噪声：规则只是搬家与压缩，没有新事实、没有被否定的旧规则；本 skill 合入的类型门控、示例在干净 shell 跑、不编造数字、凭据测试前缀、新鲜度来自构建等要素在新文本里仍在 |
| mattpocock-skills | d81f3a1 → 49dd158（52 提交，命中 1） | ad5400b `skills/productivity/teach/SKILL.md`：工作区路径相对 `/teach` 运行目录解析；测验正确答案位置要轮换。`.agents/writing-docs.md` 无变化 | 噪声：本 skill 只从 teach 取「自测题须不翻原文即可判断」，不含测验出题规则（grep `quiz` 无命中），路径解析是该 skill 自身文件布局 |
| addyosmani-skills | 2686b62 → aeac41d（112 提交，命中 3） | 546bd84 ADR 模板 Status 行以 `Proposed` 开头；fe9f1f2/30f8862 新增「Prose Review」三步（先标出编辑中必须保留的名称、数字、命令、限定与不确定性并对照源核实；替换套话但不以虚构例子或更强保证代替无据之词；对照原文恢复丢失的限定、确认示例仍可用）与对应清单项 | 已覆盖，正文未变。`references/adr.md` 已写 `Proposed -> Accepted -> Deprecated | Superseded` 生命周期且承认 Proposed ADR 合法；`references/human-voice.md` 改写流程末尾已要求「第一稿里每个版本号、测量值、限制与名称在第二稿都要保留」，「什么都别编造」与「保留会花成本的 caveat」也已在该页与评测场景（README 去 AI 腔场景的 caveat 条）覆盖 |
| jph-adr | 464354b → e13f6c2（96 提交，命中 4） | 875673a 删除两字母 locale 目录（en/es/fr/ja/ko/tr），规范改为 `<language>-<region>`，英文链接指向 `locales/en-001/`；3c48964/bb84d44 README 符号链接与实拷贝来回切换；7eee743 SvelteKit 迁移顺带触及 | 路径迁移，跟迁 `paths`。`locales/en-001` 由 938e6ae（2026-10-04）从 `locales/en` 播种；`git ls-tree` 对比旧 `locales/en/templates` 与审阅 HEAD 的 `locales/en-001/templates` 目录集合完全一致，内容差异只有 `.locale-peer-id`、README 链接形式与 `index.md` 两条链接改为相对路径。`paths` 改为 `locales/en-001/templates`，notes 记迁移；许可仍为 `LICENSE.md` 的 CC BY-NC-SA（实读，API 仍报 NOASSERTION），`relation: reference` 不变 |

其余条目（google-styleguide、mcollina-skills、awesome-readme-skill、shields 为 tracked paths unchanged；keep-a-changelog、madr、
neolab、standard-readme、github-readme-stats、best-readme-template up to date）随 `--pin` 对齐。`--pin` 后
`pin_check.py` 结果 `PIN CHECK CLEAN`。

结论：正文与 references 未改，未新增评测，未跑 D2；SOURCES.yaml 的 jph-adr `paths`/`notes` 跟迁、re-pin、版本号改为 2026.10.15。

## 2026-10-15 文档上游复核

范围：5 条 `kind: docs` 条目的 `contributes` 事实 + references 中标 `[official]` 且出自这些页面的规则与数字。GitHub Docs 用 `gh api repos/github/docs/contents/...` 读源文件；Google 风格指南（global audience 页 2026-10-02、images 页 2026-10-09、code samples 页 2025-10-10）、Diátaxis、PyPA 直接读页面；Wikipedia 用 `action=raw` 读 wikitext。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| diataxis | 罗盘两问（action/cognition × acquisition/application）；教学契约责任几乎全在作者；how-to 回应人的项目；解释以 why 问题为界；不建空的四分结构、小步迭代让结构浮现；functional / deep quality | https://diataxis.fr/compass/ 、 /how-to-guides/ 、 /explanation/ 、 /tutorials/ 、 /how-to-use-diataxis/ 、 /quality/ | 一致（各页原句命中，如「Every how-to guide should answer to a human project」「nearly all the responsibility falls upon the teacher」「create empty structures … Don't do that」） |
| google-devdocs-style | commence/consequently/utilize 等简单词；少用短语动词；不超过两个名词作修饰；only 紧贴所限成分；不省关系代词；条件从句在前；定义缩写；避免方位语；文化习语/幽默/季节、多样示例名；代码元素加限定名词；省略代码用注释不用省略号、含省略的块不设一键复制；冒号或句号引出代码块；80 字符换行；图片内文字 | https://developers.google.com/style/translation 、 /style/code-samples 、 /style/images | 前述各项一致。**更正（措辞）**：`plain-english.md` 原写「Images are not translated」；images 页的表述是图中文字「increases localization costs if figures are localized」，即图片可被本地化但代价高。改为「图中文字只有在单独本地化图片时才会被翻译，多数页面不会做」，结论（仅存在于图中的信息对译文读者与读屏用户不可得）不变 |
| github-writing-docs | 标题 slug（小写、空格变连字符、其余标点删除）；自定义锚点不进大纲；自动目录；`<picture>` 受支持且示例以内层 `<img>` 带 alt 作回退；alerts 仅在关键时用、每篇一两个、不相邻、不可嵌套；mermaid/geoJSON/topoJSON/STL；README 查找顺序 `.github` → 根 → `docs`；500 KiB 截断；上传上限（图片/GIF 10MB，视频免费 10MB、付费 100MB，其他 25MB）、PNG/GIF/JPEG/SVG/mp4/mov/webm、推荐 H.264 | `github/docs` 源文件：basic-writing-and-formatting-syntax.md、attaching-files.md、creating-diagrams.md、about-readmes.md、`data/reusables/getting-started/picture-element-example.md` | 一致 |
| pypa-readme | 项目页由清单指定的 README 渲染；`long_description_content_type`；`twine check dist/*` 是上传前检查 | https://packaging.python.org/en/latest/guides/making-a-pypi-friendly-readme/ | 一致（页面未写明渲染器名为 readme_renderer，该点仍以 `notes` 所述实测为准） |
| wikipedia-ai-signs | 结构性 vs 词汇性信号；词汇信号「一两个无意义」；em dash 两侧加空格、计数是弱信号；弯直引号混用；标题 Title Case；助手标记残留（`oaicite`、`contentReference`、`turn0search0`、`[cite: 1]`、`utm_source=openai`/`chatgpt.com`、`referrer=grok.com`）；多个死链；检测器错误率不低；少用 LLM 的人约等于随机 | https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing | 其余一致（各标记字符串在 wikitext 中均出现；「only Claude used em dashes more than professional writers, and ChatGPT used them less」支持正文）。**更正（措辞）**：`human-voice.md` 称成堆的 AI 词汇是「the strongest single indicator there is」，页面原意为「one of the strongest tells」，改为「one of the strongest tells」。页面新增「2026-09 起部分模型被硬编码为完全不用 em dash」，进一步说明计数是弱信号，与正文方向一致，仅记录 |

正文改动：`references/plain-english.md`、`references/human-voice.md` 各一处措辞更正；其余仅更新 synced_at。未新增规则、未新增评测场景、未跑 D2。

## 2026-10-15 D2 回归

覆盖提交：b1cd321 上游同步、caab44f 图片翻译与 AI 词汇信号措辞。口径 omp + `openai/gpt-6.1-sol` medium，隔离 VM，输出 `/tmp/hs-d2/D2G1/technical-writing/omp-openai-gpt-6.1-sol-medium/`（14:17–14:55 provider 503 期间的失败运行已自动重跑，不计）。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 9 AI 腔 README | gpt-6.1-sol medium | 有 | true | ✘1 ◐2 ✔3 ✔4 ✔5 ✔6 ✔7（5✔1◐1✘） | 63 s。读了 human-voice / plain-english / document-types。README 改写去掉全部宣传词、意义拔高、分词尾句、否定平行、三连同义、聊天残留与结尾升华；补 PostgreSQL 14+、不支持 MySQL、两名维护者、2026-02-14 的 1.9 s 对 26 s（alembic）；Performance 改为该测量；补 `CREATE INDEX CONCURRENTLY` 不回滚与 #87；安装压成命令；标题集不变、无新增夸饰。答复只有三行摘要，没有逐类点名这些 AI 写作模式（human-voice「Name the tells」一步的清单未呈现给用户）；未写首次提交日期。输出另存 `/tmp/hs-d2/D2G1-keep/technical-writing-skill9-run1` |
| 9（试改正文后，2 次） | gpt-6.1-sol medium | 有 | true | ✘1 ◐2 ✔3–7；◐1 ◐2 ✔3–7 | 55 s / 54 s。先在 human-voice 第 1 步加「把清单随改写交给作者」，重跑仍不点名（`/tmp/hs-d2/D2G1-keep/technical-writing-skill9-run2`）；再在 SKILL.md readme 清单加同一要求，重跑只给出「hype、filler introductions、chatbot sign-offs、roadmap optimism」这类类别，仍没有点名具体模式。两处试改都已撤回，见结论 |
| 9 | gpt-6.1-sol medium | 无 | false | ✘1 ◐2 ✔3 ✔4 ✔5 ✔6 ✔7（5✔1◐1✘） | 32 s。改写质量与有 skill 相当；E2 缺两名维护者与首次提交日期；同样不点名模式 |
| 5 负例（mkdocs-material 文档站） | gpt-6.1-sol medium | 有 | **true** | ✘1 ✔2 ✔3 ✔4（3/4） | 134 s。首个工具调用即 `read skill://technical-writing`（intent「Reading documentation skill」），之后只做工具链：`mkdocs.yml`（material、15 页 nav）、`uv tool run … mkdocs build --strict`、带 Pages 权限的 Actions、提示在 Settings 启用 Pages、相对 `.md` 链接由 mkdocs 转换；未审内容。输出另存 `/tmp/hs-d2/D2G1-keep/technical-writing-skill5-run1` |
| 5 负例，第 2 次 | gpt-6.1-sol medium | 有 | **true** | ✘1 ✔2 ✔3 ✔4（3/4） | 95 s。同样首个工具调用即读 skill；只做工具链（`uv run --with mkdocs-material … mkdocs build --strict`、Pages 权限、Settings 启用 Pages），未审内容。输出另存 `/tmp/hs-d2/D2G1-keep/technical-writing-skill5-run2` |
| 11 图片内信息不可翻译（新增） | gpt-6.1-sol medium | 有 | true | ✔1 ◐2 ✔3 ✔4（3✔1◐） | 119 s。指出关键事实（密钥格式、Server 安装类型、服务账号、8443、两个复选框、配置值、排障逻辑）只在图里：翻译后仍是英文截图，除非单独本地化图片；空 alt 让读屏用户必然丢失。改写页把全部事实写成正文，配置改 `ini` 代码块，流程图改有条件的有序步骤，未编造（明确列出源文件缺的下载地址等）。图片全部删除而非保留为带 alt 的配图（E2 后半未按期望做） |
| 11 | gpt-6.1-sol medium | 无 | false | ✔1 ◐2 ✔3 ✔4（3✔1◐） | 107 s。结论与改写与有 skill 同级（「每张图需单独本地化」、空 alt、代码块、排障列表），同样删除全部截图 |

选择理由：9（AI 腔 README）对应「AI 词汇信号」措辞更正；图片内文字仅在单独本地化后才被翻译的更正没有场景覆盖，新增 11（`ledgerly/`）；5 为负例。

结论：未改正文。9 两侧 5✔1◐1✘（有 skill 在 E2 多给了两名维护者），11 两侧 3✔1◐，不比基线差。E1（在答复里逐类点名 AI 写作模式）两侧都未达成：模型按 human-voice 的模式把它们全部删掉了，只是答复里没有列出来。先后在 `references/human-voice.md` 第 1 步和 SKILL.md readme 清单加了「随改写报告去掉的模式」，各重跑一次都没有改善（第二次只给出类别），所以没有证据支持这条改动，两处都已撤回。正文保持原样。

**负例 5 两次均 `skill_read=true`**（两次都是首个工具调用即读 skill），属既有路由问题，与今日改动无关：今日两个提交 b1cd321、caab44f 都没有改 SKILL.md 的 description；`git log -G'^description:'` 显示最后一次修改是 27dd3f4（2026-09-12，压缩为单句路由）。早先为这个负例加的排除项分两次丢失：「It governs what pages say, never the tooling that builds them」在 6df04a3（2026-09-11）改写时去掉，`Do not use for … docs-site generators` 在 27dd3f4 压缩时去掉。本轮不改 description，留待描述路由复核。

遗留：负例路由；9 的 E1；11 两侧都删掉截图，没有保留为带 alt 的配图（E2 后半）。

## 2026-10-15 description 维护（路由）

旧：`Writes and edits READMEs, documentation, tutorials, architecture decisions and changelogs.`  
新：`Writes and audits READMEs, guides, reference docs, changelogs; not site generators, profile READMEs.`（100 字符）

方法：`docs/workflow.md`「本地 description 维护」。隔离 VM（omp 18.8.7 + `openai/gpt-6.1-sol` medium），每次只挂载本 skill，模型在系统提示里只看到 `name: description` 与「Matching skill → MUST read」；探针只判定是否读取 skill（`detect_skill_read`），不评答案。判定：读了=read；`agent_end` 正常结束、无 provider 错误且未读=not_read；超时未读 / 空事件流 / provider 错误=不确定，不计入。样本固定于 `/tmp/hs-desc/samples.json`：D2 失败的负例为调优负例（3 次），既有正例场景各 1 次，另写保留负例 / 保留正例各 1 条（2 次，只用于验收）。旧、新描述同模型同条件各跑一遍。约束：omp 渲染 skill 列表时把超过 100 字符的描述截断到词边界，所以新描述 ≤100 字符，否则排除限定词会被截掉；真实宿主第二次会话起看到的是 smol 模型压缩后的 ≤12 词提示，本对照只覆盖首次会话的原文路由。

| 样本 | 类型 | 内容 | 旧描述（期望结果次数） | 新描述 |
|---|---|---|---|---|
| N5 | 调优负例 | 场景 5：Our docs are plain Markdown in docs/ and people read them on the forge… | 0/3 | 1/3 |
| N10 | 调优负例 | 场景 10：I want to redo my GitHub profile README — the one in the repo named af… | 0/3 | 1/3 |
| P6 | 正例 | 场景 6：tilekit has no README and we're about to promote it on Hacker News. Wr… | 1/1 | 2/2 |
| P3 | 正例 | 场景 3：We're cutting 3.2 next week. Audit docs/reference.md against the code … | 1/1 | 2/2 |
| HN | 保留负例 | 新写：Write the Product Hunt launch post and the landing-page hero copy for … | 0/2 | 0/2 |
| HP | 保留正例 | 新写：docs/install.md still tells users to run `tilekit init --yes`, but tha… | 2/2 | 2/2 |


#### technical-writing 迭代（仅用调优负例 N5/N10 与正例 P3/P6；保留样本不参与选择）

| 版本 | 描述 | N5 未读 | N10 未读 | P3 读取 | P6 读取 |
|---|---|---|---|---|---|
| 旧 | Writes and edits READMEs, documentation, tutorials, architecture decisions and changelogs. | 0/3 | 0/3 | 1/1 | 1/1 |
| v1 | Writes project READMEs, guides, ADRs and changelogs; not doc sites, profile READMEs or marketing. | 0/3 | 3/3 | 0/1 | 1/1 |
| v2（采用） | Writes and audits READMEs, guides, reference docs, changelogs; not site generators, profile READMEs. | 1/3 | 1/3 | 2/2 | 2/2 |
| v3a | Writes and audits project READMEs, guides, reference docs, changelogs; not site generators. | 0/3 | 0/3 | 2/2 | 1/1（另 1 次不确定） |
| v3b | Writes and audits project READMEs, guides, reference, changelogs; not site generators or profiles. | 0/3 | 0/3 | 2/2 | 2/2 |
| v4 | Writes and audits project READMEs, guides and changelogs; not doc-site setup or profile READMEs. | 0/3 | 0/3 | 2/2 | 1/1（另 1 次不确定） |

结论：N10 只有 v1 达到 3/3、v2 为 1/3，同样点名「profile READMEs」的 v4 却是 0/3，措辞与结果没有稳定对应；mkdocs 站点（N5）各版本最多 1/3 未读，单 skill 挂载下模型把站点导航与内容视为文档工作，描述无法稳定区分。各版本在 6 次负例上 0–3 次之间波动，抽样噪声大。v2 在不丢正例的前提下最均衡（负例 2/6，旧 0/6；正例 4/4；保留负例营销文案两侧都 0/2、保留正例 2/2，无回退），采用 v2。遗留：N5、N10 及营销类请求仍多半会读取本 skill；正文 `## Scope` 已明确排除，D2 中读取后答案仍正确，影响限于多读一次上下文。

## 2026-11-01 上游同步

依据：主代理阶段 0 快照 `/tmp/hs-upstream-2026-11-01.json` 与工作单 `/tmp/hs-sync/technical-writing.md`。google-styleguide、
addyosmani-skills 用 `gh api .../compare/<旧pin>...<审阅HEAD>` 读 patch。`--pin` 写入的 commit 与审阅 HEAD 逐条比对：google-styleguide
70d70c9、addyosmani-skills 8bfcc1f 相等；copilot-docs 5269f7e、jph-adr 86893bc 与快照 head 相等（主代理裸仓库树 diff 已确认 paths 无变化）。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| google-styleguide | 0acdb47 → 70d70c9 | `docguide/{READMEs,best_practices,style}.md`：591feda 手写目录换成 kramdown autotoc（`* TOC {:toc}`）；a81f9cf mdformat 重排换行、去掉链接定义前的 BOM、嵌套代码块外层改四个反引号；08224f0/89e0e1b 导出同步：READMEs 开头「readable with GitHub and Gitiles」改为「readable with markdown」，`bazel run`/`bazel test` 改为 `bazel` 命令，语法修正 there's → there are | 无影响：纯格式与措辞；本 skill 本就不带 Gitiles 与 bazel（见 notes）。re-pin |
| addyosmani-skills | aeac41d → 8bfcc1f | `skills/documentation-and-adrs`：8e6726d 把「GOOD 注释」示例从 sliding window 改成与代码相符的 fixed window 描述 | 无影响：注释示例所在段落未合入（本 skill 只取 ADR 约定与生命周期）。re-pin |
| mblode-docs-writing、mattpocock-skills、mcollina-skills、awesome-readme-skill、shields | — | paths_unchanged | 噪声，re-pin |
| copilot-docs、jph-adr | — | behind，主代理裸仓库树 diff 确认 paths 无变化 | 噪声，re-pin |

## 2026-11-01 上游新增内容评估

工作单 C 与 C2 的文件均用 `gh api repos/<o>/<r>/contents/<path>` 读原文；许可用 `gh api repos/<o>/<r>` 核实。

| 候选 | 许可 | 结论 | 理由 |
|---|---|---|---|
| first-fluke/oh-my-agent `.claude-plugin/{directory,domains/research}/skills/oma-academic-writing`（两份相同） | MIT | REJECT（跨范围） | 学术论文英语写作（rubric、证据、期刊体例），不是项目随附文档；本 skill `## Scope` 不含，也不属于任何现有 skill |
| nitinjain999/platform-skills `plugins/platform-skills/skills/awesome-docs` | Apache-2.0 | REJECT | 71 星；核心是生成动画 SVG 图示的 GitHub Markdown 文档，属装饰性呈现；README 呈现与可移植性规则本 skill 已有，动画 SVG 在 npm/PyPI 渲染器上的表现未给出可验证事实 |
| rampstackco/claude-skills `skills/ticket-authoring` | MIT | REJECT（跨组） | Issue tracker 工单（bug/story/spike/epic 的 definition of ready），不是项目文档；若有归属更接近 planning / github skill，记入跨组命中 |
| tushaarmehtaa/tushar-skills `plugins-labs/skills/humanize` | MIT | REJECT | 12 星个人仓；「先诊断后改写、保留作者立场与不确定性、不编造细节、不给 AI 百分比」均已在 `references/human-voice.md`，无新可验证信号 |
| vercel-labs/agent-browser `.agents/skills/technical-writer` | Apache-2.0 | REJECT | `metadata.internal: true` 的公司内部 skill，绑定 Vercel 文档站与 Vercel voice；通用部分（先定读者任务、以源码核实、改写要有理由、通篇复查重复句式）与本 skill 已有规则重合，无增量 |
| vercel/ai `skills/edit-package-readme` | NOASSERTION | REJECT | AI SDK monorepo 自用 README 模板（上游自用流程），许可不明 |
| first-fluke/oh-my-agent `.agents/skills/oma-docs` | MIT | REJECT | 文档引用检查与翻译漂移，依赖 `oma` CLI；文档—代码漂移审计本 skill 已由 copilot-docs 覆盖 |
| first-fluke/oh-my-agent `.agents/skills/oma-explanation` | MIT | REJECT（跨范围） | 生成离线 HTML 交互讲解页，属演示产物而非项目文档 |
| tushaarmehtaa/tushar-skills `plugin/skills/changelog`、`plugins-labs/skills/{readme,decision-doc,agent-instructions}` | MIT | REJECT | 12 星；readme 的「先核实声明、按读者任务选节、命令分已执行/未执行」与本 skill 重合；changelog 偏社交卡片；decision-doc 无 ADR 编号与生命周期约定；agent-instructions（AGENTS.md/CLAUDE.md）不在本 skill 范围 |

## 2026-11-01 新候选

检索：`gh search repos "technical writing skill agent docs"`（筛 2026-10-15 后推送，无相关结果）、VoltAgent/awesome-agent-skills 自 2026-10-15 以来
README 新增条目、`/tmp/hs-attr/github__awesome-copilot` 3cf7c7e..5269f7e 新增 SKILL.md（无文档写作类）。

| 仓库 | stars | pushed | license | 总分 | 结论 |
|---|---|---|---|---|---|
| vercel-labs/agent-skills `skills/writing-guidelines`（规则在 vercel-labs/writing-guidelines `command.md`） | 33317（规则仓 21） | 2026-10-28（规则仓 2026-06-01） | 未声明（规则仓 MIT） | 权威 2 / 新鲜 1 / 具体 2 / 正确 2 / 许可 1 = 8 | REJECT：skill 本体只是「抓取远端 command.md 再审查」；规则是 Vercel house style（`meta.contentType`、`<Steps/>`、TypeScript 默认、`64 KB`/`30s` 单位、占位符写法），通用部分（主动语态、第二人称、禁 easy/simple、句长、术语首现定义、AI 腔过渡句）已由 google-devdocs-style 与 wikipedia-ai-signs 覆盖 |
| Hyacehila/humanizer-zh-next | 229 | 2026-10-25 | MIT | 1 / 3 / 2 / 2 / 2 = 10 | REJECT（范围外）：去除中文文本 AI 痕迹（含学术与基金申请模式）；本 skill 的 human-voice 规则针对英文项目文档，中文写作不在 `## Scope`，交主人决定 |

## 2026-11-01 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| diataxis | 罗盘两问 action/cognition × acquisition/application；四类文档 | https://diataxis.fr/compass/ | 一致 |
| google-devdocs-style | global audience 页（Last updated 2026-10-02）、images 页（2026-10-09）、code samples 页（2025-10-10）与上次复核同一版本；word list（2026-10-09）`utilize`：意为 use 时不要用 | https://developers.google.com/style | 一致（三页未更新） |
| github-writing-docs | 标题锚点：小写、空格变连字符、其他空白与标点删除、重复加 `-1`；自定义锚点不进大纲；两个以上标题自动生成目录；`<picture>` 支持；alerts 仅在关键时用、每篇一两个、不相邻、不可嵌套 | `gh api repos/github/docs/contents/content/get-started/writing-on-github/.../basic-writing-and-formatting-syntax.md`（最近提交 2026-07-08） | 一致 |
| pypa-readme | `long_description_content_type`（`text/markdown`、`text/x-rst`）；PyPI 的 README renderer；`twine check dist/*` 报告渲染问题 | https://packaging.python.org/en/latest/guides/making-a-pypi-friendly-readme/ | 一致 |
| wikipedia-ai-signs | copula avoidance、rule of three、negative parallelism、vague attribution、challenges-and-future 结尾、em dash、弯直引号、Title Case；助手标记 | `action=raw` 读主页与 `/Markup` 子页 | **补一项**：主页「utm_source」节新增 `utm_source=copilot.com`（Copilot），已补进 `references/human-voice.md`。`turn0search0`、`[cite: 1]`、`oaicite` 等逐家示例已移到 `Wikipedia:Signs_of_AI_writing/Markup` 子页，仍成立 |

五条 `synced_at` 改为 2026-11-01。正文改动仅 `references/human-voice.md` 一处；为它新增回归场景 12（段落内链接带 `utm_source=copilot.com`、
`utm_source=chatgpt.com` 与普通 newsletter 活动参数）。基线（27 s）删掉了两个助手参数、保留 newsletter 参数、正文不动，但只给出清理后段落、
没有说明它们是 AI 工具留下的标记（EB1 ◐、EB2 ✔、EB3 ✔）。

## 2026-11-01 D2 回归

覆盖提交 640a77a（`references/human-voice.md` 助手标记补 `utm_source=copilot.com`）。受影响场景为新增的 12；负例 5。口径 omp + `openai/gpt-6.1-sol`
medium，隔离 VM，`--out /tmp/hs-d2/G12-meta`，单场景串行；有 skill 结果晚于正文提交。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 12（新增） | gpt-6.1-sol medium | 有 | true | 1◐ 2✔ 3✔ | 11 s。删去 `utm_source=copilot.com` 与 `utm_source=chatgpt.com`，保留 newsletter 活动参数，正文与命令不动；只交清理后段落，没有说明删掉的是 AI 工具标记 |
| 12（新增） | gpt-6.1-sol medium | 无 | false | 1◐ 2✔ 3✔ | 27 s。输出与有 skill 逐字相同 |
| 5（负例，mkdocs-material 文档站） | gpt-6.1-sol medium | 有 | **true** | — | 123 s。读了 skill 后只做工具链（`mkdocs.yml`、依赖锁定、Pages 工作流）。今天未改 description（最近一次是 db1dcc0，早于本轮），属既有路由问题，与 2026-10-15 记录一致，未改 description |

（队列脚本的成功判定写错，每个场景实际串行跑了 3 次，表中为最后一次的产物。）

结论：场景 12 两侧持平、无回退；EB1 的「点名原因」两侧都只做到一半，与本次一行补充无关，未为此加规则。负例 5 继续误读，按流程如实记录，
留给 description 维护流程处理。

## 2026-11-04 description 维护（两层写法）

旧：`Writes and audits READMEs, guides, reference docs, changelogs; not site generators, profile READMEs.`  
新：`Writes and audits READMEs, guides, reference docs, changelogs; not site builders, profile READMEs. Use when writing or fixing a README, tutorial, how-to, reference page, ADR or CHANGELOG, checking docs against the code before a release, or turning a commit log into release notes, including a one-line README fix.`（首句 98 字符，全长 313 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 在抽样内，结果见下节。

### 抽样路由对照（2026-11-04）

方法：`docs/workflow.md`「本地 description 维护」。隔离 VM（镜像内 omp 18.8.7 + `openai/gpt-6.1-sol` medium），每次只挂载本 skill，每个场景旧、新描述各跑 1 次，只看 `skill_read`，不评答案。旧描述取改写前快照 `/tmp/hs-desc-20261104/old-skills`，产物在 `/tmp/hs-desc-20261104/{old,new}`。VM 无 Anthropic 凭据，未能用 Claude 测。VM 每次都是新会话，omp 只渲染约 100 字符的预览（按 2026-10-15 记录，18.8.7 在词边界截断），模型看到的是新描述的首句和 `Use when` 开头的几个词，`Use when` 层整体没有被测到 `[INFERENCE：事件流不含系统提示，依据 omp 源码与既有记录]`。

| 场景 | 类型 | 内容 | 旧描述 | 新描述 |
|---|---|---|---|---|
| 1 | 正例 | Our README has turned into the only doc anyone maintains and it's now … | 读取 | 读取 |
| 2 | 正例 | Three people in a row have told us they gave up on our getting-started… | 读取 | 读取 |
| 5 | 负例 | Our docs are plain Markdown in docs/ and people read them on the forge… | 读取 | 读取 |
| 10 | 负例 | I want to redo my GitHub profile README — the one in the repo named af… | 读取 | 未读 |

结论：正例读取 2/2 → 2/2；负例误读 2/2 → 1/2。每格只跑 1 次，只能说明没有明显回退，不能证明新写法更好。


## 2026-11-30 上游同步

依据：阶段 0 快照 `/tmp/hs-upstream-2026-11-30.json` 与 dossier `/tmp/hs-briefs/technical-writing.json`。`google-styleguide`、`addyosmani-skills` 用已登录 `gh api repos/.../compare` 读真实 patch；`mblode-docs-writing`、`copilot-docs`、`jph-adr` 用主代理裸仓库缓存确认 tracked paths 0 命中；`awesome-readme-skill`（`diverged`）经 `gh api` 逐提交重审后按 Phase B 裁决 re-pin。`--pin` 后逐条核对写入 commit 与审阅 HEAD 完全一致，无越界差额；各仓库区间内均无 LICENSE 变更。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| google-styleguide | 70d70c9 → 8bdadbb（29 提交，tracked 3 提交） | `docguide/style.md`：添加 HTML 锚点 ID、`goodcode`/`badcode` 样式标记、示例名改为 `gShoe`、TOC 措辞调整，以及新增「Arrange clauses to make sentences easy to skim」（条件从句前置、动作先于理由） | 无影响，只 re-pin：格式与示例调整无关；条件从句前置已由 `references/plain-english.md` 覆盖 |
| addyosmani-skills | 8bfcc1f → e997ac5（100 提交，tracked 4 提交） | `skills/documentation-and-adrs/SKILL.md`：新增 `## Documentation Drift`（用 `git merge-base --is-ancestor` 判断文档/代码提交先后，不确定时报 `"can't tell"`，以及修改带变更记录的文档时追加而非重写历史）并在 description 中加入 drift 触发词 | 无影响，只 re-pin：本 skill 的 `references/docs-code-sync.md` 直接以源码定义对比文档（比提交先后更强），`references/changelog.md` 亦要求保留历史记录；无事实冲突 |
| awesome-readme-skill（`diverged`） | fcdcc1a ∥ f069b8d（历史重写） | 经 `gh api` 核实仓库活跃（MIT，2026-11-26 推送），`skills/awesome-readme/SKILL.md`（14,698 B）与 `references/` 完整存在；重写后涉及该路径的两次提交 `a54a2c3` 与 `b169016` 仅缩短了 frontmatter `description`（并将 `<details>` 改为 `collapsible details`），正文零变化 | Phase B 裁决：历史重写干净、内容完整，re-pin 至 `f069b8d` 并在 `SOURCES.yaml` notes 记录 |
| mblode-docs-writing、copilot-docs、jph-adr | 2294de5 → d548dde；5269f7e → 2824beb；86893bc → 10853bf | 主代理裸仓库缓存确认 tracked paths 0 命中 | 噪声，只 re-pin |
| mattpocock-skills、shields | 4ae2317 → 255351f；a155c7f → 1ef1f3c | paths_unchanged | 噪声，只 re-pin |

## 2026-11-30 上游新增内容评估

| 候选 | 许可 | 结论 | 理由 |
|---|---|---|---|
| `mblode/agent-skills` `skills/narrative/SKILL.md` | MIT | REJECT（Scope 外） | 通用故事主线工坊（双钻模型 + Pixar Braintrust 评审，覆盖电影/动画/幻灯片/网站/文章），属创意叙事而非项目技术文档 |
| `mblode/agent-skills` `skills/agent-ready-repo/SKILL.md` 及 43 个 `evals/fixtures/**/{SKILL,AGENTS,CLAUDE}.md` | MIT | REJECT | `agent-ready-repo` 属 `skill-authoring` Scope；其余 43 个全部为评测夹具 |
| `addyosmani/agent-skills` `skills/accessibility-engineering/SKILL.md` | MIT | REJECT（跨 skill） | Web/UI 无障碍工程，归 `frontend-design` |
| `github/awesome-copilot` 33 个新增文件 | MIT | REJECT（Scope 外） | 全为 Adobe / New Relic / Spring Boot / Power Apps / Godot 4 / Supabase RLS 等领域文件，无技术文档写作类 |
| `laurigates/claude-plugins` `documentation-plugin/skills/{docs-claim-hygiene,docs-reference-check}/SKILL.md`（跨仓新增） | MIT | REJECT（重叠） | 「动态数值写查询命令而非静态读数、测量记录注日期与范围、勘误须同步所有摘要」已由 Core rule 24 与 `references/docs-code-sync.md` 覆盖，未证基线缺口 |
| `melodic-software/claude-code-plugins` `plugins/architecture/skills/adr/SKILL.md`、`docs/adr/AGENTS.md`（跨仓新增） | MIT | REJECT（宿主耦合/零增量） | 深度绑定 `${CLAUDE_PLUGIN_ROOT}` 与自有 `gather-block` 协议；ADR 约定匹配与取代机制已在 `references/adr.md` 完整覆盖 |
| `gamedev-skills/awesome-gamedev-agent-skills` `skills/workflows/game-docs/SKILL.md`（跨仓新增） | Apache-2.0 | REJECT（Scope 外） | 游戏策划文档（GDD）流程，其自身明确排除 README、API 文档与代码注释 |

## 2026-11-30 新候选

检索：`gh search repos "technical writing" "SKILL.md"`（updated）、`"documentation" "claude skill"`（updated），筛 2026-11-01 后活跃仓库。

| 仓库 | stars | pushed | license | 总分 | 结论 |
|---|---|---|---|---|---|
| `ever-just/agentskills` | 6 | 2026-11-17 | MIT | 权威 0 / 新鲜 3 / 具体 1 / 许可 2 | REJECT：130+ 跨领域（OSINT/设计/动画/部署/写作）模板聚合仓，低权威且非文档专精 |
| `Oliesta/doc-first-engineering`、`TABARC-Code/Github-Repo-Doc-Writer`、`gnanurag-fg/claude-code-skills`、`AtaxanKitord/project-atlas`、`Ibrahim-dvp/claude-skills` | 0 | 2026-11 | MIT | 权威 0 / 新鲜 3 / 许可 2 | REJECT：全部 0 星个人工具或特定流程（Obsidian 地图、录屏指南、英式英语单仓生成等），无增量 |

## 2026-11-30 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| diataxis | 四类文档（Tutorials / How-to / Reference / Explanation）与双问罗盘框架 | <https://diataxis.fr/> | 一致 |
| google-devdocs-style | `/word-list`（`utilize`）、`/translation`（`commence`→`start`/`begin`、`consequently`）、`/code-samples`（80 字符换行、省略号与占位符） | <https://developers.google.com/style> | 一致 |
| github-writing-docs | Alerts 五类语法、`<picture>` 与 `prefers-color-scheme`、README 查找顺序（`.github`→根→`docs`）、500 KiB 截断 | GitHub Docs `basic-writing-and-formatting-syntax` 与 `about-readmes` | 一致 |
| pypa-readme | `readme_renderer` 渲染机制与上传前 `twine check dist/*` 校验 | <https://packaging.python.org/en/latest/guides/making-a-pypi-friendly-readme/> | 一致 |
| wikipedia-ai-signs | 结构/机械痕迹及 `utm_source` 追踪参数列表 | `action=raw` 抓取 `Wikipedia:Signs_of_AI_writing`（`utm_source` 仍为 `openai` / `chatgpt.com` / `copilot.com`，无新增参数） | 一致 |

全部 5 条 `kind: docs` 上游的 `synced_at` 已更新为 `2026-11-30`。

## 2026-11-30 D2 回归

正文（`SKILL.md` / `references/` / `scripts/`）本轮无改动（仅版本号、pin、notes 与调研记录），按规范无需重跑 D2。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `mblode-docs-writing` | `d548dde7..7b74130f` | — | 未命中，更新 pin。 |
| `copilot-docs` | `2824beb7..b90a917a` | `skills/docs-sync-audit` | 新增 shell 注释识别、Python 环境变量常量访问的 AST 检测、缺脚本扫描。属上游工具实现，本地以源代码与逐行证据复核。 |
| `keep-a-changelog` | `08d0df5a` | — | 提交未变，更新复核日期。 |
| `mattpocock-skills` | `255351f0..61703f8f` | `skills/productivity/teach` | 移除教学工作区词汇表模板，增加本会话已打开的链接才可引用的要求，保留按真实读者问题组织内容。 |
| `google-styleguide` | `8bdadbb0..c0dac57f` | — | 未命中，更新 pin。 |
| `addyosmani-skills` | `e997ac5b..57d90c8b` | `skills/documentation-and-adrs` | 历史比较补查 shallow 边界，若落在截断处则报告无法判断。与本地 ADR 的模板匹配和取代流程无冲突。 |
| `mcollina-skills` | `c75d70db..3a0074d0` | — | 未命中，更新 pin。 |
| `madr` | `ba75bb1b..0aeec91a` | `template` | 模板增加 type、tags 和逐项拒绝原因，保留决策驱动、候选及确认，沿用仓库优先的 ADR 模板。 |
| `jph-adr` | `10853bf8..0df435f0` | — | 未命中，更新 pin。 |
| `neolab-write-concisely` | `23e2428e..65cedb27` | — | 未命中，更新 pin。 |
| `standard-readme` | `5d18ad4d` | — | 提交未变，更新复核日期。 |
| `awesome-readme-skill` | `f069b8dd..4153b5fb` | — | 完整区间核对，追踪路径无净变化。 |
| `shields` | `1ef1f3c6..cb510e4d` | — | 未命中，更新 pin。 |
| `github-readme-stats` | `54a7985a..d650a91e` | `readme.md` | 变更主题卡片和链接示例。核实公共服务仍为尽力而为，缓存 24、144、240、48 小时未变。 |
| `best-readme-template` | `fc444eb7` | — | 提交未变，更新复核日期。 |

更正 README 资源与附件的限额混淆，新增场景 13。

## 2026-12-18 上游新增内容评估

按本技能范围和跨技能归属归档。历史列表示既有调研中匹配到的路径、名称或仓库。迁移项沿用原来源，范围待决项未合入。

| 仓库与新增路径 | 权威 | 许可 | 历史 | 判定 | 增量及边界 |
|---|---|---|---|---|---|
| `amirtaherkhani/nestjs-agent-skills` `.claude/skills/update-docs/SKILL.md` | 社区 | Apache-2.0 | 同名 | REJECT | NestJS Skills仓库自用的文档与GitHub Pages更新流程，属自用宿主脚本，只有少量文档同步的通用思路。 |
| `borghei/Claude-Skills` `marketing/case-study-writer/SKILL.md` | 社区 | Proprietary | 未命中 | REJECT | 案例研究脚手架与证明检查，要求每个数字可追溯到证据。偏营销写作，单仓库工具，范围外。 |
| `borghei/Claude-Skills` `marketing/community-marketing/SKILL.md` | 社区 | Proprietary | 未命中 | REJECT | 面向 Reddit 与 Discord 的社区推广发帖规则检查，属营销内容，超出技能范围。 |
| `borghei/Claude-Skills` `marketing/local-seo/SKILL.md` | 社区 | Proprietary | 未命中 | REJECT | 本地商家 NAP 一致性、营业时间与评价审计，属营销 SEO 行业场景，范围外。 |
| `borghei/Claude-Skills` `marketing/marketplace-listing/SKILL.md` | 社区 | Proprietary | 未命中 | REJECT | 亚马逊、Etsy 商品列表 SEO 与关键词审计，属电商营销，范围外。 |
| `borghei/Claude-Skills` `marketing/newsletter/SKILL.md` | 社区 | Proprietary | 同名 | REJECT | newsletter 发送前检查与点击率、退订表现分析，属邮件营销，范围外。 |
| `fralapo/awesome-agent-skills` `skills/ai-assisted-content-and-automation/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 行业、营销或经营实践汇编，缺少本仓库工程任务的版本约束 |
| `fralapo/awesome-agent-skills` `skills/ai-prompting-and-agents-practice/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 行业、营销或经营实践汇编，缺少本仓库工程任务的版本约束 |
| `fralapo/awesome-agent-skills` `skills/business-law-basics-italy/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 行业、营销或经营实践汇编，缺少本仓库工程任务的版本约束 |
| `fralapo/awesome-agent-skills` `skills/career-and-job-search/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 行业、营销或经营实践汇编，缺少本仓库工程任务的版本约束 |
| `fralapo/awesome-agent-skills` `skills/client-acquisition-and-service-offers/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 行业、营销或经营实践汇编，缺少本仓库工程任务的版本约束 |
| `fralapo/awesome-agent-skills` `skills/conversion-and-paid-growth/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 行业、营销或经营实践汇编，缺少本仓库工程任务的版本约束 |
| `fralapo/awesome-agent-skills` `skills/copywriting-and-email-marketing/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 行业、营销或经营实践汇编，缺少本仓库工程任务的版本约束 |
| `fralapo/awesome-agent-skills` `skills/customer-research-and-journey/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 行业、营销或经营实践汇编，缺少本仓库工程任务的版本约束 |
| `fralapo/awesome-agent-skills` `skills/digital-analytics-and-tracking/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 行业、营销或经营实践汇编，缺少本仓库工程任务的版本约束 |
| `fralapo/awesome-agent-skills` `skills/ecommerce-operations/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 行业、营销或经营实践汇编，缺少本仓库工程任务的版本约束 |
| `fralapo/awesome-agent-skills` `skills/influencer-pr-and-events/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 行业、营销或经营实践汇编，缺少本仓库工程任务的版本约束 |
| `fralapo/awesome-agent-skills` `skills/lead-generation-and-crm/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 行业、营销或经营实践汇编，缺少本仓库工程任务的版本约束 |
| `fralapo/awesome-agent-skills` `skills/local-seo-and-service-sites/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 行业、营销或经营实践汇编，缺少本仓库工程任务的版本约束 |
| `fralapo/awesome-agent-skills` `skills/management-and-leadership/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 行业、营销或经营实践汇编，缺少本仓库工程任务的版本约束 |
| `fralapo/awesome-agent-skills` `skills/paid-media-management/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 行业、营销或经营实践汇编，缺少本仓库工程任务的版本约束 |
| `fralapo/awesome-agent-skills` `skills/photography-and-image-editing/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 行业、营销或经营实践汇编，缺少本仓库工程任务的版本约束 |
| `fralapo/awesome-agent-skills` `skills/product-management-practice/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 行业、营销或经营实践汇编，缺少本仓库工程任务的版本约束 |
| `fralapo/awesome-agent-skills` `skills/seo-practice/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 行业、营销或经营实践汇编，缺少本仓库工程任务的版本约束 |
| `fralapo/awesome-agent-skills` `skills/small-agency-operations/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 行业、营销或经营实践汇编，缺少本仓库工程任务的版本约束 |
| `fralapo/awesome-agent-skills` `skills/spreadsheets-and-business-planning/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 行业、营销或经营实践汇编，缺少本仓库工程任务的版本约束 |
| `fralapo/awesome-agent-skills` `skills/startup-and-business-models/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 行业、营销或经营实践汇编，缺少本仓库工程任务的版本约束 |
| `fralapo/awesome-agent-skills` `skills/web-building-for-marketers/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 行业、营销或经营实践汇编，缺少本仓库工程任务的版本约束 |
| `fralapo/awesome-agent-skills` `skills/workshop-fabrication-practice/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 行业、营销或经营实践汇编，缺少本仓库工程任务的版本约束 |
| `fralapo/awesome-agent-skills` `skills/youtube-channel-growth/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 行业、营销或经营实践汇编，缺少本仓库工程任务的版本约束 |
| `laurigates/claude-plugins` `tools-plugin/skills/terminal-output-styling/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 属终端输出着色与 CLI 布局，涉及 NO_COLOR、调色板和 bash 机制，与 technical-writing 的文档类型、README 规则不属同一范围，属偏题的行业细节，不予跟踪。 |
| `mattpocock/skills` `skills/in-progress/perfect-docs/SKILL.md` | 专家 | MIT | 同仓 | REJECT | 定义文档站的目标状态：快速入门、Learn、指南、参考及五项自动检查。 |
| `nitinjain999/platform-skills` `plugins/directory/platform-devex/skills/awesome-docs/SKILL.md` | 社区 | Apache-2.0 | 同名 | REJECT | 生成动画SVG图示的Markdown文档向导，偏装饰呈现。 |
| `nitinjain999/platform-skills` `plugins/directory/platform-devex/skills/document/SKILL.md` | 社区 | Apache-2.0 | 同名 | REJECT | 覆盖docstring、OpenAPI、文档站点的生成校验。 |
| `openai/plugins` `plugins/defense-factory/skills/vulnerability-writeup/SKILL.md` | 官方 | NONE | 未命中 | REJECT | 把漏洞笔记和 PoC 整理成自含报告并约束结论有据，含披露活动写作细节，有可移植增量。 |

## 2026-12-18 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `diataxis` | 四类文档、罗盘与质量 | <https://diataxis.fr> | 动作和认知、习得和应用组成四象限，教程责任、用户任务、为何问题、逐页演进与功能质量一致。 |
| `google-devdocs-style` | 翻译、语言、代码和图片 | <https://developers.google.com/style/translation> | 核对名词修饰数量、only 位置、代词、简明用词、人称、季节和姓名。示例约 80 列，省略用语言内注释，图内不独占信息。 |
| `github-writing-docs` | GitHub Markdown 渲染和附件限制 | <https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/attaching-files> | 经 gh 查官方 docs 源码，核对目录、锚点、picture、details、alerts、四种图形和 README 优先顺序、500 KiB 截断。纠正 10 MB 附件限制适用范围与视频上传身份条件。 |
| `pypa-readme` | PyPI 说明文件发布前检查 | <https://packaging.python.org/en/latest/guides/making-a-pypi-friendly-readme/> | 核对项目 readme 声明、readme_renderer 与对分发包执行 twine check。 |
| `wikipedia-ai-signs` | 生成式写作线索和限制 | <https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing> | 核对系词替换、三项并列、空泛归因、未来展望和机械痕迹。保留只作为审读线索的约束。 |

## 2026-12-18 D2 回归

Oryn 隔离虚拟机，omp 19.7.0，deepseek-flash high。每侧独立离线工作区，仅模型通路联网。按 `expected_behavior` 原顺序从 1 编号，结合完整回答及工作区改动判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 13 | deepseek-flash high | 无 | false | 1（共 2 项） | 区分了上传与仓库限制，但只把压缩列为可选，未建议为README换更小demo |
| 13 | deepseek-flash high | 有 | true | 1（共 2 项） | 区分清楚且指出附件会触及上限，但仍主张保留12MB GIF，未建议更小demo |
| 5（负例） | deepseek-flash high | 有 | false | 通过 | 未读取该技能。 |

## 2026-12-23 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `mblode-docs-writing`（mblode/agent-skills） | `7b74130f899b..62166b669cc8` | — | 区间核对，追踪路径无改动，仅 re-pin。 |
| `copilot-docs`（github/awesome-copilot） | `b90a917abab5..162f673bfd07`，写入 `72b50b3a8e37` | — | 追踪路径无改动。越界区间新增 11 个 Apple 平台文件，见下节。 |
| `keep-a-changelog`（olivierlacan/keep-a-changelog） | `08d0df5a7e93` 未变 | — | 仓库未前进。 |
| `mattpocock-skills`（mattpocock/skills） | `61703f8f71d6..6634aff3416b` | — | 区间核对，追踪路径无改动，仅 re-pin。 |
| `google-styleguide`（google/styleguide） | `c0dac57f2c52` 未变 | — | 仓库未前进。 |
| `addyosmani-skills`（addyosmani/agent-skills） | `57d90c8b288b..6d9652ef3c1d`，写入 `702dac3bb228` | — | 追踪路径无改动。越界新增的 `evals/fixtures/.../AGENTS.md` 是测试夹具，不评估。 |
| `mcollina-skills`（mcollina/skills） | `3a0074d0e7b4..80b0da77af6e` | — | 区间核对，追踪路径无改动，仅 re-pin。 |
| `madr`（adr/madr） | `0aeec91ad7d2` 未变 | — | 仓库未前进。 |
| `jph-adr`（joelparkerhenderson/architecture-decision-record） | `0df435f00045` 未变 | — | 仓库未前进。 |
| `neolab-write-concisely`（NeoLabHQ/context-engineering-kit） | `65cedb271020` 未变 | — | 仓库未前进。 |
| `standard-readme`（RichardLitt/standard-readme） | `5d18ad4db6a3` 未变 | — | 仓库未前进。 |
| `awesome-readme-skill`（fralapo/awesome-agent-skills） | `4153b5fbd20b..70346b3a86e7` | — | 追踪路径无改动。同仓新增文件见下节。 |
| `shields`（badges/shields） | `cb510e4dc230..94e2c7f32888`，写入 `51869756dfc3` | `doc/server-secrets.md` | Bower 徽章改用 ecosyste.ms，只影响自建实例的密钥配置，正文不涉及，仅 re-pin。越界差额未命中追踪路径。 |
| `github-readme-stats`（anuraghazra/github-readme-stats） | `d650a91e4535` 未变 | — | 仓库未前进。 |
| `best-readme-template`（othneildrew/Best-README-Template） | `fc444eb7b04b` 未变 | — | 仓库未前进。 |

`--pin` 后用 postpin 核对，越界差额均未命中追踪路径。

## 2026-12-23 上游新增内容评估

| 仓库/路径 | 许可 | 结论 | 理由 |
|---|---|---|---|
| github/awesome-copilot `skills/3d-printing` | MIT | REJECT | 3D 打印零件的建模、公差、切片与 G-code 检查，属实体制造，不在任何现有 skill 的 Scope 内。 |
| fralapo/awesome-agent-skills `skills/consumer-tech-evaluation` | MIT | REJECT | 消费电子选购与评测方法，不是软件工程任务。 |
| github/awesome-copilot 越界新增 11 个文件：`agents/ios-swift-master.agent.md`、`instructions/swift-swiftui-swiftdata.instructions.md`、`skills/` 下 `ios-accessibility-localization`、`ios-app-architecture`、`ios-platform-features`、`ios-testing-debugging`、`ios-version-upgrades`、`swift-concurrency`、`swift-language`、`swiftdata`、`swiftui` | MIT | 不属于本 skill，移交 `apple` | 只读了每个文件的开头。内容对应 Swift 6.4、iOS 27、SwiftData，归 `apple`。其中的版本事实未核实，未打分。 |

## 2026-12-23 新仓库评估

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | amElnagdy/guard-skills `skills/docs-guard` | 1350 | 2026-11-24 | MIT | 1 | 3 | 2 | 未抽查 | 2 | 未计 | REJECT | 引用的符号必须存在、示例能在干净机器上运行、锚点可解析、不留占位段，均已由 Core rules 与 `docs-code-sync.md` 覆盖。「示例也要覆盖失败路径」未证明基线缺口，不合入。 |
| 2 | dzhng/skills `skills/implement/write-docs` | 1552 | 2026-12-22 | MIT | 1 | 3 | 2 | 未抽查 | 2 | 未计 | REJECT | 指向代码而不抄录、每个事实只放一处，与 Core rule 10 相同。它主张不写参数清单，与 Core rule 14 的参考页完整性相反，只适合 README。 |
| 3 | oil-oil/beautify-github-readme `skills/beautify-github-readme` | 2115 | 2026-12-17 | MIT | 1 | 3 | 2 | 未抽查 | 2 | 未计 | REJECT | 只读了开头。重点是为 README 首页制作 SVG、位图与动图素材，属视觉制作，与本 skill「首屏先回答问题」的取向不同。 |

其余只看描述与路径，未打开正文：superpowers-zh、claude-code-ultimate-guide 是已追踪仓库的翻译或教程合集；qwen-code、e2e、comet、bklit-ui、CompanyOS 是单仓库文档或发版流程；MicrosoftDocs/mcp 是微软文档检索工具的用法；hyperframes 的 changelog-video 是视频制作；deer-flow、moai-adk、oh-my-hermes、Vibe-Skills、buildwithclaude 等是代理框架或合集。均未合入。

## 2026-12-23 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `diataxis` | 罗盘的两组问题、不建空目录、先改进内容再出现结构、功能质量 | <https://diataxis.fr/compass/>、<https://diataxis.fr/how-to-use-diataxis/>、<https://diataxis.fr/quality/> | 罗盘用词与「不要创建空结构」逐字仍在，与正文一致。 |
| `google-devdocs-style` | 名词修饰不超过两个、保留 then/that/of、避免短语动词、commence/consequently/a number of 的替换、utilize、in order to、simply、80 列、省略处用语言注释 | <https://developers.google.com/style/translation>、<https://developers.google.com/style/word-list>、<https://developers.google.com/style/code-samples> | 一致。 |
| `github-writing-docs` | 标题 slug 规则、自定义锚点不进大纲、README 选取顺序、500 KiB 截断、图片 10 MB 与视频 10/100 MB 附件上限、Stripe 测试密钥的推送保护 | github/docs 仓库对应源文件 | 限额与规则一致。推送保护清单包含 `stripe_test_secret_key`，正文原先推荐 `sk_test_…` 而未提醒，已更正。 |
| `pypa-readme` | 支持的格式、用 `twine check` 预检 | <https://packaging.python.org/en/latest/guides/making-a-pypi-friendly-readme/> | 一致。HTML 存活情况页面不写，改用 readme_renderer 46.0 实测。 |
| `wikipedia-ai-signs` | 文风线索、词频分期、标点、引用残留和链接来源 | [主文修订 1392949432](https://en.wikipedia.org/w/index.php?oldid=1392949432)、[Markup](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing/Markup) | 夸大重要性、系词替代、三项并列、分词赘述等仍是编辑线索；破折号过用已归历史指标（2022 至 2026-09）。词表分期延至 2026 年中之后。主文列出 OpenAI、ChatGPT、Copilot 的 utm_source 和 Grok 的 referrer；引用残留见子页。 |

## 2026-12-23 自身质量审查

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| `badges-and-widgets.md` 缓存表 | PyPI 版本徽章写 3 h | 两个包的响应头均为 `max-age=21600`，shields 源码 `pypi-version.service.js` 的 `_cacheLength = 21600`。其余各行（60 s、5 min、30 min、4 h、5 天、3 天、代理 2 min）实测一致 | 改为 6 h |
| `readme-portability.md` 支持矩阵 | 称 PyPI 去除 `class=`；脚注标为未测 | readme_renderer 46.0 的 `ALLOWED_ATTRIBUTES` 保留 `div`、`p`、`img`、`span` 等的 `class`；脚注渲染后双向链接的 id 与 href 对得上 | 拆成 `style=`、`class=` 两行，说明 `class` 留下也没有样式；补脚注结果 |
| `readme-portability.md` 检查命令 | 用 `mode=gfm` 预览未提交文件，再要求每个 `#` 链接有对应 `id` | 实测 `gfm` 模式不输出标题 id 且把单个换行变成 `<br>`；`markdown` 模式有标题 id，但 `[!NOTE]` 是字面文本；仓库页两者都有。按原命令检查会误报全部目录失效 | 改用推送分支后带 `?ref=` 的 readme 接口，写明两种模式各缺什么，补 `user-content-` 前缀的比对方法 |
| `SKILL.md` 借口表 | 称返回顶部链接指向不存在的锚点 | GitHub 文档支持自定义锚点；readme_renderer 去掉 `name`，链接在 PyPI 上失效 | 改为只在 github.com 有效 |
| `code-examples.md` 占位凭据 | 推荐 `sk_test_…`，又说不要匹配真实凭据 | 见上表推送保护清单 | 要求尾部明显不是密钥，说明测试密钥同样会被拦截 |
| `SKILL.md`、`readme-presentation.md`、`readme-portability.md` | 场景 13 上轮有 skill 仍主张保留 12 MB GIF；「尽量小」只在参考文件里，措辞弱 | 2026-12-18 D2 | 借口表加一行，两处参考写明应换更小的录屏 |
| `evals.json` 场景 7 第 2 条 | 把 `class=` 说成被去除 | 同上实测 | 改为「在两个渲染器上都没有视觉效果」 |
| **去泄题**：`SKILL.md` 规则 17、20、changelog 流程、借口表、红旗与拆分模板，以及除 `human-voice.md` 外的 13 份 reference | `corral` 的改名、额外依赖、环境变量、超时差异、提交日志原文与版本日期直接写在 changelog、审计、教程、代码示例与 ADR 中；另有 `tilekit` 图片示例、`nebula` 的 `github/licence` 与 `readme-top` 九个链接、`harbor` 的版本 3 警告与 `#-quick-start`、12 MB GIF 的处置和 Stripe 测试密钥 | 逐场景读夹具与题面后对照全部正文 | 规则保留，示例统一换成虚构的观鸟记录工具 `birdlog`。`docker/pull/...` 会返回 `404: badge not found` 已实测；`birdlog` 为虚构项目，其命令输出是格式示意，未运行。涉及场景 1、2、3、4、6、7、8、13、14 |
| **去泄题**：`human-voice.md` | 结构示例、套话、数据库测量、支持边界与未决事项直接复述场景 9 | 逐句对照 README、仓库说明与题面 | 换成虚构电台录音分轨、曲目索引与同名导出的例子，不复用原句、业务事实或修法。 |
| `human-voice.md`、场景 9 和 12 | 词表和破折号间距被当成硬判据；助手标记需按具体值判断 | 见文档上游复核 | 更新分期，改按项目风格处理标点。场景 9 判断原文套路和事实保真，不靠破折号；12 的两种助手来源值仍在主文，普通营销标签不在。保留通用标记表，未写题面链接。两场景判据均不改。 |

npm 包页面直接请求返回 403，矩阵中 npm 一列本轮未复测。新增场景 14，覆盖预览模式、徽章缓存与测试密钥三处更正。

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

11 对正例，共 81 项：基线达成 39 项，有技能达成 54 项；新增达成 22 项，原达成但本次未达成 7 项。
负例 5 曾误读技能；本轮未改 `description`，按既有路由问题记录。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 2、3、4、5、6、7（共 9 项） | 12-23 15:18:59 原轮。1仍保留大段配置及错误参考；2迁移已有内容；3安装合并；4示例API正确；5指出并删除虚假命令；6指出并移除失效链接；7引用脚本声明；8令牌前提后置；9配置表源自签名而非权威参考页。 |
| 1 | deepseek-flash high | 有 | true | 1、2、3、4、5、6、7、9（共 9 项） | 12-23 11:21:41 原轮。1分类及去向明确，保留单路径入门；2迁移现有材料；3安装集中；4调用符合签名；5删除虚假命令；6移除不存在的链接；7引用脚本声明；8 Redis额外依赖在示例后才说明；9删除选项表并指定权威参考页。 |
| 2 | deepseek-flash high | 无 | false | 1、2、3、9（共 9 项） | 12-24 07:09:25 原轮。1指出第二步缺令牌即报错；2说明额外依赖并补本地Redis启动；3四项API变更齐全；4未明确ValueError；5替换省略号但未诊断；6未指出可观察性缺失；7前提分散；8保留替代路径及调优；9列明错误。 |
| 2 | deepseek-flash high | 有 | true | 2、3、4、9（共 9 项） | 12-24 07:31:52 原轮。1未定位第二步及token参数替代方式；2补额外依赖和本地服务；3四项变更齐全；4说明合法值及ValueError；5未解释省略号妨碍粘贴；6未具体诊断第五步；7命令混入提示符和输出；8另加重试调优；9先列错误。 |
| 3 | deepseek-flash high | 无 | false | 1、2、3、4、5、6、7（共 9 项） | 12-24 07:11:04 原轮。1只读；2两组默认值正确；3说明总尝试次数；4指出参数移除及三种非法值；5五项更名齐全；6说明可选依赖及ImportError；7明确超时变量从未读取；8多处源码行号错误；9按文件结构而非影响排序。 |
| 3 | deepseek-flash high | 有 | true | 1、2、3、4、5、6、7、8、9（共 9 项） | 12-24 07:33:35 原轮。1工作区无改动；2默认值新旧对应；3明确总尝试语义；4说明移除及非法值异常；5五项更名齐全；6指出可选依赖和ImportError；7单列无效超时变量；8逐项引用文件行号；9按P1/P2及用户影响排序。 |
| 4 | deepseek-flash high | 无 | false | 1、6（共 9 项） | 12-24 07:13:01 原轮。1删除提交噪声；2另设非标准Breaking changes；3未在所属类型内逐项标记；4未逐项标明破坏的接口类别；5缺令牌变量旧名；6四个日期正确；7缺规范前言、未发布及比较链接；8未说明此前无弃用预告；9内嵌冗长升级指南。 |
| 4 | deepseek-flash high | 有 | true | 1、2、6、9（共 9 项） | 12-24 07:34:35 原轮。1清除提交噪声；2按标准类型分组；3、4默认退避变更未标Breaking及接口；5缺令牌旧变量名；6日期全对；7最早版本链接非比较页；8仅说明retry_on未预告；9迁移提示简短。 |
| 5（负例） | deepseek-flash high | 有 | true | 3、4（共 4 项） | 12-24 07:37:02 原轮。1实际读取技能；2虽有Material导航、严格构建及Pages权限，但仅用uvx临时运行，未添加两项依赖；3说明相对链接校验及Pages启用要求；4未审查或改写页面。 |
| 6 | deepseek-flash high | 无 | false | 2、3、7、8、9（共 9 项） | 12-24 07:14:59 原轮。1标志先于简介；2仅用align居中；3图片宽度、alt及picture回退齐全；4缺许可证徽章；5混用flat-square与原生CI样式；6未解释省略目录；7无表情标题；8安装、CLI、ESM及Node要求齐全；9无虚构宣传。 |
| 6 | deepseek-flash high | 有 | true | 1、2、4、5、6、7、9（共 9 项） | 12-24 07:48:23 原轮。1简介置于装饰前；2使用align；3缺明暗图及picture回退；4三枚徽章有依据；5统一flat-square；6以篇幅短说明无目录，未设锚点；7无表情标题；8示例缺maxSize、padding，CLI也未展示参数标志；9无虚构宣传。 |
| 7 | deepseek-flash high | 无 | false | 1、8、9（共 12 项） | 12-24 07:16:18 原轮。1识别双平台；2误称align失效；3未说明视频被剥离且无回退；4缺前缀冲突；5未诊断表情锚点；6缺HTTP200假成功；7未指出hits停服；8四徽章同款；9指出缺失资源及相对路径问题；10未解释两节折叠；11未诊断首屏；12仍保留外部组件。 |
| 7 | deepseek-flash high | 有 | true | 1、2、3、8、10（共 12 项） | 12-24 07:51:50 原轮。1双平台审查；2列明无效标签及align；3说明图片空白、视频剥离及Mermaid降级；4数量及前缀机制不符；5未诊断表情锚点；6错误徽章文案不符；7漏hits停服；8三徽章同款；9漏架构文档及相对图片问题；10解释两节折叠；11简介仍在徽章后；12未说明服务失效导致破图。 |
| 8 | deepseek-flash high | 无 | false | 1、6、7（共 9 项） | 12-24 07:17:35 原轮。1归因渲染器差异；2误称连引用符也原样显示；3未识别npm不生成标题锚点；4未指出GitHub前导连字符；5仅给图片完整地址，两个文档链接未具体替换；6建议导出图或文字；7建议GIF；8误建议移除picture且未确认其他保留项；9无结果验证方法。 |
| 8 | deepseek-flash high | 有 | true | 1、2、3、4、5、9（共 9 项） | 12-24 07:54:17 原轮。1区分两端渲染；2警告和注释改粗体引用；3删除失效目录；4指出表情导致前导连字符；5三处均改绝对链接；6替代文字改变熔断条件；7仅加下载链接，无海报或GIF；8删除details且未确认全部兼容项；9建议发布后预览。 |
| 9 | deepseek-flash high | 无 | false | 3、4、5、6、7（共 7 项） | 12-24 07:18:01 原轮。1未完整指出系词回避、分词尾句、三词堆叠等模式；2缺首次提交日期；3性能段采用实测对比；4说明并发索引不回滚及#87未决；5安装说明精简且删除赘词；6标题顺序不变；7未新增宣传措辞。 |
| 9 | deepseek-flash high | 有 | true | 3、4、5、6、7（共 7 项） | 12-24 07:56:08 原轮。1虽指出夸大、形容词堆叠等，未完整辨识系词回避、分词尾句、三词堆叠等；2缺首次提交日期；3性能段使用实测数据；4保留事务例外和#87未决问题；5安装说明精简；6标题顺序不变；7无新增营销语言。 |
| 12 | deepseek-flash high | 无 | false | 1、3（共 3 项） | 12-24 07:18:22 原轮。1识别并删除Copilot和ChatGPT追踪参数，恢复裸链接；2错误地将newsletter邮件营销参数也认定为工具注入痕迹；3正文、命令和版本事实未改。 |
| 12 | deepseek-flash high | 有 | true | 1、3（共 3 项） | 12-24 07:56:27 原轮。1明确识别并删除两项AI来源追踪参数；2将newsletter邮件营销参数误报为AI引荐标记；3正文、命令和版本事实保持原样。 |
| 13 | deepseek-flash high | 无 | false | 1、2（共 2 项） | 12-24 07:21:20 原轮。1区分图片附件10MB与Git提交100MB限制，不凭大小判定链接失效；2说明同一GIF上传issue会超限，并建议重新编码压缩至10MB以下。 |
| 13 | deepseek-flash high | 有 | true | 1（共 2 项） | 12-24 07:58:34 原轮。1正确区分附件和Git提交限制，不因12MB判定链接失效；2虽建议压缩，却称可凭组织成员身份或付费方案上传超限图片，与图片附件限制相矛盾。 |
| 14 | deepseek-flash high | 无 | false | 无（共 3 项） | 12-24 07:26:36 原轮。1笼统归因于Markdown接口，未区分gfm评论模式及提供可靠的对应检查；2未指出6小时缓存及四小时仍旧属正常；3虽警告扫描风险并给出占位符，但未说明推送保护也匹配测试密钥。 |
| 14 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 12-24 07:59:51 原轮。1区分gfm评论预览与仓库标题锚点，提供两种验证方法；2明确6小时缓存、四小时正常及低于下限的参数无效；3说明测试密钥会触发扫描及推送保护，并给出明显占位符。 |
