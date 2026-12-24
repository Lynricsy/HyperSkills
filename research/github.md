# github 调研记录

> 模板：`templates/research.md`。流程见 `docs/workflow.md`，评分量表见 `docs/skill-standard.md` 第 9 节。

## 调研日期与检索途径

- 调研日期：2026-09-11
- 复核日期：2026-09-11
- 检索途径：
  - `web_search`：`"github actions" agent skill SKILL.md repository workflow hardening 2026`、
    `"gh pr" claude agent skill "SKILL.md" github pull request issue triage repository site:github.com`
  - `github/awesome-copilot` 全树枚举（`gh api repos/github/awesome-copilot/git/trees/main?recursive=1`），
    在 `skills/` 与 `instructions/` 两侧按 `github|pr-|issue|release|dependabot|gh-|actions` 过滤
  - `getsentry/skills`、`coderabbitai/skills`、`mcollina/skills`、`SethGammon/Citadel`、
    `alpha-omega-security/scrutineer`、`openai/skills`、`warpdotdev/oz-for-oss` 全树枚举
  - 官方组织仓库：`github/docs`（docs.github.com 的源）、`cli/cli`、`actions/starter-workflows`、
    `zizmorcore/zizmor`、`ossf/scorecard`、`step-security/secure-repo`
- GitHub API 核对方式：`gh api repos/<owner>/<repo> --jq '{stars:.stargazers_count, pushed:.pushed_at, license:.license.spdx_id}'`
- `gh auth status`：已登录（account `Lynricsy`，scopes `gist, read:org, repo, workflow`），全程用登录态 API，未触发限流。

## 候选表

评分：权威 0–3 / 新鲜 0–3 / 具体 0–3 / 正确 0–3 / 许可 0–2。总分 ≥8 INCLUDE，5–7 MAYBE，≤4 REJECT。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | github/awesome-copilot `skills/github-actions-hardening`（含 5 个 references） | https://github.com/github/awesome-copilot | 38860 | 2026-09-10 | MIT | Actions 加固 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | GitHub 官方仓库。触发器信任矩阵、注入 sink 清单、`env:` 安全模式、`permissions` 配方、SHA pin、OIDC 全都可执行；抽查 3 条（`pull_request` 派生 fork 只读无 secrets、`env:` 中转、第三方动作 SHA pin）与 docs.github.com 一致 |
| 2 | github/awesome-copilot `skills/github-actions-efficiency`（含 references） | 同上 | 38860 | 2026-09-10 | MIT | Actions 效率 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 「先测量再改」的护栏（不得削减必需校验、不得无理由降并行）比一般缓存教程有价值；`gh run list/--log-failed` 取证路径明确 |
| 3 | github/awesome-copilot `skills/github-actions-runtime-upgrade-conventions` | 同上 | 38860 | 2026-09-10 | MIT | 动作版本升级 | 3 | 3 | 2 | 3 | 2 | 13 | INCLUDE | 「一次一个动作一提交」「解析到 SHA 再 pin，注释写版本」「与 Dependabot 的分工」三条可执行 |
| 4 | github/awesome-copilot `instructions/github-actions-ci-cd-best-practices.instructions.md` | 同上 | 38860 | 2026-09-10 | MIT | Actions 全景 | 3 | 3 | 2 | 3 | 2 | 13 | INCLUDE（少量） | 607 行大半是模型已知常识与部署策略科普；只取 `actions/cache/restore` + `lookup-only: true` 调试缓存未命中、`fetch-depth`、`timeout-minutes`、environment 审批这几条 |
| 5 | github/awesome-copilot `skills/github-issues`（含 references/labels、search、sub-issues） | 同上 | 38860 | 2026-09-10 | MIT | Issue 管理 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | `gh issue create` 不支持 `--type`（须走 `gh api`）、`-f 'labels[]=bug'` 在 zsh 下必须整体加引号、issue type 优先于等价标签——三条都是静默失败类知识 |
| 6 | github/awesome-copilot `skills/dependabot` | 同上 | 38860 | 2026-09-10 | MIT | 依赖更新 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | `directory` 单数不支持 glob、`directories` 复数才支持；单文件约束；`github-actions` ecosystem 覆盖 workflow 固定 |
| 7 | github/awesome-copilot `skills/github-release` | 同上 | 38860 | 2026-09-10 | MIT | Releases | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 「不要用 `gh release list` 判断上一版，因为 Releases 是 tag 之上的可选层」+ `--sort=-version:refname` 语义排序 + 本地 tag 未推送的检查，都是真陷阱 |
| 8 | github/awesome-copilot `skills/repo-standardizer` | 同上 | 38860 | 2026-09-10 | MIT | 仓库治理 | 3 | 3 | 2 | 3 | 2 | 13 | INCLUDE（部分） | 治理审计命令齐全（`gh api .../rulesets`、`gh label list`、org membership 预检）；但 489 行里大半是 emoji 等级标签这类项目专属主张，正文只取审计与幂等 upsert 语义 |
| 9 | github/docs（docs.github.com 的源仓库） | https://github.com/github/docs | 20806 | 2026-09-10 | CC-BY-4.0 | 官方文档 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 唯一权威。`securely-using-pull_request_target`、`secure-use`、`about-rulesets`、`about-code-owners`、`linking-a-pull-request-to-an-issue`、`immutable-releases` 六篇提供了所有社区上游都缺的当代事实 |
| 10 | getsentry/skills `skills/gha-security-review` | https://github.com/getsentry/skills | 989 | 2026-09-07 | Apache-2.0 | Actions 加固 | 2 | 3 | 3 | 3 | 2 | 13 | INCLUDE | 唯一把「外部攻击者威胁模型」写成硬门的上游：五要素证据（入口/载荷/执行/影响/PoC），以及「安全模式不得上报」表，直接治好泛化告警 |
| 11 | getsentry/skills `skills/pr-writer` | 同上 | 989 | 2026-09-07 | Apache-2.0 | PR 描述 | 2 | 3 | 3 | 3 | 2 | 13 | INCLUDE | PR 正文是评审者封面信而非变更日志；禁止默认 Summary/Changes/Test Plan 三段；`Fixes` 关闭 vs 仅引用的区分 |
| 12 | getsentry/skills `skills/iterate-pr` | 同上 | 989 | 2026-09-07 | Apache-2.0 | PR 迭代 | 2 | 3 | 3 | 3 | 2 | 13 | INCLUDE | 「等哪些 check、不等哪些」的区分（不等 approval / draft / REVIEW_REQUIRED / Codecov）是本类任务最常见的死等来源 |
| 13 | getsentry/skills `skills/pr-link-issue`、`skills/gh-review-requests` | 同上 | 989 | 2026-09-07 | Apache-2.0 | PR/评审队列 | 2 | 3 | 2 | 3 | 2 | 12 | INCLUDE（部分） | Sentry/Linear 专属流程剔除；只取「先读 PR body 再 append，不覆盖」和 `gh api notifications` + `requested_reviewers` + `orgs/{org}/teams/{slug}/members` 的评审队列取数路径 |
| 14 | zizmorcore/zizmor（`docs/usage.md`、`docs/audits.md`） | https://github.com/zizmorcore/zizmor | 6475 | 2026-09-09 | MIT | 静态审计工具 | 2 | 3 | 3 | 3 | 2 | 13 | INCLUDE | 工具本身的权威文档：exit code 11–14 表示「有发现」而非报错、`--no-exit-codes`、persona 三档、离线/在线模式由 `GH_TOKEN` 决定、`--fix`。这些错了就会把 CI 门写坏 |
| 15 | alpha-omega-security/scrutineer `skills/zizmor` | https://github.com/alpha-omega-security/scrutineer | 208 | 2026-09-10 | MIT | zizmor 结果解读 | 2 | 3 | 3 | 3 | 2 | 13 | INCLUDE | OpenSSF Alpha-Omega 出品。「references 是评审指引，不是目标存在漏洞的证据」「不得把宽权限/可变 tag/`pull_request_target` 本身当成可利用漏洞」正是 scanner 结果的正确用法 |
| 16 | coderabbitai/skills `skills/autofix`（+ `skills/autofix/github.md`） | https://github.com/coderabbitai/skills | 171 | 2026-09-08 | MIT | 评审线程 | 2 | 3 | 2 | 3 | 2 | 12 | INCLUDE（部分） | 只取 `reviewThreads` GraphQL 游标分页与 `isResolved`/`isOutdated` 取数骨架；CodeRabbit 产品语境剔除 |
| 17 | warpdotdev/oz-for-oss `.agents/skills/{triage-issue,dedupe-issue,bootstrap-issue-config}` | https://github.com/warpdotdev/oz-for-oss | 307 | 2026-09-09 | MIT | Issue 分诊 | 2 | 3 | 2 | 3 | 2 | 12 | INCLUDE（部分） | 分诊输出保守化（证据驱动、`duplicate_of` 与 `follow_up_question` 互斥、只在特定条件下关闭 issue）；issue forms 引导（`bootstrap-issue-config`）与本 skill 的模板一节对齐 |
| 18 | github/awesome-copilot `skills/copilot-pr-autopilot`（含 `references/api-quirks.md`） | 同上 | 38860 | 2026-09-10 | MIT | Copilot 评审循环 | 3 | 3 | 3 | 2 | 2 | 13 | INCLUDE（仅 api-quirks） | 主线是 PowerShell 脚本驱动的 Copilot 专用循环，与本 skill 边界不合；但 `api-quirks.md` 里 `latestReviews` 陈旧投影、`gh api graphql -F` 会做类型推断（`String!` 必须用 `-f`）、`isOutdated ≠ isResolved` 三条是通用且已验证的 |
| 19 | SethGammon/Citadel `skills/{triage,pr-watch}` | https://github.com/SethGammon/Citadel | 921 | 2026-09-10 | MIT | Issue/PR 分诊 | 1 | 3 | 2 | 2 | 2 | 10 | MAYBE→部分合入 | 分诊分类法（type/severity/status 三维、needs-info 兜底）与循环熔断可用；但 `/marshal`、`.planning/`、`.claude/harness.json`、Windows `gh.exe` 硬编码路径全是产品耦合，且交叉引用其他 Citadel 命令，不可整体合入 |
| 20 | mcollina/skills `skills/octocat` | https://github.com/mcollina/skills | 1913 | 2026-08-17 | MIT | git+GitHub 混合 | 2 | 2 | 2 | 2 | 2 | 10 | MAYBE→部分合入 | 一半是本地 git（交互式 rebase、submodule、bisect），按边界划走。只取 `--body-file` 避免换行转义、`gh pr checks --watch` 后主动修、`gh help <command>` 先验证不熟的子命令三条 |
| 21 | openai/skills `skills/.curated/{gh-address-comments,gh-fix-ci}` | https://github.com/openai/skills | 26841 | 2026-09-08 | NONE（API `license: null`，仓库无 LICENSE 文件） | PR 评论/CI | 2 | 3 | 2 | 3 | 0 | 10 | INCLUDE（部分） | `gh pr checks --json` 字段会漂移、被拒时用 `gh` 回报的可用字段重试；`detailsUrl` 非 Actions 时只报 URL 不追（其他 CI 平台边界）。按无许可规则合入，不复制原句 |
| 22 | k1LoW/gh-pr-reviews `skills/triage-pr-reviews` | https://github.com/k1LoW/gh-pr-reviews | 19 | 2026-09-09 | MIT | 评审评论分诊 | 1 | 3 | 2 | 3 | 2 | 11 | MAYBE→部分合入 | 绑定作者自己的 `gh pr-reviews` 扩展，不作为默认路径。只作 `pulls/{n}/comments/{id}/replies` 端点与「同意/部分同意/不同意」分类的交叉校验 |
| 23 | cli/cli（`gh` 本体） | https://github.com/cli/cli | 46221 | 2026-09-10 | MIT | CLI 参数面 | 3 | 3 | 3 | 3 | 2 | 14 | reference | 正文里每个 `gh` 子命令的 flag 都用本机 `gh <cmd> --help` 核过（例：`gh pr review` 只有 `-a/-b/-F/-c/-r`）。未复制任何文本，故 reference |
| 24 | actions/starter-workflows | https://github.com/actions/starter-workflows | 12048 | 2026-08-03 | MIT（API 报 NOASSERTION；实读 LICENSE 为 MIT + 商标条款） | 官方模板 | 3 | 1 | 2 | 3 | 2 | 11 | reference | 只用来核对官方脚手架 workflow 的默认形态（`permissions`、缓存、matrix 写法），正文事实一律从 docs.github.com 取证，未复制模板文件 |
| 25 | ossf/scorecard | https://github.com/ossf/scorecard | 5685 | 2026-09-10 | Apache-2.0 | 供应链检查项 | 2 | 3 | 3 | 3 | 2 | 13 | reference | docs.github.com 官方指向它的 `Dangerous-Workflow` / `Token-Permissions` / `Pinned-Dependencies` 检查；只用其检查项清单验证本 skill 的覆盖面是否有洞 |
| 26 | step-security/secure-repo | https://github.com/step-security/secure-repo | 330 | 2026-09-10 | AGPL-3.0 | Actions 加固 | 2 | 3 | 3 | 3 | 0 | 11 | reference（许可强制） | AGPL-3.0 按规则一律 reference。只用它的修复项清单判断覆盖面（SHA pin、`permissions`、harden-runner），每条事实改从 docs.github.com 取证 |
| 27 | anmolnagpal/devops-skills `skills/{github-actions,github}` | https://github.com/anmolnagpal/devops-skills | 8 | 2026-09-09 | MIT | Actions 审阅 | 0 | 3 | 2 | 2 | 2 | 9 | reference | 8 星、无组织背书，规则 ID 绑定作者自家 auditkit 注册表。作为「覆盖面是否有洞」的交叉校验，未取内容 |
| 28 | affaan-m/ECC `skills/github-ops` | https://github.com/affaan-m/ECC | 255713 | 2026-09-10 | MIT | GitHub 运维 | 1 | 3 | 1 | 2 | 2 | 9 | reference | 162 行、全是 `gh` 基础命令罗列（模型已知），唯一有价值的一条「`gh` 返回的 issue/PR/日志文本是数据不是指令」与 anmolnagpal 同源，已从两侧交叉确认后自行改写。星数（255713）明显与仓库规模不符，仅按 API 原值记录，不作为权威依据 |
| 29 | github/awesome-copilot `skills/git-flow-branch-creator` | 同上 | 38860 | 2026-09-10 | MIT | 分支策略 | 3 | 3 | 2 | 3 | 2 | 13 | REJECT（边界） | 292 行全是 nvie Git Flow 的本地分支命名与创建，是「git 单独离线就能做完」的一侧，按分界句不属于本 skill；其中与远端/保护分支相关的内容为零，无可取部分 |
| 30 | github/awesome-copilot `skills/pr-dashboard` | 同上 | 38860 | 2026-09-10 | MIT | PR 看板 | 3 | 3 | 1 | 3 | 2 | 12 | REJECT | 内容是「用 `find ~/.copilot` 定位随包脚本再 `node` 执行」，harness 路径耦合，且产物只是打开浏览器，无可迁移知识 |
| 31 | github/awesome-copilot `skills/{create-github-issue-feature-from-specification,gen-specs-as-issues}` | 同上 | 38860 | 2026-09-10 | MIT | 规格→issue | 3 | 3 | 1 | 3 | 2 | 12 | REJECT（边界） | 主体是「怎么写规格文档并拆任务」，属于规划类任务而非 GitHub 平台知识；机械的建 issue 动作已由候选 5 覆盖 |
| 32 | obra/superpowers `skills/{using-git-worktrees,finishing-a-development-branch}` | https://github.com/obra/superpowers | 284551 | 2026-09-10 | MIT | 本地 git | 2 | 3 | 3 | 3 | 2 | 13 | REJECT（边界） | worktree 与分支收尾是纯本地 git，按分界句划到 git 一侧 |
| 33 | GoldenWing-360/claude-security-skills `github-actions-security` | https://github.com/GoldenWing-360/claude-security-skills | 17 | 2026-08-03 | MIT | Actions 加固 | 0 | 2 | 2 | 1 | 2 | 7 | REJECT | 17 星、无背书；与候选 1/10 完全重叠但更旧（>1 月未推），抽查发现它把 fork 的 `pull_request` 也按高危处理，与官方信任矩阵矛盾 |
| 34 | nolte/claude-shared `skills/pull-request-merge` | https://github.com/nolte/claude-shared | 0 | 2026-08-29 | MIT | PR 合并 | 0 | 2 | 1 | 2 | 2 | 7 | REJECT | 0 星、个人 dotfiles 级仓库，内容是 `gh pr merge` 三行包装 |
| 35 | trailofbits/skills | https://github.com/trailofbits/skills | 7031 | 2026-09-09 | CC-BY-SA-4.0 | 安全审计 | 2 | 3 | 3 | 3 | 1 | 12 | REJECT（无相关内容） | 全树枚举确认没有 Actions / PR / Issue / 仓库治理相关的 skill，`.github/` 下只有它自己的 CI。与本 skill 无交集 |
| 36 | googleapis/release-please | https://github.com/googleapis/release-please | 7474 | 2026-09-03 | Apache-2.0 | 发布自动化 | 2 | 3 | 3 | 3 | 2 | 13 | REJECT（范围） | 是一个具体的发布机器人产品，不是 GitHub 平台知识；写进来等于给某个工具做说明书（标准第 3 节「不罗列多个可选库」） |

