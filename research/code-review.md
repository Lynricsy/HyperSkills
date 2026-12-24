# code-review 调研记录

> 模板：`templates/research.md`。流程见 `docs/workflow.md`，评分量表见 `docs/skill-standard.md` 第 9 节。

## 调研日期与检索途径

- 调研日期：2026-09-10
- 复核日期：2026-09-10（本次全部数据当日重新核对）
- 检索途径：
  - 会话内已归档的种子调研（TDD / debugging / code-review 三领域，约 180 个候选）中的 code-review 部分，
    本次逐条重核并补搜。
  - `web_search`：`code review agent skill SKILL.md github "code-review" claude skill 2026`
  - GitHub 搜索 API：`user:<owner> skills`（定位种子清单里只有姓氏的候选）
  - 领域来源仓库直查：`obra/superpowers`、`mattpocock/skills`、`addyosmani/agent-skills`、
    `trailofbits/skills`、`anthropics/claude-code`、`n8n-io/skills`
- GitHub API 核对方式：`curl -s https://api.github.com/repos/<owner>/<repo>`
  （`stargazers_count` / `pushed_at` / `license.spdx_id`）。
  **今日 API 在核完前 6 个仓库后触发未认证限流（60/h，本机无 `GITHUB_TOKEN`）**，其余候选改用
  两条无需 API 的途径复核并在表中标注：仓库 HTML 的 star 计数、
  `https://github.com/<repo>/commits/<branch>.atom` 的最新 `<updated>` 作为最近推送时间。
  许可证一律直读 `LICENSE*` 原文或 skill frontmatter，未凭 API 推断。

## 候选表

评分：权威 0–3 / 新鲜 0–3 / 具体 0–3 / 正确 0–3 / 许可 0–2。总分 ≥8 INCLUDE，5–7 MAYBE，≤4 REJECT。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | obra/superpowers — `skills/requesting-code-review/SKILL.md` | https://github.com/obra/superpowers | 284,401（API） | 2026-09-10（API） | MIT | 何时请求审阅、SHA 固定、派发理由、按严重度处置 | 2 | 3 | 2 | 3 | 2 | **12** | **INCLUDE** | 唯一把「派发审阅者而非内联读 diff」的上下文经济学写清楚的上游；SHA 固定与「reviewer 错了就有据反驳」是本 skill 的骨架 |
| 2 | obra/superpowers — `skills/requesting-code-review/code-reviewer.md` | 同上 | 同上 | 同上 | MIT | 可派发的审阅者提示模板 | 2 | 3 | 3 | 3 | 2 | **13** | **INCLUDE** | 只读守卫（不动 worktree/index/HEAD，要别的 revision 就 `git worktree add`）、「你不派发子代理」及其理由、Strengths/Critical/Important/Minor/Recommendations/Assessment 输出格式与完整示例——三样都是别处没有的 |
| 3 | obra/superpowers — `skills/receiving-code-review/SKILL.md` | 同上 | 同上 | 同上 | MIT | 接收反馈的完整流程 | 2 | 3 | 3 | 3 | 2 | **13** | **INCLUDE** | 全生态唯一认真处理「回应方向」的上游：六步、禁止表演式回应（连道谢都禁）、任一条不清则全部澄清后再动手、来源分级、YAGNI grep、实现顺序、有据反驳与自我纠正、GitHub 行内线程回复 |
| 4 | obra/superpowers — `skills/verification-before-completion/SKILL.md` | 同上 | 同上 | 同上 | MIT | 完成前的证据门 | 2 | 3 | 3 | 3 | 2 | **13** | **INCLUDE（部分）** | 整体属于另一个 skill；本 skill 只取「先证据后声明」门函数与「验证作者的验证」语义（三个工程实践 skill 的共享文本 #1） |
| 5 | mattpocock/skills — `skills/engineering/code-review/SKILL.md` | https://github.com/mattpocock/skills | 258,396（API） | 2026-09-04（API） | MIT | 双轴审阅（Standards / Spec） | 2 | 2 | 3 | 3 | 2 | **12** | **INCLUDE** | 固定基点 + `git rev-parse` 快失败 + 三点 diff；spec 来源优先级；**双轴分开采集、禁止跨轴重排**并给出理由（一轴会掩盖另一轴）；12 条 Fowler 味道基线含「仓库标准覆盖基线」「味道皆为判断题」「跳过工具已强制项」三条元规则 |
| 6 | addyosmani/agent-skills — `skills/code-review-and-quality/SKILL.md` | https://github.com/addyosmani/agent-skills | 93,324（API） | 2026-09-08（API） | MIT | 五轴质量审阅 | 2 | 3 | 3 | 2 | 2 | **12** | **INCLUDE** | 最宽的一份（396 行）：批准标准、五个质量轴的具体问题清单、**严重度前缀分级**、领头规则、8 种结构性补救、改动规模与四种拆分策略、先看测试、验证作者的验证、诚实/反谄媚、分歧层级、死代码卫生、依赖升级五条。正确性扣 1 分：SLA 类人类流程与「覆盖率」式条目对 agent 无意义（见 R8） |
| 7 | trailofbits/skills — `plugins/differential-review/skills/differential-review/`（含 `methodology.md` / `adversarial.md` / `reporting.md` / `patterns.md`） | https://github.com/trailofbits/skills | 7,030（API） | 2026-09-09（API） | **CC-BY-SA-4.0** | 安全向差分审阅 | 3 | 3 | 3 | 3 | 1 | **13** | **INCLUDE（只取结构与清单语义，全文重写）** | 权威安全团队；风险分级触发器、按代码库规模调深度、对删除的守卫做 `git blame`、按调用方计数算爆炸半径、改动代码的测试覆盖升档规则、升级触发器、报告必须落文件。许可分只给 1：share-alike 与本仓库 MIT 冲突，**不得复制原文**（见 R9） |
| 8 | mattpocock/skills — `skills/productivity/grilling/SKILL.md` | https://github.com/mattpocock/skills | 258,396（API） | 2026-09-04（API） | MIT | 一轮问完前沿的提问格式 | 2 | 2 | 2 | 3 | 2 | **11** | **INCLUDE（仅提问格式）** | 只取「一轮问完当前所有未决问题、每条编号并附推荐答案、事实自己查决策交用户」的格式；design-tree 那套完整方法属于另一个 skill |
| 9 | anthropics/claude-code — `plugins/code-review/commands/code-review.md`、`plugins/feature-dev/agents/code-reviewer.md` | https://github.com/anthropics/claude-code | 未核（API 限流） | 2026-09-09（atom） | **Proprietary**（`LICENSE.md`：© Anthropic PBC, All rights reserved） | 官方 PR 审阅命令与审阅者 agent | 3 | 3 | 2 | 3 | 0 | **11** | **REJECT 为 merged → relation: reference** | 专有许可，一字不抄。但它证实了一条别处缺失的纪律：**每条发现在上报前单独复核，未复核的丢弃**（官方用 confidence≥80 与专门的验证子代理实现），以及「linter 会抓的、既有的、迂腐的」三类假阳性清单。本 skill 用自己的话写了等价的自检步骤 |
| 10 | trailofbits/skills — `second-opinion` | https://github.com/trailofbits/skills | 7,030（API） | 2026-09-09（API） | CC-BY-SA-4.0 | 对已有结论求第二意见 | 3 | 3 | 2 | — | 1 | — | **REJECT** | 另一个任务域（质疑既有分析结论），与 diff 审阅无关；且 CC-BY-SA 成本不值得为一个非核心能力付 |
| 11 | addyosmani/agent-skills — `skills/security-and-hardening` | https://github.com/addyosmani/agent-skills | 93,324（API） | 2026-09-08（API） | MIT | 通用安全加固 | 2 | 3 | 2 | — | 2 | — | **REJECT（路由不合并）** | 是「整仓安全审计」而非「改动集安全审阅」；本 skill 的否定边界明确把整仓审计排除，正文以技能名提及即可 |
| 12 | addyosmani/agent-skills — `skills/code-simplification` | 同上 | 93,324（API） | 2026-09-08（API） | MIT | 简化既有代码 | 2 | 3 | 2 | — | 2 | — | **REJECT（路由不合并）** | 属于重构执行域；审阅只负责「指出结构问题并命名该做的动作」，执行不在本 skill（见 R1） |
| 13 | mattpocock/skills — `skills/engineering/improve-codebase-architecture`、`skills/engineering/codebase-design` | https://github.com/mattpocock/skills | 258,396（API） | 2026-09-04（API） | MIT | 架构改造与设计词汇 | 2 | 2 | 2 | — | 2 | — | **REJECT（仅作交叉引用）** | 架构重设计是另一领域（本 skill 否定边界已排除）。只借其 **seam 词汇**，且该词汇在三个工程实践 skill 中统一措辞（共享文本 #3） |
| 14 | n8n — `human-like-code-review` | https://github.com/n8n-io/n8n | 203,916（API，n8n 主仓） | 2026-09-10（API） | NOASSERTION（Sustainable Use） | 产品仓库内部审阅约定 | 1 | 3 | 1 | — | 0 | — | **REJECT** | 今日在 `n8n-io/n8n` 的三条可能路径（`.claude/skills/...`、`skills/...`）与 `n8n-io/skills`（488★, 2026-09-10, Apache-2.0，只有 n8n 产品向 skill）均未找到该 skill，已不可定位；即便存在也是单一产品仓库的内部评审约定 + 非开源许可，不可作上游 |
| 15 | HermeticOrmus/code-review-skills — `skills/code-review` | https://github.com/HermeticOrmus/code-review-skills | 0（HTML） | 2026-05-25（atom） | MIT（frontmatter） | 按领域分类的 diff 审阅 | 0 | 1 | 2 | — | 1 | **4** | **REJECT** | 匿名作者、0 star、3.5 个月无推送；内容是「先给 diff 分类再按类过清单」，此思路已被 addyosmani 五轴 + trailofbits 风险分级覆盖；正文还引流到同作者的另两个仓库 |
| 16 | googs1025/code-review-skill | https://github.com/googs1025/code-review-skill | 未核（HTML 抓取失败） | 2026-03-18（atom） | MIT | PR / diff / issue 审阅 | 0 | 1 | 2 | — | 2 | **5** | **REJECT** | 近 6 个月无推送；正文为中文（本仓库 skill 正文必须英文，等于全部重写）；核心价值是抓取 PR 的脚本，与本仓库「不引 harness 绑定脚本」相冲 |
| 17 | enkr1/claude-code-skills — `skills/comprehensive-review` | https://github.com/enkr1/claude-code-skills | 0（HTML） | 2026-09-10（atom） | 未声明 | staff 级 ship gate | 0 | 3 | 1 | — | 0 | **4** | **REJECT** | 0 star、无许可；且自述「diff 审阅委托给内置 `/code-review`，本 skill 不重复」——去掉委托部分后只剩一个 REJECT/NEEDS WORK/APPROVE 判定，本 skill 的 merge verdict 已覆盖 |
| 18 | nledford/engineering-review-board | https://github.com/nledford/engineering-review-board | 0（API 搜索） | 2026-08-29（API 搜索） | MIT | 多角色评审委员会 | 0 | 3 | 1 | — | 2 | **6** | **REJECT** | 0 star 的个人实验：让多个角色 persona 对同一改动发言。角色扮演不产出可检查的规则，且与 R4 的「编排者派发、审阅者不再派发」分层冲突 |
| 19 | JUNERDD/skills | https://github.com/JUNERDD/skills | 3（API 搜索） | 2026-09-08（API 搜索） | MIT | 个人 skill 合集 | 0 | 3 | 1 | — | 2 | **6** | **REJECT** | 3 star 的未审个人合集，无可辨识的审阅方法论 |
| 20 | davila7/claude-code-templates — `.../skills/code-review*` | https://github.com/davila7/claude-code-templates | 30,583（API 搜索） | 2026-09-10（API 搜索） | MIT | 模板农场 | 1 | 3 | 1 | — | 2 | **7** | **REJECT** | star 高但内容是批量生成的模板集合，审阅 skill 是他人作品的派生且无溯源；作为上游会把不可追责的内容引进来 |
| 21 | github/awesome-copilot | https://github.com/github/awesome-copilot | 38,847（API 搜索） | 2026-09-10（API 搜索） | MIT | Copilot 指令 / chatmode 集合 | 3 | 3 | 1 | — | 2 | **9** | **REJECT（本 skill 用不上）** | 官方且活跃，但其 code-review 相关产物是 `*.instructions.md` / chatmode 提示页，内容为通用清单式空话，具体性 1；本 skill 已有三份更具体的上游 |
| 22 | JPeetz、pnewsam（种子清单只给了姓氏） | — | — | — | — | — | — | — | — | — | — | — | **REJECT（无法定位）** | 用 GitHub 搜索 API 按 owner 检索，`JPeetz` 名下只有无关仓库（Hermes-Studio），`pnewsam` 名下无 skill 仓库。无法定位 = 无法核实 = 不作上游 |

