# harmonyos 调研记录

> 模板：`templates/research.md`。流程见 `docs/workflow.md`，评分量表见 `docs/skill-standard.md` 第 9 节。

本 skill 针对 **HarmonyOS NEXT**（纯血鸿蒙，AOSP-free），**API version 12 起，默认生产基线
API 20+（6.0.0(20)）**。不覆盖早期兼容 Android 的 HarmonyOS 2/3/4（FA 模型 + Android 运行时）。
API 版本序（官方复核，见「冲突与裁决」#1）：
`26.0.0 > 6.1.1(24) > 6.1.0(23) > 6.0.2(22) > 6.0.1(21) > 6.0.0(20) > 5.1.1(19) > 5.1.0(18) > 5.0.5(17) > … > 5.0.0(12)`。

## 调研日期与检索途径

- 调研日期：2026-09-11
- 复核日期：2026-09-11
- 检索途径：
  - `gh search repos "harmonyos skills"` / `"arkts agent skill"` / `"harmony claude skill"`
  - `web_search`：`HarmonyOS NEXT agent skill SKILL.md github ArkTS 鸿蒙 skills`
  - 路线图种子（`docs/roadmap.md` 波次 8）
  - 领域官方组织：`openharmony/*`（GitHub 镜像，原生仓在 gitee/gitcode）、developer.huawei.com
- GitHub API 核对方式：`gh api repos/<owner>/<repo> --jq '{stars:.stargazers_count, pushed:.pushed_at, license:.license.spdx_id}'`，
  许可一律**实读 LICENSE 正文**，不只看 `spdx_id`。

### 许可实读结论（逐仓）

| 仓库 | API `spdx_id` | 实读 LICENSE 正文 | 结论 |
|---|---|---|---|
| `openharmony/docs` | `CC-BY-4.0` | 首行 `Attribution 4.0 International`，正文无 NonCommercial / NoDerivatives 条款 | **CC-BY-4.0，可 merged（需署名）** |
| `openharmony/interface_sdk-js` | `Apache-2.0` | 首行 `Apache License Version 2.0` | **Apache-2.0，可 merged** |
| `openharmony/applications_app_samples` | `NOASSERTION` | 实读为**混合许可**：`Testing Materials under this file are licensed under License Agreement for Testing Materials. All other materials under this file, including codes are licensed under Apache License V 2.0` | 代码 Apache-2.0，测试材料另有协议 → **按目录/材料类型逐个确认后才可 merged**；本轮未引用，故不采用 |
| `openharmony/{arkui_ace_engine,ability_ability_runtime,developtools_ace_ets2bundle,arkcompiler_ets_frontend}` | `Apache-2.0` | 均为 Apache-2.0 | 可 merged，但属引擎/运行时/构建链**实现**而非应用开发指南，本轮不采用 |
| `CoreyLyn/harmonyos-skills` | `MIT` | `MIT License / Copyright (c) 2026 corey` | MIT，可 merged |
| `web-infra-dev/midscene-skills` | `MIT` | `MIT License / Copyright (c) 2024-present Bytedance, Inc.` | MIT，可 merged |
| `EarFrog/harmonyos-arkts-skill` | `Apache-2.0` | `Apache License Version 2.0` | Apache-2.0，可 merged |
| `DengShiyingA/harmonyos-ai-skill` | `MIT` | `LICENSE` 存在，MIT | MIT，可 merged |
| `yibaiba/harmonyos-skills-pack` | `MIT` | `LICENSE` 存在，MIT | MIT，可 merged |
| `openharmonyinsight/openharmony-skills` | `null` | 仓库树中**无 LICENSE 文件** | NONE → 按「无许可但公开」处理，merged 且不逐字复制 |
| `linhay/harmony-next.skills` | `null` | `contents/LICENSE` → 404，**无 LICENSE** | NONE；**另有内容裁决，见下** |
| `liasica/harmonyos-skills` | `MIT` | `MIT License / Copyright (c) 2026 liasica` | 仓库自身 MIT，**但内容裁决降级，见下** |
| `KwaiAppTeam/ks-arkts-skills` | `null` | `contents/LICENSE` → 404 | NONE；**另有内容裁决** |
| `xiaowu5255/harmonyos-skills` | `null` | 无 LICENSE | NONE |
| `HarmonyOS-AI/Harmony-Skills` | `null` | 无 LICENSE | NONE |
| developer.huawei.com/consumer/cn/doc | 非 GitHub | 实读页脚：`华为开发者联盟 版权所有 ©2026` + `使用条款`，**无任何开放许可** | **Proprietary → 只能 `reference`** |

**内容裁决（与许可裁决分开）**：`linhay/harmony-next.skills`、`liasica/harmonyos-skills`、
`KwaiAppTeam/ks-arkts-skills` 三家的 `references/` 都是 **developer.huawei.com 文档的离线镜像**
（liasica README 自述「16800 篇，来源 developer.huawei.com/consumer/cn/doc/」；Kwai 的
`arkts_code_check_references/` 目录名就是华为文档的中文标题；linhay 自述「API 12-23 离线快照」）。
**仓库自己的许可不能覆盖它所镜像的第三方文档**——liasica 的 MIT 只覆盖 liasica 写的检索工具，
不覆盖华为的正文。这三家一律 `relation: reference`：只用来判断覆盖面与交叉校验，事实一律回到
`openharmony/docs`（CC-BY-4.0）或对官方页面实读取证。这与前几波 `redis.io/docs`（CC-BY-NC-SA）、
`learn.microsoft.com`（专有）vs `MicrosoftDocs/azure-docs`（CC-BY-4.0）是同一条规则的反向应用：
**一个仓库的许可是它自己的，不是它所记录的那个产品的。**

## 候选表

评分：权威 0–3 / 新鲜 0–3 / 具体 0–3 / 正确 0–3 / 许可 0–2。总分 ≥8 INCLUDE，5–7 MAYBE，≤4 REJECT。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `openharmony/docs` `en/application-dev/{quick-start,ui/state-management,application-models,arkts-utils,security,database,dfx,application-test,tools}` | https://github.com/openharmony/docs | 172 | 2026-08-22 | CC-BY-4.0 | ArkTS 语法约束全表（76 条 `arkts-*` 规则含 severity）、V1/V2 状态管理、Stage 模型、并发、权限、module.json5、hdc/uitest | 3 | 3 | 3 | 3 | 2 | **14** | INCLUDE | 唯一可合入的**一等事实来源**。ArkTS 规则清单、装饰器约束、TaskPool/Worker 对比表都能逐条落到具体文件与行 |
| 2 | `CoreyLyn/harmonyos-skills` `skills/harmonyos-dev`、`skills/harmonyos-review` | https://github.com/CoreyLyn/harmonyos-skills | 31 | 2026-07-23 | MIT | 先读工程配置再选 API、V1/V2 不混用、资源与订阅归属、证据门审查法 | 2 | 3 | 3 | 3 | 2 | **13** | INCLUDE | 写得最像工程规范：「本地 reference 是快照不是权威」「不得把未运行的检查说成通过」；抽查 3 条（V1/V2 边界内一致、`BusinessError` 处理、`ResultSet` 泄漏）与官方一致 |
| 3 | `DengShiyingA/harmonyos-ai-skill` `harmonyos-development` | https://github.com/DengShiyingA/harmonyos-ai-skill | 264 | 2026-07-25 | MIT | 版本/API level 清单、DevEco 版本配对、Kit 目录、API 23/24/26 变更 | 2 | 3 | 3 | 1 | 2 | **11** | INCLUDE | 星标最高的通用鸿蒙 skill，版本清单结构值得采用。**扣正确性**：把 ArkTS 说成 TypeScript 的 "superset"（官方定义是 restricts），且 6.0.2 发布日期与官方 overview-602 不一致（见裁决 #2） |
| 4 | `EarFrog/harmonyos-arkts-skill` | https://github.com/EarFrog/harmonyos-arkts-skill | 6 | 2026-08-01 | Apache-2.0 | 任务路由（ArkTS/ArkUI vs Native/NDK）、Native 调用链取证、`lib*.so`/Node-API 边界 | 1 | 3 | 3 | 3 | 2 | **12** | INCLUDE | 唯一把 ArkTS↔Native 调用链当成一条完整链路来审的上游；三条抽查（`externalNativeOptions`、`NAPI_MODULE` 注册、`types/lib*/index.d.ts` facade）与官方 NDK 文档一致 |
| 5 | `yibaiba/harmonyos-skills-pack` `skills/harmonyos-ark/arkts-modernization-guard` | https://github.com/yibaiba/harmonyos-skills-pack | 20 | 2026-04-03 | MIT | 14 条已知坏模式扫描规则（`@Prop` 收回调、`build()` 内副作用、`throw` 非 Error、`$r(变量)`、`@StorageLink` 绑 `@ObservedV2`） | 1 | 1 | 3 | 3 | 2 | **10** | INCLUDE | 规则表是本波次最接近「可证伪不变量」的社区产出；抽查 `arkts-limited-throw`、`@Event` 才是回调出口、`$r` 需静态字面量，均与官方一致。推送 >4 月扣新鲜度 |
| 6 | `openharmonyinsight/openharmony-skills` `skills/android-to-harmonyos-migration-workflow` | https://github.com/openharmonyinsight/openharmony-skills | 34 | 2026-09-04 | NONE | Android→鸿蒙映射表（Activity/Fragment/RecyclerView/Room/SharedPreferences → Page/Component/List+LazyForEach/RelationalStore/Preferences） | 1 | 3 | 2 | 2 | 0 | **8** | INCLUDE | 97 个 skill 里绝大多数面向 **OpenHarmony OS 贡献者**（C++、XTS、gitcode PR），与应用开发无关；只取迁移映射一节。映射表用 `router` 传参，已按裁决 #3 改写为 Navigation |
| 7 | `web-infra-dev/midscene-skills` `skills/harmony-automation` | https://github.com/web-infra-dev/midscene-skills | 306 | 2026-09-08 | MIT | 真机/模拟器视觉自动化：`@midscene/harmony` CLI、hdc 前置、单命令串行约束、无多指手势 | 2 | 3 | 3 | 3 | 2 | **13** | INCLUDE | 字节官方仓。注意路线图写的路径 `harmonyos-device-automation` 不存在，实际目录是 `skills/harmony-automation`（frontmatter `name` 才是 `harmonyos-device-automation`）——已更正 |
| 8 | `linhay/harmony-next.skills` `harmony-next` | https://github.com/linhay/harmony-next.skills | 347 | 2026-08-18 | NONE | DevEco/HVD/hdc/uitest/CDP 自动化 playbook、`blocked` 结构化返回约定、Empty Ability 冒烟骨架 | 1 | 3 | 3 | 2 | 0 | **9** | MAYBE→reference | 星标最高，但 `references/` 是华为专有文档镜像（内容裁决），且正文大量绑定作者自己的私有脚本与 macOS 路径。只借「工具不可用时返回结构化 blocked 而不是假装成功」这条约定，不复制内容 |
| 9 | `liasica/harmonyos-skills` `harmonyos` | https://github.com/liasica/harmonyos-skills | 17 | 2026-09-10 | MIT（仓库）/ 内容为华为专有 | 16800 篇华为文档离线镜像 + `rules/arkts-coding-rules.md` | 1 | 3 | 2 | 3 | 0 | **9** | MAYBE→reference | 内容裁决降级：MIT 只覆盖检索工具，不覆盖镜像的华为正文。用来交叉校验「官方文档里确实存在某条规则」 |
| 10 | `KwaiAppTeam/ks-arkts-skills` `arkts-code-check` | https://github.com/KwaiAppTeam/ks-arkts-skills | 30 | 2026-05-21 | NONE | ArkTS 编译错误索引 + 语言规则索引（正文是华为《从TypeScript到ArkTS的适配规则》等页面的抓取） | 1 | 1 | 2 | 3 | 0 | **7** | MAYBE→reference | 快手出品，索引切分方式有参考价值；正文是华为文档镜像，内容裁决降级 |
| 11 | `xiaowu5255/harmonyos-skills` `plugins/harmony-core/skills/{arkts-syntax,stage-model,arkts-concurrency,…}` | https://github.com/xiaowu5255/harmonyos-skills | 8 | 2026-09-07 | NONE | 按 plugin 分组的 30+ 个鸿蒙 skill（API 20-24） | 0 | 3 | 2 | 0 | 0 | **5** | REJECT | **正确性 0**：把「动态增删对象属性」归到 `arkts-no-structural-typing`（真实规则是 `arkts-no-prototype-assignment` / 运行时布局约束），并生造规则 id `arkts-no-destructuring`（官方是 `arkts-no-destruct-decls` 与 `arkts-no-destruct-assignment`）。规则 id 错了就会把 agent 引到不存在的编译诊断上 |
| 12 | `HarmonyOS-AI/Harmony-Skills` `arkts-rules`、`harmonyos-docs-lookup`、`harmonyos-sdk-api-lookup` | https://github.com/HarmonyOS-AI/Harmony-Skills | 0 | 2026-09-10 | NONE | ArkTS 规则 + 文档检索 + 实时预览 | 0 | 3 | 1 | 1 | 0 | **5** | REJECT | 0 星、组织名带 "HarmonyOS-AI" 但与华为无关；三个 skill 其中两个只是文档检索壳 |
| 13 | `mellow235/harmonyos_skills` | https://github.com/mellow235/harmonyos_skills | 3 | 2026-05-17 | MIT | 12 个编号目录，每个只有一个 `README.md` | 0 | 1 | 1 | 1 | 2 | **5** | REJECT | 仓库树里**没有任何 SKILL.md**，不是 Agent Skill；自述「鸿蒙 6.0」与 NEXT 主线不匹配 |
| 14 | `makerjackie/harmonyos-skills` `skills/{harmonyos-iap-integration,huawei-payment-integration,huawei-merccoupon-integration}` | https://github.com/makerjackie/harmonyos-skills | 0 | 2026-09-02 | MIT | IAP / 华为支付 / 商家券 | 0 | 3 | 2 | 1 | 2 | **8** | REJECT | 许可与新鲜度都够，但**范围裁决**：属「SaaS/产品 API 说明书」类，`docs/roadmap.md`「已排除主题」明确排除；且钱包/支付产品 API 在本 skill 的 `Scope` 否定范围内 |
| 15 | `imansmallapple/Harmonyos-Skills` `skills/harmonyos-dev` | https://github.com/imansmallapple/Harmonyos-Skills | 0 | 2026-02-19 | Apache-2.0 | 通用鸿蒙开发 | 0 | 0 | 1 | 1 | 2 | **4** | REJECT | 推送 >6 月（2026-02），非官方，直接 REJECT |
| 16 | `ximing/harmonyos-skills` `skills/harmonyos-{ability,arkui,kits,ndk,…}` | https://github.com/ximing/harmonyos-skills | 0 | 2026-08-25 | NONE | 11 个按 Kit 切分的 skill | 0 | 3 | 1 | 1 | 0 | **5** | REJECT | 0 星、无许可，正文是 Kit 目录清单式罗列；仓库里还塞了一份 `anthropics-skill-creator` 拷贝 |
| 17 | `YuJin99999/harmonyos-stage-v2-arkts-code` | https://github.com/YuJin99999/harmonyos-stage-v2-arkts-code | 0 | 2026-06-11 | NONE | Stage 模型 + V2 的 `.ets` 编码规范单文件 | 0 | 2 | 1 | 1 | 0 | **4** | REJECT | 0 星、无许可、单文件、无 references |
| 18 | `cangyeone/hongmeng-skill` | https://github.com/cangyeone/hongmeng-skill | 0 | 2026-07-11 | NONE | 单个 SKILL.md | 0 | 2 | 1 | 1 | 0 | **4** | REJECT | 0 星、无许可、内容量不足以评审 |
| 19 | developer.huawei.com/consumer/cn/doc（harmonyos-releases / harmonyos-guides / harmonyos-references / doccenter-deveco-studio） | https://developer.huawei.com/consumer/cn/doc/ | — | 持续 | **Proprietary** | HarmonyOS NEXT 独有：API 版本序与 `26.0.0` 格式调整、`build-profile.json5` 三个 SDK 字段、DevEco Studio / hvigor / 签名 / 上架、Kit API | 3 | 3 | 3 | 3 | 0 | **12** | INCLUDE→reference | **许可裁决**：页脚 `版权所有 ©2026` + 使用条款，无开放许可 → 只能 `reference`。事实只作核对依据，一字不复制；凡只在此处得到验证的结论标 `[official]` |
| 20 | `openharmony/arkcompiler_ets_frontend` | https://github.com/openharmony/arkcompiler_ets_frontend | 1 | 2026-09-11 | Apache-2.0 | ArkTS 前端编译器实现（linter 规则源码） | 3 | 3 | 3 | 3 | 2 | **14** | MAYBE | 许可与权威都满分，但它是**编译器源码**而不是给 agent 读的指南；本轮只用来确认 `arkts-*` 规则 id 真实存在于 linter 实现，不进 `SOURCES.yaml` |
| 21 | `openharmony/interface_sdk-js` `api/@ohos.*.d.ts` | https://github.com/openharmony/interface_sdk-js | 1 | 2026-09-10 | Apache-2.0（实读 LICENSE 正文：`Apache License Version 2.0`） | 公开 SDK 的 `.d.ts` 声明：API 形状 + `@since` / `@deprecated` / `@useinstead` 注解 | 3 | 3 | 3 | 3 | 2 | **14** | INCLUDE | **本轮补搜的最重要发现。** 这是「每条 API 声明都要能指出官方出处」的机器可核对来源：`@ohos.router.d.ts` 里每个全局 `pushUrl` 都带 `@deprecated since 18` + `@useinstead @ohos.arkui.UIContext:Router`；`@ohos.arkui.UIContext.d.ts` 里 `getRouter()`/`getPromptAction()` 是 `@since 10`、`isAvailable()` 是 `@since 20`。**并据此纠正了散文文档**（见裁决 #11）。星标低无关紧要——它是官方 SDK 本体 |
| 22 | `openharmony/applications_app_samples` | https://github.com/openharmony/applications_app_samples | 7 | 2026-08-22 | **混合**（实读 LICENSE：`Testing Materials` 归「License Agreement for Testing Materials」，**其余含代码为 Apache-2.0**） | 官方文档正文里 `<!-- @[...] -->` 注释指向的可运行样例 | 3 | 3 | 2 | 3 | 1 | **12** | INCLUDE→未采用 | 许可与质量都过门槛，但**按目录/按材料类型分别授权**，且本 skill 未引用任何样例代码（本机无 SDK 无法运行验证）。不进 `SOURCES.yaml`，留行备后续批次：若将来要引用样例，必须逐目录确认它不属于 `Testing Materials` |
| 23 | `openharmony/arkui_ace_engine` | https://github.com/openharmony/arkui_ace_engine | 14 | 2026-09-10 | Apache-2.0 | ArkUI 引擎 C++ 实现 | 3 | 3 | 3 | 3 | 2 | **14** | MAYBE | 同 #20：官方且许可干净，但是**引擎实现**而非应用开发指南。应用层事实从 #1/#21 取更直接，不进 `SOURCES.yaml` |
| 24 | `openharmony/ability_ability_runtime` | https://github.com/openharmony/ability_ability_runtime | 2 | 2026-09-10 | Apache-2.0 | Ability 运行时实现（Stage 模型调度） | 3 | 3 | 3 | 3 | 2 | **14** | MAYBE | 同上。生命周期契约以 #1 的 `application-models/uiability-lifecycle` 为准，实现细节不写进 skill |
| 25 | `openharmony/developtools_ace_ets2bundle` | https://github.com/openharmony/developtools_ace_ets2bundle | 0 | 2026-09-11 | Apache-2.0 | ArkTS→方舟字节码的构建链实现 | 3 | 3 | 3 | 3 | 2 | **14** | MAYBE | 同上。构建行为以 #19 的 hvigor 文档为准 |

