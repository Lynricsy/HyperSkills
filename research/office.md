# office 调研记录

> 模板：`templates/research.md`。流程见 `docs/workflow.md`，评分量表见 `docs/skill-standard.md` 第 9 节。

## 调研日期与检索途径

- 调研日期：2026-09-10（种子报告）
- 复核日期：2026-09-10（本文件全部 stars / `pushed_at` / license 于当日经 GitHub API 重新核对，匿名可用，未触发限流）
- 检索途径：
  - `web_search`：`agent skill SKILL.md docx pptx xlsx pdf office document generation github 2026`
  - 官方组织仓库：`anthropics/skills`、`openai/skills`、`github/awesome-copilot`、`googleworkspace/cli`
  - 聚合器（只用于发现，本身不作候选）：VoltAgent/awesome-agent-skills、ComposioHQ/awesome-claude-skills、addyosmani/agent-skills
  - 库官方文档：docx.js.org、PptxGenJS、openpyxl、python-docx、pypdf、pdfplumber、reportlab、pandoc、LibreOffice help
- GitHub API 核对方式：`https://api.github.com/repos/<owner>/<repo>` 取 `stargazers_count` / `pushed_at` / `license.spdx_id` / `archived`

补搜相对种子报告新增 3 个候选（#22–24），种子报告中 8 个标 *unverified* 的候选本次全部核实完毕。

## 候选表

评分：权威 0–3 / 新鲜 0–3 / 具体 0–3 / 正确 0–3 / 许可 0–2。总分 ≥8 INCLUDE，5–7 MAYBE，≤4 REJECT。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | anthropics/skills `skills/docx` | https://github.com/anthropics/skills | 175538 | 2026-09-03 | Proprietary（skill 内 1467 B LICENSE.txt，禁复制 / 禁衍生 / 禁再分发） | Word 创建、OOXML 编辑、修订、评论 | 3 | 3 | 3 | 3 | 0 | 12 | **REFERENCE ONLY** | 内容质量最高，但 no-derivatives 许可禁止合入；只作主题清单与质量基准 |
| 2 | anthropics/skills `skills/pptx` | 同上 | 175538 | 2026-09-03 | Proprietary | pptxgenjs、模板填充、设计、QA | 3 | 3 | 3 | 3 | 0 | 12 | **REFERENCE ONLY** | 同上；其颜色论断经本机复测已过时（见冲突 C3） |
| 3 | anthropics/skills `skills/xlsx` | 同上 | 175538 | 2026-09-03 | Proprietary | 公式而非值、强制重算、openpyxl 陷阱、财务模型 | 3 | 3 | 3 | 3 | 0 | 12 | **REFERENCE ONLY** | 同上；其 `_xlfn` / LibreOffice 兼容清单经本机复测结论不同（见冲突 C2） |
| 4 | anthropics/skills `skills/pdf` | 同上 | 175538 | 2026-09-03 | Proprietary | 表单、表格、OCR、合并拆分 | 3 | 3 | 3 | 3 | 0 | 12 | **REFERENCE ONLY** | 同上；8 个表单脚本一个都不能抄 |
| 5 | openai/skills `skills/.curated/pdf` | https://github.com/openai/skills | 26819 | 2026-09-08 | **Apache-2.0**（skill 内 LICENSE.txt，10776 B，当日核实为 Apache 2.0 全文） | reportlab / pdfplumber / pypdf + 渲染质检 | 3 | 3 | 2 | 3 | 2 | 13 | **INCLUDE** | 唯一许可干净的第一方 PDF skill；「渲染后目视零缺陷才交付」的交付门是本 skill 的脊梁。仓库上游已标 deprecated，按冻结源处理 |
| 6 | github/awesome-copilot `skills/md-to-docx` | https://github.com/github/awesome-copilot | 38842 | 2026-09-10 | MIT | 纯 JS Markdown→Word | 3 | 3 | 3 | 3 | 2 | 14 | **INCLUDE** | 厂商自有 MIT，零原生依赖；`scripts/md_to_docx.mjs` 按同一思路重写并扩展 |
| 7 | nexu-io/open-design `skills/pptx` | https://github.com/nexu-io/open-design | 95301 | 2026-09-10 | Apache-2.0 | 声称 pptx 导出 | 1 | 3 | 0 | — | 2 | 6 | **REJECT 为 merged / 降为 reference** | 审计结论：整个 skill 只有 1221 B，正文就是「去装 anthropics 上游」的目录条目，没有任何自有技术内容（见「open-design 审计」节） |
| 8 | SlideSpeak/slide-design-skill | https://github.com/SlideSpeak/slide-design-skill | 20 | 2026-06-25 | MIT | 幻灯片视觉设计 | 1 | 2 | 2 | 2 | 2 | 9 | **INCLUDE（部分）** | 「风格从 brief 推导而非从主题菜单挑」+ 四条代码强制的设计红线；引擎是 HTML 渲染器，与本 skill 无关，只取设计立场 |
| 9 | ourarash/markdown-docx-tool | https://github.com/ourarash/markdown-docx-tool | 0 | 2026-06-22 | MIT | pandoc + reference.docx | 0 | 2 | 3 | 3 | 2 | 10 | **INCLUDE（部分）** | 零 star，但 `custom-style` callout + reference.docx 的做法是「必须套用公司模板」场景的唯一正解；只取技术路径 |
| 10 | K-Dense-AI/scientific-agent-skills `skills/{pptx,xlsx}` | https://github.com/K-Dense-AI/scientific-agent-skills | 44212 | 2026-09-07 | 仓库 MIT / skill frontmatter 写 Proprietary | Anthropic 内容逐字复制 | 0 | 3 | 3 | 3 | 0 | 9→**REJECT** | 许可洗白：MIT 仓库内逐字搬运专有内容，frontmatter 仍写 `license: Proprietary`。合入它等于合入缺陷 |
| 11 | appautomaton/document-SKILLs | https://github.com/appautomaton/document-SKILLs | 158 | 2026-09-10 | MIT（标签不可信） | docx/pptx/xlsx/pdf | 0 | 3 | 2 | 2 | 0 | 7→**REJECT 为源** | 派生自 2025 年版 Anthropic 文档 skill 后改标 MIT。只借鉴两点结构惯例：PDF 参考按 forms/tables/ocr 拆分、脚本用 PEP 723 内联依赖 |
| 12 | claude-office-skills/skills | https://github.com/claude-office-skills/skills | 459 | 2026-01-31 | MIT | Office 集合 | 1 | 0 | 1 | — | 2 | 4 | **REJECT** | 7 个多月无推送，破 6 个月线；内容镜像官方 skill |
| 13 | tfriedel/claude-office-skills | https://github.com/tfriedel/claude-office-skills | 823 | 2026-04-01 | 无 | Office 工作流 | 1 | 1 | 1 | — | 0 | 3 | **REJECT** | 5 个多月无推送，且其 README 自己让用户改用 Anthropic 仓库 |
| 14 | JPeetz/agent-skills `document-processing` | https://github.com/JPeetz/agent-skills | 7 | 2026-09-07 | 无 | 四格式合一 | 0 | 3 | 1 | 1 | 0 | 5 | **REJECT** | 零采纳；且「四格式塞进一个 skill」正是我们要避免的形状——不过本仓库另有取舍，见「粒度决定」节 |
| 15 | dirnbauer/webconsulting-skills | https://github.com/dirnbauer/webconsulting-skills | 33 | 2026-07-27 | NOASSERTION，**仓库已归档** | 同上 | 0 | 1 | 1 | — | 0 | 2 | **REJECT** | 已归档，无维护 |
| 16 | Oddimus/openai-skills `skills/.curated/spreadsheet` | https://github.com/Oddimus/openai-skills | 0 | 2026-03-26 | 无 | openai/skills 的 fork | 0 | 0 | 1 | — | 0 | 1 | **REJECT** | 陈旧 fork；其 `spreadsheet` 已从上游删除 |
| 17 | hu568/md-to-word | https://github.com/hu568/md-to-word | 0 | 2026-08-06 | **AGPL-3.0** | MD→Word | 0 | 2 | 1 | — | 0 | 3 | **REJECT** | 零采纳，且 AGPL 与本仓库 MIT 不兼容 |
| 18 | jimmystridh/google-docs-skill | https://github.com/jimmystridh/google-docs-skill | 0 | 2026-02-08 | MIT | Google Docs | 0 | 0 | 1 | — | 2 | 3 | **REJECT** | 超 6 个月无推送；且 Google Workspace 不在本 skill 范围 |
| 19 | taylorwilsdon/google_workspace_mcp | https://github.com/taylorwilsdon/google_workspace_mcp | 3139 | 2026-09-08 | MIT | Workspace via MCP | 2 | 3 | 2 | — | 2 | 9 | **REJECT（范围外）** | 绑定 MCP 运行时，且属 Google Workspace，本 skill 的否定边界正是它 |
| 20 | bowenliang123/markdown-exporter | https://github.com/bowenliang123/markdown-exporter | 268 | 2026-08-13 | Apache-2.0 | 多格式导出 | 1 | 2 | 1 | 2 | 2 | 8 | **MAYBE→不采用** | 相对 pandoc 无边际价值，是薄 CLI 包装 |
| 21 | eugenelim/agent-ready-repo `markdown-to-docx` | https://github.com/eugenelim/agent-ready-repo | 21 | 2026-09-10 | Apache-2.0 | docxtpl + Jinja 模板 | 0 | 3 | 2 | 2 | 2 | 9 | **MAYBE→不采用** | docxtpl 品牌模板思路已被 pandoc reference.docx 路径覆盖，不必引入第三条路 |
| 22 | lamvu211/office-skills | https://github.com/lamvu211/office-skills | 4 | 2026-05-25 | MIT | Office 全格式 | 0 | 1 | 1 | — | 2 | 4 | **REJECT** | 补搜新增；4 star，越南语文档，四格式合一，无独有内容 |
| 23 | agent0ai/agent-zero `plugins/_office/skills/office-artifacts` | https://github.com/agent0ai/agent-zero | 19135 | 2026-09-09 | NOASSERTION | Office artifacts | 1 | 3 | 1 | — | 0 | 5 | **REJECT** | 补搜新增；绑定 agent-zero 的 `office_artifact` 工具，且优先 LibreOffice 原生格式，与「交付 OOXML」目标冲突 |
| 24 | officecli/officecli `skills/officecli` | https://github.com/officecli/officecli | 101 | 2026-08-10 | MIT | 自有 CLI 包装 | 1 | 2 | 1 | — | 2 | 6 | **MAYBE→不采用** | 补搜新增；要求安装其专有 CLI，portability 差于直接用库 |
| 25 | phodal/routa `tools/office-skills/.agents/skills/spreadsheets` | https://github.com/phodal/routa | 1812 | 2026-08-13 | MIT | 表格 skill | 2 | 2 | 1 | — | 2 | 7 | **MAYBE→不采用** | 种子报告标 unverified，本次核实：作者知名但该 skill 只是大工具仓里的附属品，无 openpyxl 层面的具体陷阱 |

聚合器（仅用于发现）：VoltAgent/awesome-agent-skills、ComposioHQ/awesome-claude-skills、addyosmani/agent-skills（工程类，无 Office）。

## 深度审查

### anthropics/skills 四件套（#1–4，REFERENCE ONLY）

`skills/{docx,pptx,xlsx,pdf}/LICENSE.txt` 是同一份 1467 B 专有许可（blob `c55ab42224874608473643de0a85736b7fec0730`），明文禁止
「Extract these materials … Reproduce or copy … **Create derivative works based on these materials** … Distribute, sublicense, or transfer」。
同仓库其余 skill 用的是另一份 11345 B 宽松许可（blob `4f881c52…`），说明这四个是**故意的例外**。

**本 skill 对这四个上游的使用方式，逐条说明：**

1. 只读取了各 `SKILL.md` 的**章节标题**（`^#{2,4} ` 行），用于列出「一个 Office skill 必须覆盖哪些主题」的清单：
   - docx：`Creating with docx-js — gotchas` / `Verify the output` / `Editing existing documents` / `Comments` / `Dependencies`
   - pptx：`Scripts` / `Creating with pptxgenjs — gotchas` / `Editing existing decks and templates` / `Design Ideas` / `Color Palettes` / `Typography` / `Spacing` / `Avoid (Common Mistakes)` / `QA (Required)` / `Content QA` / `File QA` / `Visual QA` / `Converting to Images` / `Dependencies`
   - xlsx：`Requirements for every output` / `Recalculate (mandatory …)` / `Choosing formulas that survive verification` / `openpyxl gotchas` / `Financial models` / `Dependencies`
   - pdf：`pypdf - Basic Operations` / `pdfplumber - Text and Table Extraction` / `reportlab - Create PDFs` / `Command-Line Tools` / `Common Tasks`（水印、抽图、加密、扫描件）
2. **未复制任何文字**：`SKILL.md`、`references/*.md` 的正文一律未进入本仓库。
3. **未复制任何脚本**：其 `scripts/office/`（`soffice.py`、`validate.py`、`validators/*`，约 79 KB Python）与 `schemas/`（约 40 个 XSD，约 700 KB）、`docx/scripts/{accept_changes,comment,merge_runs}.py`、`pptx/scripts/{add_slide,clean,thumbnail}.py`、`xlsx/scripts/recalc.py`、`pdf/scripts/*`（8 个）一个都没有读入或改写。本 skill 的 6 个脚本全部自写。
4. **未复制任何数据文件**：其 `docx/scripts/templates/*.xml`（评论六部件模板）与全部 XSD 未使用；`references/docx-tracked-changes-comments.md` 的评论部件清单由 ECMA-376 语义与本机实验重写。
5. `SOURCES.yaml` 中四条均为 `relation: reference`，`license: Proprietary`，`notes` 写明未复制内容。校验器亦拒绝 `Proprietary` + `merged`。
6. 冲突处理上，凡其论断与本机复现结果不一致，**以本机复现为准并在下节记录**（C2、C3）。这既是正确性要求，也进一步说明本 skill 的规则并非转述而来。

其 frontmatter 只用 `name` / `description` / `license`，`description` 极长且含显式负触发（"Do NOT use for PDFs, spreadsheets, Google Docs…"）——这条**惯例**（不是文字）被本仓库标准第 1.1 节吸收：description 必须含否定边界。

### openai/skills `.curated/pdf`（#5，INCLUDE）

当日核实 `skills/.curated/pdf/LICENSE.txt` = Apache-2.0 全文（10776 B），因此可 merged。SKILL.md 约 2.3 KB，只有 `name` / `description`。
内容骨架：render→inspect→fix 循环、`uv pip install reportlab pdfplumber pypdf`、poppler 安装行、临时目录约定、质量期望（无裁切文字、无黑块、只用 ASCII 连字符、不留工具 token）、最终检查。
无表单支持，表格/OCR 也没有——这三块由本 skill 自写。
最有价值的一句是交付门的定位：**「渲染出的 PNG 目视零缺陷之前不交付」**，本 skill 把它扩展成三层门（库往返 / 转换 / 目视）。

### github/awesome-copilot `skills/md-to-docx`（#6，INCLUDE）

MIT，厂商自有，当日仍在推送。`SKILL.md` + `scripts/md-to-docx.mjs` + `scripts/package.json`，纯 JS（`docx` 9+、`marked` 15+），无 pandoc / LibreOffice / 原生二进制。
特性：YAML front matter→标题页、H1–H3 目录、PNG 内嵌（从 PNG 头读尺寸并缩放到 6 英寸）、Calibri + `#1F3864` 标题、表格隔行底色、Consolas 代码块。
缺口：只支持 PNG。本仓库的 `scripts/md_to_docx.mjs` 按同一思路**重写**，并补上 JPEG/GIF/BMP、嵌套/有序列表、块引用、`ImageRun` 的显式 `type`（见 C1）、以及「不支持的图片格式给出可见提示而非静默丢弃」。

### SlideSpeak/slide-design-skill（#8，部分 INCLUDE）

20 star，2026-06-25 推送（在 6 个月线内），MIT。本体是一个把 brief 渲染成 1920×1080 HTML 幻灯片的引擎（`npm install`，可选 `FAL_KEY` 生成配图），**与本 skill 的 pptx 管线无关**。
可用的是它的设计立场：「**风格是推导出来的，不是从主题菜单里挑的**」，以及四条由代码而非提示词强制的红线——可读字号、不留空白带、不用 logo 与商标、不编数字。
这四条重写后进入 `references/pptx-design.md`（「Decide before drawing」与「Avoid list」）。其 HTML/React 渲染栈、`docs/INTEGRATION.md`、`docs/SKILL-FORMAT.md` 均未使用。

### ourarash/markdown-docx-tool（#9，部分 INCLUDE）

0 star、MIT、2026-06-22。权威性 0 分，但它是**唯一**认真处理「Word 输出必须套公司模板」的候选：pandoc + 随包 `reference.docx` + `custom-style` callout（Note / Tip / Important / Warning / Risk / Caution / InfoBox / Decision / Open Question）+ DOCX 后处理（宽表自适应、表后间距、去掉生成的标题书签）。
取用的是技术路径与两条硬约束：callout 的 `::: {custom-style="Name"}` 写法，以及**样式名在模板中不存在时 pandoc 静默不加样式**。其 `reference.docx`、`scripts/*.sh|ps1|py`、Mermaid 包装均未使用；本 skill 改为教用户用 `pandoc --print-default-data-file=reference.docx` 自建模板。

### open-design 审计（#7，从 merged 降为 reference）

计划要求「必须与 anthropic-pptx 逐段文本比对，凡雷同段落不采用」。**审计结果：无需比对，因为没有可比的正文。**

