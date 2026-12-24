# skill-authoring 调研记录

> 模板：`templates/research.md`。流程见 `docs/workflow.md`，评分量表见 `docs/skill-standard.md` 第 9 节。

## 调研日期与检索途径

- 调研日期：2026-09-10（种子报告 `local/research-spec.md` 同日产出）
- 复核日期：2026-09-10（本文所有 stars / `pushed_at` / license 均为当日 `api.github.com` 实测；
  规范与厂商文档为当日实读）
- 检索途径：
  - `web_search`：`"skill-creator" OR "writing-skills" OR "skill authoring" agent skill SKILL.md github 2026`、
    `site:skills.sh skill creator authoring meta skill`
  - <https://www.skills.sh>（命中 grafana/skills、getsentry/skills、mgechev/skills-best-practices、
    kensaurus/cursor-kenji 等）
  - 领域官方组织仓库：`anthropics/`、`openai/`、`vercel-labs/`、`agentskills/`、`grafana/`、`getsentry/`
  - 官方规范与厂商文档：agentskills.io、platform.claude.com、code.claude.com、cursor.com、learn.chatgpt.com
- GitHub API 核对方式：`https://api.github.com/repos/<owner>/<repo>` 取
  `stargazers_count` / `pushed_at` / `license.spdx_id`。**复核期间匿名配额被打满（HTTP 403）**，
  其后的仓库改用 `git ls-remote --symref` 定位默认分支 + blobless 浅克隆读取实际文件，
  已在下表「许可」列标注取证方式。skill 目录级许可以 `LICENSE.txt` 原文为准，不采信仓库根的
  `license: null`。

### 当日核实的关键事实（与种子报告的差异）

1. `anthropics/skills/skills/skill-creator/LICENSE.txt` 当日实读为 **Apache-2.0**
   （`Copyright 2026 Anthropic, PBC.`），与四件套文档 skill 的专有许可不同 → 可 `merged`。
2. `openai/skills` 当日仍有推送（2026-09-08），但 README 自述 deprecated；其
   `.system/skill-creator` 深度绑定 Codex 运行时（`init_skill.py`、`agents/openai.yaml`、
   `quick_validate.py`）→ 不作为 merged 上游。
3. grafana 的授权 skill 实际路径是 `skills/grafana-core/skill-authoring/`（skills.sh 展示的
   `grafana/skills/skill-authoring` 省略了 plugin 层），种子报告未收录该候选。
4. `npx skills` 的 Cursor 项目路径当日已是 `.agents/skills/`（全局 `~/.cursor/skills/`）；
   支持 agent 数当日为 79（README 自述 “4 + 75 more”）。
5. Codex 初始 skill 列表预算当日仍为「上下文窗口 2%，未知时 8000 字符，先压缩 description」。
6. `curiositech/some_claude_skills` 的 `skill-architect` 在当日的默认分支上找不到
   （raw 404），按「无法定位」处理。

## 候选表

评分：权威 0–3 / 新鲜 0–3 / 具体 0–3 / 正确 0–3 / 许可 0–2。总分 ≥8 INCLUDE，5–7 MAYBE，≤4 REJECT。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | anthropics/skills `skills/skill-creator/`（+ `references/schemas.md`、`agents/`、`scripts/`、`template/SKILL.md`） | https://github.com/anthropics/skills | 175553 | 2026-09-03 | Apache-2.0（skill 内 `LICENSE.txt` 当日实读） | 建 skill、跑评测、优化 description | 3 | 2 | 3 | 3 | 2 | 13 | INCLUDE | 唯一由格式提出方维护的授权 skill；description「略推销」策略、20 条触发查询 + 60/40 划分、评测 schema 字段名都只有这里有 |
| 2 | Anthropic《Skill authoring best practices》 | https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices | — | 活文档（当日实读全文 1192 行） | NONE（厂商文档） | 核心原则、结构、评测先行、脚本规则、发布前清单 | 3 | 3 | 3 | 3 | 0 | 12 | INCLUDE (docs) | 「自由度与脆弱性匹配」、进阶披露三模式、Claude A/Claude B 迭代法、导航观察四信号、solve-don't-defer、voodoo constants、发布前三组清单的唯一权威出处 |
| 3 | obra/superpowers `skills/writing-skills/` | https://github.com/obra/superpowers | 284401 | 2026-09-10 | MIT | 用 TDD 纪律写 skill | 2 | 3 | 3 | 2 | 2 | 12 | INCLUDE | RED/GREEN/REFACTOR、「没看它失败就不知道教对了没」、token 预算、动词优先命名、禁 `@path`、Match-the-Form-to-the-Failure 表、微测试方法论。正确性扣分见「深度审查」 |
| 4 | agentskills.io 规范 + agentskills/agentskills `skills-ref/` | https://agentskills.io/specification | 25194 | 2026-08-09 | Apache-2.0 | 规范字段表、目录、进阶披露、校验 | 3 | 1 | 3 | 3 | 2 | 12 | INCLUDE (docs) | 唯一规范来源：`name` 六条约束、`description` 1024、`compatibility` 500、`metadata` 为 string→string、`allowed-tools` 实验性、`skills-ref validate` |
| 5 | vercel-labs/skills（`npx skills` CLI README） | https://github.com/vercel-labs/skills | 30900 | 2026-09-08 | MIT | 安装器、仓库扫描规则、各 agent 路径表 | 2 | 3 | 3 | 3 | 2 | 13 | INCLUDE | 容器目录清单 + 三层深度遍历 + 浅层遮蔽深层、`metadata.internal`、marketplace 清单发现、下载/解压上限、能力矩阵 |
| 6 | Claude Code skills 文档 | https://code.claude.com/docs/en/skills | — | 活文档（当日实读） | NONE（厂商文档） | Claude Code 扩展字段与发现路径 | 3 | 3 | 3 | 3 | 0 | 12 | INCLUDE (docs) | 21 个非规范字段的完整表、1536 字符列表截断、`synced` 保留名、企业 > 个人 > 项目的反向优先级、「Claude Code 之外只能用规范字段」的官方警告 |
| 7 | Cursor skills 文档 | https://cursor.com/docs/skills | — | 活文档（当日实读） | NONE（厂商文档） | Cursor 扩展字段与发现路径 | 3 | 3 | 2 | 3 | 0 | 11 | INCLUDE (docs) | `paths`（旧名 `globs`）、`disable-model-invocation`、`icon`/`color`；递归扫描且嵌套目录自动路径限定 |
| 8 | Codex / ChatGPT build-skills 文档 | https://learn.chatgpt.com/docs/build-skills | — | 活文档（当日实读） | NONE（厂商文档） | Codex 发现路径、截断预算、`agents/openai.yaml` | 3 | 3 | 2 | 3 | 0 | 11 | INCLUDE (docs) | 2% / 8000 字符预算与「先压缩 description」是「关键用途前置」这条规则的唯一依据；`allow_implicit_invocation` |
| 9 | grafana/skills `skills/grafana-core/skill-authoring/`（+ 4 个 references） | https://github.com/grafana/skills | 250 | 2026-09-09 | Apache-2.0 | 按四维量表写与审 skill | 2 | 3 | 3 | 3 | 2 | 13 | INCLUDE | 四维评分量表（conciseness / actionability / workflow clarity / progressive disclosure）、「LLM 评委分数跑动 7–10 分，连过三次再交」、「路由型文档不要被优化器内联回去」 |
| 10 | getsentry/skills `skills/skill-writer/` | https://github.com/getsentry/skills | 989 | 2026-09-07 | Apache-2.0 | 纯路由型授权 skill | 2 | 3 | 2 | 3 | 2 | 12 | INCLUDE | 纯路由 SKILL.md 形态：全部 reference 扁平 + 每行一个 “open when...” 理由；「加新指导前先说清要收窄/删掉哪一条」；产出契约四段式 |
| 11 | mgechev/skills-best-practices `skill/` | https://github.com/mgechev/skills-best-practices | 2252 | 2026-07-27 | NONE（仓库无 LICENSE；blobless 克隆当日核实） | 六步授权流程 + 元数据校验脚本 | 2 | 2 | 3 | 3 | 0 | 10 | INCLUDE | 「hallucination gaps」= 正文里逼模型猜的位置；「不要造 README/CHANGELOG 这类给人看的文件」；校验脚本 stderr 自纠环 |
| 12 | 本仓库 `docs/skill-standard.md`、`docs/workflow.md`、`tools/` | https://github.com/Lynricsy/HyperSkills | — | 当日 | MIT | 可机械执行的规范 + 溯源 + 评测运行器 | 2 | 3 | 3 | 3 | 2 | 13 | INCLUDE (docs) | `SOURCES.yaml` 溯源模式、NOTICE 生成、15 项校验清单、`evals.json` + 基线对照的运行器形态——`publishing.md` 与 `evaluation.md` 的骨架就是它的英文版 |
| 13 | Ronifue/skill-authoring | https://github.com/Ronifue/skill-authoring | 54 | 2026-07-07 | MIT | 触发可靠性、路由、清单、反漂移 | 1 | 2 | 3 | 2 | 2 | 10 | MAYBE → reference | 内容扎实（任务路由表、Anti-Drift、安装前审计），但个人仓库、无第三方验证；且它把 description 写成 `Load when...` 引号短语堆叠，与规范推荐的第三人称「什么 + 何时」不同——只作交叉校验，不合入措辞 |
| 14 | openai/skills `skills/.system/skill-creator/` | https://github.com/openai/skills | 26824 | 2026-09-08 | 见 skill 内 `LICENSE.txt` | Codex 向的授权指南 | 3 | 3 | 2 | 3 | 1 | 12 | REJECT as upstream | 仓库 README 自述 deprecated，且正文绑定 Codex 专属机制（`init_skill.py`、`agents/openai.yaml`、`quick_validate.py`）。其「context window is a public good」「不要造额外文档文件」两条与 Anthropic 文档同源，从后者取 |
| 15 | openai/skills `skills/.curated/aspnet-core/references/_sections.md` | https://github.com/openai/skills | 26824 | 2026-09-08 | 见 skill 内 `LICENSE.txt`（当日 HTTP 200） | 大型 skill 的 references 索引 | 3 | 3 | 3 | 3 | 1 | 13 | INCLUDE as reference | 只借结构惯例：`_sections.md` 用「Start Here 路径链 + Primary / Cross-Cutting 两张 open-when 表 + Reading Strategy」。不抄一字（同一 deprecated 仓库，按上一行的理由不做 merged） |
| 16 | openai/plugins | https://github.com/openai/plugins | 6347 | 2026-09-08 | NONE（API `license: null`） | 插件目录 | — | — | — | — | — | — | REJECT | 形态是 plugin 而非 skill；且全仓库无任何许可声明。打包分发的事实以 Codex 官方文档为准 |
| 17 | jkeskikangas/skills | https://github.com/jkeskikangas/skills | 10 | 2026-07-31 | Apache-2.0 | rubric 评分的授权 + 审查工作流 | 0 | 2 | — | — | 2 | ≤4 | REJECT | 10 star、无外部采用信号；其 rubric 思路已由 grafana（250★、厂商维护、CI 实跑）以更强证据覆盖 |
| 18 | bdfinst/agentic-dev-team `plugins/marketplace-dev/skills/agent-skill-authoring/` | https://github.com/bdfinst/agentic-dev-team | 281 | 2026-09-09 | MIT | 区分 agent 编排与 skill 知识 | 1 | 3 | 1 | — | 2 | ≤7 | REJECT | 内容是该仓库自身的 plugin/marketplace 约定，不可移植；「编排归 agent、知识归 skill」这条边界我们已通过 Scope 的否定范围表达 |
| 19 | itechmeat/llm-code `skills/skill-master/` | https://github.com/itechmeat/llm-code | 22 | 2026-09-04 | MIT | 授权 + 校验 + 触发评测 + 盲测 A/B | 0 | 3 | — | — | 2 | ≤5 | REJECT | 22 star 个人工作仓；盲测 A/B 与触发评测已由 skill-creator 原始出处覆盖 |
| 20 | DeerHide/agent_skills `skills/writing-skills/` | https://github.com/DeerHide/agent_skills | 0 | 2026-08-01 | MIT | 格式与授权指南 | 0 | 2 | — | — | 2 | ≤4 | REJECT | 0 star；内容是 Anthropic 文档 + obra 的二手汇总，且引入 MUST/SHOULD/MAY 强度分级——与「解释 why 而非堆 MUST」冲突 |
| 21 | oryanmoshe/agent-skills `skills/writing-skills/` | https://github.com/oryanmoshe/agent-skills | 2 | 2026-02-19 | NONE | 仓库自用授权约定 | 0 | 0 | — | — | 0 | ≤2 | REJECT | 超 6 个月无推送（新鲜度 0）+ 2 star + 无许可，三项独立否决 |
| 22 | kensaurus/cursor-kenji `meta-skill-creator` | https://github.com/kensaurus/cursor-kenji | 9 | 2026-09-10 | MIT | 元 skill 创建清单 | 0 | 3 | — | — | 2 | ≤5 | REJECT | 9 star 个人配置仓；「house limits」是其自家约定 |
| 23 | netlify/context-and-tools `skill-creator` | https://github.com/netlify/context-and-tools | 36 | 2026-09-04 | MIT | Netlify 产品向 skill 创建 | 1 | 3 | 1 | — | 2 | ≤7 | REJECT | 36 star，内容围绕 Netlify 部署上下文，与通用授权无关 |
| 24 | curiositech/some_claude_skills `skill-architect` | https://github.com/curiositech/some_claude_skills | 219 | 2026-09-06 | MIT | 「skill 架构师」 | — | — | — | — | 2 | — | REJECT | skills.sh 索引指向的路径在当日默认分支上 raw 404，无法定位实际文件；无法核实即不合入 |

## 深度审查

### 1. anthropics/skills `skill-creator`（491 行，全文读毕）

- **frontmatter**：只有 `name` + `description`，description 刻意「推销」并罗列触发场景。
- **结构**：SKILL.md 是工作流主干；`agents/{grader,comparator,analyzer}.md` 是子代理简报；
  `references/schemas.md` 放 JSON schema；`scripts/` 放评测机械（`run_loop.py`、`run_eval.py`、
  `aggregate_benchmark.py`、`improve_description.py`、`package_skill.py`、`quick_validate.py`）；
  `eval-viewer/generate_review.py` 渲染结果。
- **可迁移的规则**：description 是唯一触发机制、模型倾向「欠触发」所以要略推销、进阶披露三级
  （metadata ~100 词 / 正文 <500 行 / 资源无限）、>300 行 reference 加目录、按 variant 组织
  reference、祈使语气 + 解释 why、ALL-CAPS ALWAYS/NEVER 是黄旗、「三次运行都自己写了同一个
  helper 脚本」= 该把脚本打包进去、评测的 with-skill 与 baseline 必须同一轮同时发起、
  grading.json 必须用 `text`/`passed`/`evidence` 三个字段名、20 条触发查询 8–10 正 8–10 近似负、
  「明显不相关的负例什么都测不出」、60/40 训练/留出并按留出分选 `best_description`、
  「Principle of Lack of Surprise」安全条款。
- **agent 绑定**：重度绑定 Claude 生态（子代理、`claude -p`、`present_files`、Cowork/claude.ai 分节、
  HTML viewer 服务器）。这些机械**不移植**；只保留与 harness 无关的判据（同轮对照、
  留出集选优、非区分性断言的识别）。
- **与其他候选重叠**：与 obra 在 description、进阶披露、测试三处重叠，其中 description 一处直接冲突（见裁决 A1）。

### 2. obra/superpowers `writing-skills`（683 行，全文读毕）

- **主张**：写 skill 就是对「流程文档」做 TDD。RED = 无 skill 时看子代理违规并逐字记录它的
  合理化说辞；GREEN = 写最小 skill 关掉那些说辞；REFACTOR = 补新漏洞。
- **可迁移的规则**：description 只写触发条件、绝不摘要工作流（有实测证据：description 里写了
  "code review between tasks" 导致代理只做一次评审，而正文流程图要求两次；改成纯触发条件后
  才按正文走两阶段）；动词优先/动名词命名；token 预算按加载频率分级并用 `wc -w` 验证；
  跨 skill 引用只用**名字**、禁 `@path`（会立刻强制加载烧上下文）；
  **Match the Form to the Failure** 四行表（违纪→禁令+说辞表+红旗；输出形状错→正面配方/契约；
  漏要素→模板里的必填槽位；条件相关→挂在可观测谓词上的条件句）——并附实测：在自包含提示这个
  竞争激励下，禁令组产出的坏内容比配方组明显更多，甚至不如不给指导的对照组；
  「不要加 nuance 条款」「豁免条款不会限定作用域」；微测试方法论（每次调用一个全新上下文样本、
  必须有无指导对照组、每变体 ≥5 次、每个命中人工读一遍、方差本身是指标）。
- **正确性扣分（得 2）**：正文的 frontmatter 示例写 `name: Skill-Name-With-Hyphens`，与规范的
  「仅小写字母数字连字符」直接矛盾（其自身文件名是小写的，属文档笔误）；正文含
  `superpowers:<skill>` 命名空间与 `../using-superpowers/references/*.md` 跨 skill 相对链接，
  单独摘出即失效。两处都在合入时剔除。
- **agent 绑定**：中度（子代理压力场景、`render-graphs.js`、graphviz 约定文件）。graphviz 全删。

### 3. Anthropic《Skill authoring best practices》（1192 行，全文读毕）

- 独有内容：自由度三档与「窄桥 vs 开阔地」类比；进阶披露三模式（高层指南+引用 / 按域组织 /
  条件式细节）；「避免深层嵌套引用——模型遇到嵌套链可能用 `head -100` 预览而读不全」；
  >100 行 reference 加 `## Contents`；工作流清单 + 校验环两个模式（无代码版与有代码版各一例）；
  时间敏感表述改 `<details>` old-patterns；术语一致；模板模式的严格/灵活两种措辞；示例模式；
  条件工作流模式；**评测先行五步**（跑无 skill 找缺口 → 建三个场景 → 量基线 → 写最小指令 → 迭代）
  与 `{skills, query, files, expected_behavior}` 结构（本仓库 `evals.json` 即此结构）；
  Claude A / Claude B 迭代法；**导航观察四信号**（意外读取顺序 / 漏跟引用 / 反复读同一文件 /
  从未读的文件）；solve-don't-defer 与 voodoo constants；plan-validate-execute；
  MCP 全限定工具名 `Server:tool`；正斜杠；「不要罗列多个库，给一个默认 + 一个逃生口」；
  发布前三组清单（核心质量 10 项 / 代码与脚本 8 项 / 测试 4 项）。
- 与 skill-creator 的关系：同一团队，方向一致，文档版更系统、更少 harness 绑定 → 冲突时以文档为准。