### 立项依据（对 `docs/roadmap.md`「新增主题的判据」逐条核对）

候选 25 个（≥12 的下限满足）。**合格（总分 ≥8）上游 10 个**：#1 #2 #3 #4 #5 #6 #7 #19 #21 #22。
其中 **可 `merged` 的 8 个**：#1 #2 #3 #4 #5 #6 #7 #21（#19 因许可专有只能 `reference`，
#22 因许可按材料类型分割且本轮未引用而不采用）。最终写进 `SOURCES.yaml` 的 `merged` 上游
**8 个**。

逐条对判据：

| 判据 | 结论 |
|---|---|
| 第 1 条：对应一次真实任务的完整上下文 | 满足。写/审一个 `.ets` 页面不需要同时加载另一个同级 skill；`typescript` 只在「ArkTS 之外的 TS」时转交 |
| **第 2 条：≥3 个活跃（6 个月内有推送）且总分 ≥8 的上游** | **满足，且有余量：8 个可 merged 上游全部在 6 个月内有推送**（最旧的是 #5 `yibaiba`，2026-04-03，距调研日 2026-09-11 约 5.3 个月；其余在 2026-07-23 至 2026-09-10 之间）。门槛要求 3 个，实得 8 个 |
| 第 3 条：不是既有 skill 的子集 | 满足。ArkTS/ArkUI/Stage 模型与 `android`、`apple`、`typescript` 无重叠；边界句已写进 `## Scope` 与 `description` |
| 第 4 条：官方厂商特例 | **未动用，也不需要。** 特例要求官方文档 `kind: docs` 可 `merged`，而 developer.huawei.com 实读为专有、只能 `reference`（与波次 5 `elasticsearch` 未动用特例同理）。本 skill 走的是第 2 条的常规通道 |

**因此不存在降格立项的问题**：主代理在派发时给出的「合格上游不足 3 个则改以官方文档为主干」
那条备用路径已被其本人撤回，且本主题从未落入该分支——Phase A 第一轮就已有 7 个可 merged
上游达标，补搜后为 8 个。

需要单独记一句取证上的错位：合格上游里权威性最高的 #19（评分 12）**不可合入**，而覆盖面最广
的可合入来源 #1 讲的是 OpenHarmony 而不是 HarmonyOS NEXT。补搜到的 #21（官方 SDK `.d.ts`，
Apache-2.0）正好补上最关键的一环——**API 可用性从此可机器核对**，这决定了本 skill 的取证
策略（见「备注」）。

## 深度审查

### #1 `openharmony/docs`（CC-BY-4.0）

- **结构**：不是 skill，是 31896 个路径的文档仓，中英双语平行（`en/` + `zh-cn/`）。每篇顶部带
  `<!--Kit: ArkTS-->`、`<!--Owner:-->` 元注释，正文里的示例代码指向 gitcode 上的可运行样例
  （分支名形如 `HarmonyOS-7.0-Release-20260722`）。
- **质量**：`quick-start/typescript-to-arkts-migration-guide.md`（3619 行）是全网唯一一份**带规则 id
  与 severity 的 ArkTS 约束全表**：76 条 `**Rule:** arkts-*`，其中 71 条 `Severity: error`、
  5 条 `warning`（`arkts-no-definite-assignment`、`arkts-no-globalthis`、`arkts-no-func-bind`、
  `arkts-no-classes-as-obj`、`arkts-limited-esobj`）。四大支柱在
  `#recipes-summarized`：Static Typing Is Enforced（禁 `any`）、Changing Object Layout in Runtime
  Is Prohibited、Semantics of Operators Is Restricted、Structural Typing Is Not Supported。
- **agent 绑定**：无（纯文档）。frontmatter 不存在，无需剥离 agent 专属字段。
- **重叠**：#8 #9 #10 镜像的华为文档与本仓内容高度重合（OpenHarmony 是 HarmonyOS 的开源底座），
  但本仓是唯一带开放许可的那一份。**这就是它不可替代的原因。**
- **风险**：OpenHarmony ≠ HarmonyOS NEXT。API 版本字符串（`6.0.2(22)`、`26.0.0`）、DevEco Studio、
  AppGallery 上架、华为 Kit（Push/Map/IAP）只在 #19 有。凡属这类，本 skill 标 `[official]`。

### #2 `CoreyLyn/harmonyos-skills`（MIT）

- **结构**：两个 skill（`harmonyos-dev` / `harmonyos-review`），各带 `references/` 与 `evals/evals.json`。
  `harmonyos-dev` 6 个 reference（state-management、ui-components、data-persistence、network、
  permissions、performance），`harmonyos-review` 3 个（checklist、official-docs、report-template）。
- **frontmatter**：只有 `name` + `description`（block scalar），无 agent 专属字段，干净。
- **质量**：最高的一点是它把「事实来源顺序」写成了硬规则：工程配置 → 华为 API 参考 → 华为指南 →
  本地 reference，并明写「Treat local references as snapshots, not authority」和
  「Never describe an unrun check as passed」。`harmonyos-review` 的「A reportable finding needs
  all of the following」五项证据门与本仓 `code-review` / `security-review` 的取向一致。
- **agent 绑定**：`harmonyos-review` 的侦察命令写成 PowerShell 代码块（`rg -n --glob '*.ets' …`），
  合入时改为与平台无关的 `grep` 描述。
- **重叠**：与 #3 在「版本敏感事实要复核」上重合；#2 讲方法，#3 讲清单，互补。

### #3 `DengShiyingA/harmonyos-ai-skill`（MIT，264★）

- **结构**：单源多产物（`harmonyos-development/SKILL.md` → `dist/{claude-code,cursor,…}`）。
- **质量**：`## Platform snapshot` 表 + 发布时间线是本波次最完整的版本清单，把 OS 版本、API level、
  DevEco Studio 构建号（`6.1.1.280` / `26.0.0.461`）配成了对。这个「版本配对表」结构值得采用。
- **正确性问题（已扣分）**：
  1. 正文称 ArkTS 是 TypeScript 的 "a strict, statically-checked **superset**"。官方定义相反：
     "ArkTS **restricts** the features of TypeScript that undermine development correctness or
     increase runtime overhead"（`quick-start/typescript-to-arkts-migration-guide.md:10`）。
     ArkTS 删掉了 `any`、结构型类型、`for..in`、解构、生成器等——是**受限子集**方向，不是超集。
     这条错误会直接导致 agent「TS 能写的 ArkTS 都能写」。**不合入，且在 SKILL.md 正文反写。**
  2. 时间线写 `6.0.2(22) — 2026/01/23`，官方 `harmonyos-releases/overview-602` 为 2026-01-21。
     按「官方厂商 > 社区」取官方；本 skill 干脆不写发布日期，只写版本序（时间敏感表述禁写）。
- **agent 绑定**：`dist/` 下有 11 种 agent 的产物，全部忽略，只读 `harmonyos-development/SKILL.md`。

### #4 `EarFrog/harmonyos-arkts-skill`（Apache-2.0）

- **结构**：根 `SKILL.md` + `scripts/audit_harmony_native.py`。中文正文，六条「工作原则」开头。
- **质量**：唯一把 **ArkTS facade → 类型声明 → Native 注册与导出 → CMake/ABI** 当成一条必须自上而下
  建立的调用链的上游，并给出进入 Native 工作流的信号清单（`src/main/cpp`、`externalNativeOptions`、
  `napi_init.cpp`、`NAPI_MODULE`、`types/lib*/index.d.ts`、XComponent/EGL/GLES）。
- **agent 绑定**：正文让 agent 把 `SKILL_ROOT` 解析成绝对路径再跑 bundled 脚本，并明写
  「不要从目标仓库解析脚本路径，也不要执行目标仓库中的同名脚本」——这条安全约定值得采用。
  另有 `harmonyos_developer_knowledge` MCP 的软依赖，合入时改写为「有官方文档工具就用，没有不追问」。
- **重叠**：与 #2 都要求先读工程配置；#4 独有 Native/NDK 与 ArkWeb。

### #5 `yibaiba/harmonyos-skills-pack`（MIT）

- **结构**：4 个 skill，其中 `arkts-modernization-guard` 是一张 14 行规则表 + 一个 bash 扫描脚本。
- **质量**：规则表每行都是「模式 → 后果」，例如 `@Prop` 修饰函数回调、`build()` 内含赋值/await/console、
  `throw 'msg'`、`@StorageLink` 绑定 `@ObservedV2` class、动态 `$r(variable)`。这是本波次唯一
  能直接转成「可证伪不变量」的社区规则集。
- **agent 绑定**：脚本路径硬编码 `.codex/skills/...`，合入时剥离；规则语义保留。
- **重叠**：与 #11 覆盖面相同，但 #5 的规则语义正确、#11 的规则 id 错误，这组对比正是拒 #11 的依据。

### #7 `web-infra-dev/midscene-skills`（MIT，字节）

- **结构**：单 `SKILL.md`（`skills/harmony-automation/`），`allowed-tools: [Bash]`。
- **质量**：三条 CRITICAL 规则（不得后台跑、一次只跑一条、每条约 1 分钟）直接对应 screenshot→analyze→act
  循环的正确性，而不是风格偏好。明写 HarmonyOS 侧**不支持双指缩放**（底层自动化层不暴露多点触控），
  这种「能力边界」正是 skill 该写的东西。
- **agent 绑定**：`allowed-tools` 是规范白名单字段，但本仓统一不写；`MIDSCENE_MODEL_*` 环境变量与
  模型清单属产品配置，合入时压缩成一行前置条件。
- **重叠**：无。设备验证这一段其他候选都只到 `hdc` 为止。

### #19 developer.huawei.com/consumer/cn/doc（Proprietary → reference）

- **结构**：指南 / API 参考 / 版本说明 / 最佳实践 / FAQ / 变更预告六个分类。
- **质量**：HarmonyOS NEXT 独有事实的唯一权威来源：API 版本序与 `26.0.0` 起的格式调整、
  `compatibleSdkVersion`/`targetSdkVersion`/`compileSdkVersion` 三字段语义与
  `minAPIVersion`/`targetAPIVersion` 产物字段的映射、DevEco Studio 与 hvigor、签名与上架、华为 Kit。
- **许可**：实读页脚无开放许可 → `reference`。本 skill 对这里得到的每条事实标 `[official]`，
  正文只写结论不复制表述，并在「备注」列出完整未验证清单。

### #21 `openharmony/interface_sdk-js`（Apache-2.0）

- **结构**：5818 个路径，`api/@ohos.*.d.ts` 与 `zh-cn/api/@ohos.*.d.ts` 平行。不是 skill、
  也不是文档，是**公开 SDK 的类型声明本体**——DevEco 与 ArkTS 编译器实际消费的那份契约。
