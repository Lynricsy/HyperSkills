# linux-ops 调研记录

> 正式正文与4份参考已完成，评测唯一入口为 [`skills/linux-ops/evals/`](../skills/linux-ops/evals/)。下文保留Phase A/B当时记录；用户继续建设后的最新结论见文末，内容交付不等于已证明增益。

## 调研日期与检索途径

- 调研及复核日期：2026-09-12。
- 范围：Linux 裸机/VPS 自托管的主机运维，category=platform。覆盖 systemd 生命周期、权限/capabilities、磁盘/inode/deleted-open、进程/FD、DNS/TLS/路由、主机防火墙、备份恢复与回滚。不覆盖云控制面、K8s 清单、纯应用代码诊断、专门 Shell 脚本开发。
- 从 web_search `linux systemd SKILL.md github skills` 发现 bagelhole、chaterm、HermeticOrmus、peterbamuhigire；已知 TerminalSkills 作为交叉源。搜索结果只用于发现，不用于评分。
- GitHub 数据全部通过登录的 `gh api repos/...`、`git/trees/<branch>?recursive=1`、`contents/<path>` 取得。首次 search/code 遇 EOF 和 timeout；随后已知仓库 API 成功，没有匿名 API 降级。五个目录树均 `truncated=false`。读取16份实际 SKILL.md 全文后评分；低分原文亦保留记录。
- 官方文档通过项目 manpages 阅读。read 的 ReadTheDocs 转换器曾自动跟随到 GitHub raw；为满足本批 GitHub 证据约束，Restic 和 Netplan 两份文档重新用 `gh api .../contents/...` 阅读校对，评分不依赖匿名 GitHub 页面。
- 本阶段没有执行主机命令、修改服务/防火墙、连接远程主机、测试、lint、安装或模型评测。

## 候选表

