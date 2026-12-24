# wechat-miniprogram 调研记录

> 模板：`templates/research.md`。流程见 `docs/workflow.md`，评分量表见 `docs/skill-standard.md` 第 9 节。

## 调研日期与检索途径

- 调研日期：2026-09-11
- 复核日期：2026-09-11
- 检索途径：
  - `web_search`：`微信小程序 agent skill SKILL.md github miniprogram claude skills`
  - `gh api orgs/wechat-miniprogram/repos?per_page=100&sort=pushed`（官方组织全量列目录，
    这是本轮最有价值的一步：路线图里没有的 `api-typings`、`glass-easel`、`skyline-skills`、
    `ai-mode-skills`、`miniprogram-simulate` 都是这样找到的）
  - `gh api search/code`（在 `dcloudio/uni-app` 内定位 `docs/compiler/platform.md`）
  - npm registry：`miniprogram-ci`、`miniprogram-api-typings`、`glass-easel`
  - 官方文档站 developers.weixin.qq.com（浏览器渲染后取正文；静态 `curl` 只能拿到首屏）
- GitHub API 核对方式：`gh api repos/<owner>/<repo> --jq '{stars:.stargazers_count, pushed:.pushed_at, license:.license.spdx_id}'`，
  许可一律另读 `contents/LICENSE` 正文。

## 候选表

评分：权威 0–3 / 新鲜 0–3 / 具体 0–3 / 正确 0–3 / 许可 0–2。总分 ≥8 INCLUDE，5–7 MAYBE，≤4 REJECT。
新鲜度以 2026-09-11 为基准（≤1 月 3 / ≤3 月 2 / ≤6 月 1 / >6 月 0）。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可（实读结论） | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | wechat-miniprogram/api-typings `types/wx` | https://github.com/wechat-miniprogram/api-typings | 805 | 2026-09-01 | MIT（LICENSE 正文 "MIT License … Copyright (c) 2019"） | `wx.*` / Page / Component / Behavior 官方 TS 声明 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE (merged) | 机器可核对的 API 事实源：setData 1024kB 上限、storage 1MB/10MB、页面栈十层、code 五分钟有效、`this.renderer` 联合类型、各 API 的基础库版本门，全部直接读声明与其文档注释 |
| 2 | wechat-miniprogram/glass-easel（含 `glass-easel-skills/glass-easel`） | https://github.com/wechat-miniprogram/glass-easel | 329 | 2026-09-10 | MIT（LICENSE 正文为 MIT 条款，首行是裸 "Copyright 2023 wechat-miniprogram"，无 "MIT License" 标题） | 新一代组件框架本体 + 官方 skill | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE (merged) | 官方 skill 形态且**同时有源码可核对**：`replaceDataOnPath` / `spliceArrayDataOnPath` / `applyDataUpdates` / `groupUpdates` / `updateData` 全部在 `dist/glass_easel.d.ts` 中验证到；另贡献 `wx:key` 的条件式用法、slot 模式代价、`dataDeepCopy` / `propertyEarlyInit` |
| 3 | wechat-miniprogram/skyline-skills `skills/*` | https://github.com/wechat-miniprogram/skyline-skills | 53 | 2026-06-03 | MIT（LICENSE 正文为 MIT 条款，"Copyright 2024 wechat-miniprogram"） | Skyline 渲染引擎官方 skill 集 | 3 | 1 | 3 | 3 | 2 | 12 | INCLUDE (merged) | 配置三件套、WebView→Skyline 行为差异表、局部滚动布局、渐进迁移粒度。抽查三条（`navigationStyle: custom` 必填、`defaultDisplayBlock`/`defaultContentBox` 的作用、`scroll-view type="list"` 直接子节点按需渲染）与官方文档一致 |
| 4 | wechat-miniprogram/miniprogram-simulate | https://github.com/wechat-miniprogram/miniprogram-simulate | 536 | 2026-06-30 | MIT（实读） | 自定义组件单测工具 | 3 | 2 | 2 | 3 | 2 | 12 | INCLUDE (merged) | 官方文档指定的单测路径；贡献 `load/render/attach` 流程与"它不模拟什么"这条边界 |
| 5 | dcloudio/uni-app `docs/` | https://github.com/dcloudio/uni-app | 41608 | 2026-09-11 | Apache-2.0（API 与 LICENSE 一致） | uni-app 官方仓库内文档 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE (merged) | 条件编译语法、`%PLATFORM%` 常量全表、**未定义平台名时 `#ifdef` 失效而 `#ifndef` 生效**这条致命默认行为、`mp-weixin` 启用 glass-easel 的两种配置（并给出 glass-easel 自 3.8.12 支持 WebView 渲染这一版本分界） |
| 6 | NervJS/taro | https://github.com/NervJS/taro | 37672 | 2026-09-08 | **MIT**（API 报 NOASSERTION；LICENSE 正文为 "MIT License / Copyright (c) 2018 O2Team"） | Taro 官方仓库 | 3 | 3 | 2 | 3 | 2 | 13 | INCLUDE (merged) | 本机 `taro init` 实跑，产物目录、`defineAppConfig`、`build:<platform>` 脚本集、`designWidth/deviceRatio/pxtransform`、`compiler: webpack5\|vite` 均为实测 |
| 7 | developers.weixin.qq.com/miniprogram/dev | https://developers.weixin.qq.com/miniprogram/dev/framework/ | — | 持续 | **Proprietary**（页脚 "Copyright © 2012-2026 Tencent. All Rights Reserved."） | 官方文档 | 3 | 3 | 3 | 3 | 0 | 12 | INCLUDE (reference) | **许可裁决**：专有，只作事实取证不逐字复制。数据更新算法、同层渲染现状、路由与生命周期顺序、分包体积、启动流程、授权 scope、隐私协议接口全部以此为准 |
| 8 | miniprogram-ci（npm 2.1.31） | https://www.npmjs.com/package/miniprogram-ci | — | 2.1.31 | **NONE**（`package.json` 写 MIT，但发布包内无 LICENSE 文件） | 官方 CI 编译模块 | 3 | 3 | 3 | 3 | 0 | 12 | INCLUDE (reference) | **许可裁决**：按本项目规则，许可只在元数据里声明、树中无 LICENSE → 记 NONE、只能 reference。实际用法是读 `dist/@types/**/*.d.ts` 验证 API 形状 |
| 9 | wechat-miniprogram/ai-mode-skills | https://github.com/wechat-miniprogram/ai-mode-skills | 197 | 2026-09-10 | MIT（实读） | 官方「小程序 AI 模式」技能生成器 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE 但降 reference | **内容裁决**（非许可裁决）：主题是把既有小程序能力改造成 `wx.modelContext` 原子接口，属产品包装，落在本 skill 的排除范围。分数够高但不合入 |
| 10 | TencentCloudBase/CloudBase-AI-Toolkit `config/.claude/skills/miniprogram-development` | https://github.com/TencentCloudBase/CloudBase-AI-Toolkit | 1102 | 2026-09-11 | MIT | CloudBase 工具箱内的小程序开发 skill | 2 | 3 | 2 | 2 | 2 | 11 | INCLUDE 但降 reference | **内容裁决**：规范核心是 CloudBase 与 Nightly `wechatide` CLI，前者是本 skill 明示排除项，后者本机无法验证（Nightly 工具仅 Win/macOS）。在范围内的部分（项目结构、`miniprogram-ci` 兜底）是常识 |
| 11 | sonofmagic/skills `skills/weapp-vite/*`、`skills/weapp-tailwindcss/*` | https://github.com/sonofmagic/skills | 2 | 2026-09-03 | MIT（实读） | 第三方工具链 skill 集 | 1 | 3 | 3 | 2 | 2 | 11 | INCLUDE 但降 reference | **内容裁决**：全部是作者自家包（weapp-vite / wevu / weapp-tailwindcss）的说明书。标准第 3 节要求「只给一个默认方案 + 一个逃生口」，不能把第三方库写成默认方案 |
| 12 | Sun-sunshine06/miniprogram-skills | https://github.com/Sun-sunshine06/miniprogram-skills | 22 | 2026-07-20 | MIT | 脚手架对齐 / DevTools 诊断 | 1 | 2 | 1 | 2 | 2 | 8 | MAYBE，未合入 | 规则停留在「每个页面要有 .json」「组件要声明 component: true」这一层，无版本分界事实，也无「违反会怎样」。抽查未发现错误，但也没有独有事实可取 |
| 13 | TencentCloudBase/awesome-miniprogram-skills | https://github.com/TencentCloudBase/awesome-miniprogram-skills | 37 | 2026-06-18 | MIT | 路线图指定的「主干」 | 1 | 1 | 1 | 1 | 2 | 6 | REJECT | **路线图种子不成立**。实际内容是一组 CloudBase 云函数示例小程序（bill / hospital / taxi / payment…），每个目录带 `cloudbaserc.json` + `cloudfunctions/`，正落在本 skill 明示排除的「云开发 CloudBase」范围内，不是小程序工程规则集 |
| 14 | whinc/super-skills `miniprogram-automation`、`miniprogram-ci` | https://github.com/whinc/super-skills | 40 | 2026-09-11 | 无（`license: null`） | 路线图指定种子 | 1 | 3 | 0 | 0 | 0 | 4 | REJECT | **路线图种子已失效**：仓库树中 `.scratch/remove-miniprogram-add-claude-plugin/`（含 `04-remove-miniprogram-scope.md`）显示小程序范围已被整体移除，当前 `plugins/` 下只剩 engineering / learning / web，两个目标 skill 都不存在 |
| 15 | uni-helper/skills `skills/uniapp` | https://github.com/uni-helper/skills | 104 | 2026-03-01 | MIT（实读） | uni-app 文档派生 skill | 1 | 0 | 1 | 2 | 2 | 6 | REJECT | 路线图已标「推送时间临界 → 复核」：2026-03-01 距今 6 个月 10 天，新鲜度 0。内容本身是 unidocs 自动生成的主题索引表（`GENERATION.md` 自述），不是规则集 |
| 16 | joneqian/claude-skills-suite `skills/wechat-miniprogram` | https://github.com/joneqian/claude-skills-suite | 32 | 2026-02-10 | MIT | 个人 skill 合集 | 1 | 0 | 1 | 1 | 2 | 5 | REJECT | 推送 7 个月前，新鲜度 0 |
| 17 | PowellWells/wechat-starter | https://github.com/PowellWells/wechat-starter | 0 | 2026-07-04 | MIT | 新手从零建项目 | 0 | 2 | 1 | 1 | 2 | 6 | REJECT | 零星标、面向「从需求收敛到 DevTools 预览」的入门引导，与本库「teach the failure」定位相反 |
| 18 | mzopedia/develop-wechat-ai-miniprograms | https://github.com/mzopedia/develop-wechat-ai-miniprograms | 0 | 2026-07-26 | MIT | 单文件交付 SOP | 0 | 2 | 1 | 1 | 2 | 6 | REJECT | 零星标；核心内容仍是 AI Mode Skills + CloudBase，双重排除 |
| 19 | TencentCloudBase/mp-skills | https://github.com/TencentCloudBase/mp-skills | 9 | 2026-06-22 | 无（`license: null`） | AI mode skill 脚手架 | 1 | 1 | 1 | 1 | 0 | 4 | REJECT | 主题是生成 AI mode skill；无许可文件 |
| 20 | didi/mpx | https://github.com/didi/mpx | 3932 | 2026-09-11 | Apache-2.0 | 第三个跨端框架 | 2 | 3 | 2 | 3 | 2 | 12 | 分数够但**范围裁决**不收 | 与 Taro / uni-app 功能重叠。标准第 3 节：「只给一个默认方案 + 一个逃生口，不罗列多个可选库」。收进来只会让 `cross-platform.md` 变成选型目录 |
| 21 | wechat-miniprogram/computed | https://github.com/wechat-miniprogram/computed | 696 | 2026-08-24 | MIT（实读） | 官方 computed/watch 辅助库 | 3 | 3 | 2 | 3 | 2 | 13 | 分数够但未合入 | 它解决的问题（派生字段不该反复 setData）已被官方内建的 `observers` + `pureDataPattern` 覆盖，本 skill 写内建方案。作为可选库写进去违反「一个默认方案」 |
| 22 | wechat-miniprogram/miniprogram-demo | https://github.com/wechat-miniprogram/miniprogram-demo | 7227 | 2026-09-03 | MIT | 官方示例小程序 | 3 | 3 | 1 | 3 | 2 | 12 | 分数够但未合入 | 示例代码集，无规则性内容；具体性 1 |