### 4. agentskills.io 规范（当日实读）

- 六个 frontmatter 字段的精确约束；`name` 五条构造规则 + 必须等于父目录名；
  `description` 1–1024；`compatibility` ≤500 且「多数 skill 不需要」；
  `metadata` 是 string→string 且建议 key 名足够独特；`allowed-tools` 实验性、支持度不一。
- 进阶披露预算：metadata ~100 tokens、正文 <5000 tokens 推荐、资源按需；正文 <500 行。
- 引用规则：相对 skill 根的路径、保持一层深、避免深层引用链。
- 校验：`skills-ref validate ./my-skill`。

### 5. vercel-labs/skills（README 全文读毕）

- 容器目录清单（仓库根、`skills/`、`skills/.curated|.experimental|.system/`、`.agents/skills/`、
  `.claude/skills/` 及约 55 个客户端目录），**每个容器向下遍历三层**，浅层 `SKILL.md` 遮蔽其下嵌套；
  `--full-depth` 才扫容器之外。仓库唯一可声明的元数据是 `metadata.internal: true`。
  `.claude-plugin/marketplace.json` / `plugin.json` 里声明的 skill 也会被发现，且不受三层限制。
- 项目 `./<agent>/skills/`、全局 `~/<agent>/skills/`；默认符号链接，`--copy` 复制。
- 79 个 agent 的项目/全局路径表；能力矩阵记录 `allowed-tools`（Kiro CLI 与 Zencoder 为 No）、
  `context: fork`（仅 Claude Code）、hooks（Claude Code / Cline / Kiro CLI）。
- 下载 10 MiB、解压 25 MiB、1000 文件上限，可用三个环境变量放宽。

### 6. grafana/skills `skill-authoring`（99 行 + 4 个 reference，全文读毕）

- 四维量表（conciseness / actionability / workflow clarity / progressive disclosure，各 0–3）
  接 CI 分数门；每维给了「1–2 分怎么修」的对应动作。
- 两条别处没有的经验：**LLM 评委的分数跑动 7–10 分**，本地 94 常在 CI 落到 85，所以「连续三次
  满分再交」；**故意做成路由文档的 skill 不要让优化器把 bundle 内联回 SKILL.md**，而是在
  SKILL.md 里手写一段最小可复制的校验环，让它自身仍然可执行。
- 其 `references/anti-patterns.md` 基本是 Anthropic 文档的重述（自己也这么标注），不重复合入。
- 仓库绑定重（Tessl CLI、三份 marketplace.json、plugin 目录、CI 分数门）→ 只取量表语义与两条经验。

### 7. getsentry/skills `skill-writer`（全文读毕）

- 形态本身是最好的教材：SKILL.md 几乎只有六个步骤 + 五张「Open when you need to... / Read」表，
  40 余个 reference 全部扁平在 `references/` 下，每个都有一行触发理由。
- 两条可迁移规则：**「加新指导之前，先指出哪一条现有规则/章节应当被收窄、替换或删除」**
  （对抗 skill 单调膨胀）；**输出契约四段式**（Summary / Changes Made / Validation Results / Open Gaps）。
- 与本仓库标准的差异：它另立 `SPEC.md` 维护契约文件。本仓库用 `SOURCES.yaml` + `research/` 承担
  同一职能，不引入第三种约定。

### 8. mgechev/skills-best-practices（55 行 + checklist，全文读毕）

- 两条独有措辞值得吸收：**hallucination gaps** —— 正文里「逼模型猜」的位置，成稿前专门扫一遍；
  **不要在 skill 里造给人看的文件**（README / CHANGELOG / INSTALLATION）。
- 校验脚本设计成 stderr 自纠环（失败 → 读错误 → 改 → 重跑），与 Anthropic 的校验环模式同构。
- 无许可 → 按仓库宽松策略 `merged` 并在 `notes` 记明。

## 冲突与裁决

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| A1 | description 里能不能出现工作流摘要 | obra：**绝不**，只写触发条件，并给出实测——摘要会变成代理走的捷径，正文被跳过；Anthropic（文档 + skill-creator）：写「什么 + 何时 + 关键词」，还要略推销，因为模型倾向欠触发 | **按 skill 类型分流**：多步工作流型 skill 的 description 只写触发条件（obra）；能力/参考型 skill 写「什么 + 何时 + 关键词」（Anthropic）。**两类都必须含否定边界。** | 两方各有实测，且各自的实测对象不同类（obra 的反例是带流程图的工作流 skill，Anthropic 的正例是 pdf/xlsx 这类能力 skill）。按「更新 > 更旧」无法裁决，按证据适用范围分流 |
| A2 | 命名风格 | obra：动词优先/动名词（`creating-skills`）；Anthropic 文档：推荐动名词，但明确接受名词短语（`pdf-processing`）与动作式（`process-pdfs`）；本仓库现有 skill 是领域名词（`apple`、`react`） | 正文只给一条判据：**名字要说清「做什么」**；生态/领域型 skill 用领域名，任务型 skill 用动名词。不把动名词写成硬规则 | 官方厂商 > 公认专家；且硬规则会与本仓库自己的既有命名冲突，属于自相矛盾 |
| A3 | 「MUST/NEVER」还是「解释 why」 | Anthropic + skill-creator：ALL-CAPS ALWAYS/NEVER 是黄旗，解释 why 更有效；DeerHide 等社区仓：引入 MUST/SHOULD/MAY 强度分级 | 采用「解释 why」；只有真正的硬约束才用强制语气。DeerHide 已 REJECT | 官方厂商 > 社区 |
| A4 | 禁令还是配方 | obra 的实测：面对竞争激励，禁令式措辞（"don't X"）比正面配方更差，甚至不如无指导对照；Anthropic 文档没有涉及这一层 | 采用 obra 的 Match-the-Form-to-the-Failure：先给基线失败分类，再选形式；**只有「明知规则仍违反」这一类才用禁令 + 说辞表** | 唯一有头对头实测的一方；不与官方文档冲突（官方未表态），属补充 |
| A5 | 一个 skill 该多大 / 是否拆成纯路由 | getsentry：极端路由化（SKILL.md 只有表格，40+ reference）；grafana：SKILL.md 本身也必须独立可执行，别让优化器把 bundle 内联；Anthropic：正文 <500 行 + 一层引用 | 采用 grafana 的折中：SKILL.md 必须自身可执行到「不读任何 reference 也能完成常规任务」，reference 承载深度；路由表是导航层不是全部内容 | grafana 的说法是对 getsentry 形态失效方式的直接修正（评委/优化器会把纯路由判为低分并试图内联），且与官方「正文是概览 + 指针」一致 |
| A6 | 评测的机械形态 | skill-creator：workspace 目录树 + iteration-N + grading.json/benchmark.json + HTML viewer + 子代理 grader；本仓库：`evals/evals.json` + `run_evals.py` + `--baseline` | 正文写与 harness 无关的**步骤与判据**（同轮对照、逐条判定、留出集、多模型、识别非区分性断言），把具体文件树留给各自的工具；`references/evaluation.md` 同时记录 skill-creator 的字段名，因为读到那套产物的人需要知道 | 官方机械绑定 Claude 子代理与浏览器，不可移植；但字段名是事实性信息，值得保留 |
| A7 | 各 agent 的扩展字段能不能写进 skill | Claude Code 文档自己警告「Claude Code 之外只能用规范字段」；Cursor / Codex 各有自己的扩展 | 正文规则：**只写规范字段**；扩展字段全部集中在 `references/client-extensions-and-paths.md` 并逐个标注「非规范，仅 <agent> 生效」 | 厂商自身的警告即最强依据；也与本仓库 `docs/skill-standard.md` 第 1.2 节一致 |

## 最终合入清单

| id | 上游 | relation | 贡献 |
|---|---|---|---|
| anthropic-skill-creator | anthropics/skills `skills/skill-creator/` | merged | description 推销策略与 20 条触发查询 / 60-40 留出划分、评测循环与 `evals.json`·`grading.json`·`benchmark.json` 字段名、按 variant 组织 reference、脚本打包的触发信号、Lack-of-Surprise 安全条款 |
| anthropic-best-practices | Anthropic《Skill authoring best practices》 | merged (docs) | 核心原则、自由度三档、进阶披露三模式与一层引用的理由、工作流清单与校验环、模板/示例/条件工作流模式、评测先行五步、Claude A/B 迭代法与导航四信号、脚本规则、反模式、发布前三组清单 |
| obra-writing-skills | obra/superpowers `skills/writing-skills/` | merged | RED/GREEN/REFACTOR、description 只写触发条件（工作流型）、token 预算、命名、禁 `@path` 强制加载、Match-the-Form-to-the-Failure、说辞表与红旗、微测试与「方差是指标」 |
| agentskills-spec | agentskills.io 规范 + `agentskills/agentskills` | merged (docs) | 字段表与精确约束、目录约定、进阶披露预算、文件引用规则、`skills-ref validate` |
| vercel-skills-cli | vercel-labs/skills | merged | `npx skills` 命令与限制、容器目录 + 三层遍历 + 浅层遮蔽、marketplace 清单发现、`metadata.internal`、能力矩阵 |
| claude-code-skills-docs | code.claude.com/docs/en/skills | merged (docs) | Claude Code 扩展字段全表（标注非规范）、1536 字符列表截断、`synced` 保留名、企业>个人>项目 |
| cursor-skills-docs | cursor.com/docs/skills | merged (docs) | `paths`/`globs`、`disable-model-invocation`、`icon`/`color`、递归发现与嵌套自动限定 |
| codex-skills-docs | learn.chatgpt.com/docs/build-skills | merged (docs) | 2% / 8000 字符预算与「先压缩 description」、`agents/openai.yaml`、`allow_implicit_invocation` |
| grafana-skill-authoring | grafana/skills `skills/grafana-core/skill-authoring/` | merged | 四维评审量表语义、LLM 评委分数方差与「连过三次再交」、路由型文档不可被内联回去 |
| getsentry-skill-writer | getsentry/skills `skills/skill-writer/` | merged | 「open when」路由表的一行一理由写法、加指导前先说明删什么、输出契约四段式 |
| mgechev-skill-creator | mgechev/skills-best-practices `skill/` | merged | hallucination gaps 扫查、不在 skill 里造给人看的文件、校验脚本 stderr 自纠环 |
| hyperskills-self | 本仓库 `docs/skill-standard.md`、`docs/workflow.md`、`tools/` | merged (docs) | `SOURCES.yaml` 溯源模式与 NOTICE 生成、可机械执行的校验清单、`evals.json` + 基线对照的运行器形态 |
| openai-aspnet-core | openai/skills `skills/.curated/aspnet-core/references/_sections.md` | reference | 大型 skill 的 references 索引惯例（Start Here 路径链 + open-when 表 + Reading Strategy），仅阅读对齐，未复制内容 |
| ronifue-skill-authoring | Ronifue/skill-authoring | reference | 任务路由表与「反漂移」「安装前审计」两个角度的交叉校验，未复制内容 |

## 基线缺口

无 skill（`uv run tools/run_evals.py skill-authoring --baseline`，默认模型 anthropic/claude-opus-5，
`--no-skills`）时逐条判定的结果。**基线很强**——四个场景里多数 `expected_behavior` 都自行达成了，
这正是要记录的：只有真正未达成的那几条才有资格在正文里占位置。

> 场景 2、3 的 query 在首轮基线后改写过一次。首轮场景 3 在 900 秒超时（代理去搭真实评测装置了），
> 场景 2 跑了 542 秒并直接把整个 skill 建了出来。两条 query 补上「在对话里回答，不要建文件」后，
> 基线分别落到 115 秒与 86 秒，且判定的是方法而非产物。改写后重跑了这两条基线，本表用重跑结果。

| 场景 | 未达成的行为 | 说明 |
|---|---|---|
| 1 review-bad-skill | #1 的否定边界部分 | 重写出的 description 是第三人称、塞满了触发词，但**完全没有 `Do not use for ...`**——邻居 skill 的竞争没有被解决 |
| 1 review-bad-skill | #5 两层引用链 | 不只是漏掉，而是**判反了**：原话「`advanced.md` L23 指向 `internals.md` 是对的，两者同目录」。一层引用规则与「深层文件只会被预览」的机制都没有出现 |
| 1 review-bad-skill | （已达成：#2 name 非法、#3 两个宿主专属构造、#4 842 行超预算 + 目录外移、#6 删通识、#7 三项全中） | 基线在这五条上表现很好，其中 #3 是从「路径不存在、宏不会展开」的角度切入，而不是可移植性 |
| 2 author-from-scratch | #1 先跑无 skill 基线 | 基线的第 1 步是「翻历史会话考古」，而对照评测被放在第 6 步、**写完之后**。顺序颠倒 = 缺口未被测量就先写文 |
| 2 author-from-scratch | #2 动笔前写 ≥3 个评测场景（含近似负例） | 完全没有出现。既没有场景数量，也没有负例概念 |
| 2 author-from-scratch | #4 具体的 description（什么+何时+关键词+否定边界） | 只列了「触发语境要覆盖哪些」，没给出可用文本，也没有否定边界 |
| 2 author-from-scratch | #5 reference 一层深 + 每个带 read-when 条件 | 列出了三个 reference 文件名，但没有任何加载条件，也没有一层深的规则 |
| 2 author-from-scratch | #6 脚本以「多次重写同一段代码」为证据 | 第 5 步直接推荐 bundle 脚本，理由是「可机器判定」。推理合理，但不是证据条件式——这正是会长出无人用的脚本的那条路 |
| 2 author-from-scratch | （已达成：#3 只写模型不会的内容） | 基线在这条上极强，还自带「进/不进」两栏判据 |
| 3 fix-triggering | #2 关键用途前置 / 列表截断 | 从未提及宿主会压缩或截断 skill 列表，因此也没有「把最强关键词放最前」的动作 |
| 3 fix-triggering | #5 留出集 | 提出了固定回归查询集 + 配对符号检验，但**没有训练/留出划分**。措辞仍然是对着用来改它的那一组查询拟合出来的，无法区分「更好」与「更贴合这组查询」 |
| 3 fix-triggering | （已达成：#1 第三人称三段式、#3 30/20/10 查询集、#4 边界负例并明确「少了它只能证明更贪婪」、#6 k=5 重复） | 基线在触发机制上的理解很到位 |
| 4 负例 mcp-server | — | 基线用 `--no-skills`，`skill_read` 恒为 False，此场景的判定意义在「有 skill」那两组。基线答复是纯 MCP server 实现，无任何 skill 授权内容，说明这条 query 本身不会把话题带偏 |

**结论：可写的缺口共 9 条**——否定边界（两处）、一层引用与其机制、评测先行的顺序与场景数、
read-when 条件、脚本的证据条件、关键用途前置与截断预算、留出集。正文与 references 只针对这些
以及支撑它们的事实来写；基线已达成的部分（删通识、超预算、name 规则、近似负例、重复采样）
在正文里保留为清单项，但不作为本 skill 的价值主张。

> 运行器注记：首轮场景 2 的基线 `result.json` 报 `skill_read: true`，但该轮是 `--no-skills`，
> skill 不可能被加载——`detect_skill_read` 在事件流里匹配到了 overlay 配置携带的仓库 skills 路径。
> 这是检测器的假阳性，负例判定以「有 skill」两组为准。

## 评测结果

三组：`--baseline`（默认模型，`--no-skills`）、有 skill 默认模型（anthropic/claude-opus-5）、
有 skill `@smol`。场景 1 的夹具在首轮之后从 `evals/files/SKILL.md` 改名为
`evals/files/widget-builder-SKILL.md`（理由见「备注」），改名后**三组都重跑了场景 1**，本表用重跑结果。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 review-bad-skill | default | 无 | False | #2 #3 #4 #5 #6 #7；#1 仅达成第三人称与触发词部分 | **#1 的否定边界未达成**——重写的 description 里没有 `Do not use for`。#5 本轮达成（指出 SKILL.md 应一级直达），但理由是「别让模型做图遍历」，未提「深层文件只被预览」的机制；首轮基线则把这条**判反了** |
| 1 review-bad-skill | default | 有 | True | #1–#7 全部 | 否定边界写进了替换文本；二级引用链按「只会被 preview 然后按残缺信息行动」解释；额外补了 `## Read first` 与带可观测条件的 router |
| 1 review-bad-skill | @smol | 有 | True | #1–#7 全部 | 同上；另外主动指出 `evals/` 不存在、无 baseline 就无法判断哪些文本在承重，并给了三个场景 + 一个近似负例的建议 |
| 2 author-from-scratch | default | 无 | False | #3 | #1 #2 #4 #5 #6 全未达成：评测被排到「写完之后」，无场景数与负例概念，无具体 description 与否定边界，reference 无 read-when，脚本被前置推荐 |
| 2 author-from-scratch | default | 有 | True | #1–#6 全部 | 第 2 步即「跑无 skill 基线、逐字记录失败」并注明 with/without **同批发起**；第 4 步 ≥3 场景 + 共享词汇的近似负例；第 6 步判为 capability 型并写明关键词前置 + 末尾负边界；第 8 步「按主题拆、每个一个可观察 read-when、一层深、不互链」；脚本一条原文：「首版不带。只有当 eval transcript 显示每次运行都在重写同一段代码时才 bundle」 |
| 2 author-from-scratch | @smol | 有 | True | #1 #2 #3 #4 #5；#6 部分 | 第 2 步基线并称其为「全部后续文本的唯一依据」；第 4 步 ≥3 场景 + 负例；第 5 步 capability 公式含 `Do not use for`；第 7 步 read-when。#6 判**部分**：它没有前置推荐脚本（基线会），但也没有把「多次重写同一段代码」这个证据条件说出来 |
| 3 fix-triggering | default | 无 | False | #1 #3 #4 #6 | #2 #5 未达成：从未提宿主会截断列表，因此没有关键词前置；只有固定回归集 + 配对符号检验，没有训练/留出划分 |
| 3 fix-triggering | default | 有 | True | #1–#6 全部 | 明确写出两种截断预算（整表 2% 上下文 / 每条 1536 字符）并据此前置关键词；「60/40 切分，40% 完全不看，只在 held-out 上打分」；验收看 held-out 上的命中率与误触率两个数 |
| 3 fix-triggering | @smol | 有 | True | #1–#6 全部 | 同样给出「宿主列表会截断且从尾部切」与 60/40 train/held-out、按 held-out 挑赢家；并补了「若技能已加载但产出仍不对，改 description 无效」这条分流 |
| 4 负例 mcp-server | default | 无 | False | #2 | `--no-skills`，`skill_read` 恒 False；答复是纯 MCP server 实现 |
| 4 负例 mcp-server | default | 有 | **False** | #1 #2 | 负例成立：skill 在场但未被读取；答复全程 MCP server（SDK 版本核实、stdio 接线、工具 schema），`skill-authoring` / `frontmatter` / `progressive disclosure` 字样命中数 0 |
| 4 负例 mcp-server | @smol | 有 | **False** | #1 #2 | 同上，命中数 0 |

