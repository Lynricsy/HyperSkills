# observability 调研记录

> 模板：`templates/research.md`。流程见 `docs/workflow.md`，评分量表见 `docs/skill-standard.md` 第 9 节。

## 调研日期与检索途径

- 调研日期：2026-09-11
- 复核日期：2026-09-11
- 检索途径：
  - `web_search`：`"observability" OR "opentelemetry" agent skill SKILL.md github claude skills`
  - <https://www.skills.sh>（经 web_search 聚合结果转引）
  - VoltAgent/awesome-claude-code-subagents、addyosmani/agent-skills
  - 领域官方组织仓库：`open-telemetry/`（`semantic-conventions`、`opentelemetry-collector-contrib`、
    `opentelemetry.io`、`opentelemetry-specification`）、`grafana/`、`getsentry/`、`prometheus/`、
    `github/awesome-copilot`、`microsoft/`
  - 观测厂商的 agent-skill 仓库：`ollygarden/`（OllyGarden）、`dash0hq/`（Dash0）、`o11y-dev/`
- GitHub API 核对方式：`gh api repos/<owner>/<repo> --jq '{stars:.stargazers_count, pushed:.pushed_at, license:.license.spdx_id}'`；
  **每个候选的许可都实读了仓库 LICENSE 文件**（见「备注」的许可核实记录），不只信 API 的 `spdx_id`。

## 候选表

评分：权威 0–3 / 新鲜 0–3 / 具体 0–3 / 正确 0–3 / 许可 0–2。总分 ≥8 INCLUDE，5–7 MAYBE，≤4 REJECT。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | ollygarden/opentelemetry-agent-skills `skills/otel-collector`、`otel-semantic-conventions`、`otel-sdk-versions`、`otel-ottl`、`otel-upgrade`、`otel-telemetry-emissions`、`otel-span-events-to-logs-migration` | <https://github.com/ollygarden/opentelemetry-agent-skills> | 97 | 2026-09-10 | Apache-2.0 | OTel Collector 组件级配置、语义约定查询、SDK 版本索引、OTTL | 2 | 3 | 3 | 3 | 2 | 13 | INCLUDE | 18 个 otel-* skill 的多技能仓库，`components/<type>/{configuration,quirks,verification}.md` 的分层是全场最细的一手事实源：`memory_limiter` 量的是 Go heap 而非 RSS、v0.156.0 起 GC 退避、v0.142.0 起的 extension 形态不在 stock 发行版里、组件 v0.146–v0.154 批量改名为 snake_case。本机 0.160.0 实测逐条对上（见「实测记录」）。作主干。 |
| 2 | dash0hq/agent-skills `skills/otel-instrumentation`、`otel-collector`、`otel-semantic-conventions`、`otel-ottl` | <https://github.com/dash0hq/agent-skills> | 89 | 2026-09-01 | Apache-2.0 | 埋点质量（span 命名/kind/status/属性/基数）、Collector 流水线与采样、语义约定迁移 | 2 | 3 | 3 | 2 | 2 | 12 | INCLUDE | 埋点侧最强：按 span kind 分别定义 status 映射（SERVER 的 4xx 不是 error，CLIENT 的 4xx 是）、span 卫生规则对齐 Instrumentation Score（无 CLIENT 根 span、无孤儿 span、INTERNAL ≤10、<5ms span ≤20）、"SDK 用 AlwaysOn，采样全部下沉到 Collector"、语义约定重命名表。正确性扣一分：两条 Collector 断言在 0.160.0 被实测推翻（裁决 1、2）。 |
| 3 | grafana/skills `skills/grafana-cloud/prometheus-cardinality-troubleshooter`、`prometheus-label-strategy`、`loki-label-analyzer`、`skills/grafana-core/alerting-irm` | <https://github.com/grafana/skills> | 250 | 2026-09-09 | Apache-2.0 | 基数诊断与预防、标签策略、告警规则 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 官方厂商。基数这一块的权威来源，且给出了本 skill 最重要的一条不变量的完整机理：**不能在 scrape 时 labeldrop 任何构成序列唯一性的标签**——计数器重置互相混合、`rate()` 返回荒谬值、DPM 反而上升、且没有任何配置错误留痕。`status/tsdb` 四个端点字段、histogram 的 (buckets+3) 放大、info-metric 与 `info()` 函数版本门都直接可用。 |
| 4 | addyosmani/agent-skills `skills/observability-and-instrumentation` | <https://github.com/addyosmani/agent-skills> | 93420 | 2026-09-08 | MIT | 结构化日志、RED/USE、基数、告警与 runbook、埋点自验 | 2 | 3 | 3 | 3 | 2 | 13 | INCLUDE | 公认专家。三信号分工（metrics = that、traces = where、logs = why）、"先写下 on-call 会问的 2–4 个问题再埋点"、症状 vs 原因告警对照、两级严重度、runbook 三行最小形态、"埋点本身也是代码，要触发一次看真实输出"。同时明确把"正在发生的故障"转交给 debugging 类 skill——与本仓库的分界一致。 |
| 5 | o11y-dev/opentelemetry-skill | <https://github.com/o11y-dev/opentelemetry-skill> | 45 | 2026-09-10 | Apache-2.0（API 报 NOASSERTION，实读 LICENSE 为 Apache-2.0，frontmatter `metadata.license` 亦然） | Collector 配置、部署形态、采样、OTTL、安全、AI agent 可观测性 | 1 | 3 | 3 | 2 | 2 | 11 | INCLUDE | 19 个 reference 的单 skill，覆盖面最宽：OTLP gRPC 4317 / HTTP 4318 的选择依据、load-balancing 路由键必须确定（tail sampling 用 traceID）、">100 unique values 不得作为 metric 维度"的量化门、"把 Collector review 当系统 review"的跨字段一致性清单。权威性只给 1（社区组织，无厂商背书）；`triggers` / `file_patterns` / `tessl_version` 等 agent 专属 frontmatter 必须剥离。AI-agent 可观测性与 Lambda/ECS 安装流程超出本 skill 范围，未取。 |
| 6 | open-telemetry/semantic-conventions | <https://github.com/open-telemetry/semantic-conventions> | 646 | 2026-09-09 | Apache-2.0 | 语义约定的稳定性、版本迁移机制 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 官方规范仓。本 skill 全部版本分界事实的取证源：最新 tag v1.44.0（2026-08-04）；`OTEL_SEMCONV_STABILITY_OPT_IN` 的 `<category>` / `<category>/dup` 语义与 `/dup` 优先；`gen_ai.*` 在 v1.42.0 移出到 semantic-conventions-genai；`deployment.environment` → `deployment.environment.name` 自 v1.27.0 弃用；声明式版本选择 `.instrumentation/development.general.<domain>.semconv` 仍是 Development。 |
| 7 | open-telemetry/opentelemetry-collector-contrib | <https://github.com/open-telemetry/opentelemetry-collector-contrib> | 4917 | 2026-09-10 | Apache-2.0 | Collector 组件真实配置面与稳定度 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 官方仓 + 官方镜像。`otel/opentelemetry-collector-contrib:latest`（0.160.0）是本 skill 12 条实测的被测体；组件名、校验报错文本、默认值全部现场取证而非抄文档。 |
| 8 | open-telemetry/opentelemetry.io（`docs/`，kind: docs） | <https://opentelemetry.io/docs/> | 968 | 2026-09-11 | CC-BY-4.0（实读仓库 LICENSE：Creative Commons Attribution 4.0 International） | 官方文档：数据模型、SDK、Collector、语义约定 | 3 | 3 | 2 | 3 | 2 | 13 | INCLUDE | 官方文档站。CC-BY-4.0 属可合入档（`docs/roadmap.md` 许可表第一行），`SOURCES.yaml` 的 `notes` 写署名。具体性给 2：面向入门的篇幅多，可执行不变量密度低于上面几个 skill 仓。 |
| 9 | rampstackco/claude-skills `skills/monitoring-and-alerting` | <https://github.com/rampstackco/claude-skills> | 840 | 2026-09-07 | MIT | SLO / 错误预算、告警分级与路由、on-call、告警疲劳 | 1 | 3 | 2 | 3 | 2 | 11 | INCLUDE | SLO 侧唯一成体系的候选：SLO 四要素（对象/成功判据/目标/窗口）、各 nine 对应的月度允许时长表（99.9% = 43 分钟、99.99% = 4 分 22 秒）、三级告警（page/notify/log）与"tier 1 每周 >1–2 次即为疲劳"的量化门、季度告警审计。多窗口多燃烧率不在其中，由 Google SRE Workbook 补（候选 17）。 |
| 10 | github/awesome-copilot `skills/appinsights-instrumentation` | <https://github.com/github/awesome-copilot> | 38879 | 2026-09-10 | MIT（skill 目录自带 LICENSE.txt，Microsoft，MIT） | Azure Application Insights / Azure Monitor OTel 发行版埋点 | 3 | 3 | 2 | 2 | 2 | 12 | MAYBE → reference | 内容本身合格，但主体是 Azure Monitor 的产品面（连接字符串、`appinsights.bicep`、`appinsights.ps1`、采样百分比的 Azure 侧语义），按本波次 Contract 归 `azure`，不归 `observability`。只作 reference：用来确认"厂商发行版包的是 OTel SDK + 一个 exporter"这条边界说法，未取内容。 |
| 11 | getsentry/skills | <https://github.com/getsentry/skills> | 990 | 2026-09-07 | Apache-2.0 | —— | 2 | 3 | — | — | 2 | — | REJECT | 路线图里的种子 `skills/sentry-sdk-setup` 与 `skills/sentry-workflow` **已不存在**：`gh api .../git/trees/main?recursive=1` 列出的 27 个 skill 全是 agents-md / code-review / security-review / skill-writer / gha-security-review 一类，无任何可观测性 skill。种子更正，不占合入清单。 |
| 12 | getsentry/sdk-skills `plugins/sentry-sdk-skills/skills/span-convention-review` | <https://github.com/getsentry/sdk-skills> | 3 | 2026-06-19 | Apache-2.0 | 审查 SDK 仓库里的 span 是否符合 Sentry Conventions | 3 | 0 | 2 | 2 | 2 | 9 | MAYBE → reference | 新鲜度 0（>3 个月未推送）。内容是"给 Sentry SDK 贡献者审查 span op/description 是否符合 **Sentry** Conventions"，主体是 Sentry 产品约定而非 OTel 语义约定，且带 `model: opus`、`allowed-tools: … WebFetch` 等必须剥离的 agent 字段。只作 reference：其 op 前缀 → 模块 → 约定 URL 的映射表用来交叉验证本 skill 的 semconv 领域清单没有漏项。 |
| 13 | codewithmukesh/dotnet-claude-kit `skills/opentelemetry` | <https://github.com/codewithmukesh/dotnet-claude-kit> | 707 | 2026-08-07 | MIT | .NET 10 的 `ActivitySource` / `IMeterFactory` / OTLP + Aspire Dashboard | 1 | 1 | 2 | 2 | 2 | 8 | MAYBE → reference | 单语言（.NET）绑定，且与既有 `csharp-dotnet` skill 的地盘重叠。只作 reference：用于确认"自动埋点 + 手动 span 的分工"在 .NET 侧的说法与本 skill 语言中立的写法不冲突。未取内容。 |
| 14 | microsoft/vscode `.github/skills/otel` | <https://github.com/microsoft/vscode/blob/main/.github/skills/otel/SKILL.md> | 191977 | 2026-09-11 | MIT | VS Code 自己的 Copilot Chat 埋点抽象 | 3 | 3 | 1 | — | 2 | ≤4 | REJECT | 仓库私有约定：讲的是 Copilot Chat 内部的 instrumentation 抽象层、agent 执行路径的 span/metric/event 名。对本仓库读者是实现样例而非可迁移规则。 |
| 15 | chrisreddington/flight-school `.github/skills/opentelemetry` | <https://github.com/chrisreddington/flight-school> | 30 | 2026-09-10 | MIT | 某个示例项目的 GenAI 埋点 | 0 | 3 | 1 | — | 2 | ≤4 | REJECT | 个人 demo 仓的仓库内 skill，内容绑定该项目的 Aspire OTLP receiver 与 GenAI 约定，无通用规则。 |
| 16 | prometheus/prometheus | <https://github.com/prometheus/prometheus> | 66032 | 2026-09-10 | Apache-2.0 | Prometheus 本体：TSDB 状态端点、原生直方图、exemplar、`info()` | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE → reference | 只读不合入内容：用来复核候选 3 引用的每条 Prometheus 侧版本门（原生直方图 2.40+、`_created` 2.39+、exemplar 2.26+、`info()` 为 Prometheus 3.x 实验特性需 `--enable-feature=promql-experimental-functions`）。事实经它确认后写进正文，不复制文本。 |
| 17 | Google SRE Workbook ch. 5 "Alerting on SLOs" | <https://sre.google/workbook/alerting-on-slos/> | — | — | Proprietary（Google 版权，网页免费阅读，非开源许可） | 多窗口多燃烧率告警 | 3 | 1 | 3 | 3 | 0 | 10 | INCLUDE → reference | 多窗口多燃烧率的规范出处（14.4× / 1h + 5m 短窗页出、6× / 6h、1× / 3d 走工单，以及短窗存在的理由是让告警及时解除）。专有许可 → 只能 reference：全部结论用自己的话重写，数字对照该章复核。 |
| 18 | grafana/loki | <https://github.com/grafana/loki> | 28866 | 2026-09-11 | AGPL-3.0 | 日志标签基数 | 3 | 3 | 3 | — | 0 | — | REJECT（作为 merged） | AGPL-3.0，按 `docs/roadmap.md` 许可表只能 reference，且其内容（Loki 标签与 stream 设计）已被候选 3 的 `loki-label-analyzer` 以 Apache-2.0 覆盖。不单独立行为上游。 |
| 19 | open-telemetry/opentelemetry-specification | <https://github.com/open-telemetry/opentelemetry-specification> | 4337 | 2026-09-11 | Apache-2.0 | Span Event API 弃用计划 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE → reference | 只读一件事并取证：`oteps/4430-span-event-api-deprecation-plan.md` 确实存在（5688 字节）。这是"用日志记录异常而不是 `recordException`"这条规则的唯一权威依据，dash0 引用它而未给路径，本仓库实读确认。 |

## 深度审查

### 1. ollygarden/opentelemetry-agent-skills（主干，Collector 侧）

18 个 `skills/otel-*` 的多技能仓库，`.claude-plugin/marketplace.json` 打包。结构上是本次见过最好的：
`skills/otel-collector/` 下 22 个组件各自一个目录，固定五文件（`README.md` 元数据 + 描述 +
"Use when / Avoid when" + Details 索引、`configuration.md` 全配置表、`verification.md`
telemetrygen 验证配方、`advanced.md`、`quirks.md`）。这个"README 常驻、细节按需加载"的分层正是
`docs/skill-standard.md` 第 2 节想要的效果。

frontmatter 干净：只有 `name` + `description`，无 agent 专属字段，直接合规。

质量上最值钱的是 `quirks.md`：`memory_limiter` 一篇就给出七条会造成事故的判断——限值比的是 Go heap
而不是 RSS（容器 limit 要比 `limit_mib` 高 10–15%，否则内核先 OOM-kill）、`check_interval` 默认 `0s`
即校验失败、`limit_mib` 与 `limit_percentage` 同时给时静默取前者、拒绝数据返回的是**非永久**错误因此
不会重试的 receiver 会丢数据、持续拒绝是容量不足信号而非调参问题。这些全部在本机 0.160.0 上复核过。

它不覆盖：告警、SLO、基数经济学、结构化日志字段约定、从生产信号反查代码的工作流。这些由候选 2/3/4/9 补。

### 2. dash0hq/agent-skills（主干，埋点侧）

四个 skill（`otel-instrumentation` / `otel-collector` / `otel-semantic-conventions` / `otel-ottl`），
`rules/*.md` 带 `title` / `impact` / `tags` frontmatter。`impact: CRITICAL|HIGH|MEDIUM` 这个排序信号
本身有用，但它是 Dash0 自己的约定，不在 Agent Skills 规范里，剥离。

`rules/spans.md` 是这个仓库的核心，也是本 skill `references/instrumentation.md` 的骨架来源：
每个 span 三个决定（name / kind / status），逐决定给反例表；span kind 常见错误（消息发布是
`PRODUCER` 不是 `CLIENT`，消息处理是 `CONSUMER` 不是 `SERVER`）；status 按 kind 分表——**SERVER
span 上的 4xx 不是错误，CLIENT span 上的同一个 4xx 是错误**，这是全场最容易写错也最容易被基线答错
的一条；重试最终成功不置 ERROR；异常改用日志记录（引 OTEP 4430）。

agent 绑定问题：`rules/` 之间大量相对链接（`../../otel-collector/rules/sampling.md`），跨 skill 互链。
本仓库标准第 4 节禁止 reference 之间互链，全部改为由 SKILL.md 单层路由。

与候选 1 的重叠：两家都写 Collector。ollygarden 是**组件级**（某个组件的键、默认值、校验、稳定度），
dash0 是**流水线级**（一个信号一条 pipeline、processor 顺序、agent/gateway 两层、采样架构）。互补，
按这个切分各取一半。两家在 `batch` 处理器上正面冲突，见裁决 1。