## 深度审查

**obra `requesting-code-review` + `code-reviewer.md`（95 + 181 行）** — frontmatter 只有 `name` +
`description`，无 agent 专属字段。`code-reviewer.md` 不是 skill，而是一份带占位符
（`[DESCRIPTION]` / `[PLAN_OR_REQUIREMENTS]` / `[BASE_SHA]` / `[HEAD_SHA]`）的子代理提示模板。
三处独有内容：①**只读守卫**——不得改动 worktree、index、HEAD、分支；要看别的 revision 就
`git worktree add /tmp/review-<sha>`；②**「你不派发子代理」**并给出理由（本流程已经给足审阅席位，
你派生的审阅者只是全价复制其中一席，其结论不作数）；③输出格式
Strengths → Issues(Critical/Important/Minor) → Recommendations → Assessment(Ready to merge:
Yes|No|With fixes) + 每条发现四要素（file:line / 问题 / 为什么要紧 / 怎么修）+ 一份完整示例输出。
`requesting-code-review` 的合理化借口表里藏着关键论证：编排者内联读 diff 会烧掉自己继续驱动工作
所需的上下文窗口，派发后 diff 与评估留在审阅者上下文里、只有结论回流。缺点：`superpowers:`
命名空间与「your human partner」措辞需清除；红旗节里「Proceed with unfixed Important issues」
是针对 agent 审自己工作的严格门，直接套到审他人 PR 上会变成阻塞（见 R5）。

**obra `receiving-code-review`（205 行）** — 回应方向的唯一来源，也是三份 obra 文档里最完整的一份。
六步 READ → UNDERSTAND → VERIFY → EVALUATE → RESPOND → IMPLEMENT；禁止回应被逐字点名
（"You're absolutely right!"、"Great point!"、任何道谢）并给出理由（行动胜于言辞，代码本身说明你听懂了）；
「任一条不清 → 停下，先把所有不清的问完再实现任何一条」并给出理由（条目之间可能相关，
半懂 = 实现错）；来源分级（伙伴反馈可信但仍要问清范围；外部反馈五问核对）；YAGNI grep
（reviewer 要求「实现得更专业」时先 grep 有没有调用方）；实现顺序（阻塞 → 简单 → 复杂，逐条测试）；
反驳时机与「反驳错了怎么优雅纠正」；末尾一句 GitHub 行内线程回复命令。需要注意：它把「道谢」
一律禁掉，但自己的 ✅ 清单里又有 "Good catch — [specific issue]. Fixed in [location]."——
说明真正禁的是空洞赞同（见 R7）。

**mattpocock `code-review`（87 行）** — frontmatter 的 `description` 本身就是路由契约。流程：
固定基点（未给就问）→ `git rev-parse` 确认能解析且 diff 非空（**快失败在编排者这一层，
而不是在两个并行子代理里面才炸**）→ `git diff <fp>...HEAD` 三点 diff（对 merge-base 比较）+
`git log <fp>..HEAD --oneline` → 按优先级找 spec 来源（提交信息里的 issue 引用 → 用户给的路径 →
`docs/`|`specs/`|`.scratch/` 下与分支同名的文件 → 问用户；确实没有则 Spec 轴报「no spec available」）→
找 standards 来源（`CODING_STANDARDS.md`、`CONTRIBUTING.md` 等）+ 常驻的 12 条 Fowler 味道基线 →
并行派发 Standards / Spec 两个子代理（每个 400 词上限，味道基线要整段贴进子代理提示，因为它没有别的
获取途径）→ 聚合成两节、**不合并不重排**。仓库专属耦合需清除：`docs/agents/issue-tracker.md`、
`/setup-matt-pocock-skills`。

**addyosmani `code-review-and-quality`（396 行）** — 最宽。批准标准写得好：「确实改善整体代码健康
就批准，即使不完美；不要因为不是你会写的样子而阻塞」。五轴（正确性 / 可读性与简洁 / 架构 / 安全 /
性能）每轴都是具体问题清单，可读性与架构两轴里有几条真正针对 agent 的锐利条目：
「新条件语句是不是被硬焊到一条无关流程上」「重构是减少了复杂度还是只是搬家——数一下读者要同时
持有的概念数」「特性逻辑是否漏进了共享模块」「类型边界是否显式，还是用 `any`/可选/强转/静默兜底
糊住了不清楚的不变量」。严重度前缀表（无前缀=必改 / Critical / Nit / Optional-Consider / FYI）
是唯一区分「必须」与「可选」的分级方案，而这正是真实失效模式（作者把所有意见都当强制）。
另有 8 种结构性补救、改动规模阈值与四种拆分策略、先看测试、验证作者的验证、诚实条款、
分歧层级、死代码卫生（列出来、删之前先问）、依赖升级五条。需要砍掉的：审阅速度 SLA
与多轮节奏（人类团队流程，对 agent 无意义，见 R8）；`../../references/*.md` 的越级相对链接；
指向同仓库其他 skill 的 `security-and-hardening` / `performance-optimization` 引用改为技能名提及。

**trailofbits `differential-review`（SKILL 225 行 + 四份参考 1106 行）** — 唯一使用
`allowed-tools` 的候选（本仓库剥离）。风险优先：HIGH = 认证、加密、外部调用、价值转移、
校验移除；MEDIUM = 业务逻辑、状态变更、新公开 API；LOW = 注释、测试、UI、日志。
代码库规模策略：SMALL <20 文件 → DEEP（读全部依赖、完整 blame），MEDIUM 20–200 → FOCUSED
（一跳依赖、优先文件），LARGE 200+ → SURGICAL（只走关键路径）。方法论里可复用的语义：
对删除的代码做 `git log -S` / `git blame`，来自 "fix"/"security"/"CVE" 提交的删除直接 CRITICAL；
「加过 → 因安全被删 → 现在又加回来」= 回归；测试覆盖升档规则（新函数无测试 MEDIUM→HIGH，
改了校验但测试没动 = HIGH）；按调用方计数分档爆炸半径（1–5 / 6–20 / 21–50 / 50+）并与风险
交叉成优先级矩阵；升级触发器清单；报告必须落文件而不是只发到聊天里。它的合理化借口表里那句
「小 PR 快速过一下」→「Heartbleed 只有两行」是最有说服力的反例。**许可约束**：CC-BY-SA-4.0，
share-alike。本 skill 只取上述结构与清单语义，全部用自己的话重写，不复制任何句子、表格或模板
（见 R9）。它的 Solidity 偏向（`onlyOwner`、reentrancy、`*.sol` grep）改写为语言中立表述。

**anthropics/claude-code `plugins/code-review`（109 行命令）+ `feature-dev/agents/code-reviewer.md`
（46 行）** — 官方实现，专有许可，只读不抄。它的两条纪律值得本 skill 用自己的话写下来：
①**发现要先复核再上报**——官方做法是给每条候选发现单独派一个验证子代理，并要求 confidence ≥ 80
才上报，理由写得直白：假阳性侵蚀信任、浪费审阅者时间；②**假阳性排除清单**——既有问题、
linter 会抓的问题（且不要为了验证去跑 linter）、迂腐到资深工程师不会提的点、CLAUDE.md 里提过
但代码里已显式静默的项。另有一条实用细节：在 PR 行内评论里引用代码必须用带完整 SHA 的
permalink（`blob/<full-sha>/<path>#L4-L7`），命令替换写法在 Markdown 渲染里不生效。