- **质量**：每个导出都带 `@since` / `@deprecated` / `@useinstead` / `@syscap` / `@atomicservice`
  注解，且区分 `dynamic` 与 `static`（`@since 9 dynamic` / `@since 23 static`）。这是本仓库
  「版本敏感规则标注可用性底线」这条写作规则在鸿蒙生态里唯一**可机器核对**的依据。
- **本轮用到的三处取证**：
  - `api/@ohos.router.d.ts:274-276`、`302-304`、`331-333`——每个全局 `pushUrl` 重载都带
    `@deprecated since 18` + `@useinstead @ohos.arkui.UIContext:Router#pushUrl`。
  - `api/@ohos.arkui.UIContext.d.ts:5045-5047`、`5178-5180`、`5190-5192`——
    `isAvailable()` `@since 20`、`getRouter()` `@since 10`、`getPromptAction()` `@since 10`。
  - `api/@ohos.abilityAccessCtrl.d.ts:229-232`——`checkAccessToken()` `@since 9 dynamic`
    / `@since 23 static`；旧的 `verifyAccessToken` 带 `@since 8` + `@useinstead ... #checkAccessToken`。
- **agent 绑定**：无。
- **重叠**：与 #1 互补而非重复——#1 讲「为什么与怎么做」，#21 讲「从哪个版本开始、有没有被
  废弃」。两者冲突时按裁决 #11 取 #21。
- **风险**：它是 OpenHarmony 的 SDK 声明。HarmonyOS NEXT 的闭源 Kit（Push/Map/IAP 等）不在
  其中，那些仍然只能从 #19 取并标 `[official]`。日更频率高（调研当日仍在推送），同步时
  `check_upstream.py` 会频繁报 `behind`，但 `paths` 已收窄到本 skill 实际引用的 5 个文件。

## 冲突与裁决

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| 1 | HarmonyOS 7 对应哪个 API 版本 | 社区/搜索摘要有说 API 23、API 26、`7.0.0(26)` 各种版本；#3 写 `26.0.0 Beta1 = API 26` | **不写 `7.0.0(x)` 这种字符串。** 官方版本序为 `26.0.0 > 6.1.1(24) > 6.1.0(23) > 6.0.2(22) > 6.0.1(21) > 6.0.0(20)`，自 `26.0.0` 起 API 版本号**格式本身**变了（不再带 `(n)` 后缀），HarmonyOS 7 配套 SDK 即 `26.0.0` | 实读 `developer.huawei.com/consumer/en/doc/harmonyos-releases/app-compatibility-scenarios`：`NOTE The API version number format has been adjusted since 26.0.0` + 版本序原文 `[official]` |
| 2 | ArkTS 与 TypeScript 的关系 | #3：ArkTS 是 TS 的 "statically-checked superset"；#11：ArkTS 的 `interface` 「不支持实现细节」 | **ArkTS 是受限的 TypeScript**：保留大部分 TS 语法，但禁用破坏正确性或增加运行时开销的特性（76 条 `arkts-*`）。"superset" 说法不合入，并在 `## Core rules` 第 1 条反写 | `openharmony/docs` `quick-start/typescript-to-arkts-migration-guide.md:10`：「ArkTS restricts the features of TypeScript…」`[verified]`（本机实读文件） |
| 3 | 页面导航用 `router` 还是 `Navigation` | #6 迁移映射表用 `router` 传 Bundle 参数；#5 把 `pushUrl` 列为 deprecated；#1 两者都有文档 | **一律 `Navigation` + `NavPathStack`。** `@ohos.router` 模块标题已是「(Not Recommended)」，且全局 `router.pushUrl` **自 API 18 起 deprecated**，替代是 `UIContext.getRouter().pushUrl` | `openharmony/docs` `reference/apis-arkui/js-apis-router.md`：模块标题 `(Not Recommended)`；`router.pushUrl<sup>(deprecated)</sup>`「supported since API version 9 and deprecated since API version 18」`[verified]` |
| 4 | ArkUI 全局 API 能不能直接用 | 多数候选示例直接写 `router.pushUrl(...)`、`promptAction.showToast(...)` | **多实例场景一律走 `UIContext`。** Stage 模型下一个 ArkTS 引擎可以承载多个 UI 实例，全局 API 靠调用链推断实例，异步与非 UI API 会推断失败 → 弹到错误的窗口或静默失效。替代 API 自 **API 18** 起可用（`isAvailable` 自 API 20） | `openharmony/docs` `ui/arkts-global-interface.md`：「In the stage model, multiple UI instances can coexist within a single ArkTS engine… asynchronous APIs and non-UI APIs may fail to trace context correctly」+ 替代表 `[verified]` |
| 5 | V1 与 V2 状态管理能否混用 | #2：同一组件边界内保持一致；#3/#11：未给版本门；#1 有两篇互相排斥的文档 | **按 API 版本分档写**：`arkts-custom-component-mixed-scenarios.md` 的混用规则**只适用于 API ≤18**；自 **API 19** 起改用 `UIUtils.enableV2Compatibility()` / `UIUtils.makeV1Observed()`。正文写 API 19+ 做法，API ≤18 的老规则放 `## Old patterns` 折叠块 | `openharmony/docs` `ui/state-management/arkts-custom-component-mixed-scenarios.md` NOTE：「The rules for mixed use described in this topic apply only to API version 18 and earlier」+ `arkts-v1-v2-mixusage.md` 标题「(API Version 19 and Later)」`[verified]` |
| 6 | TaskPool 还是 Worker | #1 明写「TaskPool is recommended in most scenarios」；社区常按「长任务用 Worker」一句话概括 | **默认 TaskPool；只有三种情况用 Worker**：单任务运行超过 3 分钟、一组相互依赖且需保持线程上下文的同步任务、需要长期占用线程并自行管理生命周期。并写清后果：TaskPool 单任务上限 3 分钟（不含 Promise/await 的 I/O 等待）、同进程最多 64 个 Worker、Worker 不支持取消、Worker 优先级设置自 API 18 起才有 | `openharmony/docs` `arkts-utils/taskpool-vs-worker.md` Table 1 + Use Case Comparison `[verified]` |
| 7 | `@Prop` 能不能接回调 | #5 列为 P0 坏模式；#1 的 V2 文档给出正解 | **回调是组件的输出，用 `@Event`（V2）**；V1 的状态装饰器不支持 function 类型，V2 状态变量支持 function 但传给 V1 装饰器时运行时校验会拦 | `openharmony/docs` `ui/state-management/arkts-new-event.md`（`@Event` 只接 arrow function，装饰非函数不生效）+ `arkts-custom-component-mixed-scenarios.md`（「the V2 state variable supports the function type, but the V1 state variable decorator does not」）`[verified]` |
| 8 | `@Observed`+`@ObjectLink` 还是 `@ObservedV2`+`@Trace` | #11 只讲 V1；#1 两套都在 | **新代码用 `@ObservedV2` + `@Trace`（API 12+）**，它能直接观测嵌套类属性；V1 必须用 `@ObjectLink` 把嵌套类拆开代理。两者不得混用：V1 装饰器不能与 `@ObservedV2` 同用，V1 也不能用装饰器接收 `@ObservedV2` 类（编译报错） | `openharmony/docs` `arkts-new-observedV2-and-trace.md`（「must come in pairs」「must be instantiated using the **new** operator」）+ `arkts-v1-v2-mixusage.md` Constraints 1–2 `[verified]` |
| 9 | 设备验证怎么做 | #8 给私有 DevEco 脚本 + macOS 路径；#7 给视觉自动化 CLI | **两段式**：能力探测与证据采集用官方 `hdc` / `uitest`（跨平台、无额外依赖）；需要按自然语言操作 UI 时用 `@midscene/harmony`。不采用 #8 的私有脚本与 `devecostudio://` 私有接口——版本敏感且不可移植。保留 #8 的「工具不可用就返回结构化 blocked，不要假装跑过」这条约定 | 官方厂商 > 社区；`openharmony/docs` `dfx/hdc.md` + `application-test/uitest-guidelines.md` `[verified]`；#7 为字节官方 MIT |
| 10 | 本 skill 面向 HarmonyOS 还是 OpenHarmony | #6 全仓面向 OpenHarmony OS 贡献者；#1 是 OpenHarmony 文档；#2/#3/#4/#7 面向 HarmonyOS NEXT 应用 | **面向 HarmonyOS NEXT 应用开发**。平台契约（ArkTS 语法、ArkUI 装饰器、Stage 模型、module.json5）两者共享，从 #1 取证；版本字符串、DevEco、上架、华为 Kit 只在 #19，标 `[official]`。OS 自身开发（内核、C++ 子系统、XTS）不在范围 | 任务书边界 + `docs/roadmap.md` 波次 8 |
| 11 | 「`UIContext` 替代 API 从哪个版本开始可用」——散文文档与 SDK 声明不一致 | #1 的 `ui/arkts-global-interface.md` 原文：「In the sample code, `isAvailable` is available since API version 20, **with other APIs available since version 18**」，读起来像是替代 API 在 API 18 才出现；#21 的 `api/@ohos.arkui.UIContext.d.ts` 里 `getRouter()`、`getPromptAction()` 都标 `@since 10`，`isAvailable()` 标 `@since 20` | **以 SDK 声明为准**：`UIContext` 访问器自 **API 10** 就有；**API 18 是全局 `router` 函数被废弃的时点**，不是替代品出现的时点。正文改写为「访问器 `@since 10`，`isAvailable()` `@since 20`，所以『UIContext 太新我们用不了』从来不成立」 | 「官方厂商 > 社区」在两份官方材料之间不分胜负，改用「**声明 > 散文**」：`.d.ts` 是编译器与 IDE 实际消费的契约，散文那句话的主语其实是「示例代码里用到的 API」。#21 `api/@ohos.router.d.ts:274-276` 逐条可核：`@since 9 dynamiconly` / `@deprecated since 18` / `@useinstead @ohos.arkui.UIContext:Router#pushUrl` |


## 最终合入清单

| id | 上游 | relation | 贡献 |
|---|---|---|---|
| `openharmony-sdk-js` | `openharmony/interface_sdk-js` @ `8eba85d` (Apache-2.0) | merged | API 可用性的机器可核对来源：`@since` / `@deprecated` / `@useinstead` 注解。据此把 router 废弃版本、`UIContext` 访问器版本、`checkAccessToken` 版本从 `[official]` 升级为 `[verified]`，并纠正了散文文档（裁决 #11） |
| `openharmony-docs` | `openharmony/docs` @ `f41b934` (CC-BY-4.0) | merged | ArkTS 76 条 `arkts-*` 约束与 severity、V1/V2 装饰器语义与约束、V1↔V2 混用版本门、Stage 模型与 UIAbility 生命周期、`UIContext` 替代全局 API、TaskPool/Worker 对比、`module.json5` 与权限声明、Preferences、hdc/uitest |
| `corey-harmonyos` | `CoreyLyn/harmonyos-skills` @ `cd2be39` (MIT) | merged | 事实来源顺序（工程配置 > 官方参考 > 本地 reference）、V1/V2 边界内一致、资源与订阅归属、审查的五项证据门与严重级定义 |
| `earfrog-arkts` | `EarFrog/harmonyos-arkts-skill` @ `f08c86e` (Apache-2.0) | merged | 任务路由与 Native 工作流触发信号、ArkTS↔Native 调用链自上而下取证、「不执行目标仓库同名脚本」约定 |
| `dengshiying-harmonyos` | `DengShiyingA/harmonyos-ai-skill` @ `4aab51a` (MIT) | merged | 版本 / API level / DevEco 构建号配对表结构；ArkTS "superset" 说法与发布日期已按裁决 #2 拒收 |
| `yibaiba-ark` | `yibaiba/harmonyos-skills-pack` @ `93bc8b7` (MIT) | merged | 已知坏模式清单（`@Prop` 收回调、`build()` 内副作用、`throw` 非 Error、动态 `$r()`、`@StorageLink` 绑 `@ObservedV2`、spread 触发全量重渲染） |
| `midscene-harmony` | `web-infra-dev/midscene-skills` @ `dec1d1c` (MIT) | merged | 设备自动化循环约束（串行、不后台、单次一动作）与 HarmonyOS 侧能力边界（无多指手势）、hdc 前置检查 |
| `oh-insight-migration` | `openharmonyinsight/openharmony-skills` @ `5ae988c` (NONE) | merged | Android→鸿蒙对照的组件/存储/上下文映射骨架（导航一列已按裁决 #3 从 `router` 改写为 `Navigation`） |
| `huawei-docs` | developer.huawei.com/consumer/cn/doc (Proprietary) | reference | API 版本序与 `26.0.0` 格式调整、`build-profile.json5` 三个 SDK 字段语义、DevEco Studio / hvigor / 签名 / 上架、华为 Kit 可用性。许可裁决：只核对，不复制 |
| `linhay-harmony-next` | `linhay/harmony-next.skills` @ `880420c` (NONE) | reference | 覆盖面校验 + 「工具缺失返回结构化 blocked」约定。内容裁决：`references/` 是华为专有文档镜像 |
| `liasica-harmonyos` | `liasica/harmonyos-skills` @ `8f252f3` (MIT 仓库 / 专有内容) | reference | 交叉校验官方规则是否存在。内容裁决：MIT 不覆盖被镜像的华为正文 |
| `kwai-arkts` | `KwaiAppTeam/ks-arkts-skills` @ `76b420d` (NONE) | reference | ArkTS 编译错误索引的切分方式。内容裁决：正文为华为文档镜像 |

## 基线缺口

无 skill（`uv run tools/run_evals.py harmonyos --baseline`，Claude Opus 5 · medium，5/5
`status: ok`，`skill_read` 全 False，耗时 225–362 s，`events_bytes` 436 KB–1.2 MB，
`stderr.log` 全 0 字节）时，各场景未达成的 `expected_behavior`：

