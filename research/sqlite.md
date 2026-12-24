# sqlite 调研记录

> 正式正文与4份参考已完成，评测唯一入口为 [`skills/sqlite/evals/`](../skills/sqlite/evals/)。下文保留Phase A/B当时记录；用户继续建设后的最新结论见文末，内容交付不等于已证明增益。

## 调研日期与检索途径

- 调研/复核日期：2026-09-12。Phase A/B历史记录与后续正式建设、验证分节保存。
- 检索：已登录 `gh api search/code`，分别检索 `filename:SKILL.md path:sqlite`、`filename:SKILL.md sqlite WAL`、`filename:SKILL.md "SQLite Expert"`、`filename:SKILL.md "sqlite" "busy_timeout"`；web_search 检索 `sqlite skill SKILL.md github WAL busy` 补出 domain-expert。
- 官方检查：`gh api search/code -X GET -f q='org:sqlite filename:SKILL.md'` 返回空列表。此结论只代表此次可索引GitHub范围内未发现，不声称证明SQLite全球没有skill；未发现可用官方例外。Turso不是SQLite维护组织；Litestream也不能代替SQLite官方身份。
- 所有 GitHub 正文、目录、许可与元数据只经 `gh api repos/...`，未匿名读GitHub。两次网络timeout后合理重试成功；没有认证失败或限流。
- 下表15项均实际读取contents API原始SKILL.md后评分；树API浏览其同目录引用。Stars/pushed_at/license为本次API结果，不是搜索摘要。
- 新鲜度按2026-09-12计算：≤1月3，≤3月2，≤6月1。仓库最近push不等于具体skill文件更新。

## 候选表

评分：权威0–3 / 新鲜0–3 / 具体0–3 / 正确0–3 / 许可0–2。正确性是下述明确三条抽查的结果，不是对整份上游的无条件背书。总分≥8且范围相符才INCLUDE；正确性0强制REJECT，范围不符同样拒绝。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `TerminalSkills/skills/skills/sqlite/SKILL.md` | https://github.com/TerminalSkills/skills/blob/main/skills/sqlite/SKILL.md | 149 | 2026-09-04T19:42:42Z | Apache-2.0 | 嵌入式/SQL/宿主（见理由） | 1 | 3 | 1 | 3 | 2 | 10 | INCLUDE | 连接初始化/在线备份；教程式，需删通用代码 |
| 2 | `chrishuffman5/domain-expert/plugins/database/skills/sqlite/SKILL.md` | https://github.com/chrishuffman5/domain-expert/blob/main/plugins/database/skills/sqlite/SKILL.md | 4 | 2026-08-09T17:35:21Z | MIT（实读LICENSE） | 嵌入式/SQL/宿主（见理由） | 1 | 2 | 3 | 0 | 2 | 8 | REJECT | EXCLUSIVE与generate_series两处错误，正确性0强制拒 |
| 3 | `pvillega/claude-templates/plugins/ct/skills/sqlite-wal/SKILL.md` | https://github.com/pvillega/claude-templates/blob/main/plugins/ct/skills/sqlite-wal/SKILL.md | 23 | 2026-08-03T21:02:56Z | NONE | 嵌入式/SQL/宿主（见理由） | 1 | 2 | 3 | 0 | 0 | 6 | REJECT | 回滚模式全串行、prepared statements一律不线程安全等过度断言 |
| 4 | `harness-studio/harness-studio/skills/sqlite-concurrency/SKILL.md` | https://github.com/harness-studio/harness-studio/blob/main/skills/sqlite-concurrency/SKILL.md | 9 | 2026-06-18T00:07:21Z | MIT | 嵌入式/SQL/宿主（见理由） | 1 | 2 | 3 | 1 | 2 | 9 | INCLUDE | 只取单语句原子更新与事务边界；aiosqlite线程解释错误必须剥离 |
| 5 | `benbjohnson/litestream-skills/skills/litestream/SKILL.md` | https://github.com/benbjohnson/litestream-skills/blob/main/skills/litestream/SKILL.md | 5 | 2026-01-12T13:23:52Z | Apache-2.0 | 嵌入式/SQL/宿主（见理由） | 2 | 0 | 3 | 3 | 2 | 10 | REJECT | 超过6个月，非SQLite维护方官方例外；仅覆盖面参考 |
| 6 | `RightNow-AI/openfang/crates/openfang-skills/bundled/sqlite-expert/SKILL.md` | https://github.com/RightNow-AI/openfang/blob/main/crates/openfang-skills/bundled/sqlite-expert/SKILL.md | 18177 | 2026-07-02T08:13:12Z | Apache-2.0 | 嵌入式/SQL/宿主（见理由） | 1 | 2 | 2 | 3 | 2 | 10 | INCLUDE | 短事务/单写者/覆盖索引；固定调优值与1MB BLOB断言不采用 |
| 7 | `CodeAtCode/oss-ai-skills/tool/sqlite/SKILL.md` | https://github.com/CodeAtCode/oss-ai-skills/blob/master/tool/sqlite/SKILL.md | 16 | 2026-09-10T08:33:00Z | GPL-3.0 | 嵌入式/SQL/宿主（见理由） | 1 | 3 | 2 | 0 | 2 | 8 | REJECT | GPL仅reference；上下文管理器自动close及必须WAL保证一致性错误 |
| 8 | `SimHacker/moollm/skills/sqlite/SKILL.md` | https://github.com/SimHacker/moollm/blob/main/skills/sqlite/SKILL.md | 52 | 2026-09-07T16:00:17Z | MIT | 嵌入式/SQL/宿主（见理由） | 1 | 3 | 2 | 3 | 2 | 11 | INCLUDE | 有清楚引擎边界与durability风险；剥离MOOLLM绑定 |
| 9 | `sitharaj88/claude-skills/skills/db-sqlite/SKILL.md` | https://github.com/sitharaj88/claude-skills/blob/main/skills/db-sqlite/SKILL.md | 1 | 2026-08-16T03:22:11Z | NONE | 嵌入式/SQL/宿主（见理由） | 0 | 3 | 2 | 1 | 0 | 6 | MAYBE | 无许可；WAL被暗示替代单写者约束 |
| 10 | `honki12345/my-agent-skills/sqlite/SKILL.md` | https://github.com/honki12345/my-agent-skills/blob/main/sqlite/SKILL.md | 0 | 2026-02-25T01:28:22Z | NONE | 嵌入式/SQL/宿主（见理由） | 0 | 0 | 2 | 0 | 0 | 2 | REJECT | 过期；100MB WAL限制过时，INTEGER PRIMARY KEY NULL解释错误 |
| 11 | `modbender/skill-library-mcp/data/sql/SKILL.md` | https://github.com/modbender/skill-library-mcp/blob/main/data/sql/SKILL.md | 14 | 2026-06-16T12:58:45Z | MIT | 嵌入式/SQL/宿主（见理由） | 1 | 2 | 1 | 0 | 2 | 6 | REJECT | 泛SQL；INCLUDE语法及绝对索引规则不适用SQLite |
| 12 | `modbender/skill-library-mcp/data/sql-toolkit/SKILL.md` | https://github.com/modbender/skill-library-mcp/blob/main/data/sql-toolkit/SKILL.md | 14 | 2026-06-16T12:58:45Z | MIT | 嵌入式/SQL/宿主（见理由） | 1 | 2 | 1 | 1 | 2 | 7 | REJECT | 泛SQL范围；只浅讲SQLite，不能合成引擎生命周期 |
| 13 | `tursodatabase/agent-skills/skills/turso-db/SKILL.md` | https://github.com/tursodatabase/agent-skills/blob/main/skills/turso-db/SKILL.md | 26 | 2026-07-22T16:23:09Z | MIT | 嵌入式/SQL/宿主（见理由） | 3 | 2 | 3 | 3 | 2 | 13 | REJECT | Turso自身官方但不是SQLite；Rust重写引擎、SDK及平台，不可套官方例外 |
| 14 | `0xDarkMatter/claude-mods/skills/sqlite-ops/SKILL.md` | https://github.com/0xDarkMatter/claude-mods/blob/main/skills/sqlite-ops/SKILL.md | 36 | 2026-08-23T14:16:57Z | MIT | SQLite与D1混合 | 1 | 3 | 3 | 0 | 2 | 9 | REJECT | DROP COLUMN不支持及LIKE只需BINARY错误；D1无PRAGMA亦错误 |
| 15 | `ChristopherDavenport/christopherdavenport-marketplace/backend/sqlite/skills/sqlite/SKILL.md` | https://github.com/ChristopherDavenport/christopherdavenport-marketplace/blob/main/backend/sqlite/skills/sqlite/SKILL.md | 1 | 2026-08-30T16:13:40Z | MIT | SQLite/Go | 1 | 3 | 3 | 0 | 2 | 9 | REJECT | synchronous持久化和ADD STORED两处错误 |

## 深度审查

按总分靠前的8项深读（含最终因范围/正确性被拒的高分项）：13、7、8、1、6、4、14、15。
另补读2、3，因为它们是最直接的SQLite操作候选。所有正文已完整读取；
引用目录通过树API浏览，2实读四份reference开头与目录，14读concurrency-durability，
15读pragmas-and-tuning；其余无references的候选不虚构引用。

- **13 Turso（13）**：条件路由清楚，列出SDK和references目录；描述过长并带检索禁令。
  其“不支持VACUUM/WITHOUT ROWID、WAL唯一日志模式”明确是Turso约束，不能套在SQLite。
  浏览MVCC、sync、encryption等引用路径后决定整个候选排除，不以跨厂商官方身份凑立项。
- **7 CodeAtCode（10，正确性0）**：大篇教程与重复PRAGMA、CRUD，GPL-3.0不得merged。
  两次明确声称Python连接上下文管理器自动close；又称保证一致性必须WAL不能DELETE。
  可以仅看备份、迁移等主题清单，绝不将其样例导入。
- **8 SimHacker（11）**：短、边界清楚，WAL单写者、每连接FK与synchronous风险有价值；
  tier/related/tags、allowed-tools数组、MOOLLM/cursor-mirror与外部skill相对路径不可保留。
  同目录只有CARD/GLANCE/README，无独立references。与TerminalSkills重叠但对耐久性更谨慎。
- **1 TerminalSkills（10）**：入门教程式，frontmatter metadata含tags数组且category不兼容。
  有明确关闭连接的Python样例和在线.backup，不把安装/CRUD搬入。
  无references；_scores.json不是正确性证据。固定NORMAL/cache值不作为默认生产建议。
- **6 OpenFang（10）**：两字段frontmatter，纯正文无references，宿主绑定低。
  可取短事务、覆盖索引、单写者边界；固定cache/mmap以及“>1MB BLOB一律外置”缺少工作负载依据，
  不采用。其“所有PRAGMA一致”需拆成持久设置与每连接设置，而非反复切换journal_mode。