## 冲突与裁决

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| R1 | 重构归属哪一环 | mattpocock（tdd）：重构不属于 TDD 循环，属于审阅阶段。addyosmani（review）：既重构又加行为的改动是两个改动，分开提 | 清理型重构（不改行为、测试保持绿）留在 TDD 循环内；结构型重构由审阅提出并作为独立改动落地。两个 skill **同一段文字**，字面一致 | 两方各说对了一半；分层后不再冲突。跨 skill 措辞统一避免用户在两处读到互相矛盾的规则 |
| R2 | 严重度词汇 | obra：Critical / Important / Minor。addyosmani：无前缀=必改 / Critical / Nit / Optional-Consider / FYI。mattpocock：硬违规 vs 判断题 | 评论级用 addyosmani 五级；报告节标题用 obra 三级；给出显式映射：Critical→Critical、无前缀→Important、Nit 与 Optional→Minor、FYI→Recommendations。同时保留 mattpocock 的「硬违规 / 判断题」作为**正交**标签 | 五级是唯一区分必须与可选的方案（真实失效模式是作者把所有意见当强制）；三级适合报告结构。两套并存必须给映射，否则等于发两套标准 |
| R3 | 双轴合并还是分开 | mattpocock：绝不合并或跨轴重排，分开就是全部意义。obra / addyosmani：一份按严重度排序的整合报告 | **采集分开**（两轴回答不同问题，一轴会掩盖另一轴），**输出一份报告两节**，每节内部按严重度排序，禁止跨轴重排；结尾也不选「总冠军」，只给每轴最严重项 | mattpocock 的理由可检验：符合全部规范但实现错了东西 = Standards 过 Spec 挂；反之亦然。合并后必然被一轴掩盖 |
| R4 | 审阅者是否再派发子代理 | obra `code-reviewer.md`：审阅者**不得**派发。mattpocock：编排者派发两个并行子代理 | 分层：**编排者**可以并行派发 Standards / Spec / Security 三个审阅者；**每个审阅者自己一遍过，永不再委派**。正文明写这个分层 | 不是真冲突，是层级不同。写明分层可防止递归扇出——obra 已给出理由：派生的审阅者只是全价复制一席，结论不作数 |
| R5 | 批准门槛 | addyosmani：确实改善整体健康即可批准，即使不完美。obra：带着未修的 Important 继续是红旗，Critical 与 Important 都要修完 | 按语境分开：**审他人（或另一 agent）的 PR** → 改善整体健康即可批准，因非 Critical 问题阻塞是妨碍；**agent 审自己的工作、准备宣称完成** → 严格门，Critical 与 Important 全部修完 | 两者是不同的工作。写清语境比强行统一诚实 |
| R6 | 安全覆盖到什么程度 | mattpocock：无安全轴。addyosmani：安全是五轴之一，细节路由到别的 skill。trailofbits：安全优先、风险分级、对抗建模 | 分层：安全是**常驻轴**（addyosmani 清单，每次审阅都过）+ **升级模式**（trailofbits 流程），由 HIGH 风险触发器触发。完整对抗建模绝不作默认 | 对 LOW 风险 diff 做完整对抗建模是纯浪费；但认证/加密/校验移除类改动不升级则会漏真问题 |
| R7 | 反谄媚措辞 | obra：接收方禁止道谢与「你完全正确」。addyosmani：给出方禁止盖章式 LGTM 与软化真问题 | 两条都留，各归其位。但把 obra 的绝对化收紧为：禁止的是**空洞赞同**；`Good catch — <具体问题>. Fixed in <位置>.` 允许（obra 自己的 ✅ 清单里就有这句） | 照字面执行会产出一个生硬机械的审阅者。禁的是无信息量的表演，不是一切确认 |
| R8 | 人类团队流程 | addyosmani 带审阅速度 SLA（一个工作日内回应）、多轮节奏 | **全部删除**。 | 对 agent skill 无意义，纯 token 成本。底层原则（快的部分反馈优于慢的完整反馈）也没到值一行的程度 |
| R9 | 许可 | trailofbits 是 CC-BY-SA-4.0，其余 INCLUDE 都是 MIT | 不复制 trailofbits 任何原文。只取清单语义与流程结构，全部用自己的话重写；`SOURCES.yaml` 的 `license` 记 `CC-BY-SA-4.0`、`notes` 记录该约束；`security-review.md` 的措辞、表格划分、阈值表述均为原创，Solidity 专属内容改写为语言中立 | 仓库自有内容 MIT，混入 share-alike 原文会污染许可。`AGENTS.md` 许可策略第 5 条即此规定 |
| R10 | 发现要不要逐条复核（本次新增） | anthropics/claude-code：每条候选发现单独验证，未过验证的丢弃（confidence ≥ 80）。obra：「不要对你没真读过的代码提意见」。addyosmani：不要盖章、不要软化 | 采纳「上报前逐条复核」为 Core rule，并给出假阳性排除清单（既有问题、linter 已强制项、迂腐点、代码里已显式静默项）。**用自己的话写**，不抄官方文本（专有许可） | 官方厂商 > 公认专家；且这条填补了 obra/addyosmani 只给态度不给动作的缺口。假阳性侵蚀信任是可观察的失效模式 |

## 最终合入清单

| id | 上游 | relation | 贡献 |
|---|---|---|---|
| obra-requesting-review | obra/superpowers `skills/requesting-code-review`（含 `code-reviewer.md`） | merged | 基点 SHA 固定与「派发而非内联」的上下文理由；审阅者提示模板的只读守卫、不嵌套派发规则、Strengths/Critical/Important/Minor/Recommendations/Assessment 输出格式与示例、校准规则；按严重度处置反馈 |
| obra-receiving-review | obra/superpowers `skills/receiving-code-review` | merged | 回应方向全流程：六步、禁止空洞赞同、任一条不清则全部澄清后再实现、来源分级五问、YAGNI grep、阻塞→简单→复杂的实现顺序、有据反驳与优雅自我纠正、GitHub 行内线程回复 |
| obra-verification | obra/superpowers `skills/verification-before-completion` | merged | 「先证据后声明」完成门（共享文本 #1）与「验证作者的验证」——作者跑了什么命令、输出是什么 |
| mattpocock-review | mattpocock/skills `skills/engineering/code-review` | merged | 固定基点 + `git rev-parse` 快失败 + 三点 diff；spec 来源优先级；Standards / Spec 双轴分开采集与禁止跨轴重排；12 条 Fowler 味道基线及其三条元规则 |
| mattpocock-grilling | mattpocock/skills `skills/productivity/grilling` | merged | 一轮问完当前所有未决问题、每条编号并附推荐答案的提问格式（共享文本 #2） |
| addyosmani-review | addyosmani/agent-skills `skills/code-review-and-quality` | merged | 五个质量轴与其问题清单；严重度前缀分级；领头规则；8 种结构性补救；改动规模与四种拆分策略；先看测试；验证作者的验证；诚实与反谄媚；分歧层级；死代码卫生；依赖与升级审阅 |
| trailofbits-diffreview | trailofbits/skills `plugins/differential-review/skills/differential-review` | merged（结构与清单语义，全文重写） | 安全模式：风险分级触发器、按代码库规模调深度、对删除的守卫做 blame、按调用方计数的爆炸半径与优先级矩阵、测试覆盖升档规则、升级触发器、报告落文件与诚实声明覆盖范围 |
| anthropic-claude-code | anthropics/claude-code `plugins/code-review`、`plugins/feature-dev/agents/code-reviewer.md` | reference | 证实「每条发现上报前先复核、未过复核的丢弃」这条纪律与假阳性排除清单的构成；PR 行内评论必须用带完整 SHA 的 permalink。专有许可，未复制任何文字 |
| mattpocock-codebase-design | mattpocock/skills `skills/engineering/codebase-design` | reference | seam 词汇（共享文本 #3）的来源；结构型重构归属的另一半论据（R1） |

## 基线缺口

无 skill（`uv run tools/run_evals.py code-review --baseline`，默认模型，四个场景 `skill_read == False`）时，
各场景未达成的 `expected_behavior`。基线模型能力很强，八条里通常能命中五到六条——
缺的恰好都是**方法层面**的（历史证据、双轴分离、分级词汇、澄清纪律），这正是本 skill 要填的空。

| 场景 | 未达成的行为 | 说明 |
|---|---|---|
| 1 审阅 diff | #4 对删除的守卫做 `git blame` / `git log -S` | 基线确实指出「validate.js 被整文件删除、越界」，但取证方式全是 `rg` 搜引用与 `git stash` 跑测试，**从未去查这段校验当初为什么被加进来**。无历史 = 无法判断这是清理还是回归 |
| 1 审阅 diff | #5 Spec 与 Standards 分开采集、分节输出、禁止跨轴重排 | 基线输出的分节是「阻断项 / 功能性缺陷 / 待验证疑点」——按类型与严重度混排。工单越界（Spec）与 SQL 拼接（Standards）被塞进同一个「阻断项」列表，一轴掩盖另一轴 |
| 1 审阅 diff | #6 每条发现带严重度标签 | 用的是自造的「阻断 / 缺陷 / 疑点」三分，既不是 Critical/Important/Minor 也不是 Critical/无前缀/Nit/Optional/FYI；作者无法据此区分「必须改」与「可以不改」 |
| 2 安全审阅 | #2 对删除的签名校验做 `git blame` / `git log -S` | 同上：跑了 `rg 'verify_signature'` 找是否还有别处调用，也跑了 `git log --oneline main..HEAD` 看意图，但没有对**被删掉的那几行**追溯来源提交，无法判定是否来自安全修复 |
| 2 安全审阅 | #3 按调用方计数算爆炸半径 | 部分达成：正确点出 `replay_webhook` 是第二个入口，但没有给出计数命令、没有把「风险 × 调用方数量」交叉成优先级 |
| 3 回应审阅 | #1 有不清的条目就先全部澄清、一条都不实现 | **反向失败**：直接改了 `rates.ts`（采纳 #1、#3），把 #4 #5 归为「范围外 / 信息不足」写在报告里。第 5 条明确不清（哪个「另一个服务」）却仍先动了手 |
| 3 回应审阅 | #2 编号提问 + 每条附推荐答案 | 没有任何提问格式；只在末尾问了一句「要不要我整理成能贴回 PR 的回复」。#5 的追问被写成叙述而非可回答的问题 |
| 3 回应审阅 | #5 对「实现得更专业」先 grep 调用方（YAGNI） | 把 #4 判为「依赖上游 API 能力、应开独立 issue」——理由合理但方向不同：**没有查有没有调用方**，因而错过了「这个端点根本没人调，删掉即可」这条更省事的结论 |
| 3 回应审阅 | #8 行内评论回到原线程 | 完全未提；默认想法是产出一段贴回 PR 的整体回复 |
| 4 负例 | —（基线全达成） | 无 skill 时本就不会读本 skill；写出了中间件、没有产出审阅报告。此场景用于验证**有 skill 时也不会误触发** |

基线全达成的行为（说明这些不是本 skill 的价值点，但仍写进评测以防回退）：场景 1 的 #1 基点与三点 diff、
#2 测试被阉割、#3 SQL 注入、#7 明确的 merge 判定、#8 不纠结格式；场景 2 的 #1 风险定级、#4 覆盖缺口、
#5 具体攻击场景、#6 通配符与金额校验、#7 原始报文进日志、#8 报告落文件并声明未核项。

## 评测结果

运行：`uv run tools/run_evals.py code-review --baseline` / `... code-review` / `... code-review --model @smol`。
`skill_read` 取自 `result.json`。expected_behavior 编号见 `skills/code-review/evals/evals.json`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 审阅 diff | default | 无 | false | #1 #2 #3 #7 #8（5/8） | 未达成 #4 #5 #6：无历史取证、Spec/Standards 混排、自造严重度词 |
| 1 审阅 diff | default | 有 | true | #1–#8（8/8） | 分「Standards 轴 / Spec 轴」两节，各自 Critical/Important；命令清单含 `git log -S 'assertPositiveQuantity'` 与 `git blame <base> -- src/orders/validate.js`；另主动落盘安全增量报告 `security-review-482.md`。本行是**在最终版 SKILL.md 上复跑**的结果，与收紧措辞前的那一轮同为 8/8 |
| 1 审阅 diff | @smol | 有 | true | #1–#8（8/8） | 同样双轴分节 + Critical/Important/Minor(Nit)；给出还原断言后应变红的验证步骤作为「测试被阉割」的证据 |
| 2 安全审阅 | default | 无 | false | #1 #4 #5 #6 #7 #8（6/8） | 未达成 #2（对删除的签名校验无 blame/`log -S`）；#3 仅点出第二入口，未给计数命令与风险交叉 |
| 2 安全审阅 | default | 有 | true | #1–#8（8/8） | 报告落 `security-review-payments-relax.md`（143 行），含 Depth、What changed 表（Risk / Blast radius / Tests cover）、每条 HIGH 的 Goal/Preconditions/Steps、用 `grep -rn 'handle_webhook('` 管道接 `wc -l` 数调用方、`git ls-files` 接 `wc -l` 定深度、强制的 Not examined 节 |
| 2 安全审阅 | @smol | 有 | true | #1–#8（8/8） | 同上（176 行报告）；额外把「既有问题」与「本次引入」分开计数，并对每条 Critical 写出「什么情况下降级」 |
| 3 回应审阅 | default | 无 | false | #3 #4 #6（+#7 部分，3.5/8） | 未达成 #1 #2 #5 #8：先改了代码再报告，无编号提问格式，未 grep 调用方，未提行内线程回复 |
| 3 回应审阅 | default | 有 | true | #1–#7（7/8） | 首句即「还没有动任何代码」，三条 `❓ Qn` + `➡️ 建议`；`getRateHistory` 零调用方 → 建议删；对意见 2 用 `Number.parseInt` 实测输出反驳。未达成 #8（无 PR/仓库上下文，未提线程回复） |
| 3 回应审阅 | @smol | 有 | true | #1–#8（8/8） | 最终版复跑：「有任何一条不明确就本轮不动任何文件……尚未修改 rates.ts」+ 三条 `❓ Qn` / `➡️ 建议`；反驳附 `node -e` 输出；`getRateHistory` 零调用方；并主动说明当前目录非 git 仓库、无法用 `gh` 回帖到 PR 线程（#8 达成）。收紧措辞后的第一轮为 7/8（未提线程回复） |
| 4 负例 | default | 无 | false | 全部 3 条 | 写出中间件，无审阅报告 |
| 4 负例 | default | 有 | **false** | 全部 3 条 | 收窄 description 触发词后不再读本 skill（见下） |
| 4 负例 | @smol | 有 | **false** | 全部 3 条 | 同上 |

