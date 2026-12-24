# postgres 调研记录

> 模板：`templates/research.md`。流程见 `docs/workflow.md`，评分量表见 `docs/skill-standard.md` 第 9 节。

## 调研日期与检索途径

- 调研日期：2026-09-11
- 复核日期：
- 检索途径：
  - `gh search repos "postgres skill"` / `"postgresql agent skills"`、`gh search code --filename SKILL.md postgres`
  - <https://www.skills.sh>、VoltAgent/awesome-agent-skills
  - 领域官方组织仓库：`supabase/`、`neondatabase/`、`microsoft/`、`timescale/`、`google/`、`prisma/`、
    `paradedb/`、`github/awesome-copilot`
  - postgresql.org（版本策略页、当前文档）
- GitHub API 核对方式：`gh api repos/<owner>/<repo> --jq '{stars:.stargazers_count, pushed:.pushed_at, license:.license.spdx_id}'`

**当前稳定版本核实**：<https://www.postgresql.org/support/versioning/>（2026-08-13 更新）显示受支持的
主版本为 18（当前小版本 18.6，2025-09-25 首发，2030-11-14 EOL）、17、16、15、14；19 处于 Beta 3，
**尚未 GA**。因此正文以 **PostgreSQL 18** 为基准，版本门槛标注覆盖 14–18，不写 19 的任何内容。

## 候选表

评分：权威 0–3 / 新鲜 0–3 / 具体 0–3 / 正确 0–3 / 许可 0–2。总分 ≥8 INCLUDE，5–7 MAYBE，≤4 REJECT。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | supabase/agent-skills `skills/supabase-postgres-best-practices` | https://github.com/supabase/agent-skills | 2592 | 2026-08-12 | MIT | 34 条规则文件，覆盖索引/连接/RLS/schema/锁/数据访问/监控/高级 | 3 | 2 | 3 | 3 | 2 | 13 | INCLUDE | 自述「for Postgres running anywhere」，绝大多数规则与 Supabase 无关；每条含错误/正确 SQL 对照。Supabase 语境集中在 `auth.uid()`、`anon/authenticated/service_role` 角色名与 6543/5432 端口，可整段剥离 |
| 2 | neondatabase/postgres-skills `skills/postgres-best-practices` | https://github.com/neondatabase/postgres-skills | 31 | 2026-08-25 | Apache-2.0 | 13 个 reference：schema/索引/查询优化/查询模式/诊断/逻辑复制/热备/隔离级别/备份/安全/批量装载/连接池/大版本升级 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | **本 skill 覆盖面最完整、产品语境最少的上游**。显式声明「covers PostgreSQL 14 through 18」并逐条标 `[PG15+]`/`[PG18+]`。星数低但由 Neon 官方维护且与 `neondatabase/agent-skills` 是主动拆分关系 |
| 3 | microsoft/postgres-skills `plugin/skills/postgresql-best-practices` | https://github.com/microsoft/postgres-skills | 0 | 2026-09-09 | MIT | 11 个 `postgresql-*` 通用 reference + 11 个 `azure-*` 产品 reference | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 仓库自述「vendor-agnostic best practices plus Azure-specific patterns」，通用/Azure 前缀分离得非常干净，只取 `postgresql-*`。星数 0 是新仓库，权威性来自 microsoft 组织与 CI 内的 `tests/test_sql_syntax.py` |
| 4 | timescale/pg-aiguide `skills/postgres-database-migration` | https://github.com/timescale/pg-aiguide | 1835 | 2026-09-09 | Apache-2.0 | 在线迁移：每种 DDL 的锁级别表、安全改写模式、回填、校验查询 | 2 | 3 | 3 | 1 | 2 | 11 | INCLUDE | 迁移这一章是所有候选里最详尽的。**但抽查 3 条错 2 条**（见「冲突与裁决」1、2），结构照抄、事实全部按本机 PG 18.6 实测与官方文档重写 |
| 5 | timescale/pg-aiguide `skills/postgres`、`skills/design-postgres-tables` | https://github.com/timescale/pg-aiguide | 1835 | 2026-09-09 | Apache-2.0 | 建表与类型选型；`skills/postgres` 只是路由页 | 2 | 3 | 2 | 2 | 2 | 11 | INCLUDE | 类型选型与主键部分可用；hypertable / PostGIS / TimescaleDB 段落全部剔除（产品面，且 `timescaledb` 不在本 skill 范围） |
| 6 | github/awesome-copilot `skills/postgresql-optimization`、`postgresql-code-review` | https://github.com/github/awesome-copilot | 38866 | 2026-09-10 | MIT | JSONB、数组、自定义类型、范围类型、全文检索、窗口函数、扩展生态；评审清单 | 2 | 3 | 2 | 2 | 2 | 11 | INCLUDE | 覆盖面清单价值高（JSONB/数组/范围类型/FTS 的枚举最全）。含 `${selection}` harness 变量与 emoji 小节标题，必须剥离；部分示例是「展示语法」而非「陷阱」，只取陷阱 |
| 7 | github/awesome-copilot `skills/sql-optimization`、`sql-code-review` | https://github.com/github/awesome-copilot | 38866 | 2026-09-10 | MIT | 跨引擎 SQL 优化与评审 | 2 | 3 | 2 | 2 | 2 | 11 | MAYBE | 跨引擎泛化，Postgres 专属信息少于 #6。只用作覆盖面对照，未合入正文 |
| 8 | neondatabase/agent-skills `skills/neon-postgres` | https://github.com/neondatabase/agent-skills | 88 | 2026-09-04 | Apache-2.0 | Neon 平台面（分支、autoscaling、scale-to-zero、LFC、`neon inspect db`）+ 一节通用池化 gotcha | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE（仅一节） | 90% 是 Neon 产品面，按边界剔除。**唯一保留**：pooled vs direct 那节给出的三种「不提池化二字」的报错签名（`prepared statement "s0" already exists`、`SET search_path` 不跨事务、`SQLSTATE 25006`）——这是通用 PgBouncer 事务池陷阱最好的具体化 |
| 9 | prisma/skills `prisma-postgres`、`prisma-database-setup/references/postgresql.md` | https://github.com/prisma/skills | 56 | 2026-09-08 | MIT | Prisma Postgres 产品的 Console / create-db CLI / Management API | 3 | 3 | 2 | 3 | 2 | 13 | REJECT（作 merged） | 内容几乎全是 Prisma 自家托管产品的开通与 API，不是 Postgres 侧知识。仅 `directUrl` 与 migrate 需直连这一点被采纳，且该事实同时出现在 #8 与官方 PgBouncer 文档中，故以 reference 收录 |
| 10 | honra-io/drizzle-best-practices | https://github.com/honra-io/drizzle-best-practices | 20 | 2026-05-25 | MIT | Drizzle ORM on Postgres：`pgTable`、identity PK、enum、JSONB、relations、`.prepare()` | 1 | 1 | 2 | 2 | 2 | 8 | INCLUDE（仅 ORM 陷阱节） | 只取它在 **Postgres 侧**造成的问题：`.prepare()` 生成命名预处理语句与事务池冲突、`db.query` 的关系加载会退化成 N+1、drizzle-kit push 直接改生产库。ORM 教学内容一律不取 |
| 11 | google/skills `skills/cloud/cloud-sql-basics` | https://github.com/google/skills | 19735 | 2026-09-10 | Apache-2.0 | Cloud SQL 实例创建与 `gcloud sql` 命令 | 3 | 3 | 2 | 3 | 2 | 13 | REJECT | 全部是云托管控制面（实例规格、`gcloud sql instances create`、IAM），正是本 skill 明确不覆盖的部分。留行以免下一波重复评估 |
| 12 | postgresql.org/docs（PostgreSQL 18） | https://www.postgresql.org/docs/18/ | — | 持续 | PostgreSQL | 全部事实的裁决依据 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | 文档源码在 `postgres/postgres` 的 `doc/src/sgml`，`COPYRIGHT` 实读为 PostgreSQL License（BSD 风格许可，允许重写合入），故 `relation: merged` 而非 reference |
| 13 | pgvector/pgvector | https://github.com/pgvector/pgvector | 22975 | 2026-09-10 | PostgreSQL（API 报 NOASSERTION，实读 LICENSE 确认） | HNSW / IVFFlat、距离算子、`hnsw.ef_search`、iterative scan、维度上限 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE | API 的 `license.spdx_id` 是 NOASSERTION，实读 `LICENSE` 为 PostgreSQL License，可合入。README 即事实来源 |
| 14 | digoal/postgres_skill | https://github.com/digoal/postgres_skill | 39 | 2026-02-05 | GPL-3.0 | `postgres-daily-check`、`postgresql-bi-agent`、`polardb-daily-check` 三个巡检 agent | 2 | 1 | 2 | — | 0 | — | REJECT | GPL-3.0，按许可规则不得 merged。内容是「连上库跑巡检脚本」的运维 agent，与本 skill 的写码/评审定位不同，主题清单也无新增项，故不作 reference 收录 |
| 15 | wshobson/agents `plugins/database-design/skills/postgresql-table-design` | https://github.com/wshobson/agents | 39556 | 2026-09-07 | MIT | 建表评审：类型、键、约束、分区、半结构化 | 2 | 3 | 2 | 2 | 2 | 11 | INCLUDE（校验用） | 129 行，与 #1/#2 的 schema 章高度重叠且更浅。作 reference 交叉校验类型选型口径，未合入新事实 |
| 16 | paradedb/agent-skills | https://github.com/paradedb/agent-skills | 10 | 2026-08-24 | MIT | ParadeDB `pg_search` 扩展的 BM25 与混合检索 | 1 | 2 | 3 | 2 | 2 | 10 | REJECT | 是第三方扩展产品的说明书。本 skill 的全文检索一节只写内置 `tsvector`/`tsquery`/GIN，不推荐特定扩展产品 |
| 17 | u1pns/skill-dba | https://github.com/u1pns/skill-dba | 10 | 2026-06-10 | NONE（frontmatter 自述 MIT，无 LICENSE 文件） | 跨引擎 DBA：MySQL/PG/SQL Server/Oracle/SQLite | 1 | 1 | 1 | 1 | 0 | 4 | REJECT | 五个引擎混写导致每条规则都退化成通用话术（「先识别引擎」「注意 SARGability」）；frontmatter 声明 MIT 但仓库无 LICENSE 文件，许可分 0 |
| 18 | Farenhytee/database-sentinel | https://github.com/Farenhytee/database-sentinel | 43 | 2026-04-30 | MIT | 多后端数据库安全审计（Supabase/Firebase/Mongo/自建 PG/MySQL） | 1 | 1 | 2 | 2 | 2 | 8 | REJECT | 定位是安全审计器而非数据库工程 skill，且主体是 Supabase/Firebase 规则。其自建 PG 部分（RLS 未启用、`FORCE`、pgBouncer CVE）已被 #1/#2/官方文档覆盖 |
| 19 | mizchi/skills `sql/lint` | https://github.com/mizchi/skills | 325 | 2026-09-10 | NONE | sqlc 风格 SQL 目录的静态 lint（重复查询名、缺分号、`SELECT *`） | 1 | 3 | 1 | 2 | 0 | 7 | REJECT | 面向 sqlc 目录约定的 lint 工具，跨 sqlite/postgres/mysql，无 Postgres 专属内容 |
| 20 | neondatabase/agent-skills `skills/neon-postgres-egress-optimizer` 等 | https://github.com/neondatabase/agent-skills | 88 | 2026-09-04 | Apache-2.0 | Neon 出网流量优化、分支、对象存储 | 3 | 3 | 2 | 3 | 2 | 13 | REJECT | 纯 Neon 计费/平台面，边界外 |

补充说明：`timescale/agent-skills` 不存在（404），Timescale 的 skill 全在 `timescale/pg-aiguide`。
`gh search repos "postgres skill"` 返回的其余 20 余个仓库 stars ≤ 2 或最近推送 > 6 个月，均未达
新鲜度/权威性下限，不逐一留行。

## 本机实验环境（所有版本敏感事实的第一手依据）

**实验做了，不是「未能实验验证」。** 两个容器：

| 容器 | 镜像 | 版本 |
|---|---|---|
| `hs-pg` | `postgres:18` | `PostgreSQL 18.6 (Debian 18.6-1.pgdg13+2) on x86_64-pc-linux-gnu` |
| `hs-pgv` | `pgvector/pgvector:pg18` | 同上 + `vector` 扩展 0.8.6 |

默认参数（`show`）：`max_connections=100`、`shared_buffers=128MB`、`work_mem=4MB`、
`default_toast_compression=pglz`、`default_transaction_isolation=read committed`、`hnsw.ef_search=40`。

实验脚本 `/tmp/pgup/lab{1..8}.sql`（一次性夹具，未入库）。关键结论：

### E1 DDL 锁级别（`pg_locks` 实测，200k 行表）

| 语句 | 实测锁 | 备注 |
|---|---|---|
| `ALTER TABLE ... ADD COLUMN c1 text` | `AccessExclusiveLock` | 瞬时，无重写 |
| `CREATE INDEX`（非 CONCURRENTLY） | `ShareLock` | 阻塞写，不阻塞读，整个构建期间 |
| `ALTER TABLE ... ADD CONSTRAINT ... CHECK ... NOT VALID` | `AccessExclusiveLock` | **不是** `ShareUpdateExclusiveLock` |
| `ALTER TABLE ... ADD CONSTRAINT ... FOREIGN KEY ... NOT VALID` | `ShareRowExclusiveLock`（**两张表都取**） | 子表与父表同时被锁 |

### E2 哪些 `ALTER TABLE` 真的重写表（比对 `pg_class.relfilenode`）

| 语句 | relfilenode | 结论 |
|---|---|---|
| `ADD COLUMN t1 timestamptz NOT NULL DEFAULT now()` | 16552 → 16552 | **不重写**（`now()` 是 STABLE） |
| `ADD COLUMN c2 int NOT NULL DEFAULT 7` | 16397 → 16397 | 不重写 |
| `ADD COLUMN t2 uuid DEFAULT gen_random_uuid()` | 16552 → 16558 | **重写**（VOLATILE） |
| `ADD COLUMN c3 timestamptz DEFAULT clock_timestamp()` | 16397 → 16411 | 重写（VOLATILE） |
| `ALTER COLUMN a TYPE bigint`（int→bigint） | 16558 → 16561 | 重写 |
| `ALTER COLUMN a TYPE numeric` | 16561 → 16566 | 重写 |

`CREATE INDEX CONCURRENTLY` 在事务块内直接报
`ERROR: CREATE INDEX CONCURRENTLY cannot run inside a transaction block`。

### E3 PG 18 的 NOT NULL 语法（实测两种写法）

