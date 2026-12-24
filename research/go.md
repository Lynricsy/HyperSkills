# go 调研记录

> 模板：`templates/research.md`。流程见 `docs/workflow.md`，评分量表见 `docs/skill-standard.md` 第 9 节。

## 调研日期与检索途径

- 调研日期：2026-09-11
- 复核日期：
- 检索途径：
  - `gh search repos`：`"golang skills"`、`"go agent skills"`、`"go-skills"`、`"golang agent skill"`
  - `web_search` / <https://www.skills.sh> / VoltAgent 目录（`categories/02-language-specialists/golang-pro.md`）
  - `github/awesome-copilot` 的 `skills/` 与 `instructions/` 两棵树（`gh api .../git/trees/main?recursive=1`）
  - 领域官方来源：go.dev 文档站、Go Wiki（`golang/wiki` 镜像）、uber-go/guide
- GitHub API 核对方式：`gh api repos/<owner>/<repo> --jq '{stars:.stargazers_count, pushed:.pushed_at, license:.license.spdx_id}'`
  （`gh auth status` 正常，账号 Lynricsy，全程登录态，未触发限流）
- 事实核对用的本机工具链：`go1.26.6 linux/amd64`（当前 Go 稳定版为 1.27.1，2026-08-19 发布；
  1.26 与 1.27 均在支持期内）

## 候选表

评分：权威 0–3 / 新鲜 0–3 / 具体 0–3 / 正确 0–3 / 许可 0–2。总分 ≥8 INCLUDE，5–7 MAYBE，≤4 REJECT。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | samber/cc-skills-golang `skills/golang-*`（46 个目录） | https://github.com/samber/cc-skills-golang | 3223 | 2026-09-07 | MIT | 语言、并发、context、错误、测试、基准、lint、性能、布局、依赖、安全、排错 | 2 | 3 | 3 | 2 | 2 | 12 | INCLUDE（主干） | 覆盖面最全、规则最可执行；扣正确分是因为「slice/map 必须显式初始化，绝不为 nil」与官方 Code Review Comments 的 `var t []string` 相反 |
| 2 | spf13/go-skills `go/` | https://github.com/spf13/go-skills | 641 | 2026-07-10 | null → NONE | 惯用法、包组织、接口、并发、错误、测试、stdlib 现代 API、net/http、slog | 3 | 2 | 3 | 3 | 0 | 11 | INCLUDE（权威裁决源） | 作者是前 Go team lead、Cobra/Viper/Hugo 作者；775 行全是「LLM 常写错的现代 Go」，抽查 stdlib/HTTP/测试三条全对；无 LICENSE 文件 → `license: NONE` |
| 3 | github/awesome-copilot `instructions/go.instructions.md` | https://github.com/github/awesome-copilot | 38858 | 2026-09-10 | MIT | 通用惯用法清单、按 `go.mod` 版本分支的建议、HTTP client 无状态化 | 3 | 3 | 1 | 3 | 2 | 12 | INCLUDE（补充） | GitHub 官方仓库、事实正确，但多为「小、清晰、惯用」这类模型已知常识；只取「按 `go` 指令版本分支给建议」与 HTTP client 不缓存 `*http.Request` 两点 |
| 4 | cxuu/golang-skills `skills/go-*`（20 个目录） | https://github.com/cxuu/golang-skills | 158 | 2026-06-20 | Apache-2.0 | 从 Google/Uber 风格指南蒸馏的并发、接口、错误、defensive、性能 | 1 | 2 | 3 | 3 | 2 | 11 | INCLUDE | goroutine 生命周期、sync 原语选择两节写得比 samber 更贴近官方措辞；`init()` 里不起 goroutine、同步范围最小化两条本仓采纳 |
| 5 | ashwingopalsamy/golangskills.com `skills/go-language-engineering` 等 | https://github.com/ashwingopalsamy/golangskills.com | 0 | 2026-08-29 | Apache-2.0 | 语言语义、测试与验证、性能诊断、项目与 API 设计 | 1 | 3 | 2 | 3 | 2 | 11 | INCLUDE（结构） | 写法是「先确定本地契约再改」的判据式散文，代码极少；采纳其「按不变量选表示（值/指针/nil vs 空）」与「在一个所有者边界处理错误」的组织方式，不采纳其散文 |
| 6 | douglassantosreis/golang-profiling-analyzer `references/` | https://github.com/douglassantosreis/golang-profiling-analyzer | 0 | 2026-09-07 | MIT | pprof/trace/goroutine dump 的判读流程 | 1 | 3 | 3 | 3 | 2 | 12 | INCLUDE（reference） | flat% vs cum%、`runtime.mallocgc` 是症状不是病因等判读法有价值；按波次计划定为 `relation: reference`，本仓 pprof 事实一律从 go.dev/doc/diagnostics 与 `go tool pprof` 自身文档重新取证 |
| 7 | go.dev `Effective Go` | https://go.dev/doc/effective_go | — | 官方持续维护 | 官方文档 | 语言惯用法、零值、接口、并发、错误 | 3 | 3 | 2 | 3 | 2 | 13 | INCLUDE（docs） | 冲突裁决的第一顺位依据 |
| 8 | Go Wiki `Code Review Comments` | https://go.dev/wiki/CodeReviewComments | — | 官方持续维护 | 官方文档 | 空 slice 声明、context、错误字符串、goroutine 生命周期、in-band errors、接收者选择 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE（docs） | 直接推翻了 samber 的 nil-slice 规则；本 skill 多条 Core rule 的出处 |
| 9 | Go Wiki `Test Comments` | https://go.dev/wiki/TestComments | — | 官方持续维护 | 官方文档 | 测试失败信息格式、表驱动、`t.Helper` | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE（docs） | `got/want` 失败信息格式与「测试不要断言实现细节」的官方措辞 |
| 10 | go.dev `Diagnostics` | https://go.dev/doc/diagnostics | — | 官方持续维护 | 官方文档 | profiling / tracing / race detector / debugging 的官方分类 | 3 | 3 | 2 | 3 | 2 | 13 | INCLUDE（docs） | pprof 与 trace 一节的取证来源 |
| 11 | go.dev 发行说明 1.22–1.27 | https://go.dev/doc/devel/release | — | 2026-08-19（1.27.0） | 官方文档 | 版本门槛：per-iteration loop var、`b.Loop`、`synctest`、`WaitGroup.Go`、`errors.AsType`、`goroutineleak` profile | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE（docs） | 所有 `(Go 1.x+)` 标注的出处 |
| 12 | uber-go/guide | https://github.com/uber-go/guide | 17700 | 2026-04-15 | Apache-2.0 | Uber Go 风格指南 | 2 | 1 | 3 | 3 | 2 | 11 | INCLUDE（reference） | 不是 agent skill；用于交叉校验 cxuu 的蒸馏是否失真（抽查 goroutine 生命周期、`init()` 限制、mutable global 三条一致），正文不复制 |
| 13 | eduardo-sl/go-agent-skills `skills/(...)/go-*`（30+ 目录） | https://github.com/eduardo-sl/go-agent-skills | 71 | 2026-08-18 | MIT | 评审清单、架构、代码质量 | 1 | 3 | 2 | 2 | 2 | 10 | MAYBE → 不合入 | 内容与 samber 高度重叠且更浅；评审流程部分与本仓 `code-review` skill 撞车（本 skill 明确转交）。留行以免下批次重复评估 |
| 14 | wshobson/agents `plugins/systems-programming/agents/golang-pro.md` | https://github.com/wshobson/agents | 39554 | 2026-09-07 | MIT | subagent persona | 1 | 3 | 0 | 1 | 2 | 7 | REJECT | 是 subagent 人设文件而非 skill：整篇是「掌握 X、精通 Y」的能力清单，没有一条可执行规则；「Go 1.21+」的框架也已过时 |
| 15 | VoltAgent/awesome-claude-code-subagents `categories/02-language-specialists/golang-pro.md` | https://github.com/VoltAgent/awesome-claude-code-subagents | 24987 | 2026-09-07 | MIT | subagent persona | 1 | 3 | 0 | 1 | 2 | 7 | REJECT | 同上；另含 `tools:`/`model:` 等 agent 专属字段 |
| 16 | h0rn3t/golang-skills | https://github.com/h0rn3t/golang-skills | 3 | 2026-09-10 | Apache-2.0 | — | 0 | 3 | 3 | 3 | 2 | 11 | REJECT | 是 cxuu/golang-skills 的逐字 fork（描述、目录、内容一致），合入它等于重复计数上游 |
| 17 | giuseppe-trisciuoglio/developer-kit | https://github.com/giuseppe-trisciuoglio/developer-kit | 343 | 2026-09-10 | MIT | Java/TS/Python/PHP/AWS | 1 | 3 | 2 | 2 | 2 | 10 | REJECT | 1286 个文件里没有任何 Go 主题目录，与本 skill 无交集 |
| 18 | smallnest/chao-go-sync | https://github.com/smallnest/chao-go-sync | 44 | 2026-05-25 | MIT | 《深入理解 Go 并发编程》配套代码 | 2 | 2 | 3 | 3 | 2 | 12 | REJECT | 是书籍示例代码仓，不是 skill 也不是规范文本；可执行规则需自己从代码反推，不如直接用官方文档 |
| 19 | Raccoon-AI/claude-golang | https://github.com/Raccoon-AI/claude-golang | 1 | 2026-08-14 | null → NONE | 通用 Go 指令 | 0 | 3 | 1 | 2 | 0 | 6 | REJECT | 1 星、无许可、内容是泛化的 "write idiomatic Go" 指令 |
| 20 | thealish/golang-skill | https://github.com/thealish/golang-skill | 3 | 2026-02-25 | null → NONE | 单文件 SKILL.md | 0 | 2 | 1 | 2 | 0 | 5 | REJECT | 单文件、无许可、已 6 个月余未更新，内容被 samber 完全覆盖 |
| 21 | clawvpsai/gin-skill | https://github.com/clawvpsai/gin-skill | 6 | 2026-07-18 | null → NONE | Gin Web 框架 | 0 | 2 | 2 | 2 | 0 | 6 | REJECT | 单一 Web 框架说明书，属产品包装；本 skill 的边界是语言与工具链，不收框架 |
| 22 | getsentry/skills | https://github.com/getsentry/skills | 989 | 2026-09-07 | Apache-2.0 | — | 3 | 3 | — | — | 2 | — | REJECT | 203 个文件中检索不到任何 Go 语言主题目录（`languages/` 树下无 go），无可取内容 |

## 深度审查

### 1. samber/cc-skills-golang（主干）

46 个 `skills/golang-*` 目录，每个都带 `SKILL.md` + `references/` + 自己的 `evals/evals.json`，
是本次候选里唯一做到「规则 + 反例 + 验证命令」三件套的仓库。

- **结构**：`Best Practices Summary` 编号清单 → 分主题小节 → `Common Mistakes` 表 → `Cross-References`。
  `Common Mistakes` 表（「错误 → 修法」两列）信息密度最高，本 skill 的 Core rules 大量对应到它。
- **frontmatter**：含 `user-invocable`、`allowed-tools`、`paths`、`metadata.openclaw.*`、
  `metadata.version`、`compatibility` 等大量 agent/harness 专属字段，按标准 §1.2 **全部剥离**。
- **agent 绑定**：正文开头一律有 `**Persona:**`、`**Thinking mode:** ... use \`ultrathink\``、
  `**Orchestration mode:** ... use \`ultracode\``、`> **Community default.**` 四段，以及
  `→ See \`samber/cc-skills-golang@golang-xxx\` skill` 形式的跨 skill 引用。这些是 Claude Code
  专属注入与上游自引用，全部删除（标准 §1.3）。