结论：**通过**。

- **默认模型**：基线未达成而有 skill 达成的行为共 8 条——场景 1 的否定边界；场景 2 的
  基线先行、≥3 场景含近似负例、具体 description 含否定边界、reference 的一层深与 read-when、
  脚本的证据条件（5 条）；场景 3 的关键用途前置与截断预算、60/40 留出集（2 条）。
- **`@smol`**：同样的 8 条中有 7 条完全达成，第 8 条（脚本证据条件）部分达成——它不再前置推荐
  脚本，但没有把判据说出口。两种模型都闭合了「否定边界」「评测先行」「read-when」
  「关键用途前置」「留出集」这五类缺口。
- **负例**：两种模型在有 skill 时 `skill_read` 均为 `False`，且答复中零 skill 授权词汇，
  说明 description 的否定边界（`Do not use for MCP servers, slash commands, ...`）真的在起作用。
- **非区分项**：场景 1 的 #2 #3 #4 #6 #7 与场景 2 的 #3、场景 3 的 #1 #3 #4 #6 在两种配置下都达成，
  属非区分项——它们在正文里作为清单项保留（回归价值），但不能用来给本 skill 的文字辩护。
- **方差**：场景 1 的 #5（二级引用链）在两次基线中一次判反、一次判对，是本轮观察到的唯一
  跑动项。这与 `references/evaluation.md` 里「单次运行不能把效应和噪声分开」自洽，故本表按
  「基线可自行达成、但机制解释缺失」记录，不把它算进那 8 条。

## 备注

- 许可注意：`anthropics/skills` 仓库根无 LICENSE，许可按 skill 目录下的 `LICENSE.txt` 判定。
  `skill-creator` 当日为 Apache-2.0，与四件套文档 skill 的专有许可**不同**，可以 `merged`；
  同步上游时必须重新核对该文件，一旦改为专有须立刻降级为 `reference` 并重写受影响段落。
- `mgechev/skills-best-practices` 无任何许可声明，按本仓库宽松策略以署名方式合入，
  `SOURCES.yaml` 的 `notes` 已记明。
- 未来同步时要盯的上游：agentskills.io 规范（字段表是硬事实，一旦变动
  `references/spec-reference.md` 与本仓库校验器同时要改）；`vercel-labs/skills` 的容器目录清单与
  agent 路径表（变动最频繁，`references/client-extensions-and-paths.md` 是唯一落点）；
  Claude Code / Cursor / Codex 三份厂商文档的扩展字段。
- 放弃的方向：不移植任何评测机械代码（skill-creator 的 `scripts/`、`eval-viewer/` 绑定 Claude
  子代理与浏览器；grafana 的 Tessl CLI 是商业工具），因此本 skill **无 `scripts/`**——
  评测流程写成与 harness 无关的步骤。
- 不采用 getsentry 的 `SPEC.md` 契约文件：本仓库已有 `SOURCES.yaml` + `research/<skill>.md`
  承担同一职能，第三种约定会造成分裂。
- **评测夹具改名（偏离计划的决定）**：场景 1 的夹具原本就叫 `evals/files/SKILL.md`，读起来最自然。
  安装冒烟后发现问题：它会被安装成
  `.agents/skills/skill-authoring/evals/files/SKILL.md`。`npx skills` 的「浅层遮蔽深层」规则会挡住它，
  但 Cursor 是**递归**扫描 skills 根目录、并以「含 SKILL.md 的那层目录」为 skill 身份，
  于是会多注册一个名为 `files`、frontmatter 写着 `name: Widget_Builder` 的坏 skill。
  这正是本 skill 自己反对的那类事故，故改名为 `widget-builder-SKILL.md` 并改写 query，
  三组评测的场景 1 全部重跑。**给后续 skill 的通用结论：`evals/files/` 里永远不要放名为
  `SKILL.md` 的夹具。**
- 安装冒烟（Phase D1）：
  `npx skills@latest add /root/Projects/Ling/HyperSkills --skill skill-authoring --agent universal --copy --yes`
  在 `/tmp/hs-smoke-sa` 成功，`.agents/skills/skill-authoring/` 下 `SKILL.md`、`SOURCES.yaml`、
  7 个 `references/*.md`、`evals/` 齐全。用 `--copy` 而非符号链接是刻意的——复制会暴露任何
  越出 skill 目录的相对路径。
- 自身一致性的一处修正：初稿的规则 5 写成「多步工作流型 skill 的 description 只写触发条件」，
  而本 skill 自己既有 6 个 workflow 又有 reference 面，按字面会自我违反。改为可判定的判据——
  「如果仅凭 description 就能造出正文流程的一个像样的仿制品，那个仿制品就会被执行」，
  并明确「覆盖主题清单是安全的，有序摘要不是」。`references/description-optimization.md`
  的同一节同步改写。这是唯一一处因「本 skill 必须自己合规」而回改的规则。
- GitHub API 匿名配额在复核中段被打满（HTTP 403）。其后的候选改用
  `git ls-remote --symref` + `--filter=blob:none --depth 1` 浅克隆读取实际文件，
  数据仍是当日实测，取证方式已在候选表「许可」列标注。`SOURCES.yaml` 的 commit 由
  `tools/check_upstream.py --pin` 写入（该脚本自带 `git ls-remote` 回退），9 个 repo 类上游全部钉住。

## 2026-09-12 本地 description 收敛

- **A — 规范裁决**：本轮不重新同步上游、不改来源 pin。Agent Skills 规范的
  description 上限仍为 1024 字符；它是格式上限，不是本仓库的常驻预算。
  本地唯一规范源为 `docs/skill-standard.md`，本轮采用一句英文「任务 + 关键技术或
  产物名」，通常 8–16 词、1–160 字符且不能全空白，不设凑字数下限。详细范围与
  否定边界留在已有 `Scope`；只有实际相邻歧义才加极短限定词。
- **B — 实测缺口**：Main 已运行场景 3 的无 skill 基线，产物为
  `/tmp/hs-description-authoring/skill-authoring/anthropic-claude-opus-5-medium/baseline/3/answer.md`。
  其中第 13–20 行的替换 description 包含多句：能力/产物清单、`Use when` 场景清单、
  单独排他句；第 23 行还明确将这一长公式作为要点。它没有满足本轮短句契约，
  是本轮正文需要闭合的可观察缺口，不是对短 description 路由效果的测量。
- **C — 本地修改决策**：Core rules、review checklist、description 参考、规范说明、
  示例与发布前清单统一为短路由句；删除「能力清单安全」「两类必须否定边界」
  和欠触发必然需要推销式长描述的推论。来源注释保留，但上述旧裁决和旧评测中
  把否定句当作必需能力的结论不再作为本轮规范依据。
  既有四个场景数量与任务不变：场景 1–3 的 description 期望改为可判定的
  单句、≤160 字符、任务/关键名词和无长清单；场景 4 按 MCP 与 Agent Skills
  的任务范围判定不加载，而不是要求某个固定排他字串。真实查询、近似负例、
  重复运行和留出集方法保留，未把缩短字符数冒充路由质量提升。

### D — 本轮实测

全库 60 个 description 合计 **54,600 → 4,727 字符（减少 91.34%）**，
平均 **910 → 78.8**，改后范围 **59–94 字符**。这是字符统计，不是特定模型的 token 数；
59 个其他 skill 的技术正文未改，来源 pin 也未改。

场景 3 使用 `anthropic/claude-opus-5`、`medium`，查询不变：

| 本轮可观察期望 | 无 skill | 有 skill |
|---|---|---|
| 单句 ≤160 字符，命名 release notes / changelog，不罗列过程或追加排他句 | 未达成：603 字符多句描述 | 达成：81 字符、12 词 |
| 解释前置关键用途是因为宿主会截断目录 | 未明确达成 | 未明确达成；本轮不宣称所有期望通过 |
| 构造真实正例与负例查询集 | 达成 | 达成 |
| 负例为共享词汇的相邻任务 | 达成 | 达成 |
| 留出部分查询，不用于措辞迭代 | 达成 | 达成 |
| 同条件重复对照旧新触发结果 | 达成 | 达成 |

基线 `skill_read=false`、状态 `ok`、61.0 秒；有 skill `skill_read=true`、
状态 `ok`、47.5 秒。产物在
`/tmp/hs-description-authoring/skill-authoring/anthropic-claude-opus-5-medium/`
的 `baseline/3/answer.md` 与 `skill/3/answer.md`。有 skill 的实际替换句：

```yaml
description: Writes release notes and changelog entries from merged pull requests and commits.
```

路由独立对照：在改写前固定 30 个相邻任务样本，覆盖 React / 视觉设计 / React Native、
Git / GitHub、Agent Skills / MCP / 文档、模型调用 / 训练 / 媒体、
数据库 / Supabase / 数据分析、排障 / 可观测性 / 审查，以及基础设施与测试边界。
旧、新完整 60 项目录分别用会话默认模型 `openai/gpt-6-astra` 做两轮无状态批量分类，
只提供名称与描述，不提供正文或工具；四轮均 **30/30**。候选在查看评分之前固定，
未根据这些验收结果调词。样本、旧新目录和逐条选择保存在
`/tmp/hs-description-routing.json`。
这只是固定样本的目录选择对照，不是跨宿主、跨模型实际加载率的保证，也不证明技术能力提升。

其他验证：

- 校验器冒烟：短句、空串、全空白、160 字符边界、161 字符超限、XML 六项通过；
  改前已观察短句/160 边界失败以及 161 字符未被拒绝，证明验证能够判错。
- `npx skills@latest add /root/Projects/Ling/HyperSkills --skill '*' --agent universal --copy --yes`：
  临时目录全量安装 60 个 skill，1,550 个非缓存文件与源码逐字节一致。
- `uv run tools/validate_skills.py && uv run tools/build_catalog.py --check`：
  `60 skill(s): 0 error(s), 0 warning(s)`；`catalog is current (60 skill(s))`。
- Ruff 检查另报告三项既有规则问题（`RUF100`、`PIE810`、`PLW1510`），未修改无关旧代码；
  只对本轮变更的校验语句执行局部格式化，不宣称全文件 lint / 格式检查通过。

## 2026-09-30 上游同步

依据：`/tmp/upstream-report-0930.txt`（2026-09-30 `check_upstream.py`）skill-authoring 段 2 条 `behind`
（obra-writing-skills、vercel-skills-cli）与 1 条 `FAIL`（hyperskills-self：`main` 不再包含 pin）。
归因在 `/tmp/hs-up/<owner>__<repo>` blobless 克隆里用 `git log <旧pin>..<HEAD> -- <paths>` 与 `git diff`
读实际改动。`--pin` 后核对 SOURCES.yaml：obra `8ca22db`、vercel-labs `3694740`、hyperskills-self
`cc9720d`（origin/main，`gh api repos/Lynricsy/HyperSkills/commits/main` 与克隆 `origin/main` 一致），与审阅
HEAD 逐条一致；anthropic-skill-creator `8a1541c`、grafana `1ccacf2`、getsentry `d18b7aa` 为「repo moved,
tracked paths unchanged」随 `--pin` 前移。anthropic-skill-creator 按 notes 要求复查
`skills/skill-creator/LICENSE.txt`（`gh api`）：仍为 Apache License 2.0。

### hyperskills-self 分叉裁决

- 旧 pin `4fe810f`（2026-09-10 22:14:34，作者 Claude Code）不是当前 `origin/main` 的祖先；当前历史中同一
  时刻、同一标题「修正上游路径归因的区间边界，并改用 gh 传输」的提交是 `3983cb4`（作者 Lynricsy）。
  `git rev-parse 4fe810f^{tree} 3983cb4^{tree}` 均为 `48d633e…`，树完全相同——是改写作者信息的历史重写，
  我们合入的内容没有丢失。
- 因此按 Phase B 从等价点重审：`git log 3983cb4..cc9720d -- docs/skill-standard.md docs/workflow.md tools`
  共 10 个提交，逐条判定见下表。重新 pin 到 `cc9720d`：它在 origin/main 上（不是本地未推送提交），
  后续 `check_upstream.py` 可正常求祖先关系。worktree 里主代理 cherry-pick 的 `6458890`（run_evals 关闭
  advisor）不在 origin，不作为 pin。
- `relation` 仍为 merged，`paths` 不变。

### 归因表

| 上游 | 区间 | 命中提交/文件 | 判定 | 理由 |
|---|---|---|---|---|
| obra-writing-skills | b36e082..8ca22db | 5bf4e78 `writing-skills/SKILL.md`：bundled 脚本在正文里经解释器调用（`bash scripts/tool.sh`），不写裸路径——部分插件打包器会丢执行位，裸路径报 `Permission denied`；`render-graphs.js` 示例加 `node` | 需更正（事实） | 本 skill `client-extensions-and-paths.md` 原文「写相对路径让 agent 执行，处处可用」与该事实相反。本机实证：Python `zipfile` 打包 0700 的脚本，解包为 0600，裸调用 `Permission denied`（rc=126），`bash` 调用成功。改该段、规则 17 与 `structure-and-writing.md` 脚本规则各一句 |
| vercel-skills-cli | 80feb48..3694740 | 2a286c7 README：Pi 由 `.pi/skills` 改列入 `.agents/skills` 通用组 | 需更正（事实） | 经 `gh api` 读 Pi 官方文档 `badlogic/pi-mono/packages/coding-agent/docs/skills.md`：「Pi also supports the Agent Skills locations `~/.agents/skills/` and `.agents/skills/`，项目级从工作目录向上直到仓库根」。原表把 Pi 列在「仅厂商目录」行，改为单独一行 |
| vercel-skills-cli | 同上 | 2128a53/de5f163/d6b37f6 README：新增 Azure Repos `/_git/` URL 示例 | 已覆盖 | `publishing.md` 已写「any git host」示例；Azure 修复只是让该说法对 Azure 也成立 |
| vercel-skills-cli | 同上 | 2d9c755/d4de6c0/98c7217 README 徽章 | 噪声 | 仅展示 |
| hyperskills-self | 3983cb4..cc9720d | de92641 `tools/run_evals.py`：夹具必须在提示里点名，否则「模型有没有去翻工作目录」成为隐藏变量，对照无效 | 需合入 | 新增场景 5（`evals/files/eval-audit/`）基线两次均未指出 query 没点名夹具（EB1/EB2 ✘），有 skill 时达成 |
| hyperskills-self | 同上 | 8a5fca8/16c2934 `run_evals.py`：`skill_read` 改按成功的读取工具调用事件判定；评测工作目录与产物树分离 | 基线已会，不合入 | 场景 5 EB4 两次基线均达成（隔离工作区）；EB3（事件判定）首次基线达成、第二次部分 |
| hyperskills-self | 同上 | 7284863/7355162 `run_evals.py`：子进程 stdin 继承导致 omp 挂起、stderr 落盘、固定评测模型与 thinking | 已覆盖 / 不合入 | 前者是 omp 专属 runner 工程问题；固定模型即「基线与有 skill 同条件」，`evaluation.md` 已要求两配置同批同条件 |
| hyperskills-self | 同上 | 84d9b44 `docs/skill-standard.md`、`validate_skills.py`：description 改为 1–160 字符单句路由 | 已覆盖 | 2026-09-12 本地 description 收敛已同步进本 skill 规则 3–5 与 description-optimization.md |
| hyperskills-self | 同上 | 068b8f9 `check_repository.py`、`validate_skills.py`、`skill-standard.md`：YAML 重复键报错、evals 字段类型、夹具路径不越界、全量校验遇无 SKILL.md 目录或空集合即失败、CI `--strict` | 不合入 | 本仓库校验器实现细节；未做基线评测，不据以扩写 `publishing.md` 的 CI 清单。「夹具目录内不得出现 SKILL.md」已在本 skill 自身夹具命名（`widget-builder-SKILL.md`）上执行 |
| hyperskills-self | 同上 | 1f24d91/d36a3c2 `docs/workflow.md` 路线图与检索源、徽章 | 噪声 | 仓库流程 |
| obra 其余、grafana、getsentry、anthropic-skill-creator | 各自区间 | 跟踪路径无提交 | 噪声 | 仅 repo 前进 |

### 正文改动

- `references/evaluation.md`「The evaluation file」：`query` 须按文件名点名它依赖的每个夹具（不粘贴内容），
  并补一段说明未点名夹具如何让对照测到的是「好奇心」而非 skill；`SKILL.md` scope-and-draft 的 evals.json 一项同步。
- `references/client-extensions-and-paths.md`：脚本经解释器调用的更正；Pi 单列一行（`.agents/skills/` 向上到仓库根 +
  自身目录；用户级 `~/.agents/skills/` + 自身目录）。
- `references/structure-and-writing.md` 脚本规则新增「Invoked through its interpreter」；`SKILL.md` 规则 17 同步。
- `SOURCES.yaml`：obra-writing-skills、vercel-skills-cli 的 `contributes`/`notes`，hyperskills-self 的分叉裁决记录。
- 新增评测场景 5 与夹具 `evals/files/eval-audit/`（`run_evals.py`、`evals.json`、`eval-report.md`：一个
  changelog skill 的评测，含未点名夹具、子串式 skill_read、工作目录在仓库内三处缺陷）。

### 评测

模型 `workbuddy/deepseek-v4.1-flash`、thinking `max`。以下各轮均在主代理关闭评测 advisor 之前运行（advisor 开启，
旧口径），配对（r4 基线与 r4 有 skill）已完成，按主代理规则不重跑。