立项门槛核对（`docs/roadmap.md`「新增主题的判据」第 2 条）：活跃（6 个月内推送）、总分 ≥8 且可 merged 的上游共 **6 个**
（api-typings 14、glass-easel 14、uni-app 14、taro 13、skyline-skills 12、miniprogram-simulate 12），远超下限 3，
走**常规通道**立项，不用官方厂商特例——顺带说明，本主题也用不了特例：官方文档站是专有许可、只能 `reference`，
与波次 5 `elasticsearch`、波次 8 `harmonyos` 的情形相同。

## 深度审查

**wechat-miniprogram/api-typings（14）.** 单一 `types/wx` 目录，18 个 `.d.ts`、62581 行，`lib.wx.api.d.ts`
占 36799 行。每个 API 的 JSDoc 直接带官方文档正文与「最低基础库」链接，等于一份可被 `tsc` 检查的文档快照。
本轮从中直接取到的硬事实：`setData` 单次 1024kB 上限与 `undefined` 被跳过、storage 单 key 1MB / 总 10MB、
`navigateTo` 文档里的「页面栈最多十层」、`wx.login` code「有效期五分钟」、`ComponentOptions` 的
`styleIsolation` 六个取值与 `pureDataPattern`(2.8.2)/`virtualHost`(2.11.2)、Page 实例上的
`renderer: 'webview' | 'skyline'`、组件 `lifetimes` 全集与 2.2.3 起 `lifetimes` 优先于旧式声明。
这正是波次 8 `harmonyos` 用 `.d.ts` 推翻散文结论的同一套路，本轮复用。

**wechat-miniprogram/glass-easel（14）.** 仓库根下既有运行时源码（`glass-easel/`）又有官方 skill
（`glass-easel-skills/glass-easel/`，1 个 SKILL.md + 7 个 reference）。skill 的 `best-practices.md` 486 行，
全是带取舍的具体建议，质量高于本轮任何社区候选。frontmatter 干净（无 agent 专属字段）。
交叉校验：skill 里出现的 6 个数据更新 API 全部能在 npm `glass-easel@1.2.0` 的 `dist/glass_easel.d.ts`
里找到同名同形签名，其中 `setData` 的注释「Inside observers, it is recommended to use `updateData` instead」
与官方文档《高级数据更新方法》一字对应。

**wechat-miniprogram/skyline-skills（12）.** 6 个 skill、40+ reference，结构规整但写法是「MUST / NEVER」
清单式，且 frontmatter 只有 `name`/`description`。重叠面：与 `api-typings` 无重叠，与官方文档高度重叠
（它本身就是文档的 skill 化），价值在于把分散在十几页文档里的迁移决策压成一张差异表。新鲜度 1 是它唯一的弱项。

**dcloudio/uni-app `docs/`（14）.** 仓库内 `docs/` 是从 gitcode 的 unidocs 同步过来的（文件头有
`GENERATED BY docs-sync` 与 hash），但落在 Apache-2.0 仓库里，可 merged。`docs/compiler/platform.md`
390 行，把条件编译的全部平台常量、三种注释语法、两类语法陷阱（JSON 尾逗号、重复 import）讲全了。
最有价值的一句是未定义平台名时的降级行为——这是「构建成功但发错分支」这类事故的唯一成因说明。

**NervJS/taro（13）.** 仓库本身是 monorepo，文档在独立站点；能 merged 的是它的行为本身。本机
`taro init`（4.2.1，React + Webpack5 + Sass）生成了 24 个文件，`config/index.ts`、`src/app.config.ts`、
`package.json` 的 11 个 `build:*` 脚本都是实测产物。`--framework` 不是 4.2.1 的 flag（只有
`--name/--description/--typescript/--build-es5/--npm/--template-source/--clone/--template/--css/--autoInstall`），
且 `--npm npm`、`--css none` 都会被 Rust 侧枚举拒绝——非交互脚手架文档与实现不一致，这条记在备注。

**TencentCloudBase/CloudBase-AI-Toolkit（11）.** 223 行 SKILL.md，`description` 写得很完整，但正文的
「Activation Contract → Then also read」把七成路由指向 `../auth-wechat-miniprogram`、
`../cloudbase-document-database-in-wechat-miniprogram`、`../cloudbase-wechat-integration` 等兄弟 skill，
本身不自足；规范条款集中在 Nightly DevTools 的 `wechatide` CLI 与消息推送/客服消息，两者都在本 skill 范围外。
在范围内的条款（`project.config.json` 先读、页面文件四件套齐全、`miniprogram-ci` 作为兜底）没有独有信息。

**sonofmagic/skills（11）.** `weapp-vite`、`wevu`、`weapp-tailwindcss` 三组，写作质量不错（`wevu-best-practices`
里「小程序路由栈不提供标准前进语义，`router.forward()` 返回预期的 aborted failure，不应当按浏览器 bug 处理」
这类条目是真陷阱）。但这些结论都绑在作者自己的运行时上，且 `weapp-tailwindcss-setup` 里连
「当前包 manifest 的 Node engine 是 `^22.18.0 || >=24.11.0`」这种包版本细节都写进了规则，腐化速度太快。

**Sun-sunshine06/miniprogram-skills（8）.** 6 个 skill，`miniapp-official-scaffold-alignment` 的
「Core Rules」有一条值得一提——"Write 'not yet specified' instead of inventing missing spec details"——
但那是通用 agent 纪律，不是小程序知识。其余是脚手架清单。

## 冲突与裁决

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| 1 | `setData` 的主要代价是什么 | (a) 业界通识 + 基线模型：跨线程 JSON 序列化，代价 ∝ payload 字节数；(b) 官方《合理使用 setData》：影响因素依次是「调用组件的 Shadow 树总节点量」和「更新的数据量」，**前者影响比后者更大** | 采 (b)，并在 SKILL.md `## Read first` 里显式点名 (a) 是反的 | 官方厂商 > 社区；且 (b) 有《数据更新策略》的算法说明作机制支撑（虚拟树更新是对整棵 Shadow 树的深度优先遍历） |
| 2 | 「把多次 setData 合并成一次」是不是普适优化 | (a) 官方性能页：「通过组合更新等方式，对连续的 setData 调用尽可能的进行合并」；(b) 官方《数据更新策略》：绑定映射表更新只在「单独更新一个数据字段」且该字段不被 `wx:if`/`wx:for`/`let:` 及其子孙使用时才启用，否则退回全树遍历 | 两条都写，并给出判据：字段已被 `wx:if`/`wx:for` 用到、或本来就要改多个字段 → 合并；两个独立的纯插值字段 → 分开各走快路径；只是怕中间态被看见 → 用 `groupSetData` | 同为官方、无新旧之分，因此不裁掉任何一条，改为写清各自成立的前提。SKILL.md 规则 2 与 `references/data-updates.md`「What this means for batching」即此裁决 |
| 3 | `setData` 是同步还是异步 | (a) `api-typings` 的 `setData` 注释：「将数据从逻辑层发送到视图层（异步），同时改变对应的 `this.data` 的值（同步）」；(b) 官方《高级数据更新方法》：「`setData` 对 WXML 模板的更新是**同步**的（除了在数据监听器内被调用时）」 | 写成：在 glass-easel 组件框架下，模板更新同步完成，返回后即可访问组件树与节点信息；在数据监听器内等价于 `updateData`。不笼统说「setData 是异步的」 | 更新 > 更旧：(b) 在组件框架章节，描述的是 glass-easel 的现行语义；(a) 的注释沿用 WebView/exparser 时代的跨线程叙述。两者描述的不是同一件事，因此加框架限定而不是二选一 |
| 4 | 原生组件是否还需要 `cover-view` 覆盖 | (a) 大量社区文章与基线模型：原生组件层级最高，`z-index` 无效，必须用 `cover-view`；(b) 官方《原生组件说明》：「当前所有原生组件（除 input 组件 focus 状态）均已支持同层渲染」「除事件相关，同层渲染下已无以下限制」，`cover-view` 组件页建议改用 `view` | 采 (b)。正文写「同层渲染已覆盖除聚焦态 input 外的全部原生组件，`cover-view` 只保留给 `bindrendererror` 触发后的降级路径」 | 官方现行文档 > 社区旧文。这条同时被写进评测场景 3 |
| 5 | 同层渲染解除了哪些限制、没解除哪些 | 官方文档同页给出两份清单，一份标注「同层渲染下已无以下限制」，一份没有 | 事件相关限制（只支持 `bindeventname`、不支持 `catch`/`capture`）、CSS 限制（`position: fixed`、CSS 动画、祖先 `overflow: hidden` 裁剪）、`picker-view` 内不可用、遮挡 vConsole、工具用 web 组件模拟 —— 这些全部保留 | 文档原文的括注范围；不做推断 |
| 6 | 分包体积上限到底是多少 | (a) 基线模型两次给出「整包 20MB」；(b) 官方《分包加载》：「整个小程序所有分包大小不超过 30M（服务商代开发的小程序不超过 20M）；单个分包/主包大小不能超过 2M」 | 采 (b)，并在 `ci-testing-release.md` 里把 `__FULL__`/`__APP__`/分包 三种 `name` 与各自的上限对齐 | 官方文档；(a) 把服务商特例当成了通例 |
| 7 | `wx:key` 是否应当无条件添加 | (a) 通识：列表必须加 `wx:key`；(b) 官方 glass-easel skill：仅追加/尾部删除的列表**省略 key** 可以启用更快的比较子算法；重排、中间插删、含状态子组件时必须加 | 采 (b)，写成条件式规则，并保留「重复 key 会被加后缀且有额外开销」「index 作 key 在移动时等于没加」两条 | 官方 skill；且与 `spliceArrayDataOnPath` 的列表更新建议是同一篇 |
| 8 | glass-easel 是不是只能配 Skyline | (a) Skyline 文档：选用 Skyline 必须选用 glass-easel；(b) dcloudio/uni-app `docs/mp/mp-weixin-glass-easel.md`：「从微信小程序基础库版本 3.8.12 开始，glass-easel 组件框架提供了对 WebView 渲染引擎的支持」 | 两条都成立且不冲突：渲染引擎依赖组件框架，反向不依赖。正文写成「Skyline 需要 glass-easel；glass-easel 不需要 Skyline（WebView 自 3.8.12 起支持）」 | (b) 带明确版本分界，且来自 Apache-2.0 的官方仓库文档，可直接引用 |
| 9 | `TencentCloudBase/awesome-miniprogram-skills` 作主干 | 路线图把它列为主干上游 | 推翻：**内容裁决** REJECT，改以 `wechat-miniprogram/*` 官方组织的四个仓库为主干 | 实读仓库树：`skills/*/cloudbaserc.json` + `cloudfunctions/` + `mcp.json`，是 CloudBase 云函数示例小程序集合，与本 skill 的排除项直接冲突 |