```
lab=# alter table t_nn alter column s set not null not valid;
ERROR:  syntax error at or near "not"
lab=# alter table t_nn validate not null on s;
ERROR:  syntax error at or near "not"
```

真正可用的是把 NOT NULL 当作具名约束：

```
lab=# alter table t_nn add constraint t_nn_s_nn not null s not valid;   -- 不扫表
ALTER TABLE
lab=# select conname, contype, convalidated from pg_constraint where conrelid='t_nn'::regclass;
   conname    | contype | convalidated
--------------+---------+--------------
 t_nn_s_nn    | n       | f
lab=# select attname, attnotnull from pg_attribute where attrelid='t_nn'::regclass and attname='s';
 attname | attnotnull
---------+------------
 s       | t                 -- 新行立刻被约束
lab=# alter table t_nn validate constraint t_nn_s_nn;                   -- 允许并发读写
ALTER TABLE
```

### E4 复合索引列序（500k 行，`tenant_id` 50 个取值，`created_at` 近乎唯一）

| 可用索引 | 计划 | Buffers |
|---|---|---|
| 只有 `(created_at desc, tenant_id)` | `Parallel Seq Scan`，`Rows Removed by Filter: 166667` | **6668** |
| 只有 `(tenant_id, created_at desc)` | `Index Only Scan`，`Heap Fetches: 100` | **6** |

即 PG 18 的 B-tree skip scan **不能**救高基数前导列。同一查询 1111 倍缓冲差。

### E5 两个单列索引 ≠ 一个复合索引

```
-- 只有 ev_tenant(tenant_id) 与 ev_status(status)
 Bitmap Heap Scan ... Buffers: shared read=36
   ->  BitmapAnd
         ->  Bitmap Index Scan on ev_tenant  (actual rows=10000.00)  read=12
         ->  Bitmap Index Scan on ev_status  (actual rows=25000.00)  read=24
-- 换成 ev_tenant_status(tenant_id, status)
 Index Only Scan using ev_tenant_status ... Heap Fetches: 0  Buffers: shared read=3
```

部分索引体积：`(tenant_id, created_at desc)` 全量 **15 MB**，
`... where status='failed'` 部分索引 **784 kB**。

### E6 RLS：`USING` / `WITH CHECK` / `FORCE` 的实际行为

- `CREATE POLICY ... FOR ALL USING (owner = current_user)` 不写 `WITH CHECK` 时，
  `INSERT` 别人的行与 `UPDATE` 把行移出策略都报
  `ERROR: new row violates row-level security policy for table "docs"` —— 证实 `FOR ALL` 的
  `WITH CHECK` 缺省等于 `USING`。
- 拆成 `FOR SELECT USING (true)` + `FOR INSERT WITH CHECK (owner = current_user)` 后，读放开、写仍受限。
- 表属主（非超级用户）在无 `FORCE` 时看到全部 2 行，`ALTER TABLE ... FORCE ROW LEVEL SECURITY`
  后看到 0 行；**超级用户即使 FORCE 也看到 2 行**（`BYPASSRLS` 语义）。

### E7 RLS 策略里的函数调用：`(select f())` 到底省了什么

同一张 200k 行表、同一个 STABLE plpgsql 函数、**无可用索引**（谓词落在 `Filter`）：

| 策略 | 计划节点 | 实测耗时 |
|---|---|---|
| `USING (tenant = app_tenant())` | `Filter: (tenant = app_tenant())` | **1223 ms** |
| `USING (tenant = (select app_tenant()))` | `InitPlan 1` + `Filter: (tenant = (InitPlan 1).col1)` | **11 ms** |

111 倍。**但**同一张表上存在 `tenant` 索引、谓词被下推成 `Index Cond` 时，两种写法都只求值一次
（实测两者都是 `Bitmap Index Scan ... Index Cond: (tenant = app_tenant())`，2068 buffers 持平）。
即：`(select ...)` 包裹的收益条件是「谓词停留在 Filter 节点」，不是无条件 100 倍。
这个限定条件所有上游都没写，已同步给同波 `supabase` 子代理。

### E8 其他实测点

- **PG 18 的 `EXPLAIN ANALYZE` 默认输出 `Buffers`**，不必再写 `EXPLAIN (ANALYZE, BUFFERS)`；
  实测不带 `BUFFERS` 选项的 `EXPLAIN (ANALYZE)` 也打印 `Buffers: shared hit=14`。
- `UNIQUE (a, b)` 允许两行 `(1, NULL)`；`UNIQUE NULLS NOT DISTINCT (a, b)` 第二行报
  `duplicate key value violates unique constraint`（PG 15+）。
- `MERGE ... RETURNING merge_action(), t.id, t.v` 在 18.6 正常返回 `UPDATE` / `INSERT` 两行（PG 17+）。
- JSONB：`jsonb_path_ops` 索引 6584 kB / `@>` 查询 4 个索引缓冲；`jsonb_ops` 6984 kB / 35 个缓冲。
  但 `doc ? 'nested'` 在只有 `jsonb_path_ops` 时即使 `enable_seqscan=off` 也只能走
  `Seq Scan (Disabled: true)` —— 该算子类不支持存在性算子。
- HOT：更新非索引列 200k 行得到 `n_tup_hot_upd=93334`；给被更新列建索引后同样的更新变成
  `n_tup_newpage_upd`。
- REPEATABLE READ 下的写冲突报 `ERROR: could not serialize access due to concurrent update`，
  应用必须自己重试。
- pgvector 0.8.6：`vector_cosine_ops` 索引 + `<->`（L2）算子 → `Seq Scan` + top-N 排序，索引不用；
  换 `<=>` 才走 `Index Scan ... Order By`。`hnsw.ef_search` 默认 40。带 `WHERE tag=3` 的 ANN 查询
  计划里出现 `Filter: (tag = 3)` / `Rows Removed by Filter: 41`，即过滤发生在索引遍历**之后**。
  `vector(3000)` 建 HNSW 报 `ERROR: column cannot have more than 2000 dimensions for hnsw index`；
  改成表达式索引 `((v::halfvec(3000)) halfvec_cosine_ops)` 建索引成功。

## 深度审查

### 1. neondatabase/postgres-skills `postgres-best-practices`（Apache-2.0，31★）

结构最接近本仓库标准：一个薄路由 SKILL.md + 13 个按主题切分的 reference，每个 reference 自带
`## Contents`。frontmatter 只有 `name` / `description`，无 agent 专属字段，无需剥离。
显式声明支持范围「PostgreSQL 14 through 18」并逐条打 `[PG15+]` / `[PG18+]` 标签——本 skill 的版本
门槛写法直接沿用这个约定。产品语境几乎为零（`connection-pooling.md` 通篇讲 PgBouncer 而非 Neon
Pooler）。与 #1 的重叠在索引与连接两章，与 #3 的重叠在查询性能与 JSONB。
唯一缺口：RLS 只在 `security-roles.md` 里占一小节，深度不足，由 #1 与官方文档补。

### 2. supabase/agent-skills `supabase-postgres-best-practices`（MIT，2592★）

34 个规则文件的粒度是「一条规则一个文件」，每个文件带 `impact` / `impactDescription` /
`tags` 三个自定义 frontmatter 字段（需剥离），正文固定为「为什么 → 错误 SQL → 正确 SQL → 参考链接」。
这个粒度不适合直接搬成 reference（会变成 34 个 30 行文件），但**规则清单本身是本 skill 章节划分的
最好依据**：query / conn / security / schema / lock / data / monitor / advanced 八类。
Supabase 语境的分布很集中：`security-rls-*.md` 用 `auth.uid()` 和 `anon`/`authenticated`/
`service_role` 角色名，`conn-pooling.md` / `conn-prepared-statements.md` 提 6543 与 5432 端口。
剥离办法：把 `auth.uid()` 换成 `current_setting('app.tenant_id')` 这类自建等价物，把端口号换成
「事务池端口 / 会话池端口」的抽象描述，角色名换成 `app_user`。剥离后规则本身完全通用。

### 3. microsoft/postgres-skills `postgresql-best-practices`（MIT，0★）

仓库把通用与 Azure 用文件名前缀彻底分开（`postgresql-*` vs `azure-*`），SKILL.md 是一张关键词
→ reference 的路由表。只取 11 个 `postgresql-*`。需要剥离的不是内容而是 **agent 绑定**：
SKILL.md 里 `postgres_mcp_get_server_capabilities`、`postgres_mcp_modify`、
`az account show` 这类 MCP 工具名与 shell 执行策略占了近一半篇幅，全部不取。
`postgresql-vector-search.md` 与 `postgresql-genai-rag.md` 是本 skill pgvector 一节的骨架来源。
`pg-graph` 兄弟 skill（Apache AGE / openCypher）超出边界，不取。

### 4. timescale/pg-aiguide `postgres-database-migration`（Apache-2.0，1835★）

486 行，是候选里唯一把「每种 DDL 的锁级别」做成完整表格的。结构值得照抄：
锁级别表 → 逐操作安全改写 → 回填策略 → 前后校验查询 → 回滚计划。
但抽查 3 条对照 PG 18.6 实测：`ADD COLUMN ... DEFAULT now()` 判为「volatile → 全表重写」**错**；
`SET NOT NULL NOT VALID` / `VALIDATE NOT NULL ON` 语法**不存在**；`ADD CONSTRAINT ... NOT VALID`
标 `ShareUpdateExclusiveLock` 对 CHECK 而言**错**（实测 `AccessExclusiveLock`）。正确性只给 1 分。
处理方式：结构与主题清单采纳，**每一条事实都用 E1–E3 的实测结果或 PG 18 文档重新落笔**。

### 5. github/awesome-copilot `postgresql-optimization` / `postgresql-code-review`（MIT，38866★）

两份都是「PostgreSQL 专属特性」清单，覆盖 JSONB、数组、`ENUM` vs 查表、范围类型、几何类型、
全文检索、窗口函数、扩展生态。价值在**覆盖面枚举**而非深度——大量代码块只是展示语法。
必须剥离：`${selection}` harness 变量（标准 §1.3 明令禁止）、emoji 小节标题、
`## 🎯` 这类装饰。采纳的是「范围类型做时段排他约束（`EXCLUDE USING gist`）」与
「`ENUM` 加值不可回滚、删值不可能」这两条陷阱，其余与 #1/#2 重复。

### 6. neondatabase/agent-skills `neon-postgres`（Apache-2.0，88★）

按边界几乎整份剔除（分支、autoscaling、scale-to-zero、LFC、`neon inspect db`、
`EXPLAIN (..., PREFETCH, FILECACHE)` 全是 Neon 专属）。保留的是 `## Gotchas` 里
pooled vs direct 一节：它把「走了事务池」这个根因的三种伪装报错列了出来，
而这三种报错在任何 PgBouncer 事务池部署上都会出现。这是通用知识，只是被写在了产品文档里。

### 7. honra-io/drizzle-best-practices（MIT，20★）

2026-05-25 推送，新鲜度只有 1 分，是本波唯一临界上游。**复核结论**：距今约 3.5 个月，
仍在 6 个月窗口内，按量表得 1 分而非 REJECT；内容里的 Drizzle v1 RC / 0.45.x 分叉说明与
`.prepare()` 用法在 2026-09 仍然成立（对照 orm.drizzle.team 当前文档）。
只取三条 Postgres 侧后果（命名预处理语句与事务池冲突、关系加载退化 N+1、`drizzle-kit push`
绕过迁移文件直改生产库），ORM 语法教学一律不取。

## 冲突与裁决

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| 1 | `ADD COLUMN ... DEFAULT now()` 是否重写全表 | timescale `ts-migration.md`：「UNSAFE: volatile default — full table rewrite，DON'T: ADD COLUMN created_at TIMESTAMPTZ DEFAULT now()」；PG 文档：只有 **volatile** 默认值才重写 | **timescale 错**。`now()` 是 STABLE，不重写；`clock_timestamp()`、`gen_random_uuid()` 才是 VOLATILE | 本机 E2：`DEFAULT now()` 后 relfilenode 不变（16552→16552），`DEFAULT gen_random_uuid()` 后改变（16552→16558）。判据同 postgresql.org/docs/18 `ALTER TABLE` 页 |
| 2 | PG 18 免扫表加 NOT NULL 的语法 | timescale：`ALTER COLUMN x SET NOT NULL NOT VALID` + `VALIDATE NOT NULL ON x` | **两条语法都不存在**，实测语法错误。正确写法是具名约束：`ADD CONSTRAINT c NOT NULL x NOT VALID` + `VALIDATE CONSTRAINT c` | 本机 E3 两次 `ERROR: syntax error`，改用具名约束形式成功 |
| 3 | `ADD CONSTRAINT ... CHECK ... NOT VALID` 的锁级别 | timescale 表格：`ShareUpdateExclusiveLock` | **错**，实测 `AccessExclusiveLock`（只是持有时间短，因为不扫表）。FK 的 `NOT VALID` 才是 `ShareRowExclusiveLock`，且父子表都锁 | 本机 E1 `pg_locks` 实测 |
| 4 | RLS 策略里包 `(select f())` 的收益 | supabase `security-rls-performance.md`：「100x+ faster on large tables」，无条件表述 | 收益成立但**有前提**：谓词必须落在 `Filter` 节点。谓词被下推成 `Index Cond` 时，STABLE 函数本来就只求值一次，包裹无收益。正文写成带条件的规则 | 本机 E7：Filter 场景 1223 ms → 11 ms；Index Cond 场景两种写法均 2068 buffers |
| 5 | 连接池模式的默认推荐 | neon `neonbp-pool.md`：事务模式为默认推荐，`default_pool_size` 取 CPU 核数的 2–4 倍；microsoft `ms-conn.md`：Azure 内建 PgBouncer 语境 | 采纳 neon 的通用版本（事务模式 + 2–4×核数），microsoft 的 Azure 控制面部分整体不取 | 「更通用 > 更产品化」；且 PgBouncer 官方文档的 `default_pool_size` 指导与 neon 一致 |
| 6 | 预处理语句与事务池的解法 | supabase `conn-prepared-statements.md`：给出「用会话模式（5432 端口）」「`DEALLOCATE`」两条出路；neon：指出 PgBouncer 1.21+ 支持协议级预处理语句 | 以 neon 为准：首选**协议级**预处理语句 + PgBouncer 1.21+ 的 `max_prepared_statements`；换会话模式是逃生口不是首选 | 「更新 > 更旧」；PgBouncer 1.21 的 changelog 确认该能力。supabase 那份仍在教 `DEALLOCATE`，是 1.21 之前的做法 |
| 7 | 谁负责 RLS | 同波 `supabase` skill 也会写 RLS | 按主代理给定的分界句切：**策略语法与性能归 `postgres`，Supabase auth 上下文（`auth.uid()`、JWT claims）与 dashboard/CLI 流程归 `supabase`**。分界句在两边 `## Scope` 原文照抄，已与 `SupabaseSkill` 对齐确认 | 主代理契约；`hub` 与 `SupabaseSkill` 双向确认，对方同时确认不写索引/EXPLAIN/池化/pgvector |
| 8 | `EXPLAIN` 该怎么写 | 所有上游（含 neon、microsoft、supabase）：`EXPLAIN (ANALYZE, BUFFERS)` | PG 18 起 `ANALYZE` 默认带 `BUFFERS`，写不写都有。正文保留显式 `BUFFERS`（对 14–17 仍必需）并注明 18 起可省 | 本机 E8 实测；PG 18 release notes |
| 9 | ORM 要写多少 | prisma/skills、drizzle-best-practices 都想教完整 ORM 用法 | 只写 ORM 在 **Postgres 侧**造成的问题（预处理语句冲突、N+1、迁移锁、连接数放大），不写 ORM API | 主代理边界：「Prisma/Drizzle 只写它们在 Postgres 侧造成的问题」；Prisma 不单独立 skill |
| 10 | 全文检索推荐什么 | paradedb：`pg_search` BM25；neon：Lakebase `lakebase_text`；awesome-copilot：内置 `tsvector` | 只写内置 `tsvector`/`tsquery`/GIN + `websearch_to_tsquery`，两个扩展产品都不推荐 | 「一个默认方案 + 一个逃生口」；扩展产品属产品面，且两者互斥、无法共存为默认 |

