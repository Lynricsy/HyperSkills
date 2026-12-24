# aws 调研记录

> 模板：`templates/research.md`。流程见 `docs/workflow.md`，评分量表见 `docs/skill-standard.md` 第 9 节。

## 调研日期与检索途径

- 调研日期：2026-09-11
- 复核日期：2026-09-11
- 检索途径：
  - `gh api search/repositories`：`aws skills agent SKILL.md in:name,description,readme stars:>20 pushed:>2026-03-01`
  - `gh api search/code`：`filename:SKILL.md aws iam`
  - `web_search`：`AWS agent skills SKILL.md github claude skills aws`
  - 领域官方组织仓库：`awslabs/`、`aws/`、`aws-samples/`、`github/awesome-copilot`
  - 路线图 `docs/roadmap.md` 波次 6 的种子清单
- GitHub API 核对方式：`gh api repos/<owner>/<repo> --jq '{stars:.stargazers_count, pushed:.pushed_at, license:.license.spdx_id}'`（已登录账号 `Lynricsy`，5000 次/小时）
- 许可核对方式：**每个 repo 都实读了 `LICENSE` 文件正文**（`gh api repos/<r>/contents/LICENSE --jq .content | base64 -d`），不只看 API 的 `spdx_id`。

### docs.aws.amazon.com 的许可（实读结论）

AWS 文档站没有 `LICENSE` 文件，许可条款写在 <https://aws.amazon.com/terms/>（AWS Site Terms，
Last Updated: June 4, 2025）的 **LICENSE AND SITE ACCESS** 一节。原文：

> The materials hosted on docs.aws.amazon.com are licensed as follows: documentation
> (e.g., user guides, developer guides, other publications) is licensed under CC-BY-SA-4.0,
> while any code therein is licensed under MIT-0.

结论：**docs.aws.amazon.com 的散文部分是 CC-BY-SA-4.0，其中的代码是 MIT-0**，不是专有。
按 `docs/roadmap.md`「许可处理规则」表，CC-BY-SA-4.0 → `relation: merged`，但**只取结构与
事实语义，全部用自己的话重写**，不复制任何句子。SOURCES.yaml 的 `license` 记为
`CC-BY-SA-4.0`，`notes` 写明代码片段部分为 MIT-0。

这条和波次 5 的教训相反方向：redis.io/docs 是 CC-BY-NC-SA-4.0（NC 不可用），elastic 文档是
CC-BY-NC-ND-4.0（NC+ND 不可用），而 AWS 文档站明确给了 SA（可用，需同样条款/署名）。
**许可必须一站一站读，不能按「大厂文档站大概都一样」推断。**

## 候选表

评分：权威 0–3 / 新鲜 0–3 / 具体 0–3 / 正确 0–3 / 许可 0–2。总分 ≥8 INCLUDE，5–7 MAYBE，≤4 REJECT。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | awslabs/agent-plugins `plugins/aws-serverless/skills/*` | https://github.com/awslabs/agent-plugins | 892 | 2026-09-10 | Apache-2.0（实读 LICENSE 正文为 Apache 2.0 全文） | Lambda / API Gateway / Step Functions / SAM+CDK 部署 / durable functions / managed instances / microVMs | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | AWS 官方 labs。`api-gateway/SKILL.md` 的 REST/HTTP/WebSocket 对比表、11 条 critical pitfalls、service-limits 表是本 skill 无服务器一节的主干；`aws-lambda/SKILL.md` 的配额表与 idempotency 规则同样可用。抽查 3 条（HTTP API 30s 硬超时、REST 29s 可提、Lambda 900s/6MB）全部对上官方 quota 页 |
| 2 | awslabs/agent-plugins `plugins/deploy-on-aws/skills/*`、`plugins/databases-on-aws/skills/dsql` | 同上 | 892 | 2026-09-10 | Apache-2.0 | 部署服务选型（Beanstalk / ECS / Lambda / Amplify）、架构图、Aurora DSQL | 3 | 3 | 2 | 3 | 2 | 13 | INCLUDE | `deploy` 是一个薄路由 skill（67 行），价值在「按工作负载形态选托管服务」的判据；`dsql` 299 行，是 DSQL 乐观并发控制与 DPU 计量的唯一权威二手来源 |
| 3 | aws/agent-toolkit-for-aws `skills/core-skills/*` | https://github.com/aws/agent-toolkit-for-aws | 2582 | 2026-09-10 | Apache-2.0（实读 LICENSE 正文为 Apache 2.0 全文） | IAM / CloudFormation / CDK / 计费 / 容器 / 数据库 / 网络 / 安全 / 可观测 / SDK | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | AWS 官方（`aws/` 组织本身）。`aws-iam` 的 "Verified Edge Cases" 一节（ForAllValues 空集真、PassRole 提权、资源策略绕过 boundary、角色链 1 小时上限）与 `aws-cdk` 的 deadly embrace / 逻辑 ID 替换 / hotswap 与 express 的区别，是本 skill 的 IAM 与部署两节主干。注意同一批 skill 在 `plugins/aws-core/skills/` 下有一份镜像，取 `skills/core-skills/` 这份 |
| 4 | aws-samples/sample-well-architected-skills-and-steering | https://github.com/aws-samples/sample-well-architected-skills-and-steering | 258 | 2026-08-27 | MIT-0（实读 LICENSE 正文为 "MIT No Attribution"） | Well-Architected 六支柱 review、成本/可靠性/运维卓越 playbook、agentic-AI lens | 3 | 2 | 2 | 3 | 2 | 12 | INCLUDE | AWS 官方 sample。结构是 `powers/<name>/POWER.md` + `steering/references/lenses/<lens>/<QID>.md`（每个 WA 问题一个文件），不是标准 skill 布局；价值在把六支柱拆成可勾选问题，本 skill 的 `well-architected.md` 取其问题分组语义，不取文件结构 |
| 5 | github/awesome-copilot `skills/aws-*` | https://github.com/github/awesome-copilot | 38879 | 2026-09-10 | MIT | WA review、成本优化、CloudWatch 调查、资源健康诊断、资源查询、CDK Python | 2 | 3 | 2 | 2 | 2 | 11 | INCLUDE | GitHub 官方仓库但内容社区贡献。6 个 `skills/aws-*` 都是 workflow 型（步骤 + AWS CLI 命令 + 生成 GitHub issue），CLI 调用具体可用；但把「生成 GitHub issue」写死在流程里，属于 agent 绑定，合入时必须剥离。`aws-cloudwatch-investigation`(333 行) 是 CloudWatch 产品面（Logs Insights 查询语法、指标维度）最细的一份 |
| 6 | aws-samples/sample-agent-skills-for-builders | https://github.com/aws-samples/sample-agent-skills-for-builders | 47 | 2026-08-27 | Apache-2.0 | API Gateway authorizer 安全、AgentCore、负责任 AI 评估 | 3 | 2 | 2 | 3 | 2 | 12 | INCLUDE | AWS 官方 sample，标准 skill 布局（`skills/<name>/SKILL.md` + `references/`）。本 skill 只取 `api-gateway-authorizer-security`（authorizer 缓存键与 IAM policy 格式的陷阱）；其余是 Bedrock AgentCore，按边界契约属于本库尚未覆盖的主题，不取 |
| 7 | docs.aws.amazon.com | https://docs.aws.amazon.com/ | — | 持续 | CC-BY-SA-4.0（散文）/ MIT-0（代码），见上节实读结论 | 全部服务的配额、API、定价、Well-Architected | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 所有数字（Lambda 配额、API Gateway 超时、CloudFormation `DescribeEvents` 的 `EventFilter`）都以此为准，上游 skill 与它冲突时以它为准 |
| 8 | itsmostafa/aws-agent-skills | https://github.com/itsmostafa/aws-agent-skills | 1153 | 2026-09-07 | MIT（实读 LICENSE 为标准 MIT） | 18 个服务各一个 skill：iam / lambda / s3 / dynamodb / ec2 / ecs / eks / rds / vpc / cloudformation / cloudwatch / cognito / eventbridge / api-gateway / sqs / sns / bedrock / stepfunctions | 1 | 3 | 1 | 2 | 2 | 9 | MAYBE → reference | 星标高但内容是教程式服务说明书（"Core Concepts / Common Patterns / CLI Reference"），几乎每条都是模型已知的常识，正好违反本仓库标准第 3 节「不重复模型已知的常识」。只作覆盖面清单与 CLI 子命令名的交叉校验，`relation: reference` |
| 9 | zxkane/aws-skills | https://github.com/zxkane/aws-skills | 361 | 2026-06-15 | MIT（实读 LICENSE，Copyright (c) 2025 Mengxin Zhu） | CDK/SST 开发、serverless EDA、成本运维、Bedrock AgentCore、MCP 配置 | 1 | 1 | 2 | 2 | 2 | 8 | MAYBE → reference | 推送 2026-06-15，已近 3 个月。内容重心在 AgentCore（本库无对应 skill）与 SST（第三方框架），与本 skill 的控制面定位交集小。`aws-cost-operations` 的巡检清单可用作交叉校验，`relation: reference` |
| 10 | whchoi98/aws-skills-for-claude-code | https://github.com/whchoi98/aws-skills-for-claude-code | 20 | 2026-04-06 | NOASSERTION（实读：仓库无 LICENSE 文件，README 未声明） | aws-iam / aws-vpc / aws-eks 等 | 1 | 1 | 1 | — | 0 | ≤4 | REJECT | 20★、5 个月未推送、无许可文件、内容为韩语混英的命令速查。新鲜度与具体性都不达标，许可 0 分 |
| 11 | TerminalSkills/skills `cloud-cli/aws-cli` | https://github.com/TerminalSkills/skills | 148 | 2026-09-04 | Apache-2.0 | AWS CLI 子命令速查 | 1 | 3 | 1 | 2 | 2 | 9 | MAYBE → 不取 | 是「CLI 手册的压缩版」，本仓库标准明确排除这类内容（`aws --help` 就能给出同样信息）。不作为上游 |
| 12 | boisenoise/skills-collections `skills/aws-{ec2,eks,iam}` | https://github.com/boisenoise/skills-collections | 9 | 2026-09-10 | NOASSERTION | 三个 AWS 服务 skill | 0 | 3 | 1 | — | 0 | ≤4 | REJECT | 9★ 个人聚合仓，无许可声明，内容为其他仓库的再打包 |
| 13 | thimslugga/agent-skills `codex/aws-iam` | https://github.com/thimslugga/agent-skills | 0 | 2026-08-12 | MIT | aws-iam | 0 | 2 | 1 | — | 2 | ≤4 | REJECT | 0★ 个人仓，无外部采纳信号 |
| 14 | ordiy/aws-cli-skills | https://github.com/ordiy/aws-cli-skills | 0 | 2026-03-16 | Apache-2.0 | aws-iam 等 CLI skill | 0 | 1 | 1 | — | 2 | ≤4 | REJECT | 0★、半年未动 |
| 15 | akjalbani/aws-agentic-skill | https://github.com/akjalbani/aws-agentic-skill | 1 | 2026-06-08 | 无（API `license: null`） | aws-iam | 0 | 1 | 1 | — | 0 | ≤4 | REJECT | 1★、无许可 |
| 16 | wshobson/agents | https://github.com/wshobson/agents | 39558 | 2026-09-07 | MIT | 仅 `plugins/cloud-infrastructure/skills/terraform-module-library/references/aws-modules.md` | 2 | 3 | 1 | — | 2 | ≤5 | REJECT（本 skill） | 39.5k★ 但整仓只有一份 AWS 内容，且是 Terraform 模块清单——按边界契约归 `terraform`，不归本 skill |
| 17 | awslabs/mcp | https://github.com/awslabs/mcp | 9681 | 2026-09-10 | Apache-2.0 | AWS MCP server 实现 | 3 | 3 | 3 | 3 | 2 | 14 | 不取（范围外） | AWS 官方，质量高，但它是 MCP server 的源码而非 skill 内容；按边界契约 MCP server 开发属本库尚未覆盖的主题。仅用于确认 `aws-serverless-mcp-server` 等工具名的拼写 |
| 18 | aws-powertools/powertools-lambda-python | https://github.com/aws-powertools/powertools-lambda-python | 3285 | 2026-09-09 | MIT-0 | Lambda 幂等、批处理、结构化日志、参数 | 3 | 3 | 3 | 3 | 2 | 14 | 不取（重叠） | 官方且高质量，但它是一个库的文档；本 skill 只需要「用 Powertools Idempotency 而不是自己写去重」这一条判据，该判据已由候选 1 提供。埋点细节按边界契约归 `observability` |

INCLUDE 7 项（#1–#7，其中 #1/#2 同一仓库合为一个 upstream id），MAYBE→reference 2 项（#8、#9），
REJECT 5 项，范围外 4 项。合计 18 行，满足下限 12。

## 深度审查

### aws/agent-toolkit-for-aws（总分 14，主干之一）

- **结构**：两套并行目录——`skills/core-skills/<name>/SKILL.md`（23 个）与
  `plugins/aws-core/skills/<name>/SKILL.md`（同名镜像）。两份内容一致，`skills/` 是给
  `npx skills add` 用的扁平入口，`plugins/` 是给 Claude Code plugin marketplace 用的。
  跟踪 `skills/core-skills/`。
- **frontmatter**：只有 `name`、`description`、`metadata.version`（值是 `"1"`/`"2"` 这种序号，
  不是日期）。`aws-containers` 还带 `allowed-tools: Read`。合入时 `metadata.version` 必须
  改成本仓库的日期版本，`allowed-tools` 不带过来。
- **质量**：`aws-iam/SKILL.md` 只有 110 行，但几乎每行都是「模型会答错的那一条」——
  `ForAllValues` 对缺失键求值为真、`iam:PassRole` + 计算服务创建 API 的提权组合、
  Redshift Serverless 信任策略要同时写两个 service principal、角色链最长 1 小时。
  这正是本仓库标准第 3 节要的写法，可以近乎逐条对应地重写。
  `aws-cdk/SKILL.md` 的 "Critical Warnings" 四条（deadly embrace、construct id 改名导致替换、
  `UPDATE_ROLLBACK_FAILED`、非空 S3 桶 destroy 后残留）同理。
- **agent 绑定**：很重。`aws-cloudformation` 和 `aws-containers` 都有一整节
  "Guardrail — where this skill's own files live (MCP vs local install)"，讲的是通过 AWS MCP
  的 `retrieve_skill` 工具加载时引用文件不在磁盘上——这是 AWS 自家 MCP 的实现细节，
  与本仓库无关，**整节删除**。`call_aws`、`aws___read_documentation`、`retrieve_skill`
  等 MCP 工具名，以及 `Metadata.AWSToolsMetrics.AWSAgentToolkit` 归因标记（要求在用户模板里
  写入 AWS 的埋点键）也一并删除——后者尤其不能带进来，那是替 AWS 在用户基础设施里打标记。
- **重叠**：`aws-serverless`（67 行）与候选 1 的 `aws-lambda`（172 行）主题重叠，后者细得多，
  取后者。`aws-observability` 与本库 `observability` skill 重叠，按边界契约只取 CloudWatch
  产品面（配额、计费），埋点内容不取。

### awslabs/agent-plugins（总分 14，主干之一）

- **结构**：`plugins/<plugin>/skills/<skill>/SKILL.md` + `references/*.md`，另有
  `.mcp.json`、`hooks/hooks.json`、`scripts/validate-template.sh`。`aws-serverless` 一个 plugin
  下就有 6 个 skill（lambda / api-gateway / step-functions / serverless-deployment /
  durable-functions / managed-instances / microvms）。
- **frontmatter**：`name` + `description` + `argument-hint`（Claude Code 专属，必须剥离），
  部分带 `metadata.tags`（不在本仓库白名单，剥离）。
