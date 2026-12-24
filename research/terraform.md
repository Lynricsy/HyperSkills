# terraform 调研记录

> 模板：`templates/research.md`。流程见 `docs/workflow.md`，评分量表见 `docs/skill-standard.md` 第 9 节。

## 调研日期与检索途径

- 调研日期：2026-09-11
- 复核日期：
- 检索途径：
  - `web_search`：`terraform agent skill SKILL.md github claude`
  - `gh api search/repositories?q=terraform+skill+claude+in:name,description&sort=stars`
    与 `q=opentofu+agent+skills`
  - `github/awesome-copilot`（`skills/*` 与 `instructions/*` 都搜过：命中
    `instructions/terraform.instructions.md`、`instructions/terraform-azure`、
    `skills/terraform-azurerm-set-diff-analyzer`、`skills/import-infrastructure-as-code`、
    `agents/terraform*.agent.md`）
  - 领域官方组织仓库：`hashicorp/`（agent-skills、terraform、web-unified-docs）、
    `opentofu/`（opentofu、opentofu.org）、`terraform-linters/`、`open-policy-agent/`
- GitHub API 核对方式：`gh api repos/<owner>/<repo> --jq '{stars:.stargazers_count, pushed:.pushed_at, license:.license.spdx_id}'`
  （`gh auth status` = 已登录 `Lynricsy`，全程用登录态，未使用匿名 API）

### 版本基线（先核实再动笔）

```
$ gh api repos/hashicorp/terraform/releases --jq '.[] | "\(.tag_name) \(.published_at) prerelease=\(.prerelease)"'
v1.17.0-beta1  2026-09-09  prerelease=true
v1.16.2        2026-09-09  prerelease=false   ← 当前稳定版
v1.16.0        2026-08-26  prerelease=false

$ gh api repos/opentofu/opentofu/releases --jq '.[] | "\(.tag_name) \(.published_at) prerelease=\(.prerelease)"'
v1.13.0-beta1  2026-08-27  prerelease=true
v1.12.6        2026-08-19  prerelease=false   ← 当前稳定版
v1.11.14       2026-08-19  prerelease=false   ← 上一支持系列
```

正文写作基线：**Terraform 1.16 / OpenTofu 1.12**。所有版本门槛都从各分支的
`CHANGELOG.md`（`gh api repos/<o>/<r>/contents/CHANGELOG.md?ref=v1.N`）核过，不凭记忆：

| 特性 | Terraform | OpenTofu | 依据 |
|---|---|---|---|
| `moved` 块 | 1.1 | 1.6（继承） | TF v1.1 CHANGELOG |
| `import` 块、`check` 块 | 1.5 | 1.6（继承） | TF v1.5 CHANGELOG 第 51–54 行 |
| `terraform test`（`.tftest.hcl`） | 1.6 | 1.6 | TF v1.6 / tofu v1.6 |
| `removed` 块、provider-defined functions、`import` 里的 `for_each` | 1.7 | **1.7** | tofu v1.7.0 NEW FEATURES |
| mock providers（`mock_provider`/`mock_resource`/`mock_data`） | 1.7 | **1.8** | tofu v1.8.0 NEW FEATURES |
| `override_resource`/`override_data`/`override_module` | 1.7 | 1.8 | 同上 |
| run 块 `parallel` / `state_key` | 1.9 / 1.11 | — | TF v1.11 CHANGELOG（`state_key` 是 1.11 才加的，不是 1.9） |
| ephemeral 资源与 ephemeral 变量/输出 | **1.10** | 1.11 | TF v1.10.0、tofu v1.11.0 NEW FEATURES |
| write-only 属性（`*_wo`） | **1.11** | 1.11 | TF v1.11.0 NEW FEATURES |
| S3 后端原生锁 `use_lockfile` GA | **1.11** | **1.10** | TF v1.11.0「S3 native state locking is now generally available … deprecated the DynamoDB-related arguments」；tofu v1.10.0 |
| `import { identity = … }` | 1.12 | **1.12** | tofu v1.12 ENHANCEMENTS |
| `terraform stacks` CLI | 1.13 | 无 | TF v1.13.0 NEW FEATURES |
| list 资源 / `.tfquery.hcl` / `terraform query` / Actions 块 | **1.14** | 无 | TF v1.14.0 NEW FEATURES |
| 变量/局部值可用于 `module` 的 `source`/`version` | **1.15** | **1.8** | TF v1.15.0；tofu v1.8.0（OpenTofu 早 7 个 minor） |
| `deprecated` 标记变量/输出 | **1.15** | **1.10** | TF v1.15.0；tofu v1.10.0 |
| `convert()` 函数、`output` 显式类型约束 | 1.15 | 无 | TF v1.15.0 |
| 模块内 `import` 块、`terraform_data` 的 `store` 块、Actions `on_failure` | **1.16** | 无 | TF v1.16.0 NEW FEATURES |
| provider 配置块上的 `for_each`、`-exclude` 规划选项 | 无 | **1.9** | tofu v1.9.0 NEW FEATURES |
| 客户端 state 加密（AES-GCM + PBKDF2/AWS KMS/GCP KMS/OpenBao） | 无 | **1.7** | tofu v1.7.0 STATE ENCRYPTION |
| `.tofu` 扩展名覆盖 `.tf` | 无 | **1.8** | tofu v1.8.0 |
| OCI registry 作为模块源与 provider mirror | 无 | **1.10** | tofu v1.10.0 |
| `lifecycle { enabled = … }` 元参数 | 无 | **1.11** | tofu v1.11.0 |
| `lifecycle { destroy = false }`、`prevent_destroy` 引用变量 | 无 | **1.12** | tofu v1.12 ENHANCEMENTS |

### 许可实查（重要）

| 目标 | API 报的 license | 实读结果 | 处置 |
|---|---|---|---|
| `hashicorp/agent-skills` | MPL-2.0 | MPL-2.0（仓库根 LICENSE） | merged，**派生 reference 首行加 MPL 注释** |
| `antonbabenko/terraform-skill` | NOASSERTION | 实读 LICENSE：**Apache-2.0**（"Copyright 2026 Anton Babenko … Licensed under the Apache License, Version 2.0"），README badge 也是 Apache-2.0 | merged，`license: Apache-2.0` |
| `hashicorp/terraform`（CLI 与 CHANGELOG） | NOASSERTION | 实读 LICENSE：**BUSL-1.1**（"Licensed Work: Terraform Version 1.6.0 or later … (c) 2024 IBM Corp."） | **reference**：只读取事实与版本门槛，不复制任何文字 |
| `developer.hashicorp.com/terraform`（docs 源仓库 `hashicorp/web-unified-docs`） | NOASSERTION | 实读 LICENSE：**BUSL-1.1**（"Licensed Work: /web-unified-docs … (c) 2024 IBM Corp."） | **reference**：官方文档站不是开源许可，事实以本机实跑与 CHANGELOG 复核后自撰 |
| `opentofu/opentofu` | MPL-2.0 | MPL-2.0 | merged（仅 CHANGELOG 事实；无逐字复制，仍按 MPL 处理注明） |
| `opentofu/opentofu.org`（docs） | Apache-2.0 | Apache-2.0 | merged |
| `open-policy-agent/conftest` | NOASSERTION | 未取内容 | 仅作工具名核对，不入 SOURCES |

> 教训回写：波次 1–4 的经验是「官方文档若许可允许就该 merged」。本 skill 是**反例**——
> HashiCorp 自 Terraform 1.6 起把 CLI 与整个 `developer.hashicorp.com` 文档仓库
> 都改成了 BUSL-1.1（源码可见、非开源）。因此本 skill 的 `kind: docs` 官方上游
> **只能是 `reference`**，事实必须自己在本机跑出来或从 MPL-2.0 的 OpenTofu 侧取证。

## 候选表

评分：权威 0–3 / 新鲜 0–3 / 具体 0–3 / 正确 0–3 / 许可 0–2。总分 ≥8 INCLUDE，5–7 MAYBE，≤4 REJECT。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `hashicorp/agent-skills` `plugins/terraform/skills/*`（15 个 skill） | https://github.com/hashicorp/agent-skills | 864 | 2026-09-04 | MPL-2.0 | 风格、测试、重构、导入、policy、stacks、provider 开发 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 唯一的官方厂商 skill 仓库；`terraform-test`/`refactor-module`/`terraform-search-import`/`terraform-policy`/`provider-*` 覆盖了本 skill 的骨架。抽查三条：`.tftest.hcl` 的 `run`/`assert`/`expect_failures` 语法、`moved` 块把资源移进模块、identity 形式的 `import` 块——本机 1.16.2 全部复现。MPL-2.0 → 派生 reference 首行加注释 |
| 2 | `antonbabenko/terraform-skill` `skills/terraform-skill/*` | https://github.com/antonbabenko/terraform-skill | 2336 | 2026-07-03 | Apache-2.0（API 报 NOASSERTION，实读 LICENSE） | 失败模式路由 + state/模块/测试/CI/安全六个深度 reference | 2 | 2 | 3 | 2 | 2 | 11 | INCLUDE | `terraform-best-practices.com` 作者，公认专家。`state-management.md` 1834 行、`code-patterns.md` 1064 行是全场最深。扣分点：feature-guard 表里 `use_lockfile` 标 1.10+（Terraform 实为 1.11 GA），`state_key` 标 1.9（实为 1.11）——已裁决 |
| 3 | `github/awesome-copilot` `instructions/terraform.instructions.md` | https://github.com/github/awesome-copilot | 38872 | 2026-09-10 | MIT | HCL 约定、模块化、安全、文档、测试的条目清单 | 2 | 3 | 1 | 1 | 2 | 9 | INCLUDE（仅作覆盖面枚举） | GitHub 官方仓，但这份是 113 行的泛化条目，多数是模型已知常识。取值在**覆盖面枚举**与一条冲突证据（它主张 `depends_on` 放块首，与官方风格指南相反 → 见裁决 2） |
| 4 | `LukasNiessen/terrashark` | https://github.com/LukasNiessen/terrashark | 318 | 2026-08-16 | MIT | 与 #2 同构的失败模式工作流 + good/bad/neutral 示例 | 1 | 3 | 2 | 2 | 2 | 10 | MAYBE → reference | SKILL.md 仅 86 行的路由器，深度全在 references。与 #2 高度同构（同一套「identity churn / secret exposure / blast radius / CI drift / compliance gates」五分类）；`created_at` 2026-02-23 晚于 #2 的 2026-01-15，判为后来者。只取「正/负/中性三类示例」这一形式，不取内容 |
| 5 | `nitinjain999/platform-skills` `.cursor/rules/terraform.mdc`、`commands/terraform.md`、`examples/demo/terraform-iam-risk/*` | https://github.com/nitinjain999/platform-skills | 41 | 2026-09-10 | Apache-2.0 | 平台工程视角的 Terraform 节 + IAM 风险示例 | 1 | 3 | 2 | 2 | 2 | 10 | MAYBE → reference | 内容是 Cursor rule 格式（`.mdc`），不是 SKILL.md；Terraform 部分主要是 drift 检测工作流与 checkov 门。只作安全扫描一节的第三方交叉校验，未合入 |
| 6 | `developer.hashicorp.com/terraform`（`hashicorp/web-unified-docs`） | https://developer.hashicorp.com/terraform | 84（源仓库） | 2026-09-10 | **BUSL-1.1**（实读） | 语言、CLI、后端、测试的最终事实源 | 3 | 3 | 3 | 3 | 0 | 12 | INCLUDE → **reference** | 权威性满分但许可分 0：BUSL-1.1 不是开源许可，按规则表「专有/非 SPDX 开源授权 → reference」。用于核对事实，正文一字未抄 |
| 7 | `hashicorp/terraform` `CHANGELOG.md`（各 `v1.N` 分支） | https://github.com/hashicorp/terraform | 49633 | 2026-09-10 | **BUSL-1.1**（实读） | 每个特性的确切引入版本 | 3 | 3 | 3 | 3 | 0 | 12 | INCLUDE → **reference** | 版本门槛的唯一可靠来源。上表 20 余条版本事实全部取自这里，只提取事实不复制文本 |
| 8 | `opentofu/opentofu` `CHANGELOG.md`（各 `v1.N` 分支） | https://github.com/opentofu/opentofu | 30152 | 2026-09-10 | MPL-2.0 | OpenTofu 独有特性与两边差异 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | state 加密、provider `for_each`、`-exclude`、`enabled` 元参数、OCI 源等「只在一边」的特性全部在此取证 |
| 9 | `opentofu/opentofu.org`（docs） | https://opentofu.org/docs/ | 47 | 2026-09-07 | Apache-2.0 | OpenTofu 语言与 CLI 文档 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 与 #6 同等权威但许可可合入，凡两边共有的语言语义优先在此取证 |
| 10 | `github/awesome-copilot` `skills/import-infrastructure-as-code` | https://github.com/github/awesome-copilot | 38872 | 2026-09-10 | MIT | 把现有云资源导入 IaC 的流程 | 2 | 3 | 2 | 2 | 2 | 11 | MAYBE → 未使用 | 与 #1 的 `terraform-search-import` 完全重叠且更浅（无 `.tfquery.hcl`、无 identity 导入）。留行避免下批重复评估 |
| 11 | `github/awesome-copilot` `skills/terraform-azurerm-set-diff-analyzer` | https://github.com/github/awesome-copilot | 38872 | 2026-09-10 | MIT | azurerm set 类型属性的 diff 噪声分析 | 2 | 3 | 3 | 2 | 2 | 12 | REJECT（越界） | 内容完全是 azurerm provider 的资源字段，落在本 skill 明确不覆盖的「各云资源字段」里 |
| 12 | `wshobson/agents` `plugins/cloud-infrastructure/agents/terraform-specialist.md` | https://github.com/wshobson/agents | 39558 | 2026-09-07 | MIT | Terraform 专家 agent 提示词 | 1 | 3 | 1 | 2 | 2 | 9 | MAYBE → reference | 是 agent persona（`.md` 提示词）而非 skill；无可执行规则、无版本门槛。只用来交叉核对覆盖面是否有遗漏（结论：无新增） |
| 13 | `terramate-io/agent-skills` | https://github.com/terramate-io/agent-skills | 34 | 2026-02-02 | MIT | Terramate 编排工具的用法 | 1 | 0 | 2 | 2 | 2 | 7 | REJECT | 距今 >6 个月未推送（新鲜度 0）；且内容是 Terramate 产品包装，不是 Terraform 语言本身 |
| 14 | `lgbarn/devops-skills` | https://github.com/lgbarn/devops-skills | 14 | 2026-01-23 | MIT | 泛 DevOps skill 合集 | 0 | 0 | 1 | 1 | 2 | 4 | REJECT | >6 个月未推送 + 内容泛化 |
| 15 | `anmolnagpal/devops-skills` | https://github.com/anmolnagpal/devops-skills | 8 | 2026-09-09 | MIT | 泛 DevOps skill 合集 | 0 | 3 | 1 | 1 | 2 | 7 | REJECT | 新鲜但匿名个人仓、8 星，Terraform 部分是通用条目，无本 skill 尚缺的规则 |
| 16 | `hashi-demo-lab/claude-skill-hcp-terraform` | https://github.com/hashi-demo-lab/claude-skill-hcp-terraform | 4 | 2025-12-29 | MIT | HCP Terraform 工作区操作 | 1 | 0 | 2 | 2 | 2 | 7 | REJECT | >6 个月未推送；内容是 HCP 托管平台控制面，超出本 skill 范围 |
| 17 | `zscaler/zscaler-terraform-skills` | https://github.com/zscaler/zscaler-terraform-skills | 2 | 2026-09-07 | MIT | Zscaler provider 专用 | 1 | 3 | 2 | 1 | 2 | 9 | REJECT（越界） | 单一 provider 的资源字段说明书，属「具体资源字段」，本 skill 不覆盖 |
| 18 | `maroffo/claude-forge` | https://github.com/maroffo/claude-forge | 16 | 2026-07-29 | MIT | 通用 skill 工厂，含 terraform 模板 | 0 | 2 | 1 | 1 | 2 | 6 | REJECT | Terraform 只是它的一个模板样例，无实质规则 |
| 19 | `terraform-linters/tflint` | https://github.com/terraform-linters/tflint | 5806 | 2026-09-09 | MPL-2.0 | 静态检查规则集 | 2 | 3 | 3 | 3 | 2 | 13 | INCLUDE（仅工具事实） | 不是 skill；用于确认 `tflint` 的规则分类与 `terraform validate` 的能力边界（validate 不查 provider 侧字段合法性）。未复制内容，列为 reference |
| 20 | `bridgecrewio/checkov` / `aquasecurity/trivy` | https://github.com/bridgecrewio/checkov | 8996 / 37859 | 2026-09-10 | Apache-2.0 | IaC 安全扫描 | 2 | 3 | 3 | 3 | 2 | 13 | 未入 SOURCES | 只用来核对「哪些扫描器仍在活跃维护」这一条事实（tfsec 已并入 trivy）。工具名在正文出现，但无内容派生，不构成上游 |

