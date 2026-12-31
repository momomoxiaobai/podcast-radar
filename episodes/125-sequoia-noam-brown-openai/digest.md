# 为什么博弈论没能通向通用智能：OpenAI 推理核心 Noam Brown 复盘信仰危机、测试时算力与人马时代

> **原节目**：[Sequoia Training Data — OpenAI’s Noam Brown: Why Game Theory Didn’t Lead to General Intelligence](https://www.youtube.com/watch?v=tRaFbDFBl_A)（YouTube 原片，红杉 *No Limit* 扑克机器人大赛总决赛现场实录，全长 `30 分钟`）
>
> **嘉宾**：Noam Brown（OpenAI 推理研究核心负责人）｜**主持**：Alfred Lin（红杉资本合伙人）
>
> **原发布**：2026-11-24 ｜ **收录更新**：2026-12-31
>
> **阅读说明**：本页为高密度精华摘要；按时间轴完整展开的五章图文深编见 [[tab:transcript|精编文稿]]，100% 英文原声带时间戳实录见 [[tab:verbatim|完整逐字稿]]，人物、概念与双语金句速查见 [[tab:glossary|人物与术语]]。

<figure>
  <img src="assets/cover.jpg" alt="Sequoia Training Data 现场访谈：Noam Brown 与红杉合伙人 Alfred Lin 对坐舞台交谈">
  <figcaption>图 1：红杉资本 <em>No Limit</em> 扑克机器人大赛总决赛现场，OpenAI 推理研究核心负责人 Noam Brown（左）与红杉合伙人 Alfred Lin（右）展开 30 分钟炉边对谈，复盘从德州扑克、<em>Diplomacy</em> 信仰危机到 OpenAI o1 与前沿推理模型的三次范式转向。</figcaption>
</figure>

2026 年 11 月，在红杉资本 *No Limit* 扑克机器人大赛总决赛（60 分钟限时编程、10 万美元奖金）现场，曾打造超人类扑克与《外交》AI、后加入 OpenAI 参与开创 **o1** 推理范式的核心研究者 **Noam Brown**，与红杉合伙人 **Alfred Lin** 展开了一场 30 分钟极高密度的坦诚对谈。他剖析了自己职业生涯最大的一次“信仰危机”，给出五条直指通用智能底层逻辑的结构性判断：

1. **经典博弈论的死穴在于“完全理性”假设**：计算博弈论在纯零和扑克中无往不利，却在自然语言合作谈判游戏《外交》（*Diplomacy*）中屡屡碰壁——现实人类在“最后通牒博弈”中会怒拒 1 美分报价令双方归零，唯有基于海量人类数据训练模仿模型、把人当“真实的人”，才跑出超人类水平（[06:51](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=411s)、[08:53](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=533s)）。
2. **仅靠预训练扩展会撞上百万倍算力墙，“先思考再行动”才是通用解**：2022 年业界深信堆预训练就能解决一切，但证据表明仅靠扩大预训练让大模型下好围棋需多出约 **6 个数量级（100 万倍）** 算力；真正的破局点是用**强化学习训练思维链（RL on CoT）**，且**思考越久表现越强**，将测试时算力解放到任意领域（[12:25](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=745s)、[14:31](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=871s)）。
3. **前沿推理模型已能在线上扑克盈利，但仍处于“锯齿状智能”与“人马时代”**：**GPT-5.5 / 5.6** 首次将 Noam 编写扑克机器人的效率放大 **10–20 倍**，**GPT-6 Astra** 既可直接在线上扑克赚钱，也能单条提示词写出极佳**河牌求解器**，却仍缺乏长期规划与“识错止损”意识（会花数小时死磕毫无必要的 CFR 数值精度），人机互补仍是当下最强形态（[04:33](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=273s)、[19:21](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1161s)、[20:10](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1210s)）。
4. **递归自我改进（RSI）延续人类科技史，但“通用性 + 速度”史无前例**：从望远镜、穿孔卡到编译器，再到 2022–2023 年用 LLM 清洗预训练数据，技术自举早已存在；尽管仍受制于**物理算力**与**人类长尾兜底**两大瓶颈，过去半年演进仍在加速，Noam 甚至呼吁**有潜力的学生现在就该辍学加入前沿实验室**（[24:32](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1472s)、[26:34](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1594s)、[27:03](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1623s)）。
5. **专项游戏 AI 时代落幕，通用大模型零特化评测成新前沿**：如今单人花几个月就足以攻克《文明》或《塞尔达传说：风之杖》；新标尺是直接拿通用大模型挑战实时战略与动作游戏。至于 5 年内单个 AI 参加 **WSOP**，纯 GTO 必败于高方差，但若具备超人类微表情读牌能力，仍有约 **20%** 夺冠概率（[28:12](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1692s)、[29:44](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1784s)）。

---

## 一、从扑克到《外交》的信仰危机：计算博弈论为何撞上天花板

Noam Brown 2012 年读博起步时着迷于扑克里“无人知晓、一旦找到便能无限赚钱的完美策略”（[01:06](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=66s)）。他从未拿程序去线上赌博，但作为穷博士生拉来 MIT 好友联手参加 **MIT Pokerbots 大赛**（奖金 1 万美元），在 **2014 与 2015 年两连冠**，直到觉得欺负不太懂扑克算法的对手过意不去才退赛（[01:42](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=102s)）。聊到现场“60 分钟手写扑克 Bot”，他指出传统 **CFR 自博弈收敛至 GTO** 虽能在 1 小时内写完代码，训练却极耗时——勉强压缩是用 **k-means 聚类**缩小状态抽象、再跑 30 分钟自博弈产出低精度版本；但面对红杉赛场这种**多人同桌、全员循环而非单败淘汰**的赛制，观察并针对对手弱点的**剥削型策略（exploitation-based）**反而更易夺冠（[02:23](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=143s)、[03:06](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=186s)、[03:30](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=210s)）。

然而真正颠覆他十年学术信仰的是 **2019 年** 启动的新挑战。彼时围棋、象棋和扑克相继被攻克，却暴露出窄域算法难以跨界迁移的局限（[05:11](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=311s)）。恰逢 **GPT-2** 问世展现语言模型增速，团队放弃“同时下围棋和打扑克”的保守设想，直接瞄准公认最难的**《外交》（Diplomacy）**——一款需要自然语言谈判、非纯对抗且必须合作结盟的游戏，并做好了苦战五年的准备（[05:49](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=349s)、[06:13](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=373s)）。

<figure>
  <img src="assets/fig-2.svg" alt="理性假设为何在《外交》中失效：最后通牒博弈与两套路线对照">
  <figcaption>图 2：经典博弈论与人类行为建模的根本分歧。“最后通牒博弈”击穿完全理性公理，《外交》AI 的突破最终来自海量人类数据模仿与交互训练。</figcaption>
</figure>

结果出人意料：**经典博弈论在《外交》中彻底失效**（[06:51](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=411s)）。博弈论的核心前提是“所有对手完全理性且构成共同知识”，可现实人类并非如此。以**最后通牒博弈（Ultimatum Game）**为例（[07:35](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=455s)）：Alice 分 100 美元给 Bob，Bob 拒收则双方归零；GTO 最优解是只给 **1 美分**，但现实中任何真人都会因屈辱直接拒收。早期纯博弈论《外交》机器人频频干出此类蠢事，而试图手工编码“公平感”或“报复心理”更是掉进无底兔子洞（[08:25](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=505s)）。最终真正跑出超人类水准的做法，是彻底放弃理性假设，**用海量人类数据训练“人类模仿模型（imitation humans）”**，复刻卡尼曼《思考，快与慢》所揭示的人类真实非理性分布，再让 AI 与之大规模交互求解最优应对（[08:53](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=533s)、[09:39](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=579s)）。

**2022 年初**，这一结论触发了 Noam 职业生涯的**“信仰危机（crisis of faith）”**（[10:38](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=638s)）：他的全部学术专长都是计算博弈论，可铁证表明它并非通往 AGI 之路。权衡舒适区与影响力后，他毅然告别十年老本行，押注**通用推理与强化学习**（[11:06](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=666s)）。

---

## 二、测试时算力的解锁：为什么“先思考再行动”击败纯预训练扩展

2022 年，带着“大语言模型如此通用，为何却下不好围棋和扑克？”的发问，Noam 走访多家顶尖实验室（[11:41](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=701s)）。当时硅谷正狂热信奉**“唯预训练规模论”**，不少人认为哪怕 GPT-4 下棋打牌很烂，再堆几个数量级预训练自会解决；Noam 则用量化证据反驳——仅靠扩大预训练让大模型下好围棋需要多出约 **6 个数量级（100 万倍）** 算力，毫不现实（[12:25](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=745s)）。唯独 OpenAI 内部同样坚定押注通用推理并已悄然立项，Noam 随即加入参与打造 **o1**（[12:43](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=763s)）。

<figure>
  <img src="assets/fig-1.svg" alt="从博弈论最优到通用推理：Noam Brown 的三次范式转向">
  <figcaption>图 3：Noam Brown 十四年三条技术主线的演进——从窄域 CFR 自博弈、人类数据模仿建模，跃迁至由 RL × 思维链驱动的通用测试时算力范式。</figcaption>
</figure>

复盘西洋双陆棋、国际象棋、围棋、扑克与《外交》五座高峰，Noam 提炼出击败顶尖人类的共同铁律：**先思考再行动（think before acting）**（[13:09](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=789s)）。2012–2013 年的早期扑克 Bot 几乎没有在线推理，轮到自己便毫秒级瞬时出牌——这在很大程度上受限于扑克高方差赛制的极短时钟（必须快速打完海量手牌以过滤运气，不能每手牌坐着想 10 秒）；但真实人类遇到艰难抉择时必然会停下来反复权衡推演，这种“思考红利”带来了压倒性优势（[13:21](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=801s)、[13:48](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=828s)）。早年靠提示词叮嘱模型“一步步思考”的思维链（Chain of Thought）虽略微提效，却非常粗糙、缺乏深度；真正改变游戏规则的关键解锁只有两步——**用强化学习（RL）系统性训练思维链行为**，并观测到清晰的新缩放律：**模型在作答前思考的时间越长，输出表现就越好**（[14:15](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=855s)、[14:31](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=871s)）。自此，原本只属于棋牌搜索树的测试时算力（test-time compute）红利得以在任意通用领域大规模扩展，连通用大模型 **GPT-6 Astra** 都无需针对扑克特化即可直接在线上扑克中稳定盈利（[04:33](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=273s)、[14:48](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=888s)）。

被现场听众问及 Transformer 是否构成固有天花板以及如何看待 **JEPA** 或**世界模型（World Models）**时，Noam 给出既务实又开放的判断：**RL 驱动的思维链已是行之有效的解，但绝非唯一解，而且很可能不是最佳解**（[22:31](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1351s)）。他罕见地反思道，要求模型用高度可读的纯英文逐字写出内心推演其实相当“怪异（weird）”——人类虽有内心独白，却也经常用图像等更微妙的方式思考，这很难塞进纯文本思维链里；因此替代架构绝对值得探索，但就眼下而言，思维链已足以撑起测试时算力的持续扩展（[23:03](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1383s)）。

---

## 三、锯齿状智能与人马时代：为什么 Astra 仍造不出完整顶级扑克 Bot

面对 Alfred Lin 替台下数学极客发问“OpenAI 接连攻克复杂数学难题，年轻人该如何不被抛下”，Noam 宣告我们已步入**“人马时代（The Centaur Period）”**——**人类 + AI 协同**将碾压纯人类或纯 AI 单干，涵盖绝大多数职业及 AI 研究本身（[15:47](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=947s)、[16:30](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=990s)）。回忆 2017 年 **Libratus** 人机大战时多位顶级扑克牌手年少时竟曾是《反恐精英》顶级职业选手，他点出跨界登顶的共同基因：**极致勤奋、把陌生领域从零优化到顶尖的通用学习元技能**（[17:14](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1034s)）。

| 比较维度 | 纯人类孤军作战 | 纯 AI 单次提示词 | 人马协同（Human + AI） | 访谈核心实证与锚点 |
| :--- | :--- | :--- | :--- | :--- |
| **60 分钟赛制战力** | 断网手写难走远 | 一句话要求“写冠军 Bot”走不远 | 人机紧密迭代，必然夺冠形态 | 同样适用于未来科研与主流职业（[15:50](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=950s)） |
| **扑克 Bot 开发边界** | 擅全局取舍但编码慢 | **Astra** 单条提示可写极佳**河牌求解器**，难成完整系统 | **5.5 / 5.6** 已将 Noam 开发效率放大 **10–20×** | 缺乏长期规划、宏观组织与及时止损意识（[19:21](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1161s)） |
| **典型短板与破局** | 算力速度受限 | 花数小时死磕毫无必要的 **CFR 数值精度** | 识破**锯齿状智能**边界，拆解难题为模型可解小块 | CFR 本身对微小误差极鲁棒，人类负责纠偏（[20:10](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1210s)、[21:07](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1267s)） |

Noam 透露，每当 OpenAI 诞生新一代模型，他的私家保留评测题就是**让它从零写一个扑克机器人**（[19:03](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1143s)）。早期模型写得极差，直到 **GPT-5.5 / 5.6** 才首次让他切实感受到自己造机器人的能力被放大了 **10 到 20 倍**；到了 **Astra**，仅凭单条提示词即可零样本写出非常出色的**河牌求解器（river solver）**，却依然做不出全规模的高水准扑克机器人（[19:21](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1161s)、[19:32](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1172s)）。卡在“全自动顶级工程师”之前的短板看似微妙却极其关键：缺乏**长期规划与宏观组织**，更不懂在埋头走偏时**主动退后一步、果断止损**——例如模型常常花上数小时疯狂优化 **CFR 算法的数值计算精度**以追求数学完美，殊不知 CFR 本身对微小数值误差高度鲁棒，死磕数值纯属白费功夫（[19:58](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1198s)、[20:10](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1210s)）。这正是 Alfred 概括的**“锯齿状智能（jagged intelligence）”**：模型在某些任务上远超人类，在另一些任务上又笨得惊人——而人类此刻最不可替代的价值，正是看清锯齿边界，用 AI 的超人尖峰放大产出，再把复杂大题拆解成模型能够一口吃下的子任务（[20:38](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1238s)、[21:15](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1275s)）。

---

## 四、递归自我改进（RSI）、劝学生辍学与后游戏时代

回应 Hyperbolic 创始人 **Jasper** 关于**递归自我改进（RSI）**何时落地、能否靠自举造出最强扑克牌手的追问，Noam 给出了去神秘化的历史坐标（[24:25](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1465s)）：RSI 确实真实存在，却绝非凭空降临的新物种——整部人类科技史本就是一场巨型 RSI 循环，从造出**望远镜**看清更深宇宙，到计算机从**穿孔卡**跃迁至**编译器**，人类一直在用上一代技术加速创造下一代技术；而在 AI 领域，早在 **2022–2023 年**研究者就已动用 LLM 筛选审计预训练数据质量，辅助训练下一代大模型（[24:32](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1472s)、[25:40](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1540s)）。每当技术跃迁一阶，人类的工作重心便自动转向新工具依然做不好的薄弱环节。今天唯二不同的是这项技术的**通用性**与**演进速度**（[25:28](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1528s)）。即便锯齿状模型能像胜任超人类数学研究一样被定向用于加速 RSI，现实进程仍将受制于**物理算力规模**与**模型不擅长、仍须人类兜底的长尾任务**两大硬瓶颈（[26:05](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1565s)、[26:34](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1594s)）。

<figure>
  <img src="assets/fig-3.svg" alt="锯齿状智能、人马时代与递归自我改进（RSI）飞轮与瓶颈">
  <figcaption>图 4：锯齿状能力画像与 RSI 飞轮耦合机制——人类工作持续流向模型薄弱环节，现实加速仍受物理算力与人类长尾兜底制约。</figcaption>
</figure>

鉴于过去半年 AI 进展非但未放缓反而在加速，Noam 抛出全场最具争议的忠告（[27:03](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1623s)）：

> “如果一个人是极具潜力的学生，现在最好的选择其实是**辍学、立刻加入前沿实验室**……现在绝不是坐在场边观望的好时机。我自己招过几位跳过大四的本科生，他们表现极其出色。”
> —— Noam Brown（[27:03](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1623s) / [27:26](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1646s)）

尾声快问快答把视线推向未来：专项游戏 AI 几乎已无对手（单人花数月便能攻克《文明》与《塞尔达传说：风之杖》），真正的新挑战是**拿游戏直接评测零特化的通用 LLM**（[28:12](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1692s)、[28:51](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1731s)）；Noam 亲眼看过最强的牌手是 **Doug Polk**（[29:17](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1757s)）；而 5 年内若单个 AI 参加 **WSOP**，纯 GTO 难敌锦标赛高方差，但若具备超人类面部读牌识破诈唬能力，即便面对翻牌前全押的运气抽牌，仍有约 **20%** 夺冠概率（[29:44](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1784s)、[30:24](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1824s)）。

---

## 编辑说明

- **信源与校核**：本文严格依据 *Sequoia Training Data*（2026-11-24，YouTube ID `tRaFbDFBl_A`，341 条带时间戳原声片段）精编，所有数字、案例与时间轴逐句回查核验；原片无中插广告，完整原声请切换 [[tab:verbatim|完整逐字稿]]。
- **语音识别校准**：原字幕中的同音/专有名词误差（如 `Gnome/Nan` → `Noam`、`came in's clustering` → `k-means clustering`、`GBD 2` → `GPT-2`、`condom` → `Kahneman`、`01` → `o1`、`LeBrata's` → `Libratus`、`counterstruct` → `Counter-Strike`、`Jepa` → `JEPA`、`Hibabolic` → `Hyperbolic`、`ISI/aside` → `RSI`）均已据上下文还原校准。