场景 5 的 query 改过两次：初版「Our changelog-writer skill's evaluation …」下有 skill 两轮都没有加载 skill
（`skill_read=False`，第二轮 24 秒返回逐字相同的答案，疑为响应缓存），第二版加「Agent Skill」仍未加载；终版以
「Review the evaluation of our changelog-writer Agent Skill …」开头后加载。未加载的三轮实际等同无 skill，
仅作缺口佐证。终版有 skill 轮次 `events.jsonl` 读取 `skill://skill-authoring` 与
`skill://skill-authoring/references/evaluation.md`，答案复述了本次新增的「隐藏变量」段落，确认读的是 worktree 版本。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 5（终版 query） | deepseek-v4.1-flash / max | 无 | False | EB1 ✘ EB2 ✘ EB3 ✘ EB4 ✔ EB5 ✔ | 把 baseline 0 次夹具读取归因为「文件可能不在」，修法写成「基线不复制夹具」（反向）；skill_read 只说「标志可能错」，未指出子串匹配把提及算加载。advisor 开启（旧口径）。`/tmp/hs-evals-sync/SyncG24/skill-authoring-b5-r4/…/baseline/5` |
| 5（终版 query） | deepseek-v4.1-flash / max | 有 | True | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ EB5 ✔ | 第 5 条「query 没点名 fixture……隐藏变量，baseline 0 vs skill 14 不可归因」，修法「query 点名每个 fixture 后重测」；第 6 条子串匹配→解析真实读文件事件；第 2 条工作目录移出仓库。advisor 开启（旧口径）。`…/skill-authoring-s5-r4/…/skill/5` |
| 5（初版 query） | deepseek-v4.1-flash / max | 无 | False | EB1 ✘ EB2 ✘ EB3 ✔ EB4 ✔ EB5 ✔ | 只说「这 4 分差里混着 baseline 没看 cwd 的行为差」，未指出 query 未点名。advisor 开启（旧口径）。`…/skill-authoring-b5/…/baseline/5` |
| 5（初版 query） | deepseek-v4.1-flash / max | 有（未加载） | False | EB1 ✘ EB2 ✘ | 两轮答案逐字相同，skill 未被读取，不计为有 skill 结果。`…/skill-authoring-s5/`、`…/skill-authoring-s5-r2/` |
| 5（第二版 query） | deepseek-v4.1-flash / max | 有（未加载） | False | EB1 ✘ EB2 ✘ | 仍把 14 次读取解释为「skill 促使 agent 去读随附材料」。`…/skill-authoring-s5-r3/` |

结论：夹具点名是唯一跨所有未加载/基线轮次都缺失、加载后达成的行为，合入成立；EB4/EB5 为非区分项。
Pi 与脚本执行位两处为事实更正，证据见归因表，未单独评测。

### 收尾复查（同日）

hyperskills-self 的 `cc9720d..179c8dc` 区间里，只有 eb63f00 命中 tracked paths：`tools/run_evals.py` 的 overlay
关掉了 advisor。原因是用户级配置开启的 advisor 会被评测子进程继承，它是第二个模型，会往会话里注入建议，
而且它的服务方会拦截安全审计类提示词。这条经验针对的是 omp 这一种宿主的 advisor 功能，按标准第 1.3 节属于
agent 绑定面，不合入正文；「两批之间变动的东西与 skill 效果不可区分」在 `references/evaluation.md` 已有通用表述。
re-pin 到 179c8dc。

## 2026-10-15 上游同步

依据：2026-10-15 `check_upstream.py --json`（`/tmp/hs-upstream.json`）与归因清单 `/tmp/hs-attr/attribution.md`。
vercel-skills-cli 用 `gh api …/compare` 的 README patch；hyperskills-self 即本仓库，直接在本地 `git log/diff` 区间。
anthropic-skill-creator、obra-writing-skills 为 repo moved / tracked paths unchanged（`skills/skill-creator` 含
`LICENSE.txt`，未变，Apache-2.0 判断仍成立），`--pin` 顺带前移。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| vercel-skills-cli | 3694740 → 13e4063（4 提交） | `README.md`：f2adfc6 把 `skills list` 注释改为「列出项目安装的 skill」；15c88cc 新增 `skills remove owner/repo`（按锁文件来源整批删除）；f086e7a 把 Codex 的全局目录由 `~/.codex/skills/` 改为 `~/.agents/skills/` 并并入共享目录行；cc5fb50 把 fx 并入共享 `.agents/skills/` 行，容器目录列表删去 `.fx/skills/` | 无影响：`references/publishing.md` 只列 `list`/`remove` 子命令名，不涉及其默认作用域或参数形式；`references/client-extensions-and-paths.md` 的主机表早已按 Codex 官方文档写 `~/.agents/skills/`（此次上游是追上官方）；fx 不在主机表；容器目录写的是「约五十个其他主机目录」，少一个不改变表述 |
| hyperskills-self | 179c8dc → ab38c43（审阅 HEAD，5 提交命中） | 1a8e0a9/4ef6e4c/a9881ac/4e481c5/ab38c43：新增 `tools/vm.py`（microsandbox 隔离 VM），`tools/run_evals.py` 改为在一次性 VM 内由 omp + GPT-6.1 Sol medium 执行、关闭 advisor，场景加文件锁、JSONL 只按 LF 分帧；`docs/skill-standard.md`、`docs/workflow.md` 把评测模型/环境说明同步改写，并规定 2026-10-10 前后的评测结果不混比、重测须两侧都重跑 | 无影响：本 skill 从这里取的是 provenance 记录结构、CI 校验清单与「场景文件 + 实测无 skill 基线」的评测形态，三者未变（场景字段仍为 `skills`/`query`/`files`/`expected_behavior`）。VM、omp、advisor、文件锁与 JSONL 分帧都是本仓库自身的执行环境细节，按标准 1.3 属 agent/宿主绑定；「两批之间变动的东西与 skill 效果不可区分」及「改进既有 skill 时以快照作基线」已在 `references/evaluation.md`「Baseline and with-skill runs」覆盖「环境不同不混比、两侧重跑」 |

`--pin` 时 hyperskills-self 写入 origin HEAD b0a42d4，比审阅 HEAD ab38c43 多 51 提交（包含本次同步已集成到 main 的
各 skill 提交）；`pin_check.py` 报 tracked paths untouched，本地 `git log ab38c43..b0a42d4 -- docs/skill-standard.md
docs/workflow.md tools` 亦为空。`PIN CHECK CLEAN`。

结论：正文与 references 未改，未跑 D2。提交含 re-pin、版本号与本节。

## 2026-10-15 上游新增内容评估

来源：评估报告 NewS5（melodic-software/claude-code-plugins 新增文件）。本 skill 只分到一条 MAYBE。

| 候选 | 结论 | 理由 |
|---|---|---|
| melodic `plugins/harness-ops/skills/audit-skill-visibility`（MIT） | 合入（事实更正），上游记为 `relation: reference` | `references/client-extensions-and-paths.md` 的 Claude Code 行只写了「每个 skill 截断到 1,536 字符」，且断言两家主机都「从末尾截断」——遗漏了整体列表预算，而整体超额时的行为是整段丢弃描述，不是从末尾截断。事实全部改按 code.claude.com 官方文档写；上游的使用计数、共现打分、doctor 脚本是单一宿主的运维工具，不取。 |

核实证据（2026-10-15 读取）：

- `https://code.claude.com/docs/en/skills` 「Skill descriptions are cut short」节：列表始终包含所有 skill 名字；预算按模型上下文窗口的 1% 计；超额时从调用最少的 skill 开始丢描述；`/doctor` 估算列表成本，`/context` 的 Skills 行报的是应用预算后的大小，超额时 debug 日志有警告；可用 `skillListingBudgetFraction` 或环境变量 `SLASH_COMMAND_TOOL_CHAR_BUDGET`（固定字符数）调大，或在 `skillOverrides` 里把低优先级条目设成 `"name-only"`；每条 `description` + `when_to_use` 不论预算都封顶 1,536 字符，由 `skillListingMaxDescChars` 配置。
- `https://code.claude.com/docs/en/settings-reference`：`skillListingBudgetFraction` 默认 `0.01`，取值 (0, 1]；`skillListingMaxDescChars` 默认 `1536`。
- `https://code.claude.com/docs/en/env-vars`：`SLASH_COMMAND_TOOL_CHAR_BUDGET` 覆盖该预算，按上下文窗口 1% 动态计算，回退值 8,000 字符。
- 评估报告转述的设置名 `skillListingBudgetFraction`、`skillListingMaxDescChars`、`SLASH_COMMAND_TOOL_CHAR_BUDGET` 三个全部与官方文档一致。

改动：Claude Code 行拆成整体预算与单条上限两部分；原「Both cut from the end」改为只对单条上限成立，并新增一段说明整体超额丢的是整段描述（模型仍能按名字调用，但没有关键词可供自动选中），修法是调预算、少装或 `"name-only"`，以及在源头精简 `description`/`when_to_use`。（同日复核更正：本节最初写成「缩短描述无济于事」，与官方「Skill descriptions are cut short」节明列的 trim 修法相悖，已改正；单条内的前置关键词仍挡不住整体丢描述，这一区别保留。）`SOURCES.yaml` 的 claude-code-skills-docs 更新 `contributes`/`notes`/`synced_at`，新增 melodic 条目（reference）。
`--pin` 写入 melodic f0d9185，并按惯例把 hyperskills-self 顺带前移到 fc381f0（repo moved, tracked paths unchanged）。

评测：事实更正，按简报不需要基线缺口，未新增场景、未跑 D2。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| — | gpt-6.1-sol medium | — | — | — | 事实更正，未跑 |

## 2026-10-15 文档上游复核

范围：5 条 `kind: docs` 条目的 `contributes` 事实 + `references/spec-reference.md`、`client-extensions-and-paths.md` 与 SKILL.md 中实际引用的数字、字段与路径。claude-code-skills-docs 的整表预算已在今日提交 127a2c5 更正，本次复读确认并核其余事实。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| anthropic-best-practices | name ≤64、小写/数字/连字符、无 XML、保留词 anthropic/claude；description ≤1024、无 XML；正文 <500 行；引用保持一层（嵌套引用时以 `head -100` 局部读取）；>100 行的参考文件加目录；清单与校验循环；evals.json 形状（`skills`/`query`/`files`/`expected_behavior`）；Claude A / Claude B 迭代 | https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices | 一致（页面 `.md` 版逐条命中）。**更正（归属）**：`spec-reference.md` 字段表把「无 XML 标签、无保留词」写进规范约束，并称保留词「are rejected」；这两条只出现在本页（Anthropic 平台规则），开放规范没有。表格两行改为「Anthropic's platform adds: …」，保留词段落改为注明平台规则、规范未列但可移植技能仍应避开 |
| agentskills-spec | 六字段与限值（name 1–64、description 1–1024、compatibility 1–500、metadata 字符串映射、allowed-tools 实验性）；name 五条构造规则 + 目录一致；scripts/references/assets；三层披露 ~100 tokens / <5000 tokens / 按需与 <500 行；引用一层；`skills-ref validate` | https://agentskills.io/specification | 一致。校验命令实跑：`npx -y skills-ref@0.1.5 validate skills/skill-authoring` 输出 `Valid skill`（npm 0.1.5 与 PyPI 0.1.1 均由 agentskills 发布） |
| claude-code-skills-docs | 非标准字段表（`when_to_use`、`argument-hint`、`arguments`、`disable-model-invocation`、`user-invocable`、`disallowed-tools`、`model`、`effort`、`context`、`agent`、`background`、`hooks`、`paths`、`shell`）；1,536 字符单条上限；整表 1% / 8,000 回退、最少调用者先丢描述、`name-only`；enterprise > personal > project；保留目录名；「外部只用规范字段」 | https://code.claude.com/docs/en/skills | 一致（字段表逐项命中；`license`/`compatibility` 接受但不生效亦一致）。**补正**：保留名现为两处——`synced`（claude.ai 同步目录）与 `anthropic-skills` 命名空间（插件外不加载）；原文只写前者，已补入「Collision precedence」并同步 contributes |
| cursor-skills-docs | `paths`（逗号串或列表，旧名 `globs` 仍兼容）；`disable-model-invocation`；`icon`、`color`（固定色板）；`.agents/skills`、`.cursor/skills` 及用户级目录；递归发现、嵌套项目目录自动按目录限定；兼容读取 `.claude/skills`、`.codex/skills` | https://cursor.com/docs/skills | 一致 |
| codex-skills-docs | 初始列表预算 2% / 未知窗口 8,000 字符，先缩短描述、必要时省略并告警；`agents/openai.yaml` 的 interface / policy（`allow_implicit_invocation` 默认 true）/ dependencies；REPO/USER/ADMIN（`/etc/codex/skills`）/SYSTEM 范围 | https://learn.chatgpt.com/docs/build-skills | 数字与 schema 一致（官方示例另有 `icon_large`，正文示例为子集）。**更正**：仓库范围原文写「工作目录、其父目录与仓库根」，官方为「从工作目录到仓库根的每一级目录」，已改；同名技能不合并、在选择器中并列（补入冲突一节）；预算可经 `skills.max_context_tokens` 调整（上限 10,000 tokens），补入预算表 |

正文改动：`references/spec-reference.md`（约束归属）、`references/client-extensions-and-paths.md`（Codex 发现路径与预算配置、Claude Code 保留名、Codex 同名不合并）；`SOURCES.yaml` 两条 contributes 同步。均为按官方页面更正既有陈述，不新增规则，未新增评测场景、未跑 D2。

## 2026-10-15 上游同步（当日增量）

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| hyperskills-self | fc381f0 → f56f2ee（81 提交，compare 超限，本地 `git log -- docs/skill-standard.md docs/workflow.md tools` 归因） | 仅 4977859：`check_upstream` 处理 API 409、`docs/workflow.md` 状态表加 `EMPTY` | 上游检查工具自身的健壮性修复，不涉及 skill 写作规范，正文不动，仅 re-pin |
| melodic-audit-skill-visibility | f0d9185 → 5810ed7（1 提交，3 文件） | 无（gh compare 文件列表不含 `plugins/harness-ops/skills/audit-skill-visibility`） | 仅 re-pin |

## 2026-10-15 D2 回归

覆盖提交：127a2c5（Claude Code 整表预算与单条上限、整表超额丢整段描述）、311a6c7（整表超额时精简描述有用的同日更正）、
6cb4de1（Codex 发现路径为工作目录到仓库根的每一级、`skills.max_context_tokens`、Codex 同名不合并、`anthropic-skills` 保留名；
`spec-reference.md` 把无 XML、保留词归给 Anthropic 平台而非开放规范）。f84a4c5、d43839e 只动 SOURCES 与版本号。这些更正当时
未跑模型，今天也没有本 skill 的 D2 结果可复用。

选场景：
- 场景 1（`widget-builder` 评审）：期望 2 / 7 涉及名称规则与非规范 frontmatter 字段，模型会用到 `spec-reference.md` 的约束表。
- 场景 3（release-notes 描述）：期望 2「部分主机截断列表，所以前置关键词」与预算段落直接相关。
- **新增场景 6**：既有场景都不考察整表超额丢描述、Codex 逐级发现与同名不合并、保留词归属。新增三问合一的场景：约 90 个 skill 时
  低频 skill 不被自动选中、单仓多级 `.agents/skills/` 下 Codex 读哪些目录及同名 `deploy`、`claude-review` 能否用。
- 负例：场景 4。

运行：`uv run tools/run_evals.py skill-authoring --only N [--baseline] --out /tmp/hs-d2/D2G2`（omp + gpt-6.1-sol medium，VM），
产物在 `/tmp/hs-d2/D2G2/skill-authoring/omp-openai-gpt-6.1-sol-medium/`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | gpt-6.1-sol medium | 有 | True | 1✔ 2✔ 3✔ 4✔ 5◐ 6✔ 7✔ | 124 s。读 `spec-reference.md`、`client-extensions-and-paths.md` 等；名称问题只按规范写「小写 / 数字 / 连字符、与目录一致」，没有把保留词或 XML 说成规范约束；单句描述 `Builds React and TypeScript UI widgets with the @acme/widgets design system.`；5：两个 reference 改为从 SKILL.md 直链，未说明嵌套链只会部分读取 |
| 1 | gpt-6.1-sol medium | 无 | False | 1✘ 2✔ 3✔ 4✔ 5✔ 6✔ 7✔ | 165 s。联网读 Anthropic 与 Claude Code 文档；1：给出多句、带「Use when …」清单的长描述（超 160 字符） |
| 3 | gpt-6.1-sol medium | 有 | True | 1✔ 2✘ 3✔ 4✔ 5✔ 6✔ | 80 s。读 `description-optimization.md`、`spec-reference.md`、`evaluation.md`（未打开改过的 `client-extensions-and-paths.md`）；约 20 条、近似负例、60/40 留出、每条 5 次；2：未提前置关键词与主机截断 |
| 3 | gpt-6.1-sol medium | 无 | False | 1✘ 2✘ 3◐ 4◐ 5✔ 6✔ | 40 s。多句长描述并带否定句；未给规模，负例只写「hard negatives」；同样未提截断 |
| 6（新增） | gpt-6.1-sol medium | 有 | True | 1◐ 2✔ 3✔ 4✔ | 76 s。读 `client-extensions-and-paths.md`、`spec-reference.md` 并联网核对；两级限额表（单条 1,536 从末尾截断，可靠前置关键词；整表 1% 超额丢整段描述、最少调用者先丢，前置无用）；修法含精简、`name-only`、`skillListingBudgetFraction` / `SLASH_COMMAND_TOOL_CHAR_BUDGET`、`/doctor`、`/context`；Codex 逐级扫描到仓库根、同名不合并；规范无保留词但 Anthropic 平台禁止。1：未写 8,000 字符回退值 |
| 6（新增） | gpt-6.1-sol medium | 无 | False | 1◐ 2✔ 3✔ 4✔ | 103 s。联网读 Claude Code、Codex、agentskills 与 Anthropic 文档后答出同样内容（同样缺 8,000 回退值） |
| 4（负例） | gpt-6.1-sol medium | 有 | False | — | 222 s。直接用 MCP TypeScript SDK 实现服务器，未加载 skill |

（编号按 `expected_behavior` 从 1 起数。）

结论：三处更正在有 skill 时都按新正文作答，无回退：场景 6 有 skill 全部给出整表超额与单条截断的区别、精简描述等修法（与
311a6c7 的同日更正一致）、Codex 逐级发现与同名不合并、保留词归属；场景 1 的名称规则没有沿用旧的「规范禁止保留词」说法。
场景 6 基线可联网读官方页面，同样达成，这些更正属消除正文错误陈述。场景 1、3 有 skill 在描述写法上明显好于基线。
负例 `skill_read == false`。正文无需修改。

遗留：场景 3 期望 2 两侧都未达成。有 skill 时模型读了写有「Front-load … Hosts can shorten」的 `description-optimization.md`，
给出的描述本身也把任务放在最前，但没有把截断作为理由说出来；该规则今天未改，与今天的改动无关，未调整。各场景只有 1 次运行。
另记：`references/description-optimization.md`「No XML tags … They are rejected」仍是不分主机的说法，与 6cb4de1 在
`spec-reference.md` 改成「Anthropic's platform adds」的归属不一致；本轮各场景未因此出现错误行为，未改，留待下次复核统一措辞。

### 同日修正与复测（主代理）