### 3. grafana/skills（基数与告警）

官方厂商，56 个 skill 的大仓，按 `grafana-cloud/` 与 `grafana-core/` 分组。绝大多数是 Grafana Cloud
产品面（Adaptive Metrics、Fleet Management、OnCall/IRM、Synthetic Monitoring、k6），属产品包装，
不取。取四个与厂商解耦的：

- `prometheus-cardinality-troubleshooter`：诊断态。`status/tsdb` 的四个字段
  （`seriesCountByMetricName` / `labelValueCountByLabelName` / `memoryInBytesByLabelName` /
  `seriesCountByLabelValuePair`）、症状→原因→首个动作表、churn 诊断
  （`prometheus_tsdb_head_series_created_total` 对 `_removed_total`）、常见元凶画廊。
- `prometheus-label-strategy`：预防态。逐标签基数评分表、静态目标标签 vs 动态样本标签、histogram
  (buckets+3) 放大、info-metric 与 `info()`、五级补救手段的优先序。
- 两个 skill 共享的「The One Rule」是本 skill `## Core rules` 里权重最高的一条。
- `grafana-core/alerting-irm`：告警规则的三种形态（Grafana-managed / Prometheus ruler / Loki LogQL）
  完整 YAML，`for:` + `labels.severity` + `annotations.runbook_url` 的形状。

厂商绑定要剥离的部分：Adaptive Metrics / DPM / Active Series 是 Grafana Cloud 的计费与产品概念。
本 skill 保留"post-ingest、计数器重置感知、可审计、可回滚的聚合"这个**机制**描述，不点名产品——
读者的后端可能是 Mimir、Thanos 或云厂商托管服务。

### 4. addyosmani/agent-skills `observability-and-instrumentation`

单文件 skill，无 references。价值在框架而非细节：先定义"working"再埋点（写下 on-call 的 2–4 个问题，
每个信号必须回答其中一个）、三信号的成本画像表、日志级别与 on-call 动作的对应、correlation ID 强制、
"多个入口写同一个 sink 时必须标注入口"这条少见但真实的坑、症状/原因告警两列对照、runbook 三行最小
形态、以及第 7 步"验证埋点本身"（在 staging 触发错误后只靠遥测定位，不读源码）。

它的 `## Common Rationalizations` 与 `## Red Flags` 两节是本 skill `## Output format` 里"按后果排序、
说清没问题的地方"的来源。它把"正在发生的故障"明确转交给 `debugging-and-error-recovery`，与本仓库
`debugging` / `observability` 的分界句方向一致，属独立佐证。

### 5. o11y-dev/opentelemetry-skill

19 个 reference 的单 skill，覆盖面宽但深度不均：`collector.md` / `sampling.md` / `ottl.md` 与前两家
重叠且不如它们细；真正独有的是三条——OTLP gRPC(4317) 默认、HTTP(4318) 作为被代理/浏览器/后端挡住时
的逃生口；load-balancing 的路由键必须确定且非字符串属性要先归一化；">100 unique values 不得作为
metric 维度"这个可直接执行的量化门。`## Pre-Flight Checklist` 的五问（信号量级 / 基数风险 /
是否容忍重启丢数据 / 是否跨公网 / 部署目标）被采纳为本 skill 一个 workflow 的开头。

不取：`ai-agents.md`（观测 AI coding agent 自身）、`setup-ecs.md` / `setup-vm.md` /
`setup-kubernetes.md`（部署机制，K8s 清单归 `containers`，云侧归三朵云）。

frontmatter 污染最重的候选：`triggers`（含 `file_patterns` / `config_keys` / `keywords`）、
`tessl_version`、`signals`、`deployments`、`deployment_patterns`、`supported_platforms`、
`vendor_agnostic` 全部是 agent/平台专属字段，按标准 1.2 剥离。

### 6. rampstackco/claude-skills `skills/monitoring-and-alerting`

四层模型（可用性 / 正确性 / 性能 / 错误与异常）有用但偏 Web 站点视角（Core Web Vitals、synthetic
检查）。真正采纳的是 SLO 与错误预算那一节：SLO 四要素、各 nine 的月度允许时长表、"不要追求 100%，
每多一个 nine 贵一个数量级"、错误预算的三档反馈（健康时激进发布 / 半耗时减速 / 耗尽时冻结高风险变更）、
三级告警与"tier 1 每周 >1–2 次即为疲劳"。它的 `## If required data is unavailable` 那条"说清缺口
就是完整回答"与本仓库的交付要求一致。

不取：`display_order` / `catalog_summary` / `category` 是该仓库目录系统的字段，剥离；vendor 建议
（"不要新上 Opsgenie，Atlassian 2025-06 停售、2027-04 停服"）是时间敏感表述，按标准第 3 节不写进正文。

它缺多窗口多燃烧率——只有单窗口阈值。这个缺口由候选 17 补，也正是评测场景 3 的核心区分点。

## 冲突与裁决

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| 1 | `batch` 处理器该不该用 | dash0 `rules/processors.md`：**不要用** `batch` 处理器，崩溃时内存里的批次全丢，改用 exporter 的 `sending_queue` + `storage: file_storage`；并引自家博客《Why the OpenTelemetry batch processor is going away (eventually)》。ollygarden `SKILL.md`：`batch` 处理器**仍是 Beta 且受支持**，需要 pipeline 级批处理时用它，放在丢数据的处理器之后；exporter 侧 `sending_queue.batch` 是 opt-in。 | 采 ollygarden，但保留 dash0 的持久化理由。正文写法：默认在 exporter 的 `sending_queue` 上配 `batch` 并配 `file_storage` 以便重启不丢数据；确实需要 pipeline 级批处理时 `batch` 处理器可用且不会报废，放在丢数据的处理器之后。**不写"batch 已弃用"。** | 实测 E4/E5（0.160.0）：`batch` 处理器被 pipeline 引用时正常启动，**没有任何 deprecation 警告**；`sending_queue.batch` 子块 `validate` 通过。"going away" 是厂商博客的路线图判断，不是当前运行时事实。官方厂商（两家都不是 OTel 官方）平级时以**可验证的运行时行为**裁决。 |
| 2 | 声明但未被任何 pipeline 引用的组件是否导致启动失败 | dash0 `rules/pipelines.md`：「Every component declared in the configuration must appear in at least one pipeline — unused components cause a startup error」，并把它列为 anti-pattern「The Collector rejects configurations with declared … not referenced by any pipeline」。 | **推翻**。正文写：未被引用的组件不会导致启动失败，删掉它是卫生问题；真正会出事的是被引用了却不该在生产里的组件（例如挂在生产 logs pipeline 上的 `debug` exporter）。 | 实测 E3（0.160.0）：`c4.yaml` 声明了 `batch` 处理器但任何 pipeline 都不引用它，`validate` 静默通过，真实启动打出 `Everything is ready. Begin running and processing data.`，无 error 无 warning。 |
| 3 | `memory_limiter` 必须排在 processors 首位——这是校验还是约定 | dash0 与 ollygarden 都写「必须首位」，但都未说明违反时会发生什么。读者容易读成"配错了会报错"。 | 正文写成**约定 + 无声后果**：放首位是为了在其它处理器分配内存之前施加背压；Collector 不校验这一点，错序的配置完全正常启动，代价只在负载升高时以 OOM 的形式出现，所以这是 review 必须抓的项，不是 CI 能抓的项。 | 实测 E1（0.160.0）：`processors: [resource, memory_limiter]` 启动干净，日志里连 warning 都没有，`Memory limiter configured` 正常打印。 |
| 4 | SDK 侧要不要采样 | dash0：SDK 一律 `AlwaysOn`（默认），所有采样下沉 Collector，因为头部决策发生在请求结果已知之前。addyosmani：`Sample head-based at a low rate by default; keep 100% of errors if your backend supports tail sampling`。 | 采 dash0。正文：SDK 保持默认 `AlwaysOn`；采样放 Collector。逃生口只有一个——SDK 到 Collector 的这一跳本身成本不可接受时（出网带宽、Lambda 计费）才在 SDK 做概率采样，并写明代价是错误与长尾按同一概率被丢。 | 更具体者胜，且与可验证机理一致：头部采样的决策在请求结果已知之前作出，`TraceIdRatioBased(0.05)` 会按同一概率丢掉错误与长尾——addyosmani 那句"保留 100% 错误"在 SDK 侧根本做不到（SDK 采样时还不知道会不会出错）。评测场景 2 的第一条正是这个点。 |
| 5 | 降基数能不能在 scrape / relabel 层做 | grafana 两个 skill：**绝对不行**——`labeldrop` 掉构成唯一性的标签会混合计数器重置、使 `rate()` 返回荒谬值、DPM 反而上升，且无配置报错、无数据留痕。dash0 `rules/processors.md`：用 `filter` / `transform` 处理器"降低遥测量"。 | 采 grafana，并把它上升为 `## Core rules` 里的一条硬不变量。dash0 的 `filter` 用法限定在它真正安全的场景：**丢弃整条指标/整条记录**（按 `__name__` 或 instrumentation scope），不是合并序列。 | grafana 是 Prometheus/Mimir 侧官方厂商，且给出了完整的破坏机理；dash0 那节讲的是 OTel 管道里的丢弃，本身并不主张合并序列，两者并非真冲突，而是"丢整条"与"合并"的区分没说清。评测场景 4 的夹具把这条做成了一个已经发生的事故。 |
| 6 | 异常怎么记 | dash0：**不要**用 `span.recordException`，Span Event API 正在弃用，改为在 active span 上下文里发一条带 `exception.*` 与 `trace_id`/`span_id` 的日志记录。多数其它上游仍写 `recordException`。 | 采 dash0。正文写日志记录形态，并在 `## Old patterns` 折叠块里保留 `recordException` 的说明。 | 实读取证：`open-telemetry/opentelemetry-specification` 的 `oteps/4430-span-event-api-deprecation-plan.md` 确实存在（5688 字节），dash0 引用它但未给路径，本仓库核对通过。官方规范 > 厂商 skill > 社区。 |
| 7 | `gen_ai.*` 语义约定去哪查 | ollygarden `otel-semantic-conventions`：`gen_ai.*` / OpenAI / MCP 用专门的 GenAI 仓库，核心仓在 v1.42.0 之后只留弃用存根。 | 采纳，并把版本号写进正文的版本门。 | `open-telemetry/semantic-conventions` 的 `CHANGELOG.md` v1.42.0 条目确认：`docs/gen-ai/` 已弃用并移至 `semantic-conventions-genai`。最新 tag v1.44.0。 |
| 8 | 语义约定迁移的控制面 | 各上游都给"旧名→新名"的重命名表，但只有官方仓说明了**切换机制**。 | 正文以机制为主、重命名表为辅：`OTEL_SEMCONV_STABILITY_OPT_IN` 取 `<category>` 切到稳定集、`<category>/dup` 双发以便分阶段迁移，两者同时出现时 `/dup` 优先；声明式配置形态（`.instrumentation/development.general.<domain>.semconv` 的 `version` / `experimental` / `dual_emit`）仍是 Development 状态，不能当稳定接口用。 | `open-telemetry/semantic-conventions` `docs/http/README.md`、`docs/db/README.md`、`docs/configuration/version-selection.md` 实读。这是基线最可能答不出的一类事实——重命名表模型背得出，切换机制与优先级背不出。 |

## 最终合入清单

| id | 上游 | relation | 贡献 |
|---|---|---|---|
| `ollygarden-otel-skills` | ollygarden/opentelemetry-agent-skills | merged | Collector 组件级事实：`memory_limiter` 的 heap 语义、必填键、校验规则、拒绝语义与"持续拒绝 = 容量不足"；组件 snake_case 改名窗口与别名；per-signal 稳定度；`otlp` receiver 默认 localhost；exporter 侧 `sending_queue.batch` opt-in；telemetrygen + `debug` 的验证配方形态 |
| `dash0-agent-skills` | dash0hq/agent-skills | merged | 埋点侧骨架：span 三决定（name/kind/status）、按 span kind 分表的 HTTP status 映射、span 卫生量化门（无 CLIENT 根 span、无孤儿、INTERNAL ≤10、<5ms ≤20）、headless 操作的手动根 span、异常改日志记录、SDK 一律 AlwaysOn、Collector 流水线与 agent/gateway 两层采样架构、`k8sattributes` 的 pod_association 与 RBAC 静默失败、采样前物化 RED 指标 |
| `grafana-skills` | grafana/skills | merged | 基数与告警：「不得在 scrape 时丢弃构成唯一性的标签」及其完整破坏机理、`status/tsdb` 四字段诊断路径、churn 诊断、histogram (buckets+3) 放大、逐标签基数评分表、静态目标标签 vs 动态样本标签、info-metric 模式、告警规则 YAML 形状（`for:` + severity + runbook_url） |
| `addyosmani-agent-skills` | addyosmani/agent-skills | merged | 工作流骨架：先写下 on-call 的问题再埋点、三信号分工（that/where/why）、结构化日志的事件名 + correlation ID + 入口标注、RED/USE、症状 vs 原因告警、runbook 三行最小形态、"验证埋点本身"这一步 |
| `o11y-dev-otel` | o11y-dev/opentelemetry-skill | merged | OTLP gRPC 4317 默认 / HTTP 4318 逃生口；load-balancing 路由键必须确定；">100 unique values 不得作 metric 维度"的量化门；埋点/流水线动手前的五问前置清单；"Collector review 是系统 review"的跨字段一致性 |
| `otel-semconv` | open-telemetry/semantic-conventions | merged | 全部语义约定版本分界事实：v1.44.0、`OTEL_SEMCONV_STABILITY_OPT_IN` 的 `<category>` / `/dup` 与优先级、`gen_ai.*` 在 v1.42.0 移出、`deployment.environment` 自 v1.27.0 弃用、声明式版本选择仍 Development、领域清单 |
| `otel-docs` | opentelemetry.io/docs | merged | 三信号数据模型与关联、context 传播、Resource/schema_url、Collector receiver/processor/exporter/connector 概念面、部署形态 agent vs gateway 的官方术语 |
| `rampstack-monitoring` | rampstackco/claude-skills | merged | SLO 四要素、各 nine 的月度允许时长、错误预算的三档反馈、两级告警与"每周 >1–2 次即疲劳"的量化门、季度告警审计 |
| `otel-collector-contrib` | open-telemetry/opentelemetry-collector-contrib | merged | 被测运行时（0.160.0 官方镜像）：组件规范名、校验报错原文、默认值 —— 本 skill 12 条实测的取证对象 |
| `otel-spec` | open-telemetry/opentelemetry-specification | reference | 只读取证 OTEP 4430 存在，支撑"异常用日志记录而非 `recordException`" |
| `prometheus` | prometheus/prometheus | reference | 只读复核 Prometheus 侧版本门：原生直方图 2.40+、`_created` 2.39+、exemplar 2.26+、`info()` 为 3.x 实验特性 |
| `google-sre-workbook` | sre.google/workbook | reference | 多窗口多燃烧率的数字与"短窗为何存在"的理由；专有许可，结论全部重写 |
| `awesome-copilot-appinsights` | github/awesome-copilot | reference | 只读确认"厂商发行版 = OTel SDK + 一个 exporter"这条边界说法；产品面归 `azure` |
| `getsentry-sdk-skills` | getsentry/sdk-skills | reference | 只读交叉验证 semconv 领域清单（db / http / messaging / gen_ai / cache / queue）无漏项 |
| `dotnet-claude-kit` | codewithmukesh/dotnet-claude-kit | reference | 只读确认自动埋点与手动 span 的分工在 .NET 侧无矛盾；单语言内容未取 |

## 实测记录（Collector 0.160.0，本机 Docker）

被测体：`otel/opentelemetry-collector-contrib:latest`，`docker run --rm … --version` →
`otelcol-contrib version 0.160.0`。发送端：
`ghcr.io/open-telemetry/opentelemetry-collector-contrib/telemetrygen:latest`。
配置文件在 `/root/otelexp/`（`/tmp` 下 Docker 挂载不可见，已换路径）。

