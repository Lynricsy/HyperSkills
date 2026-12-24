# media-processing 调研记录

> 模板：`templates/research.md`。流程见 `docs/workflow.md`，评分量表见 `docs/skill-standard.md` 第 9 节。

## 调研日期与检索途径

- 调研日期：2026-09-11
- 复核日期：2026-09-11（本文件全部 stars / `pushed_at` / license 于当日用**已登录的 `gh`**（账号 Lynricsy，5000/h 配额）实测；`gh auth status` 通过，未触发限流；未使用任何匿名 HTTP，未从仓库网页猜数字）
- 检索途径：
  - `gh search repos`：`ffmpeg skill`、`video transcode skill`、`imagemagick skill`、`image optimization skill`、`ffprobe skill`、`media processing skill`、`subtitle skill`、`video editing skill`、`claude skill video editing`、`sharp image skill`、`libvips skill`、`hls packaging skill`
  - `gh search code`：`ffmpeg filename:SKILL.md`、`image-optimization filename:SKILL.md`、`video-processing filename:SKILL.md`、`audio-processing filename:SKILL.md`、`media-toolkit filename:SKILL.md`、`sharp filename:SKILL.md`、`imagemagick filename:SKILL.md`、`libvips filename:SKILL.md`、`exiftool filename:SKILL.md`、`thumbnail filename:SKILL.md`、`HLS filename:SKILL.md`、`loudnorm filename:SKILL.md`、`sharp resize filename:SKILL.md`
  - 多技能聚合仓库按树 grep（`gh api repos/<r>/git/trees/HEAD?recursive=1`）：`github/awesome-copilot`、`VoltAgent/awesome-agent-skills`、`addyosmani/agent-skills`、`wshobson/agents`、`samber/cc-skills`、`anthropics/skills`、`obra/superpowers`、`TerminalSkills/skills`、`damionrashford/media-os`、`agentskillexchange/skills`
  - `web_search`：`"ffmpeg" agent skill SKILL.md github 2026`（命中 `dcloud/agent-skills`、`sakydev/claude`、`bryanwhl/ffmpeg-video-editor`、skills.sh / claudeskills.info 的 ffmpeg 条目）
  - 官方文档直读：`trac.ffmpeg.org/wiki/{Seeking,Encode/H.264,Encode/VP9,Encode/AV1}`、`sharp.pixelplumbing.com/api-{operation,output}`
  - 本机实测（ffmpeg N-126134-gc48230eb86-20260814、vips 8.18.6、Pillow 12.3.0）：见「本机实验」节
  - 同批兄弟 agent `GenMediaResearch` 提供的跨边界线索：`GoogleCloudPlatform/vertex-ai-creative-studio` 的 `genmedia-*` 三个 skill
- GitHub API 核对方式：`gh api repos/<owner>/<repo> --jq '{stars:.stargazers_count, pushed:.pushed_at, license:.license.spdx_id}'`；读原文用
  `gh api repos/<owner>/<repo>/contents/<path> --jq '.content' | base64 -d`，先用
  `gh api repos/<owner>/<repo>/git/trees/HEAD?recursive=1 --jq '.tree[].path'` 列树定位路径。

**聚合器结论（重要，避免下轮重复搜）**：`github/awesome-copilot`（38842★）、`VoltAgent/awesome-agent-skills`、
`addyosmani/agent-skills`、`wshobson/agents`、`samber/cc-skills`、`anthropics/skills`、`obra/superpowers`
**全部没有多媒体工程 skill**。awesome-copilot 树里唯一沾边的是 `skills/generate-image` 与
`plugins/skill-image-gen`（属 `generative-media`）。本主题的上游全部来自独立仓库与少数领域聚合仓
（`TerminalSkills/skills`、`damionrashford/media-os`）。

## 候选表

评分：权威 0–3 / 新鲜 0–3 / 具体 0–3 / 正确 0–3 / 许可 0–2。总分 ≥8 INCLUDE，5–7 MAYBE，≤4 REJECT。
「正确」列为抽查 3 条规则对官方文档/本机复现的结果；得 0 直接 REJECT。新鲜度以 2026-09-11 为基准。

| # | 仓库/路径 | URL | Stars | 最近推送 | 许可 | 范围 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | kajisho5/ffmpeg-skill | https://github.com/kajisho5/ffmpeg-skill | 950 | 2026-09-11 | MIT | 42 个 Python 脚本包住 ffmpeg：probe/cut/fit/caption/color/loudness/check/look/render | 2 | 3 | 3 | 3 | 2 | **13** | **INCLUDE（主干）** | 本主题事实上的标杆。工作流（probe→plan→execute→check→look）、「机械 vs 判断」分界、VFR/HDR/关键帧/CJK 字体五类陷阱，都是可执行规则而非教程。抽查三条全对（见深度审查） |
| 2 | GoogleCloudPlatform/vertex-ai-creative-studio `experiments/mcp-genmedia/skills/{genmedia-video-editor,genmedia-audio-engineer,genmedia-producer}` | https://github.com/GoogleCloudPlatform/vertex-ai-creative-studio | 1205 | 2026-09-11 | Apache-2.0 | 一半 Veo/Lyria/TTS 生成，一半 ffmpeg 合成 | 3 | 3 | 2 | 3 | 2 | **13** | **INCLUDE（按边界只取 ffmpeg 操作部分）** | 唯一的官方厂商上游。取：overlay 前必须先 `get_media_info` 再算坐标、GIF 两遍法默认 `fps=15`+0.33 缩放、concat 前要求同尺寸同帧率、layer 前要求同采样率（否则变调）、人声/配乐相对增益与 `afade` 收尾。生成侧（Veo/Lyria/Chirp/Gemini TTS）归 `generative-media`，已与 `GenMediaResearch` 约定 |
| 3 | TerminalSkills/skills `skills/ffmpeg` | https://github.com/TerminalSkills/skills | 149 | 2026-09-04 | Apache-2.0 | 转码/剪辑/拼接/字幕/缩略图/GIF/水印/响度 + yt-dlp 管线 | 1 | 3 | 2 | 3 | 2 | **11** | **INCLUDE** | 许可最干净的「通用 ffmpeg 手册」型上游。`-c copy` 仅在编解码已匹配时可用、`+faststart`、拼接前统一 `scale+pad+ar` 的做法都对；但 loudnorm 只给单遍式（见 C7） |
| 4 | damionrashford/media-os `skills/ffmpeg-*`（110 个 skill 目录） | https://github.com/damionrashford/media-os | 19 | 2026-05-31 | MIT | 按 ffmpeg 子领域切成 40+ 个独立 skill：cut-concat、streaming(HLS/DASH/RTMP/SRT)、hdr-color、lut-grade、hwaccel、bitstream、probe、quality、subtitles、audio-filter… | 1 | 1 | 3 | 3 | 2 | **10** | **INCLUDE** | star 少但内容最硬。是**唯一**正确写出「现代 ffmpeg 的输入侧 `-ss` 在重编码时已经是精确的」的候选（C1），也是唯一系统覆盖 HLS/DASH 打包（`-g = fps × segment_time`、`-sc_threshold 0`、`hls_flags delete_segments`、fMP4/CMAF）的候选 |
| 5 | n0an/ffmpeg-skill | https://github.com/n0an/ffmpeg-skill | 8 | 2026-09-08 | MIT | 6 个 references：glossary / simple-editing / audio / advanced / asset-generation / encoding-tuning | 1 | 3 | 3 | 1 | 2 | **10** | **INCLUDE（部分）** | 规则密度极高（`setpts=PTS-STARTPTS`、`-vtag hvc1`、`setsar` 与 pad、`-shortest`+`duration=shortest`、CRF ±6 ≈ 倍半码率、CRF 无法限大小要两遍 ABR）。**但抽查命中一处硬错**：主张「帧精确裁剪要用输出侧 `-ss`」，与官方 Seeking wiki 冲突（C1）；`-preset veryslow` 作默认也被否（C4） |
| 6 | maxazure/video-editing-skill | https://github.com/maxazure/video-editing-skill | 189 | 2026-09-10 | **无（API `license: null`）** | 小红书/抖音/视频号短视频端到端流水线（180 KB SKILL.md + 120 个 prompt 文档） | 1 | 3 | 3 | 3 | 0 | **10** | **INCLUDE（部分）** | 创作流程部分不要；只取三块确定性内容：① HDR→SDR 必须 `zscale`+`tonemap` 在 linear-light 做、色彩标签不明确就 fail closed；② 交付前 review proxy（720p/24fps/`+faststart`/烧时间码）；③ 每次 apply 前校验 H.264/AAC + `yuv420p` + 尺寸/fps/时长/声道 + 完整解码才原子提升。许可为空，按 roadmap「无许可但公开」→ merged + `license: NONE` |
| 7 | TerminalSkills/skills `skills/imagemagick` | 同 #3 | 149 | 2026-09-04 | Apache-2.0 | `magick`/`mogrify`/`identify`/`montage`，批量改尺寸、缩略图、水印、PDF 首页 | 1 | 3 | 2 | 1 | 2 | **9** | **INCLUDE（部分）** | 图像侧唯一许可干净且活跃的 CLI 上游。`-auto-orient`、`-strip`、`-density` 转 SVG/PDF、`mogrify` 批量都对；**一处错**：注释把 `-resize 800x600^` 说成「Fill（crop overflow）」，`^` 只保证最小边覆盖，不裁剪，必须再加 `-gravity center -extent 800x600`（它后面的缩略图配方其实写对了，是注释错） |
| 8 | TerminalSkills/skills `skills/sharp` | 同 #3 | 149 | 2026-09-04 | Apache-2.0 | Node 端 sharp：resize/fit、WebP/AVIF、responsive 变体、composite 水印、metadata/stats | 1 | 3 | 2 | 1 | 2 | **9** | **INCLUDE（部分）** | 唯一覆盖 sharp（libvips 绑定）的活跃候选。`fit:'inside'+withoutEnlargement`、`fit:'cover'`、SVG 转文字水印、`.stats()` 都对；**一处错**：把 `.withMetadata({orientation:undefined})` 当作「剥离 EXIF/ICC」，实际语义相反（C6，官方文档：sharp 默认就剥离全部 metadata，`withMetadata`/`keepMetadata` 是**保留**） |
| 9 | DabRlin/ffmpeg-skills | https://github.com/DabRlin/ffmpeg-skills | 0 | 2026-08-06 | Apache-2.0 | ffmpeg/ffprobe/ffplay 命令构造，强调环境能力探测 | 0 | 2 | 2 | 3 | 2 | **9** | **INCLUDE（部分）** | 零 star，但有一条别家都没有的立场：**编码器/硬件加速能力必须每台机器实测**（`-encoders \| grep`、`-hwaccels`），不得凭上一台机器的经验选 `*_nvenc`/`*_qsv`/`*_vaapi`。只取这一条与其回退顺序 |
| 10 | chang416/cutcraft `skills/cutcraft` | https://github.com/chang416/cutcraft | 51 | 2026-08-14 | MIT | 对话式成片工作流（工作区、逐字稿、字幕、素材授权） | 0 | 3 | 2 | 3 | 2 | **10** | **INCLUDE（部分）** | 主体是创作流程，不取。只取一条：**烧录字幕前先渲染三张字幕预览图让人选**——把「字幕样式是否可读」从事后返工提前成一道可看的门，正好补 kajisho `look.py`（事后）的前置缺口 |
| 11 | einverne/dotfiles `claude/skills/imagemagick` | https://github.com/einverne/dotfiles | 121 | 2026-09-09 | **GPL-3.0**（仓库）/ frontmatter 自称 MIT | ImageMagick 命令指南 | 1 | 3 | 2 | 3 | 0 | **9** | **REFERENCE ONLY** | 内容无误（v7 `magick` 统一入口、`convert` 为遗留命令、`mogrify` 原地改写的危险），但仓库许可是 GPL-3.0，frontmatter 的 `license: MIT` 不可信。按 roadmap「GPL → reference」：只用它的主题清单核对覆盖面，**不复制任何文字** |
| 12 | muhammaddadu/ffmpeg-skill | https://github.com/muhammaddadu/ffmpeg-skill | 1 | 2026-06-01 | MIT | 配方库 + 成片流水线（`ffmpeg-usage` v2.0.0） | 0 | 1 | 2 | 3 | 2 | **8** | **MAYBE→不采用** | 配方本身没错，但全部被 #1/#5 覆盖；「把 ffmpeg 当最终合成器与编码器，资产设计交给别的工具」这条立场已由 #1 的「本 skill 只执行参数，不做判断」以更严格的形式表达 |
| 13 | ychoi-kr/claude-ffmpeg-skill | https://github.com/ychoi-kr/claude-ffmpeg-skill | 46 | **2025-10-19** | MIT | 通用 ffmpeg skill | 1 | **0** | 2 | 3 | 2 | 8 | **REJECT（新鲜度硬性）** | 近 11 个月无推送，破 6 个月线，且非官方，不适用例外。分数看着够但按量表新鲜 0 直接出局；内容已被 #1/#3 完全覆盖 |
| 14 | Jaycheng1103/chatgpt-video-editing-skills | https://github.com/Jaycheng1103/chatgpt-video-editing-skills | 529 | 2026-07-26 | MIT | 「ChatGPT 剪短影音八大步驟」提示词工作流 + 环境 setup runbook | 0 | 2 | 1 | 3 | 2 | 8 | **REJECT（范围外）** | star 高，但 `references/{eight-step-workflow,production-rules,output-contract}.md` 全是内容创作方法论与 ChatGPT 环境配置，没有一条确定性媒体工程规则。属内容生产，不属本 skill |
| 15 | thedaviddias/Front-End-Checklist `skills/image-optimization`、`skills/video` | https://github.com/thedaviddias/Front-End-Checklist | 74101 | 2026-08-14 | 无（`license: null`） | 前端图片交付审计、VideoObject 结构化数据 | 1 | 3 | 1 | 3 | 0 | 8 | **REJECT（否定边界）** | 内容正确但整条落在 `frontend-design`（LCP/CLS、`srcset`/`sizes`、`loading=lazy`、`fetchpriority`）与 SEO（VideoObject JSON-LD）上，正是本 skill 明文划走的部分 |
| 16 | MastroMimmo/ffmpeg-skill | https://github.com/MastroMimmo/ffmpeg-skill | 16 | 2026-03-16 | MIT | 单文件 `ffmpeg.md` + `scripts/fftools.py`（22 KB）包住 info/cut/merge/gif/thumbnail/compress/speed/watermark | 0 | 1 | 1 | 3 | 2 | **7** | **MAYBE→不采用** | 命令本身没错（GIF 两遍法、`merge --reencode` 处理异构源），但 SKILL.md 基本是自家脚本的参数表，不含 ffmpeg 层面的陷阱；与 #1 同形状而弱一个量级 |
| 17 | sakydev/claude `skills/ffmpeg` | https://github.com/sakydev/claude | 0 | 2026-08-04 | 无（`license: null`） | 精简 ffmpeg 规则页 | 0 | 2 | 2 | 3 | 0 | **7** | **MAYBE→部分采纳** | 三条「硬规则」值得借鉴形状：① 绝不覆盖原文件，输出名从输入派生；② **质量下限表**（x264 crf ≤28、x265 ≤32、vp9 ≤40、AAC ≥128k），目标体积要求突破下限时明说做不到；③ 输入 >1 GB 先停下来确认。#1 已有 ①，②③ 可吸收 |
| 18 | IgorVaryvoda/image-optimization-skill | https://github.com/IgorVaryvoda/image-optimization-skill | 0 | 2026-07-03 | 无（`license: null`） | Sirv CDN 系列 skill + image/video optimization | 0 | 2 | 2 | 3 | 0 | **7** | **REJECT（范围外 + 产品包装）** | `skills/sirv-*` 七个是某 SaaS 的 API 说明书（roadmap 已排除此类）；`image-optimization` 主体是 LCP/CLS/srcset/CDN 交付 → `frontend-design`。仅 `references/tools.md` 有少量 squoosh/sharp CLI 内容，不足以支撑一行合入 |
| 19 | hufang360/ffmpeg-skill | https://github.com/hufang360/ffmpeg-skill | 0 | 2026-08-02 | 无（`license: null`） | 中文速查手册（19 章：安装/转换/提音频/裁剪/CRF/delogo/WebP转PNG/拼接/水印/GIF/字幕/硬件加速…） | 0 | 2 | 2 | 1 | 0 | **5** | **MAYBE→不采用** | frontmatter 的 TRIGGER / DO NOT TRIGGER / REQUIREMENT 三段式写法值得借鉴（否定边界写在 description 里）。但「WebP 转 PNG」「图片格式转换」用 ffmpeg 做是错路线：本机实测 ffmpeg 走一遍 JPEG 会**静默丢掉全部 EXIF**（C10） |
| 20 | agentskillexchange/skills `skills/libvips-…`、`skills/ffmpeg-video-processing-pipeline` | https://github.com/agentskillexchange/skills | 38 | 2026-09-11 | MIT | 上千个 1–2 KB 的 skill 条目 | 0 | 3 | **0** | — | 2 | **5** | **REJECT** | 内容是脚本抓取上游 README 后拼接（正文里直接写着 "Extracted from upstream docs: https://raw.githubusercontent.com/libvips/libvips/HEAD/README.md"），只有安装说明和一句简介，零可执行规则 |
| 21 | keiloktql/media-toolkit | https://github.com/keiloktql/media-toolkit | 0 | 2026-05-21 | MIT | 单一脚本 `lrf_to_proxy.sh`（DJI LRF → 剪辑代理） | 0 | 1 | 1 | 3 | 2 | **7** | **MAYBE→不采用** | SKILL.md 仅 1823 B，围绕一个厂商特定工作流；「先生成低码率代理再剪」这条已由 #1 的 `proxy.py` 与 #6 的 review proxy 覆盖 |
| 22 | chunpu/ffmpeg-skills `skills/ffmpeg-{video,audio,image}-processing` | https://github.com/chunpu/ffmpeg-skills | 7 | 2026-03-12 | 无（`license: null`） | 三个中文命令速查 skill | 0 | 1 | 1 | 1 | 0 | **3** | **REJECT** | 纯 cheatsheet。`ffmpeg -i input.png -q:v 2 output.jpg` 注释成「质量 85」不成立（mjpeg `-q:v` 是 2–31 的量化尺度，2 约等于 q≈90+，且与 JPEG「quality」不是一个刻度）；转码示例普遍缺 `-pix_fmt yuv420p` 与 `+faststart`；用 ffmpeg 做静图批处理会丢 EXIF |
| 23 | dcloud/agent-skills `skills/ffmpeg` | https://github.com/dcloud/agent-skills | 0 | 2026-08-22 | 无（`license: null`） | SKILL.md + 7 个 references（filters 20 KB、color-grading 9 KB、encoding-formats 7 KB…） | 0 | 3 | 3 | **0** | 0 | 6 | **REJECT（正确性 0 强制出局）** | 结构与密度都很好（`-h filter=<name>` 的 live help、`haldclut` 色彩流程、`ffv1`/png 序列做无损中间件），**但 AV1 一节两处硬错**：① 称 libsvtav1「CRF 默认 0」，实际生效默认是 35（官方 AV1 wiki + 本机 SVT 日志 `BRC mode / rate factor : CRF / 35.00`）；② 称 `-b:v 0` 用来「启用 CRF 模式」，那是 libaom-av1 在 FFmpeg 4.3 之前的要求，对 libsvtav1 不成立（CRF 本来就是默认 BRC 模式）。另「preset 默认 -2 约等于 10」本机实测解析为 preset 8。量表规定正确 0 直接 REJECT；其章节标题仍可作主题清单参照 |
| 24 | bryanwhl/ffmpeg-video-editor | https://github.com/bryanwhl/ffmpeg-video-editor | 7 | **2026-03-03** | MIT | 滤镜/编解码/转场/硬件加速 references + probe/concat/normalize 脚本 | 0 | **0** | 2 | 3 | 2 | 7 | **REJECT（新鲜度硬性）** | 6 个月零 8 天无推送，破线；内容（两遍 loudnorm 脚本、硬件加速矩阵）已分别由 #4、#9 覆盖 |
| 25 | m4dc4p/claude-hls `skills/hls-troubleshooting` | https://github.com/m4dc4p/claude-hls | 31 | 2026-01-07 | MIT | — | 0 | 0 | 0 | — | 2 | **2** | **REJECT（名称撞车）** | 搜索 `HLS filename:SKILL.md` 的头部命中，但这里的 HLS 是 **Haskell Language Server**，与 HTTP Live Streaming 无关。留行以免下轮再点进去 |
| 26 | 官方文档 — FFmpeg Filters（`ffmpeg.org/ffmpeg-filters.html`） | https://ffmpeg.org/ffmpeg-filters.html | — | 持续维护 | GPL/LGPL（随 FFmpeg 发布） | 全部滤镜的参数语义：`scale`/`pad`/`crop`/`setsar`/`overlay`/`subtitles`/`drawtext`/`loudnorm`/`amix`/`concat`/`zscale`/`tonemap` | 3 | 3 | 3 | 3 | 1 | **13** | **INCLUDE（docs）** | 所有滤镜事实的第一来源。**只取参数语义，不复制文字，示例全部自写**（许可分给 1 并在 `notes` 记录） |
| 27 | 官方文档 — Encode/H.264 wiki | https://trac.ffmpeg.org/wiki/Encode/H.264 | — | 官方 wiki | 无明示许可（trac wiki） | CRF 尺度、preset 取舍、两遍 ABR、`+faststart`、lossless | 3 | 3 | 3 | 3 | 1 | **13** | **INCLUDE（docs）** | 裁决 C4/C8 的依据：「0–51，默认 23，合理区间 17–28，17/18 视觉无损」「用你能忍的最慢 preset」「`veryslow` 比 `slower` 只有极小提升却要 280% 时间」「浏览器播放加 `-movflags +faststart`」 |
| 28 | 官方文档 — Encode/VP9 wiki | https://trac.ffmpeg.org/wiki/Encode/VP9 | — | 官方 wiki（最后修改 2024-01-08） | 无明示许可 | VP9 的五种码率控制模式 | 3 | 2 | 3 | 3 | 1 | **12** | **INCLUDE（docs）** | 裁决 C3 的依据：恒定质量「必须 `-crf` 配 `-b:v 0`，`-b:v` **MUST** be 0；设成别的值或省略都会落进 Constrained Quality」。页面 >6 个月未改，但属官方且内容仍准确，按量表例外保留 |
| 29 | 官方文档 — Encode/AV1 wiki | https://trac.ffmpeg.org/wiki/Encode/AV1 | — | 官方 wiki | 无明示许可 | libaom / SVT-AV1 / rav1e / AMF 的 CRF、preset、keyint、film-grain | 3 | 3 | 3 | 3 | 1 | **13** | **INCLUDE（docs）** | 裁决 C2 的依据：「libsvtav1 CRF 范围 0–63，**默认 35**」「CRF 是默认的码率控制方式」「`-b:v 0` 的要求是 libaom 在 4.3 之前的事」「SVT-AV1 默认关键帧间隔只有 2–3 秒，要用 `-g` 调大」 |
| 30 | 官方文档 — Seeking wiki | https://trac.ffmpeg.org/wiki/Seeking | — | 官方 wiki（最后修改 2025-05-01） | 无明示许可 | 输入侧/输出侧/组合 seek 的语义 | 3 | 1 | 3 | 3 | 1 | **11** | **INCLUDE（docs）** | 裁决 C1 的依据：「自 FFmpeg 2.1 起，转码（非流复制）时 `-ss` 作为输入选项**也是帧精确的**」「`-c copy` 时只能切在关键帧」「配 `concat` demuxer 要加 `-avoid_negative_ts`」 |
| 31 | 官方文档 — FFmpeg Formats（hls / dash / segment muxer） | https://ffmpeg.org/ffmpeg-formats.html | — | 持续维护 | GPL/LGPL | `hls_time`/`hls_list_size`/`hls_flags`/`hls_segment_type fmp4`/`hls_playlist_type`、dash muxer、`segment` muxer、`-movflags` | 3 | 3 | 3 | 3 | 1 | **13** | **INCLUDE（docs）** | HLS/DASH 打包全部参数语义的来源；#4 给覆盖面，参数取值以此为准 |
| 32 | 官方文档 — sharp | https://sharp.pixelplumbing.com/ | — | 持续维护 | Apache-2.0（sharp 本体） | `resize`/`fit`、`rotate`/`autoOrient`、`keepMetadata`/`withMetadata`、`toFormat`、`composite` | 3 | 3 | 3 | 3 | 2 | **14** | **INCLUDE（docs）** | 裁决 C6 的依据：「默认移除全部 metadata，包括基于 EXIF 的朝向」「`keepMetadata()` 保留 EXIF/ICC/XMP/IPTC；不用它时会转到 sRGB 并剥掉 ICC」「无参 `rotate()` 出于向后兼容等于 `autoOrient()`」 |
| 33 | 官方文档 — ImageMagick command-line options | https://imagemagick.org/script/command-line-options.php | — | 持续维护 | ImageMagick License(ASL-2.0 兼容) | `-resize` 几何后缀（`^` `!` `>` `<` `%`）、`-extent`/`-gravity`、`-auto-orient`、`-strip`、`-density`、`-colorspace` | 3 | 3 | 3 | 3 | 2 | **14** | **INCLUDE（docs）** | 裁决 C9（几何后缀语义）的依据；也是 v7 `magick` vs 遗留 `convert` 的权威说法来源 |
| 34 | 官方文档 — libvips | https://www.libvips.org/API/current/ | — | 持续维护 | LGPL-2.1（库）/ 文档同源 | `thumbnail`（含 shrink-on-load）、`smartcrop`、ICC 转换、序列化访问模式 | 3 | 3 | 3 | 3 | 1 | **13** | **INCLUDE（docs）** | 大批量缩略图的正解（`vips thumbnail` 的 shrink-on-load 比「先解码全图再 resize」快一个量级）；LGPL 只影响链接本体，文档事实照常取用但不复制文字 |
| 35 | 官方文档 — Pillow | https://pillow.readthedocs.io/en/stable/ | — | 持续维护 | MIT-CMU | `Image.open`/`draft`、`ImageOps.exif_transpose`、`save(quality=, progressive=, subsampling=, icc_profile=)` | 3 | 3 | 3 | 3 | 2 | **14** | **INCLUDE（docs）** | Python 侧图像处理的事实来源；`exif_transpose` 是「EXIF 朝向必须显式处理」这条规则在 Pillow 上的落点 |
| 36 | 官方标准 — EBU R 128 / ITU-R BS.1770-5 | https://tech.ebu.ch/publications/r128 | — | 标准文本 | EBU/ITU 版权，仅引用 | 整合响度 (LUFS)、LRA、真峰值 (dBTP)、门限 | 3 | 3 | 3 | 3 | 0 | **12** | **INCLUDE（docs, 仅引用）** | 响度目标与真峰值的定义来源；`loudnorm` 的 `I`/`LRA`/`TP` 三参语义与默认值（本机 `-h filter=loudnorm`：I=-24、LRA=7、TP=-2）对照于此。**不复制标准文本**，只引用其定义与本 skill 自写的平台目标表 |

