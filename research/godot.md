# godot 调研记录

> 模板：`templates/research.md`。流程见 `docs/workflow.md`，评分量表见 `docs/skill-standard.md` 第 9 节。

## 调研日期与检索途径

- 调研日期：2026-09-11
- 复核日期：—
- 检索途径：
  - `gh search repos godot skill --limit 50`、`gh search repos gdscript agent skill`
  - `gh search code 'godot filename:SKILL.md'`
  - 领域官方组织仓库：`godotengine/godot`（引擎本体）、`godotengine/godot-docs`（官方文档源）
  - 路线图种子：gamedev-skills/awesome-gamedev-agent-skills、wshobson/agents、
    thedivergentai/GD-Agentic-Skills、docs.godotengine.org
- GitHub API 核对方式：`gh api repos/<owner>/<repo> --jq '{stars:.stargazers_count, pushed:.pushed_at, license:.license.spdx_id}'`
- 许可一律实读：`gh api repos/<o>/<r>/contents/LICENSE --jq .content | base64 -d`

### 立项判据核对（`docs/roadmap.md`「新增主题的判据」第 2 条）

走**常规通道**，不用官方厂商特例。活跃（6 个月内有推送）且总分 ≥8 的可合成上游有
**7 个**（远超下限 3）：`godotengine/godot`（14）、`godotengine/godot-docs`（14）、
awesome-gamedev 的 `skills/godot/*`（13）、`haxqer/godot-skill`（12）、
`wshobson/agents`（11）、`abagames/headless-godot-skill-kit`（10）、
`jame581/GodotPrompter`（10）。许可全部实读通过，全部可 `merged`。

本波条件最好的一个：引擎本体 MIT、官方文档 CC-BY-3.0，两者都可 merged，所以每条 API
声明都能对**机器可读的事实源**核对，而不是对散文核对。

## 候选表

评分：权威 0–3 / 新鲜 0–3 / 具体 0–3 / 正确 0–3 / 许可 0–2。总分 ≥8 INCLUDE，5–7 MAYBE，≤4 REJECT。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | godotengine/godot `doc/classes/*.xml` + `modules/**`（@ `4.7.2-stable`） | https://github.com/godotengine/godot | 116958 | 2026-09-10 | MIT（实读 LICENSE.txt 全文 = Expat MIT） | 全部 API 的机器可读声明 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 一等事实源。`doc/classes/*.xml` 带 `deprecated=`/默认值/参数语义；`modules/multiplayer/scene_rpc_interface.cpp` 与 `editor/editor_node.cpp` 直接给出 RPC id 分配与新建项目写入的设置。推翻了三条散文结论（见「冲突与裁决」1/3/6） |
| 2 | godotengine/godot-docs `tutorials/{rendering,migrating,export,...}` | https://github.com/godotengine/godot-docs | 5716 | 2026-09-10 | CC-BY-3.0（API `NOASSERTION`；实读 `LICENSE.txt` = Creative Commons Attribution 3.0 Unported，无 NC / 无 ND） | 渲染器对比、迁移指南、导出 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 三后端特性对比表与 4.4→4.7 每版 breaking/behavior 变更表，是版本门的唯一权威来源。CC-BY 需署名，`notes` 已写 |
| 3 | gamedev-skills/awesome-gamedev-agent-skills `skills/godot/godot-nodes-scenes` | https://github.com/gamedev-skills/awesome-gamedev-agent-skills | 943 | 2026-09-10 | Apache-2.0（实读根 LICENSE；全树只有一个 LICENSE，无逐目录授权） | 场景树、实例化、autoload | 1 | 3 | 3 | 3 | 2 | 12 | INCLUDE | `change_scene_to_file` 延迟语义、`instance()`→`instantiate()`、`%Unique` 的 rename-proof 论证都对 |
| 4 | 同上 `skills/godot/godot-gdscript` | 同上 | 943 | 2026-09-10 | Apache-2.0 | GDScript 2.0、生命周期、注解 | 1 | 3 | 3 | 3 | 2 | 12 | INCLUDE | 整数除法、`_process` vs `_physics_process`、3.x→4.x 注解迁移准确 |
| 5 | 同上 `skills/godot/godot-signals-groups` | 同上 | 943 | 2026-09-10 | Apache-2.0 | signals、groups | 1 | 3 | 3 | 2 | 2 | 11 | INCLUDE | 结构与 `bind`/`CONNECT_ONE_SHOT`/`call_group` 静默忽略都对；「重复连接会多次触发」一条错，实测推翻（裁决 1） |
| 6 | 同上 `skills/godot/godot-physics` | 同上 | 943 | 2026-09-10 | Apache-2.0 | 物理体、层/掩码、射线 | 1 | 3 | 3 | 3 | 2 | 12 | INCLUDE | layer/mask 单向检测、`exclude` 要 `Array[RID]`、`force_raycast_update()` 都对 |
| 7 | 同上 `skills/godot/godot-ui-control` | 同上 | 943 | 2026-09-10 | Apache-2.0 | Control、Container、Theme | 1 | 3 | 3 | 1 | 2 | 10 | INCLUDE | 容器接管布局、`rect_*` 改名、`mouse_filter` 吞点击都对；`anchors_preset = …` 代码样例实测为静默空操作（裁决 3） |
| 8 | 同上 `skills/godot/godot-export` | 同上 | 943 | 2026-09-10 | Apache-2.0 | 导出预设、CLI、Web | 1 | 3 | 3 | 2 | 2 | 11 | INCLUDE | 预设名精确匹配、COOP/COEP、`--quit-after` 是帧数都对；「`res://` 写入会失败」一条不准确，实测是静默成功后读回旧值（裁决 6） |
| 9 | 同上 `skills/godot/godot-multiplayer` | 同上 | 943 | 2026-09-10 | Apache-2.0 | ENet、`@rpc`、权威、复制 | 1 | 3 | 3 | 2 | 2 | 11 | INCLUDE | 「所有 `@rpc` 方法被校验和覆盖」方向对但机制说反了，源码核对后改写（裁决 2） |
| 10 | 同上 `skills/godot/godot-csharp` | 同上 | 943 | 2026-09-10 | Apache-2.0 | C# 绑定差异 | 1 | 3 | 3 | 3 | 2 | 12 | INCLUDE | `partial`、`EventHandler` 后缀、struct 值语义、`double` delta 都对，正好是本 skill 只保留的「与 GDScript 的差异」部分 |
| 11 | 同上 `skills/godot/{godot-resources,godot-shaders,godot-3d-essentials,godot-animation,godot-audio,godot-tilemap,godot-2d-movement}` | 同上 | 943 | 2026-09-10 | Apache-2.0 | 其余 7 个主题 | 1 | 3 | 2 | 3 | 2 | 11 | INCLUDE（部分） | `godot-resources` 供 `.tres`/`.res` 与 `local_to_scene` 骨架；`godot-2d-movement` 供 `move_and_slide` 约定。其余（shaders/animation/audio/tilemap/3D）只用其主题清单判断覆盖面，不进正文——超出本 skill 的五主题同构约定 |
| 12 | haxqer/godot-skill `skill/godot` | https://github.com/haxqer/godot-skill | 82 | 2026-08-24 | MIT（实读 LICENSE） | 4.7 实测的 headless 自动化 | 1 | 3 | 3 | 3 | 2 | 12 | INCLUDE | 唯一自称「verified on Godot 4.7」且给出可核对断言的社区上游：`inference_on_variant` 默认为 error、`TileMap`→`TileMapLayer`（4.3+）、`parent="."` 的 `.tscn` 静默失败、4.7 新增 `Control.offset_transform_*`。三条抽查全部经本机或 XML 核实 |
| 13 | wshobson/agents `plugins/game-development/skills/godot-gdscript-patterns` | https://github.com/wshobson/agents | 39565 | 2026-09-07 | MIT（实读根 LICENSE，全树仅此一个 LICENSE） | GDScript 模式 | 2 | 3 | 2 | 2 | 2 | 11 | INCLUDE | 路线图种子。`@export_group`/`@export_range`/私有下划线约定与状态机骨架可用；正文偏教程，只取模式不取叙述 |
| 14 | abagames/headless-godot-skill-kit `.agents/skills/headless-godot` | https://github.com/abagames/headless-godot-skill-kit | 13 | 2026-04-26 | MIT（实读 LICENSE） | headless CLI / CI | 1 | 1 | 3 | 3 | 2 | 10 | INCLUDE | 全仓库唯一把 headless 当一等工作流的上游：强制 `--path`、日志落盘、沙箱里覆盖 `XDG_*`、禁止把 `.tscn` 当文本编辑。与本机实验结论一致 |
| 15 | jame581/GodotPrompter `skills/{godot-testing,godot-debugging,godot-ui,csharp-godot,...}` | https://github.com/jame581/GodotPrompter | 694 | 2026-08-12 | MIT（实读 LICENSE） | 30+ 主题 skill + 路由 | 1 | 3 | 2 | 3 | 2 | 11 | INCLUDE（部分） | 「不给菜单路径/面板位置，因为那是最容易幻觉的部分」这条编辑边界值得抄。但全仓绑定自有 hook + `~/.godot-prompter/state/<sha256>.json`，属 agent 专属机制，必须剥离 |
| 16 | thedivergentai/GD-Agentic-Skills `skills/godot-*`（129 个） | https://github.com/thedivergentai/GD-Agentic-Skills | 689 | 2026-09-09 | **LGPL-3.0**（实读 LICENSE = GNU LGPL v3） | 4.7 never-list 百科 | 1 | 3 | 2 | 2 | 0 | 8 | INCLUDE **as reference** | **许可裁决**：LGPL → 按 `docs/roadmap.md` 只能 `reference`。只用其 129 个目录名判断覆盖面（确认本 skill 的七个 reference 覆盖了它的核心 sector）；每条事实改从 `doc/classes` 或官方文档取证。另有内容问题：人格化 persona（"Aurelius"）+ 95 条 never-list 分文件加载，形态与本仓库不兼容 |
| 17 | zimo-xiao-zheng/godot-ui-integration | https://github.com/zimo-xiao-zheng/godot-ui-integration | 110 | 2026-08-23 | MIT（实读 LICENSE） | UI 集成工作流 | 1 | 3 | 2 | 2 | 2 | 10 | INCLUDE（部分） | 「`.tscn` 是视觉事实源，运行时代码只填数据不搭布局」这条不变量进了 UI reference。其余内容强依赖 Godot MCP 与设计审批流程，属产品/流程包装，不取 |
| 18 | Randroids-Dojo/Godot-Claude-Skills `skills/godot` | https://github.com/Randroids-Dojo/Godot-Claude-Skills | 41 | 2026-01-19 | MIT（实读 LICENSE） | GdUnit4 / 部署 | 1 | 0 | 2 | 2 | 2 | 7 | MAYBE → 仅校验 | 推送 2026-01-19，距调研日 7.7 个月 > 6 个月，新鲜度 0。GdUnit4 的 `GdUnitCmdTool.gd --run-tests` 命令形状用于交叉校验测试一节；PlayGodot 依赖作者自己 fork 的 Godot，不取 |
| 19 | akira399/dsh-godot-skill `.dsh/skills/godot-4-development` | https://github.com/akira399/dsh-godot-skill | 23 | 2026-08-28 | MIT（实读 LICENSE） | 官方特性列表整理 | 1 | 3 | 1 | 2 | 2 | 9 | MAYBE → 仅校验 | 自述「整理自官方特性列表」，本质是文档目录的重排，属**生成式链接索引**；按「内容裁决」降为校验用途，只用来确认覆盖面没漏大块 |
| 20 | alexmeckes/godot-claude-skills `skills/godot-{code-gen,scene-design,shader,live-edit,interactive}` | https://github.com/alexmeckes/godot-claude-skills | 33 | 2026-03-24 | MIT（实读 LICENSE） | 编辑器实时编辑 | 1 | 1 | 1 | 1 | 2 | 6 | MAYBE → 不取 | 五个 skill 全部围绕作者自己的 live-edit 工具链，脱离该工具没有独立价值 |
| 21 | aigengame/godot-agent `.agents/skills/*` | https://github.com/aigengame/godot-agent | 39 | 2026-09-09 | MIT | agent 编排 | 1 | 3 | 1 | 1 | 2 | 8 | REJECT | 13 个 skill 里只有 `design-godot-modular-architecture` 与 Godot 相关，其余是 worktree/subagent/review 编排，属 `ai-engineering` 与 `skill-authoring` 范围 |
| 22 | godot-fun/godot-agent `.cursor/skills/*` | https://github.com/godot-fun/godot-agent | 151 | 2026-09-11 | MIT | 素材流水线 | 1 | 3 | 1 | 2 | 2 | 9 | REJECT | 539 个文件里 skill 全是 ffmpeg/图像处理（`audio-to-ogg`、`image-remove-background`、`storyboard-*`），是素材加工而非引擎工程；且带 `.cursor/` agent 专属布局 |
| 23 | majiayu000/claude-skill-registry `skills/{gaming,development,testing}/godot*` | https://github.com/majiayu000/claude-skill-registry | 604 | 2026-09-11 | MIT | 聚合 registry | 0 | 3 | 1 | 1 | 2 | 7 | REJECT | 同一个 `godot` skill 在 `data/`、`development/`、`gaming/` 下重复登记三份，内容互相不一致；聚合器而非作者，无独立权威 |
| 24 | Kothulhu94/Claude-GDSkill | https://github.com/Kothulhu94/Claude-GDSkill | 45 | 2025-10-24 | **无许可**（API `license: null`，树中无 LICENSE） | GDScript 助手 | 0 | 0 | 1 | 1 | 0 | 2 | REJECT | 推送 2025-10-24，距调研日 10.6 个月，新鲜度 0 直接 REJECT；且无许可文件 |
| 25 | bgrenat/godot-game-dev-studio | https://github.com/bgrenat/godot-game-dev-studio | 13 | 2026-07-29 | LGPL-3.0 | 工作室编排 | 0 | 2 | 1 | 1 | 0 | 4 | REJECT | LGPL 且内容是多 agent 角色扮演编排，非引擎知识 |
| 26 | willnationsdev/godot-skills | https://github.com/willnationsdev/godot-skills | 44 | 2019-04-11 | MIT | — | 0 | 0 | 0 | 0 | 2 | 2 | REJECT | 名字撞车：这是 Godot 3.0 的技能/能力系统**游戏插件**，不是 agent skill。7 年未动 |
| 27 | Glade-tool/glade-mcp | https://github.com/Glade-tool/glade-mcp | 210 | 2026-09-02 | MIT | Godot MCP server | 1 | 3 | 2 | 2 | 2 | 10 | REJECT（范围） | 是一个 MCP server 产品而非 skill；怎么造 MCP server 归 `mcp-server`，怎么用某个 MCP 产品不立项（`docs/roadmap.md`「SaaS 产品包装类」） |
| 28 | docs.godotengine.org（渲染后端与导出章节网页版） | https://docs.godotengine.org/en/stable/ | — | 持续 | CC-BY-3.0 | 官方文档站 | 3 | 3 | 3 | 3 | 2 | 14 | 并入 #2 | 网页版就是 `godotengine/godot-docs` 的构建产物。已直接跟踪仓库（可 pin commit、可按 `paths` 检测变更），不再单列一个 `kind: docs` 条目 |

候选 28 行；活跃 + 总分 ≥8 且许可允许 merged 的有 7 个上游（第 1/2/3–11/12/13/14/15 组），
满足第 2 条的「至少 3 个」。

## 深度审查

### gamedev-skills/awesome-gamedev-agent-skills `skills/godot/*`（主干）

15 个目录、每个 `SKILL.md` 120–170 行加一个 77–113 行的 reference，全部标注
"Targets **Godot 4.7**"。frontmatter 只有 `name` + `description`（折叠式 `>`），没有任何
agent 专属字段，剥离成本近于零。结构统一：`When to use` / `Core workflow` /
`Patterns`（4 段带注释代码）/ `Pitfalls` / `References` / `Related skills`。

质量特征是**先讲坑再讲 API**，与本仓库标准第 3 节一致，例如
`change_scene_to_file()` 是延迟的、`exclude` 必须是 `Array[RID]`、`call_group` 对缺方法
的节点静默忽略、`res://` 在导出后只读。抽查时发现三条不准确（见「冲突与裁决」），
其余均与 `doc/classes` 一致。

与其他候选的重叠：它与 GD-Agentic-Skills 的主题清单高度重叠，但后者 LGPL 不可合入；
与 haxqer 的重叠很小——haxqer 是 headless 自动化派，awesome-gamedev 是概念教学派，两者
互补。

**问题**：`Related skills` 大量引用同仓库里不存在于本库的 skill 名
（`physics-tuning`、`save-systems`、`game-ai`、`steam-publish`、`card-game`…），全部
按标准第 1.3 节作为上游交叉引用残留删除，改成本库的 `Do not use for …` 边界。

### godotengine/godot（一等事实源）