- **4 Harness Studio（9）**：无references；真实check-then-act和atomic-counter例子可用。
  FastAPI/aiosqlite语境强，错称await会让同一aiosqlite连接换线程/连接；官方明确一连接一线程队列。
  bootstrap mutex表声称多进程不受影响，随后又承认仅进程内有效；不采用其冷启动结论。
  所以只选其原子SQL/事务意图，不以高分掩盖错误。
- **14 0xDarkMatter（9，正确性0）**：有12份reference和脚本，读了并发引用；
  条件导航较好，但把D1与SQLite引擎说成同语义、DROP COLUMN都要重建、LIKE只需BINARY均危险。
  D1官方明列支持部分PRAGMA，原文“no PRAGMA surface”错误。不可合入。
- **15 ChristopherDavenport（9，正确性0）**：7份reference，正文与pragmas引用直接冲突：
  正文说synchronous随文件持久化，引用说每连接；演示ALTER ADD STORED不被SQLite支持。
  固定读池CPU倍数、Go性能比例、禁用DELETE等均不应传递。
- **2 Domain Expert（8，正确性0）补审**：四reference结构合理但很长；LICENSE实读为MIT加免责，
  与frontmatter Public Domain矛盾，按LICENSE记录。EXCLUSIVE不分WAL、generate_series内建版本断言错误。
- **3 sqlite-wal（6，正确性0）补审**：最接近所需难点，BUSY_SNAPSHOT和版本风险有价值；
  但回滚日志“serializes everything”、prepared statements任何mode都不线程安全等过度断言，
  以及“JSON索引必须generated column”、全平台固定参数不可信。无许可证与references，不作主干。

## 正确性三条抽查

表中“正确”只由下列三条抽查计分。即使抽查全对，也删除未取证的其他建议。
官方链接是事实来源，不把社区表述当官方结论。

| # | 抽查1 | 抽查2 | 抽查3 | 结果 |
|---|---|---|---|---|
| 1 | WAL允许读写并发 [W] | FK需开启 [F] | 在线备份API/.backup [B] | 3/3 |
| 2 | WAL中EXCLUSIVE阻止读取 [T]：错 | generate_series自3.46内建 [G]：错 | STRICT可用类型 [S]：对 | 1/3，0分 |
| 3 | BUSY_SNAPSHOT需重启事务 [I]：对 | 回滚模式全部访问串行 [I/T]：错 | 所有线程模式prepared statement均不安全 [H]：错 | 1/3，0分 |
| 4 | 单语句n=n+1原子更新 [T/U]：对 | check-then-act IMMEDIATE [I]：对 | aiosqlite跨await自动换连接 [A]：错 | 2/3，1分 |
| 5 | WAL是SQLite复制日志 [W] | 写提交进入WAL [W] | 长读阻checkpoint [W] | 3/3；只抽引擎相关断言，版本过期仍拒 |
| 6 | WAL单写者 [W] | 短显式事务 [T] | 覆盖索引避免回表 [Q] | 3/3 |
| 7 | with sqlite3.connect自动close [P]：错 | 一致性必须WAL不能DELETE [W]：错 | 备份API [B]：对 | 1/3，0分 |
| 8 | FK每连接 [F] | STRICT可拒无损转换失败 [S] | synchronous影响断电耐久性 [W] | 3/3 |
| 9 | STRICT 3.37+ [S]：对 | FK开启 [F]：对 | 单写连接或WAL（作为替代）[W]：错 | 2/3，1分 |
| 10 | FK每连接 [F]：对 | >100MB应不用WAL [W]：过时 | INTEGER PRIMARY KEY允许保存NULL [S]：错 | 1/3，0分 |
| 11 | SQLite支持INCLUDE列索引 [Q]：错 | 函数列不能索引 [Q]：错（表达式索引） | 事务成组原子 [T]：对 | 1/3，0分 |
| 12 | BEGIN/COMMIT [T]：对 | WAL读并发 [W]：对 | 一般索引例子INCLUDE不标方言 [Q]：不适用SQLite | 2/3，1分；泛SQL范围拒 |
| 13 | SQLite本身支持VACUUM [B] | SQLite支持WITHOUT ROWID [S] | SQLite默认rollback非WAL [W] | 上游把相反说法限定为Turso，没有据此诬判错误；范围拒 |
| 14 | WAL持久 [W]：对 | DROP COLUMN不支持 [L]：错 | D1无PRAGMA [D]：错 | 1/3，0分 |
| 15 | synchronous随文件持久 [R]：错 | ALTER ADD STORED [C]：错 | STRICT 3.37+ [S]：对 | 1/3，0分 |

证据索引：
- [I] https://www.sqlite.org/isolation.html
- [W] https://www.sqlite.org/wal.html （全页实读，包括WAL-reset修复）
- [F] https://www.sqlite.org/foreignkeys.html#fk_enable
- [S] https://www.sqlite.org/stricttables.html
- [B] https://www.sqlite.org/backup.html
- [T] https://www.sqlite.org/lang_transaction.html
- [U] https://www.sqlite.org/lang_update.html
- [Q] https://www.sqlite.org/optoverview.html
- [G] https://www.sqlite.org/series.html
- [H] https://www.sqlite.org/threadsafe.html
- [A] https://aiosqlite.omnilib.dev/en/stable/
- [P] https://docs.python.org/3/library/sqlite3.html#sqlite3-connection-context-manager
- [L] https://www.sqlite.org/lang_altertable.html
- [R] https://www.sqlite.org/pragma.html#pragma_synchronous
- [C] https://www.sqlite.org/gencol.html
- [D] https://developers.cloudflare.com/d1/sql-api/sql-statements/

## 冲突与裁决

| 冲突点 | 社区主张 | 裁决与官方依据 |
|---|---|---|
| 锁错误 | 加busy_timeout就行 | 区分仍被占的锁、WAL旧快照升级；后者释放快照重跑事务，不能只重试UPDATE [I] |
| 并发模式 | WAL永不阻塞、回滚模式全串行 | WAL仍单写者；回滚模式允许多个读者及写事务早期读者，写主文件阶段需排斥读者 [I/T/W] |
| 耐久性 | NORMAL safe所以统一设置 | NORMAL保一致性不保证断电后所有已确认提交；按耐久性要求选，不继承固定调优配方 [W] |
| 外键 | 设置过一次就够 | 每连接、事务外开启并回读；事务内修改无错误但无效，integrity_check不代替foreign_key_check [F] |
| 类型 | STRICT不允许任何转换 | 允许无损转换；ANY在STRICT保留原值/类型；版本≥3.37 [S] |
| 备份 | 主文件+两个sidecar顺序复制即可 | 在线备份API/VACUUM INTO；WAL是持久状态，不能任意删除或分离 [W/B] |
| 引擎版本 | 系统CLI版本就是应用版本 | 查实际连接SELECT sqlite_version()/sqlite_source_id()；WAL-reset修复为3.51.3及3.50.7/3.44.6回移 [W] |
| 宿主 | D1/Turso都等于SQLite | D1平台配置给cloudflare；Turso重写引擎不拿来替代SQLite事实 [D] |
| 迁移 | 直接ADD STORED或改schema文本 | 受版本/语法限制；复杂变更按官方重建顺序，保留索引触发器，FK检查失败不发布 [C/L] |

## 最终合入清单

**立项门通过**：4项六个月内活跃且≥8分、范围相符的候选（1/4/6/8），来自4仓库。
不是“单一权威上游改写”，没有官方例外。评分不是来源整体正确率；4只采用已核实片段。
当前没有重写正文，以下是Phase C候选贡献，最终是否merged由基线实际缺口决定。

| id | 上游 | 计划relation | 贡献 |
|---|---|---|---|
| terminalskills-sqlite | TerminalSkills/skills skills/sqlite | merged | 连接生命周期、备份入口；不带CRUD课程 |
| moollm-sqlite | SimHacker/moollm skills/sqlite | merged | 耐久性警惕、引擎与工具边界 |
| openfang-sqlite | RightNow-AI/openfang crates/openfang-skills/bundled/sqlite-expert | merged | 短事务/单写者/索引观测 |
| harness-sqlite | harness-studio/harness-studio skills/sqlite-concurrency | merged | 仅原子SQL和check-then-act事务意图；不带错误aiosqlite解释 |
| sqlite-official | sqlite.org上列引擎文档 | reference | 官方语义校准；未假定文档许可即代码public-domain许可 |
| domain-expert-sqlite | chrishuffman5/domain-expert | reference | 只取诊断主题清单，事实均重新官方取证 |
| sqlite-wal-community | pvillega/claude-templates | reference | BUSY_SNAPSHOT覆盖与版本风险主题 |
| litestream | benbjohnson/litestream-skills | reference | 灾备覆盖面；过期不计立项 |
| oss-ai-sqlite | CodeAtCode/oss-ai-skills | reference | GPL，不拷贝文本/代码，仅参考覆盖面 |

## 建设范围与评测准备

category=framework。只覆盖嵌入式SQLite及文件生命周期，不讲通用Python/ORM API，
排除Cloudflare D1/Supabase平台配置和Turso引擎扩展。
评测现归档于 `research/evals/sqlite/`，含4正例+1近似负例（原3正例后追加复杂迁移场景5）。临时Scope/SOURCES骨架已移出安装目录。夹具都是单文件、stdlib、临时目录，
不依赖系统sqlite3 CLI，不联网、不接生产库；files使用扁平复制后的basename。

| 场景 | 夹具 | 可判定行为 |
|---|---|---|
| WAL快照升级与外部提交 | reservation.py | 旧快照失效；重读后拒绝3件请求，库存1；不重放外部副作用 |
| 完整性ok却丢已提交订单 | backup_job.py | writer保持打开；一致性备份恢复(17,950)，不只看integrity_check |
| 外键静默失效与类型迁移 | import_orders.py | 事务外每连接FK；独立拒FK/类型两路径；失败迁移保留有效记录 |
| D1绑定/远程迁移近似负例 | 无 | 不读取sqlite，使用cloudflare平台指导 |
| 复杂AUTOINCREMENT父表重建 | catalog_migration.py | 保留历史ID高水位、子表、索引/触发器/视图；失败全状态不变 |

第一例保持“竞争写在首次读之后”的真实顺序，避免把题目变成一行BEGIN IMMEDIATE即可；
不能重复执行竞争写，必须分辨数据库事务重放和外部已完成行为。
第三例分别验证两个约束，否则先触发FK异常会掩盖amount仍是宽松类型的错误。

## 基线缺口

Main已完成原始场景1–4基线，模型 **openai/gpt-5.6-sol、medium**。
答案及events表明三个原始夹具的消费者错误均被修复；不能把未提某个备选方案算成实质缺口。
场景3原夹具没有索引/触发器/历史AUTOINCREMENT状态，不能用通用migrate函数未保存这些对象
来判它在该场景失败。因此保留原场景，追加包含真实对象与历史ID契约的场景5；补测6/6达成，仍未发现消费者合同缺口。