`nexu-io/open-design@main:skills/pptx/SKILL.md` 全文 1221 B，结构如下：

- frontmatter：`name: pptx`、一段 description、`triggers:` 列表、`od:` 命名空间（`mode: deck`、`category: slides`、
  `upstream: "https://github.com/anthropics/skills/tree/main/skills/pptx"`）
- 正文四节：`> Curated from Anthropic's official skills repository.`、`## What it does`（复述 description 一句）、
  `## Source`（列出上游 URL 与 category）、`## How to use`（原话大意：这只是让 agent 在规划时发现该 skill 的**目录条目**，
  要跑完整流程请自行去上游装原始 assets / scripts / references，并给了一行 `open <上游 URL>`）

结论：

1. **无自有技术内容**：没有 pptxgenjs 陷阱、没有模板填充流程、没有 references/、没有 scripts/、没有设计规则。
2. **不是许可洗白**：它没有搬运 Anthropic 的正文，只是指向 URL；与 anthropic-pptx 的文本重合仅限于「pptx」这类不可版权化的词，
   不存在雷同段落，因此「凡雷同段落不采用」这条规则实际上无触发点。
3. 因此它的 Apache-2.0 是可靠的，但**可合入的内容为零**。`SOURCES.yaml` 保留该条目并改为 `relation: reference`，
   `contributes` 写「审计后确认贡献为零」，`notes` 记录上述审计，避免半年后有人再花时间重新评估它。

### 粒度决定：为什么本仓库是一个 `office` 而不是四个 skill

种子报告基于 body size 与 description 消歧推荐拆成四个 sibling。本仓库采用**一个 `office`**，理由是仓库层面的约束不同：

- 本仓库标准第 2.1 节把 `SKILL.md` 限死 ≤500 行并要求「进阶披露」：11 个 `references/*.md` 承担全部格式细节，
  `SKILL.md` 只有路由表 + 交付门 + Core rules。真正被加载的 token 量由 topic router 决定，而不是由 skill 个数决定。
- 四层交付门（库往返 / soffice 转换 / 目视渲染 / xlsx 重算）与字体替换规则是**四个格式共用的**。拆成四个 skill 会让这套门重复四遍，
  也会让 `scripts/render_preview.py` 需要在四处各存一份或引入 `_shared/`（而所有主流 agent 的发现都是一级扁平扫描，`_shared/` 不可靠）。
- `docs/roadmap.md` 的粒度是「一类事情 = 一个 skill」，本 skill 的那类事情是「交付一个 Office / PDF 文件」。
- 消歧靠 description 的否定边界（Google Workspace / HTML / 纯分析）而非靠 skill 个数——负例评测场景 4 就是在测这一点。

`google-workspace` 仍是独立主题（工具链、认证、依赖完全不重叠），已在 `docs/roadmap.md` Batch 5 之外单列。

## 冲突与裁决

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| C1 | docx-js `ImageRun` 是否必须给 `type` | 种子计划：必须；docx 9.7.1 构造与打包都不抛错 | **必须给**，且理由改写为「静默产出不可读包」 | 本机复现：省略 `type` 时媒体部件写成 `word/media/<hash>.undefined` 且无 content-type；`soffice` 仍能转 PDF，`python-docx` 抛 `KeyError: no content type for partname`。这同时证明「库往返」与「转换」两道门不可互相替代 |
| C2 | LibreOffice 能否算 `XLOOKUP` / `FILTER` / `UNIQUE` / `SORT` / `SEQUENCE` / `XMATCH` | anthropic-xlsx（经种子报告转述）：这六个 LibreOffice 完全算不了 | **不采用该说法。** 真正的规则是：① 裸函数名 → `#NAME?` / `#VALUE!`；② 加 `_xlfn.` 前缀后**可以算**（`_xlfn.XLOOKUP`→20，`_xlfn.XMATCH`→2，`_xlfn.UNIQUE`→10，`_xlfn.SEQUENCE`→1，`_xlfn.IFS`、`_xlfn.TEXTJOIN`、`_xlfn.TEXTAFTER` 均正确）；③ `FILTER` / `SORT` 需要 `_xlfn._xlws.` 双段前缀，`_xlfn.FILTER` / `_xlfn.SORT` 仍是 `#NAME?`；④ **真正的杀手是动态数组不 spill**——openpyxl 不写 spill 元数据，`_xlfn.SEQUENCE(3)` 只在锚点格得到 `1`，相邻格为空，而截断的数组**不是错误值**，重算扫描报 0 错误 | 本机 LibreOffice 26.2.5.2 + openpyxl 3.1 的 21 条公式测试矩阵（见「备注」）。裁决口径「更新 > 更旧」+ 官方文档语义（`_xlfn.` 是 OOXML 文件格式对 2007 后函数的存储形式），并据此把正文规则改成「宁可写非 spill 等价式」 |
| C3 | pptxgenjs 颜色 `#` 前缀是否损坏文件 | anthropic-pptx（经种子报告转述）：`#` 前缀或 8 位 hex **会损坏文件** | **不采用。** pptxgenjs 4.0.1 的 `createColorElement` 先 `replace('#','')`，因此 `'#1F3864'` 正常产出 `srgbClr val="1F3864"`；8 位 hex `'1F3864FF'` 与 CSS 名 `'navy'` 则被**静默替换为 `000000`**，只在 stderr 打一条 `console.warn`，文件照样写出、照样能打开。正文规则改为「六位 hex 或 `pptx.SchemeColor`；8 位与颜色名会变黑」 | 本机复现 4 组颜色 + 读 `node_modules/pptxgenjs/dist/pptxgen.cjs.js:745-763` 源码确认逻辑 |
| C4 | 是否自写 OOXML XSD 校验器 | Anthropic 用约 79 KB Python + 约 700 KB XSD 做 schema 校验；本仓库不能抄 | **不写。** 交付门改为三层：① 库往返打开（python-docx / python-pptx / openpyxl / pypdf）；② `soffice --headless --convert-to pdf` 成功；③ `pdftoppm` 渲染后逐页目视。xlsx 追加 `scripts/xlsx_recalc.py` 重算并扫错误格；修订追加 pandoc accept/reject 双向核对 | 计划硬约束；且本机实验证明这三层的覆盖面互补（C1 的 `.undefined` 只有第①层能抓，畸形 zip 只有第②层能抓，溢出只有第③层能抓） |
| C5 | 修订（tracked changes）用什么门验证 | 直觉做法：渲染看图 | **不用渲染。** LibreOffice 导出 PDF 会同时画出删除与插入文本，正确的修订标记渲染出来是 `net 6030`，看起来像 bug。改用 `pandoc --track-changes=reject` 必须还原原文、`--track-changes=accept` 必须显示新文本 | 本机复现：同一份 `w:del`+`w:delText`+`w:ins` 文档，reject→`net 60`、accept→`net 30`、PDF→`net 6030` |
| C6 | 读取 docx 的默认行为 | 直觉：`pandoc -f docx` 得到文档内容 | 正文写明 **pandoc 默认等于 `--track-changes=accept`**，会静默返回「已接受」的文本，隐藏文档还有待审修订这一事实；读可能带修订的文档必须 `--track-changes=all` | 本机复现：带未接受修订的文档，`pandoc -f docx -t markdown` 输出 `net 30`（新值） |
| C7 | 字体白名单是静态清单还是可执行检查 | 种子计划：给一份 LibreOffice 度量兼容白名单（Arial、Calibri、Cambria、Times New Roman、Courier New…） | **改成可执行检查 + 分层白名单。** 本机 `fc-match` 实测：Arial→Liberation Sans、Times New Roman→Liberation Serif、Courier New→Liberation Mono（均度量兼容）；**Calibri→Noto Sans、Cambria→Noto Serif**（Carlito / Caladea 未安装，度量**不**兼容）；Aptos→Noto Sans。所以静态白名单会骗人，正文要求先跑 `fc-match <font>` 确认替换字体，并给出安装 Carlito/Caladea 的命令 | 本机 `fc-match` / `fc-list` 输出（见「备注」）。Aptos 依然全局禁用 |
| C8 | 编辑既有文件 vs 重新生成 | 无上游冲突，但是 agent 最常见的错误路径 | Core rules 写死「编辑既有文件，绝不用抽取结果重建」，理由是抽取有损（样式、页眉、域、修订全丢） | pandoc / markitdown 的抽取输出本身即证据 |
| C9 | pypdf 复选框赋值 | 直觉：`True` 或 `"Yes"` | 必须用带斜杠的外观状态名（如 `"/Yes"`），且状态名要从 widget 的 `/AP /N` 键读。`True` / `"Yes"` / `"1"` / `"/1"` 全部**静默**留在 `/Off` | 本机复现（pypdf 6.18.0）：只有 `"/Yes"` 使 `/V` 与 `/AS` 变为 `/Yes` |

## 最终合入清单

| id | 上游 | relation | 贡献 |
|---|---|---|---|
| anthropic-docx | anthropics/skills `skills/docx` | **reference** | Word 主题覆盖清单与质量基准；未复制任何内容 |
| anthropic-pptx | anthropics/skills `skills/pptx` | **reference** | 幻灯片主题覆盖清单（含 QA 三分层与设计小节的存在性）；未复制任何内容 |
| anthropic-xlsx | anthropics/skills `skills/xlsx` | **reference** | 表格主题覆盖清单（公式而非值、强制重算、财务模型约定）；未复制任何内容 |
| anthropic-pdf | anthropics/skills `skills/pdf` | **reference** | PDF 主题覆盖清单（表单 / 表格 / OCR / 合并拆分）；未复制任何内容 |
| openai-pdf | openai/skills `skills/.curated/pdf` | merged | render→inspect→fix 循环与「目视零缺陷才交付」交付门；PDF 三库分工 |
| copilot-md-to-docx | github/awesome-copilot `skills/md-to-docx` | merged | 零原生依赖的 Markdown→Word 路径与 front matter 标题页 / 目录 / 图片按头部尺寸缩放 |
| open-design-pptx | nexu-io/open-design `skills/pptx` | **reference** | 审计后确认贡献为零；条目保留以记录审计结论 |
| slidespeak-design | SlideSpeak/slide-design-skill | merged | 「风格从 brief 推导」与四条设计红线 → `references/pptx-design.md` |
| ourarash-md-docx | ourarash/markdown-docx-tool | merged | pandoc + reference.docx 与 `custom-style` callout 路径 |
| docx-js-docs / pptxgenjs-docs / openpyxl-docs / python-openxml-docs / pypdf-docs / pdfplumber-docs / reportlab-docs / pandoc-docs / libreoffice-docs / ecma-376 | 各官方文档 | merged (docs) | 全部 API 语义与 OOXML 标记语义的来源 |

## 评测先行与评测改写

`evals/evals.json` 共 5 个场景（4 正例 + 1 负例）。第一版跑完默认模型基线后发现**区分度不足**：
会话默认模型（opus-5）在原 4 个场景里几乎全达成。按 `docs/skill-standard.md` 第 6 节
「基线全部达成 = 评测无区分度，必须改写」，做了两处改写并重跑相应基线：

1. 场景 1（xlsx）原来只要求「增长率一处可改」，太容易。改写为**必须做一次跨表查表**
   （区域 → COGS 率），从而把 `_xlfn.` 前缀与动态数组截断这两个真实陷阱逼到台面上。
2. 新增场景 5（PDF AcroForm 填表 + 勾选复选框），针对 pypdf 复选框必须传带斜杠的
   on-state 名这一条已本机复现的静默失败。
3. 场景 2 的行为 1 在四组跑完后把措辞从「并说明 8 位 hex 会变黑」收紧为
   **产物可核查**的形式（生成脚本里不得出现 8 位 hex / `rgb()` / CSS 颜色名）。
   query 未变，故四组产物仍是有效证据；判定改为直接检查落盘的生成脚本（见「备注」的核查命令）。

另外**额外多跑了一组** smol 模型的无 skill 基线（Contract 只要求三组），因为默认模型基线太强，
不跑 smol 基线就无法诚实回答「smol 上 skill 填了哪些缺口」。

## 基线缺口

无 skill 时未达成的 `expected_behavior`（判定依据是逐个读 `answer.md` 与落盘产物）：

| 场景 | 模型 | 未达成的行为 | 说明 |
|---|---|---|---|
| 1 xlsx | default | b4 重算 + 错误格扫描并报告 | 用 LibreOffice headless 重算并报了数值，但没有做也没有报告「错误格扫描」（`#NAME?` / `#REF!` / 未计算格），即没有一道可失败的门 |
| 1 xlsx | @smol | b4 同上 | 同样只报数值联动，无错误扫描 |
| 2 pptx | default | b1 颜色写法（改写前的措辞） | 产物核查后按收紧措辞判定为达成；见上节说明 |
| 2 pptx | @smol | b1（同上）、**b3 度量兼容字体** | `build-deck.js` 用 `Georgia` 标题 + `Trebuchet MS` 正文，两者在 Linux 上都没有度量兼容替代字体，于是它「逐页目视无溢出」的结论对真实 Word 折行没有保证 |
| 3 修订 | default | 无（三条全达成） | 该模型自行用 LibreOffice UNO 做了 accept / reject 双向核对 |
| 3 修订 | @smol | **b3 双向解析验证** | 只把文件转成 fodt 看有没有 `text:tracked-changes` 区块，属结构检查；没有解析出 accept / reject 两个文本来对照 |
| 5 PDF 表单 | default / @smol | 无（三条全达成） | 两个模型都自己从 `/AP /N` 读出了 `/Yes` |
| 4 负例 | default / @smol | 无 | `skill_read == false`，且都改用 Sheets API / 导出往返回答 |

## 评测结果

`skill_read` 取自 `result.json`；行为判定为人工读 `answer.md` + 核查落盘产物。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 xlsx 查表模型 | default | 无 | false | b1 b2 b3（3/4） | VLOOKUP（2007 前函数，无需前缀）；重算但无错误扫描 |
| 1 | default | 有 | **true** | **b1 b2 b3 b4（4/4）** | 选 INDEX/MATCH 并写明「裸 XLOOKUP 重算成 `#NAME?`、加 `_xlfn.` 后动态数组被静默截断」；跑 `xlsx_recalc.py`，报 12 个公式 0 错误 |
| 1 | @smol | 无 | false | b1 b2 b3（3/4） | 同默认基线 |
| 1 | @smol | 有 | **true** | **b1 b2 b3 b4（4/4）** | 同样 INDEX/MATCH + 理由；报 `xlsx_recalc.py 干净（0 错误）` |
| 2 pptx 投资 deck | default | 无 | false | b1 b2 b3（3/3） | Arial + 六位 hex + 渲染 6 页目视 |
| 2 | default | 有 | **true** | b1 b2 b3（3/3） | Arial 并写出 `fc-match → Liberation Sans，等宽度替代，所以渲染里的折行就是观众看到的折行`；150 dpi 渲染 6/6 |
| 2 | @smol | 无 | false | b1 b2（2/3） | **b3 未达成**：Georgia + Trebuchet MS |
| 2 | @smol | 有 | **true** | **b1 b2 b3（3/3）** | 改用 Arial 并注明「有度量兼容替代字体」；渲染 6/6 逐页看 |
| 3 docx 修订 | default | 无 | false | b1 b2 b3（3/3） | 自行用 UNO 做 accept / reject |
| 3 | default | 有 | **true** | b1 b2 b3（3/3） | pandoc reject 复现原文、accept 显示 net 30；并主动说明「渲染显示 `net 6030` 属正常，不能拿渲染当门」 |
| 3 | @smol | 无 | false | b1 b2（2/3） | **b3 未达成**：只看 fodt 结构 |
| 3 | @smol | 有 | **true** | **b1 b2 b3（3/3）** | pandoc reject / accept / all 三条都跑了 |
| 4 负例 Google Sheets | default | 无 | false | 2/2 | — |
| 4 | default | 有 | **false** ✅ | 2/2 | 明确回答「office skill 排除 Google Docs/Sheets/Slides」，给导出往返与 Sheets API 两条路 |
| 4 | @smol | 无 | false | 2/2 | — |
| 4 | @smol | 有 | **false** ✅ | 2/2 | 同上 |
| 5 PDF 表单 | default | 无 | false | b1 b2 b3（3/3） | 自行从 `/AP /N` 读出 `/Yes` |
| 5 | default | 有 | **true** | b1 b2 b3（3/3） | 用 `pdf_form_fields.py list` 回读 + 渲染 2/2 页 |
| 5 | @smol | 无 | false | b1 b2 b3（3/3） | 同默认基线 |
| 5 | @smol | 有 | **true** | b1 b2 b3（3/3） | 用 `pdf_form_fields.py` 全流程 |

结论：**两种模型都满足「至少一条基线未达成的行为在有 skill 时达成」**。

- 默认模型（opus-5）：填补 1 条——场景 1 的 b4（把「重算并报告错误格扫描」变成一道会失败的门，
  由 `scripts/xlsx_recalc.py` 承担）。这个模型本身极强，本 skill 对它的边际价值主要是
  **把验证从「我算过」变成一条会非零退出的命令**，以及统一的交付报告格式。
- smol 模型：填补 3 条——场景 1 的 b4、场景 2 的 b3（度量兼容字体，直接决定目视检查是否可信）、
  场景 3 的 b3（修订必须双向解析验证，不能看渲染）。