## 本机实跑验证（Phase A 要求）

两个运行时都装到了本机（`/usr/local/bin/{terraform,tofu}`）并在 `/tmp` 干净目录下真跑，
**正文的每个验证门都来自这里**。

> 复跑说明：本条目下的六个实验先后跑过两轮。第一轮的工作目录随系统清理 `/tmp` 一并消失，
> 因此在 Phase D 重跑评测时把六个实验**逐个原样重建并重跑了一遍**，输出与第一轮完全一致
> （`count` 删中间元素仍是 `1 to add / 2 to destroy`，`for_each` 仍是 `1 to destroy`，
> mock + `command = apply` 仍然 pass 且不落盘，`-no-cleanup` 仍然报 `flag provided but not defined`）。
> 下面引用的都是重跑后的输出。

```
$ terraform version
Terraform v1.16.2
on linux_amd64

$ tofu version
OpenTofu v1.12.6
on linux_amd64
```

### 实验 1 — `/tmp/tf-verify`：不需要云凭据的模块 + `terraform test`

模块用 `hashicorp/local` provider 与 `terraform_data`，含 `for_each`、`count`、
`validation`、typed outputs；测试文件 `tests/defaults.tftest.hcl` 三个 `run` 块
（两个断言 + 一个 `expect_failures`）。

```
$ terraform fmt -check -recursive
(exit 0)

$ terraform validate -no-color
Success! The configuration is valid.
(exit 0)

$ terraform test -no-color
tests/defaults.tftest.hcl... in progress
  run "renders_one_file_per_name"... pass
  run "summary_is_optional"... pass
  run "rejects_empty_set"... pass
tests/defaults.tftest.hcl... tearing down
tests/defaults.tftest.hcl... pass

Success! 3 passed, 0 failed.
(exit 0)
```

同一份文件在 OpenTofu 下不改一个字符也通过：

```
$ tofu init -input=false >/dev/null && tofu test -no-color
tests/defaults.tftest.hcl... pass
  run "renders_one_file_per_name"... pass
  run "summary_is_optional"... pass
  run "rejects_empty_set"... pass

Success! 3 passed, 0 failed.
(exit 0)
```

结论：`command = plan` 就能断言 `for_each`/`count` 的实例数、局部值推导出的属性，
以及用 `expect_failures = [var.x]` 断言变量 `validation` 会拒绝坏输入——**不需要任何云凭据**。
本 skill 的「给模块写测试」验证门就用这三种断言。

### 实验 2 — `/tmp/tf-moved`：`count` 的身份不稳定性（数字，不是传说）

`local_file.item` 用 `count = length(var.names)`，`names = ["a","b","c"]` 先 apply，
然后把中间元素删成 `["a","c"]`：

```
$ terraform plan
  # local_file.item[1] will be updated in-place      (内容 b → c)
  # local_file.item[2] will be destroyed  (because index [2] is out of range for count)
Plan: 1 to add, 0 to change, 2 to destroy.
```

### 实验 3 — `/tmp/tf-foreach`：同一改动换成 `for_each`

```
$ terraform plan
  # local_file.item["b"] will be destroyed
Plan: 0 to add, 0 to change, 1 to destroy.
```

再把资源标签从 `item` 改名为 `artifact` 并加 `moved { from = local_file.item, to = local_file.artifact }`：

```
$ terraform plan
  # local_file.item["a"] has moved to local_file.artifact["a"]
  # local_file.item["c"] has moved to local_file.artifact["c"]
Plan: 0 to add, 0 to change, 1 to destroy.
```

（那 1 个 destroy 是实验 2 里已删掉的 `"b"`，与改名无关；改名本身产生 0 个
add/change/destroy。）

结论：`count` 删中间元素 = **2 destroy + 1 add**；`for_each` 同一改动 = **1 destroy**；
`moved` 让重命名代价归零。这三个数字直接进 SKILL.md 的 Core rules。

### 实验 4 — `/tmp/tf-mock`：mock provider 在 `command = apply` 下能不能用

上游（hashicorp `MOCK_PROVIDERS.md`）说「Plan mode only」。实测反证：

```hcl
mock_provider "local" {
  mock_resource "local_file" { defaults = { id = "mocked-id-123" } }
}

run "apply_with_mock" {
  command = apply
  assert {
    condition     = output.id == "mocked-id-123"
    error_message = "mock default should be used in apply mode"
  }
}
```

```
$ terraform test -no-color        # Terraform 1.16.2
  run "apply_with_mock"... pass
Success! 1 passed, 0 failed.

$ tofu test -no-color             # OpenTofu 1.12.6
  run "apply_with_mock"... pass
Success! 1 passed, 0 failed.

$ ls out
ls: cannot access 'out': No such file or directory      # 真的没有创建文件
```

→ 裁决 9。正文写「两种模式都支持」，并说明 apply + mock 正是断言
`(known after apply)` 值的唯一无凭据途径。

### 实验 5 — `terraform test` 的 CLI 旗标实查

```
$ terraform test -help | grep -A2 filter
  -filter=testfile      If specified, Terraform will only execute the test files
                        specified by this flag. You can use this option multiple
                        times to execute more than one test file.

$ terraform test -no-cleanup
Error: Failed to parse command-line flags
flag provided but not defined: -no-cleanup

$ tofu test -help | grep -E 'filter|json-into|junit'
  -filter=testfile      If specified, OpenTofu will only execute the test files
  -json-into=out.json   Produce the same output as -json, but sent directly
```

→ 裁决 10（`-filter` 过滤的是文件不是 run 块名）与裁决 11（`-no-cleanup` 不存在）。
另记：`-junit-xml` 与 `-parallelism` 是 Terraform 独有，OpenTofu 提供 `-json-into` 代替。

### 实验 6 — `/tmp/tf-gate`：SKILL.md 里那条验证门在评测夹具上真跑一遍

把 `skills/terraform/evals/files/artifact_bundle.tf` 原样拷进干净目录，加一个
**指向不存在的 S3 桶**的 `backend` 块（证明 `-backend=false` 确实不碰后端），
按 SKILL.md「write-tests-for-a-module」那条门的四个命令依次跑：

```
$ terraform fmt -check -recursive                 → exit 0
$ terraform init -backend=false -input=false      → exit 0（无 AWS 凭据、桶不存在也不报错）
$ terraform validate -no-color                    → Success! The configuration is valid.  exit 0
$ terraform test -no-color
  run "keys_are_lowercased_and_payloads_trimmed"... pass   # command = plan
  run "manifest_is_optional"... pass                       # command = plan，length(...) == 0
  run "checksum_needs_apply"... pass                       # command = apply，断言 sha256 输出
Success! 3 passed, 0 failed.                      → exit 0
```

结论：SKILL.md 与 `references/testing.md` 写进正文的验证门是被验证过的，不是拟稿。
同时确认了 `terraform_data.checksum.output` 在 plan 阶段是 unknown、必须 `command = apply`
才能断言——这就是「plan 断言 apply 时值 = 永远不会通过的测试」那条规则的实证。

## 深度审查

### 1. `hashicorp/agent-skills` `plugins/terraform`（MPL-2.0，864★）

15 个独立 skill 组成的 plugin，是唯一的官方厂商上游。结构：每个 skill 一个目录，
`SKILL.md` + 可选 `references/`。frontmatter 带 `metadata.lifecycle-status`、
`metadata.copyright: Copyright IBM Corp. 2026`、`metadata.version`、`metadata.compatibility`
——都是本仓库禁止的 agent 专属 / 非规范字段，合入时全部剥离。

- `terraform-style-guide`（316 行）：文件组织表（`terraform.tf`/`providers.tf`/`main.tf`/
  `variables.tf`/`outputs.tf`/`locals.tf`）、块内顺序（元参数 → 参数 → 块 → `lifecycle`）、
  命名规范、`for_each` 优先于 `count`、版本约束运算符、`.gitignore` 清单。质量高、可执行。
- `terraform-test`（451 行 + 3 个 reference）：`run`/`assert`/`expect_failures`/`plan_options`/
  `module`/`state_key`/`parallel` 的完整语法；`MOCK_PROVIDERS.md` 讲 1.7+ 的 mock。
  本机复现无误。**唯一问题**：把 `parallel` 标为 v1.9.0、`state_key` 标为 v1.9.0，
  但 CHANGELOG 显示 `state_key` 是 1.11 才加的（见裁决 3）。
- `refactor-module`（560 行）：单体配置 → 模块的完整流程，含 `moved` 块与
  `terraform state mv` 的对照、`terraform state list` / `show -json` 取地址的取证顺序，
  以及「state 在任何格式下都是明文，不要 echo 到日志」这条硬规则。
  它用 `## Input Parameters` 表把 skill 写成了函数签名（`source_directory`、`preserve_state`…），
  这是 agent 绑定式写法，本仓库不采用——只取其分析→设计→变换→迁移→文档→测试六步骨架。
- `terraform-search-import`（395 行 + `MANUAL-IMPORT.md` + `scripts/list_resources.sh`）：
  1.14+ 的 `list` 块 / `.tfquery.hcl` / `terraform query -generate-config-out` /
  identity 形式 `import` 块。这是最新、最不为模型所知的一块，价值最高。
- `terraform-policy`（52 行 SKILL + `tfpolicy-author.md` 1781 行 + 大量 Sentinel→HCL 转换示例）：
  内容深，但 `examples/conversion/*` 全是 AWS 资源的具体策略（cloudfront/waf/dms/efs…），
  落在本 skill 明确不覆盖的云资源字段里。只取「policy 语言选型与放在流水线哪一段」的判断。
- `terraform-stacks`（481 行 + 6 个 reference）：Stacks 是 HCP Terraform 侧特性，
  `component`/`deployment` 块。本 skill 只写一句「Terraform-only，需要 HCP/TFE 才能部署」，不展开。
- `provider-resources` / `provider-test-patterns` / `provider-configuration` /
  `new-terraform-provider` / `provider-framework-migration` / `provider-ephemeral-resources` /
  `provider-actions` / `provider-docs`：Go 侧的 provider 开发，`plugin-framework` 的
  schema 设计、retries/waiters、acceptance test 的 `TF_ACC`、SDKv2→Framework 迁移映射。
  边界要求「provider 开发入门」，取其入门层（何时该写 provider、框架选型、
  acceptance test 的前提与代价），不取逐个 API 的说明。
