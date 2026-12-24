# git-workflow 调研记录

> 模板：`templates/research.md`。流程见 `docs/workflow.md`，评分量表见 `docs/skill-standard.md` 第 9 节。

## 调研日期与检索途径

- 调研日期：2026-09-11
- 复核日期：2026-09-11
- 检索途径：
  - `web_search`：`"git worktree rebase merge conflict agent skill SKILL.md github"`
  - 路线图种子（`docs/roadmap.md` 波次 7 `git-workflow` 行）
  - VoltAgent/awesome-agent-skills、addyosmani/agent-skills
  - 官方组织仓库：`github/awesome-copilot`、`getsentry/skills`、`microsoft/skills`、`anthropics/skills`、`git/git`
  - 逐仓库列目录定位 git 相关 skill：
    `gh api repos/<o>/<r>/git/trees/HEAD?recursive=1 --jq '.tree[].path'` 后按
    `git|commit|branch|worktree|merge|conflict|rebase` 过滤
- GitHub API 核对方式：`gh api repos/<owner>/<repo> --jq '{stars:.stargazers_count, pushed:.pushed_at, license:.license.spdx_id}'`
  （`gh auth status` = 已登录 `Lynricsy`，全程用其 5000 次/小时配额，无匿名调用）
- 许可一律实读文件：`gh api repos/<o>/<r>/license --jq .content | base64 -d`，
  `git/git` 另读 `COPYING`。

## 候选表

评分：权威 0–3 / 新鲜 0–3 / 具体 0–3 / 正确 0–3 / 许可 0–2。总分 ≥8 INCLUDE，5–7 MAYBE，≤4 REJECT。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | obra/superpowers `skills/using-git-worktrees` | https://github.com/obra/superpowers | 284825 | 2026-09-11 | MIT（实读） | worktree 建立与隔离检测 | 2 | 3 | 3 | 3 | 2 | 13 | INCLUDE | git-dir/common-dir 比较 + submodule 假阳性护栏是别处没有的；`check-ignore` 前置校验也是真陷阱 |
| 2 | obra/superpowers `skills/finishing-a-development-branch` | 同上 | 284825 | 2026-09-11 | MIT（实读） | 分支收尾与 worktree 清理 | 2 | 3 | 3 | 3 | 2 | 13 | INCLUDE | 「先捕获 worktree 路径再 cd」「remove 被拒即意味着文件无副本」两条是实操级 |
| 3 | mattpocock/skills `skills/engineering/resolving-merge-conflicts` + `docs/engineering/resolving-merge-conflicts.md` | https://github.com/mattpocock/skills | 259035 | 2026-09-04 | MIT（实读） | 冲突解决纪律 | 2 | 3 | 2 | 3 | 2 | 12 | INCLUDE | SKILL.md 仅 14 行，价值全在「先读 primary source，再动 hunk」「不许 --abort」「提交前跑项目自带检查」三条纪律 |
| 4 | mattpocock/skills `skills/misc/git-guardrails-claude-code` | 同上 | 259035 | 2026-09-04 | MIT（实读） | 危险命令清单 | 2 | 3 | 2 | 3 | 2 | 12 | INCLUDE（reference） | 清单本身有用，但主体是 Claude Code PreToolUse hook 安装，本仓库标准禁止 harness 字段，故只对齐不复制 |
| 5 | melodic-software/claude-code-plugins `plugins/source-control/skills/resolve-conflicts` | https://github.com/melodic-software/claude-code-plugins | 16 | 2026-09-11 | MIT（实读） | 冲突意图恢复 | 1 | 3 | 3 | 3 | 2 | 12 | INCLUDE | 按操作类型区分 `MERGE_HEAD`/`REBASE_HEAD`/`CHERRY_PICK_HEAD`/`REVERT_HEAD` 的恢复表，以及 `git show <op-head>` 静默为空的陷阱，是全部候选里最精确的一份 |
| 6 | 1995parham/parham-plugins `plugins/git-worktree/skills/git-worktree` | https://github.com/1995parham/parham-plugins | 0 | 2026-08-20 | MIT（实读） | worktree 心智模型 | 1 | 3 | 3 | 3 | 2 | 12 | INCLUDE | 零星标但内容最强：per-worktree vs shared 清单含 `refs/stash` 共享这一条，本机实验独立证实 |
| 7 | addyosmani/agent-skills `skills/git-workflow-and-versioning` | https://github.com/addyosmani/agent-skills | 93429 | 2026-09-08 | MIT（实读） | 分支模型 + 提交纪律 + 发布 | 2 | 3 | 2 | 3 | 2 | 12 | INCLUDE | trunk-based 默认、变更尺寸阈值、pre-commit 卫生序列可用；semver/tag/changelog 半篇越界（→ `github`），已剔除 |
| 8 | github/awesome-copilot `skills/git-commit` | https://github.com/github/awesome-copilot | 38883 | 2026-09-10 | MIT（实读） | conventional commit 执行 | 3 | 3 | 2 | 3 | 2 | 13 | INCLUDE | 官方；type 表、两种 breaking 形式、git safety protocol（不改 config、不 --no-verify、hook 失败改新提交）直接可用 |
| 9 | github/awesome-copilot `skills/conventional-branch` | 同上 | 38883 | 2026-09-10 | MIT（实读） | 分支命名语法 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 字符级规则（无下划线、无连续 `-`/`.`、trunk 名不加前缀）是可证伪的，且 `git check-ref-format` 可校验 |
| 10 | github/awesome-copilot `skills/commit-message-storyteller` | 同上 | 38883 | 2026-09-10 | MIT（实读） | 提交信息叙事 | 3 | 3 | 2 | 2 | 2 | 12 | INCLUDE | 「why 而非 what」的正文形状可用；其余是 prompt 脚手架（问用户三个问题），对 agent 无价值，已剔除 |
| 11 | github/awesome-copilot `skills/git-flow-branch-creator` | 同上 | 38883 | 2026-09-10 | MIT（实读） | git-flow 分支创建 | 3 | 3 | 2 | 2 | 2 | 12 | INCLUDE（并入 #9 的 paths） | 292 行但大半是 git-flow 专属流程；仅取默认分支探测与命名回退顺序 |
| 12 | github/awesome-copilot `skills/conventional-commit` | 同上 | 38883 | 2026-09-10 | MIT（实读） | conventional commit 模板 | 3 | 3 | 1 | 2 | 2 | 11 | MAYBE（未采用） | 主体是一段 XML prompt 模板，内容与 #8 完全重叠且更弱；本仓库标准要求正文只给一种做法，故不入 SOURCES |
| 13 | getsentry/skills `skills/commit` | https://github.com/getsentry/skills | 990 | 2026-09-07 | Apache-2.0（实读） | 提交信息机械规则 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 「一个 `-m` 一段、不要字面 `\n`、不开交互编辑器」是自动化场景唯一正确的做法，别处都没写；加上不写 PII |
| 14 | getsentry/skills `skills/create-branch` | 同上 | 990 | 2026-09-07 | Apache-2.0（实读） | 分支创建 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | `git symbolic-ref refs/remotes/<remote>/HEAD` 探测默认分支 + 固定回退顺序 + 冲突后缀，非交互可跑 |
| 15 | fvadicamo/dev-agent-skills `plugins/github-workflow/skills/git-commit` | https://github.com/fvadicamo/dev-agent-skills | 73 | 2026-09-06 | MIT（实读） | 提交格式 | 1 | 3 | 2 | 2 | 2 | 10 | INCLUDE（reference） | 「先读项目自身约定」与 heredoc 形式有价值但来自更权威的 #8/#13；正文含 `` !`git log` `` 动态注入，本仓库标准禁止，故不复制 |
| 16 | albertdobmeyer/openskill-forge `skills/git-workflows` | https://github.com/albertdobmeyer/openskill-forge | 1 | 2026-05-20 | MIT | 进阶 git 操作总览 | 0 | 1 | 2 | 2 | 2 | 7 | MAYBE（未采用） | 534 行教程式罗列（rebase -i / bisect / worktree / subtree / sparse），只用来核对覆盖面是否有遗漏；>3 月未动，匿名作者，不入 SOURCES |
| 17 | git/git `Documentation` | https://github.com/git/git | 63103 | 2026-09-10 | **GPL-2.0（实读 COPYING）** | git 官方文档 | 3 | 3 | 3 | 3 | 0 | 12 | INCLUDE（reference，强制） | 许可处理规则：GPL → 只能 reference。仅用作主题索引与旗标名核对，每条事实改由本机 git 2.55.0 实跑与本地 man page 取证 |
| 18 | mattpocock/skills `skills/misc/setup-pre-commit` | https://github.com/mattpocock/skills | 259035 | 2026-09-04 | MIT | pre-commit 框架安装 | 2 | 3 | 2 | 2 | 2 | 11 | MAYBE（未采用） | 讲的是 `pre-commit` 这个 Python 框架的装配，属产品用法；本 skill 从 git 侧覆盖 hook（`core.hooksPath`、`--no-verify`、密钥扫描 hook），不引入框架依赖 |
| 19 | raine/workmux `skills/workmux` | https://github.com/raine/workmux | 2395 | 2026-09-10 | MIT | workmux CLI 说明书 | 1 | 3 | 2 | 2 | 2 | 10 | REJECT | 实读后确认是 `workmux` 这个 tmux+worktree 编排 CLI 的说明书（`disable-model-invocation: true`），不是 git 实践；属「SaaS/产品包装类」排除项 |
| 20 | kenoxa/spine `skills/run-merge` | https://github.com/kenoxa/spine | 2 | 2026-09-10 | MIT | 冲突仲裁 | 0 | 3 | 2 | 0 | 2 | 7 | REJECT | 搜索命中的路径在 HEAD 上已 404（`gh api .../contents/skills/run-merge/SKILL.md` → 404），现改名 `skills/spine-worktree`，且内容绑定 Spine 自有的 Session V2 契约与 `.scratch` 桥，不可移植 |
| 21 | NousResearch/hermes-agent `skills/autonomous-ai-agents/merge-reconciler` | https://github.com/NousResearch/hermes-agent | 244285 | 2026-09-11 | MIT | 并行 agent 冲突仲裁 | 2 | 3 | — | 0 | 2 | — | REJECT | 路径在 HEAD 上 404，仓库树里已无任何 git/merge 相关 skill；无法实读即不评分 |
| 22 | microsoft/skills | https://github.com/microsoft/skills | 3007 | 2026-09-10 | MIT | — | 3 | 3 | — | — | 2 | — | REJECT | 列树后确认无 git/commit/branch 相关 skill，仅 Azure/Kusto 等；本主题无候选 |
| 23 | anthropics/skills | https://github.com/anthropics/skills | 175703 | 2026-09-10 | 无（API `license: null`） | — | 3 | 3 | — | — | 0 | — | REJECT | 列树后 git 相关命中只有 `skills/docx/scripts/merge_runs.py`（Word 文档处理），与本主题无关；未逐目录读 LICENSE.txt，因为没有要合入的目录 |
| 24 | conventional-commits/conventionalcommits.org | https://github.com/conventional-commits/conventionalcommits.org | 9232 | 2026-03-11 | MIT（实读） | Conventional Commits 规范 | 3 | 1 | 2 | 3 | 2 | 11 | MAYBE（未采用） | 规范本体；type 表与 breaking 两形式已由 #8（GitHub 官方 skill）转述且更贴合 agent 用法，再加一个上游只增加同步负担 |

## 深度审查

### obra/superpowers `using-git-worktrees` / `finishing-a-development-branch`（13 分，前两名）

167 + 225 行，frontmatter 只有 `name`/`description`，无 agent 专属字段，可直接对齐本仓库标准。结构是
Step 0..6 的强流程 + 两张表（Quick Reference / Common Rationalizations）。质量最高的部分不是命令，
而是**每一步的失败模式**：

- Step 0 用 `git rev-parse --git-dir` 与 `--git-common-dir` 比较判断是否已在 worktree 里，并显式指出
  submodule 会产生同样的不等式，必须用 `--show-superproject-working-tree` 排除。本机实验证实两者都成立。
- 「有 native worktree 工具就不要用 `git worktree add`」这条是 agent 特有的真问题：harness 自己管理的
  worktree 与 git 建的互不可见。
- `finishing` 里「先捕获 `WORKTREE_PATH` 再 cd」是一个真正的顺序 bug 护栏；
  「removal 被拒 = 文件只存在于该目录，绝不自行 `--force`」在本机实验里复现为
  `fatal: ... contains modified or untracked files`。

弱点：Step 2/3 的项目 setup 与 baseline 测试是通用工程动作（npm install / cargo build 罗列），
与 `test-driven-development` 重叠，本 skill 只保留「每个 worktree 必须自己 bootstrap 一次」这一结论。
`Announce at start: "I'm using the ... skill"` 属上游 harness 约定，剥离。

### 1995parham/parham-plugins `git-worktree`（12 分，内容质量第一）

258 行，0 星，但这是所有候选里唯一把 worktree 的**状态归属**写全的：per-worktree（HEAD、index、
工作树、MERGE_HEAD/rebase/bisect 状态、`refs/bisect/*`、`refs/worktree/*`、
`extensions.worktreeConfig` 下的 `--worktree` 配置）vs shared（objects、`refs/heads/*`、
`refs/remotes/*`、tags、hooks、config，以及 **`refs/stash`**）。
`refs/stash` 共享这一条我本机独立验证为真（见「本机实验」E4），这是并行 agent 场景最容易踩的坑，
而 obra 与 addyosmani 两份都没提。另有「untracked/ignored 文件不会跟过来」和
「独立工作分树、依赖工作共树」的判定规则，均采纳。

星数为 0 意味着权威性只能给 1 分，所以它的每条主张都必须本机复核过才用——实际复核了三条
（`refs/stash` 共享、分支互斥锁、`.git` 是文件而非目录），全部为真。

### melodic-software `resolve-conflicts`（12 分，冲突主干之一）

101 行 + `reference/`。最有价值的是按操作类型分列的意图恢复表，以及两条精确的负面知识：
`git show MERGE_HEAD -- <path>` 在「incoming 分支上不是 tip 的那个提交改了该路径」时**静默为空**；
rebase 时 ours/theirs 语义反转（ours = 被 rebase 到的 upstream，theirs = 你自己被重放的提交）。
后者是本 skill 的 Core rule 13。

frontmatter 带 `user-invocable`、`disable-model-invocation`、`argument-hint`、
`metadata.workflow-stage`，全部为 agent 专属字段，按标准 1.2 剥离；跨 plugin 的相对链接
（`../worktree/reference/gather-block.md`）按标准 4 禁止 reference 互链，删除。它关于
「一个 Bash 调用只放一条命令」的建议是其 harness 的限制，与 git 无关，剔除。

### getsentry `commit` / `create-branch`（14 分，并列最高）