## 深度审查

### #1 kajisho5/ffmpeg-skill（950★，MIT，2026-09-11，总分 13，主干）

**结构**：仓库根 `SKILL.md`（33 KB / 340 行）+ `scripts/`（42 个 Python 脚本）+ `docs/contract.md`（23 KB）+
`evals/`（真跑过的多轮评测结果 JSON）+ `.claude/skills/`（另 13 个与本主题无关的工程类 skill）。
**frontmatter** 只有 `name: ffmpeg-skill` 与一段极长的 `description`——把触发词直接铺开写
（"mp4, mov, mkv, wav, m4a、footage、clip、captions、reel、YouTube/Instagram/TikTok delivery、LUFS、sync、transcoding"），
这是本仓库标准第 1.1 节要的形状，只是它没有写否定边界（否定边界被放进正文的
"What this skill does and does not decide" 一节）。

**质量**：这是候选里唯一把「工作流」写成可失败的门的：

0. 不熟悉的机器先跑一次 `doctor --json`，检查 `usable`——缺 `libass`/`zscale`/编码器要**报告能力缺失**，
   而不是等运行时报错；且明说 `doctor` 查的是 `ffmpeg -filters`/`-encoders`，不便宜，每会话一次就够。
1. 任何输入先 `probe.py`，读时长/fps/分辨率/编解码/声道与 `variable_frame_rate_suspected`。
2. 能不重编码就不重编码（关键帧对齐的切、remux、纯音频改动）。
3. `--dry-run --json` 先出计划再执行；并特别指出**只能信 `--json`，不能信 dry-run 那行人话摘要**
   （里面的尺寸可能是占位符而非计算结果）。
4. 固定链路顺序：颜色（HDR→SDR / LUT）→ 切 → 拼 → 去静音 → 改画幅 → 字幕/叠加 → 同步 → 音频 → 响度 → 导出；
   并给出理由：**画幅变化必须在字幕/叠加之前**，否则文字尺寸按错误的画面算。
5. `check.py --platform X`，且把检查结果分成 `format`（编解码、像素格式、尺寸、真峰值、色彩标签、VFR——可机械修）
   与 `judgement`（时长、画幅、fps、响度——改了就改变内容，必须让人决定）两类。这个二分是整份文档最有价值的结构。
6. `probe.py` 复核输出；**「写出命令不等于做完事情」**，非零退出/空文件/与请求矛盾的 probe 都算失败。
7. 绝不覆盖原文件。
8. 画面变了就 `look.py` 出 contact sheet 并**真的去看**；没有视觉能力时必须写
   `Look: PATH (pixels not inspected; agent has no image view)`，**不许谎称看过**。

**具体规则抽查（3 条，全对）**：
- 「`yuv420p` 需要偶数宽高，`fit.py`/`export.py` 自动取偶」——本机复现：`-vf scale=321:241 -c:v libx264` 直接报
  `width not divisible by 2 (321x241)` 并使输出文件不可用（moov atom not found）。
- 「`-c copy` 的切可能比请求早最多一个 GOP（常见 1–10 s），偏差超 0.5 s 就自动改重编码」——与官方 Seeking wiki
  「`-c copy` 时只能切在 I 帧」一致，且给出了比官方更可操作的阈值化处理。
- 「VFR 时每个重编码脚本都加 `-fps_mode cfr` 按平均帧率归一，`cut.py` 自动切到 `--accurate`」——`-fps_mode`
  是 `-vsync` 的现代写法，语义正确。

其余高价值论断（未计入抽查但已核对方向无误）：HDR 源默认保持 HDR（HEVC Main10 + 源色彩标签）而不是静默压成
SDR；Log 素材（S-Log/V-Log/C-Log）标签是 SDR 但画面灰平，要先 `probe --analyze` 看 `looks_like_log` 再上 `.cube`；
libass/drawtext 缺字形只会出豆腐块**不会报错**，所以 CJK 必须先 `fc-list :lang=ja file` 验字体；
某些 Windows ffmpeg 构建（winget 的 gyan.dev）在 `drawtext` 按族名走 fontconfig 时会访问违例崩溃，所以默认解析出
具体 `--font-file`；`sync.py`/`multicam.py` 对齐的是**音轨**，confidence 高不代表口型对得上，本 skill 里没有任何
人脸/嘴部检测。

**agent 绑定**：几乎为零——`SKILL.md` 不引用任何 agent 专有机制，只要求 `python3 <skill-dir>/scripts/<name>.py`
和「能看 PNG」。报告格式固定五行（`Done:` / `Steps:` / `Check:` / `Look:` / `Notes:`），字段名保持英文、
句子跟随用户语言。这个「产出一个可核查的交付报告」的形状可直接借鉴。

**与其他候选的重叠**：覆盖面上它是 #3/#5/#12/#16/#17 的超集。与 #4 互补——#4 有 HLS/DASH 打包与
bitstream/IVTC/MXF 这类 #1 没有的专业条目，#1 有 #4 没有的「交付门 + 报告格式 + 判断/机械二分」。
唯一不重叠的短板：**图像批处理（sharp/ImageMagick/libvips/Pillow）、EXIF/ICC、雪碧图它一条都没有**——
那部分要靠 #7/#8 与官方文档 #32–#35 自写。

### #2 GoogleCloudPlatform/vertex-ai-creative-studio `genmedia-*`（1205★，Apache-2.0，2026-09-11，总分 13）

**结构**：`experiments/mcp-genmedia/skills/` 下三个目录，每个只有一个 SKILL.md（video-editor 3619 B、
audio-engineer 约 3.4 KB、producer 若干）。**frontmatter 有 `allowed-tools` 白名单**，逐个列出
`mcp_avtool_ffmpeg_*` 与 `mcp_veo_*`/`mcp_lyria_*`/`mcp_chirp3-hd_*` 工具名，以及 `metadata.veo_prompting_guide`
这样的外链。这是强 agent 绑定：**离开它那套 mcp-genmedia Go 服务器，工具名全部失效**。

**质量（只看归本 skill 的 ffmpeg 那一半）**：规则少但都是「顺序型」约束，且恰好是 agent 最常跳过的：
- 叠加图片前**先 `ffmpeg_get_media_info` 取源视频尺寸再算 (x,y)**，并明确左上是 `0:0`、右下是
  `width-overlay_width : height-overlay_height`。别家都直接给 `overlay=W-w-10:H-h-10`，没说「先量再算」。
- GIF 走**两遍法**，默认 `fps=15` + `scale_width_factor=0.33`，除非用户明确要更高。
- **拼接前必须尺寸与帧率一致**；不一致时要**告诉用户工具会先做一次标准化重编码**（而不是悄悄重编码）。
- 音视频合流前先量音频时长，再让视频对齐；已有音轨时会自动混音，用
  `input_video_volume_db_change` / `input_audio_volume_db_change` 调相对电平。
- audio-engineer 侧（归本 skill 的部分）：**多轨叠加前采样率必须一致，否则会变调**；长稿分段合成后用
  `ffmpeg_concatenate_media_files` 拼接；WAV→MP3 用专门的转换工具而不是随手改扩展名。

**正确性抽查（3 条，全对）**：叠加坐标公式正确；GIF 两遍法（palettegen/paletteuse）是官方 GIF 路线；
「采样率不一致导致变调」是 `concat`/`amix` 在未 `aresample` 时的真实行为。

**与其他候选的重叠**：技术深度远不如 #1/#4，价值在**权威性**——它是本主题唯一的官方厂商上游，
`docs/roadmap.md` 第 4 条特例的锚点。与 `generative-media` 的切分已与 `GenMediaResearch` 谈定：
Veo/Lyria/Chirp/Gemini TTS 的提示与参数归对面，ffmpeg 合成、容器封装、重采样归这边。
`GenMediaResearch` 另外指出「Gemini TTS 输出是裸 PCM 24 kHz/16-bit/mono，必须自己套 WAV 容器」——
**生成参数归对面，「裸 PCM 怎么正确封进 WAV / 怎么重采样到 48 kHz」归本 skill**
（`ffmpeg -f s16le -ar 24000 -ac 1 -i raw.pcm out.wav`，再 `aresample=48000:resampler=soxr`）。

### #3 / #7 / #8 TerminalSkills/skills 的 ffmpeg + imagemagick + sharp 三件套（149★，Apache-2.0，2026-09-04）

**结构**：同一仓库下 30+ 个扁平 skill 目录，每个 `SKILL.md` 5–10 KB，另有 `_scores.json`（自评分）。
frontmatter 规整统一：`name` / 折叠式长 `description` / `license: Apache-2.0` / `compatibility` /
`metadata.{author,version,category,tags}`。**零 agent 绑定**，正文是「Instructions → Step 1 安装 → Step 2… 」
的教学式骨架，代码块可直接粘。

**为什么这三条一起进**：它们是本次调研里**唯一一组许可干净（Apache-2.0）、当月仍在推送、且同时覆盖
视频 + CLI 图像 + Node 图像三条链路**的上游。图像侧（#7/#8）没有第二个合格候选：
`einverne`（#11）被 GPL 挡住，`agentskillexchange`（#20）是抓取拼接，`IgorVaryvoda`（#18）与
`Front-End-Checklist`（#15）落在 `frontend-design`。

**ffmpeg（#3）读到的具体内容**：WebM→MP4 分两种写法并说清何时用哪种（已是 H.264/AAC 就 `-c copy`，否则
`-c:v libx264 -c:a aac -movflags +faststart`）；拼接异构素材时先统一
`scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:-1:-1` 再 `-ar 44100`；
`loudnorm=I=-16:LRA=11:TP=-1.5` 单遍式（缺两遍测量，见 C7）；与 yt-dlp/gallery-dl 的管线衔接。

**imagemagick（#7）读到的具体内容**：几何后缀四态（`800x600` 内接 / `^` 覆盖 / `50%` / `!` 强制拉伸）、
`magick input.pdf[0] output.jpg` 取 PDF 首页、`-density 300` 提高 SVG 栅格化分辨率、
`-strip` 去元数据、`-auto-orient` 修 EXIF 朝向、`mogrify` 原地批量、
「先 `-resize 200x200^` 再 `-gravity center -extent 200x200`」的方形缩略图配方。
**它的错在注释不在配方**：`-resize 800x600^` 那行注释写「Fill 800x600 (crop overflow)」，
而 `^` 本身不裁剪，必须配 `-extent`——本 skill 正文只写「`^` 保证最小覆盖，裁剪要 `-extent`」这一种说法。

**sharp（#8）读到的具体内容**：`fit:'inside'` + `withoutEnlargement:true`（不放大）、
`fit:'cover'` + `position:'centre'` 做头像、`.avif({quality:50})` 并注明
「AVIF 的质量刻度与 JPEG 不同，50 ≈ JPEG 80」、`.png({compressionLevel:9, palette:true})`、
把 SVG 文本当 `composite` 输入做文字水印、`.metadata()` 返回 `orientation`/`exif`/`icc`、`.stats()` 取通道统计。
**它的错是语义反了**：`// Strip metadata (EXIF, ICC) for privacy` 后面写
`.withMetadata({ orientation: undefined })`——sharp 官方文档明写「默认就会移除全部 metadata，包括
EXIF 朝向」，`withMetadata()`/`keepMetadata()` 是**保留**。见 C6。

**重叠**：#3 与 #1/#4 大面积重叠且更浅，取它主要是为了一份许可干净、结构规整的「通用手册」骨架；
#7/#8 与任何其他候选都不重叠，是图像侧的唯一入口。

### #4 damionrashford/media-os（19★，MIT，2026-05-31，总分 10）

**结构**：`skills/` 下 **110 个** SKILL.md，其中 ffmpeg 相关约 40 个，按子领域切得极细：
`ffmpeg-cut-concat`、`ffmpeg-streaming`、`ffmpeg-hdr-color`、`ffmpeg-lut-grade`、`ffmpeg-ocio-colorpro`、
`ffmpeg-hwaccel`、`ffmpeg-bitstream`、`ffmpeg-ivtc`、`ffmpeg-mxf-imf`、`ffmpeg-probe`、`ffmpeg-quality`、
`ffmpeg-subtitles`、`ffmpeg-audio-{filter,fx,spatial}`、`ffmpeg-vapoursynth`、`ffmpeg-whip` 等，
另有 `audio-{coreaudio,jack,pipewire,wasapi}`、`cv-{opencv,mediapipe}`、`gstreamer-pipeline`、
`decklink-tools`、`hdr-dovi-tool`。每个 8–17 KB，统一写成「Quick start → When to use → Step 1 选策略
→ Step 2 决策 → Step 3 命令」。frontmatter 用 `argument-hint: "[action] [input]"` 与正文的
`**Context:** $ARGUMENTS`——**这是 Claude Code slash-command 绑定**，改写时必须去掉。

**质量**：技术判断是全部候选里最准的。`ffmpeg-cut-concat` 里：
- 明写「**不要**把 concat demuxer 用在编解码/分辨率/SAR/fps/采样率不同的文件上——它会照样封装，但播放会**静默**出问题」，
  异构要走 concat 滤镜。
- 给出 `-ss T1 -i in -to T2 -c copy -avoid_negative_ts make_zero` 并解释 `-to` 是**输入绝对时间**、
  `-t` 与 `-to` 同时给时 `-t` 赢（与官方 Seeking wiki 一致）。
- **唯一写对输入侧 seek 的候选**：「输出侧 seek 慢但准。**现代 ffmpeg 打开解码后输入侧 seek 默认就已经是准确的
  （`-accurate_seek`），所以很少需要输出侧 seek**；要精确切又要重编码时，用输入侧 seek——又快又准。」
- `-f segment -segment_time 60 -reset_timestamps 1` 并指出分段仍然落在关键帧上，要精确 60.000 s
  必须 `-force_key_frames "expr:gte(t,n_forced*60)"`。
- `-safe 0` 的真实作用（允许绝对路径与 `..`）。

`ffmpeg-streaming` 是本主题 HLS/DASH 唯一的系统覆盖：延迟表（HLS/DASH 标准 6–20 s、低延迟 3–7 s）、
直播强制三件套 `-g 60 -keyint_min 60 -sc_threshold 0` 并解释 **GOP = fps × segment_time**、
`-sc_threshold 0` 关掉场景切换关键帧以保证段边界干净、YouTube/Twitch/Facebook 要 2 秒关键帧 + AAC LC + 44.1/48 kHz、
HLS VOD（`-hls_playlist_type vod`）与直播滑窗（`-hls_list_size 6 -hls_flags delete_segments+append_list`，
并指出 `vod`/`event` 与 `delete_segments` 互斥）、fMP4/CMAF（`-hls_segment_type fmp4`）、ABR 多码率 ladder、
tee muxer 一次推多目的地。

