# 以行动重建信任：黄仁勋回归首访，拆解算力留权租赁、开源网安蜂群与 60 人分布式帝国

> **原节目**：[No Priors — A Conversation with Jensen Huang: Rebuilding Trust Through Action](https://www.youtube.com/watch?v=RW2ExRs1U3o)（YouTube 原片，全长 `39 分钟`）
>
> **嘉宾**：Jensen Huang（黄仁勋，NVIDIA 联合创始人兼 CEO）｜**联合访谈**：Sarah Guo（*No Priors* 主持人）、Gavin Baker
>
> **原发布**：2026-12-22 ｜ **收录更新**：2026-12-31
>
> **阅读说明**：本页为高密度精华摘要；按时间轴展开的六章图文深编见 [[tab:transcript|精编文稿]]，100% 英文原声带时间戳实录见 [[tab:verbatim|完整逐字稿]]，关键人物、核心机制与双语金句速查见 [[tab:glossary|人物与术语]]。

<figure>
  <img src="assets/cover.jpg" alt="No Priors 特别节目封面：黄仁勋身着黑色外套神情肃穆，右侧配绿色英伟达标识与「REBUILDING TRUST THROUGH ACTION」大字标题">
  <figcaption>图 1：2026 年 12 月，黄仁勋在经历持续一个月的深刻个人风波后重返 <em>No Priors</em> 年度特别访谈。他在镜头前以一声“谦卑（Humble）”开场，首次公开直面个人过失，并系统阐述英伟达迈向全球关键基础设施的全面重构方案。</figcaption>
</figure>

2026 年 12 月，在经历持续约 30 天的个人生活风波与随之引发的治理大考后，NVIDIA 联合创始人兼 CEO **黄仁勋（Jensen Huang）** 做客科技播客 *No Priors* 年度特别节目，接受 **Sarah Guo** 与 **Gavin Baker** 长达 39 分钟的直面追问。从承认婚外情带来的家庭与组织创伤开始，黄仁勋迅速将视野拉升至国家安全、商业模式重构、开源网安与组织架构深水区，抛出五条直击本质的结构性判断：

1. **个人过失敲响“关键基础设施”警钟**：英伟达已从高速科技公司蜕变为全球数十万家企业与美国国家安全共同依赖的**关键基础设施**，“我的个人错误没能只停留在个人层面”；信任不能靠口头修复，必须由董事会主导的五项硬核治理行动兑现。
2. **AI 是“五层蛋糕”式全面工业革命**：AI 本质是 **24/7 制造智能** 的制造业革命——目标是美国芯片占全球 **80%–90%**、云与模型占 **90%**、全美 **100%** 新老企业受益，并借 **50 年来最好的蓝领就业周期** 创造数百万电工与建筑岗位，重塑“建造者之国”。
3. **商业模式剧变：从“卖芯片”到“保留所有权租赁”**：为堵住跨越千家上下游企业的出口管制泄漏，英伟达在向高信任伙伴直售的同时，对**存疑区域永久保留所有权、以租代售**，实现数十年物理与数字全周期追踪直至报废处置，并依托通用性、可替代性与软件升级将其锻造成全球最庞大的**经常性收入**业务之一。
4. **免费开源“蜂群”重构网安不对称，联盟打造“超级专用智能”**：打破“模型公司引发风险却索取 90% 高毛利灭火”的困局，企业 **99%** 的网安工作应交由近乎免费的开源模型**蜂群**承担；英伟达在 **Cosmos、GR00T、Alpamayo、BioNeMo** 定义前沿，并借 **Nemotron 4** 联手 **Mistral 5、Perplexity、Cognition**，让沃尔玛、埃克森美孚、福特等传统巨头通过后训练拥有击败通用大模型的**超级专用智能**。
5. **60 人分布式帝国不设指定接班人，新增“临时首席运营团队”**：60 位直属高管绝非微观管理，而是以透明赋能、平级无审批直连的**松耦合分布式计算系统**，专为**极限协同设计**而生；英伟达仍坚决不设“指定接班人”（提拔 1 人等于瞬间降级其余 59 人并在其背后立靶），但已补齐突发缺位短板，由**芯片与系统供应链、销售体系及 CFO** 组成**临时首席运营团队**。

---

## 一、谦卑认错与“五层蛋糕”：一场 24/7 制造智能的全面工业革命

开场面对 Sarah Guo “过去一个月对你和英伟达极不寻常”的直球追问（[00:33](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=33s)），黄仁勋吐出的第一个词是 **“谦卑（Humble）”**（[00:39](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=39s)）。他公开承认对妻子不忠、深感羞耻地有过婚外情，伤害了妻子、家人，也因英伟达的特殊分量伤害了并肩创业的员工与信赖公司的美国公众（[01:07](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=67s)）。在立誓把沉痛教训转化为成为最好父亲、丈夫与领导者的动力后，他干脆回应回归确认：**“我 100% 回来了。”**（[02:01](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=121s)）

谈及如何帮助美国与社会赢得 AI，黄仁勋重申标志性的**“五层蛋糕（Five-Layer Cake）”**全栈观：AI 不是少数明星实验室的孤岛游戏，而是数代人一遇的完整工业革命，每一层彼此依存，同时每一层都必须在全球市场取胜（[02:34](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=154s)、[03:10](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=190s)）：

| AI 五层蛋糕层级 | 国家竞争力目标与锚点 | 产业外溢与核心落脚点 | 原片时间轴 |
| :--- | :--- | :--- | :--- |
| **第一层 · 可持续能源** | 展开“史上前所未有”能源投资 | 筑牢全天候算力工厂的物理动力底座 | [02:51](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=171s) |
| **第二层 · 芯片与计算栈** | 美国芯片栈占全球 **80%–90%** | 英伟达继续领跑并拉大代差，守住核心超能力 | [03:21](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=201s) |
| **第三层 · AI 云与数据中心** | 美国 AI 云与数据中心占全球 **90%** | 将数据中心转化为 24/7 运转的智能制造工厂 | [03:28](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=208s) |
| **第四层 · AI 基础模型** | 美国闭源与开源模型占全球 **90%** | 闭源通用与开源联盟并进，保障计算多样性 | [03:33](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=213s) |
| **第五层 · 全行业应用层** | **100%** 美国企业受益（150 年老店至 150 天初创） | 打破“唯模型巨头独大”叙事，带动实体全盘升级 | [03:37](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=217s) |

最令黄仁勋振奋的，是 AI 正在逆转美国过度偏向信息白领的经济结构，让美国重新成为建造芯片、超算、机器人、火箭与船舶的**“建造者之国”**（[04:12](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=252s)）。他精辟界定：**“谁能想到 AI 本质上是个制造业问题？你正在 24/7 全天候地制造智能。”**（[05:03](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=303s)）Gavin Baker 指出这构成了“整整 50 年来对建筑工人与电工最好的蓝领红利”（[05:31](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=331s)）；黄仁勋补充称，全美正由此催生**数百万个岗位**且大量落在小城镇，科技界必须学会真正融入并回馈地方社区（[05:40](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=340s)）。

---

## 二、从卖芯片到保留所有权：商业模式革新与五大行动重建信任

关于英伟达在国家安全中的定位，黄仁勋强调首要超能力仍是**稳居技术最前沿**（[06:39](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=399s)）。然而计算产业已膨胀至数万亿美元、即将跃居世界第一，链条横跨上千家企业乃至层层隐蔽的间接供应商；在传统“买断售卖”模式下，即便直客严守出口管制，一旦所有权层层转手，高价值芯片仍难避下游**泄漏（leakages）**（[07:36](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=456s)、[08:28](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=508s)）。

为此，黄仁勋宣布英伟达将作为全行业表率推行**双轨制商业模式革新**（[09:02](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=542s)）：对最可信的美国与全球核心伙伴仍直接出售芯片；但在**任何存疑区域，英伟达在整个供应链中永久保留技术所有权，实质从“售卖”转向“租赁”**（[09:51](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=591s)）。一旦不交出所有权，英伟达便可在数十年周期内——直至最终报废处置（disposition）——从物理与数字双维度精准掌握资产去向，不再轻信客户单方面声称设备已寿终正寝（[14:46](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=886s)、[15:04](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=904s)）。

面对 Gavin Baker 对股东价值的追问（[09:40](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=580s)），黄仁勋算清了三方共赢大账：租赁大幅压低生态伙伴部署大规模基建的前期资本门槛；而英伟达算力兼具**高度通用性、跨模型可替代性**与**软件持续升级带来的超长耐用性**，能实现远超硬件买断的长周期变现，有望成就**“全球最庞大的经常性收入业务之一”**（[10:23](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=623s)、[11:06](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=666s)）。

<figure>
  <img src="assets/fig-1.svg" alt="以行动重建信任：英伟达资产留权租赁模式与五维治理体系">
  <figcaption>图 2：英伟达“关键基础设施化”双支点——左侧以双轨留权租赁封堵供应链泄漏并激活长周期经常性收入，右侧以董事会主导的五大治理行动将信任重建落到实处。</figcaption>
</figure>

在“守法合规只是起点”的共识下，面对 Sarah Guo “不能只靠设一位首席合规官”的拷问（[12:48](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=768s)），黄仁勋提出**“用行动重建信任”**并披露董事会启动的五大改革（[13:00](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=780s)–[16:55](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=1015s)）：① 设立跨全司的**首席合规官（CCO）**，同时列席高管层并直报董事会，统管行为合规至出口管制全链条；② **首次全职招入美国情报界资深老兵**，与美政府常态化共享情报并第一时间上报终端用途风险；③ 将原本深埋基层的**物理安保**提级，覆盖员工安全与设备成型后长达数十年的全生命周期管控；④ 全面强化**网络安全**；⑤ 赋能董事会深度监督英伟达前沿模型 **AI 安全**、全栈合规与**外部审计**。

---

## 三、开源“蜂群防御”与超级专用智能：防止少数巨头吞噬经济

针对业内“前沿模型公司点燃网安风险却企图收取 **90% 毛利** 灭火”的尖锐批评（[17:28](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=1048s)），黄仁勋强调 AI 不是裸模型，而是**“模型 + 执行框架（Harnesses） + 工具权限”构成的系统**（[18:04](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=1084s)）。虽然 1% 极端难题仍可调用昂贵闭源模型，但每家企业 **99%** 的网安工作应交由开源免费模型完成：面对 1 个攻击模型，必须用**铺天盖地的免费防御模型蜂群（swarms）**构建能力不对称——**“除非防守一侧近乎免费，否则不可能存在不对称优势。”**（[18:41](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=1121s)–[19:22](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=1162s)）目前 **CrowdStrike、Palo Alto Networks、Cisco** 等安全龙头正依托开源底座与内部后训练落地这一防线（[19:31](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=1171s)）。

<figure>
  <img src="assets/fig-2.svg" alt="开源不对称网安防御与英伟达五大领域超级专用智能联盟架构">
  <figcaption>图 3：上层揭示免费开源模型“蜂群”如何破解 90% 高毛利网安困局；下层呈现英伟达五大开源版图如何通过联盟与自主后训练，将前沿能力转化为各行业的“超级专用智能”。</figcaption>
</figure>

面对“美国最重要开源 AI 公司”的定位追问（[19:49](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=1189s)），黄仁勋盘点了英伟达五大开源家族：语言 **Nemotron**、物理 AI **Cosmos**、人形机器人 **GR00T**、导航机器人 **Alpamayo** 及生物学 **BioNeMo**，直言**“除语言外，我们在其余四大领域直接定义前沿”**（[20:15](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=1215s)–[20:51](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=1251s)）。而在语言赛道，英伟达选择以 **Nemotron 4** 底座联合 **Mistral**（其 **Mistral 5** 即基于 Nemotron 4 打造）、**Perplexity** 与 **Cognition** 等伙伴微调强化学习（[20:58](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=1258s)）。他承认 **OpenAI、Anthropic、Gemini、Grok（马斯克）与 Muse** 将称雄通用大模型，但英伟达押注的是垂直场景足以击败通用模型的**“超级专用智能”**——只要守住近前沿开源底座，**沃尔玛、埃克森美孚、福特**等传统公司便能自主后训练，防止少数模型巨头吞噬国民经济，让每家美国企业都成为智能公司（[22:04](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=1324s)–[22:50](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=1370s)）。

---

## 四、“造机器的机器”与 30 天继任大考：60 人分布式帝国如何进化

谈及自我进化与外界对“60 位直属下属、事必躬亲”的质疑（[23:27](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=1407s)），黄仁勋揭示自己最引以为傲的并非单款芯片，而是**“造出所有机器的那台机器”**——即由**人才、组织架构与文化操作系统**构成的英伟达公司本身（[24:20](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=1460s)）。因为打造前所未见的 AI 超级系统要求 GPU、CPU、网络、交换机、算法与数学完全平权，英伟达发明了**极限协同设计（Extreme Co-Design）**：负责 **SerDes**、下代 **SM**、**解耦推理**与机电背板（spine）的团队，连同供应链与生态市场团队，全部提拔至顶层同桌求解（[25:45](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=1545s)–[26:59](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=1619s)）。

针对 60 人扁平架构如何避免决策减速（[32:19](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=1939s)），黄仁勋给出了反直觉解答：这 60 位横跨**核心技术、垂直市场与公司职能**的 E-Staff 本质是“CEO 孵化器”与**松耦合分布式计算系统**（[32:53](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=1973s)–[34:15](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=2055s)）。拒绝两三人闭门决策，而是让全员同屋议事、**以透明和认知赋能**；平级节点无需请示上级即可直连协作，CEO 仅调度两三个部门啃不下的最硬跨界难题——**“微观管理恰恰是我们所做之事的反面，对齐与赋能才是全部。”**（[34:38](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=2078s)–[36:06](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=2166s)）

<figure>
  <img src="assets/fig-3.svg" alt="英伟达 60 人分布式计算组织架构、极限协同设计与继任双轨机制">
  <figcaption>图 4：左侧解构 60 位 E-Staff 如何以松耦合分布式节点实现无审批直连与极限协同设计；右侧展现 30 天大考后“准 CEO 深池 + 临时首席运营团队”的双轨继任进化。</figcaption>
</figure>

然而，过去 30 天也残酷压力测试了这套体系的唯一弱点——**继任计划**（[27:25](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=1645s)）。黄仁勋依然坚决反对钦定单一“指定接班人（heir apparent）”：**“选定 1 人并非提拔 1 人，而是瞬间降级另外 59 人”**并在其背后立靶、破坏平权协作（[29:20](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=1760s)）。但他坦承自己此前缺少应对“被公交车撞了——最近我真觉得被撞了一回”的突发接管机制，因此已与董事会书面落地全新继任体系，正式增设由**芯片与系统供应链、销售体系与 CFO** 构成的**临时首席运营团队（Interim Chief Operating Team）**，预先就位以确保突发缺位时季度执行不掉半拍（[29:54](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=1794s)–[31:52](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=1912s)）。

节目最后，谈及风波期间员工寄来的海量支持信件，黄仁勋数度停顿动容（[36:49](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=2209s)）。短暂“从外部回望英伟达”，让他惊觉**“这家公司比我们自己以为的还要伟大得多”**（[37:14](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=2234s)）。怀着深切感恩与正在加速的创新势头，他立约要比以往任何时候都更努力、做得更好：**“我迫不及待想看到一年后的英伟达会是什么模样。”**（[38:44](https://www.youtube.com/watch?v=RW2ExRs1U3o&t=2324s)）

---

## 编辑说明

- **信源与校核**：严格依据 *No Priors* 特别节目（2026-12-22，YouTube ID `RW2ExRs1U3o`，39 分钟，407 条带时间戳原声转写）精编，所有数据、实体与时间轴逐句核验，零编造。
- **语音识别校准**：已依上下文还原原字幕少量 ASR 误差，如 `five letter cake`（`five-layer cake`）、`cheap compliance officer`（`Chief Compliance Officer`）、`political networks`（`Palo Alto Networks`）、`extreme code design`（`Extreme Co-Design`）、`heir parents`（`heir apparent`）、`Mistraw`（`Mistral`）、`Groc`（`Grok`）与 `Serdes`（`SerDes`）。
- **完整实录**：本片无中插商业广告，精编文稿仅略去片尾 11 秒频道订阅导流（`38:58–39:09`）；完整原声实录见 [[tab:verbatim|完整逐字稿]]。