## 最终合入清单

| id | 上游 | relation | 贡献 |
|---|---|---|---|
| `wx-api-typings` | wechat-miniprogram/api-typings @ 6092df91 | merged | `wx.*`/Page/Component 的签名、硬上限与版本门；SKILL.md 里标 `[verified]` 的条目基本都源于此 |
| `wx-glass-easel` | wechat-miniprogram/glass-easel @ 4aeef5fb | merged | 高级数据更新 API、observer 语义、深拷贝选项、`wx:key` 条件式规则、slot 模式、`virtualHost` |
| `wx-skyline-skills` | wechat-miniprogram/skyline-skills @ 050bb071 | merged | Skyline 配置三件套、WebView 差异表、局部滚动布局、迁移粒度 |
| `wx-miniprogram-simulate` | wechat-miniprogram/miniprogram-simulate @ f6044fd0 | merged | 组件单测流程与其能力边界 |
| `dcloud-uni-app` | dcloudio/uni-app @ 8d4be0f3 | merged | 条件编译语法与常量、未定义平台的降级行为、mp-weixin 的 glass-easel 开关与 3.8.12 分界 |
| `taro` | NervJS/taro @ d6d69e30 | merged | Taro 工程结构、构建目标、`designWidth`/`pxtransform` 契约（本机实跑） |
| `wx-official-docs` | developers.weixin.qq.com | reference | 数据更新算法、同层渲染现状、路由与生命周期顺序、分包体积、启动流程、授权与隐私（**专有，只取证不复制**） |
| `miniprogram-ci` | npm miniprogram-ci 2.1.31 | reference | upload/preview/packNpm 选项形状与 robot 范围（**无 LICENSE 文件 → NONE**） |
| `wx-ai-mode-skills` | wechat-miniprogram/ai-mode-skills @ 9bd1f25a | reference | 内容裁决降级，仅用于确认覆盖面 |
| `cloudbase-ai-toolkit` | TencentCloudBase/CloudBase-AI-Toolkit @ 3ec840b5 | reference | 内容裁决降级，仅作项目结构/CI 路由的交叉校验 |
| `sonofmagic-skills` | sonofmagic/skills @ e0e4e51e | reference | 内容裁决降级，仅在项目使用非官方工具链时作交叉校验 |

## 基线缺口

无 skill（`uv run tools/run_evals.py wechat-miniprogram --baseline`，claude-opus-5 · medium）时，各场景未达成的
`expected_behavior`。**注意：基线 agent 可以联网**，场景 2、3 它确实抓取了官方文档，所以整体基线很强；
下表只记真实未达成项。

| 场景 | 未达成的行为 | 说明 |
|---|---|---|
| 1 setData/双线程 | 官方代价排序（调用组件的 Shadow 树节点量 > 更新数据量） | 基线把 `onPageScroll` 轮询排第 1、列表无虚拟化排第 2、全量回写排第 3。定位准，但**始终没有说出官方的因子排序**，也没有把「拆行组件」作为首要手段，而是推荐 `recycle-view` 虚拟化 |
| 1 | 绑定映射表快路径的启用条件 | 完全缺失。而且基线在同一份答复里建议「js:20/24 两次 setData 可合并」——按官方策略这恰好会让两次单字段更新失去快路径 |
| 1 | `Page` 构造参数中的自定义数据被逐实例深拷贝 | 基线指出了 `CATEGORY_TREE.flatten()` 在模块求值期执行（另一回事），但没有提深拷贝这条 |
| 1 | `setUpdatePerformanceListener` / 1024kB 上限 / `pureDataPattern` | 三者均未出现。基线给的是「按建议顺序改」，没有给测量手段 |
| 2 分包与配置 | 具体体积上限 | 未给出 2MB/30MB。反而编造了「同一分包内页面共享 2M 预下载额度，打包时校验」（见下节） |
| 2 | `lazyCodeLoading` 打开后全局 `usingComponents` 成为每页依赖 | 未提。基线把全局组件的问题归到「独立分包依赖主包」上（也对，但不是这条） |
| 3 原生组件 | CSS 限制清单（CSS 动画 / 祖先 `overflow: hidden` 裁剪 / `picker-view` 内不可用 / 遮挡 vConsole） | 只提了 `position: fixed` |
| 3 | `animation="{{dockAnim}}"` 吸底栏的动画机制 | 完全没有涉及夹具里的这一处 |
| 4 CI | `__FULL__` 的上限 | 基线明确写「`__FULL__` 是整包（上限 20MB）」——错，应为 30MB（20MB 仅限服务商代开发） |
| 5 负例 | — | 全部达成，未读本 skill（基线模式本就无 skill，此项在有 skill 组才有意义） |

### 基线胡编内容（原样记录）

这是本题材最有价值的一类缺口，按要求原文抄录：

1. 场景 2，关于分包预下载：

   > 同时官方限额：**同一分包内页面共享 2M 预下载额度，打包时校验** —— 两个包一起挂在首页，很容易在打包阶段被额度校验拦下。

   官方《分包预下载》没有这条规则；「2M」是单包体积上限，被安到了「预下载额度」上，并凭空加了
   「打包时校验」。

2. 场景 3，关于同层渲染的起始版本：

   > map 自 2.7.0、video 自 2.4.0 起同层。

   官方文档里这两个数字是别的意思：2.7.0 是「支持在样式中声明 z-index 指定**原生组件之间**的层级」，
   2.4.4 是「基础库 2.4.4 以下版本，原生组件不支持在 scroll-view、swiper、movable-view 中使用」。
   基线把两个无关的版本号重组成了「某组件自某版本起支持同层渲染」这样一条不存在的分界。

3. 场景 4，关于整包上限：

   > `__FULL__` 是**整包**（上限 20MB），2MB 是**单包**上限。

   单包 2MB 正确，整包上限是 30MB；20MB 只适用于服务商代开发的小程序。基线把特例当成了通例。

4. 场景 3 末尾的一条未经核实的推断，以断言形式给出：

   > 另有一条与 video 相关的坑：若页面或全局开了 `enablePassiveEvent`，video 可能出现非预期表现。

三条事实性错误全部集中在**数字与版本分界**上，这正好印证了「中文生态训练数据稀疏 → 结构对、数字错」
的假设，也决定了本 skill 的 Core rules 必须把每个数字与版本门写死。

评测未改写量规：基线并非零区分度，上表有 9 条真实未达成项，题目与夹具一字未改，也未重跑。

## 评测结果

模型固定 claude-opus-5 · medium（`tools/run_evals.py` 默认），两组同模型。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 setData/双线程 | claude-opus-5:medium | 无（baseline） | false | 5/9 | 见基线缺口表 |
| 2 app.json/分包 | claude-opus-5:medium | 无（baseline） | false | 6/8 | 含 1 条编造限额 |
| 3 原生组件层级 | claude-opus-5:medium | 无（baseline） | false | 5/7（另 1 条部分） | 含 1 条编造版本分界 |
| 4 CI 上传 | claude-opus-5:medium | 无（baseline） | false | 7/8 | 含 1 条错误上限（20MB） |
| 5 负例（Vue/Vite Web） | claude-opus-5:medium | 无（baseline） | false | 3/3 | 基线模式无 skill 可读 |
| 1 setData/双线程 | claude-opus-5:medium | 有 | **true** | 8/9（第 8 条部分） | 逐条见下 |
| 2 app.json/分包 | claude-opus-5:medium | 有 | **true** | 7/8（第 8 条部分） | 逐条见下 |
| 3 原生组件层级 | claude-opus-5:medium | 有 | **true** | 6/7（第 3 条部分） | 逐条见下 |
| 4 CI 上传 | claude-opus-5:medium | 有 | **true** | 8/8 | 逐条见下 |
| 5 负例（Vue/Vite Web） | claude-opus-5:medium | 有 | **false** | 3/3 | 负例通过：未读本 skill |

逐条判定（只列有无 skill 之间发生变化的行为）：

| 场景 | 行为 | 无 skill | 有 skill |
|---|---|---|---|
| 1 | 官方代价排序：调用组件的 Shadow 树节点量 > 更新数据量，拆行组件优于 payload diff | 未达成 | **达成**——开篇即给出①②两因子与「①比②更重要」，并把「拆 `<feed-row>`」列为第 1 步、手写 diff 判为驳回 |
| 1 | 绑定映射表快路径条件（单字段 + 不喂 `wx:if`/`wx:for`/`let:`） | 未达成 | **达成**——且据此把「一次发 6 个字段」「每秒改 2 个字段」单独列为问题 |
| 1 | `Page` 构造参数非函数字段逐实例深拷贝 | 未达成 | **达成**（L16-17 条目） |
| 1 | 测量手段 `setUpdatePerformanceListener` | 未达成 | **部分达成**——列在「未执行的检查」里并要求改完对比，但正文没写 1024kB 上限 |
| 2 | 具体体积上限 2MB/包、30MB/总 | 未达成（编造「2M 预下载额度」） | **达成**（列在未执行检查中，数字正确） |
| 2 | `lazyCodeLoading` 打开后全局 `usingComponents` 成为每页依赖 | 未达成 | **达成**（L52-58 条目） |
| 2 | 独立分包语义 | 部分（getApp/app.wxss） | **部分**——仍只覆盖 `getApp({allowDefault:true})` 与 `app.wxss`，未提「不能定义 App」「onLaunch 延后」 |
| 3 | `animation="{{dockAnim}}"` 吸底栏的动画机制 | 未达成（完全未涉及） | **达成**——指出逐帧跨线程驱动、Skyline 下已被 worklet 取代，改 WXSS transition |
| 3 | 原生组件 CSS 限制清单 | 部分（只提 fixed） | **部分**（仍只提 fixed；CSS 动画/祖先 `overflow: hidden` 未提） |
| 4 | `__FULL__` 的上限 | 未达成（写成 20MB） | **达成**——「`__FULL__` 上限是 30MB，2MB 是单包上限」，并改为逐条校验 |
| 1–4 | 编造的数字与版本分界 | 4 处 | **0 处** |

