# Max Jaderberg 做客 No Priors 全维度精编：走出湿实验物理时钟、击穿 30% 大鼠魔咒与 Isomorphic Labs 的 AI 制药复利引擎

> **原节目**：[No Priors — Powering AI-Driven Drug Discovery with President of Isomorphic Labs Max Jaderberg](https://www.youtube.com/watch?v=IiKf3BgBezE)（YouTube 原片，全长 `39 分钟`）
>
> **嘉宾**：Max Jaderberg（Isomorphic Labs 总裁兼创始团队成员，前 Google DeepMind 资深研究员）｜**主持**：Elad Gil（*No Priors* 联合主持人、Color 联合创始人兼首任 CEO、生物学博士）
>
> **原发布**：2026-11-12 ｜ **收录更新**：2026-12-31
>
> **阅读说明**：本文严格依据 39 分钟一手英文完整逐字稿按真实时间轴精编为六大章节，完整保留生物学博士出身的主持人与深度学习老将总裁之间的锋利交锋、数字证据、技术架构与商业边界，内置精确可点击 YouTube 时间戳与 3 张演播室现场实景照、3 张原创机制图解。核心提炼见 [[tab:digest|精华摘要]]，100% 原声英文实录见 [[tab:verbatim|完整逐字稿]]，关键人物与术语速查见 [[tab:glossary|人物与术语]]。

<figure>
  <img src="assets/cover.jpg" alt="No Priors 官方访谈封面：左侧为 Isomorphic Labs 总裁 Max Jaderberg 特写，右侧为 Isomorphic Labs 标识与“CAN AI CUT DRUG COST?”主题标语">
  <figcaption>图 1：<em>No Priors</em> 官方访谈封面——Isomorphic Labs 总裁 Max Jaderberg 在“AI 能否削减新药研发成本（CAN AI CUT DRUG COST?）”的醒目设问下，首次系统拆解公司从 AlphaFold 火种出发、迈向全流程硅基药物设计的底层逻辑。</figcaption>
</figure>

---

## 第一章 · 从牛津 AlexNet、DeepMind 游戏传奇到创立 Isomorphic Labs

*原视频时间轴：[00:44](https://www.youtube.com/watch?v=IiKf3BgBezE&t=44s) – [05:21](https://www.youtube.com/watch?v=IiKf3BgBezE&t=321s)*

### AlphaFold 最初的火种：为什么“攻克所有疾病”必须单独成军

节目的开篇直截了当（[00:44](https://www.youtube.com/watch?v=IiKf3BgBezE&t=44s)）：主持人 **Elad Gil** 向听众介绍了本期重磅嘉宾——**Isomorphic Labs** 总裁兼创始团队核心成员 **Max Jaderberg**。这家由 **Alphabet** 与众多投资方支持的前沿科技公司，立下了一个听起来近乎科幻却又关乎全人类命运的宏大目标——**“攻克所有疾病（solve all disease）”**（[00:52](https://www.youtube.com/watch?v=IiKf3BgBezE&t=52s)）。

Elad 指出，Isomorphic 堪称当下整个科技界最令人着迷的公司之一：Alphabet 作为主要股东与幕后推手，而曾在 DeepMind 主导多项里程碑模型突破的 **Demis Hassabis** 亲自参与了公司的孕育、筹建与如今的掌舵——更富戏剧性的是，Max 多年前就曾把自己的初创公司卖给 DeepMind 并一路晋升（[01:23](https://www.youtube.com/watch?v=IiKf3BgBezE&t=83s)、[01:38](https://www.youtube.com/watch?v=IiKf3BgBezE&t=98s)）。他随即抛出了第一个追问：**究竟是什么原动力，促使你从纯粹的机器学习世界转向人类健康，并投身创立 Isomorphic Labs？**

**Max Jaderberg（[01:55](https://www.youtube.com/watch?v=IiKf3BgBezE&t=115s)）：** 在成为 Isomorphic Labs 创始团队的一员之前，我在 DeepMind 待了很长一段时间。我个人早期主要深耕生成式模型（generative models）、语言模型、深度强化学习（deep reinforcement learning），以及所有那些盛大的博弈挑战难题——像 **AlphaGo**、**AlphaStar** 这类项目都是我的拿手好戏。

Max 把时钟拨回 **2018 至 2019 年**（[02:11](https://www.youtube.com/watch?v=IiKf3BgBezE&t=131s)）。在今天大语言模型家喻户晓的背景下，人们很容易遗忘当年 AI 领域的处境：那时他们攻克围棋、星际争霸等所谓“不可能的问题”，很大程度上甚至是在**“向全世界证明 AI 真的是一回事”**（[02:27](https://www.youtube.com/watch?v=IiKf3BgBezE&t=147s)）。但正是在亲手系统性地攻克这一系列高难度游戏挑战的过程中，Max 内心浮现出一个挥之不去的拷问：

> “对我个人而言，事情发展到了这样一个节点：好吧，诚然我们还没有实现 AGI，但我们在深度学习和强化学习领域显然已经拥有了一套惊人的技术武器。那么，**我们真正应该把这些东西聚焦到哪些问题上？**”（[02:31](https://www.youtube.com/watch?v=IiKf3BgBezE&t=151s)）

当时，Max 在思考这个问题，Demis Hassabis 同样在思考这个问题。恰在此时，DeepMind 内部浮现出了 **AlphaFold** 最初的突破火种（first embers）（[02:59](https://www.youtube.com/watch?v=IiKf3BgBezE&t=179s)）。在两人眼中，AlphaFold 绝非仅仅是一项蛋白质折叠的学术成果，而是历史上**首个强有力的概念验证（proof of concept）**：它首次证明，**一个深度学习模型完全有能力在真正有意义的生物学空间中实现泛化（generalize）**（[03:08](https://www.youtube.com/watch?v=IiKf3BgBezE&t=188s)）。

这份实打实的证据点燃了他们的信念——彻底改写人类看待健康的方式、向攻克所有疾病发起总攻的时刻终于到了。但 Max 与 Demis 清醒地意识到，这绝非某大厂内部一个附属研究小组就能撬动的任务：它需要极其庞大的投入、**完全独立的公司实体、专属的跨学科融合文化、汇集迥异学科的顶尖人才，以及能够极速狂奔的组织敏捷度**（[03:37](https://www.youtube.com/watch?v=IiKf3BgBezE&t=217s)）。于是，大约在 **2021 年**，Isomorphic Labs 正式破壳而出（[03:44](https://www.youtube.com/watch?v=IiKf3BgBezE&t=224s)）。

### 从牛津“误打误撞”遇见 AlexNet，到找 Demis 要天使轮却被反问“来解决 AGI 吗”

Elad 对 Max 早期的深度学习经历颇为好奇：早在绝大多数人尚未意识到 AI 历史级重要性的 **2014 年**，Max 就已经把自己创办的公司卖给了 DeepMind，这段超前十年的旅程究竟是如何开启的？（[03:49](https://www.youtube.com/watch?v=IiKf3BgBezE&t=229s)）

Max 笑着回忆了一段充满时代转折戏剧性的往事（[04:07](https://www.youtube.com/watch?v=IiKf3BgBezE&t=247s)）：他原本是工程背景出身，几乎是“阴差阳错”在**牛津大学（Oxford）**读起了计算机视觉博士，而入学的时间点恰好踩在深度学习爆发的奇点前夜——**AlexNet（2012 年）诞生之前**（[04:19](https://www.youtube.com/watch?v=IiKf3BgBezE&t=259s)）。

当 2012 年 AlexNet 横空出世、用卷积神经网络碾压传统视觉算法时，Max 眼前一亮，脱口而出“哇，这太酷了”（[04:26](https://www.youtube.com/watch?v=IiKf3BgBezE&t=266s)）。他清楚地记得自己专程与深度学习先驱 **Yann LeCun** 交流探讨卷积神经网络（Convolutional Neural Networks），随后下定决心将这套方法论全面引入牛津团队主攻的核心计算机视觉课题（[04:30](https://www.youtube.com/watch?v=IiKf3BgBezE&t=270s)）。这波果断转向迅速结出硕果：他们团队一举开发出一整套前沿方法，拿下了 **2014 年 ImageNet 冠军网络**，在物体识别（object recognition）与文本检测（text detection）等核心任务上摘得桂冠（[04:48](https://www.youtube.com/watch?v=IiKf3BgBezE&t=288s)）。

顶着世界冠军光环，Max 顺势创办了一家主打**“计算机视觉即服务（computer vision as a service）”**的初创公司并四处筹措融资（[04:55](https://www.youtube.com/watch?v=IiKf3BgBezE&t=295s)）。巧合的是，那段时间 Demis Hassabis 刚刚把 DeepMind 出售给 Google，成为伦敦科技圈最具号召力的人物。于是正在找钱的 Max 很快敲开了 Demis 的门，开口请求对方投一笔天使投资（[05:06](https://www.youtube.com/watch?v=IiKf3BgBezE&t=306s)）。接下来那段对话直接改写了他的人生轨迹：

**Demis Hassabis（Max 转述，[05:06](https://www.youtube.com/watch?v=IiKf3BgBezE&t=306s)）：** “嗯，你为什么不干脆来 DeepMind 一起解决 AGI 呢？”

**Max Jaderberg（[05:16](https://www.youtube.com/watch?v=IiKf3BgBezE&t=316s)）：** 当时我的第一反应是——“**什么是 AGI？**”

就这样，带着满脑子问号，Max 在 2014 年将公司并入 DeepMind，踏上了从通用人工智能到 AI 制药的十年长征。

---

## 第二章 · 制药业的“反摩尔定律”悖论与 AI 复利飞轮

*原视频时间轴：[05:23](https://www.youtube.com/watch?v=IiKf3BgBezE&t=323s) – [11:38](https://www.youtube.com/watch?v=IiKf3BgBezE&t=698s)*

### 论文暴涨 20 倍、成本涨到 15 亿美元，为何新药获批数纹丝不动？

谈话迅速切入生物医药产业最深重的结构性困局。Elad 亮出一组他在过去反复画图验证过的触目惊心的行业数据（[05:34](https://www.youtube.com/watch?v=IiKf3BgBezE&t=334s)）：

- **科学知识井喷**：相关学术论文数量呈指数级爆炸，研究数据规模在同一时期暴涨了 **10 到 20 倍**（[05:50](https://www.youtube.com/watch?v=IiKf3BgBezE&t=350s)）；
- **药物模态大爆发**：人类可用于治病的分子工具箱空前丰富，从传统小分子拓展到抗体药物、蛋白质、多肽（peptides）等全新模态（[05:52](https://www.youtube.com/watch?v=IiKf3BgBezE&t=352s)）；
- **所有经济指标却全面恶化**：研发一款新药的平均成本从过去的**几亿美元**飙升至 **15 亿美元**，研发周期从 **8 至 9 年** 拉长至 **15 年**（[06:04](https://www.youtube.com/watch?v=IiKf3BgBezE&t=364s)、[06:09](https://www.youtube.com/watch?v=IiKf3BgBezE&t=369s)）；
- **最终产出原地踏步**：尽管投入与知识全面膨胀，**全球每年获批的新药数量却几乎持平（roughly flat）**（[05:38](https://www.youtube.com/watch?v=IiKf3BgBezE&t=338s)）。

Elad 追问：“为什么其他一切维度都在突飞猛进，新药产出却如此停滞？”（[06:19](https://www.youtube.com/watch?v=IiKf3BgBezE&t=379s)）

Max 感叹道，眼看着制药越来越难、越来越贵、耗时越来越长确实令人疯狂（[06:23](https://www.youtube.com/watch?v=IiKf3BgBezE&t=383s)）。在他看来，背后最核心的科学症结其实非常底层——**整个人类物种与整个制药工业，从古至今造药的方式本质上一直是一个高度依赖经验试错（empirical trial and error）的过程**（[06:37](https://www.youtube.com/watch?v=IiKf3BgBezE&t=397s)）：

1. **百年前的“纯靠撞大运”**：大约一百年前，人类发现药物靠的是纯粹的偶然——无意间撞见某种天然物质会产生某种生理效应，于是便拿来沿用（[06:52](https://www.youtube.com/watch?v=IiKf3BgBezE&t=412s)）。正如 Elad 插话提到的**阿司匹林（aspirin）**，Max 随即补充上**对乙酰氨基酚（paracetamol / 扑热息痛）**——这两款国民神药被人类使用了漫长岁月，我们却根本不知道它们究竟是如何起效的（[07:16](https://www.youtube.com/watch?v=IiKf3BgBezE&t=436s)、[07:19](https://www.youtube.com/watch?v=IiKf3BgBezE&t=439s)）。
2. **今天的“高成本经验循环”**：尽管现代制药显得精致了许多，行业绝大多数新药依然遵循古老范式——先提出一个关于疾病机理的假设，再猜测一个可能有效的分子设计，接着必须**在物理世界中把它合成出来、放进真实实验里测试**，再如此往复迭代（[07:21](https://www.youtube.com/watch?v=IiKf3BgBezE&t=441s)）。这个循环极其缓慢，而且很难从中提取干净的信号。
3. **超高维混沌细胞 × 组合爆炸分子空间**：Max 点破了经验试错法的数学绝境——生物学空间浩瀚无垠，**单个细胞本身就是一个极其庞大、复杂、混沌的超高维系统**（[07:52](https://www.youtube.com/watch?v=IiKf3BgBezE&t=472s)）；与此同时，无论是小分子、抗体还是多肽，分子设计同样是超高维对象，面临**组合爆炸级别（combinatorially large）**的搜索空间（[07:57](https://www.youtube.com/watch?v=IiKf3BgBezE&t=477s)）。
4. **低垂果实摘尽后的复杂度墙**：当人类手中唯一的工具只是经验性的筛选与试错时，有限的时间和资金注定了我们只能找到复杂度有限的解（[08:16](https://www.youtube.com/watch?v=IiKf3BgBezE&t=496s)）。过去几十年里，经验方法能够触及的**“低垂果实（low-hanging fruit）”已经基本被摘光了**；当攻克剩余疾病所需的复杂度不断向上攀升，传统经验试错便彻底力不从心（[08:27](https://www.youtube.com/watch?v=IiKf3BgBezE&t=507s)）。

### 四十年难出新巨头的商业密码：从“一靶一孤岛”到 AI 研发规模经济

听完科学层面的诊断，Elad 从产业史与组织演化的视角抛出了一个犀利挑战（[08:49](https://www.youtube.com/watch?v=IiKf3BgBezE&t=529s)）：纵观所有传统行业，行业越老，运转往往越慢，官僚主义与监管俘获（regulatory capture）越重——就像特斯拉出现之前的汽车工业一样。他举出一个惊人的资本市场事实：

**Elad Gil（[09:01](https://www.youtube.com/watch?v=IiKf3BgBezE&t=541s)）：** 剔除几乎算是新冠疫情“意外产物”的 Moderna 之外，上一次诞生市值超过 **500 亿美元**（数百亿美元级别）的生物制药公司，还要追溯到 **1980 年代** 的 **Regeneron（再生元）**、**Vertex（福泰制药）** 与 **Amgen（安进）**。也就是说，将近 **40 年** 来，我们没再造出一家全新的百亿级大药企。这当中有多少是监管、官僚体制与行业老化的锅？

Max 坦承保持极速创新文化固然至关重要，但他迅速将问题拉回一个更深刻的经济学本质——**制药研发究竟靠什么产生规模经济（economies of scale）？**（[09:57](https://www.youtube.com/watch?v=IiKf3BgBezE&t=597s)）

**Max Jaderberg（[10:04](https://www.youtube.com/watch?v=IiKf3BgBezE&t=604s)）：** 假设你是一家药企或生物科技公司，押注某个特定药物靶点、全力以赴造出一款药。**你从这个项目中学到的东西，有多少能够帮你把下一款药做得快得多？又把再下一款药做得更快？** 如果你能实现这种经验随时间推移的**复利式沉淀（compounding of learnings）**，你就能获得规模优势，建成一家真正伟大而庞大的公司。

然而，传统制药业的残酷真相在于，它把每一款新药都当成一个**彼此割裂、量身定制的前沿科研孤岛（segmented, bespoke frontier science project）**来攻关（[10:30](https://www.youtube.com/watch?v=IiKf3BgBezE&t=630s)）。团队在某个项目上耗尽心血学到了海量知识，但能够无缝迁移到下一个项目的却寥寥无几。

这正是 AI 与机器学习改写产业底层逻辑的历史拐点：

> “如果底层有一套 AI 平台在驱动所有药物管线，它能够把每一个项目中的探索经验全部吸收、消化并转化为对疾病生物学和精密分子工程的核心基础认知——那么**你攻克的药物越多，底层平台就越强，研发便首次有望收获复利式的加速改善**。”（[10:51](https://www.youtube.com/watch?v=IiKf3BgBezE&t=651s)）

Elad 立刻产生共鸣：基础模型时代最令人震撼的特性，正是**随规模扩张而涌现的泛化能力（generalizability with scale）**——在足够规模和深思熟虑的架构下，过去彼此割裂的定制化生物学难题同样有望走向统一泛化（[11:19](https://www.youtube.com/watch?v=IiKf3BgBezE&t=679s)）。

<figure>
  <img src="assets/fig-1.svg" alt="制药范式跃迁：传统经验试错与 Isomorphic AI 复利引擎对比">
  <figcaption>图 2：范式跃迁架构——左侧展现传统经验试错陷入“周期拉长至 15 年、成本涨至 15 亿美元、靶点各自为战”的反摩尔定律困局；右侧展现 Isomorphic Labs 以通用药物设计引擎为核心，让主动数据生成、模拟推理进化与多管线实战形成跨疾病复利飞轮。</figcaption>
</figure>

---

## 第三章 · “1:5”跨学科天才矩阵与“走出物理世界”的实验精度虚线

*原视频时间轴：[11:49](https://www.youtube.com/watch?v=IiKf3BgBezE&t=709s) – [17:13](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1033s)*

### 市场上不存在“AI 制药世界专家”：如何用 1:5 攻坚组杜绝“虚假指标”

既然并非史上首家尝试用 AI 变革新药发现的公司，Isomorphic Labs 在人才结构与组织协同上究竟有何独门秘诀？Elad 注意到 Isomorphic 汇聚了一批背景极度迥异的顶尖人才共同奔赴同一目标，追问他们到底在招什么样的人（[11:49](https://www.youtube.com/watch?v=IiKf3BgBezE&t=709s)）。

Max 给出了一个极度务实、甚至颠覆不少创业者常规招聘思路的答案（[12:03](https://www.youtube.com/watch?v=IiKf3BgBezE&t=723s)）：前沿 AI 与药物发现、化学、生物学的深度碰撞才刚刚起步没多久——**“你根本不可能跑到市场上说‘我要招聘全球最顶尖的 AI 制药专家’，因为这样的人基本上还不存在；即便存在，他们用的也不是我们的模型，而是别的技术路线。”**（[12:14](https://www.youtube.com/watch?v=IiKf3BgBezE&t=734s)）

因此，Isomorphic 采用的是**“两端极致招聘 ＋ 内部文化熔炉”**战略（[12:25](https://www.youtube.com/watch?v=IiKf3BgBezE&t=745s)）：
- **一端只招最顶级的纯 AI / 深度学习人才**：他们甚至可以完全没有生命科学、生物或化学背景，但内心渴望看到自己的深度学习研究转化为造福全人类的真实成果；
- **另一端招最顶尖的纯生物与化学核心专家**：他们此前可能极少接触前沿 AI，但对成药科学与实验细节拥有深厚直觉；
- **内部融合孵化**：公司倾注大量心力构建开放协作文化，让两拨人每天深度对话、互相学习，最终在**内部自然涌现出一批真正的跨学科专家级科学家（cross-disciplinary expert scientists）**（[12:48](https://www.youtube.com/watch?v=IiKf3BgBezE&t=768s)）。

Elad 随即分享了一段自己的切身实战经验来对标比例（[13:01](https://www.youtube.com/watch?v=IiKf3BgBezE&t=781s)）：十多年前他创办基因科技公司 **Color** 并担任前两年 CEO（此后交由联合创始人执掌至今），当时他们将机器学习与数据科学应用于基因组学管线，摸索出的高效团队配比大约是 **5 名机器学习人员配 1 名传统领域科研科学家**。他问 Max：今天的 Isomorphic，一个最优攻坚小组（pod）里不同学科的人数配比大概是多少？

**Max Jaderberg（[13:30](https://www.youtube.com/watch?v=IiKf3BgBezE&t=810s)）：** 对于我们那些核心的 AI“超能力”建模项目而言，这个比例其实非常接近！团队主力是核心建模人员、工程师和 AI 科学家，同时必须配备几位关键的领域专家——他们真正理解具体应用场景、数据的微妙陷阱以及每个指标背后的真实含义，**确保我们绝不去追逐“虚假指标（smoke metrics）”**，保证模型优化的每一项指标都能真正转化为造出好药的能力。所以你说的 **1 比 5（one in five）** 的比例，与我们核心团队的形态高度共鸣（[13:53](https://www.youtube.com/watch?v=IiKf3BgBezE&t=833s)）。

当 Elad 顺势问及当前最急迫的招聘岗位时，Max 清晰亮出了公司研发的两大核心支柱（[14:09](https://www.youtube.com/watch?v=IiKf3BgBezE&t=849s)）：
1. **核心模拟模型（Core Simulation Models）**：即超越 AlphaFold 的 **“AlphaFold++”** 级生物物理与分子世界模拟引擎；
2. **核心推理模型（Core Reasoning Models）**：将当下最前沿的闭源及开源推理大模型深度适配到复杂药物研发决策空间中。

<figure>
  <img src="assets/studio-1.jpg" alt="No Priors 演播室实景：Max Jaderberg 身着深灰色休闲衬衫内搭白 T 恤，在木质竖格栅墙与绿植背景前面对动圈麦克风抬手阐释核心观点">
  <figcaption>图 3：<em>No Priors</em> 演播室实景——Max Jaderberg 阐释 Isomorphic Labs 的组织密码与技术北极星：与其在市场上寻找不存在的“现成复合大师”，不如以 1:5 的黄金配比让纯 AI 建模专家与生化学家深度碰撞，严守真实成药价值、杜绝“虚假指标”。</figcaption>
</figure>

### 北极星：“彻底走出物理世界”与排行榜上的“实验精度虚线”

接下来，Elad 抛出了判断一家 AI 制药公司技术基因的试金石问题：**“你们自己建湿实验室吗？你们运行自动移液机器人（robots that do pipetting）吗？你们的整体路径到底是什么？”**（[14:34](https://www.youtube.com/watch?v=IiKf3BgBezE&t=874s)）

Max 没有绕圈子，直接亮出了 Isomorphic 核心 AI 团队的终极北极星（North Star）——一句听起来极其激进、却充满工程第一性原理美感的宣言（[14:48](https://www.youtube.com/watch?v=IiKf3BgBezE&t=888s)）：

> “我们真正想实现的北极星目标是：**如何把全部的药物发现、药物设计以及对疾病生物学的理解，统统搬到计算机上？换句话说，我们究竟怎样才能彻底走出物理现实世界（get out of the real world）？**”（[15:07](https://www.youtube.com/watch?v=IiKf3BgBezE&t=907s)）

他并不否认行业里许多人正在打造极其高效的物理世界接口，试图在现实实验室里疯狂提速迭代——“那很棒，也很有互补性。”但 Max 冷静指出：**制药业最根本的时间瓶颈和成本瓶颈，恰恰在于合成真实的原子（synthesizing real atoms），并把它们放到真实实验和检测中去试错。**（[15:21](https://www.youtube.com/watch?v=IiKf3BgBezE&t=921s)）纵观人类其他几乎所有工程门类——从建筑、航空到芯片设计——历史性的跃迁都源于全面迁入**计算机辅助设计（CAD）**时代，由此彻底改写了人类能够设计与制造的复杂度上限，而生物制药正站在同样的前夜（[15:33](https://www.youtube.com/watch?v=IiKf3BgBezE&t=933s)）。

那么，怎么判断一个计算模拟模型（simulation models / world models）何时真正成熟到可以替代物理实验？Max 首次披露了 Isomorphic 内部一项极具仪式感的工程机制——**“实验精度虚线（dotted line of experimental accuracy）”**（[16:45](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1005s)）：

- **AlphaFold 的标杆效应**：AlphaFold 解决的是蛋白质结构及相互作用预测。过去要想解析一个蛋白结构，科学家必须老老实实去做 **X 射线晶体学（X-ray crystallography）**，动辄耗费**数月甚至数年**；一旦预测模型跨过实用门槛，你就再也不必走进湿实验室苦等，直接省下数以月计、年计的宝贵时间（[16:07](https://www.youtube.com/watch?v=IiKf3BgBezE&t=967s)）。
- **逐一击穿各项科学难题的虚线**：药物发现由无数个极难的科学问题和工程问题拼接而成。在 Isomorphic 内部，针对团队正在打造的每一项 AI“超能力（superpowers）”，**所有内部排行榜（leaderboards）上都画有一条虚线，代表着“实验精度（experimental accuracy）”**（[16:45](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1005s)）。
- **越线即跃迁**：只要模型尚未跨过虚线，团队就全力冲刺；**一旦模型跨过实验精度虚线，你就不再需要频繁回到现实世界试错**——研发人员可以在计算机上完成海量分子设计与高速推演。等到最终真正踏入物理世界合成候选分子、检验科学假设时，**成功概率会比传统方式高出一个量级**，现实世界的周转轮次（turns of the real world）大幅锐减，原本无解的顽疾也随之迎刃而解（[17:01](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1021s)）。

---

## 第四章 · 拆解 14.5 亿美元临床黑洞、30% 大鼠魔咒与硅基闭环之辩

*原视频时间轴：[17:19](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1039s) – [26:13](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1573s)*

### 15 亿美元账单的真相：为何临床阶段才是真正吞金的失败黑洞？

听完“走出物理世界”的蓝图，作为资深生物科技投资人与生物学博士的 Elad 立刻抛出了一记直击痛点的算账式拷问（[17:19](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1039s)）：

**Elad Gil（[17:25](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1045s)）：** 我们看一看整个新药开发的账本——全流程大约 **15 年**，花费 **15 亿美元**。按我的粗略拆解，早期小分子发现、体外实验、组织培养加上小鼠实验，大概只花 **2 到 3 年**、**5,000 万美元** 左右这个量级；而剩下的 **14.5 亿美元** 和整整 **12 年**，全花在了一期、二期、三期临床试验和安全性验证上。那问题来了：**临床那一大块，你觉得究竟有多少真的能装进计算机里？**

面对这个质疑所有 AI 制药公司的终极考题，Max 给出了极其清晰的经济学归因（[17:51](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1071s)）：早期发现找到候选分子后，先要花约 **1 年** 做临床前动物安评实验，随后进入不断加码的 I 期、II 期、III 期临床。但人们往往忽略了一个决定性的分母效应——**单药均摊成本之所以高达 15 亿美元，并不是因为成功的那一款药本身花了这么多，而是因为绝大部分候选药物都死在了半路上，尤其是惨烈地失败在临床阶段！**（[18:12](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1092s)）

为什么药物偏偏到了昂贵的临床阶段才接二连三爆雷？Max 一针见血地指出：**不是因为临床本身凭空制造了问题，而是因为我们在把药喂进真实患者嘴里之前，根本“看不见”这些问题**（[18:27](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1107s)）。直到真刀真枪（the rubber meets the road）上了人体，研发团队才追悔莫及地撞上三类致命隐患：
1. **未曾预见的毒性（unaccounted toxicity）**：动物实验里没看出来，进人体却出现不可接受的毒副反应；
2. **脱靶效应（off-target effects）**：分子确实击中了预设靶点，但同时误伤了体内另一个蛋白，引发严重负面后果（[18:27](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1107s)）；
3. **靶点生物学机制毒性（on-target toxicity）**：分子精准命中了靶点，甚至真的干预了疾病，但调控该靶点本身在人体生理网络中就带有极强的负面副作用（[18:53](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1133s)）。

因此，AI 改变 14.5 亿美元临床成本的最大杠杆，不是跳过临床试验，而是**在进入患者之前就拥有压倒性的前置认知**——真正建模疾病生物学、细胞如何运转、药物体内全身效应与人体毒理，而**绝不仅仅是建模“哪个分子结合哪个靶点”**（[19:10](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1150s)、[19:25](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1165s)）。

### 拒绝“被动历史偏斜数据”：5 年踩坑换来的主动数据缩放定律

Elad 紧咬不放：“既然要建模细胞、疾病和人体副作用，那**训练这些模型的数据到底从哪来？**”（[19:31](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1171s)）

Max 透露，Isomorphic 拥有一套“极其全面、近乎疯狂（ridiculously comprehensive）”的数据战略（[19:33](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1173s)）。回顾过去 **5 年** 最核心的认知迭代，就是深刻意识到**绝不能仅仅指望现有的公开库或药企历史数据库，而必须自己主动去生成数据**（[19:48](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1188s)）：

- **历史数据库的隐蔽陷阱**：无论是公开学术库还是大药企几十年攒下的内部数据，本质上都是“过去做药活动顺带留下的被动副产品（byproduct of passive data collection）”（[19:54](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1194s)）。它们在化学空间与生物空间中存在极其严重的分布偏斜（very, very biased），如果你追求的是能够跨疾病、跨靶点泛化的通用药物发现引擎，这类偏斜数据往往帮不上大忙（[20:12](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1212s)）。
- **主动生成撬动 Scaling Laws**：一旦按照模型泛化所需的科学分布主动生成专有数据，Isomorphic 已经在内部清晰观测到了**极为惊人的数据缩放定律（really, really amazing data scaling laws）**（[20:25](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1225s)）。

### 戳破 50 年“大鼠 30% 预测魔咒”：类器官、器官芯片与 AI 联手直测人体毒理

说到数据转化，拥有癌症与神经科学博士背景的 Elad 忍不住大倒苦水，抛出生物医药界最扎心的经典段子（[20:36](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1236s)）：**“在癌症研究领域，我们已经在小鼠身上治愈癌症几百次了，可那些分子一放到人身上就完全不管用！”** 既然动物模型输出的数据相对于人体生物学常常就是错的，临床毒性数据又只能靠人体试验产生，你们怎么破这个死循环？

Max 深有同感地笑着回应“听起来你切身吃过不少苦头”，随即甩出一记令在场所有听众震动的行业真相（[21:02](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1262s)）：

> “想想监管机构目前要求的毒理金标准——你必须在大鼠和其他动物身上证明你的分子没有毒性。可即便药物在大鼠身上全部过关、顺利获批推进，进入人体后依然经常表现出毒性。为什么？**因为大鼠归根结底不是人！大鼠实验对人体临床毒性的预测准确率，无论看哪篇研究，大约都只有 30% 左右。**”（[21:24](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1284s)）

他随即用 AI 工程师的冷幽默补上一刀：“**要是我的哪位 AI 科学家或工程师跑来跟我说，‘老板，我们搞出了一个超牛的模型，预测率足足有 30%！’你肯定会回他：‘呃，要不咱再努把力吧？’**”（[21:36](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1296s)）

过去 **50 到 70 年**，动物模型只是人类别无选择下的替代代理（proxy），但今天到了“彻底忘掉动物、重构人体临床毒性预测终点”的时刻（[21:59](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1319s)）。Max 勾勒出了 Isomorphic 破局人体毒理的三位一体路线（[22:05](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1325s)）：
1. **易测量的高通量体外实验终点（in vitro endpoints）**；
2. **前沿微生理实验技术**：如**类器官（organoids）**、**器官芯片（organs-on-a-chip）**与**合成人体组织（synthetic human tissues）**，在实验室里微缩还原真实人体器官的微环境（[22:16](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1336s)）；
3. **AI 预测模型深度融合**：尽管历史上真实人类临床试验的总数有限、数据不算庞大，但借助上述新型实验信号与现代机器学习方法，直接对真实人体临床毒性进行建模已成为充满希望的前沿突破口（[22:39](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1359s)）。

<figure>
  <img src="assets/fig-2.svg" alt="新药临床成本黑洞、30% 大鼠毒性魔咒与实验精度虚线机制">
  <figcaption>图 4：成本拆解与硅基破局机制——上半部分揭示 15 亿美元中 96.7% 沉没于临床高淘汰率及大鼠仅 ~30% 预测力的死结；下半部分呈现 Isomorphic 内部“实验精度虚线”如何把物理试错转为硅基高频推演。</figcaption>
</figure>

### 迎战“Anthropic 湿实验室”路线：为什么自动化机器人终究撞上物理法则？

紧接着，Elad 切入了两个极其现实的运营与路线对比问题：第一，生物外包机构 **CRO（合同研发外包组织）** 的输出质量向来参差不齐，Isomorphic 究竟哪些环节坚持自建、哪些依赖外部？（[22:49](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1369s)）第二，**Anthropic 近期宣布在旧金山筹建湿实验室**，外界从公开论文揣测他们似乎在打造某种自动化机器人闭环——写代码可以瞬间测试拿反馈，生物实验却动辄干等 **3 周** 才能出结果，Isomorphic 如何看待“用机器人加速物理闭环”这条路线？（[23:57](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1437s)）

关于“自建 vs 合作”，Max 的边界划得干净利落（[23:13](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1393s)）：
- **绝对核心 100% 自研自持**：药物设计引擎、全部 AI 模型全部内部自主研发，并且牢牢自主拥有（owning）为模型生成的专有数据资产；
- **长尾实验联动全世界**：生物实验平台极度复杂且长尾，全球有大批极具创造力的实验团队，因此实验侧他们采取“借力全世界”的开放姿态——结合内部能力、精选 CRO 以及各类前沿实验平台公司，共同源源不断为模型输送高质量数据（[23:40](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1420s)）。

而针对以 Anthropic 湿实验室为代表的自动化闭环热潮，Max 展现了极其清醒的物理直觉（[24:44](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1484s)）：他完全认可自动化与机器人实验室进步神速，Isomorphic 自身也早已与这类自动化实验室合作了很长时间，全行业都应该继续压低现实实验的周转时间；**但仅仅把实验台换成机械臂，最终必然一头撞上无法改写的自然物理法则（finite laws of physics）**：

> “合成一个分子需要多久？到了一定程度，**你只能老老实实等着那个化学反应发生**，反应需要多久就得等那么久。培养一批细胞需要多久？到了一定程度，**你只能苦等好几天让细胞长到合适的状态**，才能把药物加进去测试……所以我根本上还是想走出物理世界，把循环全力推进计算机内（in silico）——**我们进入现实世界应当是为了验证（validate），而不必是为了学习和试错（learn and iterate）**！”（[25:19](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1519s)、[25:57](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1557s)）

他最后补充得极其审慎：因为最终要提出全新科学假设并把药物送入人体，人类**永远必须回到现实世界进行有效性及安全性验证**，绝不能跳过实景把关；真正的胜负手在于——你到底能把为了“摸索与迭代”而踏入物理世界的次数压缩掉多少（[26:03](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1563s)）。

---

## 第五章 · “不卖 Token”的双轨商业、直击 RAS 根节点与多药向量疗法

*原视频时间轴：[26:21](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1581s) – [31:03](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1863s)*

### 不卖软件、不卖 Token：自研管线与破解药企 20 年僵局的双轨打法

既然手握如此强悍的底层药物设计引擎，Isomorphic Labs 究竟打算怎么赚钱？是当卖铲子的 AI 软件商，还是亲自下场做药？Elad 追问他们在“与大药企合作”和“开发自有新药”之间如何权衡（[26:21](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1581s)）。

Max 的回答斩钉截铁，划清了与常规 AI SaaS / API 公司的根本界线（[26:26](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1586s)）：

> “我们在内部自主打造 AI 药物设计引擎，但**我们绝不出售模型，不对外授权模型，也不像大模型厂商那样按 Token 售卖调用量**。我们在内部直接用这套引擎来造药。”（[26:28](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1588s)）

具体落地上，Isomorphic 运转着清晰的两条轨道（[26:37](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1597s)）：
1. **全资自有内部管线（Internal Pipeline）**：完全由 Isomorphic 自主出资、自主研发并享有全部权益的新药研发项目；
2. **顶级药企与生物科技合作管线**：与全球顶尖药企及 Biotech 团队联手攻关。Max 特别强调这类合作的独特魅力——合作方团队往往在特定疾病领域积淀了极深洞察，他们捧到 Isomorphic 门前的通常是**全行业最难啃的硬骨头，甚至是他们自己苦攻了 10 年、20 年却进展寥寥的僵局靶点**；而借助 Isomorphic 的药物设计引擎，双方联手往往能迅速撕开巨大突破口（[26:48](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1608s)）。

### 通用引擎 × 聚焦“根节点”：从肿瘤、免疫到 RAS 抑制剂的启示

Elad 追问 Isomorphic 内部管线具体锁定了哪些疾病赛道（[27:19](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1639s)）。Max 表示，最令团队自豪的是底层引擎本身具备高度通用性——**不限疾病领域（disease-area agnostic）、不限靶点类别（target-class agnostic）、不限药物模态（modality agnostic）**，能够跨越多重分子模态发力（[27:29](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1649s)）。而在自有管线的战略聚焦上，目前主要锁定**肿瘤（癌症，oncology）、免疫学（immunology）与炎症（inflammation）**三大密切相关的核心战区（[27:23](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1643s)）。

谈及立项哲学，Max 提出了一个极具战略美感的概念——**直击“根节点难题（root node problems）”**（[27:51](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1671s)）：癌症虽然在临床上呈现出极度复杂和长尾的异质性，在每位患者身上千变万化，但底层依然存在少数贯穿大量癌种的**核心驱动机制**；一旦攻克一个“根节点”，就可能同时造福多个下游适应症的海量患者。

他随即举出一个今年刚刚轰动全球肿瘤学界的鲜活范例（[28:30](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1710s)）：生物科技公司 **Revolution Medicines** 研发的泛 RAS / KRAS 抑制剂 **daraxonrasib**，在大型癌症学术会议上赢得了**全场起立鼓掌（standing ovation）**，因为它大幅改善了素有“癌王”之称的晚期**胰腺癌（pancreatic cancer）**患者的生存状况。Elad 当即附和：**RAS 通路**在癌症文献里已经频频现身了足足 **30 年**（[28:54](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1734s)）。Max 点头感叹，像 RAS 这类根节点之所以拖延三十年才见曙光，一方面是从药物发现与分子设计角度**极度棘手（devilishly hard）**且它本身肩负正常生理功能，难以精准拿捏调控尺度；另一方面则是癌症最狡猾的特性——**肿瘤突变速度极快，你以为找到了解药，临床上肿瘤转眼就绕着你的单药进化出耐药突变**（[29:05](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1745s)）。

<figure>
  <img src="assets/studio-2.jpg" alt="No Priors 演播室实景：Max Jaderberg 微笑着双手比划阐述多药协同与分子精准工程化构想">
  <figcaption>图 5：<em>No Priors</em> 演播室实景——谈及多药鸡尾酒疗法与精准分子工程时，Max Jaderberg 神情振奋地比划说明：并非医学界不愿联用多药压制肿瘤突变，而是传统分子不够纯净、叠加即生肝毒互斥，这恰是 AI 精密工程的大好舞台。</figcaption>
</figure>

### 为什么癌症难以像艾滋病一样用“鸡尾酒疗法”？答案在分子的纯净度

“肿瘤突变逃逸”立刻触发了 Elad 敏锐的医学联想（[29:27](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1767s)）：这和人类当年攻克 **HIV / 艾滋病** 的历史如出一辙！单一抗病毒药总是很快被病毒突变击穿，直到医学界祭出**多药鸡尾酒疗法（cocktail of drugs）**才真正锁死了艾滋病。同样地，实体肿瘤内部往往同时并存一整片突变谱系（spectrum of mutations），要想真正根治，就必须同时压制多个进化分支。他问 Max：Isomorphic 是否在布局多药鸡尾酒等更复杂的联合疗法？

Max 的回答彻底刷新了人们对联用疗法的认知（[29:58](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1798s)）：**“为什么我们今天在临床上没有更广泛地使用鸡尾酒联合用药？”**

- **传统分子的“不纯净”死结**：现实中的绝大多数传统小分子药物，虽然能发挥疗效，却往往伴随着一定的残余毒性或对**肝脏（liver）**产生代谢负担。单吃一颗药时人体尚可勉强耐受，一旦把好几款这样的药物混在一起同时服用，就会爆发出极其危险的**药物-药物相互作用（drug-drug interactions）**，直接伤害患者（[30:03](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1803s)）。正如 Max 直言，**“恰恰是因为人类过去并不擅长把分子精密工程化到极致纯净，才限制了药物联合应用的广阔空间。”**（[30:19](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1819s)）
- **临床试验的组合爆炸壁垒**：Elad 补充指出，受限于可入组患者数量，当联用风险与不确定性居高不下时，临床试验的排列组合复杂度也会迅速失控（[30:35](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1835s)）。
- **AI 解锁“靶点向量（Vector of Targets）”时代**：这恰恰是 Isomorphic 看到的颠覆性机遇——如果 AI 药物设计引擎能够极其精准地把每一个候选分子工程化到**高度安全、不伤肝脏、彼此零不良互斥**的极致境界，人类就完全有希望设计出相当复杂的多药组合方案，**不再是一次只拨动单个孤立靶点，而是同时精准调控“一整个靶点向量（a whole vector of targets）”**，横跨整张复杂生物信号通路协同施治，从而对顽固疾病打出降维打击（[30:49](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1849s)）。

<figure>
  <img src="assets/fig-3.svg" alt="Isomorphic Labs 1:5 跨学科组织、不卖 Token 双轨商业与多药向量疗法架构">
  <figcaption>图 6：从组织到疗法的三段式飞跃——左侧为 1:5 跨学科攻坚单元，中段为自持引擎驱动的“内部自研 ＋ 药企硬骨头合作”双轨变现，右侧揭示 AI 精密去毒工程如何打破单药肝毒互斥死结、迈向多靶点向量协同治疗。</figcaption>
</figure>

---

## 第六章 · 监管与安全边界、五年阶跃预言与长寿“健康寿命”终局

*原视频时间轴：[31:19](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1879s) – [38:53](https://www.youtube.com/watch?v=IiKf3BgBezE&t=2333s)*

### 杨森制药与二战 9 个月青霉素之辩：用统计学实证重塑 FDA 监管

对话进入尾声，Elad 抛出了一个在医药史与监管政策界颇具争议的尖锐典故（[31:19](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1879s)）：网上有一段广为流传的传奇制药家 **Paul Janssen** 的演讲视频——他一手创办了后来被**强生（Johnson & Johnson）**收购的**杨森制药（Janssen Pharmaceuticals）**，堪称史上新药上市产出最高的制药先锋之一。Paul Janssen 在演讲中旗帜鲜明地主张，制约新药研发的最大枷锁正是监管机构对“安全”的过度强调：

- **二战青霉素 9 个月奇迹**：当年 **亚历山大·弗莱明（Alexander Fleming）** 早在 1920 年代就发现了青霉素，却被束之高阁遗忘多年。二战期间，**温斯顿·丘吉尔（Winston Churchill）** 为了给前线感染性病的士兵寻找特效疗法，果断撤除了一切监管壁垒，结果科学家在短短 **9 个月** 内从头重新发掘并实现了青霉素的规模商业化（[31:46](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1906s)）；
- **新冠疫苗先例**：近年的 **COVID 疫苗** 极速上市在某种程度上亦属同类。Elad 问 Max：按照 Janssen“不能只单向度看安全，必须权衡风险与收益（risk-reward）”的观点，你认为当下的医药监管是否对安全性强调过度了？（[32:10](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1930s)）

面对这个略带诱导性的犀利提问，Max 没有滑向激进的“反监管”立场，而是给出了一番极具大局观与患者同理心的回答（[32:29](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1949s)）：

1. **患者安全永远是核心底线**：坦白讲，始终把患者安全放在中心位置绝对至关重要；
2. **风险承受度必须因病而异（modulate by indication）**：不同患者群体面对的风险收益比截然不同——新冠疫情肆虐全球、致命危险迫在眉睫，整个社会与患者的风险承受阈值自然剧烈改变；同样在临床中，**几乎走投无路的晚期癌症患者**与**寻求治疗轻度慢性炎症的患者**，二者的风险承受度完全不可同日而语，安全尺度理应围绕患者真实需求动态校准（[32:44](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1964s)、[33:01](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1981s)）；
3. **与 FDA 并肩同行，靠硬核统计数据赢得变革**：Isomorphic 经常与美国 **FDA** 以及世界各地的监管机构深入沟通，大家的根本愿景高度一致——都希望尽快把最好的药物送到患者手中（[33:36](https://www.youtube.com/watch?v=IiKf3BgBezE&t=2016s)）。真正能温和而深刻地改变监管逻辑的，不是空喊口号，而是**实打实的统计学证据**——当人类借助对作用机理的深度理解、在广阔设计空间里用 AI 精密搜索出的新药，在未来持续展现出**统计学上显著更高的临床成功率与更卓越的安全性表现**时，整个社会看待监管审批与加速患者用药的方式自然会随之进化（[33:50](https://www.youtube.com/watch?v=IiKf3BgBezE&t=2030s)）。

### 首款临床药物何时登场？以及“五年阶跃”的郑重表态

Elad 随即替所有业内观察者问出了最关心的时间表问题：**“你预计 Isomorphic 什么时候会启动第一项人体临床试验？”**（[34:26](https://www.youtube.com/watch?v=IiKf3BgBezE&t=2066s)）

Max 保持了一贯的科学家克制，笑着表示自己很想给出一个确切日期，但这是极度艰难的前沿科学；不过他同时释放了极具含金量的进展信号：**“我们手中已经有几款极其令人振奋的候选药物正在顺利推进，进展非常出色，我们正在全力以赴尽快把它们带给患者——目前公司已经在积极扩建我们的临床开发团队（clinical development team），为步入临床做好准备。”**（[34:33](https://www.youtube.com/watch?v=IiKf3BgBezE&t=2073s)、[34:45](https://www.youtube.com/watch?v=IiKf3BgBezE&t=2085s)）

Elad 顺势抛出一个“明知不可能答准”的宏大预测题：**“比如，你觉得人类 80% 的癌症什么时候能变得可治？或者你心目中衡量这场变革有多重要的标尺是什么？”**（[34:50](https://www.youtube.com/watch?v=IiKf3BgBezE&t=2090s)）

Max 沉思片刻，立下了一个清晰而极具分量的**“五年检验点”**（[35:00](https://www.youtube.com/watch?v=IiKf3BgBezE&t=2100s)）：

> “哪怕只是快进到 **5 年之后**，如果我们还没有建立起这些基础工具——如果人类对疾病生物学的预测性理解还没有实现大规模的阶跃式突变（step change），如果我们设计更精准、毒性低得多的分子的能力还没有实现大规模的阶跃式突变——**那我真的会非常失望**。诚然，药物发现与开发目前仍需数年时间（未来也会逐步缩短），但 5 年内我们应当把底层工具全部就位，真正开始以一种截然不同的方式攻克大片大片的人类疾病。”（[35:00](https://www.youtube.com/watch?v=IiKf3BgBezE&t=2100s) – [35:32](https://www.youtube.com/watch?v=IiKf3BgBezE&t=2132s)）

### 超越癌症与心脏病的 5–7 年天花板：从线虫 3 倍延寿看健康寿命终局

在访谈的最后三分钟，生物学博士出身的 Elad 把视野拉向了人类医学的终极边疆——**衰老与长寿（aging & longevity）**（[35:41](https://www.youtube.com/watch?v=IiKf3BgBezE&t=2141s)）。他亮出一组引人深思的流行病学与遗传学对照：

- **单点消灭头号杀手的边际天花板**：统计数据表明，即使我们把人类社会两大头号杀手——**癌症**与**心脏病**——彻底抹去，人类平均预期寿命也仅仅延长大约 **5 到 7 年**（[35:41](https://www.youtube.com/watch?v=IiKf3BgBezE&t=2141s)）；
- **衰老本身显然存在基因编程**：在模式生物实验中，敲除特定通路中的某些基因，就能让**果蝇（*Drosophila*）**与**小鼠**的寿命延长 **20% 至 30%**，而让**秀丽隐杆线虫（*C. elegans*）**的寿命直接暴涨至原来的 **3 倍**（Elad 笑着补充，自己读博期间恰恰研究过这些长寿通路！[36:09](https://www.youtube.com/watch?v=IiKf3BgBezE&t=2169s) – [36:22](https://www.youtube.com/watch?v=IiKf3BgBezE&t=2182s)）；
- **健康寿命与绝对寿命同步拉长**：更关键的是，在所有延缓衰老的模型中，**健康寿命（healthspan）都会随绝对寿命（lifespan）同步延伸**——延寿 3 倍的秀丽隐杆线虫并不是衰老卧床更久，而是以**健康成年状态多活了 3 倍的时间**，直到生命终点才迅速衰减（[37:55](https://www.youtube.com/watch?v=IiKf3BgBezE&t=2275s)）。

面对“人类未来是否也能活到现在的 3 倍、5 倍长”的畅想，Max 的回答回归了最真切的人间体验（[36:38](https://www.youtube.com/watch?v=IiKf3BgBezE&t=2198s)）：攻克重大致命疾病固然能实实在在延长生命，但即便避开了癌症与心脏病，衰老带来的慢性衰败也在悄悄叠加——正如 Elad 所说，真正的根因在于整个身体系统与**干细胞区室（stem cell compartments）**随时间推移不断退化（[37:06](https://www.youtube.com/watch?v=IiKf3BgBezE&t=2226s)）。

Max 生动地描绘了当下无数长者面临的残酷现实（[37:15](https://www.youtube.com/watch?v=IiKf3BgBezE&t=2235s)）：

> “哪怕一个人活到了八九十岁这样令人欣慰的高龄，人生最后的 **10 年甚至 20 年** 往往并没有本该有的那么美好——你的骨骼开始退化，肌肉开始萎缩；某天你不小心摔了一跤，突然就失去了自由行动的能力，这立刻重创你的心理健康，生活质量断崖式下跌，尽管你可能还会再活上整整十年。”（[37:15](https://www.youtube.com/watch?v=IiKf3BgBezE&t=2235s) – [37:48](https://www.youtube.com/watch?v=IiKf3BgBezE&t=2268s)）

Elad 接话道：“抗衰老研究界（aging community）管这叫做**绝对寿命（lifespan）与健康寿命（healthspan）之别**。”（[37:50](https://www.youtube.com/watch?v=IiKf3BgBezE&t=2270s)）

Max 为整场 39 分钟的高密度对谈画下了充满希望的收官句号（[38:15](https://www.youtube.com/watch?v=IiKf3BgBezE&t=2295s)）：看着全世界这么多聪明人共同向这个方向发起冲锋令人无比振奋，人类完全可以从**双重维度并进**——一方面持续攻克折磨我们的各类疾病以**最大化人类的健康寿命**，另一方面借助全新一代 AI 生物学工具，直击人体、细胞与器官退化的**衰老根本成因**，让更长久、更高质量的健康人生逐步照进现实（[38:25](https://www.youtube.com/watch?v=IiKf3BgBezE&t=2305s)）。

---

## 编辑说明

- **全文校核**：本精编文稿严格对照 *No Priors* 2026 年 11 月 12 日原片（YouTube ID `IiKf3BgBezE`）406 条一手带时间戳英文逐字稿逐段撰写，零凭空增删事实；对自动语音转写中的专有名词与科技术语误差（如 `Max Yadberg`、`Demis Osabis`、`Yan Lokun`、`Drax and Rassive / K-Raz`、`since ritual`、`sealigans / doosophala`、`Stems are compartments`、`Asian community`、`human clinical talks`、`by petting` 等）均已严格还原校准。
- **延展阅读**：如需 3 分钟速览全篇结构性结论，可切换至 [[tab:digest|精华摘要]]；如需检索任意英文原句对照，请移步 [[tab:verbatim|完整逐字稿]]；核心人物、专有名词与 10 条精选原声双语金句见 [[tab:glossary|人物与术语]]。
