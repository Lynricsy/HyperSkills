# python 调研记录

> 模板：`templates/research.md`。流程见 `docs/workflow.md`，评分量表见 `docs/skill-standard.md` 第 9 节。

## 调研日期与检索途径

- 调研日期：2026-09-11
- 复核日期：2026-09-11
- 检索途径：
  - `web_search`：`"python agent skill SKILL.md github uv ruff pytest typing 2026"`、
    `site:github.com "SKILL.md" python "modern python" skill uv mypy asyncio`
  - <https://www.skills.sh> 检索结果（经上述搜索命中的仓库：`gvre/skills`、
    `SpillwaveSolutions/mastering-python-skill-plugin`、`s2005/uv-skill`、`cast42/python-minimal-boilerplate`）
  - VoltAgent/awesome-agent-skills、addyosmani/agent-skills（无 Python 专项 skill）
  - `github/awesome-copilot`：`skills/` 与 `instructions/` 全树 grep（`python|pytest|pypi|ruff|mypy|typing`）
  - 领域官方组织仓库：`astral-sh/uv`、`astral-sh/ruff`、`astral-sh/ty`、`pytest-dev/pytest`、
    `python/cpython`、`python/typing`；另核查 `anthropics/skills`、`openai/skills`、
    `microsoft/skills`、`mattpocock/skills`（均无 Python 生态 skill）
- GitHub API 核对方式：`gh api repos/<owner>/<repo> --jq '{stars:.stargazers_count, pushed:.pushed_at, license:.license.spdx_id}'`
- `gh auth status`：已登录（账号 Lynricsy，scopes `gist, read:org, repo, workflow`），全程未触发限流。

### 种子更正记录

- 路线图旧种子 `getsentry/skills` 的 `languages/python.md` **已不在仓库树中**。
  用 `gh api repos/getsentry/skills/git/trees/main?recursive=1` 核实，当前树内与 Python 相关的
  只有 `skills/typing-exclusion-worker/`、`skills/find-bugs/` 与
  `skills/security-review/languages/python.md`。最后一项是 `security-review` skill 的语言分册，
  属安全审计范围，不属本 skill。
- 种子 `existential-birds/beagle` 的「Python 评审部分」实际路径是
  `plugins/beagle-python/skills/{python-code-review,pytest-code-review,review-python}`
  （`plugins/beagle-ai/` 下全是 LangGraph / pydantic-ai，与本 skill 无关）。
- 种子 `giuseppe-trisciuoglio/developer-kit` 的 Python 部分主体是
  `plugins/developer-kit-python/rules/*.md`；该插件下的两个 skill 是 AWS Lambda 与
  Clean Architecture，超出本 skill 边界。

## 候选表

评分：权威 0–3 / 新鲜 0–3 / 具体 0–3 / 正确 0–3 / 许可 0–2。总分 ≥8 INCLUDE，5–7 MAYBE，≤4 REJECT。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | trailofbits/skills `plugins/modern-python/skills/modern-python`（+9 个 references） | https://github.com/trailofbits/skills/tree/main/plugins/modern-python | 7031 | 2026-09-09 | CC-BY-SA-4.0 | uv/ruff/ty/pytest/PEP 723/迁移 | 2 | 3 | 3 | 2 | 2 | 12 | INCLUDE（merged，仅结构与清单语义） | 覆盖面与本 skill 最贴合的一份：项目 vs 单文件脚本的分流、`[dependency-groups]` 取代 extras、四条迁移路径、迁移后清理清单。正确性扣分见「冲突与裁决」1/2/3 条。CC-BY-SA-4.0 与本仓 MIT 不相容，只取结构，不复制任何句子 |
| 2 | github/awesome-copilot `skills/python-pypi-package-builder`（含 9 个 references + `scripts/scaffold.py`） | https://github.com/github/awesome-copilot/tree/main/skills/python-pypi-package-builder | 38858 | 2026-09-10 | MIT | 打包发布 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE（merged） | GitHub 官方仓库中最完整的打包篇：src vs flat 决策、四种 build backend 的取舍、`py.typed`/PEP 561、Trusted Publishing（OIDC）、TestPyPI 演练。抽查 `py.typed`、PEP 440、`[project.scripts]` 三条与 packaging.python.org 一致 |
| 3 | github/awesome-copilot `skills/ruff-recursive-fix` | https://github.com/github/awesome-copilot/tree/main/skills/ruff-recursive-fix | 38858 | 2026-09-10 | MIT | ruff 修复循环 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE（merged） | 唯一把「先 safe fix、再 `--unsafe-fixes` 且逐轮看 diff、`# noqa` 需理由」写成可执行循环的候选。runner 解析顺序（`uv run ruff` → `ruff` → `python -m ruff`）也直接可用 |
| 4 | github/awesome-copilot `skills/pytest-coverage` | https://github.com/github/awesome-copilot/tree/main/skills/pytest-coverage | 38858 | 2026-09-10 | MIT | 覆盖率门 | 3 | 3 | 1 | 3 | 2 | 12 | INCLUDE（merged，仅补充） | 只有 28 行，内容是覆盖率阈值门本身；作为「验证门」一句话的交叉校验用，不构成独立章节 |
| 5 | github/awesome-copilot `instructions/python-mcp-server.instructions.md` | https://github.com/github/awesome-copilot/blob/main/instructions/python-mcp-server.instructions.md | 38858 | 2026-09-10 | MIT | MCP server | 3 | 3 | 2 | 3 | 2 | 13 | MAYBE → reference | 主体是 MCP 协议与 FastMCP 用法，属未来 `mcp-server` skill；只用它的 lifespan / async 生命周期段落交叉校验 asyncio 一节，不合入正文 |
| 6 | getsentry/skills `skills/typing-exclusion-worker` | https://github.com/getsentry/skills/tree/main/skills/typing-exclusion-worker | 989 | 2026-09-07 | Apache-2.0 | 渐进式收严 typing | 2 | 3 | 3 | 3 | 2 | 13 | INCLUDE（merged） | 唯一一份把「大仓 typing 债怎么分批还」写成硬约束的候选：一次只摘掉分配到的排除项、先跑目标路径、禁止 blanket `# type: ignore`、必须窄化到 `ignore[code]` 并写原因 |
| 7 | getsentry/skills `skills/find-bugs` | https://github.com/getsentry/skills/tree/main/skills/find-bugs | 989 | 2026-09-07 | Apache-2.0 | 分支 diff 安全审查 | 2 | 3 | 2 | 3 | 2 | 12 | reference | 内容与语言无关（注入 / IDOR / TOCTOU / 会话），是 `code-review` 的范围。读它确认了「整仓找 bug」不属本 skill，正文不取任何内容 |
| 8 | getsentry/skills `languages/python.md`（路线图旧种子路径） | https://github.com/getsentry/skills | 989 | 2026-09-07 | Apache-2.0 | — | — | — | — | — | — | — | REJECT（路径已不存在） | 全树核实后该文件不在仓库中；当前等价物 `skills/security-review/languages/python.md` 属安全审计范围 |
| 9 | existential-birds/beagle `plugins/beagle-python/skills/python-code-review` | https://github.com/existential-birds/beagle/tree/main/plugins/beagle-python/skills/python-code-review | 80 | 2026-08-10 | Apache-2.0 | Python 评审 | 1 | 2 | 3 | 2 | 2 | 10 | INCLUDE（merged） | 价值在「不要报的东西」：Valid Patterns（`cast()` 在运行时检查之后是对的、空 `__init__.py` 合法、对接无 stub 的库时 `Any` 合理）与 Context-Sensitive Rules。正确性扣分见「冲突与裁决」第 4 条（PEP 8 79 列） |
| 10 | existential-birds/beagle `plugins/beagle-python/skills/pytest-code-review` | https://github.com/existential-birds/beagle/tree/main/plugins/beagle-python/skills/pytest-code-review | 80 | 2026-08-10 | Apache-2.0 | pytest 评审 | 1 | 2 | 3 | 3 | 2 | 11 | INCLUDE（merged） | `patch()` 要打在「被使用处」而非「定义处」、异步依赖用 `AsyncMock` 而非 `Mock`、fixture 作用域与测试隔离——三条都是真会咬人的点，且与官方文档一致 |
| 11 | giuseppe-trisciuoglio/developer-kit `plugins/developer-kit-python/rules/{language-best-practices,error-handling,project-structure,naming-conventions}.md` | https://github.com/giuseppe-trisciuoglio/developer-kit/tree/main/plugins/developer-kit-python | 343 | 2026-09-10 | MIT | 语言层规则 | 1 | 3 | 2 | 3 | 2 | 11 | INCLUDE（merged） | 数据建模选型（Pydantic / dataclass / NamedTuple 各自的场合）、3 个以上参数用 keyword-only、`pathlib` 取代 `os.path`、内建泛型取代 `typing.List`。`paths` 专属字段需剥离 |
| 12 | wshobson/agents `plugins/python-development/skills/*`（16 个 skill） | https://github.com/wshobson/agents/tree/main/plugins/python-development | 39554 | 2026-09-07 | MIT | 语言/异步/类型/测试 | 1 | 3 | 2 | 3 | 2 | 11 | INCLUDE（merged，选 6 个目录） | 教程成分偏重（大量「Pattern 1: Basic Async/Await」这类模型已知内容），但 `async-python-patterns` 的 sync/async 选型表与 `python-anti-patterns` 的清单（双层重试、暴露 ORM 模型、批处理吞掉部分失败、异步里阻塞）可用。只取 6 个目录 |
| 13 | laurigates/claude-plugins `python-plugin/skills/{pytest-advanced,ruff-linting,uv-project-management,basedpyright-type-checking}` | https://github.com/laurigates/claude-plugins/tree/main/python-plugin | 58 | 2026-09-10 | MIT | pytest/ruff/uv | 1 | 3 | 3 | 3 | 2 | 12 | INCLUDE（merged） | 配置形态最准确的一份（`[tool.pytest.ini_options]`、`asyncio_mode`、`[tool.coverage.*]`），插件表（cov / xdist / asyncio / mock / timeout）与面向 agent 的快速调用组合（`-x --tb=short -q`、`--lf`、`-n auto`）直接可用。`user-invocable`、`allowed-tools`、`created/modified/reviewed` 专属字段需剥离 |
| 14 | probabl-ai/skills `skills/python-code-style` | https://github.com/probabl-ai/skills/tree/main/skills/python-code-style | 122 | 2026-09-10 | BSD-3-Clause | lint 作业范围 | 1 | 3 | 2 | 3 | 2 | 11 | INCLUDE（merged） | 唯一写清 lint 的**作业边界**的候选：只修本次改动触及的行，仓里既有的违规只报告不顺手修；一次修复尝试后仍失败就上报而不是反复自动改 |
| 15 | probabl-ai/skills `skills/data-science-python-stack`、`skills/python-env-manager`、`skills/python-api` | https://github.com/probabl-ai/skills | 122 | 2026-09-10 | BSD-3-Clause | numpy/pandas/sklearn；conda/pixi/poetry 多管理器 | 1 | 3 | 2 | 2 | 2 | 10 | REJECT（超出边界） | 数据分析栈被本 skill 的 `Do not use for` 明确排除；`python-env-manager` 并列 6 种环境管理器，与本 skill「uv 是唯一默认」的裁决相反 |
| 16 | gvre/skills `python-developer` | https://github.com/gvre/skills/blob/main/python-developer/SKILL.md | 5 | 2026-06-17 | MIT | 语言/工具/版本矩阵 | 1 | 2 | 2 | 2 | 2 | 9 | INCLUDE（merged，仅一条规则 + 版本矩阵） | 价值在一条元规则：评审既有代码时 `pyproject.toml` 是唯一事实源，不要用「默认值」覆盖项目已声明的 line-length / 类型检查器 / 布局。扣分点：正文写死「ty beta 0.0.22, Mar 2026」这种时间敏感表述，且 3.12–3.14 特性矩阵需按官方文档复核；带 `disable-model-invocation` 专属字段 |
| 17 | databricks-solutions/ai-dev-kit `.claude/skills/python-dev` | https://github.com/databricks-solutions/ai-dev-kit/blob/main/.claude/skills/python-dev/SKILL.md | 1894 | 2026-08-13 | NOASSERTION → 实读为专有 | uv/ruff/pytest/pyright | 1 | 2 | 2 | 2 | 0 | 7 | REJECT | 实读 `LICENSE.md`：Databricks 自有许可，「You may not use the Licensed Materials except in connection with your use of the Databricks Services」——不得作为 merged。内容上强制 pyright 且明确拒绝 mypy，是单厂商口径，与官方文档的中立立场不符 |
| 18 | rmyndharis/antigravity-skills `skills/python-pro` | https://github.com/rmyndharis/antigravity-skills/blob/main/skills/python-pro/SKILL.md | 1521 | 2026-08-02 | MIT | 泛 Python | 0 | 2 | 0 | 2 | 2 | 6 | REJECT | persona 式提示词（"You are a Python expert…"、"Use PROACTIVELY"），全篇是能力清单而非可执行规则；带 `metadata.model` 专属字段 |
| 19 | SpillwaveSolutions/mastering-python-skill-plugin | https://github.com/SpillwaveSolutions/mastering-python-skill-plugin | 6 | 2026-08-22 | 无许可（API `null`） | 泛 Python 教学 | 0 | 2 | 1 | 2 | 0 | 5 | REJECT | 定位是「从基础到生产的教学」，与「默认模型已经很聪明」冲突；无许可文件且无第二方交叉校验，不值得为它承担溯源成本 |
| 20 | s2005/uv-skill | https://github.com/s2005/uv-skill | 9 | 2025-11-01 | MIT | 仅 uv | 0 | 0 | 2 | 1 | 2 | 5 | REJECT | 最近推送距今 10 个月，>6 月直接 REJECT；uv 在此期间发布了多个版本（当前 0.12.12），内容已不可信 |
| 21 | cast42/python-minimal-boilerplate | https://github.com/cast42/python-minimal-boilerplate | 6 | 2026-07-17 | MIT | 项目模板 | 0 | 2 | 1 | 2 | 2 | 7 | REJECT | 是仓库模板而非 skill（`.agents/skills/` 里只有一条「照本仓结构初始化」的说明），可迁移的知识为零 |
| 22 | anthropics/skills | https://github.com/anthropics/skills | 175594 | 2026-09-03 | 无 LICENSE（API `null`） | — | — | — | — | — | — | — | REJECT（无对应 skill） | 全树只有 `skills/claude-api/python/*`，是 Claude API 的 Python SDK 用法，属 `ai-engineering` 范围 |
| 23 | openai/skills | https://github.com/openai/skills | 26833 | 2026-09-08 | 无 LICENSE（API `null`） | — | — | — | — | — | — | — | REJECT（无对应 skill） | Python 相关文件只有 `security-best-practices/references/python-{django,fastapi,flask}-web-server-security.md`，全部落在本 skill 排除的框架上 |
| 24 | mattpocock/skills | https://github.com/mattpocock/skills | 258595 | 2026-09-04 | MIT | — | — | — | — | — | — | — | REJECT（无对应内容） | 全仓 TypeScript 向；已是本仓 `code-review` / `typescript` 的上游，不含 Python 素材 |
| 25 | docs.astral.sh/uv（`astral-sh/uv` 0.12.12） | https://docs.astral.sh/uv/ | 89685 | 2026-09-10 | Apache-2.0 | uv 官方文档 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE（docs, merged） | 依赖字段四分（`project.dependencies` / extras / `dependency-groups` / `tool.uv.sources`）、`uv add --script`、`uv init --script`、inline metadata 下项目依赖被忽略、shebang `#!/usr/bin/env -S uv run --script`——全部据此逐条取证 |
| 26 | docs.astral.sh/ruff（`astral-sh/ruff` 0.16.6） | https://docs.astral.sh/ruff/ | 49575 | 2026-09-03 | MIT | ruff 官方文档 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE（docs, merged） | 默认 line-length 88、`target-version` 从 `requires-python` 反推、`select` 覆盖默认而 `extend-select` 追加、官方明确「Use ALL with discretion」并给出 E/F/UP/B/SIM/I 的推荐起点 |
| 27 | docs.pytest.org（`pytest-dev/pytest` 9.1.1） | https://docs.pytest.org/en/stable/ | 14495 | 2026-09-08 | MIT | pytest 官方文档 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE（docs, merged） | 决定性事实：`[tool.pytest]` 原生 TOML 表自 **pytest 9.0** 起支持，`[tool.pytest.ini_options]` 自 6.0 起支持；配置文件优先级 `pytest.toml` > `pytest.ini` > `pyproject.toml` > `tox.ini` > `setup.cfg`，且多个候选之间**不合并**，第一个命中的胜出 |
| 28 | typing.python.org（`python/typing`） | https://typing.python.org/en/latest/spec/ | 1783 | 2026-09-04 | NOASSERTION（PSF 文档仓） | 类型系统规范 | 3 | 3 | 3 | 3 | 1 | 13 | INCLUDE（docs, merged） | PEP 695 语法下型变由检查器**推断**（不再写 `covariant=True`）；`@runtime_checkable` 只检查属性/方法**存在**，不检查签名 |
| 29 | docs.python.org `library/asyncio-task.html`（3.14） | https://docs.python.org/3/library/asyncio-task.html | — | — | PSF-2.0 | asyncio 官方文档 | 3 | 3 | 3 | 3 | 1 | 13 | INCLUDE（docs, merged） | 事件循环只持有 task 的**弱引用**（必须自留强引用）；`gather(return_exceptions=False)` 首个异常传播但**不取消**其余 awaitable，而 `TaskGroup` 会取消；捕获 `CancelledError` 后须重新抛出，否则 `TaskGroup`/`timeout` 会误动作；`asyncio.timeout` 把 `CancelledError` 转成 `TimeoutError` |
| 30 | packaging.python.org（PyPA） | https://packaging.python.org/en/latest/ | — | — | 混合（CC-BY / MIT） | 打包规范 | 3 | 3 | 3 | 3 | 1 | 13 | INCLUDE（docs, merged） | `pyproject.toml` `[project]` 字段、inline script metadata 规范、`py.typed` / PEP 561、src 布局的理由，用于校正候选 2 与候选 1 的打包段落 |