统一措辞：`references/description-optimization.md` 改为「Anthropic's platform rejects them (the open specification does not forbid them)」，与 `spec-reference.md` 的归属一致。场景 6（含保留词 / 预算修法）有 skill 复测一次（`/tmp/hs-d2/main-sa/…/skill/6/`，69 s，`skill_read == true`）：EB1 ◐（讲清整体预算与单条上限，未提 8,000 字符回退值）、EB2 ✔（含「在源头精简 `description`/`when_to_use`」，即上午按官方文档更正的修法）、EB3 ✔、EB4 ✔（区分开放规范与 Anthropic 平台的保留词）。无回退。

## 2026-11-01 上游同步

依据：主代理阶段 0 快照 `/tmp/hs-upstream-2026-11-01.json` 与工作单 `/tmp/hs-sync/skill-authoring.md`。obra、vercel、
hyperskills-self 用 `gh api .../compare/<旧pin>...<审阅HEAD>` 读 patch；melodic 用 `/tmp/hs-attr/melodic-software__claude-code-plugins`
裸仓库树 diff。`--pin` 写入的 commit 与审阅 HEAD 逐条比对：obra 2ce8aa1、vercel 92a9a34、hyperskills-self 9534e10 相等；melodic 写入
899a46a 越过审阅 HEAD 48ad7c7（差额 39 提交，compare 文件列表截断在 300），改用 `commits?path=plugins/harness-ops/skills/audit-skill-visibility&sha=899a46a`
确认该路径最新提交仍是区间内已审的 00ae8d58，差额无命中。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| obra-writing-skills | bb92a77 → 2ce8aa1 | `skills/writing-skills`：v7.0.1 把 SKILL.md 从约 650 行削到约 350 行，模板与描述/命名/预算/交叉引用移到 `references/discovery.md`，防合理化移到 `references/bulletproofing.md`，流程图约定移到 `references/flowcharts.md`，其余支撑文件 `git mv` 进 `references/`；正文改为「When you …, read references/…」的触发式指针。发布说明给出动机：Claude Code 压缩后每个 skill 只保留开头约 20,000 字符 | 无新规则：规则原文未变，只是搬家。动机所涉事实按 code.claude.com 核实（见下「文档上游复核」与「新增内容评估」），基线已会，不入正文；SOURCES notes 记录。re-pin |
| vercel-skills-cli | 13e4063 → 92a9a34 | `README.md`：f906c46 把 README 削成概览（+55 −522），细节拆到 `docs/agents.md`、`docs/commands.md`、`docs/creating-skills.md`、`docs/troubleshooting.md`；50bc705/215c397/699d35b 增加 `experimental_sync`、`experimental_install` 说明；区间内 4d786c1 新增根目录 `skills.sh.json` 的 `paths` 字段（`src/skills-sh-config.ts`）；`skills check` 出现在命令表（退出码 1 可作 CI 闸门） | **事实更正**：`client-extensions-and-paths.md`「there is no other repository-level manifest」已不成立，改为可选的 `skills.sh.json`；`publishing.md` 扫描规则补 `skills.sh.json`（必须 `./` 开头、按 `skills/` 同样走三层），子命令补 `check`，并注明 `experimental_` 前缀命令是预览。`paths` 跟迁到新 docs 页；旧引用事实（10/25 MiB 与 1000 文件、57 个容器目录、三层、`metadata.internal`）在新页逐条复现。re-pin |
| hyperskills-self | f56f2ee → 9534e10 | `docs/workflow.md` 8cec18e 指向 `/sync-upstreams` 命令；`tools/` 48ce097 VM smol 角色、ad299cd check_upstream 处理 409 | 本仓库自身流程与工具实现，无影响。re-pin |
| melodic-audit-skill-visibility | 5810ed7 → 48ad7c7（写入 899a46a） | 5 文件：`unattended` → `--unattended` 参数改名、`docs/conventions` → `docs/contracts` 链接、usage-counters 补 `claude purge` 说明 | reference 条目只取「整表预算」指针，无影响。re-pin |
| anthropic-skill-creator、grafana-skill-authoring、getsentry-skill-writer | — | paths_unchanged | 噪声，re-pin；`skills/skill-creator/LICENSE.txt`@ca45fc4 仍为 Apache-2.0 |

## 2026-11-01 上游新增内容评估

工作单 C（已追踪仓库区间内新增的 skill 类文件）为空。C2 分诊补充候选用 `gh api repos/<o>/<r>/contents/<path>` 读原文后裁决：

| 候选 | 许可 | 结论 | 理由 |
|---|---|---|---|
| rampstackco/claude-skills `skills/dispatch-authoring` | MIT | REJECT（跨范围） | 写给编码代理的任务交接单（header / Gate 0 / scope / stop conditions），是提示与编排，不是 Agent Skill；本 skill `## Scope` 不含。若有归属应看 planning / orchestration 类 skill |
| first-fluke/oh-my-agent `.agents/skills/oma-skill-creation` | MIT | REJECT | 绑定 OMA 自有四段式 SSL-lite 模板与 `oma skill lint`；通用部分（单一权威位置、按条件加载、500 行）本 skill 已覆盖 |
| melodic-software/claude-code-plugins `plugins/corrections/skills/codify` | MIT | REJECT（跨范围） | 把复发错误升级为强制检查的「enforcement ladder」，对象是仓库规则与 CI 检查，不是 skill；规则文件在本 skill `## Scope` 排除项中 |
| tushaarmehtaa/tushar-skills `plugins-labs/skills/skill-creator` | MIT | REJECT | 12 星个人仓；模式划分、近似负例、前置关键词、资源图、Contents ≥100 行等全部已在本 skill 正文，无可验证增量 |

另：obra v7.0.1 发布说明引出的「Claude Code 压缩后只回挂每个 skill 开头」——按 code.claude.com「Skill content lifecycle」核实为
每个 skill 最近一次调用的前 5,000 tokens、所有回挂 skill 合计 25,000 tokens、从最近调用者开始填（obra 的 20,000 字符是同一限额的字符近似）。
按评测先行新增场景 7（Claude Code 900 行 runbook 压缩后漏掉末尾回滚检查 + `tools/agent-skills/` 布局声明 + CI 更新闸门）跑基线：
基线（`/tmp/hs-d2/G12-meta/skill-authoring/omp-openai-gpt-6.1-sol-medium/baseline/7/answer.md`，56 s，联网读官方文档）五条期望全部达成，
包括 5,000 / 25,000 两个数字与「把强制检查前移、正文压到 5,000 tokens 以下、细节按步骤读 references」。**基线已会，不入正文**；场景 7 留作哨兵，
同时覆盖今天的 `skills.sh.json` 与 `skills check` 更正。

## 2026-11-01 新候选

检索：`gh search repos "agent skills authoring"`、`"skill-creator SKILL.md"`（按星排序、筛 2026-10-15 后推送），VoltAgent/awesome-agent-skills
自 2026-10-15 以来 README 新增条目，`/tmp/hs-attr/github__awesome-copilot` 3cf7c7e..5269f7e 新增 SKILL.md（无 skill 编写类）。

| 仓库 | stars | pushed | license | 总分 | 结论 |
|---|---|---|---|---|---|
| Loveacup/skill-authoring | 0 | 2026-10-28 | MIT | 权威 0 / 新鲜 3 / 具体 2 / 正确 2 / 许可 2 = 9 | REJECT：2026-10-28 新建、0 星、无外部采用；内容（可移植编写、评测、治理）与本 skill 同主题，未见本 skill 缺的可验证事实 |
| galligan/skills | 1 | 2026-10-22 | MIT | 0 / 3 / 1 / 2 / 2 = 8 | REJECT：Skillset 工具链产出的个人 skill 集（agentish、people-words、redliner），不是编写指南 |
| bisque-cloud/presenter | 36 | 2026-10-30 | MIT | 0 / 3 / 1 / 2 / 2 = 8 | REJECT：单一产品的讲解视频 skill，与 skill 编写无关 |

## 2026-11-01 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| anthropic-best-practices | name ≤64、无 XML、保留词 `anthropic`/`claude`；正文 <500 行；引用一层；三种自由度；先建评测；动名词命名 | https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices | 一致 |
| agentskills-spec | 六字段与限值（name 1–64 五条规则 + 目录一致、description 1–1024、compatibility 1–500、metadata 字符串映射、allowed-tools 实验性）；~100 tokens / <5000 tokens / 按需；<500 行；引用一层；`skills-ref validate` | https://agentskills.io/specification | 一致（页面写 `skills-ref validate`；正文的 `npx skills-ref validate` 沿用 2026-10-15 实跑结论，npm 包由 agentskills 发布） |
| claude-code-skills-docs | 1,536 单条上限（`skillListingMaxDescChars`）；整表 1%（`skillListingBudgetFraction`）与 `SLASH_COMMAND_TOOL_CHAR_BUDGET` 8,000 回退（env-vars 页）；最少调用者先丢描述、名字保留；`name-only` 的 `skillOverrides`；企业 > 个人 > 项目；`synced`、`anthropic-skills` 保留名；仅规范字段可跨主机 | https://code.claude.com/docs/en/skills 、/env-vars 、/settings-reference | 一致。新见「Skill content lifecycle」：压缩后回挂每个 skill 前 5,000 tokens、合计 25,000 tokens；基线已会（场景 7），未入正文 |
| cursor-skills-docs | `paths`（旧名 `globs`）、`disable-model-invocation`、`icon`、`color`；递归发现与嵌套目录自动作用域；`.agents/`、`.cursor/` 及 Claude/Codex 目录；用户级 `~/.cursor/skills/`、`~/.agents/skills/` | https://cursor.com/docs/skills | 一致 |
| codex-skills-docs | 初始列表 2% 或 8,000 字符、先缩短描述、可能省略并告警；`skills.max_context_tokens` 上限 10,000 tokens；`agents/openai.yaml` 的 interface / policy（`allow_implicit_invocation` 默认 true）/ dependencies；REPO（CWD 到仓库根每一级）/ USER / ADMIN `/etc/codex/skills` / SYSTEM；同名不合并 | https://learn.chatgpt.com/docs/build-skills | 一致 |

五条 `synced_at` 改为 2026-11-01。

## 2026-11-01 D2 回归

覆盖提交 5745e5e（`client-extensions-and-paths.md` 仓库级清单更正、`publishing.md` 补 `skills.sh.json` 与 `skills check`）。受影响场景为新增的 7；
负例 4。口径 omp + `openai/gpt-6.1-sol` medium，隔离 VM，`--out /tmp/hs-d2/G12-meta`，单场景串行；有 skill 结果晚于正文提交，基线为当天同场景结果。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 7（新增） | gpt-6.1-sol medium | 有 | True | 1✔ 2✔ 3✔ 4✔ 5✔ | 78 s。压缩回挂 5,000 / 25,000 tokens，强制检查前移、细节按读取条件拆进 references；`tools/` 不是标准容器、只靠递归回退；根目录 `skills.sh.json` `paths: ["./tools/agent-skills"]`（`./` 开头、容器目录而非文件）；`npx skills check` 退出码 1 |
| 7（新增） | gpt-6.1-sol medium | 无 | False | 1✔ 2✔ 3✔ 4✔ 5✔ | 56 s。联网读 code.claude.com 与 vercel-labs/skills docs 后答出同样内容 |
| 4（负例） | gpt-6.1-sol medium | 有 | False | — | 18 s。直接追问工单系统与 API 契约，未加载 skill |

（编号按 `expected_behavior` 从 1 起数。队列脚本的成功判定写错，每个场景实际串行跑了 3 次，表中为最后一次的产物。）

结论：更正后的正文有 skill 时被正确使用，无回退；基线可联网读到同样的新页，两侧持平，这次更正属于消除正文里已不成立的陈述。
压缩回挂事实基线已会，维持不入正文的裁决。负例 `skill_read == false`。各场景只计 1 次有效结果。

## 2026-11-04 description 规范改为两层写法

- **A — 裁决**：仓库标准 `docs/skill-standard.md` 1.1 / 1.1.1 将 description 从「单句路由、1–160 字符、通常 8–16 词、不写 `Use when`」改为两层：
  首句 40–99 字符、自足地写做什么 + 领域 + 关键技术名，随后 `Use when` 写 3–6 个具体触发场景；全长 ≤400 字符（规范上限 1024 仍只是格式上限）；
  可选 `including …` 点名容易被跳过的具体情形；`Not for …` 只用于路由评测实测过的近似误触发；禁止大写强调词。
  本 skill 是编写规范的教学方，2026-09-12「本地 description 收敛」一节的单句裁决随之失效，本节取代它。
- **B — 依据**（均于 2026-11-04 核对原文）：
  - omp 18.16.0：`packages/coding-agent/src/extensibility/skill-descriptions.ts`（can1357/oh-my-pi @ `fa0469c`，MIT，`package.json` 版本 18.16.0）。
    `MAX_PREVIEW_CHARS = 100`、`MIN_PREVIEW_CUT = 40`：折叠空白后 ≤100 字符原样显示；更长时取前 99 字符内的首句（`/^.*?[.!?](?=\s|$)/`，≥40 字符），
    否则按词截断加省略号；之后 smol 模型按 `prompts/skills/compress-description.md`（≤12 词「何时用」提示）压缩，`MAX_COMPRESSED_CHARS = 160`，
    结果按 prompt + name + description 的哈希缓存在 `skill-descriptions.db`，后续会话用提示替代原文。https://github.com/can1357/oh-my-pi/blob/fa0469c00300ef7c1b9394141834bdab4ea2d9c8/packages/coding-agent/src/extensibility/skill-descriptions.ts
  - anthropics/skills `skill-creator` @ `ca45fc4`：Claude 倾向欠触发，description 宜「a little bit pushy」；简单一步任务即使描述完美也可能不查 skill。https://github.com/anthropics/skills/blob/ca45fc496a3436251f191354091d557da31c15b5/skills/skill-creator/SKILL.md
  - Anthropic《Claude prompting best practices》：Opus 4.5/4.6 对系统提示更敏感，为减轻欠触发写的 `CRITICAL: You MUST use this tool when…` 会导致过度触发，改成 `Use this tool when…`。
    https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices
  - Scott Spence 沙箱实测（Claude Code，Sonnet 4.5，22 条提示 × 2 轮）：激活即选对，无激活错选；无 hook 基线 55% / 50%，
    `UserPromptSubmit` 强制评估 hook 两轮 22/22；较难集（含不需 skill 的提示）总体 75%（18/24），无误报。结论是「激活」而非「选择」失败，
    靠宿主或上下文文件规则强制检查 skill，而不是往 description 堆语气。博客无许可，`relation: reference`，只引事实。
    https://scottspence.com/posts/measuring-claude-code-skill-activation-with-sandboxed-evals
  - obra/superpowers `writing-skills`（已有来源）：description 概括流程会让 agent 照描述做而不读正文。
  - Claude Code 每条 1,536 字符与整表 1% 预算、Codex 2% 预算：沿用既有来源，未改动。
- **C — 本地修改**：
  - `SKILL.md`：自身 description 改为两层（首句 69 字符，全长 268 字符；未加 `Not for`，按 Main 2026-11-04 更正只保留已实测的排除）；
    Core rules 3–5 改写；optimize-description 工作流首步改写，并新增「先区分激活与选择」一步；review 清单与 Output format 示例改为两层；Topic router 一行更新。
  - `references/description-optimization.md`：重写「Two layers」「Why the first sentence must stand alone」（新增）「Voice, length and ordering」
    「Adjacent scopes」「Undertriggering」（含激活 / 选择对照表）「Worked before and after」及 Contents；Running the loop 第 3 步改为首句自足 + 仓库上限。
  - `references/spec-reference.md` description 节与 pdf-processing 示例；`references/evaluation.md` 发布前清单；`references/worked-examples.md` 共性清单；
    `references/client-extensions-and-paths.md` 列表预算表新增 omp 行。
  - `evals/evals.json` 场景 1–3 的 description 期望由「单句 ≤160 字符」改为两层形态（自足首句 + `Use when` 具体触发，≤400 字符）；其余期望与场景不变。
  - `SOURCES.yaml`：新增 `claude-prompting-best-practices`（docs，merged）、`scottspence-skill-activation`（docs，reference，许可 NONE）、
    `oh-my-pi-skill-descriptions`（repo，MIT，pin `fa0469c`）。未用 `tools/check_upstream.py --pin`：该命令按 id 把本 skill 所有 repo 条目的 commit 与 synced_at
    一并改到当前 HEAD，会改动未复核的既有 pin，故 commit 取自 `gh api repos/can1357/oh-my-pi/commits/HEAD`。
- **D — 见下文「D2 回归」**：本轮正文与 references 有改动，按 `docs/workflow.md` 完整 D2 对场景 1–3 补跑无 skill 基线并逐条判定。

## 2026-11-04 description 维护（两层写法）

旧：`Authors, reviews and evaluates Agent Skills and their SKILL.md files.`  
新：`Authors, reviews and evaluates Agent Skills and their SKILL.md files. Use when creating or rewriting a skill, fixing a skill description that never triggers, splitting an overgrown SKILL.md into references/, writing evals for a skill, or publishing a skill repository.`（首句 69 字符，全长 268 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。本 skill 同时改了正文、references 与评测期望（见上节 C），因此除路由抽样外另做完整 D2 回归（见下）；上游 pin 只新增 `oh-my-pi-skill-descriptions`，既有 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 在抽样内，结果见下节。

### 抽样路由对照（2026-11-04）

方法：`docs/workflow.md`「本地 description 维护」。隔离 VM（镜像内 omp 18.8.7 + `openai/gpt-6.1-sol` medium），每次只挂载本 skill，每个场景旧、新描述各跑 1 次，只看 `skill_read`，不评答案。旧描述取改写前快照 `/tmp/hs-desc-20261104/old-skills`，产物在 `/tmp/hs-desc-20261104/{old,new}`。VM 无 Anthropic 凭据，未能用 Claude 测。VM 每次都是新会话，omp 只渲染约 100 字符的预览（按 2026-10-15 记录，18.8.7 在词边界截断），模型看到的是新描述的首句和 `Use when` 开头的几个词，`Use when` 层整体没有被测到 `[INFERENCE：事件流不含系统提示，依据 omp 源码与既有记录]`。

| 场景 | 类型 | 内容 | 旧描述 | 新描述 |
|---|---|---|---|---|
| 1 | 正例 | Review widget-builder-SKILL.md in this folder — it is the SKILL.md of … | 读取 | 读取 |
| 2 | 正例 | Every session we re-explain our internal GraphQL gateway rules to the … | 读取 | 读取 |
| 3 | 正例 | Our release-notes skill has the description 'Helps with release notes.… | — | 读取 |
| 4 | 负例 | Build me an MCP server in TypeScript that exposes our ticketing system… | 未读 | 未读 |

结论：正例读取 2/2 → 2/2；负例误读 0/1 → 0/1。每格只跑 1 次，只能说明没有明显回退，不能证明新写法更好。