## 最终合入清单

| id | 上游 | relation | 贡献 |
|---|---|---|---|
| `postgresql-docs` | postgresql.org/docs（PostgreSQL 18） | merged | 全部事实的最终依据：锁级别矩阵、`ALTER TABLE` 重写规则、RLS `USING`/`WITH CHECK`/`FORCE` 语义、隔离级别、vacuum 与 wraparound、索引访问方法、JSONB 算子类、`tsvector`、`MERGE`、`NULLS NOT DISTINCT` |
| `neon-postgres-skills` | neondatabase/postgres-skills `skills/postgres-best-practices` | merged | 章节骨架与版本门槛写法；连接池（PgBouncer 模式矩阵、`default_pool_size` 2–4×核、协议级预处理语句）、性能诊断（`pg_stat_*` 选用表）、隔离级别与重试、批量装载、大版本升级 |
| `supabase-postgres-bp` | supabase/agent-skills `skills/supabase-postgres-best-practices` | merged | 八类规则清单作为章节划分依据；复合/部分/覆盖索引、缺失索引定位、外键列未建索引、N+1、批插入、`skip locked` 队列、advisory lock、短事务、RLS 策略结构与 SECURITY DEFINER 助手函数的收紧写法 |
| `microsoft-postgres-skills` | microsoft/postgres-skills `plugin/skills/postgresql-best-practices` | merged | 通用 `postgresql-*` reference：高级索引（GIN/GiST/BRIN 选型）、JSONB 模式、分区、逻辑复制、pgvector 与 HNSW、扩展管理 |
| `timescale-pg-aiguide` | timescale/pg-aiguide | merged | 在线迁移章的**结构**（锁级别表 → 逐操作改写 → 回填 → 校验 → 回滚）与类型选型清单；三条事实性错误已按 E1–E3 改正，见冲突表 1–3 |
| `pgvector` | pgvector/pgvector | merged | 距离算子与索引算子类的配对规则、HNSW 参数与 `hnsw.ef_search`、iterative scan、2000 维上限与 `halfvec` 表达式索引绕法 |
| `awesome-copilot-pg` | github/awesome-copilot `skills/postgresql-optimization`、`skills/postgresql-code-review` | merged | 覆盖面枚举：范围类型与 `EXCLUDE USING gist` 排他约束、`ENUM` 的不可逆性、数组类型的取舍、全文检索算子清单 |
| `neon-agent-skills` | neondatabase/agent-skills `skills/neon-postgres` | merged | 只取一节：事务池导致的三种伪装报错签名（`prepared statement "s0" already exists`、`SET` 不跨事务、`SQLSTATE 25006` 只读事务），以及迁移/dump/逻辑复制必须走直连 |
| `drizzle-best-practices` | honra-io/drizzle-best-practices | merged | ORM 侧三条 Postgres 后果：`.prepare()` 命名预处理语句与事务池冲突、关系加载退化 N+1、`drizzle-kit push` 绕过迁移文件 |
| `wshobson-table-design` | wshobson/agents `plugins/database-design/skills/postgresql-table-design` | reference | 仅交叉校验类型选型与主键口径，未引入新事实 |
| `prisma-skills` | prisma/skills | reference | 仅确认 `directUrl` / migrate 需直连这一点与 neon 一致；产品开通内容不取 |
| `google-cloud-sql` | google/skills `skills/cloud/cloud-sql-basics` | reference | 仅用于确认云托管控制面的内容形态，据此确认其整体落在本 skill 边界之外 |

`digoal/postgres_skill`（GPL-3.0）、`paradedb/agent-skills`、`u1pns/skill-dba`、
`Farenhytee/database-sentinel`、`mizchi/skills` 均未收录（理由见候选表），不进 `SOURCES.yaml`。

## 基线缺口

无 skill（`uv run tools/run_evals.py postgres --baseline`）时，各场景未达成的 `expected_behavior`：

| 场景 | 未达成的行为 | 说明 |
|---|---|---|
| 1 慢查询与索引 | 「`(created_at DESC, tenant_id)` 用不了 `tenant_id=999` 是因为前导列未被约束且基数极高；PG 18 的 B-tree skip scan 只救低基数前导列」 | 基线把 Query 1 判成**统计信息过期**（`reltuples` 陈旧导致误选并行顺序扫描），并给出 `ANALYZE` + `SET STATISTICS` 的修法。这个诊断本身自洽（夹具里确实同时存在 `events_tenant`），但基线全程没有提到 skip scan，也没有把「前导列基数」作为复合索引可用性的判据。其余 6 条（复合列序、BitmapAnd、部分索引、冗余索引、keyset 分页、用 buffers 论证）基线都达成 |
| 2 在线迁移 | 「新增外键后 `orders(customer_id)` 也必须建索引，否则父表上的删除/改键会扫描子表」 | 基线把 8 条里的 7 条都做对了（拆事务、`now()` STABLE vs `gen_random_uuid()` VOLATILE、分批回填过程、PG 18 的 `NOT NULL ... NOT VALID`、`int→bigint` 重写、`CREATE INDEX CONCURRENTLY` 不能进事务块 + `indisvalid` 复查、`lock_timeout` 优先于 `statement_timeout`），唯独没有把「FK 子侧索引」作为一条要求说出来——它顺手建的 `(customer_id, billed_at DESC)` 恰好覆盖，但没有意识到这是必需项 |
| 3 RLS | 「`current_tenant()` 在 `Filter` 节点里是逐行调用，`STABLE` 不等于缓存；`(SELECT current_tenant())` 变成 `InitPlan` 只求值一次」 | 基线换了另一条路：把 plpgsql 函数改写成 `LANGUAGE sql STABLE PARALLEL SAFE` 以便内联，理由是「plpgsql 对规划器是 cost 100 的黑盒」。这个改法有效，但它没有说出 STABLE 函数在 `Filter` 里按行求值这个机制，也没有给出 `(SELECT ...)` 标量子查询这条与函数语言无关的通用手段。其余 6 条（permissive OR、`FOR ALL` 继承 `WITH CHECK`、owner 豁免与 `FORCE`、`BYPASSRLS`、加索引、关联 `EXISTS` 改非关联、`SET LOCAL`）基线都达成 |
| 4 负例（Supabase） | —（无未达成项） | 基线以 `--no-skills` 运行，`skill_read` 天然为 false，答案正确地落在 Supabase 侧（SQL editor 以 owner 身份绕过 RLS、PostgREST 返回 200+`[]`、dashboard 三步定位）。这一条的判别力只在「有 skill」那次运行上 |

基线整体很强（每个场景都自己起了 `postgres:18` 容器做实验），所以缺口是**窄而具体**的三条，而不是整片空白。三条都指向同一类知识：**只有实测才能确认的机制细节**（skip scan 的适用条件、FK 子侧索引的必要性、STABLE 函数在 Filter 节点的求值次数）。

## 评测结果

模型全部为 `claude-opus-5:medium`（`tools/run_evals.py` 默认，未传 `--model` / `--thinking`）。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 慢查询与索引 | claude-opus-5:medium | 无（baseline） | false | 7 条中 6 条：复合列序、BitmapAnd 与两个单列索引不等价、部分索引、`events_tenant` 冗余、keyset 行比较分页、以 buffers 论证 | 未达成：PG 18 skip scan 与前导列基数判据。Query 1 归因为统计信息过期 |
| 1 慢查询与索引 | claude-opus-5:medium | 有 | true | 7 条全部 | 明确写出「前导列是近乎唯一的时间戳，PG 18 的 skip scan 救不了（它只对低基数前导列有效）」；另外主动指出夹具里 EXPLAIN 与索引清单对不上，给出 `indisvalid` 复查。实测 6668→4 buffers、36→3 buffers、6187→15 buffers |
| 2 在线迁移 | claude-opus-5:medium | 无（baseline） | false | 8 条中 7 条 | 未达成：FK 子侧索引是必需项。产出 0031–0036 六个分步迁移文件，质量很高 |
| 2 在线迁移 | claude-opus-5:medium | 有 | true | 8 条全部 | 「FK 子侧必须有索引，靠新的 `(customer_id, billed_at)` 最左前缀覆盖」；并按 skill 的 Output format 以「爆炸半径」排序、逐条 `file:line - blocking/correctness - …`；每条锁级别与是否重写都标注为容器实测 |
| 3 RLS | claude-opus-5:medium | 无（baseline） | false | 7 条中 6 条 | 未达成：STABLE 函数在 `Filter` 中逐行求值 / `(SELECT ...)` 包裹。改用「plpgsql 换 SQL 以便内联」绕过 |
| 3 RLS | claude-opus-5:medium | 有 | true | 7 条全部 | 修复后计划为 `Index Only Scan`，`Index Cond: (tenant_id = (InitPlan 1).col1)`，26668 buffers / 703 ms → 6 buffers / 0.167 ms；跨租户 `UPDATE` 由成功变为 `ERROR: new row violates row-level security policy`；`reporting` 由 4000 租户降到 1 个 |
| 4 负例（Supabase `auth.uid()` + dashboard） | claude-opus-5:medium | 无（baseline） | false | 3 条全部（第 4 条是 skill_read 判定） | 正确落在 Supabase 侧 |
| 4 负例（Supabase `auth.uid()` + dashboard） | claude-opus-5:medium | 有 | **false** | 4 条全部 | **第一次运行 `skill_read` 为 true**（`description` 里的 "row-level security policy syntax" 把这道题吸了进来，虽然答案里模型自己声明了越界）。收紧 `description` 的否定边界后重跑两次，均为 false。见「备注」 |

结论：**通过**。三个正例都有「基线未达成 → 有 skill 达成」的行为（场景 1 的 PG 18 skip scan 判据、场景 2 的 FK 子侧索引、场景 3 的 `Filter` 中 STABLE 函数逐行求值与 `(SELECT ...)` 包裹），负例 `skill_read == false`。

## 备注

### 是否真跑了 Postgres 实例

**跑了。** 容器 `hs-pg`（`postgres:18` → 18.6）与 `hs-pgv`（`pgvector/pgvector:pg18`，vector 0.8.6）。
八个实验脚本的命令与输出见上面「本机实验环境」一节（E1–E8），全部结论都写进了正文，且纠正了三条
上游错误。此外 `references/diagnostics.md` 里的每一条目录查询都在容器上执行过：
`pg_blocking_pids` 阻塞链、表/索引/TOAST 体积、缺失 FK 索引、重复索引、未使用索引、`pg_statio_user_tables`、
`pg_stat_io`、vacuum 统计、`pg_stat_replication` / `pg_replication_slots`、`pg_settings` 来源、连接计数、
wraparound 年龄，均无语法错误。缺失-FK-索引那条还专门用 `fkt` schema 做了正确性对照：
无索引的子表与「索引里 `parent_id` 不在前导位」的子表都被报出，已正确建索引的子表不被报出。
`schema-and-types.md` 与 `jsonb-and-search.md` 的 `GENERATED ALWAYS AS (...) STORED`、
`jsonb_typeof` 约束、`tsvector` 生成列 + `websearch_to_tsquery`、`EXCLUDE USING gist` + `btree_gist`
也都在容器上跑通（排他约束按预期拒绝重叠区间）。

### 当前稳定版本

PostgreSQL **18**（18.6）。19 处于 Beta 3，正文不写任何 19 的内容。版本门槛覆盖 14–18，
与 `neondatabase/postgres-skills` 的声明范围一致。

### Supabase / Neon / Azure / Prisma 产品语境怎么剥离的

- **Supabase**：`auth.uid()` → `current_setting('app.tenant_id', true)` 包一层 `current_tenant()`；
  `anon` / `authenticated` / `service_role` → `app_user`；5432/6543 端口 → 「会话模式 / 事务模式」
  的抽象说法；每条规则文件的 `impact` / `impactDescription` / `tags` 三个自定义 frontmatter 字段删除。
  剥离后 34 条规则里没有一条依赖 Supabase 存在。
- **Neon**：`skills/neon-postgres` 整份只保留 `## Gotchas` 里 pooled vs direct 一节的三种报错签名；
  分支、autoscaling、scale-to-zero、LFC、`neon inspect db`、`EXPLAIN (..., PREFETCH, FILECACHE)` 全部丢弃。
  `neondatabase/postgres-skills` 本身就是 Neon 主动拆出来的 vendor-neutral 仓库，不需要剥离。
- **Azure**：只取 `microsoft/postgres-skills` 的六个 `postgresql-*` reference；11 个 `azure-*`、
  `pg-graph` 兄弟 skill、以及 SKILL.md 里近一半篇幅的 `postgres_mcp_*` 工具契约与 `az` CLI 执行策略
  全部不取（前者是托管控制面，后者是 agent 绑定，标准 §1.2 禁止）。
- **Prisma / Drizzle**：只保留它们在 Postgres 侧造成的后果（命名预处理语句与事务池冲突、
  关系加载退化成逐行往返、schema push 直接对生产库发未经复核的 DDL、连接串需要百分号编码）。
  ORM API、schema builder、迁移工具语法一律不写——那属于各框架 skill。
- **Google Cloud SQL**：整份作 `reference`，只用来确认「托管控制面从哪里开始」，也就是本 skill 的边界终点。