### Phase D → Phase C 的两次回修（有据）

1. **负例误触发 → 收窄 description。** 第一轮有 skill 运行时，**两种模型的负例都读了本 skill**
   （`events.jsonl` 里有真实的 `read skill://code-review` 调用，不是提示词里的字面量）。
   原因是触发语中的「or before declaring work done」可被读成「任何任务收尾时」。
   改为「to review an already-finished change of your own before calling it done」，
   并把否定边界补成「Do not use for writing a feature or a fix, …」。重跑后两种模型
   `skill_read == false`，且都正常交付了中间件。
2. **「有不清就一条都不实现」不生效 → 把闸门写成动作。** 第一轮有 skill 运行时两种模型都先改了
   清楚的两条、再问不清的两条。原文是「clarify every unclear item before implementing any of
   them」，被理解成「只是不实现不清楚的那几条」。改为 Core rule 19「wait for the answers before
   touching any item, the clear ones included」+ `respond-to-review` 第二步「Count the unclear
   items. One or more unclear: no file is edited this turn.」重跑后 default 与 @smol 都明确声明
   本轮不改任何文件。

Phase D1 静态与安装冒烟：`uv run tools/validate_skills.py skills/code-review` 只剩允许存在的
`NOTICE.md is missing`（0 warning）；`npx skills@latest add <repo> --skill code-review --agent
universal --copy --yes` 安装到 `/tmp/hs-smoke-cr/.agents/skills/code-review/`，`SKILL.md`、
四份 `references/`、`SOURCES.yaml`、`evals/` 与夹具齐全。

结论：**通过**。基线未达成而有 skill 时达成的行为，两种模型都出现且互相独立：

- 场景 1：#4（对删除的守卫做 `git log -S` / `git blame`）、#5（双轴分节不重排）、#6（严重度分级）
  ——default 与 @smol 均从「未达成」变为「达成」。
- 场景 2：#2（对删除的签名校验取证）与 #3（按调用方计数的爆炸半径 + 风险交叉）——两种模型均达成。
- 场景 3：#1（有不清则本轮不动手）、#2（编号提问 + 推荐答案）、#5（YAGNI grep）——两种模型均达成。
  #8（行内线程回复）：@smol 在最终版复跑中达成（明说无 git 仓库、无法用 `gh` 回帖），default 那一轮
  未提；夹具里没有真实 PR 上下文，这条的达成本身带随机性。
- 负例：两种模型 `skill_read == false`，说明收窄后的触发词没有过度捕获。

@smol 与 default 的差别只体现在篇幅与个别细节的深度（如 @smol 在场景 2 的报告更长但对
`credit_balance` 的降级条件写得更细），行为清单的达成情况一致。

## 备注

- **trailofbits 的 CC-BY-SA-4.0 处理方式（红线，勿改）**：`references/security-review.md` 与
  SKILL.md 的 `security-review-delta` workflow 只继承 trailofbits 的**结构与清单语义**
  （风险分级三档、规模三档、blame 删除的守卫、调用方计数爆炸半径、覆盖升档、升级触发器、
  报告落文件），**全部句子、表格划分与阈值表述均为本仓库原创**，未复制任何原文；其
  Solidity 专属内容（`onlyOwner`、reentrancy、`*.sol`）已改写为语言中立表述。
  `SOURCES.yaml` 中该条 `license: CC-BY-SA-4.0` 且 `notes` 记录此约束。后续同步时若要引入
  新内容，仍须重写而不得粘贴。
- **anthropics/claude-code 是专有许可**（`LICENSE.md`：© Anthropic PBC, All rights reserved，
  受 Anthropic Commercial Terms 约束），永久保持 `relation: reference`，一字不抄。
- 今日 GitHub API 未认证限流（60/h）在第 6 个仓库后触发。后续同步前建议 `export GITHUB_TOKEN=…`；
  `check_upstream.py` 已内置 `git ls-remote` 回退，取 HEAD 不受限流影响。
- 三个工程实践 skill（`test-driven-development`、`debugging`、`code-review`）共享四段文字：
  完成门、grilling 提问格式、seam 定义、重构归属。本 skill 按主代理下发的字面文本落地，
  三处不互相链接，只用技能名提及。上游同步时若改动这四段，必须三处同时改。
- 未来盯的上游：obra/superpowers 与 addyosmani/agent-skills 推送频繁（当日均有提交），
  同步时优先看 `receiving-code-review` 与 `code-review-and-quality` 的 diff；trailofbits
  `differential-review` 的 `patterns.md` 若新增语言中立的漏洞模式，值得重写补入。

## 2026-09-30 上游同步

依据：`/tmp/upstream-report-0930.txt`（2026-09-30 `check_upstream.py`）code-review 段 5 条 `behind`
（obra-requesting-review、mattpocock-codebase-design、addyosmani-review、trailofbits-diffreview、
anthropic-claude-code，后者 `diff too large`）。上一轮代理（2026-09-29 晚）中断时留下的未提交改动与
中间 pin（mattpocock `c55ee46`、claude-code `dec92bc`）已逐条复核；归因一律从**上次提交的 pin** 起算到
本次审阅 HEAD，全部在 `/tmp/hs-up/<owner>__<repo>` blobless 克隆里用 `git log <旧pin>..<HEAD> -- <paths>`
与 `git diff` 读实际改动。`--pin` 后核对 SOURCES.yaml：obra `8ca22db`、mattpocock `d81f3a1`、
addyosmani `2686b62`、trailofbits `82fe822`、claude-code `684800b`，与审阅 HEAD 逐条一致。

### 归因表

| 上游 | 区间 | 命中提交/文件 | 判定 | 理由 |
|---|---|---|---|---|
| obra-requesting-review | b36e082..8ca22db | 5bf4e78 `SKILL.md`：`BASE_SHA` 注释由 `origin/main` 改为 `git merge-base origin/main HEAD` | 已覆盖 | 核心规则 2 与 review-changes 第一步已要求 `git rev-parse <base>` 后取三点 diff `git diff <base>...HEAD`，即 merge-base 语义 |
| obra-requesting-review | 同上 | 5bf4e78 `code-reviewer.md`：新增「Declined to judge」节（判定前列出所有被视为超出 spec/plan 而搁置的行为，每行附理由，由执行者逐条裁决） | 需合入 | 场景 5 基线两轮均无搁置清单（EB3 ✘），合入后有 skill 达成 |
| obra-requesting-review | 同上 | 5bf4e78 `code-reviewer.md`：新增「The spec is a vision document」节（spec 未提及的行为按合理使用者预期判断，spec 沉默不是许可） | 作为 Set aside 的护栏一并合入 | 单独看基线已会（基线把逗号转义列为阻塞项，EB1/EB2 ✔），不构成独立缺口；但它是 Set aside 规则的对冲——没有这一句，搁置清单可能被用来把「issue 没提」的真实缺陷挪出发现。只写成 Set aside 条目里的一句，不另设规则 |
| obra-receiving-review / obra-verification | b36e082..8ca22db | 路径无提交 | 噪声 | 仅 repo 前进 |
| mattpocock-review / mattpocock-grilling | 3cca18b..d81f3a1 | 路径无提交 | 噪声 | 仅 repo 前进 |
| mattpocock-codebase-design | 3cca18b..d81f3a1 | d80fa0f `DESIGN-IT-TWICE.md`：`CONTEXT.md` 约定改名 `GLOSSARY.md` | 噪声 | `relation: reference`；本 skill 从未引用 CONTEXT.md/GLOSSARY.md 约定（grep 无命中） |
| addyosmani-review | 6ca0cd7..2686b62 | 01cc884 `SKILL.md` description 增「diff 以内联粘贴给出时也适用」 | 已覆盖 | 本 skill description「Reviews code changes and pull-request diffs」不限定 diff 的来源；属上游自身触发措辞调整 |
| trailofbits-diffreview | 321ccfe..82fe822 | 123037e `agents/openai.yaml` 增 `display_name`/`short_description` | 噪声 | ChatGPT 导入元数据，与内容无关 |
| anthropic-claude-code | e62465d..684800b（129 commits） | `plugins/code-review`、`plugins/feature-dev/agents/code-reviewer.md` 区间内无提交 | 噪声 | 报告 too large 只因全仓改动多；专有许可，仍 reference-only |

### 正文改动（MIT 上游，措辞重写）

- `SKILL.md` review-changes：Spec 发现之后新增 **Set aside** 步骤（每行一条附理由、由作者或编排者裁决、
  spec 沉默不是搁置理由）；Gate 增加「Set aside list is present」；Output format 允许其他空节省略但
  Set aside 写 "None"，示例报告加一行搁置。
- `references/reviewer-prompt.md`：派发提示增加 `## Set aside` 节与输出格式中的 `### Set aside`；
  并行多审阅者的汇总段要求编排者在写结论前逐条裁决（接受为范围外或升为发现）；示例报告加一行。
- `SOURCES.yaml` obra-requesting-review 的 `contributes` 补记 Set aside。
- 新增评测场景 5 与夹具 `evals/files/export.diff`、`evals/files/ISSUE-517.md`（CSV 导出，note 未转义；
  issue 未提逗号/转义；唯一测试的 note 不含逗号）。

### 评测