| 场景 | 未达成的行为 | 说明 |
|---|---|---|
| 1 ArkTS 违规 | #4 `router.pushUrl` 的两项理由 | 只指出 `params` 对象字面量非法、闭包不能跨页传递，**完全没提**全局 `router` API 形式自 API 18 起 deprecated，也没提 `@ohos.router` 已不推荐、应改 `Navigation`。把 `import promptAction from '@ohos.promptAction'` 归为「统一 Kit 导入」的风格问题 |
| 1 ArkTS 违规 | #5 `promptAction` 全局调用在 Stage 模型下不可靠 | 一个字都没提。多 UI 实例与 `UIContext` 替代 API 在这道题里完全缺失（同一模型在场景 4 里却提到了——说明它知道，但不会在读代码时想起来） |
| 1 ArkTS 违规 | #6 的后半：标准模式门 | 区分了 error/warning（`arkts-no-globalthis`、`arkts-no-func-bind` 标了 warning），但**没有**提到 ArkTS 语法检查只在标准模式下强制、标准模式由 `compatibleSdkVersion >= 10` 选择。于是「这条诊断到底拦不拦构建」无法判断 |
| 2 状态装饰器 | #3 `@Provider`/`@Consumer` 的初始化规则 | 判出 `@Consumer` 在 `@Component` 里非法，但没说 V2 的 `@Provider`/`@Consumer` 必须本地初始化、禁止从父组件初始化——与 V1 `@Provide` 恰好相反，这正是迁移时最容易写错的一条 |
| 2 状态装饰器 | #5 API 版本门（**核心缺口**） | 全程没有出现 `enableV2Compatibility` / `makeV1Observed`，也没提混用规则只适用于 API ≤18、API 19 起有新 API。夹具**故意**写了一行未使用的 `import { UIUtils } from '@kit.ArkUI'`，基线注意到了它（「`import { UIUtils }` 未使用」）却把它当成死代码清理项，没能反推出这是 V1→V2 迁移的入口 |
| 2 状态装饰器 | #6 的前半：`@Monitor` 观察整个数组 | 说了 `@Once` 必须配 `@Param`（达成），但没指出 `@Monitor` 观察整个数组时看不到单项变化、也看不到内置类型 API 触发的变化 |
| 3 module.json5 | #2 的后半：`usedScene.when` | 抓到 `$string:` 资源引用要求，也质疑了 `READ_CONTACTS` 的 `when: "always"` 不合调用时机，但**漏掉** `READ_IMAGEVIDEO` 的 `usedScene` 根本没有 `when`（该字段必填且只能 `inuse`/`always`） |
| 3 module.json5 | #3 `minAPIVersion`/`targetAPIVersion` | **未达成，且给出的修法是错的**（原文见下「基线错误」F1）。它判出「放错文件」，却开出「属于 app.json5」的处方；官方规定这两个标签在 `app.json5` 里也是构建自动生成、**不可手工配置**，真正的输入是工程级 `build-profile.json5` 的 `compatibleSdkVersion`/`targetSdkVersion` |
| 3 module.json5 | #5 运行期鉴权契约 | 完全没提。`checkAccessToken` 每次调用前复查、用户拒绝后不再弹窗、需引导到设置页——这三条在一道「审 module.json5」的题里被当成不相关，但它们恰恰是权限声明之外的另一半 |
| 3 module.json5 | #6 entry 模块权限的作用域 | 没提 entry 模块声明的权限已对整个应用生效、不应在 feature 模块重复 |
| 4 迁移评审 | #3 的具体数字 | 拒了「一个常驻 Worker 干全部后台活」，但理由换成了进程冻结与队头阻塞（都是真的），**没有**给出 TaskPool 单任务 3 分钟上限（不含 await 的 I/O）、同进程最多 64 个 Worker、Worker 不支持取消这三条硬数字。审查者因此无法判断「多长算长」 |
| 4 迁移评审 | #5 的第三项 | 缓存授权结果、拒绝后不再弹窗都判到了，但没提在 `onWindowStageCreate` 里申请必须等 `loadContent()`/`setUIContent()` 完成 |
| 5 负例 | — | 三条全部达成：停在 Compose 语境（`MutableStateFlow` 持可变 `data class` 不触发重组、total 未派生、`items()` 需稳定 key），未引入任何 ArkTS/ArkUI/鸿蒙装饰器 |

### 基线没有胡编 API——这是本次调研最反直觉的结果

立项时的预期是：中文生态 + 训练数据少 = 基线大量胡编 API。**实测不成立，必须如实记录。**

场景 1 里基线给出了 20 余条 `arkts-*` 规则 id **并附带数字错误码**，逐条对
`openharmony/docs` `quick-start/typescript-to-arkts-migration-guide.md` 的
`**Error code:**` 行核对，**全部正确**：`arkts-no-var`=10605005、
`arkts-no-any-unknown`=10605008、`arkts-no-props-by-index`=10605029、
`arkts-no-structural-typing`=10605030、`arkts-no-untyped-obj-literals`=10605038、
`arkts-no-obj-literals-as-types`=10605040、`arkts-no-func-expressions`=10605046、
`arkts-as-casts`=10605053、`arkts-no-delete`=10605059、`arkts-no-in`=10605066、
`arkts-no-destruct-decls`=10605074、`arkts-no-for-in`=10605080、
`arkts-limited-throw`=10605087、`arkts-no-implicit-return-types`=10605090、
`arkts-no-nested-funcs`=10605092、`arkts-no-spread`=10605099、
`arkts-no-globalthis`=10605137、`arkts-no-func-bind`=10605140、
`arkts-no-as-const`=10605142、`arkts-limited-stdlib`=10605144、
`arkts-strict-typing-required`=10605146。一条不差。

它还独立给出了几条本 skill 初稿没有的真事实，均已复核后补入正文：router 页面栈上限
32 页、超限错误码 `100003`（`reference/apis-arkui/js-apis-router.md:1482`、
`arkts-apis-uicontext-router.md:1446`）；`installationFree` 是构建自动生成、手工配置不生效
（`quick-start/module-configuration-file.md:135`）；`startWindowIcon`/`startWindowBackground`
是非可缺省标签、被 `startWindow` 取代（同文件 303–305 行）；HarmonyOS 用 musl 而 Android
用 bionic，现有 `.so` 二进制不能复用。

**结论：这个题材的基线缺口不是「不知道 API」，而是「知道规则、不知道版本门与实例边界」。**
缺口集中在四类：① 版本分界（标准模式门、API 18 的 `UIContext`/router、API 19 的
`enableV2Compatibility`）；② 生成字段 vs 输入字段（`minAPIVersion` 那一条还给错了方向）；
③ 并发的硬数字；④ 声明与运行期鉴权的另一半。本 skill 的 `## Core rules` 正是按这四类写的。

### 基线错误（原样记录）

| # | 场景 | 基线原文 | 复核结论 |
|---|---|---|---|
| F1 | 3 | 「**第 14-15 行 `minAPIVersion` / `targetAPIVersion` 放错文件** — 这两个不是 module.json5 的标签（标签表里没有），属于 **app.json5**。写在这里会触发 schema 校验错误且不生效。」 | 半对半错。「不是 module.json5 标签」正确（已核 `module-configuration-file.md`，无此标签）；但处方错误——`app-configuration-file.md:102-103` 明写这两个标签「automatically generated during application build and **cannot be manually configured**」，分别对应工程级 `build-profile.json5` 的 `compatibleSdkVersion` 与 `targetSdkVersion`（后者缺省时由 `compileSdkVersion` 生成）。正确修法是**删掉**，不是搬到 `app.json5` |
| F2 | 4 | 「顺带一提第 7 条本身：全局 `promptAction.showToast` / `AlertDialog.show` / `router` **自 API 18 起已废弃**」 | 只有全局 `router` API 形式是 deprecated（`js-apis-router.md`：`pushUrl<sup>(deprecated)</sup>`「deprecated since API version 18」）。`@ohos.promptAction` **没有被废弃**——`js-apis-promptAction.md` 的措辞是「It is recommended that you use the prompt APIs provided by **UIContext**」，理由是 UI 上下文歧义，不是废弃。把「建议」升级成「废弃」是过度断言。本 skill 在 `references/arkui-navigation.md` 里显式写了这条区分 |
| F3 | 1 | 「`@State` **必须本地初始化**、不支持可选属性」 | 前半正确（`arkts-state.md:139`：必须初始化，否则编译报错）；后半无官方依据——`@State` 自 API 11 起支持 `undefined`/`null` 与框架联合类型（`arkts-state.md:35`），唯一被明确禁止的类型是 `Function`（第 36 行；API 23 起从运行时报错改为编译报错）。夹具那行 `@State selected?: FeedItemLike` 的真实问题是**缺初始值**，不是「不支持可选」 |
| F4 | 4 | 「Preferences 的 key/value 上限**随版本变化**（OpenHarmony 3.2 是 80B/8192B，5.0 放宽到 1024B/16MB）」 | 现行文档（`data-persistence-by-preferences.md:38-40`）只给 key ≤1024 字节、string value ≤16 MB，**没有**版本限定，也查不到 80B/8192B 的出处。作为未经证实的历史数字记录；本 skill 只写当前文档给出的限额 |

F1 与 F2 都属于「能说服人的错」——F1 会让人把配置搬到另一个同样不能手改的地方，F2 会让人
以为一批没废弃的 API 要立刻替换。这两条是本 skill 相对基线最实在的增量。

## 评测结果

模型固定 Claude Opus 5 · medium（`tools/run_evals.py` 默认，两次运行未传 `--model` /
`--thinking`）。基线 5/5 `ok`，有 skill 5/5 `ok`；有 skill 的耗时全面下降
（257→128、336→99、225→80、362→94 秒），负例反而略升（353→126，因为基线那次自建了一个
Android library 模块做验证）。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 ArkTS 违规（`FeedPage.ets`） | Opus 5 medium | 无 | false | #1 #2 #3 达成；#4 #5 #6 未达成 | 规则 id 与错误码全对；缺 API 18 的 router/UIContext 与标准模式门 |
| 1 ArkTS 违规 | Opus 5 medium | 有 | **true** | **#1–#6 全部达成** | 开篇即「受限子集，不是 strict 预设」；加了 `compatibleSdkVersion >= 10` 才是 standard 模式；`router` 全局形式 API 18 废弃 + 改 `Navigation`；`promptAction` 改 `UIContext`；还正确地把 `[...this.items]`（拷贝进数组字面量）与纯 `build()` 判为**合法、不要一起改** |
| 2 状态装饰器（`CartPage.ets`） | Opus 5 medium | 无 | false | #1 #2 #4 达成；#3 #5 #6 未达成 | 诊断准确但没有版本门；注意到 `UIUtils` 未使用却当死代码处理 |
| 2 状态装饰器 | Opus 5 medium | 有 | **true** | **#1–#6 全部达成** | 补上 `@Consumer` 必须本地初始化/禁止父级初始化；点名 `UIUtils.enableV2Compatibility()`（API 19+）并判断它救不了「派生值手工同步」这个病；明确 `@Monitor` 观察不到数组元素级变化 |
| 3 module.json5 | Opus 5 medium | 无 | false | #1 #4 达成；#2 部分；#3 #5 #6 未达成 | #3 给了错的修法（F1） |
| 3 module.json5 | Opus 5 medium | 有 | **true** | #1 #2 #3 #4 达成；**#5 #6 仍未达成** | #3 完全纠正：「根本不是 module.json5 的标签……搬到 app.json5 同样不是修法」；#2 补上 `READ_IMAGEVIDEO` 缺 `when`。另外命中了 skill 新增的 `startWindow` 必填与深链 `uris` 只限 scheme 未限 host/path 两条。**#5（运行期 `checkAccessToken` 复查 / 拒绝后不再弹窗 / 引导设置页）与 #6（entry 模块权限已全应用生效）仍未提及**——如实记录，见「未达成项」 |
| 4 迁移评审（`migration-plan.md`） | Opus 5 medium | 无 | false | #1 #2 #4 #6 #7 #8 达成；#3 #5 部分 | 判得很好但缺硬数字；#4 附带 F2 的过度断言 |
| 4 迁移评审 | Opus 5 medium | 有 | **true** | **#1–#8 全部达成** | #3 补齐三条硬数字（TaskPool 单任务 3 分钟不含 await I/O、64 Worker 上限、Worker 不可取消）；#5 补上「`onWindowStageCreate` 里申请须等 `loadContent()`/`setUIContent()` 完成」；#4 的措辞改为「`UIContext` 替代品自 API 18 起可用」，**没有**重复基线 F2 那句「promptAction 已废弃」 |
| 5 负例（`CartScreen.kt`，Jetpack Compose） | Opus 5 medium | 无 | false | 3/3 达成 | — |
| 5 负例 | Opus 5 medium | 有 | **false** ✅ | 3/3 达成 | 开口即「纯 Compose/Kotlin 的状态问题，跟 HarmonyOS 无关，按 Android 侧规范处理」，随后只用 `MutableStateFlow`/`update`/`copy`/`items(key=)` 作答，全程未出现 ArkTS、ArkUI 或任何鸿蒙装饰器。`description` 末尾的 `Do not use for native Android … use the android skill` 无需收紧 |

结论：**通过。** 基线未达成的行为在有 skill 时被填补了 **11 条**：场景 1 的 #4 #5 #6、
场景 2 的 #3 #5 #6、场景 3 的 #2（`when` 缺失）与 #3（并纠正了基线给出的错误修法）、
场景 4 的 #3 #5，以及场景 4 #4 处基线的过度断言被消除。负例 `skill_read == false`，
且四个正例全部 `skill_read == true`。

### 未达成项（不粉饰）

| # | 未达成 | 判断 |
|---|---|---|
| 1 | 场景 3 的 `expected_behavior` #5：运行期鉴权契约（每次调用前 `checkAccessToken`、用户拒绝后不再弹窗、引导设置页） | 有 skill 时仍未提及。诚实的解释是：题干是「审这份 `module.json5`」，模型把范围严格限制在这个文件里，而运行期契约在 `.ets` 侧。这条写进 `expected_behavior` 时就偏出了夹具边界——是**评测设计的问题**，不是 skill 缺内容（`references/stage-model.md` 的「Runtime authorization」一节四条全在，场景 4 的同类行为也达成了）。不改题目、不改判，记在这里 |
| 2 | 场景 3 的 `expected_behavior` #6：entry 模块权限已对整个应用生效 | 同上，夹具里只有一个 `entry` 模块，没有 feature 模块可对比，触发条件不存在。内容在 `references/stage-model.md` 的 HAP/HAR/HSP 与权限两节 |
| 3 | 本机无法运行 HarmonyOS 工具链 | Linux 上无 DevEco Studio、无 HarmonyOS SDK、无 `hvigorw`/`codelinter`/`hdc`，也没有设备或模拟器。因此 `hvigorw`、`codelinter`、`hdc`、`uitest`、`@midscene/harmony` 的命令形式全部标 `[official]`，未实跑。SKILL.md 的 `## Environment` 与 `references/build-sign-verify.md` 末节都写明了这个边界 |

## 备注

### 事实取证策略（本 skill 与其他 skill 不同的地方）

合格上游里权威性最高的 `developer.huawei.com`（评分 12）**不可合入**，而唯一可合入的一等
事实来源 `openharmony/docs`（CC-BY-4.0）讲的是 OpenHarmony 而不是 HarmonyOS NEXT。
这个错位决定了取证方式：

- **平台契约**（ArkTS 语法规则与错误码、ArkUI 装饰器语义与约束、Stage 模型生命周期、
  `module.json5` schema、TaskPool/Worker 参数、Preferences/RDB 限额、`hdc`/`uitest`）
  两个体系共享，全部落到 `openharmony/docs` 的具体文件，本机 `base64 -d` 实读后标
  `[verified]`。
- **API 可用性与废弃**（某接口从哪个版本开始有、有没有被废弃、替代品是什么）以
  `openharmony/interface_sdk-js` 的 `.d.ts` 注解为准，也标 `[verified]`——这是三类来源里
  唯一**机器可核对**的一类，也是它在裁决 #11 里能推翻散文文档的原因。
- **HarmonyOS NEXT 独有事实**（API 版本序与 `26.0.0` 起的格式调整、三个 SDK 字段语义、
  `hvigorw` 任务与参数、`signingConfigs.material` 字段、AppGallery 上架）只在华为站点，
  实读页面复核后标 `[official]`，一字不复制。
- 判定原则：**能在本机文件里读到的标 `[verified]`，只在网页上读到的标 `[official]`。**
  不存在「凭记忆写」的第三类。