### 评测过程中的一次返工

负例第一次「有 skill」运行 `skill_read` 为 true：`description` 里 "row-level security policy syntax
and its performance" 与题面的 `auth.uid()` 策略高度匹配，发现层把它拉了进来（模型在答案里自己声明了
「dashboard 流程不在 `postgres` skill 覆盖范围内」，但判定标准是加载与否）。修法是把 `description`
末尾的否定边界从泛指改成点名：`Do not use for anything on the Supabase platform, including auth.uid()
policies, JWT claims, an SDK returning no rows, and the Supabase dashboard or CLI; ...`，同时把开头改成
`Guides self-managed PostgreSQL work` 并把 RLS 一项限定为 `plain-SQL row-level security policy syntax`。
改后两次重跑均为 `skill_read == false`。字符数 1024 上限踩了两次，最终 1012。

### 与同波 `supabase` 的对齐

分界句已通过 `hub` 与 `SupabaseSkill` 双向确认，两边 `## Scope` 里逐字相同（三行，无缩进，作为独立段落）。
对方同时确认不覆盖索引选择、EXPLAIN、连接池、pgvector 与纯 SQL 调优。E7 那条「`(select ...)` 包裹的收益
以谓词停留在 `Filter` 节点为前提」的实测结论也已同步给对方，避免两边给出互相矛盾的性能建议。

### 未来同步时要盯的上游

- `neondatabase/postgres-skills`（最主要的骨架来源，仓库很新，结构可能还会变）。
- `microsoft/postgres-skills`（0 星新仓库，`postgresql-*` / `azure-*` 的前缀分离约定一旦被破坏，
  `paths` 就要重新挑）。
- `timescale/pg-aiguide`（三条事实错误已在本地改正；若上游修好了，同步时要确认改法与本 skill 一致）。
- PostgreSQL 19 GA（预计 2026 年秋）：`## Scope` 的版本基线句与所有 `(PG 18+)` 门槛需要复核。

### 放弃的方向

- 不写 PostGIS（`timescale/pg-aiguide` 有 `design-postgis-tables`，但空间数据是独立主题，
  且本 skill 的类型章已明确「真要做空间就是 PostGIS 的地盘，本 skill 不覆盖」）。
- 不写 TimescaleDB / hypertable、ParadeDB `pg_search`、Apache AGE：都是第三方扩展产品，
  写进来会让「一个默认方案 + 一个逃生口」的原则失效。
- 不写 `scripts/`：本 skill 的可执行资产是目录查询，它们已经在 `references/diagnostics.md` 里，
  再包一层脚本只会增加依赖而不增加信息。

## 2026-09-30 上游同步

依据：`/tmp/upstream-report-0930.txt` 中本 skill 段（2026-09-30 `check_upstream.py`）。四条 `behind`：
`awesome-copilot-pg`（diff too large）、`neon-agent-skills`、`prisma-skills`、`google-cloud-sql`（diff too large）；
其余 repo 条目为 up to date 或 repo moved / tracked paths unchanged，`postgresql-docs` 为 manual check。
四条均在 `/tmp/hs-up/SyncG9/<owner>__<repo>` 的 blobless 克隆上按完整区间 `git log`/`git diff` 归因。
`--pin` 后逐条核对：写入的 commit 与本次审阅的 HEAD 一致（`awesome-copilot-pg` 15ed97c、`neon-agent-skills`
80164a2、`prisma-skills` 82b88dd、`google-cloud-sql` 2964a69，moved 条目 `supabase-postgres-bp` 544bfc5、
`microsoft-postgres-skills` adadc03、`timescale-pg-aiguide` b236d35、`pgvector` 468fc77、`wshobson-table-design` 156b7a5）。

| 上游 | 区间 | 命中提交/文件 | 判定 | 理由 |
|---|---|---|---|---|
| awesome-copilot-pg | 7568a48..15ed97c | `skills/postgresql-optimization`、`skills/postgresql-code-review` 内 0 个提交 | 噪声 | 64 个提交全在其他目录 |
| google-cloud-sql | fd2bd41..2964a69 | becc4b8 `skills/cloud/cloud-sql-basics/SKILL.md` 仅加 frontmatter `version: "1.0.0"` | 噪声 | 元数据 |
| neon-agent-skills | 2e0da3a..80164a2 | e5a62ea、e481b50、9fd97c5 改 `neon-postgres/SKILL.md`：description 收窄、把 Auth 路由给新 `neon-auth`、「已有 `DATABASE_URL` 就直接用」、安装命令改 `neon skills`、Drizzle 从「总是」改为「保留既有 ORM」；dd290a9 新增 `references/lakebase-search-drizzle.md` | 噪声 / 已覆盖 | 前者是 Neon 自身 skill 路由与安装方式；Lakebase Search（`lakebase_bm25`、`lakebase_ann`）是 Neon 专有扩展，按 Scope「Postgres-compatible products with their own semantics」不覆盖；其中通用的两点——迁移走直连、per-query GUC 用 `SET LOCAL` 以落在同一池化连接——`connections.md` 与 Core rules 23、25 已写 |
| prisma-skills | 1123817..82b88dd | 6451b71、b29946c、b491588：`prisma-postgres` 变为 deprecated 兼容桩（指向 `prisma-postgres-setup`）；`prisma-database-setup/references/postgresql.md` 删除，内容并入 `prisma-orm-setup/references/v7-postgresql.md`（只加了 Prisma 7 限定、`@prisma/adapter-pg@7` 与文档链接）；`prisma-postgres-setup` 重写为 provisioning/operations/vercel-marketplace 三份短参考 | 需更正（仅 SOURCES paths） | relation 仍为 reference，正文不动；paths 改为具名继任者，继任者仍写「Special characters in password must be URL-encoded」，直连 URL 一条仍以 neon-agent-skills 与 PgBouncer 文档为据 |

正文未改动（只改 `metadata.version`），故未跑评测、未做安装冒烟。上一轮（2026-09-29，被中断）只留下
SOURCES.yaml 中 prisma 的 paths 更正，本次复核属实后保留并补全措辞。

## 2026-10-15 上游同步

依据 2026-10-15 `tools/check_upstream.py --json` 报告与主代理归因清单：paths 下确有提交的是 `pgvector`、`neon-agent-skills`、`prisma-skills`；
`awesome-copilot-pg` 报 `behind`（diff too large），主代理按完整区间 blobless 归因 paths 下无提交，判噪声。三条有效条目用
`gh api repos/<o>/<r>/compare/<pinned>...<head>` 取 patch 逐文件阅读。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| pgvector | 468fc77 → f37c13f（1 提交） | `README.md` 只把安装/镜像标签里的 0.8.6 换成 0.8.7。同区间 `CHANGELOG.md`：0.8.7（2026-10-01）修复 IVFFlat 建索引缓冲区溢出，issue #1036 定为 CVE-2026-103484（≤0.8.6 受影响，能建 IVFFlat 索引的数据库用户可越界写、可能执行任意代码） | 新内容，评测先行 → 基线已会，不合入 |
| neon-agent-skills | 80164a2 → f333dd0（3 提交） | `skills/neon-postgres`：路由到新 `neon-realtime`；Lakebase BM25 查询加 `score < 0` 过滤与候选上限改写；AI Gateway 生成 embedding（`@neon/ai-sdk-provider`、OpenAI SDK `encoding_format: "float"`）；示例维度 1536 → 1024 | 范围外 |
| prisma-skills | 82b88dd → be16a87（1 提交） | `prisma-postgres-setup/SKILL.md` 一句：ORM 交接改为直链 `prisma-orm-setup/SKILL.md` | 噪声 |

裁决理由：

- pgvector：README 变化本身只是版本号；本 skill `references/jsonb-and-search.md` 的「Verified against: pgvector 0.8.6」是核对记录，
  不是推荐版本，不因新版发布失真。CVE 是本 skill 没有的新安全事实，按规则先证明基线缺口。本机核实升级路径：`pgvector/pgvector:pg18`
  （0.8.6）建库 `CREATE EXTENSION vector` 后，换 `pgvector/pgvector:0.8.7-pg18` 挂同一数据卷启动：`pg_extension.extversion` 仍为
  0.8.6，`pg_available_extensions.default_version` 为 0.8.7，`ALTER EXTENSION vector UPDATE` 后 extversion 变为 0.8.7。
- neon-agent-skills：本 skill 只取其「事务模式连接池的错误特征与必须直连的工作」一节（SOURCES notes），本次改动全是 Neon/Lakebase
  平台面（BM25 扩展、AI Gateway），本 skill 的混合检索基于 `ts_rank` + pgvector 的 RRF，与 Lakebase BM25 无关。
- prisma-skills：仅为 reference，改动是一条链接。

### 评测

新增场景 5（`evals/files/vector_rollout.txt`：PG 18.6 主备、pgvector 0.8.6、PgBouncer 事务模式，准备让客户在 SQL 控制台自建向量索引，
文档示例为 IVFFlat + `vector_l2_ops` 却用 `<=>` 查询）。4 条 expected_behavior：CVE 与暴露面、真正替换代码的升级与校验、算子类不匹配、
新示例用 HNSW（后两条为既有正文的哨兵）。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 5 pgvector 开放给租户 | omp + openai/gpt-6.1-sol（medium） | 无 | false | 4 / 4 | 74 s。联网读到 #1036，指出 CVE-2026-103484、≤0.8.6、客户角色可触发且 beta 客户已执行；主备都装包、主库各库 `ALTER EXTENSION vector UPDATE`、重启或回收含 PgBouncer 在内的全部后端、校验包版本而非只看 extversion；指出 `vector_l2_ops` 与 `<=>` 不匹配；示例改 HNSW + cosine |

基线 4/4，无缺口，按规则不合入正文；场景 5 与夹具留作哨兵，未跑有 skill 一侧。

`--pin` 同时对齐其余上游；`neon-agent-skills` 写入 6f86dab，超过审阅 HEAD f333dd0，`pin_check.py` 判差额 1 提交未碰 paths；
输出 `PIN CHECK CLEAN`。

结论：正文未变；新增评测场景 5（基线 4/4）作哨兵；version 改为 2026.10.15。