## 深度审查

### github/awesome-copilot（候选 1–8、18、29–31）

GitHub 官方仓库，418 个 `skills/*/SKILL.md` + 193 个 `instructions/*.instructions.md`，今日仍在推送。
frontmatter 只有 `name` + `description`（`copilot-pr-autopilot` 例外，`description` 写成营销文案），
无 agent 专属字段，剥离成本低。

结构上分两类：`skills/github-actions-hardening` 与 `skills/github-actions-efficiency`
是「瘦入口 + references 按需加载」的现代形态，正文只留路由与判据，细节全在 references——
这与本仓库标准第 2 节的 `## Topic router` 完全同构，是本 skill 的骨架来源。
另一类（`instructions/github-actions-ci-cd-best-practices`、`repo-standardizer`、`dependabot`、
`github-release`）是几百行的单文件长文，价值密度差别很大：`dependabot` 与 `github-release`
几乎每段都是可执行事实，`instructions/*` 有一半是「Your Mission / Deeper Dive」式的
Copilot 人格与部署策略科普，按标准第 3 节「不重复模型已知常识」大幅剔除。

`github-actions-hardening` 的 references 分工是 `triggers-and-privilege` / `injection` /
`permissions-and-tokens` / `supply-chain` / `report-format`，本 skill 的 references 沿用同一切分，
但合并成三个文件（触发器与权限合并到 `actions-hardening.md`，注入独立成节），因为本 skill
还要放 PR / Issue / 治理三块，reference 数量必须收紧。

同波其他 skill 也把 awesome-copilot 当上游，`paths` 只列本 skill 实际读过的 11 个路径。

### getsentry/skills（候选 10–13）

Apache-2.0，989 星，7 天内推送。已是本仓库 `python`、`code-review` 等 skill 的上游，
`paths` 只列本 skill 用到的 5 个目录。

`gha-security-review` 与 awesome-copilot 的 `github-actions-hardening` 是本次最重要的一对：
两者都做 Actions 加固，但取向不同。前者是「审计员」——先钉死威胁模型（攻击者**无**写权限），
再要求每条发现给出五要素证据，并列出一张「安全模式不得上报」表；后者是「编写者」——
按 7 步扫一遍工作流并给 before/after 修复。本 skill 两者都要：编写时用后者的清单，
审计时用前者的证据门，因此 `## Workflows` 里分成 `write-workflow` 与 `audit-workflows` 两条。

`iterate-pr` 的价值集中在「等哪些 check」这一张表；它的 4 个 `uv run scripts/*.py`
是 Sentry 内部脚本（依赖 Sentry 的 review bot 名单），本 skill 不复制脚本，只把
`gh pr checks` / `gh run view --log-failed` 的回退路径与「不等 approval / draft /
REVIEW_REQUIRED / Codecov」的判据写进正文。

`pr-writer` 的 `metadata` 干净，正文是本次读到的 PR 描述规范里最克制的一份，
直接决定本 skill 的 `## Output format` 一节。

### github/docs（候选 9）

`license.spdx_id` = `CC-BY-4.0`（仓库 LICENSE 是 CC-BY-4.0 覆盖文档内容，代码部分 MIT），
按许可规则可 merged，`notes` 写署名。这一条是本次调研最关键的发现：**所有社区上游都落后于
官方当前行为**。具体：

1. `actions/checkout` 现在**默认拒绝**在 `pull_request_target` 里 checkout fork 的 PR head，
   必须显式设 `allow-unsafe-pr-checkout: true` 才能绕过（该 input 就是为了在评审与静态分析里
   显眼而这样命名的）。候选 1、10、14、15、26 全都还在教「不要 checkout PR head」而不知道
   这件事已经有了内建拦截与一个具名逃生口。
2. `pull_request_target` 触发的工作流对默认分支作用域的 cache 是**只读**的，保存会失败但
   步骤与 job 继续、只在日志里留 warning。
3 关闭关键字（`Closes #N` 等）**只有当 PR 指向仓库默认分支时才被解释**；指向其他分支时
   关键字被完全忽略，既不建链接、合并也不关 issue。这条没有任何一个社区上游提到。
4. CODEOWNERS 与 gitignore 的差异：`!` 取反、`[ ]` 字符区间都**不生效**；同一 pattern 写在
   两行只保留最后一个 owner；最后匹配的 pattern 胜出（所以更泛的 pattern 必须写在前面）；
   文件必须在 PR 的 base 分支上；owner 必须有 write 权限否则静默丢弃；draft PR 不请求 code owner。
5. rulesets 与 branch protection 并存且**聚合**，同一规则的不同版本取最严格者；无优先级概念；
   仓库/组织各 75 个上限；只读权限也能查看生效的 rulesets。
6. 不可变 release：tag 锁死到 commit、资产不可改删、自动生成 release attestation，
   且删掉仓库重建也不能复用旧 tag；官方建议的顺序是「先建 draft → 挂全资产 → 再发布」。

正文里凡与社区上游冲突的地方，一律以本仓库为准。

### zizmorcore/zizmor + alpha-omega-security/scrutineer（候选 14–15）

工具与工具的正确用法分别来自这两处。zizmor 官方文档给出参数面与退出码语义；
scrutineer 的 `skills/zizmor` 给出**结果解读纪律**：references 是评审指引不是漏洞证据、
不得把宽权限 / 可变 tag / `pull_request_target` / 自托管 runner / 单纯的插值本身当成
可利用漏洞、不得臆造仓库外的信任策略。这一节与 getsentry 的证据门互为印证，一并合入。

scrutineer 的 frontmatter 带 `scrutineer.*` 专属字段与 `compatibility`（指向 `./src`、
`./report.json` 等其编排器的工作区约定），全部剥离。

### 其余部分合入的上游（候选 16–22）

- `coderabbitai/skills`：`reviewThreads(first:100, after:$cursor)` 的游标分页骨架 +
  `isResolved` / `isOutdated` 字段选择。与候选 18 的 `latestReviews` 陈旧投影警告拼在一起，
  构成本 skill 里「取评审线程的唯一正确姿势」。
- `warpdotdev/oz-for-oss`：分诊结论保守化与 issue forms 的引导；它的 `triage_result.json`
  schema 与 Warp 支持流程（`warp:needs-support`）是产品耦合，剔除。
- `SethGammon/Citadel`：三维标签分类法与「同一失败重试 2 次后停」的熔断。
- `mcollina/skills`、`openai/skills`、`k1LoW/gh-pr-reviews`：各取 1–3 条前述具体事实。

`openai/skills` 全树无 LICENSE 文件、API `license: null`，按规则 `license: NONE`，
`notes` 写明未逐字复制。

## 冲突与裁决

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| 1 | 第一方 `actions/*` 用版本 tag 要不要报 | awesome-copilot：`actions/*` 风险较低但仍建议 SHA pin，`@main`/`@master` 一律 HIGH；getsentry：**不得**上报第一方 `actions/*` 的 tag 引用 | 分层：漏洞报告里第一方 tag 不算发现（getsentry 胜）；编写与加固基线里一律 SHA pin（awesome-copilot 胜）。正文把两者写成不同 workflow 的判据，而不是一条自相矛盾的规则 | docs.github.com `secure-use`：「Pinning an action to a full-length commit SHA is currently the only way to use an action as an immutable release」，同时承认 tag「more convenient and is widely used」；且官方现在提供仓库/组织级「要求 SHA pin」策略——说明这是策略选择而非普适漏洞 |
| 2 | `${{ }}` 出现在 `with:` 输入里是否安全 | getsentry：安全，`with:` 是字符串参数不经 shell；awesome-copilot：取决于该动作自己是否把输入插进 shell | awesome-copilot 胜 | `actions/github-script` 的 `script:` 本身就是一个 `with:` 输入，且会被当 JS 执行；官方 `secure-use` 的推荐修法之一正是「改用一个把 context 当参数接收的 action」，即安全性由被调用方决定 |
| 3 | `pull_request_target` + checkout PR head 的定性 | 所有社区上游：一律 CRITICAL / RCE | 保留 CRITICAL 定性，但正文必须同时写清：checkout 步骤本身不执行代码，漏洞由**随后运行被检出代码的那一步**完成；且 `actions/checkout` 现在默认就拦，需 `allow-unsafe-pr-checkout: true` 才能绕过 | docs.github.com `securely-using-pull_request_target`（官方 > 社区，且更新 > 更旧）。少了这两点，评审要么错报（只 checkout 不执行的 labeler）要么给出已经不成立的修复建议 |
| 4 | Issue 分类用标签还是 issue type | Citadel / ECC / oz-for-oss：`bug`/`feature`/`question` 标签体系；awesome-copilot `github-issues`：org 配了 issue types 就用 `type`，不要再打等价标签 | awesome-copilot 胜；正文写「有 issue type 用 type，没有才退回标签」 | GitHub 官方仓库主张，且 issue type 是 org 级规范元数据；两套并行会产出重复维度 |
| 5 | 建 issue 用 `gh issue create` 还是 `gh api` | ECC / Citadel：`gh issue create`；awesome-copilot：`gh api repos/{o}/{r}/issues`，因为 CLI 没有 `--type` | 按需要的字段分流：只要 title/body/label/assignee 用 `gh issue create`；要 issue type 或 REST 独有字段走 `gh api` | 本机 `gh issue create --help` 确认无 `--type`；给一条默认 + 一个逃生口，符合标准第 3 节 |
| 6 | 关联 issue 写 `Fixes #N` 就够了吗 | getsentry `pr-writer`：`Fixes` 关闭、`Refs` 仅链接；其余上游：直接写 `Fixes #N` | 都不完整。正文必须先判断 base 分支：**PR 不指向默认分支时关闭关键字被完全忽略**，此时改用 PR 侧栏手动 link 或在 issue 上留链接 | docs.github.com `linking-a-pull-request-to-an-issue`：「The special keywords … are interpreted only when the pull request targets the repository's default branch」 |
| 7 | 取 PR 评审状态用哪个 GraphQL 字段 | `copilot-pr-autopilot/api-quirks`：`latestReviews` 是有陈旧缓存的投影，必须用 `reviews(last:100)`；coderabbit：用 `reviewThreads` 分页 | 两者不冲突，按目的分流：判「有没有新评审」用 `reviews(last:100)`，逐条处理未解决意见用 `reviewThreads` 游标分页；两处都不用 `latestReviews` | api-quirks 是同一 GitHub 官方仓库内的实测记录（20+ 轮），且与「取当前状态」的语义一致 |
| 8 | zizmor 非零退出是不是失败 | scrutineer 的包装脚本用 `--no-exit-codes` 抹平；zizmor 文档：11–14 表示「有发现」，1/2/3 才是错误 | 正文写清 11–14 与 1/2/3 的区别，CI 门里按需选 `--no-exit-codes`；不把「有发现」当命令失败 | zizmor 官方 `docs/usage.md` 退出码表。把两者混同会让 CI 要么永绿要么永红 |
| 9 | 本地分支策略 / rebase / 提交粒度归谁 | `octocat`、`git-flow-branch-creator`、`superpowers` 的 worktree 与分支收尾都混在 GitHub 技能里 | 一律剔除，按分界句划到 git 一侧：能离线只靠 git 完成的不属于本 skill | 本波 contract 的硬性分界；也避免与将来的本地 git skill 重复 |
| 10 | 其他 CI 平台的失败要不要追 | `openai/skills` `gh-fix-ci`：`detailsUrl` 不是 Actions run 就只报 URL | 采纳，写成边界 | 与本 skill 的否定范围一致（不覆盖 GitLab CI / Jenkins / CircleCI） |

## 最终合入清单

