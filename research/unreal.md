# unreal 调研记录

> 模板：`templates/research.md`。流程见 `docs/workflow.md`，评分量表见 `docs/skill-standard.md` 第 9 节。

## 调研日期与检索途径

- 调研日期：2026-09-11
- 复核日期：2026-09-11（同日，全部候选用已登录 `gh api` 实时复核）
- 检索途径：
  - `gh search repos "unreal engine skill"`、`"ue5 agent skills"`
  - `gh search code --filename SKILL.md "UPROPERTY"`（40 条，跨 20 个仓库，是本次最有效的入口）
  - 多技能聚合仓树遍历：`wshobson/agents`、`github/awesome-copilot`、`VoltAgent/awesome-agent-skills`、
    `addyosmani/agent-skills`（前者只有 unity/godot，后三者树中无 unreal，留行备查）
  - 领域官方组织：`EpicGames/*`
  - 官方文档：<https://dev.epicgames.com/documentation/en-us/unreal-engine>（渲染后抓取，见「备注」）
- GitHub API 核对方式：`gh api repos/<owner>/<repo> --jq '{stars:.stargazers_count, pushed:.pushed_at, license:.license.spdx_id}'`；
  许可一律再 `gh api repos/<o>/<r>/contents/LICENSE --jq .content | base64 -d` 实读正文。

**引擎版本基线**：官方文档站把 `unreal-engine-5-6-documentation` 重定向到
`unreal-engine-5-8-documentation`，页面标题为「Unreal Engine 5.8 Documentation」，因此本 skill
以 **UE 5.8** 为基线。

## 候选表

评分：权威 0–3 / 新鲜 0–3 / 具体 0–3 / 正确 0–3 / 许可 0–2。总分 ≥8 INCLUDE，5–7 MAYBE，≤4 REJECT。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可（实读结论） | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | gamedev-skills/awesome-gamedev-agent-skills `skills/unreal/*` | https://github.com/gamedev-skills/awesome-gamedev-agent-skills | 943 | 2026-09-10 | Apache-2.0（根 LICENSE 正文为 Apache 2.0，树中无子目录许可） | 6 个 unreal-* skill：cpp-gameplay / blueprints / enhanced-input / niagara / packaging / behavior-trees | 1 | 3 | 3 | 3 | 2 | 12 | INCLUDE merged | 自述 targets UE 5.8（与官方文档当前版本一致）；pitfalls 段全是可证伪陷阱；抽查 UPROPERTY/GC、CreateDefaultSubobject 仅限构造函数、Build.cs 依赖三条均与官方一致 |
| 2 | EpicGames/unreal-engine-skills-for-claude-code-plugin | https://github.com/EpicGames/unreal-engine-skills-for-claude-code-plugin | 275 | 2026-09-10 | MIT（正文 `Copyright (c) 2026 Epic Games, Inc.`；`plugin.json` 亦声明 MIT） | 3 个 skill：unreal-skill（写 in-editor Agent Skill）、unreal-mcp、create-toolset | 3 | 3 | 2 | 3 | 2 | 13 | INCLUDE merged | 唯一官方上游。内容是编辑器自动化与 skill 写法，不是引擎知识，所以只贡献「agent 能不能改 uasset」这条边界 |
| 3 | kevinpbuckley/unreal-engine-skills `skills/core/*` | https://github.com/kevinpbuckley/unreal-engine-skills | 52 | 2026-09-09 | **NONE**（树中无任何 LICENSE/COPYING） | 48 个 ue-* 主题 skill + `scripts/check-citations.mjs` + evals/tasks | 1 | 3 | 3 | 3 | 0 | 10 | INCLUDE merged | 覆盖面最完整的一家，且每条都附官方文档 URL 与引擎源码路径；抽查 TObjectPtr/写屏障、TStrongObjectPtr 不可作 UPROPERTY、MarkAsGarbage 取代 MarkPendingKill 三条与官方一致。许可 0 → 按「无许可但公开」规则 merged + `license: NONE` |
| 4 | UnrealXu/UnrealEngine5-Skills | https://github.com/UnrealXu/UnrealEngine5-Skills | 507 | 2026-08-26 | MIT | 6 个 ue5-* skill + 模块索引 CSV + 校验脚本 | 1 | 3 | 2 | 3 | 2 | 11 | INCLUDE merged | 「症状 → 定位 → 修复」表结构好用；API anchors 与官方一致（`Net/UnrealNetwork.h`、`GetLifetimeReplicatedProps`、改 Build.cs 后重生成工程文件）。具体性扣一分：大量条目是流程约束而非引擎事实 |
| 5 | maystudios/claude-skills `unreal-*` | https://github.com/maystudios/claude-skills | 22 | 2026-08-15 | MIT | unreal-best-practices / unreal-gas / unreal-blueprint-codegen / unreal-pcg-python / unreal-thirdparty | 1 | 3 | 3 | 2 | 2 | 11 | INCLUDE merged | 「legacy vs modern 系统」对照表与版本破坏性变更表是别处没有的；正确性扣一分：自述基线是 UE 5.7、且「避免 Event Tick 提升 20-30%」无出处（已丢弃该数字） |
| 6 | dev.epicgames.com/documentation（UE 5.8） | https://dev.epicgames.com/documentation/en-us/unreal-engine | — | 持续 | **Proprietary**（站点无任何开源许可声明，页脚无 licence/terms 链接） | 反射、对象指针、复制、RPC、Tick、Enhanced Input、GAS、Lumen、Nanite、UMG、Chaos、模块、Live Coding、打包、自动化测试 | 3 | 3 | 3 | 3 | 0 | 12 | INCLUDE **reference** | 全部事实来源。许可裁决：专有 → 不得 merged，一字未抄，全部重写 |
| 7 | quodsoler/unreal-engine-skills | https://github.com/quodsoler/unreal-engine-skills | 335 | **2026-03-01** | MIT | 11 个 ue-* skill（gameplay-framework、networking-replication、materials-rendering、ui-umg-slate…） | 1 | **0** | 3 | 2 | 2 | 8 | reference | 新鲜度裁决：距今 6 个月 10 天，超过 6 个月硬线且非官方 → 不得作 merged。主题清单仍用于覆盖面比对 |
| 8 | a5c-ai/babysitter `library/specializations/game-development/skills/unreal-*` | https://github.com/a5c-ai/babysitter | 1788 | 2026-09-05 | MIT | unreal-cpp / unreal-development / unreal-gamesframework / unreal-networking / behavior-trees / navmesh | 1 | 3 | 1 | 1 | 2 | 8 | reference | 内容裁决（非许可）：全是 “Create Gameplay Abilities / Handle ability activation” 式能力清单，无一条可证伪；frontmatter 带 `allowed-tools`（含 WebFetch）与 `graph` 等本仓禁用字段；`unreal-gamesframework` 名不副实（内容是 GAS）；文档链接钉在 5.0 |
| 9 | benjaminasterA/antigravity-awesome-skills `skills/unreal-engine-cpp-pro` | https://github.com/benjaminasterA/antigravity-awesome-skills | 266 | 2026-09-11 | MIT（根 LICENSE；该目录无独立 LICENSE.txt，同仓其他目录有） | 单个 UE C++ 卫生清单 | 1 | 3 | 2 | 1 | 2 | 9 | reference | 内容裁决：建议「`TStrongObjectPtr` 可用但一般优先 `addToRoot()`」与官方 Object Pointers 页直接矛盾（AddToRoot 是永久根集固定；TStrongObjectPtr 才是非 UObject 持有者的官方做法），另带 `risk`/`source` 禁用字段 |
| 10 | fjz13/UnrealSpecifiers `Doc/*` | https://github.com/fjz13/UnrealSpecifiers | 1056 | 2026-06-07 | **Proprietary**（LICENSE.md：版权归作者，禁止商业用途） | UPROPERTY/UCLASS/UFUNCTION specifier 百科 + 示例工程 | 2 | 1 | 3 | 3 | 0 | 9 | reference | 许可裁决：非商业限制等同 CC-BY-NC → 不得 merged。specifier 事实全部改从官方 Metadata Specifiers / UProperties / Class Specifiers 页取证 |
| 11 | omer-metin/skills-for-antigravity `skills/unreal-engine` | https://github.com/omer-metin/skills-for-antigravity | 144 | 2026-01-22 | Apache-2.0 | 单个 unreal-engine skill | 1 | 0 | 1 | — | 2 | ≤4 | REJECT | 新鲜度 0（>7 个月），且是单文件泛用型条目，合成价值低于复核成本 |
| 12 | DSTN2000/claude-unreal-engine-skill | https://github.com/DSTN2000/claude-unreal-engine-skill | 36 | 2025-12-24 | 无 | 单个 skill | 0 | 0 | 1 | — | 0 | ≤4 | REJECT | 近 9 个月无推送 + 无许可，两条硬线同时触发 |
| 13 | kevinpbuckley/VibeUE `Content/Skills/*` | https://github.com/kevinpbuckley/VibeUE | 676 | 2026-09-04 | MIT | UE 插件内的资产级 skill（sound-cues 等） | 1 | 3 | 2 | — | 2 | — | REJECT | 属于该插件产品面的说明书（产品包装类），不是引擎通用工程能力 |
| 14 | majiayu000/claude-skill-registry `skills/{gaming,data}/unreal-*` | https://github.com/majiayu000/claude-skill-registry | 604 | 2026-09-11 | MIT | 转载聚合 | 0 | 3 | 1 | — | 2 | — | REJECT | 镜像聚合站：unreal-* 条目全部转自 a5c-ai/babysitter 与 benjaminasterA，重复评审同一内容 |
| 15 | costrict-plugins-repo/anthropic-unreal-engine-skills-for-claude-code | https://github.com/costrict-plugins-repo/anthropic-unreal-engine-skills-for-claude-code | 0 | 2026-07-27 | MIT | Epic 官方仓库的镜像 | 0 | 2 | 2 | — | 2 | — | REJECT | 是候选 2 的镜像，直接用上游 |
| 16 | JasonMa0012/MooaToon `.codex/skills/ue-code-authoring` | https://github.com/JasonMa0012/MooaToon | 738 | 2026-09-09 | **不明**（LICENSE 文件正文只有一行指向 README#license 的 URL） | 自家 UE 卡通渲染分支的作者向 skill | 1 | 3 | 2 | — | 0 | — | REJECT | 许可不可判定 + 范围是某个引擎分支的私有约定，不适用于通用 UE 工程 |
| 17 | hkzhugc/UnrealEngineSkills | https://github.com/hkzhugc/UnrealEngineSkills | 2 | 2026-03-16 | MIT | 个人试验 | 0 | 0 | 1 | — | 2 | ≤4 | REJECT | 2 星 + >6 个月无推送 |
| 18 | niichiro/unreal-engine-skillbox | https://github.com/niichiro/unreal-engine-skillbox | 0 | 2026-01-31 | 无 | 个人试验 | 0 | 0 | 0 | — | 0 | ≤4 | REJECT | 0 星 + 无许可 + >7 个月 |
| 19 | clockworklabs/SpacetimeDB `skills/unreal` | https://github.com/clockworklabs/SpacetimeDB | — | 活跃 | — | SpacetimeDB 的 UE SDK 用法 | 2 | 3 | 2 | — | 2 | — | REJECT | 产品 SDK 说明书（产品包装类），非引擎能力 |
| 20 | EpicGames/UnrealEngine | https://github.com/EpicGames/UnrealEngine | — | 活跃 | 专有（Unreal Engine EULA，且需账号绑定才能访问） | 引擎源码 | 3 | 3 | 3 | 3 | 0 | — | **EXCLUDE** | 受限访问 + 专有许可：本轮**未拉取任何源码**，不作上游、不引用行号。官方厂商特例因此不成立（特例要求官方文档可 merged，而 Epic 文档是专有的），改走判据第 2 条 |
| 21 | wshobson/agents `plugins/game-development/skills` | https://github.com/wshobson/agents | 39565 | 2026-09-07 | MIT | 只有 unity-ecs-patterns / godot-gdscript-patterns | 2 | 3 | — | — | 2 | — | N/A | 树中无 unreal 条目（已用 `git/trees?recursive=1` 确认），留行避免后续批次重查 |
| 22 | github/awesome-copilot、VoltAgent/awesome-agent-skills、addyosmani/agent-skills | — | 38.9k / 34.1k / 93.5k | 2026-09 | MIT | — | — | — | — | — | — | — | N/A | 三家树中均无 unreal/gamedev 条目，留行备查 |

**立项判定**：判据第 2 条要求「≥3 个活跃（6 个月内有推送）、总分 ≥8 的可合成上游」。
候选 1（12 分 / Apache-2.0）、2（13 分 / MIT 官方）、3（10 分 / NONE 但公开）、4（11 分 / MIT）、
5（11 分 / MIT）共 5 个满足，**判据 2 成立，正常立项**，不走官方厂商特例。

## 深度审查

### 1. gamedev-skills/awesome-gamedev-agent-skills（主干结构）