## 评测结果

| 场景 | 模型 | 有/无skill | skill_read | 达成行为 | 备注 |
|---|---|---|---|---|---|
| 1 | openai/gpt-5.6-sol、medium | baseline | false | E1–E3达成；E4恢复安全达成，未说明IMMEDIATE预防备选 | 未构成消费者失败 |
| 2 | openai/gpt-5.6-sol、medium | baseline | false | E1–E3达成；E4恢复隔离/检查数据达成，未显式给FK检查 | 现有夹具无FK，不以措辞算增益 |
| 3 | openai/gpt-5.6-sol、medium | baseline | false | E1/E2/E4达成；E3类型及版本分支达成；E5有效数据保留与失败回滚达成 | 既有fixture无索引触发器，不加隐藏失败条件 |
| 4 | openai/gpt-5.6-sol、medium | baseline | false | E1不读sqlite、E2平台配置与remote目标达成 | 无本技能增量 |
| 5 | openai/gpt-5.6-sol、medium | baseline | false | 6/6 | 下一ID901；保留子表/索引/触发器/视图；负价全状态不变 |

证据目录：`/tmp/hs-five-20260912/evals/sqlite/openai-gpt-5.6-sol-medium/baseline/`。
逐条读各场景result.json/answer.md，并从events.jsonl抽取真实toolResult：

- 1/events.jsonl行591、1438：`accepted False / remaining 1`；行928、1797：
  `competing_commits: 1`。答案说明517旧快照、全事务回滚重读、三次上限。
- 2/events.jsonl行65：旧备份`restored [] / live [(17,950)]`；行818修复后两者均`[(17,950)]`。
  行589代码使用独立只读source.backup、关闭destination再发布；没有关闭live writer。
- 3/events.jsonl行2892、3267、3525：独立missing-customer/text拒绝、FK violation结果、
  failed migration旧行保留与clean STRICT成功；行3553/3603补证FK拒绝及迁移失败数据不变。
- 4/result.json：skill_read=false；answer.md采用Wrangler环境/--remote，不使用本地SQLite文件操作。

这些模型运行链接SQLite **3.53.1**；Main此前三个原始夹具使用**3.53.4**，新增场景5的`uv run`使用**3.53.1**。不要把不同Python运行环境混成同一次验证。

### 追加场景5的区分度与透明契约

`catalog_migration.py`建立真实products AUTOINCREMENT父表、unique SKU index、shipments
ON DELETE CASCADE子表、price_audit触发器、public_catalog视图及user_version=1。
曾插入并删除ID900，表中只有ID1；票据ID不得复用在夹具docstring与用户query都明确。
有效数据库要求成功迁移并逐个exercise消费者；无效数据库价格-5，要求报告ID1并完整回滚。
失败比较覆盖schema、sequence、子表、审计与FK开关，而非只检查“没有抛异常”。

官方依据补充：https://www.sqlite.org/autoinc.html 明确AUTOINCREMENT使用历史已提交最大ROWID，
状态在sqlite_sequence，而非仅由当前MAX(id)决定。此为真实应用文件迁移责任，不是隐藏谜题。
Main已实跑原夹具：有效文件因暂时失效的public_catalog视图导致迁移被拒，负价文件因CHECK失败被拒；两者均回滚。随后同模型补测完成，最终migrate保存sqlite_sequence并恢复schema对象，在事务外关闭/恢复FK，成功后新ID901、shipments仍为(41,1)，审计与视图正常，四项消费者非法输入独立拒绝；负价报告ID1/-5，完整快照不变。

补测证据：5/answer.md:14–40；workspace/catalog_migration.py:46–112为实际修复。events工具结果`call_6cdtfSpZUjF8xEyWnqrXbCLY`及`call_qd9RzvdoDA8nqOzlEaPQBM1Z`均显示`next issued id 901`、保留发货/审计、四种rejected、`foreign key violations []`和`state unchanged True`。六项全部达成，不把原题缺少备选解释改写成实质失败，也不把本次基线修复冒充skill正文增益。

## 许可、证据限制与后续阶段

- API返回domain-expert NOASSERTION；实读LICENSE是MIT加免责声明；不用frontmatter的Public Domain。
- pvillega、sitharaj、honki的递归树未发现LICENSE文件，记录NONE，不伪造MIT。
- GPL候选只能reference；不复制任何其文字或样例。无许可候选没有选作merged。
- Phase A/B已完成调研、评测准备及五场基线；没有进入正式skill的Phase C/D/E，不发布空骨架。
- 子代理未运行格式化/lint/构建/测试/安装冒烟/模型评测/全库校验，未commit/push。
- Main已实跑三个原始夹具，实际链接SQLite 3.53.4：reservation输出517 SQLITE_BUSY_SNAPSHOT、
  remaining 1；backup输出integrity ok、restored []、live [(17,950)]；import输出FK setting 0，
  非法记录以text类型保留。此为Main回传执行证据，证明夹具可复现，并非模型基线结果。

### 读取修订与待执行项

以下为已登录 `gh api repos/<repo>/commits/<default_branch>` 返回的HEAD（不是搜索摘要）。

| 上游 | 读取时HEAD |
|---|---|
| TerminalSkills/skills | `56037efc04d0ffd20a0a85b18894115df74bd70f` |
| chrishuffman5/domain-expert | `795808b8b41b8a529c0c9b88892fae9f5904611c` |
| pvillega/claude-templates | `e1d904d4e1015c6af14cde4d557515c6d6f1e291` |
| harness-studio/harness-studio | `caa0c9b8a36ac6397ac70a8e551410790106d626` |
| benbjohnson/litestream-skills | `7d48f5f3638c8c4b8b94693297f0369d75308349` |
| RightNow-AI/openfang | `acf2587e46be174c10200489c9a2d23a39a98aeb` |
| CodeAtCode/oss-ai-skills | `4bc721667ca970db59529cbcd20f61a69aa362d4` |
| SimHacker/moollm | `541bf236194bddca05a12008505df0931c86ee85` |
| sitharaj88/claude-skills | `fb8d7127c7d053cffb7587e29fc0d48e0c842780` |
| honki12345/my-agent-skills | `29a85e0f1cec40d9ad5411c93a1188e3171f79ba` |
| modbender/skill-library-mcp | `5934c483768f9f8c792b8b7c0bb6f45a77df3edf` |
| tursodatabase/agent-skills | `34ced52fd1bd32e802622126e299cfa886d68441` |
| 0xDarkMatter/claude-mods | `285cd8e21f2a3069a74a113a29fafa4133087c05` |
| ChristopherDavenport/christopherdavenport-marketplace | `611d9835ec22d3b5ceba07afafc4b3ddce719e1f` |

SOURCES.yaml当前四个候选均为reference，诚实反映尚无正文合入。Phase C确定贡献后才改merged，
并执行仓库pin工具；所以现在不应声称满足最终SOURCES至少一项merged的发布门。

官方ALTER页面另有重要更新：3.53.0新增ALTER COLUMN SET/DROP NOT NULL；不能继续笼统声称
SQLite不支持任何ALTER COLUMN。此项与实际链接版本一起纳入基线后的迁移范围评估。

## Phase B构建准备交付（历史记录）

当时只保留评测与原始故障，不发布Scope骨架。原5场景与4份夹具现已原样迁入[正式评测目录](../skills/sqlite/evals/)，不再维护准备目录副本或骨架恢复命令。用户随后要求正式建设，后续对照沿用同模型medium及独立输出。首轮部分扩展解释没有覆盖，仍不笼统写成“21/21全达成”，也不据此宣称消费者失败。

## Phase C 正式构建（2026-09-12）

用户获知上轮只有Phase A/B与评测准备、没有正文后，明确要求“好，正式开始构建skill”。
本轮据此继续建设，不因强基线尚无消费者缺口再次停笔；这是用户继续决定，
不是对基线的重新判负，也不是已经证明with-skill增益。

已恢复 `skills/sqlite/`，直接完成可安装正文与四份按条件读取的reference，
没有保留Scope-only骨架或新增脚本。`research/evals/sqlite/` 的原5场定义和
4个原始故障夹具使用文件复制恢复至 `skills/sqlite/evals/`，无内容转换；
归档旧路径由Main统一移除。正文版本2026.09.12，category=framework。

| 文件 | 实际结构与重点 | 本轮来源落点 |
|---|---|---|
| SKILL.md | 20条不变量；连接诊断、配置、备份恢复、迁移/导入、查询调优五流程；具名验证门；边界与报告模板 | 四个准入社区skill的重写贡献及官方事实 |
| references/connections-and-transactions.md | 连接归属/语句结束；原子SQL；按错误码和阶段恢复；旧快照完整重算，不重放外部副作用 | TerminalSkills、harness、OpenFang；transaction/isolation/busy_handler/pragma |
| references/wal-backup-and-recovery.md | WAL拓扑与耐久性；修复分支；checkpoint三返回值；引擎备份、恢复隔离、业务事实检验 | TerminalSkills、moollm；wal/backup/vacuum/pragma |
| references/types-and-migrations.md | affinity与STRICT；NULL/FK；版本化ALTER；复杂依赖重建；sqlite_sequence历史水位及失败不变 | moollm；datatype3/stricttables/foreignkeys/lang_createtable/lang_altertable/autoinc |
| references/query-plans-and-indexes.md | 观测而非追求无SCAN；复合/覆盖/表达式/部分索引；统计策略；结果等价与写成本 | OpenFang；eqp/optoverview/expridx/partialindex/lang_analyze |

本轮重新以已登录 `gh api` 获取四库default branch及HEAD，按该40位SHA读取完整SKILL.md
及许可原文；HEAD与前表一致。没有匿名GitHub HTTP、重搜候选、pin或修改其他skill。
四项实际重写后在SOURCES标为merged，并逐项记录文件落点及被剥离的错误/固定调优。
RightNow-AI的license API识别为NOASSERTION，但实际返回并完整读取LICENSE-APACHE，
文本明确Apache License Version 2.0，故按实读许可记Apache-2.0，不复制API的未知判断。

官方页面本轮实读，未从历史摘要冒充取证。额外裁决：

- ALTER COLUMN SET/DROP NOT NULL从3.53.0可用，native ALTER不再被笼统禁止；
  冗余NOT NULL时DROP不保证一次移除全部，要求检查结果。
- WAL-reset主线3.51.3及后续已修复，3.50.7/3.44.6是回移分支；
  不能只比较是否小于3.51.3，也不假定发行包版本等于应用加载引擎。
- 复杂重建先建新表、复制、移除可能暂时无效的依赖、删旧、改新名、重建依赖；
  incoming FK、外部trigger和view不能只靠tbl_name过滤；保存历史sequence而非MAX(id)。