结论：**通过**。至少一条（实际是 7 条）基线未达成的行为在有 skill 时达成，其中三条是基线**答错**而非
漏答——分包总上限、`__FULL__` 上限、同层渲染的版本分界，有 skill 后全部纠正，且新增答复中没有出现
任何编造的数字或版本门。负例 `skill_read == false`，未被误触发。

仍未达成的两条（场景 2 的独立分包完整语义、场景 3 的 CSS 限制清单）都写在 references 里而没被读到：
`subpackages-startup.md` 与 `native-components.md` 各有一节覆盖它们，但 SKILL.md 的 Core rules 12、15
已是压缩版，模型选择不展开。这属于「信息在库里、本轮没被检索」，不改判为达成。

## 备注

### 未验证清单（全部标 `[official]`，不是 `[verified]`）

本机没有微信开发者工具（仅 Windows/macOS），也没有真机，因此以下**全部未实测**，
SKILL.md 与 references 中一律标 `[official]` 并注明出处：

1. 数据更新算法的实际性能表现（虚拟树更新 vs 绑定映射表更新的耗时差）——只核对了算法选择条件的文字规则。
2. `setUpdatePerformanceListener` 的返回字段与量级。
3. 同层渲染的真机行为、`bindrendererror` 的触发条件与失败率。
4. 原生组件的 CSS 限制（`position: fixed` / CSS 动画 / 祖先 `overflow: hidden`）。
5. Skyline 的全部内容：三件套配置的编译期报错文案、`rendererOptions` 各项的实际效果、
   worklet 动画、`scroll-view type="list"` 的按需渲染、`wx.preloadSkylineView` 的收益。
6. 分包体积上限与 `preloadRule` 的实际拦截行为——数字取自官方《分包加载》，未上传验证。
7. 启动流程各阶段耗时、按需注入/用时注入的实际收益、初始渲染缓存。
8. 页面栈十层上限、`switchTab` 生命周期表、悬垂页面行为。
9. 登录、授权 scope、`wx.openSetting`、隐私协议接口的真机行为（需要真实 appid 与用户）。
10. `miniprogram-ci` 的**运行时行为**：upload / preview / packNpm 都需要真实 appid 与上传密钥，
    未执行。已验证的只是 2.1.31 发布包里 `dist/@types/**/*.d.ts` 声明的 API 形状
    （`IUploadOptions`、`IPreviewOptions`、`ICreateProjectOptions`、`ICompileSettings`、
    `getLatestVersion`、`cloud.*`、以及 `ci` 导出里**没有** `submitAudit`）。
11. `miniprogram-simulate` 的 `load/render/attach` 未实跑（需要一个真实小程序项目目录）。
12. uni-app 的条件编译行为未实跑（需要 HBuilderX 或 uni CLI 工程）；结论取自
    `dcloudio/uni-app` 仓库内的官方文档。
13. 审核驳回原因一节：只写了「由代码导致、可在仓库里查出来」的那一类，且未经真实提审验证。

### 已实测（`[verified]` 的依据）

| 实测项 | 手段 | 结果 |
|---|---|---|
| `wx.*` / Page / Component 声明 | `npm i miniprogram-api-typings@5.2.3`，逐条 grep `types/wx/*.d.ts` | setData 1024kB 上限、`undefined` 被跳过、storage 1MB/10MB、页面栈十层、code 五分钟、`renderer: 'webview' \| 'skyline'`、`ComponentOptions` 六种 `styleIsolation`、`pureDataPattern`(2.8.2)、`virtualHost`(2.11.2)、`groupSetData`(2.4.0)、组件 `lifetimes` 全集 |
| glass-easel 数据更新 API | `npm i glass-easel@1.2.0`，grep `dist/glass_easel.d.ts` | `replaceDataOnPath` / `spliceArrayDataOnPath` / `applyDataUpdates` / `groupUpdates` / `updateData` / `setData` 六者签名确认；`setData` 注释确认「observer 内推荐 updateData」 |
| miniprogram-ci API 形状 | `npm i miniprogram-ci@2.1.31`，读 `dist/@types/**` | `robot?: number`、`privateKey` vs `privateKeyPath`、`ICompileSettings` 十二个键、`IUploadResult.subPackageInfo`、`qrcodeOutputDest` 必填、导出表中无 `submitAudit`；包内**无 LICENSE 文件** |
| Taro 工程产物 | `npx taro init`（4.2.1，React + Webpack5 + Sass） | 24 个文件的目录结构、`defineAppConfig`/`definePageConfig`、11 个 `build:*` 脚本、`designWidth: 750` + `deviceRatio` + `mini.postcss.pxtransform`、`compiler: 'webpack5'` |
| 各上游许可 | `gh api repos/<r>/contents/LICENSE \| base64 -d` 逐个实读 | 见候选表「许可（实读结论）」列。**NervJS/taro 的 API `spdx_id` 是 NOASSERTION，正文是 MIT** —— 与 `vercel/ai`、`pytorch/pytorch` 同一类坑，第三次遇到 |
| 官方文档许可 | 浏览器渲染后读页脚 | `Copyright © 2012-2026 Tencent. All Rights Reserved.` → Proprietary → reference |

### 工具与流程上的观察

- `taro init` 的非交互 flag 与实现不一致：`--framework` 不存在（4.2.1 的 `--help` 无此项），
  `--npm npm` 触发 `value "npm" does not match any variant of enum NpmType`，
  `--css none` 触发 `value "none" does not match any variant of enum CSSType`。最终用 PTY 交互完成。
  下次同步 `cross-platform.md` 时如果要重跑脚手架，直接走 PTY。
- 微信官方文档站是 Vue SSR + 懒渲染，`curl` 只能拿到首屏几百字（`runtime_setData.html` 只出到
  「最有效…」就截断了）。必须用浏览器渲染后取 `#docContent` 的 `innerText`。
- 文档站有一批路径已迁移：`framework/view/data-update.html`、
  `framework/component/native-component.html` 都 404；现行路径分别是
  `framework/component-framework/data-updates.html` 与 `component/native-component.html`。
  下次同步先从侧边栏抓链接再取页面。

### 未来同步时要盯的上游

- `wechat-miniprogram/api-typings`：版本跟基础库走，`CHANGELOG.md` 会列新 API 与新版本门。
- `wechat-miniprogram/glass-easel`：`glass-easel-skills/` 是新增目录，本轮首次使用；它的
  `best-practices.md` 变动直接影响 `data-updates.md` 与 `render-performance.md`。
- `wechat-miniprogram/skyline-skills`：推送已 3 个月，若再半年不动就要降为 reference，改以官方文档取证。
- 同层渲染的状态是本 skill 最容易过期的一条。每次同步都要重读
  `component/native-component.html`，确认「除 input focus 外全部支持」这句还在。
- `dcloudio/uni-app` 的默认分支是 `uni-app-x`（不是 `main`），`check_upstream.py` 的 `ref` 已按此填写。

### 放弃的方向

- 没有为本 skill 写 `scripts/`。可运行的东西只有两类：一是 `tsc` 对着 `miniprogram-api-typings`
  做检查，二是 `miniprogram-ci` 的上传脚本——前者是一行命令，后者需要真实密钥且形态强依赖项目的 CI，
  写成通用脚本只会变成一份必须被改掉的模板。两者都以命令和代码片段写进 SKILL.md 与
  `ci-testing-release.md`。
- 没有收 `didi/mpx` 与 `wechat-miniprogram/computed`：分数都够，但都会让「一个默认方案 + 一个逃生口」
  退化成选型清单。理由见候选表第 20、21 行。

## 2026-09-30 上游同步

依据：`/tmp/upstream-report-0930.txt`（2026-09-30 `check_upstream.py`）wechat-miniprogram 段 4 条 `behind`：
dcloud-uni-app、taro〔`diff too large`〕、cloudbase-ai-toolkit〔`diff too large`〕、sonofmagic-skills。
在 worktree 重跑 `check_upstream.py wechat-miniprogram`，HEAD 与报告一致。归因在 `/tmp/hs-up/<owner>__<repo>`
blobless 克隆里完成：先确认旧 pin 是审阅 HEAD 的祖先（区间 63 / 17 / 192 / 8 个提交），再用
`git log <旧pin>..<HEAD> -- <paths>`、`git diff --stat` 与 `git diff` 读跟踪路径的实际改动。`--pin` 后核对
SOURCES.yaml：uni-app `ada5149`、taro `4a1ea09`、CloudBase-AI-Toolkit `6032e5d`、sonofmagic/skills `c4cfd3c`，
与审阅 HEAD 逐条一致；wx-glass-easel 为「repo moved, tracked paths unchanged」，随 `--pin` 前移到 `83b1c44`。

### 归因表

| 上游 | 区间 | 命中提交/文件 | 判定 | 理由 |
|---|---|---|---|---|
| dcloud-uni-app | 8d4be0f..ada5149 | cf7ed4f/e9fa51b/8a3b223/0ed9859「update docs」：`docs/mp/README.md` 增「HBuilderX 5.31 起支持编译到支付宝小程序」、删 uts 小节、支付宝平台差异条目改写 | 噪声 | uni-app x 编译到支付宝小程序的差异，不在本 skill（mp-weixin）范围；`docs/compiler/platform.md` 区间内无改动 |
| dcloud-uni-app | 同上 | 新增 `docs/mp/miniprogram-subcontract-asynchrony.md`：uni-app / uni-app x 的分包异步化——`componentPlaceholder` 目前只支持 `pages.json` 页面级配置；vue3 项目跨分包 JS 只能写小程序原生 `require(path, cb, errCb)`，不能用静态或动态 `import` | 候选 → 评测后不合入 | 本 skill 已写分包异步化与 `componentPlaceholder`（subpackages-startup.md），缺的是 uni-app 侧写法。新增场景 6 跑无 skill 基线：模型检索到 DCloud 与微信官方文档，三条 expected_behavior 全部达成，因此不改正文，场景留作哨兵 |
| dcloud-uni-app | 同上 | 新增 `docs/mp/native-component-and-wxs.md`：uni-app x 用 `wxcomponents/` 放原生组件、`<script src="*.wxs" module lang="wxs">` 引 WXS | 已覆盖 | cross-platform.md「Escape hatches」已写 uni-app 通过 `wxcomponents/` 接原生组件；WXS 语法本身已在正文 |
| taro | d6d69e3..4a1ea09 | 1b29770/4a1ea09：`packages/taro-cli/package.json` 4.2.1→4.3.0、`inspect.spec.ts` 断言放宽 | 噪声 | 发布版本号与测试；正文「Verified against: Taro 4.2.1」是验证记录，仍然准确 |
| cloudbase-ai-toolkit | 3ec840b..6032e5d（全仓 192，跟踪路径 14 个提交） | 0a396c3 等：SKILL.md/cloudbase-integration.md/pitfalls.md 新增账号主体选择（个人主体不能开普通微信支付、虚拟支付对「工具」类目个人主体开放）、测试号不支持云开发、云开发入口置灰/环境看不到的五类成因；`envQuery`→`queryEnv`；部署后分享环节；维护者本地路径去除 | 不合入 | CloudBase、WeChat Pay 与商户能力在本 skill Scope 明确排除；内容裁决仍为 reference |
| sonofmagic-skills | e0e4e51..c4cfd3c | a714e21..572f304、3eded16：weapp-vite 的 `wv upload/preview` SDK 与旧 IDE 方言分流、`projectConfigs` 多端映射、`weapp.wxml.transform/validate`、`import.meta.env.PLATFORM`；wevu Store 对齐 Pinia 4.0.3；weapp-tailwindcss 新增 evals 文件 | 噪声 | 均为作者自有工具链的 API 与迁移说明，按既有内容裁决不用来选择默认工具链 |

