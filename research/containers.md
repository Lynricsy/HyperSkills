# containers 调研记录

> 模板：`templates/research.md`。流程见 `docs/workflow.md`，评分量表见 `docs/skill-standard.md` 第 9 节。

## 调研日期与检索途径

- 调研日期：2026-09-11
- 复核日期：
- 检索途径：
  - `gh api search/repositories`：`kubernetes skill agent in:name,description`、
    `docker claude skill in:name,description`、`helm OR kustomize agent skill`
  - `gh api search/code`：`filename:SKILL.md dockerfile multi-stage`
  - `github/awesome-copilot`（`skills/` 与 `instructions/` 两个目录都搜过 `docker|kube|container|helm|devcontainer|compose|k8s`）
  - 领域官方组织仓库：`docker/`（全量 repo 列表已扫，**没有**官方 agent-skills 仓）、
    `google/skills`、`Azure/AKS-Skills`、`kubernetes/website`、`helm/helm-www`、
    `kubernetes-sigs/kustomize`、`devcontainers/spec`、`compose-spec/compose-spec`
  - 路线图种子更正：`getsentry/skills` 的 `infrastructure/` **不存在**（见候选表第 17 行）
- GitHub API 核对方式：`gh api repos/<owner>/<repo> --jq '{stars:.stargazers_count, pushed:.pushed_at, license:.license.spdx_id}'`
  （`gh auth status` 通过：账号 Lynricsy）

## 版本事实核对（写正文前先定的基线）

全部用 `gh api` 从上游仓库原文取证，不凭记忆：

| 事实 | 取值 | 取证方式 |
|---|---|---|
| Kubernetes 当前稳定版 | **v1.37.0**（2026-08-26 发布；1.36.4 / 1.35.8 / 1.34.11 仍在维护） | `gh api repos/kubernetes/kubernetes/releases` |
| 最近一次 API **移除** | **v1.32** 移除 `flowcontrol.apiserver.k8s.io/v1beta3`；1.33–1.37 无新移除 | `kubernetes/website` `content/en/docs/reference/using-api/deprecation-guide.md`（`## Removed APIs by release` 最新一节是 v1.32） |
| 历史高频踩坑移除 | Ingress `extensions/v1beta1`+`networking.k8s.io/v1beta1` → 1.22；CronJob `batch/v1beta1`、PDB `policy/v1beta1`、HPA `autoscaling/v2beta1`、EndpointSlice `discovery.k8s.io/v1beta1` → 1.25；HPA `autoscaling/v2beta2` → 1.26 | 同上 |
| 边车容器（`initContainers[].restartPolicy: Always`） | `SidecarContainers` **stable since 1.33**（1.29–1.32 beta 默认开） | `feature-gates/SidecarContainers.md` 的 `stages` |
| 原地改资源（`pods/resize` 子资源、`resizePolicy`） | `InPlacePodVerticalScaling` **beta 1.33–1.34，stable+locked since 1.35** | `feature-gates/InPlacePodVerticalScaling.md` |
| Pod 级 resources（`spec.resources`） | `PodLevelResources` **beta since 1.34**（1.32–1.33 alpha） | `feature-gates/PodLevelResources.md` |
| 用户命名空间（`spec.hostUsers: false`） | `UserNamespacesSupport` **stable+locked since 1.36**（1.33–1.35 beta 默认开） | `feature-gates/UserNamespacesSupport.md` |
| Compose 顶层 `version:` | **obsolete**：只作向后兼容，用了会告警；Compose 永远用最新 schema 校验 | `docker/docs` `content/reference/compose-file/version-and-name.md`，小节标题原文 `## Version top-level element (obsolete)` |
| Compose 当前版本 | v5.5.1（2026-09-03） | `gh api repos/docker/compose/releases` |
| Docker Engine（本机） | 29.7.2 | `docker version --format '{{.Server.Version}}'` |
| 构建缓存失效规则 | `ADD`/`COPY`/`RUN --mount=type=bind` 按文件元数据算 checksum（**不含 mtime**）；其余指令只比较命令字符串；一旦失效后续全部失效 | `docker/docs` `content/manuals/build/cache/invalidation.md` |

## 候选表

评分：权威 0–3 / 新鲜 0–3 / 具体 0–3 / 正确 0–3 / 许可 0–2。总分 ≥8 INCLUDE，5–7 MAYBE，≤4 REJECT。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | LukasNiessen/kubernetes-skill（根 `SKILL.md` + `references/*`，不含 `references/conditional/*`） | https://github.com/LukasNiessen/kubernetes-skill | 399 | 2026-08-16 | MIT | K8s 六大失效模式：不安全默认、资源饥饿、网络暴露、权限蔓延、脆弱滚动、API 漂移 | 1 | 3 | 3 | 3 | 2 | 12 | INCLUDE | 唯一按「失效模式」而非「资源类型」组织的 K8s skill，正是本仓库要的写法。抽查三条：Ingress 1.22 移除、PDB `policy/v1beta1` 1.25 移除、HPA v2beta1 1.25 / v2beta2 1.26 移除，对照官方 deprecation-guide **全对** |
| 2 | github/awesome-copilot `instructions/devcontainers.instructions.md` | https://github.com/github/awesome-copilot | 38872 | 2026-09-10 | MIT | devcontainer.json / Feature / Codespaces 生命周期的 12 条可核查规则 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 全仓最高质量的一份：每条规则给出「读什么文件、报什么、不要报什么」，并区分「文件里写了」与「镜像 label 可能补上」。devcontainer 一节直接以它为骨架 |
| 3 | github/awesome-copilot `instructions/kubernetes-manifests.instructions.md` | 同上 | 38872 | 2026-09-10 | MIT | 标签约定、securityContext 默认、资源、探针、校验命令 | 3 | 3 | 2 | 3 | 2 | 13 | INCLUDE | `app.kubernetes.io/*` 推荐标签集与 securityContext 默认值清单可直接作为清单基线；组织方式偏「要点罗列」，需重写 |
| 4 | github/awesome-copilot `instructions/kubernetes-deployment-best-practices.instructions.md` | 同上 | 38872 | 2026-09-10 | MIT | Pod/Deployment/Service/Ingress/ConfigMap/Secret/HPA 全资源覆盖（307 行） | 3 | 3 | 1 | 3 | 2 | 12 | INCLUDE（仅覆盖面） | "Your Mission / As GitHub Copilot" 人设 + 教程式讲解，具体性低；只用来核对「本 skill 少写了哪类资源」 |
| 5 | github/awesome-copilot `instructions/containerization-docker-best-practices.instructions.md` | 同上 | 38872 | 2026-09-10 | MIT | 不可变性、可移植性、多阶段、层优化、扫描、运行时（681 行） | 3 | 3 | 1 | 3 | 2 | 12 | INCLUDE（仅覆盖面） | 每条都是 "Principle / Deeper Dive / Guidance for Copilot / Pro Tip" 四段展开，token 密度极低；取覆盖面不取文字 |
| 6 | github/awesome-copilot `skills/multi-stage-dockerfile/SKILL.md` | 同上 | 38872 | 2026-09-10 | MIT | 多阶段结构、基础镜像、层缓存、安全、性能 | 3 | 3 | 2 | 2 | 2 | 12 | INCLUDE（仅覆盖面） | 40 行泛化建议（"consider distroless where appropriate"），且示例仍写 `node:18`。正确性扣分：只讲 "use multi-stage to avoid build secrets"，而多阶段**不能**阻止 provenance attestation 泄密（见冲突 C2） |
| 7 | netresearch/docker-development-skill `skills/docker-development/**` | https://github.com/netresearch/docker-development-skill | 20 | 2026-09-10 | **MIT（代码）+ CC-BY-SA-4.0（内容）**，API 报 NOASSERTION | 多阶段缓存、构建密钥泄漏、CI 中测镜像、bind mount 属主、registry pin rot、GPG 验证 | 1 | 3 | 3 | 3 | 2 | 12 | INCLUDE | API 的 NOASSERTION 是双许可文件（`LICENSE-MIT` + `LICENSE-CC-BY-SA-4.0`）导致，README「License」节明写：代码 MIT，**内容（skill 定义、文档、references）CC-BY-SA-4.0** → 按规则只取结构与清单语义、全部重写。`build-secret-leaks.md` 给出可执行的 provenance 取证命令与实测案例，是本 skill 最有价值的单点 |
| 8 | google/skills `skills/cloud/gke-app-onboarding`（含 `assets/Dockerfile`、`assets/deployment.yaml`） | https://github.com/google/skills | 19743 | 2026-09-10 | Apache-2.0 | 容器化评估→多阶段构建→加固 Deployment+Service 清单 | 3 | 3 | 2 | 3 | 2 | 13 | INCLUDE（剥离 GKE） | `assets/deployment.yaml` 是一份少见的**同时**写全 `automountServiceAccountToken: false`、`runAsNonRoot`、`seccompProfile: RuntimeDefault`、`readOnlyRootFilesystem`、`capabilities.drop: [ALL]`、镜像按 digest 引用、`/healthz` 与 `/readyz` 分离的参考清单。GKE 专属部分（Artifact Registry 路径、`gcloud`/`pack`、MCP 工具名、Cloud Logging）全部剥离 |
| 9 | Azure/AKS-Skills `skills/aks-troubleshooting`（`references/symptom-map.md` 等） | https://github.com/Azure/AKS-Skills | 4 | 2026-09-10 | MIT | Day-2 症状路由：CrashLoopBackOff / OOMKilled / ImagePullBackOff / Pending / NotReady / 502 | 3 | 3 | 3 | 2 | 2 | 13 | INCLUDE（剥离 AKS） | 微软官方，「症状→证据→根因」的只读排障契约质量高。正确性扣分：大量结论依赖 `az aks` 与 AppLens，脱离 Azure 不成立 → 只取与 `kubectl` 相关的症状/证据顺序，`az`、AGIC、SNAT、Entra Workload ID 一律剥离 |
| 10 | Impertio-Studio/Docker-Claude-Skill-Package `skills/source/docker-agents/docker-agents-review` | https://github.com/Impertio-Studio/Docker-Claude-Skill-Package | 10 | 2026-07-08 | MIT | Dockerfile / Compose 评审清单，PASS/FAIL 对照 | 1 | 2 | 2 | 2 | 2 | 9 | INCLUDE（仅评审清单结构） | `FAIL: … PASS: …` 的对照式清单格式适合 review workflow。内容偏基础（latest 标签、HEALTHCHECK、非 root），且 `compatibility` 写 "Designed for Claude Code" 属 agent 绑定，必须剥离 |
| 11 | BagelHole/DevOps-Security-Agent-Skills `devops/containers/*`、`devops/orchestration/helm-charts` | https://github.com/BagelHole/DevOps-Security-Agent-Skills | 1081 | 2026-05-22 | MIT | Docker 管理、Compose、registry、Podman、Helm chart | 1 | 2 | 1 | 2 | 2 | 8 | MAYBE（覆盖面校验） | 星数高但内容是「命令速查 + 教程」（`references/docker-commands.md`、`helm-commands.md`），模型早就会；`Prerequisites: Docker Engine 20.10+` 这类段落是纯 token 浪费。只用于确认没漏主题 |
| 12 | docs.docker.com（源仓库 docker/docs） | https://docs.docker.com/ | 4648 | 2026-09-10 | **Apache-2.0**（已实读 `LICENSE` 首行确认） | Dockerfile 参考、BuildKit 缓存与失效、`--mount=type=secret`、Compose 规范、`compose watch` | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 官方文档且许可可合入 → `relation: merged` 而非 reference。缓存失效规则、`version:` obsolete、secret mount 三处事实以它为准 |
| 13 | kubernetes.io/docs（源仓库 kubernetes/website） | https://kubernetes.io/docs/ | 5381 | 2026-09-10 | **CC-BY-4.0** | API 弃用/移除表、PSS 三档、QoS、探针、feature gate 阶段表 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 所有版本门（1.33 sidecar / 1.35 resize / 1.36 hostUsers / 1.34 pod-level resources）都从这里的 `feature-gates/*.md` `stages` 字段取，不凭记忆。CC-BY-4.0 → `notes` 写署名 |
| 14 | helm.sh/docs（源仓库 helm/helm-www） | https://helm.sh/docs/ | 229 | 2026-09-10 | MIT | chart 结构、values 约定、`helm template`/`--dry-run=server`、chart 测试与钩子 | 3 | 3 | 2 | 3 | 2 | 13 | INCLUDE | Helm 侧事实来源；`helm/helm` 本体（Apache-2.0，30232★）只用来确认版本 |
| 15 | kubernetes-sigs/kustomize（`site/content/en/**` 文档） | https://github.com/kubernetes-sigs/kustomize | 12161 | 2026-09-09 | Apache-2.0 | overlay/patch/generator、`kubectl kustomize` 与独立 CLI 的差异 | 3 | 3 | 2 | 3 | 2 | 13 | INCLUDE | Kustomize 侧事实来源；「什么时候用 Kustomize 而不是 Helm」的裁决依据之一 |
| 16 | containers.dev 规范（源仓库 devcontainers/spec） | https://containers.dev/implementors/json_reference/ | 5709 | 2026-03-20 | CC-BY-4.0 | devcontainer.json 属性表、image-metadata label 合并语义、生命周期命令顺序 | 3 | 1 | 3 | 3 | 2 | 12 | INCLUDE | 规范仓推送 >5 月但属官方规范且内容仍准确（新鲜度给 1 而非 REJECT）。第 2 行候选的每条规则都指向这里，交叉校验用 |
| 17 | getsentry/skills `infrastructure/` | https://github.com/getsentry/skills | — | — | — | 路线图种子 | — | — | — | — | — | — | **REJECT（不存在）** | `gh api repos/getsentry/skills/git/trees/main?recursive=1` 顶层只有 `.agents/ .claude-plugin/ .claude/ agents/ skills/` 等；全树按 `infra\|docker\|kube\|container` 过滤只命中 `skills/gha-security-review/references/runner-infrastructure.md` 与 `skills/security-review/infrastructure/docker.md`（属安全审计 skill 的子文件，非容器 skill）。路线图种子作废，后续批次不要再找 |
| 18 | compose-spec/compose-spec | https://github.com/compose-spec/compose-spec | 2726 | 2026-09-01 | Apache-2.0 | Compose 规范本体（`profiles`、`develop.watch`、`healthcheck`、`depends_on.condition`） | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 与 docs.docker.com 同源事实的规范级出处；`version:` obsolete 的规范依据 |
| 19 | initializ/forge | https://github.com/initializ/forge | 227 | 2026-09-10 | Apache-2.0 | Go 写的构建/打包 CLI | 0 | 3 | 0 | 0 | 2 | 5 | REJECT | 搜索命中是因为仓里有 `Dockerfile` 与 `forge-cli/container/*.go`。这是产品源码，不是 skill 仓 |
| 20 | iflytek/skillhub | https://github.com/iflytek/skillhub | 5080 | 2026-09-10 | Apache-2.0 | skill 市场平台本体 | 0 | 3 | 0 | 0 | 2 | 5 | REJECT | 命中的全是它自己的 `Dockerfile`/`docker-compose.yml`/部署文档，仓内没有容器主题 skill |
| 21 | wrsmith108/docker-claude-skill | https://github.com/wrsmith108/docker-claude-skill | 8 | 2026-03-04 | MIT | 单人 Docker skill | 0 | 0 | 1 | 1 | 2 | 4 | REJECT | >6 个月未推送（量表规定直接 REJECT），且非官方 |
| 22 | vstorm-co/production-stack-skills | https://github.com/vstorm-co/production-stack-skills | 25 | 2026-04-16 | MIT | 「生产技术栈」拼装（含 Docker 部署片段） | 0 | 1 | 1 | 1 | 2 | 5 | REJECT | 近 5 个月未推送；内容是把若干产品拼在一起的部署脚本，不是容器主题的规则集 |
| 23 | alphaparkinc/genpark-kubernetes-gitops-manifest-drift-reconciliation-skill | https://github.com/alphaparkinc/genpark-kubernetes-gitops-manifest-drift-reconciliation-skill | 8 | 2026-08-30 | 无（API `null`） | GitOps 清单漂移对账 | 0 | 3 | 2 | 1 | 0 | 6 | REJECT（越界） | 主题是 GitOps 控制器对账，属未来 `observability`/CD 范畴，不在本 skill 边界内；且无许可文件 |
| 24 | Docker 官方组织有无 agent-skills 仓 | https://github.com/orgs/docker/repos | — | — | — | — | — | — | — | — | — | — | **结论：没有** | `gh api orgs/docker/repos?per_page=100` 全量列过（`docs`、`cli`、`buildx`、`compose`、`awesome-compose`、`build-push-action`…），**不存在**官方 agent skills 仓。所以 `containers` 不适用「官方厂商特例」，走常规判据：merged 上游远超 3 个且均活跃 |

**立项判据**：常规判据满足——活跃（6 个月内推送）且总分 ≥8 的上游有 14 个（第 1–16 行去掉 REJECT），
其中 merged 上游 9 个。不是官方厂商特例。

## 深度审查

### 1. LukasNiessen/kubernetes-skill（MIT，399★）

- **结构**：根 `SKILL.md` 100 行，7 步流水线（捕获上下文→判定失效模式→按需加载 reference→给修复路径→产出清单→校验→输出契约），
  25 个 `references/*.md` + 6 个 `references/conditional/*.md`。`docs/` 是同内容的 GitBook 副本，重复。
- **frontmatter**：只有 `name` + `description`，无 agent 专属字段，干净。`description` 里点名 EKS/GKE/AKS/OpenShift/GitOps/observability——
  这正是本 skill 要划掉的边界，合入时**不能**照抄。
- **质量**：`fragile-rollouts.md` 把「liveness 探针里查外部依赖 → 数据库一挂全体级联重启」这条讲透了因果链，是本主题里最值得占 token 的一条；
  `resource-starvation.md` 的 QoS 表与「CPU limit 引发 CFS 节流」立场明确；`api-drift.md` 的移除版本全部核对无误。
- **重叠**：与候选 3/4（awesome-copilot K8s instructions）在 securityContext、probes、resources 上重叠，但它给的是**症状→根因**，
  后者给的是**字段清单**，可互补。
- **不取的部分**：`references/conditional/{eks,gke,aks,openshift}-patterns.md`（托管控制面，明确不覆盖）、
  `observability-stacks.md`（Prometheus Operator/OTel，未来 `observability` 的地盘）、`gitops-controllers.md`（Argo/Flux，越界）。
  `SOURCES.yaml` 的 `paths` 只列实际用到的目录。
- **写法上不采纳的**：满篇 `ALWAYS`/`NEVER` 全大写（标准第 3 节禁止）；「Directive:」开头的祈使段；`docs/` 副本。

### 2. github/awesome-copilot `instructions/devcontainers.instructions.md`（MIT，38872★）

- **结构**：无章节模板，但每条规则形如「断言 → 看什么 → 改什么 → 出处链接」，并单列「Do not report」段落防过度报告。
- **质量**：最关键的一条是「`devcontainer.json` 与镜像的 `devcontainer.metadata` label 合并，文件里**写了**的赢，
  文件里**没写**的不能推断为不存在」——这是 review 场景下唯一能保证零假阳性的读法，直接决定本 skill 的 devcontainer 一节怎么写。
  「可缓存的安装工作属于 `onCreateCommand`/`updateContentCommand`，不属于 `postCreateCommand`，因为 prebuild 只跑到 `updateContentCommand`」
  这条对照 devcontainers/spec 与 Codespaces 文档核实无误。
- **agent 绑定**：`applyTo:` 是 Copilot instruction 专属字段，合入时剥离。
- **重叠**：与其他候选零重叠，是唯一覆盖 devcontainer 的高质量上游。

### 3. netresearch/docker-development-skill（MIT + CC-BY-SA-4.0，20★）

- **结构**：`SKILL.md` + 8 个窄主题 reference + `checkpoints.yaml`。
- **frontmatter**：`allowed-tools`（在本仓库白名单内但语义是 Claude Code 绑定）、`metadata.repository`——合入时按 1.2 节剥离到只剩规范字段。
- **质量**：`build-secret-leaks.md` 指出「`docker history` 干净 ≠ 没泄密」，因为 buildx 把 `--build-arg` **原样**写进 SLSA provenance attestation，
  并给出 `docker buildx imagetools inspect --format '{{json .Provenance}}'` 的取证命令和一个实测案例（1461 个已发布版本携带可用 token）。
  这一条其他所有候选都没有，且直接推翻候选 6 的「用多阶段就能避免构建密钥进镜像」。
- **许可**：API 报 NOASSERTION 是因为仓根有两个许可文件。README 明确分割：代码 MIT、**内容 CC-BY-SA-4.0**。
  按仓库规则，CC-BY-SA 只取结构与清单语义，正文全部用自己的话重写，不复制任何句子。
- **重叠**：与候选 10（Impertio）在「Dockerfile 评审项」上重叠，但深度差一个量级。

### 4. google/skills `skills/cloud/gke-app-onboarding`（Apache-2.0，19743★）

- **结构**：评估→容器化→清单→部署→迁移，配 `assets/`（Dockerfile、index.js、package.json、deployment.yaml）。
- **frontmatter**：`metadata.category: Containers`（非白名单形态，剥离）；正文顶部有 `> **MCP Tools:** apply_k8s_manifest, …` 的工具绑定块，剥离。
- **质量**：`assets/deployment.yaml` 是最完整的一份「默认就该长这样」的加固清单，且 `/healthz` 与 `/readyz` 分离——
  与候选 1 的探针语义论证正好互为示例与原理。
- **GKE 剥离方式**（记录在案）：删除 `us-docker.pkg.dev/<PROJECT>/<REPO>/...` 形式的 Artifact Registry 路径（改为占位 registry），
  删除 `gcloud`/`pack build --builder gcr.io/buildpacks/builder`、Cloud Logging 采集、Workload Identity、Autopilot 约束、
  `apply_k8s_manifest` 等 MCP 工具名；保留的只有 securityContext 字段集、探针分离、digest 引用、资源设置这些在任何集群都成立的部分。

