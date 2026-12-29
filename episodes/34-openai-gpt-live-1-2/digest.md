# GPT-Live-1.2：原生全双工视频落地，当 AI 首次在真实噪声中同时听、说、看

> **原文**：[Introducing GPT-Live-1.2 with full-duplex video](https://openai.com/index/introducing-gpt-live-1-2/)（OpenAI Official Release）
>
> **作者**：OpenAI
>
> **原发布**：2026-12-18
>
> **收录更新**：2026-12-29
>
> **阅读说明**：这里是精华摘要，按章节完整展开的深度精编、两大官方全量评测表及 8 条方法论细则见 [[tab:transcript|精编全文]]，官方英文原文见 [[tab:verbatim|原文全文]]，核心人物、合作机构与专业概念速查见 [[tab:glossary|人物与术语]]。

<figure><img src="assets/cover.svg" alt="GPT-Live-1.2 官方发布封面图：原生全双工听、说、看三轨协同与视听双线基准领跑"><figcaption>图 1：GPT-Live-1.2 将全双工架构从语音延伸至实时视频与共享屏幕，在视频与语音双赛道均以 4/5 基准领跑，全面接棒已退役的 Advanced Voice。</figcaption></figure>

2026 年 12 月 18 日，OpenAI 正式发布新一代实时语音与视频模型 **GPT-Live-1.2**，定位为迄今「最聪明、最自然」的语音模型，并首次将**原生全双工视频（Native Full-Duplex Video）**纳入核心架构[^1]。如果说前代 `GPT-Live-1` 解决的是让 AI 像人一样「边听边说」、告别僵硬的对讲机式轮流发言，那么 `GPT-Live-1.2` 跨出的则是更本质的一步：**同时听、说、看（listen, speak, and see—all at the same time）**。

从同日落地的产品格局看，这是一次彻底的底层换代。OpenAI 宣布已于 2026 年 12 月早些时候正式退役旧版 **Advanced Voice**，即日起由 `GPT-Live-1.2` 全面接管 ChatGPT Plus、Pro、Business、Enterprise 用户的默认语音体验以及 iOS / Android 端的实时视频与屏幕共享，并同步驱动 **Codex** 语音与 **Dots** 通话；面向 Free 与 Go 用户的普惠档位则默认切至轻量版 **GPT-Live-1.2 Quip**（在智能、听觉感知与指令遵循上全面超越上一代旗舰 `GPT-Live-1.1`）。开发者亦可直接在 OpenAI API 中调用带全双工视频的 `GPT-Live-1.2` 构建音视频智能体。

官方同步披露的 10 项公开评测给出了硬核背书：依托 **GPT-6.3 Astra** 前沿推理委派，`GPT-Live-1.2` 在 **5 项流式视频基准中有 4 项领先或并列第一**，在 **5 项语音基准中有 4 项位居榜首**——尤为突出的是复杂噪声下的多说话人抗干扰能力从 `60.0%` 暴涨至 **94.0%**（+34.0 个百分点），多语言实体的三次条件全通率 `τ-Entity (pass³)` 从 `34.0%` 跃升至 **60.8%**（+26.8 个百分点）[^2]。

## 1. 从全双工音频到原生全双工视频：三轨并发与按需委派 GPT-6.3 Astra

实时多模态交互长期卡在「串行延迟」与「浅层反应」两难之间：要么把语音转文字、画面抽帧拼接后交给大模型慢吞吞回复，彻底破坏对话节奏；要么为了低延迟牺牲深度推理，一遇到复杂故障或业务操作就束手无策。

`GPT-Live-1.2` 给出的架构解法是**三轨并行协同**[^1]。延续 `GPT-Live-1` 的全双工音频底座，新模型在通话过程中持续并行吞吐来自麦克风的连续语音流以及相机/手机共享屏幕的视频帧流；与此同时，模型实时做出两类动态决策：

- **何时开口与如何插话**：不仅能依据上下文与画面变化主动切入（例如在剧烈瑜伽练习中，一旦动作变形即刻口头提醒），更能严守用户关于回复详略与插话分寸的指令；即便身处嘈杂环境，也能准确区分多名说话人、记住「谁说了什么」并判断对方是否在同自己讲话。
- **何时委派前沿模型深度推理**：当遇到硬件排障、复杂表单分析或跨系统工具调用等重推理任务时，`GPT-Live-1.2` 会实时将子任务委派给后端的 **GPT-6.3 Astra** 处理，而前景对话流保持自然不断档，待结论返回后以一致的口语表达无缝播报。

<figure><img src="assets/fig-1.svg" alt="GPT-Live-1.2 原生全双工视听三轨并发与 GPT-6.3 Astra 复杂推理委派流"><figcaption>图 2：用户连续音视频输入、GPT-Live-1.2 全双工实时主轨与 GPT-6.3 Astra 复杂推理委派轨的并发流转机制。</figcaption></figure>

在隐私与控制权上，OpenAI 明确强调「用户始终掌控 ChatGPT 看到的内容」：摄像头仅在用户主动点开实时视频图标后才会启用；共享手机屏幕同样需在语音会话中手动打开 `+` 菜单并选择「Share screen」方才生效。

## 2. 视听双线各 4/5 基准领跑：抗噪对话飙至 94.0%，实体捕捉大涨 26.8pp

OpenAI 官方页面通过两组完整评测（全部以百分比计分，横向覆盖 Gemini Live Duplex 1、Gemini 4 Live、Gemini Live 1、Inkling Interaction、TML-Interaction-Small、Grok Voice 3.0 与 Muse Realtime Voice）验证了 `GPT-Live-1.2 (Astra 6.3)` 的跨代跃升[^2]。下表浓缩了 10 项基准的核心胜负格局：

| 赛道与基准 | 评估维度 / 指标 | GPT-Live-1.2 | 前代 1.1 / Quip | 公开竞品最高（模型） |
| :--- | :--- | :---: | :---: | :---: |
| **视频 · AV-SpeakerBench** | 视听多说话人流式问答 | **80.0%** | — | 54.4%（Gemini Live Duplex 1） |
| **视频 · ProactiveVideoQA** | 主动视觉响应（PAUC@0.5） | **52.3%** | — | **52.3%**（Inkling 并列） / 49.8%（Gemini 4） |
| **视频 · RepCount-A** | 流式重复动作计数（±1） | **44.7%** | — | 35.4%（TML-Interaction-Small） |
| **视频 · Charades** | 时序动作定位（mean IoU） | **37.7%** | — | 32.4%（TML-Interaction-Small） |
| **视频 · OmniInteract** | 全模态交互（global IA-QTF1） | 61.5% | — | **62.0%**（Gemini 4 Live High） |
| **语音 · Full-Duplex 抗噪** | 旁白对话与背景人声干扰 | **94.0%** | 60.0% / 18.5% | 81.0%*（Gemini Live Duplex 1） |
| **语音 · Full-Duplex 打断** | 实时打断与附和反馈 | 95.5% | 94.7% / 94.9% | **96.2%***（Grok Voice 3.0） |
| **语音 · τ-Voice 2.0 英文** | 英文语音智能体综合任务 | **91.3%** | 82.7% / 83.3% | 88.4%（Inkling 2） |
| **语音 · τ-Voice 2.0 多语** | 多语言语音智能体任务 | **88.3%** | 83.6% / 84.7% | 88.0%（Gemini Live 1 High） |
| **语音 · τ-Entity 多语** | 姓名邮箱等关键实体（pass³） | **60.8%** | 34.0% / 37.3% | 50.2%（Gemini Live 1 High） |

这组数据揭示出三层极具含金量的技术信号：

1. **真实复杂声学环境的质变**：`Full-Duplex-Bench 1.5` 中「旁白对话与背景人声」子集衡量的是日常最致命的痛点——旁边有人插话或电视在响时，AI 会不会抢话答非所问。`GPT-Live-1.2` 从前代的 `60.0%` 直接飙至 **94.0%**，把多数仍停留在 20%–38% 区间的竞品远远甩开（仅 Gemini Live Duplex 1 达到 81.0%*）。
2. **「听清并做对」的工程门槛被踏穿**：在极为严苛的 `τ-Entity (pass³)` 测试中，模型必须在三种不同音频条件下全部准确捕获姓名、邮箱等关键信息才算通过。`GPT-Live-1.2` 一举从 `34.0%` 抬升至 **60.8%**，这也是它能直接进入客服、CRM 与电商订单生产线的核心原因。
3. **不回避的短板与分层权衡**：OpenAI 同样坦诚呈现了未拿第一的两处细节——`OmniInteract` 以 `0.5` 个百分点微弱落后于 Gemini 4 Live High（61.5% vs 62.0%）；`Full-Duplex-Bench 1.5` 打断与附和以 `0.7` 个百分点略逊于 Grok Voice 3.0（95.5% vs 96.2%*）。此外，轻量版 **GPT-Live-1.2 Quip** 虽在 `τ-Voice 2.0` 与 `τ-Entity` 上全面反超旧旗舰 `1.1`，但在背景人声抗干扰项上仅得 **18.5%**，清晰标明了普惠档与旗舰档的算力取舍边界。

<figure><img src="assets/fig-2.svg" alt="GPT-Live-1.2 十大官方视频与语音基准全量对比（百分比得分）"><figcaption>图 3：视频与语音共 10 项官方流式基准全景对比，清晰呈现 GPT-Live-1.2 相对前代 1.1 与主流竞品的跃迁幅度及两项微弱落后项。</figcaption></figure>

## 3. 从生活陪练到生产级视听代理：`speech_eagerness` 与四大企业实测

消费端场景里，原生全双工视频把 ChatGPT 变成了真正能「看现场」的随身搭档，一次性打通五类纯语音时代难以企及的高频体验[^3]：在语音对话右上角轻点视频图标后，你可以对准陌生植物、城市地标或复杂停车牌即时发问；可以在组装家具、排查故障洗碗机、路边更换爆胎或学做新菜谱时获得逐步骤的现场核对；可以在高强度瑜伽训练中，让模型于动作刚开始走形的瞬间主动出声纠偏；出国旅行时，把镜头对准外文餐厅菜单、街头路牌或博物馆展签即可边看边译；而在语音会话的 `+` 菜单开启「共享屏幕」后，无论是填写冗长的车险申请表、熟悉新下载的应用，还是调整藏得极深的手机系统设置，都能让 ChatGPT 盯着画面一步步带路。

更具商业想象力的是 OpenAI API 开放的**音视频代理（Audio-Visual Agents）**能力[^4]。开发者可构建同时能听、说、看的实时客服或软件向导——比如看着客户摄像头画面指明新路由器的每一根网线接口，或盯着用户共享屏幕手把手带其搭出第一个业务数据看板。针对不同业务对交互节奏的差异化诉求，API 新增了 **`speech_eagerness`** 参数：调高可实现更紧促敏捷的快节奏问答，调低则留出更充裕的停顿空间让用户思考，避免过早抢话打断思路。

四家早期接入企业披露的一线实测数据，直接验证了这代模型从「能聊天」到「能办事」的工程跃迁：

- **Fin（AI 客服平台）**：资深机器学习科学家 Alihan Zihna 披露，较 `GPT-Live-1.1`，`GPT-Live-1.2` 将 **Fin Voice** 语音生成的**幻觉率降低了一个数量级（an order of magnitude）**，回答可靠性提升约 **20%**。
- **HubSpot（CRM 平台）**：软件工程师 Mehmet Aydar 实测显示，模型将口头对话可靠转化为 **Breeze CRM** 实际执行动作的能力令人印象深刻，**80 项口头请求中成功委派了 79 项（成功率 98.75%）**。
- **Sable（AI 员工平台）**：技术团队成员 Bridget Ma 为 AI 员工 **Aidan** 配备了虚拟点击器，让它在主导语音通话的同时协同操作实时浏览器；`GPT-Live-1.2` 能在不打断谈话流的前提下精准踩点点击，**早期实测时机准确率达到 94%**，较 `1.1` 实现大幅跨越。
- **noon E-Commerce（中东电商）**：应用 AI 首席产品经理 Maneeha Ejaz 反馈，用户对语音购物助手 **Mike** 习惯像对真人一样用母语交流并经常「说到一半改主意」；`GPT-Live-1.2` 响应更快，干脆利落地处理打断与中途纠正，且**跨阿拉伯语方言的数字识别准确率明显提升**。

> “We gave Aidan, our AI employee, a virtual clicker to coordinate live browser actions while leading a call. What impressed us about GPT-Live-1.2 was how naturally it timed those actions to the conversation, clicking at the right moment without breaking flow. In our early tests, Aidan got that timing right 94% of the time, a significant leap from what we saw with GPT-Live-1.1.”
> —— Bridget Ma，Sable 技术团队成员

<figure><img src="assets/fig-3.svg" alt="GPT-Live-1.2 消费级与企业级落地象限、合作伙伴实测成效与安全边界"><figcaption>图 4：GPT-Live-1.2 从消费级视觉陪伴、无障碍辅助到企业级语音/视听代理的四象限落地版图，及底部安全升级与官方坦承的能力边界。</figcaption></figure>

## 4. 无障碍场景的人文温度，与全双工视频时代的安全护栏及坦承局限

全篇最打动人心的段落，并非冰冷的榜单分差，而是实时视听 AI 对残障群体的赋权[^5]。继此前帮助行动受限人群仅凭语音操控电脑的 **Skydive** 之后，OpenAI 与长期服务盲人及低视力人群的应用 **Be My Eyes** 深度测试了 `GPT-Live-1.2` 实时视频。Be My Eyes CEO **Mike Buckley** 指出，模型正赋予视障群体前所未有的日常独立性——无论是陪孩子检查作业、出门见朋友前把关穿搭妆容，还是在路边提醒出租车已停靠。

一位名为 **Danielle** 的 Be My Eyes 盲人用户分享了她人生第一次在实时视频指导下完成「轻烟熏眼妆」的经历：

> “Today, live video walked me through a lighter smoky eye. I've never done one that minimal before, and this was a brand new selection of eyeshadow colors. It guided me correctly, advised me on very light product placement because pressed powder is a nightmare, and it made sure I was symmetrical. There has been no model that can react quickly enough to do this before... I've avoided eyeshadow palettes for my whole life. This will change people's lives who have never had this freedom before.”
> —— Danielle，Be My Eyes 视障用户

当 AI 开始连续注视真实物理世界，安全评测的维度也随之从纯听觉扩展到视听联合风险治理[^6]。OpenAI 在沿袭历代语音模型安全训练与防线的基础上，为 `GPT-Live-1.2` 新增了面向实时视频的专项安全训练，让模型主动识别视频画面中的风险线索并在组织语音回复时审慎权衡；评测体系亦同步扩容——音频侧重点覆盖更贴近日常对话的敏感话题与**青少年互动**保护，视频侧则结合**实拍影像与合成影像**构建全新风险基准。最终评测表明：`GPT-Live-1.2` 在绝大多数音频安全基准上优于 `GPT-Live-1.1`，在视频安全基准上优于已退役的 **Advanced Voice Mode**，而普惠轻量版 `GPT-Live-1.2 Quip` 的安全表现则与 `GPT-Live-1.1 Quip` 基本持平（完整安全测试细节收录于独立发布的《GPT-Live 1.2 System Card》）。

文章结尾同样保留了清醒克制的工程态度：实时视频并非万无一失，在真实移动与复杂光线场景中，当前模型仍可能**漏看快速移动的动作、误读尺寸过小的印刷文字，或误判用户已完成某个实际被跳过的步骤**，OpenAI 将在后续版本中持续迭代打磨实时视觉体验。

## 原文还深入探讨了

- **多语种与自然音色大规模扩容**：ChatGPT 新增 **15 款音色**（覆盖英式/印度/澳大利亚/爱尔兰英语、埃及阿拉伯语、普通话、西班牙本土西语及土耳其语），使端侧总计达到 **11 种语言、41 款独特音色**；OpenAI API 同步新增 **10 款音色**（土耳其语、普通话、西语、韩语、埃及阿拉伯语及印度英语），API 可选音色总数达 **40 款**，口音更地道一致[^1]。
- **8 条评测方法论细节**：`ProactiveVideoQA`、`Charades` 与 `RepCount-A` 沿用 **Thinking Machines Lab** 提出的流式评测协议；`Gemini 4 Live` 仅报告了 `ProactiveVideoQA` 的 `WEB+EGO` 子集，而在该同口径子集上 `GPT-Live-1.2` 同样取得 **50.6%**；`AV-SpeakerBench` 经 OpenAI 改造为流式语音播报题干并叠加原视频音轨评测；语音榜单综合引用 **Artificial Analysis** 与 **τ-bench** 公开成绩，并补测缺项（带 `*` 标注），打断与附和、旁白与背景语音均按等权重计算[^2]。

---

*来源：OpenAI 官方发布博客《[Introducing GPT-Live-1.2 with full-duplex video](https://openai.com/index/introducing-gpt-live-1-2/)》（2026-12-18 发布）。*

[^1]: 见原文开篇导语、「Native full-duplex video」与「Improved intelligence and naturalness」小节，及官方页面三轨演示说明（User / GPT-Live-1.2 / GPT-6.3）。
[^2]: 见原文「Evaluations」双组完整数据表及文末 8 条「Evaluation notes」（含 Thinking Machines Lab 流式协议、Artificial Analysis 与 τ-bench 口径）。
[^3]: 见原文「Show ChatGPT what you see」五类高频生活与屏幕共享场景说明。
[^4]: 见原文「Build audio-visual agents with the OpenAI API」及 Fin、HubSpot、Sable、noon E-Commerce 四家客户实测证言。
[^5]: 见原文「Building on our commitment to empower everyone」（Skydive 项目衔接、Be My Eyes CEO Mike Buckley 与视障用户 Danielle 原话）。
[^6]: 见原文「Safety」与「Availability & limitations」小节（含 Advanced Voice 退役通告、系统卡链接及三类已知视频失误场景）。