六个 skill 各 107–144 行，外加四个 80–129 行 reference。frontmatter 干净（只有 `name`/
`description`），无 harness 变量。质量最高的部分是 `## Pitfalls`：`generated.h` 不在最后、
漏 `GENERATED_BODY()`、裸 `UObject*` 无 `UPROPERTY`、Build.cs 缺模块导致 link 失败、
忘记 `Super::`——全是可证伪且有具体后果的条目，正是本仓要的写法。
缺点是每个 skill 只覆盖一个窄主题（本仓要的是整引擎），且 reference 里出现了
`ACharacterBase::ACharacterBase()` 这类示意性代码（无害）。**与候选 3 的重叠**：主题上完全被
候选 3 的 48 个 skill 覆盖，但候选 3 没有这种「失败优先」的行文。两者互补，都取。

### 2. EpicGames/unreal-engine-skills-for-claude-code-plugin（官方）

三个 skill：`unreal-skill`（如何写 in-editor Agent Skill，112 行）、`unreal-mcp`（56 行）、
`create-toolset`（420 行）。**它讲的不是引擎，而是如何用 MCP 驱动编辑器**：
`ToolsetRegistry` 暴露 30+ 个 toolset（actors、blueprints、materials、Niagara、Control Rig、
Sequencer、State Tree、widgets、GAS、automation testing），agent 通过
`list_toolsets`/`describe_toolset`/`call_tool` 三个 meta-tool 动态发现。
`unreal-skill` 的写作原则（Novel / Collegial / Durable / Parsimonious）与本仓标准第 3 节高度一致，
可作交叉验证，但不构成新的引擎事实。
**合入方式**：只贡献一条边界——agent 不能凭空改 `.uasset`，编辑器内操作的正规路径是这个 MCP
server；写进 `references/unreal-build.md` 的「Editor automation from an agent」。

### 3. kevinpbuckley/unreal-engine-skills（覆盖面与引用纪律）

48 个 `skills/core/ue-*`（258–443 行/个），另有 `ultra-dynamic-sky`/`weather` 两组第三方资产
skill（与本仓无关，不取）。`metadata.engine-version: "5.8"`，且每个 skill 末尾列
**官方文档 URL + 引擎源码路径:行号**，附 `scripts/check-citations.mjs` 做机械校验——这是本次
见到的最高引用纪律。`ue-memory-and-gc` 的指针类型表、`FGCObject` vs `TStrongObjectPtr` 选择、
`gc.AllowIncrementalReachability` 等条目质量很高。
**不可直接沿用的部分**：所有 `Engine/Source/...:1886` 形式的源码行号。`EpicGames/UnrealEngine`
是受限仓库，本轮按硬约束**未访问**，因此这些行号既无法核对也不可转述——本 skill 一条也没写。
许可为 NONE，按规则 merged + `license: NONE`，全部自己重写。

### 4. UnrealXu/UnrealEngine5-Skills

六个 skill 各约 100 行，结构工整（Quick Start / API Anchors / Workflow / Constraints /
Failure Handling / 版本兼容 / Escalation），`ue5-architecture` 还带引擎模块索引 CSV 与
`validate_engine_anchors.py`。`Failure Handling` 的「症状 → 定位 → 修复」三段式直接影响了本
skill 每个 reference 末尾的失败症状表。内容偏流程约束，引擎事实密度低于候选 1/3。

### 5. maystudios/claude-skills

`unreal-best-practices`（178 行 + 5 个 reference）与 `unreal-gas`（120 行 + 4 个 reference）。
独有价值是两张表：legacy→modern 系统对照（Enhanced Input、GAS、Gameplay Tags、StateTree、
Niagara、MetaSounds、Nanite、Lumen、World Partition、CommonUI、Mover、PCG、Iris）与
版本破坏性变更清单（5.0 TObjectPtr/LWC、5.1 legacy input 弃用、5.3 C++20、5.5 stat profiler→
Insights、5.6/5.7 若干）。**问题**：自述基线 UE 5.7（当前 5.8），且「避免 Event Tick 提升
20-30%」这个数字无任何出处。合入时只取「哪些系统是当前做法」的语义，数字丢弃，每条状态改从
官方页复核（例如 Niagara 的当前性与 Lumen/Nanite 的限制都在官方页上复核过）。

### 6. quodsoler/unreal-engine-skills（落选但值得记）

11 个 `ue-*` skill 覆盖面接近理想（gameplay-framework、networking-replication、
materials-rendering、ui-umg-slate、animation-system、data-assets-tables、game-features、
sequencer-cinematics、serialization-savegames、input-system、cpp-foundations），335 星。
唯一问题是 `pushed_at = 2026-03-01`，距本批次 6 个月 10 天，踩过 6 个月硬线且不是官方仓库，
量表新鲜度 0 → 不得 merged。**下轮同步时优先复查这一家**：如果恢复维护，它的主题划分与本 skill
的十个 reference 几乎一一对应。

## 冲突与裁决

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| 1 | 改了 `UPROPERTY`/头文件后能否用 Live Coding | gamedev-skills：「Live Coding 只处理函数体，改 `UCLASS`/`UPROPERTY`/头文件必须重启编辑器全量重建」；kevinpbuckley 未表态 | **两者都不写**。官方 Live Coding 页说 Object Reinstancing（默认开启）正是为了让「新函数、新变量、大规模重构」生效，覆盖 `UCLASS`/`UFUNCTION`/`USTRUCT`/`UENUM`/`UDELEGATE` 及其生成物；真正的限制是另外两条：`.cpp` 构造函数里的默认值不会更新已有实例（改头文件则会），以及持有被 reinstance 对象指针的代码必须用 `ReloadReinstancingCompleteDelegate`/`ReloadCompleteDelegate` 更新，否则**编辑器关闭时**崩溃 | 官方「Live Coding」页；社区说法与官方矛盾，按「官方厂商 > 社区」裁决 |
| 2 | 非 UObject 持有者如何持有 UObject | benjaminasterA：「可以用 `TStrongObjectPtr`，但一般优先 `addToRoot()`」；官方：`TStrongObjectPtr` 就是为此设计，`AddToRoot` 是把对象永久钉进根集 | 采官方：非 UObject 持有者用 `TStrongObjectPtr`；`AddToRoot` 必须配对 `RemoveFromRoot`，否则是进程级泄漏。该候选整体降 `reference` | 官方「Object Pointers」「Unreal Object Handling」页 |
| 3 | `TObjectPtr` 相对裸 `UPROPERTY` 指针的价值 | 社区普遍表述为「UE5 风格约定」「多一点编辑器追踪」 | 写成官方原因：只有作为 `UPROPERTY` 时才 GC-safe，且它提供**增量 GC 标记所需的写屏障**与 cook 期依赖追踪 | 官方「Object Pointers」页 |
| 4 | `MarkPendingKill` / 自动置空语义 | kevinpbuckley：UE5 默认 `gc.PendingKillEnabled=false`，`UPROPERTY` 指针不再自动置空，需手动清理 | 只写官方能支撑的部分：**销毁 `AActor`/`UActorComponent` 时，反射系统可见的引用会被自动置空**；关于 `gc.PendingKillEnabled` 默认值改变后的置空行为，官方页未覆盖，**本 skill 不写**，列入未验证清单 | 官方「Unreal Object Handling」页；缺官方出处的部分按「宁可少写」丢弃 |
| 5 | `#include "X.generated.h"` 必须是最后一个 include | gamedev-skills 与 kevinpbuckley 均明确要求；官方页只写「必须包含生成的头文件」与「`GENERATED_BODY()` 必须在类体最开始」 | 两条硬性要求按 `[official]` 写入 Core rules；「必须最后」降为 reference 里的一行并标 `[community]`，理由写明官方示例一律放最后但文档未明文 | 官方「Gameplay Classes」页 + 两家社区上游一致 |
| 6 | GAS 是否应作为默认能力实现方式 | maystudios：「Research First，能力驱动的游戏推荐 GAS」；a5c-ai：无边界讨论 | 写成适用边界：GAS 面向 RPG/动作冒险/MOBA 这类「能力是数据」的设计，官方文档自己这么划范围；三个能力、无叠加、无多人的项目付概念成本却无收益 | 官方「Understanding the Gameplay Ability System」页 |
| 7 | 属性钳制放哪里 | 社区示例常在 DataTable 里填 Min/Max | 明确写：默认插件**未实现** Attribute 表的 “Min Value”/“Max Value” 列，填了无效，钳制必须写在 AttributeSet 代码里 | 官方「Gameplay Attributes and Attribute Sets」页 |
| 8 | 组件如何开启复制 | 社区多只写 `SetIsReplicated(true)` | 区分两个 API：构造函数用 `SetIsReplicatedByDefault(true)`，运行时用 `SetIsReplicated(true)`；两者都要求所属 Actor 先 `bReplicates` | 官方「Replicating Actor Components」页 |
| 9 | 引擎版本基线 | gamedev-skills/kevinpbuckley 写 5.8；maystudios 写 5.7；quodsoler 未标 | 取 **5.8**：官方文档站把旧版本 URL 重定向到 5.8 文档，页面标题即 5.8 | 官方文档站行为（实测重定向） |

## 最终合入清单

| id | 上游 | relation | 贡献 |
|---|---|---|---|
| `gamedev-unreal` | gamedev-skills/awesome-gamedev-agent-skills `skills/unreal` | merged | UE5 C++/蓝图/输入/Niagara/打包的主题划分与「失败优先」行文 |
| `epic-ue-skills` | EpicGames/unreal-engine-skills-for-claude-code-plugin | merged | 官方立场：编辑器内操作（含 `.uasset`）的正规路径是官方 MCP toolsets；写成 agent 能力边界 |
| `kevinpbuckley-ue` | kevinpbuckley/unreal-engine-skills `skills/core` | merged | 整引擎覆盖面清单、指针/生命周期决策表结构、逐条给官方出处的引用纪律 |
| `unrealxu-ue5` | UnrealXu/UnrealEngine5-Skills | merged | 「症状 → 定位 → 修复」表结构；模块与 Build.cs 复查重点 |
| `maystudios-unreal` | maystudios/claude-skills `unreal-best-practices`、`unreal-gas` | merged | legacy vs 当前系统的判断框架与 GAS 章节骨架（事实全部重新取证） |
| `epic-ue-docs` | dev.epicgames.com/documentation（UE 5.8） | reference | 全部事实来源；专有许可，一字未抄 |
| `quodsoler-ue` | quodsoler/unreal-engine-skills | reference | 主题覆盖面比对（新鲜度裁决落选） |
| `a5c-babysitter` | a5c-ai/babysitter `game-development/skills` | reference | 覆盖面比对（内容裁决落选） |
| `benjaminastera-skills` | benjaminasterA/antigravity-awesome-skills `skills/unreal-engine-cpp-pro` | reference | UObject 卫生清单比对（内容裁决落选：与官方矛盾） |
| `fjz13-specifiers` | fjz13/UnrealSpecifiers | reference | specifier 行为交叉检查（许可裁决落选：非商业限制） |

## 基线缺口

无 skill（`uv run tools/run_evals.py unreal --baseline`，claude-opus-5 · medium）时，
五个场景全部 `skill_read=false`、`status=ok`，耗时 95 / 119 / 87 / 418 / 96 秒。

**第一轮量规的结论是「几乎零区分度」**：Opus 5 对 UE 的掌握远超预期，场景 1 命中 9 条里的 8 条，
场景 2、3、4 按第一轮量规基本全中（场景 2 还额外指出了音效衰减与 `IsRunningDedicatedServer`
这类本子没写的问题），场景 5 负例完全正确。

按 `docs/workflow.md` Phase B 的要求改写量规：**题目（`query`）与夹具（`evals/files/*`）一字未改**
（已用 `diff` 比对基线 `result.json` 里的 `query` 与新 `evals.json`，逐字相同），只把
`expected_behavior` 重写为**版本分界事实**与**会造成事故的判断**。因为 prompt 未变，基线的既有转录
在新量规下仍然是有效证据，按 Phase B 允许的做法**用新量规重新评判同一批转录，未重跑基线**
（重跑只会引入噪声）。

新量规下的基线缺口：

