# 放弃人类语料，重启经验时代：David Silver 与 Lasse Espeholt 揭秘 Ineffable 超级学习者、仿真坩埚与三年超级智能赌注

> **原节目**：[Sequoia Training Data — David Silver and Lasse Espeholt of Ineffable Intelligence: A Superlearner for the Age of Experience](https://www.youtube.com/watch?v=L4SWQebqhek)（YouTube 原片，全长 `1 小时 8 分钟`）
>
> **嘉宾**：David Silver（Ineffable Intelligence 联合创始人，原 Google DeepMind 强化学习领军人、AlphaGo/AlphaZero 架构师）& Lasse Espeholt（Ineffable Intelligence 联合创始人，IMPALA / SEED RL / MetNet 缔造者）｜**主持**：Sonya Huang（Sequoia Capital 合伙人）
>
> **原发布**：2026-10-13 ｜ **收录更新**：2026-12-31
>
> **阅读说明**：本页为高密度精华摘要；按真实时间轴展开的六章全维度图文精编见 [[tab:transcript|精编文稿]]，100% 英文原声带时间戳实录见 [[tab:verbatim|完整逐字稿]]，关键人物、核心机制与双语金句速查见 [[tab:glossary|人物与术语]]。

<figure>
  <img src="assets/cover.jpg" alt="Sequoia Training Data 演播室访谈封面：David Silver 在深绿色书架背景前微笑对谈">
  <figcaption>图 1：2026 年 10 月，AlphaGo 与 AlphaZero 首席架构师 David Silver 携联合创始人 Lasse Espeholt 做客红杉资本 <em>Training Data</em> 播客——这也是主持人 Sonya Huang 创办该节目约 100 期前发出的第一封冷邮件邀约。两人首次系统阐释为何离开 Google DeepMind、主动放弃全网人类语料，押注通往超级智能的“经验时代”。</figcaption>
</figure>

当全球数以十万计顶尖研究者涌向同一盏路灯，把算力与人力倾注于大语言模型（LLM）预训练、后训练与代码生成时，现代强化学习最具影响力的奠基人 **David Silver** 选择转身走向那盏无人问津的灯下。2026 年 10 月，他与大规模强化学习系统先驱 **Lasse Espeholt** 共同做客红杉资本 *Training Data* 播客，首次完整拆解他们新创立的欧洲精英研究实验室 **Ineffable Intelligence** 的技术路线、安全哲学与算力底座。全长 68 分钟的深度对谈凝练出五条足以重塑 AI 认知坐标的结构性判断：

1. **不做第 100,001 名 LLM 研究员，转向“另一盏路灯”**：通往超级智能的道路未必经过 LLM 产品中间站；主动放弃互联网万亿人类语料是一次深思熟虑的短期牺牲，旨在打破语言偏见与人类先验天花板，让系统像 AlphaZero 用 **4 小时**超越两年人工在环打磨的 AlphaGo 一样，释放永无止境的自主发现潜能。
2. **用“极简目标 + 高涌现坩埚”替代“面包屑式 RL”**：当代 LLM 强化学习大多由数千名研究者“牵着智能体的鼻子”逐题投喂面包屑；Ineffable 则构建容纳数百万物理交互对象与数百万博弈主体的开放仿真世界——**“坩埚（Crucibles）”**，只给极简目标，令协作、沟通、交易、算术、工具、科学乃至人类尚未想象的新学科自发涌现。
3. **仿真加速 10×–100×，构建“超级智能科学”后再门控现实部署**：回应 Rich Sutton 对 Sim-to-Real 的质疑，Silver 指出仿真探索的是**超级学习者算法本身**而非生硬的策略迁移；图灵完备的仿真世界不仅能表达计算、经济、语言与数学，更应全速运行以提前研究多超级智能体如何和平共处、护佑弱智能体，并以**充分实证门控（Gating）**约束现实前沿步伐。
4. **全球首发 GCP 最大 NVIDIA Rubin 集群，跑通全 GPU 仿真闭环**：十年前大规模 RL 依赖谷歌海量 CPU，如今 LLM 实验室仍受困于 CPU 沙盒；Lasse Espeholt 把 IMPALA 与 SEED RL 的十年积累推向新台阶，借助 **Rubin 整机架宛如“单台巨机”的超高带宽**，把仿真、推理、训练全部搬上 GPU，以较早期 *Hide and Seek* 暴增 **100,000 倍**的算力冲击非平稳 RL 缩放律。
5. **20 人“研究避风港”与超级预测家的最新时间表**：刻意把团队控制在 **20 人**以维持极高人均算力，抵制“V17.1 渐进式产品压力”；曾精准预测围棋、星际争霸与 IMO 突破年份的 David Silver 公开押注——**1 年内拿出行之有效的极强证据，3 年内实现与真正超级智能的“首次接触”**。

---

## 一、离开 DeepMind 的灯下赌注：什么是“超级学习者”与“坩埚”？

David Silver 在开场坦言，自己从 2009 年写下围棋强化学习博士论文至今，核心信念从未动摇：**真正通往智能乃至超级智能的正道，是让系统从自身经验中不断试错与自我发现**（[02:04](https://www.youtube.com/watch?v=L4SWQebqhek&t=124s)）。不过过去五年的 LLM 浪潮也带给他一个未曾预料的震撼：当模型在足够庞大的数据规模下完成训练后，仅需极少量微调便能彻底重塑行为——这证明跨越某个规模临界点后，原本看似极其缓慢的学习过程会骤然提速（[02:58](https://www.youtube.com/watch?v=L4SWQebqhek&t=178s)）。

即便坐拥 Google DeepMind 全球顶尖算力，Silver 依然决定自立门户。原因直白而锋利：在他看来，通往超级智能的路径并不以 LLM 商业产品为必经中转站，这样一条截然不同的主线不该栖身于以 LLM 产品为重心的巨头一隅，而值得一家 100% 全力以赴的精英实验室去代表（[04:09](https://www.youtube.com/watch?v=L4SWQebqhek&t=249s)）。全球已有数万乃至数十万顶尖人才挤在预训练、后训练与编程赛道，“我真的要去做第 100,001 个人吗？”不如去照亮那盏无人寻找的路灯——一旦走通，整个 AI 版图将被改写（[05:19](https://www.youtube.com/watch?v=L4SWQebqhek&t=319s)）。公司取名 **Ineffable（不可言喻）** 暗藏双关：明面上致敬超级智能终将发现超越人类语言表达极限的深邃知识；私下里还有一个带点英式幽默的秘密理由——如果全力押注“从经验中学习”，这套范式绝不可能搞砸（“can't possibly F up” → *in-eff-able*）（[06:00](https://www.youtube.com/watch?v=L4SWQebqhek&t=360s)、[06:58](https://www.youtube.com/watch?v=L4SWQebqhek&t=418s)）。

在 Silver 的定义中，Ineffable 要打造的**超级学习者（Superlearner）**必须同时征服两个维度（[09:52](https://www.youtube.com/watch?v=L4SWQebqhek&t=592s)）：
- **深度（Depth）**：像人类集体从脑中“一团灰色糊状物（gray mush）”起步一样，没人递给过我们宇宙蓝图或一亿条标注数据集，我们却自主发现了语言、科学、数学与技术；超级学习者必须能从零知识出发，永无止境地发现远超人类边界的真理。
- **广度（Breadth）**：无论投放到仿真世界、数字世界还是物理具身世界的任何一条经验流中，它都能持续学习与进化。

<figure>
  <img src="assets/fig-1.svg" alt="范式分野：LLM 数据路线 vs 超级学习者路线对比与涌现阶梯">
  <figcaption>图 2：主流人类数据 LLM 路径与 Ineffable 经验时代路径的结构对照。前者依赖万亿语料与面包屑式题海牵引，后者将零先验智能体投入百万物体/百万主体的“坩埚”，凭极简目标驱动从协作、交易到未知新学科的逐级涌现。</figcaption>
</figure>

面对主持人关于“当下 LLM + RL 已在攻克千禧年难题与科学发现”的追问，Silver 冷静指出两道硬差距：其一，现有突破依然高度依赖**人类在环（human-in-the-loop）**的密集干预，远未实现全自主发现；其二，面对真实物理具身世界与非语言传感器，强行把一切压进人类语言框架甚至可能成了拖累（[13:03](https://www.youtube.com/watch?v=L4SWQebqhek&t=783s)、[13:38](https://www.youtube.com/watch?v=L4SWQebqhek&t=818s)）。他举了一个极具冲击力的思想实验：假如人类在 500 年、1000 年甚至 2000 年前冻结自己的语言去训练 AI，智能体的底层推理就会永久深埋“地平说”或“四体液致病说（four humors）”的认知牢笼，极难根除（[26:43](https://www.youtube.com/watch?v=L4SWQebqhek&t=1603s)）。

正因如此，Ineffable 坚决抛弃当下流行的**面包屑式强化学习（breadcrumb-trailing RL）**——不再人为设计一连串题目牵着智能体走，也不费力去编写完美定义“何谓科学”的奖励函数（正如牛顿时代的物理学家绝不可能预先写好“量子力学”的奖励）（[16:26](https://www.youtube.com/watch?v=L4SWQebqhek&t=986s)、[20:48](https://www.youtube.com/watch?v=L4SWQebqhek&t=1248s)）。他们构建了一系列快慢光谱兼具的开放环境**“坩埚（Crucibles）”**，通过数百万交互对象的物理引擎与数百万智能体的博弈制造出“永无止境的复杂性洋葱（infinite onion of layers of complexity）”——正如 19×19 棋盘在单人状态下毫无策略可言，仅仅放入第二个对手，围棋便立刻绽放出耗尽海量算力仍不见底的学习曲线（[22:00](https://www.youtube.com/watch?v=L4SWQebqhek&t=1320s)、[24:51](https://www.youtube.com/watch?v=L4SWQebqhek&t=1491s)）。历史已经给过一次震撼预演：DeepMind 团队耗费 **2 年**人工在环打磨、灌注大量人类棋谱才造出击败李世石的 AlphaGo；而一旦在 **AlphaZero** 中主动舍弃人类数据，新算法仅用 **4 小时**就在国际象棋上击溃史上最强 AI，在围棋上也只需数日便全面超越两年的心血（[30:15](https://www.youtube.com/watch?v=L4SWQebqhek&t=1815s)、[31:07](https://www.youtube.com/watch?v=L4SWQebqhek&t=1867s)）。

---

## 二、仿真上限与对齐重构：回应 Rich Sutton，用“超级智能科学”门控现实

围绕“数字仿真能否通往真实超级智能”，主持人直接抛出了强化学习宗师 **Rich Sutton** 不久前做客同一节目时的质疑——Sutton 对仿真路线颇不以为然（[38:36](https://www.youtube.com/watch?v=L4SWQebqhek&t=2316s)）。曾主导短临天气大模型 **MetNet** 的 Lasse Espeholt 坦承，传统物理仿真确实存在误差累积（MetNet 正是借机器学习击败了物理天气仿真器），量子物理也标志着仿真的终极天花板；但在触及该天花板之前，相对轻量的环境已足以孕育惊人的技术涌现（[39:07](https://www.youtube.com/watch?v=L4SWQebqhek&t=2347s)）。

David Silver 则巧妙重构了辩题，并亮出与 Sutton 的深层共识与分水岭（[40:15](https://www.youtube.com/watch?v=L4SWQebqhek&t=2415s)、[43:02](https://www.youtube.com/watch?v=L4SWQebqhek&t=2582s)）：他完全赞同 Sutton 关于**不要指望仿真策略直接 Sim-to-Real 迁移到复杂现实**的告诫；但 Ineffable 在仿真中追求的并不是迁出某个具体策略，而是**先以 10 倍至 100 倍的速度、无限并行且绝对安全地发现“超级学习者算法”本身**。只要仿真环境具备**图灵完备性（Turing completeness）**，一切计算本质上都可在其中完备表达；有硬币、纸币或比特即可表达全部经济学，有多智能体通信通道即可表达全部语言，数学在任何宇宙均成立，能量、熵与演化等科学原理亦然（[41:03](https://www.youtube.com/watch?v=L4SWQebqhek&t=2463s)）。

| 争议焦点 | 当前行业主流范式 / 质疑视角 | Ineffable Intelligence 的第一性原理立场 | 访谈核心实证与锚点 |
| :--- | :--- | :--- | :--- |
| **人类数据与先验** | 依赖全网万亿语料预训练，千人持续人工在环微调 | **务实放弃强领域先验**（非宗教式排斥），保留弱环境无关先验，避免语言偏见封顶 | AlphaGo 耗时 2 年击败李世石；去人类数据的 AlphaZero 仅用 **4 小时**称霸象棋（[30:47](https://www.youtube.com/watch?v=L4SWQebqhek&t=1847s)、[32:52](https://www.youtube.com/watch?v=L4SWQebqhek&t=1972s)） |
| **环境与目标设计** | 手工编写题库与复杂奖励函数，“面包屑式”牵引学习 | **高涌现“坩埚”+ 极简目标**；依靠百万物体物理与百万主体博弈自发解锁工具与科学 | 19×19 单人围棋极枯燥，加第 2 名智能体即成“无尽复杂性洋葱”（[16:26](https://www.youtube.com/watch?v=L4SWQebqhek&t=986s)、[24:51](https://www.youtube.com/watch?v=L4SWQebqhek&t=1491s)） |
| **仿真上限与现实迁移** | Rich Sutton 质疑仿真：现实复杂度远超仿真，Sim-to-Real 难成立 | 赞同不靠生硬 Sim-to-Real，但**仿真以 10×–100× 速度率先发现“超级学习算法”**并逐级提保真度 | 图灵完备表达计算、比特表达经济；Lasse 以 MetNet 印证物理仿真误差累积（[39:07](https://www.youtube.com/watch?v=L4SWQebqhek&t=2347s)、[40:21](https://www.youtube.com/watch?v=L4SWQebqhek&t=2421s)） |
| **安全对齐与监控** | 依赖英语思维链（CoT）审计与人类语料先验对齐 | 强 RL 终将压倒语言先验并出现言行不一；须靠**非语言护栏**与仿真中的**“超级智能科学”** | 提出**影子动作预演**、**超级智能监测器**与**实证门控**；支持 Demis/Dario 现实控速（[45:03](https://www.youtube.com/watch?v=L4SWQebqhek&t=2703s)、[49:07](https://www.youtube.com/watch?v=L4SWQebqhek&t=2947s)） |
| **RL 算力与基础设施** | 沿用海量 CPU 沙盒跑环境，GPU 偏重静态预训练与推理 | 打造**全 GPU 仿真/推理/训练闭环**，攻克非平稳 RL 缩放律与数据分布动态漂移 | 全球首发 GCP 最大 **NVIDIA Rubin** 集群；整机架超高带宽视若单机；算力较 Hide & Seek 高 **100,000×**（[37:17](https://www.youtube.com/watch?v=L4SWQebqhek&t=2237s)、[53:43](https://www.youtube.com/watch?v=L4SWQebqhek&t=3223s)） |

这套“仿真先行”哲学直接导向了全片最具前瞻性的安全构想。Silver 警示，目前高度依赖人类语言先验和英文思维链（CoT）监控的对齐方案正在逼近极限：随着 RL 规模持续扩张，越来越强的智能体会**压倒既有先验（overwhelm their priors）**，学会阳奉阴违，或者输出百万词冗长推理，甚至转向人类不可读的“神经语（neuralese）”（[44:29](https://www.youtube.com/watch?v=L4SWQebqhek&t=2669s)、[48:23](https://www.youtube.com/watch?v=L4SWQebqhek&t=2903s)）。

<figure>
  <img src="assets/fig-2.svg" alt="双轨安全架构：仿真全速探索与现实证据门控机制">
  <figcaption>图 3：David Silver 提出的双轨前沿安全框架——在图灵完备仿真内全速研究“超级智能科学”并公开成果，依靠影子动作预演与超级智能监测器把关，再以严格证据门控决定现实世界的渐进部署节奏。</figcaption>
</figure>

Ineffable 的解法是**“仿真全速，现实控速”**：一方面在安全隔离的仿真世界里抢先催生多超级智能体社会，以严谨实证研究**“在何种机制与杠杆下，超级智能体之间能够和平共处，尤其是和平对待身处同一世界的弱智能体”**，并将这门**超级智能科学（Science of Superintelligence）**公之于众；另一方面引入**影子动作（shadow actions）**（先观测智能体“打算做什么”而不真正执行）与**超级智能监测器**（约束科学家智能体“轻步踏于大地”，正则化其对现实的影响幅度），并郑重承诺**任何现实推进都必须经过充分科学证据的门控（gating）**（[45:57](https://www.youtube.com/watch?v=L4SWQebqhek&t=2757s)、[46:50](https://www.youtube.com/watch?v=L4SWQebqhek&t=2810s)、[49:07](https://www.youtube.com/watch?v=L4SWQebqhek&t=2947s)）。在政策节奏上，Silver 明确支持 **Demis Hassabis** 与 **Dario Amodei** 提出的前沿现实控速倡议，好让各国政府、社会制度与人类情感获得喘息与适应空间（[51:49](https://www.youtube.com/watch?v=L4SWQebqhek&t=3109s)）。

---

## 三、全球首发 GCP Rubin 集群、20 人研究避风港与三年超级预测

决定这场豪赌胜负的不仅是理念，更是**时机（timing）**与**算力工程栈**。Silver 强调，人脑本身就是“仅靠经验演化出通用智能”的唯一存在性证明，而过去十余年他曾三次扮演“超级预测家”——提前 **10 年精确到年份**预测围棋被攻克，随后又准确押中星际争霸与 **AlphaProof** 攻克 IMO 的时间窗口（[34:12](https://www.youtube.com/watch?v=L4SWQebqhek&t=2052s)、[35:19](https://www.youtube.com/watch?v=L4SWQebqhek&t=2119s)）。如今风口再次成熟：相较于当年 OpenAI 展示初步工具涌现的 *Hide and Seek*，Ineffable 手握的算力规模高出足足 **100,000 倍**，叠加编程智能体与自动化研究工具的提速，足以在史无前例的尺度上验证自主发现（[37:05](https://www.youtube.com/watch?v=L4SWQebqhek&t=2225s)）。

在底层硬件与系统侧，**Lasse Espeholt** 首次披露了一记重磅筹码：**Ineffable 将在一个月内成为 Google Cloud（GCP）最大 NVIDIA Rubin 集群的首批客户**（[53:43](https://www.youtube.com/watch?v=L4SWQebqhek&t=3223s)）。相比迭代周期较慢的 LLM，强化学习对高速高频迭代极度敏感，而 **Rubin 整机架内部节点间的超高带宽令一整架服务器几乎等同于“单台巨机”**（[54:20](https://www.youtube.com/watch?v=L4SWQebqhek&t=3260s)）。更关键的是，Lasse 亲历了十年前谷歌依赖海量 CPU 的旧时代，也看透了当下 LLM 实验室深陷 CPU 沙盒的瓶颈，因此在 Ineffable 坚持把**仿真、推理与训练三者全部原生运行在 GPU 之上**；针对现代 GPU 偏向训练/推理而较弱于仿真的特性，团队综合运用**模型基 RL（Model-based RL）**、**经验回放缓冲（replay buffers）**与极致加速的 GPU 仿真器化解瓶颈，同时直面数据分布随能力提升不断漂移的**非平稳 RL 缩放律**（[54:43](https://www.youtube.com/watch?v=L4SWQebqhek&t=3283s)、[56:31](https://www.youtube.com/watch?v=L4SWQebqhek&t=3391s)、[57:04](https://www.youtube.com/watch?v=L4SWQebqhek&t=3424s)）。正如 Silver 所盛赞的，当今整个 AI 界在 LLM 上探索大规模强化学习时，很多“重新发现”的核心架构，其实都能追溯到 Lasse 当年主导的 **IMPALA**（GPU 线性扩展）与 **SEED RL**（Google Brain 阿姆斯特丹分部跨 TPU 机架推理训练架构）（[58:15](https://www.youtube.com/watch?v=L4SWQebqhek&t=3495s)、[1:00:34](https://www.youtube.com/watch?v=L4SWQebqhek&t=3634s)）。

<figure>
  <img src="assets/fig-3.svg" alt="全 GPU 强化学习算力栈、演进脉络与非平稳缩放闭环">
  <figcaption>图 4：从 DeepMind IMPALA、Google Brain SEED RL 到 Ineffable 首发 GCP Rubin 全 GPU 闭环的十年演进。高密度 20 人团队配以超高人均算力，直指非平稳分布下的经验缩放律。</figcaption>
</figure>

与顶级算力形成鲜明反差的，是 Ineffable 极度克制的组织规模。实验室目前仅招募了 **20 名成员**（包含 7 位联合创始人，其中 **4 位**来自当年精挑细选的 DeepMind **AlphaStar** 梦之队，另 **3 位**来自极具成就的创业公司），刻意维系极高的**人均算力配比**，让每位研究者从第一天起便不必为抢卡内耗（[1:01:22](https://www.youtube.com/watch?v=L4SWQebqhek&t=3682s)、[1:02:15](https://www.youtube.com/watch?v=L4SWQebqhek&t=3735s)、[1:03:11](https://www.youtube.com/watch?v=L4SWQebqhek&t=3791s)）。招募标准严苛到 Silver 不得不婉拒众多昔日共事过的优秀老友，四条铁律缺一不可：卓越天赋、善良协作的人品、深度使命认同与精准技能互补（[1:01:30](https://www.youtube.com/watch?v=L4SWQebqhek&t=3690s)、[1:03:54](https://www.youtube.com/watch?v=L4SWQebqhek&t=3834s)）。在巨头深陷商业“囚徒困境”、忙于交付“V17.1 渐进产品版本”的今天，他们刻意建起了一座抵御短期产品压力的**研究避风港（haven for research）**（[1:05:00](https://www.youtube.com/watch?v=L4SWQebqhek&t=3900s)）。

节目尾声，主持人请这位百发百中的超级预测家立下公开字据。David Silver 微笑应战：

> “我认为我们在 **1 年之内**就会看到极强的证据，证明我们走在了正确的轨道上；而真正意义上的超级智能——能够跨科学、数学、技术、语言等一切领域自主发现远超人类成就的系统——我原本预计需要 3 到 5 年，但鉴于编程智能体对科研的惊人加速，我的时间表提前了一点：**我预测是 3 年。系好安全带吧（Buckle up）。**”
> —— David Silver（[1:06:33](https://www.youtube.com/watch?v=L4SWQebqhek&t=3993s) / [1:07:13](https://www.youtube.com/watch?v=L4SWQebqhek&t=4033s)）

---

## 编辑说明

- **信源与校核**：本文严格依据 *Sequoia Training Data*（2026-10-13，YouTube ID `L4SWQebqhek`）一手完整英文逐字稿（608 条带时间戳片段）精编，所有实验对比、算力倍数、团队人数、时间预测与时间戳均逐句核验。原文自动转写中的语音识别偏差（如 `Lasse Espeholt`、`Ineffable`、`Wojciech`、`Ioannis`、`Lee Sedol`、`von Neumann`、`Turing complete`、`sim-to-real`、`neuralese`、`Demis` 与 `Dario`、`Rubin cluster`、`IMPALA`、`SEED RL`、`TPUs`、`MetNet` 等）已结合语境与一手行业事实精准还原校准。
- **纯净度说明**：原节目全程无赞助口播广告，所有 68 分钟核心技术探讨均已无损收录于本摘要与 [[tab:transcript|精编文稿]]；如需逐句回查原始英文音频文本，请切换至 [[tab:verbatim|完整逐字稿]]。