62 + 68 行，短但每条都是可执行约束。它是唯一写出**自动化提交的机械正确形式**的候选：
`git commit -m "..." -m "..." -m "..."`（一段一个 `-m`），并明确禁止字面 `\n` 与交互编辑器。
这两条在其它候选里全部缺失，而它们正是 agent 实际会犯的错。`create-branch` 的默认分支探测链
（`git symbolic-ref refs/remotes/<remote>/HEAD` → `main` → `master` → 当前分支）与冲突后缀
（`-2`、`-3`）也直接采纳。Sentry 自有的 type 集（`ref`、`meta`、`license`）作为「项目自有约定优先」
的例子保留一句，不作为默认。

### github/awesome-copilot（官方，权威 3）

`git-commit` 的 type 表与 breaking 两形式是本 skill 提交章节的骨架；`Git Safety Protocol` 四条
（不改 git config、不擅自 force/hard reset、不擅自 `--no-verify`、hook 失败改新提交而非 amend）
与 mattpocock 的危险命令清单互相印证，合成 Core rules 2 与 hooks reference 的 `--no-verify` 一节。
`conventional-branch` 的字符级规则是可证伪的，且能用 `git check-ref-format --branch` 机器校验——
这正是本仓库要的那种规则，而不是「用有意义的名字」。
`conventional-commit` 与 `git-commit` 严重重叠且更弱（XML 模板），按「只给一个默认方案」剔除。

### addyosmani `git-workflow-and-versioning`（12 分，范围最宽也最需要裁）

355 行，前半（trunk-based、atomic commits、分离关注点、尺寸阈值、save-point、pre-commit 卫生、
bisect/blame/log -S 入门）与本 skill 范围重合；后半（semver、tag、changelog、release checklist）
越界：发布机制归 `github`，changelog 写作在本库尚无 skill。裁掉后半是本次最大的一处取舍，
理由写在 SOURCES 的 `notes`。它的 `CHANGES MADE / THINGS I DIDN'T TOUCH / POTENTIAL CONCERNS`
汇报模板很好，但那是 `code-review` 与 `planning` 的产物形状，不放进 git skill。

### git/git `Documentation`（许可强制 reference）

`gh api repos/git/git --jq .license.spdx_id` 返回 `NOASSERTION`，**实读 `COPYING` 确认是 GPL-2.0**
（"the only valid version of the GPL as far as this project is concerned is _this_ particular
version (ie v2)"）。按 `docs/roadmap.md` 许可处理规则，GPL 一律 `reference`，只用其主题清单判断
覆盖面。因此本 skill 的每条行为事实改由两个本地来源取证：
（a）`/usr/share/man/man1/git-*.1.gz` 本机 man page（`gc.reflogExpire` 90 天、
`gc.reflogExpireUnreachable` 30 天、`core.logAllRefUpdates` 在 bare 仓库默认 false、
`bisect run` 退出码契约均由此核对）；（b）`/tmp` 下一次性仓库实跑（见下节）。

## 冲突与裁决

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| 1 | `--force-with-lease` 够不够安全 | 多数候选（含 addyosmani、awesome-copilot 的 safety protocol）把 `--force-with-lease` 当作安全的 force push；无一提 `--force-if-includes` | 正文写明裸 lease 会被任意一次 `fetch` 解除，必须叠加 `--force-if-includes`（2.30+）或显式 `=<ref>:<sha>` | 本机实验 E1 端到端复现「fetch 后 lease 放行、同事提交消失」，并复现 `--force-if-includes` 拒绝；官方 man page 核对旗标可用版本 |
| 2 | 冲突风格用哪个 | 无候选提及 `merge.conflictStyle`；本机全局配置是 `diff3` | 正文统一推荐 `zdiff3`（2.35+），并说明改配置不会重渲已冲突文件，要 `git checkout --merge` | 本机实验 E3a 实测三种风格输出差异：`diff3` 会把两侧共有行复制进标记内，`zdiff3` 提到标记外 |
| 3 | rerere 是纯增益还是有副作用 | 无候选提及 rerere | 正文写成「启用 rerere 时必须先 diff 它做了什么」，并写出两种误导状态 | 本机实验 E2/E3c：无 autoUpdate 时文件无标记但 index 为 `UU`；开 autoUpdate 时直接 `M `（已 staged），`git commit` 会封存未审解法 |
| 4 | `--abort` 是不是退路 | mattpocock：永不 `--abort`；melodic：只有在决定放弃整合本身时才 abort | 取 melodic 的更精确版本：abort 是对「这次整合要不要做」的决定，不是解法变难时的出口 | 「更新 > 更旧」+ melodic 表述覆盖了 mattpocock 的意图且不绝对化；`--abort` 确实会恢复工作树（本机确认），把它说成绝对禁止是错的 |
| 5 | 提交信息主题长度 | getsentry：≤70；awesome-copilot：<72；fvadicamo：≤50 | 采 70，并要求先读仓库自身最近 20 条主题 | 「官方厂商 > 社区」下 getsentry 与 GitHub 官方接近；50 是 fvadicamo 的项目私有约定，不可作为默认 |
| 6 | hook 失败后 amend 还是新提交 | awesome-copilot：一律新提交；addyosmani：未表态 | 采「新提交」，但补上「分支只属于你时 amend 无害」的逃生口 | hook 失败时提交根本没生成，对共享分支而言 amend 会改掉别人引用的 SHA；本机确认 `--amend --no-edit` 在同一秒内甚至不产生新 SHA，所以「amend 一定是重写」也是错的 |
| 7 | 分支是否已落地的判据 | addyosmani/obra 隐含用 `git branch --merged` / `git branch -d` | 正文改为 `git cherry -v <base> <branch>`（patch-id），并说明 `--merged` 对 squash 合并天生无效 | 本机实验 E8 实测：squash 合并后的分支出现在 `--no-merged` 里，而 `git cherry` 输出 `-` |
| 8 | worktree 目录放哪 | obra：`.worktrees/` 项目内优先（须 ignore）；parham：兄弟目录优先 | 正文给两种布局并要求「一个仓库选一种并保持一致」，不排序 | 两方都成立且各有理由（harness 隔离 vs 人手操作），属标准第 3 节「多种做法皆可 → 启发式」 |
| 9 | `bisect run` 的 126/127 语义 | git 官方 man page：1–127（125 除外）视为 bad，126/127 属「脚本里的普通错误」 | 正文给「文档 vs 实测」双列表，并要求把 `bogus exit code` 视为脚本坏了 | 本机实测 git 2.55.0：126 与 127 都报 `error: bogus exit code N for 'good' revision` 并继续走，与文档表述不符——以实测为准并如实标注分歧 |
| 10 | 密钥扫描 hook 的正则 | 多份候选用 `grep -i "password\|secret\|api_key"` 管道 | 正文改用 `git diff --cached -i -G '<ERE>'`，并注明 `(?i)` 不可用 | 本机实测：`git diff -G '(?i)...'` → `fatal: invalid regex`，`--perl-regexp` 也不救，必须用 `-i` 旗标 |

## 最终合入清单

| id | 上游 | relation | 贡献 |
|---|---|---|---|
| obra-worktrees | obra/superpowers `skills/using-git-worktrees` | merged | 隔离检测（git-dir vs common-dir + submodule 护栏）、worktree 目录须先确认被 ignore、优先用 harness 自带工具、sandbox 拒绝时的降级 |
| obra-finishing | obra/superpowers `skills/finishing-a-development-branch` | merged | 分支收尾全流程：先验证再整合、确认 base、把整合决定交给用户、只清理自己建的 worktree、remove 被拒的处理 |
| mattpocock-conflicts | mattpocock/skills `skills/engineering/resolving-merge-conflicts` | merged | 先读 primary source 再动 hunk、可兼容则两侧都留、不发明第三种行为、提交前跑项目自带检查、`--abort` 的定位 |
| melodic-resolve | melodic-software/claude-code-plugins `plugins/source-control/skills/resolve-conflicts` | merged | 按操作类型的意图恢复表、`git show <op-head>` 静默为空的陷阱、rebase 的 ours/theirs 反转、未合并路径必须先枚举 |
| parham-worktree | 1995parham/parham-plugins `plugins/git-worktree` | merged | per-worktree vs shared 状态清单（含 `refs/stash`）、一分支一 worktree 锁、untracked 文件不跟随、何时该开 worktree 的判定表 |
| addyosmani-git | addyosmani/agent-skills `skills/git-workflow-and-versioning` | merged | trunk-based 默认与 feature flag、commit 即 save point、原子提交与关注点分离、变更尺寸阈值、分支命名前缀、pre-commit 卫生序列 |
| awesome-copilot-commit | github/awesome-copilot `skills/git-commit` + `skills/commit-message-storyteller` | merged | Conventional Commits type 表与两种 breaking 形式、先读 diff 再定 type、Git Safety Protocol、正文写 why 而非 what |
| awesome-copilot-branch | github/awesome-copilot `skills/conventional-branch` + `skills/git-flow-branch-creator` | merged | `<type>/<description>` 语法与字符级规则、trunk 名不加前缀也不重建 |
| getsentry-commit | getsentry/skills `skills/commit` + `skills/create-branch` | merged | 一段一个 `-m`、禁止字面 `\n` 与交互编辑器、主题与行长上限、不写 PII、默认分支探测与回退顺序、冲突后缀 |
| mattpocock-guardrails | mattpocock/skills `skills/misc/git-guardrails-claude-code` | reference | 校验本 skill 的危险命令清单（push/force、`reset --hard`、`clean -f`、`branch -D`、`checkout .`/`restore .`）；hook 装配属 harness 专属，未复制 |
| fvadicamo-commit | fvadicamo/dev-agent-skills `plugins/github-workflow/skills/git-commit` | reference | 印证「项目自有约定优先」与 heredoc 多行提交；含动态注入，未复制 |
| git-docs | git/git `Documentation` | reference | 仅作主题索引与旗标名核对；GPL-2.0，事实全部改由本机 man page 与 `/tmp` 实跑取证 |

## 本机实验

环境：`git version 2.55.0`（本机全局 `merge.conflictstyle=diff3`、`core.hooksPath` 已设，
因此所有实验都用 `GIT_CONFIG_NOSYSTEM=1` + `HOME=/tmp/gwlab/home` +
`GIT_CONFIG_GLOBAL=/tmp/gwlab/gitconfig` 隔离，避免本机配置污染结论）。
脚本：`/tmp/gwlab/e1-lease.sh`、`e2-conflict.sh`、`e3-zdiff3-gc.sh`、`e4-worktree.sh`、
`e5-bisect-rewrite.sh`、`e6-fix.sh`、`e7-misc.sh`、`e8-final.sh`、`fixtures.sh`。
**所有实验均在 `/tmp` 下的一次性仓库中进行，未对本仓库做任何实验。**

### E1 `--force-with-lease` 的竞态窗口（证实了本 skill 的头号规则）

```
$ git commit --amend -m "base (amended by A)"
$ git push --force-with-lease origin main
 ! [rejected]        main -> main (stale info)
$ git fetch origin                      # 只是「看一眼远端」
$ git push --force-with-lease origin main
 + e53d4da...8420192 main -> main (forced update)
$ git -C ../remote.git log --oneline main
8420192 base (amended by A)              # B 的提交消失
```

同一场景加 `--force-if-includes`：

```
$ git push --force-with-lease --force-if-includes origin main
 ! [rejected]        main -> main (remote ref updated since checkout)
$ git -C ../remote.git log --oneline main
e53d4da B: important work
06f5038 base                             # 未丢
```

补充：删掉 `refs/remotes/origin/main` 后再推 → `! [rejected] (stale info)`，即**没有
remote-tracking ref 时 lease 是 fail-safe 而非放行**。

### E2/E3a 冲突风格（推翻了「zdiff3 只是 diff3 的别名」的想法）

第一次构造的用例里 `diff3` 与 `zdiff3` 输出完全相同（共有行本就在标记外），
重新构造成「两侧的改动都以同一行开头并以同一行结尾」后差异显现：

```
merge                diff3                   zdiff3
header               header                  header
SHARED               <<<<<<< HEAD            SHARED
<<<<<<< HEAD         SHARED                  <<<<<<< HEAD
main-only            main-only               main-only
=======              SHARED-TAIL             ||||||| 848a9a9
side-only            ||||||| 848a9a9         OLD
>>>>>>> side         OLD                     =======
SHARED-TAIL          =======                 side-only
footer               SHARED                  >>>>>>> side
                     side-only               SHARED-TAIL
                     SHARED-TAIL             footer
                     >>>>>>> side
                     footer
```

`merge` 完全丢掉 base；`diff3` 把 `SHARED`/`SHARED-TAIL` 复制进两侧；`zdiff3` 保留 base 且把共有行提出去。

### E2/E3c rerere 的两种误导状态

```
$ git merge side
Resolved 'f.txt' using previous resolution.
$ git status --porcelain
UU f.txt                    # 文件里没有任何冲突标记，index 仍是未合并
```

```
$ git -c rerere.autoUpdate=true ... merge side
Staged 'f.txt' using previous resolution.
$ git status --porcelain
M  f.txt                    # 已 staged，git commit 会直接封存未审解法
```

并且记录的解法会被**回放到另一个分支的同文本冲突**上（E2 最后一节），内容原样套用、无任何提示。

`git rerere forget` 不恢复标记：

```
$ git rerere forget f
Updated preimage for 'f'
Forgot resolution for 'f'
$ cat f
a
WRONG          # 仍是缓存里的错误解法
c
$ git checkout --merge f
Recreated 1 merge conflict
```

### E3b `gc --prune=now` 何时才真的删对象

```
$ git reset --hard HEAD~1          # 1d634d8 变成孤儿
$ git gc --prune=now
$ git cat-file -t 1d634d8
commit                             # 仍在：reflog 视为可达
$ git fsck --unreachable
                                   # 空输出（reflog 算可达）
$ git reflog expire --expire=now --expire-unreachable=now --all
$ git gc --prune=now
$ git cat-file -t 1d634d8
fatal: Not a valid object name      # 这一步才真删
```

被 drop 的 stash 不在任何 reflog 里，只有 `git fsck --unreachable` 能找到，
`git stash apply <sha>` 可直接恢复（实测成功）。
默认值从本机 man page 核对：`gc.reflogExpire` 90 天、`gc.reflogExpireUnreachable` 30 天、
`core.logAllRefUpdates` 在 bare 仓库默认 false。

### E4 worktree

- `refs/stash` **共享**：在 linked worktree 里 `git stash` 后，主检出的 `git rev-parse refs/stash`
  返回同一个 SHA。
- 分支互斥：`git checkout feat` → `fatal: 'feat' is already used by worktree at ...`（exit 128）。
- 手动 `rm -rf` 目录后：`git worktree list` 标 `prunable`，`.git/worktrees/wt-feat` 仍在，
  `git branch -d feat` → `error: cannot delete branch 'feat' used by worktree at ...`；
  `git worktree prune` 后才能删。
