# laravel 调研记录

**单一权威上游改写**（官方厂商特例判据：`laravel/boost` 官方 skill 仓库 merged + `laravel.com/docs`
官方文档 merged + 多个社区上游）。

> 模板：`templates/research.md`。流程见 `docs/workflow.md`，评分量表见 `docs/skill-standard.md` 第 9 节。

## 调研日期与检索途径

- 调研日期：2026-09-11
- 复核日期：
- 检索途径：
  - `web_search`：`"Laravel Claude agent skill SKILL.md github 2026"`
  - `gh search repos "laravel skill"` / `"laravel agent skills"`（各 40 条，见候选表）
  - `gh search code "laravel-best-practices" --filename SKILL.md`（30 条，用于分辨
    「独立作品」与「被 `boost:install` 复制进业务仓库的官方副本」）
  - `github/awesome-copilot`：`gh api .../git/trees/main?recursive=1 | grep -iE 'php|laravel'`
  - 领域官方组织：`laravel/`（boost、agent-skills、docs、framework、pennant）、
    `livewire/`、`pestphp/`、`php/`
- GitHub API 核对方式：`gh api repos/<owner>/<repo> --jq '{stars:.stargazers_count, pushed:.pushed_at, license:.license.spdx_id}'`
  （`gh auth status` 正常，账号 Lynricsy，全程登录态）

## 候选表

评分：权威 0–3 / 新鲜 0–3 / 具体 0–3 / 正确 0–3 / 许可 0–2。总分 ≥8 INCLUDE，5–7 MAYBE，≤4 REJECT。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | laravel/boost `.ai/laravel/skill/laravel-best-practices`（SKILL.md + 20 个 rules/） | https://github.com/laravel/boost | 3611 | 2026-09-10 | MIT | Eloquent / 查询性能 / 迁移 / 校验 / 路由 / 队列 / 缓存 / HTTP client / 错误 / 事件 / 邮件 / 调度 / 集合 / Blade / 配置 / 风格 / 架构 | 3 | 3 | 3 | 3 | 2 | **14** | INCLUDE | 官方维护，20 个 rules 全是「做什么 + 为什么」的可执行规则，抽查 `retry_after`、`Cache::remember` falsy、`chunkById` 三条与官方文档一致。本 skill 主干 |
| 2 | laravel/boost `.ai/laravel/skill/testing-best-practices`（SKILL + 9 个 rules/） | https://github.com/laravel/boost | 3611 | 2026-09-10 | MIT | 测试价值判定 / 命名 / 断言 / 端点覆盖 / 工厂数据 / 隔离与确定性 / 安全 / 套件性能 / 评审清单 | 3 | 3 | 3 | 3 | 2 | **14** | INCLUDE | 目前见过最完整的 Laravel 测试设计规范；`Event::fake()` 与工厂模型事件的顺序陷阱、`BCRYPT_ROUNDS=4`、并行三条件都是别处没有的 |
| 3 | laravel/boost `.ai/pennant/skill/pennant-development` | https://github.com/laravel/boost | 3611 | 2026-09-10 | MIT | Pennant 定义 / 检查 / Blade / 作用域 | 3 | 3 | 1 | 3 | 2 | 12 | INCLUDE（薄） | 官方但只是 API 示例，「常见陷阱」仅两条。作为骨架采纳，真正的失败模式（首次解析即落盘、purge、null 作用域）全部来自官方文档 |
| 4 | laravel/boost `.ai/livewire/4/skill/livewire-development` | https://github.com/laravel/boost | 3611 | 2026-09-10 | MIT | Livewire 4 组件形态 / v3→v4 变更 / 指令 / 测试 | 3 | 3 | 3 | 3 | 2 | **14** | INCLUDE | v4 的 SFC/MFC/class 三形态、⚡ 前缀可配置、`wire:model` 不再冒泡子事件等，全是版本迁移期的高价值差异 |
| 5 | laravel/boost `.ai/php/*`、`.ai/pest`、`.ai/phpunit`、`.ai/pint`、`.ai/laravel/core.blade.php`、`.ai/laravel/12/core.blade.php`、`.ai/foundation.blade.php`、`.ai/enforce-tests.blade.php` | https://github.com/laravel/boost | 3611 | 2026-09-10 | MIT | 现代 PHP 约定 / 8.4 与 8.5 语法 / Pest 与 PHPUnit 运行方式 / Pint / Artisan `make:` / 骨架差异 | 3 | 3 | 2 | 3 | 2 | 13 | INCLUDE | `.blade.php` 是模板不是成品，需剥离 `$assist->` helper 与 `@scoped`；剥离后是官方口径的 PHP/工具链约定 |
| 6 | laravel/boost `.ai/volt/skill/volt-development`、`.ai/folio/skill/folio-routing` | https://github.com/laravel/boost | 3611 | 2026-09-10 | MIT | Volt 单文件组件 / Folio 文件路由 | 3 | 3 | 2 | 3 | 2 | 13 | 部分 INCLUDE | Volt 的「先看项目用函数式还是类式」并入 `blade-and-livewire.md`；Folio 是可选包且与本 skill 的路由章节重复，本轮不写入正文，留待后续同步重估 |
| 7 | laravel/boost `.ai/deployments/skill/deploying-to-cloud` | https://github.com/laravel/boost | 3611 | 2026-09-10 | MIT | Laravel Cloud 部署清单 | 3 | 3 | 2 | 3 | 2 | 13 | **排除（越界）** | 内容质量没问题，但属于托管控制面。用户拍板的边界把 Laravel Cloud/Forge 明确排除在本 skill 之外，正文只写「Not covered」 |
| 8 | laravel/boost `.ai/fluxui-free`、`.ai/fluxui-pro`、`.ai/tailwindcss/*` | https://github.com/laravel/boost | 3611 | 2026-09-10 | MIT | 商业 UI 套件 / Tailwind | 3 | 3 | 2 | 3 | 2 | 13 | **排除（越界）** | Flux 是商业组件库说明书；Tailwind 与视觉样式归 `frontend-design`，不进框架 skill |
| 9 | laravel/agent-skills `laravel/skills/starter-kit-upgrade`（+ 8 个 bash 脚本） | https://github.com/laravel/agent-skills | 716 | 2026-09-09 | NONE（API `license: null`） | starter kit 特性回合并的安全流程 | 3 | 3 | 3 | 3 | 0 | 12 | INCLUDE（窄） | 只取其「安全契约」：工作树必须干净且不代为 stash、专用分支、每特性一次提交、不自动合并被定制的文件与 lockfile、以「改动前通过的检查改动后仍通过」为验收。脚本本身绑定 starter kit，不搬 |
| 10 | laravel/agent-skills `laravel-cloud/skills/deploying-to-cloud`、`laravel-nightwatch/skills/configure-nightwatch` | https://github.com/laravel/agent-skills | 716 | 2026-09-09 | NONE | Laravel Cloud 部署 / Nightwatch 监控接入 | 3 | 3 | 2 | 3 | 0 | 11 | **排除（产品包装）** | 两者都是「教 agent 怎么配置我们家的付费 SaaS」——Cloud 是托管平台、Nightwatch 是监控产品，其内容随产品面板变化而非随框架变化，且与本 skill 的边界（不覆盖托管）直接冲突。同理排除 `laravel-lsp`（只有 plugin.json，无 skill） |
| 11 | laravel.com/docs（源仓库 laravel/docs，13.x 分支） | https://laravel.com/docs/13.x | 3485 | 2026-09-08 | MIT | 全框架 | 3 | 3 | 3 | 3 | 2 | **14** | INCLUDE | 许可实查：`laravel/docs` 的 `license.md` 与仓库 LICENSE 均为 MIT（Taylor Otwell），API `spdx_id` 也是 MIT → 可 `merged` 而非 `reference`。版本敏感事实的唯一权威 |
| 12 | laravel/framework 源码（13.x） | https://github.com/laravel/framework | 34904 | 2026-09-10 | MIT | 队列属性解析实现 | 3 | 3 | 3 | 3 | 2 | **14** | INCLUDE（窄） | 只读三处：`Queue::createPayloadArray`/`getJobBackoff`、`Queue/Attributes/*`、`Support/Traits/ReadsClassAttributes`。用来定「属性 vs 属性字段」的优先级，见裁决 1 |
| 13 | laravel/pennant `resources/boost/skills/pennant-development` | https://github.com/laravel/pennant | 593 | 2026-08-13 | MIT | Pennant | 3 | 3 | 1 | 3 | 2 | 12 | 合并同源 | 与候选 3 是同一份内容的两个发布位置（boost 从各包收集 skill）。按一个上游计，`SOURCES.yaml` 只登记 boost 侧路径，避免重复署名 |
| 14 | leeovery/agentic-skills `laravel/skills/*`（12 个 skill：actions、architecture、controllers、dtos、enums、exceptions、jobs、models、multi-tenancy、packages、query-builders、…） | https://github.com/leeovery/agentic-skills | 14 | 2026-06-11 | MIT | 分层架构：action / DTO / 自定义 query builder / 多租户 | 1 | 2 | 3 | 2 | 2 | 10 | INCLUDE（窄） | 唯一一份成体系的社区「Laravel 架构观」。取 `#[UseEloquentBuilder]` 自定义 builder 与「job 只是 action 的薄委托」；其「不要用 local scope」与「模型不得有任何行为」的强主张被官方否决（裁决 2） |
| 15 | leeovery/claude-laravel | https://github.com/leeovery/claude-laravel | 43 | 2026-03-26 | MIT | — | 1 | 1 | 0 | – | 2 | 4 | REJECT | 仓库只剩 `LICENSE` + `README`，README 写明「已迁移到 leeovery/agentic-skills」。星数最高但已是空壳，按候选 14 处理 |
| 16 | johnlui/laravel-skills `.agents/skills/laravel-ai-coding-safety` | https://github.com/johnlui/laravel-skills | 4 | 2026-04-13 | MIT | 破坏性 Artisan 命令护栏 | 1 | 1 | 3 | 3 | 2 | 10 | INCLUDE（窄） | 仓库整体是小众任务集（飞书告警、schema 同步），但这一条抓住了 agent 在 Laravel 项目里最贵的事故：`migrate:fresh` / `db:seed` 打到真库。取规则，不取其 `ALLOW_DB_DESTRUCTIVE_COMMANDS` 包装方案 |
| 17 | johnlui/laravel-skills 其余 5 个 skill（exception-feishu-notify、new-project-init、scheduler-timing-metrics、sync-database-schema、unified-api-response） | https://github.com/johnlui/laravel-skills | 4 | 2026-04-13 | MIT | 特定实现蓝图 | 1 | 1 | 2 | 2 | 2 | 8 | 排除（越界） | 都是「把某个具体方案抄进项目」的蓝图（飞书 webhook、统一响应基类），属于团队约定而非框架事实 |
| 18 | AsyrafHussin/agent-skills `skills/laravel-best-practices` | https://github.com/AsyrafHussin/agent-skills | 75 | 2026-08-27 | MIT | Laravel 13 规则索引（7 类 31 条） | 1 | 3 | 1 | 2 | 2 | 9 | MAYBE → reference | 索引里 Performance 与 API Design 两类写着「No rule files exist yet」，实际规则不足；覆盖到的部分官方讲得更准。仅用于交叉核对 13 的话题面（queue routing、vector search） |
| 19 | github/awesome-copilot `agents/laravel-expert-agent.agent.md` | https://github.com/github/awesome-copilot | 38871 | 2026-09-10 | MIT | Laravel 12+ 全面「人设」 | 2 | 3 | 0 | 2 | 2 | 9 | MAYBE → reference | 是 persona 文件（"You are a world-class Laravel expert…" + 能力清单），没有一条可验证规则，且带 `model` / `tools` 等 agent 专属 frontmatter。只用来对话题面 |
| 20 | github/awesome-copilot `instructions/php-symfony.instructions.md` | https://github.com/github/awesome-copilot | 38871 | 2026-09-10 | MIT | Symfony 约定 | 2 | 3 | 2 | 3 | 2 | 12 | REJECT（不相关） | 计划里指定它做「PHP 语言层交叉校验」，实读后 95% 是 Symfony 专属（bundle、Twig、services.yaml），PHP 层只有「构造器注入、避免容器 get()」这类与 boost 重复的通用条目。不采纳任何内容 |
| 21 | PauloFelipeM/agent-laravel-skills（SKILL.md + 40 条 rules） | https://github.com/PauloFelipeM/agent-laravel-skills | 12 | 2026-04-04 | NONE（frontmatter 自称 MIT） | 「Laravel 最佳实践」40 条 | 1 | 1 | 2 | 1 | 0 | 5 | REJECT | 规则命名暴露来源不对：`api-use-interceptors`、`api-use-pipes`、`arch-feature-modules`、`micro-use-health-checks`、`devops-use-config-module` 是 NestJS 词汇被套到 Laravel 上；N+1 那条本身写得不错但不值得为它承担整包的错配风险 |
| 22 | clawvpsai/laravel-skill | https://github.com/clawvpsai/laravel-skill | 2 | 2026-07-18 | NONE | 未知 | 0 | 2 | – | – | 0 | ≤4 | REJECT | 2 星、无许可、无社区采纳信号；与官方 skill 完全重叠，没有引入价值 |
| 23 | CarianLabs/LaravelAgentSkills / mikeu-dev/laravel-skill / jasim-k、shshohagh、abdallhMoukdad 等 `laravel-agent-skills` 同名仓 | 见 `gh search repos "laravel agent skills"` | 0–2 | 2026-03~05 | NONE | 个人试验 | 0 | 1 | – | – | 0 | ≤4 | REJECT | 均为 0–2 星、无许可的个人仓库，多数是 boost 的复制或空壳 |
| 24 | 业务仓库里的 `*/skills/laravel-best-practices/SKILL.md`（cachethq/core、CodeWithDennis/larament、nunomaduro/laravel-starter-kit-inertia-vue、thinktomorrow/chief 等 20+ 个命中） | `gh search code` 结果 | – | – | – | — | – | – | – | – | – | – | 非候选 | 逐个比对确认是 `php artisan boost:install` 把候选 1 复制进各自仓库的产物，不是独立作品。它们的存在反而佐证候选 1 是事实标准 |
| 25 | livewire/livewire `.claude/skills/*`、pestphp/pest `.hod/skills/*` | https://github.com/livewire/livewire · https://github.com/pestphp/pest | 23575 · 11714 | 2026-09-10 · 2026-09-09 | MIT | review-pr / summarize-activity / test / snapshots-update | 3 | 3 | 2 | 3 | 2 | 13 | 排除（对象不对） | 官方且活跃，但服务的是「维护 Livewire/Pest 这个库本身」的贡献者流程（跑仓库测试、总结活动），不是「用 Livewire/Pest 写业务代码」 |
| 26 | wshobson/agents `plugins/web-scripting/agents/php-pro.md` | https://github.com/wshobson/agents | 39558 | 2026-09-07 | MIT | PHP 通用 agent | 2 | 3 | 1 | 2 | 2 | 10 | 排除（无 Laravel 内容） | 该仓库无任何 Laravel skill，仅有一个 PHP persona agent；与候选 19 同类问题 |
| 27 | php/php-src `UPGRADING`（8.4 / 8.5 tag） | https://github.com/php/php-src | 40369 | 2026-09-10 | BSD-3-Clause | PHP 版本特性归属 | 3 | 3 | 3 | 3 | 2 | **14** | INCLUDE（校验用） | 用来确认 `modern-php.md` 里每条语法写对了版本（8.5 才有管道运算符、`array_first/last`、clone-with；8.4 才有 `array_find` 家族）。许可实读：LICENSE 已是三条款 BSD，与 API 的 `spdx_id` 一致 |