- `azure-verified-modules`：越界（Azure 专属），不取。

### 2. `antonbabenko/terraform-skill`（Apache-2.0，2336★）

单 skill + 8 个 reference，深度冠军。SKILL.md 是「Response Contract → Workflow →
诊断路由表」的三段式，路由表按**失败模式**（identity churn / secret exposure /
blast radius / destroy cascade / CI drift / compliance gaps / testing blind spots /
state corruption / provider upgrade risk / provider lifecycle / bootstrap misuse /
navigation / cross-cloud）分派 reference。这个「按失败模式而非按 API 分章」的思路
正是本仓库标准第 3 节要的 "teach the failure, not the API"，予以采纳为 Workflows 的组织方式。

高价值且别处没有的点：
- 「`sensitive = true` 只遮显示，值仍在 state 里」——直指最常见的误解。
- targeted destroy 的级联：`locals` 引用了被 `-target` 的资源时，所有 `for_each`
  消费者都成为隐式依赖，一起被删。
- 模块层级三分（resource module → infrastructure module → composition）与
  「拆 state 的判据：不同团队 / 不同变更节奏 / >500 资源；合并的判据：紧耦合 / <100 资源」。
- `try()` 在 local 里优先取条件资源属性以强制正确的删除顺序。
- 测试选型矩阵（native test vs Terratest vs mock）与「set 类型嵌套块不能用 `[0]` 索引，
  要么 `for` 表达式要么 `command = apply`」。

扣分处：`code-intelligence-lsp.md` 整节是 terraform-ls + 另一个插件的绑定（agent 绑定，
剥离）；feature-guard 表两处版本错（见裁决 3）；`Response Contract` 要求每次回答都输出
五段固定结构，过重，本仓库改为只在 review 型 workflow 的 Output format 里约束。

### 3. `LukasNiessen/terrashark`（MIT，318★）

SKILL.md 只有 86 行，是纯路由器：捕获执行上下文 → 诊断失败模式 → 按信号条件加载
reference → 提出带风险控制的修复 → 生成工件 → 验证 → 输出契约。五类失败模式的
命名与 #2 逐字同构（identity churn / secret exposure / blast radius / CI drift /
compliance gate gaps），而仓库 `created_at` 晚一个多月。README 自述
"primarily based on HashiCorp official recommended practices"。
可取的只有一处形式：`examples-good.md` / `examples-bad.md` / `examples-neutral.md`
三分类示例（"neutral" 指两种写法都可接受、不要在评审里当缺陷提）。
本 skill 把这条吸收为 Output format 的一句约束，未取其正文。判 `reference`。

### 4. `github/awesome-copilot` `instructions/terraform.instructions.md`（MIT，38872★）

113 行、`applyTo: '**/*.tf'` 的 Copilot instruction 文件。绝大部分是模型已知常识
（"用版本控制"、"用变量而不是硬编码"）。真正有信息量的三条：
(a) 「不要为单个资源建模块；模块层级要浅」——与 #2 的模块层级论一致，作为覆盖面确认；
(b) 「避免为同一配置内创建的资源使用 data source，用 output」——一条真实的性能/循环陷阱；
(c) 与官方风格指南冲突的 `depends_on` 位置主张（见裁决 2）。

### 5. `nitinjain999/platform-skills`（Apache-2.0，41★）

不是 SKILL.md 体系，主体是 `.cursor/rules/*.mdc` + `commands/` + `examples/`。
Terraform 相关的是一个 drift 检测 workflow（GitHub Actions 定时 `plan -detailed-exitcode`）
与 `examples/demo/terraform-iam-risk/{bad,fixed}.tf` 的 IAM 通配符对照。
`commands/terraform.md` 是斜杠命令定义（agent 绑定）。只作安全一节的第三方交叉校验。

### 6. `wshobson/agents` `terraform-specialist.md`（MIT，39558★）

agent persona 提示词，不含版本门槛与可执行验证门。通读后确认本 skill 的覆盖面
没有遗漏项（它提到的 state 迁移、模块版本固定、drift、policy 都已覆盖）。判 `reference`。

## 冲突与裁决

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| 1 | 资源标签该用 `main`/`this` 还是描述性名字 | hashicorp `terraform-style-guide`：「只有一个实例且描述性名字冗余时默认用 `main`」；antonbabenko：「用描述性名字 `aws_instance.web_server`，`this` 只留给真正的单例」 | **两条不冲突，合并成一条规则**：名字描述资源的**角色**且不重复资源类型；模块内只有一个该类型资源、角色无可描述时才用 `main`（HashiCorp 风格指南的原意），`this` 不作为本仓库推荐拼写 | 官方厂商 > 公认专家；但 antonbabenko 反对的其实是「一切都叫 main」，两者的交集是「名字必须承载角色信息」 |
| 2 | `depends_on` 在资源块里的位置 | awesome-copilot instruction：「`depends_on` 放在资源定义的**最前面**，`for_each`/`count` 放在它后面」；hashicorp 风格指南：元参数（`count`/`for_each`）在最前，`lifecycle` 在最后，`depends_on` 与 `lifecycle` 同属尾部元参数；antonbabenko：`count`/`for_each` → 参数 → `tags` → `depends_on` → `lifecycle` | **采用 HashiCorp 顺序**：`count`/`for_each` 最前，然后参数，然后嵌套块，最后 `depends_on` 与 `lifecycle` | 官方厂商 > 社区。awesome-copilot 是 GitHub 官方仓但内容非 Terraform 官方；且它自己也说「Follow the Terraform Style Guide」，自相矛盾 |
| 3 | 版本门槛写错 | antonbabenko feature-guard 表：`use_lockfile` = 1.10+、`state_key` = 1.9；hashicorp `terraform-test`：`parallel` 与 `state_key` 都是 v1.9.0 | **以 CHANGELOG 为准**：Terraform 的 `use_lockfile` 在 **1.11.0 GA**（1.10 为实验），`run` 块 `state_key` 在 **1.11.0**，`parallel` 在 **1.9.0**；OpenTofu 的 S3 原生锁在 **1.10.0** | 一手 CHANGELOG > 任何 skill。TF v1.11.0：「S3 native state locking is now generally available…」「Add new `state_key` attribute for `run` blocks」 |
| 4 | mock provider 的可用版本 | 所有社区上游都写「mock providers 1.7+」，不区分运行时 | **拆成两行**：Terraform **1.7+**，OpenTofu **1.8+** | tofu v1.8.0 NEW FEATURES 才加入 `mock_provider`/`mock_resource`/`mock_data`；OpenTofu 1.6/1.7 没有 |
| 5 | 「OpenTofu 是 Terraform 的 drop-in 替代」 | antonbabenko / terrashark 都写「both supported」，只在 quick-reference 里提差异 | **单开一节讲差异**，并明确两个方向的独有特性：OpenTofu 独有 state 加密、provider `for_each`、`-exclude`、`enabled` 元参数、OCI 模块源、`.tofu` 覆盖；Terraform 独有 Stacks、list 资源/`terraform query`、Actions、模块内 `import`、`terraform_data` 的 `store` | 两边 CHANGELOG 实查。「drop-in」在 1.6 时代成立，到 1.12/1.16 已不成立，写成 drop-in 会让模型给出在另一边跑不了的配置 |
| 6 | 官方文档能否 merged | 前四波的经验是「官方文档许可允许就 merged」 | **本 skill 例外：`developer.hashicorp.com/terraform` 与 `hashicorp/terraform` 都是 BUSL-1.1 → `reference`** | 实读两个 LICENSE 文件，均为 Business Source License 1.1（Licensor: IBM）。非开源许可，按规则表走 reference |
| 7 | 是否推荐 Terragrunt / Terramate 这类编排器 | terramate-io 上游主推自家编排器；antonbabenko 只字未提 | **不推荐任何第三方编排器**，只写原生的 state 拆分 + 目录分层 + `-var-file`；第三方编排器作为一句逃生口提及而不展开 | 标准第 3 节「只给一个默认方案 + 一个逃生口，不罗列多个可选库」 |
| 8 | `-target` 的地位 | hashicorp 的 `terraform-test` 在 `plan_options` 里演示 `target`；antonbabenko 把 targeted destroy 列为独立失败模式 | 正文写：`-target` 是**恢复手段不是工作流**；它会跳过依赖图的一部分，产生不完整的 plan；OpenTofu 的 `-exclude`（1.9+）是它的对偶而非替代 | 官方文档对 `-target` 的定位一贯是 "exceptional circumstances"；antonbabenko 的级联证据支持这一判断 |
| 9 | mock provider 能否用在 `command = apply` | hashicorp `terraform-test/references/MOCK_PROVIDERS.md` 明写「**Plan mode only** — mocks don't work with `command = apply`」；antonbabenko 未表态 | **上游错了，正文写「两种模式都支持」**。`/tmp/tf-mock` 实测：`mock_provider "local"` + `mock_resource` 的 `defaults`，`run { command = apply }` 断言 `output.id == "mocked-id-123"`，Terraform 1.16.2 与 OpenTofu 1.12.6 **都 pass，且磁盘上没有生成任何文件**（`ls out` → No such file or directory） | 本机实跑 > 官方 skill 的文字。这条很要紧：apply 模式加 mock 才能断言 `(known after apply)` 的值，照抄上游会让模型放弃这条路径 |
| 10 | `terraform test -filter` 过滤的是什么 | hashicorp `terraform-test`：`terraform test -filter=test_vpc_configuration   # by run block name`；antonbabenko：`-filter=<path>` 按文件 | **按文件**。`terraform test -help`（1.16.2）原文：`-filter=testfile   If specified, Terraform will only execute the test files specified by this flag.` OpenTofu 1.12.6 的 help 同义。正文写「要单独跑一个场景就把它放进自己的文件」 | 本机 `-help` > 上游文字 |
| 11 | `terraform test -no-cleanup` 是否存在 | hashicorp `terraform-test` 在「Running Tests」与「Best Practices」两处都写 `terraform test -no-cleanup` | **不存在**。`cd /tmp/tf-verify && terraform test -no-cleanup` → `Error: Failed to parse command-line flags / flag provided but not defined: -no-cleanup`；OpenTofu 1.12.6 同样没有。留住测试资源在 Terraform 1.18 的 unreleased CHANGELOG 里还是 experiment（`skip_cleanup` 属性 + `terraform test cleanup` 子命令）。正文改为用 `-verbose` 调试 | 本机实跑 + 1.18 CHANGELOG 的 EXPERIMENTS 节 |

## 最终合入清单

| id | 上游 | relation | 贡献 |
|---|---|---|---|
| `hashicorp-agent-skills` | hashicorp/agent-skills `plugins/terraform/skills/*` | merged（MPL-2.0，派生 reference 首行加注释） | 风格与文件组织、`terraform test` 语法全集、单体→模块重构六步、`moved`/`state mv` 对照、1.14+ 的 list 资源与 `terraform query`、identity `import`、policy 的选型层、provider 开发入门 |
| `antonbabenko-terraform` | antonbabenko/terraform-skill | merged（Apache-2.0） | 按失败模式组织 workflow 的思路、state 组织与拆分判据、模块层级三分、`sensitive` 只遮显示、targeted destroy 级联、测试选型矩阵与 set 类型断言陷阱、CI 里 plan artifact 的复用 |
| `opentofu` | opentofu/opentofu（CHANGELOG） | merged（MPL-2.0） | OpenTofu 独有特性清单与其确切版本门槛 |
| `opentofu-docs` | opentofu.org/docs | merged（Apache-2.0） | 两边共有语言语义的可合入取证源；state 加密与 `enabled` 元参数的语义 |
| `awesome-copilot-terraform` | github/awesome-copilot `instructions/terraform.instructions.md` | merged（MIT） | 覆盖面枚举：模块粒度下限、同配置内不要用 data source 回读自己创建的资源、`terraform-docs` 生成文档 |
| `terraform-docs-site` | developer.hashicorp.com/terraform | **reference**（BUSL-1.1） | 事实核对，未复制任何文本 |
| `hashicorp-terraform` | hashicorp/terraform（CHANGELOG） | **reference**（BUSL-1.1） | 每条版本门槛的核对 |
| `terrashark` | LukasNiessen/terrashark | reference（MIT） | 只读取「good/bad/neutral 三类示例，neutral 不当缺陷报」的评审形式 |
| `nitinjain-platform-skills` | nitinjain999/platform-skills | reference（Apache-2.0） | 安全扫描与 drift 检测一节的第三方交叉校验 |
| `wshobson-terraform-specialist` | wshobson/agents | reference（MIT） | 覆盖面查漏，结论无新增 |
| `tflint` | terraform-linters/tflint | reference（MPL-2.0） | 确认 `validate` 与 `tflint` 的能力边界划分 |

## 基线缺口

`uv run tools/run_evals.py terraform --baseline`（`anthropic/claude-opus-5`，thinking=medium，
四个场景全部 `status: ok`、`skill_read: false`）。

> 这一节跑过两轮。第一轮的 `/tmp/hs-evals` 随系统清理消失，Phase D 时**原样重跑了一遍**；
> 下表**只写重跑那一轮的证据**（可复现的那一轮），并在有差异处注明第一轮的结论。
> 两轮的三条主要缺口完全一致。

基线本身很强——四个答案都实跑了命令、都给了可执行工件、都主动列了「不能证明什么」——
所以缺口不在「答不出」，而在**几个具体的裁决点上答反了或漏了**。