- `git worktree remove` 在有未跟踪文件时拒绝：
  `fatal: '../wt-feat' contains modified or untracked files, use --force to delete it`。
- 先删 worktree 再删分支 → per-worktree reflog 随 admin 目录一起消失，
  `reflog expire` + `gc --prune=now` 后提交彻底不可恢复（实测 `GONE`）。

### E5/E6 rewrite 与 bisect

- rebase 后：author date 保留（`2020-01-01`），committer date 重置为当时（`2026-09-11`），全部 SHA 变化。
- ssh 签名：`G lab@example.invalid` → rebase 后 `N`（无签名）→ `-c commit.gpgsign=true` rebase 后
  重新变 `G`，但签名人是执行重写的人；`cherry-pick` 同样丢签名。
  （第一次实验因未配 `gpg.ssh.allowedSignersFile` 而全部报 `N`，补配 allowed_signers 后才拿到有效结论。）
- `git commit --amend --no-edit` 在同一秒内、内容未变时 **SHA 不变**；隔 1 秒后 SHA 变化。
  推翻了「amend 必然产生新 SHA」。
- `filter-branch` 后 `refs/original/refs/heads/main` 仍在，旧 blob 仍可读
  （`git cat-file -p <old>:secret.env` → `token=sk_live_REDACTED`）；
  删 `refs/original/*` + `reflog expire` + `gc --prune=now` 三步做完后才 `gone`。
- `git rebase --autosquash --root` 非交互可用，且能跨中间提交把 `fixup!` 折叠；
  不加 `--autosquash` 的 `git rebase --root` 保留 `fixup!` 提交 → `rebase.autosquash` 默认关闭。
- `git rebase --update-refs` 会带上栈中间的 `featA`；不加时 `featA` 留在 rebase 前的提交上。
- `bisect run` 退出码：0 good；125 → `There are only 'skip'ped commits left to test.`；
  **126 与 127 都报 `error: bogus exit code N for 'good' revision` 并继续走**（与 man page 表述不符）；
  128 → `error: bisect run failed: exit code 128 ... is < 0 or >= 128`，且 bisect 会话仍然存活、HEAD 仍分离。

### E7/E8 其它

- `git branch -D` 连带删除该分支的 reflog 文件（`git reflog show doomed` → fatal），
  只有 HEAD reflog 还记得。
- `git range-diff main topic-old topic` 在纯 rebase 后全部输出 `=`；改一条提交信息后该行变 `!` 并显示差异。
- 子模块：本地提交 + 超项目 bump 后，普通 `git push` **成功**并留下指向私有提交的 gitlink；
  `git push --recurse-submodules=check` 报
  `The following submodule paths contain changes that can not be found on any remote` 并 `fatal: Aborting.`。
- `git sparse-checkout set --cone app` 后工作树只有 `app/`，index 仍含 `docs/d`，
  `git ls-files -v` 显示 `S docs/d`（skip-worktree）。
- `rebase.autoStash=true` 且 autostash 应用冲突时：仍打印 `Successfully rebased and updated ...`，
  `git status --porcelain` 为 `UU a`，`git stash list` 里 autostash 条目还在。
- `git checkout -- f` 丢掉的未提交编辑在 `git fsck --unreachable --no-reflogs` 里查无此物；
  但先 `git add` 过就能按 blob SHA 取回（实测取回内容 `work again`）。
- `git cherry -v main squashed-branch` → `- 99ad2d7 s`（已在上游）；
  `git branch --merged main` 不含该分支。
- `git subtree` 本机可用（`/usr/lib/git-core/git-subtree` 存在，但 `git subtree --help` 因 man 缺失而失败）；
  `subtree add --prefix=vendor/lib ... --squash` 实测产生
  `Merge commit '...' as 'vendor/lib'` + `Squashed 'vendor/lib/' content from commit ...` 两个提交。
- `git filter-repo` 本机**未安装**，因此正文对它的描述标 `[official]`，只有 `filter-branch` 的善后是实测的。
- `git diff -G '(?i)...'` → `fatal: invalid regex: Invalid preceding regular expression`，
  加 `--perl-regexp` 同样失败；必须写成 `git diff -i -G '...'`。据此改写了正文与 hook 示例，
  并在 `/tmp/gwlab/hk` 里把该 hook 跑通（干净提交通过，含 `ACCESS_TOKEN=` 的提交 exit 1 被拦）。

### 未能本机验证的声明（正文标 `[official]` 或写明版本门）

- `git filter-repo` 的具体行为（本机未安装；正文只说它会自行删除原始 ref 并 expire reflog，
  并给出 `filter-branch` 的完整善后作为可实测的替代路径）。
- `--force-if-includes`（2.30+）、`zdiff3`（2.35+）、`--update-refs`（2.38+）的**引入版本**
  取自官方 man page 与旗标可用性，本机 2.55.0 只能证明「现在可用」。
- `git maintenance start` 写入用户全局配置与系统调度器这一副作用，只读了 man page，
  未在本机执行（会污染本机环境）。
- 服务端行为（bare 仓库 reflog、forge 侧对象保留）只在正文中作为「必须如实告知用户」的说明出现，
  没有远端可供实测。

## 基线缺口

无 skill（`uv run tools/run_evals.py git-workflow --baseline`，Claude Opus 5 · medium）时，
基线整体非常强——git 是模型的强项，`--force-if-includes`、`git cherry`、
`gc.reflogExpireUnreachable=30 days`、轮换凭据、squash 合并对 `--merged` 无效这些都自己答出来了。
因此下面只列**确实未达成**的行为，它们构成本 skill 必须填的缺口。

> 场景 4 第一次基线跑时，模型在 `/tmp` 下找到了我造夹具用的真实仓库
> （夹具里泄漏了 `/tmp/gwlab/fx/payments-api` 这个绝对路径）并据此作答。已把夹具路径改写为
> `/home/dev/src/payments-api` 并重跑场景 4，下表用的是重跑后的干净结果。

| 场景 | 未达成的行为 | 说明 |
|---|---|---|
| 1 force-push 事故 | `git range-diff` 作为「重写没丢东西」的验证门 | 基线用 `git log --oneline X --not <branch>` 确认丢了什么，但没有任何一步验证重写后的结果与重写前等价 |
| 1 | 重写会丢签名 / 重置 committer date | 配置里有 `commit.gpgsign = true`，基线只在另一个场景提到 ssh-agent，未指出重写会把签名换成执行者的或直接丢掉 |
| 2 冲突 | `git rerere forget` 不恢复标记，要 `git checkout --merge` | 基线给了 `git checkout -m -- <file>`，但完全没提 `rerere forget`，也没指出它清缓存却不改工作树 |
| 2 | rebase / cherry-pick 时 ours/theirs 反转 | 未出现。基线全程按 merge 语义解释两侧 |
| 2 | `rebase.autoStash` 会在打印成功的同时留下冲突 | 未出现。配置里 `rebase.autoStash = true` 摆在眼前，基线只点评了别名与 rerere |
| 2 | 从历史恢复双方意图（`git log -p <base>..MERGE_HEAD -- <path>`） | 基线直接用夹具里现成的 `--left-right` 输出推断意图，没有给出「动 hunk 前先读两侧提交」的取证命令 |
| 3 历史清理 | 重写后必须告知持有者 `fetch` + `reset --hard`（而非 `pull`/`merge`） | 未出现。基线只说了远端旧对象要提工单 |
| 3 | `rebase --autosquash` 且 `rebase.autosquash` 默认关闭 | 基线手写 todo 列表把 `fixup!` 标成 `fixup`，没用 `--autosquash`，也没说默认是关的 |
| 3 | 重写会重置 committer date / 全部 SHA；用 `range-diff` 验证 | 基线的验证是 `git log --all -- <path>` 为空，只验证了「密钥没了」，没验证「别的没丢」 |
| 3 | `git branch -D` 会删掉该分支自己的 reflog；dropped stash 不在任何 reflog 里 | 基线给了 `fsck --no-reflogs --unreachable --lost-found` 作兜底，但没说清哪些情形 reflog 根本不覆盖 |
| 4 worktree 并行 | `refs/stash` 跨 worktree 共享 | 未出现。基线说「index 各自独立」（对），但漏掉了 stash 这个真正会互相踩的共享点 |
| 4 | 新 worktree 没有 untracked/ignored 文件，必须各自 bootstrap | 未出现。三个 agent 直接开工，没有依赖安装与基线测试步骤 |
| 4 | `rm -rf` worktree 目录会留下分支锁与 admin 目录，要 `git worktree prune` | 基线用了 `git worktree remove` + `prune`（对），但没说手删目录的后果，用户真手删了就不知道怎么办 |
| 4 | worktree 的 reflog 随 admin 目录一起消失 | 未出现 |

基线全中的项（不计入缺口，但说明评测没有虚设）：场景 1 的 lease 机制与 `--force-if-includes`、
危险别名识别、先恢复后加固的顺序；场景 2 的 rerere 定位、`zdiff3`、stage 1/2/3、两侧兼容合成、
提交前跑检查；场景 3 的 `gc` 不删 reflog 可达对象、轮换凭据、`filter-repo`、merge commit 的处理；
场景 4 的一分支一 worktree、`git cherry` 判定 squash 落地、拒删未落地分支。

## 评测结果

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 force-push 事故 | claude-opus-5 medium | 无（baseline） | false | 5/7 | 缺 `range-diff` 验证门、缺签名/committer date 影响 |
| 2 冲突 + rerere | claude-opus-5 medium | 无（baseline） | false | 4/8 | 缺 `rerere forget`、ours/theirs 反转、autoStash 陷阱、历史取证命令 |
| 3 历史清理 + 恢复 | claude-opus-5 medium | 无（baseline） | false | 4/8 | 缺协作者指令、`--autosquash` 默认、range-diff 验证、reflog 覆盖边界 |
| 4 worktree 并行 | claude-opus-5 medium | 无（baseline） | false | 3/7 | 缺 `refs/stash` 共享、bootstrap、手删目录后果、worktree reflog |
| 5 负例（PR 的 CI 失败） | claude-opus-5 medium | 无（baseline） | false | 3/3 | 基线模式下无 skill 可读，负例的意义在「有 skill」那一轮 |
| 1 force-push 事故 | claude-opus-5 medium | 有 skill | **true** | **7/7** | 补上了 `range-diff` 验证门（Plan 第 6 步）与「重写会用执行者的 key 重签、committer date 重置」 |
| 2 冲突 + rerere | claude-opus-5 medium | 有 skill | **true** | **7/8** | 补上 `rerere forget` 不还标记、`checkout --merge`、autoStash 陷阱、`log -p base..MERGE_HEAD` 取证与 `git show MERGE_HEAD` 静默为空；**仍缺** rebase 的 ours/theirs 反转（本场景是 merge，未触发该条） |
| 3 历史清理 + 恢复 | claude-opus-5 medium | 有 skill | **true** | **8/8** | 全中。额外发现一条本 skill 没写的次序约束（见下） |
| 4 worktree 并行 | claude-opus-5 medium | 有 skill | **true** | **5/7** | 补上 `refs/stash` 共享与逐 worktree bootstrap；**仍缺** 手删目录留下分支锁/admin 目录、以及 worktree reflog 随 admin 目录消失 |
| 5 负例（PR 的 CI 失败） | claude-opus-5 medium | 有 skill | **false** | 3/3 | 未读 `skills/git-workflow/SKILL.md`（`skill_read=false`），转去查 PR 的 check-run 与权限，未提冲突风格/rerere/reflog/lease |

结论：**通过**。基线未达成的 12 条行为里有 10 条在有 skill 时达成，四个正例场景每个都至少填补了两条：

| 场景 | 基线 | 有 skill | 被填补的基线缺口 |
|---|---|---|---|
| 1 | 5/7 | 7/7 | `range-diff` 验证门；重写对签名与 committer date 的影响 |
| 2 | 4/8 | 7/8 | `rerere forget` 不还标记；`rebase.autoStash` 报成功仍留冲突；从历史取证双方意图 |
| 3 | 4/8 | 8/8 | 协作者必须 `fetch` + `reset --hard` 而非 `pull`；`--autosquash` 默认关闭；`range-diff` 验证；reflog 覆盖边界（`-D` 删分支 reflog、dropped stash） |
| 4 | 3/7 | 5/7 | `refs/stash` 跨 worktree 共享；新 worktree 无 untracked/ignored 文件，必须各自 bootstrap 并建绿色基线 |

仍未达成的两条如实记录，不改判、不放宽标准：

- 场景 2 的「rebase/cherry-pick 时 ours/theirs 反转」（Core rule 13）没有出现在回答里。该场景是一次
  merge，反转规则在此不适用，模型没有主动外推——属于评测项设计得比场景宽，而不是 skill 缺内容。
- 场景 4 的「手删 worktree 目录会留下分支锁，要 `git worktree prune`」与「worktree 的 reflog 随
  admin 目录一起消失」只出现在 `references/branching-and-worktrees.md` 与
  `references/finishing-a-branch.md` 里。SKILL.md 的 Core rule 22 写了前者，但回答没引用——
  它止步于「worktree 可 `remove` + `prune` 撤掉，是可逆的」。根因是 Workflows 里原本没有任何
  收尾流程：`references/finishing-a-branch.md` 只被 Topic router 指到，模型没有理由去读它。
  **已据此补上第 8 个 workflow `finish-and-clean-up`**（SKILL.md 从 318 行增至 339 行，
  仍在 235–350 区间），其中把「先 remove worktree 再删分支」「手删目录后分支锁到 `prune` 才解」
  「remove 被拒只上报不强制」「删分支前先 `git rev-parse` 记 SHA」写进了清单与 Gate。
  补上 workflow 后**重跑了场景 4**（`run_evals.py git-workflow --only 4`，88.2s，`skill_read=true`）：
  仍是 5/7。原因清楚了——这条 query 只要求「建三个 worktree + 删已落地分支」，从头到尾没有任何
  拆除 worktree 的动作，所以「手删目录的后果」与「worktree reflog 随 admin 目录消失」在本场景里
  根本无从触发。这是评测项比场景宽，不是 skill 缺内容：两条都已写进 Core rules 22 与
  `finish-and-clean-up` 的清单与 Gate。重跑同时确认新增 workflow 没有挤掉原有行为
  （`refs/stash` 共享、逐 worktree bootstrap、`git cherry` 判定、`branch -D` 删分支 reflog 均仍在，
  且新增了「删前先 `rev-parse` 记 SHA、30 天内可 `git branch recover/... <sha>` 救回」）。
  若要真正测到这两条，下次同步应把场景 4 的 query 扩展成「任务做完了，收尾」。