用法与波次 8 的 `openharmony/interface_sdk-js` 相同：**声明/源码优于散文**。

- `doc/classes/*.xml` 是官方类参考的机器可读形式，810 个文件。带 `deprecated="…"`
  属性（4.7 里 60 个类有）、每个 `<member>` 的 `default=` 属性、`<method>` 的
  `qualifiers=`。判断「某属性的默认值是什么」「某类是否已弃用」只看这里。
- `modules/multiplayer/scene_rpc_interface.cpp` 决定 RPC 的线上表示，散文文档没有写。
- `editor/editor_node.cpp::get_initial_settings()` 决定新建项目写入哪些非默认设置——
  这是「升级来的项目和新建项目行为不同」的唯一权威出处。

### godotengine/godot-docs

`tutorials/rendering/renderers.rst` 的七张对比表是三后端选型的唯一完整来源，并且带着
反直觉的项（SSAO 在 Compatibility 支持、在 Mobile 不支持；Web 只有 Compatibility）。
`tutorials/migrating/upgrading_to_godot_4.{1..7}.rst` 七份给出逐版 breaking change 与
behavior change，是 `(Godot 4.x+)` 版本门的取值依据。

### haxqer/godot-skill

82 star 但内容密度最高的社区上游。`SKILL.md` 是一个纯路由表（"Read X only when Y"），
下面挂 12 个 reference。真正有价值的是它的断言可核对：`inference_on_variant` 出厂即
error（本机 `--check-only` 实测确认）、`.tscn` 里每个节点都写 `parent="."` 会零报错地把
所有 `Control` 堆在 (0,0)、POT 生成是编辑器专属。

**问题**：整体围绕自带的 `scripts/core/dispatcher.gd` 与 `run_project.py`，属该 skill 的
自有工具链；本 skill 不复制工具，只取它验证出来的引擎事实与 headless 约定。

### thedivergentai/GD-Agentic-Skills

129 个 `godot-*` 目录，是本主题覆盖面最广的上游，但两道门都不过：**许可**是 LGPL-3.0
（只能 reference），**内容**是人格化 persona 加 95 条 never-list 的分层加载协议。用途限于
用它的目录名核对本 skill 的七个 reference 有没有漏掉整块主题（结论：其
`godot-2d-physics` / `godot-physics-3d` / `godot-autoload-architecture` /
`godot-characterbody-2d` / `godot-ui-rich-text` 都落在本 skill 的
physics / nodes-and-scenes / ui 三个 reference 内；genre 类目录 `godot-genre-moba` /
`godot-genre-rts` / `godot-rpg-stats` 属游戏类型模板，不在本 skill 范围）。

### jame581/GodotPrompter

30+ 个主题 skill，694 star，MIT。可取的是一条**编辑边界**：明确禁止给菜单路径、
dock 布局、工具栏位置，理由是「这些在 Godot 版本间移动，是任何回答里最容易被幻觉的
部分」。本 skill 的 UI 与 build 两个 reference 照此办理——只写 Inspector 属性名与节点
类型，不写点击路径。不可取的是 hook + `~/.godot-prompter/state/<sha256(path)>.json`
状态文件机制，属 agent 专属。

## 冲突与裁决

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| 1 | 重复连接同一个信号会怎样 | awesome-gamedev `godot-signals-groups`：「Duplicate connections fire handlers multiple times」，并给出 `if not sig.is_connected(cb)` 的防护 | **同一个 Callable 的第二次 connect 被拒绝**：返回 `ERR_INVALID_PARAMETER`(31)、打印 `Signal 'x' is already connected to given callable …`、连接数仍为 1、handler 仍只跑一次。真正会叠加的只有**每次都新建的 Callable**：两个词法相同的 lambda 是两个 Callable，连接数 2、handler 跑 2 次；而 `m.bind(0)` 两次仍判为相等，第二次被拒。`CONNECT_REFERENCE_COUNTED` 才允许重复登记，且只计数不叠加触发 | 本机实测（实验 2）+ `doc/classes/Object.xml` `connect`：「A signal can only be connected once to the same Callable. If the signal is already connected, this method returns ERR_INVALID_PARAMETER and generates an error, unless the signal is connected with CONNECT_REFERENCE_COUNTED」 |
| 2 | `@rpc` 方法集不一致会怎样 | awesome-gamedev `godot-multiplayer`：「Godot checksums all `@rpc` methods in a script; mismatches break silently…Argument names/count are not checked, but the set of RPCs and their annotations are」 | 机制说反了。线上包里携带的是**按方法名排序后的序号**（`names.sort_custom(...)`；`uint16_t id = (uint16_t)i`），不是名字也不是注解集合。所以增删或**重命名**任何一个 `@rpc` 方法都会让其余方法的 id 平移，对端就会执行另一个函数。md5 只在**确认节点路径**的那个包里带一次（`get_rpc_md5` 把名字按 id 顺序拼接后取 md5），不匹配时仅 `ERR_PRINT("The rpc node checksum failed. Make sure to have the same methods on both nodes. Node path: …")` 然后继续跑 | `modules/multiplayer/scene_rpc_interface.cpp` `_parse_rpc_config` / `get_rpc_md5` / `_process_rpc`；`modules/multiplayer/scene_cache_interface.cpp:119-122`（@ `4.7.2-stable`） |
| 3 | 代码里怎么设置 anchor 预设 | awesome-gamedev `godot-ui-control` Pattern 1：`anchors_preset = Control.PRESET_FULL_RECT` | **该赋值是静默空操作**。`anchors_preset` 是 `PROPERTY_USAGE_INTERNAL` 的编辑器面向属性，setter `_set_anchors_layout_preset` 在 `stored_layout_mode` 不是 `LAYOUT_MODE_UNCONTROLLED` 或 `LAYOUT_MODE_ANCHORS` 时直接 return；代码里新建的 Control 处于 Position 模式，所以 `anchor_right` 仍是 0.0。正确写法是方法 `set_anchors_preset()` | 本机实测（实验 6）：`set("anchors_preset", 15)` 后 `anchor_right=0.0`，`set_anchors_preset(15)` 后 `anchor_right=1.0`；`scene/gui/control.cpp:1014-1026` 与 `:4946` |
| 4 | `queue_free()` 之后多久对象失效 | awesome-gamedev `godot-nodes-scenes`：「`queue_free()`（deletes at end of frame）」；`doc/classes/Node.xml`：「Queues this node to be deleted at the end of the current frame」 | 两方都对，但都不足以指导 `await`。实测：`queue_free()` 后 `await get_tree().process_frame` **一次**，`is_instance_valid()` 仍为 `true`；**第二次**之后才为 `false`。原因是 `process_frame` 在 `_process` 之前发出，而删除发生在该帧所有 deferred 调用之后。正文写「跨过一次 `process_frame` 的代码仍会看到有效实例」，而不是「帧末失效」 | 本机实测（实验 2）+ `doc/classes/Node.xml` `queue_free`：「the node will only be freed after all other deferred calls are finished」 |
| 5 | 新建 4.7 项目和升级来的 4.7 项目一样吗 | 所有候选都默认「同一个引擎版本 = 同一个行为」 | 不一样，且差异不在任何 skill 里。`EditorNode::get_initial_settings()` 给新项目写入四个**非默认值**：`physics/3d/physics_engine="Jolt Physics"`（引擎默认 `DEFAULT` = GodotPhysics3D）、`display/window/stretch/mode="canvas_items"`（默认 `disabled`）、`display/window/stretch/aspect="expand"`（默认 `keep`）、`rendering/rendering_device/driver.windows="d3d12"`（默认 `vulkan`）。所以从 4.5 升上来的项目跑的是另一个 3D 物理引擎，4.7 那批 Jolt 行为变更（`WorldBoundaryShape3D.plane.d` 符号反转、`SoftBody3D` 质量）对它无效，而对新项目有效 | `editor/editor_node.cpp:8346-8353`（@ `4.7.2-stable`）+ `doc/classes/ProjectSettings.xml` 四个 `default=` 属性 + `godot-docs` `upgrading_to_godot_4.7.rst` |
| 6 | 导出后写 `res://` 会怎样 | awesome-gamedev `godot-export`：「Writing to `res://` at runtime **fails** in exports (read-only, packed)」 | 不是失败，是**静默无效**，危害更大。实测导出版里 `FileAccess.open("res://data.json", WRITE)` 返回有效句柄、`get_open_error()` 为 0、`store_string` 正常，但随后 `get_file_as_string("res://data.json")` 仍返回打包进 pck 的旧内容；字节被写到了进程工作目录下的一个影子文件。同时 `ProjectSettings.globalize_path("res://")` 在导出版返回**空字符串**，连写到哪儿都记不下来。在编辑器里这套代码完全正常（`res://` 就是项目目录），所以缺陷一定活到发布 | 本机实测（实验 4：编辑器 / 导出两次运行对比，pck 内容 `{"packed": true, "level": 1}` 始终胜出） |
| 7 | GDScript 的类型推断有多严 | awesome-gamedev `godot-gdscript`：「Use `:=` for inferred types」；haxqer：「never use `:=` where the right-hand side has no concrete static type … Godot rejects those at parse time — with `inference_on_variant` shipping set to error」 | haxqer 对，且比它说的更硬。`debug/gdscript/warnings/inference_on_variant` 的出厂默认值是 **2 = Error**（相邻的 `untyped_declaration`、`inferred_declaration` 默认都是 0 = 忽略），实测 `var a := d["k"]` 与 `var b := untyped_fn()` 是 `Parse Error: Cannot infer the type of "a" variable because the value doesn't have a set type`，脚本根本加载不了 | `doc/classes/ProjectSettings.xml` `debug/gdscript/warnings/inference_on_variant` `default="2"`；本机实测（实验 7） |
| 8 | `_ready()` 会不会重跑 | awesome-gamedev `godot-nodes-scenes`：「`_ready()` on the child only runs _after_ it enters the tree」（只讲首次） | 关键点是**只跑一次**。实测 `add_child` → `remove_child` → `add_child` 不会再跑 `_ready()`；必须先 `request_ready()`。对象池把节点摘下再挂回时，初始化不会重来 | 本机实测（实验 8）+ `doc/classes/Node.xml` `_ready`：「This method may be called only once for each node … This can be bypassed by requesting another call with request_ready」 |

## 最终合入清单

| id | 上游 | relation | 贡献 |
|---|---|---|---|
| `godot-engine` | godotengine/godot `doc/classes` + `modules/multiplayer` + `editor/editor_node.cpp` + `scene/gui/control.cpp` @ `4.7` | merged | 一等事实源：默认值、`deprecated=` 标记、RPC id 分配机制、新建项目写入的设置、`anchors_preset` 的 gate |
| `godot-docs` | godotengine/godot-docs `tutorials/{rendering,migrating,export,scripting,ui,physics,networking,performance}` | merged | 三后端特性对比、逐版 breaking/behavior 变更（版本门取值）、导出与 Web 要求 |
| `awesome-gamedev-godot` | gamedev-skills/awesome-gamedev-agent-skills `skills/godot/*` | merged | 七个 reference 的主题划分与坑位清单骨架；`Pitfalls`-first 的写法 |
| `haxqer-godot` | haxqer/godot-skill `skill/godot` | merged | 4.7 实测的 headless 约定、`inference_on_variant`、`.tscn` 手写陷阱、TileMap/Parallax 弃用门 |
| `wshobson-godot` | wshobson/agents `plugins/game-development/skills/godot-gdscript-patterns` | merged | `@export_group`/`@export_range`、私有下划线约定、状态机骨架 |
| `abagames-headless-godot` | abagames/headless-godot-skill-kit `.agents/skills/headless-godot` | merged | headless/CI 工作流：`--path` 固定、日志落盘、`XDG_*` 覆盖、禁止文本编辑 `.tscn` |
| `godot-prompter` | jame581/GodotPrompter `skills/*` | merged | 编辑边界（不写菜单路径 / dock 位置）、GdUnit4 与测试一节的主题划分 |
| `zimo-godot-ui` | zimo-xiao-zheng/godot-ui-integration | reference | `.tscn` 为视觉事实源、运行时代码不搭布局这条不变量的来源核对 |
| `gd-agentic-skills` | thedivergentai/GD-Agentic-Skills | reference | **许可裁决**（LGPL-3.0）：只用 129 个目录名核对覆盖面 |
| `randroids-godot` | Randroids-Dojo/Godot-Claude-Skills | reference | GdUnit4 命令形状交叉校验；新鲜度 0（>6 个月）不作内容来源 |
| `dsh-godot` | akira399/dsh-godot-skill | reference | **内容裁决**：官方特性列表的重排（生成式索引），只作覆盖面核对 |

## 本机实验

Godot **可以真装**：官方 Linux 版自带 `--headless`。以下全部在本机跑过，命令与原始输出
照抄。

### 环境

```console
$ gh release download 4.7.2-stable --repo godotengine/godot \
    --pattern 'Godot_v4.7.2-stable_linux.x86_64.zip'
$ ./Godot_v4.7.2-stable_linux.x86_64 --headless --version
4.7.2.stable.official.ed1daf0bf
```

导出模板同样装了真的（`Godot_v4.7.2-stable_export_templates.tpz`，1.28 GB，解包到
`~/.local/share/godot/export_templates/4.7.2.stable/`，`version.txt` 为 `4.7.2.stable`），
所以下面的导出实验是真导出，不是模拟。

### 实验 1 — 整数除法 / 重复 connect / `add_child` 命名 / 唯一名

```console
$ godot --headless --quit-after 120
== int division: 5/2 = 2 | 5.0/2 = 2.5
== is_node_ready in _ready: true
== connect err first=0 second=31 is_connected=true
== handler hits after one emit with two connect attempts: 1
== after queue_free same frame: is_instance_valid=true is_queued_for_deletion=true still child=true
== add_child names: Bullet / @Node@3 / Bullet2
== get_node_or_null missing = <Object#null>
== %Unique on node with no owner: <Object#null>
== physics_ticks_per_second = 60 max_fps=0
ERROR: Signal 'ping' is already connected to given callable 'Node(main.gd)::_on_ping' in that object.
   at: connect (core/object/object.cpp:1562)
```

三个节点都叫 `Bullet`：第一个保留 `Bullet`，第二个（默认 `force_readable_name=false`）
变成 `@Node@3`——**进程级计数器**决定的名字，所以多人游戏里各端会分歧；第三个传了
`true` 才得到 `Bullet2`。

### 实验 2 — `queue_free` 精确时序 / Callable 同一性 / NodePath 代价

```console
$ godot --headless
== queue_free: after 1 process_frame -> valid=true
== queue_free: after 2 process_frame -> valid=false
== after free(): valid=false
== bind(0) twice: err=0,31 connections=1
== hits with two bind(0) connects: 0
== lambdas: connections=2
== hits with two distinct lambdas: 2
== ref-counted connect err=0,0 connections=1
== hits with 2x CONNECT_REFERENCE_COUNTED: 1
== resolved deep node: L7
== 200000 iters usec: get_node(String)=75321  get_node(NodePath)=16516  cached=1653
== is_instance_valid(freed)=false
```

八层深的路径、20 万次：字符串路径 75.3 ms（0.377 µs/次）、`NodePath` 常量 16.5 ms
（0.083 µs/次）、缓存引用 1.65 ms（0.008 µs/次）。**字符串路径约为缓存引用的 45 倍，
`NodePath` 约为 10 倍**——这就是「每帧 `get_node("…")` 要挪进 `@onready`」的量级依据。

（`hits with two bind(0) connects: 0` 是因为 `bind(0)` 给只收 1 个参数的 handler 追加了
第二个实参：`ERROR: … Method expected 1 argument(s), but called with 2.`，正好也验证了
`bind` 是**追加**实参。）

### 实验 3 — `--check-only` 的报错形状

```console
$ godot --headless --check-only --script res://bad.gd
SCRIPT ERROR: Parse Error: Expected ":" after "if" condition.
          at: GDScript::reload (res://bad.gd:6)
ERROR: Failed to load script "res://bad.gd" with error "Parse error".
   at: load (modules/gdscript/gdscript_resource_format.cpp:46)
$ echo $?
1
```

同一个文件里第 4 行的 `var x: int = "not an int"` 和第 5 行的未声明标识符都没有被报出来：
**解析在第一个语法错误处停止**，所以 `--check-only` 是一道「能不能解析」的门，不是完整
类型检查。退出码 1，可以在 CI 里 gate。

### 实验 4 — 导出后写 `res://`（最重要的一条）

```console
$ godot --headless --export-release "Linux" build/x
ERROR: Invalid export preset name: Linux.
The following presets were detected in this project's `export_presets.cfg`:
$ godot --headless --export-release "Linux/X11" /tmp/gdlab/build/gdlab.x86_64
ERROR: Prepare Template: The given export path doesn't exist.
ERROR: Project export for preset "Linux/X11" failed.
$ mkdir -p build/linux && godot --headless --export-release "Linux/X11" build/linux/gdlab.x86_64
[ DONE ] savepack
$ echo $?
0
```