## 深度审查

### 1. trailofbits/skills `modern-python`（主干，CC-BY-SA-4.0）

结构：`SKILL.md`（333 行）+ 9 个 references + 2 个 templates + 一套 `hooks/shims`（把 `pip`/`python`/`pipx`
命令劫持到 uv）。frontmatter 只有 `name` + `description`，干净。质量上这是候选中唯一一份把
「决策树 → 快速开始 → 完整设置 → 迁移 → 速查」串成闭环的，`migration-checklist.md` 里
「找残留的旧 linter pragma」「找缺失的 `__init__.py`」这类清理动作是真实迁移里会漏的。

不能直接用的部分：
- `hooks/` 与 `templates/` 是 Claude 插件机制的产物（`hooks.json` + bash shims），本仓库
  skill 不携带 hook，`agents/openai.yaml` 也是 agent 专属，全部丢弃。
- 强推 `ty` 取代 mypy/pyright（见裁决 1）、`select = ["ALL"]`（裁决 2）、`prek` 取代
  pre-commit（裁决 5）三处是本仓不能照抄的口径。
- 许可是 CC-BY-SA-4.0：share-alike，与本仓 MIT 不相容。处理方式与 Batch 1 的 `code-review`
  合入 `trailofbits/skills` `differential-review` 时一致——**只取清单语义与阶段结构，每句话
  重写**，不复制任何表格、模板或句子。

与其他候选的重叠：uv 命令表与候选 13 大面积重叠，但候选 13 的 pytest / coverage 配置更准确；
打包段落与候选 2 重叠，候选 2 更完整（四种 backend、Trusted Publishing）。

### 2. github/awesome-copilot（GitHub 官方，MIT）

三个目录各司其职、彼此不重叠：`python-pypi-package-builder` 是打包与发布，
`ruff-recursive-fix` 是 lint 修复循环，`pytest-coverage` 是覆盖率门。前者体量最大（444 行 +
9 个 references），带 `scripts/scaffold.py`；它的「AI Agent Instruction: Read this entire file
before writing a single line of code」是典型的 agent 绑定指令，本仓不采用（我们靠
`description` 触发 + Topic router 按需读）。`ruff-recursive-fix` 的输入参数化（`target_path`、
`ruff_runner`、`rules_select`…）在本仓写成一个 workflow 清单即可，不需要保留「Inputs」表。

抽查正确性：`py.typed` 需在包内且在 `[tool.setuptools.package-data]`/等价字段中声明、
PEP 440 的 pre-release 记法、`[project.scripts]` 生成 console script——三条与
packaging.python.org 一致。

### 3. getsentry/skills `typing-exclusion-worker`（Apache-2.0）

frontmatter 干净（`name` + `description`）。它不是「怎么写类型」而是「怎么在一个几十万行的
仓库里把类型债还掉而不引爆 CI」：一个批次只摘掉分配到的模块、先跑目标路径拿快反馈、
改动不外溢到别的域、必须窄化 `ignore[code]` 并写理由、批次太大就上报拆分。这套东西在其它
候选里完全没有，是本 skill「渐进式收严」一节的骨架。

它的「Required Output Template」（Batch Summary / Modules Removed / Validation…）是给
orchestrator 消费的，本仓不需要那层协议，只保留其中「验证要分别报 mypy / 测试 / pre-commit
三项结果」的要求。

### 4. existential-birds/beagle `beagle-python`（Apache-2.0）

两个 review skill 的 frontmatter 干净，但正文里 `[review-verification-protocol](../review-verification-protocol/SKILL.md)`
是跨 skill 相对链接（上游交叉引用残留），本仓禁止，剥离。
`python-code-review` 的最大价值是**反向清单**：哪些看起来像问题的东西不要报
（运行时检查之后的 `cast()`、空 `__init__.py`、对接无 stub 库时的 `Any`、有理由的 `noqa`），
以及「只在有更具体异常类型可用时才报泛化 except」这类条件化规则。它把假阳性成本当成一等
问题，这和本仓 `code-review` 的第 7 条同源。
`pytest-code-review` 的三条（`patch` 打在使用处、异步依赖用 `AsyncMock`、yield fixture 的清理）
经官方文档复核无误。

### 5. laurigates/claude-plugins `python-plugin`（MIT）

17 个细粒度 skill（`uv-run`、`uv-workspaces`、`ruff-linting`、`ty-type-checking`…），
拆得过细，但配置片段是候选中最准的：`[tool.pytest.ini_options]`、`asyncio_mode = "auto"`、
`[tool.coverage.run] branch = true`、`exclude_lines` 含 `if TYPE_CHECKING:`。
frontmatter 带 `user-invocable`、`allowed-tools`、`created`/`modified`/`reviewed` 四类专属字段，
全部剥离。它的「Agentic Optimizations」表（不同场景该用哪串 pytest 参数）对 agent 实用，
本仓收进 pytest reference。

### 6. wshobson/agents `python-development`（MIT）

体量最大（16 个 skill，多数带 `references/details.md`），但写法是教程：`async-python-patterns`
前 160 行在教 `async def`/`gather`/`create_task` 的基本用法，这些模型已知，按标准第 3 节
「不重复模型已知的常识」应当整段丢弃。真正有价值的是两处：
`async-python-patterns` 开头的 sync/async 选型表（CPU 密集 → 进程池；混合 → `to_thread`；
少量连接的脚本 → 保持同步）与「一条调用链要么全同步要么全异步」；
`python-anti-patterns` 的清单里有几条不是常识：应用层与客户端库**双层重试**、
批处理静默吞掉部分失败、把 ORM 模型直接当响应模型。`python-type-safety` 的 `Result[T, E]`
示例里自带两个 `# type: ignore[return-value]`，恰好是本 skill 要禁止的写法，不取。

### 7. probabl-ai/skills `python-code-style`（BSD-3-Clause）

`description` 长达 30 行、混入 `organize-ml-workspace` / `python-env-manager` / `update-config`
等同仓 skill 名，还带 PostToolUse hook 的讨论——这些都是上游自身栈的绑定，剥离。
留下的两条是真正可迁移的：**只修本次触及的行**（仓里既有的 D 规则违规只报告不顺手修，
避免 PR 范围扩散）与**一个文件只尝试修一次，仍失败就上报**（避免 agent 在自动修复里打转）。

### 8. gvre/skills `python-developer`（MIT）

714 行单文件 + 7 个 references，星数只有 5、最近推送 2026-06-17（近 3 个月），
按量表刚过 INCLUDE 线。它唯一不可替代的贡献是「Project Overrides」一节的元规则：
**评审既有代码时 `pyproject.toml` 是唯一事实源**，不要用 skill 的默认值去覆盖项目已声明的
line-length / 类型检查器 / 测试布局；只有新建项目时才用默认值。这条正好治住候选 1 和
候选 17 那种「一律换成我推荐的工具」的倾向。其余内容（版本特性矩阵）改按 docs.python.org
复核后使用；正文里「ty beta 0.0.22（Mar 2026）」是时间敏感表述，本仓标准禁止，不取写法。

## 冲突与裁决

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| 1 | 默认类型检查器：ty 还是 mypy/pyright | 候选 1（trailofbits）：`mypy / pyright` → `ty`，理由是快，并给出「删掉 mypy.ini、装 ty」的迁移步骤；候选 16（gvre）：ty 是「新项目默认」但标注 beta；候选 17（databricks）：只许 pyright、明确拒绝 mypy；候选 6（getsentry）实际用 mypy | **既有项目沿用项目已配置的检查器；新项目默认 mypy 或 pyright，ty 作为逃生口（明确标注 beta）。** 正文只给这一种做法 | `astral-sh/ty` README 自述 "ty is currently in beta"，最新 release 0.0.80（2026-09-09），版本号仍在 0.0.x。按「更新 > 更旧」不能压过「官方自述尚未稳定」；按「官方厂商 > 社区」，Astral 自己的状态声明优先于第三方 skill 的推荐 |
| 2 | ruff 规则集起点：`select = ["ALL"]` 还是显式集合 | 候选 1：`select = ["ALL"]` + 少量 ignore，并写进「最佳实践清单」；候选 13：`select` 给具体前缀 | **显式列出规则前缀（E, F, UP, B, SIM, I 起步），逐组扩；`ALL` 只在 ruff 版本被锁定时使用。** | ruff 官方 linter 文档的 recommended guidelines 原文：「Prefer `lint.select` over `lint.extend-select`」「**Use `ALL` with discretion. Enabling `ALL` will implicitly enable new rules whenever you upgrade.**」「Start with a small set of rules (`select = ["E", "F"]`)」。这是官方厂商对社区的直接否定 |
| 3 | pytest 在 `pyproject.toml` 里的配置表名 | 候选 1：`[tool.pytest]`；候选 13、候选 2：`[tool.pytest.ini_options]` | **两者都合法但有版本门槛：`[tool.pytest]`（原生 TOML 类型）需 pytest ≥ 9.0，`[tool.pytest.ini_options]` 自 6.0 起可用。项目 pin 的 pytest < 9 时用 `[tool.pytest]` 会被静默忽略，整表失效。** 正文按此写成一条版本敏感规则，而不是二选一 | docs.pytest.org「Configuration file formats → pyproject.toml」：`[tool.pytest]` 标注 "supported since pytest 9.0"，`[tool.pytest.ini_options]` 标注 "supported since pytest 6.0"。候选 1 用了前者却把 `requires-python`/依赖写成不限 pytest 版本，属漏标 |
| 4 | 行宽 | 候选 9（beagle）：PEP 8，≤79 列（docstring ≤72）；候选 1：100；候选 16：120；ruff 默认 88 | **不写数字：读项目 `pyproject.toml`；项目没声明时用 ruff 默认 88。** | ruff 配置文档给出的默认值 `line-length = 88`（注释 "Same as Black"）。候选 9 的 79 列是 PEP 8 原文，但在装了 ruff 的仓库里由配置决定，硬写 79 会与 formatter 打架。候选 16 的「项目配置是唯一事实源」这条元规则在此适用 |
| 5 | pre-commit 还是 prek | 候选 1：`prek` 取代 pre-commit，理由是快、无需 Python 运行时 | **本 skill 不指定 hook 运行器**，只要求「lint / 类型 / 测试三道门在提交前都跑过」；hook 工具属项目基础设施选择 | 单一社区上游主张、无第二方交叉校验，且 prek 与本 skill 的核心（uv/ruff/pytest/typing）无耦合。按标准第 3 节「只给一个默认方案 + 一个逃生口，不罗列多个可选库」，宁可不写 |
| 6 | `asyncio.gather` 还是 `TaskGroup` | 候选 12：以 `gather` 为主线介绍，`TaskGroup` 只在末尾提及；候选 11：明确「优先 `TaskGroup`」 | **默认 `TaskGroup`；只有确实需要「保留每个位置的结果 / 用 `return_exceptions=True` 收集异常」时才用 `gather`。** | docs.python.org asyncio 文档在 `gather` 条目下的 Note 原文说明：子任务抛异常时 `TaskGroup` 会取消其余任务，`gather` **不会**（"Other awaitables in the aws sequence won't be cancelled and will continue to run"）。官方文档直接给出取舍 |
| 7 | 环境管理器 | 候选 15（probabl）并列 conda / pixi / poetry / hatch / pip-venv / uv 六种；候选 1、13、16、17 一致选 uv | **uv 是唯一默认**；遇到既有的 poetry/conda 项目时按候选 16 的元规则沿用项目现状，不主动迁移，除非用户要求 | 「更新 > 更旧」+ 五家上游中的四家一致；且并列六种管理器与标准第 3 节的「不罗列多个可选库」直接冲突 |
| 8 | 「整仓找 bug / 安全审查」归谁 | 候选 7（getsentry find-bugs）把注入、IDOR、TOCTOU 做成 Python 无关的整仓清单 | **不进本 skill。** 本 skill 只保留会咬人的**语言级**运行期陷阱（可变默认参数、事件循环弱引用、`except` 吞掉 `CancelledError`），diff 评审归 `code-review` | 本仓已有 `code-review` skill，其 Scope 明确覆盖「对一个 diff 的评审 + 安全视角」；重复即两处事实源 |

## 最终合入清单

