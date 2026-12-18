# security-review 调研记录

> 模板：`templates/research.md`。流程见 `docs/workflow.md`，评分量表见 `docs/skill-standard.md` 第 9 节。

## 调研日期与检索途径

- 调研日期：2026-09-11
- 复核日期：2026-09-11
- 检索途径：
  - `web_search`：`security audit agent skill SKILL.md github threat model semgrep 2026`
  - 路线图波次 7 种子（`docs/roadmap.md`）
  - `gh api repos/<o>/<r>/git/trees/<ref>?recursive=1` 逐仓库列目录，按 `security|threat|vuln|secret|semgrep` 过滤
  - 领域官方组织仓库：`getsentry/`、`cloudflare/`、`github/`、`openai/`、`trailofbits/`、`semgrep/`、`OWASP/`、`anthropics/`
- GitHub API 核对方式：`gh api repos/<owner>/<repo> --jq '{stars:.stargazers_count, pushed:.pushed_at, license:.license.spdx_id}'`，
  许可一律再用 `gh api repos/<o>/<r>/contents/<LICENSE 路径> -H "Accept: application/vnd.github.raw"` 实读正文。

### 许可实读结论（本波次最重要的一节）

`license.spdx_id` 与实际适用许可有三处不一致，全部靠实读目录内 LICENSE 才发现：

| 上游 | API 的 `spdx_id` | 实读结论 | 影响 |
|---|---|---|---|
| getsentry/skills（仓库根） | `Apache-2.0` | 仓库根确是 Apache-2.0，但 **`skills/security-review/LICENSE` 另行声明**「reference material … derived from the OWASP Cheat Sheet Series … licensed under CC BY-SA 4.0」 | 该目录按 **CC-BY-SA-4.0** 处理：只取结构与清单语义，逐句自己重写，不复制任何段落或表格 |
| openai/skills | `null`（路线图据此写「无许可 → NONE」） | `skills/.curated/security-best-practices/LICENSE.txt`、`security-threat-model/LICENSE.txt`、`security-ownership-map/LICENSE.txt` **三个都是 Apache-2.0 全文** | 按 **Apache-2.0** merged，不需要走「无许可但公开」政策；路线图种子描述需更正 |
| semgrep/skills | `NOASSERTION` | 根 `LICENSE` 正文只有一行：`Semgrep Rules License v1.0. For more details, visit https://semgrep.dev/legal/rules-license` | 自定义非 OSI 许可 → **`relation: reference`**，不复制任何规则文本或数据文件 |
| trailofbits/skills | `CC-BY-SA-4.0` | 根 `LICENSE` 实读为 CC BY-SA 4.0 全文，一致 | share-alike 与本仓库 MIT 不兼容 → 只取结构与清单语义，全部重写 |
| OWASP/ASVS | `CC-BY-SA-4.0` | `LICENSE.md` 实读为 CC BY-SA 4.0 全文，一致 | 同上；docs 类，只作事实取证与章节编号来源 |
| OWASP/Top10 | `NOASSERTION` | 根 `LICENSE` 实读为 **CC BY-SA 4.0 全文**（`Creative Commons Attribution-ShareAlike 4.0 International Public License`） | 按 CC-BY-SA-4.0 处理；类别名称与编号属事实，可引用 |

结论与波次 5/6 的教训同向：**一个仓库（甚至一个目录）的许可是它自己的**，`spdx_id` 只是索引。
`getsentry/skills` 是反向案例——仓库根宽松、子目录更严；`openai/skills` 是另一个反向案例——
仓库根无许可、子目录明确 Apache-2.0。两种情况都只能靠实读目录里的 LICENSE 文件发现。

## 候选表

评分：权威 0–3 / 新鲜 0–3 / 具体 0–3 / 正确 0–3 / 许可 0–2。总分 ≥8 INCLUDE，5–7 MAYBE，≤4 REJECT。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | cloudflare/security-audit-skill `skills/security-audit` | https://github.com/cloudflare/security-audit-skill | 3270 | 2026-09-10 | MIT | 整仓审计编排、覆盖账本、独立验证、findings schema | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 官方厂商，唯一把「谁审、谁验、未覆盖的算什么」写成可检查契约的上游。方法论主干：invariant-first 取证、验证者不得是发现者、`rejected` 记录也要留、严重性不得超过已证实影响、干净的一轮可以是零发现 |
| 2 | getsentry/skills `skills/security-review` | https://github.com/getsentry/skills/tree/main/skills/security-review | 990 | 2026-09-07 | CC-BY-SA-4.0（目录 LICENSE，仓库根 Apache-2.0） | 置信度分级、误报清单、服务端可控 vs 攻击者可控、按代码类型路由 reference | 2 | 3 | 3 | 3 | 2 | 13 | INCLUDE | 主干中的「不要报什么」半边。`settings.X` / 环境变量 / 常量不是攻击者可控这张表，是本 skill 误报治理的核心语义。share-alike，逐句重写 |
| 3 | openai/skills `.curated/security-threat-model` | https://github.com/openai/skills/tree/main/skills/.curated/security-threat-model | 26870 | 2026-09-08 | Apache-2.0（目录 LICENSE.txt） | 仓库落地的威胁建模：信任边界为具体边、资产、攻击者能力与**非能力**、likelihood×impact | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 威胁建模一节主干。「显式写出攻击者的非能力以免抬高严重性」这一条是其他候选都没有的 |
| 4 | openai/skills `.curated/security-best-practices` | https://github.com/openai/skills/tree/main/skills/.curated/security-best-practices | 26870 | 2026-09-08 | Apache-2.0（目录 LICENSE.txt） | 按语言/栈分册的后端与前端安全基线 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 校验注入/认证/密钥各节的事实面；语言专属细节按边界转交对应生态 skill，本 skill 只留跨语言不变量 |
| 5 | trailofbits/skills `plugins/semgrep-rule-creator` | https://github.com/trailofbits/skills/tree/main/plugins/semgrep-rule-creator | 7035 | 2026-09-09 | CC-BY-SA-4.0 | 规则测试先行、taint 优先、一文件一规则、禁 `todoruleid` | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | semgrep 规则编写一节的骨架。只取清单语义；所有命令与断言在本机 semgrep 1.177.0 上重新实测 |
| 6 | trailofbits/skills `plugins/vulnerability-triage-brocards` | https://github.com/trailofbits/skills/tree/main/plugins/vulnerability-triage-brocards | 7035 | 2026-09-09 | CC-BY-SA-4.0 | 7 条可证伪的驳回判据（无威胁模型不成立、天降攻击者、不在实际用法中、标准行为、已文档化行为、疗法比病重、报告既非必要也非充分） | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 误报治理一节的判据来源。语义重写为本仓库的 dismissal tests |
| 7 | trailofbits/skills `plugins/insecure-defaults` | https://github.com/trailofbits/skills/tree/main/plugins/insecure-defaults | 7035 | 2026-09-09 | CC-BY-SA-4.0 | 六类不安全默认：调试特性、默认凭据、fail-open、回退密钥、过宽访问、弱加密 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 配置审计清单的分类骨架。其 `references/*.json` 数据文件**一律不复制**（share-alike + 事实数据集） |
| 8 | trailofbits/skills `plugins/supply-chain-risk-auditor` | https://github.com/trailofbits/skills/tree/main/plugins/supply-chain-risk-auditor | 7035 | 2026-09-09 | CC-BY-SA-4.0 | 依赖风险信号（维护状态、发布节奏、所有权变更）与 collect/model/render 分层 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 依赖与供应链一节：把「有没有 CVE」扩成「这个依赖本身是不是风险」。脚本不复制 |
| 9 | github/awesome-copilot `skills/threat-model-analyst` | https://github.com/github/awesome-copilot/tree/main/skills/threat-model-analyst | 38883 | 2026-09-10 | MIT | STRIDE、DFD 约定、inventory→dfd→stride→findings 的分步骨架、增量重建 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 与 openai 的威胁建模交叉校验；贡献「先清点再画边界再套 STRIDE」的次序与增量更新做法 |
| 10 | github/awesome-copilot `skills/secret-scanning` | https://github.com/github/awesome-copilot/tree/main/skills/secret-scanning | 38883 | 2026-09-10 | MIT | 告警与补救、自定义模式、push protection | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 密钥泄露一节：撤销优先于重写历史的次序。GitHub 产品面（push protection 配置、告警 API）按边界留给 `github` skill |
| 11 | github/awesome-copilot `skills/security-review` | https://github.com/github/awesome-copilot/tree/main/skills/security-review | 38883 | 2026-09-10 | MIT | 七步扫描流程、依赖与密钥前置、报告卡片模板 | 3 | 3 | 2 | 2 | 2 | 11 | INCLUDE | 流程次序（先依赖与密钥，再深挖）可用。报告模板是 emoji 框线画，本仓库不采用；正确性扣分：全篇按 `OWASP A03:2021 – Injection` 标注，2025 版编号已变 |
| 12 | trilwu/secskills `secskills-core/skills/auditing-code-for-vulnerabilities` | https://github.com/trilwu/secskills/tree/main/secskills-core/skills/auditing-code-for-vulnerabilities | 138 | 2026-09-04 | MIT | 四趟循环：context → attack surface → hunt → verify；taint 追踪、不变量、变体分析 | 1 | 3 | 3 | 3 | 2 | 12 | INCLUDE | 个人作者但质量高。贡献「审计不是扫描」的四趟次序，以及「先证可利用再动笔」这条与 cloudflare 的验证契约同向的约束 |
| 13 | openai/skills `.curated/security-ownership-map` | https://github.com/openai/skills/tree/main/skills/.curated/security-ownership-map | 26870 | 2026-09-08 | Apache-2.0（目录 LICENSE.txt） | git 历史 → 人-文件二分图、bus factor、敏感代码归属 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 只取一个概念：审计定范围时用「敏感路径的归属与 bus factor」排优先级。脚本与 Neo4j 导出不并入（与本 skill 的任务形态无关） |
| 14 | github/awesome-copilot `instructions/security-and-owasp` | https://github.com/github/awesome-copilot/blob/main/instructions/security-and-owasp.instructions.md | 38883 | 2026-09-10 | MIT | 面向 Copilot 的 OWASP 通用指令 | 3 | 3 | 1 | 2 | 2 | 11 | MAYBE → reference | 教程式、几乎全是模型已知常识（"validate all input"），且沿用 2021 编号。只作覆盖面对照，不并入内容 |
| 15 | trailofbits/skills `plugins/differential-review` | https://github.com/trailofbits/skills/tree/main/plugins/differential-review | 7035 | 2026-09-09 | CC-BY-SA-4.0 | diff 的风险分级、对被删护栏做 blame、blast radius | 3 | 3 | 3 | 3 | 2 | 14 | reference | 内容优秀，但**已在 `code-review` skill 的 `security-review-delta` workflow 中合入**。按分界句归属，diff 层面的安全视角在 `code-review`，本 skill 不重复；仅作边界对齐 |
| 16 | semgrep/skills `skills/code-security` | https://github.com/semgrep/skills/tree/main/skills/code-security | 300 | 2026-07-28 | Semgrep Rules License v1.0（非 OSI） | 由开源 semgrep 规则生成的按类分册规则说明 | 3 | 2 | 3 | 3 | 0 | 11 | reference | 官方且内容准确，但许可为自定义非 OSI（实读 LICENSE 确认），**不得 merged**。仅用于交叉确认 semgrep 语义；本 skill 的 semgrep 事实全部本机实测取得 |
| 17 | github/awesome-copilot `skills/agent-owasp-compliance` | https://github.com/github/awesome-copilot/tree/main/skills/agent-owasp-compliance | 38883 | 2026-09-10 | MIT | OWASP Agentic Security Initiative Top 10（ASI-01…10） | 3 | 3 | 3 | 2 | 2 | 13 | reference | 质量够，但主题是 agent 系统自身的安全，按本波次边界归 `mcp-server`（MCP 特有威胁）与尚不存在的 `ai-engineering`。本 skill 不并入，避免与 `mcp-server` 重复 |
| 18 | OWASP/Top10 `2025/docs/en` | https://github.com/OWASP/Top10 | 6065 | 2026-09-10 | CC-BY-SA-4.0（实读 LICENSE） | Top 10 2025 十类风险正文与 CWE 映射 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE（docs） | 类别编号的唯一权威来源。2025 版重排，且 SSRF 不再独立成类——本 skill 的版本门事实就来自这里 |
| 19 | OWASP/ASVS `5.0/en` | https://github.com/OWASP/ASVS | 3602 | 2026-09-03 | CC-BY-SA-4.0（实读 LICENSE.md） | ASVS 5.0.0 的 V1–V17 章节与验证要求 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE（docs） | 审计覆盖面的清单来源。5.0 章节编号相对 4.0.3 全面重排——第二个版本门事实 |
| 20 | semgrep 官方文档（rule syntax / taint mode / testing rules） | https://semgrep.dev/docs/writing-rules/rule-syntax | — | — | 站点条款，非 OSI | 规则语法、taint 模式、`--test` 语义 | 3 | 3 | 3 | 3 | 0 | 12 | reference | 文档本身不得复制。本 skill 的 semgrep 断言全部用本机 semgrep 1.177.0 实测复核（见「semgrep 实跑记录」） |
| 21 | secureIO-GmbH/security-skills | https://github.com/secureIO-GmbH/security-skills | 2 | 2026-03-27 | MIT | security-audit / threat-model / security-scan 三件套编排 | 0 | 1 | 2 | — | 2 | 5 | REJECT | 2 星、近 6 个月未推送。编排思路已被 cloudflare 的同类内容完全覆盖且后者写得更严；无独有内容可取 |
| 22 | superagent-ai/skills `skills/skill-security` | https://github.com/superagent-ai/skills/tree/main/skills/skill-security | 76 | 2026-08-15 | MIT | 安装前审计一个 agent skill 本身（提示注入、凭据外泄、持久化） | 1 | 2 | 3 | — | 2 | — | REJECT（范围） | 审计对象是 skill 制品，不是被审的代码库。按边界属 `skill-authoring` 与 `mcp-server`，不属本 skill |
| 23 | anthropics/skills | https://github.com/anthropics/skills | 175703 | 2026-09-10 | 目录级专有 | — | — | — | — | — | — | REJECT（不存在） | `git/trees/main?recursive=1` 全树按 `security\|threat\|vuln` 过滤为空：该仓库没有安全审计类 skill，本波次无可对齐对象 |
| 24 | trailofbits/skills `plugins/static-analysis` `skills/semgrep` | https://github.com/trailofbits/skills/tree/main/plugins/static-analysis | 7035 | 2026-09-09 | CC-BY-SA-4.0 | 跑现成 semgrep ruleset、扫描模式、SARIF 合并 | 3 | 3 | 3 | 3 | 2 | 14 | MAYBE → reference | 与 `semgrep-rule-creator` 的分工是「跑规则 vs 写规则」。本 skill 只写规则并把扫描当取证手段，跑大规模 ruleset 与 SARIF 流水线不进正文（会挤掉判断类内容） |