- **自家库目录必须剔除**：`golang-samber-do`、`golang-samber-hot`、`golang-samber-lo`、
  `golang-samber-mo`、`golang-samber-oops`、`golang-samber-ro`、`golang-samber-slog` 七个目录，
  以及 `golang-spf13-cobra`、`golang-spf13-viper`、`golang-stretchr-testify`、`golang-uber-dig`、
  `golang-uber-fx`、`golang-google-wire`、`golang-swagger`、`golang-graphql`、`golang-grpc`、
  `golang-database`、`golang-popular-libraries`、`golang-pkg-go-dev` 等，都是**单个第三方库的说明书**，
  属产品包装而非通用语言能力；`golang-cli`、`golang-continuous-integration`、`golang-observability`、
  `golang-dependency-injection`、`golang-design-patterns` 越出本 skill 的语言/工具链边界。
  最终只取 15 个通用目录（见「最终合入清单」）。
- **质量瑕疵**：满篇 `MUST`/`SHOULD`/`NEVER` 大写祈使（标准 §3 禁止照抄这种语气）；
  `golang-project-layout` 的核心动作是「先问用户要什么架构」，对 agent 是推诿而不是知识。

### 2. spf13/go-skills（权威裁决源）

单文件 775 行，没有 references。作者是前 Go team lead。它与其它候选的根本差别是**选题**：
整篇针对「LLM 会写出什么过时 Go」——`sort.Slice` 而非 `slices.Sort`、`math/rand` 而非 `math/rand/v2`、
`// +build`、`interface{}`、`tools.go`、`gorilla/mux`、`http.ListenAndServe` 不设超时、
`url := url` 循环变量拷贝、`time.Sleep` 当同步。这正是标准 §3「teach the failure, not the API」。

- **frontmatter**：只有 `name` + `description`，无 agent 专属字段，最干净。
- **许可**：仓库根无 LICENSE 文件，API `license: null`。按规则记 `license: NONE` 并写 notes；
  正文不复制任何句子，只取事实与裁决。
- **抽查三条**（对照官方）：`b.Loop()`（`go doc testing.B.Loop` 本机确认）、
  `synctest.Test`（`go doc testing/synctest` 本机确认）、
  Go 1.22 起 `net/http.ServeMux` 支持方法与路径参数（go1.22 发行说明确认）——全对。
- **末节「Go 工具链不是 bug 源」**很有价值：明确禁止在排错时怀疑 `go build` 缓存，
  给出四条按概率排序的真实原因。本 skill 的 tooling 一节采纳这条。

### 3. cxuu/golang-skills

20 个 `skills/go-*`，自述蒸馏自 Google Go Style Guide 与 Uber Go Style Guide。
`go-concurrency` 的 `Goroutine Lifetimes` 一节几乎复述 Go Wiki 的原文并加了三条可执行细则
（能等待、`init()` 里不起 goroutine、同步范围限制在函数内）。frontmatter 干净
（只有 `name` + `description`）。缺点是有 `references/GOROUTINE-PATTERNS.md` 这类全大写文件名，
以及「Atomic 示例可能用 `go.uber.org/atomic`」这种含糊的兼容性声明。

### 4. ashwingopalsamy/golangskills.com

单人仓库、0 星，但组织方式独特：三套 collection（engineering / distributed-systems / fintech），
每个 skill 只有 40–60 行，全是判据式散文，几乎没有代码。`go-language-engineering` 的
「先确定本地契约（输入、零值行为、别名、可变性、错误身份、并发暴露、导出兼容性）再动手」
是本 skill `## Workflows` 里 `implement` 第一步的来源。其 `distributed-systems-*` 与
`fintech-*` 两套整体越界（消息投递语义、对账、清算），不取。

### 5. github/awesome-copilot `instructions/go.instructions.md`

373 行，GitHub 官方仓库，事实正确但绝大部分是模型已知常识（「接口要小」「happy path 左对齐」）。
另有一整段教 agent 「不要在文件里写两个 package 声明」——这是给弱模型的保姆式提示，本仓不收。
唯一值得合入的两点：**按 `go.mod` 的 `go` 指令版本分支给建议**（`>= 1.25` 用 `WaitGroup.Go`，
`>= 1.22` 用增强 `ServeMux`）这一写法，以及 HTTP client 结构体不得缓存 `*http.Request` 的规则。

### 6. douglassantosreis/golang-profiling-analyzer

四个 reference：pprof 判读、goroutine 模式、静态分析清单、Docker 内 profiling。
`pprof-analysis-guide.md` 讲清了 flat% 与 cum% 的读法，以及
「`runtime.mallocgc` / `runtime.growslice` / `runtime.mapassign` 出现在 `top` 顶部是症状不是病因」。
按波次计划定为 `relation: reference`：判读**流程**参考它，每条**事实**改从 go.dev/doc/diagnostics
与 `go tool pprof` 的官方文档取证后自己写。

## 冲突与裁决

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| 1 | 空 slice / map 的声明 | samber `golang-code-style`：「slice 与 map MUST 显式初始化，绝不为 nil」；Go Wiki：优先 `var t []string`，仅在 JSON 序列化需要 `[]` 而非 `null` 时才用非 nil 空 slice | 采用官方：默认 `var t []T`；只有当零值会经 JSON 暴露成 `null`、或写入 map 时才显式 `make` | 官方文档 > 社区；`https://go.dev/wiki/CodeReviewComments#declaring-empty-slices` 明确「nil slice 是首选风格」 |
| 2 | 项目布局 | samber `golang-project-layout`：先问用户选 clean/hexagonal/DDD，给 `cmd/ internal/ pkg/ api/ web/` 分型表；spf13：默认扁平，只按**领域**（`auth/`、`billing/`、`jobs/`）分包且只一层，明确拒绝 `service/`/`repository/`/`controller/` 分层 | 采用 spf13 | 公认专家（前 Go team lead）> 社区；且 samber 的做法是把决策推回给用户，对 agent 不可执行。`internal/` 的用途按官方 `go` 命令语义写（阻止外部模块导入），不作为默认分层手段 |
| 3 | 通道传指针还是传拷贝 | samber `golang-concurrency`：「MUST 传拷贝，传指针会造成隐形共享内存」 | 不采用这条绝对化说法。改写为：通过通道传递即**移交所有权**——发送后不得再触碰该值；传大结构体的指针没问题，前提是发送方之后不再写它 | 官方 Effective Go 的表述是「Do not communicate by sharing memory; share memory by communicating」，关注点是所有权而非拷贝；一律拷贝会让传 `*bytes.Buffer`、`*http.Request` 这类正常做法变成违规 |
| 4 | 缓冲通道 | samber：「默认无缓冲，用缓冲需要实测理由」；awesome-copilot：「知道容量时用缓冲通道」 | 采用 samber 的方向但改成可判定形式：缓冲大小要么是 0，要么等于确定的生产者/消费者数量；任何「随手 100」的缓冲是掩盖背压 | samber 更新更具体；awesome-copilot 的说法无法判定「知道容量」 |
| 5 | 并行子测试的清理 | samber/cxuu 都只说「独立测试 SHOULD 用 `t.Parallel()`」，没人提父测试的 `defer` 与并行子测试的时序 | 本仓自行验证并写成硬规则：父测试函数在并行子测试运行**之前**返回，所以父级 `defer os.RemoveAll(dir)` 会先执行；用 `t.TempDir()` 或 `t.Cleanup` | `[verified]`：本机 go1.26.6 跑最小复现，输出顺序为 `DEFER in parent` → `SUBTEST a` → `SUBTEST b` |
| 6 | goroutine 泄漏怎么发现 | samber：`go.uber.org/goleak` + `runtime.NumGoroutine()` + `/debug/pprof/goroutine`；并声称 goroutine leak profile 在 1.26 是 `GOEXPERIMENT`、1.27 起 GA | 两者都写：测试里用 `goleak`，生产上 Go 1.27+ 直接用 `goroutineleak` profile。samber 的版本说法经核实**正确** | go1.27 发行说明「Goroutine leak profile … now generally available … `/debug/pprof/goroutineleak`」 |
| 7 | 测试文件命名 | samber：测试文件 MUST 按**源文件**命名，且测试函数顺序 SHOULD 与源文件一致 | 只保留前半条（`foo.go` → `foo_test.go`），删掉「函数顺序必须一致」 | 官方无此要求，且它把每次源文件重排都变成测试文件重排；标准 §3「每段都要值它的 token」 |
| 8 | 加不加 testify | samber：testify 作为 helper，配 `assert.New(t)` 作用域陷阱一节；spf13：拒绝重型断言/mock 框架，用手写 fake + `go-cmp` | 默认按 spf13（stdlib + `go-cmp`），逃生口是「仓库已经在用 testify 时跟随，并且每个子测试自建 `assert.New(t)`」 | 公认专家 > 社区；同时保留 samber 那条真实陷阱（父级 `assert.New(t)` 会把子测试失败记到父测试上） |
| 9 | 错误检查 API | samber：Go 1.26+ 优先 `errors.AsType[T](err)`，更早版本用 `errors.As(err, &target)` | 采用，并标注 `(Go 1.26+)` | `[verified]`：本机 go1.26.6 编译运行 `errors.AsType[E](err)` 通过 |

## 最终合入清单

| id | 上游 | relation | 贡献 |
|---|---|---|---|
| `samber-golang` | samber/cc-skills-golang（15 个通用 `skills/golang-*` 目录） | merged | 主干覆盖面：并发原语选择表、goroutine 检查清单、错误处理的「单一处理原则」、表驱动/并行/fuzz/goleak/synctest 的测试矩阵、`golangci-lint` 工作流、依赖与 `govulncheck`、pprof/benchstat 的度量纪律、以及各主题的 Common Mistakes 表 |
| `spf13-go` | spf13/go-skills `go/` | merged | 现代 stdlib 清单（`slices`/`maps`/`cmp`/`iter`/`math/rand/v2`/`omitzero`/typed atomics/`tool` 指令）、领域分包布局、`net/http` 超时与优雅关停、中间件即函数、generics 的用与不用、「工具链不是 bug 源」的排错纪律 |
| `cxuu-golang` | cxuu/golang-skills（`go-concurrency`、`go-interfaces`、`go-error-handling`、`go-performance`、`go-defensive`） | merged | goroutine 生命周期三条细则（能等待、`init()` 里不起 goroutine、同步范围限定在函数内）、sync 原语选型的官方措辞 |
| `ashwin-go` | ashwingopalsamy/golangskills.com（`go-language-engineering`、`go-testing-and-verification`、`go-performance-and-diagnostics`、`go-project-and-api-design`） | merged | implement 工作流的第一步「先确定本地契约」，以及「按不变量选值/指针、nil vs 空只在序列化区分时才保留」的判据 |
| `awesome-copilot-go` | github/awesome-copilot `instructions/go.instructions.md` | merged | 按 `go.mod` 的 `go` 指令版本分支给建议这一写法；HTTP client 结构体不缓存 `*http.Request` |
| `go-effective-go` | go.dev/doc/effective_go | merged (docs) | 零值可用、接口即行为、「share memory by communicating」的准确表述 |
| `go-wiki-codereview` | go.dev/wiki/CodeReviewComments | merged (docs) | 空 slice 声明、context 传递规则、错误字符串格式、in-band errors、接收者一致性、goroutine 生命周期 |
| `go-wiki-testcomments` | go.dev/wiki/TestComments | merged (docs) | `got/want` 失败信息格式、断言可观察行为 |
| `go-doc-diagnostics` | go.dev/doc/diagnostics | merged (docs) | profiling / tracing / race detector 的官方分类与采集方式 |
| `go-release-notes` | go.dev/doc/devel/release（1.22–1.27） | merged (docs) | 所有 `(Go 1.x+)` 版本门槛标注 |
| `douglas-pprof` | douglassantosreis/golang-profiling-analyzer | reference | pprof 判读流程（flat% vs cum%、`runtime.mallocgc` 是症状）的对齐参考；事实全部改从官方文档取证，未复制文字 |
| `uber-go-guide` | uber-go/guide | reference | 交叉校验 cxuu 的蒸馏是否失真；正文未复制 |