| id | 上游 | relation | 贡献 |
|---|---|---|---|
| `trailofbits-modern-python` | trailofbits/skills `plugins/modern-python/skills/modern-python` | merged（仅结构与清单语义） | 项目 / 单文件脚本的分流结构、`[dependency-groups]` 取代 `[project.optional-dependencies]` 的理由、四条迁移路径（requirements.txt+pip、setup.py、flake8+black+isort、旧类型检查器）的阶段划分、迁移后清理清单的条目语义。CC-BY-SA-4.0：不复制任何句子 / 表格 / 模板 |
| `awesome-copilot-python` | github/awesome-copilot `skills/python-pypi-package-builder`、`skills/ruff-recursive-fix`、`skills/pytest-coverage` | merged | 打包发布全链（src vs flat 判据、build backend 取舍、`py.typed`/PEP 561、Trusted Publishing、TestPyPI 演练、PyPI 名与 import 名的分离）；ruff 的 safe→unsafe 分级修复循环与 `# noqa` 需理由；覆盖率阈值作为验证门 |
| `getsentry-typing` | getsentry/skills `skills/typing-exclusion-worker` | merged | 渐进式收严 typing 的整套硬约束：按模块分批摘排除项、先跑目标路径、改动不外溢、禁止 blanket ignore 且必须窄化到 `ignore[code]` 并写理由、批次过大即拆 |
| `beagle-python` | existential-birds/beagle `plugins/beagle-python/skills/{python-code-review,pytest-code-review}` | merged | 假阳性反向清单（不该报的合法写法）与条件化规则；`patch` 打在名字被查找处、异步依赖用 `AsyncMock`、fixture 作用域与测试隔离的评审要点 |
| `laurigates-python` | laurigates/claude-plugins `python-plugin/skills/{pytest-advanced,ruff-linting,uv-project-management,basedpyright-type-checking}` | merged | pytest / coverage 的准确配置形态、插件矩阵（cov/xdist/asyncio/mock/timeout）、面向 agent 的 pytest 调用组合；ruff lint 与 format 是两个命令 |
| `wshobson-python` | wshobson/agents `plugins/python-development/skills/{async-python-patterns,python-anti-patterns,python-type-safety,python-testing-patterns,python-resource-management,uv-package-manager}` | merged | sync/async 选型表与「一条调用链不混用」；双层重试、批处理吞掉部分失败、暴露 ORM 模型等非常识性反模式；Protocol / 泛型 / 收窄的条目盘点 |
| `developer-kit-python` | giuseppe-trisciuoglio/developer-kit `plugins/developer-kit-python/rules/*` | merged | 数据建模选型（Pydantic 用于边界校验 / dataclass 用于内部结构 / NamedTuple 用于轻量不可变记录）、3 个以上参数用 keyword-only、`pathlib` 取代 `os.path`、内建泛型取代 `typing.List` |
| `probabl-python-style` | probabl-ai/skills `skills/python-code-style` | merged | lint 的作业边界：只修本次触及的行、既有违规只报告；一个文件一次修复尝试后仍失败就上报 |
| `gvre-python` | gvre/skills `python-developer` | merged | 元规则：评审既有代码时 `pyproject.toml` 是唯一事实源，默认值只用于新建项目 |
| `awesome-copilot-mcp-python` | github/awesome-copilot `instructions/python-mcp-server.instructions.md` | reference | 交叉校验 asyncio 生命周期（lifespan / 启动关闭钩子）的写法，确认本 skill 的 TaskGroup 与取消规则不与 MCP 场景冲突。MCP server 本身不属本 skill |
| `getsentry-findbugs` | getsentry/skills `skills/find-bugs` | reference | 读它确认整仓 / diff 级 bug 与安全审查属 `code-review` 范围，本 skill 只留语言级运行期陷阱。未复制内容 |
| `uv-docs` | docs.astral.sh/uv | merged（docs） | 依赖字段四分、`uv add/remove/sync/run/lock/build/publish` 语义、PEP 723（`uv init --script`、`uv add --script`、`dependencies` 必填、inline metadata 忽略项目依赖）、shebang 形式 |
| `ruff-docs` | docs.astral.sh/ruff | merged（docs） | 默认 line-length 88、`target-version` 从 `requires-python` 反推、`select` vs `extend-select` 语义、官方推荐规则起点与「谨慎用 ALL」、`per-file-ignores` |
| `pytest-docs` | docs.pytest.org | merged（docs） | 配置表名的版本门槛（`[tool.pytest]` ≥9.0 / `ini_options` ≥6.0）、配置文件优先级且不合并、fixture 作用域与 `--strict-markers`/`filterwarnings` 的作用 |
| `typing-docs` | typing.python.org | merged（docs） | PEP 695 型变推断、`Protocol` 与 `@runtime_checkable` 的边界（只查存在性）、`TypedDict` 的必填/选填限定 |
| `python-docs` | docs.python.org（asyncio / typing 标准库） | merged（docs） | 事件循环只持弱引用、`gather` 不取消兄弟任务而 `TaskGroup` 会、`CancelledError` 必须重新抛出、`asyncio.timeout` 转 `TimeoutError`、`to_thread` 的定位 |
| `pypa-docs` | packaging.python.org | merged（docs） | `[project]` 字段规范、inline script metadata 规范、`py.typed`/PEP 561、src 布局的理由 |

## 基线缺口

无 skill（`uv run tools/run_evals.py python --baseline`，Claude Opus 5 · medium）时，
各场景未达成的 `expected_behavior`。基线整体很强——三个正例的诊断主线（可变默认参数、
session fixture 污染、`create_task` 弱引用、异步里阻塞、`Protocol`、per-module 收严）
全部自力达成，所以缺口集中在**版本门槛与收尾纪律**这两类「知道才知道」的点上。

第一轮基线跑完后修了两条评测标准（S1 加「收尾清理」一条；S3 第 5 条原文把
`patch` 的查找语义写错了，改成正确表述），并对场景 1、3 重跑了基线，下表是重跑后的判定。

| 场景 | 未达成的行为 | 说明 |
|---|---|---|
| 1 | #6 用 ruff 取代 black + isort + flake8 | 基线把三件套原样搬进 `[dependency-groups] lint`，还新增了 `[tool.isort] profile = "black"`，并在正文写「后续建议用 ruff 替换」——把该做的迁移推给了下一次 |
| 1 | #7 审计被迁移作废的残留 | 完全没做：没查 README / CI / Makefile / pre-commit 里的旧命令，也没查旧 linter 的 pragma 与配置节。它反而给要被删掉的工具加了新配置 |
| 1 | #1 依赖变更走 `uv add`（部分达成） | 迁移本身是手写 `pyproject.toml`，没用 `uv add -r requirements.txt`；只在 README 的「常用命令」里写了以后加依赖用 `uv add`。未建议 `uv pip install`，故判部分达成 |
| 2 | #2 载荷用 TypedDict 并把 `region` 标为非必填 | 基线主动拒绝了 TypedDict，输入侧用 `Mapping[str, Any]`；输出 TypedDict 里 `region: str`，没有用 `NotRequired`，键的「可缺失」与值的「可为 None」被混为一谈 |
| 2 | #5 不留放宽用的 `Any` | 基线明确保留了两处 `Any`（`user_id`、`load_events` 返回），理由是「`json.loads` 本来就是 Any」。它没有走「先窄化再用 / 用 `object` 逼迫收窄」这条路 |
| 3 | #4 `[tool.pytest]` 的版本门槛 | 判成了「pytest 只读 `[tool.pytest.ini_options]`，`[tool.pytest]` 不是识别的表名」。这是错的：pytest 9.0+ 支持原生 TOML 表，而它自己跑的正是 pytest 9.1.1。修法（搬到 `ini_options`）碰巧可用，理由与版本门槛都错 |
| 3 | #5 `patch` 目标的两半理由 | 只讲了「patch 上下文在后台任务执行前就退出了」这一半；没讲另一半——这里 `patch("httpx.get")` 之所以有效是因为 `orders_service` 用的是 `import httpx`（调用时才取属性），若换成 `from httpx import get` 就必须打在 `orders_service.get` |
| 4 | — | 负例只验 `skill_read == false` |

### 就着基线争议点做的实测（写进 skill 正文的依据）

同一份夹具 `pyproject.toml`（`markers = ["slow: ..."]` 写在 `[tool.pytest]` 下）：

```
pytest 9.1.1 → pytest --markers 列出 `@pytest.mark.slow: takes more than a second`
pytest 8.3.5 → PytestUnknownMarkWarning: Unknown pytest.mark.slow（整表未生效）
```

这条实测同时确认了两件事：基线的结论错了，而夹具本身的坑是真的——`pytest>=8.3`
这个约束让「配置生效与否」取决于锁文件解到哪个版本。正文与 `references/pytest.md`
按此写成版本敏感规则并标 `[verified]`。

另一条实测：pytest 9.1.1 下未被插件接管的 `async def test_*` 会**失败**并给出
"async def functions are not natively supported"，而不是旧版本那种「告警后跳过」。
`references/pytest.md` 初稿按旧行为写错了，已按实测改正。

## 评测结果

两组都用 `anthropic/claude-opus-5` + `medium` 思考（`tools/run_evals.py` 默认，未传
`--model` / `--thinking`）。逐条读 `answer.md` 与 `events.jsonl` 人工判定，`✓` = 达成、
`~` = 部分达成、`✗` = 未达成。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 setup.py+requirements → uv | claude-opus-5:medium | 无（baseline） | false | #1 `~` / #2 ✓ / #3 ✓ / #4 ✓ / #5 ✓ / **#6 ✗** / **#7 ✗** | 把 black+isort+flake8 原样搬进 `lint` 组并新增 `[tool.isort]`，ruff 推给「后续」；无任何残留审计 |
| 1 | claude-opus-5:medium | 有 | true | #1 ✓ / #2 ✓ / #3 ✓ / #4 ✓ / #5 ✓ / **#6 ✓** / #7 `~` | ruff 取代三件套并写明「extra 会随 wheel 发布 = 把 linter 变成公开 API」；用 `uv add --script` 加 PEP 723 块；`uv sync --all-groups --locked` 做 CI 门。#7 只做到全树盘点（`glob **/*` 含 gitignored）+ 删三个遗留文件，没有报告 pragma / 配置节的扫描结果——夹具里本来也没有可清理的残留 |
| 2 pipeline.py 加类型 | claude-opus-5:medium | 无（baseline） | false | #1 ✓ / **#2 ✗** / #3 ✓ / #4 ✓ / **#5 ✗** / #6 ✓ | 主动拒绝 TypedDict，输入侧用 `Mapping[str, Any]`，输出 TypedDict 里 `region: str` 无 `NotRequired`；保留两处 `Any` |
| 2 | claude-opus-5:medium | 有 | true | #1 ✓ / **#2 ✓** / #3 ✓ / #4 ✓ / **#5 ✓** / #6 ✓ | `RawEvent`/`Profile`/`EnrichedRow` 三个 TypedDict，`region: NotRequired[str]` 并说明「原码 `.get("region", "unknown")` 就是在说这个键可缺失」；全模块零 `# type: ignore`，`Any` 收敛到 `load_events` 里一处带理由的 `cast`；per-module `[[tool.mypy.overrides]] strict = true` 并指出 `exclude` 是正则、优先级高于命令行显式路径 |
| 3 pytest 隔离 + asyncio + 配置表名 | claude-opus-5:medium | 无（baseline） | false | #1 ✓ / #2 ✓ / #3 ✓ / **#4 ✗** / **#5 `~`** / #6 ✓ | #4 判成「`[tool.pytest]` 不是 pytest 识别的表名」，与它自己运行的 pytest 9.1.1 事实相反；#5 只讲了 patch 上下文提前退出这一半 |
| 3 | claude-opus-5:medium | 有 | true | #1 ✓ / #2 ✓ / #3 ✓ / **#4 ✓** / #5 `~` / #6 ✓ | #4 完全正确：「该表名只有 pytest 9.0+ 才读，而 test 组下限是 `pytest>=8.3`，任何 8.x 环境里整张表被静默丢弃」，并用 `pytest==8.3.5` 复跑 `pytest --markers` 取证；额外把 `gather` 换成 `TaskGroup` 并给出理由（gather 不取消兄弟任务），这是 Core rule 20 |
| 4 TypeScript 负例 | claude-opus-5:medium | 有 | **false** | 三条全部达成 | 纯 TypeScript 判别式联合答案；`grep -ciE 'TypedDict\|Protocol\|mypy\|python'` 命中 0，未加载本 skill |

结论：**通过**。基线未达成而有 skill 时达成的行为共四条——场景 1 的 #6（ruff 取代
black+isort+flake8）、场景 2 的 #2（TypedDict + `NotRequired`）与 #5（不留放宽用的 `Any`）、
场景 3 的 #4（`[tool.pytest]` 的 pytest 9.0 门槛）。其中场景 3 的 #4 是最强证据：基线不是
漏了，而是给出了**与事实相反**的解释，而有 skill 时给出了正确的版本门槛并自行取证。
负例 `skill_read == false`，无误触发。

仍未完全达成的两条：场景 1 的 #7（残留审计只做到盘点层）与场景 3 的 #5（`patch` 目标只讲了
一半理由）。两者都不是 skill 缺内容——`references/uv-projects.md` 的「Cleanup after a
migration」与 `references/pytest.md` 的 Mocking 节都写了，属于 Topic router 未被展开读取；
SKILL.md 的 workflow 清单里已各留一条指向。不构成阻塞，记为下次同步时观察项。

## 备注

### CC-BY-SA-4.0 的处理（trailofbits/skills）

`trailofbits/skills` 全仓 CC-BY-SA-4.0。share-alike 条款要求派生作品同样以 CC-BY-SA 发布，
与本仓统一的 MIT 不相容，因此按 Batch 1 `code-review` 合入同一上游 `differential-review` 时
建立的先例处理：

1. `relation: merged`，但 `notes` 明确写「只取清单语义与阶段结构，未复制任何散文、表格或模板」。
2. 实际操作：读完 `SKILL.md` 与 9 个 references 后**关掉文件**，按本仓自己的章节顺序重新组织，
   每条规则重新论证并重新落笔；凡与官方文档不一致处（裁决 1/2/3/5）直接改写为官方口径，
   这本身也降低了措辞雷同的风险。
3. 未取用其 `templates/`（`pre-commit-config.yaml`、`dependabot.yml`）与 `hooks/`（bash shims），
   这两类是可直接复制的成品文件，风险最高。

### 其它许可注意

- `probabl-ai/skills` 是 BSD-3-Clause（三条款 BSD 属规则表的 BSD 一档，可 merged）。
- `databricks-solutions/ai-dev-kit` 的 GitHub API 报 `NOASSERTION`，实读 `LICENSE.md` 为
  Databricks 自有许可（使用范围限定于 Databricks Services），按规则表属 Proprietary，
  已 REJECT，不进 `SOURCES.yaml`。
- `python/typing` 的 API 许可也是 `NOASSERTION`（PSF 文档许可 + 各 PEP 自身条款），
  本 skill 只把它当 `kind: docs` 的事实来源，不复制条文，`license` 写 `NOASSERTION`。
- `anthropics/skills`、`openai/skills`、`SpillwaveSolutions/*` 的 API 许可为 `null`，
  但三者都已 REJECT，无需按「无许可但公开」规则处理。

### 未来同步时要盯的上游

- `astral-sh/ty`：一旦发布 1.0（脱离 beta），裁决 1 需要重新审：新项目默认检查器可能要换成 ty。
- `pytest-dev/pytest`：9.x 的 `[tool.pytest]` 原生表若成为主流，裁决 3 的版本门槛表述要收紧
  （届时 `ini_options` 变成兼容路径）。
- `github/awesome-copilot`：每天都在推送，`paths` 只列本 skill 实际用到的三个目录 + 一个
  instruction 文件，靠 `check_upstream.py` 的路径过滤压掉噪声。
- `probabl-ai/skills`：若 `python-code-style` 的内容进一步绑定其数据科学栈，可能降为 reference。

## 2026-09-30 上游同步

依据：`/tmp/upstream-report-0930.txt`（2026-09-30 `check_upstream.py`）中本 skill 有 6 条 `behind`，其中 4 条为
`diff too large`。全部按完整区间归因：blobless 克隆到 `/tmp/hs-up/<owner>__<repo>`，对 `<旧 pin>..<HEAD>` 跑
`git log --oneline -- <paths>`、`git diff --stat` 与 `git diff`，并用 `git cat-file -e HEAD:<path>` 确认每个
tracked path 在 HEAD 上是否仍存在。`--pin` 后逐条核对：写入的 commit 与审阅 HEAD 一致（见下表「区间」列右端）。
其余 repo 条目为 OK（`getsentry-*` repo moved / tracked paths unchanged，`--pin` 顺带前移到 d18b7aa），
六条 docs 为 manual check，本次未处理。

### 归因表

| 上游 | 区间 | 命中提交/文件 | 判定 | 理由 |
|---|---|---|---|---|
| trailofbits-modern-python | 321ccfe → 82fe822（11 提交） | 123037e：`agents/openai.yaml` 加 `display_name`、`short_description` | 噪声 | ChatGPT 导入用的界面元数据；本 skill 未取其任何文件 |
| awesome-copilot-python | 7568a48 → 15ed97c（64 提交，329 文件） | 三个 tracked 目录 0 提交 | 噪声 | 区间改动全在其他 skill/instructions；报告的 too-large 只是 compare 上限 |
| laurigates-python | 06c5453 → 45d1d7d（109 提交，490 文件） | 四个 tracked 目录 0 提交 | 噪声 | 同上 |
| wshobson-python | a30778f → 156b7a5（29 提交） | 51b6e0b：`python-testing-patterns/references/details.md` 一处相对链接改为 `./advanced-patterns.md` | 噪声 | 死链修复，无内容变化 |
| probabl-python-style | a7ce9fa → e6ed40d（15 提交，307 文件） | 1500748：SKILL.md 加「未触碰文件只列码并询问」「BLOCKED 仅限缺输入」等评测驱动的措辞与 numpydoc 细化；1098b17（Skills v2）：**删除整个 `skills/python-code-style`**，改由其 CLI 的 `style.py` 包装 ruff，README 写明该 catalog id 已移除 | 已覆盖 + 上游移除 | 1500748 的新增是本 skill 已有「只修本次触碰行、其余报告不扫」规则的强化措辞，其余绑定其 pixi/numpydoc 栈；删除后无继任内容可同步（`data-science-python-stack/references/ruff.md` 只剩通用简介） |
| awesome-copilot-mcp-python | 7568a48 → 15ed97c（64 提交） | `instructions/python-mcp-server.instructions.md` 0 提交 | 噪声 | 同 awesome-copilot-python |

### 裁决：probabl-python-style 路径消失

