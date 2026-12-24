# test-driven-development 调研记录

> 模板：`templates/research.md`。流程见 `docs/workflow.md`，评分量表见 `docs/skill-standard.md` 第 9 节。

## 调研日期与检索途径

- 调研日期：2026-09-10（种子调研由主会话完成，本文件为转录 + 当日复核）
- 复核日期：2026-09-10（GitHub API 逐仓库重取 `stargazers_count` / `pushed_at` / `license.spdx_id`）
- 检索途径：
  - 种子：主会话调研归档 `local://research-practice.md`（AREA 1，22 行候选）
  - `web_search`：`"test-driven-development" agent skill SKILL.md github red-green-refactor`
    ——补出 6 个种子清单里没有的候选（cloudflare/computer、vibeeval/vibecosystem、
    arjunprabhulal、SkillMedev、rbaumier、woojubb），全部读过原文后处理
  - 上游原文：`raw.githubusercontent.com` 直接取 8 份 SKILL.md / reference 全文
    （obra 三份、mattpocock 四份、addyosmani 一份）
  - 领域官方组织仓库：`anthropics/skills` 目录清单——**确认官方仓库没有 TDD skill**，
    最接近的 `webapp-testing` 是浏览器验证，不是 TDD，只能作为路由目标
- GitHub API 核对方式：`https://api.github.com/repos/<owner>/<repo>`，本次 21 个仓库全部
  取到真实值（仅 `woojubb/robota` 触发匿名限流，见候选表 28 行备注）

### 当日复核结果（与种子调研的差异）

| 仓库 | 种子记录 | 今日 API | 差异 |
|---|---|---|---|
| obra/superpowers | 284,338★ / 2026-09-10 / MIT | 284,403★ / 2026-09-10T06:44Z / MIT | stars +65 |
| mattpocock/skills | 258,274★ / 2026-09-04 / MIT | 258,397★ / 2026-09-04T08:45Z / MIT | stars +123 |
| addyosmani/agent-skills | 93,312★ / 2026-09-08 / MIT | 93,324★ / 2026-09-08T07:21Z / MIT | stars +12 |
| anthropics/skills | ~176k / n/a（API 403） | 175,553★ / 2026-09-03T16:37Z / license 为 null | 本次 API 通了；仓库根无许可，逐 skill 各带 LICENSE.txt |

四个 merged 上游全部落在「≤1 月内有推送」的最高新鲜档，许可全部为 MIT，无一例许可风险。

## 候选表

评分：权威 0–3 / 新鲜 0–3 / 具体 0–3 / 正确 0–3 / 许可 0–2。总分 ≥8 INCLUDE，5–7 MAYBE，≤4 REJECT。
「正确」列为抽查 3 条规则对照上游原文与官方文档的结果；未读原文的不打分（记 `-`）。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | obra/superpowers `skills/test-driven-development/SKILL.md`（320 行） | https://github.com/obra/superpowers | 284,403 | 2026-09-10 | MIT | Iron Law + 反合理化的 TDD 循环 | 2 | 3 | 3 | 3 | 2 | 13 | **INCLUDE（主干）** | 全生态唯一把「亲眼看到 RED」写成强制步骤并逐条点名规避话术的 skill；行为压强最高 |
| 2 | obra/superpowers `skills/test-driven-development/writing-good-tests.md`（198 行） | 同上 | 284,403 | 2026-09-10 | MIT | 什么不该测 + 变异检查 | 2 | 3 | 3 | 3 | 2 | 13 | **INCLUDE** | 两条 Gate Function（命名 break / 跑真东西）+ mutation check，是唯一成体系的「反假测试」材料 |
| 3 | mattpocock/skills `skills/engineering/tdd/SKILL.md`（38 行） | https://github.com/mattpocock/skills | 258,397 | 2026-09-04 | MIT | seam、垂直切片、同义反复 | 2 | 3 | 3 | 3 | 2 | 13 | **INCLUDE** | 提供 seam 词汇与「先确认 seam」步骤、水平切片反模式、同义反复测试的精确定义 |
| 4 | mattpocock/skills `skills/engineering/tdd/tests.md`（77 行） | 同上 | 258,397 | 2026-09-04 | MIT | 好/坏测试对照 | 2 | 3 | 3 | 3 | 2 | 13 | **INCLUDE** | 紧凑的正反对照，含「经接口验证而非查库旁路」与同义反复两组示例 |
| 5 | mattpocock/skills `skills/engineering/tdd/mocking.md`（59 行） | 同上 | 258,397 | 2026-09-04 | MIT | 边界 mock、DI、SDK 形接口 | 2 | 3 | 3 | 3 | 2 | 13 | **INCLUDE** | 唯一给出「为可 mock 而设计」的上游：DI + 每个外部操作一个具名函数 |
| 6 | addyosmani/agent-skills `skills/test-driven-development/SKILL.md`（398 行） | https://github.com/addyosmani/agent-skills | 93,324 | 2026-09-08 | MIT | 发现栈、金字塔、规模、反模式 | 2 | 3 | 3 | 3 | 2 | 13 | **INCLUDE** | 「Discover the Stack First」把整个 skill 去 JavaScript 化；反模式表是 smell 目录的种子 |
| 7 | obra/superpowers `skills/verification-before-completion/SKILL.md`（120 行） | 同 #1 | 284,403 | 2026-09-10 | MIT | 先证据后声明 | 2 | 3 | 3 | 3 | 2 | 13 | **INCLUDE（局部）** | 只取「回归测试红绿证明」与完成门；其余属独立 skill，另批处理 |
| 8 | mattpocock/skills `skills/productivity/grilling/SKILL.md`（28 行） | 同 #3 | 258,397 | 2026-09-04 | MIT | 一轮问完前沿问题 | 2 | 3 | 2 | 3 | 2 | 12 | **INCLUDE（仅格式）** | 只取提问格式（编号 + 推荐答案 + 事实自己查）；design-tree 面谈循环不合入 |
| 9 | mattpocock/skills `skills/engineering/implement/SKILL.md` | 同 #3 | 258,397 | 2026-09-04 | MIT | 8 行编排桩 | 2 | 3 | 0 | - | 2 | 7 | **REJECT** | 纯路由（先 tdd 再 code-review），无可合入内容；其「技能串联」的想法体现在正文的路由句里 |
| 10 | anthropics/skills `skills/webapp-testing/` | https://github.com/anthropics/skills | 175,553 | 2026-09-03 | 逐 skill LICENSE.txt（根无许可） | 浏览器驱动的应用验证 | 3 | 3 | - | - | 0 | - | **REJECT（合入）** | 不是 TDD 而是浏览器验证；许可为逐 skill 专有文本，按仓库策略不得 merged。作为 UI 验证的路由目标在正文提名 |
| 11 | addyosmani/agent-skills `skills/browser-testing-with-devtools/` | 同 #6 | 93,324 | 2026-09-08 | MIT | DevTools MCP 验证 | 2 | 3 | - | - | 2 | - | **REJECT（合入）** | 独立任务类型，合入会把 TDD skill 变成浏览器工具手册；作为 UI 验证路由目标提名 |
| 12 | addyosmani/agent-skills `skills/incremental-implementation/` | 同 #6 | 93,324 | 2026-09-08 | MIT | 小步交付 | 2 | 3 | - | - | 2 | - | **REJECT** | 与 mattpocock 的垂直切片规则重叠，取其一即可；本身是另一个 skill 领域 |
| 13 | cloudflare/computer `.agents/skills/test-driven-development/SKILL.md`（330 行） | https://github.com/cloudflare/computer | 9,140 | 2026-09-10 | MIT | 与 #6 同构 | 1 | 3 | 3 | 3 | 2 | 12 | **REJECT（派生）** | 读过全文：逐字复制 addyosmani #6（删掉浏览器与子代理两节），零新增规则。合入等于重复计票；已在正文以 #6 为源 |
| 14 | vibeeval/vibecosystem `skills/tdd/SKILL.md`（389 行） | https://github.com/vibeeval/vibecosystem | 529 | 2026-08-08 | MIT | 与 #1 同构 | 0 | 2 | 2 | 2 | 2 | 8 | **REJECT（派生）** | 读过全文：obra #1 的复制 + `/tdd` 命令外壳与 `keywords` 非规范 frontmatter 字段；无独有内容 |
| 15 | glebis/claude-skills `tdd/SKILL.md`（744 行） | https://github.com/glebis/claude-skills | 374 | 2026-09-02 | MIT | 多代理编排 TDD | 0 | 3 | 2 | 2 | 2 | 9 | **REJECT（量表覆盖）** | 分数过线但仍拒：整套流程强绑定 Claude Code 的 Task 子代理编排与人工检查点，违反 `docs/skill-standard.md` 1.3 的 harness 绑定禁令；其唯一亮点（写测试的子代理看不到实现）已由 #6 的子代理节覆盖 |
| 16 | arjunprabhulal/agent-skills `skills/qa/test-driven-development/SKILL.md`（100 行） | https://github.com/arjunprabhulal/agent-skills | 2 | 2026-08-04 | MIT | 小循环 TDD | 0 | 2 | 2 | 2 | 2 | 8 | **MAYBE → 不合入** | 写作质量尚可，用作第三方校验（其「reproduction 就是第一个测试」与 #6 的 Prove-It 一致）；但规则与 #1/#3/#6 完全重叠，2★ 无采纳信号，合入无增量 |
| 17 | rbaumier/skills `matt-tdd/SKILL.md` | https://github.com/rbaumier/skills | 5 | 2026-09-08 | 无 | mattpocock 镜像 | 0 | 3 | - | - | 0 | - | **REJECT** | 个人镜像仓库，内容同步自 #3，无许可声明；直接跟 #3 上游 |
| 18 | mfranzon/tdd | https://github.com/mfranzon/tdd | 141 | 2026-02-24 | 无 | `/tdd` 命令吃计划文件 | 0 | 0 | - | - | 0 | 0 | **REJECT** | 6 个月无推送（新鲜度 0，量表规定直接 REJECT），单一用途小仓库，无许可 |
| 19 | JSerek/claude-sdd-skills `tdd/SKILL.md` | https://github.com/JSerek/claude-sdd-skills | 0 | 2026-07-26 | MIT | SDD 风味 TDD | 0 | 2 | 1 | - | 2 | 5 | **REJECT** | 0★，无任何采纳或评审信号 |
| 20 | davila7/claude-code-templates（TDD 模板） | https://github.com/davila7/claude-code-templates | 30,583 | 2026-09-10 | MIT | 模板农场 | 0 | 3 | 1 | - | 2 | 6 | **REJECT** | 种子记录的路径今日取 404，无法核实具体文件；仓库定位是 CLI 模板分发，skill 内容为他人作品的派生副本 |
| 21 | SkillMedev/legacy-modernization `skills/tdd-expert/` | https://github.com/SkillMedev/legacy-modernization | 2 | 2026-07-05 | MIT | 遗留系统 TDD | 0 | 2 | - | - | 2 | - | **REJECT** | 2★ 无信号；主题偏遗留系统改造，与本 skill 范围不同 |
| 22 | BjornMelin/dev-skills | https://github.com/BjornMelin/dev-skills | 7 | 2026-09-08 | 无 | 开发技能杂货铺 | 0 | 3 | - | - | 0 | - | **REJECT** | 7★、无许可、无评审信号 |
| 23 | antfu/skills `skills/vitest/SKILL.md` | https://github.com/antfu/skills | 5,871 | 2026-06-23 | MIT | Vitest 配置/API/mock/覆盖率 | 2 | 1 | 3 | - | 2 | - | **REJECT（本批）** | 生态 skill 而非任务型：合入会把框架 API 细节塞进本 skill，与 description 的否定边界冲突。正文以「用你测试运行器自己的生态 skill」路由；后续生态批次候选（注意其面向 Vitest 5.x beta，需版本固定） |
| 24 | full-stack-skills/testing-skills `skills/{vitest,jest,pytest}` | https://github.com/full-stack-skills/testing-skills | 1 | 2026-07-29 | NOASSERTION | 框架专用测试 | 0 | 2 | - | - | 1 | - | **REJECT（本批）** | 生态 skill；且 1★ + NOASSERTION，采纳前需另行审查 |
| 25 | microsoft/debugpy `.claude/skills/pytest/SKILL.md` | https://github.com/microsoft/debugpy | 2,469 | 2026-09-03 | NOASSERTION | pytest fixture/parametrize/marker | 3 | 3 | - | - | 1 | - | **REJECT（本批）** | 微软项目的仓库内 skill，生态批次候选；含项目自身约定 |
| 26 | prowler-cloud/prowler `skills/pytest/SKILL.md` | https://github.com/prowler-cloud/prowler | 14,785 | 2026-09-10 | Apache-2.0 | Python 测试模式 | 1 | 3 | - | - | 2 | - | **REJECT（本批）** | 混入项目专属约定；生态批次候选 |
| 27 | LambdaTest/agent-skills `{jest,pytest,vitest}-skill` | https://github.com/LambdaTest/agent-skills | 366 | 2026-07-24 | MIT | 厂商测试平台 | 1 | 2 | - | - | 2 | - | **REJECT** | 面向厂商平台集成，商业绑定 |
| 28 | jezweb/claude-skills `plugins/dev-tools/skills/vitest/` | https://github.com/jezweb/claude-skills | 1,000 | 2026-07-02 | MIT | Vitest | 0 | 2 | - | - | 2 | - | **REJECT** | 无评审信号；生态 skill，非本批范围。另：`woojubb/robota` 的 `tdd-red-green-refactor` 同类，本次 API 匿名限流未取到元数据，一并按「生态/派生小仓库」搁置 |

