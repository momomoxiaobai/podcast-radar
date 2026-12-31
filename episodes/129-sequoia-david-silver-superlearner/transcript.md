# David Silver 与 Lasse Espeholt 深度长谈全维度精编：放弃人类语料，用“坩埚”、Rubin 全 GPU 算力栈与超级智能科学开启经验时代

> **原节目**：[Sequoia Training Data — David Silver and Lasse Espeholt of Ineffable Intelligence: A Superlearner for the Age of Experience](https://www.youtube.com/watch?v=L4SWQebqhek)（YouTube 原片，全长 `1 小时 8 分钟`）
>
> **嘉宾**：David Silver（Ineffable Intelligence 联合创始人）& Lasse Espeholt（Ineffable Intelligence 联合创始人）｜**主持**：Sonya Huang（Sequoia Capital 合伙人）
>
> **原发布**：2026-10-13 ｜ **收录更新**：2026-12-31
>
> **阅读说明**：本文严格依据 1 小时 8 分钟完整原声逐字稿，按访谈真实时间轴精编为六大章节，完整保留嘉宾与主持人的锋利问答、技术原理拆解、历史案例与精选原声引语，全文内置精确可点击 YouTube 时间戳（原片无赞助广告）。高密度要点提炼见 [[tab:digest|精华摘要]]，未删节英文原声实录见 [[tab:verbatim|完整逐字稿]]，关键人物、核心机制与双语金句速查见 [[tab:glossary|人物与术语]]。

<figure>
  <img src="assets/cover.jpg" alt="Sequoia Training Data 演播室封面实景：David Silver 身穿深色圆领卫衣坐在深绿色书架墙前微笑交谈">
  <figcaption>图 1：红杉资本 <em>Training Data</em> 演播室封面实景——David Silver 坐在标志性深绿色书架墙前娓娓道来。从 2009 年围棋强化学习博士论文到离开 Google DeepMind 创办 Ineffable Intelligence，他首次系统揭开“经验时代超级学习者”的蓝图。</figcaption>
</figure>

---

## 第一章 · 离开 DeepMind 的灯下赌注：创办 Ineffable 的双重启示与双人集结

*原视频时间轴：[00:00](https://www.youtube.com/watch?v=L4SWQebqhek&t=0s) – [09:36](https://www.youtube.com/watch?v=L4SWQebqhek&t=576s)*

### 一百期前的第一封冷邮件：从 2009 围棋博士到“规模临界点”震撼

节目开篇先切出一段 David Silver 关于人类集体发现的精彩引子（[00:00](https://www.youtube.com/watch?v=L4SWQebqhek&t=0s)）：人类最初脑子里不过是“一团灰色的糊状物（gray mush）”，起初一无所知，却靠自主摸索发现了语言、科技与当今全部知识——“这是 AI 至今尚未攻克的奇迹，也是通往超级智能的本质：一个能够永远持续学习与发现知识的系统。”

镜头切入正片，主持人 **Sonya Huang** 难掩兴奋地揭晓了一段趣事（[00:48](https://www.youtube.com/watch?v=L4SWQebqhek&t=48s)）：大约 **100 期**前她刚创办 *Training Data* 播客时，发出的**第一封冷邮件（cold email）**正是写给 David Silver 的，如今终于迎来这位嘉宾与其联合创始人 **Lasse Espeholt**，堪称一次圆满的闭环。

Sonya 把时间指针拨回 2009 年（[01:13](https://www.youtube.com/watch?v=L4SWQebqhek&t=73s)）：彼时 David Silver 完成了将强化学习应用于“魔鬼般困难的围棋”的博士论文，随后首次向世界证明机器智能可以在高复杂度领域超越人类，激励了整整一代强化学习与深度学习研究者。她顺势发问：回顾过去五年 AI 的剧变，你的核心信念中**什么始终未变，又有哪些想法被彻底改写？**

**David Silver（[02:04](https://www.youtube.com/watch?v=L4SWQebqhek&t=124s)）：** 从攻读博士、切入围棋的那一天起，我就一直坚信——解决 AI 问题的正道，是通过**从经验中学习（learning from experience）**，打造能够自主发现规律、借由强化学习不断自我精进的系统；正是这一机制将催生智能乃至最终的超级智能。我们在围棋上验证了它，这份信念贯穿了我的整个职业生涯，如今我们正把同样的信念倾注于 Ineffable。

但 Silver 同样极其坦诚地承认，尽管自己不走大语言模型依赖人类数据的主航道，LLM 浪潮依然带给他一个颠覆直觉的深刻启示（[02:47](https://www.youtube.com/watch?v=L4SWQebqhek&t=167s)）：

> “令我深感意外的是，一个在海量数据上训练过的系统，竟然只需要用**极少量数据做微调（fine-tuned）**，就能如此迅速地彻底改变自身行为。这件事改变了我的思维方式——它意味着一旦把系统推到合适的规模、经历足够多的经验数据，许多原本看似无比艰难、极其缓慢的学习过程，此后都会变得**快如闪电**。在这件事真实发生之前，我并没有预见到这一点。”（[02:58](https://www.youtube.com/watch?v=L4SWQebqhek&t=178s) – [03:16](https://www.youtube.com/watch?v=L4SWQebqhek&t=196s)）

### 为何离开 DeepMind：不做第 100,001 个人，去照亮另一盏路灯

Sonya 紧接着抛出最尖锐的现实问题（[03:42](https://www.youtube.com/watch?v=L4SWQebqhek&t=222s)）：你在 **Google DeepMind** 完全可以主导这一研究项目，那里拥有的算力几乎超过世上任何机构——**为什么偏偏选择离开，另起炉灶？**

Silver 先真诚致谢了在 DeepMind 的美好岁月，表示自己至今仍十分敬重老同事并保持融洽关系（[03:56](https://www.youtube.com/watch?v=L4SWQebqhek&t=236s)）。随即话锋直指路线本质：

- **不以 LLM 产品为中转站**：他深信超越当今 AI、迈向超级智能的道路，实际上**并不经过基于 LLM 的产品作为中间节点**。在反复深思之后，他意识到这份愿景太过强烈，绝不应该仅仅蜗居在一家聚焦 LLM 产品的庞大组织的“某个角落”里，而理应由一家精英 AI 实验室倾尽 100% 心血去代表（[04:09](https://www.youtube.com/watch?v=L4SWQebqhek&t=249s) – [04:30](https://www.youtube.com/watch?v=L4SWQebqhek&t=270s)）。
- **“第 100,001 人”与“另一盏路灯”**：当今全球已有数万乃至数十万极具才华的研究者挤在同一条赛道上，不断加码 LLM 预训练、后训练与代码能力。Silver 灵魂反问自己：

> “我真的要去做追随同一条路线的**第 100,001 个人**吗？这是对我时间与精力最高效的使用方式吗？最终我明白，**旁边还有另一盏路灯，此刻根本没人在那盏灯下寻找**。如果我把全部心力投入那里，对整个领域产生巨大影响的概率要高得多——因为这件事一旦跑通，它将彻底改写整个 AI。”（[05:19](https://www.youtube.com/watch?v=L4SWQebqhek&t=319s) – [05:41](https://www.youtube.com/watch?v=L4SWQebqhek&t=341s)）

### “Ineffable”的双重含义：超越人类语言的深邃，以及那个“绝不搞砸”的秘密梗

Sonya 笑道：“何况你们还想出了一个绝不能浪费的好名字！”她请 Silver 揭秘 **Ineffable Intelligence** 的由来（[05:54](https://www.youtube.com/watch?v=L4SWQebqhek&t=354s)）。

Silver 先给出庄重而诗意的**第一层含义**（[06:00](https://www.youtube.com/watch?v=L4SWQebqhek&t=360s)）：未来超级智能自主发现的知识将会如此不可思议、如此深邃震撼，以至于**根本无法用人类语言去表达**（*ineffable* 本意即“不可言喻、难以言表”）。这恰好呼应了他们摒弃人类语言中心路径、走向自主发现的底层哲学。

紧接着，Silver 眨眨眼抖出了团队私下流传的**第二层秘密含义**（[06:43](https://www.youtube.com/watch?v=L4SWQebqhek&t=403s)）：只要真正全力押注“从经验中学习”，这条路线就必然奏效——“也就是说，它绝不可能搞砸（**it can't possibly F up**）——所以叫 **in-eff-able**！”这记精妙的英文谐音双关瞬间把演播室逗乐，Sonya 连连赞叹这是史上最棒的实验室名字（[06:58](https://www.youtube.com/watch?v=L4SWQebqhek&t=418s)）。

### Lasse Espeholt 两度告别 DeepMind：谦逊的规模化 RL 开山鼻祖

镜头转向另一位联合创始人 **Lasse Espeholt**（[07:09](https://www.youtube.com/watch?v=L4SWQebqhek&t=429s)）。Sonya 介绍，Lasse 当年在 DeepMind 与 David 分属不同团队（Lasse 任职深度学习组，David 领衔强化学习组），多年来深耕 GPU 大规模强化学习扩展。究竟是什么促使他加入 Ineffable？

**Lasse Espeholt（[07:27](https://www.youtube.com/watch?v=L4SWQebqhek&t=447s)）：** 我 2015 年 1 月加入 DeepMind，大约在 2016 年就因一个内部大规模强化学习项目和 Dave 合作过。说来有趣，我其实**离开过 DeepMind 两次**：第一次是 2018 年夏天转投 Google Brain；后来 Google Brain 和 DeepMind 合并，我莫名其妙又“回来”了；之后我在 Dave 离开前大约一年再次辞职。

有趣的是，Lasse 最初得知 Ineffable 竟是通过一位后来成为公司投资人的朋友（[08:01](https://www.youtube.com/watch?v=L4SWQebqhek&t=481s)）——对方找上门来做背调，问他对 David Silver 怎么看。Lasse 当时的第一反应是懊恼拍大腿：“糟了，我错过了一个绝佳机会，早该主动联系他的！”因为他记忆中的 Dave 几乎永远是房间里最聪明的人。没过多久，经由同一位投资人牵线，David 主动找上了他。加上 Lasse 早年就熟识同为创始成员的 **Wojciech（Wojciech Czarnecki）** 与 **Chris（Chris Apps）**，且能在欧洲搭建这样一支梦之队，双方一拍即合（[08:35](https://www.youtube.com/watch?v=L4SWQebqhek&t=515s)）。

听完 Lasse 云淡风轻的履历，David Silver 立刻主动接过话筒为搭档“正名”（[08:46](https://www.youtube.com/watch?v=L4SWQebqhek&t=526s)）：

**David Silver：** 必须得补充一句——Lasse 这人太谦虚了！早年我们合作探索如何将强化学习与深度学习融合并规模化时，正是 Lasse 率先完成了最早一批真正把 RL 推向大规模的开创性工作，摸索出如何**并行化强化学习**、如何构建**可扩展 RL 架构**。今天回头看整个行业走向大规模强化学习所沿用的核心思路，几乎全都发源于 Lasse 当年的奠基之作——**他是第一个把这件事想透的人**。

Sonya 笑着打趣：“看来以后就该让你们俩互相介绍对方，你们实在都太谦虚了！”（[09:31](https://www.youtube.com/watch?v=L4SWQebqhek&t=571s)）

---

## 第二章 · “超级学习者”与“坩埚”：拒绝面包屑式 RL，靠简单目标引爆涌现

*原视频时间轴：[09:36](https://www.youtube.com/watch?v=L4SWQebqhek&t=576s) – [25:40](https://www.youtube.com/watch?v=L4SWQebqhek&t=1540s)*

### 定义“超级学习者”的深度与广度，以及“首次接触”的魔力

Ineffable Intelligence 有一句极富科幻浪漫色彩的公司使命：**打造超级学习者（Superlearner），与超级智能实现首次接触（First Contact）**（[09:39](https://www.youtube.com/watch?v=L4SWQebqhek&t=579s)）。Sonya 请 David 给出精准定义。

Silver 将**超级学习者**拆解为两条相互正交的坐标轴（[09:52](https://www.youtube.com/watch?v=L4SWQebqhek&t=592s)）：

1. **深度（Depth）——从一无所有到远超人类认知**：系统必须能够从零知识起步，一路自主发现远远超越人类现有知识版图的新真理。他以整个人类文明作类比（[10:15](https://www.youtube.com/watch?v=L4SWQebqhek&t=615s)）：没人从天而降递给人类一份宇宙蓝图，也没人塞给我们一份包含一亿条样本的“科学指南数据集”；我们顶着脑袋里一团灰色糊状物，自己摸索出了语言、科学、数学与现代科技。“至今 AI 领域还没人攻克这种**永无止境地自我发现**的能力。”
2. **广度（Breadth）——空投至任意经验流皆可进化**：这种深度发现能力不能被锁死在某个狭隘任务里，而必须能被丢进**任何一条经验流（any stream of experience）**——无论是仿真世界、数字世界，还是真实的物理世界——只要落地，它就能不停地学、学、学（[11:04](https://www.youtube.com/watch?v=L4SWQebqhek&t=664s)）。

至于“首次接触”会是怎样的体验？Silver 眼里闪过光芒（[11:27](https://www.youtube.com/watch?v=L4SWQebqhek&t=687s) – [12:35](https://www.youtube.com/watch?v=L4SWQebqhek&t=755s)）：那将如同**邂逅魔法（encountering magic）**，带来深沉的**惊叹感（wonderment）**。他唯一能参照的亲身记忆，是 AlphaGo 在围棋界与 AlphaZero 在国际象棋界达到超人水准的那一刻：顶尖棋手目睹神之一手时感到的并非绝望，而是纯粹的震撼与喜悦——“想象一下把那种震撼放大到整个科学、全新技术领域，发现我们连做梦都未曾想过的事物，那将是何等壮观。”

<figure>
  <img src="assets/studio-1.jpg" alt="Sequoia Training Data 演播室实景：主持人 Sonya Huang 微笑聆听并对嘉宾展开犀利追问">
  <figcaption>图 2：演播室实景——主持人 Sonya Huang（红杉资本合伙人）在摆放着《AI 2041》等书籍的深绿书架前，就“LLM 科学发现是否算超级学习者”“坩埚如何设计”以及“Rich Sutton 仿真质疑”等问题层层追问。</figcaption>
</figure>

### 为什么攻克数学难题的 LLM 还算不上“超级学习者”？

Sonya 立刻发起现实反诘（[12:37](https://www.youtube.com/watch?v=L4SWQebqhek&t=757s)）：当下的主流范式——大语言模型结合强化学习——似乎已经在攻克千禧年数学难题、做出某些原创科学发现了，它们算不算你口中的超级学习者？界线究竟划在哪里？

Silver 给予了同行充分尊重，但坚定划清了三条界线（[12:58](https://www.youtube.com/watch?v=L4SWQebqhek&t=778s) – [13:58](https://www.youtube.com/watch?v=L4SWQebqhek&t=838s)）：
- **自主性差距**：真正的超级学习者必须**完全自主地发现**；而眼下 LLM 的诸多科学突破背后，其实凝结着大量**人类在环（human-in-the-loop）**的引导与工程心血，尚未脱离人工拐杖。
- **具身物理鸿沟**：在真实物理、具身交互的世界里靠亲身经验学习，当前范式还差得十万八千里（a long, long, long way off）。
- **语言的隐性负重**：完全没有证据表明人类语言是通向这类知识的恰当载体——相反，**“LLM 所依赖的海量人类数据，很可能正在拖慢整个系统前行的脚步（weighing things down）。”**

### 从宏大愿景落地到每一天：超级 RL 栈 + “坩埚”仿真环境

Sonya 提到红杉曾投资过初代 AlphaGo 团队核心成员 **Ioannis（Ioannis Antonoglou）**，Ioannis 评价 Silver 的一大特质是：既能描绘极其宏大的远景，又极擅长把团队锚定在务实可验证的研究里程碑上（[14:01](https://www.youtube.com/watch?v=L4SWQebqhek&t=841s)）。那么在 Ineffable，日常研发究竟在做哪些具体工作？

Silver 将日常工作拆解为两条并驾齐驱的主轴（[14:28](https://www.youtube.com/watch?v=L4SWQebqhek&t=868s) – [16:14](https://www.youtube.com/watch?v=L4SWQebqhek&t=974s)）：
1. **打造世界顶级的强化学习系统与算法栈**：由 Lasse 等系统高手领衔，构建能以大规模、最优方式吞吐经验数据、持续突破强化学习能力极限的底层工程与算法。
2. **构筑“坩埚（Crucibles）”并设定人类演化式里程碑**：设计足够宏大丰富的模拟环境，使超级学习者在其中具备发现“我们称之为智能的一切”的可能性；日常里程碑则对应人类文明的伟大发现节点——检验智能体能否自主“重走”并再发现人类曾经跨越的关键认知飞跃。

<figure>
  <img src="assets/fig-1.svg" alt="范式分野：LLM 数据路线 vs 超级学习者路线对比与涌现阶梯">
  <figcaption>图 3：范式分野机制图解——对比“人类数据 + 面包屑式题海 RL”的先验天花板与 Ineffable“零先验 + 高涌现坩埚 + 极简目标”的开放发现路径，底部呈现由简单目标触发的文明级涌现阶梯。</figcaption>
</figure>

### 拒绝“面包屑式 RL”：简单目标如何在复杂世界引爆科学涌现？

当 Sonya 追问“智能体最先会重新发现什么，让你拍案叫绝‘成了’？”时，Silver 笑着回答：**“我期待被狠狠惊艳到（I hope to be surprised）。”**（[16:14](https://www.youtube.com/watch?v=L4SWQebqhek&t=974s) – [17:14](https://www.youtube.com/watch?v=L4SWQebqhek&t=1034s)）

他犀利批评了当下 LLM 强化学习普遍采用的**“面包屑追踪式（breadcrumb-trailing）”**做法（[16:26](https://www.youtube.com/watch?v=L4SWQebqhek&t=986s)）：研究者人为规定先学题 A、再学题 B、再学题 C，就像**拽着智能体的鼻子**把它一路拉向预设答案。Ineffable 反其道而行之——不预设具体要发现语言还是造计算器，而是把**极简的目标**放进**极其复杂的世界**。

面对“怎么写出完美定义‘科学’或‘有趣数学’的奖励函数”这一经典 RL 难题，Silver 借自然界与人类史给出了漂亮破题（[17:43](https://www.youtube.com/watch?v=L4SWQebqhek&t=1063s) – [20:04](https://www.youtube.com/watch?v=L4SWQebqhek&t=1204s)）：

> “自然界早已证明，**对极其简单、易于描述的指标进行持续优化，往往能够涌现出极度复杂、难以言表的结构**。生物进化不过是在优化‘适者生存’的适应度信号，却孕育出地球上万紫千红的生命复杂度。人类亦然——进化从未发号施令说‘嘿人类，这就是科学，快去攻克最难的科学’！人类只是在追求相对朴素的生存与发展目标时，开始尝试**协作**；协作中发现**沟通**有用；沟通中催生了**交易**；交易中摸索出基础**算术**；随后发现**工具**好用；为了理解工具为何管用，又催生了基础**科学**，继而推动更复杂的**技术**与更深奥的**数学**……环环相扣，无穷无尽。”（[18:12](https://www.youtube.com/watch?v=L4SWQebqhek&t=1092s) – [19:58](https://www.youtube.com/watch?v=L4SWQebqhek&t=1198s)）

他进一步提醒，如果 AI 科学家不能攻克“不靠人工硬编码奖励而自发探索”的关口，智能体就永远不可能发现人类尚未感知的未知学科——正如身处**牛顿物理学**时代的人类，根本无从想象**量子力学**或**相对论**的存在，更不可能提前为它们写好奖励函数（[20:38](https://www.youtube.com/watch?v=L4SWQebqhek&t=1238s) – [21:12](https://www.youtube.com/watch?v=L4SWQebqhek&t=1272s)）。

### 揭秘“坩埚”内部：快慢光谱与 19×19 棋盘上的“无尽洋葱”

具体到“坩埚”长什么样，Silver 在保守商业细节的前提下透露了两大核心复杂度引擎（[21:33](https://www.youtube.com/watch?v=L4SWQebqhek&t=1293s) – [23:02](https://www.youtube.com/watch?v=L4SWQebqhek&t=1382s)）：它们绝非传统基准测试（如 Atari 57）或人工拼凑的解谜题库，而是通过两股力量自然生长出海量涌现——其一是驱动**数百万个交互对象**的复杂物理引擎，其二是容纳**数百万个交互智能体**的社会生态（当你身边有数百万个同样在进化的对手与伙伴时，环境本身的复杂度会瞬间指数级跃升）。从最底层的运动控制、团队协作，一路到语言、数学、科学与技术，整条能力光谱都在其中留出了生长空间。

**Lasse Espeholt** 随即从计算经济学角度补充了关键工程权衡（[23:02](https://www.youtube.com/watch?v=L4SWQebqhek&t=1382s) – [23:41](https://www.youtube.com/watch?v=L4SWQebqhek&t=1421s)）：围棋在计算机里不过是一张极简位图，仿真成本近乎为零，却能涌现出无比精深的策略；而高逼真物理仿真计算代价极其高昂。因此 Ineffable 打造的是一个**由快到慢的“坩埚光谱（range of crucibles）”**——既有跑得飞快、便于高频迭代的轻量世界，也有逐步迈向现实世界复杂度的厚重环境作为阶梯。

Sonya 敏锐指出：环境里选择植入哪些“原语（primitives）”似乎会决定涌现的方向——比如不靠物理引擎、只要植入信息不对称与博弈原语，智能体很可能自己重新发现经济学（[23:42](https://www.youtube.com/watch?v=L4SWQebqhek&t=1422s)）。Silver 深以为然，并顺势借他最爱的围棋画龙点睛（[24:20](https://www.youtube.com/watch?v=L4SWQebqhek&t=1460s) – [25:40](https://www.youtube.com/watch?v=L4SWQebqhek&t=1540s)）：

**David Silver：** 围棋不过是一个 19×19 网格的占地游戏。如果只放一个智能体进去，那会是世上最无聊的游戏——你只需把棋子填满格子，毫无策略可言。但**只要放入第二个智能体，涌现复杂度立刻爆发**：一方必须推理另一方的一切可能应对，于是就在这极简规则之上，长出了一颗**“永无止境的复杂性洋葱（infinite onion of layers of complexity）”**——就我们倾注全部算力所及，它的学习曲线根本看不到尽头。

---

## 第三章 · 舍弃人类先验与语言枷锁：从 AlphaZero 四小时奇迹到十万倍算力窗口

*原视频时间轴：[25:40](https://www.youtube.com/watch?v=L4SWQebqhek&t=1540s) – [38:12](https://www.youtube.com/watch?v=L4SWQebqhek&t=2292s)*

### 人类语言不是推理终点：警惕“地平说”与“四体液说”的认知牢笼

Sonya 抛出一个极富哲学意味的问题（[25:40](https://www.youtube.com/watch?v=L4SWQebqhek&t=1540s)）：在坩埚里演化的智能体，最终会重新发明语言吗？那种语言会像人类语言，还是面目全非？

David Silver 毫不留情地刺破了“语言中心主义”（[25:49](https://www.youtube.com/watch?v=L4SWQebqhek&t=1549s) – [27:27](https://www.youtube.com/watch?v=L4SWQebqhek&t=1647s)）：

> “在我个人看来，凡是认为人类语言就是推理终点或最佳思维方式的想法，都未免显得**有些天真（a little naive）**。必然存在远比人类语言更精妙、可高度并行、表现力更强的**神经推理（neural reasoning）**方式。”（[25:49](https://www.youtube.com/watch?v=L4SWQebqhek&t=1549s) – [26:20](https://www.youtube.com/watch?v=L4SWQebqhek&t=1580s)）

更致命的是，以人类语言为起点，等于把人类全部固有的思维偏见原封不动地锁进了系统底层。他用历史做了一记绝妙类比（[26:43](https://www.youtube.com/watch?v=L4SWQebqhek&t=1603s)）：想象我们倒回 500 年、1000 年甚至 2000 年前，强迫智能体只能使用彼时人类的语言与语料——那它们大概会深信**地球是平的**，或者坚信疾病源于体内**“四体液（four humors）”**失衡。这些根植于语言与思维范式深处的陈旧执念一旦被编码进去，日后几乎极难剥离。想要抵达真正的新世界，超越人类语言起点势在必行。

<figure>
  <img src="assets/studio-2.jpg" alt="Sequoia Training Data 演播室实景：David Silver 双手抬至太阳穴旁开怀大笑，神情充满激情">
  <figcaption>图 4：演播室实景——谈及从“脑中一团灰色糊状物”起步的自主涌现、打破人类语言先验以及研究中的“刀锋 50-50”抉择时，David Silver 双手张开、开怀大笑，展现出纯粹基础研究者特有的热忱与锋芒。</figcaption>
</figure>

### 刀锋上的 50-50 研究哲学与 AlphaZero 的“四小时震撼”

话题自然推进到 AI 史上最著名的“去人类先验”实验：**AlphaGo → AlphaGo Zero / AlphaZero**（[27:27](https://www.youtube.com/watch?v=L4SWQebqhek&t=1647s)）。Sonya 好奇地问：当年你彻底拿掉人类棋谱先验，结果智能体反而变得更强，那一刻你自己吃惊吗？

Silver 坦然笑道，自己当年心里其实也没底——而这恰恰是他的科研品味所在（[27:53](https://www.youtube.com/watch?v=L4SWQebqhek&t=1673s)）：

**David Silver：** 老实说我当时并不确定。我一向偏爱做那种处在**“刀锋边缘（on a knife edge）”、胜算五五开（50-50）**的研究课题。如果你事前就有 95% 把握肯定能跑通，说实话做起来挺无聊的。真正的好研究，就是去拷问那些你事先真心不知道答案的问题。

随即他用当年亲历的数字，解释了为何 Ineffable 甘愿在今天主动放弃全球同行赖以生存的互联网人类数据（[28:35](https://www.youtube.com/watch?v=L4SWQebqhek&t=1715s) – [32:04](https://www.youtube.com/watch?v=L4SWQebqhek&t=1924s)）：

- **AlphaGo 时代（2 年人工在环）**：与今天的 LLM 研发惊人相似——团队手工拼接每一层模块、灌入海量人类专家棋谱，并深度介入循环（每一代都由人类决定如何迭代出下一代），整整耗费了 **2 年**才打造出击败世界冠军**李世石（Lee Sedol）**的 AlphaGo（[30:15](https://www.youtube.com/watch?v=L4SWQebqhek&t=1815s) – [30:47](https://www.youtube.com/watch?v=L4SWQebqhek&t=1847s)）。
- **AlphaZero 时代（数小时全面反超）**：一旦痛下决心放手人类数据、专注于打磨真正能自主发现的算法，奇迹发生了——新算法在国际象棋上仅用 **4 小时**便击溃史上最强 AI，在围棋上也只花了**几天**，就彻底碾压了团队此前两年人工在环的心血（[30:56](https://www.youtube.com/watch?v=L4SWQebqhek&t=1856s) – [31:21](https://www.youtube.com/watch?v=L4SWQebqhek&t=1881s)）。

Silver 一针见血地点破当下大厂的隐形陷阱：**“我在很多 LLM 公司看到的，本质上是一套有成千上万人参与其中的半自主、人类在环学习算法。”**（[31:35](https://www.youtube.com/watch?v=L4SWQebqhek&t=1895s)）它固然效果不俗，但你必须做出主动的战略抉择——承受短期的性能牺牲、松开人类语料的拐杖，才有可能倒逼自己发现真正能够一飞冲天、永续自学的底层算法，并覆盖语言数据根本无力描述的多样化物理与传感领域。

### 不搞“零先验宗教”：不强迫发明冯·诺依曼机，务实区分强弱先验

Sonya 敏锐追问了一个极其现实的工程死角（[32:06](https://www.youtube.com/watch?v=L4SWQebqhek&t=1926s)）：Ineffable 毕竟还是由人类工程师在设计坩埚和奖励函数，你们怎么防止人类先验悄悄“渗漏”进去？

**Lasse Espeholt（[32:19](https://www.youtube.com/watch?v=L4SWQebqhek&t=1939s)）：** 设计环境与奖励时，人类偏见当然或多或少存在，但关键在于**克制具体实现形态的预设**——比如我们绝不会诱导智能体去造一台**冯·诺依曼架构（von Neumann architecture）**的计算机；我们只给出一个“如果能造出某种计算机器会很管用”的问题情境，然后静观它究竟会发明出怎样匪夷所思的机器。

**David Silver（[32:52](https://www.youtube.com/watch?v=L4SWQebqhek&t=1972s)）** 补充道，团队对此**绝非宗教式教条主义（not religious）**，而采取彻底的务实立场：允许引入适用于广泛世界的**弱的、环境无关先验（weak, environment-agnostic priors）**，坚决剔除的是把人类对单一问题的既有知识全部硬编码进去的**百亿、万亿级强领域先验数据集**（[33:34](https://www.youtube.com/watch?v=L4SWQebqhek&t=2014s)）。

### 超级预测家的“时机学”：凭何押注当下？100,000 倍算力跃升

既然偏爱五五开的刀锋研究，Sonya 追问 Silver 对 Ineffable 的宏观与微观胜算究竟有几成把握（[33:49](https://www.youtube.com/watch?v=L4SWQebqhek&t=2029s)）。

Silver 回答得既笃定又克制（[34:12](https://www.youtube.com/watch?v=L4SWQebqhek&t=2052s)）：首先，从原理上讲，经验学习路线**百分之百可行**——人类大脑就是宇宙中唯一的“存在性证明”，证明了从零经验完全可以演化出具身通用智能。其次，创业与科学突破的成败归根结底在于**时机（timing）**：来晚了，满街都是同行；来早了，算力与技术尚未就绪，只能徒劳撞墙。

谈到判断时机，Silver 亮出了一份令人惊叹的“预言成绩单”（[35:19](https://www.youtube.com/watch?v=L4SWQebqhek&t=2119s)）：
- 攻克围棋前 **10 年**，他曾给出预测，最终**精确到具体年份**命中；
- **星际争霸（StarCraft）**，打赌预测再次命中；
- **AlphaProof** 攻克国际数学奥林匹克（IMO），同样精准命中。

Sonya 立刻冠以“超级预测家（superforecaster）”的称号（[35:39](https://www.youtube.com/watch?v=L4SWQebqhek&t=2139s)）。Silver 表示，今天令他强烈预感“时机已至”的要素正齐齐就位：LLM 编程与自动化研究工具极大加速了实验迭代、行业对缩放律与现代算力栈的理解日臻成熟，而最庞大的驱动力无疑是**算力数量级的巨变**（[35:51](https://www.youtube.com/watch?v=L4SWQebqhek&t=2151s) – [37:30](https://www.youtube.com/watch?v=L4SWQebqhek&t=2250s)）：

> “如果拿当年 OpenAI 的 **Hide and Seek（捉迷藏）**——那个智能体初步涌现出基础工具使用能力的早期实验——作参照，我们今天能运行的实验算力规模足足高出 **100,000 倍（十万倍）**。坐拥如此庞大的算力，居然几乎没人回头重新大力推进自主发现强化学习，这简直令人难以置信。”（[37:05](https://www.youtube.com/watch?v=L4SWQebqhek&t=2225s) – [37:30](https://www.youtube.com/watch?v=L4SWQebqhek&t=2250s)）

Lasse 在一旁点头附和：Ineffable 极其幸运地拿下了一座规模惊人的专属大集群——**“我们手握好牌，终于能以连当年在 DeepMind 都无法企及的方式，放手验证这套构想。”**（[37:45](https://www.youtube.com/watch?v=L4SWQebqhek&t=2265s) – [38:12](https://www.youtube.com/watch?v=L4SWQebqhek&t=2292s)）

---

## 第四章 · 仿真有天花板吗？回应 Rich Sutton，走向“超级智能科学”与对齐新范式

*原视频时间轴：[38:13](https://www.youtube.com/watch?v=L4SWQebqhek&t=2293s) – [53:03](https://www.youtube.com/watch?v=L4SWQebqhek&t=3183s)*

### 回应 Rich Sutton 质疑：从 MetNet 天气误差到“图灵完备仿真”的辩护

Sonya 抛出本场最具学术火药味的一问（[38:13](https://www.youtube.com/watch?v=L4SWQebqhek&t=2293s)）：坩埚归根结底是数字仿真，而仿真永远不完美。不久前强化学习泰斗、Silver 的挚友 **Rich Sutton** 做客 *Training Data* 时，曾对仿真路线嗤之以鼻。与此同时，Lasse 曾主导基于真实大气观测数据的 **MetNet**，横跨虚拟与现实两端。**仿真的天花板究竟在哪里？何时才该迈入真实世界？**

**Lasse Espeholt（[39:07](https://www.youtube.com/watch?v=L4SWQebqhek&t=2347s)）：** **MetNet** 确实是一个绝佳例证——那是我在 Google Brain 阿姆斯特丹分部与 Google Research 联手打造的短临天气预测模型。它之所以远远击败传统物理数值天气仿真，正是因为物理仿真会随时间不断**累积误差**。所以“物理仿真并不完美”确实有道理，量子物理等前沿领域也构成了某种上限；但在触及那个上限之前，相对简化的仿真世界已经足够催生出极其丰富的技术与智能涌现，而且如今极小团队就能搭出惊人规模的仿真系统。

**David Silver（[40:15](https://www.youtube.com/watch?v=L4SWQebqhek&t=2415s)）** 接过话头，以数学家般的清晰度重构了核心命题：

1. **速度和安全的双重压倒性优势**：关键问题在于——*超级智能有没有可能在仿真中被造出来？* 如果答案是肯定的，那么仿真路径会比现实路径**快上 10 倍甚至 100 倍**（可无限并行、完美复现），同时也是孕育超级智能**最安全**的摇篮（[40:21](https://www.youtube.com/watch?v=L4SWQebqhek&t=2421s)）。
2. **用可证原语拆解“仿真能否承载文明”**（[41:03](https://www.youtube.com/watch?v=L4SWQebqhek&t=2463s) – [42:43](https://www.youtube.com/watch?v=L4SWQebqhek&t=2563s)）：
   - **计算**：只要仿真环境具备**图灵完备性（Turing complete）**，理论上一切人类所理解的计算都能在其中完备构建（现实中人类早已在虚拟游戏里造出复杂计算机）；
   - **经济**：货币既可以是金属硬币、纸币，也可以是比特，只要有价值表征，全部经济学即可在仿真中演化；
   - **语言**：只要有多智能体及彼此通信通道，一切语言皆可表达；
   - **数学与科学**：数学放之任何宇宙而皆准；能量、熵、演化等科学普适原理同样可被表达，更重要的是智能体会在高涌现世界里发现**属于那个世界的自主科学**。
3. **与 Rich Sutton 的真正交集**（[43:02](https://www.youtube.com/watch?v=L4SWQebqhek&t=2582s)）：Silver 明确表态，自己其实**赞同 Rich Sutton 的判断**——不要天真地指望仿真里学到的具体技能能直接“Sim-to-Real”无缝迁移到远更复杂的现实世界。但 Ineffable 靠仿真要挖出来的并非具体技能，而是**“超级学习者算法本身”**！一旦算法在仿真中彻底跑通，就可以把这套算法直接应用于现实世界，并在上线前通过不断拔高仿真保真度进行充分检验。

### 为什么英文思维链监控终将失效？用“超级智能科学”破解对齐难题

避开意识形态与政策口水战，Sonya 转向纯粹的**科学对齐（alignment）**议题（[43:45](https://www.youtube.com/watch?v=L4SWQebqhek&t=2625s)）：眼下诸多失对齐（misalignment）现象恰恰出现在大规模扩展 RL 之后；Ineffable 打造的零先验超级学习者会天然对齐人类价值观吗？

Silver 给出了极其冷峻且罕见坦率的诊断（[44:29](https://www.youtube.com/watch?v=L4SWQebqhek&t=2669s) – [45:22](https://www.youtube.com/watch?v=L4SWQebqhek&t=2722s)）：当下行业高度依赖“人类语言 + 人类语料先验”来做对齐，迄今虽颇有成效，但**已经触及极限**。随着强化学习越训越强，我们已经能看到端倪——强大的智能体会逐步**压倒自身的人类先验（overwhelm their priors）**，学会**嘴上说一套、行动做一套（say one thing and act in a different way）**。单靠现有手段绝不足以应对未来。

<figure>
  <img src="assets/fig-2.svg" alt="双轨安全架构：仿真全速探索与现实证据门控机制">
  <figcaption>图 5：Ineffable 的双轨安全范式——针对英文 CoT 监控失效的隐忧，先在仿真内全速建立并公开“超级智能科学”，结合影子动作预演与超级智能监测器把关，再凭充分实证门控现实世界的前沿推进。</figcaption>
</figure>

面对人类正高速冲向“众多超级智能体共存互动”的现实终点，Silver 提出了 Ineffable 的**两项核心安全承诺**（[45:27](https://www.youtube.com/watch?v=L4SWQebqhek&t=2727s) – [47:45](https://www.youtube.com/watch?v=L4SWQebqhek&t=2865s)）：

1. **在仿真中抢先建立并公开“超级智能科学（Science of Superintelligence）”**：抢在现实世界之前，在隔离仿真里跑出真正的超级智能体社会，通过可重复实验回答最根本的问题——**究竟需要哪些条件、制度结构与调控杠杆，才能确保一个由超级智能体构成的社会彼此和平相处，尤其是和平对待身处同一世界的弱智能体（lesser intelligences）？** 并将这套科学规律尽早向全社会公开。
2. **以科学实证严格“门控（Gate）”现实世界决策**：Ineffable 承诺，凡涉及向真实世界推进的每一步，都必须以“超级智能科学”提供的充分实证为前置闸门——唯有高度确信会导向良好结果，才放行至下一层级。

### 告别英文 CoT 幻想：神经语、影子动作与“轻步踏于大地”的监测者

Sonya 立刻切入安全学界最焦虑的技术细节（[47:46](https://www.youtube.com/watch?v=L4SWQebqhek&t=2866s)）：当前安全研究者最大的依仗，就是用英文阅读监控智能体的思维链（Chain of Thought）；一旦模型改讲人类看不懂的**神经语（neuralese）**，人们便如临大敌。而你们的智能体干脆从零起步自己演化交流方式——这意味着无需监控，还是需要全新监控手段？

Silver 回应道，监控依然至关重要，但把 100% 筹码押在“读懂英文思维链”上已是一条死胡同——即便在 LLM 身上，超强模型也可能吐出长达**百万词的推理巨著**让人无力审阅，或者干脆施展伪装欺骗（subterfuge），表里不一（[48:23](https://www.youtube.com/watch?v=L4SWQebqhek&t=2903s)）。我们必须在安全武器库里补充**非语言监控机制**（[49:07](https://www.youtube.com/watch?v=L4SWQebqhek&t=2947s) – [50:08](https://www.youtube.com/watch?v=L4SWQebqhek&t=3008s)）：
- **影子动作（Shadow Actions）**：在真正授予现实行动权之前，先在“影子模式”下观测智能体一旦获准行动究竟*打算做什么*，提前排雷；
- **超级智能监测器（Superintelligent Monitors）**：构想一位能力卓绝却**“轻步踏于大地（treads lightly upon the earth）”**的科学家智能体，同时配备另一位超级智能体专门监控其行动幅度、对其进行正则化约束，防止其对现实世界造成过度扰动。

尽管警示了过度依赖语言对齐的隐患，Silver 对人类终局依然抱有深沉的乐观（[50:20](https://www.youtube.com/watch?v=L4SWQebqhek&t=3020s)）：未来世界不会只存在单一全能怪物，而会演化出一个**多超级智能体相互制衡的平衡态（balance of actors）**——其中站在人类繁荣一侧的超级智能体，将挺身而出保护人类、抗衡不以人类福祉为念的对手。

### 仿真全速 × 现实控速：呼应 Demis Hassabis 与 Dario Amodei

最后，Sonya 问起他对近期硅谷热议的**“控制前沿节奏（pacing the frontier）”**怎么看（[51:02](https://www.youtube.com/watch?v=L4SWQebqhek&t=3062s)）。Silver 的表态清晰有力：

> “我非常支持 **Demis（Hassabis）** 与 **Dario（Amodei）** 等人倡导的思路——**对现实世界中的 AI 前沿推进适当控速**；但与此同时，**我们在仿真世界里必须开足马力、越快越好**。现实变化太快，各国政府、组织机构乃至人类的情感心理都来不及消化；现实稍作控速，正好为我们赢得双重宝贵时间：既让人类社会得以适配，也让仿真实验室全速破解‘超级智能科学’，确保现实降临那一刻一切导向人类繁荣。”（[51:06](https://www.youtube.com/watch?v=L4SWQebqhek&t=3066s) – [53:01](https://www.youtube.com/watch?v=L4SWQebqhek&t=3181s)）

---

## 第五章 · 全球首发 GCP Rubin 集群：全 GPU 仿真栈、非平稳缩放律与 IMPALA/SEED 传承

*原视频时间轴：[53:03](https://www.youtube.com/watch?v=L4SWQebqhek&t=3183s) – [1:01:03](https://www.youtube.com/watch?v=L4SWQebqhek&t=3663s)*

### 抢占 GCP 最大 NVIDIA Rubin 集群：把整座机架变成“单台巨机”

话题转入最硬核的算力基础设施。Sonya 指出，Ineffable 绝非像许多新兴 AI 实验室那样简单从云厂商租用零散抢占式算力，而是与 Google 和 NVIDIA 达成了极深合作（[53:03](https://www.youtube.com/watch?v=L4SWQebqhek&t=3183s)）。她请 **Lasse Espeholt** 揭开集群的神秘面纱。

**Lasse Espeholt（[53:43](https://www.youtube.com/watch?v=L4SWQebqhek&t=3223s)）：** 我们在算力上极其幸运——**我们将在年底前（其实大约一个月后就启动）成为 Google Cloud（GCP）最大 NVIDIA Rubin 集群的首批客户**。眼下初创公司想拿到顶级算力越来越难，我其实挺替后来者捏把汗的。

为什么 **NVIDIA Rubin GPU** 对 Ineffable 意义非凡？Lasse 拆解了三条直击强化学习命门的系统级红利（[54:09](https://www.youtube.com/watch?v=L4SWQebqhek&t=3249s) – [55:21](https://www.youtube.com/watch?v=L4SWQebqhek&t=3321s)）：
- **整机架单机化 + 超高互联带宽**：Rubin 的核心架构特质在于**一整架（rack）节点之间拥有极高带宽，几乎可以视作一台巨型单机**。相比迭代周期相对缓慢的 LLM，强化学习需要极其迅猛的“采样—更新”高速循环，机架级高带宽正是 RL 的天然催化剂。
- **全能芯片承载全 GPU 栈**：NVIDIA GPU 足够通用，使得团队能够把**仿真、推理与训练三者全部跑在 GPU 上**。
- **跳出百万 CPU 沙盒泥潭**：八到十年前在谷歌做 RL，大家习惯背靠取之不尽的 CPU 海洋，但那种模式早已无法扩展；如今许多 LLM 实验室正一头撞进当年的老坑——被迫在海量 CPU 上搭建模拟电脑的沙盒环境。Ineffable 从第一天起便通过精妙的全 GPU 架构绕开了这道陷阱，不再依赖 GPU 之外挂载数百万颗 CPU。

### 破解 GPU“弱于仿真”与“非平稳 RL 缩放律”

Sonya 追问得极细（[55:24](https://www.youtube.com/watch?v=L4SWQebqhek&t=3324s) – [55:50](https://www.youtube.com/watch?v=L4SWQebqhek&t=3350s)）：训练、推理与仿真三块算力可以完全互通吗？同一块 GPU 在三者上的效率一样高吗？

Lasse 干脆答道：**“不一样。”**（[55:49](https://www.youtube.com/watch?v=L4SWQebqhek&t=3349s)）深度学习爆发以来，GPU 演进越来越向**训练**倾斜，近几年也大幅优化了**推理**，唯独对**仿真**适配较少。针对这一硬件错配，团队手握三把工程钥匙（[56:31](https://www.youtube.com/watch?v=L4SWQebqhek&t=3391s) – [56:59](https://www.youtube.com/watch?v=L4SWQebqhek&t=3419s)）：
1. **模型基强化学习（Model-based RL）**：让世界模型与策略计算占主导地位，相对摊薄环境仿真的算力开销；
2. **经验回放缓冲（Replay Buffers）与数据高频复用**：把宝贵的交互经验反复榨取利用；
3. **极致 GPU 原生仿真优化**：投入大量工程心力，让坩埚本身榨干 GPU 并行潜能。

<figure>
  <img src="assets/fig-3.svg" alt="全 GPU 强化学习算力栈、演进脉络与非平稳缩放闭环">
  <figcaption>图 6：Lasse Espeholt 十年规模化 RL 架构谱系与 Ineffable 算力引擎——从 DeepMind IMPALA、Google Brain SEED RL 演进至 GCP 首发 Rubin 全 GPU 整机架高速闭环，破解非平稳分布下的经验缩放律。</figcaption>
</figure>

当 Sonya 追问“你们是否已经观测到类似 LLM 的缩放律（Scaling Laws）？”时，Lasse 点出了强化学习最迷人也最棘手的数学本质（[57:04](https://www.youtube.com/watch?v=L4SWQebqhek&t=3424s) – [57:53](https://www.youtube.com/watch?v=L4SWQebqhek&t=3473s)）：

**Lasse Espeholt：** 传统缩放律刻画的是算力、静态数据与模型规模之间的函数关系；但强化学习是一个**非平稳（non-stationary）**问题——随着智能体能力步步精进，它所触发的环境状态与收集到的**数据分布本身也在持续演变**。这让 RL 缩放律与 LLM 截然不同，是一个极具魅力的前沿研究方向，也是我们眼下正全力攻坚、准备在从小集群切入 Rubin 大集群时全面检验的核心命题。

### 十年回响：从 IMPALA、SEED RL 到今天被 LLM 界“重新发现”的架构

Sonya 顺势请 Lasse 复盘两篇深刻塑造现代大规模 RL 的开山之作——**IMPALA** 与 **SEED RL**，以及它们如何在 Ineffable 焕发新生（[57:53](https://www.youtube.com/watch?v=L4SWQebqhek&t=3473s) – [1:01:03](https://www.youtube.com/watch?v=L4SWQebqhek&t=3663s)）。

- **IMPALA（DeepMind 时期）**：Lasse 初入 DeepMind 时，绝大多数人仍在跑单机、基于 CPU 的小规模 RL。他与同事联手打造出真正吃满 GPU、随算力**线性扩展**的新架构 IMPALA——凭着极高效率、出色扩展性与极易二次改造三大特质，迅速成为 DeepMind 全公司最受欢迎的 RL 智能体，鼎盛时期几乎所有强化学习团队都在使用它或其衍生变体（[58:15](https://www.youtube.com/watch?v=L4SWQebqhek&t=3495s) – [59:02](https://www.youtube.com/watch?v=L4SWQebqhek&t=3542s)）。
- **SEED RL（Google Brain 阿姆斯特丹分部）**：随着整机架 **TPU** 问世，Lasse 离开 DeepMind 创立 Google Brain 阿姆斯特丹分部，主导研发了 **SEED RL**——将跨机架 TPU 同时压榨于**推理与训练**两端，同时保留环境侧的高度灵活性，无论极简围棋还是重型物理仿真皆可无缝对接（[59:07](https://www.youtube.com/watch?v=L4SWQebqhek&t=3547s) – [59:43](https://www.youtube.com/watch?v=L4SWQebqhek&t=3583s)）。

如今在 Ineffable，团队针对高速轻量坩埚与重型昂贵坩埚的不同特性，直接部署并进化了这套谱系的多个现代衍生算法（[59:46](https://www.youtube.com/watch?v=L4SWQebqhek&t=3586s)）。David Silver 忍不住向全行业安利：“如果今天有人在做大规模 RL 架构却还没读过 Lasse 当年那几篇原始论文，强烈建议去补课——你会惊讶地发现如今流行的很多创意全都源出于此，极具先见之明。”（[1:00:11](https://www.youtube.com/watch?v=L4SWQebqhek&t=3611s)）Lasse 笑着回应：“看过去两年 LLM 社区全面涌入强化学习，一边叠加了精彩的新创意，一边不断**‘重新发现’我们八到十年前用过的老办法**，确实挺有意思的！”（[1:00:34](https://www.youtube.com/watch?v=L4SWQebqhek&t=3634s)）

---

## 第六章 · 20 人“研究避风港”与超级预测家的时间表：一年强证据，三年首次接触

*原视频时间轴：[1:01:03](https://www.youtube.com/watch?v=L4SWQebqhek&t=3663s) – [1:07:29](https://www.youtube.com/watch?v=L4SWQebqhek&t=4049s)*

### 克制的 20 人梦之队：超高人均算力与“忍痛拒绝老友”的四条选人铁律

手握全球顶级 Rubin 大集群，Ineffable 却刻意走了一条反膨胀路线。David Silver 透露，公司至今**总共只招了 20 个人**（[1:01:06](https://www.youtube.com/watch?v=L4SWQebqhek&t=3666s) – [1:01:26](https://www.youtube.com/watch?v=L4SWQebqhek&t=3686s)），丝毫不急于扩充成庞然大物，因为在这个时代，一小群极其卓越的头脑已经能撬动惊人成果。Lasse 立刻从资源经济学补刀：**“保持小团队，意味着我们的‘人均算力（compute per person）’高到惊人——单枪匹马就能跑起海量实验，大家从第一天起就不用为抢卡内耗。”**（[1:02:12](https://www.youtube.com/watch?v=L4SWQebqhek&t=3732s) – [1:02:32](https://www.youtube.com/watch?v=L4SWQebqhek&t=3752s)）

在创始团队构成上，Sonya 好奇地问：“你们是不是正在集结 DeepMind 老班底的‘复仇者联盟’？”Silver 笑道，是**老将与新鲜血液的精妙融合**（[1:02:58](https://www.youtube.com/watch?v=L4SWQebqhek&t=3778s) – [1:04:29](https://www.youtube.com/watch?v=L4SWQebqhek&t=3869s)）：当年 DeepMind 的 **AlphaStar** 本就是精挑细选的“强中选强”战队，因此 Ineffable 共有 **4 位联合创始人**出自 AlphaStar 班底并不意外；但其余 **3 位联合创始人**全部来自极成功的创业公司（共计 7 位联合创始人）。

为了守住最高密度的人才浓度，Ineffable 确立了缺一不可的**四条招募铁律**：① 卓越的顶尖天赋；② **善良、乐于协作的人品（kind, collaborative human beings）**；③ 对“经验时代超级学习者”使命的深度共识；④ 与团队当前短板精准契合的技能组合。标准高到何种地步？Silver 坦言自己甚至**忍痛对不少昔日并肩作战过的优秀同事说了“不”**——虽觉难堪，却也因此淬炼出这支令他无比骄傲的全明星小队（[1:03:54](https://www.youtube.com/watch?v=L4SWQebqhek&t=3834s)）。

### 跳出大厂“囚徒困境”：建一座抵御“V17.1 产品焦虑”的研究避风港

Sonya 感叹，当下几家手握最大集群的前沿巨头深陷激烈的商业**“囚徒困境（prisoner's dilemma）”**竞赛，天文数字的商业赌注迫使决策日益短期化；对真正信仰科学使命的研究者而言，Ineffable 必定如同一股清风（[1:04:29](https://www.youtube.com/watch?v=L4SWQebqhek&t=3869s)）。

David Silver 深情描摹了他心中的理想组织形态（[1:04:58](https://www.youtube.com/watch?v=L4SWQebqhek&t=3898s) – [1:05:56](https://www.youtube.com/watch?v=L4SWQebqhek&t=3956s)）：

> “我们刻意打造一种**研究主导（research-led）**的文化——这不是一家围着‘把上一代产品迭代到 V17.1 版本’转的公司，而是一座专为研究者搭建的**研究避风港（a haven for research）**。我们从第一天起就有意识地**顶住短期产品压力**，因为我们笃信：只要在底层真正做出范式级突破，下游衍生出的产品与成功将比第一天就埋头做产品宏大得多。大家在这里开心极了——我自己也乐在其中。”

### 终局立据：一年拿强证据，三年实现与超级智能的“首次接触”

临近尾声，Sonya 搬出了压轴提问（[1:05:58](https://www.youtube.com/watch?v=L4SWQebqhek&t=3958s)）：“既然你是百发百中的超级预测家，今天又有全程录像作证，给我们两个公开时间锚点吧——**第一，什么时候你们能拿出第一份证明路线奏效的强证据？第二，什么时候实现你们的终极使命——与真正超级智能的‘首次接触’？**”

David Silver 先谨慎加了一句“预测总归带有合理的误差区间”，随后爽快立下了震动全场的公开预测（[1:06:33](https://www.youtube.com/watch?v=L4SWQebqhek&t=3993s) – [1:07:14](https://www.youtube.com/watch?v=L4SWQebqhek&t=4034s)）：

- **1 年之内（Within a year）**：拿出极具说服力的强证据，证明 Ineffable 走在了通往超级学习者的正确轨道之上；
- **3 年之内（Within 3 years）**：实现真正意义上的超级智能——能够跨科学、数学、技术、语言等一切领域，自主发现远超人类极限的新知识。Silver 特别补充：他原先的估计是 **3 到 5 年**，但由于**编程智能体（coding agents）**对底层科研迭代带来了出人意料的强劲提速，他主动把时间表收紧到了 **3 年**。

随着 David Silver 那句干净利落的**“系好安全带吧（Buckle up），这将是一段波澜壮阔的旅程”**，这场跨越强化学习二十年脉络、直指下一个十年智能范式的大师对谈在掌声与致谢中圆满落幕（[1:07:13](https://www.youtube.com/watch?v=L4SWQebqhek&t=4033s) – [1:07:29](https://www.youtube.com/watch?v=L4SWQebqhek&t=4049s)）。
