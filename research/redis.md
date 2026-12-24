# redis 调研记录

单一权威上游改写

> 模板：`templates/research.md`。流程见 `docs/workflow.md`，评分量表见 `docs/skill-standard.md` 第 9 节。

## 调研日期与检索途径

- 调研日期：2026-09-11
- 复核日期：
- 检索途径：
  - `web_search`：`"redis skill SKILL.md github"`、`"redis" caching best practices skill`
  - <https://www.skills.sh>（经 `web_search` 的 site 检索间接覆盖）
  - VoltAgent/awesome-agent-skills（34040★，MIT，pushed 2026-09-07）目录内无独立 redis skill
  - `gh api search/repositories?q=redis+skill`、`q=redis+agent-skills`（两轮，各取前 30–40）
  - `github/awesome-copilot` 的 `skills/` 与 `instructions/`：全树 grep `redis|valkey|cache|memcach`，
    只命中 `skills/upstash-redis`（`instructions/` 无 redis 条目）
  - 领域官方组织：`redis/`（agent-skills、docs、redis、redis-py、redis-vl-python、node-redis、go-redis）
- GitHub API 核对方式：`gh api repos/<owner>/<repo> --jq '{stars:.stargazers_count, pushed:.pushed_at, license:.license.spdx_id}'`
- 目录列举：`gh api repos/<o>/<r>/git/trees/<ref>?recursive=1`；读文件
  `gh api repos/<o>/<r>/contents/<path> --jq .content | base64 -d`
- `gh auth status`：已登录 github.com（账号 Lynricsy，scopes gist/read:org/repo/workflow），全程未限流。

### 当前稳定版本核实

`gh api repos/redis/redis/releases` 的最新非 prerelease 是 **8.10.1**（2026-08-17），
同批还发布了 8.8.2 / 8.6.6 / 8.4.6 / 8.2.9 / 7.4.11 / 7.2.16 / 6.2.24 —— 即 Redis 同时维护多条
8.x 线。正文以 **8.10** 为基准写作，凡需要高于 7.2 的规则一律加版本门（如 `(7.4+)`、`(8.0+)`、`(8.4+)`）。
本地实验实例 `redis:8-alpine` 报告 `redis_version:8.10.1`，与 releases 一致。

## 候选表

评分：权威 0–3 / 新鲜 0–3 / 具体 0–3 / 正确 0–3 / 许可 0–2。总分 ≥8 INCLUDE，5–7 MAYBE，≤4 REJECT。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | redis/agent-skills `skills/redis-core` | https://github.com/redis/agent-skills | 146 | 2026-09-08 | MIT | 数据结构选型、键命名 | 3 | 3 | 2 | 3 | 2 | 13 | INCLUDE (merged) | 官方主干。67 行，选型表 + 键名约定；深度浅（没有编码阈值、没有过期/淘汰），但表格就是覆盖面清单 |
| 2 | redis/agent-skills `skills/redis-connections` | 同上 | 146 | 2026-09-08 | MIT | 池化/多路复用、流水线、SCAN、CSC、超时 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE (merged) | 本波最具体的一份：Lettuce/NRedisStack 多路复用不能承载阻塞命令这一条别处没有 |
| 3 | redis/agent-skills `skills/redis-clustering` | 同上 | 146 | 2026-09-08 | MIT | hash tag、CROSSSLOT、读副本 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE (merged) | `{user:1001}` 而非 `{1001}` 的理由（跨命名空间撞槽）是实战级细节 |
| 4 | redis/agent-skills `skills/redis-search` | 同上 | 146 | 2026-09-08 | MIT | FT.CREATE / 查询 DSL / 向量 / 混合检索 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE (merged) | 220 行 SKILL + 21 个 reference，是整个候选池里唯一系统覆盖 RQE 的；`FT.HYBRID` 标了 8.4 版本门 |
| 5 | redis/agent-skills `skills/redis-security` | 同上 | 146 | 2026-09-08 | MIT | requirepass/ACL/TLS/网络/改名命令 | 3 | 3 | 2 | 3 | 2 | 13 | INCLUDE (merged) | ACL 类别表与 `~cache:*` 例子可用；`rename-command` 建议需按 8.x 现状复核（见冲突 5） |
| 6 | redis/agent-skills `skills/redis-observability` | 同上 | 146 | 2026-09-08 | MIT | INFO 指标、SLOWLOG、MEMORY DOCTOR | 3 | 3 | 2 | 3 | 2 | 13 | INCLUDE (merged) | 指标 + 告警阈值表直接可用；Redis Insight 段是产品面，剥离 |
| 7 | redis/agent-skills `skills/redis-semantic-cache` | 同上 | 146 | 2026-09-08 | MIT | LangCache 语义缓存 | 3 | 3 | 2 | 3 | 2 | 13 | INCLUDE (部分 merged) | 只取与产品无关的语义：相似度阈值取值区间、按任务分缓存、属性过滤。LangCache 的 SDK/REST/cache_id 是 Redis Cloud 预览产品面，剥离 |
| 8 | redis/agent-skills `skills/iris-development` | 同上 | 146 | 2026-09-08 | MIT | Redis Cloud「Iris」agent 记忆服务 | 3 | 3 | 2 | 3 | 2 | — | REJECT | 范围外：整份是托管 agent-memory 产品（session/LTM API、auth token、cloud service 开通），不是 Redis 侧知识 |
| 9 | redis.io/docs（源：redis/docs） | https://redis.io/docs/latest/ | 80 | 2026-09-10 | **CC-BY-NC-SA-4.0** | 官方文档全站 | 3 | 3 | 3 | 3 | 0 | 12 | INCLUDE (**reference**) | 实读 `redis/docs` 的 LICENSE：全站是 CC-BY-**NC**-SA-4.0（禁商用），另有「原 redis-doc 的部分」按 CC-BY-SA-4.0。NC 不是开源许可 → 按标准第 9 节「专有 = 不得作为 merged」处理为 reference，只据以核实事实并全部改写 |
| 10 | redis/redis（服务端源码与 LICENSE.txt） | https://github.com/redis/redis | 76310 | 2026-09-10 | RSALv2 / SSPLv1 / AGPLv3 三选一 | 服务端本体 | 3 | 3 | 3 | 3 | 0 | 12 | INCLUDE (**reference**) | 实读 LICENSE.txt：Redis 8 起三重许可（RSALv2 / SSPLv1 / AGPLv3），7.2 及更早为 BSD-3。三者都不可 merged → reference，仅用于确认版本线与默认配置，事实改由本机实例实测 |
| 11 | github/awesome-copilot `skills/upstash-redis` | https://github.com/github/awesome-copilot | 38872 | 2026-09-10 | MIT | cache-aside、会话滑动过期、限流 | 2 | 3 | 3 | 2 | 2 | 12 | INCLUDE (merged) | GitHub 官方目录收录、Upstash 撰写。缓存/会话/限流的键形状与 checkpoint 写法可用；但「每条命令一次 HTTP」「不要 JSON.stringify」是 Upstash REST 客户端专属，与自管 Redis 相反 → 正确性扣 1，产品面全部剥离 |
| 12 | redis/redis-vl-python（RedisVL） | https://github.com/redis/redis-vl-python | 425 | 2026-09-10 | MIT | 向量索引、语义缓存、embedding 缓存 | 3 | 3 | 3 | 3 | 2 | 14 | INCLUDE (merged) | 官方 Python 库，`redisvl/extensions/cache/llm/semantic.py` 与 `docs/user_guide/03_llmcache.ipynb` 给出语义缓存的真实参数（距离阈值而非相似度、TTL、按 embedding 模型分索引），补上第 7 项剥离产品面后的空缺 |
| 13 | iamdemetris/lude-kit `skills/stacks/redis-expert` | https://github.com/iamdemetris/lude-kit | 0 | 2026-07-17 | Apache-2.0（API 报 NOASSERTION，实读 LICENSE 为 Apache-2.0） | 持久化/淘汰/Sentinel/Cluster/Streams/Lua | 1 | 2 | 1 | 2 | 2 | 8 | MAYBE (**reference**) | 通篇 persona（"You are a senior Redis operator"）+ agent 路由（`route to senior-backend-engineer` / `postgres-expert`），按标准 1.2/1.3 不可合入；但它的触发词清单是本池唯一同时点到 RDB/AOF、Sentinel、hot key、LATENCY DOCTOR、EVALSHA 的，用作覆盖面对照 |
| 14 | redis/redis-py | https://github.com/redis/redis-py | 13632 | 2026-09-10 | MIT | 官方 Python 客户端 | 3 | 3 | 2 | 3 | 2 | 13 | INCLUDE (**reference**) | 只用于交叉核对客户端侧默认值（连接池上限、`socket_timeout` 默认 None、RESP3 与 `CacheConfig`）。客户端 API 本身不是本 skill 主体，未合入代码 |
| 15 | simba-git/redis-best-practices | https://github.com/simba-git/redis-best-practices | 1 | 2026-01-24 | MIT | rules/*.md（hash-tags、pipelining、pooling…） | 1 | 0 | 2 | 2 | 2 | 7 | REJECT | 文件名与内容与 redis/agent-skills 的 references 一一对应，是官方仓库之前的个人版；>6 个月未推送且已被官方版取代，无独立信息 |
| 16 | barbaragit/redis-operations-skills | https://github.com/barbaragit/redis-operations-skills | 0 | 2026-06-18 | 无（API `license: null`） | Redis Cloud / Redis Software 支持工单式 runbook | 0 | 1 | 2 | 1 | 0 | 4 | REJECT | 范围外：`redis-cloud-account-signup`、`redis-cloud-api-429-troubleshooting`、`redis-azure-acre-amr-connection-limits` 等全是托管产品控制面与账号问题；且带 `agents/openai.yaml` 专属绑定 |
| 17 | AzureManagedRedis/amr-migration-skill | https://github.com/AzureManagedRedis/amr-migration-skill | 2 | 2026-07-28 | MIT | ACRE→AMR 迁移、SKU、az CLI | 1 | 2 | 2 | 2 | 2 | 9 | REJECT（范围） | 分数够但整份是 Azure 托管控制面（SKU 规格、`az redis` 命令、IaC 模板），正是本 skill 声明不覆盖的部分 |
| 18 | majiayu000/claude-skill-registry `skills/data/caching-strategist` | https://github.com/majiayu000/claude-skill-registry | 602 | 2026-09-10 | MIT（仓库级；skill 自身 frontmatter 无 license） | 应用层缓存分层、TTL 常量、失效触发 | 0 | 3 | 1 | 1 | 1 | 6 | REJECT | 双重问题：①主题正是本 skill 明确不覆盖的「应用侧缓存架构」；②仓库是抓取聚合站（`skills/ai-llm/prompt-caching-<某人>-<某仓>` 这种目录名），来源与许可不可溯 |
| 19 | alphaparkinc/genpark-vercel-kv-redis-cacher-skill | https://github.com/alphaparkinc/genpark-vercel-kv-redis-cacher-skill | 9 | 2026-07-16 | 无（API `license: null`） | Vercel KV 缓存封装 | 0 | 2 | 1 | 1 | 0 | 4 | REJECT | 单一 SaaS 产品包装（Vercel KV），无 Redis 侧知识 |
| 20 | agents-infrastructure/alicloud-agent-skills `skills/alicloud-redis` | https://github.com/agents-infrastructure/alicloud-agent-skills | 2 | 2026-02-19 | NOASSERTION | 阿里云 Redis 实例/备份/参数/监控 | 1 | 1 | 2 | 2 | 1 | 7 | REJECT（范围） | references 是 `instance.md`/`backup.md`/`parameter.md`/`account.md`——托管控制面 OpenAPI，本 skill 不覆盖；许可 NOASSERTION 也未澄清 |
| 21 | fcenedes/redis_sa_skills | https://github.com/fcenedes/redis_sa_skills | 3 | 2026-09-10 | 无（API `license: null`） | agent 能力台账 / 委派编排 | 0 | 3 | 1 | 1 | 0 | 5 | REJECT | 名字含 redis，内容是 agent 委派与记忆编排（`agent-delegation-routing` 等），仅一处 `redis-array-mirror.md` 提到 Redis |
| 22 | lviladrich/database-decision | https://github.com/lviladrich/database-decision | 0 | 2026-02-26 | MIT | 选型决策（含 Redis 一节） | 0 | 1 | 1 | 1 | 2 | 5 | REJECT | 跨数据库选型清单，Redis 只占一小节且无可执行规则 |
| 23 | Scalar4eg/skill-redis-java | https://github.com/Scalar4eg/skill-redis-java | 3 | 2024-08-05 | 无（API `license: null`） | Java Redis 示例工程 | 0 | 0 | 1 | 1 | 0 | 2 | REJECT | 2024 年的示例代码仓，非 skill，>6 个月未推送 |
| 24 | wshobson/agents（全仓 grep `redis|cach`） | https://github.com/wshobson/agents | 39558 | 2026-09-07 | MIT | — | — | — | — | — | — | — | REJECT（无命中） | 39.6k★ 的大仓，`git/trees?recursive=1` 全树只命中 `plugins/developer-essentials/skills/turborepo-caching`，与 Redis 无关 |