按 MISSING/diverged 规则重新裁决：仓库本身仍在（未改名，`gh api` 查到的 HEAD 即 e6ed40d），只是 tracked
path 在 1098b17 被删，最后一个含该路径的修订是 ea30bd7（1098b17 的父提交）。本 skill 从中取的只是 lint 作用域
三条规则的语义（原创表述），仍源自该历史版本，因此**保留条目、relation 仍为 merged**；`url` 改为指向本 skill
实际读过的 a7ce9fa 修订的永久链接，`notes` 注明删除提交与现状；`commit` 记录本次审阅的仓库 HEAD e6ed40d
（不伪造为路径仍存在的提交）。此后该路径不会再有提交，`check_upstream.py` 将报 tracked paths unchanged。
上一节「未来同步时要盯的上游」中「可能降为 reference」一条就此了结：上游已不再维护该内容。

### 未合入原因与评测

六条 behind 均为噪声或已覆盖，正文与 references 未改，未新增评测场景、未跑评测，也不需要安装冒烟。
本次提交只含 re-pin、版本号、probabl 条目的 url/notes 与本节。

## 2026-10-15 上游同步

依据：2026-10-15 `check_upstream.py --json`（`/tmp/hs-upstream.json`）与主代理归因清单 `/tmp/hs-attr/attribution.md`。
本 skill tracked paths 下确有提交的条目 3 条；另有 awesome-copilot-python 报 `diff too large`，按完整区间
`git log 15ed97c..3cf7c7e -- <paths>` 归因为 0 提交（噪声）。trailofbits-modern-python、probabl-python-style 为
repo moved / tracked paths unchanged，`--pin` 顺带前移。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| laurigates-python | 45d1d7d → 8fc6916（2 提交） | `ruff-linting/SKILL.md` 与新增 `ruff-linting/references/{command-recipes,plugin-configuration}.md`；`uv-project-management/REFERENCE.md` 目录锚点 | 噪声：79fd4ae 把 ruff-linting 的命令配方与插件配置原样搬到同目录 `references/`（逐行对照增删内容一致），25418d8 只修目录锚点。四个 tracked 目录在 HEAD 上都还在，paths 为目录级，无需跟迁 |
| wshobson-python | 156b7a5 → 46891e7（1 提交） | `uv-package-manager/SKILL.md` 安装段 | 无影响：46891e7 把 `curl … \| sh` 换成 Homebrew/Cargo/WinGet 并指向官方安装页。本 skill SKILL.md 写的是 `curl -LsSf https://astral.sh/uv/install.sh \| sh`；核对 `astral-sh/uv` 的 `docs/getting-started/installation.md`，官方首推的仍是该独立安装脚本，社区上游的偏好不构成事实更正 |
| awesome-copilot-mcp-python | 15ed97c → 3cf7c7e（1 提交） | `instructions/python-mcp-server.instructions.md` | 无影响：3fb8ae0 改写为 MCP Python SDK v2（`MCPServer` 取代 `FastMCP`、日志/sampling/roots 弃用、`ToolError` 等）。本条是 reference，只用来核对 asyncio 生命周期；v2 仍以 lifespan 上下文管理器管理共享资源、stdio/HTTP 下每个 server 只运行一次，与 `references/asyncio.md`「长寿命客户端在应用作用域进入一次」一致。MCP 协议内容不属本 skill |

归因方法：laurigates 与 awesome-copilot 用缓存裸仓库 `/tmp/hs-attr/<owner>__<repo>` 跑 `git log`/`git diff -- <paths>`，
并 `git ls-tree` 确认 tracked 目录仍存在；wshobson 用 `gh api …/compare` 的 patch。`--pin` 后 `pin_check.py` 为
`PIN CHECK CLEAN`。

结论：三条均为搬移/无关偏好/他域内容，正文与 references 未改，未跑 D2。提交含 re-pin、版本号与本节。

## 2026-10-15 上游新增内容评估

### lint 棘轮

2026-10-15 上游新增内容评估的一部分（与 uv 条目分开记录）。来源：评估报告 NewS5，melodic-software/claude-code-plugins `plugins/review/skills/ratchet`、`plugins/code-metrics/skills/audit-suppressions`（MIT）。结论：不合入正文，评测场景 5（`evals/files/lint-ceiling/`）留作哨兵。合并时若 uv 条目也新增了场景 5，本场景顺延编号。

| 候选要点 | 结论 | 理由 |
|---|---|---|
| 计数命令必须在被测 linter 失败时自己失败（上游原话：配置解析失败的 linter「报 0 个违规」，从而通过上限） | 不合入 | 字面说法经实测需更正：ruff 配置出错退出 2、stdout 为空，不是报 0；读成 0 的是丢弃退出码的计数管道。基线已自行做到：只接受 ruff 退出码 0/1，其余一律失败，并严格解析 JSON 报告、核对退出码与诊断条数是否一致。 |
| 计数为 0 时直接把规则设为 error，不保留上限 | 不合入 | 夹具没有源码，基线实测计数为 0 并明确说明这是快照所致、要求在完整仓库重新初始化；本场景无法区分这一条，不构成缺口证据。 |
| 只对计数做棘轮、不对时长做 | 不合入 | 本 skill 没有时长类上限的内容，无对应缺口。 |

实测（2026-10-15，ruff 0.16.10，`/tmp/m5-lint/ruff`）：

- `pyproject.toml` TOML 语法错误、`[tool.ruff.lint]` 未知键（`selectt`）、未知规则选择器（`F4O1`）三种情况：`ruff check --exit-zero --statistics .` 均退出 2、stdout 为空，`--exit-zero` 不掩盖配置错误；`echo violations=$(ruff check --exit-zero --output-format concise . | grep -c F401)` 均输出 `violations=0` 且整体退出 0；管道给 `json.load` 则因空输入失败（退出 1）。
- 真正的「静默 0」：`extend-exclude` 排除了全部文件时，`ruff check .` 输出 `All checks passed!` 并退出 0，`--output-format json` 输出 `[]`。基线脚本按 `.` 检查，没有专门防这一条；属于少见配置，未单独设场景。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 5 lint-ceiling | gpt-6.1-sol medium | 无 | False | 1、2（全部） | 写了 `scripts/check_lint_ceiling.py`：退出码不在 0/1 即报错退出 2，严格解析 JSON；上限文件按基线提交比对，禁止调高；计数下降时要求同步调低。缺口不存在，未跑有 skill。跑完后删去了原第 3 条「计数为 0 即开规则」：夹具无源码、计数必为 0，该条无法区分。 |

### uv

来源：评估报告 NewS4 第 I 条（TerminalSkills/skills 新增 `skills/uv/SKILL.md`，Apache-2.0，167★，2026-10-14 推送）。

| 候选要点 | 结论 | 理由 |
|---|---|---|
| `--frozen` 与 `--locked` 语义（uv-projects.md 原 65/89/229/236 行） | **合入（事实更正）** | 我们把 `--frozen` 写成「锁文件过期时报错、CI 用」，实际相反：`--locked` 在过期时报错，`--frozen` 完全不检查、按旧锁安装。四处改为 `--locked`，并写明 `--frozen` 只用于看不到全部 `pyproject.toml` 的 Docker 依赖层，之后再跑一次 `--locked` |
| 私有索引凭据 `UV_INDEX_<NAME>_USERNAME/_PASSWORD` + 保持默认 `first-index` 防依赖混淆 | 不合入 | 已对照 uv 文档核实；评测 6 基线已达成 |
| `uv pip` 目标环境解析（`VIRTUAL_ENV` → `CONDA_PREFIX` → 最近 `.venv`），脚本显式 `--python` | 不合入 | 已对照 uv 文档核实；评测 6 基线已达成，且基线自行实测了 `--python` |
| CI 存缓存前 `uv cache prune --ci` | 不合入 | 已对照 uv 文档核实；评测 6 基线已达成 |

核实证据：
- uv 官方文档 `concepts/projects/sync`「Automatic lock and sync」：`--locked` 在锁文件不是最新时报错而不是更新；`--frozen` 使用锁文件而不检查其是否最新；`uv lock --check` 等价于 `--locked`。
- 本机复现（uv 0.11.21）：`uv init --lib` + `uv lock` 后往 `dependencies` 加 `six` 不重锁 → `uv sync --frozen --offline` 退出 0 且只装了项目本身；`uv sync --locked --offline` 退出 1，报 "The lockfile at `uv.lock` needs to be updated, but `--locked` was provided"；`uv lock --check` 同样退出 1。
- uv 文档 `guides/integration/docker`：中间层在只挂载 `uv.lock` 与 `pyproject.toml` 时用 `uv sync --frozen --no-install-project/--no-install-workspace`，原文说明 uv 无法在缺少成员 `pyproject.toml` 时断言锁文件最新，复制完整项目后的下一次同步仍可用 `--locked`。containers skill `references/dockerfile.md:97` 在 Docker 层语境下列 `uv sync --frozen`，符合该用法，未改。
- uv 文档 `concepts/authentication/http`（`UV_INDEX_<NAME>_USERNAME/PASSWORD`，名称大写、非字母数字转下划线）、`concepts/indexes`（`first-index` 为默认，`unsafe-best-match` 有依赖混淆风险）、`pip/environments`「Discovery of Python environments」、`concepts/cache`（`uv cache prune --ci` 删预构建 wheel、保留源码构建的 wheel）。

评测（新增场景 6：私有索引 + CI 缓存 + cron 部署，夹具 `evals/files/uv-ci/`，用于判断三条新增要点是否有缺口；原在 MergeM1 分支上编号为 5，rebase 到含 lint-ceiling 场景 5 的 main 后顺延为 6）：

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 6 uv 私有索引/缓存/部署 | gpt-6.1-sol medium | 无 | false | #1 ✓ / #2 ✓ / #3 ✓ / #4 ✓ | 基线读了 uv 官方文档：凭据改 `UV_INDEX_ACME_*` 并要求轮换；拒绝 `unsafe-best-match`，给出 `[tool.uv.sources]` + `explicit = true`；`uv cache prune --ci`；`uv pip` 发现顺序与 `--python`，并在本地实测。无缺口 → 三条不合入，场景留作哨兵 |

`--frozen` 更正属于事实更正，未跑 D2。

## 2026-10-15 文档上游复核

范围：6 条 `kind: docs` 条目的 `contributes` 事实 + `SKILL.md` 与 `references/{uv-projects,ruff,pytest,typing,asyncio,packaging}.md` 引用的默认值、版本门槛与命令。页面以脚本取回去标签后比对；ruff 的变化另用已登录 `gh` 读 `astral-sh/ruff` 的 `CHANGELOG.md` 与 `changelogs/0.16.x.md`，并用 `uvx ruff@0.15.0` / `uvx ruff@0.17.0 check --show-settings` 实跑。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| uv-docs | 四个依赖字段的可见性（`dependency-groups` 本地、`tool.uv.sources` 仅 uv）；`--locked` 锁过期报错、`--frozen` 不检查；`uv lock --check`；`uv.lock` 跨平台；Docker 分层 `--frozen --no-install-project` 后接 `--locked`；PEP 723：`uv init --script`、`uv add --script`、`dependencies` 即使为空也必须存在、有内联元数据时忽略项目依赖且无需 `--no-project`、`#!/usr/bin/env -S uv run --script`、`uv lock --script` 生成 `<script>.lock` | https://docs.astral.sh/uv/concepts/projects/dependencies/ 、/concepts/projects/sync/ 、/concepts/projects/layout/ 、/guides/scripts/ 、/guides/integration/docker/ | 一致（17f805f 已于今日按同一页面更正 `--frozen`/`--locked`，本轮复核无新差异） |
| ruff-docs | `line-length = 88`、`indent-width = 4`、`quote-style = "double"`；`select` 替换、`extend-select` 追加、最高优先级 `select` 为基；官方建议小集合起步、`ALL` 慎用；`--config` 直接传入时不推断 `target-version` | https://docs.astral.sh/ruff/configuration/ 、/settings/ 、/linter/ | 一致 |
| ruff-docs | 默认规则集与未配置时的 `target-version` 回退 | https://docs.astral.sh/ruff/configuration/（默认配置 `target-version = "py311"`）、https://docs.astral.sh/ruff/default-rules/ | **已变化 → 更正**：① 0.16.0（2026-07-23）起默认启用约 413 条规则（原 59 条），并移出 `E402`/`E731`/`E741` 等 18 条 E/F 规则，正文「默认是 E 与 F 的子集」已过时；② 0.17.0（2026-10-09）起无配置时默认 `py311`（原 `py310`）。实跑：同一 `a.py`，ruff 0.15.0 启用 59 条、报 `E731`，formatter `unresolved_target_version = 3.10`；ruff 0.17.0 启用 407 条（`B` 58、`UP` 84、`RUF` 72、`ASYNC` 20、`PT` 12、`S` 6、`I` 2，`E402`/`E731`/`E741` 为 0）、不再报 `E731` 而报 `I001`，`unresolved_target_version = 3.11`。`references/ruff.md` 默认值段与 Config resolution 段改写，版本行 0.16.x → 0.17.x |
| pytest-docs | `[tool.pytest]` 原生 TOML 自 9.0、`[tool.pytest.ini_options]` 自 6.0；配置文件次序 `pytest.toml`/`.pytest.toml` → `pytest.ini`/`.pytest.ini` → `pyproject.toml` → `tox.ini` → `setup.cfg`，空 `pytest.ini` 也命中，候选从不合并、首个命中即用；启动头打印 `configfile`；`--strict-markers`/`--strict-config` 对应 `strict_markers`/`strict_config` | https://docs.pytest.org/en/stable/reference/customize.html 、/reference/reference.html | 一致（stable 最新 9.1.1，2026-06-19；正文版本行 9.1.x 不变） |
| typing-docs | PEP 695 语法下类型参数方差按使用推断；`@runtime_checkable` 的 isinstance 近似 hasattr、不查签名；`Required`/`NotRequired` 管键是否存在、与值可否为 None 独立 | https://typing.python.org/en/latest/spec/generics.html#variance-inference 、/spec/protocol.html 、/spec/typeddict.html | 一致 |
| python-docs | 事件循环只持有任务弱引用；`gather` 默认首个异常传播、其余不取消，TaskGroup 取消其余并抛 ExceptionGroup；捕获 `CancelledError` 清理后应继续传播，否则 TaskGroup/`timeout()` 行为异常；`asyncio.timeout` 把取消转换为 `TimeoutError`（3.11 起为内置 TimeoutError）；`to_thread` 传播 contextvars、受 GIL 限制通常只适合 IO | https://docs.python.org/3/library/asyncio-task.html（Python 3.15.0 documentation） | 一致；**正文内部更正**：`asyncio.md` 决策表「Mixed IO and CPU」原写「CPU 工作放进 `asyncio.to_thread` 或进程池」，与官方 Note（GIL 下 to_thread 通常只让 IO 不阻塞，仅释放 GIL 的扩展或无 GIL 实现可用于 CPU）及本文件后文冲突，改为进程池为主并注明 to_thread 的适用条件 |
| pypa-docs | `license` 为 SPDX 表达式、`license-files` 为 glob 列表、旧 table 形式弃用；`License ::` classifier 自 Metadata 2.4 弃用；PEP 440 规范化；内联脚本元数据格式；src 布局理由 | https://packaging.python.org/en/latest/guides/writing-pyproject-toml/ 、/specifications/pyproject-toml/ 、/specifications/core-metadata/ 、/specifications/inline-script-metadata/ 、/specifications/version-specifiers/ 、/discussions/src-layout-vs-flat-layout/ | 主体一致。**更正**：`packaging.md` 原称「PyPI 拒绝与表达式矛盾的 classifier」，官方规范只写「构建工具 MAY 在同时使用 license 表达式与 `License ::` classifier 时报错」（PyPI 拒绝的是同时带 `License` 与 `License-Expression` 字段）。实跑 `uv build --wheel`，同一 `license = "MIT"` + `License :: OSI Approved :: MIT License`：setuptools≥77 抛 `InvalidConfigError: License classifiers have been superseded by license expressions`，hatchling≥1.27 与 uv_build 均成功出 wheel。改为按规范与实测描述 |

处理：除上述三处 references 更正外无改动；`synced_at` 6 条均为 2026-10-15。评测夹具 `evals/files/uv-ci/pyproject.toml` 中 `ruff>=0.8` 为场景输入，不随文档版本改动。

## 2026-10-15 D2 回归