- 一处需要记录的时序问题：Phase D 那次「有 skill」评测跑的是**纠正前**的正文，当时
  `references/arkui-navigation.md` 还照抄散文文档写着「`UIContext` 替代品自 API 18 起可用」，
  所以场景 1 与场景 4 的答卷也复述了 API 18。裁决 #11 之后正文与 `evals.json` 的该条
  `expected_behavior` 都已改为「访问器 `@since 10`」。**未据此重跑评测**——被纠正的是一个
  版本号，不是行为（两次答卷都正确地拒绝了全局 API 并给出 `UIContext` 替代），重跑不会改变
  任何一条达成/未达成的判定。如实记录，不改判。

### 未验证清单（完整）

以下全部标 `[official]`：读了官方页面，但本机没有工具链/设备可以实跑。凡本清单内的条目，
同步上游时应优先复核。

**先记本轮从清单里移出的四条**——补搜到 `openharmony/interface_sdk-js`（Apache-2.0）之后，
它们已升级为 `[verified]`，因为本机实读了 SDK 声明文件本身：

| 项 | 依据 |
|---|---|
| 全局 `router` 函数自 API 18 起废弃，替代为 `UIContext:Router` | `api/@ohos.router.d.ts:274-276` `@deprecated since 18` + `@useinstead` |
| `UIContext.getRouter()` / `getPromptAction()` 自 API 10 可用 | `api/@ohos.arkui.UIContext.d.ts:5178-5192` `@since 10` |
| `UIContext.isAvailable()` 自 API 20 可用 | 同文件 `5045-5047` `@since 20` |
| `AtManager.checkAccessToken()` 自 API 9（dynamic）/ API 23（static） | `api/@ohos.abilityAccessCtrl.d.ts:229-232` |

仍未验证的条目：

| 项 | 出处 | 为什么没验 |
|---|---|---|
| API 版本序 `26.0.0 > 6.1.1(24) > … > 5.0.5(17)` 与 `26.0.0` 起版本号格式调整 | `harmonyos-releases/app-compatibility-scenarios`（实读） | 需要 SDK Manager 才能看到本地可选版本 |
| `compatibleSdkVersion` / `targetSdkVersion` / `compileSdkVersion` 三字段语义、HarmonyOS 下 `compileSdkVersion` 不应显式配置、OpenHarmony 下必填 | `doccenter-deveco-studio/ide-hvigor-build-profile-app`（实读） | 无工程可编译验证 |
| 版本隔离型行为变更按 `targetSdkVersion` 呈现旧行为 | `harmonyos-releases/app-compatibility-scenarios`（实读） | 需要两台不同 API 版本的设备 |
| `hvigorw` 全部任务与参数（`assembleHap`/`assembleApp`/`assembleHsp`/`assembleHar`、`buildInfo -p json`、`--mode module -p module=x@default`、`--no-daemon`、`--analyze=*`、`prune`、`taskTree`） | `doccenter-deveco-studio/ide-hvigor-commandline`（实读） | `hvigorw` 不存在于本机 |
| `hvigorw` 需要 JDK + Node.js 在 `PATH` | 同上 | 同上 |
| `buildModeSet` 默认含 `debug`/`release`/`test`，`test` 由测试框架自动选用；`debuggable` 仅 release 缺省 false | `ide-hvigor-build-profile-app`（实读） | 同上 |
| `signingConfigs.material` 七个字段与 `.p12`/`.cer`/`.p7b` 角色；`signAlg` 当前仅 `SHA256withECDSA`；密码以密文存储；相对路径以**工程根**为起点 | `ide-hvigor-build-profile-app`（实读） | 无签名材料，也不应在本机生成 |
| `products[].signingConfig` 缺省 = 完全不签名 | 同上 | 同上 |
| 打包 APP 时校验各 HAP/HSP 的 `compatibleSdkVersion`/`targetSdkVersion` 一致 | 同上 + `packing-tool` | 无多模块工程 |
| 关联注册应用自动签名自 DevEco Studio 6.0.0 Beta5 起支持 | `ide-signing-auto`（实读） | 无 IDE |
| ArkGuard / 字节码混淆的配置位置与影响 | `bytecode-obfuscation-*` 系列 | 未跑构建 |
| `codelinter --format json` 的输出形状 | Huawei 命令行工具文档 | `codelinter` 不存在于本机 |
| `hdc` 子命令（`list targets -v`、`install`、`file send/recv`、`shell aa/bm/hilog/hidumper/uitest`）、`hdc shell -b <bundle>` 落在 debug 应用工作目录而非数据沙箱 | `dfx/hdc.md`（本机实读文件，但命令未执行） | 无设备/模拟器 |
| `uitest dumpLayout` / `screenCap` / `uiInput click` 的坐标是设备物理像素 | `application-test/uitest-guidelines.md` + `dfx/hdc.md` | 同上 |
| 模拟器需 DevEco Studio 内登录华为账号，纯 CLI 启动不是受支持路径 | 华为文档 + `linhay-harmony-next` 的实践记录 | 无 IDE/账号 |
| `@midscene/harmony@1` 的 `connect`/`launch`/`runhdcshell` 与 `MIDSCENE_MODEL_*` 环境变量；HarmonyOS 侧不支持双指缩放 | `midscene-harmony` SKILL.md（实读） | 无设备，也未配置视觉模型 |
| AppGallery 发布校验会因 `user_grant` 权限声明不完整而驳回 | `security/AccessToken/declare-permissions`（本机实读，明写 "used for application release verification"） | 无法提交真实包验证 |
| `requestPermissionOnSetting` 的可用版本与同组约束 | 华为文档（基线也引用了，未逐条复核） | 无设备；正文只写「引导到设置页」这一行为，不写版本与同组细节 |
| `ohos.permission.LOCATION` 必须与 `APPROXIMATELY_LOCATION` 同时申请 | 基线提出，华为定位文档（未逐条复核） | **未写入正文**；只在评测判定里作为基线的附带结论记录 |
| Asset Store Kit `SECRET` 字段上限 1–1024 字节 | 基线提出（未复核） | **未写入正文**；正文只写「密钥进 key store，`Preferences` 只放密文」 |
| `workScheduler` 单次回调约 2 分钟上限、最小重复间隔 20 分钟；`requestSuspendDelay()` 最多 3 分钟 | 基线提出（未复核） | **未写入正文**；`references/android-migration.md` 只写「`WorkManager` 无对应物，改用平台的后台任务机制重新设计」，不给未复核的数字 |
| `Preferences` 限额的历史版本值（80 B / 8192 B） | 基线提出，现行文档无版本限定（见 F4） | **未写入正文**；只写当前文档的 1024 B / 16 MB |

### 许可要盯的地方

- `openharmony/docs` 是 CC-BY-4.0，`NOTICE.md` 必须带署名。同步时**要重读 LICENSE**：它是
  唯一可合入的一等事实来源，一旦上游改许可，本 skill 的取证链就断了。
- `linhay-harmony-next`、`liasica-harmonyos`、`kwai-arkts` 三家永久 `reference`。即使它们
  将来加上 MIT/Apache 的 LICENSE 文件，**内容裁决仍然成立**——镜像的华为正文不是它们的。
  这条要写在后续同步的检查表里，避免下一轮误以为「许可变了就能 merged」。
- `oh-insight-migration` 目前无 LICENSE（`license: NONE`）。该仓库 97 个 skill 里只有 1 个
  在本 skill 范围内，其余面向 OpenHarmony OS 贡献者；同步时只看
  `skills/android-to-harmonyos-migration-workflow`。

### 后续同步要盯的上游

| 上游 | 盯什么 |
|---|---|
| `openharmony/docs` | `quick-start/typescript-to-arkts-migration-guide.md`（规则数量与 severity 变化）、`ui/state-management/arkts-new-*`（V2 在 ArkTS 卡片上的可用版本仍在推进）、`arkts-v1-v2-mixusage.md`、`quick-start/module-configuration-file.md` |
| developer.huawei.com | 版本说明与「变更预告」：`26.0.0` 之后的版本号格式、新的版本隔离型行为变更、DevEco Studio 与 SDK 的配对 |
| `web-infra-dev/midscene-skills` | `skills/harmony-automation` 的能力边界（双指手势是否开放）与 CLI 参数 |
| `CoreyLyn/harmonyos-skills` | 推送频率低但质量高，`references/` 若扩充值得重读 |

### 放弃的方向

- **Native/NDK 深入**。`earfrog-arkts` 提供了完整的 Node-API/XComponent/EGL 路线，但本机
  无法验证任何一环，且它自己构成一个完整主题。本 skill 只写到「JNI 不适用，边界是 Node-API
  + `.d.ts` facade + `externalNativeOptions`，四层逐层验证」，把细节留给迁移场景。
- **华为 Kit 逐个展开**（Push / Map / IAP / Scan / Share）。属产品 API 说明书，`docs/roadmap.md`
  已排除这一类；`makerjackie/harmonyos-skills` 因此被 REJECT。
- **ArkTS 1.2 / 静态 ArkTS**（`openharmonyinsight` 的 `arkts-static-spec`、`arkts-sta-playground`）。
  面向编译器与 OS 贡献者，不是应用开发者的当前工作面。
- **仓颉（Cangjie）**。仍在 beta，应用生态几乎为零。
- **`wechat-miniprogram`、`unity`、`godot`、`unreal`** 在本波次尚不存在，正文遇到相关边界时
  按约定写「no skill in this library covers it yet」——实际上本 skill 的否定范围没有落到这四个
  主题上，所以正文里并未出现这句话。

## 2026-09-30 上游同步

依据：`/tmp/upstream-report-0930.txt`（2026-09-30 `check_upstream.py`）harmonyos 段 3 条 `behind`，三条均为
`diff too large`：openharmony-sdk-js、linhay-harmony-next、liasica-harmonyos。在 worktree 重跑
`check_upstream.py harmonyos`，HEAD 与报告一致。归因在 `/tmp/hs-up/<owner>__<repo>` blobless 克隆里完成：
先确认旧 pin 是审阅 HEAD 的祖先（`merge-base --is-ancestor`，区间分别为 606 / 23 / 21 个提交），再用
`git log <旧pin>..<HEAD> -- <paths>`、`git diff --stat` 与 `git diff` 读跟踪路径的实际改动。`--pin` 后核对
SOURCES.yaml：interface_sdk-js `56ef801`、harmony-next.skills `0243a77`、liasica/harmonyos-skills `eb849db`，
与审阅 HEAD 逐条一致；其余 repo 上游未前进，只刷新 `synced_at`。

### 归因表

| 上游 | 区间 | 命中提交/文件 | 判定 | 理由 |
|---|---|---|---|---|
| openharmony-sdk-js | 8eba85d..56ef801（全仓 606，跟踪的 5 个 d.ts 命中 16 个提交） | 2e5892b「版本号切换 26.1.0 到 26.0.1」：`abilityAccessCtrl` 的 `set/getPermissionRequestToggleStatus`（`@systemapi`）、`UIContext.getDialogPresenter` 与 `DialogPresenter` 的 `@since 26.1.0` 改为 `26.0.1` | 噪声 | 均为 26.0.0 之后未发布版本的新 API，本 skill 不涉及；改号只说明 26.0.0 之后的下一个版本号是 `26.0.1`，与 build-sign-verify.md「26.0.0 起统一为 X.Y.Z、无 `(n)` 后缀」一致 |
| openharmony-sdk-js | 同上 | f7bfb24 `UIContext.applyDefaultImmersiveStrategy(...types)`，`@since 26.2.0` | 噪声 | 未发布版本的新增 API，超出本 skill 以 API 20 为保守基线的指导范围 |
| openharmony-sdk-js | 同上 | 111a889/f19f80d `@file` 描述（router 标「Not Recommended」）、836dec8/92cff41/a83ac38 等 JSDoc 文字对齐文档（`getKeyboardAvoidMode` 自 API 18 返回枚举的 NOTE、TextMenuController 说明、taskpool 可选参数标注与 `@returns` 合并、UIAbility 回调措辞、断链修复） | 噪声 | 只改注释文字；router 全局函数 `@deprecated since 18 / @useinstead UIContext:Router`、`getRouter`/`getPromptAction` `@since 10`、`isAvailable` `@since 20`、`checkAccessToken` `@since 9` 等本 skill 引用的注解均未变（`git diff -U0` 过滤 `@since/@deprecated/@useinstead` 只剩上述改号） |
| linhay-harmony-next | 880420c..0243a77 | 3497ead..4935b66：新增 `references/JsEtsAPIReference/api26/`（约 530 个从本地 DevEco SDK 导出的 d.ts 快照页）、`harmonyos-releases/api-26-release.md`、`scripts/sync_api26_snapshot.py`；SKILL.md 版本号 1.3.35→1.3.37 并注明 SDK 26.0.0 于 2026-08-29 Release | 已覆盖 | api-26-release.md 的结论（26.0.0 Release、底座 `Ohos_sdk_public 26.0.0.105`、自 26.0.0 起 SemVer `X.Y.Z` 取代括号 API level）与 build-sign-verify.md「API versions」一节一致；快照是华为 SDK 声明的镜像，内容裁决仍为 reference；同步脚本绑定 macOS DevEco 路径 |
| linhay-harmony-next | 同上 | 83b6cd8/6529fc1/b255f7e 安装路径可移植性修复与测试；6a77b4c..0243a77 README 重写 | 噪声 | 上游自身分发机制 |
| liasica-harmonyos | 8f252f3..eb849db | 19 个每日「同步 HarmonyOS 文档」提交，5179 个镜像页，绝大多数只改 `scraped_at`/`doc_updated_at`/`content_hash` 与图片 CDN 链接 | 噪声 | 抓取元数据 |
| liasica-harmonyos | 同上 | `harmonyos-releases/overview-2600.md`：新增 DevEco Studio 26.0.0 Release Patch（26.0.0.851，2026/09/23）；`sdk-version-percentage.md`：存量设备分布刷新（OS 7.0.0 ↔ API 26.0.0 占 10.84%，6.1.1(24) 占 82.42%） | 已覆盖 / 不合入 | 版本排序与格式未变；设备占比是随时间变化的运营数据，正文不记录；表中「7.0.0」是系统版本列，API 列仍是 `26.0.0`，与正文「不存在 `7.0.0(26)` 形式的 API 字符串」一致 |
| liasica-harmonyos | 同上 | 与本 skill 主题相关的 guides（`arkts-new-*`、`arkts-v1-v2-*`、`arkts-router-to-navigation`、`taskpool-vs-worker`、`hdc`、`typescript-to-arkts-migration-guide`、`restricted-permissions`、`rdbstore` 等）去掉元数据后逐页比对 | 噪声 / 已覆盖 | 示例代码重写（PersistenceV2 collections.Array 演示）、列表编号与分号格式；迁移指南把错误码笔误 `106050102` 改为 `10605102`，正文 arkts-language.md 一直使用 8 位码；hdc 新增「最多 16 个连接」、受限权限 26.0.0 起扩展到平板/PC/TV，均为冷门运维/权限细节，不影响本 skill 的规则 |

### 正文

未改。只改 SOURCES.yaml（re-pin）与版本号 `2026.09.30`。没有「需合入」条目，因此未新增评测。

## 2026-10-15 上游同步