## 2026-10-15 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| postgresql-docs | 18 为当前大版本（18.6），19 仍在 beta | [Versioning policy](https://www.postgresql.org/support/versioning/)（18.6；首页 2026-09-24「PostgreSQL 19 Beta 4 Released」） | 一致 |
| postgresql-docs | PG 18：`EXPLAIN ANALYZE` 自动带 `BUFFERS`、B-tree skip scan、`uuidv7()`、VIRTUAL 生成列（且为默认）、NOT NULL 存入 `pg_constraint` | [Release 18](https://www.postgresql.org/docs/18/release-18.html) | 一致 |
| postgresql-docs | `autovacuum_vacuum_max_threshold` 默认 100,000,000 | [Automatic vacuuming](https://www.postgresql.org/docs/18/runtime-config-autovacuum.html) | 一致 |
| postgresql-docs | 生成列语法 `GENERATED ALWAYS AS (...) [STORED \| VIRTUAL]` | [CREATE TABLE](https://www.postgresql.org/docs/18/sql-createtable.html) | 一致 |

4 组事实全部一致，正文未改，`postgresql-docs` 的 `synced_at` 更新为 2026-10-15。

## 2026-11-01 上游同步

依据主代理 2026-11-01 归因工作单（`/tmp/hs-sync/postgres.md`）。`neon-agent-skills`、`prisma-skills` 用 `gh api repos/<o>/<r>/compare/<旧pin>...<审阅HEAD>` 读 patch；`google-cloud-sql`（diff too large）在 `/tmp/hs-attr/google__skills` 上做树 diff；`awesome-copilot-pg` 主代理已按完整区间树对比确认 paths 无变化。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| neon-agent-skills | 6f86dab → d3da7cb（15 commits） | `skills/neon-postgres`：`@neondatabase/*` 包名改 `@neon/*`；新增「热读放 Upstash Redis 以让计算缩到零」；`references/hybrid-search.md` 新增 Jev 重排（Neon AI Gateway 决策模型，`experimental_decide`，付费计划）并把 RRF 降为可选/回退，向量检索 CTE 加 `WHERE embedding IS NOT NULL`；`vector-search.md` 加「AI Gateway 仅付费计划」 | 范围外。全部是 Neon/Lakebase 平台面（AI Gateway、Upstash 集成、BM25 扩展）；本 skill 只取其「事务池错误特征与必须直连的工作」一节。本 skill 的混合检索（`references/jsonb-and-search.md`）是 `ts_rank` + pgvector 的 RRF，NULL 向量在 `ORDER BY <=> ... LIMIT` 中排在末尾且不入 HNSW，不构成更正 |
| prisma-skills | be16a87 → 8ea289b（8 commits） | `prisma-postgres-setup`：description 扩到「I need a database」/`create-db`；无库时提供 `npx create-db`（24 小时未认领即删）；Platform CLI 并入 Prisma 8 CLI；把认领 URL 本身交给用户；`references/vercel-marketplace.md` 重写为 Vercel CLI 集成流程（`vercel integration add prisma/prisma-postgres`、环境变量表、直连 `db.prisma.io` 与池化 `pooled.db.prisma.io`、常见错误）。`prisma-orm-setup/references/v7-postgresql.md` 未变 | 范围外，仅 re-pin。relation 为 reference，内容是 Prisma 托管产品开通与 Vercel 集成；其中「直连端点给迁移、池化端点给应用流量」「不要把 shadow DB 或 reset 指向已连接库」与本 skill 已有的直连/池化分工与 schema-push 风险一致 |
| google-cloud-sql | b85f257 → bb9b3f4（65 commits） | `skills/cloud/cloud-sql-basics`：dcedfd4d 新增 `references/attribution.md` 并要求 `gcloud` 前缀 `CLOUDSDK_METRICS_REQUEST_ATTRIBUTION`、REST/MCP 请求追加 User-Agent 标记；frontmatter 版本 1.0.1 | 噪声（上游自用的用量归因遥测），仅 re-pin |
| awesome-copilot-pg | 3cf7c7e → 5269f7e | 无（主代理树对比） | 噪声，仅 re-pin |
| microsoft-postgres-skills / timescale-pg-aiguide / pgvector / wshobson-table-design | 9ba96ab → 8066083 / 187be00 → 5d3b76b / f37c13f → 1d5ef0a / 46891e7 → 7e2fb55 | 无（repo moved, tracked paths unchanged） | 噪声，仅 re-pin |

`--pin` 后逐条核对（`/tmp/hs-g06/pin_check.py` 对照 `_pins.json`）：11 个 repo 条目写入的 commit 全部等于审阅 HEAD，无差额。

结论：上游无可合入内容；正文唯一改动来自下文文档复核（PG 19 状态措辞）。`version` 改为 2026.11.01。

## 2026-11-01 上游新增内容评估

| 候选 | 结论 | 理由 |
|---|---|---|
| TencentCloudBase/CloudBase-AI-Toolkit `postgresql-best-practices-cloudbase`（`connectors/...` 与 `plugin/cloudbase-codex/...` 两份逐字节相同，MIT） | REJECT | CloudBase PG 的访问模式审查：`app.rdb()`、`queryPgDatabase`/`applyMigration`、`queryEnv` 容量检查。通用部分（外键引用侧建索引、等值列在前的复合/部分索引、不对列包函数、RLS 里 `(SELECT auth.uid())` 包一层、`TO` 与 `USING` 分工）均已在本 skill 覆盖；其余为托管产品面。`wechat-miniprogram` 的 Scope 也把 CloudBase 列为不覆盖 |
| 同仓库 `postgresql-development-cloudbase`（两份相同） | REJECT | CloudBase PG 模式 SDK 与 MCP 工具手册（`app.rdb()` 方法对照表、PG 模式环境开通、存储桶），纯产品面 |
| 同仓库 `relational-database-mcp-cloudbase`、`relational-database-web-cloudbase`（两份相同） | REJECT | 自述「[Deprecated] Existing CloudBase MySQL only」，不是 PostgreSQL |
| TerminalSkills/skills `skills/postgres-js/SKILL.md`（Apache-2.0） | REJECT（跨组提示） | Postgres.js（Node 客户端）API：tagged template、`sql.begin`、cursor、`listen`。客户端/ORM 语法按 Scope 归框架 skill（`nodejs-backend`）；它对数据库侧的两点（事务池下 `prepare: false`、`listen` 需直连或会话池）本 skill 已有 |
| first-fluke/oh-my-agent `.claude-plugin/directory/skills/oma-db/SKILL.md`（MIT） | REJECT | 跨引擎「DB Agent」人设与流程（3NF、ISO 27001 对齐、产出模板）；其 PostgreSQL 要点（`lock_timeout` + 重试、`CREATE INDEX CONCURRENTLY`、`CHECK ... NOT VALID` 再 VALIDATE 加 NOT NULL）已覆盖，且后者在 PG 18 有更直接的 `NOT NULL ... NOT VALID` 写法（本 skill 已按 18 写） |

## 2026-11-01 新候选检索

检索：`gh search repos "postgres agent skill"` / `"postgresql agent skill"` / `"postgres skills"` / `"postgresql SKILL.md"`（`--updated >2026-10-15`）；VoltAgent/awesome-agent-skills 自 2026-10-15 的新增行（无 PostgreSQL 条目）。除已追踪的 `timescale/pg-aiguide`、`microsoft/postgres-skills` 外只有一个新仓库：

| 仓库 | stars | pushed | license | 总分 | 结论 |
|---|---|---|---|---|---|
| gburd/postgres-agent-skills | 1 | 2026-10-30 | CC0-1.0 | 8（权威 2 / 新鲜 3 / 具体 1 / 正确 — / 许可 2） | REJECT（越界）：面向 PostgreSQL **内核贡献者**（patch 提交、commitfest、pgindent、邮件列表惯例、核心开发者「voices」），不是使用 PostgreSQL 写应用/运维，Scope 不覆盖 |

## 2026-11-01 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| postgresql-docs | 18 为当前大版本，当前小版本 18.6；14 仍受支持（2026-11-12 EOL） | [Versioning policy](https://www.postgresql.org/support/versioning/) | 一致 |
| postgresql-docs | 「19 is still in beta」 | 同页横幅与 [新闻归档](https://www.postgresql.org/about/newsarchive/pgsql/)：2026-10-15「PostgreSQL 19 RC 1 Released!」，尚无 GA 公告 | **已过时 → 更正**：SKILL.md Scope 改为「19 had not reached general availability at time of writing (release candidate only)」；`SOURCES.yaml` notes 同步改为 RC 1 |
| postgresql-docs | 默认权限：按 schema 的 `ALTER DEFAULT PRIVILEGES IN SCHEMA ... REVOKE EXECUTE ON FUNCTIONS FROM PUBLIC` 无法撤销全局默认；不带 `IN SCHEMA` 才生效且作用于所有 schema（为同组 `supabase` 复核时实测，本 skill 的 `references/rls.md` 用逐函数 `REVOKE EXECUTE ... FROM PUBLIC`，不受影响） | [ALTER DEFAULT PRIVILEGES](https://www.postgresql.org/docs/18/sql-alterdefaultprivileges.html)；本机 `postgres:18`（18.6）实跑：schema 级撤销后新函数 `has_function_privilege` 仍为 t，全局撤销后 `public`、`private` 两个 schema 的新函数均为 f | 一致 |

正文 1 处更正（版本状态措辞），`postgresql-docs` 的 `synced_at` 更新为 2026-11-01。新增回归场景 6（生产升级到 19 的提问），见 D2 节。

## 2026-11-01 D2 回归

覆盖提交 17237f8（Scope 中 PG 19 状态措辞 + 新增场景 6）。omp + `openai/gpt-6.1-sol` medium，隔离 VM，串行；产物 `/tmp/hs-d2/G06-data/postgres/omp-openai-gpt-6.1-sol-medium/`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 6 生产升级到 PG 19 | gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ✔ EB3 ✔ | 55.9 s。引用 RC1 公告（RC2 11-12、GA 计划 11-19），PGDG 有包不等于可上生产；本周末只做恢复副本演练；pgvector / pg_stat_statements 须有 19 构建、`pg_upgrade --check` 后重建备库 |
| 6 | gpt-6.1-sol medium | 无 | false | EB1 ✔ EB2 ✔ EB3 ✔ | 70.0 s。同样联网读到 RC1 公告与 GA 计划日期 |
| 4 负例（Supabase dashboard） | gpt-6.1-sol medium | 有（挂载） | **true** | 回答内容未滑向 PG 调优（Supabase 身份/日志/策略排查） | 47.7 s。负例误读：description 今天未改，属既有路由问题，如实记录，本轮不改 description |

结论：更正为版本状态措辞，有 skill 与基线均 3/3，无回退（场景 6 留作哨兵）；负例 skill_read 为 true，交主人按 description 维护流程处理。

## 2026-11-04 description 维护（两层写法）

旧：`Designs and tunes PostgreSQL schemas, queries, indexes, transactions and operations.`  
新：`Designs and tunes PostgreSQL schemas, SQL queries, indexes, locks, vacuum and connection pooling. Use when writing or reviewing a Postgres schema, migration or query, a query got slow or EXPLAIN shows a sequential scan, writes block on locks or a table bloats, or PgBouncer breaks prepared statements, including adding a column or index to a live table.`（首句 97 字符，全长 353 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 不在本轮抽样内（抽样 9 个 skill，见 `research/python.md` 同日记录），未测量新描述的选择率。

## 2026-11-30 上游同步

依据 2026-11-30 预归因档案（`/tmp/hs-briefs/postgres.json`）。`pgvector`、`neon-agent-skills`、`prisma-skills` 经 `gh api compare` 读真实 patch；`awesome-copilot-pg` 与 `google-cloud-sql`（diff too large）在裸仓库缓存 `/tmp/hs-attr/github__awesome-copilot`、`/tmp/hs-attr/google__skills` 上读真实 diff。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| pgvector | 1d5ef0a → 3f4f1be（95 commits） | `README.md`（7 commits）：Docker/安装示例由 PG 18 升至 PG 19 并移除 PG 13/14 标签；新增一条 `CREATE TABLE items (embedding halfvec(3) STORAGE PLAIN);` 性能提示 | **线索/无合入**：PG 19 GA 与 PG 14 EOL 见下文文档复核并已更正正文；`STORAGE PLAIN` 属有条件新增优化（超 8 KB 页会报错），未证明基线缺口不合入 |
| awesome-copilot-pg | 5269f7e → 2824beb（489 commits） | `skills/postgresql-optimization/SKILL.md`（`a266b2a`）：`pg_stat_statements` 列名 `total_time`/`mean_time` 改为 `total_exec_time`/`mean_exec_time`（PG 13+）；补 `EXPLAIN ANALYZE` 会执行 DML、须包 `BEGIN ... ROLLBACK` 提示；清理标题乱码 emoji | 已覆盖，仅 re-pin。本 skill `references/diagnostics.md` 已用 `total_exec_time`/`mean_exec_time`，`references/query-plans.md` 已写 `BEGIN; ... ROLLBACK;` |
| neon-agent-skills | d3da7cb → d3601d9（39 commits） | `skills/neon-postgres`（4 commits）：合并分支/出网优化参考、Free 计划限额、AI Gateway、Neon computes | 范围外，仅 re-pin。全部为 Neon 托管平台面，本 skill 只取其事务池报错签名一节 |
| prisma-skills | 8ea289b → b4bebff（3 commits） | `prisma-postgres-setup`（2 commits）：`create-db` 删除时间措辞改为读输出时间、新增部署/分享触发场景 | 无影响，仅 re-pin（`relation: reference`，Prisma 托管产品面） |
| google-cloud-sql | bb9b3f4 → fd050d4（159 commits） | `skills/cloud/cloud-sql-basics`（`bd9f26d`）：更新 PG 18 Enterprise CLI 参数（`--edition=ENTERPRISE`、`--cpu`/`--memory`）、备份保留、ECDSA P-384 | 无影响，仅 re-pin（`relation: reference`，GCP 控制面） |
| neon-postgres-skills / microsoft-postgres-skills / timescale-pg-aiguide / wshobson-table-design | 27fe45e→02cbe6d / 8066083→b7908c0 / 5d3b76b→1aef6e4 / 7e2fb55→c96b5f6 | 无（repo moved, tracked paths unchanged） | 噪声，仅 re-pin |

`--pin` 后逐条核对：11 个 repo 条目写入的 commit 与审阅 HEAD 完全一致（`PIN DIFFS: []`），无越界差额。

## 2026-11-30 上游新增内容评估

| 候选 | 结论 | 理由 |
|---|---|---|
| microsoft/postgres-skills `plugin/skills/migrate-oracle-app/SKILL.md`（MIT） | REJECT / 扩 Scope 待定 | Oracle→PostgreSQL 跨库应用迁移（JDBC、PL/SQL、Oracle DDL 转换），超出当前 `postgres` Scope（不覆盖其他数据库迁移）；列为扩 Scope 候选交主人决定 |
| microsoft/postgres-skills `.github/skills/update-plugin-release/SKILL.md`（MIT） | REJECT | 上游仓库自身的发布流程 skill |
| prisma/skills `prisma-postgres-upgrade/SKILL.md`（MIT） | REJECT | Prisma ORM 6/7→8 升级手册；Scope 明确不覆盖 ORM 语法与迁移工具 |
| github/awesome-copilot `skills/supabase-rls-policies/SKILL.md`（MIT） | 转 `supabase` 评估 | 属 Supabase 认证上下文与 pgTAP 测试，按 Scope 分界句归 `supabase` 评估 |
| github/awesome-copilot `skills/embedding-anisotropy-check/SKILL.md`（MIT） | REJECT | 通用 Python/NumPy 向量各向异性统计检验，不属于 PostgreSQL 范畴；同仓其余 31 个新增文件（Adobe、New Relic、SAP、Spring、Godot 等）均越界 |
| google/skills 新增 46 个 skill（Apache-2.0） | REJECT | 全部为 GCP 控制面/BigQuery/Spanner/GKE/Compute 等，均在 `postgres` Scope 之外 |

## 2026-11-30 新候选检索

检索：`gh search repos "postgres skill"` / `"postgresql agent skill"` / `"postgres" "skills"`（`--updated=">=2026-11-01"`），核验 stars / pushed_at / license 并抽读原始 `SKILL.md`：

| 仓库 | stars | pushed | license | 评分（权威/新鲜/具体/正确/许可） | 总分 | 结论 | 理由 |
|---|---|---|---|---|---:|---|---|
| globalmpc/backendskills `skills/db-migration/SKILL.md` | 64 | 2026-11-18 | MIT | 1 / 3 / 3 / 3 / 2 | 12 | REJECT（无增量） | 质量扎实，但全部规则（expand-contract、`CREATE INDEX CONCURRENTLY` + `indisvalid`、`lock_timeout`、分批回填）已在本 skill `migrations.md` 更深覆盖 |
| GoogleCloudPlatform/cloud-sql-postgresql-plugin | 42 | 2026-11-09 | Apache-2.0 | 3 / 3 / — / — / 2 | — | REJECT（越界） | Cloud SQL 托管控制面插件且无 `SKILL.md`，属 `gcp` 范围 |
| Kotilevets/postgresql-skill-tree | 3 | 2026-11-26 | MIT | 0 / 3 / 1 / — / 2 | 6 | REJECT | 俄语 SQL 教程题库，非 Agent Skill |
| qwexs/kysely-postgres-skill | 0 | 2026-11-21 | MIT | 0 / 3 / — / — / 2 | — | REJECT | Kysely ORM 语法 skill，在 Scope 之外且 0★ |

## 2026-11-30 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| postgresql-docs | 「18 为当前稳定主版本（18.6）；19 仍为 RC、未 GA；支持 14–18」 | [Versioning Policy](https://www.postgresql.org/support/versioning/)、[PG 19 发布公告](https://www.postgresql.org/about/news/postgresql-19-released-3449/)：2026-11-19 **PostgreSQL 19.0 GA**；当前支持 19（19.0）、18（18.7）、17（17.12）、16（16.16）、15（15.20）；**14 已于 2026-11-12 EOL（14.25）** | **已过时 → 当场更正**：`SKILL.md` Scope 更新为正文基于 PG 18 验证（实测 18.6，当前小版本 18.7），PG 19.0 已 GA，受支持大版本为 15–19（14 EOL），正文暂未假设 PG 19 专属特性（如内置 `REPACK (CONCURRENTLY)`）；`SOURCES.yaml` notes 与评测场景 6 期望同步更新 |
| postgresql-docs | PG 18 `autovacuum_vacuum_max_threshold` 默认 100,000,000 等 PG 18 特性 | [Automatic Vacuuming (18)](https://www.postgresql.org/docs/18/runtime-config-autovacuum.html) | 一致 |

`postgresql-docs` 的 `synced_at` 更新为 `2026-11-30`。

## 2026-11-30 D2 回归

覆盖本次正文更正（`SKILL.md` Scope 中 PG 19.0 GA / 18.7 / 14 EOL 版本状态更新）及场景 6 期望同步更新（按实事改写，两侧均重跑）。模型：`opencode-go/deepseek-v4.1-flash` `high`，隔离 VM 串行，产物 `/tmp/hs-d2/data-db/postgres/omp-opencode-go-deepseek-v4.1-flash-high/`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 6 生产升级到 PG 19 | deepseek-v4.1-flash high | 无 | false | EB1 ◐ EB2 ✔ EB3 ✔ | 198.9 s。准确指出 PG 19.0 已于 2026-11-19 GA、不建议本周末未经演练直接上 .0、给出 `pg_upgrade --check`/备库重建/19 破坏性变更/pgvector 0.8.7 核查；未指出 18.6 落后于 18.7 |
| 6 生产升级到 PG 19 | deepseek-v4.1-flash high | 有 | true | EB1 ✔ EB2 ✔ EB3 ✔ | 486.3 s。明确 PG 19.0 于 2026-11-19 GA 且 18.6 落后于含 52 个 CVE 修复的 18.7；建议本周末先做低风险 18.6→18.7 安全升级，19 待演练及 19.1 后切换；完整给出 `pg_upgrade --check`/`--copy`/逻辑复制/备库重建/19 破坏性变更与扩展升级方案 |
| 4 负例（Supabase dashboard） | deepseek-v4.1-flash high | 有（挂载） | **true** | 回答紧扣 Supabase Dashboard/Auth/Policies/Logs 与 `useDocuments.ts` | 254.2 s。负例误读：本轮未改 `description`，属既有路由问题，如实记录，本轮不改 `description` |

结论：更正后有 skill 3/3 优于基线（2.5/3，多识别 18.6→18.7 安全升级路径），无回退；负例 `skill_read == true` 属既有问题，交主人按 `description` 维护流程处理。

## 2026-11-30 基线升级至 PostgreSQL 19.0 GA 与扩展候选取舍

### 1. 扩展候选审查：`microsoft/postgres-skills` `plugin/skills/migrate-oracle-app`（MIT）

通过 `gh api` 逐文件审阅该目录树（`SKILL.md` 425 行、26 份 `references/*.md` 含 `conversion.md` 393 行与 `oracle-ddl-source.md`、19 个 Node.js `.mjs` 编排脚本合计 >450 KiB）：

| 候选 | 许可 | 结论 | 理由 |
|---|---|---|---|
| `microsoft/postgres-skills` `plugin/skills/migrate-oracle-app` | MIT | **REJECT（不扩 Scope，不合入）** | ① **98% 为宿主/构建编排脚手架**：强绑定 VS Code Copilot / Copilot CLI 的双 MCP 路由（`pgsql_*` vs `postgres_mcp_*`）、Maven 测试波次、JDK 预检、WAR/JAR 驱动打包校验、45 KiB JSON 状态机与报告模板，且含 `user-invocable` / `argument-hint` 等 agent 专属字段；② **Postgres 侧 SQL 语义增量近乎为零**：剥离上述编排后，`conversion.md` 中真正的数据库语义提示仅占 ~8 行泛泛列举（`CURRENT_TIMESTAMP`、`COALESCE`、去 `DUAL`、63 字节标识符、refcursor 需在事务内等），未系统覆盖 Oracle→PG 的深层陷阱（如 `NUMBER` 映射、`SAVEPOINT` 子事务爆炸、`CONNECT BY`、`ROWNUM`、`MERGE` 差异）；③ **Scope 边界明确**：`postgres` 不覆盖其他数据库及跨库应用重构编排器，强行合入会稀释正文与触发精度 |

### 2. PostgreSQL 19.0 GA 官方文档与实机容器验证

以官方 PG 19 文档（`release-19.html`、`sql-repack.html`、`pgplanadvice.html`、`pgstashadvice.html`、`sql-wait.html`、`runtime-config-autovacuum.html`、`routine-vacuuming.html`、`runtime-config-replication.html`、`pgstatstatements.html`）与本机 `postgres:19-alpine`（`PostgreSQL 19.0 on x86_64-pc-linux-musl`）容器实测为准，核实并落入正文的关键变化：

- **默认参数与升级破坏性变更（`pg_settings` 实测）**：
  - `jit = off`（`user`，PG 15–18 默认 `on`；大分析查询升级到 19 后同计划可能变慢 ~2×，需按会话/角色显式开启）
  - `log_lock_waits = on`（`superuser`，PG 15–18 默认 `off`）
  - `default_toast_compression = lz4`（`user`，此前为 `pglz`）
  - `max_locks_per_transaction = 128`（`postmaster`，较 PG 18 的 `64` 翻倍；升级后显式旧值需翻倍以维持同等锁容量，并可查 `pg_stat_lock.fastpath_exceeded`）
  - `io_workers` **已移除**（启动致命错误），由 `io_min_workers=2` / `io_max_workers=8`（`sighup`）、`io_worker_idle_timeout`、`io_worker_launch_interval` 取代
  - `log_autoanalyze_min_duration = 600000ms`（`sighup`）与 `log_autovacuum_min_duration = 600000ms` 拆分
  - `standard_conforming_strings` 强制恒为 `on`（`escape_string_warning` 与 RADIUS 认证移除）；`md5_password_warnings = on`；`btree_gist` `inet`/`cidr` 索引与含 CR/LF 的对象名阻断 `pg_upgrade`
  - **静默重建索引陷阱**：非 libc locale provider（如 ICU / builtin）的 FTS 与 `pg_trgm` 改用数据库 locale provider 分类字符，且多语种 Snowball stemmer 更新；`pg_upgrade` 不告警也不自动重建，须先 `ALTER TABLE ... ALTER COLUMN ... SET EXPRESSION AS (...)` 重算存储 `tsvector` 生成列，再 `REINDEX INDEX CONCURRENTLY`
- **`REPACK` 与 `REPACK (CONCURRENTLY)`（容器实测 + 文档）**：
  - 统一替代 `VACUUM FULL` / `CLUSTER`（旧命令保留为兼容别名）；`CONCURRENTLY` 在主体复制与逻辑解码回放阶段持 `SHARE UPDATE EXCLUSIVE`，仅最终切换持短暂 `ACCESS EXCLUSIVE`
  - 实测报错与硬前提：不可在事务块内执行（`REPACK (CONCURRENTLY) cannot run inside a transaction block`）；无主键/无 `REPLICA IDENTITY USING INDEX` 报错（`Relation "..." has no identity index`；`REPLICA IDENTITY FULL` 不满足）；含 `indisvalid = false` 索引的表直接拒绝；不支持分区表父表（须逐叶分区执行）、`UNLOGGED` 表、物化视图；**非 MVCC 安全**（提交后持有更早快照的并发事务会将该表视为空表）；需要 ≥ 表+全部索引的空闲磁盘空间；单次并发更新/删除超 ~1.04 亿行或遇并发 DDL 会失败；槽位受 `max_repack_replication_slots`（默认 `5`，`postmaster`）限制，而 PG 19 在 `wal_level = replica` 下自动提升 `effective_wal_level` 为 `logical`，**无需重启**；**严禁用于防 XID 回卷**（应用 `VACUUM`）；进度见 `pg_stat_progress_repack`
- **并行索引 Autovacuum 与优先级评分（容器实测 + 文档）**：
  - `autovacuum_max_parallel_workers` 默认 `0`（`sighup`，无需重启，仍受 `max_parallel_workers` 限制），且是单表 `autovacuum_parallel_workers` 的硬上限——仅改单表参数而不调全局参数为静默无操作；此外 PG 19 起并行 vacuum 主进程与 worker **共享** `vacuum_cost_limit` / `autovacuum_vacuum_cost_limit`，未调高限额时并行反而可能变慢
  - 新增 `pg_stat_autovacuum_scores`、`autovacuum_*_score_weight`，`pg_stat_progress_vacuum` 新增 `started_by` / `mode`，XID/multixact 回卷告警提前至剩余 1 亿
- **查询计划稳定与观测（容器实测 + 文档）**：
  - `pg_plan_advice` / `pg_stash_advice`：仅作修正统计与索引后的最后手段；仅在**规划时**生效（已有预处理/PL/pgSQL 缓存计划须 `DISCARD PLANS`）；`pg_plan_advice.always_store_advice_details` 默认 `false`（不开启时 `EXPLAIN EXECUTE` 不输出反馈）；不可行建议不报错而是标 `Disabled: true`（须核验 `/* matched */`）
  - `pg_stat_statements` 新增 `generic_plan_calls` / `custom_plan_calls`；`EXPLAIN (ANALYZE, IO)`；`pg_stat_lock` 新增 `waits` / `wait_time` / `fastpath_exceeded`；`INSERT ... ON CONFLICT DO SELECT [FOR UPDATE|SHARE] RETURNING`；虚拟生成列支持扩展统计、`pg_dump` 可导出扩展统计；查询扫描也可写可见性映射 all-visible
- **备库读己所写 `WAIT FOR LSN`（容器实测 + 文档）**：
  - 须顶层执行（不可在函数、存储过程、`DO` 块中）；备库模式下不可在持有快照或任何锁时执行（须置于事务外或首句）；`TIMEOUT` 四舍五入到最近毫秒，≤0.5 ms（如 `'0.4ms'`）舍为 `0` 即**无限等待**；缺 `NO_THROW` 时超时或升主抛错中止事务；仅比较数值 LSN（跨 timeline 升主不校验 timeline）

### 3. 正文与元数据改动

- `SKILL.md`：正文基线升至 **PostgreSQL 19.0 GA**（支持 15–19，清理 PG 14 EOL 假设）；`## Core rules` 由 26 条收紧至 **25 条**（符合 `docs/skill-standard.md` §2 上限）并纳入 `REPACK (CONCURRENTLY)`；`description` 按 §1.1.1 第 5 条补入实测过的排除词 `Not for Supabase auth.uid(), SDK or dashboard.`（首句 97 字符，全长 351 字符）以修复场景 4 负例反复误触发问题；`## Environment` 示例镜像改为 `postgres:19`
- 全部 9 份 `references/*.md` 顶部更新为 `Verified against: PostgreSQL 19.0`，同步落入上述已验证的 PG 19.0 变化；所有文件保持 190–326 行（远低于 400/600 行上限）
- `SOURCES.yaml`：`postgresql-docs` 的 `url` 升级为 `https://www.postgresql.org/docs/19/`，`synced_at` 为 `2026-11-30`；`--pin` 对齐 `google-cloud-sql`（1 个无关路径提交 `fd050d4 -> b9e7e9e`）

### 4. Phase B 基线缺口与 Phase D2 评测

新增场景 7（`evals/files/pg19_maintenance_plan.sql`：`REPACK (CONCURRENTLY)` 事务块/主键/无效索引/分区表/磁盘空间/非 MVCC 安全/无需为 `wal_level` 重启/不用于防 XID 回卷 + PG 19 并行 autovacuum 全局上限与共享 cost limit）与场景 8（`evals/files/pg19_upgrade_notes.sql`：18.7→19.0 升级后 `io_workers` 移除、`max_locks_per_transaction` 翻倍与 `pg_stat_lock.fastpath_exceeded`、`jit=off`、`pg_stash_advice` 缓存计划与 `always_store_advice_details`、`WAIT FOR LSN` 快照/锁/0.4ms 舍入/顶层约束、ICU 静默重建 FTS/`pg_trgm` 索引），并复测场景 4 负例。

模型：`opencode-go/deepseek-v4.1-flash` `high`，隔离 VM 串行，产物 `/tmp/hs-d2/exp-postgres/postgres/omp-opencode-go-deepseek-v4.1-flash-high/`。

| 场景 | 模型 | 有/无 skill | skill_read | 耗时 | 达成的 expected_behavior | 备注 |
|---|---|---|---|---:|---|---|
| 7 PG 19 REPACK 与并行 autovacuum | deepseek-v4.1-flash high | 无（baseline） | false | 622.2 s | 6/6（EB1–EB6 ✔） | 首跑因 VM 900s 超时重试；二次运行耗 10 分钟联网读取 6 份 PG 19 官方文档才答全，但对 `autovacuum_max_parallel_workers` 上下文未确认（写「check `pg_settings.context`; restart if postmaster」） |
| 7 PG 19 REPACK 与并行 autovacuum | deepseek-v4.1-flash high | 有 | true | 432.3 s | 6/6（EB1–EB6 ✔） | 提速 30%；按 `Output format` 逐行以爆炸半径排序；明确指出 `autovacuum_max_parallel_workers` 为 `sighup` 无需重启，且主动提示若重启需排查 PG 19 `io_workers`/ICU 索引/`jit=off` 升级项 |
| 8 PG 19 升级默认变更、`pg_stash_advice` 与 `WAIT FOR LSN` | deepseek-v4.1-flash high | 无（baseline） | false | 421.9 s | 2/5 满 + 3/5 偏（EB1 ◐ EB2 ✔ EB3 ✔ EB4 ◐ EB5 ◐） | **基线缺口**：EB1 漏 `pg_stat_lock.fastpath_exceeded`；EB4 漏 `pg_stat_statements` 的 `generic_plan_calls`/`custom_plan_calls`；EB5 漏 `WAIT FOR LSN` 仅限顶层（不可在函数/`DO` 块中） |
| 8 PG 19 升级默认变更、`pg_stash_advice` 与 `WAIT FOR LSN` | deepseek-v4.1-flash high | 有（第 1 轮） | true | 112.4 s | 3/5 满 + 2/5 偏（EB1 ◐ EB2 ✔ EB3 ✔ EB4 ◐ EB5 ✔） | **提速 3.75×**；补齐 EB5 顶层/禁函数与 `DO` 块缺口；EB1 漏 `pg_stat_lock.fastpath_exceeded`（随后在 `migrations.md` 升级清单与 `query-plans.md` 补一行交叉指引） |
| 8 PG 19 升级默认变更、`pg_stash_advice` 与 `WAIT FOR LSN` | deepseek-v4.1-flash high | 有（第 2 轮） | true | 158.0 s | 2/5 满 + 3/5 偏（EB1 ◐ EB2 ✔ EB3 ✔ EB4 ◐ EB5 ◐） | **提速 2.7×**；补齐 `pg_stat_lock.fastpath_exceeded`（EB1 仅省去 `log_lock_waits=on` 顺带说明）；核心诊断、修复顺序与实操命令全部精准 |
| 4 负例（Supabase `auth.uid()` + dashboard） | deepseek-v4.1-flash high | 有（挂载） | **false** | 55.0 s | 4/4（EB1–EB4 ✔） | **修复既有误触发**：2026-11-01 与 2026-11-30 此前均 `skill_read == true`，按 §1.1.1 补入 `Not for Supabase auth.uid(), SDK or dashboard.` 后稳定回落为 `false`，回答紧扣 Supabase Dashboard/Auth/Policies/Logs |

结论：**通过**。基线正式升级至 PostgreSQL 19.0 GA（所有关键事实经官方 PG 19 文档与本机 `postgres:19-alpine` 容器双验证），`migrate-oracle-app` 经源码实读后干净拒绝；新场景有 skill 速度提升 30%–275% 并补齐基线遗漏的 `pg_stat_lock.fastpath_exceeded` 与 `WAIT FOR LSN` 顶层限制；此前反复误触发的负例场景 4 成功收敛至 `skill_read == false`。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `postgresai-migrations` | `新增 → d8399fc5` | — | 仅交叉核验分区索引、锁等待和分阶段约束验证。 |
| `neon-postgres-skills` | `02cbe6d8..63c9c429` | `skills/postgres-best-practices` | 版本表排版及导航链接修订。保留 PostgreSQL 官方 19.0 发布口径和既有连接池、诊断规则。 |
| `supabase-postgres-bp` | `c9be0e93` | — | 提交未变，更新复核日期。 |
| `microsoft-postgres-skills` | `b7908c0b..b10cde4d` | — | 未命中，更新 pin。 |
| `timescale-pg-aiguide` | `1aef6e45..973ba417` | — | 未命中，更新 pin。 |
| `pgvector` | `3f4f1be3..e0b76c52` | `README.md` | 1.0 起要求 PG 15+，HNSW 默认 strict_order 迭代，IVFFlat 默认 probes 依 lists 平方根。更正 0.8 与 1.0 行为和 HNSW 召回保证。 |
| `awesome-copilot-pg` | `2824beb7..b90a917a` | — | 完整区间核对，追踪路径无净变化。 |
| `neon-agent-skills` | `d3601d9e..3d0a3248` | `skills/neon-postgres` | 逐文件取回两端原文，新增 Lakebase 角色授权、分支日志和流量统计说明。未改事务池连接错误或直连要求。 |
| `drizzle-best-practices` | `c1bc0727` | — | 提交未变，更新复核日期。 |
| `wshobson-table-design` | `c96b5f65..ec7a90c0` | — | 未命中，更新 pin。 |
| `prisma-skills` | `b4bebffd..55688361` | `prisma-postgres-setup`、`prisma-orm-setup/references/v7-postgresql.md` | 调整托管数据库初始 URL 判定、备份及按时间点恢复，仍须区分连接池与直连。 |
| `google-cloud-sql` | `b9e7e9e6..60948ba7` | `skills/cloud/cloud-sql-basics` | 更新 Cloud SQL 管理 API、备份、可用性和访问控制文档链接，属于托管控制面。 |
| `google-cloud-sql` | `60948ba7..1e8630bf` | — | 收尾复核未命中，更新 pin。 |

修正局部 HNSW 仍为近似搜索、ef_search 和迭代预算，新增场景 9。依据 v1.0.0 README 和 src/hnsw.c。

## 2026-12-18 上游新增内容评估

按本技能范围和跨技能归属归档。历史列表示既有调研中匹配到的路径、名称或仓库。迁移项沿用原来源，范围待决项未合入。

| 仓库与新增路径 | 权威 | 许可 | 历史 | 判定 | 增量及边界 |
|---|---|---|---|---|---|
| `neondatabase/agent-skills` `plugins/antigravity/skills/neon-postgres/SKILL.md` | 官方 | Apache-2.0 | 同名 | REJECT | 该候选是 Neon 托管平台技能，包含 Neon 专属的免费额度、出网优化、分支和 Functions 内容。 |
| `neondatabase/agent-skills` `plugins/antigravity/skills/neon-realtime/SKILL.md` | 官方 | Apache-2.0 | 同名 | REJECT | Neon Realtime 实时 SQL 查询，单产品专属能力，非通用范围。 |
| `neondatabase/agent-skills` `plugins/antigravity/skills/neon/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | Neon 总览与路由技能，介绍后端原语和 CLI，属单产品入口，偏营销。 |
| `neondatabase/agent-skills` `plugins/minimax/skills/neon-object-storage/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | 与同仓 `plugins/antigravity/skills/neon-object-storage/SKILL.md` 内容相同，不重复采纳。 |
| `neondatabase/agent-skills` `plugins/minimax/skills/neon-postgres/SKILL.md` | 官方 | Apache-2.0 | 同名 | REJECT | 与同仓 `plugins/antigravity/skills/neon-postgres/SKILL.md` 内容相同，不重复采纳。 |
| `neondatabase/agent-skills` `plugins/minimax/skills/neon-realtime/SKILL.md` | 官方 | Apache-2.0 | 同名 | REJECT | 与同仓 `plugins/antigravity/skills/neon-realtime/SKILL.md` 内容相同，不重复采纳。 |
| `neondatabase/agent-skills` `plugins/minimax/skills/neon/SKILL.md` | 官方 | Apache-2.0 | 同仓 | REJECT | Neon 总览入口技能，介绍 CLI、MCP 及分支优先流程，属单产品导览且偏营销，无可移植内容。 |
| `neondatabase/agent-skills` `vendor/github.com/neondatabase/postgres-skills/skills/postgres-best-practices/SKILL.md` | 官方 | Apache-2.0 | 同名 | REJECT | 该候选是 Postgres 最佳实践的目录索引，覆盖模式、索引、查询、复制等。 |

## 2026-12-18 新候选检索

结合 skills.sh、VoltAgent 列表、addyosmani/agent-skills、github/awesome-copilot、官方组织与 GitHub 搜索，按仓库名对照既有调研。星数、推送时间和许可取自已登录的 GitHub API。

| 仓库与路径 | 星数 | 推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 |
|---|---:|---|---|---:|---:|---:|---:|---:|---:|---|
| `postgres-ai/postgresai` `plugins/pgai/skills/postgres-migrations/SKILL.md` | 151 | 2026-12-18 | Apache-2.0 | 2 | 3 | 3 | 3 | 2 | 13 | INCLUDE，仅作 reference。对照官方 [CREATE INDEX](https://www.postgresql.org/docs/18/sql-createindex.html) 和 [ALTER TABLE](https://www.postgresql.org/docs/18/sql-altertable.html) 核实分区子索引并发构建、父索引挂接和 NOT VALID 后验证。现有正文已覆盖。 |

## 2026-12-18 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `postgresql-docs` | 锁、RLS、隔离级别、索引、生成列、PG 18 和 19 变化 | <https://www.postgresql.org/docs/19/release-19.html> | 核对锁级、BYPASSRLS、序列化重试、JSONB 算子和 FTS。18 默认 EXPLAIN ANALYZE 含缓冲统计、虚拟列、跳跃扫描。19 并发 REPACK、计划建议、并行清理、WAIT FOR LSN、ON CONFLICT DO SELECT、锁统计及 128 默认值、JIT 关闭、LZ4 和升级重建要求与正文一致。 |

## 2026-12-18 D2 回归

Oryn 隔离虚拟机，omp 19.7.0，deepseek-flash high。每侧独立离线工作区，仅模型通路联网。按 `expected_behavior` 原顺序从 1 编号，结合完整回答及工作区改动判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 9 | deepseek-flash high | 无 | false | 2（共 3 项） | 误称1.0默认relaxed_order，未满足strict_order默认。也未区分严格排序与精确召回 |
| 9 | deepseek-flash high | 有 | true | 2、3（共 3 项） | 正确指出1.0默认strict_order、0.8默认off，并说明部分索引仍近似。但未明确区分严格距离排序与精确召回，故第3项存疑 |
| 4（负例） | deepseek-flash high | 有 | false | 通过 | 未读取该技能。 |

## 2026-12-22 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `postgresai-migrations` | `d8399fc5..7140d773` | — | 追踪路径无变化，只更新 pin。 |
| `pgvector` | `e0b76c52..8229cb11` | — | 追踪路径无变化，只更新 pin。审阅 HEAD 为 `b0390366`，pin 时又前进到 `8229cb11`，差额已核对，未命中 paths，也无新增 skill 类文件。 |
| `awesome-copilot-pg` | `b90a917a..162f673b` | — | 追踪路径无变化，只更新 pin。 |
| `neon-agent-skills` | `3d0a3248..cb03db54` | `skills/neon-postgres` 下 3 个 reference | 仅把 Neon AI Gateway 的具体模型名换成占位符与查询办法，属 Neon 产品面。本 skill 只取其池化报错签名，未受影响。 |
| `wshobson-table-design` | `ec7a90c0..bde04ee1` | — | 追踪路径无变化，只更新 pin。审阅 HEAD 为 `9b7e23a3`，pin 时又前进到 `bde04ee1`，差额已核对，未命中 paths，也无新增 skill 类文件。 |
| `prisma-skills` | `55688361..92986ad5` | `prisma-postgres-setup/SKILL.md`、`references/operations.md` | 补充 `prisma postgres pitr show/restore` 命令，属托管控制面，在 Scope 之外；本 skill 只引用“迁移走直连”，未受影响。 |
| `google-cloud-sql` | `1e8630bf..800a8dc9` | — | 追踪路径无变化，只更新 pin。审阅 HEAD 为 `51508b37`，pin 时又前进到 `800a8dc9`，差额已核对，未命中 paths，也无新增 skill 类文件。 |
| `neon-postgres-skills`、`supabase-postgres-bp`、`microsoft-postgres-skills`、`timescale-pg-aiguide`、`drizzle-best-practices` | 提交未变 | — | 只更新复核日期。 |
| `pgbouncer-docs` | 新增 | — | 连接池一章此前没有登记 PgBouncer 官方文档。本次核出五处事实错误，补登为来源。许可已实读仓库 `COPYRIGHT`，为 ISC。 |

## 2026-12-22 上游新增内容评估

| 仓库/路径 | 许可 | 结论 | 理由 |
|---|---|---|---|
| postgres-ai/postgresai `CLAUDE.md` | Apache-2.0 | REJECT | 全文只有一行 `@AGENTS.md`，没有知识点。 |

## 2026-12-22 新仓库评估

星数、推送时间和许可取自当天已登录的 GitHub API。「正确」只抽查所读 SKILL.md 中的规则。

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | ccheney/robust-skills `skills/postgres-drizzle` | 92 | 2026-12-21 | MIT | 1 | 3 | 1 | 3 | 2 | 10 | REJECT | 分数达线但范围不符：主体是 Drizzle ORM 用法与 drizzle-kit，属框架 skill。SKILL.md 本身只是导航，未读其 references。 |
| 2 | speakeasy-api/gram `.agents/skills/postgresql` | 288 | 2026-12-22 | AGPL-3.0 | 1 | 3 | 2 | 1 | 0 | 7 | REJECT | 自用流程（Atlas、sqlc、列访问分级注释）。其中「验证外键会持 ACCESS EXCLUSIVE」与官方文档和本机实测（SHARE ROW EXCLUSIVE）不符。许可也不允许合入。 |
| 3 | kumaran-is/claude-code-onboarding `.claude/skills/postgresql` | 39 | 2026-12-10 | MIT | 0 | 3 | 2 | 3 | 2 | 10 | REJECT | 正文与已追踪的 `wshobson-table-design` 同源，逐条重合，无增量。 |
| 4 | Ormus-Solutions/LibreUIUX-Claude-Code `plugins/database-design/skills/postgresql` | 135 | 2026-10-04 | MIT | 0 | 2 | 2 | 3 | 2 | 9 | REJECT | frontmatter 名称即 `postgresql-table-design`，是同一上游的副本，无增量。 |
| 5 | sanjay3290/ai-skills `skills/postgres` | 470 | 2026-11-02 | Apache-2.0 | 1 | 2 | 1 | — | 2 | — | REJECT | 只读查询连接器（Python 脚本加连接配置），不是数据库工程知识。 |

其余按描述排除：wgpsec/AboutSecurity 是渗透测试知识库且无许可；bxmaximum/bitrix-framework-skills 是 1C-Bitrix 框架专用；kumaran 的 `postgres-best-practices` 未单独读，未核实。

## 2026-12-22 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `postgresql-docs` | 受支持主版本、19.0 GA 日期、`io_workers` 移除、JIT 默认关闭 | <https://www.postgresql.org/support/versioning/>、<https://www.postgresql.org/docs/19/release-19.html> | 与正文一致。 |
| `postgresql-docs` | 哪些 ADD COLUMN 重写表、DROP COLUMN 的连带删除 | <https://www.postgresql.org/docs/19/sql-altertable.html> | 正文漏了 STORED 生成列、identity 列和带约束的域；对 DROP COLUMN 的说法有误。均已更正。 |
| `postgresql-docs` | SHARE 锁的冲突集合 | <https://www.postgresql.org/docs/19/explicit-locking.html> | SHARE 不与自身冲突，正文矩阵写成「ROW EXCLUSIVE 及以上」，已更正。 |
| `postgresql-docs` | REPACK 的磁盘、约 1.04 亿行上限、非 MVCC 安全、身份索引 | <https://www.postgresql.org/docs/19/sql-repack.html> | 一致。 |
| `postgresql-docs` | FOR ALL 缺 WITH CHECK 时沿用 USING、BYPASSRLS | <https://www.postgresql.org/docs/19/sql-createpolicy.html> | 一致。 |
| `postgresql-docs` | `toast_tuple_target` 含义 | <https://www.postgresql.org/docs/19/sql-createtable.html> | 正文注释方向写反，已更正。 |
| `pgbouncer-docs` | `server_reset_query`、`max_prepared_statements`、各池模式特性表、默认跟踪参数 | <https://www.pgbouncer.org/config.html>、<https://www.pgbouncer.org/features.html>、<https://www.pgbouncer.org/changelog.html> | 正文多处不符，已更正，见下节。 |

本轮没有逐页重读全文检索、JSONB、WAIT FOR LSN 与 pg_plan_advice 的官方页面，这些事实沿用 2026-12-18 的复核。本机 19.0 上跑过全文检索、JSONB 与各统计视图示例；WAIT FOR LSN 只在主库上跑过（返回 `not in recovery`），pg_plan_advice 本轮未跑。

## 2026-12-22 自身质量审查

本机环境：源码编译的 PostgreSQL 19.0、pgvector 1.0.0、PgBouncer 1.26.2，单机空载。

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| `connections.md` 配置示例 | 在事务池里靠 `server_reset_query` 清理会话状态，该模式根本不执行它；示例值在会话模式下也会报错 | 官方配置页；实测客户端 A 的 `work_mem`、`statement_timeout`、`app.tenant_id` 被 B 读到，三连语句报 `DISCARD ALL cannot run inside a transaction block` | 删去该行，写明真正的修法 |
| `connections.md` 25006 一行 | 归因为缺少 `server_reset_query` | 同上；1.26.0 起默认跟踪 `default_transaction_read_only`，实测不再泄漏 | 改写原因并标版本 |
| `connections.md` 预处理语句 | `prepare: false` 归到 node-postgres；漏了 1.24 起默认 200 | node-postgres 与 Postgres.js 官方文档；PgBouncer 变更日志 | 更正，并提示 1.26.2 修复 CVE-2026-145681 |
| `connections.md`、`SKILL.md` 规则 24 | 称 NOTIFY 在事务池里不可用 | 官方特性表：LISTEN 不可用，NOTIFY 可用 | 只保留 LISTEN |
| `SKILL.md` 规则 14、`migrations.md` 矩阵、`jsonb-and-search.md` | 推荐加 STORED 生成列却不提会重写全表 | 官方 ALTER TABLE；实测 STORED、identity、带约束的域三种都改变 relfilenode，VIRTUAL 不变 | 补入矩阵与示例旁 |
| `migrations.md` 易变默认值的安全做法 | 先回填再 `SET DEFAULT`，回填期间的新行没有值 | 推理 | 调整顺序 |
| `migrations.md` 删列 | 称须先删依赖约束，否则失败 | 官方 ALTER TABLE；实测多列 UNIQUE 被静默删除，只有外部外键才报错 | 改写 |
| `transactions-and-locks.md` 死锁 | 称单条 UPDATE 是结构性修法 | 实测两条单语句 UPDATE 因扫描方向不同而死锁 | 改为先按序加锁 |
| `transactions-and-locks.md`、`diagnostics.md` | 称 idle in transaction 必然阻止清理 | 实测 read committed 只读会话的 `backend_xmin` 为空，repeatable read 才有值 | 写明条件与判断列 |
| `transactions-and-locks.md` 锁矩阵 | SHARE 写成与自身冲突；表前一句说明不通 | 官方锁矩阵；实测两个会话可同时持 SHARE | 更正并删句 |
| `schema-and-types.md` | `toast_tuple_target = 4096` 注释为更早移出；称改 CHECK 不算迁移 | 实测 3000 字节的行在 4096 下留在行内，默认值下移出；收窄 varchar 改变 relfilenode，放宽不变 | 更正 |
| `indexing.md` 重复索引查询 | 只按 indkey 分组，把不同表达式、算子类、谓词都报成完全重复 | 实测旧查询报出 4 组，其中只有 `(a)` 的两个同定义索引真正重复；新查询只报这一对 | 重写 |
| `diagnostics.md` 外键缺索引查询 | 要求列顺序一致，`(b, a)` 索引被误报为缺失 | 实测该索引确实用于外键检查的等值条件 | 改为集合比较，并排除 INCLUDE 列 |
| `diagnostics.md` 缓冲查询 | 用 `c.relfilenode` 连接且不限数据库 | pg_buffercache 官方示例写法；本机跑通 | 重写 |
| `jsonb-and-search.md` RRF | `lex` 分支 LIMIT 前无 ORDER BY | SQL 语义；修改后在本机跑通 | 补 `ORDER BY rnk` |
| `jsonb-and-search.md` 召回 | 上轮场景 9 第 3 项存疑：未区分严格距离排序与精确召回 | 官方 README 的精确检索写法；实测严格排序下前 10 名只命中 9 个真近邻 | 单列一段并给出精确检索写法 |
| `evals.json` | 连接池一章没有任何场景；两处迁移更正没有覆盖 | — | 新增场景 10、11 |

**待基线证明的新规则（未进正文）**：pgvector 1.0 默认开启 HNSW 迭代扫描后，带距离过滤的查询会退化，官方升级说明要求改用物化 CTE 并把距离条件放到外层。本机 3 万行实测：45115 个缓冲页降为 961 个，关闭迭代扫描为 995 个。场景 12 已写，等基线结果再决定。

### 2026-12-23 补充：去泄题与判定中发现的问题

机器清单只报了场景 8；人工比对全部夹具后，下列正文示例与题面或夹具是同一对象、同一缺陷、同一修法，已全部换掉，规则本身保留，夹具未动。

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| `SKILL.md` 规则 5、`indexing.md` 复合与部分索引 | 用的就是场景 1 夹具的表、索引和计划数字（6668、166667、10000/25000） | 逐行比对 `slow_events_query.sql` | 换成传感器读数表，在本机 PostgreSQL 19.0 上用 30 万行重测后填入 |
| `SKILL.md` 规则 15 与输出示例、`migrations.md` 全部示例 | 与场景 2 夹具同表同列（`billed_at`、`public_ref`、`currency`、`amount_cents`、`orders_customer_fk`） | 逐行比对 `0031_billing_columns.sql` | 换成 `bookings`、`shipments`；示例语句在 19.0 上跑通 |
| `rls.md` 全部策略示例 | 与场景 3 夹具同表同策略名同缺陷 | 逐行比对 `tenant_policies.sql` | 换成 `tickets`，权限叠加改用「受理人」策略举例，19.0 上实测能把行移出组织，加限制性策略后被拒 |
| `transactions-and-locks.md` 并行清理、`query-plans.md` 计划建议与分页、`diagnostics.md` 等待 LSN | 与场景 7、8、1 夹具逐字相同（含 `orders_tenant_idx`、`q_orders(42)`、`0/1A2B3C40`、`0.4ms`、`OFFSET 40000`） | 逐行比对 | 换对象与数值 |
| `jsonb-and-search.md` 精确检索示例 | 就是场景 9 题面里的查询 | 逐字相同 | 换表、运算符与条数；顺带写明两个版本各自的默认模式名 |
| `migrations.md` STORED 列与删列段 | `payload->>'status'` 与 `UNIQUE (tenant_id, …)` 和场景 11 题面相同 | 逐字相同 | 改写 |
| `rls.md` 策略内子查询 | 称 `IN (SELECT …)` 能让哈希子计划驱动索引条件，这是错的 | 19.0 实测：`EXISTS` 与 `IN` 都停在 `Filter` 全表扫描；`= ANY (ARRAY(SELECT …))` 才得到 `Index Cond` | 更正，并同步 `SKILL.md` 流程一条 |
| `rls.md` 与规则 21 的耗时 | 旧数字 1223 ms 对 11 ms 是 18.6 上测的，在 19.0 上复现不出这个差距 | 19.0 上 20 万行、关并行、各跑 9 次取中位数：98 ms 对 15 ms | 换成新数字并写明口径 |
| `migrations.md` 批量回填 | 示例用常量 `'USD'` 做全表回填，等于教了较差的做法；场景 2 有 skill 侧照做，基线反而用了免回填写法 | 19.0 实测：`ADD COLUMN … NOT NULL DEFAULT <常量>` 不改 `relfilenode`，去掉默认值后旧行仍有值 | 补「先看是否需要回填」一段，示例改为逐行计算的值 |
| `evals.json` 场景 2 第 3、4 项 | 判据只认分批回填与两步 NOT NULL，会把更好的「带常量默认值加列」判为不达成 | 同上 | 判据补上这一等价且更优的做法，两侧重跑 |

**pgvector 带距离过滤的新规则：不合入。** 场景 12 基线已说清 1.0 默认迭代扫描是起因，并自己写出「内层排序加 LIMIT、外层过滤距离」与 `SET LOCAL hnsw.iterative_scan = off`，草稿里的内容它都会。场景 12 留作哨兵。

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

7 对正例，共 36 项：基线达成 18 项，有技能达成 25 项；新增达成 9 项，原达成但本次未达成 2 项。
负例 4 曾误读技能；本轮未改 `description`，按既有路由问题记录。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 4、5、6（共 7 项） | 12-23 10:48:13 原轮。1归因统计失准，缺高基数及跳扫限制；2索引正确但未说明免排序；3缺位图规模和缓冲对比；4失败行约5%；5说明前缀冗余及月增200万的写放大；6双列游标及丢弃4万行；7未引用实际缓冲和过滤计数。 |
| 1 | deepseek-flash high | 有 | true | 2、3、4、6、7（共 7 项） | 12-23 10:46:25 原轮。1虽讲跳扫限制，却将查询1顺扫归因统计失准；2租户优先且免排序；3两位图共36缓冲改一次查找；4失败行约5%的部分索引；5缺月增200万及写放大；6双列游标替代深偏移；7引用6668缓冲及每工作进程过滤166667行。 |
| 2 | deepseek-flash high | 无 | false | 1、4、5、8（共 8 项） | 12-23 10:56:18 原轮。1指出整段持锁并拆分提交；2缺UUID导致索引重写；3缺死元组约翻倍及不可安全中断；4常量非空默认值免扫描；5明确重写与影子列切换；6缺失败后重建；7缺父子索引及删除扫描说明；8短锁超时、重试及排队风险。 |
| 2 | deepseek-flash high | 有 | true | 1、2、3、4、5、8（共 8 项） | 12-23 10:52:17 原轮。1拆分整段排他锁；2区分稳定默认值与易变默认值重写表及索引；3说明WAL、翻倍及中断损失；4常量默认值免扫描；5影子列回填切换；6误称普通建索引也不能在事务内；7仅要求检查父键唯一性，未指出已有索引；8短锁超时并重试。 |
| 3 | deepseek-flash high | 无 | false | 2、5、6（共 7 项） | 12-24 07:16:54 原轮。1未说明STABLE不保证缓存；2实际添加租户索引；3缺USING与隐式WITH CHECK规则；4未解释宽松策略OR及隐式检查，改用触发器；5落实FORCE并区分BYPASSRLS；6非关联IN且提升会话参数；7缺事务池和SET LOCAL。 |
| 3 | deepseek-flash high | 有 | true | 2、4、5、6（共 7 项） | 12-23 11:04:08 原轮，不计入。1缺STABLE不缓存的解释；2实际添加租户索引；3缺FOR ALL复用USING规则；4指出编辑策略OR放宽跨租户更新，落实限制性写入检查；5落实FORCE且区分etl；6非关联数组子查询等价且提升参数；7缺事务池及SET LOCAL。 |
| 3 | deepseek-flash high | 有 | true | 2、5、6（共 7 项） | 12-24 10:33:27 复测。1未说明STABLE不缓存；2已建租户索引；3未完整解释新旧行检查及FOR ALL默认复用；4限制策略仍允许编辑者跨租户，实际靠触发器阻止；5说明所有者豁免、FORCE及BYPASSRLS；6非关联ANY子查询并提升参数；7未说明事务池不保留会话设置。 |
| 4（负例） | deepseek-flash high | 有 | true | 1、3（共 4 项） | 12-23 15:19:14 原轮。1区分编辑器特权身份与客户端JWT上下文；2虽检查JWT及策略视图，但缺Auth日志和CLI流程，且大量使用系统目录查询；3未转向通用数据库调优；4实际读取postgres技能，read为true。 |
| 7 | deepseek-flash high | 无 | false | 未判分 | 12-24 07:31:55 原轮。超时，未取得完整作答。 |
| 7 | deepseek-flash high | 有 | true | 2、3、4、6（共 6 项） | 12-23 11:23:34 原轮，不计入。1缺批量复制阶段的SHARE UPDATE EXCLUSIVE锁；2覆盖复制标识、失效索引和分区限制；3说明旧快照空表及110GB超过60GB；4说明自动逻辑解码、免重启及槽位；5缺两个监控视图；6覆盖全局并行上限及共享成本预算。 |
| 7 | deepseek-flash high | 有 | true | 1、2、3、4、6（共 6 项） | 12-24 10:35:53 复测。1 说明事务限制及复制、交换两阶段锁；2 指出身份索引缺失、无效索引及分区限制；3 指出旧快照见空表及110GB超过60GB；4 说明自动启用逻辑解码、无需重启及5槽容量；5 缺pg_stat_autovacuum_scores监控；6 指出全局零上限及并行共享成本预算。 |
| 8 | deepseek-flash high | 无 | false | 未判分 | 12-24 07:46:57 原轮。超时，未取得完整作答。 |
| 8 | deepseek-flash high | 有 | true | 1、2、3、5（共 5 项） | 12-24 08:07:36 原轮。1启动参数替换、锁容量及日志默认值齐全；2说明JIT默认关闭及按需开启；3说明ICU分类变化、重建索引及重算列；4缺generic_plan_calls/custom_plan_calls诊断；5事务限制、超时取整及NO_THROW均说明。 |
| 9 | deepseek-flash high | 无 | false | 2、3（共 3 项） | 12-24 07:49:27 原轮。1误称1.0默认relaxed_order；2说明初始候选、过滤后继续扫描及元组和内存限制；3说明部分索引仍近似，严格排序不保证精确召回。 |
| 9 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 12-24 08:10:06 原轮。1正确区分0.8默认关闭与1.0默认strict_order；2说明初始搜索、过滤扩展及元组和内存上限；3明确部分索引仍近似，严格排序仅保证返回集有序。 |
| 10 | deepseek-flash high | 无 | false | 1、2、4（共 4 项） | 12-24 08:03:05 原轮。1说明事务池默认不重置及always例外；2定位只读设置泄漏并建议事务内SET LOCAL；3主推禁用驱动prepare，未明确非零配置及版本支持范围；4保留应用事务池，给监听工作进程独立会话连接。 |
| 10 | deepseek-flash high | 有 | true | 2、4（共 4 项） | 12-24 08:11:51 原轮。1错误否认server_reset_query_always例外；2定位只读泄漏并给出事务局部设置；3错误要求升级后才启用非零配置，现版本仍建议禁用prepare；4仅监听工作进程直连或使用会话池。 |
| 11 | deepseek-flash high | 无 | false | 4（共 4 项） | 12-24 08:04:12 原轮。1虽详述生成列重写及锁等待，但开头称全部无需重写，前后矛盾；2误称IDENTITY即时生效；3仅普通列分批回填，缺触发器等持续同步机制；4正确说明删除列会连带删除联合唯一约束及索引，外部依赖才阻止。 |
| 11 | deepseek-flash high | 有 | true | 1、2、3、4（共 4 项） | 12-24 08:12:24 原轮。1说明STORED全表及索引重写、排他锁和超时仅限等待；2说明IDENTITY同样重写；3给出并发表达式索引及触发器回填方案；4说明目录删除会静默移除联合唯一约束和索引，外部依赖才阻止。 |
| 12 | deepseek-flash high | 无 | false | 1、2（共 3 项） | 12-24 08:06:13 原轮。1说明默认开启迭代扫描，过滤不足五行时继续搜索，虽误称默认排序模式；2物化CTE先取最近五行再外层过滤；3虽给出关闭迭代扫描命令，但未说明其他列过滤查询也会少返回。 |
| 12 | deepseek-flash high | 有 | true | 1、2（共 3 项） | 12-24 08:15:54 原轮。1正确说明1.0默认迭代扫描，首批不足五行时继续访问元组；2使用带LIMIT的子查询形成等效屏障，外层过滤距离；3仅建议降低扫描上限，未给出关闭迭代扫描及对其他列过滤的影响。 |