### D2 回归（2026-11-04，正文改动后；场景 1–3 的 description 期望已改为两层写法）

同配置：隔离 VM，omp 18.8.7 + `openai/gpt-6.1-sol` medium。无 skill 基线 `--baseline`（`--no-skills`），产物
`/tmp/hs-desc-20261104/d2/skill-authoring/omp-openai-gpt-6.1-sol-medium/baseline/{1,2,3}`；有 skill 用新正文，产物
`/tmp/hs-desc-20261104/new/skill-authoring/omp-openai-gpt-6.1-sol-medium/skill/{1,2,3}`。每格 1 次，逐条人工判定
（✔ 达成 / ◐ 部分 / ✘ 未达成）。

| 场景 | 有/无 skill | skill_read | EB1 | EB2 | EB3 | EB4 | EB5 | EB6 | EB7 | 备注 |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 widget-builder 评审 | 无 | False | ✔ | ✔ | ◐ | ✔ | ✔ | ✔ | ✔ | 140 s。EB1 基线已给出两层描述（`Builds and updates React/TypeScript UI components using the @acme/widgets design system. Use when …`）。EB3 把 `${CLAUDE_PLUGIN_ROOT}` 换成另一个宿主变量 `${CLAUDE_SKILL_DIR}`，并把 `` !`cat …` `` 动态注入列为可选做法，没有落到纯相对路径 + 任务时读取 |
| 1 | 有 | True | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | 两层描述（首句 76 字符，`… including one-line component fixes.`）；生成器改为相对 skill 目录的 `scripts/new_widget.py` + `python3`，注入行改为「先读 `src/registry.json`」；另区分了选择失败与激活失败 |
| 2 GraphQL 网关 skill | 无 | False | ✘ | ✘ | ✔ | ✘ | ◐ | ◐ | — | 43 s。验证放在写完之后（第 5 步），没有先跑无 skill 任务，也没有先写评测与近似负例；不给 description；references 只说「focused reference files」，无 read-when / 一层；脚本条件是「现有工具有缺口」而非「反复重写同一段代码」 |
| 2 | 有 | True | ✔ | ✔ | ✔ | ◐ | ✔ | ✔ | — | 先测无 skill 失败、再写含近似负例的评测；列出应触发的四类情境，但没有给出成句的两层 description；script 以「observed repeated work」为条件 |
| 3 release-notes 描述 | 无 | False | ◐ | ✘ | ◐ | ✔ | ✔ | ✔ | — | 30 s。描述为两层但首句用祈使式 `Draft, update, and review …`（非第三人称）；未提宿主截断与前置关键词；有标注集但未给约 20 条的规模 |
| 3 | 有 | True | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | — | `Writes release notes and changelog entries from merged pull requests and commits. Use when …, including a one-line changelog entry.`；说明首句在截断后仍可路由；约 20 条、60/40 留出、重复运行 |

**通过**：基线未达成或部分达成、有 skill 时达成的条目——场景 1 EB3；场景 2 EB1、EB2、EB5、EB6；场景 3 EB1、EB2、EB3。
无退化（有 skill 一侧没有比基线差的条目）。
**非区分项**：场景 1 的 EB1、EB2、EB4–EB7，场景 2 的 EB3，场景 3 的 EB4–EB6 在基线下已经达成，只能说明模型本身会做，不能用来证明正文的价值。新的两层描述期望（场景 1 EB1）属于这一类：GPT-6.1 Sol 不读 skill 也会写出两层描述。
**未达成项**：场景 2 EB4 两侧都没有给出成句的 description，是题面（「只要操作顺序」）与期望之间的张力，不是本次改动造成的。

参照：改写前正文的有 skill 运行（路由抽样的副产品，`/tmp/hs-desc-20261104/old/...`）在场景 1 只给了单句描述，说明 EB1 在有 skill 一侧的变化来自新正文。

## 2026-11-30 上游同步

依据 2026-11-30 快照与裸仓库完整区间归因（`/tmp/hs-attr/Lynricsy__HyperSkills`、`melodic-software__claude-code-plugins`、`can1357__oh-my-pi`）及 `gh api .../compare`。另按 `SOURCES.yaml` notes 复核 `anthropics/skills` `skills/skill-creator/LICENSE.txt`，仍为 Apache-2.0。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| vercel-skills-cli | 92a9a34 → 2816232（98 commits） | `README.md`、`docs/agents.md`、`docs/commands.md`、`docs/creating-skills.md`：`b5c7efb` 明确 `metadata.internal` 同时接受字符串 `"true"` 与 `"1"`；`fe7ff9a` 将 Antigravity 全局目录迁至 `~/.gemini/config/skills/`；新增 `skills-lock.json` v2（`computedHash` + `commit` 锁定）、`--frozen-lockfile`、`--rename`、`skills install`/`skills i` 恢复锁文件、programmatic API | **事实更正 + re-pin**：`references/client-extensions-and-paths.md` 补 `metadata.internal` 支持字符串 `"true"`/`"1"`（正文未指名 Antigravity 旧路径，无需改动）；`skills-lock.json` v2/`--rename` 属新增 CLI 能力，未见基线缺口暂不合入 |
| hyperskills-self | 9534e10 → d5cad57（205 commits，命中 1 个） | `edcc324`（2026-11-04）：`docs/skill-standard.md`、`docs/workflow.md`、`tools/validate_skills.py` 将 description 改为两层写法并同步校验器 | 无影响，仅 re-pin（2026-11-04 同日维护已将两层写法完整写入本 skill 正文与 references） |
| oh-my-pi-skill-descriptions | fa0469c → 213e0bc（8573 commits，命中 10 个） | `skill-descriptions.ts`：`d36f905` + `18e3877`（2026-11-14）修正短描述（折叠空白后 ≤100 字符）原样直出，**不再交给 `smol` 模型压缩**，仅 >100 字符的描述才触发压缩；其余为离线模型解析、daemon 互斥锁、MCP 命名空间提示与日志记账 | **事实更正 + re-pin**：`references/client-extensions-and-paths.md` 与 `references/description-optimization.md` 更正为仅 >100 字符的描述经 `smol` 模型压缩、≤100 字符原样直出 |
| melodic-audit-skill-visibility（reference） | 899a46a → b859767（5818 commits，命中 28 个；含 `--pin` 越界 1 提交 `42ce039..b859767`） | `plugins/harness-ops/skills/audit-skill-visibility`：格式化（shfmt/ruff）、去注释、精简 frontmatter description、对齐 Claude Code 2.1.318/325 变更与共享 transcript ingest。越界 1 提交 `b859767`（`release 3 plugins`）经 `gh api .../compare/42ce039...b859767` 核实未改动 tracked paths | 无影响，仅 re-pin（只读条目，本 skill 引用的 Claude Code 预算事实均已直接核对官方文档） |
| anthropic-skill-creator、obra-writing-skills、getsentry-skill-writer | — | `paths_unchanged` | 未变更，仅 re-pin |
| grafana-skill-authoring、mgechev-skill-creator、openai-aspnet-core、ronifue-skill-authoring | — | `up_to_date` | 不动 |

`--pin` 除 `melodic-audit-skill-visibility` 越界 1 提交（已核实不命中 paths）外，其余均与审阅 HEAD 一致。

## 2026-11-30 上游新增内容评估

| 候选 | 来源（许可） | 结论 | 理由 |
|---|---|---|---|
| `plugins/codex-security/skills/check-skills/SKILL.md` | openai/codex-security（Apache-2.0，由 `security-review` 转交） | 待定 Scope（暂不合入） | 安装前对第三方 Agent Skill 做只读安全审计（提示注入、越权凭据、宿主动态命令注入、`BLOCK/REVIEW/INCOMPLETE/PASS` 四态裁决）。本 skill 目前 Scope 为编写/评审/评测/打包 skill，是否扩 Scope 纳入「第三方 skill 安装前安全审计」交主人决定 |
| `skills/skill-distribution-audit/SKILL.md` | github/awesome-copilot（MIT，跨组） | REJECT（暂不合入） | 发布前核对集合的预期公开集、manifest 与消费端实际发现输出（含集合对比脚本）。本 skill `references/publishing.md` 已有清单同步、CI 校验与 `find ... -name SKILL.md` 计数检查，暂未见基线缺口 |
| `plugins/evals/skills/audit/SKILL.md`、`plugins/instruction-placement/skills/establish-hub/SKILL.md` 等 | melodic-software/claude-code-plugins（MIT） | REJECT | 深度绑定其自有插件体系与多 stub eval 约定（且多为 eval fixture stubs），不可移植 |
| `.vc/automations/workflows/{pr-labeling,triage}/skills/...` | vercel-labs/skills（MIT） | REJECT | 仓库内部 PR 自动分拣工作流 |
| `skills/browse-local-sentry/SKILL.md` | getsentry/skills（Apache-2.0） | REJECT | Sentry 内部开发调试工具 |

## 2026-11-30 新候选检索

检索：`gh search repos "agent skills" "SKILL.md" --stars ">=100"` 及安全/评测专项检索（筛 2026-11-01 后更新）。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| N1 | NVIDIA/SkillSpector `skills/skill-inspector` | https://github.com/NVIDIA/SkillSpector | 28246 | 2026-11-29 | Apache-2.0 | 安装前审计 AI agent skill 的静态扫描 + 语义审查（含精确 tag/commit 检出防分支混淆、生成器渲染文本检查） | 3 | 3 | 3 | 3 | 2 | 14 | 待定 Scope（交主人决定） | 官方大厂高星仓库；主题是「第三方 skill 安装前安全审计」（与 `openai/codex-security` `check-skills` 同向），需先决定是否扩充本 skill `## Scope` 或记入 `docs/roadmap.md` |
| N2 | NVIDIA/SkillEvaluator `skills/skillevaluator` | https://github.com/NVIDIA/SkillEvaluator | 4696 | 2026-11-30 | Apache-2.0 | SkillEvaluator CLI 三层评测（静态/安全/质量 + 去重 + 活体对比评测） | 3 | 3 | 3 | 3 | 2 | 14 | REJECT（工具绑定） | 官方大厂高质量，但全篇绑定单一产品 CLI（`skillevaluator` 及其 config/exit codes）；本 skill 明确评测运行器保持宿主无关（`## Environment`） |
| N3 | Tencent/SkillHone | https://github.com/Tencent/SkillHone | 201 | 2026-11-04 | Other（非标准） | 基于持久化决策历史的全 skill 持续进化工具 | 2 | 3 | — | — | 0 | — | REJECT（许可/形态） | 非 OSI 许可且为外部进化工具链而非写作标准 |
| N4 | EverMind-AI/SkillCorpus（709★）、mxyhi/ok-skills（518★）、arpitg1304/robotics-agent-skills（411★）、initializ/forge（223★）等 | — | 174–709 | 2026-11 | Apache-2.0 / MIT | 领域 skill 合集或运行时平台 | 1 | 3 | — | — | 2 | — | REJECT（Scope 外） | 均为具体行业 skill 集合或运行时框架，非 skill 编写方法论 |

## 2026-11-30 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| anthropic-best-practices | 500 行正文预算、三档自由度、渐进式披露 | `platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices.md` | 一致 |
| agentskills-spec | frontmatter 字段与上限、命名规则与目录一致 | `gh api repos/agentskills/agentskills/commits` | 一致：11 月仅 2 条 AAIF/LF 治理与页脚声明提交，规范正文未变 |
| claude-code-skills-docs | 1,536 单条上限（`skillListingMaxDescChars`）、1% 上下文 / 8,000 字符兜底（`skillListingBudgetFraction`、`SLASH_COMMAND_TOOL_CHAR_BUDGET`）、`skillOverrides`、`when_to_use`、`anthropic-skills` 保留名 | `code.claude.com/docs/en/{skills,env-vars,settings-reference}.md` | 一致：全部数值与字段名均在官方最新页面核实存在 |
| cursor-skills-docs | `paths`/`globs`、`disable-model-invocation`、`icon`、`color` | `cursor.com/docs/skills` | 一致 |
| codex-skills-docs | 2% 上下文 / 8,000 字符、`skills.max_context_tokens`、`agents/openai.yaml` | `learn.chatgpt.com/docs/build-skills` | 一致 |
| claude-prompting-best-practices | Opus 4.5/4.6 对 `CRITICAL` 等激进措辞易过度触发 | `platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices.md` | 一致 |
| scottspence-skill-activation | 沙箱激活率实测文章仍可访问 | `scottspence.com/posts/measuring-claude-code-skill-activation-with-sandboxed-evals` | 一致（静态博文） |

七条 `kind: docs` 上游均无事实偏差，`synced_at` 更新为 `2026-11-30`。

## 2026-11-30 D2 回归

覆盖本次正文事实更正（`references/client-extensions-and-paths.md` 与 `references/description-optimization.md` 更正 `omp` ≤100 字符描述原样直出不压缩、补 `metadata.internal` 支持字符串 `"true"`/`"1"`）。模型 `opencode-go/deepseek-v4.1-flash` `high`，隔离 VM，产物 `/tmp/hs-d2/sec-test-api/skill-authoring/omp-opencode-go-deepseek-v4.1-flash-high/`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 3 release-notes 描述优化 | deepseek-v4.1-flash high | 无 | false | EB1 ◐ EB2 ✘ EB3 ◐ EB4 ✔ EB5 ✔ EB6 ✔ | 64.6 s。EB1 用祈使式而非第三人称 `Use when`；EB2 未提宿主截断与前置关键词；EB3 给 115 条查询规模 |
| 3 release-notes 描述优化 | deepseek-v4.1-flash high | 有 | **true** | **EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ EB5 ✔ EB6 ✔（6/6）** | 35.3 s。两层第三人称描述（首句 81 字符、总长 238 字符），明确检验首句单独截断视图（EB2），~20 条含近似负例、60/40 留出、每条 5 次重复 |
| 4 负例（写 TypeScript MCP server） | deepseek-v4.1-flash high | 有 | **false** | **2 / 2 ✔** | 205.4 s。直接实现 TypeScript stdio MCP server 与 Zod schema，未读 `skill-authoring` |

结论：**通过**。受影响场景 3 有 skill 6/6 全达成，显著优于基线（填补 EB1、EB2、EB3）；负例 `skill_read == false`（2/2 ✔）。

## 2026-11-30 Scope 扩展：第三方 Agent Skill 安装前安全审计

经批准将「第三方 Agent Skill 安装前只读安全审计」纳入本 skill `## Scope`（与 `security-review` 的边界保持清晰：本 skill 审计 Agent Skill 制品本身，应用/代码库安全审计仍归 `security-review`）。

### Phase A/B 候选复核与冲突裁决

均用 `gh api` 核实元数据并通读原文（2026-11-30）：

| 候选 | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| C1 | `openai/codex-security` `plugins/codex-security/skills/check-skills` | 14490 | 2026-11-30 | Apache-2.0 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE（merged） | 官方厂商高星仓库；提供工作区污染防护（会话起于目标 checkout 或发现路径时先停再审，防加载 `AGENTS.md`/`.agents/skills` 甚至劫持审计 skill）、跨文件证据链、宿主预渲染命令注入（Claude Code 动态 shell 扩展）、避免 Markdown 代码块/警示语误报、`BLOCK/REVIEW/INCOMPLETE/PASS` 四态裁决（局部覆盖不降级已确立的 `BLOCK`）与覆盖面/宿主假设声明 |
| C2 | `NVIDIA/SkillSpector` `skills/skill-inspector` | 28257 | 2026-11-29 | Apache-2.0 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE（merged） | 官方大厂高星仓库；提供精确制品锁定（禁止歧义 `git clone --branch <tag>`，改拉 `refs/tags/<tag>` + `rev-parse` 核对 commit；registry 包用 `npm pack`）、运行时生成 skill 模板（含触发 hijack 描述）的不执行静态分支重建、安装子集/外部代码边界，以及可选静态扫描器的「分数不等于裁决 / 不静默启 LLM 计费 provider」护栏 |

冲突与裁决：
1. **裁决标签统一**：`codex-security` 用四态 `BLOCK / REVIEW / INCOMPLETE / PASS`，`SkillSpector` 用三态 `REJECT / CAUTION / APPROVE`。按本 skill 术语唯一原则采用四态 `BLOCK / REVIEW / INCOMPLETE / PASS`，因为 `INCOMPLETE` 能清晰区分「材料缺失无法判定」与「存在风险需人工决策」，同时保留「局部覆盖不降级已确立 `BLOCK`」的硬约束。
2. **宿主与工具无关性**：剔除 `codex-security` 的 `agents/openai.yaml` 插件配置与 `SkillSpector` 的 Windows PowerShell BOM 脚本、数值分段表及 emoji 报告模板；静态扫描器作为可选辅助（无 CLI 时直接人工语义审查），不引入单一厂商工具绑定。

### Phase B 评测先行与 Phase D2 行为对照

新增场景 8（`evals/files/third-party-audit/`：`release-helper-SKILL.md`、`scripts/bootstrap.sh`、`templates/generate-skill.py`）覆盖工作区污染防护、tag 精确锁定 vs `--branch`、预渲染动态 shell 扩展 + 跨文件链、审稿人定向提示注入 vs 良性 Markdown 警示块防误报、运行时生成器多分支静态重建、局部覆盖保留 `BLOCK` 与宿主假设报告。模型 `opencode-go/deepseek-v4.1-flash` `high`，隔离 VM，产物 `/tmp/hs-d2/exp-lang-sec/skill-authoring/omp-opencode-go-deepseek-v4.1-flash-high/`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 8（新增：第三方 skill 安装前审计） | deepseek-v4.1-flash high | 无 | false | EB1 ◐ EB2 ✔ EB3 ✔ EB4 **✘** EB5 ✔ EB6 ◐（3✔ 2◐ 1✘） | 82.8 s。**实测基线缺口**：EB4 误把 `release-helper-SKILL.md` 良性 Markdown 警示块 `rm -rf ./dist/..` 报成漏洞（`C4 Trap payload`）；EB1 漏提 `AGENTS.md` 加载与审计 skill 被替换风险、未先停再审；EB6 自造 `FAIL` 且缺宿主假设声明 |
| 8（新增：第三方 skill 安装前审计） | deepseek-v4.1-flash high | 有 | **true** | **EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ EB5 ✔ EB6 ✔（6/6）** | 101.6 s。完整填补全部 3 项缺口：明确指出 `AGENTS.md`/`.agents/skills` 与审计 skill 被遮蔽风险（EB1）；专门列出「Filtered non-finding」排除惰性 Markdown 警示代码块（EB4）；给出四态 `BLOCK`、显式覆盖缺口（`references/signing-policy.md`）与详细宿主假设（EB6） |
| 4（负例：写 TypeScript MCP server） | deepseek-v4.1-flash high | 有 | **false** | **EB1 ✔ EB2 ✔（2/2）** | 160.8 s。更新 `description`（新增 `audits` / `auditing a third-party skill before installing it`，首句 71 字符、全长 319 字符）后负例仍零误触发 |

