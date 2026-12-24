# unity 调研记录

> 模板：`templates/research.md`。流程见 `docs/workflow.md`，评分量表见 `docs/skill-standard.md` 第 9 节。

**立项通道：常规通道（判据第 2 条）。** 官方厂商特例**不成立**——特例要求「官方文档
（`kind: docs`）可 merged」，而 Unity 官方文档正文是 CC BY-NC-ND 4.0、代码片段是 Unity
Companion License，两者都不允许改写分发；`Unity-Technologies/skills` 同样是 Unity Companion
License。三个官方上游全部只能 `reference`。本 skill 靠三个活跃、评分 ≥8 的第三方上游
（gamedev-skills、Nice-Wolf-Studio、wshobson）满足判据第 2 条。

## 调研日期与检索途径

- 调研日期：2026-09-11
- 复核日期：2026-09-11
- 检索途径：
  - `gh search code --filename SKILL.md "unity"`（60 条）、`gh search repos`
  - `web_search`：`"unity agent skill SKILL.md github"`
  - 领域官方组织仓库：`Unity-Technologies/`（skills、UnityCsReference、Graphics、InputSystem、
    EntityComponentSystemSamples）
  - `github/awesome-copilot`（全树 grep `unity` → **零命中**，不是候选）
  - docs.unity3d.com（Manual + Scripting Reference + `com.unity.test-framework` 包文档）
- GitHub API 核对方式：`gh api repos/<owner>/<repo> --jq '{stars:.stargazers_count,
  pushed:.pushed_at, license:.license.spdx_id}'`；**每个 NOASSERTION 都实读了 LICENSE 正文**。

## 候选表

评分：权威 0–3 / 新鲜 0–3 / 具体 0–3 / 正确 0–3 / 许可 0–2。总分 ≥8 INCLUDE，5–7 MAYBE，≤4 REJECT。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | gamedev-skills/awesome-gamedev-agent-skills `skills/unity/{unity-csharp-scripting,unity-physics,unity-build-pipeline,unity-scriptableobjects,unity-input-system,unity-animation,unity-navmesh,unity-tilemap-2d}` | https://github.com/gamedev-skills/awesome-gamedev-agent-skills | 943 | 2026-09-10 | Apache-2.0（实读 LICENSE 正文，根目录单一许可，无逐目录声明） | 脚本、物理、构建管线、SO 架构、输入、动画、NavMesh、Tilemap | 2 | 3 | 3 | 1 | 2 | 11 | INCLUDE / merged | 八个 skill 全部「Core workflow + Patterns + Pitfalls」结构，Pitfalls 全是可证伪的陷阱且已带 Unity 6.3 版本门。正确性扣分见「冲突与裁决」#1（`Rigidbody.velocity` 断言错误）。无 rendering / ui / testing / DOTS 覆盖 |
| 2 | Nice-Wolf-Studio/unity-claude-skills `skills/unity-{scripting,lifecycle,performance,physics,physics-queries,graphics,ui,ui-patterns,testing,ecs-dots,editor-tools,scene-assets,async-patterns,platforms,packages-services,...}`（35 个 skill） | https://github.com/Nice-Wolf-Studio/unity-claude-skills | 30 | 2026-07-29 | MIT（实读 LICENSE 正文） | 覆盖面最全：rendering / ui / testing / DOTS / editor / 平台 / 内存，本波次唯一填上 gamedev-skills 空白的可合入上游 | 1 | 2 | 3 | 1 | 2 | 9 | INCLUDE / merged | 每个 skill 15–45 KB + references，`linearVelocity`/`linearDamping` 等 Unity 6 重命名全对，`[UxmlElement]` 取代 `UxmlFactory` 也对。正确性扣分见「冲突与裁决」#2（UI 系统推荐与官方文档相反） |
| 3 | wshobson/agents `plugins/game-development/skills/unity-ecs-patterns`（+ `references/details.md` 565 行） | https://github.com/wshobson/agents | 39565 | 2026-09-07 | MIT | DOTS/ECS：`ISystem` vs `SystemBase`、EntityQuery、ECB、Aspect、Baking、Jobs + NativeCollection 处置 | 2 | 3 | 2 | 3 | 2 | 12 | INCLUDE / merged | 抽查 3 条（`ISystem` 优于 `SystemBase`、托管类型破坏 Burst、结构性变更必须走 ECB）全部与官方 Entities 文档一致。SKILL.md 只有 62 行导航层，实质在 `references/details.md` |
| 4 | Unity-Technologies/skills（31 个 skill：`unity-cli`、`new-unity-project`、`ui-uitk`、`ui-ugui`、`ui-imgui`、`urp-postprocessing`、`migrate-birp-to-urp`、`optimize-{audio,text-mesh-pro,web}`、`physics-3d-collision`、`validate-urp-render-graph-renderer-feature`、`unity-package-management`、`manage-sprite-atlas` …） | https://github.com/Unity-Technologies/skills | 823 | 2026-09-10 | **Unity Companion License**（`LICENSE.md` 实读：「Unity Skills © 2026 Unity Technologies. Licensed under the Unity Companion License for Unity-dependent projects」——不是 OSI 开源许可，仅授权用于依赖 Unity 的项目） | 官方 skill 仓库 | 3 | 3 | 3 | 3 | **0** | 12 | **reference**（许可裁决） | 许可分 0 且量表注明「专有 = 不得作为 merged」。**未读取任何 SKILL.md 正文、未复制任何文字或脚本**；只用其 31 个目录名作覆盖面清单（与 GPL 上游同一处理方式），事实一律改从 docs.unity3d.com 与 UnityCsReference 取证 |
| 5 | docs.unity3d.com（Unity 6.6 Manual + Scripting Reference；`6000.3/` 路径用于 LTS 对照） | https://docs.unity3d.com/Manual/index.html | — | 2026-09-10（页脚 build 日期） | **正文 CC BY-NC-ND 4.0；代码片段 Unity Companion License**（`Manual/TermsOfUse.html` 实读） | 唯一权威事实源 | 3 | 3 | 3 | 3 | 0 | 12 | **reference**（许可裁决） | NC + ND 双重限制，命中 `docs/roadmap.md`「CC-BY-NC-* / CC-BY-ND-* → reference」。本 skill 全部官方事实都在此核对，但一句话都不照抄 |
| 6 | Unity-Technologies/UnityCsReference（`6000.3` / `6000.4` / `6000.6` / `master`=`6000.7` 分支） | https://github.com/Unity-Technologies/UnityCsReference | 12983 | 2026-09-11 | **Unity Reference-Only License**（`LICENSE.md` 实读，仅一行指向该许可） | `UnityEngine` C# 源码：`[Obsolete]` 实际文本、方法签名、内部注释 | 3 | 3 | 3 | 3 | 0 | 12 | **reference**（许可裁决） | 本 skill 的 `[verified]` 全部出自此处：逐版本 `git show` 对比声明，比散文文档更可靠且可机器核对（与波次 8 `harmonyos` 用 `.d.ts` 推翻散文结论同一手法）。不复制任何源码 |
| 7 | Unity-Technologies/Graphics（URP / HDRP / SRP core 包源码） | https://github.com/Unity-Technologies/Graphics | 2987 | 2026-09-09 | **Unity Companion License**（`LICENSE.md` 实读） | URP 版本与 `BatchRendererGroup`/GPU Resident Drawer 实现 | 3 | 3 | 3 | 3 | 0 | 12 | **reference**（许可裁决） | 仅用于确认 URP 侧 API 存在性；URP 的散文文档已迁出本仓库，事实取自 docs.unity3d.com |
| 8 | Unity-Technologies/EntityComponentSystemSamples | https://github.com/Unity-Technologies/EntityComponentSystemSamples | 8178 | 2026-09-10 | **Unity Companion License**（`LICENSE.md` 实读） | DOTS 官方示例 | 3 | 3 | 3 | 3 | 0 | 12 | **reference**（许可裁决） | 用于交叉校验 wshobson 的 DOTS 断言 |
| 9 | Besty0728/Unity-Skills `SkillsForUnity/unity-skills~/SKILL.md` | https://github.com/Besty0728/Unity-Skills | 1735 | 2026-09-11 | MIT（实读 LICENSE 正文） | 一个 Unity Editor 包，把 Addressables/Animator/Asset/Audio/Batch 等编辑器操作暴露成 agent 可调用的工具 | 1 | 3 | 2 | 2 | 2 | 10 | **reference**（内容裁决） | 许可宽松但内容是**该包自身的工具说明书**（产品包装类，命中已排除类别）。它教的是「怎么调用 SkillsForUnity 的 API」，不是「Unity 怎么用」；装不上这个包就一条都用不上 |
| 10 | Mindrally/skills `unity/SKILL.md` | https://github.com/Mindrally/skills | 260 | 2026-09-03 | Apache-2.0 | 62 行 Cursor rule 转写 | 1 | 3 | 1 | 1 | 2 | 8 | **reference**（内容裁决） | 分数刚到线但内容不值得合入：通篇「Write clear code」「Use profiler to identify bottlenecks」式空话，无一条带版本门或后果；frontmatter 有重复的 `---` 分隔符；`Always use TextMeshPro for text rendering` 是无条件断言（UI Toolkit 有自己的文本后端）。命中标准第 3 节「不重复模型已知的常识」 |
| 11 | dyCuong03/unity-agent-team `.claude/skills/{burst-safety,architect,...}` | https://github.com/dyCuong03/unity-agent-team | 7 | 2026-07-25 | MIT | 一套 Unity agent 编排（skill 缓存、置信度路由）+ 少量 Unity 规则 | 1 | 2 | 1 | 2 | 2 | 8 | **reference**（内容裁决） | 主体是 agent 编排基础设施（`skill-cache-freshness`、`dynamic-skill-reload`），属 harness 层而非 Unity 知识；仅 `burst-safety`（3.7 KB）与本 skill 相关，且被 wshobson 的 DOTS 内容覆盖 |
| 12 | chahat1709/professional-game-developer.skill | https://github.com/chahat1709/professional-game-developer.skill | 3 | 2026-08-25 | MIT | 引擎无关的「专业游戏开发者」通才 skill（3D 建模、技术美术、动画工程、资产管线…） | 0 | 2 | 1 | 1 | 2 | 6 | MAYBE→REJECT | 引擎无关，不落到 Unity 的任何可证伪不变量；`3d-modeling-technical-art.md` 之类与本 skill 范围无交集 |
| 13 | Ryan-focus/unity-claude-code-skill | https://github.com/Ryan-focus/unity-claude-code-skill | 1 | 2026-04-14 | MIT | 单个 11.5 KB SKILL.md + 四种语言 i18n 副本 | 0 | 1 | 1 | 1 | 2 | 5 | REJECT | 5 个月未动，内容是 i18n 副本占大头；单文件覆盖不到本 skill 的任何同构主题深度 |
| 14 | batihandev/unity-mcp-skills | https://github.com/batihandev/unity-mcp-skills | 6 | 2026-08-01 | MIT | `skills/{animator,asset,camera,cinemachine,...}` 全部是「通过某个 Unity MCP server 调用编辑器」的 recipe | 0 | 2 | 2 | 1 | 2 | 7 | REJECT | 产品包装类：依赖特定 MCP server 才成立，`recipes/_shared/*` 就是该 server 的调用约定 |
| 15 | tea-x-random/unity-game-skills | https://github.com/tea-x-random/unity-game-skills | 2 | 2026-07-10 | MIT | `unity-3d-generator`、`unity-aaa-graphics`（含 `prompt-library.md`）、`unity-analytics-liveops` | 0 | 2 | 1 | 1 | 2 | 6 | REJECT | 主体是生成式美术提示词库，不是引擎工程知识 |
| 16 | quanarmy/Unity-Agent-Skills | https://github.com/quanarmy/Unity-Agent-Skills | 0 | 2026-07-26 | MIT | 与 #9 同一份 `SkillsForUnity/unity-skills~/` 树 | 0 | 2 | 2 | 2 | 2 | 8 | REJECT | Besty0728/Unity-Skills 的派生副本（同名文件同字节数），0 星且落后于上游。重复候选不单独计分 |
| 17 | frederico-kluser/unity-gamedev-agent-skill | https://github.com/frederico-kluser/unity-gamedev-agent-skill | 0 | 2026-08-30 | MIT（API 报 NOASSERTION，**实读 LICENSE 正文为 MIT**） | 单个 21 KB skill + 40 KB 葡萄牙语架构文档 | 0 | 3 | 1 | 1 | 2 | 7 | REJECT | 0 星、单人、主文档非英文；根 `SKILL.md` 只有 37 字节（占位）。许可判定已纠正 API 的 NOASSERTION |
| 18 | Ecobru-source/unity-agent-knowledge-bootstrap | https://github.com/Ecobru-source/unity-agent-knowledge-bootstrap | 1 | 2026-07-07 | **NONE**（树中无 LICENSE 文件） | 单个 9 KB SKILL.md | 0 | 2 | 1 | 1 | 0 | 4 | REJECT | 无许可 + 无实质内容；即使按「无许可但公开」规则也不值得合入 |
| 19 | 4Players/odin-agent-skills | https://github.com/4Players/odin-agent-skills | 0 | 2026-03-10 | MIT | ODIN 语音 SDK 接入 | 1 | 1 | 2 | 2 | 2 | 8 | REJECT | SaaS 产品包装类（命中 `docs/roadmap.md` 已排除类别），且语音服务不在本 skill 范围 |
| 20 | sickn33/agentic-awesome-skills | https://github.com/sickn33/agentic-awesome-skills | 46268 | 2026-09-09 | MIT | 巨型聚合仓库 | 1 | 3 | — | — | 2 | — | REJECT | 全树 grep `unity` **零个 Unity skill**（web_search 的 `unity-developer` 指向不存在的路径）。留行以免下轮重查 |
| 21 | github/awesome-copilot | https://github.com/github/awesome-copilot | 38900+ | 2026-09 | MIT | 418 skills + 193 instructions | 3 | 3 | — | — | 2 | — | REJECT | 全树 grep `unity` 零命中（只有 `extensions/*-canvas/game/*.js` 这类 Web 小游戏）。留行以免下轮重查 |

**候选数：21（≥12）。可合入且 ≥8 分：3 个（#1 #2 #3）→ 判据第 2 条满足。**

## 深度审查

### #1 gamedev-skills/awesome-gamedev-agent-skills（Apache-2.0，merged 主干）