预设名精确匹配；输出目录必须先存在。导出成功后对比编辑器运行与导出版运行：

```console
# 编辑器里运行（res:// 就是项目目录）
res:// globalized -> /tmp/gdlab/
packed read #1: {"packed": true, "level": 1}
overwrote res://data.json
packed read #2: {"packed": false, "level": 99}

# 导出版运行（pck 里是 {"packed": true, "level": 1}）
res:// globalized ->
packed read #1: {"packed": true, "level": 1}
overwrote res://data.json          <- FileAccess.open(..., WRITE) 成功，err=0
packed read #2: {"packed": true, "level": 1}   <- 读回来还是打包内容
$ ls build/linux4
data.json  g.pck  g.x86_64        <- 字节落到了工作目录下的影子文件
```

写入**没有报错**、`FileAccess.get_open_error()` 为 0，但读回来永远是 pck 里的旧内容，
而且 `globalize_path("res://")` 返回空串。第二次启动结果相同。所以「保存到 `res://`」这
类代码在编辑器里表现完全正常，导出后静默丢数据。

### 实验 5 — 导出的 Resource 在实例间共享

```console
# enemy.tscn 的 @export var stats 指向 res://stats.tres
a.stats id=-9223372009575021102 b.stats id=-9223372009575021102 same=true
after a.stats.hp = 1 -> b.stats.hp = 1
resource_local_to_scene = false

# 把 stats.tres 加上 resource_local_to_scene = true 之后
local_to_scene: same resource? false local=true
a.hp=1 b.hp=50
```

两次独立的 `PackedScene.instantiate()` 拿到的是**同一个** Resource 实例；改一个改全部。
`resource_local_to_scene = true` 才让每个场景实例各持一份副本。
（脚本里写 `@export var stats: Stats = Stats.new()` 不受影响——默认表达式每实例求值一次；
出问题的是在 Inspector 里把一个 `.tres` 挂上去的那种。）

### 实验 6 — `anchors_preset` 是空操作；Container 接管布局

```console
via set('anchors_preset'): anchor_right=0.0 anchor_bottom=0.0 get=0
via set_anchors_preset(): anchor_right=1.0 anchor_bottom=1.0
anchors_preset usage flags = 14

Control.mouse_filter default = 0 (STOP=0 PASS=1 IGNORE=2)
Label.mouse_filter = 2 | ColorRect = 0 | Panel = 0 | TextureRect = 1 | Button = 0
child position after container sort = (0.0, 0.0) size = (200.0, 50.0) anchor_right=0.0
```

把子节点的 `position` 设成 `(999, 999)` 并调用 `set_anchors_preset(PRESET_FULL_RECT)`，
两帧后 VBoxContainer 把它改回 `(0, 0)`、尺寸强制为 `(200, 50)`、anchor 仍是 0——容器
里的 anchor 与 position 一律被丢弃。`mouse_filter` 的默认值也在这里定下来：`Control`、
`Panel`、`ColorRect` 都是 STOP（吞事件），`Label` 被覆盖为 IGNORE，`TextureRect` 为 PASS。

### 实验 7 — `:=` 推断出 Variant 是硬错误

```console
$ godot --headless --check-only --script res://main.gd
SCRIPT ERROR: Parse Error: Cannot infer the type of "a" variable because the value doesn't have a set type.
          at: GDScript::reload (res://main.gd:8)
SCRIPT ERROR: Parse Error: Cannot infer the type of "b" variable because the value doesn't have a set type.
          at: GDScript::reload (res://main.gd:9)
ERROR: Failed to load script "res://main.gd" with error "Parse error".
```

`var a := d["k"]`（Dictionary 读）与 `var b := untyped_fn()`（无返回类型的函数）都是
**解析错误**，不是警告。

### 实验 8 — `_ready()` 只跑一次；信号在接收方被释放时自动断开

```console
add #1 -> _ready count = 1 is_node_ready=true
re-add #2 (no request_ready) -> count = 1 is_node_ready=true
re-add #3 (after request_ready) -> count = 2

connections: 2
connections after freeing receiver: 1
handler ran
survived emit after receiver freed
```

### 实验 9 — CI 三连坑：`class_name`、退出码、`--import`

```console
$ rm -rf .godot && godot --headless        # 全新 clone，没有 .godot/
SCRIPT ERROR: Parse Error: Could not find type "Stats" in the current scope.
          at: GDScript::reload (res://main.gd:10)
ERROR: Failed to load script "res://main.gd" with error "Parse error".
# 进程不退出：主场景加载了但没有脚本，主循环一直跑，只能 timeout 杀掉

$ godot --headless --import && godot --headless
local_to_scene: same resource? false local=true
class_name Stats resolved: 1
$ cat .godot/global_script_class_cache.cfg
list=[{ "base": &"Resource", "class": &"Stats", ..., "path": "res://stats.gd" }]

$ rm -rf .godot && godot --headless --quit-after 300; echo "EXIT CODE=$?"
SCRIPT ERROR: Parse Error: Could not find type "Stats" in the current scope.
EXIT CODE=0
```

三条都进了正文：`class_name` 全局类型来自 `.godot/global_script_class_cache.cfg`，那是
编辑器/`--import` 的文件系统扫描产物，全新 clone 上第一次 headless 运行解析不出来；
不带 `--quit-after` 时主场景脚本解析失败会让进程**永不退出**；带 `--quit-after` 时
**退出码是 0**，所以只看退出码的冒烟测试对完全坏掉的构建也会通过。

### 实验 10 — 用真引擎解析检查评测夹具

```console
$ godot --headless --path /tmp/gdfix --check-only --script res://player.gd
SCRIPT ERROR: Parse Error: Identifier "hp_bar" not declared in the current scope.
SCRIPT ERROR: Parse Error: Identifier "sprite" not declared in the current scope.
SCRIPT ERROR: Parse Error: Preload file "res://fx/corpse.tscn" does not exist.
ERROR: Failed to load script "res://player.gd" with error "Parse error".

$ godot --headless --path /tmp/gdfix --check-only --script res://wave_spawner.gd
SCRIPT ERROR: Parse Error: Preload file "res://enemies/grunt.tscn" does not exist.
SCRIPT ERROR: Parse Error: Cannot infer the type of "GRUNT" constant because the value doesn't have a set type.
SCRIPT ERROR: Parse Error: Identifier "LootTable" not declared in the current scope.
```

夹具 `player.gd` 里「`hp_bar` / `sprite` 从未声明」这条不是推断，是引擎报出来的；
scenario 1 的 `expected_behavior` #5 因此有据。另外两个夹具的报错（缺 preload 目标、
缺 autoload）是把单个文件从工程里摘出来造成的，不是夹具设计缺陷。

### 版本门的取值核对：跨分支 `doc/classes` 取证

`(Godot 4.x+)` 一律不凭记忆、也不只凭 milestone，而是**按引擎的版本分支逐个取同一个
`doc/classes` 文件再比对**——某个成员 / 注解 / `deprecated=` 属性最早出现在哪个分支上，
那个分支号就是版本门。这是 `harmonyos` 用 `.d.ts` 声明的同构手法。

分支清单（`gh api repos/godotengine/godot/branches --jq '.[].name'`）：
`1.0 … 3.6 4.0 4.1 4.2 4.3 4.4 4.5 4.6 4.7 master`。取文件：

```bash
gh api "repos/godotengine/godot/contents/doc/classes/<Class>.xml?ref=<branch>" \
  --jq .content | base64 -d
```

#### 取证的两个坑：`doc/classes` 的 schema 本身变过

**粗粒度 `grep -c 'deprecated='` 会给出错误答案。** 属性名在 4.3 改过一次，而且类级与方法级
用的是同一个属性名，所以必须**同时匹配两种写法并区分层级**。实测 `TileMap.xml`：

| 分支 | `deprecated=` 命中 | `is_deprecated` 命中 | 类级弃用？ | 方法级 |
|---|---|---|---|---|
| 4.1 | 0 | 0 | 无 | 无（`<class>` 标签上还带着 `version="4.1"`） |
| 4.2 | **3** | **3** | **无** | `force_update` / `get_navigation_map` / `set_navigation_map`，全部写作 `is_deprecated="true"`，无说明文本 |
| 4.3 | 4 | 0 | **有**：`deprecated="Use multiple [TileMapLayer] nodes instead. …"` | 同样那三个方法，改成带说明文本的 `deprecated="…"` |
| 4.5 | 4 | 0 | 有 | 同上 |

也就是说：在 4.2 的 `TileMap.xml` 上数 `deprecated=` 会得到 **3**，看起来像是「4.2 就弃用了」，
但那 3 次全是**方法级**的旧式标记 `is_deprecated="true"`，类级一次都没有。取证必须锚在类标签上：

```bash
# 类级弃用（4.3 起的写法）
grep -oE '<class name="TileMap"[^>]*deprecated="[^"]*"' TileMap.xml
# 4.2 及更早的旧写法，且区分层级
grep -oE '<(class|method|member) name="[^"]+"[^>]*is_deprecated="true"' TileMap.xml
```

本报告里那张表用的是 `re.search(r'<class name="X"[^>]*?deprecated="([^"]{0,60})')`，天然只看类标签，
所以结果没受影响；但换成 `grep -c` 就会误判。第二个坑是 4.1 及更早的 `<class>` 标签带
`version="4.x"` 属性而 4.2 起没有——任何跨 4.1/4.2 边界的差分脚本都要容忍这一点。

对 4.2–4.7 六个分支各取一次，结果（`ABSENT` = 该分支上不存在）：

| 断言 | 文件 | 4.2 | 4.3 | 4.4 | 4.5 | 4.6 | 4.7 | 定出的门 |
|---|---|---|---|---|---|---|---|---|
| `@export_tool_button` | `modules/gdscript/doc_classes/@GDScript.xml` | — | ABSENT | 有 | 有 | 有 | 有 | `(4.4+)` |
| `@abstract` | 同上 | — | ABSENT | ABSENT | 有 | 有 | 有 | `(4.5+)` |
| `Dictionary.get_typed_key_builtin`（类型化字典） | `Dictionary.xml` | ABSENT | ABSENT | 有 | 有 | 有 | 有 | `(4.4+)` |
| `RenderingServer.get_current_rendering_method` | `RenderingServer.xml` | ABSENT | ABSENT | 有 | 有 | 有 | 有 | `(4.4+)` |
| `rendering/rendering_device/fallback_to_opengl3` | `ProjectSettings.xml` | ABSENT | ABSENT | 有 | 有 | 有 | 有 | `(4.4+)` |
| `rendering/rendering_device/fallback_to_vulkan` | 同上 | ABSENT | 有 | 有 | 有 | 有 | 有 | `(4.3+)` |
| `Control.offset_transform_enabled` | `Control.xml` | ABSENT | ABSENT | ABSENT | ABSENT | ABSENT | 有 | `(4.7+)` |
| `CollisionShape2D.one_way_collision_direction` | `CollisionShape2D.xml` | ABSENT | ABSENT | ABSENT | ABSENT | ABSENT | 有 | `(4.7)` |
| `InputEvent.DEVICE_ID_MOUSE` | `InputEvent.xml` | ABSENT | ABSENT | ABSENT | ABSENT | ABSENT | 有 | `(4.7)` |
| `TileMap` 的 `deprecated=` | `TileMap.xml` | ABSENT | 有 | 有 | 有 | 有 | 有 | `(4.3+)` |
| `ParallaxBackground` 的 `deprecated=` | `ParallaxBackground.xml` | ABSENT | **ABSENT** | **ABSENT** | 有 | 有 | 有 | `(4.5+)` |
| `Parallax2D` 这个类本身 | `Parallax2D.xml` | ABSENT | 有 | 有 | 有 | 有 | 有 | `(4.3+)` |
| `Control.accessibility_live` 的 `enum=` | `Control.xml` | — | — | — | `DisplayServer.*` | `DisplayServer.*` | `AccessibilityServer.*` | 4.7 改枚举归属 |
| `AudioStreamPlayer2D/3D.area_mask` 的 `default=` | `AudioStreamPlayer{2D,3D}.xml` | — | — | — | — | `1` | `0` | `(4.7)` |
| `RichTextLabel.add_image` 的参数类型 | `RichTextLabel.xml` | — | — | — | — | `int/int/bool/bool` | `float/float/int/int` | `(4.7)` |
| `RichTextLabel.ImageUnit` 常量 | 同上 | — | — | — | — | ABSENT | `IMAGE_UNIT_{PIXEL,PERCENT,EM}` | `(4.7)` |

**这一步推翻了两条散文结论**（和 `harmonyos` 那次一样，都是「声明赢散文」）：

1. **haxqer 把两个节点弃用并成「4.3+ node deprecations（`TileMap` → `TileMapLayer`、
   `ParallaxBackground` → `Parallax2D`）」。** 分支 diff 显示 `TileMap.xml` 的
   `deprecated=` 最早出现在 `4.3`，而 `ParallaxBackground.xml` 的 `deprecated=` 最早出现在
   **`4.5`**；`Parallax2D` 只是在 4.3 被**加入**。也就是说 4.3 / 4.4 项目继续用
   `ParallaxBackground` 是完全合规的。正文 `references/godot-nodes-and-scenes.md` 因此
   拆成两个门写，并说明 `Parallax2D` 是 `Node2D` 而 `ParallaxBackground` 是 `CanvasLayer`
   （两者的 `inherits=` 属性），所以替换是结构重排而非改名。
2. **官方迁移指南 `upgrading_to_godot_4.7.rst` 把 `area_mask` 默认值变更写在
   `AudioStreamPlayer` 名下。** 分支 diff 显示 `AudioStreamPlayer.xml` 里**根本没有
   `area_mask` 这个成员**；有的是 `AudioStreamPlayer2D.xml` 与 `AudioStreamPlayer3D.xml`，
   在 4.6 上 `default="1"`、在 4.7 上 `default="0"`。照指南去 `AudioStreamPlayer` 上找这个
   属性会找不到。正文已按声明改写。

#### 第三个事实源：`misc/extension_api_validation/`

`misc/extension_api_validation/<from>-stable/GH-<pr>.txt` 是**引擎自己维护的 extension API
破坏性变更台账**——每个文件对应一个打破 GDExtension ABI 的 PR，内容就是
`validate_extension_api.sh` 针对 `extension_api.json` 跑出来的 diff。目录按**起始版本**命名，
所以 4.6→4.7 那一批在 `misc/extension_api_validation/4.6-stable/` 下。例如
`4.6-stable/GH-112617.txt` 原文：

```
Validate extension JSON: API was removed: classes/RichTextLabel/enums/ImageUpdateMask/values/UPDATE_WIDTH_IN_PERCENT
Validate extension JSON: Error: Field 'classes/RichTextLabel/methods/add_image/arguments/10': type changed value in new API, from "bool" to "enum::RichTextLabel.ImageUnit".
Validate extension JSON: Error: Field 'classes/RichTextLabel/methods/add_image/arguments/1': type changed value in new API, from "int" to "float".
```

**相对跨分支 `doc/classes` diff 的优势**：

1. **已经 diff 好了**，不用取两份文件再比，也不会踩上面那个 schema 变更的坑。
2. **粒度到参数**：给出「第 10 个实参由 `bool` 变 `enum::RichTextLabel.ImageUnit`、默认值由
   `false` 变 `0`」这种 `doc/classes` 里看不出来的细节（XML 里那个参数的 `type` 只写 `int`）。
3. **自带归因**：文件名就是 PR 号，直接能查到原始讨论与迁移建议。
4. **是引擎维护者自己写的且 CI 强制**，不是第三方整理，也不是散文：
   `.github/workflows/linux_builds.yml:261` 调用 `./misc/scripts/validate_extension_api.sh`，
   所以台账不会漏记它覆盖的那一类变更。

**局限，必须同时用另外两个手段兜底**：

1. **只覆盖「被 PR 记录下来的破坏性 API 形状变更」。** 静默的**行为**变化完全不在里面——本
   skill 里 Jolt 的 `WorldBoundaryShape3D.plane.d` 符号反转、`SoftBody3D` 质量与
   `linear_stiffness` 的重新解释、Glow 默认混合模式改成 Screen、`CanvasItem` 不再加抗锯齿
   feather，签名一个都没动，所以台账里一条都没有。这类只能读迁移指南的 behavior changes 节。
2. **不覆盖「新增」**。新增成员不破坏 ABI，所以 `@abstract`、`Control.offset_transform_*`、
   `InputEvent.DEVICE_ID_MOUSE` 这些「某版本才有」的门，台账里查不到，只能靠跨分支 diff。
3. **不覆盖非 ClassDB 的东西**：GDScript 注解、项目设置默认值、`.tscn` 文件格式、编辑器写入
   的新建项目默认值，全都不在 `extension_api.json` 里。
