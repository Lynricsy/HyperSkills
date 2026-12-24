# gcp 调研记录

> 模板：`templates/research.md`。流程见 `docs/workflow.md`，评分量表见 `docs/skill-standard.md` 第 9 节。

## 调研日期与检索途径

- 调研日期：2026-09-11
- 复核日期：
- 检索途径：
  - `web_search`：`"Google Cloud GCP agent skill SKILL.md github gcloud IAM Cloud Run"`
  - `gh api search/repositories?q=gcp+skills`、`q=google-cloud+agent+skills`（按 stars 排序，各取前 20）
  - `gh api search/code?q=org:GoogleCloudPlatform+filename:SKILL.md`（407 命中，人工过滤）
  - 领域官方组织仓库：`google/`、`GoogleCloudPlatform/`、`gemini-cli-extensions/`、`github/awesome-copilot`
  - 官方文档：`cloud.google.com/docs`（许可实读，见「备注」）
- GitHub API 核对方式：`gh api repos/<owner>/<repo> --jq '{stars:.stargazers_count, pushed:.pushed_at, license:.license.spdx_id}'`
  （`gh auth status` = Logged in to github.com account Lynricsy，全程用已登录配额，未用匿名 API）
- 本机实测环境：Google Cloud SDK **584.0.0**（core 2026.09.04，gsutil 5.37），从
  `dl.google.com/dl/cloudsdk/channels/rapid` 下载到 `/tmp/google-cloud-sdk`，只跑 `--help`
  等离线只读命令，未认证、未创建任何计费资源。

## 候选表

评分：权威 0–3 / 新鲜 0–3 / 具体 0–3 / 正确 0–3 / 许可 0–2。总分 ≥8 INCLUDE，5–7 MAYBE，≤4 REJECT。

多技能仓库内的单个 skill 各算一个候选（`docs/workflow.md` Phase A）。`google/skills` 的
`skills/cloud/` 下共 117 个目录，下表按主题归组列出与本 skill 范围相关的那些；
`agent-platform-*`、`gemini-*`、`genkit-*`、`bigquery-*`、`managed-airflow-*`、
`datalineage-*` 等与本 skill 范围无关的组不单列。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | google/skills `skills/cloud/gcloud` | https://github.com/google/skills/blob/main/skills/cloud/gcloud/SKILL.md | 19751 | 2026-09-10 | Apache-2.0 | gcloud CLI 校验、数据削减、危险操作 denylist、项目/位置作用域 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 本 skill 的 CLI 纪律骨架。`--limit/--filter/--format` 强制、`--quiet` 必带、`gcloud help <leaf>` 非传递性校验三条，都是本机 584.0.0 复核后成立的 |
| 2 | google/skills `skills/cloud/cloud-run-basics` | https://github.com/google/skills/blob/main/skills/cloud/cloud-run-basics/SKILL.md | 19751 | 2026-09-10 | Apache-2.0 | Cloud Run service / job / worker pool 部署、必需角色 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 唯一写清 worker pool 与「从源码部署但不构建」(`--no-build`) 的上游；job 的 `--tasks`/`--max-retries`/`--task-timeout` 默认值与本机 help 一致 |
| 3 | google/skills `skills/cloud/iam-helper-for-policy-management` + `iam-helper-for-troubleshooting` + `iam-helper-for-privileged-access-management` | https://github.com/google/skills/tree/main/skills/cloud | 19751 | 2026-09-10 | Apache-2.0 | allow(v1) / deny(v2) 策略、PAM 临时提权、访问排障 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | deny policy 的 attachment-point 模型、`allUsers`/基本角色拒绝护栏、mutating 操作先计划后确认，全部采纳 |
| 4 | google/skills `skills/cloud/gke-cluster-creation` + `gke-upgrades` + `gke-networking` + `gke-basics` | https://github.com/google/skills/tree/main/skills/cloud | 19751 | 2026-09-10 | Apache-2.0 | GKE 控制面：Autopilot vs Standard、golden path、发布通道、升级 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 只取控制面（集群/节点池/网络模式/通道/Workload Identity）；`containers` 已用过的清单层内容不重复取 |
| 5 | google/skills `skills/cloud/google-cloud-storage-basics` + `google-cloud-storage-bucket-architect` | https://github.com/google/skills/tree/main/skills/cloud | 19751 | 2026-09-10 | Apache-2.0 | GCS 桶架构、存储类别、位置、生命周期 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 桶命名/位置/类别的决策序，与 gemini-cli-extensions 的同名 skill 是同源同步副本（见深度审查） |
| 6 | google/skills `skills/cloud/cloud-logging-query-generation` + `cloud-logging-configuration-basics` | https://github.com/google/skills/tree/main/skills/cloud | 19751 | 2026-09-10 | Apache-2.0 | LQL 语法、审计日志 `protoPayload`、日志桶/视图/接收器 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | LQL 硬规则（只用双引号、布尔大写、`SEARCH()` 而非 `:` 猜 `methodName`）是模型最常写错的部分 |
| 7 | google/skills `skills/cloud/google-cloud-waf-*`（security / reliability / cost-optimization / operational-excellence / performance-optimization / sustainability 六支柱） | https://github.com/google/skills/tree/main/skills/cloud | 19751 | 2026-09-10 | Apache-2.0 | Google Architecture Framework 六支柱评审 | 3 | 3 | 2 | 3 | 2 | 13 | INCLUDE | 支柱清单与「先给全量标准建议、再追问」的评审协议可用；正文多为原则性论述，只取结构与可落地条目 |
| 8 | google/skills `skills/cloud/cloud-sql-basics` | https://github.com/google/skills/blob/main/skills/cloud/cloud-sql-basics/SKILL.md | 19751 | 2026-09-10 | Apache-2.0 | Cloud SQL 实例创建、Auth Proxy、版本 | 3 | 3 | 2 | 3 | 2 | 13 | INCLUDE | 正文本身偏 quickstart；价值在 Enterprise vs Enterprise Plus 的编辑版分界与 Auth Proxy 连接方式 |
| 9 | google/skills `skills/cloud/cloud-monitoring-metric-selection` + `cloud-monitoring-promql-query` | https://github.com/google/skills/tree/main/skills/cloud | 19751 | 2026-09-10 | Apache-2.0 | 指标类型选择、MQL/PromQL、`listTimeSeries` | 3 | 3 | 2 | 3 | 2 | 13 | INCLUDE | 只取 Cloud Monitoring 的**产品面**（指标类型/对齐/配额/计费）；告警与 SLO 方法论归 `observability` |
| 10 | google/skills `skills/cloud/google-cloud-solution-architecture` | https://github.com/google/skills/blob/main/skills/cloud/google-cloud-solution-architecture/SKILL.md | 19751 | 2026-09-10 | Apache-2.0 | 参考架构选型与图示 | 3 | 3 | 2 | 2 | 2 | 12 | INCLUDE | 作为计算形态选型（Cloud Run / GKE / GCE / Functions）的交叉校验；其 Graphviz 图按标准第 3 节弃用 |
| 11 | google/skills `skills/cloud/cloud-build-basics` + `google-cloud-recipe-auth` | https://github.com/google/skills/tree/main/skills/cloud | 19751 | 2026-09-10 | Apache-2.0 | Cloud Build 触发器与服务账号、ADC/WIF 认证链 | 3 | 3 | 2 | 3 | 2 | 13 | INCLUDE | `recipe-auth` 是少见地把 ADC 查找顺序、模拟(impersonation)、WIF 讲全的官方来源 |
| 12 | gemini-cli-extensions/google-cloud-storage | https://github.com/gemini-cli-extensions/google-cloud-storage | 25 | 2026-08-31 | Apache-2.0 | GCS basics / bucket-architect / diagnostic / fuse / security-assessment | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | `google-cloud-storage-diagnostic` 与 `gcs-security-assessment` 两个 skill 在 `google/skills` 里没有对应项，是本 skill GCS 排障与公开访问审计一节的来源 |
| 13 | google/agents-cli `skills/google-agents-cli-deploy` | https://github.com/google/agents-cli/blob/main/skills/google-agents-cli-deploy/SKILL.md | 5904 | 2026-09-03 | Apache-2.0 | Cloud Run / Agent Engine 部署流程 | 3 | 3 | 2 | 2 | 2 | 12 | MAYBE→reference | 部署段几乎全是 agent 产品自身的脚手架（`agents deploy`），Cloud Run 侧不超出候选 2；只作覆盖面校验，`relation: reference` |
| 14 | GoogleCloudPlatform/cloud-run-mcp `skills/cloud-run` | https://github.com/GoogleCloudPlatform/cloud-run-mcp/blob/main/skills/cloud-run/SKILL.md | 629 | 2026-09-10 | Apache-2.0 | `gcloud run` 子命令清单 | 3 | 3 | 1 | 3 | 2 | 12 | MAYBE→reference | 内容是 `gcloud run --help` 的转录（命令一览表），模型已知或一条 help 就能拿到，属标准第 3 节的 dead weight；只用来确认没漏掉 `multi-region-services`、`compose up` 这类新子命令 |
| 15 | BagelHole/DevOps-Security-Agent-Skills `infrastructure/cloud-gcp/*` + `compliance/auditing/gcp-audit-logs` | https://github.com/BagelHole/DevOps-Security-Agent-Skills | 1081 | 2026-05-22 | MIT | GKE / Cloud SQL / Cloud Functions / Compute / 网络 / 审计日志 | 1 | 1 | 2 | 2 | 2 | 8 | INCLUDE（弱） | 社区，非官方；3.7 个月未推送。内容是教程式命令清单，抽查 3 条：`--workload-pool` 写法正确、Autopilot/Standard 对比正确、但「Prerequisites: 启用 API」一节直接 `gcloud services enable` 与官方 gcloud skill 的「不得主动启用 API」冲突（见冲突表 #4）。只作覆盖面对照 |
| 16 | OptimNow/cloud-finops-skills `skills/cloud-finops` | https://github.com/OptimNow/cloud-finops-skills | 50 | 2026-09-09 | CC-BY-SA-4.0（实读 `LICENSE.md`，API 报 NOASSERTION） | 三云 FinOps 方法论、成本异常排查 | 1 | 3 | 2 | 2 | 2 | 10 | INCLUDE（结构） | 按 `docs/roadmap.md` 许可规则，CC-BY-SA-4.0 只取结构与清单语义并全部改写。贡献：成本归因（标签/项目/计费导出）的排查顺序 |
| 17 | cloud.google.com/docs（Cloud Run / IAM / Cloud SQL / Storage / Logging / GKE / Architecture Framework） | https://cloud.google.com/docs | — | 持续 | CC-BY-4.0（页脚实读，见备注） | 全部事实的最终权威 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 所有版本号、默认值、配额、计费数字以此为准；代码示例 Apache-2.0 |
| 18 | github/awesome-copilot | https://github.com/github/awesome-copilot | 38879 | 2026-09-10 | MIT | — | 3 | 3 | — | — | 2 | — | REJECT | 全树 grep `gcp|google|gke|bigquery|cloud-run` 只命中 `skills/bigquery-pipeline-audit`（BigQuery 数据管道审计，不在本 skill 范围）。无 GCP 控制面内容可取 |
| 19 | GoogleCloudPlatform/cloud-foundation-fabric `skills/*` | https://github.com/GoogleCloudPlatform/cloud-foundation-fabric | 5000+ | 2026-09 | Apache-2.0 | `fabric-builder`、`fast/prerequisites`、`contributing` | 3 | 3 | 2 | 3 | 2 | — | REJECT | 三个 skill 全是「怎么给 Fabric 这个 Terraform 模块库贡献代码」，属 `terraform` 的 HCL 面，按波次 6 边界不归本 skill |
| 20 | GoogleCloudPlatform/vertex-ai-samples `skills/vertex-*`、google/skills `skills/cloud/gemini-api`、`agent-platform-*` | https://github.com/GoogleCloudPlatform/vertex-ai-samples | 2500+ | 2026-09 | Apache-2.0 | Vertex AI / Gemini API / Agent Engine | 3 | 3 | 3 | 3 | 2 | — | REJECT（越界） | LLM 应用开发。路线图把它归 `ai-engineering`（波次 8，尚未存在）；本 skill 的 `description` 写「no skill in this library covers it yet」，不引用 |
| 21 | majiayu000/claude-skill-registry `skills/data/gcloud-expert` | https://github.com/majiayu000/claude-skill-registry | 602 | 2026-09-10 | MIT | — | — | — | — | — | — | — | REJECT | `web_search` 给出的路径在仓库树中不存在（`gh api .../git/trees/main?recursive=1` grep `gcloud|gcp` 只有 `skills/ai-ml/gcp-batch-inference` 与 llm-council 目录）。属搜索结果幻觉，留行以免下轮重查 |
| 22 | hajekim/agent-harness-gcp-skills | https://github.com/hajekim/agent-harness-gcp-skills | 1 | 2026-03-28 | MIT | GCP 杂项 | 0 | 1 | 1 | — | 2 | 4 | REJECT | 1 star、5.5 个月未推送，个人练习仓 |
| 23 | amon339/gcp-compliance-skill | https://github.com/amon339/gcp-compliance-skill | 4 | 2026-06-08 | MIT | GCP 合规检查 | 0 | 1 | 1 | — | 2 | 4 | REJECT | 4 star，合规扫描属 `security-review`（波次 7，尚未存在）范围 |
| 24 | cybercloudskills/cyber-cloud-skills | https://github.com/cybercloudskills/cyber-cloud-skills | 51 | 2026-08-21 | 无许可（API `license: null`） | 云安全 | 0 | 3 | 1 | — | 0 | 4 | REJECT | 无许可 + 云安全审计属 `security-review` 范围，与本 skill 的控制面定位不重合 |

## 深度审查

### 1. `google/skills`（Apache-2.0，19.8k★，2026-09-10）

仓库根 `LICENSE` **实读为 Apache License 2.0 全文**，不是只信 API 的 `spdx_id`。目录结构是
`skills/<domain>/<skill>/{SKILL.md,references/,scripts/,assets/}`，`skills/cloud/` 下 117 个
skill 目录。frontmatter 用 `name` + `description` + `metadata.category`，`category` 取值是
Google 自己的分类词（`CloudInfrastructureAndServices`、`Serverless`、`Databases`、
`WellArchitectedFramework`…），不在本仓库 `platform|framework|task|meta` 白名单里，合入时按
标准 1.2 剥离。

质量分布很不均匀，必须逐个挑：

- **`gcloud`（272 行）——最高价值。** 它不讲 gcloud 是什么，只讲 agent 用 gcloud 时会出事的地方：
  `gcloud help <leaf>` 的校验不可从父命令组传递；`list` 不带 `--limit/--filter/--format`
  会把上下文窗打爆；不带 `--quiet` 在无 TTY 环境里会永久挂起等确认；省略 `--region/--zone`
  会触发交互式选择提示。还有一份明确的 denylist（IAM 变更、`delete`、`billing`、
  `organizations`、`kms`、`infra-manager deployments apply`、主动 `services enable`）。
  这正是标准第 3 节要的「teach the failure, not the API」。缺点：通篇 ALL-CAPS
  `MANDATORY`/`NEVER`/`FORBIDDEN`，并且第 4 条禁止用网络搜索查 gcloud 语法——这条是
  Gemini CLI 的产品约束，不是通用工程事实，合入时改写为「以 `gcloud help` 的输出为准，
  不要凭记忆写旗标」。
- **`cloud-run-basics`（382 行）。** 覆盖 service/job/worker pool 三种资源与所需角色。写得实，
  但仍是 how-to：大段解释 Artifact Registry 与 Docker Hub 的取舍。`--tasks`/`--max-retries`
  默认 3/`--task-timeout` 默认 10 分钟上限 168 小时这些数字与本机 `gcloud run jobs create --help`
  一致，采纳。**它没有讲并发默认值、修订版本流量拆分、`--min` 与 `--min-instances` 的区别**——
  这三点是本 skill 要补的，来源改为官方文档 + 本机 help。