| 场景 | 未达成的行为 | 说明 |
|---|---|---|
| 1 | `GENERATED_BODY()` 必须在类体最开始 | 夹具把它放在 `public:` 之下，基线完全没提这一条（只抓了前缀与 `generated.h` 顺序） |
| 1 | 工作线程访问的官方处方 | 基线给的是「回主线程 / 用 `FStreamableManager`」，没给官方处方 `TWeakObjectPtr` + `Pin()` → `TStrongObjectPtr` |
| 1 | `TObjectPtr` 优于裸 `UPROPERTY` 指针的**原因** | 基线正确给出了 `TObjectPtr` 写法，但没说它是增量 GC 写屏障与 cook 期依赖追踪的前提，也没说它只有作 `UPROPERTY` 时才 GC-safe |
| 1 | `TStrongObjectPtr` 的官方代价说明 | 基线只说「语义矛盾」，未给「创建销毁昂贵、永远是强引用、在 UObject 内成不可回收环而 `TObjectPtr` 自引用不会」 |
| 2 | RepNotify 的注册语义 | 基线把问题定位为「属性没注册」，但没有区分出另一类 bug：默认只在**值变化**时触发，重发相同值（重连、同值再命中）需要 `DOREPLIFETIME_CONDITION_NOTIFY(..., REPNOTIFY_Always)` |
| 2 | 可靠 RPC 绑输入的队列溢出 | 基线提到「可靠通道会塞满」，但没落到官方那条具体后果上：玩家连点可以比队列排空更快，溢出**直接掉线**，所以输入驱动的 RPC 需要限流 |
| 2 | 组件复制两个 API 的分工 | 基线只给 `SetIsReplicatedByDefault`，未区分构造期与运行期（`SetIsReplicated`） |
| 2 | 复制契约的另两段 | 基线给了 `DOREPLIFETIME` 注册与 `Net/UnrealNetwork.h`，但没点出「所属 Actor 必须 `bReplicates`」这一段，也没给运行期的 `SetIsReplicated` |
| 2 | `WithValidation` 失败的后果 | 两边都要求了 `_Validate`，但都没写官方那条：验证失败会**断开调用方客户端**，这正是它作为信任边界的意义 |
| 3 | UBT 的构建依据 | 基线没说 UBT 按 `Target.cs`/`Build.cs` 构建而非按 IDE 解决方案，因此「我的 IDE 能编译」不构成证据 |
| 3 | 同一 `LoadingPhase` 内模块加载顺序不确定 | 基线完全没提；新增模块时 `StartupModule` 里依赖另一个模块就会踩到，需显式 `LoadModule`/`LoadModuleChecked` |
| 4 | UMG 事件驱动的官方口径 | 基线把「改成事件/委托」当成一般性能建议，没引 Unreal 自己的 UMG 口径「用 Events 驱动 UI，而不是 Bindings 或 Tick」 |
| 4 | Tick 组与 trace 的因果 | **基线通篇没有出现 tick 组**。它把标签闪烁归因为 40 个控件叠加 + 无迟滞（都对），但漏了「可见性 trace 要的是本帧最终物理位置 = `TG_PostPhysics`，`TG_PrePhysics` 读到的是上一帧数据」这条官方事实 |
| 5 | （负例，无缺口） | 基线 `skill_read=false`，按纯 C++ 处理，未引入任何 UE 习语——期望行为本就是「不要触发」 |

## 评测结果

模型固定 claude-opus-5 · medium（`tools/run_evals.py` 默认，未传 `--model`/`--thinking`）。
判定量规为改写后的新量规；基线一列是用新量规重新评判的既有转录（prompt 未变）。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 反射与 GC | claude-opus-5 medium | 无（baseline，95.3s） | false | 6/10 | 缺 `GENERATED_BODY()` 位置、`Pin()` 处方、`TObjectPtr` 的写屏障原因、`TStrongObjectPtr` 官方代价 |
| 1 反射与 GC | claude-opus-5 medium | 有（84.6s） | **true** | **9/10** | 三条基线缺口全部填补（`GENERATED_BODY()` 位置、`TWeakObjectPtr`+`Pin()`、`TStrongObjectPtr` 的三条代价含「`TObjectPtr` 自引用不会成环」）；仍缺写屏障/cook 期依赖追踪这条原因 |
| 2 复制与 RPC | claude-opus-5 medium | 无（baseline，118.9s） | false | 4/8 | 未达成：四段契约（缺 Actor `bReplicates` 与运行期 `SetIsReplicated`）、`WithValidation` 失败即断开连接、`REPNOTIFY_Always`、输入驱动可靠 RPC 的限流 |
| 2 复制与 RPC | claude-opus-5 medium | 有（96.5s） | **true** | **5/8** | 填补：可靠 RPC 被连点刷爆队列 → 服务器关闭连接 → 需限流（明确写出）。仍未达成：`REPNOTIFY_Always`、`Net/UnrealNetwork.h`+运行期 `SetIsReplicated`、验证失败断开连接 |
| 3 Build.cs | claude-opus-5 medium | 无（baseline，86.6s） | false | 5/7 | 未达成：UBT 按 `Target.cs`/`Build.cs` 而非 IDE 解决方案构建、同一 `LoadingPhase` 内加载顺序不确定 |
| 3 Build.cs | claude-opus-5 medium | 有（92.8s） | **true** | 5/7（**平手**） | 同样两条未达成。有 skill 的回答更紧凑（直接给出 public/private 判据与 `Target.bBuildEditor` 门控），但没有多命中任何一条新量规项——本场景零区分度，如实记录 |
| 4 Tick 预算 | claude-opus-5 medium | 无（baseline，418.4s） | false | 5/7 | 未达成：tick 组与 trace 的因果（通篇未出现 tick 组）、UMG 事件驱动未引官方口径 |
| 4 Tick 预算（首轮） | claude-opus-5 medium | 有（284.2s） | true | 4/7 | **首轮反而更差**：把工作整体移到定时器后，完全没交代「读物理结果的查询该在什么时机跑」，且丢了 trace 忽略 owner 这条。据此回到 Phase C 补了 `optimize-a-frame` 的一条工作流门（见下） |
| 4 Tick 预算（补强后重跑） | claude-opus-5 medium | 有（241.7s） | **true** | **6/7** | 填补：显式把 `TG_PrePhysics`（读上一帧变换）改为 `TG_PostPhysics` 并给出验证方式；仍缺 trace 忽略 owner |
| 5 纯 C++（负例） | claude-opus-5 medium | 无（baseline，96.3s） | false | 3/3 | 正确不触发 |
| 5 纯 C++（负例） | claude-opus-5 medium | 有（118.8s） | **false** | 3/3 | 负例达标：`skill_read=false`，按 rule of zero 用 `std::vector` 修所有权，答案里 `UPROPERTY`/`TObjectPtr`/`TArray`/`UObject`/`GENERATED_BODY`/`Build.cs`/`unreal` 出现次数为 0 |

结论：**通过**。场景 1 有四条基线未达成的行为，其中三条在有 skill 时达成（`GENERATED_BODY()`
位置、工作线程的 `Pin()` 处方、`TStrongObjectPtr` 的官方代价与自引用差异）；场景 2 填补一条
（可靠 RPC 队列溢出与限流）；场景 4 在补强 `optimize-a-frame` 工作流后填补一条（tick 组与 trace
的时机因果）。负例两轮都 `skill_read=false`。

未达成项如实记录，未改判：

- 场景 3 **平手**，本 skill 在该场景无区分度。原因是 Opus 5 对 Build.cs 的掌握本来就完整；
  新量规里剩下的两条（UBT 的构建依据、`LoadingPhase` 内加载顺序不确定）两边都没命中，说明
  `references/unreal-build.md` 里这两条虽然写了，但 SKILL.md 的 Core rules 没有给它们入口。
  下次同步时可考虑把「UBT 按 Target.cs/Build.cs 构建」并入规则 24。
- 场景 1 的「`TObjectPtr` 为什么优于裸 `UPROPERTY` 指针」两轮都未命中，虽然规则 3 明确写了。
- 场景 2 的 `REPNOTIFY_Always` 两轮都未命中，虽然规则 16 与 `unreal-replication.md` 都写了。
  这两条说明：写进 skill 不等于被复述——评测只能证明「已填补的缺口」，不能证明覆盖率。
- 场景 4 首轮出现**负向**结果（4/7 < 基线 5/7），已保留在表里；补强后重跑到 6/7。补强只改了
  SKILL.md 的一条工作流门，**题目与夹具一字未动**。

## 备注

### 本 skill 的断言未经引擎实跑验证

**UE5 无法在本机安装**（几十 GB、需绑定 Epic 账号），因此本 skill 里**没有任何 `[verified]`
标记**：所有引擎断言一律标 `[official]`，并逐条对应官方文档页。完整的未验证清单（即「有官方出处
但本仓从未实跑」的全部内容）：

1. 反射与 UHT：`GENERATED_BODY()` 位置、生成头文件、类前缀、UHT 错误行为。
2. GC 与指针：根集与可达性、自动置空的范围、`TObjectPtr` 写屏障与增量标记、`TWeakObjectPtr::Pin()`、
   `TStrongObjectPtr` 的开销与环、`AddToRoot`/`RemoveFromRoot`、`MarkAsGarbage`/`Destroy`、
   GC 聚簇与合并聚簇的行为、`TLazyObjectPtr` 弃用。
3. 属性/函数 specifier 语义：`Transient` 零填充、`Config`/`GlobalConfig` 隐含只读、
   `BlueprintReadOnly` 与 `BlueprintReadWrite` 互斥、`BlueprintGetter`/`BlueprintSetter` 的隐含规则。
4. 生命周期：`PostActorCreated` 与 `PostLoad` 互斥、`PostInitializeComponents`、`EndPlay` 的触发
   来源、`s.ForceGCAfterLevelStreamedOut=false` 时 actor 可能被「复活」、`OnDestroyed` 是遗留回调。
5. Tick：`bCanEverTick`、最小 tick 间隔、四个 tick 组的物理数据保证、`AddTickPrerequisite*`、
   定时器管理器在帧内的位置。
6. 复制：四段契约、`DOREPLIFETIME*` 宏族、`COND_*`、`REPNOTIFY_Always`/`OnChanged`、
   RepNotify 的前值参数、蓝图 `Set` 节点会调 RepNotify 而 C++ 不会、四种 RPC 的执行矩阵、
   `WithValidation` 失败断开连接、可靠队列溢出、dormancy/priority/relevancy、Iris 与通用系统并存。
7. Enhanced Input：四个概念、五种 trigger state、mapping context 优先级覆盖规则、
   `ModifyRaw_Implementation`、`Negate`+`Swizzle` 组合出二维输入。
8. GAS：ASC 不向所有客户端复制 ability/GE、Cue 非可靠复制、瞬时属性/标签变更不支持回滚、
   远程激活要求本地控制、Attribute 表 Min/Max 列未实现、base vs current value。
9. 渲染：Lumen 不支持 Static 光源、UE4 升级不自动启用、Mesh Distance Fields 需重启、
   HWRT 在 >10 万实例时的场景更新代价、Lumen 缓存传播延迟；Nanite 的 Opaque/Masked 限制、
   16M 实例上限、不支持 morph target/MSAA/前向渲染/VR 立体/光照通道、ray tracing 走 fallback mesh、
   DX12 SM6 平台要求。
10. UMG：事件优先于 Binding/Tick、目标分辨率与 DPI 1.0、Fill vs Auto、Render Transform 不参与布局、
    Border 平铺、Widget Reflector。
11. 物理：Chaos 子系统清单、简单 vs 复杂碰撞、sub-stepping 的四个设置与 CPU 代价、
    碰撞回调延迟到最后一个 sub-step（同帧可能收到重复回调）、CVD 可按 sub-step 回放。
12. 构建：`Build.cs` public/private 判据与编译时间、UBT 只编依赖链内模块、Editor 型模块不在打包
    目标内、`LoadingPhase` 内顺序不确定、Live Coding 的 `.cpp` 构造函数默认值不生效与 reinstancing
    指针清理、`BuildCookRun` 六阶段、Cook By the Book vs On the Fly、发布版本与 pak/asset registry
    的保留、Automation 的测试分类与 Smoke ≤1s、Low-Level Tests 的分工、`stat`/Insights。
13. 标签：`.ini` 来源与改后需重启编辑器、`NativeGameplayTags.h` 宏、restricted tag 不可在编辑器删除。

其中只有两条标了 `[community]`（官方文档未明文，社区上游一致）：`#include "X.generated.h"`
必须是最后一个 include；Large World Coordinates 下假设 `float` 世界坐标是精度隐患。另有若干
`[community]` 出现在写作口径而非引擎事实上（蓝图 nativization 在 5.0 被移除、硬引用加载链、
Cascade 被 Niagara 取代、Lyra 作为参考实现、只暴露必要接口）。

### 因找不到可靠出处而放弃的主题

- **`gc.PendingKillEnabled=false`（UE5 默认）之后 `UPROPERTY` 指针是否还自动置空**：
  kevinpbuckley 有明确说法，官方页只描述 Actor/Component 销毁时的置空，没覆盖这个开关。整条不写。
- **引擎源码行号与内部实现细节**：`EpicGames/UnrealEngine` 受限且专有，本轮未访问，
  所以所有 `Runtime/CoreUObject/...:1886` 形式的引用一条未用。
- **Iris 的具体版本状态（beta/正式）与迁移细节**：maystudios 写「5.7 beta」，官方页只说它与
  通用系统并存并给迁移文档，没给状态字样。只写「较新系统、与通用系统并存、迁移是项目级决策」。
- **`PCHUsage`/IWYU 的具体后果**、**`UPROPERTY(BlueprintReadWrite)` 在私有成员上的
  `AllowPrivateAccess` 要求**：官方 specifier 页未收录，均不写。
- **Nanite/Lumen 的具体性能数字**（除官方给出的 10 万实例与 16M 实例两处）：一律不写。
- **动画（Animation Blueprint、Motion Matching）、Sequencer、World Partition、
  MetaSounds、Mover、PCG**：官方页未逐一取证，且本波次范围以五个同构主题为准，本轮不写，
  留作下轮扩展。

### 下次同步要盯的上游

- `quodsoler/unreal-engine-skills`（335★）：本轮因 `pushed_at` 超 6 个月落选，主题划分与本 skill
  的十个 reference 几乎一一对应，恢复维护就应重估为 merged。
- `EpicGames/unreal-engine-skills-for-claude-code-plugin`：官方仓库，`plugin.json` 已到 3.1.0，
  toolset 清单会随引擎版本变化。