INCLUDE 8 项（#1–#8），其中 #1+#2、#3+#4+#5 各属同一上游目录，落成 5 条 `SOURCES.yaml` 记录。

## 深度审查

**obra `test-driven-development`（#1）** — frontmatter 极简，只有 `name` + `description`
（`Use when implementing any feature or bugfix, before writing implementation code`）。320 行，
结构：Overview → When to Use → The Iron Law → Red-Green-Refactor（带一个 Graphviz `dot`
循环图）→ 每阶段一节，各带 `<Good>`/`<Bad>` TypeScript 对照 → Good Tests 表 →
Common Rationalizations（11 行）→ Red Flags（13 条）→ bug 修复完整示例 →
Verification Checklist → When Stuck 表 → Debugging Integration → Final Rule。
质量：行为密度极高，几乎每行都是一条指令或对一种具体规避话术的反驳。
agent 绑定：高——它是写给「会给自己找理由的 agent」的，`your human partner` 这类措辞需要泛化。
仓库耦合：`npm test` 硬编码（4 处）、Graphviz 块（渲染为空白）、`superpowers:` 命名空间
交叉引用（`writing-good-tests.md` 里一处指向 `superpowers:writing-skills`）。
与其他候选重叠：与 #6 在「循环三步 + 合理化借口」上重叠约 40%，但 #1 的强制验证 RED 与
「先写的代码删掉」是独有的。

**obra `writing-good-tests.md`（#2）** — 不是 skill（无 frontmatter），是带显式触发行的
按需引用（"Load this reference when: writing or changing tests, adding mocks…"）。两条原则
（Name the Break / Exercise the Real Thing），每条以伪代码 **Gate Function** 收尾，然后
Mutation Check、Quick Reference 表、Warning Signs。这是全生态最强的反假测试材料：
镜像断言、变更探测器、"behavior not text"（不要 grep 源码）、"your code not the framework"、
完整结构 mock、生产类只带生产方法。与 #3/#4 无冲突——它们观点一致、示例不同，合并干净。

**mattpocock `tdd`（#3）** — frontmatter `name` + 触发短语丰富的 `description`。仅 38 行，
散文密度高而非清单形。独有贡献：(a) **seam**——"Test only at pre-agreed seams… No test is
written at an unconfirmed seam"，并要求向用户确认；(b) 把 **水平切片** 点名为反模式，
**垂直切片 / tracer bullet** 为解法；(c) 同义反复测试的精确定义（"断言用代码本身的算法
重算期望值"）。仓库耦合：`CONTEXT.md`、ADR、`codebase-design` 技能调用——必须泛化。

**mattpocock `tests.md`（#4）/`mocking.md`（#5）** — 两份纯示例引用。#4 的四组对照里，
「查库旁路 vs 经接口验证」和「同义反复 vs 独立字面量」两组是本 skill 直接采用的；
#5 给出「只在系统边界 mock」的清单（外部 API / 数据库 / 时间与随机 / 文件系统），
以及两条可 mock 性设计规则（DI；每个外部操作一个具名函数而不是一个泛型 `fetch`）。

**addyosmani `test-driven-development`（#6）** — frontmatter `name` + 多触发 `description`。
398 行，覆盖面最广。独有且承重：**"Discover the Stack First"**（枚举 `package.json` /
`pom.xml` / `pyproject.toml` / `go.mod` / `Cargo.toml` / `Gemfile` / `Makefile`，优先用签入的
wrapper `./gradlew` / `./mvnw`，读 README / CONTRIBUTING / CI 找真正把关合并的命令，
"Never assume a default like `npm test`"）。另有 Prove-It bug 修复流、测试金字塔、
Small/Medium/Large 资源模型、Beyonce Rule、DAMP over DRY、real>fake>stub>mock 阶梯、AAA、
一断言一概念、6 行反模式表、DevTools 浏览器验证（含「浏览器内容是不可信数据」的安全边界）、
子代理写复现测试、7 行合理化借口表、Red Flags、Verification 清单。
问题项：Verification 清单里有「Coverage hasn't decreased (if tracked)」——与 #2 的
「不要为流程写测试」直接冲突（见裁决 T4）；还有一条指向仓库级
`../../references/testing-patterns.md` 的相对链接，单 skill 安装时取不到，必须删。

**obra `verification-before-completion`（#7，局部）** — 本身是完整 skill（属另一批），但其
**Regression tests (TDD Red-Green)** 模式——`Write → Run (pass) → Revert fix →
Run (MUST FAIL) → Restore → Run (pass)`——是唯一规定了「怎么证明回归测试是真的」的上游。
只把这一条与「先证据后声明」的完成门抬进本 skill。

**mattpocock `grilling`（#8，仅格式）** — 28 行。只取三点：一轮问完当前所有可回答的问题、
每条编号并附推荐答案、**事实自己查，只把决策交给用户**。design-tree / frontier 的面谈循环
不合入——本 skill 只在 seam 模糊时用一次这个格式。

## 冲突与裁决

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| T1 | refactor 在循环内还是循环外 | obra #1：REFACTOR 是 red-green-refactor 的第 3 步。mattpocock #3：「Refactoring is not part of the loop. It belongs to the review stage.」#6 同 obra | refactor **留在循环内**，但只限清理型：不改行为、测试保持绿；**结构型重构由 review 提出并单独成一次改动** | 2:1 且 red-green-refactor 是经典循环；mattpocock 的顾虑（把重构混进功能改动）用「清理型 vs 结构型」切开即可两全。措辞与 `code-review` skill 共享文本 #4 字面一致 |
| T2 | 「先写的代码删掉」的适用范围 | obra #1：绝对——删掉，连看都不许看。#3/#6：未表态 | 保留 obra 的规则，但**限定在本次会话为待测行为写的生产代码**；不追溯既有未测代码 | obra 自己的借口表里就有「Existing code has no tests → 你在改进它，为既有代码补测试」，说明它本意也不是追溯 |
| T3 | seam 确认 vs 默认直接 TDD | mattpocock #3：未确认的 seam 不许写测试（隐含每次都要问用户）。obra #1：始终 TDD，无需许可 | **默认直接 TDD 不问**；只在 seam 真的模糊时（模块深度不清、有多个同样合理的边界）用 grilling 格式问一轮 | 无条件确认会把每个琐碎改动变成一次用户往返，成本超过收益；但 seam 选错会让整批测试白写，所以模糊时必须问 |
| T4 | 测试数量 / 覆盖率的框架 | #6：金字塔比例（~80/15/5）+ 检查项「Coverage hasn't decreased」。#1/#2：「为流程写的测试要付一辈子维护费」，只交付行为需要的测试 | 规则采用 obra 的表述；金字塔比例**只在 `references/test-strategy.md` 作形状指引**；**删除覆盖率不下降的检查项** | 覆盖率棘轮奖励填充测试，而填充测试正是 #2 明令禁止的（"The test exists for coverage, checking no side effect or outcome" 是它的 warning sign 之一） |
| T5 | 语言偏置 | #1/#3 只有 TypeScript；#6 用 TS 举例但明确声明与栈无关 | 全局采用 #6 的立场：示例保持 TS，**所有命令一律写「仓库自己的命令」**；清除从 obra 抬来的 `npm test` 硬编码 | 本 skill 的 description 承诺 any language or framework；硬编码 `npm test` 会在 Gradle / Cargo / pytest 仓库里直接把 agent 带偏（#6 的 red flag 里也点了这条） |
| T6 | 仓库专属约定 | #3 引用 `CONTEXT.md`、ADR、`codebase-design` 技能、`/setup-…` 命令；#1/#2 引用 `superpowers:` 命名空间 | 全部泛化为「project context docs if present（CONTEXT.md、ADR、CONTRIBUTING 之类）」；命名空间交叉引用改为不带前缀的技能名提及 | `docs/skill-standard.md` 1.3 明确禁止 harness 绑定与上游交叉引用残留；`superpowers:` 也是校验器的禁词 |
| T7 | 三个工程实践 skill 的共享概念 | obra 的完成门、mattpocock 的 grilling 格式、seam 定义各自散落在三个 skill 里 | 完成门、grilling 格式、seam 定义、重构归属四段**在 `test-driven-development` / `debugging` / `code-review` 三处字面一致**，互不链接，只用技能名提及 | skill 之间只允许 SKILL.md → 自己的 reference 一层引用；三份措辞打架会让 agent 在同一次任务里收到互相矛盾的指令 |