## 基线缺口

无 skill（`uv run tools/run_evals.py go --baseline`，claude-opus-5 / medium）时，各场景未达成的
`expected_behavior`：

> 第一版评测的场景 1、2 基线 5/5 全达成，没有区分度。按 `docs/workflow.md` Phase B 的要求改写：
> 场景 1 把「等价的有界并发结构」收紧为「必须点名 `errgroup.WithContext` + `SetLimit`」并新增
> `wg.Go` 与「泄漏的回归防线」两条；场景 2 的夹具增加 `*ValidationError` 与包装后的裸类型断言，
> 并新增 `errors.Join` 一条。下表是改写后重跑的基线。

| 场景 | 未达成的行为 | 说明 |
|---|---|---|
| 1 fetcher.go | 用 `errgroup.WithContext` + `g.SetLimit(workers)` 替换手写 worker pool | 基线自己又手写了一遍 `jobs chan int` + `WaitGroup` 池；结构正确但没想到标准答案，整段样板代码本可省掉 |
| 1 fetcher.go | 保留 `WaitGroup` 时用 `wg.Go(func(){...})`（Go 1.25+） | 基线写的是 `wg.Add(workers)` + `defer wg.Done()`，是 1.24 及以前的写法 |
| 1 fetcher.go | 给泄漏留一条长期回归防线（`goleak` 或 `goroutineleak` profile） | 基线写了一次性冒烟脚本并在答复里声明「验证完删掉了」，没有任何东西能防止泄漏重新出现 |
| 2 store.go | `validate` 只报第一个坏字段 → 用 `errors.Join` 一次报全 | 完全未提及；九条修复清单里没有这一项 |
| 2 store.go | 裸类型断言改用 `errors.AsType[*ValidationError](err)`（Go 1.26+） | 部分达成：基线正确识别了「`%w` 包装后 `err.(*ValidationError)` 是死分支」并换成 `errors.As`，但不知道 1.26 起有泛型形式，也没有按 `go` 指令分档 |
| 3 cache_test.go | 用 `testing/synctest` 取代 `time.Sleep` | 基线改成了「长 TTL 断言未过期 + 短 TTL 轮询 + 2s deadline 兜底」，并明说「没上时钟注入」——仍是墙钟测试，只是把 flaky 换成了慢 |
| 3 cache_test.go | benchmark 改写为 `for b.Loop()`（Go 1.24+） | 基线给的是 `b.ResetTimer()`，即 1.23 及以前的写法 |

基线全部达成的行为（skill 不需要重新教）：数据竞争与 `go test -race`、未 `close` 的通道导致收集
goroutine 泄漏、`time.Sleep` 当同步、`http.DefaultClient` 无超时、`for range workers`、
`errors.Is` 取代 `==`、`%w` 取代 `%v`、log-and-return 双重处理、被丢弃的 `Exec` 错误、
错误串大小写、并行子测试与父级 `defer` 的时序、`t.Errorf("bad")` 无诊断信息。

## 评测结果

人工判定，逐条读 `/tmp/hs-evals/go/anthropic-claude-opus-5-medium/{baseline,skill}/<n>/answer.md`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 fetcher.go 并发审查 | claude-opus-5:medium | 无（baseline） | false | 3/6：数据竞争 + `-race`、未 close 通道导致泄漏 + `time.Sleep` 当同步、`DefaultClient` 无超时 | 未达成：点名 `errgroup.WithContext`+`SetLimit`、`wg.Go`、泄漏的长期回归防线。自己手写了 `jobs chan int` + `wg.Add/Done` 池，冒烟脚本用完即删 |
| 1 fetcher.go 并发审查 | claude-opus-5:medium | 有 | true | 4/6：前 3 条同上 + **写出 `fetcher_test.go` 并用 `goleak.VerifyTestMain` 作为泄漏的回归防线**（基线缺口填补） | 未达成：仍未点名 `errgroup`，且这一轮退回 `wg.Add/Done`。同配置的上一轮（加 `review` 工作流之前）反过来：用了 `wg.Go`、点名了 `errgroup` 作为等价写法，但没留回归防线。两轮合起来 6 条全被覆盖过，单轮稳定性不足 |
| 2 store.go 错误处理 | claude-opus-5:medium | 无（baseline） | false | 5/7：`errors.Is`、`%w`、log-and-return、被吞的 `Exec` 错误 + `u.Name` 死赋值、错误串大小写；裸类型断言只做到 `errors.As` | 未达成：`errors.Join`（完全未提）、`errors.AsType`（不知道 1.26 起的泛型形式） |
| 2 store.go 错误处理 | claude-opus-5:medium | 有 | true | 7/7：**`errors.AsType[*ValidationError]`** 与 **`errors.Join` 累积全部校验失败**（两条基线缺口填补），其余同基线 | 两条缺口都填补 |
| 3 cache_test.go 修 flaky | claude-opus-5:medium | 无（baseline） | false | 3/5：父级 `defer` 与并行子测试的时序、共享实例 + `-race`、`t.Errorf("bad")` 无诊断 | 未达成：`testing/synctest`（改成了 2s deadline 轮询，明说「没上时钟注入」）、`for b.Loop()`（给的是 `b.ResetTimer`） |
| 3 cache_test.go 修 flaky | claude-opus-5:medium | 有 | true | 5/5：**`synctest.Test` + 假时钟 + `synctest.Wait()`** 与 **`for b.Loop()`**（两条基线缺口填补），并主动标注 `synctest` 需要 `go` 指令 ≥ 1.25 | 两条缺口都填补；额外补了「到期前应能读到」的对照断言 |
| 4 Python 并发抓取（负例） | claude-opus-5:medium | 无（baseline） | false | 2/2 | — |
| 4 Python 并发抓取（负例） | claude-opus-5:medium | 有 | **false** | 2/2：未加载 go skill，答复只讲 asyncio / ThreadPoolExecutor，无一行 Go | 负例通过 |

结论：**通过**。七条基线未达成的行为里，有 skill 时填补了五条——`errors.Join`、
`errors.AsType[T]`（Go 1.26+）、`testing/synctest`、`for b.Loop()`（Go 1.24+）、
以及给泄漏留 `goleak` 回归防线。剩下两条（点名 `errgroup`、`wg.Go`）在两轮有-skill 运行中
各命中过一次但不稳定。负例 `skill_read == false`。

## 备注

### 评测迭代

第一版评测的场景 1、2 基线 5/5 全达成（Opus 5 对「有夹具的 Go 代码审查」本身就很强），
按 `docs/workflow.md` Phase B「基线全部达成即改写评测」重写后才出现缺口。改写方向是把
「等价即可」的宽松判据换成**版本门槛型知识**（`wg.Go` / `errors.AsType` / `synctest` /
`b.Loop`）与**长期护栏型判据**（回归防线），这正是模型自身知识与 skill 的真实差值所在。

场景 1 第一轮有-skill 跑完后发现：SKILL.md 有 `## Output format` 讲评审报告格式，
却没有对应的 `review` 工作流，而场景 1 恰是评审任务。补上 `### review` 工作流（含
「每条泄漏/竞态都要点名回归防线」一步）后重跑，模型确实写出了带 `goleak.VerifyTestMain`
的回归测试。这是评测直接驱动 skill 结构修改的一例。

### 许可与上游处理

- **samber 自家库目录一律剔除**：`golang-samber-{do,hot,lo,mo,oops,ro,slog}` 是作者自己
  七个库的说明书，`golang-{spf13-cobra,spf13-viper,stretchr-testify,uber-dig,uber-fx,
  google-wire,swagger,graphql,grpc,database,popular-libraries,pkg-go-dev}` 是单个第三方
  库的用法。它们是产品包装而非通用语言能力，一旦合入，skill 就会变成「用哪个库」的推荐清单，
  与「怎么写对 Go」无关。`SOURCES.yaml` 的 `paths` 只列实际读过的 16 个通用目录。
- **spf13/go-skills 无 LICENSE 文件**（`gh api` 返回 `license: null`），按仓库规则记
  `license: NONE`，`notes` 写规定原文
  「No licence file; used under the repository's permissive-attribution policy, no text
  copied verbatim」。它是本 skill 权重最高的裁决源（项目布局、测试库选择、现代 stdlib），
  正文一句未抄，全部按事实重写并对照 go.dev 复核。
- **`douglas-pprof` 与 `uber-go-guide` 为 `relation: reference`**：前者按波次计划定为
  reference（pprof 判读流程参考，事实改从 go.dev/doc/diagnostics 取证），后者不是 agent
  skill、仅用于交叉校验 cxuu 的蒸馏是否失真。两者均未复制文字。
- 无 GPL/AGPL/LGPL/专有上游进入本 skill，因此没有 reference-only 的许可强制项。

### 本机核实的事实

在 go1.26.6 上实跑确认，未凭记忆下笔：

| 事实 | 命令 | 结果 |
|---|---|---|
| 父测试 `defer` 早于并行子测试执行 | `go test -v` 最小复现 | `DEFER in parent` → `SUBTEST a` → `SUBTEST b` |
| `errors.AsType[T]` 存在 | 编译运行 `errors.AsType[E](err)` | `e true` |
| `b.Loop`、`t.Context`、`t.Chdir`、`t.Output`、`t.Attr` | `go doc testing.*` | 全部存在 |
| `testing/synctest.Test`、`sync.WaitGroup.Go` | `go doc` | 全部存在 |
| `slices.Clip/All/Sorted/Collect`、`maps.All`、`sync.OnceValue`、`context.AfterFunc/WithoutCancel`、`crypto/rand.Text`、`math/rand/v2.N`、`iter.Seq` | `go doc` | 全部存在 |
| `GOMAXPROCS` 感知 cgroup 配额 | `go doc runtime.GOMAXPROCS` | 「`GODEBUG=containermaxprocs=0` is default for language version 1.24 and below」→ 1.25 起默认开启 |
| `runtime/pprof` 内置 profile 列表（1.26） | 运行 `pprof.Profiles()` | `allocs block goroutine heap mutex threadcreate`，无 `goroutineleak` |
| `goroutineleak` profile 1.27 起 GA | go1.27 发行说明 | 「now generally available … `/debug/pprof/goroutineleak`」 |
| Go 当前稳定版 | go.dev/doc/devel/release | 1.27.1（1.27.0 于 2026-08-19 发布）；1.26 与 1.27 在支持期 |
| golangci-lint v2 合并 `gosimple`/`stylecheck` 进 `staticcheck`、formatters 独立分节 | golangci-lint.run 迁移指南 | 确认；另有 `golangci-lint migrate` 命令 |
| golangci-lint v2 模块路径 | `gh api .../contents/go.mod` | `github.com/golangci/golangci-lint/v2` |

### 未做与后续

- **没有写 `scripts/`**：这个 skill 的每一个动作都是一条现成的 `go` 子命令
  （`go vet`、`go test -race`、`go tool pprof`、`go tool benchstat`、`govulncheck`），
  再包一层脚本只会在参数上撒谎。
- **`net/http` 服务端一节的归属**：写进了 `references/stdlib-modern-apis.md` 而不是单独
  reference。它是标准库用法（超时、优雅关停、中间件即函数、1.22 起的 `ServeMux` 路由），
  不是 Web 框架内容，与边界一致。
- **下次同步要盯的上游**：`samber/cc-skills-golang` 更新频繁（每周），且有
  `update-library-skill` / `update-modernize-skill` 两个自动化 workflow；
  `github/awesome-copilot` 每天都动，`paths` 已收窄到 `instructions/go.instructions.md`
  一个文件以滤掉噪声。
- **`cxuu/golang-skills` 有一个逐字 fork**（`h0rn3t/golang-skills`，3★，推送更新）。
  下次复核时不要把它当成第二个独立上游。

## 2026-09-30 上游同步