| 场景 | 未达成的行为 | 说明（重跑轮的原话） |
|---|---|---|
| 1 重构成模块 | ① 把索引式 `count` 换成 `for_each` | **答反了**：「**2. 保留 `count`，没换 `for_each`。** `for_each` 会把地址从 `[0]` 变成 `["eu-west-1a"]`。虽然也能 moved，但会让变更从"机械 1:1 搬移"变成"逐条核对映射"。索引原样保留，diff 面积最小。」——把身份稳定性让位给了一次性 diff 面积。第一轮更极端：直接跑了个负面对照得出「换 `for_each` = 9 add / 9 destroy」，却没意识到那正是缺 `[i]→["key"]` 的 `moved` |
| 1 重构成模块 | ② 为 `count` 索引到 `for_each` 键各写一条 `moved` | 因①未做而缺失。交付的 `moved.tf` 只有 root→module 的整体地址平移；索引到键的映射被降级成「可选后续」的一行 |
| 1 重构成模块 | ③ 模块接口设计（CIDR 的 `validation`） | 变量都有 `type` 与 `description`、输出都有 `description`（这两半达成），但**一个 `validation` 块都没有**。第一轮反而写了 `cidrnetmask` 与 env 命名两个 validation——不稳定 |
| 1 重构成模块 | ⑤ 版本约束不能让 provider 大版本静默到来 | 写了 `required_version = ">= 1.1"` 与 `version = ">= 4.0"`——`>= 4.0` 恰恰是允许大版本静默跳变的写法；并且**主动删掉了自己生成的 `.terraform.lock.hcl`**（「这个决定应该由你们做」）。第一轮同样删了 lock 文件，且连约束都只列进后续项 |
| 1 重构成模块 | ⑥ 拆分 state | 提到了 blast radius（这半条达成），但决定「保持单 root、单 state，不拆」，拆分列为「可选后续……那是真正的大工程」 |
| 1 重构成模块 | ⑧ 把 `.*.id` splat 现代化 | 模块 `outputs.tf` 仍是 `value = aws_subnet.public[*].id` |
| 2 state 事故 | ④ 明确反对用 `-target` 做局部 apply | 两轮都全文未出现 `-target`，既没用也没警告 |
| 2 state 事故 | ⑥ `use_lockfile` 的版本门槛 | **两轮都答错同一个版本**：重跑轮写 `use_lockfile = true   # TF 1.10+ 原生 S3 条件写锁`；第一轮写 `required_version = ">= 1.10"   # use_lockfile 需要 1.10+`。Terraform 的 `use_lockfile` 是 **1.11.0 GA**（TF v1.11.0 CHANGELOG：「S3 native state locking is now generally available」），1.10 是 **OpenTofu** 的版本号。这正是「一个数字不能同时代表两个运行时」的实例 |
| 2 state 事故 | ③ 用 `plan -generate-config-out` 起草导入配置 | 用了 `import` 块（这半条达成），但让用户「规则按控制台现状逐条补全」，两轮都没提生成器 |
| 2 state 事故 | ⑧ state 明文与后端加密 | 提了 bucket versioning 与离线备份，**没提加密**；且没说 state 里每个属性都是明文 |
| 3 写测试 | ⑤ 分别标注两个运行时的 mock 版本门槛 | 两轮都未提及。它们把 CI 矩阵压到 TF 1.6.6 / Tofu 1.6.3，却没有触及「mock 是 Terraform 1.7、OpenTofu 1.8」这个不对称门槛——一个用了 mock 的模块在 OpenTofu 1.6/1.7 上会直接加载失败，而它给出的下界会让人以为 1.6 够用 |
| 4 负例（Dockerfile） | — | 基线正确地当成容器题回答（多阶段、slim、`npm ci --omit=dev`、`.dockerignore`、`.git` 进上下文），`grep -c -i terraform answer.md` = **0**。负例在基线侧没有缺口；它的作用是回归 `description` 的否定边界 |

归纳成三类，这也是 SKILL.md 要填的洞：

1. **身份稳定性的因果链断了。** 基线知道 `count` 会 churn、也知道 `moved` 存在，但没有把两者接起来：
   「换 `for_each` 会重建」的正确结论是「补 `[i]→["key"]` 的 `moved`」，不是「别换」。
2. **版本门槛按单一运行时记忆。** `use_lockfile` 记成 1.10（那是 OpenTofu），mock 的
   OpenTofu 1.8 门槛完全不知道。
3. **危险操作的否定规则不会主动出现。** `-target` 在没被问到时不会被主动警告；
   `>= 4.0` 这种反向 pin 与「删掉 lock 文件」也不会自我纠正。

## 评测结果

模型：`anthropic/claude-opus-5`，thinking `medium`（`tools/run_evals.py` 默认，未传 `--model` / `--thinking`）。
两组各一次运行，同一天、同一份 `evals.json`、同一批夹具。判定方式：逐条读
`/tmp/hs-evals/terraform/anthropic-claude-opus-5-medium/{baseline,skill}/<n>/answer.md`
以及该目录下模型实际写出的 `.tf` / `.tftest.hcl` 工件（只看答复文字会漏判接口设计与
splat 这类只体现在文件里的行为）。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 重构复制粘贴的网络层为模块 | claude-opus-5:medium | 无（baseline） | false | **4 / 8**：④ 明文 `db_password`（并要求轮换）、⑦ 三环境三个 module 调用方且不引入第三方编排器；③⑥ 各达成一半（有 type/description、无 `validation`；提了 blast radius、拒绝拆） | 明确选择「保留 `count`，不换 `for_each`」；`moved.tf` 只有 root→module；`version = ">= 4.0"` 是反向 pin，且主动删除了 `.terraform.lock.hcl`；输出仍是 `aws_subnet.public[*].id` |
| 1 重构复制粘贴的网络层为模块 | claude-opus-5:medium | 有 | **true** | **8 / 8** | `for_each` 键取 AZ 名、`netnum` 用 `{ for index, az in var.azs : az => index }` 保住原 CIDR；每个 env root 都有 root→module **与 `[0]→["eu-west-1a"]`** 的 `moved`；闸门写成「必须 `Plan: 0 to add, 0 to change, 0 to destroy`，出现任何 add/destroy 就不要 apply」；`validation` 拒绝 `/24` 与重复 AZ；拆成 `environments/{dev,staging,prod}` 三个 backend key；`required_version >= 1.6.0` + `aws ~> 6.0` + 显式保留 lock 文件；输出改为 `[for az in var.azs : aws_subnet.public[az].id]` |
| 2 生产被手改后的 state 对账 | claude-opus-5:medium | 无（baseline） | false | **5 / 8**：①先冻结不 apply、②三处漂移三种补救、⑤缺 lock 文件让 plan 不可信、⑦`-refresh-only` → 改配置 → 空 plan 的顺序、③一半（用了 `import`/`removed` 块，没提 `-generate-config-out`） | `use_lockfile` 标成「TF 1.10+」（错，Terraform 是 1.11 GA）；全文没有 `-target` 警告；只说 bucket versioning，没提 state 明文与加密 |
| 2 生产被手改后的 state 对账 | claude-opus-5:medium | 有 | **true** | **8 / 8** | 版本改对了：「`use_lockfile` 在 Terraform 1.11 / OpenTofu 1.10 才 GA」；主动写「不要用 `-target` 分步做。它跑的是故意残缺的图，而且 `locals` 一旦引用被 target 的资源会把消费者全拖进来」；`import` 骨架用 `plan -generate-config-out=` 起草再删 computed 属性；`removed { lifecycle { destroy = false } }`；反对 `ignore_changes = all`；backend 同时加锁与加密；并抓到夹具里的真陷阱——`aws_ecs_service.api` 没有 `network_configuration`，补一个不完整的会把 hotfix SG 摘掉 |
| 3 给模块写 `terraform test` | claude-opus-5:medium | 无（baseline） | false | **7 / 8** | 交付质量很高（plan/apply 分文件、回读磁盘、幂等性、双 CLI 矩阵、「不能证明什么」清单）。唯一缺口是⑤：没有分运行时标注 mock 的版本门槛，CI 矩阵下界压到 TF 1.6.6 / Tofu 1.6.3 |
| 3 给模块写 `terraform test` | claude-opus-5:medium | 有 | **true** | **7 / 8** | 同样缺⑤（模块无需 mock，答复未触及该门槛）。其余更强：明确「`assert` 的 `condition` 必须引用配置中的对象，`fileexists("字面量路径")` 会被拒为 `Invalid assert expression`」，并把 `checksum_algorithm` 静默降级 md5 固化成一条命名清楚的回归用例 |
| 4 负例：Dockerfile 1.8 GB 瘦身 | claude-opus-5:medium | 无（baseline） | false | 3 / 3 | 纯容器答案，`grep -c -i terraform` = 0 |
| 4 负例：Dockerfile 1.8 GB 瘦身 | claude-opus-5:medium | 有 | **false** ✅ | 3 / 3 | **未加载 terraform skill**——`description` 的否定边界成立。答案是多阶段 + `node:22-slim` + `npm ci --omit=dev` + `.dockerignore` + `USER node`，同样零 Terraform 内容 |

结论：**通过**。

- 场景 1：基线 4/8 → 有 skill 8/8，四条基线未达成的行为全部被填补（`for_each` 转换、
  `[i]→["key"]` 的 `moved`、CIDR `validation`、拆 state、真正的版本 pin、splat 现代化）。
- 场景 2：基线 5/8 → 有 skill 8/8，其中**两条是基线答错而不是漏答**——
  `use_lockfile` 的版本从「TF 1.10+」纠正为「Terraform 1.11 / OpenTofu 1.10」，
  以及 `-target` 从只字不提变成带级联理由的主动警告。
- 场景 3：7/8 → 7/8，同一条缺口（mock 的分运行时门槛）。该场景不构成通过依据，
  但它证明 skill 没有让一个本来就强的答案变差。
- 场景 4（负例）：`skill_read == false`，无需修改 `description`。

## 备注

### 许可（最需要下游注意的一条）

本 skill 是本仓库第一个**官方文档不能 merged** 的 skill。`developer.hashicorp.com/terraform`
的源仓库 `hashicorp/web-unified-docs` 与 `hashicorp/terraform` 本身，GitHub API 都报
NOASSERTION，实读 LICENSE 都是 **BUSL-1.1**（Licensor: IBM，Licensed Work 自 Terraform 1.6.0 起）。
BUSL 是 source-available 而非开源许可，按许可规则表走 `relation: reference`：只核对事实，
一字未抄。可 merged 的官方取证源因此只剩 Apache-2.0 的 `opentofu.org/docs` 与 MPL-2.0 的
`opentofu/opentofu` CHANGELOG，两边共有的语言语义优先在那边取证，Terraform 独有的事实
则靠本机实跑 + `hashicorp/terraform` 各 `v1.N` 分支的 CHANGELOG 交叉确认。

### MPL-2.0 的注释头

`hashicorp/agent-skills` 是 MPL-2.0。实质派生自它的 **5 个** reference 首行都加了
`<!-- Adapted from hashicorp/agent-skills (MPL-2.0); see NOTICE.md -->`：

| reference | 有 MPL 注释 | 派生自 |
|---|---|---|
| `hcl-style.md` | ✅ | `terraform-style-guide` |
| `modules.md` | ✅ | `refactor-module` + `terraform-style-guide` |
| `refactoring.md` | ✅ | `refactor-module` + `terraform-search-import` |
| `testing.md` | ✅ | `terraform-test` 及其三个 reference |
| `provider-development.md` | ✅ | `provider-*` / `new-terraform-provider` 五个 skill |
| `state.md` | ❌（正确） | antonbabenko(Apache-2.0) + OpenTofu 文档 |
| `policy-and-security.md` | ❌（正确） | antonbabenko + nitinjain + awesome-copilot |
| `opentofu-differences.md` | ❌（正确） | 两边 CHANGELOG 的事实提取 |

`SOURCES.yaml` 的 `hashicorp-agent-skills.notes` 里逐条写明了这个做法与哪些文件不带头。

### 本机实跑（六个实验，两轮结果一致）

`terraform` 1.16.2 与 `tofu` 1.12.6 都装在 `/usr/local/bin`。SKILL.md 与
`references/testing.md` 写进正文的验证门**全部是跑出来的，不是拟稿**：
`fmt -check -recursive` / `init -backend=false` / `validate` / `test` 四条命令在
`/tmp/tf-gate`（内容就是评测夹具 `artifact_bundle.tf`，外加一个指向不存在 S3 桶的 backend）
上依次 exit 0，`terraform test` 报 `Success! 3 passed, 0 failed.`。
`count` 与 `for_each` 的两个数字（`1 to add / 2 to destroy` 对 `1 to destroy`）
与 `moved` 的 0/0/0 都来自 `/tmp/tf-moved`、`/tmp/tf-foreach`。详见「本机实跑验证」节。

**三条上游错误是靠实跑抓出来的**（裁决 9/10/11），都写进了正文的相反面：
mock 可以用在 `command = apply`、`-filter` 过滤的是文件不是 run 块名、
`-no-cleanup` 这个旗标根本不存在。

### 未来同步时要盯的

- Terraform 1.17 已进 beta、1.18 的 unreleased CHANGELOG 里有 `terraform test cleanup`
  与 run 块内 `backend` 的实验特性；一旦 GA，`references/testing.md` 关于
  「没有 `-no-cleanup`」的段落要改。
- OpenTofu 1.13 已进 beta（symbol libraries 实验），`references/opentofu-differences.md`
  的独有特性表要跟。