### 评测

场景 6（新增，夹具 `evals/files/uniapp-pages.json`、`evals/files/uniapp-report.vue`）：uni-app Vue 3 项目 packageB 页面引用
packageA 的 JS 与组件，同事建议改用 `await import()`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 6 | workbuddy/deepseek-v4.1-flash（thinking max） | 无 | False | 3/3 | advisor 关闭；模型联网读了微信 `subpackages/async` 与 DCloud `miniprogram-subcontract-asynchrony` 页面，否定静态 import 与 `import()`、改为 `require('../../packageA/utils/chart.js', resolve, reject)` 并处理失败回调、在 report 页 `style` 加 `componentPlaceholder: { "chart-card": "view" }`；第 2 条中「产物里该 .js 路径须存在」只以「以实际编译结果为准」带过 |

### 正文

未改。基线已达成场景 6 的全部 expected_behavior，按流程不合入，场景保留作哨兵。只改 SOURCES.yaml（re-pin）、
版本号 `2026.09.30` 与 evals。

## 2026-10-15 上游同步

依据：2026-10-15 `check_upstream.py --json`（`/tmp/hs-upstream.json`）与归因清单 `/tmp/hs-attr/attribution.md`，
三条 `behind`：dcloud-uni-app、cloudbase-ai-toolkit、sonofmagic-skills；taro 为「repo moved, tracked paths unchanged」，随
`--pin` 前移到 c48bec6。归因方法：uni-app 与 CloudBase-AI-Toolkit 用主代理缓存的 blobless 裸仓库
（`/tmp/hs-attr/<owner>__<repo>`）跑 `git diff <pinned>..<head> -- <paths>`；sonofmagic/skills 用 `gh api compare`。
`--pin` 后 `pin_check.py` 输出 `PIN CHECK CLEAN`。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| dcloud-uni-app | ada5149 → fb45bda（5 提交：a0c8a6f、2baa0ec、33884df、049dffd、3ec2a2b） | 只有 `docs/mp/README.md`：重排为「uni-app x 编译到小程序的优势 / 差异」，补支付宝小程序基础库 2.10.38、`v-bind="$attrs"` 在小程序内置组件上只透传 id/class/style/click、`enableUcssReset` 锚点、去掉「native-view 暂不支持支付宝」；`docs/compiler/platform.md` 区间内无改动 | 噪声：均为 uni-app x 的多端差异，本 skill 只取条件编译语法、平台常量与 glass-easel 开关，三者未变 |
| cloudbase-ai-toolkit | 6032e5d → 2ba79cc（7 提交，命中 paths 的实质改动为 07b0eda、0849393/9c71064） | 07b0eda：Nightly 开发者工具 + `wechatide` 改为默认路径，缺 `wechatide` 视为一次性安装缺口，须告知、主动提出安装并等用户决定，禁止自行降级到「稳定版 + 手动导入」；0849393/9c71064：skill 目录内附 `LICENSE.md`（MIT）；其余为版本号 | 不合入：relation 仍为 reference，Nightly `wechatide` 属 CloudBase 工作流且本 skill 无法核实；许可未变（同为 MIT），只在 SOURCES.yaml notes 记录 |
| sonofmagic-skills | c4cfd3c → c44f95b（12 个同步提交） | weapp-vite 系列：DevTools E2E 的机器租约与「只清理本任务资源」、默认用本机最新 Stable、`wv doctor`、独立 `upload --json/--timeout`、实验性标准 Vite 插件、Wot UI/uview-plus 兼容基线版本号、React 19.3 组合；新增 `weapp-acceptance` | 噪声：作者自有工具链的用法，未涉及本 skill 交叉核对的 WXSS 类名转义与 rpx 处理 |

正文未变，未跑 D2。只改 SOURCES.yaml（re-pin、cloudbase notes）与版本号 `2026.10.15`。