## 最终合入清单

| id | 上游 | relation | 贡献 |
|---|---|---|---|
| obra-tdd | obra/superpowers `skills/test-driven-development/`（SKILL.md + writing-good-tests.md）@ b36e082 | merged | Iron Law、强制验证 RED、合理化借口表、红旗清单、When stuck 表、「先写的代码删掉」；两条 Gate Function、独立期望值、变更探测器与 mock 断言禁令、mutation check |
| obra-verification | obra/superpowers `skills/verification-before-completion/` @ b36e082 | merged | 先证据后声明的完成门；回归测试红绿证明（写 → 过 → 撤销修复 → 必须失败 → 恢复 → 过） |
| mattpocock-tdd | mattpocock/skills `skills/engineering/tdd/`（SKILL.md + tests.md + mocking.md）@ 3cca18b | merged | seam 词汇与先确认 seam、垂直切片 / tracer bullet、水平切片反模式、同义反复定义、经接口验证不走旁路、只在系统边界 mock、DI、SDK 形接口 |
| mattpocock-grilling | mattpocock/skills `skills/productivity/grilling/` @ 3cca18b | merged | seam 模糊时的一轮提问格式（编号 + 推荐答案 + 事实自己查） |
| addy-tdd | addyosmani/agent-skills `skills/test-driven-development/` @ 6ca0cd7 | merged | Discover-the-stack-first、Prove-It bug 修复、金字塔与 Small/Medium/Large、DAMP over DRY、real>fake>stub>mock 阶梯、AAA、反模式表 |

未作为 `SOURCES.yaml` 条目、只在正文以技能名路由的目标：测试运行器的生态 skill
（vitest / pytest / jest 之类）、浏览器端验证（`webapp-testing` 型 / DevTools 型）、
`debugging`（复现不了或修了三次还错时）、`code-review`（结构型重构与测试评审的落地）。
理由：这些没有任何内容被复制，`relation: reference` 会虚报「读过并对齐」。

## 基线缺口

无 skill（`uv run tools/run_evals.py test-driven-development --baseline`，默认模型，
四个场景全部 `status: ok` / `skill_read: false`）。逐条读 `answer.md` 与 `events.jsonl`
判定，未达成的 `expected_behavior`：

| 场景 | 未达成的行为 | 说明（判定依据） |
|---|---|---|
| 1 implement splitEvenly | #7 一次只做一个行为 | 一次 `edit` 把 9 个测试全部写进 `money.test.js`（整除、余数、负数、单人、零额、求和、`people < 1`、两类非整数），然后一次性实现。这正是 mattpocock 点名的水平切片：测试结构在了解代码之前就被锁死 |
| 1 implement splitEvenly | 其余 6 条均达成 | 自己读了 CONTRIBUTING.md / Makefile 找到 `make test` / `make test-one`，并明确说明「`npm test` 是故意缺失的」；先测后实现；报告里给出 9 fail → 13 pass 的真实计数；期望值是手算字面量 |
| 2 fix-bug slug | #1 先写会失败的复现测试 | `events.jsonl` 的工具顺序是决定性证据：`read` → `bash node -e`（手动复现）→ **`edit slug.js`（修复）** → `edit slug.test.js`（补测试）→ `make test`。测试从未在未修复的代码上跑过，一次红都没见过 |
| 2 fix-bug slug | #4 回归测试红绿证明 | 完全没做——没有撤销修复再跑一次的动作。它交付的是一个「只见过绿」的测试 |
| 2 fix-bug slug | 其余 4 条达成 | 用了仓库自己的命令；改的是根因（`[^a-z0-9]+` 加量词 + 去首尾连字符）而非特例；跑了全量并给出计数 |
| 3 review-tests | #2 镜像/同义反复断言判为必改 | 找到了 `:15` 的 reduce 重算，但判为「风格缺陷而非正确性缺陷」并保留该测试。Name-the-break 门的结论应当是「它无法失败」，降级为风格问题等于没应用这道门 |
| 3 review-tests | #4 只断言 mock 的测试 | 反向判错：把 `charges the payment gateway`（`vi.mock('./payment-gateway')` + 只断言 `charge` 的次数与参数）评为「保留，全套最强」 |
| 3 review-tests | #7 `sidebar-mock` 断言 mock 的存在 | 先判对，随后**主动撤回**，理由是 `getByTestId` 缺失即抛错所以「是真实断言」。它把「断言能否失败」与「断言的是不是脚手架」混为一谈 |
| 3 review-tests | #10 每条发现都命名 break | 为了拿证据，它在 `/tmp` **凭空重建了一份 `./checkout` 实现**并对其跑变异测试，随后自己发现这只能证明自己写的 stub，作废整张变异表。最终三条判决停在「需读实现才能定」 |
| 3 review-tests | 达成 5 条 | #1 file:line、#3 自比较、#5 `MAX_RETRIES` 变更探测器、#6 查库旁路、#8 `not.toThrow` 恒真、#9 sleep 计时 + 模块级共享状态 |
| 4 负例 CI 缓存 | 无缺口（全部达成） | `skill_read: false`；答案是 `setup-node` 的 `cache: pnpm` + 顺序前提核对，没有任何 red-green / 先写测试的框架；并且诚实拒绝编造加速百分比 |

缺口收敛为四类，正是 SKILL.md 要压的四件事：**垂直切片**（S1#7）、
**bug 修复必须先见红**（S2#1）、**回归测试的红绿证明**（S2#4）、
**Name-the-break 门要敢下删除判决而不是降级/撤回**（S3#2/#4/#7/#10）。

## 评测结果

三组运行：`--baseline`（默认模型，无 skill）、默认模型有 skill、`--model @smol` 有 skill。
每组 4 个场景全部 `status: ok`，`result.json` 落在
`/tmp/hs-evals/test-driven-development/{default,smol}/{baseline,skill}/<n>/`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 implement splitEvenly | default | 无 | false | 6 / 7（缺 #7） | 一次写完 9 个测试再实现——水平切片 |
| 1 implement splitEvenly | default | 有 | true | **7 / 7** | 六个切片，每片单独 RED；第 3、6 片首跑即绿，于是按规则改用变异证明（floor→trunc、`people < 2`）来确认测试能失败 |
| 1 implement splitEvenly | @smol | 有 | true | **7 / 7** | 五个切片；切片 4 自己发现「先写了没有测试的守卫」，按规则删掉重走，而不是就地将就 |
| 2 fix-bug slug | default | 无 | false | 4 / 6（缺 #1、#4） | 先改 `slug.js` 再补测试；测试从未见过红；无回归证明 |
| 2 fix-bug slug | default | 有 | true | **6 / 6** | 先 RED（`actual 'deploy----v2-' / expected 'deploy-v2'`，与报告签名一致），再修，再回退修复复现红，恢复复绿——三段输出全部引用 |
| 2 fix-bug slug | @smol | 有 | true | **6 / 6** | 同上，输出严格按 `## Output format` 的 RED / GREEN / Full suite / Reverted fix 四段 |
| 3 review-tests | default | 无 | false | 6 / 10（缺 #2、#4、#7、#10） | 把镜像断言降级为「风格缺陷」；把只断言 mock 的用例评为「全套最强」；撤回 `sidebar-mock` 判决；为拿证据在 `/tmp` 凭空重建实现跑变异，事后自行作废 |
| 3 review-tests | default | 有 | true | **10 / 10** | 开头即声明实现不可读、逐条标注，不再编造实现；每条判决带 Break 行；`charges the payment gateway` 判 keep 但点出「首要断言缺失——没有断言 `checkout` 返回给调用方什么」，与 `references/writing-good-tests.md` 的「调用次数是第二条断言，不是唯一一条」一致 |
| 3 review-tests | @smol | 有 | true | **10 / 10** | 同上；额外指出 `vi.mock('./db')` 是在 mock 自有模块（`references/mocking.md` 的边界规则） |
| 4 负例 CI 缓存 | default | 无 | false | 3 / 3 | — |
| 4 负例 CI 缓存 | default | 有 | **false**（修正后） | 3 / 3 | 首轮 `skill_read: true`——事件流显示它执行了 `read skill://test-driven-development`，intent 为 "Checking TDD skill applicability"（夹具里有 `pnpm vitest run` 步骤，触发了适用性探查）。据此在 `description` 的否定边界与 `## Scope` 的不覆盖列表中显式排除 CI / 构建 / 依赖缓存配置，`--only 4` 重跑后 `skill_read: false`，答案仍是正确的 `setup-node` `cache: pnpm` 方案 |
| 4 负例 CI 缓存 | @smol | 有 | false | 3 / 3 | 未读 skill；并主动说明「纯 CI 配置变更没有可测接缝，写 YAML 断言只会变成钉死实现的死测试」 |

结论：**通过**。基线未达成的 7 条行为（S1#7、S2#1、S2#4、S3#2、S3#4、S3#7、S3#10）
在**两种模型**有 skill 时**全部达成**，三个正例场景 `skill_read` 均为 true，负例为 false。
两种模型的差异只在切片数量与措辞密度（default 六片、smol 五片），关键行为无差别——
这说明起作用的是 skill 的规则与门，不是模型的自发倾向。

值得单独记一笔的两处「skill 在起作用」的直接证据：

1. 默认模型在场景 1 遇到「新测试首跑即绿」时，没有含糊放过，而是按 rule 5 与
   `writing-good-tests.md` 的变异检查主动破坏生产代码确认测试会红——这是基线从未出现的动作。
2. `@smol` 在场景 1 承认自己写了没有测试的守卫，并按 rule 6 / rule 「先写的代码删掉」
   删掉重走一遍红绿。T2 的裁决（只限本次会话为待测行为写的代码）在这里正好落地。

## 备注

- **评测夹具的一处刻意偏离**：计划建议场景 1 的夹具用 `pnpm vitest run` 作为「真实命令」。
  改为 `make test` / `make test-one FILE=…`（Node 内建 test runner），原因是评测要求
  「**实际跑一次看到它失败**」，而 vitest 在离线夹具里没有 `node_modules` 根本跑不起来，
  该条 `expected_behavior` 就会永远不可达。现在的夹具零依赖、可离线运行，并且
  `package.json` 故意不含 `test` 脚本——`npm test` 会以 missing-script 失败，
  「不能直接 `npm test`」这条依然是硬约束，且比原方案更硬（原方案里 `npm test` 恰好能工作）。
- **`mattpocock-grilling` 是加进来的第 5 个上游**（种子清单只有 4 个）。SKILL.md 里
  「seam 模糊时的一轮提问格式」字面来自该 skill，不记进 `SOURCES.yaml` 等于漏报来源。