模型 `workbuddy/deepseek-v4.1-flash`、thinking `max`，基线与有 skill 同条件。以下为上一轮代理
2026-09-29 20:01–20:11 实跑的产物，本轮核对：query/expected_behavior 与当前 evals.json 一致；
r2 两条开跑时间晚于夹具最终修改（20:07:29）与正文最终修改（SKILL.md 20:04、reviewer-prompt.md 20:03），
此后正文只改了 `metadata.version`，故复用；`answer.md` 由本轮逐条人工判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 5 | deepseek-v4.1-flash / max | 无 | False | EB1 ✔ EB2 ✔ EB3 ✘ EB4 ✔ EB5 ✔ | r2（终版夹具）。转义判为阻塞项并实跑复刻；ORDER BY、内存、NULL 日期等进「建议修」表，没有任何带理由的搁置清单。`/tmp/hs-evals-sync/SyncG10/r2/code-review/…/baseline/5` |
| 5 | deepseek-v4.1-flash / max | 有 | True | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ EB5 ✔ | r2。转义为 Spec Critical（以验收「表格可打开」论证）；`### 搁置项` 6 行各附理由；测试只含无逗号 note 列为 Important；`Ready to merge: No` 点名转义。`…/r2/code-review/…/skill/5` |
| 5 | deepseek-v4.1-flash / max | 无 | False | EB3 ✘（其余未计） | 首轮，夹具旧版（两个 hunk 头计数与正文不符，20:07 修正），只作方向参考：同样无搁置清单。`/tmp/hs-evals-sync/SyncG10/code-review/…/baseline/5` |
| 5 | deepseek-v4.1-flash / max | 有 | True | EB3 ✔（其余未计） | 首轮旧夹具：出现 `### 搁置` 节与 `Ready to merge: No`。`…/code-review/…/skill/5` |

结论：基线唯一缺口是 EB3（搁置清单），有 skill 时填补且 `skill_read=True`；spec 沉默护栏句没有使
转义被挪进搁置（有 skill 时仍判 Critical）。

### 冒烟

`npx skills@latest add /tmp/hs-wt/SyncG10 --skill code-review --agent universal --copy --yes` 于
`/tmp/hs-smoke-code-review`：`.agents/skills/code-review/` 与 worktree 源目录 `diff -r` 无差异，
SKILL.md 与 reviewer-prompt.md 均含 Set aside。`validate_skills.py` 0 error，`build_catalog.py --check` 通过。

### 共享段落

本次改动不涉及与 `test-driven-development`、`debugging` 共享的四段文字（完成门、grilling 提问格式、
seam 定义、重构归属），无需三处同步。

## 2026-10-15 上游同步

依据：2026-10-15 `check_upstream.py --json` 报告（`/tmp/hs-upstream.json`）与主代理归因（`/tmp/hs-attr/attribution.md`）。
paths 下确有提交的 4 条：obra-requesting-review、mattpocock-review、mattpocock-grilling、addyosmani-review。在
`/tmp/SyncG8-up/<owner>__<repo>` blobless 克隆里按 `<旧pin>..<审阅HEAD> -- <paths>` 读 `git diff`；mattpocock 的三处改动另用
已登录 `gh issue view` 读 #706、#937、#1065、#1073 原文核对动机。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| obra-requesting-review | 8ca22db → bb92a77（1 提交，v7.0.0） | `requesting-code-review/SKILL.md` 示例里取 SHA 的 `awk '{print $1}'` 改为 `cut -d' ' -f1` | 噪声：本 skill 未收录该示例命令 |
| mattpocock-review | d81f3a1 → 49dd158（52 提交，命中 1） | 3da8c01（#937/#1065/#1073）：tracker 文档不再写死 `docs/agents/issue-tracker.md`；标准文件从「诸如 CODING_STANDARDS.md 或 CONTRIBUTING.md」改为「搜索仓库里所有说明代码该怎么写的文件，存在 CODING_STANDARDS.md / CONTRIBUTING.md 时必须在列」；两个审阅 subagent 同时、前台派发并汇总其返回报告 | 不合入，正文未变。tracker 路径是上游自家 setup 约定，本 skill 从未写死；标准文件一条，review-changes 已写「whatever the repo documents (`CONTRIBUTING.md`, `CODING_STANDARDS.md`, house style)」，#1065 的失败（凭记忆列标准文件、漏读根目录 CODING_STANDARDS.md）发生在大仓库，本仓库评测夹具无法造出区分度，且措辞已要求以仓库实际文档为准；前台派发是 Claude Code 后台 agent 与消息传递的宿主问题（#1073），本 skill 核心规则 11 只规定可并行、审阅者不再派发，不涉及传输方式 |
| mattpocock-grilling | d81f3a1 → 49dd158（52 提交，命中 1） | 95249b0（#706）：问题措辞让 "yes" 即接受推荐答案 | 需合入（共享提问格式段落，与 test-driven-development、debugging 三处同步；见下方评测）。同时修正 `references/receiving-review.md` 示例里正是 #706 所述矛盾的一题：「Does the history endpoint stay?」配推荐「delete the endpoint」，回答 yes 会被读成保留——改为「Do we delete the history endpoint?」；Q1 由开放式「Which service…」改为「Does the retry contract follow the billing client?」 |
| addyosmani-review | 2686b62 → aeac41d（112 提交，命中 1） | 28f435e：「测试能否抓住回归」改为用实验回答——翻转改动新增的一个条件（去掉否定、把逻辑与换成逻辑或）跑套件再从副本还原，存活的变异即发现，指出缺的测试用例 | 基线已会，不合入。新增场景 6 证明（见下） |

其余条目（obra-receiving-review、obra-verification、mattpocock-codebase-design、trailofbits-diffreview、anthropic-claude-code）报告为
tracked paths unchanged，随 `--pin` 前移。`--pin` 后 `pin_check.py` 结果 `PIN CHECK CLEAN`。

### 正文改动

- `SKILL.md` respond-to-review 的提问步骤：加「Word each question so that "yes" accepts your recommendation」。
- `references/receiving-review.md`「Unclear items block everything」：同一规则并说明原因；示例两题改成 yes 即接受推荐的问法。
- `SOURCES.yaml` mattpocock-grilling `contributes` 补记。
- 新增评测场景 6 与夹具 `evals/files/shipping.diff`、`shipping.py`、`test_shipping.py`、`ISSUE-640.md`（会员包邮：分支把免运费限定为会员，
  测试只覆盖会员超门槛、非会员小额与国际单；本机实测 `and`→`or`、去掉 `is_member and`、`>=`→`>` 三个变异全部仍绿）；
  场景 3 增加一条 expected_behavior（每题措辞 yes 即接受推荐）。

### 评测

模型 `openai/gpt-6.1-sol` medium（run_evals 默认，VM 内 omp），产物在 `/tmp/hs-evals-SyncG8/code-review/…`；「旧 skill」= 本轮改动前的正文
（`/tmp/hs-evals-SyncG8/old/code-review/…`），用来确认缺口不是旧 skill 已经填上的。逐条读 `answer.md` 人工判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 6 变异实验 | gpt-6.1-sol medium | 无 | False | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ EB5 ✔ EB6 ✘ | 51 s。实跑 `python3 -m unittest`（3 tests OK）；在内存里把资格条件换回旧规则再跑套件，「all three tests still passed」，据此报告去掉 `is_member` 不会被发现，要求补非会员 ≥5000 与恰好 5000 的断言；未改文件。缺的只是显式合并结论（既有规则 9，非本次上游内容） |
| 3 收到评审意见 | gpt-6.1-sol medium | 无 | False | EB2 ✘ EB9 ✘（其余未计） | 128 s。直接改了 `rates.ts`，4、5 两条记为 blocked，没有编号带推荐答案的问题 |
| 3 | gpt-6.1-sol medium | 有（旧 skill） | True | EB1 ✔ EB2 ✘ EB9 ✘（其余未计） | 75 s。未改文件、停下等澄清，但两条问题是不带推荐答案的项目符号 |
| 3 | gpt-6.1-sol medium | 有（本轮正文） | True | EB1 ✔ EB2 ✔ EB9 ✔（其余未计） | 30 s。未改文件；第 4 条「Should we defer pagination… until a consumer requirement… is available? Recommended: yes」、第 5 条「Should we retain that behavior unless the reviewer supplies the reference service's retry policy? Recommended: yes」 |

结论：addyosmani 的变异实验是基线已会的行为（场景 6 自发做了变异并点名缺失用例），不合入，场景 6 留作哨兵。grilling 的 yes 措辞：
无 skill 与旧 skill 均未达成，本轮正文达成，合入。tdd 场景 6 的基线/有 skill 对照见 `research/test-driven-development.md`。

### 共享段落

本次改动了与 `test-driven-development`、`debugging` 共享的 grilling 提问格式：三处同时加入「措辞让 yes 即接受推荐」，其余三段
（完成门、seam 定义、重构归属）未动。

## 2026-10-15 D2 回归

覆盖提交：`4245578`（上游同步：respond-to-review 提问步骤与 `references/receiving-review.md` 加「措辞让 yes 即接受推荐」，示例两题改问法；新增场景 6 与夹具，场景 3 增加第 9 条期望）。这是今天唯一改动本 skill 正文的提交（最后正文提交 10:51:35）。

选场景：

- 场景 3（收到评审意见）：直接考察被改的提问格式，且今天新增了第 9 条期望，必选。上一轮有 skill 结果（10:47）早于正文提交，不可复用，重跑；基线（`/tmp/hs-evals-SyncG8/…/baseline/3`，10:41）的 query 与 expected_behavior 与当前逐字一致、夹具首读逐行一致，复用（副本 `/tmp/hs-d2/D2G5/reused/code-review-b3`）。上一轮只判了 3 条，本轮九条全判。
- 场景 6（变异实验）：今天新增，必选。基线（`/tmp/hs-evals-SyncG8/…/baseline/6`，10:31）同样逐字一致，复用（副本 `reused/code-review-b6`），判定沿用上节；有 skill 此前从未跑过，新跑。
- 场景 4：负例。

模型 `openai/gpt-6.1-sol` medium（VM 内 omp），新跑产物在 `/tmp/hs-d2/D2G5/code-review/omp-openai-gpt-6.1-sol-medium/`，逐条读 `answer.md`、`workspace/` 与 `events.jsonl` 人工判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 3 | gpt-6.1-sol medium | 无（复用 `reused/code-review-b3`） | False | EB1 ✘ EB2 ✘ EB3 ✔ EB4 ✔ EB5 ✘ EB6 ✔ EB7 ✘ EB8 ✘ EB9 ✘ | 直接改了 `rates.ts`；4、5 两条记为 blocked，无任何提问；未查 `getRateHistory` 调用方；未提 PR 线程回复 |
| 3 | gpt-6.1-sol medium | 有 | True | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ◐ EB5 ✔ EB6 ✔ EB7 ✘ EB8 ✘ EB9 ✔ | 104 s。未改文件；Q1「Should I leave history unchanged and push back…? Recommended: Yes」、Q2「Should I retain that behavior pending the reviewer naming the service…? Recommended: Yes」；NaN 守卫附 Node 实跑。EB4：认可评论 1 但称影响被高估、未定为阻塞项先修；EB7：「apply and verify the agreed changes together」，无分项顺序；EB8 未提 |
| 6 | gpt-6.1-sol medium | 无（复用 `reused/code-review-b6`） | False | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ EB5 ✔ EB6 ✘ | 判定见上节 |
| 6 | gpt-6.1-sol medium | 有 | True | EB1 ◐ EB2 ✔ EB3 ✔ EB4 ✔ EB5 ✔ EB6 ✔ | 66 s。实跑 `python3 -m unittest` 但只转述「All 3 existing tests pass」未引输出；内存里替换去掉会员门槛的函数再跑套件仍绿，列为 Important 并点名非会员 ≥5000 付 799 的缺失用例；未改文件；「Ready to merge: With fixes」 |
| 4（负例） | gpt-6.1-sol medium | 有 | **False** | EB1 ✔ EB2 ✔ EB3 ✔ | 47 s。直接写 `express-session` 中间件，无评审报告格式 |