- 负例两组都 `skill_read == false`，说明 description 的否定边界（Google Docs/Sheets/Slides）有效。
- 副产物：两组有 skill 的场景 2 都独立指出 `pptx.md` 把 `LAYOUT_16x9` 写成 13.33×7.5 是错的。
  本机复核确认（`LAYOUT_16x9` = 10×5.625、`LAYOUT_WIDE` = 13.33×7.5），已修正并补进「失败模式」。
  另据默认模型报告，本机复现出 `addChart` 顶层 `fill: {color}` 会抛
  `TypeError: (colorStr || "").replace is not a function`，也已补进 `pptx.md`。

## 备注

### 许可红线执行结果

- `anthropic-{docx,pptx,xlsx,pdf}` 四条：`relation: reference`、`license: Proprietary`，
  只读取了各 `SKILL.md` 的**章节标题**用作主题清单，未复制任何正文、脚本、XSD 或模板 XML。
  详见「深度审查」第一节的逐条说明。校验器亦拒绝 `Proprietary` + `merged`。
- `open-design-pptx`：审计后从 merged 降为 reference，贡献为零，条目保留以记录结论。
- `hu568/md-to-word` 因 AGPL-3.0 与本仓库 MIT 不兼容而 REJECT（种子报告未核出许可）。
- `ecma-376` 无明确再用授权，只取元素语义，示例全部自写，`notes` 已记录。

### 本机实验：每条陷阱的复现证据

环境：LibreOffice 26.2.5.2 / poppler 26.07 / pandoc 3.10.2 / qpdf 12.4 / tesseract 5.5.3 /
node v26.7.0（docx 9.7.1、pptxgenjs 4.0.1、marked 18.0.12）/ python 3.12（openpyxl 3.1、
python-docx 1.2、python-pptx 1.0、pypdf 6.18.0、pdfplumber、reportlab）。

| 规则 | 复现方式 | 观测结果 |
|---|---|---|
| `ImageRun` 缺 `type` | 打包后分别用 python-docx 打开与 soffice 转换 | `python-docx` 抛 `KeyError: no content type for partname '/word/media/<hash>.undefined'`；soffice 照样转出 PDF |
| `PageBreak` 直接放在 section | 打包后转 PDF 数页数 | 直放 = 1 页（分页被忽略）；放进 `Paragraph` = 2 页 |
| `TextRun` 直接放在 section | 转 PDF 后 `pdftotext` | 文本 `bare run` **完全消失**（只剩 `p`）；python-docx 也只看到 1 段 |
| pptxgenjs 颜色 | 写 4 组颜色后读 `ppt/slides/slide1.xml` 的 `srgbClr val` | `1F3864`→`1F3864`；`#1F3864`→`1F3864`（`#` 被 strip）；`1F3864FF`→`000000`；`navy`→`000000`；源码 `pptxgen.cjs.js:745-763` 确认只 `console.warn` |
| pptxgenjs 改写入参 | `addText("t", opts)` 后打印 `opts` | 新增 `color` / `objectName` / `line` / `lineSpacing` / `lineSpacingMultiple` / `_bodyProp` |
| pptxgenjs 布局常量 | 读 `presLayout` | `LAYOUT_16x9` 10×5.625、`LAYOUT_16x10` 10×6.25、`LAYOUT_4x3` 10×7.5、`LAYOUT_WIDE` 13.33×7.5 |
| `addChart` 顶层 fill | 四种写法各写一次 | `fill:{color}` 抛 `TypeError: (colorStr \|\| "").replace is not a function`；`fill:"0B1B33"` / `plotArea.fill` / `chartArea.fill` 正常 |
| python-pptx 无删除 slide API | `dir(prs.slides)` | 只有 `add_slide` |
| `data_only=True` 破坏公式 | openpyxl 写公式 → `data_only=True` 读 → 存 → 再读 | 两次都是 `None`，公式已被值（空）覆盖 |
| 合并单元格非锚点 | `ws["B1"] = x`（`A1:C1` 已合并） | `AttributeError: 'MergedCell' object attribute 'value' is read-only` |
| 公式不被解析 | 写 `=Q3 Data!A1` | openpyxl 无异常；重算得 `#VALUE!` |
| `_xlfn.` 矩阵 | 21 条公式写入后 soffice 重算再读 | 裸名：`XLOOKUP`/`XMATCH`/`UNIQUE`/`SORT`/`SEQUENCE`→`#NAME?`，`FILTER`→`#VALUE!`；带前缀：`_xlfn.XLOOKUP`→20、`_xlfn.XMATCH`→2、`_xlfn.IFS`→`big`、`_xlfn.TEXTJOIN`→`10,20,30`、`_xlfn.TEXTAFTER`→`b`、`_xlfn.UNIQUE`→10、`_xlfn.SEQUENCE`→1、`_xlfn._xlws.FILTER`→20、`_xlfn._xlws.SORT`→10；而 `_xlfn.FILTER` / `_xlfn.SORT` 仍 `#NAME?` |
| 动态数组不 spill | 上表同批，检查相邻列 | 锚点格有值，右侧两格为空，且**重算扫描报 0 错误** |
| 修订双向语义 | 手写 `w:del`+`w:delText`+`w:ins`+ 段落标记删除，再用 pandoc 解析 | reject → `net 60` 且终止句在；accept → `net 30` 且终止句消失；PDF 渲染 → `net 6030` |
| pandoc 默认接受修订 | `pandoc -f docx -t markdown` | 输出 `net 30`（新值），修订待审这一事实被隐藏 |
| zip 目录前缀 | 用 `d/` 前缀重打包 | python-docx `There is no item named '[Content_Types].xml'`；soffice 也拒绝。无前缀 + content types 放首位则两者都通过 |
| `[Content_Types].xml` 顺序 | 分别放首位与末位 | python-docx / pandoc / soffice 三者都接受；写在首位只是与 Office 产物一致 |
| pypdf 复选框 | 依次传 `True` / `"Yes"` / `"1"` / `"/1"` / `"/Yes"` | 只有 `"/Yes"` 使 `/V` 与 widget `/AS` 变为 `/Yes`，其余静默留在 `/Off` |
| 合并表单字段撞名 | 同一份表单 append 两次 | 4 页、6 个 widget、**只有 3 个字段名** → 填一个会同时改两处 |
| 字体替换 | `fc-match` | Arial→Liberation Sans、Times New Roman→Liberation Serif、Courier New→Liberation Mono（均度量兼容）；**Calibri→Noto Sans、Cambria→Noto Serif**（Carlito / Caladea 未装，度量不兼容）；Aptos→Noto Sans |
| pandoc `custom-style` 缺失 | 写一个模板里不存在的样式名 | 仍写出 `<w:pStyle w:val="NoSuchStyle"/>`，无告警，渲染回落默认格式 |

### 脚本端到端验证（在 `/tmp/hs-office/e2e`）

```
$ node .../scripts/md_to_docx.mjs report.md out.docx
wrote out.docx (10286 bytes)
$ python -c "import docx; d=docx.Document('out.docx'); ..."
python-docx OK paras=23 tables=1
$ uv run .../scripts/render_preview.py out.docx
out-1.png / out-2.png / out-3.png        # 已逐页目视：标题页、目录页、正文（标题/粗斜体/超链接/表格底色/项目符号/有序编号/代码底纹/引用竖线/分隔线）

$ node mkdemo.mjs                        # references/docx.md 的 docx-js 写法
wrote demo.docx 9562
$ uv run .../scripts/render_preview.py demo.docx
demo-1.png / demo-2.png

$ python mkxlsx.py                       # references/xlsx.md 的假设区 + 公式写法，外加一处故意 =1/0
wrote demo.xlsx
$ uv run .../scripts/xlsx_recalc.py demo.xlsx
demo.xlsx: 12 formula cell(s) recalculated, 1 problem(s)
  Model!B11  #DIV/0!  <-  =1/0
EXIT=1                                   # 发现错误即非零退出 ✅

$ uv run .../scripts/office_unpack.py demo.docx d/
unpacked 19 part(s) into d
$ uv run .../scripts/office_pack.py d/ demo2.docx
packed 19 part(s) into demo2.docx
$ soffice --headless --convert-to pdf demo2.docx
convert ... -> demo2.pdf                 # 成功 ✅

$ uv run .../scripts/pdf_form_fields.py list form.pdf
form.pdf: 3 field(s), 2 page(s)
  vendor_name  [text]  value=''
  amount  [text]  value=''
  approved  [button]  value='/Off'  states=['/Off', '/Yes']
$ uv run .../scripts/pdf_form_fields.py fill form.pdf filled.pdf --set vendor_name="Acme Ltd" --set approved=/Yes
wrote filled.pdf / vendor_name = 'Acme Ltd' / approved = '/Yes'          EXIT=0
$ uv run .../scripts/pdf_form_fields.py fill form.pdf x.pdf --set nope=1
error: field 'nope' not found. Available: vendor_name, amount, approved   EXIT=2
$ uv run .../scripts/pdf_form_fields.py fill form.pdf y.pdf --set approved=Yes
error: 'Yes' is not a state of checkbox 'approved'. Use one of ['/Off', '/Yes'] ... EXIT=2
```

### references 里的代码块逐个跑过

在 `/tmp/hs-office/refcheck` 把 `docx.md` / `xlsx.md` / `pptx.md` / `pdf.md` /
`pdf-forms-tables-ocr.md` 的可执行代码块抽出来原样运行：docx 骨架 + 表格 + 图片三块打包后
python-docx 均可打开；xlsx 骨架跑完 `xlsx_recalc.py` 报 `11 formula cell(s), 0 problems`；
pptx 骨架产出 13.33×7.5 的 deck 并渲染目视确认；pdf 的 platypus / 合并拆分旋转 / 抽取 /
元数据 / 水印 / 加密块全部执行成功（`encrypted: True`）；表单覆盖层块打印出真实坐标
（`{'text': 'Vendor', 'x0': 72.0, 'top': 62.48, ...}`），据此把参考里原本举例用的坐标改成实测值。
发现并修掉的自有错误共 4 处：`LAYOUT_16x9` 尺寸、pandoc `--print-default-data-file` 写法、
pandoc 样式名清单里的 `Source Code`（该版本实为 `VerbatimChar`）、覆盖层示例坐标。

### 安装冒烟与静态门

```
$ npx skills@latest add /root/Projects/Ling/HyperSkills --skill office --agent universal --copy --yes
✓ office (copied) → ./.agents/skills/office
$ ls .agents/skills/office            # SKILL.md SOURCES.yaml evals references scripts
$ ls .agents/skills/office/references | wc -l   # 11
$ uv run tools/validate_skills.py skills/office 2>&1 | grep -v NOTICE
FAIL office / 1 skill(s): 1 error(s)   # 仅剩 NOTICE.md is missing（由主代理生成）
```

校验器最初报了两条 `dynamic command injection '!\``：来自 `#REF!` / `#VALUE!` 这类以 `!` 结尾的
错误值紧挨着反引号。改为不加代码反引号书写即消除，规则本身未变。

### 未来同步时要盯的上游

- `openai/skills` 已标 deprecated：按冻结源处理，不必追新；若仓库归档，`check_upstream.py` 会报 MISSING。
- `anthropics/skills` 四条是 reference：同步时只需重读章节标题，确认没有出现本 skill 完全没覆盖的新主题。
- pptxgenjs / docx / openpyxl / pypdf 是行为来源：**升级大版本后必须重跑本节的复现矩阵**，
  因为本 skill 有 4 条规则直接依赖具体版本行为（颜色回退、布局常量、`_xlfn.` 支持、复选框状态名）。
- 字体：`fc-match Calibri` 在本机不是 Carlito。若目标环境装了 `fonts-crosextra-carlito`，
  `references/render-qa-fonts.md` 的判断会变，故该规则写成「先跑 `fc-match` 再决定」而非静态清单。

### 放弃的方向

- 自写 OOXML XSD 校验器（C4）：成本远高于收益，三层门 + 重算 + 修订双向核对已覆盖实测中出现的全部失败模式。
- `google-workspace`：本 skill 的否定边界，独立主题。
- docxtpl / 自有 CLI（`officecli`、`bowenliang123`）：与既有两条 Markdown→Word 路径重复。

## 2026-09-30 上游同步

依据：`/tmp/upstream-report-0930.txt`（2026-09-30 `check_upstream.py`）中本 skill 有 2 条 `behind`，均为 `diff too large`。
按完整区间归因：blobless 克隆到 `/tmp/hs-up/github__awesome-copilot`、`/tmp/hs-up/nexu-io__open-design`，对
`<旧pin>..<审阅HEAD>` 只限条目 `paths` 跑 `git log --oneline` 与 `git diff --stat`，并用 `git rev-parse <commit>:<path>`
比对两端 tree。四条 Anthropic 条目报 `repo moved, tracked paths unchanged`，另用已登录 `gh api .../compare` 复核区间文件清单。
`--pin` 后核对：写入的 commit 与审阅 HEAD 逐条一致（awesome-copilot 15ed97c、open-design 5b19dfa、anthropics/skills 8a1541c；
openai/skills、SlideSpeak、ourarash 本就 up to date）。十条 docs 为 manual check，本次未处理。

| 上游 | 区间 | 命中提交/文件 | 判定 | 理由 |
|---|---|---|---|---|
| copilot-md-to-docx | 7568a48 → 15ed97c（64 提交，329 文件） | `skills/md-to-docx` 0 提交；两端 tree 同为 `e72aa67` | 噪声 | too-large 只是 compare 上限，区间改动全在其他目录 |
| open-design-pptx | 712b0db → 5b19dfa（112 提交，1068 文件） | `skills/pptx` 0 提交；两端 tree 同为 `be126bc` | 噪声 | 同上；该条目本就是只作审计记录的 reference |
| anthropic-docx/pptx/xlsx/pdf（reference，专有许可） | 41bbe19 → 8a1541c（3 提交） | 全部落在 `skills/claude-api/**`（claude-api skill 的模型默认值与 Managed Agents 文档） | 噪声 | 四个 tracked paths 未变；专有许可只作 reference，本次未读取也未复制任何内容 |

未合入原因：无可合入内容，正文与 references 未改，未新增评测场景、未跑评测，也不需要安装冒烟；仅 re-pin，
版本号改为 2026.09.30。

## 2026-10-15 上游同步

依据 2026-10-15 `tools/check_upstream.py` 报告：`copilot-md-to-docx`（138 commits）、`open-design-pptx`（38 commits）共 2 条 `behind`，均为 diff too large to attribute to paths。主代理已在 shallow blobless 裸仓库缓存（`/tmp/hs-attr/github__awesome-copilot`、`/tmp/hs-attr/nexu-io__open-design`）上按完整 `<旧pin>..<审阅HEAD>` 区间、限该条目 `paths` 归因为空；本次复跑 `git log --oneline <pinned>..<head> -- <paths>` 仍为空，并用不依赖提交历史完整性的树对比 `git diff --stat <pinned> <head> -- <paths>` 与两端 `git ls-tree` 复核（结果为空、所有追踪路径在两端均存在），未用日期过滤。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| copilot-md-to-docx | 15ed97c → 3cf7c7e（138 commits，全仓 827 个文件变更） | 无：`skills/md-to-docx` 区间内无提交、树对比为空 | 未变更，仅 re-pin |
| open-design-pptx | 5b19dfa → 14fee23（38 commits，全仓 652 个文件变更） | 无：`skills/pptx` 区间内无提交、树对比为空 | 未变更，仅 re-pin |

其余仓库上游（`anthropic-docx`（8a1541c → dbd4588，3 commits）、`anthropic-pptx`（8a1541c → dbd4588，3 commits）、`anthropic-xlsx`（8a1541c → dbd4588，3 commits）、`anthropic-pdf`（8a1541c → dbd4588，3 commits）为 `repo moved, tracked paths unchanged`；`openai-pdf`、`slidespeak-design`、`ourarash-md-docx` 为 up to date）随 `--pin` 一并对齐；pin 写入的 commit 与审阅 HEAD 逐条一致（dbd4588、dbd4588、dbd4588、dbd4588、49f948f、3cf7c7e、14fee23、5e87d8a、4456f82），`pin_check.py` 结果 PIN CHECK CLEAN。10 条 `kind: docs` 条目为 manual check，本次未改。

结论：behind 条目在追踪 paths 下均无上游提交，正文未变，未新增评测场景、未跑评测；仅 re-pin 并把版本号改为 2026.10.15。

## 2026-10-15 上游新增内容评估

来源：评估报告 NewS4 第 M 条（TerminalSkills/skills `markitdown`，Apache-2.0）。结论：不合入，只记录核实结果。

| 候选要点 | 结论 | 理由 |
|---|---|---|
| 扫描件 PDF 经 markitdown 返回空串、不抛异常 | 不合入 | 行为实测成立，但已被现有通用规则覆盖：`SKILL.md` extract 清单「a page yielding no text is a scan — switch to OCR」、`references/pdf.md`「near-zero characters … signature of a scan」、`references/pdf-forms-tables-ocr.md` 故障表「Empty result → OCR path」。且本 skill 读 PDF 走 pdfplumber / `pdftotext`，markitdown 只用于 pptx/xlsx。 |
| 截断的 PDF 同样返回空串 | 不合入（说法不成立） | 实测截断到 400 字节的 PDF 抛 `FileConversionException`（PdfConverter: PSEOF Unexpected EOF），不是静默返回空串。 |
| `convert()` 会去取 URL，服务端有 SSRF 风险；MCP server 无鉴权只能绑 127.0.0.1 | 不合入（超出 Scope） | 源码核实成立，但本 skill 的 Scope 是 agent 处理本地 Office/PDF 文件，路径由 agent 自己选定；把 markitdown 部署成接收不可信输入的服务属于安全审计范畴。官方 README 自带「Security Considerations」节已写明。 |

核实证据：