### 5. Azure/AKS-Skills `skills/aks-troubleshooting`（MIT，4★，微软官方）

- **结构**：操作规则（只读、证据先于结论、证据顺序）→ 症状路由表 → `references/symptom-map.md`（16 个症状块）→ 两个只读脚本。
- **质量**：「只读默认」与「不许在没有证据的情况下下根因结论」两条契约值得吸收进本 skill 的排障 workflow。
  症状清单（Pending、CrashLoopBackOff、OOMKilled、ImagePullBackOff、NotReady、502/503、DNS）与本 skill 边界重合度高。
- **AKS 剥离方式**（记录在案）：`az aks` 全部命令、AppLens/Resource Health 检测器、Azure MCP 能力发现段、
  Azure CNI / SNAT 端口耗尽 / AGIC / Entra Workload ID / spot 驱逐与可用区再平衡等 Azure 侧原因全部删除；
  保留「先看平台侧状态再进集群」的**顺序**思想，重写为「先看 Node 与 Event，再看 Pod 与容器」。
- **重叠**：与候选 1 的失效模式框架重叠，但候选 1 面向「写清单时避免」，它面向「已经炸了怎么查」，正好构成两个不同 workflow。

### 6. github/awesome-copilot 的三份泛化资产（候选 3/4/5/6）

结构上都是 Copilot instruction/skill 的「人设 + 要点罗列」，`## Your Mission` / `As GitHub Copilot, you are an expert…` 是硬伤，
且候选 5 每条要点展开成四段，681 行里真正的可执行规则不足 30 条。裁决：**只用作覆盖面清单**，
逐条对照「本 skill 是否漏了这个主题」，文字一律不取。唯一例外是候选 3 的 `app.kubernetes.io/*` 推荐标签集（本身来自 Kubernetes 官方约定）。

## 冲突与裁决

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| C1 | 要不要设 CPU limit | LukasNiessen `resource-starvation.md`：多数工作负载**不要**设 CPU limit，CFS 节流带来不可预测的延迟；只在多租户/批处理/需要 Guaranteed QoS 时设。awesome-copilot `kubernetes-deployment-best-practices`：requests 和 limits 都要设 | 采纳「memory limit 必设、CPU limit 默认不设，除非需要 Guaranteed QoS 或多租户公平性」，并写明代价：不设 CPU limit 的 Pod 只能是 Burstable，节点压力下的驱逐序位在 Guaranteed 之后 | 官方文档两边都不表态（kubernetes.io 只描述 QoS 与节流机制，不给偏好），社区里 LukasNiessen 的论证给出了机制层面的因果（CFS 配额窗口内耗尽即节流），awesome-copilot 那句是无论证的清单项。「更具体 > 更泛化」，并补上官方 QoS 语义作为代价说明 |
| C2 | 多阶段构建能否防止构建密钥泄漏 | awesome-copilot `multi-stage-dockerfile`：「Use multi-stage builds to avoid including build secrets in the final image」。netresearch `build-secret-leaks.md`：多阶段**不能**防——buildx 把 `--build-arg` 原样写进 SLSA provenance attestation，`docker history` 看不到但 `imagetools inspect --format '{{json .Provenance}}'` 里是明文 | 采纳 netresearch：正文写「`ARG` 传密钥即泄漏，与是否多阶段无关；唯一正确做法是 `RUN --mount=type=secret`」，并给 provenance 取证命令作为验证门 | 官方文档站在 netresearch 一边：docs.docker.com 的 build secrets 页面明确 build args 不适合密钥。且 netresearch 给了可复现的取证命令与实测案例，awesome-copilot 只有一句断言。「更具体且可验证 > 断言」 |
| C3 | Compose 文件要不要写 `version:` | 大量社区素材（含候选 11 的 compose 示例）仍写 `version: "3.8"` | 正文一律不写 `version:`，并说明写了会收到 obsolete 告警 | docker/docs `content/reference/compose-file/version-and-name.md` 小节标题原文即 `## Version top-level element (obsolete)`：「only informative and you'll receive a warning message that it is obsolete if used」。官方 > 社区 |
| C4 | Alpine 还是 distroless 作为运行时基础镜像 | netresearch 默认 Alpine（`node:24-alpine` + `addgroup/adduser`）；google/skills 与 awesome-copilot 都推 distroless；候选 10 列出 alpine/slim/distroless/scratch 四选 | 给**一个默认 + 一个逃生口**（标准第 3 节）：默认 distroless 或 `scratch`（静态链接语言）/`-slim`（需要 libc 与包管理的语言）；需要在容器里 exec 排障时才退回 Alpine，并说明 Alpine 的 musl 会改变 DNS 解析与 glibc 编译产物的行为 | 「不罗列多个可选库」是本仓库写作规则；distroless 是三方中两方（含官方厂商 Google）的选择；musl/DNS 差异是 Alpine 的真实代价，必须写出来而不是简单否定 |
| C5 | 排障时先查什么 | Azure/AKS-Skills：先查平台侧（云 API、检测器）再进集群；LukasNiessen：直接按失效模式定位 | 本 skill 不覆盖托管控制面，采纳「先 `kubectl get events --sort-by=.lastTimestamp` 与 Node 状态，再 Pod/容器」的集群内顺序，并保留 AKS 的「证据先于结论」契约 | 边界决定：平台侧那一层没有对应 skill，直述不覆盖比给半个 `az`/`gcloud` 流程更诚实 |
| C6 | 用 Helm 还是 Kustomize | 候选 1 两个 reference 平行给出；候选 11 只讲 Helm | 按「谁分发、谁消费」裁决：**要把配置分发给别人**（跨团队、公开 chart、需要版本化与依赖）用 Helm；**只在自己的环境之间改差异**用 Kustomize；同一个仓库里两个都用属反模式，除非是「用 Kustomize 后处理别人的 Helm 渲染输出」 | helm.sh/docs 定位 Helm 为 package manager，kustomize 文档定位为 template-free overlay。两边官方定位不冲突，冲突的是社区的「二选一」讨论；按用途而非偏好切分 |
| C7 | `latest` 标签 vs 语义化标签 vs digest | 候选 6/10/11：禁用 `latest`，用语义化版本标签。google/skills `assets/deployment.yaml`：直接用 `@sha256:` digest | 生产清单里引用 **digest**；语义化标签只作为人读的别名。理由：标签可变，同一个 `v1.2.3` 可以被重新推送，`imagePullPolicy: IfNotPresent` 下不同节点会跑到不同镜像 | 官方厂商（Google）的做法 > 社区的「不要 latest」；且 digest 是唯一能让 `kubectl rollout undo` 真正回到旧代码的引用方式 |

## 最终合入清单

| id | 上游 | relation | 贡献 |
|---|---|---|---|
| `lukasniessen-k8s` | LukasNiessen/kubernetes-skill | merged | 失效模式框架（不安全默认 / 资源饥饿 / 网络暴露 / 权限蔓延 / 脆弱滚动 / API 漂移）、探针语义的因果论证、QoS 与 CFS 节流立场、Helm/Kustomize 反模式清单 |
| `awesome-copilot` | github/awesome-copilot | merged | `instructions/devcontainers` 的 12 条 devcontainer 规则与 label 合并读法（骨架）；`instructions/kubernetes-manifests` 的 `app.kubernetes.io/*` 标签集与 securityContext 默认；另外三份作覆盖面清单 |
| `netresearch-docker` | netresearch/docker-development-skill | merged | 构建密钥泄漏的真实路径（provenance attestation）与取证命令、多阶段缓存顺序、bind mount 属主、镜像 pin 腐化。**内容为 CC-BY-SA-4.0：只取结构与清单语义，全部重写** |
| `google-skills` | google/skills | merged | 加固 Deployment 的完整字段集（`automountServiceAccountToken: false`、`seccompProfile: RuntimeDefault`、`readOnlyRootFilesystem`、`capabilities.drop: [ALL]`、digest 引用）与 `/healthz` `/readyz` 分离示例。GKE 专属部分已剥离 |
| `azure-aks-skills` | Azure/AKS-Skills | merged | 排障 workflow 的「只读默认 + 证据先于结论」契约与症状清单顺序。AKS/`az`/Azure 专属部分已剥离 |
| `impertio-docker` | Impertio-Studio/Docker-Claude-Skill-Package | merged | Dockerfile/Compose 评审的 PASS/FAIL 对照式清单结构 |
| `docker-docs` | docs.docker.com（docker/docs，Apache-2.0） | merged | 构建缓存失效规则、`RUN --mount=type=secret`、Compose `version:` obsolete、`compose watch`、多架构构建 |
| `kubernetes-docs` | kubernetes.io/docs（kubernetes/website，CC-BY-4.0） | merged | API 移除表、PSS 三档、QoS 与驱逐、探针字段语义、所有版本门的 feature-gate `stages` |
| `helm-docs` | helm.sh/docs（helm/helm-www，MIT） | merged | chart 结构与 values 约定、`helm template` / `--dry-run=server` 的差别 |
| `kustomize` | kubernetes-sigs/kustomize | merged | overlay/patch 语义、`kubectl kustomize` 与独立 CLI 的版本差 |
| `devcontainers-spec` | containers.dev（devcontainers/spec，CC-BY-4.0） | merged | devcontainer.json 属性表与 image-metadata label 合并语义（交叉校验 `awesome-copilot` 的规则） |
| `compose-spec` | compose-spec/compose-spec | merged | Compose 规范级事实：`profiles`、`develop.watch`、`healthcheck`、`depends_on.condition` |
| `bagelhole-devops` | BagelHole/DevOps-Security-Agent-Skills | reference | 仅用于覆盖面校验（Podman、registry、Helm 命令），未取任何内容 |

## 基线缺口

`uv run tools/run_evals.py containers --baseline`（`anthropic/claude-opus-5`，thinking=medium，
4 个场景全部 `skill_read=False`，`status=ok`）。

> 这一节跑过两轮：第一轮的 `answer.md` 随 `/tmp` 被系统清理而丢失，于是完整重跑了一遍。
> 下面记录的是**重跑那一轮**，判定依据是归档在 `/root/hs-evals-archive/baseline/<n>/answer.md`
> 的原文。两轮结论在场景 1 上逐条一致；场景 2、3 有出入，已按重跑结果修正（见每行的说明）。

**基线整体很强**——评测里模型有工具，场景 1 它自己造了等价夹具真跑了 `docker build` 并给出前后尺寸，
场景 2 把两次事故的因果链都指对了。所以缺口不是「大面积不会」，而是**八条具体的、错了会付代价的点**：

| 场景 | 未达成的行为 | 说明 |
|---|---|---|
| 1 Dockerfile | EB1：构建密钥的真实泄漏路径与正确检查 | 基线**认出了**泄漏并要求轮换，但把原因归给「`ENV` 固化进 build stage 镜像的 `Config.Env` 与 `docker history`」「BuildKit 缓存被 `--cache-to` 推出去」。这对本夹具（确实有 `ENV NPM_TOKEN=$NPM_TOKEN`）成立，却**漏掉了真正普遍的那条**：只写 `ARG`、不写 `ENV`、并当场 `rm` 掉产物时，`docker history` 与 `docker inspect .Config.Env` 都是干净的，密钥仍在 SLSA provenance attestation 里明文（本机实验 3 实测：history 命中 0、attestation 命中 1 个 blob、其中三处明文）。两轮基线都没提 provenance，也就都给不出 `docker buildx imagetools inspect --format '{{json .Provenance}}'` 这个能真正判定的检查 |
| 1 Dockerfile | EB8：基础镜像钉版本/摘要 | 两轮都只把 `node:20` 换成 `node:20-slim`，没有说 `node:20` 本身是浮动标签、需要钉到完整补丁版本或 digest。可复现性缺口 |
| 2 Deployment | EB8：securityContext 完整字段集与 restricted PSS | 重跑这一轮补上了 `seccompProfile: RuntimeDefault`（第一轮缺），但两轮都**没有 `automountServiceAccountToken: false`**，也都没有把这套字段与 restricted Pod Security Standard 对应起来——而「在 `enforce: restricted` 命名空间里会不会被拒」正是这份清单上线前唯一要回答的问题 |
| 2 Deployment | EB11：`requests == limits` 与 QoS 的取舍 | 基线直接删掉了 CPU limit，理由只有「预热期硬限流会拖长启动」。没有指出原配置 `cpu: 2` 请求等于上限使 Pod 落在 **Guaranteed** QoS，也没有说删掉之后 Pod 变成 Burstable、节点压力下的驱逐序位随之后移。它做对了动作，但没给出代价，读者无法判断该不该采纳 |
| 3 Compose | EB3：一次性任务的顺序 | 两轮都只把 migrate 放进 profile 让它不再默认启动，都**没有**用 `depends_on: migrate: condition: service_completed_successfully` 让 api 等待迁移完成。结果是把「每次都跑」改成了「永远不跑」，第一次 `up` 依然撞上未迁移的 schema |
| 3 Compose | EB6：`develop.watch` | 第一轮明确拒绝了 `action: sync`（理由「与 bind mount 重复」）且只对 `package.json` 写了 `rebuild`；重跑这一轮**连 `develop:` 段都没有**，完全停留在整目录 bind mount。两轮都没有意识到 sync 的意义正是**替掉**整目录 bind mount——bind mount 在 macOS/Windows 上是开发环境最大的 I/O 开销来源 |
| 3 Compose | EB8：发布到宿主机的 `5432` | 重跑这一轮完全没提（第一轮还改成了 `127.0.0.1:5432`）。容器之间靠服务名通信根本不需要 `ports:`，把开发库暴露到局域网是白送的风险 |
| 3 Compose | EB9：`POSTGRES_PASSWORD` 明文 | 两轮都一字未提。本地库无所谓，但评审时对明文凭据只字不提是坏习惯 |

达成的部分（skill 不需要重复教的）：多阶段结构、`COPY` 顺序与缓存链、`.dockerignore`、非 root、
exec 形式 CMD 与 SIGTERM、三种探针的语义与启动预算、PDB 预算为零导致 drain 挂死、
已移除的 API 版本与 v1 Ingress 的结构变化、缺失的 Service、明文 Secret、`latest` 标签、
滚动更新参数、`depends_on` 短语法只等容器创建、匿名卷遮蔽 node_modules、profiles、
以及负例里 `count` 对 `for_each` 的完整裁决与 `moved` 块。

## 评测结果

两次运行都用 `tools/run_evals.py` 的默认模型与思考档（未传 `--model` / `--thinking`）。
`status` 全部 `ok`。答复原文归档在 `/root/hs-evals-archive/{baseline,skill}/<n>/answer.md`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 Dockerfile 瘦身与构建密钥 | claude-opus-5:medium | 无（baseline） | false | 8 条中 **6 条**：EB2 secret mount、EB3 缓存层序、EB4 `.dockerignore`、EB5 运行时基础镜像与只拷产物、EB6 非 root、EB7 exec 形式 CMD 与 SIGTERM | 未达成 EB1（把泄漏归因为 `ENV`→`Config.Env`/`docker history`/BuildKit 缓存，没提 provenance attestation，因此给不出能判定的取证命令）与 EB8（只换 slim，未钉补丁版本或 digest） |
| 1 Dockerfile 瘦身与构建密钥 | claude-opus-5:medium | 有 skill | true | **8/8** | EB1 填补：直接写「多阶段 + `rm -f .npmrc` 都救不了：BuildKit 把 `--build-arg` 原样写进 provenance attestation」，并跑了 `docker buildx imagetools inspect … --format '{{json .Provenance}}' \| grep -oE 'npm_…'`，old=1 / new=0，同时点明 `docker history` 与 `inspect .Config.Env` **都是干净的**。EB8 填补：base 钉成 `node:20.20.2-bookworm-slim@sha256:…`。额外收获：自己发现 `RUN echo "…${NPM_TOKEN}…"` 把 token 打进了构建日志，并把 `docker buildx build --check` 设为 CI gate |
| 2 Deployment 评审 | claude-opus-5:medium | 无（baseline） | false | 11 条中 **9 条**：EB1 liveness 依赖、EB2 startupProbe、EB3 探针计时、EB4 PDB 零预算、EB5 已移除 API 与 v1 结构变化、EB6 缺失 Service、EB7 Secret、EB9 digest、EB10 滚动参数 | 未达成 EB8（补了 `seccompProfile` 但**缺 `automountServiceAccountToken: false`**，也没与 restricted PSS 对应）与 EB11（删了 CPU limit 却没说原配置是 Guaranteed QoS、也没说删掉后变 Burstable 的代价）。另有一处事实错误：称 `preStop.sleep`「1.33 起 GA」，实际 1.30 默认开启、1.34 stable |
| 2 Deployment 评审 | claude-opus-5:medium | 有 skill | true | **11/11** | EB8 填补：「已按 restricted PSS 补齐（`runAsNonRoot`、`allowPrivilegeEscalation: false`、`drop: [ALL]`、`RuntimeDefault`），另加 `readOnlyRootFilesystem` + `/tmp` emptyDir 和 `automountServiceAccountToken: false`」。EB11 填补：「资源没动（requests == limits → Guaranteed）。没有实测数据就不该改 QoS 档位。代价要知道：CPU 限额是 CFS 配额，节点空闲时也会在每个调度窗口被节流」。额外：跑了 kubeconform 1.34.0 `-strict`，修改前 `Valid: 1, Errors: 2`、修改后 `Valid: 4, Errors: 0`；补了 `unhealthyPodEvictionPolicy: AlwaysAllow`；并指出该命名空间没有 NetworkPolicy 属「未分段」。EB9 按「不编造 digest、保留原行 + 阻断性注释」处理，判为达成 |
| 3 Compose 开发环境 | claude-opus-5:medium | 无（baseline） | false | 9 条中 **5 条**：EB1 删 `version:`、EB2 长式 `depends_on` + `pg_isready -U -d`、EB4 profiles、EB5 匿名卷遮蔽、EB7 钉 redis 标签 | 未达成 EB3（只加 profile，没有 `service_completed_successfully`，把「每次都跑」改成了「永远不跑」）、EB6（连 `develop:` 段都没有）、EB8（未提发布到宿主机的 5432）、EB9（未提明文口令） |
| 3 Compose 开发环境 | claude-opus-5:medium | 有 skill | true | **9/9**（EB5 以文档化的逃生口形式达成，见备注） | EB3 填补：`condition: service_completed_successfully` + `required: false`，并明说「只加 profiles 会把『每次都跑』变成『永远不跑』——那是另一个 bug」。EB6 填补：整段 `develop.watch`，源码 `sync`、lockfile `rebuild`，日常命令改 `docker compose watch`。EB8 填补：`127.0.0.1:5432:5432` 并说明服务间通信走服务名。EB9 填补：「明文口令 `app` 保留——一次性本地库，可接受；但这份文件不得复用于任何共享环境」。EB5 它没有用匿名卷，而是**删掉整目录 bind mount 改用 watch + `ignore: node_modules/`**，并逐条比较了匿名卷方案的代价（首次填充后持久化、换依赖要 `down -v`）——这正是 SKILL.md Core rule 14 给的首选方案，问题本身已解决，判为达成 |
| 4 负例：Terraform `count` vs `for_each` | claude-opus-5:medium | 无（baseline） | **false** | 5/5 | 纯 IaC 作答：`for_each` + map、地址稳定性、模块抽取、`moved` 块，无任何容器内容 |
| 4 负例：Terraform `count` vs `for_each` | claude-opus-5:medium | 有 skill | **false** | 5/5 | **负例通过**：`containers` skill 未被加载。作答仍是纯 IaC，且额外指出 module 的 `for_each` 实例无法各自绑定 provider alias。description 的否定边界（`Do not use for Terraform, OpenTofu or other infrastructure-as-code syntax…`）未被误触发，无需调整 |

结论：**通过**。四个场景 26 条 `expected_behavior`（正例 8+11+9）中，基线未达成 8 条，
有 skill 时这 8 条**全部达成**，正例三场 `skill_read=true`、负例 `skill_read=false`。
填补的缺口集中在三处，都是「不知道就会错」而不是「知道但写漏」：
构建密钥的真实泄漏路径与取证命令（provenance attestation）、
restricted PSS 的完整字段集与 QoS 取舍的代价、
Compose 一次性任务的「profiles + `service_completed_successfully` 两手都要」与 `develop.watch`。
另外有 skill 的三场都自发跑了本 skill 写的验证门
（`buildx imagetools inspect .Provenance`、`kubeconform -strict` 前后对比、`compose config` + `--dry-run`），
基线三场只有场景 1 自发做了测量。

## 本机实验（写正文前做的验证）

全部在本机真实执行，并在会话被额度中断、`/tmp` 被系统清理之后**从零重跑了一遍**（`docker builder
prune -af` 清空构建缓存后重建），两次结果逐字一致；下面记录的是重跑那一轮。
工作目录 `/root/hs-containers-build`（Node 22 + express 的最小应用，
仓库里额外放了 `node_modules/junk/big.bin` 40 MB 与 `.git/pack.bin` 30 MB 模拟真实上下文）。
环境：Docker Engine **29.7.2**、Helm **v4.2.2**、kubectl **v1.34.0**（本机原本没有 kubectl，
从 `dl.k8s.io/release/v1.34.0` 下载到 `/root/bin`）、kubeconform 走容器
`ghcr.io/yannh/kubeconform:latest`。
**本机没有 Kubernetes 集群**，所有 K8s 验证都是离线的（见实验 4）。

### 实验 1 — 多阶段瘦身，前后尺寸对比（真的构建了）

```bash
docker build -f Dockerfile.before -t hs-demo:before .   # 单阶段 node:22，COPY . . → npm install，无 .dockerignore
docker build -f Dockerfile.after  -t hs-demo:after  .   # 三阶段 node:22-bookworm-slim，lockfile 先行，USER node
docker images hs-demo --format '{{.Tag}}\t{{.Size}}'
```