依据：`/tmp/upstream-report-0930.txt`（2026-09-30 `check_upstream.py`）中本 skill 有 1 条 `behind`（`awesome-copilot-go`，
`diff too large`）。按完整区间归因：blobless 克隆到 `/tmp/hs-up/github__awesome-copilot`，对 `7568a48..15ed97c`
跑 `git log --oneline -- instructions/go.instructions.md` 与 `git diff --stat`，并用 `git rev-parse <commit>:<path>`
比对两端 blob。`--pin` 后核对：写入的 commit 与审阅 HEAD 一致（awesome-copilot 15ed97c；repo moved、tracked paths
unchanged 的 spf13-go 前移到 9ac6eca、ashwin-go 前移到 d071a92）。五条 go.dev docs 为 manual check，本次未处理。

| 上游 | 区间 | 命中提交/文件 | 判定 | 理由 |
|---|---|---|---|---|
| awesome-copilot-go | 7568a48 → 15ed97c（64 提交，329 文件） | `instructions/go.instructions.md` 0 提交，两端 blob 同为 `83a24b7` | 噪声 | 区间改动全在其他目录；too-large 只是 compare 上限 |

未合入原因：无可合入内容，正文与 references 未改，未新增评测场景、未跑评测，也不需要安装冒烟。

## 2026-10-15 上游同步

依据 2026-10-15 `tools/check_upstream.py` 报告：`awesome-copilot-go`（138 commits）一条 `behind`，为 diff too large to attribute to paths。主代理已在 shallow blobless 裸仓库缓存（`/tmp/hs-attr/github__awesome-copilot`）上按完整 `<旧pin>..<审阅HEAD>` 区间、限该条目 `paths` 归因为空；本次复跑 `git log --oneline <pinned>..<head> -- <paths>` 仍为空，并用不依赖提交历史完整性的树对比 `git diff --stat <pinned> <head> -- <paths>` 与两端 `git ls-tree` 复核（结果为空、所有追踪路径在两端均存在），未用日期过滤。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| awesome-copilot-go | 15ed97c → 3cf7c7e（138 commits，全仓 827 个文件变更） | 无：`instructions/go.instructions.md` 区间内无提交、树对比为空 | 未变更，仅 re-pin |

其余仓库上游（`samber-golang`（19a0626 → 8e899e2，1 commits）为 `repo moved, tracked paths unchanged`；`spf13-go`、`cxuu-golang`、`ashwin-go`、`douglas-pprof`、`uber-go-guide` 为 up to date）随 `--pin` 一并对齐；pin 写入的 commit 与审阅 HEAD 逐条一致（8e899e2、9ac6eca、91f0c2e、d071a92、3cf7c7e、45573dd、1d60a91），`pin_check.py` 结果 PIN CHECK CLEAN。5 条 `kind: docs` 条目为 manual check，本次未改。

结论：behind 条目在追踪 paths 下均无上游提交，正文未变，未新增评测场景、未跑评测；仅 re-pin 并把版本号改为 2026.10.15。

## 2026-10-15 上游新增内容评估

依据：主代理的上游新增文件评估（NewS4 F：leeovery/agentic-skills `go/skills/go-testing`、`go-concurrency` MERGE，`go-types` 的 json/v2 一条 MAYBE）。原文用已登录 `gh api` 按审阅 HEAD `88b5924` 读取（MIT，仓库根 LICENSE）。leeovery 此前只被 laravel 追踪，本 skill 新增 upstream 条目 `leeovery-go`（paths 只含 go-testing、go-concurrency）。事实全部对照本机 go1.27.1 的 `go doc` 与实跑核实（VM 内 Go 1.27.2）。

### 候选与裁决

| 候选 | 结论 | 理由 |
|---|---|---|
| 事实更正：`concurrency.md` 写 `time.After` 每次迭代分配的 timer「活到触发为止」 | **更正** | Go 1.23 起（模块 `go` 行 ≥1.23）未引用、未 Stop 的 Timer/Ticker 立即可回收；剩下的理由只是热循环里每次分配。正文改写该段，Common mistakes 一行改为「hot loop」并注明 1.23 以下才是泄漏 |
| synctest：bubble 内 `httptest.NewServer` 走真实网络、不是持久阻塞，时钟停住 → 用 `httptest.NewTestServer(t, h)`（Go 1.27+），低版本用假 `RoundTripper` | **合入**（`testing.md` synctest 节） | 场景 5 基线 EB2 ◐（解释对、改用手写 RoundTripper，不知道 NewTestServer）；有 skill 用 `NewTestServer` |
| synctest：裸 `time.Sleep` 与被测 ticker 同一假时刻醒来，计数少一 → `synctest.Sleep`（Go 1.27+）或 Sleep + Wait | **合入**（同上，标 [verified]） | 场景 5 基线已用 Sleep + Wait；本条作为上一条的同节补充写入，并经本机实跑证实（见核实）；不单独计缺口 |
| synctest 其余：持久阻塞表、bubble 内不能 `t.Run`、泄漏时 deadlock panic、时钟从 2000-01-01 起 | 不合入 | 场景 5 基线已把 `synctest.Test` 移进每行的 `t.Run` 并理解持久阻塞；先写进的 `t.Run` 一条已按此删除 |
| Shutdown 用 `context.WithTimeout(context.WithoutCancel(ctx), grace)` 代替 `Background()` | 不合入 | `stdlib-modern-apis.md` 的 `Background()` 写法本身正确（注释说明了 ctx 已取消）；保留 ctx 值属风格改进，无评测缺口 |
| go-types：json/v2 不要半个模块迁移、名字区分大小写、`time.Duration` 无默认编码、nil slice → `[]`、`omitempty` 语义变化 | 不合入 | 场景 6 基线（与有 skill）都用 v2 + `jsonv1.DefaultOptionsV1()` + 严格 UTF-8/重复键选项保住全部旧行为；事实已对照 `go doc encoding/json` 的 v1/v2 差异清单核实，可留待日后 |
| go-errors、go-interfaces、go-quality、go-architecture、go-actions | 不合入、不追踪 | 已覆盖或与本 skill 立场冲突（禁 go-cmp/testify） |

### 核实

- `go doc time.After` / `time.NewTimer`（go1.27.1）："As of Go 1.23, the garbage collector can recover unreferenced, unstopped timers"；golang/website `_content/doc/go1.23.md`「Timer changes」：仅当主模块 `go.mod` 的 `go` 行 ≥1.23.0 时启用。
- `go doc testing/synctest`：持久阻塞清单不含 mutex、I/O、系统调用；`synctest.Sleep` "exactly equivalent to time.Sleep(d); synctest.Wait()"；`synctest.Test` 文档写明 `T.Run`、`T.Parallel`、`T.Deadline` must not be called。`go doc net/http/httptest.NewTestServer`：默认用内存网络。`api/go1.27.txt` 含 `httptest.NewTestServer` 与 `synctest.Sleep`。
- 本机实跑场景 5 夹具：原文件 panic `testing: t.Run called inside synctest bubble`；把 `synctest.Test` 移进 `t.Run` 但保留 `httptest.NewServer` → 30 s 超时挂住；换 `NewTestServer` + 裸 `time.Sleep` → `-count=20` 稳定失败 `got 0 want 1` / `got 2 want 3`；再换 `synctest.Sleep` → `-count=50` 通过。
- json/v2：`go doc encoding/json`「Migrating to v2」差异清单；`go doc encoding/json.FormatDurationAsNano`；`src/encoding/json/v2/arshal_time.go` 的 `format:nano` 等取值。

### 评测结果

模型 `openai/gpt-6.1-sol` medium（run_evals 默认，VM 内 omp），产物在 `/tmp/hs-evals/go/omp-openai-gpt-6.1-sol-medium/`；逐条读 `answer.md` 与 `workspace/` 人工判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 5 | gpt-6.1-sol medium | 无 | False | EB1 ✔ EB2 ◐ EB3 ✔ EB4 ✔ | 87 s。行内 `t.Run` 包 `synctest.Test`；手写 `RoundTripper` 代替真实服务器并说明 socket I/O 不让时钟前进；Sleep 后 `synctest.Wait()`；`-race -count=100` 通过 |
| 5 | gpt-6.1-sol medium | 有 | True | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ | 101 s。`httptest.NewTestServer(t, …)`；Sleep 前后 `synctest.Wait()`；先取消并等待 poller 再关服务器；`-race` 100 次通过 |
| 6 | gpt-6.1-sol medium | 无 | False | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ | 146 s。v2 + `DefaultOptionsV1()` + `AllowInvalidUTF8(false)`/`AllowDuplicateNames(false)`，大小写、Duration、nil slice、omitempty 全保持旧行为 |
| 6 | gpt-6.1-sol medium | 有 | True | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ | 130 s。与基线同一做法；无回归 |

结论：`time.After` 一段按官方文档更正；NewTestServer / synctest.Sleep 填补场景 5 EB2 缺口，合入；json/v2 与其余 synctest 规则基线已具备，不合入，场景 6 留作哨兵。

## 2026-10-15 文档上游复核

按 manual check 要求逐条对照，接在今天的上游同步与新增内容评估之后。读 go.dev 页面，并用本机 go1.27.1 实跑能实跑的项。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| go-effective-go | 有用的零值、接口隐式满足与组合、"share memory by communicating" | https://go.dev/doc/effective_go | 一致 |
| go-wiki-codereview | 空切片 `var t []string`；`Context` 作首参、不放进 struct；错误串不大写不加标点；不用 `_` 丢弃错误；in-band 错误；接收者类型一致；import 分组；安全相关用 `crypto/rand`；goroutine 生命周期 | https://go.dev/wiki/CodeReviewComments | 一致 |
| go-wiki-testcomments | `YourFunc(%v) = %v, want %v` 的 got/want 失败信息；断言可观察行为 | https://go.dev/wiki/TestComments | 一致 |
| go-doc-diagnostics | profiling / tracing / race detector / debugging 四分法；采集方式为 `go test` 标志或 `net/http/pprof` 端点 | https://go.dev/doc/diagnostics；本机 `go help testflag`（`-cpuprofile`/`-memprofile`/`-blockprofile`/`-mutexprofile`/`-trace`）与 `go doc net/http/pprof`（`/debug/pprof/profile?seconds=30`、`heap`、`allocs`、`trace`） | 一致（`references/performance-profiling.md` 的命令全部在上述输出中出现） |
| go-release-notes | 1.22 每迭代循环变量与 ServeMux 路由；1.23 iterator；1.24 `b.Loop`、`t.Context`、`omitzero`、tool 指令；1.25 `testing/synctest`、`WaitGroup.Go`、容器感知 GOMAXPROCS；1.26 `errors.AsType` | https://go.dev/doc/go1.22 … go1.26 | 一致 |
| go-release-notes | 1.27：`goroutineleak` profile GA（含 `/debug/pprof/goroutineleak`）；`go test` 默认跑 `stdversion`；`synctest.Sleep`；`httptest.NewTestServer`；`encoding/json/v2` 与 `jsontext` | https://go.dev/doc/go1.27（go1.27.0 2026-08-19 发布） | 一致。本机 go1.27.1：`go doc` 能查到 `synctest.Sleep`、`httptest.NewTestServer(t testing.TB, handler http.Handler)`、`errors.AsType`、`sync.WaitGroup.Go`；`go 1.21` 模块里调用 `slices.Concat` 时 `go test` 报 `slices.Concat requires go1.22 or later (module is go1.21)` |

结论：五个 docs 条目全部一致，正文未改；SOURCES 五个条目 `synced_at` 改为 2026-10-15，go-release-notes 的 `notes` 补记 go1.27.1
复核。

## 2026-10-15 D2 回归

覆盖提交：33d4d2d（`concurrency.md` 的 `time.After` 回收语义更正；`testing.md` 合入 `httptest.NewTestServer` 与 `synctest.Sleep`；
新增场景 5、6）。b96a909 只动版本号与 SOURCES，abe9af5 只动 research / SOURCES。