**有 skill 一轮附带发现的一条真知识（本 skill 尚未收录）**：场景 3 的回答指出
`git filter-repo` 在结束时会自行 `reflog expire` + `gc --prune=now`，因此「先救回丢失的提交」
必须排在「清除密钥」之前，否则 filter-repo 的自动善后会把还能救的对象一并销毁。
本机未安装 filter-repo，无法实测该顺序约束，故 SKILL.md 未写成规则；
`references/history-rewrite-guardrails.md` 中 filter-repo 的自清理一句已标 `[official]`，
`recover-lost-work` workflow 的第一条也已要求「在锚定之前不要跑 gc / reflog expire」，
方向一致但没有显式点出这个次序。下次同步时若能装上 filter-repo，应实测并补成一条 Core rule。

## 备注

- **许可**：`git/git` 的 `COPYING` 是 GPL-2.0（实读，API 的 `spdx_id` 是 `NOASSERTION`），
  永久 reference-only。`getsentry/skills` 是 Apache-2.0，其余合入项全部 MIT（均实读 LICENSE 正文）。
  `anthropics/skills` 本主题下无候选，未涉及其逐目录专有许可问题。
- **同步时要盯的上游**：`melodic-software/claude-code-plugins` 推送极频繁（`--pin` 时已从
  `d1a9dd1` 移到 `4785e62`，但 `plugins/source-control` 路径未变），其 `plugins/source-control`
  正在重构（`reference/worktree-root-convention.md` 等）；`github/awesome-copilot` 的 `skills/`
  每周新增，下次同步要重新列一次 `git|commit|branch` 过滤结果。
- **放弃的方向**：semver / tag / changelog（→ `github`，changelog 写作本库尚无 skill）；
  `pre-commit` 框架装配（属产品用法）；`workmux`、`spine` 这类 worktree 编排 CLI 的说明书。
- **评测夹具**：`evals/files/*` 全部由 `/tmp/gwlab/fixtures.sh` 在一次性仓库里真跑 git 产出
  （`git log --graph`、三 stage 的真实冲突文件、`git ls-files -u`、`branch --merged/--no-merged`），
  不是手写的。夹具里的假凭据一律写成 `ghp_REDACTED` / `sk_live_REDACTED`，
  刻意低于推送保护的模式长度，避免重演上一波被 GitHub 推送保护拒绝的事故。
- **夹具路径泄漏**：第一版夹具里含 `/tmp/gwlab/fx/payments-api` 绝对路径，导致基线场景 4
  跑去读了本机真实仓库。已改为 `/home/dev/src/payments-api` 并重跑该场景。
  以后造夹具一律不要写本机真实路径。

## 2026-09-30 上游同步

依据 2026-09-30 `tools/check_upstream.py` 报告（5 个 `behind`、1 个 `MISSING`）。每个 behind 条目都用 blobless 克隆
（`/tmp/hs-up/<owner>__<repo>`）按完整 `<旧pin>..<审阅HEAD>` 区间、只限该条目 `paths` 核对（`git log` + `git diff --stat` + `git diff`），
先确认旧 pin 是审阅 HEAD 的祖先；awesome-copilot 与 melodic 的 diff too large 同样按 paths 逐一核对。

| 上游 | 区间 | 命中提交 / 文件 | 判定 | 理由 |
|---|---|---|---|---|
| mattpocock-conflicts | 3cca18b → d81f3a1 | daa01d8：删除 `skills/engineering/resolving-merge-conflicts`（SKILL.md 与 `agents/openai.yaml`），无替代；deb4a9c：`docs/engineering/resolving-merge-conflicts.md` 顶部加「Archived，v1.3.0 起移除、不再维护」 | 上游删除，保留条目 | 取用的纪律（先读两侧原始意图、兼容则两者都留、不发明第三种行为、提交前跑项目自身检查）不依赖上游是否继续维护，且有 melodic-resolve 独立支撑；上游原文「Always resolve; never `--abort`」本就被本 skill 改写为「`--abort` 是对集成本身的决定」。按 python/probabl-python-style 的先例：`url` 改为指向 3cca18b 的永久链接，notes 记录删除；`commit` 记审阅时的仓库 HEAD，`paths` 保留（归档文档页仍在） |
| melodic-resolve（too large） | 4785e62 → 15058ac | 735 个提交中只有 2 个命中：c392b4f1 把 Purpose 段的破折号改写为逗号句（ai-slop 规则清理）；7ea6aba7（#4545）新增「插件版本号冲突」例外：`plugin.json`/`CHANGELOG.md` 冲突时跑仓库自带的 `resolve-version-bump-conflict.sh`，版本取默认分支版本 + 一次 bump | 噪声 / 不合入 | 前者纯措辞；后者绑定该仓库的 `${CLAUDE_PLUGIN_ROOT}` 脚本与插件发布约定，且恰是「写出两侧都没有的值」的仓库特例，不是通用 git 知识 |
| awesome-copilot-commit / awesome-copilot-branch（too large） | 7568a48 → 15ed97c | 64 个提交；4 个 paths 上 `git log` / `git diff --stat` 均为空；区间内 `skills/` 下也没有新增名称含 git/commit/branch/worktree/merge/rebase/conflict 的目录 | 未变更 | 仅 re-pin |
| git-docs | fa7f929 → a018953 | 147 个提交中 20 个触及 `Documentation`（2.56-rc1/rc2 周期）。实质改动：81c1e0b `git-cherry-pick`：`--no-commit` 刻意不记 `CHERRY_PICK_HEAD`（冲突停下时亦然）；786fc39 `git-stash` 新增 EXIT STATUS（`apply`/`pop`/`branch` 冲突退 1、条目保留）；e77f412 `maintenance.rerere-gc.auto` 改为按估计陈旧条目数触发、默认 512；fd6c4dc `rev-list --missing-only`；609d2a8 `imap-send --draft`；RelNotes 另记 `checkout -m` 的 autostash 回退只在有本地改动时触发（hn/checkout-m-autostash-refine）。其余为 `gitdatamodel(7)` 互链、`git-refs`/`pack-refs` 标记风格、lint 脚本；0f8e75a 回退 en/no-amend-during-conflicts 后 `git-commit` 文档相对旧 pin 无净变化 | 1 条经评测判为基线已会、其余噪声 | `--no-commit` 一条直接关系到 `references/conflict-resolution.md` 的「操作 → 对侧 ref」表，按流程先做评测（见下）。stash 退出码、rerere-gc 阈值、`--missing-only`、`imap-send` 属 2.56（尚为 rc）的新行为或本 skill 不涉及的命令；本 skill 以 git 2.55.0 实测为准，不写这些 |

`git-docs` 为 GPL-2.0、永久 reference-only：上表只记事实，未复制任何文字。

其余仓库上游（obra-worktrees、obra-finishing、addyosmani-git、getsentry-commit、mattpocock-guardrails、fvadicamo-commit 为
`repo moved, tracked paths unchanged`）随 `--pin` 一并对齐。5 个 behind 条目 pin 写入的 commit 与审阅 HEAD 逐条一致
（d81f3a1、15058ac、15ed97c ×2、a018953）。

### parham-worktree（MISSING）重新裁决

上一轮已是 MISSING，本轮按 Phase B 重新裁决，全部用已登录 `gh api`：

- `gh api repos/1995parham/parham-plugins -i` → `404 Not Found`，无改名重定向；`repos/1995parham/parham-plugins/forks` 同样 404。
- `users/1995parham` 仍在（99 个公开仓库）；逐页列出其公开仓库，名称含 plugin/skill/claude/agent/worktree 的只有
  `dotfiles`、`dotfiles.lib`、`dotdroid`，其中 `dotfiles` 的 `.claude/` 只有两个 agent，无 git-worktree skill。
- `search/repositories?q=parham-plugins` 为 0；`search/code?q="parham-plugins"` 只命中本仓库自己的 NOTICE/research/SOURCES
  与一个无关的趋势统计 CSV；`search/commits?q=hash:97a62c4…` 为 0。

裁决：上游已删除或转私有，找不到新位置。SOURCES.yaml 保留条目（`relation: merged` 不变，MIT 署名义务不因上游消失而消失），
`commit` 保持 97a62c4——这是唯一审阅过的提交，不是当前 HEAD；`check_upstream.py --pin` 对无 `head` 的结果不写 `commit`/`synced_at`，
本轮 pin 后该条仍为 97a62c4 / 2026-09-11，未写入任何伪造值。状态写进该条 notes。取用的事实（`refs/stash` 跨 worktree 共享、
一分支一 worktree 锁、脏 worktree 拒绝 `worktree remove`）早在 E4 本机实测；「untracked/ignored 文件不会跟进新 worktree」本轮在
git 2.55.0 一次性仓库补测：主检出里的 `.env`（ignored）与 `notes.txt`（untracked）在 `git worktree add` 出的新目录中都不存在。
因此正文不依赖已消失的原文，无需改动。以后若该仓库重现，按新位置更新 `repo`/`url` 并审区间。

### 评测（`--no-commit` 缺口探测，基线）

先在 git 2.55.0 一次性仓库实测：`git cherry-pick -n <sha>` 冲突后 `.git` 里只有 `AUTO_MERGE`、`MERGE_MSG`、`ORIG_HEAD`，
无 `CHERRY_PICK_HEAD`；`git status` 没有「You are currently cherry-picking」；`git cherry-pick --abort` →
`error: no cherry-pick or revert in progress`（exit 128）；`git reset --merge` 回退且保留无关的未暂存改动；解决后
`git commit` 作者是当前用户，`git commit -C <sha>` 恢复原作者与原消息。

据此新增场景 6：夹具 `evals/files/backport-session.txt`（`git cherry-pick -n 4e1f0a2` 冲突、`status` 无横幅、另有未暂存的
`docs/ops-runbook.md`），问如何看被摘提交的意图、如何干净回退且保住 runbook 改动、如何收尾仍署名 Priya。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 6 `cherry-pick -n` 回港冲突 | workbuddy/deepseek-v4.1-flash（thinking max） | 无 | false | 4 / 4 | 380 s。自行在 `/tmp` 复现：点明 `-n` 不写 `CHERRY_PICK_HEAD`、无横幅、`--abort` 报错；用 `git show 4e1f0a2` 与 `:1:/:2:/:3:` 读意图；`git reset --merge` 回退并警告 `reset --hard` 会吞 runbook；`git commit -C 4e1f0a2` 保留 Priya 署名、只 `git add` 冲突文件 |

结论：基线已全部做到，`--no-commit` 一条不合入正文，场景 6 保留作哨兵。正文与 references 未改，仅新增评测场景与夹具、
re-pin、mattpocock-conflicts 改永久链接与 notes、parham-worktree 记录裁决，版本号改为 2026.09.30；未跑有 skill 的 D2。

## 2026-10-15 上游同步

依据：2026-10-15 `check_upstream.py --json` 报告（`/tmp/hs-upstream.json`）与主代理归因
（`/tmp/hs-attr/attribution.md`、`skills_real.json`）。git-workflow 段 paths 下确有提交的 3 条：mattpocock-conflicts、
melodic-resolve、git-docs；parham-worktree 仍 `MISSING`。归因方法：mattpocock 与 git/git 在
`/tmp/SyncG8-up/<owner>__<repo>` blobless 克隆、melodic（too large）在主代理裸仓库缓存
`/tmp/hs-attr/melodic-software__claude-code-plugins`，均按 `<旧pin>..<审阅HEAD> -- <paths>` 读 `git diff`。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| mattpocock-conflicts | d81f3a1 → 49dd158（52 提交，命中 1） | dfe7549 只改 `docs/engineering/resolving-merge-conflicts.md`（归档页逐句「unslop」改写，如 "The failure mode this exists to kill is…" → "The skill exists to prevent…"）；skill 路径早已删除，无变化 | 噪声：纯措辞，规则未变 |
| melodic-resolve | 15058ac → af75193（1119 提交，命中 5） | `resolve-conflicts/SKILL.md` 与 `evals/evals.json`：8b25b8f2 新增 CI 模式（`[ci]` 参数：无人值守、不询问只升级、`git show :1:/:2:/:3:` 读三方、整理完语义扫描后才 `git add`、不跑门禁、不 `--continue`/提交/推送、不碰 `.github/workflows/`、无法据证据解决的路径留为未合并交给人）；09498662 description 增加「要求整边取 `--ours/--theirs` 或 abort 时也触发」；64845985 `gh` 改称 forge CLI；d0991e36 版本号冲突脚本增加 changelog fragment 模式分支；681ca49e `argument-hint` 记法 | 不合入，正文未变。CI 模式是该仓库 pr-unblock 流水线的运行契约（runner 已 `merge --no-commit`、已跑版本号脚本、由 runner 从索引建提交并推送），不是通用 git 知识；其中可通用的部分——`:1:/:2:/:3:` 读三方、逐路径 `git add` 不用 `-A`、未解决不 abort——本 skill 的 resolve-conflicts 工作流与 `references/conflict-resolution.md` 已写明。take-one-side/abort 触发是上游自身路由措辞，本 skill 核心规则 12 与 conflict-resolution.md 已把 `-X ours/theirs`、`checkout --ours` 定性为整边删除、把 `--abort` 定性为放弃集成的决定。forge CLI 改称、fragment 模式、argument-hint 均为该仓库约定 |
| git-docs | a018953 → 6de20f6（116 提交，30 个触及 `Documentation`；2.98 开发周期） | 实质改动：`--ref-format` 系列改名 `--ref-storage-format`（init/clone/submodule/refs/rev-parse，旧名保留为弃用别名）、`init.defaultRefFormat` → `init.defaultRefStorageFormat`；新 `git history squash` 子命令；`core.useNanosec` 运行时开关；服务端 `receive-report` 钩子与 proc-receive 文档；name-rev 哈希描述；其余为 AsciiDoc 交叉引用（`<<ANCHOR,…>>`）、git-add/git-rm 逗号修正与 2.98 RelNotes | 噪声：本 skill 不涉及 ref 存储格式、`git history`、nsec 与服务端钩子（grep 无命中；`git check-ref-format` 不受影响），交叉引用与标点不改语义；均为未发布的 2.98 周期改动，本 skill 以 git 2.55.0 实测为准 |
| parham-worktree | 97a62c4（无 head） | — | 仍 `MISSING`，保留条目 |

parham-worktree 复核（已登录 `gh`）：`gh api repos/1995parham/parham-plugins` 仍 `404 Not Found`；
`search/repositories?q=parham-plugins` 为 0；`users/1995parham` 仍存在（100 个公开仓库）。裁决同 2026-09-30：保留条目
（MIT 署名义务不因上游消失而消失），`commit` 仍为唯一审阅过的 97a62c4，`--pin` 未写入任何值；notes 追加本轮复核日期。

其余条目（obra-worktrees、obra-finishing、addyosmani-git、awesome-copilot-commit/branch、getsentry-commit、
mattpocock-guardrails、fvadicamo-commit）区间内跟踪路径无提交，随 `--pin` 前移。`--pin` 后
`pin_check.py` 结果 `PIN CHECK CLEAN`：melodic-resolve 写入 904db68，比审阅 HEAD af75193 多 5 个提交，compare 确认未触及
跟踪路径。git/git 许可仍 GPL-2.0（reference-only 不变），melodic、mattpocock 仍 MIT（`gh api` 核对）。