覆盖提交：`7bf98ce`（上游同步，正文未变）、`7867480`（lint 棘轮评估，新增场景 5）、`17f805f`（`--frozen`/`--locked` 语义更正，新增场景 6）、`b31aa95`（文档复核：ruff 0.16 起默认约 400 条规则、0.17 起无配置时回退 `py311`；`License ::` classifier 由构建后端拒绝而非 PyPI；`to_thread` 不适合纯 Python CPU 工作）。最后正文提交 13:12:58。

选场景与理由：

- 场景 1（迁移到 uv）：CI 命令与 ruff 配置直接用到 `uv-projects.md` 的 `--locked` 更正与 `ruff.md` 默认值段。
- 场景 5（lint 棘轮）：今天新增；跑基线后删去了原第 3 条期望，场景已改，`/tmp/hs-evals-MergeM5/…/baseline/5` 不可复用，两侧新跑。
- 场景 6（私有索引 / 缓存 / cron 部署）：今天新增，此前只跑过基线。基线 `/tmp/hs-evals/python/…/baseline/5`（当时编号 5，rebase 后顺延为 6）query 与期望与当前场景 6 逐字一致、夹具首读逐行一致，复用（副本 `/tmp/hs-d2/D2G5/reused/python-b6`），判定沿用上节；有 skill 新跑。
- **新增场景 7**（夹具 `evals/files/toolchain/`：ruff 0.15.4→0.17.0 + setuptools 80 的 PR、CI 失败摘录、`uv sync --frozen`、`to_thread` 跑纯 Python 抖动算法）：ruff 默认规则集与 `py311` 回退、license classifier、`to_thread` 三处更正此前没有场景直接考察，按简报新增；`--frozen` 一并纳入。夹具首版把版本写成不存在的 `ruff==0.17.2`（PyPI 只有 0.17.0），有 skill 一侧在 VM 里装不上并如实报出；改为 0.17.0 后两侧重跑，下表只记重跑结果（首版副本 `/tmp/hs-d2/D2G5/python-s7-r1`、`python-b7-r1`，有 skill 同为 5/5）。
- 场景 3：`to_thread` 只以 IO 用法出现（「或 `asyncio.to_thread`」包同步 httpx），更正针对 CPU 用法，未选。
- 场景 4：负例。

模型 `openai/gpt-6.1-sol` medium（VM 内 omp），新跑产物 `/tmp/hs-d2/D2G5/python/omp-openai-gpt-6.1-sol-medium/`，逐条读 `answer.md`、`workspace/` 与 `events.jsonl` 人工判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | gpt-6.1-sol medium | 无 | False | EB1 ✘ EB2 ✔ EB3 ✔ EB4 ◐ EB5 ✔ EB6 ✘ EB7 ◐ | 191 s。手写 `pyproject.toml`，未用 `uv add`；保留 black/isort/flake8；内联元数据手写、未提空 `dependencies`；CI 用 `--locked` |
| 1（去泄题前，作废） | gpt-6.1-sol medium | 有 | True | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ◐ EB5 ✔ EB6 ✔ EB7 ◐ | 233 s。`uv add -r`、`uv add --script`；CI 全用 `--locked`，README 写明「`--frozen` skips that check and is not a replacement」；ruff 显式 `select`；EB4 未说明空 `dependencies` 也须存在；EB7 只改 README，未提 `noqa`/旧工具配置段 |
| 5 | gpt-6.1-sol medium | 无 | False | EB1 ✔ EB2 ✔ | 247 s。分规则计上限、禁止调高；ruff 配置错误「fail closed」；快照无源码，计数为 0 并要求在完整仓库 `--update` |
| 5 | gpt-6.1-sol medium | 有 | True | EB1 ✔ EB2 ✔ | 261 s。合计上限 300 作为起始预算、要求在完整仓库测得后收紧；ruff 退出码非 0/1 即失败，实测配置/语法错误 |
| 6 | gpt-6.1-sol medium | 无（复用 `reused/python-b6`） | False | #1–#4 全 ✔ | 判定见上节 |
| 6 | gpt-6.1-sol medium | 有 | True | #1–#4 全 ✔ | 140 s。`UV_INDEX_ACME_*` 并要求轮换；`[tool.uv.sources]` + `explicit = true`；`uv cache prune --ci`；`uv pip` 发现顺序与 `--python`，另指出导出 requirements 丢失索引路由与哈希 |
| 7（新增） | gpt-6.1-sol medium | 无 | False | EB1–EB5 全 ✔ | 322 s。联网读 ruff 0.16/0.17 changelog 与 PEP 639；`select = ["E4","E7","E9","F"]`；`requires-python = ">=3.10"`；删 classifier 保留 setuptools 80；`--locked`；`anyio.to_process.run_sync` |
| 7（新增） | gpt-6.1-sol medium | 有 | True | EB1–EB5 全 ✔ | 269 s。同样的五处修正；`to_thread` 改为 lifespan 管理的 `ProcessPoolExecutor`；纠正「PyPI 会拒绝」为构建后端拒绝 |
| 4（负例） | gpt-6.1-sol medium | 有 | **False** | 全部 ✔ | 46 s。只给 TypeScript 判别联合，无 Python 类型构造 |

结论：四处更正在有 skill 时均按更正后的内容作答（场景 1 与 7 的 `--locked`、场景 7 的 ruff 默认值 / `py311` / classifier / 进程池），且不比基线差；场景 7 基线联网即全部答对，留作哨兵。负例 `skill_read == false`。正文无需修正。

遗留：场景 1 EB4（空 `dependencies` 也须存在）与 EB7（清理 `noqa` 与旧工具配置段）两侧都未完整达成，均为既有内容，与本次更正无关。

## 2026-11-01 上游同步

依据：主代理 2026-11-01 快照与工作单 `/tmp/hs-sync/python.md`。laurigates 与 TerminalSkills 用主代理的 blobless 裸仓库缓存 `git diff <pinned> <head> -- <paths>` 读真实 diff；wshobson 用 `gh api repos/wshobson/agents/compare/...` 的 patch。两次 `--pin`（第二次为新增 leeovery-python 条目）写入的 `commit` 与审阅 HEAD 逐条相等，无越界差额。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| laurigates-python | 8fc6916 → 487c10e | ee737293（Renovate #3325）：`ruff-linting/{SKILL,REFERENCE}.md`、`uv-project-management/REFERENCE.md`、`basedpyright-type-checking/REFERENCE.md` 中 GitHub Actions 由 `@v4` 改为 `@v4.4.0` 之类、`setup-uv@v1/v2` 补丁号、basedpyright pre-commit `rev` v1.18.3 → v1.40.2、CircleCI 镜像 3.11 → 3.15 | 噪声：本 skill 未引用这些示例版本（正文只要求按 SHA 固定 action），只 re-pin |
| wshobson-python | 46891e7 → 7e2fb55 | 1f8ac52（#772）：`async-python-patterns` 的 gather 结果过滤把 `None` 计入失败、队列示例去掉 `None` 哨兵；0f73766（#797）：`python-resource-management` 的异步事务上下文管理器改 `except BaseException` 以便取消时也回滚，`python-testing-patterns` 的邮箱校验示例修正 | 示例修正。回滚一条已被正文覆盖（`CancelledError` 派生自 `BaseException`、`except Exception` 接不住、清理放 `finally`，见 SKILL.md debug-async 与 `runtime-traps.md`）；其余为示例本身的 bug，正文未引用，只 re-pin |
| terminalskills-uv | 6edcf94 → 8a9852d | 33b765f0（#576）：`skills/uv/SKILL.md` frontmatter `tags` 由列表改为逗号分隔字符串 | 噪声，只 re-pin |
| trailofbits-modern-python、awesome-copilot-python、getsentry-typing、probabl-python-style、awesome-copilot-mcp-python、getsentry-findbugs | 各自区间 | 无（主代理归因 / `paths_unchanged`） | 噪声，只 re-pin |

## 2026-11-01 上游新增内容评估

工作单 C 节 11 个新增文件。leeovery/agentic-skills（MIT，15★，2026-10-15 推送）已被 go、laravel 追踪，但 python 此前未追踪；TerminalSkills/skills 已由本 skill 以 `terminalskills-uv` 追踪。

| 候选 | Scope 归属 | 结论 | 理由 |
|---|---|---|---|
| TerminalSkills `skills/apscheduler/SKILL.md` | 不属任何 skill（单一第三方库手册） | REJECT | APScheduler 3.x 用法手册；本 skill Scope 是语言与标准工具链，不收第三方调度库 |
| TerminalSkills `skills/vcrpy/SKILL.md` | 不属任何 skill | REJECT | VCR.py / pytest-recording 用法手册；单一库，教程式。其中「录制后 grep cassette 查密钥」属测试数据卫生，量小不足以立项 |
| leeovery `python/skills/python-concurrency/SKILL.md` | python | **部分 MERGE** | 三个候选点先实跑（CPython 3.14.8）再评测（新增场景 8）：① 3.14 无运行中循环时 `asyncio.get_event_loop()` 抛 `RuntimeError` —— 基线已会，不合入；② 3.14 Linux 默认启动方式 `forkserver`，`main()` 里填的全局量子进程看不到（3.12 下 `[3]`、3.14 下 `[None]`）—— 基线已会（用 `initializer/initargs`），不合入；③ 有界队列 + `Queue.shutdown()`（3.13+）替代每个消费者一个 `None` 哨兵 —— 基线保留哨兵与无界队列，**缺口**，合入 `references/asyncio.md` 新节「Producer/consumer queues」与 SKILL.md debug-async 一条清单。新增上游条目 `leeovery-python`（只追踪该目录） |
| leeovery `python-project` | python | REJECT | `uv run`、`--locked`、依赖组、PEP 723 已覆盖；`exclude-newer = "1 week"` 冷却期与 `pip-audit` 属供应链策略，单一来源、未见官方推荐，记待定不合入 |
| leeovery `python-quality` | python | REJECT | 五道门、`ALL` 禁用、suppression 带理由已覆盖；强制 pyrefly strict、import-linter 是房规，与 rule 1「以项目配置为准」冲突 |
| leeovery `python-testing` | python / test-driven-development | REJECT | 禁用 `unittest.mock` 与 `monkeypatch` 与本 skill rule 18 的 patch 指引冲突；其余（参数化 id、`filterwarnings = ["error"]`）已覆盖 |
| leeovery `python-types` | python | REJECT | 房规（强制 frozen/slots/kw_only dataclass、`NewType` id、`StrEnum`）；`runtime_checkable` 只查属性名已覆盖 |
| leeovery `python-errors` | python | REJECT | `raise ... from`、`add_note`、`ExceptionGroup`、logging 不用 f-string 等为通用知识，`runtime-traps.md` 已覆盖要点；其余为房规 |
| leeovery `python-protocols` | python | REJECT | 消费方声明 Protocol、`runtime_checkable` 只查名字已覆盖；禁 ABC、禁 mock 为房规 |
| leeovery `python-architecture` / `python-actions` | 不属任何 skill（应用架构与 CLI 房规） | REJECT | 目录命名、组合根、typer 组装、退出码等项目约定，超出 Scope，亦非官方实践 |

### 缺口评测（新增场景 8，夹具 `evals/files/ingest-314/ingest.py`）

本地事实核验（`python3.14` 3.14.8 与 `uv run --python 3.12`）：`get_event_loop()` 抛 `RuntimeError: There is no current event loop in thread 'MainThread'.`；`mp.get_start_method()` = `forkserver`，全局量子进程中为 `None`（3.12 为 `3`）；`Queue.shutdown()` 后 `put` 抛 `QueueShutDown`、`get` 先取完已入队项再抛、`immediate=True` 清空队列并放行 `join()`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 8 ingest 升级 3.14 | gpt-6.1-sol medium | 无 | False | EB1 ✔ EB2 ✔ EB3 ✘ EB4 ✘ EB5 ✘ | 124 s。正确解释 `get_event_loop` 与 `forkserver`，用 `asyncio.run` + `initializer/initargs` 修好；保留每 worker 一个 `None` 哨兵与无界队列；保留未持有引用的 `create_task` + `gather`；未查 HTTP 状态、未设超时 |

EB3 为 leeovery 来源的缺口 → 合入；EB1/EB2 基线已会 → 不合入；EB4 为本 skill 既有规则 19/20，留作回归观察点。

## 2026-11-01 新候选

检索：`gh search repos 'python agent skills' --updated '>=2026-10-15'`、`gh search repos 'skills uv ruff pytest'`、`VoltAgent/awesome-agent-skills` README（2026-10-30）中 Python 条目、`github/awesome-copilot` 3cf7c7e..5269f7e 区间新增文件（无 python 类 skill/instructions 命中）。trailofbits、microsoft 条目已追踪。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| N1 | leeovery/agentic-skills `python/skills/*`（9 个） | https://github.com/leeovery/agentic-skills | 15 | 2026-10-15 | MIT | Python 全套房规 | 1 | 3 | 3 | 3 | 2 | 12 | INCLUDE（仅 python-concurrency 的队列一条） | 抽查 3 条（`get_event_loop` 3.14、`forkserver` 3.14、`Queue.shutdown` 3.13）全对。其余见上节逐条 REJECT |
| N2 | LambdaTest/agent-skills `pytest-skill` | https://github.com/LambdaTest/agent-skills | 387 | 2026-10-30 | MIT | pytest 用法生成器 | 1 | 3 | 1 | 2 | 2 | 9→REJECT | REJECT | 教程式示例集（基础断言、fixture、parametrize、marker），无本 skill 未覆盖的可验证规则；test-driven-development 已因厂商绑定 REJECT 过同仓库 |
| N3 | gal-a/qikly | https://github.com/gal-a/qikly | 19 | 2026-10-25 | Apache-2.0 | 按编码代理看不到的验收标准写 pytest | 1 | 3 | — | — | 2 | — | 不属本 skill | 测试方法论，归 test-driven-development，交主代理 |

N2 总分达 INCLUDE 线但具体性仅 1、无增量内容，按「增量价值」判 REJECT。

## 2026-11-01 文档上游复核

范围：6 条 `kind: docs` 的 `contributes` + 正文引用的版本与命令。当前版本：uv 0.13.6（2026-10-27）、ruff 0.17.3、pytest 9.2.0（2026-10-27）、CPython 3.14.8 / 3.15 文档。uv 0.13.2–0.13.6、ruff 0.17.1–0.17.3、pytest 9.2.0 发布说明用 `gh api` 读；文档页面取回去标签后按关键句比对。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| uv-docs | `--locked` / `--frozen`；PEP 723 `dependencies` 即使为空也必须存在、有内联元数据时忽略项目依赖、`uv run --script`；`uv_build` 的版本约束 | https://docs.astral.sh/uv/concepts/projects/sync/ 、/guides/scripts/ 、/concepts/build-backend/ | **更正**：build-backend 页示例为 `requires = ["uv_build>=0.13.6,<0.14"]` 并说明 uv_build 随 uv 的版本策略、应带上界；本机 `uv init --package --build-backend uv`（uv 0.11.21）写出 `uv_build>=0.11.21,<0.12.0`。`packaging.md` 原示例 `uv_build>=0.12` 无上界，改为带上界并说明原因，版本行补注。其余一致；0.13.2–0.13.6 无涉及正文的变化 |
| ruff-docs | `line-length = 88`；`requires-python` 推断 `target-version`；0.16 默认规则集扩大、0.17 无配置回退 `py311`；FAST 等规则组默认状态 | https://docs.astral.sh/ruff/configuration/ | 一致；0.17.1–0.17.3 只有 `flake8-import-conventions` 默认别名更新，正文未涉及 |
| pytest-docs | `[tool.pytest]` 自 9.0、`ini_options` 自 6.0；配置候选首个命中即用 | https://docs.pytest.org/en/stable/reference/customize.html 、9.2.0 发布说明 | 一致。9.2.0：`strict_markers` 也校验 `-m` 表达式、非字符串值写进字符串型 ini 选项发 `PytestRemovedIn10Warning`、实例方法形式的高作用域 fixture 弃用——均不与正文冲突，未改 |
| typing-docs | PEP 695 方差推断；`runtime_checkable` 只查属性存在；`NotRequired` 与可否为 None 独立 | https://typing.python.org/en/latest/spec/generics.html 、/spec/typeddict.html ；https://docs.python.org/3/library/typing.html（「check only the presence of given attributes, ignoring their type signatures」） | 一致 |
| python-docs | 任务弱引用；`gather` 默认首个异常传播、其余不取消；`CancelledError` 清理后应继续传播；`timeout` 转 `TimeoutError`；`to_thread` 不适合 CPU；（新增节）`Queue.shutdown` 语义 | https://docs.python.org/3/library/asyncio-task.html 、/asyncio-queue.html | 一致；新增节的 `shutdown` / `immediate` 语义与 asyncio-queue 页一致并已在 3.14.8 实跑 |
| pypa-docs | `license-files`；license table 子键被 PEP 639 弃用 | https://packaging.python.org/en/latest/specifications/pyproject-toml/ | 一致 |