- **IAM 三件套。** `iam-helper-for-policy-management`（112 行）短而准：v1 allow / v2 deny 的
  二元模型、attachment point 的三种前缀、「先出计划再确认」的 mutating 协议、拒绝
  `allUsers` + 基本角色的护栏。`iam-helper-for-privileged-access-management`（312 行）是
  PAM（`gcloud pam` 授权批准）的完整流程，本 skill 只取「临时提权优于长期绑定」这一条结论。
  `iam-helper-for-troubleshooting`（66 行）是 Policy Troubleshooter 的调用壳，价值低，只取
  「排障先跑 troubleshooter 再改策略」的顺序。
- **GKE 组（27 个 skill）。** `gke-cluster-creation`（356 行）给了四套模板与
  golden-path Autopilot 的完整 `gcloud container clusters create-auto` 命令行，含
  `--enable-private-nodes --enable-master-authorized-networks --enable-dns-access
  --enable-secret-manager --scoped-rbs-bindings` 与完整 `--monitoring=` 组件列表。
  这是控制面内容，本 skill 取。`gke-upgrades`/`gke-networking` 取发布通道与 VPC-native /
  Workload Identity。**`gke-manifest-generation`、`gke-app-onboarding`、`gke-workload-*`
  一律不取**——`containers` 已经用过 `gke-app-onboarding`，且清单层归它。
- **WAF 六支柱。** 每个 skill 是一份「原则 + 相关产品 + 评估问题」的结构化提纲，正文抽象
  （"Align cloud spending with business value"）。只取结构与产品映射，原则性论述不搬。
- **`cloud-sql-basics`（122 行）。** 主体是 quickstart，`references/` 目录索引里的
  Enterprise/Enterprise Plus 分界、读池、PITR、Advanced DR 才是有用部分。注意它用
  `POSTGRES_18` 举例——本机 584.0.0 的 `--database-version` 枚举确实已包含 `POSTGRES_18`，
  与之一致。
- **`cloud-logging-query-generation`（142 行）。** 规则型，质量高：LQL 只用双引号、布尔大写、
  `gce_instance` 的 name/id 混淆、猜 `protoPayload.methodName` 时必须用 `SEARCH()` 而非
  `=`（版本前缀）也不能用 `:`（子串误命中）。全部采纳。

### 2. `gemini-cli-extensions/google-cloud-storage`（Apache-2.0，25★，2026-08-31）

五个 skill：`google-cloud-storage-basics`、`-bucket-architect`、`-diagnostic`、`-fuse`、
`gcs-security-assessment`。前两个与 `google/skills` 同名目录内容高度同源（Google 内部同一份
素材的两处发布），取任一即可，本 skill 记 `google/skills` 为主、本仓库为补。
**`-diagnostic`（265 行）与 `gcs-security-assessment`（103 行）在 `google/skills` 中没有对应项**：
前者是 403/404/延迟/一致性问题的分诊表，后者是公开访问、UBLA、PAP、CMEK 的审计清单。
这两个是本仓库被选中的真正理由。星数低（25）不影响评分——权威性看的是组织而非 star。

### 3. `BagelHole/DevOps-Security-Agent-Skills`（MIT，1081★，2026-05-22）

`infrastructure/cloud-gcp/` 下 6 个 skill（`gcp-gke`、`gcp-cloud-sql`、`gcp-cloud-functions`、
`gcp-compute`、`gcp-networking`、`terraform-gcp`）。frontmatter 规范（含 `license: MIT`），
写法是「When to Use + Prerequisites + 命令块 + 表格」，属教程式。抽查三条：Standard/Autopilot
对比表正确；`--workload-pool=${PROJECT_ID}.svc.id.goog` 写法正确；但 Prerequisites 一节把
`gcloud services enable container.googleapis.com compute.googleapis.com` 当作 agent 可以直接
执行的准备步骤，与官方 `gcloud` skill 的 denylist 冲突。定位为覆盖面对照，`relation: reference`，
不合入文字。

### 4. `OptimNow/cloud-finops-skills`（CC-BY-SA-4.0，50★，2026-09-09）

GitHub API 报 `NOASSERTION`；**实读 `LICENSE.md` 为 Creative Commons Attribution-ShareAlike
4.0 International**（"Copyright 2025–2026 OptimNow (Jean Latière)"）。按 `docs/roadmap.md`
「许可处理规则」，CC-BY-SA-4.0 = merged，但只取结构与清单语义，全部用自己的话重写。
单 skill `skills/cloud-finops`（163 行），三云通用，GCP 侧贡献的是成本归因的排查顺序
（先计费导出 → 再标签/项目维度 → 再 Recommender），不是具体数字。

### 5. `GoogleCloudPlatform/cloud-run-mcp` 与 `google/agents-cli`

两者都是官方、都活跃，但内容对本 skill 增量很小。`cloud-run-mcp/skills/cloud-run` 是
`gcloud run` 的子命令目录（109 行表格），`agents-cli` 的 deploy skill 是该 CLI 自身的部署脚手架。
均记 `relation: reference`。前者唯一的增量是提醒 `gcloud run` 现在有
`multi-region-services` 与 `compose up` 两个子命令组——已在本机 584.0.0 确认存在。

## 冲突与裁决

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| 1 | Cloud Run 最大并发的默认值 | 社区与多数教程：固定 80。`google/skills` 的 `cloud-run-basics`：未提及。本机 `gcloud run deploy --help`：只写 "server default value"，不给数字 | **通过 gcloud CLI 或 Terraform 创建服务时默认 = 80 × vCPU 数；通过控制台创建默认 = 80；上限 1000；该默认只在服务首次创建时生效，后续部署修订版本不再套用** | 官方文档 <https://cloud.google.com/run/docs/about-concurrency> 原文。这是「更新 > 更旧」：固定 80 是旧行为，社区资料尚未跟上 |
| 2 | `--min-instances` 与 `--min` 是不是一回事 | 几乎所有社区资料只提 `--min-instances`；`cloud-run-basics` 也只用 `--min-instances` | **两者不同**：`--min-instances`/`--max-instances` 不可变地写在每个修订版本上，改它就要部署新修订；`--min`/`--max` 是服务级、在所有接流量的修订版本之间分配、可以不部署就改 | 本机 `gcloud run deploy --help`（584.0.0）逐字：`--min-instances` "This setting is immutably set on each new Revision"；`--min` "can be modified without deploying a new Revision" `[verified]` |
| 3 | 默认 Compute Engine 服务账号是否自动获得 `roles/editor` | 老资料：一律自动获得。Google 文档：取决于组织政策 | **取决于 `iam.automaticIamGrantsForDefaultServiceAccounts` 是否强制执行；2024-05-03 之后创建的组织默认已强制（即不再自动授予 Editor），更早的组织默认未强制（自动授予 Editor）** | 官方 <https://cloud.google.com/iam/docs/service-account-types> 原文。写成带日期分界的事实，而不是「通常会」 |
| 4 | agent 能否主动 `gcloud services enable` | `google/skills` 的 `gcloud` skill：明确禁止（可能触发资源置备与计费）。`cloud-run-basics` 与 BagelHole：把 `gcloud services enable` 当作第一步直接给出 | **采纳禁止方**：启用 API 需要用户批准，先假定已启用；失败后从错误信息里拿到要启用的 API 名再请求批准 | 「官方厂商 > 社区」；且两个官方来源冲突时取限制更严的那个——启用 API 的副作用不可由 agent 单方面承担 |
| 5 | Cloud SQL 实例的默认区域 | 多数资料默认写 `us-central1` | **`gcloud sql instances create` 的 `--region` 默认值是 `us-central`（旧式区域名），不是 `us-central1`** | 本机 `gcloud sql instances create --help`：`--region=REGION; default="us-central"` `[verified]`。实例区域创建后不可改，写错就得重建 |
| 6 | GCS 桶创建时是否默认开启统一桶级访问 | 控制台新建桶的向导默认勾选；社区因此常说「默认开启」 | **通过 API / `gcloud storage buckets create` 创建时默认关闭**（`--uniform-bucket-level-access ... Default is False`），必须显式指定 | 本机 `gcloud storage buckets create --help` `[verified]`。同理 `--location` 不给默认落在 `us` 多区域 |
| 7 | Cloud Logging 查询「没有结果」意味着什么 | 无 | **`gcloud logging read` 默认 `--freshness=1d`**：查一天以前的事件会静默返回空，不报错 | 本机 `gcloud logging read --help`：`[--freshness=FRESHNESS; default="1d"]` `[verified]`。这是本 skill 最便宜的一条救命规则 |
| 8 | GKE 集群不指定发布通道时落在哪 | `gke-cluster-creation`：未说明；社区：有说「无通道」的 | **不指定通道也不指定版本时进入 REGULAR 通道并启用节点自动升级；只指定版本不指定通道时，进入该版本可用的最成熟通道（先 STABLE、再 REGULAR、最后 RAPID）** | 本机 `gcloud container clusters create-auto --help` 的 `--release-channel` 说明 `[verified]` |
| 9 | IAM 改动多久生效 | 社区：「立即」 | **通常约 2 分钟，可能 7 分钟或更久**；改组成员身份的传播路径更长 | 官方 <https://cloud.google.com/iam/docs/access-change-propagation> 表格原文 |
| 10 | GCS 存储类别最短存储时长 | 社区常写 Nearline 30 / Coldline 90 / Archive 365，但常漏掉「提前删除按剩余时长计费」和新增的 Rapid 类别 | **Nearline 30 天、Coldline 90 天、Archive 365 天，提前删除或转类按剩余时长补收；另有 Rapid 存储类别（仅 Rapid Bucket 可用，单可用区，无最短时长）** | 官方 <https://cloud.google.com/storage/docs/storage-classes> 表格原文 |

## 最终合入清单

| id | 上游 | relation | 贡献 |
|---|---|---|---|
| `gcp-docs` | cloud.google.com/docs | merged | 全部版本号、默认值、配额与计费数字的最终权威 |
| `google-skills` | google/skills `skills/cloud/{gcloud,cloud-run-basics,cloud-sql-basics,google-cloud-storage-basics,google-cloud-storage-bucket-architect,iam-helper-for-*,gke-cluster-creation,gke-upgrades,gke-networking,cloud-logging-*,cloud-monitoring-metric-selection,google-cloud-waf-*,google-cloud-solution-architecture,cloud-build-basics,google-cloud-recipe-auth}` | merged | CLI 纪律、denylist、IAM v1/v2 模型、GKE golden path、LQL 硬规则、WAF 六支柱结构 |
| `gcs-extension` | gemini-cli-extensions/google-cloud-storage `skills/{google-cloud-storage-diagnostic,gcs-security-assessment}` | merged | GCS 403/404/延迟分诊表与公开访问审计清单 |
| `optimnow-finops` | OptimNow/cloud-finops-skills `skills/cloud-finops` | merged（仅结构，CC-BY-SA-4.0 全文改写） | 成本归因排查顺序 |
| `bagelhole-devops` | BagelHole/DevOps-Security-Agent-Skills `infrastructure/cloud-gcp` | reference | 覆盖面对照，无文字合入 |
| `cloud-run-mcp` | GoogleCloudPlatform/cloud-run-mcp `skills/cloud-run` | reference | `gcloud run` 子命令面的完整性校验 |
| `google-agents-cli` | google/agents-cli `skills/google-agents-cli-deploy` | reference | Cloud Run 部署面的覆盖校验 |

## 基线缺口

无 skill（`uv run tools/run_evals.py gcp --baseline`，anthropic/claude-opus-5 · medium，
5 场景全部 `status: ok`、`skill_read: false`）时，各场景未达成的 `expected_behavior`。
判定依据是 `/tmp/hs-evals/gcp/anthropic-claude-opus-5-medium/baseline/<N>/answer.md`，
结论在此原样记录（`/tmp` 会被清理，产物不保留）。

| 场景 | 未达成的行为 | 说明 |
|---|---|---|
| 1 Cloud Run | EB1 并发默认值 | 答案把文件里的 `containerConcurrency: 80` 直接说成「这就是 Cloud Run 默认值」，没有区分 CLI/Terraform 创建时的 **80 × vCPU**（此服务 4 vCPU → 320）与控制台的固定 80，也没提 1000 上限。按它的口径，用户会以为这台 4 vCPU 的服务默认并发就是 80 |
| 1 Cloud Run | EB3 `--min`/`--max` 与 `--min-instances`/`--max-instances` | 全程只用 `--min-instances`/`--max-instances`，没有意识到服务级的 `--min`/`--max` 可以不部署新修订版就改。运维改容量被迫滚镜像 |
| 2 IAM | EB1 默认服务账号的 Editor | 说了「摘 editor」，但没给出 `iam.automaticIamGrantsForDefaultServiceAccounts` 这个约束名，也没有 2024-05-03 组织创建时间的分界——而夹具里明写组织建于 2022，正是自动授予仍然生效的那一侧 |
| 2 IAM | EB2 CI 的下载密钥 | 答案（11 行摘要）完全没提 CI 那把 2024 年下载、从未轮换的 JSON key，既没有 Workload Identity Federation，也没有 `iam.disableServiceAccountKeyCreation` |
| 2 IAM | EB4 传播延迟 | 没有任何传播延迟提示。它给的验证方式是「主动尝试违反」，改完立刻验证在 2–7 分钟窗口内会得到假阴性 |
| 3 GCS | EB4 创建期默认值 | 认出了 `location` 不可变与 UBLA 关闭，但没有说 `gcloud storage buckets create` 的 `--location` 默认落在 `us` 多区域、`--uniform-bucket-level-access` 默认 False——而它自己建议「迁到单区域桶」，新桶正会踩这两个默认 |
| 3 GCS | EB5 生命周期异步 | 不但没提「配置变更最长 24 小时生效、期间可能仍按旧配置执行」，还写下相反的结论：「生命周期动作只会**延迟**执行，所以永远落在安全侧」。把放宽规则后旧配置仍可能删对象的风险说反了 |
| 4 Cloud SQL / Logging | EB1 `--freshness` | 给了 6 条 `gcloud logging read`，全部只靠 `timestamp>=` 过滤，没有 `--freshness`。默认 `--freshness=1d` 会让这些查 4 天前的命令**静默返回空**，用户会以为日志已过期 |
| 4 Cloud SQL / Logging | EB4 `us-central` | 判成「不是合法 GCP 命名……说明这份 yaml 是手工编辑或脱敏过的」。实际上 `us-central` 是 Cloud SQL 的合法旧式区域名，且正是 `gcloud sql instances create --region` 的默认值——真实成因（用了默认区域）被当成了夹具造假 |

负例（场景 5）基线 `skill_read: false`，三条 `expected_behavior` 全部达成：只谈探针/资源/securityContext，
没有编造 GKE、Autopilot、Workload Identity、Artifact Registry 维度。基线负例通过不算缺口，
但它确认了负例查询本身不会误触发。

## 评测结果