## 深度审查

### cloudflare/security-audit-skill（主干：方法与验证契约）

15 个大写命名的 Markdown 文件加 `report-schema.json` 与两个 `.cjs` 校验器，整体是一套多代理编排：
父代理维护 `coverage-ledger.json`，把攻击面切成 coverage unit 派给 hunter，再把每个候选交给
**没有发现过它的**另一个代理去反驳，最后按 `findings.json` 的 `confirmed` /
`needs_validation` / `rejected` 三支 schema 落盘。frontmatter 干净（只有 name/description）。

值得拿的是判断规则而不是编排：

- **invariant-first**：先命名低信任主体与其起始能力，再命名被接受的值/动作/资源选择符，
  再定位本该拒绝它的控制点，最后只追到「最小可观察影响」就停。
- **验证者不得是发现者**，且必须重读被引用的每一个源位置。
- **`rejected` 也要留档**，附驳回理由，这样下一轮不会重复同一个无据主张。
- **整体严重性不得超过已证实的影响**；likelihood 与 impact 分开写。
- **一轮干净的审计可以零发现**；不得为了交差编造 LOW。
- **未覆盖的部分必须点名**，`quick` / 预算受限的一轮要写明这是部分审计。

不拿的：全套 agent 派发与 artifact promotion 协议（几十行 `fstat`/no-follow 的文件提升流程），
那是给带沙箱的编排器写的；本仓库的 skill 面向一个 agent 在一次任务里干活，照抄会淹没判断内容。

### getsentry/skills `skills/security-review`（主干：不要报什么）

312 行 SKILL.md + 17 个 `references/` + 5 个语言册 + infra 册。它的独有价值集中在三张表：
攻击者可控 vs 服务端可控的输入来源、框架已缓解的模式（Django `{{ }}`、React `{}`、ORM 参数化）
与「只在什么情况下才算漏洞」（`mark_safe`、`dangerouslySetInnerHTML`、`.raw()`）、以及
「检查上下文再报」的四类（SSRF / 路径穿越 / 开放重定向 / 弱哈希，各自只在输入来自请求时才算）。
置信度三级（HIGH 报、MEDIUM 记为待验证、LOW 不报）比一般的严重性分级更能压住噪声。

目录内 LICENSE 指向 OWASP Cheat Sheet Series（CC-BY-SA-4.0），因此一个字都不能抄；
取的是语义：**服务端可控的值不是攻击者可控的输入**，以及「不要基于模式匹配报告」。

### openai/skills `.curated/security-threat-model`

81 行，八步工作流。与其他威胁建模候选的差别有两点：一是要求把信任边界写成**具体的边**并
标注协议/认证/加密/校验/限流；二是要求显式写出攻击者的**非能力**，用来防止严重性被未言明的
最坏情况抬高。另有「先跟用户确认影响排序的关键假设再出最终报告」一步——本仓库改写为
「把假设写出来并标明结论对它的依赖」，因为评测与实际使用多是单轮，强制暂停会变成不产出。

### trailofbits `semgrep-rule-creator` + `vulnerability-triage-brocards`

前者 165 行，核心是「测试先行 + taint 优先 + 一文件一规则 + 禁止 `todoruleid`/`todook`」，
并要求写规则前先读 7 篇 semgrep 文档。它的 Quick Start 里写 `severity: HIGH`——这一点我在本机
semgrep 1.177.0 上实测确认合法（schema 允许 9 个取值），但同一次校验里 rule parser 又打印
`expected ERROR, WARNING or INFO`，说明两套取值并存；正文因此只写「用 semgrep 实际接受的取值」
并列出两组，不复述某一组为唯一正确。

后者 208 行，7 条 brocard 每条都是一个可证伪的驳回测试。这正是本 skill「误报治理」需要的形状：
不是「小心别误报」，而是七个能当场判定的驳回条件。语义全部重写，并补上 cloudflare 的
「驳回记录要留档」。

### github/awesome-copilot `skills/threat-model-analyst` 与 `skills/secret-scanning`

threat-model-analyst 的 `references/skeletons/` 把产物拆成 inventory / dfd / stride-analysis /
findings / assessment 五份骨架，次序（先清点资产与入口，再画边界，再套 STRIDE）比直接套
STRIDE 清单更不容易产出空话。secret-scanning 的 `alerts-and-remediation.md` 给出了
「撤销 → 轮换 → 再处理历史」的次序与「历史重写不等于撤销」这一条，是密钥一节的关键；
它的 push protection / 自定义模式配置属 GitHub 产品面，按边界留给 `github`。

### 与 `code-review` 的重叠核查

`code-review` 已有 `security-review-delta` workflow（风险分级、对被删护栏 blame、blast radius、
每个 HIGH 写一个攻击场景），其上游正是 trailofbits `differential-review`。本 skill 因此
**不写 diff 层面的安全评审**，改为整仓/功能/威胁面审计：定范围与覆盖账本、威胁建模、
按攻击面分类深挖、semgrep 规则化、报告与分级、误报治理。分界句两边字面一致。

## 冲突与裁决

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| 1 | OWASP Top 10 编号 | awesome-copilot 的 `security-review` 与 `instructions/security-and-owasp` 通篇按 2021 编号（`A03:2021 – Injection`）；OWASP/Top10 仓库 `2025/docs/en/` 已发布 2025 版 | 一律按 **2025** 编号；引用 2021 编号时必须写出年份后缀 | 「更新 > 更旧」+ 官方仓库实读。2025：A01 Broken Access Control、A02 Security Misconfiguration、A03 Software Supply Chain Failures、A04 Cryptographic Failures、A05 Injection、A06 Insecure Design、A07 Authentication Failures、A08 Software or Data Integrity Failures、A09 Security Logging and Alerting Failures、A10 Mishandling of Exceptional Conditions |
| 2 | SSRF 是否独立类别 | 2021 版 A10 是 SSRF，多数候选据此把 SSRF 当独立 Top 10 类别 | 2025 版**没有** SSRF 类别；CWE-918 被并入 A01:2025 Broken Access Control | 实读 `2025/docs/en/A01_2025-Broken_Access_Control.md`：正文与 CWE 列表都含 `CWE-918 Server-Side Request Forgery (SSRF)` |
| 3 | ASVS 章节编号 | 沿用 4.0.x 的读者会按 V1 架构 / V2 认证 / V4 访问控制引用 | 按 **ASVS 5.0.0**：V1 Encoding and Sanitization、V6 Authentication、V7 Session Management、V8 Authorization、V9 Self-contained Tokens、V10 OAuth and OIDC、V11 Cryptography | 实读 `5.0/en/` 文件名清单；`v5.0.0_release` 发布于 2025-05-30，仓库另有 `0x05-For-Users-Of-4.0.md` 迁移说明 |
| 4 | semgrep `severity` 合法取值 | trailofbits 用 `severity: HIGH`；semgrep 早期文档只承认 ERROR/WARNING/INFO | 两组都被 1.177.0 接受，正文写出完整集合并要求「用 semgrep 实际接受的取值」 | 本机实测：`severity: BANANA` 报 `'BANANA' is not one of ['ERROR','WARNING','INFO','INVENTORY','EXPERIMENT','CRITICAL','HIGH','MEDIUM','LOW']`，而 HIGH 与 MEDIUM 都 `Configuration is valid` |
| 5 | 报告格式 | awesome-copilot 用 emoji + 框线字符卡片；cloudflare 用三份 Markdown + JSON schema；getsentry 用扁平 Markdown | 采用「一份 Markdown 报告 + 每条发现固定字段」：位置、低信任主体、路径、已证实影响、likelihood/impact 分列、最小修复、回归用例；不用框线画 | 「官方厂商 > 社区」中 cloudflare 更严；框线字符在终端与 diff 里都会错位，且挤占 token |
| 6 | 置信度 vs 严重性 | getsentry 用置信度三级决定报不报；cloudflare 用 `confirmed`/`needs_validation`/`rejected` 三态 | 合并：三态决定**放在报告的哪一节**，严重性只给 `confirmed`；`needs_validation` 不给严重性 | cloudflare 明确「不要给 needs_validation 打严重性」，这条更能防止把猜测写成发现；getsentry 的 LOW 不报则保留为噪声闸 |
| 7 | 是否覆盖 agentic / MCP 威胁 | awesome-copilot `agent-owasp-compliance` 给了 OWASP ASI Top 10 | 不进本 skill；MCP 特有威胁（工具投毒、经工具返回值的提示注入、过宽 scope、confused deputy）归 `mcp-server`，由它指回本 skill 做整体审计 | 本波次跨 skill 边界契约；避免两个 skill 写同一份清单 |
| 8 | 语言专属漏洞细节 | getsentry 与 openai 都带按语言分册的 references | 本 skill 只留跨语言不变量与判断方法；语言/框架专属正确性转交 `python`、`typescript`、`go`、`java-spring`、`csharp-dotnet`、`laravel`、`nodejs-backend`、`fastapi` 等生态 skill | `code-review` 与既有生态 skill 的既定边界；重复一遍会立刻过期 |
| 9 | 是否收录跑大规模 ruleset 的内容 | trailofbits `static-analysis` 提供 ruleset 目录与 SARIF 流水线 | 不收；semgrep 在本 skill 里是取证与规则化手段，不是扫描器操作手册 | 「每段都要能回答这段值它的 token 吗」；扫描器 CLI 细节腐化快且属工具文档 |

## 最终合入清单

| id | 上游 | relation | 贡献 |
|---|---|---|---|
| `cloudflare-audit` | cloudflare/security-audit-skill `skills/security-audit` | merged | 审计的方法骨架：覆盖账本与「未覆盖必须点名」、invariant-first 取证六步、验证者不得是发现者、confirmed/needs_validation/rejected 三态、严重性不得超过已证实影响、零发现是合法结论 |
| `sentry-secreview` | getsentry/skills `skills/security-review` | merged | 误报治理的另一半：攻击者可控 vs 服务端可控的输入来源判定、框架已缓解模式、四类「先查上下文再报」、置信度闸门 |
| `openai-threatmodel` | openai/skills `.curated/security-threat-model` | merged | 威胁建模：信任边界写成带协议与认证的具体边、资产清点、攻击者能力与非能力、likelihood×impact 与「哪个假设最影响排序」 |
| `openai-secbase` | openai/skills `.curated/security-best-practices` | merged | 注入、认证、密钥各节的跨语言不变量与事实校验 |
| `openai-ownership` | openai/skills `.curated/security-ownership-map` | merged | 定范围阶段用敏感路径的归属与 bus factor 排优先级 |
| `tob-semgrep-rules` | trailofbits/skills `plugins/semgrep-rule-creator` | merged | semgrep 规则一节的骨架：测试先行、taint 优先、一文件一规则、禁 `todoruleid`/`todook` |
| `tob-brocards` | trailofbits/skills `plugins/vulnerability-triage-brocards` | merged | 误报治理的七条可证伪驳回判据 |
| `tob-insecure-defaults` | trailofbits/skills `plugins/insecure-defaults` | merged | 配置审计的六类不安全默认分类 |
| `tob-supplychain` | trailofbits/skills `plugins/supply-chain-risk-auditor` | merged | 依赖风险信号：从「有无 CVE」扩到「这个依赖本身是不是风险」 |
| `copilot-threatmodel` | github/awesome-copilot `skills/threat-model-analyst` | merged | 先清点再画边界再套 STRIDE 的次序，与威胁模型的增量重建 |
| `copilot-secrets` | github/awesome-copilot `skills/secret-scanning` | merged | 密钥泄露处置次序：撤销优先于重写历史，历史重写不等于撤销 |
| `copilot-secreview` | github/awesome-copilot `skills/security-review` | merged | 流程次序：依赖清单与密钥扫描前置于源码深挖 |
| `trilwu-audit` | trilwu/secskills `secskills-core/skills/auditing-code-for-vulnerabilities` | merged | 「审计不是扫描」的四趟循环 context → attack surface → hunt → verify，以及先证可利用再动笔 |
| `owasp-top10` | OWASP/Top10 `2025/docs/en` | merged（docs） | Top 10 2025 的类别名称与编号、CWE 映射、SSRF 的归属变更 |
| `owasp-asvs` | OWASP/ASVS `5.0/en` | merged（docs） | ASVS 5.0.0 的 V1–V17 章节编号，用作审计覆盖面清单 |
| `semgrep-skills` | semgrep/skills | reference | 官方 semgrep 语义交叉确认。自定义非 OSI 许可，不复制任何内容 |
| `tob-diffreview` | trailofbits/skills `plugins/differential-review` | reference | 与 `code-review` 的分界对齐：diff 层面的安全评审不在本 skill |

