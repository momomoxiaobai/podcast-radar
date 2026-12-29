# DeepSeek 震撼弹背后的算力真相：芯片三轴、超级集群与中美 AI 终局（精编文稿）

> **节目来源**：[Lex Fridman Podcast #459 · DeepSeek, China, OpenAI, NVIDIA, xAI, TSMC, Stargate, and AI Megaclusters](https://www.youtube.com/watch?v=_1f-o0nqpEI)（[官方逐字稿](https://lexfridman.com/deepseek-dylan-patel-nathan-lambert-transcript)）
>
> **嘉宾与主持**：Dylan Patel（SemiAnalysis 创始人兼首席分析师）、Nathan Lambert（艾伦人工智能研究所 AI2 研究科学家、Interconnects 作者）｜**主持**：Lex Fridman
>
> **原发布**：2025-02-03（全长 5 小时 6 分钟）｜**收录更新**：2026-12-29
>
> **章节索引**：[第一章 拆解 DeepSeek-V3 与 R1](#ch-1) · [第二章 出口管制与台积电三孤岛](#ch-2) · [第三章 芯片三轴与推理低价真相](#ch-3) · [第四章 文化后门、审查与 RL 魔力](#ch-4) · [第五章 杰文斯悖论与 2.2 GW 集群](#ch-5) · [第六章 终局竞争、Stargate 与千年文明](#ch-6)
>
> **阅读说明**：本文依据 5 小时 6 分钟官方逐字稿精编为六大章节，忠实保留核心数据、硬核架构论证、现场实测与攻防交锋。三分钟要点见 [[tab:digest|精华摘要]]，英文原始逐字稿见 [[tab:verbatim|完整逐字稿]]，人物与术语见 [[tab:glossary|人物与术语]]。

<figure>
<img src="assets/cover.jpg" alt="Lex Fridman Podcast #459 封面：Nathan Lambert（左）与 Dylan Patel（右）">
<figcaption>图 0：Lex Fridman Podcast #459 封面。本期录于 DeepSeek-R1 引爆全球舆论与美股震荡之际，全长逾五小时，横跨底层 GPU 汇编、晶圆供应链、超级数据中心与中美 AI 战略博弈。</figcaption>
</figure>

开场白中，Lex Fridman 特别补录了一段录制后发布的 **OpenAI o3-mini** 体验点评（[00:01:08](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=68s)）：o3-mini（尤其是 o3-mini-high）在体感与工程头脑风暴上极强，但 DeepSeek-R1 不仅基准相近、价格更低，而且**开放权重并完整展示原始思维链**（o3-mini 仅给摘要）。Lex 断言：“无论未来涌现多少更强模型，‘DeepSeek 时刻’都是真实的——五年后回望，它仍是科技史与地缘史的转折点。”

---

## 第一章 拆解 DeepSeek-V3 与 R1：开放权重、架构突围与“500 万美元”冰山

*原视频时间轴：[00:03:33](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=213s) – [00:58:58](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=3538s)*

### 开放权重 vs 真正开源：谁在窃取你的数据？

**Lex Fridman**（[00:03:33](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=213s)）：公众对 DeepSeek-V3 和 R1 既好奇又困惑。Nathan，先从宏观上讲清楚它们究竟是什么？为什么大家总强调“开放权重（Open Weights）”而非“开源”？

**Nathan Lambert**：DeepSeek 在 2024 年 12 月 26 日发布了混合专家（MoE）聊天模型 **DeepSeek-V3**，紧接着在 2025 年 1 月 20 日发布了推理模型 **DeepSeek-R1**。二者共享同一个经过万亿级互联网文本自回归预训练得到的基座模型 **DeepSeek-V3-Base**——基座只负责续写句子，而 V3 走的是指令微调（SFT/IFT）加人类偏好对齐（RLHF）的传统后训练路线，对标 GPT-4 与 Llama 405B；R1 则在基座上引入大规模**可验证强化学习（RL）**，通过数学精确答案、代码单元测试等客观判分反复试错，解锁长思维链推理（[00:12:11](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=731s)）。

至于“开放权重”，指的是你可以自由下载模型参数矩阵，但未必附带训练代码和训练数据。在我们 AI2（艾伦人工智能研究所）看来，真正开源应公开数据、代码与权重——因为**数据清洗与质量才是决定模型上限的第一要素**，没有数据与代码，外界复现成本会高出许多。不过在前沿模型里，DeepSeek 已属最慷慨的“好人”：论文细节极度扎实可操作，且 R1 采用毫无商业与蒸馏限制的 **MIT 协议**，比 Llama 3 的自定义协议宽松得多（[00:08:13](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=493s)）。

**Lex Fridman**（[00:10:25](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=625s)）：很多人担心中国模型会窃取美国用户隐私，开放权重在这点上意味着什么？

**Nathan Lambert**：下载下来的权重本质上只是庞大的数字矩阵。你可以把它拷进家里一台彻底断网的电脑里运行，数据 100% 掌握在自己手里。**真正接触你数据的从来不是模型权重，而是托管它的服务器**——你用 DeepSeek 官方向中国机房发请求，或用 Perplexity、OpenAI，你信任的都是托管方而非权重本身（[00:10:55](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=655s)）。

谈到直观体验，Lex 现场展示了一段 R1 的推理截屏（[00:22:25](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=1345s)）：他向 R1 提问“请给出一个关于人类真正新颖的洞察”。R1 整整思考了 **157 秒**，在完整可见的意识流里不断自我反驳——先想到人类独有的“元情绪”（为自己的愤怒感到内疚），随即自问“这够新颖吗？是不是太老套了？”，又探讨认知失调，宛如詹姆斯·乔伊斯的意识流小说。最终它交出的答案令人拍案叫绝：*“人类本能地把自私欲望转化为合作系统——通过集体假装金钱、法律、权利等抽象规则真实存在；这些共享幻觉如同‘游戏’，悄悄把竞争引导为造福群体的燃料。”*

### 超高稀疏 MoE、MLA 与下潜至 PTX 的底层狂飙

**Lex Fridman**（[00:25:16](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=1516s)）：接下来进入最震撼的问题：DeepSeek 凭什么把训练成本压得这么低？

**Dylan Patel**：核心效率来自两项架构支柱，加上一批令人发指的底层实现细节。第一是**混合专家架构（MoE）**。像 Llama 70B、405B 都是稠密模型，每生成一个 Token 都要把全部参数算一遍；而 MoE 把 Transformer 里占权重主体的前馈网络（MLP）拆成众多“专家”，每次仅路由激活一小部分。DeepSeek 总参数超 6,000 亿，拥有比 Llama 405B 更大的知识压缩空间，但每次推理和训练**仅激活约 370 亿参数**。更惊人的是它的**稀疏度**：早期开源代表 Mixtral 是 8 选 2（稀疏度 4 倍），DeepSeek 直接干到了 **256 选 8（稀疏度 32 倍）**（[00:35:19](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=2119s)）。

**Nathan Lambert**：高稀疏 MoE 极难驯服，传统做法靠“辅助损失（Auxiliary Loss）”强迫路由器把任务均匀分给所有专家，但这会与“预测下一个词”的主目标打架，违背《苦涩的教训（The Bitter Lesson）》里“尽量减少人为先验”的精神。DeepSeek 取消了辅助损失，改在路由里加一个动态更新的偏置参数，在每批数据后微调专家负载，用极低干扰解决了专家闲置难题（[00:36:08](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=2168s)）。第二项支柱则是**多头潜在注意力（MLA）**，借助低秩近似大幅压缩 KV Cache 显存，还要与旋转位置编码（RoPE）做精巧兼容，实现复杂度极高（[00:30:21](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=1821s)）。

**Dylan Patel**（[00:32:01](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=1921s)）：但真正体现“需求是发明之母”的，是他们绕过了英伟达的标准集合通信库 **NCCL**。因为合法卖进中国的 H800 被阉割了片间互联带宽，而 32 倍稀疏的 MoE 跨节点通信压力又极大，DeepSeek 团队直接下潜到类似汇编层的 **PTX**，在 GPU 一百多个流多处理器（SM）之间**亲手编排调度**：明确指定哪几个 SM 算模型矩阵、哪几个 SM 做 All-Reduce / All-Gather 通信，并高速切换。这种代码的代价是强耦合于特定架构与尺寸，一旦改模型就可能推倒重来，多数美国大厂不愿花这份苦工，但算力受限的 DeepSeek 把它做到极致（[00:42:12](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=2532s)）。

### Loss Spike 惊魂、“微波炉帮”轶事与 5 万张 GPU 的真实底座

聊起按下百万级训练按钮的心理煎熬，两位嘉宾讲出一段极其鲜活的一线日常（[00:43:33](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=2613s)）。Dylan 说，和前沿实验室研究员吃晚饭时，他们每隔十分钟就要掏出手机瞄一眼，不是在回微信，而是在死盯 **Loss（损失函数）曲线**有没有飙升（Loss Spike）——尤其是用了 MoE 和低精度 FP8 后，稍有不慎就前功尽弃。Nathan 笑着分享了 AI2 早期翻车的经典案例：模型突然发生剧烈 Loss 尖峰，排查后发现训练数据里混进了一个叫 **`r/microwavegang`** 的 Reddit 板块——里头所有人发帖全是连续几百个字母 `mmmmmm...`，底下评论全是 `beep beep`（模拟微波炉嗡嗡声），把正常预测文本的模型直接整崩溃了（[00:43:56](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=2636s)）。他同事 Dirk Groeneveld 还把异常分为“快尖峰”（跳过坏数据就能恢复）和“慢尖峰”（缓慢爬坡后彻底炸毁，必须大幅回滚）。有时曲线停滞不代表失败，而是正在经历**顿悟（Grokking）**前夜。正因小规模实验结论未必能平移到超大集群，每次砸入全部算力启动主训都是一场赌命的 **“YOLO Run”**——Dylan 认为史上最硬核的 YOLO 是 2022 年 OpenAI 在谷歌全员不看好 MoE 的情况下，压上全部家当和数月 100% 算力硬赌 GPT-4（[00:50:25](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=3025s)）。

<figure>
<img src="assets/fig-1.svg" alt="DeepSeek 公开训练成本的冰山结构与 R1 推理价格 30 倍落差的四重成因">
<figcaption>图 1：DeepSeek 成本神话拆解。公开的 2,000 张 H800 与 500–600 万美元仅涵盖 V3 基础预训练，水面之下隐藏着 2–4 倍消融实验、R1 后训练以及 SemiAnalysis 估算的约 5 万张 GPU 共享底座。</figcaption>
</figure>

**Lex Fridman**（[00:51:19](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=3079s)）：那 DeepSeek 到底有多少卡？论文里的 2,000 张 H800 是真的吗？

**Dylan Patel**（[00:51:30](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=3090s)）：必须先看它的母公司**幻方量化（High-Flyer）**。这是一家靠 GPU 做量化高频交易与自然语言新闻解析赚得盆满钵满的对冲基金，**早在 2021 年出口管制出现前，就公开建成了中国首个 10,000 张 A100 集群**。创始人**梁文锋（Liang Wenfeng）**据称持股过半，兼具马斯克、黄仁勋式的极客亲力亲为和加速主义（e/acc）气质。Nathan 补充，读梁文锋的中文访谈非常震撼，他直言“不会转闭源”，立志让中国团队也能构建西方曾经主导的基础软件生态（[00:53:59](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=3239s)）。

至于算力口径（[00:57:02](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=3422s)），DeepSeek 论文里只算了 **V3 基座单次预训练**用的 2,000 张 H800，既没算 R1 和指令后训练，也没算通常占最终训练 **2 至 4 倍**算力的研发与消融实验（Nathan 语），更没算与量化基金共享的底座。**根据 SemiAnalysis 的追踪，我们估计 DeepSeek 实际掌控的总 GPU 规模接近 50,000 张**（包括约 1 万张 H800、H20 及存量卡）——虽远不及 Meta 去年采购的 40 多万张（其中仅 1.6 万张用于训 Llama 3），却已是 OpenAI、Anthropic 等巨头之外全球最雄厚的算力集群之一。

---

## 第二章 出口管制的反讽与台积电三孤岛：从 H800、H20 到中美脱钩时钟

*原视频时间轴：[00:58:58](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=3538s) – [01:54:44](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=6884s)*

### 为什么出口管制卡的是“部署推理”而非“训练”？

**Lex Fridman**（[01:00:52](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=3652s)）：Anthropic CEO Dario Amodei 刚发文力挺芯片出口管制，核心逻辑是若 2026 年前后出现“超强 AI”，民主国家需要单极算力优势。你们怎么看这套哲学？

**Nathan Lambert**（[01:02:02](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=3722s)）：指望封锁让中国“训不出模型”是不现实的——2,000 张卡在全球并不难凑。**出口管制真正能做到的，是锁死中国的算力密度与大规模推理部署上限。** 随着 OpenAI o3 开启测试时计算（Test-Time Compute），在 François Chollet 设计的 **ARC-AGI** 基准上，o3 为解一道题要并行采样 **1,000 次**，单题算力费高达 **5 至 20 美元**；连每月 200 美元的 ChatGPT Pro 订阅 Sam Altman 都承认在亏钱（[01:06:12](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=3972s)）。未来真正跑起数百万个自主 AI 代理，需要的是几十万、上百万张推理卡。

**Dylan Patel**（[01:03:30](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=3810s)）：没错，**训出一个模型本身什么也改变不了**，真正产生经济增速与军事效能的是把算力灌进推理部署。这也牵涉到我们对 AGI 时间线的判断（[01:14:08](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=4448s)）：Nathan 和 Lex 倾向把地缘震荡级“超强 AI”放在 **2030 年前后**；而我认为，**2027 至 2028 年模型能力本身就可能达标，但运行成本和物理电力会拖慢全经济渗透**——问一次 ChatGPT 只要几美分，跑完一个复杂 AGI 任务要 5 到 20 美元甚至数千美元，存在 **1,000 到 10,000 倍的成本鸿沟**，不可能一夜之间响指革命。但 Dario 担心的是，在算力稀缺窗口期，中国军民融合体系可能比美国商业资本更早把有限的强 AI 集中投向无人机、军工后勤或定向认知战（不过 Lex 以乌克兰战场为例提醒，眼下人类操控的 FPV 无人机依然完胜全自主 AI，他最担忧的其实是能瘫痪美国电网两天的 AI 网络战，[01:17:04](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=4624s)）。

### 出口管制的“十年悖论”与中国恐怖的工业基建

**Dylan Patel**（[01:18:56](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=4736s)）：出口管制存在一个极为冷酷的时间赌注：**如果你认为未来 5 至 10 年 AI 不会颠覆社会，那么芯片禁令几乎百分百确保中国长期赢下半导体战争。** 因为只要拖得足够久，美企（英伟达、台积电）白白丢掉营收与研发循环，而中国靠举国补贴最终会造出自己的芯片并倾销全球。但反过来，如果强 AI 就在 5–10 年内引爆，**限制算力就是美国唯一的抓手**——因为人才不是瓶颈（中国理工科毕业生更多，美国 AI 实验室里也满是不拿美国护照的华人学者），电力基建更不是中国的瓶颈。

中国单座巨型钢厂的体量就抵得上整个美国钢铁业，单座电解铝厂动辄消耗数吉瓦电力——**OpenAI 吹得震天响的 2 GW Stargate 园区，还不如中国最大的单一工业设施耗电多**（[01:20:02](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=4802s)）。如果中国最高层像纳德拉、扎克伯格那样彻底“吞下 Scaling Law 药丸（Scale-pilled）”，只要有芯片，他们建起全球最大数据中心的速度会碾压美国。Dylan 观察到，就在录节目前一周，梁文锋会见了中国高层领导，紧接着便传出约 **1 万亿元人民币（约 1,600 亿美元）** 的 AI 扶持投入——这已接近微软、Meta、谷歌三家当年的合计开支（[01:23:43](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=5023s)）。

回顾 2020 年，**华为昇腾 910（Ascend 910）** 曾抢在英伟达和谷歌之前率先用台积电 7nm 工艺登陆 MLPerf 并拿下榜首，随后遭美方断供台积电、被迫转向国内产线，遭遇数年倒退（[01:25:43](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=5143s)）。但把中国越推越远也有巨大地缘风险（[01:28:15](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=5295s)）：一旦中国认定自己永远拿不到前沿技术，台海爆发危机乃至“谁也别想拿到”的极端博弈风险便会上升（尽管马六甲海峡原物料封锁与出口依赖同样会重创中国经济，而离开半导体，连俄罗斯都得拆洗衣机里的德州仪器芯片装进防空导弹，[01:30:16](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=5416s)）。

### 台积电为何无可替代？全球仅存的三座研发孤岛

**Lex Fridman**（[01:31:06](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=5466s)）：台积电在芯片版图里究竟有多核心？美国能摆脱对它的依赖吗？

**Dylan Patel**（[01:31:17](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=5477s)）：三十年前全球有二三十家公司自建晶圆厂，如今几乎死伤殆尽——因为摩尔定律和登纳德缩放失效，而**建造一座能盈利的 3nm/2nm 先进晶圆厂起步就要 300 至 400 亿美元**。谷歌一家公司就要为搜索、TPU、YouTube 和 Pixel 定制完全不同的芯片，一辆汽车藏着 5,000 颗芯片，连特斯拉门把手都有两颗芯片。只有**张忠谋（Morris Chang）**当年在德州仪器没当上 CEO、一怒之下赴台创立的**纯代工（Foundry）模式**，才能聚合全行业需求摊平巨额建厂成本。**英伟达甚至是芯片代工时代诞生后，唯一一家年营收突破 10 亿美元的半导体设计公司**（[01:33:14](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=5594s)）。

台积电的护城河不只在资本，更在近乎宗教般的工程文化（[01:37:51](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=5871s)）：台湾大学最顶尖的 1% 毕业生起薪仅 7–8 万美元就涌入台积电（美国顶尖人才则拿着几十万美元去了大厂和 OpenAI），一辈子死磕二氧化硅等离子刻蚀等单一工序，每周在无尘室苦干 80 小时；**半夜发生地震，员工根本不等公司打电话，妻子刚说“地震了”，丈夫直接开车冲去工厂抢修校准——宛如无需蚁后发令的蚁群**。反观英特尔，虽然坐拥俄勒冈 5 万名顶尖硕博并曾领先行业 20 年，却因当年傲慢拒接 iPhone 订单、管理失当与代工客户体验崩坏而跌落神坛（[01:41:48](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=6108s)）。

必须区分“量产厂”与“研发中枢”（[01:42:50](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=6170s)）：**全世界真正在推进最前沿制程研发的只剩三座孤岛——台湾新竹（台积电）、美国俄勒冈希尔斯伯勒（英特尔）以及韩国（三星）**（注：原文口误读作 Pyongyang，实指三星韩国核心研发基地）。台积电亚利桑那厂目前仅占其 5nm 产能约 20%，且**一旦新竹消失，亚利桑那厂一两年内就会变成废铁“镇纸”**。没了台积电，地球上除了德州本土生产的德州仪器图形计算器，你几乎买不到汽车、冰箱、手机或服务器。更微妙的是，美方封锁 5nm 反而倒逼中国疯狂扩建 45nm/90nm 成熟制程——**比亚迪极可能成为全球第一家摆脱台积电（除高端智驾外）实现车规芯片自给的车企**。Dylan 断言，美国要想把半导体制造业彻底回流本土，需要 **10 年与 1 万亿美元**；相比中国每年约 2,000 亿美元补贴，美国 6 年 500 亿美元的《芯片法案》实在微不足道（[01:47:20](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=6440s)）。至于中美走向，两人普遍认为全球霸权更替罕有温和收场，双轨经济脱钩已是覆水难收（[01:51:04](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=6664s)）。

---

## 第三章 芯片三轴与推理“Token 经济学”：为什么 R1 便宜 30 倍却依然缺卡？

*原视频时间轴：[01:54:44](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=6884s) – [02:22:55](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=8575s)*

### 芯片三轴与 H20 的意外逆袭

**Dylan Patel**（[01:55:08](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=6908s)）：衡量一切 AI 芯片的硬规格只有三条轴：**浮点算力（FLOPS）**、**显存容量与带宽（Memory）**、**片间互联带宽（Interconnect）**。美国最初同时限制算力和互联，给了英伟达做出 H800（满血算力、砍互联）的缝隙；后来美方改为只卡单轴 FLOPS，英伟达顺势造出 **H20**——纸面 FLOPS 砍至 H100 的三分之一（实际表现约 50%–60%），互联带宽完好无损，**而显存容量与带宽甚至高于 H100**。2024 年英伟达全年售出 400 万至 500 万张 GPU，其中卖到中国的 H20 就占了 **100 万张（约 20%–25%）**。但就在录节目前两周，SemiAnalysis 发现英伟达突然取消了 2025 年原本高达 **200 万张的 H20/B20 订单**——他们显然预感新禁令就要落下，因为大家突然意识到：**H20 在推理时代不仅不弱，反而奇强**（[01:57:10](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=7030s)）。

<figure>
<img src="assets/fig-2.svg" alt="AI 芯片三轴能力雷达（H100 / H800 / H20）与推理范式带来的显存瓶颈翻转">
<figcaption>图 2：AI 芯片三轴雷达（H100 vs H800 vs H20）与负载瓶颈翻转。Prefill 阶段可并行吃满算力，而推理模型的上万 Token 长输出完全受制于显存容量与带宽。</figcaption>
</figure>

### 为什么输出 Token 比输入贵四倍？临界批大小悬崖

**Nathan Lambert** 与 **Dylan Patel** 联手把 Transformer 推理成本讲得通透无比（[02:00:33](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=7233s)–[02:09:12](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=7752s)）：

- **输入预填充（Prefill）为何便宜**：当你把整本书作为提示词喂给模型，虽然每个 Token 的计算量与输出完全相同，但所有输入 Token 可以**高度并行地一次性算完**并生成 KV Cache，GPU 的 FLOPS 被吃干抹净，因此 API 输入单价通常仅为输出的约 **1/4**（这也是 Prompt Caching 降本提速的原理）。
- **推理链解码（Decode）为何炸穿显存**：生成输出时模型是自回归的，必须**吐完一个词才能算下一个词**。每生成一个 Token，GPU 都得把全部激活权重加上此前所有上下文的 **KV Cache** 从显存重新搬运一遍。在普通闲聊时代，回复只有几百几千 Token，8 张 H100（租价约 16 美元/小时）跑 Llama 3.1 405B 可以同时服务 64 个并发用户（Batch Size=64）来平摊成本；可一旦进入 o1/R1 时代，单次思考就要吐出**上万甚至数万个输出 Token**，KV Cache 按平方级压力常驻显存，并发数瞬间撞上“临界批大小（Critical Batch Size）”悬崖，单用户服务成本成倍飙升。

### 拆穿 R1 便宜 27–30 倍的四层结构与“快发布”优势

回到最受瞩目的价格差：**DeepSeek-R1 输出 2 美元/百万 Token，OpenAI o1 高达 60 美元**（近 27–30 倍落差，[02:12:16](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=7936s)）。Dylan 对照多方托管报价拆出了四个因子：其一，OpenAI 凭借独家优势在推理上享有**超过 75% 的超高毛利率**，这本身就占了 **4–5 倍**价差（毛利用来补贴巨额研发）；其二，DeepSeek 的 MLA（将注意力显存相比原版压缩 80%–90%）与高稀疏 MoE 确实带来了硬核效率红利，加上未开源的底层推理库；其三，像 Together AI、Fireworks 这类汇集了 FlashAttention 发明者的顶尖美国推理厂，托管同一份开源 R1 权重若要微利运营，定价比 DeepSeek 官网贵出 **5–7 倍**，说明 DeepSeek 官网很可能借幻方利润做了亏本引流（而非外界臆测的中国政府直接补贴）；其四，**DeepSeek 压根没有足够 GPU 扛住流量**，应用虽凭下载增速冲上 App Store 第一（连旧金山人人吹捧的 Claude 都没拿过），但很快被迫暂停注册（[02:14:01](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=8041s)）。

至于“幻方是否故意选在特朗普就职日做空英伟达”的阴谋论，两人均摇头失笑（[02:17:08](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=8228s)）：谁会选在圣诞次日（12 月 26 日）发 V3 博眼球？他们纯粹是在农历新年前**“做好就发”**。反观美国实验室，Anthropic 把安全放在首位，内审叠加英国 AI 安全研究所预检，导致 Claude 3.5 Sonnet 早在 9–10 个月前就训完了才慢慢发布；旧金山圈内甚至盛传 Anthropic 手里压着比 o3 更强的推理模型不敢放——因为思维链里藏着不可预测的自主行为风险（[02:18:37](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=8317s)）。Lex 将此比作美苏太空竞赛：苏联抢先送人上天，部分原因正是把安全门槛放得更低。而面对开源潮，**扎克伯格**在财报会上旗帜鲜明地喊话：*“全球必将形成一个开源 AI 标准，为了国家优势，它必须是一个美国标准。”*（[02:22:09](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=8529s)）

---

## 第四章 文化后门、审查三层管道与强化学习的“第 37 手”

<figure>
  <img src="assets/studio-1.jpg" alt="Lex Fridman Podcast #459 访谈现场实景截图（Dylan Patel / Nathan Lambert / Lex Fridman）">
  <figcaption>图：<strong>Lex Fridman Podcast #459 访谈现场实景截图（Dylan Patel / Nathan Lambert / Lex Fridman）</strong></figcaption>
</figure>


*原视频时间轴：[02:22:55](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=8575s) – [03:14:31](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=11671s)*

### 开放权重不会回传数据，但可能埋下“文化后门”

**Dylan Patel**（[02:22:55](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=8575s)）：开源软件未必绝对安全——不久前 Linux 爆出一个潜伏十年的后门，仅仅因为有人纳闷“怎么加载慢了半秒”才揪出来。开放权重虽不会联网回传，但当未来软件代理自动写代码时，完全可能按特定触发条件植入后门，甚至更隐蔽地变成**“侵入人类心智的文化后门”**。往小了说，美国大模型已经顺手“消灭了英式英语”（全球都在按美式拼写 `color` 和 `optimization`）；往大了说，正如 **Sam Altman** 的名言：**“超人级说服力将比超人级智能更早到来。”** Character AI 的单次对话时长已经做到两小时，成人订阅内容头部创作者也早已雇用 AI 代理公司同时和成百上千粉丝“深情聊天”收割付费——算法操控人类奖赏回路的序幕已经拉开（[02:27:58](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=8878s)–[02:31:33](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=9093s)）。

谈到模型审查与价值观偏移，Nathan 把整条管道拆解为截然不同的三层（[02:32:39](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=9159s)–[02:41:52](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=9712s)）：

1. **预训练语料层**：几乎不可能彻底擦除历史事实或固有偏移（比如互联网因受众结构天然略偏左，Reddit `r/Politics` 与 `r/The_Donald` 一并喂进去，基座本身包罗万象，越狱总能把未过滤知识撬出来）；
2. **后训练 RLHF 与系统提示词层**：Llama 2 当年因过度安全对齐闹出“拒绝教用户怎么杀掉（kill）一个 Python 进程”的笑话，令 RLHF 一度背上“把模型变蠢”的污名；如今实验室已能精细调控，事实上 RLHF 的对比损失本身还能反哺数学与代码得分。至于系统提示词，Anthropic 公开全文并由 Amanda Askell 深耕模型人格设计，值得全行业学习；
3. **推理端提示词改写层**：谷歌 Gemini 曾爆出生成“黑人纳粹”的荒唐事故，根源并非权重坏了，而是产品端偷偷在后台加了一道“强行改写用户提示词以提升多样性”的粗糙补丁。

### Karpathy 点睛“RL 魔力”：从 R1-Zero 到“银行账户不会撒谎”

**Lex Fridman**（[02:44:52](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=9892s)）：说到后训练，Andrej Karpathy 最近发了一条极富洞见的推文：无论是儿童还是深度学习，学习都分两种——一是**模仿学习**（预训练、SFT），二是**试错学习**（强化学习 RL）。深度学习历史上所有令人震颤的魔法——打砖块学会把球打到砖墙后、AlphaGo 击败李世石，以及 DeepSeek-R1/o1 在思维链里自发学会质疑前提、回溯重算的**“啊哈时刻”**——全来自第二种！因为模型的认知方式与人类标注员不同，人类根本写不出最优解题思维链，只能靠 RL 自己摸索。

**Nathan Lambert**（[02:43:31](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=9811s)）：这正是 **DeepSeek-R1-Zero** 最令学界震撼的地方：直接拿 V3-Base 基座跑大规模可验证 RL，**不加任何人类偏好数据**，模型就自发涌现了“等等，让我再检查一下，这里可能算错了”的反思行为——它绝非偷了 OpenAI o1 的思维链，而是 AlphaGo 走向零人类先验 **AlphaZero** 的翻版。哪怕把这套稀疏奖励 RL 放到只有 10 亿参数的小模型上，也能直接拉高小学数学成绩（[02:54:22](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=10462s)）。

**Lex Fridman**：那语言模型推理的“第 37 手”会是什么？

**Nathan Lambert**：科学发现——做出人类完全意想不到的突破（[02:48:37](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=10117s)）。

**Dylan Patel**（[02:48:43](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=10123s)）：我觉得会更接地气——是**电脑操控（Computer Use）和机器人**。人类婴儿把脚丫塞进嘴里靠舌头校准触觉，这就是极高样本效率的自我博弈；大模型读完上十万亿 Token 却依然远不如人高效。数学和代码的可验证题库终会刷满，但**在沙盒里操作浏览器、发推文涨粉、操控机械臂造车，是一个无限可验证的游乐场**。Lex 笑着接茬：“甚至全自动做个网红或爆款歌曲赚到 1,000 万美元！” Dylan 一拍即合：“对——**银行账户不会撒谎（The bank account can't lie）**，赚钱本身就是最硬核的可验证奖励！”（[02:53:47](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=10427s)）

### 四大推理模型现场盲测与 1,200 倍成本坍缩曲线

现场三人顺手用 **Gemini 2.0 Flash Thinking** 实测了同一道哲学题“给出一个关于人类真正新颖的洞察”（[02:59:13](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=10753s)）——Dylan 提醒大家，谷歌早在 12 月初就发布了这款比 R1 更便宜且表现不俗的推理模型，却几乎无人讨论。Gemini 经过条理清晰的推理给出答案：“人类不仅是社会动物，更是**自我驯化的猿类**”。随后 Lex 插入了录后补测的横向盲测报告（[03:01:08](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=10868s)）：
- **OpenAI o1-pro** 表现最稳、屡出诗意佳句（例如*“人类是唯一把原材料转化为符号资源，再用符号反过来重组物质、在意义与物质间建立闭环反馈的物种”*）；
- **DeepSeek-R1** 稳定性稍逊，但高光惊艳且完整呈现意识流思维链，极具智性美感；
- **Gemini 2.0 Flash Thinking** 位列第三，结构工整但表达丰度略弱；
- **OpenAI o3-mini-high** 虽在工程头脑风暴里常胜 R1，可一到开放哲学题就略显套路（给出“叙事可塑性”）。

Dylan 进一步点出测试时计算的核心差异：OpenAI 在 ARC-AGI 上并非只跑一条思维链，而是**并行放出 1,000 条样本再筛选**，硬把准确率从单样本约 30% 拉到 70%–90%（[03:10:01](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=11401s)）。很多人怀疑这么烧钱怎么商用？Dylan 调出一张令人窒息的对数成本图：**达到 GPT-3 同等智能的推理单价，短短两三年内从每百万 Token 60–70 美元暴跌至约 5 美分，整整降了 1,200 倍！** GPT-4 级也已从 60 美元跌至 2 美元。DeepSeek 并非跌破趋势线的“外星科技”，而是第一个撞上这条指数降本线的玩家；沿着这条曲线，今天贵得离谱的千路搜索很快也会廉价普及（[03:11:27](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=11487s)）。

---

## 第五章 英伟达暴跌的杰文斯悖论、GPU 走私链与 2.2 GW 超级集群

*原视频时间轴：[03:14:31](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=11671s) – [04:11:27](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=15087s)*

### 杰文斯悖论立竿见影：R1 发完，AWS 租金涨了、H200 卖断货了

**Lex Fridman**（[03:14:31](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=11671s)）：既然推理越来越便宜，英伟达股价为何在 R1 爆火后暴跌？

**Dylan Patel** 与 **Nathan Lambert** 明确表示两人都是坚定的**英伟达多头**（[03:14:52](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=11692s)–[03:18:34](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=11914s)）。暴跌本质是周末舆论发酵叠加“500 万 vs 数十亿”的口径误读——此前华尔街每隔两周就找一次借口看空，先炒 Blackwell 延期，再炒仅持续了一个月的“预训练撞墙”，转眼又恐慌“进步太快不需要买卡了”。然而现实狠狠印证了**杰文斯悖论（效率飙升反而引爆总需求）**：**自圣诞后 V3 和 R1 发布以来，AWS 上的 H100 租价不降反升，大显存的 H200 全网几乎断货**——连 Nathan 本周想临时租 16 或 32 张 H100 跑个演示都费尽周折。

### 揭秘中国 GPU 三大通道、蒸馏口水战与“日本核电免版权狂想”

**Lex Fridman**（[03:19:37](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=11977s)）：除了合法 H20，GPU 走私的真实规模有多大？

**Dylan Patel**（[03:19:47](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=11987s)）梳理了 2024 年中国获取算力的**三条真实通道**：
1. **合法合规芯片**：约 100 万张 H20；
2. **灰色转运与走私**：约 **20 万至 30 万张**绕道新加坡、马来西亚等壳公司流入。他见过一张业内人士拍的绝妙照片：在旧金山飞上海/深圳的联合航空**头等舱**值机口，有人托运一台硕大的 Supermicro GPU 服务器——头等舱机票才 3,000–5,000 美元，服务器美国买 24–25 万美元、运到中国卖 30 万美元，白赚一张头等舱加净利五万；
3. **合法海外租卡（此前最大通道）**：字节跳动合计握有**超过 50 万张 GPU**（主力用于 TikTok 推荐），SemiAnalysis 追踪发现**字节跳动是甲骨文（Oracle）最大的 GPU 客户，也是谷歌云第二大客户**，还广泛租用全球 60 多家新兴算力云（NeoClouds）。

拜登政府卸任前夕出台、且特朗普政府大概率延续的 **AI 扩散规则（AI Diffusion Rules）**，正是冲着堵死后两条路而来——把葡萄牙、新加坡（占英伟达 20%–30% 营收，却因缺电已禁建数据中心 15 年）等盟友全部纳入配额管理，单集群租借与采购卡死在 2,000 / 1,500 张红线以下。但正如 Nathan 指出，10 亿美元尚可隐匿，100 亿美元规模的走私绝无可能瞒天过海。结果就是 DeepSeek 眼下连自己官网都服务不了，实测跌破 **5 tokens/s**（[03:24:28](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=12268s)）。

顺着数据流向，三人聊起《金融时报》称 OpenAI 握有 DeepSeek 蒸馏其 API 证据的报道（[03:25:42](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=12342s)）。两人认为这多半是公关叙事防御：蒸馏早已是全行业惯例（Meta 公开用 405B 给 70B 做奖励模型，开源社区这两天也正反向把复杂的 600B DeepSeek-R1 蒸馏进好部署的 Llama）；互联网上遍布用户转发的 ChatGPT 回答，连 AI2 自己的研究模型不加系统提示词都会自称 ChatGPT；何况违背服务条款（ToS）顶多封号，没人会为此坐牢，OpenAI 自己未经授权抓全网数据却指责别人训练其输出未免略显双标。说到版权官司，Dylan 抛出一个“疯癫奇想”：**日本法律规定 AI 训练免受版权约束、坐拥 9 GW 闲置核电、又不受美国 AI 扩散规则 GPU 限购——直接去日本建超级数据中心合法代训，彻底免疫《纽约时报》起诉！**（[03:32:10](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=12730s)）至于硅谷“商业间谍”，两人笑称偷代码难、偷想法太容易——加州禁止竞业协议，跳槽带走思路是常态（比如谷歌百万上下文核心骨干跳槽 Meta），剩下的便是硅谷单身男工程师派对上的“美人计”传闻了（[03:35:02](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=12902s)）。

### 四年百倍功耗跃迁：xAI 孟菲斯、防电厂爆炸算子与谷歌 TPU 困局

<figure>
<img src="assets/fig-3.svg" alt="AI 训练集群功耗从 20 MW 到 2.2 GW 的百倍跃升与底层基础设施瓶颈">
<figcaption>图 3：AI 单集群功耗从 2022 年 GPT-4 的 20 MW 暴涨至 2026 年 Stargate 阿比林的 2.2 GW；底层受制于三座晶圆研发孤岛与电网瓶颈，算力重心正加速滑向可验证 RL 沙盒。</figcaption>
</figure>

**Dylan Patel** 用卫星追踪数据勾勒出过去四年史无前例的**超级集群狂飙**（[03:36:18](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=12978s)–[03:58:57](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=14337s)）：
- **电网承压**：美国数据中心耗电占比长期仅 2%–3%，预计 2028–2030 年将冲破 **10%**（OpenAI 与 Anthropic 仍嫌不够）。在弗吉尼亚等地，**输电建设成本甚至高于发电本身**。由于核电建得太慢、风光波动大而集群必须 24 小时满载（电力仅占集群总成本不足 20%，绝不能让百亿美元 GPU 闲置），Meta、OpenAI 等巨头纷纷抛开环保承诺，直接配套新建天然气电厂。
- **功率四年百倍跳**：2022 年 GPT-4 用 2 万张 A100（单卡 400W），总功耗约 15–20 MW；2024 年 Meta（12.8 万卡训 Llama 4）与 OpenAI 亚利桑那集群（10 万卡）跳至 **150 MW**；马斯克 xAI 在孟菲斯接手一座迁往中国后的废旧家电厂，直接接通旁边天然气管线、架设移动燃机和大量特斯拉 Megapack 电池、在室外排开 **90 台集装箱水冷机组**，硬是在单栋建筑内靠 NVIDIA Spectrum-X 以太网连起 **20 万张卡（10 万 H100 + 10 万 H200）**，创下单体集群纪录（刚实地探访过的 Lex 直呼震撼）。下一代 Blackwell 单卡功耗飙升至 **1,200W**，液冷成为强制标配；亚马逊与 Anthropic 亦在共建 **40 万颗自研 Trainium 2** 集群；而 2026 年落地的单集群将奔向 50–70 万卡、**2.2 GW** 城市级规模！
- **惊人细节——防电厂爆炸算子**：训练过程中，GPU 全速计算与梯度同步交替，如果通信与计算未完全重叠，全集群功率会瞬间骤降又骤升，剧烈冲击甚至震毁发电厂。Dylan 爆料，**Meta 曾不小心向上游 PyTorch 提交了一个叫 `powerplant no blow up` 的开关算子**——专门在 GPU 通信空闲时让芯片拼命算无意义的假数字，只为稳住电流不炸电厂（[03:51:17](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=13877s)）！

谈及英伟达的挑战者（[03:59:10](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=14350s)–[04:11:04](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=15064s)）：**谷歌**其实拥有全球总规模最大的算力集群，只是靠高带宽光纤把爱荷华/内布拉斯加、俄亥俄的多座水冷 TPU 园区跨区连成一体。谷歌为何不外销 TPU 抢英伟达饭碗？Dylan 指出两大顽疾：一是软硬深度绑定自家内部业务（例如 Gemma 7B 为迎合 TPU 巨大矩阵乘法单元硬塞超大词表，实际成了 8B 模型，在 GPU 上效率打折），且内部软件栈极少开放；二是组织官僚壁垒——JAX/XLA 团队服务的是 DeepMind 和搜索，而非外部客户，与《英伟达之道（The NVIDIA Way）》里自底向上用 CUDA/NCCL 服务全天下开发者的基因判若云泥（同样，AWS 凭善待中小客户与自研云端硅片贡献了亚马逊超 80%–90% 利润）。至于 **AMD**，硬件纸面参数虽强，软件却惨不忍睹——SemiAnalysis 实测期间连续数月竟成了给 AMD 提交 Bug 最多的外部机构！而 **英特尔** 既丢了手机与 AI、又在服务器和数据中心遭自研 ARM 围剿，如今还解雇了懂技术的 CEO，只能孤注一掷押宝 18A/14A 工艺翻身。

---

## 第六章 谁赢 AGI、Agent 的“六个九”难题、Stargate 真账与千年文明

*原视频时间轴：[04:11:27](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=15087s) – [05:06:00](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=18360s)*

### 谁真在 AI 赚钱？聊天商品化与“六个九”Agent 陷阱

**Lex Fridman**（[04:11:51](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=15111s)）：现在到底有谁真正在 AI 上赚到大钱？OpenAI 和 Anthropic 会不会被拥有主营现金牛的谷歌、Meta、马斯克耗死？

**Dylan Patel**（[04:11:55](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=15115s)）：眼下真金白银赚翻的**只有英伟达等硬件卖水人**；云巨头账面盈利，实则把巨额资本开支摊销在未来几年；Meta 靠推荐系统赚大钱但 Llama 亏钱；OpenAI 单算 GPT-4 投入数亿收回数十亿看似暴利，却必须持续融资砸向下一代研发。更严峻的是，**单纯的闲聊问答（GPT-3、GPT-4 级）正加速沦为廉价大宗商品**，迟早走向免费加广告模式（Nathan 指出谁能攻克对话/语音流内自然植入广告的“AI 版 AdSense”，短期内就将赚取惊天财富）。因此，**OpenAI 与 Anthropic 没有任何退路——他们必须死磕推理、编程、自主 Agent 与 AGI**，因为只有接管真实任务才能跳出 API 商品化陷阱（[04:16:31](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=15391s)）。

但聊到 2025 年最炙手可热的 **AI Agent**，两人却泼了一盆清醒的冷水（[04:21:39](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=15699s)–[04:29:46](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=16186s)）。Dylan 用半导体制造的 **“六个九（Six Sigma）”复合良率定律**一针见血：一颗芯片历经上万道工序，哪怕每步良率 99.9999%，累乘下来整体良率也会暴跌；同理，AI 在开放混乱的网页和操作系统里串联几十步，哪怕单步极准，整体成功率依然不堪一击（正如 Waymo 高度规则化的道路仍需地理围栏加远程人工接管）。未来落地路径将是**人工兜底 API**（已有创业公司专做 Agent 卡壳时呼唤真人救场）、**网站主动向 AI 开放专用接口**（比如航司开放直连 API 并悄悄加价 10% 赚便利税），以及在克隆主流网站的仿真沙盒里逐域泛化。

### 编程率先突围：干翻美国 SaaS 与拯救 Windows XP 上的工业软件

**Dylan Patel**（[04:30:34](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=16234s)）：唯独**软件工程**是天然可验证领域（能编译、能跑单元测试），因此成为 AI 创收和提效最猛的赛道——**SWE-bench 一年内从 4% 飙升至 60%**！代码成本暴跌会带来两大剧变：其一，美国企业过去高度依赖 Salesforce 等平台 SaaS，而中国因为工程师便宜历来习惯自建业务系统；当 AI 把写代码成本打穿地板，**欧美企业也会放弃笨重昂贵的平台 SaaS 转而定制专属系统**；其二，真正被低估的金矿在于传统工业——**半导体、化工、机械和航空工程师的代码工具落后时代 20 年，连 ASML 最顶尖的光刻机都在跑 Windows XP，大量分析全靠 Excel**！把前沿编程 AI 交给懂物理工艺的领域专家，将瞬间释放跨越二十年的生产力（[04:33:08](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=16388s)）。Nathan 补充安抚 CS 学生（[04:33:47](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=16427s)）：程序员岗位不会断崖式蒸发，更像被 Instagram 推出 Stories 后的 Snapchat——从指数增长步入平台期；人类将转型为超越上下文窗口的架构师、PR 审查者与“品味裁判”。

### Tülu 3 开源实验与 Stargate 5,000 亿的真实账本

紧接着 Nathan 介绍了 AI2 当天刚发布的全开源后训练成果 **Tülu 3 405B**（“Tülu”意为单峰与双峰骆驼的杂交种，[04:37:58](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=16678s)）：基于 Llama 3 405B 基座，他们公开全部代码、数据与 RLVR 配方，在十项综合评测上拿到 **80%** 均分——不仅大幅超越 Meta 官方指令版，甚至在不计安全项时也略高于 DeepSeek-V3 的 79%（含安全项 V3 约为 70%）。他直言 DeepSeek-R1 的 MIT 协议是一次历史级重置：Llama 不仅限制用途，还强迫下游在产品底部打上“Built with Llama”烙印，逼得商业团队转向毫无束缚的中国模型。不过他也坦承，开源 AI 至今尚未形成像开源软件那样低门槛的贡献飞轮，当下仍是靠信念驱动的生态攻坚（[04:45:18](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=17118s)）。

**Lex Fridman**（[04:47:01](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=17221s)）：最后必须拆一拆白宫高调宣布的 **Stargate 5,000 亿美元计划**——Sam Altman 到底有没有这笔钱？

**Dylan Patel**（[04:47:23](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=17243s)–[04:53:50](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=17630s)）：说实话，**别说 5,000 亿，连 1,000 亿现金都没影——马斯克说得完全没错，墨水压根没干！** 细算德州阿比林（Abilene）一期 2.2 GW（芯片实耗 1.8 GW）园区：这是甲骨文一年前就在建、原本想租给马斯克却被嫌太慢的场地。全园区塞满未来两代英伟达芯片（GB200、GB300、VR200），服务器硬件投资约 **500 亿美元**，再加上另外 **500 亿美元的电费、运维与租赁成本**，才凑出所谓“1,000 亿美元一期总拥有成本（TCO）”。拆到各家出资：
- **甲骨文**真金白银自掏 60 亿美元资本开支（100 亿 TCO）先盖首个 10 万卡 GB200 分区，后续全凭拉里·埃里森自愿，随时可撤；
- **OpenAI** 账上拿不出承诺的 190 亿美元现钱，全指望**软银**减持 ARM 股票融来 250 亿美元注资；
- **阿联酋 MGX** 基金虽号称 1.5 万亿美元体量，却未签硬约束；
- **特朗普政府**一分钱不掏，真正给到的大礼包是行政令——**放开联邦土地（Dylan 戏称甚至能在旧金山普雷西迪奥前军事基地建电厂和机房）免繁琐审批，加德州 ERCOT 独立电网松绑与反垄断放行**，用 5,000 亿的喧天声浪把全行业军备竞赛再推高一档。

### 尾声：硬件只会更难编程、开源初心与费曼忠告

节目尾声，面对未来两三年的技术前沿（[04:55:01](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=17701s)），Dylan 最兴奋于光电共封装（Co-Packaged Optics）、跨数据中心光纤互联、固态变压器乃至连铜缆和空调都在全栈狂飙；但他提醒 Lex，由于寄存器、缓存、HBM 显存与跨机房光纤的延迟鸿沟无法消除，**未来超级算力集群绝不会“融成一台简单电脑”，底层编程只会越来越难**。Nathan 则道出自己死守开源与写作的深层初衷（[04:59:07](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=17947s)）：**“我不相信那些说着‘信我兄弟，我们会把 AI 做好’的少数垄断者。如果 AI 是我们这辈子最强大的技术，必须让更多人看懂它、参与定义它。”**

展望人类文明一千年（[05:02:28](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=18148s)），Nathan 相信物理瓶颈与人类面对紧迫危机时的应变韧性能挡住“AI 灭绝人类”；Dylan 乐观于 AI 极大丰富物质、减少人类苦难，却深怀另一种隐忧——**脑机接口（BCI）催生少数人机融合精英垄断权力的“技术法西斯”**。最终，Lex 用理查德·费曼（Richard Feynman）的一句名言为这场五小时的硬核马拉松画下句号（[05:05:44](https://www.youtube.com/watch?v=_1f-o0nqpEI&t=18344s)）：

> “要成就一项成功的技术，现实必须优先于公关，因为大自然是不会被愚弄的。”
> —— Richard Feynman（Lex Fridman 结语引用）