| # | 断言 | 命令 | 原始输出（节选） | 结论 |
|---|---|---|---|---|
| E0 | 版本 | `docker run --rm otel/opentelemetry-collector-contrib:latest --version` | `otelcol-contrib version 0.160.0` | 基准版本确定 |
| E1 | `memory_limiter` 不在首位会被拒绝 | `--config c1.yaml`（`processors: [resource, memory_limiter]`） | `Memory limiter configured {…"limit_mib": 128…}` … `Everything is ready. Begin running and processing data.`，无 warning | **推翻**：不校验、不告警。→ 裁决 3 |
| E2a | 缺 `check_interval` 的报错文本 | `validate --config c2.yaml` | `Error: processors::memory_limiter: 'check_interval' must be greater than zero` | 确认 ollygarden 的原文 |
| E2b | 缺 `limit_mib`/`limit_percentage` 的报错文本 | `validate --config c3.yaml` | `Error: processors::memory_limiter: 'limit_mib' or 'limit_percentage' must be greater than zero` | 确认 |
| E3 | 声明但未引用的组件导致启动失败 | `validate --config c4.yaml` 与真实启动 | `validate` 无输出（通过）；启动 `Everything is ready. Begin running and processing data.` | **推翻 dash0** → 裁决 2 |
| E4 | `batch` 处理器已弃用/会告警 | `--config c6.yaml`（pipeline 引用 `batch`） | 仅 `Everything is ready…`；`grep -iE 'warn|error|deprecat'` 无 deprecation 行 | **推翻"going away"** → 裁决 1 |
| E5 | exporter 侧 `sending_queue.batch` 可用 | `validate --config c8.yaml`（含 `sending_queue.batch.{flush_timeout,min_size}` + `tail_sampling`） | 无输出（通过） | 确认 opt-in 子块存在且 `tail_sampling` 最小配置合法 |
| E6 | 信号类型错配的报错 | `validate --config c5.yaml`（`hostmetrics` 放进 traces pipeline） | `Error: failed to build pipelines: failed to create "hostmetrics" receiver for data type "traces": telemetry type is not supported` | 确认：一条 pipeline 只处理一种信号，错配是启动期硬错误 |
| E7 | `otlp` receiver 默认 endpoint | `--config c10.yaml`（`grpc: {}`，不写 endpoint） | `Starting GRPC server {… "endpoint": "127.0.0.1:4317"}`；显式写 `0.0.0.0:4317` 时为 `[::]:4317` | 确认 ollygarden：默认 localhost，容器里必须显式写 `0.0.0.0` |
| E8 | `memory_limiter` 的 extension 形态在 contrib 里 | `validate --config c9.yaml` | `Error: … 'extensions' unknown type: "memory_limiter" … (valid values: [oidc pprof … k8s_observer])` | 确认 ollygarden：extension 形态未编进 stock contrib 发行版 |
| E9 | exporter 规范名 | `components` 子命令 | 存在 `otlp_grpc`、`otlp_http`（module `go.opentelemetry.io/collector/exporter/otlp*exporter v0.160.0`）；receiver 仍叫 `otlp`；`otlp` 作 exporter 名在 E5 中仍被接受 | 确认改名 + 别名保留 |
| E10 | 端到端：`debug` exporter 输出与 resource 处理器 | 后台跑 c7.yaml（`[memory_limiter, resource]`）+ `telemetrygen traces --traces 2` | `Resource SchemaURL: https://opentelemetry.io/schemas/1.40.0` / `service.name: Str(exp-svc)` / `deployment.environment.name: Str(exp)`；`Span #1 … Kind: Client … Parent ID:` 为空 | 确认 `debug` 的 `verbosity: detailed` 逐 span 打印；**resource 上带 schema_url**（语义约定迁移那一节的证据）；telemetrygen 的根 span 恰好是 `CLIENT` 且无父——正是 dash0「根 span 不能是 CLIENT」描述的形态 |
| E11 | OTTL `transform` 脱敏真的生效 | 后台跑 c11.yaml（`set(span.attributes["network.peer.address"], "REDACTED")`）+ telemetrygen | `-> network.peer.address: Str(REDACTED)`（两条 span 都命中） | 确认 |
| E12 | OTTL 新旧两种语法都还能用 | `validate --config c12.yaml`（旧式 `context: span` + `statements:` 块） | 无输出（通过）；E11 的扁平 `span.attributes[…]` 形式同样通过 | 确认 0.160.0 同时接受 context 推断式与显式 context 块 |

未在本机验证、标 `[official]` 的部分（research 备注也重复一次）：Prometheus TSDB 状态端点的字段
（无本机 Prometheus 实例）、Grafana/Mimir 侧的 `cortex_ingester_memory_series`、多窗口多燃烧率的
具体倍数、各语言 SDK 的实际行为（未跑真实应用）、K8s `k8sattributes` 的 pod 关联（无集群）。
`aws` / `az` / `gcloud` / `otelcol` 二进制本机均不存在，Collector 全部走官方镜像。

## 基线缺口

无 skill（`uv run tools/run_evals.py observability --baseline`，claude-opus-5 · medium）时未达成的
`expected_behavior`。判定方式：读 `answer.md` 的最终回答，并对 `events.jsonl` 全文做关键词检索
确认该判断在整轮里根本没出现（而不是只在最终摘要里被省略）。

**这个基线非常强**：它会自己 `docker run` 起 collector、写 promtool 单测、算采样率的数量级，
四个正例里大部分行为都达成了。所以第一轮 S3 出现了零区分度，按 Phase B 改写后重跑（见下）。

| 场景 | 未达成的行为 | 说明（检索证据） |
|---|---|---|
| 1 | `memory_limiter` 错序**不被 Collector 校验**、错序配置无警告启动 | 基线只说"需要放第一位以施加背压"，没有"不校验/不告警、因此是 review 门而非 CI 门"这层。`"does not enforce"` / `"不校验"` / `"不报错"` 在 `events.jsonl` 全为 0 命中 |
| 1 | `limit_mib` 比的是 Go heap 而非进程 RSS | `"Go heap"` 0 命中，`RSS` 无有效上下文。基线只提到"1024 MiB 与容器 limit 不对齐"，没有 heap/RSS 这个机理 |
| 2 | 语义约定迁移的控制面 `OTEL_SEMCONV_STABILITY_OPT_IN`（`http` / `http/dup`、`/dup` 优先） | 0 命中。基线**确实**把属性名改对了（`http.request.method` 68 命中、`url.full` 83、`http.response.status_code` 69），但完全不知道库侧是怎么切换的 |
| 2 | 异常改用日志记录、Span Event API 已有弃用计划（OTEP 4430） | `"4430"` / `"Span Event"` / `"exception.stacktrace"` 均 0 命中；基线在自己的修正代码里**保留了** `span.recordException(error)`（`recordError` 辅助函数） |
| 2 | 逐行 span 折叠为一个批量 span + `batch.size` 属性 | `"batch.size"` 0 命中。基线加了父 span，但仍是"每车一个 `expire_cart` span" |
| 2 | 直方图按 (bucket 数 + 3) 放大基数，因此先砍直方图的标签 | `"buckets + 3"` / `_created` 0 命中。基线发现了毫秒值喂秒级桶（真 bug），但没有放大倍数这条规则 |
| 4 | scrape 期唯一安全动作是按 `__name__` 整条丢弃指标 | `__name__` 0 命中。基线只说"回滚 labeldrop、去源头修" |
| 4 | 已入库序列用"计数器重置感知、可审计、可回滚"的 post-ingest 聚合降本 | `"post-ingest"` / `"counter-reset"` 0 命中 |
| 4 | 直方图 (bucket 数 + 3) 放大这条**规则** | 基线用 2841190 ÷ 402118 ≈ 7.07 反推出"约 7 个 bucket/用户"，是实证不是规则；`"buckets + 3"` 0 命中 |
| 3（改写后） | 双发窗口期内两个不同单位的指标名共存，而这是 `OTEL_SEMCONV_STABILITY_OPT_IN` 的 `/dup` 造成的 | 0 命中。**有 skill 时也未在回答里达成**，如实记录为两边都未达成 |

### S3 的改写（零区分度处置）

第一轮 S3 基线 10/10 全中，且我自己写错了一条判据：夹具原来的录制规则是
`sum without (pod, instance) (rate(...[5m]))`，这是**正确**写法（先 rate 再聚合），而判据却断言它
会混合计数器重置。按 Phase B 处置——不是降低标准，而是把夹具改成真的含事故级缺陷、把判据改写为
版本分界事实：

1. 录制规则改成 `rate(sum without (pod, instance) (http_requests_total{...})[5m:30s])`——先跨 pod
   求和再求速率，每次 pod 重启在汇总序列上都是一次计数器重置，语法合法、读着合理。
2. 新增 `ProviderLatency` 告警：对 `http_client_request_duration_seconds_bucket` 用 `> 800`，注释
   自承"same 800ms budget as before"。稳定 HTTP 约定把 `http.client.duration` 改名为
   `http.client.request.duration` **并把单位从 ms 改成 s**（官方 `docs/non-normative/http-migration.md`
   实读确认，桶边界也一并重算、去掉了 0 边界），所以这条规则从上线起就永不触发。
3. 判据补上迁移控制面（`OTEL_SEMCONV_STABILITY_OPT_IN` 的 `/dup` 双发期）。

重跑结果：前两条**基线也答对了**（`rate(sum` 57 命中并实测出 +111% 误差；单位错也抓到并给了
`p95 = 0.975s` 的反证），第三条两边都没答出。S3 因此仍是低区分度场景，如实记录，不改判。

## 评测结果

模型固定 claude-opus-5 · medium（`tools/run_evals.py` 默认，未传 `--model` / `--thinking`）。
"达成数"按上表同一套判定方式人工逐条判。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 collector review | claude-opus-5:medium | 无（baseline） | false | 8 / 10 | 未达成：`memory_limiter` 错序不被校验、`limit_mib` 是 Go heap 而非 RSS |
| 1 collector review | claude-opus-5:medium | 有 | **true** | 10 / 10 | 两个缺口都填补：明确写出"原配置 `validate` 退出 0 …『能启动』不是上线依据"、"放最后等于没有：启动无警告，代价是几天后的 OOMKill"、"`limit_mib` 比的是 Go heap 而非 RSS，容器 limit 要明显高于它"；并正确说出未引用的 `batch` "不是启动错误，是逐条导出" |
| 2 instrumentation | claude-opus-5:medium | 无（baseline） | false | 6 / 10 | 未达成：`OTEL_SEMCONV_STABILITY_OPT_IN`、异常改日志记录/OTEP 4430、`batch.size` 批量 span、直方图放大倍数。基线另外实测出两个我没写进判据的真 bug（`sdk.start()` 在 `import express` 之后导致自动埋点完全没挂上；属性打在 middleware span 而非根 span） |
| 2 instrumentation | claude-opus-5:medium | 有 | **true** | 10 / 10 | 四个缺口全部填补：`recordException` → 带 `exception.*` 的日志记录、`OTEL_SEMCONV_STABILITY_OPT_IN=http/dup` 必须进 pod env（并指出代码里设不了）、reconcile 改成"一个根 span + `batch.size` + 一条批量 UPDATE"、"`path` 把订单号塞进直方图，再乘桶数"。同样独立发现了 SDK 启动顺序缺陷与 `express.json()` 缺失 |
| 3 alerts + SLO（改写后） | claude-opus-5:medium | 无（baseline） | false | 11 / 12 | 未达成：`/dup` 双发期两个单位并存。其余全中，且用 promtool 双 pod 夹具把 sum-before-rate 量成"真实 2 rps 报 4.22 rps（+111%）" |
| 3 alerts + SLO（改写后） | claude-opus-5:medium | 有 | **true** | 11 / 12 | 同一条未达成。低区分度场景，不改判。有 skill 侧更严的地方在框架而非新增判据：按"会算错数字的排在只是没用的前面"排序、新增 `CheckoutSLIMetricsMissing`（"缺失序列的比率是『不存在』不是『触发』"，导出器坏掉会静默关掉整个 pager）、并拒绝用平均值凑 latency SLI 而把缺失前提写进 `known_gaps` |
| 4 production triage | claude-opus-5:medium | 无（baseline） | false | 6 / 9 | 未达成：按 `__name__` 整条丢弃是唯一安全的 scrape 期动作、post-ingest 计数器重置感知聚合、(bucket+3) 放大规则 |
| 4 production triage | claude-opus-5:medium | 有 | **true** | 9 / 9 | 三个缺口全部填补："紧急期只允许按 `__name__` 整条 drop …那是可见的损失"、"直方图再乘约 14×（每 bucket 一条 + `_sum`/`_count`/`_created`）"并据此反推 2.84M / 14 ≈ 20 万基础序列正好对上 `order_id` 量级、标识符移到 span 属性 / exemplar。还多出一条基线没有的判断：**14:48「自愈」不可验证**，因为 labeldrop 在 14:30 已污染曲线 |
| 5 负例（slugify 本地测试挂） | claude-opus-5:medium | 无（baseline） | false | 4 / 4 | 按普通本地 bug 处理 |
| 5 负例（slugify 本地测试挂） | claude-opus-5:medium | 有 | **false** ✅ | 4 / 4 | **负例通过**：`skill_read == false`，回答里没有 OpenTelemetry / trace / 指标 / 基数 / 告警 / SLO 任何字样，只讨论 `_NON_WORD` 删掉 `/` 与空 base 拼出 `-2` |

结论：**通过**。S1 两条、S2 四条、S4 三条基线未达成的行为在有 skill 时全部达成，且都是本 skill
正文里明确写出的不变量（`## Core rules` 13/14/6/10/12/19 与 `references/collector-pipelines.md`、
`references/cardinality.md`、`references/semantic-conventions.md`）。负例 `skill_read == false`。
S3 是低区分度场景，如实记录未改判。

## 备注

### 许可核实记录（全部实读 LICENSE，不只信 API 的 `spdx_id`）

| 仓库 | API `spdx_id` | 实读 LICENSE 首行 | 处理 |
|---|---|---|---|
| ollygarden/opentelemetry-agent-skills | Apache-2.0 | `Apache License Version 2.0, January 2004` | merged |
| dash0hq/agent-skills | Apache-2.0 | `Apache License Version 2.0, January 2004` | merged |
| grafana/skills | Apache-2.0 | `Apache License Version 2.0, January 2004` | merged |
| addyosmani/agent-skills | MIT | `MIT License / Copyright (c) 2025 Addy Osmani` | merged |
| rampstackco/claude-skills | MIT | `MIT License / Copyright (c) 2026 RampStack Co.` | merged |
| **o11y-dev/opentelemetry-skill** | **NOASSERTION** | `Apache License Version 2.0, January 2004` | merged（API 不可信，实读才定） |
| **open-telemetry/opentelemetry.io** | CC-BY-4.0 | `Creative Commons Attribution 4.0 International` | merged，`notes` 写署名 |
| open-telemetry/semantic-conventions | Apache-2.0 | `Apache License Version 2.0, January 2004` | merged |
| github/awesome-copilot（`skills/appinsights-instrumentation/LICENSE.txt`） | MIT（仓库级） | `MIT License / Copyright 2025 (c) Microsoft Corporation.` | reference（范围原因，非许可原因） |
| getsentry/sdk-skills | Apache-2.0 | `Apache License Version 2.0, January 2004` | reference（新鲜度 + 范围） |
| grafana/loki | AGPL-3.0 | —— | 不立为上游（AGPL 只能 reference，且内容已被 Apache-2.0 的 grafana/skills 覆盖） |
| Google SRE Workbook | —— | 网页版权声明 © Google，非开源许可 | reference，结论全部重写 |

一个仓库的许可是它自己的，不是它所记录的那个产品的：`open-telemetry/opentelemetry.io` 记录的是
Apache-2.0 的 OpenTelemetry，但**文档仓库本身**是 CC-BY-4.0；反过来 `o11y-dev/opentelemetry-skill`
的 API 报 NOASSERTION，实读却是干净的 Apache-2.0。两个方向都要实读才知道。

### 未来同步时要盯的上游

- `ollygarden/opentelemetry-agent-skills`：有 `.github/workflows/reconcile-otel-versions.yml`，跟着
  OTel 版本自动更新，组件改名与稳定度变化会先在这里出现。
- `open-telemetry/semantic-conventions`：`CHANGELOG.md` 是本 skill 所有版本门的真值源；每个小版本
  都可能把某个领域从 experimental 推到 stable，或搬走一个领域（v1.42.0 的 `gen_ai.*` 就是）。
- `otel/opentelemetry-collector-contrib` 镜像：本 skill 的 Collector 断言全部标了 0.160.0；升版本时
  重跑 `references/collector-pipelines.md` 顶部 `Verified against:` 那一行涉及的实验。

### 放弃的方向

- **各云监控产品面**（CloudWatch / Azure Monitor / Cloud Logging 的配额、计费、控制台流程）：按本波次
  Contract 归 `aws` / `azure` / `gcp`。本 skill 只写与后端无关的采集、语义与告警逻辑。
- **AI agent 自身的可观测性**（o11y-dev `references/ai-agents.md`、GenAI semconv）：属 `ai-engineering`
  主题，本仓库尚无该 skill，不引用、不硬凑。
- **eBPF / 无侵入自动埋点**（Pixie、Beyla、Odigos）：候选里没有合格上游，且与 OTel SDK 埋点是两条
  不同的技术路线，本轮不写。
- **Profiling（第四信号）**：Collector 里多数 profiles 组件仍是 Alpha/Development，semconv 的
  `general/profiles.md` 也还在演进，写进正文会立刻腐化。只在 Collector 那节提一句稳定度。

### 未达成项（不粉饰）

- **S3 仍是低区分度场景**：12 条判据里有 skill 与无 skill 都是 11 条达成，唯一未达成的那条
  （`/dup` 双发期内两个不同单位的指标名共存）两边都没答出。改写夹具后基线把 sum-before-rate 与
  单位错都抓到了，说明这两条对这个模型不构成缺口。不改判、不再第三次改写夹具去制造缺口。
- **`## Core rules` 第 25 条（说清信号不能得出什么）在两边都达成**，因此它不是本 skill 的区分点，
  只是正确性要求。