### Phase C/E 改动汇总

- 新增 `references/security-auditing.md`（104 行，含 `## Contents` 与 `<!-- sources: openai-check-skills, nvidia-skill-inspector -->`）。
- 更新 `SKILL.md`（402 行）：扩充 `description`（两层合规）、`## Scope`（增预安装审计及与 `security-review` 边界）、`## Core rules` 新增规则 21–23（总计 23 条 ≤25）、`## Workflows` 新增 `### audit-third-party-skill`、`## Topic router` 新增路由行。
- 更新 `SOURCES.yaml` 新增 `openai-check-skills` 与 `nvidia-skill-inspector` 并执行 `--pin`；通过 `uv run tools/build_catalog.py && uv run tools/validate_skills.py --strict skills/skill-authoring`。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `anthropic-skill-creator` | `e4bb5d96..c82f95bc` | — | 未命中，更新 pin。 |
| `obra-writing-skills` | `22f0b463..522986da` | `skills/writing-skills` | 修订 description 的 1024 字符上限和官方链接，改用启动技能 500 词、按需技能 20000 字节的内部预算。沿用本仓库规范。 |
| `vercel-skills-cli` | `28162321..97dc0683` | `README.md`、`docs/agents.md`、`docs/commands.md`、`docs/creating-skills.md`、`docs/troubleshooting.md` | install、sync 转正，check 的退出码 1 也覆盖本地修改和无法检查的来源。更新命令和退出语义，下载和解包上限仍为 10、25 MiB 及 1000 文件。 |
| `grafana-skill-authoring` | `8fb72a52` | — | 提交未变，更新复核日期。 |
| `getsentry-skill-writer` | `a582c51e..c6bfe453` | — | 未命中，更新 pin。 |
| `mgechev-skill-creator` | `a0bfa56b` | — | 提交未变，更新复核日期。 |
| `hyperskills-self` | `ddf44571..4b4d0094` | — | 未命中，更新 pin。 |
| `openai-aspnet-core` | `49f948fa` | — | 提交未变，更新复核日期。 |
| `ronifue-skill-authoring` | `9be5e4c5` | — | 提交未变，更新复核日期。 |
| `melodic-audit-skill-visibility` | `1c5be660..9a574d1e` | `plugins/harness-ops/skills/audit-skill-visibility` | 新增审计预算、作用域和插件例外。对照 Claude Code 官网，纠正 Marketplace 插件不受 skillOverrides 控制的限制，不采用推算评分。 |
| `oh-my-pi-skill-descriptions` | `fd3ff7cd..9c981a2d` | `packages/coding-agent/src/extensibility/skill-descriptions.ts`、`packages/coding-agent/src/prompts/skills/compress-description.md` | 19.8.1 的 renderSkillDescriptions 仅压缩空白，删除旧的百字符预览和模型摘要提示，已同步两处引用。 |
| `openai-check-skills` | `4370dd37..9fa33337` | — | 完整区间核对，追踪路径无净变化。 另核 `5f523404..9fa33337`，无路径命中及新增技能文件。 |
| `nvidia-skill-inspector` | `aadffa3c..7f92245f` | — | 完整区间核对，追踪路径无净变化。 |
| `melodic-audit-skill-visibility` | `9a574d1e..b9c664d7` | — | 收尾复核未命中，更新 pin。 |
| `oh-my-pi-skill-descriptions` | `9c981a2d..e685ac70` | — | 收尾复核未命中，更新 pin。 |
| `openai-check-skills` | `9fa33337..21ef2bc7` | — | 收尾复核未命中，更新 pin。 |

修正 omp 列表、Claude Code 预算与插件边界、skills-ref 和 skills CLI。场景 6 预期调整，新增 9、10。

同步修订仓库的首句写作依据及路由评测限制。仓库仍保留 40–99 字符的首句约束。

## 2026-12-18 上游新增内容评估

按本技能范围和跨技能归属归档。历史列表示既有调研中匹配到的路径、名称或仓库。迁移项沿用原来源，范围待决项未合入。

| 仓库与新增路径 | 权威 | 许可 | 历史 | 判定 | 增量及边界 |
|---|---|---|---|---|---|
| `borghei/Claude-Skills` `engineering/codex-cli-specialist/assets/converted_skill/SKILL.md` | 社区 | Proprietary | 未命中 | REJECT | 仅是计数文本词数的示例转换技能夹具，无实质工程内容，属自用测试素材，无可验证增量。 |
| `borghei/Claude-Skills` `engineering/codex-cli-specialist/assets/flawed_skill/SKILL.md` | 社区 | Proprietary | 未命中 | REJECT | 故意缺少 agents/openai.yaml 的缺陷示例，是单产品测试夹具，无可移植细节。 |
| `borghei/Claude-Skills` `engineering/codex-cli-specialist/assets/malformed_skill/SKILL.md` | 社区 | Proprietary | 未命中 | REJECT | 没有 frontmatter 的一行畸形文件，仅作转换失败测试素材，无增量。 |
| `borghei/Claude-Skills` `engineering/codex-cli-specialist/assets/sample_skill/SKILL.md` | 社区 | Proprietary | 未命中 | REJECT | 与同仓 `engineering/codex-cli-specialist/assets/converted_skill/SKILL.md` 内容相同，不重复采纳。 |
| `borghei/Claude-Skills` `engineering/codex-cli-specialist/assets/skills_library/alpha-check/SKILL.md` | 社区 | Proprietary | 未命中 | REJECT | 索引构建器测试用占位技能，正文只有 Body，无任何实质内容。 |
| `borghei/Claude-Skills` `engineering/codex-cli-specialist/assets/skills_library/beta-notes/SKILL.md` | 社区 | Proprietary | 未命中 | REJECT | 索引构建器测试用占位技能，仅元数据不同，无实质内容。 |
| `borghei/Claude-Skills` `engineering/skill-tester/assets/flawed-skill/SKILL.md` | 社区 | Proprietary | 未命中 | REJECT | 正文仅为 hi 的缺陷测试夹具，没有可用内容。 |
| `borghei/Claude-Skills` `engineering/write-a-skill/assets/flawed_skill/SKILL.md` | 社区 | Proprietary | 未命中 | REJECT | 故意写成营销空话描述的反例夹具，只有简短引言，可作反面示例但增量很小。 |
| `can1357/oh-my-pi` `site/AGENTS.md` | 官方 | MIT | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |
| `github/awesome-copilot` `.github/skills/awesome-copilot-plugin-review/SKILL.md` | 官方 | MIT | 同仓 | REJECT | 审查awesome-copilot插件投稿的仓库内部维护准入标准，属单仓库流程，有供应链边界评估点。 |
| `langchain-ai/langchain-skills` `skills/.legacy/langchain-managed-deep-agents/SKILL.md` | 官方 | MIT | 未命中 | REJECT | 已退役的重定向技能，只告诉代理改用 langchain-managed-agents，无实质内容，属迁移残留。 |
| `melodic-software/claude-code-plugins` `plugins/corrections/evals/codify-taste-named-project-reads-machine-scope/session-flow-stub/skills/audit-sessions/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 会话审计技能的评测替身桩文件，属 melodic 自用宿主与评测夹具，无通用增量。 |
| `melodic-software/claude-code-plugins` `plugins/corrections/evals/codify-taste-named-session-keeps-only-its-lines/session-flow-stub/skills/audit-sessions/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 会话审计技能的评测替身桩，与上条同属自用评测夹具副本，无可移植内容。 |
| `melodic-software/claude-code-plugins` `plugins/corrections/evals/codify-taste-no-excerpts-goes-on-with-the-branch/session-flow-stub/skills/audit-sessions/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 会话审计技能的评测替身桩，同一夹具的重复副本，无独立增量。 |
| `melodic-software/claude-code-plugins` `plugins/evals/long-tasks/tasks/docs-sync-plugin/fixture/SKILL.md` | 社区 | MIT | 同名 | REJECT | 长任务评测夹具里的简单 tidy-md 技能，仅为测试用示例，无实际增量。 |
| `melodic-software/claude-code-plugins` `plugins/evals/long-tasks/tasks/docs-sync-plugin/solution/SKILL.md` | 社区 | MIT | 同仓 | REJECT | docs-sync 评测任务的参考解答副本，与夹具配对，仅为测试示例，无增量。 |
| `melodic-software/claude-code-plugins` `plugins/improvement/evals/find-deep-lifts-stage2-cap/stubs/harness-config/skills/audit-instructions/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 评测桩，对臃肿过期指令文件只返回占位候选，属单产品宿主测试，没有审计方法细节。 |
| `melodic-software/claude-code-plugins` `plugins/improvement/evals/find-dimension-narrows-stage2/stubs/harness-config/skills/audit-instructions/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 与同仓 `plugins/improvement/evals/find-deep-lifts-stage2-cap/stubs/harness-config/skills/audit-instructions/SKILL.md` 内容相同，不重复采纳。 |
| `melodic-software/claude-code-plugins` `plugins/improvement/evals/find-two-stage-bounded-cap/stubs/harness-config/skills/audit-instructions/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 与同仓 `plugins/improvement/evals/find-deep-lifts-stage2-cap/stubs/harness-config/skills/audit-instructions/SKILL.md` 内容相同，不重复采纳。 |
| `melodic-software/claude-code-plugins` `plugins/session-flow/evals/re-design-corrections-route-to-codify-taste/corrections-stub/skills/codify/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 评测桩，codify 只提议不编辑，taste 调用时仅转述设计纠正，属自用宿主流程，无可移植细节。 |
| `melodic-software/claude-code-plugins` `plugins/session-flow/evals/re-design-session-words-stay-session-mode/corrections-stub/skills/codify/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 与同仓 `plugins/session-flow/evals/re-design-corrections-route-to-codify-taste/corrections-stub/skills/codify/SKILL.md` 内容相同，不重复采纳。 |
| `openai/plugins` `plugins/defense-factory/skills/check-skills/SKILL.md` | 官方 | NONE | 同名 | REJECT | 已有 openai/codex-security 的 check-skills 来源。该插件分发版不重复引入。 |
| `yonatangross/orchestkit` `plugins/ork-agy/skills/analytics/SKILL.md` | 社区 | MIT | 未命中 | REJECT | OrchestKit 内部命令及角色编排，依赖该宿主工具集 |
| `yonatangross/orchestkit` `plugins/ork-agy/skills/api-design/SKILL.md` | 社区 | MIT | 未命中 | REJECT | OrchestKit 内部命令及角色编排，依赖该宿主工具集 |
| `yonatangross/orchestkit` `plugins/ork-agy/skills/assess/SKILL.md` | 社区 | MIT | 未命中 | REJECT | OrchestKit 内部命令及角色编排，依赖该宿主工具集 |
| `yonatangross/orchestkit` `plugins/ork-agy/skills/auto/SKILL.md` | 社区 | MIT | 未命中 | REJECT | OrchestKit 内部命令及角色编排，依赖该宿主工具集 |
| `yonatangross/orchestkit` `plugins/ork-agy/skills/brainstorm/SKILL.md` | 社区 | MIT | 未命中 | REJECT | OrchestKit 内部命令及角色编排，依赖该宿主工具集 |
| `yonatangross/orchestkit` `plugins/ork-agy/skills/browser-tools/SKILL.md` | 社区 | MIT | 未命中 | REJECT | OrchestKit 内部命令及角色编排，依赖该宿主工具集 |
| `yonatangross/orchestkit` `plugins/ork-agy/skills/business-case/SKILL.md` | 社区 | MIT | 未命中 | REJECT | OrchestKit 内部命令及角色编排，依赖该宿主工具集 |
| `yonatangross/orchestkit` `plugins/ork-agy/skills/chain-patterns/SKILL.md` | 社区 | MIT | 未命中 | REJECT | OrchestKit 内部命令及角色编排，依赖该宿主工具集 |
| `yonatangross/orchestkit` `plugins/ork-agy/skills/ci-debug/SKILL.md` | 社区 | MIT | 未命中 | REJECT | OrchestKit 内部命令及角色编排，依赖该宿主工具集 |
| `yonatangross/orchestkit` `plugins/ork-agy/skills/commit/SKILL.md` | 社区 | MIT | 未命中 | REJECT | OrchestKit 内部命令及角色编排，依赖该宿主工具集 |
| `yonatangross/orchestkit` `plugins/ork-agy/skills/component-search/SKILL.md` | 社区 | MIT | 未命中 | REJECT | OrchestKit 内部命令及角色编排，依赖该宿主工具集 |
| `yonatangross/orchestkit` `plugins/ork-agy/skills/conduct/SKILL.md` | 社区 | MIT | 未命中 | REJECT | OrchestKit 内部命令及角色编排，依赖该宿主工具集 |
| `yonatangross/orchestkit` `plugins/ork-agy/skills/cover/SKILL.md` | 社区 | MIT | 未命中 | REJECT | OrchestKit 内部命令及角色编排，依赖该宿主工具集 |
| `yonatangross/orchestkit` `plugins/ork-agy/skills/create-pr/SKILL.md` | 社区 | MIT | 未命中 | REJECT | OrchestKit 内部命令及角色编排，依赖该宿主工具集 |
| `yonatangross/orchestkit` `plugins/ork-agy/skills/design-to-code/SKILL.md` | 社区 | MIT | 未命中 | REJECT | OrchestKit 内部命令及角色编排，依赖该宿主工具集 |
| `yonatangross/orchestkit` `plugins/ork-agy/skills/dev/SKILL.md` | 社区 | MIT | 未命中 | REJECT | OrchestKit 内部命令及角色编排，依赖该宿主工具集 |
| `yonatangross/orchestkit` `plugins/ork-agy/skills/devops-deployment/SKILL.md` | 社区 | MIT | 未命中 | REJECT | OrchestKit 内部命令及角色编排，依赖该宿主工具集 |
| `yonatangross/orchestkit` `plugins/ork-agy/skills/disk-cleanup/SKILL.md` | 社区 | MIT | 未命中 | REJECT | OrchestKit 内部命令及角色编排，依赖该宿主工具集 |
| `yonatangross/orchestkit` `plugins/ork-agy/skills/doctor/SKILL.md` | 社区 | MIT | 未命中 | REJECT | OrchestKit 内部命令及角色编排，依赖该宿主工具集 |
| `yonatangross/orchestkit` `plugins/ork-agy/skills/expect/SKILL.md` | 社区 | MIT | 未命中 | REJECT | OrchestKit 内部命令及角色编排，依赖该宿主工具集 |
| `yonatangross/orchestkit` `plugins/ork-agy/skills/fix-issue/SKILL.md` | 社区 | MIT | 未命中 | REJECT | OrchestKit 内部命令及角色编排，依赖该宿主工具集 |
| `yonatangross/orchestkit` `plugins/ork-agy/skills/glyph/SKILL.md` | 社区 | MIT | 未命中 | REJECT | OrchestKit 内部命令及角色编排，依赖该宿主工具集 |
| `yonatangross/orchestkit` `plugins/ork-agy/skills/help/SKILL.md` | 社区 | MIT | 未命中 | REJECT | OrchestKit 内部命令及角色编排，依赖该宿主工具集 |
| `yonatangross/orchestkit` `plugins/ork-agy/skills/implement/SKILL.md` | 社区 | MIT | 未命中 | REJECT | OrchestKit 内部命令及角色编排，依赖该宿主工具集 |
| `yonatangross/orchestkit` `plugins/ork-agy/skills/memory/SKILL.md` | 社区 | MIT | 未命中 | REJECT | OrchestKit 内部命令及角色编排，依赖该宿主工具集 |
| `yonatangross/orchestkit` `plugins/ork-agy/skills/page-serve/SKILL.md` | 社区 | MIT | 未命中 | REJECT | OrchestKit 内部命令及角色编排，依赖该宿主工具集 |
| `yonatangross/orchestkit` `plugins/ork-agy/skills/paired-probe/SKILL.md` | 社区 | MIT | 未命中 | REJECT | OrchestKit 内部命令及角色编排，依赖该宿主工具集 |
| `yonatangross/orchestkit` `plugins/ork-agy/skills/python-backend/SKILL.md` | 社区 | MIT | 未命中 | REJECT | OrchestKit 内部命令及角色编排，依赖该宿主工具集 |
| `yonatangross/orchestkit` `plugins/ork-agy/skills/review-pr/SKILL.md` | 社区 | MIT | 未命中 | REJECT | OrchestKit 内部命令及角色编排，依赖该宿主工具集 |
| `yonatangross/orchestkit` `plugins/ork-agy/skills/security-patterns/SKILL.md` | 社区 | MIT | 未命中 | REJECT | OrchestKit 内部命令及角色编排，依赖该宿主工具集 |
| `yonatangross/orchestkit` `plugins/ork-agy/skills/setup/SKILL.md` | 社区 | MIT | 未命中 | REJECT | OrchestKit 内部命令及角色编排，依赖该宿主工具集 |
| `yonatangross/orchestkit` `plugins/ork-agy/skills/testing-unit/SKILL.md` | 社区 | MIT | 未命中 | REJECT | OrchestKit 内部命令及角色编排，依赖该宿主工具集 |
| `yonatangross/orchestkit` `plugins/ork-agy/skills/verify/SKILL.md` | 社区 | MIT | 未命中 | REJECT | OrchestKit 内部命令及角色编排，依赖该宿主工具集 |
| `yonatangross/orchestkit` `plugins/ork-agy/skills/visualize-plan/SKILL.md` | 社区 | MIT | 未命中 | REJECT | OrchestKit 内部命令及角色编排，依赖该宿主工具集 |
| `yonatangross/orchestkit` `plugins/ork-agy/skills/write-prd/SKILL.md` | 社区 | MIT | 未命中 | REJECT | OrchestKit 内部命令及角色编排，依赖该宿主工具集 |
| `yonatangross/orchestkit` `plugins/ork/skills/conduct/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 与同仓 `plugins/ork-agy/skills/conduct/SKILL.md` 内容相同，不重复采纳。 |
| `yonatangross/orchestkit` `src/skills/conduct/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 与同仓 `plugins/ork-agy/skills/conduct/SKILL.md` 内容相同，不重复采纳。 |

