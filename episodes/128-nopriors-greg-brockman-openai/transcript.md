# Greg Brockman 做客 No Priors 全维度精编：从数学 400 题与新药研发管线，到无 UI 主动代理 Dots 与网安物理学剧变

> **原节目**：[No Priors — The Changing Physics of Cybersecurity and Drug Development with OpenAI President Greg Brockman](https://www.youtube.com/watch?v=AwuTTOJGEi0)（YouTube 原片，全长 `39 分钟`）
>
> **嘉宾**：Greg Brockman（OpenAI 联合创始人兼总裁）｜**主持**：Sarah Guo、Elad Gil
>
> **原发布**：2026-10-15 ｜ **收录更新**：2026-12-31
>
> **阅读说明**：本文严格依据 39 分钟完整英文原声逐字稿，按原访谈时间轴精编为五大章节，忠实还原双方问答交锋、一手数据、产品细节与底层论证，内置精确可点击 YouTube 时间戳（已洁净剔除片尾订阅口播）。高密度要点提炼见 [[tab:digest|精华摘要]]，100% 未删节英文原声实录见 [[tab:verbatim|完整逐字稿]]，关键人物、专有名词与双语金句见 [[tab:glossary|人物与术语]]。

<figure>
  <img src="assets/cover.jpg" alt="No Priors 节目封面：OpenAI 联合创始人兼总裁 Greg Brockman 身着黑皮衣与橄榄绿圆领衫，配合立体 OpenAI 标志与橙红大字标题「后 AGI 时代网络与科学的新游戏规则」">
  <figcaption>图 1：2026 年 10 月 <em>No Priors</em> 访谈主视觉——在 OpenAI 刚刚将 GPT-6 推送给全球超过 10 亿用户并公布近 400 道数学开放题突破之际，联合创始人兼总裁 Greg Brockman 系统阐述后 AGI 时代科学发现、交互产品与网络安全的全新游戏规则。</figcaption>
</figure>

---

## 第一章 · “永远不会变容易，你只是骑得更快”：GPT-6、近 400 道数学开放题与人类监督机制

*原视频时间轴：[00:00](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=0s) – [08:41](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=521s)*

### 开场高光、十亿级 GPT-6 推送与自行车名言

节目开篇先以三十秒原声高光切入整场对话的三大主轴（[00:00](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=0s) – [00:29](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=29s)）：确保 AGI 造福全人类并让人类稳坐驾驶座、当软件开发门槛趋近免费时安全支出必将大幅反超软件支出，以及网络安全物理学剧变中蕴藏的“建设更安全世界”的历史窗口。随后主持人 **Sarah Guo** 携联合主持人 **Elad Gil** 正式请出本期嘉宾——OpenAI 联合创始人兼总裁 **Greg Brockman**（[00:38](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=38s)）。

**主持人（[01:07](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=67s)）：** 在 AI 领域，每一周都漫长如一年，而这一周对 OpenAI 更是大事连连——你们刚刚把 **GPT-6** 推送给了全球**超过 10 亿人**，这本身就非常惊人。外部已经能看到一系列令人振奋的发布，公司内部无疑还有更多事情正在推进。眼下无论在 OpenAI 内部还是整个 AI 生态里，最让你兴奋的是什么？

**Greg Brockman（[01:28](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=88s)）：** 我对 OpenAI 运转方式一直有一个信念，借用自行车运动里那句名言来说就是：**“它永远不会变得更轻松，你只是骑得更快了（It never gets easier. You just go faster）。”** 这正是眼下正在发生的事——节奏高度密集，每次你以为已经触及影响力的峰值，马上就会意识到原来还有更高一层台阶可以迈上去。而且这绝不只关乎某一家公司或某一项技术，而是整个世界与社会正汇聚到一起，共同采纳这项技术、榨取它的最大潜能去改善每个人的生活。

### 近 400 道数学开放题：终结“AI 能否创造新知识”之争

顺着这一开场，Brockman 将聚光灯直接打在 OpenAI 当周刚刚发布的**数学研究成果**上，称之为具有分水岭意义的真实里程碑（[01:59](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=119s)）：

> “如果回看过去一千年，真正驱动人类生活质量持续改善的根本引擎是什么？是技术，是科学进步。而今天我们已经拥有了大规模加速科学发现的能力。过去大家一直在争论一个核心问题：**‘AI 到底能不能产出真正的新知识？’** 到这一刻，答案已经不可能再被否认——**毫无疑问，可以。**”（[02:06](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=126s)）

不过 Brockman 保持着极高的克制与学术诚实，立刻界定了当前的边界（[02:35](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=155s)）：眼下 AI 还没有达到凭空创立一整套全新基础理论的程度，**但已经能够实打实地攻克困扰学界百年的数学难题**。更让他振奋的并不是“机器吐出一个答案”本身，而是**“一个装备了这些工具的普通人或研究者，如今能成就何等昔日不可想象之事”**——人类实现自身目标的杠杆率正在急剧飙升。今天如果你有一道想解的数学难题，你能亲手解决它；倘若把同等级别、经领域调优的智能迁移到生物学，或者赋能一位想把小生意经营得井井有条的小企业主，过去遥不可及、却与个体愿望高度契合的成果，正步入每个人的触及范围（[02:43](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=163s) – [03:31](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=211s)）。

<figure>
  <img src="assets/studio-1.jpg" alt="No Priors 演播室实景画面：联合主持人 Sarah Guo 身着米白色翻领衬衫，在节目标志性紫色边框画面中微笑提问">
  <figcaption>图 2：<em>No Priors</em> 访谈实景——联合主持人 Sarah Guo 与 Elad Gil 从十亿级 GPT-6 推送、数学定理可理解性一路追问至生物制药监管瓶颈与企业安全预算倒挂，节奏紧凑犀利。</figcaption>
</figure>

### 告别“四色定理”式暴力穷举：数学之美、心智理论与“辩论 / 迭代放大”

**主持人（[03:32](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=212s)）：** 进步速度确实惊人——早年模型连基础算术都磕磕绊绊，大家都在吐槽“怎么连加减乘除都算不对”，转眼间你们已经在攻克前沿定理了。但随着模型越来越聪明、深入数学、物理和材料学，这里有个现实问题：哪怕是人类数学家证明一条高深定理，全世界能审读裁决的同行也寥寥无几。模型产出高度专业化的成果后，你们如何解决“向人类有效沟通与传达”的问题？

面对这一直击科研认知核心的追问，Brockman 罕见地流露出自己少年时代的数学情结（[04:10](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=250s)）：

**Greg Brockman：** 我自己就是学数学出身的，当年甚至一度以为自己会成为一名数学家。**伽罗瓦（Évariste Galois）**与**高斯（Carl Friedrich Gauss）**那样的数学大师曾深深激励过我——他们是在**一百年乃至四百年的时间尺度**上思考问题的人。数学之所以美得令人震撼，在于它揭示了宇宙的深层结构。人们总在争论数学究竟是“被发明的”还是“被发现的”；在我看来，数学的美感与意义并不完全是某种冰冷的客观存在，而是落在观察者的眼中——固然有些数学贴近物理定律，关乎极简性、压缩理论与计算复杂性理论，但它同样具有深刻的人文维度（[04:34](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=274s)）。

正因如此，Brockman 认为 AI 数学研究的真正看点，绝不是“扔出一份没人看得懂的证明、拍拍手宣布结案”，而是**能从中提炼出什么新洞察（insights）**（[05:05](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=305s)）：

- **近 400 道开放题带来的真实惊喜**（[05:28](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=328s)）：OpenAI 刚刚公开发表了**将近 400 道非常重要的数学开放问题**的解答，整个数学界目前正在逐篇细读、挖掘其中的思想火花。很多深耕特定子领域的专家看完后发帖惊叹，AI 应用数学思想的方式极其出人意料——“等等，它怎么会想到把那个完全不搭界的结论用到这里来？”
- **跨越“四色定理”式的机械暴力时代**（[05:58](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=358s)）：数学史上确实有过人类无法理解的机器证明，最经典的反例就是**四色定理（Four Color Theorem）**——无非是让计算机暴力枚举核查一大堆情形，“里面毫无美感可言”。而今天 AI 给出的并非晦涩难懂的暴力穷举，我们正在进入一个全新的**机器科学发现阶段**。
- **心智理论（Theory of Mind）与个人学数学经历**（[06:20](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=380s)）：Brockman 对人类理解力的提升充满乐观。一方面，随着模型演化出更出色的**心智理论**，它们会更准确地摸清人类当前掌握的知识边界，并沿着最适合你的台阶铺平通往新认知的道路；另一方面，他以亲身经历佐证——离开学校后他一度中断了数学学习，后来靠 **Math Academy** 再结合 **ChatGPT** 重新攻读高阶数学。这项技术一个被严重低估的红利，正是让全社会水涨船高，帮助人类懂得更多、理解世界也彼此理解（[06:34](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=394s)）。

紧接着，Brockman 将“可理解性”自然衔接到了 **AI 安全与对齐（Safety & Alignment）**的技术根基上（[07:18](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=438s)）：从 **2017 年**起，OpenAI 就在持续探索**辩论（Debate）**与**迭代放大（Iterative Amplification）**这两种如同一枚硬币两面的核心机制，专门用来破解“AI 解决的问题超出人类直接核验能力”的难题。

他随手举了一个极为通俗的例子——**给一整本书写摘要**（[07:41](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=461s)）：如果一个 AI 递给你一份读书摘要，你没读过全书，根本无从判断这份摘要是神来之笔还是漏掉了核心主旨。可一旦引入**第二个 AI**，给它的唯一任务就是“千方百计证明第一份摘要写得很烂”，局势立刻逆转——只要挑刺 AI 从原书里精准翻出某一段文字说：“瞧，原书这里有一个决定性的核心情节点，摘要里压根没提”，此时作为人类裁判，**你根本不用通读整本书，一眼就能判断这个反驳站得住脚**（[07:56](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=476s)）。通过这套训练范式，人类不仅能对超越自身上限的 AI 保持有效监督、牢牢稳坐驾驶座，更能迫使 AI 把高深知识打磨成真正能让人类受益与习得的洞察，而非只为抽象知识本身服务（[08:13](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=493s)）。

---

## 第二章 · 从数学到新药研发：破译生物语言、15 年 15 亿美元管线与监管物理学

*原视频时间轴：[08:41](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=521s) – [18:23](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1103s)*

### 深度学习底层公式：为什么数学率先突破，而生物学卡在“数据”？

**主持人（[08:41](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=521s)）：** 对大多数普通人而言，数学理论的突破毕竟还是略显抽象；而另一边，关于 AI for Science 未来某天能够“治愈所有疾病”的愿景又显得颇为宏大。站在这两者中间往前方看一步，我们接下来会先看到哪些真实进展？

**Greg Brockman（[09:04](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=544s)）：** 经过这几年的多轮技术迭代，我们已经能看清大致的演化轮廓。只要搞明白 AI **为什么**在某一个维度实现了爆发，那么凡是具备相似属性的其他人类探索领域，你都可以预期迎来相似的爆发。

于是 Brockman 亲自拆解了“数学为何率先迎来质变”的真正诱因，并当场推翻了一个业内极为流行的简化归因（[09:36](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=576s)）：
1. **底层原始智能跨越门槛**：模型本身已经达到足够高的推理与综合能力基线。
2. **不只是因为“容易校验”**：早年做算术题确实有唯一数值答案可直接核对；**形式化证明（formalized proof）**固然也可以交给机器自动检验，**但 OpenAI 此次产出的其实是自然语言证明（natural language proof）**，验证其严密与否远比形式化代码困难得多（[09:49](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=589s) – [10:18](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=618s)）。
3. **核心洞察在于数据（Data）**：你可以获得海量高质量的数学数据，也可以获得海量理论物理数据；但一跨进**生物学**，立刻就会撞上极其严峻的数据瓶颈（尽管 OpenAI 也在大力研发面向少样本、低数据场景的新技术）（[10:18](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=618s)）。

Brockman 用一句教科书级的公式浓缩了这一切：**“这就是深度学习的基础物理学：算力 + 数据 + 算法 = 能力 = 成果（Compute + Data + Algorithms = Capability = Results）。”**（[10:46](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=646s)）在数据充足、数百年间集结了人类最聪明大脑的难题上，AI 已经展现出破壁威力；但把同一套方法论搬进生物学与新药研发时，一些环节会迅速崩塌提速（昔日令人痛不欲生的繁琐工序瞬间变得轻而易举），另一些环节则会暴露出全新的瓶颈（[11:18](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=678s)）。

他特别提醒，制药管线里很多卡脖子环节甚至无关高深的生物理论——例如**撰写临床试验监管申报材料（regulatory filings）**，传统流程动辄耗时**一整年**，而 AI 完全可以大幅压缩这类文书与论证周期（[11:38](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=698s)）。至于那些根本缺乏基础实验数据的环节，未来的胜负手将全面压向**湿实验（wet labs）创新**与**生物仿真模拟（simulations）创新**（[11:54](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=714s)）。

### 为何人类极度不擅长生物学：15 年 15 亿美元管线与 N-of-1 罕见病

**主持人（[12:22](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=742s)）：** 生物学这个例子非常精准。早期很多 AI 生物研究（比如 **AlphaFold**）主要集中在分子设计或判断两个分子能否结合。可现实里研发一款新药需要 **15 年**、花费约 **15 亿美元**——其中临床前阶段、小鼠实验与分子筛选大约只花 **1.5 亿美元**、耗时 **2–3 年**，而下游真正的重头戏**临床试验**往往吞掉 **14 亿美元以上**与整整 **12 年**！在 OpenAI 内部，你们当前如何给不同科学研究领域排优先级？

**Greg Brockman（[13:10](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=790s)）：** 如果只允许挑选一个你最想彻底颠覆的领域，**新药研发（drug discovery）毫无疑问是最清晰、最毋庸置疑的第一位**。它对提升全人类生活质量的意义纯粹而深远，或许也是世人期盼已久的 AI 头号应用场景——这件事我们非做成不可。

接着，Brockman 给出了全片在科学哲学层面最锋利的第一性原理推演（[13:39](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=819s)）：

> “我认为我们终将发现，**人类其实极度不擅长生物学，也极度不擅长新药研发。** 仔细想想：人类对自然语言天生驾轻就熟，那是高度人性化、与我们感知世界方式严丝合缝的系统；而生物学对人类而言则是一门彻头彻尾的异域外语。但对一个**神经网络**来说，根本没有任何理由认为它天生就应该比生物学更擅长自然语言。既然神经网络已经在自然语言上取得了如此惊人的成就，从第一性原理出发，它理应能够真正**破译生物学的语言**。”

在具体落地节奏上，Brockman 认为 AI 将大幅拉高整个管线的**并行度**并压缩多道工序的时长，同时指出一个**短期内即可产生巨大社会价值的切口——N-of-1 罕见病（单病例/超罕见疾病）**（[14:34](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=874s)）：现实中有许多患者所患罕见病的治愈药物其实早已问世，只是线索零散埋藏在浩瀚学术文献的某篇论文里；历史上已有大量凭精准检索一篇论文便成功救治患者的先例，AI 可以把这种“文献—病症—老药新用”的匹配行动大规模工业化。除医药外，**材料科学（materials science）**以及一长串其他科学长尾领域，也将陆续迎来人类能力边界的实质改写（[15:01](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=901s)）。

<figure>
  <img src="assets/fig-1.svg" alt="科学发现物理学：从数学 400 题突破到药物研发 15 年管线重构">
  <figcaption>图 3：从数学近 400 题突破到新药研发 15 年 / 15 亿美元管线——Greg Brockman 指出深度学习的物理学受制于数据丰度，AI 将通过湿实验仿真、压缩一年期监管文档以及 N-of-1 罕见病文献匹配重塑制药全链路。</figcaption>
</figure>

### 撬动监管的物理学：自动驾驶类比、澳美差异与“80% 红利速达”

**主持人（[15:11](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=911s)）：** 说到 15 年周期，之所以层层递进地做越来越烧钱的临床试验，背后是出于合理安全考量的监管硬性规定。哪怕技术本身跑通、数据也能补齐，说服监管机构改写审批预期与流程，会不会反倒成为最终的限制瓶颈？

**Greg Brockman（[15:51](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=951s)）：** 固然离那个拐点还有不少工作要做，但一旦你真正证明了**新药研发的底层物理学已经改变**，这种变革理所当然会渗透回整个系统的每一个环节。他借用了一个极贴切的跨界类比——**自动驾驶汽车**（[16:04](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=964s)）：

> “我们现有的全部道路运转规则与安全法规，都是围绕‘人类驾驶员’量身定制的。可一旦自动驾驶汽车被证实比人类司机安全 **10 倍甚至 100 倍**——当 AI 明确交付出所有人毫无疑问都渴望的结果时，你当然应当回头重塑整套交通系统，甚至可能出台新规要求某些区域**只允许自动驾驶车辆通行**。”

更现实的是，全球监管并非铁板一块（[16:51](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1011s)）。例如**澳大利亚与美国**在临床试验审批规则上差异巨大，眼下已有大批研发团队将试验迁往监管环境更契合创新节奏的地区。当然，具体怎么改取决于科学实证能走多远：我们现在尚未到达“神经网络对药效（efficacy）或毒性（tox）的预测准确率超越真实人体临床试验”的阶段，但完全可以想象抵达那一天的情景（[17:17](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1037s)）。

同时 Brockman 也坦诚保留了一道清醒的物理红线：涉及**长期远期结局（long-term outcomes）**时，若想验证神经网络仿真对长周期后果是否准确，很难完全绕开至少一轮真实时间刻度（one long time tick）的观测对照。尽管如此，他依然乐观预计：**“全部潜在可能性的大约 80%，都将非常迅速地化为现实。”**（[17:57](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1077s) – [18:22](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1102s)）

---

## 第三章 · Astra 之后的产品革命：全天候代理 Dots、“无 UI”与 GPT-6 动态生成界面

*原视频时间轴：[18:23](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1103s) – [27:02](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1622s)*

### 一只小猫头鹰接管总裁日程：Dots 如何以“形态革新”颠覆职场

**主持人（[18:23](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1103s)）：** 距离你们的 **Astra** 发布和 **DevDay** 已经过去了一小段时间。无论是 OpenAI 内部员工还是外部用户，有没有什么对新产品或新能力的使用方式让你大感意外？

**Greg Brockman（[18:38](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1118s)）：** **Dots** 真正彻底改变了我们许多人的工作方式。

应主持人邀请，Brockman 清晰勾勒了 Dots 的产品定义与自己的真实日常（[18:46](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1126s) – [20:13](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1213s)）：
- **全天候主动代理（Proactive Agent）**：永远在线、永远运转——**“你停下工作，它继续工作（You stop working, it keeps working）。”** 底层搭载的是 **Astra 级模型**，并且**拥有一台属于自己的云端电脑（its own cloud computer）**（[19:44](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1184s)）。
- **深度上下文感知**：Brockman 的 Dots 实时帮他盯着所有“承诺过要办却还没顾上办的事”——该回没回的消息、口头答应的事项，每天清晨一睁眼，一份整理妥帖的今日待办清单就已经躺在面前。更令他惊叹的是，Dots 常常会主动察觉那些**他压根没叮嘱过它去盯的细节**：比如发现日历上有时间冲突，或者主动提示“你其实得提前离开这场会议，才能赶得上下一项安排”。它全面掌握他的每日动向、在研项目、**电子邮箱（inbox）**、**Slack** 消息以及他近来反复追问的议题，因此精准知晓什么事情眼下最牵动他的心神（[18:55](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1135s) – [19:38](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1178s)）。
- **形态本身即是颠覆**：Brockman 点出一条极富产品洞察的规律——某种意义上，Dots 改变的是**产品形态（form factor）**而非底层模型能力，但在职场场景里将这种形态与前沿智能结合，直接产生了“游戏规则改变者”级的质变（[19:38](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1178s)）。
- **总裁的“小猫头鹰”**：当被问及是同时运行多个 Dots 还是只用一个时，Brockman 笑着透露：**“我就只跑了一个，图标是一只小猫头鹰（a little owl）——你可以让它自己改图标——它就这么统筹着我工作生活的方方面面。”**（[20:01](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1201s)）

### 消费级与企业级终将融合：算力经济学、记忆普及与“创业者文艺复兴”

**主持人（[20:13](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1213s)）：** OpenAI 同时布局研究、消费级、企业级和开发者平台业务。你认为未来面向职场的助理（比如 Dots）与面向消费端的个人助理之间会出现分野吗？

**Greg Brockman（[20:31](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1231s)）：** **它们一定会走向融合，毫无疑问。** 在他看来，两类市场目前看似呈现差异，底层压力其实主要归结于**算力成本经济学（cost & compute）**（[20:40](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1240s)）：
- **消费级大众市场**：核心挑战是规模化与免费/超低成本普惠。以 ChatGPT 为例，OpenAI 投入巨大心血打造全球最大规模免费层，单是把**记忆功能（Memory）**推广给全体免费用户就是一项极其庞大的工程壮举——同样的功能若只服务极少数高付费用户，实现起来轻而易举（[21:11](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1271s)）。
- **职场生产力市场**：无论高管还是普通个体贡献者（IC），只要投入更多算力换来的峰值智能能带来正回报（ROI），就完全值得砸入更高算力。

不同细分市场的算力投入梯度，叠加各自偏重的使用场景（例如消费端更常涉及支付与旅行预订），让表面产品形态略有区分，但底层本质完全一致——都是一个替你办事的 AI（[21:41](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1301s)）。Brockman 随即亮出 OpenAI 的战略护城河：OpenAI 既坐拥庞大的消费级 ChatGPT 用户生态，又手握领先的编程（coding）与企业级业务，**“业内没有第二家公司同时在内部拥有这两翼”**。因此 OpenAI 的核心战略正是将两端打通统一，**在单一战线上作战而非两线分兵**（[22:07](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1327s)）。

而推动两者融合的更宏大力量，是正在发生的**“创业者文艺复兴（Renaissance of entrepreneurs）”**（[22:34](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1354s)）：Brockman 身边已有不少人果断辞职创办公司，并直言“如果没有一个足够可靠的 AI 帮我扫平传统创业的重重门槛，我这辈子绝不敢迈出这一步”。延续数十年的消费级与企业级楚河汉界，正在被这股浪潮彻底抹平。

### “最好的 UI 是没有 UI”：企业治理悖论、GPT-6 思考校准与实时生成微应用

**主持人（[22:56](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1376s)）：** 传统上把企业和消费者划开的不只是成本，还有用户界面（UI）。你一直在思考**动态界面（dynamic UI）**，有时界面又会退隐到后台变成对话的一部分。在统一双端的过程中，你如何看待 UI 的演化？

**Greg Brockman（[23:36](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1416s)）：** 首先，我认为**“最好的 UI 就是没有 UI（The best UI is no UI）”**。这就是 AI 正在奔赴的方向——世间只需一个你能随时对话的智能体，你可以直接开口说话，可以在 **Slack**、**iMessage** 或任何界面上找它，甚至直接拨电话给它，**而这些你今天在 Dots 上就已经能够真实做到**（[23:43](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1423s)）。

不过他紧接着指出了企业场景与个人家庭场景**唯一真正本质性的差异——治理与多利益相关方**（[23:55](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1435s)）：在个人场景里，AI 只属于你、只代表你、由你全权承担结果；而在职场中，你头顶上有公司**管理员（admin）**与**安全团队**，企业客户要求通过管理后台开关精细掌控每一项新功能的放开节奏。这催生出一个颇具张力的 UX 悖论：既然理想状态是“没有 UI”，当某项能力因为企业管理员关闭而不可用时，系统该如何不突兀地让员工知晓它的存在与受限原因？Brockman 坦言这是无法神奇消失的真实复杂度，团队必须迎难而上（[24:48](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1488s)）。回望来路，他由衷感叹：**“想想看其实既疯狂又美妙——ChatGPT 是从一个简简单单的文本框起步的，而我们正走向一个连文本框都不再存在的世界，那才是人们梦寐以求的真正 AI。”**（[25:04](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1504s)）

<figure>
  <img src="assets/fig-2.svg" alt="交互范式三阶段跃迁：从对话框到 Dots 主动代理与无 UI 动态界面">
  <figcaption>图 4：从 ChatGPT 文本框出发，OpenAI 正借助 Dots 全天候云电脑代理与 GPT-6 的“先快答后深思 + 按需实时生成微应用”，推动消费级与企业级交互融合迈向“无固定 UI”时代。</figcaption>
</figure>

**主持人（[25:20](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1520s)）：** 如果一个产品不再有固定 UI，拉开差距的维度就会变成算力投入、模型实力、记忆系统以及行为决策。现在模型在**自我校准“该花多少力气思考某件事”**方面做得有多好？

**Greg Brockman（[25:44](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1544s)）：** 这正是我们越来越擅长的方向。随着 **GPT-6** 向所有用户开放，当面对需要深度推理的棘手问题时，AI 现在能够**先给你一个快速响应，同时在后台继续深入思考，随后奉上更精准、更完备的完整答案**（[25:46](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1546s)）。

更关键的是，“无固定 UI”绝不意味着退回枯燥的纯文字流——OpenAI 同步推出了**智能界面（Intelligent UI / Generative UI）**，让 AI 能够按需实时生成视觉交互界面（[26:01](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1561s)）：
- 平时界面上没有任何强迫用户去背诵的固定按钮或层层菜单；
- 可一旦你提出**预订机票**这类需要横向对比众多选项的复杂需求，或者随口问**“怎么组装这辆自行车”**，AI 就能在你需要的那一刻实时为你打造一款专属交互微应用——“你绝不可能为了装一辆单车去花一个月雇工程师写个一次性 App，但让 AI 当场为你实时生成却再自然不过”（[26:19](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1579s)）。AI 正变得如水般顺应每个人的即时诉求，这正是 OpenAI 贯穿全线产品的核心发力方向（[26:44](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1604s)）。

---

## 第四章 · 网络安全物理学剧变：“防御者窗口期”、内部 25% 工程突击与安全预算反超

*原视频时间轴：[27:02](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1622s) – [36:44](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=2204s)*

### 前沿与扩散的赛跑：“防御者窗口期”、韩国银行前兆与 Daybreak 计划

**主持人（[27:02](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1622s)）：** 近期整个 AI 行业讨论风向最大的转向之一正是**网络安全（cyber）**——如何构建能够抵御 AI 驱动攻击的安全系统。你们是如何思考这场变革、搭建安全护栏并应对网安各个维度的？

**Greg Brockman（[27:17](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1637s)）：** 首先，我确信**网络安全的物理学正在发生根本改变**，而我们此刻正置身于我们称之为**“防御者窗口期（The Defender’s Window）”**的历史缝隙里。

他极其精准地描绘了这一窗口期的动态博弈结构（[27:23](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1643s) – [28:19](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1699s)）：
- **前沿领先但扩散逼近**：当前最顶尖的前沿 AI 能力能够强力赋能防御方加固系统，且尚未在公开世界广泛扩散；但放眼全球各大模型提供商，随着一代又一代新模型发布，**人人皆可获取的网络攻击能力正在如棘轮般节节攀升**。
- **真实世界的前兆已至**：第一批冲击波已经浮现——例如**在韩国，近期已出现由不同 AI 模型驱动的高调银行黑客攻击事件**（[27:50](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1670s)）。
- **OpenAI 的 Daybreak 计划**：眼下最紧迫的是防御方必须争分夺秒用好这段窗口期。OpenAI 正全力通过 **Daybreak 计划**，以负责任的方式向一线防御者开放峰值智能与高能力模型，助其主动扫描并修补自身系统中的潜藏漏洞（[28:05](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1685s)）。

### 清偿互联网数十年技术债：XKCD 漫画、10 亿美元承诺与软件形式化验证

紧接着，Brockman 拨开恐慌情绪，指出一个必须正视的事实——**这些漏洞原本就早已存在**（[28:19](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1699s)）。人类写的每一行代码都经不起逐行拷问，历史上**“从未有过哪一位首席信息安全官（CISO）资源过剩”**。他顺口提起那幅令全球程序员会心苦笑的 **XKCD 经典漫画**——整座现代数字文明的摩天大楼，摇摇欲坠地架在某位老哥在地下室里独自维护的一块小小开源积木上；主持人立刻接话补充了 AI 出现前震惊世界的 **Heartbleed（心脏出血）**漏洞作为铁证（[28:44](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1724s)）。

回溯互联网诞生史，Brockman 精准定性了病根（[28:57](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1737s) – [29:44](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1784s)）：**互联网从诞生之初就是为了“连通韧性（resilience）”而非“安全（security）”而建的。** 人类一直走的是事后慢半拍补救的老路——先爆发早期蠕虫与病毒，才想起发明杀毒软件；后来才逐步把明文 **HTTP** 升级为加密 **HTTPS**。如今，积攒数十年的全网技术债正在一朝浮出水面，到了必须集中偿还的历史时刻。

为此，OpenAI 已作出实质性重金投入：**宣布了一项 10 亿美元（$1 billion）承诺**，用于帮助一线网络防御人员获取并部署 OpenAI 模型，主动猎杀野外漏洞，同时与政府部门及全球安全社区协同推进应急响应与安全着陆（[29:52](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1792s)）。

<figure>
  <img src="assets/studio-2.jpg" alt="No Priors 演播室实景：Greg Brockman 身着黑皮衣在木格栅声学墙前双手比划、神情专注地阐释网络安全物理学与安全预算反超逻辑">
  <figcaption>图 5：演播室对谈实景——Greg Brockman 在木质声学墙前手势激昂地剖析“防御者窗口期”：借由 AI 数学证明能力普及软件形式化验证、偿清历史技术债，世界反而有机会比过去从根本上更安全。</figcaption>
</figure>

更令人耳目一新的是，Brockman 并没有把 AI 视作网安的末日，反而看到了**“终局走向一个比过去安全得多的世界”**的罕见契机（[30:16](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1816s)）：
- **用 AI 大规模清偿历史技术债**：过去人力根本无暇顾及的陈年旧账，现在第一次具备了系统性清零的可能；
- **软件形式化验证（Formal Verification）走出象牙塔**：既然大模型已经极其擅长做高难数学证明，**为什么不用它们来直接证明软件的安全属性？** 过去形式化验证技术虽早已存在，却因为极度痛苦、小众且昂贵（主持人脱口而出“painful, niche, expensive”），几乎没人能将其用于真正的大型核心软件；AI 正在改写这一门槛（[30:34](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1834s)）。

### OpenAI 内部安全饱和战：抽调 25% 生产工程师停工排雷

为了证明这不是纸上谈兵，Brockman 披露了 OpenAI 内部刚刚执行的一场教科书级安全实战（[30:51](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1851s) – [31:54](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1914s)）：

> “我们正在迈向这样一个新常态——在 OpenAI 内部我们已经这么做了：**每当一代新的前沿模型出炉，你必须立刻把它用在自己身上，全力寻找自身漏洞，直到彻底‘饱和（saturate）’。** 具体来说，我们直接抽调了大约 **25% 的生产工程师（production engineers）**，明确下令：‘你们手头所有项目全部暂停，现在唯一任务就是做安全加固。’随后我们把当时最强的峰值模型瞄准公司全部基础设施疯狂渗透测试，顺手沉淀了一批便于日后重复运行的自动化安全工具，逐一修补发现的问题，直到这代模型再也挖不出新漏洞为止。”

Brockman 强调，这只是一个不断迭代的飞轮——下一代模型发布时，OpenAI 还会把整个“攻击—修补—饱和”流程再来一遍。与此同时，既然如今越来越多的新代码由 AI 辅助生成，OpenAI 正在直接训练模型**从第一行代码起就原生写出安全代码**，从源头重塑整个软件生态的基因（[31:34](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1894s)）。

当主持人归纳出“短期内可能经历攻防双升、安全事件增多的过渡阵痛期，随后防御端凭借更安全的新代码迎头赶上”这一行业共识时（[31:54](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1914s)），Brockman 给出两点冷静警示（[32:22](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1942s)）：第一，防御者窗口期**不会永远敞开**，必须展开全行业协同响应；第二，未来一家组织的安全水位将同时取决于**两大因子**——既有一次性夯实的**基础安全功底（fundamentals）**，也有持续投入的**AI 主动防御能力等级**，全社会还必须共同思考如何为长期缺乏资源的关键基础设施兜底补课（[32:42](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1962s) – [33:20](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=2000s)）。

### 大胆预言：为何安全支出应大幅反超软件支出

**主持人（[33:20](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=2000s)）：** 你内部抽调 25% 工程师停工治本的做法非常果决，但在现实企业里，让管理层冻结一个季度新功能去还技术债极其痛苦，全世界显然还没下定这个决心。传统上企业的安全预算往往只占 IT 总预算的**低个位数百分比**。站在当下节点，你觉得这个比例应该变成多少？是把传统终端/网络安全工具预算直接翻倍，还是彻底重构？

Brockman 停顿片刻，抛出了令主持人惊叹“这可真是个惊人论断”的全场最强预测（[34:15](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=2055s) – [34:56](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=2096s)）：

> “我有一种强烈的感觉：**网络安全支出实际上应该大幅超过软件支出（vastly outstrip software spend）。** 我真心这么认为——也许我未必完全对，但当你放眼我们即将进入的新世界：编写软件的准入门槛正变得如此低廉、甚至趋近免费（free-ish）。到那时，你想要的绝不仅仅是一段‘软件’，**你想要的是可靠、安全、值得你信赖的软件**。因此，软件的韧性与安全性，反而会成为价值最高、最核心的那一层。”

他进一步以**开源软件供应链（supply chain）**为例佐证这种物理学翻转（[34:56](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=2096s)）：过去极少有公司彻底审计自己的第三方依赖，恶意投毒包或维护者账号被接管一夕击穿大批企业的惨剧屡见不鲜。之所以一直放任 XKCD 漫画里荒诞的“单点脆弱”存在，纯粹是因为精通底层包分析与安全审计的人类专家凤毛麟角，靠人力根本做不到全量审计。主持人随即提到 **Socket** 等新一代第三方安全工具正崛起扫描开源供应链与维护者接管风险（[35:38](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=2138s)）；Brockman 高度认同第三方安全生态的重要性，透露 OpenAI 正与 **CrowdStrike** 等业界伙伴展开深度合作，并在过去数月间推进自身从开发流程安全对齐到赋能全球防御的全面安全转型（[36:07](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=2167s)）。

<figure>
  <img src="assets/fig-3.svg" alt="网络安全物理学剧变：防御者窗口期、OpenAI 内部安全循环与支出倒挂">
  <figcaption>图 6：网络安全物理学剧变全景——趁前沿防御领先扩散攻击的“防御者窗口期”，结合 OpenAI 25% 生产工程师安全饱和循环与安全预算反超软件预算的新经济学，终结 XKCD 式的互联网脆弱底座。</figcaption>
</figure>

---

## 第五章 · 参差智能与“iMac 提手”：确保人类始终稳坐 AGI 驾驶座

*原视频时间轴：[36:44](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=2204s) – [39:13](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=2353s)*

### 以人为本的初心未改：哪怕模型在诸多维度全面超越人类

**主持人（[36:44](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=2204s)）：** OpenAI 一以贯之的鲜明底色是非常“以人为本（pro-human）”，强调人类主体性与人类进步，当初创立的初衷之一就是制衡其他机构、打造能被广泛普惠且正向使用的 AI。置身今天的 AI 行业语境，这种精神内核在 OpenAI 是否依然延续？

**Greg Brockman（[37:04](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=2224s)）：** 这种精神正是我们使命最核心的基石——**“确保 AGI 造福全人类（To ensure AGI benefits all of humanity）”**，而其中的**“人类（humanity）”**二字是重中之重。我们坚信，**人类必须牢牢坐在驾驶座上、掌控自己的未来，这项技术应当用来放大人类主体性（human agency）——哪怕在模型能力超越人类之后亦然**（[37:09](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=2229s)）。

他提醒外界，当代 AI 的能力版图高度**参差不齐（jagged）**，事实上在许多维度上 AI 早已超过任何单一个体——即便退回到 **GPT-4**，其掌握的知识广度就已经远超地球上任何一个人（[37:24](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=2244s)）。但正因为模型越来越强，人类在心理与机制上保有主导权才显得愈发关键。

### 史蒂夫·乔布斯的 iMac 提手隐喻与“人类即 CEO / 董事会”

为了把这一抽象伦理讲得直抵人心，Brockman 援引了一则经典的科技设计掌故（[37:35](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=2255s)）：

> “这让我想到当年**史蒂夫·乔布斯（Steve Jobs）为什么执意在初代 iMac 上装了一只提手**——就是为了让人们切身感受到自己能够掌控这台机器，**‘你随时都可以一把拎起它、把它扔出窗外’**。我认为，完全相同的精神也必须贯彻到 AI 之上。”

沿着这只“iMac 提手”，Brockman 勾勒出人类与超强 AI 共存的清晰分工图景（[38:05](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=2285s) – [38:56](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=2336s)）：未来在诸多领域与维度里，人类的角色将越来越接近 **CEO 或董事会成员**。正如一位 CEO 身边围绕着各路领域专家团队，他们在无数细分专业上拥有更深厚的知识，在许多方向上甚至能提出比你更高明的方案；但真正手握方向盘、给出终极价值裁决的永远是人类自己——

> “归根结底，唯一重要的问题永远是：**你快乐吗？这是你想要的吗？这是真正让你的生活变得更好的东西吗？** 这不只关乎 AI，而是关乎一切技术——**技术存在的意义就是托举人类文明**，它是推动人类生活质量改善最根本的单一引擎。这正是我们应当向 AI 追寻的终极目标，也是 OpenAI 坚信不疑的信念。”

在两位主持人的致谢声中，这场横跨前沿数学、生命科学、交互范式与网络安全物理学的 39 分钟深度对话画上圆满句号（[38:58](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=2338s)）。