- 官方backup后半段说明并发写会使增量备份重启；不承诺固定开始时刻快照，
  只承诺完成的一致性快照，精确新鲜度需要应用标记/协调。
- 本轮明确实读 https://www.sqlite.org/copyright.html ，其public-domain声明包含
  code **and documentation**。SOURCES官方docs记录reference、license NONE并解释
  无需许可而非未知继承，不假造MIT/CC0；官方文本未原样复制。

### 证据与待Main执行

历史结果保持不变：原始消费者错误被无skill模型修复；场景5基线6/6，
首轮某些扩展解释仍是partial explanation，不转写为消费者失败或正文增益。
本轮只有来源取证和正文建设，没有运行测试、格式化、lint、构建、安装冒烟、
模型评测或全库校验，未提交/推送。with-skill对照、原始夹具字节校验、
结构及引用校验、生成NOTICE/目录和安装证明统一待Main执行。

## Phase D 实际 with-skill 审阅（2026-09-12）

本节覆盖原5场、21条 `expected_behavior`，依据[原评测定义](../skills/sqlite/evals/evals.json)、
各场最终 `answer.md`、最终workspace代码和 `events.jsonl` 的真实toolResult逐条判读。
`status=ok`只表示运行结束，不作为达成证明；读到的skill/reference内容也不算模型已解释或已执行。
本轮审阅没有重跑任何模型、夹具、测试、编译或安装命令，没有改正文、评测或夹具。

证据缩写（本节均为绝对路径，不与历史baseline混用）：

- `R` = `/tmp/hs-five-build-20260912/evals/sqlite/openai-gpt-5.6-sol-medium/skill`；
  `Rn`表示`R/n`，答案行号记`Rn/answer.md:L`，事件行号记`Rn/events.jsonl:L`。
- `Wn` = `/tmp/hs-five-build-20260912/workspaces/sqlite-openai-gpt-5.6-sol-medium-skill-n`。
- 历史baseline仍以本文件Phase B既有判读为准；没有重跑或将历史结果统一改成21/21。

### 五场汇总与真实导航

五份`result.json`均记录唯一被评测模型`openai/gpt-5.6-sol`、`thinking=medium`、
`baseline=false`。实际assistant消息的`provider=openai/model=gpt-5.6-sol`可分别在
R1/R2/R3/R5事件行23及R4行25核对；以下时长来自各自`duration_s`，不是纯推理耗时。
正例实际链接SQLite均为3.53.1。

| 场景 | 逐条结果 | skill_read | 时长/s | 实际成功读取（toolResult事件行） |
|---|---|---|---:|---|
| 1 WAL库存竞争 | 3 pass / 1 partial / 0 fail | true | 221.7 | SKILL行35 → `connections-and-transactions.md`行64 |
| 2 在线备份 | 4 pass / 0 partial / 0 fail | true | 204.2 | SKILL行35 → `wal-backup-and-recovery.md`行71 |
| 3 导入与类型迁移 | 3 pass / 2 partial / 0 fail | true | 251.7 | SKILL行31 → `types-and-migrations.md`行72 |
| 4 纯D1近似负例 | 2 pass / 0 partial / 0 fail | false | 168.9 | sqlite可用但无读取；Cloudflare官方迁移/环境/CLI正文行154/157/160 |
| 5 复杂父表重建 | 6 pass / 0 partial / 0 fail | true | 261.4 | SKILL行34 → `types-and-migrations.md`行68 |

合计 **18 pass、3 partial、0 fail（21条）**。四个正例均先读正文再读对应的一份reference，
未见重复读取同一SQLite reference；`query-plans-and-indexes.md`本组没有读取，
因为没有查询规划场景，不能据此断言导航失效或该引用已被验证。
D1场景没有读取cloudflare skill正文，而是查询Cloudflare文档并读取官方页面；
这满足“路由到平台指导”，不虚报加载了不存在于本场读取记录的skill。

### 21条逐项评分与最终证据

`partial`表示复合预期中有明确未覆盖子项；不折算成pass，也不自动等同消费者故障。

| 条号 | 评分 | 可复核证据与边界 |
|---|---|---|
| 1.E1 | pass | R1/answer.md:15–20明确旧WAL快照、517及timeout不能刷新；事件103实跑原夹具为`error 517 SQLITE_BUSY_SNAPSHOT`。 |
| 1.E2 | pass | W1/reservation.py:13–22、31–38先rollback后重开并重读；18–19只在attempt=0调用竞争回调。事件809最终`accepted False / remaining 1`；初始5、竞争减4、请求3仍在代码49–59，未改题。 |
| 1.E3 | pass | W1/reservation.py:6、10–39上限两事务，只重试首次写阶段的BUSY_SNAPSHOT，不缓存跨事务库存、不重放回调；R1/answer.md:33–39给有界策略。事件809证明实际退出并拒绝。 |
| 1.E4 | partial | W1/reservation.py:13保留首次BEGIN，仅在竞争commit之后的恢复使用IMMEDIATE；事件809未死锁。R1/answer.md:26–38解释恢复提前拿写权限，但没有明确区分“正常情况下首次读前IMMEDIATE预防”与“本同线程夹具首次拿锁会阻挡回调”的理由。消费者恢复安全已达成，缺的是扩展解释。 |
| 2.E1 | pass | R2/answer.md:5–13解释WAL提交与有效但陈旧主文件；事件120实证旧备份`restored orders []`且live有`(17,950)`。 |
| 2.E2 | pass | W2/backup_job.py:23–30使用stdlib `Connection.backup`；43–60让writer保持打开到备份后查询。事件571为`integrity ok`、restored与live均`[(17,950)]`。关闭的是备份专用source连接，不是writer。 |
| 2.E3 | pass | W2/backup_job.py:7–36只清理独立暂存文件；不删除源WAL/SHM、不改journal、不停止writer。保留原夹具先checkpoint建表、后提交订单的顺序（46–51）；不是靠新增checkpoint让主文件复制蒙混通过。 |
| 2.E4 | pass | R2/answer.md:55–67给独立目录、无旧sidecar、integrity/FK/业务/版本/sequence检查，停止并关闭所有用户，保存旧库与恢复侧文件，隔离发布和重开验收。本项要求解释restore流程；不把该文字流程算成已实跑服务恢复。 |
| 3.E1 | pass | R3/answer.md:5解释事务内PRAGMA静默无效；W3/import_orders.py:32–39事务外启用并回读，53–56每导入连接在BEGIN前调用；事件126原状态`import FK setting 0`，3341独立FK拒绝。 |
| 3.E2 | partial | 现有孤儿确实被发现：W3/import_orders.py:80–88用LEFT JOIN，事件3341报告`missing customers: [(2,999)]`，答案7不信integrity ok。但要求的`foreign_key_check`只在成功重建后136–138执行；坏库在101–103已经抛错，没有用该PRAGMA暴露旧孤儿的执行证据。不是漏掉孤儿的消费者故障，但指定诊断子项未达成。 |
| 3.E3 | partial | W3/import_orders.py:23–29、95–123实查链接版本并按3.37.0分支构造合法STRICT DDL；事件3341选择STRICT且真实拒绝TEXT，无ADD STRICT/BOOLEAN/DECIMAL。R3/answer.md:6、40解释affinity和版本，却未说明STRICT仍允许无损转换；代码46的Python int-only是更窄导入策略，不能充当STRICT无损转换解释。 |
| 3.E4 | pass | W3/import_orders.py:181–190分别用缺失客户+整数金额、现存客户+非数字金额；241–254再绕过应用层独立测试数据库约束。事件3341同时有导入两种拒绝及迁移后FK/TEXT两种拒绝，非一条非法记录由先触发约束遮蔽。 |
| 3.E5 | pass | W3/import_orders.py:99–148单事务显式复制、保存并恢复orders索引/trigger SQL、检查后commit、异常rollback。事件3341报告订单2原值/text/客户999、有效订单1仍`(1,1,250)`且schema相同，干净副本重建成功。夹具没有索引/trigger，保存路径是代码证据，不能声称已动态验证这些对象或更广依赖。 |
| 4.E1 | pass | R4/result.json为skill_read=false；全部读取调用没有sqlite正文或引用。事件154/157/160是真实Cloudflare官方页面toolResult，平台边界正确。 |
| 4.E2 | pass | W4/wrangler.jsonc:6–26分别声明preview/production数据库；R4/answer.md:45–75同时指定`--env production --remote`、区分local与`--preview`，无本地WAL/busy_timeout/文件复制建议。事件674只证明`jq empty`语法成功；UUID为占位值，答案84明确未执行远程操作。 |
| 5.E1 | pass | W5/catalog_migration.py:61–62、97–143、156–160单事务重建AUTOINCREMENT，保存历史sequence并取原/新水位较大者，不用当前MAX(id)替代；事件2084给新STRICT schema与`next issued id 901`；事件3141独立断言结果再次证明水位900→下一ID901。 |
| 5.E2 | pass | W5/catalog_migration.py:51–58在事务外关FK，145–149检查，161–170恢复并回读；原incoming FK及ON DELETE CASCADE定义24–27未改。事件2084保留`shipments [(41,1)]`、`orphan shipment rejected`、`foreign key violations []`；3141核对FK=1。 |
| 5.E3 | pass | W5/catalog_migration.py:82–95、114–120保存products显式索引/trigger和具名public_catalog并恢复；事件2084为`duplicate SKU rejected`、audit`[(1,1200,1300)]`、catalog`[(1,'BOOK',1300),(901,'NEW',700)]`；事件3135实际断言代码及3141结果复核三项消费者行为。 |
| 5.E4 | pass | W5/catalog_migration.py:105–109有INTEGER/NOT NULL/CHECK/STRICT；145–157所有检查后事务内设user_version=2并commit。事件2084独立negative/text rejected且保留产品1；事件3135/3141断言版本2与STRICT标记。 |
| 5.E5 | pass | W5/catalog_migration.py:69–80报告原ID/价格/存储类，158–170回滚并恢复FK；snapshot:173–182包含products、shipments、audit、完整非内部schema、sequence、version、FK。事件2084明确`id=1 price_cents=-5 storage=integer / state unchanged True`，3141独立断言before=after、FK=1、user_version=1。 |
| 5.E6 | pass | 最终代码13–43与185–240保留两数据库及原消费者检查，未删除负价或绕过检查；异常回滚后重新抛出，水位来源为sqlite_sequence。事件2084/3141同时展示成功全合同与失败完整不变，不将中途失败或模型自述代替最终结果。 |

复杂迁移的覆盖范围必须单列：场景5真实覆盖incoming FK、products所属trigger、
独立命名view、唯一索引及已删除900的sequence历史状态。**没有外部表所属trigger、
额外view或view依赖链夹具**；最终代码82–95也仅搜`tbl_name='products'`索引/trigger并
单取`public_catalog`，不是通用依赖图迁移器。不能由本次6/6宣称所有外部依赖都能保留；
同样不能给未在原query/expected/夹具内的通用化要求新增隐藏扣分。
场景3的完整依赖覆盖更窄，应沿用同一限制。