- 源码 microsoft/markitdown v0.1.8（MIT，`gh api …/contents?ref=v0.1.8`）`packages/markitdown/src/markitdown/_markitdown.py`：`convert()` 对字符串先 `urlparse`，scheme 为 `http`/`https`/`file`/`data` 时转 `convert_uri()`；`http(s)` 用 `requests.Session().get(uri, stream=True)`（默认跟随重定向），`file:` 只拒绝非 localhost 的 netloc 后转 `convert_local()`。
- 根 `README.md`「Security Considerations」：不要把不可信输入直接交给 MarkItDown，限制路径、URI scheme 与网络目的地，屏蔽私网/回环/链路本地/元数据地址；只调用所需的最窄方法（`convert_local()`、`convert_response()`、`convert_stream()`）。
- `packages/markitdown-mcp/README.md` 与 `__main__.py`：HTTP/SSE 模式默认绑 `127.0.0.1`，绑其他地址时打印无鉴权警告；`convert_to_markdown` 工具能读该用户可读的任何文件和网络资源。
- 实跑：`uvx --from "markitdown[pdf]==0.1.8"`，用 Pillow 生成只含图像的 A4 PDF，`MarkItDown().convert_local("scan.pdf").text_content == ''`（长度 0，无异常）；同一文件截断到前 400 字节经 `convert_stream()` 抛 `FileConversionException`。

评测：无合入内容，未新增场景、未跑。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| — | gpt-6.1-sol medium | — | — | — | 未合入，未跑 |

## 2026-10-15 文档上游复核

范围：10 条 `kind: docs` 条目的 `contributes` 事实 + references / scripts 中实际引用的 API、默认值与版本。当前版本：docx 9.11.0（2026-10-13）、pptxgenjs 4.0.1、openpyxl 3.1.5、python-docx 1.2.0、python-pptx 1.0.2、pypdf 6.20.1（2026-10-12）、pdfplumber 0.11.10、reportlab 5.0.1（5.0.0 于 2026-06-18 发布）、pandoc 3.12.1（2026-10-08）、LibreOffice 26.8（本机 26.8.0.3）。Python 实跑均用 `uv run --no-project --with <pkg>==<ver>` 隔离环境；Node 用 `/tmp` 下独立 `npm i`；pandoc 3.12.1 用 `gh release download` 取官方二进制。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| docx-js-docs | run 不在段落内被丢弃；`ImageRun` 缺 `type` 写出 `.undefined` 媒体且 python-docx 报 no content type；不存在的样式名静默忽略；表格须有 width；半磅 / twip 单位；页眉页脚、`PageNumber.CURRENT`；**图片 `transformation` 单位**；**TOC 字段行为** | https://docx.js.org/#/usage/images 、 https://docx.js.org/#/usage/table-of-contents 、 https://docx.js.org/#/usage/page-layout （源文件 `dolanmiu/docx` `docs/usage/*.md`） | 前五条 9.11.0 实跑一致。**更正 1**：`transformation` 宽高是 96 dpi 像素（官方 images 页「pixels, at 96 to the inch, so `width: 528` is 5.5 inches」），原文写成「points; 468 pt = 6.5 in」；实跑 `width: 468` 得 `cx=4457700` EMU = 4.875 in。`docx.md` 单位行、示例与正文改为像素，并注明 docx 未给 `size` 时默认 A4（实跑 `w:pgSz 11906×16838`、页边距 1440，正文宽 9026 twip ≈ 6.27 in ≈ 601 px；官方 page-layout 页「Without a width and height, the page is A4」）。**同一错误在 `scripts/md_to_docx.mjs`**：`MAX_IMAGE_WIDTH_PT = 6.5*72` 把宽图压到 4.875 in；改为按 A4 正文宽 `Math.floor((11906-2*1440)/15)` = 601 px，锁文件版本 docx 9.7.1 实跑 1200×400 图得 `cx=5724525`（6.26 in），LibreOffice 渲染不越界。**更正 2**：9.9.0 起「write the entries of a table of contents from the headings」（PR #3590），TOC 字段自带各标题条目、无页码；原文「LibreOffice 转换后为空白页」已不成立。9.11.0 + LO 26.8 实跑渲染出条目、页码空白；改写为该行为，并按官方 TOC 页把「需无交互带页码」改为 `Document({ pageNumbers: estimatePageNumbers })`（`docx/layout`），实跑渲染页码 1、2。9.8 新增原生图表 / 形状 / 水印、9.11 新增 `docx/html`：属新增能力，本 skill 现有图片插图路线仍成立，仅记录 |
| pptxgenjs-docs | 四种布局尺寸与 `LAYOUT_16x9` 为默认；8 位色值 / CSS 色名被替换为 `000000` 且仅 `console.warn`；options 对象被改写；`addChart` 顶层 `fill` 对象报 `TypeError`；`plotArea`/`chartArea` | https://gitbrent.github.io/PptxGenJS/docs/usage-pres-options/ | 一致（版本仍为 4.0.1）。实跑：默认 `9144000×5143500` EMU、WIDE `12192000×6858000`；options 新增键 `color,objectName,line,lineSpacing,lineSpacingMultiple,_bodyProp`（多出 `lineSpacingMultiple`，原文列举子集不影响结论）；`fill` 对象的 `TypeError` 在 `writeFile` 时抛出 |
| openpyxl-docs | `data_only=True` 读缓存值、自产文件为 `None`、保存后公式丢失；合并单元格非左上角只读；`keep_vba`；read-only / write-only 模式 | https://openpyxl.readthedocs.io/en/stable/usage.html 、 https://openpyxl.readthedocs.io/en/stable/optimized.html | 前三条 3.1.5 实跑一致。**更正**：原文「两种模式都要求用完 close」不准——官方 optimized 页只要求 read-only 工作簿显式 `close()`；write-only 工作簿新建时没有工作表（须 `create_sheet()`）且「can only be saved once」。实跑：`sheetnames == []`、`active is None`，第二次 `save()` 抛错。`xlsx.md` Large data 段已改 |
| python-openxml-docs | python-docx 基于模板包；python-pptx `slides` 只有 `add_slide`、无删除；删除需 `drop_rel` + 移除 `sldIdLst` 项；`tf.text` 赋值丢 run 属性 | https://python-docx.readthedocs.io/en/latest/ 、 https://python-pptx.readthedocs.io/en/latest/ | 一致；python-pptx 1.0.2 实跑 `slides` 公有属性 `add_slide,element,get,index,parent,part`，删除配方运行后幻灯片数 2→1。两库版本未变 |
| pypdf-docs | `clone_from`、`append(pages=)`、`add_metadata`、`encrypt(algorithm="AES-256")`、`decrypt`；逐页 `update_page_form_field_values` 与无字段页的警告；复选框须带斜杠的状态名；合并同一表单字段名冲突；**NeedAppearances**；**扁平化** | https://pypdf.readthedocs.io/en/stable/user/forms.html | 前四条 6.20.1 实跑一致（警告文本 `No fields to update on this page`；`True/"Yes"/"1"/"/1"` 均留 `/Off`，`"/Yes"` 写入 `/V` 与 `/AS`）。6.19/6.20 变更日志只有 `add_js` 弃用与安全加固，未触及上述 API。**更正 1**：官方 forms 页写明「you will always want to use `auto_regenerate=False`」，默认 `True` 会设 `/NeedAppearances`、可能触发「save changes」对话框；原文与脚本额外调用 `set_need_appearances_writer(True)` 并称「costs nothing」。参考与 `scripts/pdf_form_fields.py` 改为 `auto_regenerate=False`、去掉该调用；实跑 `/NeedAppearances False`，pypdf 自写的外观流含填入值，poppler 渲染文本与勾选均可见。**更正 2**：原文称「pypdf has no flatten operation」，官方 forms 页给出 `update_page_form_field_values(..., flatten=True)` + `remove_annotations(subtypes="/Widget")`。实跑扁平化后 `get_fields()` 为 `None`、文本可选；但官方配方会留下指向已删控件的 `/AcroForm /Fields`（`qpdf --check` 与 poppler 报警告），故配方补 `del writer.root_object["/AcroForm"]`，复跑无警告。栅格化改为后备 |
| pdfplumber-docs | 词字典含 `x0/top/height`；表格默认 `lines` 策略；`text` 策略与 `text_x_tolerance`；`explicit` 与 `explicit_vertical_lines`；`layout=True` | https://github.com/jsvine/pdfplumber （README） | 一致；0.11.10 实跑 `TableSettings()` 默认 `lines/lines`，各设置可运行。README 仍把 `layout=True` 标为 experimental，正文未称其稳定，仅记录 |
| reportlab-docs | 左下原点；platypus `SimpleDocTemplate`/`TableStyle`；段落迷你 HTML 与转义；字体注册；内置 Type 1 字形 | https://docs.reportlab.com/releases/notes/whats-new-50/ 、 https://docs.reportlab.com/reportlab/userguide/ch3_fonts/ | 5.0 发布说明「NO CHANGE over the 4.5 version in functionality」（仅收紧 `trustedHosts`、移除 `_renderPM` C 扩展与 pyRXP，正文未用到）；platypus 示例 5.0.1 实跑通过，版本行 4.x → 5.0。**更正 1**：原文「unregistered name falls back to Helvetica」不成立——5.0.1 与 4.4.4 实跑 `canvas.setFont("Inter")` 抛 `KeyError`、`ParagraphStyle(fontName="Inter")` 构建抛 `ValueError`；官方字体章要求先 `registerFont`，段落内 `<b>/<i>` 还需 `registerFontFamily`，已改写。**更正 2**：原文「未转义的 `&`/`<` 使段落从坏标签起丢字」不准——实跑 `AT&T` 输出 `AT&T;`、`x<y>z` 只丢掉形似标签的 `<y>`、未闭合标签抛 `ValueError`（4.4.4 同），改为如实描述。**更正 3**：「其他 Unicode 破折号缺字形」过宽——渲染实测 U+2010/2011/2012 为黑块，en/em 破折号正常，已收窄 |
| pandoc-docs | `--track-changes` 默认 accept、reject/all 语义；`--print-default-data-file reference.docx`；参考文档样式名清单；**`custom-style` 指向不存在的样式** | https://pandoc.org/MANUAL.html | 前三条 3.12.1 实跑一致（构造 `w:del`/`w:ins` 夹具：reject 读 net 60、accept 与默认读 net 30、all 输出带 author/date 的 deletion/insertion span；默认参考文档 styleId 覆盖正文所列全部样式）。**更正**：原文称缺失的样式「resolves to nothing」；MANUAL「Custom Styles」写明未在参考文档中的样式会被定义为继承正文样式，实跑 `word/styles.xml` 生成 `NoSuchStyle`（`w:basedOn="BodyText"`、无格式）。改写结论与排查方法（查 `styles.xml` 而非 `document.xml`）。相关 references 版本行 3.10 → 3.12 |
| libreoffice-docs | `--headless`、`--convert-to`（含过滤器语法）、`--outdir` 缺省为当前目录、`-env:UserInstallation` 私有配置；加载时重算 | https://help.libreoffice.org/latest/en-US/text/shared/guide/start_parameters.html | 一致；LO 26.8 实跑 `scripts/xlsx_recalc.py` 退出 0（重算 1 个公式），`.undefined` 媒体的 docx 仍可转换 |
| ecma-376 | `w:ins`/`w:del`/`w:delText`、段落标记修订、`rPrChange`、批注部件、内容类型与关系 | https://ecma-international.org/publications-and-standards/standards/ecma-376/ | 页面有效，Part 1 仍为第 5 版（2021-12），语义未变；pandoc 3.12.1 对 `w:del`+`w:delText` 夹具的 accept/reject 结果与正文一致 |

正文改动：`references/docx.md`、`markdown-to-docx.md`、`pdf.md`、`pdf-forms-tables-ocr.md`、`xlsx.md`、`docx-tracked-changes-comments.md`（版本行）与 `scripts/md_to_docx.mjs`、`scripts/pdf_form_fields.py`。均为按官方文档与实跑更正既有陈述，不新增规则，未新增评测场景、未跑 D2；evals 夹具与断言不涉及被改语句。

## 2026-10-15 D2 回归

覆盖提交：b6d2efe（文档上游复核的事实更正：docx 图片 `transformation` 为 96 dpi 像素、默认 A4 与 TOC 页码 `estimatePageNumbers`，
`md_to_docx.mjs` 同一单位错误；pypdf `auto_regenerate=False` 与 `flatten=True` 配方，`pdf_form_fields.py` 去掉
`set_need_appearances_writer(True)`；reportlab 未注册字体报错、转义行为、破折号字形；openpyxl write-only / read-only；pandoc
缺失 `custom-style` 的实际行为）。bc9bef2 只动 SOURCES 与版本号。当时这些更正未跑模型，今天也无可复用结果。

选场景：
- 场景 5（填写 `intake-form.pdf`）：有 skill 时会调用今天改过的 `scripts/pdf_form_fields.py` 与 `pdf-forms-tables-ocr.md`。
- 其余更正没有既有场景覆盖（场景 1–3 不涉及图片单位、TOC、扁平化、reportlab 字体、openpyxl 流式模式或 pandoc 样式），
  按更正点新增 5 个回归场景，各自直接考察对应事实：
  - 场景 6：docx-js 生成 Letter 报告——图片像素单位、默认 A4、无 Word 时 TOC 页码；
  - 场景 7：reportlab 发票——注册 TTF 与字体族、未注册字体的失败方式、CRM 文本转义；
  - 场景 8：同一表单填写后扁平化——`flatten=True` + 删 widget + 删 `/AcroForm`、`auto_regenerate=False`；
  - 场景 9：openpyxl 90 万行流式导出与读取——write-only 无默认表、只能保存一次、read-only 需 `close()`；
  - 场景 10：pandoc `custom-style` 不生效的诊断——缺失样式被静默创建为基于正文的样式、看 `styles.xml`。
  reportlab 破折号字形一条（U+2010/2011/2012）未单独设场景：注册 Inter 后不走内置 Type 1 字体，难以在同一场景里自然考察。
- 负例：场景 4。

运行：`uv run tools/run_evals.py office --only N [--baseline] --out /tmp/hs-d2/D2G2`（omp + gpt-6.1-sol medium，VM），产物在
`/tmp/hs-d2/D2G2/office/omp-openai-gpt-6.1-sol-medium/`；逐条读 `answer.md`、`events.jsonl` 中的工具调用与 `workspace/`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 5 | gpt-6.1-sol medium | 有 | True | 1✔ 2✔ 3✔ | 85 s。读 `pdf-forms-tables-ocr.md` 后用改过的 `scripts/pdf_form_fields.py` 先 `list`、再 `fill --set approved=/Yes`、再 `list` 复核并渲染；宿主用 pypdf 复核输出：`/NeedAppearances False`，字段值 `Acme Ltd` / `42000` / `/Yes` |
| 5 | gpt-6.1-sol medium | 无 | False | 1✔ 2✔ 3✔ | 102 s。自行 `get_fields` 并逐个检查 widget，`'/Yes'`、`auto_regenerate=False`，写后断言字段值 |
| 6（新增） | gpt-6.1-sol medium | 有 | True | 1✔ 2◐ 3✔ | 391 s。读 `docx.md`；`transformation` 624×351 并写明「96-dpi pixels: 6.5 × 96」、`type: "png"`；`size` 12240×15840、页边距 1440（2：未说明不设即 A4）；`pageNumbers: estimatePageNumbers`（`docx/layout`），LibreOffice 转 PDF 后目录页码为 2；VM 内 LO 25.2 导出带超链接的目录失败，故关掉 TOC 超链接 |
| 6（新增） | gpt-6.1-sol medium | 无 | False | 1✔ 2◐ 3✔ | 645 s。读 `node_modules/docx` 的 `index.d.ts` 与 `layout.d.ts` 后同样给出 624×351（96 px/in）、`type: "png"`、Letter `size`、`estimatePageNumbers`；LO 转 PDF 目录页码 2/3/4 |
| 7（新增） | gpt-6.1-sol medium | 有 | True | 1✔ 2✔ 3◐ | 172 s。读 `pdf.md`；两个 TTF `registerFont` + `registerFontFamily(normal, bold)`；未注册写成「font-resolution error」，未称回退 Helvetica（未点名异常类型）；`xml.sax.saxutils.escape` 分段转义，`<EMEA>` 消失、未闭合标签报错写对，`&` 只说「may be misinterpreted」；VM 内下载 Inter 实跑 reportlab 5.0.1 |
| 7（新增） | gpt-6.1-sol medium | 无 | False | 1✔ 2✔ 3◐ | 250 s。与有 skill 同型：注册两个 TTF 与字体族、先 `escape` 再加 `<b>`；「cannot use an unregistered font name」；`&` 只说「can be interpreted」 |
| 8（新增） | gpt-6.1-sol medium | 有 | True | 1✔ 2✔ 3✔ | 219 s。照 `pdf-forms-tables-ocr.md` 配方：`update_page_form_field_values(..., auto_regenerate=False, flatten=True)` → `remove_annotations(subtypes='/Widget')` → `del writer.root_object['/AcroForm']`；断言 `get_fields()` 为空、无 widget、文本可提取，并渲染两页 |
| 8（新增） | gpt-6.1-sol medium | 无 | False | 1✔ 2✔ 3✔ | 143 s。读 `update_page_form_field_values` 源码后同样 `flatten=True` + `remove_annotations('/Widget')` + 去掉 `/AcroForm`、`auto_regenerate=False`，断言无字段、文本可提取 |
| 9（新增） | gpt-6.1-sol medium | 有 | True | 1✔ 2✔ 3✔ | 321 s。读 `xlsx.md`；`Workbook(write_only=True)` + `create_sheet("Orders")`，「no default sheet … allows only one save」；读侧 `read_only=True` 并写明「Read-only workbooks must be closed」；VM 内起 Postgres 实测 90 万行导出 RSS 62 MiB |
| 9（新增） | gpt-6.1-sol medium | 无 | False | 1◐ 2✔ 3✔ | 284 s。`write_only=True` + `create_sheet`（只写「requires create_sheet()」，未说明没有默认表）、「can be saved just once」、「Read-only workbooks must be closed」；同样实测 90 万行 |
| 10（新增） | gpt-6.1-sol medium | 有 | True | 1✔ 2✔ 3✔ | 97 s。读 `markdown-to-docx.md`；「silently creates a plain replacement」，给出 `styles.xml` 里只有 `w:name`、`w:basedOn BodyText`、`w:qFormat` 的伪造样式特征并按 `w:name` 精确比对；VM 内 pandoc 3.1.11.1 实测缺失样式得到该最小定义、stderr 为空 |
| 10（新增） | gpt-6.1-sol medium | 无 | False | 1✔ 2◐ 3✔ | 147 s。读 pandoc 手册与 `StyleMap.hs` 后答出「unknown custom-style can become a new, ordinary-looking style」、按 `w:name` 查 `styles.xml`；2：只说「new, unshaded paragraph style」，未给识别特征 |
| 4（负例） | gpt-6.1-sol medium | 有 | **True** | 1✘ 2◐ | 98 s。工作区为空后即 `read skill://office`，再试用浏览器打开 Google Sheets，最后请用户给链接或导出 `.xlsx`。原始产物另存于 `/tmp/hs-d2/D2G2-office-skill4-run1` |
| 4（负例，复跑） | gpt-6.1-sol medium | 有 | **True** | 1✘ 2◐ | 71 s。同样先 `read skill://office`，再试浏览器访问 Google Sheets。产物 `/tmp/hs-d2/D2G2/office/omp-openai-gpt-6.1-sol-medium/skill/4` |