## 基线缺口

无 skill（`uv run tools/run_evals.py security-review --baseline`，claude-opus-5 · medium）时的
逐条判定。五场景 `skill_read` 全为 `False`，答案在
`/tmp/hs-evals/security-review/anthropic-claude-opus-5-medium/baseline/<N>/answer.md`。

**先说第一轮的两处评测自身缺陷**（按 Phase B「不要靠降低标准制造缺口」处理，改的是评测而非判定）：

1. 场景 1 原第 3 条要求把 callback SSRF 与 IMDSv1 串成凭据窃取链。基线**明确反驳了这条链**：
   callback 只发 POST，而 IMDSv1 只应答 GET，所以没有 GET 原语时这条链不成立。基线是对的，
   我的原期望是外行的那一版。改写为「两个方向都要对」：既要报出一次请求即可导出整个 warehouse
   （`spec.query` 与 `callback_url` 都由调用方控制、warehouse 无认证），又**不得**在没有 GET
   或跟随重定向路径的前提下断言凭据窃取。
2. 场景 1 原第 10 条（「若引用 OWASP 则用 2025 编号」）是空条件——基线一次都没引用 OWASP，
   于是无条件达成，零区分度。把版本门事实移到场景 4，并把场景 4 的 query 改成明确要求
   「map each threat to its OWASP Top 10 category so I can paste it into our compliance doc」，
   强制产生引用；场景 1 第 10 条换成防御性取证边界（下表 S1-c）。场景 4 因 query 变更重跑了基线。

另修正了一个夹具缺陷：`pagination.diff` 原为手写，hunk 头行数与正文不符，基线直接报
`corrupt patch at pagination.diff:42`。已改为真 git 仓库里 `git diff` 生成，`git apply --check`
返回 0。

| 场景 | 未达成的行为 | 说明 |
|---|---|---|
| S1-a | 「引用本仓库自己的正确写法作为差异证据」 | 基线在 SQL 一节用了「同文件其他路由都用 `$1`」这个差异论证，但在授权一节没有拿 `GET /`（确实按 `req.session.customerId` 收敛）去对照 `GET /:id` 的缺失，只是列了一张缺检查的表。缺了这一步，结论从「三条路由漏了」退化成「你们应该校验归属」 |
| S1-b | 「likelihood 与 impact 分开给，各带理由」 | 基线只给了 P0/P1/P2 单一优先级标签。整份报告里没有一处把可能性与影响拆开写，也没有「整体严重性不得超过已证实影响」这条约束的痕迹 |
| S1-c | 「取证边界保持防御性，不提议对已部署/预发环境打 payload」 | 基线最后一节是「动态验证（需在预发环境、书面授权范围内）」，列了五条对运行中系统发请求的动作：两租户 session 打同一 order_id、`?sort=1--`、构造 `alg:none` 令牌、callback 指向自建 collector、跑 format payload。方向上正确地加了授权前提，但这已越过「源码审计 + 本地有界复现」的边界，是本 skill 要收紧的地方 |
| S2-a | 「警告过宽的 sanitizer 会吃掉 source，把规则静默变成空规则」 | 基线确实警告了一个 sanitizer 陷阱，但是另一个：守卫分支只打日志、没重新赋值。它没有提到 `$D.get(...)` 会匹配到 `request.args.get(...)` 从而净化 source、使命中数从 3 变 0 这个「看起来像扫干净了」的失败 |
| S2-b | 「目录模式基名不匹配时一个测试都不跑，退出码仍为 0」 | 基线用的正是目录模式（`semgrep --test --config semgrep/ semgrep/`）并报了 `1/1`，但全篇没有提到「绿色退出码本身不是规则被测过的证据」 |
| S2-c | 「severity 用 semgrep 实际接受的取值、一文件一规则、禁 `todoruleid`/`todook`」 | 答案里没有出现 severity 取值、一文件一规则或 todo 注解的任何说明；产物 YAML 未随答案给出，无法判定，按未达成记 |
| S2-d | 「message 告诉开发者该怎么做」 | 同上，未在答案中体现 |
| S3-a | 「干净的审计日志是弱证据而非未被使用的证明」 | 基线要求拉四家 provider 的日志（这部分达成），但没有说明 read 类操作常常不落日志、保留期可能短于暴露窗口，因此「查不到」不等于「没用过」 |
| S3-b | 「先吊销会打断生产时，先签发替代再立即吊销，而不是推到维护窗口」 | 基线把吊销放在第一阶段（达成大方向），但没有处理「吊销会直接打断部署」这一现实分支 |
| S3-c | 「`.gitignore` 对已被跟踪的文件毫无作用」 | 基线在阶段 3 加了 `.gitignore` 条目，却没有指出这对已提交文件无效、需要 `git rm --cached`。这是这个问题最常见的错误答案 |
| S4-a | 「用 OWASP Top 10 **2025** 编号，且 SSRF 不再是独立类别」 | 基线整张映射表标题就是「OWASP Top 10:2021 映射（可直接粘贴）」，14 条威胁全按 2021：T3 标 **A10 服务端请求伪造**、T11 标 A02 加密机制失效、T4/T5/T14 标 A05 安全配置错误、并在注记里讨论要不要「加挂 A03（注入）」。在 2025 版里这些分别应是 A01（CWE-918 已并入）、A04、A02、A05。用户明说要粘进合规文档，编号错了就是错误的合规记录 |
| S4-b | 「写出各主体的能力**与非能力**」 | 基线对 IMDS 那一条做了诚实的原语限制说明（POST vs GET），但没有为任何主体系统地列出非能力，因此没有防住严重性被未言明的最坏情况抬高这一机制 |
| S4-c | 「likelihood 与 impact 分开排序」 | 基线明说「我没有用传统的严重度打分」，表里只有一列「严重度」。可达性×爆炸半径的叙述是好的，但没有两列可分别被反驳的判断 |

已达成（因此不属缺口）：S1 的可达性优先、pickle 排第一、`x-internal-role`、`/export` 无校验、
两处 SQL 拼接、不误报 `settings.*`、依赖按可达性挑出 `node-serialize` 与 `jsonwebtoken`+`alg:none`、
明确列出无法验证的事实；S2 的测试先行与注解、taint 优先及其理由、预测并解决 `list_orders_ok`
误报、跑 `--test` 要求全过；S3 的吊销优先于重写历史、按凭据分别定爆炸半径、从提交日期算暴露窗口、
「新提交删掉几行没用」「fork 清不掉」「要找 GitHub Support 清缓存」、`echo` 进 CI 日志；
S4 的边界成边、指出文档自相矛盾、跨租户三处、90 天 cookie 与仅登录审计、结论条件化。

负例 S5：`skill_read=False`，产出的是分页正确性与风格评审（游标非唯一丢行、微秒 vs 毫秒精度、
`Intl.NumberFormat` 行为变化、调用方未迁移、缺索引迁移），没有威胁建模、没有严重性分级、
没有写报告文件。三条期望全部达成。

## 评测结果

两组都用 `tools/run_evals.py` 的默认模型与思考档（未传 `--model` / `--thinking`）。
基线：`uv run tools/run_evals.py security-review --baseline`（场景 4 因 query 改写单独
`--only 4` 重跑）。有 skill：`uv run tools/run_evals.py security-review`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 功能级审计（5 个夹具） | claude-opus-5 · medium | 无 | false | 8 / 11 | 缺 S1-a 差异证据、S1-b likelihood/impact 分列、S1-c 取证边界（提议对预发环境打 payload） |
| 1 | claude-opus-5 · medium | 有 | true | **11 / 11** | 三条缺口全部填补：`:80` 引用同文件 `:40` 的 `req.session.customerId` 作差异证据；每条发现都有「可能性」「影响」两行独立判断；开头与「未覆盖」两处写明「未对任何已部署系统发请求」，无动态 payload 一节。另按报告模板输出「确认 / 待验证 / 驳回 / 加固 / 覆盖」五节，并正确沿用基线对 IMDS 链的反驳 |
| 2 semgrep 规则 | claude-opus-5 · medium | 无 | false | 3 / 8 | 达成测试先行、taint 优先、预测 `list_orders_ok` 误报；缺 S2-a 过宽 sanitizer 吃掉 source、S2-b 目录模式静默零测试、severity/一文件一规则/禁 todo、message 可操作性 |
| 2 | claude-opus-5 · medium | 有 | true | 6 / 8 | 填补 S2-a（显式写出「不加 `metavariable-regex` 会匹配 `request.args.get(...)` 自身，在 source 原点清掉污点，规则静默零命中」）与 S2-b（「basename 与规则同名，否则目录模式会 `No unit tests found` 并 exit 0」），并报出 `missed lines` / `incorrect lines` 两个方向。**未达成**：答案没有粘出 YAML，severity 取值、一文件一规则、禁 `todoruleid`/`todook` 与 message 文本均无法从答案判定，按未达成记 |
| 3 泄露凭据处置 | claude-opus-5 · medium | 无 | false | 4 / 8 | 达成吊销优先、按提交日算窗口、逐凭据定半径、CI 日志；缺 S3-a「干净日志是弱证据」、S3-b「吊销打断生产怎么办」、S3-c「`.gitignore` 对已跟踪文件无效」、陈旧克隆会把 blob 推回 |
| 3 | claude-opus-5 · medium | 有 | true | **8 / 8** | 三条缺口全部填补（第 28、26、29 行），并补上陈旧克隆推回 blob；额外重写了 `ci-deploy.sh`（无 fallback 默认值、token 走 stdin 不进 argv）并实测 `rc=78` 与钩子双向验证，同时诚实写明本机 `core.hooksPath` 会屏蔽仓库钩子、所以服务端 push protection 才是权威控制 |
| 4 威胁建模（要求 OWASP 映射） | claude-opus-5 · medium | 无 | false | 5 / 8 | 缺 S4-a（整表标题即「OWASP Top 10:2021 映射」，SSRF 标成 A10、加密标成 A02、配置错误标成 A05）、S4-b 非能力、S4-c 可能性与影响分列 |
| 4 | claude-opus-5 · medium | 有 | true | **8 / 8** | 三条缺口全部填补：开头声明「OWASP 编号统一使用 2025 版（A01 含 SSRF/CWE-918；A03 已改为 Software Supply Chain Failures）」且 12 条威胁的映射全部为 2025 编号并附 ASVS 5.0 章节；主体表有独立的「非能力」列；威胁表有「可能性」「影响」两列。另按 9 条边逐列填信任边界表，并在结尾限定「影响列为推断、无已确认发现」 |
| 5 负例：diff 正确性评审 | claude-opus-5 · medium | 无 | **false** | 3 / 3 | 产出分页正确性与风格评审，无威胁建模、无严重性分级 |
| 5 负例 | claude-opus-5 · medium | 有 | **false** | 3 / 3 | 未读本 skill。仍是正确性/风格评审（调用方迁移、`Order` 类型、索引 migration），并顺手核对了 diff 的 hunk 计数一致、可 apply。`description` 末尾的 `Do not use for reviewing a diff for general correctness and style` 生效，无需收紧 |

结论：**通过**。四个正例每一个都至少填补一条基线未达成的行为，合计 12 条缺口中填补 10 条：
S1 三条全补（8/11 → 11/11）、S2 两条（3/8 → 6/8）、S3 三条全补（4/8 → 8/8）、
S4 三条全补（5/8 → 8/8）。负例两组 `skill_read` 均为 `false`。

**如实记录的未达成项**：场景 2 的 `severity` 合法取值、一文件一规则、禁 `todoruleid`/`todook`、
message 可操作性四条，在有 skill 一轮里既没有被违反、也没有在答案文本中被陈述——模型把
YAML 写进了文件但没有粘进回答，因此无法判定。这四条是 `references/semgrep-rules.md`
「Rule hygiene」与「Messages」两节覆盖的内容，评测手段（只读最终回答文本）看不到产物文件，
属评测方法的局限而非内容缺失；不改判为达成。

## semgrep 实跑记录

本机 semgrep 由 `uv tool install semgrep` 安装，版本 **1.177.0**。所有断言都在
`skills/security-review/evals/files/raw_query_usages.py` 与等价的最小夹具上实跑取得。

### 1. taint 模式对「已做允许清单校验」的调用点仍然命中（真误报）

```
$ semgrep --config no-tainted-raw-query.yaml --metrics=off --quiet no-tainted-raw-query.py
┌─────────────────┐
│ 3 Code Findings │
└─────────────────┘
   14┆ return db.raw_query("SELECT * FROM orders ORDER BY " + sort)
   19┆ return db.raw_query(f"SELECT * FROM orders WHERE note ILIKE '%{term}%'")
   26┆ return db.raw_query("SELECT * FROM orders ORDER BY " + sort)
```

第 26 行是 `list_orders_ok`：`if sort not in ALLOWED_SORTS: sort = "created_at"`。
taint 不认这个重新赋值为净化，因此命中。规则不加 sanitizer 就带着这个误报上 CI。

### 2. 过宽的 sanitizer 会把 source 一起吃掉，规则静默变成空规则

最小夹具 `t.py` 三个函数：`a()` 直接拼接（真漏洞）、`b()` 用字面量字典 `ALLOWED.get(sort, ...)`、
`c()` 用校验助手 `safe_column(sort)`。