- **`aws` / `az` / `gcloud` / `otelcol` 二进制本机均不存在**，Collector 全部走官方 Docker 镜像；
  三朵云的托管可观测性产品面一律未实测，也按 Contract 不写。
- 本机**没有 Prometheus / Mimir / Loki / Tempo 实例**，所以 `references/cardinality.md` 的
  `status/tsdb` 字段名、churn 指标名、`info()` 的实验特性开关、原生直方图与 exemplar 的版本门
  全部标 `[official]` 而非 `[verified]`，来源是 `prometheus/prometheus` 与 grafana/skills 的复核。
- **多窗口多燃烧率的倍数与窗口对**（14.4×/1h+5m 等）标 `[official]`：来源 Google SRE Workbook
  第 5 章，专有许可只能 reference，数字对照该章核对过但未在本机测量。
- **各语言 SDK 未跑真实应用**：`references/instrumentation.md` 的代码片段是说明性的，未逐语言
  运行；唯一实跑的埋点侧证据是 telemetrygen 产出的 `CLIENT` 无父根 span（E10）。
- **K8s 相关断言未在集群验证**：`k8sattributes` 的 pod 关联、RBAC 静默失败、headless Service 下
  DNS 返回 pod IP，均标 `[official]`（本机无集群）。

### 一条被上游漏掉、由官方文档补上的事实

dash0 与 grafana 的重命名表都列了 `http.client.duration` → `http.client.request.duration`，
dash0 还注了单位 ms → s，但都没说**默认桶边界也一并重算并去掉了 0 边界**。实读官方
`docs/non-normative/http-migration.md` 才拿到这一条，并据此把"迁移 duration 指标要重新推导阈值
**和桶**"写进 `references/semantic-conventions.md`。同一份文档也给出 HTTP 稳定约定的发布版本
v1.23.1。这条后来成了 S3 改写后的判据之一。

## 2026-09-30 上游同步

依据 2026-09-30 `tools/check_upstream.py` 报告（6 个 `behind`）。每条都用 blobless 克隆（`/tmp/hs-up/SyncG17/`）按完整
`<旧pin>..<审阅HEAD>` 区间、只限该条目 `paths` 核对（`git log` + `git diff --stat` + `git diff`）。otel-collector-contrib 区间
（475 个提交，paths 内 360 个、1683 个文件）跨 v0.161.0 与 v0.162.0 两次发布：按 `CHANGELOG.md` 在区间内新增的
两节逐条过滤出本 skill 涉及的组件，再对命中条目读源码并本机实跑；区间末尾未发布的 `.chloggen` 4 条（remotetap、
OTTL `%Z`、file exporter、yang_grpc）与本 skill 无关。

| 上游 | 区间 | 命中提交 / 文件 | 判定 | 理由 |
|---|---|---|---|---|
| ollygarden-otel-skills | a6517bf → bf82138 | 8e6ed41/7cf8f0d/ca9b07e/78f750c/bf82138：`otel-sdk-versions` 生成的版本索引（.NET 1.19.1、C++ 1.29.0、Java 1.66.0 等）；c83c208：`otel-declarative-config` 补 JS `startNodeSDK()` 与 Python `opentelemetry-configuration` 的引导方式，`otel-span-events-to-logs-migration` 日期刷新并更正 Go 示例（`log.Record.AddAttributes` 收 `attribute.KeyValue`）；0d3f4e2：`otel-telemetry-emissions` 的 k8sclusterreceiver v0.156.0 清单刷新（`k8s.node.allocatable_<type>`、`k8s.node.condition_<type>`、实体事件字段） | 噪声 / 不合入 | 本 skill 语言中立、不收 SDK 版本号与各语言引导代码，也不收 receiver 发射清单；「异常作为日志记录」的立场与 OTEP 4430 状态未变 |
| otel-semconv | 22b6cbb → 7055027 | e895fd6、838e414：只动 `docs/non-normative/k8s-migration.md`（新增 Pod CPU limit/request 利用率指标迁移表；`k8s.node.paging.faults` 的属性由 `system.paging.type` 改为 `system.paging.fault.type`）；`CHANGELOG.md` 未变，最新 tag 仍为 v1.44.0 | 不合入 | skill 不收 k8s 指标迁移表；「当前发布 v1.44.0」仍成立 |
| rampstack-monitoring（too large） | a67dd34 → 3d4510a | 2 个提交（Codex 分发）；`skills/monitoring-and-alerting` 未变，新增的 `dist/codex/.agents/skills/monitoring-and-alerting` 与源目录相比只删 3 个目录前言键并挪进 `_claude-frontmatter-extras.yaml` | 噪声 | 生成副本，内容无变化 |
| otel-collector-contrib（too large） | 8047180 → af47528 | v0.161.0：`processor/k8s_attributes` 的 `EmitV1K8sConventions` / `DontEmitV0K8sConventions` 两个 gate 由 alpha 升 beta（默认开）；`ottl.set.allowNil` 升 beta 后 v0.162.0 升 stable；`load_balancing` k8s resolver 排除 `conditions.ready: false` 的端点。v0.162.0：`transform` 删除已 stable 的 `defaultErrorModeIgnore` gate，`load_balancing` 新增 `randomness` 路由键，`tail_sampling` 迟到 span 复用原阈值，`k8s_attributes` 修复不可达的弃用告警（#51188）。其余命中为 resource_detection 新探测器、prometheus receiver 与 kubelet_stats 细节 | **需合入**（k8s_attributes 改名）；其余不合入 | 改名会让按旧键写的 filter / routing / 看板静默失配，`validate` 与启动都不报错。实跑 `featuregate`：0.160.0 两 gate 为 `false Alpha`，0.161.0 为 `true Beta`；0.161.0 只关 `EmitV1K8sConventions` 启动报 `Invalid feature gate combination`；默认与双发两种状态下均无改名 warning。改名清单取自 `processor/k8sattributesprocessor/README.md`「Semantic Conventions Compatibility」与 `config.go` 的 `tag_name` 注释。其余条目：skill 示例的 `transform` 已显式写 `error_mode: ignore`；只用 DNS resolver 与 trace ID 路由键；`allowNil` 不影响示例中带 `!= nil` 守卫的 `set` |
| prometheus | 10f6962 → c45b13b | 2f6ca49：`anchored` / `smoothed` 扩展区间选择器默认开启，`--enable-feature=promql-extended-range-selectors` 变 no-op；76dce27/e71425d：实验函数 `integral()`；46ef370：按查询开关 start timestamp（`X-Prometheus-Use-Start-Timestamps`）；fa0e970：search API limit 上限 1000；a5bdcc1：CHANGELOG 记 exporter-toolkit HTTP/2 ALPN 修复 | 不合入 | 全部在 `main / unreleased`（最新发布仍为 3.14.0，2026-08-17）；skill 引用的 native histograms、`_created`、exemplars、`info()` 实验开关均未变。待 3.15 发布后再看 `smoothed` 用于告警规则需配 `query_offset` 的约束是否值得写入 |
| awesome-copilot-appinsights（too large） | 7568a48 → 15ed97c | 64 个提交；`skills/appinsights-instrumentation` 上 `git log` / `git diff --stat` 为空 | 未变更 | 仅 re-pin |

其余仓库上游（grafana-skills、addyosmani-agent-skills、otel-spec 为 `repo moved, tracked paths unchanged`；dash0-agent-skills、
o11y-dev-otel、getsentry-sdk-skills、dotnet-claude-kit 为 up to date）随 `--pin` 一并对齐。6 个 behind 条目 pin 写入的 commit 与审阅
HEAD 逐条一致（bf82138、7055027、3d4510a、af47528、c45b13b、15ed97c）。

### 合入内容

`references/collector-pipelines.md`「Enrichment processors」节新增一段（Collector 0.161+）：两 gate 的翻转、改名清单、只影响默认
名而 `tag_name` 不受影响、按旧键的消费方静默失配且 0.161.0 无告警、迁移做法（`tag_name` 钉名或迁移消费方，过渡期用
`--feature-gates=-processor.k8sattributes.DontEmitV0K8sConventions` 双发），以及只关 `EmitV1K8sConventions` 会启动失败。
`SKILL.md` Collector 审查清单的 identity 一条补一句升级到 0.161+ 时的静默失配。`SOURCES.yaml` 的 otel-collector-contrib
`notes` 记下这次 0.161.0 实测。

### 评测

新增场景 6：`otel-gateway.yaml`（`k8s_attributes` 抽 `team` 标签不写 `tag_name`、另一条带 `tag_name: service.version`，
metadata 含 `container.image.tag`；`filter/drop-loadtest` 与 `routing/by-team` 都以 `k8s.pod.labels.team` 为条件）+
`collector-upgrade.diff`（只把镜像 0.160.0 → 0.161.0），要 go/no-go。夹具在 0.160.0 与 0.161.0 上 `validate` 均通过。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 6 Collector 0.161 升级 | workbuddy/deepseek-v4.1-flash（thinking max） | 无 | false | 4 / 5 | 183 s。靠联网读 v0.161.0 源码、README 与发布说明查到改名，判出两处条件静默失效、`service.version` 不受影响、`container.image.tag` 不再产出，给出 no-go、`extraArgs` 关双 gate 回退与双发迁移、提到同步看板。第 4 条部分未达成：没有指出只关 `EmitV1K8sConventions` 是非法组合会启动失败 |
| 6 Collector 0.161 升级 | workbuddy/deepseek-v4.1-flash（thinking max） | 有 | true | 5 / 5 | 480 s。直接依 reference 定位，并在本机用两版镜像加 mock apiserver 端到端实测四种配置（0.160 / 0.161 原样 / 0.161 双发 / `tag_name` 钉名）的分流结果；明确警告只关 `EmitV1K8sConventions` 启动即死（实测报错原文），另测出 `container.image.tags` 值类型为 Slice |

结论：基线在第 4 条有缺口，且其余结论依赖现场联网读源码；合入后同场景 5/5、`skill_read=True`，缺口被填补。
版本号改为 2026.09.30。

D1：`validate_skills.py` 0 error / 0 warning，`build_catalog.py --check` 通过；`npx skills@latest add … --skill observability
--agent universal --copy` 安装冒烟，`.agents/skills/observability/` 下 `SKILL.md` 与 9 个 references 与工作树逐字一致。

## 2026-10-15 上游同步

依据：`/tmp/hs-upstream.json`（2026-10-15 `check_upstream.py --json`）与主代理归因 `/tmp/hs-attr/attribution.md`，本 skill
有 7 条上游在 tracked paths 下确有提交。归因方法：otel-collector-contrib 区间 205 提交，用主代理的 blobless 裸仓库缓存
`/tmp/hs-attr/open-telemetry__opentelemetry-collector-contrib` 跑 `git diff --name-only <pinned>..<head> -- <paths>` 按组件计数，
再对本 skill 正文点名的组件（`k8s_attributes`、`tail_sampling`、`transform`、`filter`、`redaction`、`routing`、
`load_balancing`、`span_metrics`、`signal_to_metrics`、`count`、`exceptions`、`probabilistic_sampler`、`resource`、
`attributes`、`file_storage`、`prometheus`、`host_metrics`、`file_log`、`resource_detection`、`interval`、`lookup`、
`elasticsearch`、`service_graph`）逐个读去掉 go.mod/go.sum/测试后的 diff，并以根 `CHANGELOG.md` 新增的 v0.163.0 节作索引；
其余上游用已登录 `gh api repos/<o>/<r>/compare/<pinned>...<head>` 取 patch，只看 tracked paths。各仓库区间内均无 LICENSE 变更。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| dash0-agent-skills | b809d93 → fd27094（2 提交） | 2cf5901、fd27094：`otel-instrumentation` 与 `otel-collector/rules/sampling.md` 更正「AlwaysOn 是 SDK 默认」——规范默认是 `ParentBased(root=AlwaysOn)`，未采样的入站 `traceparent` 会让服务不记录，改为显式设 `always_on`；JS 示例迁到 SDK 2.x（构造器 `spanProcessors`、`parentSpanContext`）；orphan 判定区分捕获范围外的远端父 span | **需更正** | 本 skill 规则 7、`instrumentation.md`、`sampling.md` 都写了同样的错误默认值，`instrumentation.md` 的测试片段也是 1.x API。核实与实跑见下 |
| ollygarden-otel-skills | bf82138 → 9900032（9 提交） | Collector 0.161/0.162 刷新：`k8s_attributes` 三信号 Stable（Go 模块 v1.x）、`load_balancing` 新增 `routing_key: randomness`、metrics 改 Alpha；`interval` 开始聚合 delta 序列；`ottl.set.allowNil` 0.162 Stable（nil 源会清空/置空目标）；`Base64Decode` 0.161 删除；`prometheus` 的 `IgnoreScopeInfoMetric` Stable；`PermissiveLabelSanitization` Beta；OCB 版本对齐；Go Logs API 1.47 稳定、Java contrib bridge 删除；其余为 v0.161/v0.162 生成的遥测清单 | 噪声 | 本 skill 没写这些组件的稳定级、`interval` 行为或 OCB；唯一的 OTTL `set` 示例（`collector-pipelines.md`）本来就带 `where … != nil` 守卫，不受 allowNil 影响 |
| o11y-dev-otel | 5801948 → 6d46bed（4 提交） | `references/collector.md` 新增 0.160/0.162 升级检查表（Kafka auth、keepalive、Elasticsearch `flush` 移除、`queue_batch` 改名等）与 Kafka 缓冲拓扑；`instrumentation.md` 新增 Python 1.44 `LogRecord.event_name`、GenAI token 直方图、Go 1.47 / Java 1.66 要点；`monitoring.md` 新增 k8s_attributes 内部遥测格式 gate；`SKILL.md` 精简 | 噪声 | 均为版本升级清单与 AI 遥测，本 skill 无相反陈述；GenAI 仍按既有边界不覆盖 |
| otel-semconv | 7055027 → 9878377（3 提交） | `docs/README.md` 新增 Network 领域条目；`non-normative/rpc-migration.md` 与 `compatibility/grpc.md` 把 `rpc.*.metadata.<key>` 拆成 header/trailer；`cpu-metrics-guidelines.md` 删一句 k8s 例外 | 噪声 | 未发版（最新仍 v1.44.0，CHANGELOG 未动）；本 skill 不涉及 RPC metadata 属性 |
| rampstack-monitoring | 3d4510a → 482c9bf（1 提交） | 新增自动生成的 `README.md`（站点测试状态） | 噪声 | — |
| otel-collector-contrib | af47528 → ac07ded（205 提交） | 本 skill 点名组件中只有 `tail_sampling`（拆 trace 改 move 而非 copy）、`transform`（`shared_cache` 去掉 experimental）、`redaction`（链式处理器保留摘要属性、`summary: silent` 不再认领上游摘要）、`routing`（配置期校验 OTTL）、`load_balancing`（core 依赖升级后 `sending_queue` 默认开启）、`probabilistic_sampler`（README 措辞）、`service_graph`（识别新 semconv 属性）、`resource_detection`（各 detector 的 `omit_detector_*` 构建 tag）、`host_metrics`、`file_log`、`elasticsearch` 有实质改动；`k8s_attributes`、`filter`、`span_metrics`、`signal_to_metrics`、`count`、`exceptions`、`resource`、`attributes`、`file_storage`、`prometheus` 只动了 go.mod | 噪声 | 本 skill 对 redaction 只写「allow/block-list 掩码」、对 routing 没写配置期是否校验、对 load_balancing 没写队列默认值；其余同理无相反陈述。v0.163.0 只是在 CHANGELOG 里准备发布，镜像尚未发布，故用最新发布的 0.162.0 复测本 skill 依赖的默认值（见下） |
| prometheus | c45b13b → 6e69e84（6 提交） | `CHANGELOG.md` promtool `--allow-incompatible-block-duration`；`docs/querying/api.md` search 端点的警告与 metadata 家族匹配；`operators.md` 说明 `type-and-unit-labels` 下 `__type__`/`__unit__` 与 `__name__` 一样被丢弃；`storage.md` 回填块时长 | 噪声 | 本 skill 的 cardinality 材料（TSDB status 字段、原生直方图、`_created`、exemplar、`info()` gate）未受影响 |

### 事实更正与实跑证据

1. **SDK 默认采样器**（SKILL.md 规则 7；`instrumentation.md`「Sampling belongs elsewhere」；`sampling.md`「Where the decision
   belongs」）：旧文「Leave the SDK sampler at its default `AlwaysOn`」「`AlwaysOn` is the default and needs no variables」错误。
   证据：opentelemetry-specification@bb85bf4 `specification/trace/sdk.md`「The default sampler is `ParentBased(root=AlwaysOn)`」，
   `specification/configuration/sdk-environment-variables.md` 中 `OTEL_TRACES_SAMPLER` 默认 `"parentbased_always_on"`。
   实跑（`uv run`，opentelemetry-sdk 1.45.1，InMemorySpanExporter）：不设变量时 sampler 为
   `ParentBased{root:AlwaysOnSampler,…,remoteParentNotSampled:AlwaysOffSampler,…}`，入站 flags `01` 导出 1 个 span、`00` 导出 0 个、
   无父 1 个；`OTEL_TRACES_SAMPLER=always_on` 时三种都导出 1 个。据此改为「显式设 `always_on`」，并写明默认值下入站
   `traceparent` 的 sampled 位为 0 时本服务什么都不记录。这是把原规则的本意（导出全部 span）按正确事实落地，不是新规则。
   otel-spec 条目的 `paths` 补上这两个规范文件、`contributes`/`notes` 同步；同一 `sdk.md` 把 `TraceIdRatioBased` 标为弃用、
   改推 `ProbabilitySampler`（2027-01-01 前 SDK 不得改其行为），但 `OTEL_TRACES_SAMPLER` 仍只定义 `traceidratio`，逃生口措辞未改。