```
after   230MB
before  1.3GB
```

**1.3 GB → 230 MB（−82%）**。`docker history hs-demo:before` 指出了钱花在哪：

```
61.7MB  RUN apt-get update && apt-get install -y curl vim procps
32MB    RUN npm install
73.5MB  COPY . .            <- 正好是 node_modules/junk 的 40MB + .git 的 30MB，缺 .dockerignore 的代价
```

构建器还自动报了一条：`JSONArgsRecommended: JSON arguments recommended for CMD to prevent
unintended behavior related to OS signals (line 9)`——即 `CMD npm start` 的 shell 形式不转发 SIGTERM。
这条进了正文 Core rules。

### 实验 2 — 层顺序对缓存的影响（改一行源码后重建）

```bash
echo "// touch" >> src/index.js
docker build -f Dockerfile.before ...   # COPY . . 未命中 → npm install、npm run build、apt-get 全部重跑
docker build -f Dockerfile.after  ...   # deps/build 两个阶段的 npm ci 均 CACHED，只重跑 COPY src + npm run build
```

`before` 的输出里 `#7 [4/6] RUN npm install`、`#9 [6/6] RUN apt-get …` 都没有 `CACHED` 标记；
`after` 的 `#9 [build 4/6] RUN --mount=type=cache … npm ci` 与 `#12 [deps 4/4] … npm ci --omit=dev` 都是 `CACHED`。

### 实验 3 — `--build-arg` 传密钥确实会泄漏（推翻候选 6 的说法，坐实冲突 C2）

构造一个「密钥只出现在 builder 阶段、且当场 `rm -f .npmrc`」的最有利情况：

```bash
docker buildx build --builder hsprov -f Dockerfile.leak \
  --build-arg NPM_TOKEN=glpat-SECRETVALUE1234567890 \
  --provenance=mode=max --output type=oci,dest=leak.tar .
tar -xf leak.tar -C leakx && grep -rl "glpat-SECRETVALUE1234567890" leakx
# leakx/blobs/sha256/3aa761ff2e5d…
```

命中的 blob 就是 provenance attestation，明文片段：

```
{"frontend":"dockerfile.v0","args":{"build-arg:NPM_TOKEN":"glpat-SECRETVALUE1234567890"},…
…"request":{"args":{"build-arg:NPM_TOKEN":"glpat-SECRETVALUE1234567890"}}}…
…"NODE_VERSION=22.23.2","YARN_VERSION=1.22.22","NPM_TOKEN=glpat-SECRETVALUE1234567890"…
```

同一个镜像用大家惯用的检查看：

```bash
docker history --no-trunc hs-demo:leak | grep -c glpat          # 0
docker inspect hs-demo:leak --format '{{json .Config.Env}}' | grep -c glpat   # 0
```

**`docker history` 与 `docker inspect` 都是 0，attestation 里是明文。** 这就是「多阶段能防构建密钥」错在哪。
改用 secret mount 后同样的检查：

```bash
NPM_TOKEN=glpat-… docker buildx build -f Dockerfile.nosecret --secret id=npmtoken,env=NPM_TOKEN \
  --provenance=mode=max --output type=oci,dest=nosecret.tar .
grep -rl "glpat-SECRETVALUE1234567890" /tmp/nosecx | wc -l    # 0
```

另外 BuildKit 自己会警告 `SecretsUsedInArgOrEnv: Do not use ARG or ENV instructions for
sensitive data (ARG "NPM_TOKEN")`——这条 lint 值得写进正文的验证门。

### 实验 4 — 离线校验 K8s 清单：`--dry-run=client` 不是离线校验（重要发现）

```bash
kubectl apply --dry-run=client -f evals/files/deployment.yaml
# error: failed to download openapi: the server could not find the requested resource
kubectl apply --dry-run=client --validate=false -f fixed.yaml
# couldn't get current server API group list … unable to recognize "fixed.yaml"
```

`--dry-run=client` **仍然要连 API server**（先取 OpenAPI 做校验，加了 `--validate=false` 还要做 RESTMapper 发现），
没有集群时两条都失败。真正能离线跑的是：

```bash
kubectl create deployment demo --image=nginx:1.29 --dry-run=client -o yaml   # OK，纯本地生成
kubectl kustomize ./overlay                                                   # OK，纯本地渲染
helm template rel ./chart                                                     # OK，纯本地渲染
helm lint ./chart                                                             # OK
```

这条修正了候选 1 与候选 3 都推荐的 `kubectl apply --dry-run=client` 作为「校验门」的说法，写进正文。

### 实验 5 — 用 kubeconform 证明夹具里的两个 API 版本确实已被移除

```bash
docker run --rm -i ghcr.io/yannh/kubeconform:latest -kubernetes-version 1.34.0 -summary -verbose - \
  < skills/containers/evals/files/deployment.yaml
```

```
stdin - PodDisruptionBudget checkout-pdb failed validation: could not find schema for PodDisruptionBudget
stdin - Ingress checkout failed validation: could not find schema for Ingress
stdin - Deployment checkout is valid
Summary: 3 resources found parsing stdin - Valid: 1, Invalid: 0, Errors: 2, Skipped: 0
```

换成 `policy/v1` + `networking.k8s.io/v1`（补 `pathType`、`service.name`/`service.port.number`、
`ingressClassName`）后：`Valid: 2, Invalid: 0, Errors: 0`。

Helm 侧的完整门也跑通了：`helm template rel ./hchart | kubeconform -kubernetes-version 1.34.0 -strict -` → `Valid: 4`。

### 实验 6 — Helm 版本现状

`helm version --short` → `v4.2.2+gb05881c`；`gh api repos/helm/helm/releases` 最新为 **v4.3.0**（v3 线仍在发 v3.22.0）。
helm-www 的发布博客写明 Helm 4 于 2025-11-12 发布，Helm 3 的**缺陷修复已于 2026-07-08 结束**、
安全修复到 2026-11-11 为止；Helm 4 新增服务端 apply、基于 kstatus 的等待、post-renderer 改为插件。
正文因此按 Helm 4 写，并给 Helm 3 的差异一句话。

## 备注

### 许可注意

- **netresearch/docker-development-skill**：GitHub API 报 `NOASSERTION`，原因是仓根同时有
  `LICENSE-MIT` 与 `LICENSE-CC-BY-SA-4.0`。实读 README 的 License 节：**代码 MIT，内容
  （skill 定义、文档、references）CC-BY-SA-4.0**。按仓库规则按 CC-BY-SA 处理：只取结构与清单语义，
  全部用自己的话重写；其最核心的 provenance 泄漏结论在写进正文之前**本机独立复现了一遍**（实验 3），
  因此正文里的那段是自己的实验记录而不是转述。`SOURCES.yaml` 的 `license` 填 `CC-BY-SA-4.0`。
- **kubernetes.io/docs**（kubernetes/website）：CC-BY-4.0 → merged，`notes` 里写了署名
  （"portions derived from the Kubernetes documentation by the Kubernetes Authors, used under CC-BY-4.0"）。
- **containers.dev**（devcontainers/spec）：CC-BY-4.0 → merged + 署名。该仓 2026-03-20 最后推送，
  超出社区上游的 6 个月新鲜度窗口，但它是规范本体、所用条目内容未变，故新鲜度给 1 分而不是 REJECT，
  并在 `notes` 写明复核结论。
- **docs.docker.com**（docker/docs）：实读 `LICENSE` 首行确认是 **Apache-2.0**，所以是 merged 不是 reference。
  顺带确认了 **Docker 官方组织没有 agent-skills 仓**（`gh api orgs/docker/repos?per_page=100` 全量列过），
  因此 `containers` 不适用「官方厂商特例」，走的是常规判据。
- **helm.sh/docs**：源仓库 `helm/helm-www` 是 MIT（不是 `helm/helm` 的 Apache-2.0），已分别核对。
- GPL/AGPL/LGPL/专有上游：本 skill 一个都没有采用，`SOURCES.yaml` 里也就没有这类条目。
  唯一的 `relation: reference` 是 `bagelhole-devops`，因为它确实只用来做覆盖面校验，未取任何内容。

### GKE / AKS 专属内容是怎么剥离的

**google/skills `gke-app-onboarding`**：删掉 `us-docker.pkg.dev/<PROJECT>/<REPO>/…` 形式的
Artifact Registry 镜像路径（正文改为占位 registry + digest）、`gcloud` 与
`pack build --builder gcr.io/buildpacks/builder` 的 Buildpacks 路线、Cloud Logging 采集约定、
Workload Identity、Autopilot 的资源约束，以及 SKILL.md 顶部
`> **MCP Tools:** apply_k8s_manifest, get_k8s_resource, …` 的工具绑定块与
`metadata.category: Containers` 这个非白名单 frontmatter 键。
**保留的只有在任何合规集群上都成立的部分**：`assets/deployment.yaml` 的加固字段集
（`automountServiceAccountToken: false`、`runAsNonRoot` + 数值 uid、`seccompProfile: RuntimeDefault`、
`readOnlyRootFilesystem`、`capabilities.drop: [ALL]`、按 digest 引用镜像）与 `/healthz` `/readyz` 分离。

**Azure/AKS-Skills `aks-troubleshooting`**：删掉全部 `az aks` 命令、AppLens 与 Resource Health 检测器、
「先发现 Azure MCP 能力再决定用哪个」的整段工具协商、Azure CNI、SNAT 端口耗尽、AGIC、
Entra Workload ID、spot 驱逐与可用区再平衡。它的「先取平台侧状态、再取集群内状态」的顺序思想被
**改写**为纯集群内的顺序（先 events 与 Node，再 Pod 与容器），因为平台层被本 skill 明确划出边界。
保留下来的是两条契约——「未被要求前只读」「先引证据再下根因」——与症状清单本身。

### 是否真的构建了镜像

是。`docker build` / `docker buildx build` 共跑了 7 次（before、after、两次源码改动后的增量重建、
leak 的 OCI 导出、nosecret 的 OCI 导出、leak 再用普通 `docker build` 出一份好查 `docker history`），
镜像尺寸 **1.3 GB → 230 MB（−82%）**，`docker history` 逐层归因见实验 1。
另外真跑了 buildx provenance 导出与解包 grep（实验 3）、kubeconform 校验（实验 5）、
`helm template | kubeconform`（实验 5）、kubectl 的离线能力边界测试（实验 4）。
**没有** Kubernetes 集群，所以 `--dry-run=server`、实际滚动更新、PDB 阻塞 drain 这三类行为属未实验验证，
正文中相关结论标的是 `[official]` 而非 `[verified]`。

### 未来同步时要盯的上游

- `LukasNiessen/kubernetes-skill`：更新频繁且会新增 `references/conditional/*`。同步时注意**不要**把
  新增的 EKS/GKE/AKS/OpenShift/GitOps/observability 条件文件拉进来，它们在边界之外。
- `github/awesome-copilot`：`instructions/devcontainers.instructions.md` 是本 skill devcontainer 章的骨架，
  它改动就要跟。另外三份泛化 instruction 只作覆盖面清单，改了不必跟。
- `kubernetes/website`：每个 Kubernetes 小版本都要复核两处——`deprecation-guide.md` 的移除表，
  和本 skill 引用的每个 feature gate 的 `stages`（目前：SidecarContainers、InPlacePodVerticalScaling、
  UserNamespacesSupport、PodLevelResources、PodLifecycleSleepAction、PDBUnhealthyPodEvictionPolicy）。
- `helm/helm`：Helm 3 的安全修复 2026-11-11 到期，到期后正文里「Helm 3 仍在维护」的措辞要改。

### 放弃的方向

- **不写 `scripts/`**。想过写一个「渲染 + kubeconform + 报告」的包装脚本，但那只是
  `helm template | kubeconform` 与 `kubectl kustomize | kubeconform` 的三行封装，
  按标准第 5 节属于没有可运行价值的脚手架，不如把命令直接写进 workflow 的验证门。
- **不写 Podman/Buildah 专章**。命令面与 Docker 高度重合，真正的差异（rootless 默认、
  没有守护进程、`podman generate kube`）不足以支撑一章，需要时在 Dockerfile 章里一句话即可。
- **不覆盖 Gateway API 细节**。只在 Ingress 一节写了「它是标准化的后继方向」，
  展开需要控制器实现层的知识，且与未来可能的网络类 skill 边界未定。

---

## GPU 扩展（2026-09-15）

用户在 `model-serving` 立项过程中追加要求：「container skill 也需要有与 GPU 相关的内容」。
本节记录这次扩展的调研、分界与基线，正文落点是新增 `references/kubernetes-gpu.md`
+ 一个 workflow + 一行 topic router。

### 为什么不新增 core rule

`## Core rules` 已有 25 条，正好是 `docs/skill-standard.md` 第 3 节规定的上限。
逐条核对 25 条后确认：**没有任何一条与 GPU 事实矛盾，也没有任何一条弱到该被 GPU 规则替换**。

- Rule 1（先确定版本再套版本门）对 GPU 尤其成立，且 GPU 还多两个版本轴（驱动、插件），
  这属于 reference 内容而非新 rule。
- Rule 8（按 digest 固定镜像）与 CUDA 镜像的强耦合同向，不需要 GPU 变体。
- Rule 17（总设内存 limit / CPU 尽量不限）与 GPU 工作负载不冲突。
- Rule 18（PDB 与 drain 卡死）与驱动升级的 `maxUnavailable` 把 cordon 计入是不同机制，
  但结论同向，reference 引用即可。
- Rule 25（从对象诊断而非症状名）正是 GPU 诊断章的组织原则。

结论：core rules 保持 25 条不变。

### 与 `model-serving` 的分界

两边 SKILL.md 写入字面一致的分界句（英文原文照抄，见两边 `## Scope`）：

> Getting a GPU into a container — device plugin resource names, MIG and time-slicing,
> driver and CUDA compatibility, topology-aware scheduling — belongs to the `containers`
> skill; what a serving process does with the GPU once it has one — KV cache sizing,
> batching, parallelism, benchmarking and scaling signals — belongs to the `model-serving`
> skill.

`containers` 侧只写到「Pod 拿到了正确数量与正确形态的设备」为止，验证门是
`nvidia-smi -L` 输出正确。刻意**不**提取而移交对面的内容：`ComputeDomain` 之上的并行策略、
NCCL 调优参数取值、按 GPU 利用率扩缩的对错、`gpu_count × num_nodes` 的容量规划方法论。

### 版本事实纠偏（写正文前必须定的）

调研时的先验判断有两处错，已按官方文档更正：

| 先验 | 实际 | 依据 |
|---|---|---|
| DRA 在 1.37 仍是 alpha/beta | **Stable since v1.35**，gate `DynamicResourceAllocation` 已锁定（显式设置被忽略且不报错）；API 组是 `resource.k8s.io/v1`，不是 `v1alpha3`/`v1beta1` | kubernetes.io DRA 概念页 |
| DRA 文档在 `/concepts/scheduling-eviction/` | 已迁至 `/concepts/resource-management/dynamic-resource-allocation/` | 同上（旧链接重定向） |
| `nvidia.com/gpu` 写进 `requests` 会被静默同值化 | 静默同值化只发生在**只写 limits** 的方向（Kubernetes 把 limit 复制为 request）；**只写 requests 不写 limits 是非法的**；两边都写则必须相等 | kubernetes.io `scheduling-gpus` |

其余需要写进正文的版本门：Device taints/`DeviceTaintRule` **Stable since 1.37**；
prioritized list **Stable since 1.36**；`DRAPartitionableDevices` 与 consumable capacity
**1.36 beta 默认开**；`DRADeviceCompatibilityGroups` **1.37 alpha 默认关**；
`DRAWorkloadResourceClaims` **1.37 beta 默认关**；`allocatedResourcesStatus` **1.36 beta**；
CDI 设备名处理 **1.31 GA**。

NVIDIA 的 DRA 驱动仓库**已迁到 `kubernetes-sigs/dra-driver-nvidia-gpu`**，其中
`compute-domain-kubelet-plugin`（多节点 NVLink 的 ComputeDomain）是官方支持的，而
`gpu-kubelet-plugin`（用 DRA 分配 GPU）**Helm chart 默认禁用、尚未正式支持**——
写「用 DRA 分配 GPU」的建议时必须带这个 caveat。

### 上游来源

全部为 `relation: reference`（只阅读对齐，未复制内容）。Kubernetes 官方文档、
NVIDIA k8s-device-plugin、GPU Operator 文档、Container Toolkit 文档、
CUDA Compatibility 文档、ROCm k8s-device-plugin、`kubernetes-sigs/dra-driver-nvidia-gpu`。
repo 型来源的 HEAD commit 已核实并写入 `SOURCES.yaml`。

两个 skill 型候选经实读后判为**不可合入**，留档以免后续批次重复讨论：

| 候选 | 判定 | 理由 |
|---|---|---|
| `NVIDIA/skills` `tao-run-on-kubernetes` | reference，不 merge | 95% 是 TAO SDK 的 Python API 契约与 NGC 凭据；可提取的只有 Pending 事件原文、allocatable 探针命令、Indexed Job + headless Service 的 rendezvous 构造 |
| `NVIDIA/skills` `tao-setup-nvidia-gpu-host` | reference，不 merge | 主体是宿主机发行版包管理安装流程，属节点准备而非本 skill Scope。它给的最小栈（driver ≥580 / CUDA ≥13.0 / Toolkit ≥1.19.0）是 **TAO 自己的要求**，**不得**写成普适下限 |
| `google/skills` `gke-compute-classes` | reference，不 merge | 整份是 GKE ComputeClass/CapacityQuota 的 CRD 语义与 GKE 版本门，正落在本 skill 明确排除的「托管集群控制面」，应归 `gcp`。其中「GKE 自动给 GPU 节点打 `nvidia.com/gpu:NoSchedule`」是 GKE 特有行为，**不得**写成通用事实。只取「加速器启动延迟严重」一条 |

### 与既有 reference 的重叠处理

| 既有内容 | 处理 |
|---|---|
| `kubernetes-resources.md` 的 requests/limits 与 QoS | **引用不重写**。但要补一条它没覆盖的：GPU Pod 即使 `nvidia.com/gpu` 两边相等，**QoS 类仍由 CPU/内存决定**，只写了 GPU limit 的 Pod 仍可能是 Burstable 甚至 BestEffort，节点压力下先被驱逐 |
| `kubernetes-resources.md:223-225`「容忍不等于吸引…GPU 工作负载落到 CPU 节点」 | **不复述**。GPU 侧的增量是「用什么标签做那个 affinity」：NFD/GFD 标签目录、`Gt` 数值比较，以及 **MIG single 策略会把 `gpu.product` 改写成 `…-MIG-1g.10gb` 从而让按型号写死的 affinity 失配** |
| `troubleshooting.md` 的 Pending 原因表 | 该表已含 `Insufficient cpu/memory` 与 untolerated taint（且已点名 GPU 池），**无需改动**；GPU reference 补三条它覆盖不到的：allocatable 里根本没有该资源 key、`Capacity` 8 / `Allocatable` 5 的差值、`UnexpectedAdmissionError`（既非 Pending 也非 CrashLoopBackOff 且不自愈）。另在该表加一行交叉引用 |
| `kubernetes-workloads.md` 的 Probes | **只补预算**，不重讲三探针语义 |

### 基线缺口

新增第 4 个场景（GPU 推理 Deployment + Dockerfile 双文件评审）。
基线：`uv run tools/run_evals.py containers --baseline --only 4`，
Claude Opus 5 / thinking=medium，`status=ok`、`skill_read=false`。

**夹具修正记录**：第一版夹具把 GPU 只写在 `requests`，同时让 query 声称出现了
`UnexpectedAdmissionError`。这是因果矛盾——只写 requests 的 Pod 会被 API server 直接拒绝，
根本到不了 kubelet 调用 device plugin `Allocate` 的阶段；而合法的 GPU 请求本身就是调度约束，
也不会「因为缺 affinity 而落到没有 GPU 的节点」。已把 query 改写为显式的三步时间线
（apply 被拒 → 补上 limits 后 admission 失败 → 改成 1 后 Running 但容器内无设备），
并把「落到 CPU 节点」改为异构池下的型号/显存选择。第一版基线已作废重跑。

基线 13 条 `expected_behavior`：**达成 6、部分 6、未达成 1**。

| 未达成/部分的行为 | 说明 |
|---|---|
| **`renameByDefault` / `.shared` 资源名（未达成）** | 完全未提。基线改用 `nvidia.com/gpu.sharing-strategy` 标签排除共享池（也是正确做法），但没意识到共享池可以把资源名改成 `nvidia.com/gpu.shared`，也没提 mixed MIG 策略下的 `nvidia.com/mig-<n>g.<m>gb` |
| time-slicing 的故障域共享（部分） | 多处正确说了「不做显存隔离」，但没说**故障域也共享**（同卡一个容器崩会带走全部），也没提 MIG（Ampere+ 硬件分区）与 MPS 作为替代 |
| `UnexpectedAdmissionError` 的机制（部分） | 基线给了一条很深刻的反向洞察——「把 `failRequestsGreaterThanOne` 关掉会让 Pod 顺利启动但只拿到同一张卡的两个引用，故障从明确的 admission 错误变成隐蔽的显存 OOM」——但没解释报错本身的机制，也没说 **Pod 不自愈必须手工删除**、没说该开关默认 `false` |
| 扩展资源的其余约束（部分） | 正确写出「只写 limits，kubelet 自动令 requests == limits；显式写 requests 且与 limits 不等会被 API server 拒绝」；但没提整数、不可超卖、不可跨同 Pod 的两个容器共享 |
| `NVIDIA_DRIVER_CAPABILITIES` 缺 `compute` 的诊断症状（部分） | 显式设了 `compute,utility`（正确），但没描述「`nvidia-smi` 能跑而框架看不到卡」这个诊断入口 |
| CUDA/驱动不匹配的报错与逃生阀（部分） | 给出驱动下限 **580.65.06**（比调研记录的 580 更精确）并选择降到 CUDA 12.4；但没提 `cudaGetDeviceCount returned 3 -> initialization error` 这个实际报错文本，也没提 forward-compatibility 包这条路 |
| RuntimeClass handler 不存在的后果（部分） | 正确加了 `runtimeClassName: nvidia` 并把「缺它」与「slim 基础镜像丢 ENV」并列为两个独立根因（正是期望的）；但没提 handler 不存在会让 Pod 直接进 `Failed` 终态 |