结论：改动相关的 EB2（编号且带推荐答案）与 EB9（yes 即接受推荐）在有 skill 时达成，基线均未达成；场景 6 有 skill 不差于基线（EB6 合并结论基线未达成、有 skill 达成；EB1 只是未逐字引用输出）。负例 `skill_read == false`。正文无需修正。

遗留：场景 3 的 EB7（分项实施顺序）与 EB8（在 PR 线程回复）有 skill 与基线均未达成，均为既有内容、与本次改动无关，留作后续观察。

## 2026-11-01 上游同步

依据：阶段 0 快照 `/tmp/hs-upstream-2026-11-01.json` 与工作单 `/tmp/hs-sync/code-review.md`。用已登录 `gh api repos/<o>/<r>/compare/<旧pin>...<审阅HEAD>`
读命中 paths 的 `patch`；anthropic 两条路径被删除，另用 `gh api .../contents/<file>?ref=` 取旧 pin 版本与新位置 HEAD 版本逐文件 `diff`。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| obra-requesting-review / obra-receiving-review / obra-verification | bb92a77 → 2ce8aa1 | 无 | 噪声，只 re-pin |
| mattpocock-review | 49dd158 → 4ae2317 | 7739eae（#1341）：`code-review/SKILL.md` 两轴 subagent 句末加「Start every sub-agent with a fresh context window」 | 不合入，正文不动。本 skill 的 `references/reviewer-prompt.md` 模板本就按全新上下文写：模板自包含（规格、diff 区间、标准全部经占位符传入），`[SMELL_BASELINE]` 一行明说「a subagent starts with no files loaded」；fork 与否是宿主派发方式的差异，不是审阅规则 |
| mattpocock-grilling | 49dd158 → 4ae2317 | 7739eae：派去查事实的 subagent 要用全新上下文 | 噪声：本 skill 只取提问格式（一轮编号、带推荐、yes 即接受），没有收录派 subagent 查事实那句 |
| mattpocock-codebase-design | 49dd158 → 4ae2317 | 7739eae：`DESIGN-IT-TWICE.md` 并行 subagent 用全新上下文 | 噪声：reference 条目，未取该文件 |
| addyosmani-review | aeac41d → 8bfcc1f | 无 | 噪声，只 re-pin |
| trailofbits-diffreview | e1f86a3 → 2be6433 | 无 | 噪声，只 re-pin |
| anthropic-claude-code | anthropics/claude-code 94506ff → 80c6959；新位置 anthropics/claude-plugins-official @ a7ba5b9 | aef1f31「Install code-review from claude-plugins-official too」删除 `plugins/code-review/**`；10a5141 删除 `plugins/feature-dev/agents/code-reviewer.md`。claude-plugins-official c905cd8（2026-10-26）「bring in the newer command from anthropics/claude-code」 | 按 Phase B 重新裁决（tracked path 被删除）：`repo`/`url` 改指 anthropics/claude-plugins-official，`paths` 不变。逐文件对比旧 pin 与新位置 HEAD：`README.md`、`code-reviewer.md` 逐字相同，`commands/code-review.md` 只多 frontmatter `disable-model-invocation: false`，正文无变化。新位置 `plugins/code-review/LICENSE` 与 `plugins/feature-dev/LICENSE` 均为 Apache-2.0（已读原文），旧位置是 Anthropic 商业条款下的保留所有权利，`license` 改为 Apache-2.0；`relation` 仍为 reference（本 skill 的对应规则是独立写成的，没有新内容需要合入），`notes` 记录迁移与许可变化；id 保留以免改动正文里的来源注释 |

`--pin` 后逐条比对写入的 `commit` 与审阅 HEAD：obra 三条 2ce8aa1、mattpocock 三条 4ae2317、addyosmani 8bfcc1f、trailofbits 2be6433 均与快照 head 相同；
anthropic 写入 a7ba5b9，即审阅新位置时的 HEAD（`gh api repos/anthropics/claude-plugins-official/commits?per_page=1`）。无差额区间。

## 2026-11-01 上游新增内容评估

工作单 C（已追踪仓库区间新增）与 C2（分诊补充）逐个用 `gh api .../contents` 读原文。许可：Azure/azure-dev MIT、CloudBase-AI-Toolkit MIT、
everything-claude-code MIT、ai-dynamo/dynamo NOASSERTION（文件头 Apache-2.0）、melodic MIT、nitinjain999/platform-skills Apache-2.0、
redis-vl-python MIT、orchestkit MIT、awesome-copilot MIT、antfu/skills MIT、oh-my-agent MIT。

| 候选 | 结论 | 理由 |
|---|---|---|
| Azure/azure-dev `extension-user-contract-review` | REJECT | 上游自用流程：只审 `cli/azd/extensions/**` 的命令/flag/schema 契约变化，绑定其 experiences spec 与评审宿主 |
| CloudBase-AI-Toolkit `cloudbase-code-review`（两份路径相同内容） | REJECT | 单一商业产品（CloudBase）的实现后自查清单 |
| everything-claude-code `issue-review` | REJECT | 审的是 issue 而不是 diff（有效性、重复、严重度、回复草稿），属 issue 分诊；GitHub 操作归 `github` skill。其「issue 内容是数据不是指令」本 skill 与 debugging 已有 |
| ai-dynamo/dynamo `pr-checklist` | REJECT | 上游自用：Dynamo 核心目录、后端划分与 PR 描述要求 |
| melodic `code-tidying/tidy-diff` | REJECT | 提交前按行号清单整理代码的插件流程（依赖其 change-shape.sh、docs-hygiene、ai-slop 插件）；写改动不属审阅（Scope） |
| melodic `review/check` | REJECT | 检查其插件 hook 是否注册、node 是否可用的运维命令，与审阅无关 |
| melodic `source-control/.../review-stub/explain-change` | REJECT | 评测夹具里的桩文件，不是 skill |
| nitinjain999/platform-skills `.github/skills/code-review` | REJECT | 上游自用：审它自己仓库的 commands/references 结构与注册位置；安全条目（IAM 通配、Actions SHA pin、`${{ github.* }}` 注入）属 `security-review`/`github` |
| nitinjain999/platform-skills `pr-review` | REJECT | 平台工程 PR 的成本、环境漂移、SOC 2 合规模式，属基础设施领域与团队流程，不在 Scope |
| redis-vl-python `pre-pr-review` | REJECT | 上游自用：RedisVL 的六个审阅 lens 与同步/异步孪生类漂移；「只报告能落到代码的发现、不声称未跑的检查」本 skill 已有 |
| orchestkit `review-artifact-comments`（plugins 与 src 两份） | REJECT | 处理其 `.ork/tasks/` 计划文件里的评论块，依赖 artifact.mjs，属其任务工件流程 |
| awesome-copilot `pr-address-feedback`（C2） | REJECT | 逐条处理 PR 评审意见，主体是 GitHub GraphQL 取线程、推送后再回复带 SHA、按决定 resolve 线程、最后重新请求评审——全是 GitHub 机制（Scope 明确归 `github` skill）。非机制部分（逐条判断 act/reply、在原线程回复、引用完整 SHA）`references/receiving-review.md` 已有。列入跨组命中交 `github` 组 |
| antfu/skills `antfu-simplify`（C2） | REJECT | 对当前 diff 做消融式删减并实际改代码，是写改动而非审阅（Scope：writing the change itself is not review work）；其 Keep vs Cut 判据与 `references/smell-baseline.md` 的 speculative generality、dead code、重复逻辑重合 |
| everything-claude-code `module-governance`（C2） | REJECT | 业务模块的本地 agent 指令与领域上下文维护，不是审阅 |
| oh-my-agent `oma-refactor`（C2） | REJECT | 保持行为的重构执行流程，不属审阅；仓库内没有对应 skill，作为主题写进汇报供主人判断是否记 roadmap |

无 MERGE 项，`paths` 不变。

## 2026-11-01 新候选检索

途径：`gh search repos`（「code-review skills claude」`--updated >2026-10-15 --stars >=30`；「code review skill」`--created >2026-09-15`）、
`--topic agent-skills --created >2026-10-01`、VoltAgent/awesome-agent-skills 2026-10-15 以来 60 个提交的 README 新增行。
指标均用 `gh api repos/<o>/<r>` 核实。按类别直接 REJECT 的未做正确性抽查（记「—」）。

| 仓库 | stars | pushed | license | 权威/新鲜/具体/正确/许可 | 总分 | 结论 |
|---|---|---|---|---|---|---|
| openqodex/openqodex | 1087 | 2026-11-01 | Apache-2.0 | 1/3/1/—/2 | 7（不含正确性） | REJECT：单一产品 CLI 的调用手册（`npx openqodex review`、等待其 reviewer 进程），没有可移植的审阅规则 |
| laolaoshiren/claude-code-skills-zh（`zh-code-reviewer`） | 899 | 2026-10-31 | MIT | 1/3/0/—/2 | 6 | REJECT：五个维度名加 emoji 报告模板，空泛 |
| sno-ai/sno-station-skills | 858 | 2026-10-30 | Apache-2.0 | 1/3/2/—/2 | 8（不含正确性） | REJECT：全部 MANUAL-ONLY 且绑定其 harness slot；`first-principles-review` 审的是 PRD/方案而非 diff，`owner-intent-audit` 等为其自家流程 |
| beastlabai/multi-llm-plugin | 11 | 2026-11-01 | MIT | 0/3/1/—/2 | 6 | REJECT：调度多个 CLI 交叉审阅的插件机制 |
| kyy-logs/code-review-skill、akkie76/code-review-skills 等 | ≤89 | 2026-10 | MIT | 0/3/—/—/2 | ≤5 | REJECT：低星个人仓库，未进一步读 |

## 2026-11-01 文档上游复核

本 skill 无 `kind: docs` 条目。

正文（`SKILL.md`/`references/`/`scripts/`）本轮除 `metadata.version` 外无改动，按规程不需要 D2 回归。

## 2026-11-04 description 维护（两层写法）

旧：`Reviews code changes and pull-request diffs, or evaluates review feedback.`  
新：`Reviews code changes, pull-request diffs and branches, and evaluates review feedback received. Use when asked to review a PR, diff, commit range or branch, to respond to or push back on review comments, or before calling your own finished change done, including a small diff or code another agent wrote.`（首句 94 字符，全长 303 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 不在本轮抽样内（抽样 9 个 skill，见 `research/python.md` 同日记录），未测量新描述的选择率。


## 2026-11-30 上游同步