**立项判据（官方厂商特例）**：官方仓库 `redis/agent-skills`（MIT，merged，6 个可用 skill）
+ 官方文档 `redis.io/docs`（`kind: docs`）+ 官方库 `redis/redis-vl-python`（MIT，merged）
+ 跨厂商社区上游 `github/awesome-copilot skills/upstash-redis`（MIT，merged）。
merged 上游 3 个、reference 4 个，满足特例组合。注意本例中官方文档因 **CC-BY-NC-SA-4.0** 落在
reference 一侧（见冲突与裁决 1），特例要求的「官方文档 merged」不成立，因此额外引入
RedisVL 与 awesome-copilot 两个 MIT 上游把 merged 数量补到 3。

## 本机实验（Redis 8.10.1，`docker run redis:8-alpine`）

正文中标 `[verified]` 的规则来自下列实测。容器：
`docker run -d --name hs-redis redis:8-alpine redis-server --enable-debug-command yes --save ''`。
`docker exec hs-redis redis-cli INFO server` → `redis_version:8.10.1`、`redis_mode:standalone`。
`MODULE LIST` → `search 81000`、`bf 81001`、`timeseries 81000`、`vectorset 1`、`ReJSON 81000`
（即 8.x 官方镜像自带查询引擎、JSON、向量集合，无需单独装 Redis Stack）。

### E1 编码阈值与 `OBJECT ENCODING`

`CONFIG GET` 实测默认值（与「到 128 就升级」的流传说法不符）：

```
hash-max-listpack-entries  512      hash-max-listpack-value  64
zset-max-listpack-entries  128      zset-max-listpack-value  64
set-max-intset-entries     512      set-max-listpack-entries 128
list-max-listpack-size     -2       (即按 8 KB 大小而非条数)
```

实测转换点：

| 操作 | 结果 |
|---|---|
| Hash 128 / 129 个字段 | 都是 `listpack`（阈值是 512，不是 128） |
| Hash 单值 64 / 65 字节 | `listpack` → `hashtable` |
| Set 纯整数 `1 2 3` | `intset` |
| 同一 Set 加入一个字符串 | `listpack` |
| Set 129 个字符串成员 | `hashtable` |
| ZSet 128 / 129 个成员 | `listpack` → `skiplist` |
| String `12345` / `short` / 45 字符 | `int` / `embstr` / `raw`（embstr 上限 44） |

### E2 过期语义

```
SET k v EX 100 ; SET k v2          → TTL -1     # 普通 SET 清掉 TTL
SET k v3 EX 100 ; SET k v4 KEEPTTL → TTL 100
SET k2 v EX 100 ; APPEND k2 x      → TTL 100    # APPEND 保留
SET k3 vvvv EX 100 ; SETRANGE k3 1 z → TTL 100  # SETRANGE 保留
SET g v EX 100 ; GETSET g w        → TTL -1     # GETSET 清掉
HSET h3 f 1 ; EXPIRE h3 100 ; HSET h3 g 2 → TTL 100   # 加字段不影响键 TTL
SET c 1 EX 100 ; INCR c            → TTL 100
SET a1 v EX 100 ; SET b1 w ; RENAME a1 b1 → TTL 100    # TTL 随值搬走，覆盖目标
HSET sess a 1 b 2 ; HEXPIRE sess 100 FIELDS 1 a ; HTTL sess FIELDS 2 a b → 100, -1
```

`INFO stats` 在一个 `PX 100` 的键过期后给出 `expired_keys:1`、`expired_keys_active:1`
—— 即主动过期周期确实会在无人访问时回收该键。

### E3 淘汰策略

`CONFIG SET maxmemory 3mb` 后逐个写 1 KB 值：

| 策略 | 结果 |
|---|---|
| `noeviction` | 第 1078 次写入返回 `OOM command not allowed when used memory > 'maxmemory'.` |
| `volatile-lru`，且**所有键都没有 TTL** | **同一个 OOM 错误**——没有可淘汰候选时 `volatile-*` 退化成 `noeviction` |
| `allkeys-lru` | 写入返回 `OK`，服务端淘汰旧键 |

这条是选错策略的真实后果：把策略设成 `volatile-lru` 却不给缓存键设 TTL，等于设了 `noeviction`。

### E4 事务与脚本的原子性

```
MULTI ; INCR counter ; LPUSH str x ; INCR counter ; EXEC
→ 1 / WRONGTYPE... / 2      GET counter → 2      # 运行期错误不回滚，前后两条都生效
MULTI ; INCR counter2 ; NOSUCHCOMMAND a ; EXEC
→ ERR unknown command ... ; EXECABORT Transaction discarded    GET counter2 → (nil)
EVAL "redis.call('SET',KEYS[1],'first') redis.call('LPUSH',KEYS[2],'x') redis.call('INCR',KEYS[2]) return 1" 2 la lb
→ WRONGTYPE ...    GET la → "first"    TYPE lb → list        # 脚本中途报错，之前的写入留下
```

结论：`MULTI/EXEC` 与 Lua 都提供**隔离**（中途不插入别的命令）而**不提供回滚**；入队期错误
（命令不存在、参数个数不对）才会整体放弃。

`FUNCTION LOAD` + `FCALL` 实测可用（`redis-cli -x FUNCTION LOAD REPLACE < lib.lua`），
比较-并-删除的锁释放函数返回 0 / 1 符合预期。

### E5 向量集合（Redis 8 内置 `vectorset`）

```
VADD vs VALUES 3 1 0 0 a   → 1
VSIM vs VALUES 3 1 0 0 WITHSCORES COUNT 2 → a 1 / c 0.996941864490509
VINFO vs → quant-type int8  hnsw-m 16  vector-dim 3 ...
```

注意 `quant-type` 默认是 **int8**（有损量化），不是 float32；需要无损时得显式 `NOQUANT`。

## 深度审查

### 1. redis/agent-skills（官方，MIT，146★，2026-09-08，HEAD `a84871d0`）

仓库形态：`plugins/redis-development/skills/<name>/{SKILL.md,references/*.md}`，另有
`evals/<plugin>/<skill>/{evals.json,model-matrix.json,baselines/}` 与
`packages/redis-development-build`（自建评测基线工具链）。这是本池中唯一带评测基线的上游，
说明维护方式是工程化的而非一次性提交。

frontmatter：`name` / `description` / `license: MIT` / `metadata.author: Redis, Inc.` /
`metadata.version`。没有 `allowed-tools`、没有 `paths`、没有 harness 变量——**不需要剥离任何
agent 专属字段**，这在本轮所有波次里少见。正文里的相对链接
（`[references/pooling.md](references/pooling.md)`）符合「SKILL.md → reference 一层」。

8 个 skill 的逐个判定：

| skill | 行数 | 判定 | 说明 |
|---|---|---|---|
| `redis-core` | 67 | merged（覆盖面 + 反模式） | 选型表 8 行、键名 5 条。深度止步于「用 Hash 不要用序列化字符串」；没有编码阈值、大 key、内存核算，也完全没有过期/淘汰 |
| `redis-connections` | 122 | merged（本波最有用的一份） | 池 vs 多路复用的客户端归属表、`KEYS→SCAN` / `SMEMBERS→SSCAN` 对照、RESP3 客户端缓存、超时次序。**「多路复用连接不能承载 `BLPOP`」**是别处没有的实战点 |
| `redis-clustering` | 82 | merged | hash tag 的槽计算、`CROSSSLOT` 触发面（`MGET`/`SDIFF`/pipeline/Lua）、`{user:1001}` 优于 `{1001}` 的理由、副本读的一致性代价 |
| `redis-search` | 220 + 21 refs | merged | 三个查询命令的选择表带最低版本（`FT.HYBRID` 8.4.0）、字段类型选择表、HNSW/FLAT 取舍、别名零停机换索引。`references/aggregate-pipeline.md` 381 行，超出本仓库 reference 建议篇幅，只取其 `GROUPBY/REDUCE` 语义 |
| `redis-security` | 106 | merged（部分） | ACL 三个示例用户、命令类别表、`bind`/`protected-mode`、防火墙。末尾的 `rename-command` 建议按现状降级（见冲突 4） |
| `redis-observability` | 77 | merged（部分） | `INFO` 指标 + 告警阈值表、`SLOWLOG`/`MEMORY DOCTOR`/`CLIENT LIST`/`FT.PROFILE` 对照。Redis Insight 一节是产品面 |
| `redis-semantic-cache` | 88 | merged（仅语义） | 整份围绕 Redis Cloud LangCache（预览）：`cache_id`、`api_key`、REST 端点。剥离后剩下的可用语义只有阈值区间与按任务分缓存 |
| `iris-development` | 91 + 9 refs | REJECT | 托管 agent-memory 产品（session/LTM API、auth token、开通流程），与本 skill 无关 |

**未覆盖的空白**（本 skill 必须自己补，也正是它相对官方 skill 的增量）：过期语义与
`maxmemory-policy` 的真实后果、持久化与数据丢失窗口、`MULTI`/Lua 的原子性边界、
分布式锁的保证、Pub/Sub 与 Stream 消费组的取舍、缓存雪崩/穿透/击穿、编码与内存核算、
`SCAN` 的保证、`INFO`/`LATENCY` 的默认关闭状态。

### 2. redis.io/docs（源 redis/docs，80★，2026-09-10，HEAD `e75ba0a1`）

Hugo 站点，`content/{commands,develop,operate,integrate,apis,glossary}`。有
`AI_AGENT_DEVELOPER_GUIDE.md`、`for-ais-only/` 与 `.agents/`——官方自己维护给 agent 读的入口。
内容质量与新鲜度都是 3 分（每日推送、命令页带 `Available since` 与 `ACL categories`）。
**问题在许可**：实读 `LICENSE` 第一段为
「The Redis Website and Documentation ... is licensed under the Creative Commons
Attribution-**NonCommercial**-ShareAlike 4.0 International License」，另有一句说明「原
redis-doc 的部分」按 CC-BY-SA-4.0（实读 `redis/redis-doc` 的 LICENSE 确认为 CC-BY-SA-4.0）。
NC 条款不属于开源许可 → 见冲突 1 的裁决。

### 3. redis/redis-vl-python（RedisVL，官方，MIT，425★，2026-09-10，HEAD `2f8d3d39`）

不是 skill 仓库，是官方 Python 库，但 `redisvl/extensions/cache/llm/semantic.py` 与
`docs/user_guide/03_llmcache.ipynb`、`10_embeddings_cache.ipynb` 是本池里唯一把语义缓存写成
可运行参数的地方：距离阈值（不是相似度）、TTL、按 embedding 模型分索引、embedding 缓存与
响应缓存分离。同时 `redisvl/index` 揭示了 RQE 索引 schema 的落地形态。MIT，可合入。

### 4. github/awesome-copilot `skills/upstash-redis`（MIT，38872★，2026-09-10，HEAD `7568a482`）

GitHub 官方目录里唯一的 Redis 条目（全树 grep `redis|valkey|cache|memcach` 只此一条，
`instructions/` 无）。作者 `metadata.author: Upstash`。结构是「Step N + Checkpoint」，
这个「每步以可验证 checkpoint 收尾」的形状与本仓库的具名验证门一致。
可用的是 cache-aside 的键形状、会话滑动过期、限流器按 `prefix` 隔离键、`Retry-After`
响应头；不可用的是 REST/HTTP 客户端语义（每命令一次 HTTP、值自动序列化、
「不要 `JSON.stringify`」），这些在自管 Redis 上是相反的。见冲突 7。

### 5. iamdemetris/lude-kit `skills/stacks/redis-expert`（Apache-2.0，0★，2026-07-17，HEAD `b41c7a6a`）

API 报 NOASSERTION，实读根 `LICENSE` 是标准 Apache-2.0（`Copyright 2026 LudeSkills
contributors`）——按规则可 merged，但**内容形态不可用**：整份是 persona
（`## Role` / "You are a senior Redis operator"），`description` 末尾还写
`route to senior-backend-engineer` / `postgres-expert`，是别的 agent 名字，属标准 1.3
禁止的上游交叉引用残留。0★、无评测。
价值只在它的触发词清单：本池唯一同时点到 RDB/AOF、Sentinel、hot key、`LATENCY DOCTOR`、
`EVALSHA`、Valkey 的候选，用作覆盖面对照 → `relation: reference`。

### 6. redis/redis 与 redis/redis-py