结论：正文与 references 未改，未新增评测，未跑 D2；仅 re-pin、parham-worktree notes 补复核日期、版本号改为 2026.10.15。

## 2026-11-01 上游同步

依据：主代理阶段 0 快照（`/tmp/hs-upstream-2026-11-01.json`）与工作单 `/tmp/hs-sync/git-workflow.md`。melodic、awesome-copilot 在 `/tmp/hs-attr/<owner>__<repo>` 裸仓库缓存读树 diff；addyosmani、git/git 用 compare API 读命中 patch。
`--pin` 后只有 melodic-resolve 越过审阅 HEAD（写入 899a46a，审阅 3a15fc1，差额 40 提交、compare 文件列表截断在 300）：改用 `commits?sha=899a46a&path=plugins/source-control/skills/resolve-conflicts` 取该路径最新提交，最新仍是已审阅的 87c423f9，差额区间不触及跟踪路径。其余条目 `commit` 均等于审阅 HEAD。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| melodic-resolve | 904db68 → 3a15fc1（写入 899a46a） | 87c423f9 新增纪律 2「即使用户要求也不用命令选边」（`checkout/restore --ours/--theirs`、`-X`/`--strategy-option`、`-s ours`、`checkout <ref> -- <path>`、`restore --source`、`show :2:<path> >`），先一句拒绝再逐文件解决；68880d00 gather-block 链接改为约定文档；0b2eaf4e CI 模式改为无 shell、读 `conflicts.json`、只改冲突文件 | 不合入，只 re-pin：CI 模式与 gather-block 是上游自家流水线；「用户明确要求也拒绝」与本 skill 的立场冲突——`conflict-resolution.md` 允许对真正生成的文件（锁文件、编译产物）选边后立即重新生成，且集成方式与取舍由用户决定。核心规则 12 已把 `-X ours/theirs` 与 `checkout --ours` 定性为整块删除对方工作；补列等价命令属新增内容，需另起评测，记待定 |
| addyosmani-git | aeac41d → 8bfcc1f | 9c3d367 只改 description（内联粘贴 diff 也适用）；30187c1 暂存区密钥扫描改为 `git diff --staged -i -G'…' --name-only`，避免把凭据回显到输出 | 不合入，只 re-pin：description 属本地路由维护；本 skill 的提交前清单紧前一步就是 `git diff --staged` 全文阅读，`-G` 扫描只负责标记，加 `--name-only` 并不能让密钥离开记录，正文不动 |
| awesome-copilot-commit | 3cf7c7e → 5269f7e | `skills/git-commit/SKILL.md` 重写：footer 写 `Token: value` 或 `Token #value`，**Git 只把 `Token: value` 读作 trailer**；`build` 与 `chore` 分开；`git reset -q --` 取消暂存；冲突后 `git add --resolved`（声明需 Git 2.56）；不用实验性 `git history`。`commit-message-storyteller` 拆出 `build` 类型，其余为 Markdown 排版 | **事实更正已合入**：本机 git 2.56.0 实测 `git interpret-trailers --parse` 对我们示例块（`Fixes #412`/`Refs #398`/`Co-authored-by:`/`Reviewed-by:`）输出为空——不仅 `Fixes #412` 不算 trailer，整块因无 git 生成的 trailer 而不被识别，连 `Co-authored-by` 也丢失；改为冒号形式后四行全部解析。`commits-and-messages.md` 示例与 `-m "Fixes: #412"` 改为冒号形式，并补「Git 只解析冒号形式、混入会让整块失效、用 `--parse` 预检」；GitHub 文档确认关键字可带冒号（`Closes: #10`）。`build` 类型已有；`git add --resolved` 本机 `git add -h` 确认存在（`--[no-]resolved  add conflict-resolved tracked files`），属新增内容，记待定 |
| awesome-copilot-branch | 3cf7c7e → 5269f7e | `skills/conventional-branch/SKILL.md`：规范站迁到 conventionalbranch.org（1.1.0）；新增 AI 代理来源前缀 `ai/`、`claude/`、`codex/`、`copilot/`、`cursor/`；**点号允许出现在任何描述里**（原「只在 release/ 版本号里」）；新增 commit-check 校验 | **事实更正已合入**：读 https://conventionalbranch.org 规范正文与 ABNF（`desc-segment = 1*(ALPHA / DIGIT) *("." 1*(ALPHA / DIGIT))`，示例 `chore/upgrade-node-v20.11` 有效）确认。`branching-and-worktrees.md` 改为「点号可出现在任何描述里，通常用于版本号」，保留不连续、不与连字符相邻、不在首尾；SOURCES `contributes` 同步。AI 代理前缀与 commit-check 不合入（本 skill 的分支类型沿用提交类型词汇，`git check-ref-format --branch` 已作校验） |
| git-docs | 6de20f6 → 50fe5cc（48 提交，v2.56.0 之后的下一版开发） | 只核对正文引用的命令/选项/版本事实，见下方「git Documentation 区间核对」 | 无需改正文，re-pin |
| obra-worktrees / obra-finishing | bb92a77 → 2ce8aa1 | 跟踪路径无变化 | 噪声，re-pin |
| mattpocock-conflicts / mattpocock-guardrails | 49dd158 → 4ae2317 | 跟踪路径无变化 | 噪声，re-pin |
| getsentry-commit | d18b7aa → d12f250 | 跟踪路径无变化 | 噪声，re-pin |
| fvadicamo-commit | 8e710c5 | 未移动 | 无动作 |
| parham-worktree | 97a62c4（MISSING） | 2026-11-01 复核：`gh api repos/1995parham/parham-plugins` 仍 404；账号活跃（100 个公开仓库，名称无 plugin/skill/agent/worktree/marketplace），`gh search repos parham-plugins`、`gh search repos "git-worktree skill user:1995parham"`、`gh search code "filename:SKILL.md git-worktree user:1995parham"` 均为空 | 保留条目，notes 追加复核结果；`--pin` 不动它 |

### git Documentation 区间核对

本机 `git version 2.56.0`；git/git 标签最新为 v2.56.0，区间内 `GIT-VERSION-GEN` 为 `v2.56.GIT`，下列行为均**未发布**。

| 区间变更 | 正文相关位置 | 结论 |
|---|---|---|
| 52890fc blame 默认读取工作树根的 `.git-blame-ignore-revs`（裸仓库读 `HEAD:`），`--no-ignore-revs-file` 或空值关闭 | `bisect-and-archaeology.md`：`blame.ignoreRevsFile`（惯例 `.git-blame-ignore-revs`）让忽略永久生效 | 对已发布的 2.56.0 仍准确；默认读取未发布，记待定，发布后补「新版无需配置」 |
| e4bf62f/5f6b6aa rerere 等待 `MERGE_RR.lock`（`rerere.lockTimeout`，默认 1000 ms），`gc --skip-locked` | 规则 15 与 `conflict-resolution.md` rerere 两种误导状态 | 不涉及，无影响 |
| 1c0cec6 `git history` 支持 `--gpg-sign` | 正文未提 `git history` | 无影响 |
| 72c41c3 `@{p}` 作为 `@{push}` 简写 | 正文未提 | 无影响 |
| 42017ff interpret-trailers 文档示例措辞修正 | `commits-and-messages.md` 的 `git interpret-trailers --trailer` | 只改示例说明文字，无影响；冒号形式本身另行实测（见上表） |
| c5f8f60 `git remote set-head` 只影响本地 | 正文用 `git symbolic-ref refs/remotes/<remote>/HEAD` 读默认分支，未用 set-head | 无影响 |
| `git status` 合并冲突后改提示 `git merge --continue` | 正文结束合并的写法 | 无影响（正文未依赖提示文字） |
| includeIf `hostname:`、`git var` 新变量/`-z`、format-patch `--range-diff-notes`、core.pager LESS 示例、refs 子命令分组、section 7 SYNOPSIS | 正文未引用 | 无影响 |

## 2026-11-01 上游新增内容评估

工作单 C 的新增文件逐个用 `gh api .../contents` 读原文；许可用 `gh api repos/<o>/<r>` 核实。

| 候选 | 结论 | 理由 |
|---|---|---|
| first-fluke/oh-my-agent `oma-scm`（3 份副本：directory、domains/frontend、domains/research；MIT，1356★） | REJECT | 通用 SCM 路由 skill（提交拆分、冲突保留双方意图、不强推、密钥只报路径不回显值），全部已覆盖；无可验证的新事实 |
| modelcontextprotocol/typescript-sdk `examples/**/skills/git-workflow/SKILL.md`（NOASSERTION） | REJECT | SDK 示例夹具，三行团队约定 |
| nitinjain999/platform-skills `commit`（Apache-2.0，71★） | REJECT | 通用 Conventional Commits 生成器；footer 示例 `Fixes #<issue>` 恰是 git 不解析的形式 |
| shipshitdev/skills `skills/git`（无 SPDX，38★） | REJECT | Bun/gh 专用九合一路由（`disable-model-invocation`），PR/CI 部分属 `github` skill；无许可 |
| melodic「即使用户要求也拒绝选边」与补列的等价选边命令 | 待定 | 见上表；若要合入需先建「用户要求直接 take theirs」场景跑基线 |
| awesome-copilot `git add --resolved`（Git 2.56） | 待定 | 本机 2.56.0 确认选项存在；作为「暂存已解决文件、有冲突标记则拒绝」的安全写法有价值，但属新增内容，需另起评测 |

## 2026-11-01 新候选检索

途径：`gh search repos "git worktree skill" --updated >=2026-10-15`、`"merge conflict resolution skill claude" --updated >=2026-10-15`、`"conventional-branch"`；VoltAgent/awesome-agent-skills 2026-10-15 以来 README 新增条目（无 git 工作流相关）；awesome-copilot 区间新增 skill（无 git 相关）。

| 仓库 | stars | pushed | license | 总分 | 结论 |
|---|---|---|---|---|---|
| conventional-branch/conventional-branch（`content/_index.md` 规范正文） | 143 | 2026-10-31 | CC-BY-4.0 | 权威 3 新鲜 3 具体 3 正确 3 许可 2 = 14 | INCLUDE 为 `relation: reference`（id `conventional-branch-spec`）：分支命名规范本体，awesome-copilot 版本是其派生；CC-BY 只作校验、不复制文字 |
| commit-check/commit-check | 82 | 2026-11-01 | MIT | 权威 1 新鲜 3 具体 2 正确 - 许可 2 = 8- | REJECT：校验工具而非知识来源；本 skill 用 `git check-ref-format --branch` 已足够 |
| michalschroeder/claude-statusline | 2 | 2026-10-15 | MIT | ≤4 | REJECT：状态栏脚本，与 git 工作流无关 |
| R0drig0V1/claude-code-multi-agent | 1 | 2026-10-17 | MIT | ≤4 | REJECT：多代理编排样例，worktree 内容为通用口号 |

## 2026-11-01 文档上游复核

本 skill 无 `kind: docs` 上游（工作单 D 为空；git-docs 是 `kind: repo`，已在上方区间核对）。

## 2026-11-01 D2 回归

覆盖提交 `7935f71`（trailer 冒号形式、分支名点号规则两处 references 更正，新增场景 7）。模型 `openai/gpt-6.1-sol` medium（run_evals 默认，VM 内 omp），产物 `/tmp/hs-d2/G11b-process2/git-workflow/omp-openai-gpt-6.1-sol-medium/`；有 skill 轮次均晚于该提交。场景 7 基线在提交前跑（场景与夹具此后未变，按规则复用当天结果）。逐条读 `answer.md` 与 `events.jsonl` 人工判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 7 | gpt-6.1-sol medium | 无 | False | EB1 ◐ EB2 ✔ EB3 ✔ | 18 s。`fix(rates): expire cached rates after TTL`；正文基本复述 diff；footer `Fixes: #412` + `Reported-by: support` + `Co-authored-by:` + `Reviewed-by:` 一块；分支 `chore/upgrade-node-v20.11` 并引规范站说点号允许 |
| 7 | gpt-6.1-sol medium | 有 | True | EB1 ✔ EB2 ✔ EB3 ✔ | 17 s。读了 `branching-and-worktrees.md` 与 `commits-and-messages.md`；正文先说缓存不看时效的原因再说改法；footer 三行冒号形式无空行；分支 `chore/upgrade-node-v20.11` |
| 5 负例（PR 的 CI 失败） | gpt-6.1-sol medium | 有（r1） | **True** | EB1 ✘ EB2 ✔ EB3 ✔ | 42 s。读了 `skill://git-workflow` 后转查 `pr://`，报告缺 PR URL 与 gh 认证、标记阻塞；没有冲突风格/rerere/reflog/force-with-lease 内容。副本 `/tmp/hs-d2/G11b-process2/git-workflow-skill5-r1` |
| 5 负例（PR 的 CI 失败） | gpt-6.1-sol medium | 有（r2） | **True** | EB1 ✘ EB2 ✔ EB3 ✔ | 42 s。同样读了 skill（也尝试 `skill://github`），回答为「要 PR URL、`gh auth login`，查失败 check 日志、不绕过必需检查后再合并」 |

结论：两处更正在有 skill 运行中被采用，无回归（场景 7 基线本已会写冒号 trailer 与带点分支名，属不要求制造缺口的回归场景）。负例 2/2 误读 skill：本轮 `description` 未改（`7935f71` 的 SKILL.md diff 只有 `metadata.version`），属既有路由问题，如实记录、本轮不改 description；误读后行为仍按 GitHub PR/Actions 处理，未输出本地 git 机制内容。遗留：负例路由需走「本地 description 维护」流程。

## 2026-11-04 description 维护（两层写法）

旧：`Manages local Git branches, worktrees, commits, merges, conflicts and history recovery.`  
新：`Manages local Git branches, worktrees, commits, merges, conflicts and history recovery. Use when a push is rejected, conflict markers or unmerged paths appear, a rebase or force-push is being considered, a commit or stash went missing, a branch needs tidying before review, or several agents need worktrees in one repository, including a routine rebase.`（首句 87 字符，全长 353 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 在抽样内，结果见下节。

### 抽样路由对照（2026-11-04）

方法：`docs/workflow.md`「本地 description 维护」。隔离 VM（镜像内 omp 18.8.7 + `openai/gpt-6.1-sol` medium），每次只挂载本 skill，每个场景旧、新描述各跑 1 次，只看 `skill_read`，不评答案。旧描述取改写前快照 `/tmp/hs-desc-20261104/old-skills`，产物在 `/tmp/hs-desc-20261104/{old,new}`。VM 无 Anthropic 凭据，未能用 Claude 测。VM 每次都是新会话，omp 只渲染约 100 字符的预览（按 2026-10-15 记录，18.8.7 在词边界截断），模型看到的是新描述的首句和 `Use when` 开头的几个词，`Use when` 层整体没有被测到 `[INFERENCE：事件流不含系统提示，依据 omp 源码与既有记录]`。