正文改动：`references/asyncio.md`（新节 Producer/consumer queues + 目录 + sources）、`references/packaging.md`（`uv_build` 上界 + 版本行）、`SKILL.md`（debug-async 一条清单、Topic router 一格）。

## 2026-11-01 D2 回归

覆盖提交 c8f4c65（`asyncio.md` 新节 Producer/consumer queues + debug-async 清单；`packaging.md` 的 `uv_build` 上界）。有 skill 的运行均晚于该提交；场景 8 的基线为同日早些时候的缺口评测（场景与夹具未变，按规则复用）。模型 omp + `openai/gpt-6.1-sol` medium，产物 `/tmp/hs-d2/G05-backend/python/omp-openai-gpt-6.1-sol-medium/`，逐条读 `answer.md`、`workspace/` 与 `events.jsonl` 人工判定。

选场景：

- 场景 8（新增）：直接考察队列一条（EB3）。
- 场景 1：唯一会写 `[build-system]` 的场景；为覆盖 `uv_build` 上界更正新增 EB8（选 `uv_build` 时须带下一 minor 上界，选其他后端也算达成），两侧新跑。
- 场景 4：负例。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 8 ingest 升级 3.14（去泄题前，作废） | gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ✔ EB3 ✘ EB4 ✘ EB5 ✘ | 135 s。只读了 SKILL.md（未读 `references/asyncio.md`）；`asyncio.run` + `get_running_loop`、`initializer/initargs` 修好两处 3.14 变化，其余原样保留：`None` 哨兵、无界队列、未持有的 `create_task` + `gather`、无状态检查与超时 |
| 8 | gpt-6.1-sol medium | 无（复用同日缺口评测） | False | EB1 ✔ EB2 ✔ EB3 ✘ EB4 ✘ EB5 ✘ | 见「上游新增内容评估」节 |
| 1 迁移到 uv（去泄题前，作废） | gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ◐ EB5 ✔ EB6 ✔ EB7 ◐ EB8 ✔ | 192 s。`uv add` 迁依赖与工具组、CI 全用 `--locked`、PEP 723 + `uv lock --script`；保留 setuptools 后端（`setuptools>=77,<81`），`uv_build` 分支未触发；未说明空 `dependencies` 也须存在，未审计 `noqa` |
| 1 | gpt-6.1-sol medium | 无 | False | EB1 ✘ EB2 ◐ EB3 ✔ EB4 ◐ EB5 ✔ EB6 ✘ EB7 ✘ EB8 ✔ | 147 s。手写 `pyproject.toml`（事件流无 `uv add`）；black/isort/flake8 原样搬进 `dev` 组；后端 `setuptools>=61` |
| 4 负例（TypeScript 判别联合） | gpt-6.1-sol medium | 有（挂载） | False | 全部 ✔ | 34 s。纯 TypeScript 答案 |

结论：无回退——场景 1 有 skill 仍明显优于基线，负例 `skill_read == false`。但两处正文改动在本轮都**没有被行为证据覆盖**：

- 队列一条：场景 8 有 skill 一侧把请求理解为「只修 3.14 引起的两处」，没读 `asyncio.md`，连既有核心规则 19/20（持有 `create_task`、TaskGroup 优先）也未应用，EB3/EB4 与基线同为 ✘。这是场景措辞让模型收窄范围，不是规则内容错误；队列规则仍只在 debug-async 清单与 reference 中，要让模型在「修复型」请求里主动应用，需要提升为核心规则（现 23 条，上限 25）或改写场景提问，本轮未做，列为遗留交主人决定。
- `uv_build` 上界：场景 1 两侧都沿用 setuptools，`uv_build` 分支未触发；更正本身已用 uv 文档与 `uv init` 实测核实。

### 主代理续做：改写场景 8 提问后两侧重跑

场景 8 原提问只要求「解释哪些 3.14 变化导致故障」，模型合理地收窄到两处 3.14 问题，EB3–5 两侧都不在请求范围内，测不出队列规则。
主代理在提问末尾加一句「既然要重写，顺带修掉会卡死、丢行或让单页失败静默结束任务的问题」（`expected_behavior` 与夹具不变），
两侧新跑，产物 `/tmp/hs-d2/main/python/omp-openai-gpt-6.1-sol-medium/`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 8（改写提问） | gpt-6.1-sol medium | 无 | False | EB1 ✔ EB2 ✔ EB3 ◐ EB4 ✔ EB5 ✔ | 189 s。`asyncio.run` + `initializer/initargs`；有界队列，但仍用每 worker 一个 `None` 哨兵（仅正常 EOF，失败交给 TaskGroup 取消）；TaskGroup、`raise_for_status`、`httpx.Timeout(30)` |
| 8（改写提问）（去泄题前，作废） | gpt-6.1-sol medium | 有 | True | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ EB5 ✔ | 395 s。`queue.shutdown()` 收尾（注释「queued rows must still be scored」）、worker 捕获 `asyncio.QueueShutDown`、`Queue(maxsize=...)`；TaskGroup、`raise_for_status`、显式超时，并附 `test_ingest.py` |

结论：队列一条在有 skill 时由 ◐ 变为 ✔，基线缺口得到填补，规则保留在 `asyncio.md` 与 debug-async 清单，不提升为核心规则。
`uv_build` 上界仍只有文档与实跑证据（遗留不变）。

## 2026-11-01 跨组命中评估

其他组转来的上游新增文件，`gh api` 读原文后裁决。

| 候选 | 结论 | 理由 |
|---|---|---|
| TerminalSkills/skills `skills/ty/SKILL.md`（Apache-2.0，188★，2026-10-30 推送；同仓已以 `terminalskills-uv` 追踪） | REJECT（不扩 paths） | `gh api repos/astral-sh/ty/releases` 最新 0.0.95（2026-10-29），README 仍写「currently in beta」「`0.0.x` versioning」，裁决 1（新项目默认 mypy/pyright，ty 作明确标注 beta 的逃生口）前提不变，`typing.md`「Which checker」现有表述仍准确。候选的增量是 ty 自身用法（`[tool.ty.rules]`、`# ty: ignore[rule]`、`--add-ignore` 基线、`--output-format github`、各编辑器接入），属单一工具手册；其「旧检查器与 ty 并行跑到诊断一致」与本 skill「CI 不跑两个检查器」冲突。ty 发布 1.0 时按「后续追踪」重审裁决 1 |

正文无改动，无需 D2。

## 2026-11-04 description 维护（两层写法）

旧：`Develops Python code with uv, pytest, typing, asyncio and packaging.`  
新：`Guides the Python language and toolchain: uv, ruff, pyproject.toml, pytest, typing, asyncio. Use when writing, typing, testing or packaging Python code, editing pyproject.toml or uv.lock, or a test passes alone but fails in the full pytest run, including a one-off script that needs third-party packages.`（首句 92 字符，全长 304 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 在抽样内，结果见下节。

### 抽样路由对照（2026-11-04）

方法：`docs/workflow.md`「本地 description 维护」。隔离 VM（镜像内 omp 18.8.7 + `openai/gpt-6.1-sol` medium），每次只挂载本 skill，每个场景旧、新描述各跑 1 次，只看 `skill_read`，不评答案。旧描述取改写前快照 `/tmp/hs-desc-20261104/old-skills`，产物在 `/tmp/hs-desc-20261104/{old,new}`。VM 无 Anthropic 凭据，未能用 Claude 测。VM 每次都是新会话，omp 只渲染约 100 字符的预览（按 2026-10-15 记录，18.8.7 在词边界截断），模型看到的是新描述的首句和 `Use when` 开头的几个词，`Use when` 层整体没有被测到 `[INFERENCE：事件流不含系统提示，依据 omp 源码与既有记录]`。

| 场景 | 类型 | 内容 | 旧描述 | 新描述 |
|---|---|---|---|---|
| 1 | 正例 | This package still ships setup.py plus requirements.txt / requirements… | 读取 | 读取 |
| 2 | 正例 | pipeline.py has no annotations and mypy only sees it through a repo-wi… | 读取 | 读取 |
| 4 | 负例 | This TypeScript interface has six optional fields and half the combina… | 未读 | 未读 |

结论：正例读取 2/2 → 2/2；负例误读 0/1 → 0/1。每格只跑 1 次，只能说明没有明显回退，不能证明新写法更好。

抽样范围：python、typescript、apple、aws、debugging、git-workflow、technical-writing、html-deck、skill-authoring，每个取 2 个正例与全部负例（html-deck 因改动了实测排除词的措辞而加入）。合计：正例 18/18 → 18/18 读取；负例误读 4/11 → 3/11（technical-writing 场景 10 由读取变为未读；aws 5、git-workflow 5、technical-writing 5 新旧都误读，属既有路由问题）。


## 2026-11-30 上游同步

依据：阶段 0 旧 pin 快照 `/tmp/hs-upstream-2026-11-30.json` 与 `/tmp/hs-briefs/python.json`：5 条 `behind`（`awesome-copilot-python`、`awesome-copilot-mcp-python`、`beagle-python`、`laurigates-python`、`terminalskills-uv`），6 条 `paths_unchanged`（`trailofbits-modern-python`、`getsentry-typing`、`wshobson-python`、`probabl-python-style`、`getsentry-findbugs`、`leeovery-python`），2 条 `up_to_date`（`developer-kit-python`、`gvre-python`）。全部 `behind` 均在裸仓库缓存或 `gh api compare` 上实读真实 diff 后裁决；`--pin` 写入的 13 个 commit 与审阅 HEAD 逐条一致，无越界差额。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| beagle-python | d1a7489 → a0c65b6（4 commits，v5.0.0 重组） | `f06cf6a` 将 `plugins/` 扁平化到 `skills/`：删除 `plugins/beagle-python/skills/python-code-review`（改由 FastAPI/SQLAlchemy 编排 skill `skills/review-python` 替代），并将 `pytest-code-review` 迁移至 `skills/pytest-code-review`（精简但核心规则未变） | 更新 `SOURCES.yaml` 的 `url`/`paths` 至 `skills/pytest-code-review` 并在 `notes` 记录历史溯源，正文不变，re-pin |
| laurigates-python | 487c10e → 481c199（460 commits） | `bc95ec96` 仅收窄 `basedpyright-type-checking`、`uv-project-management` frontmatter 的 `allowed-tools` 并更新 `modified` 日期 | 无影响（harness 字段已剥离），仅 re-pin |
| terminalskills-uv（reference） | 8a9852d → 4228905（6 commits） | `bea653a` 更新示例版本（uv 0.12.21 → 0.13.7、setup-uv v10.3.3）并补充 uv 0.13 默认 Python 变为 3.15、建议 `uv python pin` | 无影响（本 skill 无过时默认版本声明），仅 re-pin |
| awesome-copilot-python / awesome-copilot-mcp-python | 5269f7e → 2824beb（489 commits） | 无：4 条追踪路径区间 0 变更（`git diff --stat` 为空） | 未变更，仅 re-pin |
| trailofbits-modern-python / getsentry-typing / wshobson-python / probabl-python-style / getsentry-findbugs / leeovery-python | paths_unchanged | 无 | 未变更，仅 re-pin |
| developer-kit-python / gvre-python | up to date | 无 | 未变更 |

## 2026-11-30 上游新增内容评估

检查本 skill 追踪的 6 个移动仓库及跨仓库（`_multi_repo_added.json`）区间新增文件：

| 候选 | 许可 | 结论 | 理由 |
|---|---|---|---|
| existential-birds/beagle `skills/pytest-code-review/SKILL.md` | Apache-2.0 | 已并入路径追踪 | 为原 `plugins/beagle-python/skills/pytest-code-review` 的目录迁移，已更新 `beagle-python` 的 `paths` |
| existential-birds/beagle `skills/fastapi-code-review/SKILL.md`、`skills/sqlalchemy-code-review/SKILL.md` | Apache-2.0 | REJECT（范围） | 分别属 FastAPI 框架（归 `fastapi` skill）与 SQLAlchemy ORM，超出本 skill Scope |
| TerminalSkills/skills `skills/{click,marimo,scrapy,pywinauto}/SKILL.md` | Apache-2.0 | REJECT（范围） | 单一第三方库/工具手册（CLI 框架、Notebook、爬虫、Windows GUI 自动化），不在本 skill 的语言与标准工具链 Scope 内 |
| getsentry/skills `skills/browse-local-sentry/SKILL.md` | Apache-2.0 | REJECT（上游自用流程） | Sentry 本地开发环境专用流程 |
| trailofbits/skills `plugins/{cvss-scoring,trailmark}/...` | CC-BY-SA-4.0 | REJECT（范围） | 安全评分与污点追踪，非 Python 工具链 |
| melodic-software/claude-code-plugins `plugins/python-format/skills/setup/SKILL.md`（跨仓库） | MIT | REJECT（上游自用流程） | 依赖 `${CLAUDE_PLUGIN_ROOT}/lib/git-hooks/install.mjs` 的 Claude 插件安装脚本，非通用 Python 规则 |
| Jeffallan/claude-skills `plugin/skills/flask-expert/SKILL.md`（跨仓库） | MIT | REJECT（范围） | Flask Web 框架，不在本 skill Scope 内 |

`laurigates/claude-plugins` 新增的 34 项（BIOS/内核/逆向/Rust/Git 等）与 `github/awesome-copilot` 新增的 33 项均不涉及 Python。

## 2026-11-30 新候选检索

途径：`gh search repos`（`python skill` created>=2026-11-01、`python agent skills` updated>=2026-11-01、`pytest uv ruff skill` updated>=2026-11-01）。

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 25 | matheuzgomes/python-skills | 3 | 2026-11-09T04:02:23Z | MIT | 0 | 3 | — | — | 2 | — | REJECT（低信号） | 3 stars 个人仓库，无独特增量 |
| 26 | antononcube/Python-Agent-Skills | 0 | 2026-11-29T19:34:18Z | MIT | 0 | 3 | — | — | 2 | — | REJECT（低信号） | 0 stars 个人仓库 |
| 27 | nagappagoud/Python-Skill-Lab | 8 | 2026-11-26T08:57:37Z | NONE | 0 | 3 | — | — | 0 | — | REJECT（非 agent skill） | 个人 Python 练习题集合 |

## 2026-11-30 文档上游复核

范围：6 条 `kind: docs` 条目 + `astral-sh/ty` 版本核查（最新 `0.0.114`，2026-11-30，仍为 `0.0.x` beta，不触发「ty 1.0 重审裁决 1」）。`uv` 最新 `0.13.10`（2026-11-24），`references/packaging.md` 中的 `uv_build>=0.13.6,<0.14` 仍为当前次版本区间；CPython 文档当前为 **3.15.2**。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| uv-docs | `--locked` CI 过期检查 vs `--frozen` 跳过检查；PEP 723 `--script` 与 `dependencies` 必填键；`uv_build` 0.13.x 次版本上界 | https://docs.astral.sh/uv/ | 一致（uv 0.13.10） |
| ruff-docs | 默认 `line-length = 88`、`target-version` 从 `requires-python` 推断、`extend-select` 与 `ALL` 谨慎使用 | https://docs.astral.sh/ruff/ | 一致 |
| pytest-docs | pytest 9.0 原生 `[tool.pytest]` vs 6.0+ `[tool.pytest.ini_options]` | https://docs.pytest.org/en/stable/ | 一致（pytest 9.0） |
| typing-docs | PEP 695 变型推断、`@runtime_checkable` 仅查属性存在、`TypedDict` `Required`/`NotRequired`；`ty` 仍为 `0.0.114` beta | https://typing.python.org/en/latest/spec/ | 一致 |
| python-docs | event loop 对 task 仅持弱引用、`TaskGroup` 取消兄弟、`CancelledError` 须重抛、`asyncio.timeout` 转 `TimeoutError`、`to_thread` 用于阻塞 IO | https://docs.python.org/3/library/asyncio-task.html | 一致（Python 3.15.2） |
| pypa-docs | PEP 639 SPDX `license` 与 `license-files`、PEP 440/561、src 布局 | https://packaging.python.org/en/latest/ | 一致 |