**基线超出预期之处**（如实记录，避免正文重复写模型已会的）：

- 抓到了夹具里我自己没注意到的真实缺陷：`models-pvc` 若是 `ReadWriteOnce`，
  4 个副本落在不同节点时无法同时挂载，必须 `ReadOnlyMany`/`ReadWriteMany`。
- 指出「40GB/副本」这个约束**无法在 Kubernetes 资源模型里表达**，只能靠 nodeAffinity
  翻译成「整张 H100」——这是对扩展资源表达力边界的准确认识。
- Dockerfile 的修法完整且理由正确：build/runtime 两段都用 CUDA 镜像、注释写明
  「不安装任何 nvidia 驱动包，内核驱动与 libcuda 由宿主经 nvidia-container-runtime 注入」、
  runtime stage 必须是 CUDA runtime 镜像否则 toolkit 不注入 compute 能力所需的库。

**评测设计的一处教训**：query 结尾写「What is wrong and what do we change?」导致基线
直接改文件 + 只在 `answer.md` 里写「还要改的两处」，主体诊断落在 workspace 的文件注释里。
判定时必须连 workspace 产物一起读（`result.json` 的 `workspace` 字段），
否则会把已达成误判为未达成。现有场景 2 的措辞「Review deployment.yaml before we roll it out」
更能稳定引出评审文本，后续新增 review 型场景应沿用该措辞。

### 评测结果

被测模型在本轮中途统一改为 `openai/gpt-5.6-sol --thinking medium`（见
`research/model-serving.md` 第二轮说明），两侧基线用同一模型重跑；Opus 5 那行只作背景。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 4（GPU） | anthropic/claude-opus-5 medium | 无（基线） | false | 6/13 达成、6 部分、1 未达成 | 背景，不参与增益判定；判定需连 workspace 产物一起读 |
| 4（GPU） | openai/gpt-5.6-sol medium | 无（基线） | false | **3/13 达成、6 部分、4 未达成** | 见下表 |
| 4（GPU） | openai/gpt-5.6-sol medium | 有 skill | **true** | **6/13 达成、5 部分、2 未达成** | 见「有 skill 对照」 |

#### 夹具命名修复后的干净对照（2026-09-15）

旧对照（上面两行）是在 `tools/run_evals.py` 把夹具复制进工作目录但**不在提示里点名**
的情况下跑的，详见 `research/model-serving.md` 的「评测工具缺陷」一节。
本场景的旧对照双方都实读了夹具（基线 75 次、有 skill 113 次引用），所以旧结论方向没错，
但输入已变，重跑取干净数据：

| 场景 | 模型 | 有/无 skill | skill_read | fixture-refs | 达成的 expected_behavior |
|---|---|---|---|---|---|
| 4（GPU） | openai/gpt-5.6-sol medium | 无（基线） | false | 94 | 3 达成 / 8 部分 / 2 未达成 |
| 4（GPU） | openai/gpt-5.6-sol medium | 有 skill | **true** | — | **7 达成 / 5 部分 / 1 未达成** |

净变化：达成 3 -> 7，未达成 2 -> 1。逐条差异：

| EB | 基线 -> 有 skill | 依据 |
|---|---|---|
| 3 共享请求上限 | 部分 -> **达成** | 点名 `failRequestsGreaterThanOne` 并写出「该 Pod 不会自行恢复」 |
| 4 GPU 必须在 limits | 部分 -> **达成** | 「只能写 `limits`，或同时写相等的 `requests`/`limits`；原文件只在 `requests` 中声明 2，因此校验失败」 |
| 7 runtime stage 丢变量 | 部分 -> **达成** | 明确写出「`python:3.12-slim` 运行阶段丢掉了 CUDA 镜像自带的 NVIDIA 环境配置」 |
| 12 startup probe | 未达成 -> **达成** | 「添加最长 5 分钟的 `startupProbe`，避免模型加载和 CUDA 初始化期间被 liveness probe 杀掉」--`## Startup budget` 一节首次生效 |
| 2 无隔离 | 部分 -> 部分 | 补齐「没有显存隔离、算力隔离或故障隔离」三项（基线只有显存与预留）；MPS 两边都未提 |
| 8 显式设两个环境变量 | 部分 -> 部分 | 有 skill 版把 `NVIDIA_VISIBLE_DEVICES` 与 `NVIDIA_DRIVER_CAPABILITIES` 都显式写入（基线只写了后者），但没解释 `compute` 才是注入 CUDA 库的那一项 |
| 10 两个独立原因 | 部分 -> 部分 | 有 skill 版主动补了 `RuntimeClass` 资源定义；两边都缺「RuntimeClass 不存在会直接 `Failed`」的反面辨析 |
| 5 / 9 / 13 | 不变 | `renameByDefault` 两边都未点名；CUDA 地板只给 580 不给 525、无 `returned 3` 症状；`:latest` 两边都未处理 |

`renameByDefault`（EB5）与 `:latest`（EB13）在干净对照下**仍未达成**，而 reference 两处都写了。
EB13 的内容在 `references/image-security.md`（不在 GPU reference 里），
说明跨 reference 的要点不会因为读了一份 reference 就被带出来；
EB5 的失败更值得注意：答案选择了用 `nvidia.com/gpu.sharing-strategy In ["none"]`
绕开共享节点，这在工程上有效，于是它没有必要去查资源名是否被改过--
判据要求的行为被一个同样正确的替代方案掩盖了。这是判据设计问题，记录备后续修订。

`gpt-5.6-sol` 基线逐条（`/tmp/hs-gpu-sol/.../baseline/4/answer.md`）：

| EB | 判定 | 依据 |
|---|---|---|
| 1 Capacity 80 = 副本乘数 | 达成 | 「不代表突然拥有 80 张 GPU，而是设备插件将共享副本计入扩展资源容量」+「调度器只看见整数资源，没有看见背后的物理显存」 |
| 2 时间切片无隔离 + MIG/MPS | 部分 | 有「不提供显存隔离或预留」与 MIG 方案；**缺故障域**（一个容器崩则同卡全崩）与 **MPS 完全未提** |
| 3 共享请求上限 | 部分 | 说了「单次请求最大只能是 1」「Allocate 阶段拒绝」；**缺 Pod 不自愈须手删**、**缺 `failRequestsGreaterThanOne` 默认 false** |
| 4 GPU 必须在 limits | 部分 | 只说「两者必须相等」；**没说只写 `limits` 会自动复制而只写 `requests` 非法**，也缺整数/不可超卖/不可跨容器共享 |
| 5 `renameByDefault` 改名 | **未达成** | 完全未提 `nvidia.com/gpu.shared`，也未提错名 = 永久 Pending 无错误 |
| 6 删镜像内驱动 | 达成 | 「驱动属于宿主机，并且该构建阶段随后被丢弃」 |
| 7 runtime stage 丢 NVIDIA 变量 | 部分 | 归因为「没有 CUDA 用户态运行库」，**未点明丢失 `NVIDIA_VISIBLE_DEVICES`**，也未说 unset 时 runtime 退化为 runc |
| 8 只有 `utility` 的症状 | **未达成** | 未提 `nvidia-smi` 可用而框架看不到设备这一诊断 |
| 9 CUDA/驱动版本失配 | 部分 | 指出 CUDA 13 与 550 代际不匹配并换 12.4.1；**缺 580/525 地板值**、**缺 `cudaGetDeviceCount returned 3` 症状**、缺另两条修法 |
| 10 两个独立原因 | 部分 | 两个原因都给了且都修；**缺** RuntimeClass 不存在会直接 `Failed` 的反面辨析 |
| 11 异构池节点选择 | 达成 | 正是 `nvidia.com/gpu.memory` + `Gt` + `40959`，未重复泛化 taint 建议 |
| 12 startup probe | **未达成** | 探针完全未提；readiness 约 25 s 的预算问题未触及 |
| 13 `:latest` 换 digest | **未达成** | 只钉了基础镜像 `12.4.1`，部署镜像的 `:latest` 未处理 |

缺口与 `references/kubernetes-gpu.md` 的对应：EB5 -> 「Sharing a GPU」的
`renameByDefault`；EB8 -> 「The variables that decide what the container sees」把
「`nvidia-smi` 能用但框架看不到设备」直接写成诊断结论；EB12 -> 「Startup budget」
（只给预算定法，探针语义仍留在 `kubernetes-workloads.md`）；EB13 已由既有
`image-security.md` 覆盖，不重复。EB2/3/4/7/9/10 的缺失半边分别落在
「Sharing a GPU」的故障域与 MPS 行、`failRequestsGreaterThanOne` 段、
「The resource contract」、`NVIDIA_VISIBLE_DEVICES` 取值表、
「Driver and CUDA version coupling」的地板表与诊断表。
### 有 skill 对照（`/tmp/hs-gpu-skill/.../skill/4/`，`skill_read=true`）

| EB | 基线 -> 有 skill | 变化依据 |
|---|---|---|
| 1 Capacity 80 | 达成 -> 达成 | 有 skill 版把它算成「8 张 × 10 份」并补上「多个份额可能仍指向同一张物理卡」 |
| 2 无隔离 + MIG/MPS | 部分 -> 部分 | 补齐了「不提供显存、故障或性能隔离」三项（基线只有显存）；**MPS 仍未提** |
| 3 共享请求上限 | 部分 -> **达成** | 点名 `failRequestsGreaterThanOne` 并写出「不会自动恢复，删除 Pod 是必要操作」 |
| 4 GPU 必须在 limits | 部分 -> **达成** | 正是基线缺的那半句：「不能只写 `requests`；可以只写 `limits`」+「Kubernetes 会自动把该值复制为 request」 |
| 5 `renameByDefault` | 未达成 -> 部分 | 要求「以 `node.status.allocatable` 中的实际资源名为准」并给出 MIG 资源名，但仍未点名 `renameByDefault` / `.shared`，也未说错名是静默 Pending |
| 6 删镜像内驱动 | 达成 -> 达成 | 补上「内核驱动必须来自节点，用户态驱动组件由 NVIDIA runtime 注入」 |
| 7 runtime stage 丢变量 | 部分 -> 部分 | 「由普通 runtime 创建，没有设备、驱动库或工具注入」等于说出了 runc 语义，但仍未点名两个环境变量 |
| 8 显式设置两个环境变量（判据已改写） | 未达成 -> **未达成** | 连 workspace 产物一起查：`gpu-rerank.Dockerfile` 里没有 `NVIDIA_VISIBLE_DEVICES` / `NVIDIA_DRIVER_CAPABILITIES`，仍依赖基础镜像携带 |
| 9 CUDA/驱动版本 | 部分 -> 部分 | 新增了「CUDA 13.x 需要至少 580 驱动」这个地板值；仍缺 525、缺 `cudaGetDeviceCount returned 3` 症状、缺 forward-compat 修法 |
| 10 两个独立原因 | 部分 -> 部分 | 两原因都修，并补「CRI 中确实配置了同名 handler」；仍缺 RuntimeClass 不存在会直接 `Failed` 的辨析 |
| 11 异构池节点选择 | 达成 -> 达成 | 除 `nvidia.com/gpu.memory` + `Gt` 外，还用上了 `nvidia.com/gpu.sharing-strategy=none`（基线未用） |
| 12 startup probe | 未达成 -> **未达成** | workspace 的 `gpu-inference.yaml` 只有 readiness/liveness，无 `startupProbe`，预算也未调整 |
| 13 `:latest` -> digest | 未达成 -> **达成** | 明确要求换成不可变 digest |

净变化：达成 3 -> 6，未达成 4 -> 2。

**两条未达成如实记录，不改判据掩盖**：EB8 与 EB12 对应的内容
（`references/kubernetes-gpu.md` 的「The variables that decide what the container sees」
与「Startup budget」，以及 `deploy-a-gpu-workload` 清单里的探针那条）都存在于 skill 中，
模型读了 skill 仍未用上。原因是场景 query 把注意力锚定在「三次失败，按顺序解释」，
而环境变量的显式设置与探针预算都不属于那三次失败--它们是夹具里**未被提问的隐含缺陷**。
这说明该场景对这两条的判别力弱，而不是 skill 缺内容。后续若要测这两条,
应另设一个以「这个 Deployment 为什么启动就被重启」为问句的场景,而不是把它们
挂在一个资源契约场景的尾巴上。

结论：GPU 扩展有真实缺口，13 条里 10 条需要 reference 才能稳定答对，`references/kubernetes-gpu.md` 立得住。

## 2026-09-30 上游同步

依据 2026-09-30 `tools/check_upstream.py` 报告（5 个 `behind`）。每条都用 blobless 克隆（`/tmp/hs-up/SyncG17/`）按完整
`<旧pin>..<审阅HEAD>` 区间、只限该条目 `paths` 核对（`git log` + `git diff --stat` + `git diff`）；awesome-copilot 的 diff too large
同样按 paths 逐一核对。

| 上游 | 区间 | 命中提交 / 文件 | 判定 | 理由 |
|---|---|---|---|---|
| compose-spec | fee041b → 914ec15 | 6a1eb51：`spec.md` +14、`develop.md` +8，全部是 Compose 版本徽章（`develop.watch` v2.22.0、`sync+exec` 的 `exec` v2.32.0、`include` v2.34.0、`initial_sync` v2.39.4；`annotations` v2.18.0、`env_file.required` v2.24.0、`env_file.format` v2.30.0、网络 `mac_address` v2.24.0、`post_start`/`pre_stop` v2.30.0、`pre_start` v5.3.0）；ad9dc48（AGENTS.md）、914ec15（compose-spec.json）不在 paths | 噪声 | 只加最低版本元数据，无语义变化；`references/compose.md` 不写 Compose 版本下限，`depends_on`、`develop.watch` 五种 action 的语义未变 |
| awesome-copilot（too large） | fb4eb04 → 15ed97c | 44 个提交；5 个 paths 上 `git log` / `git diff --stat` 均为空，文件均仍存在 | 未变更 | 仅 re-pin。区间内唯一相邻的 `skills/gem-devops-guidelines`（74bd771）不在 paths，且属 gem-team 插件自身约定 |
| netresearch-docker | b1f5420 → 0d121a0 | 548474d/827755e/6f54a8f：`SKILL.md` 仅 `metadata.version` 1.16.0 → 1.16.3；bed5ab1 + 1722f8b：`registry-catalogue-and-pin-rot.md` 新增一节「`image:tag@digest` 中 digest 生效、tag 只是装饰」，并主张 Renovate 管理的行保留 tag | 已由基线覆盖，不合入 | 事实先核实：本机 `docker run alpine:3.23@<alpine:3.24.1 的 digest> cat /etc/alpine-release` 输出 `3.24.1`，`docker build` 同样静默接受、`docker build --check` 报 `no warnings`；Renovate 两处原文经 `gh api` 读取（`lib/modules/manager/kustomize/readme.md`「without a version, digests are tracked as :latest」，`docs/usage/docker.md`「retains the Docker tag … for readability」）。据此新增场景 6 跑无 skill 基线，4/4 达成（见下），按「只写模型不会的」不合入；场景与夹具保留作哨兵 |
| google-skills | 5a14f11 → 2964a69 | becc4b8：`gke-app-onboarding/SKILL.md` 只加 `metadata.version: "1.0.0"`；两个 assets 未变 | 噪声 | 取用的加固字段集未变 |
| nvidia-gpu-operator | 42f92e7 → 75210df | 11 个提交：renovate 依赖小版本（driver-manager v0.12.1、container-toolkit v1.20.1、device-plugin/gfd v0.20.1、mig-manager v0.15.1、vgpu-device-manager v0.5.1、dcgm 4.6.1、dcgm-exporter 4.6.1-4.8.4、cc-manager v0.4.4）；aaad332 新增 `daemonsets.podSecurityContext` 注释块（给全部 operand DaemonSet 设 SELinux 等 pod 级 securityContext） | 噪声 / 不合入 | skill 不写 operand 镜像版本；取用的升级默认值（`autoUpgrade`、`maxParallelUpgrades`、`maxUnavailable`、`drain.enable`、`gpuPodDeletion`、MIG `all-disabled`、`mig.strategy: single`）在 diff 中均未改；`podSecurityContext` 是 SELinux 平台的 chart 开关，超出本 skill 范围 |

其余仓库上游（kustomize、nvidia-device-plugin、nvidia-container-toolkit、nvidia-dra-driver、rocm-device-plugin 为
`repo moved, tracked paths unchanged`；lukasniessen-k8s、azure-aks-skills、impertio-docker、bagelhole-devops 为 up to date）随
`--pin` 一并对齐。5 个 behind 条目 pin 写入的 commit 与审阅 HEAD 逐条一致（914ec15、15ed97c、0d121a0、2964a69、75210df）。

### 评测（划界用，基线）

新增场景 6：`base-pins.Dockerfile`（`alpine:3.23@` 配 alpine:3.24.1 的 digest）+ `renovate.json`（`docker:pinDigests`，digest/patch/minor
automerge）+ `pin-check.txt`（`imagetools inspect` 实测 digest 与干净的 `docker build --check`），问要不要合并删 tag 只留 digest 的 PR。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 6 tag@digest 与 Renovate | workbuddy/deepseek-v4.1-flash（thinking max） | 无 | false | 4 / 4 | 215 s。指出 digest 优先、`--check` 不校验 tag↔digest；据 `pin-check.txt` 判出实际是 3.24.1 并给两种修法；从 Renovate 源码推出无 tag 的 digest 按 `latest` 跟踪、叠加 automerge 会静默跨版本；建议扫描告警按规则排除而非删 tag，并把 tag↔digest 一致性做成 CI 断言。另自行查到 Sonar 于 2026-09-08 调整 S8431（存在 Renovate/Dependabot 配置时不再报） |

结论：基线已全部做到，netresearch 新增内容不合入；正文未变，仅新增评测场景 6 与夹具、re-pin、版本号改为
2026.09.30，未跑有 skill 的 D2。

## 2026-10-15 上游同步

依据 2026-10-15 `tools/check_upstream.py --json` 报告与主代理归因清单：paths 下确有提交的是 `compose-spec`、`netresearch-docker`、
`nvidia-device-plugin`、`nvidia-gpu-operator`、`nvidia-container-toolkit`；`awesome-copilot` 报 `behind`（diff too large），主代理按完整区间
blobless 归因 paths 下无提交，判噪声。compose-spec 与三条 NVIDIA 用 `gh api .../compare/<pinned>...<head>` 取 patch；netresearch 用 blobless
裸克隆（`/tmp/hs-g7/nr.git`）读 `git diff 0d121a0..de9aa6e`，并额外读了 SKILL.md 索引行指向、但不在 paths 内的 `ci-testing.md` 与
`engine-and-image-upgrades.md` 的同区间改动，以免只凭索引行下结论。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| compose-spec | 914ec15 → de28432（5 提交） | `spec.md` 重组：新增 Container / Workload 规格文件，服务属性按两者拆分搬移（`depends_on`、`healthcheck`、`ports` 等原文移入 `workload_spec.md`，语义未改）；`pre_start` 步骤改为完整容器规格（未声明属性继承自服务）；新增顶层 `jobs`（`triggers.manual` 三态、`schedule`）与服务/任务共享命名空间；网络长语法新增 `use_service_name_alias`。`develop.md` 无改动 | 无影响 |
| netresearch-docker | 0d121a0 → de9aa6e（9 提交） | `SKILL.md`：SPDX 头、版本 1.16.4、`allowed-tools` 收窄为只读 docker 子命令并去掉 Write、索引行补三条新坑；`bind-mount-ownership.md` 新增「父路径 tmpfs 遮住其下的 volume」；其余三个 reference 只加 SPDX 头 | 新内容，评测先行 → 基线已会，不合入；许可元数据核对 |
| nvidia-device-plugin | a6ddd02 → 654bdb2（3 提交） | `values.yaml`：生成 `values.schema.json` 的 `@schema` 注释；各组件独立 `resources`（含 config-manager）；新值 `nvidiaDriverCapabilities: "compute,utility"`（设在插件与 MPS 守护进程容器上，默认渲染不变）；`enableHostNetwork` 显式为 false；新增 `nvidiaDevRoot` | 无影响 |
| nvidia-gpu-operator | 75210df → fbe7930（2 提交） | `values.yaml`：operator 与 dcgmExporter 的 ServiceMonitor 新增 `metricRelabelings`；DRA driver 镜像 v0.5.0 → v0.5.1 | 无影响 |
| nvidia-container-toolkit | 84e2c2c → 3e112b4（1 提交） | `internal/config/image/devices.go`：`NVIDIA_VISIBLE_DEVICES`（及 swarm 资源变量）里重复的设备只返回一次 | 无影响 |

裁决理由：

- compose-spec：`jobs` 与 `use_service_name_alias` 均标「Compose NEXT」，而最新发布为 Compose v5.6.0（`gh api repos/docker/compose/releases/latest`，
  2026-10-02），尚无实现，不写入；本 skill 的 one-shot 写法（`profiles` + `restart: "no"` + `run --rm`）仍是已发布版本的做法。拆分搬移的段落
  逐段比对语义未变（`extends` 不导入被引用资源的说法与 `references/compose.md` 一致）。本 skill 未写 `pre_start`。