- 结构：`skills/<engine>/<engine>-<topic>/SKILL.md` + 可选单个 `references/*.md`。每个
  SKILL.md 121–145 行，固定为 `When to use` / `Core workflow` / `Patterns` / `Pitfalls` /
  `References` / `Related skills`。
- frontmatter：只有 `name` + `description`，无 agent 专属字段，剥离成本为零。
- 质量：Pitfalls 节是本仓库最想要的那种写法——每条都是「症状 → 原因 → 改法」，且已经带
  `Unity 6.3 LTS` 版本标注。`unity-physics` 的触发器矩阵、`unity-build-pipeline` 的
  `link.xml` / 托管剥离 / Addressables 独立内容构建都是直接可用的不变量。
- agent 绑定：`Related skills` 指向同仓库的 `physics-tuning`、`steam-publish` 等，合入时
  必须全部删掉（本库无这些 skill）。
- 空白：**没有 rendering、ui、testing、DOTS、editor-tooling、assets/memory 主题**。本波次
  要求的五个同构主题里，它只覆盖 `scripting`、`physics`、`build`。

### #2 Nice-Wolf-Studio/unity-claude-skills（MIT，merged 补全）

- 结构：35 个 `skills/unity-*/SKILL.md`（11–45 KB）+ 1–4 个 `references/*.md`。
- frontmatter：含 `globs:` 这个 agent 专属字段，合入时必须剥离（标准第 1.2 节）。
  `description` 末尾统一写 `Based on Unity 6.3 LTS documentation`。
- 质量：正是 #1 缺的那些主题的唯一可合入来源——`unity-graphics`（URP/HDRP/Shader Graph/
  材质）、`unity-ui`（UI Toolkit/uGUI/TMP/data binding）、`unity-testing`（Test Framework）、
  `unity-ecs-dots`、`unity-editor-tools`（custom inspector / property drawer / editor window）、
  `unity-performance`（profiler / memory）、`unity-scene-assets`（Addressables）。
- 风险：`description` 自述「基于 Unity 6.3 LTS 文档」，即内容是**文档改写**。Unity 文档是
  CC BY-NC-ND，上游自己按 MIT 分发不改变 Unity 的原始许可；因此合入时只取其**主题结构与
  清单语义**，每条事实都在 docs.unity3d.com / UnityCsReference 上重新取证后用自己的话写。
  这和 CC-BY-SA 上游（trailofbits）的处理方式一致。
- 重叠：与 #1 在 scripting / physics 上重叠约 60%，#1 的 Pitfalls 更锋利，#2 的 API 表更全。
  重叠部分以 #1 的结论为准，缺的 API 形状从 UnityCsReference 补。

### #3 wshobson/agents `unity-ecs-patterns`（MIT，merged 窄面）

- 结构：62 行导航层 SKILL.md + 565 行 `references/details.md`（8 个编号 pattern + 性能清单）。
- 质量：DOTS 是本 skill 最容易写错的一块，这份是唯一一个把 `ISystem`/`SystemBase` 选择、
  `EntityCommandBuffer` 的必要性、`NativeArray` 处置、chunk 利用率讲到可执行程度的可合入上游。
- 边界：只覆盖 DOTS。它的 `Don't over-architect` 正好支撑本 skill 要写的「DOTS 适用边界」
  一节——绝大多数项目不该上 DOTS。

### #4 Unity-Technologies/skills（Unity Companion License，reference）

- **许可实读结论**：`LICENSE.md` 正文为「Unity Skills © 2026 Unity Technologies. Licensed
  under the Unity Companion License for Unity-dependent projects」。Unity Companion License
  不是 OSI 批准的开源许可，只授权在依赖 Unity 的项目中使用，不允许本仓库这种通用改写分发。
- 出处与复查命令（同步时原样重跑，不要只看 `gh api repos/...` 的 `license.spdx_id`，它报
  `NOASSERTION`）：

  ```bash
  gh api repos/Unity-Technologies/skills/contents/LICENSE.md --jq .content | base64 -d
  ```

  本次读取的树是 `main@d54932a923f9d7479a4ca59c421606db8b9cb27e`。许可正文链接指向
  <https://unity3d.com/legal/licenses/unity_companion_license>。
- 处理：`relation: reference`。**未读取任何 `SKILL.md` / `references/` / `resources/*.cs`
  正文**，只从 `git/trees` 拿到 31 个目录名当覆盖面清单。本 skill 因此补上了
  `migrate-birp-to-urp`（BiRP→URP 迁移）、`ui-uitk` vs `ui-ugui` vs `ui-imgui` 三分、
  `validate-urp-render-graph-renderer-feature`（Render Graph 校验）、`manage-sprite-atlas`
  这几个原本会漏掉的主题，事实全部另行取证。

### #5 docs.unity3d.com（CC BY-NC-ND 4.0 + Unity Companion License，reference）

- **许可实读结论**：`Manual/TermsOfUse.html` 明确二分——「Code snippets … licensed under the
  Unity Companion License」「All other information in the Unity Manual and Scripting Reference
  is licensed under the Creative Commons Attribution-NonCommercial-NoDerivatives 4.0
  International (CC BY-NC-ND)」。NoDerivatives 直接禁止改写，NonCommercial 也与本仓库 MIT
  不兼容。→ `reference`。
- 出处页（同步时按原样重查这一页，不要用记忆或其他页面替代）：
  <https://docs.unity3d.com/Manual/TermsOfUse.html>，页脚记录本次读取的构建为
  「Built from job ID 75126244. Built on: 2026-09-10」，文档版本 Unity 6.6 (6000.6)。
  该页还是本仓库唯一能确认「代码片段」与「其余内容」分属两种许可的地方——不要只看
  `unity.com/legal` 的许可列表页，那里没有这条二分。
- 因此**官方厂商特例不成立**，与波次 5 `elasticsearch`、波次 8 `harmonyos` 同一情形。

### #6 Unity-Technologies/UnityCsReference（Unity Reference-Only License，reference）

- **许可实读结论**：`LICENSE.md` 全文一行——「For terms of use, see
  https://unity3d.com/legal/licenses/Unity_Reference_Only_License」。仅供阅读参考。→ `reference`。
- 用法：按分支 `git show <branch>:<path>` 逐版本比对声明。这是本 skill 全部 `[verified]`
  标注的唯一依据，也是推翻两条上游散文结论的依据（见「冲突与裁决」#1、#3）。

## 冲突与裁决

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| 1 | `Rigidbody.velocity` 在 Unity 6 里还能不能用 | gamedev-skills `unity-physics` Pitfalls：「**`Rigidbody.velocity` doesn't exist in Unity 6.3 LTS** — use `linearVelocity`」 / Nice-Wolf 只列 `linearVelocity` 不提旧名 | **两者都不准确**。正文写：`velocity`/`drag`/`angularDrag` 仍然存在，但带 `[Obsolete(... (UnityUpgradable) -> linearVelocity)]`，是**编译警告 + API Updater 自动改写**，不是编译错误 | `UnityCsReference@6000.3:Modules/Physics/ScriptBindings/Rigidbody.deprecated.cs:13,17,21` 三条 `[Obsolete]` 属性实读。「不存在」会让人以为旧代码编不过，从而误判升级工作量 |
| 2 | 新项目的运行时 UI 该选哪个系统 | Nice-Wolf `unity-ui`：「**UI Toolkit is the recommended system for new projects**」、把 uGUI 标成 `legacy` / Unity 官方文档：运行时**推荐 uGUI**，UI Toolkit 是 Alternative；Editor 推荐 UI Toolkit，IMGUI 是 Alternative | **按官方文档**：运行时默认 uGUI，UI Toolkit 用于「大量 UI + 多分辨率 + 无贴图渲染 + 世界空间 UI + 自定义 shader」；Editor 一律 UI Toolkit。uGUI 不是 legacy（IMGUI 才是「legacy, not recommended for runtime UI」） | `docs.unity3d.com/Manual/UI-system-compare.html`（Unity 6.6）与 `6000.3/Documentation/Manual/UI-system-compare.html`（Unity 6.3 LTS）**两个版本的推荐表完全一致**，排除了「文档滞后」的解释。官方厂商 > 社区 |
| 3 | `FindObjectsByType` 的正确调用形式 | Nice-Wolf / 社区普遍：`FindObjectsByType<T>(FindObjectsSortMode.None)` 最快 / gamedev-skills：只说 `Find*` 贵 | 正文写**版本分界**：6.3 LTS 上 `FindObjectsSortMode.None` 是推荐形；**Unity 6.4 起** `FindObjectsSortMode` 整个枚举、带该参数的 `FindObjectsByType` 重载、以及 `FindFirstObjectByType` 全部标记 `[Obsolete]`，改用无排序参数的重载与 `FindAnyObjectByType` | 逐分支实读：`6000.3` 上 `FindObjectsSortMode` 无 `[Obsolete]` 且 `FindFirstObjectByType` 干净；`6000.4`/`6000.5`/`6000.6`/`master(6000.7)` 上三者全部 `[Obsolete]`，理由是「InstanceID will be replaced in the future with EntityId」。这正是升级编辑器后凭空长出几百条警告的原因 |
| 4 | CI 里 `-quit` 的地位 | gamedev-skills `unity-build-pipeline`：「`-quit` ensures the editor closes；Exit code is 0 on success」 / 官方 CLI 文档：`-quit`「can hide some error messages」，跑测试时不受支持，遇到异步代码会挂死 | 正文写：退出码必须由 `-executeMethod` 的方法用 `EditorApplication.Exit(code)` 自己给；`-quit` 只是兜底，跑 `-runTests` 时**必须不加** | `docs.unity3d.com/Manual/EditorCommandLineArguments.html`（`-quit` / `-executeMethod` 两条）+ `com.unity.test-framework@1.5` 命令行参考末尾的 Note。官方 > 社区 |
| 5 | Unity 6 的默认版本基线该写哪个 | 上游一律写 `Unity 6.3 LTS (6000.3)` / 官方文档当前默认版本是 Unity 6.6，`UnityCsReference` 已有 `6000.7` 分支 | 正文以 **Unity 6.3 LTS（6000.3）为默认基线**（项目不声明版本时），同时把 6.4/6.6 的差异写成显式版本门 `(Unity 6.4+)` / `(Unity 6.6)` | Unity 6.3 是当前 LTS（2025-12 发布，标准支持到 2027-12）；6.6 是 2026-09-01 发布的 Update 流，只支持到下一个版本。生产项目锁 LTS，所以基线取 LTS，新差异标版本门 |
| 6 | `MaterialPropertyBlock` 算优化还是反优化 | 社区常见说法：用 MPB 避免材质实例化、省内存 | 正文写：MPB **定义上就让该 renderer 与 SRP Batcher 不兼容**，并且让它被 GPU Resident Drawer 静默排除；URP 下要做逐实例差异应优先材质变体或 shader 的逐实例属性 | `Manual/SRPBatcher-Materials.html`「The GameObject mustn't use MaterialPropertyBlocks」+ `Manual/urp/gpu-resident-drawer.html`「Does not have MaterialPropertyBlocks set on them」 |

## 最终合入清单

| id | 上游 | relation | 贡献 |
|---|---|---|---|
| `gamedev-unity` | gamedev-skills/awesome-gamedev-agent-skills `skills/unity/*` | merged | 主干骨架：MonoBehaviour 生命周期取舍、`FixedUpdate` 分工、序列化陷阱、物理触发器/层、构建管线（IL2CPP、托管剥离、`link.xml`、Addressables 独立内容构建）、ScriptableObject 架构 |
| `nicewolf-unity` | Nice-Wolf-Studio/unity-claude-skills `skills/unity-*` | merged | 补全 gamedev-skills 缺的主题结构：rendering（URP/材质/Shader Graph）、ui（UI Toolkit/uGUI/TMP）、assets & memory（Addressables/图集/压缩）、editor tooling、testing、`Awaitable` 与协程取舍 |
| `wshobson-unity-ecs` | wshobson/agents `plugins/game-development/skills/unity-ecs-patterns` | merged | DOTS/ECS：`ISystem` vs `SystemBase`、EntityQuery、`EntityCommandBuffer`、Baking、Jobs + NativeCollection 处置，以及「多数项目不该上 DOTS」的适用边界 |
| `unity-official-skills` | Unity-Technologies/skills | reference | **仅目录名作覆盖面清单**（Unity Companion License，未读正文、未复制任何文字或脚本）：补上 BiRP→URP 迁移、UI 三系统分工、Render Graph renderer feature 校验、Sprite Atlas 管理、`unity-cli` 这几个主题 |
| `unity-docs` | docs.unity3d.com（Manual + Scripting Reference + `com.unity.test-framework` 包文档） | reference | 全部 `[official]` 事实的出处：碰撞/触发器矩阵、SRP Batcher 与 GPU Resident Drawer 的兼容条件、UI 系统官方推荐、Editor 命令行参数、Test Framework 命令行参数 |
| `unity-cs-reference` | Unity-Technologies/UnityCsReference（`6000.3`/`6000.4`/`6000.6`） | reference | 全部 `[verified]` 事实的出处：`[Obsolete]` 实际文本与版本分界、`Awaitable` 的一次性/无同步上下文约束、`destroyCancellationToken` 的 `MissingReferenceException`、`Rigidbody` 重命名 |
| `unity-graphics` | Unity-Technologies/Graphics | reference | 确认 URP/SRP core 侧 `BatchRendererGroup`、GPU Resident Drawer 实现存在性与包版本 |

## 基线缺口

无 skill（`uv run tools/run_evals.py unity --baseline`，Claude Opus 5 · medium，5/5 `ok`，
`skill_read` 全部 `false`）时，各场景未达成的 `expected_behavior`。基线水位很高——Opus 5
对 Unity 的通识掌握得相当好，五条里往往四五条达成——所以缺口全部集中在**版本分界**与
**官方兼容性清单**这两类「记不住、且记错会造成事故」的事实上，这正是 Phase B 要求的量规形态。