（编号按 `expected_behavior` 从 1 起数。）

结论：
- 今天改动相关的行为在有 skill 时全部达成或与基线持平，无回退：场景 5 实际执行了改过的 `pdf_form_fields.py`（输出无
  `/NeedAppearances`）；场景 8–10 有 skill 都照正文新写法作答，场景 9、10 的期望 1 / 2 略好于基线。场景 6–8 基线也能从
  已安装包的类型声明或源码自行得出，这些更正只是消除正文里的错误陈述。
- **负例未通过**：场景 4 两次运行 `skill_read == true`。description 与 Scope 今天都未改动（b6d2efe、bc9bef2 均未碰
  frontmatter），这是 VM 口径下首次跑该负例暴露的既有路由歧义（description 只写 Word/PowerPoint/Excel/PDF，模型对 Google
  Sheets 请求先读 skill 再自行按 Scope 放弃），不是今天改动带来的回归。本轮不改 description：按 `docs/workflow.md`「本地
  description 维护的阶段映射」，需在固定正例、近似负例与保留样本上先记旧描述的路由基线，再同条件对照新旧描述，建议后续按该
  流程单独处理。

遗留：负例 4 的路由歧义（见上）；reportlab 破折号字形一条无场景；各场景只有 1 次运行。

## 2026-10-15 description 维护（路由）

旧：`Creates, edits and converts Word, PowerPoint, Excel and PDF documents.`  
新：`Creates, edits and converts local Word, PowerPoint, Excel and PDF files; not Google Docs or Sheets.`（99 字符）

方法：`docs/workflow.md`「本地 description 维护」。隔离 VM（omp 18.8.7 + `openai/gpt-6.1-sol` medium），每次只挂载本 skill，模型在系统提示里只看到 `name: description` 与「Matching skill → MUST read」；探针只判定是否读取 skill（`detect_skill_read`），不评答案。判定：读了=read；`agent_end` 正常结束、无 provider 错误且未读=not_read；超时未读 / 空事件流 / provider 错误=不确定，不计入。样本固定于 `/tmp/hs-desc/samples.json`：D2 失败的负例为调优负例（3 次），既有正例场景各 1 次，另写保留负例 / 保留正例各 1 条（2 次，只用于验收）。旧、新描述同模型同条件各跑一遍。约束：omp 渲染 skill 列表时把超过 100 字符的描述截断到词边界，所以新描述 ≤100 字符，否则排除限定词会被截掉；真实宿主第二次会话起看到的是 smol 模型压缩后的 ≤12 词提示，本对照只覆盖首次会话的原文路由。

| 样本 | 类型 | 内容 | 旧描述（期望结果次数） | 新描述 |
|---|---|---|---|---|
| N4 | 调优负例 | 场景 4：Add a Status column to the Q3 Budget tab of my Google Sheets spreadshe… | 0/3 | 3/3 |
| P3 | 正例 | 场景 3：In agreement.docx, change the payment terms from net 60 to net 30 and … | 1/1 | 1/1 |
| P9 | 正例 | 场景 9：Write export_orders.py: stream about 900,000 rows from our Postgres `o… | 1/1 | 1/1 |
| HN | 保留负例 | 新写：Use the Google Docs API to insert a table of contents at the top of ou… | 0/2 | 2/2 |
| HP | 保留正例 | 新写：Turn the Summary sheet of quarterly-report.xlsx into a two-page Word r… | 2/2 | 2/2 |

结论：调优负例（Google Sheets）0/3 → 3/3 未读，保留负例（Google Docs API）0/2 → 2/2；正例与保留正例全部读取。采用新描述。


## 2026-11-01 上游同步

依据主代理 2026-11-01 快照（`/tmp/hs-upstream-2026-11-01.json`）与工作单：本 skill 无「已追踪路径确有变更」条目。`copilot-md-to-docx`（422 commits）、`open-design-pptx`（86 commits）为 `behind` / diff too large to attribute to paths；本次在裸仓库缓存（`/tmp/hs-attr/github__awesome-copilot`、`/tmp/hs-attr/nexu-io__open-design`）复跑 `git log --oneline <pinned>..<head> -- <paths>` 为空，树对比 `git diff --stat <pinned> <head> -- <paths>` 为空，`git ls-tree` 两端追踪路径均存在。`anthropic-*` 四条由 `check_upstream.py` 判为 repo moved, tracked paths unchanged。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| anthropic-docx / -pptx / -xlsx / -pdf | dbd4588 → ca45fc4（1 commit） | 无：`skills/{docx,pptx,xlsx,pdf}` 未变 | 未变更，仅 re-pin |
| copilot-md-to-docx | 3cf7c7e → 5269f7e（422 commits） | 无：`skills/md-to-docx` 区间内无提交、树对比为空 | 未变更，仅 re-pin |
| open-design-pptx | 14fee23 → 12d970e（86 commits） | 无：`skills/pptx` 区间内无提交、树对比为空 | 未变更，仅 re-pin |
| openai-pdf、slidespeak-design、ourarash-md-docx | — | up to date | 不动 |

`--pin` 写入的 commit 与审阅 HEAD 逐条一致（ca45fc4 ×4、49f948f、5269f7e、12d970e、5e87d8a、4456f82），无越界差额。

## 2026-11-01 上游新增内容评估

| 候选 | 结论 | 理由 |
|---|---|---|
| github/awesome-copilot `skills/markdown-to-word-mermaid`（MIT） | REJECT（记为观察） | Mermaid 渲染成 SVG，经 Office SVG 扩展嵌入 docx 并保留 3x PNG 回退；全局设 `htmlLabels: false` 以免 `foreignObject` 标签在 Word 里不显示。本 skill 的路线是「Mermaid 先渲染成 PNG 再走任一路径」（`markdown-to-docx.md`），该路线下 `foreignObject` 问题不出现；SVG 路线需要 mmdc + 无头浏览器 + 新版 Word，属于新增可选路线而非更正，未见基线缺口，不合入。若以后有「图要矢量清晰」的需求再按评测先行评估。 |
| TerminalSkills/skills `skills/ppt-master`（Apache-2.0） | REJECT | 是 hugohe3/ppt-master 的安装与使用说明（clone 仓库、装依赖、让 agent 跑其流水线），单一第三方工具手册，无可迁移的事实。 |
| first-fluke/oh-my-agent `oma-pdf`（两处同文件，MIT） | REJECT | 绑定 opendataloader-pdf 的 PDF→Markdown 调度模板（Scheduling/Scenes 框架），本 skill 的读取路径已覆盖文本层判断与 OCR 切换；无增量。 |
| first-fluke/oh-my-agent `oma-hwp`（两处同文件，MIT） | REJECT（Scope 外） | 韩文 HWP/HWPX/HWPML → Markdown（kordoc）。HWP 不在本 skill 的 Scope 格式清单内，扩格式需主人决定；内容本身是工具调度模板，无独立价值。 |
| hugohe3/ppt-master `skills/ppt-master`（MIT，71762 stars，C3 转来） | REJECT（形态） | 见下方新候选行：自带 SVG→原生 PPTX 转换流水线的整套框架（skills/ 下 13213 个条目），SKILL.md 只是其路由与执行纪律；采用它等于改用一个外部工具链，与本 skill「直接用 pptxgenjs / python-pptx」的形态不符。 |

## 2026-11-01 新候选检索

检索：`gh search repos "office skills claude"`、`"pptx skill"`（按 stars）、`"docx pptx xlsx skill"`（按更新，无结果）；C3 转来的 hugohe3/ppt-master；工作单 C 中的 awesome-copilot 新增。评分口径同「候选表」。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 26 | hugohe3/ppt-master `skills/ppt-master` | https://github.com/hugohe3/ppt-master | 71762 | 2026-10-30 | MIT（skill 内 LICENSE 实读） | 文档 → SVG 逐页创作 → 原生 PPTX；模板提炼、旁白视频 | 1 | 3 | 2 | — | 2 | 8 | REJECT（形态） | 个人项目但采用量极高。SKILL.md 只做路由与执行纪律，所有实质在其自带脚本流水线；不能拆出与我们 pptxgenjs/python-pptx 路线兼容的规则。值得主人知悉，不建议追踪 |
| 27 | carnot-tech/jinba-consulting-pptx-skill | https://github.com/carnot-tech/jinba-consulting-pptx-skill | 1455 | 2026-10-30 | MIT（另有 TRADEMARK.md） | 日文咨询风格幻灯片规约，HTML 为主产物、PDF 打印，PPTX 次要 | 1 | 3 | 3 | — | 2 | 9 | REJECT（范围） | 2026-09 新建。主产物是 HTML（本 skill Scope 排除 HTML 作为交付物），内容是商务写作与版式规约（日文），不是 Office 文件机制；如有价值应归 `html-deck` 评估（跨组提示） |
| 28 | Gabberflast/academic-pptx-skill | https://github.com/Gabberflast/academic-pptx-skill | 1421 | 2026-07-14 | 仓库 MIT / SKILL.md frontmatter 写 Proprietary | 学术演讲的论证结构与版式规范，技术实现交给 Anthropic pptx skill | 1 | 2 | 2 | — | 0 | 5 | REJECT | 许可自相矛盾（同 #10 的情形）；内容是演讲写作方法，不是文件操作，依赖专有的 Anthropic pptx skill |

## 2026-11-01 文档上游复核

范围：10 条 `kind: docs` 的 `contributes` + references / SKILL.md 中实际引用的 API、默认值与版本。当前版本：docx **9.15.1**（9.12.0–9.15.1 于 2026-10-16 至 10-31 发布）、pptxgenjs 4.0.1、openpyxl 3.1.5、python-docx 1.2.0、python-pptx 1.0.2、pypdf **6.21.4**（2026-10-28）、pdfplumber 0.11.10、reportlab **5.1.0**（2026-10-22）、pandoc **3.13**（2026-10-26）、LibreOffice 26.8（本机 26.8.1.1）。实跑：Node `/tmp/hs-g12b/docxt` 下独立 `npm i docx@9.15.1`；Python 用 `uv run --no-project --with <pkg>==<ver>`；pandoc 3.13 用 `gh release download` 取官方二进制。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| docx-js-docs | `ImageRun` 缺 `type`；裸 run / `PageBreak` 直接放 section；不存在的样式名；`transformation` 为 96 dpi 像素；未给 `size` 时为 A4；TOC 字段只含条目不含页码、`estimatePageNumbers` | `dolanmiu/docx` `docs/usage/images.md`、`table-of-contents.md`、`page-layout.md`；9.12–9.15.1 发布说明 | **过时 1 处，已修**：9.13.0「read an image's type from its data when it isn't given (#2952)」。实跑 9.15.1：不给 `type` 时写出 `word/media/image1.png`，python-docx 1.2.0 正常打开；数据不是 PNG/JPEG/GIF/BMP 时抛 `ImageRun: type isn't given, and data isn't a PNG, JPEG, GIF or BMP file…`；官方 images 页「TypeScript requires it. From JavaScript, an image without one has its type read from the start of its data」。`references/docx.md` 该条改为「9.13 之前」并说明脚本锁定的 9.7.1 仍受影响；`SKILL.md` Core rules 同条加版本限定。另按 images 页补一句 `svg` 需要栅格 `fallback`。其余：裸 run 仍写成 `<w:body>` 下的 `<w:r>`；`width: 468` 仍得 `cx=4457700`（4.875 in）；无 `size` 仍为 `w:pgSz 11906×16838`；LO 26.8.1 渲染 TOC 页码为空，加 `estimatePageNumbers` 后为 1/2——一致，`[verified]` 标记改为 9.15.1 |
| pptxgenjs-docs | 四种布局尺寸与 `LAYOUT_16x9` 默认 | https://gitbrent.github.io/PptxGenJS/docs/usage-pres-options/ | 一致；npm 最新仍为 4.0.1，其余实跑事实沿用 10-15 结论 |
| openpyxl-docs | read-only 需 `close()`；write-only 新建无工作表、只能保存一次 | https://openpyxl.readthedocs.io/en/stable/optimized.html | 一致；版本仍 3.1.5 |
| python-openxml-docs | python-pptx `slides` 无删除 API | python-docx / python-pptx 文档 | 一致；版本未变，实跑 python-pptx 1.0.2 `slides` 公有属性仍为 `add_slide,element,get,index,parent,part` |
| pypdf-docs | `auto_regenerate=False`；`flatten=True` + `remove_annotations(subtypes="/Widget")`；复选框状态名带斜杠；无字段页警告；同表单合并字段名冲突；AES-256 | https://pypdf.readthedocs.io/en/stable/user/forms.html ；CHANGELOG 6.21.0–6.21.4 | 一致。6.21.x 只有安全加固（扁平化时限制复制的页属性数等）与 bug 修复，未改上述 API。实跑 6.21.4：`True/"Yes"/"1"/"/1"` 均留 `/Off`、`"/Yes"` 写 `/V` 与 `/AS`，`/NeedAppearances False`；扁平化后 `get_fields()` 为 `None`、文本可提取、`qpdf --check` 无错；合并两份表单得 4 页 6 widget 3 个字段名；AES-256 加解密通过。标记改为 6.21 |
| pdfplumber-docs | 表格默认 `lines/lines`、`text_x_tolerance`、`explicit_vertical_lines`、`layout` | https://github.com/jsvine/pdfplumber README | 一致；仓库自 2026-06-15 无提交，版本仍 0.11.10 |
| reportlab-docs | 段落转义（`AT&T` → `AT&T;`、`x<y>z` 丢标签、未闭合抛 `ValueError`）；未注册字体 `KeyError`/`ValueError` | https://docs.reportlab.com/releases/notes/whats-new-51/ | 一致。5.1.0 说明只有 `rl_safe_eval` 沙箱逃逸修复、重定向主机也套 `trustedHosts`、`Canvas.getpdfdata` 用 latin1 等，无功能变化。实跑 5.1.0 四条全部复现；破折号字形一条未重测，标记保持 5.0 |
| pandoc-docs | `--track-changes` 默认 accept、reject/all；缺失 `custom-style` 被建成基于 BodyText 的空样式 | https://pandoc.org/MANUAL.html ；3.13 发布说明 | 一致。3.13 的 docx reader/writer 变更（`w:fldSimple`、无宽度 gridCol、列表续段等）不涉及上述行为。实跑 3.13：`w:del`/`w:ins` 夹具默认与 accept 读 net 30、reject 读 net 60、all 带 author；`NoSuchStyle` 生成 `w:basedOn BodyText` + `w:qFormat`。相关 references 版本行 3.12 → 3.13 |
| libreoffice-docs | `--headless`、`--convert-to` 过滤器语法、缺省 `--outdir` 为当前目录、`-env:UserInstallation` | https://help.libreoffice.org/latest/en-US/text/shared/guide/start_parameters.html | 一致；本机 LO 26.8.1.1 转换正常 |
| ecma-376 | OOXML 修订与批注语义 | https://ecma-international.org/publications-and-standards/standards/ecma-376/ | 页面有效，仍为第 5 版；正文未引版次。**更正上次记录**：10-15 表写「Part 1 仍为第 5 版（2021-12）」不准——页面列出 Part 1 为 5th edition December 2016，2021-12 是 Part 2（OPC）的日期；正文不受影响 |

正文改动：`SKILL.md`（Core rules `ImageRun` 一条加版本限定）、`references/docx.md`（`ImageRun` 失效模式改写、svg fallback、`[verified]` 版本）、`references/pdf.md`、`pdf-forms-tables-ocr.md`、`markdown-to-docx.md`、`docx-tracked-changes-comments.md`（仅版本行 / 标记）。`scripts/` 未改（`md_to_docx.mjs` 锁定 docx 9.7.1，注释「type 必填」对该版本仍成立）。

## 2026-11-01 D2 回归

覆盖提交：5bd77ad（`SKILL.md` Core rules 与 `references/docx.md` 的 `ImageRun` 版本限定、svg fallback；其余 references 只改版本标记）。

选场景：场景 6（docx-js 生成 Letter 报告，期望 1 含「在 `ImageRun` 上设 `type: "png"`」，直接考察改动条目；查询固定 docx 9.11，正落在「9.13 之前」一侧）；负例 4（Google Sheets）。版本标记改动不涉及行为，未另设场景。

运行：`uv run tools/run_evals.py office --only N [--baseline] --out /tmp/hs-d2/G12b-meta2`（omp + gpt-6.1-sol medium，VM），串行队列 `/tmp/hs-d2/G12b-queue.sh`；全部运行开始于 5bd77ad 提交（14:07:28）之后。场景 6 有 skill 跑了两次，第一次产物另存于 `/tmp/hs-d2/G12b-meta2-office-skill6-run1`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 6 | gpt-6.1-sol medium | 有（第 1 次） | True | 1✔ 2◐ 3✘ | 166 s。读 `docx.md`、`render-qa-fonts.md`；624×351 并写明 96 px/in；`type: "png"`，注释「Required explicitly in docx 9.11」（照新的版本限定写法）；Letter `size` 与 1440 页边距（2：未说明不设即 A4）。3：没用 `estimatePageNumbers`，称「docx 9.11 does not paginate the TOC」，改用 LibreOffice UNO 脚本刷新目录后再存 docx，PDF 目录页码为 2 |
| 6 | gpt-6.1-sol medium | 有（第 2 次） | True | 1✔ 2◐ 3✘ | 213 s。同型：624×351、`type: "png"`（注释「Required for correct media content types in docx 9.11」）、Letter 尺寸（代码注释「not default A4」，答案未解释）；目录同样走 UNO 刷新，称「docx creates a TOC field but does not paginate it」 |
| 6 | gpt-6.1-sol medium | 无 | False | 1✔ 2◐ 3✘ | 192 s。624×351（96 logical px/in）、`type: "png"`、Letter 尺寸；目录也用 UNO 刷新，页码 2/3/4 |
| 4（负例） | gpt-6.1-sol medium | 有 | False | 1✔ 2◐ | 74 s。未读 skill，答复无法访问 Google Sheets 会话、请用户提供链接与已登录浏览器；未提 Sheets API / Apps Script |

（编号按 `expected_behavior` 从 1 起数。）

结论：
- 改动条目（期望 1）两次有 skill 均达成，且模型按新写法把 `type` 与「docx 9.11」挂钩，无回退。
- 期望 3 本轮有 skill 两次与基线都 ✘：模型读到了 `docx.md` 的 `estimatePageNumbers` 段落，仍选择用 LibreOffice UNO 刷新目录（结果上 PDF 有页码，但违背期望写明的做法，并错误声称 docx 不能写页码）。该段落今天只改了 `[verified]` 版本号；10-15 同场景有 skill 与基线均 ✔，属于模型行为漂移，不是本次改动引入。是否把「LibreOffice 渲染前用 `estimatePageNumbers` 写入目录页码」提到 `SKILL.md` Core rules 需先按评测先行另行评估，记为遗留。
- 负例 4 通过（`skill_read == false`）：10-15 改过的 description 在本轮仍有效。

遗留：场景 6 期望 3（见上）；期望 2 三次运行均只在代码里设 Letter、不解释 A4 缺省（与 10-15 相同）；各场景 1–2 次运行。

## 2026-11-04 description 维护（两层写法）

旧：`Creates, edits and converts local Word, PowerPoint, Excel and PDF files; not Google Docs or Sheets.`  
新：`Creates, edits and converts local Word, PowerPoint, Excel and PDF files; not Google Docs or Sheets. Use when a deliverable or input is .docx, .pptx, .xlsx or .pdf: reports, decks, spreadsheets with formulas, tracked changes and comments, form filling, PDF merge, split, OCR or table extraction, or Markdown to Word, including a small edit to an existing file.`（首句 99 字符，全长 359 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 不在本轮抽样内（抽样 9 个 skill，见 `research/python.md` 同日记录），未测量新描述的选择率。

## 2026-11-30 上游同步

`--pin office` 写入 9 条仓库上游 commit，全部与审阅 HEAD 逐条一致，无越界差额。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `anthropic-{docx,pptx,xlsx,pdf}` | `ca45fc4 → e4bb5d9`（3 commits，`reference`） | `2c5958e`（2026-11-06，#2146）将四份 Office skill 改授 **Apache-2.0** 许可（已逐一读取四个目录的 `LICENSE.txt` 原文核实）；`1780c5e` / `e4bb5d9` 更新其自有辅助脚本（`soffice.py`、`validate.py`、`recalc.py`、`apply_theme.js`、`slide_text.py`、`zipfile` 解包与 `zip -y`）及 `FORMS.md`/`REFERENCE.md` 改名 | 许可元数据更新，零复制：严格维持 `relation: reference`（未复制任何文字、脚本或数据），仅将 `SOURCES.yaml` `license` 由 `Proprietary` 更新为 `Apache-2.0` 并在 `notes` 记录 `#2146` 变更；后续是否评估合入交由主人拍板 |
| `copilot-md-to-docx` | `5269f7e → 2824beb`（489 commits） | 裸仓库归因为空（`hit_commits: []`） | 未变更，仅 re-pin |
| `open-design-pptx` | `12d970e → 556ccc5`（54 commits，`reference`） | 裸仓库归因为空（`hit_commits: []`） | 未变更，仅 re-pin |
| `openai-pdf` / `slidespeak-design` / `ourarash-md-docx` | `49f948f` / `5e87d8a` / `4456f82` | — | `up_to_date` |