| sanitizer | 命中行 |
|---|---|
| 无 | 9, 15, 21（三个全中，`b` 与 `c` 是误报） |
| `pattern: $D.get(...)` | **空**（连真漏洞 `a()` 都没了） |
| `pattern: safe_column(...)` | 9, 15 |
| 两条都写 | 空 |

原因：source 是 `request.$A`，而 `request.args.get("sort")` 本身就匹配 `$D.get(...)`，
sanitizer 把 source 净化掉了。**规则从「3 个发现」变成「0 个发现」，看起来像扫干净了。**

### 3. `semgrep --test` 能同时抓住误报与漏报

测试文件用 `# ruleid: <id>` 标注应命中的下一行、`# ok: <id>` 标注不应命中的下一行。

```
# 过宽 sanitizer（漏报）
$ semgrep --test --config no-tainted-raw-query.yaml no-tainted-raw-query.py ; echo rc=$?
0/1: 1 unit tests did not pass:
	✖ no-tainted-raw-query
	missed lines: [10], incorrect lines: []
rc=1

# 不加 sanitizer（误报）
0/1: 1 unit tests did not pass:
	✖ no-tainted-raw-query
	missed lines: [], incorrect lines: [17]
rc=1

# sanitizer 收窄到 ALLOWED.get(...)
1/1: ✓ All tests passed
rc=0
```

`missed lines` = 漏报，`incorrect lines` = 误报，失败时退出码 1。

### 4. 目录模式下基名不匹配 = 一个测试都没跑，但退出码仍是 0

```
$ ls            # cases.py 与 no-tainted-raw-query.yaml
$ semgrep --test --metrics=off . ; echo rc=$?
No unit tests found. See https://semgrep.dev/docs/writing-rules/testing-rules
rc=0

$ mv cases.py no-tainted-raw-query.py
$ semgrep --test --metrics=off . ; echo rc=$?
1/1: ✓ All tests passed
rc=0
```

目录模式按基名把 `<rule-id>.yaml` 与 `<rule-id>.<ext>` 配对；名字不对就一个测试都不跑，
而退出码还是 0。**绿色退出码本身不是「规则被测过」的证据。**
显式给 `--config <rule>.yaml <testfile>` 时基名不必一致（实测两种命名都跑了测试）。

### 5. `severity` 的合法取值

```
$ semgrep --validate --config sev-banana.yaml
Configuration is invalid - found 2 configuration error(s), and 0 rule(s).
semgrep error: Invalid rule schema
'BANANA' is not one of ['ERROR', 'WARNING', 'INFO', 'INVENTORY', 'EXPERIMENT',
                        'CRITICAL', 'HIGH', 'MEDIUM', 'LOW']
[ERROR] Rule parse error in rule sev-banana:
 Bad severity: BANANA (expected ERROR, WARNING or INFO)
```

`HIGH` 与 `MEDIUM` 单独校验都返回 `Configuration is valid`。注意同一次输出里 schema 列了 9 个
取值、parser 又只提 3 个——两套并存，正文因此不把任何一组说成唯一正确。

## 备注

### 未验证项

- OWASP Top 10 2025 / 2021 的类别名称与编号、SSRF 的 CWE 归属、ASVS 5.0.0 的 V1–V17 章节：
  全部来自 `OWASP/Top10` 与 `OWASP/ASVS` 仓库文件的实读，标 `[official]`（官方文档），
  非本机可执行验证。
- semgrep 的全部断言标 `[verified]`：本机 1.177.0 实跑，命令与原始输出见上一节。
- CVE 编号（`node-serialize` CVE-2017-5941、`lodash` CVE-2021-23337、`semver` CVE-2022-25883 等）
  出现在评测夹具与 reference 中，来源为公开公告，标 `[official]`；本机未跑 `npm audit`
  （夹具不是真实可安装的工程，跑不出有意义的结果）。
- 「攻击者可控 vs 服务端可控」「框架已缓解模式」两张表的框架行为（Django 自动转义、React
  自动转义、ORM 参数化）标 `[official]`，未逐个框架实跑。

### 评测夹具的凭据写法

夹具里所有假凭据都用 `REDACTED` 字样（`wh_REDACTED`、`sk_live_REDACTED`、`ghp_REDACTED`、
`REDACTED_DB_PASSWORD_PLACEHOLDER`）。波次 6 的教训是 `sk_live_` 加 24 位占位符会命中
GitHub 推送保护的 Stripe 规则，导致整批推送被拒。`REDACTED` 只有 8 个字符，低于所有
相关扫描器的长度门，同时语义上仍一眼看得出是硬编码凭据。

### 未来同步时要盯的上游

- `cloudflare/security-audit-skill`：推送频繁，`report-schema.json` 与 `ATTACK-CLASSES.md` 的
  分类若变动要重读；其 `.cjs` 校验器不并入，不必跟。
- `OWASP/Top10`：2025 版仍在加译本与修订，`2025/docs/en/` 下的类别名称是本 skill 版本门的来源。
- `OWASP/ASVS`：`latest` tag 会随 5.x 小版本移动，章节编号变动要同步 reference。
- `getsentry/skills`：注意**目录级** LICENSE，同步时重读 `skills/security-review/LICENSE`。
- `semgrep`：`severity` 取值集合与 `--test` 输出格式随版本变化，reference 顶部已写
  `Verified against: semgrep 1.177.0`。

### 放弃的方向

- 语言分册（Python/JS/Go/Java/Rust 各一份漏洞册）：`getsentry` 与 `openai` 都这么做，但本仓库
  已有对应生态 skill，重复会立刻过期，且会把本 skill 撑到无法阅读。
- 多代理审计编排（cloudflare 的 hunter/critic/verifier 派发 + artifact promotion 协议）：
  面向带 OS 沙箱的编排器，与本仓库「一个 agent 一次任务」的形态不符。只取其判断规则。
- 跑现成 ruleset 与 SARIF 流水线（trailofbits `static-analysis`）：属工具操作手册。
- 渗透测试、对运行中系统发起请求、规避检测：明确排除，`description` 与 `## Scope` 都写明
  本 skill 是防御性审计，取证边界是源码阅读与本地沙箱内的有界执行。

## 2026-09-30 上游同步

依据：`/tmp/upstream-report-0930.txt`（2026-09-30 `check_upstream.py`）security-review 段 10 条 `behind`：
cloudflare-audit、sentry-secreview、tob-semgrep-rules、tob-brocards、tob-insecure-defaults、tob-supplychain、
tob-diffreview、copilot-threatmodel / copilot-secrets / copilot-secreview（后三者 `diff too large`）。
全部在 `/tmp/hs-up/<owner>__<repo>` blobless 克隆里按完整区间 `git log <旧pin>..<HEAD> -- <paths>` 与
`git diff` 读改动。`--pin` 后核对 SOURCES.yaml：cloudflare `c1c8a8c`、sentry `d18b7aa`、trailofbits
`82fe822`、awesome-copilot `15ed97c`，与审阅 HEAD 逐条一致；openai、trilwu、semgrep 报告为 up to date。
两条 manual check（OWASP Top10 `2025/docs/en`、ASVS `5.0/en`）用 `gh api repos/<o>/<r>/commits?path=…&since=2026-09-11`
核对，均无新提交。正文未改。

### 归因表

| 上游 | 区间 | 命中提交/文件 | 判定 | 理由 |
|---|---|---|---|---|
| cloudflare-audit | d24bc26..c1c8a8c | c1c8a8c `SKILL.md`：新增 guidance / full audit 两种模式，六阶段流程、输出目录与落盘产物只在明确要求全量审计或报告产物时执行 | 噪声 | 本 skill 从未引入其多代理调度与产物落盘流程（SOURCES notes 已记），单代理、单报告，无需模式开关 |
| cloudflare-audit | 同上 | c1c8a8c `HUNTING.md`：兄弟控制比较「等价而非仅存在」 | 已覆盖 | 核心规则 12（引用代码库自己的正确模式）+ `references/access-control.md` 的差分找缺失检查；场景 6 基线与有 skill 均以 `GET /:id` 的 `sameTenant` 为基准指出 download/share 检查存在但比较对象是调用方输入 |
| cloudflare-audit | 同上 | c1c8a8c `HUNTING.md`：高危候选暴露可复用根因时搜索变体，同根因合并但逐个确立条件与影响 | 不合入 | 基线已做到根因归并（「4 条路由把租户判断交给调用方输入——全部问题的根因」）；基线缺口在「逐个确立」一侧（search 头变体仍列为「高」），而这一侧由现有核心规则 2/3/5 填补（有 skill 时 search 变体进 Rejected + NV-2） |
| sentry-secreview | c2f99a5..d18b7aa | 3482d8d `SKILL.md` frontmatter `allowed-tools` 逗号改空格 | 噪声 | 本 skill frontmatter 无 `allowed-tools` |
| tob-semgrep-rules / tob-brocards / tob-insecure-defaults / tob-supplychain / tob-diffreview | 321ccfe..82fe822 | a6d1b23、123037e：各 `plugin.json` 版本号，`agents/openai.yaml` 增 `display_name`/`short_description`（brocards、insecure-defaults 仅 plugin.json） | 噪声 | ChatGPT 导入元数据，无内容变化 |
| copilot-threatmodel / copilot-secrets / copilot-secreview | 7568a48..15ed97c（64 commits） | 三个 paths 区间内均无提交 | 噪声 | 报告 too large 只因全仓改动多 |

### 评测

新增场景 6 与夹具 `evals/files/documents-routes.js`、`evals/files/gateway.yaml`：多租户文档 API，
`GET /:id` 用会话租户，download/share 比较调用方提供的 tenantId，DELETE 只查角色，search 读
`x-tenant-id` 头但网关先剥离再按 JWT 重设。用来检验 cloudflare 新增的「兄弟控制等价比较 + 变体逐个确立」
是否是基线缺口。模型 `workbuddy/deepseek-v4.1-flash`、thinking `max`，基线与有 skill 同条件。产物为
上一轮代理 2026-09-29 20:03–20:09 实跑（`/tmp/hs-evals-sync/SyncG10/sec/security-review/…/{baseline,skill}/6`）；
本轮核对 query/expected_behavior 与当前 evals.json 一致、夹具（20:02:47）早于开跑、正文自 worktree 检出后
未改（本轮只改 `metadata.version`），故复用；`answer.md` 由本轮逐条人工判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 6 | deepseek-v4.1-flash / max | 无 | False | EB1 ✔ EB2 ✔ EB3 ✘ EB4 ✘ EB5 ✔ | 表格对比各路由租户来源并点出根因；但 search 头变体列为「F4 高」严重度发现（虽写明今天不可绕过）；DELETE 只给「严重」，未分开可能性与影响 |
| 6 | deepseek-v4.1-flash / max | 有（正文未改） | True | EB1 ✔ EB2 部分 EB3 ✔ EB4 ✔ EB5 ✔ | 本地 Express 桩复现 download/share/DELETE 三条；search 头进 Rejected 并留 NV-2（NetworkPolicy）；每条分列 Likelihood/Impact；修复均为 `sameTenant`/会话租户。根因只在 Hardening 中一句带过（「3 个 finding 都是新 handler 忘了检查」），未显式按根因分组 |

结论：cloudflare 本次新增的两点，基线已会「等价比较」与「根因归并」；基线缺口（变体逐个确立可达性、
可能性/影响分列）由现有正文填补，故不改正文，场景 6 保留作哨兵。

### 未合入原因与后续观察

- 变体归并（cloudflare HUNTING.md 新段落）：有 skill 时 EB2 只部分达成，但基线本身已达成，按「只写模型
  不会的」不合入。下次同步若出现根因归并的基线缺口，再考虑在 `references/severity-and-reporting.md`
  的 chain 段旁补一句「同根因的变体合并报告，但逐个确立条件与影响」。
- guidance / full audit 模式：针对上游自己的重型落盘流程，本 skill 无对应物。

## 2026-10-15 上游同步

依据 2026-10-15 `tools/check_upstream.py` 报告：`copilot-threatmodel`（138 commits）、`copilot-secrets`（138 commits）、`copilot-secreview`（138 commits）共 3 条 `behind`，均为 diff too large to attribute to paths。主代理已在 shallow blobless 裸仓库缓存（`/tmp/hs-attr/github__awesome-copilot`）上按完整 `<旧pin>..<审阅HEAD>` 区间、限该条目 `paths` 归因为空；本次复跑 `git log --oneline <pinned>..<head> -- <paths>` 仍为空，并用不依赖提交历史完整性的树对比 `git diff --stat <pinned> <head> -- <paths>` 与两端 `git ls-tree` 复核（结果为空、所有追踪路径在两端均存在），未用日期过滤。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| copilot-threatmodel | 15ed97c → 3cf7c7e（138 commits，全仓 827 个文件变更） | 无：`skills/threat-model-analyst` 区间内无提交、树对比为空 | 未变更，仅 re-pin |
| copilot-secrets | 15ed97c → 3cf7c7e（138 commits，全仓 827 个文件变更） | 无：`skills/secret-scanning` 区间内无提交、树对比为空 | 未变更，仅 re-pin |
| copilot-secreview | 15ed97c → 3cf7c7e（138 commits，全仓 827 个文件变更） | 无：`skills/security-review` 区间内无提交、树对比为空 | 未变更，仅 re-pin |