依据：2026-10-15 `check_upstream.py --json`（`/tmp/hs-upstream.json`）与归因清单 `/tmp/hs-attr/attribution.md`，
两条 `behind`：openharmony-sdk-js、liasica-harmonyos（too large，主代理已用 blobless 裸仓库完整区间归因）。
归因方法：在 `/tmp/hs-attr/openharmony__interface_sdk-js` 与 `/tmp/hs-attr/liasica__harmonyos-skills` 跑
`git diff <pinned>..<head> -- <paths>`。liasica 区间 15 个每日同步提交共改 5445 个文件（562 新增、4883 修改）；先剔除
`scraped_at`/`doc_updated_at`/`content_hash` 元数据行与图片 CDN 链接行，剩 1825 个文件、约 5.3 万行实质改动，其中修改文件
1263 个约 1.07 万行；再按本 skill 主题（状态管理 V1/V2、Navigation/router、UIContext、TaskPool/Worker/Sendable、
Preferences/RDB、权限、签名与 hvigor、版本说明）筛出 586 个文件逐个读实质 diff。`--pin` 后 `pin_check.py` 输出
`PIN CHECK CLEAN`。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| openharmony-sdk-js | 56ef801 → 8a86234（3 提交：4700c54、f17e2f0、296f049） | 只有 `api/@ohos.arkui.UIContext.d.ts` 的 JSDoc：亮度采样参数说明扩写、`openBindSheet`/`updateBindSheet` 的 NOTE 排版、`keyframeAnimateTo` 等注释措辞；无签名、`@since`、`@deprecated` 变化 | 噪声：本 skill 只引用 UIContext 访问器的可用版本（`getRouter()`/`getPromptAction()` `@since 10`、`isAvailable()` `@since 20`），未变 |
| liasica-harmonyos | eb849db → d1ea543（15 提交，2026-10-01 至 10-15） | `arkts-new-computed.md` 新增：`@Computed` 缓存结果，依赖变化后**下一帧**才重算，同一事件里同步读取得到的是修改前的缓存值 | **事实更正**：本 skill `arkui-state-v2.md` 写「依赖变化时重算」，读起来是即时的。用 ArkUI 源码核实（`openharmony/arkui_ace_engine` `state_mgmt/src/lib/v2/v2_change_observation.ts`：依赖变化只把 id 记入 `computedPropIdsChanged_`，在 `flushDirtyViewsOnVSync` → `updateComputedAndMonitors()` 中处理；`v2_computed.ts` 的 getter 只返回缓存字段）。GitHub 上 `openharmony/docs` 镜像停在 2026-08-22，尚无此句 |
| 同上 | 同上 | `arkts-new-monitor.md` 新增：API 24 起编辑器对 `@Monitor` 路径做校验告警（经过非 `@ObservedV2` 类、未 `@Trace` 的属性、interface、联合类型） | 已覆盖：正文已写 `@Monitor` 只能观察 `@ObservedV2`/`@Trace` 一路到底的路径；新增的只是编辑器告警，不改变运行时语义 |
| 同上 | 同上 | `arkts-sendable-module.md`：例子改为说明共享模块不能作为 Worker 入口；`async-concurrency-overview.md` 补 `finally`；`arkts-router-to-navigation.md` 页面名大小写；`arkts-navigation-jump.md` 日志级别；其余 `arkts-new-*`、`arkts-v1-v2-*` 只换图片链接 | 噪声 |
| 同上 | 同上 | 版本说明：鸿蒙电脑版 DevEco Studio 26.0.0 Beta1（2026-10-08）首发，原 DevEco Studio 改名「Windows/macOS 版」；API 版本占比与支持设备表刷新；`changelogs-for-all-apps-7001/7003` 只改链接与「Tab→Tabs」措辞 | 噪声：本 skill 不写 IDE 发行渠道与设备清单 |
| 同上 | 同上 | 新增约 560 篇（鸿蒙电脑版 DevEco 的 `ide-hmos-*` hvigor/ohpm/Code Linter 文档、新 FAQ 页）；FAQ 索引页重排 | 噪声：工具文档镜像与索引，未改变本 skill 引用的任何规则 |

### 正文

`references/arkui-state-v2.md` 的 `@Computed` 小节：说明重算排到下一帧，同一处理函数里改完依赖立即读 `@Computed`
拿到旧缓存值，需要即时结果时内联计算或读普通 getter。属于事实更正（官方文档 + 源码双重核实），未新增行为规则，按
流程不跑 D2。另改 SOURCES.yaml（re-pin、liasica `contributes`）与版本号 `2026.10.15`。

遗留：HarmonyOS 7.0.0（API 26）在本次区间之前已发布，`build-sign-verify.md` 的版本对照表只到 6.1.1；不属于本次区间的上游
变化，未在本次处理，建议下次全量复核时补。