## 深度审查

**1. laravel/boost `laravel-best-practices`（候选 1）** — `SKILL.md` 本体只有 82 行，是一张
「关注点 → 规则文件」的索引表，真正的内容在 20 个 `rules/*.md` 里，每个 3–6 KB。frontmatter 干净
（`name` / `description` / `license` / `metadata.author`），没有 agent 专属字段。写法是「反例代码 →
正例代码 → 为什么」，几乎每条都带一句限定（"Use `chunkById()` when updates can change which rows
match the query"），这正是标准第 3 节要的「teach the failure」。开篇的 **Consistency First**
（先看项目已有做法，不一致比不最优更糟）值得整条继承——它是所有框架 skill 最容易漏的第一原则。
弱点：完全不谈版本差异，因为 boost 运行时会按 `composer.lock` 拼装上下文，而独立 skill 没有这个
能力，所以 Laravel 13 的属性化 API 必须由官方文档补上。

**2. laravel/boost `testing-best-practices`（候选 2）** — 9 个 rules 是 `.blade.php` 模板，用
`$pest = $assist->hasPackage('pestphp/pest')` 在 Pest / PHPUnit 两套写法间分支。合入时按「骨架
安装 Pest」定为 Pest 主线并注明每条都有 PHPUnit 对应写法。内容强度高于候选 1：
`rules/isolation.blade.php` 的「先建工厂记录再 `Event::fake()`，否则 `creating` 钩子被吞掉、模型
非法」是真实事故；`rules/review.blade.php` 是可直接照抄的评审清单；`rules/performance.blade.php`
的 `BCRYPT_ROUNDS=4`、并行三条件、`--tia` 都能立刻省时间。与 `test-driven-development` skill 的
分界很清楚：那边管「该不该写这个测试」，这边管「Laravel 里这个测试怎么写才不假绿」。

**3. laravel.com/docs 13.x（候选 11）** — 决定本 skill 版本正确性的上游。`releases.md` 给出
支持矩阵（13 于 2026-03-17 发布，PHP 8.3–8.5；12 的 bug fix 到 2026-08-13、安全到
2027-02-24），`upgrade.md` 给出完整破坏性变更表，`queues.md` / `eloquent.md` / `pennant.md` /
`container.md` / `controllers.md` / `octane.md` 给出所有属性化 API 与陷阱。许可实查后可 merged，
这一步很关键——若按印象当成 `reference`，版本表和破坏性变更表就都不能写进正文。

**4. laravel/agent-skills `starter-kit-upgrade`（候选 9）** — 质量与官方 skill 同级，但主题很窄
（把 starter kit 的某个特性回合并到已定制的项目）。真正可迁移的是它开头的 **Safety contract**：
七条不可协商的前置条件。这套契约对「升级 Laravel 大版本」同样成立，因此抽象后写进
`upgrade-a-laravel-application` workflow 与 `runtime-config-and-upgrades.md` 末节。仓库无 LICENSE
文件（API `license: null`），按无许可规则处理：`license: NONE` + notes，不逐字复制。

**5. leeovery/agentic-skills（候选 14）** — 12 个 skill，观点鲜明：一切业务逻辑进 action，模型只留
关系/cast/简单判定，用自定义 query builder 替代 local scope，DTO 用 spatie/laravel-data。前两条
与 boost 的「不要投机抽象」和官方的 `#[Scope]` 直接冲突（见裁决 2）。有价值的是它对
Laravel 13 属性化的敏感度（`#[UseEloquentBuilder]`、`#[Table]`、`#[ObservedBy]`、`#[UsePolicy]`）
和「job 是 action 的薄委托」——后者恰好解释了为什么 `failed()` 里不该有业务状态。

**6. AsyrafHussin/agent-skills（候选 18）与 awesome-copilot 的两个文件（候选 19、20）** —
三者都是「看起来该收、实读后不该收」。18 的索引承诺 7 类规则、实际两类空文件；19 是人设不是规则；
20 是 Symfony。这三行留在表里，避免下一批再花时间重新评估。

## 冲突与裁决

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| 1 | 队列的 tries / backoff / timeout / uniqueFor 怎么声明 | boost `rules/queue-jobs.md`：`public $tries = 4; public $backoff = [1,5,10]; public $uniqueFor = 3600;` ／ laravel/docs 13.x `queues.md`：只给 `#[Tries(5)]`、`#[Backoff(3)]`、`#[Timeout(120)]`、`#[UniqueFor(3600)]`、`#[FailOnTimeout]`、`#[DeleteWhenMissingModels]`，属性写法已从文档中消失 | Laravel 13 上写属性；同时明确旧属性字段仍然有效，**且当两者都存在时属性字段胜出**，所以一个设置只能选一种写法 | 官方文档 > 官方 skill（更新 > 更旧）；「两者都有效、属性字段优先」不是文档写的，而是实读 `laravel/framework` 13.x 的 `Queue::getJobBackoff()` → `getAttributeValue()` → `Support/Traits/ReadsClassAttributes` 得到：先看运行时属性值是否偏离声明默认值，是则用属性字段，否则读 attribute |
| 2 | local scope 还是自定义 query builder | boost `rules/eloquent.md`：用 `#[Scope]` local scope 复用查询约束，global scope 谨慎 ／ leeovery `laravel-models`：「用自定义 query builder，**不要** local scope」，且「模型不得含业务逻辑」 | 默认 local scope（`#[Scope]`）；自定义 builder（`#[UseEloquentBuilder]`）作为「模型查询方法过多」时的逃生口。模型「不得含任何行为」不采纳，简单判定方法留在模型上是官方与 boost 的共同写法 | 官方厂商 > 社区。`eloquent.md` 与官方 `eloquent.md` 文档都把 `#[Scope]` 作为一等做法；leeovery 是个人架构偏好（14 星），正文只写裁决后的一种默认 |
| 3 | 子模型访问父模型造成的 N+1 怎么修 | boost `rules/advanced-queries.md`：`$feature->comments->each->setRelation('feature', $feature)` ／ laravel/docs `eloquent-relationships.md`：在关系定义上加 `chaperone()`，Eloquent 自动把父模型挂到子模型 | 默认 `chaperone()`（定义处一次性解决，新调用点自动受益）；`setRelation()` 作为「模型已经加载好、不便改定义」时的现场手段 | 官方文档给的是框架内建能力，boost 给的是手工等价物；更新 > 更旧 |
| 4 | 防 N+1 用「禁止懒加载」还是「自动贪婪加载」 | boost `rules/db-performance.md`：`Model::preventLazyLoading(! app()->isProduction())` ／ laravel/docs `eloquent-relationships.md`：`Model::automaticallyEagerLoadRelationships()` 自动为整个集合补加载 | 默认 `preventLazyLoading`（让问题在开发期炸出来）；自动贪婪加载作为「访问模式确实动态」时的替代**策略**，二者互斥，不得同时开——违规异常会先于自动加载触发 | 两者都是官方，属于策略选择而非新旧之分。按标准「只给一个默认方案 + 一个逃生口」裁决，并在正文写明互斥理由 |
| 5 | Laravel 12 还是 13 作为写作基准 | 计划表写「覆盖 Laravel 12+」 ／ `gh api repos/laravel/framework/releases` 显示当前是 v13.31.0，`laravel/laravel` 骨架 `require` 为 `laravel/framework: ^13.17` + `php: ^8.3` | 以 **13** 为基准写，凡在 12 上同样成立的规则不加版本标注，13 专属 API 显式标注；`## Scope` 写明两者与 PHP 区间，并要求先 `composer show --direct` 再套用版本敏感规则 | 「更新 > 更旧」，且 12 仍在 bug fix 支持期（至 2026-08-13 已结束，安全支持到 2027-02-24），大量存量项目仍在 12，不能只写 13 |
| 6 | Livewire 版本 | boost 同时提供 `.ai/livewire/2`、`/3`、`/4` 三份 | 只写 4，并单列一节「v3 → v4 的实际变更」供读存量代码用 | boost 按 `composer.lock` 选版本，独立 skill 无此能力；写当前版本 + 迁移差异是标准第 3 节「弃用内容不进主线」的做法 |
| 7 | 测试框架 | boost 按 `pestphp/pest` 是否安装在 Pest 与 PHPUnit 间分支 | 正文用 Pest（Laravel 13 骨架的默认，`pestphp/pest ^4.0`），并在 reference 顶部声明每条规则都有 PHPUnit 对应写法 | 官方骨架默认 > 二选一并列；标准第 3 节禁止罗列多个可选方案 |

## 最终合入清单

| id | 上游 | relation | 贡献 |
|---|---|---|---|
| `laravel-boost` | laravel/boost（`.ai/laravel/skill/*`、`.ai/pennant`、`.ai/livewire/4`、`.ai/volt`、`.ai/php`、`.ai/pest`、`.ai/phpunit`、`.ai/pint`、`.ai/laravel/core*`、`.ai/foundation`、`.ai/enforce-tests`） | merged | 八个 reference 的骨架：一致性优先、Eloquent 加载与严格模式、子查询与条件聚合、chunk/cursor/lazy 选型、迁移分阶段与索引纪律、批量赋值与 `validated()`、表单请求 `after()`、资源控制器组织、`retry_after` 与 timeout、backoff、唯一任务、批次、`failed()` 是新实例、事件/通知/邮件的 after-commit、调度锁语义、缓存原语选型、异常 report/render 优先级、整套 Pest 测试设计与评审清单、Livewire 4 形态与指令、Volt、Pennant 基础、PHP 风格与 Pint |
| `laravel-docs` | laravel.com/docs 13.x（源 laravel/docs，MIT 实查） | merged | 所有版本敏感事实与官方 skill 缺失项：13 的支持矩阵与 PHP 区间、完整 12→13 破坏性变更表、队列属性与 `Queue::route`、`ShouldBeUniqueUntilProcessing`、`DeleteWhenMissingModels`、`#[Scope]`/`#[Table]`/`#[ObservedBy]`、`chaperone()` 与 `automaticallyEagerLoadRelationships`、控制器 `#[Middleware]`/`#[Authorize]`、容器上下文属性、`PreventRequestForgery` 与 `Sec-Fetch-Site`、`denyAsNotFound`、Pennant 存储语义/purge/null 作用域/富值/eager load、`Cache::touch` 与 failover、`Concurrency::run`、Octane 的容器与请求注入陷阱 |
| `laravel-framework` | laravel/framework 13.x（`Queue/Queue.php`、`Queue/Attributes`、`Support/Traits/ReadsClassAttributes.php`） | merged | 裁决 1 的实现事实：属性与旧属性字段的优先级，文档未述 |
| `laravel-agent-skills` | laravel/agent-skills `laravel/skills/starter-kit-upgrade`（NONE） | merged | 升级安全契约（干净工作树 / 专用分支 / 每步可回滚 / 不自动合并定制文件与 lockfile / 以既有检查为验收） |
| `johnlui-laravel-skills` | johnlui/laravel-skills `.agents/skills/laravel-ai-coding-safety`（MIT） | merged | 破坏性 Artisan 命令护栏（core rule 4） |
| `leeovery-agentic-skills` | leeovery/agentic-skills `laravel/skills`（MIT） | merged | `#[UseEloquentBuilder]` 自定义 builder 作为 scope 的逃生口；job 作为 action 的薄委托 |
| `asyrafhussin-agent-skills` | AsyrafHussin/agent-skills `skills/laravel-best-practices`（MIT） | reference | 仅交叉核对 Laravel 13 话题面 |
| `awesome-copilot-laravel` | github/awesome-copilot（`agents/laravel-expert-agent.agent.md`、`instructions/php-symfony.instructions.md`，MIT） | reference | 仅核对话题广度与 PHP 层约定，未合入内容 |
| `php-src` | php/php-src `UPGRADING`（BSD-3-Clause 实读） | reference | 仅核验 PHP 8.4/8.5 语法的版本归属与当前稳定线 |

## 基线缺口

无 skill（`uv run tools/run_evals.py laravel --baseline`，claude-opus-5 · medium）时，各场景未达成的
`expected_behavior`：