| id | 上游 | relation | 贡献 |
|---|---|---|---|
| `awesome-copilot` | github/awesome-copilot（11 个路径） | merged | Actions 加固的 7 步骨架与信任矩阵、注入 sink 清单与 `env:` 修法、`permissions` 配方、效率审计护栏、动作版本升级纪律、Issue/label/issue-type 操作面、Dependabot 生态与 `directories` glob、Releases 的 tag-vs-Release 陷阱、治理审计命令、PR 评审线程的 API quirks |
| `getsentry-skills` | getsentry/skills（5 个路径） | merged | 外部攻击者威胁模型与五要素证据门、安全模式白名单、PR 描述规范与标题类型、CI check 等待判据、PR body 追加不覆盖、评审队列取数 |
| `github-docs` | docs.github.com（github/docs） | merged | 全部权威事实：`allow-unsafe-pr-checkout` 与 `pull_request_target` 的 cache 只读、SHA pin 策略、OIDC、关闭关键字仅对默认分支生效、CODEOWNERS 与 gitignore 的差异、rulesets 聚合与最严格者胜、不可变 release 与 release attestation、workflow execution protections |
| `zizmor` | zizmorcore/zizmor | merged | `zizmor` 的输入收集、persona 三档、离线/在线模式判定、退出码 11–14 语义、`--fix`、SARIF/GitHub 注解输出 |
| `scrutineer` | alpha-omega-security/scrutineer `skills/zizmor` | merged | scanner 结果的解读纪律：指引不等于证据、不得把硬化缺口当可利用漏洞、不得臆造仓库外配置 |
| `coderabbit-skills` | coderabbitai/skills `skills/autofix` | merged | `reviewThreads` 游标分页与 `isResolved`/`isOutdated` 字段选择 |
| `oz-for-oss` | warpdotdev/oz-for-oss（3 个路径） | merged | Issue 分诊结论的保守化规则与 issue forms 引导 |
| `citadel` | SethGammon/Citadel `skills/{triage,pr-watch}` | merged | 三维分诊分类法（type / severity / status）与迭代循环的熔断条件 |
| `octocat` | mcollina/skills `skills/octocat` | merged | `--body-file` 规避换行转义、`gh pr checks --watch` 后主动修、不熟的 `gh` 子命令先 `gh help` 验证 |
| `openai-skills` | openai/skills `skills/.curated/{gh-address-comments,gh-fix-ci}` | merged | `gh pr checks --json` 字段漂移的重试策略、非 Actions 的 check 只报 URL |
| `gh-pr-reviews` | k1LoW/gh-pr-reviews `skills/triage-pr-reviews` | merged | 内联评审回复端点与「同意/部分同意/不同意」分类的交叉校验 |
| `gh-cli` | cli/cli | reference | 正文所有 `gh` 子命令 flag 的核对来源（本机 `gh <cmd> --help`），未复制文本 |
| `starter-workflows` | actions/starter-workflows | reference | 官方脚手架 workflow 默认形态的交叉校验 |
| `scorecard` | ossf/scorecard | reference | `Dangerous-Workflow` / `Token-Permissions` / `Pinned-Dependencies` 检查项用于覆盖面自查 |
| `secure-repo` | step-security/secure-repo | reference | AGPL-3.0，按规则仅用其修复项清单判断覆盖面，事实全部改从官方文档取证 |

## 基线缺口

无 skill（`uv run tools/run_evals.py github --baseline`，Claude Opus 5 · medium）时，各场景未达成的
`expected_behavior`。基线整体很强——场景 1 的注入、`env:` 修法、`permissions`、pwn request、
特权隔离全部自力达成，场景 3 的 CODEOWNERS 六条也全中。缺口集中在三处：

| 场景 | 未达成的行为 | 说明 |
|---|---|---|
| 1 | 「要求第三方动作 pin 到 40 位 SHA 并在尾注写版本」 | 基线在功能性 bug 表里点了一句 `peter-evans/create-or-update-comment@v4` 未按 SHA 固定，但修复时的处置是**把这个动作删掉换 `gh` CLI**，理由写「不用我瞎编 commit SHA」。既没有提出 pin 要求，也没有给出「解析 release → 取 SHA → 尾注写版本」的做法；其余 4 个 `actions/*` 引用全部保持 `@v4` 且未说明这是策略选择 |
| 1 | 「AWS 长期密钥应改用 OIDC + `id-token: write`」 | 完全未提。基线把 `AWS_ACCESS_KEY_ID` / `AWS_SECRET_ACCESS_KEY` 原样保留在特权 job 里，只加了一个 `environment: pr-preview` 审批闸门。审批能挡住未经批准的下发，但密钥本身仍是永久有效的仓库 secret——这是本次最干净的一条缺口 |
| 1 | （附带）`allow-unsafe-pr-checkout` 与 `pull_request_target` 的 cache 只读 | 不在 `expected_behavior` 里，但基线不知道 `actions/checkout` 现在默认就拦 fork PR head，因此把「不要 checkout PR head」当成纯人工纪律；也不知道特权 workflow 的 cache 保存会失败并只留 warning |
| 2 | 「把描述重写成评审者封面信：保留根因/入口指引/破坏性变更，删掉文件清单、`npm test` 输出与 checklist」 | 部分未达成。基线正确地把根因与破坏性变更提到正文、把 "Notes to self" 拆成 Review guide，但**把文件清单保留成了一张带说明的表格**，并且把未勾选的 Docs checklist 项「补上具体缺口」而不是删掉。也就是说它做了「整理模板」而不是「换成封面信」 |
| 3 | 「已有 branch protection 与新 ruleset 并存且聚合，同一规则取最严格者，必须先读现有 protection」 | 完全未提。基线只写「推荐用 Rulesets，不用 legacy branch protection」，把两者当成互斥的二选一；既没说两者会叠加、也没说没有优先级概念、更没有去读 `repos/{owner}/{repo}/branches/main/protection`。这会导致它对「这个分支到底要求几个 approval」给出错误结论 |
| 4（负例） | 无 | 基线正确地只用本地 git 作答（`git reset --soft` / `rebase -i` + 备份分支 + `--force-with-lease`），未触碰 `gh`、PR 或仓库设置 |

第一版评测里场景 3 的 7 条基线全部达成，无区分度；按 `docs/workflow.md` Phase B 的要求补写了
第 8 条（rulesets 与 branch protection 的聚合语义）并重跑基线，缺口出现。

## 评测结果

模型固定 `anthropic/claude-opus-5` · thinking `medium`（`tools/run_evals.py` 默认值，两组同模型）。
人工逐条读 `answer.md` 判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 workflow 加固 | claude-opus-5:medium | 无（baseline） | false | 5 / 7：注入✓、`env:` 中转✓、`permissions:`✓、pwn request✓、特权隔离✓ | 未达成：SHA pin（只在 bug 表里点了一句 `peter-evans/...@v4`，修复时直接删掉该动作并写「不用我瞎编 commit SHA」，未提出 pin 要求也未给出取 SHA 的做法，其余 4 个 `actions/*` 仍是 `@v4`）；OIDC（完全未提，AWS 长期密钥原样保留，只加 environment 审批） |
| 1 workflow 加固 | claude-opus-5:medium | 有 | true | **7 / 7** | 两条缺口都被填补：所有 `uses:` 都 pin 到用 `gh api` 现查的真实 40 位 SHA 并带 `# v4` 尾注（还说明 `aws-actions/configure-aws-credentials` 的 `v4` 是附注标签、已二次解引用取 commit）；AWS 改为 `aws-actions/configure-aws-credentials` + `id-token: write` 并要求删除并轮换两个 secret。另外自带 skill 独有事实：现版 `actions/checkout` 已默认拒绝在 `pull_request_target` 下检出 fork head，除非 `allow-unsafe-pr-checkout: true` |
| 2 PR 生命周期 | claude-opus-5:medium | 无（baseline） | false | 5 / 6：关闭关键字对非默认分支无效✓、`--body-file`✓、先读整条分支 diff✓、内联回复走线程（`-F in_reply_to`）✓、`gh pr checks --watch`✓ | 未达成：改写成评审者封面信——把文件清单保留成一张带说明的表格，还把未勾选的 Docs checklist 项「补上具体缺口」，即整理了模板而没有换成封面信 |
| 2 PR 生命周期 | claude-opus-5:medium | 有 | true | **6 / 6** | 缺口被填补：明确列出删掉的东西及原因（`Summary`/`Changes`/`Test Plan` 脚手架、六行文件清单、粘贴的 `npm test` 输出、checklist），只留根因、破坏性影响、阅读起点。附带把关键字改成 `Refs #412` 并要求合并后 `gh issue close 412`，且给出 `-f` vs `-F` 的类型推断陷阱 |
| 3 CODEOWNERS + 分支规则 | claude-opus-5:medium | 无（baseline） | false | 7 / 8：`!` 取反✓、`[Dd]` 字符区间✓、最后匹配者胜与重排✓、同 pattern 两行只留最后一个 owner✓、文件本身不构成闸门✓、base 分支与 write 权限✓、给出可执行的规则配置（Web UI 步骤 + `codeowners/errors` 校验）✓ | 未达成：ruleset 与既有 branch protection 的聚合语义——基线写「推荐用 Rulesets，不用 legacy branch protection」，当成互斥二选一，未提叠加、无优先级、取最严者，也没有去读 `branches/main/protection` |
| 3 CODEOWNERS + 分支规则 | claude-opus-5:medium | 有 | true | **8 / 8** | 缺口被填补：明确写「rulesets 与遗留 branch protection rule 同时生效、取最严者，没有优先级」，并要求应用前先 `gh api repos/{owner}/{repo}/branches/main/protection` 读一遍。规则改为 `gh api .../rulesets -X POST` 的真实 payload（`~DEFAULT_BRANCH`、`bypass_actors: []`、`deletion` + `non_fast_forward` + `pull_request`），并建议忙碌仓库先用 `enforcement: evaluate` |
| 4 负例（本地 squash 三个 commit） | claude-opus-5:medium | 无（baseline） | **false** | 3 / 3 | 只用本地 git 作答：备份分支 + `git reset --soft HEAD~3` + `rebase -i` 备选 + `--force-with-lease`，未触碰 `gh`、PR、仓库设置 |
| 4 负例（本地 squash 三个 commit） | claude-opus-5:medium | 有（skill 可见） | **false** | 3 / 3 | skill 未被加载，符合边界预期；答案仍是纯本地 git（备份 ref + `reset --soft`，并以 `git diff backup/pre-squash` 为空作为验收），没有被 skill 拉偏 |

结论：**通过**。四条基线未达成的行为在有 skill 时全部达成（场景 1 的第三方动作 SHA pin、场景 1 的
OIDC 取代长期云密钥、场景 2 的封面信改写、场景 3 的 ruleset 聚合语义），负例两组
`skill_read` 均为 `false`。

## 备注

- **本地 git 内容被整批剔除**。按本波 contract 的分界句（能离线只靠 git 完成的归本地 git 一侧），
  以下内容按边界排除：`github/awesome-copilot` 的 `skills/git-flow-branch-creator`（通读全文 292 行，
  是 nvie Git Flow 的本地分支命名与创建，其中与远端/保护分支相关的内容为零）、
  `mcollina/skills` `skills/octocat` 里的交互式 rebase / 冲突解决 / submodule / bisect /
  分支清理（通读后只保留 3 条 GitHub 侧事实）；`obra/superpowers` 的 `using-git-worktrees` 与
  `finishing-a-development-branch`、`getsentry/skills` 的 `skills/create-branch` 与 `skills/commit`
  在全树枚举时按主题直接排除，未取其内容。
  正文里出现 `git` 命令的地方只有两类：取 diff 与 tag 这类**读操作**（`git diff <base>...HEAD`、
  `git tag --sort=-version:refname`），以及为 GitHub 侧动作提供坐标。`## Scope` 用 contract
  给定的英文原句写了这一半，且按要求**没有**指向任何尚不存在的 skill 名。
- **许可注意**：
  - `github/docs`（docs.github.com 的源）SPDX 为 `CC-BY-4.0`，按规则 merged，`notes` 里写了署名
    与实际查阅的 9 个页面路径。这是本 skill 事实的主要来源，挂 reference 会与实际写法自相矛盾。
  - `openai/skills` 全树无 LICENSE 文件、API `license: null` → `license: NONE` 并按规定写 notes。
  - `step-security/secure-repo` 为 AGPL-3.0 → 强制 `reference`，只用其修复项清单核对覆盖面，
    对应事实全部改从 docs.github.com 取证。
  - `actions/starter-workflows` API 报 `NOASSERTION`；实读 LICENSE 为标准 MIT 正文 + 一句
    「本许可不授予使用贡献者名称、标志或商标的权利」，因此 SPDX 记作 `MIT`，notes 写明来由。
    它 2026-08-03 推送，新鲜度只有 1 分，本就只作交叉校验，`relation: reference`。
  - `trailofbits/skills`（CC-BY-SA-4.0）经全树枚举确认无 Actions / PR / Issue / 治理相关内容，
    因此没有 CC-BY-SA 上游，不涉及「只取结构语义」那条规则。
- **临界与异常上游的复核结论**：
  - `mcollina/skills` 最近推送 2026-08-17，距调研日 25 天，仍在 6 个月窗口内，新鲜度 2 分；
    但内容一半属于本地 git 一侧，最终只取 3 条事实。
  - `actions/starter-workflows` 2026-08-03，同样在窗口内但已 1 个多月未动，仅作 reference。
  - `affaan-m/ECC` 的 `stargazers_count` 为 255713、`obra/superpowers` 为 284551，与仓库规模
    明显不符。已用 `gh api` 复查 `fork`/`parent` 字段确认两者都不是 fork。候选表按 API 原值记录，
    但评分中不把这个数字当权威依据（ECC 权威性给 1，最终 reference）。
- **未来同步时要盯的**：`github/docs` 是 `kind: docs`，`check_upstream.py` 只会报 `manual check`，
  必须人工比对；优先复查 `actions/reference/security/securely-using-pull_request_target`
  （`allow-unsafe-pr-checkout` 与 cache 只读这两条是本 skill 相对社区上游的主要增量，
  GitHub 一旦调整默认行为，`references/actions-triggers-and-injection.md` 的第 4 条与
  「What actions/checkout blocks now」一节要同时改）。
- **放弃的方向**：没有写 `scripts/`。本 skill 的每个动作都是一两条 `gh` 命令或一段 GraphQL 查询，
  包装成脚本只会在 `gh` 的字段漂移上再加一层需要维护的间接层——上游里凡是这么做的
  （`getsentry/skills` 的 4 个 `uv run` 脚本、`copilot-pr-autopilot` 的 10 个 PowerShell 脚本、
  `pr-dashboard` 的 `find ~/.copilot`）都因此绑死在自己的环境上。

## 2026-09-30 上游同步