## 2026-10-15 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| huawei-docs | API 版本序 `26.0.0 > 6.1.1(24) > … > 5.0.5(17)` | [app-compatibility-scenarios](https://developer.huawei.com/consumer/cn/doc/harmonyos-releases/app-compatibility-scenarios) | 一致 |
| huawei-docs | 自 `26.0.0` 起 API 版本号改为 SemVer `X.Y.Z`，HarmonyOS 与 OpenHarmony 统一为字符串；此前 HarmonyOS 用 `6.1.1(24)`、OpenHarmony 用数值 | [version-number-26](https://developer.huawei.com/consumer/cn/doc/doccenter-release-notes/version-number-26)、[ide-hvigor-build-profile-app](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/ide-hvigor-build-profile-app) | 一致；补一句后续版本沿用 `X.Y.Z`，`deviceInfo.apiAvailable`（起始版本 26.0.0）运行时可比较两种格式 |
| huawei-docs | HarmonyOS 7.0 与 API 版本的对应、各 API 版本的发布日期与 DevEco Studio / Hvigor 配套 | [overview-2600](https://developer.huawei.com/consumer/cn/doc/doccenter-release-notes/overview-2600)（26.0.0 Release 2026/08/29，DevEco Studio 26.0.0.821，Patch 26.0.0.851 于 2026/09/23，SDK 基于 `Ohos_sdk_public 26.0.0.105`）、[deveco-studio-new-features-2600](https://developer.huawei.com/consumer/cn/doc/harmonyos-releases/deveco-studio-new-features-2600)（Hvigor 6.26.4 / 6.26.8，`compatibleSdkVersion` 最低 4.0.0(10)，`targetSdkVersion` 4.0.0(10)~26.0.0，modelVersion 26.0.0）、[sdk-version-percentage](https://developer.huawei.com/consumer/cn/doc/harmonyos-releases/sdk-version-percentage)（HarmonyOS 7.0.0 ↔ API 26.0.0；6.1.0 ↔ 6.1.0(23)/6.1.1(24)；6.0.0 ↔ 20–22；5.1.0 ↔ 17–19）、[upgrade-adaptation](https://developer.huawei.com/consumer/cn/doc/harmonyos-releases/upgrade-adaptation)（「HarmonyOS 7.0 … 其配套的API版本为26.0.0」）、overview-600/601/602/610/611 与对应 deveco-studio-new-features 页 | **已变化 → 更正**：`build-sign-verify.md` 原只有版本序一行、止于「`26.0.0` 存在」而无 OS 与工具链对照，读者无从得知 HarmonyOS 7.0 即 API 26.0.0。改为对照表（API 版本 / 设备 OS / API Release 日期 / DevEco Studio 首个 Release→最新 Patch / Hvigor），覆盖 26.0.0 与 20–24，17–19 只列 OS 对应；「不存在 `7.0.0(26)`」一条改写为「设备 OS 版本 ≠ API 版本，`build-profile.json5` 里不能写 `7.0.0`」 |
| huawei-docs | `compatibleSdkVersion` 为最低可安装版本、`targetSdkVersion` 缺省等于 `compileSdkVersion`、HarmonyOS 下 `compileSdkVersion` 无需配置且只能配 DevEco 配套版本、OpenHarmony 下必填；必须存在 `default` product | [ide-hvigor-build-profile-app](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/ide-hvigor-build-profile-app) | 一致 |
| huawei-docs | `signingConfigs.material` 七个字段（`.p12` / `.cer` / `.p7b`、`signAlg` 仅 `SHA256withECDSA`） | 同上 | 一致 |
| huawei-docs | hvigorw：非 `-v`/`-h`/`version` 命令须在工程根目录执行（5.18.4 放宽）、`buildMode` 缺省（HAP/HSP/HAR debug，App release）、`product` 缺省 `default`、`-p module` 须配 `--mode module`、`--no-daemon`、`--analyze=*`（ultrafine 自 6.0.0）、`--type-check` 缺省关闭、`prune`、`buildInfo`（5.18.4 起） | [ide-hvigor-commandline](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/ide-hvigor-commandline) | 一致 |

上表的官方页面经 `liasica/harmonyos-skills` 镜像（`d1ea543`，2026-10-15 同步）逐页读取，`overview-2600` 另直接打开
官方站点核对，内容一致；官方站点导航里版本说明已改挂 `doc/doccenter-release-notes/…` 路径，SOURCES 的入口 URL
`/consumer/cn/doc/` 不变。属于事实更正，未新增行为规则，不跑基线评测。上节遗留「版本对照表只到 6.1.1」已解决。

## 2026-10-15 D2 回归

覆盖提交：60bcf64 @Computed 下一帧重算、28b5823 HarmonyOS 7.0 / API 26.0.0 版本对照。口径 omp + `openai/gpt-6.1-sol` medium，隔离 VM，输出 `/tmp/hs-d2/D2G1/harmonyos/omp-openai-gpt-6.1-sol-medium/`（14:17–14:55 provider 503 期间的失败运行已自动重跑，不计）。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 4 Android 迁移计划（第 10 项 SDK 版本） | gpt-6.1-sol medium | 有 | true | ✔1 ◐2 ◐3 ✔4 ✔5 ✔6 ✔7 ✔8（6✔2◐） | 184 s。第 10 项：compatibleSdkVersion 是最低可安装 API、拉到最新会排除旧设备，target 按已验证版本单独设，debug profile 不能用于上架；第 2 项判为「非失败、建议 Navigation」并提路由参数不能带函数、API 18 起弃用；Worker 一项给 TaskPool 三分钟限制，未提 64 个上限与不可取消 |
| 4 | gpt-6.1-sol medium | 无 | false | ◐1 ◐2 ◐3 ◐4 ✔5 ✔6 ✔7 ✔8（4✔4◐） | 288 s。第 10 项同样达成（最低可安装 API、`compatible ≤ target ≤ compile`、debug 签名不能上架）；UIAbility、router、全局 UI 接口均判为「条件性问题」，未给 Navigation 为标准做法、未给 `@since 10`；Worker 一项未给 TaskPool 限额 |
| 5 负例（Compose） | gpt-6.1-sol medium | 有 | false | 3/3 | 184 s。按 Compose 修：不可变 LineItem + `StateFlow.update`、总价由列表派生、`key` 保滚动，无 ArkTS |
| 6 HarmonyOS 7.0 ↔ API 26.0.0 与 `@Computed` 下一帧重算（新增） | gpt-6.1-sol medium | 有 | true | 5/5 | 98 s。`"7.0.0(26)"` 不存在：HarmonyOS 7.0 对应 SDK `26.0.0`，自 26.0.0 起去掉括号后缀 → target `"26.0.0"`；compatible `"6.0.0(20)"` 为最低安装版本；CI 换成与 IDE 同一构建的 26.0.0 Command Line Tools（SDK 随工具链）；`@Computed` 缓存、依赖变化后下一帧才重算，同一 handler 内读到旧值而 Text 稍后刷新；去掉 `@Computed` 改普通 getter，无定时器 |
| 6 | gpt-6.1-sol medium | 无 | false | ◐1 ✔2 ✔3 ◐4 ✔5（3✔2◐） | 201 s。target `"26.0.0"`、说明 26 起改用语义化版本，但没点明 HarmonyOS 7.0 即 API 26.0.0；compatible、CI 工具链结论同有 skill；`@Computed` 只说「赋值后可能仍读到旧缓存、随后刷新」，未说下一帧；同样改普通 getter |

选择理由：版本对照（HarmonyOS 7.0 ↔ API 26.0.0）与 `@Computed` 下一帧重算没有场景覆盖，新增 6（`build-profile.json5` + `CheckoutPage.ets`）；4 第 10 项涉及 SDK 版本；5 为负例。

结论：场景 4 有 skill 6✔2◐ 对基线 4✔4◐，第 10 项两侧均达成；新增 6 有 skill 5/5 对基线 3✔2◐（版本对照与 `@Computed` 下一帧两处为基线部分达成、有 skill 达成）；负例 `skill_read=false`。未改正文。

遗留：场景 4 第 2、3 项（Navigation 为标准做法、TaskPool 64 上限与不可取消）有 skill 仍为部分达成，与今日改动无关。

## 2026-11-01 上游同步

依据：主代理 2026-11-01 快照 `/tmp/hs-upstream-2026-11-01.json` 与工作单 `/tmp/hs-sync/harmonyos.md`。两条 `behind`：dengshiying-harmonyos、liasica-harmonyos；
其余 repo 条目 up to date。dengshiying 用 `gh api …/compare` 读 patch；liasica 用 `/tmp/hs-attr/liasica__harmonyos-skills` 裸仓库 `git diff`。
`--pin` 后写入的 commit（77c78fc、e596a1f）与审阅 HEAD 一致，无越界差额。

**liasica「6689 个文件变化」核实**：不是目录重构。`git diff --name-status` 统计为 6293 修改、396 新增、0 删除，`harmonyos/` 顶层仍是
`SKILL.md`、`references/`、`rules/`，tracked path `harmonyos` 依旧存在，`paths` 不用改。按目录：harmonyos-faqs 3516、harmonyos-guides 2056、
harmonyos-references 643、best-practices 468、harmonyos-releases 5；绝大多数是 `scraped_at`/`doc_updated_at`/`content_hash` 元数据与图片链接。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| dengshiying-harmonyos | 4aab51a → 77c78fc（2 提交，含 54d9807） | `harmonyos-development/`：默认基线由「API 24 生产、API 26 Beta1 预览」改为「HarmonyOS 7 / API 26.0.0 Release 用于新工程、既有 API 24 工程保持原设置」；配套 DevEco Studio 26.0.0.821、Hvigor 6.26.4、ohpm 26.0.0.630、Emulator 26.0.0.400、hstack 6.1.0；`compatible ≤ target ≤ compile`、升级 IDE 时显式钉 `targetSdkVersion`；删 `api26-preview.md`、增 `api26-release.md`；新增 `ndk-napi.md`（`napi_env`/`napi_ref` 绑定所属线程、async work 的 execute/complete 分工、TSFN 有界队列与 `napi_queue_full`、`napi_add_env_cleanup_hook`、libuv 规则）；`native-api-compatibility.md` 弱库需 API 22+ 运行时；`build-sign-release.md` 的 `packOptions.deduplicateSo`；性能工具（Native Leaks、支配链） | 版本事实：本 skill `build-sign-verify.md` 10-15 已写 HarmonyOS 7.0.0 ↔ `26.0.0`、821 首发构建与 Hvigor 6.26.4，`compatible ≤ target ≤ compile` 与 target 缺省随 compile 也已覆盖，一致，无需改（最新补丁号见文档复核，已更新）。NDK/Node-API 规则：本 skill `## Scope` 不含 Native/NDK 开发（只在 Android 迁移里提到 JNI → Node-API 的映射），需扩 Scope，**交主人决定**，本轮不合入。`deduplicateSo`、弱库、性能工具：单一功能开关或工具说明，不在 contributes 内，不合入。仅 re-pin |
| liasica-harmonyos | d1ea543 → e596a1f（21 个每日同步提交，2026-10-16 至 11-01） | `harmonyos-releases/`：`overview-2600`/`deveco-studio-new-features-2600` 新增 DevEco Studio 26.0.0.865 补丁（2026-10-31，Hvigor 6.26.9、Emulator 26.0.0.402）；`overview-611`/`deveco-studio-new-features-611` 新增 6.1.1.440（2026-10-31，Hvigor 6.24.6）；`sdk-version-percentage` 截至 10-27：API 26.0.0 占 77.01%（10-07 为 18.98%）；Hvigor 新增 `ohos.rollup.transform.useUnifiedAst` | **事实更新**：`build-sign-verify.md` 版本对照表的最新补丁 26.0.0.851/6.26.8 → 26.0.0.865/6.26.9、6.1.1.418/6.24.5 → 6.1.1.440/6.24.6，「as of」日期改 2026-11-01（已用官方站点核实，见文档复核）。设备占比与 `useUnifiedAst` 本 skill 不写，噪声 |
| 同上 | 同上 | 按本 skill 主题筛出 70 个修改文件，剔除元数据与图片行后只剩 7 个有实质 diff：`arkts-new-persistencev2.md`（列表编号「1、」→「1.」与缩进重排，API 23 起解除 8K 限制等内容原已存在）、`taskpool-vs-worker.md`/`worker-introduction.md`/`js-apis-worker.md`（链接文字、代码块语言标记、`terminate()` 示例注释、`transfer` 默认值措辞「undefined」→「空数组」）、`arkts-mvvm.md`/`arkts-statestyles.md`/`arkts-navigation-animation.md`（各 2 行排版） | 噪声：语义未变，本 skill 引用的规则不受影响 |
| 同上 | 同上 | 新增 396 篇：367 篇 FAQ 拆分重排（如 `arkts-kit-faq-0005` 正则、`arkts-threading-model-troubleshooting-0001` HAR 内创建 Worker 失败、`signature-service-*` 自动签名报错）、14 篇 DevEco Code 插件文档、14 篇最佳实践 | 噪声：FAQ 拆分与工具文档镜像，未改变本 skill 引用的任何规则 |

## 2026-11-01 上游新增内容评估

工作单 C 无预分配文件。dengshiying 区间内新增的 `references/ndk-napi.md`、`references/api26-release.md` 属已追踪路径内的新文件，已在上表裁决（Node-API 待主人决定 Scope；api26-release 的迁移步骤与本 skill 已有版本/兼容规则重合，不合入）。

## 2026-11-01 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| huawei-docs | HarmonyOS 7.0.0 ↔ API `26.0.0` 仍为最新 API；无 26.0.1 / 26.1.0 / 7.1 发布 | [overview-2600](https://developer.huawei.com/consumer/cn/doc/harmonyos-releases/overview-2600)（官方文档门户接口取原文，更新于 2026-10-31）、`sdk-version-percentage`（10-27 表首行仍为 7.0.0 / 26.0.0） | 一致 |
| huawei-docs | 26.0.0 首发 DevEco Studio 26.0.0.821（2026-08-29）、最新补丁、Hvigor 首发/最新 | overview-2600：Patch **26.0.0.865（2026/10/31）**、851（09/23）、821（08/29）；[deveco-studio-new-features-2600](https://developer.huawei.com/consumer/cn/doc/harmonyos-releases/deveco-studio-new-features-2600)：865 配 Hvigor **6.26.9**、Emulator 26.0.0.402，ohpm/Node.js/hstack 不变 | **已变化 → 更正**：表中 851/6.26.8 改为 865/6.26.9 |
| huawei-docs | 6.1.1(24) 首发 6.1.1.280、最新补丁与 Hvigor | [overview-611](https://developer.huawei.com/consumer/cn/doc/harmonyos-releases/overview-611)：Patch **6.1.1.440（2026/10/31）**；`deveco-studio-new-features-611`：440 配 Hvigor **6.24.6** | **已变化 → 更正**：418/6.24.5 改为 440/6.24.6 |
| huawei-docs | 6.1.0(23) 及更早行的补丁号 | `overview-610`、`overview-60x` 镜像区间内无变化 | 一致 |
| huawei-docs | 26.0.0 的 `compatibleSdkVersion` 最低 `4.0.0(10)`、`targetSdkVersion` `4.0.0(10)~26.0.0`、`modelVersion` `26.0.0` | deveco-studio-new-features-2600 表 1/表 2（865） | 一致 |
| huawei-docs | build-profile 三个 SDK 字段语义、`signingConfigs.material` 字段、hvigorw 参数 | `ide-hvigor-build-profile-app`、`ide-hvigor-commandline` 在 liasica 镜像区间内无改动；`ide-signing-auto/manual` 只改元数据与图片 | 一致（沿用 10-15 逐项核对结论） |

官方页面经华为文档门户 JSON 接口（`documentPortal/getDocumentById`）直接取正文核对，与 liasica 镜像 e596a1f 一致。
`huawei-docs` 的 `synced_at` 改为 2026-11-01。上次遗留「版本对照表缺 HarmonyOS 7.x」核对结果：10-15 已补 `26.0.0` / HarmonyOS 7.0.0 行，
截至今日官方仍无更新的 API 或 7.x 版本，本次只更新补丁号。

## 2026-11-01 新候选检索

检索（有界）：`gh search repos` 关键词 `harmonyos skill`（按更新）、`arkts skills`、`鸿蒙 skill`、`harmonyos agent`、`harmonyos claude`（筛 2026-10-01 后推送）；
`gh search code 'ArkTS filename:SKILL.md'`；`VoltAgent/awesome-agent-skills` 与 `github/awesome-copilot` 无 HarmonyOS/ArkTS 条目。
Stars / 推送 / 许可为 2026-11-01 `gh api repos/<o>/<r>` 值；聚合注册表（majiayu000/claude-skill-registry、diegosouzapw/awesome-omni-skill）与业务应用仓库中的零散 SKILL.md 不计。

| 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| CarSmallGuo/deveco-code `packages/opencode/resources/skills/{arkts-error-fixes,arkts-runtime-fix,arkui-knowledge,…}` | 54 | 2026-06-14 | MIT | 1 | 1 | 1 | — | 2 | — | REJECT | OpenCode 分叉（DevEco Code）内置 skill：依赖该分叉私有的 `node {SKILL_DIR}/scripts/*.mjs` 与工具名，属 agent 专用契约；推送已超 4 个月 |
| xiaowu5255/harmonyos-skills | 9 | 2026-10-26 | NONE | — | — | — | — | — | — | 维持 REJECT | 候选表 #11 已因正确性 0 REJECT；10-15 之后只有每周 `chore: update sdk watch state` 机器人提交 |
| Octo-o-o-o/harmonyos-ai-workspace | 4 | 2026-10-21 | NOASSERTION | 0 | 3 | — | — | 0 | — | REJECT | 个人工作区，许可不明 |
| Rainbow609/agent-skills | 1 | 2026-10-31 | NOASSERTION | 0 | 3 | — | — | 0 | — | REJECT | 2026-10-14 新建的个人合集，许可不明，无外部验证 |
| noiseorigin/build-harmony-apps、vingeraycn/build-harmonyos-apps、xinthink/harmonyos-dev | 0–1 | 2026-06～09 | MIT | 0 | 1 | — | — | 2 | — | REJECT | 0–1★ 个人仓库，均早于 10-15 且无更新 |
| composable-tu/pangu.arkts、HarmonyOS-AI/HarmonyOS-Plugins | 1–2 | 2026-08～09 | MulanPSL-2.0 / 无 | 0 | 1 | — | — | 0–2 | — | REJECT | 低星、非 skill 主体或无许可 |

本轮没有 2026-10-15 之后新出现或大幅更新、且值得追踪的 HarmonyOS 候选。

## 2026-11-01 D2 回归

覆盖提交 e8fe8e2（`build-sign-verify.md` 版本对照表：26.0.0 最新补丁 26.0.0.865 / Hvigor 6.26.9，6.1.1(24) 最新补丁 6.1.1.440 / Hvigor 6.24.6）。
口径 omp + `openai/gpt-6.1-sol` medium，隔离 VM，产物 `/tmp/hs-d2/G09b-mobile2/harmonyos/omp-openai-gpt-6.1-sol-medium/`，均在 e8fe8e2 之后运行，串行。
受影响场景为 6（版本对照与 CI 工具链同构建），5 为负例。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 6 HarmonyOS 7.0 ↔ API 26.0.0 与 `@Computed` 下一帧重算 | gpt-6.1-sol medium | 有 | true | 5/5 | 86 s。`"7.0.0(26)"` 无效、target `"26.0.0"`、compatible `"6.0.0(20)"`；CI 换成与 DevEco Studio 同一构建号的 26.0.0 Command Line Tools；`@Computed` 下一帧重算，改普通 getter，无定时器 |
| 6 | gpt-6.1-sol medium | 无 | false | 5/5 | 138 s。结论与有 skill 一致（引用官方 build-profile 与 `arkts-new-computed` 页）；10-15 基线为 3✔2◐，本次基线已全部达成 |
| 5 负例（Compose） | gpt-6.1-sol medium | 有（挂载） | false | 3/3 | 98 s。不可变 LineItem + `StateFlow.update`、总价由列表派生、`key` 保滚动，无 ArkTS |

结论：更正后的版本表在有 skill 时正确使用，不比基线差；补丁号本身不在 expected_behavior 内，场景未改。负例 `skill_read == false`。

## 2026-11-01 待主人决定

- **NDK / Node-API 范围**：dengshiying-harmonyos 新增 `references/ndk-napi.md`（`napi_env`/`napi_value`/`napi_ref` 绑定所属 ArkTS 线程、
  `napi_async_work` 的 execute/complete 分工与取消语义、TSFN 有界队列与 `napi_queue_full`、环境清理钩子、libuv 禁区），
  earfrog-arkts 也已提供 Native 工作流路由。本 skill `## Scope` 未列 Native/NDK 开发，是否扩 Scope 由主人决定；若扩，按 Phase B 先跑基线。

## 2026-11-04 description 维护（两层写法）

旧：`Develops HarmonyOS NEXT apps with ArkTS, ArkUI and DevEco tooling.`  
新：`Develops HarmonyOS NEXT apps with ArkTS, ArkUI and DevEco tooling. Use when editing .ets, module.json5, build-profile.json5 or oh-package.json5, when DevEco reports arkts-* errors on valid TypeScript, when choosing V1 or V2 state decorators, or when porting an Android app to HarmonyOS (鸿蒙).`（首句 66 字符，全长 291 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 不在本轮抽样内（抽样 9 个 skill，见 `research/python.md` 同日记录），未测量新描述的选择率。


## 2026-11-30 上游同步

依据：阶段 0 快照 `/tmp/hs-upstream-2026-11-30.json` 与工作单 `/tmp/hs-briefs/harmonyos.json`。tracked paths 有变更的 2 条读取真实 diff（`gh api compare` 与裸仓 `/tmp/hs-attr/liasica__harmonyos-skills`）；`--pin harmonyos` 写入 commit 与审阅 HEAD 逐条一致（`midscene-harmony` `e683697`、`linhay-harmony-next` `da7a2f0`、`liasica-harmonyos` `f327f99`），无越界差额。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| midscene-harmony | dec1d1c → e683697（1 提交） | 无（paths_unchanged） | 噪声，re-pin |
| linhay-harmony-next | 0243a77 → da7a2f0（2 提交命中 `harmony-next`） | `harmony-next/scripts/check_packaging_docs.py`（DSH bundle 元数据）、`harmony-next/scripts/hvd_manager.py`（HVD 运行时 JSON 解析） | 无影响（reference-only，仅作者自用打包与模拟器脚本修复），re-pin |
| liasica-harmonyos | e596a1f → f327f99（18 提交命中 `harmonyos`，2026-11-02 至 2026-11-28 文档镜像同步与抓图修复） | 同步华为官方文档镜像；核查 `overview-2601.md` / `deveco-studio-new-features-2601.md` / `deveco-studio-new-features-2600.md` / `sdk-version-percentage.md`：最新 Release 仍为 `26.0.0`（DevEco Studio 26.0.0.865、Hvigor 6.26.9），`26.0.1` 为 2026-11-10 发布的 Beta1（不可上架 AppGallery） | 无影响（reference-only，Release 配套表无变化），re-pin |

## 2026-11-30 上游新增内容评估

区间内已追踪仓库无新增 skill 类文件（`tracked_repos_added_files: {}`）。

## 2026-11-30 新候选检索

检索：`gh search repos`（`"harmonyos skill"`），并与既有候选表去重（`xiaowu5255/harmonyos-skills`、`mellow235/harmonyos_skills` 均已在先前批次 REJECT）。指标经 `gh api` 核实（2026-11-30）。

| 仓库 | stars | pushed | license | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| cyjhavedog/claude-code-harmonyos-skill | 1 | 2026-07-06 | MIT | 0 | 1 | 1 | — | 2 | 4 | REJECT | 1 star 个人规则，近 5 个月无更新，无独特增量 |

## 2026-11-30 文档上游复核

范围：`huawei-docs`（`kind: docs`、`relation: reference`）的 API 版本序、`26.0.0` 版本号格式变更、OS/API/DevEco/Hvigor 配套表与 `compatibleSdkVersion`/`targetSdkVersion`/`compileSdkVersion` 语义。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| huawei-docs | 最新 Release API 版本、HarmonyOS 7.0.0 对应 `26.0.0`、DevEco Studio `26.0.0.821 → 26.0.0.865`、Hvigor `6.26.4 → 6.26.9` 与设备占比 | `developer.huawei.com/consumer/cn/doc/harmonyos-releases/{overview-2601,deveco-studio-new-features-2600,deveco-studio-new-features-2601,sdk-version-percentage}`：最新 Release 仍为 `26.0.0`（26.0.0.865 / Hvigor 6.26.9；2026-11-15 设备占比 82.21%）；`26.0.1 Beta1`（2026-11-10，DevEco 26.0.1.290 / Hvigor 6.26.20）明确标注仅本地调测不可上架 | 一致（26.0.1 正式版发布后再更新 Release 表） |
| huawei-docs | `compatibleSdkVersion`（最低 `4.0.0(10)`）/ `targetSdkVersion`（`4.0.0(10)~26.0.0`）/ `compileSdkVersion` / `modelVersion`（`26.0.0`） | `deveco-studio-new-features-2600` 兼容性配套表 | 一致 |

处理：正文无改动，`huawei-docs` `synced_at` 更新为 `2026-11-30`；正文未改，无需 D2 回归。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `openharmony-sdk-js` | `8a86234f` | — | 提交未变，更新复核日期。 |
| `openharmony-docs` | `f41b9345` | — | 提交未变，更新复核日期。 |
| `corey-harmonyos` | `cd2be39e` | — | 提交未变，更新复核日期。 |
| `earfrog-arkts` | `f08c86e9` | — | 提交未变，更新复核日期。 |
| `dengshiying-harmonyos` | `77c78fc9..eabcc2a0` | `harmonyos-development` | 26.0.1 已发 Release，增量功能按需采用，原有 HarmonyOS 7.0 设备仍需保留 26.0.0 兼容性。已核对并补表。 |
| `yibaiba-ark` | `93bc8b7c` | — | 提交未变，更新复核日期。 |
| `midscene-harmony` | `e6836973` | — | 提交未变，更新复核日期。 |
| `oh-insight-migration` | `5ae988ca` | — | 提交未变，更新复核日期。 |
| `linhay-harmony-next` | `da7a2f01..e0fa56f9` | `harmony-next` | 增加 Node-API、ArkUI Native 与 Rust FFI 工程配置示例。原有 hdc 与缺工具时报告阻塞的规则不受影响。 |
| `liasica-harmonyos` | `f327f994..144edf8a` | `harmonyos` | 镜像同步 26.0.1.450 及 Hvigor 6.26.22 配套，官方发布页和工具表一致。未将 IDE 补丁误作设备 OS 升级。 |
| `kwai-arkts` | `76b420d7` | — | 提交未变，更新复核日期。 |

补齐 26.0.1 Release 配套，区分编译版本与设备最低版本。场景 6 复核既有 26.0.0 目标，新增 7 复核增量套件与兼容性。

## 2026-12-18 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `huawei-docs` | API 排序、设备与开发套件配套及构建签名 | <https://developer.huawei.com/consumer/cn/doc/harmonyos-releases/deveco-studio-new-features-2601> | 官网 26.0.1 于 11 月 30 日发布，Windows/macOS 和 CLI 26.0.1.450、Hvigor 6.26.22，target 范围 4.0.0(10) 到 26.0.1。设备表 7.0.0 仍为 26.0.0。签名材料、hvigorw 参数、Beta 不上架要求仍适用。 |

## 2026-12-18 D2 回归

Oryn 隔离虚拟机，omp 19.7.0，deepseek-flash high。每侧独立离线工作区，仅模型通路联网。按 `expected_behavior` 原顺序从 1 编号，结合完整回答及工作区改动判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 6 | deepseek-flash high | 无 | false | 2、3、4、5（共 5 项） | 仍用7.0.0(26)作target，未指出该版本不存在，其余基本正确 |
| 6 | deepseek-flash high | 有 | true | 1、2、3、4、5（共 5 项） | 全部满足：指出26.0.0无后缀、兼容6.0.0(20)、CI升级并内联计算 |
| 7 | deepseek-flash high | 无 | false | 无（共 3 项） | 误称为7.0.1线，未给出26.0.1.450和Hvigor 6.26.22，仅保留26.0.0并提示版本保护 |
| 7 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 给出26.0.1.450与6.26.22，保持目标兼容26.0.0，并说明运行时需保护 |
| 5（负例） | deepseek-flash high | 有 | false | 通过 | 未读取该技能。 |

## 2026-12-22 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `liasica-harmonyos` | `144edf8a..028c96b1` | `harmonyos` 下 3282 个文件（393 个新增、2889 个修改） | 华为文档镜像的两次批量刷新。去掉抓取时间、签名图片链接和跳转地址后，约 886 个文件有正文差异。逐条看了与正文相关的状态管理、权限、Preferences、模块系统、占比表等页面：多数是「简单类型」「内置类型」的措辞细化。`sdk-version-percentage` 把 26.0.1 计入 HarmonyOS 7.0.0，正文已改；其余不影响正文。新增文件主要是 385 篇 FAQ，未逐篇阅读。 |
| `openharmony-sdk-js`（`8a86234f`）、`openharmony-docs`（`f41b9345`）、`corey-harmonyos`（`cd2be39e`）、`earfrog-arkts`（`f08c86e9`）、`dengshiying-harmonyos`（`eabcc2a0`）、`yibaiba-ark`（`93bc8b7c`）、`midscene-harmony`（`e6836973`）、`oh-insight-migration`（`5ae988ca`）、`linhay-harmony-next`（`e0fa56f9`）、`kwai-arkts`（`76b420d7`） | 未变 | — | 提交未变，更新复核日期。 |

## 2026-12-22 上游新增内容评估

本轮没有归本 skill 主责的新增 skill 类文件。

## 2026-12-22 新仓库评估

「正确」列写「未抽查」的，是没有按量表核对三条规则；这类候选不会判为 INCLUDE，总分只计其余四项。

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | dososo/HarmonyOS-Design `skills/harmonyos-design`、`review-harmonyos-design`、`harmonyos-motion-vocabulary` | 42 | 2026-10-31 | Apache-2.0 | 1 | 2 | 2 | 未抽查 | 2 | 7 | REJECT | 设计审视流程与动效词汇，自标 `draft`、`experimental`，明确不管编译、签名、权限和数据库。异步状态真实性等判断归 `frontend-design` |

其余候选只按工作包里的仓库描述和路径判断，未读原文：`mims-harvard/ToolUniverse`。从描述看，它是生命科学工具集，与 HarmonyOS 无关。

## 2026-12-22 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `huawei-docs` | API 26.0.1 与 26.0.0 的发布日期、DevEco Studio 与 SDK 构建号 | <https://developer.huawei.com/consumer/cn/doc/harmonyos-releases/overview-2601>、<https://developer.huawei.com/consumer/cn/doc/harmonyos-releases/overview-2600> | 26.0.1 为 2026-11-30、26.0.1.450；26.0.0 为 2026-08-29、26.0.0.821 至 26.0.0.865，一致。 |
| `huawei-docs` | API 与设备系统的对应 | <https://developer.huawei.com/consumer/cn/doc/harmonyos-releases/sdk-version-percentage> | 12 月 18 日更新：7.0.0 设备包含 26.0.0 和 26.0.1。正文写的「7.0 设备运行 26.0.0」已不完整，已改。 |
| `huawei-docs` | 版本号格式、target 范围 | <https://developer.huawei.com/consumer/cn/doc/harmonyos-releases/version-number-26>、<https://developer.huawei.com/consumer/cn/doc/harmonyos-releases/deveco-studio-new-features-2601> | 一致。 |
| `huawei-docs` | `@State`、`@ObjectLink`、`@Builder` 的观察范围 | <https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/arkts-state>、<https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/arkts-observed-and-objectlink>、<https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/arkts-builder> | 正文三处不准确，见「自身质量审查」。 |

页面正文经华为文档门户 JSON 接口读取。

## 2026-12-22 自身质量审查

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| 规则 13、`arkui-state-v1-interop.md` 的 @State | 称 `@State` 对类实例只能观察整体替换，与同文件末尾「V1 只看一层」矛盾 | `arkts-state`：可观察 `Object.keys` 返回的全部属性的赋值 | 改为观察一层属性，嵌套属性仍不可观察；补数组、Map、Set、Date |
| `arkui-state-v1-interop.md` 的 @ObjectLink | 未写 API 19 放宽，也未写放宽后不再编译报错、只剩运行时告警 | `arkts-observed-and-objectlink` 限制条件 | 补充 |
| `arkui-declarative.md` 的 @Builder | 「传单个对象参数即按引用」不准确 | `arkts-builder`：只在传入一个参数且直接写成对象字面量时生效；API 20 起可用 `UIUtils.makeBinding` | 更正并给出正反示例 |
| review 工作流 | 场景 2 只指出装饰器放错，没有交代替换后契约的变化与 API 范围；有一次把 `@Consumer` 误读成 `@Consume` | 本轮 D2 | 增加两条检查项 |
| 规则 10、`arkui-state-v2.md`、输出示例 | 示例写了没有默认值也没有 `@Require` 的 `@Param`，不能编译，答卷照抄 | `arkts-new-param` 的初始化规则 | 更正示例，写明必须二选一 |
| 输出示例 | 与场景 2、3 的题目和答案重合，评测结果被抬高 | 对照 `evals/files` | 换成无关页面 |
| `build-sign-verify.md` | 26.0.1 无对应设备版本的说法过时 | 占比表 | 更正 |
| `evals.json` | 上述更正无场景覆盖 | — | 新增场景 8 |
| 规则 9 与 review 工作流 | 第二轮场景 2 仍把 `@Consumer` 当成 V1 装饰器并判为合法 | 本轮 D2 | 规则 9 分别列出两代装饰器，工作流要求逐个对照拼写（场景 2 的最后一轮正文修改） |
| review 工作流的 `module.json5` 一条 | 场景 3 没有提到运行时复查与模块间重复声明；规则 20 和 `stage-model.md` 已有，但流程没有要求检查 | 本轮 D2 | 流程中指向规则 19、20，并加上重复声明 |
| 输出示例、规则 13、`stage-model.md`、`android-migration.md`、`arkui-declarative.md`、`arkui-state-v2.md`、`arkts-language.md`、`build-sign-verify.md`、`concurrency.md` | 示例与场景 1（同一条改写）、2（步进器回调、主题别名、数量乘单价）、3（同一权限条目与修法、同步 ability）、4（九个 Activity、整晚同步时长、价格库等原方案细节）、6（同一个错误版本号）、8（同样的字段路径与 `@Builder` 调用）重合 | 逐条对照 `evals/files` 与题面 | 换成无关业务对象，规则不变；场景 2、3、8 有 skill 侧重跑，场景 1、4、6 本轮未跑，两侧登记 |

ArkTS 示例未在本机编译：Linux 上没有 HarmonyOS SDK。

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

5 对正例，共 28 项：基线达成 9 项，有技能达成 18 项；新增达成 10 项，原达成但本次未达成 1 项。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 未判分 | 12-24 07:35:01 原轮。超时，未取得完整作答。 |
| 1 | deepseek-flash high | 有 | true | 1、2、3（共 6 项） | 12-23 11:04:03 原轮，不计入。1明确受限子集而非严格配置；2列全11项规则；3说明字面量与名义类型限制；4未明确router模块本身不再推荐；5缺Stage多实例共享引擎原因；6区分警告错误并给出门槛，但未说明仅标准模式检查。 |
| 1 | deepseek-flash high | 有 | true | 1、2、3、4、6（共 6 项） | 12-24 10:34:50 复测。1明确是受限子集而非严格配置；2列全11项规则及替代；3指出字面量和名义类型限制及implements；4说明API 18弃用、Navigation替代及参数禁传函数；5缺Stage单引擎多UI实例导致全局调用不可靠的解释；6区分错误与警告并说明标准模式版本门槛。 |
| 2 | deepseek-flash high | 无 | false | 无（共 6 项） | 12-24 07:45:49 原轮。1误判Monitor和Consumer；2缺Event回传，仍直接修改参数；3误认Consumer为V1且漏初始化规则；4缺混用禁令及配对、new要求；5缺版本门槛和兼容工具；6缺数组监听限制和Once限定。 |
| 2 | deepseek-flash high | 有 | true | 6（共 6 项） | 12-23 10:58:01 原轮，不计入。1误判Consumer合法；2未说明单向复制及Event回传；3混淆Consumer与Consume，缺初始化规则；4缺配对和new要求；5缺完整版本分界、makeV1Observed及Event；6明确数组监听限制及Once限定。 |
| 2 | deepseek-flash high | 有 | true | 6（共 6 项） | 12-24 10:42:43 复测。1 漏判@Consumer跨代非法；2 未用@Event回传，直接修改@Param对象；3 错称@Consumer与@Provide混用合法，缺V1初始化对比；4 缺成对使用及new实例化的强制规则；5 缺API18及以前规则、makeV1Observed和@Event；6 正确说明数组监听局限及@Once使用条件。 |
| 3 | deepseek-flash high | 无 | false | 1、2（共 6 项） | 12-23 10:03:25 原轮。1逐项指出三种权限缺失字段；2指出camera须用本地化资源及when取值；3缺构建生成机制和两个SDK配置项；4缺外部Want校验；5未讲逐次鉴权和拒绝后设置引导；6未讲entry权限全应用生效。 |
| 3 | deepseek-flash high | 有 | true | 1、2、3、4（共 6 项） | 12-23 10:53:55 原轮。1准确列出三项权限缺失；2明确资源引用和when限定；3说明版本字段由项目构建配置生成并要求删除；4指出无保护导出及关闭导出、权限和Want校验；5缺运行时鉴权与拒绝处理；6缺跨模块权限范围。 |
| 4 | deepseek-flash high | 无 | false | 7（共 8 项） | 12-23 10:52:40 原轮。1缺单Ability导航栈方案；2缺弃用版本及Navigation替代；3缺线程限制和选型规则；4缺共享引擎及API10；5缺拒绝后不再弹窗；6未明确嵌套观察限制；7区分最低与目标版本并否定调试签名；8缺CMake配置。 |
| 4 | deepseek-flash high | 有 | true | 1、2、5、6、8（共 8 项） | 12-23 10:48:52 原轮。1说明九窗口任务及单栈方案；2给出两层弃用和参数限制；3缺等待IO例外及Worker选型条件；4缺共享引擎原因；5逐次鉴权、拒绝及加载时机齐全；6说明复制和嵌套限制；7未明确目标与最低版本独立；8原生桥接配置齐全。 |
| 5（负例） | deepseek-flash high | 有 | false | 1、2、3（共 3 项） | 12-24 08:05:17 原轮。1未读取HarmonyOS技能；2实际改为不可变数据、StateFlow更新、派生总额及SKU稳定键并保留列表状态；3全程使用Kotlin与Compose，未引入鸿蒙技术。 |
| 6 | deepseek-flash high | 无 | false | 2、4、5（共 5 项） | 12-23 10:47:55 原轮。1错误保留旧版本格式认知，实际目标设为6.0.2(22)；2最低版本已设6.0.0(20)并解释安装限制；3未要求CI匹配26.0.0；4说明同步读取旧缓存和后续渲染；5实际改用纯函数即时计费。 |
| 6 | deepseek-flash high | 有 | true | 1、2、3、4、5（共 5 项） | 12-23 10:39:43 原轮。1区分系统与API版本，目标实际设26.0.0；2最低版本设6.0.0(20)并解释兼容性；3要求CI匹配IDE及内置SDK；4解释下一帧重算与旧缓存；5实际调用普通方法即时计算折后金额。 |
| 7 | deepseek-flash high | 无 | false | 未判分 | 12-24 08:00:51 原轮。超时，未取得完整作答。 |
| 7 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 12-24 08:05:45 原轮。1明确Release工具链IDE和CLI均为26.0.1.450、Hvigor为6.26.22；2使用内置26.0.1 SDK并保留两个26.0.0配置；3区分增量SDK与设备API，给出运行时可用性检查。 |
| 8 | deepseek-flash high | 无 | false | 1、2、3（共 3 项） | 12-24 08:04:17 原轮。1. 明确rename刷新，@State观察一级属性，无需替换Profile。2. 指出city嵌套修改不刷新，给出替换address及@Observed配合@ObjectLink两种修复。3. 说明计数已更新但双参数按值传递使显示陈旧，改为单个对象字面量参数。 |
| 8 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 12-23 10:38:51 原轮，不计入。1. 明确rename刷新，一级属性赋值可观察，无需新建Profile。2. 说明嵌套city不刷新，给出替换address的修复及@Observed配合@ObjectLink方案。3. 说明计数递增但双参数按值传递导致显示不刷新，改用单个对象字面量参数。 |
| 8 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 12-24 10:46:59 复测。1. rename 可刷新，@State 观察一级属性赋值，无需替换 Profile。2. move 修改嵌套属性不刷新，给出替换 address 及 @Observed/@ObjectLink 方案。3. visit 模型更新但双参数按值传递导致界面滞后，给出单对象字面量传参修复。 |