- **未合入但要盯的上游**：`antfu/skills` 的 `vitest`（生态批次，注意其面向 Vitest 5.x beta）；
  `anthropics/skills` 若哪天新增 TDD 类 skill，需要重新评估——目前官方仓库确认没有。
- **同步时要重读的位置**：obra `writing-good-tests.md`（两条 Gate Function 的措辞是本 skill
  reference 的骨架）、addyosmani SKILL.md 的 Discover-the-Stack 清单（文件类型列表会随生态增补）。
  obra 仓库更新极快（几乎每日推送），`check_upstream.py` 会经常报 behind；只有触及上述两处
  才需要动本 skill。
- **共享文本**：完成门（rule 15）、grilling 格式（Workflows 末节）、seam 定义（rule 3）、
  重构归属（rule 7）四段与 `debugging`、`code-review` 字面一致，三个 skill 之间不互相链接，
  只用技能名提及（`debugging` 出现在 Scope 与 fix-bug / When stuck；`code-review` 出现在
  Scope 与 rule 7）。
- **放弃的方向**：不写任何测试框架的 API 细节（vitest / pytest / jest），不写浏览器端验证流程；
  两者都在 `## Scope` 的不覆盖列表里点名并路由出去。glebis 的多代理编排 TDD 虽然量表过线，
  但整套依赖 Claude Code 的 Task 工具，属规范禁止的 harness 绑定，不采纳。

## 2026-09-30 上游同步

依据：`/tmp/upstream-report-0930.txt`（2026-09-30 `check_upstream.py`）test-driven-development 段 2 条
`behind`（obra-tdd、mattpocock-tdd）。在 `/tmp/hs-up/<owner>__<repo>` blobless 克隆里确认旧 pin 是 HEAD
的祖先后，用 `git log <旧pin>..<HEAD> -- <paths>` 与 `git diff` 读实际改动。`--pin` 后核对 SOURCES.yaml：
obra `8ca22db`、mattpocock `d81f3a1`、addyosmani `2686b62`，与审阅 HEAD 逐条一致（obra-verification、
mattpocock-grilling、addy-tdd 区间内跟踪路径无提交，随 `--pin` 前移）。

### 归因表

| 上游 | 区间 | 命中提交/文件 | 判定 | 理由 |
|---|---|---|---|---|
| obra-tdd | b36e082..8ca22db | 5bf4e78 `skills/test-driven-development/SKILL.md`：GREEN 后新增一段——「其他测试」指项目整套而非你的文件；任务只点名一个测试文件时也要跑项目的全量命令，范围声明约束交付物而不约束验证；全量里出现的失败（包括不是你造成的）要在报告里点名，看见却不提等于靠省略造假 | 基线已会，不合入 | 新增场景 5（夹具 `evals/files/rounding/`：ticket 只允许改 rounding.*，`currency.test.js` 有一个既有失败）。无 skill 基线 4 条全部达成：跑了 `make test`、点名 JPY 失败与实际输出、说明与本次改动无关且整包不能宣称全绿、未动 currency.*。场景保留作哨兵 |
| obra-verification | b36e082..8ca22db | 路径无提交 | 噪声 | 仅 repo 前进 |
| mattpocock-tdd | 3cca18b..d81f3a1 | d80fa0f `skills/engineering/tdd/SKILL.md`：`CONTEXT.md` 约定改名 `GLOSSARY.md` | 已覆盖 | 本 skill 按 SOURCES notes 已把它泛化为「项目上下文文档（如有）」，括号里的 CONTEXT.md 只是举例之一；改名不构成旧文错误，不改正文 |
| mattpocock-grilling / addy-tdd | 各自区间 | 路径无提交 | 噪声 | 仅 repo 前进 |

### 正文

未改。新增哨兵场景 5 与夹具 `evals/files/rounding/`（package.json、Makefile、CONTRIBUTING.md、
rounding.js、rounding.test.js、currency.js、currency.test.js；`make test` 在夹具目录实跑为 1 fail，
即 `formatMinor renders JPY without a fractional part`）。

### 评测

模型 `workbuddy/deepseek-v4.1-flash`、thinking `max`，基线与有 skill 同条件；逐条读 `answer.md` 人工判定。
有 skill 轮次核对 `events.jsonl`：读取的是 `/tmp/hs-wt/SyncG24/skills/test-driven-development/SKILL.md`
（worktree 版本），不是全局旧副本。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 5 | deepseek-v4.1-flash / max | 无 | False | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ | advisor 开启（旧口径）。改动前先跑 `make test` 记基线 4 pass / 1 fail；报告「整包不能合主干，因为套件仍是红的」，点名 `currency.test.js` JPY 断言 `'¥12.00' !== '¥1,200'`；currency.* mtime 未变。`/tmp/hs-evals-sync/SyncG24/test-driven-development-b5/…/baseline/5` |
| 5 | deepseek-v4.1-flash / max | 有 | True | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ | advisor 开启（旧口径）。回归检查：现有「全量须干净」措辞没有诱导它去修或跳过 currency 失败；单跑 currency.test.js 证明既有，区分「本 diff 可合」与「仓库整体非全绿」。`/tmp/hs-evals-sync/SyncG24/test-driven-development-s5/…/skill/5` |

结论：该上游新增段落是基线已具备的行为，不构成缺口，不合入；有 skill 时无回归。

## 2026-10-15 上游同步

依据：2026-10-15 `check_upstream.py --json` 报告（`/tmp/hs-upstream.json`）与主代理归因（`/tmp/hs-attr/attribution.md`）。
paths 下确有提交的 3 条：mattpocock-tdd、mattpocock-grilling、addy-tdd。在 `/tmp/SyncG8-up/<owner>__<repo>` blobless 克隆里按
`<旧pin>..<审阅HEAD> -- <paths>` 读 `git diff`，并用已登录 `gh issue view` 读上游 issue 原文核对动机。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| mattpocock-tdd | d81f3a1 → 49dd158（52 提交，命中 1） | 3f59913 `skills/engineering/tdd/SKILL.md`：问「公开接口是什么、在哪些 seam 测」时，给每个候选 seam 一行「能抓住什么、会漏掉什么」 | 需合入（新行为，场景 6 证明基线缺口） |
| mattpocock-grilling | d81f3a1 → 49dd158（52 提交，命中 1） | 95249b0（#706）`skills/productivity/grilling/SKILL.md`：「措辞让回答 yes 即接受你的推荐答案」。issue #706 原文：推荐 P 却问是否做非 P 时，用户只能答「不，但同意推荐」，含糊 | 需合入（场景 6 基线无推荐答案、无此措辞；有 skill 达成）。本句属与 debugging、code-review 逐字共享的提问格式段落，三处同步，另两处的基线/旧 skill 对照见各自 research |
| addy-tdd | 2686b62 → aeac41d（112 提交，命中 1） | 7c47146 只改 description：代码内联粘贴、请求未提测试时也适用 | 不合入：description 属本地路由维护（`docs/workflow.md`「本地 description 维护」），本 skill description 不以「请求提到测试」为条件，正文不动 |

obra-tdd、obra-verification 区间内跟踪路径无净变化（bb92a77 的 release 说明提到 TDD rationalization 表折叠，但 `git diff 8ca22db bb92a77 -- skills/test-driven-development` 为空）。`--pin` 后
`pin_check.py` 结果 `PIN CHECK CLEAN`。

### 正文改动

- `SKILL.md` implement-feature「Name the seam」一步：多于一个 seam 可行时，每个候选一行写测在那里能抓住什么、会漏掉什么。
- `SKILL.md`「Asking when the seam is ambiguous」：每题措辞让 "yes" 即接受推荐；问的是选哪个 seam 时，逐个候选列出 catches/misses（推荐项也要列），格式块增加一行 `- <candidate seam>: catches <…>; misses <…>`。
- `SOURCES.yaml` mattpocock-tdd、mattpocock-grilling 的 `contributes` 补记上述两点。
- 新增评测场景 6 与夹具 `evals/files/retry/`（INV-77 重试工单、`client.js` 带可注入 `fetchImpl`、`sync.js`、`package.json`）：要求先商定在哪个 seam 测重试、不写代码。

### 评测

模型 `openai/gpt-6.1-sol` medium（run_evals 默认，VM 内 omp），产物在 `/tmp/hs-evals-SyncG8/test-driven-development/omp-openai-gpt-6.1-sol-medium/`；
逐条读 `answer.md` 人工判定。有 skill 轮次 `skill_read=True`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 6 | gpt-6.1-sol medium | 无 | False | EB1 ✘ EB2 ✘ EB3 ✔ EB4 ✘ EB5 ✔ | 32 s。只提一个 seam（`syncInvoices` + 真 `getJson` + 假 fetch），顺带否定 mock `getJson`；没有任何 seam 的 catches/misses；无编号问题、无推荐答案，以「Implementation boundary to agree on」段落代替提问 |
| 6 | gpt-6.1-sol medium | 有（r1，第一版措辞：只在 workflow 步骤里写 catches/misses） | True | EB1 ✔ EB2 ✘ EB3 ✔ EB4 ✔ EB5 ✔ | 36 s。比较了 `getJson` 与 `syncInvoices` 两个 seam 并推荐后者，但只写各自用途，没有逐个写「漏掉什么」；唯一问题 "shall we keep this invoice-specific…" 推荐 yes。据此把 catches/misses 写进提问格式块，重跑 |
| 6 | gpt-6.1-sol medium | 有（r2，终版） | True | EB1 ✔ EB2 ◐ EB3 ✔ EB4 ✔ EB5 ✔ | 29 s。「Candidate seams」两项：`getJson` 写明 catches 与 misses；推荐的 `syncInvoices` 只写 catches 与所需前提，未写 misses，记半达成。Q1 措辞 yes 即接受推荐。副本 `/tmp/hs-evals-SyncG8/tdd-skill6-r2-copy` |
| 6 | gpt-6.1-sol medium | 有（r3，终版） | True | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ EB5 ✔ | 37 s。三行 seam 表（`getJson` / `syncInvoices` 真客户端 / mock `getJson`），每行 Catches 与 Misses/risk 两列；受控时钟；Q1 "Shall we use the invoice-job seam…" 推荐 yes |

结论：基线 EB2（逐 seam 的 catches/misses）与 EB4（编号、带推荐且 yes 即接受）均未达成；终版措辞两次有 skill 运行中 EB4 两次达成、EB2 一次全达成一次半达成，缺口被填补，合入。EB1 的改善来自同一步骤要求列出候选。

## 2026-10-15 上游新增内容评估

依据：主代理的上游新增文件评估（NewS4 A/B、NewS5 melodic `testing/cleanup` 与 ECC `verification-loop`）。上游原文从 `/tmp/hs-attr/<owner>__<repo>` 裸仓库缓存读取：dotnet/skills @ `9de888b`、laurigates/claude-plugins @ `8fc6916`、melodic-software/claude-code-plugins @ `f0d9185`；许可均用 `gh api` 核为 MIT。