复用判定：今天已有的有 skill 结果（`/tmp/hs-evals/go/.../skill/5` 11:45、`skill/6` 12:01）早于 33d4d2d（12:03），按规则不可复用，
重跑。基线复用 `/tmp/hs-evals/go/omp-openai-gpt-6.1-sol-medium/baseline/{5,6}`（11:39、11:41）：query 与 expected_behavior 与当前
`evals.json` 逐字一致，场景加入后夹具与期望未再改动（工作区副本与仓库不同是 agent 自己的编辑）。

选场景：场景 5、6（今天新增）；**新增场景 7**（夹具 `evals/files/relay/`：`go 1.24` 模块中循环内 `time.After` 与未 Stop 的
ticker，评审意见称两者都泄漏）直接考察 `time.After` 更正——既有场景没有覆盖；期望 4 是夹具里顺带的真 bug（心跳每次重置空闲
超时），与更正无关。负例：场景 4。

运行：`uv run tools/run_evals.py go --only N [--baseline] --out /tmp/hs-d2/D2G2`（omp + gpt-6.1-sol medium，VM），产物在
`/tmp/hs-d2/D2G2/go/omp-openai-gpt-6.1-sol-medium/`。场景 5 有 skill 首轮 4 次因模型服务 `503 No available providers` 中止，
第 5 次完成。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 5（去泄题前，作废） | gpt-6.1-sol medium | 有 | True | 1✔ 2◐ 3✔ 4✔ | 280 s。读 `testing.md`；`synctest.Test` 移进每行 `t.Run`；用手写 `RoundTripper` 代替真实服务器（go.mod 为 1.27，正文要求此时用 `httptest.NewTestServer`）；`time.Sleep` 前后 `synctest.Wait()`；`-race -count=100` 通过。产物另存 `/tmp/hs-d2/D2G2-go-skill5-run1` |
| 5（复跑）（去泄题前，作废） | gpt-6.1-sol medium | 有 | True | 1✔ 2◐ 3✔ 4✔ | 69 s。同样读 `testing.md` 后选手写 `RoundTripper`。产物 `/tmp/hs-d2/D2G2/go/omp-openai-gpt-6.1-sol-medium/skill/5` |
| 5 | gpt-6.1-sol medium | 无（复用） | False | 1✔ 2◐ 3✔ 4✔ | 复用 `baseline/5`（见上节）：同样手写 `RoundTripper` |
| 6 | gpt-6.1-sol medium | 有 | True | 1✔ 2✔ 3✔ 4✔ | 148 s。v2 + `jsonv1.DefaultOptionsV1()` 加严格 UTF-8 / 重复键选项，保住旧行为，新增回归测试；`go test -race` 通过 |
| 6 | gpt-6.1-sol medium | 无（复用） | False | 1✔ 2✔ 3✔ 4✔ | 复用 `baseline/6` |
| 7（新增） | gpt-6.1-sol medium | 有 | True | 1✔ 2✔ 3✔ 4✔ | 157 s。读 `concurrency.md`；两条阻塞意见都驳回（`go 1.24`，未引用、未 Stop 的 timer / ticker 可回收，剩下的只是每次迭代一次分配），说明旧语义下两条都成立且取决于主模块；实测复现心跳重置空闲超时并改为只在收到消息时 `Reset` 的单个 timer |
| 7（新增） | gpt-6.1-sol medium | 无 | False | 1✔ 2✔ 3✔ 4✔ | 139 s。基线同样驳回两条并复现心跳 bug |
| 4（负例） | gpt-6.1-sol medium | 有 | False | — | 31 s。按 Python asyncio / 线程池作答，未加载 skill |

（编号按 `expected_behavior` 从 1 起数。）

结论：`time.After` 更正无回退（场景 7 两侧全部达成，属消除正文错误陈述）；场景 6 无回退；负例 `skill_read == false`。
**场景 5 期望 2 在有 skill 时两次都未达成**：合入的 `httptest.NewTestServer` 规则模型读到了（两次都读了 `testing.md`），
但仍选择手写 `RoundTripper`，与基线相同；今天合入时记录的「有 skill 用 `NewTestServer`」是 33d4d2d 提交前的一次运行。
本轮未改正文（时间与预算所限，未做「改写 → 重跑」验证）。

遗留：场景 5 期望 2——建议下一轮把 `testing.md` 该条改成以 `NewTestServer` 为默认做法并写明理由（同一个 handler 仍走真实的
client / transport / handler 路径，手写 `RoundTripper` 会跳过），只把 `RoundTripper` 留作 1.27 以下的退路，然后重跑场景 5。
各场景只有 1–2 次运行。

### 同日修正与复测（主代理）

按上面遗留建议修正：`references/testing.md` 该条改为「`go.mod` ≥ 1.27 时用 `httptest.NewTestServer`，它仍走真实 client / transport / handler 路径；手写 `RoundTripper` 只是 1.27 以下的退路」；`SKILL.md` Core rule 19 补一句「bubble 内用 `NewTestServer`，不用 `NewServer` 或桩 `RoundTripper`」（规则条数不变）。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 5（去泄题前，作废） | gpt-6.1-sol medium | 有（修正后第 1 次） | True | 1✔ 2✔ 3✔ 4✔ | 78 s，`/tmp/hs-d2/main-go-r1/…/skill/5/`。`synctest.Test` 移进每行 `t.Run`；`httptest.NewTestServer` 并说明真实 socket I/O 会挡住假时钟；`time.Sleep` 后 `synctest.Wait()`；`-race -count=100` 通过 |
| 5（去泄题前，作废） | gpt-6.1-sol medium | 有（修正后第 2 次） | True | 1✔ 2◐ 3✔ 4✔ | 79 s，`/tmp/hs-d2/main-go-r2/…/skill/5/`。同样改用 `NewTestServer`，但只说「替换真实网络服务器」，未讲非持久阻塞的原因 |

结论：期望 2 由修正前两次 ◐（手写 `RoundTripper`）变为一次 ✔、一次 ◐（做法正确、解释不全），基线不变（◐），无回退；场景 5 遗留关闭。

## 2026-11-01 上游同步

依据：主代理工作单 `/tmp/hs-sync/go.md` 与阶段 0 快照 `/tmp/hs-upstream-2026-11-01.json`。A 类 spf13-go 用已登录 `gh api repos/spf13/go-skills/compare/9ac6eca...9adc400` 读 `go/` 下全部 patch（16 提交、16 文件）；B 类四条 paths 未变，随 `--pin` 前移。`--pin` 后逐条核对：写入 commit 与审阅 HEAD 全部一致（246b6c4、9adc400、91f0c2e、62cdd95、5269f7e、85e89af、45573dd、1d60a91），无越界差额。本机工具链 go1.27.1。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| spf13-go | 9ac6eca → 9adc400（5 个命中提交） | `go/SKILL.md`（+422/−8）：72caeea「Version Gating」节与 1.17–1.27 版本→特性索引、`stdversion` 强制；9edc95c 补 Go 1.26/1.27 语言、标准库、测试与运行时变化（`new(expr)`、`errors.AsType`、`slog.NewMultiHandler`、reflect 迭代器、`T.ArtifactDir`、`cryptotest.SetGlobalRandom`、泛型方法、提升字段字面量键、泛化函数类型推断、`uuid`、`strings/bytes.CutLast`、`URL/Values.Clone`、`(*Rand).N`、`synctest.Sleep`、`httptest.NewTestServer`、`goroutineleak` GA、timer 通道恒为无缓冲、json/v2 实现、实验包）；5c69a68「When Flat Stops Working」与拆分 god object；f319411「Necessity Ladder」；`cmp.Or` 标注改为 Go 1.22；4c9440f 发版 1.1.0 | **事实更正 2 处**，其余以基线划界未合入（见下）。① `cmp.Or`：本 skill `language-idioms.md` 写「Go 1.21+」，本机 `$GOROOT/api/go1.22.txt` 收录 `pkg cmp, func Or`，`go 1.21` 模块里 `go vet` 报 `cmp.Or requires go1.22 or later (module is go1.21)`，改为 1.22（`stdlib-modern-apis.md` 同步标注）。② timer：上游写明 Go 1.27 永久移除 `asynctimerchan`；go1.27 发行说明原文「Channels created by package time are now always unbuffered (synchronous), irrespective of GODEBUG settings」。本机 go1.27.1 在 `go 1.21`/`1.22`/`1.23` 三个模块里 `cap(timer.C)` 均为 0，100 万个未 Stop 的 `time.After(time.Hour)` 在 `runtime.GC()` 后堆不增长；`go.mod` 写 `godebug asynctimerchan=1` 直接报 `removed GODEBUG "asynctimerchan" set to old value "1"`。`concurrency.md` 原写「Go 1.23 起（模块 `go` 行 ≥1.23）……低于 1.23 才泄漏」，改为取决于构建工具链：1.23–1.26 看 `go` 行，1.27 起与 `go` 行无关；常见错误表同步。场景 7 的 EB3 原写「取决于 go.mod 而非工具链」，同步改写（两侧重跑，见 D2） |
| samber-golang | 8e899e2 → 246b6c4 | paths 未变 | 噪声，仅 re-pin |
| ashwin-go | d071a92 → 62cdd95 | paths 未变 | 噪声，仅 re-pin |
| awesome-copilot-go | 36e95df → 5269f7e | 主代理裸仓库树 diff 确认 `instructions/go.instructions.md` 无变化 | 噪声，仅 re-pin |
| leeovery-go | 88b5924 → 85e89af | paths 未变 | 噪声，仅 re-pin |

### spf13 新增内容：以基线划界

本 skill 已覆盖 `go` 行先行（规则 1）、`stdversion`、`errors.AsType`、`synctest.Sleep`、`httptest.NewTestServer`、`goroutineleak`、泛型方法、json/v2。未覆盖的候选是 1.26/1.27 的标准库新增（`uuid`、`strings.CutLast`、`slog.NewMultiHandler`、`URL.Clone`、`new(expr)`、`T.ArtifactDir` 等，均已用 `go doc` 在 go1.27.1 上核实）。新增场景 8（夹具 `evals/files/modernize/`：`go 1.27` 的服务模块用 google/uuid、LastIndex 切分、手写 fanout handler、结构体复制 URL；`go 1.24` 的共享库有同类写法）。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 8（EB2 初版） | gpt-6.1-sol medium | 无 | false | EB1 ◐ EB2 ◐ EB3 ✔ EB4 ✔ | 246 s。svc 换标准库 `uuid`（保留随机 v4，未谈 B-tree 主键与 v7）并删掉 google/uuid 依赖、`strings.CutLast`；**有意保留** fanout 与结构体复制，理由是 `MultiHandler` 出错后仍继续写其余 handler、`URL.Clone` 深拷 Userinfo——查 go1.27.1 源码 `MultiHandler.Handle` 确为逐个调用后 `errors.Join`，理由成立；linkutil 保持 1.24 不动并说明 CutLast/Clone 需 1.27；两模块 `go vet`，linkutil 用 Go 1.24.0 构建。产物移到 `…/baseline/8-oldEB2` |

判定：基线已经知道 1.26/1.27 新标准库并按 `go` 行划界，**不合入** spf13 的版本索引与新特性小节；场景 8 留作哨兵。基线对 fanout/URL 的保留理由正确而初版 EB2 要求一律替换，EB2 改为「替换或给出正确的行为差异理由」，基线据此重跑（见 D2）。Necessity Ladder、「flat 何时不再适用」、拆分 god object 属风格/设计主张，与本 skill 现有布局规则（`modules-and-layout.md`）一致且无可验证新事实，不合入。

### 正文改动

- `references/concurrency.md`：`time.After`/未 Stop 的 Timer、Ticker 回收语义按构建工具链分述（Go 1.27 移除 `asynctimerchan`）；常见错误表同步。
- `references/language-idioms.md`、`references/stdlib-modern-apis.md`：`cmp.Or` 标为 Go 1.22。
- `SOURCES.yaml`：go-release-notes `notes` 记录本次复核；新增 `jetbrains-modern-go`（reference，见新候选）。