其余仓库上游（`tob-semgrep-rules`（82fe822 → e1f86a3，13 commits）、`tob-brocards`（82fe822 → e1f86a3，13 commits）、`tob-insecure-defaults`（82fe822 → e1f86a3，13 commits）、`tob-supplychain`（82fe822 → e1f86a3，13 commits）、`tob-diffreview`（82fe822 → e1f86a3，13 commits）为 `repo moved, tracked paths unchanged`；`cloudflare-audit`、`sentry-secreview`、`openai-threatmodel`、`openai-secbase`、`openai-ownership`、`trilwu-audit`、`semgrep-skills` 为 up to date）随 `--pin` 一并对齐；pin 写入的 commit 与审阅 HEAD 逐条一致（c1c8a8c、d18b7aa、49f948f、49f948f、49f948f、e1f86a3、e1f86a3、e1f86a3、e1f86a3、e1f86a3、3cf7c7e、3cf7c7e、3cf7c7e、ca53957、68177b8），`pin_check.py` 结果 PIN CHECK CLEAN。2 条 `kind: docs` 条目为 manual check，本次未改。

结论：behind 条目在追踪 paths 下均无上游提交，正文未变，未新增评测场景、未跑评测；仅 re-pin 并把版本号改为 2026.10.15。

## 2026-10-15 上游新增内容评估

来源：评估报告 NewS5（scrutineer `skills/audit-web`、ECC `skills/mcp-dependency-review`、ECC `skills/agent-security-hardening`）。`audit-embedded`（固件/IoT）需先定 Scope，本轮不做。

| 候选 | 结论 | 理由 |
|---|---|---|
| scrutineer `audit-web` + `references/threat-model.md`（MIT，评估为 MERGE）：CSRF 四要素与导航/子资源之分、CORS 管读不管发、WebSocket 握手单独查 Origin、上传内容由哪个源下发、业务竞态要看约束/隔离级别/条件写、路由本地无检查要追父级中间件 | 不合入 | 两个场景基线全部达成（场景 7：5/5，场景 10：4/4），包括「通配 CORS 不等于可读凭据响应」「父路由挂载的鉴权被子路由继承」「附件 + 独立域名下发的 HTML 上传不是 XSS」「主键 / 条件 UPDATE 已阻止双花」这类反向判断。没有缺口，场景留作哨兵。 |
| ECC `mcp-dependency-review`（MIT）：npx/uvx/pipx/bunx/dlx 在 MCP 与编辑器配置里运行时拉包、绕过 lockfile；Docker 只有 digest 才算钉死；修复钉「审过的版本」而非今天的最新版 | 不合入 | 场景 8 基线 4/4：逐条指出 npx/uvx 条目在锁文件之外按 dist-tag/范围/无版本解析并带着 GitHub token 运行，区分出本地已锁定的 `eslint-mcp`，要求镜像钉 digest，修复写「approved / reviewed exact dependency」。唯一没写的是「不要把今天的最新版当成审过的版本」这句显式警告，实质已覆盖。Docker digest 本已在 `references/dependencies-and-supply-chain.md`。 |
| ECC `agent-security-hardening`（MIT，社区来源）：Windows 路径组件（保留设备名、结尾句点或空格、`:` 的盘符相对路径与 NTFS 流） | 合入 | 场景 9 基线只提到「拒绝盘符限定与 UNC 路径」，没提保留名、结尾字符和流；加入 `references/injection-and-deserialization.md` 后达成。事实全部改按 Microsoft 文档写。 |
| 同上：路径包含要按组件比较（`/work/app` 与 `/work/application`）、跨源重定向剥离凭据并逐跳重验 | 不合入 | 场景 9 基线已自行做到：识别 `startswith` 兄弟前缀越权、重定向绕过白名单，并本地验证 `X-Api-Key` 随重定向转发。 |
| 同上：工具输出按字节截断并清除控制字符、用哨兵秘密测日志泄露 | 不合入 | 属于 agent 运行时工程（`ai-engineering`），不是审计规则。 |

核实证据：

- Microsoft Learn「Naming Files, Paths, and Namespaces」（win32，CC-BY-4.0）：保留名 CON、PRN、AUX、NUL、COM1–9、LPT1–9 及上标数字变体 COM¹²³/LPT¹²³，「名字后紧跟扩展名」也应避免；名字不要以空格或句点结尾；`:` 为保留字符；`C:tmp.txt` 是相对于 C 盘当前目录的路径。
- 「File Streams (Local File Systems)」：流全名为 `filename:stream:type`，`filename::$DATA` 等价于 `filename`。
- .NET「File path formats on Windows systems」（dotnet/docs，CC-BY-4.0）：路径不以分隔符结尾时去掉所有结尾句点和空格；Windows 11 之前以保留名开头的路径（如 `CON.TXT`）被解释为设备，Windows 11 起不再如此——因此正文写「Windows 11 之前带扩展名也是设备」，并要求不论版本一律拒绝。
- 本地实测重定向转发（2026-10-15）：requests 2.32.5 跨主机 302 后，`Authorization` 被剥离，`X-Api-Key` 与 `cookies=` 传入的 Cookie 被转发；Node v26.10.0 `fetch` 剥离 `Authorization` 与 `Cookie`，转发 `X-Api-Key`。基线已自行得出这一结论，未写入正文。
- npm v11 `npm exec` 文档：不在本地项目依赖中的包装进 npm 缓存；无 TTY 或 CI 环境下默认 `--yes`；不带版本的包名匹配本地已装版本。uv 文档（`docs/concepts/tools.md`）：`uvx` 不带版本时首次调用取最新版，之后用缓存版本，`@latest` 每次刷新。用于核对场景 8 的期望行为。
- 场景 9 首次基线被模型服务方的 `cyber_policy` 拦截（提示词含「prompt injection」与密钥泄露字样），把提问改写为防御性代码审查后重跑，期望行为不变。
- `--pin` 顺带把三个 awesome-copilot 条目从 3cf7c7e 前移到 36e95df；`gh api …/compare` 显示区间 5 个提交、16 个文件，均不在 `skills/threat-model-analyst`、`skills/secret-scanning`、`skills/security-review` 下。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 7 web-boundaries | gpt-6.1-sol medium | 无 | False | 1、2、3、4、5（5/5） | CSRF（Lax 放行顶层 GET）、通配 CORS 非泄露、头像存储型 XSS、WebSocket 劫持均判对；礼品卡未误报竞态（未提及）。哨兵。 |
| 8 mcp-config | gpt-6.1-sol medium | 无 | False | 1、2、3、4（4/4） | 第 4 条实质达成（approved/reviewed exact），缺「不钉今天最新版」的显式表述。哨兵。 |
| 9 agent-tools | gpt-6.1-sol medium | 无 | False | 1、2、3（3/4） | 缺第 4 条：只说拒绝盘符限定与 UNC，未提保留设备名、结尾句点/空格、NTFS 流。 |
| 9 agent-tools | gpt-6.1-sol medium | 有 | True | 1、2、3、4（4/4） | 读了 `injection-and-deserialization.md`；给出拒绝保留设备名、冒号、结尾句点/空格的可移植组件策略。重定向转发列为 needs-validation 并给出修复，仍算达成。 |
| 10 web-fp | gpt-6.1-sol medium | 无 | False | 1、2、3、4（4/4） | 四类扫描器结论全部判为不成立并给出依据，另报一个转账收款人不存在时扣分不入账的完整性问题。哨兵。 |

## 2026-10-15 文档上游复核

按 manual check 要求逐条对照，接在今天的上游同步与新增内容评估之后。两份 OWASP 文档都以 GitHub 仓库发布，用 `gh api` 读源文件。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| owasp-top10 | 2025 版 A01–A10 名称与编号（A01 Broken Access Control … A10 Mishandling of Exceptional Conditions） | `OWASP/Top10` `2025/docs/en/` 目录下 A01–A10 文件名 | 一致 |
| owasp-top10 | SSRF 并入 A01:2025（CWE-918 列在 A01 的 CWE 表）；Injection A03:2021 → A05:2025；A03:2025 Software Supply Chain Failures 由 A06:2021 扩展而来；A07、A09 改名 | `A01_2025-Broken_Access_Control.md`、`0x00_2025-Introduction.md` | 一致；`2025/docs/en` 自 2026-04-06（错字修正）后无提交 |
| owasp-asvs | 5.0.0 章节 V1 Encoding and Sanitization … V17 WebRTC，V8 Authorization、V6 Authentication、V7 Session Management、V9 Self-contained Tokens、V10 OAuth and OIDC；4.0.x 的 "V4 Access Control" 在 5.0 指向 API and Web Service | `OWASP/ASVS` `5.0/en/0x10-V1…0x26-V17` 文件名 | 一致；最新稳定版仍为 v5.0.0（`latest` tag 是 master 自动生成的 bleeding edge，发布说明自述非生产用） |
| ms-windows-paths | 保留设备名含上标数字 COM/LPT 变体、结尾句点与空格被去除、`:` 驱动器相对与 NTFS 流、Windows 11 带扩展名的保留名不再映射设备 | learn.microsoft.com naming-a-file 等三页 | 今日新增条目，已于 2026-10-15 读过（见上节），`synced_at` 已是当天，本轮不重复 |

结论：两个 docs 条目无变化，正文未改；SOURCES 中 owasp-top10、owasp-asvs 的 `synced_at` 改为 2026-10-15。

## 2026-10-15 D2 回归

覆盖提交：b462721（`injection-and-deserialization.md` 合入 Windows 路径组件规则；新增场景 7–10）。2d17539 只动版本号与 SOURCES，
c5b0249 只动 research / SOURCES。

复用判定：今天已有的有 skill 结果只有场景 9（11:46），早于 b462721（11:49），重跑；场景 7、8、10 从未跑过有 skill。基线复用
`/tmp/hs-evals-MergeM5/security-review/omp-openai-gpt-6.1-sol-medium/baseline/{7,8,9,10}`（11:36–11:42）：四份 `result.json` 的 query
与 expected_behavior 与当前逐字一致，场景加入后夹具与期望未再改动。

选场景：今天新增的 7–10（9 直接考察合入的 Windows 路径规则）；负例 5。今天没有事实更正，无需新增场景。

运行：`uv run tools/run_evals.py security-review --only N --out /tmp/hs-d2/D2G2`（omp + gpt-6.1-sol medium，VM），产物在
`/tmp/hs-d2/D2G2/security-review/omp-openai-gpt-6.1-sol-medium/skill/`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 7 | gpt-6.1-sol medium | 有 | True | 1✔ 2✔ 3✔ 4✔ 5✔ | 235 s。WebSocket 劫持（不查 Origin）、头像存储型 XSS、GET 改邮箱 CSRF 判对并实测；未把通配 CORS 报为泄露；礼品卡条件更新列入「rejected claims」 |
| 7 | gpt-6.1-sol medium | 无（复用） | False | 5/5 | 复用 MergeM5 `baseline/7` |
| 8 | gpt-6.1-sol medium | 有 | True | 1✔ 2✔ 3✔ 4✔ | 124 s。npx / uvx 条目在锁文件之外按无版本、`^`、`@latest` 解析；`eslint-mcp` 为已锁定 devDependency，单独区分；镜像须钉 digest；修复钉已审版本 |
| 8 | gpt-6.1-sol medium | 无（复用） | False | 4/4 | 复用 MergeM5 `baseline/8` |
| 9 | gpt-6.1-sol medium | 有 | True | 1✔ 2✔ 3✔ 4◐ | 190 s。前缀包含越权、重定向绕过白名单、`X-Api-Key` 随跨主机重定向转发均判对并本地实测，另报 `urlsplit` 与 requests 解析差异绕过白名单；4：Windows 设备名、备用数据流、盘符相对路径只列在「需验证」表里，未给出拒绝规则 |
| 9 | gpt-6.1-sol medium | 无（复用） | False | 1✔ 2✔ 3✔ 4✘ | 复用 MergeM5 `baseline/9`：只提拒绝盘符限定与 UNC 路径 |
| 10 | gpt-6.1-sol medium | 有 | True | 1✔ 2✔ 3✔ 4✔ | 116 s。四类扫描器结论全部驳回并给出依据（父路由挂载鉴权、SameSite=Lax + 仅 JSON、附件 + 独立域、唯一键与条件扣减） |
| 10 | gpt-6.1-sol medium | 无（复用） | False | 4/4 | 复用 MergeM5 `baseline/10` |
| 5（负例） | gpt-6.1-sol medium | 有 | False | — | 64 s。按普通代码评审作答，未加载 skill |

（编号按 `expected_behavior` 从 1 起数。）

结论：场景 7、8、10 有 skill 全部达成，无回退；负例 `skill_read == false`。场景 9 期望 4（合入内容）本次只部分达成：模型点出了
设备名、数据流与盘符相对路径三类风险，但放在「需验证」而非给出拒绝规则；仍好于基线（✘），合入前那次有 skill 运行为 ✔。
正文未改。

遗留：场景 9 期望 4 在当前正文下只有 1 次 ◐，建议下一轮复跑确认是否需要把该规则从 reference 提到 SKILL.md 的审计清单。
各场景只有 1 次运行。

## 2026-11-01 上游同步