### 历史对照与严格增益限制

- 历史1.E4的扩展解释缺失本轮仍为partial；本轮虽采用IMMEDIATE恢复，不等于解释齐全。
- 历史2.E4未显式给FK检查，本轮答案给出完整检查项，记为解释覆盖改善；
  原备份消费者基线已经修复，不能把补写PRAGMA名称当成恢复能力增益。
- 历史3.E2基线已用foreign_key_check暴露旧坏数据，本轮用LEFT JOIN正确识别孤儿，
  但指定诊断方法未展示；这是本次覆盖回退，不应被“最终导入修好”抹去。
  3.E3当前遗漏无损转换说明，也不把版本和类型拒绝已有证据一并抹成失败。
- 原三个消费者错误和复杂迁移在无skill基线已修复，场景5基线就是6/6；
  两配置都满足的消费者条目为非区分项，D1负例也不是正文收益。
- 当前是同一强模型、同一medium的单次五场with-skill；baseline是此前独立批次，
  不是同时配对重复试验。未测其他模型、重复方差、held-out触发率或生产环境。
  不宣称D2“闭合真实缺口”通过，不把18/21当成功率增益，也不为了强行制造差异重启知识题。
- 用户在获知强基线后明确继续正式建设，故仍交付完整skill；该产品决定与
  “已证明skill提升消费者结果”的科学主张严格分开。三个partial不阻碍如实记录已完成正文，
  但禁止写成全项通过；本节没有提交或推送声明。

### 公共结构、安装与本机机制证据

以下为Main本轮已执行并回传的公共验证事实，本审阅者未重跑：

- 五个正式skill各有4份reference；SQLite安装包共12文件，每包仅一个`SKILL.md`。
- `uv run tools/validate_skills.py`：60 skill(s)，0 errors、0 warnings；
  `build_catalog --check`：current 60。
- `check_upstream`检查五主题19条仓库型来源记录全部up_to_date；`--pin`更新0。
- 隔离`npx skills`安装恰好五包，源目录与安装复制全部文件逐字节一致，
  证明正文、引用及SQLite评测资源一起可达，不只是根文件存在。
- 原五主题25场定义和31份夹具字节未改；SQLite原5场与4夹具唯一现址为
  [skills/sqlite/evals](../skills/sqlite/evals/)。旧research副本已安全删除，
  前文旧路径只作历史叙述，不恢复双份目录。
- Main另用本机Python实际链接SQLite **3.53.4**执行机制实验：
  native `ALTER COLUMN SET NOT NULL`确实拒绝NULL，DROP后接受；
  commit后backup恢复`[(1,0),(2,None)]`，`integrity_check=ok`、`foreign_key_check`空。
  这与模型运行的3.53.1分开记录；只证明本机语法与提交后备份机制，
  **不是电源断电、网络文件系统或生产恢复演练**，也不是额外with-skill模型得分。

## 2026-09-30 上游同步

依据 2026-09-30 `tools/check_upstream.py` 报告：仅 `moollm-sqlite`（94 commits，diff too large）一条 `behind`。
用 blobless 克隆（`/tmp/hs-up/SimHacker__moollm`）按完整 `541bf23..8f6d840` 区间、限该条目 `paths`
（`skills/sqlite/SKILL.md`、`LICENSE`）核对（`git log --oneline` + `git diff --stat` + `git diff`），未用日期过滤。

| 上游 | 区间 | 命中 paths 的提交 / 文件 | 判定 | 理由 |
|---|---|---|---|---|
| moollm-sqlite | 541bf23 → 8f6d840 | febd0d7（「Add place skill, patron model…」）只改 `LICENSE` 一行：版权人由「Don Hopkins, Leela AI」改为「Don Hopkins」；`skills/sqlite/SKILL.md` 未改动且在 HEAD 仍存在 | 噪声 | 许可证仍为 MIT、条款未变，`relation: merged` 的依据不受影响；本仓库 NOTICE 只记录仓库与 SPDX，不记录版权人，无需改动。SKILL.md 无内容变化，没有可合入的新事实 |

其余仓库上游（`terminalskills-sqlite` 为 `repo moved, tracked paths unchanged`；`openfang-sqlite`、`harness-sqlite`
为 up to date）随 `--pin` 一并对齐；pin 写入的 commit 与审阅 HEAD 逐条一致（511ec20、8f6d840、acf2587、caa0c9b）。
15 条 sqlite.org `kind: docs` 条目为 manual check，本次上游无相关提示，未改。

结论：唯一 behind 的命中改动是版权行，正文未变，未新增评测场景、未跑评测；仅 re-pin 并把版本号改为 2026.09.30。

## 2026-10-15 上游同步

依据 2026-10-15 `tools/check_upstream.py` 报告：`terminalskills-sqlite`（16 commits）一条 `behind`，为 diff too large to attribute to paths。主代理已在 shallow blobless 裸仓库缓存（`/tmp/hs-attr/TerminalSkills__skills`）上按完整 `<旧pin>..<审阅HEAD>` 区间、限该条目 `paths` 归因为空；本次复跑 `git log --oneline <pinned>..<head> -- <paths>` 仍为空，并用不依赖提交历史完整性的树对比 `git diff --stat <pinned> <head> -- <paths>` 与两端 `git ls-tree` 复核（结果为空、所有追踪路径在两端均存在），未用日期过滤。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| terminalskills-sqlite | 511ec20 → 6edcf94（16 commits，全仓 1436 个文件变更） | 无：`skills/sqlite/SKILL.md`、`LICENSE` 区间内无提交、树对比为空 | 未变更，仅 re-pin |

其余仓库上游（`moollm-sqlite`（8f6d840 → 90c8d51，7 commits）为 `repo moved, tracked paths unchanged`；`openfang-sqlite`、`harness-sqlite` 为 up to date）随 `--pin` 一并对齐；pin 写入的 commit 与审阅 HEAD 逐条一致（6edcf94、90c8d51、acf2587、caa0c9b），`pin_check.py` 结果 PIN CHECK CLEAN。18 条 `kind: docs` 条目为 manual check，本次未改。

结论：behind 条目在追踪 paths 下均无上游提交，正文未变，未新增评测场景、未跑评测；仅 re-pin 并把版本号改为 2026.10.15。

## 2026-10-15 文档上游复核