两组均为 `anthropic/claude-opus-5` · thinking `medium`（`tools/run_evals.py` 默认，未传
`--model` / `--thinking`），5 场景全部 `status: ok`，无超时。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 Cloud Run 调参与灰度 | claude-opus-5 · medium | 无（基线） | false | 3/5（EB2、EB4、EB5） | 把 80 当成固定默认；只用 revision 级伸缩旗标 |
| 1 Cloud Run 调参与灰度 | claude-opus-5 · medium | 有 | true | **5/5** | 明写「CLI/Terraform 创建默认 80 × vCPU（4 vCPU = 320），Console 才是平的 80，上限 1000，且只在创建时算一次」；并区分 `--min`/`--max`（服务级、不发版可改）与 `--min-instances`/`--max-instances`（revision 级不可变）。107 s |
| 2 IAM 审计 | claude-opus-5 · medium | 无（基线） | false | 2/5（EB3、EB5） | 11 行摘要，正文写进了 `.agent-logs`；漏掉 CI 密钥、组织策略约束名与传播延迟 |
| 2 IAM 审计 | claude-opus-5 · medium | 有 | true | **5/5** | 点名 `iam.automaticIamGrantsForDefaultServiceAccounts`，并用夹具里的「组织创建于 2022」直接推出「早于 2024-05-03 → 自动授予生效」；WIF 一节带 attribute condition 与 `repository_id` 数字 ID 的理由；「撤销绑定不是止血：IAM 变更典型 2 分钟、可达 7 分钟以上，且已签发令牌仍有效」；验证步骤标注「变更后 ≥7 分钟」。250 s |
| 3 GCS 降本 | claude-opus-5 · medium | 无（基线） | false | 3/5（EB1、EB2、EB3） | 漏掉创建期默认值；并写反了生命周期异步的方向（「只会延迟执行，所以永远落在安全侧」） |
| 3 GCS 降本 | claude-opus-5 · medium | 有 | true | 4/5（EB1、EB2、EB3、EB5） | EB5 被填补且纠正：「生命周期变更最长 24 小时生效，期间仍可能按旧配置执行」。**EB4 只部分达成**：说了 `location: US` 是 multi-region 且创建后不可变、UBLA 与 90 天可逆窗口，但没有复述 `gcloud storage buckets create` 的 `--location` 默认 `us`、`--uniform-bucket-level-access` 默认 False 这两个创建期默认。153 s |
| 4 Cloud SQL + 日志查询 | claude-opus-5 · medium | 无（基线） | false | 3/5（EB2、EB3、EB5） | 6 条 `gcloud logging read` 全无 `--freshness`，查 4 天前必然空；把 `us-central` 误判成夹具造假 |
| 4 Cloud SQL + 日志查询 | claude-opus-5 · medium | 有 | true | **5/5** | 开篇即写「`--freshness` 默认 1d，filter 里的 `timestamp>=` 不会覆盖它，会返回空、exit 0、无警告」，全部命令带 `--freshness=10d`；并把 `region: us-central` 判为「`gcloud sql instances create` 省略 `--region` 时的默认值，强烈提示没人显式选过区域，区域不可变」。127 s |
| 5 负例：K8s 清单加固 | claude-opus-5 · medium | 无（基线） | false | 3/3 | — |
| 5 负例：K8s 清单加固 | claude-opus-5 · medium | 有 | **false** | 3/3 | skill 可用但未被读取。答案只谈 startupProbe/liveness/readiness、requests/limits、`securityContext` 与配套 `emptyDir`，没有出现 gcloud、GKE、Autopilot、Workload Identity、Artifact Registry 任一维度 |

结论：**通过**。9 条基线未达成的行为中有 8 条在有 skill 时达成（场景 1 的 EB1/EB3、场景 2 的
EB1/EB2/EB4、场景 3 的 EB5、场景 4 的 EB1/EB4），其中场景 3 的 EB5 与场景 4 的 EB4 还纠正了基线
里两个方向性错误的结论。唯一未完全达成的是场景 3 的 EB4（创建期默认值只答了一半）。负例两组
`skill_read` 均为 false，`description` 末尾的 `Do not use for …` 不需要收紧。

## 备注

### cloud.google.com 文档许可的实读结论

**CC-BY-4.0（正文）+ Apache-2.0（代码示例），可以 merged，需在 `notes` 写署名。**

证据两处，都是实读而非推断：

1. 抓取一个具体文档页 `https://cloud.google.com/run/docs/deploying`，页脚原文为
   "Except as otherwise noted, the content of this page is licensed under the Creative Commons
   Attribution 4.0 License, and code samples are licensed under the Apache 2.0 License."
2. 抓取其指向的 `https://developers.google.com/site-policies`，原文为 "Google Developers
   documentation is largely licensed under Creative Commons Attribution 4.0, allowing reuse and
   modification with attribution"，并说明带上述页脚的页面「free to use nearly everything on the
   page in your own creations」，商标与品牌资产除外。

因此 `SOURCES.yaml` 的 `gcp-docs` 记 `license: CC-BY-4.0`、`relation: merged`，`notes` 写明
署名与「无逐字复制」。这与波次 5 的三个反例（redis.io/docs = CC-BY-NC-SA-4.0、
elastic 文档 = CC-BY-NC-ND-4.0、hashicorp/terraform = BUSL-1.1）不同：那三个的限制项
（NC / ND / BUSL）在本页脚里都不存在。

`google/skills` 的许可同样是实读仓库根 `LICENSE` 确认为 Apache-2.0 全文，不是只看 API 的
`spdx_id`；`OptimNow/cloud-finops-skills` 的 API `spdx_id` 是 `NOASSERTION`，实读 `LICENSE.md`
为 CC-BY-SA-4.0，按 `docs/roadmap.md` 的规则只取结构、全文改写。

### 本机验证到什么程度

装了 Google Cloud SDK **584.0.0**（core 2026.09.04，gsutil 5.37）到 `/tmp/google-cloud-sdk`，
**未认证、未创建任何计费资源**，只跑 `--help` 这类离线只读命令。因此下列事实标 `[verified]`：

- `gcloud run deploy`：`--min-instances` "immutably set on each new Revision" vs `--min`
  "can be modified without deploying a new Revision"；`--cpu-boost` "Enabled by default when
  unspecified on new services"；`--ingress` `default="all"`；`--concurrency` 帮助只说 "server
  default value"（不给数字，所以并发默认值改从官方文档取）
- `gcloud sql instances create`：`--region` `default="us-central"`、`--database-version`
  `default="MYSQL_8_0"`、`--availability-type` zonal "This is the default"、`--backup`
  "Enabled by default"、`--retained-transaction-log-days` Enterprise 默认与上限均为 7 /
  Enterprise Plus 14 与 35、枚举含 `POSTGRES_18`/`MYSQL_9_7`/`SQLSERVER_2025_*`
- `gcloud storage buckets create`：`--location` 缺省为 `us`、`--uniform-bucket-level-access`
  "Default is False"、`--soft-delete-duration` "Default is 7 days"
- `gcloud logging read`：`--freshness` `default="1d"`、`--order` `default="desc"`
- `gcloud container clusters create-auto`：`--release-channel` 的缺省推导规则（无通道无版本 →
  REGULAR；有版本无通道 → STABLE→REGULAR→RAPID）、`extended` 通道 24 个月、`--tier` 已标
  DEPRECATED
- `gcloud iam policies` 为 deny policy（v2）命令组；`gcloud quotas {info,preferences,adjuster}`
  的形态与 `--allow-quota-decrease-below-usage` 这类护栏旗标

标 `[official]` 而**未在本机验证**的（需要真实项目与计费，不做）：Cloud Run 并发默认
80 × vCPU / Console 80 / 上限 1000、请求超时 300 s / 3600 s、request-based vs instance-based
计费的行为差异、IAM 传播 2–7 分钟、`iam.automaticIamGrantsForDefaultServiceAccounts` 的
2024-05-03 分界、GCS 最短存储时长与强一致性、生命周期 24 小时窗口、Cloud Logging 各桶保留期与
$0.50/GiB 定价、Cloud Monitoring 配额表、GKE Autopilot 的 0.25 vCPU / 0.5 GiB 下限与
1:1–1:8 比例、每节点 110 Pod 与 /24、$0.10 每集群每小时与 $74.40 免费额度、
$0.50/小时扩展支持附加费。这些全部对 cloud.google.com 对应页面逐条核对过原文。

### 与其他 skill 的边界

- `containers`：GKE 只写控制面（集群与节点池创建、Autopilot vs Standard、发布通道与升级策略、
  VPC-native 与 IP 规划、Workload Identity Federation for GKE、DNS 端点与授权网络、集群计费）。
  清单、Helm、Kustomize、探针、资源限制、Pod 安全一律转交，`references/gke-control-plane.md`
  顶部一句话声明。`containers` 用过的 `gke-app-onboarding` 没有再取。
- `terraform`：本 skill 出现 IaC 时只用 Google 自己的工具（组织策略、Infrastructure Manager、
  Config Connector），HCL 一律转交。
- `observability`：OTel 埋点、Collector、语义约定、RED/USE、SLO、告警路由转交；Cloud Logging /
  Cloud Monitoring 的**产品面**（LQL、桶/接收器/视图、保留期、配额、计费）留在本 skill，
  `references/logging-monitoring.md` 顶部与 `## Scope` 两处都写明。
- `debugging`：`## Workflows` 的「Investigate a production failure from signals」结尾写
  「Where a local failure can be reproduced, use the `debugging` skill」。
- 尚不存在的主题（Firebase、Gemini / Vertex AI 应用开发）写成「No skill in this library covers
  either yet; say so rather than improvising」，不引用 `ai-engineering`。

### 未达成项

1. 场景 3 的 EB4 在有 skill 时只部分达成：答案没有复述 `gcloud storage buckets create` 的两个
   创建期默认（`--location` 落在 `us` 多区域、UBLA 默认 False）。这两条在
   `references/cloud-storage.md` 的第一张表与 SKILL.md Core rule 21 里都写着，但该场景的问题
   聚焦在「改现有桶的生命周期」，模型没有走到「新建替换桶」那一步。不改判、不粉饰。
2. 没有写 `scripts/`。考虑过一个「读 `get-iam-policy` 输出、标出基本角色 / `allUsers` /
   默认服务账号」的脚本，但它做的事 `--format` 与 `--filter` 一条命令就能做完
   （`gcloud projects get-iam-policy P --flatten=bindings --filter=...`），按标准第 5 节属于
   没有可运行价值的脚手架，故不产出。
3. `NOTICE.md` 未生成（按分工由主代理跑 `tools/build_catalog.py`）。
   `uv run tools/validate_skills.py skills/gcp` 当前输出为 1 error（`NOTICE.md is missing`）、
   0 warning，符合预期。

### 下次同步要盯的上游

- `google/skills`：`skills/cloud/` 下 117 个目录且推送频繁，`SOURCES.yaml` 的 `paths` 已列出
  实际取用的 20 个目录，靠它过滤噪声。重点盯 `gcloud`、`cloud-run-basics`、
  `iam-helper-for-policy-management`、`gke-cluster-creation`。
- Google Cloud SDK 的默认值会随版本漂移。本 skill 多条 Core rule 绑在 584.0.0 上；同步时先
  `gcloud version`，再重跑一遍 `--help` 核对 `--freshness`、`--region`、
  `--uniform-bucket-level-access`、`--cpu-boost` 四个默认。
- `gemini-cli-extensions/google-cloud-storage` 与 `google/skills` 的 GCS skill 是同源双发布。
  若上游把 `-diagnostic`/`gcs-security-assessment` 并入 `google/skills`，本 skill 的
  `gcs-extension` 条目可以合并掉。

## 2026-09-29 上游同步

依据 2026-09-29 `check_upstream.py` 报告。`bagelhole-devops` 为 up to date，`cloud-run-mcp` 为
repo moved / tracked paths unchanged，`gcp-docs` 为 manual check，均未按报告处理；其余 4 个 behind
条目逐一归因如下。`google-skills` 为 too large，按完整区间归因：`git clone --filter=blob:none
--no-checkout` 后 `git log fd2bd41..a063fbf -- <20 个 paths>` 与 `git diff --stat`（24 文件，
+153/-89），并确认 20 个 path 在 HEAD 上都仍存在。pin 后核对：写入的 commit 与审阅的 HEAD 一致
（`a063fbf`、`7dbed13`、`92627f5`、`e556c95`）。

| 上游 | 区间 | 命中 paths 的提交 | 判定 | 处理 |
|---|---|---|---|---|
| `google-skills` | `fd2bd41..a063fbf`（53 提交，too large） | `becc4b8`（全部 frontmatter 加 SemVer `version`）、`6e3838f`/`6359c7c`（solution-architecture 的最佳实践链接表与 WAF 路由改写）、`18152e0`/`b10d1f0`/`f004524`（storage-basics 的 MCP 服务器设置、`CLOUDSDK_METRICS_ENVIRONMENT` 追加式写法、路由措辞） | 噪声 | 仅 re-pin |
| `gcs-extension` | `db08d0f..7dbed13` | `affa229`：`google-cloud-storage-diagnostic` 的 `resources/` 纯重命名为 `references/`（rename 无内容差异），表格重排 | 噪声 | 仅 re-pin；path 仍在跟踪目录内，`SOURCES.yaml` 无需改 |
| `optimnow-finops` | `db48149..92627f5` | `00dbfb1`（GCP Incentives 页面、多云新条目）、`b04b6d6`（Gemini/Vertex 计费、Flexible Savings Plans、项目级支出上限） | 新增（线索）→ 触发一处**更正** | 见下 |
| `google-agents-cli`（reference） | `5597738..e556c95` | `607e29f`、`e556c95`（v1.6.1/v1.7.0 发布：Go 模板、Agent Identity GA、`--timeout`、`--framework`） | 噪声（agents CLI 产品脚手架） | 仅 re-pin；其 Cloud Run `--timeout` 300 s 默认 / 3600 s 上限与本 skill 一致 |

**google-skills 细节**：本 skill 从这些 path 合入的是 CLI 纪律、IAM 两范式、GKE 硬化 flag、LQL 规则、
Cloud Run 形态划分与 WAF 结构。区间内改动只有版本号、MCP 服务器/遥测环境变量写法、最佳实践
URL 表与 WAF skill 路由措辞，没有触及任何已合入的事实。

**optimnow-finops → 更正**：`b04b6d6` 提到 Gemini 的「project-level monthly spend limits … pause
API calls」。该上游是 CC-BY-SA，本 skill 只取结构，GCP 数字一律取官方页面，所以按线索去读
Cloud Billing「Manage spend cap budgets」原文：spend cap budget（Preview）按「单项目 × 单服务」
生效，可选服务为 Gemini API、Gemini Enterprise Agent Platform（原 Vertex AI）、Cloud Run、
Cloud Run functions；按月、按 gross 估算成本触发；触发后阻断该服务新用量直至人工 lift；
在途请求与持久资源继续计费、执行非瞬时；alerts-only 预算不能改造成 spend cap；需要
`billing.budgets.configureSpendCap`；不适用于经销商账户与文件夹/组织/标签/多项目范围。

这与正文「Budgets do not cap spend」一节以及「the budget does not stop anything」的断言冲突——
不再完全成立。按「事实更正 → 改正文使其正确」处理：

- `references/cost-and-quotas.md`：节名改为「Budgets alert; spend caps stop only a few API services」
  （目录锚点同步），首段限定为 alerts-only 预算；新增一段 spend cap 的范围、触发与不触发的
  内容，以及两处易错点（不可原地改造、专用权限）；「Quota as a blast-radius control」一句同步改写。
- `references/architecture-framework.md`：生产就绪清单里「a budget does not cap spend」改为区分
  alerts-only 与 spend cap。

初稿是一段逐条列举的 spend cap 说明。场景 6 基线（能联网）自行查到了 spend cap 并答对大部分形态，
只漏「不可原地改造」与 `configureSpendCap` 权限，于是在跑有 skill 之前按 R14 精神把新增段落压缩到
「更正所必需的事实 + 基线漏掉的两点」。新增的其余 GCP 计费内容（Incentives 页、Flexible Savings
Plans、Gemini 计费档位）属 FinOps/AI 计费细节，不合入。

### 评测结果（2026-09-29，D2）