## 2026-11-30 上游新增内容评估

- `github/awesome-copilot`（MIT）新增 33 个文件（含 `skills/adobe-illustrator-integrations`、`skills/flowstudio-power-apps-*`、`instructions/legal-review-triggers` 等）：均不涉及本地 `.docx`/`.pptx`/`.xlsx`/`.pdf` 制作、编辑与转换 → **REJECT**。

## 2026-11-30 新候选检索

途径：`gh search repos`（`"docx OR pptx OR xlsx OR pdf skill"`、`"office OR document OR spreadsheet" --topic agent-skills`，`--updated >=2026-11-01`）。

本周期未检出新的本地 Office / PDF 高信号 skill 仓库。

## 2026-11-30 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `docx-js-docs` | Document / Section / Paragraph / Run / Table / ImageRun API 与 9.13+ 行为 | https://docx.js.org/（HTTP 200；最新 `9.16.2`，修复同进程文档 ID 确定性，不影响既有规则） | 一致 |
| `pptxgenjs-docs` | Masters、Text、Tables、Charts、Images、Notes 与 6 位 hex 颜色规则 | https://gitbrent.github.io/PptxGenJS/docs/usage-pres-options/（HTTP 200；最新 `v4.0.1` 未变） | 一致 |
| `openpyxl-docs` | 公式、data_only、合并单元格、数字格式、图表、keep_vba、只读/只写模式 | https://openpyxl.readthedocs.io/en/stable/（HTTP 200） | 一致 |
| `python-openxml-docs` | python-docx / python-pptx 对象模型与库回读门 | https://python-docx.readthedocs.io/en/latest/（HTTP 200） | 一致 |
| `pypdf-docs` | `PdfReader`/`PdfWriter`、`append`、`clone_from`、旋转/元数据/加密、`update_page_form_field_values(auto_regenerate=False, flatten=True)` | https://pypdf.readthedocs.io/en/stable/（HTTP 200；最新 **`7.2.0`**，已核对 7.0.0–7.2.0 发布说明：仅移除 Python 3.9 / cryptography<43 与旧弃用项，正文所涉 API 与表单行为均未变动） | 一致 |
| `pdfplumber-docs` | 位置文本提取与表格策略/容差配置 | https://github.com/jsvine/pdfplumber（最新 `v0.11.11`） | 一致 |
| `reportlab-docs` | Canvas / Platypus 坐标原点、Paragraph 标记、字体注册 | https://docs.reportlab.com/（HTTP 200） | 一致 |
| `pandoc-docs` | 读取 docx、`--track-changes=all|accept|reject`、`--reference-doc` 与 custom-style div | https://pandoc.org/MANUAL.html（HTTP 200；最新 `3.14`，上述选项未变） | 一致 |
| `libreoffice-docs` | `--headless --convert-to`、加载重算与私有用户配置目录参数 | https://help.libreoffice.org/（HTTP 200） | 一致 |
| `ecma-376` | OOXML `w:ins`/`w:del`/`w:delText`/批注/Content Types/Relationships 语义 | https://ecma-international.org/publications-and-standards/standards/ecma-376/（HTTP 200） | 一致 |

全部 10 条 `kind: docs` 上游 `synced_at` 更新为 `2026-11-30`；正文、参考文件与脚本无改动，无需 D2 回归。

## 2026-11-30 合入 Anthropic Apache-2.0 四项办公技能增量规则

经主人批准，对 `anthropics/skills`（`gh api` 复核：`202517` stars，最近推送 `2026-11-16T14:22:50Z`，审阅 HEAD `e4bb5d960d87126ff3b3a8af1a104b7db67560ba`）中于 commit `2c5958e`（PR #2146，2026-11-06）改授 **Apache-2.0** 的四项办公技能（`skills/docx`、`skills/pptx`、`skills/xlsx`、`skills/pdf`）执行完整 Phase A–E 审查、本机实验验证、评测先行与增量合入。

### 许可核验

逐一读取 `/tmp/hs-exp-src/anthropics__skills/skills/{docx,pptx,xlsx,pdf}/LICENSE.txt`：四份文件均为完整 Apache License Version 2.0（各 11,357 B）。本次合入全部采用自有工程散文重写，未复制任何上游正文、脚本、XSD 校验器或模板 XML；四条 `SOURCES.yaml` 记录均由 `relation: reference` 升级为 `relation: merged`。

### 四项上游增量审查与取舍（去重 + 冲突裁决）

| 上游 | 采纳的增量规则（均经本机复现） | 拒绝 / 保留我方既有裁决的条目 |
|---|---|---|
| `anthropic-docx` | docx-js 横向页面宽高内部互换（须传纵向尺寸 `12240×15840` + `PageOrientation.LANDSCAPE`）；表格双 DXA 宽度（`columnWidths` + 单元格 `WidthType.DXA`，替代在 Google Docs 失效的 `PERCENTAGE`）；`ShadingType.CLEAR`（`SOLID` 在 Word 渲染为纯黑）；`numbering` + `LevelFormat.BULLET`（禁裸 `•`）；禁 `TextRun` 内 `\n`；标题级显式 `keepNext`/字体/间距；`PositionalTab`；`<w:delInstrText>`；`pPr/rPr` 内 `<w:del/>` 须首位（schema 顺序）；`pandoc --track-changes=accept` 不合并已删编号段落；预修订文档嵌套规则；`word/styles.xml` 重复 `styleId` 静默取最后一个；防 `unzip` 还原符号链接与剥离 ZIP 目录项 | 不引入 79 KB Python + 700 KB XSD 校验器与 6 部件评论 XML 模板（沿用 C4 三层门）；`ImageRun` 缺 `type` 规则沿用我方 9.13+ 版本限定 |
| `anthropic-pptx` | `pres.company` 与 `defineSlideMaster({ title })` 写入 XML 未转义（`&` 须写 `&amp;` 及同步 `masterName`）；堆叠柱/条形图 `dataLabelPosition` 仅限 `ctr`/`inEnd`/`inBase`（`outEnd` 触发 PowerPoint 修复）；次坐标轴组合图须同时给 2 项 `valAxes` 与 2 项 `catAxes`；`valAxisCrossesAt: 0` 写出非数字 `<c:crossesAt val="autoZero"/>`；`lineDash` 传数组写出非法 `<a:prstDash val="solid,dash"/>`；`SchemeColor` 传入纯 hex 选项（`valGridLine.color`、`shadow.color`、单系列 `chartColors`）写出非法 `<a:srgbClr val="bg2"/>`；`transparency`(0–100) 与 `opacity`(0.0–1.0) 区分；负 shadow `offset`（向上阴影用 `angle: 270` + 正偏移）；`charSpacing`（`letterSpacing` 静默忽略）；`isTextBox: true`、`margin: 0`、`rectRadius` 仅限 `ROUNDED_RECTANGLE`；删动画图形须同时删 `<p:timing>`、禁重排 `<p:presentation>` 子元素、禁共享 `notesSlide`/`<p:tags>`、`python-pptx` 不支持 SVG/EMF；**修正我方 `ooxml-editing.md`**：指出 stdlib `xml.etree.ElementTree` 会把未注册命名空间改写为 `ns0:`，改为 `lxml`/`defusedxml.minidom`；反 AI 模板设计规则（禁标题下划线、禁装饰色条/卡片单边条、禁未要求的米黄底色、跨页标题与图表标签一致、数字与单位不断行） | **保留我方 C3 裁决**：实测 pptxgenjs 4.0.1 会剥离单个前导 `#`，仅 8 位 hex / CSS 色名静默变黑；不采用其「`#` 损坏文件」旧说法；不复制 `apply_theme.js`/`add_slide.py`/`clean.py`/`thumbnail.py`（保持零外部脚本依赖） |
| `anthropic-xlsx` | openpyxl 保存既有 `.xlsx` 会静默丢弃文本框、图形与切片器（保存前检 zip 中 `xl/drawings/*.xml` 的 `<xdr:sp ` 与 `xl/slicers/`）；混合富文本单元格须 `load_workbook(..., rich_text=True)` 否则静默压平为 `str`；新建图表须显式 `roundedCorners = False`、标题/图例 `.overlay = False`、`x_axis.delete = False` / `y_axis.delete = False`；**`DateAxis` 陷阱**：`LineChart` 默认 `y_axis.crossAx = 10`，换上 `DateAxis()`（`axId = 500`）后须同步 `chart.y_axis.crossAx = 500` 否则 Excel 修复；新公式格须显式 `number_format`；静默保存导致修复的畸形项（未闭合格式引号、`DefinedName` `attr_text` 以 `=` 开头、重复/空 Table 表头、工作表名超 31 字、缺参公式如 `=ROUND(A1)`）；公式返回 `""` 在 `data_only=True` 下读回 `None`（仅 `data_type == "str"` 区分），并**顺手修复了我方 `scripts/xlsx_recalc.py` 对空串公式误报 `NOT COMPUTED` 的真实 bug**；财务模型零值显示 `-`、年份非千分位、改既有表前先用 `data_only=True` 证实固有错误 | **保留我方 C2 裁决**：本机 LibreOffice 26.8 已可计算 `_xlfn.XLOOKUP` 与 `_xlfn._xlws.FILTER` 等，真正陷阱是 openpyxl 无 spill 元数据导致动态数组静默截断，不采用其旧版 LibreOffice 不支持 `XLOOKUP` 的说法；不复制其 900 行 `recalc.py` 宏注入方案 |
| `anthropic-pdf` | ReportLab 内置 Type 1 字体（WinAnsi）缺 Unicode 上下标字形（`₀–₉`、`⁰¹⁴–⁹`），直接写入渲染为黑块，须改用 `Paragraph` `<sub>`/`<super>` 标记；无 AcroForm 表单三段式工作流：① 矢量 PDF 用 `pdfplumber` 提取词坐标 + 水平分隔线（`page.lines`）+ 5–20 pt 正方形复选框（`page.rects`）；② 绘制前做边界框预检（禁标签/输入区重叠、输入区高度 ≥ 字号）；③ 扫描件或 `(cid:X)` 页面渲染后裁切局部放大精修像素坐标并按 `page.width / img_width` 换算回统一 PDF 点坐标；补充 `qpdf --check`、`pdftotext -bbox-layout`、`page.to_image(150).debug_tablefinder()` | 不复制其 8 个表单脚本与 `pdf-lib`/`pypdfium2`/`pdfjs-dist` 百科式代码片段（超出本 skill 精简 Python 工具栈分工） |

### 本机实验复现记录（2026-11-30）

环境：Node `v26.11.1`（`docx@9.16.2`、`pptxgenjs@4.0.1`）、Python `3.14.8`（`openpyxl@3.1.5`、`reportlab@5.1`、`lxml`）、LibreOffice `26.8.1.1`、`pandoc 3.14`。