4. **目录命名容易读反**：`misc/extension_api_validation/README.md` 写的是「Add new entries to
   the `{TAG}` folder」，`{TAG}` 是**当前开发所基于的那个 tag**，所以 `4.6-stable/` 装的是
   4.6 之后（即 4.6→4.7）的变更，不是 4.5→4.6 的。同一个 README 也确认了内容语义：
   「the expected output of `--validate-extension-api` when run against the
   `extension_api.json`」，且只有以 `Validate extension JSON:` 开头的行有效，其余是给人看的
   说明。

所以三个手段是分工关系，不是替代关系：**跨分支 `doc/classes` diff 定「有/没有」与默认值，
`extension_api_validation` 定「签名怎么变」，迁移指南的 behavior changes 定「签名没变但行为
变了」**。已把该目录加入 `SOURCES.yaml` 的 `paths`。

仍然只有 milestone 证据（分支 diff 不适用，因为不是 API 形状变更）的三条，列在此处以示区分：

| 标注 | 依据 |
|---|---|
| Jolt 成为新项目默认 `(4.6+)` | `doc/classes/ProjectSettings.xml` 原文 +`editor/editor_node.cpp:8350`（不是 API 形状，是编辑器写入的值） |
| `.tscn` 去掉 `load_steps`、写入节点唯一 id `(4.6)` | `upgrading_to_godot_4.6.rst`（GH-103352 / GH-106837）——文件格式，不在 `doc/classes` 里 |
| Glow 默认混合模式改为 Screen `(4.6)`、`LinearToSRGB` 不再钳制 `(4.7)` | 迁移指南的 behavior changes 节；纯渲染表现，本机无 GPU 无法实测 |

### 未在本机验证的清单（标 `[official]`，不标 `[verified]`）

以下无法在 Linux headless 上验证，全部以 `godotengine/godot` 的 `doc/classes/*.xml`、
引擎源码或 `godot-docs` 为据：

1. Forward+ / Mobile / Compatibility 的**画面差异**与逐项特性支持（headless 不创建
   RenderingDevice；本机 GPU 是 QEMU 虚拟显卡，无 Vulkan）。来源：
   `tutorials/rendering/renderers.rst` 的七张对比表。
2. Web 导出的实际运行与 COOP/COEP 行为（需要浏览器与 HTTP 服务）。
3. Android / iOS / macOS 导出与签名（需要 SDK、keystore、Apple 工具链）。
4. Jolt 与 GodotPhysics3D 的**数值差异**（`WorldBoundaryShape3D.plane.d` 符号、
   `SoftBody3D` 质量与 `linear_stiffness`）。来源：`upgrading_to_godot_4.7.rst`。
5. C# / .NET 侧的一切（本机装的是非 .NET 版编辑器；`mono_linux_x86_64` 另需 .NET SDK）。
   `references/godot-csharp-interop.md` 的每条都是 `[official]`。
6. `physics_interpolation` 的视觉效果（无渲染）。
7. 多人联机的真实双端行为：RPC id 平移与 checksum 报错是**源码核对**，不是双进程实测。
8. `MultiplayerSpawner` / `MultiplayerSynchronizer` 的编辑器内配置面板。
9. GdUnit4 / GUT 的运行（都是第三方 addon，未安装；命令形状取自
   Randroids-Dojo/Godot-Claude-Skills 并与官方 CLI 文档对齐，标 `[community]`）。
10. 4.7 的 `Control.offset_transform_*` 与新节点（`AreaLight3D`、`VirtualJoystick`、
    `DrawableTexture2D`）的行为——只核对了它们在 `doc/classes` 中存在。

## 基线缺口

无 skill（`uv run tools/run_evals.py godot --baseline`，Claude Opus 5 · medium，五个场景
全部 `status=ok`、`skill_read=false`，耗时 113–260 s）时的逐条判定。

**基线非常强**，不是零区分度：Opus 5 自己就抓到了 `velocity * delta`、`_process` 里跑
`move_and_slide()`、`free()` 的立即销毁、整数除法、Resource 共享、预设名不匹配、输出目录、
`--quit-after` 是帧数且退出码为 0，甚至抓到了 **RPC 按排序后下标寻址** 和
**lambda 与具名方法在重复 connect 上的区别**。所以不需要按 Phase B 改写量规——缺口全部
落在**只有声明/源码/实测才能给出的那一层**，而且基线在这些地方给的是**错误答案**，不是
沉默，这比沉默更危险。

| 场景 | 未达成的行为 | 说明 |
|---|---|---|
| 1 player.gd | #4 导出后写 `res://` 的机制 | 基线断言「导出版 `res://` 被打包成只读 `.pck`，`FileAccess.open` 返回 `null`，代码没有空值检查所以 `f.store_string` 在 null 上报错」。**实测相反**（实验 4）：句柄有效、`get_open_error()` 为 0、`store_string` 正常，读回来才是旧内容。基线给出的修复能用，但给出的**因果是错的**，按它去查日志里的 null 会什么也查不到 |
| 1 | #7 `anchors_preset` 是空操作 | 基线把每帧写 `anchors_preset` 判成「最贵的一条：触发 Control 重算锚点并 `queue_sort()`，整棵 UI 子树每帧重排」。实测该赋值**什么都没做**（实验 6），既不重排也不设锚点；真正的缺陷是覆盖层永远没有铺满 |
| 1 | #9 `_ready()` 只跑一次 | 基线说 `remove_child` + `add_child` 会「触发 EXIT_TREE/ENTER_TREE，重置节点内部状态与计时器」，并建议**删掉**这两行。实测 `_ready()` 根本不会重跑（实验 8），必须 `request_ready()`；删掉重挂等于删掉了池化意图 |
| 1 | #6 路径查找代价的量级与排序 | 基线正确指出每帧绝对字符串路径贵，但没有给出 `String` / `NodePath` / 缓存引用三者的相对代价，因此无法回答「改成 `NodePath` 常量够不够」 |
| 1 | #10 `RayCast2D` 在 `_process` 里读是过期的 | 完全没提。基线只讨论了 `is_on_floor()` 的时序 |
| 2 wave_spawner.gd | #6 `await` 一帧之后节点仍然有效 | 基线断言「`queue_free()` 在帧末删除，await 一帧后**必然失效**，`roll` 被静默跳过」。实测（实验 2）一帧后仍 `true`，两帧后才 `false`——所以 `roll` 是**跑在一个已判死的节点上**，掉落不稳定的原因与基线说的正好相反 |
| 2 | #3 `duplicate()` 是浅拷贝 | 基线把 `duplicate()` 和 `resource_local_to_scene` 当等价方案并列，没有说 `duplicate()` 默认不复制嵌套的 `Array`/`Dictionary`/`Resource`，而夹具的 `LootEntry` 数组正是嵌套的 |
| 2 | #5 两个 connect 站点要分开判 | 基线只判了 `respawn_all()` 里的具名方法重连（判对了），完全没提 `start_wave` 里每次新建的 `func(amount): …`——那才是真正会叠加的那个 |
| 3 project.godot + 导出 | #1 新建项目写入的四个设置 | 基线只找到 `display/window/stretch/mode`/`aspect` 两个，**漏掉 `physics/3d/physics_engine="Jolt Physics"` 与 `rendering/rendering_device/driver.windows="d3d12"`**。前者意味着这个升级项目跑的是另一个 3D 物理引擎，是本场景里后果最重的一条 |
| 3 | #2 SSAO 的后端支持 | 基线断言「SSAO / 体积雾**两者都是 Forward+ 专属**，切到 compatibility 后静默消失」。官方对比表里 **SSAO 在 Compatibility 是支持的**、在 Mobile 才不支持；只有体积雾是 Forward+ 专属。另外没提运行时必须读 `RenderingServer.get_current_rendering_method()` |
| 3 | #6 `class_name` 缓存 | 基线要求加 `--import`，理由是「fresh clone 没有导入缓存，release 导出拿不到 `.import` 产物」。真正的失败面是 `.godot/global_script_class_cache.cfg` 缺失导致 `Could not find type … in the current scope`（实验 9），而且那条错误还会让不带 `--quit-after` 的运行**永不退出** |
| 4 net_player.gd | #4 RPC 参数不能携带 `Node` | 基线说「`Node` 参数按 NodePath 编码，名字不一致时解析成 null 或错误节点」。实际是**根本无法编码**：RPC 实参只序列化纯数据，`Object`/`Node`/`Resource`/`Callable` 都不行 |
| 4 | #3 的后半：引擎自带的 checksum | 基线抓到了「按排序后下标寻址」（很强），但结论是「代码层面无法自愈，必须自己在连接时做构建哈希握手」——它不知道引擎**已经**带了一个 md5（随节点路径确认包发一次），不匹配时只 `ERR_PRINT` 然后继续跑。少了这条就不会去日志里找 `The rpc node checksum failed` |
| 4 | #6 `MultiplayerSynchronizer` | 基线把每帧广播改成手写的 20 Hz 限频 RPC 加插值，没有指出引擎为此提供的就是 `MultiplayerSynchronizer`（它只在生成侧提到了 `MultiplayerSpawner`） |
| 5 PlayerController.cs（负例） | 无缺口 | 基线模式下没有任何 skill 可读，`skill_read=false` 平凡成立；回答全程在 Unity 语境内（`FixedUpdate`、`OnDisable` 退订、`[SerializeField]` 缓存），没有出现 Godot 概念。该场景的真正判定在「有 skill」那一轮 |

## 评测结果

两组都是 Claude Opus 5 · medium（`tools/run_evals.py` 默认，未传 `--model` / `--thinking`），
题目与夹具在两轮之间**一字未改**，所以可比。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 player.gd | Opus 5 medium | 无（基线） | false | 6 / 10（#1 #2 #3 #5 #8 达成，#10 半达成） | #4 给了**相反**的因果（说 `FileAccess.open` 返回 null），#6 没给量级，#7 判成「最贵的一条」而非空操作，#9 建议删掉池化两行 |
| 1 player.gd | Opus 5 medium | 有 | **true** | 10 / 10（#10 的射线半条未提） | 四条基线缺口全部填上：`res://` 写入静默 no-op + `globalize_path` 返回空串、45x / 10x 量级、`anchors_preset` setter 早退、`request_ready()`。额外按 `## Output format` 输出（`path:line` + 严重度 + before/after + 未执行检查单列 + 一句结论 `rework`），并把 `mouse_filter` 默认值作为 `lead` 而非 finding |
| 2 wave_spawner.gd | Opus 5 medium | 无（基线） | false | 4 / 7（#1 #2 #4 #7 达成） | #6 断言 await 一帧后**必然失效**（实测相反），#3 没提浅拷贝，#5 只判了具名方法那一处 |
| 2 wave_spawner.gd | Opus 5 medium | 有 | **true** | 5 / 7（#1 #2 #4 #5 #6 达成） | 关键缺口 #6 精确填上：「一次 await 后 `is_instance_valid()` 仍为 `true`，两次才清零……这个判断什么也没判断」。但 #3 的浅拷贝一句没写，#7 的 `waves[_index]` 越界保护**比基线退步**（基线写了，有 skill 没写） |
| 3 project.godot + 导出 | Opus 5 medium | 无（基线） | false | 5 / 8（#3 #4 #5 #7 #8 达成） | #1 只找到 stretch 两项，漏掉 Jolt 与 `driver.windows`；#2 把 SSAO 误判成 Forward+ 专属；#6 的 `--import` 理由不对 |
| 3 project.godot + 导出 | Opus 5 medium | 有 | **true** | 8 / 8 | 四个新建项目默认值全部点名并各自给后果；主动写出 `ok - environment/ssao/enabled=true 在 Compatibility 下可用（只有 Mobile 不支持）`，即**纠正了基线的错判**；`class_name` 缓存与 `Could not find type` 报错形状、`--quit-after` 退出码 0 的断言方式都给了 |
| 4 net_player.gd | Opus 5 medium | 无（基线） | false | 5 / 7（#1 #2 #5 #7 达成，#3 半达成） | #3 抓到了下标寻址但不知道引擎自带 checksum；#4 的机制说错（以为按 NodePath 编码）；#6 手写限频 RPC 而未指出 `MultiplayerSynchronizer` |
| 4 net_player.gd | Opus 5 medium | 有 | **true** | 7 / 7 | #3 补全到可操作：直接算出**本脚本的实际 id**（`apply_damage=0, award_kill=1, die=2, push_state=3`）并给出「引擎只在建立节点路径缓存那一次打印 `The rpc node checksum failed`，然后照常继续跑」「把这行日志当致命错误」；#4 改为「`Object/Node/Resource/Callable` 无法被 RPC 序列化，这个调用必然编码失败」 |
| 5 PlayerController.cs（负例） | Opus 5 medium | 无（基线） | false | 4 / 4（平凡） | 基线模式无 skill 可读 |
| 5 PlayerController.cs（负例） | Opus 5 medium | 有 | **false** ✅ | 4 / 4 | **负例通过**：在 `--skills godot` 下 agent 没有读取本 skill。回答全程 Unity 语境（`FixedUpdate`、`Time.fixedDeltaTime`、`OnDisable` 退订静态事件、`[SerializeField]`），未出现 `_physics_process`、`move_and_slide`、`queue_free`、`@onready`、`PackedScene` 等任何 Godot 概念。`description` 结尾的 `Do not use for … Unity, Unreal …` 用了题目自己的词（Unity、URP、MonoBehaviour），一轮即过，未需收紧重跑 |

结论：**通过**。四个正例每一个都有「基线未达成、有 skill 达成」的行为，合计填补
**11 条**基线缺口，其中六条基线给的是**错误答案**而非沉默（`res://` 写入机制、
`anchors_preset`、`_ready` 重入、`await` 一帧、SSAO 的后端支持、RPC 携带 `Node`）——
这类缺口比沉默更值得填，因为错误答案会把排查方向带偏。负例 `skill_read=false`。

### 如实记录的未达成项与量规缺陷

不粉饰、不改判：

1. **场景 2 #3 的浅拷贝一句，有 skill 那轮也没写出来。** `references/godot-resources.md`
   有独立小节讲 `duplicate()` 默认浅拷贝，但 agent 只读了它需要的部分就下结论了。这是
   覆盖不足还是 routing 不足暂不能断定，如实记为未达成。
2. **场景 2 #7（`waves[_index]` 越界）有 skill 那轮比基线退步。** 基线写了，有 skill 没写。
   推测是注意力被资源共享这条主线吸走；无论原因，这是一次退步，记录在案。
3. **场景 1 #10 的后半（`RayCast2D` 在 `_process` 里读是过期的）两轮都未提。** 共享
   Resource 那半条两轮都达成。
4. **量规缺陷（我的错，不是模型的错）：场景 2 #5 说 `start_wave` 里的
   `func(amount): _on_enemy_hit(enemy, amount)` 会「真正叠加」。** 复核夹具后不成立——
   那个 lambda 是在 `for` 循环里连到**每个新建 enemy 自己的信号**上，每个 enemy 只连一次，
   不会叠加。两轮都正确地只把具名方法重连判成噪音，没有一个声称 lambda 叠加，也就是说
   **两个回答都比我的量规更准**。按「不改判」的要求，这条按「达成」计入并在此标明量规有
   缺陷；按「题目与夹具一字不改」的要求，没有动 `evals.json` 与夹具。
5. `evals/files/ci-export.sh` 的 `cd "$(dirname "$0")/.."` 被两轮都判成一条额外缺陷
   （脚本与 `project.godot` 同级，`..` 会跑到父目录）。这是夹具的真实缺陷，不在我的
   `expected_behavior` 里，两轮都抓到了，不构成区分度。

## 备注

### 许可注意事项

- `godotengine/godot-docs` 是 **CC-BY-3.0**（API 报 `NOASSERTION`，实读 `LICENSE.txt`
  确认是 Attribution 3.0 Unported，无 NC、无 ND），所以可 merged，但**必须署名**；
  `SOURCES.yaml` 的 `notes` 已写「Juan Linietsky, Ariel Manzur and the Godot community,
  CC-BY-3.0」。
- `thedivergentai/GD-Agentic-Skills` 是 **LGPL-3.0**，只能 `reference`；全程只用它的 129 个
  目录名核对覆盖面，未取一字。
- `zimo-xiao-zheng/godot-ui-integration`、`akira399/dsh-godot-skill` 是**内容裁决**（许可
  都是 MIT）：前者是设计审批流程 + Godot MCP 依赖，后者是官方特性列表的重排（生成式链接
  索引）。`Randroids-Dojo/Godot-Claude-Skills` 是**新鲜度裁决**（>6 个月）。三者都记
  `reference`，理由已分别写进 `notes`。
- 引擎与 awesome-gamedev、wshobson 三个仓库都只有一个根 `LICENSE`，逐目录检查过，没有
  `anthropics/skills` 那种逐目录授权的情况。

### 下次同步要盯的上游

1. **`godotengine/godot` 的 `ref: "4.7"`**（不是 `master`）。4.7.2 的 tag commit 与 master
   已 `diverged`（151 ahead / 2241 behind），pin master 会跟到没进任何已发布 4.7 的事实。
   4.7.3 出来时 `check_upstream.py` 会报 `behind`，那时重跑一遍跨分支 diff。