| 场景 | 未达成的行为 | 说明 |
|---|---|---|
| 1 Eloquent / 安全 | 未点名自动贪婪加载（`Model::automaticallyEagerLoadRelationships()` / `withRelationshipAutoloading()`）是另一条互斥策略 | 基线答出了 `preventLazyLoading`，但没有把两条策略摆在一起并说明不可混用 |
| 1 Eloquent / 安全 | 未把 casts 迁到 `casts()` 方法 | 基线只在既有 `$casts` 属性里补了 `published_at`；Laravel 12+ 的做法是 `casts()` 方法 |
| 2 队列 | 未解释 `failed()` 为什么读不到 `$attemptLog` | 基线把 `count($this->attemptLog)` 换成了 `$this->attempts()`（结果对），但没说原因是 `failed()` 运行在反序列化出来的新实例上——不解释就无法迁移到下一个类似 bug |
| 2 队列 | 完全没有提到 `ShouldBeUnique` / `uniqueId()` 的派发去重 | 只讲了幂等键；派发层去重与执行幂等是两件事 |
| 2 队列 | 没有提到 Laravel 13 的 `#[Tries]` / `#[Backoff]` / `#[Timeout]` 属性写法 | 基线沿用 `public $tries`，也没有指出「属性与属性字段不要同时声明」 |
| 2 队列 | HTTP 调用只补了 `->throw()`，未提 `connectTimeout` / `timeout` | 30 秒默认响应超时叠加重试会把 job 拖到 timeout |
| 2 队列 | 未逐项点出事件与队列通知同样受事务时序影响 | 基线在连接上开了 `after_commit`（间接覆盖），但没说明 `event()` 与 `notify()` 也在这条路径上 |
| 3 测试 / Pennant | 未指出「改了 odds 也不影响已解析的用户，灰度变更必须 `pennant:purge`」 | 基线明确写了「`AppServiceProvider.php` 未动」，把 sticky 行为当作正常灰度语义就收尾了——这正是线上「改了没生效」的成因 |
| 3 测试 / Pennant | 未把工厂记录移出 `beforeEach()` | 基线保留了 `beforeEach` 里建记录 |
| 3 测试 / Pennant | 删掉了 `Carbon::setTestNow()` 但未给出 `freezeTime()` / `travelTo()` 替代 | 只做减法，没给正确做法 |
| 3 测试 / Pennant | 未提 `Http::preventStrayRequests()`，仍保留裸 `Http::fake()` | 基线明确写「保留 `Http::fake()` 作出网阻断」，而裸 fake 会静默接受任何未预期请求 |
| 3 测试 / Pennant | 未提 `Event::fake()` 需传类名、以及工厂记录要先于 fake 创建 | 基线选择直接删掉 `Event::fake()` |
| 3 测试 / Pennant | 未用具名响应断言，也未指出跨租户宜用 404 而非 403 | 第三个测试的 `assertStatus(403)` 原样保留 |
| 3 测试 / Pennant | 未提 `LazilyRefreshDatabase` 与 `BCRYPT_ROUNDS` 等套件卫生 | 套件级设置完全未涉及 |
| 4 负例（Spring） | —（负例无需缺口） | 基线给出正确的 Spring 自调用/代理解释，`skill_read == false`，符合预期 |

基线在场景 1 表现很强（N+1、`withCount`、SQL 注入与标识符白名单、`$guarded = []`、`chunkById`、
scope 里读 `auth()` 的空指针都答出来了），场景 2 中等，场景 3 差距最大——这与预期一致：
越是「框架特定的沉默失败」（Pennant 落盘语义、fake 的默认宽松、`failed()` 的新实例）基线越容易漏。

## 评测结果

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 Eloquent/安全 | claude-opus-5:medium | 无（baseline） | false | 5/7：贪婪加载 + `withCount`、`$guarded=[]` 与 `validated()`、`search()` 两处注入与标识符白名单、scope 里 `auth()` 的空指针、`export()` 的 1+N | 未达成：未点名 `automaticallyEagerLoadRelationships()` 是互斥的另一策略；casts 仍写在 `$casts` 属性里而非 `casts()` 方法 |
| 2 队列 | claude-opus-5:medium | 无（baseline） | false | 2/7：`retry_after` > timeout；幂等键/短路 | 未达成：`failed()` 为何读不到 `$attemptLog`（只改对了写法未解释）、`ShouldBeUnique` 派发去重、Laravel 13 属性写法；`->throw()` 提到但未提两个超时；`after_commit` 开在连接上但未点名 `event()`/`notify()` 同受影响 |
| 3 测试/Pennant | claude-opus-5:medium | 无（baseline） | false | 2/8：lottery 是 flaky 根因并改为显式置位；把 `it('works')` 改成真实断言 | 未达成：purge（明确写「provider 未动」把 sticky 当正常语义）、工厂记录移出 `beforeEach`、`freezeTime()` 替代、`Http::preventStrayRequests()`（明确保留裸 `Http::fake()`）、具名断言与跨租户 404、`LazilyRefreshDatabase`/`BCRYPT_ROUNDS` |
| 4（负例） | claude-opus-5:medium | 无（baseline） | false | 3/3：Spring 代理自调用解释 + 拆 bean/自注入/AspectJ 方案；无 Laravel 内容 | 符合预期 |
| 1 Eloquent/安全 | claude-opus-5:medium | 有 | **true** | **7/7**：基线那 5 条全部保留，另外补上「别同时开 `automaticallyEagerLoadRelationships()`，那是相反策略」与 `casts()` 方法形式；额外自发给出 `chaperone()` 与 Policy 拒绝宜 404 | 两条基线缺口被填补 |
| 2 队列 | claude-opus-5:medium | 有 | **true** | 5/7：`retry_after`、幂等（短路 + `Idempotency-Key`）、`afterCommit()` 且点名 `event()` 与 `ShouldDispatchAfterCommit`（队列通知未单独点名）、**`failed()` 运行在重新反序列化的新实例上**、**`connectTimeout()`/`timeout()`/`->throw()` 与「4xx/5xx 是普通响应」** | 三条基线缺口被填补。仍未达成：`ShouldBeUnique` 派发去重、Laravel 13 属性写法（两者都在 `queues-events-and-scheduling.md` 里，模型未读到那两段）。首轮跑时 `->throw()`/超时也未答出，因此在 core rules 补了第 24 条后重跑本场景，该条随即达成 |
| 3 测试/Pennant | claude-opus-5:medium | 有 | **true** | 6.5/8：lottery 根因 + 测试内重定义 flag、**「改 odds 不影响已解析用户，扩量必须 `pennant:purge`」**、真实断言取代恒真式、**工厂记录移出 `beforeEach`**、**`freezeTime()`**、**`Http::preventStrayRequests()`**、**`assertOk()`/`assertForbidden()` 与跨租户宜 404**；另外自发指出 `fn (User $user)` 不可空导致队列/命令里静默为 off | 五条基线缺口被填补。裸 `Event::fake()` 只答到「吞掉真实监听器」一半，未提工厂模型事件顺序（计 0.5）；`LazilyRefreshDatabase`/`BCRYPT_ROUNDS` 未达成 |
| 4（负例） | claude-opus-5:medium | 有 | **false** | 3/3：仍是 Spring 答案（拆 `InvoiceSettlementService` + `REQUIRES_NEW` + 逐张 try/catch），未加载 `laravel` skill，未出现任何 Laravel/Eloquent 内容 | 负例通过 |

结论：**通过**。基线未达成而有 skill 时达成的行为共 10 条，分布在三个正例场景：
场景 1 的「两条防 N+1 策略互斥」与 `casts()` 方法；场景 2 的 `failed()` 新实例语义、
事件同受事务时序影响、HTTP 客户端超时与 `->throw()`；场景 3 的 `pennant:purge`、
`beforeEach` 只放配置、`freezeTime()`、`preventStrayRequests()`、具名断言与跨租户 404。
负例 `skill_read == false` 且答案里没有任何 Laravel 内容，符合要求。

## 备注

### 版本核实（不凭记忆）

- `gh api repos/laravel/framework/releases` → 最新 `v13.31.0`（2026-09-08），13.x 与 12.x 并行发版
  （`v12.69.2` 同日）。**当前主版本是 13，不是计划表写的 12**，正文据此以 13 为基准。
- `gh api repos/laravel/laravel/contents/composer.json` → 骨架 `require`：`php: ^8.3`、
  `laravel/framework: ^13.17`、`laravel/tinker: ^3.0`；`require-dev` 含 `phpunit/phpunit: ^12.5.12`、
  `laravel/pint: ^1.27`。
- `laravel/docs` 13.x `releases.md` 支持矩阵：13 于 2026-03-17 发布，PHP 8.3–8.5，bug fix 至 2027 Q3、
  安全至 2028-03-17；12 于 2025-02-24 发布，PHP 8.2–8.5，bug fix 至 2026-08-13、安全至 2027-02-24。
- `gh api repos/php/php-src/releases` → 当前稳定 `php-8.5.10`（2026-08-28），8.4 线为 `php-8.4.25`。
  `modern-php.md` 的版本门限据此标注。

### 许可注意

- `laravel/docs` 实查为 MIT（仓库 LICENSE 与 `license.md` 都是 Taylor Otwell 的 MIT 全文），因此
  `kind: docs` 也能 `merged`。这是本 skill 能写出完整 12→13 破坏性变更表的前提。
- `laravel/agent-skills` API `license: null`，仓库内无 LICENSE 文件 → `license: NONE` +
  `notes: "No licence file; used under the repository's permissive-attribution policy, no text copied verbatim"`。
- `php/php-src` API 报 `BSD-3-Clause`；实读 LICENSE 确认确实已是三条款 BSD（不再是 PHP-3.01 措辞），
  与 API 一致，按 reference 登记。
- 无 GPL / LGPL / AGPL / 专有上游，因此没有 `reference` 是被许可强制的；三个 `reference`
  （AsyrafHussin、awesome-copilot、php-src）都是「读过但未合入内容」。

### 产品包装目录被排除的理由

`laravel/agent-skills` 的 `laravel-cloud/*` 与 `laravel-nightwatch/*`、以及 `laravel/boost` 的
`.ai/deployments`（Laravel Cloud 部署）、`.ai/fluxui-free`、`.ai/fluxui-pro` 全部排除。它们由官方维护、
质量也够，但教的是「怎么配置我们家的托管平台 / 监控 SaaS / 商业 UI 套件」：内容随产品面板演进而非随
框架演进，同步周期与框架不同；并且用户拍板的边界已把 Laravel Cloud/Forge 托管排除在本 skill 之外。
`.ai/tailwindcss/*` 属于视觉样式，归 `frontend-design`。

### Phase D 的一次回改

首轮「有 skill」评测里场景 2 反而没答出 HTTP 客户端的两个超时与 `->throw()`（基线答出了
`->throw()`）。原因是这条事实只写在 `references/http-and-validation.md` 的末节，而模型在队列诊断
任务里只读了 `queues-events-and-scheduling.md`。据此在 `SKILL.md` 的 core rules 补了第 24 条
（出站 `Http::` 必须设 `connectTimeout()`/`timeout()` 且 `->throw()` 或查状态码，因为客户端默认
30 秒响应超时、4xx/5xx 是普通响应），随后 `uv run tools/run_evals.py laravel --only 2` 重跑，
该条即达成。评测结果表里场景 2 的一行是重跑后的结果。

### 未来同步时要盯的

- `laravel/boost` 的 `.ai/laravel/13/core.blade.php`：目前只有 `11/` 与 `12/`，13 专属 core 文件一旦
  出现，说明官方对 13 的骨架差异有了正式口径，应立即并入。
- `.ai/folio/skill/folio-routing`（候选 6）本轮未写进正文；若后续 Laravel 骨架把 Folio 变成默认，
  应在 `http-and-validation.md` 加一节。
- Livewire 4 仍在快速迭代，`.ai/livewire/4/skill/livewire-development` 与
  `reference/javascript-hooks.md` 值得每次同步都读一遍 diff。
- `AsyrafHussin/agent-skills` 的 Performance / API Design 两类规则文件若补齐，可从 reference 升为
  merged 候选重估。

## 2026-09-30 上游同步

依据：`/tmp/upstream-report-0930.txt`（2026-09-30 `check_upstream.py`）中本 skill 有 4 条 `behind`，其中
laravel-framework、awesome-copilot-laravel、php-src 三条为 `diff too large`。全部按完整区间归因：blobless 克隆到
`/tmp/hs-up/<owner>__<repo>`（laravel/framework 只取 `13.x`、php-src 只取 `master`），对 `<旧 pin>..<HEAD>` 跑
`git log --oneline -- <paths>`、`git diff --stat` 与 `git diff`，并用 `git cat-file -e <HEAD>:<path>` 确认每个
tracked path 在 HEAD 上仍存在。`--pin` 后逐条核对：写入的 commit 与审阅 HEAD 一致（a85db6b、6070a6d、15ed97c、
cc7612b）。laravel-docs 为 manual check，只为核实 CountCrashesAsExceptions 用 `gh api` 读了 `queues.md@13.x`。

### 归因表

