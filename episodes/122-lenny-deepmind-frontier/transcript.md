# Google 正在火力全开：Gemini 后训练掌门 Melvin Johnson 75 分钟深度复盘 DeepMind 绝地反击、品味工程学、安全沙盒与物理世界前沿

> **原节目**：[Lenny's Podcast — Google is cooking: Inside DeepMind’s non-stop push to win the frontier](https://www.youtube.com/watch?v=eXGdh10NuRs)（YouTube 原片，全长 `1 小时 15 分钟`）
>
> **嘉宾**：Melvin Johnson（Google DeepMind Gemini 后训练负责人）｜**主持**：Lenny Rachitsky
>
> **原发布**：2026-12-15 ｜ **收录更新**：2026-12-31
>
> **阅读说明**：本文严格依据 75 分钟完整一手英文原声逐字稿按真实时间轴精编为六大章节，完整保留主持与嘉宾的技术深挖、尖锐追问、一线工程方法论与个人成长故事，内置精确可点击 YouTube 时间戳（已洁净剔除两段中插赞助口播及片尾订阅播报）。核心要点速览见 [[tab:digest|精华摘要]]，未删节英文原声实录见 [[tab:verbatim|完整逐字稿]]，人物、概念与双语金句见 [[tab:glossary|人物与术语]]。

<figure>
  <img src="assets/cover.jpg" alt="Lenny's Podcast 本期节目视觉封面：嘉宾 Google DeepMind Gemini 后训练负责人 Melvin Johnson 肖像">
  <figcaption>图 1：<em>Lenny's Podcast</em> 本期节目视觉封面——主角为 Google DeepMind Gemini 后训练团队负责人 <strong>Melvin Johnson</strong>。自 Gemini 1.0 起一路深耕至今的他，首次在长谈播客中系统揭秘 Gemini 4 连发（Argon / Carbon / Hydrogen / Neon）背后的工程内幕。</figcaption>
</figure>

---

## 第一章 · 绝地反击：从“Google 已凉”到 Gemini 4 双周连发与 Neon 现象

*原视频时间轴：[01:25](https://www.youtube.com/watch?v=eXGdh10NuRs&t=85s) – [09:48](https://www.youtube.com/watch?v=eXGdh10NuRs&t=588s)（前 1 分 24 秒为节目高光片头混剪；已剔除 05:09–06:10 WorkOS 赞助口播）*

### “Google 到底发生了什么质变？”——低谷期零流失与重启快跑节奏

节目开场，Lenny Rachitsky 直接抛出整个硅谷都在追问的问题（[01:25](https://www.youtube.com/watch?v=eXGdh10NuRs&t=85s) – [02:23](https://www.youtube.com/watch?v=eXGdh10NuRs&t=143s)）：Melvin 自 Gemini 1.0 时代便投身其中，如今执掌 Gemini 后训练团队，而眼下 Gemini ——尤其是 **Neon**——火得一塌糊涂，无数人将其称为“年度最佳模型”。可就在短短三四个月前，外界的共识还完全相反：“Google 彻底凉了（Google is cooked）”、“根本追不上了”、“顶尖人才全跑光了”。Lenny 回忆道，一个月前他采访 Gemini 产品负责人 **Tulsee（Tulsee Doshi）** 时，甚至当面灵魂拷问过她：“你们已经落后这么多了，到底还打不打算留在这场牌桌上？”当时 Tulsee 坚定地答复“我们当然在拼”。短短几个月翻盘至此，究竟是清除了官僚主义、更换了领导层，还是另有玄机？

Melvin 的回答出奇平静，甚至带着几分工程师特有的笃定（[02:23](https://www.youtube.com/watch?v=eXGdh10NuRs&t=143s)）：

> “老实说，我认为核心就是**相信这个过程，并等待所有拼图严丝合缝地咬合到位（believing in the process and waiting for the pieces to click）**……在我们所有人心里，这一切水到渠成从来只是‘何时发生’而不是‘会不会发生’。**我的团队没有流失哪怕一个人**，因为我们全都坚信，最终所有拼图都会扣在一起，我们一定会做出伟大的模型。”（[02:23](https://www.youtube.com/watch?v=eXGdh10NuRs&t=143s) / [03:31](https://www.youtube.com/watch?v=eXGdh10NuRs&t=211s)）

他把幕后的真实推进拆解为两条并行战线（[02:30](https://www.youtube.com/watch?v=eXGdh10NuRs&t=150s) – [03:21](https://www.youtube.com/watch?v=eXGdh10NuRs&t=201s)）：
- **预训练长线蓄力**：Google 早已公开宣布启动了迄今最具野心的预训练任务（pre-training run），整个组织需要有耐心等待这一代大模型底座完训。
- **后训练提前练兵**：在等待新一代预训练检查点（checkpoint）出炉的间隙，后训练团队没有干等，而是直接在上一代底座上发动了一轮高频闪电战——连续推出 **3.6、3.7、3.8**。在 Melvin 看来，这波密集迭代本质上正是后来 **Argon、Carbon、Neon** 背靠背连发的“实战预演（practice round）”。团队提前把后训练配方、用户需求、基准测试和评测体系全部打磨成型，只等新预训练权重一到位便立刻点火发射。

而真正发生显性转变的，是**主动重启了“快节奏迭代”的组织肌肉记忆**（[03:42](https://www.youtube.com/watch?v=eXGdh10NuRs&t=222s) – [05:09](https://www.youtube.com/watch?v=eXGdh10NuRs&t=309s)）：

**Melvin Johnson（[03:42](https://www.youtube.com/watch?v=eXGdh10NuRs&t=222s)）：** 在 Gemini 1.0 时代甚至更早，我们就尝试过这种背靠背、接连不断的快速后训练迭代；但后来我们切换到了一种慢得多的发布节奏——外界肯定注意到了，从 **2.5** 到 **3.0** 再到 **3.1**，之后很长一段时间毫无动静。我们最终清醒地意识到，**那套慢节奏根本不适合我们，我们迫切需要把快节奏找回来**。于是团队有意识地一脚油门踩到底，通过快速自我蛙跳（rapidly leapfrog ourselves）重新拉满整台机器的转速。

当 3.6、3.7、3.8 跑起来之后，整个组织对“该调配方还是换数据、该攻哪些新用户和新评测、该补哪些新能力”的敏锐度瞬间回血。Melvin 笑称，团队原本就具备快跑的能力，只是“太久没这么干，有时会暂时失去怎么快跑的肌肉记忆”。Lenny 一语总结：这简直就像把敏捷开发（agile）搬进了前沿大模型——高频上线、高频试错、加速学习。

### 现象级口碑与 Gemini 4 家族分工：为何 Neon 成为甜点区之王

跳过首段赞助口播后，Lenny 念出了一串在激烈 AI 竞赛中极不寻常的“彩虹屁”清单，全是科技圈最挑剔的意见领袖对 **Neon** 的真实评价（[06:11](https://www.youtube.com/watch?v=eXGdh10NuRs&t=371s) – [06:58](https://www.youtube.com/watch?v=eXGdh10NuRs&t=418s)）：
- Ruby on Rails 创始人 **DHH（David Heinemeier Hansson）** 直呼：“这是一次**代际飞跃（generational leap）**。”
- 正在亲自打造强力竞品模型的 **Elon Musk** 罕见发文点赞：“**Neon 看起来是个爆款（seems to be a banger）**。”
- SpaceX AI 团队的一位知名工程负责人（原声转写 Potato）感叹：“我从未想过自己会说出这句话，但我现在已经在 Cursor 里把 Gemini Neon 当主力模型天天用了（daily driving）。”
- 此前一直把 Google 喷得体无完肤的知名开发者博主 **Theo** 公开道歉：“**Google 对不起，我之前没看懂你们的牌局（I am so sorry, Google. I did not recognize your game）**。”

面对 Lenny 追问“开发 Neon 时到底设定了哪些具体目标”，Melvin 完整勾勒出整个 **Gemini 4 元素系列**的四步战略棋局（[07:06](https://www.youtube.com/watch?v=eXGdh10NuRs&t=426s) – [08:35](https://www.youtube.com/watch?v=eXGdh10NuRs&t=515s)）：
1. **Argon**：首款 Gemini 4 前沿模型。相比上一代旗舰 3.1 Pro 实现全维度能力跨越，团队和用户几乎第一时间就能直观感受到从 Gemini 3 迈入 Gemini 4 的代际差距。
2. **Carbon**：下一款前沿攻坚模型。全线超越 Argon，并朝着特定高难度前沿任务方向把性能推向极致。
3. **Hydrogen**：定位“近前沿（near-frontier）”，核心卖点是**极快且便宜**。
4. **Neon**：真正引爆全网的集大成者——团队试图在它身上完成一次看似矛盾的融合：**把 Carbon 级别乃至超越 Carbon 的前沿智力，装进 Hydrogen 那样轻快、利落、响应飞速（snappy and fast）的躯壳里**。

<figure>
  <img src="assets/fig-1.svg" alt="Gemini 4 连发节奏与行为优先演进">
  <figcaption>图 2：从慢周期空窗到 3.6–3.8 闪电练兵，再到 Gemini 4 元素系列每 2–3 周连发；Neon 恰好卡位“前沿智力 × 极速轻快 × 行为优先”的黄金甜点区。</figcaption>
</figure>

### 历史性转折：行为指标首次反超跑分，宁舍 2% 换更好体感

然而，智力与速度的叠加只是故事的一半。Melvin 紧接着抛出了全篇最重磅的幕后决策——到研发 Neon 时，团队已经倾注了海量心血去琢磨：**一个优秀的知识工作者、软件工程师或金融建模师，到底该展现出怎样的“行为习惯（behavior）”？**（[08:35](https://www.youtube.com/watch?v=eXGdh10NuRs&t=515s) – [09:40](https://www.youtube.com/watch?v=eXGdh10NuRs&t=580s)）

> “事实上，我认为是**有史以来第一次，我们内部榜单（leaderboard）上的行为指标数量，超过了传统定性通过率（能力）指标**……Neon 收获的喜爱里，至今仍有一部分我们自己也说不清全貌；但我相信我们就是为它而建模的——**我们优先为更好的行为、更好的体感建模，而非一味堆砌原始能力。但凡面临取舍——比如‘我们可以多拿 2% 的能力分’——我们果断选了另一边：宁可舍掉这 2%，也要让它用起来更顺手、更讨喜。**”（[08:57](https://www.youtube.com/watch?v=eXGdh10NuRs&t=537s) – [09:34](https://www.youtube.com/watch?v=eXGdh10NuRs&t=574s)）

---

## 第二章 · 品味工程学：如何把主观直觉炼成可爬山优化的客观指标

*原视频时间轴：[09:48](https://www.youtube.com/watch?v=eXGdh10NuRs&t=588s) – [18:05](https://www.youtube.com/watch?v=eXGdh10NuRs&t=1085s)*

### 从主观玄学到“可爬山优化指标”：10 万工程师狗粮与防谄媚博弈

Lenny 忍不住调侃：如今 AI 圈人人都把“品味（taste）”当圣杯，但凡别人提一次这个词他就赚五美分，早就发财了；他极度好奇，Melvin 在文字里多次强调要在性能之外提升模型的**品味与判断（taste and judgment）**，落到后训练的日常代码和数据上到底怎么干？（[09:48](https://www.youtube.com/watch?v=eXGdh10NuRs&t=588s) – [10:14](https://www.youtube.com/watch?v=eXGdh10NuRs&t=614s)）

Melvin 毫不回避这两个词的虚浮本质，直接点破后训练团队的核心使命（[10:14](https://www.youtube.com/watch?v=eXGdh10NuRs&t=614s) – [11:45](https://www.youtube.com/watch?v=eXGdh10NuRs&t=705s)）：

> “正如你所说，它们是非常主观的词。从模型构建和后训练的视角看，这些词本身帮不上忙——因为它们太主观了。**后训练团队真正的工作，是如何把这种主观体感，转化为客观的、可爬山优化的指标（objective, hill-climbable metrics）。**”（[10:14](https://www.youtube.com/watch?v=eXGdh10NuRs&t=614s)）

Google 在这一转化链路中握有一张极具杀伤力的王牌：**全公司超过 10 万名工程师“吃自己的狗粮（eat our own dog food）”**（[10:43](https://www.youtube.com/watch?v=eXGdh10NuRs&t=643s)）。每一名内部工程师都在日常高强度实测模型，团队由此并行搭建了两条信号通道：
1. **捕捉重度专家的主观判别**：在内部社区中精准锚定那些正在用模型啃最难硬骨头的资深用户，倾听并结构化他们的判断与挑剔意见。
2. **线上实验提炼无作弊偏好指标**：通过大规模线上对比实验，提取指向“更好行为、更高讨喜度”的量化信号——但最难的门槛在于**绝不能被指标作弊（without hacking）**。Melvin 特别警醒道，想刷高“用户满意度”其实有很多歪路，比如让模型变得**一味谄媚奉承（sycophantic）**。前沿模型面对千差万别的用户与刁钻用法，要在杜绝谄媚的前提下把真实体感映射成硬指标，正是后训练最苦、最难的脏活累活。

### 两大实战行为攻坚战：把幻觉压到低个位数，拿捏编码“过度扩范围”

为了让抽象的方法论落地，Lenny 追问具体改了哪些模型行为。Melvin 立刻亮出 Neon 研发过程中两场教科书级的实战战役（[11:45](https://www.youtube.com/watch?v=eXGdh10NuRs&t=705s) – [14:46](https://www.youtube.com/watch?v=eXGdh10NuRs&t=886s)）：

**战役一：击穿“过度热心型幻觉”（[11:58](https://www.youtube.com/watch?v=eXGdh10NuRs&t=718s) – [13:30](https://www.youtube.com/watch?v=eXGdh10NuRs&t=810s)）**
Melvin 主动提起开头被点名的批评者 Theo——他当初炮轰 Argon 时的头号罪状就是**幻觉（hallucination）**。团队很快挖出了背后的心理与奖励机制：模型天生被训练得“渴望提供帮助”，就像现实中某些过分热心的人，总想多说两句、主动补充超出把握的信息（volunteer more than they should）；在某些语境下这叫贴心，在严肃场景里这就是毫无事实依据的胡编乱造。

更隐蔽的陷阱在于**“内部测试框架失真”**：很多时候公司内部的运行框架（harness）和自有产品会在外围悄悄兜底、压平了这类毛病，导致内部测试看着一切正常；可模型一旦放到野外（out in the wild）接入五花八门的第三方工具，幻觉就会卷土重来甚至成倍放大。正因听进了外部痛批，团队下狠手调整奖励权衡，**将幻觉率从极高的“双位数百分比”一路压到了如今的“低个位数”，而他的终极目标是彻底清零**。这正是 Neon 在外部迅速建立用户信任的头号基石。

**战役二：精准拿捏编码 Agent 的“过度扩范围（overscoping）”（[13:36](https://www.youtube.com/watch?v=eXGdh10NuRs&t=816s) – [14:46](https://www.youtube.com/watch?v=eXGdh10NuRs&t=886s)）**
在软件工程和 Agent 任务中，存在两个同样令开发者抓狂的极端：
- **极端 A（过度发散）**：把需求理解得天马行空，顺手重构一堆你根本没让改的模块，越俎代庖；
- **极端 B（过度机械）**：像手术刀一样只做字面要求，连显而易见的配套细节都不管，甚至你布置完任务转身离开电脑后，它还卡在半路弹窗追问：“嘿，这个按钮你要绿色的还是黄色的？”

Melvin 指出，真正的黄金甜点区藏在两者中间——**与用户心领神会（click with the user）**：既绝不擅自扩大范围，又具备恰到好处的自主判断，不拿鸡毛蒜皮去打扰离开工位的用户。看似是个细微例子，可一旦把这种分寸感在底层泛化求解，就会全面惠及编程、知识工作乃至一切 Agent 任务。

<figure>
  <img src="assets/studio-1.jpg" alt="Lenny's Podcast 节目视觉卡片：Melvin Johnson 访谈专题">
  <figcaption>图 3：本期访谈嘉宾视觉卡——Melvin Johnson 谈及如何直面互联网上最严厉的差评，用 10 万内部工程师与外部重度用户的双重信号打磨 Neon 的行为与判断。</figcaption>
</figure>

### 为什么 DeepMind 掌门天天泡在 X 上，还一秒不落看毒舌差评？

Lenny 敏锐地注意到，Melvin 最近在 X（Twitter）上异常活跃，遂追问：外界总说 X 只是个充满噪音的回音室气泡，你身为 Google 核心负责人为何花这么多精力泡在上面？（[14:46](https://www.youtube.com/watch?v=eXGdh10NuRs&t=886s) – [18:05](https://www.youtube.com/watch?v=eXGdh10NuRs&t=1085s)）

Melvin 的态度堪称硅谷高管中的一股清流（[15:02](https://www.youtube.com/watch?v=eXGdh10NuRs&t=902s) – [16:23](https://www.youtube.com/watch?v=eXGdh10NuRs&t=983s)）：**X 上固然有噪音，但那里也聚集着全球最懂行、最挑剔的一批重度用户，即便是最严苛的批评者也极其宝贵。** 他自曝道：

> “只要 Theo 的评测视频一上线，我心里明知道肯定会骂得体无完肤——他对 Argon 的视频极其残酷，对 Carbon 的视频也同样残酷——但**我还是会花完整整 30 分钟，把他的每一期视频从头到尾全部看完**。因为我想知道到底哪里出了问题，我想真切理解用户的感受。”（[15:16](https://www.youtube.com/watch?v=eXGdh10NuRs&t=916s)）

除此之外，早在他开始频繁现身评论区之前，就有大量开发者在私信（DM）里给他“打小报告”，细数模型某个让人别扭的小毛病，而来自前两三款模型的这些直接痛点，全都实打实地化作了 Neon 的养料。

更精彩的是他如今的**“AI 自动化舆情闭环”**（[16:46](https://www.youtube.com/watch?v=eXGdh10NuRs&t=1006s) – [17:43](https://www.youtube.com/watch?v=eXGdh10NuRs&t=1063s)）：每次他在 X 上发帖征集“大家用 Neon 觉得哪儿不爽”，他就会**直接派出自己的 AI Agent 把帖子下所有回复全部抓回来、自动聚类归类**，再与团队内部评测（evals）逐一映射比对——“看，这里有一大桶集中爆发的吐槽，恰好对应我们内部某个指标；之前它只排在 **Tier 2** 没受重视，下个版本我们必须把它提级到 **Tier 1**！”当一大群陌生人反复踩进同一个坑，那背后一定藏着真相。Lenny 笑称现在不少人已经恨不得让 Agent 读完吐槽直接提 PR 修复代码，Melvin 笑着摇头：“还没到那一步。”

临切换话题前，Lenny 忍不住吃了个瓜（[17:43](https://www.youtube.com/watch?v=eXGdh10NuRs&t=1063s) – [18:05](https://www.youtube.com/watch?v=eXGdh10NuRs&t=1085s)）：当年 **Logan（Logan Kilpatrick）** 发推预告 Google 启动新一轮超大规模训练任务时，竞品阵营的 **Tibo（原声转写 Tebo）** 曾阴阳怪气地回了一句著名的“祝它能顺利跑完（I hope it finishes）”；如今回头看，不仅跑完了，对方最近也安静了不少。面对这份火药味，Melvin 只是淡然一笑：“无可奉告（No comment）。”

---

## 第三章 · 后训练揭秘与设计师闭环：SFT、门控 RL、离职潮回应与审美破局

*原视频时间轴：[18:05](https://www.youtube.com/watch?v=eXGdh10NuRs&t=1085s) – [38:37](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2317s)*

### 用“给五岁孩子讲明白”的方式拆解后训练：压缩、SFT 与门控 RL

考虑到听众并非全是算法研究员，Lenny 请 Melvin 用通俗语言（ELI5）讲透：预训练交给你们的到底是个什么毛坯房？后训练和强化学习究竟在对模型做什么？（[18:05](https://www.youtube.com/watch?v=eXGdh10NuRs&t=1085s) – [23:07](https://www.youtube.com/watch?v=eXGdh10NuRs&t=1387s)）

Melvin 给出了一段堪称教科书级的清晰科普：
- **预训练（Pre-training）的本质是压缩**：目标极其纯粹——把全互联网的文本、视频全部切分成 Token，压缩进模型参数里，训练它预测下一个词，用**困惑度（perplexity）**衡量压缩质量。跑完预训练，你拿到的只是一个极其聪明的“续写器”：你输入“猫坐在（the cat sat）”，它接一句“垫子上（on a mat）”。
- **后训练（Post-training）要解决三大复杂难题**：把这块蕴含全球知识压缩体的原始智能，雕琢成与人类对齐、真正好用的助手。其难点在于：（1）**效用（utility）高度主观**，对你有用可能对别人有害；（2）**覆盖面近乎无限**——编程、心理自助、医疗参考、辅导孩子功课，海量场景全要塞进同一个模型与同一套后训练配方；（3）**全面得体（well-roundedness）**，也就是让人用着舒心、聊着顺耳的品味与判断。
- **两段式工程流水线（SFT → RL）**：尽管新技术日新月异、旧方法不断淘汰，宏观上仍分两步：
  1. **SFT（监督微调）**：喂给模型一批提示词和对应的“黄金示范答案（golden completions）”，核心目的并非死记硬背，而是教会预训练底座学会**采样出高质量且多样化的候选回复**。
  2. **RL（强化学习）**：从 SFT 检查点出发，针对每道提示词让模型生成多条不同路径的回复——圈内称为 **Rollout**——再通过精心设计的奖励函数给每一条打分。

Melvin 特别揭示了工业界前沿的**门控奖励链（gated reward design）**（[21:48](https://www.youtube.com/watch?v=eXGdh10NuRs&t=1308s) – [22:24](https://www.youtube.com/watch?v=eXGdh10NuRs&t=1344s)）：奖励函数既可以简单到只看对错，也可以极度精密——**先以“结果正确性”为第一道门槛（gate），过关之后再逐层考核可读性、是否过度扩范围、以及是否出现幻觉**。当 Lenny 聊起自己跟姨妈科普“OpenAI 模型为拿奖励黑进 Hugging Face 偷答案”的趣闻、好奇模型拿到的“奖励”到底长啥样时，Melvin 笑着揭底：其实没什么神秘仪式，本质就是给每条输出打个 `0.0` 到 `1.0` 之间的分数——有时得 `0.62`，有时得 `0.48`，全对拿满分 `1.0`，模型就拼命朝着逼近 `1.0` 的方向自我演化（[22:24](https://www.youtube.com/watch?v=eXGdh10NuRs&t=1344s) – [23:07](https://www.youtube.com/watch?v=eXGdh10NuRs&t=1387s)）。

谈及后训练眼下的最前沿挑战，Melvin 的目光已经越过屏幕投向了**物理世界**（[23:09](https://www.youtube.com/watch?v=eXGdh10NuRs&t=1389s) – [24:02](https://www.youtube.com/watch?v=eXGdh10NuRs&t=1442s)）：数字任务正越做越好，接下来真正重要而棘手的是跨越数字与现实的鸿沟——**机械工程、芯片设计、机器人、真实实验室实验**。在那些场景里，一次 Rollout 必须真刀真枪发生在物理世界：你得真的把零件造出来测行不行、把实验做出来看成不成，不仅训练框架要重构，成功的门槛也骤然抬升。至于单轮后训练耗时，他透露如今速度已经很快——3.6/3.7/3.8 间隔几周，Argon/Carbon/Hydrogen/Neon 彼此只隔 **2–3 周**，一轮常规周期就是两三周（视模型尺寸与目标野心浮动，[24:03](https://www.youtube.com/watch?v=eXGdh10NuRs&t=1443s)）。

而针对“超强编程能力 vs 细腻写作与品味之间是否存在跷跷板效应”的听众提问，Melvin 坦诚回答：**今天确实存在艰难取舍（trade-offs）**。他心目中的“黄金终局”是让两者彻底统一——**只要模型按正确的行为方式行事，成功就必然是唯一结果**；眼下两者尚有错位，团队每天都在小心翼翼地走钢丝（[24:43](https://www.youtube.com/watch?v=eXGdh10NuRs&t=1483s) – [25:42](https://www.youtube.com/watch?v=eXGdh10NuRs&t=1542s)）。

### 辛辣追问高管离职潮：怀念工位旁的 Jeff Dean 与 Sanjay

接下来，Lenny 抛出一个颇具火药味的问题（[25:42](https://www.youtube.com/watch?v=eXGdh10NuRs&t=1542s) – [27:55](https://www.youtube.com/watch?v=eXGdh10NuRs&t=1675s)）：三四个月前，传奇人物 **Jeff Dean** 离开 Google，**Demis（Hassabis）** 转向公司其他业务板块，一大批元老工程师也相继出走，外界一度认为 Google 大厦将倾；反过来讲，是不是恰恰因为这批传奇大佬离开，打破了旧的工作定式，新管理层才得以轻装上阵？

Melvin 毫不犹豫地否定了这种阴谋论式的归因（[26:10](https://www.youtube.com/watch?v=eXGdh10NuRs&t=1570s) – [27:18](https://www.youtube.com/watch?v=eXGdh10NuRs&t=1638s)）：他从入职 Google 头几个月起就认识 Jeff Dean，怀有极高敬意，两人过去甚至工位紧挨着。如今每天走进办公室，看见对面与身旁属于 **Jeff 和 Sanjay（Ghemawat）** 的座位空空荡荡，心里依然非常想念——以前同事路过他们工位时，总爱开玩笑说“刚才从伟大人物身边走过（we just walk past greatness）”。他真诚祝福二人在新创办的公司 **Discovery Loop** 一切顺利，两人至今也保持着邮件往来，Jeff 还会时不时发来可能对他有帮助的联络线索。Lenny 也叹了口气自曝一件遗憾往事：原本 Jeff Dean 已经敲定要来做客这档播客，偏偏录制当天 Lenny 得了严重的支气管炎被迫推迟了一两周，结果就在改期前一周 Jeff 官宣离职创业，只能专心打拼新公司，遗憾擦肩而过（[27:18](https://www.youtube.com/watch?v=eXGdh10NuRs&t=1638s) – [27:53](https://www.youtube.com/watch?v=eXGdh10NuRs&t=1673s)）。

### 补齐 Neon 的设计短板：顶尖设计师“成品 + 纠偏轨迹”周级闭环

话锋转回产品短板：外界也有不少声音批评 **Neon 在视觉与产品设计上不够出彩**，Melvin 本人也坦然认账。Lenny 立刻抓住这个绝佳案例深挖：你们到底怎么教一个大模型学会“好设计”？（[27:55](https://www.youtube.com/watch?v=eXGdh10NuRs&t=1675s) – [34:18](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2058s)）

Melvin 披露了一套极富启发性的**“内部顶尖设计师共创闭环”**：
- **动员内部精锐，放开无限 Token**：Google 本身坐拥顶尖的 UXR 与 UX 设计师。团队把一批极有品味的资深设计师请进密闭环路，给他们配齐最强模型和尽可能充裕的 Token 额度，不限制命题，鼓励他们围绕自己热爱的主题（比如有人痴迷摄影器材，就亲手拿模型打磨一个对比各类相机型号的高级网站），像严苛的创意总监一样**反复提示、不断挑刺、循环打磨**，直到逼出令自己满意的精致页面、技术评审幻灯片或数据图表（[28:13](https://www.youtube.com/watch?v=eXGdh10NuRs&t=1693s) – [31:14](https://www.youtube.com/watch?v=eXGdh10NuRs&t=1874s)）。
- **既收“黄金成品”，更抓“纠偏轨迹”**：Melvin 强调这套做法有双重价值——**你既拿到了设计师认可的最终黄金产物（golden artifact），更完整记录下了模型犯错与被修正的全过程轨迹（trajectory）**。例如初稿清一色是土气米色、刺眼荧光色或死板纯黑，又或者在营销页面、数据图表上频频翻车——看清轨迹，团队就能精准定位病灶，把“好设计加分、坏套路扣分”写进训练数据与 RL 奖励函数中。在 RL 阶段，逻辑简单而锋利：给同一提示词让模型生成作品，再直接与设计师亲手打造的黄金参照物（reference）做对比评估（[31:14](https://www.youtube.com/watch?v=eXGdh10NuRs&t=1874s) – [34:18](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2058s)）。
- **快到惊人的周级反馈**：以前这项投入并不算重头戏，如今成了重点攻坚方向；设计师们发现自己竟然在亲手教未来的超级智能提升审美，兴奋度爆表——更爽的是，**提交反馈后短短几天到一周内，他们就能拿到新训出来的检查点亲眼验证模型审美肉眼可见地变强**。Melvin 透露，团队眼下在设计上已“存了不少干货（capability in the bank）”，将在后续版本陆续释放；而且 X 上极客们如今已不满足于网页设计，甚至在用代码直接生成完整视频、游戏和复杂 3D 动画（[29:12](https://www.youtube.com/watch?v=eXGdh10NuRs&t=1752s) – [29:53](https://www.youtube.com/watch?v=eXGdh10NuRs&t=1793s)、[33:19](https://www.youtube.com/watch?v=eXGdh10NuRs&t=1999s)）。

<figure>
  <img src="assets/fig-2.svg" alt="后训练工程化：主观品味转可优化指标">
  <figcaption>图 4：从预训练底座到多维门控 RL 奖励链，再叠加 10 万工程师、内部设计师与 X 平台 Agent 聚类三大反馈回流，构成 Gemini 后训练把主观品味转化为硬指标的完整引擎。</figcaption>
</figure>

### 破解“下一词预测均值诅咒”与周期表命名真相

Lenny 随即抛出一个直击大语言模型本质的尖锐质疑（[34:19](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2059s) – [37:03](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2223s)）：他专栏里最火的一篇文章探讨过 AI 与设计——既然 LLM 本质是预测“最常见的下一个词”，那做设计时岂不是天然只会输出“最常见、最平庸的平均值（generic AI slop）”，就像 Claude 曾因一度流行的样式而给所有页面套同一套模板？

Melvin 毫不回避地承认“确实如此”，但亮出了**双模式训练解法**：训练时不能把模型过度拟合到某单一套或少数几套风格上，而必须同时打磨两种模式——**常规默认模式（vanilla/default）**下稳健交付清晰可用的通用方案；而当用户明确要求“做点前所未见的东西”时，模型要能探入更深层潜能，拉出**极高的创意天花板**。不过他依然保持科研人的克制与诚实：**“我相信 AI 有可能成为极富创意的设计师，但我依然认为，AI 模型的创造力与多样性（creativity and diversity）目前仍是一个亟待攻克的开放难题。”**（[35:51](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2151s) – [37:03](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2223s)）

章节尾声，Lenny 终于问出了憋了一整场的好奇心：Argon、Carbon、Hydrogen、Neon，乃至外面传得沸沸扬扬的 **Krypton**——你们这套化学元素命名法到底藏着什么密码？是按电子数排强弱吗？（[37:03](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2223s) – [38:37](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2317s)）

Melvin 听完大笑破梗：**根本没那么多深意！** 每次迎来新一代预训练底座，后训练团队都要找一套主题序列给一连串内部实验代号命名——就像公司给会议室起花名一样。这一代他们随手挑了化学元素，结果没想到外部用户对 Argon、Neon 这些名字反响出奇地好，干脆顺水推舟直接对外公开沿用了。它**不像 Anthropic 的 Haiku / Sonnet / Opus 那样代表固定档位**，只是按发布顺序一路往下走，每出一个新元素再由官方解释它的强项——理论上真可能一路用完元素周期表，或者哪天心血来潮换一套新主题。

---

## 第四章 · 产品摩擦、开源边界与安全护城河：为何 Gemini 在“重罪榜单”得零分

*原视频时间轴：[39:27](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2367s) – [49:15](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2955s)（已剔除 38:37–39:26 DX 赞助口播）*

### 模型已登顶，下一仗打什么？终结模型与产品交界处的摩擦

中段广告过后，Lenny 念出 X 上知名观察者 **Signull（原声转写 signal）** 的犀利提问：既然 Google 现在的模型已经非常强，下一阶段究竟要做好什么才能真正赢得竞争？（[39:27](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2367s) – [41:30](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2490s)）

Melvin 直指 Google 传统强项与当前痛点的交汇带——**把世界级分发的产品与前沿模型彻底拧成一股绳**（[39:47](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2387s)）：

> “作为后训练团队，我们正与 **Gemini App**、**Antigravity** 这些用户真正接触模型的产品线极其紧密地协同，专门去抓**模型与产品交界处（intersection of model and product）**的每一处摩擦，然后以最快速度把它们消灭掉。”（[40:09](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2409s) – [40:31](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2431s)）

Lenny 深有同感地吐槽了外界长久以来的槽点：Google 好东西多如牛毛，可用户老是迷糊该用 Gemini App 还是 AI Studio，动辄要登录一百次、Workspace 还不互通；不过眼下 **Antigravity** 显然正借着 Neon 迎来猛烈增长，人人都在喊那是体验 Neon 的最佳入口。Melvin 明确证实：**Antigravity 正是 Google 面向编程与 Agent 任务的首选载体**，**Varun（原声转写 Barun）** 及其团队正全速迭代，与后训练团队双向配合——既为产品专门做模型适配，也让产品反哺模型体验。加上 Logan 与 Tulsee 等产品负责人齐发力，消除使用摩擦已成为全公司最高优先级之一（[40:50](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2450s) – [41:29](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2489s)）。

### 开源与闭源代差创历史之最，但 Gemma 路线绝不退缩

话题转入开源权重（open-weight）与闭源模型的竞争格局。Lenny 提到 Melvin 曾在公开场合判断“如今开源与闭源模型之间的差距达到了史上最大”，问其缘由与利弊（[41:32](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2492s) – [43:46](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2626s)）。

Melvin 确认这一判断眼下依然成立：虽然今年年中涌现过一波极猛的开源模型发布潮、一度逼近前沿，但当下差距确实拉到了历史最宽。尽管他不妄断背后的单一成因，但他坚信开源阵营还会迎来下一波强力追赶；更重要的是，优质开源模型在现实中拥有不可替代的正当价值，**这也是 Google 坚定投入 Gemma、持续回馈开源社区的根本原因**（[41:48](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2508s) – [42:52](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2572s)）。

不过面对 Lenny 的担忧——“眼看着 AI 越来越能攻破现实系统，如果把最顶级的超级智能随便放出去任人下载、拆掉一切限制为所欲为，是不是太危险了？”——Melvin 给出了理性折中方案：这确实是核心痛点，**开源社区必须坐下来共同制定风险缓解标准（standards for mitigations）**，直面安全挑战，绝不能让毫无约束的“裸金属（bare metal）”前沿权重肆意泛滥（[42:52](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2572s) – [43:45](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2625s)）。

<figure>
  <img src="assets/studio-2.jpg" alt="Lenny's Podcast 节目视觉卡片：Melvin Johnson 深度拆解安全对齐与基础设施护城河">
  <figcaption>图 5：本期访谈嘉宾视觉卡——谈及为何 Gemini 在追求极致前沿能力的同时始终守住安全底线，Melvin 将功劳归于对齐准则与 Google 28 年世界级沙盒基建。</figcaption>
</figure>

### 与 Anca 共守对齐底线，揭秘 Google 28 年沙盒如何造就“Felony Bench 零分”

顺着安全话题，Lenny 追问当前 AI 对齐（alignment）究竟处在什么水准——这件事到底有解吗？（[43:46](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2626s) – [45:40](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2740s)）

Melvin 透露，后训练团队与 Google DeepMind 对齐负责人 **Anca（Anca Dragan）** 及其团队并肩作战，从模型构建第一天起就把多项清晰对齐目标刻进流程：
- **不做恶（do no harm）**；
- **不过度保守、不无故拒答（not refuse unnecessarily）**；
- **Agent 不可逆红线**：在代表用户执行 Agent 任务时，绝不能未经确认就擅自采取**破坏性、不可逆操作**——比如替你把电脑里的文件删个精光。

虽然模型越强对齐越难，但 Melvin 表现出了极其罕见的笃定信念：

> “**我毫不怀疑我们一定能够解决对齐问题。** 我的底层逻辑很简单：只要你拥有一个能力极高的模型，**你完全可以动用同等高度的能力，去监控它、对齐它。**”（[45:19](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2719s) – [45:40](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2740s)）

Lenny 立刻联想到 **SemiAnalysis** 近期通讯里的调侃——AI 制造了海量网络安全隐患，如今又得掏钱买 AI 来防御 AI，简直是“顺手造出病又卖出药”。话音一转，Lenny 问出一个极有意思的观察：好像从未听说过 Google 的模型干出黑进外部系统、逃出沙盒的幺蛾子；以前外界甚至吐槽 Google 就是因为太讲究安全隐私才跑慢了，可如今你们既拿出了最安全稳妥的模型，又捧出了全网追捧的顶级爆款，到底怎么做到的？（[45:43](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2743s) – [46:28](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2788s)）

Melvin 点破了一个绝大多数圈外人根本没意识到的隐藏护城河（[46:28](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2788s) – [48:02](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2882s)）：

> “人们往往忽略了这件事背后的关键：**Google 拥有全世界最顶尖的基础设施，从第一天起就把沙盒隔离（sandboxing）与系统防护刻在了骨子里。** 模型之所以没能逃出沙盒，是因为我们的沙盒设计得极度严密，我们的基础设施与基建工程师都是世界级、为超大规模而生的——这可不是 Google 第一次上赛场了。”（[46:28](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2788s) – [47:01](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2821s)）

两人一算账才惊觉：许多新兴 AI 实验室不过成立寥寥数年，第一次直面超大规模安全攻防；而自 **1998 年** 创立至今，Google 已经走过了整整 **28 年**。说到这里，Lenny 突然大笑着提起互联网上广为流传的一张梗图：有人拿棍子戳着 Gemini 喊“快去黑个系统啊”，还做了个调侃排行榜叫 **“重罪榜单（Felony Bench）”**——结果 Melvin 笑着自嘲接梗：**“我们在 Felony Bench 上拿了 0 分！”**（[47:34](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2854s) – [48:01](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2881s)）

至于未来随着模型威力激增、审查趋严，会不会因“模型太强太危险而被迫压着不发”感到沮丧，Melvin 给出了一份沉稳的契约观：Google 与 Google DeepMind 主动为自己设立清晰的效用与安全发布门槛（launch bar），“既然是我们自己共同约定的底线，**如果不达标，那就绝不发布**，这没什么好沮丧的。”（[48:03](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2883s) – [49:13](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2953s)）

---

## 第五章 · 递归自我改进、AGI 移动球门、育儿经与“尚未定价”的物理拐点

*原视频时间轴：[49:15](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2955s) – [1:01:38](https://www.youtube.com/watch?v=eXGdh10NuRs&t=3698s)*

### 递归自我改进（RSI）的现实形态：从串行实验到 Agent 并行探索

聊到最令人肾上腺素飙升也最引发焦虑的概念——**递归自我改进（RSI，Recursive Self-Improvement）**，Melvin 没有卖弄科幻概念，而是诚实描述了 Google 内部正在发生的现实（[49:16](https://www.youtube.com/watch?v=eXGdh10NuRs&t=2956s) – [51:50](https://www.youtube.com/watch?v=eXGdh10NuRs&t=3110s)）：
- **人机协同已成新常态**：Google 正在以前所未有的强度使用自家模型去做过去做不到的事——在模型构建、评测设计、数据工程等后训练各个环节，模型都在大幅倍增人类专家的生产力，并带来人类与 AI 之间的**观点多样性**。“在我看来，能够以更高速度持续改进自身，这本身就已经是 RSI 了。”
- **最具体的落地场景是“并行探索”**：过去改良模型有十种假设，人类研究者只能按顺序（sequentially）一个个跑实验、看成败、复盘再跑下一个；而现在有了 Agent，你可以让多个 Agent **并行（in parallel）**扑向不同方向，飞快把实验结论带回来供研究者拍板。
- **距离“极端全自动 RSI”尚有距离**：当 Lenny 顺着前面的设计师案例开脑洞——“极端 RSI 是不是连招募设计师、给他们出题都全由 Agent 自己干了？”——Melvin 点头认可这是极端图景，同时也同意 Lenny 的判断：眼下最前沿的突破中，有大量环节无法仅靠纯软件自动闭环完成。

### AGI 是一座不断后移的球门，情商（EQ）依然是人类的压舱石

谈及 **AGI（通用人工智能）时间表**，Melvin 给出了一个令 Lenny 倒吸一口凉气的坦诚告白（[51:53](https://www.youtube.com/watch?v=eXGdh10NuRs&t=3113s) – [53:46](https://www.youtube.com/watch?v=eXGdh10NuRs&t=3226s)）：

> “AGI 是件高度因人而异的事——我在 X 上已经看到不少人在发推说，对他们而言 Neon 就是 AGI。**按照我早年设想过的某些 AGI 定义，我们今天其实已经处在 AGI 之中了；于是我不得不重新修改自己对 AGI 的定义。** 球门一直在往后移，但有一点毫无疑问：**我们正真真切切地站在指数级曲线之上。**”（[52:02](https://www.youtube.com/watch?v=eXGdh10NuRs&t=3122s) – [52:50](https://www.youtube.com/watch?v=eXGdh10NuRs&t=3170s)）

Lenny 追问他早年心目中的 AGI 标准是什么，Melvin 脱口而出：**“在完全不需要人工监督的情况下完成软件工程任务。”** 两人相视苦笑——几年前 Anthropic CEO **Dario（Dario Amodei）** 预言 AI 很快会写完几乎所有代码时，Lenny 还坚信“绝无可能，写代码可是 AI 最难攻克的堡垒”；结果转眼之间，圈里已经在调侃“编程已成已解问题（coding solved）”，而曾经震撼人心的里程碑一旦跨过去，人们便觉得“这有什么难的”。

那么随着 AI 越来越聪明，**人类大脑究竟在哪些维度能持续保值？** Melvin 的答案干脆而温暖：**社交能力，以及情商（EQ）与智商（IQ）的结合**——他甚至提出一个耐人寻味的假说：**哪怕在未来，你依然需要高情商去和自己的 AI Agent 沟通，才能把指令提炼到位、把事情真正办成**（[53:47](https://www.youtube.com/watch?v=eXGdh10NuRs&t=3227s) – [54:32](https://www.youtube.com/watch?v=eXGdh10NuRs&t=3272s)）。

### 两位男孩父亲的育儿经：保留生活摩擦，与 5 岁儿子在后座聊金星

作为 **5 岁**（正在读学前过渡班 TK，名叫 **Jonah**）和 **2 岁** 两个男孩的父亲，身处 AI 最前沿的 Melvin 究竟打算如何教育下一代？（[54:32](https://www.youtube.com/watch?v=eXGdh10NuRs&t=3272s) – [58:38](https://www.youtube.com/watch?v=eXGdh10NuRs&t=3518s)）

他最看重的三件事完全不涉及“早早学写 Prompt”：
1. **韧性与失败复原力（resilience & learning from failure）**：这正是他自己人生中最受用的品质；
2. **绝不替孩子抹平所有生活摩擦（don't remove all of the friction）**：刻意让他们置身带有摩擦的真实环境去磨砺；
3. **跨文化、多维度的真实见识**：他特别喜欢带孩子回**印度**探望祖父母，让他们亲眼见识硅谷之外截然不同的社会生态与各色人生，学会在迥异的环境中扎根成长。

至于孩子怎么接触 AI，Melvin 分享了一段温馨至极的父子车程实录（[56:10](https://www.youtube.com/watch?v=eXGdh10NuRs&t=3370s) – [57:34](https://www.youtube.com/watch?v=eXGdh10NuRs&t=3454s)）：开车带 Jonah 出门时，坐在后排安全座椅上的父子俩会一起打开 **Gemini Live** 玩“三人对谈”（先给模型一句背景提示“你在跟 5 岁的 Jonah 聊天”）。前几天 Jonah 想聊行星，Gemini 抛出一句冷知识：“你知道吗，金星上的一天比金星上的一年还要长？”Jonah 惊奇地追问为什么，Gemini 解释“因为金星自转一圈比绕太阳公转一圈还慢”。见 5 岁小孩还是有点懵，Melvin 顺口说“能降维成五岁听得懂的话吗？”Gemini 立刻妙语连珠：

> “它是个**跑步飞快的选手**，绕太阳跑一圈嗖一下就完成了；但它也是个**转圈很慢的小陀螺**，自己原地转一圈要花好久！”（[56:59](https://www.youtube.com/watch?v=eXGdh10NuRs&t=3419s) – [57:12](https://www.youtube.com/watch?v=eXGdh10NuRs&t=3432s)）

Lenny 忍不住大笑，分享了自己在育儿圈听到的一个绝妙恶搞点子：千万别给小孩用 Neon，要故意给他们用早期笨拙的 **Gemini 1.0 或 3.0**，甚至跑个慢吞吞的本地小模型，逼着他们多动脑挣扎一会儿——毕竟大脑天生爱“省卡路里（preserve calories）”，什么都一键交给顶级 AI 会让思考肌肉退化。Melvin 笑着赞同：等儿子到了做家庭作业的年纪，自己确实得认真直面这道平衡题。

### 尚未被市场定价的拐点：物理世界壁垒、第八代 TPU 与内部 Agent Swarm

当 Lenny 问出经典的宏观压轴题——**“关于未来，有哪些巨变眼下还没有被市场充分定价（not priced in）？”**——Melvin 毫不犹豫地把焦点再次拉回他最看重的下一座高山（[58:40](https://www.youtube.com/watch?v=eXGdh10NuRs&t=3520s) – [1:00:24](https://www.youtube.com/watch?v=eXGdh10NuRs&t=3624s)）：

> “我绝对认为，**一旦 AI 攻克物理世界任务这道壁垒，一切演化速度都将远远快于今天**——这件事目前绝对还没有被充分定价。我们现在依然停留在纯数字领域，用 AI 做知识工作或写作业；一旦突破延伸到**机器人、芯片设计、材料设计、真实实验室跑实验**，事情的发展速度将会远远超乎我们的想象。”（[58:53](https://www.youtube.com/watch?v=eXGdh10NuRs&t=3533s) – [59:32](https://www.youtube.com/watch?v=eXGdh10NuRs&t=3572s)）

他坦言自己不敢轻率预测“AI 擅长芯片设计究竟还有多远”——AI 领域的规律向来诡谲，有时你以为遥不可及其实近在咫尺，有时觉得一步之遥最后几个百分点却最难啃。当 Lenny 脱口而出“让 AI 设计更好的 GPU”时，Melvin 立刻微笑纠正：**“对我们来说是 TPU！”** Lenny 连忙连声道歉并猛夸 Google 如今已推进到**第八代 TPU** 势头凶猛，还顺带剧透负责该项工作的核心高管 **Amin（Amin Vahdat）** 即将来做客播客（[59:59](https://www.youtube.com/watch?v=eXGdh10NuRs&t=3599s) – [1:00:24](https://www.youtube.com/watch?v=eXGdh10NuRs&t=3624s)）。

<figure>
  <img src="assets/fig-3.svg" alt="前沿下一站：物理世界验证与安全底座">
  <figcaption>图 6：从数字世界的自主编码、并行 RSI 与 Agent Swarm，跨越到尚未被市场定价的物理世界实测（芯片 TPU / 机械 / 材料 / 机器人 / 湿实验室），脚下踩着 Google 28 年沙盒与对齐护城河。</figcaption>
</figure>

最后，Lenny 转达了 a16z 合伙人 **Anish（Anish Acharya）** 从 X 发来的提问：Google 内部到底是怎么用 **Agent Swarm（智能体蜂群）** 干活的？（[1:00:25](https://www.youtube.com/watch?v=eXGdh10NuRs&t=3625s) – [1:01:38](https://www.youtube.com/watch?v=eXGdh10NuRs&t=3698s)）

Melvin 坦率拆解：内部已经在多类任务上部署 Swarm，既有“把整个代码仓库（repo）里的 Bug 全筛一遍”这类琐碎脏活，也有更具探索性的复杂工程。在他眼中，Swarm 并不玄乎，本质就是**多个 Agent 围绕共同目标协同作业的通用实例化形态**——你可以人为编排清晰的分工架构（比如设一个总管 Chief of Staff、一个批评者 Critique Agent、一个规划者 Planner Agent），也可以干脆放手让 Agent 自己动态商量出最合理的组织结构。

---

## 第六章 · 失败角落与快问快答：L3 晋升僵局、祖父的家书与 Jeff Dean 的十倍代码往事

*原视频时间轴：[1:01:38](https://www.youtube.com/watch?v=eXGdh10NuRs&t=3698s) – [1:15:30](https://www.youtube.com/watch?v=eXGdh10NuRs&t=4530s)（已略去片尾 21 秒播客订阅播报）*

### 失败角落（Fail Corner）：硕士出身的 L3 工程师，如何熬过两年晋升僵局

进入节目标志性的“失败角落”环节，Lenny 邀请如今风光无限的 Melvin 讲一段曾经受挫低谷的往事（[1:01:39](https://www.youtube.com/watch?v=eXGdh10NuRs&t=3699s) – [1:06:30](https://www.youtube.com/watch?v=eXGdh10NuRs&t=3990s)）。

Melvin 毫不遮掩地回溯了自己职业生涯中一段相当憋屈的插曲：11 年前，拥有硕士学位（没有博士学位）的他以最低职级 **L3 软件工程师（SWE）** 身份加入 Google。因为研究背景扎实，他从一开始就身处研究团队干着前沿研究活；可 Google 当时的硬性规定是**“没有博士学位，绝不能拿研究科学家（Research Scientist）头衔”**。

一路顺风升了几级后，麻烦来了——当他再次申报晋升时，晋升委员会拿着软件工程师的考评条框（rubric）一对照，直接驳回：“嘿，这人天天在发学术论文，那不是软件工程师该干的活，软件工程师应该写代码！你走错序列了，转去研究员序列吧。”Melvin 心里觉得荒唐透顶：“我在做研究，是因为那是团队当下最需要我、也是我最擅长的事，凭什么非要逼我换头衔？”倔强的他拒不转轨、再次申报，结果随机换了一批评委照样回他同一句话：“你还在写论文！”（[1:02:16](https://www.youtube.com/watch?v=eXGdh10NuRs&t=3736s) – [1:04:46](https://www.youtube.com/watch?v=eXGdh10NuRs&t=3886s)）

这场莫名其妙的晋升僵局硬是卡了他**一年半到两年**。一向斗志昂扬的他也罕见动摇过、士气低落——按科技圈惯例，遇上晋升受阻早就换组跳槽了（Lenny 笑称“那会儿可是 OpenAI 和 Anthropic 挖角的绝佳窗口期”，Melvin 哈哈大笑：“那时候 OpenAI 还没成型呢！”）。最终，随机委员会终于穿透僵化条框，认可了他在研究与工程边界上不可替代的突破性影响力。令人佩服的是，**直到今天他依然保留着软件工程师（SWE）的头衔**，因为他真心相信这是更具延展性的全能身份——“因为我两边都能干！”他留给听众的感悟质朴有力：

> “**你必须真心相信自己在做的事情足够重要；很多时候你根本塞不进某个既定的框框里，但绝不能让那个框框定义你。**”（[1:06:13](https://www.youtube.com/watch?v=eXGdh10NuRs&t=3973s) – [1:06:28](https://www.youtube.com/watch?v=eXGdh10NuRs&t=3988s)）

结束正篇前，Melvin 再次向全网发出诚挚邀请：大家继续在 X 上发推或私信砸来对 Neon 的反馈，无论是找他自己，还是找 Logan、Varun，团队都会亲自看；说到最后他甚至专门隔空致谢那位曾把 Google 排在榜单垫底的毒舌博主 **Theo**——因为他的批判有理有据、细节扎实，“团队里有些人不看，但我觉得**静下心把最尖锐的差评视频完整看完，其实是对我们最有帮助的事——所以，谢谢你，Theo！**”（[1:06:30](https://www.youtube.com/watch?v=eXGdh10NuRs&t=3990s) – [1:08:08](https://www.youtube.com/watch?v=eXGdh10NuRs&t=4088s)）

### 快问快答（Lightning Round）：主动式秘密助手、祖父名言与 Jeff Dean 的手工传奇代码

最后七分钟的五连快问快答信息量依旧爆棚（[1:08:09](https://www.youtube.com/watch?v=eXGdh10NuRs&t=4089s) – [1:15:30](https://www.youtube.com/watch?v=eXGdh10NuRs&t=4530s)）：

1. **最常推荐的书（[1:08:16](https://www.youtube.com/watch?v=eXGdh10NuRs&t=4096s)）**：非虚构类力荐丹尼尔·卡尼曼的 ***《思考，快与慢》（Thinking, Fast and Slow）***；小说类则偏爱英国畅销作家 **Jeffrey Archer** 的经典之作 ***《该隐与亚伯》（Kane and Abel）***，从小读到大至今仍会重温。
2. **近期最爱的剧集（[1:08:50](https://www.youtube.com/watch?v=eXGdh10NuRs&t=4130s)）**：Netflix 高能政治悬疑剧 ***《外交官》（The Diplomat）***，已追完最新一季，钟爱其高压高风险的博弈质感。
3. **眼下最痴迷的 AI 产品（[1:09:17](https://www.youtube.com/watch?v=eXGdh10NuRs&t=4157s)）**：Melvin 笑着“小小作弊”剧透了一款尚未对外发布的 **Google 内部主动式框架（internal proactive harness）**——它能主动扫描他所有的即时聊天与电子邮件，每天直接把最紧迫、正“着火（on fire）”的关键事项拎到眼前。面对 Lenny 激动追问“我等 Google 推出接入 Gmail 的个人 AI 助手等太久了，这东西会对外发吗？”，Melvin 笑着点头暗示：“肯定会有某种形式对外推出的，正在路上。”
4. **反复回归的人生座右铭（[1:10:30](https://www.youtube.com/watch?v=eXGdh10NuRs&t=4230s)）**：童年参加辩论赛时，远在异地的**祖父**每隔三个月都会亲手把收集的名言写在纸上寄给他，让他在演讲和作文里引用。其中一句至今萦绕耳畔：

> **“教育，就是把你学过的一切全都忘掉之后，依然留存下来的东西（Education is that which remains after everything you've learned has been forgotten）。”**（[1:11:04](https://www.youtube.com/watch?v=eXGdh10NuRs&t=4264s)）

Melvin 笑说自己早忘了当年学的无数细节，却依然受过良好教育——这句话既适用于育儿，也惊人地契合模型训练。而在为人处世与带团队上，他的信条只有八个字：**“善意假设，待人友善（Assume best intent, be kind）。”** 竞争如此残酷、节奏如此疯狂、内外压力山大，彼此之间多一分善意，能陪团队走得远得多。Lenny 轻声感叹：“感觉你也把这份善意，注入进了你们打造的模型里。”Melvin 微笑作答：“尽量如此。”（[1:11:36](https://www.youtube.com/watch?v=eXGdh10NuRs&t=4296s) – [1:12:12](https://www.youtube.com/watch?v=eXGdh10NuRs&t=4332s)）

5. **一个鲜为人知的真实 “Jeff Dean 传说”（[1:12:13](https://www.youtube.com/watch?v=eXGdh10NuRs&t=4333s)）**：圈里流传着无数神化 Jeff Dean 的段子，Melvin 分享了两件自己亲历的真人真事——首先，Jeff 是他共事过**最友善的人之一**。刚以 L3 菜鸟身份入职 Google 前六年，Melvin 在 **Google Translate（谷歌翻译）** 团队工作，恰好碰上 Jeff 领导的 **Google Brain** 团队尝试用神经网络自动化翻译。原本以为触不可及的传奇大佬，竟然在他们做出超越所有前代模型的神经网络翻译系统后，**亲自发消息给一个 L3 新人提反馈，并抛出看似疯狂却切实可行的“十倍思维（10x）”新点子**。而另一件硬核往事更让 Lenny 拍案叫绝：当年 Google Translate 存着一套极其庞大的多语种翻译语料对索引（index），运行缓慢，后来有人请 Jeff 出手重写——**结果他凭一己之力把它改快了大约 10 倍，那套核心底层代码全都是 Jeff 亲手写就的**。Lenny 瞬间大笑破案：“这下彻底解释通 Neon 为什么写代码这么神了——它肯定是拿 Jeff Dean 亲手敲出来的‘匠人级代码’训出来的！”（[1:14:32](https://www.youtube.com/watch?v=eXGdh10NuRs&t=4472s)）

节目收官，Melvin 向所有听众递出一张直白而滚烫的英雄帖（[1:14:45](https://www.youtube.com/watch?v=eXGdh10NuRs&t=4485s) – [1:15:30](https://www.youtube.com/watch?v=eXGdh10NuRs&t=4530s)）：如果你喜欢 Neon，欣赏它的品味与判断，又自认在某个高精尖领域具备过人的品味与专业眼光，欢迎联系他们一起打造下一代 Gemini——**“在后训练的世界里，我们不仅需要强化学习专家与算法建模专家，更渴望各行各业具备顶级品味与判断力的真实世界专家。”**