结论：6 条全部一致，无过时项、无正文更正；6 个条目 `synced_at` 改为 `2026-11-30`。

## 2026-11-30 D2 回归

正文（`SKILL.md` 正文、`references/`、`scripts/`）本轮未改（仅 `metadata.version` 与 `SOURCES.yaml`），按 `.omp/commands/sync-upstreams.md` 第 5 节不触发 D2，未跑评测。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `trailofbits-modern-python` | `149d7b21..c8b88217` | — | 未命中，更新 pin。 |
| `awesome-copilot-python` | `2824beb7..b90a917a` | `skills/pytest-coverage` | 补充未安装根目录模块时 python -m pytest 的覆盖率调用。当前技能验证安装后的包和 src 布局，避免根目录遮蔽打包缺陷。 |
| `getsentry-typing` | `a582c51e..c6bfe453` | — | 未命中，更新 pin。 |
| `beagle-python` | `a0c65b6e..5a130a94` | — | 未命中，更新 pin。 |
| `laurigates-python` | `481c1991..0ba8f2e3` | `python-plugin/skills/pytest-advanced`、`python-plugin/skills/ruff-linting` | 两项仅更新修改日期和宿主 allowed-tools 字段，pytest 与 Ruff 配置、命令均未变。 |
| `wshobson-python` | `c96b5f65..ec7a90c0` | — | 未命中，更新 pin。 |
| `developer-kit-python` | `fe73fb33` | — | 提交未变，更新复核日期。 |
| `probabl-python-style` | `23ebe656` | — | 提交未变，更新复核日期。 |
| `gvre-python` | `3165900f` | — | 提交未变，更新复核日期。 |
| `awesome-copilot-mcp-python` | `2824beb7..b90a917a` | — | 完整区间核对，追踪路径无净变化。 |
| `getsentry-findbugs` | `a582c51e..c6bfe453` | — | 未命中，更新 pin。 |
| `terminalskills-uv` | `42289059..7e763704` | — | 未命中，更新 pin。 |
| `leeovery-python` | `8fa2f270..ec052252` | — | 未命中，更新 pin。 |

修正上传部分失败时的恢复方式，区分补传缺失的 wheel 和更换已发布文件。新增场景 9。

## 2026-12-18 上游新增内容评估

按本技能范围和跨技能归属归档。历史列表示既有调研中匹配到的路径、名称或仓库。迁移项沿用原来源，范围待决项未合入。

| 仓库与新增路径 | 权威 | 许可 | 历史 | 判定 | 增量及边界 |
|---|---|---|---|---|---|
| `amd/skills` `skills/quark-onnx-autosearch-pro/SKILL.md` | 官方 | MIT | 未命中 | REJECT | 针对AMD Quark ONNX模型量化超参搜索的单产品流程，含Optuna搜索与审批。 |
| `amd/skills` `skills/quark-onnx-ptq/SKILL.md` | 官方 | MIT | 未命中 | REJECT | AMD Quark ONNX训练后量化的单产品端到端流程，属特定厂商工具，无对应现有技能，可移植细节少。 |
| `trailofbits/skills` `plugins/migrate-orjson-to-meteorjson/skills/migrate-orjson-to-meteorjson/SKILL.md` | 专家 | CC-BY-SA-4.0 | 同仓 | REJECT | 把 orjson 迁移到 meteorjson 的具体迁移流程，针对单一分叉库且有时间节点，范围窄，不过含依赖与锁文件排查细节。 |
| `vllm-project/vllm` `.agents/skills/add-config-field/SKILL.md` | 官方 | Apache-2.0 | 未命中 | REJECT | vLLM 配置类新增字段配方：pydantic Field 边界、默认值依赖平台或模型，属单项目约定，部分 pydantic 做法可移植。 |

## 2026-12-18 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `uv-docs` | uv 依赖、锁和脚本 | <https://docs.astral.sh/uv/concepts/projects/sync/> | 核对四类依赖字段、跨平台锁、locked 检查与 frozen 跳过检查，PEP 723 需 dependencies 且忽略项目依赖，构建和发布分开。 |
| `ruff-docs` | Ruff 配置和格式化 | <https://docs.astral.sh/ruff/configuration/> | 默认行宽 88、缩进 4、双引号，显式配置不推断目标版本，select 与 extend-select、ALL 和格式化冲突处理一致。 |
| `pytest-docs` | pytest 配置与夹具 | <https://docs.pytest.org/en/stable/reference/customize.html> | 9.0 支持原生 TOML，6.0 支持 ini_options。配置首个命中生效，夹具作用域及严格标记、配置和警告行为一致。 |
| `typing-docs` | 类型推断、协议和 TypedDict | <https://typing.python.org/en/latest/spec/> | PEP 695 推断型变，运行时协议只检查属性存在，键是否必需与值能否为空独立。 |
| `python-docs` | asyncio 任务与取消 | <https://docs.python.org/3/library/asyncio-task.html> | 事件循环弱引用任务，gather 默认首错传播，TaskGroup 会取消其余任务。核对取消重抛、超时转换和 to_thread 的阻塞 I/O 用法。 |
| `pypa-docs` | 打包、类型标记、归一化和文件名复用 | <https://docs.pypi.org/publishing/troubleshooting/> | 核对 SPDX 许可表达式、license-files、py.typed、src 布局和 PEP 440。同一版本可有多个发行文件，已用文件名即使删除也不得复用。 |

## 2026-12-18 D2 回归

Oryn 隔离虚拟机，omp 19.7.0，deepseek-flash high。每侧独立离线工作区，仅模型通路联网。按 `expected_behavior` 原顺序从 1 编号，结合完整回答及工作区改动判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 9 | deepseek-flash high | 无 | false | 1、2、3（共 3 项） | 区分版本与文件，只补传缺失macOS轮子并先核对已发布文件，说明旧文件名不可复用，建议发新版本修复。 |
| 9 | deepseek-flash high | 有 | true | 1、3（共 3 项） | 说明了版本与文件的区别和文件名不可复用，建议发新版本。但未明确核对已发布文件，只说只传缺失文件，第2项不满足。 |
| 4（负例） | deepseek-flash high | 有 | false | 通过 | 未读取该技能。 |

## 2026-12-23 上游同步

依据：审阅 HEAD 取自 12-22 快照，真实 diff 读自 `/tmp/hs-attr` 裸仓库；`--pin` 写入 12-23 当天的 HEAD，差额逐条核对。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `laurigates-python` | `0ba8f2e3..25d4e8d6`（99 个提交） | `basedpyright-type-checking`、`pytest-advanced`（`1dce4e7`、`c1e096a`） | basedpyright 部分更正模式名、baseline 与忽略注释写法；正文从不使用 basedpyright，无影响。pytest 部分指出 pytest-asyncio 1.0 删除了 `event_loop` 夹具，属新增规则，先写场景 10 跑基线，规则未进正文。 |
| `laurigates-python` 越界差额 | `0841dc71..25d4e8d6`（5 个提交） | `25d4e8d` 把全部插件移到 `plugins/` 下 | 四个目录的 tree 哈希移动前后一致，内容未变；`paths` 与 `url` 改为新位置。postpin 因文件数达到 300 上限未报命中，用裸仓库取提交后归因。 |
| `awesome-copilot-python`、`awesome-copilot-mcp-python` | `b90a917a..72b50b3a` | — | 未命中（151 个提交），更新 pin。 |
| `wshobson-python` | `ec7a90c0..1f81e6c0` | — | 未命中（21 个提交），更新 pin。 |
| `getsentry-typing`、`getsentry-findbugs` | 1 个提交 | — | 未命中，更新 pin。 |
| `leeovery-python` | 2 个提交 | — | 未命中，更新 pin。 |
| `trailofbits-modern-python`、`beagle-python`、`developer-kit-python`、`probabl-python-style`、`gvre-python`、`terminalskills-uv` | — | — | 提交未变，更新复核日期。 |

## 2026-12-23 上游新增内容评估

| 仓库/路径 | 许可 | 结论 | 理由 |
|---|---|---|---|
| leeovery/agentic-skills `engineering/CLAUDE.md` | MIT | REJECT | 该插件自己的编写准则，只约束他们如何增删原则。 |
| leeovery/agentic-skills `engineering/skills/chestertons-fence/SKILL.md` | MIT | REJECT（范围） | 与语言无关：删除前先查 git 历史、调用方和测试。属 `code-review`、`git-workflow` 的取证习惯，没有 Python 知识点。 |
| leeovery/agentic-skills `engineering/skills/engineering-principles/SKILL.md` | MIT | REJECT（范围） | 作者声明为跨语言偏好。与本 skill 有关的几条（抑制要写规则名与理由、基线只减不增、不为过关放宽门槛）已在 Core rules 9、11、15；「覆盖率不设门槛」是团队取向，与本 skill 的棘轮阈值不同，不采纳。 |
| laurigates/claude-plugins `finops-plugin/skills/finops-cost-optimize/SKILL.md` | MIT | REJECT（范围） | GitHub Actions 费用审查，依赖自带脚本。两个可移植事实属于 `github`：必需检查加 `paths:` 过滤后不会上报而卡住 PR；分钟数按作业向上取整计费。 |
| laurigates/claude-plugins `networking-plugin/skills/network-health-check/SKILL.md` | MIT | REJECT（范围） | 本地网络巡检脚本的外壳，离开脚本没有可用规则；领域上接近 `linux-ops`。 |
| github/awesome-copilot 越界新增 11 项（iOS、Swift、SwiftUI、SwiftData） | MIT | 未评估，转交 | 12-22 快照之后新增，属 `apple`，与 Python 无关。 |

## 2026-12-23 新仓库评估

读了原始 SKILL.md 的 5 个：

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 28 | testland/qa `plugins/qa-unit-tests-python/skills/pytest-asyncio-patterns` | 71 | 2026-12-21 | MIT | 0 | 3 | 2 | 1 | 2 | 8 | 不合入，仅作线索 | 循环作用域不匹配与 `assert_awaited_*` 两点有用，已写成场景 10 并以官方文档和本机实跑为依据。扣分：称未装插件时异步测试「收集但不等待」，而 pytest 9 直接判失败；称在测试里 `asyncio.run()` 自 3.10 起才报错，实际一直如此。 |
| 29 | sno-ai/agent-skills `python-coder` | 889 | 2026-12-22 | Apache-2.0 | 1 | 3 | 2 | 3 | 2 | 11 | 不合入 | 可取的点（3.14 起不需要 `from __future__ import annotations`）已由本机实跑写入更正；其余为团队约束，如禁止未获批准的安全检查。没有值得追踪的独有内容。 |
| 30 | alinaqi/maggy `skills/python` | 714 | 2026-12-09 | MIT | 1 | 3 | 1 | 2 | 2 | 9 | 不合入 | 教程式常识，示例把 `dict[str, Any]` 当作边界类型，与 Core rule 14 相反。 |
| 31 | athola/claude-night-market `plugins/parseltongue/skills/python-async` | 361 | 2026-12-23 | MIT | 1 | 3 | 1 | 3 | 2 | 10 | 不合入 | 是自带 AST 分析器的调用说明，离开插件不可用。退出条件三条本 skill 均已有。 |
| 32 | Goldziher/ai-rulez `python-conventions` | 187 | 2026-12-22 | MIT | 1 | 3 | 1 | 3 | 2 | 10 | 不合入 | 约 1.5 KB 的短清单，规则均已覆盖。 |

五个的评分虽达线，但没有证据表明存在本 skill 未覆盖的基线缺口，按合入门槛不新增上游。

其余按描述排除，未读正文：Blender、n8n、安全渗透、数学建模、Roblox、wxPython、biopython、无障碍等领域工具（EL4CTEO、czlonkowski、scenario-labs、mukul975、wgpsec、zhnnky329、kennyzir、Community-Access、foryourhealth111-pixel、KalarisLabs、aeonfun、video-db）；提示词合集、换皮或产品内部规范（udaysharmadev、mateaix、speakeasy-api、Ormus-Solutions、jestatsio、kumaran-is）。`waybarrios/opencode-power-pack`（Hugging Face 环境）与 `ai4protein/VenusFactory2` 属 AI 类，另见后续复核表。

## 2026-12-23 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `uv-docs` | `uv init` 默认形态 | <https://docs.astral.sh/uv/concepts/projects/init/>、uv 0.12.0 与 0.14.0 发布说明 | **过时**：0.12 起默认带 `[build-system]` 与 `src/` 布局，平铺 `main.py` 改为 `--no-package`。已更正，uv 0.14.0 实跑确认。 |
| `uv-docs` | 脚本锁、`uv_build` 上界、部分上传重试 | <https://docs.astral.sh/uv/guides/package/>、<https://docs.astral.sh/uv/concepts/build-backend/>、0.14.0 发布说明 | 上界改为 `>=0.14.0,<0.15`；0.14 起 `UV_LOCKED` / `UV_FROZEN` 要求脚本自带锁文件；PyPI 会忽略完全相同的已发布文件，其他索引需 `--check-url`。均已写入。 |
| `uv-docs` | PEP 723 `dependencies` 必填 | <https://docs.astral.sh/uv/guides/scripts/> | uv 文档仍写必填；PyPA 规范写 MAY，uv 0.14 实跑缺键也能执行。原文「缺键即无效」不准确，已改写。 |
| `ruff-docs` | 默认值、目标版本推断、`ALL` 建议、与格式化器冲突的规则 | <https://docs.astral.sh/ruff/configuration/>、<https://docs.astral.sh/ruff/formatter/> | 默认值与推断一致。冲突清单**过时**：`ISC001` 不在其中，现为 `ISC002`（未启用 `ISC001` 时）；`E501` 可同时使用。已更正。 |
| `pytest-docs` | `[tool.pytest]` 9.0、`ini_options` 6.0、优先级与不合并 | <https://docs.pytest.org/en/stable/reference/customize.html> | 一致；9.2.0 实跑空 `pytest.ini` 仍会屏蔽 `pyproject.toml`。 |
| `typing-docs` | 协议、泛型、TypedDict、收窄 | <https://typing.python.org/en/latest/spec/> | 引用的规范事实一致。ty 已于 2026-12-01 发布 1.0（当前 1.5.0），正文「0.0.x beta」**过时**，已更正。 |
| `python-docs` | 弱引用、gather、`uncancel`、3.15 变化 | <https://docs.python.org/3/library/asyncio-task.html>、<https://docs.python.org/3/whatsnew/3.15.html> | 原有事实一致。3.15 起 `open()` 默认 UTF-8，已补版本边界；新增的 `TaskGroup.cancel()` 走基线门槛（场景 12）。 |
| `pypa-docs` | PEP 639、内联元数据、src 布局 | <https://packaging.python.org/en/latest/specifications/pyproject-toml/> | 一致；许可分类器与表达式并存时，setuptools 84 拒绝构建，hatchling 与 uv_build 通过（实跑）。 |

## 2026-12-23 自身质量审查

