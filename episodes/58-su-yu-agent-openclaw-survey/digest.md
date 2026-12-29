# Agent 的综述：OpenClaw 引爆“ChatGPT 时刻”后，为何持续学习与广义世界模型才是终极战场

> **原节目**：[《张小珺 Jùn｜商业访谈录》第 139 期《【Agent 的综述】和苏煜聊 Agent 技术史、OpenClaw Moment、边界的消弭和社会的辐射》](https://www.xiaoyuzhoufm.com/episode/69f3857a5c60a99573fea0c2)（2 小时 18 分钟 · [校读归档](https://github.com/learner20230724/zhangxiaojun-transcripts/tree/main/%E5%BC%A0%E5%B0%8F%E7%8F%BA%E5%95%86%E4%B8%9A%E8%AE%BF%E8%B0%88%E5%BD%95/139.%20%E3%80%90Agent%E7%9A%84%E7%BB%BC%E8%BF%B0%E3%80%91%E5%92%8C%E8%8B%8F%E7%85%9C%E8%81%8AAgent%E6%8A%80%E6%9C%AF%E5%8F%B2%E3%80%81OpenClaw%20Moment%E3%80%81%E8%BE%B9%E7%95%8C%E7%9A%84%E6%B6%88%E5%BC%AD%E5%92%8C%E7%A4%BE%E4%BC%9A%E7%9A%84%E8%BE%90%E5%B0%84)）
>
> **嘉宾**：苏煜（俄亥俄州立大学计算机系教授、2025 年斯隆研究奖得主、Neocognition 创始人）｜**主持**：张小珺
>
> **原发布**：2026-05-01｜**收录更新**：2026-12-29
>
> **阅读说明**：这里是精华摘要，完整六章对话实录见 [[tab:transcript|精编文稿]]，零删节原声实录见 [[tab:verbatim|完整逐字稿]]，人物与术语速查见 [[tab:glossary|人物与术语]]。

<figure>
<img src="assets/cover.svg" alt="Agent 的综述：苏煜深度访谈封面图">
<figcaption>图 0：本期核心框架——跨越六十年三代演进、以语言与代码织物打破边界后，Agent 正从 OpenClaw 时刻迈向以“广义世界模型”为目标的持续学习。</figcaption>
</figure>

2026 年，AI 从第一幕 Chat 全面步入第二幕 Agent。在 2 小时 18 分钟的技术综述中，长期深耕语义解析与 Language Agent、带出 **Mind2Web、SeeAct、UGround、MMMU** 等标杆工作、并于 2025 年搬至硅谷创立 **Neocognition**（种子轮融资 **4,000 万美元**）的俄亥俄州立大学教授苏煜，梳理出一套贯穿六十年的系统坐标：**Agent 的本质是在复杂环境中执行目的性活动的实体，核心能力是广义 Memory 与广义 Autonomy；过去三年语言脚手架引爆了“压缩时间线”演化，OpenClaw 以 24 小时在线与开源 YOLO 触发了媲美 ChatGPT 的交互拐点；所有终端与接口边界正借 Coding 底层织物急速消弭，但 GUI 绝不会消失；通用 Agent 60%–70% 成功率与专家级稳定之间的鸿沟，决定了持续学习与广义世界模型才是真正的终极战场。**

## 六十年三代演进：语言脚手架为何引爆“压缩时间线”

Agent 并非新概念，而是贯穿 AI 始终的主线。苏煜给出三要素定义：它首先是一个有边界的**实体（Entity）**，其次在特定**外界环境（Environment）**中运行，最后持续开展**有目的性的活动（Goal-directed activities）**——从动物到人类皆符合这一定义。为了在复杂世界中达成目标，任何 Agent 都依赖一体两面的双核心能力：**广义 Memory**（知识的表达、获取、更新与遗忘，涵盖语义、日常与骑车般的过程性记忆）与 **广义 Autonomy**（感知、推理、决策与行动）[^1]。

以这套标尺回望，AI 智能体历经六十年三代跃迁：

| 演进代际 | 时期 | 广义 Memory（表征） | 广义 Autonomy（推理与行动） | 代表工作与核心瓶颈 |
| :--- | :--- | :--- | :--- | :--- |
| **第一代：Logical Agent** | 1950s–1990s | 有限的一阶谓词逻辑陈述 | 逻辑推理引擎（Inference Engine）问答 | 专家系统；陷入**知识获取瓶颈**，触发 80–90 年代 AI 寒冬；1995 年《AIMA》集大成 |
| **第二代：Neural Agent（做深）** | 2000s–2020 | 10M–100M 参数小型前馈网络 | 隐式、固定算力（单次 forward pass） | Deep RL、Atari、AlphaGo、Dota/星际；样本效率极低（需玩几百万盘） |
| **第二代：Semantic Parsing（做广）** | 2000s–2020 | 形式化语义表示（知识图谱/数据库） | 将自然语言映射为机器可执行指令 | Percy Liang、Luke Zettlemoyer 等；受限于特定环境与窄先验 |
| **第三代：Language Agent** | 2022 至今 | 经语言预训练压缩形成的世界表征 | CoT 弹性自适应算力 + 代码/GUI 全能行动 | CoT、ReAct、Mind2Web、Toolformer、UGround、Claude Code、OpenClaw |

<figure>
<img src="assets/fig-1.svg" alt="Agent 六十年三代演进与压缩时间线">
<figcaption>图 1：Agent 六十年三代演进曲线。前期逻辑与神经/语义双轨铺垫半个世纪，2022 年后大语言模型作为脚手架引爆指数级压缩演化。</figcaption>
</figure>

苏煜指出，这与地球生命史惊人同构：从有机物到真核细胞、哺乳动物各花十亿年，智人仅占沧海一粟，却在语言诞生后的近五六千年迎来文明大爆炸。在 AI 中，大语言模型绝非“随机鹦鹉”，其预训练本质是把表层语言压缩成内在世界表征；**Chain-of-Thought（CoT）**则让模型遇难多生成 token，每一次 forward pass 都投入额外算力，首次打破神经网络固定算力的枷锁，实现**弹性自适应推理（Adaptive Computing）**。正因如此，过去三年发生了堪比过去数十年的演化：2022 年 **CoT、ReAct、SayCan、LLM-Planner** 与首个 LLM 网页智能体 **Mind2Web** 破土；2023 年 **Toolformer**（微软高管全公司传阅）、**AutoGPT**（速冲 10 万星、今达 18 万星）、多模态 **SeeAct / MMMU**、**WebArena** 与 **SWE-bench** 齐飞；2024 年 **OSWorld** 与苏煜组 **UGround** 确立“视觉感知 + 像素动作”的拟人具身范式，随即被 **Claude Computer Use** 与 **OpenAI Operator** 采纳；2025 年下半年 **Opus 4.5** 配合 **Claude Code** 在一两个月内令硅谷开发者几乎不再手写代码，11 月问世的 **OpenClaw** 则在 2026 年初引爆全社会[^2]。

## 边界的消弭与 OpenClaw Moment：Coding 统一接口，但 GUI 永不消亡

早期学界将智能体细分为 Web、Desktop、Mobile 或 GUI、CLI、Coding 等流派，苏煜直言这些划分全是临时性的——终局正在急速收敛为 **Universal Digital Agent（通用数字智能体）**。他高度赞赏 Anthropic CEO **Dario Amodei** 的判断：**Coding 是数字世界最根本的底层织物（fabric）**，一切都可由代码表达，连图形界面本身也是代码渲染的产物，因此 Coding 正在主导打破所有手段边界。而且编程语言本就是形式语言（formal language），依然完全隶属“Language Agent”范畴。

<figure>
<img src="assets/fig-2.svg" alt="边界消弭与通用数字 Agent 汇聚棱镜">
<figcaption>图 2：各垂类终端与交互路径经 Coding 底层织物汇聚为 Universal Digital Agent，并折射出 OpenClaw 交互爆发与 GUI 长期存续两大现实。</figcaption>
</figure>

在这一技术底座就绪之际，**OpenClaw** 复刻了当年的 **ChatGPT Moment**。正如 ChatGPT 前已有 BERT、ELMo、GPT-1 至 GPT-3 铺垫，OpenClaw 代码库在研究员眼中“并无全新算法”，却完成了两重交互破冰：一是通过 WhatsApp 等即时通讯入口与独立常驻环境实现 **24 小时 Always-on**；二是借开源身份大胆 **“YOLO it”**，撤掉大厂和学界因安全顾虑层层套上的权限锁，让大众直观震撼于 Agent 已具备的威力。连锁反应立竿见影：**Claude Code** 快速吸收相关特性，**OpenAI** 砍掉实验项目全面转向生产力与编码，英伟达**黄仁勋**呼吁每家企业都要有 **Claw Strategy**，连近期多起裁员潮也与市场对 Agent 能力的重估密切相关[^3]。

有趣的是中美温差：美国热潮仍集中在科技与开发者圈深挖，中国却迅速全民出圈——地方政府推、街头巷尾聊，甚至出现子女太忙、家中老人抱着电脑去线下活动找人装 OpenClaw，也有人花钱装完用不起来又花钱卸载。苏煜援引 Google 前 CEO **Eric Schmidt** 的判断指出：当基座模型跨过“good enough”商业门槛，中国极快的应用层执行力反而成为巨大红利。

面对“Agent 时代 GUI 会被 CLI 和 MCP 淘汰吗”的争论，苏煜给出斩钉截铁的否定：第一，人是天生视觉动物，HCI 研究证实可视化让大脑理解快零点几秒，且 GUI 是结果校验（validation）、赢得信任与审计的刚需；第二，GUI 是数字世界 **99%** 存量软件的事实接口，内部编码了大量隐性业务逻辑与约束，且相比 1D 文本，2D 视觉表达复杂关系更高效；第三，要算**经济账与人性账**——银行等关键基建至今仍在跑几十年前的 **COBOL**，绝不会因新标准出现就全球推翻重写[^4]。

> “或许个体深度思考并不一定需要语言，因为你已通过学习将其内化为神经直连；但人类文明离不开语言——一切尖端工业都建立在符号化的语言、图表与代码之上。”
> —— 苏煜回应“世界模型是否需要语言”（`01:36–01:40`）

## 大一统破局：以“广义世界模型”统一持续学习、专业化与安全

通用智能越廉价，真正的差异化就越来自 **Specialization（专业化智能）**。苏煜反驳“单一巨无霸通吃数字世界”的叙事：现实世界由**几百万个小世界**构成，每个岗位、公司与软件的总熵近乎无限，没有单一模型能全部吞下。同理，所谓 **SaaSpocalypse（软件末日论）**虽压垮了传统 SaaS 的高利润率与估值，但软件不会被全部重写，而是正拼命自救，从卖 **Tool（工具）** 转型为直接交付结果的 **Labor / AI Employee（劳动力市场）**。

如今通用 Agent 面临的共同天花板清晰可见：丢给 Claude Code 或 OpenClaw 一个非高度专业任务，大约有 **60%–70%** 概率摸索成功，剩下 **30%–40%** 却莫名翻车，且速度慢、极其烧前沿模型 token。苏煜以人类实习生作比：刚入职时一无所知，却能 **learning on the job**，迅速摸清公司显性与隐性的组织架构（到底谁说话管事、找谁审批）、业务工作流以及与同事协作的心智模型（**Theory of Mind**），构建出该岗位的 **Micro-world Model（小世界模型）**，从而跃迁为近乎 **100%** 可靠、又快又省的专家。

<figure>
<img src="assets/fig-3.svg" alt="广义世界模型持续学习闭环与专家级性能跃迁">
<figcaption>图 3：受人脑新皮层 15 万皮质柱启发的持续学习闭环，打通真实部署、记忆内化与专业化，跨越通用 60%–70% 到专家级可靠的落差。</figcaption>
</figure>

审视当下两条主流学习路线，苏煜认为均未解透难题：模型厂的 **RL 后训练与合成 RL Gyms** 在学习速度与范畴上远逊人类；OpenClaw 与 Claude Code 流行的 **Non-parametric Learning（非参数化学习）**——从 `SOUL.md`、`SKILL.md` 演进到 **MetaHarness / AutoHarness** 自动改写框架——虽颇有潜力，单靠它同样存在明显上限。因此他提出大一统判词：**Memory、Self-learning、Continual Learning、World Model 与 Specialization 本质上是同一件事**——持续学习是手段，**广义世界模型**是目标，专家级专业化是结果，而可靠性、速度、低成本乃至大部分安全性（实习生容易踩雷，老师傅自带直觉，故许多 safety 问题归根结底是能力问题，security 则需专门针对 worst-case 防御）皆由此自然涌现。

这一路线深植神经科学：Neocognition 的“Neo”取自占人脑 **70%** 的**新皮层（Neocortex）**。它仅在两亿多年前哺乳动物才出现，演化短、DNA 编码空间有限，于是进化出高度统一的单元结构——**皮质柱（Cortical Column）**，全脑重复约 **15 万个**，却承载起视觉、语言、推理与规划全部智能。苏煜推崇 **Jeff Hawkins《千脑智能》**的洞见：每个皮质柱内置数百个小小世界模型，不仅建模物理空间，也建模数学、法治等抽象系统[^5]。

## 全球路线版图与终极隐忧：不惧奇点毁灭，忧心结构性失业

环顾 2026 年巨头版图，苏煜观察到此前分化的路线正因 **Anthropic** 打出样板而高度趋同：**OpenAI** 紧随转向生产力与编码；**Google** 模型强、生态最佳但应用落地略显模糊；国内**字节跳动**（UI-TARS、豆包手机，点名秦宇佳团队）与**智谱**（AutoGLM；2023 夏苏煜赴清华报告后曾与唐杰团队合作 AgentBench）走在前列。最耐人寻味的是两大异类豪赌：一是马斯克 **xAI** 曾立项恶搞微软的 **Macrohard**（原声作 MicroHard）欲接管知识工作，虽受内部动荡影响，但其技术可能效仿 **Tesla FSD** 走端到端纯视觉小模型路线；二是 **Jeff Bezos** 亲自回归任联席 CEO、手握 **60–70 亿美元**的低调巨兽 **Project Prometheus**，将 Computer Use Agent 切入制造、物流与基建。

解释为何包括自己在内的一批教授走出象牙塔时，苏煜直言 2025 年起 Agent 跨过了低成本 Proof-of-Concept 阶段：未来最强的学习信号来自 **Continual Learning from Deployment（从真实部署中持续学习）**，高校既缺算力 API 与工程团队，也天然难以承载大规模真实部署。而他对未来几年的预测清醒且具人文温度：持续学习必将被攻克，但他并不相信短期“AI 奇点毁灭人类”的恐慌——AI 缺乏原生目标（innate goals）、意图与生存压力；真正紧迫的危机是 **Job Displacement（大规模知识工作失业）**——若红利仅被少数巨头和资本垄断，而新岗位与再分配跟不上，社会将面临剧震。

> “如果我们一不小心，失业的速度可能会远超新工作产生的速度。研究者的责任，是推动前沿 Agent 能力的民主化——让每个有独特洞察的普通人都能把想法变成专家级 Agent，而非只被少数巨头垄断。”
> —— 苏煜谈 AI 研究者的社会责任（`00:58–01:00`、`02:08–02:10`）

## 节目里还聊到

- **PhD 答辩的“中二宣言”与非典型成长**：当年不顾导师圈劝退深耕冷门 Semantic Parsing，只因反感人沦为复杂软件的奴隶，答辩留下金句 *“Let machines understand human thinking, don't let humans think like machines.”*；出身湖南小县城，年少曾凌晨三点偷溜敲网吧后门打游戏到七点去上学（文末郑重声明切勿效仿），却坚持读完家里所有纸质书，凭“有事真能拼、底色混不吝”考入湖南省前十进清华（`00:46–00:50`、`01:58–02:05`）。
- **构念效度与 4,000 万种子轮观察**：做 benchmark 坚持 **Construct / Ecological Validity**（评测须与真实价值强正相关），**GPT-5.4** 发布的 20 余个基准中有 3 个出自其组学生；美国创投现已两极分化，中间层 VC 挣扎，唯剩 mega fund 与 boutique firm（`01:06–01:12`）。
- **快问快答必读书与论文谱系**：最爱吃**火锅**；力推 **Max Bennett《*A Brief History of Intelligence*》**（直接启发论文 *LLMs in the Imaginarium*）与 **Jeff Hawkins《*A Thousand Brains*》**；细数从 1940s 神经元模型、反向传播、AlexNet、2013 Word2Vec、2014 Attention、ResNet、Transformer 到 BERT 与 GPT 的演进脉络；一句概括核心押注：**“All the way continual learning, all the way world modeling.”**（`02:10–02:17`）。

---

*来源：《张小珺 Jùn｜商业访谈录》第 139 期《【Agent 的综述】和苏煜聊 Agent 技术史、OpenClaw Moment、边界的消弭和社会的辐射》（2026-05-01 发布，全长 2 小时 18 分钟），依据完整原声校读稿整理。*

[^1]: Agent 三要素（Entity、Environment、Goal-directed activities）、广义 Memory 与 Autonomy 框架、Logical Agent 知识获取瓶颈与 1995 年《AIMA》（Stuart Russell 亲自强调其本质是讲 Agent 的书）、Neural Agent/Deep RL 与 Semantic Parsing 双轨及 Language Agent 压缩时间线演化，见 `00:00–00:28`。
[^2]: Language Agent 三年编年史（CoT、ReAct、SayCan、LLM-Planner、Mind2Web、Toolformer、AutoGPT 18 万星、Lovable 前身 AI Engineer、SeeAct/MMMU、WebArena、SWE-bench、OSWorld、UGround、Claude Computer Use、Operator、Opus 4.5 与 Claude Code、OpenClaw），见 `00:28–00:44`。
[^3]: Coding 作为数字世界底层织物（呼应 Dario Amodei）、OpenClaw Moment 与 ChatGPT Moment 类比、WhatsApp 24 小时常驻与开源 YOLO、产业连锁反应（黄仁勋 Claw Strategy）及中美全民辐射差异（引用 Eric Schmidt），见 `00:44–01:02`。
[^4]: 语言与文明之辩（呼应 Chris Manning、Terence Deacon《The Symbolic Species》、MIT 神经科学家 fMRI 韦尼克/布洛卡区研究与“个体思考可内化、文明必靠语言”）及 GUI 永不消失的三重论证（视觉脑、99% 存量与 2D 维度、COBOL 经济与人性账），见 `01:36–01:46`。
[^5]: Neocognition 4,000 万美元种子轮、通用 Agent 60%–70% vs 专家 ~100%、SaaSpocalypse、RL 后训练与 `SOUL.md`/`MetaHarness` 双路线局限、人脑 70% 新皮层与 15 万皮质柱（Jeff Hawkins《千脑智能》）、巨头路线（xAI Macrohard、Bezos Project Prometheus 60–70 亿美元、字节 UI-TARS、智谱 AutoGLM）及未来风险与民主化倡议，见 `01:02–01:36`、`01:46–02:17`。