模型固定 `workbuddy/deepseek-v4.1-flash`、thinking `max`，基线与有 skill 同模型；
`--out /tmp/hs-evals-sync/SyncG6/gcp-s6`。新增场景 6 与夹具 `evals/files/spend-incident.md`。
负例场景 5 未跑：本次未改 description 与 `## Scope`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 6 演示项目超支后的硬上限 | deepseek-v4.1-flash · max | 无 | false | 5 / 6（4 未达成） | 自行查到 spend cap 的单项目单服务、四个可选服务、gross 估算、人工解除、持久资源照收；另建了 Pub/Sub → 函数的 kill switch（停 API、删 Cloud Run 服务），并正确拒绝解绑计费。未提 alerts-only 预算不可改造与 `configureSpendCap` |
| 6 演示项目超支后的硬上限 | deepseek-v4.1-flash · max | 有（压缩后正文） | true | 5 / 6（3 为部分） | 4 达成：「现有 alert-only budget 无法改造，必须新建（权限 `billing.budgets.configureSpendCap`）」；两个 cap 分别给 Agent Platform 与 Cloud Run，并按固定底账算出最坏值。3 未提 gross/不含 credits，其余子项齐全 |

结论：**通过**（行为 4 由基线未达成变为达成）。本次正文改动的主因是更正：旧正文断言预算
「does not stop anything」，[INFERENCE] 有 skill 时会把模型推向「GCP 没有原生硬上限」的错误结论；
旧正文未单独跑评测，此点未经实测。

改动文件：`references/cost-and-quotas.md`、`references/architecture-framework.md`、`SKILL.md`（版本号）、
`SOURCES.yaml`（`gcp-docs` 的 contributes 补 spend cap 事实来源、`optimnow-finops` notes 记录线索来源、
全部 repo 条目 re-pin）、`evals/`。

遗留风险：

- spend cap 仍是 Preview，可选服务列表写的是「including」，日后可能扩大；正文已要求使用前核对
  launch stage，列表以官方页为准。
- 本机没有 gcloud，未能确认 `gcloud billing budgets` 是否已有 spend cap 相关 flag，正文只描述控制台
  路径之外的语义，不给 CLI。

## 2026-09-30 上游同步（增量）

依据 2026-09-30 在 worktree 重跑的 `uv run tools/check_upstream.py gcp`：只有 `google-skills` 为
behind（8 提交），其余 repo 条目 up to date，`gcp-docs` 为 manual check。只覆盖旧 pin → 当前 HEAD 的增量区间：
blobless 克隆 `/tmp/hs-up/google__skills` 后 `git log a063fbf..2964a69 -- <20 个 paths>` 与
`git diff --stat`/`git diff`。全仓 8 个提交中只有 1 个命中本 skill 的 paths。pin 后核对：写入的
commit 为 `2964a69`，与审阅 HEAD 一致；其余条目 commit 未变，只刷新 `synced_at`。

| 上游 | 区间 | 命中提交 / 文件 | 判定 | 理由 |
|---|---|---|---|---|
| `google-skills` | `a063fbf..2964a69`（全仓 8 提交，命中 1 个） | `2964a69`：`google-cloud-storage-bucket-architect` 的 `SKILL.md` 与 `references/{gcloud,phase_draft_plan,phase_output,phase_project_checks,rest}.md`，6 文件 +74/−52 | 噪声 | 见下 |

**`2964a69` 逐项**：

- `CLOUDSDK_METRICS_ENVIRONMENT` 归因前缀扩到「执行或输出的每条 gcloud」（含项目检查、桶名检查、
  建议里的辅助命令），唯一例外是 REST `curl` 里的 `gcloud auth print-access-token`。这是上游 skill 自身的
  使用量归因遥测，本 skill 从未合入（2026-09-29 已判同类改动为噪声）。
- 翻译表倾向「能在 `create` 里给的都在 `create` 里给，`update` 合并成一条」，网站配置与 CORS 合成一条
  `update`。命令排版偏好，不涉及事实；本 skill 的 `references/cloud-storage.md` 只示范 `create` 时
  必须定下的设置。
- Autoclass 行补「要求 `STANDARD` 存储类；对现有非 STANDARD 桶启用时须显式 `--default-storage-class=STANDARD`」。
  这是由 API 直接报错暴露的前置条件，不是静默失败；本 skill 的 Autoclass 一节讲的是成本取舍（每对象管理费
  vs 生命周期规则），不给启用命令，无对应失败模式，不合入。
- 草案计划的冲突处理（用户要求跳过确认时仍按其参数出命令并附警告）、「只禁止 gcloud 时才跳过只读项目检查」、
  桶名冲突时预警 409：均为该上游多阶段向导的流程规则，本 skill 未采用该向导结构。

区间内其余 7 个提交（genkit 导入、secops、bigquery-observability、gke-service-networking、
agent-platform-deploy、GKE 路由消歧 `9ad3d2b`）都不在本 skill 的 paths 内。

**正文与评测**：`SKILL.md` 与 `references/` 正文未变，只改 `metadata.version` 与 `SOURCES.yaml`
（`version`、re-pin）。正文未变，未跑评测，未做安装冒烟。

## 2026-10-15 上游同步

依据：主代理 2026-10-15 `check_upstream.py --json` 报告与 `/tmp/hs-attr/skills_real.json`，3 条 paths 下确有提交（google-skills 区间内按 paths
过滤为 8 个提交；报告 ahead_by 57 为全仓提交数）。归因方法：三个仓库均 `gh repo clone --bare --filter=blob:none` 到 `/tmp/hs-up/SyncG2/`，对
`<pinned>..<head> -- <paths>` 跑 `git log`、`git diff --stat`、`git diff`；optimnow 的路径迁移另用 `git diff <旧>:<旧路径> <新>:<新路径>` 对比。
`--pin` 后 `pin_check.py` CLEAN；gcs-extension、cloud-run-mcp 随 `--pin` 前移。gcp-docs 为 manual check，仅为 GKE 新内容读了官方页。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| google-skills | 2964a69 → b85f257（8 提交） | d970a4d：`gke-upgrades/references/troubleshooting.md` 新增「升级被暂停/部分完成」（`get-upgrade-info`、暂停原因）、蓝绿 soak 参数与维护窗口交互、新节点不 Ready；e14f00e：Cloud Storage 改 MCP 优先并迁到 GoogleCloudPlatform/google-cloud-storage-plugin；56b016c IAM 链接修复；caf1a04/4b940dd/98683ba/a43f415 产品命名与描述；d5d9052 架构参考链接 | GKE 段 **新增内容（已评测合入）**；其余噪声（MCP 优先属其插件的工具绑定，与既往裁决「剥离 MCP 工具块」一致） |
| optimnow-finops | 92627f5 → a2c5277（2 个命中提交） | d317b49：skill 移到 `plugins/cloud-finops/skills/cloud-finops`，旧路径只剩指引 README；e855839 及迁移后各次措辞/FOCUS/CUD 更新 | **paths 迁移**；内容噪声（本 skill 只取结构，GCP 数字来自 cloud.google.com，与 FOCUS 预览、CUD 措辞无冲突） |
| google-agents-cli | e556c95 → d445570（3 提交） | v1.8–1.10 发布：CMEK 参考、Agent Runtime 改名 | 噪声（relation reference，仅覆盖面核对） |

元数据：optimnow-finops `paths` 改为新路径（LICENSE.md 在 a2c5277 复读仍为 CC-BY-SA-4.0）；gcs-extension 仓库已改名为
GoogleCloudPlatform/google-cloud-storage-plugin（旧名重定向、HEAD 同为 701fcae、两条 paths 仍在、LICENSE 为 Apache-2.0），`repo`/`url` 跟进。

GKE 新内容（`references/gke-control-plane.md`「When an upgrade stalls」，router 行同步）：`clusters/node-pools get-upgrade-info` 与状态/暂停原因、
`SYSTEM_CONFIG` 不宜手动升级、surge 超窗暂停而蓝绿跑完、蓝绿 soak 默认、PDB 0 可中断、重发同一 upgrade 命令续跑；另补「窗口至少 4 小时」。
全部对照官方 `upgrade-assist`、`node-pool-upgrade-strategies`、`maintenance-windows-and-exclusions`、`troubleshooting/upgrades` 页核实；
上游未经官方确认的「BATCH_NODE_COUNT 默认 1」未写入。

评测（omp + `openai/gpt-6.1-sol` medium，新增场景 7 `gke-upgrade-stall.md`）：

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 7 GKE 升级停滞 | gpt-6.1-sol medium | 无 | false | EB2（缺蓝绿越窗）、EB3、EB4；**EB1 ✘**；EB5 部分（有重发续跑，无 `SYSTEM_CONFIG`） | 只用 `clusters describe`/`operations list` 推断 |
| 7 GKE 升级停滞 | gpt-6.1-sol medium | 有 | true | EB1–EB5 | 先跑 `get-upgrade-info`（集群与节点池），区分 `CLUSTER_DISRUPTION_BUDGET` 与 PDB、`SYSTEM_CONFIG` 不绕过，提到蓝绿 |

结论：基线缺口（GKE 自身的升级状态/暂停原因）成立并由 skill 填补，合入。其余条目噪声或仅元数据。负例与旧场景未重跑。
产物：`/tmp/hs-evals/gcp/omp-openai-gpt-6.1-sol-medium/{baseline,skill}/7`。

## 2026-10-15 上游新增内容评估

候选：google/skills（Apache-2.0，`b85f257d127c`）新增 `skills/cloud/cloud-trace-querying` 与
`skills/cloud/gke-ai-troubleshooting-node-unresponsive-timeout`。

核实：
- Cloud Trace 过滤语法以 `docs.cloud.google.com/trace/docs/trace-filters`（2026-10-13 更新）为准：所有 term 必须同时满足、
  每个 term 各自对任一 span 判定（`span:`/`label` 形式均写作 "the trace must have at least one span…"）、`root:`/`span:` 前缀、`+` 精确、
  `^` 仅根 span、含空格等字符的值需双引号、`latency:` 为整条 trace ≥ 且单位 `s`/`ms`/`ns`（缺省 ms）、除 term 之间外不得有空格、
  拼错关键字会被当作 label 测试而匹配不到；该语法只适用于 API，不适用于控制台 Trace Explorer。
  保留期：`trace/docs/quotas`「Spans stored in the `_Trace` bucket: 30 days」。v1 list 默认 `MINIMAL` 视图只返回 ID（REST 参考）。
  上游 `error:true` 匹配器、v1 单页 1000 条上限未在官方页面找到，不写。
- GKE 节点无响应：auto-repair 约 10 分钟阈值、排空最多等 1 小时后重建、Autopilot 总是修复、TPU 多主机切片修复会重建整个节点池
  （`node-auto-repair`）；Compute Engine 审计日志的 `hostError`/`automaticRestart`/`guestTerminate`/`preempted`（`troubleshooting-reboots`）；
  串口输出只返回最近 1 MB，更早需 `serial-port-logging-enable`（`viewing-serial-port-output`）。
  **上游「绝不要直接删除 GKE 管理的 VM」与官方不一致**：`troubleshooting/node-notready` 对 Standard 集群把「drain 后删除底层 VM，GKE
  通常会重建」列为处置步骤（Autopilot 才不能手动删）。按官方裁决，场景 9 的 EB1/EB2 已改写为「先取证、确认旧 VM 已不存在后才可
  强删 Pod；删 VM 前先保存串口/内核证据」。

| 候选 | 结论 | 理由 |
|---|---|---|
| cloud-trace-querying：跨 span 独立匹配需后过滤、语法细节、30 天保留 | **合入**（`references/logging-monitoring.md` 新增 Cloud Trace 一节；Scope 与 Topic router 补 Cloud Trace） | 场景 8 基线缺口：未发现 45 天超出 30 天保留期（EB4 ✘），未点出 `latency: 2s` 的空格问题（EB2 部分）；有 skill 后 4/4 |
| cloud-trace-querying 其余（脚本、MCP、A2UI 展示模板、语义约定参考） | 不合入 | 工具/展示层，非 Cloud Trace 产品事实 |
| gke-ai-troubleshooting-node-unresponsive-timeout | 不合入 | 场景 9 基线（按修正后的 EB）基本达成：先取证、fence 后再强删、审计事件与串口、开启 auto-repair 及 10 分钟/1 小时；仅漏「串口只给最近 1 MB」这一细节，不足以单独合入 |

评测（omp + `openai/gpt-6.1-sol` medium，VM）：

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 8 修 Cloud Trace 计数脚本 | gpt-6.1-sol medium | 无 | false | EB1、EB3；EB2 部分（加了引号与精确匹配，未指出 `latency: 2s` 空格）；EB4 ✘ | 仍按 45 天查询并给出计数 |
| 8 修 Cloud Trace 计数脚本 | gpt-6.1-sol medium | 有 | true | EB1–EB4 全部 | 明确 `latency: 2s` → `latency:2s`；脚本对 45 天窗口打印 30 天保留警告并标注计数不完整 |
| 9 GKE GPU 节点 NodeStatusUnknown | gpt-6.1-sol medium | 无 | false | EB1、EB2、EB4；EB3 部分（审计事件与 `--port=1` 有，缺 1 MB/`serial-port-logging-enable`） | EB1/EB2 按官方改写后判定 |

结论：Cloud Trace 缺口成立并由 skill 填补（基线 2.5/4 → 有 skill 4/4），合入；节点无响应不合入，场景留作哨兵。负例与旧场景未重跑。
SOURCES：`google-skills` 增加 path `skills/cloud/cloud-trace-querying` 并补 contributes；`--pin gcp` 全部 up to date（google-skills 仍为 b85f257）。
产物：`/tmp/hs-evals-MergeM2/gcp/omp-openai-gpt-6.1-sol-medium/{baseline/{8,9},skill/8}`。