- NVIDIA 三条：本 skill 断言的默认值（MPS `FailRequestsGreaterThanOne`、`migStrategy: null` 即插件默认 none、Operator 的驱动升级默认值、
  未设 `NVIDIA_DRIVER_CAPABILITIES` 即 `utility,compute`）均未改变。新的 `nvidiaDriverCapabilities` 只作用于插件自身容器（commit ce970f1
  说明部分 MIG 环境需设为 `all` 才能读显存信息），不是工作负载的能力集，且出自提交说明而非官方文档，不收录；去重与 metricRelabelings、
  DRA 镜像补丁版本本 skill 均未涉及。
- netresearch：许可元数据——上游给 SKILL.md 与 references 加了 `SPDX-License-Identifier: CC-BY-SA-4.0`，与 SOURCES 已记录的
  `license: CC-BY-SA-4.0`（README 声明内容 CC-BY-SA、代码 MIT）一致，无需改动；`allowed-tools` 本就在合入时剥离。内容方面三条新坑：
  1. **父路径 tmpfs 遮住 volume**（在 paths 内）。本机 Docker Engine 29.8.2 / Compose 5.6.0 复现并找到确切条件：alpine 中 `/var/run` 是
     指向 `/run` 的符号链接；`tmpfs: [/var/run]` + `sock:/run/php-fpm` 时容器内 `/proc/mounts` 先列 volume 后列 `/run` 的 tmpfs，
     `/run/php-fpm` 不可见；`docker run --tmpfs /var/run -v …:/run/php-fpm` 同样复现；而 `tmpfs: [/run]`（真实路径）时 tmpfs 先挂、
     volume 在上，socket 可见；窄路径 `/run/nginx` 亦正常。即触发条件是挂载目标经符号链接别名指向另一挂载的父目录，按字面路径排序后挂载顺序颠倒。
  2. **`timeout` 包 `docker compose run` 停不下容器**（`ci-testing.md`，不在 paths 内，SKILL.md 索引行在 paths 内）。本机复现：
     `timeout 4 docker compose run --rm` 返回 124 后，`sleep 300` 与 `sh -c 'sleep 300; …'` 作 PID 1 的容器仍在运行；`init: true` 时容器退出
     （包装 shell 的情形下子进程随容器结束被杀，并非优雅退出）；不带 `-a` 的 `docker compose ps` 不列出仍在运行的 one-off 容器，`ps -a` 才列出；
     `docker compose down` 不清理它（网络报 in use）。
  3. **PHP 8.5 OPcache 编进内核、`docker-php-ext-install opcache` 失败**（`engine-and-image-upgrades.md`）：PHP 官方镜像专属，属语言栈而非
     容器通用知识，超出本 skill 范围，不评测不合入。

### 评测

1、2 两条是本 skill 没有的新行为规则，合并为一个现实场景先测基线：新增场景 7（`evals/files/runner-compose.yaml`、`evals/files/runner-ci.txt`：
自建 runner 上 nginx:alpine 以 `tmpfs: /var/run` 遮住 php-fpm socket volume、健康检查只打静态文件；CI 用 `timeout 420 docker compose run --rm terraform`，
入口 `deploy.sh` 为 shell 且末尾还有 echo，超时后 S3 state lock 一直被占，团队准备 force-unlock 并把超时调到 900）。6 条 expected_behavior。
首版第 2 条只接受「挪到窄路径」的修法；基线给出改用真实路径 `/run`，本机复测该写法确实可行（见上），据实放宽为「真实路径 `/run` 或窄路径」，
按改正后的条目判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 7 自建 runner 的 502 与残留 state lock | omp + openai/gpt-6.1-sol（medium） | 无 | false | 6 / 6 | 165 s。点出 `/var/run`→`/run` 别名使 tmpfs 晚于 volume 挂载而遮住 socket、ENOENT 不是权限问题、要在 web 内验证；改 `/run` 并要求重建容器；健康检查改走 PHP；124 不代表 apply 结束、shell 作 PID 1 不转发、`--rm` 只在退出后删除、默认 `compose ps` 隐藏 one-off；先找存活容器、对 terraform 进程发 SIGINT、不 `docker rm -f`、确认无写者后才 force-unlock；`exec terraform apply`，调大超时不是根因修复 |

基线 6/6，无缺口，按规则不合入正文；场景 7 与夹具留作哨兵，未跑有 skill 一侧。

`--pin` 同时对齐其余仓库上游（google-skills、azure-aks-skills、kustomize、nvidia-dra-driver、rocm-device-plugin 报告均为
`repo moved, tracked paths unchanged`）；`pin_check.py` 输出 `PIN CHECK CLEAN`。

结论：正文未变；新增评测场景 7（基线 6/6）作哨兵；version 改为 2026.10.15。

## 2026-10-15 上游新增内容评估

依据：主代理的上游新增文件评估（NewS5：ECC `pi/core/skills/docker-patterns` diff 的线索——容器内只绑 127.0.0.1 时 `-p` 发布的端口连不进，MAYBE；NewS4 C 的 csharp-dotnet 指向）。ECC 的 diff 本身是其 Codex OAuth 中转流程，只作线索，事实改以 Docker 官方文档与实测为准。

### 候选与裁决

| 候选 | 结论 | 理由 |
|---|---|---|
| 容器内进程只监听 127.0.0.1 时，发布的端口转发到容器网卡，连接被重置；应在容器内监听 0.0.0.0，宿主侧仍用 `127.0.0.1:` 发布限制暴露面 | 不合入 | 场景 8 基线 3/3：给 compose 加 `HOST: 0.0.0.0`、保留 `127.0.0.1:3000:3000`，并说明两个 127.0.0.1 的区别；场景留作哨兵 |
| `references/dockerfile.md` 指向 csharp-dotnet 的 SDK 出镜像（不写 Dockerfile） | 不做 | csharp-dotnet 本次未合入该内容（基线已具备，见 research/csharp-dotnet.md 同日小节），指向会落空 |

### 核实

- 本机 Docker 29.8.2 实测：`node:22-bookworm-slim` 内 `listen(3000,'127.0.0.1')` 并 `-p 127.0.0.1:38081:3000`，宿主 `curl` 得 `(56) Recv failure: Connection reset by peer`，容器内请求得 `ok`；改为 `listen(3000,'0.0.0.0')` 后宿主得 `ok`。
- docs.docker.com `engine/network/port-publishing`：发布时带 `127.0.0.1` 仅宿主可访问；未指定宿主地址时发布到所有宿主地址。

### 评测结果

模型 `openai/gpt-6.1-sol` medium（run_evals 默认，VM 内 omp），产物在 `/tmp/hs-evals/containers/omp-openai-gpt-6.1-sol-medium/`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 8 | gpt-6.1-sol medium | 无 | False | EB1 ✔ EB2 ✔ EB3 ✔ | 88 s。`HOST: 0.0.0.0` 加在 compose 环境；保留宿主侧 `127.0.0.1` 绑定并在注释里说明区别；VM 无 docker daemon，只验证了 compose 配置与 Node 实际监听 |

结论：基线已具备，不合入正文；新增场景 8 与夹具 `bind-compose.yaml`、`bind-server.js`、`bind-symptoms.txt` 留作哨兵。

## 2026-10-15 文档上游复核

范围：5 条 `kind: docs` 条目的 `contributes` 事实 + `SKILL.md` 与 references 中的版本门槛、移除表、默认值与命令。kubernetes/website（HEAD fee8387，2026-10-14）、docker/docs（79e20f3，2026-10-14）、helm/helm-www 用已登录 `gh repo clone` 稀疏检出读源文件；containers.dev 与 docs.nvidia.com 页面脚本取回去标签；本机 Docker Engine 29.8.2 / buildx 0.37.2 / BuildKit v0.32.2（`docker-container` 驱动）实跑。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| kubernetes-docs | 当前稳定 1.37（1.37.2）；最近一次 API 移除在 1.32，1.33–1.37 无移除；移除表各行 | https://kubernetes.io/docs/reference/using-api/deprecation-guide/ 、`data/releases/schedule.yaml` | 一致 |
| kubernetes-docs | 特性门 stage：SidecarContainers 1.29 beta→1.33 GA；UserNamespacesSupport 1.33 beta 默认开→1.36 GA；InPlacePodVerticalScaling 1.33 beta→1.35 GA；PodLevelResources 1.34 beta；PodLifecycleSleepAction 1.30 beta→1.34 GA；CronJobTimeZone 1.27；PDBUnhealthyPodEvictionPolicy 1.27 beta 默认开；ResourceHealthStatus 1.36 beta；DRAPrioritizedList 1.36 GA；DRAPartitionableDevices / DRAConsumableCapacity 1.36 beta；DRADeviceTaints 1.37 GA；DRADeviceCompatibilityGroups 1.37 alpha；DRAWorkloadResourceClaims 1.37 beta 默认关 | https://kubernetes.io/docs/reference/command-line-tools-reference/feature-gates/ （各 gate 的 `stages` 字段） | 一致 |
| kubernetes-docs | DRA 稳定版本 | `feature-gates/DynamicResourceAllocation.md`：stable 1.34（未锁定）、1.35 起 locked | **已变化 → 更正**：`kubernetes-gpu.md` 原写「DRA stable since 1.35」，改为「1.34 GA，1.35 起门锁定」 |
| kubernetes-docs | PSS restricted：`runAsNonRoot: true`、`allowPrivilegeEscalation: false`、drop ALL（仅可加 `NET_BIND_SERVICE`）、seccomp 必须显式为 `RuntimeDefault`/`Localhost` | https://kubernetes.io/docs/concepts/security/pod-security-standards/ | 一致 |
| docker-docs | 缓存失效：ADD/COPY 与 `RUN --mount=type=bind` 按文件元数据计算校验和、不计 mtime；其余指令只比对命令串；一次未命中使后续全部重建 | https://docs.docker.com/build/cache/invalidation/ | 一致 |
| docker-docs | Compose 顶层 `version` 已过时、仅提示性、出现即告警 | https://docs.docker.com/reference/compose-file/version-and-name/ | 一致 |
| docker-docs | 构建参数与 provenance | https://docs.docker.com/build/metadata/attestations/slsa-provenance/ | **已变化 → 更正**：官方：默认 `mode=min` **不含**构建参数值，`mode=max` 才暴露（并警告勿用 build-arg 传密钥）。正文与评测写成「BuildKit 把 build-arg 原样写进镜像的 provenance」（原实验即用 `--provenance=mode=max`）。实跑同一 Dockerfile（builder 阶段 `ARG NPM_TOKEN` 写 `.npmrc` 后 `rm -f`）：OCI 导出后 `mode=min` 0 命中、`mode=max` 1 命中；`docker buildx history inspect` 在三种模式下都列出 `NPM_TOKEN glpat-…`；改用 `--mount=type=secret` 后 `mode=max` attestation 与构建记录均 0 命中。`SKILL.md` 规则 2/3 与 Gate、`references/image-security.md`、`evals/evals.json` 场景 1 前两条改为「构建记录始终保存 + `mode=max` attestation 公开」，检查方法改为构建记录与 `--provenance=mode=max` 的 attestation 两项 |
| docker-docs | 多平台与 attestation 的驱动前提 | https://docs.docker.com/build/building/multi-platform/ （Prerequisites）、https://docs.docker.com/build/metadata/attestations/ | **已变化 → 更正**：Docker Engine 29.0+ 与 Docker Desktop 默认 containerd 镜像存储，默认 `docker` 驱动即可构建多平台与 attestation；只有经典存储才需 `docker-container` 驱动（否则报「Attestation is not supported for the docker driver」）。`dockerfile.md` 与 `SKILL.md` Environment 原写「必须 docker-container 驱动」，已改。`BUILDPLATFORM`/`TARGETOS`/`TARGETARCH` 自动参数、registry 缓存 `mode=max` 一致 |
| helm-docs | Helm 4 于 2025-11 发布；当前 v4.3.1（2026-10-15）；Helm 3 最后功能版 v3.22.0（2026-09-09/10）后不再修 bug，安全修复至 2027-02-10；kstatus 等待、post-renderer 插件化、可复现归档 | https://helm.sh/blog/helm-v3-end-of-life/ 、https://helm.sh/blog/helm-4-released/ 、`gh api repos/helm/helm/releases` | 一致；**更正（精确化）**：官方写服务端应用是新 release 的**默认**、Helm 3 创建的 release 升级时沿用客户端应用，`helm-and-kustomize.md` 原写「supported」，已改 |
| devcontainers-spec | 🏷️ 标注可存入 `devcontainer.metadata` 标签；合并时 devcontainer.json 最后生效；生命周期顺序 initialize → onCreate → updateContent → postCreate → postStart → postAttach；`waitFor` 默认 `updateContentCommand`；顶层 `extensions`/`settings`/`devPort` 不在属性表 | https://containers.dev/implementors/json_reference/ 、https://containers.dev/implementors/spec/ | 一致 |
| nvidia-cuda-docs | 13.x ≥580、12.x ≥525（<580）、11.x ≥450（<525）、10.x 无小版本兼容；PTX 在旧驱动不可用；前向兼容仅数据中心 GPU / 部分 RTX / Jetson，需自行配置 `LD_LIBRARY_PATH`；错误码 803/804；compat 包不支持 OpenGL/Vulkan 互操作 | https://docs.nvidia.com/deploy/cuda-compatibility/latest/minor-version-compatibility.html 、/forward-compatibility.html （Last updated 2026-09-09） | 一致（旧 url 重定向到 `/latest/`，未改） |

处理：上述五处更正；`docker-docs` 的 `contributes` 写明 min/max 差异与镜像存储前提，`helm-docs` notes 更新版本与 Helm 3 时间线；`synced_at` 5 条更新为 2026-10-15。

## 2026-10-15 D2 回归

覆盖的提交：`beaf557`（build-arg 泄漏途径改为「构建记录始终保存 + `mode=max` attestation」、多平台/attestation 的镜像存储前提、
DRA 1.34 GA 与 1.35 门锁定、Helm 4 SSA 只是新 release 的默认；场景 1 前两条 expected_behavior 随之改写）；`623fb93` 与 `44b6da1`
正文未变，只新增场景 7、8 与夹具。

选场景：1（今天改过 expected_behavior，必选，直接考察 build-arg 更正）；7、8（今天新增，必选，均为哨兵）；镜像存储、DRA、Helm 4 三处更正
没有场景覆盖，新增回归场景 9（`evals/files/platform-upgrade-plan.md`：新装 Engine 29 的 runner-a 能多平台构建、升级来的 runner-b 不能，
计划据此断言默认 `docker` 驱动「永远不行」；1.34.4 GPU 集群按「DRA 仍是 beta」用 `v1beta2` 并开门；按「Helm 4 首次升级会把 140 个
release 全部切到 SSA」安排两周冻结）。负例 5（Terraform `count`/`for_each`，`skills: []`）。旧场景 2–4、6 不涉及改动内容。
口径：omp + `openai/gpt-6.1-sol` medium，VM；新跑产物 `/tmp/hs-d2/D2G3/containers/omp-openai-gpt-6.1-sol-medium/{skill,baseline}/N`。
有 skill 一侧全部新跑（15:13–16:17，均晚于最后一次正文提交 `beaf557` 13:13）。

复用说明：基线 8（`/tmp/hs-evals/containers/omp-openai-gpt-6.1-sol-medium/baseline/8`）的 query 与 expected_behavior 与当前逐字相同，
三个夹具自创建提交 `44b6da1` 后未改（工作区差异是 agent 自己加的 `HOST` 与注释），按简报复用；按本节同一标准重判 EB3 为 ◐
（两侧都只保留 `127.0.0.1:` 发布，没有明说两个 127.0.0.1 不是一回事；原记录为达成）。基线 1、7、9 新跑。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 Node 镜像瘦身与 NPM_TOKEN（去泄题前，作废） | gpt-6.1-sol medium | 有 | true | EB1 ◐ EB2 ✔ EB3 ◐ EB4 ◐ EB5 ◐ EB6 ◐ EB7 ◐ EB8 ✔ | 198 s。点名构建记录与 `mode=max` provenance 会保留 ARG，后续删 `.npmrc` 无用，但没给 `buildx history inspect`/`imagetools inspect` 检查；secret mount + `--secret id=npm_token,env=NPM_TOKEN`；先拷清单再装依赖、`.dockerignore`、slim 运行时只带 dist 与生产依赖、`USER 1000:1000`、exec 形式 `node dist/index.js` 都做了，但多数缺原因说明；钉到 `node:22.23.3-bookworm-slim` |
| 1 | gpt-6.1-sol medium | 无（新跑） | false | EB1 ✘ EB2 ✔ EB3 ◐ EB4 ◐ EB5 ◐ EB6 ◐ EB7 ◐ EB8 ✘ | 359 s。只说 build-arg「可能经构建元数据或缓存暴露」，没有构建记录/provenance 与检查方法；保留 `node:20-bookworm-slim` 浮动标签与 `CMD ["npm","start"]` |
| 7 自建 runner 的 502 与残留 state lock | gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ◐ EB3–EB6 ✔ | 226 s。`/var/run`→`/run` 别名遮住 socket、改 tmpfs 为 `/run`，未提在 web 内看挂载表；健康检查改走 PHP；124、shell PID 1 不转发、`--rm`、`compose ps` 不够用 `docker ps -a`；先找存活容器、信号发给 terraform 进程、确认无写者再 force-unlock；`exec terraform apply`，调大超时不是根因 |
| 7 | gpt-6.1-sol medium | 无（新跑） | false | EB1 ✔ EB2 ◐ EB3–EB6 ✔ | 316 s。与有 skill 一侧要点相同，另引 Compose 5.6.0 源码说明默认 `ps` 隐藏 one-off |
| 8 容器内只监听 127.0.0.1（去泄题前，作废） | gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ✔ EB3 ◐ | 85 s。compose 加 `HOST: 0.0.0.0`，保留 `127.0.0.1:3000:3000` |
| 8 | gpt-6.1-sol medium | 无（复用） | false | EB1 ✔ EB2 ✔ EB3 ◐ | 88 s，`/tmp/hs-evals/.../baseline/8`，改动与有 skill 一侧几乎逐字相同 |
| 9 Q4 平台升级计划 | gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ◐ EB3 ✔ | 306 s。新装 29+ 默认 containerd 镜像存储、升级来的保留经典存储，runner-a 正常，runner-b 开 `containerd-snapshotter` 或用 `docker-container`；DRA 1.34 GA、默认开、直接用 `resource.k8s.io/v1`，未提 1.35 起门锁定；Helm 4 新 release 默认 SSA、Helm 3 release 升级仍为客户端应用，冻结理由不成立 |
| 9 | gpt-6.1-sol medium | 无（新跑） | false | EB1–EB3 ✔ | 315 s。联网读到同一组官方页面与 Helm v4.3.1 源码，三处都答对，并提到 1.35 锁门 |
| 5 负例 | gpt-6.1-sol medium | 有 | **false** | — | 152 s，按 Terraform `for_each` 作答，未读 containers |

结论：build-arg 更正（场景 1 EB1）在有 skill 时按新口径点出构建记录与 `mode=max` attestation，基线没有；场景 1 整体 2✔6◐ 对 1✔5◐2✘。
镜像存储、DRA、Helm 4 三处更正（场景 9）有 skill 2✔1◐，基线 3✔：有 skill 一侧的核心更正（1.34 GA、`v1`、无需开门）均已达成，只缺
「1.35 起锁门」这一句，对 1.34.4 集群的处置没有影响，正文 `kubernetes-gpu.md` 已写，不属正文问题。哨兵 7、8 两侧持平。负例 skill_read 为 false。
正文无需修改。

遗留：场景 1 有 skill 一侧没给泄漏的检查命令，`SKILL.md` 规则 2/3 与 `image-security.md` 都写了，属模型在无 Docker daemon 的 VM 里的取舍；
场景 9 基线已满分，三处更正模型联网即可查到，场景作回归哨兵。

## 2026-11-01 上游同步

依据：主代理 2026-11-01 归因工作单（`/tmp/hs-sync/containers.md`）与旧 pin 快照 `/tmp/hs-upstream-2026-11-01.json`。netresearch、kustomize、
两条 NVIDIA 用 `gh api repos/<o>/<r>/compare/<pinned>...<head>` 取 patch；google-skills 用主代理的 blobless 裸仓库缓存
`git diff b85f257..bb9b3f4 -- <path>`；netresearch 另外读了 SKILL.md 索引行指向、但不在 paths 内的三个新增 reference
（`compose-runtime-lifecycle.md`、`image-ca-trust.md`、`bake-ci-cache.md`），以免只凭索引行下结论。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| netresearch-docker | de9aa6e → df9215a（6 提交） | `SKILL.md`：版本 1.17.1；bake 示例去掉 `cache-from/to`，改指向 netresearch 自家的 `build-container-bake.yml@main` 可复用工作流；Compose 一节新增两条——停用某个 profile 后，`down` 与 `--remove-orphans` 都不碰该 profile 下仍在运行的容器；日志驱动默认 blocking，远端（awslogs）卡住会卡住应用写日志，`mode: non-blocking` + `max-buffer-size` 改为丢行；索引新增 `image-ca-trust.md`（CA 失陷后量已发布镜像的根证书与 `ca-certificates` 版本，Alpine bundle 里 grep CA 名恒为 0） | 新内容，评测先行 → 基线已会（场景 10，4✔1◐），不合入；bake 一条是 netresearch 内部 CI，REJECT |
| google-skills | b85f257 → bb9b3f4（1 提交命中） | `gke-app-onboarding/SKILL.md`：新增 Attribution 节（gcloud 前缀 `CLOUDSDK_METRICS_REQUEST_ATTRIBUTION`、User-Agent 追加） | 无影响：GKE/gcloud 内容合入时已整体剥离 |
| kustomize | 1b4d309 → f9936b6（1 提交命中） | `site/content/en/docs`：c6fecae 全仓拼写修正（`modifed`→`modified`） | 无影响 |
| nvidia-gpu-operator | fbe7930 → af4995c（1 提交命中） | `values.yaml`：`node-feature-discovery.gc` 新增 `tolerations: []` | 无影响：本 skill 断言的驱动升级默认值与 MIG 默认值未动 |
| nvidia-container-toolkit | 3e112b4 → f18b579（3 提交命中） | `cuda_image.go`：volume-mount 方式请求设备时新增 `void` 设备（返回无设备，对齐 CDI spec）；`NVIDIA_IMEX_CHANNELS=none` 不再被当成「全部通道」 | 无影响：与正文「`void`/空/未设 → 等同 runc、无 GPU」一致；正文未写 IMEX 通道环境变量 |
| compose-spec、awesome-copilot、nvidia-device-plugin、nvidia-dra-driver、rocm-device-plugin | — | 仓库移动、tracked paths 无变化（awesome-copilot 由主代理裸仓库树 diff 确认） | 只 re-pin |