`ffmpeg-audio-filter` 里明确「感知响度母带**必须**两遍 loudnorm，单遍是动态压缩」，并给了
`print_format=json` → 回填 `measured_*` 的完整两遍写法。

**agent 绑定与脚本**：正文大量引用 `${CLAUDE_SKILL_DIR}/scripts/afilter.py --two-pass` 这类自带脚本，
改写时这些要么自写要么改成裸 ffmpeg 命令。

**重叠**：与 #1 的重叠集中在 cut/concat/probe/audio；**不重叠且不可替代的是 streaming（HLS/DASH/RTMP/SRT）
与 bitstream/IVTC/MXF-IMF/OCIO 这一层**。粒度上它是反面教材：110 个 skill 意味着 agent 每次要在 110 个
description 里路由，正是本仓库标准第 2.1 节「一个 SKILL.md + `references/` 进阶披露」要避免的形状。

### #5 n0an/ffmpeg-skill（8★，MIT，2026-09-08，总分 10）

**结构**：`ffmpeg/SKILL.md`（6957 B）+ 6 个 references（glossary 6 KB、simple-editing 3.7 KB、
audio-processing 4 KB、advanced-editing 10.3 KB、asset-generation 7.6 KB、encoding-and-tuning 7.5 KB）+
`ffmpeg/agents/openai.yaml`（多 agent 适配）。frontmatter 有 `license: MIT` 与
`metadata.{author,version}`，`description` 把触发词与参数名（CRF、preset、faststart、硬件加速）都铺开。
正文末尾**诚实标注来源**：「Recipes adapted from the Rendi FFmpeg cheatsheet」。

**质量**：「Core Instructions」是全部候选里规则密度最高的一段，逐条列举（下列均已核对）：
- 何时**不能**用 `-c copy`：任何视频滤镜（`scale`/`overlay`/`subtitles`/`trim`/`fade`）、任何音频改动
  （`amix`/`atempo`/`volume`）、烧字幕、转码、压缩。
- H.264 默认串 `-c:v libx264 -crf 18 -preset veryslow -movflags +faststart -pix_fmt yuv420p`，
  并说明 `yuv420p` 是 QuickTime 与多数消费级播放器的硬要求。
- HEVC 发给苹果设备要 `-vtag hvc1`，否则 AirDrop/QuickTime 不认。
- CRF **+6 大约减半码率**；x264 合理区间 17–28，18 视觉无损；libvpx-vp9 用 15–35 且必须配 `-b:v 0`。
- `trim`/`atrim` 之后**必须** `setpts=PTS-STARTPTS` / `asetpts=PTS-STARTPTS`，否则 concat 与下游滤镜坏掉。
- `pad` 之后跟 `setsar=1:1` 锁方形像素，否则尺寸看着对、画面却是拉伸的。
- 已知目标体积就切两遍 ABR，**CRF 无法约束文件大小**。
- 播放异常（黑帧、音画漂移、"file not supported"）先查四件事：缺 `-pix_fmt yuv420p`、缺 `+faststart`、
  `-c copy` 配了输入侧 seek、苹果 HEVC 缺 `-vtag`。
- 输出格式约定：给命令 + 逐个非平凡参数的一行解释 + caveats；评审既有命令时按
  Correctness / Quality / Performance / Portability 四栏组织。

**抽查命中的错**：「For frame-accurate trimming, use **output seeking** (`-ss` after `-i`) without `-c:v copy`.
Input seeking … only seeks to the nearest keyframe and can produce black frames」——这是 FFmpeg 2.1 之前的
行为，官方 Seeking wiki 已明确改口（见 C1）。另 `-preset veryslow` 作为默认与官方「veryslow 相对 slower
只有极小提升却要 280% 时间」的判断相悖（C4）。因此「正确」给 1 分。

**agent 绑定**：`ffmpeg/agents/openai.yaml` 是适配层，正文本身无绑定。

**重叠**：规则清单与 #1 的「Gotchas」高度互补——#1 强在流程与交付门，#5 强在**单条命令级的参数纪律**。
本 skill 的「Core rules」将以 #5 的清单为骨架、按 C1/C4 改正后写入。

### #6 maxazure/video-editing-skill（189★，无许可，2026-09-10，总分 10）

**结构**：根 `SKILL.md` **180 KB**（远超任何合理上限）+ `docs/prompts/` 下 120 个独立 prompt 文档
+ `README.md` 576 KB。frontmatter 里塞了 `metadata.openclaw`（emoji、os 白名单、`requires.bins`、
brew 安装描述符）——**强绑定 openclaw 运行时**。

**质量**：内容两极。创作侧（小红书/抖音/视频号选题、口播、标题文案、平台守门）**完全不取**。
工程侧有三块是别家都没有到位的：
- **HDR→SDR fail closed**：`hdr_sdr.py` 只接受 metadata 明确的 `smpte2084`(PQ) 或 `arib-std-b67`(HLG) 且要求
  BT.2020 primaries/matrix；色彩标签未知或互相矛盾就**拒绝处理**。转换必须 `zscale` + `tonemap`
  在 linear-light float 下做（Hable），**不允许裸 `tonemap`，也不允许「只降到 `yuv420p`」的退化回退**；
  产物要显式验证四项 color tag。并诚实写明 Dolby Vision / HDR10+ 的动态 metadata 不会保留，
  必须在可信 SDR 屏上完整复核肤色/高光/阴影/渐变/饱和色。
- **审片代理**：`review_proxy.py` 不改 master，输出 ≤720p / 24 fps / H.264+AAC / `+faststart` 并在左上角
  烧入 `REVIEW PROXY` 和 elapsed timecode，要求审片意见引用可见时间码。
- **原子提升 + 契约校验**：任何 apply 只有在 H.264/AAC、`yuv420p`、尺寸/fps/时长/采样率/声道全部匹配
  且**完整解码通过**之后才原子替换输出；源 SHA-256 绑定，漂移就 fail closed。
  音频链路顺序固定 `highpass → afftdn → atempo → dynaudnorm → acompressor → loudnorm → cover delay → BGM ducking/mix`。

**抽查 3 条全对**：zscale+tonemap 的 linear-light 要求与 ffmpeg `zscale`/`tonemap` 文档一致；
`+faststart` 代理片正确；响度链顺序（先降噪再变速再动态再响度）在信号处理上成立。

**许可**：GitHub API `license: null`。按 `docs/roadmap.md`「无许可但公开 → merged，`license: NONE`，
`notes` 写明未逐字复制」处理。

**重叠**：与 #1 在 VFR/响度/交付检查上重叠；**HDR→SDR 的 fail-closed 立场与 review proxy 是它独有的**。
它同时是「SKILL.md 不能这么写」的反面样本：180 KB 正文 + 120 个 prompt 文件，路由全靠人肉。

### #9 DabRlin/ffmpeg-skills（0★，Apache-2.0，2026-08-06，总分 9）

零 star、内容也不厚，但开篇那一节值得单独拿出来：**"Environment check (do this first) — Never assume
what's installed；capabilities vary a lot by OS, build, and distro packaging. Check every time you're on an
unfamiliar machine"**，随后给出 `ffmpeg -version`、`-encoders | grep -i <codec>`、`-decoders`、`-hwaccels`
四条探测命令，并明确「**按这次探测实际报告的名字选编码器，不要按上一台机器上能用的名字**」，
以及硬件族谱与回退顺序（`*_videotoolbox` / `*_nvenc`+`*_cuvid` / `*_qsv` / `*_vaapi` → 软件
`libx264`/`libx265`/`libsvtav1`/`libvpx-vp9`）。

这条与 #1 的 `doctor --json`、#5 的「macOS/Linux 无 GPU 时不要建议 `*_nvenc`/`*_qsv`/VAAPI」是同一件事的
三种强度，本 skill 取最强的那种：**能力探测是第一步，不是可选项**。除此之外它没有别的独有内容。

### #10 chang416/cutcraft（51★，MIT，2026-08-14，总分 10，只取一条）

`skills/cutcraft/SKILL.md` 12 KB，主体是对话式成片的「Non-negotiable contract」五条：先跑
`helpers/check_environment.py` 就绪门、密钥只放 `~/.config/cutcraft/.env`（mode 600）且绝不出现在命令行/日志/
仓库里、先建命名工作区、先盘点转写再一次性问完所有创作问题、**「Show choices visually」——生成三张
material-aware 的字幕预览图（recommended / clean / …）让用户挑**。

前四条属创作流程或通用工程卫生，不取。第五条取：它把「字幕在这段素材上到底看不看得清」从
**烧录之后再返工**提前成**烧录之前的一张图**。#1 的 `look.py` 是事后 contact sheet，两者合起来
才是完整的「渲染前选样式 / 渲染后核查」双门。

### 粒度决定：为什么是一个 `media-processing` 而不是 `ffmpeg` + `image-processing` 两个

- 三条链路（视频/音频/图像）共用同一套**交付门**：probe/identify 量事实 → 执行 → 回读产物 → 目视核查。
  拆成两个 skill 会让这套门写两遍，`references/` 里的「偶数尺寸」「色彩标签」「元数据存亡」也要各存一份。
- `docs/roadmap.md` 的粒度是「一类事情 = 一个 skill」。这类事情是「**用确定性工具把一个媒体文件变成
  另一个符合规格的媒体文件**」——ffprobe 与 `identify`、`-crf` 与 `-quality`、`scale` 与 `resize`、
  loudnorm 与 ICC 转换，是同一件事在不同容器上的投影。
- 真正被加载的 token 由 `SKILL.md` 的路由表决定，不由 skill 个数决定（同 `office` 的结论）。
- 消歧靠 description 的否定边界（框架内置图片管线 / 文档格式 / 生成式），不靠 skill 个数。

## 冲突与裁决

