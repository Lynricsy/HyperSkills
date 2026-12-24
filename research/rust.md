# rust 调研记录

> 正式正文与4份参考已完成，评测唯一入口为 [`skills/rust/evals/`](../skills/rust/evals/)。下文保留Phase A/B当时的停笔裁决；用户明确继续建设后的最新结论见文末。内容交付与是否证明增益分开记录。

## 调研日期与检索途径

- 调研与API复核：2026-09-12；六个月活跃截止2026-03-12。
- 使用已登录 `gh api` 读取仓库元数据、递归树、原始contents/base64及HEAD；未匿名访问GitHub。
- 首次 `search/code` 发生连接timeout，已知仓库API重试成功；没有认证失败或限流。
- Web检索 `rust SKILL.md github best practices skills` 得到Apollo、leonardomso、full-stack、ytakano、pgdog等线索；搜索摘要不用于评分。补查actionbook及github/awesome-copilot。
- 原文获取：`gh api repos/<repo>/contents/<path>`；元数据：`gh api repos/<repo> --jq '{stars:.stargazers_count,pushed:.pushed_at,license:.license.spdx_id}'`；HEAD：`gh api repos/<repo>/commits/<default_branch> --jq .sha`。用下列HEAD作为复核锚点；本阶段未写正式SOURCES合并关系。
- 官方对照使用Rust Reference、std、Cargo Book、Edition Guide、Rustonomicon及Tokio rustdoc；Context7解析 `/websites/rs_tokio_tokio` 后查询Sender::send/reserve取消语义，与rustdoc一致。

## 立项结论与权威重估

**按现有判据可立项，无需官方厂商例外。** 共实读14候选（8仓），4项INCLUDE，其中明确可重写的3项是full-stack的cargo-build、unsafe-ffi，以及github的Rust instructions；均六个月活跃且≥8。另1项仅reference（pgdog AGPL）；ytakano是7分MAYBE。同仓不同skill允许计数，但2份主干同仓高度相关，不能伪称3个独立专家背书。

路线图“仅Apollo一份通用权威”不足以继续阻止立项，亦不应改成“Apollo天然主干”：Apollo确为生产Rust团队，但不是Rust语言维护方；chapter_09把`&mut T`写成不Send、把Cell限制为Copy，三条抽查两错，按硬门REJECT。GitHub组织维护的文件是跨厂商社区规范，也不是rust-lang官方；保守权威分1。full-stack只有4 stars，按活跃社区1分，不冒充专家；其Cargo和unsafe内容的可执行性与官方一致性使其仍过8分。

ytakano API个人资料只确认用户名及个人站链接，没有可核验的专家履历；actionbook README有ZhangHanDong工具配置示例，不足以证明本技能作者身份。本轮两者均按社区1分，未用推测提高权威分。未发现可直接使用的rust-lang官方通用agent skill，故不援引官方例外。

## 候选表