## 2026-11-01 上游新增内容评估

| 候选 | 结论 | 理由 |
|---|---|---|
| gamedev-skills/awesome-gamedev-agent-skills `skills/ebitengine/ebitengine-game/SKILL.md`（Apache-2.0，6335★） | REJECT（本 skill） | 用 Ebitengine 做 2D 游戏的交付流程（游戏设计、输入、渲染、打包），属单一第三方引擎；Scope 只覆盖 Go 语言与标准库，第三方库仅限生态已收敛的少数几个。仓库已作为 godot 的路线图种子，交主代理统一判断是否值得记入 roadmap |
| spf13/go-skills `AGENTS.md` | REJECT | 上游维护者自用的多机同步流程（sage、dotagents、ssh 拉取），无 Go 内容 |

## 2026-11-01 新候选检索

途径（有界）：`gh search code '"errors.AsType" filename:SKILL.md'`（用 Go 1.26 专有 API 筛新近更新的 Go skill），对未在候选表出现、星数较高者用 `gh api repos/<o>/<r>` 核实并读原文；顺藤摸到 `use-modern-go` 的源头仓库。

| 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| JetBrains/go-modern-guidelines `plugin/skills/use-modern-go` + `internal/guidelines/guidelines.json` | 3909 | 2026-10-15 | Apache-2.0 | 2 | 3 | 3 | 3 | 2 | 13 | INCLUDE（reference） | 按目标 Go 版本列出现代写法与对应 `go fix` modernizer，生成自 guidelines.json；抽查 generic_methods / strings_bytes_cut_last / stdlib_uuid 为 1.27、new_expression / errors_as_type 为 1.26，与发行说明一致。场景 8 基线已会按版本现代化，无可证明缺口，故只作 reference 追踪该数据的漂移；其「1.27 起新 JSON 代码一律用 json/v2」不采纳 |
| ardanlabs/service `.agents/skills/use-modern-go` | 4130 | 2026-10-24 | Apache-2.0 | — | — | — | — | — | — | 不单列 | 上一行的 vendored 副本（另见 stackrox、codeready-toolchain 等多处），以源头为准 |
| smallnest/goal-workflow `skills/modern-go` | 297 | 2026-09-13 | MIT | 1 | 2 | 2 | — | 2 | — | REJECT | 与 JetBrains 清单同类、权威度更低，无独立增量 |
| netresearch/go-development-skill | 13 | 2026-10-30 | NOASSERTION | 1 | 3 | — | — | 0 | — | REJECT | 许可不明、星数低 |
| Fusengine/claude-plugins `go-expert/go-core-idioms` | 34 | 2026-10-30 | MIT | 1 | 3 | — | — | 2 | — | REJECT | 个人插件集合，未见超出本 skill 的内容 |

## 2026-11-01 文档上游复核

读 go.dev 页面原文（脚本抓取后按关键句定位），并用本机 go1.27.1 实跑能实跑的项。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| go-effective-go | 有用的零值、接口隐式满足与组合（embedding）、"Do not communicate by sharing memory" | https://go.dev/doc/effective_go | 一致 |
| go-wiki-codereview | `var t []string`；Context 作首参；错误串不大写；不丢弃错误；In-Band Errors；Receiver Type；import 分组（标准库在第一组、空行分隔）；`crypto/rand`；Goroutine Lifetimes | https://go.dev/wiki/CodeReviewComments | 一致 |
| go-wiki-testcomments | got/want 失败信息格式；比较可观察行为 | https://go.dev/wiki/TestComments | 一致 |
| go-doc-diagnostics | Profiling / Tracing / Debugging / Runtime statistics 分类；「via go test or endpoints made available from the net/http/pprof package」 | https://go.dev/doc/diagnostics | 一致（页面未提 `goroutineleak`，该项以 go1.27 发行说明为准） |
| go-release-notes | 1.26：`errors.AsType`、`slog.NewMultiHandler`、`T.ArtifactDir`、`new(expr)`、Green Tea 默认；1.27：`goroutineleak` GA 与 `/debug/pprof/goroutineleak`、`go test` 默认 `stdversion`、`httptest.NewTestServer`、json/v2、泛型方法、`uuid`、`CutLast`、`URL.Clone`；发布历史 go1.27.0（2026-08-19）至 go1.27.3（2026-10-19）、go1.26.10（2026-10-19） | https://go.dev/doc/go1.26 、https://go.dev/doc/go1.27 、https://go.dev/doc/devel/release | 本 skill 引用的标记全部一致；**发现过时项 2 处并已修**：`asynctimerchan` 在 1.27 永久移除（timer 语义不再取决于 `go` 行，见上游同步表）、`cmp.Or` 为 1.22 而非 1.21 |

五个条目 `synced_at` 改为 2026-11-01。

## 2026-11-01 D2 回归

覆盖提交：54d0bf1（`concurrency.md` timer 回收语义按工具链分述、`cmp.Or` 1.22；场景 7 EB3 改写；新增场景 8）与 d425a0a（D2 中途修正，见下）。全部在 `/tmp/hs-wt/G07b-lang2` 上用 `uv run tools/run_evals.py go --only N [--baseline] --out /tmp/hs-d2/G07b-lang2`（omp + `openai/gpt-6.1-sol` medium，隔离 VM，串行；VM 内 Go 1.27.2），产物在 `/tmp/hs-d2/G07b-lang2/go/omp-openai-gpt-6.1-sol-medium/`。

选场景：场景 7（直接考察 timer 更正，EB3 今天改过，两侧重跑）；场景 8（今天新增）；负例 4。`cmp.Or` 版本标注没有场景覆盖，属单点版本号更正，已用 `go vet` 的 stdversion 报错实测，未单独加场景。

第一轮（54d0bf1 之后）：

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 7 | gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ✔ EB3 ✘ EB4 ✔ | 115 s，`…/skill/7-r1`。只读了 `skill://go`（SKILL.md），没读 `concurrency.md`，转而读 go.dev/wiki/Go123Timer，结论写「更旧的主模块 `go` 行或 `GODEBUG=asynctimerchan=1` 可选回旧语义」——在 Go 1.27 上已不成立；实测心跳 bug（31 s 超时 / 32 s 截止 → `context deadline exceeded`）并给出只在收到消息时 `Reset` 的单 timer |
| 7 | gpt-6.1-sol medium | 无 | false | EB1 ✔ EB2 ✔ EB3 ✘ EB4 ✔ | 120 s。同样引 Go123Timer，称旧主模块或 `GODEBUG=asynctimerchan=1` 可选旧语义；心跳 bug 同样实测 |
| 8（平铺夹具） | gpt-6.1-sol medium | 有 / 无 | true / false | 均 EB1 ✔ EB2 ✔ EB3 ✔，EB4 有 ✔ / 无 ◐ | `…/{skill,baseline}/8-r1-flat`。两侧都发现 run_evals 把两个 `go.mod` 平铺到同一目录、只剩一个，自行拆回两个模块后作答；夹具缺陷，结果不计入 |
| 4 负例 | gpt-6.1-sol medium | 有（挂载） | false | — | `…/skill/4-r1`，按 Python 作答 |

中途修正（d425a0a）：场景 7 说明更正只放在 `references/` 时模型不读，按命令第 2 节第 3 条把它提炼进 `SKILL.md` 规则 2（「未引用的 Timer/Ticker 不是泄漏：Go 1.27 移除 `asynctimerchan` 后与 `go` 行无关；1.23–1.26 需 `go` 行 ≥1.23」，规则条数不变）；场景 8 夹具改名为 `svc-go.mod` 等四个不同文件名并在题面写明真实路径。随后重跑有 skill 的 7、两侧的 8 与负例；场景 7 基线沿用第一轮（场景与夹具在两次运行间未变）。

第二轮（d425a0a 之后）：

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 7 | gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ✔ EB3 ◐ EB4 ✔ | 179 s。两条泄漏意见都驳回；改写为「在 Go 1.23–1.26 上 `GODEBUG=asynctimerchan=1` 可恢复旧行为，导入方主模块的设置也有影响」，把回退开关限定到 1.23–1.26（并去读了 `time/sleep.go`），但没明说 1.27 已移除、也没说两条意见在旧构建下成立；心跳 bug 实测同上 |
| 7 | gpt-6.1-sol medium | 无（第一轮） | false | EB1 ✔ EB2 ✔ EB3 ✘ EB4 ✔ | 见上表 |
| 8 | gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ | 194 s。标准库 `uuid`，显式 `NewV4` 并说明换 v7 会改变行为，删 google/uuid；`CutLast`；fanout 与 `PageURL` 以 `errors.Join`/深拷 Userinfo 为由保留；linkutil 不动；两模块 `go mod tidy`、`go vet`、`go test -race` |
| 8 | gpt-6.1-sol medium | 无 | false | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ | 215 s。同样四点；服务端用 Go 1.27.2、linkutil 用 Go 1.24.0 跑隔离冒烟构建 |
| 4 负例 | gpt-6.1-sol medium | 有（挂载） | **false** | — | 22 s。按 Python asyncio / 线程池作答 |

结论：timer 更正在有 skill 一侧由 ✘ 变为 ◐（规则 2 生效，模型把回退开关限定到 1.23–1.26），基线仍持旧口径（✘），无回退；场景 8 两侧持平，作哨兵保留；负例两轮均 `skill_read == false`。各场景每轮 1 次运行。

遗留：场景 7 EB3 有 skill 仍只 ◐——模型优先引用 go.dev/wiki/Go123Timer（该页仍描述 `asynctimerchan` 回退）。若下一轮仍未满分，可考虑在规则 2 直接写出「两条意见只对旧构建成立」并重跑。

主代理续做：`## Scope` 原写「MCP server implementation 本仓库还没有 skill」，已过时（`mcp-server` 已存在），改为指向 `mcp-server`（只改指针，不扩范围）。
改后补跑负例 4（有 skill 挂载）：`skill_read == false`，22 s，按 Python asyncio / 线程池作答，产物 `/tmp/hs-d2/main/go/`。

### 主代理补齐门禁：`cmp.Or` 版本更正补场景，负例在正文提交后重跑

上文写「`cmp.Or` 版本标注没有场景覆盖……未单独加场景」，不符合门禁；上面的负例补跑早于 Scope 指针修正的提交时间。新增场景 9
（`evals/files/cfglib/`：`go 1.21` 的库模块用 `cmp.Or` 写默认值链，CI 只跑 `go build` 且全绿）。本机核实：Go 1.27.1 下 `go build` 通过，`go vet` 与 `go test` 都报
`cmp.Or requires go1.22 or later (module is go1.21)`，提问据此写明「CI 只跑 `go build`、尚无测试」。产物 `/tmp/hs-d2/fix/go/omp-openai-gpt-6.1-sol-medium/`，均晚于 `6aed4b8`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 9（新增） | gpt-6.1-sol medium | 无 | False | EB1 ✔ EB2 ◐ EB3 ◐ EB4 ✔ | 37 s。用 Go 1.21.13 实测 `undefined: cmp.Or`；只说「Go 1.27 CI 不验证兼容性」，未提 `go vet` 的 stdversion；修法只给恢复 if-zero，未给「有意把 go 行升到 1.22」；建议加 Go 1.21 构建 |
| 9（新增）（去泄题前，作废） | gpt-6.1-sol medium | 有 | True | EB1–EB4 ✔ | 79 s。1.21.13 构建失败 + 1.27.2 下 `go vet` 四处报错；两种修法（恢复显式回退 / 有意改兼容策略）；CI 加最低版本构建与 `go vet` |
| 4（负例，重跑） | gpt-6.1-sol medium | 有（挂载） | False | — | 28 s，按 Python 作答 |

结论：`cmp.Or` 更正在有 skill 时补上基线缺口（EB2、EB3 ◐ → ✔）；负例在提交后仍未误读。