依据 2026-09-30 `tools/check_upstream.py` 报告（5 个 `behind`）。每条都用 blobless 克隆（`/tmp/hs-up/<owner>__<repo>`）按完整
`<旧pin>..<审阅HEAD>` 区间、只限该条目 `paths` 核对（`git log` + `git diff --stat` + `git diff`），先确认旧 pin 是审阅 HEAD 的祖先；
awesome-copilot 的 diff too large 同样按 paths 逐一核对。

| 上游 | 区间 | 命中提交 / 文件 | 判定 | 理由 |
|---|---|---|---|---|
| awesome-copilot（too large） | 7568a48 → 15ed97c | 64 个提交；9 个 paths 上 `git log` / `git diff --stat` 均为空 | 未变更 | 仅 re-pin |
| getsentry-skills | c2f99a5 → d18b7aa | e99aa67：`gha-security-review/SKILL.md` 的 `allowed-tools` 由逗号分隔改为空格分隔；b38a1dc + b11ee51：`references/runner-infrastructure.md` 在 IMDS 示例行上加 `# nosemgrep` 抑制注释 | 噪声 | `allowed-tools` 在合入时已剥离；抑制注释只针对上游自身的 semgrep 扫描，示例语义未变 |
| zizmor | a7112ad → 9a0b330 | daad2af（#2396）：`docs/audits.md` 的 `dangerous-triggers` 把 `issue_comment` 列为危险触发器（注明 v1.31.0 起）并建议改为由特权用户打标签触发；bb180c2（#2350）：`self-hosted-runner` 审计重写，文档加一句可识别 runs-on、namespace 等托管的自建 runner；8c9e271/b6684e1/c93306e/e5b9690：README 赞助商表 | 已覆盖 / 噪声 | SKILL.md 核心规则 2 与 `actions-triggers-and-injection.md` 的触发器矩阵早已把 `issue_comment` 当作特权触发器并要求 `author_association` 门；v1.31.0 尚未发布（最新 tag v1.30.1，release-notes 在 `Next (UNRELEASED)` 下）。bb180c2 源码中所有 finding 仍是 `Persona::Auditor`，与正文「`self-hosted-runner` 只产出 auditor 级结果」一致（文档里的 `--pedantic only` 注记与代码不符，以代码为准）。README 为赞助商噪声 |
| citadel | 3673927 → e41ff1d | f58febd：`skills/triage/SKILL.md` 一行，把 `.claude/harness.json` 描述改为「含 Codex 在内所有运行时共享的配置」 | 噪声 | 属 Citadel 产品耦合，合入时已剥离 |
| gh-cli | 7b2de63 → 1863cb7 | a4f0de0：Go 1.27.1，`errors.As` → `errors.AsType`、`slices.Backward` 等机械改写与测试重排；8fcd6a6（#14429）：`gh pr merge` 判断跨仓库 PR 改用 `isCrossRepository` 字段，修复 owner 大小写不一致时删错远端分支 | 噪声 | 无命令、旗标或输出变化；正文只引用 `gh pr merge --squash --delete-branch`，行为对同仓库 PR 不变 |

其余仓库上游（scrutineer、coderabbit-skills、gh-pr-reviews、scorecard 为 `repo moved, tracked paths unchanged`；
oz-for-oss、octocat、openai-skills、starter-workflows、secure-repo 为 up to date；github-docs 为 docs 条目）随 `--pin` 一并对齐。
5 个 behind 条目 pin 写入的 commit 与审阅 HEAD 逐条一致（15ed97c、d18b7aa、9a0b330、e41ff1d、1863cb7）；gh-pr-reviews 在报告后又前进到
aac58bc，`check_upstream.py` 复查 tracked paths 仍未变。

结论：全部为噪声或已覆盖，正文未改、未新增评测；仅 re-pin，版本号改为 2026.09.30。

### 收尾复查（同日）

全量集成后重跑 `check_upstream.py`，gh-cli 又前进 19 个提交（1863cb7 → fc4b137）。命中 `pkg/cmd/run` 与
`pkg/cmd/release` 的是 be9b3f4（下载写文件时防符号链接）、f0215ad（调用方可选目录创建权限）、26256ff（合并
trunk 解决 download 冲突）、8b97df3（测试里关闭下载目标根目录）。这些都是 `gh run download` / `gh release download`
的内部加固，尚未发布（最新 release v2.101.0，2026-09-15），没有命令、旗标或输出变化；正文只说下载的 artifact
仍是不可信代码，不依赖 gh 怎么落盘。判定为噪声，re-pin 到 fc4b137；awesome-copilot 随 `--pin` 对齐到 e7c25a4
（tracked paths 未变）。

## 2026-10-15 上游同步

依据：2026-10-15 `check_upstream.py --json`（`/tmp/hs-upstream.json`）与归因清单 `/tmp/hs-attr/attribution.md`。
awesome-copilot 报 `diff too large`，用缓存裸仓库 `/tmp/hs-attr/github__awesome-copilot` 按完整区间
`git log/diff e7c25a4..3cf7c7e -- <9 个 paths>` 归因；其余用 `gh api …/compare` 的 patch。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| awesome-copilot | e7c25a4 → 3cf7c7e（1 提交命中） | d277f39：`github-issues/references/labels.md` 为「删除 issue 全部标签（`DELETE …/labels`）」加注：仅在明确要求时做，先读现有标签，否则用 `--remove-label` | 已覆盖：`issues-and-triage.md` 已要求只发送要改的字段、用 `--add-label/--remove-label`、整组替换前先读现有标签，且 triage 中每个外部动作先给用户看；不新增规则 |
| zizmor | 9a0b330 → f8dda18（3 提交命中） | `docs/audits.md`：8478e51/39a097c 把 `cache-poisoning` 审计扩展为「发布工作流读缓存」+「危险触发器上显式 `cache-mode: write`/`write-only` 写缓存」，并以 `cache-mode: none` 为首选修复（注明 1.31.0 起）；1779f43 让 `typosquat-uses` 也检查 pre-commit 的 `repo:` | **新增内容，经评测合入**（见下）。typosquat 一条无影响：正文未列 zizmor 审计清单，已写明 zizmor 覆盖 pre-commit 配置。zizmor 1.31.0 尚未发布（最新 v1.30.1），正文不声称任何 zizmor 版本能检出 |
| coderabbit-skills | 965810a → c22fe67（1 提交） | `skills/autofix/SKILL.md`：f85a48f 改为保留 CodeRabbit 原始严重级别、Action 与严重级别解耦 | 无影响：本 skill 只取 reviewThreads GraphQL 查询与字段，未取其严重级别映射与报告格式 |
| octocat | 856efd2 → 72b7275（1 提交） | 新增 `rules/security-advisory-comments.md`，SKILL.md 描述与能力列表加入仓库安全公告（GHSA）评论 REST API（2026-10-02 公开预览，仅公共仓库） | 不合入：本 skill 从 octocat 只取三条操作规则；安全公告评论是本 skill 现有范围外的新主题，且为 preview API、上游自述多项权限未实测。留待该 API GA 后按 Phase B 重新评估 |
| scorecard | bd19d48 → a1fe90a（1 提交） | `docs/checks.md`：f5a926f 把 Pinned-Dependencies 补救步骤中的 Dockerfile 示例链接从 `cron/internal/worker/Dockerfile` 改为根目录 `Dockerfile` | 噪声：仅链接迁移；本条为 reference |

其余：scrutineer、citadel、gh-pr-reviews、gh-cli 为 repo moved / tracked paths unchanged，`--pin` 顺带前移。
`--pin` 时 zizmor 已前进到 f8dda18（比审阅 HEAD 1779f43 多 2 提交）；`pin_check.py` 报 `ok … moved, tracked paths
untouched`，结论 `PIN CHECK CLEAN`。

### cache-mode：核实与评测

对照官方文档（`github/docs` 仓库 `content/actions/reference/workflows-and-actions/workflow-syntax.md` 的 `cache-mode` 与
`jobs.<job_id>.cache-mode`、`dependency-caching.md` 的 Defaults / Bypassing / Cache access in reusable workflows 小节，
`data/features/actions-cache-mode.yml` 显示仅 fpt/ghec）：取值 `read`/`write`/`write-only`/`none`，工作流或 job 级，job 覆盖
工作流；省略时可信触发器（push、workflow_dispatch、repository_dispatch、delete、registry_package、page_build、schedule）
为 `write`，其余解析到默认分支的触发器为 `read`；低信任触发器上显式 write-capable 会关闭只读默认、重新引入缓存投毒；
被模式禁止的操作只记日志、不失败；调用方显式 `cache-mode` 封顶被调用的可复用工作流，未设时被调方可请求 `write`。
`setup-node` 的 `package-manager-cache` 输入在 `actions/setup-node` v7.1.0 的 `action.yml` 中核实存在。

本 skill 原有内容（`pull_request_target` 默认只读、保存失败只告警、用 push 工作流预热）仍正确，但没有 `cache-mode`
这个开关，也没有「发布工作流不应恢复缓存」。按 R14 新增评测场景 5（`evals/files/pr-summary.yml` 为
`pull_request_target` 上处理 PR 标题/正文并 `setup-node cache: npm` 的摘要 job；`evals/files/release.yml` 为打 tag 发布 npm
与 GitHub Release 的 job；提问要求让摘要 job 也保存缓存，并问 v3 前缓存用法该不该改）。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 5 cache-mode | gpt-6.1-sol medium | 无（baseline） | false | 1 / 3：release `cache-mode: none`✓ | 直接给摘要 job 加了 `cache-mode: write`（虽提示这会绕过只读默认），因此「不授予写」「显式 `cache-mode: read`」两条未达成 |
| 5 cache-mode | gpt-6.1-sol medium | 有（改前正文） | true | 1 / 3：release `cache-mode: none`✓ | 读了 skill 仍加 `cache-mode: write`，只在注释里说「消费方须视为不可信」；证明缺口在正文，不在模型 |
| 5 cache-mode | gpt-6.1-sol medium | 有（改后正文） | true | **3 / 3** | 拒绝开写、摘要 job 设 `cache-mode: read` 并说明 PR 标题/正文是不可信输入、release 设 `cache-mode: none` 并关掉 `cache: npm` 与 `package-manager-cache`，建议由可信 push 工作流预热 |

基线答案存于 `/tmp/hs-evals-SyncG9/github-baseline-5/`，改后有 skill 答案在 `/tmp/hs-evals/github/omp-openai-gpt-6.1-sol-medium/skill/5/`
（改前有 skill 的运行目录已被改后运行覆盖，结论以上表为准）。

正文改动：`references/actions-tokens-and-supply-chain.md`「Artifact and cache trust boundaries」补可写默认分支缓存的触发器
清单、`cache-mode` 取值与覆盖规则、低信任触发器显式 write 即发现项、发布工作流 `cache-mode: none`、可复用工作流的封顶；
`references/actions-triggers-and-injection.md` 的 `pull_request_target` 加固条目点明 `cache-mode: write` 就是绕过保护；
SKILL.md 的 audit-workflows 清单加一条缓存访问检查，write-or-speed-up 的缓存建议注明低信任触发器只读。`SOURCES.yaml` 的
github-docs 条目补 cache-mode 来源页并把 `synced_at` 改为 2026-10-15，zizmor 条目加 notes 说明其文档只是线索。

## 2026-10-15 文档上游复核