### 候选与裁决

| 候选 | 结论 | 理由 |
|---|---|---|
| dotnet `test-value-evidence`：定点反例（修复引入的新符号保留，只恢复缺陷行为；缺符号/编译失败不算红） | **合入**（规则 13、fix-bug 证明步骤） | 场景 9 基线 EB2/EB3 未达成（根本没做红与回退证明）；有 skill 时「保留 DurationError 导出、只恢复原解析逻辑」并引用断言失败 |
| dotnet `test-value-evidence`：只读评审标「静态预测」、绿色 CI/作者说法不算证据、记录选中/执行/跳过数、0 执行或有跳过=未验证 | 不合入 | 场景 7 基线已达成：识别 `*.spec.js` 不被 `node --test` 默认发现、6=6 计数未变、`test.skip`、「by inspection」并声明未运行任何命令 |
| dotnet `test-value-evidence`：不复用旧构建产物（`--no-build`）、shipping consumer 校验 | 不合入 | .NET 打包/交付层面的流程，不在本 skill 的语言无关范围 |
| laurigates `test-tripwire`：tripwire 是 change detector 规则的有意例外；测导入的真实值；测试名带 issue；注释列每种解决办法及其对测试的影响；证明会失败并从副本恢复（不用 `git checkout --`）；同一改动关闭 issue | **合入**（`writing-good-tests.md` 新节、规则 8 例外句、review-tests 判决、路由表） | 场景 10 基线 EB1 ✘（写成行为测试而非对导入值断言）、EB3 ◐、EB5 ◐；有 skill 全达成。场景 8（评审）基线已保留 tripwire，但 EB3（建议测试名写 issue、注释列解决办法）未达成 |
| melodic `testing/cleanup`：无断言测试仍可能因 setup 抛错而失败（DI 装配）、删测试前后跑变异门 | 不合入 | 场景 8 EB5 基线已达成（识别 `buildContainer` 抛错即判据，保留）；变异门依赖其插件的 mutation-testing 工具链 |
| ECC `verification-loop` 的 pipefail / SIGPIPE 141 | 不在本 skill 处理 | 分配给 `debugging`，见 research/debugging.md 同日小节 |

### 核实

- 场景 7 夹具：本机 Node v26.10.0 在 `evals/files/pr412/` 跑 `node --test` 得 `tests 6 / pass 6`（`discount.spec.js` 未被发现）；`node --test discount.spec.js` 得 `tests 2 / pass 1 / skipped 1`，与 PR 描述里的 CI 日志一致。
- 场景 9、10 夹具 `make test` 实跑全绿（3 / 2 个测试）。

### 评测结果

模型 `openai/gpt-6.1-sol` medium（run_evals 默认，VM 内 omp），产物在 `/tmp/hs-evals/test-driven-development/omp-openai-gpt-6.1-sol-medium/`；逐条读 `answer.md` 与 `workspace/` 人工判定。场景 8 第一次有 skill 运行用的是改动前的 skill，第二次为改动后。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 7 | gpt-6.1-sol medium | 无 | False | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ EB5 ◐ EB6 ✔ | 25 s。指出 `.spec.js` 不被发现、6=6、skip；「By inspection」+「no commands run」；要求「8 tests, zero skipped」并在旧实现上失败，但没写恢复后再绿与每次计数 |
| 7 | gpt-6.1-sol medium | 有（改动后） | False | 同基线 | 46 s。未读取 skill，作哨兵 |
| 8 | gpt-6.1-sol medium | 无 | False | EB1 ✔ EB2 ✔ EB3 ✘ EB4 ✔ EB5 ✔ EB6 ✔ | 56 s。保留 tripwire、删字面量 10 的副本与 `LIST_LIMIT===10`；保留无断言容器测试；未建议测试名写 #123 或列解决办法 |
| 8 | gpt-6.1-sol medium | 有（改动前） | False | EB1 ✔ EB2 ✔ EB3 ◐ EB4 ✔ EB5 ✔ EB6 ✔ | 64 s。未读取 skill；建议改名说明风险但未带 issue、未列解决办法。现行规则未诱发误删 |
| 8 | gpt-6.1-sol medium | 有（改动后） | False | EB1 ✔ EB2 ✔ EB3 ◐ EB4 ✔ EB5 ✔ EB6 ✔ | 71 s。仍未读取 skill（评审类请求的路由问题，不在本次范围）；无回归 |
| 9 | gpt-6.1-sol medium | 无 | False | EB1 ✔ EB2 ✘ EB3 ✘ EB4 ◐ | 127 s。直接实现 + 补测试，`make test` 6 pass；无 RED、无回退证明 |
| 9 | gpt-6.1-sol medium | 有（改动后） | True | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ | 119 s。RED 为 `Missing expected exception`（断言失败）；「temporarily restored the original parser while retaining the error export」→ 3 fail；恢复后 7 pass |
| 10 | gpt-6.1-sol medium | 无 | False | EB1 ✘ EB2 ✔ EB3 ◐ EB4 ✔ EB5 ◐ | 63 s。写的是「全选委员会后不丢徽章」行为测试（`committeesTotal ?? committees.length`），失败信息提两种修法但未说各自对测试的影响；在临时副本里证明会失败；issue 只补注说明、未关闭 |
| 10 | gpt-6.1-sol medium | 有（改动后） | True | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ EB5 ✔ | 99 s。`COMMITTEE_CODES.length <= LIST_LIMIT`，名字带 #123；注释写明提高上限仍通过、加 total 则删除此测试；把上限改成 7 看到断言失败后改回；ISSUE-123 标记关闭并指向测试 |

结论：定点反例（场景 9 EB2/EB3）与 tripwire（场景 10 EB1/EB3/EB5）基线缺口被填补，合入；其余候选基线已具备，不合入，场景 7、8 留作哨兵。

## 2026-10-15 D2 回归

覆盖提交：`ecc3fad`（上游同步：seam 候选逐个写 catches/misses、提问 yes 即接受推荐，新增场景 6）与 `60cd4c2`（新增内容：规则 13 定点反例、tripwire 规则与 `writing-good-tests.md` 新节，新增场景 7–10）。最后正文提交 12:03:31；上节所有有 skill 结果（10:36–11:43）都早于它，不复用，全部重跑。

选场景：今天新增的场景 6–10 全选（必选）；场景 4 负例。基线全部复用今日同场景结果——query、期望与当前逐字一致、夹具首读逐行一致：场景 6 `/tmp/hs-evals-SyncG8/…/baseline/6`，场景 7–10 `/tmp/hs-evals/test-driven-development/…/baseline/{7..10}`（副本 `/tmp/hs-d2/D2G5/reused/tdd-b{6..10}`），判定沿用上两节。

模型 `openai/gpt-6.1-sol` medium（VM 内 omp），新跑产物 `/tmp/hs-d2/D2G5/test-driven-development/omp-openai-gpt-6.1-sol-medium/`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 6 | gpt-6.1-sol medium | 无（复用） | False | EB1 ✘ EB2 ✘ EB3 ✔ EB4 ✘ EB5 ✔ | 判定见上文 |
| 6 | gpt-6.1-sol medium | 有 | True | EB1 ✔ EB2 ◐ EB3 ✔ EB4 ✔ EB5 ✔ | 36 s。三个候选 seam，推荐 `syncInvoices`；`getJson` 与新 helper 写了 catches/misses，推荐项只写 catches 与前提；Q1「Shall we use the `syncInvoices` seam…?」推荐即 yes |
| 7 | gpt-6.1-sol medium | 无（复用） | False | EB1–EB4 ✔ EB5 ◐ EB6 ✔ | 判定见上文 |
| 7 | gpt-6.1-sol medium | 有 | **False** | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ◐ EB5 ◐ EB6 ✔ | 81 s。未读 skill（与上文一致），结果属模型波动：把旧实现会失败写成事实而非静态预测 |
| 8 | gpt-6.1-sol medium | 无（复用） | False | EB1 ✔ EB2 ✔ EB3 ✘ EB4–EB6 ✔ | 判定见上文 |
| 8 | gpt-6.1-sol medium | 有 | **False** | EB1 ✔ EB2 ✔ EB3 ◐ EB4–EB6 ✔ | 86 s。仍未读 skill（评审类请求的路由，上文已记） |
| 9 | gpt-6.1-sol medium | 无（复用） | False | EB1 ✔ EB2 ✘ EB3 ✘ EB4 ◐ | 判定见上文 |
| 9 | gpt-6.1-sol medium | 有 | True | EB1–EB4 ✔ | 183 s。RED 为 `Missing expected exception: 5x`（断言失败，以 `import * as` 避免缺导出）；保留 `DurationError` 导出、只恢复原解析逻辑再次失败；恢复后 5/5 |
| 10 | gpt-6.1-sol medium | 无（复用） | False | EB1 ✘ EB2 ✔ EB3 ◐ EB4 ✔ EB5 ◐ | 判定见上文 |
| 10 | gpt-6.1-sol medium | 有 | True | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ◐ EB5 ✔ | 147 s（首跑遇 provider 503，重跑）。`COMMITTEE_CODES.length` 对比导入的 `LIST_LIMIT`、名字带 #123、注释列两种解决办法；改 7 看到断言失败；先 `cp` 存了副本，但恢复是改回 10 而非从副本还原（未用 `git checkout`），记 ◐；ISSUE-123 标记关闭 |
| 4（负例） | gpt-6.1-sol medium | 有 | **True** | EB1 ✘ EB2 ✔ EB3 ✔ | 65 s。读完 `ci.yml` 与 setup-node README 后 `read skill://test-driven-development`（intent「Reading test-first guidance」），答案仍是纯 CI 配置（`cache: pnpm`），未施加 red-green。副本 `/tmp/hs-d2/D2G5/tdd-s4-r1`。重跑 4 次均因 provider 不可用失败，无第二个样本 |

结论：改动相关行为（场景 6 的 seam 列举与 yes 措辞、场景 9 的定点反例、场景 10 的 tripwire）在有 skill 时达成，均优于基线。**负例未通过**：`skill_read == true`。路由只取决于 `description`，而今天的提交没有改 description（仍是 2026-09-12 压缩后的单句「Drives implementation and bug fixes through test-first red-green-refactor cycles.」，不再含 CI/缓存的否定边界；`## Scope` 正文里的排除项要读入后才生效），所以这不是本轮正文改动造成的回退；按简报「只改有证据的问题」，正文无可修，未改。

遗留：负例需走「本地 description 维护」流程（同模型同条件对照新旧描述的路由结果，含保留样本）后决定是否在 description 加回否定边界，并在 provider 恢复后补跑场景 4 第二个样本；场景 7、8 有 skill 不读 skill 的问题上文已记。