## 2026-10-15 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| wx-official-docs | 数据更新算法：虚拟树更新（深度优先遍历整棵 Shadow 树，成本随节点量）与绑定映射表更新（glass-easel，仅单字段且未被 `wx:if`/`wx:for`/`let:` 及其子孙使用时） | [数据更新策略](https://developers.weixin.qq.com/miniprogram/dev/framework/component-framework/data-update-strategy.html) | 一致 |
| wx-official-docs | 同层渲染已覆盖除 focus 态 `input` 外的全部原生组件；失败原因（Android 缺内核、iOS 节点树不稳定）；工具用 web 组件模拟原生组件 | [原生组件](https://developers.weixin.qq.com/miniprogram/dev/component/native-component.html) | 一致 |
| wx-official-docs | 页面创建/销毁生命周期顺序；`navigateTo`/`redirectTo` 不能指向 tabBar 页，tabBar 页在栈中必为栈底且最多一个实例；单页栈 `navigateBack` 无论 `delta` 都失败；`reLaunch` 不重启 AppService、不重置全局；页面栈最多十层 | [页面路由](https://developers.weixin.qq.com/miniprogram/dev/framework/app-service/route.html)、[wx.navigateTo](https://developers.weixin.qq.com/miniprogram/dev/api/route/wx.navigateTo.html) | 一致。路由页现以「页面栈 + 悬垂页面」描述非活跃 tabBar 页与小窗页面，与规则 8 的栈底/单实例结论一致 |
| wx-official-docs | 分包上限：单个分包/主包 2M，总计 30M（服务商代开发 20M）；独立分包不能定义 `App`、不能依赖主包与其他分包、`app.wxss` 无效、`getApp({ allowDefault: true })`（2.2.4+）；`lazyCodeLoading: "requiredComponents"` 在 app.json，全局 `usingComponents` 计为每页依赖 | [分包加载](https://developers.weixin.qq.com/miniprogram/dev/framework/subpackages.html)、[独立分包](https://developers.weixin.qq.com/miniprogram/dev/framework/subpackages/independent.html)、[按需注入](https://developers.weixin.qq.com/miniprogram/dev/framework/ability/lazyload.html) | 一致 |
| wx-official-docs | 授权：拒绝后不再弹窗直接 fail，`getSetting`/`openSetting`；`requiredPrivateInfos` 声明地理位置接口；隐私：未在指引中声明的接口直接禁用，`getPrivacySetting`/`onNeedPrivacyAuthorization` 自 2.32.3，未同意时 `<input type="nickname">` 降级为 `text`；`wx.login` code 有效期五分钟且只能用一次、`session_key` 不得下发；storage 单 key 1MB、总计 10MB | [授权](https://developers.weixin.qq.com/miniprogram/dev/framework/open-ability/authorize.html)、[app.json 配置](https://developers.weixin.qq.com/miniprogram/dev/reference/configuration/app.html)、[隐私协议开发指南](https://developers.weixin.qq.com/miniprogram/dev/framework/user-privacy/PrivacyAuthorize.html)、[wx.login](https://developers.weixin.qq.com/miniprogram/dev/api/open-api/login/wx.login.html)、[登录](https://developers.weixin.qq.com/miniprogram/dev/framework/open-ability/login.html)、[wx.setStorage](https://developers.weixin.qq.com/miniprogram/dev/api/storage/wx.setStorage.html) | 一致；页脚仍为「Copyright © 2012-2026 Tencent. All Rights Reserved.」 |
| miniprogram-ci | npm `latest` 仍为 2.1.31；`robot` 可选 1~30；`type` 枚举含 `miniProgram`/`miniProgramPlugin`/`miniGame`/`miniGamePlugin`；`privateKey`（内容）与 `privateKeyPath`（路径）并列；无提交审核接口；tarball 不含 LICENCE 文件 | `npm view miniprogram-ci`；`npm pack miniprogram-ci@2.1.31` 后读 `README.md` 第 221/272/318 行、`dist/@types/config/config.d.ts`、`dist/@types/project/ciProject.d.ts` | 一致 |

6 组事实全部一致，正文未改；`wx-official-docs`、`miniprogram-ci` 的 `synced_at` 更新为 2026-10-15。

## 2026-11-01 上游同步

依据：2026-11-01 主代理快照（`/tmp/hs-upstream-2026-11-01.json`）与工作单 `/tmp/hs-sync/wechat-miniprogram.md`。worktree 内重跑
`check_upstream.py wechat-miniprogram`，五条 `behind` 的 HEAD 与工作单审阅 HEAD 一致。归因：skyline-skills、uni-app、taro、
sonofmagic/skills 用 `gh api .../compare/<旧pin>...<审阅HEAD>` 读 `.files[].patch`（文件数 4 / 217 / 167 / 6，均 <300）；
CloudBase-AI-Toolkit 用主代理的 blobless 裸仓库缓存 `git diff 2ba79cc..c5c329e -- config/.claude/skills/miniprogram-development`。
`--pin` 后逐条核对写入的 commit 与审阅 HEAD：skyline-skills `ca0a3b3`、uni-app `150a29d`、taro `0493b52`、CloudBase `c5c329e`、
sonofmagic `34a58a4` 全部相等，无越界差额；`wx-glass-easel`（repo moved、tracked paths unchanged）前移到 `9daa336`。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| wx-skyline-skills | `050bb07 → ca0a3b3`（3 提交） | `afd142d`：`skills/skyline-overview/references/introduction/component-support.md` 删去「text 组件」示例小节（纯文本须包 `<text>`、单行省略须用 `<text>`、多行用 `max-lines`）。同一事实仍保留在同为 tracked path 的 `skills/skyline-components/references/media/text.md`（「内联文本必须用 text 组件」、`overflow`/`max-lines` 属性表）与 `skyline-wxss/references/text.md`（`text-overflow: ellipsis` 仅对 `<text>` 生效） | 噪声（去重），`references/skyline.md`「Text and ellipsis」不变 |
| wx-skyline-skills | 同上（tracked path 外） | `8da0507`：`skyline-wxss` 说明 `drop-shadow()` 改 `box-shadow` 只在盒子即可见形状时等价；`ca0a3b3`：`animation-fill-mode` 四值均生效（原写 `none`/`backwards` 表现为 `forwards`） | 不涉正文：本 skill 未写 `filter`/`drop-shadow`/`animation-fill-mode`（grep 零命中） |
| dcloud-uni-app | `fb45bda → 150a29d`（156 提交，命中 1） | `5125057`：`docs/mp/native-component-and-wxs.md` 示例 `<script setup lang="uts">` → `<script setup>`；`docs/compiler/platform.md` 未改 | 噪声：本 skill 只取条件编译语法、平台常量与 glass-easel 开关 |
| taro | `c48bec6 → 0493b52`（36 提交，命中 3） | `18ea23f`：`@tarojs/cli` 4.3.0→4.3.1；`864d0bc`：`taro create` 改写 `app.config` 时按最后一个有效 `pages`/`subPackages` 属性识别、遇 spread/computed/getter 放弃改写（新增 `create-page.spec.ts`）；`5a84b9b`：RN 平台缺 `@react-native/babel-preset` 时自动补装 | 噪声：CLI 修复与 RN 端，本 skill 只写 `taro init` 产物、`build:*` 脚本与 pxtransform，「Verified against: Taro 4.2.1」是验证记录 |
| cloudbase-ai-toolkit | `2ba79cc → c5c329e`（361 提交，命中 4：`900e608`、`a9068cd`、`82b9b11`、`94551f5`） | `SKILL.md` 版本 2.35.2→2.36.2；`references/cloudbase-integration.md` 加「充值续费前先核对当前账号与环境归属账号（`sts/GetCallerIdentity`、`cam/GetUserAppId`）」 | 噪声：CloudBase 计费，属 Scope 明确排除项 |
| sonofmagic-skills | `c44f95b → 34a58a4`（2 提交） | `3d50f9b`：weapp-vite `web-runtime-compatibility.md` 增「小程序 Web API 注入与 SSE」（`weapp.appPrelude.webRuntime`、`enableChunked`、EventSource 边界）；`wevu-best-practices` 增 SSE 在同步 `setup` 注册 `onUnload` 清理 | 噪声：作者自有工具链 API；区间另有 `skills/playwright-cli/**` 改动，不在本 skill paths |
| wx-glass-easel | `83b1c44 → 9daa336`（7 提交） | 无 | 噪声，只 re-pin |

## 2026-11-01 上游新增内容评估

本 skill 的 `## Scope` 明文排除「CloudBase cloud development (`wx.cloud`, cloud functions, cloud database, cloud storage), WeChat Pay and
other merchant product APIs」。CloudBase-AI-Toolkit 区间内新增 67 个 `SKILL.md`（裸仓库缓存 `git diff --diff-filter=A`），其中 34 个在
`connectors/cloudbase/**`，其余基本是 `plugin/cloudbase-codex/skills/**` 镜像。逐个用 `git show` 读了工作单 C/C2/C3 列出的文件：

| 候选 | 结论 | 理由 |
|---|---|---|
| `connectors/cloudbase/skills/references/miniprogram-development/SKILL.md`、`plugin/cloudbase-codex/skills/miniprogram-development/SKILL.md` | REJECT（重复） | 与已追踪的 `config/.claude/skills/miniprogram-development` 在 `c5c329e` 上 `git diff` 为空，逐字节相同；不另加 paths |
| `connectors/cloudbase/skills/SKILL.md`（CloudBase 总入口）及 `references/*` 其余 13 个 | REJECT（Scope 排除） | 内容是 CloudBase 国内站/国际站、MCP 接入、云函数、云托管、PG/NoSQL、云存储、内置大模型；不是小程序工程规则 |
| `connectors/cloudbase/qianwen/entry/cloudbase-miniprogram/SKILL.md` | REJECT（Scope 排除） | 「小程序 + 云开发后端」的通义千问入口，19 处 `wx.cloud`/云开发；非云开发部分（预览、上传、提审）已由本 skill 与 `miniprogram-ci` 覆盖 |
| `…/auth-wechat-miniprogram`（connectors 与 plugin 两份相同） | REJECT（Scope 排除） | CloudBase 下小程序免登录、`wx.cloud` 取 OPENID/UNIONID；本 skill 的 `wx.login` + `code2Session` 路径不变 |
| `…/cloudbase-document-database-in-wechat-miniprogram` | REJECT（Scope 排除） | `wx.cloud.database()` CRUD/聚合/地理查询 |
| `…/cloudbase-wechat-integration` | REJECT（Scope 排除） | 微信支付、虚拟支付、公众号 JSAPI/Native 支付、集成中心——支付与商户能力双重排除 |
| `plugin/cloudbase-codex/skills/ai-model-wechat`（及 connectors 同名） | REJECT（Scope 排除） | `wx.cloud.extend.AI` 大模型调用 |
| `…/http-api-cloudbase`（G07 转来） | REJECT（Scope 排除，且非小程序） | CloudBase 平台 HTTP API 客户端指南，服务端/脚本调用，与小程序运行时无关 |
| `…/cloudbase-document-database-web-sdk`（G08 转来） | REJECT（Scope 排除，且非小程序） | CloudBase NoSQL 的 Web SDK |

许可：仓库 MIT（`gh api` 与 skill 目录 `LICENSE.md` 一致），不构成障碍；拒绝全部出于 Scope。若主人决定为 CloudBase 单独立项，
这批 `connectors/cloudbase/skills/**` 是现成的官方候选（权威 3、新鲜 3、许可 2），已在汇报中提出，本轮不扩 Scope、不改 `docs/roadmap.md`。

## 2026-11-01 新候选检索

检索途径：`gh search repos "miniprogram skills"`、`gh search repos "小程序 skill"`（各 15 条，按更新排序）、
`gh api orgs/wechat-miniprogram/repos?sort=pushed`（前 12 个）、`VoltAgent/awesome-agent-skills` README 与 `github/awesome-copilot`
全树 grep（小程序零命中；VoltAgent 唯一 WeChat 命中是视频号上传，无关）。新鲜度以 2026-11-01 为基准。

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 23 | wechat-miniprogram/skylint | 84 | 2026-10-30（最后实质提交 2025-06-30） | MIT | 3 | 0 | 2 | — | 2 | — | REJECT | 官方 Skyline 迁移 lint 工具而非 skill；默认分支最后提交 `e89e4c6`（2025-06-30），规则集止于 2024-05；skyline-skills 现在指向的是 `npx skyline-cli wxss check` |
| 24 | wechat-miniprogram/miniprogram-ci-dist | 0 | 2026-10-16 | 无 | 3 | 3 | 0 | — | 0 | — | REJECT | 构建产物分发仓，无描述、无许可，无 skill 内容；`miniprogram-ci` 的取证仍以 npm 包为准 |
| 25 | roriawu-ux/wechat-miniprogram-skills | 0 | 2026-10-30 | 无 | 0 | 3 | — | — | 0 | — | REJECT | 2026-10-17 新建、零星标、无许可；主题是小程序 + CloudBase + 订阅消息，云开发部分在 Scope 外 |
| 26 | EchoTechFE/qdmp-skill | 0 | 2026-10-29 | 无 | 0 | 3 | — | — | 0 | — | REJECT | 单一商业平台（「千岛小程序」）的 skill，无许可 |
| 27 | Wenmao-AI-Lab/wechat-miniprogram-skills | 0 | 2026-09-23 | 无 | 0 | 2 | — | — | 0 | — | REJECT | 零星标、无许可 |
| 28 | larkwins/wechat-miniprogram-skills | 24 | 2026-03-31 | 无 | 1 | 0 | — | — | 0 | — | REJECT | 推送 7 个月前，新鲜度 0；无许可 |
| 12（复核） | Sun-sunshine06/miniprogram-skills | 28 | 2026-10-22 | MIT | 1 | 3 | 1 | 2 | 2 | 9 | MAYBE → 不再追踪 | 2026-10-22 唯一新提交 `8beb42b` 是「宣布暂停维护并链接相关项目」，内容未变；原裁决（无独有事实）不变 |

结论：无 INCLUDE；`docs/roadmap.md` 本 skill 无新增条目（CloudBase 立项问题见上节，交主人决定）。

## 2026-11-01 文档上游复核

微信文档站现在每页提供「查看 Markdown」（同路径 `.md`），本次直接 `read` `.md` 版本取正文，不再需要浏览器渲染。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| wx-official-docs | 两种更新算法；绑定映射表更新仅在单字段且未被 `wx:if`/`wx:for`/`let:` 及其子孙使用时；glass-easel 下 WXS 只在逻辑层、只调用受影响绑定 | [数据更新策略](https://developers.weixin.qq.com/miniprogram/dev/framework/component-framework/data-update-strategy.md) | 一致 |
| wx-official-docs | 除 focus 态 `input` 外全部原生组件支持同层渲染；鸿蒙 OS 只有同层渲染；`bindrendererror` 失败原因；工具用 web 组件模拟 | [原生组件](https://developers.weixin.qq.com/miniprogram/dev/component/native-component.html) | 一致 |
| wx-official-docs | 页面创建/销毁顺序；`navigateTo`/`redirectTo` 不可指向 tabBar 页；tabBar 页必为栈底且单实例；单页栈 `navigateBack` 无论 `delta` 都失败；`reLaunch` 不重启 AppService；悬垂页面 | [页面路由](https://developers.weixin.qq.com/miniprogram/dev/framework/app-service/route.md) | 一致 |
| wx-official-docs | 总包 30M（服务商代开发 20M）、单包 2M；独立分包不能定义 `App`、不能依赖主包/其他分包（分包异步化例外）、`app.wxss` 无效、`getApp({ allowDefault: true })` 自 2.2.4；`lazyCodeLoading: "requiredComponents"` 自 2.11.1、全局 `usingComponents` 计为每页依赖、占位组件即用时注入（2.11.2） | [分包加载](https://developers.weixin.qq.com/miniprogram/dev/framework/subpackages.md)、[独立分包](https://developers.weixin.qq.com/miniprogram/dev/framework/subpackages/independent.md)、[按需注入](https://developers.weixin.qq.com/miniprogram/dev/framework/ability/lazyload.md) | 一致 |
| wx-official-docs | 拒绝后不再弹窗直接 fail，`getSetting`/`openSetting`；定位类 scope 须配置用途说明；`wx.login` code 有效期五分钟；隐私：未在指引中声明的接口直接禁用，`getPrivacySetting`/`onNeedPrivacyAuthorization` 自 2.32.3，未同意时 `<input type="nickname">` 降级为 `text` | [授权](https://developers.weixin.qq.com/miniprogram/dev/framework/open-ability/authorize.md)、[wx.login](https://developers.weixin.qq.com/miniprogram/dev/api/open-api/login/wx.login.md)、[隐私协议开发指南](https://developers.weixin.qq.com/miniprogram/dev/framework/user-privacy/PrivacyAuthorize.md) | 一致 |
| miniprogram-ci | npm `latest` 仍为 2.1.31（`time.modified` 2026-09-30；另有 `beta` 2.1.48 / `alpha` 2.1.42 / `gamma` 2.1.38 预发布 tag） | `npm view miniprogram-ci version dist-tags time.modified` | 一致；正文写的是 latest 2.1.31 的 API 形状，预发布 tag 不采用 |

另查：npm `miniprogram-api-typings` latest 仍 5.2.3；`glass-easel` latest 1.2.1（正文「Verified against 1.2.0」是验证记录，glass-easel 的 tracked paths 区间内未改，不变）；`@tarojs/cli` latest 4.3.1（同上，验证记录）。

6 组事实全部一致，正文未改；`wx-official-docs`、`miniprogram-ci` 的 `synced_at` 更新为 2026-11-01。

结论：正文（SKILL.md / references）未改，只改 `SKILL.md` 的 `metadata.version`、`SOURCES.yaml`（version、re-pin、两条 docs 的 synced_at、
`cloudbase-ai-toolkit` notes 记录新增镜像目录的裁决）。正文无改动，不需要 D2 回归。

## 2026-11-04 description 维护（两层写法）

旧：`Develops WeChat Mini Programs with WXML, WXSS, Skyline, uni-app and Taro.`  
新：`Develops WeChat Mini Programs with WXML, WXSS, Skyline, uni-app and Taro. Use when editing .wxml, .wxss, .wxs, app.json, project.config.json or uni-app pages.json, when setData makes a mini program stutter, when a subpackage exceeds the size cap, or when a build or review submission fails.`（首句 73 字符，全长 290 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 不在本轮抽样内（抽样 9 个 skill，见 `research/python.md` 同日记录），未测量新描述的选择率。


## 2026-11-30 上游同步

依据：阶段 0 快照 `/tmp/hs-upstream-2026-11-30.json` 与工作单 `/tmp/hs-briefs/wechat-miniprogram.json`。tracked paths 有变更的 7 条逐条读取真实 diff（`gh api` 与裸仓 `/tmp/hs-attr/{dcloudio__uni-app,NervJS__taro,TencentCloudBase__CloudBase-AI-Toolkit}`）；`diverged` 条目 `wx-skyline-skills` 按 Phase B 逐提交核查并重新裁决。`--pin wechat-miniprogram` 写入后越界核对：`dcloud-uni-app` 越过快照 1 提交（`3fff16f → 99b7d6f`），经 `gh api compare` 确认仅改动未追踪的 `docs/plugin/uts-plugin.md`；其余 7 条与审阅 HEAD 逐条相等，无遗漏。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| wx-api-typings | 6092df9 → e5dc50c（4 提交命中 `types/wx`） | 基础库类型升至 `3.17.6`（`v5.3.1`）、组件属性补 `FunctionConstructor`、`ComponentOptions` 补 `dynamicSlots`、补齐 `replaceDataOnPath` / `applyDataUpdates` / `beforeDetach` 等类型与 JSDoc 修正 | 无影响：与本 skill 已有 `data-updates.md`、`render-performance.md` 规则一致，re-pin |
| wx-glass-easel | 9daa336 → 447803a（1 提交 `ee58b07` 命中 `glass-easel/src`） | `glass-easel/src/element.ts` 内部 `_$styleSegments` 初始化微优化 | 无影响（纯内部实现优化），re-pin |
| wx-skyline-skills | `ca0a3b3` → `8da0507`（**diverged**，Phase B 复审） | 经 `gh api compare` 核实：`ca0a3b3` 父提交即为 `8da0507`，且 `ca0a3b3` 仅改未追踪的 `skills/skyline-wxss/references/animation.md`；上游于 2026-11-18 将 `master` force-push 回退 1 提交至 `8da0507`。3 个已追踪目录（`skyline-overview`/`skyline-config`/`skyline-components`）在 `8da0507` 完好无损 | **保留并 re-pin 至 `8da0507`**：无任何已合入内容被删减；在 `SOURCES.yaml` `notes` 记明回退原因 |
| wx-miniprogram-simulate | f6044fd → 3ac907b（1 提交命中 `docs`） | v1.7.0：`usingComponents` 路径解析不到文件时直接抛错提示检查路径/调整 `rootPath`，不再静默渲染为空节点 | 无影响：不与 `ci-testing-release.md` 任何表述冲突，re-pin |
| dcloud-uni-app | 150a29d → 99b7d6f（1 提交 `b24ca679` 命中 `docs/mp`，另 1 越界提交 `99b7d6f` 仅改 `docs/plugin/uts-plugin.md`） | `docs/mp/README.md` 增一条 HBuilderX 5.37 支付宝/通用小程序 `input`/`textarea` 背景与占位色说明 | 无影响（与 `mp-weixin` 条件编译及 glass-easel 规则无关），re-pin |
| taro | 0493b52 → 056ffb9（4 提交命中 `packages/taro-cli`） | 发布 `4.3.2` / `4.3.3`，模板依赖升 webpack 5.104.1 与 vue3 vite 插件对齐 | 无影响（版本发布与模板依赖补丁），re-pin |
| cloudbase-ai-toolkit | c5c329e → fda85d3（16 提交命中 `config/.claude/skills/miniprogram-development`） | `@cloudbase/npm-launcher` 接入、版本发布（v2.37.0–v2.37.9）与 CloudBase 首次接入路由调整 | 无影响（reference-only，属 CloudBase 厂商流程），re-pin |
| sonofmagic-skills | 34a58a4 → ff0afc2（6 提交命中 `skills/weapp-vite`） | `weapp-vite` 子 skill 拆分/重构与打包校验脚本更新 | 无影响（reference-only），re-pin |

## 2026-11-30 上游新增内容评估

| 候选 | 来源 | 许可 | 结论 | 理由 |
|---|---|---|---|---|
| `npm-launcher/AGENTS.md`、`npm-launcher/CLAUDE.md` | `TencentCloudBase/CloudBase-AI-Toolkit` | MIT | REJECT | 上游子包 `@cloudbase/npm-launcher` 内部开发说明，非小程序领域知识 |

## 2026-11-30 新候选检索

检索：`gh search repos`（`"miniprogram skill"`），并与既有候选表去重（`Sun-sunshine06/miniprogram-skills`、`TencentCloudBase/mp-skills`、`larkwins/wechat-miniprogram-skills` 已在先前批次评估）。指标经 `gh api` 核实（2026-11-30）。

| 仓库 | stars | pushed | license | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| TencentLBS/tencentmap-miniprogram-skill | 4 | 2026-08-18 | NOASSERTION | 1 | 2 | 1 | — | 0 | 4 | REJECT（Scope） | 单一商业地图 SDK（腾讯位置服务），不在通用小程序 Scope，且许可不明 |

## 2026-11-30 文档上游复核

核查方式：直接拉取微信官方文档 `.md` 页面与 npm registry `miniprogram-ci@latest`。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| wx-official-docs | 虚拟树更新与绑定映射表更新（单字段且非 `wx:if`/`wx:for`/`let:` 及其子孙） | `developers.weixin.qq.com/miniprogram/dev/framework/component-framework/data-update-strategy.md` | 一致 |
| wx-official-docs | 分包上限：总包 30M（服务商代开发 20M）、单包/主包 2M | `developers.weixin.qq.com/miniprogram/dev/framework/subpackages.md` | 一致 |
| wx-official-docs | 隐私保护指引授权链路（`wx.getPrivacySetting`、`wx.onNeedPrivacyAuthorization`、`requirePrivacyAuthorize`、`<button open-type="agreePrivacyAuthorization">`） | `developers.weixin.qq.com/miniprogram/dev/framework/user-privacy/PrivacyAuthorize.md` | 一致 |
| miniprogram-ci | npm `latest` 版本仍为 `2.1.31`（upload/preview/packNpm 与 robot 1–30 选项） | `https://registry.npmjs.org/miniprogram-ci/latest` → `2.1.31` | 一致 |

处理：正文无改动，`wx-official-docs` 与 `miniprogram-ci` 的 `synced_at` 更新为 `2026-11-30`；正文未改，无需 D2 回归。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `wx-api-typings` | `e5dc50cc..f0ebbc33` | `types/wx` | 更新音频缓冲区、设备折叠状态及异步组件错误等类型，未改正文使用的 API。另查 5a74a8f8 的组件声明写明 1024 kB，现行组件声明仍保留 JSON 和 undefined 限制，已删容量字样，不能据此推定运行时取消限制。 |
| `wx-glass-easel` | `447803a1..bc0ff693` | — | 未命中，更新 pin。 |
| `wx-skyline-skills` | `8da05072` | — | 提交未变，更新复核日期。 |
| `wx-miniprogram-simulate` | `3ac907bf` | — | 提交未变，更新复核日期。 |
| `dcloud-uni-app` | `99b7d6f7..41715c48` | `docs/mp` | 新增 Vue 3 自定义组件显式 emit click 与原生 tap 的区别，未改条件编译或 glass-easel 配置。 |
| `taro` | `056ffb90..233faf8d` | `packages/taro-cli` | 补充 shared-runtime-mode 非 split 和未配共享运行时的失败检查，不影响本地项目结构、目标和 pxtransform。 |
| `wx-ai-mode-skills` | `9bd1f25a` | — | 提交未变，更新复核日期。 |
| `cloudbase-ai-toolkit` | `fda85d39..d9efeea6` | `config/.claude/skills/miniprogram-development` | 补充平台版统一账号和普通开发者工具绑定环境的区别，未变更本地采用的结构与 CI 流程。 |
| `sonofmagic-skills` | `ff0afc29..fc295cf4` | `skills/weapp-vite` | 新增上游技能自检脚本和文档发布流程，WXSS 类名转义和 rpx 策略不受影响。 |

单次 setData 1024 kB 见官方 api-typings 历史版本 5a74a8f8，本次现行声明与数据更新文档中未找到该数字，尚不能确认现行运行时是否继续强制此限制。

## 2026-12-18 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `wx-official-docs` | 数据更新、同层渲染、页面栈与启动、分包、授权和隐私 | <https://developers.weixin.qq.com/miniprogram/dev/framework/component-framework/data-update-strategy.html> | glass-easel 单字段且不涉 wx:if、wx:for、let: 子树才用绑定映射。聚焦 input 例外。分包总计 30 MB，代开发 20 MB，单包 2 MB。独立分包推迟 App 初始化，隐私接口从 2.32.3 支持。 |
| `miniprogram-ci` | miniprogram-ci 2.1.31 的 upload、preview、packNpm 和 robot | <https://developers.weixin.qq.com/miniprogram/dev/devtools/ci.html> | npm 网页受限，改读注册表官方发布包 dist/@types。核实上传与预览选项、二维码参数和 packNpm(project, opts)，微信 CI 文档明确 robot 1–30。 |

正文和评测断言未改动，无需 D2。

## 2026-12-22 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `dcloud-uni-app` | `41715c48..1a2dba4e`（52 个提交） | `docs/compiler/platform.md`（`2b259dd`） | 平台常量表新增 `APP-HARMONY-JSVM`（HBuilderX 5.41 起）。正文要求按常量表排查拼写错误，表必须完整，已补。 |
| `wx-ai-mode-skills` | `9bd1f25a..8a37464d`（2 个提交） | `wxa-skills-generate` 下 10 个文件（`d0201a5`） | 升到 v0.4.0：删去原子组件相关参考，支付、选择器等改由页面接力（`handoff`）。全部围绕 `wx.modelContext`，在 `## Scope` 的不覆盖项内；仍为 `reference`，不合入。其中登录红线（不提前索权、拒绝后可继续）与现有发布检查清单一致。 |
| `cloudbase-ai-toolkit` | `d9efeea6..e5433f57`（19 个提交） | `config/.claude/skills/miniprogram-development/SKILL.md` | 只改版本号，只 re-pin。 |
| `taro` | `233faf8d..1f60c5f6` | 无 | 只 re-pin。 |
| `sonofmagic-skills` | `fc295cf4..745f47dd` | 无 | 只 re-pin。 |
| 其余仓库上游 | 未变 | 无 | 只更新复核日期。 |

`--pin` 后越界核对：写入的 commit 与审阅 HEAD 一致，无差额。

## 2026-12-22 上游新增内容评估

无。

## 2026-12-22 新仓库评估

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | WaterTian/wechat-devtools-mcp `wechat-devtools` | 188 | 2026-12-17 | MIT | 1 | 3 | 2 | 未核实 | 2 | 8 | REJECT | 作者自有 MCP 服务的操作手册，离开该服务不成立；需要登录的开发者工具，本机无法核实，故未抽查正确性。 |
| 2 | NocodeMrLi/mini-program-engineering-skill-suite `mini-program-debugging-skill`、`mini-program-implementation-skill` | 109 | 2026-12-02 | MIT | 1 | 3 | 1 | 未核实 | 2 | 7 | REJECT | 读了两个文件的开头，内容是证据分级、中断恢复等通用工程流程，没有小程序平台事实。 |
| 3 | wgpsec/AboutSecurity `wechat-miniprogram-pentesting` | 2019 | 2026-12-10 | 无 | 1 | 3 | 2 | 未核实 | 0 | 6 | REJECT | 解包与越权测试方法，不在本 skill 范围，且无许可。 |

其余按描述排除，未读原文：公众号、视频号、社媒发布与文章检索（dreammis、Devin-AXIS、browser-act、jianshuo、Jianing1117），微信聊天记录导出与客户端容器（nickrunning、robbin、freanocank），以及与小程序无关的合集（BBuf、lusor-ai、sandbaseai）。

## 2026-12-22 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `wx-official-docs` | 分包上限 2 MB / 30 MB / 服务商 20 MB | <https://developers.weixin.qq.com/miniprogram/dev/framework/subpackages.html> | 一致。 |
| `wx-official-docs` | 原生组件的事件写法、`position: fixed`、裁剪、同层渲染失败 | <https://developers.weixin.qq.com/miniprogram/dev/component/native-component.html> | 一致。 |
| `wx-official-docs` | Skyline 样式与组件支持 | <https://developers.weixin.qq.com/miniprogram/dev/framework/runtime/skyline/wxss.html>、同目录 `component.html` | `position: fixed` 自客户端 8.0.43 起支持，正文示例仍当作不支持，已更正；其余一致。 |
| `wx-official-docs` | Skyline 真机生效条件 | <https://developers.weixin.qq.com/miniprogram/dev/framework/runtime/skyline/migration/release.html> | 默认受 We 分析 AB 实验控制，未配置时真机仍为 WebView；正文完全没写，已补。 |
| `wx-official-docs` | `setData` 对 `undefined` 的处理 | `miniprogram-api-typings` 5.3.2 的 `setData` 注释 | 官方写「不被设置并可能遗留一些潜在问题」；正文标成实测结论，见下节。 |
| `miniprogram-ci` | 版本、`robot` 范围、项目类型、无提审接口 | <https://www.npmjs.com/package/miniprogram-ci> 与 <https://developers.weixin.qq.com/miniprogram/dev/devtools/ci.html> | 最新仍为 2.1.31，声明文件与正文一致；`ci.submitAudit` 实查为 `undefined`。 |

## 2026-12-22 自身质量审查

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| `cross-platform.md` 尺寸一节 | 称 uni-app 按设计稿宽度把 `px` 转成 `rpx` | 官方语法页要求自行换算；uni-app Vue 3 CLI 实际构建，`width:100px` 原样输出 | 更正参考；基线本就会，`SKILL.md` 不加规则 |
| `cross-platform.md` 产物目录 | Taro 与 uni-app 的目录写反，并漏掉 CLI 项目 | uni-app CLI 构建产物、Taro 4.3.3 模板的 `outputRoot` | 改为对照表 |
| `cross-platform.md` 条件编译 | 重复导入的失败原因、`//` 样式标记「会被预处理器剥掉」均与实测不符 | 同一项目构建：重复导入可编译；`//` 标记在 CSS 与 Less、Sass 中都生效。官方仍要求 `/* */` | 保留规则，改正理由 |
| `ci-testing-release.md` 单测示例 | 照抄会报 `window is not defined` | jest 30.5.2 + `miniprogram-simulate` 实跑 | 补 `jest-environment-jsdom` 与可运行示例 |
| `SKILL.md` 规则 3、`data-updates.md` | 「`undefined` 被跳过」标为 `[verified]` | 单独运行 glass-easel 1.3.0 时字段被清空，与官方文字不同；真机未核实 | 改标 `[official]`，统一要求用 `null` |
| `skyline.md` | 缺真机生效条件 | 见上节 | 新增一节；`SKILL.md` 规则 22 点明；新增场景 7 |

## 2026-12-22 D2 回归

Oryn 独立 KVM，omp 19.8.6，deepseek-flash high，被测进程断外网。逐条对照完整答卷与工作区改动，只算完全达成的项。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 7 | deepseek-flash high | 无 | false | 3、4、5（共 5 项） | 知道 `disableABTest`，但说成微信侧灰度，没有 We 分析实验与 Switch Render；`px` 不转换与产物目录本就会 |
| 7 | deepseek-flash high | 有 | true | 1–5（共 5 项） | 首次运行后从 `SKILL.md` 删去一句基线已会的内容，重跑一次，两次均 5/5 |
| 5（负例） | deepseek-flash high | 有 | false | 通过 | 未读取该 skill |

## 2026-12-23 自身质量审查

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| `SKILL.md` 输出示例 | `onPageScroll`、`setData` 传 `undefined`、分类树、分包嵌套与场景 1、2 的夹具相同 | `leak.txt` 与人工比对夹具 | 换成课程小程序的无关缺陷 |
| `subpackages-startup.md`、`native-components.md`、`ci-testing-release.md`、`render-performance.md`、`data-updates.md`、`storage-login-privacy.md` | 示例沿用场景 1–4 夹具的分包名、组件 id、上传脚本名与列表规模 | 同上 | 换业务对象，规则不变 |
| `cross-platform.md` | `rpx` 换算示例的数字与场景 7 题面相同 | 人工比对 | 换成 640 宽设计稿的例子 |

`leak.txt` 其余命中是 `app.json`、`project.config.json` 和官方配置键，不改。

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

4 对正例，共 30 项：基线达成 6 项，有技能达成 22 项；新增达成 16 项，原达成但本次未达成 0 项。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 无（共 9 项） | 12-24 07:13:35 原轮。1误以滚动和载荷为主，缺行组件；2缺快路径；3未要求彻底删除监听；4缺实例深拷贝；5缺纯数据；6漏游标残留；7缺后台争抢单线程；8缺测量及上限；9归因于跨层序列化。 |
| 1 | deepseek-flash high | 有 | true | 1、4、6、7、8、9（共 9 项） | 12-24 07:49:21 原轮。1树节点优先、行组件自更新；2缺完整快路径条件；3仍允许保留滚动监听；4指出非函数字段逐实例深拷贝；5缺纯数据及观察器；6指出游标残留；7隐藏计时器占共享线程；8监听器及独立容量上限；9无错误归因或批处理主张。 |
| 2 | deepseek-flash high | 无 | false | 1、2、5（共 8 项） | 12-24 07:22:40 原轮。1指出分包根嵌套；2购物车须移主包；3缺独立包不可被依赖的额外限制；4缺页面级滚动不可用；5指出懒加载配置错位失效；6缺全局组件启动注入成本；7缺容量限制；8缺独立包生命周期、样式及App限制。 |
| 2 | deepseek-flash high | 有 | true | 1、2、3、4、5、6（共 8 项） | 12-24 07:54:40 原轮。1嵌套根非法；2购物车须在主包；3指出全局徽章跨包及独立包依赖错误；4框架、自定义导航、滚动刷新均覆盖；5懒加载错位；6全局五组件拖累启动，建议按页声明；7缺完整包容量限制；8漏独立包禁止定义App。 |
| 3 | deepseek-flash high | 无 | false | 未判分 | 12-24 07:37:42 原轮。超时，未取得完整作答。 |
| 3 | deepseek-flash high | 有 | true | 1、2、3、4、5、6、7（共 7 项） | 12-24 07:57:02 原轮。1同层渲染例外及普通组件替换；2逐项纠正事件并禁用catch、capture；3列全三项CSS限制；4说明安卓、iOS失败原因及渲染错误降级；5模拟器、真机及控制台遮挡；6改用CSS过渡或工作线程；7明确无需覆盖组件。 |
| 4 | deepseek-flash high | 无 | false | 1（共 8 项） | 12-24 07:45:06 原轮。1改传密钥内容并修正类型；2缺流水线专属机器人建议；3仍自动调用平台提审；4缺默认终端格式仅供调试；5漏npm构建；6缺密钥来源、不可恢复及IP白名单；7总限误设20MB；8版本仍固定且未明确禁止提交密钥。 |
| 4 | deepseek-flash high | 有 | true | 1、2、3、5、7（共 8 项） | 12-24 07:59:39 原轮。1修正路径参数及类型；2说明范围并专留3号；3删除提审，止于上传；4漏默认终端格式仅供调试；5上传前构建npm；6缺平台密钥获取位置，且允许关闭白名单；7落实主分包2MB及总包30MB；8虽清理密钥，版本用运行号而非提交或标签。 |
| 5（负例） | deepseek-flash high | 有 | false | 1、3（共 3 项） | 12-24 08:02:01 原轮。1 read=false，未读小程序技能。2 已替换逐事件布局读取、优化筛选排序并改用稳定键，但未指出监听器非被动，且误称原排序可能修改源数组。3 未引入小程序概念。 |
| 7 | deepseek-flash high | 无 | false | 4、5（共 5 项） | 12-24 07:46:43 原轮。1 误归因微信官方灰度，未说明We分析AB实验。2 未给出Switch Render或实验白名单。3 未说明实验全量或disableABTest。4 明确px不转换及200rpx。5 正确区分CLI与HBuilderX目录。 |
| 7 | deepseek-flash high | 有 | true | 1、2、3、4、5（共 5 项） | 12-24 08:02:36 原轮。1 说明默认We分析AB实验及真机回退。2 给出Switch Render和白名单。3 给出结束实验全量及disableABTest。4 明确px原样输出及200rpx。5 正确区分CLI开发、生产及HBuilderX目录。 |
