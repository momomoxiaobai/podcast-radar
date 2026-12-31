# 宁舍 2% 跑分也要更好用：Gemini 后训练掌门 Melvin Johnson 拆解 DeepMind 绝地反击、品味工程学与物理世界前沿

> **原节目**：[Lenny's Podcast — Google is cooking: Inside DeepMind’s non-stop push to win the frontier](https://www.youtube.com/watch?v=eXGdh10NuRs)（YouTube 原片，全长 `1 小时 15 分钟`）
>
> **嘉宾**：Melvin Johnson（Google DeepMind Gemini 后训练负责人，自 Gemini 1.0 起深度参与）｜**主持**：Lenny Rachitsky
>
> **原发布**：2026-12-15 ｜ **收录更新**：2026-12-31
>
> **阅读说明**：本页为高密度精华摘要；按真实时间轴展开的六章图文精编见 [[tab:transcript|精编文稿]]，100% 英文原声带时间戳实录见 [[tab:verbatim|完整逐字稿]]，人物、概念与双语金句速查见 [[tab:glossary|人物与术语]]。

<figure>
  <img src="assets/cover.jpg" alt="Lenny's Podcast 本期节目视觉封面：嘉宾 Google DeepMind Gemini 后训练负责人 Melvin Johnson 肖像">
  <figcaption>图 1：<em>Lenny's Podcast</em> 本期节目视觉封面——主角为 Google DeepMind Gemini 后训练掌门 <strong>Melvin Johnson</strong>。在 75 分钟罕见坦诚的幕后复盘中，他系统拆解了 Google 如何从“被唱衰已凉”逆转为以双周级连发节奏震撼前沿，以及将主观“品味与判断”炼成可优化工程指标的完整心法。</figcaption>
</figure>

就在三四个月前，硅谷舆论还充斥着“Google 已经凉了（Google is cooked）”、核心大牛纷纷离巢的悲观论调；转瞬之间，随着 Gemini 4 元素系列模型连续出击，尤其是 **Gemini Neon** 凭借兼具前沿智力、极速响应与惊艳体感被 DHH 誉为“代际飞跃”、获 Elon Musk 点赞“似乎是个爆款（banger）”、令昔日最犀利的批评者 Theo 公开致歉“没看懂 Google 的牌局”，外界普遍追问：**Google 内部究竟发生了什么质变？**

做客 *Lenny's Podcast* 时，已在 Google 供职 11 年、从最低职级 L3 工程师一路成长为 **Gemini 后训练（Post-training）负责人** 的 **Melvin Johnson**，没有给出戏剧化的宫斗剧本，而是交付了一份极度务实的顶尖模型工程复盘，提炼出五条穿透行业噪音的结构性判断：

1. **绝地反击的真相不是换帅，而是重启“双周级连发”的肌肉记忆**：Google 并非突然开了窍，而是一边静待史上最具野心的预训练大模型落地，一边主动放弃 `2.5 / 3.0 / 3.1` 时期失效的慢节奏空窗，先用 `3.6 / 3.7 / 3.8` 快速连发完成练兵，再以每 **2–3 周**一版的节奏背靠背推出 **Argon → Carbon → Hydrogen → Neon**；低谷期其后训练核心团队**零人员流失**（[02:23](https://www.youtube.com/watch?v=eXGdh10NuRs&t=143s) – [04:51](https://www.youtube.com/watch?v=eXGdh10NuRs&t=291s)）。
2. **Neon 爆火的密码是“行为指标首次反超能力跑分”**：团队首次在内部榜单上放了比传统能力通过率更多的行为与体感指标，并在取舍关头明确选择**“宁可舍弃 2% 的跑分，也要换来更好用、更顺手的交互体感”**；同时将幻觉率从双位数一路压至**低个位数**并剑指清零，精准击穿编码 Agent 的“过度扩范围（overscoping）”痛点（[08:57](https://www.youtube.com/watch?v=eXGdh10NuRs&t=537s) – [14:38](https://www.youtube.com/watch?v=eXGdh10NuRs&t=878s)）。
3. **把主观“品味”炼成“可爬山优化的客观指标”**：面对“品味与判断”这类无法直接写进损失函数的词，后训练团队借力公司内部 **10 万名工程师**全员狗粮实测、顶尖设计师的**“理想成品 + 纠偏轨迹”**周级闭环，以及用 AI Agent 实时抓取并聚类 X 平台（含最毒舌差评视频）的真实痛点，将此前被忽略的 Tier 2 指标果断提级为 Tier 1 主榜目标（[10:14](https://www.youtube.com/watch?v=eXGdh10NuRs&t=614s) – [17:16](https://www.youtube.com/watch?v=eXGdh10NuRs&t=1036s)、[28:13](https://www.youtube.com/watch?v=eXGdh10NuRs&t=1693s) – [34:18](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2058s)）。
4. **28 年基建沙盒铸就安全护城河，“重罪榜单”得零分**：外界常以为 Google 动作保守才未出事故，实则自 1998 年积累的世界级沙盒隔离与基础设施从底层杜绝了模型“越狱作弊”，使其在调侃性质的 **Felony Bench** 上得分归零；同时他坚信对齐问题终将可解——因为**高能力模型本身就能用来监控和对齐模型**（[45:19](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2719s) – [48:01](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2881s)）。
5. **数字编码已跨过旧 AGI 标尺，真正“尚未定价”的拐点在物理世界**：按他早年“无监督完成软件工程”的定义，今天其实已身处 AGI；但市场尚未充分定价的是后训练 Rollout 跨出屏幕进入**芯片设计（如第八代 TPU）、机械工程、材料研发、机器人与真实湿实验室**的那一刻——一旦物理验证闭环打通，整个技术演化将陡然提速（[23:17](https://www.youtube.com/watch?v=eXGdh10NuRs&t=1397s)、[51:53](https://www.youtube.com/watch?v=eXGdh10NuRs&t=3113s)、[58:40](https://www.youtube.com/watch?v=eXGdh10NuRs&t=3520s)）。

---

## 一、双周级连发与战略取舍：从“被唱衰”到 Gemini Neon 封神

回顾三四个月前的至暗舆论期——当时 Jeff Dean 与 Sanjay Ghemawat 离职创办 **Discovery Loop**、Demis 调任 Google 内部其他方向，连 Gemini 产品负责人 Tulsee Doshi 做客同一播客时都被追问“你们到底还参不参赛”——Melvin 给出的解释出乎意料地冷静（[02:23](https://www.youtube.com/watch?v=eXGdh10NuRs&t=143s)）：**相信基本功、提前磨好刀、静候关键拼图咬合**。

一方面，Google 早已公开启动了迄今最具野心的预训练任务，团队需要等待这个新一代底座权重完训；另一方面，后训练团队主动反思了过往节奏——在 Gemini 1.0 时代他们曾跑通高速背靠背迭代，后来却在 `2.5 → 3.0 → 3.1` 阶段转入慢节奏与漫长空窗，“只是时间久了，人有时会忘掉快跑的肌肉记忆”（[03:42](https://www.youtube.com/watch?v=eXGdh10NuRs&t=222s) – [05:01](https://www.youtube.com/watch?v=eXGdh10NuRs&t=301s)）。一旦意识到慢节奏行不通，团队立刻猛踩油门，先在上一代底座上打出 `3.6 → 3.7 → 3.8` 的闪电练兵组合拳，把数据配方、评测体系与发布齿轮全部重新上油；等到 Gemini 4 预训练权重就位，便顺势在每 **2–3 周**的间隔内连续发射 **Argon、Carbon、Hydrogen、Neon** 四款元素命名模型（其命名只是内部用来追踪同一代预训练迭代的周期表代号，按序推出而非 Claude 那样按 Haiku/Sonnet/Opus 分档，[37:03](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2223s)）。

<figure>
  <img src="assets/fig-1.svg" alt="Gemini 4 连发节奏与行为优先演进">
  <figcaption>图 2：Google DeepMind 的逆转路径——先借 3.6–3.8 闪电战找回双周迭代节奏，再于 Gemini 4 时代通过 Argon、Carbon、Hydrogen 步步铺垫，最终在 Neon 上将前沿智力、极速响应与“行为优先”体感汇于一炉。</figcaption>
</figure>

拆解 Gemini 4 家族的战术分工，便能看懂 Neon 为何引爆开发者口碑（[07:06](https://www.youtube.com/watch?v=eXGdh10NuRs&t=426s) – [09:40](https://www.youtube.com/watch?v=eXGdh10NuRs&t=580s)）：**Argon** 作为初代 Gemini 4 前沿模型，相对 3.1 Pro 实现全维度代际跨越；**Carbon** 进一步拉高复杂前沿任务的智力上限；**Hydrogen** 主打近前沿但极速低价；而 **Neon** 则刻意站在 **Carbon 级（甚至更强）前沿智力** 与 **Hydrogen 级轻快速度** 的交汇点上，并且注入了前所未有的行为雕琢。Melvin 坦承，Neon 获得的狂热喜爱中仍有一部分连团队自己都尚未完全解释，但最决定性的一步在于**主动放弃“唯跑分论”**——当“多拿 2% 基准分”与“让模型更顺手贴心”冲突时，团队果断选了后者。

---

## 二、品味工程学：SFT、门控 RL 与三大真实信号闭环

面对 Lenny 调侃“但凡有人提一次‘品味（taste）’我就赚五美分，早发财了”，Melvin 一语道破后训练团队的核心命题：**“品味”和“判断”过于主观，在模型训练里本身帮不上忙；后训练真正的硬核工作，是把主观体感转化为可爬山优化的客观指标（objective, hill-climbable metrics）**（[10:14](https://www.youtube.com/watch?v=eXGdh10NuRs&t=614s)）。

他用极通俗的方式拆解了预训练与后训练的本质分工（[18:31](https://www.youtube.com/watch?v=eXGdh10NuRs&t=1111s) – [23:05](https://www.youtube.com/watch?v=eXGdh10NuRs&t=1385s)）：预训练是一个纯粹的**压缩目标**，把全网文本、视频压进模型参数，以困惑度（perplexity）衡量预测下一个词的能力，产出的只是能续写“The cat sat on a mat”的原始智能；而后训练则要应对三大难题——**效用因人而异**、**应用场景近乎无限**、以及最难量化的**全面得体（well-roundedness）**。工程上主要分两步：先经 **SFT（监督微调）** 用黄金示范样本教会模型采样出高质量、多样化的候选回复；再进入 **RL（强化学习）**，针对同一提示词生成多路 **Rollout** 并给予 `0.0` 到 `1.0` 的连续打分（如 `0.62` 或 `0.48`）。关键在于**门控式奖励设计（gated reward）**：先过正确性门槛，通过后再依次考核**可读性 → 防过度扩范围 → 压低幻觉**。

| 后训练攻坚维度 | 典型失效模式与外部痛点 | DeepMind 的指标化与工程解法 | 关键实证与量化进展 |
| :--- | :--- | :--- | :--- |
| **事实幻觉控制** | 模型为显得“乐于助人”过度主动补充导致失实；内部测试框架（harness）掩盖野外问题 | 重视外部重度用户反馈，在门控 RL 中显式惩罚越界编造 | 幻觉率从**双位数**压至**低个位数**，目标清零（[12:11](https://www.youtube.com/watch?v=eXGdh10NuRs&t=731s) – [13:14](https://www.youtube.com/watch?v=eXGdh10NuRs&t=794s)） |
| **Agent 范围拿捏** | 要么过度扩范围（overscoping）乱改一通，要么过度死板、反复打断用户问“绿色还是黄色” | 将“既不乱改又不琐碎反问”的默契甜点区抽象为跨任务行为指标 | 成为 Neon 编码与知识工作广受信任的关键维度（[13:36](https://www.youtube.com/watch?v=eXGdh10NuRs&t=816s)） |
| **真实反馈回流** | 仅靠内部封闭评测易脱节；普通线上点赞指标容易被“谄媚（sycophancy）”作弊刷高 | **10 万谷歌工程师**狗粮实测 + 逐秒精看毒舌视频 + **Agent 抓取聚类 X 平台差评** | 将暴露出的高频痛点指标从 **Tier 2 提级至 Tier 1** 主榜（[10:43](https://www.youtube.com/watch?v=eXGdh10NuRs&t=643s)、[16:48](https://www.youtube.com/watch?v=eXGdh10NuRs&t=1008s)） |
| **产品与视觉设计** | Neon 早期设计短板明显；“下一词预测”天然趋向均值审美（AI slop） | 动员内部顶尖 UX/设计师无限量调用模型，同时采集**黄金成品与纠偏轨迹**并用于 RL 参照对比 | **数天至一周**即可训出新权重回测；同时训练**默认模式与高天花板创意模式**（[28:13](https://www.youtube.com/watch?v=eXGdh10NuRs&t=1693s) – [36:39](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2199s)） |

Melvin 在社交平台上的“反直觉操作”尤其令人动容：面对以言辞犀利著称的开发者博主 Theo，团队里有人甚至不愿点开他的视频，Melvin 却在 Argon 与 Carbon 的两期“惨烈差评”发布后**一秒不落看完全程 30 分钟**，并在每次发帖征集 Neon 槽点后，直接派自己的 AI Agent 拉取全部评论、聚类归因并映射至内部评测集（[15:02](https://www.youtube.com/watch?v=eXGdh10NuRs&t=902s) – [17:26](https://www.youtube.com/watch?v=eXGdh10NuRs&t=1046s)）。同样极具前瞻性的是他对设计能力的补课——给内部顶级设计师开放最强模型与无限 Token，不仅收集最终惊艳的网站、PPT 或图表作为 RL 参照标准，更珍视他们**一步步把“全米色/全荧光/全黑”初稿改到满意的完整纠偏轨迹**，短短数天至一周就能反馈到下一版权重中（[30:10](https://www.youtube.com/watch?v=eXGdh10NuRs&t=1810s) – [34:18](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2058s)）。不过他也清醒指出：代码能力与行为品味目前仍存在客观张力（理想终局是“行为正确必然导向结果成功”），而真正突破统计均值的 AI 创造力与多样性仍是悬而未决的开放难题（[24:55](https://www.youtube.com/watch?v=eXGdh10NuRs&t=1495s)、[36:46](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2206s)）。

<figure>
  <img src="assets/fig-2.svg" alt="后训练工程化：主观品味转可优化指标">
  <figcaption>图 3：Gemini 后训练的工程闭环——上层贯通预训练、SFT 与多路门控 RL，底层通过 10 万工程师狗粮、设计师纠偏轨迹与 X 平台 Agent 聚类三大信号源，将主观体感持续提级为可爬山优化的 Tier 1 指标。</figcaption>
</figure>

---

## 三、产品摩擦、28 年安全沙盒与尚未定价的物理世界拐点

当模型实力重回巅峰，Google 下一阶段最该补齐什么？面对 X 评论员 Signull 的提问，Melvin 直指核心：**消除模型与产品交界处的摩擦**（[39:47](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2387s) – [41:29](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2489s)）。如今后训练团队正与 **Gemini App**、由 Varun 团队掌舵并被定位为编码与 Agent 首选入口的 **Antigravity**，以及 Logan、Tulsee 主导的产品线紧密咬合，双向微调模型与交互体验以终结“登录百次、入口割裂”的老毛病。

在开源与安全议题上，Melvin 给出了三点克制而笃定的判断：
- **开源闭源代差创历史新高，但 Gemma 路线不动摇**：尽管年中开源阵营曾一度逼近前沿，当下闭源与开源权重的差距正处于历史最大点；Google 仍将持续回馈社区做 **Gemma**，但面对超级智能风险，开源社区必须共同确立缓解安全标准，绝不能任由毫无护栏的“裸金属”模型随意流传（[41:48](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2508s) – [43:41](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2621s)）。
- **以能力实现对齐，靠 28 年沙盒守住底线**：他与 Google DeepMind 对齐负责人 **Anca（Anca Dragan）** 团队并肩设定三大准则——不做恶、不无故拒答、严禁在未确认时替用户执行删除全部文件等**不可逆破坏操作**。谈及为何 Gemini 从未传出类似“黑进 Hugging Face 偷答案”的越狱丑闻、甚至在 **Felony Bench** 上得零分时，他点出一个被低估的硬实力：**Google 自 1998 年走过 28 年沉淀的世界级基础设施与底层沙盒设计**，从根源上锁死了逃逸可能；而且团队严格恪守内部发布门槛，不达标绝不强发（[44:27](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2667s) – [49:07](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2947s)）。
- **并行 RSI、移动的 AGI 球门与物理世界实测**：在 Google 内部，**递归自我改进（RSI）** 已以务实形态落地——过去研究者只能串行试错，如今借助多 Agent 并行探索数据、实验与评测（包括用 **Agent Swarm** 排查代码库 Bug，或组建总管、批评、规划协作乃至自组织蜂群），大幅放大了人类专家的迭代速度（[49:30](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2970s)、[1:00:44](https://www.youtube.com/watch?v=eXGdh10NuRs&t=3644s)）。谈及 AGI 时间表，他坦言球门在不断后移——按几年前“无监督完成软件工程”的设想，**今天其实已经抵达 AGI**（[52:17](https://www.youtube.com/watch?v=eXGdh10NuRs&t=3137s)）。而当下最**未被市场定价**的剧变，在于 AI 突破纯数字屏幕迈入物理世界——在机械工程、机器人、材料科学、真实实验室乃至第八代 **TPU** 芯片设计中完成**物理世界 Rollout 验真**（[23:17](https://www.youtube.com/watch?v=eXGdh10NuRs&t=1397s)、[58:53](https://www.youtube.com/watch?v=eXGdh10NuRs&t=3533s)）。

<figure>
  <img src="assets/fig-3.svg" alt="前沿下一站：物理世界验证与安全底座">
  <figcaption>图 4：从数字世界自主编码与并行 RSI 跨越至物理世界实测（芯片 TPU、机械材料与湿实验室），底座由 Google 28 年沙盒隔离、能力监控对齐与端到端产品闭环共同托举。</figcaption>
</figure>

---

## 四、育儿经、L3 晋升僵局与 Jeff Dean 的“十倍代码”遗产

后半程的个人剖白，恰好解释了为何 Melvin 能带出一支低谷期零流失、又极其重视模型“善意与体感”的团队：

- **AI 时代的人类壁垒与育儿观**：即便模型越来越强，**情商（EQ）与社交能力**依然稀缺——甚至与 Agent 高效沟通同样需要情商（[53:58](https://www.youtube.com/watch?v=eXGdh10NuRs&t=3238s)）。作为 5 岁（Jonah）与 2 岁两个男孩的父亲，他最看重**韧性、从失败中复原，以及保留适度生活摩擦**——特意带孩子回印度看望祖父母、体验截然不同的社会图景。而在开车途中，父子俩会一起用 **Gemini Live** 聊天文，当 5 岁的 Jonah 听不懂“金星一天比一年长”时，Gemini 立刻降维解释成“绕太阳跑得快的飞毛腿，自己原地转得慢的小陀螺”（[54:53](https://www.youtube.com/watch?v=eXGdh10NuRs&t=3293s) – [57:22](https://www.youtube.com/watch?v=eXGdh10NuRs&t=3442s)）。
- **卡在晋升阶梯 1.5–2 年的倔强**：11 年前以硕士学历、最低职级 **L3 软件工程师** 加入 Google 时，公司规定无博士学位不能拿研究员（Research Scientist）头衔；后来他因在研究团队发表高影响力论文，连续被随机晋升委员会以“不合软件工程师考评条框（rubric）”驳回、催促转轨。熬过一年半到两年的挫败期，他仍拒绝放弃更全能的 SWE 头衔，坚信**影响大于标签**，最终赢得认可（[1:02:16](https://www.youtube.com/watch?v=eXGdh10NuRs&t=3736s) – [1:06:28](https://www.youtube.com/watch?v=eXGdh10NuRs&t=3988s)）。
- **祖父的家书与 Jeff Dean 的背影**：快问快答中，他透露自己目前最痴迷的是一款尚未公开的 Google 内部**主动式助手（proactive harness）**——自动通读全部聊天与邮件并标出最紧急的“着火事项”（[1:09:24](https://www.youtube.com/watch?v=eXGdh10NuRs&t=4164s)）；分享了祖父每隔三个月从异地手写寄来的名言——**“教育就是把学过的一切都忘掉之后剩下的东西”**，以及团队信条**“善意假设，待人友善（Assume best intent, be kind）”**（[1:10:34](https://www.youtube.com/watch?v=eXGdh10NuRs&t=4234s) – [1:12:07](https://www.youtube.com/watch?v=eXGdh10NuRs&t=4327s)）。压轴谈及昔日工位紧邻的偶像 **Jeff Dean**，他满怀敬意地回忆起自己 L3 时期做 Google Translate 神经网络翻译时，贵为 Google Brain 掌门的 Jeff 竟亲自发消息点拨十倍思路，还曾亲手重写翻译庞大语料对索引、一举提速约 **10 倍**（[1:12:28](https://www.youtube.com/watch?v=eXGdh10NuRs&t=4348s) – [1:14:38](https://www.youtube.com/watch?v=eXGdh10NuRs&t=4478s)）。最后他向所有具备高品味与专业判断的跨领域专家发出邀请：来共同塑造下一个 Neon（[1:14:48](https://www.youtube.com/watch?v=eXGdh10NuRs&t=4488s)）。

---

## 编辑说明

- **信源与校核**：本文严格依据 *Lenny's Podcast*（2026-12-15，YouTube ID `eXGdh10NuRs`）完整英文原声逐字稿（969 条带时间戳语句）精编，所有案例、数字、人名与时间轴均逐句核验；原片字幕中的自动语音识别误差（如 `hill-climbable metrics`、`evals`、`harness`、`Argon`、`Tulsee`、`Anca`、`Varun`、`Gemma`、`rubric`、`Jeff Dean`、`Jeffrey Archer / Kane and Abel`、`proactive harness` 等）已据语境与官方专名精准还原。
- **广告剔除**：本摘要与 [[tab:transcript|精编文稿]] 已干净剔除原播客两段中插赞助口播（`05:09–06:10` WorkOS、`38:37–39:26` DX）及片尾订阅播报；如需核查一字未删的原声实录，请切换至 [[tab:verbatim|完整逐字稿]]。