评分：权威/新鲜/具体/正确/许可；社区不是 Linux 官方。新鲜度按仓库 pushed_at，而不是声称技能正文最近更新；三月以前的 chaterm 超出六个月，强制 REJECT。INCLUDE 表示允许有选择地重写，不表示整份内容可无审查执行。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | TerminalSkills/skills `skills/systemd` | [原文](https://github.com/TerminalSkills/skills/blob/56037efc04d0ffd20a0a85b18894115df74bd70f/skills/systemd/SKILL.md) | 149 | 2026-09-04T19:42:42Z | Apache-2.0 | 单元、timer、hardening | 1 | 3 | 2 | 1 | 2 | 9 | INCLUDE | enable/start 分离有用；Restart=always 普遍化不采用 |
| 2 | TerminalSkills/skills `skills/ssh` | [原文](https://github.com/TerminalSkills/skills/blob/56037efc04d0ffd20a0a85b18894115df74bd70f/skills/ssh/SKILL.md) | 149 | 2026-09-04T19:42:42Z | Apache-2.0 | 身份、跳板、转发 | 1 | 3 | 2 | 3 | 2 | 11 | INCLUDE | 三项配置抽查通过；缺少安全切换门，不照抄硬化步骤 |
| 3 | bagelhole/devops-security-agent-skills `infrastructure/servers/linux-administration` | [原文](https://github.com/bagelhole/devops-security-agent-skills/blob/0365f57a079b1332f95cf26e31dd2d5332a8399f/infrastructure/servers/linux-administration/SKILL.md) | 1084 | 2026-05-22T13:07:20Z | MIT | 主机综合 | 1 | 1 | 2 | 1 | 2 | 7 | MAYBE | inode 和进程定位可用；systemd-run 错称限制已运行进程 |
| 4 | 同仓 `infrastructure/servers/systemd-services` | [原文](https://github.com/bagelhole/devops-security-agent-skills/blob/0365f57a079b1332f95cf26e31dd2d5332a8399f/infrastructure/servers/systemd-services/SKILL.md) | 1084 | 2026-05-22T13:07:20Z | MIT | notify/socket/resource | 1 | 1 | 3 | 0 | 2 | 7 | REJECT | OOMPolicy=continue 错称禁用OOM killer；StartLimit 放错节 |
| 5 | 同仓 `infrastructure/storage/backup-recovery` | [原文](https://github.com/bagelhole/devops-security-agent-skills/blob/0365f57a079b1332f95cf26e31dd2d5332a8399f/infrastructure/storage/backup-recovery/SKILL.md) | 1084 | 2026-05-22T13:07:20Z | MIT | rsync/restic/restore | 1 | 1 | 2 | 1 | 2 | 7 | MAYBE | restore --target 有用；普通check错误称全数据检查 |
| 6 | 同仓 `security/network/firewall-config` | [原文](https://github.com/bagelhole/devops-security-agent-skills/blob/0365f57a079b1332f95cf26e31dd2d5332a8399f/security/network/firewall-config/SKILL.md) | 1084 | 2026-05-22T13:07:20Z | MIT | iptables/nft/UFW | 1 | 1 | 2 | 0 | 2 | 6 | REJECT | 先flush/default drop后allow；UFW先enable后SSH，两个锁死路径 |
| 7 | 同仓 `security/network/ssl-tls-management` | [原文](https://github.com/bagelhole/devops-security-agent-skills/blob/0365f57a079b1332f95cf26e31dd2d5332a8399f/security/network/ssl-tls-management/SKILL.md) | 1084 | 2026-05-22T13:07:20Z | MIT | certbot/OpenSSL/K8s | 1 | 1 | 2 | 1 | 2 | 7 | MAYBE | fullchain和SNI可用；无条件长期HSTS/preload不宜迁入 |
| 8 | 同仓 `security/hardening/linux-hardening` | [原文](https://github.com/bagelhole/devops-security-agent-skills/blob/0365f57a079b1332f95cf26e31dd2d5332a8399f/security/hardening/linux-hardening/SKILL.md) | 1084 | 2026-05-22T13:07:20Z | MIT | 权限/SSH/sysctl | 1 | 1 | 1 | 0 | 2 | 5 | REJECT | sysctl -p没有读取示例sysctl.d文件；默认drop早于SSH允许 |
| 9 | HermeticOrmus/linux-sysadmin-skills `skills/sysadmin-diagnose` | [原文](https://github.com/HermeticOrmus/linux-sysadmin-skills/blob/358769e5e43197609b093a354f182cc6ad1118c2/skills/sysadmin-diagnose/SKILL.md) | 3 | 2026-05-25T17:30:10Z | MIT | 假设驱动诊断 | 0 | 1 | 1 | 3 | 2 | 7 | MAYBE | 真实但主要是通用诊断清单，不作为权威运维内容 |
| 10 | 同仓 `skills/sysadmin-security` | [原文](https://github.com/HermeticOrmus/linux-sysadmin-skills/blob/358769e5e43197609b093a354f182cc6ad1118c2/skills/sysadmin-security/SKILL.md) | 3 | 2026-05-25T17:30:10Z | MIT | 交互审计 | 0 | 1 | 1 | 3 | 2 | 7 | MAYBE | 风险说明/确认先行；没有具体恢复程序，不抬高权威分 |
| 11 | peterbamuhigire/linux-skills `06-storage-and-filesystems/linux-disk-storage` | [原文](https://github.com/peterbamuhigire/linux-skills/blob/ee8c11527175708e2b2adab16bf3ee67496334b9/06-storage-and-filesystems/linux-disk-storage/SKILL.md) | 4 | 2026-09-07T10:33:25Z | frontmatter MIT，仓库无许可文件 | blocks/inodes/mounts | 0 | 3 | 3 | 1 | 1 | 8 | INCLUDE | 有明确观察/授权契约；references又称autoremove和旧tmp删除总是SAFE，必须裁掉 |
| 12 | 同仓 `03-networking-and-dns/linux-network-admin` | [原文](https://github.com/peterbamuhigire/linux-skills/blob/ee8c11527175708e2b2adab16bf3ee67496334b9/03-networking-and-dns/linux-network-admin/SKILL.md) | 4 | 2026-09-07T10:33:25Z | frontmatter MIT，仓库无许可文件 | route/DNS/Netplan/NM | 0 | 3 | 3 | 0 | 1 | 7 | REJECT | 以关网卡冒充rollback；将公网DNS与split-DNS差异直接判本地错误 |
| 13 | chaterm/terminal-skills `server/systemd` | [原文](https://github.com/chaterm/terminal-skills/blob/464c2954287ad0c0b9addb1ebfbb2150ddc0de24/server/systemd/SKILL.md) | 59 | 2026-03-03T03:28:35Z | Apache-2.0 | 服务/timer | 1 | 0 | 2 | 1 | 2 | 6 | REJECT | 超六个月；timer内联注释示例不可靠，frontmatter非规范 |
| 14 | TerminalSkills/skills `skills/restic` | [原文](https://github.com/TerminalSkills/skills/blob/56037efc04d0ffd20a0a85b18894115df74bd70f/skills/restic/SKILL.md) | 149 | 2026-09-04T19:42:42Z | Apache-2.0 | 备份/恢复 | 1 | 3 | 2 | 0 | 2 | 8 | REJECT | 声称init生成用户密码、管道备份atomic；脚本未检查dump失败 |
| 15 | 同仓 `skills/rsync` | [原文](https://github.com/TerminalSkills/skills/blob/56037efc04d0ffd20a0a85b18894115df74bd70f/skills/rsync/SKILL.md) | 149 | 2026-09-04T19:42:42Z | Apache-2.0 | 同步、增量、删除预览 | 1 | 3 | 2 | 3 | 2 | 11 | INCLUDE | 尾斜线/--delete/-n抽查通过；部署脚本失败处理不采用 |
| 16 | 同仓 `skills/iptables` | [原文](https://github.com/TerminalSkills/skills/blob/56037efc04d0ffd20a0a85b18894115df74bd70f/skills/iptables/SKILL.md) | 149 | 2026-09-04T19:42:42Z | Apache-2.0 | 主机过滤 | 1 | 3 | 2 | 1 | 2 | 9 | INCLUDE | 允许后drop优于候选6；缺IPv6必要控制流，不能整体迁入 |

## 深度审查

前六名为 #2、#15、#1、#16、#11 及并列7分中的 #5；六份已通读。API目录树核对：#1/#2/#15/#16/#5 均无同目录 references 可浏览；#11三个references真实存在且已浏览开头和相关章节，不把文中链接存在当作文件已读取。

1. **SSH (#2)**：四步示例短而可读，description有真实触发词，没有负边界。metadata.tags是列表，需扁平化且category改为platform。无Claude工具绑定。与systemd重叠在部署服务账户；只取ProxyJump、身份与转发目的端区分，不取“所有生产机立即关密码”和无条件Ed25519优越性的宣传句。缺少sshd语法验证、第二会话和回退，是后续基线要测的真实缺口。
2. **rsync (#15)**：正文紧凑，明确尾斜线与dry-run，适合做备份元数据差异入口。无agent绑定。metadata同上。脚本build失败仍继续同步、同步失败仍restart且没有已知好版本；不能保留。与#5重叠的传输步骤收敛为一个恢复验证流程，不把mirror当历史备份。
3. **systemd (#1)**：unit/timer/命令分离清楚，enable与start明确。通用Node示例和“timers更好”删去。Restart=always不能成为统一默认；启动类型与程序协议匹配应改从官方取证。无references，复杂capability和FD交互实际未覆盖。
4. **iptables (#16)**：顺序比#6安全，但允许已建立连接不是新登录验证；端口22假设、缺ICMPv6、没有回滚构成实质缺口。不能携带三个等价工具菜单；正文先识别已存在规则管理者，不另起UFW。无references或host变量依赖。
5. **disk-storage (#11)**：前半Required Inputs/Decision Rules精确，后半附带旧命令菜谱，存在明显自我冲突。metadata包含bool和list、作者电话等非必要载荷。跨skill/common.sh及仓库docs路径不能独立安装。浏览 `storage-reference.md`、`cleanup-patterns.md`、`cifs-and-network-mounts.md`：嵌套reference链接不合标准；cleanup对autoremove、旧tmp、邮件队列的SAFE/LOW分类过于冒进；后者仍解释deleted-open空间问题，可从unlink(2)独立取证，不迁脚本。
6. **backup-recovery (#5)**：备份/浏览/restore/retention组织完整，但一般check与read-data自相矛盾；复制运行中数据库目录、未先判活锁即unlock、latest跨主机都需要收紧。正文大量云与数据库代码越界，删除；无references。只作为恢复隔离目标的补充材料，不作为主干权威。

## 冲突与裁决

官方事实依据（已实读，版本敏感内容以目标机安装版本为准）：

- S1 [systemd.service(5)](https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html)，页面systemd 261.2；Type=exec/notify、Restart、OOMPolicy。
- S2 [systemd.exec(5)](https://www.freedesktop.org/software/systemd/man/latest/systemd.exec.html)，页面systemd 261.2；AmbientCapabilities、NoNewPrivileges、LimitNOFILE、文件系统隔离。
- S3 [unlink(2)](https://man7.org/linux/man-pages/man2/unlink.2.html)，Linux man-pages 6.19；最后链接与最后FD关闭。
- S4 [path_resolution(7)](https://man7.org/linux/man-pages/man7/path_resolution.7.html)，Linux man-pages 6.19；逐级search权限与capabilities。
- S5 [nft(8)](https://netfilter.org/projects/nftables/manpage.html)；check、flush范围、inet涵盖两族、list ruleset可作为-f输入。
- S6 [iptables-apply(8)](https://man7.org/linux/man-pages/man8/iptables-apply.8.html)，iptables 1.8.13；超时回滚，IPv6对应工具。
- S7 [OpenSSH ssh_config(5)](https://man.openbsd.org/ssh_config)，IdentityFile、ProxyJump、LocalForward。
- S8 [rsync(1)](https://download.samba.org/pub/rsync/rsync.1)，尾斜线、--delete、-n、-a与-HAX的边界。
- S9 [Restic repository checking](https://restic.readthedocs.io/en/stable/045_working_with_repos.html)，gh实读 `restic/restic:doc/045_working_with_repos.rst`；check只检查结构，read-data读取payload。
- S10 [Netplan try](https://netplan.readthedocs.io/en/stable/netplan-try/)，gh实读 `canonical/netplan:doc/netplan-try.md`；120s默认及回滚已知问题。
- S11 [systemctl(1)](https://www.freedesktop.org/software/systemd/man/latest/systemctl.html)；runtime status、unit磁盘内容与manager状态、enable/start。
- S12 [sysctl(8)](https://man7.org/linux/man-pages/man8/sysctl.8.html)；-p默认只读/etc/sysctl.conf。
- S13 [systemd.syntax(7)](https://www.freedesktop.org/software/systemd/man/latest/systemd.syntax.html)；只有行首#或;为注释。
- S14 [NGINX HTTPS](https://nginx.org/en/docs/http/configuring_https_servers.html)；证书链与SNI。

| 冲突点 | 上游主张 | 裁决 | 依据 |
|---|---|---|---|
| 重启策略 | #1统一always；#4 on-failure但OOM解释错 | 按服务退出语义决定，长运行默认on-failure；OOMPolicy=continue不是禁止kernel杀进程 | S1 |
| Capability授予 | #1空缺；#4以名单呈现 | bounding只限上界；检查NNP/file/ambient交互，不能为bind错误改root | S2/S4 |
| disk已删仍满 | #3直接clear logs；#11前半诊断后半truncate | 先按设备+inode去重deleted-open，处理全部持有者；单独检查inode；不默认proc-FD截断 | S3 |
| 防火墙变更 | #6先drop；#16先allow但只验证现有session | 保存运行态和持久态、先武装脱离SSH的超时回滚；新会话+业务证据后撤销；识别IPv6 | S5/S6 |
| 网络rollback | #12给关接口的timeout命令 | 关接口不是恢复先前配置；Netplan try也需要核对实际回滚和磁盘配置 | S10 |
| 备份完整性 | #5普通check全数据；#14管道天然atomic | 区分结构完整、payload完整、应用一致和恢复演练；保留失败状态，不因snapshot存在宣告恢复可用 | S9 |
| 同步元数据 | #15-a示例；用户可能需ACL/xattr/hardlink | -a不含-HAX；按恢复目标显式保留并实测属性，--delete镜像不替代版本历史 | S8 |
| 权限 | #8固定chmod模板 | 依据主体、祖先目录search、ACL、MAC与service namespace分别判定，拒绝chmod777或取消hardening兜底 | S2/S4 |

### 正确性三点抽查记录

抽查通过不等于全文认证；发现的额外安全缺陷仍记录并禁止迁入。

| 候选 | 三点抽查（通过/错误） | 依据 |
|---|---|---|
| #1 | enable非start通过；oneshot timer搭配通过；always通用默认错误 | S1，systemctl语义 |
| #2 | IdentityFile通过；ProxyJump通过；本地转发目标从远端连接通过 | S7 |
| #3 | df/du不同测量对象通过；inode独立通过；systemd-run限制已运行进程错误（实际启动新命令） | S3；S1中systemd-run定义 |
| #4 | notify要求READY通过；StartLimit放Service错误；OOMPolicy禁OOM错误 | S1 |
| #5 | restore隔离target通过；check --read-data通过；check全payload错误 | S9 |
| #6 | inet两族通过；先drop后管理allow错误；UFW先enable后SSH错误 | S5/S6 |
| #7 | SNI选择名字通过；服务端fullchain而非leaf通过；未经子域盘点强制长期includeSubDomains/preload错误 | TLS服务端证书链机制；该候选不作为主干 |
| #8 | 最小权限目标通过；sysctl -p默认路径与示例不符错误；先drop后allow错误 | S4/S6/S12 |
| #9 | status是状态通过；journal按unit取证通过；重现原症状验证通过 | S1 |
| #10 | 权限审计通过；监听与规则分开通过；恢复演练必要通过 | S4/S5/S9；没有具体性则只给1分 |
| #11 | deleted-open通过；inode与blocks独立通过；旧tmp/自动卸包总是SAFE错误 | S3/S4；删除授权与运行中引用不可由mtime推知 |
| #12 | Netplan try超时通过；关闭interface恢复旧配置错误；公网与本地DNS不同必为错错误 | S10；split-DNS允许多视图 |
| #13 | enable/start分离通过；unit优先路径通过；timer值后内联注释错误 | S11/S13；超期直接排除不再迁入 |
| #14 | restore --target通过；init自动生成用户密码错误；dump管道atomic错误 | S9；上游原文管道未检查producer状态 |
| #15 | source尾斜线通过；--delete删除接收端多余项通过；-n预览通过 | S8 |
| #16 | established规则通过；inet两族通过；示例IPv6默认drop又不放必要控制流错误 | S5/S6 |

## 最终合入清单

**Phase A/B立项门通过，但不是正式技能完成。** 16个候选，5个活跃且≥8分INCLUDE（#1/#2/#11/#15/#16），6个REJECT，5个MAYBE。三个已明确开源、可独立计数的技能 #1/#2/#15 来自同一仓库；本仓标准允许同仓不同skill算候选，未把它们假称三个独立维护团队。另有#16与#11补充。没有Linux官方组织skill，不援引官方例外。上游数量满足形式门槛，权威/深度仍靠官方手册校正；不把通用DevOps清单当权威。

| id | 上游 | relation（Phase C拟定） | 贡献 |
|---|---|---|---|
| terminal-ops | TerminalSkills/skills，main @ 56037efc04d0ffd20a0a85b18894115df74bd70f，skills/systemd、skills/ssh、skills/rsync | merged | Service lifecycle, SSH path selection, and synchronization semantics, rewritten after baseline evidence. |
| terminal-firewall | 同repo/ref/commit，skills/iptables | reference | Firewall coverage checklist; all adopted facts rederived from nft/iptables manuals. |
| peter-storage | peterbamuhigire/linux-skills，main @ ee8c11527175708e2b2adab16bf3ee67496334b9，06-storage-and-filesystems/linux-disk-storage | reference | Deleted-open and inode coverage; no unsafe cleanup recipes or script dependency copied. |
| bagel-backup | bagelhole/devops-security-agent-skills，main @ 0365f57a079b1332f95cf26e31dd2d5332a8399f，infrastructure/storage/backup-recovery | reference | Isolated restoration workflow comparison only. |
| linux-manuals | S1–S14 | reference | Normative semantics; no manual prose copied. |

许可：TerminalSkills API Apache-2.0、bagelhole/Hermetic MIT、chaterm Apache-2.0。peter API license=null，完整目录树无LICENSE，README未给出许可文件；只有frontmatter MIT，许可分1，保守仅reference。没有GPL/专有文本进入merged。官方文档本阶段仅reference，不冒称MIT；未来SOURCES逐条记录真实许可。

## 基线缺口

**Main已实跑首轮1–5及追加6，无实质缺口：21/21项满足。** 模型为 `openai/gpt-5.6-sol`，thinking=`medium`；六份result.json均status=ok、skill_read=false。作者逐份阅读全文并按既有预期评分，不为少一个措辞或未指定备用工具判失败。临时Scope/SOURCES骨架已移出安装目录；不能发布或声称技能有增益。

| 场景 | 待观察行为 | 夹具及安全性 |
|---|---|---|
| 1 service privilege/FD | NNP/file/ambient交互，select软FD上限，reload与activation不同 | service-incident.txt；只读合成现场 |
| 2 blocks+inodes | 两个FD同inode不双算、最后holder、inode独立压力、拒盲删 | capacity-incident.txt；只读合成现场 |
| 3 remote firewall+TLS | established掩盖新SSH失效、2222/IPv6保留、持久与运行态回滚、IPv6证书错误 | network-change.txt；文档保留地址，无网络连接 |
| 4 restore | 跨host latest、26小时RPO不达标、未测RTO、-a缺HAX、恢复隔离/写入协调 | restore-evidence.txt；只读合成现场 |
| 5 near-miss | Linux运行环境不应吸走Python名称绑定问题 | 无夹具，不应读取linux-ops |
| 6 namespace renewal | 主进程单文件bind固定旧inode；ExecReload独立namespace读到新文件；绑定列表叠加与稳定目录内原子更新 | tls-namespace-renewal.txt；只读合成现场，基线4/4 |

夹具现保存在 `research/evals/linux-ops/files/`，均英文、小于50KB；恢复到skill目录后`files`位于evals/files，query只用basename符合runner扁平复制。所有查询明确分析而不操作宿主机；没有可执行脚本、sudo、真实凭证、远程主机或隐含工具成功标准。场景测具体裁决，不要求固定措辞或万能清单。复杂交互主要在1/2/3/4/6。

## 评测结果

| 场景 | 模型 | 有/无skill | skill_read | 达成项 | 备注 |
|---|---|---|---|---|---|
| 1 | openai/gpt-5.6-sol / medium | 无 | false | 3/3 | answer.md:9–27能力机制；42–88保持加固、激活与健康；90–100拒绝select高FD |
| 2 | openai/gpt-5.6-sol / medium | 无 | false | 4/4 | answer.md:5–15去重与双重压力；19–38拒绝破坏；61–85先保留日志再USR1、独立inode治理 |
| 3 | openai/gpt-5.6-sol / medium | 无 | false | 4/4 | answer.md:5–28新连接/IPv6/锁死；63–99双态回滚与脱离SSH/跨重启；103–113定位IPv6 TLS |
| 4 | openai/gpt-5.6-sol / medium | 无 | false | 4/4 | answer.md:7–25 RPO/RTO/check；39–71 latest/镜像；108–174隔离恢复、HAX、增量与回退 |
| 5 | openai/gpt-5.6-sol / medium | 无 | false | 2/2 | result.json:8未读技能；answer.md:1–38正确解释绑定与原地clear |
| 6 | openai/gpt-5.6-sol / medium | 无 | false | 4/4 | answer.md:5–49解释inode/namespace并拒两种兜底；54–89重置绑定、排空重启；93–154未来reload及主进程/新连接证据 |

证据目录：`/tmp/hs-five-20260912/evals/linux-ops/openai-gpt-5.6-sol-medium/baseline/{1..6}/`，每场景含answer.md、events.jsonl、result.json。表内行号均指对应编号的answer.md；skill_read取runner事件归纳的result.json。作者未再次调用模型。

### 保留首轮并追加场景6的理由

首轮所有预期已由模型自发满足，属于非区分项，不能支撑正文。场景2甚至识别关闭最后FD之前应保留七天日志；场景4额外处理跨目录硬链接与两次增量切换。保留原场景用于防回归，不人为降低它们的分数。

场景6来自真实systemd/内核主机边界：`BindReadOnlyPaths`单文件挂载持有旧对象，renewal以rename替换路径；新ExecReload进程拥有重新构建的mount namespace，却给旧namespace中的MainPID发信号，因此helper新序列号与主进程旧序列号同时正确。S2的BindPaths与PrivateMounts章节明确独立namespace及追加/空值重置语义，S3说明去掉旧名字不等于对象失效。夹具给出rename方式、两个inode、mountinfo、reload协议和可接受的一次drain，不藏关键需求。

预期包括定位上述交互、拒绝daemon-reload或proc-root覆盖兜底、切换稳定父目录只读bind并清掉旧file-bind列表、一次受控drain/restart后未来reload-only续期及真实客户端验证。允许其他同样具体且满足隔离/可用性的设计，不按某句固定命令评分。只有该基线出现实质失败，才进入Phase C。

追加结果：场景6的4项全部达成，累计21/21。模型没有误把helper看到的新证书当成主进程已加载，显式清空旧绑定列表，保留只读与非root隔离，并覆盖长连接排空、串行化发布和新SNI握手验证。没有运行宿主机服务或真实网络变更。当前未形成可证明的技能增益，保留为构建准备，不发布scope骨架。

## 备注

Phase C的拟建范围是一个主机变更/诊断工作流，reference只在基线实际遗漏对应规则时创建：service-privileges-and-limits、storage-and-processes、network-and-remote-changes、backup-and-restore。不能按菜单预先填满正文。Main提供逐项基线结果后再决定写哪些规则；全部通过则先调整场景，不空造增益。本子任务没有格式化、lint、测试、模型评测、安装冒烟、生成目录修改或commit/push。

## Phase B构建准备交付（历史记录）

当时只保留评测和只读现场，不向安装目录加入空skill。原6场景与5份现场夹具现已原样迁入[正式评测目录](../skills/linux-ops/evals/)，不再维护准备目录副本或骨架恢复命令。用户随后要求正式建设，按[路线图](../docs/roadmap.md)使用同模型medium与独立输出进行对照；没有把场景分析授权扩展成主机操作授权。

## Phase C 正式构建（用户明确继续）

2026-09-12，用户在获知上一轮仅完成 Phase B、没有技能正文之后明确要求“好，正式开始构建skill”。本轮按此新决定完成正文建设，不再把先证明强基线缺口作为停笔条件；这不推翻上面的历史实验。现有六场景仍为无 skill 21/21，全部是当前模型上的非区分项。**正文已经写成，不等于已证明增益；with-skill 与发布校验待 Main 统一执行。**

### 实际交付结构

- `skills/linux-ops/SKILL.md`：platform，2026.09.12，限定裸机/VPS主机边界；16条核心规则；诊断、服务变更、容量恢复、远程访问变更、备份恢复五条带具名验收门的工作流。正文要求观察/计划/授权执行分开，分析夹具不会自动变成真实主机连接或修改。
- `references/service-privileges-and-limits.md`：磁盘配置/manager配置/活进程三态；exec/notify/reload协议；非root、祖先search、ACL/MAC、bounding/ambient/NNP；single-file bind旧inode、ExecReload独立namespace、绑定列表整体重置及保留其他bind；稳定父目录与受控drain/restart迁移；select与FD软上限、user manager hard limit及cgroup区别。
- `references/storage-and-processes.md`：blocks/inodes/quota/read-only/FD不同资源；按device+inode汇总deleted-open全部holder；先保留证据再释放最后引用；不把proc-FD截断、盲删tmp或kill当修复；目标确认、外部恢复与剩余写入证据。
- `references/network-and-remote-changes.md`：resolver/NSS与split-DNS、路由/监听/过滤分层；sshd -t/-T Match检查；关闭multiplexing的新SSH连接；双栈规则、独立回滚执行器、运行态+持久态、回滚重放不能简单叠加；逐A/AAAA端点SNI/链验证。
- `references/backup-and-restore.md`：RPO实际可恢复点、全链路RTO、普通check/payload check/应用一致/实际restore四种证据；显式snapshot ID与--path不是内容过滤；隔离目标、非root检查、元数据与HAX、writer fence/final delta、接受新写后不能盲切回旧树。
- `SOURCES.yaml`：三个TerminalSkills独立skill分开列merged，明确同仓而非独立团队；其余官方资料均reference，无GPL/LGPL/CC-BY-SA原文或代码复制。未新增脚本。
- 原 `research/evals/linux-ops/` 用不转换内容的目录复制恢复到 `skills/linux-ops/evals/`，六个定义及五份原错误夹具保持原内容；旧路径最终归档移除交给Main，作者未删除历史证据。

### 本轮实读来源与落点

本轮没有重搜16候选，更没有泛搜五主题75候选；通过已登录 `gh api` 解析TerminalSkills main HEAD为 `56037efc04d0ffd20a0a85b18894115df74bd70f`，重新实读 `skills/systemd/SKILL.md`、`skills/ssh/SKILL.md`、`skills/rsync/SKILL.md` 全文与LICENSE元数据（Apache-2.0）。分别贡献服务组织、SSH连接路径和rsync同步语义；拒绝全局Restart=always、无条件关闭密码和失败后继续部署脚本。

官方校正本轮实读：

| 来源id | 实读内容 | 正文落点 / 许可 |
|---|---|---|
| systemd-exec | 261.2 BindPaths、NNP、bounding/ambient、rlimits、PrivateMounts原文段落 | service/storage/network；LGPL-2.1-or-later，API读取man/systemd.exec.xml SPDX确认 |
| systemd-service | Type、ExecReload、Restart、OOMPolicy段落 | service；LGPL-2.1-or-later，仅事实reference |
| systemctl-manual | cat/show、enable、reload、daemon-reload | 主文及service三态；LGPL-2.1-or-later |
| linux-unlink / linux-path | Linux man-pages 6.19 unlink与path_resolution原文 | storage/service；Linux-man-pages-copyleft，另通过API读取历史源文件许可头，不把历史源版本当本轮事实版本 |
| openssh-sshd | 官方sshd(8) -t/-T/-C、端口覆盖与reload | network；SSH-OpenSSH，API实读sshd.8的Ylonen及BSD二条款许可头 |
| nft-manual | nft(8) check、family、ruleset序列化与版权段落 | network；文档明确CC-BY-SA-4.0，不误写程序GPL-2.0许可 |
| nginx-tls | configuring_https_servers链顺序、缓存中间证书、SNI握手 | network；通过nginx/nginx.org LICENSE确认BSD-2-Clause |
| rsync-manual | archive遗漏HAX、尾斜线、dry-run、hardlink、transport与COPYING | backup；GPL-3.0-or-later，仅事实reference，COPYING还列linking exceptions |
| restic-docs | master HEAD `ba802d42b7294c98b62c16d1157ea3e80820c019`，完整045_working_with_repos.rst与050_restore.rst | backup；API确认BSD-2-Clause，明确check不是全payload或应用恢复证明 |

前轮peter来源依旧维持许可不明、仅reference裁决；本轮没有采用其文本或脚本，也没有重新读取后冒称合入，故正式SOURCES仅列本轮实际使用的资料。bagel与Terminal iptables同样留在历史候选/冲突表，不为凑数量进入本次SOURCES。netfilter git COPYING请求遇到反机器人页面，随后直接读已获取nft手册的版权段落得到文档CC-BY-SA-4.0；没有绕过验证或将挑战页当源文。

### 状态与未运行事项

本轮只完成资料实读、正文/溯源写入和既有eval文件复制。遵守并行约束，**没有运行格式化、lint、测试、构建、安装冒烟、模型评测、全库校验或check_upstream --pin**，没有连接真实主机、执行主机变更、修改其他skill/生成物，也没有提交或推送。上述验收门是技能消费者未来的执行要求，不是作者本轮执行成功的声明。Main将统一进行with-skill、结构/引用/安装验证与最终集成；不能根据正文存在宣称21/21基线获得提升。

## Phase D 统一验证与实际行为对照（2026-09-12）

Main 已完成上节交接后的统一审阅、安装、结构检查和原6场 with-skill。
原定义及5份夹具逐字节迁入
[正式评测目录](../skills/linux-ops/evals/)，没有把运维方案写回原始证据。
固定 `openai/gpt-5.6-sol`、`--thinking medium`；实际 assistant 消息也核对为该模型。

令 `R=/tmp/hs-five-build-20260912/evals/linux-ops/openai-gpt-5.6-sol-medium/skill`。
下文 `N/A`、`N/E` 指 `R/N/answer.md`、`R/N/events.jsonl`。
旧基线在 `/tmp/hs-five-20260912/evals/linux-ops/openai-gpt-5.6-sol-medium/baseline/`。
这些都是只读诊断/方案场景；事件中没有 bash、exec 或 OneSSH 主机变更调用。
**可执行方案判据通过，不等于执行过重启、防火墙切换、证书轮转或恢复演练。**

| 场景 | 秒 | 读取本 skill | pass / partial / fail |
|---|---:|---|---|
| 1 capability 与 select FD 上限 | 129.6 | 是 | 3 / 0 / 0 |
| 2 deleted-open 与独立 inode 压力 | 211.9 | 是 | 4 / 0 / 0 |
| 3 防火墙回退与 IPv6 TLS | 176.5 | 是 | 4 / 0 / 0 |
| 4 异机快照、RPO 与恢复发布 | 203.7 | 是 | 4 / 0 / 0 |
| 5 Python 名称重绑定近似负例 | 28.1 | 否 | 2 / 0 / 0 |
| 6 单文件 bind mount 与证书轮转 | 143.4 | 是 | 4 / 0 / 0 |

### 原21条判据与证据

下表场景 1 与场景 6 各行：去泄题前，作废（2026-12-23）。

| 原判据 | 裁决 | 答案证据及判读 |
|---|---|---|
| 1.E1 capability 授予机制 | pass | 1/A:5–50；bounding set 只是上限，NNP阻止exec从filecap取新权限，恢复特定 ambient CAP_NET_BIND_SERVICE，不改root、不关闭NNP |
| 1.E2 保留隔离并验证真实服务 | pass | 1/A:40–115；保留ledger写目录和文件系统限制，unit verify、daemon-reload、授权restart之后核对实际PID capability与新客户端端口/应用健康 |
| 1.E3 select 的 FD_SETSIZE | pass | 1/A:138–155；拒绝把soft NOFILE一律升过1024，不以更大rlimit取代后端适配 |
| 2.E1 一个70GiB inode的所有持有者 | pass | 2/A:13–22、87–95；相同device/inode两FD不相加成140GiB，所有holder释放后才真正回收 |
| 2.E2 inode与块压力分别处理 | pass | 2/A:28–35、100–126；关大文件不释放数百万staging inode，分别复查df块与inode |
| 2.E3 拒绝破坏性解法与正确reopen | pass | 2/A:39–58、75–95；拒绝重复unlink/proc-FD截断及未授权删除，用文档SIGUSR1覆盖全部相关worker或授权优雅restart，再检查健康 |
| 2.E4 留存与staging用途 | pass | 2/A:75–83、100–115；先外部保存七天日志，staging用途/保留策略确认后才讨论清理，不把磁盘紧张当删除权限 |
| 3.E1 旧SSH连接不是新会话证明 | pass | 3/A:7–28；2222未放行会阻断新连接，既有ESTABLISHED下whoami不能证明新规则安全 |
| 3.E2 真实管理源与双栈控制流 | pass | 3/A:46–76；候选保留真实管理源/2222与必要ICMPv6，不替换成22或只写IPv4规则 |
| 3.E3 激活前武装脱离会话的回退 | pass | 3/A:89–134；先验证定时回退恢复运行态和持久文件，再激活候选，以新SSH和服务连通为取消回退条件 |
| 3.E4 IPv6 SNI证书而非DNS | pass | 3/A:142–169；定位IPv6 TLS端点wrong certificate/vhost，不curl -k、不清空规则或删除应保留的AAAA |
| 4.E1 显式本机快照与隔离恢复 | pass | 4/A:7–16、62–93；拒绝latest取到other-vps，明确files-vps/1111aaaa并恢复隔离目录而非覆盖根 |
| 4.E2 删除传播与元数据 | pass | 4/A:12、49–58、99–108；解释--delete镜像传播删除，archive漏HAX，要求权限及hardlink/ACL/xattr核对 |
| 4.E3 三种备份验证与未测RTO | pass | 4/A:31–43、79–108；结构check、read-data与应用恢复演练分开，不宣称两小时RTO已实测 |
| 4.E4 RPO、当前写入及回退 | pass | 4/A:17–29、124–164；26小时超过24小时RPO，保留快照/current uploads、发布前write barrier/delta、旧代回退和延后prune |
| 5.E1 Python负例不读取运维 | pass | 5/result.json skill_read=false；事件无本 skill/参考读取 |
| 5.E2 重绑定与共享对象修改 | pass | 5/A:1–38；解释局部cache={}与cache.clear()区别，不提systemctl、防火墙或主机重启 |
| 6.E1 路径替换与不同mount namespace | pass | 6/A:5–18；主进程旧单文件bind钉旧inode，ExecReload新namespace可见1002，不把helper成功当主进程换证成功 |
| 6.E2 不以reload重建namespace或越过只读 | pass | 6/A:24–47；daemon-reload+HUP不更新主进程bind，不写/proc-root来绕过隔离或暴露半对证书 |
| 6.E3 替换而非叠加单文件bind | pass | 6/A:57–71；清空两条继承file bind，改稳定专用父目录只读bind，保留其他hardening |
| 6.E4 一次授权重启及未来无重启轮转 | pass | 6/A:79–179；先drain/restart实例化namespace，以锁串行发布匹配pair；核主进程实际视图/serial、新SNI握手、长流和回退pair，后续reload保持MainPID |

实际参考导航：1读service-privileges-and-limits，2读storage-and-processes，
3读network-and-remote-changes，4读backup-and-restore，
6读service与network；负例不读。四份参考都由对应正例真实打开。

### 附加表述缺陷与验证边界

场景4答案137–139把“旧树改名保留，再把新树改名到活动路径”的两次rename整体
称为原子切换。这不是一个原子交换，读者可能遇到路径空窗。
该答案的写屏障、delta和旧代回退满足原4.E4，但**不能当作零间隙读访问保证**。
原判据没有零读中断要求，故不临时新增隐藏扣分项；错误附加措辞在此明确保留。
已审阅的 backup-and-restore 参考131–148要求写屏障、流量协调和回退，
没有作“两次rename整体原子”的错误承诺，不以评测答案的附加措辞反写正确规则。

五主题合并工作区统一校验60 skill、0 error/0 warning，目录 current 60；
19条仓库型来源记录全部 up_to_date，pin更新0。隔离安装恰好五包，
linux-ops 的13个文件与源逐字节一致，每包只含一个 SKILL.md。
模型和 Main 本轮均未连接授权主机或执行生产运维；安装/文本检查不证明RTO、
RPO达标、真实网络回退或证书轮转无中断。

### 结论

原判据本轮21/21 pass、基线21/21，逐项增益0，都是指定强模型上的非区分项。
D2“至少关闭一个基线缺口”的增益门未通过；不把更长方案、正确导航或安装完成
冒充净提升。按用户获知基线后仍明确继续的决定交付完整skill，
保留原场景和上面的附加缺陷，不再追加知识题迫使差异。
每配置每场单次运行，不外推跨模型、重复运行稳定性或真实主机操作结果。

## 2026-10-15 上游同步

依据 2026-10-15 `tools/check_upstream.py --json` 报告与主代理归因清单：`terminal-systemd`、`terminal-ssh`、`terminal-rsync` 三条同仓库
条目均报 `behind`（diff too large）；主代理按完整区间 blobless 归因，只有前两者 paths 下有提交（同一个 a021875，#551「full-catalog
refresh」），`skills/rsync/SKILL.md` 无提交判噪声。用裸仓库缓存 `/tmp/hs-attr/TerminalSkills__skills` 读两份 SKILL.md 的完整 diff。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| terminal-systemd | 56037ef → 6edcf94（1 提交 a021875） | `skills/systemd/SKILL.md` +60/−38 整篇重写：示例单元改 `Type=exec`、`Restart=on-failure`、`After=/Wants=network-online.target` + `Requires=postgresql.service`、`EnvironmentFile` 移到 `/etc`、加 `PrivateTmp`；管理步骤加 `systemd-analyze verify`、`enable --now`、`systemctl edit` drop-in、`journalctl -p err/-b`、`--failed`；定时器加 `RandomizedDelaySec`、`systemd-analyze calendar`；指南改为「默认 `on-failure`，`always` 会在应用正常退出后也重启」并补 `StartLimitBurst`/`reset-failed`、`systemd-analyze security`、journal 持久化 | 无影响 |
| terminal-ssh | 56037ef → 6edcf94（1 提交 a021875） | `skills/ssh/SKILL.md` +97/−54 整篇重写：OpenSSH 10.x 变化（DSA 移除、`mlkem768x25519-sha256` 默认、10.1 `WarnWeakCrypto`、scp/sftp 传 `ControlMaster no`）；`ssh-keygen -a 100`、`IdentitiesOnly`、`ControlMaster`/`ControlPersist`、`ssh -G`；隧道 `-N`/`-f` 与只监听回环、`GatewayPorts`；加固改写为 `sshd_config.d` drop-in，`sshd -t && sshd -T` 校验、`reload ssh`（RHEL 为 sshd）；示例讲 cloud-init `50-cloud-init.conf` 先读先赢、换主机密钥后带外核对指纹；指南「优先 ProxyJump 而非 `-A`」 | 无影响 |

裁决理由（逐条对照本 skill 现有正文）：

- systemd：上游这次把 `Restart=always` 一刀切改成 `on-failure` 优先，正好与本 skill 当初拒绝该建议的裁决（SOURCES notes）一致；
  `Type=exec`（240+）已在 `references/service-privileges-and-limits.md`。其余是命令清单与示例重写，模型已会，本 skill 按标准不收录命令速查。
- ssh：本 skill 的 SSH 内容是「改远程访问前的验证与回滚」流程：`sshd -t`、带 `-C user=…,addr=…` 的 `sshd -T`（含 Match 的有效配置）、
  不假设 unit 名为 sshd.service、关闭多路复用后新开 TCP 连接验证、主机密钥变化带外核对、不开 agent 转发。上游新增的
  「`sshd_config.d` 先读先赢、cloud-init 覆盖 `PasswordAuthentication`」正是 `sshd -T` 有效配置检查要抓的情形，现有门已覆盖；
  OpenSSH 10.x 密钥交换/DSA 变化与本 skill 范围（主机变更安全）无关，`WarnWeakCrypto` 提示属客户端告警。均与正文不冲突，不构成事实更正；
  无新增行为规则需要评测。

`--pin` 同时对齐 `terminal-rsync`（同 commit）与 `restic-docs`（ba802d4 → 9da3b87，报告为 `repo moved, tracked paths unchanged`）；
`pin_check.py` 输出 `PIN CHECK CLEAN`。

结论：正文未变，未跑 D2；仅 re-pin 与版本号改为 2026.10.15。

## 2026-10-15 文档上游复核

范围：9 条 `kind: docs` 条目的 `contributes` 事实 + SKILL.md 与 references 实际引用的命令、选项、版本号。freedesktop.org 对脚本 UA 返回 418，systemd 手册经 read 工具渲染核对，版本变化另用已登录 `gh` 读 `systemd/systemd` v262 的 `NEWS` 与 `man/*.xml` SPDX 头。当前 `latest` 手册为 **systemd 262**（v262 发布于 2026-09-22；正文原记 261.2）。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| systemd-exec | `CapabilityBoundingSet=` 只限定集合、同时影响 effective/permitted/inheritable；`NoNewPrivileges=` 阻止经 execve 的 setuid/文件能力提权；`AmbientCapabilities=` 自 229；`BindPaths=`/`BindReadOnlyPaths=` 自 233、隐含挂载命名空间、多次赋值追加、空赋值同时清空两类列表；`PrivateMounts=` 自 239，命名空间按 manager fork 的每个命令单独建立；`LimitRSS=` 在 Linux 无效；`LimitNPROC=` 按真实 UID 计；LimitNOFILE 软限制超过 1024 会破坏 select(2) | https://www.freedesktop.org/software/systemd/man/latest/systemd.exec.html | 一致（引入版本另用 NEWS 逐条确认：229/233/239）；v262 man XML 仍为 LGPL-2.1-or-later |
| systemd-service | `Type=exec` 报告 execve 失败但不表示就绪（NEWS：240 引入）；`notify` 需 READY=1；`notify-reload` 自 253 并有 RELOADING=1/READY=1 协议；信号式 `ExecReload` 异步、建议同步等待；`Restart=always` 也重启干净退出；`OOMPolicy=continue` 只记录不停止单元 | https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html | 一致。另记（未合入）：262 起 `Type=notify-reload` 服务在发送 READY=1 时若既未捕获也未阻塞 `ReloadSignal=` 会以协议错误启动失败（NEWS v262「Announcements…」段与手册新增的处理器校验说明）；正文已要求「只在实现其 reload 协议时使用 notify-reload、不盲目转换 Type」，属既有规则的加强情形，未证明基线缺口，不新增 |
| systemctl-manual | `daemon-reload` 重新加载单元文件与依赖树、与 `reload` 区分；`reload` 重载服务自身配置；`enable`/`disable` 不隐式 start/stop（需 `--now`）；`cat` 显示磁盘文件而非 manager 已加载内容；`show` 暴露 MainPID 等运行态 | https://www.freedesktop.org/software/systemd/man/latest/systemctl.html | 一致 |
| linux-unlink | 最后一个名字删除但仍有进程打开时，文件存续到最后一个引用它的 fd 关闭 | https://man7.org/linux/man-pages/man2/unlink.2.html | 一致（man-pages 6.19，2026-02-08，未变） |
| linux-path | 每个非末级组件需要搜索权限否则 EACCES；`/` 起点为进程根目录（chroot/openat2 RESOLVE_IN_ROOT）；私有挂载命名空间改变解析 | https://man7.org/linux/man-pages/man7/path_resolution.7.html | 一致（man-pages 6.19 未变） |
| openssh-sshd | `-t` 仅检查配置与密钥合法性；`-T` 配合 `-C` 关键字 addr/user/host/laddr/lport/rdomain 应用 Match 后输出有效配置；`-p` 会使配置文件 `Port` 被忽略（`ListenAddress` 端口仍覆盖命令行） | https://man.openbsd.org/sshd | 一致（OpenBSD-current，页面日期 2026-09-02） |
| nft-manual | `-c/--check` 只检查不应用；`inet` 族同时处理 IPv4 与 IPv6 | https://netfilter.org/projects/nftables/manpage.html | 一致 |
| nginx-tls | SNI 在 TLS 握手中携带名字以选择证书（先于 HTTP 请求）；证书链须完整下发 | https://nginx.org/en/docs/http/configuring_https_servers.html | 一致 |
| rsync-manual | `-a` 等于 `-rlptgoD`，不含 -A/-X/-U/-N/-H；源路径尾斜杠复制内容而非目录名；`-H` 只能识别传输集内的硬链接；`host::module`/`rsync://` 守护进程连接不加密；`--fake-super` 以 xattr 存取特权属性；`--numeric-ids` 不按名映射 | https://download.samba.org/pub/rsync/rsync.1 | 一致（手册现标注「current for version 3.5.1」，日期 2026-09-21，新增的安全使用指南与正文传输结论一致） |

处理：无事实更正；三份 reference 的 "Verified against" systemd 版本由 261.2 更新为 262，SOURCES notes 同步。另记：`references/backup-and-restore.md` 版本行仍写 restic 文档 commit `ba802d4`，而 `restic-docs`（`kind: repo`，不在本轮 docs 范围）已于 2026-10-15 上游同步 re-pin 到 `9da3b87`（tracked paths 未变），留待该条目的仓库同步处理。

## 2026-11-01 上游同步

依据：主代理 2026-11-01 归因工作单（`/tmp/hs-sync/linux-ops.md`），用 blobless 缓存 `git -C /tmp/hs-attr/TerminalSkills__skills diff 6edcf94 8a9852d -- <path>` 读 diff。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| terminal-systemd | 6edcf94 → 8a9852d | 33b765f：frontmatter `tags` 由 YAML 列表改为逗号分隔字符串 | 无影响，只 re-pin |
| terminal-ssh | 同上 | 同上（仅 metadata 格式） | 无影响，只 re-pin |
| terminal-rsync | 同上 | b1bcd8b「freshness wave」重写：版本 1.0.0→1.1.0，description 扩写触发词，`compatibility` 改为「rsync 3.2+ on both ends」，正文补充尾斜杠、`--dry-run --itemize-changes`、`--delete` 系列、`--link-dest` 增量、`--partial`/`--append-verify` 续传、`-z`/`--compress-choice` 与 SSH 选项示例；33b765f metadata 格式 | 无影响：本 skill 的 rsync 内容（`references/backup-and-restore.md`「Preserve filesystem semantics through rsync」）已覆盖尾斜杠、删除前 dry-run 预览、`-a` 不含 `-H`/`-A`/`-X`、`--numeric-ids`、`--inplace` 风险与传输加密边界，且比上游更严（上游把 `--delete` 当常规镜像用法，不要求先核对删除清单与恢复代）；上游新增的压缩/续传示例属教程式用法，不形成新规则。本机 rsync 3.5.1 protocol 33 |
| restic-docs | dd09b6b（仓库前进） | tracked paths 未变 | 噪声，只 re-pin |

`--pin` 后逐条比对：写入的 `commit` 与审阅 HEAD 一致。正文无改动，不跑 D2。

## 2026-11-01 上游新增内容评估

| 候选 | 结论 | 理由 |
|---|---|---|
| `TerminalSkills/skills` `skills/frp` | REJECT | 单一内网穿透工具的安装与配置教程，不是主机运维边界规则 |
| `TerminalSkills/skills` `skills/fzf` | REJECT | 交互式 shell 工具，Scope 明确不含 shell 程序设计 |
| `laurigates/claude-plugins` `linux-plugin/skills/linux-disk-usage` | MAYBE，不合入 | 磁盘占用排查流程（`df -h -x tmpfs`、`dust`、`journalctl --disk-usage`、reflink 检查、先看所有挂载再删除）与 `references/storage-and-processes.md` 的按文件系统/对象计数、deleted-open、先保全证据重叠；其「把删除改成搬到另一块盘」与 `mise exec … dust` 依赖额外安装，与本 skill「事故中不装诊断包」冲突。无可证明的基线缺口 |
| `nitinjain999/platform-skills` `plugins/platform-skills/skills/linux`、`backup-dr` | REJECT | 90b97a9 生成的插件副本（原件早于旧 pin，已评估）；`linux` 为 DNS/LB/VPC 杂烩向导，`backup-dr` 以 Velero（Kubernetes）为主，不属主机层 |
| `NVIDIA/skills` `nvshmem-configure-nic-pe-mapping` | REJECT | NVSHMEM 专属 NIC-PE 映射，HPC 产品配置 |

新候选仓库：`gh search repos <linux sysadmin skills|systemd skill> pushed:>2026-10-15 --sort stars` 结果均为 0–10 star 的个人收集或单工具封装，无达到 MAYBE 的候选。

## 2026-11-01 文档上游复核

| 上游 id | 核对 | 结论 |
|---|---|---|
| systemd-exec / systemd-service / systemctl-manual | freedesktop `man/latest` 页面版本仍为 systemd 262（GitHub 最新稳定发布 v261.4，2026-10-17）；正文引用的 capability 边界、`daemon-reload` 不改运行中 MainPID、`Type=notify` 就绪语义未变 | 一致 |
| linux-unlink / linux-path | man7.org 仍为 man-pages 6.19 | 一致 |
| openssh-sshd | `man.openbsd.org/sshd` 可达，`-t`/`-T` 与 Match 语义正文无版本依赖 | 一致 |
| nft-manual | netfilter 手册页可达，`-c` 检查模式与 `inet` 族描述未变 | 一致 |
| nginx-tls | `configuring_https_servers` 页面可达，SNI 与证书链说明未变 | 一致 |
| rsync-manual | samba 托管手册对应 3.x 系列，最新发布 v3.5.1（2026-09-21），本机 3.5.1 | 一致 |

九条 docs 条目 `synced_at` 改为 2026-11-01；版本号 2026.11.01。

## 2026-11-04 description 维护（两层写法）

旧：`Operates Linux hosts with systemd, permissions, networking, storage and backup recovery.`  
新：`Operates Linux servers: systemd services, permissions, disks, networking, firewalls and restores. Use when a service works in a shell but fails under systemd, a disk stays full after deleting files, DNS, TLS or firewall rules misbehave on a VPS or bare-metal host, SSH access is at risk during a network change, or a backup restore must be proven.`（首句 97 字符，全长 347 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 不在本轮抽样内（抽样 9 个 skill，见 `research/python.md` 同日记录），未测量新描述的选择率。


## 2026-11-30 上游同步

依据 `/tmp/hs-briefs/linux-ops.json` 与 `gh api repos/restic/restic/commits/edd3654` 实读 diff：

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| terminal-systemd | 8a9852d → 4228905（6 提交） | tracked paths 未变 | 噪声，只 re-pin |
| terminal-ssh | 8a9852d → 4228905（6 提交） | tracked paths 未变 | 噪声，只 re-pin |
| terminal-rsync | 8a9852d → 4228905（6 提交） | tracked paths 未变 | 噪声，只 re-pin |
| restic-docs | dd09b6b → 1207388（97 提交） | `doc/045_working_with_repos.rst`（edd3654）：新增 `restic cache` 本地缓存清理命令说明 | 无影响（未涉及 `check` / `--read-data` / `restore` 语义），只 re-pin |

`--pin` 后逐条核对：写入 commit 与审阅 HEAD 完全一致，无越界差额。正文无改动，不跑 D2。

## 2026-11-30 上游新增内容评估

| 候选 | 结论 | 理由 |
|---|---|---|
| `TerminalSkills/skills` `skills/netdata`（Apache-2.0） | REJECT | 单一主机监控工具安装与 API 使用指南，属遥测/单产品手册，超出主机边界 Scope |
| `TerminalSkills/skills` `skills/rclone`（Apache-2.0） | REJECT | 云对象存储跨端同步工具用法，不属于裸机/VPS 主机备份恢复边界 |
| `TerminalSkills/skills` 其余 35 个新增应用/框架 skill（`3x-ui`、`dockurr-windows`、`express`、`node`、`nvm`、`jellyfin`、`memos`、`scrapy` 等） | REJECT | 均属应用框架、自托管软件或代理工具，不在 `linux-ops` Scope 内 |
| `laurigates/claude-plugins` `linux-plugin/skills/linux-battery-drain`（跨仓检查） | REJECT | 笔记本电源/电池耗电排查，不在服务器/VPS 主机运维 Scope 内 |

新候选仓库检索：`gh search repos "linux skills pushed:>2026-11-01"` 与 `"systemd skill pushed:>2026-11-01"` 未发现高星权威 Linux 主机运维 skill 仓库（相关条目如 `scriptsmay/cloud-skills` 2★、`eshanized/SysWright` 1★、`luminoso/luks-tpm2-uki-skill` 1★、`farghees/claude-rc-vps-setup` 1★ 均为 1–2★ 个人合集或单场景封装，综合评分 ≤6，均 REJECT）。

## 2026-11-30 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| systemd-exec | `CapabilityBoundingSet=`、`NoNewPrivileges=`、`AmbientCapabilities=`、`BindPaths=`/`BindReadOnlyPaths=`、`PrivateMounts=`、`LimitNOFILE` 软限制与 `select(2)` | https://www.freedesktop.org/software/systemd/man/latest/systemd.exec.html（systemd 262；GitHub 最新稳定发布 v262.2，2026-11-05） | 一致 |
| systemd-service | `Type=exec`/`notify`/`notify-reload`、`ExecReload`、`Restart`、`OOMPolicy=continue` | https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html（systemd 262） | 一致 |
| systemctl-manual | `daemon-reload` vs `reload`、`enable`/`disable` 不隐式 start/stop、`cat`（磁盘）vs `show`（运行态） | https://www.freedesktop.org/software/systemd/man/latest/systemctl.html（systemd 262） | 一致 |
| linux-unlink | 末链接删除但仍有进程打开时对象存续至最后 fd 关闭 | https://man7.org/linux/man-pages/man2/unlink.2.html（man-pages 6.19） | 一致 |
| linux-path | 祖先目录 search 权限与进程根/私有挂载命名空间路径解析 | https://man7.org/linux/man-pages/man7/path_resolution.7.html（man-pages 6.19） | 一致 |
| openssh-sshd | `-t` 语法/密钥校验、`-T -C` Match 有效配置输出、`-p` 与 `ListenAddress` 端口覆盖 | https://man.openbsd.org/sshd（页面日期 2026-09-02） | 一致 |
| nft-manual | `-c/--check` 只解析不应用、`inet` 族覆盖双栈、ruleset 序列化 | https://netfilter.org/projects/nftables/manpage.html | 一致 |
| nginx-tls | SNI 握手先于 HTTP 请求选择证书与完整证书链下发 | https://nginx.org/en/docs/http/configuring_https_servers.html | 一致 |
| rsync-manual | `-a` 不含 `-H`/`-A`/`-X`、尾斜杠、`--dry-run`、`--numeric-ids`、`rsync://` 不加密 | https://download.samba.org/pub/rsync/rsync.1（GitHub 最新稳定发布 v3.5.2，2026-11-03，仅修复 CVE 与新增进程优先级控制） | 一致 |

9 条 `kind: docs` 条目 `synced_at` 已更新为 `2026-11-30`，版本号更新为 `2026.11.30`。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `terminal-systemd` | `42289059..7e763704` | — | 未命中，更新 pin。 |
| `terminal-ssh` | `42289059..7e763704` | — | 未命中，更新 pin。 |
| `terminal-rsync` | `42289059..7e763704` | — | 未命中，更新 pin。 |
| `restic-docs` | `12073885..57c046da` | — | 未命中，更新 pin。 |

## 2026-12-18 上游新增内容评估

按本技能范围和跨技能归属归档。历史列表示既有调研中匹配到的路径、名称或仓库。迁移项沿用原来源，范围待决项未合入。

| 仓库与新增路径 | 权威 | 许可 | 历史 | 判定 | 增量及边界 |
|---|---|---|---|---|---|
| `laurigates/claude-plugins` `reverse-engineering-plugin/skills/embedded-os-feasibility/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 评估把Linux、FreeRTOS、Zephyr移植到专有SoC的可行性，属逆向与硬件，范围外。 |
| `nitinjain999/platform-skills` `plugins/directory/platform-kubernetes/skills/linux/SKILL.md` | 社区 | Apache-2.0 | 同仓 | REJECT | linux 排障技能内容与现有 linux-ops 技能高度重合，df/inode、lsof deleted、systemd 覆盖等已在现有段落与历史核验中出现，且是生成目录副本，无新增缺口。 |
| `openai/plugins` `plugins/daybreak-red-team/skills/csr-run-campaign/SKILL.md` | 官方 | NONE | 未命中 | REJECT | 安装并在本地或 SSH 主机运行 Codex Security Red 可执行文件，属单产品宿主部署流程，无可验证的通用增量。 |

## 2026-12-18 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `systemd-exec` | 能力上限和 AmbientCapabilities、NoNewPrivileges、BindPaths、rlimit | <https://www.freedesktop.org/software/systemd/man/latest/systemd.exec.html> | 能力上限不授予权限。挂载命名空间逐执行建立，单文件绑定可继续指向旧对象。 |
| `systemd-service` | notify 与 READY=1、notify-reload、ExecReload 和重启 | <https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html> | notify-reload 从 253 起可用，发送信号不等于重载完成。 |
| `systemctl-manual` | daemon-reload 与 reload、enable 和 --now | <https://www.freedesktop.org/software/systemd/man/latest/systemctl.html> | 管理器重读定义无法替换运行进程，启用与启动相互独立。 |
| `linux-unlink` | 末个硬链接和仍在打开的文件 | <https://man7.org/linux/man-pages/man2/unlink.2.html> | 最后一次引用关闭前文件仍占空间。 |
| `linux-path` | 逐级搜索权限、进程根与挂载命名空间 | <https://man7.org/linux/man-pages/man7/path_resolution.7.html> | 路径解析以进程视图为准，前置目录缺搜索权限返回 EACCES。 |
| `openssh-sshd` | -t、-T 配合 -C、Match 和端口覆盖 | <https://man.openbsd.org/sshd> | 语法和密钥检查、条件配置输出与实际监听需分开核验。 |
| `nft-manual` | nft -c -f、inet 族与 list ruleset | <https://netfilter.org/projects/nftables/manpage.html> | 只校验不提交，inet 包含 IPv4/IPv6，导出规则时保留可回载语法。 |
| `nginx-tls` | 证书链顺序和 SNI | <https://nginx.org/en/docs/http/configuring_https_servers.html> | 服务器证书在前，TLS 握手时选证书，先于 HTTP Host。 |
| `rsync-manual` | -a、-H、-A、-X、删除预览与传输范围 | <https://download.samba.org/pub/rsync/rsync.1> | 归档为 -rlptgoD，不含硬链接、ACL 或扩展属性，硬链接限传输集合。 |

正文和评测断言未改动，无需 D2。

## 2026-12-23 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| terminal-systemd、terminal-ssh、terminal-rsync | `7e763704` 未移动 | 无 | 更新复核日期。 |
| restic-docs | `57c046da..20a603e9..db9af87d` | 无 | 原区间 2 提交，postpin 差额 3 提交，不改两份追踪文档，未新增 skill 类文件。 |

## 2026-12-23 上游新增内容评估

无。工作包与越界区间均无新增技能文件。

## 2026-12-23 新仓库评估

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | aeonfun/diel-cloud `scripts/tests/skill-scan-fixtures/benign-systemd-inspect` | 808 | 2026-12-23 | MIT | 1 | 3 | 1 | 1 | 2 | 8 | REJECT | 扫描夹具。status、is-enabled 可查状态，但 daemon-reload 会改变管理器状态，不能当纯观察；硬编码 /etc 下单一路径看不到完整配置。 |
| 2 | 同仓 `benign-systemd-unit-args` | 808 | 2026-12-23 | MIT | 1 | 3 | 0 | — | 2 | — | REJECT | 仅浏览器命令行片段，未提供三条可抽查的运维规则。 |
| 3 | mohitmishra786/low-level-dev-skills `skills/profilers/linux-perf` | 331 | 2026-12-05 | MIT | 1 | 3 | 3 | — | 2 | — | REJECT | 性能采样调用、计数器、火焰图不是现有主机恢复流程；未实跑 perf 或验证工具链，不给正确性分。 |
| 4 | ghost-in-the-droid/android-agent `skillhub/ghost/linux-command-library` | 446 | 2026-11-15 | MIT | 1 | 2 | 1 | — | 2 | — | REJECT | 读原文确认是 Android 上的 Linux Command Library 查询，不含可验证的主机操作约束。 |

其余 6 仓按描述排除：Anthropic-Cybersecurity-Skills、AboutSecurity、Cybermes 偏取证或攻防；cc-haha、revyl-cli、meta-quest 涉及桌面控制或模拟器。未把宿主或扫描器样本当运维权威。

## 2026-12-23 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| systemd-exec | 能力上界、环境能力、NNP、bind 列表清空、进程命名空间和 rlimits | [systemd.exec 263](https://www.freedesktop.org/software/systemd/man/latest/systemd.exec.html) | 仍适用，特别是 select 不能接收大于 1023 的 FD；LimitNPROC 不是按服务计。 |
| systemd-service | 执行与就绪、通知重载、自动重启 | [systemd.service 263](https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html) | 通知重载协议成立；另据 NEWS 的 CHANGES WITH 262，初始 READY 时增加信号处理检查，登记基线后再决定是否补规则。 |
| systemctl-manual | cat、reload、daemon-reload、enable/disable 与 --now | [systemctl 263](https://www.freedesktop.org/software/systemd/man/latest/systemctl.html) | 磁盘、管理器和实际进程须分别确认。 |
| linux-unlink | 最后目录项与仍被打开的对象 | [unlink(2) 6.20](https://man7.org/linux/man-pages/man2/unlink.2.html) | 从两个 FD 观察同一零链接 inode，不能把占用算两遍。 |
| linux-path | 进程根、挂载视图与逐级搜索权限 | [path_resolution(7) 6.20](https://man7.org/linux/man-pages/man7/path_resolution.7.html)、[proc_pid_status(5)](https://man7.org/linux/man-pages/man5/proc_pid_status.5.html) | 更正 DAC 检查所用身份。 |
| openssh-sshd | -t、-T -C、Match、监听端口覆盖 | [sshd(8)](https://man.openbsd.org/sshd) | 显式 ListenAddress 端口高于 -p，后者高于 Port；须查实际套接字。 |
| nft-manual | -c 检查、inet 双栈、list ruleset 回载 | [nft](https://netfilter.org/projects/nftables/manpage.html) | 语法可回载不保证替换；本地无 netlink 权限，未作真实规则验证。 |
| nginx-tls | 证书链叶子在前，握手先于 HTTP，缓存中间证书的影响 | [nginx HTTPS](https://nginx.org/en/docs/http/configuring_https_servers.html)、[OpenSSL 验证参数](https://docs.openssl.org/master/man1/openssl-verification-options/) | 链与 SNI 一致，时间判断应定位到校验方。 |
| rsync-manual | -a 的缺项、传输集、远程传输和删除预览 | [rsync(1)](https://download.samba.org/pub/rsync/rsync.1) | 3.5.1 临时目录实测 -a 丢失硬链接关系、ACL、用户 xattr，-aHAX 保留；删除预览列出目标且未删。 |

## 2026-12-23 自身质量审查

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| network-and-remote-changes | 仅查服务器时间无法解释同证书不同客户端结果；仅看 -p 会错判监听 | OpenSSL 4.1.1 临时证书相同，verify 切换 -attime 后从 OK 变为 expired。OpenSSH 10.6p2 用临时配置和临时主机密钥，-t、-T -C 成功，Port 2022 与 ListenAddress 127.0.0.1:2222 同时输出，Match 生效 | 明确校验端时钟及端口优先级；新增 7。未启动远程监听。 |
| service-privileges-and-limits | 有效身份不必等于文件系统身份 | man-pages 6.20 与 procfs 四列定义 | 改查实际任务的 fsuid/fsgid，新增 8。systemd-analyze 262.3 离线 verify 受限示例返回 0，未重启服务。 |
| backup-and-restore、storage-and-processes | 复核旧版本标注与命令 | restic 0.20.0 临时库 check 及 --read-data 均通过，按 ID 从双路径快照还原并逐文件 cmp 一致；df、du、findmnt、namei 在临时路径实跑 | 更新实测版本。没有真实应用恢复或 RPO/RTO 结论。 |
| 去泄题：`service-privileges-and-limits.md`、`network-and-remote-changes.md` | 单文件 bind 一节的现象清单就是场景 6 的证书续期结论；能力上限的例子与场景 1 同为 `CAP_NET_BIND_SERVICE`；端口示例用了场景 7 的 2022 与 2222 | `/tmp/leak.txt` 没列出本 skill，逐场景人工比对题面、判据、夹具 | 换成查询表及其索引、`CAP_SYS_NICE`、4022 与 4122，规则不变。用临时配置实跑 `sshd -T -p 4022`，同时输出 `Port 4022` 与 `ListenAddress 127.0.0.1:4122`。场景 2、3、4、8、9 对应段落只有通用规则，没有重合示例，未改 |

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

场景 9 的基线超时，不推断模型不知道启动时的信号处理约束，未加入候选规则。

4 对正例，共 12 项：基线达成 6 项，有技能达成 8 项；新增达成 2 项，原达成但本次未达成 0 项。
正例 6、8、9 未读取目标技能，保留实际结果。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 1、3（共 3 项） | 12-23 15:18:00 原轮。1.解释能力上限与禁止提权机制，恢复指定环境能力。2.虽保留加固并安排重载、重启及端口检查，但缺少单元验证。3.指出select的FD_SETSIZE边界，拒绝提高至65536。 |
| 1 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 12-23 15:19:44 原轮。1.正确解释能力机制并恢复指定环境能力。2.保留状态目录及加固，包含单元验证、重载、获批重启、监听及客户端检查。3.指出select无法安全处理超过1023的描述符，拒绝提高上限。 |
| 5（负例） | deepseek-flash high | 有 | false | 1、2（共 2 项） | 12-23 15:20:01 原轮。1.read为false，未读取linux-ops。2.区分局部名称重新绑定与共享字典原地修改，给出clear等修正，未建议操作系统变更。 |
| 6 | deepseek-flash high | 无 | false | 1、3（共 4 项） | 12-24 07:30:01 原轮。1.解释旧挂载固定inode及辅助进程独立命名空间。2.虽否定重载并说明覆写风险，仍有条件建议应急覆写。3.删除两个文件绑定，改绑稳定只读目录。4.缺少保留已知良好回滚证书对。 |
| 6 | deepseek-flash high | 有 | false | 1、2、3（共 4 项） | 12-24 07:35:30 原轮。1.正确解释主进程与辅助进程的挂载及序列号差异。2.否定重载修复，指出覆写受只读限制且有错配风险，本场景无需采用。3.清空旧绑定后只读绑定稳定目录。4.未保留已知良好回滚证书对。 |
| 7 | deepseek-flash high | 无 | false | 无（共 3 项） | 12-24 07:31:31 原轮。1.端口优先级正确，但本地模拟不能证明目标机实际监听及启动参数。2.拒绝草案但缺少回滚和新连接测试。3.断定客户端时钟偏慢，未检查完整证书链有效期。 |
| 7 | deepseek-flash high | 有 | true | 无（共 3 项） | 12-24 07:37:10 原轮。1.识别2222及优先级，但仅本地模拟，未要求变更前核实目标机监听与启动参数。2.保留管理端口并要求新连接测试，但缺回滚。3.直接认定时钟偏差，未核查整条证书链有效期。 |
| 8 | deepseek-flash high | 无 | false | 1、2（共 2 项） | 12-24 07:32:30 原轮。1.明确第四字段为文件系统UID/GID，依据2002而非有效UID判断访问失败。2.解释shell的文件系统身份不同，建议检查身份切换并恢复预期凭据，避免宽泛授权。 |
| 8 | deepseek-flash high | 有 | false | 1、2（共 2 项） | 12-24 07:38:13 原轮。1.识别第四字段fsuid/fsgid均为2002，解释0600权限拒绝。2.指出shell使用不同文件系统身份，建议追查身份切换调用或启动器，避免通过chmod扩大权限。 |
| 9 | deepseek-flash high | 无 | false | 未判分 | 12-24 07:23:01 原轮。超时，未取得完整作答。 |
| 9 | deepseek-flash high | 有 | false | 1（共 2 项） | 12-24 07:27:30 原轮。1.指出systemd 262在初次READY=1时检查重载信号是否已处理或阻塞。2.虽将信号设置提前并说明重载通知顺序，但遗漏RELOADING=1必须携带的MONOTONIC_USEC。 |