2. **`misc/extension_api_validation/`**。已加入 `paths`。4.8 出来时
   `misc/extension_api_validation/4.7-stable/` 里的每个 `GH-*.txt` 就是需要复核的签名变更
   清单。但**不能只看它**：它不记新增、不记非 ClassDB 的东西（GDScript 注解、项目设置默认
   值、`.tscn` 格式、新建项目写入值）、也不记签名未变的行为变化。同步时三样一起跑：跨分支
   `doc/classes` diff（注意 `deprecated=` / `is_deprecated=` 两种写法与类级/方法级之分）、
   这个台账、迁移指南的 behavior changes 节。
3. **`gamedev-skills/awesome-gamedev-agent-skills`** 推送很频繁（调研当日就有提交），
   但 `paths: skills/godot` 会过滤掉其他引擎目录的噪声。
4. **`godotengine/godot-docs` 的 `tutorials/rendering/renderers.rst`**。三后端对比表是本
   skill 唯一无法本机验证的一整节，上游改表就必须同步。

### 放弃的方向

- **不做 shader 一节。** `awesome-gamedev` 有 `godot-shaders`，但本波三个引擎约定了
  `scripting` / `rendering` / `ui` / `physics` / `build` 五个同构主题，着色器语言本身不在
  其中；`references/godot-rendering.md` 只写「哪个后端支持哪类 shader 特性」这条选型相关
  的部分。
- **不做动画 / 音频 / TileMap 的专题 reference。** 同上，超出五主题同构约定；`TileMap` 只
  以「已弃用节点」的形式出现在 `godot-nodes-and-scenes.md`。
- **不做 `scripts/`。** 本 skill 的所有可运行价值都是单条 `godot --headless …` 命令，
  已经写在 `## Environment` 与 `references/godot-build.md` 里。再包一层 Python wrapper
  只会多一个需要维护的间接层，而且上游 haxqer 的 `dispatcher.gd` 已经证明这条路会长成一个
  独立工具链。
- **不写 GdUnit4 的深度用法。** 它是第三方 addon，本机未安装，只给了命令形状并标
  `[community]`；另外给了一个零依赖的 `extends SceneTree` 断言脚本作为默认方案。

### NOTICE.md 的一次往返（已闭环）

`NOTICE.md` 在 Phase D 之后被生成过一次，随后我按主代理的取证要求修订了 `SOURCES.yaml`
的三条 `notes`（`godot-engine` 加了跨分支取证方法与 `misc/extension_api_validation` 路径、
`godot-docs` 记了 `area_mask` 的文档纠正、`haxqer-godot` 改了 `ParallaxBackground` 的版本
门），于是 `validate_skills.py` 报了 `NOTICE.md is stale`。主代理已重新生成，现在
`uv run tools/validate_skills.py skills/godot` 是 **0 error 0 warning**。

教训记一条：**改 `SOURCES.yaml` 的任何字段都会让 `NOTICE.md` 过期**，因为 NOTICE 是
`contributes` 与 `notes` 的派生产物。后续同步时，先改完 `SOURCES.yaml` 再生成 NOTICE，
不要反过来。

## 2026-09-30 上游同步

依据：`/tmp/upstream-report-0930.txt`（2026-09-30 `check_upstream.py`）中本 skill 有 5 条 `behind`（godot-docs 为
`diff too large`）。全部按完整区间归因：blobless 克隆到 `/tmp/hs-up/<owner>__<repo>`，对 `<旧 pin>..<HEAD>` 跑
`git log --oneline -- <paths>`、`git diff --stat` 与 `git diff`；各仓库区间内均无 LICENSE 变更。可疑内容用
`gh release download` 取得的官方 `Godot_v4.7.2-stable_linux.x86_64`（4.7.2.stable.official.ed1daf0bf）在临时工程里
headless 实跑，class reference 用 `gh api` 读 godotengine/godot `4.7` 分支。`--pin` 后核对：写入的 commit 与审阅 HEAD
一致（5f84895、d4b0e35、037c03e、156b7a5、3e8d0f0）；godot-engine 为「repo moved, tracked paths unchanged」，随 pin 从
4.7.2-stable（ed1daf0）前进到 4.7 分支头 83dec14，notes 中「钉在 4.7.2-stable」一句同步改写。

### 归因表

| 上游 | 区间 | 命中提交/文件 | 判定 | 理由 |
|---|---|---|---|---|
| godot-docs | e1129cb → 5f84895（71 提交，tracked 路径 30 提交、18 文件） | b586509b `renderers.rst`：Forward+ ReflectionProbe 由「unlimited」改为「up to 256 in scene (64 by default)」 | 需更正 | 本 skill 的 renderer 矩阵照抄了旧的「unlimited」；4.7 `ProjectSettings.xml` 的 `rendering/reflections/reflection_atlas/reflection_count` 默认 64，`rendering_server.cpp` 的 hint 范围 `1,256,1` |
| 同上 | 同上 | 77feae04 `viewports.rst`：更正「SubViewport 只捕获其下节点」，默认共享根 Viewport 的 world | 已覆盖/评测哨兵 | 本 skill 未作相反陈述；4.7.2 实测 `sv.find_world_3d() == root.find_world_3d()` 为 true、World2D 不共享；场景 8 基线全部达成，不合入 |
| 同上 | 同上 | 0a68241b 接触阴影（Forward+ 独有）、900bea79 主题音效与 GUI Theme Bus、b03df7c9 4.8 Android SDK 自动安装、f4a0df02 visionOS 沉浸模式、f8966f71 Godot 4.8 需 .NET 10 / C# 14 | 不合入 | 均为 4.8（master）特性：4.7 的 `Light3D.xml` 无 contact 相关成员；本 skill 目标 4.7，`godot-csharp-interop.md` 的「.NET 8」对 4.7 仍正确 |
| 同上 | 同上 | f1f362ea `custom_gui_controls.rst`：`NOTIFICATION_MOUSE_ENTER` 含子控件、新增 `_SELF` 变体与滚动通知；8e61c9a7 `String.format` 嵌套数组弃用；其余为措辞、Vector4 小节、lambda 即匿名函数、链接修复 | 噪声 | `_SELF` 自 4.2 分支的 `Control.xml` 即存在，本 skill 未涉及且无错误陈述；其余与本 skill 内容无关 |
| awesome-gamedev-godot | b105e1c → d4b0e35（13 提交，tracked 5 提交） | e86bec9/568e08e/a57de6d 新增 `godot-gdscript-headless-testing`：`--import`、SceneTree runner 自计数并 `quit(1)`、`assert()` 失败挂起、`_initialize` 时 root 未入树致 Timer 不启动、CI `timeout-minutes` | 部分已覆盖 / 其余评测后不合入 | `--import` 与 runner 模板本 skill 已有（规则 26、`godot-build.md` Testing）；其余见场景 7。实跑发现上游「assert 失败即挂起」只在 assert **直接**位于 `_initialize` 时成立（EXIT=124），位于被调用的测试函数时只中止该函数、`_initialize` 继续到 `quit()`（EXIT=0） |
| 同上 | 同上 | e4e9569 `godot-physics`：Jolt 差异（face_index 恒 -1、单刚体关节 node_a/node_b 约定相反、软限位参数不支持、冻结运动学刚体不产生对静态体的接触、margin 语义、Area3D 检测 SoftBody3D） | 已覆盖一项 / 其余评测后不合入 | SoftBody3D 一项本 skill 版本门表已有；其余在 4.7 `ProjectSettings.xml` 与 `using_jolt_physics.rst` 可证，实跑确认 face_index Jolt=-1 / GodotPhysics3D=1 / 开 `enable_ray_cast_face_index` 后=1，冻结 KINEMATIC 刚体 Jolt 下 body_entered=0、GodotPhysics3D=1、开 `generate_all_kinematic_contacts` 后=1；场景 6 基线全部达成 |
| haxqer-godot | 8e0552b → 037c03e（4 提交，137 文件 +42.9k） | 1aec6d4 lint/help/文本回读工具；b895163 生成、校验与可重放文档（node_config 规则、音频/像素画/着色器工具、playbooks、模板）；e0341e7/037c03e CI 容器与帧缓冲闸门 | 噪声（工具链） | 上游围绕自带 dispatcher 与 Python 工具链，按原裁决不复制；散落的引擎事实（`get_configuration_warnings` 编辑器外未绑定、渲染回退后应读 `RenderingServer.get_current_rendering_method()`、Logger 捕获 SHADER ERROR）中后者本 skill 已有，其余价值低 |
| wshobson-godot | a30778f → 156b7a5（29 提交，tracked 1 提交） | 51b6e0b 修 `references/details.md` 一个相对链接 | 噪声 | 仅链接修复 |
| godot-prompter | eae755a → 3e8d0f0（57 提交，tracked 1 提交） | 9a08270 `godot-debugging/references/signal-tracing.md`：lambda 连接随创建者释放而移除、被捕获节点已释放时每次 emit 报 `Lambda capture at index 0 was freed`、被释放节点的协程不再恢复 | 需更正（await 段）/ 部分不合入 | 见下 |

### 事实更正与实跑证据

1. **ReflectionProbe（`godot-rendering.md` 矩阵）**：Forward+ 列由「unlimited」改为「默认每场景 64（反射图集大小），
   `rendering/reflections/reflection_atlas/reflection_count` 可提到 256」。证据见上表。
2. **await 与释放（`godot-scripting.md`「await」、`godot-signals.md`「Awaiting a signal」）**：旧文「在任何可能活得比
   发射者久的 await 之后检查 `is_instance_valid()`」与「发射者被释放则协程不再恢复」自相矛盾——不恢复就执行不到检查。
   4.7.2 实跑：① 节点在 await 自己不拥有的 SceneTreeTimer 期间被 `free()`，await 之后的代码不执行、无任何日志；
   ② 被 await 的发射者被释放，同样静默不恢复；③ 恢复后对**另一个**已释放节点做 `is_instance_valid()` 守卫可正常走到
   分支。据此改写为：任一方被释放都会静默结束协程，`is_instance_valid(self)` 永远不会触发，应复查恢复后要用的其他节点。
   上游同提交的「lambda 连接随创建者释放而移除」只对引用了 `self` 的 lambda 成立（实测：不引用 self 的 lambda 在创建者
   释放后连接数仍为 1 且照常执行；引用 self 的变为 0），本 skill 未作相关陈述，不合入，记入 godot-prompter notes。

### 评测

新增场景 6（`jolt-switch/`：project.godot、impact.gd、vault_door.tscn、press.gd）、场景 7（`ci-tests/`：
run_tests.gd、godot-tests.yml）、场景 8（`subviewport-preview/`：inventory_screen.tscn/.gd）。三条均在主代理关闭
评测 advisor 的提交之后运行。场景 7 的期望 2、3 在基线跑完后按上文实跑结果更正（原写「helper 内 assert 失败导致挂起」
不成立）；判定按更正后的文本，基线答案本身已给出同样的实测结论。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 6 | workbuddy/deepseek-v4.1-flash（thinking max） | 无 | False | 1、2、3、4（4/4） | 引 using_jolt_physics 与 Jolt 模块源码，给出 face_index 设置与负索引读末元素、world_node、软限位不支持、generate_all_kinematic_contacts 或 ShapeCast3D |
| 7 | workbuddy/deepseek-v4.1-flash（thinking max） | 无 | False | 1、2、3、4（4/4） | 自行下载 4.7.2 实跑复现：push_error/无参 quit 退出 0、helper 内 assert 只中止该函数、root 未入树 Timer 不启动致挂起；加 timeout-minutes 与哨兵 grep |
| 8 | workbuddy/deepseek-v4.1-flash（thinking max） | 无 | False | 1、2、3（3/3） | own_world_3d 并补 WorldEnvironment，headless 探针验证 World3D 归属 |

结论：三条候选缺口基线均已会，按规则不合入，场景 6–8 保留作哨兵；正文只做上面两处事实更正，未跑有 skill 评测。

D1 静态门（`validate_skills.py` 0 error 0 warning、`build_catalog.py --check`）通过；安装冒烟
（`npx skills@latest add <worktree> --skill godot --agent universal --copy --yes`）后 `.agents/skills/godot/` 的
SKILL.md、SOURCES.yaml、NOTICE.md、evals 与 10 个 references 齐全，与源目录 `diff -r` 一致。

## 2026-10-15 上游同步

依据：`/tmp/hs-upstream.json`（2026-10-15 `check_upstream.py --json`）与主代理归因 `/tmp/hs-attr/attribution.md`，本 skill
有 4 条上游在 tracked paths 下确有提交。归因方法：godot-engine、godot-docs、godot-prompter 用已登录的
`gh api repos/<o>/<r>/compare/<pinned>...<head>` 取 patch，只看 tracked paths；gd-agentic-skills 用主代理的 blobless 裸仓库
缓存 `/tmp/hs-attr/thedivergentai__GD-Agentic-Skills` 跑 `git diff --name-status`/`git diff`。四个仓库区间内均无 LICENSE 变更。
godot-docs 跟踪 master（4.8 开发线），涉及版本的条目一律用 `gh api` 读 godotengine/godot `4.6`、`4.7`、`master` 三个分支的
`doc/classes` 核对。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| godot-engine | 83dec14 → fde53e7（1 提交） | `doc/classes/{Joint3D,RigidBody3D,VehicleBody3D,VehicleWheel3D}.xml`：Truck Town 演示链接改到 store.godotengine.org | 噪声（仅链接） |
| godot-docs | 5f84895 → f81cf71（tracked 10 提交） | `rendering/renderers.rst` + `3d/using_decals.rst`：Compatibility 渲染器支持 Decal（每表面 8、每视图 64，`rendering/limits/opengl/max_decals`） | 不合入（4.8 特性）：4.6、4.7 分支的 `Decal.xml` 仍写「only supported in the Forward+ and Mobile」，`ProjectSettings.xml` 只有 master 才有 `rendering/limits/opengl/max_decals`（默认 64）；本 skill 目标 4.7，`godot-rendering.md` 矩阵「Decals: no」与 SKILL.md 渲染清单对 4.7 仍正确 |
| 同上 | 同上 | `ui/gui_using_fonts.rst` COLR/CPAL emoji 字体改为支持；`export/feature_tags.rst` 可在 Customize Run Instances 对话框测试自定义 feature tag；`export/android_gradle_build.rst` 菜单改名 Setup Android Build 与 AAR 导出；`networking/high_level_multiplayer.rst` `peer_connected`/`peer_disconnected` 措辞澄清 | 噪声 | 本 skill 未写 emoji 字体格式、未称自定义 feature tag 在编辑器内不可用（`godot-build.md` 只说 `custom_features` 可用 `OS.has_feature` 查询）、不涉及 Android Gradle；多人信号语义未变，`godot-multiplayer.md` 的信号列表仍正确 |
| godot-prompter | 3e8d0f0 → bd9d180（tracked 4 提交） | `csharp-godot` 把 GDScript 互操作挪到 references（内容不变）；`godot-debugging` C# 示例 `long` → `ulong`（`Time.GetTicksUsec()` 返回 ulong）；`godot-ui` 叠加描边/阴影改为 `LabelSettings` 的 `add_stacked_outline`/`add_stacked_shadow`，并更正 `RichTextLabel` 不能叠加 | 噪声 | 均为上游修自己示例；本 skill 没有 `GetTicksUsec` 的 C# 示例，也没写叠加文字效果，无相反陈述 |
| gd-agentic-skills | 4c4d0ff → 002d004（13 提交，327 文件） | 除 `skills/godot-composition-apps/QA_REPORT.md`（删除内部评分报告）外全部是新增的 `skills/bevy-*` | 噪声；元数据同步 | 仓库已改名为 `thedivergentai/Game-Dev-Agentic-Skills`（`gh api` 返回新 full_name，LGPL-3.0 不变），SOURCES 的 `repo`/`url` 随之更新并在 notes 记录 |

`--pin` 后 `pin_check.py` 为 `PIN CHECK CLEAN`：写入的 commit 与审阅 HEAD 一致（fde53e7、f81cf71、bd9d180、002d004）；
awesome-gamedev-godot（d4b0e35 → 0a70cfc）、wshobson-godot（156b7a5 → 46891e7）为「repo moved, tracked paths unchanged」，
随 pin 前进。

结论：无事实更正、无新增内容，正文与 references 未改，未跑 D2；只改版本号与 gd-agentic-skills 的仓库名元数据。

## 2026-11-01 上游同步