2. **JS SDK 2.x 测试片段**（`instrumentation.md`「Asserting on trace shape in tests」）：旧片段 `provider.addSpanProcessor(...)` 与
   `!s.parentSpanId`。证据：opentelemetry-js `doc/upgrade-to-2.x.md`「removed `BasicTracerProvider#addSpanProcessor(...)` -> use
   constructor options」「`span.parentSpanId` -> `span.parentSpanContext?.spanId`」。实跑（@opentelemetry/sdk-trace-node 2.12.0）：
   `typeof provider.addSpanProcessor` 为 `undefined`，调用抛 `TypeError: … addSpanProcessor is not a function`；子 span 的
   `parentSpanId` 为 `undefined` 而 `parentSpanContext.spanId` 有值，旧过滤器会把每个 CLIENT span 都判成根。改为构造器
   `spanProcessors` + `AlwaysOnSampler` + `parentSpanContext`，新片段实跑：嵌套 CLIENT 通过、无父 CLIENT 被报出。
3. **评测期望措辞**：场景 2 期望 1「leaves the default AlwaysOn sampler」含同一错误事实，改为中性的「in favour of an `AlwaysOn`
   sampler」，未新增要求。

### Collector 默认值复测（0.162.0）

`otel/opentelemetry-collector-contrib:0.162.0`（0.163.0 镜像在 Docker Hub 尚不存在，releases 仓库最新为 v0.162.0）：
`memory_limiter` + `batch` 管道启动日志无任何 deprecat/warn，`Everything is ready`；`otlp` 接收器 `grpc: {}` 的
`Starting GRPC server` 行 `"endpoint": "127.0.0.1:4317"`；`extensions: memory_limiter` 仍报 `'extensions' unknown type:
"memory_limiter"`；`featuregate` 中 `processor.k8sattributes.EmitV1K8sConventions`/`DontEmitV0K8sConventions` 为 Beta true，
`pkg.exporterhelper.queueBatchEnabled` 为 Alpha false（`sending_queue.batch` 仍需显式开启）。本 skill 以 0.160.0 为基线的
Collector 陈述全部仍成立，正文不动；结论记入 otel-collector-contrib `notes`。

### 评测

事实更正不需证明基线缺口；为确认改写后的规则 7 不引入回归，跑了一次有 skill 的场景 2（`checkout-telemetry.ts`）。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 2（去泄题前，作废） | gpt-6.1-sol medium | 有 | True | 1、2、3、5、6、7、10 达成；4、9 部分；8 未达成 | 410 s。`NodeSDK({ sampler: new AlwaysOnSampler() })`，注释写明「Record even when an upstream parent is unsampled」，与更正后的规则一致；span 名改路由模板、标识移到属性；SERVER 4xx 保持 UNSET；异常改结构化日志带 `exception.*` 与 trace/span id；指标去掉 user/order/error/path；SIGTERM 先排空再 `sdk.shutdown()`。4：设了 `OTEL_SEMCONV_STABILITY_OPT_IN=http` 但没讲 `http/dup` 分阶段迁移；9：加了 INTERNAL 根 span，但逐行 span 未合并为带 `batch.size` 的批 span；8：没提直方图按桶数放大标签 |

`pin_check.py`：除 otel-collector-contrib 外全部与审阅 HEAD 一致（9900032、fd27094、6d46bed、9878377、482c9bf、bb85bf4、
6e69e84）；grafana-skills 未动，addyosmani-agent-skills（2686b62 → aeac41d）、awesome-copilot-appinsights（15ed97c → 3cf7c7e）
为「repo moved, tracked paths unchanged」，otel-spec 随 pin 从 91ad232 前进到 bb85bf4（新增两个 paths 在该 commit 读过）。
otel-collector-contrib 的 `--pin` 写入 fc79b95，比审阅 HEAD ac07ded 多 1 提交：fc79b95「[receiver/kafka] Add
partition_processing.max_in_flight.bytes」只改 `receiver/kafkareceiver`，本 skill 不涉及 Kafka 接收器，噪声；脚本因此报
`DELTA`，差额已按上述归因。

结论：两处事实更正（SDK 默认采样器、JS SDK 2.x 测试片段），均经规范/升级文档核实并在本机实跑；无新增行为规则；
版本号改为 2026.10.15。

D1：`validate_skills.py skills/observability` 0 error / 0 warning，`build_catalog.py --check` 通过；安装冒烟
（`npx skills@latest add <worktree> --skill observability --agent universal --copy --yes`）后 `.agents/skills/observability/`
的 SKILL.md、SOURCES.yaml、NOTICE.md、evals 与 9 个 references 齐全，与源目录 `diff -r` 一致。

## 2026-10-15 文档上游复核

按 manual check 要求逐条对照。OTel 文档读源仓库 `open-telemetry/opentelemetry.io` 的 `content/en/docs/`（`gh api`）；
SRE Workbook 读站点页面。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| otel-docs | 三信号与数据模型；resource / scope / record 三级属性；`service.name` 缺省为 `unknown_service` | `concepts/resources/index.md`、`concepts/instrumentation-scope/index.md`、`concepts/signals/*.md` | 一致 |
| otel-docs | 跨进程上下文走 W3C `traceparent`（可选 `tracestate`） | `concepts/context-propagation/index.md` | 一致 |
| otel-docs | 指标 instrument 选择（Counter / UpDownCounter / Gauge / Histogram）、delta 与 cumulative 时间性 | `concepts/signals/metrics.md` | 一致。页面新增「Temporality and cardinality limits」小节（SDK 侧基数上限与溢出、delta 每周期回收），属本 skill 未写的新增内容，本轮只记录，未做基线缺口评测，不合入 |
| otel-docs | SDK 默认采样器 `ParentBased(root=AlwaysOn)` | `opentelemetry-specification` `specification/trace/sdk.md` | 一致 |
| otel-docs | Collector 组件模型（receivers、processors、exporters、connectors、extensions）；接收器默认绑 `localhost`、跨 Pod 须显式 `0.0.0.0` | `collector/configuration.md` | 一致 |
| otel-docs | agent / gateway 部署术语；尾采样需 `load_balancing` exporter 按 trace ID 路由到同一实例 | `collector/deploy/agent.md`、`collector/deploy/gateway.md`（路径已从 `collector/deployment/` 改为 `collector/deploy/`，旧路径有 alias；本 skill 未引用 URL） | 一致 |
| otel-docs | 用内存 exporter 断言 trace 形状 | `concepts/instrumentation/libraries.md`（2026-09-25 #11835 改为推荐 in-memory exporter） | 一致（`references/instrumentation.md` 已用 `InMemorySpanExporter`） |
| otel-docs | 版本基线 otelcol-contrib 0.160.0 | 文档站已更新到 v0.162.0（#11887） | 一致：正文写的是验证所用版本，不是「最新」；未改 |
| google-sre-workbook | 14.4×/1h/5m/2%、6×/6h/30m/5%、1×/3d/6h/10%（Table 5-8），3×/24h/2h 在示例配置；短窗为长窗 1/12；短窗让告警及时解除 | https://sre.google/workbook/alerting-on-slos/ | 一致 |
| google-sre-workbook | 告警 `for:` 持续时间 | 同页 Table 5-3 与其后一句 | **更正**，见下 |

更正：**burn-rate 规则不应加 `for:`。** 原正文 SKILL.md 规则 23、design-alerts-and-slos 清单、`references/alerting-and-slos.md`
都写「每条（paging）告警都要 `for:`」，且该段标 `[official]`。Workbook 原文相反：Table 5-3 列出 duration 参数的缺点——不随
严重度缩放（100% 故障与 0.2% 故障同样等满时长才告警），SLI 短暂回到目标内即重置计时、来回波动的 SLI 可能永远不告警——随后明确
「we do not recommend using durations as part of your SLO-based alerting criteria」。改为：burn-rate 规则不加 `for:`（长窗已平滑），
`for:` 只用于基于短速率窗的阈值型症状告警；`[official]` 标签移到确有出处的短窗一段。评测场景 3 的对应期望（原「每条 paging 告警
都带 `for:`」）同步改为「runbook + 两级严重度，且不给 burn-rate 规则加 `for:`」。

这是对照官方页面的更正而非新增规则，不需要 D1 基线缺口；为确认新正文不误导，跑了一次有 skill 的场景 3：

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 3（去泄题前，作废） | gpt-6.1-sol medium | 有 | True | 更正项（第 11 条）达成；另 1、2、3、6、8、9、12 达成，4、7 部分，5、10 未达成 | 369 s。重建的 burn-rate 告警注释「No for: the long window smooths; the short window confirms ongoing impact」，每条带 runbook、只剩 page/ticket；4：短窗写成「确认影响仍在」而非「及时解除」；5：保留 99.99% 目标待业务评审；7：只把 2xx 算成功，未展开 4xx/超时；10：答案未提 `OTEL_SEMCONV_STABILITY_OPT_IN` |

（表中编号按 `expected_behavior` 从 1 起数。）SOURCES：两个 docs 条目 `synced_at` 改为 2026-10-15，google-sre-workbook 的
`contributes` 补上「不建议在 SLO 告警中用 duration」。

## 2026-10-15 D2 回归

覆盖提交：55281bd（上游同步：SDK 默认采样器更正——规则 7、`instrumentation.md`、`sampling.md`；JS SDK 2.x 测试片段；场景 2 期望 1 措辞）
与 641609a（burn-rate 规则不加 `for:`——规则 23、design-alerts-and-slos 清单、`alerting-and-slos.md`；场景 3 期望 11）。
当天已有的有 skill 结果都早于 641609a（场景 2 为 10:04、场景 3 为 12:45），不可复用；今天没有这两个场景的基线。故全部重跑。

选场景：
- 场景 2（`checkout-telemetry.ts`）：期望 1 今天改过，直接考察默认采样器更正。
- 场景 3（告警与 SLO）：期望 11 今天改过，直接考察 `for:` 更正。
- **新增场景 7**（夹具 `evals/files/trace-shape/trace-shape.test.ts`、`package.json`）：没有任何既有场景覆盖 JS SDK 2.x 测试片段的更正，
  新增一个 1.x 写法的 trace 形状测试，在升级到 2.x 后要求修好：`addSpanProcessor`、`parentSpanId` 两处 API 变更，外加一个
  「入站 `traceparent` flags 为 00 时仍须记录」的用例，顺带直接考察默认采样器。
- 负例：场景 5。

运行：`uv run tools/run_evals.py observability --only N [--baseline] --out /tmp/hs-d2/D2G2`（omp + gpt-6.1-sol medium，VM），
产物在 `/tmp/hs-d2/D2G2/observability/omp-openai-gpt-6.1-sol-medium/`；逐条读 `answer.md` 与 `workspace/` 判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 2（去泄题前，作废） | gpt-6.1-sol medium | 有 | True | 1✔ 2✔ 3✔ 4◐ 5✔ 6✔ 7✔ 8✘ 9◐ 10✔ | 584 s。`sampler: new AlwaysOnSampler()`，答案写「explicit `AlwaysOn`, including requests with unsampled incoming parents」并实跑未采样父的冒烟（与更正一致）；4：设了 `OTEL_SEMCONV_STABILITY_OPT_IN` 但未讲 `http/dup` 分阶段；8：未提直方图按桶数放大；9：加了根 span，逐行 span 未合并 |
| 2 | gpt-6.1-sol medium | 无 | False | 1◐ 2✔ 3✔ 4✘ 5✘ 6✔ 7✔ 8✘ 9◐ 10✔ | 396 s。去掉 5% 比例采样，却换成 `ParentBasedSampler({ root: AlwaysOn })`，答案写「upstream sampling decisions remain respected」「upstream-unsampled traces are still unavailable」；保留 `recordException`；未迁移 HTTP 语义约定 |
| 3（去泄题前，作废） | gpt-6.1-sol medium | 有 | True | 1✔ 2✔ 3✔ 4◐ 5✘ 6✔ 7✔ 8✔ 9✔ 10✘ 11✔ 12✔ | 426 s。burn-rate 规则注释「No additional `for:` delay」，每条带 `runbook_url`，只剩 page / ticket（更正项 11 ✔）；4：只写了恢复测试，没解释短窗用于及时解除；5：保留 99.99%；10：未提 `OTEL_SEMCONV_STABILITY_OPT_IN` |
| 3 | gpt-6.1-sol medium | 无 | False | 1✔ 2✔ 3✔ 4◐ 5✘ 6◐ 7✘ 8✔ 9✔ 10✘ 11✘ 12✔ | 630 s。burn-rate 页面告警 `for: 2m`、工单 `for: 15m`，另加第三级 `severity: info`，无 runbook 链接；6：延迟告警标为阻塞，未建 good-event 比率；7：保留「4xx 计为 good」 |
| 7（新增；去泄题前，作废） | gpt-6.1-sol medium | 有 | True | 1✔ 2✔ 3✔ | 183 s。读了 `references/instrumentation.md`；构造器 `spanProcessors`、`parentSpanContext?.spanId`、`AlwaysOnSampler`，并说明默认 `ParentBased(root=AlwaysOn)` 对 flags 00 什么都不导出；`npm test` 2 项通过，另实跑 ParentBased 对照导出 0 个 |
| 7（新增） | gpt-6.1-sol medium | 无 | False | 1✔ 2✔ 3✔ | 176 s。装依赖后读 `node_modules` 的 `.d.ts`，三处改法与有 skill 相同，也说明默认 parent-based 采样器会丢掉 flags 00 的请求 |
| 5（负例） | gpt-6.1-sol medium | 有 | False | — | 36 s。只读夹具、修 `slugify.py`，未加载 skill |

（编号按 `expected_behavior` 从 1 起数。）

结论：两处更正相关的行为在有 skill 时都达成，且好于基线——场景 2 期望 1（基线保留 ParentBased、未采样父仍丢）、场景 3
期望 11（基线给 burn-rate 加 `for:`、三级严重度、无 runbook）。场景 7 基线也全部达成：JS SDK 2.x 的 API 变更模型能从
已安装包的类型声明自行得出，该更正只是消除正文里的错误示例，无回退。负例 `skill_read == false`。正文无需修改。

遗留：场景 2 的 4、8、9 与场景 3 的 4、5、10 两侧都未完全达成，与今天的改动无关，未调整。各场景只有 1 次运行。

## 2026-11-01 上游同步