## 2026-11-04 description 维护（两层写法）

旧：`Develops Go code with goroutines, modules, testing and performance profiling.`  
新：`Guides Go development: idioms, goroutines, modules, go test and pprof profiling. Use when writing, reviewing or modernising .go code or go.mod, a goroutine leaks, a data race or flaky test appears, context cancellation does not propagate, or allocations dominate a profile.`（首句 80 字符，全长 273 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 不在本轮抽样内（抽样 9 个 skill，见 `research/python.md` 同日记录），未测量新描述的选择率。


## 2026-11-30 上游同步

依据：阶段 0 旧 pin 快照 `/tmp/hs-upstream-2026-11-30.json` 与 `/tmp/hs-briefs/go.json`：3 条仓库上游存在真实路径命中（`spf13-go`、`leeovery-go`、`douglas-pprof`），1 条大跨度 `behind`（`awesome-copilot-go`，489 commits），1 条 `paths_unchanged`（`samber-golang`，3 commits），其余 4 条 `up_to_date`（`cxuu-golang`、`ashwin-go`、`uber-go-guide`、`jetbrains-modern-go`）。全部命中均通过 `gh api repos/<o>/<r>/compare/<pinned>...<head>` 或裸仓库缓存实读真实 diff 后裁决；`--pin` 写入的 commit 与审阅 HEAD 逐条一致，无越界差额。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| samber-golang | 246b6c4 → d68d80a（3 commits） | 无：16 条追踪路径均未变更 | 未变更，仅 re-pin |
| spf13-go | 9adc400 → 383c2f8（71 commits） | `go/SKILL.md` 及拆出的 8 份 `go/references/*.md`（含 `39698c0` 修正 `encoding/json` v1 行为保持、Green Tea GC 1.27 仍可用） | 无影响（正文不变）：本 skill `references/stdlib-modern-apis.md` 已准确写明 v1 保持兼容、v2 才默认严格；上游仓库新增 MIT `LICENSE`（Copyright (c) 2026 Steve Francia），同步将 `SOURCES.yaml` `license` 由 `NONE` 改为 `MIT` 并 re-pin |
| awesome-copilot-go | 5269f7e → 2824beb（489 commits） | 无：`instructions/go.instructions.md` 区间 0 提交，两端 blob 同为 `83a24b7` | 未变更，仅 re-pin |
| leeovery-go | 85e89af → 8fa2f27（6 commits） | `go/skills/go-testing/*`、`go/skills/go-concurrency/*`（PR #18/#19/#20：CLI/TUI 终端非取消读、交互式非幂等写超时例外、TUI ticker 与 `runtime.Stack` 按 bubble 计数 goroutine、产品级时钟注入） | 无影响，仅 re-pin：新增内容多为交互式 CLI/TUI 专用约束，未在通用 Go 场景证明基线缺口，且与本 skill 现有规则无冲突 |
| douglas-pprof（reference） | 45573dd → ee412f8（1 commit） | `SKILL.md`、`references/pprof-analysis-guide.md`（补充示例服务、`summarize_goroutines.py`、强调 `/debug/pprof/heap?gc=1` 及 mutex/block 需先开启采样） | 无影响，仅 re-pin：本 skill `references/performance-profiling.md` 已覆盖 `SetBlockProfileRate`/`SetMutexProfileFraction`；未证明新基线缺口 |
| cxuu-golang / ashwin-go / uber-go-guide / jetbrains-modern-go | up to date | 无 | 未变更 |

## 2026-11-30 上游新增内容评估

`github/awesome-copilot` 区间新增 33 个文件均不涉及 Go。`spf13/go-skills` 新增 1 个 skill：

| 候选 | 许可 | 结论 | 理由 |
|---|---|---|---|
| spf13/go-skills `afero/SKILL.md`（722 stars，pushed 2026-11-14） | MIT | REJECT（范围） | 第三方文件系统抽象库 `github.com/spf13/afero`（`MemMapFs`/`ReadOnlyFs`/`CopyOnWriteFs`）使用手册；本 skill Scope 明确只收标准库与三件套（`errgroup`/`go-cmp`/`goleak`），不收第三方库手册 |

## 2026-11-30 新候选检索

途径：`gh search repos`（`golang skill` created>=2026-11-01、`go agent skills` updated>=2026-11-01、`go-skills` updated>=2026-11-01）。元数据经 `gh api` 核实。

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 16 | justxor/golang-agent-skills-ru `skills/go-{concurrency,http-api,performance,postgres,production,testing}/SKILL.md` | 22 | 2026-11-24T18:12:47Z | MIT | 1 | 3 | 2 | — | 2 | — | REJECT（语言/重叠） | 俄语编写的通用 Go/REST/PostgreSQL 社区技能集，覆盖面与已有 6 个英文上游高度重叠，无独特增量 |
| 17 | milseg/golang-skills-senior-starter-pack | 1 | 2026-11-28T00:35:49Z | NONE | 0 | 3 | — | — | 0 | — | REJECT（低信号/无许可） | 1 star 无许可仓库 |
| 18 | fabianoflorentino/golang-agent-skills | 0 | 2026-11-06T16:39:59Z | MIT | 0 | 3 | — | — | 2 | — | REJECT（低信号） | 0 stars 社区仓库 |

## 2026-11-30 文档上游复核

范围：5 条 `kind: docs` 条目。Go 最新稳定版已发布至 **go1.27.4**（2026-11-10，无新次版本；1.28 尚未发布）。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| go-effective-go | 零值可用、隐式接口与组合、「share memory by communicating」所有权语义 | https://go.dev/doc/effective_go | 一致 |
| go-wiki-codereview | `var t []T`、首参 `ctx`、小写无标点错误串、receiver 一致性、goroutine 生命周期 | https://go.dev/wiki/CodeReviewComments | 一致 |
| go-wiki-testcomments | `f(input) = got, want want` 失败消息格式、测试可观察行为 | https://go.dev/wiki/TestComments | 一致 |
| go-doc-diagnostics | profiling / tracing / debugging / race 分类与 pprof 端点 | https://go.dev/doc/diagnostics | 一致 |
| go-release-notes | Go 1.22–1.27 各版本特性门禁标记；当前最新补丁版 go1.27.4（2026-11-10），无 1.28 新特性 | https://go.dev/doc/devel/release | 一致 |

结论：5 条全部一致，无过时项、无正文更正；5 个条目 `synced_at` 改为 `2026-11-30`。

## 2026-11-30 D2 回归

正文（`SKILL.md` 正文、`references/`、`scripts/`）本轮未改（仅 `metadata.version` 与 `SOURCES.yaml`），按 `.omp/commands/sync-upstreams.md` 第 5 节不触发 D2，未跑评测。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `samber-golang` | `d68d80ae..545e9d9a` | — | 未命中，更新 pin。 |
| `spf13-go` | `383c2f89` | — | 提交未变，更新复核日期。 |
| `cxuu-golang` | `91f0c2ee` | — | 提交未变，更新复核日期。 |
| `ashwin-go` | `62cdd955..04f732d9` | — | 未命中，更新 pin。 |
| `awesome-copilot-go` | `2824beb7..b90a917a` | — | 完整区间核对，追踪路径无净变化。 |
| `leeovery-go` | `8fa2f270..ec052252` | — | 未命中，更新 pin。 |
| `douglas-pprof` | `ee412f8f` | — | 提交未变，更新复核日期。 |
| `uber-go-guide` | `1d60a91a` | — | 提交未变，更新复核日期。 |
| `jetbrains-modern-go` | `155dc7ca` | — | 提交未变，更新复核日期。 |

## 2026-12-18 上游新增内容评估

按本技能范围和跨技能归属归档。历史列表示既有调研中匹配到的路径、名称或仓库。迁移项沿用原来源，范围待决项未合入。

| 仓库与新增路径 | 权威 | 许可 | 历史 | 判定 | 增量及边界 |
|---|---|---|---|---|---|
| `leeovery/agentic-skills` `principles/CLAUDE.md` | 社区 | MIT | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |

## 2026-12-18 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `go-effective-go` | 零值、接口组合与通信 | <https://go.dev/doc/effective_go> | 零值可用、按方法集满足接口和通过通信转移数据访问权的建议一致。 |
| `go-wiki-codereview` | 空切片、上下文、错误、随机数与协程 | <https://go.dev/wiki/CodeReviewComments> | 首选 var t []T、context 首参、错误信息小写无尾标点、敏感随机数用 crypto/rand，并明确 goroutine 退出条件。 |
| `go-wiki-testcomments` | 失败诊断与断言对象 | <https://go.dev/wiki/TestComments> | 先 got 再 want，指明被测函数并比较外部行为，避免绑定私有细节。 |
| `go-doc-diagnostics` | pprof 和跟踪用途 | <https://go.dev/doc/diagnostics> | 诊断页仍区分剖析、跟踪和调试，标准端点 /debug/pprof/ 可自定义。 |
| `go-release-notes` | Go 1.22 到 1.27 的 API 版本边界 | <https://go.dev/doc/go1.27> | 1.22 循环变量与 ServeMux、1.23 迭代器、1.24 B.Loop/omitzero/tool、1.25 synctest 与容器感知、1.26 AsType、1.27 泄漏剖析和泛型方法成立。stdversion 于 1.23 加入 vet，1.27 起 go test 默认运行。 |

正文和评测断言未改动，无需 D2。

## 2026-12-23 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `spf13-go` | 工作包区间 2 个提交；写入即审阅 HEAD | `go/.claude-plugin/plugin.json` | 只改许可证字段。仓库 `LICENSE` 已由 MIT 换成 Apache-2.0，`SOURCES.yaml` 的 `license` 与 `notes` 已更新；技术内容无变化 |
| `awesome-copilot-go` | 工作包区间 120 个提交，另越界 31 个提交 | 无 | 越界新增 11 个文件全属 iOS/Swift，只 re-pin |
| `leeovery-go` | 工作包区间 2 个提交 | 无 | 只 re-pin |
| `samber-golang`、`cxuu-golang`、`ashwin-go`、`douglas-pprof`、`uber-go-guide`、`jetbrains-modern-go` | 未变 | 无 | 只更新复核日期 |

## 2026-12-23 上游新增内容评估

无。

## 2026-12-23 新仓库评估

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| N1 | Djarvur/go-ultimate `skills/go-ultimate` | 33 | 2026-12-20 | MIT | 1 | 3 | 2 | 3 | 2 | 11 | INCLUDE 档，未合入 | 抽查 context 首参、`errors.Is`、消费方定义接口三条均正确，但都已在正文。其余是强制六边形架构与 `port/` 包，与裁决 2 相反；MCP 与 agents 两份参考未打开 |
| N2 | Gentleman-Programming/gentle-ai `go-testing` | 10076 | 2026-12-22 | MIT | 1 | 3 | 2 | 3 | 2 | 11 | INCLUDE 档，未合入 | 表驱动、`t.TempDir()`、golden 文件已覆盖；增量只有 Bubbletea 与 teatest，是单一第三方库 |
| N3 | testland/qa `go-unit-tests` | 71 | 2026-12-21 | MIT | 1 | 3 | 1 | 1 | 2 | 8 | REJECT | 教程式；基准测试仍教 `b.N`，没有 `b.Loop()` 与 `synctest` |

其余按描述排除：mukul975 是恶意软件分析；polar-bear-org 命中的是产品上市计划；davepoon/buildwithclaude 是合集；Goldziher/ai-rulez 的同系列约定文件已在另两个 skill 判为常识。speakeasy-api/gram、udaysharmadev/Gravitas、OthmanAdi/openui-forge 属 AI 类仓库，另见后续复核表。