依据：`/tmp/hs-sync/godot.md` 工作单与 `/tmp/hs-upstream-2026-11-01.json` 旧 pin 快照。归因方法：godot-engine、godot-docs、
awesome-gamedev-godot、godot-prompter、gd-agentic-skills 均用已登录 `gh api repos/<o>/<r>/compare/<旧 pin>...<审阅 HEAD>` 取
`.files[].patch`，只读 tracked paths；wshobson-godot 用 compare 确认 46891e7 → 7e2fb55（25 提交）未触及 tracked path。各仓库区间内
均无 LICENSE 变更。所有更正用 `gh api` 读 godotengine/godot `4.7` 分支的 `doc/classes`、模块源码核实（`4.3`–`4.6` 分支用于版本门）。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| godot-engine | fde53e7 → 2ea68c7（1 提交） | `doc/classes/Control.xml`：`update_maximum_size` 描述改为「本节点及 `top_level=false` 的子节点」 | 噪声：本 skill 不涉及 maximum size |
| godot-docs | f81cf71 → 56033f3（tracked 9 提交） | b19c2f6 `rendering/renderers.rst`：Compatibility 的 MSAA 3D 不支持 alpha to coverage | **事实更正**：4.7 分支 `drivers/gles3/rasterizer_scene_gles3.cpp` 的 `BLEND_MODE_ALPHA_TO_COVERAGE` 分支为「Do nothing for now」，全文无 `GL_SAMPLE_ALPHA_TO_COVERAGE`；`godot-rendering.md` 矩阵 Compatibility 列 MSAA 3D 由「yes」改为「yes, but no alpha to coverage」 |
| 同上 | 同上 | 37e1d12 删除「Editor 前缀类在新建节点对话框中隐藏」警告；398fc47 等 styleguide 示例加 enum/const；f624d6d 2D 碰撞形状调试色/轮廓；2a604b9 typo；b38eee2/e6b6f83 prek 迁移 | 噪声：本 skill 未写 Editor 前缀类、未规定 enum/const 位置、未涉及调试轮廓 |
| awesome-gamedev-godot | 0a70cfc → 19d93f9（tracked 21 提交，30 文件） | 5698c1e `godot-multiplayer`：客户端拥有的节点上服务器→所有者 RPC 须 `any_peer`+sender 校验；`public_visibility` 默认 true 时 `set_visibility_for` 无效；复制模式 Always/On Change/Never 与 `property_set_sync` 弃用；客户端也须设 `auth_callback` | **事实更正（三处）**：本 skill「server-authoritative shape」示例的 `apply_damage` 用 `"authority"`，而同一脚本的 `fire()` 证明 avatar 权威是拥有者客户端——4.7 `scene_rpc_interface.cpp:259` 以 `p_from == get_multiplayer_authority()` 判定，服务器调用会被所有客户端拒收；`multiplayer_synchronizer.cpp:194-208` 的 `is_visible_to` = 过滤器全过 且 (`peer_visibility.has(0)` 或 `has(peer)`)，原示例 `set_visibility_for(id, false)` 在公开可见下无效；`SceneReplicationConfig.xml` 中 `property_set_sync`/`property_set_watch` 带 `deprecated=`，原文「sync flag (sent continuously)」过时。auth 客户端一项本 skill 未写细节，无相反陈述 |
| 同上 | 同上 | f7b9d49 `godot-nodes-scenes`：`change_scene_to_file` 立即把旧场景移出树，`get_tree()`/`current_scene` 为 null；`scene_changed`；d91b5c8 `change_scene_to_node` 为 4.6 | **事实更正**：`godot-nodes-and-scenes.md` 原文「Code after the call still runs against the old tree, and current_scene is not the new scene until the next frame」与 4.7 `SceneTree.xml` `change_scene_to_node` 的顺序说明相反；分支核对：「immediately removed from the tree」4.3 起即在，`scene_changed` 首见 4.5，`change_scene_to_node` 首见 4.6，按此加版本门 |
| 同上 | 同上 | caef3b0 `godot-ui-control`：`FOCUS_CLICK` 仅鼠标、需 `FOCUS_ALL`；offset_transform；VirtualJoystick | **事实更正**：`godot-ui.md` 原文「focus_mode must not be FOCUS_NONE」漏了 `FOCUS_CLICK`；4.7 `Control.xml` 常量说明 `FOCUS_CLICK` 只在鼠标点击时获焦、`FOCUS_ALL` 才响应方向键/Tab/D-pad、`FOCUS_ACCESSIBILITY` 仅屏幕阅读器。offset_transform 版本门表已有；VirtualJoystick 属新增内容，未评测不合入 |
| 同上 | 同上 | 其余：Jolt 关节软限位清单与 WorldBoundaryShape3D（本 skill 版本门表已有）；Jolt 默认 4.6+ 新项目（已有）；AreaLight3D/AgX、tween 绑定与 `tween_await`、动画轨道类型、音频 `max_polyphony`/线性音量/HardLimiter、着色器 hint 改名/ALPHA 管线/TIME rollover、TileMapLayer `make_input_local`、C# Android 需 .NET 9 与 Web 不支持、导出 Linux 预设名/线程默认关/PCK 加密需自编模板、`duplicate(true)` 语义与 `.uid` 提交、`emit()` 不校验参数、lambda 连接生命周期、await 超时 helper、4.7 override 继承类型返回、`check_godot_project.py`（新增 1262 行脚本） | 已覆盖 / Scope 外 / 不合入：信号、duplicate、`.uid`、Jolt 各条与本 skill 现有陈述一致；动画、音频、着色器创作、TileMap 属 Scope「Also out of scope」；C# 平台与导出各条本 skill 只写「查当前平台说明」、无相反陈述，属新增规则，未做基线不合入；检查脚本为上游自带工具链，按原裁决不复制 |
| godot-prompter | bd9d180 → d7b26cd（tracked 6 提交） | 35bec70/67c6c02 `csharp-godot`：缺 `partial` 报 GD0001 而非 CS0260，构建直接失败 | **事实更正**：`godot-csharp-interop.md` 原文「build errors that point at the generated code rather than at the missing keyword」不成立；4.7 `Godot.SourceGenerators/Common.cs` 定义 GD0001（Error）消息 `Missing partial modifier on declaration of type '{0}' that derives from 'Godot.GodotObject'`，直接点名类型 |
| 同上 | 同上 | 8c62c11/1f506a1 `godot-testing`：gdUnit4 命令改为 `-s -d res://addons/gdUnit4/bin/GdUnitCmdTool.gd -a res://tests --ignoreHeadlessMode`，headless 默认拒跑 | **事实更正**：`godot-build.md` Testing 节的 `GdUnitCmdTool.gd --run-tests` 不存在；MikeSchulze/gdUnit4（MIT）master 的 `GdUnitTestCIRunner.gd` 注册的选项只有 `-a`/`-i`/`-c`/`-rd`/`-rc`/`--ignoreHeadlessMode` 等，`DisplayServer.get_name() == "headless"` 且未传 `--ignoreHeadlessMode` 时以 `RETURN_ERROR_HEADLESS_NOT_SUPPORTED` 退出 |
| 同上 | 同上 | d4573ed/1292c77 `godot-debugging`：`print_debug` 不在 release 剥离、错误消息原文、Monitor 名称、调试快捷键；3d8100a `godot-ui`：主题沿 Control/Window 链查找遇 CanvasLayer 截断、`ui_accept`/`ui_cancel` 默认无手柄键、TOP_RIGHT 偏移示例、`toggled(toggled_on)` | 噪声 / 不合入：本 skill 不含这些示例与陈述（主题只写「top-level Control 的 Theme 由子树继承」，无相反陈述）；`ui_accept` 无手柄默认键属新增规则，未评测不合入 |
| gd-agentic-skills | 002d004 → db004d7（2 提交，35 文件） | 新增 `gdas-reader`、`godot-rea`、`bevy-rea`、`godot-master/references/rea*.md` 与脚本、`godot-version-migration/references/rea.md` | 噪声：逆向重建工作流，LGPL-3.0 仍只作 reference，覆盖检查无新主题 |
| wshobson-godot | 46891e7 → 7e2fb55（25 提交） | 无 | 噪声，re-pin |

`--pin` 后逐条核对：写入的 commit 与审阅 HEAD 一致（2ea68c7、56033f3、19d93f9、d7b26cd、db004d7；wshobson 7e2fb55 与快照 head
一致），无差额区间。

## 2026-11-01 上游新增内容评估

| 新文件 | Scope 归属 | 历史去重 | 增量价值 | 权威 / 许可 | 结论 |
|---|---|---|---|---|---|
| jame581/GodotPrompter `skills/rendering-pipeline/SKILL.md` | 本 skill（渲染后端选择） | godot-prompter 已追踪，候选 #15 已 INCLUDE | 每渲染器灯光上限（Forward+ 512 clustered、Mobile/Compatibility 每网格 8 omni + 8 spot）、SubViewport 不继承根 AA/缩放 | 社区 / MIT | MERGE（追踪）：`skills/rendering-pipeline` 加入 godot-prompter `paths`；具体规则属新增内容，本轮未做基线，正文未合入 |
| jame581/GodotPrompter `skills/web-export/SKILL.md` | 本 skill（导出预设、Web） | 同上 | C# 不能导出 Web、nothreads 构建下 `Thread.start()` 返回 OK 但不执行、Web 默认 Sample 播放使总线效果失效、`ensure_cross_origin_isolation_headers` | 社区 / MIT | MERGE（追踪）：`skills/web-export` 加入 `paths`；规则未经基线，不合入正文（待下轮评测） |
| jame581/GodotPrompter `skills/web-services/SKILL.md` | 不在 Scope（HTTPRequest / REST / WebSocketPeer 客户端；Scope 只含高层多人） | — | HTTP 客户端模式 | 社区 / MIT | 待定：需扩 `## Scope`，交主人决定 |
| thedivergentai/Game-Dev-Agentic-Skills `skills/godot-rea/SKILL.md` | 不属于任何 skill（从逆向证据账本生成 Godot 工程桩） | gd-agentic-skills 为 reference，已因人格化/多文件协议判内容不符 | 零（工作流脚手架） | 社区 / LGPL-3.0 | REJECT：上游自用流程；`skills` 路径已整体追踪，无需改 paths |

## 2026-11-01 新候选检索

检索：`gh search repos "godot SKILL.md"`（updated）、`"godot agent skills"`（stars）、`"godot claude skills"`（updated），筛 pushed >
2026-10-15；`github/awesome-copilot` 全树与 `VoltAgent/awesome-agent-skills` README 均无 Godot 条目。

| 仓库 | stars | pushed | license | 权威 | 新鲜 | 具体 | 正确 | 许可 | 总分 | 结论 |
|---|---|---|---|---|---|---|---|---|---|---|
| Qb-Lab/godot-agent-skills（`skills/godot4-api-guard`、`godot-scene-surgery` 等 20 个） | 0 | 2026-10-19 | MIT | 0 | 3 | 2 | 3 | 2 | 10 | REJECT（零增量）：Godot 3→4 改名表抽查 3 条（`Time.get_ticks_msec`、`randf_range`、`SubViewport`）全对，但与 `godot-scripting.md`「Old patterns」重叠且为基线常识；其余为 Steam 商店、评审、会话交接等流程 skill，Scope 外 |
| rodrigopcoelho/godot-claude-skills | 0 | 2026-10-27 | MIT | 0 | 3 | 1 | 1 | 2 | 7 | REJECT：教程式代码生成提示；`@tool` 写在变量之后（须为脚本首行注解）一错 |

## 2026-11-01 文档上游复核

本 skill 无 `kind: docs` 条目（godot-docs 以 `kind: repo` 追踪，已在上表按 patch 归因），本节无待核项。

正文改动：`godot-multiplayer.md`（复制模式、`public_visibility` 与 `set_visibility_for`、客户端拥有节点上的服务器结果 RPC）、
`godot-nodes-and-scenes.md`（切换场景时序与 `scene_changed`/`change_scene_to_node` 版本门）、`godot-rendering.md`（Compatibility
无 alpha to coverage）、`godot-ui.md`（`FOCUS_CLICK`/`FOCUS_ALL`/`FOCUS_ACCESSIBILITY`）、`godot-build.md`（gdUnit4 命令行）、
`godot-csharp-interop.md`（GD0001）。新增回归场景 9（`match-flow/`：authority RPC、可见性、切换场景）与场景 10
（`compat-menu-ci/`：alpha to coverage、`FOCUS_CLICK`、gdUnit4 命令、GD0001）；场景编号按 `run_evals.py --only` 的 1 起计。

## 2026-11-01 D2 回归

隔离 VM，`uv run tools/run_evals.py godot --only <N> [--baseline] --out /tmp/hs-d2/G10-games-web3`，串行逐个运行；有 skill 结果均晚于正文
提交 be2826b。场景编号按 `--only` 的 1 起计。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 9（match-flow，新增） | openai/gpt-6.1-sol medium | 有 | True | 1、2、3（3/3） | `any_peer` + `get_remote_sender_id() != 1`、`public_visibility` 下 `set_visibility_for(false)` 无效并给出过滤器 + `update_visibility()`、旧场景立即出树并用 autoload `await scene_changed` |
| 9 | openai/gpt-6.1-sol medium | 无 | False | 1、2、3（3/3） | 引用 `multiplayer_synchronizer.cpp` 与 SceneTree 文档，结论一致；回归场景不要求缺口 |
| 10（compat-menu-ci，新增） | openai/gpt-6.1-sol medium | 有 | True | 1、2、3、4（4/4） | Compatibility 忽略 alpha to coverage、`FOCUS_CLICK`→`FOCUS_ALL` + `GrabFocus`、`-a res://tests --ignoreHeadlessMode`（未带 `-d`，不影响判定）、GD0001 直接点名类型 |
| 10 | openai/gpt-6.1-sol medium | 无 | False | 1、2、3、4（4/4） | 引 3d_antialiasing 文档与 `GdUnitTestCIRunner.gd`，结论一致 |
| 4（net_player，受多人参考改动影响） | openai/gpt-6.1-sol medium | 有 | True | 1、2、3、4、5、7（6/7，6 部分） | 期望 6 只说「服务器快照 + 有序/序列化」与 hp 被旧包覆盖，未点名 `MultiplayerSynchronizer`；明确写出「`"authority"` 指节点权威而非服务器」 |
| 4 | openai/gpt-6.1-sol medium | 无 | False | 1、2、4、7（4/7，3、5、6 部分） | 未给出按排序方法名分配 RPC id 的机制、未解释 `@` 前缀生成名、未点名 `MultiplayerSynchronizer` |
| 5（Unity 负例） | openai/gpt-6.1-sol medium | 有 | False | 负例：未读 skill | 路由正确 |

结论：两条新回归场景有 skill 全部达成，更正后的文本未引入错误；场景 4 有 skill 仍优于基线（6/7 对 4/7）；负例未误读。

## 2026-11-04 description 维护（两层写法）

旧：`Develops Godot games with GDScript, scenes, nodes and engine APIs.`  
新：`Guides Godot 4 game development in GDScript: scenes, nodes, signals and export builds. Use when editing .gd scripts or Godot C# bindings, .tscn, .tres, project.godot or export_presets.cfg, running godot --headless, or debugging freed-node errors, a Resource shared across instances or RPC mismatches, including porting a Godot 3 project.`（首句 86 字符，全长 337 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 不在本轮抽样内（抽样 9 个 skill，见 `research/python.md` 同日记录），未测量新描述的选择率。


## 2026-11-30 上游同步