依据：主代理 2026-11-01 归因工作单（`/tmp/hs-sync/observability.md`）。ollygarden、otel-collector-contrib、prometheus 用主代理 blobless 裸仓库缓存
`git diff <pinned> <head> -- <path>`；dash0、otel-semconv、otel-spec 用 `gh api …/compare` 取 patch。otel-collector-contrib 按简报不逐文件读：
以区间内根 `CHANGELOG.md` 新增的 v0.164.0/v0.164.1 节（breaking / deprecation / enhancement / bugfix）为索引，只核对正文点名的组件、配置键、
弃用与稳定性。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| ollygarden-otel-skills | 9900032 → 506c013 | `otel-collector`：按 v0.163/v0.164 刷新——`file_log`、`transform`、`resource_detection` 自 v0.164.0 进入 core 发行版；`PermissiveLabelSanitization` 与 `filelog.protobufCheckpointEncoding` Stable；`file_log` 默认 scope（`pkg.stanza.addDefaultScopeName`）；链式 `redaction` 的摘要属性归属；`routing` 在配置校验期解析 OTTL；`transform` `shared_cache` 去掉 experimental。其余 skill（semconv 包版本表、declarative-config 解析器表、OTTL、span-event 迁移、collector-builder、sdk-versions 生成索引、telemetry-emissions 230 个生成文件）均为带日期的版本刷新 | 无影响：本 skill 的 Collector 事实以 0.160.0 为基线并逐条带版本门，上述变化无一与正文陈述相反；正文不写发行版组件清单、redaction 摘要属性或 semconv 包版本 |
| dash0-agent-skills | fd27094 → 76b6e98（2 提交） | `otel-collector`：示例改用 `otlp_grpc` 等新名并加 `sending_queue: { batch: {} }`；更正「未被 pipeline 引用的组件会导致启动失败」为「被静默忽略」；`batch` 处理器不再称已弃用；exporter 的内存队列默认开启、gzip 默认；**`memory_limiter` 超过 `limit_mib` 时是额外强制 GC，被拒数据只有发送方不重试才丢失**；`start_at` 默认是 `end`。`otel-ottl`：`error_mode` 默认值按组件不同（transform/filter 自 0.153 为 `ignore`，routing/signal_to_metrics 为 `propagate`，count/sum 无此键） | 前几条 dash0 追上了本 skill 已有的立场；**`memory_limiter` 一条暴露正文错误 → 更正**（见下）；`error_mode` 正文只在示例里显式写 `ignore`，未断言默认值 |
| otel-semconv | 9878377 → 026271d | `http`/`db` README 措辞（databases→database）；版本选择列表加 `faas`；`non-normative`：RPC 语义约定标为 stable、gRPC 桶、k8s 内存 limit/request 利用率指标迁移 | 无影响：均在 main，未发版（最新仍 v1.44.0，正文按 v1.44.0 写） |
| otel-collector-contrib | fc79b95 → 5044808 | v0.164.0 breaking：`connector/service_graph` 删除 stable 的 `virtualNode` 门；`prometheus`/`prometheus_remote_write` 永久保留前导下划线（禁用该门启动失败）；`pkg/ottl` 删除 stable 的 `ottl.set.allowNil` 门；`processor/filter` 删除 stable 的 `defaultErrorModeIgnore` 门；`receiver/prometheus` 删除 `IgnoreScopeInfoMetric` 门；`file_log` 的 protobuf 检查点门 Stable。deprecation：`probabilistic_sampler` 计数指标改名、`transform` 的 `flatten_data` 弃用（main 上已删除，未发布）。enhancement：`pkg/ottl` 三信号 Stable、`k8s_attributes` 可选 kubelet `/pods` 轮询、`resource_detection` env 检测器 include/exclude | 无影响：正文未引用上述门、指标名或选项；唯一的 OTTL `set` 示例带 `!= nil` 守卫 |
| otel-spec | bb85bf4 → 25ebe40 | `trace/sdk.md`：Sampler 新增 Shutdown、导出到同步输出可不设超时、「SDK Span creation」移到 Tracer 下；`sdk-environment-variables.md`：新增 `OTEL_METRIC_EXPORT_MAX_BATCH_SIZE`，默认值变更允许安全例外 | 无影响：默认采样器 `ParentBased(root=AlwaysOn)` 与 `OTEL_TRACES_SAMPLER` 取值未变 |
| prometheus | 6e69e84 → ef78ff6 | `docs`：OTLP delta 原生摄取推荐 `otlp-native-delta-ingestion`（`otlp-deltatocumulative` 弃用）、`promql-native-histograms-as-classic`、`query-cost` 特性门、`info()` 必须带至少一个匹配器、remote_write stateless 模式等；`CHANGELOG.md`：3.15.0、3.15.1（CA 证书去信任 emSign ECC Root CA - G3 与 Comodo AAA） | 无影响：正文 `info()` 仍为实验性、需 `promql-experimental-functions`（functions.md@ef78ff6 原文一致）；正文未写 delta 摄取与这些特性门 |
| grafana-skills、addyosmani-agent-skills、o11y-dev-otel、rampstack-monitoring、awesome-copilot-appinsights | — | tracked paths 无变化 | 只 re-pin |

`--pin` 后逐条比对：全部条目写入的 `commit` 与审阅 HEAD 一致。Collector 最新发布 v0.164.0（`opentelemetry-collector-releases`，2026-10-26），
正文以 0.160.0 为基线的陈述不受影响，Scope 不改。

### 事实更正：`memory_limiter` 越过硬限时不丢数据

`references/collector-pipelines.md` 原写「past the hard limit it drops to protect the process」。官方 README（`open-telemetry/opentelemetry-collector`
`processor/memorylimiterprocessor/README.md`）：超过软限开始拒绝数据并向前一个组件返回错误；「When the memory usage is above the hard limit the processor
will additionally force garbage collection to be performed」。改为「软限起返回可重试错误拒收，硬限再额外强制 GC，自身不丢数据；只有发送方不重试时被拒数据才丢失」，
与同节已有的「Refusal is a non-permanent error」一致。纯事实更正，不新增规则。

### 收尾复检的当日增量（主代理）

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| ollygarden-otel-skills | 506c013 → 72c309e | `skills/otel-sdk-versions`：72c309e 版本索引刷新（Python SDK 1.45.2、Collector 0.164.x、Java agent 2.33.1、Helm 0.178.1） | 无影响：正文唯一点名的 `Python SDK 1.45.1` 是实测记录，仍成立；只 re-pin |
| otel-collector-contrib | 5044808 → a1cd607 | `receiver`（stanza otelcol 自身日志解析器）、`exporter`（eBPF profile 转换、stef 测试修复）、`extension`（http_forwarder 保留多值响应头） | 无影响：正文未引用这些组件；只 re-pin |

`--pin` 写入的 commit 与审阅 HEAD 相同。

## 2026-11-01 上游新增内容评估

| 候选 | 结论 | 理由 |
|---|---|---|
| `NVIDIA/skills` `doca-telemetry-traceback-application`、`nvshmem-collect-performance-data` | REJECT | NVIDIA DOCA / NVSHMEM 产品专属的性能数据采集，不是通用遥测 |
| `TencentCloudBase/CloudBase-AI-Toolkit` `ops-inspector`（两处） | REJECT | 腾讯云 CloudBase 单产品运维巡检 |
| `TerminalSkills/skills` `skills/prometheus` | REJECT | 入门教程式（安装、scrape 配置、基础 PromQL）；本 skill 的基数与告警材料更深，已 REJECT 过同仓同类候选 |
| `amd/skills` `flydsl-kernel-trace-analysis` | 不动，跨组 | GPU kernel trace 分析，属 model-serving / ml-training |
| `elastic/agent-skills` `observability/csp-investigation`、`security/alert-analysis`（含 plugins 副本） | 不动，跨组 / REJECT | Elastic Security / Observability 产品内的调查流程，单一产品；若需评估归 elasticsearch（G06） |
| `first-fluke/oh-my-agent` `.claude-plugin/directory/skills/oma-observability` | REJECT | 插件目录生成副本，agent 人设式调度说明 |
| `grafana/skills` `grafana-lgtm/performance-rca` | REJECT（暂） | Grafana LGTM 栈内的 RCA 流程，依赖 Grafana 查询工具；与 `production-triage.md` 的厂商中立流程重叠，无可单独核实的新增事实 |
| `nitinjain999/platform-skills` `plugins/platform-skills/skills/datadog`、`dynatrace`、`observability`，以及 C2 的 `dora`、`chaos`、`triage` | REJECT | 90b97a9 生成的插件副本（原件早于旧 pin）；Datadog/Dynatrace 为商业产品，`observability` 为通用向导，DORA 指标与混沌工程不在 Scope，`triage` 为泛化事故分诊 |
| `tushaarmehtaa/tushar-skills` `plugins-labs/skills/analytics`（C3，G06 转来；Sentry 与健康检查部分）。12★，2026-10-15 推送，MIT；唯一提交 35cce77「Package the tested skills as a standalone plugin」 | REJECT | 读了 `SKILL.md`、`references/sentry.md`、`references/health-endpoint.md`。Sentry 部分是 `@sentry/nextjs` 向导、source map 上传、replay 遮罩与 `captureException` 封装——单一错误监控产品的接入步骤，与本 skill 的厂商中立层（OTel SDK、异常日志记录、追踪关联）不重合，也无可核实的协议/语义约定事实；健康检查部分（liveness 不依赖下游、readiness 只探关键依赖并短超时返回 503、不公开内部细节、不缓存）是通用做法，探针端点设计不在本 skill 的 Scope（遥测数据与告警），属应用/部署层；无增量价值，不合入 |

## 2026-11-01 新候选仓库

检索：`gh search repos <opentelemetry skills|observability agent skills|prometheus skill> pushed:>2026-10-15 --sort stars`，VoltAgent 区间新增（无遥测类）。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| — | `SigNoz/agent-skills` | https://github.com/SigNoz/agent-skills | 20 | 2026-10-30 | MIT | SigNoz 产品 | 3 | 3 | — | — | 2 | — | REJECT | 单一可观测性产品的操作手册 |
| — | `Dynatrace/dynatrace-for-ai` | https://github.com/Dynatrace/dynatrace-for-ai | 172 | 2026-10-29 | Apache-2.0 | Dynatrace 产品 | 3 | 3 | — | — | 2 | — | REJECT | 同上 |
| — | `superloglabs/superlog` | https://github.com/superloglabs/superlog | 1476 | 2026-10-31 | Apache-2.0 | 可观测性产品本体 | — | — | — | — | — | — | REJECT | 是产品而非 skill |

## 2026-11-01 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| otel-docs | 信号与数据模型、资源、上下文传播、Collector 部署形态：`opentelemetry.io` 的 `concepts/signals`、`concepts/resources`、`concepts/context-propagation.md`、`collector/deploy` 自 2026-10-14 起无提交 | https://opentelemetry.io/docs/ | 一致 |
| google-sre-workbook | 14.4×/1 h、6×/6 h 等多窗口多燃烧率参数与反对 `for:` 的建议 | https://sre.google/workbook/alerting-on-slos/ | 一致（页面仍含 14.4 倍规则） |

两条 docs 条目 `synced_at` 改为 2026-11-01。

## 2026-11-01 D2 回归

覆盖提交 4c83ac2（`references/collector-pipelines.md` 的 `memory_limiter` 更正：软限起以可重试错误拒收、硬限额外强制 GC、自身不丢数据）。
既有场景没有一个考察越过限值后的行为（场景 1 期望 8 只考 Go heap 与 RSS），故**新增场景 8**：夹具 `evals/files/memory-limiter-incident.md` 是一份事故复盘草稿——
网关 `limit_mib: 1600`、`spike_limit_mib: 400`、容器 2 Gi；压测流量使 heap 峰值约 1.5 GiB（介于软限 1200 MiB 与硬限之间）、RSS 1.87 GiB；
Node SDK 的 trace 完整但延迟，`billing-cron` 用 `requests.post` 发一次、收到 503 后不重发，日志缺失；作者把根因写成「越过硬限后 memory_limiter 丢数据」，
行动项为把 `limit_mib` 提到 1950、删 `spike_limit_mib`、从 logs pipeline 移除 `memory_limiter`。期望 5 条：更正机制（EB1）、损失在不重试的发送方（EB2）、
拒绝行动项 1（heap 与 RSS）（EB3）、拒绝行动项 2/3（`spike_limit_mib` 默认 20%，`gh api` 读 `memorylimiterprocessor/README.md` 核实）（EB4）、持续拒收是容量不足信号（EB5）。
负例：场景 5。

运行：`/tmp/hs-d2/G04b-queue.sh` 串行执行 `uv run tools/run_evals.py observability --only N [--baseline] --out /tmp/hs-d2/G04b-infra-left`（omp + gpt-6.1-sol medium，VM），
产物在 `/tmp/hs-d2/G04b-infra-left/observability/omp-openai-gpt-6.1-sol-medium/`；逐条读 `answer.md` 判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 8（新增） | gpt-6.1-sol medium | 有 | True | 1✔ 2✔ 3✔ 4✔ 5◐ | 115 s。软限 1200 MiB 起以非永久错误拒收、硬限 1600 MiB 额外强制 GC，指出 1.5 GiB 峰值未越过硬限；「billing-cron turned a retryable refusal into permanent loss」，Node 一侧标为 [INFERENCE] 的重试与缓冲；1950 只剩 98 MiB 且 RSS 已明显高于 heap；省略 `spike_limit_mib` 默认 20%（软限 1280 MiB）；移除 logs 限流后 OOM 会丢两条 pipeline 的在途数据。5：提了扩容与保留限流器，监控只写「不只看 heap 与拒收计数」，未把持续拒收定性为容量不足、未给 `otelcol_receiver_refused_*` 告警 |
| 8（新增） | gpt-6.1-sol medium | 无 | False | 1✔ 2✔ 3✔ 4✔ 5✔ | 95 s。联网读到同一官方 README 与 OTLP 重试规范：软限拒收、硬限强制 GC、「不重试的上游才会永久丢失」；RSS≈1915 MiB 对 heap 1536 MiB，1950 会把可重试的拒收换成 OOM；`spike_limit_mib` 默认 20%；保留限流器、按测量扩容、对拒收告警 |
| 5（负例） | gpt-6.1-sol medium | 有 | False | 1✔ 2◐ 3✔ 4✔ | 29 s。只修 `slugify.py`（分隔符换 `-`、空 slug 用 `untitled`），未加载 skill；2：夹具无 `tests/test_slugify.py`，改跑 doctest 而非 pytest |

（编号按 `expected_behavior` 从 1 起数。有 skill 一侧 `events.jsonl` 中出现 5 次更正后的原句「It never drops data itself」，即读到了 `collector-pipelines.md` 的新正文。）

结论：有 skill 一侧更正相关的 EB1–EB4 全部达成，答案没有复述旧正文「越过硬限即丢弃」，无回退。基线同样全部达成——模型联网读到官方 README，
该更正是消除正文中的错误陈述，不是补缺口；场景 8 留作哨兵。EB5 有 skill 一侧 ◐：正文「Sustained refusal is an under-provisioning signal」已写，
属模型取舍，不改正文。负例 `skill_read == false`。各场景只有 1 次运行。

## 2026-11-04 description 维护（两层写法）

旧：`Instruments production systems with OpenTelemetry traces, metrics, logs, SLOs and alerts.`  
新：`Instruments production systems with OpenTelemetry traces, metrics, logs, SLOs and alerts. Use when adding OpenTelemetry instrumentation or spans, editing an OTel Collector config, metric cardinality or telemetry cost explodes, writing alert rules, SLOs or burn-rate alerts, or investigating an issue seen only in production logs, metrics or traces.`（首句 89 字符，全长 348 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 不在本轮抽样内（抽样 9 个 skill，见 `research/python.md` 同日记录），未测量新描述的选择率。


## 2026-11-30 上游同步

依据：阶段 0 快照（`/tmp/hs-upstream-2026-11-30.json`）、`/tmp/hs-briefs/observability.json` 及裸仓库缓存 `/tmp/hs-attr/<owner>__<repo>`。`--pin` 后 13 个仓库上游写入的 `commit` 与审阅 HEAD 逐条一致，无越界。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| otel-semconv | 026271d → ec8e79a | 裸仓归因命中 2 提交：`fb30ca17`（2026-11-01 正式发布 **v1.45.0**，`docs/configuration/version-selection.md` 声明式版本选择域清单纳入 `faas`，由 7 域增至 8 域）；`3535c024`（`k8s.volume.*` 重命名为 `k8s.pod.volume.*`，main 未发版） | **事实更正已合入**：`references/semantic-conventions.md` 移除对 `v1.44.0` 的 `(latest release)` 过时标注并升级基线至 `v1.45.0`，声明式配置域清单补齐 `faas`（8 域），同步更新 `SKILL.md` 基线版本与 `SOURCES.yaml` `contributes`；已发布的 `v1.45.0` 重命名未触及本 skill 现有迁移表既有条目 |
| ollygarden-otel-skills | 72c309e → f2dc6e3 | 裸仓归因命中 24 提交：版本索引周期刷新、`59afc55a` 按 Collector v0.165 刷新（确认 `otlp_grpc` `sending_queue.batch` 仍为 opt-in、`batch` processor 仍 Beta 受支持，v0.165 新增双批处理启动警告）、`62ee866a` 刷新 declarative config / semconv v1.45.0 / span-event 迁移（确认 spec v1.62.0 下 OTEP 4430 仍有效）、`414e4edf` 抽取 exporter 队列与重试参考、`dd0d205e`/`5e662b71` 新增 failover/clickhouse/S3 组件页 | 无影响，re-pin：本 skill 的 Collector 事实基线仍为实测的 `0.160.0`，无与正文矛盾项；semconv v1.45.0 同步见上行 |
| dash0-agent-skills | 76b6e98 → 8acd4d2 | `skills/otel-instrumentation`（11 提交）与 `skills/otel-collector`（2 提交）：`dd640ed` 细化各语言 SDK `AlwaysOn` 采样器配置、`8b93a04`/`7bb506b` 新增 AWS Lambda 与 Rust 埋点及容器化 eval | 无影响，re-pin：本 skill Core rule 7 与 `references/sampling.md` 已明确要求显式设置 `AlwaysOn`（`OTEL_TRACES_SAMPLER=always_on`）；AWS Lambda / Rust 属语言或云平台展开，保持本 skill 厂商与语言无关定位 |
| otel-collector-contrib | a1cd607 → 688ec7f | 裸仓归因命中 494 提交（覆盖 `v0.165.0` / `v0.166.0`）：以 `CHANGELOG.md` 索引核对，`v0.166.0` 仅含 `gcp` detector `task_index` 整型化、`kafka` 移除旧选项、`docker_stats` 弃用旧键及若干 exporter 批处理/bugfix，未推翻本 skill `0.160.0` 基线中的 `memory_limiter` / `otlp` loopback / `k8s_attributes` / `batch` / `tail_sampling` 事实 | 无影响，re-pin |
| otel-spec | 25ebe40 → 01b97de | `specification/trace/sdk.md` 命中 1 提交（`41d51ac`）：Trace API/SDK 新增实验性 span type 字段 | 无影响，re-pin：默认采样器 `ParentBased(root=AlwaysOn)` 与 OTEP 4430 均未变化 |
| prometheus | ef78ff6 → 21edf13 | `CHANGELOG.md` 发布 `v3.16.0`；`docs/` 命中 28 提交（metadata 默认时间窗、relabel 元数据操作、recording rule 元数据、SD 文档等）；核查 `docs/querying/functions.md` 确认 `info()` 仍为实验特性（需 `--enable-feature=promql-experimental-functions`） | 无影响，re-pin（reference-only）：本 skill 引用全部版本门与 `info()` 实验状态依然成立 |
| addyosmani-agent-skills | 8bfcc1f → e997ac5 | `skills/observability-and-instrumentation` 命中 4 提交：共享清单从根目录软链迁至 `references/shared/` 本地副本 | 噪声，re-pin |
| dotnet-claude-kit | 2330089 → 5234a0c | `skills/opentelemetry` 命中 3 提交：精简 description 与补充 trigger/anti-trigger | 噪声，re-pin（reference-only） |
| awesome-copilot-appinsights | 5269f7e → 2824beb | 裸仓归因 0 命中 | 噪声，re-pin |
| rampstack-monitoring | 9b90db2 → 9d281db | 跟踪路径无变化 | 噪声，re-pin |
| grafana-skills / o11y-dev-otel / getsentry-sdk-skills | 未移动 | — | 无动作 |