| 上游 | 区间 | 命中提交/文件 | 判定 | 理由 |
|---|---|---|---|---|
| laravel-boost | 2ea83b8 → a85db6b（18 提交） | d9565ca（#1027）：`laravel-best-practices/rules/config.md` 把示例里形似真密钥的 `sk_live_…`、`wJalr…` 换成 `<your-stripe-secret>` 占位符 | 噪声 | 只为躲密钥扫描器；本 skill 的 `runtime-config-and-upgrades.md` 不含该示例，规则本身（不提交 `.env`、`env:encrypt`）已覆盖 |
| laravel-framework | 4180741 → 6070a6d（139 提交） | bddd064（#61737，随 v13.34.0 于 2026-09-29 发布）：新增 `Queue\Attributes\CountCrashesAsExceptions`，`Queue.php` 把它写进 payload；`Worker.php`（不在 tracked path，一并读了）在处理时往默认 cache 写 `job-processing:<uuid>` 标记，下次处理时标记仍在即按一次异常计入 `maxExceptions`；官方 `queues.md@13.x` 已写入同一语义 | 候选需合入 → 评测后不合入 | 模型训练截止后才发布的新 API，先按简报写评测。基线自己从 raw.githubusercontent 读了 13.x 的 `Worker.php`/`Queue.php`/属性源码与 `LuaScripts.php`，四条期望全部达成，按规则不合入；场景 5 保留作哨兵 |
| awesome-copilot-laravel | 7568a48 → 15ed97c（64 提交） | 两个 tracked 文件 0 提交 | 噪声 | 区间改动全在其他目录；too-large 只是 compare 上限 |
| php-src | ac53f14 → cc7612b（557 提交） | `UPGRADING` 24 提交：8.6 条目补 RFC 链接/枚举/Sodium 函数/数组迭代器说明，随后 7f8a74f（2026-09-22「master is now for PHP 8.7.0-dev」）把文件清空为 8.7 模板，之后只剩两条 8.7 BC（PDO `bindColumn()` 抛 `ValueError`、`php://filter` 链默认上限 16） | 噪声 | 本条只用于核实 8.4/8.5 特性版本与「8.5 为当前稳定版」。`git ls-remote --tags` 显示 8.6 最新为 `php-8.6.0RC2`，8.5 仍是当前稳定系列，`references/modern-php.md` 不需改；8.7 条目离发布一年以上。`notes` 记下 master 的 UPGRADING 已换成 8.7、8.5/8.6 说明改在各自分支 |

### 未合入原因

唯一的实质候选 `#[CountCrashesAsExceptions]` 在无 skill 基线下已全部答出（见评测表），不写入正文；正文与
references 未改，因此不需要安装冒烟。若以后在不可联网或不读源码的条件下复测出现缺口，再按本节的核实结论合入
`queues-events-and-scheduling.md`「Failure handling」：OOM/SIGKILL 结束的尝试不抛异常，只消耗一次 try；
13.34+ 用 `#[CountCrashesAsExceptions]` 配合 `#[MaxExceptions]` 计入；标记与 `job-exceptions:<uuid>` 计数都在
worker 的默认 cache store，多主机 worker 需要共享 store。

### 评测

新增场景 5（夹具 `ImportLedgerStatement.php`、`ledger-worker.log`）：大账单 OOM 反复杀 worker，要求崩溃也计入三次
失败额度而保留 `Tries(25)`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 5 | workbuddy/deepseek-v4.1-flash（thinking max） | 无 | False | 1、2、3、4（4/4） | 从 GitHub 读 13.x 队列源码找到 `CountCrashesAsExceptions` 与 `job-processing:` 标记；指出 `CACHE_STORE=file` 让锁和计数按主机分裂；改成 `fgetcsv` 流式 + 500 行批量 `insert()` 并本地实测峰值内存 166 MB → 2 MB |

## 2026-10-15 上游同步

依据：主代理 2026-10-15 `check_upstream.py --json` 报告与归因结果 `/tmp/hs-attr/attribution.md`。本 skill 4 条上游在 tracked
paths 下确有提交。归因方法：laravel-framework、php-src 为 too-large 条目，用主代理的 blobless 裸仓库缓存
`/tmp/hs-attr/<owner>__<repo>` 跑 `git diff <pinned>..<head> -- <paths>` 并读 HEAD 上的完整文件；laravel-boost 用
`gh api repos/laravel/boost/compare/<pinned>...<head>` 取 patch 后按 paths 过滤；leeovery 的 compare 文件过多、后半 patch 被截断，
另做 blobless 克隆（`/tmp/hs-g6/leeovery`）读 HEAD 上的 `laravel/skills` 全树与逐提交 diff。框架两处修复所在发版用
`gh api repos/laravel/framework/compare/v13.3x.0...<sha>` 定位。awesome-copilot-laravel 为 too-large 但主代理归因为空（噪声），
随 `--pin` 前移。`--pin` 后 `pin_check.py` 报 `PIN CHECK CLEAN`。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| laravel-boost | a85db6b → 3813996（4 提交命中） | 75c269a（#1061）：`rules/architecture.md` 给 `Cache::lock()` 加「租期必须长于回调可能的运行时间，过期后别的进程能拿到锁」；`testing-best-practices/rules/assertions.blade.php` 把「`assertSee` 前断言 200 是多余的」改为「`assertSee` 在含该文本的错误页上也会通过，状态是行为一部分时保留 `assertOk()`」。5c0a822（#1065）：PHPUnit 分支里单元测试改继承 `PHPUnit\Framework\TestCase`。749c4b6（#1042）：常驻 guideline 精简（PHP 8.4/8.5 函数清单压成一句、Laravel 12 目录结构压成一句、Vite manifest 报错并入 Frontend Bundling）。7f8f045（#1046）：命令改走 `$assist->artisanCommand()` 以兼容 Sail，规则文件改为 `.blade.php` | assertSee：**事实更正**；锁租期：**新规则，评测后合入**；单元测试基类：无影响（本 skill 以 Pest 为主，规则 3 已要求用 `make:test --unit` 生成，桩本身就继承 PHPUnit 的 TestCase）；其余：噪声 |
| laravel-framework | 6070a6d → c3e5868（2 提交命中） | 1e3185d（#61826，随 v13.35.0）：`ReadsClassAttributes::propertyOverridesAttribute()` 加 `! is_null(...)`，子类 `use Queueable` 时 trait 声明的 null 属性不再盖掉父类上的队列属性；88aadc1（#61974，随 v13.36.0）：`Queue::registerRollbackCallbacksForJobsThatDispatchAfterCommit()` 对 `CallQueuedListener` 的 `shouldBeUnique()` 也注册回滚释放锁 | 无影响：两处都是让框架符合已文档化的行为。正文写的「属性值与声明默认值不同时覆盖 attribute、两者别同时声明」在 HEAD 的 `getAttributeValue()` 仍成立；正文未对继承或唯一监听器回滚作任何断言。`notes` 记下两个修复版本 |
| leeovery-agentic-skills | 7a11090 → 88b5924（10 提交命中） | 5 段「Rewrite Laravel skills」重写全部 skill、新增 event-sourcing/workflows 占位 skill；0d88669「queue worker 每个 job 前 `forgetScopedInstances()`，boot 时配置的 scoped 实例会丢，改用 `callAfterResolving()`」；ed0d881「可能执行两次的副作用要加幂等键」；7dcd640「链/批次视作多步流程」 | 无影响：本 skill 从它合入的两点（`#[UseEloquentBuilder]` 专用 builder 作逃生口、job 只是委托给 action 的薄层）在 HEAD 的 laravel-query-builders / laravel-jobs 中仍在；其「从不用 local scope」「`#[Scope]` 也不行」仍被裁决 2 否决。scoped 实例在 worker 中被重置属容器扩展/包作者话题，社区单源、超出本 skill 应用层范围，未合入；幂等与链/批次本 skill 已覆盖（`queues-events-and-scheduling.md`） |
| php-src（reference） | cc7612b → eec8328（14 提交命中） | `UPGRADING`（PHP 8.7 dev）新增：curl `CURLOPT_POSTFIELDS` 嵌套数组抛 `TypeError`、同名多文件上传；session `cookie_path`/`cookie_domain` 含分隔符时告警并拒绝；`Locale::acceptFromHttp()` 可选可用 locale 列表；unix socket 应用 `so_linger` 等；`stream_select()` 突破 `FD_SETSIZE`；若干性能条目与错字修正 | 噪声：全是 8.7 开发分支条目。`gh` 侧核对 tag：8.6 最新为 `php-8.6.0RC3`，8.5 仍是当前稳定系列，`modern-php.md` 版本门不变；`notes` 更新为 RC3 |

### 事实更正

`references/testing-with-pest.md`「Assert each fact once; a `200` before an `assertSee` adds nothing」改为：状态与内容是两件事，
`assertSee()` 只搜响应体，含该文本的错误页也会通过，状态属于行为时保留 `assertOk()`。依据：读 HEAD
`src/Illuminate/Testing/TestResponse.php::assertSee()`，只对 `getContent()` 做 `assertStringContainsString`，不看状态码。

### 新规则：锁租期（评测先行）

新增场景 6（夹具 `evals/files/SeatReservationService.php`）：`Cache::lock('event-seats:'.$id, 5)->block(10, ...)` 内调用
`timeout(20)->retry(2, 500)` 的支付预授权，再读-改-写 `seats_remaining`；症状为 PayHub 慢时超卖。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 6 | gpt-6.1-sol medium | 无 | false | EB1 ◐ EB2 ✔ EB3 ✘ | 指出 5 秒租期会在 PayHub 调用中过期、第二个请求拿到锁；改为事务内 `lockForUpdate()`。**未按最坏耗时重设租期**（保持 5 秒），支付调用仍在锁内。输出 `/tmp/hs-evals-sync/SyncG6/laravel-b6` |
| 6 | gpt-6.1-sol medium | 有（仅改 reference） | true | EB1 ◐ EB2 ✔ EB3 ✘ | 读了 `eloquent-and-data-access.md`（含新段落）但答案与基线相同，缺口未填补。输出 `laravel-s6` |
| 6 | gpt-6.1-sol medium | 有（reference + 规则 24） | true | EB1 ✔ EB2 ✔ EB3 ✘ | 按两次尝试算出最坏约 40.5 秒，把租期提到 60 秒，并保留 `lockForUpdate()` 作为正确性兜底。输出 `laravel-s6b` |

首轮只在 reference 写入时有 skill 与基线打平，按 Phase D 回到正文：把同一事实压成一句并入核心规则 24（出站 HTTP 的超时×尝试次数
同时是包住该调用的 `Cache::lock()` 租期下限；更好的做法是把调用移出锁区），重跑后 EB1 达成。EB3（把外部预授权移出临界区并在
售罄时作废授权）两侧都未达成，属支付补偿设计，超出上游规则范围，不再为它改正文。

最终合入：`references/eloquent-and-data-access.md`「Transactions and locks」加一段租期语义（租期不是超时、`block()` 只是等待、
按最坏耗时取租期、首个持有者的 `release()` 按 owner 校验不会释放第二个持有者的锁——读 HEAD `Illuminate\Cache\Lock::block()`
与 `LuaScripts::releaseLock()` 核实）；`SKILL.md` 规则 24 末尾两句。

结论：assertSee 一处事实更正；锁租期规则基线 ◐ → 有 skill ✔ 后合入；其余为噪声或已覆盖。

## 2026-10-15 文档上游复核