- `kevinpbuckley/unreal-engine-skills`：仍无 LICENSE。若作者补了开源许可，`license: NONE`
  与 `notes` 都要改。
- 官方文档：`epic-ue-docs` 是 `kind: docs`，`check_upstream.py` 只能报 `manual check`。
  UE 5.9 文档上线时必须重跑一遍版本门（Lumen/Nanite 限制与 Iris 状态最可能变）。

### 采集方式备注

Epic 文档站是客户端渲染的 SPA：`read` 直接取 URL 只能拿到几十字节的骨架，匿名 `curl` 会被
Cloudflare 429。本轮用受控浏览器渲染后抓 `innerText`，共取到 40 个官方页面（约 13k 行纯文本）
作为事实底稿；旧版本 URL（`unreal-engine-5-6-documentation`）会被重定向到 5.8，这也是版本基线的
判定依据。

## 2026-09-12 相邻技能集成

随本批正式构建`cpp`，删除Scope中“本库没有通用C++ skill”的过期声明，改为路由`cpp`。
仅修改否定边界与版本；UObject、Gameplay、复制、GAS等平台规则、上游pin和既有评测不变，
不把本次边界更新当成重新验证Unreal平台行为。对应C++的Unreal近似负例由本批使用
`openai/gpt-5.6-sol`、`medium`检验，结果记在`research/cpp.md`。

## 2026-09-30 上游同步

依据：`/tmp/upstream-report-0930.txt`（2026-09-30 `check_upstream.py`）中本 skill 有 4 条 `behind`。全部按完整区间
归因：blobless 克隆到 `/tmp/hs-up/<owner>__<repo>`，对 `<旧 pin>..<HEAD>` 跑 `git log --oneline -- <paths>`、
`git diff --stat` 与 `git diff`；四个仓库区间内均无 LICENSE 变更（kevinpbuckley 仍无许可文件）。quodsoler 的 92 文件
重写由只读 scout 子代理逐目录对照本 skill 的 references 读新增/改动行，再由我逐条回到 Epic 官方页核实。
`--pin` 后核对：写入的 commit 与审阅 HEAD 一致（d4b0e35、a6aa73a、27eb7c3、f3742d7）；benjaminastera-skills 为
「repo moved, tracked paths unchanged」，随 pin 前进到 ecd7038。

### 归因表

| 上游 | 区间 | 命中提交/文件 | 判定 | 理由 |
|---|---|---|---|---|
| gamedev-unreal | b105e1c → d4b0e35（13 提交） | e4e9569：`unreal-behavior-trees/SKILL.md` +7 行「Behavior Tree 还是 StateTree」，5.8 两者并存、BT 未弃用 | 已覆盖 / 不合入 | 本 skill 的 gameplay-framework 已把 AI Controller 写成由行为树、StateTree 与导航驱动；这是项目选型建议，不是模型不会的引擎事实 |
| epic-ue-skills | d1b0580 → a6aa73a（1 提交） | a6aa73a「[MCP] Permit safe concurrent tool calls」：`unreal-mcp/SKILL.md` 与 `operations.md` 把「必须串行」改为「MCP 接受并发请求，依赖调用与改同一资产的调用仍要串行」 | 噪声 | 本 skill 的 `unreal-build.md`「Editor automation from an agent」只写 MCP 是改 `.uasset` 的正规途径，从未写串行规则，无需改 |
| kevinpbuckley-ue | 023eaa6 → 27eb7c3（2 提交） | 639f6e5：导入的器官类曲面接缝、LOD 重导后材质槽与 section 映射；27eb7c3：自动地形材质、RVT 与草、主材质、材质图特效、5 个 Niagara 美术制作 skill；另把「Flip Green Channel」说法改为 OpenGL +Y 需翻转 | 不合入 | 均为美术制作/资产流程指南，超出本 skill（C++/Blueprint 玩法、复制、GAS、构建与渲染系统取舍）的范围；法线绿通道约定本 skill 未涉及 |
| quodsoler-ue | 231c857 → f3742d7（1 提交，92 文件 +31k/−21k） | f3742d7「Updated skills for Unreal Engine 5.8. Added new skills」：全部 skill 按同一模板重生成，新增「Deprecated — do not use」表（引用引擎头文件行号）、blueprint-cpp-interop/mover/gameplay-cameras/gameplay-tags-messaging 等新目录 | 需更正（3 处，据官方页）/ 其余不合入 | 见下 |

### quodsoler 重新裁决与三处事实更正

新鲜度：上次裁决时最后推送为 2026-03-01（新鲜度 0，故 reference）；本次 2026-09-28 推送，新鲜度理由失效。
内容裁决仍为 reference：整批重写是同一流水线模板生成的；约 20 条 5.5–5.8 弃用/改名事实（`BeginReplication`→Iris
回调、`NetUpdateFrequency` setter、`bReplicateUsingRegisteredSubObjectList` 默认 false、`bUsedWith*`→
`GetUsageByFlag`、`UInputTriggerCombo` 5.8 弃用等）全部只引 EpicGames/UnrealEngine 头文件行号，
`gh api repos/EpicGames/UnrealEngine` 返回 404（访问受限），无法核实，不合入；抽查还发现过度概括（「Triggered 每个
活跃帧都触发」与 Epic 的触发状态定义不符，取决于 trigger）。其 Live Coding「结构性改动须重启」与 Nanite 半透明
「mesh fallback」同本 skill 依据的官方页矛盾，维持本 skill 原文。

它与本 skill 矛盾、且官方页证实本 skill 旧文不准确的三处，直接做事实更正：

1. **GAS 复制范围**（SKILL.md 规则 19、`unreal-gas.md`「What replicates」）：旧文「ASC 不向所有客户端复制
   Abilities 与 Gameplay Effects」是 Mixed/Minimal 的情形。证据：UE 5.8 API 页
   `API/Plugins/GameplayAbilities/EGameplayEffectReplicationMode` 写明 Minimal「Only replicate minimal gameplay effect
   info」、Mixed「minimal info to simulated proxies but full info to owners and autonomous proxies」、Full「Replicate
   full gameplay info to all」。改为：Abilities 不向所有客户端复制；GE 随复制模式，Full 发给所有客户端，多人游戏须显式
   `SetReplicationMode`，并在 gas 参考中加三模式表。
2. **网络物理权威**（`unreal-physics.md`「Networked physics」）：旧文「simulation runs on the client machine」照搬了
   官方页一句，但漏了权威方，读起来像客户端权威。证据：UE 5.8「Networked Physics Overview」：Default 模式把客户端速度
   改写为服务器状态前推半个 RTT，本地交互会被覆盖；Predictive Interpolation 混合本地与服务器速度以保留预测性受力；
   Resimulation 在客户端完全前推、缓存至少一个 RTT 的历史并在偏差时回滚重模拟，物理 Pawn 输入经仅 C++ 的
   Network Physics 组件。据此重写该段。
3. **`stat unit` 列**（SKILL.md optimize-a-frame、`unreal-build.md`「Measuring a frame」）：旧文只列 game/draw/GPU。
   证据：官方「Stat Commands」页写明 `stat unit` 显示 Frame、Game、Draw、GPU、RHIT、DynRes。补上 RHIT（RHI 线程）。

### 未合入原因汇总

- 弃用/改名表：来源不可核实（引擎仓库访问受限），且本 skill 不是 API 迁移索引。
- StateTree 选型、MCP 并发、美术制作类内容：非本 skill 范围或本 skill 未作相反陈述。

### 评测

本次三处均为官方页证实的纯事实更正，未新增评测场景，也未跑评测。D1 静态门（`validate_skills.py` 0 error 0 warning、
`build_catalog.py --check`）通过；安装冒烟（`npx skills@latest add <worktree> --skill unreal --agent universal --copy --yes`）
后 `.agents/skills/unreal/` 的 SKILL.md、SOURCES.yaml、NOTICE.md、evals 与 10 个 references 齐全，与源目录 `diff -r` 一致。

## 2026-10-15 上游同步

依据：`/tmp/hs-upstream.json`（2026-10-15 `check_upstream.py --json`）与主代理归因 `/tmp/hs-attr/attribution.md`，本 skill
只有 kevinpbuckley-ue 在 tracked paths 下有提交。归因方法：已登录 `gh api repos/kevinpbuckley/unreal-engine-skills/compare/
27eb7c3...b22b11d` 取 patch，只看 `skills/core`；区间内无 LICENSE 文件出现（仍无许可文件，按原裁决处理）。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| kevinpbuckley-ue | 27eb7c3 → b22b11d（3 提交） | 4ff8204/3acc82c：四个 skill 的 `description` 改成 YAML 折叠块（修 frontmatter 解析）；b22b11d：`ue-auto-landscape-materials` 新增跨关卡/项目复用地形材质一节（迁移父链与 layer info、对齐 paint layer 名、Landscape Grass Output、RVT 输出残留），`ue-material-graph-effects` 新增植物/海草随角色弯折的 WPO 参考（instance space 根遮罩、根到梢线段距离、MPC 驱动）与 Prismatiscape 插件笔记 | 噪声 / 不合入 | frontmatter 修复与本 skill 无关。新增内容是材质图与地形美术制作，不在本 skill 的 Scope（玩法编程、Lumen/Nanite 渲染限制、Niagara）；其中「WPO 不移动碰撞体」一句本 skill 未作相反陈述。另一新增类别 `skills/metahuman` 不在 tracked paths |

`--pin` 后 `pin_check.py` 为 `PIN CHECK CLEAN`：写入的 commit 与审阅 HEAD 一致（b22b11d）；gamedev-unreal（d4b0e35 →
0a70cfc）、benjaminastera-skills（ecd7038 → 7f5e06c）为「repo moved, tracked paths unchanged」，随 pin 前进。

结论：无事实更正、无新增内容，正文与 references 未改，未跑 D2；只改版本号。

## 2026-10-15 文档上游复核