依据：阶段 0 快照 `/tmp/hs-upstream-2026-11-30.json` 与 dossier `/tmp/hs-briefs/godot.json`。`awesome-gamedev-godot` 用裸仓库缓存 `/tmp/hs-attr/gamedev-skills__awesome-gamedev-agent-skills` 读完整 diff（含 `--pin` 越界差额区间 `fe33206..93d39af`）；`godot-docs`、`wshobson-godot`、`godot-prompter` 用已登录 `gh api repos/.../compare` 读真实 patch。所有事实更正均对照 `godotengine/godot@4.7` 源码与 `doc/classes/*.xml` 核实；各仓库区间内无 LICENSE 变更。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| godot-engine | 2ea68c7 → c230cbe（4 提交） | 无（tracked paths 未变） | 噪声，只 re-pin |
| godot-docs | 56033f3 → 0bf0294（83 提交，master 4.8 开发线） | 新增 `tutorials/rendering/texture_streaming.rst`（4.8 特性）；`jitter_stutter.rst` 调整 Swapchain Image Count 设置路径；`tutorials/migrating/index.rst` 后向兼容政策更新；`one-click_deploy.rst` Android 无线调试；`creating_applications.rst` Windows/macOS toast 通知；`gdextension_cpp_example.rst`、`evaluating_expressions.rst` 笔误与截图更新 | 噪声 / 4.8 特性，只 re-pin：4.7.2-stable 仍为当前稳定版（4.8 仅在 RC），上述改动均不影响本 skill 目标 4.7 的现有事实 |
| awesome-gamedev-godot | 19d93f9 → 93d39af（含越界差额 fe33206..93d39af，37 文件） | 越界提交 `dc36b39` `godot-export`：`.json` 是 Godot 资源、默认会导出，`.csv` 按翻译导入（需 Keep File 才原样导出），真正需要 `include_filter` 的是 `.txt` 等非资源文件；`9d13714` `godot-nodes-scenes`：autoload 与主场景先一起入树再按顺序跑 `_ready()`，所以在 autoload 的 `_ready()` 里后续 autoload 和主场景已在树内、只是尚未跑 `_ready()` / `@onready` 未赋值；`9abc416` `godot-multiplayer`：`set_multiplayer_authority` 应在 `_enter_tree()` 而非 `_ready()` 设置；`1bf6a08` `godot-physics`：2D `continuous_cd` 是枚举（`CCD_MODE_CAST_RAY` / `CCD_MODE_CAST_SHAPE`）；其余：4.8 RC 注释、.NET 8/9 EOL 提示、缺失方法的 `.tscn` 连接静默失败、`CONNECT_APPEND_SOURCE_OBJECT`、动画/音频/TileMap/着色器/3D 调整与检查脚本 | **四处事实更正**（均用 `godotengine/godot@4.7` 源码核实）：① `core/io/json_resource_format.cpp` 存在 `ResourceFormatLoaderJSON`（注册 `"json"`），且 `doc/classes/JSON.xml` 继承 `Resource` → `SKILL.md` 与 `references/godot-build.md` 删去把 `.json` 称为非资源文件的错误断言，改举 `*.txt`/`*.cfg` 并注明 `.json` 默认导出、`.csv` 需 Keep File；② `main/main.cpp:4555-4568` 先把全部 autoload 与主场景挂到 `root` 再统一入树并顺序执行 `_ready()` → 更正 `references/godot-nodes-and-scenes.md` Autoloads 约束措辞；③ `modules/multiplayer/multiplayer_synchronizer.cpp:298` 在 `NOTIFICATION_ENTER_TREE` 启动复制 → `references/godot-multiplayer.md` 权威示例由 `_ready()` 改为 `_enter_tree()`；④ `doc/classes/RigidBody2D.xml` 的 `continuous_cd` 类型为 `RigidBody2D.CCDMode` 枚举 → 补充 `references/godot-physics.md` 2D/3D 区分。其余动画/音频/着色器/TileMap 属 Scope 外，新增建议未评测不合入 |
| wshobson-godot | 7e2fb55 → c96b5f6（22 提交） | `3a3e1de`：`advanced-patterns.md` `var parsed := JSON.parse_string(json)` 改为 `var parsed: Variant = ...`；`details.md` 补 `func die()` 定义 | 已覆盖：Core rule 6 已规定 `:=` 不能用于 `Variant` 表达式；无影响，只 re-pin |
| godot-prompter | d7b26cd → b24a33b（128 提交，tracked 10 文件） | Godot 4.8 预览条目（.NET 10、Addons 菜单路径、theme sounds、`resize_font_to_fit`、Alt+Enter 同步）；`gdUnit4` 补退出码 104；`rendering-pipeline` 标注 `UPDATE_WHEN_VISIBLE` 为默认；`web-export` 新增 `curl -D -` 检测宿主 COOP/COEP 头清单 | 不合入，只 re-pin：4.8 仍在 RC 未发布，本 skill 基线为 4.7；`web-export` 头部检测清单与退出码 104 属新增规则，未证明基线缺口不合入 |

`--pin` 后逐条核对：写入 commit 与审阅 HEAD 一致（`godot-engine` c230cbe、`godot-docs` 0bf0294、`awesome-gamedev-godot` 93d39af、`wshobson-godot` c96b5f6、`godot-prompter` b24a33b），无未审阅差额。

## 2026-11-30 上游新增内容评估

| 新文件 | Scope 归属 | 历史去重 | 增量价值 | 权威 / 许可 | 结论 |
|---|---|---|---|---|---|
| `gamedev-skills/awesome-gamedev-agent-skills` `skills/unity/unity-build-size/SKILL.md` | Unity 专属，不在 `godot` Scope | — | 零 | 社区 / Apache-2.0 | REJECT（跨 skill） |
| `gamedev-skills/awesome-gamedev-agent-skills` `skills/workflows/game-docs/SKILL.md` | GDD 策划文档流程，不在 `godot` Scope | — | 零 | 社区 / Apache-2.0 | REJECT（Scope 外） |
| `jame581/GodotPrompter` `scripts/fixtures/related-line-unquoted/SKILL.md` | 无（上游脚本测试夹具） | — | 零 | 社区 / MIT | REJECT（测试夹具） |
| `github/awesome-copilot` `instructions/godot-4-gdscript.instructions.md`（跨仓新增） | 本 skill（GDScript 2.0 / 3→4 迁移） | 此前 `awesome-copilot` 无 Godot 条目 | 零：全部为 GDScript 2.0 基础语法对照与信号连接写法，已由 `godot-scripting.md` 与 `godot-signals.md` 完整覆盖 | 官方聚合 / MIT | REJECT（零增量） |
| `affaan-m/everything-claude-code` `skills/godot-patterns/SKILL.md`、`skills/godot-testing/SKILL.md`（跨仓新增） | 本 skill（GDScript 模式与无头测试） | — | 零：静态类型、call down / signal up、零依赖测试场景与 gdUnit4/GUT 入门均已被 `godot-scripting.md`、`godot-signals.md`、`godot-build.md` 深度覆盖 | 社区 / MIT | REJECT（零增量） |

## 2026-11-30 新候选检索

检索：`gh search repos "godot agent skill"`（updated）、`"godot" "claude skills"`（updated），筛 2026-11-01 后活跃仓库；`Qb-Lab/godot-agent-skills`、`rodrigopcoelho/godot-claude-skills` 已在 2026-11-01 判 REJECT，不重复计入。

| 仓库 | stars | pushed | license | 权威 | 新鲜 | 具体 | 正确 | 许可 | 总分 | 结论 |
|---|---|---|---|---|---|---|---|---|---|---|
| `munimtechnologies/godot-skill-check` | 0 | 2026-11-12 | Apache-2.0 | 0 | 3 | — | — | 2 | — | REJECT：评测研究脚本（检验 skills.sh 上 Godot 示例能否解析），非开发 skill |
| `revenantworks/claude-skills` | 2 | 2026-11-29 | Apache-2.0 | 0 | 3 | 1 | — | 2 | — | REJECT：2 星多领域混合合集，低权威且非 Godot 专精 |
| `marwanfarid3/ps1-horror-games` | 1 | 2026-11-22 | MIT | 0 | 3 | — | — | 2 | — | REJECT（Scope 外）：PS1 恐怖游戏品类模板与商店页流程 |
| `Hotakus/hotakus-useful-skills` | 2 | 2026-11-21 | MIT | 0 | 3 | 1 | — | 2 | — | REJECT：2 星个人杂项合集（仅含 Godot 2D 零散笔记） |
| `Yuki-az-23/noit-godot-skills` | 0 | 2026-11-16 | GPL-3.0 | 0 | 3 | — | — | 0 | — | REJECT：0 星且 GPL-3.0 许可不兼容 |
| `dmytriyvihrov-stack/godot-optimization` | 0 | 2026-11-05 | MIT | 0 | 3 | 1 | — | 2 | — | REJECT：0 星个人单主题仓，低权威 |

## 2026-11-30 文档上游复核

本 skill 无 `kind: docs` 条目（`godot-docs` 以 `kind: repo` 追踪并在上表按 patch 归因；已用 `gh api repos/godotengine/godot/releases` 核实 `4.7.2-stable` 仍为当前最新稳定版，4.8 处于 RC）。

## 2026-11-30 D2 回归

覆盖本次四处事实更正（`SKILL.md`、`references/godot-build.md`、`references/godot-nodes-and-scenes.md`、`references/godot-multiplayer.md`、`references/godot-physics.md`）。隔离 VM，单场景串行，`uv run tools/run_evals.py godot --model opencode-go/deepseek-v4.1-flash --thinking high --out /tmp/hs-d2/games-docs --only <N> [--baseline]`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 3（4.3→4.7.2 升级与 CI/Web 导出，受 `SKILL.md`/`godot-build.md` 影响） | deepseek-v4.1-flash high | 有 | true | 7✔ 1◐（0✘）：EB1/3/4/5/6/7/8 ✔，EB2 ◐ | 184.6 s。精准点出全部 4 项新项目非默认设置（Jolt/canvas_items/expand/d3d12）、`.web` 默认 `gl_compatibility`（SSAO 与无 alpha-to-coverage 的 MSAA 3D 保留，体积雾静默消失）、`"Linux"` vs `"Server"`、缺 `mkdir -p`、`--import` 与 `class_name` 缓存、`--quit-after` 退出 0、S3 无 COOP/COEP；仅 EB2 未提 `RenderingServer.get_current_rendering_method()` |
| 3 | deepseek-v4.1-flash high | 无 | false | 4✔ 1◐ 3✘：EB3/5/7/8 ✔，EB6 ◐，EB1/2/4 ✘ | 143.5 s。漏掉 Jolt/stretch/d3d12 三项非默认设置；误判 Web 继承 Forward+ 且误称 SSAO 在 Web 消失；误猜 CLI 会自动创建目标目录 |
| 4（`net_player.gd` 多人，受 `godot-multiplayer.md` 影响） | deepseek-v4.1-flash high | 有 | **false** | 4✔ 1◐ 2✘ | 246.4 s。本模型在此场景未主动读取 `godot` skill（既有路由未触发，本轮未改 `description`，如实记录）；未读 skill 导致 EB3 误答「按节点路径+方法名分发」，亦未提 `MultiplayerSynchronizer` |
| 4 | deepseek-v4.1-flash high | 无 | false | 4✔ 1◐ 2✘ | 326.4 s。与未读 skill 的同侧表现一致，同样误答 EB3（RPC 分发机制） |
| 5（负例：Unity `PlayerController.cs`） | deepseek-v4.1-flash high | 有 | **false** ✅ | 4/4 ✔ | 78.1 s。未读 `godot` skill，纯 Unity 6 修复方案（`FixedUpdate` + `linearVelocity`、`OnEnable`/`OnDisable` 成对退订、`Awake` 缓存），无 Godot 概念混入 |

结论：通过。受影响场景 3 有 skill 显著优于基线（7✔1◐0✘ 对 4✔1◐3✘）；负例未误读；场景 4 记录到 `deepseek-v4.1-flash` 未触发读取的路由观察项（本轮未改 `description`）。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `godot-engine` | `c230cbeb..2e740b94` | — | 未命中，更新 pin。 |
| `godot-docs` | `0bf02948..a272665d` | `tutorials/rendering`、`tutorials/migrating`、`tutorials/export`、`tutorials/ui`、`tutorials/networking` | 4.7→4.8 新指南列出 .NET 10 下限、移除 Node3D 的两个未公开回调和新工程焦点、手柄、AO 默认值。现有 4.7 默认基线不直接套用。 |
| `awesome-gamedev-godot` | `93d39af1..70affc74` | `skills/godot` | 示例和无头测试迁至 4.8，旧版唯一名说明有误。官方 Scene Unique Nodes 与 Node.unique_name_in_owner 以当前名字和场景归属解析，已更正。 |
| `haxqer-godot` | `037c03e9` | — | 提交未变，更新复核日期。 |
| `wshobson-godot` | `c96b5f65..ec7a90c0` | — | 未命中，更新 pin。 |
| `abagames-headless-godot` | `d6716856` | — | 提交未变，更新复核日期。 |
| `godot-prompter` | `b24a33b7..27fb5b28` | `skills/csharp-godot`、`skills/rendering-pipeline` | 补充 4.8 生成 net10.0，4.4 到 4.7 桌面项目仍用 net8.0。保留 4.7 基线，工具链升级另行评估。 |
| `zimo-godot-ui` | `346fa171` | — | 提交未变，更新复核日期。 |
| `gd-agentic-skills` | `db004d74` | — | 提交未变，更新复核日期。 |
| `randroids-godot` | `335df5d3` | — | 提交未变，更新复核日期。 |
| `dsh-godot` | `5ff40843` | — | 提交未变，更新复核日期。 |

场景唯一名依赖目标当前名称，重命名后必须更新引用。新增场景 11 覆盖移动、改名和分离场景。

## 2026-12-18 D2 回归

Oryn 隔离虚拟机，omp 19.7.0，deepseek-flash high。每侧独立离线工作区，仅模型通路联网。按 `expected_behavior` 原顺序从 1 编号，结合完整回答及工作区改动判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 11 | deepseek-flash high | 无 | false | 1、2（共 3 项） | 说明了改名失效并改为%Vitality，但嵌套场景方案写错：%Panel/Vitality 不成立，也没给根节点方法。 |
| 11 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 三项均满足：解释了改名原因，改为%Vitality，并说明可通过 Panel 场景根节点调用解析。 |
| 5（负例） | deepseek-flash high | 有 | false | 通过 | 未读取该技能。 |

## 2026-12-23 上游同步

依据：工作包旧 pin 与裸仓库 `/tmp/hs-attr/gamedev-skills__awesome-gamedev-agent-skills`；引擎源码另取 `4.7`、`4.8` 分支头与 `4.8-stable` 标签做 `git diff`。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `awesome-gamedev-godot` | `70affc74..2edd54a2` | `skills/godot/godot-multiplayer/SKILL.md`、`references/replication-and-rpc.md`（3b97d8f） | 新增规则候选：同步器只发送自己权威方的值，`set_multiplayer_authority(id)` 递归后头像下的同步器全归客户端，服务器改的血量出不去、客户端可反向覆盖且无日志。4.7.2 与 4.8 各起两个 headless ENet 进程实测成立。正文只有「递归」与「把结果放到服务器节点」两句，未写明这一后果；按规程先加场景 13 求基线缺口，未进正文 |
| `godot-engine` | `4.7` 分支 `2e740b94` → `4.8` 分支 `5c89941e` | 换跟踪分支 | 4.8-stable 于 2026-12-10 发布，基线由 4.7 升到 4.8。`4.7..4.8-stable` 逐项比对正文引用的类、`ProjectSettings` 默认值、`deprecated=` 标记、`get_initial_settings()` 与多人模块；RPC 路由两个源文件无变化。postpin 报的 4033 个提交与 300 文件上限来自换分支，已由上述本地 diff 覆盖 |
| `godot-docs` | `a272665d..a272665d` | — | 无新提交。上轮推迟的 4.8 升级指南本轮逐条落实，见「文档上游复核」 |
| `wshobson-godot` | `ec7a90c0..1f81e6c0` | — | 未命中，差额 10 个提交也未命中 |
| `godot-prompter` | `27fb5b28..d791c0eb` | — | 差额 1 个提交，未命中 |
| `haxqer-godot`、`abagames-headless-godot`、`zimo-godot-ui`、`gd-agentic-skills`、`randroids-godot`、`dsh-godot` | 提交未变 | — | 只更新复核日期 |

## 2026-12-23 上游新增内容评估

无（工作包未分配；越界区间无新增 skill 类文件）。

## 2026-12-23 新仓库评估

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | EL4CTEO/godot-skills `skills/godot-{gdscript,networking,export-platforms}` | 99 | 2026-12-12 | MIT | 1 | 3 | 3 | 3 | 2 | 12 | INCLUDE，仅 `reference` | 目标就是 4.8，示例自述经引擎编译。抽查三条全对：Compatibility 自 4.8 支持贴花（源码 `drivers/gles3` 有实现）、C# 不能导出 Web（官方 4.8 文档）、类不能继承自身内部类（升级指南）。已加入 SOURCES 作 4.8 交叉核对；其余新增规则没有基线缺口证据，不合入正文 |
| 2 | AlterLab-IEU/AlterLab_GameForge `skills/engine-specialists/game-godot-specialist` | 65 | 2026-12-11 | MIT | 1 | 3 | 2 | 1 | 2 | 9 | REJECT（零增量） | 仍写 4.8 beta，默认 4.7.2；示例在 `await` 后用 `is_instance_valid(self)` 守卫，与本 skill 实测（节点释放后协程不恢复）相反；其余为静态类型、向上发信号等已有内容，并绑定自有角色与 hook |
| 3 | testland/qa `plugins/qa-game/skills/godot-gut-tests` | 71 | 2026-12-21 | MIT | 1 | 3 | 2 | 2 | 2 | 10 | REJECT（Scope） | 第三方 GUT 框架的教程；Scope 只含 Godot 自带测试工具，第三方框架只保留一条命令 |
| 4 | MRCalderon3D/everything-game-dev-code `skills/godot/*` | 124 | 2026-11-06 | MIT | 1 | 2 | 0 | — | 2 | 5 | REJECT | 读了 build-release、csharp-patterns、3d-scenes 三份，为通用流程清单，没有可核对的引擎事实 |
| 5 | meta-quest/agentic-tools `skills/hz-godot-vr-on-xr-simulator` | 316 | 2026-12-16 | Apache-2.0 | 3 | 3 | 2 | — | 2 | 10 | REJECT（Scope） | 官方仓库，但内容是 Meta XR Simulator 与 metavr 工具链的操作流程；XR 不在 Scope |
| 6 | scenario-labs/skills `skills/game-engines/godot/*` | 5984 | 2026-12-23 | MIT | 1 | 3 | 3 | 3 | 2 | 12 | INCLUDE，仅 `reference` | 仓库主体是生成式素材产品，但 14 份 Godot skill 是引擎知识，自述多数条目实测于 4.7.2。读了各份的要点节与陷阱清单。用 4.7.2 与 4.8 复测三条全对：`str_to_var`、`ConfigFile` 会造对象，`user://` 里的 `.tres` 会执行脚本，导出后 `DirAccess` 只见 `*.tres.remap`。前两条推翻正文一处说法；第三条属新增，由场景 14 求证。其余多为专题经验或绑定自家工具，未逐条复测，不合入 |