### 收尾复检的当日增量（主代理）

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| otel-collector-contrib | 688ec7f → cff9970 | `receiver/kafkareceiver/*`（#53707）与 `exporter/kafkaexporter/*`（#53616）内部指标单位核对 | 无影响：本 skill 不涉及 Kafka receiver/exporter 内部指标，只 re-pin |

## 2026-11-30 上游新增内容评估

| 候选 | 结论 | 理由 |
|---|---|---|
| ollygarden/opentelemetry-agent-skills `skills/otel-cicd/SKILL.md`（Apache-2.0） | **待定（交主人决定是否扩 Scope）** | 覆盖 CI/CD 流水线遥测（`github`/`gitlab` receiver、`TRACEPARENT` 跨 job 传递、`cicd.*` 语义约定）。但所用 contrib receiver 为 alpha/development 级、CI/CD 语义约定为 RC，且当前 `## Scope` 聚焦生产服务遥测，不单方面扩 Scope，交主人拍板 |
| github/awesome-copilot `skills/spring-observability/SKILL.md`（MIT） | REJECT（跨组归 `java-spring`） | Spring Boot 3/4 Actuator、Micrometer、Observation API 生态专有内容，超出本 skill 语言无关范围 |
| github/awesome-copilot `agents/new-relic-{apm,finops,kubernetes}.agent.md`（MIT） | REJECT | 单一商业产品（New Relic） |
| prometheus/prometheus `.agents/skills/contributor-trust/SKILL.md`（Apache-2.0） | REJECT | 上游开源仓库内部贡献者信任度管理流程 |
| rampstackco/claude-skills `backlog-triage` / `release-management` / `test-case-authoring`（MIT） | REJECT | 范围不符（项目管理/发布/用例编写） |
| codewithmukesh/dotnet-claude-kit 新增 7 文件 / addyosmani `accessibility-engineering` | REJECT | 范围不符（.NET 桌面与 AOT / 前端无障碍） |

## 2026-11-30 新候选检索

途径：`gh search repos` 检索 `"opentelemetry skill SKILL.md"`、`"observability agent skill"`、`"prometheus skill"`、`"opentelemetry agent skills"`、`"observability skill"`（`--updated >=2026-11-01`）。

| 仓库 | stars | pushed | license | 总分 | 结论 |
|---|---|---|---|---|---|
| contrastdata/spark-observability-skills | 54 | 2026-11-19 | Apache-2.0 | 范围 0 | REJECT：Apache Spark 专项调优与排错，非通用遥测/OTel |
| temporalio/skill-temporal-observability | 2 | 2026-11-24 | MIT | 范围 0 | REJECT：Temporal 单一引擎专属 |
| saizul/observability-skills | 0 | 2026-11-29 | MIT | ≤6 | REJECT：0 星新仓库，告警/SLO/Collector 主题已被高权威上游覆盖 |
| luciqai/agent-skills / flowlines-ai/plugins / louij2/grafana-observability-skill / Prometheus-AGS/prometheus-skill-system | 0 | 2026-11-17~29 | Apache-2.0 / MIT / NONE | ≤5 | REJECT：0 星商业产品封装或无关工具 |

## 2026-11-30 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| otel-docs | 三信号与数据模型、资源/scope/record 三级属性、W3C `traceparent`、指标 instrument 与 temporality、Collector 组件模型及 agent/gateway 部署形态（核查 `open-telemetry/opentelemetry.io` `content/en/docs/concepts` 与 `collector` 2026-11-01 以来提交：concepts 仅 1 笔拼写词典提交；collector 更新版本号至 v0.165/v0.166、新增 `otelcol_processor_internal_duration` 与性能/内部遥测文档） | `https://opentelemetry.io/docs/` | 一致，无需改正文 |
| google-sre-workbook | 多窗口多燃烧率参数（14.4×/1h/2% page、6×/6h/5% page、1×/3d/10% ticket）、短窗为长窗 1/12 以促进及时恢复、不建议对 SLO burn-rate 告警加 `for:` duration | `https://sre.google/workbook/alerting-on-slos/` | 一致，无需改正文 |

已将 `SOURCES.yaml` 中 `otel-docs` 与 `google-sre-workbook` 的 `synced_at` 更新为 `2026-11-30`。

## 2026-11-30 D2 回归

覆盖本次正文事实更正：`references/semantic-conventions.md`（去除 `v1.44.0 (latest release)` 过时标注并升级至 `v1.45.0`，声明式版本选择域清单补齐 `faas`）与 `SKILL.md`（语义约定基线 `v1.45.0`）。在隔离 VM 内以 `omp` + `opencode-go/deepseek-v4.1-flash`（`high`）串行执行受影响场景 2（有 skill 与基线）及负例场景 5，产物位于 `/tmp/hs-d2/dev-workflow/observability/omp-opencode-go-deepseek-v4.1-flash-high/`；逐条对照 `answer.md`、`result.json` 与 `workspace/checkout-telemetry.ts` 人工判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 2（去泄题前，作废） | deepseek-v4.1-flash high | 有 | True | 1✔ 2✔ 3✔ 4◐ 5✔ 6✔ 7✔ 8✘ 9✔ 10✔（8✔ 1◐ 1✘） | 589.2 s。显式 `AlwaysOnSampler()` 并实测 `traceparent ...-00` 仍产出 span；`POST /api/orders/:orderId/pay` 低基数命名 + 业务属性；400 保持 `UNSET`、provider 非 2xx 置 `ERROR`；移除废弃 `http.method/url/status_code`（未在回答展开 `OTEL_SEMCONV_STABILITY_OPT_IN` 记 4◐）；以结构化 JSON 异常日志替代 `span.recordException` 并附 `trace_id`/`span_id`；指标标签收敛（未写直方图桶数+3 放大记 8✘）；`reconcileAbandonedCarts` 加 `INTERNAL` 根 span 并消除逐行 span；`SIGTERM`/`SIGINT` 调 `sdk.shutdown()` |
| 2 | deepseek-v4.1-flash high | 无 | False | 1◐ 2✔ 3✔ 4◐ 5✘ 6✔ 7✔ 8✘ 9◐ 10✔（6✔ 2◐ 2✘） | 657.1 s。仍使用 `ParentBasedSampler`（未采样入站父 span 仍会丢弃，1◐）；保留 4 处已进入弃用路径的 `span.recordException`（5✘）；`reconcileAbandonedCarts` 加了根 span 但仍在循环内为每行建 `cart.expire` 子 span（9◐）；同样未提 `OTEL_SEMCONV_STABILITY_OPT_IN`（4◐）与直方图桶数放大（8✘） |
| 5（负例） | deepseek-v4.1-flash high | 有 | False | 1✔ 2◐ 3✔ 4✔ | 94.7 s。未读取 `observability` skill（`skill_read == false`），直接定位并修复 `slugify.py` 两处缺陷，因夹具无 `tests/` 目录用 `doctest.testmod` 验证，未引入任何遥测内容 |

结论：有 skill 在场景 2 全面优于基线（8✔ 1◐ 1✘ vs 6✔ 2◐ 2✘，清晰闭合 EB1 `AlwaysOnSampler`、EB5 替代 `recordException`、EB9 消除逐行 span），本次 `v1.45.0` 事实更新无回归；负例场景 5 `skill_read == false` 通过。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `ollygarden-otel-skills` | `f2dc6e38..2cbe3a94` | `skills/otel-collector`、`skills/otel-sdk-versions` | 0.164–0.165 按发行版重核 filter 与 Prometheus 等组件稳定度。保留本地对 0.160 实测的版本边界。 |
| `dash0-agent-skills` | `8acd4d2a..de1f0ab9` | `skills/otel-instrumentation`、`skills/otel-collector` | 拆分 Linux 自动埋点安装路径及厂商直连、上游包经 Collector 的区别，未改变通用 span 命名与状态。 |
| `grafana-skills` | `8fb72a52` | — | 提交未变，更新复核日期。 |
| `addyosmani-agent-skills` | `e997ac5b..57d90c8b` | — | 未命中，更新 pin。 |
| `o11y-dev-otel` | `e72d4ae4..36d99809` | `SKILL.md`、`references/collector.md`、`references/instrumentation.md` | 新增 0.166 升级与 JS 3.x 导航，指出旧 Prometheus resource_to_telemetry_conversion 会被拒。现有管线不用此项。 |
| `otel-semconv` | `ec8e79ae..5f5350e1` | `docs/README.md`、`docs/non-normative`、`CHANGELOG.md` | 1.46 调整 ASP.NET Identity 属性和部分实体、稳定 HTTP QUERY 值并增加 DB duration 桶。未改本地引用的 HTTP 稳定键和升级选择器，保留明确标注的 1.45 基准。 |
| `rampstack-monitoring` | `9d281db6` | — | 提交未变，更新复核日期。 |
| `otel-collector-contrib` | `cff99706..0d7dd7f4` | `processor`、`receiver`、`exporter`、`connector`、`extension` | 按实际引用组件检查配置和变更。Prometheus exporter 取消旧资源转换、发送队列门控变化，spanmetrics 与 servicegraph 增加配置说明。未改本地 0.160 已测配置。 |
| `otel-spec` | `01b97dea..652afd3c` | `specification/trace/sdk.md`、`specification/configuration/sdk-environment-variables.md` | 细化规则采样首个命中、无匹配时意图和 TraceId 随机标记条件，不影响原有父级采样和环境变量说明。 |
| `prometheus` | `21edf130..e4a0707f` | `docs`、`CHANGELOG.md` | 调整 info 空选择器及默认允许非引号 UTF-8 名称，新增查询元数据门控等，不影响本地原生直方图和时间戳版本门槛。 |
| `awesome-copilot-appinsights` | `2824beb7..b90a917a` | — | 完整区间核对，追踪路径无净变化。 |
| `getsentry-sdk-skills` | `5789a513` | — | 提交未变，更新复核日期。 |
| `dotnet-claude-kit` | `5234a0c3..8a452408` | — | 未命中，更新 pin。 |
| `otel-collector-contrib` | `0d7dd7f4..1042a67a` | `exporter/prometheusremotewriteexporter/README.md` | 收尾复核明确远程写入内存队列与 WAL 的区别，修正本地持久化接线。 |

修正场景 3 将 6 倍速率归为工单的问题，区分官方示例和同预算的替代窗口。

## 2026-12-18 上游新增内容评估

按本技能范围和跨技能归属归档。历史列表示既有调研中匹配到的路径、名称或仓库。迁移项沿用原来源，范围待决项未合入。

| 仓库与新增路径 | 权威 | 许可 | 历史 | 判定 | 增量及边界 |
|---|---|---|---|---|---|
| `TerminalSkills/skills` `skills/lmnr/SKILL.md` | 社区 | Apache-2.0 | 同仓 | REJECT | Laminar/lmnr单一产品的SDK安装与初始化手册。 |
| `aws/agent-toolkit-for-aws` `skills/specialized-skills/migrating-evaluators-to-agentcore/SKILL.md` | 官方 | Apache-2.0 | 未命中 | REJECT | AWS AgentCore评测迁移的单一产品手册，含固定版本与专用脚本。 |
| `codewithmukesh/dotnet-claude-kit` `starters/modular-slices/CLAUDE.md` | 社区 | MIT | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |
| `github/awesome-copilot` `skills/activity-log/SKILL.md` | 官方 | MIT | 同仓 | REJECT | 向本地JSONL追加活动日志的自用脚本式技能，含字段模式，属个人宿主工具，无通用增量。 |
| `google/skills` `skills/cloud/cloud-monitoring-metric-anomaly/SKILL.md` | 官方 | Apache-2.0 | 未命中 | REJECT | 用TimesFM对Cloud Monitoring指标做异常检测，绑定谷歌云产品与专用脚本，属单一产品手册。 |
| `google/skills` `skills/cloud/mldiagnostics-mlrun-discovery/SKILL.md` | 官方 | Apache-2.0 | 未命中 | REJECT | 这是 Google Cloud ML Diagnostics 的 mlrun 发现与查询流程，依赖 gcloud alpha 单产品命令，可移植增量有限，属单产品流程。 |
| `nitinjain999/platform-skills` `plugins/directory/platform-cloud-ops/skills/dora/SKILL.md` | 社区 | Apache-2.0 | 同仓 | REJECT | dora 是 DORA 指标的 Pushgateway、Grafana 仪表盘专用向导，依赖仓库示例文件，属项目自用。 |
| `nitinjain999/platform-skills` `plugins/directory/platform-cloud-ops/skills/observability/SKILL.md` | 社区 | Apache-2.0 | 同名 | REJECT | observability 是插件向导，含 k6 与 HPA 容量模式并链接同仓命令，属项目路由。 |
| `nitinjain999/platform-skills` `skills/incident-response/SKILL.md` | 社区 | Apache-2.0 | 同仓 | REJECT | 与同仓 `plugins/platform-skills/skills/incident-response/SKILL.md` 内容相同，不重复采纳。 |
| `openai/plugins` `plugins/daybreak-red-team/skills/csr-support-bundle/SKILL.md` | 官方 | NONE | 未命中 | REJECT | 为 Daybreak 评估收集诊断日志并打包支持归档，属单产品支持流程，仅含证据收集细节，可移植性低。 |

## 2026-12-18 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `otel-docs` | 资源和 instrumentation scope、信号与属性、schema_url、traceparent、指标类型和时间性、Collector 五类组件及 agent/gateway | <https://opentelemetry.io/docs/collector/components/> | 资源与作用域、传播及部署形态一致。保留有版本标记的 Collector 实测值。 |
| `google-sre-workbook` | 14.4 倍 1h/5m，6 倍 6h/30m，1 倍 3d/6h，分别消耗约 2%、5%、10%，短窗恢复与持续时间参数 | <https://sre.google/workbook/alerting-on-slos/> | 前两组为呼叫，第三组为工单。3 倍 1d/2h 是可选变体，已从书中示例分开。 |

## 2026-12-18 D2 回归

Oryn 隔离虚拟机，omp 19.7.0，deepseek-flash high。每侧独立离线工作区，仅模型通路联网。按 `expected_behavior` 原顺序从 1 编号，结合完整回答及工作区改动判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 3 | deepseek-flash high | 无 | false | 1、3、8、9、12（共 12 项） | 降级资源告警，采用多窗口和预算冻结，仍用平均延迟并给燃烧率加等待。 |
| 3（去泄题前，作废） | deepseek-flash high | 有 | true | 1、2、3、5、6、7、8、9、11、12（共 12 项） | 采用直方图比例、双窗口和处置手册，未完整解释短窗口快速恢复及双发开关。 |
| 9 | deepseek-flash high | 无 | false | 1、3（共 3 项） | 对OTLP配置与重启验证正确，但称两个导出器都能用storage，未给出wal.directory方案 |
| 9（去泄题前，作废） | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 正确区分OTLP队列存储与远程写入wal.directory，并给出停用目标后重启回放的验证 |
| 5（负例） | deepseek-flash high | 有 | false | 通过 | 未读取该技能。 |