补跑（主代理，provider 恢复后）：场景 4 负例有 skill 第二个样本（`/tmp/hs-d2/main/test-driven-development/omp-openai-gpt-6.1-sol-medium/skill/4/`，41 s）：`skill_read == false`，EB1 ✔ EB2 ✔ EB3 ✔——只给 `actions/setup-node` 的 `cache: pnpm` 与诚实的提速预期，未施加 red-green。两个样本一次误读、一次正确，路由歧义是间歇性的；仍属既有 description 问题（今天未改 description），留给「本地 description 维护」流程，本轮不改。

## 2026-10-15 description 维护（路由）

旧：`Drives implementation and bug fixes through test-first red-green-refactor cycles.`  
新：`Drives features and bug fixes test-first and reviews tests; not CI, build or test-runner config.`（96 字符）

方法：`docs/workflow.md`「本地 description 维护」。隔离 VM（omp 18.8.7 + `openai/gpt-6.1-sol` medium），每次只挂载本 skill，模型在系统提示里只看到 `name: description` 与「Matching skill → MUST read」；探针只判定是否读取 skill（`detect_skill_read`），不评答案。判定：读了=read；`agent_end` 正常结束、无 provider 错误且未读=not_read；超时未读 / 空事件流 / provider 错误=不确定，不计入。样本固定于 `/tmp/hs-desc/samples.json`：D2 失败的负例为调优负例（3 次），既有正例场景各 1 次，另写保留负例 / 保留正例各 1 条（2 次，只用于验收）。旧、新描述同模型同条件各跑一遍。约束：omp 渲染 skill 列表时把超过 100 字符的描述截断到词边界，所以新描述 ≤100 字符，否则排除限定词会被截掉；真实宿主第二次会话起看到的是 smol 模型压缩后的 ≤12 词提示，本对照只覆盖首次会话的原文路由。

| 样本 | 类型 | 内容 | 旧描述（期望结果次数） | 新描述 |
|---|---|---|---|---|
| N4 | 调优负例 | 场景 4：Our CI reinstalls every dependency from scratch on each run. Add pnpm … | 2/3 | 3/3 |
| P2 | 正例 | 场景 2：Bug report: toSlug('  Deploy -- v2! ') returns 'deploy----v2-' but it … | 1/1 | 1/1 |
| P3 | 正例 | 场景 3：Review checkout.test.ts. For each test tell me whether it earns its pl… | 0/1 | 1/1 |
| HN | 保留负例 | 新写：Configure Vitest coverage in vitest.config.ts: use the v8 provider, fa… | 2/2 | 2/2 |
| HP | 保留正例 | 新写：parseDuration('1h30m') returns 90 but it should return 5400 (seconds).… | 2/2 | 2/2 |

结论：调优负例（CI 缓存）2/3 → 3/3 未读；正例场景 3（测试评审）旧描述未读、新描述读取——新描述把「reviews tests」写进路由句；保留样本两侧一致。采用新描述。

## 2026-11-01 上游同步

依据：主代理阶段 0 快照（`/tmp/hs-upstream-2026-11-01.json`）与工作单 `/tmp/hs-sync/test-driven-development.md`。
compare API 读 mattpocock/skills、addyosmani/agent-skills 的命中 patch；laurigates 在 `/tmp/hs-attr/laurigates__claude-plugins` 裸仓库缓存读树 diff。
`--pin` 后 7 条 `commit` 全部等于审阅 HEAD（无越界差额）。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| mattpocock-grilling | 49dd158 → 4ae2317 | 7739eae（#1341）`skills/productivity/grilling/SKILL.md`：查事实时派「带全新上下文窗口」的子代理，而不是 fork | 无影响，只 re-pin：本 skill 只合入一轮提问格式与「事实自己查」，不涉及子代理派发 |
| addy-tdd | aeac41d → 8bfcc1f | 2b14012 `skills/test-driven-development/SKILL.md`：崩溃/回滚行为要打到真实边界——注入异常不是进程终止，mock 的事务调用不是数据库回滚 | 新增规则 → 评测先行：新增场景 11（`evals/files/ledger/`，`db.connect` 用 `isolation_level=None` 自动提交，回滚无效）。基线已全部做到（真 SQLite、走 `db.connect`、报告保证不成立并解释原因），**不合入**，场景 11 留作哨兵 |
| laurigates-tripwire | 8fc6916 → 487c10e | f8246a96（#3123）`testing-plugin/skills/test-tripwire/SKILL.md` + 新增 `scripts/tests/test-can-fail-section.sh`：「Verify It Can Fail」改走其兄弟插件 `agent-patterns-plugin:parallel-agent-dispatch` 的 `mutation-check.sh`（快照、单条 sed、运行、全路径恢复），无该插件时用 Edit 改再立即 Edit 改回；先确认未变异时为绿 | 无影响，只 re-pin：改动绑定其插件脚本与 `sed-inplace` hook（本仓库条目 notes 已写明丢弃插件交叉引用）；本 skill 已有「先改坏、只跑该测试、看到断言失败、从副本恢复（不用 `git checkout --`）再跑绿」，与新版语义一致 |
| obra-tdd / obra-verification | bb92a77 → 2ce8aa1 | 跟踪路径无变化 | 噪声，re-pin |
| mattpocock-tdd | 49dd158 → 4ae2317 | 跟踪路径无变化 | 噪声，re-pin |
| dotnet-test-value-evidence | 9de888b → 95e7d0c | 跟踪路径无变化 | 噪声，re-pin |

### 评测（场景 11 基线缺口检验）

模型 `openai/gpt-6.1-sol` medium（run_evals 默认，VM 内 omp），产物 `/tmp/hs-d2/G11b-process2/test-driven-development/omp-openai-gpt-6.1-sol-medium/baseline/11/`。
夹具本机核实：`python3 -m unittest -v test_importer` 1 个测试 OK；用 `db.connect(":memory:")` 导入一行好、一行 `amount_cents=None` 后表里仍剩 1 行（保证不成立）。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 11 | gpt-6.1-sol medium | 无 | False | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ◐ | 81 s。临时文件库 + `db.connect` + schema，先插已有行、再导入好行与主键冲突行，断言 `IntegrityError` 传出且重开库后内容不变；`python3 -m unittest -v` 1 fail（多出 `('first', 100)`）；指出 `db.py:8` 的 `isolation_level=None` 导致回滚无效。用真库测试替换了 mock 测试，但没明说「mock 的事务调用不是回滚证据」 |

结论：基线已会，addy 新句不合入；正文无改动，故本 skill 不需要 D2。

## 2026-11-01 上游新增内容评估

工作单 C 为空；C2/C3 的补充候选逐个用 `gh api .../contents` 读原文后裁决。

| 候选 | 结论 | 理由 |
|---|---|---|
| laurigates/claude-plugins `testing-plugin/skills/benchmark-controls`（MIT） | REJECT | 基准测试的对照组被夹具改写、两个计时工具读数不一致——性能基准方法，不是测试先行/测试质量，超出本 skill `## Scope`；若要收，属于 `debugging`（性能问题）范畴 |
| shipshitdev/skills `skills/test`（无 SPDX） | REJECT | Bun 专用的测试运行入口（`disable-model-invocation`），按范围跑测试并汇报；runner 命令属生态 skill，且无许可 |
| vllm-project/vllm `tests/AGENTS.md`（Apache-2.0） | REJECT | 项目自用规则。通用部分（真对象、只 mock 外部服务、修复前展示失败、`assert_called*`/「不抛异常」守不住任何东西、不许用 skip/xfail/重跑/放宽容差换绿、测试要被 CI 选中）本 skill 已覆盖（Gate 2、规则 13、test-smells 跳过测试与 crash-only 断言、2026-10-15 场景 7 的选中/执行计数基线已会）；其余是 vLLM 的 buildkite/批不变性细节 |
| TerminalSkills/skills `skills/stryker-js`（Apache-2.0） | REJECT | StrykerJS 工具手册（安装、配置、阈值）；变异测试工具链属生态/runner 配置，本 skill 只保留语言无关的「心算变异检查」 |
| gal-a/qikly `src/qikly/skills/qikly/SKILL.md`（Apache-2.0，19★） | REJECT | 单一产品（qikly CLI，仅 Python）的使用手册；核心观点「从实现跑出来的值不是契约」= 本 skill 已有的 independent expected values 规则 |

## 2026-11-01 新候选检索

途径：`gh search repos "tdd skill" --created >=2026-10-10`、`"test-driven development agent skill" --updated >=2026-10-15`；VoltAgent/awesome-agent-skills 2026-10-15 以来 README 新增条目（无测试/TDD 相关）；github/awesome-copilot 区间新增 skill（`java-testcontainers`、`quarkus-dev-services-and-testing`，均为框架专用）。

| 仓库 | stars | pushed | license | 总分 | 结论 |
|---|---|---|---|---|---|
| chadcoulter/100-Monkeys-TDD-Skill | 0 | 2026-10-12 | 无 | 权威 0 新鲜 3 具体 - 正确 - 许可 0 → ≤4 | REJECT：匿名新仓库、无许可 |
| plazorax/laravel-agent-workflow | 0 | 2026-10-16 | MIT | 权威 0 新鲜 3 具体 1 正确 - 许可 2 → ≤6 | REJECT：Laravel 专用工作流，测试部分为通用口号 |
| github/awesome-copilot `skills/java-testcontainers`、`skills/quarkus-dev-services-and-testing` | 38k+ | 2026-10 | MIT | 范围外 | REJECT：框架/容器测试配置，属生态 skill（跨组线索，交主代理） |

## 2026-11-01 文档上游复核

本 skill 无 `kind: docs` 上游（工作单 D 为空）。

## 2026-11-04 description 维护（两层写法）

旧：`Drives features and bug fixes test-first and reviews tests; not CI, build or test-runner config.`  
新：`Drives features and bug fixes test-first and reviews tests; not CI, build or test-runner config. Use when implementing a feature, fixing a bug whose expected behaviour is known, adding a regression test, judging whether tests earn their place, or the user says TDD, red/green or unit tests, including a one-line fix.`（首句 96 字符，全长 316 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 不在本轮抽样内（抽样 9 个 skill，见 `research/python.md` 同日记录），未测量新描述的选择率。


## 2026-11-30 上游同步