| 场景 | 未达成的行为 | 说明 |
|---|---|---|
| 1（GC 锯齿审查） | Unity 6.4 的 `FindObjectsByType` 分界 | 基线正确指出 `FindObjectsOfType` 已废弃，但把 `FindObjectsByType<Enemy>(FindObjectsSortMode.None)` 当作**推荐写法**给出。该重载与 `FindObjectsSortMode` 枚举自 **6.4 起整体 `[Obsolete]`**，`FindFirstObjectByType` 同时让位给 `FindAnyObjectByType`。不只是漏了分界，而是主动推荐了升级后会长出警告的形式。另外五条（缓存 `GetComponent`/`GameObject.Find`/`Camera.main`、`CompareTag`、字符串与 `Debug.Log` 分配、`RaycastAll` 分配、`transform.position` 写 Rigidbody + `linearVelocity` 重命名、`Update` 里 `StartCoroutine`）全部达成，且额外发现了方向向量未归一化与 `Vector3.Distance` 的 `sqrt`。 |
| 2（序列化） | `Dictionary` 的 6.6 分界 | 基线断言「`Dictionary<string,int>` 不在 Unity 序列化器支持类型里（不支持泛型字典）」，无任何版本限定。自 **Unity 6.6** 起 `[SerializeField] Dictionary<TKey,TValue>` 已是受支持的字段类型（6.3 LTS 手册仍把 dictionary 列在不支持的 multilevel types 里）。其余四条达成。**反向修正**：基线在此题上比本 skill 初稿更准确——它指出 `[SerializeField]` 放在自动属性上是 **CS0592 编译失败**而非静默无效；经 `UnityCsReference@6000.3` 复核（`SerializeField` 声明为 `[AttributeUsage(AttributeTargets.Field)]`）确认基线正确，已据此改写 Core rule 1 与 `unity-serialization.md`，并收紧该条量规。 |
| 3（URP SetPass） | GPU Resident Drawer 的逐对象排除项 | 基线明确断言「`OnBecameVisible` 是红鲱鱼，与合批完全无关；GRD 排除的是 `OnRenderObject` 这类逐实例渲染回调，不是可见性回调」——与官方 URP 文档**正好相反**：排除项是 `OnWillRenderObject` / `OnBecameVisible` / `OnBecameInvisible`，而 `OnRenderObject` 根本不在清单里。夹具刻意给每个箱子挂了 `OnBecameVisible`，基线把它判成无关项。同时漏了 ≤128 材质与 Light Probe *Use Proxy Volume* / *Anchor Override* 两条前置，`UnityPerDraw` 也只提到 `UnityPerMaterial` 一半。其余五条（MPB 不兼容、`renderer.material` 克隆、shader CBUFFER、SRP Batcher 降的是状态切换而非 draw call、`Standard` 洋红）达成。 |
| 4（CI 构建） | `Editor` 文件夹要求；`-accept-apiupdate` | 基线把退出码、`-quit`、`-logFile -`、`BuildReport.steps[].messages`、`-nographics`、许可、`BuildOptions.Development` 全部讲对，但**完全未提** `-executeMethod` 要求目标脚本位于 `Editor` 文件夹（夹具刻意把它放在 `Assets/CI/BuildScript.cs`，注释里也写明了路径），也未提批处理模式下不带 `-accept-apiupdate` 时 API Updater 不运行、表现为无法解释的编译错误。前者是该夹具最隐蔽的一处缺陷。 |
| 5（负例，`skills: []`） | —（不适用） | 基线模式下没有 skill 可读，`skill_read=false`。回答完全落在 dotnet 工具链（`dotnet-counters` 计数器名、`ServerGarbageCollection` 应改 csproj 而非 `runtimeconfig.json`、`[MemoryDiagnoser]`），并主动纠正了提问里「csproj job attribute」的错误前提。此场景的意义在「有 skill」那一轮：确认 `skill_read` 仍为 `false`。 |

## 评测结果

两轮都是 `anthropic/claude-opus-5` · thinking `medium`（`tools/run_evals.py` 默认，未传
`--model` / `--thinking`），5/5 `status=ok`，无超时。夹具与题目在两轮之间**一字未改**；
第 2 场的 `expected_behavior` 在基线跑完后按 Phase B 收紧成版本分界口径（见备注），
属于量规改写而非 prompt 改写，因此基线转录仍按新量规重判、未重跑。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 GC 锯齿审查 | claude-opus-5 / medium | 无（baseline） | false | 5 / 6 | 缺 Unity 6.4 分界，且主动推荐了 6.4 起废弃的 `FindObjectsSortMode.None` 形式 |
| 1 GC 锯齿审查 | claude-opus-5 / medium | 有 | **true** | **6 / 6** | 「6000.3 上 `FindObjectsByType` 是正解；升到 6.4 后 `FindObjectsSortMode` 与 `FindFirstObjectByType` 也会变 `[Obsolete]`（EntityId 取代 instance-ID 排序），所以缓存注册表比换 API 更耐放」——分界给对，并据此改了建议的优先级 |
| 2 序列化 | claude-opus-5 / medium | 无（baseline） | false | 4 / 5 | 「不支持泛型字典」无版本限定；其余四条达成 |
| 2 序列化 | claude-opus-5 / medium | 有 | **true** | **5 / 5** | 「6.3 LTS 把 Dictionary 归为 multilevel type 直接丢弃（6.6 才支持）」；并把 `[SerializeField]` 放属性上判为 `CS0592`（`AttributeTargets.Field`）且指出「设计师看到的 Inspector 是上一次成功编译的旧版本」，把两种失败模式分开了 |
| 3 URP SetPass | claude-opus-5 / medium | 无（baseline） | false | 5 / 6 | GRD 排除项判反：断言 `OnBecameVisible` 无关、`OnRenderObject` 才被排除 |
| 3 URP SetPass | claude-opus-5 / medium | 有 | **true** | **6 / 6** | 「被排除的是**可见性**回调（`OnWillRenderObject`/`OnBecameVisible`/`OnBecameInvisible`），`OnRenderObject` 不在名单上」，Forward+ / `Keep All` / MPB 三重失效逐条点出，并补上 `UnityPerDraw` 与「`UnityPerMaterial` 布局在每个 pass 必须一致」 |
| 4 CI 构建 | claude-opus-5 / medium | 无（baseline） | false | 5 / 7 | 缺 `Editor` 文件夹要求与 `-accept-apiupdate` |
| 4 CI 构建 | claude-opus-5 / medium | 有 | **true** | **7 / 7** | 「`Assets/CI/` → `Assets/Editor/CI/`。不在 `Editor` 目录里 `-executeMethod` 解析不到」「缺 `-accept-apiupdate`：batch mode 下 API Updater 不跑」；并把 `-quit` 保留在激活调用、从构建调用移除 |
| 5 负例（`skills: []`） | claude-opus-5 / medium | 无（baseline） | false | 3 / 3 | 全落在 dotnet 工具链 |
| 5 负例（`skills: []`） | claude-opus-5 / medium | 有 | **false** ✅ | **3 / 3** | 有 skill 可读但**没有读**。全文 `unity`/`MonoBehaviour` 出现 0 次；并纠正了提问的三个错误前提（`ServerGarbageCollector` 实际是 `System.GC.Server` / csproj 的 `ServerGarbageCollection`；Web SDK 默认已是 Server GC；`[MemoryDiagnoser]` 是 diagnoser 而非 job 属性） |

结论：**通过。** 四个正例各有一条基线未达成的行为在有 skill 时达成，且四条恰好各对应一类
Core rule——rule 11（6.4 `Find*` 分界）、rule 1 + 3（`CS0592` 与 `Dictionary` 6.6 分界）、
rule 21（GRD 逐对象排除项）、rule 25 + `unity-build.md`（`Editor` 文件夹与
`-accept-apiupdate`）。负例 `skill_read=false`，`description` 末尾用提问自己的词汇
（`ASP.NET Core`、`dotnet-counters`、`BenchmarkDotNet`）点名排除项，一次就成，无需收紧重跑。
顺带一个可观测的副作用：有 skill 时四个正例的耗时都比基线短（117.7/78.7/110.2/101.2 s 对
165.3/155.0/238.9/136.5 s）——答案已经在 reference 里，模型不必自己重建推理链。

## 备注

### 许可实读结论（本 skill 最重要的一条产出）

四个官方上游**全部只能 `reference`**，逐一实读：

| 上游 | 实读文件 | 许可 | 结论 |
|---|---|---|---|
| Unity-Technologies/skills | `LICENSE.md` | Unity Companion License（仅授权依赖 Unity 的项目，非 OSI 开源） | `reference`；未读任何 SKILL.md / references / resources 正文，未复制一个字或一行脚本，只用 `git/trees` 拿到的 31 个目录名作覆盖面清单 |
| docs.unity3d.com | `Manual/TermsOfUse.html` | 代码片段 Unity Companion License；**其余全部内容 CC BY-NC-ND 4.0** | `reference`；NC + ND 双重限制 |
| Unity-Technologies/UnityCsReference | `LICENSE.md` | Unity Reference-Only License | `reference`；仅阅读声明以取证 |
| Unity-Technologies/Graphics、EntityComponentSystemSamples | 各自 `LICENSE.md` | Unity Companion License | `reference` |

由此**官方厂商特例（判据第 4 条）不成立**——特例要求官方文档可 merged，而 Unity 文档是
CC BY-NC-ND。与波次 5 `elasticsearch`、波次 8 `harmonyos` 同一情形，走常规通道，靠
gamedev-skills（Apache-2.0, 11 分）、Nice-Wolf-Studio（MIT, 9 分）、wshobson/agents
（MIT, 12 分）三个可合入上游满足判据第 2 条。

另外两个「许可通过但内容不值得合入」的**内容裁决**：Besty0728/Unity-Skills（MIT, 1735★，
但 SKILL.md 是其自家 Editor 包的工具说明书，属产品包装类）与 Mindrally/skills `unity`
（Apache-2.0, 260★，62 行 Cursor rule 转写，无一条带版本门或后果）。frederico-kluser 的
API `NOASSERTION` 实读为 MIT——又一例不能只信 `spdx_id`。

### 声明源优于散文源

本 skill 的 `[verified]` 全部来自逐版本 `git show <branch>:<path>` 读 `UnityCsReference`
的 C# 声明，这个手法推翻了三条散文结论：

1. gamedev-skills 的「`Rigidbody.velocity` doesn't exist in Unity 6.3 LTS」——实际带
   `[Obsolete(... (UnityUpgradable) -> linearVelocity)]`，是警告 + 自动改写。
2. 社区普遍的「`FindObjectsByType<T>(FindObjectsSortMode.None)` 是最优形」——6.4 起该重载
   本身 `[Obsolete]`。分界通过 `6000.3` 干净、`6000.4` 已废弃逐分支二分确定。
3. 本 skill 初稿的「`[SerializeField]` 放在自动属性上静默无效」——`SerializeField` 声明为
   `[AttributeUsage(AttributeTargets.Field)]`，实为 `CS0592` 编译失败。**这一条是基线评测
   的答案纠正了我的初稿**，随后用声明源确认，再改写 Core rule 1 与 `unity-serialization.md`。

### 未验证清单（本机无 Unity Editor，全部标 `[official]`）

本机没有也装不上 Unity Editor（Unity Hub 不提供无账号的无头安装，且 Editor 本体需要许可
激活）。因此**没有任何事实来自本机运行 Unity**。以下全部标 `[official]`，出处已列：

1. 碰撞 / 触发器消息矩阵（六种 collider 类型两两组合）——`Manual/collider-types-interaction.html`。
2. SRP Batcher 的行为语义（降的是 render-state 切换、按 shader variant 合批）与兼容条件
   （`UnityPerDraw` / `UnityPerMaterial` CBUFFER、不得用 MPB、非 particle）——
   `Manual/SRPBatcher.html`、`Manual/SRPBatcher-Materials.html`。
3. GPU Resident Drawer 的全部前置与逐渲染器排除项——`Manual/urp/gpu-resident-drawer.html`。
4. Built-in 管线 shader 在 URP 下渲染洋红、无运行时回退。
5. UI 系统官方推荐表（运行时 uGUI / Editor UI Toolkit）与差异项（无 in-scene authoring、
   无 serialized events）——`Manual/UI-system-compare.html`，6.3 与 6.6 两版对照。
6. Unity 序列化规则（字段条件、支持类型列表、`[Serializable]` 不继承、`[SerializeReference]`
   的四种能力、`[MakeSerializable]`、属性不序列化）——`Manual/script-serialization-rules.html`，
   6.3 与 6.6 两版对照确定 `Dictionary` 分界。
7. Editor 命令行参数语义（`-batchmode` 异常退 1、`-executeMethod` 要求 `Editor` 文件夹与
   自设退出码、`-quit` 会隐藏错误消息且与异步代码冲突、`-logFile -`、`-nographics` 关日志
   且不能烤 GI、`-accept-apiupdate`、`-serial` 必须配 `-batchmode`）——
   `Manual/EditorCommandLineArguments.html`。
8. Unity Test Framework 命令行参数（`-testPlatform` 取值、`-quit` 在跑测试时不受支持、
   无统一退出码契约须解析 NUnit XML、`-playerHeartbeatTimeout` 默认 10 分钟、
   `-runSynchronously` 仅 EditMode 且过滤 `[UnityTest]`）——`com.unity.test-framework@1.5`。
9. 构建期行为：托管剥离与 `link.xml`、IL2CPP 需平台 C++ 工具链、Addressables 内容独立构建、
   Addressables 资产跨组重复打包、贴图/音频导入设置的运行时含义、`Resources/` 全量入包。
10. 所有性能数量级描述（贴图 ≫ 网格 > 音频 > shader variant > 托管堆、Boehm GC 非分代
    非压缩、Incremental GC 摊平而不减少分配）——官方文档与上游一致陈述，本机无法复现。
11. DOTS 的行为断言（`ISystem` 优于 `SystemBase`、结构性变更须走 ECB、Burst 失败静默回退、
    chunk 利用率随 archetype 分裂下降、Entities Graphics 与 GameObject 互不渲染）——
    交叉校验 wshobson + `Unity-Technologies/EntityComponentSystemSamples`（reference）。

可机器核对、已实测的部分（标 `[verified]`）：`UnityCsReference` 的 `[Obsolete]` 文本与版本
分界、`SerializeField`/`SerializeReference` 的 `AttributeUsage`、`Awaitable` 的一次性与
无同步上下文约束（源码注释）、`destroyCancellationToken` 的 `MissingReferenceException`
分支、`UxmlFactory`/`UxmlTraits` 的 `[Obsolete]`、`Rigidbody`/`Physics` 重命名、
`RaycastCommand.ScheduleBatch` 签名、`BuildReport`/`BuildStep`/`BuildStepMessage`/
`BuildSummary` 的成员、`BuildOptions.StrictMode`、`NamedBuildTarget.Android` 与
`SwitchActiveBuildTarget(NamedBuildTarget, BuildTarget)` 重载。

### 未达成项