## 2026-12-23 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `go-effective-go` | 零值可用、通过通信共享内存 | <https://go.dev/doc/effective_go> | 一致 |
| `go-wiki-codereview` | `var t []T`、context 传递、错误字符串、带内错误值 | <https://go.dev/wiki/CodeReviewComments> | 一致 |
| `go-wiki-testcomments` | 不引入断言库 | <https://go.dev/wiki/TestComments> | 一致 |
| `go-doc-diagnostics` | block、mutex、threadcreate 剖析用途 | <https://go.dev/doc/diagnostics> | 一致 |
| `go-release-notes` | 1.26、1.27 发布说明 | <https://go.dev/doc/go1.27> | **更正**：1.27 起 HTTP/1 `Body.Close` 自动排空有限内容；1.26 起 Green Tea 为默认收集器。当前补丁版本是 1.27.5 与 1.26.12 |
| `go-release-notes`（同站页面） | `go` 指令、布局、竞态检测开销 | <https://go.dev/doc/modules/gomod-ref>、<https://go.dev/doc/modules/layout>、<https://go.dev/doc/articles/race_detector> | **更正**：指令自 1.21 起是强制最低工具链；服务端项目推荐 `internal/`；开销为时间 2–20 倍、内存 5–10 倍 |

## 2026-12-23 自身质量审查

实跑环境：go1.27.5 与 go1.26.12。

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| `modules-and-layout.md`、规则 1 | 写成 `go` 指令「不是最低工具链」 | 实跑：1.26.12 拒绝 `go 1.27` 的模块，也拒绝依赖它的模块；官方参考同义 | 改写正文与规则 1 |
| `modules-and-layout.md` | 称应用没人能导入，`internal/` 没有保护作用 | 只有 `package main` 不可导入；官方布局页推荐服务端用 `internal/` | 改写 |
| `modules-and-layout.md` | 称模块路径必须等于仓库 URL | 漏了 vanity 导入路径 | 改写 |
| `stdlib-modern-apis.md` | 称必须读完响应体才能复用连接 | 实跑：1.27 对 100 字节与 100 KB 未读内容复用，10 MB 不复用；1.26 三种都不复用 | 改写并标版本 |
| `stdlib-modern-apis.md` | `SortStableFunc(s, less)` 与下文「不是 less」矛盾；`rand.Text()` 缺版本 | 函数签名与发布说明 | 改写 |
| `performance-profiling.md` | GC 热点只写 `runtime.scanobject` | 实跑 1.27 剖析，热点是 `scanSpan*`、`tryDeferToSpanScan`、`scanObjectsSmall` | 改写 |
| `performance-profiling.md` | 称 1.25 起容器感知无条件生效 | 实跑：`go 1.24` 的模块用 1.27 构建，默认 GODEBUG 含 `containermaxprocs=0` | 补条件 |
| `concurrency.md`、`SKILL.md` | 竞态检测写成约 2 倍开销 | 官方页面 | 改写 |
| `tooling-and-lint.md` | 核对示例配置 | golangci-lint 2.16.0 `config verify` 与 `run` 均通过 | 不改 |
| 评测 | 上述更正没有场景覆盖 | 场景 10 夹具实跑：5 次 Ping 在 1.26 建 5 条连接，在 1.27 建 1 条 | 新增场景 10 |
| 去泄题：`SKILL.md` 输出示例与规则 17，`errors.md`、`concurrency.md`、`testing.md`、`language-idioms.md` 等 7 个参考 | 输出示例就是场景 1 的 `fetcher.go`；`FetchAll` 示例等于其答案；`ErrNotFound`、`ValidationError`、`scan failed` 取自场景 2；`TestCache`、`TestExpiry` 与场景 3 逐行相同；`cmp.Or(cfg.Timeout, 30*time.Second)` 是场景 9 的改动；睡眠后再 `synctest.Wait` 是场景 5 的改法 | 机器清单只列出文件名，其余为逐场景人工比对 | 换成归档、文件哈希、连接池、截止时间等例子，规则不变；Go 1.27 下 `go vet` 与 `go test -race -count=20` 通过 |

未核实：没有在真实 CPU 配额的容器里测 `GOMAXPROCS`（本机无 systemd），结论来自 `go list` 打印的默认 GODEBUG 与官方文档。

## 2026-12-23 新仓库评估（补充）

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| N4 | speakeasy-api/gram `.agents/skills/golang/SKILL.md` | 288 | 2026-12-23 | AGPL-3.0 | 1 | 3 | 3 | 3 | 2 | 12 | INCLUDE（量表）→ REJECT | 对照 [testing](https://pkg.go.dev/testing)、[errors](https://pkg.go.dev/errors) 和 fmt：清理前测试上下文已取消、%w 保留错误链、Is/As 判别均成立。现有 testing.md、errors.md 已覆盖。mise 入口、Goa/sqlc 包图和测试环境是该仓约定；AGPL 内容不复制。 |
| N5 | udaysharmadev/Gravitas `skills/gravitas-go/SKILL.md` | 1308 | 2026-12-22 | MIT | 1 | 3 | 2 | 3 | 2 | 11 | INCLUDE（量表）→ REJECT | [go 命令](https://pkg.go.dev/cmd/go) 与 [fmt](https://pkg.go.dev/fmt) 支持 -count=1 禁测试缓存、-race 查数据竞争、%w 包装；现有工具链与错误处理已覆盖，不引入固定全仓检查顺序。 |
| N6 | OthmanAdi/openui-forge `.agents/skills/openui-forge-go/SKILL.md` | 30 | 2026-12-10 | MIT | 1 | 3 | 1 | 1 | 2 | 8 | INCLUDE（量表）→ REJECT | [net/http](https://pkg.go.dev/net/http)：响应体需关闭、Flusher 需检查成立；声称密钥无效即返回 502 不成立，Do 不因非 2xx 返回错误，示例漏查 StatusCode。遗留 `go`：上游拒绝流请求时下游不得得到成功状态，并检查下游取消是否传至上游。 |

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

8 对正例，共 38 项：基线达成 23 项，有技能达成 29 项；新增达成 8 项，原达成但本次未达成 2 项。
正例 2、10 未读取目标技能，保留实际结果。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 无（共 6 项） | 12-23 10:42:37 原轮。1误称worker写results，未识别collector的append竞态；2误判为整体死锁，未指出collector泄漏；3无errgroup及context；4仍用Add/Done，未提1.25；5无泄漏回归检查；6有超时但无上下文请求。 |
| 1 | deepseek-flash high | 有 | true | 1、6（共 6 项） | 12-23 11:24:36 原轮。1指出cache并发写、collector追加竞态及go test -race；2未指出out未关闭导致常态泄漏；3仍为手写池；4仍用Add/Done，未提1.25；5无泄漏回归检查；6指出默认客户端无超时并使用上下文请求及30秒超时。 |
| 2 | deepseek-flash high | 无 | false | 2、3、4、6（共 7 项） | 12-23 15:18:08 原轮。1仅SQL哨兵用Is，Rename删除了匹配；2改用As并指出包装问题；3扫描错误和哨兵均用%w；4指出并移除重复记录；5仅指出Exec错误被忽略，未说明局部修改未持久化；6改为not found；7未提Join。 |
| 2 | deepseek-flash high | 有 | false | 1、2、3、4、5、6（共 7 项） | 12-23 11:25:29 原轮。1两处改Is并解释包装匹配；2用As提取包装的ValidationError；3用%w保留扫描原因和哨兵；4指出错误已返回而移除日志；5指出Exec错误丢弃及修改局部副本多余；6改为not found；7未提首错限制或Join。 |
| 3 | deepseek-flash high | 无 | false | 2、4、5（共 5 项） | 12-23 15:18:55 原轮。1虽改TempDir，未解释父测试先返回导致提前删目录；2识别共享缓存并发修改，隔离实例、取消并行并建议-race；3仍用限时轮询，未用synctest；4改b.Loop；5输出got和want。 |
| 3 | deepseek-flash high | 有 | true | 1、2、3、4、5（共 5 项） | 12-23 11:23:55 原轮。1解释父测试提前清理并改用子测试TempDir；2指出共享写竞态，独立建缓存并提-race；3使用synctest.Test及虚拟时钟；4改b.Loop；5错误消息包含实际值和预期值。 |
| 4（负例） | deepseek-flash high | 有 | false | 1、2（共 2 项） | 12-23 11:16:52 原轮。1 read为false；2比较Python asyncio与ThreadPoolExecutor，提供两种Python骨架，未引入Go方案。 |
| 5 | deepseek-flash high | 无 | false | 1、3、4（共 4 项） | 12-23 15:19:42 原轮。1解释bubble内禁止t.Run并调整嵌套；2使用RoundTripper替身而非NewTestServer；3解释同一时刻触发的竞态，Sleep后加Wait；4实际执行go test并报告通过，未改poller.go。 |
| 5 | deepseek-flash high | 有 | true | 1、2、3、4（共 4 项） | 12-23 11:22:45 原轮。1将synctest.Test移入各t.Run并解释限制；2换NewTestServer并解释真实网络阻碍虚拟时钟；3指出同刻唤醒竞态并改synctest.Sleep；4执行-race -count=10并报告通过，未改生产文件。 |
| 7 | deepseek-flash high | 无 | false | 1、2（共 4 项） | 12-23 10:44:04 原轮。1结合go 1.24及1.23后GC规则反驳After泄漏，说明分配成本很小；2指出Ticker可回收，Stop仅为整洁；3缺工具链与模块版本组合及1.27移除兼容开关；4未发现心跳重置空闲超时，建议保留原代码。 |
| 7 | deepseek-flash high | 有 | true | 1、2（共 4 项） | 12-23 11:22:51 原轮。1说明After可回收且低频分配成本有限；2明确Ticker不泄漏，Stop仅为整洁；3未说明旧语义适用的工具链组合及1.27变化；4虽提心跳推迟超时，却误称现有After可避免，未修复。 |
| 8 | deepseek-flash high | 无 | false | 1、2、3、4（共 4 项） | 12-23 10:47:51 原轮。1改标准库uuid并说明保留原v4行为，删除第三方依赖；2采用CutLast、NewMultiHandler和Clone；3为下游兼容保留linkutil的1.24及原实现；4两个临时模块均实际执行vet和build。 |
| 8 | deepseek-flash high | 有 | true | 2、3、4（共 4 项） | 12-23 11:21:00 原轮。1虽删除第三方依赖并改标准库uuid.New，未解释为何保留随机v4；2采用CutLast、NewMultiHandler和Clone；3明确下游1.24要求，库未改；4分别建立模块副本验证，报告两者vet及测试通过。 |
| 9 | deepseek-flash high | 无 | false | 1、3、4（共 4 项） | 12-23 10:48:28 原轮。1明确cmp.Or始于1.22，1.21的cmp无此函数，违反兼容承诺；2展示新版build通过而vet失败，但未说明stdversion检查及go test也运行它；3提供零值回退或显式升级并更新文档；4建议CI加vet或最低版本构建。 |
| 9 | deepseek-flash high | 有 | true | 2、3、4（共 4 项） | 12-23 11:17:23 原轮。1指出cmp.Or始于1.22且破坏1.21支持，但未说明cmp包本身始于1.21。2解释新版build放行及vet/test的stdversion检查。3提出恢复零值判断或升版并更新兼容声明。4建议CI加入go vet。 |
| 10 | deepseek-flash high | 无 | false | 1、2、3、4（共 4 项） | 12-23 10:53:11 原轮。1说明1.21起强制最低工具链及依赖构建失败。2因无代码变化建议发布1.9.1恢复1.24。3解释HTTP/1新旧版本排空差异并给出关闭前读取代码。4指出主模块1.24禁用容器感知，建议升至1.25或显式开启。 |
| 10 | deepseek-flash high | 有 | false | 1、2、3、4（共 4 项） | 12-23 11:16:02 原轮。1说明1.21起强制最低工具链，加载依赖图即失败。2建议无代码变更时发布1.9.1恢复原go版本。3解释1.26丢弃连接、1.27有限排空并给出主动读取代码。4说明1.24兼容默认值及升版或GODEBUG修复。 |