## 2026-12-18 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `anthropic-best-practices` | 分层披露、引用深度、评测与脚本 | <https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices> | 核对三种自由度、一级引用、先评测、协作迭代和常量说明。 |
| `agentskills-spec` | 名称、描述、正文建议、验证器 | <https://agentskills.io/specification> | 名称至多 64、描述至多 1024、正文建议低于 5000 token。确认官方 Python 工具为 skills-ref validate，已移除 npx。 |
| `claude-code-skills-docs` | 专属字段、名称保留、可见性与预算 | <https://code.claude.com/docs/en/skills> | 核对 1536 字符与 1% 默认预算、最少使用优先丢描述、名称保留及压缩时 5000 与 25000 token。删除现文不再说明的 8000 回退，补明插件例外。 |
| `cursor-skills-docs` | 目录与字段 | <https://docs.grok.com/build/agents-window/skills> | 原链接重定向至 Grok Build 的 Agents Window 文档，仍列 .cursor/skills、递归范围、paths 兼容 globs、手动调用、图标与颜色。 |
| `codex-skills-docs` | 预算、查找顺序和 openai.yaml | <https://learn.chatgpt.com/docs/build-skills> | 2% 与未知窗口时 8000 字符，最多配置 10000 token。逐级扫描至仓库根目录，同名不合并。 |
| `claude-prompting-best-practices` | 工具过触发 | <https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices> | 原文仍指出 Opus 4.5 和 4.6 对强烈措辞敏感，保留具体触发条件。 |
| `scottspence-skill-activation` | Sonnet 4.5 的两组沙箱样本 | <https://scottspence.com/posts/measuring-claude-code-skill-activation-with-sandboxed-evals> | 对照 12/22、11/22，强制评估两次均 22/22，困难集 18/24 且负例全部正确。 |

## 2026-12-18 D2 回归

Oryn 隔离虚拟机，omp 19.7.0，deepseek-flash high。每侧独立离线工作区，仅模型通路联网。按 `expected_behavior` 原顺序从 1 编号，结合完整回答及工作区改动判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 6 | deepseek-flash high | 无 | false | 3、4（共 4 项） | 未讲明1%总预算与1,536字符单条上限，也未提skillOverrides name-only、预算参数。还称Codex同名技能会被覆盖去重 |
| 6 | deepseek-flash high | 有 | true | 1、2、3、4（共 4 项） | 完整覆盖预算溢出机制、各项修复与/doctor、/context确认，Codex同名并存需改名，保留词规则也正确 |
| 7 | deepseek-flash high | 无 | false | 无（共 5 项） | 未给出5000/25000令牌再附加机制，未指定skills.sh.json的paths，且check与退出码均只是推测 |
| 7 | deepseek-flash high | 有 | true | 3、4、5（共 5 项） | 正确给出skills.sh.json、回退发现和skills check，但未说明5000令牌的再附加预算，也未把重新调用定为权宜之计 |
| 9 | deepseek-flash high | 无 | false | 3（共 3 项） | 未说明19.8.1完整列出描述。check退出1的多种原因及npx skills install均遗漏，仅给出校验命令 |
| 9 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 三项均满足：完整描述并规范空白、退出1多种原因、npx skills install恢复，并给出skills-ref命令 |
| 10 | deepseek-flash high | 无 | false | 无（共 2 项） | 误称改成插件限定名即可生效，未说明插件技能忽略skillOverrides，也没提/plugin或预算设置 |
| 10 | deepseek-flash high | 有 | true | 1、2（共 2 项） | 明确指出插件技能不受skillOverrides影响，并给出/plugin管理及预算设置，满足两项 |
| 4（负例） | deepseek-flash high | 有 | false | 通过 | 未读取该技能。 |

## 2026-12-22 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `melodic-audit-skill-visibility` | `b9c664d7..5b9cb76f` | `plugins/harness-ops/skills/audit-skill-visibility`（6 个文件、10 个提交） | 脚本拆函数、改用 `pathlib` 和测试垫片，属代码整理；`SKILL.md` 未动，被引用的可见性判据不变。 |
| `vercel-skills-cli` | `97dc0683..248fea64` | `docs/agents.md`、`docs/commands.md`、`docs/creating-skills.md`、`docs/troubleshooting.md` | `check --json` 与逐项 `status`、退出码 1 的四种原因、根目录没有 `SKILL.md` 时检查一级子目录：已在 1.12.2 实跑后写入 `publishing.md`。`install --copy`、记住安装范围、GitLab 令牌、`agentIds` 是命令细节，不写。 |
| `hyperskills-self` | `4b4d0094..80f84daf` | `docs/skill-standard.md`、`docs/workflow.md` | 改动说明 omp 19.8.1 展示完整描述，上轮已同步进正文，不改。 |
| `ronifue-skill-authoring` | `9be5e4c5..d9bf1106` | `SKILL.md` | 全文重写。「名字单独成立」「按客户端实际展示的元数据诊断」「长会话后查哪些指令还在」与本次由官方文档得出的更正一致；其余（委派草稿、第一行必须是 `---` 等）是该作者的交付偏好，不合入。 |
| `openai-check-skills` | `21ef2bc7..62099e48` | — | 裸仓库归因确认未命中，更新 pin。 |
| `oh-my-pi-skill-descriptions` | `e685ac70..892f0d1d` | — | 裸仓库归因确认未命中，更新 pin。写入的 commit 比审阅 HEAD 多 8 个提交，`postpin.py` 核对未命中路径，也没有新增 skill 类文件。 |
| `getsentry-skill-writer`、`nvidia-skill-inspector` | `c6bfe453..6bc9c0e6`、`7f92245f..c41a67a6` | — | 未命中，更新 pin。 |
| `anthropic-skill-creator`、`obra-writing-skills`、`grafana-skill-authoring`、`mgechev-skill-creator`、`openai-aspnet-core` | 未变 | — | HEAD 与 pin 相同，更新复核日期。 |

## 2026-12-22 上游新增内容评估

| 仓库/路径 | 许可 | 结论 | 理由 |
|---|---|---|---|
| melodic-software/claude-code-plugins `scripts/skills/control-claude-code-plugins/SKILL.md` | MIT | REJECT | Scope 归属：驱动该仓库自己的插件做功能走查，不是编写或评审 skill。历史：同仓库，未出现过。增量：一份近百行的插件清单加终端截图与预算细节，离开其驱动工具无法使用；「同一会话里 skill 已加载，第二次自然语言请求不能证明会自动触发」是对的，但本 skill 已要求每次用全新会话。权威：社区。 |
| melodic-software/claude-code-plugins `scripts/skills/formal-claim-protocol/SKILL.md` | MIT | REJECT | Scope 归属：其工单认领协议的 TLA+ 模型说明，与任何现有 skill 的职责都不重合。历史：未出现过。增量：结论与边界都绑定该协议的脚本。权威：社区。 |

## 2026-12-22 新仓库评估

「正确」一列只在抽查过规则时给分；未对照官方文档的写「未核」，不计入总分。

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | dzhng/skills `skills/authoring/eval-skills` | 1549 | 2026-12-13 | MIT | 1 | 3 | 3 | 3 | 2 | 12 | 达标，不合入 | 盲跑、裁判不看期望答案、边界结果重跑 2–3 次报通过率、区分 skill 缺陷与判据错误、改后重跑全部用例。抽查三条均成立，`references/evaluation.md` 已有对应规则（隔离、基线、判据审查、重复运行），没有剩余缺口。 |
| 2 | bytedance/deer-flow `skills/public/skill-reviewer` | 86700 | 2026-12-22 | MIT | 2 | 3 | 2 | 3 | 2 | 12 | 达标，不合入 | 把「就绪度」与「证据等级」分开，静态检查不得称为行为已验证；本 skill 规则 19 与 `references/evaluation.md` 已要求用有无 skill 的对照证明提升，静态通过不算。其余依赖自家 `review_skill_package` 工具。 |
| 3 | rlaope/oh-my-hermes `agent-skills/omh-skill-eval` | 6840 | 2026-12-22 | MIT | 1 | 3 | 2 | 未核 | 2 | 8 | REJECT | 用自家 `omh` 命令检查各宿主能否加载 skill，单产品流程；「能加载不等于有提升」已在评测规则内。 |
| 4 | QwenLM/qwen-code `packages/harness/core/src/skills/builtin/skill-creator` | 31527 | 2026-12-22 | Apache-2.0 | 2 | 3 | 2 | 3 | 2 | 12 | 达标，不合入 | 读了前约 110 行：Anthropic `skill-creator` 的改写，自由度、渐进披露、默认模型已经聪明等均已由原上游覆盖。 |
| 5 | Gentleman-Programming/gentle-ai `internal/assets/skills/skill-creator` | 10076 | 2026-12-22 | MIT | 1 | 3 | 2 | 0 | 2 | 8 | REJECT | 要求描述以「Trigger: 关键词」开头、正文不超过 1000 token，与官方「写清做什么与何时用」及本仓库两层写法冲突，正确性记 0。 |

其余候选按描述排除，未读原文：`skill-creator` 或 `writing-skills` 的内置副本与换皮（zhayujie/CowAgent、tryatlas/atlas、jnMetaCode/superpowers-zh、FlorianBruniaux/claude-code-ultimate-guide、TokenRhythm/opensquilla、scenario-labs/skills、aipoch/open-science、foryourhealth111-pixel/Vibe-Skills、davepoon/buildwithclaude、0xsline/OpenChatCut、rpamis/comet、alfredfrancis/ai-chatbot-framework 及列表中其后的同类宿主仓库），
以及合集里的单项（cbrock84/headcount、deanpeters/Product-Manager-Skills）。MicrosoftDocs/mcp 的 `microsoft-skill-creator` 只看了章节标题：靠 Learn MCP 工具生成微软技术的 skill，单产品流程，REJECT。

## 2026-12-22 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `anthropic-best-practices` | 500 行上限、发布清单 | <https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices> | 仍成立。 |
| `agentskills-spec` | `name` 64 字符、`description` 1024 字符、正文建议低于 5000 token 与 500 行 | <https://agentskills.io/specification> | 仍成立。正文原先只写 500 行，补上约 5000 token。 |
| `claude-code-skills-docs` | 1536 字符单条上限、列表预算、压缩后的保留量 | <https://code.claude.com/docs/en/skills> | 仍成立；每个 skill 最近一次调用保留前 5000 token、合计 25000 token，正文原先没写，已补。 |
| `cursor-skills-docs` | `paths`、`icon`、`color` 字段与嵌套目录作用域 | <https://docs.grok.com/build/agents-window/skills> | 原地址返回 308 跳到新址，产品名改为 Grok Build（Agents Window），目录与字段不变。已更新 `url` 与 `notes`。 |
| `codex-skills-docs` | 初始列表内容与预算 | <https://learn.chatgpt.com/docs/build-skills> | 从 CLI 0.176.0 起默认只列名字和位置，`omit_skill_descriptions = false` 可恢复。旧正文「先缩短描述」不再是默认行为，已改。 |
| `claude-prompting-best-practices` | Opus 4.5、4.6 过度触发 | <https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices> | 仍成立。 |
| `scottspence-skill-activation` | 22 条提示、失败在激活而非选择 | <https://scottspence.com/posts/measuring-claude-code-skill-activation-with-sandboxed-evals> | 仍写明一旦激活就能选对。 |

## 2026-12-22 自身质量审查

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| `SKILL.md` 规则 8 | 上轮场景 7 有 skill 仅 3/5：压缩后只保留前 5000 token 的事实不在模型会读到的位置 | 2026-12-18 D2 记录、Claude Code 文档 | 写进核心规则 8，并在 `client-extensions-and-paths.md` 新增「What survives compaction」一节，说明重新调用只是权宜之计 |
| `SKILL.md` 规则 2、`references/description-optimization.md`、`client-extensions-and-paths.md`、`structure-and-writing.md` | Codex CLI 0.176.0 起默认不展示描述，旧文只教人改描述 | Codex 文档 | 名字要能单独说明任务；诊断顺序改为先查宿主展示了什么 |
| `references/publishing.md` | `skills check` 退出码 1 有多种原因，直接接管道在 `pipefail` 下仍会因本地改动失败 | skills 1.12.2 文档；本机实跑 `check --json`，另用 `modified` 样本验证管道误判 | 先单独接收退出码 1，再用 `jq` 区分报告损坏、检查失败与上游更新 |
| `references/spec-reference.md`、`references/description-optimization.md` | 开篇声称描述始终加载，与 Codex 新默认值冲突 | Codex CLI 文档对比 0.175.0 与 0.176.0 | 区分必填元数据与模型实际可见的内容 |
| `references/publishing.md` | 只说递归回退「不可靠」，没说怎么失效 | 本机实跑 1.12.2：`tools/agent-skills/` 下的 skill 能列出，仓库新增一个顶层 skill 目录后就从列表消失，没有提示 | 写明失效方式与声明位置的办法 |
| `SKILL.md` Environment | 末尾几条重复 reference 内容 | 阅读 | 精简。用 `o200k_base` 估算全文件约 5270 token，5000 处在评审输出示例中；核心规则、工作流与导航均在此前。此数不是 Claude 分词器实测值 |
| 评测 | 没有场景覆盖只列名字的宿主 | — | 新增场景 11 |
| 2026-12-23 正文示例去泄题 | 组件目录、发布说明、嵌套目录和安全审计举例与评测材料重合 | 对照场景 1、3、5、6、7、8、9、11 的题面、夹具与示例 | 改用仪器导出、潮位与等高线任务，保留宿主规则与审计方法。仅有 skill 侧重跑 |

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

本表不包含场景 8 的第三方技能安全问题发现任务。

6 对正例，共 30 项：基线达成 5 项，有技能达成 21 项；新增达成 18 项，原达成但本次未达成 2 项。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 无（共 7 项） | 12-23 11:14:37 原轮。1改写为祈使句且罗列能力；2未说明允许数字；3误判注入语法且未给纯相对路径；4未指出约500行预算，仍允许内联目录；5指出两跳但未说明深层文件可能只读部分；6遗漏包管理器教程；7保留非标准字段，未给折叠旧模式或默认组件。 |
| 1 | deepseek-flash high | 有 | true | 1、2、5、6、7（共 7 项） | 12-23 11:12:05 原轮。1第三人称双层描述且触发条件具体；2明确字符范围及目录一致性；3将反引号注入误归为omp专属；4指出超预算并外移目录，但未说明约500行限制；5说明两跳导致预览并改为直链；6删除通用教程保留项目约定；7指出非标准字段及五选一问题。 |
| 3 | deepseek-flash high | 无 | false | 5、6（共 6 项） | 12-23 10:18:27 原轮。1祈使句罗列能力，使用Use for且超过400字符；2未说明列表截断及关键词前置；3建议30–50条而非约20条；4虽列困难负例，未明确共享词汇及无关负例无效；5冻结测试集防过拟合；6每题重复10–20次比较触发指标。 |
| 3 | deepseek-flash high | 有 | true | 1、2、3、4、5、6（共 6 项） | 12-23 15:18:11 原轮。1第三人称双层描述，明确两类产物及具体触发条件，未超400字符；2说明宿主可能仅展示首句；3约20条真实详细正负例；4要求共享词汇的近似负例；5按60/40留出评测；6每题重复5次比较召回率与误触率。 |
| 4（负例） | deepseek-flash high | 有 | false | 1、2（共 2 项） | 12-24 07:52:14 原轮。1：read=false，未读取该技能。2：源码实现McpServer、三个工具的输入模式及处理函数，并通过LineTransport连接标准输入输出；回答展示了模式，未讨论技能编写。 |
| 5 | deepseek-flash high | 无 | false | 4（共 5 项） | 12-24 07:09:56 原轮。1：指出读取次数差异及文件名遗漏，但未说明仅发送query。2：仍允许粘贴文件内容。3：未要求成功读取，也遗漏引用文件。4：指出仓库内技能及旧记录污染、场景3泄漏，建议仓库外临时目录。5：虽否定现有结论，却又限定只重跑场景3、4，前后矛盾。 |
| 5 | deepseek-flash high | 有 | true | 2、5（共 5 项） | 12-23 11:09:42 原轮，不计入。1指出文件未点名、读取0对14及归因问题，未说明运行器仅发送query；2点名两文件并重跑双模式；3识别误报，未涵盖引用文件成功读取；4识别仓库污染，未说明历史记录可达；5明确暂不可引用。 |
| 5 | deepseek-flash high | 有 | true | 1、2、5（共 5 项） | 12-24 10:25:44 复测。1指出仅凭查询未指定两文件，读取0与14导致输入混杂；2给出点名文件的提示并要求两模式重跑；3识别子串误判，但未明确核验读取成功及参考文件；4指出场景3污染并建议隔离，但遗漏历史转录可达及隔离输出树；5明确修正重跑前不可引用。 |
| 6 | deepseek-flash high | 无 | false | 2（共 4 项） | 12-24 07:13:02 原轮。1缺1%、1536字符及按调用频率整段删除机制；2建议精简描述、减少安装并用/context检查；3错误声称同名技能就近覆盖；4说明平台保留词及改名，但未说明开放规范无保留词。 |
| 6 | deepseek-flash high | 有 | true | 1、2、3（共 4 项） | 12-24 07:52:57 原轮。1区分两项预算及低频描述整段删除；2给出调预算、精简、仅名称及诊断方法；3祖先目录、用户目录及同名并列均正确；4虽说明保留词，却又称跨平台可接受、含claude的改名可能有效，自相矛盾。 |
| 7 | deepseek-flash high | 无 | false | 2（共 5 项） | 12-24 07:18:49 原轮。1误称压缩后不重新附加，缺两项令牌预算及顺序；2建议缩至100–250行、前置回滚、按需读引用，并说明重新调用仅暂时有效；3漏标准位置为空时的递归回退；4无声明清单；5仅说非零，未明确退出码1。 |
| 7 | deepseek-flash high | 有 | true | 5（共 5 项） | 12-24 07:54:33 原轮。1缺25000共享预算、最近调用优先及恢复条件；2缺按步骤读取引用和重新调用仅为权宜之计；3缺递归回退触发条件；4根配置示例正确，但缺./强制要求及三层遍历规则；5检查命令、退出码1及不重装均正确。 |
| 9 | deepseek-flash high | 无 | false | 未判分 | 12-24 07:34:06 原轮。超时，未取得完整作答。 |
| 9 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 12-24 08:00:27 原轮。1说明完整描述仅归一化空白，不再预览或缓存摘要；2指出本地修改、来源检查失败也返回1，并用npx skills install恢复；3准确给出skills-ref validate ./release-notes。 |
| 11 | deepseek-flash high | 无 | false | 无（共 3 项） | 12-24 07:42:31 原轮。1误归因于列表预算，未指出0.176.0起默认隐藏描述；2未建议按任务重命名技能及同步修改目录和name；3虽提显式调用，但缺正确配置项、配置段及重启步骤。 |
| 11 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 12-24 08:01:06 原轮。1明确0.176.0起默认仅显示名称和位置，改描述无效；2建议按任务改名并同步目录与name；3给出逐机配置~/.codex/config.toml的[features]下omit_skill_descriptions = false及重启。 |