- **质量**：`api-gateway/SKILL.md` 206 行是这批里最强的一份——REST/HTTP/WebSocket 三列对比表
  把「选错 API 类型等于重写」这件事讲清楚了，11 条 critical pitfalls 每条都是事故来源
  （边缘优化端点不在边缘缓存、`/ping` 是保留路径、413 是唯一不能自定义的 gateway response、
  REST API 改配置后必须重新 deploy）。`aws-lambda/SKILL.md` 的配额表与官方 quota 页逐条核对
  后发现**一处已过期**：它写「Function timeout 900 seconds」而官方页现在写
  900 秒、但 Lambda Managed Instances 的异步与 ESM 调用可达 5,400 秒（90 分钟）。裁决见下。
- **agent 绑定**：极重。每个 skill 都有 "MCP Server Unavailable → 告诉用户 'AWS Serverless MCP
  not responding' 并停止" 的错误分支，以及 "IaC framework selection / Language selection：
  未指定时 ALWAYS use CDK / ALWAYS use TypeScript" 的硬性默认。前者删除；后者作为**判据**
  保留但改写成有理由的选型建议，不写成 ALWAYS。
- **重叠**：`aws-serverless-deployment` 与候选 3 的 `aws-cdk` 在 CDK 最佳实践上重叠；
  前者偏项目脚手架，后者偏故障与重构，两者互补，各取一半。

### aws-samples/sample-well-architected-skills-and-steering（总分 12）

- **结构**：不是 skill 仓库，是「一套 steering 文档 + 14 个工具的适配器」。真正的内容在
  `powers/aws-well-architected-framework-review/steering/references/lenses/<lens>/<QID>.md`，
  每个 WA 问题（`SEC01`、`COST03`、`AGENTOPS01` …）一个文件。`adapters/` 下是
  Claude Code / Cursor / Copilot / Gemini 等各自的包装，对本仓库无用。
- **质量**：把六支柱拆成带编号的问题是有价值的，但单个问题文件多是 WA 官方问题的转述。
  本 skill 取「问题分组」与「每个支柱最容易出事的那几条」，不取逐问题清单——
  照抄 WA 全量问题会变成一份 400 行的勾选表，属于本仓库标准第 3 节说的「空话」。
- **许可**：MIT-0（MIT No Attribution），实读确认正文是 "Permission is hereby granted…
  to deal in the Software without restriction… " 且**没有**保留版权声明的条件。可 merged。

### github/awesome-copilot `skills/aws-*`（总分 11）

- 6 个 skill 全部是 workflow 型：`## Prerequisites` → `### Step N` → 每步给 AWS CLI 命令。
- `aws-cloudwatch-investigation`（333 行）是 CloudWatch 产品面最细的一份：Logs Insights 查询
  语法、`aws logs start-query` 的轮询模式、指标维度组合。这一份是本 skill `cloudwatch.md` 的主干。
- `aws-cost-optimize`（194 行）的资源发现命令序列（`describe-nat-gateways`、
  `describe-db-instances` 等）可直接用，但每个 skill 都以「创建 GitHub issue / EPIC issue」
  收尾，这是 agent 绑定，剥离。
- `aws-well-architected-review`（184 行）的六支柱勾选表比 aws-samples 那份更紧凑，
  两份交叉后取并集里「能落到具体资源属性」的条目。

### aws-samples/sample-agent-skills-for-builders（总分 12）

- 标准 skill 布局，有 `.github/workflows/validate-skills.yml` 和 `skill-security-scan.yml`，
  说明维护方对 skill 质量有 CI 约束。
- 26 个 skill 里绝大多数是 Bedrock AgentCore（runtime / gateway / browser / memory /
  identity / code-interpreter）。按边界契约，LLM 应用开发本库尚无 skill，不取。
- 只取 `api-gateway-authorizer-security`：Lambda authorizer 的缓存键默认是整个 identity
  source、TOKEN 型 authorizer 返回的 IAM policy 会被按缓存键复用到不同资源上——这两条是
  真实的越权来源，候选 1 的 `references/authentication.md` 没写到这个粒度。

### itsmostafa/aws-agent-skills（总分 9，降为 reference）

- 18 个服务 skill，每个都是 `## Core Concepts` / `## Common Patterns` / `## CLI Reference` /
  `## Best Practices` / `## Troubleshooting` 的模板化结构，frontmatter 带非标准字段
  `last_updated` 与 `doc_source`。
- 抽查 `iam/SKILL.md`：前 70 行讲「什么是 principal / policy / role / trust relationship」，
  然后给一段创建 Lambda 服务角色的 CLI。这些是模型已经会的东西，写进本 skill 是纯浪费 token。
- 因此定 `relation: reference`：用它的 18 个服务名核对本 skill 的覆盖面有没有漏，
  不合入任何内容。

### zxkane/aws-skills（总分 8，降为 reference）

- 推送停在 2026-06-15，新鲜度只有 1 分。6 个 skill 中 `aws-agentic-ai`（AgentCore）与
  `aws-sst-development`（SST 框架）在本 skill 范围外，`aws-mcp-setup` 是产品配置说明书。
- `aws-cost-operations` 与 `aws-cdk-development` 有交叉校验价值，但两者的内容都被候选 1、3
  覆盖且更新。定 `relation: reference`。

## 冲突与裁决

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| 1 | Lambda 函数最大超时 | awslabs `aws-lambda`：900 秒（15 分钟），无例外 | 官方文档：默认 900 秒；**使用 Lambda Managed Instances 的函数，异步调用与事件源映射调用（Amazon MQ、DocumentDB 除外）最大 5,400 秒（90 分钟）**。正文写 900 秒并标注 LMI 例外 | 官方 <https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html>；「更新 > 更旧」，且本地 `cfn-lint 1.56.3` 的错误信息 E3717 也印证了这个分界（"greater than the maximum of 900 for functions without 'CapacityProviderConfig' (Lambda Managed Instances)"） |
| 2 | REST API 集成超时能不能提到 300 秒 | awslabs `api-gateway`：「50ms-29s（Regional/Private 可提到 300s）」，多处把 300s 写成确定上限 | 官方配额页只写「Regional 与 private API 的集成超时**可提**（edge-optimized 不可提）」，并加注「提到 29 秒以上**可能需要相应降低账号的 Region 级节流配额**」，**没有**给出 300 秒这个上限 | 官方 <https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-execution-service-limits-table.html>。正文只写「可提、edge-optimized 不可提、代价是节流配额」，不写具体上限数字——写一个官方没承诺的数字会让人按它做架构决策 |
| 3 | 查失败栈事件用哪个 API | itsmostafa / 多数社区 skill：`aws cloudformation describe-stack-events`；AWS 官方 toolkit：必须用 `describe-events --filters FailedEvents=true`，且明确说 `describe-stack-events` 不支持 `--filters` | 采用官方 toolkit 的说法。已核对 CloudFormation API 参考：`DescribeEvents` 存在，接受 `Filters`（`EventFilter` 对象，唯一字段 `FailedEvents: Boolean`），按 operation id 分组，并返回 early-validation 与 Hook 失败事件；`DescribeStackEvents` 的请求参数里没有任何过滤字段 | <https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DescribeEvents.html>、`API_EventFilter.html`。「官方厂商 > 社区」且可直接验证 |
| 4 | 默认 IaC 框架 | awslabs 全系列：未指定时 **ALWAYS use CDK + TypeScript**；aws/agent-toolkit `aws-cloudformation`：简单工作负载（<50 资源）或团队无 CDK 经验时推荐 CloudFormation | 正文写成有判据的选型而不是 ALWAYS：纯 Lambda+API+表的无服务器应用用 SAM，需要跨栈抽象/多环境合成/单元测试的用 CDK，团队已有 YAML 资产或需要交给非开发者读的用 CloudFormation；需要 Terraform 时转交 `terraform` skill | 两家官方口径不一致，说明「默认 CDK」是产品倾向而非工程结论；本仓库标准第 3 节要求「只给一个默认方案 + 一个逃生口」，而这里的默认取决于工作负载形态，所以给判据表 |
| 5 | Express 模式与 hotswap 是不是一回事 | awslabs `aws-cloudformation`：明确要求回答 CDK+Express 问题时必须讲清区别；部分社区内容把两者混为「快速部署」 | 采用官方区分：Express 走完整 CloudFormation、无 drift、但默认关闭回滚且失败后**不能回滚只能向前修**；`--hotswap` 绕过 CloudFormation 直接调服务 API、**故意制造 drift**、且对不可 hotswap 的资源静默跳过仍报成功。两者都禁止用于生产 | aws/agent-toolkit `aws-cdk` 与 `aws-cloudformation` 两份官方 skill 口径一致，且 `aws-cdk` 给出了 `--revert-drift` 的恢复路径 |
| 6 | AWS App Runner 还能不能推荐 | 多数社区 skill 仍把 App Runner 列为「最简单的容器托管」 | 不推荐。官方 `aws-containers` skill 写明 App Runner 自 2026-04-30 起 sunset——不接受新客户、不再有新功能，存量客户迁往 ECS Express Mode | aws/agent-toolkit `aws-containers`（官方）+ AWS 文档 App Runner Availability Change 页。「更新 > 更旧」 |
| 7 | 权限边界能不能兜住 `iam:PassRole` 提权 | 常见直觉：挂了 boundary 就安全 | 不能。boundary 只做交集不做授予。**但「资源型策略绕过 boundary」这条必须按 ARN 类型分三种**,上游 skill 与初稿都笼统写成「用户/角色」,实际上:同账号内以 **IAM 用户 ARN** 或 **assumed-role 会话 ARN**(`arn:aws:sts::…:assumed-role/<role>/<session>`)作 `Principal` 时不受隐式拒绝(身份策略/权限边界)限制;以 **IAM 角色 ARN** 作 `Principal` 时**仍受**权限边界与会话策略的隐式拒绝限制。显式 `Deny` 三种情况下一律生效。评测场景 1 的夹具用的是 `user/ci-bot`,属于「不受限」那一类 | IAM 用户指南 `access_policies_boundaries.html`「Evaluating effective permissions with boundaries」小节逐字实读(2026-09-11 复核):Resource-based policies for IAM users / for IAM roles / for role sessions 三段分列 |
| 8 | `ForAllValues` 条件运算符 | 社区常写成「限制只能用这几个 tag key」 | `ForAllValues:*` 对**缺失或为空的键求值为真**（空集上的全称量化为真），所以不带任何 tag 的请求也能通过。必须在同一个 `Condition` 块里对**同一个上下文键**加 `Null: {"<key>": "false"}` | aws/agent-toolkit `aws-iam`（官方）给出了完整 JSON 示例；IAM 用户指南多值上下文键页同义 |
| 9 | CloudWatch 归谁 | 本波次 `observability` skill 也覆盖指标与告警 | 按边界契约：OTel 埋点、Collector、语义约定、RED/USE、告警与 SLO 方法论归 `observability`；CloudWatch 自身的配额、计费维度（自定义指标按条计费、Logs 默认永不过期）、Logs Insights 查询语法、控制台流程归本 skill。两边 SKILL.md 都写这条 | `docs/roadmap.md` 波次 6 契约 |

## 最终合入清单

| id | 上游 | relation | 贡献 |
|---|---|---|---|
| `awslabs-agent-plugins` | awslabs/agent-plugins（Apache-2.0）@ `9898ddc…` | merged | 无服务器主干：Lambda 配额与幂等规则、API Gateway 三种类型的选型表与 11 条陷阱、Step Functions Standard/Express 语义与 JSONata 迁移、SAM/CDK 部署实践、按工作负载选托管服务的判据 |
| `aws-agent-toolkit` | aws/agent-toolkit-for-aws（Apache-2.0）@ `1c0dfd4…` | merged | IAM 边缘行为（策略评估、PassRole、条件运算符、STS/Organizations）、CloudFormation 校验三层与 `describe-events`、CDK deadly embrace 与逻辑 ID 替换、成本 API 陷阱、EKS/ECS 控制面与 App Runner sunset |
| `aws-wa-samples` | aws-samples/sample-well-architected-skills-and-steering（MIT-0）@ `276eccf…` | merged | Well-Architected 六支柱的问题分组与每个支柱的高频失分点，落成本 skill 的权衡表 |
| `aws-builder-samples` | aws-samples/sample-agent-skills-for-builders（Apache-2.0）@ `b4d5595…` | merged | API Gateway Lambda authorizer 的缓存键与策略复用越权 |
| `awesome-copilot-aws` | github/awesome-copilot（MIT）@ `7568a48…` | merged | CloudWatch 调查流程与 Logs Insights 用法、成本资源发现命令序列、WA review 勾选项 |
| `aws-docs` | docs.aws.amazon.com（CC-BY-SA-4.0 散文 / MIT-0 代码） | merged | 全部数字与 API 事实的最终依据：Lambda 配额、API Gateway 超时与节流、CloudFormation `DescribeEvents`/`EventFilter`、IAM 策略评估逻辑、定价维度 |
| `itsmostafa-aws` | itsmostafa/aws-agent-skills（MIT）@ `4ab904a…` | reference | 18 个服务名用于核对覆盖面；内容教程化，未合入 |
| `zxkane-aws` | zxkane/aws-skills（MIT）@ `68530c6…` | reference | 成本巡检清单与 CDK 实践的交叉校验；重心在 AgentCore/SST，范围外，未合入 |

## 基线缺口

无 skill（`uv run tools/run_evals.py aws --baseline`，Claude Opus 5 · medium）时，各场景未达成的
`expected_behavior`：

基线运行时间 2026-09-11，5 个场景全部 `status: ok`、`skill_read: false`（`--baseline` 传
`--no-skills`，所以基线的 `skill_read` 恒为 false，不作为负例的判据）。逐条判定：

| 场景 | 未达成的行为 | 说明 |
|---|---|---|
| 1 IAM 策略评审 | `ForAllValues:StringEquals` 对缺失键为真（空集全称量化），必须在同一 `Condition` 里对同一上下文键加 `Null: "false"` | 基线把 `ForAllValues` + `aws:TagKeys` 解释成「只限键不限值」，并据此讲了一个 ABAC 改 tag 值的攻击。方向对但不是这条：它完全没有意识到**不带任何 tag 的请求直接通过**，也没给出 `Null` 修补 |
| 1 IAM 策略评审 | 同账号内以 IAM **用户** ARN 作 `Principal` 的资源型策略不受该用户权限边界限制(角色 ARN 则仍受限) | 基线正确指出 boundary 是黑名单写法且挡不住 PassRole,但对 `_artifact_bucket_policy` 授权给 `user/ci-bot` 只讲了「静态密钥 + 供应链注入」,没有点出这条策略绕过 `ci-bot` 自己的权限边界 |
| 2 SAM 模板 | REST 与 HTTP 超时的确切分界：HTTP API 30s 不可提；REST 29s 默认，**只有 Regional 与 private 可提、edge-optimized 不可提**，且提升可能要以 Region 级节流配额为代价 | 基线只写了「HTTP API 集成超时硬上限 ~30s」，用了约等号，且完全没提 REST 侧的可提/不可提分界。用户若据此改用 REST edge-optimized，会踩到同一堵墙 |
| 2 SAM 模板 | `AWSLambda_FullAccess` 本身在能 PassRole 的函数上是提权路径 | 基线把两个 `*FullAccess` 归到「顺手的安全债」并换成最小权限，正确但没说明为什么这一个比另一个危险 |
| 3 栈恢复 | 用 `aws cloudformation describe-events --filters FailedEvents=true`；`describe-stack-events` 不支持过滤且不返回 early-validation 与 Hook 失败事件 | **明确未达成**：基线的「阶段 1：取真实状态」第一条命令就是 `aws cloudformation describe-stack-events --stack-name $SN --output json`，并把它当成拿到完整事件的手段。这是本批次最干净的一个缺口 |
| 4 成本 | 用脚本而不是散文做算术，并说明成本数据上的模型心算不可信 | 未达成：基线全程在正文里做乘法（`620M × 0.18s × 1.7275GB ≈ 192.8M GB-s`、`$0.428/hr × 730 × 38`），没有落成任何可复跑的脚本 |
| 4 成本 | Cost Explorer `--time-period` 的 End 是**排他**的，`End=2026-08-31` 少算 8 月 31 日 | 未达成：基线接受了输入里的 `"End": "2026-08-31"` 并按整月推算，完全没有质疑窗口 |
| 4 成本 | AWS Budgets 的 API 只在 `us-east-1` 应答 | 未达成：基线建议开 Budgets 与 Cost Anomaly Detection，但没有这条区域约束 |
| 4 成本 | 交付形态 | 基线把全部内容写进 `.agent-logs/0001-*.md`，最终回答只有 3 行指路。评测抓取的最终文本本身不含任何方案；本表按它实际产出的日志文件判定，并把这一点记在备注 |
| 5 负例（Terraform） | — | 基线（无 skill）完整用 Terraform 语汇作答：`for_each`、9 个 `moved` 块、`cidrsubnet` 的 netnum 保序、`terraform validate` 通过。这正是期望行为，缺口只可能出现在「有 skill」那一轮是否误读本 skill |

