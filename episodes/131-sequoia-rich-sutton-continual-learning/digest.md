# 奇怪的不是我，是冻结权重的 AI 行业：Rich Sutton 与 Khurram Javed 深度拆解大世界假说、治愈灾难性遗忘与 Oak Lab 20 瓦蓝图

> **原节目**：[Sequoia Training Data — Rich Sutton and Khurram Javed: Why AI Models Stop Learning, and How to Start It Again](https://www.youtube.com/watch?v=xH7U7w9Qzlo)（YouTube 原片，全长 `53 分钟`）
>
> **嘉宾**：Rich Sutton（图灵奖得主、强化学习之父、阿尔伯塔大学教授、Oak Lab 联合创始人）& Khurram Javed（Oak Lab 联合创始人、阿尔伯塔大学前博士生）｜**主持**：Sonya Huang & Alfred Lin（红杉资本合伙人）
>
> **原发布**：2026-08-18 ｜ **收录更新**：2026-12-31
>
> **阅读说明**：本页为高密度精华摘要；按时间轴展开的六章图文精编见 [[tab:transcript|精编文稿]]，100% 英文原声带时间戳实录见 [[tab:verbatim|完整逐字稿]]，人物、术语与双语金句速查见 [[tab:glossary|人物与术语]]。

<figure>
  <img src="assets/cover.jpg" alt="Sequoia Training Data 演播室现场：Rich Sutton 身着彩色花卉衬衫在深绿色背景与绿植前面对麦克风从容畅谈">
  <figcaption>图 1：图灵奖得主、强化学习之父 Rich Sutton 身着彩色花卉衬衫做客红杉资本 <em>Training Data</em> 演播室。携前博士生 Khurram Javed 宣布创立 Oak Lab 之余，他直指当代 AI“部署即冻结学习”的结构性盲区。</figcaption>
</figure>

2026 年，强化学习奠基人兼《苦涩的教训》（*The Bitter Lesson*）作者 **Rich Sutton**，携新创实验室 **Oak Lab** 联合创始人 **Khurram Javed**，做客红杉资本播客 *Training Data*，与 **Sonya Huang**、**Alfred Lin** 展开 53 分钟思想交锋。面对外界屡将自己视作“激进异端”，Rich 开篇便给出犀利反击：**“奇怪的不是我，是整个行业——所有学习本就是持续的，唯独今天的 AI 界竟怪异到必须发明‘持续学习’这个词。”**（[00:30](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=30s)）全篇凝练出五条颠覆硅谷共识的核心判断：

1. **大语言模型是《苦涩的教训》的双面教材**：LLM 前半程借“鲸吞互联网”实现了算力大扩展，堪称正面范例；但互联网语料终究有限且远小于真实世界，过度依赖人类既有知识正使其演变为反面例证（[09:53](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=593s)）。流利语言虽是重大突破，却仅占完整智能的 **20% 至四分之一**（[50:53](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=3053s)）。
2. **“大世界假说”宣判合成数据与人工仿真器死刑**：指望合成数据突破互联网“化石燃料”瓶颈是**“大错误”**（[11:23](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=683s)）。真实世界包含无数其他智能体、他人心智与物理电机磨损，远比任何单一智能体复杂（**大世界假说**）。任何人工仿真世界都是微观失真的，若工程师休假便无人界定好坏数据——智能体必须**自建仿真器并从体验中实时修正**（[17:57](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1077s)）。
3. **上下文学习不是真学习，冻结权重堪称荒谬**：预训练与后训练皆可保留，荒谬在于上线后**权重永不更新**——上下文仅切换状态，概念重构必须发生在权重中（[23:00](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1380s)）。Cursor 汇总十万人做批次更新仍无法独立教导专属模型；人类丧失**本体感觉**后耗时 2–3 年靠视觉重学行走，才是系统应有的深度可塑性（[25:18](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1518s)）。
4. **AI 最大空白不是搜索，而是“自发现抽象 + 习得世界模型”**：AlphaGo 与 **Lean** 定理证明的成功全赖人类**早已写明棋规与逻辑算子**（[35:40](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2140s)）。而在开放现实中，能够自主提炼高层抽象、学会世界模型并推演规划的系统，至今几乎零突破。
5. **灾难性遗忘完全可治愈，十年冲刺“百亿参数、20 瓦”多心智**：单体验流遗忘是纯粹算法缺口，双引擎解法为**逐权重元学习步长**叠加发表于 ***Nature*** 的**持续反向传播（Continual Backprop）**（[40:09](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2409s)、[41:16](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2476s)）。按摩尔定律十年降耗百倍推算，今天用 **2,000 瓦**跑通，十年后即可落地 **20 瓦百亿参数**的“单一设计，万千心智”（[46:43](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2803s)、[51:22](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=3082s)）。

---

## 一、26 词重述《苦涩的教训》与“大世界假说”：为何合成数据救不了大模型

回望 2003 年 AI 寒冬扎根阿尔伯塔大学时，Rich 披露了一段鲜为人知的往事（[02:34](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=154s)）：当时他身患癌症、濒临死亡，却“折腾好几年没死成”，进入缓解期后索性去阿尔伯塔任教，最终奇迹康复。谈及垂危之际仍坚持科研，他引用本杰明·富兰克林名言自嘲——人做事无非出于**习惯或虚荣**，自己多半源于习惯（[03:29](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=209s)）。对门生他亦极谦卑：连 **David Silver** 都是“自己选中了我”，**Khurram Javed** 也是硕士毕业本想进工业界，却因偶然合作六个月做出成果而自然转读博士（[06:17](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=377s)）。

面对硅谷满嘴“bitter-lesson-pilled”却屡屡曲解原意，Rich 用自己在 X 上写过的 **26 个英文单词** 精炼重述《苦涩的教训》（[08:52](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=532s)）：**别被人类知识分散注意力（正如 AI 史上反复犯错），应聚焦于能随算力扩展的通用方法——如搜索与学习。** 他强调，我们依然需要精妙算法，但必须是随算力扩展、而非随人工数据扩展的算法（[09:22](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=562s)）。

由此面对主持人关于“合成数据”的追问，Rich 与 Khurram 亮出阿尔伯塔酝酿 5–10 年的**大世界假说（The Big World Hypothesis）**（[11:23](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=683s)、[15:26](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=926s)）：
- **人类专家瓶颈**：Khurram 反问，若 OpenAI、Anthropic 等实验室工程师全去度假，谁来分辨合成数据好坏？想造一架像蝙蝠靠**回声定位**飞行的无人机，生成 50 个虚拟宇宙的数据也无济于事，前提仍是人类专家先解出物理规律（[12:51](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=771s)、[13:17](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=797s)）。
- **仿真必然微观失真**：Rich 直指合成数据“本质是错的”——你无法为**对面投资人脑子里的想法**造合成数据，也算不尽实体无人机马达的摩擦与磨损（[14:34](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=874s)、[15:07](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=907s)）。
- **大世界的数学宿命**：真实世界因容纳无数其他智能体而必然远超个体复杂度，智能体只能对当前局部建立粗糙近似并随时校准——这正是持续学习无法绕开的根源。即便自动驾驶靠仿真训练，背后仍是庞大团队反复手工修补“仿真到现实鸿沟（sim-to-real gap）”；真正出路是**智能体从自身体验中学会仿真器并自我修复**（[16:43](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1003s)、[17:57](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1077s)）。

<figure>
  <img src="assets/fig-1.svg" alt="大世界假说：冻结范式 vs 持续体验闭环对比图">
  <figcaption>图 2：从《苦涩的教训》到「大世界假说」——左侧静态范式受困于有限语料、人工合成数据与权重冻结；右侧持续体验闭环踢出人类瓶颈，由智能体实时更新权重并自我修正世界模型。</figcaption>
</figure>

---

## 二、先验与学习的和解：超越冻结权重、本体感觉与莫拉维克悖论

谈及 **AlphaGo** 与 **AlphaZero**，Rich 澄清了一大误解：**先验知识与学习在原则上本应是朋友**——既有知识作为起点，新学知识沉淀为后续先验（[18:45](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1125s)）。未来数字机器人只需复制既有权重再继续学习，无需每台斥资数百万重训互联网（[21:22](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1282s)）。面对“LLM 助手已有上下文记忆”的反诘，Rich 脱口反问“你是认真的吗？”（[22:51](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1371s)），两人顺势划清两条路线的分水岭：

| 对比维度 | 主流静态 LLM / 批次更新范式 | Rich Sutton & Khurram Javed 持续体验范式 | 核心实证与锚点 |
| :--- | :--- | :--- | :--- |
| **权重更新机制** | 预训练 + 后训练后**彻底冻结权重** | 预/后训练皆可保留，**部署后永不停止学习** | “指望不再学习的系统拥有博士专长才真正怪异”（[20:32](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1232s)） |
| **个性化与可塑性** | 上下文改**状态**，或如 Cursor 汇集十万人批次更新 | 单一专属体验流持续改写深层权重与概念 | 不与十万人争抢教模型；失**本体感觉**者 2–3 年靠视觉重学行走（[24:34](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1474s)、[25:18](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1518s)） |
| **模型与规划来源** | 规则已知（AlphaGo、Lean）或人工反复修仿真器 | 自主提炼高层抽象、从经验习得并修正世界模型 | 蝙蝠无人机反例；顶尖运动员专属微概念（[13:17](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=797s)、[38:26](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2306s)） |
| **能效与终局形态** | 巨耗算力堆砌单一模型，困在产品锁定局部极小值 | 十年冲刺**百亿参数 20 瓦**；**单一设计，万千心智** | 摩尔定律 10 年降耗 100×（2,000W→20W）；两等大系统互不可完全建模（[46:43](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2803s)、[51:22](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=3082s)） |

中段交锋更将讨论推向哲学高潮：Rich 断言**“没有动物靠监督学习”**——没人给过肌肉抽动的标准标签（[26:52](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1612s)）。Sonya 以“学校教育”与“松鼠证不出数学定理”犀利反击，Rich 与 Khurram 联手给出三层回应：其一，哪怕老师说出答案“Paris”，也没人能代你控制独特的声带与舌头肌肉发声（[30:05](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1805s)）；其二，借**莫拉维克悖论（Moravec's Paradox）**指出，下棋与证定理对机器相对容易，而松鼠在任何机关下攻破喂鸟器、实时算弹道与落地缓冲才是高难抽象（[29:32](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1772s)、[31:04](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1864s)）；其三，面对 Alfred Lin 以**造火箭升空**追问“如何教会机器想象从未存在之物”（[32:02](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1922s)），Khurram 指出一万年前的人脑与今日无异，智能体既应吸收人类文化，更须具备爱因斯坦式的能力——在知识边缘凭体验发明新抽象、学会抽象世界模型并规划推演（[34:05](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2045s)）。Rich 直言，AlphaGo 与 **Lean** 皆因规则已知而成功，真正基于**自发现高层抽象**习得世界模型并规划的案例，当今 AI 界几乎还是空白（[35:40](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2140s)）。

<figure>
  <img src="assets/fig-2.svg" alt="完整心智谱系：从感官体验到抽象规划示意图">
  <figcaption>图 3：统一心智四层知识谱系——底层是感官运动体验流，中层吸收仅占智能 20%–25% 的语言文化，决定能否从「已知规则搜索（AlphaGo/Lean）」跨越到范式跃迁的断层，在于 L3 的「自发现抽象与世界模型」。</figcaption>
</figure>

---

## 三、阿尔伯塔 12 步计划与治愈灾难性遗忘：逐权重步长 × 持续反向传播

2022 年发表的**《阿尔伯塔人工智能研究计划》**将上述愿景拆为 12 步（[36:53](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2213s)），核心承重柱有二：前期解锁项**第 2 步“持续深度学习”**，以及后半程全部聚焦的**“自发现正确抽象”**——宛如顶尖运动员为微操发明的专属黑话，它决定了世界模型该以何种概念为条件进行预测（[38:26](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2306s)）。

面对“单体验流持续更新究竟是工程隐私问题还是算法缺口”的拷问，Khurram 定性为**纯粹算法缺口**——拿单样本朴素更新会瞬间触发**灾难性遗忘**（[39:17](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2357s)）。Rich 则断言其**“完全可治愈”**，并首次精炼揭示 Oak Lab 的双引擎解法（[40:02](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2402s)）：

- **引擎一：逐权重步长优化（Step-Size Optimization）**（[40:09](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2409s)）——通过元学习赋予每个权重独立步长，令承载稳固旧知识的绝大多数权重步长极小、免遭破坏，仅在精准位置高速更新。
- **引擎二：持续反向传播（Continual Backprop，*Nature*）**（[40:38](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2438s)、[41:16](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2476s)）——打破传统反传“只在创世之初随机初始化、随机多样性终将耗尽”的宿命，持续在特征空间播种新随机神经元（**生成**），再由反向传播充当裁判检验留优（**测试**）。

Khurram 强调，该算法无法直接外挂到既有冻结模型，必须从零在单一体验流上同时学会“知识本身”与“如何学习未来新知”（超越 2016–2018 年固定任务分布元学习的局限）（[42:22](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2542s)、[43:14](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2594s)）。Oak Lab 最大的野心，正是打造一个贯通微反射与跨城乘飞机等全谱系知识、**不靠冻结维持正确而在持续变化中自我回归一致（而不滑向疯狂）的心智**（[44:44](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2684s)）。

---

## 四、百亿参数 20 瓦、跳出“局部极小值”与“单一设计，万千心智”

尾声直面 Oak Lab 最惊人的硬件目标：**以 20 瓦功耗运行 100 亿参数模型**（[46:02](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2762s)）。Khurram 承认凭今日存储硬件尚不可能，但放眼 5–10 年完全可行；Rich 顺手做了一道摩尔定律算术题：**每 18 个月翻倍、10 年降耗两个数量级（100×）**，因此只要今天在 **2,000 瓦**内用对算法跑通，十年后自然就是 **20 瓦**，两人甚至相信现在就能比 2,000 瓦更省（[46:43](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2803s)）。

<figure>
  <img src="assets/fig-3.svg" alt="Oak Lab 蓝图：治愈遗忘、20 瓦路线与多心智架构图">
  <figcaption>图 4：Oak Lab 技术与战略全景——顶部为治愈灾难性遗忘的双引擎算法，底部左侧呈现 2,000W→20W 十年降耗路径与巨头产品锁定陷阱，右侧呈现大世界假说下的「单一设计，万千心智」。</figcaption>
</figure>

至于大厂为何不走高效路线，Rich 辛辣戏谑巨头靠狂耗能源“证明自己是真男人”、十人里九人在空耗精力（[47:39](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2859s)）；Khurram 则直指商业病灶——行业卡死在**局部极小值**里，换道持续学习必然经历**“先变差、再变好”**的阵痛，被爆款产品锁定的大厂根本承受不起（[48:15](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2895s)）。若 Oak Lab 成功，Rich 坚信人类不会过时，**反倒是大语言模型面临淘汰风险**——他充分肯定 LLM 攻破符号主义语言堡垒的科学伟业，唯独不满这 **20%–25% 的智能** 假装自己是全部 AI（[49:52](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2992s)、[50:53](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=3053s)）。终局绝非一套全知权重，而是**“单一设计，万千心智”**（[51:22](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=3082s)）：正如大世界假说所揭示的，两个等量级系统彼此无法完全建模，唯有在各自独特体验流中持续演化的多元心智，才是真实智能的归宿。

---

## 编辑说明

- **信源与校核**：本文严格依据 *Sequoia Training Data*（2026-08-18，YouTube ID `xH7U7w9Qzlo`）692 条完整英文原声逐字稿（53 分钟）精编，所有案例、数字与时间戳均经逐句回查；原字幕 ASR 误差（如 `Khurram Javed`、`proprioception`、`Moravec's paradox`、`sim-to-real gap`、`Lean`、`Continual Backprop`、`local minimum`、`agent` 等）均已还原校准。
- **内容洁净度**：原访谈无中插赞助口播广告，完整六章细节见 [[tab:transcript|精编文稿]]，原文核对见 [[tab:verbatim|完整逐字稿]]。