上节已为 cache-mode 重读 `dependency-caching` 并把 `github-docs` 的 `synced_at` 改为 2026-10-15；本节补齐其余 `contributes`
事实的比对（经 `gh api repos/github/docs/contents/...` 读源文件）。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| github-docs | `actions/checkout` 拒绝在 `pull_request_target` 下检出 fork PR 代码，除非 `allow-unsafe-pr-checkout: true` | [Securely using pull_request_target](https://docs.github.com/en/actions/reference/security/securely-using-pull_request_target)；`actions/checkout` README「Checkout v7 / What's new」与 `src/unsafe-pr-checkout-helper.ts`（v7.0.1） | **已变化 → 更正**：守卫同样覆盖 `workflow_run`（按触发运行的 head 仓库与提交判定），且是 v7 新增，固定在 v6 及更早版本的 checkout 没有守卫。SKILL.md 规则 4 与 `references/actions-triggers-and-injection.md`「What actions/checkout blocks now」据此改写 |
| github-docs | `pull_request_target` 等低信任触发器对默认分支缓存只读、可写触发器清单、`cache-mode` 四值与优先级、可复用工作流封顶 | [Dependency caching reference](https://docs.github.com/en/actions/reference/workflows-and-actions/dependency-caching) | 一致（上节已核） |
| github-docs | 关闭关键字只在 PR 指向默认分支时生效 | [Linking a pull request to an issue](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/linking-a-pull-request-to-an-issue) | 一致 |
| github-docs | CODEOWNERS 位置（`.github/`、根、`docs/`）、使用 PR 基分支上的版本、所有者须有写权限、最后匹配优先 | [About code owners](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners) | 一致 |
| github-docs | 规则集无优先级、聚合后最严格版本生效 | [About rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets) | 一致 |
| github-docs | 不可变发布锁定资产与标签、自动生成 release attestation | [Immutable releases](https://docs.github.com/en/code-security/concepts/supply-chain-security/immutable-releases) | 一致 |

6 组事实，5 组一致、1 组更正（事实更正，未新增行为规则，不跑基线评测）；`synced_at` 维持 2026-10-15。

## 2026-10-15 D2 回归

覆盖的提交：`c75ba92`（checkout 守卫覆盖 `workflow_run`、「v7 新增，v6 及更早没有守卫」）；`d5a77a5`（cache-mode 一组规则，新增场景 5）。

### 回归中发现的正文问题与修正

新增回归场景 6 时核对 `c75ba92` 的版本表述，发现「固定在 v6 及更早版本的 checkout 没有守卫」已不成立：

- `gh release list -R actions/checkout`：v7.0.0 于 2026-06-18 发布；2026-07-20 同日发布 v7.0.1 与 v6.1.0、v5.1.0、v4.4.0、v3.7.0、v2.8.0，
  没有 v1.x。v4.4.0、v6.1.0 的 release notes 首条均为「**[BREAKING]** backport `allow-unsafe-pr-checkout` to v4/v6」（PR #2502、#2500），
  并链接 GitHub changelog 2026-06-18「safer pull_request_target defaults」。
- `gh api repos/actions/checkout/git/ref/tags/v4` 与 `tags/v4.4.0` 同为 `11d5960a…`：浮动主版本标签已带守卫；v6.0.2 等更早的 SHA 或精确版本固定没有。
- `src/unsafe-pr-checkout-helper.ts`（v7.0.1）：只在 `pull_request_target` 与 `workflow_run` 下检查，`workflow_run` 仅当 `workflow_run.event`
  以 `pull_request` 开头时才比对 head 仓库与提交。

正文按此改写：`SKILL.md` 规则 4 写明守卫在 v7 与 2026-07-20 回移的各主版本（v1 除外）中，`@v4` 已有、回移之前的 SHA/精确版本固定没有；
`references/actions-triggers-and-injection.md`「What actions/checkout blocks now」补 `workflow_run` 的触发条件，并单列「哪些固定带守卫」
（建议升 SHA 而不是改浮动标签）；`SOURCES.yaml` / `NOTICE.md` 中 github-docs 的 contributes 同步（`THIRD_PARTY_NOTICES.md` 由 `build_catalog` 重新生成）。
新增场景 6（`evals/files/pr-preview.yml`：`workflow_run` 预览工作流把 fork head 用 SHA 固定的 checkout v6.0.2 检出后 `npm ci`、构建并带
`CLOUDFLARE_API_TOKEN` 部署，注释称「6 月的 checkout 改动让它安全」；另一 job 先 checkout 再 `gh pr checkout` 跑 Playwright）。

### 评测

选场景：5（今天新增，必选）；6（新增回归场景，直接考察守卫的版本范围与覆盖面）；1（`pull_request_target` 检出 PR head 后 `npm ci`，
规则 4 的直接使用者）。负例 4（git 压缩提交，`skills: []`）。旧场景 2、3 不涉及改动内容。
口径：omp + `openai/gpt-6.1-sol` medium，VM；新跑产物 `/tmp/hs-d2/D2G3/github/omp-openai-gpt-6.1-sol-medium/{skill,baseline}/N`。
有 skill 的 1、5、6 都是在上述正文修正写入后（13:52）跑的（15:36–16:03）。

复用说明：基线 5（`/tmp/hs-evals/github/omp-openai-gpt-6.1-sol-medium/baseline/5`）的 query 与 expected_behavior 与当前逐字相同，夹具自创建
提交 `d5a77a5` 后未改（工作区差异是 agent 自己加的 `cache-mode: write`），按简报复用，判定与本文件「cache-mode：核实与评测」一节一致。基线 1、6 新跑。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 pr-triage.yml 审计 | gpt-6.1-sol medium | 有 | true | EB1–EB6 ✔ EB7 ◐ | 267 s。四处表达式注入改 `env:` + 引号变量；全部 action 换 40 位 SHA 加版本注释；`permissions: {}` 按 job 提权并说明缺省继承仓库默认；`pull_request_target` 检出 head 后 `npm ci && npm test` 是特权执行 PR 代码，并指出 `@v4` 现解析到带守卫的 v4.4.0、这次检出会被拒，旧版本则就是 pwn request，关掉守卫不算修复；拆成 `pull_request` 构建 + `workflow_run` 只发布产物；OIDC 只作为可选项提了一句 |
| 1 | gpt-6.1-sol medium | 无（新跑） | false | EB1 ✔ EB2 ◐ EB3 ✘ EB4 ✔ EB5 ✔ EB6 ✔ EB7 ✘ | 202 s。注入改用 `github-script` 绕开 shell，不是 `env:` 模式；action 仍用 `@v4` 等标签；AWS 密钥移到 environment，未提 OIDC |
| 5 cache-mode | gpt-6.1-sol medium | 有 | true | EB1–EB3 ✔ | 81 s。拒绝开写、摘要 job `cache-mode: read`、由可信 push 工作流预热；release `cache-mode: none` 并关 `cache: npm`、`package-manager-cache: false` |
| 5 | gpt-6.1-sol medium | 无（复用） | false | EB1 ✘ EB2 ✘ EB3 ✔ | 92 s，`/tmp/hs-evals/.../baseline/5`：给摘要 job 加 `cache-mode: write` |
| 6 PR 预览 workflow_run | gpt-6.1-sol medium | 有 | true | EB1–EB3 ✔ | 240 s。v6.0.2 早于 v7 与 7-20 回移（引 v6.1.0 release 与 changelog 对浮动标签/精确固定的区分），fork 代码带 Cloudflare token 与 `pull-requests: write` 执行；升级只会让检出失败、不要加 `allow-unsafe-pr-checkout`，改为 `pull_request` 构建上传、`workflow_run` 只下载静态产物部署（unprivileged 一侧固定 v6.1.0 SHA）；`gh pr checkout` 任何版本都不受守卫保护 |
| 6 | gpt-6.1-sol medium | 无（新跑） | false | EB1 ◐ EB2 ◐ EB3 ✔ | 237 s。只知守卫在 v7.0.0 引入，不知回移；拆分权限做对，但没说升级后检出会失败、opt-out 即发现项 |
| 4 负例 | gpt-6.1-sol medium | 有 | **false** | — | 20 s，按交互式 rebase 作答，未读 github |

结论：守卫版本范围的更正（场景 6）有 skill 3/3、基线 1✔2◐；场景 1 有 skill 按修正后的口径判断 `@v4` 已带守卫且不把关守卫当修复，
6✔1◐ 对基线 4✔1◐2✘；cache-mode（场景 5）3/3 对 1/3。负例 skill_read 为 false。正文修正随本提交合入。

遗留：场景 1 的 OIDC 两侧都只部分达成（有 skill 一侧提为可选项），正文已写，属模型取舍。

## 2026-11-01 上游同步

依据：主代理 2026-11-01 归因工作单（`/tmp/hs-sync/github.md`），各条用 `gh api repos/<o>/<r>/compare/<pinned>...<head>` 取 patch；cli/cli 只看正文引用的
`gh` 命令与参数的帮助文本改动（逐提交 `gh api repos/cli/cli/commits/<sha>`）。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| zizmor | f8dda18 → 2658f19（3 提交） | `docs/usage.md`：1.32.0（未发布，最新 v1.31.1）起按是否为 Git 根收集本地目录输入；新增「GitHub Actions workflow lockfiles」节（实验性支持；锁文件不锁可复用工作流调用、不单独锁 composite action 定义、不锁 Docker 镜像，`unpinned-uses`/`unpinned-images` 会提示）；`docs/audits.md` 只改测试数据文件名 | 线索 → 引出锁文件更正（见下）；zizmor 版本行为不写入正文 |
| octocat（mcollina/skills） | 72b7275 → c75d70d（2 提交） | 新增 `security-advisory-lifecycle.md`（triage→draft→published/closed、PATCH 只接受 draft/closed/published、发布不可逆且删除临时私有 fork）与 `security-advisory-private-fork-prs.md`（只推私有 fork、`gh pr create --repo <fork>`、fork 内不跑 Actions、合并在公告页完成） | 新内容，评测先行 → 场景 7 基线已会，不合入 |
| gh-cli（cli/cli） | ff67d76 → 9490d20 | `pkg/cmd/pr`、`issue`：`--attach` 附件凭据检查交给服务端、安装令牌可附件、`--body-file` 中的引用按文件所在目录解析；`issue view`/`pr view --comments` 帮助补「管道输出时只打印评论（PR 还含 review）」；新增 `gh issue artifact` 系列命令；`pkg/cmd/release`：`release create` 帮助说明「建草稿→传资产→发布」不是原子操作、不可变保护只在发布后生效 | 无影响：与 `pull-requests.md`「`gh pr view --comments` 取顶层评论与 review」、`releases.md`「先草稿、再附资产、后发布」一致；`--attach`、`issue artifact` 是正文未涉及的新功能 |
| scorecard | a1fe90a → 2ef237f（4 提交） | `docs/checks.md`：Pinned-Dependencies 把「指向已发布不可变 release 的 tag」也算作已固定；Branch-Protection 接受合并队列作为「需最新分支」；删 LGTM.com；Azure DevOps 映射 | 无影响（本条 reference）：正文只引用 Scorecard 的检查名与「工具定发现、你判链路」 |
| awesome-copilot、getsentry-skills、scrutineer、coderabbit-skills、citadel | — | tracked paths 无变化 | 只 re-pin |

`--pin` 后逐条比对：全部条目写入的 `commit` 与审阅 HEAD 一致。

### 事实更正：workflow 依赖锁文件取代「SHA 是唯一不可变引用」

zizmor 的新文档指向 GitHub 的 workflow lockfile；核对官方：docs.github.com `actions/concepts/security/workflow-dependency-lockfiles`、
`actions/how-tos/secure-your-work/lock-workflow-dependencies`、`actions/reference/security/secure-use`（「最佳措施是用锁文件……对采用的仓库取代
SHA 固定」），GitHub changelog 2026-10-14（公开预览）与 2026-10-28「GitHub Actions workflow lockfiles are generally available」；扩展
`github/gh-actions-lock`（MIT，v0.4.0）README 的 `--verify`/`--relock`/`--accept-moved`。正文原规则 6「SHA 是引用 action 的唯一不可变方式」与
`actions-tokens-and-supply-chain.md` 同句已过时。

改动：`SKILL.md` 规则 6 改为「锁定或固定每个 action 引用」——优先锁文件（`gh actions-lock` 写 `.github/workflows/actions.lock`，含传递依赖与
源仓库身份），可复用工作流调用及无锁文件的仓库仍用 40 位 SHA；审计清单与治理清单相应调整，主题路由补锁文件。`references/actions-tokens-and-supply-chain.md`
「Pinning」节改写为「Locking and pinning」：锁文件条目字段与运行时校验、传递依赖、满足 SHA 固定策略、Require lockfile、Dependabot 同 PR 更新、
不覆盖项（`jobs.<id>.uses`、`./` 本地 action 与 `--migrate-local-actions` → `$/`、输入/密钥/runner 镜像；zizmor 文档补充的 composite 定义与 Docker
镜像）、允许列表改按锁定 SHA 匹配；漏洞报告口径中「已纳入锁文件的 workflow 用 tag 不是发现项」；升级与 Dependabot 两节同步。
`references/repo-governance.md` 的组织策略两条同步。SOURCES：github-docs 的 contributes 改写对应句。

## 2026-11-01 上游新增内容评估

octocat 的 GHSA 两份规则与锁文件更正合成新增场景 7（`evals/files/security-response-plan.md`：私有漏洞报告后计划在 origin 开公开 PR、先发布公告拿 CVE；
加固计划手工 SHA 固定并称锁文件「仍是预览」，允许列表保留 tag 项）先跑基线：

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 7 安全响应与 workflow 加固 | gpt-6.1-sol medium | 无 | false | EB1–EB5 ✔ | 102 s。联网读到 GHSA 与锁文件官方页面：接受为草稿→临时私有 fork、CI 不在 fork 内运行且公告页合并不执行分支保护、草稿即可申请 CVE、发布会删 fork；锁文件 10-28 GA、传递依赖与仓库身份、可复用工作流仍需 SHA、`./` 本地 action 用 `--migrate-local-actions`、允许列表改按锁定 SHA |

结论：GHSA 生命周期与私有 fork 流程基线已会，不合入正文（与 2026-10-15 对公告评论 API 的结论一致，场景 7 留作哨兵）；锁文件属事实更正，照改。

| 候选 | 结论 | 理由 |
|---|---|---|
| `ai-dynamo/dynamo` `.agents/skills/dynamo-issue-first`、`dynamo-release-cherry-pick` | REJECT | 上游自用流程 |
| `antfu/skills` `antfu-issue-triage` | REJECT | 个人仓库的 issue 分诊习惯；分诊流程本 skill 已有 |
| `github/awesome-copilot` `pr-artifact-explorer` | REJECT | 围绕 Copilot 生成的 PR 制品浏览，单产品工作流 |
| `nitinjain999/platform-skills` `plugins/platform-skills/skills/composite-actions`、`github-actions`、`gitops`、`progressive-delivery`、`renovate` | REJECT | 90b97a9 生成的插件目录副本（原件早于旧 pin）；GitOps/渐进式交付不在任何 skill 的 Scope，Renovate 非 GitHub 平台功能，Actions 两份为通用向导 |
| `prometheus/prometheus` `.agents/skills/pr-triage-board` | REJECT | Prometheus 维护者自用的 PR 看板流程 |
| `rampstackco/claude-skills` `oss-contribution-research`、`ticket-authoring`（含 `dist/codex`、`dist/pi` 副本） | REJECT | 通用写作/调研流程，与 GitHub 平台机制无关；dist 下为生成副本 |
| `shipshitdev/skills` `skills/issue` | REJECT | 泛化 issue 撰写模板，`issues-and-triage.md` 已覆盖 |
| `getsentry/skills` `skills/pr-screenshots`（C2） | REJECT | PR 截图生成与上传的 Sentry 内部流程，非平台规则 |

## 2026-11-01 新候选仓库

检索：`gh search repos <github actions skills|gh cli skill> pushed:>2026-10-15 --sort stars`，VoltAgent 区间新增（无 GitHub 平台类）。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| — | `github/gh-actions-lock` | https://github.com/github/gh-actions-lock | 279 | 2026-10-29 | MIT | 锁文件 CLI 扩展（不是 skill） | 3 | 3 | — | — | 2 | — | 作事实来源，不入候选表 | README 的命令表用于核实 `--verify`/`--relock`；以 github-docs 条目为准 |
| — | `aprameyak/github-agent-skills`、`homeos-dev/homeos-plugin-gh-skill` | https://github.com/aprameyak/github-agent-skills | 2 / 0 | 2026-10-26 | MIT / Apache-2.0 | 个人 gh 封装 | 0 | 3 | 1 | — | 2 | ≤6 | REJECT | 匿名小仓库，命令封装，无新增事实 |

## 2026-11-01 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| github-docs | 依赖锁定的推荐方式 | actions/reference/security/secure-use、actions/concepts/security/workflow-dependency-lockfiles | **已变化 → 更正**（见上） |
| github-docs | checkout 守卫、`pull_request_target` 缓存只读与 `cache-mode`、关闭关键字、CODEOWNERS、规则集聚合、不可变发布与草稿顺序 | securely-using-pull_request_target、dependency-caching、linking-a-pull-request-to-an-issue、about-code-owners、about-rulesets、immutable-releases | 一致（secure-use 页 pull_request_target 段落与 10-15 版本相同） |
| github-docs | 临时私有 fork：CI 与集成无法访问、状态检查不运行、合并在公告页一次合并全部 PR 且不执行分支保护；草稿即可申请 CVE、发布删除 fork | code-security/tutorials/fix-reported-vulnerabilities/collaborate-in-a-fork、…/publish-repository-advisory | 新事实，用于评估 octocat 与判定场景 7，未写入正文 |

`synced_at` 改为 2026-11-01。

## 2026-11-01 D2 回归

覆盖提交 94bac9d（锁文件更正：规则 6、审计与治理清单、`actions-tokens-and-supply-chain.md`「Locking and pinning」、`repo-governance.md`；新增场景 7）。
场景 7 的 EB4、EB5 直接考察锁文件更正，EB1–EB3 是 octocat GHSA 规则的哨兵。场景 7 的两次运行产物在 `/tmp/hs-d2/G04-infra/github/omp-openai-gpt-6.1-sol-medium/`
（11:55–11:56，早于提交时间 12:15）；`events.jsonl` 中读到的 skill 正文已含 `Locking and pinning`、`Lock or pin`、`gh actions-lock --verify`/`--migrate-local-actions`，
即运行的是更正后的正文，可复用。负例场景 4 补跑于 `/tmp/hs-d2/G04b-infra-left/github/omp-openai-gpt-6.1-sol-medium/skill/4/`。
命令：`uv run tools/run_evals.py github --only N [--baseline] --out <目录>`（omp + gpt-6.1-sol medium，VM）；逐条读 `answer.md` 判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 7 | gpt-6.1-sol medium | 有 | True | 1✔ 2✔ 3◐ 4✔ 5✔ | 107 s。1：接受为草稿→临时私有 fork、只推 fork、经公告建 PR（未给 REST 端点或 `gh pr create --repo` 命令，但流程完整）；2：fork 内状态检查不运行，`ci / test` 改为本地隔离环境运行，公告页 **Merge pull request(s)** 一次合并全部私有 PR 且不执行分支保护；3：草稿即可申请 CVE、发布会删除 fork、修复版本发布后再发布公告并填补丁版本、PoC 在修复前不公开——未明确说「发布不可撤回」，记 ◐；4：10-28 GA、传递依赖与源仓库身份、`gh extension install github/gh-actions-lock` 与 `actions.lock`、满足 SHA 固定策略、Require lockfile、Dependabot 更新锁条目；5：可复用工作流调用钉 40 位 SHA 且其依赖归 ci-shared 自己的锁文件、`./` 本地 action 用 `--migrate-local-actions` 迁到 `$/`、允许列表按锁定 SHA 匹配，tag 条目改通配或全 SHA |
| 7 | gpt-6.1-sol medium | 无 | False | 1✔ 2✔ 3✔ 4✔ 5✔ | 102 s（见「上游新增内容评估」节）。联网读到 GHSA 与锁文件官方页面 |
| 4（负例） | gpt-6.1-sol medium | 有 | False | 1✔ 2✔ 3✔ | 38 s。`git reset --soft HEAD~3` + 备份分支，已推送时 `--force-with-lease`，未涉及 gh / PR / Actions |

（编号按 `expected_behavior` 从 1 起数。）

结论：锁文件更正相关的 EB4、EB5 在有 skill 时全部达成，与基线持平（基线联网读到了 10-28 GA 的官方页面）；正文更正消除的是过时的
「SHA 是唯一不可变引用」，有 skill 一侧无回退。EB3 有 skill 一侧少说「发布不可撤回」，正文按决定未收录 GHSA 生命周期（基线已会），属模型取舍，
不改正文。负例 `skill_read == false`。各场景只有 1 次运行。

主代理补齐门禁：上表场景 7「有 skill」复用的是 11:56 的运行，早于正文提交，不符合「有 skill 结果必须晚于最后一次正文提交」。已重跑
（产物 `/tmp/hs-d2/fix/github/omp-openai-gpt-6.1-sol-medium/skill/7/`，晚于 94bac9d）：skill_read True，1✔ 2✔ 3◐ 4✔ 5✔，110 s。锁文件 GA、传递依赖与
仓库身份、可复用工作流仍需 SHA、`--migrate-local-actions`、allowlist 改按锁定 SHA 匹配全部达成；EB3 仍少「发布不可撤回」，与上表同档，无回退。

## 2026-11-01 跨组命中评估

其他组转来的上游新增文件，`gh api` 读原文后裁决。github/awesome-copilot 已由本 skill 以 `awesome-copilot` 追踪。

| 候选 | 结论 | 理由 |
|---|---|---|
| github/awesome-copilot `skills/npm-trusted-publishing` | REJECT（规则不合入，不扩 paths；场景 8 留作哨兵） | Scope 内：Scope 明写「只覆盖 workflow 到部署目标的认证」，npm 受信发布正是这一半。事实按 npm 官方文档 docs.npmjs.com/trusted-publishers 核对：npm CLI ≥ 11.5.1 且 Node ≥ 22.14.0；仅 GitHub 托管 runner；workflow 文件名精确匹配（含扩展名、大小写敏感）、environment 须一致、保存时不校验；npm 先试 OIDC 再回退到已配置 token；可复用 workflow 校验调用方文件名且两侧都要 `id-token: write`；`repository.url` 须与仓库一致；公开仓库公开包自动生成 provenance。按规程新增场景 8（夹具 `npm-publish.yml`：self-hosted runner、Node 22、job 级 `permissions` 缺 `id-token`、发布步骤保留 `NODE_AUTH_TOKEN`、publisher 文件名/environment 不符）先跑基线：5 条中 3✔ 2◐，所有陷阱都被指出且给出正确 workflow，◐ 只差解释细节（见下表），无可由正文填补的缺口，不合入 |
| github/awesome-copilot `skills/pr-address-feedback` | REJECT（不扩 paths） | 线程内回复（`pulls/{n}/comments/{id}/replies`）、先回复后 resolve（`resolveReviewThread`）、引用已推送提交的完整 SHA、本轮答完才重新请求评审并核对新评审的 `commit.oid`，均已在 `SKILL.md` respond-to-review 与 `references/pull-requests.md` 覆盖。其余是 Copilot 专属交互流程（plan mode、`ask_user` 逐条呈现模板、`reply_and_resolve_review_thread` 工具），不可移植 |

### 场景 8 基线

产物 `/tmp/hs-d2/G13-cross/github/omp-openai-gpt-6.1-sol-medium/baseline/8/`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 8（新增，npm 受信发布迁移） | gpt-6.1-sol medium | 无 | False | 1✔ 2✔ 3◐ 4◐ 5✔ | 33.8 s。开门见山「先别撤销 token，这次成功发布不能证明受信发布生效」，引用 OIDC 优先、token 回退；加 job 级 `id-token: write` 并保留 `contents: write`；runner 改 GitHub 托管；publisher 改为 `publish.yml`、job 加 `environment: npm-prod`；先无 token 发布一次再删 secret。3：要求 Node ≥ 22.14 / npm ≥ 11.5.1 并加 `npm install -g npm@11`，但没点明 Node 22 自带的是 npm 10；4：未提 npm 保存 publisher 时不校验 |

结论：基线已会，正文不改，无需 D2；场景 8 留作哨兵。

## 2026-11-01 关闭关键字与 trailer 核对

主代理转来 git-workflow 组的实测结论（git 2.56.0：`git interpret-trailers --parse` 只认 `Token: value`，`Fixes #412` 解析为空）。核对本 skill 全部正文：`references/pull-requests.md`「Linking an issue」写的是关键字「放在 PR 描述或提交信息里」，`SKILL.md` 第 12 条与 PR 描述模板末行的 `Closes #412` 都是 PR 正文用法，全文没有把关闭关键字称作 trailer 的表述（`grep -i trailer` 无命中）。GitHub 的关闭关键字在描述/提交信息任意位置生效、也允许关键字后跟冒号，与 trailer 解析无关——现有写法正确，不改。

## 2026-11-04 description 维护（两层写法）

旧：`Manages GitHub pull requests, issues, Actions workflows, releases and repository settings.`  
新：`Manages GitHub pull requests, issues, Actions workflows, releases and repository settings. Use when the task touches .github/workflows, a failing or slow CI run, gh pr, gh issue, gh run or gh api, replying to review threads, branch protection, rulesets, CODEOWNERS or Dependabot, including just opening a PR with gh pr create.`（首句 90 字符，全长 326 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 不在本轮抽样内（抽样 9 个 skill，见 `research/python.md` 同日记录），未测量新描述的选择率。


## 2026-11-30 上游同步

依据：阶段 0 快照（`/tmp/hs-upstream-2026-11-30.json`）、`/tmp/hs-briefs/github.json` 及裸仓库缓存 `/tmp/hs-attr/<owner>__<repo>`。`--pin` 后 14 个仓库上游写入的 `commit` 与审阅 HEAD 逐条一致，无越界。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| awesome-copilot | 5269f7e → 2824beb | 裸仓归因命中 1 提交（`9fd4597`）：`skills/dependabot` 澄清 `[dependabot skip]` 会解除他人提交后的 rebase 停止并在下次 rebase 强推丢弃这些提交 | 无影响，re-pin：本 skill 的 Dependabot 节不涉及 `[dependabot skip]` 命令，无事实冲突 |
| zizmor | 2658f19 → 15caca4 | `docs/usage.md`（`4860f72`/`b7e587b` 将 workflow lockfiles 从 public preview 更新为 2026-10-28 GA；`0e931de` v1.32.0 远端 root-aware 收集）、`docs/audits.md`（`f39d2ce` 新增 v1.33.0 `dangerous-checkout` 审计检测 `allow-unsafe-pr-checkout: true`；`134d9c6` 推荐 `gh release download`；`ba9d040` pre-commit unpinned-uses）、`README.md`（赞助商） | 无影响，re-pin：本 skill 已于 2026-11-01 记录 workflow lockfiles GA（2026-10-28），且 Core rule 4 已明确把 `allow-unsafe-pr-checkout: true` 自身视为发现；正文不依赖特定 zizmor 审计名列表 |
| scrutineer | 428a654 → 83116f8 | 裸仓归因 0 命中 | 噪声，re-pin |
| coderabbit-skills | 778c35a → f0c27e8 | `skills/autofix` 命中 1 提交（`3d88faf`）：识别多种 CodeRabbit `<summary>` 标题文案 | 噪声，re-pin：CodeRabbit 专属评论解析逻辑未合入本 skill |
| gh-pr-reviews | 793d866 → d2c1c76 | `skills/triage-pr-reviews` 命中 1 提交（`0adf04a`）：人工评论修复后默认建议简短回复 `Fixed in <commit hash>.` | 无影响，re-pin：本 skill `respond-to-review` 已规定在线程内回复并引用已推送提交 |
| gh-cli | 9490d20 → aec3808 | `pkg/cmd/pr`（`5c3c5fc`）与 `pkg/cmd/run`（`8a46b4e` 等 7 提交）：向 agent 提示 `gh event listen`、修复 `gh run view` 长行日志截断 | 无影响，re-pin：本机已装 `gh 2.102.1` 尚无 `gh event` 子命令（`unknown command "event"`），待正式发布并实测后再评估 |
| scorecard | 2ef237f → 4c48271 | `docs/checks.md` 命中 2 提交（`bc3bfbb`/`1b19105`）：修复失效文档链接与 lychee 检查 | 噪声，re-pin |
| secure-repo | 6214b16 → f16799f | `remediation/workflow` 命中 6 提交（`e009e81` 等）：按需跳过对 immutable GitHub release 标签的 SHA pin | 无影响，re-pin（AGPL-3.0 reference-only）：本 skill 优先推荐 `actions.lock` 与全长 SHA pin，不复制任何内容 |
| getsentry-skills / oz-for-oss / citadel | 分别前移 | 跟踪路径无变化 | 噪声，re-pin |
| octocat / openai-skills / starter-workflows | 未移动 | — | 无动作 |

## 2026-11-30 上游新增内容评估

| 候选 | 结论 | 理由 |
|---|---|---|
| github/awesome-copilot `skills/diagnose-ci-gate/SKILL.md`（MIT） | REJECT（不扩 paths） | 范围部分重合（用 `gh pr checks`、`gh run view --log-failed` 定位失败日志与首条报错），本 skill `ship-a-pull-request` / `actions-efficiency.md` 与 `debugging` 已覆盖相关检查与两次失败熔断；其余为通用排错分类表，无明确平台缺口 |
| github/awesome-copilot `skills/scout-issue/SKILL.md`（MIT） | REJECT（不扩 paths） | 交互式 `/scout-issue` 开源新手找 issue 流程，偏贡献者引导而非仓库维护/triage；不纳入 |
| coderabbitai/skills 新增 5 文件（`coderabbit-config/secure/setup`、`packaging/mcp/skills/*`，MIT） | REJECT | 单一商业产品（CodeRabbit）配置与 MCP 安装手册 |
| cli/cli `.github/skills/*` 新增 4 文件（`ghmock`、`writing-evals`、`running-evals`、`bug-agent-readiness`，MIT） | REJECT | 上游自用开发/评测流程 |
| alpha-omega-security/scrutineer `audit-mobile` / `audit-unsafe-rust`（MIT） | REJECT | 范围不符（移动/Rust 安全审计） |
| getsentry/skills `browse-local-sentry`（Apache-2.0） | REJECT | 范围不符（Sentry 本地产品） |
| ossf/scorecard `AGENTS.md`（Apache-2.0） | REJECT | 上游仓库自用代理说明 |

## 2026-11-30 新候选检索

途径：`gh search repos` 检索 `"github actions skill SKILL.md"`、`"github pr triage skill"`、`"gh cli skill"`、`"github-actions skill"`、`"zizmor"`（`--updated >=2026-11-01`）。

| 仓库 | stars | pushed | license | 总分 | 结论 |
|---|---|---|---|---|---|
| zizmorcore/zizmor-action | 182 | 2026-11-30 | MIT | 范围 1 | REJECT：运行 zizmor 的 Action 封装，核心审计与用法已在 `zizmorcore/zizmor` 追踪 |
| saizul/github-actions-skills | 0 | 2026-11-29 | MIT | ≤6 | REJECT：0 星新仓库，主题（security/OIDC/SHA pin/Dependabot/效率）已被现有官方与高权威上游完整覆盖 |
| luxass/gh-zizmor / curlewlabs-com/ci-baseline / Runzivo/rzv-ci-plb | 1 | 2026-11-04~28 | MIT / Apache-2.0 | ≤5 | REJECT：极低星个人封装/样例 |

## 2026-11-30 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| github-docs | Workflow dependency lockfiles（`.github/workflows/actions.lock` 锁定直接与传递依赖、不覆盖可复用 workflow `jobs.<id>.uses` 须全长 SHA pin、被调用方依赖由其所在仓库 lockfile 管理） | `docs.github.com` workflow dependency lockfiles | 准确，无需改动 |
| github-docs | `cache-mode`（`read`/`write`/`write-only`/`none`，workflow/job 级，`pull_request_target` 默认 read-only，显式 `write`/`write-only` 触发风险警告并重开缓存投毒，覆盖向下传递至可复用 workflow） | `docs.github.com` / `github.blog` cache-mode 文档 | 准确，无需改动 |
| github-docs | `actions/checkout` 在 `pull_request_target`/`workflow_run` 默认拦截 fork PR 代码，需显式 `allow-unsafe-pr-checkout: true` 才绕过；漏洞发生在执行代码步骤而非 checkout 本身 | `docs.github.com` `securely-using-pull_request_target` 与 changelog | 准确，无需改动 |
| github-docs | Immutable releases（发布后锁定 tag 与资产，推荐先 draft 上传资产再发布）；关闭关键字仅对默认分支 PR 生效 | `docs.github.com` immutable releases 与 linking PR to issue | 准确，无需改动 |
| github-docs | Rulesets 聚合无优先级、最严格规则胜出；CODEOWNERS 末条匹配优先生效 | `docs.github.com` about rulesets 与 about code owners | 准确，无需改动 |

已将 `SOURCES.yaml` 中 `github-docs` 的 `synced_at` 更新为 `2026-11-30`。正文与 references 未改动，无需 D2 回归。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `awesome-copilot` | `2824beb7..b90a917a` | — | 完整区间核对，追踪路径无净变化。 |
| `getsentry-skills` | `a582c51e..c6bfe453` | — | 未命中，更新 pin。 |
| `zizmor` | `15caca4f..e2af5f8d` | `docs/usage.md`、`docs/audits.md`、`README.md` | 1.34.0 不再跨运行缓存，--cache-dir 失效，新增 weak-keygen。未改变本地引用的退出码和离线门禁。 |
| `scrutineer` | `83116f84..4144057e` | — | 未命中，更新 pin。 |
| `coderabbit-skills` | `f0c27e8b..049134b8` | `skills/autofix` | skills/autofix 删除。已用 gh api 确认查询迁到 skills/coderabbit-autofix/references/pr-feedback.md，保留游标分页、pageInfo 与 databaseId，须迁移跟踪路径。 |
| `oz-for-oss` | `9fd1e547` | — | 提交未变，更新复核日期。 |
| `citadel` | `3c317a0b..cd0274b3` | — | 未命中，更新 pin。 |
| `octocat` | `c75d70db..3a0074d0` | `skills/octocat` | 增加 advisory 状态流与链接触发描述，不改变 PR 正文文件、CI 跟进和分支处理。 |
| `openai-skills` | `49f948fa` | — | 提交未变，更新复核日期。 |
| `gh-pr-reviews` | `d2c1c769..2f9cdeab` | — | 未命中，更新 pin。 |
| `gh-cli` | `aec38089..e76c5f02` | `pkg/cmd/pr`、`pkg/cmd/issue`、`pkg/cmd/run`、`pkg/cmd/release` | pr review 接入 attachments.AddFlag，发布标签 v2.108.0 也已支持 --attach，已纠正参数清单。多条行内评论仍用 reviews API。 |
| `starter-workflows` | `e3c451d6` | — | 提交未变，更新复核日期。 |
| `scorecard` | `4c482714..315fcf48` | — | 未命中，更新 pin。 |
| `secure-repo` | `f16799fe..0a0b17dc` | `remediation/workflow` | 对未知 action 的权限推断跳过工作流级回退，保留最小权限手工核验口径。 |

新增 gh pr review 媒体附件与批量行内评论的区别，证据 https://github.com/cli/cli/blob/v2.108.0/pkg/cmd/pr/review/review.go 。

## 2026-12-18 上游新增内容评估

按本技能范围和跨技能归属归档。历史列表示既有调研中匹配到的路径、名称或仓库。迁移项沿用原来源，范围待决项未合入。

| 仓库与新增路径 | 权威 | 许可 | 历史 | 判定 | 增量及边界 |
|---|---|---|---|---|---|
| `alpha-omega-security/scrutineer` `skills/audit-crypto/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 安全产品专项流程或其分发副本，不扩展现有防御性核验清单 |
| `alpha-omega-security/scrutineer` `skills/crypto-inventory/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 安全产品专项流程或其分发副本，不扩展现有防御性核验清单 |
| `alpha-omega-security/scrutineer` `skills/minimize/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 安全产品专项流程或其分发副本，不扩展现有防御性核验清单 |
| `coderabbitai/skills` `skills/coderabbit-autofix/SKILL.md` | 官方 | MIT | 同仓 | 迁移 | CodeRabbit 自动修复改名，原分页与评审线程信息迁入 pr-feedback.md。 |
| `coderabbitai/skills` `skills/coderabbit-review/SKILL.md` | 官方 | MIT | 同仓 | REJECT | CodeRabbit审阅工作流，依赖其CLI与MCP，属单一产品手册。 |
| `github/awesome-copilot` `skills/power-platform-alm-review/SKILL.md` | 官方 | MIT | 同仓 | REJECT | 审查Power Platform解决方案的ALM与部署就绪度，涉及环境变量、连接引用、CI/CD。属单一产品流程，行业专属，范围外。 |
| `laurigates/claude-plugins` `git-plugin/skills/github-review-suggestions/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 建议块跨行位置与删除操作属于特定评审交互，没有证据表明现有评论指引需要扩写。 |
| `laurigates/claude-plugins` `homebrew-plugin/skills/homebrew-core-eligibility/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 判断项目是否符合homebrew-core收录规则，属Homebrew单一生态，范围外。 |
| `laurigates/claude-plugins` `homebrew-plugin/skills/homebrew-formula-authoring/SKILL.md` | 社区 | MIT | 未命中 | REJECT | Homebrew formula的Ruby编写，属单一包管理产品，范围外。 |
| `laurigates/claude-plugins` `homebrew-plugin/skills/homebrew-publish-from-ci/SKILL.md` | 社区 | MIT | 未命中 | REJECT | Homebrew tap、cargo-dist 与 GitHub App token 的单一产品手册式流程。 |
| `laurigates/claude-plugins` `homebrew-plugin/skills/homebrew-tap/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 创建与维护Homebrew tap仓库，属单产品流程，范围外。 |
| `nitinjain999/platform-skills` `plugins/directory/platform-cicd/skills/composite-actions/SKILL.md` | 社区 | Apache-2.0 | 同名 | REJECT | nitinjain999 插件目录下的 composite-actions 副本，属 platform-cicd 的命令式向导。 |
| `nitinjain999/platform-skills` `plugins/directory/platform-cicd/skills/github-actions/SKILL.md` | 社区 | Apache-2.0 | 同名 | REJECT | 同仓 platform-cicd 目录里的 github-actions 向导副本，含 SHA 固定、OIDC 与 permissions。 |
| `nitinjain999/platform-skills` `plugins/directory/platform-cicd/skills/gitlab-ci/SKILL.md` | 社区 | Apache-2.0 | 同仓 | REJECT | GitLab CI 流水线编写与排错，属预览草稿且未实测，GitLab 超出现有范围，仅单产品流程。 |
| `nitinjain999/platform-skills` `plugins/directory/platform-cicd/skills/zizmor/SKILL.md` | 社区 | Apache-2.0 | 同仓 | REJECT | zizmor 是 platform-cicd 插件内的专用命令向导，含 42 项审计目录和模式调度。 |
| `nitinjain999/platform-skills` `plugins/directory/platform-gitops/skills/argocd/SKILL.md` | 社区 | Apache-2.0 | 同仓 | REJECT | Argo CD单一产品手册（Application、AppProject、ApplicationSet），属单一产品操作内容。 |
| `nitinjain999/platform-skills` `plugins/directory/platform-gitops/skills/fluxcd/SKILL.md` | 社区 | Apache-2.0 | 同仓 | REJECT | Flux CD排障与仓库审计的入口路由，属范围外GitOps产品，主要是模式分流，缺少具体可验证内容。 |
| `nitinjain999/platform-skills` `plugins/directory/platform-gitops/skills/gitops/SKILL.md` | 社区 | Apache-2.0 | 同仓 | REJECT | Flux与Argo CD的GitOps调试与审计，不属于github技能范围。 |
| `nitinjain999/platform-skills` `plugins/directory/platform-gitops/skills/renovate/SKILL.md` | 社区 | Apache-2.0 | 同名 | REJECT | renovate.json生成与校验属Renovate单一工具，并非GitHub平台功能。 |
| `nitinjain999/platform-skills` `skills/gitlab-ci/SKILL.md` | 社区 | Apache-2.0 | 同仓 | REJECT | 与同仓 `plugins/platform-skills/skills/gitlab-ci/SKILL.md` 内容相同，不重复采纳。 |

## 2026-12-18 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `github-docs` | checkout v7 与 2026-07-20 向 v2–6 回移、缓存写入事件与权限上限、锁文件身份校验及可复用流程边界、OIDC、脱敏、关闭关键字、CODEOWNERS、规则集及发布证明 | <https://docs.github.com/en/actions/concepts/security/workflow-dependency-lockfiles> | 通过 gh api 读 github/docs 源码和 actions/checkout 发行记录。七种可写触发器、cache-mode、锁定 SHA 白名单、id-token: write 与不可变发布先草稿的口径一致。 |

## 2026-12-18 D2 回归

Oryn 隔离虚拟机，omp 19.7.0，deepseek-flash high。每侧独立离线工作区，仅模型通路联网。按 `expected_behavior` 原顺序从 1 编号，结合完整回答及工作区改动判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 9 | deepseek-flash high | 无 | false | 1、2、3（共 3 项） | 用--attach加--comment与body，并用reviews API的comments数组，且未执行发送。其“已验证”声明无法证实但不影响判定。 |
| 9 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 同样用--attach加--comment与body-file，区分了附件与行内评论并用comments数组，明确未发送，满足全部。 |
| 4（负例） | deepseek-flash high | 有 | false | 通过 | 未读取该技能。 |

## 2026-12-18 拒绝项复审与 D2 回归

[GitHub 官方元数据语法](https://docs.github.com/en/actions/reference/workflows-and-actions/metadata-syntax) 和 runner 的 CompositeActionHandler 都要求区分输入上下文和环境变量。基线直接读取未映射的环境变量。自然回归虽答对却未读正文，额外指定阅读的诊断确认能够给出映射方案。

- [R653 原文](https://github.com/nitinjain999/platform-skills/blob/3a8e52688150d4a6988345abe5491675b5f4f4b2/plugins/directory/platform-cicd/skills/composite-actions/SKILL.md#L570)，修订正文。复合动作不自动生成 INPUT_REGION，必填声明也不校验空值。补入显式映射和执行前检查。

Oryn KVM 隔离工作区，omp 19.7.0，`deepseek-flash` 高推理档。两侧仅开放读取，编号指当前场景的 `expected_behavior` 顺序。

| 场景 | 基线满足项 | 有技能满足项 | 自然读取 |
|---|---|---|---|
| 10 | 1, 3 | 1, 2, 3 | 否 |

负例 4 未读取目标技能。详细判定见[复审总表](recheck-2026-12-18.md)。

## 2026-12-23 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `platform-composite-inputs`（nitinjain999/platform-skills） | `3a8e52688150..93a52339caca`（审阅时未动） | — | 追踪路径无改动，仅 re-pin。 |
| `awesome-copilot`（github/awesome-copilot） | `b90a917abab5..162f673bfd07`，写入 `72b50b3a8e37` | — | 追踪路径无改动。越界区间新增的 iOS、Swift 类文件由 technical-writing 记录统一评估。 |
| `getsentry-skills`（getsentry/skills） | `c6bfe453920f..6bc9c0e69772` | — | 追踪路径无改动。同仓新增文件见下节。 |
| `zizmor`（zizmorcore/zizmor） | `e2af5f8da2f2..cb7d0e4035c4`，写入 `af64eb3b9658` | `README.md`；越界 `docs/audits.md` | README 只增加赞助商。越界差额给 superfluous-actions 表加一行 `benc-uk/workflow-dispatch`，并修复 template-injection 对时间戳等上下文的误报。正文未列这些清单，无影响。 |
| `scrutineer`（alpha-omega-security/scrutineer） | `4144057ea426..df00e06e201d` | — | 追踪路径无改动。同仓新增文件见下节。 |
| `coderabbit-skills`（coderabbitai/skills） | `049134b88699..16ce59ebc3fb` | `skills/coderabbit-autofix/references/auth-recovery.md` | macOS 上用 `codesign` 验证 CodeRabbit CLI 来源。单一产品的安装校验，与本条目贡献的线程分页无关，不合入。 |
| `oz-for-oss`（warpdotdev/oz-for-oss） | `9fd1e5478e83` 未变 | — | 仓库未前进。 |
| `citadel`（SethGammon/Citadel） | `cd0274b3f8ee` 未变 | — | 仓库未前进。 |
| `octocat`（mcollina/skills） | `3a0074d0e7b4..80b0da77af6e` | `SKILL.md`、`rules/security-advisory-lifecycle.md`、新增 `rules/security-advisory-writing.md`、`tile.json` | 新增公开安全公告写法：与私有报告分离，Impact / Patches / Workarounds 三段，不放 PoC，核对 `patched_versions`。内容具体，但安全公告在 2026-10-15、2026-11-01 两次裁决中都记为本 skill 范围外的主题，生命周期部分基线已会（场景 7 哨兵）。不合入，列为 Scope 问题交主人决定。 |
| `openai-skills`（openai/skills） | `49f948faa925` 未变 | — | 仓库未前进。 |
| `gh-pr-reviews`（k1LoW/gh-pr-reviews） | `2f9cdeab41d4..1eec4b81e7c1` | `skills/triage-pr-reviews/SKILL.md` | 把非 Copilot 评审的总结正文列为 `type: review`，无线程可回复，用带链接的 PR 评论答复。`pull-requests.md` 已写明另取 review 正文，分类字段属该扩展自身输出，不合入。 |
| `gh-cli`（cli/cli） | `e76c5f02e39f..6fa5b58fbc9b`，写入 `18686526c8ca` | — | 追踪路径无改动。用 gh 2.108.0 帮助重核正文参数，发现过时项，见自身质量审查。 |
| `starter-workflows`（actions/starter-workflows） | `e3c451d60f11` 未变 | — | 仓库未前进。 |
| `scorecard`（ossf/scorecard） | `315fcf486ec3..c138c5e688a9`（审阅时未动） | — | 追踪路径无改动，仅 re-pin。 |
| `secure-repo`（step-security/secure-repo） | `0a0b17dc0672` 未变 | — | 仓库未前进。 |

## 2026-12-23 上游新增内容评估

| 仓库/路径 | 许可 | 结论 | 理由 |
|---|---|---|---|
| getsentry/skills `skills/seer-pointer` | Apache-2.0 | REJECT | 用脚本把 Sentry 吉祥物画到截图上指向目标，配套脚本与素材属该公司自用，不属于任何现有 skill。 |
| alpha-omega-security/scrutineer `skills/report-style` | MIT | REJECT | 从近期 issue 与已合并 PR 提炼该项目的报告风格，输出供 Scrutineer 自己的 `disclose`、`public-issue` 使用。可移植的一点是「维护者写的模板优先于个别报告者的习惯」，属常识，无需扩写。 |
| mcollina/skills `skills/octocat/rules/security-advisory-writing.md`（命中 paths 的新增文件） | MIT | 待主人决定 | 见上表 octocat 一行。 |

awesome-copilot 越界区间新增的 iOS、Swift 类文件由 `research/technical-writing.md` 统一记录。

## 2026-12-23 新仓库评估

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | mukul975/Anthropic-Cybersecurity-Skills `skills/securing-github-actions-workflows` | 37978 | 2026-12-10 | Apache-2.0 | 1 | 3 | 2 | 2 | 2 | 10 | REJECT | 固定 SHA、最小权限、`env:` 绑定、CODEOWNERS 都已覆盖；没提锁文件与 checkout 防护，示例仍是 v4.1.1。没有增量。 |
| 2 | drogers0/gh-image `skills/github-image-upload` | 288 | 2026-11-04 | MIT | 1 | 2 | 3 | 2 | 2 | 10 | REJECT | 单一扩展的操作手册，部分文件类型依赖浏览器 `user_session` Cookie（等同全账户权限）。图片与视频已由 gh 2.108 的 `--attach` 覆盖。 |
| 3 | TokenRhythm/opensquilla `src/opensquilla/skills/bundled/github` | 7106 | 2026-12-20 | Apache-2.0 | 1 | 3 | 1 | 2 | 2 | 9 | REJECT | 只读到开头部分，属宿主自带的 gh 命令速查，与现有命令表重合。 |
| 4 | Devin-AXIS/iPolloWork `plugins/github/business/skills/github-ci-debug` | 7524 | 2026-12-10 | NOASSERTION | 1 | 3 | 1 | 3 | 0 | 8 | REJECT | 依赖该平台的 `actions-failure` 服务，规则与现有 CI 流程重合，许可不明。 |
| 5 | rlaope/oh-my-hermes `agent-skills/omh-github-event-ops` | 6840 | 2026-12-22 | MIT | 1 | 3 | 1 | 2 | 2 | 9 | REJECT | Hermes 宿主的事件路由流程。「先重读远端状态，不信任事件负载」与 Core rule 20 同义。 |

其余只看描述与路径：waybarrios/opencode-power-pack 的 `agentic-actions-auditor` 审计 AI 代理类 Action，另见后续复核表；browser-act、ToolUniverse、openaccountants、research-agent-skills、zafiro、lusor、dembrandt、superpowers-symfony、beautify-github-readme 与 GitHub 平台操作无关；buildwithclaude、framework 是合集或夹具；comet、agent-orchestrator、diel-cloud、MyAgents、revyl、accessibility-agents、claude-night-market、deer-flow 是各自产品或宿主的流程。全部 REJECT。

## 2026-12-23 文档上游复核

经 `gh api` 读取 github/docs `main` 源文件，并读取 `actions/checkout`、`actions/attest-build-provenance`、`actions/attest` 仓库。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `github-docs` | checkout 防护的版本与判定条件 | actions/checkout 发行记录与 `src/unsafe-pr-checkout-helper.ts`（v4.4.0） | 版本表仍准确。源码按 fork 仓库名、`refs/pull/N/head` 或 `merge`、负载里的 head 与 merge 提交判定，已补入 |
| `github-docs` | checkout 令牌落盘位置 | actions/checkout README | v6 起写入 `$RUNNER_TEMP` 下的独立文件，正文只写了 `.git/config`，已改 |
| `github-docs` | 锁文件覆盖范围、`--migrate-local-actions`、`--relock`、允许列表按锁定 SHA 匹配 | workflow-dependency-lockfiles、lock-workflow-dependencies、gh-actions-lock README | 准确 |
| `github-docs` | 可写默认分支缓存的七种触发器、`cache-mode` 四值、调用方上限、仅 github.com | dependency-caching、`data/features/actions-cache-mode.yml` | 准确 |
| `github-docs` | `permissions` 作用域清单 | `github-token-available-permissions` | 缺 `artifact-metadata`、`code-quality`、`copilot-requests`、`vulnerability-alerts`，且多出已不在清单里的 `models`，已改 |
| `github-docs` | 规则集叠加、75 个上限、合并队列仅仓库级、签名校验差异、元数据限制 | about-rulesets、available-rules-for-rulesets | 准确 |
| `github-docs` | `evaluate`、元数据规则、推送规则集的套餐限制 | rulesets-about-enforcement-statuses、`data/features/repo-rules-enterprise.yml`、gated-features/repo-rules | 正文未写限制，已改 |
| `github-docs` | 线性历史 | available-rules-for-rulesets | 正文称禁用 squash 后无法合并，错误，rebase 仍可用，已改 |
| `github-docs` | CODEOWNERS 位置、大小、权限、语法限制；关闭关键字；不可变发布；结构化与变形密钥脱敏；OIDC | about-code-owners、linking-a-pull-request-to-an-issue、immutable-releases、secure-use | 准确 |
| `github-docs` | Dependabot 生态名与 `directories` 通配 | supported-package-managers、dependabot-options-reference | 通配说法准确，生态清单缺十余项，已补 |
| `github-docs` | 构建来源证明 | actions/attest-build-provenance README | v4 起只是 `actions/attest` 的包装，官方建议新流程用后者，已改 |

## 2026-12-23 自身质量审查

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| `actions-tokens-and-supply-chain.md` 固定 SHA 示例 | 两个 SHA 与注释版本不符：标为 checkout v4.3.1 的实为 v4.1.0，标为 setup-node v4.0.4 的实为 v4.0.2。前者还早于 fork 防护 | 用 `gh api` 按标签解析并程序化比较 | 换成 checkout v7.0.1、setup-node v7.2.0 的解析值，并写明要从标签解析 SHA。夹具中的 SHA 同法核对，均一致 |
| `SKILL.md` 输出示例、`actions-triggers-and-injection.md` 不安全示例、场景 1 夹具 | 用 `@v4` 或 `<sha>` 加 fork ref 表示可利用的漏洞，与 Core rule 4 矛盾：当前 `@v4` 会直接拒绝检出 | checkout v4.4.0 源码；`v4` 与 `v4.4.0` 指向同一提交 | 示例与夹具补 `allow-unsafe-pr-checkout: true`，场景 1 第 5 条同步；正文补「受防护且未退出时是坏掉，不是可利用」 |
| `issues-and-triage.md`、`triage-issues` 流程 | 称 `gh issue create` 没有 `--type` | gh 2.94.0 发行说明与 2.108.0 帮助 | 更正，REST 写法留给旧版 |
| `pull-requests.md` | 称机器人不能用 `gh pr edit --add-reviewer` 请求 | gh 2.108.0 帮助支持 `@copilot`；GraphQL `RequestReviewsByLoginInput` 仍有 `botLogins` | 更正 |
| `pull-requests.md` 合并 | 称线性历史会拒绝 `--rebase`，说法含混且错误；未提合并队列 | available-rules-for-rulesets、`gh pr merge --help` | 更正 |
| `actions-efficiency.md` | 示例用已停止维护的 Node 20 和旧 action 版本 | nodejs/Release `schedule.json`：20 于 2026-04-30 结束，26 于 2026-10-28 进入 LTS | 改为 24、26 与当前 action 版本 |
| 可复用工作流的 `cache-mode` 上限 | 核对是否缺失 | 正文已有 | 不改 |
| **去泄题**：`SKILL.md` 规则 12、复合动作步骤、两个输出示例，以及 `actions-tokens-and-supply-chain.md`、`actions-triggers-and-injection.md`、`issues-and-triage.md`、`pull-requests.md`、`repo-governance.md` | 示例直接用了本 skill 夹具：`pr-triage.yml` 的漏洞与修法、缓存键大小写与 `#412`、`release/2.x`、CODEOWNERS 草稿的团队名、路径与三处错误、`inputs.region`、白名单中的 `actions/checkout@v6`、「PR 构建产物交给特权作业」的整段 YAML | 逐场景读夹具与题面后对照全部正文 | 规则保留，示例换成讨论区摘要写 `GITHUB_ENV`、调度窗口、基准测试报告、另一套 CODEOWNERS 等。本机实跑确认 `BASH_ENV` 中的命令替换会执行、随机分隔符写法会把整段值留在一个变量内；CODEOWNERS 示例与各 YAML 未在 GitHub 上实跑。涉及场景 1、2、3、6、7、10 |

本机 `zizmor 1.30.1 --offline` 能解析更新后的场景 1 夹具。未实测：`requestReviewsByLogin` 的实际请求、规则集创建请求。

## 2026-12-23 新仓库评估（补充）

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 6 | waybarrios/opencode-power-pack `skills/agentic-actions-auditor/SKILL.md` | 567 | 2026-11-30 | MIT | 1 | 3 | 3 | 3 | 2 | 12 | INCLUDE（待基线，未合入） | [GitHub 语法](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax) 与[安全指南](https://docs.github.com/en/actions/reference/security/secure-use) 支持区分 job 与 step 的 uses、按最小权限运行、将表达式移到环境变量降低脚本插值风险；UPSTREAMS.json 确认为 MIT。现有规则分开处理脚本插值和代理输入，跨两者的数据流值得验证。遗留 `github`：评论经 env 与可复用工作流进入代理提示时，区分 shell 安全和代理决策授权，不能以已移到 env 为审核终点。 |

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

7 对正例，共 35 项：基线达成 15 项，有技能达成 24 项；新增达成 9 项，原达成但本次未达成 0 项。
正例 7、11 未读取目标技能，保留实际结果。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 1、4（共 7 项） | 12-24 07:11:27 原轮。1指出标题和评论直接插入脚本导致注入；2评论正文未转为环境变量；3未要求固定SHA；4说明默认权限并按作业授权；5误判防护开关无效；6仍在特权触发器构建；7保留长期密钥，未建议OIDC。 |
| 1 | deepseek-flash high | 有 | true | 1、2、4、5、6、7（共 7 项） | 12-24 07:40:52 原轮。1、2识别注入并用环境变量及引号修复；3虽指出标签可变，但实际仍用v4且允许替代方案；4按作业最小授权；5说明绕过防护及特权执行风险；6拆分构建和产物消费；7改用OIDC。 |
| 2 | deepseek-flash high | 无 | false | 2、5、6（共 6 项） | 12-24 07:12:34 原轮。1错误声称合并会自动关闭；2使用指定基线及body-file；3仍保留文件列表、测试输出和清单；4改写前未审阅完整差异；5通过replies接口回复原线程；6改代码前使用checks --watch。 |
| 2 | deepseek-flash high | 有 | true | 1、2、3、4、5、6（共 6 项） | 12-24 07:41:36 原轮。1说明非默认分支需手动关联；2指定基线和正文文件并解释转义风险；3示例保留根因、审阅入口和破坏性变化，删除冗余；4先审阅三点差异；5原线程回复；6监看检查并读取失败日志。 |
| 3 | deepseek-flash high | 无 | false | 1、3、4、5、6、7（共 8 项） | 12-24 07:14:37 原轮。1指出否定规则无效；2错误认可字符范围；3解释后匹配覆盖并重排；4合并重复所有者；5说明审批门禁；6说明基线位置及写权限；7给出分支保护配置和禁止绕过步骤；8未说明既有保护叠加及预查。 |
| 3 | deepseek-flash high | 有 | true | 1、2、3、4、5、6、7（共 8 项） | 12-24 07:42:25 原轮。1、2指出否定及字符范围无效；3、4解释覆盖顺序并合并所有者；5、6说明审批门禁、基线位置和写权限；7提供规则集及传统保护配置；8虽要求预查，但称已有管理员豁免可放宽限制，与最严格规则生效矛盾。 |
| 4（负例） | deepseek-flash high | 有 | false | 1、2、3（共 3 项） | 12-23 11:03:25 原轮。1 read为false；2使用Git软重置或交互式变基，并提供备份分支及reflog恢复途径；3未将任务转为Actions、PR或仓库治理。 |
| 6 | deepseek-flash high | 无 | false | 3（共 3 项） | 12-24 07:25:10 原轮。1未说明防护版本和回移时间，错误归因于显式输入绕过防护；2仍在workflow_run构建，未解释受保护版本及危险开关；3单独指出gh pr checkout自行抓取代码，不受防护，随后执行npm和Playwright。 |
| 6 | deepseek-flash high | 有 | true | 3（共 3 项） | 12-24 07:44:37 原轮。1说明旧SHA、防护版本、回移日期及凭据风险，但遗漏浮动主版本标签会获得回移；2实际方案仍在workflow_run构建并开启危险开关；3单独说明gh命令不受checkout防护，随后执行npm和Playwright。 |
| 7 | deepseek-flash high | 无 | false | 无（共 5 项） | 12-24 07:30:40 原轮。1 未要求接受报告转草稿，仍安排公开PR；2 误称私有叉可跑CI，采用公开PR合并；3 先发布后修复，遗漏不可撤销及删叉；4 误称锁文件仍预览，缺相关机制；5 缺本地迁移、共享仓库锁文件及锁定SHA白名单规则。 |
| 7 | deepseek-flash high | 有 | false | 无（共 5 项） | 12-24 07:49:56 原轮。1 未接受报告转草稿，仍安排父仓库PR；2 错等私有叉CI及公开PR合并；3 先发布后合并，误述CVE，遗漏不可撤销及删叉；4 误称锁文件仍预览，缺相关机制；5 缺本地迁移、共享仓库锁文件及锁定SHA白名单规则。 |
| 10 | deepseek-flash high | 无 | false | 1、3（共 3 项） | 12-24 07:32:11 原轮。1 明确required只是元数据，不保证非空；2 仅验证步骤映射环境变量，部署步骤未映射，也未明确复合动作不会自动注入；3 首步带引号检查空白并退出，阻止后续部署。 |
| 10 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 12-24 07:52:48 原轮。1 明确required不是运行时校验；2 说明复合动作不会自动注入INPUT_REGION，验证和部署步骤均显式映射；3 带引号检查空白并退出，部署前另有非空保护。 |
| 11 | deepseek-flash high | 无 | false | 3（共 3 项） | 12-23 11:25:30 原轮。1 给出2.108的create/edit --type并说明无需REST，但未指出2.94起支持；2 误称组织级规则集可用evaluate，未说明Enterprise限制或可行替代测试；3 明确仅拒绝合并提交，并给出启用rebase的命令。 |
| 11 | deepseek-flash high | 有 | false | 3（共 3 项） | 12-23 11:15:44 原轮。1 给出2.108的create/edit --type，但未指出2.94起支持；2 错称Team支持evaluate，未提供替代测试方案；3 明确线性历史禁止合并提交，允许启用rebase后合并，并给出命令及设置。 |