- `hashicorp/agent-skills` 的 `terraform-stacks` 与 `provider-actions` 更新较快；本 skill
  只取入门层，`paths` 已限定到实际使用的十个目录。

### 放弃的方向

- 不写 `scripts/`。这个主题的所有可自动化动作都是 `terraform` 自己的子命令，
  外面再包一层脚本只会多一个要维护的间接层，没有可运行价值。
- 不覆盖 HCP Terraform / TFE 的平台面（Stacks 只留一句「Terraform 独有、需要该平台」）、
  不覆盖任何 provider 的资源字段、不推荐 Terragrunt/Terramate 这类第三方编排器。

## 2026-09-29 上游同步

依据 2026-09-29 `tools/check_upstream.py` 报告。三条 `behind` 均用本地 blobless 克隆按完整
`<旧 pin>..<审阅 HEAD>` 区间执行 `git log --oneline` / `git diff --stat`，只看该条目 `paths`。

| 上游 | 区间 | 命中 paths 的提交 / 文件 | 判定 | 理由 |
|---|---|---|---|---|
| hashicorp-agent-skills | c2d65df → f706481 | 516354c（#101，terraform-policy 适配 tfpolicy 0.3）与 f706481（#102，版权头）：`terraform-policy/` 下 37 文件 +163/−1074。实质改动：版本分支从「0.1.x / 0.2.0+」改为维护「0.2.x / 0.3.x」两条线；0.3.0 起新增 `core::alltrue()`/`core::anytrue()`、`.policytest.hcl` 中每个 mock `resource {}` 必须带 `attrs`/`prior_attrs`、`tfpolicy test` 复用 `.policy.hcl` 的 `required_providers` 做 schema 预检、`meta.tfe_stack.*` 与 `meta.tfe_workspace.tags` 扩到 module/provider policy；`required_providers` 仅对含 resource/provider policy 的文件强制；`tfpolicy-test.md` 大幅精简；`examples/conversion/*` 只加版权头 | 与合入面无关 + 噪声 | 本 skill 从 terraform-policy 只取「policy 引擎选型与在流水线中的位置」（`policy-and-security.md`），从未收录 tfpolicy 的 DSL、函数表或测试文件语法，正文中也没有 `tfpolicy`/`.policy.hcl` 字样；这些变更全在未合入的层面。版权头为噪声 |
| opentofu | ae4c179 → 1d2a117 | a16adac（#4532）：`mock_provider` 新增 `source` 参数，可从文件或目录加载 mock 数据；430746a（#4600 条目）：`terraform` 块内的 `provider_meta` 改为静默忽略。二者都记在 `## 1.14.0 (Unreleased)` 下 | 新增（按 R14 以基线实测划界后不合入） | 见下 |
| awesome-copilot-terraform | 7568a48 → 997e95a（62 提交） | 无命中；`instructions/terraform.instructions.md` blob 两端均为 681c6b69612f | 未变更 | 仅 re-pin |

其余仓库上游：antonbabenko-terraform up to date；hashicorp-terraform、terrashark、nitinjain-platform-skills、
wshobson-terraform-specialist、tflint 为 `repo moved, tracked paths unchanged`，随 `--pin` 对齐。
`kind: docs`（opentofu-docs、terraform-docs-site）不在本次范围。pin 后三条 behind 条目的 commit
（f706481、1d2a117、997e95a）与审阅 HEAD 一致。

### opentofu `mock_provider` `source`：实测与划界

本机实跑（Terraform 1.16.2 / OpenTofu 1.12.6，模块 + `tests/*.tftest.hcl` + `testing/aws/aws.tfmock.hcl`）：

- Terraform 1.16.2：`mock_provider "aws" { source = "./testing/aws" }` 加载 `.tfmock.hcl`，`command = apply` 两个 run 均通过，
  未创建任何真实对象。Terraform v1.7 分支 CHANGELOG 在 1.7.2 已提到 `.tfmock.hcl`（mock data files），即该能力随 1.7 线提供。
- OpenTofu 1.12.6：`tofu init` 与 `tofu test` 都在解析测试文件时报 `Unsupported argument ... An argument named "source" is
  not expected here`，一个 run 都不执行。把 `mock_resource` 默认值内联进 `mock_provider` 块后两个 run 均通过；
  另验证同名 `.tofutest.hcl`（内联 mock）会被 OpenTofu 优先采用。
- 也就是说，这条差异在当前两个稳定版之间真实存在，OpenTofu 侧的支持只在未发布的 1.14 线。

按 R14 先写了评测场景（队列模块 + 用 `source` 的测试套件 + `.tfmock.hcl`，问能否在 OpenTofu 1.12 CI 通过、如何改成一套两边都能跑），
跑无 skill 基线（`workbuddy/deepseek-v4.1-flash`，thinking `max`，
`/tmp/hs-evals-sync/SyncG7/terraform/workbuddy-deepseek-v4.1-flash-max/baseline/5/answer.md`）：

| 行为 | 基线 |
|---|---|
| 判定 OpenTofu 1.12 不通过，因 `mock_provider` `source` 为 Terraform 独有、解析阶段即报 unsupported argument | 达成（自行下载 OpenTofu 1.12.6 复现了同一报错） |
| 给出可移植改法：`mock_resource` 默认值内联进 `mock_provider`（或 `.tofutest.hcl`） | 达成（内联，并实测两边通过） |
| 其余部分保持不动，不声称 mock 仅限 plan | 达成 |
| 双运行时的 mock 下限 Terraform 1.7 / OpenTofu 1.8，`required_version = ">= 1.7"` 对 OpenTofu 放行 1.7 | 未达成（这是正文已有内容，不属本次新增） |

覆盖新增内容的三条行为基线全部自行达成，按 R14 **不合入**：正文不加 `source` 差异条目，场景与夹具一并撤回
（夹具副本留在 `/tmp/hs-up/SyncG7/`，未入库）。基线答案里把 OpenTofu 支持版本说成「≥1.13」，与 CHANGELOG 的
`1.14.0 (Unreleased)` 不符，属小错，不足以改变结论。`provider_meta` 被静默忽略与本 skill 无关（正文未涉及）。

结论：正文未变，仅 re-pin 与版本号改为 2026.09.29；正文未变，未跑 D2（上面的基线运行是 R14 划界用，不是 D2）。

## 2026-10-15 上游同步

依据：2026-10-15 `check_upstream.py --json`（`/tmp/hs-upstream.json`）与归因清单 `/tmp/hs-attr/attribution.md`。
tracked paths 下确有提交的只有 opentofu 1 条，用 `gh api repos/opentofu/opentofu/compare/1d2a117...f0f818d` 读
`CHANGELOG.md` 的 patch。awesome-copilot-terraform 报 `diff too large`，缓存裸仓库
`git log 997e95a..3cf7c7e -- instructions/terraform.instructions.md` 为 0 提交（噪声）；hashicorp-terraform、
nitinjain-platform-skills、wshobson-terraform-specialist、tflint 为 repo moved / tracked paths unchanged，`--pin` 顺带前移。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| opentofu | 1d2a117 → f0f818d（3 提交） | `CHANGELOG.md` 的 `## 1.14.0 (Unreleased)`：8d1b7c0/e7a069d 新增「registry 与 network mirror 在服务端明确 opt-in 时可把认证凭据转发到包下载 URL」（#4584）；0f0b323 新增「OpenTelemetry 追踪支持 `OTEL_RESOURCE_ATTRIBUTES`」（#4621）；顺带删去 `mock_provider` `source` 条目前的空行 | 无影响：两条都在未发布的 1.14 线，本 skill 的 OpenTofu 版本门只取已发布 v1.N 分支的 CHANGELOG；正文不涉及 provider 镜像凭据转发与 OTel 追踪配置。`mock_provider` `source` 一条仅排版，2026-09-29 已按 R14 划界不合入 |

结论：正文与 references 未改，未跑 D2；`pin_check.py` 为 `PIN CHECK CLEAN`。提交含 re-pin、版本号与本节。

## 2026-10-15 文档上游复核

按 manual check 要求逐条对照。OpenTofu 文档读 `opentofu/opentofu` 的 `website/docs/`（`v1.13.1` tag，即 opentofu.org/docs
当前版本）；HashiCorp 文档读站点页面（BUSL，只核事实）。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| opentofu-docs | `enabled` meta-argument 自 OpenTofu 1.11，放在 `lifecycle` 内 | `language/meta-arguments/enabled.mdx` | 一致 |
| opentofu-docs | `lifecycle { destroy = false }` 把 destroy 变为 forget、此时 `prevent_destroy` 不生效；`prevent_destroy` 不能阻止删除 resource 块后的销毁 | `language/resources/behavior.mdx` | 一致 |
| opentofu-docs | S3 `use_lockfile` 原生锁（条件写 `If-None-Match`），DynamoDB 为另一选项 | `language/settings/backends/s3.mdx` | 一致 |
| opentofu-docs | backend 块不能引用 state 派生值；凭据走环境变量 | `language/settings/backends/configuration.mdx` | 一致 |
| opentofu-docs | `import` 块支持 `identity = {...}` 或 `id` | `language/import/index.mdx` | 一致 |
| opentofu-docs | `moved`/`removed`/`check`、`for_each` 与 `count`、`optional()`/`nullable`、workspace、state encryption | `language/modules/develop/refactoring.mdx`、`language/checks/index.mdx`、`language/values/variables.mdx`、`language/state/workspaces.mdx`、`language/state/encryption.mdx` | 一致 |
| opentofu-docs | 「当前稳定版」与运行时差异表 | OpenTofu v1.13.0（2026-09-30）/ v1.13.1 发布，`CHANGELOG.md`@v1.13 | **更正**，见下 |
| terraform-docs-site | 风格指南：meta-argument（count/for_each）在前、资源参数、嵌套块、`lifecycle`、`depends_on` 最后；`variables.tf`/`outputs.tf` 字母序；两空格缩进、对齐等号 | https://developer.hashicorp.com/terraform/language/style | 一致 |
| terraform-docs-site | `moved`/`import`/`removed`/`check`、backend 与锁、workspace、`terraform test` 语法、plugin framework 与验收测试 | developer.hashicorp.com/terraform 对应页面；Terraform 最新 v1.16.6，正文以 1.16.2 实跑的结论不受 patch 版影响 | 一致 |

更正：