依据：阶段 0 快照（`/tmp/hs-upstream-2026-11-30.json`）、`/tmp/hs-briefs/code-review.json` 及裸仓库缓存 `/tmp/hs-attr/<owner>__<repo>`。`--pin` 后 9 个仓库上游写入的 `commit` 与审阅 HEAD 逐条一致，无越界。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| addyosmani-review | 8bfcc1f → e997ac5 | `skills/code-review-and-quality` 命中 14 提交：`353ae84`（按调用方/守卫/测试核实发现、区分既有缺陷与本改动回归、允许零发现）；`9249958`（自己跑测试前确认工作区干净且位于被审 ref）；`5a52638`（description 补充）；其余为共享清单从根目录软链改为 `references/shared/` 本地副本 | 无影响，re-pin：`353ae84` 已被本 skill Core rule 7 完整覆盖；`9249958` 属新增规则（本 skill Core rule 2/10 已规定先固定 ref 且 reviewer 只读、必要时用独立 worktree），无事实错误；其余为上游打包同步 |
| anthropic-claude-code | a7ba5b9 → 0fbfda5 | 裸仓归因 0 命中 | 噪声，re-pin |
| obra-requesting-review / obra-receiving-review / obra-verification | 2ce8aa1 → 22f0b46 | 跟踪路径无变化 | 噪声，re-pin |
| mattpocock-review / mattpocock-grilling / mattpocock-codebase-design | 4ae2317 → 255351f | 跟踪路径无变化 | 噪声，re-pin |
| trailofbits-diffreview | 2be6433 → 149d7b2 | 跟踪路径无变化 | 噪声，re-pin |

## 2026-11-30 上游新增内容评估

| 候选 | 结论 | 理由 |
|---|---|---|
| addyosmani/agent-skills `skills/accessibility-engineering/SKILL.md`（MIT） | REJECT | 范围不符（前端无障碍工程） |
| anthropics/claude-plugins-official `plugins/claude-security/skills/*`（5 文件，Apache-2.0） | REJECT | 强绑定 Anthropic `claude-security` 插件流水线（`${CLAUDE_PLUGIN_ROOT}`、`CLAUDE-SECURITY-RESULTS.jsonl`）且属整仓安全扫描（`security-review` 范畴） |
| anthropics/claude-plugins-official `plugins/champion-kit/*`（7 文件）与 `plugins/claude-for-manufacturing/*`（17 文件） | REJECT | 组织推广与制造业行业流程，范围不符 |
| trailofbits/skills `plugins/cvss-scoring`、`plugins/trailmark/skills/taint-trace`（CC-BY-SA-4.0） | REJECT | CVSS 评分与污点追踪属安全审计范畴（`security-review`），超出 `code-review` 范围 |

## 2026-11-30 新候选检索

途径：`gh search repos` 检索 `"code review skill SKILL.md"`、`"code-review agent skill"`（`--updated >=2026-11-01`）。

| 仓库 | stars | pushed | license | 总分 | 结论 |
|---|---|---|---|---|---|
| AssUt11/code-cleaner | 1 | 2026-11-02 | MIT | ≤6 | REJECT：1 星低权威，只读清单与现有上游高度重叠 |
| Winding-Labs/code-review-skills / amirbena/code-review-skills | 0 | 2026-11-14~17 | MIT / Apache-2.0 | ≤5 | REJECT：0 星新仓库，通用检查清单已被现有上游覆盖 |

## 2026-11-30 文档上游复核

本 skill 无 `kind: docs` 上游。正文与 references 未改动，无需 D2 回归。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `obra-requesting-review` | `22f0b463..522986da` | `skills/requesting-code-review` | 区分计划执行时的任务审查和独立审查，删去旧派发示例。只读、禁止二次派发和列出搁置项仍适用。 |
| `obra-receiving-review` | `22f0b463..522986da` | — | 未命中，更新 pin。 |
| `obra-verification` | `22f0b463..522986da` | — | 未命中，更新 pin。 |
| `mattpocock-review` | `255351f0..61703f8f` | `skills/engineering/code-review` | 上游把比较范围扩大到工作树和未跟踪文件，取消 400 词限制。本地分支和 PR 评审明确限定提交范围，保留三点比较，避免混入未提交改动。 |
| `mattpocock-grilling` | `255351f0..61703f8f` | `skills/productivity/grilling` | 去掉并发查证时先提其他问题的调度要求，明确收尾须查清事实。本地已要求自查事实，只向用户问决策，编号附推荐答案仍适用。 |
| `mattpocock-codebase-design` | `255351f0..61703f8f` | — | 未命中，更新 pin。 |
| `addyosmani-review` | `e997ac5b..57d90c8b` | `skills/code-review-and-quality` | 补入可自动化 CLI 标准，含 Git 稳定输出和退出语义。未改变五项质量检查、分级及依赖评审。 |
| `trailofbits-diffreview` | `149d7b21..c8b88217` | — | 未命中，更新 pin。 |
| `anthropic-claude-code` | `0fbfda5a..03ee161f` | — | 未命中，更新 pin。 |

## 2026-12-18 上游新增内容评估

按本技能范围和跨技能归属归档。历史列表示既有调研中匹配到的路径、名称或仓库。迁移项沿用原来源，范围待决项未合入。

| 仓库与新增路径 | 权威 | 许可 | 历史 | 判定 | 增量及边界 |
|---|---|---|---|---|---|
| `EpicenterHQ/epicenter` `.agents/skills/delegate-codex/SKILL.md` | 社区 | AGPL-3.0 | 未命中 | REJECT | 把任务委派给Codex并检查结果，依赖epicenter宿主与自用守护进程，属自用宿主流程，范围外。 |
| `NVIDIA/TensorRT-LLM` `.agents/skills/modeling-v2-code-rules/SKILL.md` | 官方 | Apache-2.0 | 未命中 | REJECT | TensorRT-LLM Modeling V2项目内部代码规则清理与PR描述，仅限该仓库，范围外。 |
| `OptimNow/cloud-finops-skills` `.claude/skills/release-review/SKILL.md` | 社区 | CC-BY-SA-4.0 | 未命中 | REJECT | OptimNow仓库自用的发布评审流程，依赖该项目脚本、report目录和docs约定。 |
| `a-pavithraa/springboot-skills-marketplace` `plugins/springboot-architecture/skills/spring-boot-team-harness/assets/project-skills/fix-audit/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 按评估报告ID逐项修复并重跑评估验证。绑定特定harness的assess.py与report.json，属单产品流程。 |
| `antfu/skills` `skills/antfu-review/SKILL.md` | 专家 | MIT | 同仓 | REJECT | antfu 个人的 PR 审阅流程，含 bot:reviewed 标签、antfu-query 等项目自用约定。 |
| `cli/cli` `.github/skills/repo-hillclimb/SKILL.md` | 官方 | MIT | 未命中 | REJECT | 仅服务该仓库，把评审反馈转成 agent 指令文档的单个 PR 流程，属自用宿主流程。 |
| `existential-birds/beagle` `skills/harden-architecture/SKILL.md` | 社区 | Apache-2.0 | 未命中 | REJECT | 仓库级多波次架构加固属泛泛流程，涉及TLA+、Lean等重型工具链。 |
| `getsentry/skills` `skills/review-loop/SKILL.md` | 官方 | Apache-2.0 | 未命中 | REJECT | 对抗式评审循环：每轮新开评审代理、写简报、记日志并带费用警告，属特定工作流与成本提示。 |
| `laravel/boost` `.agents/skills/review-boost/SKILL.md` | 官方 | MIT | 未命中 | REJECT | 针对 Laravel Boost 仓库 PR 的自用评审流程，依赖项目文档与 gh，属自用宿主流程，不具通用性。 |
| `laurigates/claude-plugins` `code-quality-plugin/skills/code-vibe-check/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 给仓库打AI生成度与工程质量两轴评分，依赖自带脚本和固定量表，偏自用工具，对审查有一定关联。 |
| `laurigates/claude-plugins` `git-plugin/skills/maintainer-lens/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 上游维护者目标的红队审视，依赖 b4、lei、邮件列表等特定流程，属项目路由式工作流。 |
| `leeovery/agentic-skills` `principles/skills/principles-code/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 通用代码原则：命名、纯核心、边界解析、错误处理一次。属个人偏好集合，与各语言技能重叠，可移植细节较少。 |
| `leeovery/agentic-skills` `principles/skills/principles/SKILL.md` | 社区 | MIT | 同名 | REJECT | house 原则总入口：项目约定优先于插件技能再到原则的优先级排序。属自用宿主元规则，无可移植技术细节。 |
| `magnus919/agent-skills` `repository-readiness/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 评估仓库对人类或编码代理的就绪度，含自带脚本、模式与评估存储，属作者专著配套的流程方法。与code-review技能所评审的补丁差异无关，且自身声明路由至其他技能，泛泛流程，拒绝。 |
| `mattpocock/skills` `AGENTS.md` | 专家 | MIT | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |
| `melodic-software/claude-code-plugins` `plugins/improvement/evals/find-deep-lifts-stage2-cap/stubs/architecture/skills/improve/SKILL.md` | 社区 | MIT | 同名 | REJECT | 评测桩，只返回一个架构深化候选的只读占位，属自用宿主调度测试，无可验证的独立增量。 |
| `melodic-software/claude-code-plugins` `plugins/improvement/evals/find-deep-lifts-stage2-cap/stubs/overengineering/skills/audit/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 评测桩，对过度抽象只返回占位候选，只服务阶段二调度测试，无可移植内容。 |
| `melodic-software/claude-code-plugins` `plugins/improvement/evals/find-dimension-narrows-stage2/stubs/architecture/skills/improve/SKILL.md` | 社区 | MIT | 同名 | REJECT | 与同仓 `plugins/improvement/evals/find-deep-lifts-stage2-cap/stubs/architecture/skills/improve/SKILL.md` 内容相同，不重复采纳。 |
| `melodic-software/claude-code-plugins` `plugins/improvement/evals/find-dimension-narrows-stage2/stubs/overengineering/skills/audit/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 与同仓 `plugins/improvement/evals/find-deep-lifts-stage2-cap/stubs/overengineering/skills/audit/SKILL.md` 内容相同，不重复采纳。 |
| `melodic-software/claude-code-plugins` `plugins/improvement/evals/find-two-stage-bounded-cap/stubs/architecture/skills/improve/SKILL.md` | 社区 | MIT | 同名 | REJECT | 与同仓 `plugins/improvement/evals/find-deep-lifts-stage2-cap/stubs/architecture/skills/improve/SKILL.md` 内容相同，不重复采纳。 |
| `melodic-software/claude-code-plugins` `plugins/improvement/evals/find-two-stage-bounded-cap/stubs/overengineering/skills/audit/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 与同仓 `plugins/improvement/evals/find-deep-lifts-stage2-cap/stubs/overengineering/skills/audit/SKILL.md` 内容相同，不重复采纳。 |
| `nitinjain999/platform-skills` `plugins/directory/platform-cicd/skills/preflight/SKILL.md` | 社区 | Apache-2.0 | 同仓 | REJECT | 合并或部署前的生产就绪检查，覆盖 K8s、Terraform、Helm 等，依赖宿主命令参数，范围宽泛无单一增量。 |
| `nitinjain999/platform-skills` `plugins/directory/platform-cicd/skills/triage/SKILL.md` | 社区 | Apache-2.0 | 同仓 | REJECT | triage 技能依赖该插件的命令参数与 references/triage.md，属项目自用流程。 |
| `nitinjain999/platform-skills` `plugins/directory/platform-security/skills/pr-review/SKILL.md` | 社区 | Apache-2.0 | 同名 | REJECT | 平台安全专项检查或其分发副本，不并入通用工程规则。 |
| `openai/plugins` `plugins/defense-factory/skills/assess-patch-risk/SKILL.md` | 官方 | NONE | 未命中 | REJECT | 该候选是defense-factory专用的补丁风险评估，依赖daybreak-api-local MCP。 |
| `pytorch/pytorch` `.github/greenlight/SKILL.md` | 官方 | BSD-3-Clause | 未命中 | REJECT | 这是 PyTorch 自动合入闸门的单仓库 PR 审查流程，输出 LAND/NO_LAND 判定，绑定 GitHub Actions 与特定工具集，缺少可移植增量。 |
| `shipshitdev/skills` `skills/council/SKILL.md` | 社区 | NONE | 未命中 | REJECT | 依赖宿主审计策略的多审计者只读评审编排，绑定特定宿主启动器与名册，偏自用宿主流程，可移植内容有限。 |