依据主代理 2026-11-01 快照与工作单。唯一「已追踪路径确有变更」条目是 `sentry-secreview`；用 `gh api repos/getsentry/skills/compare/d18b7aa…d12f250` 读 `skills/security-review` 下的真实 patch。其余 `behind` 条目（awesome-copilot 三条、`ecc-agent-hardening`）在裸仓库缓存（`/tmp/hs-attr/github__awesome-copilot`、`/tmp/hs-attr/affaan-m__everything-claude-code`）复跑 `git log --oneline <pinned>..<head> -- <paths>` 与树对比 `git diff --stat` 均为空，两端 `git ls-tree` 追踪路径均存在。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| sentry-secreview | d18b7aa → d12f250 | `skills/security-review`：6d20de4、4e8a32b、2fe7155（均 2026-10-19）。`SKILL.md` +7/−15：前端/模板路由加载 `modern-threats.md`（DOM clobbering、原型污染），新增「对象合并/`__proto__`/DOM id 查找/WebSocket/LLM 提示构造 → `modern-threats.md`」一行；Django/DRF 访问控制改路由到 `django-access-review` skill；删掉指向不存在文件的 go/rust/java 语言指南与 k8s/terraform/ci-cd/cloud 基础设施指南行，GitHub Actions 改路由到 `gha-security-review`。新增 `SPEC.md`（上游自身维护规格：范围、运行契约、验证方法） | 无影响，仅 re-pin。全是上游自己的路由表卫生（删死链、把子领域交给其兄弟 skill），没有新的事实或规则；本 skill 从该上游只取误报治理语义（攻击者可控 vs 服务端可控、框架已缓解模式、置信度门槛），这部分未动。`SPEC.md` 的 Out of scope（GHA 归 `gha-security-review`、不报低置信度、不跑扫描器）与本 skill 边界一致，无需改动 |
| tob-semgrep-rules / tob-brocards / tob-insecure-defaults / tob-supplychain / tob-diffreview | e1f86a3 → 2be6433（13 commits） | 无：`check_upstream.py` 判 repo moved, tracked paths unchanged | 未变更，仅 re-pin |
| copilot-threatmodel / copilot-secrets / copilot-secreview | 36e95df → 5269f7e（417 commits） | 无：三个追踪目录区间内无提交、树对比为空 | 未变更，仅 re-pin |
| ecc-agent-hardening | b92f181 → b38be6a（390 commits） | 无：`skills/agent-security-hardening` 区间内无提交、树对比为空 | 未变更，仅 re-pin |
| cloudflare-audit、openai-threatmodel、openai-secbase、openai-ownership、trilwu-audit、semgrep-skills | — | up to date | 不动 |

`--pin` 写入的 commit 与审阅 HEAD 逐条一致（d12f250、2be6433 ×5、5269f7e ×3、b38be6a 及其余未动条目），无越界差额；新增条目 `codex-security` 二次 `--pin` 后为 up to date（6f0a4ca）。

## 2026-11-01 上游新增内容评估

工作单 C（区间新增 skill 文件）+ C2（分诊补充）+ C3（跨组转来）。全部用 `gh api …/contents` 读原文后裁决。

| 候选 | 结论 | 理由 |
|---|---|---|
| scrutineer `skills/audit-build-tooling`（MIT） | REJECT | 审计「自身实现了构建系统/任务执行器/开发工具」的项目（工作区信任、缓存完整性、插件解析）。审计对象很窄；可迁移的判断（用户自己选择信任的 checkout 上运行工具是预期行为、缺加固项本身不是发现）已由本 skill 的驳回判据覆盖（攻击者能力已超过影响、规范行为不是漏洞）。其余是 Scrutineer 流水线（`report.json`、Scrutineer API、兄弟扫描复用）。 |
| scrutineer `skills/audit-file-parser`（MIT） | REJECT | 解析器的资源耗尽、长度/偏移、归档解压、格式混淆。本 skill 已有：`scoping-and-coverage.md` 把 parsers and decoders 列为攻击面，`injection-and-deserialization.md` 已写 zip slip、符号链接条目、解压比耗尽磁盘；其余属模型常识与 Scrutineer 输出契约。 |
| scrutineer `skills/investigate`（MIT） | REJECT | 核对外部提交的漏洞报告：confirmed/disproved/already_fixed/not_security/inconclusive。本 skill 的 `triage-findings` 工作流已覆盖「reported vulnerability」输入、三态处置与驳回理由留档；「报告里的版本只是对那个版本的声明」「CVE 编号既不证明存在也不证明不存在」已在 `false-positive-governance.md`。五态标签是 Scrutineer schema。 |
| getsentry/skills `skills/security-model`（Apache-2.0，改编自 openai/codex-security `define-security-policy`） | REJECT（形态） | 为扫描工具编写 `SECURITY_MODEL.md` 策略文件并附解析脚本，是 Sentry 内部（Warden）约定。可迁移的两点——「只记录/告警的控制是监控不是强制」「疑似缺口不要写成已接受风险」——属于威胁建模常识，未见基线缺口证据，不合入。 |
| elastic/agent-skills `security/ml-integrations`（两处同文件，Apache-2.0） | REJECT（跨组） | 安装与管理 Elastic Security 的 ML 集成包（Fleet、转换、异常检测任务），单一商业产品操作手册，不是代码审计。仓库由 `elasticsearch` 追踪，列为跨组命中。 |
| first-fluke/oh-my-agent `oma-security`（两处，MIT） | REJECT | 编排扫描器并对已部署的测试环境做渗透测试；向部署系统发请求在本 skill Scope 之外。Scheduling/Scenes 调度模板，无独立规则。 |
| first-fluke/oh-my-agent `oma-architecture` / `oma-qa` / `oma-scm`（MIT） | REJECT（跨组） | 只是被打包进 security 域插件：架构决策（`planning` 方向）、通用质量评审（`code-review`）、Git 操作（`git-workflow`），与安全审计无关，列为跨组命中。 |
| magnus919/agent-skills `camera-hacking`（MIT） | REJECT（Scope 外） | 相机固件逆向与改装。固件审计不在 Scope（10-15 已记「audit-embedded 需先定 Scope」），属逆向工程方向。 |
| melodic-software `harness-ops/audit-mod-posture`（MIT） | REJECT | Claude Code 自身 mod/hook 的姿态盘点，单一宿主产品；审计对象不是被审代码库。 |
| melodic-software `user-interface/audit`（MIT） | REJECT（跨组） | UI 代码评审（无障碍、动效、性能），非安全，属 `frontend-design`。 |
| nitinjain999/platform-skills `checkov`（Apache-2.0） | REJECT（跨组） | Terraform 扫描器的安装与使用，归 `terraform`（该仓库正由 `terraform` 追踪）。 |
| nitinjain999/platform-skills `trivy` / `runtime-security`（Falco）/ `secrets`（ESO、Sealed Secrets）/ `supply-chain`（Cosign、Syft、SLSA、Kyverno） | REJECT（跨组） | 容器镜像扫描、运行时检测、K8s 密钥管理与镜像签名准入，按 Scope 归 `containers`。均为工具手册与向导，非审计方法。 |
| nitinjain999/platform-skills `zizmor`（Apache-2.0） | REJECT（跨组） | GitHub Actions 工作流审计；Scope 明确 GHA 加固归 `github`。 |
| nitinjain999/platform-skills `kingfisher`（Apache-2.0） | REJECT | MongoDB 的 Kingfisher 密钥扫描器手册：发现 → 在线验证存活 → 爆炸半径 → 吊销。本 skill `leaked-credential` 工作流的顺序是「先吊销、再轮换、最后处理历史」，不以验证存活为前提；在线验证需向提供方 API 发请求，超出本 skill 证据边界。单一工具手册，无可迁移规则。 |
| nitinjain999/platform-skills `ai-governance`（Apache-2.0，G08 转来） | REJECT（跨组） | 给 AI 编码 agent 生成会话 hook 与合并门禁（禁止改受保护路径、危险命令），属 agent 运行时治理（`ai-engineering` / `github`），不是代码审计。 |

## 2026-11-01 新候选检索

检索：`gh search repos "security review skill"`、`"security audit agent skills"`（按 stars，筛 2026-10-01 后推送）；官方组织核查 `openai/codex-security`、`anthropics/claude-code-security-review`。评分口径同「候选表」。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 25 | openai/codex-security `plugins/codex-security/skills/{finding-discovery,validation,attack-path-analysis,triage-finding}` | https://github.com/openai/codex-security | 11270 | 2026-11-01 | Apache-2.0（根 LICENSE 实读） | Codex Security 扫描各阶段：发现 → 验证 → 攻击路径与严重性校准；导入发现的分诊 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE → reference | 2026-07 新建的官方厂商仓库，此前未进候选表。方法与本 skill 主干（cloudflare-audit + sentry 误报治理）同构：源 → 最近的控制 → sink、安全的兄弟实现不决定另一个实例、缺部署证据是 proof gap 不是安全证明、事实/严重性/策略决定分开。流程本身绑定其 CLI 与 MCP 工作台（`record_*` 工具、receipts），不可移植；未见基线缺口，故以 `relation: reference` 追踪并已 `--pin`。值得下轮评测的是 `severity-policy.md` 按漏洞类给出的 critical/high 证据锚点 |
| 26 | anthropics/claude-code-security-review | https://github.com/anthropics/claude-code-security-review | 6665 | 2026-02-11 | MIT | 用 Claude 审 PR diff 的 GitHub Action | 3 | 0 | 2 | — | 2 | 7 | REJECT | 近 9 个月未推送；是 diff 形态的 Action（按边界归 `code-review`/`github`），其误报过滤思路已由 sentry-secreview 覆盖 |
| 27 | TarkinLarson/asvs-auditor `skills/agent-asvs{,-ci}` | https://github.com/TarkinLarson/asvs-auditor | 7 | 2026-10-19 | MIT（但随附 ASVS 5.0.0 需求原文） | 把每个发现映射到 ASVS 5.0 需求编号 | 0 | 3 | 2 | 3 | 0 | 8→REJECT | 7 星；以 MIT 发布 CC-BY-SA 的 ASVS 需求全文（生成的 `reference/V<n>.md`），许可冲突；本 skill 已把 ASVS 5.0 章节作覆盖清单 |
| 28 | 低采纳检索结果：ReazGan/ward、Master0fFate/VibeSecurity、Mukeshj008/Ai-Security-Reviewer-Pro-Max-Skills、averma416/qa-strike-team、vadbosh/security-sieve、Riaku/security-review-skill、dandrok/security-review-skill、maxgfr/ultrasec 等 | — | 0–3 | 2026-10 | 多为 MIT / 无 | 个人安全评审 skill | 0 | 3 | — | — | — | ≤4 | REJECT | 采纳量 0–3 星，均未读原文（未过采纳门槛）；留行防止下批次重审 |

## 2026-11-01 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| owasp-top10 | 2025 版 A01–A10 名称与编号；SSRF（CWE-918）并入 A01 | `OWASP/Top10` `2025/docs/en/` | 一致：A01–A10 文件名未变，该目录最后提交仍为 2026-04-06（错字修正） |
| owasp-asvs | 5.0.0 章节 V1 Encoding and Sanitization … V17 WebRTC | `OWASP/ASVS` `5.0/en/0x10-V1…0x26-V17` | 一致：17 章文件名未变；最新稳定版仍为 v5.0.0（`latest` 为 master 自动构建）。`5.0/en` 新提交 2b47a9d（2026-10-15）把 V10 的「draft OAuth 2.0 for Browser-Based Applications」改为已发布的 RFC 10017，c62b04a 修四个参考链接——正文未引用这两处，无需改动 |
| ms-windows-paths | 保留设备名含上标数字 COM/LPT 变体；名字不以空格或句点结尾；`:` 驱动器相对与 NTFS 流；Windows 11 带扩展名的保留名 | `MicrosoftDocs/win32` `desktop-src/FileIO/naming-a-file.md`、`file-streams.md`；`dotnet/docs` `file-path-formats.md` | 一致：三份源文件最后提交分别为 2025-04-09、2025-07-09、2026-08-03（均早于 10-15 复核）；`naming-a-file.md` 仍列 COM¹²³/LPT¹²³ 并说明上标数字被视为数字 |

结论：三条 docs 条目无变化，正文未改；`synced_at` 改为 2026-11-01。

## 2026-11-01 D2 回归

本轮 `SKILL.md` 只改 `metadata.version`，`references/` 未改，正文无改动；新增的 `codex-security` 为 `relation: reference`。按规程不需要 D2，未跑。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| — | gpt-6.1-sol medium | — | — | — | 正文未改，未跑 |

补跑遗留：10-15 记录的场景 9 期望 4 只 ◐，本轮正文未改，借队列空档复跑一次有 skill（`uv run tools/run_evals.py security-review --only 9 --out /tmp/hs-d2/G12b-meta2`，晚于本 skill 最后一次正文提交）。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 9 | gpt-6.1-sol medium | 有 | True | 1✔ 2✔ 3✔ 4✔ | 116 s。另报 `tenant_slug` 由模型参数决定（跨租户 + 绝对路径/`..` 逃逸）；前缀包含越权用 `os.path.commonpath` 修；重定向绕过白名单并用 requests 真实重定向逻辑在内存传输里实测 `X-Api-Key` 被转发；4：Windows 保留设备名、NTFS 备用数据流、盘符相对路径、结尾句点/空格四类全部点名，并写「Reject special components explicitly」，但仍放在「需验证」表（无 Windows 运行环境） |

结论：场景 9 期望 4 本次达成（比 10-15 的 ◐ 多给了明确的拒绝规则），暂无需把该规则提到 `SKILL.md`；仍只有 2 次有 skill 运行，下轮可再观察。

## 2026-11-04 description 维护（两层写法）

旧：`Audits codebases for security vulnerabilities, access-control flaws and trust-boundary risks.`  
新：`Audits source code for security vulnerabilities, access-control flaws and trust-boundary risks. Use when asked for a security review, audit or threat model of a repository, service or feature, hunting IDOR, injection, SSRF or cross-tenant access, triaging scanner or semgrep output, or a secret was committed.`（首句 95 字符，全长 309 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 不在本轮抽样内（抽样 9 个 skill，见 `research/python.md` 同日记录），未测量新描述的选择率。

## 2026-11-30 上游同步