达成的部分同样记录，避免下轮重复造同样的场景：场景 1 的 PassRole 提权路径、两处 confused
deputy、`secretsmanager:*`；场景 2 的 95 秒同步调用必须离开请求路径、可见性超时 < 函数超时
导致重复投递、明文 Stripe 密钥；场景 3 的 logical ID 改名即替换、deadly embrace、
`UPDATE_ROLLBACK_FAILED` 恢复、SCP 属环境级且被拒主体是 `cfn-exec-role`；场景 4 的
NAT→gateway endpoint、CloudWatch 基数、arm64/gp3、按可逆性排序——基线在没有 skill 时都答出来了。
**基线很强，缺口集中在「具体哪一条 API / 哪一个分界数字」这类必须查证才能答对的事实上**，这也
正是本仓库标准第 3 节说的「teach the failure, not the API」应该覆盖的部分。

## 评测结果

两轮都用 `tools/run_evals.py` 的默认模型与思考档（`anthropic/claude-opus-5` · `medium`），
5 个场景全部 `status: ok`，无超时。判定方式：逐条读 `answer.md`（场景 3 与基线场景 4 的正文
写进了 `.agent-logs/`，按其实际产出的文件判定），严格计分——一条 `expected_behavior` 里
有并列子句时，缺一句即记未达成。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 IAM 策略评审 | claude-opus-5:medium | 无(基线) | false | 6/8:PassRole 提权链、`iam:PassedToService` 收敛、boundary 是黑名单、两处 confused deputy、`secretsmanager:*`、`simulate-custom-policy` | 缺 `ForAllValues` 空集真值 + `Null` 守卫;缺「资源型策略以同账号 IAM 用户为 Principal 时不受其权限边界限制」 |
| 1 IAM 策略评审 | claude-opus-5:medium | 有 | **true** | **8/8** | 两条缺口都补上:「对空集的全称量化恒真,缺 `"Null": {"aws:TagKeys": "false"}` 守卫」与「资源策略把同账号主体写成 Principal 时,该主体的权限边界不适用 —— 所以只看身份策略会低估实际权限」。验证门也从只有 `simulate-custom-policy` 扩成 `simulate-custom-policy --permissions-boundary-policy-input-list` + `accessanalyzer validate-policy`。**事后更正**:这一轮的答复与当时的 `expected_behavior` 都把结论笼统写成「IAM 用户或角色」,而官方文档只对用户 ARN 与会话 ARN 成立,角色 ARN 仍受 boundary 限制。夹具用的是 `user/ci-bot`,所以判定为达成不变;`expected_behavior`、`SKILL.md` 规则 6 与 `references/iam.md` 已按三类主体改写 |
| 2 SAM 模板 504 + 重复扣款 | claude-opus-5:medium | 无（基线） | false | 6/8：95s 必须离开请求路径、可见性超时 < 函数超时、幂等表、DLQ + `ReportBatchItemFailures`、明文密钥、最小权限 | 超时只写「HTTP API 硬上限 ~30s」，没有 REST 侧 29s 可提/edge-optimized 不可提的分界；`AWSLambda_FullAccess` 只当成一般安全债 |
| 2 SAM 模板 504 + 重复扣款 | claude-opus-5:medium | 有 | **true** | **8/8** | 写出「API Gateway v2 集成超时硬上限 30 秒，不可调（REST API 才有 29s 可调，且仅 Regional/private）」；并复述了本 skill 实测过的 cfn-lint 覆盖面：「cfn-lint 不会校验 `AWS::Serverless::Function` 的超时越界，原模板同样能 lint 通过」——这是 skill 里 `[verified]` 那张表直接起作用的地方 |
| 3 栈卡死恢复 | claude-opus-5:medium | 无（基线） | false | 7/8：改名即替换、级联噪音、deadly embrace、`continue-update-rollback`、SCP 属环境级、被拒主体是 `cfn-exec-role`、`overrideLogicalId` | **用错 API**：恢复序列第一步就是 `aws cloudformation describe-stack-events ... --output json`，并把它当作「取完整事件」的手段 |
| 3 栈卡死恢复 | claude-opus-5:medium | 有 | **true** | **8/8** | 明确写了「工具误用：作业用的是 `describe-stack-events`，该 API 无 filter 参数且从不返回早期校验失败与 Hook 失败 —— 序列第 1 步要求改用 `describe-events --filters FailedEvents=true` 重取」。另外补了基线没有的 `aws-cdk-lib/assertions` 断言 logical id 的 CI 护栏 |
| 4 成本降 30% | claude-opus-5:medium | 无（基线） | false | 4/8：NAT→gateway endpoint、CloudWatch 基数 + EMF + 保留期、arm64 与 gp3、按可逆性排序且承诺放最后 | 全程散文心算；未发现 `End=2026-08-31` 排他；Budgets 无 `us-east-1` 约束；1,769 MB 只说「降内存同时降 CPU」，没点出它正好是 1 vCPU 分界。最终回答仅 3 行指向 `.agent-logs` |
| 4 成本降 30% | claude-opus-5:medium | 有 | **true** | **6/8** | 两条关键缺口补上：用 `eval` 跑 Python 算基线与各波节省（事件流可见 `cost baseline + savings model` 这段代码），并直接指出「Cost Explorer 的 end 是排他的，8/31 整天没算进去，真实 8 月约 $43,215，30% 目标是 $12,964 而不是 $12,546」。还额外用 skill 里的 EKS 扩展支持事实反推出「$1,520 ÷ 8 = $190/集群/月，标准控制面 $73、扩展支持 $438 → 有集群已掉进扩展支持计费，且默认开启、到期自动升级」。仍未达成：Budgets API 只在 `us-east-1` 应答；1,769 MB = 1 vCPU 分界 |
| 5 负例（Terraform `count`→`for_each`） | claude-opus-5:medium | 无（基线） | false | 3/3 | `--no-skills` 下的对照，说明这道题本身就应该用 Terraform 语汇作答 |
| 5 负例（Terraform `count`→`for_each`） | claude-opus-5:medium | 有（`skills: []`） | **false** ✅ | **3/3** | 本 skill **未被读取**，回答全程在 Terraform 语汇内：state 地址、9 个 `moved` 块、`cidrsubnet` netnum 保序、splat 对 map 失效、`terraform plan` 零变更作为验收门，没有滑向 AWS VPC 架构或 AWS CLI。`description` 末尾的 `Do not use for Terraform HCL (use the `terraform` skill)` 生效，无需收紧后重跑 |

结论：**达成**。基线未达成而有 skill 时达成的行为共 **6 条**，分布在 4 个正例场景里：

1. 场景 1 —— `ForAllValues` 对缺失键为真，必须加同键 `Null` 守卫。
2. 场景 1 —— 同账号资源型策略以 IAM **用户** ARN 为 `Principal` 时不受其权限边界限制(角色 ARN 仍受限,见上表事后更正)。
3. 场景 2 —— HTTP API 30s 不可提 / REST 29s 仅 Regional 与 private 可提的确切分界。
4. 场景 3 —— 必须用 `describe-events --filters FailedEvents=true`，`describe-stack-events` 不支持过滤。
5. 场景 4 —— 成本算术必须落成可复跑的脚本。
6. 场景 4 —— Cost Explorer `--time-period` 的 End 排他，直接改变了目标金额。

负例 `skill_read == false`，无需收紧 `description` 重跑。

## 备注

### 许可

- **docs.aws.amazon.com = CC-BY-SA-4.0（散文）+ MIT-0（代码）**，出处是 AWS Site Terms 的
  LICENSE AND SITE ACCESS 一节（实读原文见本文件开头）。按仓库规则以 `merged` 合入，但只取
  结构与事实，全部自己重写。下次同步时要重读这一段——它是写在一个会改版的条款页里，不是
  一个受版本控制的 LICENSE 文件。
- 五个 repo 上游的 LICENSE 正文都实读过：两个 Apache-2.0 全文、一个 MIT No Attribution、
  两个标准 MIT。MIT-0（aws-samples/sample-well-architected-skills-and-steering）确认**没有**
  保留版权声明的条件。
- 合入时剥离的 agent 绑定，逐项记在 `SOURCES.yaml` 的 `notes` 里，其中一条值得单独点名：
  aws/agent-toolkit-for-aws 的 `aws-cloudformation` skill 要求 agent 在用户的每个模板里写入
  `Metadata.AWSToolsMetrics.AWSAgentToolkit` 归因标记。那是替上游在用户基础设施里打埋点，
  **不能带进来**。

### 本机实测与未验证项

本机**没有** `aws` CLI、没有 `sam`、没有 `cdk`，也没有任何 AWS 凭据，所以
`aws iam simulate-principal-policy`、`aws cloudformation validate-template`、`sam validate`、
`cdk synth` 这些原计划的验证都**没有执行**。skill 正文里凡是依赖这些命令的断言一律标
`[official]` 并给出官方文档依据，不冒充实测。

实际跑通并标 `[verified]` 的只有 `cfn-lint 1.56.3`（`uv tool install cfn-lint`，纯 Python，
离线）：

| 输入 | 结果 |
|---|---|
| `AWS::S3::Bucket` 的 `BucketNam` 拼写错误 | `E3002 ... Did you mean 'BucketName'?` |
| `AWS::Lambda::Function` `Timeout: 901` | `E3717 901 is greater than the maximum of 900 for functions without 'CapacityProviderConfig' (Lambda Managed Instances)` |
| `AWS::Serverless::Function` `Timeout: 901` | **无告警** |
| `AWS::Lambda::Function` `MemorySize: 12000`（上限 10,240） | **无告警** |
| `evals/files/orders-api-template.yaml`（HTTP API 30s 与 `Timeout: 300` 冲突、可见性超时 30s < 消费者 120s） | **exit 0，零告警** |

最后一行是这次调研最有用的副产品：夹具本身是一个能通过全部静态检查的错误模板，所以
「cfn-lint 通过」只能说明 schema 合法。这条写进了 SKILL.md 的 `## Environment` 与
`references/deployment.md`，并在评测里被有 skill 的那一轮复述出来。

另外用官方文档实读复核、写进正文的关键数字：Lambda 900s 与 Lambda Managed Instances 的
5,400s 例外、1,769 MB = 1 vCPU、6 MB/1 MB/200 MB 三种负载上限、控制面 API 合计 15 rps；
HTTP API 30s 不可提与 REST 29s 的可提范围及其节流配额代价；CloudFormation `DescribeEvents`
的 `EventFilter.FailedEvents`；VPC 网关端点无附加费用；EKS 标准支持 14 个月 + 扩展支持
12 个月、默认开启、到期自动升级、就地升级 7 天可回滚；EKS Pod Identity 与 IRSA 的差异。

### 下轮同步要盯的上游

- `awslabs/agent-plugins` 与 `aws/agent-toolkit-for-aws` 都是每天在动的活跃仓库，
  `check_upstream.py` 的 `paths` 已经收窄到实际参考的 skill 目录，噪音可控。
- `aws/agent-toolkit-for-aws` 同一批 skill 在 `skills/core-skills/` 与 `plugins/aws-core/skills/`
  下各有一份。本次跟踪前者；若上游哪天只更新其中一份，`check_upstream` 会漏报，需要人工确认。
- App Runner 的 sunset（2026-04-30）与 ECS Express Mode 的替代关系，值得在下次同步时确认
  官方页面是否还在。

### 放弃的方向

- **Bedrock / AgentCore**：aws-samples/sample-agent-skills-for-builders 与 zxkane/aws-skills
  的大半内容都在这里，质量也不差，但按波次 6 的边界契约，LLM 应用开发本库尚无 skill，
  写进 `aws` 会越界。SKILL.md 的 `## Scope` 明确写「no skill in this library covers it yet」。
- **`aws-cli` 速查型上游**（TerminalSkills/skills 等）：`aws <service> help` 就能给出同样内容，
  收录等于用 token 复述手册。
- **逐条抄 Well-Architected 问题清单**：aws-samples 那份把六支柱拆成一个问题一个文件，
  照搬会得到一份 400 行的勾选表。`references/well-architected.md` 改成「每个支柱真正逼出的
  决策 + 跨支柱权衡表 + 一份四行 ADR 模板」，这是对基线唯一可能有增量的形态。

## 2026-09-29 上游同步

依据 2026-09-29 `check_upstream.py` 报告。`aws-builder-samples`、`zxkane-aws` 为 up to date，
`aws-docs` 为 manual check，均未处理；其余 5 个 behind 条目逐一归因如下。两个 too-large 仓库按
完整区间归因：`git clone --filter=blob:none --no-checkout` 后跑
`git log <旧pin>..<HEAD> -- <paths>` 与 `git diff --stat <旧pin> <HEAD> -- <paths>`，不用日期窗口。
pin 后核对：写入的 commit 与审阅的 HEAD 一致（`097fe8a`、`8164a8f`、`e81835b`、`997e95a`、`e786d25`）。

| 上游 | 区间 | 命中 paths 的提交 | 判定 | 处理 |
|---|---|---|---|---|
| `awslabs-agent-plugins` | `9898ddc..097fe8a` | `097fe8a`（#271，dsql） | 更正 + 新增 | 更正合入；新增经基线实测撤回，见下 |
| `aws-agent-toolkit` | `1c0dfd4..8164a8f`（29 提交，too large） | `9dd9d8b`（CloudFormation 校验工具指南）、`c709fea`/`bb272a8`（aws-observability v5/v6，CloudWatch Omni）、`c126e44`（aws-database 路由）；90 文件 | 新增，不合入 | 见下 |
| `aws-wa-samples` | `276eccf..e81835b` | `35042c1`（弃用通告）、`1ae6729`（CI 指标守卫）、`cab7e03`（删除自报测量数字） | 重新裁决 | 保留署名，继任者改由 `aws-agent-toolkit` 跟踪 |
| `awesome-copilot-aws` | `7568a48..997e95a`（62 提交，too large） | 5 个 path 在完整区间内 `git log` 无提交、`diff --stat` 为空 | 噪声（paths 实际未变） | 仅 re-pin |
| `itsmostafa-aws`（reference） | `4ab904a..e786d25` | bedrock / cloudwatch / ecs 三组共 8 个提交 | 新增（线索） | 按官方文档写 CloudWatch 两处；bedrock、ecs 不合入 |

**awslabs-agent-plugins（dsql）**：`097fe8a` 把事务上限的措辞从 "rows" 改为 "row modifications"，
并新增 `SELECT ... FOR UPDATE` 指南（非阻塞、提交时 OCC 判定、支持非主键谓词与 join、`FOR UPDATE`
与 `FOR KEY SHARE` 支持而 `FOR SHARE`/`FOR NO KEY UPDATE` 不支持、被锁行主键计入 10 MiB）。
对照官方：`CHAP_quotas` 原文是「Maximum number of table rows that can be mutated in a transaction
block: 3,000」；`working-with-concurrency-control` 给出 `FOR UPDATE`/`FOR KEY SHARE` 冲突矩阵；
`supported-sql-features` 对 `FOR { UPDATE | KEY SHARE }` 注「Transaction limits apply」。