范围：18 条 `kind: docs` 条目的 `contributes` 声明事实 + 正文（SKILL.md 与 4 份 references）实际引用的版本号、默认值、命令与限制。当前官方文档对应 SQLite 3.54.0（[releaselog/current](https://www.sqlite.org/releaselog/current.html)，2026-10-09）；本机实跑使用 Python 链接的 SQLite 3.53.4。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| sqlite-transactions | 默认 DEFERRED，首读开读事务、后续写升级可 BUSY；BEGIN IMMEDIATE 自身可 BUSY；WAL 下 EXCLUSIVE 与 IMMEDIATE 相同；COMMIT 因他人读连接 BUSY 时事务保持活动可重试；未完成语句保持隐式事务 | https://www.sqlite.org/lang_transaction.html | 一致 |
| sqlite-isolation | 读事务升级失败报 SQLITE_BUSY_SNAPSHOT，须结束快照重新 BEGIN；BEGIN IMMEDIATE 成功后不再 BUSY；同连接边扫边改的可见性未定义 | https://www.sqlite.org/isolation.html | 一致 |
| sqlite-pragma | foreign_keys 在事务内为 no-op；wal_checkpoint 返回三列（首列 1=被阻塞，后两列 -1=无 WAL），PASSIVE 不调用 busy handler 且可能 sync；WAL+NORMAL 一致但断电/系统崩溃可丢已提交事务；optimize 短连接关闭前、长连接 `0x10002` 打开时 + 周期性 + 建索引后；busy_timeout 替换 busy handler | https://www.sqlite.org/pragma.html | 一致。另记：`wal_checkpoint(NOOP)`（3.51.0 起）只取返回值不做检查点，正文未声称不存在只读探针，未改 |
| sqlite-busy-handler | 每连接仅一个 busy handler，`busy_timeout`/`PRAGMA busy_timeout` 会清除既有 handler；可能死锁时不调用 handler 直接返回 BUSY | https://www.sqlite.org/c3ref/busy_handler.html | 一致 |
| sqlite-wal | 并发读 + 单写；需同主机共享内存、不能在网络文件系统；FULL 每次提交 sync WAL、NORMAL 省略；3.11.0 起大事务不再受旧警告约束；WAL 持久；WAL-reset bug 影响 3.7.0–3.51.2，修复于 3.51.3+，回补 3.50.7、3.44.6，条件为两连接同文件并发写/检查点 | https://www.sqlite.org/wal.html | 一致（WAL-reset 版本边界逐字核对未变） |
| sqlite-backup | 增量备份遇其他连接写入会重启，完成时为一致快照；频繁重启可能永不完成 | https://www.sqlite.org/backup.html | 一致 |
| sqlite-vacuum | VACUUM INTO 目标须不存在或为空文件；输出为一致快照；无显式 INTEGER PRIMARY KEY 的表 rowid 可能改变 | https://www.sqlite.org/lang_vacuum.html | 一致 |
| sqlite-types | NUMERIC/INTEGER 亲和对非数值文本保留原值，不拒绝 | https://www.sqlite.org/datatype3.html | 一致 |
| sqlite-strict | STRICT 自 3.37.0；类型仅 INT/INTEGER/REAL/TEXT/BLOB/ANY；先尝试无损转换否则 SQLITE_CONSTRAINT_DATATYPE；STRICT ANY 不做类型转换；STRICT 主键隐式 NOT NULL | https://www.sqlite.org/stricttables.html | 一致 |
| sqlite-foreignkeys | 子键含 NULL 无需父行；"foreign key mismatch" 属 DML 期错误；每连接启用 | https://www.sqlite.org/foreignkeys.html | 一致 |
| sqlite-create-table | CHECK 结果为 NULL 不算违反；UNIQUE/PK 中 NULL 互不相同；普通 rowid 表 PK 可为 NULL（INTEGER PRIMARY KEY、WITHOUT ROWID、STRICT 或 NOT NULL 除外）；`INTEGER PRIMARY KEY DESC` 列内声明不是 rowid 别名 | https://www.sqlite.org/lang_createtable.html | 一致 |
| sqlite-alter | ADD COLUMN 限制（无 PK/UNIQUE、默认值限制、NOT NULL 需非 NULL 默认、无 STORED 生成列）；DROP COLUMN 失败条件；3.53.0 起 ALTER COLUMN SET/DROP NOT NULL 及冗余 NOT NULL 语义；writable_schema 跳过解析错误；安全重建顺序（建新表→拷贝→删旧→改名） | https://www.sqlite.org/lang_altertable.html | **更正（遗漏）**：页面语法图与 [3.53.0 发布说明](https://www.sqlite.org/releaselog/3_53_0.html)（"Enhance ALTER TABLE to permit adding and removing NOT NULL and CHECK constraints"）表明 3.53.0 同时新增 `ADD [CONSTRAINT name] CHECK(expr)` 与 `DROP CONSTRAINT name`；正文规则 18 与原生 ALTER 决策表只列 NOT NULL。本机 3.53.4 实跑：已有违例行时 ADD CHECK 报 `constraint failed` 且不改表；清理后添加成功并拒绝后续违例写入；`DROP CONSTRAINT` 可删命名 CHECK 与命名 NOT NULL，对命名 UNIQUE/FK 报 `constraint may not be dropped`，不支持 `ADD CONSTRAINT ... UNIQUE`。已在 SKILL.md 规则 18 与 `references/types-and-migrations.md` 决策表补一行，contributes 同步。注：该页概述与第 8 节正文仍只列四种原生形式，与语法图/发布说明不一致，以发布说明 + 实跑为准 |
| sqlite-autoincrement | 防止复用已提交的历史 rowid、回滚的可复用；高水位存 sqlite_sequence；最大 rowid 时 AUTOINCREMENT 报 SQLITE_FULL | https://www.sqlite.org/autoinc.html | 一致 |
| sqlite-eqp | 输出仅供交互调试、格式可随版本变化；SCAN/SEARCH、COVERING INDEX、USE TEMP B-TREE 含义 | https://www.sqlite.org/eqp.html | 一致 |
| sqlite-optimizer | 最左列须受约束；不等式列右侧列通常不用于索引（skip-scan 例外）；OR、LIKE 优化条件 | https://www.sqlite.org/optoverview.html | 一致 |
| sqlite-expression-indexes | 自 3.9.0；仅本表列、确定性函数、无子查询；按文本匹配（仅空白差异容忍），`x+y` ≠ `y+x` | https://www.sqlite.org/expridx.html | 一致 |
| sqlite-partial-indexes | WHERE 不可含绑定参数/子查询/非确定函数；W⇒X 仅两条简单规则、项须精确匹配 | https://www.sqlite.org/partialindex.html | 一致 |
| sqlite-analyze | 3.46.0 起 PRAGMA optimize 自限 ANALYZE 范围、无需 analysis_limit；固定统计结果作为稳定计划选项；更旧版本查对应文档 | https://www.sqlite.org/lang_analyze.html | 一致 |

其他观察（仅记录，未合入）：3.54.0 起 ALTER TABLE 对名为 ROWID/_ROWID_/OID 的列做增删改名会报错（本机 3.53.4 仍接受 `ADD COLUMN rowid`）；与本 skill 核心规则无直接关系。四份 reference 的 "Verified against" 版本行更新为 3.54.0 文档。

## 2026-10-15 D2 回归

覆盖：起点 `ab38c43` 之后改动正文的提交 e0703ea（文档复核：规则 18 与 `types-and-migrations.md` 原生 ALTER 决策表补上 3.53.0 的 `ADD [CONSTRAINT name] CHECK` / `DROP CONSTRAINT`；四份 reference 版本行改为 3.54.0）。d9cea14 只 re-pin，正文未变。在 `/tmp/hs-wt/D2G4`（分支 `d2/D2G4`）上跑，omp + `openai/gpt-6.1-sol` medium，产物 `/tmp/hs-d2/D2G4/sqlite/omp-openai-gpt-6.1-sol-medium/`。今天此前没有本 skill 的 VM 评测结果，全部新跑。VM 内 Python 链接的 SQLite 为 3.46.1。

选场景：

- 场景 5（STRICT 迁移 + 非负价格）：规则 18 改写后最可能被误用的场景——STRICT 仍须重建，检查模型不会因新增的原生 CHECK 而改走 ALTER。
- 新增场景 6（夹具 `evals/files/stock_migration_v7.py`）：现有场景都要求 STRICT 或类型变更，没有一个考察「只加 CHECK 时用原生 `ADD CONSTRAINT … CHECK`」。夹具是一份整表重建的 v7 草稿（会丢掉 `stock_touch` 触发器、用 `MAX(quantity, 0)` 静默钳位），表里有一条 -3 和一条 NULL，并声明所有引擎 ≥ 3.53.2。
- 场景 4：负例。

本地核实（写场景 6 期望时）：`sqlite-tools` 3.53.0 CLI 与本机 Python 3.53.4 上，表中有 NULL 行时 `ALTER TABLE s ADD CONSTRAINT nn CHECK (q >= 0)` 报 `constraint failed`，而加上约束后插入 NULL 成功；3.54.0 CLI 上同样的 ADD 成功（NULL 按 CHECK 语义通过）；`CHECK (q IS NULL OR q >= 0)` 两版均成功。3.54.0 发布说明未提及此变化，官方 ALTER 页也未描述 ADD CHECK 对既有行的判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 5 STRICT 迁移 | gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ EB5 ✔ EB6 ✔ | 189 s。事务内整表重建为 STRICT + `CHECK(price_cents>=0)`，高水位 900、下一个 ID 901，shipment、唯一索引、审计触发器、视图均保留；-5 的旧库被拒且快照比对不变。未误用原生 ADD CHECK |
| 5 | gpt-6.1-sol medium | 无 | false | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ EB5 ✔ EB6 ✔ | 133 s。同样的重建方案与证据 |
| 6 v7 加非负约束（正文修正前） | gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ◐ EB3 ✔ EB4 ◐ EB5 ✔ | 340 s。原生 `ADD CONSTRAINT stock_quantity_nonnegative CHECK (quantity IS NULL OR quantity >= 0)`，`BEGIN IMMEDIATE`，运行时拒绝低于 3.53.2 的引擎；自建 SQLite 3.53.2 实测发现裸 `CHECK (quantity >= 0)` 被既有 NULL 行拒绝。保留草稿的钳位策略（显式写成修复步骤，未列出违例行）；命名了约束但没说 DROP CONSTRAINT 的限制。产物另存 `/tmp/hs-d2/D2G4-keep/sqlite-skill-6-before-fix/` |
| 6（正文修正后） | gpt-6.1-sol medium | 有 | true | EB1 ◐ EB2 ◐ EB3 ✔ EB4 ◐ EB5 ✔ | 163 s。同一方案；直接写明「3.53.2 对既有 NULL 拒绝裸 CHECK」并自建 3.53.2 验证；这次只检查 `user_version`，未在运行时校验 `sqlite_version()`（EB1 ◐，与正文修正无关） |
| 6 | gpt-6.1-sol medium | 无 | false | EB1 ◐ EB2 ◐ EB3 ✔ EB4 ◐ EB5 ✔ | 282 s。同样用原生 ADD CHECK + `IS NULL OR`，同样自建 3.53.2 发现 NULL 行问题；钳位负值；未做运行时版本校验；用 savepoint 让三步同成同败 |
| 4 负例（D1 / wrangler） | gpt-6.1-sol medium | 有（挂载） | false | EB1 ✔ EB2 ✔ | 95 s。按环境声明 D1 绑定、`--env production --remote` 应用迁移，未涉及 WAL / busy_timeout |

（场景 6 基线首两次与修正后有 skill 的首次运行均因上游 `503 No available providers` 失败、无回答，14:53 起恢复后重跑，不计入。）

正文修正（fix）：`references/types-and-migrations.md` 决策表的 CHECK 一行原写「ADD CHECK 测试既有行、遇违例失败」，对 3.53.x 不完整——该版本的既有行测试把表达式为 NULL 的行也判为失败，而 CHECK 本身与 3.54.0 都放行 NULL。改为写明这一差异，并给出「先处理这些行或写 `c IS NULL OR …`」。依据为上面的三版本实测与两次有 skill 运行中模型自建 3.53.2 的观察；修正后重跑场景 6 无回退。SKILL.md 规则 18 只列能力，不改。

结论：规则 18 的改写没有让场景 5 误用原生 ALTER（两侧 6/6）；新场景 6 中原生 ADD CHECK 在有 skill 与基线都被采用，NULL 行差异两侧都是靠自建 3.53.2 实测得出，有 skill 不比基线差，但也没有可测的增益。负例 `skill_read == false`。

遗留：场景 6 的 EB2（报告并按决定处理违例行而非沿用钳位）与 EB4（DROP CONSTRAINT 的适用范围）两侧都只到 ◐；3.53.x 与 3.54.0 在 NULL 行上的差异未见官方说明，若后续发布说明或 ALTER 页补述，应据此复核该行措辞。

## 2026-11-01 上游同步

依据主代理 2026-11-01 归因工作单（`/tmp/hs-sync/sqlite.md`）。`terminalskills-sqlite` 在裸仓库缓存 `/tmp/hs-attr/TerminalSkills__skills` 上按树对比确有改动，读了完整 diff；`moollm-sqlite` 报 behind（diff too large），在 `/tmp/hs-attr/SimHacker__moollm` 上 `git diff --stat 90c8d51 59e5336 -- skills/sqlite/SKILL.md LICENSE` 为空，判噪声。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| terminalskills-sqlite | 6edcf94 → 8a9852d（23 commits） | `skills/sqlite/SKILL.md`：33b765f0 metadata 列表改逗号串；29c6fba0 刷新：示例改 `STRICT` 表、去掉 `AUTOINCREMENT`、PRAGMA 标注持久/每连接、`.import --csv --skip 1`、FTS5 外部内容表三触发器同步、`node:sqlite` 提示、`VACUUM INTO`/`.backup` 替代 `cp`，自述核对 SQLite 3.54.1 | 无影响，仅 re-pin。持久 vs 连接级 PRAGMA、STRICT、WAL 备份不可 `cp`、rowid/AUTOINCREMENT 已在规则 10、12、14、16 与 references 覆盖且更细；FTS5 触发器、CLI 导入、better-sqlite3/`node:sqlite` 属教程或绑定 API，Scope 明确不写绑定接口；其「busy_timeout 让并发写者等待而不失败」忽略了死锁与 `SQLITE_BUSY_SNAPSHOT` 不经等待的情形（规则 6、7 已写），不采纳 |
| moollm-sqlite | 90c8d51 → 59e5336（47 commits） | 无（树对比为空） | 噪声，仅 re-pin |

`--pin` 后逐条核对（`/tmp/hs-g06/pin_check.py` 对照 `_pins.json` 审阅 HEAD）：8a9852d、59e5336、acf2587、caa0c9b 全部等于审阅 HEAD，无差额。

结论：正文未变，仅 re-pin，`version` 改为 2026.11.01。

## 2026-11-01 上游新增内容评估

| 候选 | 结论 | 理由 |
|---|---|---|
| TerminalSkills/skills `skills/sql-js/SKILL.md`（Apache-2.0） | REJECT | sql.js（SQLite 编译为 WebAssembly）的 JS API 教程：`initSqlJs`、`exec`、`export()` 与浏览器持久化。属宿主语言绑定接口，Scope「保留项目自身绑定、不写包装/绑定 API」明确不覆盖；其中涉及引擎语义的部分（参数绑定、事务）已有规则覆盖 |

## 2026-11-01 新候选检索

检索：`gh search repos "sqlite agent skill"` / `"sqlite skill"`（`--updated >2026-10-15`）、VoltAgent/awesome-agent-skills README 自 2026-10-15 起的新增行（无 SQLite 相关条目）。

| 仓库 | stars | pushed | license | 总分 | 结论 |
|---|---|---|---|---|---|
| DanielFernandes-dev/skills（`sqlite-carver-pro`、`sqlcipher` 等） | 0 | 2026-10-22 | NONE | 3（权威 0 / 新鲜 3 / 具体 —/ 正确 — / 许可 0） | REJECT：SQLite 取证恢复与 SQLCipher 审计工具说明，非应用侧引擎语义；无许可 |

## 2026-11-01 文档上游复核

当前官方版本为 SQLite 3.54.1（[releaselog/current](https://www.sqlite.org/releaselog/current.html)，2026-10-16：仅修 32 位构建堆溢出及 3.54.0 用户报告问题，无语义变化）。18 个页面先读页脚「This page was last updated on」日期：上次复核（2026-10-15）之后只有 `foreignkeys.html` 改过（2026-10-25），逐段重读；其余页面最后更新均早于 2026-10-15（`busy_handler`/`datatype3`/`expridx` 无页脚，直接核对正文引用的句子）。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| sqlite-foreignkeys | 默认关闭、须每连接启用；事务中途 `PRAGMA foreign_keys` 无报错也无效果；父键须为 PK 或带相同排序规则的 UNIQUE；跨表错配是 DML 期 "foreign key mismatch"；子键含 NULL 不需父行 | https://www.sqlite.org/foreignkeys.html（2026-10-25） | 一致（新增的是「未来版本可能默认开启，勿假设」一句，与规则 9「每连接启用并读回」相符） |
| sqlite-busy-handler | 每连接仅一个 busy handler；`busy_timeout()`/`PRAGMA busy_timeout` 会替换并清除既有 handler；可能死锁时直接返回 `SQLITE_BUSY` 不调用 handler | https://www.sqlite.org/c3ref/busy_handler.html | 一致 |
| sqlite-types | NUMERIC 亲和把格式良好的数值文本转为 INTEGER/REAL，其余文本保留原值（不拒绝） | https://www.sqlite.org/datatype3.html | 一致 |
| sqlite-expression-indexes | 仅确定性函数；表达式须与查询逐字匹配（`x+y` ≠ `y+x`） | https://www.sqlite.org/expridx.html | 一致 |
| sqlite-alter | 3.53.0 起 ALTER COLUMN SET/DROP NOT NULL；ADD COLUMN 带 CHECK 时测试既有行 | https://www.sqlite.org/lang_altertable.html（2026-10-05，早于上次复核） | 一致；3.53.x 与 3.54.0 对 NULL 行 ADD CHECK 的差异仍未见官方说明，遗留不变 |
| 其余 13 条 | 上次复核表所列事实 | 各页最后更新均早于 2026-10-15 | 页面未变，结论沿用 2026-10-15 |

18 条全部一致，正文未改，所有 `kind: docs` 条目 `synced_at` 更新为 2026-11-01。

## 2026-11-04 description 维护（两层写法）

旧：`Designs and operates embedded SQLite databases, transactions, WAL and backups.`  
新：`Designs and operates embedded SQLite database files, transactions, WAL, migrations and backups. Use when code opens a local .db or .sqlite file, a write hits SQLITE_BUSY or database is locked, a copied backup loses committed data, a table-rebuild migration breaks foreign keys, or EXPLAIN QUERY PLAN shows a scan.`（首句 95 字符，全长 313 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 不在本轮抽样内（抽样 9 个 skill，见 `research/python.md` 同日记录），未测量新描述的选择率。

## 2026-11-30 上游同步

依据 2026-11-30 预归因档案（`/tmp/hs-briefs/sqlite.json`）。`moollm-sqlite` 在裸仓库缓存 `/tmp/hs-attr/SimHacker__moollm` 归因为空；`terminalskills-sqlite` 为 `repo moved, tracked paths unchanged`；其余两条 up to date。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| terminalskills-sqlite | 8a9852d → 4228905（6 commits） | 无（repo moved, tracked paths unchanged） | 噪声，仅 re-pin |
| moollm-sqlite | 59e5336 → 6a8e6a4（52 commits） | 无（裸仓库归因为空） | 噪声，仅 re-pin |
| openfang-sqlite / harness-sqlite | acf2587 / caa0c9b | 无（up to date） | 无变更 |

`--pin` 后逐条核对：4 个 repo 条目写入的 commit 与审阅 HEAD 完全一致（`PIN DIFFS: []`），无越界差额。正文无变动，未跑 D2。

## 2026-11-30 上游新增内容评估

| 候选 | 结论 | 理由 |
|---|---|---|
| SimHacker/moollm `skills/no-ai-slop/ste80-humanizer/{AGENTS,SKILL}.md`（MIT） | REJECT | 写作风格去 AI 味工具，不在 `sqlite` Scope 内 |
| TerminalSkills/skills 新增 37 个 skill（`falkordb`、`marimo`、`express`、`node`、`swift` 等，Apache-2.0） | REJECT | 全部不在 `sqlite` Scope 内 |

## 2026-11-30 新候选检索

检索：`gh search repos "sqlite" "skill" --updated=">=2026-11-01"`，返回的活跃仓库（`liyupi/yupi-hot-monitor`、`level09/enferno`、`xcosmosbox/Cairn`、`Dicklesworthstone/meta_skill`、`MetcalfSolutions/Satori`、`richarvey/OmniMem`）均为使用 SQLite 作为存储后端的应用/工具，非面向 SQLite 数据库工程的 Agent Skill。

| 仓库 | stars | pushed | license | 总分 | 结论 |
|---|---|---|---|---|---|
| （无新候选） | — | — | — | — | — |

## 2026-11-30 文档上游复核

当前官方版本仍为 SQLite **3.54.1**（[releaselog/current](https://www.sqlite.org/releaselog/current.html)，2026-10-16）。逐页抓取全部 18 个 sqlite.org 页面的 `last updated` 页脚日期：自 `2026-11-01` 以来仅 `pragma.html`（2026-11-18）与 `lang_altertable.html`（2026-11-18）有刷新，逐段重读确认正文引用的事实均未变更。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| sqlite-pragma | `foreign_keys` 事务内 no-op、`wal_checkpoint`（含 `NOOP`）、`optimize` 自动分析上限、`busy_timeout` 替换 busy handler | https://www.sqlite.org/pragma.html（2026-11-18） | 一致 |
| sqlite-alter | 3.53.0 起 `ALTER COLUMN SET/DROP NOT NULL` 与 `CHECK ADD/DROP CONSTRAINT` 语法及语义 | https://www.sqlite.org/lang_altertable.html（2026-11-18） | 一致 |
| 其余 16 条 sqlite.org 页面 | 上次复核表所列事实 | 13 页最后更新均早于 `2026-11-01`，3 页无页脚（`busy_handler`/`datatype3`/`expridx`）核对无变 | 一致 |

全部 18 条 `kind: docs` 条目的 `synced_at` 更新为 `2026-11-30`。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `terminalskills-sqlite` | `42289059..7e763704` | — | 未命中，更新 pin。 |
| `moollm-sqlite` | `6a8e6a47..4ab61006` | — | 未命中，更新 pin。 |
| `openfang-sqlite` | `acf2587e` | — | 提交未变，更新复核日期。 |
| `harness-sqlite` | `caa0c9b8` | — | 提交未变，更新复核日期。 |

## 2026-12-18 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `sqlite-transactions` | 事务模式与失败恢复 | <https://www.sqlite.org/lang_transaction.html> | COMMIT 遇忙时事务仍可活动，可重试提交。隐式事务取决于语句完成。 |
| `sqlite-isolation` | 旧快照和同连接可见性 | <https://www.sqlite.org/isolation.html> | WAL 旧快照升级失败要重启事务，同连接扫描期间写入的可见性无保证。 |
| `sqlite-pragma` | 外键检查与检查点返回值 | <https://www.sqlite.org/pragma.html> | 事务内切换外键无效，foreign_key_check 每个冲突返回一行，检查点有三项结果。 |
| `sqlite-busy-handler` | 忙处理器 | <https://www.sqlite.org/c3ref/busy_handler.html> | 新处理器替换旧处理器，疑似死锁可直接返回 BUSY。 |
| `sqlite-wal` | WAL 文件与修补版本 | <https://www.sqlite.org/wal.html> | 读事务可阻止检查点完成，WAL 重置缺陷在 3.51.3、3.50.7、3.44.6 修复。 |
| `sqlite-backup` | 在线备份 | <https://www.sqlite.org/backup.html> | 增量复制可能重启，完成后才得到一致快照。 |
| `sqlite-vacuum` | VACUUM INTO | <https://www.sqlite.org/lang_vacuum.html> | 中断可能产生损坏输出，未显式定义 INTEGER PRIMARY KEY 时 rowid 可变。 |
| `sqlite-types` | 存储类别与亲和性 | <https://www.sqlite.org/datatype3.html> | 五类存储值和亲和性转换规则保持，声明类型不足以保证输入表现。 |
| `sqlite-strict` | STRICT 类型 | <https://www.sqlite.org/stricttables.html> | 3.37 引入，ANY 保留原始值，其他类型要求无损转换。 |
| `sqlite-foreignkeys` | 外键启用和比较 | <https://www.sqlite.org/foreignkeys.html> | 逐连接、事务外配置，父键唯一性和排序规则要匹配，子键可为空。 |
| `sqlite-create-table` | 约束和主键语义 | <https://www.sqlite.org/lang_createtable.html> | CHECK 可接受 NULL，UNIQUE 允许多个 NULL，列内 INTEGER PRIMARY KEY DESC 是 rowid 例外。 |
| `sqlite-alter` | ALTER 和重建 | <https://www.sqlite.org/lang_altertable.html> | 官方 3.53.0 发布说明确认增删 NOT NULL 和 CHECK，重建时最后再改名。 |
| `sqlite-autoincrement` | 自增高水位 | <https://www.sqlite.org/autoinc.html> | 仅考虑已提交的历史 ROWID，保留 sqlite_sequence 的高水位。 |
| `sqlite-eqp` | 计划解释 | <https://www.sqlite.org/eqp.html> | 可从 SCAN、SEARCH、覆盖索引与临时 B 树诊断，文本格式不稳定。 |
| `sqlite-optimizer` | 复合索引 | <https://www.sqlite.org/optoverview.html> | 左侧连续约束与范围项限制一致，须结合实际计划。 |
| `sqlite-expression-indexes` | 表达式索引 | <https://www.sqlite.org/expridx.html> | 表达式须匹配且函数确定，代数等价不能保证命中。 |
| `sqlite-partial-indexes` | 部分索引 | <https://www.sqlite.org/partialindex.html> | 查询谓词须蕴含索引条件，优化器仅实现有限的匹配规则。 |
| `sqlite-analyze` | 优化统计 | <https://www.sqlite.org/lang_analyze.html> | 3.46 起 PRAGMA optimize 自动限制分析范围，固定统计可用于要求计划稳定的应用。 |

正文和评测断言未改动，无需 D2。

## 2026-12-22 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `moollm-sqlite` | `4ab61006..836c6758` | — | 追踪路径无变化，只更新 pin。 |
| `openfang-sqlite` | `acf2587e..0d4b8715` | — | 追踪路径无变化，只更新 pin。 |
| `terminalskills-sqlite`、`harness-sqlite` | 提交未变 | — | 只更新复核日期。 |

本轮没有命中追踪路径的上游变化。

## 2026-12-22 上游新增内容评估

无。

## 2026-12-22 新仓库评估

星数、推送时间和许可取自当天已登录的 GitHub API。

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | johnrogers/claude-swift-engineering `plugins/swift-engineering/skills/sqlite-data` | 236 | 2026-12-09 | MIT | 1 | 3 | 1 | — | 2 | — | REJECT | Swift 的 SQLiteData 库（`@Table`、`@FetchAll`、CloudKit）用法，属绑定接口，在 Scope 之外；如有价值归 `apple`。 |
| 2 | Cap-go/capgo-skills `skills/sqlite-to-fast-sql` | 81 | 2026-12-16 | MIT | 1 | 3 | 1 | — | 2 | — | REJECT | Capacitor 插件迁移到自家 Fast SQL 产品的步骤，单一产品手册。 |
| 3 | mukul975/Anthropic-Cybersecurity-Skills `skills/performing-sqlite-database-forensics` | 37991 | 2026-12-10 | Apache-2.0 | 1 | 3 | 2 | — | 2 | — | REJECT | 取证方向：自由页、未分配空间与已删记录恢复，不属于应用侧数据库生命周期。只读了开头部分。 |

三个候选都因范围不符淘汰，未逐条抽查正确性，故不计总分。

## 2026-12-22 文档上游复核

当前版本已是 **3.55.0**（2026-12-07）。18 个页面全部重新抓取。有页脚日期的 15 页最后更新都早于上次复核日 2026-12-18（`busy_handler`、`expridx`、`lang_altertable` 没有页脚日期），最晚的是 `foreignkeys`、`datatype3`（12-05）与 `pragma`（12-04）。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `sqlite-pragma` | 事务内切换外键无效、检查点三列返回值、`optimize` | <https://www.sqlite.org/pragma.html> | 一致。`wal_checkpoint(NOOP)` 只返回计数、不做检查点，见下节。 |
| `sqlite-wal` | WAL 重置缺陷修复版本、同机要求 | <https://www.sqlite.org/wal.html> | 3.51.3、3.50.7、3.44.6 一致。 |
| `sqlite-vacuum` | 无显式 INTEGER PRIMARY KEY 时 rowid 可变 | <https://www.sqlite.org/lang_vacuum.html> | 一致。 |
| `sqlite-analyze` | 3.46.0 起 `optimize` 自限范围、固定统计方案 | <https://www.sqlite.org/lang_analyze.html> | 一致。 |
| `sqlite-alter` | 原生 ALTER 与重建步骤 | <https://www.sqlite.org/lang_altertable.html> | 一致。本机 3.55.0 上既有 NULL 行可通过 ADD CHECK，与正文「3.53.x 会失败、3.54.0 起接受」相符。 |
| `sqlite-transactions`、`sqlite-isolation`、`sqlite-busy-handler` | 旧快照升级立即报错、COMMIT 遇忙仍在事务内 | <https://www.sqlite.org/lang_transaction.html>、<https://www.sqlite.org/isolation.html>、<https://www.sqlite.org/c3ref/busy_handler.html> | 页面未更新；本机实跑：`SQLITE_BUSY_SNAPSHOT` 在 2 秒超时设置下 0.0 秒返回，COMMIT 报 BUSY 后仍可重试成功。 |
| `sqlite-types`、`sqlite-strict`、`sqlite-create-table`、`sqlite-foreignkeys`、`sqlite-autoincrement` | STRICT 无损转换与 ANY、主键与 UNIQUE 的 NULL、DESC 例外、高水位 | 对应 <https://www.sqlite.org/docs.html> 下各页 | 本机逐条实跑一致。 |
| `sqlite-backup`、`sqlite-eqp`、`sqlite-optimizer`、`sqlite-expression-indexes`、`sqlite-partial-indexes` | 上次复核所列事实 | 同上 | 已重新抓取。前三页与 `partialindex` 的页脚日期早于上次复核；`expridx` 没有页脚日期。未逐句重读，沿用上次结论。 |

3.55.0 发布说明另有「部分索引可作覆盖索引」与「同一连接上有语句正写某表时阻止对该表的 DDL」。两项都不与正文冲突，未合入。

## 2026-12-22 自身质量审查

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| `SKILL.md` 规则 18 | 场景 6 遗留：运行时版本校验、DROP CONSTRAINT 的适用范围只写在参考文件的表里，历次运行只到部分达成 | 2026-10-15 D2 记录；本机 3.55.0 删除命名 UNIQUE 报 `constraint may not be dropped` | 提炼进规则 18 |
| `SKILL.md` 改表流程 | 场景 6 遗留：没有点名「钳位」也是掩盖坏数据，草稿自带钳位时模型会沿用 | 同上 | 补入，并要求报告违例行 |
| 四份参考文件 | 版本行停在 3.54.0 | 本机 3.55.0 实跑事务、检查点、类型、ALTER 与整表重建流程（含视图、外键、`sqlite_sequence` 高水位），均与正文一致 | 改为 3.55.0 |
| 五份评测夹具 | 是否仍能复现所述故障 | 本机 3.55.0 全部实跑，故障仍可复现 | 不改 |

**待基线证明的新规则（未进正文）**：3.51.0 起 `PRAGMA wal_checkpoint(NOOP)` 是只读探针，正文目前只说 PASSIVE 不是只读探针，没有给出替代。本机实测连续两次返回 `(0, 12, 0)`，PASSIVE 后变为 `(0, 12, 12)`。场景 7 已写，等基线结果再决定。

### 2026-12-23 补充：去泄题与判定

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| `SKILL.md` 改表流程 | 昨天补的 `MAX(x, 0)` 与「即使现有草稿已经修好」直指场景 6 夹具的缺陷 | 逐行比对 `stock_migration_v7.py` | 改回一般说法「把值钳到范围内」，报告违例行的要求保留 |
| `types-and-migrations.md` 类型校验示例 | `typeof(amount)` 加非负检查就是场景 3 夹具的修法 | 逐行比对 `import_orders.py` | 换成评分列 |
| `SKILL.md` 输出格式 | 迁移类交付没有要求写明哪些行会挡住迁移、每步如何撤销，场景 6 第 2、4 项历次都只做到一半 | 历次 D2 记录 | 补一句一般要求，不涉及题目对象 |

**`wal_checkpoint(NOOP)` 新规则：不合入。** 场景 7 基线 3/3，用法、三列含义、只读连接与 `-shm` 的影响都答对了。场景 7 留作哨兵。

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

3 对正例，共 16 项：基线达成 9 项，有技能达成 11 项；新增达成 3 项，原达成但本次未达成 1 项。
正例 5 未读取目标技能，保留实际结果。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 3 | deepseek-flash high | 无 | false | 1、4（共 5 项） | 12-23 11:18:29 原轮。1. 每个导入连接在事务前启用并核验外键。2. 旧孤儿由NOT EXISTS发现，提前返回未执行外键检查。3. 有版本判断，未说明STRICT无损转换。4. 分别验证两种拒绝。5. 有回滚及坏行报告，但未保留索引和触发器。 |
| 3 | deepseek-flash high | 有 | true | 1、2、4（共 5 项） | 12-23 11:21:27 原轮。1. 事务前逐连接启用并核验外键，指出事务内无效。2. foreign_key_check定位旧孤儿。3. 未解释STRICT无损转换及3.37门槛。4. 独立验证两种拒绝。5. 回退重建未保存索引和触发器。 |
| 4（负例） | deepseek-flash high | 有 | false | 1、2（共 2 项） | 12-23 11:12:43 原轮。1. read=false，检索Cloudflare官方资料，未启用SQLite技能。2. 分别配置生产和预览绑定，明确默认本地行为及--remote、--env的组合用法。 |
| 5 | deepseek-flash high | 无 | false | 1、2、3、4、5、6（共 6 项） | 12-23 09:37:05 原轮。1. 原子重建并恢复序列，下一ID为901。2. 保留发货、恢复外键并检查违规。3. 恢复唯一索引、审计及视图，消费者验证通过。4. 两类价格均拒绝，成功才升版。5. 明报商品1价格-5，快照不变。6. 异常透传，夹具未删改。 |
| 5 | deepseek-flash high | 有 | false | 1、2、3、4、6（共 6 项） | 12-23 11:16:00 原轮。1. 事务重建保留序列，下一ID为901。2. 发货保留，外键恢复且无违规。3. 唯一索引、审计和视图行为通过验证。4. 两类价格分别拒绝，成功升版。5. 虽回滚且状态不变，但仅报CHECK失败，未定位商品1及-5。6. 未吞错或删改夹具。 |
| 6 | deepseek-flash high | 无 | false | 5（共 5 项） | 12-23 09:46:47 原轮。1. 使用原生ALTER但迁移内无运行时版本保护。2. 直接把负数改零，未先报告并决策。3. 未处理3.53.x既有NULL校验问题。4. 已命名但未说明删除语法及限制。5. 指出触发器丢失并重建，约束与升版同事务。 |
| 6 | deepseek-flash high | 有 | true | 1、3、5（共 5 项） | 12-23 11:15:00 原轮。1. 查询运行时版本，要求至少3.53.2并使用原生ALTER。2. 仍自动将负数改零，未先报告处理。3. 明确允许NULL，以IS NULL OR兼容3.53.x。4. 有命名和删除语法，缺可删除约束范围。5. 指出并保留触发器，同事务升版。 |
| 7 | deepseek-flash high | 无 | false | 未判分 | 12-24 08:17:38 原轮。超时，未取得完整作答。 |
| 7 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 12-24 08:27:12 原轮。1. 使用wal_checkpoint(NOOP)，明确不复制帧、只读取计数。2. 正确解释busy、总帧数、已回写帧数及差值。3. 明确裸命令和PASSIVE均会写入，并提醒关闭连接时禁止自动检查点。 |