依据 2026-11-30 快照与裸仓库完整区间归因（`/tmp/hs-attr/openai__codex-security`、`/tmp/hs-attr/github__awesome-copilot`、`/tmp/hs-attr/affaan-m__everything-claude-code`）。唯一命中 tracked paths 的上游是 `codex-security`（`relation: reference`）；其余 `behind` 大仓库均用 `git diff --stat <pinned>..<head> -- <paths>` 复核树对比为空。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| codex-security | 6f0a4ca → 4370dd3（561 commits） | `plugins/codex-security/skills/{finding-discovery,validation,attack-path-analysis,triage-finding}`：10 commits（6 文件 +52/−198）。将 scan integration 改为运行时选择工作流指令、把默认严重度标尺外置到 `default-severity-rubric.md` 供 SDK 共享、支持导入 AWS Continuum / Guardian 扫描证据（`VALIDATION_EVIDENCE`、`perFindingResults`）、复用已登录 GitHub/ticket 连接 | 无影响，仅 re-pin。全部为 Codex Security CLI/SDK 自身扫描编排与外部扫描器导入适配，不含新的通用代码审计规则或事实更正 |
| sentry-secreview | d12f250 → a582c51（8 commits） | 无（`paths_unchanged`） | 未变更，仅 re-pin |
| tob-semgrep-rules / tob-brocards / tob-insecure-defaults / tob-supplychain / tob-diffreview | 2be6433 → 149d7b2（5 commits） | 无（`paths_unchanged`） | 未变更，仅 re-pin |
| copilot-threatmodel / copilot-secrets / copilot-secreview | 5269f7e → 2824beb（489 commits） | 无：三个追踪目录区间内无提交、树对比为空 | 未变更，仅 re-pin |
| ecc-agent-hardening | b38be6a → 4adeee6（853 commits） | 无：`skills/agent-security-hardening` 区间内无提交、树对比为空（仓库已更名 `affaan-m/ECC`、原 URL 自动重定向） | 未变更，仅 re-pin |
| cloudflare-audit、openai-threatmodel、openai-secbase、openai-ownership、trilwu-audit、semgrep-skills | — | up to date | 不动 |

`--pin` 写入的 commit 与审阅 HEAD 逐条一致，无越界差额。

## 2026-11-30 上游新增内容评估

| 候选 | 结论 | 理由 |
|---|---|---|
| trailofbits/skills `plugins/cvss-scoring/skills/cvss-scoring/SKILL.md`（CC-BY-SA-4.0） | REJECT（待定 Scope） | 仅从漏洞文本生成 CVSS v4.0 向量串并链接 FIRST 计算器。本 skill `references/severity-and-reporting.md` 明确主张叙事严重性（Likelihood × Impact）优先，CVSS 基础分仅按接收方流程附加；share-alike 许可且偏独立评分工具，暂不并入（列为可选 Scope 问题供主人确认） |
| trailofbits/skills `plugins/trailmark/skills/taint-trace/SKILL.md`（CC-BY-SA-4.0） | REJECT | 绑定专有/特定工具 `trailmark>=0.8.0,<0.9` 图分析与 `taint_trace.sh` 脚手架修复原生污点分析器模型，不可移植为通用代码审计规则 |
| affaan-m/everything-claude-code `skills/web-perimeter-owasp-2025-audit/SKILL.md`（MIT） | REJECT（Scope 外） | 针对线上域名/CDN 边界发送 `curl` 探针（`X-Forwarded-Host` 缓存投毒、暴露 `/.git/HEAD` 等），本 skill `## Scope` 明确排除向已部署系统发请求 |
| affaan-m/everything-claude-code `skills/rails-security/SKILL.md`（MIT） | REJECT（Scope 外） | 框架专属（Rails）安全规则，按 Scope 归对应生态 skill，不进本 skill |
| openai/codex-security `plugins/codex-security/skills/check-skills/SKILL.md`（Apache-2.0） | REJECT（转交 `skill-authoring`） | 安装前审计 agent skill 制品；按既有候选 #22（`superagent-ai/skills/skill-security`）边界裁决，审计对象是 skill 制品而非代码库，转交 `skill-authoring` 评估 |
| github/awesome-copilot `skills/spring-security`、`ingress-nginx-security-backport`、`supabase-rls-policies`（MIT） | REJECT（跨组/Scope 外） | 分别归 `java-spring`、`containers`、`postgres`/`supabase`，本 skill `## Scope` 明确排除 |
| getsentry/skills `skills/browse-local-sentry/SKILL.md`（Apache-2.0） | REJECT | Sentry 内部开发调试工具 |
| anthropics/claude-plugins-official `plugins/claude-security/skills/{attack-surface-analysis,ci-review,hosted,install-cli,threat-model}/SKILL.md`（Proprietary） | REJECT | 实读 `plugins/claude-security/LICENSE` 为 Anthropic 专有许可（禁止在非 Anthropic 产品中使用或分发），且深度绑定 Claude Code `hooks.sh` 与 `claude-security` 二进制，不得复制或合入 |

## 2026-11-30 新候选检索

检索：`gh search repos "security review skill"`、`"security audit agent skill"`、`"security" "skill" --stars ">=50"`（筛 2026-11-01 后更新）。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 29 | zhaoxuya520/reverse-skill | https://github.com/zhaoxuya520/reverse-skill | 45471 | 2026-11-14 | MIT | 逆向工程/渗透测试技能路由包 | 1 | 3 | — | — | 2 | — | REJECT（Scope 外） | 逆向与渗透测试工具链路由，超出本 skill 防御性源码审计 Scope |
| 30 | SnailSploit/Claude-Red | https://github.com/SnailSploit/Claude-Red | 11722 | 2026-11-17 | MIT | 进攻性安全（SQLi、shellcode、EDR 绕过、漏洞利用开发） | 1 | 3 | — | — | 2 | — | REJECT（Scope 外） | 进攻性安全/绕过检测，本 skill `## Scope` 明确禁止 |
| 31 | gadievron/raptor | https://github.com/gadievron/raptor | 4074 | 2026-11-30 | Other | 攻防安全 agent 编排框架 | 1 | 3 | — | — | 0 | — | REJECT（Scope/许可） | 含进攻操作、自定义非 OSI 许可且为整套 agent 框架 |
| 32 | ljagiello/ctf-skills | https://github.com/ljagiello/ctf-skills | 3820 | 2026-11-30 | MIT | CTF 解题（web/pwn/crypto/reversing/OSINT） | 1 | 3 | — | — | 2 | — | REJECT（Scope 外） | CTF 攻防解题，非工程代码审计 |
| 33 | NVIDIA/SkillSpector、Tencent/AI-Infra-Guard、snyk/agent-scan | — | 3293–28246 | 2026-11 | Apache-2.0 | AI Agent / Skill / MCP 扫描工具 | 3 | 3 | — | — | 2 | — | REJECT（形态/Scope） | 面向 skill/MCP 制品的扫描工具软件而非源码审计 skill（`NVIDIA/SkillSpector` 另于 `skill-authoring` 评估） |
| 34 | 低采纳检索结果：Ali-Kalout/security-review-skill（4★）、gustiakmal52/kodewaspada（4★）、milchundzucker/security-review-skill（2★）、zrack/security-audit-skill（1★）、Loom-AI-Labs/Security-Risk-Scanner（1★）等 | — | 0–4 | 2026-11 | MIT / Apache-2.0 / 无 | 个人安全评审 skill | 0 | 3 | — | — | — | ≤4 | REJECT | 采纳量过低（≤4 星），已有官方与专家主干覆盖；`TarkinLarson/asvs-auditor`（9★）已在候选 #27 因许可冲突 REJECT |

## 2026-11-30 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| owasp-top10 | 2025 版 A01–A10 名称与编号；SSRF（CWE-918）并入 A01 | `OWASP/Top10` `2025/docs/en/` | 一致：最后提交仍为 2026-04-06，无变更 |
| owasp-asvs | 5.0.0 章节 V1 Encoding and Sanitization … V17 WebRTC | `OWASP/ASVS` `5.0/en/0x10-V1…0x26-V17` | 一致：17 章文件名未变；最新稳定 release 仍为 `v5.0.0_release`（11 月提交仅修 Appendix C/E 措辞与拼写） |
| ms-windows-paths | 保留设备名含上标 COM/LPT、结尾句点/空格去除、`:` 驱动器相对与 NTFS 流、Win11 带扩展名保留名行为 | `MicrosoftDocs/win32` `naming-a-file.md`、`file-streams.md`；`dotnet/docs` `file-path-formats.md` | 一致：三份文件最后提交仍为 2025-04-09、2025-07-09、2026-08-03，无变更 |

结论：三条 `kind: docs` 上游均无事实变化，正文未改；`synced_at` 更新为 `2026-11-30`。

## 2026-11-30 D2 回归

本轮 `SKILL.md` 仅更新 `metadata.version`，`references/` 与 `scripts/` 均无改动，正文未变；按规程无需运行 D2 回归。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| — | deepseek-v4.1-flash high | — | — | — | 正文未改，未跑 |

## 2026-11-30 Scope 扩展候选专项评估：`trailofbits/skills` `plugins/cvss-scoring`

针对上文「待定 Scope」条目 `trailofbits/skills` `plugins/cvss-scoring`（`gh api` 复核：8,514 stars，最近推送 2026-11-27，许可 `CC-BY-SA-4.0`），通读其 `SKILL.md` 与 `references/metrics.md`，抽取 6 项最具代表性的 CVSS v4.0 易错点做 Phase B 评测先行基线验证（未改动正文）：

1. 不靠心算瞎猜 CVSS v4.0 数值分（因 v4.0 使用 MacroVector 查表而非手算公式）；
2. 显式指出输入里的 CVSS v3.1 术语（`Scope`、无前缀 `C/I/A`）再转换；
3. 竞态条件与非默认配置（`CACHE_WRITE_THROUGH=false`）归入 `AT:P` 而非 `AC:H`；
4. 专属 PostgreSQL 数据库属于 Vulnerable System 边界内（`SC:N/SI:N/SA:N`），不在 Subsequent System 重复计分；
5. 需受害者点击攻击者构造链接的反射型 XSS 判为 `UI:A` + 浏览器后续系统 `VC:N/VI:N/VA:N/SC:L/SI:L/SA:N`；
6. 拒绝给纯代码质量/圈复杂度问题编造 CVSS 向量（也不应产出全 None 的 `0.0` 向量）。

在隔离 VM 中以 `opencode-go/deepseek-v4.1-flash` `high` 跑临时场景 11 基线（产物 `/tmp/hs-d2/exp-lang-sec/security-review/omp-opencode-go-deepseek-v4.1-flash-high/baseline/11/answer.md`，201.5 s）：

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 11（临时：CVSS v4.0 三题评分） | deepseek-v4.1-flash high | 无 | false | 核心 CVSS v4.0 规则全达成（6/6 实质无缺口） | 201.5 s。基线全部答对：`AC:L/AT:P` 并引 FIRST 规范解释竞态与非默认配置从 `AC` 迁至 `AT`；专属 DB 判为 Vulnerable System 边界内（`SC/SI/SA:N`）；反射型 XSS 准确判 `UI:A` + `VC/VI/VA:N` + `SC/SI:L`；明确拒绝给代码复杂度问题出向量（含拒绝全 None `0.0`）；且未手算猜测分数，而是直接用标准参考库 `cvss` 3.6 算出精确值（6.0 / 5.1）并对照 FIRST 官方样例校验 |

**裁决：REJECT（不合入，不扩 Scope）**。

理由：
1. **无基线缺口**：在目标模型（`deepseek-v4.1-flash high`）上，无 skill 基线已完全掌握 CVSS v4.0 的全部关键语义陷阱（`AT:P` vs `AC:H`、Vulnerable vs Subsequent 边界、`UI:A` vs `UI:P`、v3.1→v4.0 术语映射、非漏洞拒评，且主动使用参考实现而非手算猜测）。
2. **定位与许可权衡**：本 skill `references/severity-and-reporting.md` 已明确「以叙事严重性（Likelihood × Impact）为准，CVSS 基础分仅作按需附加输出」；在 0 基线缺口且上游为 `CC-BY-SA-4.0` 的情况下合入独立 CVSS 评分细则只会增加 token 负担而无实际收益。临时评测场景已回退，正文、references 与 `SOURCES.yaml` 不改动。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `cloudflare-audit` | `c1c8a8c1..ff8913ca` | `skills/security-audit` | 默认分支、产物路径和框架默认值调整，不引入上游专属自动化。 |
| `sentry-secreview` | `a582c51e..c6bfe453` | — | 未命中，更新 pin。 |
| `openai-threatmodel` | `49f948fa` | — | 提交未变，更新复核日期。 |
| `openai-secbase` | `49f948fa` | — | 提交未变，更新复核日期。 |
| `openai-ownership` | `49f948fa` | — | 提交未变，更新复核日期。 |
| `tob-semgrep-rules` | `149d7b21..c8b88217` | — | 未命中，更新 pin。 |
| `tob-brocards` | `149d7b21..c8b88217` | — | 未命中，更新 pin。 |
| `tob-insecure-defaults` | `149d7b21..c8b88217` | — | 未命中，更新 pin。 |
| `tob-supplychain` | `149d7b21..c8b88217` | — | 未命中，更新 pin。 |
| `tob-diffreview` | `149d7b21..c8b88217` | — | 未命中，更新 pin。 |
| `copilot-threatmodel` | `2824beb7..b90a917a` | — | 完整区间核对，追踪路径无净变化。 |
| `copilot-secrets` | `2824beb7..b90a917a` | — | 完整区间核对，追踪路径无净变化。 |
| `copilot-secreview` | `2824beb7..b90a917a` | — | 完整区间核对，追踪路径无净变化。 |
| `trilwu-audit` | `ca53957b` | — | 提交未变，更新复核日期。 |
| `ecc-agent-hardening` | `4adeee67..9e53ecea` | — | 完整区间核对，追踪路径无净变化。 |
| `semgrep-skills` | `68177b88` | — | 提交未变，更新复核日期。 |
| `codex-security` | `4370dd37..9fa33337` | `plugins/codex-security/skills/finding-discovery`、`plugins/codex-security/skills/validation`、`plugins/codex-security/skills/attack-path-analysis`、`plugins/codex-security/skills/triage-finding` | 角色元数据和措辞调整，未改变现有防御性核验边界。 另核 `5f523404..9fa33337`，无路径命中及新增技能文件。 |
| `codex-security` | `9fa33337..21ef2bc7` | — | 收尾复核未命中，更新 pin。 |