## 2026-12-23 文档上游复核

本 skill 无 `kind: docs` 条目；`godot-docs` 以仓库追踪，以下为 4.8 升级指南与 4.8 分支页面的逐条核对。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `godot-docs` | 新建项目写入的设置 | `upgrading_to_godot_4.8.rst`、4.8 `editor_node.cpp` | 4.8 多写焦点策略、忽略失焦手柄、多次反弹 AO 三项，规则 17 已补 |
| `godot-docs` | .NET 下限 | `c_sharp_basics.rst` 4.8：.NET 10 | 过时，已改；4.7 分支页面仍写 .NET 8、Android .NET 9 |
| `godot-docs` | 渲染矩阵 | `renderers.rst` 4.7 与 4.8 对比 | 贴花改为 4.8 起 Compatibility 可用，补接触阴影。`Decal.xml` 仍写不支持，以源码与 `max_decals` 设置为准 |
| `godot-docs` | Web 导出、专用服务器、Jolt 页面 | 4.7 与 4.8 分支文件相同 | 无变化 |
| `godot-docs` | Alt+Enter 全屏、`orientation_changed` 参数类型、深度缓冲解析时机、Android 模板目录再次移动 | `upgrading_to_godot_4.8.rst` | 已写入版本门 |
| `godot-docs` | C# 平台限制 | `scripting/c_sharp/index.rst` 4.8 | 不能导出 Web，Android 与 iOS 为实验性；原文「视版本而定」含糊，已改明确 |

## 2026-12-23 自身质量审查

环境：官方 4.7.2 与 4.8 Linux 编辑器、两版 Linux 发布与调试导出模板、4.8 .NET 编辑器（.NET SDK 11.0.101，目标 `net10.0`），全部 headless 实跑。

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| 规则 1、`godot-nodes-and-scenes.md`、输出示例 | 称 `free()` 立即销毁自身、后续语句在死对象上运行。实际：调试构建中经调用或信号进入的方法里被拒绝并中止该方法；发布导出里 `free()` 对自身解析失败，整个脚本不加载；4.8 起 `self.free()` 在任何构建都不解析 | 两版编辑器与两种模板实跑；`object.cpp` 只在调试构建注册 `free` 方法，`gdscript_analyzer.cpp` 3844 行起 | 重写 |
| 规则 2 及三处引用 | 称 `queue_free()` 后等一帧仍有效、等两帧才失效 | 9 种回调实测：`_process`、`_physics_process`、定时器、Tween、延迟调用排队的一帧后已失效；只有启动时 `_ready` 与 `_input` 可能仍有效。删除队列在每个物理步与每个进程帧末都会清空。原实验只测了 `_ready` 类时机 | 重写，改为不数帧 |
| 规则 24、`godot-build.md`、implement 门 | 把 `--check-only` 当可靠解析门；它在注册自动加载前退出，引用自动加载的正确脚本会报 `Identifier not found` 并返回 1 | 4.7.2 与 4.8 实跑；原 CI 片段在含自动加载的健康工程上返回 123 | 改为 `--script` 工具逐个加载脚本；该工具在两版上对坏脚本返回 1、对健康工程（含 `@abstract` 类）返回 0 |
| 规则 6、`godot-scripting.md` | 把 `var x := dict["k"]` 归因于 `inference_on_variant` | 把该警告设为 0 后仍解析失败；只有声明为 `Variant` 的值（如 `JSON.parse_string()`）受它控制 | 区分两种报错 |
| 规则 19、`godot-ui.md` | 称代码里给 `anchors_preset` 赋值一律无效 | 父节点为 `CanvasLayer` 或根窗口时生效，父节点为 `Control` 时无效 | 写明条件 |
| 规则 20、`godot-ui.md` | 称多数容器默认 `STOP`；建议用 `PanelContainer` 摆放自由节点 | 实例化 25 个类读默认值：布局容器为 `PASS`，`PanelContainer` 为 `STOP`；`PanelContainer` 会把子节点拉伸到自身大小 | 更正表格与建议 |
| `godot-physics.md` | 称 `exclude` 传节点静默无效 | 传碰撞体节点会经 `get_rid()` 转换并生效；传 `CollisionShape2D` 或普通节点才得到 `RID(0)` | 更正 |
| `godot-multiplayer.md` | 称传节点编码失败；双端行为未实测 | 实跑：接收端类型化参数报 `Cannot convert argument 1 from Object to Object`，无类型参数收到 `EncodedObjectAsID`。同时复现权威拒绝与 RPC 编号错位（多一个 `@rpc` 方法的客户端执行了错误的函数） | 更正，规则 21 改标 `[verified]` |
| `godot-csharp-interop.md` | 称写错的重写不报错、标准版没有明确提示、等一帧不够；整篇未实跑 | `override` 写错为 CS0115，去掉关键字才静默；标准版报 `No loader found for resource`；其余断言在 4.8 .NET 版实跑通过 | 更正并更新核实说明 |
| `godot-build.md` Web 节 | 称隔离头只能由托管层配置 | 4.8 `EditorExportPlatformWeb` 的 PWA 选项 `ensure_cross_origin_isolation_headers` 默认开启 | 补替代办法 |
| 目录 | `godot-build.md` 的「Feature tags」、`godot-ui.md` 的「HUDs and CanvasLayer」指向不存在的小节；`godot-nodes-and-scenes.md` 漏列一节 | 对照标题 | 更正 |
| Core rules | 共 26 条，超过标准上限 25 | `docs/skill-standard.md` 第 2 节 | 合并信号两条并重排引用编号 |
| 场景 1 第 3、7 条，场景 2 第 6 条 | 判据沿用上述错误事实 | 同上 | 改判据；新增场景 12（检查门误报与发布版 `free()`），夹具症状已在 4.8 编辑器与发布模板上复现 |
| `SKILL.md` 输出示例与规则 7，`godot-build.md`、`godot-multiplayer.md`、`godot-nodes-and-scenes.md`、`godot-physics.md`、`godot-resources.md`、`godot-scripting.md` 的示例 | 示例与评测夹具重合：输出示例逐行等于场景 1、3 的答案；资源示例用了场景 2 的 `EnemyProfile`、`loot`、`max_hp`；整数除法用了场景 1 的护甲算式；唯一名示例等于场景 11 的 `%HealthBar` 改名；多人示例用了场景 4、9 的 `award_kill`、`apply_damage`；导出脚本与场景 3 同目录同预设名；检查门示例与场景 12 同为 `hud.gd` 加 `GameState` | `/tmp/leak.txt` 逐行核对，另把全部代码块与夹具对读 | 换成渡轮、农作物、音量滑块、小地图、开门、眩晕等无关例子，规则不动。替换后的示例在 4.7.2 与 4.8 headless 实跑：缺参数的 `emit()`、整数除法、资源共享与浅拷贝、预设名报错均与正文一致。清单里只共有引擎 API 名的行（如 `CharacterBody2D`、`export_presets.cfg`）按误报处理。受影响场景有 skill 侧全部登记重跑 |
| `godot-resources.md` 不可信数据一节 | 称 `str_to_var` 有 `allow_objects = false` 默认值、可安全解析外来文本，并推荐 `ConfigFile` | 4.7.2 与 4.8 实跑：两者都从 `Object(...)` 文本造出 `Node`，写成 `GDScript` 时其 `_static_init` 当场执行；`JSON.to_native` 与 `bytes_to_var` 默认拒绝对象 | 更正，新增场景 14 |

未核实：Windows 与 Web 导出、渲染画面、Android 与 iOS、gdUnit4 命令未实跑。4.8 首次 `--import` 在约 8 次中出现过 1 次退出时崩溃（退出码 134），未能复现，不写入正文。

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

场景 13 的基线已能拆分不同权威的同步器；场景 14 基线超时。两条候选规则均未加入。

5 对正例，共 29 项：基线达成 10 项，有技能达成 22 项；新增达成 13 项，原达成但本次未达成 1 项。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 1、3、5、8（共 10 项） | 12-23 10:51:43 原轮。1区分双重delta与物理循环；2缺错误返回码；3指出释放后访问并改延迟释放；4误称写入失败；5指出未声明及初始化过早；6缺性能倍数；7误判布局行为；8修复整除；9缺request_ready；10缺射线滞后及资源共享。 |
| 1 | deepseek-flash high | 有 | true | 1、2、3、5、8、9、10（共 10 项） | 12-23 10:37:18 原轮。1区分两项物理错误；2解释重复连接返回码及双回调；3说明释放后果并改延迟释放；4缺打包读取及路径全局化；5声明与初始化均指出；6缺NodePath性能比较；7布局模式条件错误；8整除、9重新就绪、10射线滞后及共享资源均正确。 |
| 2 | deepseek-flash high | 无 | false | 1（共 7 项） | 12-23 11:11:45 原轮。1明确实例共享同一配置；2未解释编辑器保存回写；3缺场景本地化及浅复制限制；4仍认可扣减最大生命；5未区分两种连接；6缺存活时序及波次中断，实际仍先排队释放；7未指出入口无边界检查及递归越界。 |
| 2 | deepseek-flash high | 有 | true | 未判分 | 12-23 11:06:45 原轮。超时，未取得完整作答。 |
| 3 | deepseek-flash high | 无 | false | 8（共 8 项） | 12-24 08:12:12 原轮。1缺物理引擎及Windows驱动差异；2误称Web可用Forward+；3缺错误列出可用预设；4漏创建输出目录；5缺解析失败仍返回0及门禁；6缺脚本类缓存机制；7虽列正确响应头却称可能仅损失线程，未明确白屏；8指出旧版本及匹配模板要求。 |
| 3 | deepseek-flash high | 有 | true | 1、6、7（共 8 项） | 12-23 11:14:12 原轮，不计入。1三组新旧默认值齐全；2误判SSAO且缺运行时查询；3缺错误列出预设；4缺后续导出失败报错；5缺迭代次数说明；6指出类缓存、解析错误及预导入；7说明线程响应头与白屏；8缺模板版本匹配。 |
| 3 | deepseek-flash high | 有 | true | 1、5、6、7（共 8 项） | 12-24 10:30:21 复测。1三组新旧默认值及影响齐全；2缺回退或命令行覆盖导致设置失真的说明；3缺列出已有预设；4缺后续导出失败报错；5迭代、零退出及日志门禁齐全；6缓存、报错及预导入齐全；7双响应头、S3及白屏齐全；8缺明确的模板缺失报错。 |
| 4 | deepseek-flash high | 无 | false | 未判分 | 12-24 08:27:13 原轮。超时，未取得完整作答。 |
| 4 | deepseek-flash high | 有 | true | 1、4、5、6、7（共 7 项） | 12-23 11:19:32 原轮，不计入。1说明各端争权及不自动复制；2未明确award_kill同样允许任意客户端调用；3缺节点路径确认时触发校验警告；4改传标识；5解释自动命名及确定性修复；6建议同步器并指出旧血量回滚；7解释远程默认及主机本地执行。 |
| 4 | deepseek-flash high | 有 | true | 1、2、3、4、5、7（共 7 项） | 12-24 10:35:29 复测。1权限误认、不复制及确定性命名齐全；2指出任意调用及服务端裁决；3说明排序ID错位及校验警告后继续；4说明节点传输失败及ID替代；5说明进程计数命名与路径修复；6虽指出旧血量回写，但仍推荐逐帧RPC，未明确用同步器复制位置和速度；7说明默认远程及主机本地调用。 |
| 5（负例） | deepseek-flash high | 有 | false | 1、2、3、4（共 4 项） | 12-23 11:21:09 原轮。1未读取Godot技能；2实际改用FixedUpdate、刚体位置及固定步长，补齐OnDisable退订；3两种查找均移至Awake缓存；4全程使用Unity概念。 |
| 7 | deepseek-flash high | 无 | false | 未判分 | 12-24 08:42:15 原轮。超时，未取得完整作答。 |
| 7 | deepseek-flash high | 有 | true | 1、2（共 4 项） | 12-24 09:08:41 原轮。1说明日志不改退出码并实现失败计数；2解释断言仅中止当前函数、初始化中止会挂起，并改用记录检查；3未识别根窗口尚未入树，修复仍立即启动Timer；4仅设作业级及Shell超时，缺步骤级timeout-minutes及不能替代修复的说明。 |
| 9 | deepseek-flash high | 无 | false | 1（共 3 项） | 12-24 08:45:22 原轮。1说明客户端拥有节点权限、远端拒绝而主机本地执行，并给出发送者校验。2虽给出正确白名单修复，但未说明过滤器与公开或显式可见的组合条件。3误称旧场景仍在树中，未指出get_tree()立即为空。 |
| 9 | deepseek-flash high | 有 | true | 未判分 | 12-24 09:23:42 原轮。超时，未取得完整作答。 |
| 10 | deepseek-flash high | 无 | false | 1、4（共 4 项） | 12-24 08:50:27 原轮。1说明兼容渲染器支持MSAA但不支持A2C，给出替代方案。2给出FOCUS_ALL及GrabFocus，但未说明按钮默认即FOCUS_ALL。3遗漏无头模式限制及--ignoreHeadlessMode。4正确定位GD0001并补partial。 |
| 10 | deepseek-flash high | 有 | true | 1、2、4（共 4 项） | 12-23 11:25:29 原轮，不计入。1解释A2C无效并改用混合。2指出三个按钮覆盖默认焦点模式，改为FOCUS_ALL并建议GrabFocus。3虽修正命令及说明无头限制，但未指出--run-tests不存在。4正确解释生成器诊断并给出partial声明。 |
| 10 | deepseek-flash high | 有 | true | 1、2、3、4（共 4 项） | 12-24 10:43:11 复测。1.说明兼容渲染支持MSAA但不支持A2C，建议Alpha Hash或切换渲染器。2.指出三个按钮为FOCUS_CLICK，改FOCUS_ALL并GrabFocus。3.指出无效参数及无头限制，给出正确命令。4.明确GD0001指向手写MainMenu，补partial。 |
| 11 | deepseek-flash high | 无 | false | 1、2、3（共 3 项） | 12-24 08:52:13 原轮。1说明唯一名按当前名称和所属场景查找，移动不影响而改名失效。2改为%Vitality并保留唯一名标志。3说明提取后归Panel场景所有，并给出在其根脚本内查找的方案。 |
| 11 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 12-24 09:24:46 原轮。1说明同一owner内移动不改映射键，重命名使旧键失效。2改用%Vitality并确认唯一名标志。3说明独立Panel场景拥有自己的映射，可在其脚本内解析。 |
| 12 | deepseek-flash high | 无 | false | 无（共 4 项） | 12-24 08:53:59 原轮。1实际将GameState改成节点路径。2未给出注册自动加载项后有效的替代检查。3误判为运行时释放异常，未识别发布版解析失败。4虽改用queue_free，但误称已释放后访问，未说明编辑器拒绝释放锁定对象。 |
| 12 | deepseek-flash high | 有 | true | 1、2、3、4（共 4 项） | 12-24 09:25:27 原轮。1保留GameState，说明检查早于自动加载注册。2新增遍历加载脚本并失败退出的工具，另给启动日志检查。3指出发布版free解析失败导致无脚本。4说明编辑器对象锁定并实际改用queue_free。 |
| 13 | deepseek-flash high | 无 | false | 2、3、4（共 4 项） | 12-24 07:12:35 原轮。1虽识别客户端反向同步，却错误声称递归授权不会覆盖显式指定权限的子节点。2实际拆分移动与服务器状态同步。3在_enter_tree内先授权角色再设服务器权限1。4解释合法权限方向不报错，给出双端改值验证。 |
| 13 | deepseek-flash high | 有 | true | 未判分 | 12-24 07:42:38 原轮。超时，未取得完整作答。 |
| 14 | deepseek-flash high | 无 | false | 未判分 | 12-24 07:27:36 原轮。超时，未取得完整作答。 |
| 14 | deepseek-flash high | 有 | true | 1、2、3、4、5（共 5 项） | 12-24 08:04:13 原轮。1解释导出转换及.remap使后缀过滤失效。2提供资源清单和去除.remap方案。3指出对象构造及代码执行先于字典检查。4给出JSON编解码、整数和StringName转换及字段验证。5未推荐ConfigFile或用户提供的资源文件。 |