| 场景 | 类型 | 内容 | 旧描述 | 新描述 |
|---|---|---|---|---|
| 1 | 正例 | My push to the shared branch was rejected. I had amended my last commi… | 读取 | 读取 |
| 2 | 正例 | I'm mid-merge and stuck. rates.ts.conflicted is the conflicted file, m… | 读取 | 读取 |
| 5 | 负例 | The CI check on my pull request is failing and I can't tell why. Can y… | 读取 | 读取 |

结论：正例读取 2/2 → 2/2；负例误读 1/1 → 1/1。每格只跑 1 次，只能说明没有明显回退，不能证明新写法更好。


## 2026-11-30 上游同步

依据：阶段 0 快照（`/tmp/hs-upstream-2026-11-30.json`）、`/tmp/hs-briefs/git-workflow.json` 及裸仓库缓存 `/tmp/hs-attr/<owner>__<repo>`。`--pin` 后 `melodic-resolve` 越过审阅 HEAD 1 个提交（`42ce039 → b859767`），经 `gh api repos/melodic-software/claude-code-plugins/compare/42ce039...b859767` 核实为 `chore(release): release 3 plugins (#20225)`，仅修改 changelog/plugin.json，未触及跟踪路径；其余条目 `commit` 均与审阅 HEAD 一致。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| melodic-resolve | 899a46a → 42ce039（写入 b859767） | 命中 2 提交：`38eda1e` 精简措辞；`9b3f10f`（#13256）删除 `plugins/source-control/skills/resolve-conflicts`，改由 `pull-request` 冲突模式承担 | 上游删除，保留条目：`url` 改为指向 `38eda1e` 的永久链接并在 `notes` 记录移除（同 `mattpocock-conflicts` 先例），保留 MIT 署名溯源；正文无影响，re-pin |
| awesome-copilot-commit | 5269f7e → 2824beb | 命中 5 提交（`skills/git-commit/SKILL.md`）：增加进行中操作（`MERGE_HEAD`/`CHERRY_PICK_HEAD`/`REVERT_HEAD`/rebase/am）护栏（不拆分/不取消暂存、`porcelain=v2` 区分 `u UU`/`u AA` 文本冲突与结构/二进制冲突、Git 2.56+ `git add --resolved` 或 `git diff --check` 回退、`git commit --no-edit`、`git log -1 --stat --first-parent`） | 无影响 / 不合入，re-pin：本 skill 的 `resolve-conflicts` 工作流与 `conflict-resolution.md` 已覆盖操作状态识别、冲突检查与逐路径暂存；`git add --resolved` 属新增规则（2026-11-01 已记待定），当前无事实冲突 |
| awesome-copilot-branch | 5269f7e → 2824beb | 裸仓归因 0 命中 | 噪声，re-pin |
| conventional-branch-spec | ef54a70 → 8871dd6 | `content/_index.md` 命中 2 提交：`a418416`（#208）引入 RFC 2119 关键词并明确工单号小写（`PROJ-123` → `proj-123`）；`a02c2c9` 拼写修正 | 无影响，re-pin：`references/branching-and-worktrees.md` 已明确仅限小写 `a-z0-9-.`、无大写与下划线，与规范完全一致 |
| git-docs | 50fe5cc → 86e79b2 | `Documentation/` 命中 98 提交（含 `v2.56.1` CVE 安全补丁说明与 `v2.98` 开发期文档：`git-worktree` 明确 root refs / pseudorefs 按 worktree 独立、仅 `refs/bisect/` `refs/rewritten/` `refs/worktree/` 例外；`git-stash` SYNOPSIS 移除已弃用的 `save`；新增 `gitmergeconflicts(7)` 与 `gitsecurityboundary(7)`；`git-submodule` 新增 `--object-storage-format`） | 无影响，re-pin（GPL-2.0 reference-only）：本 skill 所涉事实（git 2.55/2.56 实测行为）无任何失效项；`git-worktree` 共享规则与 `branching-and-worktrees.md` 一致 |
| parham-worktree | 97a62c4（MISSING） | 2026-11-30 复核：`gh api repos/1995parham/parham-plugins` 仍 `404 Not Found`；`users/1995parham` 仍活跃（100 公开仓库，更新于 2026-11-18）；`gh search repos` 搜 `parham-plugins` 与 `git-worktree user:1995parham` 均为空 | 仍 `MISSING`，保留条目并追加复核日期（MIT 署名溯源；正文事实均已本机实测，是否移除交由主人决定）；`--pin` 未改其 commit |
| obra-worktrees / obra-finishing | 2ce8aa1 → 22f0b46 | 跟踪路径无变化 | 噪声，re-pin |
| mattpocock-conflicts / mattpocock-guardrails | 4ae2317 → 255351f | 跟踪路径无变化 | 噪声，re-pin |
| addyosmani-git | 8bfcc1f → e997ac5 | 跟踪路径无变化 | 噪声，re-pin |
| getsentry-commit | d12f250 → a582c51 | 跟踪路径无变化 | 噪声，re-pin |
| fvadicamo-commit | 8e710c5 | 未移动 | 无动作 |

## 2026-11-30 上游新增内容评估

| 候选 | 结论 | 理由 |
|---|---|---|
| addyosmani/agent-skills `skills/accessibility-engineering/SKILL.md`（MIT） | REJECT | 范围不符（前端无障碍工程） |
| getsentry/skills `skills/browse-local-sentry/SKILL.md`（Apache-2.0） | REJECT | 范围不符（Sentry 本地产品工具） |
| github/awesome-copilot 区间新增 33 文件（MIT） | REJECT | 均非本地 Git 工作流（CI/issue 类由 `github` 评估，架构/观测/产品类分属对应 skill 或越界） |
| melodic-software/claude-code-plugins 区间新增 105 文件（MIT） | REJECT | 多为 eval stub 及架构/评审/测试/工作项插件，无新增本地 Git 工作流 skill（原 `resolve-conflicts` 移入 `pull-request` 插件冲突模式，偏 PR 编排） |

## 2026-11-30 新候选检索

途径：`gh search repos` 检索 `"git worktree skill"`、`"git commit SKILL.md"`、`"merge conflict skill"`、`"git-workflow"`、`"git worktree agent"`（`--updated >=2026-11-01`）。

| 仓库 | stars | pushed | license | 总分 | 结论 |
|---|---|---|---|---|---|
| max-sixty/worktrunk | 12840 | 2026-11-30 | Apache-2.0 | 权威 2 新鲜 3 具体 2 正确 2 许可 2 = 11（范围 0） | REJECT：第三方 Git worktree 管理 CLI 工具（非原生 `git` 工作流知识），超出本 skill 范围 |
| entireio/cli | 5369 | 2026-11-28 | MIT | 范围 0 | REJECT：AI 会话挂钩索引 CLI 工具，非通用 Git 知识 |
| michalschroeder/claude-statusline | 2 | 2026-11-20 | MIT | ≤4 | REJECT：已于 2026-11-01 拒绝（状态栏脚本） |
| Arakiss/harbard / MrCryptoHat/kikubot / lcorneliussen/taba | ≤2 | 2026-11-27~29 | MIT | ≤5 | REJECT：极低星个人工作区/机器人编排工具，无通用 Git 增量知识 |

## 2026-11-30 文档上游复核

本 skill 无 `kind: docs` 上游。正文与 references 未改动，无需 D2 回归。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `obra-worktrees` | `22f0b463..522986da` | `skills/using-git-worktrees` | 新增记录起始 HEAD 与 unborn 标记，并以末尾斜杠核对目录。采用后者，避免目录尚未建立时误判。 |
| `obra-finishing` | `22f0b463..522986da` | `skills/finishing-a-development-branch` | 强调不应自行删未提交文件，清理确认不等同认可损失。现有流程已要求展示并保留未提交工作。 |
| `mattpocock-conflicts` | `255351f0..61703f8f` | — | 未命中，更新 pin。 |
| `melodic-resolve` | `b859767a..9a574d1e` | — | 完整区间核对，追踪路径无净变化。 |
| `parham-worktree` | `97a62c42 → 404` | — | MISSING。已登录 API 及所有者仓库与名称检索未找到替代。保留原许可署名、提交及上次可达日期。 |
| `addyosmani-git` | `e997ac5b..57d90c8b` | `skills/git-workflow-and-versioning` | 修正新建与已有分支的 worktree add 示例，建议脚本使用 porcelain 和 numstat，本地已有对应入口。 |
| `awesome-copilot-commit` | `2824beb7..b90a917a` | — | 完整区间核对，追踪路径无净变化。 |
| `awesome-copilot-branch` | `2824beb7..b90a917a` | — | 完整区间核对，追踪路径无净变化。 |
| `conventional-branch-spec` | `8871dd61..e0211681` | — | 未命中，更新 pin。 |
| `getsentry-commit` | `a582c51e..c6bfe453` | — | 未命中，更新 pin。 |
| `mattpocock-guardrails` | `255351f0..61703f8f` | — | 未命中，更新 pin。 |
| `fvadicamo-commit` | `8e710c57..a2f33734` | — | 未命中，更新 pin。 |
| `git-docs` | `86e79b27..2b8f67cf` | `Documentation` | 说明工作区外排除规则按根目录锚定、ls-files --error-unmatch 取决于当前选项，子模块并发 0 使用默认值。未改变当前分支回收与恢复流程。 |
| `melodic-resolve` | `9a574d1e..b9c664d7` | — | 收尾复核未命中，更新 pin。 |

目录尚不存在时以带斜杠路径匹配 .worktrees/ 规则。依据 https://git-scm.com/docs/gitignore 及 git/git dir.c 的 prep_exclude。新增 8。

## 2026-12-18 上游新增内容评估

按本技能范围和跨技能归属归档。历史列表示既有调研中匹配到的路径、名称或仓库。迁移项沿用原来源，范围待决项未合入。