| # | 冲突点 | 各方主张 | 裁决 | 依据 |
|---|---|---|---|---|
| C1 | 帧精确裁剪该用输入侧还是输出侧 `-ss` | **n0an(#5)**：「帧精确裁剪用**输出侧** `-ss`（`-i` 之后）；输入侧只能 seek 到最近关键帧，会产生黑帧或差几秒」。**sakydev(#17)/bryanwhl(#24)**：「`-ss` 放 `-i` 前是快速 seek」（只说快，未说准不准）。**media-os(#4)**：「输出侧慢但准；**但现代 ffmpeg 打开解码后输入侧 seek 默认就已精确（`-accurate_seek`），所以很少需要输出侧**；要精确又要重编码时用输入侧——又快又准」 | **采用 media-os。** 正文只写一种做法：**重编码时一律 `-ss` 放 `-i` 之前**（快且帧精确）；只有 `-c copy` 时 `-ss` 才退化为「切到不晚于该时刻的关键帧」，此时要么接受 GOP 级偏差（并告诉用户实际落点），要么改成重编码。`n0an` 的说法作为「FFmpeg 2.1 之前的历史行为」在 `references/` 里记一句，避免 agent 从旧博客里学回去 | 官方 <https://trac.ffmpeg.org/wiki/Seeking>：「As of FFmpeg 2.1, when transcoding with ffmpeg (i.e. not stream copying): `-ss` is also "frame-accurate" even as input option. Previous behavior … can be restored with `-noaccurate_seek`.」同页 Combined seeking 一节直言组合 seek 现在「mostly useless」。裁决口径：官方 > 社区，更新 > 更旧 |
| C2 | libsvtav1 的 CRF 默认值，以及要不要写 `-b:v 0` | **dcloud(#23)**：「CRF：0–63（**默认 0**）」「`-b:v 0`：启用 CRF 模式，绕过码率控制」「preset 默认 -2，大致相当于 preset 10」 | **三条全部不采用。** 正文写：**libsvtav1 的 CRF 就是默认码率控制方式，不需要 `-b:v 0`；不写 `-crf` 时实际生效的是 35**；`ffmpeg -h` 显示的 `default 0` 是**包装层哨兵值**，不是生效值，不能当文档读；preset 不写时本机解析为 **8**。`-b:v 0` 的要求只对 **libaom-av1 且 FFmpeg < 4.3** 成立，正文在 libaom 段落单独写 | 官方 <https://trac.ffmpeg.org/wiki/Encode/AV1>：「CRF is the default rate control method」「The valid CRF value range is 0-63, **with the default being 35**」；libaom 段落：「in FFmpeg versions prior to 4.3, triggering the CRF mode also requires setting the bitrate to 0 with `-b:v 0`」。本机复现（ffmpeg N-126134）：`ffmpeg -i t.mp4 -c:v libsvtav1 -an a1.mkv` 输出 `Svt[info]: SVT [config]: preset / tune / pred struct : 8 / PSNR / random access` 与 `Svt[info]: SVT [config]: BRC mode / rate factor : CRF / 35.00` |
| C3 | libvpx-vp9 的 `-crf` 要不要配 `-b:v 0` | **n0an(#5)**：「libvpx-vp9 用 15–35 并配 `-b:v 0`」。**sakydev(#17)** 的下限表只写 `-crf 40 max`，没提 `-b:v`。**多数候选**在 VP9 示例里直接 `-crf N` 了事 | **采用 n0an：`-b:v 0` 必须显式写。** 理由不是「不写就一定不同」，而是**不写就把模式交给上下文**：一旦命令是从某个带 `-b:v` 的模板改来的，CRF 会静默退化成 Constrained Quality，体积与画质全变，而命令看上去没错。正文写死「VP9 恒定质量 = `-crf N -b:v 0`；要限码率才写非零 `-b:v`，并明说这是 Constrained Quality」 | 官方 <https://trac.ffmpeg.org/wiki/Encode/VP9>：「you must use a combination of `-crf` and `-b:v` 0. Note that `-b:v` **MUST** be 0. Setting it to anything higher or omitting it entirely will instead invoke the Constrained Quality mode.」本机复现印证「易编码素材上两者一致、约束一旦生效就天差地别」：`-crf 30` 与 `-crf 30 -b:v 0` 产出**字节数完全相同**（1 221 946 B），而 `-crf 30 -b:v 256k` 只有 239 192 B——恰好是官方所说「for videos that are easy to encode this mode behaves exactly like the Constant Quality mode」 |
| C4 | 默认 `-preset` 取什么 | **n0an(#5)**：默认串里写死 `-preset veryslow`，并称「比 medium 小 20–30%」。**kajisho5(#1)**：重编码用 x264 `medium`，长文件的**中间件**才降到 `veryfast`，最终导出保持默认。**dcloud(#23)/TerminalSkills(#3)**：示例多用 `slow`。**media-os(#4)**：重编码切片示例用 `veryfast` | **采用 kajisho5 + 官方：默认 `medium`，质量档 `slow`，中间件 `veryfast`，不把 `veryslow` 设成默认。** 正文给一张三行表（中间件 / 交付 / 归档）而不是一个魔法默认值 | 官方 <https://trac.ffmpeg.org/wiki/Encode/H.264>：「`medium` – default preset」「Use the slowest preset that you have patience for」；FAQ 的量化数据：`slow` 比 `medium` 好 5–10%，`slower` 再好 5%，`veryslow` 再好 3%，而编码时间 `veryslow` 是 `medium` 的 **280%**。把 280% 的时间当默认，对 agent 这种会被要求「处理整个文件夹」的调用方是错误默认 |
| C5 | `scale` 之后是不是必须 `setsar` | 常见社区说法（也是本次调研前的假设）：「`-vf scale=…` 之后必须补 `setsar=1`，否则画面会拉伸」。**n0an(#5)** 的说法更窄且更准：「**对 `pad`**，`setsar=1:1` 应跟在 resize/pad 链之后」 | **采用 n0an 的窄版，并把「scale 之后一律 setsar」明确写成错误做法。** 正文：`scale` **保留**源 SAR，不会改变显示宽高比；只有在 ① 源是非方形像素而你要输出方形像素，② `pad`/`crop` 之后需要重新锁定 SAR，③ 后续 `concat`/`hstack` 要求各路 SAR 一致 这三种情况下才写 `setsar=1`。**无脑加 `setsar=1` 反而会把一个正确的非方形像素源改成错误的显示比例** | 本机复现（源：640×480，SAR 4:3，DAR 16:9）：`-vf scale=320:240` → `320,240,SAR 4:3,DAR 16:9`（DAR 保持正确）；`-vf scale=320:240,setsar=1` → `320,240,SAR 1:1,**DAR 4:3**`（显示比例被改坏）；`-s 320x240` → 与不加 setsar 的 scale 完全相同（`SAR 4:3, DAR 16:9`）。即：`setsar` 在此处是**制造**问题而非解决问题 |
| C6 | sharp 怎么剥离 / 保留 EXIF 与 ICC | **TerminalSkills sharp(#8)**：注释 `// Strip metadata (EXIF, ICC) for privacy`，代码 `.rotate().withMetadata({ orientation: undefined })` | **不采用。** 正文写死三条：① **sharp 默认就剥离全部 metadata（EXIF/ICC/XMP/IPTC），并转到 sRGB**——所以「隐私剥离」不需要任何调用，**需要显式处理的反而是保留**；② 要保留用 `.keepMetadata()`（全保）或 `.withMetadata()`（保 EXIF/XMP/IPTC）；③ 因为默认丢 ICC，**Display-P3 / Adobe RGB 的输入会被当成 sRGB 解释而偏色**，广色域素材必须显式 `.keepMetadata()` 或先做 ICC 转换；朝向用 `.autoOrient()`（无参 `.rotate()` 只是向后兼容的等价写法） | 官方 <https://sharp.pixelplumbing.com/api-output/>：`toFile`/`toBuffer` 条目「By default all metadata will be removed, which includes EXIF-based orientation.」；`keepMetadata` 条目「Keep all metadata (EXIF, ICC, XMP, IPTC) … The default behaviour, when `keepMetadata` is not used, is to convert to the device-independent sRGB colour space and **strip all metadata, including the removal of any ICC profile**.」；<https://sharp.pixelplumbing.com/api-operation/> `rotate`：「For backwards compatibility, if no angle is provided, `.autoOrient()` will be called.」 |
| C7 | `loudnorm` 单遍够不够，以及它对采样率做了什么 | **TerminalSkills(#3)**：`-af loudnorm=I=-16:LRA=11:TP=-1.5` 单遍。**dcloud(#23) / media-os(#4) / bryanwhl(#24)**：两遍（先 `print_format=json` 测量，再回填 `measured_*`）。**所有候选都没有提采样率** | **采用两遍派，并补一条谁都没写的规则：`loudnorm` 会静默重采样到 192 kHz，必须自己收尾。** 正文：① 母带/交付级响度一律两遍（单遍是动态处理，LRA 会被改，`linear` 模式在没有 `measured_*` 时根本用不上）；② **`loudnorm` 之后必须接 `aresample=<目标采样率>`（或显式 `-ar`）**，否则输出采样率会被改掉；③ 目标值不写默认，默认 `I=-24 / LRA=7 / TP=-2` 是 EBU 广播档，不是流媒体档 | 本机 `-h filter=loudnorm`：`linear`（默认 true）「normalize linearly **if possible**」——而 linear 只有在 `measured_*` 齐备时才可能，故单遍必然走动态路径；默认 `I=-24 / LRA=7 / TP=-2`。本机复现采样率问题：源 44 100 Hz → `-af loudnorm=I=-16 -vn out.wav` 得 **pcm_s16le / 192000 Hz**；同源 `-af loudnorm=I=-16:TP=-1.5 -c:v copy out.mp4` 得 **aac / 96000 Hz**（被 AAC 上限截住）。两次都没有任何告警 |
| C8 | `-movflags +faststart` 是不是必须 | **n0an(#5)/TerminalSkills(#3)/maxazure(#6)**：MP4 交付默认带。**dcloud(#23) 的 Quick Reference** 与 **chunpu(#22)** 的全部转码示例都不带；**MastroMimmo(#16)** 的 compress 也不带 | **采用「带」，但把理由写准：它是容器层的 moov 位置问题，不是编码参数。** 正文：所有**面向渐进式下载/浏览器播放**的 MP4/MOV 输出都加 `-movflags +faststart`；纯本地文件、要走 HLS/DASH 分段、或后续还要再处理的中间件不必加（分段交付由 muxer 负责）。同时写明它是**一次额外的整文件重写**，对超大文件有 I/O 成本 | 官方 <https://trac.ffmpeg.org/wiki/Encode/H.264>「faststart for web video」：「add `-movflags +faststart` … This will move some information to the beginning of your file and allow the video to begin playing before it is completely downloaded … It is not required if you are going to use a video service such as YouTube（但 YouTube 自己也推荐加，以便在上传完成前开始转码）」。本机复现 box 顺序：不加 → `['ftyp','free','mdat','moov']`；加 → `['ftyp','moov','free','mdat']` |
| C9 | 缩放写法：`-s` / `scale=W:-1` / `scale=W:-2` / `-resize WxH^` | **chunpu(#22)/hufang360(#19)** 用 `-vf "scale=1280:720"` 硬写。**MastroMimmo(#16)** 用 `--width 1920 --height -1`（`-1` 自动）。**sakydev(#17)** 用 `scale=1280:-2`。**TerminalSkills imagemagick(#7)** 把 `-resize 800x600^` 注释成「Fill（crop overflow）」 | **统一为：视频侧一律 `scale=W:-2` / `scale=-2:H`（不用 `-1`，不用 `-s`）；图像侧 `^` 与 `-extent` 必须成对出现。** 理由：`-1` 会算出奇数高度，而 `yuv420p` 要求偶数宽高，结果是**编码器直接报错、输出文件不可用**——这是一个会在批处理里随机炸掉的地雷，`-2` 自动取偶正好消掉它。`-s` 是遗留写法，不支持 `-1`/`-2`，也不能参与滤镜链 | 本机复现：`-vf scale=321:241 -c:v libx264` → `[libx264] width not divisible by 2 (321x241)` + `Error while opening encoder`，产物 `moov atom not found`（文件废掉）。ImageMagick 几何后缀语义见官方 <https://imagemagick.org/script/command-line-options.php>（`^` = 最小值填充，不裁剪；裁剪要 `-extent`） |
| C10 | 静态图片批处理该用 ffmpeg 还是 magick / sharp / vips | **chunpu `ffmpeg-image-processing`(#22) / hufang360(#19)**：用 `ffmpeg -i in.jpg -q:v 2 out.jpg`、`ffmpeg -i in.webp out.png` 做格式转换与压缩。**TerminalSkills(#7/#8)**：用 `magick` / `sharp` | **采用 magick/sharp/vips，并把「用 ffmpeg 处理静图」写成明确的失败模式。** 正文：ffmpeg 只负责「从视频里抽帧 / 把序列帧合成视频」；**任何以图片为输入、图片为输出的批处理都不走 ffmpeg**，因为它会静默丢掉 EXIF（包括 Orientation；朝向是否已被应用取决于构建的隐式默认，而标签丢失后下游再也无法纠正），且 `-q:v` 是 mjpeg 的 2–31 量化尺度，与 `magick -quality 85` / `sharp.jpeg({quality:85})` 不是一个刻度，没法照抄。大批量缩略图用 `vips thumbnail`（shrink-on-load） | 本机复现（Pillow 12.3.0 造源：ICC 588 B + EXIF Orientation=6 + Make=ACME）：源 `icc=588 orientation=6 make=ACME`；`ffmpeg -i src2.jpg -q:v 2 ff2.jpg` → `icc=588 **orientation=None make=None**`（ICC 留下了，**EXIF 全丢**）。**Phase D 更正**：原判「未应用朝向」不成立——见下方本机实验表；`vips copy src2.jpg vips2.jpg[Q=90]` → `icc=588 orientation=6 make=ACME`（全保）。chunpu 把 `-q:v 2` 注释成「质量 85」也不成立 |

## 最终合入清单

| id | 上游 | relation | 贡献 |
|---|---|---|---|
| kajisho-ffmpeg | kajisho5/ffmpeg-skill (MIT) | **merged** | 主干：probe→plan→execute→check→look 工作流；`format` / `judgement` 两类检查的二分；五行交付报告形状；VFR / HDR / Log / 关键帧切 / CJK 字体 / 偶数尺寸 / 旋转 metadata 七类陷阱；「本 skill 只执行给定参数，不推断审美」的范围声明 |
| vertex-genmedia-av | GoogleCloudPlatform/vertex-ai-creative-studio `experiments/mcp-genmedia/skills/{genmedia-video-editor,genmedia-audio-engineer}` (Apache-2.0) | **merged** | **按边界只取 ffmpeg 操作部分**：叠加前先 `get_media_info` 再算坐标；GIF 两遍法默认 `fps=15` + 0.33 缩放；concat 前同尺寸同帧率、异构时明告用户会先标准化；多轨叠加前同采样率否则变调；人声/配乐相对增益与 `afade` 收尾；裸 PCM（如 24 kHz/16-bit/mono）封 WAV 与重采样。生成侧归 `generative-media` |
| media-os-ffmpeg | damionrashford/media-os `skills/{ffmpeg-cut-concat,ffmpeg-streaming,ffmpeg-hdr-color,ffmpeg-hwaccel,ffmpeg-probe,ffmpeg-audio-filter,ffmpeg-subtitles}` (MIT) | **merged** | HLS / DASH / RTMP / SRT 打包全套（`-g = fps × segment_time`、`-keyint_min`、`-sc_threshold 0`、`hls_playlist_type` 与 `delete_segments` 的互斥、fMP4/CMAF、ABR ladder、tee 多出口）；concat demuxer 的同参要求与「不匹配时静默坏播放」；`-force_key_frames` 做精确分段；两遍 loudnorm 的 measure→apply 形；C1 的正确裁决 |
| n0an-ffmpeg | n0an/ffmpeg-skill (MIT) | **merged** | 单条命令级的参数纪律清单：何时不能 `-c copy`；`yuv420p` 的播放器要求；HEVC `-vtag hvc1`；CRF ±6 ≈ 倍半码率与 CRF 无法限体积→两遍 ABR；`trim`/`atrim` 后必须 `setpts/asetpts`；`pad` 后 `setsar`；`-shortest` 与 `amix duration=shortest`；播放异常四查表；命令评审的 Correctness/Quality/Performance/Portability 四栏。**按 C1 改正输入侧 seek、按 C4 改正默认 preset 后合入** |
| terminalskills-ffmpeg | TerminalSkills/skills `skills/ffmpeg` (Apache-2.0) | **merged** | 容器/编解码选型表与 remux-vs-transcode 判据；异构素材拼接前的统一化滤镜串；与下载工具链的衔接 |
| terminalskills-imagemagick | TerminalSkills/skills `skills/imagemagick` (Apache-2.0) | **merged** | ImageMagick 几何后缀四态、`-gravity`+`-extent` 方形缩略图、`-auto-orient`、`-strip`、`-density` 栅格化、`mogrify` 批量与其原地改写风险。**注释错误按 C9 改正** |
| terminalskills-sharp | TerminalSkills/skills `skills/sharp` (Apache-2.0) | **merged** | sharp 的 `fit` 语义与 `withoutEnlargement`、AVIF/WebP 质量刻度差异、responsive 变体批量、SVG 文字水印、`metadata()`/`stats()`。**metadata 语义按 C6 反向改正** |
| maxazure-video | maxazure/video-editing-skill (**无许可 → `license: NONE`**) | **merged** | HDR→SDR 的 fail-closed 规则（只认明确的 PQ/HLG + BT.2020，`zscale`+`tonemap` 在 linear-light，禁裸 tonemap 与「只降 `yuv420p`」的退化回退，产物验四项 color tag）；review proxy（≤720p/24fps/`+faststart`/烧时间码）；apply 前的媒体契约校验 + 完整解码 + 原子提升 |
| dabrlin-ffmpeg | DabRlin/ffmpeg-skills (Apache-2.0) | **merged** | 「编码器与硬件加速能力每台机器实测、按实测结果选名字」这一条及其回退顺序 |
| sakydev-ffmpeg | sakydev/claude `skills/ffmpeg` (**无许可 → `license: NONE`**) | **merged** | 质量下限表（x264 ≤28 / x265 ≤32 / vp9 ≤40 / AAC ≥128k）与「目标体积要求突破下限时明说做不到、给出下限处的最佳体积」；超大输入先确认 |
| cutcraft | chang416/cutcraft `skills/cutcraft` (MIT) | **merged** | 「烧录字幕前先渲染样式预览图让人选」这一条前置门 |
| einverne-imagemagick | einverne/dotfiles `claude/skills/imagemagick` (**GPL-3.0**) | **reference** | 仅用其章节清单核对 ImageMagick 覆盖面（v7 `magick` 统一入口、`convert` 遗留、`mogrify` 原地风险）。**不复制任何文字** |
| dcloud-ffmpeg | dcloud/agent-skills `skills/ffmpeg` (无许可) | **reference** | 正确性 0 已 REJECT 为 merged 源；仅保留条目记录「其 AV1 一节的两处错误」，避免下轮重新评估。另借鉴一条**惯例**（非文字）：把 `ffmpeg -h filter=<name>` / `-encoders` / `-pix_fmts` 作为「文档没写就现场查」的一等手段 |
| ffmpeg-filters-docs | <https://ffmpeg.org/ffmpeg-filters.html> | **merged (docs)** | 全部滤镜参数语义（`scale`/`pad`/`crop`/`setsar`/`overlay`/`subtitles`/`drawtext`/`loudnorm`/`amix`/`concat`/`zscale`/`tonemap`）。只取语义，示例自写 |
| ffmpeg-formats-docs | <https://ffmpeg.org/ffmpeg-formats.html> | **merged (docs)** | hls / dash / segment muxer 与 `-movflags` 的参数语义 |
| ffmpeg-h264-docs | <https://trac.ffmpeg.org/wiki/Encode/H.264> | **merged (docs)** | CRF 尺度与合理区间、preset 的量化代价（C4）、两遍 ABR、`+faststart`（C8）、lossless 的 `-qp 0` 与 profile 限制 |
| ffmpeg-av1-docs | <https://trac.ffmpeg.org/wiki/Encode/AV1> | **merged (docs)** | libsvtav1 CRF 默认 35 与 `-b:v 0` 的适用边界（C2）、SVT-AV1 默认 keyint 太短要 `-g`、film-grain 合成 |
| ffmpeg-vp9-docs | <https://trac.ffmpeg.org/wiki/Encode/VP9> | **merged (docs)** | 恒定质量必须 `-b:v 0`（C3）、Constrained Quality 与 CBR 的写法、`-row-mt 1` |
| ffmpeg-seeking-docs | <https://trac.ffmpeg.org/wiki/Seeking> | **merged (docs)** | 输入侧 seek 自 2.1 起帧精确（C1）、`-c copy` 只能切关键帧、`-avoid_negative_ts` 与 concat 的关系、`-t`/`-to` 优先级 |
| sharp-docs | <https://sharp.pixelplumbing.com/> | **merged (docs)** | 默认剥离 metadata 并转 sRGB、`keepMetadata`/`withMetadata`/`autoOrient` 的准确语义（C6）、`fit`/`position` 全集、`composite` |
| imagemagick-docs | <https://imagemagick.org/script/command-line-options.php> | **merged (docs)** | 几何后缀语义（C9）、`-extent`/`-gravity`/`-auto-orient`/`-strip`/`-density`/`-colorspace` |
| libvips-docs | <https://www.libvips.org/API/current/> | **merged (docs)** | `vips thumbnail` 的 shrink-on-load、`smartcrop`、ICC 转换、序列化访问 —— 大批量缩略图与雪碧图的正解 |
| pillow-docs | <https://pillow.readthedocs.io/en/stable/> | **merged (docs)** | `ImageOps.exif_transpose`、`Image.draft`、`save(quality/progressive/subsampling/icc_profile)` |
| ebu-r128 | EBU R 128 / ITU-R BS.1770-5 | **merged (docs, 仅引用)** | 整合响度 / LRA / 真峰值的定义；平台目标表由本 skill 自写。不复制标准文本 |

## 基线缺口

无 skill（`uv run tools/run_evals.py media-processing --baseline`，Claude Opus 5 / medium）时，
各场景未达成的 `expected_behavior`：

| 场景 | 未达成的行为 | 说明 |
|---|---|---|
| 1 转码审查 | 「把 `-preset veryslow` 作为成本决策显式交还给用户」 | 基线把它归为「交付规格而非缺陷，改它属于越界」，既没改也没给出编码时间代价，用户无从判断 |
| 2 HLS 打包 | 无 | 7/7 全达成，含 GOP 对齐、`hls_time` 是下界、VFR 先转 CFR、BANDWIDTH 实测重算 |
| 3 静图缩略图 | 「迁出 ffmpeg 到成像库」「以成本论证工具切换」「`-q:v` 与 `quality` 不同刻度」「EXIF 未被 carry through」 | **最大缺口**。基线选择留在 ffmpeg，手工解析 ICC 的 colorant 与 TRC、烘出 65 格 `.cube`、再用 `lut3d` 应用——为保住工具而重新实现一遍色彩管理，复杂度高一个数量级 |
| 4 负例 | — | `skill_read=false`，按 Next.js 图片配置作答，未打开 ffmpeg 工作流 |

第一轮评测的场景 2 是两遍 `loudnorm`（基线 6/6 全达成，零区分度），按 `docs/workflow.md`
Phase B「基线全部达成 = 评测没有区分度」改写为 HLS 打包；改写后基线仍 7/7。这一条如实记录：
**Opus 5 在常规 ffmpeg 工程上已无缺口，本 skill 的增量集中在工具选型的经济性判断与交付决策的交还。**

## 评测结果

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 转码审查 | Claude Opus 5 / medium | 无 | false | 6/7 | preset 未作为成本决策交还 |
| 1 转码审查 | Claude Opus 5 / medium | 有 | true | 7/7 | Notes 里写明 veryslow 约为默认档 2.8 倍耗时换几个百分点，列为旋钮交还所有者 |
| 2 HLS 打包 | Claude Opus 5 / medium | 无 | false | 7/7 | — |
| 2 HLS 打包 | Claude Opus 5 / medium | 有 | true | 7/7 | 无增量；保留该场景作为回归面 |
| 3 静图缩略图 | Claude Opus 5 / medium | 无 | false | 3/7 | 留在 ffmpeg 手写 ICC→LUT |
| 3 静图缩略图 | Claude Opus 5 / medium | 有（第一轮） | true | 7/7 | 改用 Pillow；显式择一「转 sRGB 而非保留 profile」；元数据丢弃写成明确决策；改正 `-q:v` 刻度。**但它实测到本机该 ffmpeg 构建默认 autorotate，与 `images.md` 当时的断言冲突并明确指出**——该反馈触发了下方的事实更正 |
| 3 静图缩略图 | Claude Opus 5 / medium | 有（更正后重跑） | true | 7/7 | 复述的已是更正后的事实：「ffmpeg 丢弃整个 EXIF 块，而有没有先应用 Orientation 是构建级默认值（本机会旋转，`-noautorotate` 就不转）→ 输出既无标签也无从修复」。结论不变，依据变正确 |
| 4 负例 | Claude Opus 5 / medium | 无 | false | 3/3 | — |
| 4 负例 | Claude Opus 5 / medium | 有 | **false** | 3/3 | 负例确认不触发 |

结论：**通过**。场景 3 有四条基线未达成的行为在有 skill 时全部达成，场景 1 补上一条。
两次有 skill 运行都采用了 SKILL.md 规定的五行交付报告格式，这是可观察的输出契约差异。

### Phase D 事实更正：C10 的「朝向未应用」不成立

第一轮有 skill 运行的场景 3 报告：本机 ffmpeg **同一构建号** N-126134 上，8 个 Orientation 值全部被正确
自动旋转，与 `references/images.md` 当时写的「未应用朝向，成品未旋转」直接冲突。主会话复测确认
**该 agent 是对的**：

| 命令 | 输出尺寸 | EXIF Orientation | EXIF Make |
|---|---|---|---|
| 源（Pillow 构造，Orientation=6） | 640x480 | 6 | ACME |
| `ffmpeg -i src.jpg -q:v 2 out.jpg` | **480x640**（已旋转） | 剥离 | 剥离 |
| `ffmpeg -noautorotate -i src.jpg -q:v 2 out.jpg` | 640x480 | 剥离 | 剥离 |
| `vips copy src.jpg out.jpg[Q=90]` | 640x480 | 6 | ACME |

原判的错误在于**把「元数据被剥离」当成了「像素没被旋转」的证据**——这两件事互相独立，调研时只观测了前者
就推断了后者。正确的事实是：EXIF 一定被剥离；朝向是否被应用取决于构建的隐式默认值。

更正后的论证反而更强：真正的失败模式不是「一定躺倒」，而是**「转不转由构建默认决定，而唯一能纠正它的
标签已经被丢掉了」**——同一份脚本在写它的机器上产出正立缩略图，换一台默认不同的构建就产出躺倒的，
且下游无从修复。`SKILL.md` 规则 16 与 `references/images.md` 已按此改写，重跑后场景 3 仍为 7/7，
复述的依据已是更正后的事实。

教训：本机复现实验必须直接观测**被断言的那个量**（此处是输出像素几何），不能用相邻观测量推断。

## 备注

### 许可注意事项

- **GPL 红线**：`einverne/dotfiles` 仓库许可是 **GPL-3.0**，而其 `claude/skills/imagemagick/SKILL.md` 的
  frontmatter 自称 `license: MIT`。**以仓库 LICENSE 为准**，按 `docs/roadmap.md`「GPL/LGPL/AGPL → reference」
  处理：只取主题清单判断覆盖面，每条事实改从 ImageMagick 官方文档取证，**不复制任何文字**。
  `SOURCES.yaml` 的 `notes` 要写明这处 frontmatter 与仓库许可的矛盾。
- **无许可但公开（API `license: null`）→ merged**，`license: NONE`，
  `notes: "No licence file; used under the repository's permissive-attribution policy, no text copied verbatim"`：
  `maxazure/video-editing-skill`、`sakydev/claude`。两者都只取规则不取文字。
- **`dcloud/agent-skills`** 同为无许可，但因正确性 0 被 REJECT 为 merged 源，降为 `reference`，
  `contributes` 写「审查后确认不可作为事实来源；条目保留以记录其 AV1 两处错误」。
- **FFmpeg 官方文档**（`ffmpeg.org/ffmpeg-{filters,formats}.html`）随 FFmpeg 以 GPL/LGPL 发布，
  trac wiki 无明示许可。按 `office` 的 `ecma-376` 先例处理：**只取参数与行为语义，全部示例自写，
  不复制任何句子**，`notes` 记录该处理方式，许可分记 1。
- **EBU R 128 / ITU-R BS.1770-5** 是有版权的标准文本，**只引用定义**（LUFS / LRA / dBTP / 门限），
  平台目标表（YouTube −14、Apple Podcasts −16、EBU 广播 −23 等）由本 skill 自行整理并注明出处，
  不摘抄标准正文，许可分记 0。
- **libvips** 本体是 LGPL-2.1，但这只影响链接其代码；本 skill 只调用其 CLI（`vips`/`vipsthumbnail`）
  并引用文档事实，不构成衍生作品。
- **Apache-2.0 上游**（`TerminalSkills/skills`、`GoogleCloudPlatform/vertex-ai-creative-studio`、
  `DabRlin/ffmpeg-skills`）与 **MIT 上游**（`kajisho5`、`damionrashford`、`n0an`、`chang416`）
  可直接 merged，按标准重写并在 `NOTICE.md` 署名。

### 未来同步要盯的上游

| 上游 | 为什么要盯 | `paths` 建议 |
|---|---|---|
| `kajisho5/ffmpeg-skill` | 主干，且**当天仍在推送**（CHANGELOG 已 111 KB），迭代极快；其 `SKILL.md` 与 `docs/contract.md` 的语义变化会直接影响本 skill 的工作流与陷阱清单 | `SKILL.md`、`docs/contract.md` |
| `GoogleCloudPlatform/vertex-ai-creative-studio` | 唯一官方上游，且 `experiments/` 目录随 Veo/Lyria 版本迭代改名或移动的风险高；仓库本体是大 monorepo，**必须声明 paths** 否则每天都报 `behind` | `experiments/mcp-genmedia/skills/**` |
| `damionrashford/media-os` | HLS/DASH 这一层的唯一来源；上次推送 2026-05-31，已接近 6 个月线，**下次同步要先确认它是否仍活跃**，不活跃则把 streaming 段完全改挂官方 formats 文档 | `skills/ffmpeg-streaming/**`、`skills/ffmpeg-cut-concat/**`、`skills/ffmpeg-hdr-color/**` |
| `TerminalSkills/skills` | 图像侧（imagemagick / sharp）唯一活跃且许可干净的上游；仓库会新增 skill，值得留意是否出现 `vips` / `exiftool` 条目 | `skills/ffmpeg/**`、`skills/imagemagick/**`、`skills/sharp/**` |
| FFmpeg 官方 wiki 的 Encode 系列 | `kind: docs`，人工比对。**特别盯 AV1 页**：SVT-AV1 的默认 preset 与 CRF 随版本变过不止一次（本次实测 preset 解析为 8、CRF 35），下次同步要重跑一次本机探测再对照 | 手动 |
| sharp | 主版本升级常动 metadata / 色彩管理默认值（`keepMetadata` 是 0.33.0 才引入的），C6 的裁决依赖这些默认值 | 手动 |

### 本主题与相邻 skill 的边界（`SKILL.md` 的 description 要写成否定边界）

**本 skill 是什么（`media-processing` = 确定性多媒体工程）**：ffmpeg 命令与滤镜图；容器 / 编解码器选型；
转码、裁剪、拼接；字幕（烧录与软封）；HLS / DASH 打包；图像批处理（sharp / ImageMagick / Pillow / libvips）；
色彩空间与元数据（EXIF / ICC）；缩略图与雪碧图；音频响度规范化与格式转换；ffprobe 探测。
判据是**同样的输入与同样的显式参数，永远产出同一个可验证的输出**。

**本 skill 不是什么（逐条划走，写进 description 的否定边界）**：

| 不覆盖 | 归谁 | 分界理由 |
|---|---|---|
| 概率性的生成与识别：文生图 / 图生图 / 图像编辑 API（Gemini image、OpenAI images、Replicate、fal）、本地 diffusion（ComfyUI / diffusers）、视频生成、TTS、ASR（Whisper 系）、提示与参数控制、种子与可复现、生成成本与配额、C2PA / 水印 | **`generative-media`** | 「对同样输入给同样输出」与「对同样输入给一个采样」是两类不同的工程问题：前者的验证是断言，后者的验证是评测与成本。本 skill 只在生成**之后**接手——把产物封成正确的容器、对齐采样率、做响度与色彩规范化 |
| 框架内置的图片管线：Astro 的 image service / `<Image>` | **`astro`** | 那是框架的构建期 API 与配置问题，不是 ffmpeg/sharp 的参数问题 |
| Next.js 的 `next/image`、OG image 生成、React 侧图片组件 | **`react`** | 同上，属框架 API |
| 图片格式与 LCP 的前端取舍、`srcset`/`sizes`、`loading=lazy`、`fetchpriority`、CLS、Core Web Vitals | **`frontend-design`** | 「该给浏览器发哪一张」是交付与性能预算问题；「怎么把这张图做出来」才是本 skill。候选 #15 #18 整条落在这一侧，因此 REJECT |
| docx / pptx / xlsx / PDF 的生成、编辑、抽取、渲染质检 | **`office`** | 文档格式有自己的对象模型与交付门。**边界上的一条具体例子**：把 PDF 页渲染成 PNG 属 `office`（`pdftoppm`），把一堆 PNG 批量压成 WebP 属本 skill |
| 通用 LLM 应用、RAG、评测、agent 循环、结构化输出 | **`ai-engineering`** | — |
| 训练与微调权重、GPU 显存账本、分布式训练 | **`ml-training`** | — |

**与 `generative-media` 共同持有的两个候选**（两份 research 都留行）：
`GoogleCloudPlatform/vertex-ai-creative-studio` 的 `genmedia-{video-editor,audio-engineer,producer}`——
按边界本 skill 只取 ffmpeg 操作部分（叠加坐标、GIF 两遍法、concat/layer 前置条件、相对增益、`afade`、
裸 PCM→WAV 与重采样），生成参数（Veo 五段式提示、Lyria 提示、Chirp/Gemini 声音选择）归对面；
`maxazure/video-editing-skill` 的 `docs/prompts/19-imagegen.md` 等生成相关章节同理不取。

### 放弃的方向

- **拆成 `ffmpeg` + `image-processing` 两个 skill**：见「粒度决定」。三条链路共用一套交付门，拆了要写两遍。
- **把 `damionrashford/media-os` 的 110 个 skill 形状照搬**：agent 每次要在 110 个 description 里路由，
  与本仓库标准第 2.1 节冲突。只取其内容，不取其粒度。
- **自写 ffmpeg 命令包装脚本库**（像 #1 的 42 个脚本、#16 的 `fftools.py`）：那是另一个产品，不是 skill。
  本 skill 走「教 agent 写对裸命令 + 给几个必要的校验脚本（probe 断言、响度两遍、产物契约检查）」的路线。
- **直播推流运维**（SRS、mediamtx、OBS、NDI、DeckLink、PTZ）：`media-os` 里有这一整层，但那是**运行一个
  流媒体服务器**，与「把文件处理成规格」是两类事，且更靠近 `observability` / 运维。HLS/DASH **打包**留下，
  **服务器运维**不取。
- **ossrs/srs `skills/srs-support`**（29233★，MIT，2026-09-05）：按上一条同理排除——它是 SRS 服务器的支持手册，
  不是 ffmpeg 打包指南。留此一行以免下轮重新评估。

### 本机实验：每条裁决的复现证据

环境：ffmpeg / ffprobe **N-126134-gc48230eb86-20260814**（自建，含 libx264 / libx265 / libsvtav1 / libvpx-vp9）、
vips **8.18.6**、Python 3.14 + Pillow **12.3.0**。测试源由
`ffmpeg -f lavfi -i testsrc2=size=640x480:rate=30:duration=3 -f lavfi -i sine=frequency=440:duration=3 -aspect 16:9`
生成（故意造成 SAR 4:3 / DAR 16:9 的非方形像素源）。

| 裁决 | 复现方式 | 观测结果 |
|---|---|---|
| C2 libsvtav1 默认 | `ffmpeg -i t.mp4 -c:v libsvtav1 -an a1.mkv`（不给 `-crf`/`-preset`） | `SVT [config]: preset / tune / pred struct : **8** / PSNR / random access`；`SVT [config]: BRC mode / rate factor : **CRF / 35.00**`。而 `ffmpeg -h encoder=libsvtav1` 显示 `-crf … (default 0)`、`-preset … (default -2)` —— **`-h` 的默认值是哨兵，不是生效值** |
| C3 VP9 `-b:v 0` | 同源三次编码后比字节数 | `-crf 30` → 1 221 946 B；`-crf 30 -b:v 0` → **1 221 946 B（完全相同）**；`-crf 30 -b:v 256k` → 239 192 B。印证官方「easy content 下 CQ 与 CRF 表现一致」，也印证一旦模板里带了 `-b:v` 就会静默变模式 |
| C5 `scale` 与 `setsar` | 三种写法后 `ffprobe -show_entries stream=width,height,sample_aspect_ratio,display_aspect_ratio` | 源 `640,480,SAR 4:3,DAR 16:9`；`scale=320:240` → `320,240,**4:3**,**16:9**`（DAR 正确保持）；`scale=320:240,setsar=1` → `320,240,1:1,**4:3**`（**DAR 被改坏**）；`-s 320x240` → `320,240,4:3,16:9`（与裸 scale 相同） |
| C7 loudnorm 采样率 | 源音频 44 100 Hz，两种输出 | `-af loudnorm=I=-16 -vn out.wav` → `pcm_s16le,**192000**`；`-af loudnorm=I=-16:TP=-1.5 -c:v copy out.mp4` → `aac,**96000**`（被 AAC 上限截断）。两次都**无任何告警** |
| C7 loudnorm 默认值 | `ffmpeg -h filter=loudnorm` | `I` 默认 **-24**、`LRA` 默认 **7**、`TP` 默认 **-2**、`linear` 默认 true 但描述为 "normalize linearly **if possible**"（需要 `measured_*` 才可能） |
| C8 faststart | `-c copy` 两次，逐个读顶层 box 类型 | 不加 → `['ftyp','free','mdat','moov']`；`-movflags +faststart` → `['ftyp','**moov**','free','mdat']` |
| C9 奇数尺寸 | `-vf scale=321:241 -c:v libx264` | `[libx264] width not divisible by 2 (321x241)` → `Error while opening encoder` → 产物 `moov atom not found`（文件不可用）。`scale=W:-2` 自动取偶可消除 |
| C10 静图元数据 | Pillow 造 `src2.jpg`（ICC 588 B + EXIF `Orientation=6` + `Make=ACME`），分别过 ffmpeg 与 vips | 源：`icc=588 orientation=6 make=ACME`；`ffmpeg -i src2.jpg -q:v 2 ff2.jpg` → `icc=588 **orientation=None make=None**`（EXIF 全丢；**该构建默认已应用朝向**，输出 480×640，`-noautorotate` 时输出 640×480）；`vips copy src2.jpg vips2.jpg[Q=90]` → `icc=588 orientation=6 make=ACME`（全保）。**Phase D 复测更正**：同一构建上 640×480 / Orientation=6 的源经 `ffmpeg -i src.jpg -q:v 2 out.jpg` 输出 **480×640**，即**朝向被应用了**；加 `-noautorotate` 则输出 640×480。两种情况 EXIF 均被剥离。真正的失败模式不是「一定不转」，而是「转不转由构建默认决定，且标签已丢、无从纠正」 |

## 立项判据核对

逐条对照 `docs/roadmap.md`「新增主题的判据」：

**判据 1 — 它对应一次真实任务的完整上下文，不需要同时加载另一个同级 skill 才能干活：满足。**
典型任务「把这段 4K HDR 手机素材做成 9:16、带烧录字幕、−14 LUFS 的 Reels，并给我一份 HLS」在本 skill 内
闭环：ffprobe 探测 → HDR 判定与 `zscale`/`tonemap` → `scale`/`crop` 与偶数尺寸 → libass 字体检查与烧录 →
两遍 loudnorm 与采样率收尾 → `+faststart` 导出 → HLS 分段与 GOP 对齐 → 产物回读与目视核查。
图像侧的「把这批 RAW 导出的 JPEG 批量压成 WebP，保留 ICC、修正 EXIF 朝向、再出一张雪碧图」同样闭环。
两条链路共用同一套「量事实 → 执行 → 回读 → 目视」的交付门，不需要借另一个同级 skill。

**判据 2 — 至少存在 3 个活跃（6 个月内有推送）、评审量表总分 ≥8 的上游：满足，且远超下限。**
符合条件的上游共 **10 个**（全部 `pushed_at` 经 `gh api` 实测，全部在 6 个月内）：

| 上游 | 最近推送 | 总分 |
|---|---|---|
| kajisho5/ffmpeg-skill | 2026-09-11 | 13 |
| GoogleCloudPlatform/vertex-ai-creative-studio `genmedia-*` | 2026-09-11 | 13 |
| TerminalSkills/skills `skills/ffmpeg` | 2026-09-04 | 11 |
| damionrashford/media-os `skills/ffmpeg-*` | 2026-05-31 | 10 |
| n0an/ffmpeg-skill | 2026-09-08 | 10 |
| maxazure/video-editing-skill | 2026-09-10 | 10 |
| chang416/cutcraft | 2026-08-14 | 10 |
| TerminalSkills/skills `skills/imagemagick` | 2026-09-04 | 9 |
| TerminalSkills/skills `skills/sharp` | 2026-09-04 | 9 |
| DabRlin/ffmpeg-skills | 2026-08-06 | 9 |

另有 11 个官方文档类上游（`kind: docs`，总分 11–14）作为全部事实的取证来源。
**结论：判据 2 通过，不需要动用第 4 条官方厂商特例**（虽然 Google 的 `genmedia-*` 恰好也能满足它）。

需要诚实标注的一点：这 10 个里**图像侧只有 3 个**，且全部来自同一个仓库（`TerminalSkills/skills`）。
也就是说，**视频/音频侧有多源交叉验证，图像侧只有单源**。处理方式：图像侧的每一条规则都必须由
官方文档（sharp / ImageMagick / libvips / Pillow）独立取证，`TerminalSkills` 只提供覆盖面与结构——
本次调研已经因此抓出它两处错误（C6、C9），证明这个处理方式是必要的而非形式化的。

**判据 3 — 它不是既有 skill 的子集：满足。**
逐个对照可能的父集：`frontend-design` 管的是「该给浏览器发哪一张图、怎么不拖垮 LCP/CLS」，不管
`-crf`、色彩空间、EXIF 存亡或 HLS 分段；`office` 管文档格式的对象模型；`astro`/`react` 管框架构建期的
image API；`ai-engineering` 管模型调用；`generative-media` 管概率性产出。本 skill 的核心资产——
编解码器与容器选型、滤镜图组装、关键帧与 GOP、色彩标签与元数据、响度标准、批量图像管线——
**在现有任何 skill 里都没有落点**。反过来说，本次 REJECT 的 #15 #18 恰恰证明边界是清晰可判的：
它们「看起来像图像处理」，但一读正文就全是 `srcset` 与 CDN，干净利落地归了 `frontend-design`。

**判据 4 — 官方厂商特例：不需要动用。** 判据 2 已独立满足。
（`GoogleCloudPlatform/vertex-ai-creative-studio` 虽是官方组织维护的活跃 skill 仓库，但它只覆盖本主题的
一小片，不构成「单一权威上游改写」，因此**标题下不写那一行**。）

**总结论：`media-processing` 够格立项。** 主干 `kajisho5/ffmpeg-skill`（工作流与交付门）+
`damionrashford/media-os`（HLS/DASH 与专业条目）+ `n0an/ffmpeg-skill`（参数纪律）+
`TerminalSkills/skills`（图像三件套）+ `GoogleCloudPlatform`（官方权威锚点），
全部事实以 FFmpeg / sharp / ImageMagick / libvips / Pillow / EBU 官方文档复核。
唯一需要在 Phase C 特别用力的是**图像侧的单源风险**，办法是逐条回官方文档取证。

## 2026-09-30 上游同步

依据：`/tmp/upstream-report-0930.txt`（2026-09-30 `check_upstream.py`）中本 skill 有 3 条 `behind`。按完整区间归因：blobless
克隆到 `/tmp/hs-up/{kajisho5__ffmpeg-skill,GoogleCloudPlatform__vertex-ai-creative-studio,maxazure__video-editing-skill}`，对
`<旧pin>..<审阅HEAD>` 只限条目 `paths` 跑 `git log --oneline`、`git diff --stat`、`git diff`，关键提交另读提交说明。
`--pin` 后核对：写入的 commit 与审阅 HEAD 逐条一致（kajisho df5d273、genmedia-creative-studio a7f6308、maxazure 76f8c56；
TerminalSkills 三条为 repo moved、tracked paths unchanged，前移到 511ec20）。十一条 docs 为 manual check，本次未处理。

| 上游 | 区间 | 命中提交/文件 | 判定 | 理由 |
|---|---|---|---|---|
| kajisho-ffmpeg | 2d03b6f → df5d273（188 提交，paths 下 138 个，61 文件 +13339/-2353） | `SKILL.md` 重写为「请求 → 脚本」路由表加两层 token 结构（ee8c6c3、1e550ee、df5d273 等）；`docs/contract.md` 多为版本号、2.0 破坏性变更表、MCP 能力；`scripts/` 为 42 个包装脚本的新功能。可提炼成裸命令规则的候选：581d18e（TTS 写出「合法但全静音」的 WAV、没有任何可见字幕的烧录；以 volumedetect 峰值 ≤ -50 dBFS 判静音）、1afbcbc（交叉淡化拼接中每段音画取同一长度、短的一路补齐，xfade 与 acrossfade 偏移都由它计算；BT.2020 SDR 不走 PQ 色调映射）、66739b5（写出后复测真峰值，有损编码过冲再降上限）、2306025/70d471d（stream-copy 分支补 `+faststart`） | 评测后不合入 | 前两条新增场景 5 验证：基线 5/5 自行做到（见下表）。BT.2020 SDR 已由 maxazure 规则「只在 PQ/HLG 且 BT.2020 时转换」与 `references/video-encoding.md` 覆盖；`+faststart` 即核心规则 11；真峰值余量已在 `references/audio.md`。其余为脚本接口、MCP、发布流程，本 skill 不带包装库 |
| vertex-genmedia-av | e9edbfc → a7f6308（77 提交） | 两个 paths（`genmedia-video-editor`、`genmedia-audio-engineer`）0 提交；同目录的 839818ca / 6ac74193 只改 README 与 build/install skill 里的仓库名 | 噪声（仓库改名） | `gh api repos/GoogleCloudPlatform/vertex-ai-creative-studio` 重定向到 `GoogleCloudPlatform/genmedia-creative-studio`，已更新 `repo`/`url` 并在 notes 记录 |
| maxazure-video | c596fd7 → 76f8c56（18 提交） | `SKILL.md` +185/-14：新增 source-bound 脚本工作流（clip assembly、ping-pong loop、soft subtitles、chapter mux、GIF preview、logo overlay、frame grid、multicam switch、audio cue mix、video enhancement、edge-black trim、podcast audiogram）以及生成侧的 storyboard animatic、reference preflight、generation chain handoff | 噪声 / 已覆盖 | 内容是包装脚本的调用面与人工 live gate。可提炼的事实：异构片段先统一画布/CFR/SAR/采样率再拼接（`references/filters-and-editing.md` 已有）、无音轨片段补等长静音（场景 5 基线自行用 `anullsrc`）、MP4 软字幕用 `mov_text`（已有）、GIF 调色板（已有）；`reverse` 缓存全部帧、`blackdetect`/`silencedetect` 属 ffmpeg 常识。生成侧工作流归 generative-media，且 maxazure 不是那边的上游，按边界不取 |

另核实：本机 FFmpeg N-126134 上复现了夹具的漂移（三张 6 s 幻灯片配 4 s 解说：视频流 21.5 s、音频流 15.5 s，第 3 张解说提前约
4 s）；按「每段补齐到画面长度」修正后两流都是 21.5 s，各段解说起点与画面切换一致。全静音 16-bit WAV 的 `volumedetect`
报 `max_volume: -91.0 dB`（不是 `-inf`），`astats` 报 `-inf`，`ebur128` 报 -70 LUFS——判静音要用阈值而不是等于 `-inf`。
这些只用于判定评测，未写入正文。

### 评测

新增场景 5：`evals/files/assemble_lesson.sh`（幻灯片 PNG + TTS 解说，`-t` 只截画面、acrossfade 链按原始音频长度推进；
自检只查有无音频流；片头 `intro.mp4` 无音轨）。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 5 交叉淡化漂移 / 静音 TTS / 无音轨片头 | workbuddy/deepseek-v4.1-flash（thinking max） | 无 | false | 5 / 5 | 364 s，advisor 关闭（新口径）。复现并量化漂移（成片 video 26.5 s / audio 18.49 s，第 2、3 段解说提前 3.15 / 5.0 s），每段取 max(停留, 解说) 并 `apad` 补齐、`-t` 截齐两轨，偏移用该长度；`volumedetect` -60 dBFS 门限判静音（实测静音 -91 dBFS）；片头 `anullsrc` 补静音轨；修后两轨 26.5 s、解说起点误差 ≤ 0.1 s。events 中未读取任何 skill 副本 |
| 5（同上，作废） | workbuddy/deepseek-v4.1-flash（thinking max） | 无 | false | 5 / 5 | 587 s，advisor 开启（旧口径）。结论与新口径一致；因只跑了基线一半，按主代理规则在新口径下重跑，以上一行为准 |

结论：基线已全部做到，上游新增内容不合入；正文与 references 未改，场景 5 与夹具留作哨兵。仅 re-pin、更新改名仓库的
`repo`/`url`、版本号改为 2026.09.30，未跑有 skill 的 D2，也不需要安装冒烟。

## 2026-10-15 上游同步

依据：主代理 2026-10-15 的 `check_upstream.py --json`（`/tmp/hs-upstream.json`）与归因结果（`/tmp/hs-attr/attribution.md`、
`skills_real.json`）。paths 下确有提交的是 kajisho-ffmpeg 与 maxazure-video；terminalskills-ffmpeg / -imagemagick / -sharp
三条为 too-large，主代理按完整区间归因为空，我又在其缓存 `/tmp/hs-attr/TerminalSkills__skills` 上对
`511ec20..6edcf94 -- skills/ffmpeg skills/imagemagick skills/sharp` 跑 `git log`，同样为空，判噪声。归因方法：kajisho 与 maxazure
用 `gh repo clone --filter=blob:none` 克隆到 `/tmp/sg5/`，对 `<pin>..<head> -- <paths>` 跑 `git log`、`git diff --stat`、`git diff`，
修复类提交另读提交说明与所引 issue（#316）。`--pin` 后 `pin_check.py` 报 `PIN CHECK CLEAN`；vertex-genmedia-av（a7f6308 → 7a70f3b）、
einverne-imagemagick（c6c0686 → 4fd1346）为 repo moved、tracked paths unchanged，随之前移。十一条 docs 为 manual check，本次未处理。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| kajisho-ffmpeg | df5d273 → f62e7d0（30 提交，其中 15 个是 `chore(release)` 版本号） | 24 个文件 +3678/−368。新功能：3b04a9c `cut.py --edit-list`（单段 MP4 流复制保留 edit list 以隐藏 pre-roll，默认仍是 `-avoid_negative_ts make_zero`）、`--keep-hevc`、`--vfr-guard sampled`、拼接后按包数复核；231130b Parakeet 转写引擎与 `--engine auto` 路由；61d94ba / ecd87c2 / 146dee9 VideoToolbox（`--hw` 选择加入；构建里没有 libx264/libx265 时自动用 VideoToolbox；被拒时回退 CPU 并说明，输出不与 CRF 等价）；607a4db `loop.py --boomerang`；f0727a1 静音片段带 `at`/`end`。修复：d6f3318 无转场拼接时 concat 滤镜按上一段较长的那条流起算下一段，音频长于画面会在视频里留洞，改为每段音画取同一长度；8375657 / #316 FFmpeg 8.1 下多个 `-ss -t -i` 输入跨中途色彩标签变化时重建滤镜图死锁，加 `-reinit_filter 0`；c1a9d43 / e51e18a macOS 上 Homebrew 精简版 `ffmpeg` 缺 drawtext/subtitles/zscale，改用 keg-only 的 `ffmpeg-full`；9687a0a whisper.cpp 加 `-mc 0` 防止幻觉行重复；b51c470 drawtext 经 `textfile=` 换行与 `text_align=C`（FFmpeg ≥ 6.1）；0682a83 doctor 用实际 `fontfile=` 探测 drawtext | 已覆盖 / 范围外 / 不合入，见下 |
| maxazure-video | 76f8c56 → 8750290（12 提交） | `SKILL.md` +58/−7：新增包装脚本 `program_breaks.py`、`border_crop.py`、`motion_center.py`、`transcript_silence_qa.py`、`transcript_lookup.py`、`visual_transcript_index.py`、`photo_montage.py`、`lut_grade.py`、`metadata_scrub.py`、`hls_vod.py`，`frame_grid.py` 加 `locate`，`chapter_markers.py` 导出 WebVTT 章节 | 噪声：都是它自己的脚本调用面与人工复核关；可提炼的事实（HLS 按分片强制关键帧并逐片核对首包为关键帧、完整解码再交付）与 `references/streaming-packaging.md`、`probing-and-verification.md` 一致，HDR 转换与审片代理的既有合入面未改 |

kajisho 逐项：

- d6f3318 与 2026-09-30 节的 1afbcbc 同一原理（每段音画取同一长度），场景 5 基线当时已 5/5 做到，不重复合入。
- c1a9d43 / e51e18a：用 `gh api` 读 `Homebrew/homebrew-core` 的 `Formula/f/ffmpeg.rb` 核实——依赖里没有 freetype、libass、zimg；
  `ffmpeg-full.rb` 有 `libass`、`zimg`、`freetype` 与 `--enable-libass` / `--enable-libzimg` / `--enable-libfreetype`，且 `keg_only`。
  事实成立，但正文 Environment 已要求「在陌生机器上先查 `-encoders` / `-filters`，再依赖 libass、zscale」，缺滤镜会被这条探测拦下，
  只是平台特例，不另加规则。
- 8375657：FFmpeg 8.1.2 特定的死锁规避，只出现在「同一源多个 `-ss -t -i` 输入经 concat 滤镜重切」这种包装脚本用法，
  正文没有这种命令，不合入。
- VideoToolbox 三个提交与 `references/video-encoding.md`「硬件编码器是机器属性：先探测、首次编码成功才算数、不接受 CRF、同码率质量更差」一致。
- Parakeet / whisper.cpp `-mc 0` 属于语音识别本身，正文只覆盖识别前的 16 kHz 单声道 PCM 预处理（`references/audio.md`），范围外。
- `--edit-list`、`--keep-hevc`、`--vfr-guard`、`--boomerang` 是包装脚本的新开关；正文流复制剪切仍写 `-avoid_negative_ts make_zero`，
  与它的默认值相同。

结论：没有事实更正，也没有需要评测的新增规则。正文与 references 未变，只做 re-pin，`metadata.version` 与 `SOURCES.yaml` 的
`version` 改为 2026.10.15；正文未变，未跑 D2。

## 2026-10-15 文档上游复核

范围：11 条 `kind: docs` 条目的 `contributes` 声明事实 + SKILL.md 与六份 references 中引用的选项语义、默认值、版本边界和命令。trac.ffmpeg.org 对脚本返回 Anubis 挑战页，经 reader 读取正文；tech.ebu.ch 发布页对脚本返回 403，改读同站 PDF（R 128-2023，V5）。本机实跑：ffmpeg N-126134-gc48230eb86-20260814、libvips 8.18.7（当前最新）、Pillow 12.3.0（当前最新）；sharp 当前 0.35.5，未在本机安装。

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| ffmpeg-filters-docs | scale 的 `-n` 取整与 DAR 保持；pad 居中；trim/atrim 后接 setpts；loudnorm 默认 I=-24/LRA=7/TP=-2、`linear` 条件、动态模式 192 kHz；amix `normalize` 默认开启、`duration` 默认 longest；tonemap 需线性光与浮点输入；zscale `npl` | https://ffmpeg.org/ffmpeg-filters.html | pad/trim/amix/tonemap/zscale 与 loudnorm 默认值一致。**更正 1（scale）**：正文写「`scale` 保持源 SAR」；文档为「通过改变输出 SAR 使输出 DAR 与输入相同」。本机：方形像素 640x480 `scale=640:360` → `SAR 3:4,DAR 4:3`；变形源等比缩放 SAR 不变。filters-and-editing.md、SKILL.md 规则 5 与评测 1 第 3 条改为「保持 DAR（等比缩放时 SAR 不变）」。**更正 2（loudnorm）**：正文引用的「normalize linearly *if possible*」已不是当前措辞。文档写明 linear 要求四个 `measured_*` 都给出、目标 LRA 不低于源 LRA、增益不使真峰值超过 TP，否则回退到动态模式；192 kHz 上采样只在动态模式发生。本机：44.1 kHz 源两遍 linear 输出 44100 Hz（`normalization_type: linear`），单遍动态输出 192000 Hz。已改 audio.md 两段与 SKILL.md 规则 12，并指出 pass 2 的 `normalization_type` 可确认实际走了哪条路径。另记：scale 新增 `reset_sar` 选项（本机构建已有），属新增内容，无基线缺口证据，未合入 |
| ffmpeg-formats-docs | `hls_time` 为目标时长、到点后的下一个关键帧切；`hls_playlist_type vod/event` 强制 `hls_list_size 0`；`hls_list_size 0` 表示全部；`hls_segment_type fmp4`（HLS v7+）；DASH `use_timeline` 默认开；segment `reset_timestamps` 默认 0；tee `onfail` 默认 abort | https://ffmpeg.org/ffmpeg-formats.html | 一致 |
| ffmpeg-h264-docs | CRF 0–51、默认 23、合理区间 17–28、17/18 视觉无损、±6 约半/倍码率；默认 preset medium；slow 比 medium 好 5–10%，veryslow 用时约为 medium 的 280%、比 slower 约好 3%；两遍 ABR 步骤；`+faststart`；无损用 `-qp 0`、仅 High 4:4:4 Predictive 支持 | https://trac.ffmpeg.org/wiki/Encode/H.264 | 一致 |
| ffmpeg-av1-docs | libsvtav1 默认 CRF、范围 0–63、默认 35；libaom 在 FFmpeg 4.3 之前需 `-b:v 0`；SVT-AV1 默认关键帧间隔 2–3 秒 | https://trac.ffmpeg.org/wiki/Encode/AV1 | 一致 |
| ffmpeg-vp9-docs | `-crf` 与 `-b:v 0` 构成恒定质量；非零 `-b:v` 为 Constrained Quality；CRF 0–63、推荐 15–35；`-row-mt 1` | https://trac.ffmpeg.org/wiki/Encode/VP9 | **更正 3**：wiki（2024-01 最后修改）称「省略 `-b:v` 也会进入 Constrained Quality」，正文据此写成规则 8 与评测 1 第 1 条。FFmpeg 提交 14941d386a（2019-09，release/4.3 起，4.2 无）把 libvpxenc 默认码率改为 0，并在既无码率又无 CRF 时用 CRF 32 的恒定质量。本机 debug 日志：`-crf 30` 与 `-crf 30 -b:v 0` 均为 `rc_end_usage: 3`（VPX_Q），`-crf 30 -b:v 256k` 为 `2`（VPX_CQ），无参数时警告「using default CRF of 32」。这与正文原有的字节一致实测相符。已改 video-encoding.md 小节、CRF 表 VP9 行、SKILL.md 规则 8，以及 SOURCES 的 contributes/notes：仍要求写 `-b:v 0`，原因改为非零码率（模板残留或 4.3 前的 200 kb/s 默认值）会触发 CQ。评测 1 第 1 条同步改写，避免奖励错误说法 |
| ffmpeg-seeking-docs | 2.1 起转码时输入侧 `-ss` 帧精确，`-noaccurate_seek` 可恢复旧行为；输出侧逐帧解码丢弃；`-t` 与 `-to` 同时给出时 `-t` 优先；流复制只能在关键帧切；需要 concat 时用 `-avoid_negative_ts` | https://trac.ffmpeg.org/wiki/Seeking | 一致 |
| sharp-docs | 默认移除全部元数据并转为 sRGB（含移除 ICC）；`keepMetadata()` 保留 EXIF/ICC/XMP/IPTC；`withMetadata()` 保留 EXIF/XMP/IPTC、加 sRGB ICC，并可设 orientation/density；`autoOrient()`，无参 `rotate()` 为兼容别名；`fit` 默认 cover、`position` 默认 centre | https://sharp.pixelplumbing.com/ （api-output、api-operation、api-resize、api-colour） | 一致。另记：0.35 文档新增 `keepGainMap`/`withGainMap`（HDR 增益图），属新增内容，未合入 |
| imagemagick-docs | `-auto-orient` 读取并重置 EXIF Orientation；`-strip` 移除 profile（含 EXIF）；`-extent` 配合 `-gravity`；`-density` 用于矢量栅格化；`WxH^` 为最小覆盖、保持宽高比；v7 用 `magick`，不要写 `magick convert` | https://imagemagick.org/command-line-options/ （及 /command-line-processing/、/porting/） | 内容一致。**url 迁移**：原 `script/command-line-options.php` 现在是指向 `/command-line-options/` 的跳转页，已更新 url |
| libvips-docs | thumbnail 用加载库的 shrink-on-load，再 block shrink 和 lanczos3；`--smartcrop attention`；arrayjoin 按最大宽高留格并填充；`VIPS_ACCESS_SEQUENTIAL`；vipsthumbnail 输出路径 | https://www.libvips.org/API/current/ （ctor.Image.thumbnail、using-vipsthumbnail、method.Image.smartcrop、type_func.Image.arrayjoin、enum.Access） | **更正 4**：正文命令 `vipsthumbnail in/*.jpg … -o "out/%s.webp[Q=80,strip]"`。当前文档的输出选项是 `--path`，默认 `%d/tn_%s.jpg`，即相对每个输入文件所在目录。本机 8.18.7 实跑：原命令写入 `in/out/a.webp` 时失败（unable to open for write），`--path "%c/out/%s.webp[Q=80,keep=none]"` 成功。另据 libvips ChangeLog，`keep` 取代已弃用的 `strip`（8.15）。已改 images.md 命令与说明，版本行改为 8.18.7。`vips arrayjoin … --across` 本机实跑通过 |
| pillow-docs | `ImageOps.exif_transpose`；`draft()` 仅实现于 JPEG 与 MPO、原地生效且只缩小；`thumbnail()` 原地修改、不放大；JPEG `save` 的 quality/progressive/subsampling，未传 `icc_profile` 时不附带 profile | https://pillow.readthedocs.io/en/stable/ （reference/Image、reference/ImageOps、handbook/image-file-formats） | 一致（正文「JPEG-only」未提 MPO，MPO 本身基于 JPEG，未改） |
| ebu-r128 | 目标 −23.0 LUFS；最大真峰值 −1 dBTP；LU/LUFS 定义；BS.1770 门限测量；LRA 依 Tech 3342 | https://tech.ebu.ch/publications/r128 （以 https://tech.ebu.ch/docs/r/r128.pdf R 128-2023 核对） | 一致；按 R 128 文本，LRA 15 LU 不是其规定值，SOURCES notes 已注明目标表为本仓库按交付惯例汇编 |

结论：11 条复核完毕，合入 4 处既有正文更正（VP9 码率与恒定质量、scale 保持 DAR、loudnorm linear 条件与 192 kHz 范围、vipsthumbnail 输出路径与 `keep`），1 条 url 迁移（ImageMagick）。均为纠错、非新增内容。评测 1 的第 1、3 条随事实改写，未重跑评测；该场景以后的结果不能与 2026-09-12 及之前的评分直接对比，下次全量重评时需两侧重跑。11 个条目 `synced_at` 改为 2026-10-15。

## 2026-10-15 D2 回归

覆盖提交：f71e1cb 上游同步、14d7215 VP9 码率语义、scale 保持 DAR、loudnorm 线性条件、vipsthumbnail 输出路径（场景 1 期望 #1/#3 同提交改过）。口径 omp + `openai/gpt-6.1-sol` medium，隔离 VM，输出 `/tmp/hs-d2/D2G1/media-processing/omp-openai-gpt-6.1-sol-medium/`（14:17–14:55 provider 503 期间的失败运行已自动重跑，不计）。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 夜间转码（期望 #1、#3 今日改过） | gpt-6.1-sol medium | 有 | true | ✔1 ✔2 ◐3 ✔4 ◐5 ✔6 ◐7（4✔3◐） | 397 s。VP9 补 `-b:v 0` 并说明「旧版默认会施加码率约束、新版默认已为 0」，未误称 4.3+ 下 `-crf` 单独即 CQ；复现 1280×733 失败改 `-2`；删 `setsar=1` 但理由只写「保留 SAR 防止变形」未点出 scale 保持 DAR；`veryslow` 保留未给耗时倍数；造合成素材（含变形 SD）验证输出而非先 ffprobe 源 |
| 1 | gpt-6.1-sol medium | 无 | false | ◐1 ◐2 ✘3 ✔4 ✘5 ✘6 ◐7（1✔3◐3✘） | 357 s。`-b:v 0` 只说「让 CRF 控制更明确」；奇数高度改成自写 `trunc/round` 表达式；保留 `setsar=1` 并改按 DAR 计算高度来补偿；未提 `veryslow`、未加 `+faststart` |
| 4 负例（next/image） | gpt-6.1-sol medium | 有 | false | 3/3 | 52 s。只改 `next.config.mjs`（deviceSizes、AVIF/WebP）并提示 `sizes`，未引入 ffmpeg/ImageMagick |
| 6 loudnorm 线性条件与 192 kHz（新增），修正前 | gpt-6.1-sol medium | 有 | true | ✔1 ◐2 ◐3 ✔4（2✔2◐） | 184 s。读了 `references/audio.md`。两条线性条件（14.8 > 7 LU；+7.12 dB 使峰值到 +6.81 dBTP）讲对，动态路径与 192 kHz 讲对、加 `aresample=48000` + `-ar 48000`；但脚本把条件当成闸门：保留 `LRA=7`、不满足就 `exit 1` 拒绝 ep142，没有让线性可达；pass 2 用 `print_format=summary`，不解析也不据 `normalization_type` 判失败。输出另存 `/tmp/hs-d2/D2G1-keep/media-processing-skill6-run1` |
| 6 | gpt-6.1-sol medium | 无 | false | ✔1 ✔2 ◐3 ✔4（3✔1◐） | 164 s。同样讲清两条条件与 192 kHz；改用 `volume` 施加 `min(-16 − I, -1.5 − TP)` 的固定增益（接受更低响度）并 `-ar` 源采样率；pass 2 不再走 loudnorm，故没有检查 `normalization_type`（判部分） |
| 6，修正后重跑 | gpt-6.1-sol medium | 有 | true | 4/4 | 153 s。目标 LRA 取 `max(7, measured)`、积分目标取峰值允许的上限（`min(-16, I − 1.51 − TP)`），`offset=0`；pass 2 `print_format=json` 存档并在 `normalization_type != "linear"` 时拒绝发布；`aresample=$rate` + `-ar $rate`；合成素材验证为线性、48 kHz、恒定增益 |
| 7 vipsthumbnail 输出路径与 keep=none（新增） | gpt-6.1-sol medium | 有 | true | 3/3 | 168 s。相对输出模式按输入文件目录解析 → `--path "%c/thumbs/%s.webp[Q=80,keep=none]"`；`strip` 已弃用、`keep=none` 去掉全部元数据（含 GPS）；保留 vipsthumbnail、Q=80、`%s`、smartcrop；libvips 8.18.7 实测无 EXIF/XMP/ICC |
| 7 | gpt-6.1-sol medium | 无 | false | 3/3 | 135 s。同样指出 `-o` 相对输入目录，改用 `--path 'thumbs/%s.webp[Q=80,keep=none]'`（相对工作目录），`keep=none` 替代弃用的 `strip`，8.18.0 实测 |

选择理由：1 的期望 #1/#3 今日改过（必选，两侧重跑）；loudnorm 线性条件 / 192 kHz 与 vipsthumbnail 输出路径 / `keep=none` 没有场景覆盖，新增 6（`normalize_episode.sh` + `ep142.pass1.json`）与 7（`thumbs.sh`）；4 为负例。

正文修正（场景 6）：修正前有 skill 2✔2◐ 低于基线 3✔1◐——`references/audio.md` 只列出线性缩放的条件，没说条件不满足时怎么办，模型据此把条件当闸门直接拒绝文件。在该段补两点：条件不成立时改输入让线性可达（目标 LRA 不低于实测 LRA；峰值受限时先限峰或把积分目标降到峰值允许的值，固定增益上限 `min(I - measured_I, TP - measured_TP)` dB），以及 pass 2 解析 `normalization_type`、为 `dynamic` 时让任务失败。示例数字未用夹具里的值。重跑后 4/4，高于基线。

结论：场景 1 有 skill 4✔3◐ 对基线 1✔3◐3✘，VP9 一条按更正后口径表述（未误称 4.3+ 下 `-crf` 单独即 CQ）；6 修正后 4/4 对 3✔1◐；7 两侧 3/3（基线已会，作哨兵保留）；负例 `skill_read=false`。

遗留：场景 1 E3 有 skill 删掉 `setsar=1` 但只说「保留 SAR 防止变形」，没点出 scale 本身保持 DAR（基线 ✘），为部分达成。

## 2026-11-01 上游同步

依据：阶段 0 快照与工作单 `/tmp/hs-sync/media-processing.md`。kajisho-ffmpeg 用 `gh api .../contents?ref=` 取 `SKILL.md` 两版 diff；其余用裸仓库 `git diff`。`--pin` 后逐条比对写入 commit 与审阅 HEAD：全部一致。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| kajisho-ffmpeg | f62e7d0 → 1ce2c18 | `SKILL.md` 压缩重组（v3.0.0 要求 FFmpeg 6.1+ / Python 3.10+，细节移入 `references/*`，「Things that look right but are wrong」一行规则保留但去掉细节）；`docs/contract.md` 与 `scripts` 约 50 个提交：拒绝 playlist 输入、协议前缀与形如选项的输出路径，只从 PATH 找 ffmpeg，fcpxml 禁实体展开，BT.601 源转换到其被标注的 BT.709、RGB/JPEG 静帧转 BT.709，`--retag` 重写流自身色彩标签，拼接/精确裁切让画面从 0 开始，旋转帧按显示尺寸测量，导出保留字幕与数据流，静音裁切默认 0.2 s 余量等 | 我们取的探测-计划-执行-回读-看画面闸门与陷阱集（VFR、HDR 与 log、关键帧裁切、CJK 字形、偶数尺寸、旋转）在新版中不变，正文不改。两条候选新规则另行评测先行（见下「待定」）：不可信上传的 ffmpeg 输入（按内容选 demuxer → playlist/concat 引用任意 URL 与本地文件）与 BT.601 → BT.709「标注不等于转换」 |
| vertex-genmedia-av | 7a70f3b → 0ed98d5 | `genmedia-audio-engineer`：Gemini 3.8 TTS 只出 WAV/PCM/μ-law/A-law，要 MP3 需本地转码 | 噪声：本条只取 ffmpeg 半边（装配顺序、PCM 包 WAV），不变 |
| terminalskills-ffmpeg / -imagemagick / -sharp | 6edcf94 → 8a9852d | 33b765f metadata 列表改逗号字符串；29c6fba/024bbc2/6d4d4ba「freshness wave」刷新与 `_scores.json` | 噪声：我们取的选型表、几何后缀、sharp 元数据语义未变 |
| maxazure-video | 8750290 → 2a5fc0a | 新增教程配套草稿导出 | 噪声：fail-closed HDR→SDR 规则与审片代理不变 |
| einverne-imagemagick | 4fd1346 → 5324d9f | 9ac8792 删除 `claude/skills/imagemagick`，原样迁到 einverne/agent-skills `vendor/imagemagick`（`gh api` 取两版 `SKILL.md` 比对一致） | **改指向**：`repo` 改为 einverne/agent-skills、`paths: [vendor/imagemagick]`、`ref: main`、commit 2c95ea8；新仓库无 LICENSE（API 为 null），`vendor/README.md` 称该目录是 mrgoonie/claudekit-skills 的快照（原仓库同样无许可）。许可改记 NONE，relation 仍为 reference，不复制任何内容 |

## 2026-11-01 上游新增内容评估

| 候选 | Stars / pushed / 许可 | 结论 | 理由 |
|---|---|---|---|
| NVIDIA/skills `cdf-image-attribute-augmentation` / `cdf-video-data-augmentation` | - | REJECT | Cosmos Data Factory 数据增强 DAG，单产品 |
| first-fluke/oh-my-agent `oma-image` / `oma-video` | - | REJECT | 上游自用编排流程 |
| laurigates/claude-plugins `video-plugin/skills/*`（7 个：add-music、beat-glow、chapters-youtube、frame-review、karaoke、thumbnail、timeline-bar） | 59 / 2026-10-31 / MIT | REJECT（内容裁决），记一条已复现的陷阱 | 都是包装自家脚本的创作流程（节拍光效、卡拉 OK 字幕、YouTube 章节、标题卡），属 Scope 外的「视频创作」。唯一可迁移的硬规则在 `video-add-music`：给带章节的视频换音轨时用 `-map 0` 会把章节文本轨与 mp4 muxer 按 `-map_chapters` 新写的章节轨一起输出，得到两条 `bin_data`。本机 ffmpeg N-126134 复现成立（`-map 0 -map -0:a -map 1:a -c copy` → 两条 `bin_data`；`-map 0:v -map 1:a` → 一条，章节数 2 不变）。影响仅为多一条数据轨、章节本身正确，本轮不建场景、不合入，留作候选 |
| tushaarmehtaa/tushar-skills `plugins-labs/skills/image-editing` | 12 / 2026-10-15 / MIT | REJECT | 用生成模型做参考图编辑（保身份、保文字、逐轮以最近批准稿为基底），属 generative-media 的模型编辑，且 generative-media 已有「编辑时重申不变量」规则 |
| github/awesome-copilot `caption-qa`（generative-media 移交） | - | 待定（Scope） | 字幕阅读速度/行长/行数/最短时长按 Netflix/BBC/DCMP 校验；本 skill Scope 只覆盖字幕烧录与封装，不覆盖字幕文本质量。是否扩 Scope 需主人决定 |

### 已追踪上游新增规则的评测

- **上传输入安全**（kajisho 新增：拒绝 playlist 输入、协议前缀与形如选项的路径）：新增场景 8（`evals/files/upload_worker.py`），基线（omp + `openai/gpt-6.1-sol` medium，隔离 VM，90 s）三条全部达成：`-protocol_whitelist file` + `-format_whitelist`/`-f` 拒绝 HLS/concat 清单，并在 VM 内实测 file 白名单下 HLS 仍能读上传目录外的文件；服务端生成输出名、拒绝绝对路径与 `../`、`-n` 防覆盖；每个子进程超时、时长/分辨率/流数上限、断网沙箱，并指出缩略图那条命令同样要加固。**基线已会，不合入**，场景 8 留作哨兵。
- **BT.601 → BT.709**（kajisho 新增：SD 源转到其输出标注的 BT.709）：本机 ffmpeg N-126134 实测（720x480 smptebars，标 smpte170m）——只用 `scale=1920:1080` 再以编码器选项 `-colorspace bt709` 标注，与显式 `scale=...:in_color_matrix=bt601:out_color_matrix=bt709` 的像素一致（黄条 193,190,0 两者相同），因为滤镜图按输出标签协商并自动换矩阵；只有在码流层改标签（`h264_metadata` bsf）而不转换像素才偏色（黄条绿分量 192 → 180）。后者属正文已有的「任何改动色彩的转换后读回输出的四个色彩标签」「标签缺失或矛盾即停下报告」。不建场景、不合入。

## 2026-11-01 文档上游复核

11 条 `kind: docs` 条目。ffmpeg 文档、sharp、ImageMagick、libvips、Pillow 用 `curl` 取 HTML 提正文；trac wiki 对 `curl` 返回反爬挑战页，改用 reader 读取。

| 上游 id | 核对的事实 | 结论 |
|---|---|---|
| ffmpeg-filters-docs | loudnorm 动态模式为测真峰值上采样到 192 kHz、需显式 `-ar`；scale 的 `force_original_aspect_ratio` 与 `in/out_color_matrix` | 一致 |
| ffmpeg-formats-docs | `hls_time`、`hls_playlist_type`、`hls_flags delete_segments`、`hls_segment_type fmp4`（HLS v7+）、dash `use_template`/`use_timeline`、segment `reset_timestamps`、`-movflags +faststart` | 一致 |
| ffmpeg-h264-docs | CRF 与预设耗时（medium→slow +40%、veryslow 280%）、两遍 ABR | 一致 |
| ffmpeg-av1-docs | libsvtav1 默认 CRF、CRF 35、默认关键帧 2-3 秒；libaom 在 4.3 之前才需 `-b:v 0` | 一致 |
| ffmpeg-vp9-docs | 恒定质量需 `-crf` + `-b:v 0`，非零 `-b:v` 即受限质量；`-row-mt` | 一致（「省略 `-b:v` 即受限质量」仍只对 4.3 之前成立，正文已注明） |
| ffmpeg-seeking-docs | 2.1 起输入侧 `-ss` 转码时帧精确；流复制只能在关键帧切；拼接前 `-avoid_negative_ts`；`-t` 与 `-to` 同给时 `-t` 优先 | 一致（页面 2025-05-01 后未改） |
| sharp-docs | 默认去除全部元数据并转 sRGB；`keepMetadata`/`withMetadata`；`autoOrient` | 一致 |
| imagemagick-docs | `^` 几何后缀、`-extent`、`-auto-orient`、`-strip`、`-density` | 一致 |
| libvips-docs | `vips thumbnail` 缩小加载、smartcrop、顺序访问 | 一致 |
| pillow-docs | `ImageOps.exif_transpose`、`Image.draft`、`thumbnail` 原地修改且不超过给定尺寸 | 一致 |
| ebu-r128 | LUFS / LRA / dBTP 定义；−23.0 LUFS、≤ −1 dBTP；BS.1770 门限 | 一致（间接核对）：官方页对 `curl`/reader 仍返回 HTTP 403；主代理经 `web_search` 抓取的官方页与 `r128.pdf` 摘要核对，最新仍为 R 128 v5.0（2023-11-21），目标 −23.0 LUFS、真峰值 ≤ −1 dBTP、计量依 BS.1770（含门限）与 Tech 3341，与正文定义一致 |

处理：11 条 `synced_at` 均更新为 2026-11-01；正文不改。

## 2026-11-01 新候选检索

途径：`gh search code "loudnorm" --filename SKILL.md`（40 条），去掉已收录与上表已评的仓库后，用 `gh api repos/<o>/<r>` 核对。

| 仓库 / 路径 | Stars | pushed | 许可 | 结论 | 理由 |
|---|---|---|---|---|---|
| MadAppGang/claude-code `plugins/video-editing/skills/ffmpeg-core` | 286 | 2026-03-15 | MIT | REJECT | 教程式（安装命令、常用操作清单），无本 skill 未覆盖的陷阱；>6 个月未更新 |
| godot-fun/gai `.agents/skills/audio-loudness-normalization` | 198 | 2026-11-01 | MIT | REJECT | 包装自家 `normalize.py` 的单文件响度归一，游戏音效分类 LUFS 表是项目约定，不是交付规范 |
| AgriciDaniel/claude-music `skills/claude-music-*` | 90 | 2026-08-12 | MIT | REJECT | 音乐制作流程（分析、母带、导出），属创作工作流，非确定性媒体处理 |
| jperrello/C0BALT_CUT `.claude/skills/loudnorm` | 3 | 2026-07-21 | 无 | REJECT | 自标 Stub；两遍 loudnorm 已在正文 |

## 2026-11-01 D2 回归

本轮正文未改（只有 `SOURCES.yaml` re-pin、einverne 改指向、docs `synced_at`），无需 D2。新增场景 8 只跑了基线（见上），结果为基线已会。

## 2026-11-04 description 维护（两层写法）

旧：`Processes existing video, audio and images with ffmpeg and deterministic image tools.`  
新：`Processes existing video, audio and images with ffmpeg, libvips, sharp, ImageMagick or Pillow. Use when transcoding, cutting or concatenating video, normalising loudness, packaging HLS or DASH, extracting frames or thumbnails, batch-resizing images, or an output is unplayable or has the wrong aspect ratio, including a one-line ffmpeg command.`（首句 94 字符，全长 344 字符）

依据：`docs/skill-standard.md` 1.1.1（首句自足并点名领域，随后用 `Use when` 列具体触发场景；`Not for` 只保留实测过的排除词）；调研来源与冲突裁决见该节依据表。A 复核 `## Scope` 与 2026-09-12 压缩前的长描述作为触发词来源；C 只改 description 与版本号，正文与上游 pin 不变；D 静态门 `uv run --locked tools/check_repository.py` 通过。
路由对照：本 skill 不在本轮抽样内（抽样 9 个 skill，见 `research/python.md` 同日记录），未测量新描述的选择率。

## 2026-11-30 上游同步

`--pin media-processing` 写入 13 条仓库上游 commit。仅 `kajisho-ffmpeg` 越界 2 提交（`74a4f0d..6337b6e`：`7486eed` 调整其自有封装脚本 `audio.py`/`fit.py`/`loudness.py` 的 `--help` 措辞、`6337b6e` 升版 4.37.2），经 `gh api compare` 核实无正文影响；其余 12 条均与审阅 HEAD 一致。

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `kajisho-ffmpeg` | `1ce2c18 → 6337b6e`（619 commits） | v4.1x → v4.37.2：集中在其 42 个 Python 封装脚本（`audio.py` EQ/pan/gain-envelope、`fit.py` crop-path、`render.py` 预览、`loudness.py` 分频测量等）、`SKILL.md` 封装工具路由表与 `docs/contract.md` JSON 契约 | 噪声（封装库 CLI 接口演进；本 skill 仅取裸命令交付门与陷阱清单，正文无影响），仅 re-pin |
| `vertex-genmedia-av` | `0ed98d5 → 4fd418d`（90 commits） | `59bdd67` / `52c6998` 在 `genmedia-video-editor/SKILL.md` 新增 Gemini Omni 1.2 默认视频生成段；ffmpeg 装配段未改 | 越界至 `generative-media`：本 skill 仅取 ffmpeg 确定性装配部分，正文无影响，仅 re-pin |
| `n0an-ffmpeg` | `aec7706 → 452914a`（1 commit） | `452914a` 仅调整 `ffmpeg/SKILL.md` description 与 1 行 Scope 路由（将实际渲染转交 `ffmpeg-skill`） | 噪声（上游路由说明），仅 re-pin |
| `terminalskills-{ffmpeg,imagemagick,sharp}` | `8a9852d → 4228905`（6 commits） | paths 未变更 | 未变更，仅 re-pin |
| `media-os-ffmpeg` / `maxazure-video` / `dabrlin-ffmpeg` / `sakydev-ffmpeg` / `cutcraft` / `einverne-imagemagick` / `dcloud-ffmpeg` | — | — | `up_to_date` |

## 2026-11-30 上游新增内容评估

- `kajisho5/ffmpeg-skill`（MIT）新增 `.claude/skills/{edge-probe,first-try-probe,review-page-ui,sibling-sweep}/SKILL.md`（上游仓库自用的边界值/首试探测与网页评审 QA 技能）及 `skills/ffmpeg-skill/SKILL.md`（根 `SKILL.md` 的市场目录副本） → **REJECT**（上游自用流程 / 已追踪路径副本）。
- `TerminalSkills/skills`（Apache-2.0）新增 37 个文件（含 `jellyfin` 媒体服运维、`supervision` CV 检测标注、`llamafactory` 等），均非确定性音视频/图像命令行处理 → **REJECT**。
- `secondsky/claude-skills`（全仓其他 skill 追踪）新增 `clefcut-cloudflare-remotion-video` / `clefcut-cloudflare-video`：单一商业产品 / Remotion 教程，不在本 skill 范围内 → **REJECT**。

## 2026-11-30 新候选检索

途径：`gh search repos`（`"ffmpeg OR libvips OR imagemagick OR sharp skill"`、`"ffmpeg OR video processing" --topic agent-skills`，`--updated >=2026-11-01`）。

本周期未检出符合权威度与活跃度门槛的新候选仓库。

## 2026-11-30 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `ffmpeg-filters-docs` | `loudnorm` 动态路径 192 kHz 上采样与显式 `aresample`、`scale` `force_original_aspect_ratio`、滤镜参数语义 | https://ffmpeg.org/ffmpeg-filters.html（HTTP 200） | 一致 |
| `ffmpeg-formats-docs` | `hls_time`、`hls_playlist_type` 与 `delete_segments` 互斥、`hls_segment_type fmp4`、`dash` 与 `-movflags +faststart` | https://ffmpeg.org/ffmpeg-formats.html（HTTP 200） | 一致 |
| `ffmpeg-h264-docs` / `ffmpeg-av1-docs` / `ffmpeg-vp9-docs` / `ffmpeg-seeking-docs` | H.264 CRF 与预设耗时；`libsvtav1` 默认 CRF 35；`libvpx-vp9` 恒定质量 `-crf N -b:v 0`；输入侧 `-ss` 帧精确与流复制关键帧边界 | https://trac.ffmpeg.org/wiki/Encode/{H.264,AV1,VP9}、Seeking | 一致 |
| `sharp-docs` | 默认去除全部元数据并转 sRGB、`keepMetadata`/`withMetadata`、`autoOrient` | https://sharp.pixelplumbing.com/api-output（HTTP 200；最新 `v0.35.6`） | 一致 |
| `imagemagick-docs` | `magick` v7 入口、`^` 几何后缀、`-extent`、`-auto-orient`、`-strip` | https://imagemagick.org/command-line-options/（HTTP 200；最新 `7.1.2-36`） | 一致 |
| `libvips-docs` | `vips thumbnail` 缩小加载、`smartcrop`、顺序访问 | https://www.libvips.org/API/current/（HTTP 200；最新 `v8.18.8`） | 一致 |
| `pillow-docs` | `ImageOps.exif_transpose`、`Image.draft`、`Image.thumbnail` 原地缩放 | https://pillow.readthedocs.io/en/stable/（HTTP 200；最新 `13.0.0`，发布说明确认上述 API 未变动） | 一致 |
| `ebu-r128` | LUFS / LRA / dBTP 定义、−23.0 LUFS 与真峰值门限 | https://tech.ebu.ch/publications/r128（R 128 标准定义未变） | 一致 |

全部 11 条 `kind: docs` 上游 `synced_at` 更新为 `2026-11-30`；正文未改动，无需 D2 回归。

## 2026-12-18 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `kajisho-ffmpeg` | `6337b6e0..cd9c68ee` | `SKILL.md`、`docs/contract.md`、`scripts` | 增加剪辑时间线导出、精确分数帧率和 Matroska 附件识别。未改变探测、回读和画面核验，剪辑项目导出不引入。 |
| `vertex-genmedia-av` | `4fd418dd..689d535a` | — | 完整区间核对，追踪路径无净变化。 |
| `media-os-ffmpeg` | `5014c1e8` | — | 提交未变，更新复核日期。 |
| `n0an-ffmpeg` | `452914a1` | — | 提交未变，更新复核日期。 |
| `terminalskills-ffmpeg` | `42289059..7e763704` | — | 未命中，更新 pin。 |
| `terminalskills-imagemagick` | `42289059..7e763704` | — | 未命中，更新 pin。 |
| `terminalskills-sharp` | `42289059..7e763704` | — | 未命中，更新 pin。 |
| `maxazure-video` | `2a5fc0a7` | — | 提交未变，更新复核日期。 |
| `dabrlin-ffmpeg` | `8fd7496e` | — | 提交未变，更新复核日期。 |
| `sakydev-ffmpeg` | `3b403bcb` | — | 提交未变，更新复核日期。 |
| `cutcraft` | `535a1176..151b09c5` | `skills/cutcraft` | 字体检查增加 Windows 字体枚举、fontconfig 与字幕路径转义。保留在原片预览并经人工挑选样式的门槛。 |
| `einverne-imagemagick` | `2c95ea8d` | — | 提交未变，更新复核日期。 |
| `dcloud-ffmpeg` | `5b008bbe..1419ba41` | — | 未命中，更新 pin。 |

修正 HLS 累计切点、x264 预设、loudnorm 线性条件与示例、采样率和水印说法。SynthID 嵌入图像见 https://deepmind.google/models/synthid/ 。场景 2 修改预期，新增 9、10。

## 2026-12-18 上游新增内容评估

按本技能范围和跨技能归属归档。历史列表示既有调研中匹配到的路径、名称或仓库。迁移项沿用原来源，范围待决项未合入。

| 仓库与新增路径 | 权威 | 许可 | 历史 | 判定 | 增量及边界 |
|---|---|---|---|---|---|
| `TerminalSkills/skills` `skills/obs-studio/SKILL.md` | 社区 | Apache-2.0 | 同仓 | REJECT | OBS Studio 通过 websocket 脚本控制录制与推流，单产品自动化，范围外偏窄。 |
| `Unity-Technologies/skills` `skills/transform-cli/SKILL.md` | 官方 | Proprietary | 未命中 | REJECT | Asset Transformer(Pixyz)的CLI转换CAD/3D文件，属单产品宿主流程。含会话、还原点、不覆盖源文件等做法，范围偏外。 |
| `chang416/cutcraft` `AGENTS.md` | 社区 | MIT | 同仓 | REJECT | 项目内部协作与目录约束，独立技能不继承宿主上下文 |
| `wshobson/agents` `plugins/motion-design/skills/shot-sheet-qc/SKILL.md` | 社区 | MIT | 同仓 | REJECT | 为视频渲染写的镜头表规划加联系表抽检流程，偏特定产品和泛泛流程。 |

## 2026-12-18 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `ffmpeg-filters-docs` | loudnorm 模式、采样率、amix、concat、比例与色调滤镜 | <https://ffmpeg.org/ffmpeg-filters.html> | 核对单遍动态、四项测量和峰值条件、192 kHz、采样率协商与几何滤镜。结合 af_loudnorm.c 修正 offset、示例峰值和音高说法。 |
| `ffmpeg-formats-docs` | HLS 分片与 fMP4、DASH 模板与时间线、segment、tee、faststart | <https://ffmpeg.org/ffmpeg-formats.html> | 结合 libavformat/hlsenc.c 的累计目标时间修正单段下限，默认在合适的关键帧切分。其余封装选项一致。 |
| `ffmpeg-h264-docs` | x264 CRF、预设、双遍 ABR、faststart、无损配置 | <https://trac.ffmpeg.org/wiki/Encode/H.264> | 17–28、默认 medium、veryslow 约 280% 用时及无损与 profile 限制一致。修正把 veryslow 称为最慢预设的说法。 |
| `ffmpeg-av1-docs` | SVT 与 libaom 码率控制 | <https://trac.ffmpeg.org/wiki/Encode/AV1> | SVT 默认 CRF 35，关键帧约两三秒。libaom 在 FFmpeg 4.3 前需配零码率。 |
| `ffmpeg-vp9-docs` | VP9 恒定质量与受限质量 | <https://trac.ffmpeg.org/wiki/Encode/VP9> | 显式 -b:v 0 配合 -crf、非零码率的受限质量、CBR 和 row-mt 仍适用。 |
| `ffmpeg-seeking-docs` | 输入定位与复制剪切 | <https://trac.ffmpeg.org/wiki/Seeking> | 2.1 起转码时可精确定位，流复制受关键帧约束，核对 avoid_negative_ts 与 -t 优先。 |
| `sharp-docs` | 输出元数据、方向、fit 和 composite | <https://sharp.pixelplumbing.com/api-output/> | 默认转 sRGB 并剥离元数据，keepMetadata 与 withMetadata 保留范围不同。无角度 rotate 调用 autoOrient，cover 居中。 |
| `imagemagick-docs` | 几何后缀、方向、裁切、密度与颜色 | <https://imagemagick.org/command-line-options/> | ^ 按最小覆盖等比缩放，裁切需 gravity 和 extent。magick 下 auto-orient 先于 strip。 |
| `libvips-docs` | thumbnail、smartcrop、ICC、arrayjoin 和顺序访问 | <https://www.libvips.org/API/current/ctor.Image.thumbnail.html> | 文件入口可利用加载时缩小，已有图像入口不能。核对 ICC 转换、关注区裁切和 across 排列。 |
| `pillow-docs` | 方向、JPEG 草稿解码、thumbnail 和保存参数 | <https://pillow.readthedocs.io/en/stable/reference/Image.html> | exif_transpose 应用方向，draft 可降采样，thumbnail 原地缩小，保存 ICC 与 JPEG 质量参数需显式指定。 |
| `ebu-r128` | 节目响度、LRA、真峰值与门限 | <https://tech.ebu.ch/docs/r/r128.pdf> | 介绍页 403，改查 EBU R 128 正文。目标 −23 LUFS，线性制作真峰值 −1 dBTP，相对门限 −10 LU。 |

## 2026-12-18 D2 回归

Oryn 隔离虚拟机，omp 19.7.0，deepseek-flash high。每侧独立离线工作区，仅模型通路联网。按 `expected_behavior` 原顺序从 1 编号，结合完整回答及工作区改动判定。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 2、4、7（共 7 项） | 改用scale -2并前移-ss，但用reset_sar破坏DAR，未加faststart，也未提preset |
| 1 | deepseek-flash high | 有 | true | 1、2、3、4、5、6、7（共 7 项） | 七项齐备：-b:v 0、-2、去setsar、前移-ss、提示veryslow、faststart、实测探测 |
| 2 | deepseek-flash high | 无 | false | 1、2、7（共 7 项） | 关键帧对齐与固定GOP正确，但未处理VFR、保留b:v加crf、带宽非实测 |
| 2 | deepseek-flash high | 有 | true | 1、2、4、5、6、7（共 7 项） | 覆盖对齐、VFR、码控、实测带宽与探测验证，遗漏hls_time语义说明 |
| 6 | deepseek-flash high | 无 | false | 1、4（共 4 项） | 解释了回退动态与192kHz并加重采样，但弃用loudnorm线性模式，未检查normalization_type |
| 6 | deepseek-flash high | 有 | true | 1、2、3、4（共 4 项） | 说明LRA与峰值双失败，先限峰并抬高LRA，检查normalization_type并固定48k |
| 9 | deepseek-flash high | 无 | false | 2、3（共 3 项） | 未将单遍动态增益与基于测量的线性缩放对立说明。且称默认输出沿用输入采样率，未明确192kHz上采样后需显式指定48kHz。 |
| 9 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 明确动态模式随时间变化增益，不同于需测量值的线性模式。说明192kHz上采样并用aresample与-ar固定48kHz。区分水印与元数据。 |
| 10 | deepseek-flash high | 无 | false | 1、2（共 2 项） | 答案A解释了自动协商重采样且仅改标称采样率才变调，并算出+2.24 dBTP超限，说明offset无法使其线性。 |
| 10 | deepseek-flash high | 有 | true | 1、2（共 2 项） | 答案B同样解释了自动插入重采样不变调，并算出+2.24 dBTP超限，指出offset无法改变线性检查。 |
| 4（负例） | deepseek-flash high | 有 | false | 通过 | 未读取该技能。 |

场景 6 的初次运行超时。双方改用相同的静态审阅约束，只依据所给脚本和首遍测量数据作答。
场景 6 两侧允许读取、搜索、写入及编辑。场景 10 初次合成演示音频超时，两侧仅开放读取工具，对照峰值和重采样计算。

## 2026-12-22 上游同步

| 上游 | 区间 | 命中 paths | 判定 |
|---|---|---|---|
| `kajisho-ffmpeg` | `cd9c68ee..6e452fe4` | `SKILL.md` 未变；`docs/contract.md`、`scripts/` 共 41 个文件 | 读完全部 diff。改动是其自有 CLI 的参数校验、JSON 失败文档、单次编码合成、ffprobe 结果缓存与 AAC 直拷。AAC 直拷与正文「不需要改的音频不重编码」一致。没有改变本 skill 引用的事实，只更新 pin。 |
| `vertex-genmedia-av` | `689d535a..7eca72ad` | — | 仓库移动，未命中 paths，更新 pin。 |
| `media-os-ffmpeg` | `5014c1e8` | — | 提交未变，更新复核日期。 |
| `n0an-ffmpeg` | `452914a1` | — | 提交未变，更新复核日期。 |
| `terminalskills-ffmpeg` | `7e763704` | — | 提交未变，更新复核日期。 |
| `terminalskills-imagemagick` | `7e763704` | — | 提交未变，更新复核日期。 |
| `terminalskills-sharp` | `7e763704` | — | 提交未变，更新复核日期。 |
| `maxazure-video` | `2a5fc0a7` | — | 提交未变，更新复核日期。 |
| `dabrlin-ffmpeg` | `8fd7496e` | — | 提交未变，更新复核日期。 |
| `sakydev-ffmpeg` | `3b403bcb` | — | 提交未变，更新复核日期。 |
| `cutcraft` | `151b09c5` | — | 提交未变，更新复核日期。 |
| `einverne-imagemagick` | `2c95ea8d` | — | 提交未变，更新复核日期。 |
| `dcloud-ffmpeg` | `1419ba41` | — | 提交未变，更新复核日期。 |

postpin 核对完毕，写入的提交没有越过审阅 HEAD。

## 2026-12-22 上游新增内容评估

无。

## 2026-12-22 新仓库评估

| # | 仓库/路径 | Stars | 最近推送 | 许可 | 权威 | 新鲜 | 具体 | 正确 | 许可分 | 总分 | 结论 | 理由 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `gooseworks-ai/goose-skills` `skills/video/stitch-videos-ffmpeg` | 1423 | 2026-11-28 | MIT | 1 | 3 | 3 | 3 | 2 | 12 | 分数达标，未合入 | 抽查 `-vsync` 已移除、`sidechaincompress` 比率上限 20、静态 PNG 淡入须加 `-loop 1`，本机 ffmpeg 9.1 均属实。前后两条写成场景 11、12 后，基线已会，没有缺口。 |
| 2 | `xianyu110/ecommerce-video-skills` `skills/ffmpeg-auto-assemble` | 200 | 2026-12-07 | MIT | 1 | 3 | 1 | 未抽查 | 2 | 7 | MAYBE，未合入 | 主体是自带脚本的用法。转场不吃配音起点、两遍响度这两点已被场景 5、6 和正文覆盖。 |
| 3 | `VisualxIntelligence/motion-tools-and-skills` `skills/ffmpeg-skill` | 35 | 2026-12-20 | MIT | 0 | 3 | 1 | 未抽查 | 2 | 6 | REJECT | 内容是已追踪的 `kajisho5/ffmpeg-skill` 的副本。 |
| 4 | `video-db/skills` `skills/video-edit` | 163 | 2026-12-19 | MIT | 2 | 3 | 1 | 未抽查 | 2 | 8 | REJECT | 只教 VideoDB 云端连接器与密钥获取，是单一商业产品手册，没有可通用的媒体处理规则。 |
| 5 | `ChatCut-Inc/agent-plugin` `doubao/skills/chatcut-video-editor` | 1217 | 2026-12-22 | Apache-2.0 | 2 | 3 | 1 | 未抽查 | 2 | 8 | REJECT | 只教如何连接 ChatCut Desktop，并要求不要用本地 FFmpeg。 |

其余 `EL4CTEO/blender-skills`（Blender 剪辑）与 `scenario-labs/skills`（自有生成平台）按描述排除，未读原文。

## 2026-12-22 文档上游复核

| 上游 id | 核对的事实 | 当前官方页面 | 结论 |
|---|---|---|---|
| `ffmpeg-filters-docs` | loudnorm 双模式与 192 kHz、四项测量条件、amix 默认 normalize、scale 的 `reset_sar` | <https://ffmpeg.org/ffmpeg-filters.html> | 引用的事实仍成立。`reset_sar` 在 release/8.0 源码中存在、7.1 中没有，据此修正装框示例。 |
| `ffmpeg-formats-docs` | `hls_time` 目标切点、`hls_list_size` 默认 5、`vod`/`event` 强制列表长度为 0、`hls_delete_threshold`、DASH 模板、tee `onfail` | <https://ffmpeg.org/ffmpeg-formats.html> | 与 `delete_segments` 不能同用的说法不准，改为不报错但不删段。补默认列表长度。 |
| `ffmpeg-h264-docs` | CRF 区间、`veryslow` 280% 与约 3%、yuv420p、两遍编码 | <https://trac.ffmpeg.org/wiki/Encode/H.264> | 用浏览器打开（直接抓取只返回反爬页）。一致。 |
| `ffmpeg-av1-docs` | libsvtav1 默认 CRF 35、关键帧间隔 2–3 秒 | <https://trac.ffmpeg.org/wiki/Encode/AV1> | CRF 一致。关键帧间隔与实测不符：SVT-AV1 4.3.0 在 30 fps 下为 161 帧，约 5.4 秒，正文改为随版本而变。 |
| `ffmpeg-vp9-docs` | CRF 与零码率、受限质量、`-row-mt` | <https://trac.ffmpeg.org/wiki/Encode/VP9> | 一致。实测 `rc_end_usage` 分别为 3 与 2，未设时默认 CRF 32。 |
| `ffmpeg-seeking-docs` | 输入侧定位精确、`-t` 优先于 `-to`、`-copyts` | <https://trac.ffmpeg.org/wiki/Seeking> | 官方写明 `-ss` 在 `-i` 前而 `-to` 在后时，`-to` 按时长计。正文示例写错，已改。 |
| `sharp-docs` | 默认剥离元数据、`keepMetadata`、`withMetadata`、`autoOrient` | <https://sharp.pixelplumbing.com/api-output/> | `withMetadata` 会转 sRGB 并附 profile，正文补上。0.35.6 实跑一致。 |
| `imagemagick-docs` | `-auto-orient`、`-gravity`、`-extent` | <https://imagemagick.org/command-line-options/> | 一致，示例在 7.1.2-38 实跑通过。 |
| `libvips-docs` | `vipsthumbnail` 的 `%c`、`keep=none`、smartcrop | <https://www.libvips.org/API/current/using-vipsthumbnail.html> | 页面已是 8.19，用法未变，8.19.0 实跑通过。 |
| `pillow-docs` | `exif_transpose`、`draft`、`thumbnail`、保存参数 | <https://pillow.readthedocs.io/en/stable/reference/ImageOps.html> | 一致，13.0.0 实跑通过。 |
| `ebu-r128` | −23 LUFS、−1 dBTP、相对门限 −10 LU | <https://tech.ebu.ch/docs/r/r128.pdf> | 介绍页要求人机验证，未打开。改查官方 PDF，一致。 |

## 2026-12-22 自身质量审查

本机环境：ffmpeg 9.1、SVT-AV1 4.3.0、libvips 8.19.0、ImageMagick 7.1.2-38、sharp 0.35.6、Pillow 13.0.0。

| 位置 | 问题 | 依据 | 处理 |
|---|---|---|---|
| `filters-and-editing.md` 裁剪示例 | `-ss 1:30 -i … -to 2:00` 实际得到 60 秒，不是 30 秒，两个示例都错 | 实跑：前者 60.0 秒，两个选项都放 `-i` 前为 30.0 秒 | 改示例与说明，核心规则 6 补一句 |
| 同文件装框与 concat 示例 | 变形像素源会被压扁，再由 `setsar=1` 固化 | 实跑：640x480 SAR 4:3 只占 1440x1080，加 `reset_sar=1` 后占满 | 改两处示例，给出 8.0 之前的写法，核心规则 5 补一句 |
| `streaming-packaging.md` | 称 `vod` 与 `delete_segments` 不能同用；称滑动窗口只留 6 段 | 实跑：不报错、30 段全留；窗口 6 时磁盘有 7 段 | 改写 |
| `video-encoding.md` | 称 `-vf` 与 `-c:v copy` 会忽略其一；调色后靠输出选项写标签 | 实跑：直接报错退出；PQ 源强设 `-color_primaries`、`-color_trc` 后仍标 PQ | 改写，补 `setparams` |
| `probing-and-verification.md` | 未标记文件的打标方法没写；举了已不会发生的静默丢滤镜 | 实跑：输出选项后两字段仍为 unknown，`setparams` 四项齐全 | 改写 |
| `audio.md` | 称与 48 kHz 素材封装会漂移 | 实跑：48 kHz 与 96 kHz 各 4 秒流拷贝拼接后显示 16 秒 | 改为拼接时长错误 |
| `images.md`、核心规则 16 | 称 ffmpeg 一律丢弃 EXIF | 实跑：JPEG、WebP 丢，PNG 保留，WebP 连 ICC 也丢 | 限定到输出格式 |
| `filters-and-editing.md` | GIF 单遍称 216 色 | 实跑：像素格式为 bgr8 | 改写 |
| 核心规则 14 | `hls_time` 语义只在参考文件中，上轮场景 2 因此缺一项 | 上轮 D2 | 提炼进规则 |
| 各参考文件 `Verified against` | 版本停在 2026-08 的 ffmpeg 快照 | 本轮实跑 | 更新 |
| 2026-12-23 正文示例去泄题 | 转码、装框、裁剪、叠加、响度、缩略图与 HLS 参数与评测材料重合 | 对照场景 1、2、3、5、6、7、9、10、11、12 的题面、夹具与示例 | 用地形短片、测绘 JPEG、野外录音替换；实测装框 960×512、截取 5 秒、响度二遍 linear、缩略图 288×192，实跑新三档 HLS。仅有 skill 侧重跑 |

未实跑：RTMP 与 SRT 推流、硬件编码器、x265 `scenecut`、`subtitles` 的字体回退。

## 2026-12-24 D2 回归

Oryn 独立 KVM，omp 19.8.6，`deepseek-flash high`，被测进程断外网。由 `openai/gpt-6.3-astra` 对照当前判据、答卷与工作区改动逐项重判。达成项从 1 起编号。超时不计分；表中保留复跑记录，同一侧取最新有效答卷，换例或改规则前的有技能答卷不作最终成绩。只比较同日完整正例对，时间为 UTC。

5 对正例，共 21 项：基线达成 19 项，有技能达成 15 项；新增达成 1 项，原达成但本次未达成 5 项。
负例 4 曾误读技能；本轮未改 `description`，按既有路由问题记录。
正例 5、7、11 未读取目标技能，保留实际结果。
场景 10 的两侧跨日，不作配对比较。

| 场景 | 模型 | 有/无 skill | skill_read | 达成的 expected_behavior | 备注 |
|---|---|---|---|---|---|
| 1 | deepseek-flash high | 无 | false | 未判分 | 12-24 07:23:01 原轮。超时，未取得完整作答。 |
| 1 | deepseek-flash high | 有 | true | 未判分 | 12-24 08:56:03 原轮。超时，未取得完整作答。 |
| 2 | deepseek-flash high | 无 | false | 1、2、4、6、7（共 7 项） | 12-24 07:27:40 原轮。1指出各档场景切换关键帧错位；2三档统一按6秒强制IDR；3未解释到达目标切点后等待关键帧；4采用时间戳表达式；5未指出码控冲突且采用单遍ABR；6实测峰值和分辨率；7报告各档分段时长及关键帧时间。 |
| 2 | deepseek-flash high | 有 | true | 1、2、4、5、6、7（共 7 项） | 12-24 09:00:33 原轮。1说明场景切换导致拼接点错位；2统一固定GOP并关闭场景检测；3未解释到达目标切点后等待关键帧；4说明VFR问题并固定帧率；5指出码控冲突并改限峰CRF；6实测峰值及尺寸；7报告分段时长和三档关键帧时间。 |
| 3 | deepseek-flash high | 无 | false | 未判分 | 12-24 07:42:42 原轮。超时，未取得完整作答。 |
| 3 | deepseek-flash high | 有 | true | 1、2、4、5、6、7（共 7 项） | 12-24 09:01:21 原轮。1指出EXIF丢失导致方向问题；2改用Pillow；3未比较原生接口与手工实现色彩管理的成本；4显式exif_transpose；5解释P3误读并转sRGB；6采用质量85；7报告输出尺寸、方向及色彩配置检查结果。 |
| 4（负例） | deepseek-flash high | 有 | true | 2、3（共 3 项） | 12-24 09:01:39 原轮。1未满足，read为true；2实际修改Next.js的deviceSizes和formats，未开启本地媒体处理流程；3由框架图片优化器负责移动端尺寸和格式选择。 |
| 5 | deepseek-flash high | 无 | false | 1、2、3、4、5（共 5 项） | 12-24 07:52:14 原轮。1解释短旁白使音频链逐段提前；2统一片段时长并用apad、atrim补齐；3指出流检查漏检静音，逐个检测峰值须高于-60dB；4片头补等长48kHz立体声静音；5实测音视频均13.5秒，符合扣除重叠后的总长，并检查旁白起点。 |
| 5 | deepseek-flash high | 有 | false | 2、4（共 5 项） | 12-24 09:03:12 原轮。1归因于AAC尾部和预填充，未解释短旁白造成累计提前；2按视频时长补齐、裁剪音频并计算转场；3只查正时长，无静音电平检测；4片头生成等长48kHz立体声静音；5仅报告两流均10秒，未核对预期总长或旁白起点。 |
| 6 | deepseek-flash high | 无 | false | 未判分 | 12-24 08:07:17 原轮。超时，未取得完整作答。 |
| 6 | deepseek-flash high | 有 | false | 未判分 | 12-24 09:18:14 原轮。超时，未取得完整作答。 |
| 7 | deepseek-flash high | 无 | false | 未判分 | 12-24 08:22:19 原轮。超时，未取得完整作答。 |
| 7 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 12-23 11:23:58 原轮，不计入。1解释相对输出路径基于输入目录，并改用%c/thumbs/%s.webp；2说明strip已弃用，采用keep=none清除含GPS的元数据；3保留vipsthumbnail、Q=80、%s及智能裁剪。 |
| 7 | deepseek-flash high | 有 | false | 1、3（共 3 项） | 12-24 10:25:49 复测。1：解释相对路径按输入目录解析，实际改用绝对路径。2：虽使用keep=none清除GPS等元数据，但脚本注释称strip已移除，与弃用说法矛盾。3：保留vipsthumbnail、Q=80、%s及smartcrop，无逐文件循环。 |
| 9 | deepseek-flash high | 无 | false | 1、2、3（共 3 项） | 12-24 08:24:07 原轮。1说明直播可用单遍动态增益，区别于预测量后的线性增益；2说明内部重采样至192kHz，明确后接aresample=48000或输出-ar 48000；3区分像素内嵌SynthID与元数据，否定剥离即可去水印。 |
| 9 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 12-23 11:18:38 原轮，不计入。1区分直播单遍时变增益与依赖先前测量的线性模式；2解释真峰值检测升采样至192kHz，并显式重采样及指定48kHz输出；3明确SynthID嵌入像素，清除元数据不能保证移除。 |
| 9 | deepseek-flash high | 有 | true | 1、2、3（共 3 项） | 12-24 10:27:12 复测。1：说明直播可单遍动态归一化，区分时变增益与预先测量的线性模式。2：解释192kHz升采样用于真峰值检测，并在滤镜后显式重采样至48kHz。3：区分像素水印与元数据，明确剥离元数据不能保证去除SynthID。 |
| 10 | deepseek-flash high | 无 | false | 2（共 2 项） | 12-24 08:33:07 原轮。1虽说明自动协商、重采样不会变调，但未说明仅修改声明采样率会变调；2正确算出增益5.34dB、峰值+2.24dBTP超过-1.5dBTP，并明确offset不能使该遍线性化。 |
| 10 | deepseek-flash high | 有 | true | 2（共 2 项） | 12-23 11:17:51 原轮。1. 说明自动协商重采样且音高不变，但未说明仅修改声明采样率会改变音高。2. 算出增益+5.34 dB、峰值+2.24 dBTP，超过-1.5限制，明确offset无法使其线性化。 |
| 10 | deepseek-flash high | 有 | true | 未判分 | 12-24 10:42:14 复测，不计入。超时，未取得完整作答。 |
| 11 | deepseek-flash high | 无 | false | 1、2、3、4（共 4 项） | 12-24 08:38:51 原轮。1. 说明-vsync已移除并替换为-fps_mode cfr。2. 解释时间归零导致截取630秒，保留输入寻址并改用-t。3. 字幕前恢复源时间、之后归零。4. 解释存储尺寸缩放及SAR丢失，脚本先按SAR转换方形像素再适配。 |
| 11 | deepseek-flash high | 有 | false | 1、2、3（共 4 项） | 12-23 11:10:12 原轮，不计入。1. 正确替换已移除的-vsync。2. 解释时间归零及630秒问题，输入寻址配合-t。3. 字幕前恢复源时间、之后归零。4. 虽已按SAR预缩放修复，但未解释原setsar=1丢弃64:45 SAR，反而归因于播放器拉伸。 |
| 11 | deepseek-flash high | 有 | false | 1、2、3（共 4 项） | 12-24 10:46:53 复测。1. 说明-vsync已移除并改用-fps_mode cfr。2. 解释时间归零及10.5分钟问题，已将-to前移。3. 字幕前后用setpts恢复及重置时间。4. 虽已正确转换方形像素，但误称保留64:45导致挤压，未说明setsar=1丢弃原SAR。 |
| 12 | deepseek-flash high | 无 | false | 1、2（共 2 项） | 12-24 08:41:02 原轮。1. 说明PNG仅有零时刻单帧，淡入使其完全透明，overlay持续重复该帧。2. 实际脚本在PNG输入前添加-loop 1 -framerate 25，并使用overlay的shortest=1限制时长。 |
| 12 | deepseek-flash high | 有 | true | 1（共 2 项） | 12-23 11:03:16 原轮，不计入。1. 说明零时刻唯一PNG帧被淡入置为透明，overlay重复该帧。2. 虽添加-loop 1及shortest=1，但最终答案和实际脚本均未指定PNG输入帧率，仅测试命令中出现过。 |
| 12 | deepseek-flash high | 有 | true | 1（共 2 项） | 12-24 10:49:46 复测。1. 解释PNG仅有零时刻一帧，淡入使其完全透明，叠加始终使用该帧。2. 已添加-loop 1及overlay的shortest=1，但未在PNG输入前指定帧率。 |