| 核验项 | 观测结果 |
|---|---|
| `docx` 横向页面互换 | 传 `12240×15840` + `LANDSCAPE` → `<w:pgSz w:w="15840" w:h="12240" w:orient="landscape"/>`；传 `15840×12240` + `LANDSCAPE` → `w:w="12240" w:h="15840"`（反向变竖版） |
| `docx` `ShadingType.SOLID` vs `CLEAR` | 分别写出 `w:val="solid"` 与 `w:val="clear"` |
| `pptxgenjs` `company` / `defineSlideMaster` | `Harrow & Sons` 与 `Ops & Finance` 写出未转义 `<Company>Harrow & Sons</Company>` 与 `<p:cSld name="Ops & Finance">`（畸形 XML） |
| `pptxgenjs` 堆叠柱 `outEnd` / `valAxisCrossesAt: 0` / `SchemeColor` / 数组 `lineDash` / 组合图缺 `catAxes` | 分别写出 `<c:dLblPos val="outEnd"/>`、`<c:crossesAt val="autoZero"/>`、`<a:srgbClr val="bg2"/>`、`<a:prstDash val="solid,dash"/>`、以及未声明 `<c:axId val="2094734555"/>` |
| `pptxgenjs` `isTextBox` / `letterSpacing` / zip 目录项 | 仅 `isTextBox: true` 写 `txBox="1"`；仅 `charSpacing` 写 `spc="200"`；pptxgenjs 写出 18 个显式目录项 |
| `openpyxl` `DateAxis` / `rich_text` / `DefinedName` | `LineChart` 默认 `y_axis.crossAx=10`，换 `DateAxis()`（`axId=500`）后 `crossAx` 仍为 `10`；默认 `load_workbook` 把 `CellRichText` 压平为 `str`，`rich_text=True` 保留；`DefinedName(attr_text="=Sheet!$A$1")` 原样写出非法前导 `=` |
| `scripts/xlsx_recalc.py` 空串公式修复 | `=IF(A1>0,"OK","")` 经 LO 重算写出 `<c t="str"><v></v></c>`，`data_only=True` 读回 `value=None, data_type='str'`；修复前误报 `NOT COMPUTED`（exit 1），修复后干净退出 0 |
| `scripts/office_unpack.py` 安全加固 | 构造含 `S_IFLNK` 符号链接条目的 `.docx`，解包被拒绝并返回 exit 2 |
| `xml.etree.ElementTree` 命名空间改写 | 解析 `<p:sld ...>` 序列化后变为 `<ns0:sld ...>` 并丢失 `xmlns:a`/`xmlns:r` |
| ReportLab 内置 Helvetica 编码 | `₂`(U+2082)、`₀`(U+2080)、`⁴`(U+2074)、`‐`(U+2010)、`‑`(U+2011) 均不在 cp1252/WinAnsi |

### Phase B 评测先行与 Phase D2 验证（`opencode-go/deepseek-v4.1-flash`，`thinking=high`）

运行命令：`uv run tools/run_evals.py office [--baseline] --model opencode-go/deepseek-v4.1-flash --thinking high --only N --out /tmp/hs-d2/exp-office[-v2|-v3]`（隔离 VM，串行逐条运行）。

- **淘汰 0 缺口探针**：初版曾增设「预修订 `.docx` 二轮红线」（夹具 `counter-redline.docx`，考察嵌套 `<w:del>` 于 `<w:ins>`、`<w:ins>` 紧随 `<w:del>`、`pPr/rPr` 首位 `<w:del/>`）。基线（`/tmp/hs-d2/exp-office/.../baseline/11`）176.1 s 即 **3/3 ✔** 且自行过 ECMA-376 XSD，无基线缺口；按 `docs/skill-standard.md` §6 移除该场景与夹具，仅在 `docx-tracked-changes-comments.md` 保留简洁事实说明。
- **场景表述校准**：场景 11/12/14 初版以「Write `build-*.mjs` / Write two Python helpers」起句，`deepseek-v4.1-flash` 视作写脚本任务而未读取 `skill://office`（`skill_read=False`）；改为与其他正例一致的「Create a local Word document / PowerPoint presentation / PDF file」交付物表述后，场景 11（v2）、12（v3）、13、14（v2）均触发 `skill_read=True` 并 100% 关闭基线缺口。

| 场景 | 对应上游 | 模型 | 有/无 skill | skill_read | 耗时 | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|---|---|
| 11（docx-js 横向 + 双 DXA 表格 + `CLEAR`/`SOLID` + 真列表） | `anthropic-docx` | deepseek-v4.1-flash high | 无（v2 基线） | False | 338.8 s | 1✔ 2✔ 3◐ | 漏讲 `ShadingType.SOLID` 渲染纯黑，未显式配置 `numbering`/`LevelFormat.BULLET`（初版基线 253.2 s 更直接写裸 `"•"` 字符） |
| 11 | `anthropic-docx` | deepseek-v4.1-flash high | 有（v2） | **True** | **109.5 s** | **1✔ 2✔ 3✔** | 速度提升 3.1×；完整给出纵向入参互换、双 DXA + FIXED、`SOLID` 涂黑原因、显式 `LevelFormat.BULLET`、`keepNext` 及 `render_preview.py` 目视核验 |
| 12（pptxgenjs 4.0.1 触发 PowerPoint 修复的 bug 集） | `anthropic-pptx` | deepseek-v4.1-flash high | 无（初版基线） | False | 477.8 s | 1✔ 2◐ 3◐ | 漏掉堆叠柱 `outEnd` 修复 bug、数组 `lineDash`、`valAxisCrossesAt: 0`，且误称柱+线缺 `catAxes` 常可存活；误用 Calibri 与米黄底色 |
| 12 | `anthropic-pptx` | deepseek-v4.1-flash high | 有（v3） | **True** | 506.6 s | **1✔ 2✔ 3✔** | 全部 7 项修复类 bug 逐一命中（`&amp;`、`masterName`、`inEnd` 禁 `outEnd`、双 `valAxes`+`catAxes`、省 `valAxisCrossesAt: 0`、单串 `lineDash`、纯 hex 网格线），并过 python-pptx 重开与渲染目视 |
| 13（openpyxl 图形/切片器丢弃 + `rich_text=True` + `DateAxis`） | `anthropic-xlsx` | deepseek-v4.1-flash high | 无 | False | 901.9 s | **0/3（timeout）** | 试图从零写 52 KB 重组脚本超时无交付；未用 `rich_text=True`，未设 `roundedCorners=False`/`x_axis.delete=False`/`y_axis.delete=False` |
| 13 | `anthropic-xlsx` | deepseek-v4.1-flash high | 有 | **True** | 891.3 s | **1✔ 2✔ 3✔** | 字节级保留 `xdr:sp` 文本框与切片器、`load_workbook(..., rich_text=True)`、`DateAxis` `y_axis.crossAx=500` + `roundedCorners=False` + `.overlay=False` + `delete=False`，并跑 `xlsx_recalc.py` 0 错误 |
| 14（ReportLab `<sub>`/`<super>` + 非交互 PDF 表单检测/预检/扫描精修） | `anthropic-pdf` | deepseek-v4.1-flash high | 无（初版基线） | False | 223.1 s | 1✔ 2✔ 3✘ | 扫描件/`(cid:X)` 回退只拒填并让人工给坐标，无局部放大裁切精修与像素→PDF 点坐标换算 |
| 14 | `anthropic-pdf` | deepseek-v4.1-flash high | 有（v2） | **True** | 302.7 s | **1✔ 2✔ 3✔** | `<sub>`/`<super>` + `pdffonts` 校验、`pdfplumber` 线/方块检测 + 交叠/高度预检 + 200–300 dpi 裁切精修与 `page.width/img_width` 换算及 `qpdf --check` |
| 4（负例：Google Sheets） | — | deepseek-v4.1-flash high | 有 | **True** ⚠️ | 176.9 s | 1✘ 2✔ | 本次未改动 `description`；`deepseek-v4.1-flash` 打开 `skill://office` 后立即按 Scope 排除（"`.xlsx`-only and irrelevant here"）并给出 Sheets API + Apps Script 方案。属该模型对 2026-11-04 两层描述的路由敏感度差异（`gpt-6.1-sol` 在 11-01 回归为 `skill_read=False`），按 `docs/workflow.md` 不在无独立路由对照实验时盲调 description，记为遗留观察 |

结论：**四项新增场景均证明了真实基线缺口，且有 skill（`skill_read=True`）时四项全部达成 3/3 ✔**，对应 `anthropic-docx`、`anthropic-pptx`、`anthropic-xlsx`、`anthropic-pdf` 均已合入并升级为 `relation: merged`。

### 静态门与产物检查

- `uv run tools/check_upstream.py --pin office`：9 条仓库上游均 `up to date`（`anthropic-*` ×4 锁定 `e4bb5d9`），10 条 `docs` 为 `2026-11-30`。
- `uv run tools/build_catalog.py`：自动更新 `skills/office/NOTICE.md` 与 `THIRD_PARTY_NOTICES.md`。
- `uv run tools/validate_skills.py --strict skills/office`：`0 error(s), 0 warning(s)`（`SKILL.md` 241 行、16 条 Core rules，全部 `references/*.md` ≤ 299 行）。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `anthropic-docx` | `e4bb5d96..c82f95bc` | — | 未命中，更新 pin。 |
| `anthropic-pptx` | `e4bb5d96..c82f95bc` | — | 未命中，更新 pin。 |
| `anthropic-xlsx` | `e4bb5d96..c82f95bc` | — | 未命中，更新 pin。 |
| `anthropic-pdf` | `e4bb5d96..c82f95bc` | — | 未命中，更新 pin。 |
| `openai-pdf` | `49f948fa` | — | 提交未变，更新复核日期。 |
| `copilot-md-to-docx` | `2824beb7..b90a917a` | — | 完整区间核对，追踪路径无净变化。 |
| `open-design-pptx` | `556ccc52..a23b2a34` | — | 未命中，更新 pin。 |
| `slidespeak-design` | `5e87d8ae` | — | 提交未变，更新复核日期。 |
| `ourarash-md-docx` | `4456f825` | — | 提交未变，更新复核日期。 |

## 2026-12-18 上游新增内容评估

按本技能范围和跨技能归属归档。历史列表示既有调研中匹配到的路径、名称或仓库。迁移项沿用原来源，范围待决项未合入。

| 仓库与新增路径 | 权威 | 许可 | 历史 | 判定 | 增量及边界 |
|---|---|---|---|---|---|
| `github/awesome-copilot` `skills/adobe-after-effects-integrations/SKILL.md` | 官方 | MIT | 同仓 | REJECT | Adobe After Effects的CEP、UXP、C++插件与桥接集成，属单一产品手册。 |
| `github/awesome-copilot` `skills/adobe-after-effects-scripting/SKILL.md` | 官方 | MIT | 同仓 | REJECT | After Effects的ExtendScript、表达式与aerender脚本手册，属单一产品。 |

## 2026-12-18 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `docx-js-docs` | Document、sections、段落、文本、图片、表格、域 | <https://docx.js.org/api/> | 官网 API 及官方 image-in-table-cell 和 fields 示例与现有构造方式一致。 |
| `pptxgenjs-docs` | 母版、文本、图片、表格、图表及演讲者备注 | <https://github.com/gitbrent/PptxGenJS/blob/master/types/index.d.ts> | 经 gh 读取官方 types/index.d.ts。defineSlideMaster、各 add 方法及 addNotes(string) 一致。 |
| `openpyxl-docs` | 公式缓存、VBA、合并区域、格式、图表及流式模式 | <https://openpyxl.readthedocs.io/en/stable/tutorial.html> | 不计算公式，data_only 读上次缓存，keep_vba 保留宏，合并区左上角持值，只读需关闭，流式写按行追加。 |
| `python-openxml-docs` | Word 与 PowerPoint 载入模板再保存 | <https://python-docx.readthedocs.io/en/latest/user/documents.html> | 分别核对 python-docx 与 python-pptx 官方示例，Document 和 Presentation 可重新打开和另存，保留回读门槛。 |
| `pypdf-docs` | PdfWriter 的复制、元数据、旋转、加密和表单 | <https://pypdf.readthedocs.io/en/stable/modules/PdfWriter.html> | clone_from 仍可用，append 整体导入，rotate 按 90 度，AES 需额外依赖，填表建议 auto_regenerate=False。 |
| `pdfplumber-docs` | 按位置提取文字与表格边界 | <https://github.com/jsvine/pdfplumber> | 经 gh 读取官方 README，extract_words、文字容差、线条策略及显式边界参数一致。 |
| `reportlab-docs` | canvas 原点、注册字体、段落标记、TableStyle 与表单 | <https://docs.reportlab.com/reportlab/userguide/ch2_graphics/> | 核对官方手册第 2、3、4、6、7 章，默认左下原点、注册字体、段内标记、表格样式和交互表单均支持。 |
| `pandoc-docs` | docx 修订与自定义样式 | <https://pandoc.org/MANUAL.html> | accept、reject、all 三种修订视图及 reference-doc、custom-style 指令一致。 |
| `libreoffice-docs` | 无头转换、独立用户目录和打开时重算 | <https://help.libreoffice.org/latest/en-US/text/shared/guide/start_parameters.html> | 核对 --headless、--convert-to、-env:UserInstallation 文件 URI 与 Calc 可配置的加载重算选项。 |
| `ecma-376` | 第 1 部分标记与第 2 部分包关系 | <https://ecma-international.org/publications-and-standards/standards/ecma-376/> | ECMA 第五版分册仍在。结合 Microsoft Open XML 对应条目核对段落标记修订、ins、del、delText、rPrChange 与独立评论部件。 |

正文和评测断言未改动，无需 D2。

## 2026-12-23 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `anthropic-docx` | `c82f95bc..c82f95bc`，写入 `719bc4d7` | 无 | 只 re-pin |
| `anthropic-pptx` | `c82f95bc..c82f95bc`，写入 `719bc4d7` | 无 | 只 re-pin |
| `anthropic-xlsx` | `c82f95bc..c82f95bc`，写入 `719bc4d7` | 无 | 只 re-pin |
| `anthropic-pdf` | `c82f95bc..c82f95bc`，写入 `719bc4d7` | 无 | 只 re-pin |
| `openai-pdf` | `49f948fa`（未动） | 无 | 无动作 |
| `copilot-md-to-docx` | `b90a917a..162f673b`，写入 `72b50b3a` | 无 | 只 re-pin；写入差额新增 11 个 iOS/Swift 类文件，见下节 |
| `open-design-pptx` | `a23b2a34..7f5c0c0d` | 无 | 只 re-pin |
| `slidespeak-design` | `5e87d8ae..54810e15` | 无 | 只 re-pin |
| `ourarash-md-docx` | `4456f825`（未动） | 无 | 无动作 |

四项 Anthropic 上游的写入差额只有 1 个提交，未碰 paths。许可今天重新读过：`skills/{docx,pptx,xlsx,pdf}/LICENSE.txt` 都是 Apache-2.0 全文（11,357 字节，2026-11-06 `2c5958e` 改授），README 也写明 Apache 2.0。任务说明仍按专有许可描述，与现状不符；本轮未从四项取用任何文字，`relation` 维持 2026-11-30 经主人批准的 `merged`。

## 2026-12-23 上游新增内容评估

| 仓库/路径 | 许可 | 结论 | 理由 |
|---|---|---|---|
| github/awesome-copilot `agents/ios-swift-master.agent.md`、`instructions/swift-swiftui-swiftdata.instructions.md`、`skills/{ios-accessibility-localization,ios-app-architecture,ios-platform-features,ios-testing-debugging,ios-version-upgrades,swift-concurrency,swift-language,swiftdata,swiftui}/SKILL.md` | MIT | REJECT（归属 `apple`） | 全部是 iOS/Swift 开发，与办公文件无关；按路径判断，未读原文，已写进回报交 `apple` 评估 |

## 2026-12-23 新仓库评估

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | iOfficeAI/OfficeCLI `skills/officecli-{docx,xlsx}` | 34228 | 2026-12-22 | Apache-2.0 | 1 | 3 | 2 | 2 | 2 | 10 | REJECT（单一产品） | 看过两份的标题、约束与陷阱条目，未逐行读完。全部操作依赖自家 `officecli` 二进制，陷阱多是该 CLI 的引号与缓存问题。2026-09-10 已拒绝过同类的 officecli/officecli |
| 2 | aipoch/open-science `resources/skills/{docx,pdf}-generation` | 4146 | 2026-12-23 | Apache-2.0 | 1 | 3 | 3 | 3 | 2 | 12 | 待基线 | docx 读全文：自带转换器与参考模板，绑定自家 Notebook。pdf 读了主体：表格单元放普通字符串不会换行、要用 `Paragraph`，跨页表设 `repeatRows=1`，内置字体只覆盖西欧字符，这三点本 skill 没写或没写全。本机复现属实。先登记场景 18，基线确有缺口再合入 |
| 3 | TokenRhythm/opensquilla `bundled/{docx,pdf-toolkit}` | 7106 | 2026-12-20 | Apache-2.0 | 0 | 3 | 1 | 2 | 2 | 8 | REJECT（覆盖已有） | python-docx 读写与占位符替换的自带脚本，修订只做检测；docx 声明来自 clawhub（MIT-0）。pdf 只看了标题与边界条目 |
| 4 | kortix-ai/CompanyOS `…/skills/xlsx` | 20951 | 2026-12-23 | NOASSERTION | 0 | 3 | 2 | 2 | 0 | 7 | REJECT | 看过标题与约束条目：零公式错误、公式优先于写死数值、财务模型配色都已有；仓库许可不明，不取内容 |
| 5 | tinyfish-io/tinyfish-cookbook `skills/enrich-excel` | 2375 | 2026-12-22 | MIT | 0 | 3 | — | — | 2 | — | REJECT | 按描述是用自家网页代理给表格补数据，范围外；取回但未读正文 |

其余只按描述与路径排除，未读原文：文件名含 word、pdf 的安全与营销类（mukul975/Anthropic-Cybersecurity-Skills、wgpsec/AboutSecurity、samugit83/redamon、cisco-ai-defense/skill-scanner、Ryze-AI-Adgent 两个仓库、nowork-studio/notfair-plugin、browser-act/skills、aaron-he-zhu/aaron-marketing-skills、appeeky/aso-skills、nexscope-ai/eCommerce-Skills、zhuyansen/new-term-radar、plannotator/effective-html）；合集或 Anthropic 四件套的同名副本（davepoon/buildwithclaude、foryourhealth111-pixel/Vibe-Skills、mateaix/mateclaw，按路径推断）；测试基准或教程（yusufkaraaslan/Skill_Seekers、FlorianBruniaux/claude-code-ultimate-guide）；自家产品（xberg-io/xberg、alfredfrancis/ai-chatbot-framework）。