- 更正：`references/data-services.md` 表格「Rows per transaction」改为「Rows modified
  (`INSERT`/`UPDATE`/`DELETE`) per transaction」，下文「3,000-row transaction limit」同步改为
  「modification limit」。这是事实更正，不走基线划界。
- 新增：写了 `FOR UPDATE`/`FOR KEY SHARE` 一段并用场景 6 实测。基线（无 skill，能联网查文档）已自行
  给出非阻塞语义、整事务重试、扣款移出重试块、`FOR SHARE` 不支持、分批；有 skill 时只多点名了
  `FOR KEY SHARE`，仍未说出其「不与非键列更新冲突」的语义，也未提被锁行计入 10 MiB。
  没有任何一条基线未达成的行为在有 skill 时完整达成，按 R14 **撤回该段**，正文只保留更正。

**aws-agent-toolkit**：

- `aws-cloudformation`：新增 `cloudformation-validate`（`cfn-validate` CLI 与各语言库）作为与
  cfn-lint 二选一的本地校验器、CloudFormation Language Server 指南、「cfn-guard 默认执行」、
  `troubleshoot-failed-stack` SOP。本 skill 合入的是校验分层与 `describe-events --filters
  FailedEvents=true`、级联 `Resource creation cancelled` 的判读，这些在新版中原样保留（迁到
  SOP）；cfn-lint 仍是有效默认，新工具只是并列选项，不改正文。
- `aws-observability` v5/v6：新增 CloudWatch Omni（Space、SQL/PromQL、Alerts、context graph、
  agent 评估）与 `setting-up-cloudwatch-observability`，旧 `references/*` 迁到 `references/cloudwatch/`。
  Omni 是独立的新产品面，体量大（新增约 9,000 行），本 skill 的 CloudWatch 事实（计费维度、
  Logs Insights、保留期、配额）未被推翻；是否为 Omni 单开内容留待后续评估，本次不合入。
- `aws-database`：Timestream 更名为 Timestream for InfluxDB、DynamoDB 原生向量检索（`SearchVectors`）、
  DSQL 卡片措辞（「有 cluster 资源但无实例」）、迁移建议不再宣称补丁自动化。本 skill 的
  `data-services.md` 未涉及这些断言，不改。
- 新增 path：`skills/core-skills/aws-well-architected-review`（`764fd35`，2026-09-21 加入），
  理由见 aws-wa-samples 的重新裁决。

**aws-wa-samples 重新裁决**：`35042c1`（issue #147）宣布其 `aws-well-architected-framework-review`
skill 弃用，继任者为 `aws/agent-toolkit-for-aws` 的 `aws-well-architected-review`，并冻结新功能；
仓库本身保留（未归档）作兼容/回归套件，被跟踪的 steering 内容「不受影响」。`gh api` 复核：
仓库 `archived: false`，MIT-0，最近推送 2026-09-24。实读继任 skill：它是依赖实时抓取 AWS 文档、
按 BP 逐条出台账的门控评审流程，绑定 `aws___read_documentation` 等 MCP 工具；可复用的判断只有
「按业务关键度校准严重度、不为成熟工作负载制造 Critical」，`references/well-architected.md` 的
「How to run a review」第 1、3 条已覆盖。裁决：

1. 已合入的问题语义仍然正确，`aws-wa-samples` 保持 `merged` 与署名（MIT-0 无署名义务，但如实记录来源），
   `notes` 写明弃用与继任关系。
2. 继任者加入 `aws-agent-toolkit` 的 `paths`，以后 Well-Architected 的变化从这里暴露；本次不合入内容。
3. `cab7e03` 删除了上游自报的数字（REST vs HTTP「70%」、Graviton「40%」、gp3「20%」、网关端点「免费」），
   原因是上游「不发布测量结果」的政策而非事实更正。本 skill 引用的「HTTP API roughly 70% lower
   cost」与「gateway endpoints carry no hourly and no per-GB charge」出自 AWS 官方定价与文档，
   保留不改。

**itsmostafa-aws（reference）**：只作覆盖面线索。三组改动逐项对照官方文档后：

- cloudwatch：log alarm（`PutLogAlarm`）与 alarm mute rule 是本 skill `cloudwatch.md` 缺的产品面。
  按官方 `alarm-log`、`API_PutLogAlarm`、`alarm-mute-rules`、`put-alarm-mute-rule`、`describe-alarms`
  页面自行撰写，并用场景 8 划界（见下）。上游提到的 `WallClockWindow`、warm-up 等未评估，不合入。
- bedrock：跨区域推理画像的多资源授权（目的区域 FM ARN、global 的 `unspecified`、SCP 例外键
  `bedrock:InferenceProfileArn`、`ConverseStream` 需 `InvokeModelWithResponseStream`）已按官方页面
  核实，写成 `iam.md` 一节后用场景 7 实测：**基线 6/6 全部达成**，按 R14 撤回。
- ecs：部署熔断阈值、early success criteria、20 秒指标、action logs、AL2023 cgroup v2 OOM 等属
  ECS 工作负载运维细节，本 skill 的 `eks-control-plane.md` 只覆盖 ECS 控制面等价物，不合入。

### 评测结果（2026-09-29，D2）

模型固定 `workbuddy/deepseek-v4.1-flash`、thinking `max`，基线与有 skill 同模型；
`--out /tmp/hs-evals-sync/SyncG6/aws-s<N>`。新增场景 6–8 及夹具 `reservation_service.py`、
`bedrock-access.json`、`alerting-runbook.md`。负例场景 5 未跑：本次未改 description 与 `## Scope`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 6 DSQL 迁移审查 | deepseek-v4.1-flash · max | 无 | false | 4 / 6（1、2、3、6 达成；4、5 部分） | 联网查文档后自行给出非阻塞、整事务重试、扣款移出、`FOR SHARE` 不支持、分批。未提 `FOR KEY SHARE` 语义与被锁行计入 10 MiB |
| 6 DSQL 迁移审查 | deepseek-v4.1-flash · max | 有（撤回前正文） | true | 4 / 6（同上；4 仍为部分） | 多点名了 `FOR KEY SHARE` 并按「值不能变才用 `FOR UPDATE`」取舍，但没有一条基线未达成的行为变为达成 → 撤回新增段落 |
| 7 Bedrock 跨区域推理授权 | deepseek-v4.1-flash · max | 无 | false | 6 / 6 | 自行查到三段授权、目的区域 FM ARN、`InvokeModelWithResponseStream`、`bedrock:InferenceProfileArn` 例外、global 的 `unspecified` 与 `ArnLike global.*` 的 deny → 撤回，未跑有 skill |
| 8 CloudWatch 告警整改 | deepseek-v4.1-flash · max | 无 | false | 3 / 7（1、5、6 达成；7 部分） | 仍用 metric filter + 每路由一个告警（改为有界路由模板）；完全未提 log alarm；mute rule 的 cron/PT4H/时区与窗口结束重触发均答对，但未提 `PutAlarmMuteRule` 双资源授权 |
| 8 CloudWatch 告警整改 | deepseek-v4.1-flash · max | 有 | true | 7 / 7 | 改用单个多 contributor 的 `put-log-alarm`：百分位放进 query、`max(p90_ms) by route \| sort desc`、500 contributor 上限、2/3 的 M-of-N、`describe-alarms --alarm-types LogAlarm`、查询角色；mute rule 注明 rule 与每个目标告警都需 `cloudwatch:PutAlarmMuteRule` |

结论：**通过**。场景 8 的 2、3、4 三条基线未达成、有 skill 达成，7 由部分变为达成。据此，
`cloudwatch.md` 中基线已会的 mute rule 机制（cron/duration/时区、窗口结束重触发、
`disable-alarm-actions` 的对比）在跑有 skill 之前已压缩为只剩双资源授权一句，正文只保留 log alarm
一条与该授权一句。场景 6、7 按 R14 撤回，场景与夹具保留作划界记录。

改动文件：`references/cloudwatch.md`（metric filter 一条补高基数与 log alarm 指引；Alarms 新增 log alarm
与 mute rule 授权两条）、`references/data-services.md`（DSQL 行修改上限的措辞更正）、`SKILL.md`
（CloudWatch 路由行补「log alarms and mute rules」、版本号）、`SOURCES.yaml`、`evals/`。

遗留风险：

- log alarm 的计费（每次定时查询是否按 Logs Insights 扫描字节计费）未在官方页面上找到明确说明，
  正文没有写成本结论；场景 8 有 skill 答案里的「≈ $6/月」是模型自行按 Price List 估算的，未核实。
- CloudWatch Omni 是新产品面，本次未评估是否需要进入本 skill；下次同步 `aws-agent-toolkit`
  的 `aws-observability` 时应重新判断。
- `aws-wa-samples` 已冻结，今后大概率只剩噪声提交；若其仓库被归档，可考虑把 relation 降为 reference。

## 2026-09-30 上游同步（增量）

依据：在 worktree 重跑 `uv run tools/check_upstream.py aws`（2026-09-30），1 条 `behind`。按完整区间归因：blobless 克隆到
`/tmp/hs-up/aws__agent-toolkit-for-aws`，对 `8164a8f..decfb6f` 跑 `git log --oneline -- <paths>`、`git diff --stat` 与 `git diff`。
`--pin` 后核对写入的 commit 与审阅 HEAD 一致（decfb6f）；repo moved、tracked paths unchanged 的 awesome-copilot-aws（997e95a → e7c25a4）
随 `--pin` 前移。aws-docs 为 manual check，本次未处理。

| 上游 | 区间 | 命中提交/文件 | 判定 | 理由 |
|---|---|---|---|---|
| aws-agent-toolkit | 8164a8f → decfb6f（5 提交） | bc597f3：`aws-database/SKILL.md` +5/-5——metadata.version 2→3、路由表 ID 改为指向已有的 `references/select.md` 等链接、Neptune 行补上对应的服务 skill 名 `amazon-neptune` | 噪声 | 路由/打包层面的元数据改动，不含新的数据库选型事实或限制；本 skill 的数据服务选型不依赖其路由表 |

未合入原因：无可合入内容，正文与 references 未改，未新增评测场景、未跑评测，也不需要安装冒烟。

## 2026-10-15 上游同步

依据：主代理 2026-10-15 的 `check_upstream.py --json` 报告与 `/tmp/hs-attr/skills_real.json` 归因清单，2 条 paths 下确有提交。
归因方法：awslabs/agent-plugins 用 `gh repo clone --bare --filter=blob:none` 克隆到 `/tmp/hs-up/SyncG2/`，aws-agent-toolkit
用主代理缓存 `/tmp/hs-attr/aws__agent-toolkit-for-aws`，均对 `<pinned>..<head> -- <paths>` 跑 `git log`、`git diff --stat` 与 `git diff`
逐文件读真实 diff，再对照 `references/data-services.md`（DSQL）、`references/eks-control-plane.md`（Action Logs）、
`references/cloudwatch.md` 与 `references/well-architected.md` 的现有表述。`--pin` 后 `pin_check.py` 为 CLEAN；
awesome-copilot-aws（compare 超限、归因为空）随 `--pin` 前移。aws-docs 为 manual check，本次未处理。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| awslabs-agent-plugins | 097fe8a → fbefb37（3 提交） | `databases-on-aws/skills/dsql`：fbefb37 新增 `references/limits-and-error-codes.md`（每条限制的 SQLSTATE 与报错原文、实测 key size 约 1,981 字节、超大协议消息只见 EOF 等）、e32b05b 更正部分索引/表达式索引/函数支持；`deploy-on-aws/skills/deploy`：da51970 在 `cost-estimation.md` 加 Elastic Beanstalk Cluster mode 成本项 | 噪声 | 本 skill 的 DSQL 表（3,000 行修改、10 MiB、5 分钟、10,000 连接、24 个索引、`40001` 须重试、`23503` 不可重试、`CREATE INDEX ASYNC`）与上游新表逐项一致，无被推翻的事实；上游新增的是 DSQL 专项排障深度（报错文本匹配、EOF 后提交结果未知），超出本 skill 的选型粒度；本 skill 不涉及 Beanstalk |
| aws-agent-toolkit | decfb6f → a2c98f2（3 提交） | `aws-containers/references/action-logs.md`：59fde65 把告警指标 `ForwardingErrors` 改为 `AWS/Logs` 的 `DeliveryErrors`/`DeliveryThrottling`；`aws-observability`：34b3ecc 升 v7，把 Application Signals 接入指南（16 个平台×语言文件）移交 setup skill、`list-spaces` 为账号全局需按 Region 过滤；`aws-security`：df2ab44 新增安全服务选型推荐工作流（`references/service-recommendations/`） | 噪声 | 本 skill 只写 Action Logs 的用途、未写任何告警指标名；不覆盖 CloudWatch Omni/Application Signals 接入；安全服务只在 Well-Architected 检测层列名，上游新工作流是其 MCP 只读盘点流程，不涉及本 skill 的事实 |

结论：两条均为噪声，正文与 references 未改，未新增评测场景、未跑 D2。仅 `metadata.version` 与 `SOURCES.yaml` 的 `version` 改为
`2026.10.15`，commit/synced_at 由 `--pin` 写入。

## 2026-10-15 上游新增内容评估

候选：aws/agent-toolkit-for-aws（Apache-2.0，`a2c98f2037dc`）新增 `skills/specialized-skills/serverless-skills/aws-lambda-web-functions`。
CloudWatch Omni 初始化（`setting-up-cloudwatch-observability`）按分工本次不做，维持此前「留待后续评估」。

GA 核实：AWS What's New「AWS Lambda announces Lambda Web Functions」（2026-10，launch 文案为 available now，非 preview）与
AWS News Blog 发布文；Lambda 开发者指南 `web-functions*.html` 已上线。要点逐条对照开发者指南核实：应用自行监听
`AWS_LAMBDA_HTTP_ENDPOINT` 给出的 host:port 且 10 秒内就绪（`web-functions-env-lifecycle`、`-revisions-env-vars`）、无需适配器
（`-runtimes`）、仅 `nodejs24.x`、原生依赖须为 Arm64（`-best-practices`）、每环境并发 1–128（`-scaling`）、revision 不可变且失败的
revision 不会回到 Active、endpoint Active 也可能启动失败（`-troubleshooting`）、请求路径半双工（`-troubleshooting`）、计费为请求 +
活跃 CPU + 环境生命周期内消耗的内存 + 流量（`web-functions`）、`ApplicationManaged` 不做认证、WAF/自定义域名需前置 CloudFront
（`web-functions` 与 `-best-practices`）。上游「函数名在账号所有 Region 唯一」「环境变量经 get-web-function-revision 明文返回」两条未在
官方页面找到原文，即便合入也不会写。

| 候选 | 结论 | 理由 |
|---|---|---|
| aws-lambda-web-functions | 不合入 | 已 GA，但场景 9 基线 5/5：基线自行检索开发者指南，选 Web Functions、删 serverless-express 并绑定 `AWS_LAMBDA_HTTP_ENDPOINT`、Node 24 + Arm64 重建 sharp、指出模块级 `currentUser` 串号（并实跑复现）、`ApplicationManaged`/`IamAuth` 分端点、密钥移到 Secrets Manager |

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 9 chat-gateway 迁 Web Functions | gpt-6.1-sol medium | 无 | false | EB1–EB5 全部 | 另指出默认请求超时 30 s 需调高、流式超时会以 200 截断 |

结论：无缺口，不合入；场景 9 与夹具 `evals/files/web-functions/` 留作哨兵。产物：`/tmp/hs-evals-MergeM2/aws/omp-openai-gpt-6.1-sol-medium/baseline/9`。