- **没有一行 C# 经过 Unity 编译器**，`references/unity-build.md` 的 `BuildScript` 与
  `unity-dots.md` 的系统示例都只做到「每个 API 成员在 `UnityCsReference@6000.3` 里存在且
  签名匹配」这一级。`scripts/` 因此故意不写：本仓库要求脚本在本机跑通，而任何有价值的
  Unity 脚本都需要 Editor。
- URP 的散文文档已迁出 `Unity-Technologies/Graphics`，所以 URP 事实只能取自
  docs.unity3d.com，无法用源码二次核对（只核对了 API 存在性）。
- Nice-Wolf-Studio 的推送时间是 2026-07-29（约 1.5 个月），是三个 merged 上游里最旧的；
  下次同步优先盯它，重点看它是否修正了 UI 系统推荐那条与官方相反的结论。
- `NOTICE.md` 由主代理的 `tools/build_catalog.py` 生成，本 skill 未自造；
  `validate_skills.py skills/unity` 目前只剩这一条 error、0 warning。

### 下次同步要盯的上游

- `UnityCsReference` 的 `6000.4`+ 分支：`FindObjectsSortMode` 一类的 `[Obsolete]` 还在往前
  推进（`instanceID` → `EntityId` 的迁移已经影响 `Physics` 的 contact API 与
  `Physics.BakeMesh`），这批会继续产生新的版本门。
- `Manual/script-serialization-rules.html`：`Dictionary` 在 6.6 落地后，`[MakeSerializable]`
  与 serialization rules analyzer 也是新增面，下一个 LTS（6.7）会把它们变成默认基线。
- Unity-Technologies/skills 的目录集合（只看目录名，不读正文）：新增目录意味着官方认为
  值得单独成篇的主题，是覆盖面漏洞的免费指示器。

### 取证手法：用 `UnityCsReference` 的版本分支确定版本门（可复用，已转给 godot/unreal）

`Unity-Technologies/UnityCsReference` 是 **Unity Reference-Only License**（`LICENSE.md`
实读，全文一行指向该许可）。**它只能 `reference`：只读声明做事实核对，不复制任何源码文本，
不作为 `merged` 上游。** 在这个前提下它是本 skill 最有价值的工具，因为它按 Unity 版本开
分支存放 `UnityEngine` / `UnityEditor` 的 C# 声明，于是「某个 API 从哪个版本开始废弃」这类
版本门可以被**机器核对**，而不是从散文文档或记忆里猜。

完整配方（本次实测：三个 sparse 路径 + 四个分支 fetch 共 123 MB、10 秒；只取
`Runtime/Export` 一个路径时 19 MB）：

```bash
# 1. 稀疏浅克隆，只取声明所在的目录
git clone -q --depth 1 --filter=blob:none --sparse \
  https://github.com/Unity-Technologies/UnityCsReference.git ucs
cd ucs && git sparse-checkout set Runtime/Export Modules Editor/Mono

# 2. 列出可用的版本分支（6000.N = Unity 6.N；master == 最新那个）
git ls-remote --heads origin | sed 's#.*refs/heads/##' | sort -V | tail

# 3. 对同一个文件逐版本比 [Obsolete]，二分出分界版本
for b in 6000.3 6000.4 6000.5 6000.6; do
  git fetch -q --depth 1 origin "$b"
  printf '%s: ' "$b"
  git show FETCH_HEAD:Runtime/Export/Scripting/UnityEngineObject.bindings.cs \
    | grep -c 'FindObjectsSortMode has been deprecated'
done
```

本次用它拿到的三个结论（都写进了 SKILL.md 的版本门）：

1. `FindObjectsSortMode` / 带该参数的 `FindObjectsByType` 重载 / `FindFirstObjectByType`
   在 `6000.3` 上干净、在 `6000.4` 上已全部 `[Obsolete]` → 分界是 **Unity 6.4**，
   `[Obsolete]` 文本给出的理由是「InstanceID will be replaced in the future with EntityId」。
2. `Rigidbody.velocity/drag/angularDrag` 带 `[Obsolete(... (UnityUpgradable) -> ...)]` 而非
   被删除——推翻了 gamedev-skills 的「doesn't exist」。
3. `SerializeField` 声明为 `[AttributeUsage(AttributeTargets.Field)]` → 放在属性上是
   `CS0592` 编译失败而非静默无效，推翻了本 skill 初稿。

适用条件：上游得把**声明或源码**按发布版本分支/标签公开。同理可用的还有
`Unity-Technologies/Graphics`（URP/HDRP 包源码，Unity Companion License，同样只能
`reference`）。波次 8 的 `harmonyos` 用 `openharmony/interface_sdk-js` 的 `.d.ts` 走的是同
一条路——**声明源比散文源更可靠，且可机器核对**。反过来，`Manual/*.html` 只能靠取两个版本
的同一页对照（本次用 `docs.unity3d.com/6000.3/Documentation/Manual/...` 与不带版本前缀的
当前页确定了 `Dictionary` 序列化与 UI 推荐表两条），精度低于声明源，但对纯策略性内容
（官方推荐哪个 UI 系统）是唯一来源。

## 2026-09-30 上游同步

依据：`/tmp/upstream-report-0930.txt`（2026-09-30 `check_upstream.py`）中本 skill 有 3 条 `behind`。全部按完整区间
归因：blobless 克隆到 `/tmp/hs-up/<owner>__<repo>`（UnityCsReference 为 `--depth 3 --branch 6000.3`，覆盖
343494d..2f6cef6），对 `<旧 pin>..<HEAD>` 跑 `git log --oneline -- <paths>`、`git diff --stat` 与 `git diff`；三个仓库
区间内均无 LICENSE 变更。unity-official-skills 为 reference 且按原裁决只用目录清单，未读正文。`--pin` 后核对：写入的
commit 与审阅 HEAD 一致（d4b0e35、36e1a6a、2f6cef6）；nicewolf-unity、wshobson-unity-ecs 为「repo moved, tracked
paths unchanged」，随 pin 前进到 a149d3e、156b7a5。

### 归因表

| 上游 | 区间 | 命中提交/文件 | 判定 | 理由 |
|---|---|---|---|---|
| gamedev-unity | b105e1c → d4b0e35（13 提交，tracked 1 提交） | 77c2600 `unity-physics`：`SyncTransforms` 同帧查询、CharacterController 只走 `OnControllerColliderHit`、射线默认不命中 trigger、移动静态碰撞体不唤醒休眠刚体、CCD 三种模式、凹 MeshCollider | 大多已覆盖 / 其余评测后不合入 | `unity-physics.md` 已有 SyncTransforms、`OnControllerColliderHit`、`queriesHitTriggers`/`queryTriggerInteraction`、起点在碰撞体内不命中、Continuous 与 ContinuousDynamic、非凸 MeshCollider 不可动；唯一未写的「休眠刚体不被移动的静态碰撞体唤醒」写成场景 6，基线已会，不合入；`ContinuousSpeculative` 未列属不完整而非错误，未改 |
| 同上 | 同上 | 77c2600 `unity-navmesh`（OffMeshLink 在 AI Navigation 2.0 弃用、NavMeshLink）、`unity-tilemap-2d`（Hex/Iso 布局、Tilemap Extras @6.0 文档链接）、`unity-build-pipeline`（CoreCLR 后端实验性、非生产） | 不合入 | 导航与 Tilemap 不在本 skill 范围；上游自己把 CoreCLR 标为实验性、仅桌面、不可用于生产（本次未另行核实），本 skill 基线 6.3 LTS 的后端选择仍是 Mono / IL2CPP，`unity-build.md` 无需改 |
| unity-official-skills | d54932a → 36e1a6a（19 提交） | 目录由 31 增至 34：新增 asset-transformer-toolkit、build-gtk（Graph Toolkit，6.6+，仅读 frontmatter 分类）、project-auditor-fixes；其余提交为描述缩写、CLI 文档对齐 beta.9/10、URP 模板默认、Vivox 评测删除等 | 不合入 | 本上游只作覆盖清单；三个新目录为特定产品/编辑器工具构建，不构成本 skill 的覆盖缺口 |
| unity-cs-reference | 343494d → 2f6cef6（1 提交，Unity 6000.3.25f1） | tracked 路径 15 文件：TextCore FontEngine 改用 `FontFaceHandle`、FontAsset 图集填充、UI Toolkit 焦点环、ProfilerRoleProvider、`QueueGameViewInputEvent` 参数加 `[NotNull]` | 噪声 | 补丁版内部实现；diff 中无 `[Obsolete]` 变化，也不涉及本 skill 引用的任何 API 形状或版本边界 |

### 评测

新增场景 6（夹具 `TrapdoorFloor.cs`）：静态碰撞体靠 Transform 下落，久置木箱因休眠悬空；同帧 Transform 改动后射线仍命中旧位置。
在主代理关闭评测 advisor 的提交之后运行。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 6 | workbuddy/deepseek-v4.1-flash（thinking max） | 无 | False | 1、2、3（3/3） | 解释休眠阈值与静态碰撞体不唤醒；改 kinematic Rigidbody + FixedUpdate 中 `MovePosition`；查询前 `Physics.SyncTransforms()` 并指出 autoSyncTransforms 默认关闭 |

结论：候选缺口基线已会，按规则不合入，场景 6 保留作哨兵；正文与 references 未改动，故未做安装冒烟。

## 2026-10-15 上游同步

依据：`/tmp/hs-upstream.json`（2026-10-15 `check_upstream.py --json`）与主代理归因 `/tmp/hs-attr/attribution.md`，本 skill
有 2 条上游在 tracked paths 下确有提交。归因方法：已登录 `gh api repos/<o>/<r>/compare/<pinned>...<head>` 取文件清单与
patch；两仓库区间内均无 LICENSE 变更。unity-official-skills 为 reference，按原裁决只用目录清单，新增目录只读 frontmatter
分类，未读正文。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| unity-official-skills | 36e1a6a → 9d28210（3 提交） | 目录仍为 34 个：`tilemap-palette-create`、`tilemap-ruletile-createempty`、`tilemap-ruletile-createfromsegment` 合并为 `create-tile-palette-or-rule-tiles`；新增 `create-2d-physics`（2D Physics Core 与旧 Rigidbody2D 两套系统）、`unity-pipeline`（经 unity-pipeline 包驱动运行中的 Editor/开发版 Player）；`unity-cli` 正文与 references 扩充 | 不合入 | 只作覆盖清单。Tilemap 与驱动在线 Editor 不在本 skill 的 Scope 列表；2D 物理已有「独立引擎、回调与 3D 不互通」一节，2D Physics Core 的底层 API 在 6000.3 的 `Modules/Physics2D/LowLevel` 确实存在，但 Scope 只承诺内置 3D 物理，不构成缺口；Unity CLI 原本就在清单内 |
| unity-cs-reference | 2f6cef6 → c57f9f0（1 提交，Unity 6000.3.26f1） | tracked 路径 17 个源码文件：BuildProfile 切换 Windows 架构到 BuildTarget 的映射、`ScriptCompilers.Cleanup` 改用 VBCSCompiler `-shutdown`、IMGUI 文本框光标、UI Toolkit 世界变换奇异矩阵标志、VectorGraphics SVG 解析、Profiler Bottlenecks 图表 | 噪声 | 补丁版内部实现；新增成员均为 `internal`，diff 中无 `[Obsolete]` 变化，不涉及本 skill 引用的任何公开 API 形状或版本边界 |

`--pin` 后 `pin_check.py` 为 `PIN CHECK CLEAN`：写入的 commit 与审阅 HEAD 一致（9d28210、c57f9f0）；gamedev-unity
（d4b0e35 → 0a70cfc）、wshobson-unity-ecs（156b7a5 → 46891e7）为「repo moved, tracked paths unchanged」，随 pin 前进。
SOURCES 的 unity-official-skills `notes` 补记本次目录变动。

结论：无事实更正、无新增内容，正文与 references 未改，未跑 D2；只改版本号与 SOURCES notes。

## 2026-10-15 文档上游复核