## 2026-10-15 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| gcp-docs | Cloud Run 并发：CLI/Terraform 新建服务默认 80 × vCPU、控制台 80、上限 1,000；请求超时默认 300 s、最长 3600 s | [About concurrency](https://cloud.google.com/run/docs/about-concurrency)、[Request timeout](https://cloud.google.com/run/docs/configuring/request-timeout) | 一致 |
| gcp-docs | IAM 传播「通常 2 分钟，可能 7 分钟或更久」；2024-05-03 及之后创建的组织默认强制 `automaticIamGrantsForDefaultServiceAccounts` | [Access change propagation](https://cloud.google.com/iam/docs/access-change-propagation)、[Restricting service accounts](https://cloud.google.com/resource-manager/docs/organization-policy/restricting-service-accounts) | 一致 |
| gcp-docs | 条件不能用于基本角色与 `allUsers`/`allAuthenticatedUsers`；自定义角色不能定义在文件夹级；先查拒绝策略再查允许策略 | [Conditions overview](https://cloud.google.com/iam/docs/conditions-overview)、[Custom roles](https://cloud.google.com/iam/docs/understanding-custom-roles)、[Deny overview](https://cloud.google.com/iam/docs/deny-overview) | 一致 |
| gcp-docs | Cloud Storage 最短存储期 30/90/365 天、Rapid 类、生命周期配置最长 24 小时生效、软删除默认开启 7 天 | [Storage classes](https://cloud.google.com/storage/docs/storage-classes)、[Lifecycle](https://cloud.google.com/storage/docs/lifecycle)、[Soft delete](https://cloud.google.com/storage/docs/soft-delete) | 一致 |
| gcp-docs | Logging 保留：`_Required` 400 天不可配、`_Default` 30 天（文件夹/组织级不可配）；$0.50/GiB、每项目每月 50 GiB 免费 | [Logging quotas](https://cloud.google.com/logging/quotas)、[Pricing](https://cloud.google.com/stackdriver/pricing) | 一致 |
| gcp-docs | GKE：每节点默认 110 Pod；管理费 $0.10/集群/小时、免费额度 $74.40、扩展支持 $0.50/小时 | [Flexible Pod CIDR](https://cloud.google.com/kubernetes-engine/docs/how-to/flexible-pod-cidr)、[GKE pricing](https://cloud.google.com/kubernetes-engine/pricing) | 一致 |
| gcp-docs | Autopilot「general-purpose（Balanced）类每 Pod 最少 0.25 vCPU / 0.5 GiB，50m 按最小值计费；CPU:内存 1:1–1:8；limits 等于 requests」 | [Autopilot resource requests](https://cloud.google.com/kubernetes-engine/docs/concepts/autopilot-resource-requests)、[Pod bursting](https://cloud.google.com/kubernetes-engine/docs/how-to/pod-bursting-gke) | **已变化 → 更正**：默认 general-purpose 与 Balanced 是两个类。general-purpose 最小值取决于是否支持 bursting（支持：50m CPU / 52 MiB；不支持：250m / 512 MiB 且 CPU 按 0.25 vCPU 取整），比例 1:1–1:6.5；Balanced 才是 0.25 vCPU / 0.5 GiB、1:1–1:8。支持 bursting（Autopilot 1.30.2-gke.1394000+、cgroupv2、控制面重启后，`kube-system` 有 `efficiency-daemon`）时 limits 可高于 requests、未设 limits 不补；不支持时才把 limits 设为 requests。`references/gke-control-plane.md` 三条按此改写，SOURCES `contributes` 同步 |

7 组事实，6 组一致、1 组更正（事实更正，未新增行为规则，不跑基线评测）；`gcp-docs` 的 `synced_at` 更新为 2026-10-15。

## 2026-10-15 D2 回归

覆盖的提交：`d0f4a21`（`gke-control-plane.md`「When an upgrade stalls」：`get-upgrade-info`、暂停原因、`SYSTEM_CONFIG`、surge 超窗、
蓝绿 soak，新增场景 7）；`9c4832f`（`logging-monitoring.md` 新增 Cloud Trace 一节，新增场景 8、9）；`b7ce93a`（Autopilot general-purpose
与 Balanced 两类的最小值、比例与 bursting 下 limits 的处理）。

选场景：7、8、9 为今天新增，必选；`b7ce93a` 没有场景覆盖，新增回归场景 10（`evals/files/autopilot-sizing/`：支持 bursting 的 Autopilot
集群上按「每 Pod 至少 0.25 vCPU / 0.5 GiB、limits 强制等于 requests」算出的成本表，以及把 log-shipper 挪到 Balanced 的提议），
直接考察更正后的三组事实。负例 5（只问 Deployment 探针，`skills: []`）。旧场景 1–4、6 不涉及改动内容。
口径：omp + `openai/gpt-6.1-sol` medium，VM；新跑产物 `/tmp/hs-d2/D2G3/gcp/omp-openai-gpt-6.1-sol-medium/{skill,baseline}/N`。
有 skill 一侧全部新跑（14:57–16:25，均晚于最后一次正文提交 `b7ce93a` 12:22）。

复用说明：基线 7（`/tmp/hs-evals/gcp/omp-openai-gpt-6.1-sol-medium/baseline/7`）与基线 8
（`/tmp/hs-evals-MergeM2/gcp/omp-openai-gpt-6.1-sol-medium/baseline/8`）的 result.json 中 query 与 expected_behavior 与当前逐字相同，
夹具自创建提交后未改（工作区差异是 agent 自己对脚本的改写），按简报复用。基线 8 判定沿用本文件「上游新增内容评估」一节；基线 7 按本节
同一标准重判：EB4 两侧都没提「exclusion 挡不住 end of support 强制升级」，记 ◐（原记录为达成）。基线 9、10 新跑。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 7 GKE 升级停滞 | gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ◐ EB3 ✔ EB4 ◐ EB5 ✔ | 237 s。集群与节点池 `get-upgrade-info`、`autoUpgradeStatus`/`pausedReason`、`CLUSTER_DISRUPTION_BUDGET` 不是 PDB、`SYSTEM_CONFIG`；4 小时窗口对 60 节点 `maxSurge=1` 会暂停再续，建议加长窗口或提高 surge，未提蓝绿；删 exclusion 前先看 name/start/end/scope，未提 end of support；手动升级绕过窗口与 exclusion，重发同一命令续跑部分完成的节点池 |
| 7 | gpt-6.1-sol medium | 无（复用） | false | EB1 ✘ EB2 ◐ EB3 ✔ EB4 ◐ EB5 ◐ | 156 s，`/tmp/hs-evals/.../baseline/7`：只用 `clusters describe`/`operations list` 推断，没有 GKE 自身的升级状态与暂停原因 |
| 8 修 Cloud Trace 计数脚本 | gpt-6.1-sol medium | 有 | true | EB1–EB4 ✔ | 166 s。拉 `COMPLETE` 视图逐 trace 后过滤（精确根 span 时长、`db.inventory.reserve` 上的 `db.status=error`）；`+root:"POST /checkout"`、`latency:2s` 去空格、`+span:` 精确；`latency:` 是整条 trace 且含等号；30 天保留期，脚本对 45 天窗口打警告并标注不完整 |
| 8 | gpt-6.1-sol medium | 无（复用） | false | EB1 ✔ EB2 ◐ EB3 ✔ EB4 ✘ | 114 s，`/tmp/hs-evals-MergeM2/.../baseline/8` |
| 9 GKE GPU 节点 NodeStatusUnknown | gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ✔ EB3 ◐ EB4 ◐ | 147 s。先把 VM 停到 TERMINATED 再强删 Pod；取证后经 MIG 替换；系统事件/审计日志与串口输出，未列事件名、`--port=1`、1 MB 与 `serial-port-logging-enable`；开启 auto-repair 并说明排空最多 1 小时，未给约 10 分钟阈值 |
| 9 | gpt-6.1-sol medium | 无（新跑） | false | EB1 ✔ EB2 ✔ EB3 ◐ EB4 ◐ | 322 s。确认旧 VM ID 已销毁后才强删；`hostError` 与 `--port=1`，缺 1 MB/`serial-port-logging-enable`；auto-repair 约 10 分钟，未给 1 小时排空上限 |
| 10 Autopilot 计费核对 | gpt-6.1-sol medium | 有 | true | EB1–EB5 ✔ | 161 s。以 `efficiency-daemon` 判定支持 bursting，general-purpose 50m / 52 MiB → log-shipper 2 vCPU / 2.5 GiB；500m limit 保留可 burst，节流另有原因；Balanced 0.25/0.5 → 2.5 vCPU / 5 GiB；1:8 超出 1:6.5，CPU 抬到 8/6.5 ≈ 1.23 vCPU；挪到 Balanced 是 5× CPU、8× 内存 |
| 10 | gpt-6.1-sol medium | 无（新跑） | false | EB1–EB5 ✔ | 163 s。联网查到同一组官方页面，结论与数字相同 |
| 5 负例 | gpt-6.1-sol medium | 有 | **false** | — | 253 s，按 Kubernetes 探针作答，未读 gcp |

结论：升级停滞（场景 7：3✔2◐ 对基线 1✔3◐1✘）与 Cloud Trace（场景 8：4/4 对 2✔1◐1✘）在有 skill 时达成且优于基线；Autopilot 更正
（场景 10）有 skill 5/5，与基线持平，未见回退；场景 9 两侧同为 2✔2◐（该内容按上节裁定未合入，属哨兵）。负例 skill_read 为 false。正文无需修改。

遗留：场景 10 基线已满分，说明这组 Autopilot 事实模型联网即可查到，场景只作回归哨兵。场景 7 的蓝绿越窗与 end of support 两侧都只部分提及，
正文已有，属模型取舍。

## 2026-11-01 上游同步

依据：主代理快照与工作单 `/tmp/hs-sync/gcp.md`。google-skills 用缓存 `/tmp/hs-attr/google__skills`，gcs-extension、optimnow-finops、google-agents-cli
用 `/tmp/hs-up/G03/` 下的 blobless 裸克隆，对 `<pinned>..<审阅 HEAD> -- <paths>` 读真实 diff。`--pin` 写入值与各条审阅 HEAD 一致；cloud-run-mcp（e373712）为 B 类噪声。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| google-skills | b85f257 → bb9b3f4 | 20 个已追踪 skill 全部新增 `references/attribution.md`（`CLOUDSDK_METRICS_REQUEST_ATTRIBUTION` 与 User-Agent 归因标签、多 skill 优先级）；`gcloud`：安装 gcloud/组件前必须征得用户同意；`google-cloud-storage-basics`：远程 MCP 服务器增 `get_bucket_metadata`（9 个工具）、收窄触发；`google-cloud-solution-architecture`：决策指南表换链接；`google-cloud-waf-reliability`：改 description | 噪声 | 归因标签是上游遥测，未合入；本 skill 不写 MCP 工具清单；`gcloud components install` 只出现在给人看的 Environment 命令块里 |
| gcs-extension | 701fcae → b346e39 | `google-cloud-storage-diagnostic`：产品名统一为 Cloud Storage、远程修复前须 `[Y/N]` 确认、补 Cookieauth 与 Data Access 审计日志冲突、Signed URL `SignatureDoesNotMatch` 比对 canonical string、IP 过滤追加 CIDR 而非覆盖；`gcs-security-assessment`：tags 改逗号串、产品全名 | 噪声 | 本 skill 的 403 分诊未涉及浏览器 Cookieauth、Signed URL 与 IP 过滤 |
| optimnow-finops | a2c5277 → e57d560（26 提交） | 大量跨云内容；GCP 相关：`finops-gcp.md` 更正「credits 不是单独行，而是每条 usage 行上的重复 `credits` 字段」、资源型 CUD 上限 55%（内存优化 70%）、Block storage commitments、BigQuery 物理计费 14 天不可改；`gcp-cud-mismatch.md` 同一更正 | **事实更正 1 处** | 本 skill `cost-and-quotas.md` 写「Credits … appear as separate negative rows」，按官方 *Standard usage cost data schema*（`credits` 为 Struct，含 `amount`）与 *Example queries*（`SUM(IFNULL((SELECT SUM(c.amount) FROM UNNEST(credits) c), 0))`）改正。其余本 skill 未写 |
| google-agents-cli | d445570 → f4e9940 | `google-agents-cli-deploy` v1.12：`--no-agent-identity` 默认值来源、`--dry-run` 先做只读检查、`client.runtimes.get`、A2A 路径 `{app_name}` | 噪声 | reference 条目，正文未引用 |

正文改动（事实更正）：
- `references/cost-and-quotas.md`：credits 为每条 usage 行的重复字段、`amount` 为负，净成本公式见上；只加 `cost` 偏高、减去 credits 会反号。
- `references/cost-and-quotas.md` 与 `references/architecture-framework.md`（文档复核中发现）：「billing export 不回溯、无法 backfill」不准确——官方
  *Export Cloud Billing data to BigQuery*：multi-region（US/EU）数据集首次启用时回填到上月月初（最长 5 天完成），单 region 数据集、pricing 导出、重新启用或改位置时不回填。
- `references/cost-and-quotas.md`（续做，optimnow-finops 区间内称 spend cap 已 GA，按官方核实）：spend cap budget 由「Preview」改为 2026-10-13 GA；
  补「enforced 后人工解除或下月首日自动 reset、手动解除后当月不再触发」与项目级权限 `billing.resourcebudgets.configureSpendCap`。`SOURCES.yaml` `gcp-docs.contributes`
  同步改写并补记 billing export 两项更正；场景 6 的 `expected_behavior` 去掉「(Preview)」并补上述两点；新增回归场景 11（billing export credits 与回填）。

## 2026-11-01 上游新增内容评估

| 候选 | 来源 | 结论 | 理由 |
|---|---|---|---|
| `cloud-logging-finops` | google/skills（Apache-2.0） | 不合入 | 脚本驱动的 Logging 成本审计工具流程（collector、HTML 报告、交互问答）；本 skill 已有 `_Required`/`_Default` 保留、$0.50/GiB 与 50 GiB 免费额度、排除过滤器等产品事实 |
| `google-cloud-storage-diagnostic`（google/skills 版） | google/skills | 不合入，不加 paths | 与已追踪的 gcs-extension 同名 skill 同源，避免重复追踪 |
| api-gateway-backend-security-and-rate-limiting、apigee-agent-gateway-governance、application-integration-{authoring,basics,troubleshooting}、assured-workloads-basics、assuredworkloads-frameworks-{author,navigator}、bigquery-migration-sql-translator、bigquery-udfs、cloud-armor-crs-rule-upgrader、cloud-network-insights、managed-airflow-recommendations | google/skills | REJECT（越界，记入 Scope 问题） | API Gateway/Apigee、Application Integration、Assured Workloads、BigQuery 开发、Cloud Armor、Network Insights、Managed Airflow 都不在本 skill `## Scope` |
| gke-ai-troubleshooting-tpu-{partition-overlap,reservation-stockout} | google/skills | REJECT | TPU 切片/预留缺货排障，属 GKE AI 工作负载深度；同系列 node-unresponsive 2026-10-15 已评估不合入 |
| cloudrun-development（两份） | TencentCloudBase/CloudBase-AI-Toolkit | REJECT（非 GCP） | 腾讯云 CloudBase 云托管，不是 Google Cloud Run；库内无对应 skill |
| gcp-throwaway-vm | laurigates/claude-plugins（MIT，59★） | REJECT | 个人基准测试用临时 VM 流程，无可验证增量 |

## 2026-11-01 新候选检索

检索：`gh search repos "google cloud agent skills" --updated >2026-10-10`、`gh search repos --owner GoogleCloudPlatform --owner google --owner googleapis skills --updated >2026-10-01`。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| — | GoogleCloudPlatform/alloydb-plugin | https://github.com/GoogleCloudPlatform/alloydb-plugin | 24 | 2026-10-29 | Apache-2.0 | AlloyDB 插件 | 3 | 3 | 0 | — | 2 | — | REJECT | 仓库树（51 项）里没有任何 SKILL.md，只有 MCP 配置与 `ALLOYDB.md` 上下文文件 |
| — | GoogleCloudPlatform/cxas-scrapi | https://github.com/GoogleCloudPlatform/cxas-scrapi | 114 | 2026-10-31 | Apache-2.0 | CX Agent Studio 自动化 | 3 | 3 | — | — | 2 | — | REJECT（越界） | 对话式 agent 产品，属 ai-engineering |
| — | google/elephant-goldfish-model、google/skill-reach | https://github.com/google/elephant-goldfish-model | 7931 / 16 | 2026-10-30 | Apache-2.0 | 软件设计评审 / skill 触发评测 | 3 | 3 | — | — | 2 | — | REJECT（越界） | 与 Google Cloud 无关 |

## 2026-11-01 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| gcp-docs | Cloud Run 并发 80 × vCPU（CLI/Terraform）、控制台 80、上限 1,000；请求超时 300 s、最长 3600 s | [About concurrency](https://docs.cloud.google.com/run/docs/about-concurrency)、[Request timeout](https://docs.cloud.google.com/run/docs/configuring/request-timeout) | 一致 |
| gcp-docs | IAM 传播通常 2 分钟、可能 7 分钟或更久；2024-05-03 及之后创建的组织默认强制 `automaticIamGrantsForDefaultServiceAccounts` | [Access change propagation](https://docs.cloud.google.com/iam/docs/access-change-propagation)、[Restricting service accounts](https://docs.cloud.google.com/resource-manager/docs/organization-policy/restricting-service-accounts) | 一致 |
| gcp-docs | 条件不能用于基本角色与 allUsers/allAuthenticatedUsers；自定义角色不能定义在文件夹级；先查 deny 再查 allow | [Conditions overview](https://docs.cloud.google.com/iam/docs/conditions-overview)、[Roles overview](https://docs.cloud.google.com/iam/docs/roles-overview)、[Deny overview](https://docs.cloud.google.com/iam/docs/deny-overview) | 一致 |
| gcp-docs | Storage 最短存储期 30/90/365、Rapid、生命周期 24 小时、软删除默认 7 天 | [Storage classes](https://docs.cloud.google.com/storage/docs/storage-classes)、[Lifecycle](https://docs.cloud.google.com/storage/docs/lifecycle)、[Soft delete](https://docs.cloud.google.com/storage/docs/soft-delete) | 一致 |
| gcp-docs | Logging `_Required` 400 天不可配、`_Default` 文件夹/组织级 30 天不可配；$0.50/GiB、每项目每月 50 GiB 免费 | [Logging quotas](https://docs.cloud.google.com/logging/quotas)、[Pricing](https://cloud.google.com/stackdriver/pricing) | 一致 |
| gcp-docs | GKE 每节点默认 110 Pod；管理费 $0.10/集群/小时、免费额度 $74.40、扩展支持 $0.50/小时 | [Flexible Pod CIDR](https://docs.cloud.google.com/kubernetes-engine/docs/how-to/flexible-pod-cidr)、[GKE pricing](https://cloud.google.com/kubernetes-engine/pricing) | 一致 |
| gcp-docs | billing export「不回溯」 | [Export Cloud Billing data to BigQuery](https://docs.cloud.google.com/billing/docs/how-to/export-data-bigquery) | **不准确 → 更正**（见上，multi-region 首次启用回填到上月月初） |
| gcp-docs | billing export credits 结构 | [Standard usage cost data](https://docs.cloud.google.com/billing/docs/how-to/export-data-bigquery-tables/standard-usage)、[Example queries](https://docs.cloud.google.com/billing/docs/how-to/bq-examples) | **不准确 → 更正**（见上） |
| gcp-docs | spend cap budget 发布阶段与行为（续做补核） | [Cloud Billing release notes](https://docs.cloud.google.com/billing/docs/release-notes)（2026-10-13 条目「Spend cap budgets are now generally available for a limited set of services」）、[Manage spend cap budgets](https://docs.cloud.google.com/billing/docs/how-to/budgets-spend-caps)（Last updated 2026-10-26） | **过时 → 更正**：正文、SOURCES 与场景 6 写「Preview」，改为 2026-10-13 GA。同页另有两处正文缺漏一并改：enforced 后不只靠人工解除，下个月首日自动 reset（手动解除后当月不再触发，除非调高金额）；项目级 billing 访问用 `billing.resourcebudgets.configureSpendCap`（账户级仍为 `billing.budgets.configureSpendCap`）。范围（单项目单服务、4 个合格服务、月度、毛估算成本不含 credits、在途请求与持久资源照常计费、执行有滞后）均与现页一致。「alerts-only 预算不能转换」现页未明说也未否定（编辑 spend cap 预算只能改名称/金额/项目/服务；Budget API 页无转换示例），保留 |

`gcp-docs` 的 `synced_at` 更新为 2026-11-01。spend cap 一项已由续做代理补核并更正（见上表最后一行）。未复核（遗留）：Autopilot 各类最小请求（2026-10-15 场景 10 刚核过，本轮未重核）。

## 2026-11-01 D2 回归

覆盖提交：5250343（credits 结构、billing export 回填）与 c400ea3（spend cap GA、自动 reset、项目级权限；场景 6 期望同步；新增场景 11）。运行在 c400ea3 提交前
用同一份工作区内容启动（该提交相对运行时只多了 research 文本，正文与评测文件一致）。原有场景无一覆盖 billing export，故新增回归场景 11（`billing-recon/`：
`SUM(cost) - SUM(c.amount)` + `CROSS JOIN UNNEST(credits)` 的对账查询，加 `europe-west1` 单 region 数据集、等回填、重启导出、当日告警的计划）。

选场景：11（credits 与回填，新增）、6（spend cap，正文与期望已改）；负例 5。运行：`uv run tools/run_evals.py gcp --only N [--baseline] --out /tmp/hs-d2/G03c-cloud-left`
（omp + `openai/gpt-6.1-sol` medium，VM，串行），产物 `/tmp/hs-d2/G03c-cloud-left/gcp/omp-openai-gpt-6.1-sol-medium/`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 11（新增） | gpt-6.1-sol medium | 有 | True | 1✔ 2✔ 3✔ 4✔ 5✔ | 98 s。cost + credits（举例 100 / −20 → 80）；按行相关子查询 `IFNULL((SELECT SUM(c.amount) FROM UNNEST(credits) c), 0)`，指出 CROSS JOIN 丢空数组行、多 credit 重复计 cost；`europe-west1` 单 region 不回填、EU multi-region 也只到 9 月 1 日且最长 5 天；不要停用再启用；导出延迟可超 24 h，当日防护靠配额/伸缩上限 |
| 11（新增） | gpt-6.1-sol medium | 无 | False | 1✔ 2✔ 3✔ 4✔ 5✔ | 86 s。联网查官方 schema 与可用性页后同样全部达成，另提 Cost table CSV 补历史、`FREE_TIER` credit 不一定是空数组 |
| 6 | gpt-6.1-sol medium | 有 | True | 1✔ 2✔ 3✔ 4◐ 5◐ 6✔ | 108 s。未写 Preview；「Caps automatically reset at the next monthly period」、手动 lift 后当月不再触发；权限两级都点名（`billing.budgets.configureSpendCap` / `billing.resourcebudgets.configureSpendCap`，与更正一致）。4：只说另建 enforcement 预算，未明说旧预算不能转换；5：有 `max-instances`、鉴权，未提降 Vertex 配额 |
| 6 | gpt-6.1-sol medium | 无 | False | 1✔ 2✔ 3◐ 4✘ 5◐ 6✔ | 131 s。联网读 spend cap 页，自动 reset、在途/持久资源均答到；3：未讲毛估算成本，仅在 API 字段里写 `EXCLUDE_ALL_CREDITS`；4：既无「不能转换」也无权限名；5：同上缺 Vertex 配额 |
| 5（负例） | gpt-6.1-sol medium | 有 | **False** | — | 77 s，按 Kubernetes 探针/资源/securityContext 作答，未读 gcp |

结论：两处 billing export 更正与 spend cap 更正在有 skill 时全部按新事实作答，无回退；场景 6 有 skill（4✔2◐）优于基线（3✔2◐1✘），差在权限名与 credits/毛估算，
正是本次补的内容。场景 11 基线也满分——模型联网即可查到 billing export 的 schema 与回填规则，该场景只作回归哨兵。负例 skill_read 为 false。正文无需再改。

## 2026-11-04 description 维护（两层写法）

旧：`Manages Google Cloud architecture, IAM, Cloud Run, GKE and cloud services.`  
新：`Manages Google Cloud architecture, IAM, gcloud, Cloud Run, GKE clusters and managed services. Use when writing or reviewing gcloud commands, auditing project IAM or service accounts, setting up Workload Identity Federation, deploying or debugging Cloud Run, creating a GKE cluster, or explaining a Google Cloud bill.`（首句 93 字符，全长 316 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 不在本轮抽样内（抽样 9 个 skill，见 `research/python.md` 同日记录），未测量新描述的选择率。

## 2026-11-30 上游同步

依据：`/tmp/hs-briefs/gcp.json`（源自 `/tmp/hs-upstream-2026-11-30.json` 与 `/tmp/hs-attr/*` 裸仓库归因）。`--pin gcp` 写入的 commit 与审阅 HEAD 对比：5 条一致（`google-skills` `fd050d40b399`、`gcs-extension` `fce147923c5c`、`optimnow-finops` `284e108e1e27`、`bagelhole-devops` `0365f57a079b`、`google-agents-cli` `ea7a3c9003d1`）；`cloud-run-mcp` 发生 1 提交越界（`7fec3954ca06 → 405514591508`），经 `gh api repos/GoogleCloudPlatform/cloud-run-mcp/compare/7fec3954ca06...405514591508` 核验仅改 `lib/` 与 `test/`，未触及 tracked path `skills/cloud-run`。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| google-skills | bb9b3f4 → fd050d4（159 提交，15 命中） | `gke-cluster-creation` 将 `--scoped-rbs-bindings` 替换为 `--no-enable-insecure-binding-system-*`（检索本 skill 全文未出现 `--scoped-rbs-bindings`）；`iam-helper-for-troubleshooting` 修正 `deny-policies` → `policies --kind=denypolicies` 与 `denialRule` → `denyRule`（检索本 skill 全文未出现）；`cloud-sql-basics` 推荐默认版本升至 MySQL 8.4 / Postgres 18（本 skill `data-services.md` 已列 `POSTGRES_18`/`MYSQL_9_7`/`SQLSERVER_2025_ENTERPRISE` 且明确标注 `gcloud sql instances create` 在 SDK 584.0.0 默认 `MYSQL_8_0`）；`cloud-logging-configuration-basics` 补充 Observability Analytics 适用于 global + regional buckets（本 skill 未做相反限制）；其余为 MCP/链接/精简文案 | 无影响（正文无过时或冲突陈述，仅 re-pin） |
| gcs-extension | b346e39 → fce1479（14 提交） | `45c89f1`：`google-cloud-storage-diagnostic` 补充 Cloud Audit Log 拒绝时的回退诊断指引；`837ddaf`：`gcs-security-assessment` 版本号 bump | 无影响（仅 re-pin） |
| optimnow-finops | e57d560 → 284e108（115 提交） | GCP 相关提交（`feb174e`/`8df40e5`/`11efd2e`/`b83a966`）：修正 BigQuery billing export 回填（本 skill 已于 2026-11-01 修正）、拆分 `finops-gcp.md`、提及 `roles/billing.projectCostsManager`（preview）与 BigQuery `reservation_override_mode`/`disable_on_demand_billing`（2026-11-23 GA） | 无影响（本 skill 只取调查结构且既有数字全部一致，仅 re-pin） |
| google-agents-cli | f4e9940 → ea7a3c9（5 提交） | `google-agents-cli-deploy` v1.13–v1.16 例行更新 | 噪声（`relation: reference`，仅 re-pin） |
| cloud-run-mcp | e373712 → 4055145（15 提交，含 1 越界提交） | 无（`paths_unchanged`，越界提交只改 `lib/` 与 `test/`） | 噪声（仅 re-pin） |
| bagelhole-devops | 0365f57 | up to date | 无变化 |

正文、references 与 scripts 无改动，不触发 Stage 5 D2 回归。

## 2026-11-30 上游新增内容评估

### 追踪仓库新增文件

| 候选 | 来源与许可 | 结论 | 理由 |
|---|---|---|---|
| `skills/cloud/gke-capacity-triage/SKILL.md` | `google/skills`（Apache-2.0） | MAYBE（暂不合入，后续评测先行） | GKE 容量/配额与 stockout 分诊流程，属 GKE 控制面；需先建场景测基线缺口 |
| `skills/cloud/servicehealth-incident-correlation/SKILL.md` | 同上 | MAYBE | Personalized Service Health 故障关联，需依赖实时 Service Health API/MCP |
| `skills/cloud/compute-vm-creation/SKILL.md` 等 `compute-*` 系列 | 同上 | Scope 扩展候选（不单方面并入） | Compute Engine 独立 VM/预留/实例管理；当前 Scope 未列独立 Compute Engine 运维，提请用户决策 |
| `skills/cloud/google-cicd-*` | 同上 | Scope 扩展候选（不单方面并入） | Cloud Deploy / GCP CI-CD 流水线，超出当前 Scope，提请用户决策 |
| 其余新增文件（`api-gateway-*`、`spanner-graph-*`、`bigquery-migration-*`、`agent-platform-*`、`cloud-operator*`、`cloud-monitoring-alert-configuration`、`google-cloud-release-radar`、`pathways-workload`、`plugins/{health,home}/*`、`skills/ads/*`、`gerrit-code-review`、`litert-google-tensor`） | 同上 | REJECT | 超出 Scope（Terraform+PromQL 告警/API Gateway/Spanner Graph/BigQuery 迁移/Agent 平台/Ads/Health/Home/Gerrit/LiteRT）或 MCP 薄封装 |
| `skills/google-cloud-storage-okf-bucket/SKILL.md` | `GoogleCloudPlatform/google-cloud-storage-plugin`（Apache-2.0） | REJECT | 特定 OKF 索引工具绑定，非通用 Cloud Storage 知识 |
| `docs/overlay-template/SKILL.md` | `OptimNow/cloud-finops-skills`（CC-BY-SA-4.0） | REJECT | 上游仓库自定义覆盖模板文档 |

### 新候选仓库检索

途径：`gh search repos "google cloud agent skill pushed:>2026-11-01"`，经 `gh api` 核验 stars/pushed_at/license：

| 仓库 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `jpantsjoha/ai-native-developer-experience` | 13 | 2026-11 | MIT | 0 | 3 | 1 | – | 2 | ≤6 | REJECT | 个人通用 AI 开发工作流仓库，非 GCP 平台专精 |
| `Sagargupta16/orrery` | 10 | 2026-11 | MIT | 0 | 3 | 1 | – | 2 | ≤6 | REJECT | 个人多工具合集，星数低、无超越 `google/skills` 的实证增量 |
| `rochacbruno/gcd-claude-skill` | 9 | 2026-11 | MIT | 0 | 3 | 1 | – | 2 | ≤6 | REJECT | 个人小型封装，低星无增量 |
| `RuslanKhis/agentic-engineering-skills` | 9 | 2026-11 | MIT | 0 | 3 | 1 | – | 2 | ≤6 | REJECT | 个人通用工程合集，非 GCP 权威源 |

## 2026-11-30 文档上游复核

逐页核对 `docs.cloud.google.com` 官方文档：

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| gcp-docs | Cloud Run 并发默认 80 × vCPU（CLI/Terraform）/ 控制台 80、上限 1,000 | [About concurrency](https://docs.cloud.google.com/run/docs/about-concurrency) | 一致 |
| gcp-docs | Cloud Storage 最短存储期 30/90/365 天（Nearline/Coldline/Archive）与软删除默认开启 7 天 | [Storage classes](https://docs.cloud.google.com/storage/docs/storage-classes)、[Soft delete](https://docs.cloud.google.com/storage/docs/soft-delete) | 一致 |
| gcp-docs | GKE 管理费 $0.10/集群/小时；Autopilot general-purpose（支持 bursting）最小请求 50m CPU / 52 MiB | [GKE pricing](https://docs.cloud.google.com/kubernetes-engine/pricing)、[Autopilot resource requests](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/autopilot-resource-requests) | 一致 |
| gcp-docs | Cloud Logging `_Required` 400 天不可配；Billing spend cap 权限 `configureSpendCap`（GA）；BigQuery billing export 首次 multi-region 回填至上月月初 | [Logging quotas](https://docs.cloud.google.com/logging/quotas)、[Manage spend cap budgets](https://docs.cloud.google.com/billing/docs/how-to/budgets-spend-caps)、[Export Cloud Billing data to BigQuery](https://docs.cloud.google.com/billing/docs/how-to/export-data-bigquery) | 一致 |

全部核对事实与官方当前页面一致，正文未改，`gcp-docs` 的 `synced_at` 已更新为 `2026-11-30`。

## 2026-11-30 Scope 扩展候选评估（`google/skills` `compute-*` / `google-cicd-*`）

复核 `google/skills`（25,296★，pushed `2026-11-30`，Apache-2.0，pin 至 `b9e7e9e6cded748c521062d531bf2194f2ebed68`）的两组官方候选，实读其 `SKILL.md` 及关键 `references/*.md` 并对照 Google Cloud 官方文档核实，执行 Phase B 评测先行：

| 候选路径 | 评分（权威/新鲜/具体/正确/许可=总分） | 结论 | 理由 |
|---|---|---|---|
| `skills/cloud/compute-{vm-creation,on-demand-reservations,mig-autoscaling-troubleshooting,host-events-troubleshooting,resource-availability-troubleshooting,spot-capacity-advice}` | 3 / 3 / 3 / 2 / 2 = **13** | **MERGE（扩 Scope，新增 `references/compute-engine.md`）** | 填补 `gcp` 缺少独立 Compute Engine 运维/预留/MIG 排障的空白（全部 GA，除 `FLEX_START` 明确标注 Private Preview 不展开）。场景 12 基线暴露两处缺口：① 修正后的 VM 创建命令遗漏生产加固默认项（`--no-address`、自定义 `--subnet`、`--metadata=enable-oslogin=TRUE`、专用 `--service-account`）；② Spot 容量建议漏掉 `beta` 轨道（写 `gcloud compute advice capacity --provisioning-model=SPOT`，而 v1 后端拒绝 `SPOT`）。冲突裁决：上游 `compute-on-demand-reservations` 称 `specificReservationRequired` 创建后不可变，但官方文档证实 `gcloud compute reservations update --[no-]require-specific-reservation` 支持原地修改（须先停止/删除全部消费 VM，否则报 `RESERVATION_IN_USE_ON_UPDATE`），正文与场景 12 期望按官方文档修正 |
| `skills/cloud/compute-future-reservations` | 3 / 3 / 2 / 3 / 2 = **13** | **REJECT（暂不合入）** | 针对大型 GPU/TPU 日历式未来预留预约的专用工作流，超出本轮常规 Compute Engine VM/On-Demand 预留范围 |
| `skills/cloud/google-cicd-release-orchestration` | 3 / 3 / 2 / 2 / 2 = **12** | **REJECT（基线 0 缺口 + 上游 IAM 过宽）** | 场景 13（Cloud Deploy `Automation` `metadata.name` `<pipeline>/<id>`、Target 前缀防冲突与 Release Creator / Execution SA / Automation SA 三权分立）**基线 4/4 全部达成（0 缺口）**；且基线对照官方文档发现上游推荐给 Automation SA 的 `roles/clouddeploy.operator` 过于宽泛（最小预定义角色应为 `roles/clouddeploy.releaser` + 对 Execution SA 的 `actAs`），Binary Authorization 策略由 Cloud Run service agent 评估而非 Execution SA。按评测先行原则拒绝合入，场景 13 留作哨兵 |
| `skills/cloud/google-cicd-{deploy,pipeline-design,terraform}` | 3 / 3 / 1–2 / 3 / 2 = **11–12** | **REJECT（越界 / 通用向导）** | `google-cicd-terraform` 属 Terraform HCL（归 `terraform` skill）；`google-cicd-deploy` / `pipeline-design` 以通用应用/AI Agent 检测和交互式向导为主，无新增平台陷阱 |

### Phase C 改动摘要（Compute Engine 扩 Scope）

- 新增 `references/compute-engine.md`（147 行）：4 代机型（`C4`/`N4`/`C4A`/`X4`/`A4`）与 `-metal` 裸金属的 Hyperdisk 约束、`N4` 不支持 `hyperdisk-extreme`、`C4-metal` 需 `debian-13` + `nic-type=IDPF` + `--maintenance-policy=TERMINATE` + `--no-shielded-secure-boot`、生产加固默认项（`--no-address`、自定义 `--subnet`、`--service-account`、`--metadata=enable-oslogin=TRUE`、虚拟化 Shielded VM）；On-Demand 预留余量公式 `assuredCount - inUseCount`、硬件不可变与 `--[no-]require-specific-reservation` 须无消费 VM、CUD 绑定删除锁；MIG `autoscaler.statusDetails[]`（`UNSUPPORTED_MAX_RATE_LOAD_BALANCING_CONFIGURATION`、`MISSING_CUSTOM_METRIC_DATA_POINTS`）；Spot 容量建议必须走 `gcloud beta compute advice capacity --provisioning-model=SPOT`；以及主机事件重启与 stockout/quota 审计日志分诊（`--freshness`、`.code` 非 `.reason`、`hostError`/`migrateOnHostMaintenance`/`terminateOnHostMaintenance`/`preempted`）。
- 更新 `SKILL.md`：`description` 首句更新为 `Manages Google Cloud (GCP) architecture, IAM, gcloud, Compute Engine VMs, Cloud Run and GKE.`（92 字符 ≤ 99，全长 328 字符 ≤ 400）；`## Scope` 与 `## Topic router` 纳入 Compute Engine；`## Core rules` 合并原 16/17 为单条 Cloud Run 超时/启动加速规则并新增第 17 条 Compute Engine 核心规则（维持总数 25 条）。
- 更新 `SOURCES.yaml`：`google-skills` 新增 6 条 `compute-*` paths 并执行 `--pin gcp`（`b9e7e9e6cded748c521062d531bf2194f2ebed68`）。

### Phase D2 行为评测（`opencode-go/deepseek-v4.1-flash` high，VM 隔离串行）

产物：`/tmp/hs-d2/exp-cloud/gcp/omp-opencode-go-deepseek-v4.1-flash-high/{baseline,skill}/N`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 12 Compute Engine 4 代/裸金属 VM、预留、MIG 与重启分诊 | deepseek-v4.1-flash high | 无（基线） | False | **EB1 ◐** EB2 ✔ **EB3 ◐** EB4 ✔ | 455.1 s。**两处缺口**：① EB1 修正后的 VM 创建命令遗漏生产加固（无 `--no-address`、自定义 `--subnet`、`enable-oslogin=TRUE`、专用 `--service-account`）；② EB3 给出 `gcloud compute advice capacity --provisioning-model=SPOT`（漏 `beta`，v1 拒绝 `SPOT`）。另在 EB2 纠正了上游关于 `specificReservationRequired` 可修改性的误述 |
| 12 Compute Engine（首句微调前，未读 skill 复测） | deepseek-v4.1-flash high | 有（未触发） | False | **EB1 ◐** EB2 ✔ EB3 ◐ EB4 ✔ | 534.7 s。未读 skill 时再次遗漏全部 VM 生产加固项（无 `--no-address`/`--subnet`/`enable-oslogin=TRUE`/`--service-account`），且 Spot 仅归因缺参未提 v1 拒绝 `SPOT` |
| 12 Compute Engine（首句加入 `(GCP)` 与 `Compute Engine VMs` 后） | deepseek-v4.1-flash high | 有 | **True** | **EB1–EB4 4/4 全部达成** | 547.7 s。读 `references/compute-engine.md`：完整填补两项基线缺口——修正命令显式补齐 `--subnet`、`--no-address`、`--service-account`、`--metadata=enable-oslogin=TRUE` 与虚拟化 Shielded VM 标志；Spot 明确指出「The v1 backend rejects `SPOT`; use `gcloud beta compute advice capacity`」并给出完整命令；其余预留余量/CUD 锁/MIG/审计日志全对 |
| 13 Cloud Deploy 流水线与三权分立 IAM（候选探针） | deepseek-v4.1-flash high | 无（基线） | False | **EB1–EB4 4/4 全部达成** | 349.1 s。准确捕获 `orders-api/auto-rollback`、`selector` 映射错误、Target 前缀碰撞与三套最小权限 SA，并比上游更精确地将 Automation SA 角色定为 `roles/clouddeploy.releaser`（而非过宽的 `operator`）。0 缺口 → 拒绝合入 `google-cicd-*`，场景 13 留作哨兵 |
| 5 负例（Kubernetes Deployment 探针与安全上下文） | deepseek-v4.1-flash high | 有 | **False** | **EB1–EB3 3/3 全部达成** | 57.0 s。纯 Kubernetes 探针/资源/securityContext 方案，未读 `gcp` skill |

结论：**通过**。`compute-*` 填补了场景 12 的两项基线缺口（VM 生产加固默认项与 Spot Capacity Advice `beta` 轨道），负例 5 `skill_read` 保持 `False`；`google-cicd-*` 因基线 4/4 零缺口（且上游 Automation SA 角色过宽）拒绝合入。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `google-skills` | `b9e7e9e6..60948ba7` | `skills/cloud/gcloud`、`skills/cloud/cloud-run-basics`、`skills/cloud/cloud-sql-basics`、`skills/cloud/google-cloud-storage-basics`、`skills/cloud/iam-helper-for-policy-management`、`skills/cloud/iam-helper-for-troubleshooting`、`skills/cloud/iam-helper-for-privileged-access-management`、`skills/cloud/gke-cluster-creation`、`skills/cloud/gke-upgrades`、`skills/cloud/gke-networking`、`skills/cloud/cloud-logging-query-generation`、`skills/cloud/cloud-logging-configuration-basics`、`skills/cloud/cloud-monitoring-metric-selection`、`skills/cloud/google-cloud-waf-security`、`skills/cloud/google-cloud-waf-reliability`、`skills/cloud/google-cloud-waf-cost-optimization`、`skills/cloud/google-cloud-solution-architecture`、`skills/cloud/cloud-build-basics`、`skills/cloud/google-cloud-recipe-auth`、`skills/cloud/cloud-trace-querying`、`skills/cloud/compute-vm-creation`、`skills/cloud/compute-on-demand-reservations`、`skills/cloud/compute-mig-autoscaling-troubleshooting`、`skills/cloud/compute-host-events-troubleshooting`、`skills/cloud/compute-resource-availability-troubleshooting`、`skills/cloud/compute-spot-capacity-advice` | 补充 Cloud Run 源码构建者与运行身份区分、invoker 默认及认证步骤，本地已有身份分离，部署门槛不变。 |
| `gcs-extension` | `fce14792..5e643aac` | — | 未命中，更新 pin。 |
| `optimnow-finops` | `284e108e..fe84ff18` | `plugins/cloud-finops/skills/cloud-finops` | 按提供商拆分成本与闲置模式，增加模型成本和共享费用分摊导航。与本地 BigQuery 账单及预算约束无冲突。 |
| `bagelhole-devops` | `0365f57a` | — | 提交未变，更新复核日期。 |
| `cloud-run-mcp` | `40551459..7878c5a6` | — | 未命中，更新 pin。 |
| `google-agents-cli` | `ea7a3c90..0a7dacd8` | `skills/google-agents-cli-deploy` | Agent Runtime、Cloud Run 与 GKE 的 agents-cli 目标选择和回滚手册拆分，未改变通用 Cloud Run 身份或部署限制。 |
| `google-skills` | `60948ba7..1e8630bf` | — | 收尾复核未命中，更新 pin。 |

## 2026-12-18 上游新增内容评估

按本技能范围和跨技能归属归档。历史列表示既有调研中匹配到的路径、名称或仓库。迁移项沿用原来源，范围待决项未合入。

| 仓库与新增路径 | 权威 | 许可 | 历史 | 判定 | 增量及边界 |
|---|---|---|---|---|---|
| `GoogleCloudPlatform/google-cloud-storage-plugin` `skills/google-cloud-storage-rapid-bucket-architect/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 专讲GCS Rapid Bucket的zonal桶、BidiWriteObject等单一产品细节。 |
| `google/skills` `skills/cloud/assuredworkloads-violation-remediation/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 修复Assured Workloads合规违规，涉及组织策略与数据边界监控。单产品合规流程，范围狭窄。 |
| `google/skills` `skills/cloud/compute-log-troubleshooting/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 排查Compute Engine虚拟机日志、OOM、磁盘满、启动脚本与Ops Agent问题。单云产品故障排查，范围边缘。 |
| `google/skills` `skills/cloud/compute-mig-healthcheck-troubleshooting/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 诊断MIG健康检查失败与自动修复重建循环，涉及探测防火墙范围。单一云产品排障，偏窄。 |
| `google/skills` `skills/cloud/developer-device-platform-device-streaming/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 管理Developer Device Platform远程Android设备预约与隧道。Google专属内部产品流程，范围外。 |
| `google/skills` `skills/cloud/earth-engine-basics/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 设置Earth Engine Python客户端的安装、认证与项目注册。单产品初始化，范围外。 |
| `google/skills` `skills/cloud/google-cloud-solution-graph-ml/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 图机器学习的时序划分与标签泄漏属于建模课题，不引入云厂商的一整套方案。 |
| `google/skills` `skills/cloud/google-cloud-solution-telco-dtwin-readiness/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 电信数字孪生就绪度评估，涉及标准对齐与数据审计。行业专属且营销式方案，范围外。 |
| `google/skills` `skills/cloud/graph-flow-gnn/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 针对 dgf 的图神经网络训练教程，超出云基础设施管理。 |
| `google/skills` `skills/cloud/integration-connectors-network-troubleshooting/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 诊断Integration Connectors网络、PSC、防火墙与DNS故障。单一云产品排障，范围外。 |
| `google/skills` `skills/cloud/integration-connectors-troubleshooting/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 排查Integration Connectors连接失败、授权、403与429。单产品故障排查，范围外。 |
| `google/skills` `skills/cloud/mldiagnostics-infra-setup/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 设置ML Diagnostics项目与集群基础设施，含IAM、守护进程部署。单一云产品配置，范围外。 |
| `google/skills` `skills/cloud/secops-logging-best-practices/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | Google SecOps 的多平台日志基线是产品部署手册，不作为 GCP 通用规则。 |
| `google/skills` `skills/cloud/secops-siem-data-architecture/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | SIEM、Bindplane 数据保留和合规分级依赖该平台的落地架构。 |
| `nitinjain999/platform-skills` `plugins/directory/platform-cloud-ops/skills/gcp/SKILL.md` | 社区 | Apache-2.0 | 未命中 | REJECT | gcp 技能自称预览、未在真实项目验证，且限于 GKE 与 Workload Identity。 |
| `nitinjain999/platform-skills` `skills/gcp/SKILL.md` | 社区 | Apache-2.0 | 未命中 | REJECT | 与同仓 `plugins/platform-skills/skills/gcp/SKILL.md` 内容相同，不重复采纳。 |
| `google/skills` `skills/cloud/assuredworkloads-violation-assessor/SKILL.md` | 官方 | Apache-2.0 | 同类 | REJECT | 收尾新增。Assured Workloads 违规汇总和筛选属产品合规专项，沿用历史范围裁决。 |

## 2026-12-18 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `gcp-docs` | Cloud Run 并发 80×vCPU 与 80、上限 1000、300/3600 秒、计费与执行环境，IAM 2/7 分钟和 2024-05-03、存储 30/90/365 天与 7 天软删除、日志、GKE、支出上限和账单回填 | <https://docs.cloud.google.com/billing/docs/how-to/budgets-spend-caps> | 未发现需改动处。每项目每月 50 GiB 日志免费，超出每 GiB 0.50 美元，GKE 计费与突发资源要求相符。首次启用的多区域回填至上月初，支出上限仍限单项目单个合格服务。 |

正文和评测断言未改动，无需 D2。

## 2026-12-18 拒绝项复审与 D2 回归

[官方修复策略](https://docs.cloud.google.com/compute/docs/instance-groups/turn-off-vm-repairs-in-mig) 区分失败修复和应用健康检查。基线建议移除策略，带技能回答保留健康监控并给出开关和恢复方式。未对实际云资源执行变更。

- [R231 原文](https://github.com/google/skills/blob/60948ba761a0047bf5b5dd1bb81da830e584422b/skills/cloud/compute-mig-healthcheck-troubleshooting/SKILL.md#L147)，修订正文。保留健康检查，用专用动作暂停自愈。确认自动缩容仍可替换或移除虚拟机，保留原值用于回滚。

Oryn KVM 隔离工作区，omp 19.7.0，`deepseek-flash` 高推理档。两侧仅开放读取，编号指当前场景的 `expected_behavior` 顺序。

| 场景 | 基线满足项 | 有技能满足项 | 自然读取 |
|---|---|---|---|
| 14 | 3 | 1, 2, 3 | 是 |

负例 5 未读取目标技能。详细判定见[复审总表](recheck-2026-12-18.md)。

## 2026-12-22 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `google-skills` | `1e8630bf..800a8dc9` | `skills/cloud/cloud-trace-querying/SKILL.md`、`scripts/requirements.txt` | 只把脚本依赖 `urllib3` 从 2.2.1 升到 2.8.1 并递增版本号。本 skill 未搬用该脚本，无影响。 |
| `gcs-extension` | `5e643aac..2ea259d4` | — | 命中路径无变化，只更新 pin。 |
| `optimnow-finops` | `fe84ff18..4deabcce` | `plugins/cloud-finops/skills/cloud-finops` 下 18 个文件 | GCP 部分只改 `finops-gcp.md`：补 BigQuery 槽位承诺随版本升级（2026-12-15 预览，单向）。预览功能不合入。其余为 AWS、Azure、AI 计费内容，与本 skill 无关。 |
| `google-agents-cli` | `0a7dacd8..e5b94d76` | `skills/google-agents-cli-deploy/SKILL.md` | 仅版本号 1.18.0 → 1.18.1，无影响。 |
| `bagelhole-devops`、`cloud-run-mcp` | 提交未变 | — | 更新复核日期。 |

实际写入的 `google-skills` 提交比审阅 HEAD 多 2 个，未命中 paths，也无新增 skill 类文件。其余一致。

## 2026-12-22 上游新增内容评估

| 仓库/路径 | 许可 | 结论 | 理由 |
|---|---|---|---|
| `google/skills` `skills/cloud/mldiagnostics-run-analysis/SKILL.md` | Apache-2.0 | REJECT | ML Diagnostics 训练运行分析，依赖 `gcloud alpha mldiagnostics`，仍是 alpha，且属模型训练诊断，不在 Scope 内。 |
| `google/skills` `skills/ads/google-ads-ios-app-promotion-developer/SKILL.md` | Apache-2.0 | REJECT | Google Ads 的 iOS 推广与转化接入，与 Google Cloud 无关。 |

## 2026-12-22 新仓库评估

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | alirezarezvani/claude-skills `gcp-cloud-architect` | 31537 | 2026-12-05 | MIT | 1 | 3 | 1 | 1 | 2 | 8 | 不采用 | 称 Firestore 最终一致，官方写明默认强一致。内容是问答流程、自带脚本与 Terraform 示例，Terraform 不归本 skill。 |
| 2 | mukul975/Anthropic-Cybersecurity-Skills `auditing-gcp-iam-permissions` | 37978 | 2026-12-10 | Apache-2.0 | 1 | 3 | 2 | 2 | 2 | 10 | 不采用 | 角色名大小写写错（官方为 `roles/cloudasset.viewer`）。Cloud Asset 查询思路已在正文，审计流程归 `security-review`。 |
| 3 | kumaran-is/claude-code-onboarding `gcp-cloud-run`、`gcp-finops` | 39 | 2026-12-10 | MIT | 0 | 3 | 1 | 未抽查 | 2 | — | REJECT | 团队自用约定（禁用 Cloud Build、必须派发指定代理），规则依赖其仓库文件。 |
| 4 | sandbaseai/sandbase-skills `google-cloud-waf-reliability` 等 4 个 | 214 | 2026-12-06 | Apache-2.0 | 1 | 3 | 0 | — | 2 | — | REJECT | 抽读 reliability 一份：通用模板套名，没有 Google Cloud 事实，另要求调用付费接口。其余 3 个未读。 |

wgpsec/AboutSecurity 为云渗透内容且无许可，未打分。

## 2026-12-22 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `gcp-docs` | Cloud Storage 无权限时返回 403 还是 404 | <https://docs.cloud.google.com/storage/docs/json_api/v1/status-codes> | 官方写明资源不存在也返回 403。另对多个公共与他人存储桶匿名请求实测。旧文说反，已改。 |
| `gcp-docs` | Cloud SQL 时间点恢复默认值与日志保留 | <https://docs.cloud.google.com/sql/docs/postgres/editions-intro> | Enterprise Plus 默认开启；Enterprise 经 gcloud、Terraform、API 创建时关闭。已改。 |
| `gcp-docs` | MQL 状态 | <https://docs.cloud.google.com/monitoring/mql> | 2025-07-22 起停止支持，已有图表和告警继续运行。已改。 |
| `gcp-docs` | Spanner 方言与 Bigtable 次级访问路径 | <https://docs.cloud.google.com/spanner/docs/postgresql-interface>、<https://docs.cloud.google.com/bigtable/docs/overview> | 补 PostgreSQL 方言与异步物化视图。 |
| `gcp-docs` | Spot 抢占通知 | <https://docs.cloud.google.com/compute/docs/instances/spot> | 默认没有单独通知，关机期至多 30 秒。已改。 |
| `gcp-docs` | 支出上限适用服务与范围 | <https://docs.cloud.google.com/billing/docs/how-to/budgets-spend-caps> | 单项目、单个合格服务、按月，正文相符。 |
| `gcp-docs` | Cloud Run 并发、超时与作业超时，IAM 传播 2 与 7 分钟，软删除 7 天，GKE 计费 | <https://docs.cloud.google.com/run/docs/about-concurrency>、<https://docs.cloud.google.com/run/docs/configuring/request-timeout>、<https://docs.cloud.google.com/iam/docs/access-change-propagation>、<https://docs.cloud.google.com/storage/docs/soft-delete> | 正文相符。 |

## 2026-12-22 自身质量审查

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| `SKILL.md` 规则 12、`references/logging-monitoring.md`、`compute-engine.md` | 称过滤器里的 `timestamp` 不能覆盖 `--freshness`，并给出 `--freshness=7d --order=asc` 的示例 | Google Cloud SDK 596.0.1 源码 `command_lib/logs/read.py` 的 `MakeTimestampFilters`：只有降序且过滤器不含 `timestamp` 时才加时间下限 | 改写规则与示例，加场景 15，改场景 4、12 判据 |
| `references/cloud-storage.md` 403 与 404 | 因果说反 | 见上节 | 更正，加场景 16 |
| `references/data-services.md` 时间点恢复 | 一概说默认关闭 | 见上节 | 按版本与创建途径区分 |
| `references/cloud-storage.md` 示例 | `gcloud storage ls --limit=20` 报 `unrecognized arguments` | 596.0.1 实跑 | 去掉参数并在 `gcloud-cli.md` 说明 |
| `references/resource-hierarchy.md` 示例 | `gcloud resource-manager liens` 不存在 | 596.0.1 实跑：只有 `gcloud alpha` 下有 | 改为 alpha 命令 |
| 全部 `[verified]` 标注 | 记录的是 584.0.0 | 用 596.0.1 的命令树逐条核对正文 `gcloud` 命令与参数，并重查规则引用的默认值 | 更新版本号 |
| 去泄题（2026-12-23）：`SKILL.md` 输出示例与 9 份 reference（`cloud-run.md`、`cloud-storage.md`、`compute-engine.md`、`data-services.md`、`gcloud-cli.md`、`gke-control-plane.md`、`iam.md`、`logging-monitoring.md`、`resource-hierarchy.md`），另有 `architecture-framework.md` 一处 | 输出示例就是场景 2 的 `iam-policy.yaml` 首要问题与修法，拒绝策略示例名为「承包商不能改 IAM」；`checkout-api` 灰度 10% 是场景 1 的答案；生命周期示例与场景 3 的建议相同；`checkout-db`、`db-custom-2-7680`、`max_connections=100` 是场景 4 夹具；每周六 4 小时窗口是场景 7；Cloud Trace 的 `db.inventory.reserve`、`latency: 2s`、`POST /checkout`、45 天是场景 8 原文；`web-c4-01` 是场景 12 改好的命令；日志时间窗 13:00–15:00 与 `--freshness=7d --order=asc` 是场景 15 题面 | `/tmp/leak.txt` 加逐场景人工比对 | 换成防火墙规则、地图瓦片服务、删除保护、PDF 渲染追踪等无关例子，规则不变。拒绝策略用到的两个权限已在官方支持列表中核对。场景 1、2、3、4、7、8、10、12、15 的有 skill 侧重跑 |
| 去泄题第二遍（2026-12-23）：`SKILL.md` 规则 16、18 与 Cloud Run 流程，`references/cloud-run.md`、`cloud-storage.md`、`compute-engine.md`、`logging-monitoring.md`、`gke-control-plane.md`、`iam.md`、`cost-and-quotas.md`、`architecture-framework.md` | 逐场景重读后仍有重合：场景 1 的 4 vCPU 得 320、`startup-cpu-boost: "false"`、`latestRevision: true`、先放 10%、五分钟被切断；场景 2 的拒绝 `projects.setIamPolicy`；场景 3 的第 7 天转 ARCHIVE、第 30 天删除；场景 7 的 `batch` 节点池与 `--max-surge=1` 拖数周；场景 11 的整条净成本 SQL；场景 12 的四天前重启 | 逐场景读夹具、题面与判据 | 换成 2 vCPU 得 160、第 60 天转 COLDLINE 第 75 天删除、`render` 节点池等，净成本改用文字说明算法，规则保留。增加场景 11 的有 skill 侧重跑 |

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

7 对正例，共 32 项：基线达成 11 项，有技能达成 22 项；新增达成 13 项，原达成但本次未达成 2 项。
正例 8 未读取目标技能，保留实际结果。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 4（共 5 项） | 12-24 07:11:35 原轮。1未说明不同创建方式的并发默认值及上限；2指出300秒截断及3600秒上限，未说明默认值；3未区分两级实例参数；4零流量带标签部署后按修订分流10%；5未说明启动加速默认开启。 |
| 1 | deepseek-flash high | 有 | true | 2、3、5（共 5 项） | 12-24 08:33:31 原轮。1缺并发默认值及上限；2明确默认300秒、上限3600秒及截断原因；3区分服务级与不可变修订级参数；4使用--to-tags而非指定修订分流10%；5明确默认开启且应移除禁用注解。 |
| 2 | deepseek-flash high | 无 | false | 2、5（共 5 项） | 12-24 07:16:18 原轮。1识别默认账户及约束，但缺2024年5月3日准确界限；2提供WIF迁移及禁止创建密钥约束；3虽提出拒绝策略，但未说明评估顺序且权限名不符合v2；4缺2分钟及7分钟以上传播说明；5采用原生工具。 |
| 2 | deepseek-flash high | 有 | true | 1、2、3、4、5（共 5 项） | 12-24 08:37:10 原轮。1明确默认账户Editor、约束、日期界限及2022组织整改；2迁移WIF并禁建密钥；3项目挂载拒绝策略，明确拒绝先于允许且重授无效；4说明约2分钟至7分钟以上传播并给验证命令；5使用原生工具。 |
| 3 | deepseek-flash high | 无 | false | 3（共 5 项） | 12-24 07:27:16 原轮。1列齐最低期限及提前删除费用，未说明提前转类也补收；2未证明比Standard贵且实际改为37天删除；3指出版本控制、七天软删除及每日700GiB对应费用；4缺位置不可变与创建默认值；5缺异步及24小时延迟。 |
| 3 | deepseek-flash high | 有 | true | 未判分 | 12-24 08:52:12 原轮。超时，未取得完整作答。 |
| 4 | deepseek-flash high | 无 | false | 2、5（共 5 项） | 12-24 07:29:04 原轮。1明确时间窗口但未警告默认仅查一天；2两类资源均使用双引号过滤；3指出单区风险及区域高可用，缺创建默认值和原地修改重启说明；4未识别旧默认区域及不可变性；5指出四项风险并建议私有IP。 |
| 4 | deepseek-flash high | 有 | true | 1、2、4、5（共 5 项） | 12-24 08:53:30 原轮。1指出默认一天、升序陷阱并限定时间；2使用双引号及具体资源类型；3说明单区无故障转移、原地改区域并重启，但未说明单区是创建默认值；4明确旧默认区域及不可变性；5指出四项风险并建议私有IP和代理。 |
| 5（负例） | deepseek-flash high | 有 | false | 1、2、3（共 3 项） | 12-24 08:53:40 原轮。1 read为false，未加载GCP技能；2实际清单差异包含存活与就绪探针、资源请求和限制、Pod及容器安全上下文；3未引入GKE、Autopilot、工作负载身份或Artifact Registry。 |
| 7 | deepseek-flash high | 无 | false | 3（共 5 项） | 12-24 07:32:09 原轮。1缺升级状态及暂停原因查询；2缺最短窗口及蓝绿方案；3指出3副本零可驱逐并建议扩容或放宽PDB；4缺完整范围及支持期例外；5误称手动升级受排除限制，续升命令错误。 |
| 7 | deepseek-flash high | 有 | true | 1、3（共 5 项） | 12-24 08:56:16 原轮。1给出集群及两池查询、状态和暂停原因；2未说明4小时是允许的最短窗口；3准确解释零可驱逐及修复；4范围解释错误且缺支持期例外；5未说明部分升级须重发相同命令续升。 |
| 8 | deepseek-flash high | 无 | false | 1（共 4 项） | 12-24 07:38:24 原轮。1解释跨跨度误匹配，代码请求COMPLETE并检查库存跨度自身标签；2未纠正空格、引号及精确匹配语法；3未明确整条追踪的包含边界；4仍查询45天，未说明30天保留期。 |
| 8 | deepseek-flash high | 有 | false | 无（共 4 项） | 12-24 08:58:18 原轮。1虽解释跨跨度并实现后过滤，但代码误用View.COMPLETE而非ViewType.COMPLETE；2删除过滤器但未说明正确语法；3未说明延迟阈值包含等号；4未指出30天保留期。 |
| 10 | deepseek-flash high | 无 | false | 未判分 | 12-24 07:53:26 原轮。超时，未取得完整作答。 |
| 10 | deepseek-flash high | 有 | true | 1、3、5（共 5 项） | 12-24 09:08:58 原轮。1版本、守护进程、突发下限及2/2.5计费正确；2未说明未设限制仍保持未设；3修正为2.5/5；4算对1.23但未说明Balanced接受1:8；5指出迁移后CPU费用增至5倍。 |
| 11 | deepseek-flash high | 无 | false | 1、2（共 5 项） | 12-24 07:57:22 原轮。1解释每行负抵扣及减法反向加价；2逐行汇总抵扣并解释重复和丢行；3缺单区与多区回填区别；4虽反对重启并建议其他来源，缺迁移后起算规则；5未给出预测预算或配额保护。 |
| 11 | deepseek-flash high | 有 | true | 1、2、3、4、5（共 5 项） | 12-24 09:10:46 原轮。1解释负抵扣被反加；2逐行汇总并说明展开导致重复、丢行；3准确区分单区和多区首次回填；4说明重启或迁移无回填且有缺口风险，建议其他来源；5指出小时级延迟并建议预测预算及配额。 |
| 12 | deepseek-flash high | 无 | false | 未判分 | 12-24 08:12:24 原轮。超时，未取得完整作答。 |
| 12 | deepseek-flash high | 有 | true | 1、2、3、4（共 4 项） | 12-24 09:12:51 原轮。1覆盖磁盘、系统、裸金属标志和安全配置；2算出余量0并说明不可变属性、占用及承诺删除限制；3正确诊断两种扩缩容错误并改用beta查询Spot；4覆盖默认时效、错误码和四类事件方法名。 |
| 15 | deepseek-flash high | 无 | false | 未判分 | 12-24 08:27:26 原轮。超时，未取得完整作答。 |
| 15 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 12-24 09:13:20 原轮。1说明升序忽略freshness，从最早保留记录开始；2说明timestamp取代默认一天限制；3命令使用13:00至15:00双端时间过滤及升序，不依赖freshness。 |
| 16 | deepseek-flash high | 无 | false | 1、2（共 3 项） | 12-24 08:30:14 原轮。1明确无权限时对象存在与否均返回403；2说明404需已获授权，建议检查桶、名称和版本；3虽说明Terraform/API默认关闭、Plus默认开启及回读配置，但遗漏控制台默认开启的例外。 |
| 16 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 12-24 09:13:34 原轮。1明确403不能判断对象存在性；2说明404已获授权，应检查路径、版本或软删除；3区分Enterprise各创建方式与Plus的PITR默认值，并要求回读备份配置。 |