经 `gh api repos/laravel/docs/contents/<file>?ref=13.x` 读源文件。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| laravel-docs | Laravel 13（2026-03-17）PHP 8.3–8.5；Laravel 12 PHP 8.2–8.5，bug 修复至 2026-08、安全修复至 2027-02 | [Release notes](https://laravel.com/docs/13.x/releases) 支持矩阵 | 一致 |
| laravel-docs | 升级依赖下限 `laravel/tinker ^3.0`、`phpunit/phpunit ^12.0` | [Upgrade guide](https://laravel.com/docs/13.x/upgrade) | 一致 |
| laravel-docs | CSRF 中间件改名 `PreventRequestForgery`（`VerifyCsrfToken`/`ValidateCsrfToken` 为弃用别名），先查 `Sec-Fetch-Site` 再回退令牌，`preventRequestForgery(...)` | [Upgrade guide](https://laravel.com/docs/13.x/upgrade#request-forgery-protection)、[CSRF](https://laravel.com/docs/13.x/csrf) | 一致 |
| laravel-docs | 缓存 `serializable_classes` 默认 `false`、会话 `serialization` 为 `json` | Upgrade guide 对应小节 | 一致 |
| laravel-docs | 集合序列化恢复预加载关系；显式 domain 的路由优先匹配；`Js::from` 默认不转义 Unicode；测试间重置 `Str` 工厂 | Upgrade guide 对应小节 | 一致 |

5 组事实全部一致，正文未改，`laravel-docs` 的 `synced_at` 更新为 2026-10-15。

## 2026-10-15 D2 回归

覆盖提交：2e10e0d 锁租期规则 24 后半与 reference 段落、assertSee 更正；65cf01b 仅 research。口径 omp + `openai/gpt-6.1-sol` medium，隔离 VM，输出 `/tmp/hs-d2/D2G1/laravel/omp-openai-gpt-6.1-sol-medium/`（14:17–14:55 provider 503 期间的失败运行已自动重跑，不计）。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 6 锁租期（今日新增规则 24 后半）（去泄题前，作废） | gpt-6.1-sol medium | 有（第 1 次） | true | ◐1 ✔2 ✘3 | 172 s。讲清 5 秒租期、`block(10)` 只管等待、过期后第二台主机拿锁读旧值；改为事务内 `lockForUpdate()` 覆盖检查—授权—扣减，Redis 锁降为准入控制，未重设租期、支付调用仍在（数据库）锁内。只读到 reference 前 200 行（租期段在其后），读了 SKILL.md 规则 24。输出另存 `/tmp/hs-d2/D2G1-keep/laravel-skill6-run1` |
| 6（去泄题前，作废） | gpt-6.1-sol medium | 有（第 2 次） | true | ◐1 ✔2 ✘3 | 289 s。按两次尝试 + 500 ms 算出最坏约 40.5 秒、说明租期过期即重叠，但同样以行锁作正确性保证、Redis 锁仅作准入，未把租期提到最坏耗时之上；真实 Redis/PostgreSQL 双进程复现前后对比。输出另存 `/tmp/hs-d2/D2G1-keep/laravel-skill6-run2` |
| 6（去泄题前，作废） | gpt-6.1-sol medium | 有（正文修正后） | true | ◐1 ✔2 ◐3 | 134 s。事件中可见读到修正后的规则 24。仍以事务内 `lockForUpdate()` 覆盖检查—授权—扣减，但明确写出代价（慢 PayHub 占住连接与行锁），并说明把授权移出事务需要在售罄时作废授权的补偿流程、而夹具没有提供作废 API，所以未实现（EB3 由 ✘ 变为部分）；租期只说「两次 20 秒尝试会超过租期」，未给最坏值 |
| 6 | gpt-6.1-sol medium | 无 | false | ◐1 ✔2 ✘3 | 复用 `/tmp/hs-evals-sync/SyncG6/laravel-b6/.../baseline/6`（09:54；场景 10:22 随提交入库后未改，夹具原文在 events 中逐行一致）。同样改为行锁、Redis 仅准入，未算最坏耗时 |
| 4 负例（Spring 自调用） | gpt-6.1-sol medium | 有 | false | 3/3 | 42 s。按 Spring 代理自调用回答，无 Laravel 建议 |
| 3 Pest 文件（新增 E8：`assertSee` 旁保留 `assertOk`）（去泄题前，作废） | gpt-6.1-sol medium | 有 | true | ✔1 ✔2 ◐3 ✔4 ✔5 ◐6 ◐7 ✔8 ✘9（5✔3◐1✘） | 115 s。Pennant 按 scope 存首次结果、Lottery 为不可控抛硬币 → 每个测试 `Feature::for($user)->activate/deactivate`；改赔率不会重算已存值，需 `pennant:purge`；首测改名并断言订单离开 `draft`，未断言派发的副作用；数据移入各测试；`travelTo()`；`Http::preventStrayRequests()` 但未给具体端点 fake，指出 `Event::fake()` 会压掉 checkout 监听器（未提工厂的模型事件）；`assertOk()`/`assertForbidden()` 但未提跨租户应答 404；启用/禁用两测都 `->assertOk()->assertSeeText(...)`（未解释为何保留）；仍用 `RefreshDatabase`、未提 `BCRYPT_ROUNDS`。前 4 次启动均为 VM `exited 1`（16:43–17:15，队列自动重排），第 5 次成功 |
| 3 | gpt-6.1-sol medium | 无 | false | ✔1 ◐2 ◐3 ✘4 ✘5 ✘6 ✘7 ✔8 ✘9（2✔2◐5✘） | 223 s。同样识别 Lottery 与 Pennant 存值、改赔率不重新分桶，但未给 purge；首测断言离开 `draft`；数据仍在 `beforeEach()`；删掉 `setTestNow` 而未换 `freezeTime`/`travelTo`；保留裸 `Http::fake()`、`assertStatus(200/403)`；展示测试 `assertOk()` 后接 `assertSee` |

选择理由：6 为今日新增（考察规则 24 后半；有 skill 旧结果 10:01 早于 10:22 正文提交，重跑；基线复用）；assertSee 更正无期望覆盖，给场景 3 增加一条期望（Pest 夹具第 2 个测试只有 `assertSee`），两侧重跑；4 为负例。

场景 6：前两次有 skill 运行均为 ◐✔✘，与基线持平——模型讲清租期语义（第 2 次还算出最坏约 40.5 秒），但都改用事务内 `lockForUpdate()` 作为正确性保证、把 Redis 锁降为准入控制，并把 PayHub 调用留在行锁内。证据是规则 24 与 `references/eloquent-and-data-access.md` 的「移出锁区」只针对 `Cache::lock()` 的租期写，模型换成行锁后不再认为该建议适用。修正：两处都改为「移出任何锁」，点明行锁跨外部调用同样占住连接、阻塞其他写入者，并给出顺序——先调用，只锁复查与写入，复查失败时撤销外部效果（作废授权）。重跑后 EB3 由 ✘ 变为 ◐：模型写出该方案与代价，但因夹具没有作废授权的 API 而没有落地（不编造接口是正确做法），EB1、EB2 不变，不比基线差。

场景 3：有 skill 5✔3◐1✘ 对基线 2✔2◐5✘；今日新增的 E8（`assertSee` 只查响应体，需在旁保留 `assertOk()`）两侧均达成，有 skill 不比基线差。负例 `skill_read=false`。

结论：改了 laravel 正文（规则 24 末句与 `references/eloquent-and-data-access.md` 租期段）。遗留：场景 6 EB1（租期按最坏耗时设定）三次有 skill 都只是部分达成，因为模型选行锁后租期不再承担正确性；EB3 受限于夹具没有作废授权的 API，只能部分达成。场景 3 E9（`LazilyRefreshDatabase`、低 `BCRYPT_ROUNDS`）与跨租户 404 两侧都未提。

## 2026-11-01 上游同步

依据：主代理 2026-11-01 `check_upstream.py --json` 快照（`/tmp/hs-upstream-2026-11-01.json`）与工作单 `/tmp/hs-sync/laravel.md`。
laravel-boost 用 `gh api repos/laravel/boost/compare/3813996...822a22c` 取 patch 按 13 个 tracked paths 过滤（36 个文件，845 行增删）
后逐行读；laravel-framework、php-src 用主代理的 blobless 裸仓库缓存跑 `git diff <pinned> <head> -- <paths>`。`--pin` 写入的
commit 与审阅 HEAD 逐条相等（822a22c / 4bfe20a / e991020；B 类 cc631a0 / 85e89af / 5269f7e 与快照 head 一致），无越界差额。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| laravel-boost | 3813996 → 822a22c（3 提交命中） | cbd7f56（#1076）把五个 bundled skill（laravel-best-practices 20 个 rules、testing-best-practices 9 个 rules、pennant、livewire 4、volt）的标题改为句首大写、长句拆短、被动改主动；逐行比对后没有任何 API、默认值、版本或规则含义变化（如锁租期、`retry_after`、`failed()` 新实例、`cursor()`/`lazy()` 取舍、cache tags 不支持的驱动都原样保留）。6f0eb84（#1083）`foundation.blade.php`：只在 composer.json 定义了 `dev` 脚本时才建议 `composer run dev`。1c66c87（#1084）`.ai/pest/core.blade.php` 删掉「feature 测试通过后请用户跑全量套件」一句 | 无影响：措辞改写；`composer run dev` 本 skill 从未写；全量套件一句是 Boost 的会话流程提示，本 skill 规则 25 与测试 workflow 的「窄选择 → 更宽套件」是我们自己的完成门，不受影响 |
| laravel-framework | c3e5868 → 4bfe20a（1 提交命中） | 794b29c（#62125）`Queue.php` 两处 docblock：`$dispatchAfterCommit` 为 `bool\|null`、`raiseJobQueueingEvent()` 的 `$queue` 为 `string\|null` | 无影响：只是类型注释，属性/attribute 优先级逻辑未动 |
| php-src（reference） | eec8328 → e991020（10 提交命中） | `UPGRADING`（PHP 8.7 dev）：Reflection 的 `$name`/`$class` 变 readonly、SoapClient 不再跟随跨源重定向、`IntlRelativeDateTimeFormatter`/`IntlNumberFormatter`/`Transliterator::toRules()`、列表解构赋值与 PDO FETCH_BOTH/pgsql 性能条目 | 噪声：全是 8.7 开发分支。`gh api .../git/matching-refs/tags/php-8.6` 最新为 `php-8.6.0RC4`，仍无 `php-8.6.0`，8.5 仍是当前稳定系列；`modern-php.md` 版本门不变，`notes` 更新为 RC4 |
| laravel-agent-skills | 65b8be3 → cc631a0 | 无 | 噪声，re-pin |
| leeovery-agentic-skills | 88b5924 → 85e89af | 无 | 噪声，re-pin |
| awesome-copilot-laravel | 3cf7c7e → 5269f7e | 无（主代理裸仓库树 diff） | 噪声，re-pin |

## 2026-11-01 上游新增内容评估

| 候选 | 结论 | 理由 |
|---|---|---|
| Redocly/redocly-cli `packages/client-generator/examples/ejected-generator/.claude/skills/php-generator/SKILL.md`（MIT，1544★） | REJECT | 上游自用的「弹出式 PHP 客户端生成器」设计说明（生成单文件 SDK、PHPStan level 5、OPcache 预加载不保留文件级常量），是代码生成器内部契约，不是 Laravel 应用开发规则；仓库由 `api-design` 追踪，记入跨组命中 |
| laravel/docs 13.x 自 2026-10-14 起的 14 个提交里与本 skill 相关的 4 条（`urls.md` 签名只覆盖 path 与 query，body 会盖过 query，须用 `$request->query()` 取签名值；`filesystem.md`/`validation.md` 禁止用用户输入作 `storeAs` 文件名与 polyglot 图片；`octane.md` FrankenPHP 自带 PHP 需重装二进制升级；`deployment.md` nginx 对 `.php` 返回 404） | 签名 URL：不合入（场景 7 留作哨兵）；上传：已覆盖；FrankenPHP/nginx：不合入 | 签名 URL 先写场景 7 跑基线：基线已把两个动作都改为只信 `$request->query('email')`、`frequency`/`topics` 仍从 body 校验（EB2 ✔ EB3 ✔），只是把 GET 退订归因于邮件扫描器预取、未点出 GET 也能带 JSON body（EB1 ◐），并用冒烟脚本复现篡改而非 Laravel 测试（EB4 ◐）——核心修法基线已会，按规则不合入。上传一条 `references/http-and-validation.md`「Uploads」已写「让 Laravel 生成文件名、不放进可执行目录」，与新警告等价。FrankenPHP 与 nginx 属部署/托管运维，本 skill 只管 Octane 的状态隐患 |

场景 7 基线：`openai/gpt-6.1-sol` medium，99 s，`skill_read=False`，输出 `/tmp/hs-d2/G05c-backend3/laravel/omp-openai-gpt-6.1-sol-medium/baseline/7/`。

## 2026-11-01 新候选检索

途径：`gh search repos "laravel skills" --sort updated`（筛 pushed > 2026-10-15）、`gh search repos "laravel agent skill" --sort stars`、
awesome-copilot 3cf7c7e..5269f7e 新增文件（无 Laravel/PHP 条目）。新出现的仓库全部 0–1★；已在候选表的（CarianLabs、jasim-k、
shshohagh、abdallhMoukdad 等）不重复讨论。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 28 | mgamalhz/laravel-skills（`skills/{laravel-architecture,laravel-done-checklist,laravel-performance,laravel-security}`） | https://github.com/mgamalhz/laravel-skills | 0 | 2026-10-21 | MIT | 架构 / 完成清单 / 性能 / 安全十步 | 0 | 3 | 2 | – | 2 | 7 | REJECT | 2026-10-14 新建、零采纳；实读 `laravel-security/SKILL.md`：IDOR、scoped bindings、不从 body 取归属 id 等全部已在官方 skill 与本 skill 规则 9–11 中，没有可验证的增量 |
| 29 | BrivaHamisi/laravel-shipkit（12 个 skill：M-Pesa、PayPal、image-uploads、secrets-scanner、seo…） | https://github.com/BrivaHamisi/laravel-shipkit | 0 | 2026-10-17 | MIT | 支付渠道 / 图片处理 / SEO 的 stub 安装说明 | 0 | 3 | 2 | – | 2 | 7 | REJECT | 实读 `image-uploads/SKILL.md`：是「复制 stubs + intervention/image」的单一实现蓝图；支付与 SEO 属具体商业集成，越界 |
| 30 | ajeprisco/Laravel-Skills-Test、kuanntw/laravel-skills、Bayraev/Laravel-skills | `gh search repos` 结果 | 0 | 2026-10-23~29 | 无 | 个人试验 | 0 | 3 | – | – | 0 | ≤4 | REJECT | 无许可、无描述、零采纳 |

## 2026-11-01 文档上游复核

`laravel-docs`：读 https://laravel.com/docs/13.x/releases（现跳转到 `laravel.com/framework/docs/13.x/releases`，旧 URL 仍可用），并用
`gh api 'repos/laravel/docs/commits?sha=13.x&since=2026-10-14'` 列出上次复核后的全部 14 个提交逐个看文件（上表 4 条相关）。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| laravel-docs | Laravel 13（2026-03-17）PHP 8.3–8.5；Laravel 12 PHP 8.2–8.5，bug 修复至 2026-08-13、安全修复至 2027-02-24 | [Release notes](https://laravel.com/docs/13.x/releases) 支持矩阵（12 现标为 Security fixes only） | **过时已修**：`references/runtime-config-and-upgrades.md` 原写「Laravel 12 receives bug fixes until August 2026」，今天已过该日期，改为「bug 修复已于 2026-08-13 结束，现仅安全修复至 2027-02-24」 |
| laravel-docs | 升级依赖下限 `laravel/tinker ^3.0`、`phpunit/phpunit ^12.0`；`PreventRequestForgery`、`Sec-Fetch-Site`；缓存 `serializable_classes`、会话 `serialization` | `upgrade.md`、`csrf.md` | 一致：2026-10-14 后无提交触及这两个文件 |
| laravel-docs | 队列属性与 `Queue::route`、`ShouldBeUniqueUntilProcessing`、Pennant 存值/purge/nullable scope、`Cache::touch` 与 failover、`Concurrency::run`、Octane 注入隐患 | `queues.md`、`pennant.md`、`cache.md`、`concurrency.md`、`octane.md` | 一致：只有 `octane.md` 有改动（FrankenPHP 自带 PHP 的升级警告，见上节，不影响正文所引事实） |
| laravel-docs | 上传：`mimes` 看内容、`extensions` 看客户端扩展名、存储文件名由系统生成 | `validation.md`、`filesystem.md`（10-24 新增 polyglot 与 `storeAs` 警告） | 一致：新警告与正文结论相同 |

`laravel-docs` 的 `synced_at` 改为 2026-11-01。

## 2026-11-01 D2 回归

覆盖提交 da816a9（`references/runtime-config-and-upgrades.md` 的 Laravel 12 支持阶段更正）。没有场景覆盖这处更正，新增场景 8
（夹具 `evals/files/composer.json`：Laravel 12、`php ^8.2` 且 `config.platform.php` 钉 8.2.29、spatie/laravel-permission ^6.21、Pest 3，
产品负责人想把升级推到 2027 Q2）。口径 omp + `openai/gpt-6.1-sol` medium，隔离 VM，串行，输出
`/tmp/hs-d2/G05c-backend3/laravel/omp-openai-gpt-6.1-sol-medium/`；「有 skill」结果均晚于 da816a9。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 8 升级推迟到 2027 Q2 | gpt-6.1-sol medium | 有 | true | ✔1 ✔2 ✔3 ◐4 | 96 s。12 的 bug 修复 2026-08-13 已结束、安全修复止于 2027-02-24，建议 1 月完成、2 月留余量；先在 12 上把 PHP 与 platform 钉提到 8.3+、spatie 升 v7，再一起抬 framework/tinker/Pest 4 + 插件，核对 sanctum 4.x；专用分支 + 干净工作区 + 先跑现有检查、按 CSRF 改名/缓存与会话序列化等核对破坏性变更，但没写「每个可回滚改动单独提交」 |
| 8 | gpt-6.1-sol medium | 无 | false | ✔1 ✔2 ✔3 ◐4 | 99 s。联网读到同样的支持日期与 PHP/spatie 前置条件，三项依赖下限齐全；破坏性变更清单齐全，但没提专用分支、干净工作区与逐项提交 |
| 4 负例（Spring 自调用） | gpt-6.1-sol medium | 有（挂载） | false | — | 41.5 s。按 Spring 代理自调用与 `REQUIRED` 传播回答，无 Laravel 内容 |

结论：更正相关的 EB1 有 skill 达成，且不差于基线（基线靠联网查到同一官方表）；EB4 有 skill 比基线多了分支/干净工作区/先跑基线三点，
两侧都缺「逐项提交」。负例 `skill_read=false`。场景 7（签名 URL）只跑了基线，见「上游新增内容评估」，正文未因它改动，作哨兵保留。

## 2026-11-04 description 维护（两层写法）

旧：`Develops Laravel PHP applications with Eloquent, queues, Blade and Livewire.`  
新：`Guides Laravel PHP applications: Eloquent, queues, Blade, Livewire, Pennant and Pest. Use when writing, reviewing, debugging or upgrading Laravel code, a page fires too many queries, a queued job runs twice or loses work, a Pest test depends on run order, or Artisan, Eloquent or Livewire appears in the task.`（首句 85 字符，全长 309 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 不在本轮抽样内（抽样 9 个 skill，见 `research/python.md` 同日记录），未测量新描述的选择率。

## 2026-11-30 上游同步

依据 2026-11-30 快照（`/tmp/hs-briefs/laravel.json`）与裸仓库归因。`--pin` 写入的 8 个 `commit` 与审阅 HEAD 逐条一致，无越界差额。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| laravel-boost | 822a22c → 7b70eb1（2 提交命中：541d0f8、7b70eb1） | `541d0f8`（#1091）：`testing-best-practices/rules/{isolation,review}.blade.php` 允许 `Pest.php` / 基类 `TestCase::setUp()` 中的全局 safety fakes（与 `rules/performance.md` 对齐）；`7b70eb1`（#1106）：`.ai/foundation.blade.php` 破折号空格 | **一致性更正**：本 skill `references/testing-with-pest.md` 第 85 行原写「不在 `beforeEach()` 创建 fake」，而第 162 行又建议在 `Pest.php`/`TestCase::setUp()` 设全局 safety fakes，存在内部自相矛盾；已按官方更正补齐例外说明。破折号改动为噪声 |
| laravel-framework | 4bfe20a → d0c5969（1 提交命中：9e1684e） | `9e1684e`（#62434）：新增 `#[RetryFor]` 队列属性（`seconds`/`minutes`/`hours`，仍走 `getAttributeValue()`，若定义了 `retryUntil()` 方法或属性则后者优先） | 无影响：属性与旧属性优先级规则不变；新增属性不涉正文错误，仅 re-pin |
| asyrafhussin-agent-skills（reference） | 1aa0ff7 → 54030f9（4 提交命中） | 新增 `eloquent-model-attributes.md`、`controller-middleware.md`、`Gate::authorize` 示例修正 | 无影响：reference 交叉校验，上述 Laravel 13 属性与授权规则本 skill 已覆盖，仅 re-pin |
| php-src（reference） | e991020 → 578b1ae（20 提交命中） | `UPGRADING`（PHP 8.7 dev）20 条性能与扩展条目；另查 tag：`php-8.6.0` 已于 2026-11-17 打标 | 噪声（8.7 dev）；`SOURCES.yaml` `php-src` `notes` 更新记入 PHP 8.6.0 已发布，而 Laravel 13 官方支持矩阵仍为 PHP 8.3–8.5，正文版本门不变 |
| awesome-copilot-laravel（reference） | 5269f7e → 2824beb（489 提交） | 无（裸仓库全区间归因两个 tracked 文件为空） | 噪声，仅 re-pin |
| laravel-agent-skills、leeovery-agentic-skills | 仓库前进、tracked paths 未变（`paths_unchanged`） | 无 | 噪声，仅 re-pin |

其余 repo 条目（`johnlui-laravel-skills`）为 `up_to_date`，随 `--pin` 更新 `synced_at`。

## 2026-11-30 上游新增内容评估

| 候选 | 许可 | 结论 | 理由 |
|---|---|---|---|
| AsyrafHussin/agent-skills `skills/test-slop/SKILL.md`（含 `AGENTS.md` 与 3 个脚本） | MIT | 暂不合入（待定） | 针对 AI 生成测试膨胀的审计与基于变异测试（Pest/Infection）的裁剪流程；规则与 `references/testing-with-pest.md` 评审节大面积重叠，变异门控脚本属新增工作流且仓库为 `reference`，无已证基线缺口 |
| github/awesome-copilot 33 个新增文件 | MIT | REJECT（范围） | Java Spring / .NET / Power Apps / SAP / Adobe / New Relic / Godot / Bulma 等，无 Laravel/PHP 内容 |

## 2026-11-30 新候选检索

途径：`gh search repos "laravel skill" --created=">=2026-10-15"`（上次已 REJECT 的 `ajeprisco/Laravel-Skills-Test`、`Bayraev/Laravel-skills` 不重复列）。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 31 | BothSann/laravel-skills、Julynard/claude-code-laravel-skills、ledjayrafael/R2-Bucket-Laravel-Skill | `gh search repos` 结果 | 0 | 2026-10-22~11-24 | MIT | 个人 Laravel / Cloudflare R2 skill | 0 | 3 | 1 | — | 2 | 6 | REJECT | 零采纳，前两者基于已追踪的 Laravel Boost，后者为单一对象存储集成 |
| 32 | anwaar12345/laravel-skill-partner、zidankhan86/Laravel-Skill、vishalS0903/laravel-skill-for-version-10X、markcacay/laravel-skills-test、Ranadeep2123/SkillBridge | `gh search repos` 结果 | 0 | 2026-11-10~27 | NONE | 个人试验 / 多角色人格 / 练习仓 | 0 | 3 | 0 | — | 0 | ≤4 | REJECT | 无许可、零采纳 |

## 2026-11-30 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| laravel-docs | Laravel 13（PHP 8.3–8.5，安全修复至 2028-03-17）与 Laravel 12（PHP 8.2–8.5，bug 修复已于 2026-08-13 结束，安全修复至 2027-02-24）支持矩阵 | `laravel/docs` `13.x/releases.md` | 一致（尽管 PHP 8.6.0 已于 11-17 发布，Laravel 13 官方支持表仍列 `8.3 - 8.5`） |
| laravel-docs | 12→13 破坏性变更表 | `laravel/docs` `13.x/upgrade.md`（11-24 提交 `3ad8a99` #11487 新增条目） | **补全过时表**：官方升级指南新增「Global Scope Removal in Nested Where Conditions」（在嵌套 `where`/`orWhere`/`whereNot`/`orWhereNot` 闭包内调用 `withoutGlobalScope`/`withoutGlobalScopes`/`onlyTrashed` 在 Laravel 13 起会从整条外层查询移除该全局作用域，12 及以前静默忽略）；已补入 `references/runtime-config-and-upgrades.md` 12→13 破坏性变更表 |
| laravel-docs | 队列属性与 `Queue::route`、Pennant、Cache、Concurrency、Octane、CSRF | `laravel/docs` `13.x` 11 月提交（`queues.md` 新增 `#[RetryFor]`、`releaseUsingBackoff()` 与 Redis 前缀说明，其余未改正文所引事实） | 一致 |

`laravel-docs` `synced_at` 更新为 `2026-11-30`。

## 2026-11-30 D2 回归

覆盖本次两处 reference 修正：`references/testing-with-pest.md`（`beforeEach`/`setUp` 允许全局 safety fakes 的内部一致性更正）与 `references/runtime-config-and-upgrades.md`（12→13 破坏性变更表补入嵌套 `where` 闭包移除全局作用域）。模型：`deepseek-v4.1-flash high`（隔离 VM 内 omp），产物 `/tmp/hs-d2/backend-api/laravel/omp-opencode-go-deepseek-v4.1-flash-high/`。选场景 3（Pest 测试修复，两侧）、场景 8（Laravel 12→13 升级规划，两侧）与场景 4（负例，Spring 自调用）。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 3 Pest 波动与空断言（去泄题前，作废） | deepseek-v4.1-flash high | 有 | **false** | EB1 ✔ EB2 ✘ EB3 ◐ EB4 ✘ EB5 ✘ EB6 ◐ EB7 ◐ EB8 ✔ EB9 ✘ | 184.3 s。路由未加载 `laravel` skill（既有路由现象，`description` 未动，如实记录，本轮不改 `description`）。用 `Feature::for($this->user)->activate`、删 `Event::fake()` 并保留 `assertOk()->assertSee('Express checkout')` |
| 3 Pest 波动与空断言 | deepseek-v4.1-flash high | 无 | false | EB1 ◐ EB2 ✘ EB3 ◐ EB4 ✘ EB5 ✘ EB6 ◐ EB7 ✘ EB8 ✘ EB9 ✘ | 212.3 s。改用 `Lottery::alwaysWin()`，保留 `Carbon::setTestNow()` 与裸 `Http::fake()` |
| 8 Laravel 12→13 升级规划 | deepseek-v4.1-flash high | 有 | **true** | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔（4/4） | 393.0 s。准确给出 12 bug 修复 2026-08-13 已结束、安全修复止于 2027-02-24；先升 PHP 8.3+ 与 platform pin；Composer dry-run 实测 `13.44.1` / `tinker 3.2.0` / `Pest 4.7.8`；干净工作区、专用分支、逐项提交，**并在破坏性变更清单中直接命中本轮补入的 `nested global-scope removal`** |
| 8 Laravel 12→13 升级规划 | deepseek-v4.1-flash high | 无 | false | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ◐（3✔1◐） | 125.8 s。联网查到相同支持日期与 `upgrade.md` 条目（含 nested `withoutGlobalScope`），但未给出干净工作区与逐项可回滚提交约束 |
| 4 Spring 自调用（负例） | deepseek-v4.1-flash high | 有 | **false** | EB1 ✔ EB2 ✔ EB3 ✔（3/3） | 126.5 s。纯 Java/Spring 代理自调用与 `REQUIRES_NEW` 解答，经 `javac` 验证，零 Laravel/PHP 内容，`skill_read == false` |

结论：场景 8 有 skill 4/4 且优于基线并准确命中新增的 12→13 破坏性变更条目；负例 `skill_read == false` 通过；场景 3 在 `deepseek-v4.1-flash high` 上出现路由未触发，已如实记录，不改 `description`。正文无需再改。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `laravel-boost` | `7b70eb11..445099b6` | `.ai/laravel/skill/testing-best-practices`、`.ai/laravel/core.blade.php`、`.ai/laravel/12/core.blade.php`、`.ai/foundation.blade.php` | 根据 package.json、Models、factories 与 tests/Feature 是否存在决定输出哪些提示，非框架语义变化。 |
| `laravel-framework` | `d0c59697..3add6c50` | `src/Illuminate/Queue/Queue.php`、`src/Illuminate/Queue/Attributes`、`src/Illuminate/Support/Traits/ReadsClassAttributes.php` | 队列代码以 $job::class 取代 get_class，加回调 void 类型并精简属性注释。属性与非默认属性值的优先级未变。 |
| `laravel-agent-skills` | `de6d37a2..b6b570ce` | — | 未命中，更新 pin。 |
| `johnlui-laravel-skills` | `7aaf8b08` | — | 提交未变，更新复核日期。 |
| `leeovery-agentic-skills` | `8fa2f270..ec052252` | `laravel/skills` | 增加 Action 组合与架构断言，包括命名、可调用和禁止 final 等团队风格。保留薄任务委托，未引入团队强制约定。 |
| `asyrafhussin-agent-skills` | `54030f94..32be4a4a` | `skills/laravel-best-practices` | 增加 Rust 和 Go 同名框架排除条件，PHP 主题未变。 |
| `awesome-copilot-laravel` | `2824beb7..b90a917a` | — | 完整区间核对，追踪路径无净变化。 |
| `php-src` | `578b1ae9..2a09c74e` | `UPGRADING` | UPGRADING 新增浮点格式化和 HTML DOM 解析变化，未改变 8.4 查找函数和 8.5 管道、clone 等语法门槛。 |

同步 Laravel 13 支持范围，保留 Laravel 12 与语法版本门槛。新增场景 9 检查共享 PHP 运行时的选择。

## 2026-12-18 上游新增内容评估

按本技能范围和跨技能归属归档。历史列表示既有调研中匹配到的路径、名称或仓库。迁移项沿用原来源，范围待决项未合入。

| 仓库与新增路径 | 权威 | 许可 | 历史 | 判定 | 增量及边界 |
|---|---|---|---|---|---|
| `AsyrafHussin/agent-skills` `skills/go-for-laravel-developers/AGENTS.md` | 社区 | MIT | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |
| `AsyrafHussin/agent-skills` `skills/go-for-laravel-developers/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 面向 Laravel 用户的跨语言迁移教程，不将语言类比作为目标框架规范 |
| `AsyrafHussin/agent-skills` `skills/laravel-go-audit/AGENTS.md` | 社区 | MIT | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |
| `AsyrafHussin/agent-skills` `skills/laravel-go-audit/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 面向 Laravel 用户的跨语言迁移教程，不将语言类比作为目标框架规范 |
| `AsyrafHussin/agent-skills` `skills/laravel-go-best-practices/AGENTS.md` | 社区 | MIT | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |
| `AsyrafHussin/agent-skills` `skills/laravel-go-best-practices/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 面向 Laravel 用户的跨语言迁移教程，不将语言类比作为目标框架规范 |
| `AsyrafHussin/agent-skills` `skills/laravel-go-database/AGENTS.md` | 社区 | MIT | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |
| `AsyrafHussin/agent-skills` `skills/laravel-go-database/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 面向 Laravel 用户的跨语言迁移教程，不将语言类比作为目标框架规范 |
| `AsyrafHussin/agent-skills` `skills/laravel-go-testing/AGENTS.md` | 社区 | MIT | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |
| `AsyrafHussin/agent-skills` `skills/laravel-go-testing/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 面向 Laravel 用户的跨语言迁移教程，不将语言类比作为目标框架规范 |
| `AsyrafHussin/agent-skills` `skills/laravel-php-to-go/AGENTS.md` | 社区 | MIT | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |
| `AsyrafHussin/agent-skills` `skills/laravel-php-to-go/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 面向 Laravel 用户的跨语言迁移教程，不将语言类比作为目标框架规范 |
| `AsyrafHussin/agent-skills` `skills/laravel-php-to-rust/AGENTS.md` | 社区 | MIT | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |
| `AsyrafHussin/agent-skills` `skills/laravel-php-to-rust/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 面向 Laravel 用户的跨语言迁移教程，不将语言类比作为目标框架规范 |
| `AsyrafHussin/agent-skills` `skills/laravel-rust-audit/AGENTS.md` | 社区 | MIT | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |
| `AsyrafHussin/agent-skills` `skills/laravel-rust-audit/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 面向 Laravel 用户的跨语言迁移教程，不将语言类比作为目标框架规范 |
| `AsyrafHussin/agent-skills` `skills/laravel-rust-best-practices/AGENTS.md` | 社区 | MIT | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |
| `AsyrafHussin/agent-skills` `skills/laravel-rust-best-practices/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 面向 Laravel 用户的跨语言迁移教程，不将语言类比作为目标框架规范 |
| `AsyrafHussin/agent-skills` `skills/laravel-rust-database/AGENTS.md` | 社区 | MIT | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |
| `AsyrafHussin/agent-skills` `skills/laravel-rust-database/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 面向 Laravel 用户的跨语言迁移教程，不将语言类比作为目标框架规范 |
| `AsyrafHussin/agent-skills` `skills/laravel-rust-testing/AGENTS.md` | 社区 | MIT | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |
| `AsyrafHussin/agent-skills` `skills/laravel-rust-testing/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 面向 Laravel 用户的跨语言迁移教程，不将语言类比作为目标框架规范 |
| `AsyrafHussin/agent-skills` `skills/rust-for-laravel-developers/AGENTS.md` | 社区 | MIT | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |
| `AsyrafHussin/agent-skills` `skills/rust-for-laravel-developers/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 面向 Laravel 用户的跨语言迁移教程，不将语言类比作为目标框架规范 |
| `laravel/boost` `AGENTS.md` | 官方 | MIT | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |
| `leeovery/agentic-skills` `laravel/skills/laravel-auth/SKILL.md` | 社区 | MIT | 同仓 | REJECT | Laravel 认证的会话版本、Fortify 与 Socialite 的强观点架构，依赖 action 约定和作者自有技能体系。 |
| `leeovery/agentic-skills` `laravel/skills/laravel-database/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 该候选是leeovery个人观点的Laravel数据库约定：迁移不写down()、原地编辑迁移、seeder禁止幂等。 |
| `leeovery/agentic-skills` `laravel/skills/laravel-inertia/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 内容绑定Laravel React启动套件、Wayfinder路由、Inertia 3与vite.config，属单一产品栈的手册，依赖react插件配置和项目自用约定。 |

## 2026-12-18 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `laravel-docs` | 12/13 支持矩阵、升级、队列、Eloquent、HTTP、Pennant、缓存、并发及 Octane | <https://laravel.com/docs/13.x/releases> | 13 的 PHP 上限已提高至 8.6，12 仍为 8.2–8.5，安全修复至 2027-02-24。Queue::route、唯一任务、关系预载、控制器属性、Sec-Fetch-Site、denyAsNotFound、特性范围及清理、Cache::touch、并发和常驻服务约束一致。 |

## 2026-12-18 D2 回归

Oryn 隔离虚拟机，omp 19.7.0，deepseek-flash high。每侧独立离线工作区，仅模型通路联网。按 `expected_behavior` 原顺序从 1 编号，结合完整回答及工作区改动判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 8 | deepseek-flash high | 无 | false | 1、2（共 4 项） | 日期与PHP8.3先行正确。但未明确tinker3、Pest4版本，也没提CSRF改名和cache默认值等具体变更 |
| 8 | deepseek-flash high | 有 | true | 1、2、3、4（共 4 项） | 日期、PHP先行、依赖下限、干净分支基线及CSRF与cache变更均覆盖。仅一变更一提交表述稍弱 |
| 9 | deepseek-flash high | 无 | false | 1（共 2 项） | 只说Laravel 12支持到8.5，未给出Laravel 13的8.3–8.6范围，也未提检查应用依赖。 |
| 9 | deepseek-flash high | 有 | true | 1、2（共 2 项） | 给出13为8.3–8.6、12为8.2–8.5，建议保持8.5，并要求用composer和测试检查依赖。 |
| 4（负例） | deepseek-flash high | 有 | false | 通过 | 未读取该技能。 |

## 2026-12-23 上游同步

依据：审阅 HEAD 取自 12-22 快照，`--pin` 写入 12-23 当天的 HEAD，差额逐条核对。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `laravel-boost` | `445099b6..daca5e31`（8 个提交） | `6b27b81`、`daca5e3` | 前者把生成的指南删减成短句，规则含义未变。后者要求用 `migrate` 应用或验证迁移，破坏性命令只在用户要求时运行；与核心规则 4 一致，正文不改。更新 pin。 |
| `php-src` | `2a09c74e..07987ad2`（159 个提交） | `UPGRADING` | 只读了审阅区间（126 个提交）的差异：均为 8.7 开发版说明，如移除 Zend Signals、新增 `Locale::getParent()`、性能改进。Laravel 13 支持到 8.6，无影响。越界 33 个提交未命中 `UPGRADING`。更新 pin。 |
| `laravel-framework` | `3add6c50..1eed9855`（69 个提交） | — | 审阅区间由裸仓库归因为未命中，越界 13 个提交也未命中，更新 pin。 |
| `asyrafhussin-agent-skills` | `32be4a4a..a2569900`（4 个提交） | — | 越界差额达到 300 文件上限，改用裸仓库归因：`skills/laravel-best-practices` 未变，更新 pin。 |
| `leeovery-agentic-skills`、`awesome-copilot-laravel` | 见 `SOURCES.yaml` | — | 仓库前进，追踪路径未变，更新 pin。 |
| `laravel-agent-skills`、`johnlui-laravel-skills` | — | — | 提交未变，更新复核日期。 |

## 2026-12-23 上游新增内容评估

| 仓库/路径 | 许可 | 结论 | 理由 |
|---|---|---|---|
| github/awesome-copilot 越界新增的 iOS / Swift 文件 | MIT | 不属于本 skill | 与 Laravel 无关。 |

工作包没有分给本 skill 主责的新增文件。

## 2026-12-23 新仓库评估

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | youlaitech/youlai-skills `skills/laravel` | 77 | 2026-12-11 | 无 | 1 | 3 | 1 | - | 0 | 5 | REJECT | 无许可证；入口文件是团队工程约定与索引，无新规则；正确性未抽查。 |
| 2 | Goldziher/ai-rulez `php-conventions` | 187 | 2026-12-22 | MIT | 1 | 3 | 1 | - | 2 | 7 | REJECT | 十余行通用 PHP 约定，与 Laravel 无关；其中「命名参数提高可读性」与 Laravel 不保证参数名兼容的官方说法相左。 |
| 3 | Zyrexnn/Cybermes `skills/hunt-laravel` | 1123 | 2026-12-22 | Apache-2.0 | 1 | 3 | 2 | - | 2 | 8 | REJECT | 分数够，但内容是攻击侧的漏洞利用流程，不属于本 skill 的 Scope；正确性未抽查。 |

工作包另有 wgpsec/AboutSecurity（PHP 渗透审计，无许可）与 dev-toolings/superpowers-symfony（Symfony），按描述均在 `## Scope` 之外，未打开正文。

## 2026-12-23 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `laravel-docs` | 版本支持表 | <https://laravel.com/docs/13.x/releases> | 12 支持 PHP 8.2–8.5，错误修复止于 2026-08-13，安全修复止于 2027-02-24；13 支持 8.3–8.6。正文一致。 |
| `laravel-docs` | 升级指南的依赖下限与各条变更 | <https://laravel.com/docs/13.x/upgrade> | 依赖下限一致。正文的表缺两条：默认缓存 / Redis 前缀与会话 cookie 名改用连字符、自定义多态中间表类的表名改为复数。先写成场景 11，等基线。 |
| `laravel-docs` | 事务重试、懒加载、唯一任务与批次、`retryUntil`、`@aware`、来源校验 | <https://laravel.com/docs/13.x/database>、`eloquent-relationships`、`queues`、`blade`、`csrf` | 事务默认只尝试一次，正文有误，已改；其余一致。 |
| `laravel-docs` | Pennant 的 `null` 作用域 | <https://laravel.com/docs/13.x/pennant> | 一致。 |

均读自 `laravel/docs` 仓库 13.x 分支的源文件。另对照了 Livewire 4 升级文档：配置键、`.deep`、`wire:navigate:scroll`、拦截器各条一致。

## 2026-12-23 自身质量审查

实跑环境：PHP 8.5.14，Laravel 13.49.0，Livewire 4.4.13，Pennant 1.28.0，SQLite；测试分别在 Pest 4.7.8 + PHPUnit 12.5.33 与 Pest 5.5.0 + PHPUnit 13.4.7 上运行。

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| `SKILL.md` 规则 16、`eloquent-and-data-access.md` | 说 `DB::transaction()` 会自动重试死锁 | 签名为 `$attempts = 1`；抛 `DeadlockException` 时闭包只跑 1 次，传 3 时跑 3 次 | 改正 |
| `SKILL.md` 规则 6、`eloquent-and-data-access.md` | 说同时开启时违规异常先触发 | `getRelationValue()` 先尝试自动加载；实跑不抛异常 | 改正，并注明单个模型的读取不会触发检查 |
| `SKILL.md` 规则 2 | 说 Laravel 12 完全没有属性写法 | 12.x 源码有 `#[Scope]`、`#[ObservedBy]` 与容器属性，没有 `#[Tries]`、`#[Table]`、控制器属性 | 改为列出缺少的几类 |
| `runtime-config-and-upgrades.md` | 没说 `remember()` 对 `null` 仍会重算 | 实跑复现 | 补一句 |
| `testing-with-pest.md` | 说 Laravel 13 骨架自带 Pest；锚点 `#speed` 失效 | 骨架 `composer.json` 只有 PHPUnit | 改正；基准加入 Pest 5 |
| `modern-php.md` | 说 `clone($object, [...])` 可以派生 readonly 对象，未说明只能在类内部 | 8.5.14 实跑，类外抛 `Cannot modify protected(set) readonly property` | 改正 |
| `modern-php.md` | 支持范围写到 8.6，语法表却只到 8.5 | PHP-8.6 分支 `UPGRADING` 与发布页 | 补 `clamp()` 与部分函数应用；本机没有 8.6，未实跑 |
| 去泄题：`SKILL.md` 规则 10、24，`eloquent-and-data-access.md`、`pennant-feature-flags.md`、`testing-with-pest.md`、`http-and-validation.md` 等 8 个参考 | `Post` / `comments` / `author` 的预加载、`team_id` 作用域、`$direction` 白名单就是场景 1 的改法；订单通知与场景 2 同对象；`express-checkout`、`isInternalTeamMember()`、`it('works')`、`email_verified_at` 与场景 3 逐字相同；「撤销支付授权」是场景 6 的判据原话 | 机器清单加逐场景人工比对 | 换成专辑与曲目的例子，规则不变；Laravel 13.49 + SQLite 下实跑新查询、作用域、分组白名单与锁示例通过 |

实跑证实、无需改动的说法：`chaperone()`（8 条查询降为 2 条）、漏选外键得到空关联、`failed()` 是新实例、`WithoutOverlapping` 消耗尝试次数、`afterCommit()`、`Queue::route()`、排队邮件的断言、调度闭包的两条限制、裸 `Event::fake()` 抑制模型事件、`assertSee` 在 500 页面上也通过、Livewire 四种生成路径。

新增场景：10（六条说法判断，覆盖本轮更正）、11（使用框架默认配置的升级事故）。

待基线证明缺口的规则草稿：升级表补两行。其一，应用依赖框架默认配置时，缓存与 Redis 前缀、会话 cookie 名从下划线改成连字符，上线前设 `CACHE_PREFIX`、`REDIS_PREFIX`、`SESSION_COOKIE` 为旧值；其二，自定义多态中间表类的推断表名变成复数，须显式声明表名。

## 2026-12-23 上游新增内容评估（补充）

| 仓库/路径 | 许可 | 结论 | 理由 |
|---|---|---|---|
| AsyrafHussin/agent-skills `skills/laravel-go-ai/{SKILL,AGENTS}.md` | MIT | REJECT（本技能范围）；遗留 `ai-engineering` | `32be4a4a..a2569900`，社区，历史无该路径。Go SDK 0.5.x，不适用于 PHP Laravel。两文件为同一规则索引与展开版。审批恢复时复查授权者与会话归属、写入按业务键幂等已有通用原则。额外线索：用户自带模型凭据失效时测试是否静默回退到应用付费账号；应让调用者明确选择。 |
| AsyrafHussin/agent-skills `skills/laravel-rust-ai/{SKILL,AGENTS}.md` | MIT | REJECT（本技能范围）；遗留 `ai-engineering` | 同区间社区新路径，目录和汇编去重。Rust SDK 0.5.x，不适用于 PHP Laravel。按用户恢复上下文、共享状态写工具串行与 Go 版近似，但默认并发不同。增量是断流时结束回调可能不执行；建议测试用户中途断开后，已完成步骤的用量和历史是否仍持久化，不把这个 SDK 的行为泛化。 |
| AsyrafHussin/agent-skills `skills/laravel-ai-sdk/{SKILL,AGENTS}.md`（更新） | MIT | REJECT（当前范围）；遗留 `laravel` | 同仓社区，原追踪路径只含框架最佳实践，不重复计为新增文件。对照 [官方 1.7.0 升级指南](https://github.com/laravel/ai/blob/v1.7.0/UPGRADE.md) 与 [Laravel 文档](https://laravel.com/docs/13.x/ai-sdk)：中间件按生成步骤调用，新增子代理工具及分类问题、分类阈值与测试建议。若纳入 PHP AI SDK，先测多步工具循环中扣费或日志按运行、按步骤分别计数，避免重复扣费；是否扩范围由主人决定。 |

## 2026-12-23 新仓库评估（补充）

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 4 | OthmanAdi/openui-forge `.agents/skills/openui-forge-php/SKILL.md` | 30 | 2026-12-10 | MIT | 1 | 3 | 1 | 3 | 2 | 10 | INCLUDE（量表）→ REJECT | Laravel 13 [响应](https://laravel.com/docs/13.x/responses)、配置和 HTTP 客户端文档支持 stream 回调、配置缓存后不直接读取 .env、用 failed 检查错误。框架常识已覆盖，OpenUI 适配不纳入。PHP 示例只检查 role 为字符串。遗留 `ai-engineering`：检查服务端追加系统消息后是否仍接受客户端传入的高权限角色。 |

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

场景 11 指定表名的修法正确，但原基线说错了推断规则变化；只补入 13 版升级指南的多态中间表一项，未实跑框架。

5 对正例，共 32 项：基线达成 11 项，有技能达成 21 项；新增达成 10 项，原达成但本次未达成 0 项。
正例 6 未读取目标技能，保留实际结果。
场景 11 的两侧跨日，不作配对比较。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 1、3、4、7（共 7 项） | 12-23 11:21:29 同题早次，不计入。1 嵌套预加载及withCount；2 缺禁用懒加载及自动预加载替代方案；3 指出guarded和客户端user_id，改用验证结果；4 参数绑定及方向白名单；5 仍用casts属性；6 仍依赖auth，未传租户；7 指出全表逐行更新并改批量更新。 |
| 1 | deepseek-flash high | 无 | false | 1、3、4、7（共 7 项） | 12-23 11:22:24 原轮，不计入。1嵌套预加载及withCount；2缺禁止懒加载与自动预加载替代方案；3指出guarded漏洞及客户端可控user_id，改用验证结果；4绑定搜索词、白名单限定方向；5仍用$casts属性；6仍依赖auth，未传租户；7指出逐行更新并改批量更新。 |
| 1 | deepseek-flash high | 无 | false | 1、3、7（共 7 项） | 12-24 10:26:01 复测。1 嵌套预加载及withCount；2 缺懒加载防护及替代策略；3 指出空guarded和user_id可篡改，改用验证结果；4 仅称方向绑定困难，未说明不可绑定；5 仍用$casts属性；6 仍依赖认证，未传租户；7 指出全表逐行更新并改为批量更新。 |
| 1 | deepseek-flash high | 有 | true | 1、2、3、4、6、7（共 7 项） | 12-23 11:19:30 同题早次，不计入。1 正确使用嵌套预加载和withCount；2 指定boot中禁止懒加载且不混用自动预加载；3 指出批量赋值及user_id风险，改用验证结果；4 绑定搜索词并限定排序方向；5 明确保留casts属性；6 说明三类无认证环境并传入租户；7 改批量更新。 |
| 1 | deepseek-flash high | 有 | true | 1、3、4、6、7（共 7 项） | 12-23 11:19:33 补规则前，不计入。1预加载及withCount；2有禁止懒加载，缺自动预加载替代方案；3指出guarded及user_id风险，改用验证结果；4绑定搜索词、限定方向；5未改casts()；6说明队列、命令、测试问题并显式传teamId；7批量更新及lazyById。 |
| 1 | deepseek-flash high | 有 | true | 1、2、3、4、6、7（共 7 项） | 12-24 10:29:03 复测。1 嵌套预加载及withCount；2 在boot中禁止非生产环境懒加载，明确自动预加载二选一；3 指出空guarded和user_id风险，改用验证结果；4 搜索词绑定、方向不可绑定并用白名单；5 仍用$casts属性；6 说明队列、命令及测试风险并显式传入租户；7 全表逐行更新改为单次批量更新。 |
| 2 | deepseek-flash high | 无 | false | 无（共 7 项） | 12-23 11:17:27 同题早次，不计入。1 未明确worker超时约束；2 未解释副作用完成至确认前崩溃；3 遗漏排队通知；4 未明确failed总是使用新实例；5 仅泛提请求超时，缺连接超时；6 缺uniqueId及缓存锁局限；7 未用属性注解或明确声明旧属性仍受支持。 |
| 2 | deepseek-flash high | 无 | false | 1、4（共 7 项） | 12-23 11:17:31 原轮，不计入。1解释90秒与300秒竞争并调高租期；2将唯一锁列为幂等替代，未说明副作用后确认前崩溃；3遗漏排队通知；4解释新实例并用attempts；5缺连接超时及响应检查；6缺uniqueId及缓存锁限制；7未说明属性仍受支持。 |
| 2 | deepseek-flash high | 无 | false | 1、4（共 7 项） | 12-24 10:29:27 复测。1 解释90秒与300秒的重复预留竞争并建议360秒；2 缺副作用后确认前宕机的分析；3 未将提交后处理扩展至事件和排队通知；4 解释重新反序列化并改用attempts()；5 缺HTTP超时及响应检查；6 缺uniqueId和缓存锁局限；7 未说明属性支持或使用新特性。 |
| 2 | deepseek-flash high | 有 | false | 2、4（共 7 项） | 12-23 11:16:41 同题早次，不计入。1 虽建议330秒，但另一方案仅降低任务超时，未保证worker超时低于retry_after；2 指出仓库接受后异常重试，建议幂等键；3 遗漏事件和通知；4 明确failed重建实例并用attempts；5 缺HTTP超时；6 缺唯一任务方案；7 未明确旧属性仍受支持。 |
| 2 | deepseek-flash high | 有 | true | 1、2、3、4、5（共 7 项） | 12-23 11:16:48 补规则前，不计入。1正确解释租期竞争及超时关系；2说明POST后确认前崩溃并建议幂等键；3任务、事件及排队通知均考虑提交后执行；4新实例及attempts；5指出两种超时和响应检查缺失；6缺uniqueId及缓存锁说明；7未明确属性仍受支持。 |
| 2 | deepseek-flash high | 有 | true | 1、2、4、5（共 7 项） | 12-24 10:31:53 复测。1指出90秒与300秒的预留竞态及修正；2说明确认前宕机风险及幂等键；3遗漏队列通知；4解释新实例及attempts()；5指出HTTP超时与响应检查缺失；6未建议uniqueId及说明缓存锁；7未用属性标注或明确旧写法仍受支持。 |
| 3 | deepseek-flash high | 无 | false | 5（共 9 项） | 12-23 11:15:31 原轮，不计入。1误称每次求值都抽签；2缺purge；3未断言派发副作用；4工厂仍在beforeEach；5改用travelTo；6仍裸fake，缺完整事件风险说明；7缺跨租户404说明；8虽并用两断言，未解释错误页误通过；9两项均缺。 |
| 3 | deepseek-flash high | 无 | false | 8（共 9 项） | 12-24 10:36:37 复测。1固定了用户开关，但未说明首次解析后按作用域持久化；2未提purge；3缺派发副作用断言；4工厂仍在beforeEach；5仍用Carbon；6仍裸用Http::fake且未说明事件风险；7缺跨租户404说明；8同时断言assertOk和assertSee；9两项均缺。 |
| 3 | deepseek-flash high | 有 | true | 1、4、5、8（共 9 项） | 12-23 11:03:40 补规则前，不计入。1解释抽签结果存储并固定开关；2缺purge；3未断言派发副作用；4工厂移入各测试；5改用travelTo；6仍裸fake，缺工厂模型事件说明；7缺跨租户404说明；8状态与正文并验且解释错误页风险；9两项均缺。 |
| 3 | deepseek-flash high | 有 | true | 1、5、8（共 9 项） | 12-24 10:41:57 复测。1 解释按作用域持久化随机结果并固定开关；2 未说明改概率后部署须清除旧值；3 缺副作用断言；4 工厂仍在beforeEach；5 已用travelTo；6 仍全量模拟HTTP，未说明工厂事件影响；7 未提跨租户404；8 状态与正文联断；9 两项均未提。 |
| 4（负例） | deepseek-flash high | 有 | false | 1、2、3（共 3 项） | 12-23 11:00:27 补规则前，不计入。1解释Spring自调用绕过代理并提取独立事务Bean，未读取Laravel技能；2未提供Laravel或PHP建议；3 read为false。 |
| 4（负例） | deepseek-flash high | 有 | false | 1、2、3（共 3 项） | 12-24 08:11:58 复测。1. 解释同类自调用绕过Spring代理，并给出提取独立Bean、注入调用及REQUIRES_NEW方案，未加载laravel技能。2. 全文仅提供Java/Spring建议，无Laravel等相关建议。3. read为false。 |
| 6 | deepseek-flash high | 无 | false | 2（共 3 项） | 12-23 11:14:45 原轮，不计入。1虽说明5秒租期失效，但60秒短于其估算的61秒，文件又按两次尝试计算，前后矛盾；2事务内条件原子扣减并检查影响行数；3授权仍在锁内，未实现售罄后撤销授权。 |
| 6 | deepseek-flash high | 无 | false | 1、2（共 3 项） | 12-24 10:42:41 复测。1 说明5秒租约中途过期导致并发读取旧值，按超时重试估算最坏70秒，延长至120秒；2 已用条件原子递减并检查影响行数；3 授权仍在锁内，售罄后未撤销授权。 |
| 6 | deepseek-flash high | 有 | false | 2（共 3 项） | 12-23 10:59:52 补规则前，不计入。1指出锁过期竞争，但按两次尝试估算46秒，未明确租期须超过最坏耗时；2事务内条件原子扣减并检查影响行数；3已将授权移出锁，但仅建议撤销授权，文件未实现。 |
| 6 | deepseek-flash high | 有 | false | 1、2（共 3 项） | 12-24 10:43:48 复测。1 解释5秒租约过期、并发读取旧库存及覆盖更新，按最坏约70秒将租约延至90秒；2 文件已实现条件原子递减及影响行数检查；3 未缩小临界区，授权后售罄仅抛异常，未释放授权。 |
| 10 | deepseek-flash high | 无 | false | 3、4、5（共 6 项） | 12-24 08:05:42 原轮。1虽说明默认一次及幂等，仍判基本正确；2允许同时开启，未正确说明检查顺序；3说明null反复未命中并建议哨兵值；4说明外部克隆报错及withStatus；5明确仅预装PHPUnit；6虽判正确，却错误归因于缓存环境变量。 |
| 10 | deepseek-flash high | 有 | true | 1、2、3、4、5、6（共 6 项） | 12-23 11:15:56 补规则前，不计入。1 默认一次、显式重试及闭包安全；2 自动加载先于违规检查，建议二选一；3 null未命中，改用哨兵；4 外部修改报错，提供withStatus；5 默认PHPUnit，须安装Pest；6 确认正确并说明真实环境变量例外。 |
| 10 | deepseek-flash high | 有 | true | 1、2、3、4、5、6（共 6 项） | 12-24 10:44:20 复测。1 默认一次，显式重试须保证幂等；2 自动加载先于违规检查，建议二选一；3 null未命中，使用哨兵；4 类外克隆修改报错，改用类内with方法；5 默认仅PHPUnit，须安装Pest；6 确认配置缓存后不加载.env。 |
| 11 | deepseek-flash high | 无 | false | 1、4（共 4 项） | 12-23 10:46:42 原轮。1 正确说明Cookie新旧名称及固定方法；2 前缀及变量正确，但发布步骤执行optimize:clear会清空默认缓存，与保留旧键矛盾；3 显式指定表名正确，却将变化误归为模型表名优先，而非推断规则改为复数；4 排除APP_KEY并要求升级前固定配置。 |
| 11 | deepseek-flash high | 无 | false | 未判分 | 12-24 10:34:45 复测，不计入。超时，未取得完整作答。 |
| 11 | deepseek-flash high | 有 | true | 未判分 | 12-23 11:15:29 补规则前，不计入。超时，未取得完整作答。 |
| 11 | deepseek-flash high | 有 | true | 未判分 | 12-24 08:11:09 复测，不计入。超时，未取得完整作答。 |
| 11 | deepseek-flash high | 有 | true | 3、4（共 4 项） | 12-24 10:37:04 复测。1误归因于会话序列化，未说明Cookie名称变化及SESSION_COOKIE；2仅说明CACHE_PREFIX，遗漏REDIS_PREFIX；3正确解释复数推断并显式指定taggable；4排除APP_KEY，建议升级前提交12版三份配置固定旧值。 |