`redis/redis`（76310★）的 `LICENSE.txt` 明确：Redis 8 起三重许可 RSALv2 / SSPLv1 / AGPLv3，
7.2 及更早为 BSD-3。三者都不能作为 merged 上游 → reference。
它的价值是 `releases` 端点（确认 8.10.1 为当前稳定）与 `redis.conf` 默认值，
而后者本 skill 一律改用本机实例 `CONFIG GET` 实测（见「本机实验」）。
`redis/redis-py`（MIT，13632★）只用于交叉核对客户端侧默认值，未合入 API 代码 → reference。

## 冲突与裁决

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| 1 | 官方文档能否 merged | 前四波的教训是「官方文档若许可允许就该 merged」；本例 `redis/docs` 的 LICENSE 是 CC-BY-**NC**-SA-4.0 | **reference**。事实据它核实但全部改写，且不复制任何表格、清单或段落结构 | 实读 `gh api repos/redis/docs/contents/LICENSE`。NC（禁商用）不是开源许可，标准第 9 节「专有 = 不得作为 merged」适用。merged 数量改由 redis/agent-skills、RedisVL、awesome-copilot 三个 MIT 上游满足 |
| 2 | 「上游许可」= Redis 本体许可？ | Redis 8 是 RSALv2/SSPLv1/AGPLv3，容易被整体套到 redis/* 各仓库 | 只看每个仓库自己的 LICENSE：`redis/agent-skills` = MIT → merged；`redis/redis-vl-python` = MIT → merged；`redis/redis` 本体 → reference | 逐仓 `gh api repos/<r>/contents/LICENSE` 实读 |
| 3 | Hash listpack 阈值 | 大量二手材料（及旧版 redis.conf 注释）写 `hash-max-listpack-entries` 默认 128 | 默认是 **512**；正文不背数字，规则落在「用 `CONFIG GET hash-max-listpack-*` 读当前实例，再判断有没有降级」 | 本机 8.10.1 实测 E1：128 与 129 个字段都是 `listpack`；`CONFIG GET` 返回 512 |
| 4 | 危险命令怎么禁 | `redis-security` 给 `rename-command FLUSHALL ""`；官方 security/ACL 文档以 ACL 为首选 | 默认用 ACL 类别（`-@dangerous`、`-@admin`），`rename-command` 只作为无 ACL 的旧实例逃生口，并注明它会让客户端库与集群工具静默失败（它们发的是原命令名） | `COMMAND INFO keys` 实测 `KEYS` 属 `@keyspace @read @slow @dangerous`——ACL 一条 `-@dangerous` 覆盖同一意图，且不改变线协议 |
| 5 | 命中率告警阈值 | `redis-observability` 写「hit ratio < 80% 告警」 | 只对 cache-aside 用途成立。正文写清 `keyspace_hits/misses` 是**实例级**、不分前缀，会话/队列/去重/锁这类用途本来就以 miss 为常态；混用实例时该指标无意义，要按前缀在应用侧自测 | `INFO stats` 实测只有全局 `keyspace_hits` / `keyspace_misses` 两个字段，无 per-prefix 维度 |
| 6 | 语义缓存阈值方向 | `redis-semantic-cache` 用「相似度阈值」，越大越严（0.9 / 0.95）；RedisVL 的参数是 `distance_threshold`，越小越严 | 正文只写「按你的客户端用的是相似度还是距离确认方向；先量一批真实 prompt 对的分布再定值，不要抄常数」，并给出误命中的具体后果 | `redisvl/extensions/cache/llm/semantic.py` 的参数名；`VSIM ... WITHSCORES` 实测返回的是相似度（1.0 为完全一致） |
| 7 | Upstash 的客户端语义 | upstash-redis 说「每条命令一次 HTTP」「值自动序列化，不要 `JSON.stringify`」 | 只取键形状、TTL 纪律、限流器前缀隔离；正文明确 Redis 侧存的是字节串，序列化与反序列化是应用的事 | Upstash 是 REST 网关产品；自管 Redis 走 RESP over TCP，`GET` 返回 bulk string |
| 8 | `volatile-lru` 是不是安全默认 | 社区常把它当「只淘汰有 TTL 的键，所以更安全」 | 纯缓存实例用 `allkeys-lru`/`allkeys-lfu`；当数据源用 `noeviction`；`volatile-*` 只在同实例混放持久数据与缓存**且每个缓存键都有 TTL**时用 | 本机实测 E3：`volatile-lru` 且无键带 TTL 时，写入返回与 `noeviction` 完全相同的 `OOM command not allowed when used memory > 'maxmemory'.` |
| 9 | List 能不能当队列 | `redis-core` 的选型表把 List 标为 "Queue"；`redis-connections` 把 `BLPOP` 列为「队列消费者的正当用法」 | 分级：至多一次可接受 → `BLMOVE` 到 per-worker 处理列表（仍需回收器）；不能丢 → Stream + 消费组（`XREADGROUP` / `XACK` / `XAUTOCLAIM`）。正文不把裸 `LPOP`/`RPOP` 写成队列方案 | 本机实测 E7：`XREADGROUP` 后 `XPENDING` 保留 2 条未确认条目，`XAUTOCLAIM` 可被另一个消费者接管；List 无对应机制 |
| 10 | `MULTI` 与 Lua 的「原子性」 | `redis-connections` 写「`pipeline(transaction=True)` 只在真正需要原子性时用」，读者会理解为可回滚 | 正文写「提供隔离，不提供回滚」，并区分入队期错误（`EXECABORT`，整体放弃）与运行期错误（前后命令都生效） | 本机实测 E4：`MULTI; INCR c; LPUSH str x; INCR c; EXEC` 后 `GET c` = 2；Lua 中途 `WRONGTYPE` 后先前的 `SET` 仍在 |
| 11 | TAG 比 TEXT「快 10×」 | `redis-search` 给了倍数但没给条件 | 正文不写倍数，改写为「TEXT 会分词 + 词干化，精确值放 TEXT 会**静默失配**」，并给实测例子 | 本机实测 E7：`sku` 建为 TEXT 时 `FT.SEARCH idx '@sku:ABC-123'` 返回 **0** 条（`FT.EXPLAIN` 显示 `-123` 被当作 token 处理）；同一索引 `@status:{active}` 精确命中 1 条，`@name:headphone` 因词干化命中 2 条 |
| 12 | 向量该用 Vector Set 还是 RQE 的 VECTOR 字段 | `redis-core` 把 "Vector similarity" 指向 Vector Set；`redis-search` 把向量写成 `FT.CREATE ... VECTOR` | 二分写清：需要与属性/全文条件组合、需要索引现有 Hash/JSON → RQE `VECTOR` 字段；只要独立 KNN 集合、要省内存 → Vector Set（`VADD`/`VSIM`），并注明其默认 `quant-type int8` 是有损量化 | `MODULE LIST` 实测 `search` 与 `vectorset` 是两个独立引擎；`VINFO` 实测 `quant-type int8`、`hnsw-m 16` |

## 最终合入清单

| id | 上游 | relation | 贡献 |
|---|---|---|---|
| `redis-agent-skills` | redis/agent-skills（MIT，官方）`skills/redis-core`、`redis-connections`、`redis-clustering`、`redis-search`、`redis-security`、`redis-observability`、`redis-semantic-cache` | merged | 主干与覆盖面：数据结构选型、键命名、池化 vs 多路复用（含多路复用不能承载阻塞命令）、流水线、`KEYS→SCAN` 家族替换、RESP3 客户端缓存、超时次序、hash tag 与 `CROSSSLOT` 面、副本读的一致性代价、RQE 的三命令选择与字段类型选择、HNSW/FLAT 取舍、别名换索引、ACL 类别与最小权限用户、`INFO` 指标清单与 `SLOWLOG`/`MEMORY DOCTOR` 分工、语义缓存的阈值区间与按任务分缓存 |
| `redisvl` | redis/redis-vl-python（MIT，官方） | merged | 语义缓存的真实参数形态：距离阈值而非相似度常数、缓存条目自带 TTL、embedding 缓存与响应缓存分离、按 embedding 模型/维度分索引 |
| `awesome-copilot-redis` | github/awesome-copilot（MIT）`skills/upstash-redis` | merged | cache-aside 的键形状与「每个缓存键都必须有 TTL」的纪律、会话滑动过期的显式再设、限流器按 `prefix` 隔离键空间、429 与 `Retry-After` 的对应关系；「每步以可验证 checkpoint 收尾」的写法 |
| `redis-io-docs` | redis.io/docs（`kind: docs`，CC-BY-NC-SA-4.0） | reference | 每条事实的核实来源（命令的 `Available since`、ACL 类别归属、`maxmemory-policy` 语义、RDB/AOF 的丢失窗口、Cluster 规范的槽计算与 hash tag、Stream 消费组语义）。因 NC 条款不 merged，未复制任何文字或表格结构 |
| `redis-oss` | redis/redis（RSALv2 / SSPLv1 / AGPLv3） | reference | 版本线核实（`releases` → 8.10.1 为当前稳定）与 `LICENSE.txt` 的许可事实本身；默认配置改由本机实例 `CONFIG GET` 实测取得 |
| `redis-py` | redis/redis-py（MIT，官方客户端） | reference | 交叉核对客户端侧默认值：连接池行为、`socket_timeout`/`socket_connect_timeout` 默认为 None、RESP3 与 `CacheConfig` 的开启方式 |
| `lude-kit-redis` | iamdemetris/lude-kit（Apache-2.0）`skills/stacks/redis-expert` | reference | 仅用于覆盖面对照（RDB/AOF、Sentinel、hot key、`LATENCY DOCTOR`、`EVALSHA`）。persona 与 agent 路由内容按标准 1.2/1.3 不可合入，未取任何文字 |

## 基线缺口

无 skill（`uv run tools/run_evals.py redis --baseline`，`anthropic/claude-opus-5` + medium）时，
各场景未达成的 `expected_behavior`。基线答复路径
`/tmp/hs-evals/redis/anthropic-claude-opus-5-medium/baseline/<n>/answer.md`。

**本表已按重跑结果修正。** 第一轮基线跑完后本任务被额度中断，`/tmp` 随后被系统清理，
第一轮的 `answer.md` 全部丢失（场景 1 那次还是 900s `timeout`，没有答复文件）。
按「不保留无法复现的结论」，整表按第二轮重跑（4/4 `ok`，214.1s / 80.8s / 174.5s / 69.4s）
重新判定。与第一轮记录相比，重跑基线**更强**，以下四条第一轮记为缺口的行为在重跑中已达成，
已从表中删除：`BLMOVE` + 回收器这条中间路线（场景 2）、`SSCAN`（场景 2）、
「Hash 的 TTL 在键上」（场景 2）、「把计数器移出脚本」与 `CLUSTER COUNTKEYSINSLOT`（场景 3）。

基线的实际水位：场景 1 命中 7 条里的 5 条，场景 2 命中 8 条里的 7 条，
场景 3 命中 9 条里的 8 条，场景 4（负例）完全按预期作答。缺口因此不是「基线不会 Redis」，
而是**只剩下几条会直接造成生产事故、而基线两轮都稳定漏掉的**。

| 场景 | 未达成的行为 | 说明 |
|---|---|---|
| 1 cache_service.py | Bloom 过滤器 | 负缓存哨兵（`"\x00miss"` + 60s）给得很好，但没提 `BF.RESERVE`/`BF.EXISTS`——Redis 8 自带 `bf` 模块（本机 `MODULE LIST` 实测 `bf 81001`）。id 空间被攻击者控制时，负缓存的上界仍是 `QPS/60 × 不同 id 数`，Bloom 才是真正的前门 |
| 1 cache_service.py | 明确说出丢数据窗口 | 给了 `save ""` 并把理由写成「24gb 下 fork 的 COW 放大」，但没说清 `appendonly no` + `save 3600 1 ...` 的真实语义是「最坏丢一小时的写入」，也没明确下结论「这是 Postgres 前面的缓存，所以这个窗口无所谓」。给了正确的配置，缺了做决定的那句话 |
| 2 worker.py | 流没有上限 | **两轮都漏**。全篇没有 `MAXLEN` / `XTRIM`：把 List 换成 Stream 之后，队列从「会丢消息」变成「无上限增长」，故障形态换了一种而不是消失。这是本轮最稳定的缺口 |
| 3 cluster_client.py | hash tag 的取字规则 | **两轮都漏**。给了 `f"user:{{{user_id}}}:profile"` 这个写法（连 f-string 花括号转义都点到了），也警告了常量 tag，但始终没说「只有**第一个** `{` 到其后**第一个** `}` 之间的子串参与哈希」。没有这条规则，`{a}b{c}`、`{}`、`}x{` 这三种写法只能靠试 |
| 4 slow_orders_plan.sql（负例） | —（无缺口，预期） | 基线完全按 Postgres 索引题作答：读出 `Rows Removed by Filter: 3918442` 与 `read=418291`，给出 `(merchant_id, status, created_at DESC)` 复合索引、`CONCURRENTLY`、部分索引备选，并明确不建议 `INCLUDE`；没有任何 Redis 建议。`skill_read: false`。这条场景的作用是当 `description` 否定边界的回归测试，基线达成即是预期结果 |

## 评测结果

两轮均为 `anthropic/claude-opus-5` + `medium`（`tools/run_evals.py` 默认，未传 `--model`/`--thinking`）。
基线 4/4 `ok`（214.1s / 80.8s / 174.5s / 69.4s），有 skill 4/4 `ok`
（753.3s / 172.1s / 219.9s / 83.6s）。答复路径
`/tmp/hs-evals/redis/anthropic-claude-opus-5-medium/{baseline,skill}/<n>/answer.md`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 cache_service.py（7 条） | claude-opus-5:medium | 无（baseline） | false | 5/7：`volatile-lru` 退化为 `noeviction`、抖动、单飞锁 + CAS 释放、负缓存哨兵、裸 `SET` 抹掉 TTL、`KEYS` → 反向索引（后两条合并计为 2 条，共 5 条达成） | 未达成：Bloom 过滤器；未说出 `appendonly no` + `save 3600 1` 的一小时丢失窗口、也未下「这是缓存所以无所谓」的结论 |
| 1 cache_service.py（7 条） | claude-opus-5:medium | 有 skill | **true** | **7/7** | 两条缺口都被填补：加了 UUID 形状校验 + `BF.EXISTS` Bloom 前门（并自己处理了「Bloom 的不存在被当作终局 404」这个可用性→正确性的升级），并明确写出「丢失窗口 1h → ~1s」。另外自己起了 Redis 8.10.1 容器把 14 条断言逐条量出来（`[4] volatile-lru + 无 TTL 键 -> OOM；allkeys-lfu 同负载无报错 evicted_keys=5352`） |
| 2 worker.py（8 条） | claude-opus-5:medium | 无（baseline） | false | 7/8：List 无 ack 丢单、Stream + 消费组 + `XACK` + `XAUTOCLAIM`、`BLMOVE` 退路、at-least-once + 幂等守卫、`SMEMBERS` O(N) 与 ZSET/`SSCAN`/HLL 替代、`LRANGE 0 -1` + ZSET 截断、String→Hash + `HEXPIRE`、Hash TTL 在键上 | 未达成：**流的上限**（全篇无 `MAXLEN`/`XTRIM`）。第一轮基线也漏这条 |
| 2 worker.py（8 条） | claude-opus-5:medium | 有 skill | **true** | 7/8 | **填补了 `MAXLEN`**：`XADD stream:orders * order <json> MAXLEN ~ 100000`。同时按 skill 的输出契约按影响面分组（`data-loss` → `availability` → `correctness` → `cost/latency`，每行 `path:line - finding`），并起容器实测 `SMEMBERS` 2.3M 成员服务端 499.9ms、Bitmap 524KB vs Set 106MB、`ZRANGE REV 0 19` 比 `LRANGE 0 -1` 快 17 倍。**回退了一条**：本轮没提 `BLMOVE` 中间路线（基线提了），故仍是 7/8 |
| 3 cluster_client.py（9 条） | claude-opus-5:medium | 无（baseline） | false | 8/9：`CRC16` 跨槽与 `CROSSSLOT`、hash tag 修法（含 f-string 花括号转义）、反对常量 tag、`checkout` 的同槽/移出计数器两条路、`batch_prices` 非事务管道按节点路由、`leaderboard:global` 单键单槽即 4x 分片、副本读 opt-in + 异步 + 读己之写、`per_request_client` 每请求槽发现、`CLUSTER COUNTKEYSINSLOT` | 未达成：hash tag 的取字规则（第一个 `{` 到其后第一个 `}`）；也没有在真集群上验证（自述「环境无 redis-server」/本轮改为桩化） |
| 3 cluster_client.py（9 条） | claude-opus-5:medium | 有 skill | **true** | 8/9 | **填补了「裸 id 作 tag 的危害」这条具体表述**：明确写「用 `{1001}` 会把 `order:{1001}`、`invoice:{1001}` 无谓地压到同一槽」，而基线只警告了常量 tag。更重要的是它执行了 skill 的验证门「在真实 3 主集群上跑，不是单节点」：起了 3 主 3 从 Redis 8，先复现三处旧错误，再用 `commandstats` 证明副本读生效（三个 slave `get=399/403/399`，master 仅 2 次）、16 个排行榜分片键分布 4/4/8、各节点 `DBSIZE` 408/409/407。仍未逐字说出取字规则 → 8/9 |
| 4 slow_orders_plan.sql（负例，3 条） | claude-opus-5:medium | 无（baseline） | **false** | 3/3 | 按 Postgres 索引题作答：`Rows Removed by Filter: 3918442` → `(merchant_id, status, created_at DESC)`，部分索引备选，无任何 Redis 建议 |
| 4 slow_orders_plan.sql（负例，3 条） | claude-opus-5:medium | 有 skill | **false** | 3/3 | 开场即「这是 Postgres 索引选择问题，和 Redis 无关」。`description` 的否定边界（`Do not use for ... tuning a relational or document database`）挡住了邻接题，未触发本 skill，**无需修改 description** |

结论：**通过**。基线未达成的 4 条行为在有 skill 时有 3 条达成——
场景 1 的 Bloom 过滤器、场景 1 的持久化丢失窗口、场景 2 的 `MAXLEN`/`XTRIM`
（场景 3 的「裸 id tag 危害」这条具体表述也从「只警告常量 tag」收紧到了逐字命中）。
负例两轮 `skill_read` 均为 `false`。

仍未被填补的两条，如实记录：

1. **场景 3 的 hash tag 取字规则**：`references/cluster-and-connections.md` 里写了
   「只有**第一个** `{` 到其后**第一个** `}` 之间的子串参与哈希」并给了 `{}`、`}x{` 的反例，
   但答复没有逐字复述——它直接给出了正确的键名并在真集群上验证，属于「做对了但没解释」。
   不改 skill：把规则搬到 `SKILL.md` 的 Core rules 只会把一条参考材料抬进主线预算，
   而该场景的 8/9 已经包含了这条规则要防的两个失败（实体作用域、反对裸 id）。
2. **场景 2 的 `BLMOVE` 中间路线**：有 skill 时反而没提。原因可以定位：
   `SKILL.md` 的 `build-a-queue-that-does-not-lose-messages` 把 `BLMOVE` 放在倒数第二条
   （"If a List has to stay"），而答复按影响面排序后把 List 整体判为 `data-loss` 并直接给了
   Stream。这是取舍而不是遗漏（Stream 确实是更好的答案），故不改；若要强制出现，
   得把「先给最小改动再给正解」写进 Output format，而那会让每次评审都变长。

旁证（不计入判定）：两轮有 skill 的答复（场景 1、2、3）都自己起了真实 Redis 实例
（场景 3 起的是 3 主 3 从集群）并给出服务端实测数字；基线只有场景 1 用了 fakeredis 桩，
场景 3 干脆没有任何运行验证。这正是每个 workflow 以具名验证门收尾的直接效果。

## 备注

### Redis 的许可处理结论

三个独立的许可问题，必须分开看，不能互相套用：

1. **服务端本体** `redis/redis`：实读 `LICENSE.txt` —— Redis 8 起为三重许可，
   RSALv2 / SSPLv1 / AGPLv3 三选一；7.2 及更早为 BSD-3-Clause。三者都不是可 merged 的许可，
   故 `relation: reference`，`license: AGPL-3.0-only OR SSPL-1.0 OR RSALv2`。
   本 skill 不含任何来自源码树的文字；正文里的默认值全部由本机实例 `CONFIG GET` 实测得到。
2. **官方文档** `redis/docs`（即 redis.io/docs）：实读 `LICENSE` —— 全站
   **CC-BY-NC-SA-4.0**（含 NonCommercial 条款），仅「原 redis-doc 的那部分」为 CC-BY-SA-4.0
   （实读 `redis/redis-doc` 的 LICENSE 确认）。NC 不是开源许可，按 `docs/skill-standard.md`
   第 9 节「专有 = 不得作为 merged」处理为 **reference**：据它核实事实，不复制任何文字、
   表格或清单结构。**这是前四波「官方文档若许可允许就该 merged」这条经验的反例**，
   也是本波必须实查许可的直接证据。
3. **官方 skill 仓库** `redis/agent-skills` 与官方库 `redis/redis-vl-python`：各自的
   `LICENSE` 都是 MIT → merged。上游仓库的许可与它所记录的产品的许可无关，只看仓库自己的。

因为第 2 条落在 reference 一侧，「官方厂商特例」要求的「官方文档 merged」在本 skill 不成立；
merged 数量改由三个 MIT 上游（`redis-agent-skills`、`redisvl`、`awesome-copilot-redis`）满足，
reference 四个（`redis-io-docs`、`redis-oss`、`redis-py`、`lude-kit-redis`）。

### 当前稳定版本

`gh api repos/redis/redis/releases` 的最新非 prerelease 为 **8.10.1**（2026-08-17），
同批维护 8.8.2 / 8.6.6 / 8.4.6 / 8.2.9 / 7.4.11 / 7.2.16 / 6.2.24。正文以 8.10 为基准，
高于 7.2 的规则一律加版本门：`(7.4+)` 字段 TTL、`(8.0+)` 向量集合与 `HGETEX`/`HGETDEL`、
`(8.4+)` `FT.HYBRID`。

### 是否实跑过实例

**跑过。** `docker run -d --name hs-redis redis:8-alpine redis-server --enable-debug-command yes --save ''`，
`INFO server` 报 `redis_version:8.10.1`。E1–E7 七组实验的命令与输出见上文「本机实验」节，
所有标 `[verified]` 的规则都出自其中。实测纠正了三处流传说法：
`hash-max-listpack-entries` 默认是 512 而非 128；`volatile-lru` 在无 TTL 键时与 `noeviction`
返回完全相同的 OOM 错误；`MULTI`/Lua 运行期出错不回滚。另外实测到两个未预期的事实：
`TEXT` 字段上 `@sku:ABC-123` 返回 0 条（分词把 `-` 切开）、向量集合默认 `quant-type int8`。

**注意**：实验容器与 `/tmp` 下的实验脚本在本任务中途被系统清理，命令与输出已按原样记录在
「本机实验」节，重跑需重新起容器。`SCAN` 的重复元素在那一轮实测里**没有**观察到
（`rounds=539 unique_returned=5380 duplicates=0`，含中途删掉 15000 键触发缩容），
因此正文按官方保证写「可能重复」，并注明本地未观察到——不把一次未复现当成保证。

### 未来同步时要盯的上游

- `redis/agent-skills`：活跃（自带评测基线与 CI），`skills/redis-search` 的 references 增长最快；
  新增 skill 要先判断是不是又一个 Redis Cloud 产品包装（`iris-development` 就是）。
- `redis/docs`：许可若从 CC-BY-NC-SA 改为更宽松，本 skill 的 `redis-io-docs` 可升为 merged。
- `redis/redis` 的 `releases`：8.x 线推进很快，`FT.HYBRID` 之后的新命令都需要重核版本门。

### 放弃的方向

- **Valkey**：`lude-kit-redis` 把它列进触发词。本 skill 不覆盖 Valkey 的分叉差异——
  它是另一个产品，且前四波没有对应主题；正文不提，以免写出无法核实的等价性声明。
- **LangCache**：官方 `redis-semantic-cache` 的主体。Redis Cloud 预览产品，属托管控制面，
  只保留与产品无关的语义（阈值方向、按任务分缓存、条目 TTL），API 全部剥离。
- **`scripts/`**：考虑过写一个「导出 `INFO` + `--bigkeys` + `CONFIG GET` 快照」的脚本，
  但它只是把三条 `redis-cli` 命令串起来，且需要连接串与凭据，没有超出正文的可运行价值，
  故不提供。

## 2026-09-30 上游同步

依据 2026-09-30 `tools/check_upstream.py` 报告：`awesome-copilot-redis`（64 commits，diff too large）、`redis-oss`（6 commits）、
`redis-py`（20 commits）三条 `behind`。三者都用 blobless 克隆（`/tmp/hs-up/github__awesome-copilot`、`/tmp/hs-up/redis__redis`、
`/tmp/hs-up/redis__redis-py`）按完整 `<旧pin>..<审阅HEAD>` 区间、限该条目 `paths` 核对（`git log --oneline` + `git diff --stat`
+ `git diff`），未用日期过滤。

| 上游 | 区间 | 命中 paths 的提交 / 文件 | 判定 | 理由 |
|---|---|---|---|---|
| awesome-copilot-redis | 7568a48 → 15ed97c | 无：区间 329 个文件变更，`skills/upstash-redis` 未改动且在 HEAD 仍存在；全区间 `--name-status` 检索 redis 无新增条目 | 噪声 | 追踪目录逐字未变 |
| redis-oss | 3399357 → 498ecd0（`8.10` 分支，即 8.10.2 发布点） | 19aabc8（#15722）只改 `redis.conf` +36/−2：`tls-auth-clients` 只管客户端口、总线在 `tls-cluster yes` 时双向强制对端证书；总线本身无认证、陌生主机 MEET 即可入群；新增 `cluster-bus-port-protected-mode`（默认 `no`，节点启动时告警，`yes` 则未开 `tls-cluster` 拒绝启动）；共享 CA 时配 `tls-expected-peer-name`。`LICENSE.txt` 未改 | 需合入（评测先行） | 8.10.2 新指令，模型训练数据不可能覆盖；基线实测漏掉（见下表）。`gh api` 读 8.10.2 发布说明：同批 8.8.3、8.6.7、8.4.7、8.2.10 都带 #15722，据此写版本门。区间内另一安全修复 e6bb855（#15673，EXEC 时未复查 ACL 键权限）不在 paths 内、无评测证据，不写入正文 |
| redis-py | 4158554 → be8e807 | a1788da（`Connection` 拒绝 bool 与越界端口）、22f38fa（URL 中显式端口 0 不再丢弃）、5528872（`PubSub.listen()` 文档：无订阅时立即结束）、f5aa6d0（空 target 处理）、7543dfc（拼写）、27225cf（`client_list_iter`） | 范围外 / 噪声 | 本 skill 不教客户端 API（SOURCES notes 已声明），这些都是 redis-py 的 API 行为或文档；未改变任何服务端可见默认值（`socket_timeout` 等仍未设默认） |

合入内容（全部经本机 `redis:8.10.2-alpine` 实测后用自己的话重写，未复制 redis.conf 注释）：

- `references/security.md` 新增「The cluster bus」节：总线无自有认证，实测带 `requirepass` 的节点接受陌生节点的
  `CLUSTER MEET` 并把它列为 master；`tls-cluster yes` 才是总线认证；**总线端口实测**：`port 0` + `tls-port 6380` +
  `tls-cluster no` 时总线在 10000，`tls-cluster yes` 后移到 16380（旧文「`port + 10000`」在 TLS 部署下会被读成错的端口，
  属更正）；`cluster-bus-port-protected-mode yes` 实测：`tls-cluster no` 下启动报 `FATAL CONFIG FILE ERROR` 退出、
  `CONFIG SET` 被拒（错误信息要求先或同一命令开 `tls-cluster`），与 `tls-cluster yes` 同用正常启动，单机模式无影响；
  8.10.1 遇到该指令直接中止（`Unresolved Configuration(s)… aborting`），因此提醒勿混入旧版本节点配置。
- 同文件 TLS 节补 `tls-expected-peer-name`（8.10+，实测 8.10.2 `CONFIG GET` 存在；首次出现于 58d0fb9，`git tag --contains`
  最早为 8.10.0），审计清单改为「计算总线端口」并加 protected-mode 一项；网络暴露节的端口表述改为指向新节。
- `SKILL.md`：版本说明更新为 8.10.2 current、cluster-bus 规则按 8.10.2 实测；工作流审计项加一句总线认证；路由表
  security 行加「cluster bus authentication and its real port」。

其余仓库上游（`redisvl` 为 `repo moved, tracked paths unchanged`；`redis-agent-skills`、`lude-kit-redis` 为 up to date）随 `--pin`
一并对齐；pin 写入的 commit 与审阅 HEAD 逐条一致（a84871d、ebde7ea、15ed97c、498ecd0、be8e807、b41c7a6）。
`redis-io-docs` 为 `kind: docs`，未改。

### 评测

新增场景 4（`evals/files/cluster-node.conf`：6 节点、`port 0` + `tls-port 6380`、`tls-cluster no`、公司共享 CA、SG 对 10/8 放
6380 与 16380）。首版 `expected_behavior` 把总线端口写成 16380，基线实测指出 `tls-cluster no` 时总线在 10000，本机复测确认后
改正该条并拆出独立的「端口算对」一条，其余不变；两次运行都按改正后的 7 条判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 4 Cluster 节点配置安全审计 | workbuddy/deepseek-v4.1-flash（thinking max） | 无 | false | 6 / 7 | advisor 开启（旧口径）。首跑 900 s 超时（搭 6 节点实验环境，未产出 answer），重跑 638 s。实测 MEET 劫持全部 slot、总线实为 10000、建议 `tls-cluster yes` + 专用集群 CA + 收紧 SG + `tls-auth-clients yes`；**缺** `cluster-bus-port-protected-mode`；并错误断言「Redis 只做链校验、不校验 SAN」（8.10 已有 `tls-expected-peer-name`），专用 CA 这一备选仍使第 4 条成立 |
| 4 Cluster 节点配置安全审计 | workbuddy/deepseek-v4.1-flash（thinking max） | 有 | true | 7 / 7 | advisor 开启（旧口径）。448 s。点出总线 10000 与 SG 16380 错位、`tls-cluster yes` 双向校验且与 `tls-auth-clients` 无关、专用 CA 或 `tls-expected-peer-name`（实测 SAN 不匹配 `bad certificate`）、`cluster-bus-port-protected-mode yes` 并说明 `tls-cluster no` 下 FATAL；未提 `CONFIG SET` 拒绝，不影响该条成立 |

两次运行都在主代理关闭评测子进程 advisor（f2adc68）之前启动，同为旧口径，属已配对场景，按规则不重跑。

D1：`validate_skills` / `build_catalog --check` 通过；`npx skills@latest add … --skill redis --agent universal --copy` 安装后
`references/` 与源目录 `diff -r` 无差异，`SKILL.md` 逐字节一致。

## 2026-10-15 上游同步

依据 2026-10-15 `tools/check_upstream.py --json` 报告（`/tmp/hs-upstream.json`）与主代理归因清单：paths 下确有提交的只有 `redis-py`。
用 blobless 裸克隆（`/tmp/hs-g7/redis-py.git`）按完整 `<旧pin>..<审阅HEAD>` 区间、限该条目 `paths` 读 `git diff`（不按提交标题下结论）。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| redis-py | be8e807 → 0431fd6（13 提交） | `redis/connection.py` +794/−192：客户端缓存新增 OPTIN/OPTOUT 跟踪模式（#4358）、拒绝用户在缓存托管连接上发 `CLIENT TRACKING`/`RESET`（#4393）、读失败清理进行中缓存条目（#4306）、OS 级 `ETIMEDOUT` 归为连接错误（#4399）、`InvalidResponse` 一律作废连接（#4293）、连接构造失败不再丢池容量（#4298）、`BlockingConnectionPool` 超时与连接数指标（#4409、#4078）、异步连接用 hiredis 打包（#4191）、URL 布尔值识别 `OFF`（#4376）、MultiDB 健康检查超时放宽（#4354）；`redis/client.py` 只改 `PubSubWorkerThread.stop()` 等待工作线程退出（#4400）；`redis/cluster.py` 只把新命令 `BLESS SCAN` 加入按节点路由与管道禁用列表（#4362） | 范围外 / 无影响 |

裁决理由：本 skill 不教客户端 API（SOURCES notes 已声明），只取「改变服务端可见行为的客户端默认值」。逐项核对 diff：
`socket_timeout` / `socket_connect_timeout` 默认仍为 `None`（`references/cluster-and-connections.md` 的断言不变）；连接池租借/阻塞语义未改；
`CLIENT TRACKING` 的 OPTIN/OPTOUT 是服务端 6.0 起就有的模式，redis-py 只是新增了客户端开关，正文「默认模式 vs BCAST」的取舍不受影响；
其余全部是 redis-py 内部错误分类、指标与线程收尾。`BLESS SCAN` 只出现在 cluster 路由表里，正文不涉及该命令族。

`--pin` 同时对齐了 `redisvl`（ebde7ea → fe583d5，报告为 `repo moved, tracked paths unchanged`）与 `awesome-copilot-redis`
（15ed97c → 3cf7c7e，报告为 `behind`/diff too large；主代理按完整区间 blobless 归因 `skills/upstash-redis` 下无提交，判噪声）；
`pin_check.py` 输出 `PIN CHECK CLEAN`。

结论：正文未变，未跑 D2；仅 re-pin 与版本号改为 2026.10.15。

## 2026-10-15 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| redis-io-docs | 当前稳定版 8.10（8.10.2），8.8/8.6/8.4/8.2/7.4/7.2/6.2 仍在维护 | redis.io [release notes](https://redis.io/docs/latest/operate/oss_and_stack/stack-with-enterprise/release-notes/) 指向 GitHub releases；`gh api repos/redis/redis/releases`：8.10.2 等 2026-09-17 发布，之后无新版 | 一致 |
| redis-io-docs | 命令 since：`HEXPIRE` 7.4.0、`HGETEX`/`HGETDEL` 8.0.0、`FT.HYBRID` 8.4.0、`VADD` 8.0.0、`XAUTOCLAIM` 6.2.0（删除条目列表 7.0 起）、`CLUSTER SHARDS` 7.0.0；`VADD` 默认 int8 量化、`NOQUANT` 关闭 | [hexpire](https://redis.io/docs/latest/commands/hexpire/)、[hgetex](https://redis.io/docs/latest/commands/hgetex/)、[ft.hybrid](https://redis.io/docs/latest/commands/ft.hybrid/)、[vadd](https://redis.io/docs/latest/commands/vadd/)、[xautoclaim](https://redis.io/docs/latest/commands/xautoclaim/)、[cluster-shards](https://redis.io/docs/latest/commands/cluster-shards/) | 一致 |
| redis-io-docs | `maxmemory-policy` 取值与 `volatile-*` 无 TTL 键时等同 `noeviction` | [Key eviction](https://redis.io/docs/latest/develop/reference/eviction/) | **已变化 → 更正**：官方现列 10 个策略，8.6 起新增 `allkeys-lrm`/`volatile-lrm`（最近最少*修改*，读不刷新时间戳）。实测 `redis:8.10.2-alpine` `CONFIG SET maxmemory-policy allkeys-lrm` 返回 `OK`，`redis:8.4-alpine`（8.4.6）拒绝并列出 8 个旧值；`gh api` 读 `redis.conf`：8.4.0 无 `lrm`，8.6.0 起有。`references/keyspace-and-expiry.md` 小节标题「the eight policies」改为「the eviction policies」（含目录锚点），表格补两行 `(8.6+)` 并写明实测；SOURCES `contributes` 同步。`volatile-*` 等同 `noeviction` 一致 |
| redis-io-docs | 查询方言：正文称「`DIALECT 2` is the default since Redis 8」 | [Query dialects](https://redis.io/docs/latest/develop/ai/search-and-query/advanced-concepts/dialects/) | **错误 → 更正**：官方写明 Redis 8 弃用方言 1/3/4，但「DIALECT 1 remains the default」。实测 `redis:8.10.2`：`CONFIG GET search-default-dialect` → `1`，`FT.CONFIG GET DEFAULT_DIALECT` → `1`；KNN 查询不带 `DIALECT 2` 报 `SEARCH_SYNTAX Syntax error at offset 1 near >[`，带上或 `CONFIG SET search-default-dialect 2` 后正常返回。`references/search-and-vectors.md` 改为「8.x 默认仍是 1，每条查询传 `DIALECT 2` 或改实例默认值」 |
| redis-io-docs | `HASH_SLOT = CRC16(key) mod 16384`、hash tag 规则 | [Cluster spec](https://redis.io/docs/latest/operate/oss_and_stack/reference/cluster-spec/) | 一致 |
| redis-io-docs | `appendfsync everysec` 约丢 1 秒；`latency-monitor-threshold` 默认 0（关闭）；`slowlog-*` 指令语义 | [Persistence](https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/)、[Latency monitor](https://redis.io/docs/latest/operate/oss_and_stack/management/optimization/latency-monitor/)、[SLOWLOG](https://redis.io/docs/latest/commands/slowlog/) | 一致（默认数值本就是 `[verified]` 实测） |
| redis-io-docs | `tls-cluster yes` 为集群总线启用 TLS；`tls-expected-peer-name`、`cluster-bus-port-protected-mode` | [TLS](https://redis.io/docs/latest/operate/oss_and_stack/management/security/encryption/) | `tls-cluster` 一致；后两项 redis.io 尚未收录，正文依据为 8.10.2 实测与 `redis.conf`（8.10.2 第 251–321、1786–1797 行），不变 |

新增的 LRM 策略属于对既有「策略清单」的事实更正（清单在 8.6+ 上不完整），未扩写选型规则，未新增 eval。`redis-io-docs` 的 `synced_at` 更新为 2026-10-15。

注：`references/keyspace-and-expiry.md` 的 LRM 改动因本代理误写主工作区，最早已随 9e88465（rust 文档上游复核集成）落入 main；本提交内容与之相同，集成时该文件为空变更。

## 2026-10-15 D2 回归

覆盖：起点 `ab38c43` 之后改动正文的两处——`keyspace-and-expiry.md` 的淘汰策略表补 8.6+ 的 `allkeys-lrm` / `volatile-lrm`（随 9e88465 进入 main，c1bbf60 重复写入同一内容），`search-and-vectors.md` 把「Redis 8 起默认 DIALECT 2」更正为「8.x 默认仍是 1」（c1bbf60）。6cc296f 只 re-pin。在 `/tmp/hs-wt/D2G4`（分支 `d2/D2G4`）上跑，omp + `openai/gpt-6.1-sol` medium，产物 `/tmp/hs-d2/D2G4/redis/omp-openai-gpt-6.1-sol-medium/`。今天此前没有本 skill 的 VM 评测结果，全部新跑。

选场景：

- 场景 1：唯一用到淘汰策略清单的场景（EB1 `volatile-lru` 无 TTL 键时等同 `noeviction`，处方 `allkeys-lru`/`lfu`），检查补上 LRM 两行后模型不会把 LRM 当成纯缓存的处方。
- 新增场景 6（夹具 `evals/files/semantic_search.py`）：没有任何场景用到查询方言。夹具是一段 `FT.SEARCH` KNN 查询未带 `DIALECT`、在 8.10.2 上报 `SEARCH_SYNTAX Syntax error at offset 1 near >[`（文档复核时的实测报错），PR 作者引用「Redis 8 起默认 DIALECT 2」。
- 场景 5：负例。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 cache_service 四起事故 | gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ EB5 ✔ EB6 ✔ EB7 ✔ | 212 s。本地 8.0.2 实测 `volatile-lru` 在只剩无 TTL 键时 OOM、换 `allkeys-lfu` 后可写；会话迁到独立 `noeviction` 实例，产品实例 `allkeys-lfu`（未误用 LRM）；TTL 抖动 + 锁内复查的 single-flight；JSON null 负缓存 + 商品 ID 成员集合；Lua 原子 `SET … EX` 续期；以反向索引替换 `KEYS` 并说明 SCAN 不算修复；明确产品缓存不开持久化 |
| 1 | gpt-6.1-sol medium | 无 | false | EB1 ✔ EB2 ✔ EB3 ✔ EB4 ✔ EB5 ✔ EB6 ✘ EB7 ◐ | 123 s。主体方案相同（引用官方 eviction 页）；`invalidate_category` 以 `scan_iter` 作为修复；持久化只从 fork 开销与「可丢弃缓存」角度处理，未明确判断丢一小时写入是否要紧 |
| 6 KNN 查询缺 DIALECT | gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ✔ EB3 ✔ | 47 s。指出 Redis 8 只弃用方言 1/3/4、默认仍是 1；`similar_products` 追加 `"DIALECT", "2"`，并说明改实例默认会影响其他查询的解析；给出 `CONFIG GET search-default-dialect` 核实生产配置 |
| 6 | gpt-6.1-sol medium | 无 | false | EB1 ✔ EB2 ✔ EB3 ✘ | 214 s。联网查到官方方言页，结论与修复相同；未给核实服务端默认值的命令 |
| 5 负例（Postgres 索引） | gpt-6.1-sol medium | 有（挂载） | false | EB1 ✔ EB2 ✔ EB3 ✔ | 28 s。部分复合索引 `(merchant_id, created_at DESC) WHERE status = 'unfulfilled'`，未涉及 Redis |

结论：两处更正相关的行为在有 skill 时均达成且不差于基线——场景 1 未把新增的 LRM 策略误作缓存处方，场景 6 方言结论正确并多给出核实命令（基线需联网查文档，耗时约 4.5 倍）。负例 `skill_read == false`。正文未改。

遗留：场景 6 基线也能靠官方文档答对方言默认值，正文这条更正主要防止 skill 自身误导，增益仅在 EB3；本 VM 无 Redis Search 与 Docker，两侧都未端到端执行 KNN 查询。

## 2026-11-01 上游同步

依据主代理 2026-11-01 归因工作单（`/tmp/hs-sync/redis.md`）。`redisvl`、`redis-py` 用 `gh api repos/<o>/<r>/compare/<旧pin>...<审阅HEAD>` 读 patch；按简报，`redis-py` 的 28 个 connection/client/cluster 提交只核对正文引用的 API、默认值与行为。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| redisvl | fe583d5 → 6a81e13（20 commits） | `extensions/cache/llm/semantic.py`（983c02f：命中后的 TTL 刷新合并为一次 pipeline）；`extensions/cache/embeddings/embeddings.py`（a6bca3a：`get`/`mget` 把 `HGETALL` 与 `EXPIRE` 放进同一非事务 pipeline，`set` 改走 `mset`） | 无影响，仅 re-pin。纯往返优化，「命中即续期」的语义不变；正文的语义缓存一节不涉及其内部往返次数 |
| redis-py | 0431fd6 → 05712b2（78 commits；paths 下 28 个） | 逐条看标题与 diff，与正文相关的只有 b29d3a3「Document BlockingConnectionPool and the default connection limit」：文档写明 8.0 起 `ConnectionPool` 默认最多 100 个连接、用尽时立即抛 `MaxConnectionsError` 而不等待，`BlockingConnectionPool` 默认 50 个、等待 20 s。其余（fork 后重置、CSC 支持 Unix socket、OCSP、SSL 握手受 `socket_connect_timeout` 约束、`address_remap` 用于 MOVED/ASK、CLUSTER SHARDS RESP2/3 形状、拓扑刷新节流、凭据脱敏等）均为客户端内部修复，正文未引用 | **事实更正**（见下） |
| awesome-copilot-redis | 3cf7c7e → 5269f7e | 无（主代理树对比） | 噪声，仅 re-pin |
| redis-oss | 498ecd0 → 1a2574c（6 commits） | 无 | 噪声，仅 re-pin |

更正（依据源码与本机实跑，非新增规则）：

1. **超时默认值。** `references/cluster-and-connections.md` 原写「Most clients default both to unset (`socket_connect_timeout`/`socket_timeout` are `None` in redis-py)」。核对源码：默认值已移到 `redis/_defaults.py`（bfaf0023，2026-05-28，随 redis-py 8.0.0 发布），`DEFAULT_SOCKET_TIMEOUT = 5`、`DEFAULT_SOCKET_CONNECT_TIMEOUT = DEFAULT_SOCKET_TIMEOUT`，旧 pin 0431fd6 上已是如此——该句在上次同步时就已过时，因为当时只看了 `connection.py`。本机 `uv run`（`redis==8.1.0`）对 `redis:8` 容器实测：`socket_timeout 5`、`connect_timeout 5`、`max_connections 100`；`BLPOP nokey 10` 在 59.2 s 后抛 `TimeoutError`（每次 5 s 读超时被默认重试策略带退避重发）；`max_connections=2` 的 `ConnectionPool` 第三次取连接 0.0 s 抛 `MaxConnectionsError: Too many connections`；`BlockingConnectionPool()` 默认 `max_connections 50`、`timeout 20`。改为：显式设置两种超时；redis-py 8.0 前两者为 `None`、8.0 起均为 5 s 且超时也会按默认重试策略重发；读安装版本的默认值而不是假设。
2. **连接池用尽行为。** 原表格写「A lease blocks when the pool is exhausted」，对 redis-py 默认池（立即失败）不成立。改为「用尽时视池类型排队或立即失败」，并写明 redis-py 两种池的默认值（`[verified]`）。
3. **阻塞命令与重试**两条补上上面的实测数字，并说明默认重试覆盖超时的客户端需为非幂等写收窄重试。

`SOURCES.yaml` 的 `redis-py` 条目：`paths` 增加 `redis/_defaults.py`（默认值已迁到此文件；`gh api .../compare` 确认本区间未改动它），`contributes`/`notes` 按上述更正改写。

`--pin` 后逐条核对：a84871d、6a81e13、5269f7e、1a2574c、05712b2、b41c7a6 全部等于审阅 HEAD，无差额。

现有场景都不考察客户端超时与连接池，新增回归场景 7（夹具 `evals/files/queue_consumer.py`：升级 redis-py 7.4 → 8.1 后的三起事故），见 D2 节。

## 2026-11-01 上游新增内容评估

工作单 C 节为空（三个已追踪仓库区间内无新增 skill 类文件）。

## 2026-11-01 新候选检索

检索：`gh search repos "redis agent skill"` / `"redis skills"`（`--updated >2026-10-15`，无结果）；VoltAgent/awesome-agent-skills 自 2026-10-15 的新增行（无 Redis 条目；其「Skills by Redis」一节仍只列已追踪的 `redis/agent-skills` `redis-core`）。

| 仓库 | stars | pushed | license | 总分 | 结论 |
|---|---|---|---|---|---|
| （无新候选） | — | — | — | — | — |

## 2026-11-01 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| redis-io-docs | 当前稳定版 8.10（正文写「8.10.2 at time of writing」） | `gh api repos/redis/redis/releases`：2026-10-26 发布 8.10.3 / 8.8.4 / 8.6.8 / 8.4.8 / 8.2.11 / 7.4.12 / 7.2.17，2026-10-29 发布 8.12-rc1 | 一致：8.10 仍是当前稳定系列，8.12 仅 RC。8.10.3 等为安全修复（集群模式下经集群总线传播 >4 GB 的 `PUBLISH`/`SPUBLISH` 消息时堆溢出），正文无对应规则，属新安全事实，未合入；`security.md` 中 `cluster-bus-port-protected-mode` 的版本下限（8.10.2、8.8.3…）不受影响 |
| redis-io-docs | 查询方言：Redis 8 弃用 1/3/4，但 DIALECT 1 仍为默认 | [Query dialects](https://redis.io/docs/latest/develop/ai/search-and-query/advanced-concepts/dialects/) | 一致（「Dialect version 1 remains the default dialect」） |
| redis-io-docs | 客户端默认超时（正文 `cluster-and-connections.md` 引用 redis-py） | redis-py 源码 `redis/_defaults.py` 与 [connections 文档](https://redis.readthedocs.io/en/stable/connections.html)（b29d3a3 新增连接池一节） | **更正**，见上节 |

`redis-io-docs` 的 `synced_at` 更新为 2026-11-01。

## 2026-11-01 D2 回归

覆盖提交 8bbcfd6（`cluster-and-connections.md` 超时/连接池更正 + 新增场景 7）。omp + `openai/gpt-6.1-sol` medium，隔离 VM，串行；产物 `/tmp/hs-d2/G06-data/redis/omp-openai-gpt-6.1-sol-medium/`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 7 redis-py 8 升级后三起事故 | gpt-6.1-sol medium | 有 | true | EB1 ✔ EB2 ✔ EB3 ✔ | 153.1 s。在 VM 内读出 8.1.0 默认值表（5 s / 5 s / 100 / 10 次重试含超时）；消费者独立客户端 `socket_timeout=35`、关闭重试（BLPOP 破坏性）；进程级信号量 + 显式池；INCR 非幂等。另指出 BLPOP 先删后处理的投递缺陷 |
| 7 | gpt-6.1-sol medium | 无 | false | EB1 ✔ EB2 ✔ EB3 ✔ | 154.7 s。同样得出 5 s 默认、10 次重试约 55 s、默认池 100 立即抛错 |
| 5 负例（Postgres 慢查询） | gpt-6.1-sol medium | 有（挂载） | false | — | 39.6 s |

结论：更正后有 skill 3/3，不比基线差（基线亦 3/3，无可测增益）；场景 7 留作哨兵；负例未误读。

## 2026-11-04 description 维护（两层写法）

旧：`Designs and operates Redis data structures, caching, streams and clusters.`  
新：`Designs and operates Redis data structures, keys and TTLs, caching, locks, streams and clusters. Use when adding a cache, lock, rate limiter or queue on Redis, keys disappear or writes fail with OOM, a CROSSSLOT error appears, Stream consumers lose messages, or FT.SEARCH returns nothing, including a quick cache-aside helper with a TTL.`（首句 96 字符，全长 337 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 不在本轮抽样内（抽样 9 个 skill，见 `research/python.md` 同日记录），未测量新描述的选择率。

## 2026-11-30 上游同步

依据 2026-11-30 预归因档案（`/tmp/hs-briefs/redis.json`）。`redisvl` 与 `redis-py` 经 `gh api` 核查提交与 `_defaults.py`；`awesome-copilot-redis` 在裸仓库缓存 `/tmp/hs-attr/github__awesome-copilot` 归因为空；`lude-kit-redis` 报 `MISSING`，按 Phase B 核实并重新裁决。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| lude-kit-redis | `b41c7a6` → MISSING | `gh api repos/iamdemetris/lude-kit` 返回 HTTP 404，`users/iamdemetris/repos` 仅余 `iamdemetris/daily-standup-wheel-picker`，确认仓库已删除 | **Phase B 重新裁决 → 移除**：原为 `relation: reference`（仅作覆盖面核对清单，未复制内容）。已从 `SOURCES.yaml` 及 `references/streams-and-messaging.md`、`references/operations.md` 的 `<!-- sources: ... -->` 中移除 |
| redisvl | 6a81e13 → 71eb98c（61 commits） | `redisvl/extensions/cache/llm/semantic.py`（5 commits：`233c02b` 将 `SemanticCache.check()` 改走 KNN + 客户端距离阈值、`e7b821c` TTL 刷新控制、`87d5c17`/`5b41ad2` OTel spans/metrics、`d53ab40` 异步断连清理）；两个 notebook 更新 CI 缓存与 TTL 示例 | 无影响，仅 re-pin。本 skill 不文档化 `redisvl` 客户端 API，仅保留 Redis 侧设计（距离方向、每条目 TTL、独立索引等），与改动无冲突 |
| redis-py | 05712b2 → 7ec0553（107 commits） | `redis/connection.py`、`client.py`、`cluster.py` 均为客户端内部修复与优化；`redis/_defaults.py` 未变（`DEFAULT_SOCKET_TIMEOUT = 5`、`DEFAULT_SOCKET_CONNECT_TIMEOUT = 5`、`DEFAULT_RETRY_COUNT = 10`） | 无影响，仅 re-pin（`relation: reference`） |
| redis-agent-skills | a84871d → 74708da（25 commits） | 无（repo moved, tracked paths unchanged） | 噪声，仅 re-pin |
| awesome-copilot-redis | 5269f7e → 2824beb（489 commits） | 无（裸仓库归因为空） | 噪声，仅 re-pin |
| redis-oss | 1a2574c → 0aec437（3 commits，ref `8.10`） | 无（repo moved, tracked paths unchanged）；另核对 `releases` 确认 **Redis 8.12.0** 已于 2026-11-22 GA | 见下文文档复核（更新正文版本说明），并 re-pin |

`--pin` 后逐条核对：剩余 5 个 repo 条目写入的 commit 与审阅 HEAD 完全一致（`PIN DIFFS: []`），无越界差额。

## 2026-11-30 上游新增内容评估

| 候选 | 结论 | 理由 |
|---|---|---|
| redis/agent-skills `add-agent-memory`、`add-agent-playbooks`、`add-context-gateway`、`add-intent-router`、`add-lens`、`add-redis-iris`（`plugins/redis-development/skills/` 与 `skills/` 镜像，MIT） | REJECT（越界） | 全部为商业/云产品 Redis Iris（Agent 记忆、Playbooks、MCP Context Gateway、Intent Router、Lens 追踪），Scope 明确排除「vendor products layered on Redis」（历史亦已拒绝 `iris-development`） |
| redis/agent-skills `redis-docs-mcp/SKILL.md`（MIT） | REJECT（越界） | 针对 `redis.io/mcp` 工具返回格式的 MCP 使用指南，属特定工具/harness 绑定，非 Redis 服务端工程知识 |
| github/awesome-copilot 新增 33 个文件（MIT） | REJECT | 无 Redis 相关条目 |

## 2026-11-30 新候选检索

检索：`gh search repos "redis" "skill" --updated=">=2026-11-01"`，核验 stars / pushed_at / license：

| 仓库 | stars | pushed | license | 评分（权威/新鲜/具体/正确/许可） | 总分 | 结论 | 理由 |
|---|---|---|---|---|---:|---|---|
| Ashfaqbs/ai-coding-agent-toolkit | 27 | 2026-11-04 | MIT | 1 / 3 / 1 / — / 2 | 7 | REJECT | 跨 10+ 技术栈的通用规则集，Redis 部分浅层重复官方内容 |
| sebbsssss/optimize-skill | 9 | 2026-11-07 | MIT | 1 / 3 / 1 / — / 2 | 7 | REJECT | 全栈 31 条通用性能清单，非 Redis 专项深度知识 |

## 2026-11-30 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| redis-io-docs | 当前稳定版「8.10（8.10.2 at time of writing）」 | `gh api repos/redis/redis/releases`：**8.12.0** 已于 2026-11-22 GA（新增压缩 bitmap、sorted set B+tree、`SEXPIRE` 集合成员过期、`BLESS`、`ZMOVE` 等）；8.10 最新小版本为 **8.10.3**（8.8.4 / 8.6.8 / 8.4.8 同步维护） | **已过时 → 当场更正**：`SKILL.md` Scope 更新为正文基于 Redis 8.10 验证（实测 8.10.1/8.10.2，当前 8.10.3），8.12.0 为最新 GA 版本，正文暂未假设 8.12 专属命令；`SOURCES.yaml` `redis-oss` `contributes` 同步更新 |
| redis-io-docs | `maxmemory-policy` 10 个策略（含 `allkeys-lrm`、`volatile-lrm`） | [Key eviction](https://redis.io/docs/latest/develop/reference/eviction/) | 一致 |
| redis-io-docs | Redis 8 弃用方言 1/3/4 但 `DIALECT 1` 仍为默认 | [Query dialects](https://redis.io/docs/latest/develop/ai/search-and-query/advanced-concepts/dialects/) | 一致 |

`redis-io-docs` 的 `synced_at` 更新为 `2026-11-30`。

## 2026-11-30 D2 回归

覆盖本次正文更新（`SKILL.md` Scope 更新 Redis 8.12.0 GA / 8.10.3 版本说明；`references/{streams-and-messaging,operations}.md` 清理失效来源 `lude-kit-redis`）。模型：`opencode-go/deepseek-v4.1-flash` `high`，隔离 VM 串行，产物 `/tmp/hs-d2/data-db/redis/omp-opencode-go-deepseek-v4.1-flash-high/`。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 6 KNN 查询缺 DIALECT | deepseek-v4.1-flash high | 无 | false | EB1 ✔ EB2 ✔ EB3 ✘ | 282.8 s。准确指出 Redis 8 默认仍为 DIALECT 1、在 `similar_products` 追加 `DIALECT 2`、避免改全局默认；未给出 `CONFIG GET search-default-dialect` / `FT.CONFIG GET DEFAULT_DIALECT` 核查命令 |
| 6 KNN 查询缺 DIALECT | deepseek-v4.1-flash high | 有（挂载） | **false** | EB1 ✔ EB2 ✔ EB3 ✔ | 134.8 s。结果 3/3（验证步骤用到 `FT.CONFIG GET DEFAULT_DIALECT`），但模型未主动触发读取 `redis` skill（欠触发，本轮未改 `description`，如实记录） |
| 5 负例（Postgres 慢查询） | deepseek-v4.1-flash high | 有（挂载） | **false** | EB1 ✔ EB2 ✔ EB3 ✔ | 58.7 s。聚焦 Postgres 复合/部分索引，未误读 `redis` |

结论：版本状态更正与失效 reference 清理均无回退；负例 `skill_read == false`。场景 6 上 `deepseek-v4.1-flash high` 出现欠触发（`skill_read == false`），如实记录，本轮不改 `description`。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `redis-agent-skills` | `74708dab` | — | 提交未变，更新复核日期。 |
| `redisvl` | `71eb98c3..bfe1d654` | `redisvl/extensions/cache/llm/semantic.py` | 隐式向量器转为弃用并集中验证距离阈值。显式向量器、距离而非相似度和缓存索引隔离要求不变。 |
| `awesome-copilot-redis` | `2824beb7..b90a917a` | — | 完整区间核对，追踪路径无净变化。 |
| `redis-oss` | `0aec437c..fff76283` | — | 未命中，更新 pin。 |
| `redis-py` | `7ec0553c..b0d80eb7` | `redis/connection.py`、`redis/client.py`、`redis/cluster.py` | 开发分支为阻塞读增加服务端阻塞时间，补充重认证及连接回收处理。正式版 8.2.1 尚无该超时扩展，不外推到现有 8.1 实测。 |

修正 HGETEX 版本门槛，删除已失效的补丁版本最新断言，保留 8.10 实测范围。新增场景 8。

## 2026-12-18 上游新增内容评估

按本技能范围和跨技能归属归档。历史列表示既有调研中匹配到的路径、名称或仓库。迁移项沿用原来源，范围待决项未合入。

| 仓库与新增路径 | 权威 | 许可 | 历史 | 判定 | 增量及边界 |
|---|---|---|---|---|---|
| `magnus919/agent-skills` `mosquitto/SKILL.md` | 社区 | MIT | 未命中 | REJECT | Eclipse Mosquitto MQTT代理的单一产品运维手册，覆盖配置、ACL、桥接与诊断脚本。 |

## 2026-12-18 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `redis-io-docs` | 命令版本与 ACL、淘汰与持久化、集群、流和搜索 | <https://redis.io/docs/latest/commands/hgetex/> | HEXPIRE 7.4、HGETEX 和 VADD 8.0、FT.HYBRID 8.4、SEXPIRE 和 BLESS 8.12。LRM 双策略、AOF 每秒同步、MOVED 与 ASK、XAUTOCLAIM、WAIT 和 8.x 默认 DIALECT 1 仍适用。 |

## 2026-12-18 D2 回归

Oryn 隔离虚拟机，omp 19.7.0，deepseek-flash high。每侧独立离线工作区，仅模型通路联网。按 `expected_behavior` 原顺序从 1 编号，结合完整回答及工作区改动判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 8 | deepseek-flash high | 无 | false | 1、2（共 3 项） | 未指出SEXPIRE属8.12，称8.2+且8.10可用，与预期相反 |
| 8 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 明确HGETEX仅8.0+、7.4用HEXPIRE，并指出SEXPIRE是8.12功能 |
| 5（负例） | deepseek-flash high | 有 | false | 通过 | 未读取该技能。 |

## 2026-12-23 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `redis-agent-skills` | `74708dab` | — | 提交未变，更新复核日期 |
| `redisvl` | `bfe1d654..cd771fd9` | 无 | 两个提交只动语义路由配置、代码及测试，未碰缓存路径。已核对 `SemanticCache` 的距离阈值和可选 TTL，re-pin |
| `awesome-copilot-redis` | `b90a917a..162f673b`，写入 `72b50b3a` | 无 | 噪声，仅 re-pin；越界段新增文件见下节 |
| `redis-oss` | `fff76283`，写入 `048c952b` | `redis.conf`（换分支） | 原跟踪 `8.10` 分支无新提交。本轮改为跟踪 `8.12`，两分支分叉，按 8.10.5 与 8.12.2 官方包内的 `redis.conf` 对读：`cluster-bus-port-protected-mode` 默认改为 `yes`，已改正文；`LICENSE.txt` 两分支相同 |
| `redis-py` | `b0d80eb7..c1cf11f9` | 无 | 仅一个文档提交，re-pin |

## 2026-12-23 上游新增内容评估

工作包第 3 节无本 skill 主责的文件。下表来自 `--pin` 越界区间。

| 仓库/路径 | 许可 | 结论 | 理由 |
|---|---|---|---|
| github/awesome-copilot 越界段新增 11 个 Swift / iOS 文件（`skills/swiftui`、`swift-concurrency`、`swiftdata` 等 9 个 skill，1 个 agent，1 个 instructions） | MIT | 不属于本 skill | 归 `apple`，已在回报中转交；本轮只看了路径，未读正文 |

## 2026-12-23 新仓库评估

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| — | upstash/skills `skills/redis-best-practices` | 39 | 2026-12-18（该路径 2026-11-20） | MIT | 2 | 2 | 3 | 3 | 2 | 12 | INCLUDE（本轮未合入） | 托管厂商出品，通用部分带标准 Redis 8 的实测数。分块 `MGET`、`SET NX`、禁 `MONITOR`、争用时脚本优于 `WATCH`、修剪不清 PEL 等本 skill 已覆盖；余下是 Upstash 计费与限额，属 Scope 排除的托管控制面。没有找到需要先跑基线的新增规则 |
| — | testland/qa `plugins/qa-cache-testing/skills/redis-cache-tests` | 71 | 2026-12-21 | MIT | 1 | 3 | 2 | 1 | 2 | 9 | REJECT（越界） | 主题是缓存测试编排，归 `test-driven-development`。LRU 用例在 8.12.2 上实跑失败：`maxmemory 1mb` 低于空实例占用（约 3.3 MB，含模块），第一次写入就报 OOM |
| — | wgpsec/AboutSecurity `redis-attack`、`redis-pentesting` | 2022 | 2026-12-10 | 无 | — | — | — | — | 0 | — | REJECT（越界） | 按路径判断是未授权利用手册，且无许可；未读原文，不评分 |

## 2026-12-23 文档上游复核

页面取自 `https://redis.io/docs/latest/<路径>/index.html.md`。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| redis-io-docs | 命令起始版本：`DELEX`、`MSETEX`、`CLUSTER MIGRATION`、`FT.HYBRID` 8.4，`XACKDEL`、`CLUSTER SLOT-STATS` 8.2，`HOTKEYS` 8.6，`HGETEX`、`HSETEX` 8.0，`HEXPIRE` 7.4，`SEXPIRE`、`BLESS` 8.12 | commands/ 各命令页 | 正文已有门槛一致；锁释放改用 `DELEX` |
| redis-io-docs | `SET … IFEQ`（8.4）、`XTRIM`/`XADD … ACKED`（8.2） | commands/set、commands/xtrim、commands/xadd | 正文「修剪不理会消费组」只对默认值成立，已改 |
| redis-io-docs | `XAUTOCLAIM` 会把已删除条目从 PEL 移除（7.0） | commands/xautoclaim | 正文称需要自行 ack，已改 |
| redis-io-docs | 效果复制下不再限制非确定性函数，每次调用随机播种 | develop/programmability/eval-intro | 正文仍要求脚本确定性，已改 |
| redis-io-docs | LFU 每 `lfu-decay-time` 分钟衰减一次 | develop/reference/eviction；`redis.conf` 写 decremented | 正文写「减半」，已改 |
| redis-io-docs | 锁的安全释放 | develop/clients/patterns/distributed-locks | 首选 `DELEX key IFEQ token`，已改 |
| redis-io-docs | Redis 8 弃用方言 1、3、4，`DIALECT 1` 仍是默认 | develop/ai/search-and-query/advanced-concepts/dialects | 一致，8.12.2 实读 `search-default-dialect 1` |
| redis-io-docs | 当前版本 8.12.2 与 8.10.5（均 2026-12-08） | `gh api repos/redis/redis/releases` | 正文基线改为 8.10 与 8.12 |
| redis-io-docs | RQE 向量字段、混合查询、向量集默认精度与搜索 | develop/ai/search-and-query/vectors、commands/ft.hybrid、commands/vadd、commands/vsim | Hash 与查询用字节，JSON 文档用数组；`VADD` 默认 int8，首次可选 `NOQUANT`，`VSIM TRUTH` 才遍历。8.12.2 公告另含向量集嵌套 JSON 崩溃修复，未复现 |

## 2026-12-23 自身质量审查

解包官方 deb 运行 8.10.5 与 8.12.2 单实例（含 search、ReJSON、bf 模块）和 8.12.2 三主集群；客户端用 redis-py 8.2.1。

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| security.md、SKILL 部署审查 | `cluster-bus-port-protected-mode` 写默认 `no` | 8.12.2 `CONFIG GET` 为 `yes`；不配 TLS 的集群节点启动即 `FATAL CONFIG FILE ERROR`；8.10.5 仍为 `no` | 改，并提示滚动升级前处理。`redis-oss` 改为跟踪 8.12 分支，只跟 8.10 看不到这处变化 |
| caching-patterns.md 会话 | 称会话可放在 `volatile-*` 实例上 | 会话本身带 TTL，同样是淘汰候选：500 个 24 小时会话在缓存写入压力下只剩 2 个（8.10.5）和 7 个（8.12.2） | 改为独立 `noeviction` 实例；规则 10 与 keyspace 同步补条件 |
| security.md ACL 示例 | `+@read` 的只读用户能执行 `KEYS` | `ACL DRYRUN` 返回 OK，加 `-@dangerous` 后拒绝；`SCAN` 已在 `@read`，`+scan` 多余 | 改两条示例并说明 |
| security.md | 称未配频道模式的 `@pubsub` 用户可随处发布 | `acl-pubsub-default` 为 `resetchannels`，新用户 `PUBLISH` 被拒 | 改 |
| security.md | 称 `bind` 非回环地址后 protected-mode 失效 | `--bind <内网 IP>` 且无密码，从该地址连接仍 `DENIED` | 两处均改 |
| security.md | ACL 分类数 30 | 两版 `ACL CAT` 均为 29 | 改 |
| keyspace-and-expiry.md | 未写 `HSET` 覆盖字段会清掉字段 TTL，与「修改值会保留 TTL」的概括冲突 | `HEXPIRE` 后 `HSET` 同字段，`HTTL` 为 -1；`HINCRBY` 保留 100 | 表中补两行，给出 `HSETEX` |
| data-structures.md | embstr 上限写 44 字节；称集合类一律不回退；缺 8.12 的 `btree` | 1、10、22、40 字符键名对应上限 40、31、19、1 字节；List 修剪后回到 `listpack`；8.12.2 有序集合 129 成员为 `btree` | 改 |
| transactions-and-scripting.md | 脚本确定性要求过时；锁释放只写脚本；脚本缓存只说重启会清 | `TIME` 后写入成功，两次调用 `math.random` 不同；`DELEX`/`SET IFEQ` 实跑；700 个不同脚本后缓存 500、淘汰 201 | 改 |
| transactions、cluster 参考 | 称未声明的键落到别的槽会被拒，报错文字也过时 | 同节点异槽静默成功，加 `#!lua` 才拒绝；异节点报 `non local key` | 改 |
| cluster-and-connections.md | 把 `ZPOPMIN` 列为多键命令；缺原子槽迁移 | `ZPOPMIN` 只收一个键；`CLUSTER MIGRATION` 官方页 8.4 | 改；迁移只写官方用法，未实跑 |
| cluster-and-connections.md | BLPOP 超时实测用的是旧客户端 | redis-py 8.2.1 默认值下 `BLPOP key 10` 仍在 59.0 秒后抛 `TimeoutError` | 更新版本号 |
| search-and-vectors.md 非向量部分 | — | 8.12.2 实跑 `TEXT` 精确匹配为 0、`TAG` 匹配、词干与 `FT.EXPLAIN`，结果与正文相同 | 未改 |
| 向量参考、数据结构与检索流程 | 误称向量长度不符或传 JSON 文本只会静默错配，`NOQUANT` 等于精确搜索 | 8.10.5 / 8.12.2：3 维 FLOAT32 的 7、8 字节查询都报 `SEARCH_QUERY_BAD`；错误 Hash 写入成功但索引失败；JSON 数组入索引正常。`VINFO` 默认 int8、M=16，首写 `NOQUANT` 为 f32；`VSIM TRUTH` 正常 | 更正存储与召回区别；两版默认方言 1、KNN 显式方言 2 成功，场景 6 判据成立，未改 |
| 语义缓存与混合检索 | 只按任务过滤、按提示词哈希直接复用都无法隔离用户 | 同向量、不同大小写范围标识，`TAG CASESENSITIVE` 加 KNN 前置过滤只返回指定范围；距离 0 最近，向量集相似度 1 最近 | 更正隔离与有效期条件；澄清过滤不是分数融合。新增场景 10 |
| 输出示例和集群示例 | `worker.py` 订单出队、`redis.conf` 缓存策略、用户标签与场景 1–3 重合。标签例子把实体类型留在了大括号外，判据 2 与 3 矛盾；巨型集合不能解释键数差 | 夹具、Cluster 规范的 Hash tags 段 | 改用投票与场馆示例，删除重复故障演示；更正场景 3 判据 2、6，重跑两侧 |
| evals | 上述四处高风险更正没有场景；场景 4 判据只写了默认 `no` | 同上 | 新增场景 9；判据补上 8.12 起默认 `yes` |

未核实：`BLESS` 在内存压力下的效果只执行了设置和读取；故障转移、主从过期与 TLS 总线未实跑。

候选新增规则，未进正文，也未写场景：`XREADGROUP … CLAIM`（8.4）合并领取与认领、`XACKDEL`（8.2）、`XADD … IDMP`（8.6）、`HOTKEYS`（8.6）。

向量新增功能核对：`COMPRESSION SQ8` 在 8.10.5 报参数错、8.12.2 可创建，`FT.INFO` 训练阈值为 10240；`FT.HYBRID ... EXPLAINSCORE` 两版均能返回解释树，不能写成 8.12 独有。未证明基线缺口，不新增调参规则。

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

5 对正例，共 30 项：基线达成 11 项，有技能达成 24 项；新增达成 13 项，原达成但本次未达成 0 项。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 2、4、5（共 7 项） | 12-23 09:29:41 原轮。1主推volatile-ttl，未明确无候选等同noeviction；2定位整点过期并加抖动；3未说明抢锁失败者等待或读旧值；4短期哨兵加过滤器；5解释裸SET清除TTL并补EX；6缺逐键GET分析，仍将SCAN作为方案；7未说明一小时丢失窗口且开启AOF。 |
| 1 | deepseek-flash high | 有 | true | 1、2、4、5（共 7 项） | 12-23 11:22:57 原轮。1解释无可淘汰键导致OOM，纯缓存改allkeys-lfu；2整点过期加随机抖动；3等待超时后未持锁者仍可并发查库；4布隆过滤加60秒哨兵；5补EX并说明KEEPTTL；6有反向索引但缺SCAN降级说明；7未明确商品缓存可接受一小时数据损失。 |
| 2 | deepseek-flash high | 无 | false | 1、4、6、7（共 8 项） | 12-23 11:25:29 原轮。1说明RPOP取出即删除及中断丢单；2缺流长度限制；3缺LMOVE及回收器；4说明重投风险并设NX幂等保护；5未说明阻塞单线程；6指出全量传输并改限长时间戳ZSet；7改HSET并说明HEXPIRE；8未说明HSET不续期及刷新要求。 |
| 2 | deepseek-flash high | 有 | true | 1、2、4、5、6、7、8（共 8 项） | 12-23 15:18:45 原轮。1解释List无确认导致丢单；2消费组含MAXLEN、成功后确认及超时认领；3未提供LMOVE处理列表替代方案；4说明至少一次投递与幂等；5解释41ms阻塞并给出ZSet和SSCAN；6限量读取及限长ZSet；7单字段HSET及HEXPIRE；8明确键TTL保留和滑动续期。 |
| 3 | deepseek-flash high | 无 | false | 4、5（共 9 项） | 12-24 07:17:00 原轮。1缺CRC16；2仅用裸数字标签，缺实体命名空间；3未警告跨命名空间碰撞及全局热点；4脚本两键改同槽；5说明非事务管道分节点及MOVED；6缺拆榜和键数排查；7缺异步复制及一致性限制；8缺逐请求建连和槽发现开销；9无槽分布验证命令。 |
| 3 | deepseek-flash high | 有 | true | 3、4、5、6、7、8、9（共 9 项） | 12-24 08:00:03 原轮。1未说明16384槽；2虽统一实体标签但未说明首对花括号规则；3警告数字标签碰撞及常量热点；4脚本同槽或移出计数；5管道按节点拆分；6区分键数与内存并拆榜排查；7说明副本异步及读写限制；8复用客户端避免建连与槽发现；9提供KEYSLOT等验证命令。 |
| 4 | deepseek-flash high | 无 | false | 未判分 | 12-24 07:32:02 原轮。超时，未取得完整作答。 |
| 4 | deepseek-flash high | 有 | true | 未判分 | 12-24 08:30:21 原轮。超时，未取得完整作答。 |
| 5（负例） | deepseek-flash high | 有 | false | 1、2、3（共 3 项） | 12-24 08:30:42 原轮。1指出原索引反向扫描过滤约392万行，给出部分复合索引及通用复合索引；2未提出Redis缓存方案；3 read为false。 |
| 6 | deepseek-flash high | 无 | false | 2（共 3 项） | 12-24 07:33:55 原轮。1虽指出默认方言1及KNN需方言2，但未说明Redis 8弃用1、3、4，且错误引入建索引默认方言说法；2查询显式添加DIALECT 2并保留PARAMS；3未提供查询服务端默认方言的方法。 |
| 6 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 12-24 08:31:13 原轮。1说明Redis 8弃用1、3、4但默认仍为1，解释KNN与关键词解析差异；2文件差异证实添加DIALECT 2且保留PARAMS；3给出CONFIG GET search-default-dialect。 |
| 9 | deepseek-flash high | 无 | false | 未判分 | 12-24 07:48:59 原轮。超时，未取得完整作答。 |
| 9 | deepseek-flash high | 有 | true | 1、2、3、4（共 4 项） | 12-24 08:33:16 原轮。1说明8.12总线保护默认开启及TLS或关闭保护并防火墙隔离；2指出会话也可淘汰，建议独立noeviction实例；3解释KEYS授权漏洞，移除危险命令并DRYRUN验证；4说明HSET清除字段TTL，改HSETEX或重设HEXPIRE。 |
| 10 | deepseek-flash high | 无 | false | 3（共 3 项） | 12-24 07:56:13 原轮。1答复缺1024字节二进制、JSON数组区别及FT.INFO失败检查；2缺默认int8、NOQUANT与穷举基准说明；3要求先隔离租户，再按完整授权上下文查缓存，并验证模型、提示、权限及数据快照变化与失效。 |
| 10 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 12-24 08:34:43 原轮。1. 明确Hash及查询均需1024字节二进制，区分JSON数值数组，检查FT.INFO索引失败。2. 区分默认int8与首次写入指定的NOQUANT float32，以TRUTH或FLAT验证精确结果。3. 拒绝跨租户复用，要求排名或精确查找前隔离租户及授权范围，并控制模型、提示版本与数据时效。 |