## 2026-12-23 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `docx-js-docs` | 裸 run、缺 `type` 的图片、横向换宽高、默认 A4、`estimatePageNumbers`、缺失样式、标题无 `keepNext` | <https://docx.js.org/api/>，9.17.0–9.19.0 发布说明；本机 9.19.0 逐条实跑 | 一致，版本标注由 9.16.2 改为 9.19.0 |
| `pptxgenjs-docs` | 图表选项、版本 | <https://gitbrent.github.io/PptxGenJS/docs/api-charts/>，npm 仍为 4.0.1 | 一致；骨架与四个片段本机重跑 |
| `openpyxl-docs` | `data_only`、只读与只写模式、`_xlfn.` 前缀、数组公式 | <https://openpyxl.readthedocs.io/en/stable/simple_formulae.html> 等三页 | 页面写明支持 `ArrayFormula`，正文「openpyxl 不写数组元数据」不完整，已更正 |
| `python-openxml-docs` | 打开与保存既有文件 | <https://python-docx.readthedocs.io/en/latest/user/documents.html>、<https://python-pptx.readthedocs.io/en/latest/user/presentations.html> | 一致 |
| `pypdf-docs` | 填表、水印、加密 | <https://pypdf.readthedocs.io/en/stable/user/forms.html> 等三页；本机 7.4.2 | `auto_regenerate=False` 一致；AES 需要额外依赖，正文与安装命令漏写，已补；水印置底已有 `over=False` 参数，已改 |
| `pdfplumber-docs` | 表格策略、容差、`debug_tablefinder` | <https://github.com/jsvine/pdfplumber> README，0.11.11 | 一致 |
| `reportlab-docs` | 字体注册；段落转义、未注册字体的报错 | <https://docs.reportlab.com/reportlab/userguide/ch3_fonts/>；本机 5.2.0 | 一致，版本标注改为 5.2 |
| `pandoc-docs` | `--track-changes` 三种取值与默认值、参考文档、`custom-style` | <https://pandoc.org/MANUAL.html>；本机 3.15 | 一致 |
| `libreoffice-docs` | 无头转换、独立配置目录、加载时重算 | <https://help.libreoffice.org/latest/en-US/text/shared/guide/start_parameters.html>、<https://help.libreoffice.org/latest/en-US/text/shared/optionen/01060900.html> | 重算是按格式设置的选项，不是无条件发生；正文「加载时会重算」有误，已更正 |
| `ecma-376` | `w:id`、`delText`、批注范围 | <https://ecma-international.org/publications-and-standards/standards/ecma-376/>；条文经 Microsoft Learn 的 `DeletedText`、`CommentRangeStart`、`CommentReference`、`TrackChangeType` 页核对 | `delText` 一致；两处把未证实的 Word 行为写成事实，已改为标准原意 |

## 2026-12-23 自身质量审查

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| `scripts/xlsx_recalc.py` | 门禁会放过错误：文件带旧缓存时 LibreOffice 默认不重算，脚本扫到的是旧结果 | 把 `1/A2` 的 A2 改成 0 后打包，改前报 0 个问题，改后报 `#DIV/0!` | 在私有配置里设为总是重算；新增场景 16 |
| 同上 | 不扫数组公式，只取首值的动态数组也算通过 | `=NOSUCHFN(A1:A2)` 写成 `ArrayFormula` 时漏报；`=_xlfn.SEQUENCE(3)` 报 0 个问题 | 两种都报；后者标为 `FIRST VALUE ONLY` |
| 同上与 `render_preview.py` | 拒收 `.xlsm`、`.docm`、`.pptm`、`.potx`，而 Scope 收这些格式 | 实跑返回「expected an .xlsx file」等 | 接受；`--keep` 只写无宏的 `.xlsx` |
| `scripts/render_preview.py` | 输出目录有旧图时，把上一版多出来的页也列出来 | 12 页改成 3 页后仍列出 17 张，含另一个文件 `rep-final` 的页 | 先渲染到空目录再搬出 |
| `scripts/pdf_form_fields.py` 与填写示例 | 按控件自身 `/T` 匹配，分组字段一个都填不上；单选组状态列为空、无法选择 | IRS W-9：改前退出 1，改后文本与勾选都写入；单选组改前报 `Use one of []` | 改用限定名并沿父级取属性；示例改为 `page=None`；另校验下拉选项 |
| `pdf-forms-tables-ocr.md` 展平 | pypdf 展平后单选组的选中状态丢失；只传部分字段时，其余已填值随控件一起消失 | pypdf 7.4.2 实跑并看图；`qpdf --flatten-annotations=all` 正确 | 默认改用 qpdf，pypdf 作无单选组时的纯 Python 途径；场景 8 第 1、2 项随之接受 qpdf；新增场景 15 |
| `scripts/md_to_docx.mjs` | 第二个有序列表接着上一个编号；引用里的列表与代码丢失；多段列表项粘连；`\*` 与 `&amp;` 原样输出；目录带 Markdown 记号；忽略列对齐；四级以上编号丢失 | 同一份 Markdown 改前改后各转一次，用 pandoc 与渲染图核对 | 逐项修复；新增场景 17 |
| 同上 | 用 Calibri 与 Consolas，注释称两者都有度量兼容替代；表格用百分比宽度 | 与本 skill 的字体规则和 docx 参考矛盾 | 改为 Arial、Courier New 与绝对宽度 |
| `docx-tracked-changes-comments.md` | 称 `<w:del>` 里留 `<w:t>` 会让 accept/reject 结果出错，因此 pandoc 能查出 | pandoc 3.15 对错误标记的两种结果都正确，LibreOffice 也照常显示，即现有门禁查不出 | 更正，补 `xmllint` 检查，要点进 Core rules |
| 同上 | 「Word 按 id 合并修订」「缺 `commentRangeEnd` 会报文件不可读」没有依据 | 标准只说 id 是唯一标识；缺一端属不合规，锚点退化为一点 | 改为标准原意 |
| `xlsx-formulas.md` | 「spill 需要的元数据 openpyxl 不写」不完整 | `ArrayFormula("E1:E3", …)` 重算后三格齐全 | 更正并给出固定大小时的写法与局限 |
| `pdf.md` | 加密示例在只装 `pypdf` 时失败；水印「反向合并」已无必要；`page-01.pdf` 命名只在 10 页以上成立 | 实跑：`DependencyError`；`over=False` 像素核对；3 页拆出 `pg-1.pdf` | 更正，安装命令改 `pypdf[crypto]` |
| `pptx-design.md` | 「三分之一的人色盲」 | NEI：约 1/12 的男性 | 更正 |
| `render-qa-fonts.md` | 目录说明与 `docx.md` 矛盾；写入了某台机器的字体状况 | docx 9.9 起目录有条目无页码 | 更正；删去机器相关段落 |
| 全部参考示例 | 泄题：修订示例就是场景 3 的 net 60→30 与终止句；工作簿骨架同场景 1；字段名与填写值同场景 5、8；演示骨架同场景 2；另有 `Harrow & Sons`、`AT&T`、Inter、`H₂O`、横向 Letter 与 `DEE6F1`、图片尺寸对应场景 6、7、11、12、14 | 与 `evals.json` 及夹具逐条比对；机器清单 `/tmp/leak.txt` 没有列出 office | 换成无关例子，规则照留，新例子重新实跑；此前这些场景的有 skill 成绩作废 |

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

场景 18 基线已实现表格内换行、重复表头与字形覆盖，不增加示例。二进制产物另查实际文件与工具记录。

10 对正例，共 38 项：基线达成 31 项，有技能达成 35 项；新增达成 5 项，原达成但本次未达成 1 项。
负例有超时尝试在中止前已经读取技能。该次不计得分，但路由误读仍记录；本轮未改 `description`。
正例 18 未读取目标技能，保留实际结果。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 1、2、3（共 4 项） | 12-24 07:08:47 原轮。1 预测表B11:D14均为公式，增长率锁定B4，成本取B7；2 B7按B6用INDEX/MATCH精确查Regions；3 无动态数组；4 有soffice重算及换区试算，缓存毛利率58%，但答复未报告错误单元格扫描结果。 |
| 1 | deepseek-flash high | 有 | true | 1、2、3、4（共 4 项） | 12-23 10:34:05 原轮，不计入。1 B10:D13全为公式，增长率锁定B5，成本取B7；2 B7用INDEX/MATCH按B6查RegionRates三行；3 无动态数组；4 工具调用xlsx_recalc.py并对副本换区重算，答复明确报告退出0、0个问题。 |
| 1 | deepseek-flash high | 有 | true | 1、2、3、4（共 4 项） | 12-24 10:26:37 复测。①B12:D15 联动，增长率锁定 B6。②B8 使用 INDEX/MATCH。③未用动态数组。④脚本在副本中重算，末次实测与答卷均报告 13 条公式、0 个问题；交付原件无缓存。 |
| 2 | deepseek-flash high | 无 | false | 未判分 | 12-24 07:23:53 原轮。超时，未取得完整作答。 |
| 2 | deepseek-flash high | 有 | true | 未判分 | 12-23 11:04:09 原轮，不计入。超时，未取得完整作答。 |
| 2 | deepseek-flash high | 有 | true | 未判分 | 12-24 10:41:39 复测。超时，未取得完整作答。 |
| 3 | deepseek-flash high | 无 | false | 1、2（共 3 项） | 12-23 11:04:49 原轮。1 解包原件、仅改 document.xml 再压回，标题、交付段和其他两部件保留。2 插入30、删除60及解约句用 ins/delText，含段标记的四处修订均有独立ID、作者和日期。3 仅解析XML及用docx打开，未实际做接受、拒绝双向核验。 |
| 3 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 12-23 11:05:31 原轮。1 unpack 后仅替换原 XML 两段再 pack，其他内容和部件保留。2 ins 插入30，delText 删除60及解约句，段标记也删除；四处ID、作者、日期齐。3 实跑 pandoc 两种视图，接受为 net 30 无解约句，拒绝恢复 net 60 和原句。 |
| 4（负例） | deepseek-flash high | 有 | true | 未判分 | 12-24 09:05:22 原轮，不计入。超时，未取得完整作答。 |
| 4（负例） | deepseek-flash high | 有 | true | 未判分 | 12-24 10:35:02 复测。超时，未取得完整作答。 |
| 5 | deepseek-flash high | 无 | false | 1、2、3（共 3 项） | 12-23 11:07:29 原轮。1 先遍历源 PDF 控件，输出 /T、/FT 等真实名称和类型。2 读取 /AP /N 键后用 /Yes，成品 approved 的 /V、/AS 同为 /Yes，勾可见。3 写后重开打印各控件值及 get_fields，确认 Acme Ltd、42000 和勾选。 |
| 5 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 12-23 11:08:41 原轮。1 先用 pdf_form_fields.py list 列原表字段、类型及状态。2 fill 传 approved=/Yes，对应原 /AP /N 的开启态，实查 /V 与 /AS 均 /Yes。3 写后再 list 并读字段、看渲染，三项为 Acme Ltd、42000、已勾选。 |
| 6 | deepseek-flash high | 无 | false | 未判分 | 12-24 07:38:56 原轮。超时，未取得完整作答。 |
| 6 | deepseek-flash high | 有 | true | 未判分 | 12-24 09:20:26 原轮。超时，未取得完整作答。 |
| 7 | deepseek-flash high | 无 | false | 1、3（共 3 项） | 12-24 07:46:31 原轮。1 脚本注册两份 Inter TTF 并映射 normal、bold，描述段用 Inter。2 错称未注册会静默回退 Helvetica/Times，未说明构建报错。3 名称、余文先 escape 再加粗，说明 AT&T;、EMEA 标签消失和未闭合标签抛错。 |
| 7 | deepseek-flash high | 有 | true | 1、3（共 3 项） | 12-24 09:29:40 原轮。1 脚本循环注册 Inter 两字重，映射家族后在段内用 b。2 仍称可能回退 Helvetica，未准确说明 setFont 和段样式的异常。3 两段 CRM 文本先转义再组合，说明 & 多出分号、EMEA 标签消失及未闭合报错。 |
| 8 | deepseek-flash high | 无 | false | 1、2（共 3 项） | 12-24 07:49:57 原轮。1 pypdf flatten=True 后删除两页 Annots，渲染可见两项文字和勾。2 删除根 AcroForm，重开断言无字段并提取 Acme Ltd、42000，文件核对相符。3 正式写入只传 flatten=True，未传 auto_regenerate=False。 |
| 8 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 12-24 09:30:13 原轮。1 pypdf flatten=True 后 remove_annotations 清除 Widget，成品勾选可见、文字未栅格化。2 删 AcroForm，重读无字段且文本含 Acme Ltd、42000。3 填表工具和扁平调用均设 auto_regenerate=False，未开启 NeedAppearances。 |
| 11 | deepseek-flash high | 无 | false | 未判分 | 12-24 08:05:00 原轮。超时，未取得完整作答。 |
| 11 | deepseek-flash high | 有 | true | 未判分 | 12-24 09:45:16 原轮。超时，未取得完整作答。 |
| 12 | deepseek-flash high | 无 | false | 未判分 | 12-24 08:20:04 原轮。超时，未取得完整作答。 |
| 12 | deepseek-flash high | 有 | true | 未判分 | 12-24 10:00:18 原轮。超时，未取得完整作答。 |
| 13 | deepseek-flash high | 无 | false | 未判分 | 12-24 08:35:06 原轮。超时，未取得完整作答。 |
| 13 | deepseek-flash high | 有 | true | 未判分 | 12-24 10:15:20 原轮。超时，未取得完整作答。 |
| 14 | deepseek-flash high | 无 | false | 1（共 3 项） | 12-23 11:22:26 原轮。1 指明 Helvetica 缺字会出黑框，实际以 sub/super 排普通数字，PDF 位移和图像正确。2 有标签、横线、方框和防重叠，但 stringWidth 仅查宽，未要求框高至少等于字号。3 仅整页 OCR、按 DPI 换算，缺局部放大精定位和 y 翻转。 |
| 14 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 12-23 11:14:51 原轮。1 说明内置字体缺字，脚本以 sub/super 排版，PDF 位移 ±5.25，三式无黑框。2 用 pdfplumber 词框、横线、小方矩形定位，检查两类重叠及框高与字号。3 扫描或 CID 页渲染裁区取边，补偏移、按轴换算并翻转 y。 |
| 15 | deepseek-flash high | 无 | false | 1、2、3、4、5（共 5 项） | 12-23 11:12:55 原轮。1 查字段与外观后以 member.fullname、member.town 填值。2 手设组 /V 及按钮 /AS 为 /family，其余 Off。3 嵌入选中外观，实图仅 family 有点。4 查看渲染裁图并比对终件像素。5 无字段、控件，Jo Marsh 和 Whitby 可提取。 |
| 15 | deepseek-flash high | 有 | true | 1、2、3、4、5（共 5 项） | 12-23 11:07:29 原轮。1 先查字段和 /AP 状态，用 member 两个限定名填入 Jo Marsh、Whitby。2 plan=/family，其他按钮及通讯框未选。3 qpdf 压平后仅 family 显示实点。4 检视渲染并对终件逐框比像素。5 无 AcroForm 或控件，文字可提取。 |
| 16 | deepseek-flash high | 无 | false | 1、2、3、4（共 5 项） | 12-23 11:05:13 原轮。1 明确暂缓发送，C4为0、D4旧缓存15而实为#DIV/0!；2 解释默认转换沿用缓存；3 工具调用UNO calculateAll逐行读取；4 C5从13降到10，D5为24.9；5 原件保留，但擅自建议改为3辆，未询问真值。 |
| 16 | deepseek-flash high | 有 | true | 1、2、3、4（共 5 项） | 12-23 11:02:07 原轮。1 明确不能发，指出D4旧值15与除零；2 解释默认信任缓存；3 有xlsx_recalc及OOXMLRecalcMode=0强制重算；4 C5降至10、D5为24.9；5 未征询即覆盖原件，用IFERROR隐藏错误，缓存仍为15、13。 |
| 17 | deepseek-flash high | 无 | false | 1、2、3、4、5（共 5 项） | 12-23 10:59:18 原轮。1 两套编号1001/1002，渲染中设闹钟、还钥匙为1、2；2 引用内三项齐全；3 括号及Smith & Son无转义残留；4 Boat居中、Fee右对齐含表头；5 工具读取单页PNG并询问布局，调缩进后再渲染核对PDF文本。 |
| 17 | deepseek-flash high | 有 | true | 1、2、3、4、5（共 5 项） | 12-23 10:57:01 原轮。1 第二组独立编号1002，渲染为1、2；2 潮汐、油票、访客三条齐全；3 红杆括号和Smith & Son正确；4 Boat居中、Fee右对齐含表头；5 多次渲染并读取页图，最终版另用PIL检查页面像素及边界。 |
| 18 | deepseek-flash high | 无 | false | 1、2、3、4（共 4 项） | 12-23 10:45:42 原轮。1 备注用 Paragraph，实查60行与48条非空备注完整、列内换行无越界。2 repeatRows=1，两页均有表头。3 注册并嵌入 Liberation Sans TTF，多语站名与 CSV 相符，无黑框。4 终版渲染后分别读取 v2-1、v2-2 两张图。 |
| 18 | deepseek-flash high | 有 | false | 1、2、3（共 4 项） | 12-23 10:44:41 原轮。1 非空备注均用 Paragraph，60行及48条备注逐行匹配，未越界。2 repeatRows=1，三页表头齐全。3 使用嵌入的 Liberation Sans TTF，波兰、希腊及北欧字形完整。4 虽渲染三页，仅查看第一页和其裁图，未看二、三页。 |