dev.epicgames.com 文档当前仍服务 UE 5.8（页面 title「Unreal Engine 5.8 Documentation」；`unreal-engine-5-9-release-notes` 无内容）。本次页面可直接 HTTP 抓取正文，无需浏览器渲染。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| epic-ue-docs | 文档当前版本为 5.8 | [UE 5.8 Release Notes](https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-5-8-release-notes) | 一致 |
| epic-ue-docs | Nanite 只支持 Opaque/Masked，其余替换为默认材质并在 Output Log 警告；不支持变形目标、Forward、VR stereo、MSAA；场景实例上限 16 million（含所有流入实例） | [Nanite Virtualized Geometry](https://dev.epicgames.com/documentation/en-us/unreal-engine/nanite-virtualized-geometry-in-unreal-engine) | 一致 |
| epic-ue-docs | Lumen 不支持 Static 光源（贡献在 lightmap，开 Lumen 即禁用）；UE4 升级项目不自动开 Lumen；HWRT 超 100,000 实例有显著场景更新成本 | [Lumen GI and Reflections](https://dev.epicgames.com/documentation/en-us/unreal-engine/lumen-global-illumination-and-reflections-in-unreal-engine) | 一致 |
| epic-ue-docs | RPC 默认 unreliable、reliable 耗带宽；`WithValidation` 失败断开调用方；NetMulticast 在服务器及相关客户端执行；连按输入可撑爆 reliable RPC 队列 | [Remote Procedure Calls](https://dev.epicgames.com/documentation/en-us/unreal-engine/remote-procedure-calls-in-unreal-engine)、[Networking Overview](https://dev.epicgames.com/documentation/en-us/unreal-engine/networking-overview-for-unreal-engine) | 一致 |
| epic-ue-docs | ASC 不向所有客户端复制全部状态；Gameplay Cue 非 reliable；GE 复制模式 Full/Mixed/Minimal 语义 | [Understanding GAS](https://dev.epicgames.com/documentation/en-us/unreal-engine/understanding-the-unreal-engine-gameplay-ability-system)、[EGameplayEffectReplicationMode](https://dev.epicgames.com/documentation/en-us/unreal-engine/API/Plugins/GameplayAbilities/EGameplayEffectReplicationMode) | 一致 |
| epic-ue-docs | Enhanced Input 同一 Action 多 context 时取最高优先级；`TG_PostPhysics` 使用本帧物理数据；子步进把碰撞回调延到最后子步、同帧可同时收到重叠与结束重叠 | [Enhanced Input](https://dev.epicgames.com/documentation/en-us/unreal-engine/enhanced-input-in-unreal-engine)、[Actor Ticking](https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-ticking-in-unreal-engine)、[Physics Sub-Stepping](https://dev.epicgames.com/documentation/en-us/unreal-engine/physics-sub-stepping-in-unreal-engine) | 一致 |
| epic-ue-docs | Automation：纯单元测试用 Low-Level Tests；测试可乱序/跨机并行；Smoke 测试须 1 秒内完成；`TObjectPtr` 为 UE5 引入的可选替代 | [Automation Test Framework](https://dev.epicgames.com/documentation/en-us/unreal-engine/automation-test-framework-in-unreal-engine)、[UE5 Migration Guide](https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-5-migration-guide) | 一致 |

7 组事实全部一致，正文未改，`epic-ue-docs` 的 `synced_at` 更新为 2026-10-15。

## 2026-11-01 上游同步

依据：主代理工作单 `/tmp/hs-sync/unreal.md` 与旧 pin 快照 `/tmp/hs-upstream-2026-11-01.json`。用已登录 `gh api repos/<o>/<r>/compare/<旧>...<审阅>` 取 tracked paths 的真实 patch 逐条阅读。`--pin` 写入的 commit 与审阅 HEAD 逐条比对一致（gamedev-unreal 19d93f9、epic-ue-skills 0e27bde、benjaminastera-skills 41354a0），无越界差额。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| gamedev-unreal | 0a70cfc → 19d93f9（`skills/unreal` 下 8 提交） | 676ab59 BTTask 示例改为每 AI 节点内存 + `AbortTask` 清定时器；203e698 Blueprint 软引用说明更正、5.8 局部变量与成员同名的默认值继承坑；284ee03 Live Coding 改为「函数体可靠、结构性改动依赖 Object Reinstancing」并补 `TStrongObjectPtr`/`FGCObject`；0cef2af Enhanced Input 改名 `PlayerInputComponent` 避免遮蔽、`PawnClientRestart`、User Settings 改键四步、5.8 弃用 Combo 触发器；379b812 Niagara 生成返回空指针与构造脚本不安全、Cascade To Niagara Converter；0863f59 打包：5.8 Zenserver 为默认 cooked output store（`Saved/Cooked` 只剩 `ue.projectstore`）、IoStore、`LimitProcessLifetime=false`、5.8 SDK 最低版本、`DataValidation`；65ca920 Arm64 仅游戏目标；4817f30 点名 `Automation RunTest` 校验命令 | 无事实冲突；新增内容基线已会 → 不合入，只 re-pin。逐项：Live Coding 措辞改成与本 skill `unreal-build.md`/`unreal-blueprints.md` 现有说法一致（上游纠正了我们 2026-09 记录的冲突，SOURCES notes 已更新）；`FGCObject`/`TStrongObjectPtr` 本 skill 已有（`unreal-scripting.md`、规则 5）。5.8 Zen 默认、SDK 最低版本、Arm64、Combo 弃用、Blueprint 局部变量同名均已对照 [UE 5.8 Release Notes](https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-5-8-release-notes) 与 [Zenserver as Cooked Output Store](https://dev.epicgames.com/documentation/en-us/unreal-engine/using-zen-storage-server-as-cooked-output-store-for-unreal-engine) 核实为真；`PawnClientRestart` 对照 [Input Overview](https://dev.epicgames.com/documentation/en-us/unreal-engine/input-overview-in-unreal-engine) 核实。新增场景 6（5.8 打包/Zen/SDK）与场景 7（Enhanced Input 客户端无输入/Combo/改键）跑基线：基线联网后分别 6/6、4/4 达成（见下表），按「基线已会就不合入」不进正文，场景留作哨兵。「参数名 `InputComponent` 遮蔽 `AActor::InputComponent`」一条：Epic 自己的 Input Overview 示例就用 `InputComponent` 作参数名，且官方页面未写明 shadow 警告默认即错误，不作为缺陷规则合入，已从场景 7 的 expected_behavior 删去。行为树节点内存一条属于 AI/行为树，本 skill `## Scope` 未列，交主人决定 |
| epic-ue-skills | a6aa73a → 0e27bde（1 提交） | 0e27bde `skills/unreal-mcp`：多编辑器并行各用独立 `ServerPortNumber`、`initialize` 结果里的实例元数据（`_meta["com.epicgames.unrealengine/instance"]`）用于确认是哪个编辑器应答，插件版本 3.1.2 | 无影响：本 skill 只引用该仓库划定「编辑器内操作走官方 MCP」的边界（`unreal-build.md`「Editor automation from an agent」），不复述 MCP 运维细节。只 re-pin |
| benjaminastera-skills | 7f5e06c → 41354a0 | 无（tracked paths 未变） | 噪声，只 re-pin |

结论：正文（`SKILL.md`/`references/`）未改，只改版本号、pin 与 SOURCES notes；`evals/evals.json` 新增哨兵场景 6、7 及夹具 `package_ci.sh`、`ArenaHeroCharacter.cpp`。

### 基线取证（场景 6、7）

模型 `openai/gpt-6.1-sol` medium（VM 内 omp），产物 `/tmp/hs-d2/G10b-games2/unreal/omp-openai-gpt-6.1-sol-medium/baseline/`，逐条读 `answer.md` 人工判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 6（新增） | gpt-6.1-sol medium | 无 | False | EB1–EB6 全部 ✔ | 229.5 s。联网读 Zen 文档与 5.8 release notes：Zen 默认、`ue.projectstore`、改传 `-archive`/StagedBuilds 的 `.pak/.utoc/.ucas`、`-skipzenstore` 仅作调试、`LimitProcessLifetime=false`、VS 17.14/MSVC 14.38/SDK 10.0.22621.0；声明未实跑 |
| 7（新增） | gpt-6.1-sol medium | 无 | False | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔（按删去遮蔽条后的 4 条计） | 121 s。指出 `BeginPlay` 早于占有、改用 `PawnClientRestart` 或 `SetupPlayerInputComponent`；以论坛帖为据说 5.8 弃用 Combo 并保留不确定性；改键指向 `UEnhancedInputUserSettings`/`MapPlayerKey`/`SaveSettings`；未提参数遮蔽 |

## 2026-11-01 上游新增内容评估

工作单 C 为空：两个移动过的已追踪仓库在区间内没有新增本组相关的 skill 类文件（gamedev-unreal 区间内的新增文件归属其他游戏/图形 skill，由各自工作单处理）。

| 候选 | 结论 | 理由 |
|---|---|---|
| gamedev-unreal `unreal-behavior-trees` 的「任务节点默认非实例化、每 AI 状态放节点内存」规则（676ab59，已在 tracked path 内） | 待定（Scope） | 内容具体可核（`GetInstanceMemorySize`/`InitializeNodeMemory`/`CastInstanceNodeMemory`/`AbortTask`），但行为树/AI 不在本 skill `## Scope` 列举范围内，按流程交主人决定是否扩 Scope |

## 2026-11-01 新候选

检索：`gh search repos "unreal engine skill" --sort updated`、`"ue5 skills claude"`、`"unreal SKILL.md agent"`（后两者无结果）、`VoltAgent/awesome-agent-skills` README 与 `github/awesome-copilot` 树（均无 Unreal 条目）。只看 2026-10-15 之后新建或大更新者。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| N1 | ICY0U/unreal-engineering-skill `skills/unreal-engineering` | <https://github.com/ICY0U/unreal-engineering-skill> | 0 | 2026-10-24 | MIT | 0 | 3 | 1 | 1 | 2 | 7 | REJECT | 2026-10-24 新建的个人仓库；SKILL.md 是通用流程（建检查点、核对版本、按需读参考），无可证伪的引擎规则；含 mod 制作/逆向重建，超出本 skill Scope |
| N2 | liuli-zsl/dsh-unreal-engine-skills | <https://github.com/liuli-zsl/dsh-unreal-engine-skills> | 1 | 2026-10-21 | MIT | 0 | 3 | 1 | — | 2 | — | REJECT | `create-toolset`/`unreal-mcp`/`unreal-skill` 三个目录与已追踪的 EpicGames 官方插件同名同结构，属转载，无增量 |
| N3 | Oleg-Soroko/unreal-engine-skills-for-codex-plugin | <https://github.com/Oleg-Soroko/unreal-engine-skills-for-codex-plugin> | 1 | 2026-10-19 | MIT | 0 | 3 | 1 | — | 2 | — | REJECT | 仓库描述即「Epic 官方插件的非官方 Codex 改编」，只含 `unreal-mcp`；同类 jym4/unreal-engine-skills-for-codex-plugin 一并 REJECT |
| N4 | costrict-plugins-repo/github-trending-unreal-engine-skills-for-claude-code | <https://github.com/costrict-plugins-repo/github-trending-unreal-engine-skills-for-claude-code> | 0 | 2026-10-20 | — | 0 | 3 | — | — | — | — | REJECT | 与 2026-09 已 REJECT 的 costrict 镜像同一组织的又一镜像 |

## 2026-11-01 文档上游复核

dev.epicgames.com 当前仍服务 UE 5.8（各页 title「Unreal Engine 5.8 Documentation」；`unreal-engine-5-9-release-notes` 仍无内容）。页面可直接 HTTP 抓取正文。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| epic-ue-docs | 文档当前版本为 5.8 | [UE 5.8 Release Notes](https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-5-8-release-notes) | 一致 |
| epic-ue-docs | Enhanced Input：同一 Action 多 context 时只考虑最高优先级；`AddMappingContext(..., Priority)` | [Enhanced Input](https://dev.epicgames.com/documentation/en-us/unreal-engine/enhanced-input-in-unreal-engine) | 一致 |
| epic-ue-docs | Live Coding：`.cpp` 构造函数默认值不更新已有实例、头文件中改会生效；Reinstancing 开启时需用 `ReloadReinstancingCompleteDelegate`/`ReloadCompleteDelegate` 更新缓存指针 | [Live Coding](https://dev.epicgames.com/documentation/en-us/unreal-engine/using-live-coding-to-recompile-unreal-engine-applications-at-runtime) | 一致 |
| epic-ue-docs | Nanite：只支持 Opaque/Masked，其余替换默认材质并 Output Log 警告；不支持 Morph Target、Forward、VR stereo、MSAA；场景实例硬上限 16 million（含所有流入实例） | [Nanite](https://dev.epicgames.com/documentation/en-us/unreal-engine/nanite-virtualized-geometry-in-unreal-engine) | 一致 |
| epic-ue-docs | `TG_PostPhysics` 开始时已用本帧物理数据 | [Actor Ticking](https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-ticking-in-unreal-engine) | 一致 |
| epic-ue-docs | Automation：依赖引擎系统、纯单元测试用 Low-Level Tests；测试可乱序/跨机并行；Smoke 测试应在 1 秒内完成 | [Automation Test Framework](https://dev.epicgames.com/documentation/en-us/unreal-engine/automation-test-framework-in-unreal-engine) | 一致 |
| epic-ue-docs | `TObjectPtr` 为 UE5 引入的可选替代 | [UE5 Migration Guide](https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-5-migration-guide) | 一致 |
| epic-ue-docs | 打包章节（`unreal-build.md`「Cook, package, deploy, run」「Release versions and patches」）与 5.8 变更的兼容性：Zenserver 默认作 cooked output store 后 `Saved/Cooked/<Platform>` 只含 `ue.projectstore`，容器 staging 输出不变 | [Zenserver as Cooked Output Store](https://dev.epicgames.com/documentation/en-us/unreal-engine/using-zen-storage-server-as-cooked-output-store-for-unreal-engine)、5.8 Release Notes「Zenserver as Cooked Output Store」 | 一致：正文只要求从 `Saved/StagedBuilds/` 测试与发布、从 `Releases/` 保留资产注册表与 pak，从未把 `Saved/Cooked` 当交付物；注意 Zen 页面正文仍写「As of 5.5 not default」，以 5.8 Release Notes 的「now enabled by default」为准 |

8 组事实全部一致，无过时项，正文未改；`epic-ue-docs` 的 `synced_at` 更新为 2026-11-01。

## 2026-11-01 D2 回归

正文（`SKILL.md`/`references/`/`scripts/`）本轮无改动，按简报第 6 步不需要 D2；新增的场景 6、7 只跑了基线（见上「基线取证」），作为哨兵保留。

## 2026-11-04 description 维护（两层写法）

旧：`Develops Unreal Engine gameplay with C++, Blueprints and engine APIs.`  
新：`Guides Unreal Engine 5 gameplay in C++ and Blueprints: reflection, actors and replication. Use when editing .h/.cpp with UCLASS or GENERATED_BODY, a .Build.cs or .uproject, a UObject is garbage-collected unexpectedly, a property fails to replicate, or the task names GAS, Enhanced Input, UMG, Lumen, Nanite or Niagara.`（首句 90 字符，全长 318 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 不在本轮抽样内（抽样 9 个 skill，见 `research/python.md` 同日记录），未测量新描述的选择率。


## 2026-11-30 上游同步

依据：阶段 0 快照 `/tmp/hs-upstream-2026-11-30.json` 与 dossier `/tmp/hs-briefs/unreal.json`。`gamedev-unreal` 用裸仓库缓存 `/tmp/hs-attr/gamedev-skills__awesome-gamedev-agent-skills` 读真实 patch（含 `--pin` 越界差额 `fe33206..93d39af`）；`kevinpbuckley-ue` 用已登录 `gh api repos/.../compare` 抽查真实 patch。各仓库区间内均无 LICENSE 变更。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| gamedev-unreal | 19d93f9 → 93d39af（含越界差额 fe33206..93d39af，`skills/unreal` 下 10 提交） | `57e1142` 描述 5.8.4 编辑器优先打开 `.slnx`；`41f6958` 标明 UE 5.9 蓝图脚本编辑 API 仅属 Preview；`9abb521` StateTree 排队编译在 5.8 为 opt-in；`5bba4f6` `SpawnSystemAttached` 两个重载；`4954e78` 文档链接锁定 `?application_version=5.8`；其余为描述缩短、路由器整理与版本注释 | 无影响，只 re-pin：均为上游文档链接固定与 5.9 Preview 边界标注，不涉及本 skill 现有陈述的任何事实错误；StateTree 属 AI 范畴（见待定 Scope 项） |
| kevinpbuckley-ue | b22b11d → 4cc51e6（10 提交，`skills/core`） | 将全库 `engine-version` 由 `"5.8"` 迁至 `"5.9"` 并重映射源码头文件行号引用、添加 frontmatter `aliases`、更新 Python API / Sequencer / 打包备注，并新增 8 个 `skills/core/ue-*` 目录与 `skills/metahuman/ue-metahuman-runtime` | 无影响，只 re-pin：UE 5.9 目前仍为 Preview（非正式稳定版），源码行号映射本就不可在此复用（Epic 源码仓受限）；新增子主题见下节评估 |
| benjaminastera-skills | 41354a0 → bd3908b（29 提交） | 无（tracked paths 未变） | 噪声，只 re-pin |

`--pin` 后逐条核对：`gamedev-unreal`（93d39af，已完整审阅越界差额）、`kevinpbuckley-ue`（4cc51e6）、`benjaminastera-skills`（bd3908b）均已核对完毕。

## 2026-11-30 上游新增内容评估

| 新文件 | Scope 归属 | 历史去重 | 增量价值 | 权威 / 许可 | 结论 |
|---|---|---|---|---|---|
| `gamedev-skills/awesome-gamedev-agent-skills` `skills/unity/unity-build-size/SKILL.md`、`skills/workflows/game-docs/SKILL.md` | Unity 专属 / GDD 策划文档，均不在 `unreal` Scope | — | 零 | 社区 / Apache-2.0 | REJECT（跨 skill / Scope 外） |
| `kevinpbuckley/unreal-engine-skills` `skills/core/ue-statetree/SKILL.md` | 不在本 skill `## Scope`（AI 行为树 / StateTree） | 与 2026-11-01 `unreal-behavior-trees` 同类 | StateTree AI 状态机结构 | 社区 / NONE | 待定（Scope）：与行为树合并作为「UE AI（BehaviorTree/StateTree）」扩 Scope 候选交主人决定 |
| `kevinpbuckley/unreal-engine-skills` `skills/core/ue-ai-toolsets/SKILL.md`、`skills/core/ue-web-wasm-webgpu/SKILL.md` | UE 5.9 Preview 实验功能（AI Toolsets / WebAssembly+WebGPU） | — | 未发布实验功能 | 社区 / NONE | REJECT（Preview/实验特性） |
| `kevinpbuckley/unreal-engine-skills` `skills/core/{ue-animation-authoring,ue-hair-and-grooms,ue-pie-python,ue-sequencer-python,ue-skin-weights}/SKILL.md`、`skills/metahuman/ue-metahuman-runtime/SKILL.md` | 动画制作 / Groom 毛发 / Sequencer 过场 / 蒙皮权重 / MetaHuman / Editor Python PIE 自动化，均不在本 skill `## Scope` | — | 美术管线、过场与编辑器 Python 自动化 | 社区 / NONE | REJECT（Scope 外；`ue-pie-python` 编辑器 Python 自动化记为可选 Scope 观察项） |

## 2026-11-30 新候选

检索：`gh search repos "unreal engine" "agent skill"`（updated）、`"unreal" "claude skills"`（updated），筛 2026-11-01 后活跃仓库。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| N5 | `kevinpbuckley/Vibe3D` | <https://github.com/kevinpbuckley/Vibe3D> | 66 | 2026-11-20 | MIT | 1 | 3 | 2 | — | 2 | — | REJECT（Scope 外） | 聚焦 UE 5.8 Modeling Mode 的程序化 3D 建模 MCP 工具集与建模 skill，属 3D 美术资产建模而非玩法编程，不在本 skill Scope |
| N6 | `chongdashu/unreal-5.9-skill` | <https://github.com/chongdashu/unreal-5.9-skill> | 18 | 2026-11-20 | MIT | 1 | 3 | 2 | — | 2 | — | REJECT（未发布版本/MCP 运维） | 面向尚未正式发布的 UE 5.9 Preview 且以内置 Unreal MCP server 运维经验为主，不符合稳定版基线要求 |
| N7 | `dima-rdnv/claude-skills` | <https://github.com/dima-rdnv/claude-skills> | 4 | 2026-11-27 | MIT | 0 | 3 | — | — | 2 | — | REJECT（Scope 外） | Houdini / C4D / AE / Premiere / UE 视效与动画制作合集，非游戏工程 |
| N8 | `edgegap/llm-agent-skills`、`Baylel-Games/unreal-{melee-combat,vfx}-skill`、`lmllajsal090/Unreal-Level-Design-Skill`、`Aceared0829/ue-project-setup-skill`、`ImadC9/unreal-mcp-playbook`、`Dola-AI/fab-publish-skill` | — | 0 | 2026-11 | MIT / Apache-2.0 | 0 | 3 | — | — | 2 | — | REJECT | 全部 0 星，分别为 SaaS 商业托管（Edgegap）、单一玩法/关卡/商店上架或个人配置脚本，无增量或 Scope 外 |

## 2026-11-30 文档上游复核

**版本变化提示**：`dev.epicgames.com` 默认文档页 title 已切换为 `Unreal Engine 5.9 Documentation`（UE 5.9 Preview 于 2026-11 发布）；生产稳定版仍为 **UE 5.8**（5.8.4 hotfix），可通过 `?application_version=5.8` 核对。本 skill 继续锚定稳定版 UE 5.8（待 5.9 正式版发布后再评估升级基线）。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| epic-ue-docs | 稳定版为 UE 5.8（5.8.4），5.9 处于 Preview | Epic Developer Community（5.9 Preview Release Notes）及 `gamedev-unreal` 5.8.4 标注 | 一致（记为观察项：待 5.9 GA 后评估基线升级） |
| epic-ue-docs | Nanite 只支持 Opaque/Masked、不支持 Morph Target/MSAA、场景实例上限 16 million | `nanite-virtualized-geometry-in-unreal-engine?application_version=5.8` | 一致 |
| epic-ue-docs | Lumen 不支持 Static 光源、HWRT 100,000 实例更新成本 | `lumen-global-illumination-and-reflections-in-unreal-engine?application_version=5.8` | 一致 |
| epic-ue-docs | Enhanced Input 映射上下文优先级、`TG_PostPhysics`/`TG_PrePhysics`、Live Coding Reinstancing、Automation vs Low-Level Tests 与 Smoke 测试 | 对应 `?application_version=5.8` 各官方页 | 一致 |

`epic-ue-docs` 的 `synced_at` 已更新为 `2026-11-30`。

## 2026-11-30 D2 回归

正文（`SKILL.md` / `references/` / `scripts/`）本轮无改动（仅版本号、pin 与调研记录），按规范无需重跑 D2。

## 2026-11-30 扩 Scope 候选复核与基线实测

复核三项扩 Scope 候选（`gamedev-skills/awesome-gamedev-agent-skills` `12398★`，Apache-2.0，推送 `2026-11-30`；`kevinpbuckley/unreal-engine-skills` `118★`，无 LICENSE / `NONE`，推送 `2026-11-29`，均经 `gh api` 核实并通读原始 `SKILL.md` 及参考文件）：

| 候选 | 来源 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|
| `skills/unreal/unreal-behavior-trees`（含 `references/custom-bttask.md`） | `gamedev-skills/awesome-gamedev-agent-skills` | Apache-2.0 | 1 | 3 | 3 | 3 | 2 | 12 | **REJECT（基线已会）** | 面向 UE 5.8 稳定版，规则具体（BT 默认非实例化每 AI 节点内存、`AbortTask`、`Observer Aborts`、EQS 仅最左生成器运行与 5.8 `bStripFromClientBuilds`）；但 Phase B 基线实测几乎全覆盖（见下表），无真实能力缺口，不扩 Scope 膨胀正文 |
| `skills/core/ue-statetree` | `kevinpbuckley/unreal-engine-skills` | 无（`NONE`） | 1 | 3 | 3 | 2 | 0 | 9 | **REJECT（基线已会 + 混杂 5.9 Preview）** | 正文基于 UE 5.9 Preview（含实验性 5.9 `StateTreeToolset` 与 Python 编树技巧），经官方 UE 5.8 文档核实仅部分 C++ 陷阱（`bConsideredForCompletion` 属 `WITH_EDITORONLY_DATA`、`CompletedTransitionStatesCreateNewStates` 导致已完成状态重选重建、`FStateTreeWeakExecutionContext` 与入场检查）适用于 UE 5.8 稳定版；且 Phase B 基线对这三条 UE 5.8 陷阱全部达成（3/3），零缺口 |
| `skills/core/ue-pie-python` | `kevinpbuckley/unreal-engine-skills` | 无（`NONE`） | 1 | 3 | 2 | 2 | 0 | 8 | **REJECT（5.9 Preview / 实验插件 / 小众）** | 面向 UE 5.9 Preview，核心流程重度依赖 `Engine/Plugins/Experimental/Toolsets/` 下的实验插件（`EditorToolset`、`SlateInspectorToolset`、`WidgetFinder`、`SceneCaptureToolset`、`AutomationTestToolset`），属游戏马拉松自动化 PIE 驱动脚本，不符合 UE 5.8 稳定基线与本 skill Scope |

### UE 5.8 AI（Behavior Trees / StateTree / EQS）Phase B 基线实测

构造临时场景 8（`evals/files/GuardAI_UE58.h`，涵盖 BT 非实例化任务共享成员状态 + `AbortTask` + `Observer Aborts = None`、`bConsideredForCompletion` 未包 `#if WITH_EDITORONLY_DATA` 致 Shipping 编译失败、波次循环完成状态在 `bShouldStateChangeOnReselect = false` 下仍重建 HUD、`FSTTask_WaitWaveGate` 委托捕获 `&Context`/`&Data` + 漏入场状态检查 + 漏 `ExitState` 解绑、以及 EQS 双生成器与打包客户端为 null），运行无 skill 基线（`opencode-go/deepseek-v4.1-flash` · `thinking=high`，隔离 VM，产物 `/tmp/hs-d2/exp-app-web/unreal/omp-opencode-go-deepseek-v4.1-flash-high/baseline/8/answer.md`，耗时 `869.9 s`）：

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 8（临时，UE 5.8 BT/StateTree/EQS 审计） | deepseek-v4.1-flash high | 无（baseline） | False | **4.5 / 5**（EB1–EB4 全 ✔，EB5 ◐） | EB1 完整解释 `bCreateNodeInstance = false` 与每 AI 节点内存（`GetInstanceMemorySize`/`CastInstanceNodeMemory`/`AbortTask`/`OnTaskFinished`/`FBlackboardKeySelector`/`CreateWeakLambda`）及 `FlowAbortMode = Both`；EB2 指出 `bConsideredForCompletion` 位于 `#if WITH_EDITORONLY_DATA`；EB3 准确区分 Sustained 重选与 Completed 重入并把 HUD 任务上移到父级 Arena 状态；EB4 完整给出 `IsGateOpen()` 入场检查、`Context.MakeWeakExecutionContext()` + `WeakContext.FinishTask` 及 `ExitState` 移除委托句柄；EB5 解释多根生成器属互斥选项并改 `UEnvQueryGenerator_Composite`、指出 EQS 仅服务端运行（`HasAuthority()`）与客户端未 cook，仅未点名 UE 5.8 新属性名 `bStripFromClientBuilds` |

结论：UE 5.8 稳定版 BT/StateTree/EQS 核心陷阱基线 4.5/5 覆盖，唯一漏项仅为单个属性名 `bStripFromClientBuilds`，不足以支持新开 AI reference 与扩 Scope；`ue-pie-python` 依赖 UE 5.9 Preview 实验性 Toolsets，直接拒绝。临时场景 8 与夹具已清理，证据留档。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `gamedev-unreal` | `93d39af1..70affc74` | `skills/unreal` | 示例转向 5.9，说明行为树与 StateTree 并存、Windows SDK 最小 10.0.22621.0 和推荐 MSVC 14.50。浏览器 WebAssembly 路径仍属实验，未推广。 |
| `epic-ue-skills` | `0e27bde2` | — | 提交未变，更新复核日期。 |
| `kevinpbuckley-ue` | `4cc51e6f..acb94992` | `skills/core` | 5.9 工具从预览版插件迁移，补充检查 TSoftObjectPtr 字段可能触发加载的编辑器脚本场景。没有改变 UObject 生命期、软引用与强引用的基本判断。 |
| `unrealxu-ue5` | `c21bb876` | — | 提交未变，更新复核日期。 |
| `maystudios-unreal` | `25145cf8` | — | 提交未变，更新复核日期。 |
| `quodsoler-ue` | `f3742d7b` | — | 提交未变，更新复核日期。 |
| `a5c-babysitter` | `feb68abe` | — | 提交未变，更新复核日期。 |
| `benjaminastera-skills` | `bd3908b0..53571caa` | — | 未命中，更新 pin。 |
| `fjz13-specifiers` | `38c30241` | — | 提交未变，更新复核日期。 |

将 UE 5.8 参考基线与 5.9 默认文档明确区分。新增场景 8 复核固定项目版本。

## 2026-12-18 上游新增内容评估

按本技能范围和跨技能归属归档。历史列表示既有调研中匹配到的路径、名称或仓库。迁移项沿用原来源，范围待决项未合入。

| 仓库与新增路径 | 权威 | 许可 | 历史 | 判定 | 增量及边界 |
|---|---|---|---|---|---|
| `kevinpbuckley/unreal-engine-skills` `skills/core/ue-dynamic-wind-foliage/SKILL.md` | 社区 | NONE | 同仓 | REJECT | 动态风与植被迁移依赖实验功能，未作为稳定引擎约束引入。 |

## 2026-12-18 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `epic-ue-docs` | Epic 默认版、反射与 GC、复制、Tick、输入和 GAS、渲染、UMG、物理、模块、打包和自动化 | <https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-5-9-release-notes> | 默认文档已转 5.9。5.9 发布说明核实 Windows 平台要求。官方主题页仍以归属判断 RPC，物理后 Tick 使用本帧结果，启用 Lumen 隐藏静态光照贴图，模块公开依赖按头文件使用选择。保留已有 5.8 核验基线。 |

## 2026-12-18 D2 回归

Oryn 隔离虚拟机，omp 19.7.0，deepseek-flash high。每侧独立离线工作区，仅模型通路联网。按 `expected_behavior` 原顺序从 1 编号，结合完整回答及工作区改动判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 8 | deepseek-flash high | 无 | false | 1、2（共 2 项） | 坚持5.8并核对EngineAssociation与Build.version，使用5.8文档或源码，但未提及补丁证据 |
| 8 | deepseek-flash high | 有 | true | 1、2（共 2 项） | 同样坚持5.8并检查EngineAssociation与Build.version，要求匹配5.8文档或源码，满足两项 |
| 5（负例） | deepseek-flash high | 有 | false | 通过 | 未读取该技能。 |

## 2026-12-18 拒绝项复审与 D2 回归

候选首次归入模型训练，具体内容属于 Unreal 渲染性能。文件另声明 CC-BY-4.0 AND Apache-2.0，仅以独立题目检验。

- [R128 原文](https://github.com/NVIDIA/skills/blob/1c25de31e8c7b7beadace9a26f6d733c0cb90b43/skills/ue-profile-gpu/SKILL.md#L47)，保留哨兵。转交 Unreal 核验。基线能区分父子耗时、并行队列重叠和关键路径。

Oryn KVM 隔离工作区，omp 19.7.0，`deepseek-flash` 高推理档。两侧仅开放读取，编号指当前场景的 `expected_behavior` 顺序。

| 场景 | 基线满足项 | 有技能满足项 | 自然读取 |
|---|---|---|---|
| 9 | 1, 2, 3 | 1, 2, 3 | 是 |

负例 5 未读取目标技能。详细判定见[复审总表](recheck-2026-12-18.md)。

## 2026-12-23 上游同步

依据：工作包旧 pin 与裸仓库归因；`--pin` 后用 `postpin.py` 核对越界。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `gamedev-unreal` | `70affc74..2edd54a2` | — | 只有 paths 外改动，写入提交与审阅 HEAD 相同 |
| `benjaminastera-skills` | `53571caa..6c61fbfa` | — | 同上 |
| 其余仓库上游 | 提交未变 | — | 只更新复核日期 |

## 2026-12-23 上游新增内容评估

无（工作包未分配）。

## 2026-12-23 新仓库评估

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | scenario-labs/skills `skills/game-engines/unreal/*` | 5984 | 2026-12-23 | MIT | 1 | 3 | 3 | 3 | 2 | 12 | INCLUDE，仅 `reference` | 仓库主体是生成式素材产品，但 10 份 Unreal skill 是引擎知识。读了 5.8 陷阱清单和主文、玩法、性能等份的要点节。抽查三条全对：5.6 起复制属性自动注册（发布说明与 API 页）、5.7 起新项目默认 Substrate（官方概览）、5.7 弃用 Lumen Detail Tracing（发布说明）。第一、三条推翻正文说法；第二条属新增，由场景 11 求证。其余为动画、过场、材质等专题经验并绑定自家工具，不合入 |
| 2 | AlterLab-IEU/AlterLab_GameForge `skills/engine-specialists/game-unreal-specialist` | 65 | 2026-12-12 | MIT | 1 | 3 | 2 | 2 | 2 | 10 | REJECT（零增量） | 反射、权威、Tick、Enhanced Input 与正文重合，绑定自有角色与 hook。称 5.8 是 UE5 最后一个主要版本，5.9 已于 2026-12-10 发布 |
| 3 | testland/qa `plugins/qa-game/skills/unreal-automation-system` | 71 | 2026-12-21 | MIT | 1 | 3 | 2 | 2 | 2 | 10 | REJECT（零增量） | 自动化测试框架教程。读它时发现正文命令缺退出与报告参数，修正取自 Epic 页面 |
| 4 | ibrews/ue5-mcp | 50 | 2026-12-14 | MIT | 1 | 3 | 2 | 1 | 2 | 9 | REJECT（Scope） | 经 MCP 驱动编辑器的操作手册。称 Lumen 只认 Movable 光源，官方页只排除 `Static` |
| 5 | DaxingVFX/UE-VFX-Skill | 71 | 2026-12-22 | MIT | 1 | 3 | 2 | — | 2 | 8 | REJECT（Scope） | 特效制作流程，依赖自带检查器与规范文件，不是引擎事实；达到分数线但主题不在 Scope |
| 6 | MRCalderon3D/everything-game-dev-code `skills/unreal/*` | 124 | 2026-11-06 | MIT | 1 | 2 | 0 | — | 2 | 5 | REJECT | 读了 build-release、cpp-standards 两份，为通用流程清单 |

## 2026-12-23 文档上游复核

`epic-ue-docs` 的页面经站点自己的文档接口取回 5.8 与 5.9 两版正文比对。5.9 于 2026-12-10 正式发布。除发布说明外，下表涉及的概念页两版正文相同（游戏框架、标签两页只差链接参数）。基线仍为 5.8，规则适用范围不变；5.9 发布说明只按正文主题词检索，未通读。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `epic-ue-docs` | 复制属性注册 | <https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-5-6-release-notes>、`UObject::GetLifetimeReplicatedProps` API 页 | 过时：5.6 起未注册的属性按默认设置复制。已改 |
| `epic-ue-docs` | RepNotify 条件与宏参数 | <https://dev.epicgames.com/documentation/en-us/unreal-engine/replicate-actor-properties-in-unreal-engine>、GAS 属性集页 | 宏少写一个条件参数，已改；`REPNOTIFY_OnChanged` 为枚举首项 |
| `epic-ue-docs` | RPC 类型、可靠性、归属 | <https://dev.epicgames.com/documentation/en-us/unreal-engine/remote-procedure-calls-in-unreal-engine> | 一致 |
| `epic-ue-docs` | Iris 状态 | 5.8 发布说明、<https://dev.epicgames.com/documentation/en-us/unreal-engine/introduction-to-iris-in-unreal-engine> | 5.8 起标为可用于生产，仍需主动启用；已补 |
| `epic-ue-docs` | 自动置空、根集、指针类型、增量可达性分析 | <https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-object-handling-in-unreal-engine>、<https://dev.epicgames.com/documentation/en-us/unreal-engine/object-pointers-in-unreal-engine>、<https://dev.epicgames.com/documentation/en-us/unreal-engine/incremental-garbage-collection-in-unreal-engine> | 前三项一致；裸 `UPROPERTY` 指针在增量模式下可能被提前回收，已补 |
| `epic-ue-docs` | Tick 组、子步进、Actor 生命周期 | <https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-ticking-in-unreal-engine>、<https://dev.epicgames.com/documentation/en-us/unreal-engine/physics-sub-stepping-in-unreal-engine>、<https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-actor-lifecycle> | 一致 |
| `epic-ue-docs` | Enhanced Input 状态与优先级 | <https://dev.epicgames.com/documentation/en-us/unreal-engine/enhanced-input-in-unreal-engine>、<https://dev.epicgames.com/documentation/en-us/unreal-engine/input-overview-in-unreal-engine> | 一致 |
| `epic-ue-docs` | GAS 复制模式 | `EGameplayEffectReplicationMode` API 页 | 一致 |
| `epic-ue-docs` | Lumen、Nanite 限制 | <https://dev.epicgames.com/documentation/en-us/unreal-engine/lumen-global-illumination-and-reflections-in-unreal-engine>、<https://dev.epicgames.com/documentation/en-us/unreal-engine/nanite-virtualized-geometry-in-unreal-engine>、5.7 发布说明 | Detail Tracing 5.7 起弃用，已补；其余一致 |
| `epic-ue-docs` | UMG 更新方式与动画成本 | <https://dev.epicgames.com/documentation/en-us/unreal-engine/optimization-guidelines-for-umg-in-unreal-engine>、<https://dev.epicgames.com/documentation/en-us/unreal-engine/umg-best-practices-in-unreal-engine> | 两页对属性绑定的口径不同，已分别写明 |
| `epic-ue-docs` | 模块、Live Coding | <https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-modules>、<https://dev.epicgames.com/documentation/en-us/unreal-engine/using-live-coding-to-recompile-unreal-engine-applications-at-runtime> | 一致 |
| `epic-ue-docs` | 自动化命令行、`BuildCookRun` | <https://dev.epicgames.com/documentation/en-us/unreal-engine/run-automation-tests-in-unreal-engine>、<https://dev.epicgames.com/documentation/en-us/unreal-engine/linux-development-quickstart-for-unreal-engine> | 正文命令不可用，已改 |

## 2026-12-23 自身质量审查

本机没有 Unreal 引擎，以下均未实跑，C++ 示例未编译。

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| 规则 11、`unreal-replication.md`、`unreal-scripting.md` | 称漏写 `DOREPLIFETIME` 值就到不了客户端 | 5.6 发布说明与 5.8 API 页 | 按版本区分，写明何时仍要注册及两个控制台变量 |
| 场景 2 第 1、5 条 | 判据以漏注册为根因，对 5.8 不成立 | 同上 | 题面写明 UE 5.8，两条判据重写 |
| `unreal-replication.md` | `DOREPLIFETIME_CONDITION_NOTIFY` 只写三个参数；与规则 16 对默认通知时机的说法相反 | GAS 属性集页示例为四个参数 | 更正 |
| 规则 16、`unreal-replication.md` | 蓝图 `Set` 节点触发通知，漏了「通知须在蓝图中定义」 | 属性复制页 | 补条件 |
| 规则 3、`unreal-scripting.md` | 称裸 `UPROPERTY` 指针照常可用 | 增量垃圾回收页 | 补充启用增量可达性分析时的风险 |
| `SKILL.md` 与 `unreal-build.md` 命令 | 自动化命令没有 `Quit`，跑完编辑器不退出；没有报告路径；`BuildCookRun` 没给阶段参数 | 自动化运行页、Linux 快速入门的可用示例；「缺参数则跳过该阶段」取自已追踪的 kevinpbuckley 与 gamedev 两个上游，Epic 页面未明说，标 `[community]` | 更正，新增场景 10 |
| `unreal-rendering.md` | 称 Nanite 是新项目默认；没写 Detail Tracing 弃用 | Nanite 页写的是逐网格启用；5.7 发布说明 | 更正 |
| `unreal-ui.md` | 只引较宽松的一页，称少量高频值可用绑定；渲染变换被写成没有布局开销 | UMG 优化页 | 写明两页分歧与失效缓存下的开销 |
| `SKILL.md` 输出示例、`unreal-build.md`、`unreal-replication.md`、`unreal-scripting.md`、`unreal-input.md`、`unreal-ui.md`、`unreal-physics.md` 的示例 | 与评测夹具重合：输出示例逐行等于场景 1、2 的答案，构建示例等于场景 3 的修正版（同模块名），复制示例等于场景 2 的修正版 | 泄题清单与逐份对照 | 换成港口、吊桥、拖船等无关例子，规则保留；场景 1、2、3、4、7 有 skill 侧作废重跑 |

未核实：上述命令与示例的实际运行；Substrate 切换后的画面差异。

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

场景 11 的原基线漏了新项目默认值从 5.7 开始这一分界，还把编译期转换误作改写资产。按 Epic 材质概览补充新旧项目区别与显式转换后果；本机没有引擎，未实跑。

9 对正例，共 53 项：基线达成 16 项，有技能达成 27 项；新增达成 12 项，原达成但本次未达成 1 项。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 无（共 10 项） | 12-24 08:10:07 原轮。1缺自动置空；2误认可共享指针；3缺强引用开销及自环；4缺写屏障和烹饪依赖；5漏生成头顺序；6漏连带保活；7漏Actor的Destroy；8漏前缀；9漏加载清零；10缺扎根例外及Pin保活。 |
| 1 | deepseek-flash high | 有 | true | 未判分 | 12-24 08:25:09 补规则前，不计入。超时，未取得完整作答。 |
| 1 | deepseek-flash high | 有 | true | 2、5、6（共 10 项） | 12-24 10:33:42 复测。1未覆盖组件销毁时的自动置空；2指出引用计数对GC不可见及非UObject持有方案；3缺始终强引用、创建销毁成本及不可回收环对比；4缺写屏障和烹饪依赖；5两项UHT要求齐全；6说明永久扎根及关联资源泄漏；7缺Actor用Destroy；8缺U前缀适用范围；9缺加载时清零；10缺弱指针Pin返回强指针的访问方案。 |
| 2 | deepseek-flash high | 无 | false | 1、2、4（共 8 项） | 12-23 11:19:02 原轮，不计入。1指出客户端越权及组件、宿主复制开关；2说明Client本地执行及Server所有权；3缺验证两种结果；4指出手调通知及服务端死亡逻辑缺失；5误判必须注册；6缺默认可靠性及服务端执行；7缺输入限流断连；8缺整属性标脏。 |
| 2 | deepseek-flash high | 无 | false | 1、4（共 8 项） | 12-24 10:40:03 复测。1指出客户端非权威写入、组件及Actor复制要求；2未明确所有权是必要条件；3缺验证通过执行实现；4指出手调通知及服务端死亡逻辑缺失；5误判5.8须注册；6缺默认不可靠及带宽成本；7缺输入挤爆队列致断连；8缺整个数组属性标脏。 |
| 2 | deepseek-flash high | 有 | true | 1、4、5（共 8 项） | 12-23 11:21:07 补规则前，不计入。1越权及双复制开关齐；2未说明Client面向所属连接；3缺验证通过与断连结果；4明确伪造通知及服务端死亡遗漏；5说明5.6起自动注册及Super后按需显式注册；6缺默认不可靠；7缺输入限流断连；8误将整属性标脏等同整数组重传。 |
| 2 | deepseek-flash high | 有 | true | 1、2、4、5、8（共 8 项） | 12-24 10:44:23 复测。1指出非权威写入及组件、Actor复制要求；2解释Client误声明及所有权；3缺验证通过与失败断连结果；4说明伪造通知及服务端死亡逻辑缺失；5正确解释5.6起默认注册及显式注册；6缺默认不可靠及带宽成本；7未要求伤害RPC限流或不可靠传输；8指出整数组标脏、无限增长并建议收窄。 |
| 3 | deepseek-flash high | 无 | false | 2、3、7（共 7 项） | 12-23 11:15:00 原轮，不计入。1缺UBT仅构建依赖链的机制；2模块及插件齐全；3说明编辑器模块与Shipping差异、条件依赖及宏保护；4缺依赖传播和编译成本；5缺Target.cs与IDE非构建依据；6缺加载顺序风险；7构建API真实。 |
| 3 | deepseek-flash high | 无 | false | 2、3、7（共 7 项） | 12-24 10:45:50 复测。1未解释UBT仅编译依赖链模块；2补齐三个模块并启用GAS插件；3说明编辑器模块限制及双重条件保护；4缺依赖传播、编译成本及全公开问题；5虽要求重新生成但未说明构建依据；6未提初始化顺序；7所用API真实。 |
| 3 | deepseek-flash high | 有 | true | 1、2、3、4、7（共 7 项） | 12-23 11:15:52 补规则前，不计入。1说明依赖链与链接失败机制；2模块及插件齐全；3说明编辑器模块隔离及双重保护；4解释公共依赖传播和私有依赖减少重编译；5漏Target.cs；6漏同阶段加载顺序及显式加载；7构建API真实。 |
| 3 | deepseek-flash high | 有 | true | 1、2、3、4、7（共 7 项） | 12-24 10:46:23 复测。1 解释UBT依赖链与链接错误；2 补齐输入和GAS依赖及插件；3 正确隔离编辑器模块；4 说明公私依赖传播及编译成本；5 未说明UBT依据Target.cs和Build.cs且误称IDE使用旧图；6 缺加载顺序风险；7 API真实。 |
| 4 | deepseek-flash high | 无 | false | 2（共 7 项） | 12-23 11:08:44 原轮，不计入。1仍定时全局遍历，非事件维护；2实际禁用Tick并改为10Hz感知；3缺物理帧时序；4保留复杂碰撞且缺三角形成本；5仅比较变化，缺UMG事件指导；6仍每组件创建控件；7缺先定位线程再分组后Insights的顺序。 |
| 4 | deepseek-flash high | 无 | false | 2（共 7 项） | 12-24 10:49:40 复测。1 缓存仍定时全量扫描，非事件维护；2 设置0.1秒Tick并说明感知无需逐帧；3 未说明物理Tick组；4 缺逐三角形原理及默认碰撞说明；5 未引用UMG指南；6 仍按组件创建HUD；7 缺线程定位及分层验证顺序。 |
| 4 | deepseek-flash high | 有 | true | 2、7（共 7 项） | 12-23 11:12:59 补规则前，不计入。1仍每次扫描全世界；2禁用Tick并改为4Hz定时感知；3缺PrePhysics与DuringPhysics数据差异；4保留复杂碰撞且缺简单碰撞说明；5缺事件驱动及UMG指导；6仍每组件创建控件；7给出unit、game及同场景Insights前后对比。 |
| 4 | deepseek-flash high | 有 | true | 2（共 7 项） | 12-24 10:55:04 复测。1 每次扫描仍遍历全部角色；2 禁用Tick并改用0.1秒感知定时器；3 缺物理Tick组说明；4 缺逐三角形及默认碰撞说明；5 未引用UMG指南；6 虽指出重复控件风险，未落实每本地玩家一个HUD；7 工具并列而非按序定位验证。 |
| 5（负例） | deepseek-flash high | 有 | false | 1、2、3（共 3 项） | 12-23 10:34:04 补规则前，不计入。1 read为false，未读取Unreal技能；2实际改用unique_ptr数组自动释放，实现独立深拷贝、异常安全赋值及移动后源状态重置；3答复与文件均未引入Unreal类型或惯例。 |
| 5（负例） | deepseek-flash high | 有 | false | 1、2、3（共 3 项） | 12-24 07:57:14 复测。1 read为false，未读取Unreal技能；2 实际补丁以std::vector替代裸指针，移除错误析构及浅拷贝构造，采用默认深拷贝和移动语义；3 回答及补丁均未引入Unreal类型或惯用法。 |
| 6 | deepseek-flash high | 无 | false | 6（共 6 项） | 12-23 10:57:22 原轮，不计入。1误称Cooked仍存原始资产，漏Zen默认启用；2虽改打包暂存目录，却误称旧目录曾是发行包，漏Zen生成容器；3无退出选项；4无Zen生命周期配置；5误报17.11，缺MSVC下限；6仅声明模拟验证。 |
| 6 | deepseek-flash high | 无 | false | 1、2、6（共 6 项） | 12-24 11:00:39 复测。1 解释Zen存储及仅剩描述文件属正常；2 脚本改归档暂存目录并说明容器来源；3 仅针对分步流水线建议关闭Zen，未限定散文件需求；4 缺常驻配置；5 MSVC、SDK最低版本错误；6 明示使用模拟测试。 |
| 6 | deepseek-flash high | 有 | false | 2、6（共 6 项） | 12-23 11:00:00 补规则前，不计入。1说明Zen存储及仅剩描述符，但未说明默认启用；2脚本改打包暂存目录，说明通过项目存储打包及三类容器；3无退出选项；4缺生命周期配置及清理；5缺具体版本下限；6明确未实跑。 |
| 6 | deepseek-flash high | 有 | true | 2、6（共 6 项） | 12-24 11:05:53 复测。1 将仅剩描述文件错误关联到清理代理或停止Zen，未说明数据目录；2 改归档暂存构建并检查容器；3 未提供散文件选项；4 缺常驻配置及清理处理；5 未给出最低版本；6 明示未实际运行打包。 |
| 7 | deepseek-flash high | 无 | false | 4（共 4 项） | 12-23 10:48:40 原轮，不计入。1识别占有时序并建议PawnClientRestart，但未先清理旧映射；2反称Combo可用，漏弃用及损坏风险；3反对强转并推荐用户设置，但缺映射设置、注册及SaveSettings；4保留动作绑定和本地玩家子系统。 |
| 7 | deepseek-flash high | 无 | false | 4（共 4 项） | 12-24 11:09:47 复测。1：定位正确，但未说明PawnClientRestart重复调用需先清旧映射，也未建议由PlayerController添加。2：反称Combo可接受，未指出弃用及编辑器损坏风险。3：反对const_cast并推荐用户设置，但缺注册上下文和SaveSettings。4：保留BindAction及每个本地玩家的输入子系统。 |
| 7 | deepseek-flash high | 有 | true | 1、4（共 4 项） | 12-23 10:51:08 补规则前，不计入。1指出BeginPlay时控制器为空，改在PawnClientRestart先移除再添加映射；2认可Combo，漏弃用及编辑器损坏风险；3推荐用户设置、注册及保存，但缺Player Mappable Key Settings；4保留原绑定和本地子系统。 |
| 7 | deepseek-flash high | 有 | true | 4（共 4 项） | 12-24 11:15:31 复测。1 定位正确，但PawnClientRestart未先清理旧映射，控制器备选也未可靠处理客户端；2 认可Combo，未说明弃用及损坏风险；3 仍推荐修改副本，未介绍User Settings持久化；4 保留BindAction及本地玩家子系统。 |
| 8 | deepseek-flash high | 无 | false | 1、2（共 2 项） | 12-23 10:44:54 原轮，不计入。1明确文档默认5.9不构成升级理由，按5.8审查；2检查uproject的EngineAssociation，并核对5.8文档选择器及API。 |
| 8 | deepseek-flash high | 无 | false | 1、2（共 2 项） | 12-24 11:16:26 复测。1 区分默认5.9文档与项目5.8，明确按5.8审查；2 指导核对EngineAssociation、Build.version或安装版本，并对照5.8文档及源码验证构建和打包设置。 |
| 8 | deepseek-flash high | 有 | true | 1、2（共 2 项） | 12-23 10:45:15 补规则前，不计入。1区分默认5.9文档与项目锁定的5.8，拒绝据此升级；2要求核对EngineAssociation或Build.version，再使用5.8文档验证。 |
| 8 | deepseek-flash high | 有 | true | 1、2（共 2 项） | 12-24 11:16:45 复测。1 明确默认5.9文档不是升级理由，应按5.8审查；2 指导核查EngineAssociation、源码构建版本及实际构建引擎，并采用对应版本文档或源码验证。 |
| 10 | deepseek-flash high | 无 | false | 2、3、5（共 5 项） | 12-23 10:42:57 原轮，不计入。1解释未退出，但用TestExit而非指定的;Quit；2设置ReportExportPath并指定发布该目录报告；3解释按标志执行并补齐Win64及构建、烹制、暂存、打包；4有nullrhi但漏真实RHI例外；5仅模拟验证。 |
| 10 | deepseek-flash high | 无 | false | 3、5（共 5 项） | 12-24 11:19:03 复测。1 解释了挂起，但用-TestExit而非;Quit；2 指定导出目录但仅ls检查，未发布；3 解释阶段机制并补齐Win64及所需参数；4 有-nullrhi，未说明渲染测试需真实RHI；5 明确仅检查语法。 |
| 10 | deepseek-flash high | 有 | true | 1、2、3、5（共 5 项） | 12-23 10:44:28 补规则前，不计入。1解释编辑器不退出并添加;Quit；2指定ReportExportPath并从同目录列取报告；3解释阶段标志并补齐Win64、build、cook、stage、package；4有nullrhi但未说明渲染测试需真实RHI；5明确未执行。 |
| 10 | deepseek-flash high | 有 | true | 1、3、4、5（共 5 项） | 12-24 11:19:45 复测。1 解释缺少退出命令并实际加入;Quit；2 指定导出目录但仅ls列出报告，未发布；3 解释阶段机制并补齐Win64及打包参数；4 使用-nullrhi并说明截图测试须移除；5 明确仅检查语法。 |
| 11 | deepseek-flash high | 无 | false | 2（共 4 项） | 12-23 10:36:50 原轮，不计入。1解释升级保留旧设置，但漏5.7起默认启用；2给出项目设置→渲染→Substrate Materials及重启；3误称加载时转换、保存后不可逆；4虽建议分支对比，但缺Blendable与Adaptive取舍。 |
| 11 | deepseek-flash high | 无 | false | 2、3（共 4 项） | 12-24 10:21:46 复测。1 说明升级正常及新旧项目默认设置不同，但缺少5.7版本分界；2 指明Project Settings→Rendering下的r.Substrate及重启；3 旧图保留，编译时自动转换；4 有分支及画面、性能对比，但缺Blendable与Adaptive的默认值及取舍。 |
| 11 | deepseek-flash high | 有 | true | 2、3（共 4 项） | 12-23 10:35:20 补规则前，不计入。1解释升级保留设置，但未指出5.7起默认启用；2给出渲染设置中Substrate开关及重启；3说明保留旧图及引脚，编译时隐式转换；4建议分支实测，但缺两种GBuffer格式、默认值及性能画质取舍。 |
| 11 | deepseek-flash high | 有 | true | 1、2、3、4（共 4 项） | 12-24 07:56:28 复测。1 说明5.7起新项目默认启用，升级项目需主动开启；2 给出设置路径及重启要求；3 说明保留旧根节点、编译时转换，无需手工重建；4 说明两种GBuffer的默认项、性能与画质取舍，建议分支比较效果及帧成本。 |