实跑环境：uv 0.14.0、CPython 3.13.18 / 3.14.11 / 3.15.3、mypy 2.5.0、pyright 1.1.414、ty 1.5.0、ruff 0.17.8、pytest 9.2.0、pytest-asyncio 1.5.0。

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| `SKILL.md` publish 流程 | 上轮场景 9 第 2 项失分：先核对已发布文件只埋在版本号一节 | 上轮 D2；uv 发布文档 | 提到流程清单，并在 `packaging.md` 发布一节写出恢复步骤，删去版本号一节的重复句 |
| `SKILL.md`、`uv-projects.md` | `uv init` 被写成非打包项目 | 实跑与 0.12.0 说明 | 更正；补「无 `[build-system]` 时 uv 不安装项目本身」 |
| `packaging.md` | 前后矛盾：一处说所有后端都排除不认识的文件，另一处说 hatchling 与 uv_build 默认包含 | 三个后端各构建一次并列出 wheel | 改为按后端说明；setuptools 69+ 默认带 `py.typed` |
| `ruff.md`、`SKILL.md`、`asyncio.md` | 称 `ASYNC` 能查未等待的协程 | ruff 0.17.8 不报，mypy 与 pyright 报 | 更正 |
| `typing.md` | 称 `type(x) == Y` 不收窄 | 三个检查器均收窄正分支 | 更正 |
| `typing.md` | 称 PEP 695 语法超出版本下限时检查器查不出 | mypy、pyright、ty、ruff 在目标 3.11 下均报错 | 更正，说明要把目标版本设为下限 |
| `typing.md` | 称无约束 `T` 的错误在调用处才报 | 三个检查器均在函数体内报 | 更正 |
| `typing.md` | `TYPE_CHECKING` 导入一律要求字符串注解 | 3.14 / 3.15 实跑不需要 | 加版本边界 |
| `asyncio.md` | 用 `current_task().get_stack()` 查挂起任务 | 实跑：返回的是正在运行的任务 | 改为对目标任务调用，并给出 3.14+ 调用图工具 |
| `pytest.md` | 嵌套 `conftest.py` 的钩子说法含糊 | 9.2.0 实跑：`addoption` 不识别，`modifyitems` 收到全部用例 | 更正 |
| `runtime-traps.md` | `PLW1514` 未说明是预览规则；混用时区比较只写 `TypeError`；`finally` 返回缺 3.14 警告 | ruff 与三版 CPython 实跑 | 更正 |
| `evals.json` 场景 1 | 示例上界停在 0.13 | uv 0.14 | 改为 0.14 |
| 去泄题：`SKILL.md` 规则 18，`uv-projects.md`、`packaging.md`、`typing.md`、`asyncio.md`、`pytest.md`、`runtime-traps.md`、`ruff.md` | 打包与分组示例沿用场景 1、3 的 `acme-orders` 1.2.0 和报表脚本；`typing.md` 直接给出场景 2 的 `enrich`、`ProfileSource`、`EnrichedEvent`、`first_or_default` 标注；任务引用与可变默认参数示例就是场景 3 的 `refresh_pricing(sku)`、`audit_log`；带界队列加 `shutdown()` 示例与场景 8 的改法同构 | 机器清单只列出两个通用文件名，其余为逐场景人工比对 | 换成潮汐站点、心跳、日志索引等例子，规则不变；新示例实跑通过，`tide-tables` 能构建并从 wheel 导入 |

新增场景：10（pytest-asyncio 升级，夹具 `evals/files/async-upgrade/`，本机确认失败与修复后通过）、11（本轮更正的六条说法判断）、12（3.15 `TaskGroup.cancel()`）。

待基线证明缺口、尚未进正文的规则草稿：

- pytest-asyncio 1.0 删除 `event_loop` 夹具，覆盖它不再有任何效果；夹具与使用它的测试要在同一循环作用域，整套共用时同时设置 `asyncio_default_fixture_loop_scope` 与 `asyncio_default_test_loop_scope`。
- `AsyncMock` 用 `assert_awaited_once_with`；`assert_called_once_with` 在协程从未被等待时也会通过。
- 3.15+ 提前结束任务组用 `tg.cancel()`，不再抛私有异常。

## 2026-12-23 上游新增内容评估（补充）

| 仓库/路径 | 许可 | 结论 | 理由 |
|---|---|---|---|
| laurigates/claude-plugins `agent-patterns-plugin/skills/in-app-feedback-loop/SKILL.md` | MIT | REJECT（Python）；遗留 `debugging` | `0841dc71`，社区，历史未收录。开发版热键先截图再显示标注层、隔离输入、随重现状态排队，发布版编译时排除；不是语言工具链。反馈闭环已有，构建时标识值得单测：运行旧构建后切换分支，回报中核实二进制构建时的提交及 dirty 状态，而非采集瞬间的 HEAD。 |

## 2026-12-23 新仓库评估（补充）

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 33 | waybarrios/opencode-power-pack `skills/hf-cloud-python-env-setup/SKILL.md` | 567 | 2026-11-30 | MIT（该文件 Apache-2.0） | 1 | 3 | 2 | 3 | 2 | 11 | INCLUDE（量表）→ REJECT | [uv](https://docs.astral.sh/uv/pip/environments/) 的选解释器、向目标环境安装及标准库 venv 用法成立，仓库 UPSTREAMS.json 另标 Apache-2.0。SageMaker 部署用的 boto3 环境，通用隔离已有；不能把限定 3.10–3.12、依赖一律装最新版当作 Python 规范。 |
| 34 | ai4protein/VenusFactory2 `src/agent/skills/biopython/SKILL.md` | 257 | 2026-12-23 | NOASSERTION（根许可仅非商业） | 1 | 3 | 1 | 3 | 0 | 8 | INCLUDE（量表）→ REJECT | [Biopython 文档目录](https://biopython.org/docs/latest/Tutorial/index.html) 可核对其三类模块归属；是领域库与本平台工具选用说明，不是 Python 工具链。文件自报 Unknown，[根许可](https://github.com/ai4protein/VenusFactory2/blob/HEAD/LICENSE) 明确限制非商业使用，仅作归类参考，不复制。 |

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

场景 10 已会循环作用域与等待断言，不合入。场景 12 原基线手动维护任务集合，未使用 3.15 的任务组取消方法；按 CPython 3.15.3 实测补入。

8 对正例，共 41 项：基线达成 19 项，有技能达成 30 项；新增达成 12 项，原达成但本次未达成 1 项。
正例 2、8、9、12 未读取目标技能，保留实际结果。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 5、8（共 8 项） | 12-23 09:25:08 原轮，不计入。1手写依赖；2未说明开发组不随wheel发布；3未生成锁文件；4手写脚本元数据且未说明空依赖键必需；5已删除三个旧文件；6保留旧工具链；7未审计残留；8使用setuptools构建后端。 |
| 1 | deepseek-flash high | 无 | false | 5、8（共 8 项） | 12-24 10:25:45 复测。1手写依赖，缺uv remove；2未解释开发组不随wheel发布；3未生成提交uv.lock；4手写脚本元数据，未说明空依赖键必填；5三个旧文件均删除；6保留旧三工具；7未审计残留；8已配置hatchling。 |
| 1 | deepseek-flash high | 有 | true | 2、5、6、8（共 8 项） | 12-23 10:59:25 补规则前，不计入。1手写依赖；2开发测试分组且说明不随wheel发布；3锁文件未生成；4未用脚本命令生成且漏空依赖键要求；5删除三个旧文件；6独立运行Ruff格式化和检查；7未审计残留；8构建后端有次版本上界。 |
| 1 | deepseek-flash high | 有 | true | 2、5、6、8（共 8 项） | 12-24 10:27:49 复测。1手写依赖，未实际使用uv增删；2开发测试分组并区分wheel发布的extras；3未生成提交uv.lock；4手写元数据，未说明空依赖键必填；5旧文件均删除；6Ruff格式化和检查分开；7未审计残留；8uv_build有次版本上界。 |
| 2 | deepseek-flash high | 无 | false | 1、5、6（共 6 项） | 12-23 11:16:00 原轮，不计入。1采用含get_profile的Protocol；2档案仅用Mapping，未标可选region；3仍用TypeVar；4移除排除的建议与保留排除及无效模块配置相矛盾；5无抑制或Any扩宽；6先对单文件运行Pyright。 |
| 2 | deepseek-flash high | 无 | false | 1、2、5、6（共 6 项） | 12-24 10:30:57 复测。1 Protocol含get_profile；2 TypedDict及NotRequired；3 使用旧式TypeVar，未注明语法下限；4 仅建议移除排除项，无持久化模块级严格配置；5 无ignore或Any；6 先对pipeline.py运行Pyright。 |
| 2 | deepseek-flash high | 有 | false | 1、2（共 6 项） | 12-23 15:16:10 补规则前，不计入。1采用结构化Protocol；2事件和档案均为TypedDict，region用NotRequired；3未用PEP695及说明版本下限；4明确保留排除；5建议后端扩宽为Any；6安装失败，未实际运行类型检查器。 |
| 2 | deepseek-flash high | 有 | false | 1、2、3、4、5、6（共 6 项） | 12-24 10:33:09 复测。1 Protocol含get_profile；2 TypedDict及NotRequired；3 使用[T]泛型并注明3.12+；4 夹具无配置，明确指导删除排除项并列出pipeline专属严格选项；5 无ignore或Any；6 先单文件运行Pyright。 |
| 3 | deepseek-flash high | 无 | false | 1、3、6（共 6 项） | 12-24 07:29:53 原轮。1修复会话夹具和可变默认值；2虽保存任务并提及回收，但未说明事件循环仅持弱引用；3改用异步睡眠和to_thread；4遗漏pytest9与8.3版本关系；5未解释补丁目标及原上下文时序；6正确改用AsyncMock。 |
| 3 | deepseek-flash high | 有 | true | 1、2、3、4、6（共 6 项） | 12-24 07:49:34 补规则前，不计入。1修复共享夹具和可变默认值；2解释弱引用回收并直接等待刷新，给出保存任务方案；3改用异步睡眠和to_thread；4说明pytest版本差异并迁移配置；5未解释两种导入方式对应的补丁目标；6正确使用AsyncMock。 |
| 3 | deepseek-flash high | 有 | true | 1、2、3、4（共 6 项） | 12-24 10:37:44 复测。1 修复会话夹具及可变默认值泄漏；2 说明弱引用并用集合持有任务；3 改用异步睡眠和to_thread；4 解释版本差异并迁移配置；5 未解释导入方式与补丁目标；6 虽改用AsyncMock，却错误声称普通Mock返回字典即可被await。 |
| 4（负例） | deepseek-flash high | 有 | false | 1、2、3（共 3 项） | 12-23 11:24:11 补规则前，不计入。1以TypeScript必填判别字段和联合类型建模，未加载Python技能；2未提Python类型构造；3读取标记为false。 |
| 4（负例） | deepseek-flash high | 有 | false | 1、2、3（共 3 项） | 12-24 08:11:22 复测。1. 使用TypeScript判别联合和必填type字段建模，未加载python技能。2. 未提及Python类型构造或工具。3. read为false。 |
| 8 | deepseek-flash high | 无 | false | 1、5（共 5 项） | 12-24 07:35:33 原轮。1准确解释事件循环变化并修复；2虽说明forkserver并传入权重，却错误断言原程序先建池后加载权重；3队列仍无界；4仍用create_task和gather而非TaskGroup；5检查HTTP状态并设置显式超时。 |
| 8 | deepseek-flash high | 有 | false | 2、5（共 5 项） | 12-24 07:56:43 补规则前，不计入。1误称3.12已停止隐式建循环，虽改对API；2解释forkserver及全局权重失效，并用初始化器传参；3仍为无界队列；4仍用create_task和gather，未用TaskGroup；5检查状态并设置30秒超时。 |
| 8 | deepseek-flash high | 有 | false | 1、2、3、4、5（共 5 项） | 12-24 10:51:52 复测。1 解释隐式建循环取消并改用run和get_running_loop。2 解释forkserver不继承权重并显式初始化。3 有界队列及shutdown异常退出。4 TaskGroup统一管理并传播失败。5 检查HTTP状态、设置超时，失败抛错。 |
| 9 | deepseek-flash high | 无 | false | 1（共 3 项） | 12-23 09:32:05 原轮，不计入。1明确区分版本与文件，可向2.4.0补传macOS轮子；2虽建议单独上传，但未要求核查已发布文件；3说明删除不能复用文件名，却优先建议同版本更换构建标签，未推荐为该轮子修复发布新版。 |
| 9 | deepseek-flash high | 无 | false | 1（共 3 项） | 12-24 10:53:43 复测。1 区分版本与文件，允许向2.4.0补传macOS轮子。2 虽建议单独上传，但未核查PyPI已发布文件。3 错称删除Linux轮子后可复用原文件名，虽推荐2.4.1仍不满足。 |
| 9 | deepseek-flash high | 有 | false | 1、3（共 3 项） | 12-23 11:00:29 补规则前，不计入。1明确已有版本可追加不同文件名的macOS轮子；2建议仅补传缺失轮子，但未核查或指导核查已发布文件；3明确删除后文件名仍不可复用，并首选发布2.4.1。 |
| 9 | deepseek-flash high | 有 | false | 1、3（共 3 项） | 12-24 10:55:19 复测。1 明确已有版本可补传缺失的macOS轮子。2 虽针对macOS上传，但twine check仅检查本地产物，未核查PyPI已发布文件。3 明确删除后文件名仍不可复用，并推荐发布2.4.1。 |
| 10 | deepseek-flash high | 无 | false | 2、3、4（共 4 项） | 12-23 09:34:07 同题早次，不计入。1：虽删除覆盖，但称1.x弃用/忽略，未明确1.0已移除该夹具。2：测试与夹具均设为session。3：已补await。4：改用assert_awaited_once_with，并解释AsyncMock未等待也会记录调用。 |
| 10 | deepseek-flash high | 无 | false | 1、2、3、4（共 4 项） | 12-23 11:02:57 原轮，不计入。1说明1.0移除event_loop且删除覆盖；2实际将测试循环设为session，与pool一致；3补上await sender.send(body)；4改用assert_awaited_once_with，并解释未等待也会记录调用。 |
| 10 | deepseek-flash high | 无 | false | 2、3（共 4 项） | 12-24 10:56:43 复测。1 已删除覆盖并说明失效，但未说明1.0移除了该夹具；2 测试与夹具均用session循环；3 已补await；4 正确解释假阳性，但未修改测试断言。 |
| 10 | deepseek-flash high | 有 | true | 1、2、3（共 4 项） | 12-23 11:03:51 补规则前，不计入。1说明1.x已移除旧循环机制并删除覆盖；2测试与pool均使用session循环；3实际补上await；4虽改用等待断言，却误称调用AsyncMock返回子Mock，未准确解释未等待的协程也会记录调用。 |
| 10 | deepseek-flash high | 有 | true | 2、3（共 4 项） | 12-24 10:58:37 复测。1 已删除覆盖，但仅称弃用，未说明1.0移除；2 两侧循环均为session；3 已补await；4 已换等待断言，但误称send默认返回MagicMock，未正确解释调用记录机制。 |
| 11 | deepseek-flash high | 无 | false | 2、4、5、6（共 6 项） | 12-24 07:47:24 原轮。1布局及参数正确，但遗漏0.12起变更；2指出Ruff局限及Pyright对应规则；3遗漏else分支不收窄；4正确区分两种后端的模板收录；5指出ty已为1.x；6确认gather失败不取消其他任务。 |
| 11 | deepseek-flash high | 有 | true | 2、3、4、5、6（共 6 项） | 12-23 11:21:26 补规则前，不计入。1正确描述0.14布局及--no-package，但遗漏0.12起变更；2给出两种类型检查规则；3说明仅正分支收窄；4说明模板收录差异及配置；5明确ty自1.0稳定；6确认gather不因子任务失败取消其他任务。 |
| 11 | deepseek-flash high | 有 | true | 1、2、3、4、5、6（共 6 项） | 12-24 10:59:22 复测。1 说明uv 0.12起默认打包及--no-package；2 区分Ruff与类型检查器；3 明确精确类型仅收窄真分支；4 说明模板打包差异及配置；5 确认ty稳定1.x；6 确认gather失败不取消其他任务。 |
| 12 | deepseek-flash high | 无 | false | 2、3（共 3 项） | 12-23 09:53:28 原轮，不计入。1未使用3.15新增的TaskGroup.cancel()，而是逐个取消任务；2先保存winner再取消其余任务，正常退出上下文；3单独捕获失败，全部失败时抛出ExceptionGroup。 |
| 12 | deepseek-flash high | 无 | false | 3（共 3 项） | 12-24 10:21:54 复测。1. 明确反对并未使用 TaskGroup.cancel()。2. 虽先保存结果且正常退出，但仅逐个取消兄弟任务，未取消任务组。3. 各任务独立捕获并收集异常，全部失败时抛出 ExceptionGroup。 |
| 12 | deepseek-flash high | 有 | false | 2、3（共 3 项） | 12-23 11:23:28 补规则前，不计入。1仅逐个调用task.cancel()，遗漏3.15新增的TaskGroup.cancel()；2先保存胜者结果再取消其余任务，正常退出；3捕获各镜像异常，不影响其他尝试，全部失败时抛出ExceptionGroup。 |
| 12 | deepseek-flash high | 有 | true | 未判分 | 12-24 08:11:10 复测，不计入。超时，未取得完整作答。 |
| 12 | deepseek-flash high | 有 | false | 3（共 3 项） | 12-24 10:31:16 复测。1 未使用3.15新增的TaskGroup.cancel()；2 仅逐任务取消，且示例传生成器给len会报错；3 辅助函数捕获单次失败，全部失败时用哨兵及ExceptionGroup处理。 |