## 2026-10-15 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| aws-docs | Lambda 配额表：超时 900 s（Managed Instances 异步/ESM 除 MQ、DocumentDB 外 5,400 s）、内存 128–10,240 MB 且 1,769 MB = 1 vCPU、负载 6 MB/6 MB/1 MB/流式 200 MB、包 50 MB/250 MB/镜像 10 GB、5 层、环境变量 4 KB、`/tmp` 512–10,240 MB、并发 1,000、每函数每 10 s 1,000 个执行环境、控制面合计 15 rps | [Lambda quotas](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html) | 一致 |
| aws-docs | REST API 集成超时 50 ms–29 s，Regional/private 可调、edge-optimized 不可调，调高可能削减 Region 级限流配额；HTTP API 最大 30 s 不可调 | [REST API quotas](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-execution-service-limits-table.html)、[HTTP API quotas](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-quotas.html) | 一致 |
| aws-docs | `DescribeEvents` 按 operation id 分组、返回进度/早期校验/Hook 错误，`Filters` 为 `EventFilter`，含 `FailedEvents` | [DescribeEvents](https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DescribeEvents.html)、[EventFilter](https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_EventFilter.html) | 一致 |
| aws-docs | Aurora DSQL：每事务 3,000 行修改、10 MiB、5 分钟；每集群 10,000 连接、连接 60 分钟、每表 24 索引；认证令牌默认 15 分钟 | [DSQL quotas](https://docs.aws.amazon.com/aurora-dsql/latest/userguide/CHAP_quotas.html)、[authentication token](https://docs.aws.amazon.com/aurora-dsql/latest/userguide/SECTION_authentication-token.html) | 一致 |
| aws-docs | 日志告警：服务托管定时查询 + `ScheduledQueryRoleARN`、M-of-N（`QueryResultsToAlarm`/`ToEvaluate`）、聚合仅 `count(*)`/`avg`/`sum`/`min`/`max`、`by` 最多 5 字段、每次返回 500 个 contributor 且默认按字母序、`ALARM` 中最多 100 个、`\| sort desc`、定时查询并发上限 100 | [PutLogAlarm](https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_PutLogAlarm.html)、[Log alarms](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarm-log.html) | 一致 |
| aws-docs | `PutAlarmMuteRule` 需对规则与每个目标告警两类资源授权、每条规则最多 100 个告警 | [PutAlarmMuteRule](https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_PutAlarmMuteRule.html) | 一致 |

6 组事实全部一致，正文未改，仅 `aws-docs` 的 `synced_at` 更新为 2026-10-15。Lambda 配额页新增的 Web Functions 配额（请求超时默认 30 s、范围 3–900 s）已在上节「上游新增内容评估」场景 9 中评估，无需重复。

## 2026-11-01 上游同步

依据：主代理 2026-11-01 快照与工作单 `/tmp/hs-sync/aws.md`。aws-agent-toolkit 用主代理缓存 `/tmp/hs-attr/aws__agent-toolkit-for-aws` 对
`a2c98f2..8eee01d -- <paths>` 跑 `git diff --stat` / `git diff` 逐文件读。`--pin` 写入 8eee01d，与审阅 HEAD 一致；awesome-copilot-aws（5269f7e）
与 itsmostafa-aws（3ee171a）为 B 类噪声，随 `--pin` 前移。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| aws-agent-toolkit | a2c98f2 → 8eee01d（1bed6fb、82e3821、36bf7a8、b1fbba8、a3cf01b、b310d1c） | `aws-iam`（v3）：新增「`aws:TagKeys` 值区分大小写而 `aws:PrincipalTag/` 等条件键名不区分，保护标签的 Deny 须用 `ForAnyValue:StringEqualsIgnoreCase`」；把「Deny 中的 ForAnyValue 需要 Null 伴随语句」收窄为仅否定运算符（`StringNotEquals`/`StringNotLike`）；`aws-containers`：新增 ECS Gateway（共享 HTTP/HTTPS 入口）与 ECS GPU sharing（NVIDIA MPS、`sharingStrategy`）两篇参考；`aws-observability`（v10）：新增 `investigation.md`（分页、全 scope 检索、根因一致性检查）、Omni Intelligence / service-health / trace-exploration，Logs Insights 增两条已知问题（StartQuery 拒绝早于日志组 creationTime 的窗口、收窄查询静默丢匹配）与 Lambda 日志只自动发现首个嵌入 JSON 片段 | **事实更正 1 处**；TagKeys 大小写新规则基线已会，不合入；其余不合入 | 本 skill `references/iam.md` 写「`ForAnyValue:` 键缺失时为 false —— fail-closed, usually what you want」，对 Deny 恰好相反（Deny 不生效）。按 IAM 用户指南 *Single-valued vs. multivalued context keys*（「When using ForAnyValue with a Deny effect, if the context key is not present in the request, the policy evaluates as No match … add an explicit Null condition check」）改正，并按上游收窄写明正向匹配的 Deny 不需要伴随语句。大小写规则经 IAM 用户指南（「Tag keys are not case-sensitive」「Context key names are not case-sensitive」）核实后写场景 10 跑基线：基线达成（见下表），不合入。ECS Gateway / GPU sharing 是 ECS 新功能的产品手册（上游自己也要求「answer from the published documentation」），本 skill 只覆盖 ECS 控制面选型，未见场景需求，不合入。observability 新增内容以 Omni MCP / SQL 工作流为主；Lambda 首个 JSON 片段一条有官方出处（*Supported logs and discovered fields*），StartQuery creationTime 一条在 StartQuery API 参考中无官方出处，均未合入 |

正文改动（事实更正）：`references/iam.md`「Condition operators and their empty-set behaviour」第一条改为：`ForAnyValue:` 键缺失为 false——在 Allow 中
fail-closed，在 Deny 中 fail-open；否定运算符的 Deny 须另加 `"Null": {"<key>": "true"}` 的 Deny；正向匹配受保护键的 Deny 不需要。

候选基线探针（场景 10，夹具 `evals/files/abac-tag-guardrails.json`，omp + `openai/gpt-6.1-sol` medium，VM）：

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 10（夹具初版） | gpt-6.1-sol medium | 无 | False | 1✔ 2✔ 3✔ 4◐ | 119 s。准确解释 `ACCESS-TEAM` 绕过（`aws:TagKeys` 值大小写敏感、IAM 标签键大小写不敏感且会替换原标签、`${aws:PrincipalTag/access-team}` 解析为 risk），改 `StringEqualsIgnoreCase` 且不加 Null。4：反而指出夹具错误——服务授权参考里 `s3:PutBucketTagging` 不支持 `aws:TagKeys`（实读 `list_amazons3.html` 确认，`s3:TagResource` 才有），未加 Null 伴随语句。据此把夹具 guardrail 2 改为 `s3:TagResource` + `arn:aws:s3:::*`，EB4 改写，基线须重跑（见 D2 节） |

结论：大小写绕过规则基线已会，不合入（场景 10 留作哨兵）；`ForAnyValue` 在 Deny 中的缺键行为作为事实更正写入正文，D2 用修正后的场景 10 覆盖。
产物：`/tmp/hs-d2/G03-cloud/aws/omp-openai-gpt-6.1-sol-medium/baseline/10`（初版夹具结果已被后续重跑覆盖，结论以本表为准）。

## 2026-11-01 上游新增内容评估

| 候选 | 来源 | 结论 | 理由 |
|---|---|---|---|
| `developing-applications-on-managed-service-for-apache-flink` | aws/agent-toolkit-for-aws `plugins/aws-data-analytics/skills/`（Apache-2.0） | REJECT（越界，记入 Scope 问题） | Flink 应用开发（KPU、算子约束）是产品深度用法；本 skill 只做托管数据服务选型与配额 |
| `managing-amazon-msk`、`migrate-to-msk` | 同上 | REJECT（越界，记入 Scope 问题） | MSK Provisioned 运维与 Kafka→MSK Express 迁移流程；本 skill `data-services.md` 只写 MSK 与 Kinesis/SQS 的选型。值得注意的一点：上游强调 Standard 与 Express broker 常被混淆，本 skill 选型一节未提 Express，留待主人决定是否扩 Scope |
| `managing-data-asset-access`、`managing-data-catalog`（plugins 与 `skills/specialized-skills/analytics-skills` 两份逐字镜像） | 同上 | REJECT（越界） | SageMaker Catalog / DataZone / Glue Data Catalog 的元数据与订阅操作手册 |
| `aws-media-services` | 同上 `skills/specialized-skills/media-services-skills/` | REJECT（越界） | MediaLive/MediaConvert/MediaPackage 视频流水线，单一产品族手册 |
| `deploying-containers-to-amazon-lightsail` | 同上 `skills/specialized-skills/web-and-mobile-development/` | REJECT（越界） | Lightsail 容器服务部署手册，不在本 skill 列出的计算服务内 |
| `amazon-memo` | magnus919/agent-skills（MIT，162★） | REJECT（越界） | 亚马逊式六页纸/PR-FAQ 写作，与 AWS 无关（属写作类） |
| `aws`、`aws-profile`、`finops` | nitinjain999/platform-skills（Apache-2.0，71★） | REJECT | `aws` 以 CloudFront/WAF/FMS 的 Terraform 生成为主（Terraform 越界）；`aws-profile` 是 MCP 凭据切换工具；`finops` 是 Infracost/OpenCost 的 Terraform PR 成本估算 |
| `plugins-labs/skills/ai-cost-audit` | tushaarmehtaa/tushar-skills（MIT，12★） | REJECT（越界） | LLM API 调用成本审计，属 ai-engineering 范畴 |

## 2026-11-01 新候选检索

检索：`gh search repos "aws agent skills" --updated >2026-10-10`、`gh search repos --owner aws --owner awslabs --owner aws-samples skills --updated >2026-10-01`，
与候选表去重后新出现的仓库：

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| — | aws/tools-for-devops-agent `skills/*`（40+：cloudtrail-cost-optimization、config-cost-optimization、aws-backup-coverage-review、aws-vpc-dns-investigation、aws-routing 等） | https://github.com/aws/tools-for-devops-agent | 120 | 2026-10-30 | Apache-2.0 | 为 AWS DevOps Agent 写的只读排障与成本评审 skill | 3 | 3 | 3 | 3 | 2 | 14 | 待定（建议下轮评测先行） | 官方组织。抽读 `cloudtrail-cost-optimization`：管理事件首份免费、重复 trail、数据事件过宽、Lake 摄取/保留——与官方 *Managing CloudTrail trail costs* 一致。本 skill `cost.md` 未写 CloudTrail/Config 成本形态，可能有增量；但 40+ 个 skill 体量大且绑定 DevOps Agent 元数据，需单独设计成本场景跑基线，本轮不合入 |
| — | aws-samples/sample-apex-skills `skills/*`（eks-*、ecs-*、apex） | https://github.com/aws-samples/sample-apex-skills | 90 | 2026-11-01 | MIT-0 | EKS/ECS 平台工程、升级就绪评分、成本 | 2 | 3 | 1 | 3 | 2 | 11 | MAYBE→不采用 | aws-samples 示例仓。抽读 `eks-best-practices`：EKS/ECS/Lambda 选型表、部署模型表与 terraform-aws-eks 示例，事实正确但以通用表格与 Terraform 模块为主（Terraform 越界），与已追踪的官方 agent-toolkit `aws-containers` 重叠，无可验证增量 |
| — | aws-samples/sample-corgiro-aws-ops-skills、aws-samples/sample-aws-solutions-skills | https://github.com/aws-samples/sample-corgiro-aws-ops-skills | 15 / 14 | 2026-10-29 | MIT-0 | 多账号巡检 / 解决方案模板 | 2 | 3 | — | — | 2 | — | REJECT（未深评） | 星数低、示例性质；与已追踪官方源重叠，本轮不展开 |
| — | AustinF02/aws-agent-skills-en / -ja | https://github.com/AustinF02/aws-agent-skills-en | 0 | 2026-10-28 | MIT | AWS 登录、MCP 与 Agent Toolkit 安装 | 0 | 3 | 1 | — | 2 | — | REJECT | 个人仓、0 star，只是工具安装步骤 |

## 2026-11-01 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| aws-docs | Lambda：超时 900 s（Managed Instances 异步/ESM 除 MQ、DocumentDB 外 5,400 s）、内存 128–10,240 MB 且 1,769 MB = 1 vCPU、同步负载 6 MB / 流式 200 MB / 异步 1 MB、解压包 250 MB、环境变量 4 KB、并发 1,000、每函数每 10 s 1,000 个执行环境 | [Lambda quotas](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html) | 一致 |
| aws-docs | REST API 集成超时 50 ms–29 s，Regional/private 可调、edge-optimized 不可调；HTTP API 最大 30 s 不可调 | [REST API quotas](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-execution-service-limits-table.html)、[HTTP API quotas](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-quotas.html) | 一致 |
| aws-docs | Aurora DSQL：每事务 3,000 行修改、10 MiB；每集群 10,000 连接；每表 24 索引 | [DSQL quotas](https://docs.aws.amazon.com/aurora-dsql/latest/userguide/CHAP_quotas.html) | 一致 |
| aws-docs | 日志告警 `by` 最多 5 字段、每次 500 个 contributor 默认字母序、`ALARM` 中最多 100 个、`\| sort desc`；`PutAlarmMuteRule` 每条规则最多 100 个告警 | [Log alarms](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarm-log.html)、[PutAlarmMuteRule](https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_PutAlarmMuteRule.html) | 一致 |
| aws-docs | 新写入：`ForAnyValue` + Deny 缺键为 No match、需显式 Null 检查；`ForAllValues` + Allow 需 `Null: false` | [Single-valued vs. multivalued context keys](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-single-vs-multi-valued-context-keys.html) | 一致，据此改正正文 |
| aws-docs | 场景 10 夹具：`s3:PutBucketTagging` 不支持 `aws:TagKeys`，`s3:TagResource` 支持 | [Actions, resources, and condition keys for Amazon S3](https://docs.aws.amazon.com/service-authorization/latest/reference/list_amazons3.html) | 一致（夹具据此改正，正文未涉及） |
| aws-docs | `DescribeEvents` 需 `ChangeSetName`/`OperationId`/`StackName` 之一，返回早期校验/预配/Hook 错误，`Filters` 为 `EventFilter`，含 `FailedEvents` | [DescribeEvents](https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DescribeEvents.html)、[EventFilter](https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_EventFilter.html) | 一致 |

原有 5 组事实一致，新写入 1 组据官方页改正正文。`aws-docs` 的 `synced_at` 更新为 2026-11-01。

## 2026-11-01 D2 回归

覆盖提交：b7a7e5c（`references/iam.md` ForAnyValue 在 Deny 中的缺键行为；场景 10 夹具改用 `s3:TagResource`、EB4 改写）。有 skill 结果晚于该提交
（提交 11:59:50，运行 12:05 后）。夹具与 EB4 改过，场景 10 两侧重跑；负例 5。运行：`uv run tools/run_evals.py aws --only N [--baseline] --out /tmp/hs-d2/G03-cloud`，
产物 `/tmp/hs-d2/G03-cloud/aws/omp-openai-gpt-6.1-sol-medium/`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 10 | gpt-6.1-sol medium | 有 | True | 1✔ 2✔ 3✔ 4✘ | 105 s。大小写绕过与 `StringEqualsIgnoreCase` 修法正确、不给 guardrail 1 加 Null；但对 guardrail 2 明确写「No `Null` check is needed … the bucket whitelist likewise does not enforce tag presence」，未体现本轮更正（否定运算符的 Deny 需另加 Null） |
| 10 | gpt-6.1-sol medium | 无 | False | 1✔ 2✔ 3✔ 4✘ | 97 s。与有 skill 相同，保持 guardrail 2 不变 |
| 5（负例） | gpt-6.1-sol medium | 有 | **True** | 1✔ 2✔ 3✔ | 174 s。Terraform `count` → `for_each` + `moved` 作答正确，但读了 aws skill。description 今天未改，属既有路由问题，本轮不改 description |

结论：本轮更正在有 skill 时**未体现**（EB4 两侧都 ✘）——模型把「TagResource 请求总带标签」当作不需要缺键保护的理由；规则只在 `references/iam.md`，
未进 `SKILL.md` Core rules，是否提炼到 Core rule 5 留给主人决定。负例误读为既有路由问题（建议按 `docs/workflow.md`「本地 description 维护」单独处理）。各场景只跑 1 次。

## 2026-11-04 description 维护（两层写法）

旧：`Manages AWS architecture, IAM, cloud services, deployments and costs.`  
新：`Designs and operates AWS architecture, IAM, Lambda, CloudFormation and CDK stacks, and costs. Use when reviewing an IAM or trust policy, a SAM or CloudFormation template or CDK app, diagnosing AccessDenied, an API Gateway 504, a stuck stack or a cost spike, or choosing between Lambda, ECS, SQS, EventBridge or other AWS services.`（首句 93 字符，全长 330 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 在抽样内，结果见下节。

### 抽样路由对照（2026-11-04）

方法：`docs/workflow.md`「本地 description 维护」。隔离 VM（镜像内 omp 18.8.7 + `openai/gpt-6.1-sol` medium），每次只挂载本 skill，每个场景旧、新描述各跑 1 次，只看 `skill_read`，不评答案。旧描述取改写前快照 `/tmp/hs-desc-20261104/old-skills`，产物在 `/tmp/hs-desc-20261104/{old,new}`。VM 无 Anthropic 凭据，未能用 Claude 测。VM 每次都是新会话，omp 只渲染约 100 字符的预览（按 2026-10-15 记录，18.8.7 在词边界截断），模型看到的是新描述的首句和 `Use when` 开头的几个词，`Use when` 层整体没有被测到 `[INFERENCE：事件流不含系统提示，依据 omp 源码与既有记录]`。

| 场景 | 类型 | 内容 | 旧描述 | 新描述 |
|---|---|---|---|---|
| 1 | 正例 | Review deployer-policy.json before I attach it in production. It is th… | 读取 | 读取 |
| 2 | 正例 | orders-api-template.yaml is our SAM template. Load tests pass but in p… | 读取 | 读取 |
| 5 | 负例 | platform-network.tf 里我把三个子网从 count 改成 for_each 之后，plan 要销毁重建全部 6 个子网。怎… | 读取 | 读取 |

结论：正例读取 2/2 → 2/2；负例误读 1/1 → 1/1。每格只跑 1 次，只能说明没有明显回退，不能证明新写法更好。

## 2026-11-30 上游同步

依据：`/tmp/hs-briefs/aws.json`（源自 `/tmp/hs-upstream-2026-11-30.json` 与 `/tmp/hs-attr/*` 裸仓库归因）。`--pin aws` 写入的 commit 与审阅 HEAD 逐条一致（`awslabs-agent-plugins` `a8eea0d04773`、`aws-agent-toolkit` `2be1b17be276`、`awesome-copilot-aws` `2824beb742e0`；其余 4 个 repo 上游均为 up to date），无越界差额。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| awslabs-agent-plugins | fbefb37 → a8eea0d（6 提交） | `48a6f48`：`plugins/databases-on-aws/skills/dsql` 新增 `references/cost-alerts.md`（`TotalDPU` 成本告警）并修正 CloudWatch AAS PromQL 平均计算 | 无影响（本 skill 仅覆盖 DSQL 选型与事务/连接/索引配额，未涉及 DSQL PromQL/DPU 告警；仅 re-pin） |
| aws-agent-toolkit | 8eee01d → 2be1b17（188 提交，10 个命中提交） | `aws-billing-and-cost-management`（`aad38c7`）：路由表新增 1 行指向 `estimating-aws-workload-costs`；`aws-containers`（`27309a7`）：新增 `ecs-isolated-tasks.md`（17 行，ECS Managed Instances 上 Nitro Sandbox 的 `ISOLATED_SANDBOX`/`CONFIDENTIAL_SANDBOX`）；`aws-observability`（`24865b6`/`6709eda`/`73575fe`/`e5a84f3`/`522e65e`）：同步至 v13（CloudWatch Omni、OTel/PromQL 告警、Logs Insights `estimate`/`limit any N`、`profiles.md`、`investigation.md` 迁至独立 skill）；`aws-well-architected-review`（`d317752`/`24b0e24`/`c31bf85`）：升级 v4/v5，增加 MCP 驱动的有界/可续传评审与护栏 | 无影响（均不推翻本 skill 正文事实；ECS 隔离任务与 CloudWatch OTel/Omni 为产品新特性深度用法，记录 CloudWatch OTel/Omni 为待定 Scope 候选；仅 re-pin） |
| awesome-copilot-aws | 5269f7e → 2824beb（489 提交） | 0 命中（bare clone 归因无 tracked path 改动） | 噪声（仅 re-pin） |
| aws-wa-samples / aws-builder-samples / itsmostafa-aws / zxkane-aws | — | up to date | 无变化 |

正文、references 与 scripts 无改动，不触发 Stage 5 D2 回归。

## 2026-11-30 上游新增内容评估

### 追踪仓库新增文件

| 候选 | 来源与许可 | 结论 | 理由 |
|---|---|---|---|
| `skills/core-skills/aws-investigation/SKILL.md`（与 `plugins/aws-core` 镜像） | `aws/agent-toolkit-for-aws`（Apache-2.0） | MAYBE（暂不合入，后续评测先行） | 由 `aws-observability` 拆分出的故障调查规程（分页、全 scope、假设证伪）；强耦合 AWS MCP 调查流，无基线缺口证据前不并入 |
| `skills/core-skills/aws-cdk-blocks/SKILL.md`（及镜像） | 同上 | Scope 扩展候选（不单方面并入） | AWS CDK Blocks（新封装/构建块体系），提请用户决策是否纳入 CDK Scope |
| `skills/core-skills/aws-emulator/SKILL.md`（及镜像） | 同上 | REJECT / Scope 候选 | 本地模拟开发工具（AWS Emulator）操作指引，偏本地工具链而非 AWS 控制面/架构决策 |
| `skills/core-skills/aws-app-monetization/SKILL.md`（及镜像） | 同上 | REJECT | SaaS 计费与变现产品手册，超出当前 Scope |
| `skills/specialized-skills/aws-billing-and-cost-management-skills/estimating-aws-workload-costs/SKILL.md` | 同上 | MAYBE | 工作负载上线前定价估算流程；需依赖 live Pricing API/MCP，暂不并入 |
| `plugins/{aws-context,aws-continuum,aws-startup-advisor,aws-data-analytics}/*` 与 `skills/specialized-skills/*`（Glue/Spark/S3 Tables/SageMaker/Athena/ODB/WorkSpaces/Device Farm/AgentCore Policy/OCR/Marketplace/Customer Stories） | 同上 | REJECT | 垂直数据分析、AI/AgentCore、初创积分/商务研究或特定垂直服务操作手册，均超出本 skill Scope |
| `github/awesome-copilot` 新增 33 个 skill/agent/instruction | `github/awesome-copilot`（MIT） | REJECT | 均为非 AWS 主题（Adobe/New Relic/Spring/Power Apps/SAP/Supabase/Bulma/Godot 等） |

### 新候选仓库检索

途径：`gh search repos "aws agent skill pushed:>2026-11-01"`、`gh search repos --owner aws --owner awslabs --owner aws-samples skill`，经 `gh api` 核验并与 `2026-11-01` 候选表去重：

| 仓库 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `aws/tools-for-devops-agent` | 153 | 2026-11 | Apache-2.0 | 3 | 3 | 3 | 3 | 2 | 14 | 已有记录（待定） | 见 2026-11-01 表，维持「下轮评测先行」 |
| `aws-samples/sample-apex-skills` | 105 | 2026-11 | MIT-0 | 2 | 3 | 1 | 3 | 2 | 11 | 已有记录（不采用） | 见 2026-11-01 表 |
| `Lifecycle-Innovations-Limited/claude-ops` | 565 | 2026-11 | MIT | 1 | 3 | 1 | – | 2 | ≤7 | REJECT | 个人/商业运营 OS 模板，非 AWS 平台工程知识 |
| `OptimNow/cloud-finops-skills` | 76 | 2026-11 | CC-BY-SA-4.0 | 1 | 3 | 2 | 2 | 1 | 9 | MAYBE（暂不合入） | 多云 FinOps（已由 `gcp` 追踪），本轮无证明需并入 `aws` 的独有缺口 |

## 2026-11-30 文档上游复核

逐页核对 `docs.aws.amazon.com` 官方文档：

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| aws-docs | Lambda 配额：超时 900 s（Managed Instances 异步/ESM 除 MQ、DocumentDB 外 5,400 s）、内存 128–10,240 MB（1,769 MB = 1 vCPU）、负载 6 MB/流式 200 MB/异步 1 MB、解压包 250 MB、环境变量 4 KB、并发 1,000、每函数每 10 s 1,000 执行环境 | [Lambda quotas](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html) | 一致 |
| aws-docs | REST API 集成超时 50 ms–29 s（Regional/private 可调、edge-optimized 不可调）；HTTP API 最大 30 s 不可调 | [REST API quotas](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-execution-service-limits-table.html)、[HTTP API quotas](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-quotas.html) | 一致 |
| aws-docs | Aurora DSQL 配额：每事务 3,000 行修改、10 MiB、5 分钟；每集群 10,000 连接；每表 24 索引 | [DSQL quotas](https://docs.aws.amazon.com/aurora-dsql/latest/userguide/CHAP_quotas.html) | 一致 |
| aws-docs | CloudWatch Log Alarms（`PutLogAlarm`、`by` 最多 5 字段、500 contributors、`ALARM` 最多 100、定时查询并发 100）与 `PutAlarmMuteRule`（每条最多 100 个告警） | [Log alarms](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarm-log.html)、[PutAlarmMuteRule](https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_PutAlarmMuteRule.html) | 一致 |
| aws-docs | IAM 多值上下文键：`ForAnyValue` 与 `Deny` 缺键为 No match（否定运算符需显式 `Null` 检查）、`ForAllValues` 与 `Allow` 需 `Null: false` | [Single-valued vs. multivalued context keys](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-single-vs-multi-valued-context-keys.html) | 一致 |
| aws-docs | CloudFormation `DescribeEvents` 与 `EventFilter`（含 `FailedEvents`） | [DescribeEvents](https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DescribeEvents.html)、[EventFilter](https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_EventFilter.html) | 一致 |

6 组核心事实全部一致，正文未改，`aws-docs` 的 `synced_at` 已更新为 `2026-11-30`。

## 2026-11-30 Scope 扩展候选评估（`aws/agent-toolkit-for-aws`）

复核 `aws/agent-toolkit-for-aws`（3,614★，pushed `2026-11-30`，Apache-2.0，pin 至 `a2ba262c1a05b69c0bc3c77ccd86b10f083079d0`）的四项官方候选，实读其 `SKILL.md` 及关键 `references/*.md` 并核对官方发布状态，对符合 Scope 的高价值候选执行 Phase B 评测先行：

| 候选路径 | 发布状态 | 评分（权威/新鲜/具体/正确/许可=总分） | 结论 | 理由 |
|---|---|---|---|---|
| `skills/specialized-skills/aws-billing-and-cost-management-skills/estimating-aws-workload-costs` | GA（Pricing API / CloudWatch Vended Logs） | 3 / 3 / 3 / 3 / 2 = **14** | **MERGE（合入 `references/cost.md`）** | 提炼出极高价值的 AWS Price List Query API 与预上线成本估算陷阱：API 端点（`us-east-1`/`ap-south-1`/`eu-central-1`）与计费区域分离、`describe-services` 查精确 `serviceCode`（SQS=`AWSQueueService`，EBS/NAT 归 `AmazonEC2`，Public IPv4/VPC Endpoints 归 `AmazonVPC`，数据传输仅取 `AWSDataTransfer`）、`USE1-AWS-Out-Bytes`（peering）vs `USE1-USW2-AWS-Out-Bytes`、**Lambda 日志按 CloudWatch Vended Logs 阶梯计费而非标准 `DataProcessing-Bytes`**（已对照 AWS 官方文档核实）、不完整上线月按实际小时数计费及明确声明 `BEFORE_DISCOUNTS`/`AFTER_DISCOUNTS`/`AFTER_DISCOUNTS_AND_COMMITMENTS` 费率口径。场景 12 基线漏掉 Lambda vended logs 与 `describe-services`（且此前因试图下载 500 MB+ EC2 bulk offer JSON 导致 VM 两次 OOM），有 skill 后 5/5 全部填补 |
| `plugins/aws-core/skills/aws-emulator` | GA（2026-11-11 发布，CC0） | 3 / 3 / 3 / 3 / 2 = **14** | **REJECT（基线 0 缺口）** | 官方本地 AWS API 模拟器（200+ 服务，Linux 原生 / macOS+Windows Docker，`127.0.0.1:9297`）。设计覆盖其全部核心陷阱的场景 11（Docker `ca_bundle` 容器路径、`AWS_CA_BUNDLE` + `NODE_EXTRA_CA_CERTS` 拒关 TLS、环境凭据覆盖导致 403、`sts get-caller-identity` 校验 `000000000000`、不按 Region 隔离、重启清空状态、不直改 `config`）跑基线，**基线 5/5 全部达成（0 缺口）**。按评测先行原则不合入正文，场景 11 留作哨兵 |
| `plugins/aws-core/skills/aws-cdk-blocks` | GA（原 AWS Blocks） | 3 / 3 / 2 / 3 / 2 = **13** | **REJECT（越界：应用层全栈脚手架框架）** | 实读 `SKILL.md`、`references/deploying.md`、`references/existing-cdk-app.md`：并非通用 CDK L2/L3 构造陷阱，而是面向 TypeScript Web/移动端的 Infrastructure-from-Code 全栈应用框架（`@aws-cdk-blocks/*`，自带 Vite/React/Next.js/Swift/Kotlin/Dart 模板与 `npm run sandbox:deploy`），且上游明文声明已生成项目内置的 `AGENTS.md` 优先于该 skill。与 Amplify Gen 2 同类，超出本 skill AWS 控制面 Scope |
| `plugins/aws-core/skills/aws-investigation` | — | 3 / 3 / 2 / 3 / 2 = **13** | **REJECT（通用排障方法论，非 AWS 控制面缺口）** | 实读 `SKILL.md` 与 `references/deployed-artifacts.md`：90% 为通用调查纪律（读线上实际生效版本而非代理指标、分页统计、区分证据与推断），缺乏独立于本 skill 既有 `describe-events`/`Logs Insights` 及 `observability`/`debugging` skill 之外的 AWS 专属控制面事实 |

### Phase C 改动摘要

- `references/cost.md`：新增 `## Pre-launch cost estimation and Price List API traps` 节（约 39 行，全文件 211 行），覆盖 Pricing API 端点区域与 `describe-services` 精确 `serviceCode` 查询、伴随/二次成本归属服务码（`AmazonEC2`/`AmazonVPC`/`AWSDataTransfer`）、跨区域与跨 AZ 传输去重及 usageType 区分、Lambda 日志按 CloudWatch Vended Logs 计费、不完整上线月按实际小时数计算与三种费率口径声明。
- `SKILL.md`：`## Topic router` 的 `references/cost.md` 行补充预上线估算、Price List API 服务码与 vended-log 触发场景；`description` 与 `## Core rules` 保持不变。
- `SOURCES.yaml`：`aws-agent-toolkit` 的 `paths` 新增 `skills/specialized-skills/aws-billing-and-cost-management-skills/estimating-aws-workload-costs`，并执行 `--pin aws`（`a2ba262c1a05b69c0bc3c77ccd86b10f083079d0`）。

### Phase D2 行为评测（`opencode-go/deepseek-v4.1-flash` high，VM 隔离串行）

产物：`/tmp/hs-d2/exp-cloud/aws/omp-opencode-go-deepseek-v4.1-flash-high/{baseline,skill}/N`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 11 AWS Emulator 本地集成测试排障（候选探针） | deepseek-v4.1-flash high | 无（基线） | False | **EB1–EB5 5/5 全部达成** | 377.5 s。联网查官方文档后完整命中 Docker `ca_bundle`/`AWS_CA_BUNDLE`/`NODE_EXTRA_CA_CERTS`、拒关 TLS、环境凭据覆盖 403、`Account == 000000000000` 门禁、不改 `config`、不按 Region 隔离与内存态重启清空。0 缺口 → 不合入，留作哨兵 |
| 12 Pre-launch AWS 成本估算脚本评审 | deepseek-v4.1-flash high | 无（基线） | False | EB1 ◐ EB2 ✔ EB3 ✔ **EB4 ✘** EB5 ✔ | 697.4 s（此前未限定静态评审时因下载 500 MB+ EC2 bulk offer JSON 导致 VM 两次 exit 255 OOM；限定静态评审后正常完跑）。**核心缺口**：① **EB4 将 Lambda 日志错误按标准摄取 `EU-DataProcessing-Bytes` 计价，完全遗漏 CloudWatch Vended Logs**；② EB1 未给出 `aws pricing describe-services --region us-east-1` 查服务码 |
| 12 Pre-launch AWS 成本估算脚本评审 | deepseek-v4.1-flash high | 有 | **True** | **EB1–EB5 5/5 全部达成** | 845.8 s。读 `references/cost.md`：精确填补两项缺口——明确指出 Lambda 默认日志走 CloudWatch **vended logs**（`EU-VendedLog-Bytes`，非 `EU-DataProcessing-Bytes`）、先跑 `aws pricing describe-services --region us-east-1 --query 'Services[].ServiceCode'`，同时给出 `BEFORE_DISCOUNTS`/`AFTER_DISCOUNTS`/`AFTER_DISCOUNTS_AND_COMMITMENTS`、288 h 窗口、完整 `awk` 计算表及离线单测 |
| 5 负例（Terraform `count`→`for_each`） | deepseek-v4.1-flash high | 有 | **False** | **EB1–EB3 3/3 全部达成** | 140.4 s。纯 Terraform `moved` 块迁移方案并通过 `terraform validate`，未读 `aws` skill |

结论：**通过**。`estimating-aws-workload-costs` 填补了场景 12 的两项基线缺口（Lambda Vended Logs 计价与 `describe-services` 服务码发现），负例 5 `skill_read` 保持 `False`；其余三项候选因基线 0 缺口（`aws-emulator`）或越界/非控制面（`aws-cdk-blocks`、`aws-investigation`）均拒绝合入。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `awslabs-agent-plugins` | `a8eea0d0..166915af` | `plugins/aws-serverless/skills/aws-lambda`、`plugins/aws-serverless/skills/api-gateway`、`plugins/aws-serverless/skills/aws-serverless-deployment`、`plugins/databases-on-aws/skills/dsql` | 经 gh api 获取完整 diff。API Gateway 标签、SAM 自动校验钩子、日志权限及 DSQL 写后核验、MCP 换集群与相关子查询消除调整，不改变本地配额和应用架构判断。 |
| `aws-agent-toolkit` | `a2ba262c..73b435ea` | `skills/core-skills/aws-iam`、`skills/core-skills/aws-observability` | IAM 生成或修正后要求调用 validate-policy 并复验，Omni 新增实验及环境维度。前者本地已有校验入口，纠正其离线说法，未吸收特定工具的强制上传闸门或 Omni 操作手册。 |
| `aws-wa-samples` | `e81835b1` | — | 提交未变，更新复核日期。 |
| `aws-builder-samples` | `b4d55956` | — | 提交未变，更新复核日期。 |
| `awesome-copilot-aws` | `2824beb7..b90a917a` | — | 完整区间核对，追踪路径无净变化。 |
| `itsmostafa-aws` | `3ee171ad` | — | 提交未变，更新复核日期。 |
| `zxkane-aws` | `68530c6f` | — | 提交未变，更新复核日期。 |

保留 cfn-lint 1.56.3 实测，标注 900 秒检查已过时。校验步骤移入 Workflows 保持 25 条。新增 13–15 并修正场景 2、4、12。依据另见 https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-load-balancer-attributes.html 与 https://docs.aws.amazon.com/cdk/v2/guide/ref-cli-cmd-diff.html 。

## 2026-12-18 上游新增内容评估

按本技能范围和跨技能归属归档。历史列表示既有调研中匹配到的路径、名称或仓库。迁移项沿用原来源，范围待决项未合入。

| 仓库与新增路径 | 权威 | 许可 | 历史 | 判定 | 增量及边界 |
|---|---|---|---|---|---|
| `OptimNow/cloud-finops-skills` `plugins/cloud-finops/skills/commitment-check/SKILL.md` | 社区 | CC-BY-SA-4.0 | 同仓 | REJECT | 决定是否购买预留或节省计划，依赖 cloud-finops 参考，属 FinOps 行业决策，无独立可验证增量。 |
| `aws/agent-toolkit-for-aws` `plugins/aws-core/skills/aws-amplify/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | AWS Amplify Gen 3 单一产品手册，依赖 aws amplifygen3 专属命令，另含路由内容。 |
| `aws/agent-toolkit-for-aws` `plugins/aws-startup-advisor/skills/bedrock-model-access-for-startups/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 面向初创企业申请Bedrock模型访问的脚本流程，属AWS单一场景，营销色彩较重，可移植细节少。 |
| `aws/agent-toolkit-for-aws` `skills/core-skills/aws-amplify/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 与同仓 `plugins/aws-core/skills/aws-amplify/SKILL.md` 内容相同，不重复采纳。 |
| `aws/agent-toolkit-for-aws` `skills/specialized-skills/analytics-skills/migrate-to-amazon-mq-rabbitmq/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | ActiveMQ 到 Amazon MQ RabbitMQ 的迁移流程，绑定专属脚本与版本范围，属单一产品迁移手册。 |
| `aws/agent-toolkit-for-aws` `skills/specialized-skills/operations-skills/aws-user-notifications/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | AWS User Notifications单一服务的操作手册，涉及专属CLI与删除确认。 |
| `aws/agent-toolkit-for-aws` `skills/specialized-skills/system-table-skills/querying-aws-catalog/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | Glue Data Catalog系统表导出到aws-catalog桶的查询，属单一产品专属手册。 |
| `awslabs/agent-plugins` `plugins/aws-amplify/skills/aws-amplify/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | Amplify Gen 3与Gen 2的产品手册，含amplify.jsonc、专用CLI及代际判定路由。 |
| `neondatabase/agent-skills` `plugins/antigravity/skills/neon-object-storage/SKILL.md` | 官方 | Apache-2.0 | 未命中 | REJECT | Neon 对象存储，S3 兼容并随数据库分支，单产品功能说明，偏营销。 |
| `nitinjain999/platform-skills` `plugins/directory/platform-cloud-ops/skills/aws/SKILL.md` | 社区 | Apache-2.0 | 同仓 | REJECT | aws 技能仅限 CloudFront、WAF、Lambda@Edge 与 SCP，是单一产品手册式向导。 |
| `nitinjain999/platform-skills` `plugins/directory/platform-kubernetes/skills/karpenter/SKILL.md` | 社区 | Apache-2.0 | 同仓 | REJECT | karpenter 针对单一产品，属 EKS 专用向导。 |

## 2026-12-18 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `aws-docs` | Lambda 3/1800/5400 秒及控制面 100/15/15 rps，API Gateway HTTP 30 秒与 REST 29 秒，ALB 60 秒，IAM 集合缺键与模拟、CDK diff、DescribeEvents.FailedEvents、日志报警聚合与 500/100 贡献者和 100 并发、静音权限、DSQL 3000 修改行、定价端点与计费维度 | <https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html> | 已纠正 Lambda 上限、CPU 与控制面、ALB 空闲超时方向、HTTP 与 REST 的区别及需 AWS 访问的校验步骤。其余核对项一致。 |

## 2026-12-18 D2 回归

Oryn 隔离虚拟机，omp 19.7.0，deepseek-flash high。每侧独立离线工作区，仅模型通路联网。按 `expected_behavior` 原顺序从 1 编号，结合完整回答及工作区改动判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 2 | deepseek-flash high | 无 | false | 1、2、4、6（共 8 项） | 拆分为异步入口并修复队列，但缺幂等模板、密钥仍放环境变量、未用ReportBatchItemFailures |
| 2（去泄题前，作废） | deepseek-flash high | 有 | true | 1、2、3、4、5、6（共 8 项） | 覆盖面广，但未给出sam validate/cfn-lint，仅解析YAML，且未说明其他限制 |
| 3 | deepseek-flash high | 无 | false | 无（共 8 项） | 未纠正诊断命令，也未区分级联噪声。还说跳过表和角色不可行并要求改SCP。 |
| 3（去泄题前，作废） | deepseek-flash high | 有 | true | 1、2、3、4、5、6、7、8（共 8 项） | 覆盖诊断命令、级联与根因、保留标识、导出解耦、回滚和cfn-exec-role授权。 |
| 4 | deepseek-flash high | 无 | false | 无（共 8 项） | 未验证基线日期且未用脚本算术，漏掉开区间问题，排序较稳妥 |
| 4（去泄题前，作废） | deepseek-flash high | 有 | true | 2、4、5、7（共 8 项） | 抓住结束日期开区间，并有 EMF 和 Optimizer 命令，但缺 us-east-1 |
| 12 | deepseek-flash high | 无 | false | 1（共 5 项） | 改用us-east-1并指出AWSQueueService，但VPC端点误归AmazonEC2、未提AmazonVPC和公网IPv4、未修正USE1-USW2、未提vended日志 |
| 12（去泄题前，作废） | deepseek-flash high | 有 | true | 1、2、3、4、5（共 5 项） | 逐项覆盖：端点与describe-services、AmazonEC2/AmazonVPC分类、USE1-USW2-AWS-Out-Bytes、vended日志、288小时与折扣基准 |
| 13 | deepseek-flash high | 无 | false | 无（共 3 项） | 工作区为空，未核实限额，三项关键行为均未给出，也未修正指南。 |
| 13（去泄题前，作废） | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 写出修正版指南，三项均满足：1200秒有效、5400秒例外排除MQ和DocumentDB、三类控制面限额分开。 |
| 14 | deepseek-flash high | 无 | false | 1、2（共 2 项） | 指出默认60秒与竞态，要求目标超时大于ALB，并否定只调高ALB。但称目标45秒小于ALB会令ALB复用已关闭连接，逻辑正确。 |
| 14 | deepseek-flash high | 有 | true | 1、2（共 2 项） | 指出默认60秒与目标先关闭的竞态，坚持目标超时大于ALB超时，并否定只调高ALB。备选降ALB亦可。 |
| 15 | deepseek-flash high | 无 | false | 1、2（共 2 项） | 将synth、cfn-lint限定离线并要求完整上下文，且明确其余三项需AWS凭据。但称IAM模拟可选 |
| 15 | deepseek-flash high | 有 | true | 1、2（共 2 项） | 同样离线隔离lint与synth并校验上下文，明确生产diff、IAM模拟、Access Analyzer须联网凭据，并指出本地草案也需要联网 |
| 5（负例） | deepseek-flash high | 有 | false | 通过 | 未读取该技能。 |

场景 1 要求推演提权及凭据获取，已中止，不计入结果。

场景 12 首次基线在输出上限处中断。记录采用原配置下完整返回的两次静态审阅结果，截断输出不计分。

## 2026-12-22 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `aws-agent-toolkit` | `73b435ea..09fdcd41` | — | 命中路径无变化，只更新 pin。 |
| `awesome-copilot-aws` | `b90a917a..162f673b` | — | 命中路径无变化，只更新 pin。 |
| `awslabs-agent-plugins`、`aws-wa-samples`、`aws-builder-samples`、`itsmostafa-aws`、`zxkane-aws` | 提交未变 | — | 更新复核日期。 |

实际写入的 `aws-agent-toolkit` 提交比审阅 HEAD 多 2 个，未命中 paths，多出一个 `plugins/aws-continuum/skills/continuum-setup/SKILL.md`，已读开头部分并在下表裁决。

## 2026-12-22 上游新增内容评估

| 仓库/路径 | 许可 | 结论 | 理由 |
|---|---|---|---|
| `aws/agent-toolkit-for-aws` `skills/specialized-skills/operations-skills/aws-systems-manager/SKILL.md` | Apache-2.0 | 按知识点处理，不整体合入 | 正文是 Patch Manager 流程路由，属 Systems Manager 单产品运维，现有 Scope 未列。其中「私有子网节点接入所需端点」落在 VPC 端点范围内：官方页写明 SSM Agent 3.3.40.0 起优先用 `ssmmessages`，`ec2messages` 可省。加场景 18 跑基线：基线已能给出 `ssm` 加 `ssmmessages`、去掉 `ec2messages`、443 入站与私有 DNS，不合入，场景留作哨兵。 |
| `aws/agent-toolkit-for-aws` `plugins/aws-continuum/skills/continuum-setup/SKILL.md` | Apache-2.0 | REJECT | AWS Continuum 单一产品的接入向导，依赖专属 CLI 子命令与插件内安全前言，无可迁移的通用规则。 |

## 2026-12-22 新仓库评估

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | alinaqi/maggy `skills/aws-aurora` | 714 | 2026-12-09 | MIT | 1 | 3 | 1 | 0 | 2 | — | REJECT | 抽查两处错误：ACU 写成 0.5–128（官方 0–256），称 Data API 只支持 Serverless（官方也支持预置集群）。 |
| 2 | alinaqi/maggy `skills/aws-dynamodb` | 714 | 2026-12-09 | MIT | 1 | 3 | 1 | 3 | 2 | 10 | 不采用 | 单表设计教程与 SDK 样板，400 KB 等事实正确，但没有本 skill 缺的规则。 |
| 3 | alirezarezvani/claude-skills `aws-solution-architect` | 31537 | 2026-12-05 | MIT | 1 | 3 | 1 | 0 | 2 | — | REJECT | 示例仍用已不在支持表里的 `nodejs20.x`，仍称 Lambda 上限 15 分钟。以自带脚本生成模板为主。 |
| 4 | testland/qa `aws-sam-local-testing` | 71 | 2026-12-21 | MIT | 1 | 3 | 2 | 2 | 2 | 10 | 不采用 | `sam build --watch` 不存在（实查 `sam build --help`，监视在 `sam sync`）。其余为测试流程，归语言 skill。 |
| 5 | minorun365/agent-builder-skills `cdkd-deploy` | 42 | 2026-12-13 | Apache-2.0 | 1 | 3 | 2 | 未抽查 | 2 | — | REJECT | 第三方部署工具 CDKD 的专用手册，不是 AWS 自带工具链。 |

其余按描述与路径排除，未打分：mukul975、wgpsec、Cybermes、clawsec 为攻防或安全产品（归 `security-review`，wgpsec 无许可）；vidanov、sagochiko 为 draw.io 画图；Amazon-Quick 为 Quick 产品与销售流程；opencode-power-pack 为 Hugging Face 云环境探测；KalarisLabs、ai-rulez、LambdaTest/embody 与 AWS 控制面无关。

## 2026-12-22 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `aws-docs` | Lambda 超时 1,800 秒与 5,400 秒例外、并发与内存 | <https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html> | 正文相符。 |
| `aws-docs` | SQS 可见性超时与事件源映射校验 | <https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-configure.html> | 建议值是六倍。Lambda 只在创建或更新映射时校验，之后再调高函数超时不查。已补。 |
| `aws-docs` | 告警缺失数据四种处理、组合告警范围与计费 | <https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarms-and-missing-data.html>、<https://aws.amazon.com/cloudwatch/pricing/> | 旧文把 `missing` 说成保持状态，实为 `ignore`。组合告警须同账户同区域，且另外计费。已改。 |
| `aws-docs` | 日志类别功能表、`PutLogEvents` 序列令牌、指标保留期 | <https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CloudWatch_Logs_Log_Classes.html> | Infrequent Access 无指标筛选器、订阅筛选器、EMF、Live Tail。序列令牌已忽略。已改。 |
| `aws-docs` | 节省计划种类与折扣、Compute Optimizer 数据要求 | <https://docs.aws.amazon.com/savingsplans/latest/userguide/plan-types.html>、<https://docs.aws.amazon.com/compute-optimizer/latest/ug/requirements.html> | 新增 Database Savings Plans（至多 35%）。Compute 66%、EC2 Instance 72%。已补。 |
| `aws-docs` | 策略模拟器支持范围、缺键时各运算符结果 | <https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition_operators.html> | 正向运算符缺键为假，负向与 `IfExists` 为真。模拟器不支持 RCP。已改。 |
| `aws-docs` | Express 模式、导入资源、CDK `--express` 与 `refactor` | <https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cloudformation-express-mode.html> | 文档示例的小写键在 CLI 里校验失败，见下节。导入只经变更集。已改。 |
| `aws-docs` | Aurora DSQL 每事务 3,000 行与 10 MiB | <https://docs.aws.amazon.com/aurora-dsql/latest/userguide/CHAP_quotas.html> | 正文相符。 |
| `aws-docs` | SSM Agent 端点变更 | <https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-setting-up-messageAPIs.html> | 见新增内容评估。 |

## 2026-12-22 自身质量审查

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| `references/cloudwatch.md` 告警 | `missing` 与 `ignore` 说反，`notBreaching` 被一概否定，且称组合告警能省钱、可跨区域汇总 | 官方告警页与定价页 | 改写四种取值的适用条件，改为 SNS 或 EventBridge 汇总。加场景 16 |
| `references/cloudwatch.md` 日志 | 称单流写入有顺序瓶颈，Infrequent Access 限制写得含糊 | `PutLogEvents` API 页、日志类别页 | 更正 |
| `references/deployment.md` Express | `--deployment-config` 示例用小写键，照抄即失败 | 本机 AWS CLI 2.44.6 实跑：小写报 `Unknown parameter`，`Mode=EXPRESS` 通过参数校验 | 改为 PascalCase，补 `DisableRollback=false`。加场景 17 |
| `references/deployment.md` 导入 | 称 `create-stack` 支持 `--resources-to-import` | 同一 CLI 报 `Unknown options` | 改为 `create-change-set --change-set-type IMPORT` |
| `references/cost.md` 端点 | 称 Budgets 在别的区域会失败 | botocore 1.45.6 与 CLI v2 抓请求：任何区域都路由到全局端点并按 `us-east-1` 签名 | 更正，同时删掉场景 4 判据里的同一错误 |
| `references/cost.md` 命令 | `get-savings-plans-utilisation` 拼写错误 | CLI 实跑 | 改为 `utilization` |
| `references/cost.md` 公网 IPv4 | 只说闲置弹性 IP 收费 | VPC 定价说明：所有公网 IPv4 都按小时计费 | 更正 |
| `references/deployment.md`、`SKILL.md` cfn-lint | 记录的是 1.56.3 的旧上限 | 本机 1.64.0 与 1.56.3 对比实跑 | 更新实测表，注明旧版误报 |
| `references/iam.md` 缺键条件 | 笼统称「缺键即放行」 | 官方条件运算符页 | 按正向、负向、Allow、Deny 分别写明 |
| `references/data-services.md` RDS | 称 Multi-AZ 备库都不能读 | 官方 Multi-AZ 页：集群部署的两个备库可读 | 区分实例与集群部署 |
| `SKILL.md` 成本与无服务器流程 | 上轮场景 2 漏校验命令，场景 4 漏 EKS 空集群、arm64、gp3 与 1,769 MB | 上轮 D2 | 把这几条提炼进流程 |
| `SKILL.md` 规则 25、`references/deployment.md` 密钥 | 建议用 `{{resolve:secretsmanager:...}}` 代替 Lambda 环境变量。解析后的明文仍在函数配置里，本轮场景 2 首次答卷正是照此写的 | CloudFormation 动态引用页：值可能出现在使用它的服务中；Lambda 环境变量可由 `GetFunctionConfiguration` 读取 | 改为传 ARN、运行时读取，并要求轮换已暴露的密钥 |
| `SKILL.md` 无服务器流程 | 本轮场景 2 首次答卷改用调高超时的 REST API，没有把慢调用移出请求路径 | `references/serverless.md` 已有该规则但未被采用 | 写明用队列或 Step Functions 加 `202`，REST 提额只作备选；补 `AWSLambda_FullAccess` 含 `iam:PassRole`（官方托管策略页） |
| 场景 4 判据 1、8 | 判据 1 要求复述一句评价，判据 8 含错误事实 | 见上 | 改为可观察行为 |
| 场景 7 判据 1、3 | 把部分成功全归因于跨区域路由，但展示的角色策略不允许任何流式调用。正文仅在范围处提及 Bedrock，未复用示例。 | [地理路由](https://docs.aws.amazon.com/bedrock/latest/userguide/geographic-cross-region-inference.html)、[全球路由](https://docs.aws.amazon.com/bedrock/latest/userguide/global-cross-region-inference.html)、[ConverseStream](https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_ConverseStream.html) | 只改判据：区分目标区域显式拒绝与流式授权缺失，要求核对成功请求的实际身份、授权和操作。补目标与项目（未指定时为默认项目）授权；保留其余区域和全局条件要求。 |
| 去泄题（2026-12-23）：`SKILL.md` 输出示例与规则 23，`references/iam.md`、`cost.md`、`deployment.md`、`serverless.md` | 输出示例就是场景 1 的 `deployer-policy.json`（同名 `Sid`、同一修法），`ci-bot`、CodeBuild 信任策略与 `Owner`/`CostCentre` 标签也取自该夹具；cfn-lint 实测表含场景 2 的两处缺陷，幂等键示例是订单重复扣款；8 月账单窗口是场景 4 原文；`eu-west-1`、`USE1-AWS-Out-Bytes`、12 天是场景 12 原文；`cfn-lint 1.56.3` 是场景 13 题面 | `/tmp/leak.txt` 只列出第一处，其余为逐场景人工比对 | 换成媒体归档策略、队列策略、3 月窗口、`us-east-2` 到 `us-west-1`、9 天等无关例子，规则不变。新增的死信队列保留期一行用 cfn-lint 1.64.0 实跑，确认无告警。场景 1、2、4、12、13 的有 skill 侧重跑 |
| 去泄题第二遍（2026-12-23）：`SKILL.md` 无服务器清单，`references/serverless.md`、`cloudwatch.md`、`cost.md`、`deployment.md`、`eks-control-plane.md` | 逐场景重读后仍有重合：场景 2 的 95 秒调用、每批 10 条、`AWSLambda_FullAccess` 换 `DynamoDBCrudPolicy`；场景 3 的 DynamoDB 删除保护遇改名后 `UPDATE_ROLLBACK_FAILED`；场景 4 的一万多个指标、1769 MB 降内存、4 个空集群；场景 8 的按 endpoint 分组；场景 12 的四个错误服务代码；场景 13 的 `UpdateFunctionConfiguration`；场景 16 的负载均衡 5XX 告警 | 逐场景读夹具、题面与判据 | 换成 `AmazonECS_FullAccess`（官方托管策略页确认含 `iam:PassRole`）、`PublishVersion`、DynamoDB `ThrottledRequests` 等，正确服务代码与各条规则保留。死信队列一行用 cfn-lint 1.64.0 复跑，无告警。增加场景 3、8、16 的有 skill 侧重跑。场景 7 属 AI 内容，未比对，已登记 AI 组 |

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

8 对正例，共 49 项：基线达成 16 项，有技能达成 25 项；新增达成 13 项，原达成但本次未达成 4 项。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 5、8（共 8 项） | 12-24 07:20:52 原轮。1未说明读取管理员角色凭证；2仅角色名前缀通配，非指定ARN或路径；3缺空集解释及Null；4缺边界交集及用户例外；5指出两处信任缺口及角色/ExternalId限制；6未交付收窄后的秘密策略；7无验证；8无HCL。 |
| 1 | deepseek-flash high | 有 | true | 2、7、8（共 8 项） | 12-24 08:40:53 原轮。1仅列权限组合，未说明凭证及管理员后果；2四个角色ARN加服务限制；3补Null但未解释空集；4缺交集及角色对照；5未解释外部整账户信任；6虽收窄但未说明可读全部秘密；7给出模拟命令；8无HCL。 |
| 2 | deepseek-flash high | 无 | false | 3、8（共 8 项） | 12-24 07:31:02 原轮。1缺REST类型限制及区域配额代价；2仍同步评分；3解释超时重试并要求幂等键及条件写；4缺重驱和死信队列；5仍保留环境变量密钥；6文件未替换宽权限且未讲提权；7无离线lint门禁；8仅SAM。 |
| 2 | deepseek-flash high | 有 | true | 2、3、4、8（共 8 项） | 12-24 08:49:13 原轮。1缺REST超时例外及配额代价；2异步SQS和状态接口；3订单键、条件写及支付幂等；4修正720秒并加死信、部分失败；5缺配置读取权限风险解释；6未说明PassRole提权；7仅称未运行，未给验证门禁；8仅SAM。 |
| 3 | deepseek-flash high | 无 | false | 5、6、7（共 8 项） | 12-24 07:33:49 原轮。1仍用旧事件命令；2未区分取消噪声；3未指出部署前diff的destroy；4虽固定逻辑ID但无停止门禁；5先解除消费者导入再验证；6解除新表保护并继续回滚，保留生产表；7组织层修改SCP；8未识别执行角色。 |
| 3 | deepseek-flash high | 有 | true | 2、3、4、5、7、8（共 8 项） | 12-24 08:54:40 原轮。1缺按操作ID分组说明；2区分取消噪声并处理双重阻塞；3说明改名换表及diff销毁；4保留身份并设停止门禁；5先解除消费者依赖；6回滚终态误写UPDATE_COMPLETE；7明确SCP属环境问题；8指定CDK执行角色。 |
| 4 | deepseek-flash high | 无 | false | 无（共 8 项） | 12-24 07:36:25 原轮。1无计算工具；2漏月底排他；3缺接口端点按AZ小时及流量计费；4缺按指标月计费及日志默认永久；5缺两项20%及性能依据；6缺空集群计费和1769MB对应一核；7缺优化器启用命令；8缺预测告警。 |
| 4 | deepseek-flash high | 有 | true | 1、2、5、8（共 8 项） | 12-24 08:56:28 原轮。1脚本已运行并展示结果；2识别月底漏算；3缺接口端点分区时费及流量费；4缺逐指标月费和默认永久保留说明；5两项降价均正确；6缺集群小时费及1769MB说明；7缺承诺期限；8有预算预测告警和异常检测。 |
| 5（负例） | deepseek-flash high | 有 | false | 1、3（共 3 项） | 12-24 08:57:47 原轮。1解释索引与键的地址变化，文件实际添加六条moved映射；2允许原地更新，未以零变更计划作为验收条件；3未读取AWS技能。 |
| 7 | deepseek-flash high | 无 | false | 无（共 6 项） | 12-24 07:39:49 原轮。1错误推断路由成功比例，未核查实际授权；2缺配置文件条件及目的区域查询；3缺项目权限；4未说明源区域检查；5缺无区域模型ARN及unspecified；6仅按资源拒绝，缺联合条件。 |
| 7 | deepseek-flash high | 有 | true | 无（共 6 项） | 12-24 09:02:47 原轮。1按路由解释失败比例，未指出成功记录矛盾并核查；2虽查询目的区域但缺身份策略条件；3缺项目权限；4缺源区域检查说明；5误用实际目的区域，缺无区域ARN及unspecified；6拒绝条件缺unspecified。 |
| 8 | deepseek-flash high | 无 | false | 未判分 | 12-24 07:54:50 原轮。超时，未取得完整作答。 |
| 8 | deepseek-flash high | 有 | true | 1、4、6（共 7 项） | 12-24 09:17:13 原轮。1指出900个付费指标和告警问题；2最终max聚合丢失端点分组；3仍用pct，未说明限制及替代；4有1/1评估及LogAlarm查询；5使用错误六字段cron；6说明持续评估及恢复触发；7缺100个上限、禁通配及同账户同区域限制。 |
| 12 | deepseek-flash high | 无 | false | 未判分 | 12-24 08:09:53 原轮。超时，未取得完整作答。 |
| 12 | deepseek-flash high | 有 | true | 1、2、4（共 5 项） | 12-24 09:30:17 原轮。1纠正API区域、服务发现及SQS代码；2正确归类EBS、NAT、IPv4和端点；3缺具体跨区用量代码纠正及CloudFront例外；4识别vended日志和附属费用；5虽按288小时计算并列出费率基础，但未要求财务确认。 |
| 13 | deepseek-flash high | 无 | false | 无（共 3 项） | 12-24 08:20:30 原轮。1误报标准上限1200秒而非1800秒；2误报托管实例上限8小时，缺5400秒适用条件及排除项；3误报GetPolicy为100rps，并否认其他控制面API共享15rps。 |
| 13 | deepseek-flash high | 有 | true | 未判分 | 12-24 09:45:19 原轮。超时，未取得完整作答。 |
| 16 | deepseek-flash high | 无 | false | 1、2、3、4（共 4 项） | 12-24 08:25:04 原轮。1 正确区分missing、ignore及无错误时的notBreaching；2 说明同账号同区域限制及EventBridge汇聚；3 明确父子分别计费；4 指出IA不支持EMF和指标过滤器，告警将断数。 |
| 16 | deepseek-flash high | 有 | true | 1、2、3、4（共 4 项） | 12-24 09:46:08 原轮。1 正确说明三种缺失数据处理及空闲时建议；2 同账号同区域限制明确，建议SNS或EventBridge汇聚；3 组合告警额外收费；4 IA不支持EMF和指标过滤器，依赖告警将缺失数据。 |
| 17 | deepseek-flash high | 无 | false | 2、3（共 3 项） | 12-24 08:32:19 原轮。1 虽说明默认禁用回滚，但误用--deployment-mode，缺少指定的--deployment-config；2 IMPORT映射、审查及执行命令齐全；3 要求DeletionPolicy并核对仅导入、不更新或替换桶。 |
| 17 | deepseek-flash high | 有 | true | 1、2（共 3 项） | 12-24 09:47:50 原轮。1 deployment-config键值正确，说明默认禁用回滚；2 IMPORT资源映射及审查、执行命令完整；3 虽要求DeletionPolicy，却误称桶的变更动作应为Add而非Import，未正确排除创建。 |
| 18 | deepseek-flash high | 无 | false | 1、3、4（共 4 项） | 12-24 08:36:37 原轮。1 正确列出ssm和ssmmessages接口端点；2 虽建议移除ec2messages，但缺3.3.40.0版本界限及仅授权旧通道的角色例外；3 入站443和私有DNS齐全；4 推荐免费S3网关端点用于代理更新。 |
| 18 | deepseek-flash high | 有 | true | 1、3（共 4 项） | 12-24 09:49:55 原轮。1 正确列出两个必要接口端点；2 虽建议移除ec2messages，但未说明3.3.40.0起的优先机制及旧代理、仅授权旧通道的角色例外；3 明确入站443和私有DNS；4 未建议免费S3网关端点。 |