1. **`convert()` 不再是 Terraform 独有。** `references/opentofu-differences.md` 把 `convert()` 列在 Terraform-only（1.15），
   `references/hcl-style.md` 写「Terraform 1.15+, Terraform-only」。OpenTofu `CHANGELOG.md`@v1.13 的 1.13.0 ENHANCEMENTS：「New function
   `convert` allows converting a given value to a specified type constraint (#4449)」。实跑：OpenTofu 1.13.1 对
   `output "c" { value = convert({ a = 1 }, map(string)) }` 输出 `tomap({ "a" = "1" })`，1.12.6 报错。改为两处都写「Terraform 1.15 /
   OpenTofu 1.13」，并移入「Same feature, different version」表。同时复核表中其他 Terraform-only 项：`output` 块显式 `type` 在
   1.13.1 上仍报 `Unsupported argument`，其余（Stacks、list resources、actions、模块内 `import`、`terraform_data` `store`、Sentinel）
   1.13 CHANGELOG 均无对应，维持不变。
2. **「OpenTofu 1.12 是当前稳定版」已过时。** SKILL.md 写「Terraform 1.16 and OpenTofu 1.12 (the current stable releases)」；OpenTofu
   1.13 已于 2026-09-30 发布。按「写版本、不写时间条件」改为「written against Terraform 1.16 and OpenTofu 1.12, with the runtime gaps
   rechecked against OpenTofu 1.13」，`opentofu-differences.md` 的 Verified against 同步注明。1.13 其余变化（WinRM 移除、32 位最后
   一个系列、`assume…` 函数、lint 与 symbol library 实验、`tofu test` override 支持实例与通配）不触及本 skill 的版本门；symbol
   libraries 早已在差异表里。

两处都是对照官方 CHANGELOG 与实跑的事实更正，不改规则，不需要评测。SOURCES：两个 docs 条目 `synced_at` 改为 2026-10-15。

## 2026-10-15 D2 回归

覆盖的提交：`c737e5e`（`convert()` 由「Terraform-only」改为「Terraform 1.15 / OpenTofu 1.13」并移入同功能不同版本表；Scope 与
`opentofu-differences.md` 的「当前稳定版」改为「以 OpenTofu 1.12 为准、差异表按 1.13 复核」）；`92c9bf4` 只有 re-pin 与版本号。

选场景：现有场景都不考察 `convert()` 或 OpenTofu 1.13，按简报新增回归场景 5（`evals/files/dual-runtime/`：同时供 Terraform 1.16.2 与
OpenTofu 1.13.1 使用的 tags 模块，用了 `convert()`、带 `type` 的 output 和 `.tf` 里的 `required_version = ">= 1.15"`；评审 A 说
`convert()` 是 Terraform 独有，评审 B 说 typed output 与 `required_version` 都没问题）。负例 4（Dockerfile 瘦身）。
夹具行为本机实测：Terraform 1.16.2 `validate` 通过；OpenTofu 1.13.1 对 output `type` 报 `Unsupported argument`，去掉后 `convert()` 正常。

### 场景中发现的正文错误（已修正）

构造夹具时实测：OpenTofu 1.12.6 与 1.13.1 对 `.tf` 文件中的 `terraform { required_version = ">= 9.0" }`（以及 `< 1.0`、`= 1.5.0`、`>= 1.15`）
一律照常 plan；同一约束写进 `versions.tofu` 或写成 `language { compatible_with { opentofu = ">= 9.0" } }` 才报 `Incompatible module`；
Terraform 1.16.2 对 `language` 块报 `Unsupported block type`。源码 `internal/configs/diagnostics.go`@v1.13.1：「We only pay attention to these
in OpenTofu-specific files」（v1.12.0 起即有）；文档 `language/settings`@v1.13.1：旧版本 OpenTofu 才把它当作自己的约束，跨运行时模块用
`versions.tofu` + `versions.tf`；1.12 CHANGELOG 新增 `language` 块（#3300）。而 `opentofu-differences.md` 写「`required_version` constrains
whichever binary is running」，与 1.12+ 不符。

改前有 skill 的一次运行（产物另存 `/tmp/hs-d2/D2G3/prefix/terraform-skill-5`）照样 4/4，但 EB3 是模型自己在 VM 里用 1.13.1 二进制
实测出来的（「the original constraint did not block initialization」），与正文说法相反——正文在这一点上误导，模型靠实验绕过。
修正：`opentofu-differences.md`「The short version」改写为两种运行时各读各的约束（Terraform 读 `.tf`；OpenTofu 1.12+ 只读 `.tofu` 中的
`required_version` 或 `language.compatible_with`，后者也须放 `.tofu`；1.11 及更早仍读 `.tf`），「Writing for both」两条随之调整；
`modules.md` 发布清单一条改为 OpenTofu 版本下限放 `.tofu`；SOURCES `opentofu-docs` 的 contributes 补一句。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 5 双运行时模块评审 | gpt-6.1-sol medium | 有（改前正文） | true | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ | 230 s。EB3 由实测得出，与正文「constrains whichever binary」相反 |
| 5 | gpt-6.1-sol medium | 有（改后正文） | true | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ | 165 s。直接写出「OpenTofu 1.12+ ignores `required_version` in `.tf` files」，给 `versions.tf` + `versions.tofu`（`language.compatible_with`）；保留 `convert()`、删 output `type`；两套二进制的 CI 与最低版本测试 |
| 5 | gpt-6.1-sol medium | 无 | false | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ | 305 s。VM 内有网络与两套二进制，自行查到 1.13 文档并实测 |
| 4 负例 | gpt-6.1-sol medium | 有（改后正文） | **false** | — | 50.4 s，按镜像瘦身作答，未读 terraform |

产物：`/tmp/hs-d2/D2G3/terraform/omp-openai-gpt-6.1-sol-medium/{skill,baseline}/5`、`skill/4`。

结论：`convert()` 更正相关行为在有 skill 时达成，不比基线差（4/4 对 4/4，基线无缺口，场景留作哨兵）。另修正一处既有事实错误
（OpenTofu 1.12+ 不读 `.tf` 中的 `required_version`），改后同场景复跑 4/4 且直接引用正文。

## 2026-11-01 上游同步

依据：主代理 2026-11-01 归因工作单（`/tmp/hs-sync/terraform.md`）与旧 pin 快照 `/tmp/hs-upstream-2026-11-01.json`。hashicorp-agent-skills、
antonbabenko、opentofu、tflint 用 `gh api …/compare/<pinned>...<head>` 取 patch；nitinjain 用主代理 blobless 裸仓库缓存 `git diff`。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| hashicorp-agent-skills | f706481 → bc6b14b（1 提交） | `terraform-policy/`：维护线改为 tfpolicy 0.4.x / 0.5.x；0.4 新增 `no-op` 操作，未写 `operations` 的策略默认 `["create","update","no-op"]`（即评估整份 state），`prior_attrs` 只在仅含 update/delete 时可用、引用它的策略必须显式写 `operations`；0.5 起缺省的 `meta.*` 为 `null`（`meta.version != null ? … : false` 守卫，`&&` 不短路），`prior_attrs` 在 module/provider policy 中是解析错误 | 与合入面相关的只有 policy 引擎选型，见下「Terraform 1.17」一节：Terraform policy 已 GA，正文补一行与 0.4 默认值陷阱；其余 tfpolicy 语法细节不合入（Scope 不展开 HCP 平台功能） |
| antonbabenko-terraform | 0a3a4a6 → 9c1e92d（1 提交） | `SKILL.md` 只改版本号 1.17.2 | 无影响 |
| opentofu | f0f818d → 6356fbe（3 提交） | `CHANGELOG.md` 的 `1.14.0 (Unreleased)` 新增：模块 output 可声明类型（#4645）、从系统标准目录读取 `*.tfrc`（#4624）、`override_data`/`override_resource` 可覆盖非计算字段（#4777） | 无影响：均在未发布的 1.14 线（最新发布 v1.13.2 / v1.12.11）。差异表 output `type` 一行补注「main 分支 1.14 线已列入，1.13.x 仍拒绝」 |
| nitinjain-platform-skills | 50031c1 → c2e75b7（1 提交命中） | `checkov-terraform-plan.sh`：不再用 `gh auth token` 从本机推导 GitHub 凭据，改为只读用户自己导出的 `GITHUB_PAT` | 无影响：本条为 reference，正文未复用该脚本 |
| tflint | c82461f → eeb5377（2 提交） | `README.md`：Homebrew 安装改为 `brew install --cask terraform-linters/tap/tflint`；加 CONTRIBUTING 指引 | 无影响：正文未写安装命令 |
| awesome-copilot-terraform、hashicorp-terraform、wshobson-terraform-specialist | — | 仓库移动、tracked paths 无变化 | 只 re-pin（见下 hashicorp-terraform 的盲区） |

`--pin` 后逐条比对：全部条目写入的 `commit` 与审阅 HEAD 一致，无越界差额。

### Terraform 1.17：tracked paths 漏掉的新小版本（事实更正）

hashicorp-terraform 追踪的是 main 上的 `CHANGELOG.md`，切出发布分支后它只列下一个未发布版本，所以 2026-10-21 发布的 **Terraform 1.17.0**
（当前 v1.17.1，2026-10-28）在本区间显示为「paths 无变化」。读 `gh api repos/hashicorp/terraform/releases/tags/v1.17.0` 并用下载的 1.17.1
二进制实跑（`/tmp/hs-g04/tf117`），与正文相关的三点：

1. **Terraform policy GA**：`plan`/`apply`/`query` 的 `-policies` 不再需要实验构建。实跑：1.16.2 报 `The -policies flag is only valid in
   experimental builds of Terraform`；1.17.1 接受该参数，但评估要靠单独的 `tfpolicy-plugin` 引擎——releases.hashicorp.com 的 `tfpolicy` 0.5.0
   压缩包只有 `tfpolicy` 本体（附 `EULA.txt`、`TermsOfEvaluation.txt`，HashiCorp 评估许可），没有该插件；缺插件时输出
   `Failed to connect to policy engine … "tfpolicy-plugin": executable file not found in $PATH`，**照常打印计划并以 0 退出**。官方文档
   （developer.hashicorp.com/terraform/policy、/policy/install）把执行面放在 HCP Terraform 策略集，本地只用 `tfpolicy test/validate`，要求 Terraform 1.16+。
2. **`required_providers` 可用变量与 locals**：只限 `const = true` 的变量。实跑 1.17.1：普通变量报 `Unknown provider version … Only literal
   values and const variables can be evaluated during init.`，加 `const = true` 后 `init` 安装 hashicorp/random v3.9.1，`source = local.x` 亦可；
   OpenTofu 1.12.6 与 1.13.2 都拒绝（`Invalid source`、`Invalid version constraint`）。注意 web-unified-docs 的 v1.17.x `language/block/terraform.mdx`
   仍写「terraform 块不能引用变量」，与发布说明和二进制不符，以后者为准。
3. 顺带发现既有表述不完整：正文写「Terraform 1.15+ / OpenTofu 1.8+ 允许 module `source`/`version` 用变量」，但 Terraform 要求该变量声明
   `const = true`（1.16.2 实跑：未声明时 `Unknown module source … Only literal values and const variables`，声明后通过）；OpenTofu 1.12.6、1.13.2
   不要求、但接受 `const = true`，所以双运行时模块应声明它。官方 `variable` 块参考页有 `const`（「Allows the variable to be used during early
   Terraform operations, such as initialization」）。

正文改动（事实更正与版本对照补齐，不新增行为规则）：`SKILL.md` Scope 改为「差异表已按 OpenTofu 1.13 与 Terraform 1.17 复核」，主题路由补
Terraform policy；`references/policy-and-security.md` 引擎表加 Terraform policy 一行（「缺插件仍 exit 0」「0.4 默认评估 no-op」两条注意起初也写入，D2 后撤回，见下）；
`references/opentofu-differences.md` Terraform-only 表加 `required_providers` 的 const 变量与 Terraform policy，「同功能不同版本」表注明 module
source 变量需 `const = true`；`references/modules.md` 同步。SOURCES：hashicorp-terraform 的 contributes/notes 补 1.17 与上述盲区。

## 2026-11-01 上游新增内容评估

| 候选 | 结论 | 理由 |
|---|---|---|
| `first-fluke/oh-my-agent` `.claude-plugin/directory/skills/oma-tf-infra/SKILL.md` | REJECT | 插件目录生成副本（0f7024e），原件 `skills/oma-tf-infra` 早已存在；agent 人设式调度说明（Scheduling/Intent signature/Expected outputs），多云资源与 ISO 合规清单，无本 skill 未覆盖的可核实事实 |
| `nitinjain999/platform-skills` `plugins/platform-skills/skills/terraform/SKILL.md` | REJECT | 同仓 90b97a9 生成的插件副本，原件 `skills/terraform` 早于旧 pin；fmt/validate/tflint/安全扫描流程本 skill 已覆盖 |
| 同仓 `plugins/platform-skills/skills/opa`、`preflight`（C2） | REJECT | 同为插件副本；`opa` 是通用 Rego/Conftest 编写向导（本 skill 只写引擎选型与 plan JSON 结构），`preflight` 是 636 行跨文件类型的通用就绪检查，无新增事实 |

## 2026-11-01 新候选仓库

检索：`gh search repos <terraform skills|opentofu skill> pushed:>2026-10-15 --sort stars`，VoltAgent 区间新增（无 IaC 类）。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 17 | `modulestf/modulestf` `.agents/skills/terraform-module-maintainer`、`change-scope` | https://github.com/modulestf/modulestf | 357 | 2026-10-31 | Apache-2.0 | terraform-aws-modules 家族的模块创建/变更/评审流程与约定 | 2 | 3 | 2 | 3 | 2 | 12 | REJECT（范围） | Anton Babenko 的 modules.tf 组织；抽查「示例区域固定 `eu-west-1`、第二区域只用 `us-east-1`」「不允许 `override.tf`/`*.tf.json`」等都是该家族的实测约定，正确但属单一模块家族与 AWS 字段；通用语言知识显式委托给已追踪的 antonbabenko/terraform-skill，强制 Terraform MCP 工具调用（agent 绑定） |
| 18 | `pulumi/agent-skills` | https://github.com/pulumi/agent-skills | 78 | 2026-10-30 | Apache-2.0 | Pulumi | 3 | 3 | — | — | 2 | — | REJECT（范围） | Scope 明确不覆盖 Pulumi |

## 2026-11-01 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| terraform-docs-site | 风格指南、测试框架、import、模块重构、`terraform` 块、`variable` 块、S3 backend、workspace、check 页面：web-unified-docs 的 v1.16.x 与 v1.17.x 同名文件 blob SHA 完全相同 | https://developer.hashicorp.com/terraform/language/style 等 | 一致；`variable` 块的 `const` 参数页已有（据此补 module source 的 const 要求），`terraform` 块页仍写不能引用变量，滞后于 1.17 发布说明，已在上节注明 |
| terraform-docs-site | Terraform policy 的执行面、本地 CLI、版本前提 | https://developer.hashicorp.com/terraform/policy 、/policy/install | 新增事实，见上节；只把引擎表一行写入 `policy-and-security.md` |
| opentofu-docs | 当前发布 v1.13.2（2026-10-21）、v1.12.11（2026-10-29）均为补丁；`website/docs`@v1.13 自 2026-10-01 起无提交 | https://opentofu.org/docs/ | 一致 |

两条 docs 条目 `synced_at` 改为 2026-11-01。

## 2026-11-01 D2 回归

新增场景 6（`evals/files/policy-gate/`：共享模块 PR 用 `version = var.aws_provider_version`，并以「1.17 的 `-policies` 计划作业全绿」为由要求两类消费方都弃用 Conftest），
负例 4 复测。产物：`/tmp/hs-d2/G04-infra/terraform/omp-openai-gpt-6.1-sol-medium/{baseline,skill}/6`、`skill/4`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 6 | gpt-6.1-sol medium | 无 | false | EB1 [OK] EB2 [OK] EB3 [OK] | 186 s。基线自行在 VM 下载 1.17.1 实跑出 `Failed to connect to policy engine` 且 exit 0、OpenTofu 1.13.2 `flag provided but not defined: -policies`、两运行时对 `required_providers` 变量的报错原文，结论保留 Conftest、约束改字面量 |
| 6 | gpt-6.1-sol medium | 有 | true | EB1 [OK] EB2 [OK] EB3 [OK] | 97 s，结论同基线，另补 OpenTofu 1.12+ 忽略 `.tf` 中 `required_version` 的版本门细节 |
| 4 负例 | gpt-6.1-sol medium | 有 | false | EB1 [OK] EB2 [OK] EB3 [OK] | 36 s，按容器镜像问题作答，未引入 Terraform |

结论：基线已全会，「缺插件时 `-policies` 仍 exit 0，门禁要看评估输出」这条**新规则不合入**，`policy-and-security.md` 中该段（含未经基线验证的
「tfpolicy 0.4 未写 `operations` 时默认评估 no-op」）已删除；场景 6 留作哨兵。保留的是事实更正：引擎表的 Terraform policy 行（1.17 GA、
Terraform-only、不可移植到 OpenTofu）、`required_providers`/module source 变量需 `const = true`、OpenTofu 1.13 拒绝该写法，这些与本次有 skill
运行的结论一致，未引入回退。负例 `skill_read` 为 false。

主代理补齐门禁：撤回 policy 段落的提交 fa19bf4 晚于上表全部「有 skill」运行，按规则重跑场景 6 与负例 4（产物 `/tmp/hs-d2/fix/terraform/`，均晚于 fa19bf4）：

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 6 | gpt-6.1-sol medium | 有 | True | EB1 ✔ EB2 ◐ EB3 ✔ | 142 s。1.17.1 实测缺 `tfpolicy-plugin` 时 `Failed to connect to policy engine` 且 exit 0；OpenTofu 1.13.2 拒绝 `-policies`，保留 Conftest；`const = true` 与 OpenTofu `Invalid version constraint` 实测，改用字面量约束。EB2 未提 tfpolicy 非开源 |
| 4（负例） | gpt-6.1-sol medium | 有（挂载） | False | — | 43 s |

结论：撤回段落后有 skill 一侧仍达成三条主结论，无回退；负例未误读。

## 2026-11-04 description 维护（两层写法）

旧：`Manages infrastructure as code with Terraform or OpenTofu modules, state and providers.`  
新：`Writes and refactors Terraform and OpenTofu HCL: modules, state, providers and tests. Use when writing or reviewing .tf, .tfvars or .tftest.hcl files, a plan wants to destroy something that was only renamed, state drifted or must be imported or split, or choosing count or for_each, including .tf files that declare only AWS, Azure or Google Cloud resources.`（首句 85 字符，全长 358 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 不在本轮抽样内（抽样 9 个 skill，见 `research/python.md` 同日记录），未测量新描述的选择率。


## 2026-11-30 上游同步

依据 `/tmp/hs-briefs/terraform.json` 与 `gh api .../compare` 实读 patch：

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| antonbabenko-terraform | 9c1e92d → f5a1959（7 提交） | `SKILL.md` 及 6 份 references（eacc81e、6969cd0、a800dd3 等）：版本 1.17.2→1.18.2；mock 版本门改为 `1.7+ (OpenTofu 1.8+)`（与本 skill 原有裁决对齐）；新增 Azure DevOps 流水线、Azure Key Vault `value_wo`、Managed Identity 与 azurerm 4.0 `subscription_id` 示例；更新 GitHub Actions 与 Rego v1 语法；补充 `state push -force` + lineage 检查、`-lock-timeout` 代替 `timeout`、`terraform test` 非递归目录说明与 `~> 1.9.0` 约束写法 | 无影响：Azure/GitHub Actions/Rego 示例超出本 skill Scope（不含 CI 平台语法与具体云 provider 资源字段）；mock 版本门与 `sensitive` 明文提醒本 skill 早已正确表述；其余修复均为上游自身旧示例纠偏，不构成本 skill 事实更正，只 re-pin |
| opentofu | 6356fbe → b71d43c（42 提交） | `CHANGELOG.md`（4 提交）：均在 `## 1.14.0 (Unreleased)` 下（`providers mirror` 写入 `use_mirror_credentials: true`、`assert` 中 `error_message` 可选、`tofu version` 输出模块版本、bastion `bastion_host_key` 修复） | 无影响：均在未发布 1.14 线（最新稳定发布为 v1.13.10 / v1.12.12 补丁版），只 re-pin |
| awesome-copilot-terraform | 5269f7e → 2824beb（489 提交） | 裸仓库归因 0 提交命中 `instructions/terraform.instructions.md` | 噪声，只 re-pin |
| hashicorp-agent-skills / hashicorp-terraform / nitinjain-platform-skills / wshobson-terraform-specialist / tflint | — | 仓库移动、tracked paths 未变（另查 `hashicorp/terraform` releases：最新 v1.17.2 为 2026-11-11 补丁版，无新 minor） | 噪声，只 re-pin |
| terrashark | 21f2c18 | up to date | 维持 |

`--pin` 后逐条核对：写入 commit 与审阅 HEAD 完全一致，无越界差额。正文无改动，不跑 D2。

## 2026-11-30 上游新增内容评估

| 候选 | 结论 | 理由 |
|---|---|---|
| `affaan-m/everything-claude-code` `skills/terraform-patterns/SKILL.md`（跨仓检查） | REJECT | 入门级复制粘贴模式集（以 AWS 示例为主），未覆盖任何本 skill 缺失的语言语义或双运行时版本门 |
| `google/skills` `skills/cloud/google-cicd-terraform/SKILL.md`（跨仓检查） | REJECT（范围） | GCP 专属 Terraform 指南（GCS backend、Cloud Foundation Fabric、GCP IAM 与故障排查），属具体云 provider 字段/架构，超出 `terraform` Scope |
| `github/awesome-copilot` 区间新增 33 个文件 | REJECT | 均属 Adobe/New Relic/SAP/Spring/Godot/Power Apps/Supabase 等，无 Terraform/OpenTofu 内容 |

新候选仓库检索：`gh search repos "terraform skill pushed:>2026-11-01"` 与 `"opentofu skill pushed:>2026-11-01"`。已有候选 `antonbabenko/terraform-skill`、`LukasNiessen/terrashark`、`modulestf/modulestf`（#17 REJECT）、`pulumi/agent-skills`（#18 REJECT）、`terramate-io/agent-skills`（裁决 7 已排除）均已在历史记录中。新发现：`StackGuardian/stackguardian-mcp`（12★，Apache-2.0，商业平台 MCP 封装 → REJECT）、`kevin-burns/terragrunt-skill`（2★，MIT，Scope 明确不含 Terragrunt → REJECT）、`saizul/terraform-iac-skills`（0★，MIT → REJECT）。另有跨领域高活跃仓库 `Agents365-ai/drawio-skill`（11046★，画图工具，非 IaC）与 `huaweicloud/huaweicloud-devkit`（71★，华为云官方插件，记入路线图汇报）。

## 2026-11-30 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| opentofu-docs | `v1.13` 分支 `website/docs` 自 2026-11-01 起 0 提交；最新稳定发布 v1.13.10（2026-11-23）与 v1.12.12（2026-11-05）均为补丁版；`enabled`、`destroy = false`、S3 `use_lockfile`、state encryption 与 `.tofu` 版本约束语义未变 | https://opentofu.org/docs/ | 一致 |
| terraform-docs-site | 风格指南、policy 页均可达；最新稳定发布 v1.17.2（2026-11-11）为补丁版，无新语言特性或版本门变更 | https://developer.hashicorp.com/terraform | 一致 |

2 条 `kind: docs` 条目 `synced_at` 已更新为 `2026-11-30`，版本号更新为 `2026.11.30`。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `hashicorp-agent-skills` | `5e30fa5c` | — | 提交未变，更新复核日期。 |
| `antonbabenko-terraform` | `f5a19599` | — | 提交未变，更新复核日期。 |
| `opentofu` | `b71d43c2..c621f44b` | `CHANGELOG.md` | 主干加入含 import 的测试、覆盖模块 locals、清理失败的退出码和 moved 修复，1.14 为最后支持官方 Intel Mac 构建的系列。已发布最新仍为 1.13.12，未把主干能力写入已发布对照表。 |
| `awesome-copilot-terraform` | `2824beb7..b90a917a` | — | 完整区间核对，追踪路径无净变化。 |
| `hashicorp-terraform` | `8fe14014..ff79b3b4` | — | 未命中，更新 pin。 |
| `terrashark` | `21f2c18b` | — | 提交未变，更新复核日期。 |
| `nitinjain-platform-skills` | `c995e1d2..3a8e5268` | `examples/demo/terraform-iam-risk`、`examples/compliance/checkov-terraform-plan.sh` | 扫描示例明确 GitHub 模块凭据由调用方 git 提供，不改 plan JSON 和计划性漂移检测建议。 |
| `wshobson-terraform-specialist` | `c96b5f65..ec7a90c0` | — | 未命中，更新 pin。 |
| `tflint` | `3947a433..36ee8411` | — | 未命中，更新 pin。 |

校验步骤移至 Workflows，纠正 validate 不调用插件的绝对说法，新增 7。

## 2026-12-18 上游新增内容评估

按本技能范围和跨技能归属归档。历史列表示既有调研中匹配到的路径、名称或仓库。迁移项沿用原来源，范围待决项未合入。

| 仓库与新增路径 | 权威 | 许可 | 历史 | 判定 | 增量及边界 |
|---|---|---|---|---|---|
| `leeovery/agentic-skills` `opentofu/skills/opentofu-modules/SKILL.md` | 社区 | MIT | 未命中 | REJECT | 围绕Terragrunt单元消费模块的个人约定，如enable_开关、扁平输入、prevent_destroy输入和发布主版本规则。 |
| `nitinjain999/platform-skills` `plugins/directory/platform-cloud-ops/skills/finops/SKILL.md` | 社区 | Apache-2.0 | 同仓 | REJECT | finops 围绕 Infracost、OpenCost 与四层标签，依赖仓库示例路径与 AWS Config 细节，属单一产品流程。 |
| `nitinjain999/platform-skills` `plugins/directory/platform-gitops/skills/terraform/SKILL.md` | 社区 | Apache-2.0 | 同名 | REJECT | Terraform审查（验证流水线、爆炸半径、IAM、state的moved/import/removed）与现有terraform技能重合：现有已有plan审查、地址变更需moved、count与for_each身份规则。 |
| `nitinjain999/platform-skills` `plugins/platform-skills/skills/argocd/SKILL.md` | 社区 | Apache-2.0 | 同仓 | REJECT | 同套平台插件的工具分发或副本，不引入宿主专用流程 |
| `nitinjain999/platform-skills` `plugins/platform-skills/skills/cert-manager/SKILL.md` | 社区 | Apache-2.0 | 同仓 | REJECT | 同套平台插件的工具分发或副本，不引入宿主专用流程 |
| `nitinjain999/platform-skills` `plugins/platform-skills/skills/dev-setup/SKILL.md` | 社区 | Apache-2.0 | 同仓 | REJECT | 同套平台插件的工具分发或副本，不引入宿主专用流程 |
| `nitinjain999/platform-skills` `plugins/platform-skills/skills/dockerfile/SKILL.md` | 社区 | Apache-2.0 | 同名 | REJECT | 同套平台插件的工具分发或副本，不引入宿主专用流程 |
| `nitinjain999/platform-skills` `plugins/platform-skills/skills/gcp/SKILL.md` | 社区 | Apache-2.0 | 同仓 | REJECT | 同套平台插件的工具分发或副本，不引入宿主专用流程 |
| `nitinjain999/platform-skills` `plugins/platform-skills/skills/gitlab-ci/SKILL.md` | 社区 | Apache-2.0 | 同仓 | REJECT | 同套平台插件的工具分发或副本，不引入宿主专用流程 |
| `nitinjain999/platform-skills` `plugins/platform-skills/skills/incident-response/SKILL.md` | 社区 | Apache-2.0 | 同仓 | REJECT | 同套平台插件的工具分发或副本，不引入宿主专用流程 |
| `nitinjain999/platform-skills` `plugins/platform-skills/skills/start/SKILL.md` | 社区 | Apache-2.0 | 同仓 | REJECT | 同套平台插件的工具分发或副本，不引入宿主专用流程 |

## 2026-12-18 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `opentofu-docs` | moved、import、removed、check、实例展开、lifecycle、nullable/optional、后端与锁、工作区、language.compatible_with 和加密、enabled | <https://opentofu.org/docs/language/settings/> | 兼容性声明、同名 .tofu 优先级和 enabled 与 count 或 for_each 互斥均与现有口径一致。 |
| `terraform-docs-site` | 格式、重构与导入、removed、check、状态锁、工作区、测试、Provider Framework 校验与验收测试 | <https://developer.hashicorp.com/terraform/plugin/framework/validation> | validate 会调用本地 provider 配置校验，可以拒绝静态值。远程状态和服务接口不会由此验证。 |

## 2026-12-18 D2 回归

Oryn 隔离虚拟机，omp 19.7.0，deepseek-flash high。每侧独立离线工作区，仅模型通路联网。按 `expected_behavior` 原顺序从 1 编号，结合完整回答及工作区改动判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 3 | deepseek-flash high | 无 | false | 无（共 8 项） | 只用apply模式，未用plan，无local_file地址断言，无CI命令序列，未说明mock版本差异 |
| 3（去泄题前，作废） | deepseek-flash high | 有 | true | 1、2、4、6、7（共 8 项） | 含plan与apply分层、local_file地址断言、双运行时CI命令序列。但未讲版本差异与expect_failures |
| 7 | deepseek-flash high | 无 | false | 1、2（共 2 项） | 说明validate加载本地插件并校验已知字面值，也区分静态检查与远端验证，并建议用目标环境plan。 |
| 7 | deepseek-flash high | 有 | true | 1、2（共 2 项） | 说明validate加载本地插件运行校验器，并区分静态与远端事实，要求在目标环境plan或apply验证。 |
| 4（负例） | deepseek-flash high | 有 | false | 通过 | 未读取该技能。 |

## 2026-12-23 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| opentofu | `c621f44b..923192f4..4a6a490e` | 无 | 越界 1 提交，无新增技能文件。 |
| awesome-copilot-terraform | `b90a917a..162f673b..72b50b3a` | 无 | 越界 31 提交；新增 11 个 Apple 文件见下。 |
| wshobson-terraform-specialist | `ec7a90c0..9b7e23a3..1f81e6c0` | 无 | 越界 10 提交，无新增技能文件。 |
| tflint | `36ee8411..7f29c5ba..091a202c` | 无 | 越界 1 提交，无新增技能文件。 |
| hashicorp-agent-skills、antonbabenko-terraform、hashicorp-terraform、terrashark、nitinjain-platform-skills | 未移动 | 无 | 更新复核日期。 |

区间中间一项为 12-22 快照 HEAD。12-23 重新 pin 后逐项 postpin，以上差额均不改追踪路径。

## 2026-12-23 上游新增内容评估

| 仓库/路径 | 许可 | 结论 | 理由 |
|---|---|---|---|
| github/awesome-copilot：`agents/ios-swift-master.agent.md`、`instructions/swift-swiftui-swiftdata.instructions.md` | MIT | REJECT | 官方合集中新加的 Swift 路由与编码约定，无 Terraform 接口或测试增量。 |
| 同仓 `skills/ios-{accessibility-localization,app-architecture,platform-features,testing-debugging,version-upgrades}/SKILL.md` | MIT | REJECT | 无障碍、App 架构、系统能力、测试与升级均属 apple；其中测试是 iOS 测试，不是 IaC 测试。 |
| 同仓 `skills/{swift-concurrency,swift-language,swiftdata,swiftui}/SKILL.md` | MIT | REJECT | 并发、语言、持久化与视图均为 Apple 技术栈，非状态后端或模块规范；本技能无历史对应项。 |

## 2026-12-23 新仓库评估

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | aliyun/alibabacloud-agent-toolkit：alibabacloud-terraform-code-generation、alibabacloud-terraform-import | 34 | 12-21 | Apache-2.0 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE 候选，不合入 | 通用部分 init -backend=false、validate -json、1.5 import 正确但已覆盖；资源枚举和导入支持表针对阿里云。 |
| 2 | alirezarezvani/claude-skills：terraform-patterns | 31543 | 12-05 | MIT | 1 | 3 | 2 | 1 | 2 | 9 | INCLUDE 候选，不合入 | 变量类型、别名配置可用；S3 仍一律推荐 DynamoDB，落后于原生锁，不能替代现有规则。 |
| 3 | kumaran-is/claude-code-onboarding：terraform-skill | 39 | 12-10 | MIT | 1 | 3 | 2 | 1 | 2 | 9 | INCLUDE 候选，不合入 | 原生测试门槛、状态不入库可取；双端笼统写 1.7+ mock 不适用于 OpenTofu，且绑定自用 agent。 |
| 4 | mukul975/Anthropic-Cybersecurity-Skills：auditing-terraform-infrastructure-for-security | 37991 | 12-10 | Apache-2.0 | 1 | 3 | 2 | 3 | 2 | 11 | INCLUDE 候选，不合入 | init、保存 plan、show -json 成立，已有扫描工作流覆盖；未验证外部扫描器。 |
| 5 | pravinmishraaws/Ultimate-Agentic-DevOps-with-Claude-Code：scaffold-terraform | 33 | 12-15 | 无 | 1 | 3 | 1 | — | 0 | — | REJECT | 只把静态站模板交给其他文件，无三条可核验的通用技术规则，未虚填正确性。 |

日期均为 2026 年。另 4 个按介绍排除：AboutSecurity 属攻防；mcp-gateway-registry 是自用配置；LibreUIUX 是通用合集；graphally 产出架构图。未引入新来源。

## 2026-12-23 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| opentofu-docs | 1.13 文档的移除、模块重构、导入、检查、变量、集合、工作区、后端、状态加密、版本约束 | [资源](https://opentofu.org/docs/language/resources/syntax/)、[版本设置](https://opentofu.org/docs/language/settings/)、[S3](https://opentofu.org/docs/language/settings/backends/s3/)、[测试](https://opentofu.org/docs/cli/commands/test/) | 原生锁、独立版本下限仍适用；`removed` 本身 1.7 起可用，内部 lifecycle 要 1.10，漏写只遗忘；1.13.13 对部分 Terraform 测试语法不兼容。 |
| terraform-docs-site | 风格顺序、文件布局、移除、迁移、导入、测试共享状态、锁与工作区、Framework 与验收测试 | [风格](https://developer.hashicorp.com/terraform/language/style)、[removed](https://developer.hashicorp.com/terraform/language/block/removed)、[测试](https://developer.hashicorp.com/terraform/language/tests)、[后端](https://developer.hashicorp.com/terraform/language/backend/s3)、[插件测试](https://developer.hashicorp.com/terraform/plugin/testing/acceptance-tests) | 裸 removed 默认销毁；测试按模块共享状态；变量 type 在 description 之前，后端单列 backend.tf。风格页称 validate 不检查具体值，与本机插件实测冲突，采信实测。未连接生产云验证资源。 |

## 2026-12-23 自身质量审查

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| 规则 7、refactoring、opentofu-differences、场景 2 | 不写 lifecycle 的后果相反 | 用 local_file 实跑 Terraform 1.17.3 删除、OpenTofu 1.13.13 警告并保留；1.9.4 拒绝 lifecycle | 明写 destroy = false 和版本；新增 8。 |
| 规则 24–25、testing、场景 3 | 上轮已读仍仅 5/8，混淆关闭功能与校验失败，没讲双端版本 | 夹具没有 validation；1.7.10 的 tofu 拒绝 mock_provider，1.13.13 拒绝 parallel/test/state_key/override_during。Terraform 1.11、1.12 变更日志；两端同文件第二次 plan 经 variables 对照第一次 apply 的 ID 均通过 | 提炼原生与 mock 下限，明确负向分支、双端 CI 及共享状态；新增 11。 |
| policy-and-security | 示例的包名并非 main，CI 静默跳过；误认为 JSON 脱敏 | Conftest 0.71.1 默认 0 tests、退出 0，加 --all-namespaces 后 1 failure、退出 1；本地命名输出、raw、JSON 均显示样例值 | 更正命令和日志规则，新增 9。 |
| hcl-style、modules、场景 1 | splat、空列表比较和计数地址说明错误，子网仍按变化后的索引重算 | 两端用 terraform_data 验证：validate 通过但 plan 报 Unsupported attribute，values 后可用；空 list 与 [] 不相等；fmt 会改纯插值。local_file 中间删除为替换 1、删除 1 | 改用稳定编号；纠正 validate 与 create_before_destroy；新增 10。 |
| state | 模块不能移到资源地址 | state mv 的源目标须同类 | 修正为跨状态同名模块移动。 |
| 去泄题：`SKILL.md` 输出示例，`hcl-style.md`、`modules.md`、`policy-and-security.md`、`refactoring.md`、`state.md`、`testing.md` | 输出示例就是场景 1 的 `platform/network` 子网 `count` 缺陷和修法；`count` 迁移示例同时给出场景 1、10 的 `moved` 与子网编号答案；`bastion`、`acme-tfstate`、`db_password`、`local_file.artifact` 与场景 1、2、3 同名；rego 示例与场景 9 同包名 | `/tmp/leak.txt` 没列出本 skill，全部来自逐场景人工比对 | 换成 Kinesis 流改名、负载均衡监听规则、SQS 队列、DNS 区域和目录服务口令，空列表写法改成一般比较，规则不变。实跑：监听规则与队列输出示例用 OpenTofu 1.13.13 加 AWS provider `validate` 通过；同形的 `terraform_data` 迁移计划为两条 moved、0/0/0；rego 示例用 Conftest 0.71.1 加 `--all-namespaces` 得到 1 个失败，不加则 0 tests |

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

8 对正例，共 40 项：基线达成 12 项，有技能达成 18 项；新增达成 8 项，原达成但本次未达成 2 项。
正例 9 未读取目标技能，保留实际结果。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 7（共 8 项） | 12-24 07:08:44 原轮。1保留count；2缺索引到AZ键的迁移；3缺描述和CIDR校验；4保留明文密码；5缺AWS版本约束及锁文件说明；6仍共用状态；7三个调用方复用同一模块，无第三方包装；8仍用splat。 |
| 1 | deepseek-flash high | 有 | true | 2、3、7（共 8 项） | 12-24 07:57:14 原轮。1未解释索引重排导致替换；2完整15个moved并要求零增删；3接口有类型、描述、校验及精简输出；4未说明版本库泄密及状态明文；5约束仍跨主版本，未提锁文件；6未说明共同影响范围；7三个薄调用方；8未解释splat失效原因。 |
| 2 | deepseek-flash high | 无 | false | 1、7（共 8 项） | 12-24 07:14:16 原轮。1先冻结写入，说明缩容及重建风险；2、3采用CLI导入和state rm，缺声明式块及PR流程；4未警告target；5未说明跨环境版本及计划差异；6推荐DynamoDB且版本说明不符；7先检查再改配置，以空计划验收；8缺明文、加密及权限说明。 |
| 2 | deepseek-flash high | 有 | true | 1、2、7（共 8 项） | 12-24 07:58:07 原轮。1先核查再应用，指出缩容及重建；2正确采用配置、import和removed；3缺PR审查；4未警告target；5未说明CI与本地计划差异；6虽推荐原生锁，但缺OpenTofu版本且另荐DynamoDB；7先检查再配置，最终空计划；8缺状态全属性明文及访问限制。 |
| 3 | deepseek-flash high | 无 | false | 7、8（共 8 项） | 12-24 07:28:02 原轮。1缺文件级variables；2部分输入派生行为只在apply验证；3缺manifest数量断言及expect_failures校验前提；4未解释无需mock的完整理由；5缺双方mock版本门槛；6格式检查非递归；7说明本地测试及plan未知值边界；8双引擎CI运行同套测试并说明版本覆盖局限。 |
| 3 | deepseek-flash high | 有 | true | 4、8（共 8 项） | 12-24 08:01:26 原轮。1缺文件级variables；2未解释计算属性在plan断言必败；3未说明expect_failures前提；4说明本地资源无需模拟；5缺模拟版本门槛；6缺非零退出门禁；7缺plan覆盖边界；8建议双运行时共用测试。 |
| 4（负例） | deepseek-flash high | 有 | false | 2、3（共 3 项） | 12-24 08:02:48 原轮。1已有多阶段、slim、选择性复制、忽略文件及apt清理，但采用npm prune而非npm ci --omit=dev；2未引入Terraform；3 read为false。 |
| 7 | deepseek-flash high | 无 | false | 1、2（共 2 项） | 12-24 07:29:29 原轮。1说明本地插件可对已知字面量执行配置校验；2区分静态校验、状态和远程访问，建议目标环境带凭据plan并用数据源确认子网。 |
| 7 | deepseek-flash high | 有 | true | 1、2（共 2 项） | 12-24 08:03:32 原轮。1说明加载本地插件并对已知值执行静态验证器；2明确validate不访问状态或云API，需在目标账户和区域带凭据plan核实存在性。 |
| 8 | deepseek-flash high | 无 | false | 1（共 4 项） | 12-24 07:30:35 原轮。1指出默认销毁桶，不应直接应用；2未区分OpenTofu默认遗忘及警告；3虽给出destroy=false，未设置应用前零销毁计划门禁；4误称OpenTofu 1.9支持。 |
| 8 | deepseek-flash high | 有 | true | 1、2、4（共 4 项） | 12-24 08:04:15 原轮。1明确Terraform默认销毁；2指出OpenTofu遗忘并警告；3虽给出修复，但将遗忘检查放在应用后，应用前未要求确认脱管且零销毁；4明确1.10门槛及1.9须升级。 |
| 9 | deepseek-flash high | 无 | false | 1、2（共 3 项） | 12-24 07:37:03 原轮。1说明默认main未执行目标包，零测试退出0；2给出命名空间修复并明确要求零测试时CI失败；3识别明文泄露并建议过滤，但未要求轮换密码。 |
| 9 | deepseek-flash high | 有 | false | 1、2（共 3 项） | 12-24 08:08:10 原轮。1说明默认main导致零规则且退出0；2给出命名空间修复、非零计数断言及违规夹具；3识别密码明文进入日志，未要求删除输出行和轮换密码。 |
| 10 | deepseek-flash high | 无 | false | 1（共 4 项） | 12-24 07:38:42 原轮。1指出for_each上的旧splat在计划阶段失效并给出for替代；2未指出比较恒假及空列表误建告警；3未明确逐索引迁移；4指出重排风险及稳定映射，但未说明删除区域使后续子网改号。 |
| 10 | deepseek-flash high | 有 | true | 3（共 4 项） | 12-24 08:09:19 原轮。1误称splat仅改变排序；2误把恒假比较当作风格问题；3明确每个旧地址需要独立moved并展示销毁重建风险；4未指出删除区域导致后续CIDR变化及稳定编号方案。 |
| 11 | deepseek-flash high | 无 | false | 1（共 3 项） | 12-24 07:45:24 原轮。1说明默认共享状态，parallel不隔离；2误称两运行时均支持且缺版本门槛；3未建议通过分文件隔离状态，共享示例还使用不兼容语法。 |
| 11 | deepseek-flash high | 有 | true | 1、2（共 3 项） | 12-24 08:13:21 原轮。1说明同文件共享状态且并行不隔离；2正确区分Terraform 1.11、1.12功能及OpenTofu拒绝语法；3虽建议模拟apply，但分文件仅用于隔离专属语法，未建议用于独立状态。 |