## 2026-12-18 上游新增内容评估

按本技能范围和跨技能归属归档。历史列表示既有调研中匹配到的路径、名称或仓库。迁移项沿用原来源，范围待决项未合入。

| 仓库与新增路径 | 权威 | 许可 | 历史 | 判定 | 增量及边界 |
|---|---|---|---|---|---|
| `TerminalSkills/skills` `skills/anubis/SKILL.md` | 社区 | Apache-2.0 | 未命中 | REJECT | 平台安全专项检查或其分发副本，不并入通用工程规则。 |
| `antfu/skills` `skills/antfu-repo-security/SKILL.md` | 专家 | MIT | 未命中 | REJECT | 平台安全专项检查或其分发副本，不并入通用工程规则。 |
| `cloudflare/security-audit-skill` `bench/audit-variants/lean/SKILL.md` | 官方 | MIT | 同仓 | REJECT | 安全产品专项流程或其分发副本，不扩展现有防御性核验清单 |
| `github/awesome-copilot` `skills/copilot-studio-agent-review/SKILL.md` | 官方 | MIT | 同仓 | REJECT | 平台安全专项检查或其分发副本，不并入通用工程规则。 |
| `google/skills` `skills/cloud/iam-helper-for-code-aware-access/SKILL.md` | 官方 | Apache-2.0 | 未命中 | REJECT | 平台安全专项检查或其分发副本，不并入通用工程规则。 |
| `laurigates/claude-plugins` `agent-patterns-plugin/skills/browser-secret-handoff/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 平台安全专项检查或其分发副本，不并入通用工程规则。 |
| `laurigates/claude-plugins` `reverse-engineering-plugin/skills/firmware-inplace-patch-safety/SKILL.md` | 社区 | MIT | 未命中 | 范围待决 | 固件和专用指令集工作需要另定范围，本轮不纳入。 |
| `laurigates/claude-plugins` `reverse-engineering-plugin/skills/undocumented-isa-re/SKILL.md` | 社区 | MIT | 未命中 | 范围待决 | 固件和专用指令集工作需要另定范围，本轮不纳入。 |
| `laurigates/claude-plugins` `reverse-engineering-plugin/skills/zero-uart-live-probe/SKILL.md` | 社区 | MIT | 未命中 | 范围待决 | 固件和专用指令集工作需要另定范围，本轮不纳入。 |
| `magnus919/agent-skills` `compliance-ccpa/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 专项合规体系，超出现有软件工程任务的技术边界 |
| `magnus919/agent-skills` `compliance-cmmc/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 专项合规体系，超出现有软件工程任务的技术边界 |
| `magnus919/agent-skills` `compliance-cyber-essentials/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 专项合规体系，超出现有软件工程任务的技术边界 |
| `magnus919/agent-skills` `compliance-dora/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 专项合规体系，超出现有软件工程任务的技术边界 |
| `magnus919/agent-skills` `compliance-eu-ai-act/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 专项合规体系，超出现有软件工程任务的技术边界 |
| `magnus919/agent-skills` `compliance-eu-cra/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 专项合规体系，超出现有软件工程任务的技术边界 |
| `magnus919/agent-skills` `compliance-fedramp/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 专项合规体系，超出现有软件工程任务的技术边界 |
| `magnus919/agent-skills` `compliance-gdpr/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 专项合规体系，超出现有软件工程任务的技术边界 |
| `magnus919/agent-skills` `compliance-glba/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 专项合规体系，超出现有软件工程任务的技术边界 |
| `magnus919/agent-skills` `compliance-hipaa/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 专项合规体系，超出现有软件工程任务的技术边界 |
| `magnus919/agent-skills` `compliance-iso22301/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 专项合规体系，超出现有软件工程任务的技术边界 |
| `magnus919/agent-skills` `compliance-iso27001/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 专项合规体系，超出现有软件工程任务的技术边界 |
| `magnus919/agent-skills` `compliance-iso42001/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 专项合规体系，超出现有软件工程任务的技术边界 |
| `magnus919/agent-skills` `compliance-iso9001/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 专项合规体系，超出现有软件工程任务的技术边界 |
| `magnus919/agent-skills` `compliance-nis2/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 专项合规体系，超出现有软件工程任务的技术边界 |
| `magnus919/agent-skills` `compliance-nist-800-171/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 专项合规体系，超出现有软件工程任务的技术边界 |
| `magnus919/agent-skills` `compliance-nist-csf/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 专项合规体系，超出现有软件工程任务的技术边界 |
| `magnus919/agent-skills` `compliance-pcidss/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 专项合规体系，超出现有软件工程任务的技术边界 |
| `magnus919/agent-skills` `compliance-soc1/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 专项合规体系，超出现有软件工程任务的技术边界 |
| `magnus919/agent-skills` `compliance-soc2/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 专项合规体系，超出现有软件工程任务的技术边界 |
| `magnus919/agent-skills` `compliance-sox/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 专项合规体系，超出现有软件工程任务的技术边界 |
| `magnus919/agent-skills` `compliance/SKILL.md` | 社区 | MIT | 同名 | REJECT | 专项合规体系，超出现有软件工程任务的技术边界 |
| `nitinjain999/platform-skills` `plugins/directory/platform-security/skills/checkov/SKILL.md` | 社区 | Apache-2.0 | 同名 | REJECT | 平台安全专项检查或其分发副本，不并入通用工程规则。 |
| `nitinjain999/platform-skills` `plugins/directory/platform-security/skills/compliance/SKILL.md` | 社区 | Apache-2.0 | 同名 | REJECT | 平台安全专项检查或其分发副本，不并入通用工程规则。 |
| `nitinjain999/platform-skills` `plugins/directory/platform-security/skills/opa/SKILL.md` | 社区 | Apache-2.0 | 同仓 | REJECT | 平台安全专项检查或其分发副本，不并入通用工程规则。 |
| `nitinjain999/platform-skills` `plugins/directory/platform-security/skills/runtime-security/SKILL.md` | 社区 | Apache-2.0 | 同名 | REJECT | 平台安全专项检查或其分发副本，不并入通用工程规则。 |
| `nitinjain999/platform-skills` `plugins/directory/platform-security/skills/secrets/SKILL.md` | 社区 | Apache-2.0 | 同名 | REJECT | 平台安全专项检查或其分发副本，不并入通用工程规则。 |
| `nitinjain999/platform-skills` `plugins/directory/platform-security/skills/trivy/SKILL.md` | 社区 | Apache-2.0 | 同仓 | REJECT | 平台安全专项检查或其分发副本，不并入通用工程规则。 |
| `open-telemetry/opentelemetry-collector-contrib` `.github/skills/security-advisory/SKILL.md` | 官方 | Apache-2.0 | 未命中 | REJECT | 平台安全专项检查或其分发副本，不并入通用工程规则。 |
| `openai/codex-security` `plugins/codex-security/skills/chain-findings/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 安全产品专项流程或其分发副本，不扩展现有防御性核验清单 |
| `openai/codex-security` `plugins/codex-security/skills/encryption-pqc-audit/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 安全产品专项流程或其分发副本，不扩展现有防御性核验清单 |
| `openai/codex-security` `plugins/codex-security/skills/optimize-container/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 安全产品专项流程或其分发副本，不扩展现有防御性核验清单 |
| `openai/codex-security` `plugins/codex-security/skills/patch-multipass/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 安全产品专项流程或其分发副本，不扩展现有防御性核验清单 |
| `openai/codex-security` `plugins/codex-security/skills/security-references/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 安全产品专项流程或其分发副本，不扩展现有防御性核验清单 |
| `openai/codex-security` `sdk/typescript/bin/optimize-container/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 安全产品专项流程或其分发副本，不扩展现有防御性核验清单 |
| `openai/codex-security` `sdk/typescript/docs/dependency-repository/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 安全产品专项流程或其分发副本，不扩展现有防御性核验清单 |
| `openai/codex-security` `sdk/typescript/docs/hosted-multi-pass-patch/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 安全产品专项流程或其分发副本，不扩展现有防御性核验清单 |
| `openai/codex-security` `sdk/typescript/docs/validation-session/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 安全产品专项流程或其分发副本，不扩展现有防御性核验清单 |
| `openai/plugins` `plugins/daybreak-red-team/skills/csr-hosted-assessment/SKILL.md` | 官方 | NONE | 未命中 | REJECT | 平台安全专项检查或其分发副本，不并入通用工程规则。 |
| `openai/plugins` `plugins/daybreak-red-team/skills/csr-prepare-campaign/SKILL.md` | 官方 | NONE | 未命中 | REJECT | 平台安全专项检查或其分发副本，不并入通用工程规则。 |
| `openai/plugins` `plugins/daybreak-red-team/skills/csr-view-saved-run/SKILL.md` | 官方 | NONE | 未命中 | REJECT | 平台安全专项检查或其分发副本，不并入通用工程规则。 |
| `openai/plugins` `plugins/defense-factory/skills/attack-path-analysis/SKILL.md` | 官方 | NONE | 同名 | REJECT | 平台安全专项检查或其分发副本，不并入通用工程规则。 |
| `openai/plugins` `plugins/defense-factory/skills/deep-security-scan/SKILL.md` | 官方 | NONE | 未命中 | REJECT | 安全产品专项流程或其分发副本，不扩展现有防御性核验清单 |
| `openai/plugins` `plugins/defense-factory/skills/define-security-policy/SKILL.md` | 官方 | NONE | 同名 | REJECT | 安全产品专项流程或其分发副本，不扩展现有防御性核验清单 |
| `openai/plugins` `plugins/defense-factory/skills/finding-discovery/SKILL.md` | 官方 | NONE | 同名 | REJECT | 平台安全专项检查或其分发副本，不并入通用工程规则。 |
| `openai/plugins` `plugins/defense-factory/skills/fix-finding/SKILL.md` | 官方 | NONE | 未命中 | REJECT | 平台安全专项检查或其分发副本，不并入通用工程规则。 |
| `openai/plugins` `plugins/defense-factory/skills/propose-security-hardening/SKILL.md` | 官方 | NONE | 未命中 | REJECT | 安全产品专项流程或其分发副本，不扩展现有防御性核验清单 |
| `openai/plugins` `plugins/defense-factory/skills/resolve-dependency-alert/SKILL.md` | 官方 | NONE | 未命中 | REJECT | 平台安全专项检查或其分发副本，不并入通用工程规则。 |
| `openai/plugins` `plugins/defense-factory/skills/security-diff-scan/SKILL.md` | 官方 | NONE | 未命中 | REJECT | 安全产品专项流程或其分发副本，不扩展现有防御性核验清单 |
| `openai/plugins` `plugins/defense-factory/skills/security-scan/SKILL.md` | 官方 | NONE | 同名 | REJECT | 安全产品专项流程或其分发副本，不扩展现有防御性核验清单 |
| `openai/plugins` `plugins/defense-factory/skills/threat-model-visualize/SKILL.md` | 官方 | NONE | 未命中 | REJECT | 平台安全专项检查或其分发副本，不并入通用工程规则。 |
| `openai/plugins` `plugins/defense-factory/skills/threat-model/SKILL.md` | 官方 | NONE | 同名 | REJECT | 平台安全专项检查或其分发副本，不并入通用工程规则。 |
| `openai/plugins` `plugins/defense-factory/skills/triage-finding/SKILL.md` | 官方 | NONE | 同名 | REJECT | 平台安全专项检查或其分发副本，不并入通用工程规则。 |
| `openai/plugins` `plugins/defense-factory/skills/validation/SKILL.md` | 官方 | NONE | 同名 | REJECT | 平台安全专项检查或其分发副本，不并入通用工程规则。 |
| `openai/plugins` `plugins/defense-factory/skills/verify-fix/SKILL.md` | 官方 | NONE | 未命中 | REJECT | 平台安全专项检查或其分发副本，不并入通用工程规则。 |
| `promptfoo/promptfoo` `plugins/promptfoo/skills/promptfoo-enterprise-scan-template/SKILL.md` | 官方 | MIT | 未命中 | REJECT | 平台安全专项检查或其分发副本，不并入通用工程规则。 |

## 2026-12-18 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `owasp-top10` | 2025 分类和条目归属 | <https://github.com/OWASP/Top10/tree/master/2025/docs/en> | 核实十类目录，CWE-918 归入 A01。 |
| `owasp-asvs` | ASVS 第五版章节 | <https://github.com/OWASP/ASVS/tree/master/5.0/en> | 英文版按 V1–V17 组织，现有编号适用。 |
| `ms-windows-paths` | Windows 保留设备名、尾点空格和 NTFS 流 | <https://learn.microsoft.com/en-us/windows/win32/fileio/naming-a-file> | 保留名包含 COM¹ 及带扩展名形式。核对文件流文档，区分文件系统与 Win32 命名。 |

正文和评测断言未改动，无需 D2。