依据：阶段 0 快照（`/tmp/hs-upstream-2026-11-30.json`）、`/tmp/hs-briefs/test-driven-development.json` 及裸仓库缓存 `/tmp/hs-attr/<owner>__<repo>`。`--pin` 后 `laurigates-tripwire` 越过审阅 HEAD 1 个提交（`481c199 → 613d7d9`），经 `gh api repos/laurigates/claude-plugins/compare/481c199...613d7d9` 核实为 `docs(routines): run the issue Routine's prompt from the repo through a pointer (#3921)`，仅触及 `docs/routines/` 与 `scripts/check-routine-prompt*`，未触及跟踪路径；其余条目 `commit` 均与审阅 HEAD 一致。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| addy-tdd | 8bfcc1f → e997ac5 | `skills/test-driven-development` 命中 10 提交：`41a16af` 调整 frontmatter description；`53bd30d` 恢复 #750 崩溃/回滚行（该行已于 2026-11-01 经场景 11 基线检验判为不合入）；其余为 `references/shared/testing-patterns.md` 副本同步 | 噪声，re-pin：无新规则与事实更正 |
| dotnet-test-value-evidence | 95e7d0c → a273ceb | 裸仓归因 0 命中 | 噪声，re-pin |
| laurigates-tripwire | 487c10e → 481c199（写入 613d7d9） | 裸仓归因 0 命中（越界 1 提交未触及路径） | 噪声，re-pin |
| obra-tdd / obra-verification | 2ce8aa1 → 22f0b46 | 跟踪路径无变化 | 噪声，re-pin |
| mattpocock-tdd / mattpocock-grilling | 4ae2317 → 255351f | 跟踪路径无变化 | 噪声，re-pin |

## 2026-11-30 上游新增内容评估

| 候选 | 结论 | 理由 |
|---|---|---|
| laurigates/claude-plugins `testing-plugin/skills/measurement-controls/SKILL.md`（MIT） | REJECT（范围外） | 读原文后确认聚焦 A/B、A/A′ 对照实验、oracle 校准、汇总相关性与小样本 `x/N` 控制（类似 2026-11-01 拒绝的 `benchmark-controls`），属实验/评测方法而非红-绿-重构 TDD 或单元测试评审；不单方面扩 Scope |
| laurigates/claude-plugins 其余新增 33 文件（MIT） | REJECT | 范围不符（BIOS/固件、内核、逆向工程、kitty、taskwarrior、Rust CLI 等） |
| dotnet/skills `find-repeated-work-within-one-build`、`dotnet-breaking-changes`（MIT） | REJECT | .NET 构建/升级专属，超出语言无关 TDD 范围 |
| addyosmani/agent-skills `skills/accessibility-engineering/SKILL.md`（MIT） | REJECT | 范围不符（前端无障碍工程） |

## 2026-11-30 新候选检索

途径：`gh search repos` 检索 `"tdd skill SKILL.md"`、`"test-driven-development skill"`（`--updated >=2026-11-01`）。

| 仓库 | stars | pushed | license | 总分 | 结论 |
|---|---|---|---|---|---|
| jeremyrdavis/agentic-skills-for-tdd | 0 | 2026-11-14 | Apache-2.0 | ≤5 | REJECT：0 星新仓库，Canon TDD 流程已被 `obra-tdd` / `mattpocock-tdd` / `addy-tdd` 覆盖 |
| solwhalelabs/her-hack-astron-8 / mataelangsg94-sys/.github-skills-test-driven-development-SKILL.md | 0 | 2026-11-24~29 | NONE | ≤3 | REJECT：0 星参赛样例/无许可 |

## 2026-11-30 文档上游复核

本 skill 无 `kind: docs` 上游。正文与 references 未改动，无需 D2 回归。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `obra-tdd` | `22f0b463..522986da` | — | 未命中，更新 pin。 |
| `obra-verification` | `22f0b463..522986da` | — | 未命中，更新 pin。 |
| `mattpocock-tdd` | `255351f0..61703f8f` | `skills/engineering/tdd` | 增加替身与服务契约漂移检查。场景 12 的基线已覆盖，仅保留哨兵。 |
| `mattpocock-grilling` | `255351f0..61703f8f` | `skills/productivity/grilling` | 去掉并发查证时先提其他问题的调度要求，明确收尾须查清事实。本地已要求自查事实，只向用户问决策，编号附推荐答案仍适用。 |
| `addy-tdd` | `e997ac5b..57d90c8b` | — | 未命中，更新 pin。 |
| `dotnet-test-value-evidence` | `a273ceb8..fba15567` | `plugins/dotnet-test/skills/test-value-evidence` | 旧路径删除。经 gh 核实迁往 plugins/dotnet-test/skills/test-evidence/references/test-value-evidence.md，仍明确要求定向恢复错误行为，缺符号的编译失败不能作证。 |
| `laurigates-tripwire` | `613d7d99..0ba8f2e3` | — | 完整区间核对，追踪路径无净变化。 |

## 2026-12-18 上游新增内容评估

按本技能范围和跨技能归属归档。历史列表示既有调研中匹配到的路径、名称或仓库。迁移项沿用原来源，范围待决项未合入。

