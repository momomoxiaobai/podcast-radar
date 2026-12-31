# 安全支出终将反超软件支出：Greg Brockman 深度拆解数学 400 题突破、新药研发管线、无 UI 主动代理与网安物理学剧变

> **原节目**：[No Priors — The Changing Physics of Cybersecurity and Drug Development with OpenAI President Greg Brockman](https://www.youtube.com/watch?v=AwuTTOJGEi0)（YouTube 原片，全长 `39 分钟`）
>
> **嘉宾**：Greg Brockman（OpenAI 联合创始人兼总裁）｜**主持**：Sarah Guo、Elad Gil
>
> **原发布**：2026-10-15 ｜ **收录更新**：2026-12-31
>
> **阅读说明**：本页为高密度精华摘要；按真实时间轴展开的五章图文深编见 [[tab:transcript|精编文稿]]，100% 英文原声带时间戳实录见 [[tab:verbatim|完整逐字稿]]，关键人物、核心术语与双语金句速查见 [[tab:glossary|人物与术语]]。

<figure>
  <img src="assets/cover.jpg" alt="No Priors 访谈封面：OpenAI 总裁 Greg Brockman 身着黑色皮衣与橄榄绿圆领衫，右侧为立体 OpenAI 标志与橙红大字标题「后 AGI 时代网络与科学的新游戏规则」">
  <figcaption>图 1：2026 年 10 月，OpenAI 联合创始人兼总裁 Greg Brockman 做客 <em>No Priors</em>，围绕 GPT-6 面向超 10 亿用户推送、近 400 道数学开放题获解、新药研发管线重构、全天候主动代理 Dots 与网络安全物理学剧变展开 39 分钟高密度对谈。</figcaption>
</figure>

在 OpenAI 刚刚将 **GPT-6** 推向全球超过 **10 亿**用户、并继 **Astra** 与 DevDay 发布后公布一系列里程碑式数学研究成果之际，OpenAI 联合创始人兼总裁 **Greg Brockman** 做客硅谷头部 AI 播客 *No Priors*，与主持人 **Sarah Guo**、**Elad Gil** 展开了一场直指“后 AGI 时代规则重构”的深度对话。在 39 分钟高度凝练的对谈里，Brockman 抛出了五条足以改写行业认知的结构性判断：

1. **AI 能否创造全新知识已无悬念**：OpenAI 刚刚公开了近 **400 道**重要数学开放题（含百年难题）的自然语言证明——它们不是“四色定理”式的暴力穷举，而是蕴含令领域专家惊叹的新洞察，证明了“算力 + 数据 + 算法”足以大规模加速人类前沿科学发现（[01:59](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=119s)、[05:28](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=328s)）。
2. **新药研发是 OpenAI 的头号科学战线**：传统新药耗时 **15 年**、耗资 **15 亿美元**（其中临床前约 **1.5 亿美元 / 2–3 年**，临床试验超 **14 亿美元 / 12 年**）；人类天生擅长自然语言却极度不擅长生物学，而神经网络没有这种偏见，正从湿实验数据、一年期监管文档撰写到 **N-of-1 罕见病**文献匹配全链路重塑制药物理学（[12:22](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=742s)、[13:39](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=819s)）。
3. **产品形态正在从“文本框”跃向“无 UI 主动代理”**：搭载 Astra 级模型与独立云电脑的主动代理 **Dots** 实现了“人歇机不停”，而 **GPT-6** 兼具“先快答再深思”与实时按需生成微应用的**智能动态界面（Intelligent UI）**；消费级与企业级 AI 终将融合为单一战线，差异只在算力成本与企业治理开关（[18:38](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1118s)、[23:36](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1416s)）。
4. **网络安全进入“防御者窗口期”，安全支出终将大幅反超软件支出**：当 AI 把写软件的门槛压至趋近免费，稀缺价值转向“可靠、安全、可信”；趁前沿防御模型尚领先于广泛扩散的攻击能力，OpenAI 已投入 **10 亿美元承诺**、推出 **Daybreak 计划**并在内部抽调 **25% 生产工程师**停工开展多轮安全“饱和突击”，更首次让**软件形式化验证**具备规模化可能（[27:17](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1637s)、[30:51](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1851s)、[34:15](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=2055s)）。
5. **参差智能时代的“iMac 提手原则”**：即便 AI 在越来越多维度超越个体人类，人类仍须像乔布斯为初代 iMac 装上提手那样牢牢掌握控制权——未来人类将扮演 CEO 或董事会成员的角色，由 AI 专家团队提供洞察，但终极裁决永远取决于“你是否幸福、这是否让你的生活更美好”（[37:04](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=2224s)、[37:35](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=2255s)）。

---

## 一、近 400 道开放题与新药研发管线：AI 正在改写科学发现的物理学

Brockman 借用自行车界名言开篇：**“它永远不会变得更轻松，你只是骑得更快了。”**（[01:28](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=88s)）在他看来，过去一千年驱动人类生活质量跃迁的根本力量始终是科技与科学进步，而本周公布的数学成果标志着历史性拐点——关于“AI 究竟能否产出真正的新知识”，答案已无可辩驳地变成**肯定**（[02:19](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=139s)）。虽然 AI 尚未独立开创全新理论体系，但已成功攻克近 **400 道**重要数学开放问题，其中包括困扰学界百年的难题（[02:35](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=155s)、[05:28](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=328s)）。

自幼怀揣数学家梦想、深受**伽罗瓦（Galois）**与**高斯（Gauss）**四百年时间尺度启发的 Brockman 指出，机器证明正在跨入全新阶段：过去如**四色定理（Four Color Theorem）**依赖计算机暴力穷举海量情形，“毫无美感可言”；而如今数学家在研读 OpenAI 发布的自然语言证明时，频频惊叹模型跨领域调用定理的奇妙思路（[05:43](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=343s)、[05:58](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=358s)）。至于超深奥成果如何被人类理解和验证，他指向两条路径：一是模型持续进化的**心智理论（Theory of Mind）**（他本人离开校园后便靠 Math Academy 与 ChatGPT 重拾高阶数学）；二是 OpenAI 自 **2017 年**起深耕的安全对齐机制——**辩论（Debate）与迭代放大（Iterative Amplification）**（[06:20](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=380s)、[07:18](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=438s)）。正如校验一本未读过全书的摘要极难，但只要引入第二个“挑刺 AI”翻出原书遗漏的关键情节段落，人类无需通读全书即可轻松裁决（[07:41](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=461s)）。

当视角从抽象数学转向 **AI for Science** 与疾病攻克，Brockman 点破了决定学科突破速度的底层公式：**算力 + 数据 + 算法 = 能力 = 成果**（[10:46](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=646s)）。外界常误以为数学率先突破仅因答案容易校验，实则 OpenAI 此次产出的并非易于机检的形式化证明，而是极难核验的**自然语言证明**——真正的分水岭在于**数据丰度**（[09:49](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=589s)、[10:18](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=618s)）。数学与理论物理数据充裕，而生物学深受数据瓶颈掣肘。

即便如此，Brockman 明确将**新药研发（Drug Discovery）**列为 OpenAI 科学议程的**第一优先级**，材料科学紧随其后（[13:10](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=790s)、[15:01](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=901s)）。他的第一性原理极具冲击力：人类大脑是为自然语言演化而来的，面对生物系统却如同面对一门彻头彻尾的外语；**但神经网络没有任何理由在自然语言上比生物学更强**——既然它已征服自然语言，就完全有潜力破译“生物学的语言”（[13:39](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=819s)）。面对传统新药 **15 年、15 亿美元**的漫长管线（临床前仅占 **2–3 年 / 1.5 亿美元**，临床试验吞噬 **12 年 / 14 亿美元以上**），AI 的发力点远不止早期 AlphaFold 式的分子结合预测，而是全链路逐环破壁：
- **补齐基础数据缺口**：结合自动化湿实验（wet labs）与高精度生物仿真，并研发低数据学习技术（[10:31](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=631s)、[11:54](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=714s)）；
- **压缩非理论耗损**：仅撰写临床试验监管申报材料传统上就耗费约 **1 年**，AI 可大幅提速（[11:38](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=698s)）；
- **短期立竿见影的 N-of-1 罕见病**：许多患者的救命药早已沉睡在既有医学文献中，AI 可将“跨文献匹配救命药”大规模推广（[14:34](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=874s)）；
- **以可验证实绩撬动监管**：正如当自动驾驶比人类安全 **10 至 100 倍**时交通规则必将重写，若神经网络在药效与毒性预测上超越传统试验（并辅以各国如澳大利亚与美国之间的监管探索），尽管长期远期副作用仍需真实时间验证，Brockman 预计**约 80% 的潜在红利都将非常迅速地落地**（[16:04](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=964s)、[17:17](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1037s)）。

<figure>
  <img src="assets/fig-1.svg" alt="科学发现物理学：从数学 400 题突破到药物研发 15 年管线重构">
  <figcaption>图 2：Greg Brockman 拆解科学发现的深层物理学——数学凭借充裕数据率先实现近 400 道开放题自然语言证明突破，而新药研发正围绕“破译生物语言、压缩监管耗时、规模化匹配 N-of-1 罕见病”重构 15 年 / 15 亿美元全链路。</figcaption>
</figure>

---

## 二、从对话框到“无 UI”：Dots 主动代理、GPT-6 动态界面与双端融合

谈及 **Astra** 发布与 DevDay 之后最令他惊喜的产品演进，Brockman 毫不犹豫指向了内部与职场高频使用的主动代理 **Dots**（[18:38](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1118s)）。Dots 本质上不是底层模型能力的突变（运行的是 Astra 级模型，配备专属云电脑），而是一次**彻底的交互形态（form factor）革命**：它全天候在线，“你停止工作，它继续工作”（[18:46](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1126s)、[19:38](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1178s)）。

Brockman 分享了极具画面感的个人日常：他在整个工作生活中只运行**一个** Dot，还把图标换成了**一只小猫头鹰**（[20:01](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1201s)）。这只“猫头鹰”同时贯通他的邮箱、Slack、日历、在研项目与近期追问——每天清晨醒来，它已梳理好承诺要发却尚未发出的消息与待办清单，甚至主动预警他从未要求检查的日程冲突（例如提醒他必须提前离会才能赶上下一场安排）（[18:55](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1135s)）。

由此延伸到产品终局，Brockman 给出两点鲜明判断：
- **“最好的 UI 是没有 UI” + 实时生成界面**：ChatGPT 始于一个文本框，但未来连文本框都将消失——你可以像今天使用 Dots 一样，直接通过语音、电话、Slack 或 iMessage 随时呼唤它（[23:36](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1416s)、[25:04](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1504s)）。随着 **GPT-6** 全量上线，模型不仅学会了**思考时间校准**（先给快速回应，后台继续深思后再补全更精准详尽的答案），还推出了**智能动态界面（Intelligent UI / Generative UI）**：平时没有需要学习的固定按钮与菜单，一旦遇到订机票比价或“组装一辆自行车”这类需要复杂可视化交互的场景，AI 会在瞬间为你量身生成一款一次性专属微应用（[25:44](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1544s)、[26:01](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1561s)）。
- **消费级与企业级终将融合**：两者本质并无鸿沟，核心区别仅在**算力成本分层**（如将记忆功能普及给庞大的 ChatGPT 免费用户层耗费了巨大工程投入，而职场高 ROI 场景天然愿意购买峰值算力）与**企业治理权限**（管理员、安全团队及功能开关导致“无 UI 状态下如何告知用户某功能被管理员禁用”的新课题）（[20:31](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1231s)、[23:55](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1435s)）。OpenAI 独有的优势在于同时手握消费级 ChatGPT 生态与领先的编程及企业业务，战略上正将两条战线合二为一；而在 AI 极大拉低创业门槛的“创业者文艺复兴”浪潮下，个人与企业的界限本身也在加速消融（[22:07](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1327s)、[22:34](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1354s)）。

<figure>
  <img src="assets/fig-2.svg" alt="交互范式三阶段跃迁：从对话框到 Dots 主动代理与无 UI 动态界面">
  <figcaption>图 3：AI 产品形态正沿着“被动文本框 → 全天候主动代理 Dots → 无 UI ＋ 按需实时生成微应用”三阶段跃迁，同时打破消费级与企业级的传统边界。</figcaption>
</figure>

---

## 三、网络安全物理学剧变：防御者窗口期、25% 工程突击与预算倒挂

全篇最具爆破力的观点落在后半程的网络安全深水区。Brockman 警示，绝大多数人尚未真正内化**网络安全物理学正在发生何等剧变**——我们此刻正站在至关重要的**“防御者窗口期（The Defender’s Window）”**（[27:17](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1637s)）。当前最顶尖的前沿安全能力尚掌握在少数实验室手中、可用于武装防御方，但全球各模型提供商的公开网络攻击能力正随着每次模型迭代步步抬升——前兆已然显现，例如**韩国已发生多起由不同 AI 模型驱动的高调银行黑客事件**（[27:32](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1652s)）。

深入肌理，这场危机并非 AI 凭空制造，而是互联网数十年历史遗留的**全网级技术债**集中总爆发：早期互联网是为“连通韧性”而非“安全”设计的，防病毒与 HTTP 升级 HTTPS 均属事后打补丁，正如经典的 **XKCD 漫画**与 **Heartbleed 漏洞**所讽刺，全球关键数字基建往往压在地下室里某位开源维护者的一小段代码之上，而历史上“从未有过哪位 CISO 预算过剩”（[28:19](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1699s)、[28:57](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1737s)）。

| 核心维度 | 传统互联网安全旧范式 | AI 重塑后的新安全物理学（Greg Brockman 判断） | 访谈实证与关键动作 |
| :--- | :--- | :--- | :--- |
| **攻防时间窗口** | 被动响应，出事后再补丁（早期蠕虫 → 杀毒 / HTTPS） | **防御者窗口期**：前沿防御能力短暂领先广泛扩散的攻击能力 | 韩国银行已现模型驱动入侵前兆；OpenAI 推出 **Daybreak 计划**并作出 **10 亿美元**防御承诺（[27:17](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1637s)、[29:52](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1792s)） |
| **安全研发投入占比** | 长期仅占 IT 预算的**低个位数百分比**，CISO 普遍捉襟见肘 | **安全支出应大幅反超软件开发支出**（软件本身趋近免费，可靠与可信成为稀缺层） | 呼吁全行业重构预算比例；联手 **CrowdStrike**、第三方供应链审计工具 **Socket** 协同联防（[34:15](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=2055s)、[36:07](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=2167s)） |
| **漏洞排查与修补** | 依赖稀缺人工安全专家，几乎无企业能全面审计开源供应链 | **代际模型安全饱和循环**：每发布一代新模型，即全量扫荡自身设施直至“饱和” | OpenAI 内部抽调 **25% 生产工程师**全面停工，用峰值模型渗透自身基建修补至饱和并沉淀工具（[30:51](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1851s)） |
| **代码安全保证方式** | 事后测试抽检；形式化验证过于昂贵、痛苦且小众 | **原生安全代码生成 + 形式化验证普及**：借模型数学证明能力直接证明软件安全属性 | 训练模型从第一行代码起即输出安全代码，用 AI 偿清历史技术债（[30:34](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1834s)、[31:34](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1894s)） |

面对主持人追问企业安全预算究竟该翻倍还是重构，Brockman 给出了全片最具传播力的核心论断（[34:15](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=2055s)）：

> “我有一种强烈的直觉：**网络安全支出实际上应该大幅超过软件本身的支出。**……当写软件的门槛变得近乎免费时，你想要的不再仅仅是‘软件’，而是**可靠、安全、值得你信赖的软件**。”

在实践层面，OpenAI 不仅通过 **Daybreak 计划**与 **10 亿美元承诺**赋能一线防御者、协调政府与社区响应，还在公司内部率先垂范：直接冻结了约 **25% 生产工程师**的全部日常项目，命令其全员转入安全加固，用当时最强的峰值模型轮番攻击公司全部基础设施并修补漏洞，直到把该代模型能发现的问题“挖到饱和”，未来每出一代新模型都将重复这一循环（[30:51](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1851s)）。如果防御界抓住窗口、把数学证明能力嫁接到**软件形式化验证**并训练 AI 原生编写安全代码，人类完全有机会迎来一个**比过去根本上更安全的世界**（[30:16](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1816s)）。

<figure>
  <img src="assets/fig-3.svg" alt="网络安全物理学剧变：防御者窗口期、OpenAI 内部安全循环与支出倒挂">
  <figcaption>图 4：趁前沿防御模型尚领先公开扩散攻击的“防御者窗口期”，企业必须借鉴 OpenAI 25% 工程师安全饱和突击模式，顺应软件趋于免费、安全预算反超软件预算的底层经济学倒挂。</figcaption>
</figure>

---

## 四、参差智能时代的“iMac 提手”：人类必须始终稳坐驾驶座

对话尾声回归 OpenAI 最根本的价值观拷问：随着模型能力全面逼近甚至超越个体人类，OpenAI 早期“以人为本、扩大人类主体性（human agency）”的初心是否仍在延续？（[36:44](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=2204s)）

Brockman 重申 OpenAI 使命的核心关键词正是“**人类（humanity）**”——确保 AGI 造福全人类，让人类始终牢牢坐在驾驶座上（[37:04](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=2224s)）。他坦言，当代 AI 呈现出显著的**参差不齐（jagged）**特征，其实早在 **GPT-4** 时代模型的知识广度就已远超任何单个人类（[37:24](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=2244s)）。但他随手举了一个极富温度的科技史典故：当年**史蒂夫·乔布斯（Steve Jobs）**执意在初代 **iMac** 顶部加装一只提手，只为让普通用户心里踏实——觉得自己牢牢掌控着机器，“随时可以拎起来把它扔出窗外”（[37:35](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=2255s)）。

在 Brockman 描绘的未来图景中，同样的精神必须贯穿 AI 时代：人类在各个领域的角色将越来越接近 **CEO 或董事会成员**——你麾下拥有具备深厚专业知识、在诸多维度点子比你更好的 AI 专家团队，但唯有人的判断与价值观拥有终极否决权，一切技术最终只服务于三个朴素问题：**“你快乐吗？这是你想要的吗？它真的让你的生活变得更好了吗？”**（[38:05](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=2285s)）

---

## 编辑说明

- **一手信源核验**：本文严格依据 *No Priors* 完整英文原声逐字稿（2026-10-15，YouTube ID `AwuTTOJGEi0`，共 413 条带时间戳片段）精编，所有数字、案例、人名与时间轴均逐句回查原始记录，零编造、零脑补。
- **语音识别校准**：原自动转写文本中的若干专有名词识别误差（如 `Allah` → `Elad`、`Gawa` → `Galois`、`end of one diseases` → `N-of-1 diseases`、`astro` → `Astra`、`CSO` → `CISO`、`X-KCD` → `XKCD`、`heart blade` → `Heartbleed`、`HDP/HDP, yes` → `HTTP/HTTPS`、`Crowd Strike` → `CrowdStrike`、`GPD 4` → `GPT-4`、`teens/ape knowledge` → `teams/deep knowledge` 等）已结合上下文严格校核还原，同时洁净剔除文末播客订阅口播；如需逐句对照原声实录，请切换至 [[tab:verbatim|完整逐字稿]]。