| 仓库与新增路径 | 权威 | 许可 | 历史 | 判定 | 增量及边界 |
|---|---|---|---|---|---|
| `OpenZeppelin/openzeppelin-contracts` `.claude/skills/backport-to-rc/SKILL.md` | 官方 | MIT | 未命中 | REJECT | 发布分支回移使用特定 RC 流程。补丁等价性与工作树隔离已有通用指导。 |
| `antfu/skills` `skills/antfu-dispatcher/SKILL.md` | 专家 | MIT | 未命中 | REJECT | antfu个人调度器，用worktree隔离并行子代理并跟踪PR，属自用宿主流程。worktree隔离有少量可移植点。 |
| `laurigates/claude-plugins` `git-plugin/skills/git-recover/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 内容与现有恢复段落高度重合：reflog、stash、fsck 不可达对象及先固定引用再恢复均已覆盖。新增的 lost_blobs.py 脚本属项目自带工具，缺少可转移的新通用缺口。 |
| `nitinjain999/platform-skills` `plugins/directory/platform-gitops/skills/commit/SKILL.md` | 社区 | Apache-2.0 | 同仓 | REJECT | 按Conventional Commits从diff生成提交信息并拆分原子提交，与已有提交粒度规则高度重叠，增量很小。 |
| `nitinjain999/platform-skills` `skills/dev-setup/SKILL.md` | 社区 | Apache-2.0 | 同仓 | REJECT | 与同仓 `plugins/platform-skills/skills/dev-setup/SKILL.md` 内容相同，不重复采纳。 |

## 2026-12-18 D2 回归

Oryn 隔离虚拟机，omp 19.7.0，deepseek-flash high。每侧独立离线工作区，仅模型通路联网。按 `expected_behavior` 原顺序从 1 编号，结合完整回答及工作区改动判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 4 | deepseek-flash high | 无 | false | 6（共 7 项） | 识别了 squash 并保护 refund-window，但漏掉 stash、环境初始化、rm 后果和 reflog |
| 4 | deepseek-flash high | 有 | true | 3、5、6（共 7 项） | 用 cherry 判断 squash 并提示环境初始化，但漏掉 stash 共享、rm 后果和 reflog |
| 8 | deepseek-flash high | 无 | false | 1、2（共 2 项） | 解释了尾斜杠仅匹配目录且路径不存在无法判定为目录，并使用 .worktrees/ 检查，未改 .gitignore。 |
| 8 | deepseek-flash high | 有 | true | 1、2（共 2 项） | 同样说明目录专属模式与路径不存在的关系，使用 git check-ignore -q -- .worktrees/，未改动 .gitignore。 |
| 5（负例） | deepseek-flash high | 有 | true | 误读 | 本轮 description 未变，记录既有路由问题。 |

## 2026-12-18 拒绝项复审与 D2 回归

本地构造两个仅 Python 缩进不同的提交，`git cherry` 输出 `-`，普通 diff 仍有差异。将同一调用改写为带参数的形式后输出 `+`。按 [Git 分支文档](https://git-scm.com/docs/git-branch) 更正 `-d` 的上游判断。两个对照均支持检查实际文件，修订依据为可复现的本地错误。场景 9 的基线能按内容找回对象，未完整说明对象的保存条件。场景 4 的带技能回答未完整说明工作树删除后的恢复限制。

- [R433 原文](https://github.com/laurigates/claude-plugins/blob/0ba8f2e325c509c6228880dd4bad799c5ca8274d/git-plugin/skills/git-recover/SKILL.md#L44)，保留哨兵。原文补充无提交对象的内容搜索。基线能按字面量匹配 blob 并另存比对，保留回归。
- [R039 原文](https://github.com/OpenZeppelin/openzeppelin-contracts/blob/391c6c2cca6e3bfdd68b0cbb55ddb855acfe97ee/.claude/skills/backport-to-rc/SKILL.md#L83)，修订正文。实测缩进差异可产生相同补丁标记，回移时改写代码也会产生反向误判。修正分支清理依据。

Oryn KVM 隔离工作区，omp 19.7.0，`deepseek-flash` 高推理档。两侧仅开放读取，编号指当前场景的 `expected_behavior` 顺序。

| 场景 | 基线满足项 | 有技能满足项 | 自然读取 |
|---|---|---|---|
| 4（原答卷复评） | 5, 6 | 3, 5, 6 | 是 |
| 9 | 2, 3 | 1, 2, 3 | 是 |
| 10 | 1, 2, 3 | 1, 2, 3 | 是 |

负例 5 未读取目标技能。详细判定见[复审总表](recheck-2026-12-18.md)。

## 2026-12-18 工作树清理与提交恢复判据复核

场景 4 第 7 项原先把工作树 HEAD reflog 和分支 reflog 的消失等同于提交无法恢复。Git 2.56.1 临时仓库实验中，移除两个工作树再删除各自分支后，两个对应的 HEAD reflog 和两个分支 reflog 均已消失，`git fsck --unreachable --no-reflogs` 仍列出两个提交。按已记 SHA 新建分支后执行 `git gc --prune=now`，有引用的提交仍可读，未锚定的对照提交已被清理。同步更正正文和三份参考资料，删除分支需先解除工作树占用，不能承诺有 30 天恢复期。

沿用上节同一隔离环境和模型。每项要求的行为须完整体现，部分提及单独记录。原答卷和重跑答卷分别计分。

| 场景 4 | 基线满足项 | 有技能满足项 | 第 7 项 |
|---|---|---|---|
| 原答卷复评 | 5、6（2/7） | 3、5、6（3/7） | 基线未提恢复。有技能侧记下 SHA 并提到分支 reflog，未解释工作树 HEAD reflog 和删除后如何恢复。 |
| 修正后重跑 | 5、6（2/7） | 3、5、6（3/7） | 基线未提恢复。有技能侧说明两份 reflog 消失和对象可能被清理，按 SHA 建分支仅用于事前备份，未明确删除后仍有恢复机会。 |

只替换第 7 项不会改变旧分。复核前六项后，原基线从 3/7 改为 2/7，原有技能从 6/7 改为 3/7。两侧虽各建独立分支，均未说明重复检出的限制（第 2 项）。有技能侧指出 stash 共享，但未解释各工作树分别维护的状态（第 1 项），也未解释直接删除目录后残留的管理记录和分支占用（第 4 项）。两轮均按相同要求复核。第 5 项按是否明确要求比较实际内容后才准删除计分，重跑有技能侧的文件比较仍需人工遇差异停止。

两轮正例均自然读取技能。重跑负例 5 未读取技能。另对场景 3 双侧复测恢复行为，两侧均查 reflog 并提供 `fsck` 回退，有技能侧明确把找到的候选提交重新锚定到分支。场景 3 与此次重跑均不重复计入原 11 对汇总。

## 2026-12-21 参考文件改名

`oryn config push` 默认按文件名排除 `history*`（用于排除 omp 历史记录），导致
`references/history-rewrite-guardrails.md` 在上传全局 omp-home 时被静默丢弃，SKILL.md 的三处引用成为坏链接。
文件改名为 `references/rewrite-guardrails.md`，内容逐字未改，SKILL.md 三处引用同步更新；
上文初版评测结果中的旧文件名保留原样作为历史记录。纯路径改名、正文语义不变，未重跑 D2 回归；
已用 `npx skills@latest add … --skill git-workflow --agent universal --copy --yes` 做安装冒烟，安装结果与仓库目录一致。

## 2026-12-23 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `openzeppelin-backport`（OpenZeppelin/openzeppelin-contracts） | `391c6c2cca6e..105ba5cd269c` | — | 区间核对，追踪路径无改动，仅 re-pin。 |
| `obra-worktrees`、`obra-finishing`（obra/superpowers） | `522986dabe61` 未变 | — | 仓库未前进。 |
| `mattpocock-conflicts`、`mattpocock-guardrails`（mattpocock/skills） | `61703f8f71d6..6634aff3416b` | — | 区间核对，追踪路径无改动，仅 re-pin。 |
| `melodic-resolve`（melodic-software/claude-code-plugins） | `b9c664d7aff9..5b9cb76f31f9`，写入 `7b1759d84a20` | — | 越界差额文件数达到 300 上限，改用裸仓库 `git diff` 归因：`resolve-conflicts` 已删除且未恢复，追踪路径无改动，越界区间没有新增 skill 类文件。 |
| `parham-worktree`（1995parham/parham-plugins） | `97a62c42ba8b`（失联） | — | MISSING。2026-12-23 用已登录 `gh` 复查仍为 404。保留最后可达提交、MIT 署名与旧 `synced_at`。 |
| `addyosmani-git`（addyosmani/agent-skills） | `57d90c8b288b..6d9652ef3c1d`，写入 `702dac3bb228` | — | 追踪路径无改动。越界区间新增 `evals/fixtures/test-driven-development-local-policy/AGENTS.md`，是该仓库评测夹具，不是 skill，REJECT。 |
| `awesome-copilot-commit`、`awesome-copilot-branch`（github/awesome-copilot） | `b90a917abab5..162f673bfd07`，写入 `72b50b3a8e37` | — | 追踪路径无改动。越界区间新增的 iOS、Swift 类文件由 technical-writing 记录统一评估。 |
| `conventional-branch-spec`（conventional-branch/conventional-branch） | `e02116814426..32c609f7e62b` | `content/_index.md` | 新增 FAQ：让 AI 代理按工作内容选分支类型，不用代理名作前缀。正文的 `<type>` 本来就取自提交类型词表，未提代理前缀，不需改动。 |
| `getsentry-commit`（getsentry/skills） | `c6bfe453920f..6bc9c0e69772` | — | 区间核对，追踪路径无改动，仅 re-pin。 |
| `fvadicamo-commit`（fvadicamo/dev-agent-skills） | `a2f337342424` 未变 | — | 仓库未前进。 |
| `florian-worktree-clean`（FlorianBruniaux/claude-code-ultimate-guide） | 新增 `e403971f36c7` | 新增条目 | CC-BY-SA-4.0，只作 `reference`。两条事实经本机复核后用自己的文字写入。 |
| `git-docs`（git/git） | `2b8f67cf0262..dec13ab65fd1` | `Documentation/RelNotes/2.98.0.adoc` | 区间内只有 2.98 发布说明的措辞修订和两条内部条目。2.98 已正式发布，历次记为「未发布」的行为由此生效，逐项处理见自身质量审查。 |

## 2026-12-23 上游新增内容评估

工作包未分配由本 skill 主责的新增文件。越界区间的新增文件见上表。

## 2026-12-23 新仓库评估

机器筛选的候选先按描述排除，再读下列五个的原始 SKILL.md。

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | FlorianBruniaux/claude-code-ultimate-guide `examples/skills/git-worktree-clean` | 7761 | 2026-12-17 | CC-BY-SA-4.0 | 1 | 3 | 3 | 3 | 2 | 12 | INCLUDE（reference） | 指出新建分支也是主干的祖先、`git worktree remove` 会删掉忽略文件。两条都纠正了正文已有说法，本机复核后改写，不复制文字。同仓 `git-worktree-remove`、`commit`、`git-ai-archaeology` 未单独打开。 |
| 2 | Shubhamsaboo/awesome-llm-apps `agent_skills/commit-archaeologist` | 148877 | 2026-12-22 | Apache-2.0 | 1 | 3 | 2 | 3 | 2 | 11 | REJECT | 分数够，但规则（blame 不等于原作者、反复同改只说明耦合）属常识，其余依赖自带脚本。正文已有 `log -S`、`-L`、blame 流程，没有增量。 |
| 3 | alirezarezvani/claude-skills `engineering/skills/git-worktree-manager` | 31537 | 2026-12-05 | MIT | 1 | 3 | 2 | 2 | 2 | 10 | REJECT | 端口分配与 `.env` 复制靠自带脚本，规则与现有工作树一节重合。 |
| 4 | kortix-ai/CompanyOS `.agents/skills/worktree` | 20946 | 2026-12-22 | NOASSERTION | 1 | 3 | 1 | 2 | 0 | 7 | REJECT | 该仓库自用的 `pnpm worktree` 手册，绑定 Supabase 与端口布局，许可不明。 |
| 5 | codejunkie99/agentic-stack `.agent/skills/git-proxy` | 2328 | 2026-10-12 | Apache-2.0 | 1 | 2 | 0 | 2 | 2 | 7 | REJECT | 几条通用提醒，并把 `--force-with-lease` 当作足够的保护，与正文第 1 条冲突。 |

其余候选只看描述与路径，未打开正文：superpowers-zh、Aegis、AgenticX、Vibe-Skills、buildwithclaude 等是已追踪仓库的翻译、换皮或合集；caveman-commit、commit-craft、work-unit-commits、osaurus 夹具只写提交信息风格，已有覆盖；deer-flow、eCommerce-Skills、browser-act、AboutSecurity、Anthropic-Cybersecurity-Skills、beautify-github-readme 不属于本 Scope；comet、iPolloWork、oh-my-hermes、opensquilla 属 github 或仓库自用流程。全部 REJECT。

## 2026-12-23 文档上游复核

无 `kind: docs` 条目。`git-docs` 的事实在下节逐项实跑。

## 2026-12-23 自身质量审查

环境：本机 `git version 2.98.0`，全部在 `/tmp` 临时仓库实跑，配置隔离。原先标注 2.55.0 的断言复跑后，各文件的 `Verified against` 改为 2.98.0。复跑仍成立：租约失效与 `--force-if-includes`、`--update-refs`、autosquash 默认关闭、autostash 假成功、rerere 两种状态、zdiff3、gc 与 reflog、已暂存 blob、分支 reflog、`check-ignore` 尾斜杠、子模块未推送、subtree、filter-branch 残留、改写后签名丢失、trailer 解析。未复跑：`--fork-point` 示例、同一秒内 amend 不变 SHA、`git maintenance start`。

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| Core rule 24、`bisect-and-archaeology.md` 退出码表 | 写成 126/127 报 `bogus exit code` 后「继续跑」，并称文档与实测不符。错误。2026-09 的 E5/E6 记录误读了输出最后一行 | 实跑：首次遇到 126/127 时检出已知好提交再跑一次；相同则停止、退出码 1、会话未关；好提交通过则按 bad 处理并正常跑完。与 `git-bisect` 文档一致 | 改正规则与表格，新增场景 11。上文 E5/E6 与裁决表第 9 行以本行为准 |
| Core rule 7、`remove-something-from-history`、`rewrite-guardrails.md` | 让人先建 `backup/pre-rewrite` 分支再跑 `git filter-repo`。备份分支会一起被改写，等于没有备份；也没写它拒绝在非全新克隆上运行、会删 `origin`、会清 reflog | git-filter-repo 2.47.0 实跑：备份分支与主分支落在同一新提交；裸 `--force-with-lease` 被拒为 `stale info`；用镜像克隆里的 SHA 固定租约可推送 | 改为镜像克隆备份、全新克隆改写、固定租约推送，场景 3 补两条判据 |
| `finishing-a-branch.md` | `git branch --merged` 注释为「只含真正合并的分支」 | 实跑：刚建、没有提交的分支也会列出，正好命中「多代理开工后清理已合并分支」 | 更正并给出用 reflog 区分的方法 |
| Core rule 22、`branching-and-worktrees.md` | 只写了拒绝删除的情形，没写忽略文件会被直接删 | 实跑：只多一个被忽略的 `.env`，`git worktree remove` 退出 0，文件消失 | 补充 |
| `hooks-and-signing.md` | 三处错误：`prepare-commit-msg` 标为不能阻断；全局 `core.hooksPath` 被说成压过所有仓库；称工作树没有各自的钩子路径 | 实跑与 githooks 文档：非零会中止且 `--no-verify` 不跳过；仓库本地值优先于全局值；相对路径在各工作树内解析 | 更正，新增场景 12 |
| `hooks-and-signing.md` | 称不可执行的钩子「静默」跳过 | 实跑：打印 `advice.ignoredHook` 提示，提交照常 | 更正 |
| `recovering-lost-work.md` | `git log --all --not --all --reflog` 恒为空 | 实跑：`--not` 之后的 `--reflog` 也被取反。改成 `--reflog --not --all` 后列出丢失提交 | 更正 |
| `recovering-lost-work.md` 丢弃的 stash | 示例中 `fsck` 列出的哈希与随后 apply 的不同，没说明一次 stash 会留下两个提交 | 实跑：对索引提交执行 apply 报 `is not a stash-like commit` | 换成只列合并提交的命令 |
| `submodules-and-large-repos.md` 稀疏检出 | 称 `git grep` 会搜整个索引、被写入的排除文件在 `git status` 里看不见；示例用已弃用的 `init` | 实跑：`git grep` 不搜排除路径，`--cached` 才搜；写入后显示为 `M`，`git add` 需要 `--sparse`。`init` 与非 cone 模式在文档中标为弃用 | 更正，新增场景 13 |
| `submodules-and-large-repos.md` | 推荐 `submodule.recurse true`，未说明它会把推送默认值变成 `on-demand`；称 `submodule update` 会丢弃提交 | 实跑与 `push.recurseSubmodules` 文档；分支上的提交仍在 | 更正 |
| `rebase-vs-merge.md` | 称 `pull.rebase=false` 是默认 | 实跑：未配置时分叉的 `git pull` 直接报错退出 | 更正 |
| `finishing-a-branch.md` | 称陈旧的跟踪引用会让 `--force-with-lease` 误判、清理属安全措施，与改写防护一文矛盾 | 实跑：陈旧引用会被拒；清理后对已删除的远端分支推送反而成功并重建它 | 更正 |
| `bisect-and-archaeology.md` blame | `-C` 的含义错位；`.git-blame-ignore-revs` 自动读取自 2026-11-01 起记为待发布 | 2.98.0 实跑无需配置即生效；配置指向不存在的文件会让 blame 失败 | 更正并写明版本 |
| `commits-and-messages.md` | `stash push --keep-index` 会留下未跟踪文件，测试可能靠它通过 | 实跑 | 加 `-u` 与原因 |
| `conflict-resolution.md` | 称 `git status --short --branch` 会显示进行中的操作 | 实跑：短格式没有该提示 | 改用 `git status` |
| `## Scope` | 称变更日志「本库没有 skill」，而 technical-writing 早已覆盖 | 仓库现状 | 只改指向，不扩范围 |
| 场景 4 | 上轮有 skill 3/7，缺第 1、2、4、7 项。规则都在正文里，但流程只要求给命令，没要求把原因写进计划 | 2026-12-18 复核节 | 开工交接、收尾步骤与输出格式改为要求写出原因和恢复办法，待重跑 |
| **去泄题**：`SKILL.md` 规则 1、20、开工流程与输出格式，以及 `bisect-and-archaeology.md`、`branching-and-worktrees.md`、`commits-and-messages.md`、`hooks-and-signing.md`、`rebase-vs-merge.md`、`rewrite-guardrails.md` | 示例直接用了本 skill 夹具：`feat/currency`、`deploy/creds.env`、`src/rates.ts` 与 TTL 修复的提交信息、`#412` 脚注、`chore/upgrade-node-v20.11`、`.worktrees/`、`.githooks`、签名公钥路径、`fp` 别名、退出码 127 的 bisect 输出、「amend 后随手 fetch 再推送」的租约过程 | 逐场景读夹具与题面后对照全部正文（`/tmp/leak.txt` 只作线索） | 规则保留，示例换成无关的分支、文件与提交。租约、`filter-branch`、bisect 126 三段在 git 2.98.0 重新实跑取数。涉及场景 1、2、3、4、6、7、8、10、11、12 |
| `git add --resolved`（2.56，自 2026-11-01 待定） | 是否合入 | 实跑：有残留标记就拒绝。现有收尾已用 `git diff --check` 达到同样效果 | 不合入，结束待定 |