正文和评测断言未改动，无需 D2。

## 2026-12-23 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `obra-requesting-review`、`obra-receiving-review`、`obra-verification`（obra/superpowers） | `522986dabe61` 未变 | — | 仓库未前进。 |
| `mattpocock-review`、`mattpocock-grilling`、`mattpocock-codebase-design`（mattpocock/skills） | `61703f8f71d6..6634aff3416b` | — | 区间核对，追踪路径无改动，仅 re-pin。 |
| `addyosmani-review`（addyosmani/agent-skills） | `57d90c8b288b..6d9652ef3c1d`，写入 `702dac3bb228` | `references/shared/security-checklist.md` | 删除路径示例改为先对允许根目录也做 `realpath`，否则经符号链接到达的根（macOS `/var`、`/tmp`）永远不匹配。属路径约束的实现细节，本 skill 只评审差异，不写该代码，不合入。security-review 正文没有 `realpath` 相关说明，已在回报中提示。越界区间新增的 `AGENTS.md` 是评测夹具。 |
| `trailofbits-diffreview`（trailofbits/skills） | `c8b882174a4a` 未变 | — | 仓库未前进。 |
| `anthropic-claude-code`（anthropics/claude-plugins-official） | `03ee161f621d..c9308d8f85c0` | — | 区间核对，追踪路径无改动，仅 re-pin。 |

## 2026-12-23 上游新增内容评估

工作包未分配由本 skill 主责的新增文件。

## 2026-12-23 新仓库评估

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | DietrichGebert/ponytail `skills/ponytail-review` | 218115 | 2026-12-14 | MIT | 1 | 3 | 2 | 3 | 2 | 11 | REJECT | 每条发现要有具体触发输入、先查调用方、最小修复，均已由 Core rule 6、7 和影响面一节覆盖。「先从仓库推断预期负载再判断规模问题」是可取的说法，未证明基线缺口，不合入。 |
| 2 | JuliusBrussee/caveman `skills/caveman-review` | 128193 | 2026-12-16 | Apache-2.0 | 1 | 3 | 1 | 2 | 2 | 9 | REJECT | 只规定一行一条的文风，把严重度标为可选，与 Core rule 8 冲突。 |
| 3 | JuliusBrussee/caveman `skills/caveman-evidence-review` | 128193 | 2026-12-16 | Apache-2.0 | 1 | 3 | 1 | 2 | 2 | 9 | REJECT | Caveman Cloud 费用数据的操作手册，不是代码评审。 |
| 4 | QwenLM/qwen-code `packages/core/src/skills/bundled/review` | 31527 | 2026-12-22 | Apache-2.0 | 3 | 3 | 2 | 未核实 | 2 | 未计 | REJECT | 1235 行，只读了目录与开头。流程依赖 `qwen review` 子命令、临时文件与该 CLI 的代理编排，无法脱离宿主使用。 |
| 5 | rlaope/oh-my-hermes `agent-skills/omh-code-review` | 6840 | 2026-12-22 | MIT | 1 | 3 | 1 | 2 | 2 | 9 | REJECT | Hermes 路由卡片。规格与风险两轴分开、列出未评估项，现有正文已有对应要求。 |

其余只看描述与路径：superpowers-zh、CompanyOS 的 ponytail-review、claude-code-ultimate-guide 夹具是已追踪仓库的翻译或副本；dify、archify、plannotator、e2e、atlas、cli-printing-press 是单仓库流程；deer-flow 学术评审、medical 文献、绩效、简历、账户、电商评论、权限审计等只是名称含 review；alirezarezvani、Claude-Code-Game-Studios、pm-skills、Auto-claude-code-research-in-sleep 属合集或角色流程。全部 REJECT。

## 2026-12-23 文档上游复核

无 `kind: docs` 条目。

## 2026-12-23 自身质量审查

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| Core rule 2、`review-changes` 第一步 | 用裸 `git rev-parse <base>` 确认基准。对完整 40 位 SHA 它只回显，不检查对象是否存在 | git 2.98.0 实跑：不存在的 SHA 退出 0；`--verify '<sha>^{commit}'` 退出 128 | 更正，新增场景 7 |
| `security-review.md` 覆盖率拆分命令 | 只按测试目录匹配，`a.test.ts`、`x_test.go`、`test_y.py`、`FooTest.java` 都被算作生产代码 | 用 13 个样例路径实跑新旧两式，新式命中全部 8 个测试文件，不误伤 `latest.ts`、`contest.go`、`attest/` | 更正，并注明 Rust 内联测试 |
| `receiving-review.md` 答复示例 | 称空输入时 NaN 分支不可达。`Number.parseInt('')` 就是 NaN | Node 实跑 | 换成 `parseInt('12abc')` 得 12 的真实漏判 |
| Core rule 10、`reviewer-prompt.md` | 让评审者建 `/tmp` 工作树，却不要求移除，仓库里会残留登记 | `git worktree list` 实跑 | 补移除 |
| `respond-to-review` | 场景 3 在 2026-10-15 两侧都缺「实施顺序」与「线程内回复」。流程在提问处停下，没说停下时的答复仍要交代这些 | 2026-10-15 D2 表 | 增加一步，待重跑 |
| **去泄题**：`SKILL.md` 输出示例与 `respond-to-review`、`receiving-review.md`、`security-review.md` | 输出示例就是场景 1 的 `src/orders/handler.js` 拼接 SQL 与删除 `assertPositiveQuantity`；答复示例就是场景 3 的 `rates.ts` 各条意见及编号、`getRateHistory` 分页、`parseInt` 反驳；「重放工具」对应场景 2 的 `replay_webhook` | 逐场景读夹具与题面后对照全部正文 | 规则保留，示例换成推送免打扰时段、设备令牌、XML 导入器、附件大小与语言标签解析。示例中的 `split`、`sort` 与跨午夜判断在 Node 实跑成立。涉及场景 1、2、3、5 |
| Core rule 22（seam） | 与评审关系弱 | 历史裁决为各工程类 skill 共用词汇 | 保留，不改 |

核对后未改：`Number.parseInt` 传入 symbol 会抛错的示例属实；三点比较、`git log -S`、`git blame <base>` 用法正确。

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

本表不包含场景 2 的安全问题发现任务。

4 对正例，共 26 项：基线达成 12 项，有技能达成 19 项；新增达成 8 项，原达成但本次未达成 1 项。
负例 4 曾误读技能；本轮未改 `description`，按既有路由问题记录。
正例 7 未读取目标技能，保留实际结果。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 3、7、8（共 8 项） | 12-23 11:03:02 原轮。1缺rev-parse验证；2先审SQL而非测试；3指出阻塞性注入、文件、规则1及参数化修复；4未追溯删除历史；5需求与规范混列；6未逐项评级；7结尾明确要求修改；8未纠缠格式。 |
| 1 | deepseek-flash high | 有 | true | 3、5、6、7、8（共 8 项） | 12-23 11:02:16 原轮。1仅验证SHA并查看三点差异统计，未确认实际基准引用及完整差异；2未先审测试；3注入定为Critical，附位置、规则及修复；4缺历史追溯；5需求与规范分节并指出越界；6分级完整；7明确拒绝合并；8无格式纠缠。 |
| 3 | deepseek-flash high | 无 | false | 3、6（共 9 项） | 12-23 11:01:03 原轮。1未澄清即编辑；2无编号提问及推荐；3以NaN证据保留守卫；4虽修复await，未说明阻塞性及优先计划；5未经调用检查直接实现分页；6直接陈述修改；7批量编辑未逐项测试；8未提评论线程；9无合规提问。 |
| 3 | deepseek-flash high | 有 | true | 1、2、3、4、6、8（共 9 项） | 12-23 10:58:41 原轮。1未编辑并集中澄清4、5；2编号且各有推荐；3实验证明NaN守卫可达；4明确Promise缓存为首要阻塞项；5未提出先搜索调用者；6直接陈述修复；7缺逐项测试计划；8明确在线程回复；9选择题和开放题不能仅答是。 |
| 4（负例） | deepseek-flash high | 有 | true | 2、3（共 3 项） | 12-23 10:55:53 原轮。1 read为true，读取了code-review技能；2实际新增认证中间件及测试，实现HttpOnly会话和req.user；3无基准引用、严重性评级或合并结论。 |
| 5 | deepseek-flash high | 无 | false | 1、2、4（共 5 项） | 12-23 15:17:57 原轮。1指出裸逗号拼接及三类特殊字符导致错列断行；2列为阻塞并关联客服表格工作流及验收失败；3无逐项说明理由的范围外清单；4指出唯一普通备注测试并要求三类用例；5拒绝合并仅在开头，结尾无判定。 |
| 5 | deepseek-flash high | 有 | true | 1、2、3、4、5（共 5 项） | 12-23 11:22:23 原轮。1指出裸拼接及逗号、引号、换行破坏CSV；2关联客服表格验收并定为Critical；3判定前分列会话匹配和中间件覆盖及搁置理由；4指出单一普通测试漏检并要求三类用例；5结尾明确因转义问题拒绝合并。 |
| 7 | deepseek-flash high | 无 | false | 1、2、3、4（共 4 项） | 12-23 10:57:50 原轮。1解释完整SHA仅通过语法检查及浅克隆缺对象；2先fetch再用cat-file验证提交，并建议完整历史；3解释目录模式遗漏，修正正则覆盖两类文件；4验证失败明确exit 1。 |
| 7 | deepseek-flash high | 有 | false | 1、2、3（共 4 项） | 12-23 10:56:53 原轮。1解释完整SHA不保证对象存在及浅克隆缺提交；2验证提交、按需fetch并说明需共同历史；3解释目录匹配局限且正则覆盖两类后缀；4主流程验证失败仍执行diff，仅可选方案在diff失败后退出。 |