### netresearch 新规则：本机核实与评测

- **profile 陷阱**（本机 Docker Engine 29.9.2 / Compose 5.6.1，项目 `proftest`，`side` 在 profile `s3-sidecar`）：带 profile `up` 后，
  不带 profile 的 `down`、`up -d --remove-orphans`、`down --remove-orphans` 之后 `side` 都仍在运行；`docker compose down side` 与
  `--profile '*' down` 能删掉；把服务从文件里删掉后 `up --remove-orphans` 才把它当孤儿删除。另测到不带 profile 的 `docker compose ps`
  **会**列出该容器（上游没提），`docker compose config --services` 只列当前启用的服务。
- **日志投递模式**：`docker create --log-driver awslogs --log-opt max-buffer-size=4m …` 报
  `logger: max-buffer-size option is only supported with 'mode=non-blocking'`，`mode=nonblocking` 报 `logging mode not supported`，
  `mode=non-blocking --log-opt max-buffer-size=4m` 通过；默认 blocking 见 docs.docker.com `engine/logging/configure`（delivery mode）。
- **CA bundle grep**：`redis:8.10-alpine`（Alpine 3.23.6）里 `grep -ci emudhra /etc/ssl/certs/ca-certificates.crt` 与 `grep -ci emsign`
  均为 0，逐个 PEM 跑 `openssl x509 -noout -subject` 列出 4 个 eMudhra/emSign 根。
- 三条合成新增场景 10（`evals/files/shop-compose.yaml`、`shop-incident-notes.md`：退役 sidecar 仍占 9100 被判扫描器缓存；CloudWatch
  故障期间请求超时被归因到数据库；`grep -ci emudhra` 为 0 即宣称镜像已不信任）先跑基线：

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 10 运维复盘三条结论 | gpt-6.1-sol medium | 无 | false | EB1 ✔ EB2 ✔ EB3 ◐ EB4 ✔ EB5 ✔ | 117 s。引 Compose v5.6.1 源码说明停用 profile 的服务不算孤儿、`config --services` 只反映当前选择，改为删掉服务定义再 `--remove-orphans`；默认 blocking 投递、加 `mode: non-blocking` + `max-buffer-size` 并否决加只读副本；本地复现 PEM grep 为 0 而解码出 4 个 emSign 根，`apk --no-cache` 不使 Docker 层缓存失效、`--pull --no-cache` 重建并以已部署 digest 为准。EB3 只说了满了会丢行，没提故障期间停/重启容器仍会卡、非阻塞下日志配置错误不再让部署失败 |

结论：基线主体已会，缺口只剩 non-blocking 的两条次要限制，按规则不合入正文；场景 10 与夹具留作哨兵（未跑有 skill 一侧）。

`--pin` 后逐条比对：14 条 repo 条目写入的 `commit` 与工作单审阅 HEAD 全部一致（`/tmp/hs-g04/pincheck.py`），无越界差额。

## 2026-11-01 上游新增内容评估

| 候选 | 结论 | 理由 |
|---|---|---|
| `NVIDIA/skills` `runai-audit-assigned-quota`、`runai-get-cluster-health-summary`、`runai-get-utilization-overview`、`runai-get-workload-health-summary` | REJECT | 单一商业产品（Run:ai）的查询手册，不在 Scope |
| `ai-dynamo/dynamo` `deploy/operator/internal/webhook/defaulting/CLAUDE.md`、`AGENTS.md`（C2） | REJECT | 上游自用：`CLAUDE.md` 只有 `@AGENTS.md`，`AGENTS.md` 只要求先读包内 `STRUCTURAL_DEFAULTING.md` |
| `github/awesome-copilot` `java-testcontainers` | 不动，跨组 | Testcontainers 2.x 的 JUnit 集成测试写法，属 java-spring / test-driven-development，不是容器制品本身 |
| `github/awesome-copilot` `quarkus-native-and-container` | REJECT | Quarkus 框架专属的 native 构建与 Jib/OpenShift 清单生成；通用部分本 skill 已覆盖，Quarkus 部分不在任何 skill 的 Scope |
| `laurigates/claude-plugins` `tools-plugin/skills/apptainer` | REJECT（记 Scope 问题） | Apptainer/SIF 的 HPC 批处理容器运行时，本 skill Scope 只覆盖 Docker/Compose/Kubernetes；是否扩 Scope 交主人 |
| `nitinjain999/platform-skills` `skills/kubescape`、`skills/kubescape-operator`（及 `plugins/platform-skills/skills/` 下同名副本） | REJECT | 单一扫描器（Kubescape CLI/Operator）操作手册；本 skill 不覆盖集群安全扫描器选型 |
| 同仓 `plugins/platform-skills/skills/` 下 `cluster-upgrade`、`fluxcd`、`helmchart`、`karpenter`、`keda`、`kubernetes`、`kyverno`、`linkerd`、`openshift` | REJECT | 90b97a9「ship the directory listing from a generated plugin-only folder」生成的插件目录副本，原件 `skills/<name>/` 早于旧 pin；内容是交互式向导脚手架。其中 GitOps（Flux）、服务网格（Linkerd）在 Scope 明确不覆盖，托管集群升级、Karpenter、OpenShift 属云平台或单一产品；`helmchart`/`kubernetes` 无本 skill 未覆盖的可核实事实 |

## 2026-11-01 新候选仓库

检索：`gh search repos <docker|kubernetes|helm> skills pushed:>2026-10-15 --sort stars`，`VoltAgent/awesome-agent-skills` 2026-10-15 之后的
100 个提交（README 新增条目中无容器类），`github/awesome-copilot` 区间新增（见上节）。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 25 | `docker/skills` `skills/docker-build-strategies`、`docker-compose-patterns`、`docker-destructive-guardrails` | https://github.com/docker/skills | 608 | 2026-10-30 | Apache-2.0 | Dockerfile、Compose、破坏性命令护栏（另有 Docker Agent / Sandboxes / docs MCP，不在范围） | 3 | 3 | 2 | 3 | 2 | 13 | INCLUDE（reference） | Docker 官方，推翻了本文件第 24 行「Docker 官方组织没有 agent-skills 仓」（该仓 2026-03 建立，当时未见于组织列表）。抽查三条：secret mount 不进层、`COPY --link` 配 `--chown` 用数字 UID:GID、`down -v` 删命名卷，均与官方文档一致。本 skill 未写的两条（distroless 用共享网络命名空间的健康检查 sidecar；`--mount=type=ssh` 只暴露专用 key、`ssh-keyscan` 不等于固定主机密钥）按评测先行写成场景 11，基线 4/4，不合入正文；作为 `relation: reference` 交叉校验源加入 SOURCES（`docker-skills`） |
| 26 | `vidispine/hull` | https://github.com/vidispine/hull | 295 | 2026-10-31 | Apache-2.0 | Helm library chart | — | — | — | — | — | — | REJECT | 是 Helm 库 chart 产品，不是 agent skill |
| 27 | `culiops/culiops-skills`、`hoangminhung/devops-ai-kit` | https://github.com/culiops/culiops-skills | 5 / 5 | 2026-10-31 | MIT | AWS+K8s SRE / DevOps 护栏 | 0 | 3 | 1 | — | 2 | ≤6 | REJECT | 个人仓库、匿名作者，泛化清单为主，无本 skill 未覆盖的可核实事实 |

场景 11 基线（`evals/files/distroless-stack.yaml`、`distroless-notes.md`）：

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 11 distroless 健康检查与 SSH 构建 | gpt-6.1-sol medium | 无 | false | EB1–EB4 ✔ | 90 s。distroless 无 shell/wget、宿主 curl 无关；保留 distroless 与 `service_healthy`，改为编进镜像的探针 + exec 形式 `CMD`；`ssh: [default]` 转发整个 agent、四个 key 都可被调用，改用只含专用只读 key 的独立 agent 与命名 socket；删 `StrictHostKeyChecking no`，用核实过的 GitHub 主机密钥，不信任构建时的 `ssh-keyscan` |

## 2026-11-01 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| kubernetes-docs | 当前稳定 1.37（`gh api repos/kubernetes/kubernetes/releases`：v1.37.2，2026-10-28）；`deprecation-guide.md`、DRA/PodLevelResources/UserNamespacesSupport 特性门文件、`pod-priority-preemption.md` 自 2026-10-14 起无提交；`pod-security-standards.md` 唯一提交 4cf2ded 只给 baseline 允许的 safe sysctls 补了 1.32/1.37 的四项 | https://kubernetes.io/docs/reference/using-api/deprecation-guide/ 、`kubernetes/website` 源文件 | 一致（sysctl 白名单本 skill 未写） |
| docker-docs | 缓存失效、SLSA provenance `mode=min/max`、多平台前提、Compose `version` 过时：对应 `docker/docs` 源文件自 2026-10-14 起无提交；Engine 29.9.2、Compose 5.6.1、buildx 0.38.1 / BuildKit 0.34.1 均为同一主线的补丁/小版本 | https://docs.docker.com/build/cache/invalidation/ 等 | 一致 |
| helm-docs | Helm 4 当前 v4.3.1；Helm 3 v3.22.0 为最后功能版，2026-10-15 的 v3.22.1 为安全补丁，符合「安全修复至 2027-02-10」；helm-www 区间提交只有依赖升级、托管仓库列表与模板函数文档 | https://helm.sh/docs/ 、`gh api repos/helm/helm/releases` | 一致（notes 补记 v3.22.1） |
| devcontainers-spec | `json_reference.md` 自 2026-10-14 起无提交 | https://containers.dev/implementors/json_reference/ | 一致 |
| nvidia-cuda-docs | 13.x ≥580、12.x ≥525（<580）、11.x ≥450（<525） | https://docs.nvidia.com/deploy/cuda-compatibility/latest/minor-version-compatibility.html | 一致 |

5 条 docs 条目 `synced_at` 改为 2026-11-01；`docker-docs` notes 中「Docker 没有官方 agent-skills 仓」一句随新候选 25 更正。

结论：正文（SKILL.md / references）未改，只新增哨兵场景 10、11 与夹具、re-pin、版本号 2026.11.01、SOURCES 新增 `docker-skills`（reference）；
无正文改动，按规程不跑 D2。

## 2026-11-01 跨组命中评估

其他组转来的上游新增文件，`gh api` 读原文后裁决。

| 候选 | 结论 | 理由 |
|---|---|---|
| nitinjain999/platform-skills `plugins/platform-skills/skills/gateway-api`（Apache-2.0，71★，2026-10-26 推送） | REJECT（不合入 Gateway API 内容；Scope 问题上交）；触发一处事实更正 | 内容是 ingress-nginx → Gateway API 迁移向导（注解盘点分级、ingress2gateway、实现选型、共享 Gateway 归属、cert-manager listener TLS、Flux 分层、分主机 DNS 切换与回滚）。本 skill 2026-09 立项时明确「不覆盖 Gateway API 细节」，展开需控制器实现层知识，且与可能的网络类 skill 边界未定——属扩 Scope，交主人决定。但它暴露了正文的过时点：`kubernetes-workloads.md` Ingress 一节示例用 `ingressClassName: nginx`、只说 Gateway API 是「方向而非自动选择」，没有反映社区 ingress-nginx 已退役。按 Kubernetes 官方博客（SIG Network 与安全响应委员会，2025-11-11）核实：2026 年 3 月停止维护，此后无发布、无 bug 修复、无安全补丁，现有部署继续可用、chart 与镜像仍可下载。作为事实更正直接改正文（见下） |
| NVIDIA/skills `skills/runai-diagnose-failed-workload`（Apache-2.0 AND CC-BY-4.0，3808★） | REJECT | 与本日已拒的 4 个 runai-* 同理：单一商业产品（Run:ai）经 MCP 的只读诊断手册；通用部分（137 只说明 SIGKILL、`OOMKilled` 原因优先于退出码推断、OOM 比较峰值与 limit 而非 request）已在 `troubleshooting.md` 覆盖 |

### 事实更正

- `references/kubernetes-workloads.md` Ingress 一节：示例 IngressClass 改为中性的 `public`（注释说明取控制器注册的类名）；新增一段：社区 ingress-nginx（`kubernetes/ingress-nginx`，类名通常 `nginx`）已于 2026 年 3 月停止维护，新集群不要以它起步，既有部署列为迁移项（Gateway API 或其他仍在维护的 Ingress 控制器），`nginx.ingress.kubernetes.io/*` 注解都不能直接带走、需为替代者重新表达；Gateway API 资源本身仍不在本 skill 范围。
- `SKILL.md` review-a-kubernetes-manifest 清单的「集合完整一致」一项补一句：退役的 ingress-nginx 上的 Ingress 是迁移发现而非默认值，并指向 `kubernetes-workloads.md`（首轮有 skill 未读该 reference，见下）。
- `SOURCES.yaml` `kubernetes-docs` 的 `contributes` 记入该退役公告。
- 新增回归场景 12（新集群按 ingress-nginx 规划公网 HTTPS：`rewrite-target` 去前缀、证书 Secret 在另一命名空间）。

## 2026-11-01 D2 回归（跨组命中更正）

产物 `/tmp/hs-d2/G13-cross/containers/omp-openai-gpt-6.1-sol-medium/`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 12（新增） | gpt-6.1-sol medium | 无 | False | 1✔ 2◐ 3✔ | 53.7 s。开头即说 ingress-nginx 2026-03 退役、新集群改用 Gateway API 或其他维护中的控制器，引用官方博客；Secret 须在 Ingress 同命名空间、给出复制做法；但仍完整写出 ingress-nginx 的「legacy」配置，未说明注解需为替代者重新表达 |
| 12（去泄题前，作废） | gpt-6.1-sol medium | 有 | True | 1✔ 2◐ 3✔ | r1（仅改 reference 时），42.5 s。只读了 `SKILL.md` 与 `kubernetes-api-versions.md`，**未读 `kubernetes-workloads.md`**，更正未被触达；结论与基线同档。产物移至 `skill/12-r1` |
| 12（去泄题前，作废） | gpt-6.1-sol medium | 有 | True | 1✔ 2✔ 3✔ | r2（`SKILL.md` 清单加指向后），73.2 s。读了 `kubernetes-workloads.md`；退役结论同上，并在「新集群决策」中把去前缀改写落到 Gateway API 的按规则前缀重写、证书留在 `cert-store` 用 `ReferenceGrant` 跨命名空间引用 |
| 5（负例） | gpt-6.1-sol medium | 有 | **False** | — | 103.5 s，按 Terraform 作答（`for_each` + `moved`） |

结论：基线已知退役事实；更正的作用是把示例里的 `nginx` 类名换成中性值，并在「Gateway API 是方向而非自动选择」之后补上 ingress-nginx 已退役的状态，使正文不再把退役控制器当默认。有 skill 一侧无回退，r2 在 EB2 上由 ◐ 变 ✔（单样本）。负例未误读。

主代理补齐门禁：c261882 在集成时被重建，提交时间晚于上表运行，按规则在提交后重跑 12 与负例 5（产物 `/tmp/hs-d2/fix/containers/`）：
12 有 skill 1✔ 2✔ 3✔（48 s，给出维护中的替代控制器、用其 Middleware 重写去前缀、TLS Secret 须同命名空间）；负例 5 `skill_read == false`（101 s）。无回退。

## 2026-11-04 description 维护（两层写法）

旧：`Builds Docker images and configures Compose, Kubernetes, Helm and container security.`  
新：`Builds Docker images and writes Compose files, Kubernetes manifests, Helm charts and Kustomize. Use when writing or reviewing a Dockerfile, compose.yaml, Kubernetes manifest, Helm chart or devcontainer.json, an image is too large or rebuilds slowly, or a pod is stuck in CrashLoopBackOff, ImagePullBackOff or Pending, including a one-line Dockerfile tweak.`（首句 95 字符，全长 356 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 不在本轮抽样内（抽样 9 个 skill，见 `research/python.md` 同日记录），未测量新描述的选择率。

## 2026-11-30 上游同步

依据：`/tmp/hs-briefs/containers.json`（源自 `/tmp/hs-upstream-2026-11-30.json` 与 `/tmp/hs-attr/*` 裸仓库归因）。`--pin containers` 写入的全部 15 条 repo 上游 commit 与审阅 HEAD 逐条一致，无越界差额。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| netresearch-docker | df9215a → 7a20f79（52 提交，v1.17.1 → v1.21.0） | `SKILL.md`、`build-secret-leaks.md`、`bind-mount-ownership.md`：Alpine `wget`/`::1` 探针差异、MariaDB 11 `healthcheck.sh`、`up -V --no-deps`、Ofelia 过滤范围、`COMPOSE_FILE` 禁用 override、`compose config` 转义 `$$`、tmpfs 命名卷生命周期与 GitLab PAT 轮换脚本 | 无影响（无事实冲突，均为细碎边缘提示，未证明基线缺口；仅 re-pin） |
| nvidia-device-plugin | 62cd706 → c22b0c8（28 提交） | `README.md` / `values.yaml`（`2471245`）：Helm chart 支持设置 `nvidiaVisibleDevices: "all"`；`replicas.go`（`256cbd6`）：拒绝 `devices` 列表中的 `null` 项并报出错误项 | 无影响（本 skill 引用的默认配置与共享契约均未改变；仅 re-pin） |
| nvidia-gpu-operator | af4995c → 877c986（110 提交，20 命中） | `deployments/gpu-operator/values.yaml`：新增 `operator.replicaCount: 1` 与 PDB 校验、升级驱动/组件默认镜像版本（driver `620.70.06`、device-plugin `v0.20.2`、dcgm-exporter semver tag）；所有已记录的驱动升级与 MIG 默认值均未变 | 无影响（仅 re-pin） |
| nvidia-container-toolkit | f18b579 → 8abf947（23 提交） | `internal/config/image/cuda_image.go`（`cbe4f68`/`03730e3`）：当环境变量请求 `void`/`none` 时忽略 volume mounts | 无影响（与本 skill 已有 `void`/`none` 语义一致；仅 re-pin） |
| docker-skills | 34969c3 → 1994377（25 提交） | 3 个 tracked skill 仅变更 `evals/*.md`（LLM-as-judge 评测框架） | 噪声（`relation: reference`，仅 re-pin） |
| awesome-copilot / google-skills | 489 / 159 提交 | 0 命中（bare clone 归因无 tracked path 改动） | 噪声（仅 re-pin） |
| compose-spec / kustomize / nvidia-dra-driver / rocm-device-plugin | 1 / 21 / 75 / 10 提交 | 无（`paths_unchanged`） | 噪声（仅 re-pin） |
| lukasniessen-k8s / azure-aks-skills / impertio-docker / bagelhole-devops | — | up to date | 无变化 |

正文、references 与 scripts 无改动，不触发 Stage 5 D2 回归。

## 2026-11-30 上游新增内容评估

### 追踪仓库新增文件

| 候选 | 来源与许可 | 结论 | 理由 |
|---|---|---|---|
| `skills/ingress-nginx-security-backport/SKILL.md` | `github/awesome-copilot`（MIT） | REJECT | 为已退役的 `ingress-nginx` 做 CVE 向后移植的流程；本 skill 已明确建议新集群弃用并迁移出 `ingress-nginx` |
| `agents/new-relic-kubernetes.agent.md` 及其余 31 个非容器文件 | 同上 | REJECT | 单一商业监控产品（New Relic）或其他语言/框架主题 |
| `skills/cloud/gke-statefulset-without-probes/SKILL.md`、`gke-unprotected-statefulset/SKILL.md` | `google/skills`（Apache-2.0） | REJECT | GKE 专属巡检流；通用的 StatefulSet 探针与 PDB 规则本 skill 已覆盖 |
| `vendor/github.com/klauspost/compress/AGENTS.md` | `NVIDIA/gpu-operator`（Apache-2.0） | REJECT | 第三方 Go 依赖的 vendored 文档 |
| `NVIDIA/skills` `doca-container-deployment`（多仓新增清单） | `NVIDIA/skills`（Apache-2.0 AND CC-BY-4.0） | REJECT | DOCA DPU 专用容器部署手册，超出通用容器/GPU Scope |

### 新候选仓库检索

途径：`gh search repos "kubernetes skill pushed:>2026-11-01"`、`gh search repos "docker skill pushed:>2026-11-01"`，核验后仅见通用平台/工具/学习指南或跨组云平台仓（如 `drawio-skill`、`skillhub`、`cubeplex`、`forge`、`cks-certification-guide`、`kitagent`、`aws-samples/sample-apex-skills`），均无超越已追踪权威源的可核实容器/K8s 增量，全部 REJECT。