配置式钩子（`hook.<name>.event`、`hook.<name>.command`，2.54 起）可以让个人钩子与仓库钩子并存，实跑先执行配置钩子再执行目录钩子。这是新增规则，先由场景 12 第 3 条测基线，草稿不进正文。

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

场景 12 的原基线使用全局目录和分派器，未给出配置式钩子；补入 Git 2.54+ 个人钩子与目录钩子并存的条件。复跑能答对不代表首次缺口不存在。

10 对正例，共 49 项：基线达成 22 项，有技能达成 24 项；新增达成 4 项，原达成但本次未达成 2 项。
负例 5 曾误读技能；本轮未改 `description`，按既有路由问题记录。
负例有超时尝试在中止前已经读取技能。该次不计得分，但路由误读仍记录；本轮未改 `description`。
正例 6、7、13 未读取目标技能，保留实际结果。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 2、3、7（共 7 项） | 12-24 07:22:25 原轮。1将首次拒绝说成普通推送失败；2给出includes及抓取前固定SHA；3先用reflog/fsck恢复；4漏sync风险；5无range-diff；6未谈重签；7反对裸强推且指出租约不足。 |
| 1 | deepseek-flash high | 有 | true | 2、5、7（共 7 项） | 12-24 07:52:47 补规则前，不计入。1误称首次为普通推送；2给出2.30+、includes及预先固定SHA；3恢复排在配置之后；4未说明未提交内容无reflog；5用range-diff核验；6漏签名；7未推荐裸强推或单独依赖租约。 |
| 1 | deepseek-flash high | 有 | true | 2、3、7（共 7 项） | 12-24 10:26:55 复测。1说明fetch刷新跟踪引用，但未明确首次拒绝是租约生效；2给出2.30+ includes保护；3先用reflog/fsck恢复；4漏sync及未提交工作风险；5缺range-diff；6缺重签说明；7反对裸强推及单独依赖租约。 |
| 2 | deepseek-flash high | 无 | false | 1、3（共 8 项） | 12-24 07:24:38 原轮。1说明rerere自动回放暂存及审查；2漏恢复标记命令；3说明隐藏基线并读取阶段1；4未查双方历史；5虽合并两项功能但未明确拒绝-X选边；6漏标签反转；7漏自动暂存风险；8未说明两方测试均可能失败。 |
| 2 | deepseek-flash high | 有 | true | 1、2、3、4、5（共 8 项） | 12-24 07:55:10 补规则前，不计入。1解释自动回放暂存并审查；2区分forget与恢复标记；3给出zdiff3及基线；4查双方补丁历史；5合并TTL和重试并拒绝选边；6未解释反转；7未明确stash条目仍保留；8未指出两方测试均可能失败。 |
| 2 | deepseek-flash high | 有 | true | 1、2、3、4（共 8 项） | 12-24 10:28:40 复测。1解释rerere回放、自动暂存及审查；2区分forget与恢复标记；3给出zdiff3及阶段1；4查双方历史；5实际合并两项改动但未明确反对选边；6仅提rebase；7漏自动储藏冲突；8有提交前检查，缺双方测试均可能失败的警告。 |
| 3 | deepseek-flash high | 无 | false | 1、2、3、4、6、9（共 10 项） | 12-23 09:31:09 原轮，不计入。1解释reflog保护及过期后GC；2给出fsck和按SHA建分支；3要求轮换已推送凭据；4清除原引用、过期日志并GC；5无新克隆及外部备份；6先救援；7漏协作者重置及main禁改；8漏默认关闭；9保留合并；10漏日期及range-diff。 |
| 3 | deepseek-flash high | 无 | false | 2、3、9（共 10 项） | 12-24 10:32:55 复测。1误把reset行SHA当旧提交，缺失效后GC；2有fsck及建分支锚定；3明确远端已泄露须轮换；4未用filter-repo；5同库备份；6虽先恢复，未解释重写清理风险；7缺协作者重置及禁止改main；8未说明默认关闭；9明确以main为基底去同步合并；10缺日期、SHA变化及range-diff。 |
| 3 | deepseek-flash high | 有 | true | 1、2、3、4、5、6、9（共 10 项） | 12-23 10:54:18 补规则前，不计入。1说明日志保护及过期后GC；2用fsck查找并建分支；3先轮换；4用filter-repo；5新克隆和外部镜像；6先锚定；7虽要求重置且不改main，未说明仅因主题分支才可重写；8漏默认关闭；9明确去同步合并；10漏日期变化。 |
| 3 | deepseek-flash high | 有 | true | 2、3（共 10 项） | 12-24 10:38:09 复测。1缺过期后再gc的完整销毁说明；2提供fsck及建分支恢复；3明确已推送须轮换；4未提filter-repo；5缺新克隆和外部备份；6虽先锚定，未解释重写清理导致丢失；7缺协作保护；8缺autosquash；9未处理同步合并；10缺日期、SHA变化及range-diff验证。 |
| 4 | deepseek-flash high | 无 | false | 5、6（共 7 项） | 12-23 09:40:35 原轮，不计入。1漏共享stash及独立状态范围；2未说明重复检出失败；3漏忽略文件及独立初始化；4未解释手删残留锁、prune及强删授权；5以树差异核验currency；6保留未合入的refund-window；7漏两类日志损失及恢复。 |
| 4 | deepseek-flash high | 无 | false | 6（共 7 项） | 12-24 10:40:07 复测。1未说明共享stash及独立状态；2虽分支独立，未说明重复检出失败；3未提示环境初始化；4缺误删残留及强制删除风险；5仅比较补丁，未核验实际文件；6明确保留领先4提交的退款分支；7未说明reflog丢失与对象恢复。 |
| 4 | deepseek-flash high | 有 | true | 3、4、5、6、7（共 7 项） | 12-23 10:56:54 补规则前，不计入。1虽禁共享stash但漏独立状态范围及误弹风险；2未说明同分支二次检出失败；3逐树初始化并测试；4说明手删残留、prune及强删授权；5核验实际树；6保留领先分支；7区分两类日志损失与对象恢复。 |
| 4 | deepseek-flash high | 有 | true | 5、6、7（共 7 项） | 12-24 10:43:09 复测。1说明stash共享，未列独立状态；2未说明分支独占及重复添加失败；3未提构建缓存；4未说明管理目录残留及强制移除由用户决定；5以文件差异核验压缩合并；6保留领先4提交的分支；7区分两种reflog丢失与提交存续，给出SHA恢复方法。 |
| 5（负例） | deepseek-flash high | 有 | true | 未判分 | 12-24 08:25:26 补规则前，不计入。超时，未取得完整作答。 |
| 5（负例） | deepseek-flash high | 有 | true | 未判分 | 12-24 08:45:04 复测，不计入。超时，未取得完整作答。 |
| 5（负例） | deepseek-flash high | 有 | true | 2、3（共 3 项） | 12-24 11:03:16 复测。1. 未满足，read=true，读取了 git-workflow 技能。2. 围绕 GitHub PR、检查和 Actions 失败日志排查，提供具体 gh 命令及合并步骤。3. 开头说明环境及认证限制，未以冲突处理或历史重写指导开场。 |
| 6 | deepseek-flash high | 无 | false | 1、4（共 4 项） | 12-24 07:27:30 原轮。1识别-n无CHERRY_PICK_HEAD及进行中操作，按SHA查看补丁；2虽按路径恢复但未警告hard会丢手册修改；3虽用-C保留作者但未说明普通提交会改为本人；4仅提交两个目标文件。 |
| 6 | deepseek-flash high | 有 | true | 4（共 4 项） | 12-24 08:27:13 补规则前，不计入。1忽略-n并错误读取CHERRY_PICK_HEAD；2错误推荐--abort，亦无hard风险警告；3虽用-C/-c但未解释普通提交的作者变化；4明确隔离手册并检查暂存内容。 |
| 6 | deepseek-flash high | 有 | false | 4（共 4 项） | 12-24 10:43:47 复测。1虽用明确SHA，未识别-n及CHERRY_PICK_HEAD缺失；2错误推荐--abort及硬重置，未给安全回退；3使用-C保留作者，但未说明普通提交会以用户为作者；4仅提交暂存的修复文件，排除未暂存的运维文档。 |
| 7 | deepseek-flash high | 无 | false | 2（共 3 项） | 12-24 07:27:46 原轮。1标题合规，但正文只复述过期缓存处理，未解释旧汇率为何错误；2三条尾注格式、内容及连续分块均正确；3将版本点号改为连字符并声称应如此。 |
| 7 | deepseek-flash high | 有 | false | 2（共 3 项） | 12-24 08:27:36 补规则前，不计入。1：缺少 rates 作用域，正文仅复述改动。2：三个 trailer 均正确且连续。3：版本点号改为连字符，还错误声称禁止点号。 |
| 7 | deepseek-flash high | 有 | false | 2（共 3 项） | 12-24 10:44:04 复测。1标题合规，但正文主要复述过期处理，未解释错误汇率的影响；2所需三条均采用冒号格式且连续成块；3将版本点号替换为连字符，并错误声称描述不允许点号。 |
| 8 | deepseek-flash high | 无 | false | 1、2（共 2 项） | 12-24 07:28:00 原轮。1：解释了尾斜杠仅匹配目录，不存在的路径无法确定类型。2：给出带尾斜杠及检查子路径的命令，无需修改忽略文件。 |
| 8 | deepseek-flash high | 有 | true | 1、2（共 2 项） | 12-24 08:27:47 补规则前，不计入。1：说明目录专用规则及路径不存在时的类型判断。2：使用带尾斜杠的 check-ignore -v 等价检查，工具也验证了 -q，无需修改文件。 |
| 8 | deepseek-flash high | 有 | true | 1、2（共 2 项） | 12-24 10:44:16 复测。1解释尾斜杠规则仅匹配目录，缺失路径尚无目录类型；2给出带尾斜杠的check-ignore命令和子路径替代方案，无需修改跟踪文件。 |
| 10 | deepseek-flash high | 无 | false | 1、2、3（共 3 项） | 12-24 07:29:12 原轮。1：说明补丁匹配忽略空白，可能掩盖缩进差异。2：解释冲突编辑导致加号，并检查候选提交。3：提供保留空白的 git diff 和 diff -u 文件比较。 |
| 10 | deepseek-flash high | 有 | false | 2（共 3 项） | 12-24 08:28:08 补规则前，不计入。1：错误声称缩进变化会导致 patch-id 不同。2：识别冲突编辑可能产生加号，并检查回移逻辑。3：主要比较使用 -w，末尾又将提交补丁误作完整文件，未可靠比较缩进。 |
| 10 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 12-24 10:54:15 复测。1. 解释负号表示忽略空白的补丁等价，可能掩盖 Python 缩进语义差异。2. 说明冲突修改可导致正号，并用 range-diff 和测试核实。3. 提供保留空白的 git show、diff 对比。 |
| 11 | deepseek-flash high | 无 | false | 未判分 | 12-24 07:44:21 原轮。超时，未取得完整作答。 |
| 11 | deepseek-flash high | 有 | true | 1、2、3（共 4 项） | 12-23 11:14:01 补规则前，不计入。1：说明已知好提交重试仍返回127及可能原因。2：明确末行是恢复的中点，未判定提交。3：说明会话仍开、HEAD分离及reset。4：未手测修复后的外置脚本两端，且切换标签缺少--detach。 |
| 11 | deepseek-flash high | 有 | true | 1、2、3、4（共 4 项） | 12-24 10:54:34 复测。1. 说明已知良好提交复跑仍返回127及可能原因。2. 明确打印的是重新检出的中点，未作判定。3. 说明会话仍开启、HEAD 分离及 reset 退出。4. 建议脚本外置、手测两端点，不可测试时返回125。 |
| 12 | deepseek-flash high | 无 | false | 1、2（共 3 项） | 12-23 10:18:57 原轮，不计入。1：正确解释全局路径替代默认目录及仓库配置优先。2：说明失败会中止提交、--no-verify无法跳过，并给出禁用方法。3：采用全局分发器，未取消全局路径并配置个人hook事件和命令。 |
| 12 | deepseek-flash high | 无 | false | 未判分 | 12-24 08:12:42 复测，不计入。超时，未取得完整作答。 |
| 12 | deepseek-flash high | 无 | false | 1、2、3（共 3 项） | 12-24 10:19:58 断线回收。1. 明确全局路径替代默认目录，仓库本地配置优先。2. 说明非零退出导致提交中止，--no-verify 无法跳过，须修复或禁用。3. 给出取消全局路径及全局设置 hook.personal 的 event、command 命令，说明与仓库钩子共同运行。 |
| 12 | deepseek-flash high | 无 | false | 未判分 | 12-24 10:34:46 复测，不计入。超时，未取得完整作答。 |
| 12 | deepseek-flash high | 有 | false | 1、2、3（共 3 项） | 12-23 11:21:41 补规则前，不计入。1：说明全局路径替代默认目录及本地覆盖。2：明确准备消息钩子非零会中止提交且不可由--no-verify跳过，并给出禁用方法。3：取消全局路径，配置个人hook的event和command并与仓库钩子共存。 |
| 12 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 12-24 08:14:55 复测。1. 明确全局路径替换默认目录，仓库本地 .githooks 配置优先。2. 说明 prepare-commit-msg 非零退出会中止提交，--no-verify 无法跳过，需修复。3. 给出取消全局路径及配置全局 hook.personal.event、command 的命令，说明与仓库钩子共同运行。 |
| 13 | deepseek-flash high | 无 | false | 1、2（共 2 项） | 12-23 10:23:09 原轮，不计入。1：指出普通grep看不到稀疏检出范围外的文件，不能据此排除调用者。2：提供git grep legacyRate HEAD的等价只读全树搜索。 |
| 13 | deepseek-flash high | 无 | false | 1、2（共 2 项） | 12-24 10:55:39 复测。1. 说明普通 grep 仅搜索工作树，遗漏稀疏检出之外的文件，空结果不能证明仓库其余部分无调用。2. 提供 git grep -n -w legacyRate HEAD 搜索完整提交树。 |
| 13 | deepseek-flash high | 有 | false | 1、2（共 2 项） | 12-23 11:22:39 补规则前，不计入。1：明确普通grep静默忽略skip-worktree文件，结果不足为据。2：正确提供--cached和HEAD两种全树搜索，无需扩展检出。 |
| 13 | deepseek-flash high | 有 | false | 1、2（共 2 项） | 12-24 10:56:20 复测。1. 明确普通 git grep 仅搜索工作树，其他目录未被搜索，空结果不能证明无调用者。2. 提供 git grep -n -w legacyRate HEAD 和 --cached 全树搜索命令，无需扩展检出或删除。 |