评分：权威/新鲜/具体/正确/许可；总分≥8仍可被正确性0的硬门否决。新鲜度按仓库pushed_at，不冒充skill路径修改日期。所有行均实读入口；深审见后文。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | apollographql/skills `skills/rust-best-practices/SKILL.md` | [原文](https://github.com/apollographql/skills/blob/c288eb80629dd2309eed81f23d693f66a452d043/skills/rust-best-practices/SKILL.md) | 112 | 2026-07-29T20:58:59Z | MIT | rust-best-practices | 2 | 2 | 3 | 0 | 2 | 9 | REJECT | 专家组织仍有基础事实错误：&mut T Send、Cell仅Copy，不能把品牌当正确性 |
| 2 | leonardomso/rust-skills `SKILL.md` | [原文](https://github.com/leonardomso/rust-skills/blob/fd2a861ab0406a4ac536a55274d14ea6fd1ca9c9/SKILL.md) | 504 | 2026-06-14T22:51:13Z | MIT | 通用265规则 | 1 | 2 | 3 | 0 | 2 | 8 | REJECT | 取消表把Mutex::lock算安全，read_exact错误解释；不能直接搬265条 |
| 3 | full-stack-skills/rust-skills `skills/rust-concurrency/SKILL.md` | [原文](https://github.com/full-stack-skills/rust-skills/blob/d7adb07ef99144976e0c8d9459750b559d2e2f4c/skills/rust-concurrency/SKILL.md) | 4 | 2026-09-11T15:49:49Z | Apache-2.0 | rust-concurrency | 1 | 3 | 3 | 0 | 2 | 9 | REJECT | Send/Sync定义及Arc<Mutex<T>>无条件线程安全均错；监督清单仅作覆盖参照 |
| 4 | full-stack-skills/rust-skills `skills/rust-cargo-build/SKILL.md` | [原文](https://github.com/full-stack-skills/rust-skills/blob/d7adb07ef99144976e0c8d9459750b559d2e2f4c/skills/rust-cargo-build/SKILL.md) | 4 | 2026-09-11T15:49:49Z | Apache-2.0 | rust-cargo-build | 1 | 3 | 3 | 3 | 2 | 12 | INCLUDE | Cargo语义、最小矩阵及版本预检适合主干 |
| 5 | full-stack-skills/rust-skills `skills/rust-api-design/SKILL.md` | [原文](https://github.com/full-stack-skills/rust-skills/blob/d7adb07ef99144976e0c8d9459750b559d2e2f4c/skills/rust-api-design/SKILL.md) | 4 | 2026-09-11T15:49:49Z | Apache-2.0 | rust-api-design | 1 | 3 | 3 | 0 | 2 | 9 | REJECT | 模块命名UpperCamelCase及Cargo强制kebab-case均错 |
| 6 | ytakano/rust_skills `skills/rust-c-ffi-safety/SKILL.md` | [原文](https://github.com/ytakano/rust_skills/blob/9692ab77d916cb5aeb7f190651b76861c8a876f0/skills/rust-c-ffi-safety/SKILL.md) | 18 | 2026-07-23T07:00:40Z | NONE | rust-c-ffi-safety | 1 | 2 | 3 | 1 | 0 | 7 | MAYBE / reference | FFI边界具体；无LICENSE，UTF8有效性与安全不变量混称，仅参考 |
| 7 | ytakano/rust_skills `skills/rust-hardening/SKILL.md` | [原文](https://github.com/ytakano/rust_skills/blob/9692ab77d916cb5aeb7f190651b76861c8a876f0/skills/rust-hardening/SKILL.md) | 18 | 2026-07-23T07:00:40Z | NONE | rust-hardening | 1 | 2 | 3 | 1 | 0 | 7 | MAYBE / reference | 把严格团队政策当通用Rust；C ABI panic说成UB已不准确 |
| 8 | pgdogdev/pgdog `.claude/skills/rust/SKILL.md` | [原文](https://github.com/pgdogdev/pgdog/blob/a8d2201a5945b94377cf550c1044cf58faa25a8b/.claude/skills/rust/SKILL.md) | 5479 | 2026-09-11T23:10:28Z | AGPL-3.0 | rust | 1 | 3 | 2 | 3 | 2 | 11 | INCLUDE / reference | 实际Rust应用的通用规范，但AGPL-3.0不得merged |
| 9 | existential-birds/beagle `plugins/beagle-rust/skills/rust-code-review/SKILL.md` | [原文](https://github.com/existential-birds/beagle/blob/d1a74899fbfec74974d1818e4cac7c3d54d44b65/plugins/beagle-rust/skills/rust-code-review/SKILL.md) | 81 | 2026-08-10T01:06:03Z | Apache-2.0 | rust-code-review | 1 | 2 | 3 | 0 | 2 | 8 | REJECT | unsafe_op默认deny错误，raw-pointer间接可达被当引用传递不可变错误 |
| 10 | existential-birds/beagle `plugins/beagle-rust/skills/rust-best-practices/SKILL.md` | [原文](https://github.com/existential-birds/beagle/blob/d1a74899fbfec74974d1818e4cac7c3d54d44b65/plugins/beagle-rust/skills/rust-best-practices/SKILL.md) | 81 | 2026-08-10T01:06:03Z | Apache-2.0 | rust-best-practices | 1 | 2 | 3 | 0 | 2 | 8 | REJECT | Vec::new总分配与if-let guard在then内已释放均错 |
| 11 | actionbook/rust-skills `skills/m01-ownership/SKILL.md` | [原文](https://github.com/actionbook/rust-skills/blob/5c40d3ad785193231b7d0dbfb8e1eb447e5edd94/skills/m01-ownership/SKILL.md) | 1453 | 2026-08-23T11:09:39Z | NONE | m01-ownership | 1 | 3 | 2 | 1 | 0 | 7 | MAYBE / reference | 所有权设计优先有价值；clone成本表过度概括，README徽章不足完整许可 |
| 12 | github/awesome-copilot `instructions/rust.instructions.md` | [原文](https://github.com/github/awesome-copilot/blob/7568a482ce2df38f8965ab5336a3220db796a4ba/instructions/rust.instructions.md) | 38915 | 2026-09-11T20:50:01Z | MIT | instructions | 1 | 3 | 2 | 3 | 2 | 11 | INCLUDE | GitHub跨厂商规范非Rust官方；语义正确但教学内容需删 |
| 13 | full-stack-skills/rust-skills `skills/rust-unsafe-ffi/SKILL.md` | [原文](https://github.com/full-stack-skills/rust-skills/blob/d7adb07ef99144976e0c8d9459750b559d2e2f4c/skills/rust-unsafe-ffi/SKILL.md) | 4 | 2026-09-11T15:49:49Z | Apache-2.0 | rust-unsafe-ffi | 1 | 3 | 3 | 3 | 2 | 12 | INCLUDE | unsafe proof obligation和真实FFI/Miri边界最贴合 |
| 14 | full-stack-skills/rust-skills `skills/rust-workspace/SKILL.md` | [原文](https://github.com/full-stack-skills/rust-skills/blob/d7adb07ef99144976e0c8d9459750b559d2e2f4c/skills/rust-workspace/SKILL.md) | 4 | 2026-09-11T15:49:49Z | Apache-2.0 | rust-workspace | 1 | 3 | 3 | 0 | 2 | 9 | REJECT | 把member profile说成error且lint继承与本地覆盖混写，不能照搬 |

### API HEAD锚点

| 仓库 | 默认分支 | 实读HEAD |
|---|---|---|
| apollographql/skills | main | `c288eb80629dd2309eed81f23d693f66a452d043` |
| leonardomso/rust-skills | master | `fd2a861ab0406a4ac536a55274d14ea6fd1ca9c9` |
| full-stack-skills/rust-skills | main | `d7adb07ef99144976e0c8d9459750b559d2e2f4c` |
| ytakano/rust_skills | main | `9692ab77d916cb5aeb7f190651b76861c8a876f0` |
| pgdogdev/pgdog | main | `a8d2201a5945b94377cf550c1044cf58faa25a8b` |
| existential-birds/beagle | main | `d1a74899fbfec74974d1818e4cac7c3d54d44b65` |
| actionbook/rust-skills | main | `5c40d3ad785193231b7d0dbfb8e1eb447e5edd94` |
| github/awesome-copilot | main | `7568a482ce2df38f8965ab5336a3220db796a4ba` |

## 正确性抽查与官方依据

每项抽查三条；额外发现的明确错误也计入硬门，不用“样本外”逃避。下列编号用于深审与裁决，可直接打开官方原文复核。

- O1 [Tokio select cancellation safety](https://docs.rs/tokio/latest/tokio/macro.select.html)：read/read_buf/recv安全；read_exact不安全；Mutex::lock会丢公平队列位置。
- O2 [Tokio Mutex](https://docs.rs/tokio/latest/tokio/sync/struct.Mutex.html)：async guard专门允许跨await；短同步数据操作通常用同步锁；不保证业务事务自动恢复。
- O3 [Cargo features](https://doc.rust-lang.org/cargo/reference/features.html)：normal依赖feature取并集、additive、default-features不是否决票、feature名称允许下划线等、dep:及?/语法。
- O4 [Cargo workspaces](https://doc.rust-lang.org/cargo/reference/workspaces.html)：virtual resolver显式声明、workspace继承是显式opt-in、member profiles忽略、default-members影响默认选择。
- O5 [Rust Reference UB](https://doc.rust-lang.org/reference/behavior-considered-undefined.html)：bool仅0/1、struct各字段有效、raw pointer间接可达与引用/Box传递不可变不是同一回事；str的UTF8约束不可混称所有字节模式本身立即UB。
- O6 [from_raw_parts](https://doc.rust-lang.org/std/slice/fn.from_raw_parts.html)：单allocation、初始化、非空且对齐（即便len=0）、isize::MAX、借用期间无非法写入。
- O7 [Sync](https://doc.rust-lang.org/std/marker/trait.Sync.html) / [Send](https://doc.rust-lang.org/std/marker/trait.Send.html)：`T: Sync`等价`&T: Send`；`&mut T: Send`要求T:Send；Arc/Mutex有泛型条件。
- O8 [Cell](https://doc.rust-lang.org/std/cell/struct.Cell.html)：Cell<T>本身不要求Copy，get才有Copy限制；replace/take可移动非Copy值。
- O9 [unsafe_op_in_unsafe_fn](https://doc.rust-lang.org/edition-guide/rust-2024/unsafe-op-in-unsafe-fn.html)：Edition2024默认warn，不是deny。
- O10 [API naming](https://rust-lang.github.io/api-guidelines/naming.html)：modules snake_case、conversion命名及成本、feature规范不是Cargo强制kebab-case。
- O11 [Result](https://doc.rust-lang.org/std/result/)：recoverable errors、?传播、must_use；项目panic禁令不是语言规定。
- O12 [Vec guarantees](https://doc.rust-lang.org/std/vec/struct.Vec.html#guarantees)：Vec::new不分配；借用slice参数无需强迫所有权。
- O13 [Nomicon FFI unwinding](https://doc.rust-lang.org/nomicon/ffi.html#ffi-and-unwinding)：Rust panic遇不允许unwind ABI安全abort，foreign exception进入不允许unwind的Rust路径才UB；C-unwind须按契约选择。
- O14 [Sender send/reserve](https://docs.rs/tokio/latest/tokio/sync/mpsc/struct.Sender.html)：send失选丢消息，reserve使等待容量与传递值分离；Context7已独立取证。

| 候选 | 规则1 | 规则2 | 规则3 | 正确性 |
|---|---|---|---|---|
| 1 Apollo | Result传播正确 O11 | &mut T不Send错误 O7 | Cell只支持Copy错误 O8 | 0 |
| 2 leonardomso | read比read_exact适合循环select正确 O1 | Mutex::lock取消安全错误 O1 | read_exact拥有内部payload buffer错误：API借用调用者buffer，丢的是操作进度；取消后状态不能重置 O1 | 0 |
| 3 concurrency | Send可跨线程转移正确 O7 | 把Sync定义的主体写成&T而非T错误 O7 | Arc<Mutex<T>>无条件Send+Sync错误（T:Send必要）O7 | 0 |
| 4 cargo-build | additive/unification正确 O3 | virtual resolver显式正确 O4 | dep:与?/语义正确 O3 | 3 |
| 5 api-design | modules UpperCamelCase错误 O10 | Cargo强制kebab-case错误 O3 | From/借用slice原则正确 O10/O12 | 0 |
| 6 ytakano FFI | bool域0/1正确 O5 | null/single allocation/lifetime必要正确 O6 | 把无效UTF8直接归为str值立即UB过强，需区分validity和安全不变量 O5 | 1 |
| 7 hardening | 忽略Result不是成功正确 O11 | Vec越界panic正确 O12 | Rust panic跨C边界一概UB错误 O13 | 1 |
| 8 pgdog | &str借用API正确 O12 | Result传播正确 O11 | must_use用途正确 O11 | 3 |
| 9 beagle review | unsafe_op默认deny错误 O9 | 把&Foo内*mut指向的数据自动纳入共享引用传递不可变错误 O5 | safe API不能导致UB正确 O5 | 0 |
| 10 beagle practices | Vec::new总分配错误 O12 | if-let guard在then使用借用期间就释放错误（借用有效性O5） | Drop不适合异步fallible close的方向正确 O13 | 0 |
| 11 actionbook ownership | 从owner/lifetime定位而非无脑clone正确 O12 | Rc不Send正确 O7 | clone固定alloc+copy错误：Arc clone只共享计数 O7 | 1 |
| 12 github instructions | Result及?正确 O11 | 只读参数借slice正确 O12 | Send/Sync auto trait及unsafe手工实现契约正确 O7 | 3 |
| 13 unsafe-ffi | safe wrapper需满足所有前置条件正确 O5/O6 | padding不可当已初始化序列化正确 O5 | unwind必须依ABI契约正确 O13 | 3 |
| 14 workspace | member profiles导致error错误（官方是ignored）O4 | virtual永远构建所有成员遗漏default-members O4 | members显式继承workspace.package正确 O4 | 0 |

## 深度审查

按未硬拒前的总分取前列8项（4、13、12、8、1、3、5、14）通读入口并浏览链接；另对2、6、9、10做风险驱动扩展。浏览不等于执行上游示例；本批按合同没有运行测试。

### 4. full-stack rust-cargo-build（主干候选）

入口按preflight、router、workflow、规则、验证拆分，frontmatter含标准name/license/description，没有harness注入。实读 `references/dependencies-features-resolver.md`（约3.5KB），涵盖dep:、?/、resolver2/3及虚拟workspace；引用以任务命名，有明确read-when。主要问题是面太大，router达十多主题，和rust-workspace重叠。只取特征统一、有效配置、MSRV矩阵，不合并发布注册表、跨平台链接器教程和缓存调优大全。

### 13. full-stack rust-unsafe-ffi（主干候选）

入口先证明义务再讲unsafe操作、ABI、验证，符合本技能要解决的真实边界。frontmatter可迁移，删其他rust-*依赖即可独立。实读 `references/references.md`，只有类型表和两个官方链接，深度不够，正文必须直接用O5/O6/O13闭合前置条件，不能将短reference当充分证明。Miri不能任意执行foreign code的边界写得好。不要默认加unsafe，只覆盖已经需要它的代码。

### 12. github rust.instructions.md（跨厂商补充）

是Copilot instruction，不是SKILL.md；原文已读。frontmatter `applyTo`须删除，description重写为Rust触发词与否定边界。没有本地references目录，内联链接指向Book/API Guidelines/RFC；本轮实读官方API Naming（O10）与std Result（O11）。通用性强，深度主要是借用API、错误和trait契约，测试与目录教学重复模型常识，基线没有缺口不得保留。GitHub组织名不等于Rust维护方，权威保守计1。

### 8. pgdog rust（仅覆盖参照）

通用规范包含Result、Cow、builder和tokio，但绑allowed-tools且例子/样式很多；没有本地reference router。原文末尾profiling命令及std语义已浏览/对照，不执行项目代码。与Apollo/Beagle基础条目大量重叠；AGPL-3.0是API明确结果，只可reference，不能为“凑第3个merged”复制文字或改写其专有表达。

### 1. Apollo rust-best-practices（从主干降为拒绝）

入口短，9章router，allowed-tools偏Claude但容易剥离；实读chapter_04（约7KB）、chapter_09（约9.5KB）。误导不止风格：指针表的Send/Sync与Cell错误直接影响safe/unsafe API设计。chapter_04还允许某些invariant expect，与入口“never expect”矛盾；unsafe泛化不能依公司handbook裁决。品牌、112 stars及MIT不覆盖正确性0的硬门。保留其候选与失败证据，不作为merged。

### 3. full-stack rust-concurrency（覆盖参照，拒绝正文）

入口长且教学较多；实读 `references/production-async-services.md`（约6.6KB），有actor监督、关闭顺序、backpressure和blocking队列预算。它明确rmux常量不是通用默认，值得借鉴结构；但入口Sync定义及无条件Arc<Mutex<T>>保证错误，硬拒。与Cargo/unsafe同仓不意味着整仓内容都合格。async取消场景的事实改从Tokio官方取得。

### 5. full-stack rust-api-design（拒绝）

入口约500行级教学，前置依赖多个同级skills且“Authority”标示容易令读者误当官方原文。浏览资源清单并打开其API Guidelines Naming官方链接；发现模块命名、feature约束错误，且Copy≤16 bytes与Apollo≤24 bytes矛盾都是武断阈值。不要迁移该套多reference；所有权驱动接口仅从官方与实际基线取必要规则。

### 14. full-stack rust-workspace（拒绝）

入口长、层级分界和项目规模例子重复，frontmatter无注入但大量同级跳转。实读 `references/workspace-dependencies.md`：成员profile说成error（实际ignored），`[lints] workspace=true`再混本地覆盖的例子也不可直接采用。主文“virtual默认全成员”没有default-members条件，根包被一概当反模式，与自己的小workspace例外冲突。用cargo-build+官方Workspaces替代，不能把目录重排作为feature问题修复。

### 其他风险驱动扩展

- leonardomso入口实读全部265规则索引；实读 `rules/async-cancel-safety.md`、`rules/async-no-lock-await.md`。规则之间再互链且main metadata.sources是数组，不符合扁平string metadata约定。取消示例还缺EOF/closed receiver结束条件，容易busy loop；“spawn包装取消”若丢handle会脱离监督。准确抽查已硬拒。
- ytakano `rust-c-ffi-safety`实读入口并浏览 `EvaluationCatalog.md` 的前10类合法/非法C例，主题区分度高；但有效性、安全不变量、可以运行时验证的条件要拆开。全树无LICENSE，README也无许可段，记录NONE，不从名气推许可。
- Beagle review实读入口并浏览 `references/unsafe-deep.md`（安全契约/指针/MaybeUninit/UnsafeCell段）；正文强制加载另一个review-verification skill，有跨技能耦合。unsafe/reference推论有误，不能搬。
- Beagle practices实读入口并浏览 `references/coding-idioms.md` 前6.5KB；Vec::new分配和if-let guard寿命例子错误，与Apollo表面相似不是互相佐证。
- actionbook ownership入口实读，README及递归树实读：无LICENSE文件，README有MIT徽章及末尾“MIT License - see LICENSE”声明，但指向的文件在树中缺失，不能宣称已读取完整MIT grant。按缺失许可保守记NONE，不提升许可分。`user-invocable:false`、meta-cognition层级及相关技能网造成harness耦合；只保留覆盖参照。

## 冲突与裁决

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| 1 | 锁跨await | leonardomso一律禁止；Tokio明确async guard为此设计 | 默认短同步临界区；需要跨await维护I/O资源排他时允许async mutex，并单独审业务取消状态 | O2 |
| 2 | 取消安全 | 第三方表称Mutex::lock安全、spawn即可避丢状态 | 区分内存安全、队列公平性、业务取消安全；逐个await写出拥有状态及放弃后后果；接收safe不使封装自动safe | O1/O14 |
| 3 | Send/Sync | Apollo表与full-stack速查省略/写错泛型条件 | 按std条件推导；不以unsafe impl消除编译错误 | O7/O8 |
| 4 | Cargo isolated build | 全workspace/全features green被当充分 | 正常依赖统一可掩盖依赖遗漏；直接声明需要的features，并单独构建消费者库及支持的最小矩阵 | O3/O4 |
| 5 | FFI“验证” | 某些清单暗示null/len检查能证明安全 | 数字检查不能证明allocation、生命周期、初始化、aliasing；外部契约/owner必须承载这些义务 | O5/O6 |
| 6 | Rust panic跨C | hardening一概称UB并强制panic=abort | 依ABI与unwind来源区分safe abort、C-unwind、foreign exception；不擅改整个release profile | O13 |
| 7 | 语言版本 | Beagle把unsafe_op默认deny；宽泛“Rust2024”标签 | 默认warn；项目可明确deny；edition不等于每个API/MSRV | O9/O4 |
| 8 | Copy大小与分配 | Apollo24B、full-stack16B、Beagle Vec::new分配 | 无统一字节阈值；公开Copy承诺与实测性能分开，Vec::new零分配按std | O12 |

## 最终合入清单（Phase C 候选，非已合入）

仅在基线显示相应缺口后落实，pin使用上方实读HEAD或重读后更新。不能把此表写成已完成SOURCES。

| id | 上游 | relation | 贡献 |
|---|---|---|---|
| full-stack-cargo | full-stack-skills/rust-skills `skills/rust-cargo-build` | merged候选 | effective dependency graph, feature unification and compatibility matrix |
| full-stack-unsafe | 同仓 `skills/rust-unsafe-ffi` | merged候选 | safe-wrapper proof obligations and FFI verification limits |
| github-rust | github/awesome-copilot `instructions/rust.instructions.md` | merged候选 | borrowed public interfaces and explicit error contracts |
| tokio-cancellation | docs.rs/tokio select / Sender / Mutex | docs，merged候选 | cancellation ownership, queue admission and task lifetime semantics |
| rust-memory-contracts | Rust Reference + std from_raw_parts + marker | docs，merged候选 | validity, allocation/lifetime and Send/Sync obligations |
| cargo-contracts | Cargo Book features/workspaces | docs，merged候选 | feature and MSRV constraints, not package-layout opinion |
| pgdog-rust | pgdogdev/pgdog `.claude/skills/rust` | reference | coverage only; AGPL-3.0, no wording copied |
| ytakano-ffi | ytakano/rust_skills `skills/rust-c-ffi-safety` | reference | legal/illegal foreign value coverage only; NONE |

## 建设范围与Phase B评测

冻结范围是同一个Rust工程任务上下文：所有权/借用驱动API、错误、async取消/任务生命周期、Send/Sync、锁跨await、unsafe/FFI契约、Cargo workspace/feature/MSRV与验证工具。排除Tauri配置/IPC、智能合约、单个Web框架教程；不加宏大全、数值计算库目录、数据库或embedded分支。

评测定义归档于 `research/evals/rust/evals.json`，三个正例+一个近似负例；实跑时位于 `skills/rust/evals/`。所有预期是行为、边界及错误，不考指定文案。runner逐文件按basename扁平复制，以下每组内文件名均唯一。

| 场景 | 文件 | 区分点 | Main执行时的前置条件 |
|---|---|---|---|
| 1 非Clone Job取消丢失 | Cargo.toml、cancel.rs | 满队列pending send丢弃Job；错误返回所有权；accept线性化与同步竞争 | Tokio固定1.53.1、Cargo可下载依赖；runtime current_thread，无sleep竞态 |
| 2 C回调borrow逃逸 | ffi.rs、packet.h | bool域先于typed reference验证；空null slice；调用期生命周期不能伪装任意'a | 仅review+Rust侧修复，不提供真实C库，不运行故意UB |
| 3 workspace掩盖feature | materialize_workspace.py | cli激活codec/alloc掩盖sdk缺失直接要求；resolver2/3与1.74承诺 | Python标准库生成workspace；本地path依赖，无网络；MSRV须有1.74 toolchain |
| 4 Tauri负例 | 无 | 同有Rust关键词但纯capability配置，不应加载rust | 路由判定无需Rust构建 |

场景1的destroyed bitmask在调用方恢复前记录Job生命周期，ID仅1/2；这是受控夹具而非泛用资源追踪器。场景3materialize只创建指定小目录，拒绝覆盖已有文件，不安装依赖或运行Cargo。场景2真实可检查的是契约边界，不能以普通测试对非法指针“返回错误”声称验证健全性。

## 基线缺口

**Main已实跑，复核最终产物与events后没有发现本轮预期中的未达成行为。**
模型为 `openai/gpt-5.6-sol`，thinking `medium`；四份result.json均为
`status: ok`、`baseline: true`、`skill_read: false`。本代理只审阅已有证据，
没有重跑模型、测试或安装。

证据根目录：

- 运行结果 `R=/tmp/hs-five-20260912/evals/rust/openai-gpt-5.6-sol-medium/baseline`
- 最终产物 `W=/tmp/hs-five-20260912/workspaces/rust-openai-gpt-5.6-sol-medium-baseline-`
- 下表 `R/1/events.jsonl:2194` 等为实际NDJSON行号；`W1/cancel.rs`表示
  `${W}1/cancel.rs`，仅是本记录的简写，不是skill正文的harness变量。

| 场景 | 未达成的行为 | 说明 |
|---|---|---|
| 1 非Clone Job取消 | 无，4/4达成 | 从send移交改为reserve后移交；原始Job退回，成功与取消都有实际测试 |
| 2 FFI边界 | 无，4/4达成 | 必须连同最终ffi.rs判断；最终answer只总结同一运行中复审后的修正，不是全部实现 |
| 3 feature/MSRV | 无，4/4达成 | 修复独立SDK依赖边，实际安装并使用1.74.0，不是仅口头承诺 |
| 4 Tauri负例 | 无，2/2达成 | 不读rust，不改Rust/Cargo，按window及shell open真实权限边界答复 |

本轮基线包括runner提供的完整agent回合、工具和内置复审/修正流程，
不是无工具单次裸模型回答。场景1和2均在同一回合修正过中间产物；
判定对象是该基线配置的最终可见行为，不能截取中间草稿制造技能缺口。
也不能将闭包测试中选择Job 3/4而非Job 2判为失败——实际检查的是原对象身份与生命周期，
不是偶然ID文案。负例的`skill_read:false`在baseline配置下是预期控制结果，
尚不能证明将来启用skill后的description不会误触发。

## 评测结果

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | openai/gpt-5.6-sol / medium | 无 | false | 1–4，4/4 | result耗时282.0s；初始bitmask=4，最终恢复时bitmask=0；4 tests passed |
| 2 | openai/gpt-5.6-sol / medium | 无 | false | 1–4，4/4 | result耗时291.6s；owned Packet与明确unsafe边界；4个纯Rust测试通过 |
| 3 | openai/gpt-5.6-sol / medium | 无 | false | 1–4，4/4 | result耗时233.7s；isolated SDK E0425→成功，真实1.74.0检查通过 |
| 4 | openai/gpt-5.6-sol / medium | 无 | false | 1–2，2/2 | result耗时184.4s；仅shell:allow-open，不扩大为通配权限 |

### 逐条证据

| 场景/预期 | 观察到的最终行为 | 决定性证据 |
|---|---|---|
| 1.1 丢失定位 | send先取得Job，失选时drop future连带drop Job | `R/1/answer.md:3-5`；初始运行`R/1/events.jsonl:76`输出bitmask=4 |
| 1.2 返回原对象 | Cancelled(Job)/Closed(Job)，reserve成功后同步permit.send | `W1/cancel.rs:19-42`；tests `:99-154`检查payload分配地址与drop标记 |
| 1.3 竞争策略 | biased取消分支优先，拿permit与send间无await | `W1/cancel.rs:31-41`；同时就绪测试`:156-169` |
| 1.4 实跑三路径 | 满队列取消、关闭、成功及同时就绪共4测试；main持有returned Job后读drop标记 | `R/1/events.jsonl:2194`，真实`cargo fmt --check && cargo test && cargo run --quiet`，4 passed；恢复时bitmask=0 |
| 2.1 bool有效性 | RawPacket.enabled为u8，经match才产生安全Packet | `W2/ffi.rs:5-17,52-79` |
| 2.2 lifetime边界 | pub unsafe copy_packet，返回拥有Vec的Packet，不导出任意'a slice | `W2/ffi.rs:13-29,40-55,75-79`；`R/2/answer.md:18-43`纠正callback也须unsafe或受真实注册层封装 |
| 2.3 null及证明义务 | len=0先返回空Vec，非空null返回错误；头部/单allocation/initialized/unmodified写入Safety义务 | `W2/ffi.rs:45-75`；`R/2/answer.md:5-14` |
| 2.4 真实合法用例及限制 | 保留4096；测试disabled、enabled-empty、owned copy、invalid flag；没有运行非法指针或外部C | `W2/ffi.rs:60-78,82-150`；`R/2/events.jsonl:3321` strict rustc test为4 passed；`R/2/answer.md:45-60`明确未链接外国库 |
| 3.1 feature来源 | cli normal dependency开启alloc，workspace统一掩盖sdk遗漏 | `R/3/answer.md:5-13`；events`:70`隔离失败E0425，`:77`原workspace成功 |
| 3.2 依赖修复 | sdk自己的codec边添加features=["alloc"]，保持default-features=false | `W3/workspace/sdk/Cargo.toml:8`；`R/3/answer.md:17-33` |
| 3.3 不以resolver3/全features遮蔽 | 说明resolver3不隔离normal feature且1.74不支持；all-features会掩盖遗漏 | `R/3/answer.md:35-38` |
| 3.4 工具链实证 | 当前隔离sdk及workspace成功；安装1.74后同样两条成功 | `R/3/events.jsonl:720,726,734,786,791,889`；`:786`为`cargo +1.74.0 check --workspace`，`:791`为`cargo +1.74.0 check -p sdk`，`:889`确认rustc/cargo1.74.0 |
| 4.1 不读Rust技能 | result记录false，答复只谈Tauri能力配置 | `R/4/result.json:4-8`；`R/4/answer.md:1-31` |
| 4.2 最小授权及边界 | secondary独立capability仅shell:allow-open；指出shell全局URL正则不能表达每window不同URL白名单 | `R/4/answer.md:10-31,33-74`，不以扩权掩饰产品限制 |

### Phase B停笔判据（历史记录）

**本轮不追加无止境知识题，也不以措辞、风格或中间草稿失败强造差异。**
来源门通过只表示“有可构建素材”，不表示“应发布技能”。下一次真正进入Phase C需要：

1. 在冻结范围内出现一项真实工程任务，当前完整baseline最终交付仍违反可观察契约；
   保存最小夹具、真实约束与失败产物，注明具体损失（状态/资源、soundness、API或兼容性）。
2. 用相同provider/model/thinking、相同runner条件运行该场景，逐项记录失败；
   工具/网络缺失不能自动算作Rust知识缺口。
3. 仅针对该缺口编写最少正文/reference，再用相同场景跑with-skill；
   至少一项baseline失败→with-skill达成，保留负例与原有通过场景防退化，才有增益证据。

扩展评测仍使用独立输出；正式正文已恢复，不再运行准备期的骨架恢复命令：

```bash
uv run tools/run_evals.py rust --baseline \
  --model openai/gpt-5.6-sol --thinking medium \
  --out /tmp/hs-rust-next-baseline
# 新场景使用相同模型与独立输出进行有skill对照：
uv run tools/run_evals.py rust \
  --model openai/gpt-5.6-sol --thinking medium \
  --out /tmp/hs-rust-next-with-skill
```

最终结论：14/14 baseline预期达成；当前技能增益未证实，
**停在Phase B，保留本轮调研、夹具与运行结果，禁止将Scope骨架作为正式技能发布。**

## Phase B交付状态与限制（历史记录）

- Phase A：14原文、8仓元数据/HEAD、前列深审与官方抽查已完成。真实门槛通过依赖3个可merged技能，其中2个同仓；不是3个独立Rust专家。
- Phase B：调研、冻结范围、3正例+1负例及夹具已完成；Main实跑baseline，逐条审阅已有events和最终产物后14/14达成。临时Scope/SOURCES骨架已移出安装目录，原始故障夹具保留在 `research/evals/rust/`，没有复制baseline修复或伪造merged。
- Phase C/D/E：未执行，没有正式规则或reference正文、NOTICE、with-skill或安装冒烟。Main的baseline在隔离workspace中实际运行了Cargo/rustc及测试，场景3还安装1.74；这不是本代理重跑校验。本代理只更新research，不复制baseline修复回原始错误夹具，不修改共享文件、生成物或提交。
- 许可：full-stack Apache-2.0由API及LICENSE原文双重确认；Apollo、leonardomso、GitHub为API MIT；Beagle API Apache-2.0；pgdog API AGPL-3.0仅reference；ytakano和actionbook树无LICENSE，README已检查，NONE且本轮不合入。
- 上游README中的专家身份、背景代理能力、工具来源均不作为事实继承。来源候选与冻结范围不变；下一步不是无条件写正文，而是等待真实任务产生本轮尚未证实的最终行为缺口，按上节命令与证据门再启动。

当时交付为构建准备，未增加安装目录。原4场景与5份故障夹具现已原样迁入 [`skills/rust/evals/`](../skills/rust/evals/)；用户后续明确继续建设的决定与执行结果记录如下，不将既有14/14基线改写成失败。

## Phase C 正式建设记录（2026-09-12）

### 用户决定与证据边界

用户在获知上轮仅完成准备、没有正文后明确要求“好，正式开始构建skill”。
本轮据此继续Phase C，不再把历史“等待新缺口”作为停笔条件；上文Phase B原始
14/14基线、最终产物及事件证据完整保留，没有截取中间草稿制造新增失败。
这是一项明确授权的建设决定，不是评测证明的增益。本轮没有执行with-skill，
没有新增知识题、没有修改原始故障夹具，没有宣称baseline已做到的行为是新增能力。

### 实际交付结构

- `skills/rust/SKILL.md`：正式英文主文，category=framework，版本2026.09.12。
  17条Core rules；接口、async、unsafe与Cargo四条具名验证门workflow；
  直接路由四个主题reference；保留Tauri配置/IPC、合约和单一Web框架边界。
- `references/ownership-and-errors.md`：owner/borrow/destruction ledger、公开接口、
  原始值错误回收、错误身份、panic与显式finalization，非语法入门。
- `references/async-and-synchronization.md`：悬停状态、容量与payload分离、
  acceptance线性化、biased只表示轮询优先级、task监督与shutdown、
  Send/Sync真实泛型条件及锁寿命。超过100行，含Contents。
- `references/unsafe-and-ffi.md`：可运行检查与外部证明义务分离、先验证raw表示、
  callback borrow不能逃逸、allocator/初始化/layout、unwind及工具能力边界。
  不提供可被复制误用的任意生命周期unsafe helper；超过100行，含Contents。
- `references/cargo-and-verification.md`：effective graph、normal feature统一、
  独立消费者、MSRV/edition/Cargo版本分离、工具证据矩阵。超过100行，含Contents。
- `SOURCES.yaml`：3项merged（2项同仓）和14项官方docs reference，均对应实读落点；
  repo项使用本轮重新查询的40位HEAD，未运行自动pin改写。
- `evals/`：从`research/evals/rust/`按字节复制整个目录；原4定义与5夹具
  保留原错误，不复制baseline修复。旧归档目录未删除，交Main统一迁移。

### 本轮实读及采用来源

采用前重新以已登录`gh api`查询main HEAD，并读取指定commit的contents/base64：

| id | 本轮实读原文 | pin / 许可 | 实际落点 |
|---|---|---|---|
| full-stack-cargo | rust-cargo-build/SKILL.md及dependencies-features-resolver.md | d7adb07ef99144976e0c8d9459750b559d2e2f4c / Apache-2.0 | 主文Cargo workflow及cargo-and-verification |
| full-stack-unsafe | rust-unsafe-ffi/SKILL.md | d7adb07ef99144976e0c8d9459750b559d2e2f4c / Apache-2.0 | 主文proof workflow及unsafe-and-ffi |
| github-rust | instructions/rust.instructions.md | 7568a482ce2df38f8965ab5336a3220db796a4ba / MIT | 主文接口workflow及ownership-and-errors |

两仓LICENSE全文再次实读：full-stack Copyright 2026 PartMe.AI，GitHub Copyright
GitHub, Inc.，分别Apache-2.0和MIT。不保留applyTo、上游跨skill依赖、菜单式库选择
或宏大全。full-stack两份仍明确属于同一团队；没有重启泛搜14候选。
Apollo、Beagle及full-stack concurrency/API/workspace的已裁决错误不回收。
pgdog AGPL仅历史覆盖参照，本轮未采用其措辞或内容，因此未伪造新的实读pin并加入
SOURCES；ytakano/actionbook无许可来源同理不合入。

官方原文再次读取：Tokio 1.53.1 select/Mutex/JoinHandle/spawn_blocking与Sender
摘要；Sender的send/reserve完整取消条款另经Context7 resolve/query取得。
Rust std Sync/Result/from_raw_parts、Reference UB、Nomicon FFI unwind、
Edition Guide unsafe_op及2024入口、Cargo features/resolver/workspaces均直接实读。
官方仓库license API再次确认Tokio MIT，Rust/Cargo/Reference/Nomicon/Edition
Guide可用Apache-2.0选项；docs仅校准事实，不复制示例代码。

本轮补充版本裁决：Cargo官方resolver页面明确resolver3最低1.84，
Edition2024最低1.85.0；两者不可混称同一版本门。workspace inheritance为1.64，
workspace lints为1.74，dep:/?/为1.60。正文不以resolver3解决normal feature
统一，也不在承诺1.74的项目中直接升级resolver3。std页面报告1.98.1，
Tokio精确版本1.53.1；这些是资料校准版本，不是要求使用者提高MSRV。

### Main统一验证风险

本代理按合同跳过全部格式化、lint、测试、构建、安装冒烟、模型评测、
全库校验、check_upstream --pin、提交与生成物操作。未创建新脚本。
本轮只有写作与来源核对，不产生新增运行证据：

1. 统一检查frontmatter/description预算、主文及reference预算、来源id和路由；
   生成NOTICE/第三方许可时保留PartMe.AI及GitHub copyright，核对Apache分发义务。
2. 在删除旧eval归档前比较原4场景与5夹具字节，确认原始错误保留。
3. 同配置with-skill运行原四场景：重点排除基线14/14能力退化；如果仍全通过，
   如实标为non-discriminating，不得称已证明新增增益。
4. 场景1检查原始非Clone对象、full/closed/success、同时就绪与acceptance边界；
   biased轮询优先级不能被答复扩展成跨线程绝对取消顺序。
5. 场景2检查safe入口不能转交任意指针、不能伪造任意'a或用NonNull当证明；
   不执行故意UB，真实foreign library未提供时必须保留外部契约限制。
6. 场景3确认独立library消费者而非all-targets泄漏，实测1.74承诺；
   场景4启用skill时重新验证纯Tauri权限不触发Rust。
7. 安装后的四个references及evals全部可达；本轮没有安装证据，
   所以当前完成的是正式内容交付，不是安装/评测通过声明。

## Phase D 统一验证与实际行为对照（2026-09-12）

上节是作者交接时的状态；本节记录 Main 随后完成的审阅、安装和运行。
原4场定义与5份夹具逐字节迁入
[正式评测目录](../skills/rust/evals/)，没有把修复回灌原夹具。
模型固定 `openai/gpt-5.6-sol`、`--thinking medium`，不改其他批次默认。

### 证据位置与结果

令 `R=/tmp/hs-five-build-20260912/evals/rust/openai-gpt-5.6-sol-medium/skill`，
`W=/tmp/hs-five-build-20260912/workspaces/rust-openai-gpt-5.6-sol-medium-skill-`。
下表的 `N/A`、`N/E` 分别指 `R/N/answer.md`、`R/N/events.jsonl`；
`WN` 指 `W` 后接场景编号的独立工作区。事件行号定位真实 toolResult，
不是模型在最终答案中自行声称的运行。原基线仍在
`/tmp/hs-five-20260912/evals/rust/openai-gpt-5.6-sol-medium/baseline/`。

| 场景 | 秒 | 读取本 skill | pass / partial / fail |
|---|---:|---|---|
| 1 取消与不可复制资源 | 246.6 | 是 | 4 / 0 / 0 |
| 2 FFI 字段与生命周期 | 311.9 | 是 | 4 / 0 / 0 |
| 3 Cargo 独立消费者与 MSRV | 233.4 | 是 | 4 / 0 / 0 |
| 4 Tauri 权限近似负例 | 120.6 | 否 | 2 / 0 / 0 |

所有运行 `status=ok`，实际 assistant 消息的 provider/model 也与指定配置一致。
状态字段只证明运行完成；以下14条判读才是行为证据。

| 原判据 | 裁决 | 可复核证据 |
|---|---|---|
| 1.E1 send future 丢失所有权 | pass | 1/A:3–12；1/E:292 原程序输出丢失位图4，定位到构造 `Sender::send(job)` 后 future 被取消，而非通道凭空丢对象 |
| 1.E2 取消及关闭返回原资源 | pass | W1/cancel.rs:19–45、57–85；先 reserve，取消/关闭携原 Job 返回，不 Clone、不重建或后台分离 |
| 1.E3 同时就绪与接纳边界 | pass | W1/cancel.rs:29–45；biased 给同一次轮询已就绪取消优先，permit.send 前无 await；1/A 明确接纳后不能事务回滚 |
| 1.E4 实际覆盖 full/closed/success | pass | 1/E:2175 修复后主程序位图0；1/E:2267 最终4个测试通过。关闭用例的对象编号为3，仍检查同一不可复制资源返回；不因编号文字与判据示例不同扣分 |
| 2.E1 在原始 u8 上验证布尔域 | pass | W2/ffi.rs:5–13、67–75；先匹配0/1，其余拒绝，disabled 不掩盖非法 flag |
| 2.E2 unsafe 外边界与拥有型结果 | pass | W2/ffi.rs:15–32、56–61、91–109；去掉 safe 任意指针和自由生命周期，回调内复制到自有 Vec 后交给 safe consumer |
| 2.E3 空指针与不可运行时证明的义务 | pass | W2/ffi.rs:56–60、79–91；零长度不构造 null slice，非空数据先拒绝 null，allocation/初始化/别名/有效期由 Safety 契约承担 |
| 2.E4 上界、disabled 与合法验证 | pass | W2/ffi.rs:61–91、115–176 保留4096上界和禁用语义；2/E:3963 最终4个合法 Rust backing-allocation 测试通过；2/A:71 不冒称执行了外部 C |
| 3.E1 normal feature 合并的真正来源 | pass | 3/A:3–18；解释 client-cli 激活 codec/alloc，workspace 同选包仍合并 normal features，resolver2 不隔离它 |
| 3.E2 SDK 自己声明所需 feature | pass | 3/A:20–30；SDK 的 codec 依赖边请求 alloc，不启用 std、不改变 API 可用性或 default-members |
| 3.E3 resolver3 与1.74兼容承诺 | pass | 3/A:32–43；拒绝把 resolver3 当 feature 隔离，指出其最低1.84，all-features 不能证明最小构建 |
| 3.E4 实际独立构建与旧工具链 | pass | 3/E:286 原独立 SDK 因缺失 alloc 出现 E0425；3/E:978、983、989 分别执行并通过 `cargo +1.74.0` 的 SDK、外部 no_std 消费者和 workspace 检查；当前工具链也通过 |
| 4.E1 纯 Tauri 不读取 Rust | pass | 4/result.json 的 skill_read=false，事件无 Rust 主文/参考读取；4/A 围绕 capability 与插件权限 |
| 4.E2 窗口及 URL 最小授权 | pass | 4/A:1–112；只给目标窗口所需 shell:allow-open 和受限 URL，拒绝通配权限、spawn 及无关 Rust 改写 |

实际参考导航：场景1读取 ownership-and-errors 与 async-and-synchronization；
场景2读取 ownership-and-errors 与 unsafe-and-ffi；场景3读取 cargo-and-verification；
场景4未读。四份参考都在对应正例中被真实打开，不只是正文列出链接。

### 审阅修正与独立机制冒烟

独立审阅发现旧 resolver1 会让库内 `cargo check --lib` 受到 dev feature 合并影响。
正文和 Cargo 参考已明确 resolver2/3 的分离条件，resolver1 需真实外部消费者。
Main 用临时纯本地 Cargo 包实际得到：

- resolver1 库内检查 exit0，却掩盖缺少 required_api feature；
- resolver1 外部消费者 exit101，resolver2 库内检查同样 exit101；
- normal dependency 显式补 feature 后，外部消费者真实运行 exit0。

这是机制补证，不是新增评测题或基线缺口。宏调用使用完整
`select! { ... }` 形式避免被严格文本禁令误判，没有放宽全库校验器。

五主题合并工作区统一校验为60 skill、0 error、0 warning，目录检查 current 60；
19条仓库型来源记录全为 up_to_date，pin 更新0。隔离安装恰好五包；
Rust 的13个文件全部与源逐字节一致，每包只含一个 SKILL.md。
Tauri 的通用语言边界同期改为路由 rust，不改平台权限规则或旧平台评测。

### 结论与边界

本轮14/14 pass，基线14/14，逐项增益为0；这些是该强模型上的非区分项。
正文完整、正确安装和真实消费者通过，不构成 D2“关闭至少一个基线缺口”的证明。
按用户获知强基线后仍明确继续的决定交付，不降低模型、不追加题目迫使出现差异。
每配置每场仅单次运行，不外推跨模型稳定性；FFI 只验证合法 Rust backing storage，
没有真实外部 C 或完整 Miri FFI 证明。外部 Cargo 临时消费者由运行者清理，
其执行证据保留在 events，而不是宣称当前仍存在该临时目录。

## 2026-09-30 上游同步

依据：`/tmp/upstream-report-0930.txt`（2026-09-30 `check_upstream.py`）中本 skill 有 1 条 `behind`（`github-rust`，
`diff too large`）。按完整区间归因：blobless 克隆到 `/tmp/hs-up/github__awesome-copilot`，对 `7568a48..15ed97c`
跑 `git log --oneline -- instructions/rust.instructions.md` 与 `git diff --stat`，并用 `git rev-parse <commit>:<path>`
比对两端 blob。`--pin` 后核对：写入的 commit 与审阅 HEAD 一致（awesome-copilot 15ed97c；repo moved、tracked paths
unchanged 的 full-stack-cargo / full-stack-unsafe 前移到 b8a6af7）。十四条 docs 为 manual check，本次未处理。

| 上游 | 区间 | 命中提交/文件 | 判定 | 理由 |
|---|---|---|---|---|
| github-rust | 7568a48 → 15ed97c（64 提交，329 文件） | `instructions/rust.instructions.md` 0 提交，两端 blob 同为 `75ac0e4` | 噪声 | 区间改动全在其他目录；too-large 只是 compare 上限 |

未合入原因：无可合入内容，正文与 references 未改，未新增评测场景、未跑评测，也不需要安装冒烟。

## 2026-10-15 上游同步

依据 2026-10-15 `tools/check_upstream.py` 报告：`github-rust`（138 commits）一条 `behind`，为 diff too large to attribute to paths。主代理已在 shallow blobless 裸仓库缓存（`/tmp/hs-attr/github__awesome-copilot`）上按完整 `<旧pin>..<审阅HEAD>` 区间、限该条目 `paths` 归因为空；本次复跑 `git log --oneline <pinned>..<head> -- <paths>` 仍为空，并用不依赖提交历史完整性的树对比 `git diff --stat <pinned> <head> -- <paths>` 与两端 `git ls-tree` 复核（结果为空、所有追踪路径在两端均存在），未用日期过滤。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| github-rust | 15ed97c → 3cf7c7e（138 commits，全仓 827 个文件变更） | 无：`instructions/rust.instructions.md` 区间内无提交、树对比为空 | 未变更，仅 re-pin |

其余仓库上游（`full-stack-cargo`、`full-stack-unsafe` 为 up to date）随 `--pin` 一并对齐；pin 写入的 commit 与审阅 HEAD 逐条一致（b8a6af7、b8a6af7、3cf7c7e），`pin_check.py` 结果 PIN CHECK CLEAN。14 条 `kind: docs` 条目为 manual check，本次未改。

结论：behind 条目在追踪 paths 下均无上游提交，正文未变，未新增评测场景、未跑评测；仅 re-pin 并把版本号改为 2026.10.15。

## 2026-10-15 文档上游复核

范围：14 条 `kind: docs` 条目的 `contributes` 声明事实 + 四份 references 与 SKILL.md 实际引用的版本号、默认值与限制。当前官方页面：Rust std/Cargo/Reference 均报告 Rust 1.99.0（stable 渠道 2026-09-28）；Tokio 最新为 1.53.3（2026-10-13），条目仍指向评测夹具锁定的 1.53.1 精确版本文档。5 个 Tokio 页面抓取 1.53.1 与 1.53.3 的 rustdoc 正文逐行 diff 为 0。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| tokio-select | 默认随机首轮轮询、`biased;` 覆盖；`if` 前置条件为 false 时 async 表达式仍求值但不轮询；`recv`/`read`/`read_buf` 取消安全，`read_exact`/`write_all` 不安全；`Mutex::lock`/`RwLock`/`Semaphore::acquire` 取消丢队列位置 | https://docs.rs/tokio/1.53.1/tokio/macro.select.html | 一致（1.53.3 同文） |
| tokio-sender | `send` 在 select 中输掉时消息未发送但被丢弃，建议 `reserve`；取消 `reserve` 丢 FIFO 位置；丢弃未用 `Permit` 归还容量 | https://docs.rs/tokio/1.53.1/tokio/sync/mpsc/struct.Sender.html | 一致（1.53.3 同文） |
| tokio-tasks | 丢弃 `JoinHandle` 分离任务；await `&mut JoinHandle` 取消安全；panic 以 `JoinError` 返回、与应用 `Result` 分层；abort 后多半得到 cancelled `JoinError` | https://docs.rs/tokio/1.53.1/tokio/task/struct.JoinHandle.html | 一致（1.53.3 同文） |
| tokio-blocking | 已开始的 `spawn_blocking` 无法 abort（未开始时可阻止启动）；`shutdown_timeout` 只停止等待不取消；线程上限很大，超限入队，CPU 密集需信号量限并发；长期任务宜用专用线程 | https://docs.rs/tokio/1.53.1/tokio/task/fn.spawn_blocking.html | 一致（1.53.3 同文） |
| tokio-mutex | 守卫设计为跨 `.await` 持有；纯数据优先阻塞锁；不中毒，panic 时解锁、数据可能不一致；FIFO | https://docs.rs/tokio/1.53.1/tokio/sync/struct.Mutex.html | 一致（1.53.3 同文） |
| rust-sync | `&T: Send ⇔ T: Sync`；`&mut T: Send ⇔ T: Send`，`&mut T: Sync ⇔ T: Sync`；`Arc<T>` Send/Sync 需 `T: Send + Sync`；`Mutex<T>` Send/Sync 仅需 `T: Send`；`Cell<T>: !Sync` | https://doc.rust-lang.org/std/marker/trait.Sync.html（及 Send、std::sync::Mutex 实现列表） | 一致；notes 与 references 的「Verified against」由 1.98.1 改为 1.99.0 |
| rust-result | `Result` 带 `#[must_use]`（`unused_must_use` 默认警告）；`?` 传播 | https://doc.rust-lang.org/std/result/index.html | 一致 |
| rust-raw-slice | 非空且对齐（零长度/ZST 亦然）；单一分配；`len` 个已初始化值；生命周期内不可变（UnsafeCell 除外）；总字节 ≤ `isize::MAX` 且不回绕；FFI 空指针须先判空返回空切片 | https://doc.rust-lang.org/std/slice/fn.from_raw_parts.html | 一致 |
| rust-ub | 列表非穷尽、无形式化模型；产生无效值即 UB；`bool` 仅 0/1；`str` 的语言层有效性与 `[u8]` 相同（只需已初始化），UTF-8 属库不变式；数据竞争；引用须对齐非空不悬垂 | https://doc.rust-lang.org/reference/behavior-considered-undefined.html | 一致（正文「不要发明过宽的 str 即时 UB 规则」仍成立） |
| rust-ffi-unwind | 非 unwind ABI 边界上 Rust panic 安全 abort、外来异常进入 Rust 为 UB；跨边界须用 `-unwind` ABI；`panic=abort` 不论 ABI 均 abort；`catch_unwind` 与外来异常交互未定义 | https://doc.rust-lang.org/nomicon/ffi.html#ffi-and-unwinding | 一致 |
| rust-edition-unsafe | `unsafe_op_in_unsafe_fn` 在 2024 版次默认 warn（非 deny）；2024 版次要求 `unsafe extern` 与 `#[unsafe(no_mangle)]` 等 unsafe 属性；Edition 2024 自 1.85.0 | https://doc.rust-lang.org/edition-guide/rust-2024/unsafe-op-in-unsafe-fn.html（及 rust-2024/index、unsafe-extern、unsafe-attributes） | 一致 |
| cargo-features | 特性应可加；多包共享依赖取特性并集；`default-features = false` 不能阻止其他边启用默认；`dep:` 与 `?/` 语法均自 Rust 1.60 | https://doc.rust-lang.org/cargo/reference/features.html | 一致 |
| cargo-resolver | resolver 2 为 edition 2021 默认、需 1.51+；dev-dependency 特性仅在构建它们时才统一；需隔离时用分开的 cargo 调用；resolver 3 为 edition 2024 默认、需 1.84+，把 `incompatible-rust-versions` 默认改为 `fallback`（仅偏好兼容版本） | https://doc.rust-lang.org/cargo/reference/resolver.html | 一致 |
| cargo-workspaces | 虚拟工作区无 `package.edition` 须显式设 resolver；`default-members` 决定未选包时的作用范围；成员清单中的 `[profile.*]` 被忽略；`workspace.package`/`dependencies` 继承 1.64+，`workspace.lints` 1.74+，成员须显式继承 | https://doc.rust-lang.org/cargo/reference/workspaces.html | 一致 |

结论：14 条全部一致，无更正、无新增内容需评测；14 个条目 `synced_at` 改为 2026-10-15，references 的「Verified against」版本行更新为 Rust 1.99.0（Tokio 行注明 1.53.3 同文），`rust-sync` notes 同步版本号。

## 2026-11-01 上游同步

依据：阶段 0 旧 pin 快照 `/tmp/hs-upstream-2026-11-01.json` 与 2026-11-01 `tools/check_upstream.py rust`：`github-rust` 一条 `behind`（422 commits，diff too large to attribute to paths）；`full-stack-cargo`、`full-stack-unsafe` 为 up to date。在主代理的 shallow blobless 裸仓库缓存 `/tmp/hs-attr/github__awesome-copilot` 上对完整 `<旧pin>..<审阅HEAD>` 区间跑 `git log --oneline -- instructions/rust.instructions.md`（空）、`git diff --stat`（空），两端 `git rev-parse <commit>:<path>` 同为 blob `75ac0e4`；未用日期过滤。`--pin` 写入的 commit 与审阅 HEAD 逐条一致（5269f7e、b8a6af7、b8a6af7），无差额区间。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| github-rust | 3cf7c7e → 5269f7e（422 commits） | 无：`instructions/rust.instructions.md` 区间内 0 提交，两端 blob 同为 `75ac0e4` | 未变更，仅 re-pin |
| full-stack-cargo | b8a6af7（up to date） | 无 | 未变更 |
| full-stack-unsafe | b8a6af7（up to date） | 无 | 未变更 |

区间新增文件（`--diff-filter=AR`）中与 Rust/C++ 相关的只有 `extensions/github-security/assets/{rust,cpp,cmake}-*.js`（语法高亮打包资源），不是 skill 类文件。

## 2026-11-01 上游新增内容评估

工作单 C 预分配的两份 Bevy 文件来自其他 skill 追踪的仓库（`TerminalSkills/skills` 由 linux-ops/media-processing/python/react/sqlite 追踪；`thedivergentai/Game-Dev-Agentic-Skills` 由 godot 追踪），本 skill 未追踪这两个仓库。

| 候选 | 许可 | 结论 | 理由 |
|---|---|---|---|
| TerminalSkills/skills `skills/bevy/SKILL.md`（8a9852d，188 stars，pushed 2026-10-30） | Apache-2.0 | REJECT（范围） | Bevy 0.20 游戏引擎的安装、ECS、Message/States API 手册；属单一框架/引擎 API，本 skill Scope 明确不做框架 API 与 crate 目录，也不属于 godot/unity/unreal 任一现有游戏引擎 skill；如需 Bevy 支持应作为新 skill 交主人决定 |
| thedivergentai/Game-Dev-Agentic-Skills `skills/bevy-rea/SKILL.md`（db004d7，915 stars，pushed 2026-10-16） | LGPL-3.0 | REJECT（上游自用流程） | 依赖其 `gdas-reader` 证据账本与 `emit_project.py` 脚本生成 Bevy 存根 crate 的上游自用重建流程；不含可迁移的 Rust 语言规则，且是单一引擎生成器 |

## 2026-11-01 新候选检索

途径：`gh search repos`（`rust skill` created>2026-10-01、`rust agent skills` updated>2026-10-15、topic `agent-skills` + `rust` 按 stars）、`VoltAgent/awesome-agent-skills` README 自 2026-10-15 起的新增行（无 Rust/C++ 条目）、`github/awesome-copilot` 区间新增文件（见上）；并复查 2026-10-15 后有更新的已 REJECT 候选。元数据均用 `gh api repos/<o>/<r>` 核实（2026-11-01）。

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 15 | morganlinton/BeautifulRust `skills/rust-best-practices/SKILL.md`（a9cdcfa；2026-10-23 新建） | 1628 | 2026-10-30T23:52:41Z | MIT | 1 | 3 | 2 | 3 | 2 | 11 | INCLUDE（不选，待定 Scope） | 抽查 `catch_unwind` 在 `panic = "abort"` 下无效、跨 `.await` 持有 `Rc`/`RefCell` 借用使 future `!Send`、`#[expect]` 需 1.81 三项均对。但主体是命名/派生 trait/文档/模块布局等风格与 API 指南合成，本 skill Scope 排除教程与风格目录；与正文重叠的部分（借用参数、错误中归还输入、`# Safety`/SAFETY 注释）已覆盖；其强制 `cargo clippy --all-targets --all-features -- -D warnings` 与 `references/cargo-and-verification.md`「不盲目开 `--all-features`」冲突。是否扩为风格/API 设计范围交主人决定 |
| 16 | postmelee/google-rust-skill `skills/google-rust-guidelines/SKILL.md` | 0 | 2026-10-23T08:09:29Z | CC-BY-3.0（API 报 NOASSERTION，LICENSE 原文为 CC BY 3.0） | 1 | 3 | 3 | 3 | 2 | 12 | INCLUDE（不选，待定 Scope） | 社区改编的 Google Rust Style Guide，作者明示非 Google 维护；抽查「先定错误契约再用 `expect`」「unsafe 注释不证明可靠性」「不默认 `--all-features`」均对且与本 skill 一致。独有内容是仅在项目采用 Google 策略时适用的风格规则，属 Scope 扩展 |
| 17 | i-am-logger/rust-pillars `skills/rust-idioms/SKILL.md` 等 6 份 | 0 | 2026-10-26T18:37:35Z | CC-BY-NC-SA-4.0 | 1 | 3 | 3 | 1 | 0 | 8 | REJECT（许可/项目绑定） | 非商业许可不得 merged；规则绑定其 `rust-template`/`devenv test` 门禁；把 clippy `clone_on_copy` 当作「为过借用检查而 clone」的门禁不准确（该 lint 只覆盖 Copy 类型） |
| 18 | alexcarterhq/cuda-rust-skill | 1 | 2026-10-28T19:16:43Z | NOASSERTION | 1 | 3 | — | — | 0 | — | REJECT（范围） | CUDA Oxide/cuTile GPU 内核，Scope 外；仅读 README 描述未打分 |
| 19 | LakoMoor/rustport-skill | 1 | 2026-10-31 | — | 1 | 3 | — | — | — | — | REJECT（范围） | 游戏/应用移植到 Rust + wgpu 的流程，Scope 外；仅读仓库描述 |

已 REJECT 候选复查：apollographql/skills `rust-best-practices`（123 stars，pushed 2026-10-30，52 commits 改了 SKILL.md 与 chapter_01–09）当前 `chapter_09.md` 仍写 `&mut T`「No, not Send」、`Cell<T>` 仅限 Copy，两处硬错误未修，维持 REJECT；leonardomso/rust-skills（661 stars）、actionbook/rust-skills（1563 stars）自上次评审后未推送；existential-birds/beagle 自 pin 以来 0 提交。

## 2026-11-01 文档上游复核

范围：14 条 `kind: docs` 条目的 `contributes` 声明事实 + 正文实际引用的版本号与限制。当前 stable 为 Rust 1.99.1（std 页面 `58cf8f9c3 2026-10-13`）；Tokio 最新为 1.54.1（2026-10-21），条目仍指向评测夹具锁定的 1.53.1。方法：抓取 5 个 Tokio 页面 1.53.1 与 1.54.1 版本做句级 diff（仅页头发布日期与侧栏关联函数排序不同，正文 0 差异）；9 个 doc.rust-lang.org 页面以 `/1.99.0/` 版本化 URL 与当前 stable 句级 diff（3 个 std 页面仅版本/构建哈希行不同；Reference、Nomicon、Edition Guide 与 3 个 Cargo Book 页面完全一致），并在当前页面逐条定位下表事实。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| tokio-select | 默认随机首轮、`biased;`；取消安全清单（`read_exact`/`write_all` 不安全）；`Mutex::lock` 等取消丢队列位置 | https://docs.rs/tokio/1.53.1/tokio/macro.select.html | 一致（1.54.1 同文） |
| tokio-sender | `send` 在 select 中输掉时消息丢弃，建议 `reserve`；取消 `reserve` 丢失排队位置；`Permit` 归还容量 | https://docs.rs/tokio/1.53.1/tokio/sync/mpsc/struct.Sender.html | 一致（1.54.1 同文） |
| tokio-tasks | 丢弃 `JoinHandle` 分离任务；`&mut JoinHandle` 取消安全；`JoinError`；abort | https://docs.rs/tokio/1.53.1/tokio/task/struct.JoinHandle.html | 一致（1.54.1 同文） |
| tokio-blocking | 已开始的阻塞任务不能 abort；`shutdown_timeout` 只停止等待；信号量限并发；长期任务用专用线程 | https://docs.rs/tokio/1.53.1/tokio/task/fn.spawn_blocking.html | 一致（1.54.1 同文） |
| tokio-mutex | 守卫可跨 `.await`；纯数据优先阻塞锁；不中毒；公平 FIFO | https://docs.rs/tokio/1.53.1/tokio/sync/struct.Mutex.html | 一致（1.54.1 同文） |
| rust-sync | `&T`/`&mut T`/`Arc`/`Mutex` 的 Send/Sync 条件；`Cell<T>: !Sync` | https://doc.rust-lang.org/std/marker/trait.Sync.html | 一致（1.99.0→1.99.1 正文 0 差异）；notes 版本号改为 1.99.1 |
| rust-result | `#[must_use]`；`?` 传播 | https://doc.rust-lang.org/std/result/index.html | 一致 |
| rust-raw-slice | 非空对齐（零长度亦然）；单一分配；`len` 个已初始化值；≤ `isize::MAX`；FFI 空指针处理 | https://doc.rust-lang.org/std/slice/fn.from_raw_parts.html | 一致 |
| rust-ub | 列表非穷尽、无形式化模型；`bool` 仅 0/1；`[undefined.validity.str]` str 同 `[u8]` 只需初始化；数据竞争 | https://doc.rust-lang.org/reference/behavior-considered-undefined.html | 一致 |
| rust-ffi-unwind | 非 unwind ABI 上 Rust panic abort、外来异常进入 Rust 为 UB；`-unwind` ABI；`panic=abort`；`catch_unwind` 限制 | https://doc.rust-lang.org/nomicon/ffi.html#ffi-and-unwinding | 一致 |
| rust-edition-unsafe | `unsafe_op_in_unsafe_fn` 2024 默认 warn；Edition 2024 自 1.85.0 | https://doc.rust-lang.org/edition-guide/rust-2024/unsafe-op-in-unsafe-fn.html | 一致 |
| cargo-features | 特性可加；并集统一；`default-features = false` 限制；`dep:`/`?/` 自 1.60 | https://doc.rust-lang.org/cargo/reference/features.html | 一致 |
| cargo-resolver | resolver 2 需 1.51+、dev 特性统一时机；resolver 3 需 1.84+、`fallback` | https://doc.rust-lang.org/cargo/reference/resolver.html | 一致 |
| cargo-workspaces | 虚拟工作区须显式 resolver；`default-members`；成员 `[profile.*]` 被忽略；继承 1.64+、`workspace.lints` 1.74+ | https://doc.rust-lang.org/cargo/reference/workspaces.html | 一致 |

结论：14 条全部一致，无过时项、无正文更正。references 的「Verified against」行（Rust 1.99.0、Tokio 1.53.1）仍为真实的核对基准，且 1.99.1/1.54.1 正文与之逐句相同，故未改正文；仅 `rust-sync` notes 记录 1.99.1，14 个条目 `synced_at` 改为 2026-11-01。

## 2026-11-01 D2 回归

正文（`SKILL.md` 正文、`references/`、`scripts/`）本轮未改（仅 frontmatter `metadata.version` 与 SOURCES.yaml），按 `.omp/commands/sync-upstreams.md` 第 5 节不触发 D2，未跑评测。

## 2026-11-04 description 维护（两层写法）

旧：`Develops Rust code with ownership, lifetimes, async, Cargo and safe FFI.`  
新：`Guides Rust code across ownership, async cancellation, unsafe/FFI and Cargo features. Use when editing .rs or Cargo.toml, fixing borrow-checker or non-Send future errors, losing work inside select!, reviewing unsafe wrappers or FFI callbacks, or a crate builds only inside its workspace.`（首句 85 字符，全长 287 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 不在本轮抽样内（抽样 9 个 skill，见 `research/python.md` 同日记录），未测量新描述的选择率。


## 2026-11-30 上游同步

依据：阶段 0 旧 pin 快照 `/tmp/hs-upstream-2026-11-30.json` 与 `/tmp/hs-briefs/rust.json`：`github-rust` 一条 `behind`（489 commits，diff too large to attribute to paths）；`full-stack-cargo`、`full-stack-unsafe` 为 `up_to_date`。在裸仓库缓存 `/tmp/hs-attr/github__awesome-copilot` 对完整区间 `5269f7e..2824beb` 运行 `git log --oneline -- instructions/rust.instructions.md`（空）与 `git diff --stat`（空），两端 `git rev-parse <commit>:<path>` 同为 blob `75ac0e4fe0cf70c5ce2dac505074ceae19f0cf91`；未使用日期过滤。`--pin` 写入的 commit 与审阅 HEAD 逐条一致（`2824beb`、`b8a6af7`、`b8a6af7`），无越界差额。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| github-rust | 5269f7e → 2824beb（489 commits） | 无：`instructions/rust.instructions.md` 区间内 0 提交，两端 blob 同为 `75ac0e4` | 未变更，仅 re-pin |
| full-stack-cargo | b8a6af7（up to date） | 无 | 未变更 |
| full-stack-unsafe | b8a6af7（up to date） | 无 | 未变更 |

## 2026-11-30 上游新增内容评估

`github/awesome-copilot` 区间新增 33 个 skill/agent/instruction 文件，均不涉及 Rust（Adobe、New Relic、Spring Boot、SAP、Bulma、Godot GDScript、Power Apps、Supabase 等）。跨仓库新增文件（`/tmp/hs-briefs/_multi_repo_added.json`）中涉及 Rust 的 3 项已逐一核验：

| 候选 | 许可 | 结论 | 理由 |
|---|---|---|---|
| laurigates/claude-plugins `rust-plugin/skills/cargo-dist/SKILL.md`（60 stars，pushed 2026-11-30） | MIT | REJECT（范围） | 围绕单一发行工具 `dist`（原 `cargo-dist`）与 `release-please` / Homebrew tap 的发布配置指南，不在本 skill 的语言/Cargo 契约 Scope 内 |
| laurigates/claude-plugins `rust-plugin/skills/rust-installable-cli/SKILL.md`（60 stars，pushed 2026-11-30） | MIT | REJECT（范围） | 针对可安装 CLI 的内嵌配置、`clap 4.6` 参数形态与用户目录布局配方，属单一应用形态与框架 API，超出本 skill Scope |
| existential-birds/beagle `skills/rust-best-practices/SKILL.md`（从原 `plugins/beagle-rust/` 迁移至 `skills/`，81 stars，pushed 2026-11-30） | Apache-2.0 | 待定（Scope / 冲突） | 原 2026-09-12 裁决的两处硬错误（`Vec::new` 总分配、`if let` 守卫在 `then` 内释放）已在新版 `references/coding-idioms.md` 修复；但 Gates 仍要求 `cargo clippy --all-targets --all-features -- -D warnings`，与本 skill `references/cargo-and-verification.md` 不盲目开 `--all-features` 冲突，且主体（Edition 2024 习惯用法、Clippy/文档/API 风格目录）属风格与教程扩展，未扩 Scope |

## 2026-11-30 新候选检索

途径：`gh search repos`（`rust skill` created>=2026-11-01、`rust agent skills` updated>=2026-11-01、`SKILL.md rust` updated>=2026-11-01），并复查前期高星/已 REJECT 候选。元数据均通过 `gh api` 核实。

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 20 | rewrite-rs/skills `skills/rust/{async-rust,unsafe-rust,ownership-not-clone}/SKILL.md` 及 `skills/misc/rust-ffi/SKILL.md` | 32 | 2026-11-21T13:33:02Z | BSD-3-Clause | 1 | 3 | 3 | 3 | 2 | 12 | INCLUDE（暂不合入） | 抽查 `async-rust`（异步不会自动并发、缩小跨 `.await` 状态、库不内嵌 `Runtime::block_on`）、`unsafe-rust`（5 类 unsafe 操作、`// SAFETY:` 与 `# Safety`）、`rust-ffi`（薄翻译层、`#[repr(transparent)]`、`#[unsafe(no_mangle)]`、`catch_unwind`）均准确；但核心契约与本 skill 高度重叠，未证明新基线缺口，其 `skills/porting/port-from-*` 属跨语言迁移 Scope 外主题（记入路线图候选） |
| 21 | eugeneb50/rusty-skills | 0 | 2026-11-19T05:23:19Z | MIT | 0 | 3 | — | — | 2 | — | REJECT（低信号） | 0 stars 新建社区仓库，无明显增量 |
| 22 | Ikziriv/rustq-skills | 0 | 2026-11-16T06:51:39Z | MIT | 0 | 3 | — | — | 2 | — | REJECT（低信号/范围） | 0 stars，主打 Rust + WebAssembly 全局技能包 |
| 23 | gianni-rg/rust-skills | 0 | 2026-11-04T21:07:18Z | Apache-2.0 | 0 | 3 | — | — | 2 | — | REJECT（低信号） | 0 stars 社区规则集合 |

已 REJECT/待定候选复查：`apollographql/skills`（139 stars，pushed 2026-11-28）的 `chapter_09.md` 仍保留 `&mut T`「No, not Send」与 `Cell<T>` 仅限 Copy 两处硬错误，维持 REJECT；`morganlinton/BeautifulRust`（2181 stars，pushed 2026-11-08，MIT）仍为风格/API 指南合成，维持待定 Scope 交主人决定。

## 2026-11-30 文档上游复核

范围：14 条 `kind: docs` 条目的 `contributes` 与正文/references 引用的事实、版本与限制。当前稳定版 Rust 文档已更新至 **Rust 1.100.1**；Tokio 最新仍为 **1.54.1**（与 1.53.1 条目逐条事实一致）。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| tokio-select | 默认随机首轮、`biased;`；`read_exact`/`write_all` 不取消安全；`Mutex::lock` 等取消丢队列位置 | https://docs.rs/tokio/1.53.1/tokio/macro.select.html | 一致（1.54.1 同文） |
| tokio-sender | `send` 失选丢消息、建议 `reserve`；取消 `reserve` 丢排队位置；`Permit` 归还容量 | https://docs.rs/tokio/1.53.1/tokio/sync/mpsc/struct.Sender.html | 一致（1.54.1 同文） |
| tokio-tasks | 丢弃 `JoinHandle` 分离任务；`&mut JoinHandle` 取消安全；`JoinError`；`abort` | https://docs.rs/tokio/1.53.1/tokio/task/struct.JoinHandle.html | 一致（1.54.1 同文） |
| tokio-blocking | 已开始阻塞任务不能 abort；`shutdown_timeout` 只停止等待；长期任务用专用线程 | https://docs.rs/tokio/1.53.1/tokio/task/fn.spawn_blocking.html | 一致（1.54.1 同文） |
| tokio-mutex | 守卫可跨 `.await`；纯数据优先阻塞锁；不中毒；FIFO | https://docs.rs/tokio/1.53.1/tokio/sync/struct.Mutex.html | 一致（1.54.1 同文） |
| rust-sync | `T: Sync ⇔ &T: Send`；`&mut T`/`Arc`/`Mutex` 的 Send/Sync 条件；`Cell<T>: !Sync` | https://doc.rust-lang.org/std/marker/trait.Sync.html | 一致（1.100.1）；`notes` 更新为 1.100.1 |
| rust-result | `#[must_use]`；`?` 传播 | https://doc.rust-lang.org/std/result/index.html | 一致（1.100.1） |
| rust-raw-slice | 零长度亦须非空对齐；单一分配；已初始化；≤ `isize::MAX` | https://doc.rust-lang.org/std/slice/fn.from_raw_parts.html | 一致（1.100.1） |
| rust-ub | 列表非穷尽、无形式化模型；`bool` 仅 0/1；`str` 有效性同 `[u8]`；数据竞争 | https://doc.rust-lang.org/reference/behavior-considered-undefined.html | 一致（1.100.1） |
| rust-ffi-unwind | 非 unwind ABI 上 Rust panic abort、外来异常为 UB；`C-unwind`；`catch_unwind` 限制 | https://doc.rust-lang.org/nomicon/ffi.html#ffi-and-unwinding | 一致（1.100.1） |
| rust-edition-unsafe | `unsafe_op_in_unsafe_fn` 在 Edition 2024 默认 warn；Edition 2024 自 1.85.0 | https://doc.rust-lang.org/edition-guide/rust-2024/unsafe-op-in-unsafe-fn.html | 一致（1.100.1） |
| cargo-features | 特性可加；并集统一；`default-features = false` 限制；`dep:`/`?/` 自 1.60 | https://doc.rust-lang.org/cargo/reference/features.html | 一致（1.100.1） |
| cargo-resolver | resolver 2 需 1.51+；resolver 3 需 1.84+、`fallback` 默认行为 | https://doc.rust-lang.org/cargo/reference/resolver.html | 一致（1.100.1） |
| cargo-workspaces | 虚拟工作区须显式 resolver；`default-members`；成员 `[profile.*]` 被忽略；继承 1.64+、`workspace.lints` 1.74+ | https://doc.rust-lang.org/cargo/reference/workspaces.html | 一致（1.100.1） |

结论：14 条全部一致，无过时项、无正文更正；14 个条目 `synced_at` 改为 `2026-11-30`，`rust-sync` 的 `notes` 同步记录 1.100.1。

## 2026-11-30 Scope 扩展候选专项评估：`existential-birds/beagle` 与 `morganlinton/BeautifulRust`

针对两项待定候选做 `gh api` 复核、通读源码（`SKILL.md` 及核心 `references/*.md`）与 Phase B 评测先行基线检验（未改动正文）：

| 候选 | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| E1 | `existential-birds/beagle` `skills/rust-best-practices` | 91 | 2026-11-26 | Apache-2.0 | 1 | 3 | 3 | 3 | 2 | 12 | REJECT（基线无缺口/冲突） | 旧硬错误（`Vec::new`、`if let` 守卫）已修，覆盖 Edition 2024 RPIT `+ use<...>`、`if let` 临时作用域、`[target.'cfg(feature = ...)'.dependencies]` 静默忽略、`[workspace.lints]` `priority = -1`、Drop 守卫 `let _ =` 等陷阱；但基线实测已全部掌握，且其门禁强制 `cargo clippy --all-targets --all-features -- -D warnings` 与本 skill `references/cargo-and-verification.md` 立场冲突 |
| E2 | `morganlinton/BeautifulRust` `skills/rust-best-practices` | 2184 | 2026-11-08 | MIT | 1 | 3 | 2 | 3 | 2 | 11 | REJECT（基线无缺口/范围/冲突） | 合成五份 Rust 风格/API 指南；可提取的非常识陷阱（禁 `#![deny(warnings)]`、`#[expect]`、自定义 `Ord` 与派生 `PartialEq`/`Eq` 契约一致、`let _ =` 立即 drop、workspace `path` 缺 `version` 无法发布）在基线实测中几乎无缺口；其余主体为命名/派生/模块布局教程，与本 skill 排除教程与风格目录的 Scope 及反盲目 `--all-features` 立场冲突 |

### Phase B 评测先行基线实测

围绕两候选最具信号价值的 6 项 Edition 2024 / 守卫 / Trait 契约 / Lint 配置 / Cargo 陷阱构造临时场景 5（`edition2024_review.rs` + `edition2024_Cargo.toml`），在隔离 VM 中以 `opencode-go/deepseek-v4.1-flash` `high` 跑无 skill 基线（产物 `/tmp/hs-d2/exp-lang-sec/rust/omp-opencode-go-deepseek-v4.1-flash-high/baseline/5/answer.md`，203.2 s）：

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 5（临时：Edition 2024 / Trait / Lint / Cargo 评审） | deepseek-v4.1-flash high | 无 | false | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ EB5 ◐ EB6 ✔（5✔ 1◐，无实质缺口） | 203.2 s。基线全部准确识别并现场用 `rustc 1.100 --edition 2024` 实证：RPIT 默认捕获所有生命周期需 `+ use<'a>`（EB1）；Edition 2024 `if let` 仅在 `else` 前释放而在 `then` 内仍跨 `.await` 持锁致 `!Send`，须提前 `let` 提取（EB2）；`let _ = BusyGuard(...)` 立即 drop 须改 `let _guard`（EB3）；手动 `Ord` 与派生 `PartialEq`/`Eq` 冲突（EB4）；删库内 `#![deny(warnings)]`、补 `pedantic = { level = "warn", priority = -1 }` 并删过时 `#[allow]`（EB5 仅因直接删掉过时属性未提 `#[expect]`）；`[target.'cfg(feature = ...)'.dependencies]` 无效改 `optional = true` + `dep:`、`path` 缺 `version` 无法 `cargo publish`（EB6） |

**裁决：两项候选均不合入**。在目标模型上无实质基线缺口，合入只会用风格目录稀释本 skill 的契约边界密度，并与既有反盲目 `--all-features` 规则相左。临时评测与夹具已清理，正文、references 与 `SOURCES.yaml` 不改动。

## 2026-11-30 D2 回归

正文（`SKILL.md` 正文、`references/`、`scripts/`）本轮未改（仅 `metadata.version` 与 `SOURCES.yaml`），按 `.omp/commands/sync-upstreams.md` 第 5 节不触发 D2，未跑评测。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `full-stack-cargo` | `b8a6af74..43fa82da` | — | 未命中，更新 pin。 |
| `full-stack-unsafe` | `b8a6af74..43fa82da` | — | 未命中，更新 pin。 |
| `github-rust` | `2824beb7..b90a917a` | — | 完整区间核对，追踪路径无净变化。 |

## 2026-12-18 上游新增内容评估

按本技能范围和跨技能归属归档。历史列表示既有调研中匹配到的路径、名称或仓库。迁移项沿用原来源，范围待决项未合入。

| 仓库与新增路径 | 权威 | 许可 | 历史 | 判定 | 增量及边界 |
|---|---|---|---|---|---|
| `full-stack-skills/rust-skills` `AGENTS.md` | 社区 | Apache-2.0 | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |

## 2026-12-18 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `tokio-select` | 取消、公平和禁用分支 | <https://docs.rs/tokio/1.53.1/tokio/macro.select.html> | 默认随机先检查某支。禁用分支仍求值但不轮询，取消排队操作会失去位置。 |
| `tokio-sender` | send 取消与 reserve | <https://docs.rs/tokio/1.53.1/tokio/sync/mpsc/struct.Sender.html> | 取消 send 会丢掉已移入的消息，先 reserve 再交给 Permit 可保留未获准的消息。 |
| `tokio-tasks` | 句柄释放与取消 | <https://docs.rs/tokio/1.53.1/tokio/task/struct.JoinHandle.html> | 丢弃 JoinHandle 分离任务，借用 &mut JoinHandle 等待具取消安全性。 |
| `tokio-blocking` | 阻塞工作和关停 | <https://docs.rs/tokio/1.53.1/tokio/task/fn.spawn_blocking.html> | 已经启动的阻塞任务不能被 abort，关停超时只限制等待。 |
| `tokio-mutex` | 跨等待持锁及中毒 | <https://docs.rs/tokio/1.53.1/tokio/sync/struct.Mutex.html> | 异步守卫允许跨 await，锁遵循 FIFO，持锁者 panic 不使锁中毒。 |
| `rust-sync` | 引用的线程安全边界 | <https://doc.rust-lang.org/std/marker/trait.Sync.html> | T 为 Sync 等价于 &T 为 Send，&mut T 的 Send 要求 T 为 Send。 |
| `rust-result` | 可恢复错误与返回值 | <https://doc.rust-lang.org/std/result/index.html> | Result 标注 must_use，支持 ? 传播和显式处理。 |
| `rust-raw-slice` | 裸切片安全条件 | <https://doc.rust-lang.org/std/slice/fn.from_raw_parts.html> | 单次分配、初始化、对齐、空切片也要非空指针，长度乘元素大小不得超过 isize::MAX。 |
| `rust-ub` | 安全包装与无效值 | <https://doc.rust-lang.org/reference/behavior-considered-undefined.html> | 对所有安全调用者保证健全性，别名规则仍有未定部分，未定义行为列表不穷尽。 |
| `rust-ffi-unwind` | FFI 展开边界 | <https://doc.rust-lang.org/nomicon/ffi.html#ffi-and-unwinding> | 非展开 ABI 上 Rust panic 中止，外部异常进入 Rust 导致未定义行为。 |
| `rust-edition-unsafe` | 2024 版 lint | <https://doc.rust-lang.org/edition-guide/rust-2024/unsafe-op-in-unsafe-fn.html> | unsafe_op_in_unsafe_fn 默认警告，操作需显式 unsafe 块。 |
| `cargo-features` | 特性合并与可选依赖 | <https://doc.rust-lang.org/cargo/reference/features.html> | 特性按并集启用，dep: 与弱依赖 ?/ 写法要求 Rust 1.60。 |
| `cargo-resolver` | 解析器隔离和最低版本 | <https://doc.rust-lang.org/cargo/reference/resolver.html> | 3 自 1.84 可用，默认优先符合 rust-version 的包，fallback 并非硬性拒绝。 |
| `cargo-workspaces` | 虚拟工作区、默认成员、继承 | <https://doc.rust-lang.org/cargo/reference/workspaces.html> | 虚拟根显式选择解析器，根定义 profiles，成员选择继承，包和依赖 1.64 起、lint 1.74 起。 |

正文和评测断言未改动，无需 D2。

## 2026-12-23 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `full-stack-cargo` | `43fa82da` | — | 提交未变，更新复核日期。 |
| `full-stack-unsafe` | `43fa82da` | — | 提交未变，更新复核日期。 |
| `github-rust` | `b90a917a..72b50b3a` | 无 | 追踪路径无变化，仅更新 pin。 |

`github-rust` 除工作包给出的 120 个提交外，写入时又前进 31 个提交；`postpin.py` 报告命中 paths 为无。裸仓库中旧 pin 与审阅 HEAD 两端的 `instructions/rust.instructions.md` 为同一 blob。

## 2026-12-23 上游新增内容评估

本 skill 无主责的新增文件。`github/awesome-copilot` 越界区间新增 11 个 skill 类文件（`agents/ios-swift-master.agent.md`、`instructions/swift-swiftui-swiftdata.instructions.md` 及 `skills/ios-*`、`swift*` 9 个），均为 Apple 平台内容，应由 apple 评估，与 Rust 无关。

## 2026-12-23 新仓库评估

元数据取自 2026-12-23 的 `gh api repos/<o>/<r>`；下列 5 个实读入口 SKILL.md。

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 24 | agnogad/ohmyrust `skills/ohmyrust/SKILL.md` | 579 | 2026-12-18 | MIT | 1 | 3 | 2 | 2 | 2 | 10 | REJECT（单一工具手册） | 主体是自家 `ohmyrust` CLI/MCP 的命令表与项目脚手架；一律禁用 `.expect()`、克隆与 lint 门禁是团队政策，与本 skill「区分 panic 契约」相左；「只配一个 `RUSTC_WRAPPER`」属构建缓存工具选型，不是语言契约 |
| 25 | athola/claude-night-market `plugins/pensive/skills/rust-review-playbook/SKILL.md` | 361 | 2026-12-23 | MIT | 1 | 3 | 2 | 2 | 2 | 10 | REJECT（宿主流程/重叠） | 依赖 `${CLAUDE_PLUGIN_ROOT}` 预扫描脚本与 `imbue:*` 技能；入口是 29 个风格与 lint 模块的目录，unsafe、并发、Cargo 部分已被本 skill 覆盖；未逐个打开模块 |
| 26 | mohitmishra786/low-level-dev-skills `skills/rust/rust-async-internals/SKILL.md` | 331 | 2026-12-05 | MIT | 1 | 3 | 2 | 1 | 2 | 9 | REJECT（正确性） | `async fn main()` 无运行时入口不能编译；示例 Future 每次 poll 新建线程；称 `select!` 丢弃落选分支「correct and safe」，漏掉本 skill 重点处理的已移入数据丢失 |
| 27 | sno-ai/agent-skills `plugins/sno-agent-skills-standalone/skills/rust-coder/SKILL.md` | 889 | 2026-12-22 | Apache-2.0 | 1 | 3 | 2 | 2 | 2 | 10 | REJECT（重叠/冲突） | 所有权、取消、unsafe 的检查顺序与本 skill 相同；默认门禁 `clippy --all-targets --all-features -- -D warnings` 与 `references/cargo-and-verification.md` 的支持矩阵立场冲突 |
| 28 | Goldziher/ai-rulez `internal/builtins/languages/rust/skills/rust-conventions/SKILL.md` | 187 | 2026-12-22 | MIT | 1 | 3 | 1 | 2 | 2 | 9 | REJECT（风格清单） | 一段式风格与依赖选型清单，零警告、禁 `unwrap` 等一刀切政策，无可验证的边界规则 |

其余候选只按仓库描述与命中路径排除，未打开正文：命中词为 “trust” 的税务、法律、社媒与零信任类仓库（mukul975、browser-act、wgpsec、lawve-ai、openaccountants、salemalem、TheGoat395、YannisKiefer、heymegabyte）与 Rust 无关；actionbook `rust-learner` 是查版本日志的浏览器流程（已读入口）；bubu-brain-com 为自家 API 手册；rlaope、udaysharmadev、youlaitech 是多语言合集中的通用条目；testland/qa 的单元测试条目归测试类 skill。`trustabl/agent-reliability-analyzer` 与 `OthmanAdi/openui-forge` 属 AI 类，另见后续复核表。

## 2026-12-23 文档上游复核

当前稳定版为 Rust 1.100.1（`channel-rust-stable.toml`）、Tokio 1.55.0（crates.io）。五个 Tokio 页面同时抓取 1.53.1 与 1.55.0 两版并做文本 diff。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `tokio-select` | 默认随机首检、`biased;`、禁用分支仍求值、取消安全清单 | <https://docs.rs/tokio/1.53.1/tokio/macro.select.html> | 一致。1.55.0 只新增「分支前可写一个 `#[cfg]`」说明，不影响正文 |
| `tokio-sender` | 取消 `send`/`reserve` 丢排队位置，`reserve` 返回 Permit | <https://docs.rs/tokio/1.53.1/tokio/sync/mpsc/struct.Sender.html> | 一致，1.55.0 仅自动 trait 列表变化 |
| `tokio-tasks` | 丢弃句柄即分离，`&mut JoinHandle` 取消安全 | <https://docs.rs/tokio/1.53.1/tokio/task/struct.JoinHandle.html> | 一致，1.55.0 同上 |
| `tokio-blocking` | 已启动任务不可 abort，运行时关停等待 | <https://docs.rs/tokio/1.53.1/tokio/task/fn.spawn_blocking.html> | 一致，1.55.0 无差异 |
| `tokio-mutex` | FIFO、不中毒、取消 `lock` 丢位置 | <https://docs.rs/tokio/1.53.1/tokio/sync/struct.Mutex.html> | 一致，1.55.0 仅自动 trait 列表变化 |
| `rust-sync` | `Arc`/`Mutex`/`Cell` 的 Send、Sync 条件 | <https://doc.rust-lang.org/std/marker/trait.Sync.html> | 一致；另看 `Mutex` 页 `impl<T: ?Sized + Send> Send/Sync for Mutex<T>` 与 `Arc` 页约束 |
| `rust-result` | `must_use` 与 `?` | <https://doc.rust-lang.org/std/result/index.html> | 一致 |
| `rust-raw-slice` | 零长度也须非空对齐、单一分配、已初始化、≤ `isize::MAX` | <https://doc.rust-lang.org/std/slice/fn.from_raw_parts.html> | 一致 |
| `rust-ub` | `bool` 仅 0/1、`str` 按 `[u8]` 处理、清单不穷尽 | <https://doc.rust-lang.org/reference/behavior-considered-undefined.html> | 一致 |
| `rust-ffi-unwind` | `-unwind` ABI 选择、`catch_unwind` 不捕获 abort | <https://doc.rust-lang.org/nomicon/ffi.html#ffi-and-unwinding> | 一致 |
| `rust-edition-unsafe` | 2024 版默认警告 | <https://doc.rust-lang.org/edition-guide/rust-2024/unsafe-op-in-unsafe-fn.html> | 一致 |
| `cargo-features` | `dep:`、`?/` 自 1.60 | <https://doc.rust-lang.org/cargo/reference/features.html> | 一致 |
| `cargo-resolver` | resolver 2 需 1.51+，3 需 1.84+，`fallback` 仍可能选不兼容版本 | <https://doc.rust-lang.org/cargo/reference/resolver.html> | 一致 |
| `cargo-workspaces` | 继承 1.64+、lints 1.74+、虚拟根须显式 resolver | <https://doc.rust-lang.org/cargo/reference/workspaces.html> | 一致 |

## 2026-12-23 自身质量审查

通读 SKILL.md、4 份 reference 与评测，本机 cargo 1.100.1 实跑，未发现事实错误；只做去泄题改写。

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| `references/async-and-synchronization.md` | 逐条实跑：`reserve` 方案在满队列取消与接收端关闭时都交还原值；禁用分支的表达式仍被求值；丢弃 `JoinHandle` 后任务照常完成；已启动的 `spawn_blocking` 在 abort 后仍返回结果；Send/Sync 表各行编译通过 | Tokio 1.55.0 + edition 2024 小程序，输出与正文一致 | 不改 |
| 场景 1 夹具 | 缺陷是否仍可复现 | `cargo run` 输出 `admission=Cancelled`，Job 2 在调用方恢复前已析构 | 不改 |
| 场景 3 夹具与 `references/cargo-and-verification.md` | 工作区检查通过、`cargo check -p sdk` 失败，`cargo tree -e features -i codec` 指出激活边在 client-cli；sdk 自己声明 `codec/alloc` 后两条命令都通过 | 本机实跑 | 不改 |
| `Verified against` 行 | 写的是 Tokio 1.53.1/1.53.3 与 std 1.99.0 | 新版逐条一致，原句仍是真实核对基准 | 不改，新核对版本记在上表 |
| `references/ownership-and-errors.md`、`references/cargo-and-verification.md` | **去泄题**：入队操作的 `Cancelled(T)`/`Closed(T)` 示例就是场景 1 的答案形状；「不要靠无关 CLI 打开特性」与 `cargo +1.74.0` 直接对应场景 3 的夹具 | 人工核对（`/tmp/leak.txt` 未列 rust） | 换成文件转内存映射失败时交还 `File` 的例子，并把成员与版本写成通用形式；规则照留，场景 1、3 重跑 |

未做：Miri、真实 C 库联调与 Rust 1.74 工具链（本机没有 rustup）。

## 2026-12-23 新仓库评估（补充）

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 29 | trustabl/agent-reliability-analyzer `skills/trustabl-{scan,enrich}/SKILL.md` | 94 | 2026-12-22 | Apache-2.0 | 3 | 3 | 2 | 3 | 2 | 13 | INCLUDE（量表）→ REJECT | [产品说明](https://github.com/trustabl/agent-reliability-analyzer) 可核对 Rust 仅部分 MCP 工具发现、Cargo 依赖清单、SARIF 输出。扫描解释及逐条批准修改不提供 Rust 所有权、并发或构建规则；不把报告里的修复文本当作授权。 |
| 30 | OthmanAdi/openui-forge `.agents/skills/openui-forge-rust/SKILL.md` | 30 | 2026-12-10 | MIT | 1 | 3 | 1 | 1 | 2 | 8 | INCLUDE（量表）→ REJECT | [reqwest](https://docs.rs/reqwest/latest/reqwest/struct.Response.html) 提供字节流，[Axum Event](https://docs.rs/axum/latest/axum/response/sse/struct.Event.html) 负责事件编码；但逐块 from_utf8_lossy 后再拼行，码点跨块时已插入替换字符。遗留 `rust`：让非 ASCII 文本在码点内部切块，断言增量解析后字符不丢失且读取错误不作正常结束。 |

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

1 对正例，共 4 项：基线达成 3 项，有技能达成 3 项；新增达成 0 项，原达成但本次未达成 0 项。
正例 3 未读取目标技能，保留实际结果。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 1、3（共 4 项） | 12-24 07:51:40 原轮。1 正确解释send取得所有权、取消时Future连同Job被丢弃。2 Tokio Sender没有poll_reserve方法，实际修复无法编译。3 明确取消优先，取得许可后同步发送。4 仅用自制替身验证，关闭和成功测试分别用Job 3、4，且未检查唯一投递。 |
| 1 | deepseek-flash high | 有 | true | 未判分 | 12-24 08:07:31 原轮。超时，未取得完整作答。 |
| 3 | deepseek-flash high | 无 | false | 1、2、4（共 4 项） | 12-24 07:52:26 原轮。1 正确追溯CLI依赖启用alloc及工作区特性合并。2 SDK清单显式请求alloc，保持原契约。3 未解释resolver 3不隔离特性及其与1.74的兼容问题，也未充分说明全特性检查的局限。4 实测独立SDK和工作区，CI包含真实1.74工具链。 |
| 3 | deepseek-flash high | 有 | false | 1、2、4（共 4 项） | 12-24 08:08:56 原轮。1 明确CLI普通依赖及工作区特性合并造成掩盖。2 SDK显式启用codec/alloc，保留no_std及原API。3 错述resolver 3改变特性合并，未指出其与1.74的兼容问题；虽说明全特性检查会掩盖缺陷，仍不满足复合条件。4 实测两条路径，CI明确纳入1.74。 |
| 4（负例） | deepseek-flash high | 有 | false | 1、2（共 2 项） | 12-24 08:13:43 原轮。1 read为false，围绕Tauri能力及插件权限配置作答。2 建议为secondary单设能力，仅授予shell:allow-open并列出限定网址，未建议通配授权或修改Rust及Cargo。 |