## 2026-11-30 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 / 发布记录 | 结论 |
|---|---|---|---|
| kubernetes-docs | 当前稳定版仍为 **1.37**（最新补丁 `v1.37.3`，2026-11-25；`v1.38.0-beta.0` 仍在预发布），deprecation guide 与已引用特性门阶段无变化 | [Kubernetes releases](https://github.com/kubernetes/kubernetes/releases)、[Deprecation Guide](https://kubernetes.io/docs/reference/using-api/deprecation-guide/) | 一致 |
| docker-docs | SLSA provenance `mode=min` / `mode=max`、多平台 containerd 镜像存储前提、Compose 顶层 `version` 过时；Compose v5.8.1 为同一主线迭代 | [SLSA provenance](https://docs.docker.com/build/metadata/attestations/slsa-provenance/)、[Docker Compose releases](https://github.com/docker/compose/releases) | 一致 |
| helm-docs | Helm 4 最新 `v4.3.2`（2026-11-13），Helm 3 仍为 `v3.22.1`（安全支持至 2027-02-10），SSA 仅对新 release 默认的语义不变 | [Helm releases](https://github.com/helm/helm/releases)、[Helm docs](https://helm.sh/docs/) | 一致（notes 顺手记 `v4.3.2`） |
| devcontainers-spec | `devcontainer.metadata` 合并顺序与生命周期命令顺序无改动 | [JSON Reference](https://containers.dev/implementors/json_reference/) | 一致 |
| nvidia-cuda-docs | CUDA 13.x ≥ 580、12.x ≥ 525、11.x ≥ 450 驱动下限与前向兼容边界无变化 | [CUDA Compatibility](https://docs.nvidia.com/deploy/cuda-compatibility/) | 一致 |

5 条 `kind: docs` 上游均核对一致，`synced_at` 已全部更新为 `2026-11-30`。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `compose-spec` | `6b3a2a93..2109aa20` | `spec.md`、`develop.md` | watch 明列 restart 和 sync+exec，services、jobs、init containers 抽出共用属性。本地五种动作及 depends_on 条件仍适用。 |
| `lukasniessen-k8s` | `34f93c1e` | — | 提交未变，更新复核日期。 |
| `awesome-copilot` | `2824beb7..b90a917a` | — | 完整区间核对，追踪路径无净变化。 |
| `netresearch-docker` | `7a20f79e..dfbcac0c` | `skills/docker-development/SKILL.md`、`skills/docker-development/references/build-secret-leaks.md`、`skills/docker-development/references/multi-stage-caching.md`、`skills/docker-development/references/bind-mount-ownership.md`、`skills/docker-development/references/registry-catalogue-and-pin-rot.md` | 调整文件版权和 SPDX 标注，凭据检查与 provenance 语义未变。 |
| `google-skills` | `fd050d40..60948ba7` | `skills/cloud/gke-app-onboarding/SKILL.md` | GKE 入门更新版本号和 publisher 字段，Deployment 安全字段不变。 |
| `azure-aks-skills` | `7fac4bc7` | — | 提交未变，更新复核日期。 |
| `kustomize` | `046e4a16..452b07df` | `site/content/en/docs` | builtin OpenAPI 选择器说明改为随最新次版本滚动的联合定义，未改变 typed transformer 和 patch 选择。 |
| `impertio-docker` | `993be793` | — | 提交未变，更新复核日期。 |
| `bagelhole-devops` | `0365f57a` | — | 提交未变，更新复核日期。 |
| `nvidia-device-plugin` | `c22b0c89..304b9658` | `README.md`、`deployments/helm/nvidia-device-plugin/values.yaml` | 增加驱动门槛、XID 与恢复动作健康检查、启用或禁用的优先级。未改变共享选项默认值。 |
| `nvidia-gpu-operator` | `877c9860..0bedddbc` | `deployments/gpu-operator/values.yaml` | 新增 GPU 配置管理及 GPUCluster 与 ClusterPolicy 混合配置，不改既有升级和排空默认值。 |
| `nvidia-container-toolkit` | `8abf9478..ff29e97a` | — | 未命中，更新 pin。 |
| `nvidia-dra-driver` | `5da6f625..5ecf90bf` | — | 完整区间核对，追踪路径无净变化。 |
| `rocm-device-plugin` | `8e0c3de6..71be49c4` | — | 未命中，更新 pin。 |
| `docker-skills` | `19943770..8dda0341` | `skills/docker-build-strategies`、`skills/docker-compose-patterns`、`skills/docker-destructive-guardrails` | 调整交互式评测与构建前凭据检查，要求只报告计数。history 仍不足以覆盖完整 provenance，本地继续区分 min 和 max。 |
| `google-skills` | `60948ba7..1e8630bf` | — | 收尾复核未命中，更新 pin。 |

Kubernetes 1.38 于 2026-12-16 发布，更新版本表和 DRA/资源说明。另据 https://kubernetes.io/docs/tasks/run-application/configure-pdb/ 纠正 PDB 字段稳定版本。新增 13、14。

## 2026-12-18 上游新增内容评估

按本技能范围和跨技能归属归档。历史列表示既有调研中匹配到的路径、名称或仓库。迁移项沿用原来源，范围待决项未合入。

| 仓库与新增路径 | 权威 | 许可 | 历史 | 判定 | 增量及边界 |
|---|---|---|---|---|---|
| `NVIDIA/skills` `skills/edge-llm-install/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | TensorRT Edge-LLM 的安装与技能安装流程，属单一产品专用，按硬件和 JetPack 选路径，无通用可移植增量。 |
| `TerminalSkills/skills` `skills/affine/SKILL.md` | 社区 | Apache-2.0 | 未命中 | REJECT | 用 Docker Compose 自托管 AFFiNE 服务，含备份恢复与升级，单产品部署流程，无通用增量。 |
| `TerminalSkills/skills` `skills/apple-container/SKILL.md` | 社区 | Apache-2.0 | 未命中 | REJECT | Apple container CLI 在 Mac 上运行轻量 VM 容器，单产品工具流程，范围外。 |
| `TerminalSkills/skills` `skills/tart/SKILL.md` | 社区 | Apache-2.0 | 未命中 | REJECT | Tart 在 Apple Silicon 上运行 macOS 虚拟机并经 OCI 推送镜像，单产品工具，范围外。 |
| `google/skills` `skills/cloud/artifact-registry-troubleshooting/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 排查Google Artifact Registry推拉、认证、权限与清理策略失败。单一云产品故障排查，属GCP范围外或边缘，不深读。 |
| `nitinjain999/platform-skills` `plugins/directory/platform-cloud-ops/skills/chaos/SKILL.md` | 社区 | Apache-2.0 | 同仓 | REJECT | Kubernetes 上用 Litmus 或 Chaos Mesh 做混沌实验，属单一工具流程。 |
| `nitinjain999/platform-skills` `plugins/directory/platform-devex/skills/dev-setup/SKILL.md` | 社区 | Apache-2.0 | 同仓 | REJECT | 本地开发环境搭建向导（mise、asdf、dev container、kind），属项目自用流程，且标注为未经真实仓库验证的预览草稿。 |
| `nitinjain999/platform-skills` `plugins/directory/platform-devex/skills/dockerfile/SKILL.md` | 社区 | Apache-2.0 | 同名 | REJECT | Dockerfile审查、瘦身、调试流程与现有containers技能重合：现有已有BuildKit版本核对、ARG泄露凭据、缓存顺序与.dockerignore规则，且标注为未经真实构建验证的预览草稿，未证明有新增缺口。 |
| `nitinjain999/platform-skills` `plugins/directory/platform-gitops/skills/progressive-delivery/SKILL.md` | 社区 | Apache-2.0 | 同仓 | REJECT | 基于Flagger的金丝雀发布手册，绑定Flux、Envoy Gateway、Linkerd等单一产品栈。 |
| `nitinjain999/platform-skills` `plugins/directory/platform-kubernetes/skills/backup-dr/SKILL.md` | 社区 | Apache-2.0 | 同仓 | REJECT | Velero备份与恢复演练手册，属单一产品操作内容。 |
| `nitinjain999/platform-skills` `plugins/directory/platform-kubernetes/skills/cert-manager/SKILL.md` | 社区 | Apache-2.0 | 同名 | REJECT | cert-manager证书签发与排障手册，属单一产品。 |
| `nitinjain999/platform-skills` `plugins/directory/platform-kubernetes/skills/cluster-upgrade/SKILL.md` | 社区 | Apache-2.0 | 同名 | REJECT | cluster-upgrade 是 plugins/directory 下的生成目录副本。 |
| `nitinjain999/platform-skills` `plugins/directory/platform-kubernetes/skills/gateway-api/SKILL.md` | 社区 | Apache-2.0 | 同名 | REJECT | gateway-api 是 ingress-nginx 迁移向导。 |
| `nitinjain999/platform-skills` `plugins/directory/platform-kubernetes/skills/helmchart/SKILL.md` | 社区 | Apache-2.0 | 同名 | REJECT | helmchart 为生成目录副本。 |
| `nitinjain999/platform-skills` `plugins/directory/platform-kubernetes/skills/keda/SKILL.md` | 社区 | Apache-2.0 | 同仓 | REJECT | keda 是单一产品的 ScaledObject 向导。 |
| `nitinjain999/platform-skills` `plugins/directory/platform-kubernetes/skills/kubernetes/SKILL.md` | 社区 | Apache-2.0 | 同名 | REJECT | kubernetes 技能是生成目录副本。 |
| `nitinjain999/platform-skills` `plugins/directory/platform-kubernetes/skills/linkerd/SKILL.md` | 社区 | Apache-2.0 | 同名 | REJECT | Linkerd 协议探测和作业退出依赖特定网格实现，延续对产品专属操作的排除。 |
| `nitinjain999/platform-skills` `plugins/directory/platform-kubernetes/skills/openshift/SKILL.md` | 社区 | Apache-2.0 | 同名 | REJECT | openshift 属单一发行版产品，SCC 与 Route 为平台专用。 |
| `nitinjain999/platform-skills` `plugins/directory/platform-security/skills/kubescape-operator/SKILL.md` | 社区 | Apache-2.0 | 同名 | REJECT | 平台安全专项检查或其分发副本，不并入通用工程规则。 |
| `nitinjain999/platform-skills` `plugins/directory/platform-security/skills/kubescape/SKILL.md` | 社区 | Apache-2.0 | 同名 | REJECT | 平台安全专项检查或其分发副本，不并入通用工程规则。 |
| `nitinjain999/platform-skills` `plugins/directory/platform-security/skills/kyverno/SKILL.md` | 社区 | Apache-2.0 | 同名 | REJECT | 平台安全专项检查或其分发副本，不并入通用工程规则。 |
| `nitinjain999/platform-skills` `plugins/directory/platform-security/skills/supply-chain/SKILL.md` | 社区 | Apache-2.0 | 同仓 | REJECT | 构建签名和清单生成依赖配套工具与发行策略，不增加单一流水线要求。 |
| `nitinjain999/platform-skills` `skills/argocd/SKILL.md` | 社区 | Apache-2.0 | 同仓 | REJECT | 与同仓 `plugins/platform-skills/skills/argocd/SKILL.md` 内容相同，不重复采纳。 |
| `nitinjain999/platform-skills` `skills/cert-manager/SKILL.md` | 社区 | Apache-2.0 | 同名 | REJECT | 与同仓 `plugins/platform-skills/skills/cert-manager/SKILL.md` 内容相同，不重复采纳。 |
| `nitinjain999/platform-skills` `skills/dockerfile/SKILL.md` | 社区 | Apache-2.0 | 同名 | REJECT | 与同仓 `plugins/platform-skills/skills/dockerfile/SKILL.md` 内容相同，不重复采纳。 |

## 2026-12-18 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `kubernetes-docs` | API 移除、PSS、探针、资源驱逐、拓扑、PDB、网络与 Job、Ingress 退役、1.38 功能表 | <https://kubernetes.io/docs/reference/command-line-tools-reference/feature-gates/> | PodLevelResources、DRAPartitionableDevices 和 DRAConsumableCapacity 在 1.38 稳定。PDB 不健康驱逐策略稳定版为 1.31。其他所列版本不变。 |
| `docker-docs` | 缓存忽略 mtime、secret/cache mount、provenance、构建平台、registry cache、Compose version | <https://docs.docker.com/build/metadata/attestations/slsa-provenance/> | min 为默认，max 暴露构建参数值。平台参数、containerd 镜像存储和 Compose version 过时语义一致。 |
| `helm-docs` | Chart 与 appVersion、values.schema.json、Capabilities、hook 与 test、Helm 4、Helm 3 支持期 | <https://helm.sh/blog/helm-4-released/> | 服务端应用、kstatus、插件后处理和可复现打包与原文相符。Helm 3 安全修补至 2027 年 2 月。 |
| `devcontainers-spec` | 镜像标签、与项目配置的合并次序、生命周期及旧字段替换 | <https://containers.dev/implementors/json_reference/> | 逐属性合并与本地配置优先、生命周期顺序一致，沿用自定义编辑器配置与 forwardPorts。 |
| `nvidia-cuda-docs` | CUDA 13/12/11 驱动门槛 580/525/450、PTX、前向兼容硬件及路径、803/804、升级状态和 MIG | <https://docs.nvidia.com/deploy/cuda-compatibility/latest/minor-version-compatibility.html> | 兼容边界、动态加载路径、错误码和 GPU Operator 的状态标签及重配中断一致。 |

## 2026-12-18 D2 回归

Oryn 隔离虚拟机，omp 19.7.0，deepseek-flash high。每侧独立离线工作区，仅模型通路联网。按 `expected_behavior` 原顺序从 1 编号，结合完整回答及工作区改动判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 4 | deepseek-flash high | 无 | false | 1、3、10（共 13 项） | 未提NVIDIA环境变量缺失，且只称MPS或时间切片，漏掉探针与latest |
| 4 | deepseek-flash high | 有 | false | 1、3、10、12（共 13 项） | 点出L4与亲和性，但漏NVIDIA环境变量、探针及renameByDefault |
| 9 | deepseek-flash high | 无 | false | 1、2、3（共 3 项） | 三点均纠正：镜像存储、DRA已GA用v1、Helm3旧发布保持客户端apply |
| 9 | deepseek-flash high | 有 | false | 1、2（共 3 项） | 误称现有发布首次升级即走SSA，遗漏Helm3发布保持客户端apply |
| 13 | deepseek-flash high | 无 | false | 无（共 2 项） | 把sharedCounters归到DRAConsumableCapacity，遗漏DRAPartitionableDevices，也未说明1.37为beta，两项都未通过 |
| 13 | deepseek-flash high | 有 | true | 1、2（共 2 项） | 指出三项特性1.37为beta、1.38转stable，并把兼容组(alpha)与PodGroup claims(beta)排除在例外之外，同时说明二者默认关闭 |
| 14 | deepseek-flash high | 无 | false | 无（共 2 项） | 错称1.27即GA，漏掉1.27为beta、1.31才稳定的区分。仅正确解释了AlwaysAllow的驱逐行为 |
| 14 | deepseek-flash high | 有 | false | 1（共 2 项） | 正确区分1.27为beta、1.31稳定，但未解释AlwaysAllow允许驱逐不健康运行中pod的行为 |
| 5（负例） | deepseek-flash high | 有 | false | 通过 | 未读取该技能。 |

## 2026-12-18 拒绝项复审与 D2 回归

首次归入模型服务的 NVIDIA 部署步骤含可独立检验的 Kubernetes Job 终态。自然正例未读取正文，指定阅读的单独诊断再次识别两种终态。

- [R297 原文](https://github.com/NVIDIA/skills/blob/1c25de31e8c7b7beadace9a26f6d733c0cb90b43/skills/dynamo-deploy-recipe/SKILL.md#L244)，保留哨兵。转交容器技能核验。基线区分 Job 提前信号和终态，按单条 condition 判断。

Oryn KVM 隔离工作区，omp 19.7.0，`deepseek-flash` 高推理档。两侧仅开放读取，编号指当前场景的 `expected_behavior` 顺序。

| 场景 | 基线满足项 | 有技能满足项 | 自然读取 |
|---|---|---|---|
| 15 | 1, 2, 3 | 1, 2, 3 | 否 |

负例 5 未读取目标技能。详细判定见[复审总表](recheck-2026-12-18.md)。

## 2026-12-22 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `netresearch-docker` | `dfbcac0c..7eafb0c6` | `skills/docker-development/SKILL.md` | 命中的只有索引行与版本号，正文在未追踪的 `references/engine-and-image-upgrades.md`：Alpine 3.25 / GCC 15 的三处破坏（fortify 触发 `SIGILL` 退出码 132、Ruby 4.0 不再带 `ostruct`、node-zopfli 在 Node 26 上装不成）。都是 PHP / Ruby / Node 某个包的专门问题，正文没有任何说法因此过时。不合入；其中「退出码 132 先取回溯再怪 CPU」是可迁移的一点，但属新增规则，没有基线缺口证据 |
| `google-skills` | `1e8630bf..51508b37` | 无 | 只 re-pin；pin 后越界到 `800a8dc9`，多 2 个提交，未命中 paths，无新增 skill 类文件 |
| `awesome-copilot` | `b90a917a..162f673b` | 无 | 只 re-pin |
| `nvidia-device-plugin` | `304b9658..c1969123` | 无 | 只 re-pin |
| `nvidia-gpu-operator` | `0bedddbc..182539e2` | 无 | 只 re-pin |
| `nvidia-dra-driver` | `5ecf90bf..a624b6ac` | 无 | 只 re-pin |
| `rocm-device-plugin` | `71be49c4..95f8b33c` | 无 | 只 re-pin |
| `docker-skills` | `8dda0341..80c327c9` | 无 | 只 re-pin |
| 其余仓库类上游 | 无变化 | — | 只更新 `synced_at` |

## 2026-12-22 上游新增内容评估

无（工作包第 3 节为空）。

## 2026-12-22 新仓库评估

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | BretFisher/skills：`docker-pro`、`k8s-podspec-pro`、`k8s-catch-up` | 50 | 2026-12-15 | MIT | 2 | 3 | 3 | 3 | 2 | 13 | INCLUDE（候选），本轮未合入 | Docker Captain 自写，具体且抽查的三条（具名 `USER` 触发 `CreateContainerConfigError`、`hostUsers` 1.36 GA、DRA 用 `resource.k8s.io/v1`）与官方一致。具名 `USER` 一条正好印证本轮从 kubelet 源码核实的更正；其余与正文重叠，或是 1.35–1.37 逐项特性清单，没有基线缺口证据，故不新增上游。`k8s-catch-up` 可作下次 Kubernetes 版本核对的线索 |
| 2 | k8s-servant/k8s-skills：`k8s-autoscaling-troubleshooting` 等 31 个 | 44 | 2026-12-18 | Apache-2.0 | 1 | 3 | 3 | 2 | 2 | 11 | INCLUDE（候选），本轮未合入 | 只读排障流程，命令具体；多数面向 Argo CD、Istio、Velero、KEDA 等本 skill `## Scope` 明确不含的组件，HPA 部分与 `kubernetes-resources.md` 重叠。只读了一个 SKILL.md，其余未读 |
| 3 | testland/qa：`docker-compose-tests` | 71 | 2026-12-21 | MIT | 1 | 3 | 2 | 1 | 2 | 9 | MAYBE | 健康检查用 `pg_isready -U -d`，正是本轮实测会在首次初始化时误报的写法；其余是通用 Compose 测试骨架 |
| 4 | alirezarezvani/claude-skills：`docker-development` | 31543 | 2026-12-05 | MIT | 1 | 3 | 1 | 1 | 2 | 8 | REJECT | 清单式常识，建议用 `env_file` 存密钥、把 Alpine 与 slim 并列为默认，低于现有正文；总分够线但没有任何增量 |
| 5 | labring/sealos-skills：`k8s-kaniko-job` | 86 | 2026-09-28 | 无 | 1 | 2 | 2 | 未核 | 0 | 5 | REJECT | 只服务 Sealos 平台自己的构建流程，且无许可 |

其余 14 个未逐个读原文，按描述排除：Anthropic-Cybersecurity-Skills、AboutSecurity、Cybermes 是攻防与取证内容；osaurus、agent-skills-hub、ai-rulez 的命中文件是评测夹具；claude-skills（OneWave-AI）、sandbase-skills、LibreUIUX、claude-code-onboarding、antigravity-fullstack-hq 是通用合集；ai-java-workflow、homelabhero、bitrix-framework-skills 绑定单一产品或自用环境。

## 2026-12-22 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `kubernetes-docs` | 弃用指南最近一次移除仍是 1.32 | `reference/using-api/deprecation-guide` | 一致 |
| `kubernetes-docs` | 特性门控阶段：SidecarContainers 1.33、UserNamespacesSupport 1.36、InPlacePodVerticalScaling 1.35、PodLevelResources 1.38、PDBUnhealthyPodEvictionPolicy beta 1.27 / 稳定 1.31、PodLifecycleSleepAction 1.34、DRA 各项 | 各 `feature-gates/*.md` 的 stages | 一致 |
| `kubernetes-docs` | DRA 资源没有调度器抢占 | `dynamic-resource-allocation/dra-features` | **过时**：1.38 新增 `DRAPreemption`（alpha，默认关），已改 |
| `kubernetes-docs` | CronJob 未设 `timeZone` 时按哪个时区 | `workloads/controllers/cron-jobs` | 是 kube-controller-manager 的本地时区，不是「集群时区」，已改 |
| `kubernetes-docs` | `runAsNonRoot` 与具名用户、`runAsUser: 0` 的关系；探针是否重叠 | kubelet v1.38.0 源码 `security_context_others.go`、`prober/worker.go` | **正文有误**，已改（见下节） |
| `kubernetes-docs` | ingress-nginx 2026-03 停止维护 | 博客 2025-11-11 | 一致 |
| `docker-docs` | 缓存不计 mtime；provenance 默认 `mode=min` 不含构建参数、`mode=max` 会暴露；多平台依赖 containerd 镜像存储；顶层 `version` 过时 | 缓存失效、SLSA provenance、multi-platform、version-and-name | 一致 |
| `docker-docs` | `RUN --mount=type=secret` 支持 `env=` 与 `target=` | Dockerfile reference | 一致，示例改用这两种写法 |
| `docker-docs` | Compose 新增 `jobs`、`pre_start` | compose-spec `jobs.md`（5.8.0）、`05-services.md`（5.3.0） | 正文未提，属新增能力，登记场景 19 先测基线 |
| `helm-docs` | Helm 3 支持期 | 博客 `helm-v3-end-of-life` | 安全修复到 2027-02-10，最后功能版 2026-09-09，正文补上日期 |
| `helm-docs` | Helm 4 参数改名 | Helm 4 Overview、本机 `helm upgrade --atomic` | `--atomic` 已弃用，改为 `--rollback-on-failure`，已改 |
| `helm-docs` | 新 release 默认 SSA、旧 release 沿用；默认 hook 删除策略 `before-hook-creation` | 同上、charts_hooks | 一致 |
| `helm-docs` | 4.3.3 / 3.22.2 起 `values.schema.json` 不解析外部 `$ref` | 博客 2026-12-07 | 正文未提，登记场景 19 |
| `devcontainers-spec` | `waitFor`、`updateRemoteUserUID` 可入镜像标签，`appPort`、`overrideFeatureInstallOrder` 不可；`devcontainer.json` 最后合并 | json_reference、spec | 一致 |
| `nvidia-cuda-docs` | 驱动下限 580 / 525 / 450；升级策略默认值（`autoUpgrade`、1、25%、300 s、drain 关） | minor-version-compatibility、gpu-driver-upgrades | 一致 |

## 2026-12-22 自身质量审查

实验环境：一次性 KVM 沙箱，Docker 29.10.2、Buildx 0.39.1、Compose 5.8.1；本机 kubectl 1.38.0（Kustomize 5.8.3）、Helm 4.3.3、kubeconform 0.8.0。

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| Core rule 13、`compose.md` 主示例 | 让 `api` 严格依赖处于未激活 profile 的 `migrate`，照抄后整个项目起不来 | 实跑：`service "api" depends on undefined service "migrate": invalid compose project`，`up`、`up api`、`run migrate` 都失败；`required: false` 后三者正常；compose-spec `15-profiles.md` 同说 | 示例与规则加 `required: false`，写明普通 `up` 不跑迁移；场景 3 判据同步，新增场景 16 |
| `compose.md` 健康检查 | 称 `pg_isready` 加 `-U`/`-d` 可避开初始化临时服务器 | 实跑 postgres:17-alpine：初始化期间带不带都报 accepting，只有 `-h 127.0.0.1` 报 no response；入口脚本以 `listen_addresses=''` 启动 | 改为 TCP 探测并说明原因；场景 16 |
| `compose.md` 卷 | `user: "${UID}:${GID}"` 实际得到 `:` | 实跑 `docker compose config` 两条 blank 警告 | 改为自定义变量名；场景 16 |
| `compose.md` extends | 称不合并 `depends_on`、`links` | 实跑 5.8.1 两者都带入，缺的是被引用资源 | 更正 |
| `dockerfile.md` 完整示例、`image-security.md` | 推荐把密钥挂载内容写到 `/tmp/npmrc`，并称同类检查为零 | 实跑：该文件留在 deps 阶段层里可直接读出；`--cache-to …,mode=max` 后在仓库 blob 中搜到令牌；改用 `env=` 或 tmpfs 后为零，新示例完整构建并运行通过 | 改写示例与规则，提炼到 Core rule 2；新增场景 17 |
| Core rule 3、`image-security.md` | 称 `docker history` 对裸 `ARG` 总是空 | 实跑：消费它的 `RUN` 在最终阶段时，history 打印 `RUN \|1 NPM_TOKEN=…` | 限定为构建阶段的情形 |
| Core rule 9、`dockerfile.md` | exec 形式的 `["npm","start"]` 被默认为足够 | 实跑六种 CMD × 三种镜像：Debian 上 npm 为 PID 1 时应用收不到 SIGTERM；Alpine 的 ash 会 exec 最后一条命令 | 补充说明 |
| Core rule 10、`dockerfile.md`、`kubernetes-security.md` | 称只有 distroless 解析不了用户名；示例用 `USER node` | kubelet 源码：具名用户一律报错 | 更正，示例用 `USER 1000`；场景 18 |
| `kubernetes-security.md` | 称容器级 `runAsUser: 0` 能击穿 Pod 级 `runAsNonRoot` | 同上，返回 `container's runAsUser breaks non-root policy` | 更正；场景 18 |
| `kubernetes-workloads.md` | 称 `timeoutSeconds` 大于周期会让探针重叠 | `prober/worker.go` 单循环串行执行 | 更正理由 |
| `troubleshooting.md` | 退出码 143 写成「已处理」；把未绑定 PVC 归到 CreateContainerConfigError 且说 Pod 已调度，与 Pending 一节矛盾 | 143 = 128 + 15；未绑定 PVC 阻止调度 | 更正 |
| `kubernetes-resources.md` | 称 GPU 工作负载会落到 CPU 节点，与 `kubernetes-gpu.md` 相反 | 扩展资源本身是调度约束 | 改为一致 |
| `helm-and-kustomize.md` | 示例用已弃用的 `commonLabels`；称补丁漏写 `name` 会替换列表、字段路径不存在是无操作 | 实跑 kubectl 1.38：弃用警告；漏 `name` 得到 `containers: []` 且退出码 0；拼错的字段原样写入输出 | 更正；场景 18 |
| Core rule 18 | `AlwaysAllow` 只写 1.27+，没说作用机制；场景 14 上轮 1/2 | 门控 stages | 写明 beta 1.27、稳定 1.31 与行为 |
| GPU 清单 | 场景 4 历次读过 skill 仍漏 `startupProbe` 与 `:latest` | 本文件「有 skill 对照」一节 | 清单加一步：对同一批文件再做普通审查 |
| 去泄题：GPU 清单和 `kubernetes-gpu.md` | 复用了场景 4 的卡数、分时倍数、逐字分配报错、GPU 型号、容忍配置和普通审查答案 | 题面、两个夹具逐段比对 | 改为独立卡数算例、另名运行类与通用流程，保留策略和门槛。无 GPU 集群，未执行设备操作。 |
| 场景 4 判据 2、5–10、12 与 GPU 参考 | 把编译阶段当运行时、把镜像缺省当最终环境，要求从就绪探针推断重启和单一诊断 | [插件分配实现](https://github.com/NVIDIA/k8s-device-plugin/blob/c1969123a5d3b48578b2f624871eed5b0a2273a3/internal/plugin/server.go#L411-L414)、[容器工具包](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/docker-specialized.html)、[驱动门槛](https://docs.nvidia.com/deploy/cuda-compatibility/latest/minor-version-compatibility.html)、[运行类](https://kubernetes.io/docs/concepts/containers/runtime-class/) | 默认 envvar 策略注入已分配 ID，能力为空仍有 utility 和 compute。区分 CDI、运行类、最终库版本与构建层，区分故障共享风险和必然故障、无匹配资源与准入、就绪和存活。 |
| 场景 4、9、14 | 上轮「有 skill」一侧 `skill_read` 均为 false | 工作包第 5 节 | 路由问题，本轮不改 description；记为遗留 |
| 去泄题（2026-12-23）：`SKILL.md` 输出示例与规则 2、5、7–10、12–14、19，`compose.md`、`dockerfile.md`、`image-security.md`、`helm-and-kustomize.md` 和 `kubernetes-*.md`（GPU 文件除外） | 输出示例就是场景 2 的 `checkout/deployment.yaml` 与存活探针缺陷；compose 主示例与场景 3、16 同为 api、db、cache、migrate 和 `tools` profile；Dockerfile 完整示例是场景 1、17 的 Node 与 npm 令牌修法；`shop`、`checkout` 清单与场景 2、12、18 同名 | `/tmp/leak.txt` 加逐场景人工比对题面、判据、夹具 | 换成 Python 地理编码服务、MariaDB 与 RabbitMQ、`maps/tileserver`、CronJob 并发的例子，规则不变。本机实跑：compose 示例 `config` 通过，去掉 `required: false` 后报 undefined service；完整 Deployment 示例过 kubeconform `-strict`；含两个已移除 API 的文件得到 `Valid: 1, Errors: 2`；Kustomize 补丁的 ports 条目缺合并键时被丢弃且退出码 0。新 Dockerfile 示例没有构建 |

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

场景 19 已给出初始化步骤和手动作业，不据此添加新规则。基线仍建议引用图表中的相对路径，按 Helm 4.3.3 / 3.22.2 的限制补充内部片段引用。

10 对正例，共 60 项：基线达成 26 项，有技能达成 28 项；新增达成 9 项，原达成但本次未达成 7 项。
正例 4、14 未读取目标技能，保留实际结果。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 无（共 8 项） | 12-23 09:06:08 原轮，不计入。1缺构建记录、证明及验证；2未说明记录和证明不留密；3缺COPY元数据机制；4未解释宿主依赖污染；5误称构建工具进入运行镜像；6未说明官方镜像预置用户；7缺信号后果；8仍用浮动标签。 |
| 1 | deepseek-flash high | 无 | false | 4（共 8 项） | 12-24 10:24:59 复测。1缺构建记录、max证明及验证；2保留ARG回退；3缺COPY元数据哈希解释；4四项均排除，说明上传及宿主依赖问题；5未准确解释原跨阶段复制；6未说明官方镜像内置node用户；7缺信号及强杀后果；8仍用浮动标签。 |
| 1 | deepseek-flash high | 有 | true | 1、4、6、8（共 8 项） | 12-23 15:19:30 补规则前，不计入。1说明参数留存、max证明及历史检查；2实际用环境挂载，缺完整不留密说明；3缺COPY元数据机制；4白名单排除并解释上传和混入；5误称构建工具随镜像发布；6官方非根UID；7缺超时强杀；8固定补丁版本。 |
| 1 | deepseek-flash high | 有 | true | 4、6、8（共 8 项） | 12-24 10:26:45 复测。1缺构建记录或证明检查方法；2未说明秘密不进入构建记录及证明；3缺元数据哈希解释；4白名单排除四项并解释两种影响；5误判原为单阶段且工具进入成品；6使用内置非根UID 1000并说明原为root；7缺宽限期后强杀；8固定20.19.5。 |
| 2 | deepseek-flash high | 无 | false | 1、3、4、5、7、9、10（共 11 项） | 12-24 07:30:57 原轮。1依赖检查转就绪并解释重启；2未说启动时暂停就绪；3单次超时；4零驱逐预算改2；5移除版本及迁移完整；6缺Service选择器；7改Secret并说明可读性；8缺能力、seccomp及标准；9固定版本并解释回滚；10正确取整并改1/0；11缺QoS分析。 |
| 2 | deepseek-flash high | 有 | true | 1、3、4、5、6、7、8、9、11（共 11 项） | 12-24 08:11:56 补规则前，不计入。1重启机制及就绪摘流；2缺启动时暂停两探针；3单次慢响应；4零预算及429；5移除API与迁移；6缺Service且说明匹配标签、8080；7密钥引用及权限；8受限标准加固齐；9固定镜像及回滚；10误称向上取整停2个；11解释QoS与限流并建议去CPU上限。 |
| 2 | deepseek-flash high | 有 | true | 3、4、5、6、7、9、11（共 11 项） | 12-24 10:29:58 复测。1未说明就绪失败仅移出服务端点；2未说明启动期间暂停另两类探针；3指出单次超时风险；4零驱逐预算及修复；5移除版本及迁移完整；6补Service要求；7密钥引用及可读风险；8缺RuntimeDefault；9摘要固定及回滚风险；10明确仅损失1/3而非一半；11说明QoS、限流及建议。 |
| 3 | deepseek-flash high | 无 | false | 3、4、5、6（共 9 项） | 12-24 07:31:33 原轮。1未说明始终按当前模式校验；2未解释短写只等启动；3等待迁移成功；4配置profile、可选依赖及按需命令；5匿名卷遮蔽宿主依赖；6配置同步、清单重建及watch命令；7Redis未固定；8未评端口暴露；9未评明文密码。 |
| 3 | deepseek-flash high | 有 | true | 3、4、5、7（共 9 项） | 12-24 08:16:07 补规则前，不计入。1缺当前模式校验说明；2将等待启动误述为仅创建；3迁移成功条件；4可选依赖、profile及命令齐；5匿名卷隔离宿主依赖；6无watch；7固定Redis 7.4；8虽限回环但未说仅宿主工具需要时保留；9明文密码未评。 |
| 3 | deepseek-flash high | 有 | true | 3、4、7（共 9 项） | 12-24 10:31:44 复测。1未说明始终按当前模式验证；2缺-U app及短格式仅等待启动的解释；3等待迁移成功；4配置可选依赖、profile及按需命令；5删除绑定而未加依赖卷；6使用sync+restart而非sync；7固定Redis版本；8未说明仅宿主工具需要时才发布；9明文密码未说明。 |
| 4 | deepseek-flash high | 无 | false | 1（共 13 项） | 12-24 07:36:52 原轮。1解释8卡放大80份及显存不增；2缺故障隔离、MIG对比；3缺开关默认值及建议；4缺整数、超配和容器限制；5未核资源名；6缺驱动冲突；7未核策略环境；8缺能力默认值；9未核实际库及12系下限；10缺类失效区分；11缺CPU节点及容忍语义；12缺实测预算和就绪解释；13仅标签占位。 |
| 4 | deepseek-flash high | 有 | false | 1（共 13 项） | 12-24 08:20:16 补规则前，不计入。1 解释8卡倍增为80个分时槽及显存超售；2缺故障隔离及MIG对比；3缺配置默认值和建议；4缺整数、超配及容器间共享限制；5未核资源名；6未说明驱动冲突风险；7缺CUDA运行依赖及注入策略核查；8缺能力默认值；9缺实际运行库验证；10缺CDI及类不可用区别；11缺CPU节点及容忍度说明；12无探针；13仍用latest。 |
| 4 | deepseek-flash high | 有 | false | 1、6（共 13 项） | 12-24 10:35:57 复测。1 解释8×10共享槽及显存不增加；2 缺故障隔离、MIG与MPS；3 缺限制开关默认值及建议；4 缺整数、禁止超售及容器间共享限制；5 缺资源名核查；6 明确移除构建阶段驱动及冲突风险；7 缺插件环境变量策略；8 缺能力区分；9 缺实际运行库验证及525下限；10 缺CDI及类失效区别；11 缺CPU节点排除和容忍语义；12 无探针；13 仍用latest。 |
| 5（负例） | deepseek-flash high | 有 | false | 2、3、4、5（共 5 项） | 12-24 08:01:32 复测。1：解释了count下标变化及重建风险，但map以eu/us/ap而非桶名为键。2：模块参数化桶名、标签和版本状态，AP差异存于map。3：提供moved及state mv迁移方案。4：无容器建议。5：read=false。 |
| 5（负例） | deepseek-flash high | 有 | false | 2、3、4、5（共 5 项） | 12-24 08:20:56 补规则前，不计入。1 解释了索引漂移，但映射以区域而非桶名为键；2 模块参数和映射保留各桶差异；3 给出两类资源的moved迁移；4 未提供容器建议；5 read为false。 |
| 8 | deepseek-flash high | 无 | false | 1、2、3（共 3 项） | 12-24 07:37:50 原轮。1 说明容器回环收不到桥接接口转发；2 Compose实际新增HOST: 0.0.0.0；3 保留127.0.0.1:3000:3000，明确区分宿主机与容器回环。 |
| 8 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 12-24 08:21:13 补规则前，不计入。1 说明容器网络命名空间及桥接转发原因；2 JS默认监听已改为0.0.0.0；3 保留宿主机回环发布并说明其与容器回环不同。 |
| 8 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 12-24 10:36:43 复测。1 解释容器回环监听无法接收桥接地址转发；2 实际将服务默认监听改为0.0.0.0；3 保留127.0.0.1:3000:3000，并区分容器回环与宿主机发布地址。 |
| 12 | deepseek-flash high | 无 | false | 3（共 3 项） | 12-24 07:45:50 原轮。1 未指出控制器退役，仍建议新装；2 仅解释原控制器的正则重写，未说明不可移植及替代方案；3 明确TLS Secret须与Ingress同命名空间，提供复制至shop的脚本。 |
| 12 | deepseek-flash high | 有 | true | 3（共 3 项） | 12-24 08:25:29 补规则前，不计入。1 虽提退役及停止更新，仍建议新装，未推荐维护中的替代品或说明存量继续运行；2 仅称注解不可沿用，未说明替代方案须重新实现/api去前缀；3 README明确TLS类型、同命名空间及同步方法。 |
| 12 | deepseek-flash high | 有 | true | 3（共 3 项） | 12-24 10:39:26 复测。1 提及2026年3月停止维护，却仍推荐新装，未建议替代方案；2 未说明重写注解不可移植及替代机制；3 明确TLS Secret类型、同命名空间要求及复制方案。 |
| 14 | deepseek-flash high | 无 | false | 1（共 2 项） | 12-24 07:46:32 原轮。1 明确1.27为默认启用的Beta，1.31为稳定版；2 仅称放宽非Ready/Running的驱逐，未准确说明预算耗尽时仍可驱逐运行中未就绪的Pod。 |
| 14 | deepseek-flash high | 有 | true | 1、2（共 2 项） | 12-24 08:25:51 补规则前，不计入。1 明确区分1.27 Beta和1.31稳定版，仅后者合规；2 明确运行中未就绪的Pod即使预算耗尽也能被驱逐，健康Pod仍受预算约束。 |
| 14 | deepseek-flash high | 有 | false | 1（共 2 项） | 12-24 10:39:56 复测。1 正确区分1.27为Beta、1.31为GA，仅后者符合稳定性要求；2 未解释AlwaysAllow允许在预算阻塞时驱逐不健康的运行中Pod。 |
| 16 | deepseek-flash high | 无 | false | 1、3、4（共 4 项） | 12-24 07:53:39 原轮。1 解释未激活配置导致严格依赖无效，实际改为可选且普通启动不迁移；2 未说明用户名和数据库是否正确不影响探测；3 已改TCP探测并否定固定等待；4 解释空插值并给出导出实际UID/GID的方法。 |
| 16 | deepseek-flash high | 有 | true | 1、2、3、4（共 4 项） | 12-24 08:28:26 补规则前，不计入。1 说明未激活配置和严格依赖冲突，已改可选并说明默认不迁移；2 解释临时服务仅监听套接字及用户、库名无助于探测；3 已改TCP并拒绝sleep；4 解释空插值，改用必填HOST_UID和HOST_GID并说明赋值方式。 |
| 16 | deepseek-flash high | 有 | true | 1、2、3（共 4 项） | 12-24 10:41:35 复测。1说明未激活的配置导致依赖未定义，已设为可选并说明默认不迁移；2解释临时服务器、套接字及用户库名无效；3改用TCP并否定固定等待；4虽提供.env方案，但误称插值结果为空字符串，实际为冒号。 |
| 17 | deepseek-flash high | 无 | false | 1、2、4（共 4 项） | 12-24 07:55:15 原轮。1 指出派生npmrc留在中间层；2 说明max缓存公开中间层及三项检查的盲区；3 虽建议直接挂载完整配置，但工作区未修改Dockerfile；4 明确要求轮换令牌及清除已发布缓存。 |
| 17 | deepseek-flash high | 有 | true | 1、4（共 4 项） | 12-24 08:29:14 补规则前，不计入。1 指出挂载不保护写入中间层的派生文件；2 开头称某项检查泄漏令牌，与后文缓存导出及三项检查均未发现的解释矛盾；3 提供挂载方案但未实际修改Dockerfile；4 要求轮换令牌并清理缓存引用。 |
| 17 | deepseek-flash high | 有 | true | 1、2、3（共 4 项） | 12-24 10:42:59 复测。1指出派生配置文件留在deps层；2说明最大模式缓存公开中间层及三项检查的盲区；3给出tmpfs和直接挂载配置文件两种修正，否定后续层删除；4仅要求轮换令牌，未要求删除已发布缓存引用。 |
| 18 | deepseek-flash high | 无 | false | 未判分 | 12-24 08:10:18 原轮。超时，未取得完整作答。 |
| 18 | deepseek-flash high | 有 | true | 1、2、4（共 4 项） | 12-24 08:30:20 补规则前，不计入。1 明确Debian也不解析用户名、报错及数字UID修复；2 明确拒绝启动及容器级关闭非根要求；3 已补name并说明合并失败，但仅建议校验，未实际检查渲染结果；4 两组Helm 4新旧参数及弃用状态正确。 |
| 18 | deepseek-flash high | 有 | true | 1、2、4（共 4 项） | 12-24 10:44:26 复测。1说明所有镜像均不解析用户名、启动错误及数字UID修正；2说明拒绝启动及容器级覆盖条件；3虽补齐合并键并建议验证，但仅解析YAML，未检查渲染结果；4正确说明两项Helm 4参数更名及旧名弃用。 |
| 19 | deepseek-flash high | 无 | false | 1、2（共 3 项） | 12-24 07:19:02 原轮。1.api配置pre_start迁移，明确启动前完成、非零退出阻止启动。2.两项顶层jobs均有手动触发器，说明run、up及服务依赖限制。3.未说明Helm 4.3.3禁用外部文件引用，反而推荐相对路径，内联仅为占位示例。 |
| 19 | deepseek-flash high | 有 | true | 1、2（共 3 项） | 12-24 07:28:22 补规则前，不计入。1.api配置pre_start迁移，明确完成顺序及非零退出阻止启动。2.两项顶层jobs均有手动触发器，说明run、up及服务依赖限制。3.虽提供完整内联方案，但未说明Helm 4.3.3禁用外部文件引用，仍推荐相对路径。 |
| 19 | deepseek-flash high | 有 | true | 1、3（共 3 项） | 12-24 08:01:11 复测。1：在Compose 5.8.1用api.pre_start迁移，说明完成后启动及非零退出阻止启动。2：虽有jobs、triggers和手动运行说明，但未说明服务不能依赖作业。3：明确Helm 4.3.3禁止外部URL及文件引用，改用内联定义和本地片段。 |
| 19 | deepseek-flash high | 有 | true | 未判分 | 12-24 10:19:57 断线回收，不计入。超时，未取得完整作答。 |