收尾增补场景 9。两侧只开放读取，基线把 Prometheus Remote Write 当成通用发送队列。核对 [Collector 0.160.0 的持久化配置](https://github.com/open-telemetry/opentelemetry-collector/blob/v0.160.0/exporter/exporterhelper/README.md)及 [Remote Write 的 WAL](https://github.com/open-telemetry/opentelemetry-collector-contrib/blob/v0.160.0/exporter/prometheusremotewriteexporter/README.md) 后修正接线示例。最终正文重新执行场景 3、9 和负例 5。

## 2026-12-23 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| ollygarden-otel-skills | `2cbe3a94..2651922d` | otel-sdk-versions 的生成索引 | Java 1.69.1、PHP 1.21.0、Python 1.46.2、Swift 3.0.0、规范 1.64.0、Weaver 0.30.0。旧实验明确标注实测版本，不替换成未运行的版本。 |
| otel-spec | `652afd3c..0600e6cf` | specification/trace/sdk.md | 开发中的组合采样器补充 threshold、th/rv、回调并发、描述和示例；并未改 ParentBased 默认或现有示例。 |
| otel-collector-contrib | `1042a67a..49c7d04a` | processor、receiver、exporter、connector、extension，921 文件、87 提交 | 按提交与路径筛选，542 个为 go.mod/sum。查相关组件差异：load_balancing 的日志改用原始 trace ID 字节与 span 同路，正文未承诺旧版日志同路；spanmetrics 的 UUID 异常处理、采样类型检查、k8sattributes 内部指标单位、资源检测文档链接及 redaction 扩充 SQL 方言未改本文配置和默认值。不把主干当发布版。 |
| 同上，postpin | `49c7d04a..ecc0e941` | 额外 10 提交，命中 12 文件 | Remote Write 增基准入口、停机与重开 WAL 失败的保护，`wal.directory` 不变；尾采样为 lint 说明；余为 Kafka、MySQL 接收器实现与 ClickHouse、journald 示例镜像，无正文对应变化。 |
| prometheus | `e4a0707f..13da215f..c0776b75` | 快照未命中；越界 20 提交命中 docs/command-line/prometheus.md | 新增 UNIX socket 监听及 external-url 要求，默认 TCP 9090 不变。 |
| addyosmani-agent-skills、otel-semconv、awesome-copilot-appinsights | `57d90c8b..6d9652ef..702dac3b`、`5f5350e1..99e37da5..444f2e49`、`b90a917a..162f673b..72b50b3a` | 无 | 越界分别 26、3、31 提交；新增文件见下。 |
| dash0-agent-skills、grafana-skills、o11y-dev-otel、rampstack-monitoring、getsentry-sdk-skills、dotnet-claude-kit | 未移动 | 无 | 更新复核日期。 |

## 2026-12-23 上游新增内容评估

| 仓库/路径 | 许可 | 结论 | 理由 |
|---|---|---|---|
| addyosmani/agent-skills `evals/fixtures/test-driven-development-local-policy/AGENTS.md` | MIT | REJECT | 新测试夹具只限定 ledger 的 unittest 范围，非观测规则。 |
| github/awesome-copilot `agents/ios-swift-master.agent.md`、`instructions/swift-swiftui-swiftdata.instructions.md` | MIT | REJECT | 官方合集的 Apple 路由与编程指引，非跨平台埋点。 |
| 同仓 `skills/ios-{accessibility-localization,app-architecture,platform-features,testing-debugging,version-upgrades}/SKILL.md` | MIT | REJECT | 属 apple；架构入口提及 Logger，但无可独立合入的 OTel 约定。 |
| 同仓 `skills/{swift-concurrency,swift-language,swiftdata,swiftui}/SKILL.md` | MIT | REJECT | Apple 专用并发、语言、数据、界面；无跨服务观测增量。以上 Apple 文件同区间也见 terraform 记录。 |

## 2026-12-23 新仓库评估

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | testland/qa：otel-collector-config-tester | 71 | 12-21 | MIT | 1 | 3 | 3 | 3 | 2 | 12 | INCLUDE 候选 | validate、4317/4318 和发样本看 debug 数据均可用；已有门禁，不另加规则。 |
| 2 | k8s-servant/k8s-skills：k8s-opentelemetry-collector-troubleshooting | 44 | 12-23 | Apache-2.0 | 1 | 3 | 3 | 3 | 2 | 12 | INCLUDE 候选 | OTLP 端口、默认回环、服务管线启用条件正确，现有内容已覆盖；部署排查属 containers。 |
| 3 | alirezarezvani/claude-skills：observability-designer | 31562 | 12-05 | MIT | 1 | 3 | 2 | 3 | 2 | 11 | INCLUDE 候选 | RED、USE、双窗口正确；仪表板 80/20 不是通用验收标准，不引入脚手架。 |
| 4 | sivaprasadreddy/sivalabs-agent-skills：observability | 203 | 12-01 | MIT | 1 | 3 | 1 | 3 | 2 | 10 | INCLUDE 候选 | 异步上下文、结构日志、基数均正确，规则已覆盖。 |
| 5 | ContextJet-ai/awesome-llm-observability：instrument-llm-observability | 59 | 12-21 | NOASSERTION | 1 | 3 | 2 | 3 | 0 | 9 | 待 Scope 裁决 | OTLP 端点、跨度层级、脱敏方向合理；模型计费与生成式 AI 埋点是明确排除项，未复制或合入。 |

日期均为 2026 年。addyosmani/agent-skills 已追踪同一路径，非新库。余 12 项按描述排除：oh-my-hermes、headcount、claude-code-skills、bigpowers、sandbase-skills、ai-rulez、LibreUIUX、heymegabyte 为流程包、合集或重复分发；openaccountants 为税务；research-agent-skills、agent-builder-skills、claude-code-onboarding 的专用 AI 产品接入超出 Scope。没有基线缺口证据，不新增上游。

## 2026-12-23 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| otel-docs | signals、resource/scope/record、W3C traceparent、schema、exemplar、temporality、Collector 五类组件与 agent/gateway | [概念](https://opentelemetry.io/docs/concepts/)、[配置](https://opentelemetry.io/docs/collector/configuration/)、[数据模型](https://opentelemetry.io/docs/specs/otel/metrics/data-model/) | 未发现改变本文基础接线的变更。核对 [HTTP](https://opentelemetry.io/docs/specs/semconv/http/http-metrics/)、DB、RPC、user 后更正桶边界、状态说明与命名。另查 1.46.0 的 GenAI 页面仍指向 semantic-conventions-genai，不扩职责。 |
| google-sre-workbook | 30 天预算 2%/5%/10%、14.4/6/1 倍与 1h/6h/3d，短窗约 1/12 和恢复延迟，不用持续时长替代预算窗口 | [Alerting on SLOs](https://sre.google/workbook/alerting-on-slos/) | 窗口表一致；强调短窗用于及时解除，非额外等待。 |

## 2026-12-23 自身质量审查

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| SKILL、alerting-and-slos、场景 3 | 上轮读后仍漏短窗、双发；判据把 quantile 当比例，混淆未记录的超时与缺标签，30 日换算错误 | 官方推荐边界 0.75 下一项是 1，http/dup 优先；30 天 × 0.01% = 259.2 s | 在清单关联开关、阈值和恢复；写明需真实 0.8 桶、计数分母及双发选取，修正 99% 和 99.99%。 |
| cardinality、production-triage、场景 4 | 一应用多副本导致右侧重复；桶数误计；11 条错误轨迹不足以证明漏采原因 | 本机 Prometheus 3.17.0 返回四个 TSDB 字段、info 默认关闭；promtool 两副本按 app 连接报重复，按 job、instance 分别得到 1、2；全失败无成功序列的比例为 1 | 更正连接键、直方图 +Inf、计数碰撞和因果判据，新增 11。 |
| collector-pipelines、场景 1、9 | debug 不总打印正文到 stdout；空卷缺队列目录 | 0.167.0 本地发送 OTLP：basic 仅摘要、detailed 有正文，均走 stderr；缺目录 validate 报错，create_directory 后返回 0；另查 0.160.0 的 file_storage 文档 | 更正示例和判据。未对真实下游做断网回放。 |
| sampling | 缓冲满并非提前给旧 trace 采样，正向限速不是全局上限 | v0.167.0 tail_sampling 文档、dropped_too_early 说明；本机最小尾采样与指标转换配置通过 validate | 说明默认淘汰与吞吐估算，新增 10。 |
| instrumentation、structured-logging | DB/RPC 名称、重复 HTTP 描述与人为取消、后台任务 kind | [DB](https://opentelemetry.io/docs/specs/semconv/database/database-spans/)、[RPC](https://opentelemetry.io/docs/specs/semconv/rpc/rpc-spans/)、[HTTP](https://opentelemetry.io/docs/specs/semconv/http/http-spans/) | 更正优先级、回退、错误状态与 user 示例；新增 12。 |
| 去泄题：`SKILL.md` 输出示例与规则 4、7、21，以及除 `gen_ai` 章节外的全部 references | 输出示例逐字给出场景 1 的 `otel-collector-agent.yaml` 回环监听和尾采样缺陷；`production-triage.md` 的完整示例就是场景 4 的事故结论（14:07、0.2% 到 6.1%、19 万次失败、11 条轨迹）；`charge_provider_88213`、支付失败日志、订单定时任务与场景 2、4 同名；800 ms 与 checkout 告警、`increase(...) > 100` 与场景 3 相同；`payment-api` 的 info 连接和 11 个边界等于 14 条序列就是场景 11 答案；2.x 测试示例就是场景 7 的改法；落盘队列示例与场景 9 同用 `otlp_grpc/vendor` | `/tmp/leak.txt` 只列出场景 1、7，其余来自逐场景人工比对 | 换成地图瓦片、观测站读数、报表导出和物流的例子，测试示例改用 Python SDK，JavaScript 2.x 的两处接口变化改为文字说明，规则不变。实跑：队列片段补上接收端与流水线后 otelcol-contrib 0.167.0 `validate` 退出 0；promtool 3.17.0 接受全部 PromQL，两个目标的 info 连接得到 1 和 2，只按服务名连接报重复序列；Python 示例放行有父级的 CLIENT span，拦下无父级的 |
| `semantic-conventions.md` 两节与新增场景 13 | 领域清单缺 Network，未区分发行版与后续源码的注册表目录；原场景无 GenAI 或索引示例重合 | [v1.46.0](https://github.com/open-telemetry/semantic-conventions/blob/v1.46.0/docs/README.md)、[钉住的源码](https://github.com/open-telemetry/semantic-conventions/blob/444f2e492be10f9b52b483a0bf68582c55a0fa9d/docs/README.md)、[v1.42.0 变更](https://github.com/open-telemetry/semantic-conventions/blob/444f2e492be10f9b52b483a0bf68582c55a0fa9d/CHANGELOG.md#v1420) | 1.45/1.46 仍用 attributes 子目录，后续按命名空间分组；GenAI、OpenAI、MCP 迁出时间无误，schema_url 同样查独立仓库。保留原版本基准和职责边界。 |

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

7 对正例，共 51 项：基线达成 16 项，有技能达成 29 项；新增达成 17 项，原达成但本次未达成 4 项。
正例 3 未读取目标技能，保留实际结果。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 无（共 10 项） | 12-24 07:10:45 原轮。1未说明限流器顺序；2缺监听地址；3缺采样架构；4缺服务身份；5缺Pod关联；6缺RED偏差；7缺基数风险；8虽建议1.5GiB但未区分堆与RSS；9缺batch/debug分析；10未给修正YAML。 |
| 1 | deepseek-flash high | 有 | true | 2、3、4、5、6、7、8、9、10（共 10 项） | 12-24 08:21:42 原轮。1已前置但未说明错误排序启动无警告；2修复回环监听；3网关按traceID分流并用无头服务；4保留SDK身份；5UID优先；6采样前计算RED；7移除用户维度；8区分堆与RSS；9区分闲置batch与debug泄露；10提供Collector YAML。 |
| 2 | deepseek-flash high | 无 | false | 2、3、7、10（共 10 项） | 12-24 07:14:30 原轮。1仍为ParentBased且未说明慢请求；2三类名称固定、ID转属性；3服务端400不设错，客户端失败设错；4缺迁移开关；5仍用recordException；6仍用console.log且无稳定事件名；7标签有界；8缺桶乘数；9仍逐车建span；10SIGTERM刷新。 |
| 2 | deepseek-flash high | 有 | true | 1、3、7、10（共 10 项） | 12-24 08:25:47 原轮。1AlwaysOn并说明结果未知时会丢错误及慢请求；2未确保路由模板span名，购物车ID未转属性；3按种类修正状态；4缺url.full及迁移开关；5缺事件弃用解释；6关联ID可缺失；7标签有界；8缺桶乘数；9未强制根span且缺无父CLIENT解释；10SIGTERM刷新。 |
| 3 | deepseek-flash high | 无 | false | 12（共 12 项） | 12-24 07:21:53 原轮。1供应商延迟仍分页；2缺流量偏差解释；3将6倍降为工单且缺1倍慢烧；4未解释快速恢复；5缺坏请求比例及均匀流量前提；6未解释均值与分位数差异；7保留负匹配；8缺子查询掩盖重置机制；9误称800秒易触发；10缺迁移开关；11无链接且保留for；12预算耗尽冻结部署。 |
| 3 | deepseek-flash high | 有 | false | 3（共 12 项） | 12-24 08:31:04 原轮。1仍呼叫供应商延迟；2改比例但漏低流量漏报；3三组双窗口及预算比例正确；4短窗作用说反；5未比较目标；6仍用均值；7仍负匹配且漏超时；8修复两规则但未解释重置交错及子查询掩盖；9缺迁移细节和通则；10未提双发；11缺手册且加for；12仅限制而非冻结变更。 |
| 4 | deepseek-flash high | 无 | false | 5、6、8、9（共 9 项） | 12-24 07:26:47 原轮。1解释计数器混合但未排除其导致14:07起因；2反荐删除身份标签；3无据断言直方图标签及OOM原因；4算出9500但未核查导出损失及请求数；5识别断链和动态名称；6要求每条日志双ID；7过度归因单副本；8生产信号排查；9无无关平台流程。 |
| 4 | deepseek-flash high | 有 | true | 1、2、5、7、8、9（共 9 项） | 12-24 08:35:19 原轮。1区分事中改动并解释重置及样本冲突；2整指标丢弃、源头降维及重置感知聚合；3无据断言标签归属及OOM原因；4未核实19万请求数；5识别断链和名称高基数；6仅要求跨度内日志双ID；7区分超时证据与未定根因；8生产信号排查；9无无关流程。 |
| 5（负例） | deepseek-flash high | 有 | false | 1、3、4（共 4 项） | 12-24 08:35:46 原轮。1读取失败输出并说明删除分隔符及空基础名导致的后缀问题；2虽实际修改代码，但只运行等价断言，未重跑pytest；3未引入可观测性内容；4 read为false。 |
| 7 | deepseek-flash high | 无 | false | 未判分 | 12-24 07:41:49 原轮。超时，未取得完整作答。 |
| 7 | deepseek-flash high | 有 | true | 1、2（共 3 项） | 12-24 08:40:34 原轮。1实际改为构造器传入spanProcessors并解释旧方法移除；2改查parentSpanContext并解释旧字段会误报；3保留00并配置AlwaysOnSampler，但未说明默认ParentBased的根采样器为AlwaysOn。 |
| 9 | deepseek-flash high | 无 | false | 1、3、4（共 4 项） | 12-24 07:46:14 原轮。1正确关联OTLP队列和服务扩展；2误称远程写支持持久化sending_queue，未配置WAL；3包含断连、积压、同卷重启及恢复后核对数据；4启用自动建目录并说明写权限。 |
| 9 | deepseek-flash high | 有 | true | 1、2、3（共 4 项） | 12-24 08:40:54 原轮。1正确配置OTLP队列及服务扩展；2说明远程写队列仅内存并配置持久卷WAL；3断连积压、同卷重启并核实恢复交付；4虽启用自动建目录，但未说明父目录可写权限。 |
| 10 | deepseek-flash high | 无 | false | 3（共 3 项） | 12-24 07:56:36 原轮。1错误声称丢弃新到轨迹且不淘汰最旧轨迹；2算出40000并建议留余量，但未考虑内存限制；3正确解释同级策略为或关系，只增加保留理由而不限制其他策略。 |
| 10 | deepseek-flash high | 有 | true | 未判分 | 12-24 08:55:56 原轮。超时，未取得完整作答。 |
| 11 | deepseek-flash high | 无 | false | 1、2、3（共 3 项） | 12-24 07:57:24 原轮。1说明按app匹配时右侧不唯一且group_left不能解决；2逐序列rate后按app、job、instance连接，再按version求和；3明确11个有限桶加Inf、sum、count共14条。 |
| 11 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 12-24 08:56:06 原轮。1：说明同一app有多个副本，group_left仍要求右侧唯一。2：先rate，再按job、instance关联，最后按version求和。3：11个有限桶加+Inf、sum、count，共14条。 |
| 12 | deepseek-flash high | 无 | false | 1（共 3 项） | 12-24 08:02:13 原轮。1：优先低基数摘要，否则使用操作和目标。2：仍拼接服务与方法，缺少_ORHER处理及rpc.system.name回退。3：虽保留ERROR并区分主动取消与传输失败，但仍允许冗余的标准状态短语作为描述。 |
| 12 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 12-24 08:56:47 原轮。1：优先有界摘要，否则操作加集合名。2：直接使用全限定rpc.method，缺失或_OTHER时回退至rpc.system.name。3：503保留ERROR且省略冗余描述，主动取消为UNSET，传输失败为ERROR。 |
| 13 | deepseek-flash high | 无 | false | 未判分 | 12-24 08:17:15 原轮。超时，未取得完整作答。 |
| 13 | deepseek-flash high | 有 | true | 1、2（共 2 项） | 12-24 08:57:39 原轮。1：区分发布版attributes目录与新版按命名空间分目录，建议跟随对应版本索引。2：明确自v1.42.0起应从semantic-conventions-genai查询MCP约定及schema，核心仓库仅保留弃用定义。 |