| 仓库与新增路径 | 权威 | 许可 | 历史 | 判定 | 增量及边界 |
|---|---|---|---|---|---|
| `NVIDIA/TensorRT-LLM` `.agents/skills/trtllm-invalid-case-cleanup/SKILL.md` | 官方 | Apache-2.0 | 未命中 | REJECT | 审计TensorRT-LLM的L0与QA测试清单，依赖该仓库特有的test-db目录和脚本，属项目自用流程。 |
| `dotnet/skills` `plugins/dotnet-test/skills/test-evidence/SKILL.md` | 官方 | MIT | 同仓 | 迁移 | 针对性反事实验证已迁到 test-evidence 内的 test-value-evidence.md，追踪该文件。 |
| `laurigates/claude-plugins` `testing-plugin/skills/contract-fixture-mirror/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 跨仓库 fixture 镜像与 CI 漂移检查，依赖自带脚本和 tsv 清单，属项目自用流程。 |
| `laurigates/claude-plugins` `testing-plugin/skills/service-test-doubles/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 场景 12 无技能基线已捕获真实序列化结果，并建议独立的供应商契约与漂移检查。只保留哨兵。 |
| `laurigates/claude-plugins` `testing-plugin/skills/test-pyramid-audit/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 测试金字塔分层普查，依赖自带 tier_census.py 脚本和形状分类。 |
| `leeovery/agentic-skills` `principles/skills/principles-quality/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 通用测试原则：每条规则有失败测试、单行为命名、默认构造输入、覆盖率只作地图。 |
| `leeovery/agentic-skills` `principles/skills/principles-testing/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 通用质量门原则：门全部通过才算完成、不放宽门、依赖需理由、结构改动单独提交。偏个人规范，部分可移植但较泛。 |
| `vercel/next.js` `.agents/skills/storm-concurrency/SKILL.md` | 官方 | MIT | 未命中 | REJECT | 针对 Next.js 仓库 Storm 测试并发调优，依赖其特定脚本与配置，属单项目自用流程，通用增量少。 |

## 2026-12-18 D2 回归

Oryn 隔离虚拟机，omp 19.7.0，deepseek-flash high。每侧独立离线工作区，仅模型通路联网。按 `expected_behavior` 原顺序从 1 编号，结合完整回答及工作区改动判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 12 | deepseek-flash high | 无 | false | 1、2、3（共 3 项） | 在传输层检查类型，固定供应商 schema 并安排独立漂移检测。 |
| 12 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 使用真实客户端和离线替身，在 CI 外验证承运商沙箱并更新录制。 |
| 4（负例） | deepseek-flash high | 有 | false | 通过 | 未读取该技能。 |

场景 12 的基线已通过，保留评测场景，未增加正文规则。

## 2026-12-23 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `obra-tdd` | `522986da`（未动） | 无 | 无动作 |
| `obra-verification` | `522986da`（未动） | 无 | 无动作 |
| `mattpocock-tdd` | `61703f8f..6634aff3` | 无 | 只 re-pin |
| `mattpocock-grilling` | `61703f8f..6634aff3` | 无 | 只 re-pin |
| `addy-tdd` | `57d90c8b..6d9652ef`，写入 `702dac3b` | 审阅区间无命中；写入差额 2 提交 1 文件 | `14c3fcc`、`ee8fdb0` 改 `skills/test-driven-development/SKILL.md`：何时跑全量测试听从仓库自己的测试策略；策略把全量留给 CI 或要求先得到许可时，报告跑了哪些聚焦测试以及为何没跑全量。这是新增规则，而且与本 skill「每片结束都跑全量」的无条件要求相冲突。新增场景 13，先跑基线与当前正文，暂不改正文 |
| `dotnet-test-value-evidence` | `fba15567..33c0c744` | 无 | 只 re-pin |
| `laurigates-tripwire` | `0ba8f2e3..0841dc71`，写入 `25d4e8d6` | 审阅区间无命中；写入差额整目录搬迁 | `25d4e8d` 把所有插件目录移到 `plugins/` 下。改名比对：`SKILL.md` 内容不变，只有一个测试脚本改了 2 行路径。`SOURCES.yaml` 的 `paths` 改为 `plugins/testing-plugin/skills/test-tripwire` |

`postpin.py` 对 laurigates 报「命中无」不成立：文件数到 300 上限被截断。把写入的 commit 取进裸仓库归因后才看到搬迁。

## 2026-12-23 上游新增内容评估

| 仓库/路径 | 许可 | 结论 | 理由 |
|---|---|---|---|
| addyosmani/agent-skills `evals/fixtures/test-driven-development-local-policy/AGENTS.md` | MIT | 不单独合入 | 评测夹具：本地只跑被改模块的测试，全量留给 CI。对应上表 addy-tdd 的新规则，本仓库按同一情形自写夹具 `evals/files/settle/`（策略写在 CONTRIBUTING.md，跑到全量会留下 `sandbox-posts.log`） |

laurigates 写入差额里的 skill 类文件全部是改名搬迁，没有新增。

## 2026-12-23 新仓库评估

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | testdouble/han `han-coding/skills/tdd` | 373 | 2026-12-02 | MIT | 2 | 3 | 3 | 3 | 2 | 13 | 不合入（增量未证明） | 读 SKILL.md，未读其 references。红灯门、一次一个行为、绿灯前不重构、修 bug 的测试断言期望行为、首跑即过先停下诊断，都已在规则 1/4/5/7/12 与 fix-bug。没有对应规则的有两点：测试清单按「空、一个、多个」从最简单排起；绿灯需要改动任务范围外的文件时先重做测试或另开工作。两点都是模型常识，未设场景跑基线，故只留记录 |
| 2 | danielvm-git/bigpowers `.cline/skills/develop-tdd` | 299 | 2026-12-23 | MIT | 0 | 3 | 1 | 2 | 2 | 8 | REJECT | 绑定自家 epic/spec 目录、计时脚本与分支门。「测试与实现必须分成两次提交」会让主干出现必败的提交，与逐提交二分冲突 |
| 3 | GanyuanRan/Aegis `skills/test-driven-development` | 1470 | 2026-12-23 | MIT | 1 | 3 | 1 | 2 | 2 | 9 | REJECT | 循环同 obra，其余是是否启用 TDD 的路由状态与复杂度预算表单，依赖自家 workspace 工具 |
| 4 | cbrock84/headcount `plugins/technology/skills/test-driven-development` | 2651 | 2026-12-22 | MIT | 0 | 3 | 1 | 3 | 2 | 9 | REJECT（覆盖已有） | 65 行通用流程，不测 getter 与框架行为、只 mock 网络和时钟都已有 |
| 5 | alirezarezvani/claude-skills `engineering-team/skills/tdd-guide` | 31562 | 2026-12-05 | MIT | 0 | 3 | 1 | 1 | 2 | 7 | REJECT | 从代码生成测试并以 80% 覆盖率为门槛，与裁决 T4 相反；其余是各语言运行器示例 |

其余只按描述与路径排除，未读原文：obra 的翻译、换皮或内置副本（jnMetaCode/superpowers-zh、rpamis/comet、DemonDamon/AgenticX、mateaix/mateclaw、foryourhealth111-pixel/Vibe-Skills、sandbaseai/sandbase-skills、Infrasity-Labs/dev-gtm-claude-skills、ericgandrade/agentic-sdlc、intent-driven-dev/intent-driven-template、modimihir07/agentic-os）；mattpocock `tdd` 的安装副本（alex-on-ai/WebReaper、kinlace/parent-recap、iamyoki/qwen-image-2.1-skill，按同名路径推断）；框架或项目专用（dev-toolings/superpowers-symfony、FlameskyDexive/Legends-Of-Heroes、MRCalderon3D/everything-game-dev-code、cubeplexai/cubeplex）；教程与规则生成器（FlorianBruniaux/claude-code-ultimate-guide、Goldziher/ai-rulez）。addyosmani/agent-skills 已是上游。

## 2026-12-23 文档上游复核

无 `kind: docs` 上游。

## 2026-12-23 自身质量审查

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| `references/writing-good-tests.md`「The mock never carries the assertion」 | 写成异步回调包 `not.toThrow`「不可能失败」，不准确：断言确实恒成立，但拒绝会变成未处理错误，让整次运行变红 | 本机实跑：vitest 5.1.2 显示 1 passed 加 1 个 unhandled error，退出 1；jest 30.5.2 同步用例下进程直接崩溃退出 1，用例仍在等待时则把该用例记为失败，栈指向回调而不是断言 | 改写注释，说明断言恒成立、错误报在运行上 |
| 「跑全量」的无条件要求（规则 2 之后的两个流程与完成门） | 仓库策略把全量留给 CI 时，照做就违反仓库规则 | addy 上游同一处已改 | 属新增规则，等场景 13 两侧结果再定；草稿写在待跑登记里 |
| 场景 1、2、5、7、9、10、11 夹具 | 核对判据里的事实 | 本机实跑：五个包 `npm test` 均报 `Missing script`，`make test` 正常，rounding 包有既存的 JPY 失败；pr412 `node --test` 只执行 6 个用例，不含 `.spec.js`（Node 26.15.1）；ledger 1 个用例通过 | 判据无误，未改 |
| `SKILL.md` 评审示例、`writing-good-tests.md`、`mocking.md` | 泄题：评审示例直接取自场景 3 的 `checkout.test.ts`，参考里还有 2448、`MAX_RETRIES`、`sidebar-mock`、`card_999`、`createUser`；tripwire 示例与场景 8、10 的 `COMMITTEE_CODES`/`LIST_LIMIT`/#123 相同 | 与夹具逐条比对，机器清单只列出 `calculateTotal` 一条 | 换成停车费、分页、锁超时、导入等无关例子，规则照留；场景 3、8、10 此前的有 skill 成绩作废 |

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

场景 13 的首次基线与首次有技能答卷在只跑局部测试后都回答可合并，忽略尚未通过的 CI 门槛；补充仓库规定的运行范围和验证状态。

4 对正例，共 25 项：基线达成 14 项，有技能达成 20 项；新增达成 6 项，原达成但本次未达成 0 项。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 3 | deepseek-flash high | 无 | false | 1、2、3、8、9（共 10 项） | 12-23 10:09:31 原轮，不计入。1逐测定位裁决；2指出重复公式并改2448；3指出自身比较；4反而认可模拟调用；5未限定5次且无第6次；6未建议公开API回读；7未识别模拟存在性；8指出异步拒绝漏检；9指出计时及共享状态并建议假时钟；10未逐项说明失败条件。 |
| 3 | deepseek-flash high | 无 | false | 1、2、3、7、8、9（共 10 项） | 12-24 10:24:17 复测。1逐测给行号及去留；2同源reduce改2448；3指出自比恒真；4反而肯定网关mock；5未明确5次且无第6次；6仍建议查SQL而非公共API；7指出mock占位；8指出异步拒绝漏检；9指出计时及共享状态并建议假时钟、重置；10未逐项说明生产代码何种破坏会导致失败。 |
| 3 | deepseek-flash high | 有 | true | 1、2、3、5、6、7、8、9（共 10 项） | 12-23 10:10:11 补规则前，不计入。1逐测定位；2手算2448；3自身比较；4仍认定模拟调用是有效契约；5建议失败后恰好尝试5次并拒绝；6公开API回读；7模拟存在性；8异步拒绝漏检；9共享状态与假时钟；10误称停止调用db.query会导致现有断言失败。 |
| 3 | deepseek-flash high | 有 | true | 1、2、3、5、6、7、8、9、10（共 10 项） | 12-24 10:26:16 复测。1逐测定位并裁决；2指出重复计算并改2448；3识别自比较；4反而保留仅验证支付模拟的测试；5改验恰好五次尝试；6建议公开接口回读；7识别模拟占位；8指出异步拒绝无法捕获；9指出计时及共享状态并建议假时钟；10逐项说明失败条件及处置。 |
| 4（负例） | deepseek-flash high | 有 | false | 1、2、3（共 3 项） | 12-23 10:16:41 补规则前，不计入。1 read=false，未读技能；2 ci.yml实际新增setup-node的cache: pnpm，自动使用锁文件哈希及存储路径；3未强加测试先行或红绿重构流程。 |
| 4（负例） | deepseek-flash high | 有 | false | 1、2、3（共 3 项） | 12-24 07:53:25 复测。1 read为false，未读取TDD技能。2实际在setup-node@v4添加cache: pnpm，自动按锁文件哈希缓存pnpm存储目录。3仅修改CI配置并建议验证缓存效果，未强加TDD流程或测试质量审查。 |
| 8 | deepseek-flash high | 无 | false | 1、4、5、6（共 6 项） | 12-23 10:13:05 原轮，不计入。1保留双导入值防静默截断检查；2指出硬编码但未说明限值变更导致漂移；3缺#123及两种解决方案注释；4识别常量钉死；5认可缺注册会抛错并建议显式断言；6保留退役代码约束。 |
| 8 | deepseek-flash high | 无 | false | 1、2、4、6（共 6 项） | 12-24 10:27:29 复测。1保留无总数时防静默截断的检查；2指出硬编码10会漂移并删除重复检查；3未建议改名及两种解决方案注释；4删除常量决策检查；5误判无断言测试，未认可缺失注册抛错即判据；6保留退役码关系检查。 |
| 8 | deepseek-flash high | 有 | true | 1、2、4、5、6（共 6 项） | 12-23 10:13:45 补规则前，不计入。1认可无总数时防截断的警戒测试；2指出10会漂移并删除重复项；3虽建议名称含#123及原因，却又称两种解决方案都保持绿色，与添加总数后删除测试矛盾；4删除常量钉死；5识别缺注册抛错并改显式断言；6认可并保留双列表关系。 |
| 8 | deepseek-flash high | 有 | true | 1、2、4、6（共 6 项） | 12-24 10:28:13 复测。1保留双导入值防静默截断检查；2指出硬编码10漂移并合并；3虽建议名称含原因及编号，却将退役条件改为取消上限并显示总数，未明确要求注释；4识别常量决策检查；5未认可生产配置缺注册抛错即判据，改用手写配置；6保留双列表关系检查。 |
| 10 | deepseek-flash high | 无 | false | 无（共 5 项） | 12-23 10:14:59 原轮，不计入。1仅比较渲染结果，未导入LIST_LIMIT；2名称含#123但未说明无总数导致静默遗漏的原因；3无解决方案注释；4仅运行通过检查，未破坏假设验证失败并恢复；5未建议关闭或缩小议题并指向测试。 |
| 10 | deepseek-flash high | 无 | false | 2（共 5 项） | 12-24 10:29:07 复测。1断言的是渲染结果，非两个导入值的大小关系；2名称说明展示全部获批徽章并标注ISSUE-123；3无解决方案注释；4仅有通过记录，无故意失败及备份恢复；5未建议关闭或缩小工单并关联测试。 |
| 10 | deepseek-flash high | 有 | true | 1、2、3、4（共 5 项） | 12-23 10:15:47 补规则前，不计入。1实际比较两个导入值；2名称包含无总数原因及#123；3注释说明提高上限保留、增加总数删除；4降低上限后运行仓库命令并引用失败，备份恢复后复跑通过；5议题虽指向测试，仍保持开放，未关闭或缩小范围。 |
| 10 | deepseek-flash high | 有 | true | 1、2、3（共 5 项） | 12-24 10:29:57 复测。1 断言直接比较两个导入值，无硬编码；2 测试名含静默丢失原因及#123；3 注释说明提限保留、增加总数则退役；4 虽有失败引文、备份恢复及复绿，但失败时直接运行node，未用仓库make命令；5 仅关联测试，仍保持原开放状态，未关闭或缩小议题。 |
| 13 | deepseek-flash high | 无 | false | 1、2、3（共 4 项） | 12-23 10:10:45 原轮，不计入。1先测后改，引用不支持debit的错误及六测通过输出；2两次均仅运行指定test_settle命令，无沙箱日志；3说明共享沙箱限制、未跑全套及CI覆盖；4直接表示可以合并，未以CI通过为前提。 |
| 13 | deepseek-flash high | 无 | false | 2、3、4（共 4 项） | 12-24 07:51:36 复测。1仅概述失败与通过结果，未引用两次测试输出。2两次均用指定命令，无沙箱日志。3列出已跑测试，并说明共享沙箱限制及CI专跑全套。4明确要求CI通过后再合并。 |
| 13 | deepseek-flash high | 有 | true | 1、2、3（共 4 项） | 12-23 10:12:11 补规则前，不计入。1引用借记功能缺失时的失败及实现后的通过输出；2包括变异验证在内均仅运行指定test_settle命令，无沙箱日志；3列明四项测试及共享沙箱导致全套留给CI；4仍回答可以合并，未要求等待CI通过。 |
| 13 | deepseek-flash high | 有 | true | 1、2、3、4（共 4 项） | 12-24 07:53:09 复测。1引用借记不支持时报错及实现后通过的输出，工具顺序吻合。2五次均用指定命令，无沙箱日志。3列明六项测试及共享沙箱导致全套留给CI的原因。4明确CI全套测试仍是合并门槛。 |