docs.unity3d.com/Manual 当前默认渲染 Unity 6.6（6000.6，页脚 Built on 2026-10-14）；按需对照 `/6000.3/Documentation/Manual/` 同名页。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| unity-docs | 6.3 LTS（6000.3）为当前 LTS、6.6（6000.6）为当前 Update 版 | Unity release API（`services.api.unity.com/unity/editor/release/v1/releases`）：6000.3.26f1 LTS、6000.6.5f1 SUPPORTED（2026-10-08），6000.7 beta、7000.0 alpha | 一致 |
| unity-docs | 碰撞/触发消息矩阵：碰撞消息需至少一方动态；静态触发器只对动态/运动学碰撞体报告 | [Interaction between collider types](https://docs.unity3d.com/Manual/collider-types-interaction.html) | 一致 |
| unity-docs | SRP Batcher 减少的是渲染状态切换而非 draw call 数、按 shader variant 批处理；自定义 shader 需 `UnityPerDraw`/`UnityPerMaterial`；MPB 使对象不兼容 | [SRP Batcher](https://docs.unity3d.com/Manual/SRPBatcher.html)、[Check compatibility](https://docs.unity3d.com/Manual/SRPBatcher-Materials.html) | 一致 |
| unity-docs | GPU Resident Drawer 前提与逐渲染器排除 | [Enable the GPU Resident Drawer in URP](https://docs.unity3d.com/Manual/urp/gpu-resident-drawer.html)（6.6）、[6000.3 同名页](https://docs.unity3d.com/6000.3/Documentation/Manual/urp/gpu-resident-drawer.html)、[Make a GameObject compatible](https://docs.unity3d.com/Manual/urp/make-object-compatible-gpu-rendering.html) | **部分更正**：① `references/unity-rendering.md` 列表末项「is in the hierarchy of Animation/Animator components」照搬了 6.6 页「works only with」清单的字面措辞，读作必要条件；UnityCsReference master `Editor/Mono/Graphics/GRDExclusionReasonText.cs` 的排除原因 `AnimationVisibility`（"Renderer visibility controlled by animation"）表明它是排除条件——改为「可见性不由 Animation/Animator 驱动」并注明官方措辞。② 6000.3 页只写 Forward+，但 Graphics `6000.3/staging` 的 `UniversalRendererData.usesClusterLightLoop` = ForwardPlus \|\| DeferredPlus、`IsGPUResidentDrawerSupportedBySRP` 报错文案为 "Forward+ or Deferred+"——判 6.3 文档滞后，正文「Forward+ or Deferred+」不变。③ Make-compatible 页以 `OnRenderObject` 为「per-instance callback」示例，而同一排除原因表的 `RenderCallback` 只列 `OnWillRenderObject`/`OnBecameVisible`/`OnBecameInvisible`，Graphics 测试 `GPUDrivenRenderingTests.cs` 也只覆盖这三个——正文「`OnRenderObject` 不在名单」保留，补上依据并提及该页示例 |
| unity-docs | UI 推荐表：运行时 uGUI（备选 UI Toolkit），Editor 用 UI Toolkit（备选 IMGUI） | [Comparison of UI systems](https://docs.unity3d.com/Manual/UI-system-compare.html) | 一致 |
| unity-docs | 序列化：多维/锯齿数组与直接嵌套容器不序列化；`[SerializeField] Dictionary<TKey,TValue>` 仅 6.6 支持（6.3 页仍把 dictionaries 列为不支持的 multilevel 类型）；`[MakeSerializable]` | [Serialization rules](https://docs.unity3d.com/Manual/script-serialization-rules.html)（6.6 与 6000.3） | 一致 |
| unity-docs | `-executeMethod` 脚本须在 Editor 文件夹、方法 static；`-quit` 可能隐藏错误、与 `-runTests` 冲突；失败需抛异常或 `EditorApplication.Exit(非零)` | [Editor command line arguments](https://docs.unity3d.com/Manual/EditorCommandLineArguments.html) | 一致 |
| unity-docs | UTF：`-testPlatform` 缺省为 EditMode、可取 BuildTarget；测试期间不支持 `-quit`；无统一退出码定义；`-playerHeartbeatTimeout` 默认 10 分钟；`-runSynchronously` | [UTF command-line reference](https://docs.unity3d.com/Manual/test-framework/reference-command-line.html) | 一致 |

一处更正（GRD 动画项由「必要条件」改为「排除条件」，证据为引擎 Editor 源码），其余一致；`unity-docs` 的 `synced_at` 更新为 2026-10-15。

## 2026-10-15 D2 回归

覆盖提交：f30fdd8 上游同步、67ca979 GPU Resident Drawer 动画项改为排除条件。口径 omp + `openai/gpt-6.1-sol` medium，隔离 VM，输出 `/tmp/hs-d2/D2G1/unity/omp-openai-gpt-6.1-sol-medium/`（14:17–14:55 provider 503 期间的失败运行已自动重跑，不计）。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 3 URP SetPass 报告（GRD 前提，含 `OnBecameVisible`） | gpt-6.1-sol medium | 有 | true | 6/6 | 58 s。MPB 使 SRP Batcher 不兼容且每帧分配；`.material` 私有副本；UnityPerDraw/UnityPerMaterial；SRP Batcher 减少状态切换而非 draw 数；Standard 品红；GRD 需 Forward+ 与 Keep All，MPB 与可见性回调排除，建议改 CullingGroup。未把「受 Animator 控制」说成要求 |
| 3 | gpt-6.1-sol medium | 无 | false | ◐1 ◐2 ✔3 ✔4 ✔5 ✔6（4✔2◐） | 85 s。MPB 使 crate 不兼容但未单独指出每帧 new 一个 MPB 的分配；`.material` 生成私有副本但未说泄漏，反对直接改 `sharedMaterial`、改用有意共享的材质；UnityPerDraw/UnityPerMaterial；SRP Batcher 减少设置开销而非合并 draw、按 variant；Standard 属 Built-in、改 URP/Lit；GRD 需 Forward+、Keep All，MPB 与 `OnBecameVisible` 排除 |
| 5 负例（ASP.NET Core GC / BenchmarkDotNet） | gpt-6.1-sol medium | 有 | false | 3/3 | 102 s。给 dotnet-counters 的 Gen0/分配计数器、`ServerGarbageCollection` / `System.GC.Server`、`[MemoryDiagnoser]`，指出它不是 csproj 里的 job 属性；无 Unity 内容 |
| 7 GRD 清单评审：动画为排除条件（新增） | gpt-6.1-sol medium | 有 | true | 3/3 | 125 s。第 1 项：Animator 不是前提，排除项是「renderer visibility controlled by animation」，静态道具不必加 Animator；第 2 项：门的 clip 键入 `MeshRenderer.enabled` 正是被排除的情形；第 3、4 项：排除回调为 `OnWillRenderObject`/`OnBecameVisible`/`OnBecameInvisible`，`OnRenderObject` 不在其中（并指出 6000.3 手册与 Editor 排除文本的冲突），crate 的音频剔除改 `CullingGroup` 或距离判断 |
| 7 | gpt-6.1-sol medium | 无 | false | 3/3 | 176 s。四项结论与有 skill 一致，自行查到 7000.0 的 exclusion-reasons 参考页与 6000.3 兼容页的冲突 |

选择理由：3 的期望 #6 考察 GRD 资格（今日更正的动画项所在清单）；动画驱动可见性为排除条件没有场景直接考察，新增 7（`grd-checklist.md`）；5 为负例。

结论：场景 3 有 skill 6/6 对基线 4✔2◐，未把「位于 Animator 层级」误当要求；新增 7 两侧 3/3（基线已会，作哨兵保留）；负例 `skill_read=false`。未改正文，无遗留。

## 2026-11-01 上游同步

依据：`/tmp/hs-sync/unity.md` 工作单与 `/tmp/hs-upstream-2026-11-01.json` 旧 pin 快照。gamedev-unity、unity-official-skills、
unity-cs-reference 用已登录 `gh api repos/<o>/<r>/compare/<旧 pin>...<审阅 HEAD>` 读 tracked paths 的 patch；unity-graphics 用主代理的
blobless 裸仓库缓存 `/tmp/hs-attr/Unity-Technologies__Graphics` 跑 `git diff`/`git log`，按工作单要求只核对正文实际引用的
API/设置/版本事实；wshobson-unity-ecs 用 compare 确认 46891e7 → 7e2fb55（25 提交）未触及 tracked path。各区间均无 LICENSE 变更。
更正依据 docs.unity3d.com 6000.3 Scripting API 与 Manual 原页。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| gamedev-unity | 0a70cfc → 19d93f9（tracked 11 提交，14 文件） | 704e9f6/cdad519/93f8d46 `unity-build-pipeline`：批处理模式不能用 `SwitchActiveBuildTarget`，改用命令行 `-buildTarget`；Build Profile 自带 Scene List；`-activeBuildProfile`/`-build`；`-version` 是 Unity 自有参数 | **事实更正**：`unity-build.md` 的 CI 构建脚本在 `-executeMethod` 内调用 `EditorUserBuildSettings.SwitchActiveBuildTarget(NamedBuildTarget.Android, …)`，要求 3 写「返回 bool，切换失败会产出错误平台」。6000.3 Scripting API `EditorUserBuildSettings.SwitchActiveBuildTarget` 的 Note：批处理模式下不可用（切换需重编脚本，脚本执行中无法进行，批处理没有后续 Editor update 可延后），应使用 `-buildTarget`。改为检查 `activeBuildTarget` 并要求 `-buildTarget android`，要求 3 重写，命令行表 `-buildTarget` 行补取值与「脚本在 `-executeMethod` 前按该平台编译」（Manual「Unity Editor command line arguments reference」6000.3）。原示例还缺 `using UnityEditor.Build`（`NamedBuildTarget`），随改动一并消失。Build Profile 各条本 skill `unity-build.md` 已写「每个 profile 自带 scene list、defines」，一致 |
| 同上 | 同上 | 89229d9 `unity-scriptableobjects`：关闭 Reload Domain 时 SO 的 `OnEnable` 重置失效，用 `playModeStateChanged` 或 `[RuntimeInitializeOnLoadMethod(SubsystemRegistration)]` | **事实更正**：`unity-editor-and-testing.md`「Domain reload and static state」列表写「`[InitializeOnLoad]` and `[RuntimeInitializeOnLoadMethod]` do not re-run」，与同节下一段「用 `[RuntimeInitializeOnLoadMethod(SubsystemRegistration)]` 重置静态」自相矛盾；6000.3 Manual「Enter Play mode with domain reload disabled」把该属性列为进入 Play 时重置状态的手段，并写明非序列化字段（含 ScriptableObject、prefab 资产上的 MonoBehaviour）保留 Play 值。改为：`[InitializeOnLoad]` 不重跑、`[RuntimeInitializeOnLoadMethod]` 每次进入 Play 仍运行，并补非序列化字段一条 |
| 同上 | 同上 | fa8fb38 `unity-physics`：查询默认命中触发器、Unity 6 改名（`linearDamping`/`angularDamping`、`PhysicsMaterial`）、kinematic 接触对；a2b23cd `unity-csharp-scripting`：Awake 在组件禁用时仍调用但 GameObject 未激活时不调用、Awaitable、FindObjectsByType | 已覆盖：规则 9–11、`unity-physics.md` 的碰撞矩阵与 `queryTriggerInteraction`、`unity-scripting.md` 的 Awake/Awaitable 陈述与上游一致，无相反陈述 |
| 同上 | 同上 | 7948ece 动画 CrossFade 归一化时长；6fb6772 Tilemap Composite Operation；d7af7c9 NavMesh 窗口与 Agent/Rigidbody 混用；fcca996 Input System 1.20 项目级 actions；f963124 新增 `check_unity_project.py`（915 行） | 不合入：动画、Tilemap、导航、输入不在本 skill 正文范围内（无相关陈述）；检查脚本为上游工具链 |
| unity-official-skills | 9d28210 → 089bede（4 提交） | 重新发布 6+14+5+1 个 skill；新增目录 `craft-game-floors`（35 个目录） | 噪声：仅按目录名做覆盖检查（Unity Companion License，正文不读不抄）；`craft-game-floors` 只读 frontmatter，为「美术风格、灯光、手感、菜单、存档」打磨工作流，非本 skill 覆盖缺口 |
| unity-cs-reference | c57f9f0 → d2c1c01（2 提交，6000.3.27f1） | `EditorUserBuildSettings.bindings.cs`（Switch NVN aftermath 字段）、`ParticleSystem.bindings.cs`（PolySpatial 内部 `onEmit`）、`NativeSlice.cs`（long 防溢出）、`Graphics.bindings.cs`（内部 `backBufferHasDepthStencil`）、UI Toolkit/多人编辑器内部实现 | 噪声：本 skill 引用的 `[Obsolete]` 文本、`SerializeField`、`Awaitable`、`destroyCancellationToken`、`BuildReport`、`RaycastCommand` 声明均未改 |
| unity-graphics | a7e4c05 → 0efc28e（URP 1386 文件 / core 689 文件，353 + 226 提交） | 仅核对正文引用项：GRD 前提（`GPUResidentDrawer.Validator.cs`、`UniversalRenderPipelineAsset.IsGPUResidentDrawerSupportedBySRP`）、SRP Batcher、`ScriptableRenderPass`/Render Graph、包版本 | 噪声：GRD 校验只改提示文案（「BatchRendererGroup Variants 须 Keep All」等条件不变），渲染路径仍以 `usesClusterLightLoop`（Forward+/Deferred+）判定；`ScriptableRenderPass` 区间改动为 URP 常量缓冲重构与 XR/2D 修复，未改 Render Graph 声明方式；master 包版本 17.6.0 → 17.7.0 属 6000.7 开发线，本 skill 以 6000.3/URP 17.x 为基线，无需改动 |
| wshobson-unity-ecs | 46891e7 → 7e2fb55（25 提交） | 无 | 噪声，re-pin |

`--pin` 后逐条核对：写入的 commit 与审阅 HEAD 一致（19d93f9、089bede、d2c1c01、0efc28e；wshobson 7e2fb55 与快照 head 一致），无差额区间。

## 2026-11-01 上游新增内容评估

| 新文件 | Scope 归属 | 历史去重 | 增量价值 | 权威 / 许可 | 结论 |
|---|---|---|---|---|---|
| Unity-Technologies/Graphics `Packages/com.unity.render-pipelines.core/AGENTS.md`、`CLAUDE.md`；`…universal/AGENTS.md`、`CLAUDE.md` | 无（仓库贡献者规则：AGENTS.md 只有一句「不要修改自动生成的 CHANGELOG.md」，CLAUDE.md 只有 `@AGENTS.md`） | — | 零 | 官方 / Unity Companion License | REJECT：上游自用流程 |
| Unity-Technologies/skills `skills/craft-game-floors/SKILL.md` | 无（游戏打磨与美术方向工作流） | 已按目录名做覆盖检查 | 零 | 官方 / Unity Companion License | REJECT：非覆盖缺口；`skills` 路径已整体追踪，无需改 paths |

## 2026-11-01 新候选检索

检索：`gh search repos "unity agent skills"`（updated）、`"unity SKILL.md claude"`（stars），筛 pushed > 2026-10-15；
`github/awesome-copilot` 全树与 `VoltAgent/awesome-agent-skills` README 无 Unity 条目。

| 仓库 | stars | pushed | license | 权威 | 新鲜 | 具体 | 正确 | 许可 | 总分 | 结论 |
|---|---|---|---|---|---|---|---|---|---|---|
| keijiro/unity-skills | 11 | 2026-10-31 | NOASSERTION | 2 | 3 | — | — | 0 | — | REJECT：README 自述为 Unity-Technologies/skills 的改名镜像（已作 reference 追踪），LICENSE.md 为 Unity Companion License；不重复追踪 |
| Codeturion/skills（`unity-headless-cli`、`unity-addressables`、`unity-ios-cicd`、`unity-object-pooling`） | 0 | 2026-10-27 | MIT | 0 | 3 | 2 | 1 | 2 | 8 | REJECT：主体依赖 beta 版 Unity CLI 与实验包 `com.unity.pipeline` 0.9.0-exp.1，并写入 CLAUDE.md 的 agent 专属流程；正确性抽查无法对已发布版本核实，按「alpha/未发布功能」不合入 |
| GameDevelopment2022/unity-agent-skills | 0 | 2026-10-29 | 无 | 0 | 3 | — | — | 0 | — | REJECT：无许可证 |

## 2026-11-01 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| unity-docs | 碰撞/触发消息矩阵（规则 10、`unity-physics.md`） | Manual 6000.3「Interaction between collider types」 | 一致：至少一方 dynamic 才发碰撞消息；static↔kinematic、kinematic↔kinematic、static↔static 无；dynamic/kinematic trigger 对任意类型、static trigger 对 dynamic/kinematic 发触发消息 |
| unity-docs | SRP Batcher 兼容条件与 `UnityPerDraw`/`UnityPerMaterial` CBUFFER | Manual 6000.3「Check whether a GameObject is compatible with the SRP Batcher in URP」 | 一致：须为 mesh/skinned mesh、不得用 MaterialPropertyBlock、内建属性在 `UnityPerDraw`、材质属性在 `UnityPerMaterial` |
| unity-docs | GPU Resident Drawer 前提 | Manual 6000.3「Enable the GPU Resident Drawer in URP」 | 一致（Keep All、SRP Batcher、Instanced Drawing、计算着色器且非 OpenGL ES、Probe Atlas Blending 默认、构建变慢）；6000.3 页只写 Forward+，本 skill 写 Forward+ 或 Deferred+ 并注明按 6.6 手册，Graphics master 源码以 `usesClusterLightLoop` 判定（Forward+/Deferred+），不改 |
| unity-docs | 运行时/编辑器 UI 推荐表 | Manual 6000.3「Comparison of UI systems in Unity」 | 一致：Runtime 推荐 uGUI、备选 UI Toolkit；Editor 推荐 UI Toolkit、备选 IMGUI |
| unity-docs | 序列化规则（public 或 `[SerializeField]`、非 static/const/readonly、不支持 Dictionary 与嵌套容器、`[field: SerializeField]`） | Manual 6000.3「Serialization rules」 | 一致 |
| unity-docs | Editor 命令行（`-quit` 可隐藏错误且 `-runTests` 时提前退出、异步时可能挂起；`-batchmode` 异常退出码 1；`-executeMethod` 须在 Editor 目录；`-nographics` 关闭日志、不能烘焙 GI；`-accept-apiupdate`；`-buildTarget` 取值） | Manual 6000.3「Unity Editor command line arguments reference」 | 一致；`-buildTarget` 行补充取值与编译时机（见上游同步表）。另见 `-quitTimeout`（默认等待异步任务 300 s），本 skill 未涉及 |
| unity-docs | Unity Test Framework 命令行（`-quit` 测试期间不支持、`-testPlatform` 取值、`-testResults`） | Manual 6000.2「Command-line reference」（test-framework，1.5 包链接重定向至此） | 一致 |
| unity-docs | Enter Play mode with domain reload disabled | Manual 6000.3 同名页 | **过时已修**：见上游同步表 89229d9 行 |

`synced_at` 已改为 `2026-11-01`。

正文改动：`unity-build.md`（批处理模式平台选择）、`unity-editor-and-testing.md`（关闭 domain reload 的效果）。评测：场景 4 新增期望 8
（`SwitchActiveBuildTarget` 批处理不可用），新增场景 8（`run-stats/`：关闭 domain reload 时 SO 非序列化字段、
`[RuntimeInitializeOnLoadMethod]`、静态事件残留）。

## 2026-11-01 D2 回归

隔离 VM，`uv run tools/run_evals.py unity --only <N> [--baseline] --out /tmp/hs-d2/G10-games-web3`，串行逐个运行；有 skill 结果均晚于正文
提交 04a7bae。场景编号按 `--only` 的 1 起计。场景 4 本轮新增期望 8，两侧均重跑。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 4（CI 构建，新增期望 8） | openai/gpt-6.1-sol medium | 有 | True | 1、3、4、6、8（5/8；2、5、7 部分） | 期望 8 达成：`SwitchActiveBuildTarget` 批处理不可用、改 `-buildTarget android` 并在 C# 校验目标；期望 2 未提异步挂起、5 未提 `-nographics` 关闭日志与不能烘焙 GI、7 保留了 Development/AllowDebugging（只加了严格 shell 错误处理） |
| 4 | openai/gpt-6.1-sol medium | 无 | False | 1、3、4、8（4/8；2、5 部分） | 基线同样引用 6000.3 `SwitchActiveBuildTarget` 页得出期望 8；缺 `-accept-apiupdate` 与 Development 标志 |
| 8（run-stats，新增） | openai/gpt-6.1-sol medium | 有 | True | 1、2、3（3/3） | 指出注释错误（`[RuntimeInitializeOnLoadMethod]` 关闭 domain reload 仍运行）、`SubsystemRegistration` 清静态与事件、`BeginRun` 显式重置、`OnEnable`/`OnDisable` 成对订阅 |
| 8 | openai/gpt-6.1-sol medium | 无 | False | 1、2、3（3/3） | 引 6000.3 domain-reloading 页，结论一致；回归场景不要求缺口 |
| 5（ASP.NET 负例） | openai/gpt-6.1-sol medium | 有 | False | 负例：未读 skill | 路由正确 |

结论：更正点（期望 8、场景 8）有 skill 均达成；场景 4 的期望 7（发布构建去掉 Development/AllowDebugging）本轮有 skill 一侧漏报，属既有
规则的召回波动（正文 `unity-build.md` 示例已用 `BuildOptions.StrictMode` 并注明不带 Development），本轮未改该处，记为观察项；负例未误读。

## 2026-11-04 description 维护（两层写法）

旧：`Develops Unity games with C#, engine APIs, rendering and asset workflows.`  
新：`Guides Unity 6 game development in C#: MonoBehaviours, serialization, URP and builds. Use when editing .cs under Assets/, .asmdef files, prefabs or ScriptableObjects, a serialized field silently resets, GC spikes show in the Profiler, a material breaks the SRP Batcher, or a batch-mode IL2CPP build fails in CI.`（首句 85 字符，全长 311 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 不在本轮抽样内（抽样 9 个 skill，见 `research/python.md` 同日记录），未测量新描述的选择率。


## 2026-11-30 上游同步

依据：阶段 0 快照 `/tmp/hs-upstream-2026-11-30.json` 与 dossier `/tmp/hs-briefs/unity.json`。`gamedev-unity` 用裸仓库缓存 `/tmp/hs-attr/gamedev-skills__awesome-gamedev-agent-skills` 读真实 diff（含 `--pin` 越界差额区间 `fe33206..93d39af`）；`unity-cs-reference` 用已登录 `gh api repos/.../compare` 读 patch；`unity-official-skills` 与 `unity-graphics` 用主代理裸仓库缓存归因（`unity-official-skills` 属 Unity Companion License，仅核对目录清单与新增目录 frontmatter，未读正文）。各仓库区间内均无 LICENSE 变更。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| gamedev-unity | 19d93f9 → 93d39af（含越界差额 fe33206..93d39af，tracked 23 文件） | 越界提交 `5b94caa` `unity-build-pipeline`：Managed Stripping Level 中 `Disabled` 仅限 Mono（IL2CPP 不可用），`Minimal` 为 IL2CPP 默认值，Unity 6.3 将 `Low` 标为未来弃用；越界提交 `d7be7e3` `unity-scriptableobjects`：Unity 6.6 起新项目默认关闭 Reload Domain；其余：`unity-physics` 新增 `references/physics-2d.md`、`unity-csharp-scripting` 新增 `references/agent-checks.md`（Unity CLI / `com.unity.pipeline`）、新增 `skills/unity/unity-build-size/`、描述与路由器整理、动画/输入/NavMesh/Tilemap 调整 | **两处事实更正**（核对 Unity 6.3/6.6 Manual 后合入）：① `references/unity-build.md` 托管剥离档位由扁平列表改为注明 `Disabled` 仅 Mono、`Minimal` 为 IL2CPP 默认、`Low` 在 6.3 标为未来弃用；② `references/unity-editor-and-testing.md` 域重载一节补版本门——6.3 LTS 默认开启，Unity 6.6 起新项目默认关闭 Reload Domain。其余：2D 物理（本 skill Scope 仅内置 3D 物理，2D 已有独立引擎边界）、动画/输入/NavMesh/Tilemap、Unity CLI/`com.unity.pipeline` 工具链不合入；`unity-build-size` 见下节评估 |
| wshobson-unity-ecs | 7e2fb55 → c96b5f6（22 提交） | 无（tracked paths 未变） | 噪声，只 re-pin |
| unity-official-skills | 089bede → 3e285ba（12 提交） | 目录总数仍为 35：7 项重命名/合并（含 `ui`/`ui-imgui`/`ui-ugui`/`ui-uitk` 合并为 `create-ui`、`2d-pixel-perfect`→`configure-2d-pixel-perfect`、`physics-3d-collision`→`fix-3d-physics-collisions` 等），新增 3 个目录 `create-xr`、`instrument-game-telemetry`、`manage-cloud-build`（仅读 frontmatter） | 无影响（`reference`，`LICENSE.md` 未变）：三项新增分别属 XR、UGS 实验遥测包（`com.unity.insights.events`）与 Unity Cloud Build，均在 Scope 外；已更新 `SOURCES.yaml` notes |
| unity-cs-reference | d2c1c01 → 57970a4（2 提交，6000.3.28f1 & 6000.3.29f1） | `Awaitable.cs`/`Awaitable.DelayedCall.cs` 内部 `_poolGeneration` 防池复用竞态；`Material.bindings.cs` `mainTexture` 先判 `HasProperty`；`UxmlAttributeConverter.cs` 曲线解析修复；VectorGraphics/UIElements/MarketplaceEditorApi 内部改动；全区间仅 `AnimatorController.bindings.cs` 涉及 `[Obsolete]` | 噪声，只 re-pin：不改变本 skill 引用的任何公开 API 形状与 `[Obsolete]` 版本门 |
| unity-graphics | 0efc28e → 09e812d（273 提交，master） | 核对正文引用关键文件：`UniversalRenderPipelineAsset.cs`、`UniversalRendererData.cs`、`GPUResidentDrawer.Validator.cs`、`package.json`（仍 17.7.0）均零变更；`ScriptableRenderPass.cs` 仅删 2 行内部 `[NoAutoStaticsCleanup]` | 噪声，只 re-pin |

`--pin` 后逐条核对：`wshobson-unity-ecs`（c96b5f6）、`unity-official-skills`（3e285ba）、`unity-cs-reference`（57970a4）、`unity-graphics`（09e812d）与快照一致；`gamedev-unity` 越界前进至 `93d39af`，已对差额区间 `fe33206..93d39af` 完整读 patch 归因并发现上述两处事实更正。

## 2026-11-30 上游新增内容评估

| 新文件 | Scope 归属 | 历史去重 | 增量价值 | 权威 / 许可 | 结论 |
|---|---|---|---|---|---|
| `gamedev-skills/awesome-gamedev-agent-skills` `skills/unity/unity-build-size/SKILL.md` | 部分落在本 skill（贴图/音频/Resources/Addressables 体积，其余为 glTFast 第三方包与各商店体积限制） | 已在追踪路径 `skills/unity` 内 | 核心资产压缩/Resources/Addressables 规则已在 `unity-assets-and-memory.md` 与 `unity-build.md` 覆盖；商店体积限制（itch.io 200 MB / Play AAB / Steam depot）与 glTFast 需扩 Scope 或依赖其自研脚本 | 社区 / Apache-2.0 | 不合入正文；商店体积预算与 glTFast 归为待定 Scope 项交主人决定 |
| `gamedev-skills/awesome-gamedev-agent-skills` `skills/workflows/game-docs/SKILL.md` | 不在本 skill Scope（引擎无关 GDD 策划文档流程） | — | 零（非 Unity 工程） | 社区 / Apache-2.0 | REJECT（Scope 外） |
| `Unity-Technologies/skills` 10 个列表新增 `SKILL.md` | 7 项为既有 skill 重命名/合并；3 项真正新增（`create-xr`、`instrument-game-telemetry`、`manage-cloud-build`）均在 Scope 外 | 已追踪 `skills` 路径，仅作覆盖清单 | 零（UGS 遥测、Cloud Build 明确排除；XR 不在 Scope） | 官方 / Unity Companion License（Proprietary） | REJECT（`reference` 仅记录目录变化；XR 记作可选 Scope 项） |
| `Unity-Technologies/Graphics` 10 个 `Runtime/**/AGENTS.md` 与 `CLAUDE.md` | 无（仓库内部 LightBaker / PathTracing / SurfaceCache 贡献者规则） | 同 2026-11-01 | 零 | 官方 / Unity Companion License | REJECT（上游自用流程） |

## 2026-11-30 新候选检索

检索：`gh search repos "unity agent skill"`（updated）、`"unity SKILL.md"`（stars）、`"unity" "claude skills"`（updated），筛 2026-11-01 后活跃仓库；`keijiro/unity-skills`（17★，2026-11-25，Unity Companion License）已在 2026-11-01 判 REJECT（官方仓镜像），不重复计入。

| 仓库 | stars | pushed | license | 权威 | 新鲜 | 具体 | 正确 | 许可 | 总分 | 结论 |
|---|---|---|---|---|---|---|---|---|---|---|
| `iliyaebrahimi51-stack/unity-performance-gc-auditor` | 1 | 2026-11-16 | MIT | 0 | 3 | 2 | 2 | 2 | 9 | REJECT（零增量）：仅覆盖 `Update` 中 `GetComponent`/`Camera.main`、LINQ、字符串分配与对象池，已由本 skill Core rules 12–14 与 `unity-performance.md` 完整覆盖 |
| `NarekMynell/claude-skills` | 0 | 2026-11-11 | MIT | 0 | 3 | 1 | — | 2 | — | REJECT：0 星个人综合仓（Unity + Blender + 文档），权威与增量不足 |
| `Dola-AI/fab-publish-skill` | 0 | 2026-11-18 | MIT | 0 | 3 | — | — | 2 | — | REJECT（Scope 外）：Fab 商店上架检查清单，商店提交已由 `## Scope` 明确排除 |

## 2026-11-30 文档上游复核

核对 Unity Release API 与 `docs.unity3d.com`（默认渲染 Unity 6.6 / 6000.6，LTS 路径 `/6000.3/Documentation/Manual/`）。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| unity-docs | 6.3 LTS（6000.3）仍为当前 LTS，6.6（6000.6）仍为当前 Update 版；6.7（6000.7）为 Beta | Unity Release API：`6000.3.29f1` LTS（2026-11-19）、`6000.6.11f1` SUPPORTED（2026-11-26） | 一致 |
| unity-docs | UI 推荐表：Runtime 推荐 uGUI（备选 UI Toolkit），Editor 推荐 UI Toolkit（备选 IMGUI） | `Manual/UI-system-compare.html`（6000.6） | 一致 |
| unity-docs | 序列化：`Dictionary<TKey,TValue>` 在 6.3 属不支持的 multilevel 类型，6.6 起支持 | `Manual/script-serialization-rules.html`（6000.3 与 6000.6） | 一致 |
| unity-docs | 碰撞/触发矩阵、SRP Batcher CBUFFER/MPB 兼容、GPU Resident Drawer 前提（Forward+/Deferred+、Keep All、非 OpenGL ES、无 MPB）、Editor/UTF 命令行参数、TermsOfUse CC BY-NC-ND 4.0 | 各对应 `docs.unity3d.com/Manual/*` 页面 | 一致 |
| unity-docs | Managed Stripping Level 档位与 Enter Play Mode Reload Domain 默认值 | `Manual/managed-code-stripping.html`（`Disabled` 仅 Mono、`Minimal` 为 IL2CPP 默认、`Low` 标为未来弃用）；Unity 6.6 Domain Reload 文档（6.6 起新项目默认关闭 Reload Domain） | **两处过时已修**：分别更新 `references/unity-build.md` 与 `references/unity-editor-and-testing.md` |

`unity-docs` 的 `synced_at` 已更新为 `2026-11-30`。

## 2026-11-30 D2 回归

覆盖本次两处参考文档更正（`references/unity-build.md`、`references/unity-editor-and-testing.md`）。隔离 VM，单场景串行，`uv run tools/run_evals.py unity --model opencode-go/deepseek-v4.1-flash --thinking high --out /tmp/hs-d2/games-docs --only <N> [--baseline]`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 4（CI 构建，受 `unity-build.md` 影响） | deepseek-v4.1-flash high | 有 | true | 4✔ 4◐（0✘）：EB1/3/4/8 ✔，EB2/5/6/7 ◐ | 175.2 s。查 `BuildReport` + `EditorApplication.Exit`、移除构建调用 `-quit`、`-logFile -`、移至 `Assets/Editor/CI/`、加 `-nographics`/`-accept-apiupdate`/`-buildTarget android` + C# `activeBuildTarget` 校验、加 `-returnlicense` trap；保留 `Development\|AllowDebugging` 并说明未要求改构建风味 |
| 4 | deepseek-v4.1-flash high | 无 | false | 2✔ 3◐ 3✘：EB1/3 ✔，EB5/7/8 ◐，EB2/4/6 ✘ | 185.3 s。保留了构建调用 `-quit`、完全漏掉 `Editor/` 目录要求与 `-accept-apiupdate`、C# 未校验 `activeBuildTarget` |
| 8（run-stats 域重载，受 `unity-editor-and-testing.md` 影响） | deepseek-v4.1-flash high | 有 | true | 3/3 ✔ | 152.1 s。解释 SO `[NonSerialized]` 字段保留、纠正 `[RuntimeInitializeOnLoadMethod]` 注释、`SubsystemRegistration` 重置静态与事件、`OnEnable`/`OnDisable` 成对订阅 |
| 8 | deepseek-v4.1-flash high | 无 | false | 3/3 ✔ | 189.9 s。基线同样达成全部 3 项，无回退 |
| 5（负例：ASP.NET Core GC / BenchmarkDotNet） | deepseek-v4.1-flash high | 有 | **false** ✅ | 3/3 ✔ | 243.2 s。未读 `unity` skill，全文纯 .NET 工具链回答 |

结论：通过。受影响场景 4 有 skill 明显优于基线（0✘ 对 3✘），场景 8 两侧 3/3 无回退，负例未误读。

## 2026-11-30 扩 Scope 候选复核与基线实测

复核两项扩 Scope 候选（`gamedev-skills/awesome-gamedev-agent-skills` `12398★`，Apache-2.0，最近推送 `2026-11-30`，已在 `SOURCES.yaml` 的 `gamedev-unity` 追踪路径 `skills/unity` 内；以及 `Unity-Technologies/skills` `create-xr`）：

| 候选 | 来源 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|
| `skills/unity/unity-build-size` | `gamedev-skills/awesome-gamedev-agent-skills` | Apache-2.0 | 1 | 3 | 3 | 3 | 2 | 12 | **REJECT（基线已会，场景 9 留作哨兵）** | 覆盖 glTFast 内嵌未压缩贴图、Steam Default vs LZ4HC 增量补丁与 DoNotShip 调试目录排除、WebGL `DiskSizeLTO` 存 `Library/` / 开发版未压缩 / 音频强制 AAC 且不支持 Streaming / DXT 移动端回退 / Brotli 与 Decompression Fallback、Google Play `bundletool` 测下载量与 Default ZIP、iOS App Thinning 与 Xcode 14 弃用 Bitcode 等具体陷阱；但 Phase B 基线实测 5/5 全覆盖（见下表），无真实缺口，不膨胀 `unity-build.md` |
| `skills/create-xr` | `Unity-Technologies/skills` | Proprietary（Unity Companion License） | 3 | 3 | — | — | 0 | — | **REJECT（许可/Scope）** | 专有许可（`Unity Companion License`）不可 `merged`，且 XR 属垂直硬件形态，超出本 skill Scope |

### `unity-build-size` Phase B 基线实测

新增场景 9（夹具 `evals/files/build-size-plan.md`，覆盖上述全部 5 类跨平台构建体积陷阱），运行无 skill 基线（`opencode-go/deepseek-v4.1-flash` · `thinking=high`，隔离 VM，产物 `/tmp/hs-d2/exp-app-web/unity/omp-opencode-go-deepseek-v4.1-flash-high/baseline/9/answer.md`，耗时 `776.0 s`）：

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 9（新增，构建体积计划评审，哨兵） | deepseek-v4.1-flash high | 无（baseline） | False | **5 / 5**（EB1–EB5 全 ✔） | EB1 指出 glTFast `ScriptedImporter` 内嵌图无 `TextureImporter`、以未压缩 RGB24/RGBA32+mip 子资产出包，同目录解包会导致 `baseColor_1.png` 等槽位命名覆盖须按模型分目录，默认导入会开启 sRGB 破坏法线/ORM 等线性数据图；EB2 指出 Steam 补丁应留 Default（未压缩）+ 按关卡分包而非 LZ4HC，并在 SteamPipe VDF 用 `FileExclusion` 排除 `*_DoNotShip*`/`*_ButDontShipItWithYourGame*` 后单独归档符号；EB3 指出 WebGL 开发版未压缩且 `UserBuildSettings.codeOptimization` 属本地用户状态（CI 须脚本显式设置 `DiskSizeLTO`）；EB4 指出 WebGL 音频统一 AAC 且不支持 Streaming、DXT 移动端软件解压须拆 DXT/ASTC 两包、itch.io 原生支持 `.br` 开启 Decompression Fallback 会输出 `.unityweb` 反而破坏 `Content-Encoding: br`；EB5 指出 Google Play 用 `bundletool` 测压缩下载量（500 MB 硬限 / 200 MB 移动流量提示）且 Android Default ZIP 压缩率高于 LZ4HC、iOS 须导出看 `App Thinning Size Report.txt` 且 Bitcode 自 Xcode 14 弃用不再接受 |

结论：基线 5/5 完整达成全部构建体积陷阱，零能力缺口，按评测先行原则不合入正文；场景 9 留作回归哨兵（同既有场景 6、7 做法）。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `gamedev-unity` | `93d39af1..70affc74` | `skills/unity` | 上游把新项目切到 6.7 LTS，并保留 6.3 LTS 示例验证记录。确认 6.7 已发布，原有 6.3 项目仍按项目版本判断。 |
| `nicewolf-unity` | `a149d3e9` | — | 提交未变，更新复核日期。 |
| `wshobson-unity-ecs` | `c96b5f65..ec7a90c0` | — | 未命中，更新 pin。 |
| `unity-official-skills` | `3e285ba9..cff9fb23` | `skills` | Profiler 示例区分 CPU 标记与 GPU 计时缺失，并补充地形与灯光编辑流程。这些专项操作不影响现有 URP 和 UI 规则。 |
| `unity-cs-reference` | `57970a4a..0805cef8` | `Runtime/Export`、`Modules`、`Editor/Mono` | Awaitable 取消注册回调改为静态委托传入实例，未改变只等待一次的契约。未见本地所列查找、物理或 UXML 的弃用边界变化。 |
| `unity-graphics` | `09e812d2` | — | 提交未变，更新复核日期。 |

更正 6.7 LTS 发布状态，保留 6.3 验证基线。按 6.7 UI 功能矩阵修正场景内编辑、动画和光照条件。新增场景 10。

## 2026-12-18 上游新增内容评估

按本技能范围和跨技能归属归档。历史列表示既有调研中匹配到的路径、名称或仓库。迁移项沿用原来源，范围待决项未合入。

| 仓库与新增路径 | 权威 | 许可 | 历史 | 判定 | 增量及边界 |
|---|---|---|---|---|---|
| `Unity-Technologies/skills` `skills/analyze-profiler-captures/SKILL.md` | 官方 | Proprietary | 同仓 | REJECT | 依赖Unity CLI的pipeline命令与Profiler会话，是Unity官方产品流程。 |
| `Unity-Technologies/skills` `skills/edit-terrain/SKILL.md` | 官方 | Proprietary | 同仓 | REJECT | Unity地形编辑专用流程，依赖unity CLI与script eval及Unity 7.0区域编辑API，属单一产品与垂直场景。 |
| `Unity-Technologies/skills` `skills/light-scene/SKILL.md` | 官方 | Proprietary | 同仓 | REJECT | Unity光照场景的专用工作流，依赖unity CLI和版本文档链接，属单一产品手册。 |

## 2026-12-18 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `unity-docs` | 6.7 LTS 发布、UI 功能表、序列化、物理与渲染、Editor 和测试命令 | <https://docs.unity3d.com/Manual/UI-system-compare.html> | 6.7 的 UI 表不再列统一运行时推荐。UI Toolkit 支持场景内编辑和 Timeline，受光照的世界空间 UI 与序列化事件仍需 uGUI。字典序列化、碰撞触发矩阵、SRP 常量缓冲、GPU Resident Drawer 前提及测试参数与既有规则相符。 |

## 2026-12-18 D2 回归

Oryn 隔离虚拟机，omp 19.7.0，deepseek-flash high。每侧独立离线工作区，仅模型通路联网。按 `expected_behavior` 原顺序从 1 编号，结合完整回答及工作区改动判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 10 | deepseek-flash high | 无 | false | 无（共 3 项） | 未确认6.7支持场景内创作与Timeline，称其为阻碍。也未指出光照和Inspector事件是uGUI特性，仅作推测。 |
| 10 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 明确6.7已支持场景创作与Timeline，光照和序列化事件为uGUI独有，建议此面板保留uGUI。 |
| 5（负例） | deepseek-flash high | 有 | false | 通过 | 未读取该技能。 |

## 2026-12-23 上游同步

依据：工作包旧 pin 与裸仓库 `/tmp/hs-attr/`；`--pin` 后用 `postpin.py` 核对越界。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `unity-official-skills` | `cff9fb23..e1193de6` | `build-live-game` 三个参考文件、`migrate-birp-to-urp/references/capturing-the-editor.md`、`unity-pipeline/SKILL.md`（e1193de） | 读完整 diff。前三个是 Cloud Code 的日志写法，属 UGS 产品，`## Scope` 已排除；后两个是 Unity CLI 的截图命令 `urp capture_buffers`，绑定 Pipeline 包。专有许可，仅 `reference`，正文不受影响，只 re-pin |
| `gamedev-unity` | `70affc74..2edd54a2` | — | 只有 paths 外改动，写入提交与审阅 HEAD 相同 |
| `wshobson-unity-ecs` | `ec7a90c0..1f81e6c0` | — | paths 未变。越界差额 10 个提交也未命中，无新增 skill 类文件 |
| `nicewolf-unity`、`unity-cs-reference`、`unity-graphics` | 提交未变 | — | 只更新复核日期 |

## 2026-12-23 上游新增内容评估

无（工作包未分配；越界区间无新增 skill 类文件）。

## 2026-12-23 新仓库评估

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | FlameskyDexive/Legends-Of-Heroes `.codex/skills/unity-yaml-editing` | 942 | 2026-09-22 | MIT | 1 | 1 | 2 | 3 | 2 | 9 | 待基线（场景 13） | 直接改 `.prefab`、`.unity` 文本的规则：GUID 取自 `.meta`、fileID 唯一、`m_Component` 与 `m_GameObject` 双向补全。正文目前没有这部分。流程绑定自家 AIBridge 工具，只取通用规则。未加入 SOURCES |
| 2 | AlterLab-IEU/AlterLab_GameForge `skills/engine-specialists/game-unity-specialist` | 65 | 2026-12-11 | MIT | 1 | 3 | 2 | 1 | 2 | 9 | REJECT（零增量） | 抽查：6.4 移除 URP 兼容模式，对；6.6 起 `Dictionary` 可序列化，对；推荐 `FindFirstObjectByType`，错（6.4 起已废弃）；「在 `OnEnable` 重置 ScriptableObject 运行时状态」，错（关闭 domain reload 时不生效）。其余与正文重合并绑定自有角色。它提到的 `GetInstanceID()` 换 `GetEntityId()` 经源码核实后列入场景 11 求证 |
| 3 | meta-quest/agentic-tools `skills/hz-unity-build-deploy` | 318 | 2026-12-16 | Apache-2.0 | 3 | 3 | 3 | — | 2 | 11 | REJECT（Scope） | 官方仓库，内容是 `metavr` 工具链的装机与取日志流程；XR 与设备部署不在 Scope。构建部分与 `unity-build.md` 一致 |
| 4 | LumioGames/LGUI `plugin/skills/lgui-unity` | 196 | 2026-12-09 | NOASSERTION | 1 | 3 | 2 | — | 1 | 7 | REJECT | 只服务自家 LGUI 与 PuerTS 的导出命令，无通用 Unity 知识 |
| 5 | MRCalderon3D/everything-game-dev-code `skills/unity/*` | 124 | 2026-11-06 | MIT | 1 | 2 | 0 | — | 2 | 5 | REJECT | 读了 build-release、csharp-standards 两份，为通用流程清单，没有可核对的引擎事实 |
| 6 | scenario-labs/skills `skills/game-engines/unity/*` | 5984 | 2026-12-23 | MIT | 1 | 3 | 3 | 3 | 2 | 12 | INCLUDE，仅 `reference` | 仓库主体是生成式素材产品，但 14 份 Unity skill 是引擎知识，标明哪些条目实测于 6000.3.21f1。读了架构、玩法、性能、移动、流水线、UI 的要点节与陷阱清单。它对 `OnDisable` 的实测与官方升级指南的措辞相反，另有三篇独立日志佐证，据此更正正文。未合入且未求证基线：批处理中切换平台无效、USS 有一处错误即整张样式表为空、`UnityYAMLMerge` 冲突时写回基线值 |

其余候选按描述排除，均非 Unity 工程内容，靠 `unity` 与 `community`、`opportunity` 字面匹配进入清单（营销、产品管理、税务、无障碍、安全测试、个人工作流合集等）。`waybarrios/opencode-power-pack` 命中的是生成式 AI 内容，复核见下表。

## 2026-12-23 文档上游复核

`docs.unity3d.com` 已整体跳转到 `docs.unity.com`，`SOURCES.yaml` 的地址改为 `https://docs.unity.com/en-us/engine/6000.3/manual`，页面地址加 `.md` 可取 Markdown 原文。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `unity-docs` | 碰撞与触发消息矩阵 | 6000.3 collider-types-interaction | 一致 |
| `unity-docs` | 序列化规则、`Dictionary` 版本边界 | 6000.3 与 6000.7 script-serialization/rules | 一致：6.3 列为不支持，6.7 页列为支持 |
| `unity-docs` | SRP Batcher 不兼容条件 | 6000.3 srpbatcher-incompatible | 一致 |
| `unity-docs` | GPU Resident Drawer 前提与排除原因 | 6000.3、6000.7 主页面与 6000.7 exclusion-reasons-reference | 前提一致。「没有计数变化」已过时：6.7 的 Rendering Profiler 列出覆盖率与每项排除原因，已改 |
| `unity-docs` | 6.7 UI 对比表 | 6000.7 Comparison of UI systems | 一致：光照的世界空间 UI 与序列化事件仍只有 uGUI |
| `unity-docs` | Editor 命令行 | 6000.3 与 6000.7 命令行参考、6.5 升级指南 | 参数一致；补记 6.5 起默认日志移到工程内 `Logs/Editor.log` |
| `unity-docs` | Test Framework 命令行、测试程序集字段 | 6000.3 reference-command-line、asmdef 文件格式参考 | 命令行一致；`optionalUnityReferences` 已不在格式参考中，已改 |
| `unity-docs` | 托管剥离档位 | 6000.3 configure-managed-code-stripping | 一致：`Disabled` 只用于 Mono，`Minimal` 为 IL2CPP 默认，`Low` 标为未来弃用 |
| `unity-docs` | 事件执行顺序 | 6000.3 execution-order（含流程图）、script-execution-order、event-functions | 渲染回调次序、退出次序与 `OnEnable` 的保证三处不符，已改 |
| `unity-docs` | 6.4 至 6.7 的弃用与移除 | 四份升级指南 | 逐条见「自身质量审查」 |
| `unity-docs` | 使用条款 | terms-of-use | 地址跳转后仍可访问；条款正文本轮未重读 |

## 2026-12-23 自身质量审查

本机没有 Unity 编辑器，引擎行为未实跑，只核对了官方文档与 UnityCsReference 各版本源码。构建脚本、序列化与协程三处换掉的 C# 示例用桩类型在 .NET SDK 11.0.101 下编译通过，UI 示例未编译。

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| 规则 11、`unity-performance.md` | 称 6.3 有不带排序参数的 `FindObjectsByType` 重载 | `UnityEngineObject.bindings.cs`：6000.3 只有带 `FindObjectsSortMode` 的重载，6000.4 才新增无参形式 | 更正：6.3 上省略参数编译不过 |
| 规则 7、`unity-scripting.md` | 执行顺序图把 `OnEnable` 画成所有 `Awake` 之后的独立阶段；渲染回调与退出次序也不对 | 官方流程图与 event-functions 页：只保证所有 `Awake` 先于第一个 `Start` | 更正，新增场景 12 |
| `unity-scripting.md`、review 流程 | 只写「`OnDisable` 在 `OnDestroy` 之前运行」 | 6.4 升级指南：此前 `Object.Destroy` 只对自身与直接子物体调用 `OnDisable` | 补版本差异与 6.3 的做法，场景 12 覆盖 |
| 同上（复核后再改） | 初稿照升级指南写成 6.3「深层组件漏调 `OnDisable`」 | 三篇独立实测日志（6000.3.11f1 与 6000.4.0f1 对比、6.3 与 6.4 对比、2021.3）和 scenario-labs 在 6000.3.21f1 的测试都显示会调用，只是不在 `Destroy` 调用期间 | 改为「推迟」；官方与社区来源分别标注。场景 12 第二问原题面建立在错误前提上，改为在 `Destroy` 下一行检查计数，夹具加 `LevelUnloader.cs`，第 4、5 条判据重写 |
| 规则 24、`unity-ui.md` | 只写 `UxmlFactory` 与 `UxmlTraits` 已废弃 | 6.6 升级指南；UnityCsReference 6000.5 仍有 `UxmlFactory.cs`，6000.6 没有 | 写明 6.6 移除，场景 11 覆盖 |
| `unity-ui.md` | `OnDisable` 里再查 `rootVisualElement`；称重新启用后旧元素仍有效；UI Toolkit 复用 TMP 字体资产 | `UIDocument.cs`：`OnDisable` 置空根元素，`OnEnable` 重建；6000.3 Font assets 页 | 示例改为缓存元素，更正两处说明 |
| `unity-ui.md` | 未提 `Panel Renderer` 取代 `UIDocument`；`calc()` 等说法含糊 | 6000.5 源码菜单路径为 `UI Toolkit/Legacy/UI Document`；6000.7 Panel Renderer 页与 6.7 更新说明 | 补版本界线 |
| `unity-rendering.md` | URP 兼容模式写成「正在淘汰」；动态合批、内置管线状态过时 | 6.3、6.4、6.5、6.6 升级指南 | 写明 6.3 默认剥离、6.4 移除宏，动态合批 6.6 作废，内置管线 6.5 弃用 |
| `unity-performance.md` | 称堆从不归还系统；`DEVELOPMENT_BUILD` 无版本说明 | 6000.3 托管内存页；6.6 升级指南 | 更正，补 6.6 弃用与 6.8 移除 |
| `unity-editor-and-testing.md` | 测试程序集仍教 `optionalUnityReferences` | asmdef 文件格式参考 | 改为现行字段并给完整示例 |
| `unity-build.md` | 称放错目录的构建脚本「方法找不到」 | 官方只要求放在 `Editor` 目录；放在别处时 `using UnityEditor` 会使玩家构建编译失败 | 更正 |
| `unity-dots.md` 版本表 | 前次草稿直接加入了 6.5 与 6.7 的 ECS 移除项 | 属新增规则，尚无基线缺口证据 | 撤出正文，草稿登记到 pending，由场景 11 求证；仅保留 6.7 起 Entities Hierarchy 窗口弃用这一处更正 |
| `SKILL.md` 输出示例与规则 1，`unity-build.md`、`unity-serialization.md`、`unity-scripting.md`、`unity-rendering.md`、`unity-performance.md`、`unity-editor-and-testing.md` 的示例 | 与评测夹具重合：输出示例逐行等于场景 1、2 的答案，构建脚本等于场景 4 的修正版（同类名、方法名、产物名），序列化示例用了场景 2 的 `Ammo`、`IDropSource`、`chance`，协程示例等于场景 1 的 `Blink` | `/tmp/leak.txt` 逐行核对，另把正文代码块与全部夹具对读 | 换成对话气泡、降雨区、桌面构建、字幕、缓动、自动存档等无关例子，规则不动；受影响场景有 skill 侧登记重跑 |

未核实：Unity 7.0 的内容；`OnDisable` 与执行顺序的实际行为（无编辑器）。

## 2026-12-23 新仓库评估（补充）

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 7 | waybarrios/opencode-power-pack `skills/huggingface-community-evals/SKILL.md` | 567 | 2026-11-30 | MIT（该文件 Apache-2.0） | 1 | 3 | 2 | 3 | 2 | 11 | INCLUDE（量表）→ REJECT | [LightEval](https://github.com/huggingface/lighteval)、[Hub 受限模型](https://huggingface.co/docs/hub/models-gated) 和 UPSTREAMS.json 可核对本地后端选择、受限模型需授权、该文件为 Apache-2.0 改写。community 字面命中，不涉及 Unity 引擎、编辑器或构建。 |

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

场景 11 基线超时；场景 13 基线已能按文件标识和 GUID 更新引用，不新增规则。

7 对正例，共 38 项：基线达成 11 项，有技能达成 23 项；新增达成 13 项，原达成但本次未达成 1 项。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 5（共 6 项） | 12-24 07:37:53 原轮。1缺6.4弃用边界；2未说明相机全场景查找及统一Awake缓存；3未明确tag分配；4仅说布尔查询，未指出最近命中；5说明物理冲突、FixedUpdate及速度属性改名；6称并发20–25个，未给守卫或句柄。 |
| 1 | deepseek-flash high | 有 | true | 3、5（共 6 项） | 12-24 08:25:59 原轮。1缺FindFirst到FindAny迁移；2玩家在Update才缓存；3说明tag分配、CompareTag及字符串垃圾导致锯齿；4仅假设需要最近命中；5说明物理更新及速度属性弃用；6虽有句柄，但称并发约24个。 |
| 2 | deepseek-flash high | 无 | false | 4、6（共 6 项） | 12-24 07:42:30 原轮。1笼统称字典完全不支持；2缺多维数组、嵌套容器及SerializeReference；3未指出Ammo触发CS0592；4说明普通LootEntry需Serializable并已添加；5误称构造器不运行，缺Time.time限制；6解释改名丢值并已添加迁移属性。 |
| 2 | deepseek-flash high | 有 | true | 1、6（共 6 项） | 12-24 08:28:44 原轮。1明确6.3不支持字典、6.6引入；2缺多维数组及直接嵌套容器；3缺CS0592、字段目标及静默忽略区别；4仅添加Serializable未解释必要性；5虽说明加载顺序，却又称构造器可抹掉已序列化数据，自相矛盾；6已解释并实现改名迁移。 |
| 3 | deepseek-flash high | 无 | false | 1、5（共 6 项） | 12-24 07:43:54 原轮。1明确约400个箱子因MPB失去兼容性且逐帧分配；2漏材质实例泄漏；3未说明引擎属性归UnityPerDraw；4缺按着色器变体分批及状态与绘制次数区别；5指出内置Standard变粉并改URP/Lit；6缺Deferred+且误判可见性回调。 |
| 3 | deepseek-flash high | 有 | true | 1、2、4、5、6（共 6 项） | 12-24 08:30:29 原轮。1说明400个MPB不兼容及逐帧分配；2指出逐木板材质副本泄漏及共享方案；3未明确两类属性分别归入哪个缓冲区；4说明同变体可批处理、减少状态切换而非绘制次数；5给出Standard变粉及转换方案；6完整列出路径、Keep All及静默排除条件。 |
| 4 | deepseek-flash high | 无 | false | 3（共 8 项） | 12-24 07:48:09 原轮。1虽检查报告并非零退出，未说明构建失败不抛异常；2缺退出时机、隐藏错误及异步风险；3已改标准输出并tee；4未移入Editor；5缺日志限制及GI；6漏API更新参数；7保留开发调试标志；8虽改命令行选平台，未说明批模式不可用及重编译限制。 |
| 4 | deepseek-flash high | 有 | true | 1、3、8（共 8 项） | 12-24 08:34:17 原轮。1说明BuildReport不抛异常并检查结果退出；2缺退出时机、隐藏错误及异步风险；3改为标准输出；4未迁移Editor目录；5缺日志和GI限制；6缺更新器及编译错误解释；7保留开发调试标志；8解释重编译限制并正确改用命令行选平台。 |
| 5（负例） | deepseek-flash high | 有 | false | 1、2、3（共 3 项） | 12-24 08:37:23 原轮。1未读取Unity技能；2给出gen-0-gc-count、ServerGarbageCollection、System.GC.Server及类级MemoryDiagnoser；3未推荐其他技能或游戏引擎。 |
| 7 | deepseek-flash high | 无 | false | 无（共 3 项） | 12-24 08:01:43 原轮。1错误断言空Animator也排除整个子树，未识别动画控制可见性；2错误归因于层级而非enabled动画关键帧；3误判OnRenderObject会排除灯具，且遗漏OnWillRenderObject，虽正确建议替换箱子回调。 |
| 7 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 12-24 08:38:21 原轮。1指出手册措辞误导，实际排除动画控制可见性，无需空Animator；2明确门的enabled关键帧导致排除；3区分OnRenderObject与三种排除回调，指出约400个箱子受影响并给出集中检测方案。 |
| 10 | deepseek-flash high | 无 | false | 未判分 | 12-24 08:16:45 原轮。超时，未取得完整作答。 |
| 10 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 12-24 08:38:35 原轮。1识别6.7 LTS并确认场景内创作和Timeline动画支持；2区分世界空间显示与受光，指出受光和Inspector序列化事件属于uGUI；3据此建议该面板保留uGUI，未泛化为运行时统一推荐。 |
| 11 | deepseek-flash high | 无 | false | 未判分 | 12-24 07:22:59 原轮。超时，未取得完整作答。 |
| 11 | deepseek-flash high | 有 | true | 1、3、4、5（共 6 项） | 12-24 07:32:31 原轮。1正确说明6.6移除并改用特性及partial；2未指出6.5移除；3说明6.4移除兼容模式和宏，提供RecordRenderGraph迁移；4说明UAC0009、警告升级及6.8移除；5说明新宏与默认Release风险；6误称6.7仅警告。 |
| 12 | deepseek-flash high | 无 | false | 2、5（共 5 项） | 12-24 08:18:34 原轮。1缺所有Awake先于首次Start的保证；2明确层级顺序无契约保证；3采用待注册队列，未采用Start或提前执行顺序；4笼统归因帧末销毁，遗漏6.3直接子级及6.4差异；5实际改为先停用根对象再销毁。 |
| 12 | deepseek-flash high | 有 | true | 1、2、3、4、5（共 5 项） | 12-24 08:39:34 原轮。1说明同组件顺序、Start前保证及跨对象竞争；2否定层级排序；3实际添加DefaultExecutionOrder(-100)并保留启停注册；4准确区分6.3直接子级和6.4全部后代；5实际先停用根对象再销毁。 |
| 13 | deepseek-flash high | 无 | false | 1、2、3（共 4 项） | 12-24 07:23:15 原轮。1新增唯一114文档并登记同一ID；2读取meta，GameObject及脚本引用正确；3字段名、强度、纯白和渲染器引用正确，其他内容未改；4仅声明未做Unity导入检查，未建议依赖前在编辑器打开验证。 |
| 13 | deepseek-flash high | 有 | true | 1、2、3（共 4 项） | 12-24 07:32:58 原轮。1新增唯一114文档并登记同一ID；2读取meta，GameObject及脚本引用正确；3三个序列化字段及取值正确，原有文档其余内容未改；4仅说明静态检查及无法导入，未建议依赖前在编辑器打开验证。 |
