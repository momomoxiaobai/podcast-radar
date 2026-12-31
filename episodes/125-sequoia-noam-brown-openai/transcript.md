# OpenAI 推理核心 Noam Brown 红杉现场全维度精编：为何博弈论未通向 AGI、测试时算力破局与锯齿状智能时代

> **原节目**：[Sequoia Training Data — OpenAI’s Noam Brown: Why Game Theory Didn’t Lead to General Intelligence](https://www.youtube.com/watch?v=tRaFbDFBl_A)（YouTube 原片，红杉 *No Limit* 扑克机器人大赛总决赛现场实录，全长 `30 分钟`）
>
> **嘉宾**：Noam Brown（OpenAI 推理研究核心负责人）｜**主持**：Alfred Lin（红杉资本合伙人）
>
> **原发布**：2026-11-24 ｜ **收录更新**：2026-12-31
>
> **阅读说明**：本文严格依据 30 分钟现场原声逐字稿按真实时间轴精编为五大章节，完整还原主论坛对谈、技术路线拆解、三轮现场观众深度 Q&A 及尾声快问快答，全程嵌入可点击 YouTube 精确时间戳与演播室实景照、原创信息图。核心结论速览见 [[tab:digest|精华摘要]]，100% 英文原声实录见 [[tab:verbatim|完整逐字稿]]，人物、概念与双语金句见 [[tab:glossary|人物与术语]]。

<figure>
  <img src="assets/cover.jpg" alt="Sequoia Training Data 现场舞台双人照：Noam Brown 与 Alfred Lin 对坐交谈">
  <figcaption>图 1：红杉资本 <em>No Limit</em> 扑克机器人大赛总决赛现场。身着深灰半拉链针织衫、佩戴黑框眼镜的 OpenAI 推理研究核心负责人 Noam Brown（左）与手持手卡的红杉合伙人 Alfred Lin（右）对坐舞台，在刚刚结束一小时编程冲刺的年轻参赛者面前，拆解从博弈论最优到通用推理模型的十四年演进史。</figcaption>
</figure>

---

## 第一章 · 从 MIT 扑克大赛两连冠到“60 分钟造 Bot”：博弈论最优与剥削策略的岔路

*原视频时间轴：[00:00](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=0s) – [04:37](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=277s)*

### 一切源于“扑克里藏着能无限赚钱的完美策略”

在全场掌声中，红杉资本合伙人 **Alfred Lin** 迎出本期嘉宾——OpenAI 核心推理研究员 **Noam Brown**（[00:00](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=0s)）。窗外下着雨，屋里则热火朝天：这是一场由红杉资本主办的 *No Limit* 德州扑克机器人编程大赛总决赛，台下聚集了大批顶尖年轻工程师与数学极客，刚刚完成在短短 **60 分钟** 内现场开发扑克机器人的极限挑战。Alfred 笑着把整场活动的缘起归功于 Noam：“其实今天这一切都因你而起——你当年先是研究德州扑克，后来转向博弈论与《外交》（*Diplomacy*），如今又深耕大模型推理。在那么多研究方向里，你当年为什么偏偏选了扑克？”（[00:11](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=11s)）

Noam 先是表达了对台下选手的惊叹——看着这么多人在短短一小时内就能做出如此惊人的成果，实在令人振奋（[00:36](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=36s)）。随即他把时间拨回到 **2012 年**，讲述了自己并非早有宏图大志的学术起点：

**Noam Brown（[00:44](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=44s)）：** 本科毕业时，我其实完全不确定自己想干什么，只知道自己想做研究，但还没想好具体研究什么领域。申请研究生院时，正好遇到一位教授在招人做“玩扑克的 AI”。我立刻觉得这太棒了——我本身就对博弈论、计算机科学和经济学抱有浓厚兴趣，高中和大学时代又特别爱打扑克。一直让我无比着迷的一点是：**德州扑克里客观存在着一套“完美策略”，可全世界没一个人知道它到底是什么；但只要你能把它找出来，就能靠它无限赚钱（make unlimited money）。**

于是从 2012 年踏入研究生院的第一天起，Noam 就把整个博士生涯连续不断地倾注在扑克 AI 上，在学术界里算是极少见的“从一而终”（[01:25](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=85s)）。

Alfred 顺口接茬打趣：你在读博那段时间也靠它赚了不少钱吧？（[01:37](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=97s)）Noam 笑着澄清自己**从未用写出来的程序去线上扑克平台赢钱**，但抖出了一段堪称当日活动前传的趣事（[01:42](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=102s)）：

当年麻省理工学院举办过连续数年的 **MIT Pokerbots 大赛**，堪称今天红杉 *No Limit* 大赛的前身。那会儿 Noam 还是个囊中羞涩的穷博士生，一眼盯上了大赛 **10,000 美元** 的奖金池。由于自己并非 MIT 学生，无法直接组队参赛，他便拉来一位在 MIT 念书的好友合作提交扑克机器人。结果两人一举在 **2014 年和 2015 年连续两年蝉联冠军**（[01:59](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=119s)）。可连拿两年头名后，Noam 却主动收手不再参加了——理由颇具绅士风度：“后来我觉得老是这样去碾压一群其实不太懂怎么写扑克机器人的人，心里有点过意不去（kind of felt bad），所以两年之后就停手了。”（[02:04](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=124s)）

### 如果只有 60 分钟：低精度 GTO 还是针对性剥削？

紧扣现场的极限赛制，Alfred 抛出了台下每位选手最想听的实战题：“凭你如今掌握的全部知识，如果今天也给你 **60 分钟** 去造一个扑克机器人，你会怎么下手？”（[02:11](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=131s)）

Noam 笑着表示自己也很想找台下的参赛选手聊聊他们各自走了什么流派，随即从算法原理与赛制博弈两个维度给出了极为干脆的工程拆解（[02:23](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=143s)）：

- **经典 GTO 自博弈路线的“时间瓶颈”**：Noam 当年打造超人类扑克 AI 的核心路线高度围绕 **GTO（Game Theory Optimal，博弈论最优策略）** 展开——早期借助 **CFR（反事实遗憾最小化）** 进行大规模自博弈（self-play），后来演进为基于神经网络的自博弈框架，但万变不离其宗，目标都是通过自博弈收敛到 GTO 纳什均衡。然而这套打法在 60 分钟赛制里有个致命软肋：**训练耗时太长**。哪怕不靠现代大语言模型辅助，单论把 CFR 自博弈代码敲出来，1 小时或许勉强来得及，但真正跑完训练过程往往需要耗费许多个小时（[02:45](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=165s)）。
- **一小时内强行跑 GTO 的极简折中方案**：如果非要在 60 分钟内造一个 GTO 风格的机器人，也能做出一个“低保真版（low fidelity GTO bot）”——核心做法是先利用 **k-means 聚类（k-means clustering）** 大幅压缩牌局的状态抽象规模（reduce the abstraction size），把博弈树压到足够小，再留出比如 **30 分钟** 跑自博弈，大概率也能凑合产出一个“还算像样（half decent）”的扑克机器人（[02:58](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=178s)）。
- **为什么多人循环赛制下“剥削策略”反而更优**：不过话锋一转，Noam 敏锐点出了红杉本次比赛赛制的决定性特征——首先它是**多人桌（multiplayer / multi-handed）**，其次它并非那种“每轮立刻淘汰最弱者的单败淘汰赛（instant runoff）”，而是要**持续与全场所有对手交锋**（[03:18](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=198s)）。在这种结构下，只顾着防守不输的纯 GTO 反而未必能抢到最高筹码；Noam 直言：“在这种赛制下，我反而更可能选择**基于剥削的路线（exploitation-based approach）**——主动观察不同对手暴露出的弱点，然后狠狠利用这些破绽，尤其是在多人同桌的对局里。”（[03:30](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=210s)）

### 10 万美元奖金调侃，与亲自上桌赢钱的通用大模型 GPT-6 Astra

Alfred 听完立刻笑称：“那你明年必须亲自提交代码来参赛！当然，你不能拿奖金——毕竟这比赛奖金才 **10 万美元**，希望 OpenAI 给你的薪水比这高那么一点点。”（[03:51](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=231s)）

玩笑之余，Noam 顺势甩出了一个令全场耳目一新的观察维度（[04:06](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=246s)）：比起只看选手如何借助 LLM 编写扑克机器人，他本人更好奇另一场实验——**如果直接把通用大语言模型拉上牌桌，让它和这群专用扑克机器人真刀真枪地对打，表现会怎么样？**

> “我一直在持续追踪不同通用大语言模型在扑克上的表现。随着推理模型不断演进，它们已经变得相当厉害了——比如如果拿这里的扑克机器人去对抗 **GPT-6 Astra**，我觉得会非常有意思。就目前而言，**我认为 Astra 已经具备直接在线上扑克中稳定盈利的能力了。**”
> —— Noam Brown（[04:12](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=252s) / [04:33](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=273s)）

从耗费整个博士生涯、靠专用博弈树抽象和漫长自博弈才能勉强战胜人类的专用算法，到未经扑克专项硬编码的通用大语言模型直接在线上扑克桌赚钱——这一记轻描淡写的披露，顺理成章地拉开了整场对谈真正的核心大幕。

---

## 第二章 · 从扑克到《外交》的“信仰危机”：为什么博弈论没能通向通用智能

*原视频时间轴：[04:37](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=277s) – [11:36](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=696s)*

### 走出窄域算法：2019 年锁定“史上最难 AI 游戏”《外交》

Alfred 顺着这条线索往回拉了一步：你从扑克一路走到《外交》，再走到今天的通用推理模型，如今大语言模型能做的远远不止打扑克，而且做得极其出色——请带大家复盘一下，你是如何把从扑克里学到的经验带到《外交》，再一步步演化为大模型推理的？（[04:37](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=277s)）

Noam 透露，当年选择扑克的**初心其实从来不是为了扑克本身，而是为了通用性**（[05:04](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=304s)）。当时围棋（Go）和国际象棋（Chess）这类**完全信息博弈（perfect information games）**已经取得了海量突破，可核心问题在于：“如果你的技术只在某一个极其狭窄的领域奏效，那它其实并没有多大用处——你真正想要的是通用目的（general purpose）的智能。”他原本的构想是：先借由扑克探索出一套适用于不完全信息博弈的新算法，再逐步融会贯通，最终造出一个“既能下围棋又能打扑克”的通用 AI（[05:19](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=319s)）。

然而，真等超人类扑克机器人落地之后，Noam 不得不面对一个冰冷的事实：**他们在扑克上打磨出的那些技术虽然收获颇丰，但拿去下国际象棋或围棋表现其实并不好**（[05:34](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=334s)）。于是他决定瞄准一个更具野心、能大幅拓展技术边界的新目标。

时间来到 **2019 年**。那一年 **GPT-2** 刚刚发布，外界开始隐约看到语言模型突飞猛进的势头（[05:49](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=349s)）。Noam 回忆，最初他和队友还在讨论“不如造一个同时能下围棋和打扑克的 AI吧”，可转念一想 2019 年 AI 进步得这么快，这个目标显得太保守、野心根本不够。他们转而把目光投向当时公认**最难为之打造 AI 的游戏——《外交》（Diplomacy）**（[06:13](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=373s)）：

- **自然语言谈判**：它不再是纯数值押注或落子，而是需要用自然语言与其他玩家进行复杂沟通、试探、说服与博弈；
- **非纯对抗，必须合作结盟**：它不像象棋或双人扑克那样你死我活，玩家必须识别盟友、建立信任、结成同盟，同时又防备背叛。

在 2019 年，让 AI 玩好《外交》几乎是天方夜谭（unthinkable）。Noam 甚至觉得这正好符合科研节奏：“扑克花了学界几十年时间才攻克，如果我们得花上 **5 年** 才能造出一个真正会玩《外交》的 AI，那也太值了！”（[06:36](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=396s)）

### “最后通牒博弈”击穿经典博弈论的底层公理

团队一头扎进《外交》项目，却在半路上撞见了一个彻底颠覆 Noam 学术世界观的真相（[06:51](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=411s)）：

**Noam Brown（[06:51](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=411s)）：** 沿途我们学到了太多东西，其中我最核心的一条领悟就是——**博弈论那套方法，在《外交》里其实根本不好使。**

**Alfred Lin（[07:01](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=421s)）：** 这点你得展开讲讲！我一直以为博弈论生来就是为了帮人在重复博弈里成为更厉害的谈判专家，尤其适合《外交》这种游戏啊？

**Noam Brown（[07:12](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=432s)）：** 你可以从博弈论里汲取一些直觉，但博弈论有一个致命的问题——它的核心前提（central premise）是**假定所有其他玩家都是完全理性的，并且“所有玩家都完全理性”本身是大家的共同知识（common knowledge）**。可现实中的人根本不是理性的！如果你带着这个假设进场，把它当成策略的核心支柱，那你必然会频频犯错。

为了把抽象公理讲透，Noam 顺手拿出了经济学里最著名的思想实验——**最后通牒博弈（Ultimatum Game）**（[07:35](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=455s)）：

假设场上有两位玩家 **Alice** 和 **Bob**。Alice 手里有 **100 美元**，她可以提议把其中任意数额（0 到 100 美元之间）分给 Bob；Bob 只有两个选择——**接受**或**拒绝**。如果 Bob 接受，两人按方案分钱（例如 Alice 给 Bob 10 美元，最终 Alice 拿 90、Bob 拿 10）；如果 Bob 拒绝，**两人都拿 0 美元**（[07:43](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=463s)）。

按照严格的计算博弈论（GTO）推导，Alice 的唯一最优解是什么？**只给 Bob 1 美分（a penny），自己独吞 99.99 美元**（[08:01](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=481s)）。逻辑上无懈可击：摆在完全理性的 Bob 面前的选择是“白捡 1 美分”还是“颗粒无收”，1 美分显然比 0 更值钱，所以 Bob 必定会接受。可只要把实验放到真实人群中，任何人都能立刻想到结局——**要是你真敢只给对方 1 美分，对方百分之百会出于愤怒与屈辱感直接喊“不”，宁可一分不要也要拉你同归于尽！**（[08:19](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=499s)）

<figure>
  <img src="assets/fig-2.svg" alt="理性假设为何在《外交》中失效：最后通牒博弈与两套路线对照">
  <figcaption>图 2：经典计算博弈论（路径 A）与人类行为建模（路径 B）的根本分叉。在“最后通牒博弈”中，完全理性假设下的 $0.01 最优报价在真实人类面前直接归零；《外交》项目的破局之道是先用人类数据训练模仿模型，再在真实人类行为分布下求解最优策略。</figcaption>
</figure>

Noam 苦笑道，他们早期按纯博弈论打造的《外交》机器人，在牌桌上就天天干出“给人类 1 美分”的荒唐事（[08:25](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=505s)）。工程师的本能反应往往是去打补丁：“那我们能不能往机器人代码里手工写进一点‘复仇心（vengeance）’或‘公平感（fairness）’的概念？”可真顺着这条兔子洞钻下去，团队很快就撞了南墙——**人类的情绪、默契、信用与心理博弈太过微妙复杂（too nuanced），根本不可能靠人为设计几条数学规则去穷举模拟**（[08:33](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=513s)）。

### 放弃完全理性，在人类数据上建模“不完美的真人”

最终揭晓的答案既反直觉又无比深刻：

> “真正造出超人类《外交》AI 的办法，是**在海量人类数据上训练，去真正理解人**——不要走纯博弈论路线，不要假定对手理性，而是**直接假定人就会像真实的人一样行动**。先通过大量人类数据摸透这究竟意味着什么，再去算出在其他人真实行为模式之下，我的最优行动方案是什么。”
> —— Noam Brown（[08:53](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=533s)）

Alfred 迅速抓住了本质：“所以你们最后训练出来的，其实是一个**关于人类非理性的模型（a model of human irrationality）**？”（[09:18](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=558s)）

Noam 点头确认，并还原了背后的两阶段训练机制（[09:25](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=565s)）：首先训练出一批专门的**人类模仿模型（imitation humans）**，唯一目标就是尽可能逼真地模仿真实人类玩家的反应与决策；接着把待训练的 AI 放进由这些“模仿人类”构成的环境中进行大规模交互训练；最后再将其部署到真实世界与活生生的人类对战——事实证明，这套打法的效果远远碾压纯博弈论。

Alfred 随即联想到诺贝尔经济学奖得主、行为经济学家 **Daniel Kahneman（丹尼尔·卡尼曼）** 与其搭档的经典著作《思考，快与慢》（*Thinking, Fast and Slow*）（[09:39](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=579s)）：书中揭示人类大脑里存在着一整套“稳定可复现的认知 Bug（consistent bugs in our brains）”，虽然不符合教科书式的理性推演，却能从行为经济学角度得到清晰解释。他好奇地追问：“你是怎么把这一课带进 OpenAI 的推理研究里的？”

### 2022 年的“信仰危机”：告别十年老本行，转向通用推理

这个问题触及了 Noam 职业生涯最艰难也最关键的转折点（[10:15](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=615s)）。大概在 **2022 年初**，随着《外交》的实验证据越来越清晰——纯博弈论走不通，真正奏效的是基于海量人类数据做好人类行为建模、再教模型与该环境深度交互并不断扩展推理能力——Noam 迎来了前所未有的**“信仰危机（crisis of faith）”**（[10:38](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=638s)）：

> “在那之前，我的整个职业生涯都押在博弈论上——我的研究领域是计算博弈论，我的全部拿手绝活都是计算博弈论。可我必须直面一个残酷的事实：**如果你诚实地看待证据，计算博弈论根本不是通向通用智能的道路。**”
> —— Noam Brown（[10:38](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=638s)）

摆在他面前的是一道极难的抉择题（[11:06](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=666s)）：是继续留在计算博弈论这个自己驾轻就熟的领域里深耕——明知它已经不是通向通用智能最有希望、最重要的方向；还是干脆放弃十年老本行，转向那个自己当下还算不上专家、但直觉判断真正最具价值的赛道——**大语言模型上的通用推理与强化学习（general purpose reasoning in RL）**？

他最终选择了后者：“我决定追随自己认为最具影响力的道路，果断转型，一头扎进通用推理方向。”（[11:29](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=689s)）而这个决定，直接把他带进了 OpenAI。

---

## 第三章 · 加入 OpenAI 与 o1 破局：为什么“先思考再行动”胜过暴涨 100 万倍预训练

*原视频时间轴：[11:36](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=696s) – [15:00](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=900s)*

### 2022 年的“唯预训练论”狂潮，与下围棋所需的 6 个数量级算力墙

今天回望推理模型似乎顺理成章，但 Noam 提醒台下观众：**必须把自己放回 2022 年的语境，才能体会当时这一选择有多逆流**（[11:51](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=711s)）。

转型前，Noam 曾带着同一个尖锐问题拜访过硅谷多家顶尖 AI 实验室：“这些大语言模型确实太酷了，通用性极强——**可它们不会下围棋，也不会打扑克。为什么？**”（[11:41](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=701s)）

彼时整个业界正处于对**“单纯扩大预训练规模（scaling up pre-training）”**极度狂热的黄金信条期。Noam 跑去跟各家实验室讲“推理（reasoning）将是不可或缺的核心要素”，换来的却往往是清一色的反驳：“其实没必要那么复杂，我们只要把预训练模型做得更大，一切问题自然都会解决。没错，**GPT-4** 现在确实不会下围棋，下国际象棋很烂，打扑克也很烂——但只要我们再往上多堆几个数量级的预训练算力，没准它自己就会了呢？”（[12:03](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=723s)）

Noam 当场拿出量化证据反驳了这种盲目乐观：**“如果按照现有趋势测算，想单靠扩大预训练规模让大模型把围棋下到合格水平，大概需要再放大 6 个数量级（约 100 万倍）——这在现实中根本不切实际。”**（[12:25](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=745s)）

<figure>
  <img src="assets/studio-1.jpg" alt="Noam Brown 演播室单人近景照：面带轻松笑容、双手比划讲解推理范式跃迁">
  <figcaption>图 3：现场实景——Noam Brown 微笑回顾 2022 年“唯预训练论”盛行时的逆向判断。当多数人认为继续堆预训练规模就能让 GPT-4 学会下棋打牌时，他指出仅靠预训练下好围棋需要 6 个数量级算力增量，最终选择与志同道合的 OpenAI 共同押注通用推理。</figcaption>
</figure>

幸运的是，在接触 **OpenAI** 时，Noam 发现这里对推理方向同样抱有极强信念——甚至他入职前并不知晓，OpenAI 内部早已有一支团队在秘密攻坚“如何从语言模型中激发出通用推理能力”（[12:40](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=760s)）。双向奔赴之下，Noam 正式加入 OpenAI，深度参与打造了后来改写整个行业轨迹的 **o1** 推理模型——短短几年后，曾经一碰棋牌就一败涂地的通用大语言模型，如今无需专门定制便能把这些高难度博弈玩得炉火纯青（[12:52](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=772s)）。

### 从“瞬间出牌”到“深思熟虑”：RL × 思维链如何打通通用测试时算力

Alfred 立刻追问技术核心：“过去这几年到底发生了什么变化？既然如你所说不只是靠把模型越训越大，那沿途真正的关键突破究竟是什么？”（[13:00](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=780s)）

Noam 给出了全篇最凝练的一句技术总结：纵观自己做过的扑克与《外交》，再回溯历史上的西洋双陆棋（backgammon）、国际象棋（chess）和围棋（Go），**贯穿所有超人类 AI 的共同秘密只有五个字——先思考再行动（think before acting）**（[13:09](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=789s)）。

他拿 2012–2013 年的早期扑克机器人做了一个极其直观的对照（[13:21](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=801s)）：那时的扑克程序在实战中压根没有推理过程，轮到自己便毫秒级瞬间出牌。背后有很强的赛制客观原因——包括今天红杉的 *No Limit* 大赛在内，扑克机器人比赛给每手牌的思考时钟都极短，因为扑克是**高方差（high variance）**游戏，必须打完海量手牌才能过滤运气波动，不可能让程序每手牌都坐那儿闷头想上 10 秒钟。**可真实人类并不是这样打牌的！** 人类遇到棘手局面时，会停下来权衡局势、一步步推演决策，这种“花时间思考”的能力显然带来了压倒性优势（[13:48](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=828s)）。

<figure>
  <img src="assets/fig-1.svg" alt="从博弈论最优到通用推理：Noam Brown 的三次范式转向">
  <figcaption>图 4：Noam Brown 十四年科研主线的三次跃迁——从窄域 CFR 自博弈、人类数据模仿建模，最终收敛于用强化学习训练思维链，从而把原本局限于棋牌搜索的“测试时算力”红利拓展至任意通用领域。</figcaption>
</figure>

问题随之变成了：**在棋牌里我们靠搜索树让 AI 深思熟虑，怎么把同样的“先思考再行动”从大语言模型里释放出来？**（[14:12](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=852s)）

Noam 拆解了破局的最后两块关键拼图（[14:15](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=855s)）：

1. **突破提示词版“思维链”的粗糙上限**：当年学界已经发明了**思维链（Chain of Thought）**提示法——也就是在提示词里直接叮嘱模型“回答之前请一步步思考（think step by step）”。虽然已有零星证据表明这么做确实能让答案变好一点，但本质上仍然非常粗糙（very coarse）、远谈不上精密老练。
2. **用强化学习（RL）训练思考行为，解锁测试时算力缩放**：真正的关键配方在于——**不再只靠提示词哄着模型思考，而是用强化学习专门训练模型去学会怎么思考**。一旦接入 RL 训练，模型的思维链质量与最终输出便迎来质的飞跃；更激动人心的是，团队清晰观测到一条全新的规律——**模型在给出答复前思考的时间越长，它的表现就越好**（[14:42](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=882s)）。

> “我认为那才是真正的关键解锁时刻（the key unlock）：我们终于找到了一种方法，不再局限于扑克或围棋等特定游戏，而是能够**在通用大语言模型上大规模扩展测试时算力（scale up test-time compute）**，并且几乎可以应用到任何领域。”
> —— Noam Brown（[14:48](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=888s)）

---

## 第四章 · 人马时代、锯齿状智能与架构之辩：AI 为何还写不出完整的顶级扑克 Bot

*原视频时间轴：[15:00](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=900s) – [23:41](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1421s)*

### 步入“人马时代”：数学极客们该如何避免被时代甩下？

在开放全场观众提问前，Alfred 抛出了两个紧扣在座年轻人命运的现实问题。他环顾台下笑道：“在座各位简直了不起——你们比我读大学那会儿聪明多了，全是硬核数学控，深度信奉 AI 甚至深度信奉 AGI（AI-pilled / AGI-pilled）。可眼看着 OpenAI 接连攻克一道又一道极度复杂的数学难题，**你建议现场的年轻人该怎么做才不会被甩在后面？** 还要继续学数学、学计算机和 AI 吗？如果立志在 AI 行业长期发展，该为什么做好准备？”（[15:11](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=911s)）

Noam 给出的答案用一个经典的博弈隐喻定调——**我们正在进入“人马时代（The Centaur Period）”**（[15:47](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=947s)）：

在这个阶段，最具战斗力的既不是孤军奋战的人类，也不是单打独斗的 AI，而是**人类与 AI 紧密结合的“半人马”组合**。他直接把眼前的红杉 *No Limit* 大赛拎出来作证（[15:50](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=950s)）：

- **纯 AI 行不通**：如果你只是打开对话框，甩给大模型一句“这是扑克赛制规则，给我做一个能拿冠军的扑克 Bot”，我敢肯定你绝对走不了多远；
- **纯人类同样行不通**：反过来，如果让一个聪明绝顶的选手彻底断网不用任何 LLM，仅凭双手在一小时内从零敲出一个冠军级扑克机器人，他同样寸步难行；
- **终极赢家是人机协同**：唯有学会与 AI 并肩协作（work with it hand in hand）、不断磨合如何共同打磨出最强机器人的人，才能最终夺冠。

Noam 断言，这套法则不仅适用于扑克大赛，更将是未来绝大多数行业——**包括 AI 研究本身**——的核心运行方式：“把与 AI 协同的这项技能练到极致，并且在这种真刀真枪的比赛里证明自己擅长此道，就是当下最正确的事。”（[16:30](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=990s)）

### 从《反恐精英》顶级选手到扑克大师：跨界登顶的通用元技能

Alfred 顺势抛出了第二个耐人寻味的行业观察（[16:47](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1007s)）：硅谷和前沿实验室里，有惊人比例的顶级 AI 研究员都出身于量化交易、职业扑克或者硬核桌游与策略游戏圈。难道玩转博弈论和追求最优解的思维习惯，天然对 AI 研究有加成？

Noam 笑着承认自己也常琢磨这事，并分享了一段当年在 **Libratus**（冷扑大师）人机大战后台听到的震撼细节（[17:14](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1034s)）：比赛间隙，几位世界顶尖的职业扑克牌手告诉他，他们年少时其实并不是一开始就打扑克——**其中好几个人小时候曾是《反恐精英》（Counter-Strike）顶级联赛的职业电竞选手！**

“我当时觉得这太奇妙了：一个人怎么能既把《反恐精英》打到世界顶尖，又把德州扑克打到世界顶尖？这两者看起来完全是风马牛不相及的游戏，背后的共同主线到底是什么？”（[17:30](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1050s)）

Noam 沉思后提炼出的“跨界元技能”既朴素又有力（[17:38](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1058s)）：**无论想在哪个竞争激烈的领域爬到金字塔尖，你都必须极其勤奋、极度擅长学习研究、刻意练习并琢磨如何系统性优化自己，直到成为最强。** “从对一个领域一无所知，一路摸索成长为绝对专家——这套方法论本身就是一种高度通用的底层能力，它既适用于扑克、量化交易，同样适用于前沿 AI 研究。”

### 现场 Q&A ①：为什么 Astra 能写河牌求解器，却卡死在 CFR 数值精度上？

随后麦克风交给台下观众。第一位提问者直戳“人马模式”的核心悬念（[18:15](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1095s)）：**从模型本身来看，当下究竟缺了什么？** 为什么我们不能直接输入一句“做一个赢比赛的扑克 Bot”就让它独立搞定？人类此刻往人马协作里注入的“秘密配方”究竟是什么——是某种创造力，还是搜索空间太大导致模型不知该往哪儿走？

Noam 笑着表示自己对这个问题思考过无数次，随即公开了他的**私家前沿模型评测基准**（[19:03](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1143s)）：

> “对我个人而言，**每当有一个新模型研发出来，我的保留测试题就是让它去写一个扑克机器人**。最开始它们写得糟透了，但进步非常快。到了 **5.5、5.6**，我第一次强烈感觉到：天哪，这些模型真的把我造扑克机器人的能力放大了 **10 倍甚至 20 倍**——虽然它们还无法完全靠自己独立造出来。甚至就连 **Astra**，我也觉得它还做不到独立造出一个真正顶尖的扑克机器人。**它靠单条提示词就能零样本写出一个极佳的河牌求解器（river solver），但还做不出全规模的高水准扑克机器人。**”
> —— Noam Brown（[19:03](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1143s) – [19:47](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1187s)）

那么，卡住 Astra 迈向全自动顶级工程师的“最后几厘米”到底是什么？Noam 精准解剖了两个看似微妙、实则致命的短板（[19:52](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1192s)）：

1. **缺乏长期规划与宏观组织能力（long-term planning and organization）**；
2. **缺乏“察觉走偏、退后一步、果断止损”的元认知**：模型极不擅长在埋头干活时突然意识到“哎呀，我好像走错方向了，这事根本不值得做”。

他随手甩出一个极具说服力的实战翻车案例（[20:10](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1210s)）：当你让模型去实现 **CFR** 算法时，模型经常会陷入一种莫名其妙的强迫症——**花上好几个小时死磕优化 CFR 的数值计算精度，非要把它调到数学上天衣无缝**。可任何真正懂 CFR 的研究者都清楚一个基础常识：CFR 算法本身对微小数值误差具有极高的鲁棒性（very robust），那点误差压根无足轻重，模型耗费数小时修数值完全是做无用功！

<figure>
  <img src="assets/studio-2.jpg" alt="Noam Brown 演播室近景特写：侧首微笑倾听并回应现场观众关于模型短板的提问">
  <figcaption>图 5：现场 Q&A 实景——Noam Brown 侧首回应观众关于“模型为何还离不开人类”的追问。他用模型花数小时盲目死磕 CFR 数值精度的亲身踩坑经历，生动诠释了当下前沿模型“长短板极端悬殊”的锯齿状能力画像。</figcaption>
</figure>

Noam 总结道，这些翻车细节本质上都指向同一个大局（[20:38](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1238s)）：**当下模型在某些事上强得令人发指（superhuman），在另一些事上又笨得不可思议。** 因此模型目前天然是人类能力的互补品——你可以尽情调用它超人的一面，再由人类亲自填补它笨拙的缺口；随着时间推移，模型必然会全面提升，但不同能力追上乃至超越人类的节奏极不均匀。

主持人 Alfred Lin 立刻给出了圈内最贴切的术语收束（[21:07](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1267s)）：**“换句话说，智能呈现出极强的‘锯齿状’（very jagged）。”** 由此也解释了为什么“擅长写提示词的人”能用同一款模型碾压他人——真正的高手并不是会背什么咒语，而是清楚模型的锯齿边界在哪里，把模型拿手的直接交办，把模型不擅长的复杂大题层层拆解成一块块“模型能一口咬下并完美解决的小任务（bite-sized things）”。Alfred 笑着补了一刀：“我们正好处在这样的阶段，真不错——**人类总算还有点附加值可以贡献！**”（[21:49](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1309s)）

### 现场 Q&A ②：Transformer 是天花板吗？如何看待 JEPA 与世界模型？

第二位提问的听众直接把问题拉向底层架构（[22:04](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1324s)）：你前面提到传统大语言模型下不好围棋、造不出完美扑克机器人，这些局限是否源于 **Transformer** 架构本身的固有缺陷？对于当下备受关注的非生成式架构——比如 **JEPA**（联合嵌入预测架构）或**世界模型（World Models）**——你怎么看？它们会是破除局限的终极答案吗？

Noam 的回应展现出顶尖研究者的清醒与克制——既不盲目鼓吹单一范式，也绝不轻率否定现行路线的威力（[22:23](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1343s)）：

**Noam Brown（[22:31](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1351s)）：** 我认为**基于思维链的强化学习（RL on chain of thought）就是这个问题的一个有效解决方案**。如果拿现有模型专门结合思维链去训练下国际象棋，它就能把国际象棋下得非常好。所以它绝对是一个可行解——**但它不是唯一解，而且很可能不是最佳解（probably not the best solution）。** 因此我完全认同存在其他解法，而且这个探索空间绝对值得深挖。

他随即罕见地对自己的招牌路线——纯文本思维链——做了一番透彻的“自省式拆解”（[23:03](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1383s)）：

> “从很多角度来看，**思维链其实是一种相当‘怪异（weird）’的扩展测试时算力的方式**——要求模型用高度可读、字正腔圆的英文，把下一步要干什么清清楚楚地逐字描述出来。诚然，你可以辩称人类也有内心独白、能把想法口述或写下来；但很多时候人类的思考要微妙得多——**比如人们常常是用图像来思考（think in images）的**，而这一点在纯文本思维链里绝不那么容易做到。所以未来一定会有其他可行方法，但就目前而言，**思维链已经足以（sufficient）支撑测试时算力的规模扩展。**”
> —— Noam Brown（[23:03](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1383s) – [23:41](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1421s)）

---

## 第五章 · 递归自我改进（RSI）、“劝人辍学”的争议宣言与快问快答

*原视频时间轴：[23:41](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1421s) – [30:36](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1836s)*

### 现场 Q&A ③（Hyperbolic 的 Jasper）：RSI 并非新物种，但“通用性与速度”史无前例

第三位站起来发问的是来自 AI 算力基础设施公司 **Hyperbolic** 的 **Jasper**（[23:41](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1421s)）。他抛出当下 AI 界最炙手可热的话题：**大家都在热议递归自我改进（RSI，Recursive Self-Improvement）——你觉得 RSI 还有多久会真正发生？以及，我们能把 RSI 用到扑克机器人上，让它自我迭代成为全世界最强的扑克玩家吗？**

Noam 先是笑着确认后半句：“现在这些最新模型在写扑克 Bot 时，确实已经相当擅长自己迭代代码、跑实验，并发现哪里还能改进。”随后话锋转向宏大历史坐标，对 **RSI** 给出了极其透彻的去神秘化解读（[24:25](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1465s)）：

- **RSI 是真实存在的，却绝非某种凭空降临的科幻新概念**：如果把视野放大到整部人类科技史，你会发现人类进步本来就是一场**巨型的递归自我改进闭环（one giant RSI loop）**——我们一直都在用上一代技术来提升创造下一代技术和科学发现的能力。人类造出**望远镜**，才得以窥探更深邃的宇宙；造出计算机，先用**穿孔卡（punch cards）**编程，随后迭代出**编译器（compilers）**，由此不断加速自身的科研与技术制造效率（[24:32](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1472s)）。
- **人类工作的永恒迁移律**：把这条历史线索和前文的“锯齿状智能”一扣合，未来图景立刻清晰无比——从穿孔卡跃迁到编译器时，人类并没有无事可做，而是**工作重心自动转移到了计算机依然做不好的事情上**；如今从编译器跃迁到大语言模型，同样的角色迁移正在重演（[24:58](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1498s)）。
- **大语言模型其实早已身处 RSI 之中**：Noam 举例指出，AI 实验室早就不是纯手工炼丹了——回溯到 **2022、2023 年**，研究者就已经开始动用当时的 LLM 来审核**预训练数据质量**（排查哪些数据真正高质量、哪些存在隐患），从而喂养出更强的下一代模型，“这本质上就已经是一种形态的 RSI”（[25:40](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1540s)）。

<figure>
  <img src="assets/fig-3.svg" alt="锯齿状智能、人马时代与递归自我改进（RSI）飞轮与瓶颈">
  <figcaption>图 6：锯齿状智能与历史级 RSI 飞轮的动态结构。左图勾勒出 GPT-5.5/5.6 至 Astra 的长短板极端分化与人马互补空间；右图呈现从望远镜、穿孔卡、编译器到 LLM 的历史自举闭环，以及制约无限起飞的“算力”与“人类长尾兜底”两大现实瓶颈。</figcaption>
</figure>

既然底层逻辑与人类史一脉相承，那**今天究竟有什么本质不同？** Noam 干脆地指向两大变量（[25:28](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1528s)）：**第一，这项技术的高度通用性（generality）；第二，它演进的惊人速度（speed）。**

他进一步推演了 RSI 的加速潜力与现实天花板（[26:05](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1565s)）：一方面，我们其实颇为幸运——因为当下模型的智能仍是锯齿状的，依然留有许多它极不擅长的短板；可另一方面，正如这些锯齿状模型如今依然能够胜任**超人类级别的数学研究（superhuman math research）**，即便存在短板，它们也完全可以被定向引导去变得极其擅长推进 RSI，一旦如此，技术演进很可能迎来陡峭飙升。但 Noam 同样强调，这绝不意味着毫无约束的奇点爆发——现实进程依然会被两大硬约束卡住脖子（[26:34](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1594s)）：

1. **物理算力瓶颈（bottlenecked by compute）**；
2. **长尾短板瓶颈（the long tail of things that the models are bad at and humans are necessary for）**——那些模型依然搞不定、必须依赖人类介入兜底的长尾环节。

### 全场最具火药味的忠告：“有潜力的学生，现在就该辍学加入实验室”

尽管存在上述瓶颈，Noam 对未来节奏的判断依旧高度激进。他停顿片刻，抛出了整场对谈最富争议、也最令在场大学生血脉偾张的一番话（[26:45](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1605s)）：

> “过去几年我们在 AI 领域见证了飞速进步；依我看，**哪怕单论过去这 6 个月，进步速度非但没有放缓，反而在进一步加速**。我认为未来一两年里，我们依然会看到极其陡峭的上升斜率。因此，这可能是我今天**最具争议的一个观点（my most controversial take）**：如果某个人是极具潜力的优秀学生，**现在最好的选择其实是直接辍学（drop out），立刻加入前沿 AI 实验室。**”
> —— Noam Brown（[26:51](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1611s) – [27:17](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1637s)）

台下立刻响起一阵惊呼与笑声（有人忍不住反问或调侃他自己当年还念完了博士）。Noam 毫不退让地给出理由与亲身用人战绩（[27:21](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1641s)）：“因为一切变化得太快了，这是个无比激动人心的黄金时代，**现在绝不是坐在场边当看客的好时机（not a great time to sit on the sidelines）**！而且我可以坦白告诉你，我亲手招过好几位直接辍学、干脆跳过大四（skip their senior year of college）的年轻人，他们表现得极其出色，我们在这些年轻人身上取得了巨大成功。”

至于当年他自己为何一路读完博士，Noam 笑着一句顶了回去：“可我当年读研那会儿，又没赶上 AI 大爆发啊！（I wasn't in the middle of an AI boom.）”（[27:40](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1660s)）Alfred 顺势打趣道：“懂了，你今天来这儿就是打算顺手挖几个现场的聪明人回去对吧？”Noam 欣然接招：“当然，这群人看起来厉害极了，非常欢迎来聊！”（[27:47](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1667s)）

### 尾声快问快答：游戏评测新纪元、Doug Polk 与 WSOP 20% 夺冠概率

访谈最后两分钟，Alfred 开启三道轻松而锋利的快问快答（lightning round）（[27:53](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1673s)）：

**Q1：目前世界上还有哪一款 AI 尚未攻克、但你特别想看到被攻克的游戏吗？（[28:02](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1682s)）**

Noam 的回答干脆得近乎宣告一个时代的落幕：**“没有了，我觉得一款都不剩了。”** 他断言，今天只要有一支团队——甚至**只要有一个人**——专心花上几个月为某款特定游戏开发专用 AI，几乎就能把任何游戏打到超人类水准（[28:12](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1692s)）。当年他们挑中《外交》，正是因为认定它是史上最难打造 AI 的游戏，如今绞尽脑汁也想不出还有什么更难的；做完《外交》后曾有人向他提议挑战**《文明》（Civilization）**或**《塞尔达传说：风之杖》（Zelda: The Wind Waker）**，可放在今天，他认为这些统统都能直接造出超人类 AI 来通关。

不过，游戏在 AI 研究中的使命并未终结，而是完成了华丽转身（[28:51](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1731s)）：

> “我认为**下一个真正的大挑战，是把游戏用作通用评测基准**——理想情况下你不再为某款游戏量身定制专用 AI，而是打造一个**通用大语言模型**，直接拿它去这些游戏里实测。诚然，眼下通用大模型还玩不好**实时战略游戏（real-time strategy games）**，也无法以超人类水平通关《塞尔达》——**但再给它一年，谁知道呢？**”
> —— Noam Brown（[28:51](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1731s) – [29:12](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1752s)）

**Q2：你亲眼观察过的最顶尖人类扑克牌手是谁？（[29:13](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1753s)）**

Noam 略作停顿便报出名字：**“大概是 Doug Polk（道格·波尔克）吧。”**（[29:17](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1757s)）但他随即坦承自己这些年精力全部投入在通用推理模型上，已经没再持续追踪职业扑克圈的最新动态，如今最强牌手的宝座大概率已经易主。

**Q3：未来 5 年内，如果允许 1 个 AI Agent 参加世界扑克大赛（World Series of Poker，WSOP），你认为它能击败所有人类夺冠吗？（[29:27](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1767s)）**

Noam 先是严谨确认了题目约束：“只派 1 个 AI Agent 参赛，对吧？”随后给出了极具博弈论与概率美感的终极评估（[29:44](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1784s)）：

- **如果只打 GTO 策略：绝无可能（No）**——因为 WSOP 锦标赛的短期方差（variance）实在太高，单靠数学均衡根本扛不住偶然运气波动；
- **如果叠加上超人类“微表情读牌”能力：约 20% 夺冠概率**——如果这台 AI 不仅牌技过硬，还能达到超人类水准的“察言观色”（reading people's faces），精准捕捉对手是否在诈唬（bluffing），近乎于直接看穿对手底牌，那么胜算将大幅跃升。即便如此，扑克里依然存在无法消除的纯粹运气因子——对手大可以手手牌都在翻牌前直接全押（go all-in pre-flop），把胜负完全交给发牌概率。综合权衡之下，Noam 给出了一个冷静而迷人的数字：**“我愿意给它一个很不错的 20% 夺冠概率。”**（[30:24](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1824s)）

Alfred 笑着收尾：“5 年后只有 20% 胜算——好极了，看来人类总算还有能继续玩下去的游戏！非常感谢你，Noam。”全场掌声响起，这场贯穿扑克、人性、思维链与未来十年技术拐点的 30 分钟精粹对谈圆满落幕（[30:27](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1827s)）。
