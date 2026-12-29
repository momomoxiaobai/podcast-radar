# Qwen3 开源混合思考架构：精编全文

> **原文**：[Qwen3: Think Deeper, Act Faster](https://qwenlm.github.io/blog/qwen3/) · Qwen 官方技术博客 · 2025 年 4 月 29 日
> **作者**：阿里巴巴通义千问团队（Qwen Team）
> **章节直达**：[一、8 款开源模型谱系与旗舰评测](#ch-1) · [二、混合思考、思考预算与 119 种语言](#ch-2) · [三、36 万亿 Token 三阶段预训练与数据飞轮](#ch-3) · [四、四阶段后训练与强到弱蒸馏](#ch-4) · [五、推理部署、软切换与 MCP 智能体开发](#ch-5) · [六、社区生态与迈向智能体时代](#ch-6)
> **阅读说明**：本文为 Qwen3 官方技术博客的完整中文精编译读，系统还原原文全部架构表、基准数据、配图细节与核心代码模式；快速提炼见 [[tab:digest|精华摘要]]，人物机构与核心概念速查见 [[tab:glossary|人物与术语]]。

<figure>
![Qwen3 官方发布封面图](assets/qwen3-banner.png)
<figcaption>图 1：Qwen3 官方发布视觉封面。标题“Think Deeper, Act Faster”精准概括了这一代架构的核心哲学——让同一个开源模型同时胜任深度慢思考与极速直答（对应原文引言）。</figcaption>
</figure>

2025 年 4 月 29 日，阿里巴巴通义千问团队发布官方技术博客《Qwen3: Think Deeper, Act Faster》，正式开源 Qwen 家族最新一代大语言模型 **Qwen3**。在此前的开源与闭源格局中，擅长复杂数学、算法竞赛的“推理模型”与主打低延迟交互的“通用对话模型”往往是彼此割裂的两套产品线——开发者要么为简单问答白白支付漫长的思维链延迟，要么不得不在服务端同时维护两套权重与路由逻辑。

**Qwen3 给出的系统级解法，是在单一模型权重内原生融合“思考模式（Thinking Mode）”与“非思考模式（Non-Thinking Mode）”。** 与此同时，通义团队以极其慷慨的 **Apache 2.0** 协议一次性开放了从 6 亿到 2350 亿参数的 8 款全谱系模型（包含 2 款稀疏 MoE 与 6 款稠密模型，且同步释出预训练 `-Base` 基座与后训练对话权重），把 36 万亿 Token 预训练、四阶段强化学习与强到弱蒸馏的工业级成果完整摊开在全球社区面前。

以下六章严格遵循原文结构，结合官方四张核心图表（旗舰评测表、四面板思考预算曲线、后训练蒸馏总览）与三张补充解析图，逐层拆解 Qwen3 从底层架构、预训练配方、后训练管线到 MCP 智能体开发的完整技术蓝图。

<a id="ch-1"></a>
## 一、8 款开源模型谱系与旗舰评测：稀疏 MoE 重写算力性价比

*对应原文小节：Introduction*

通义千问团队在开篇直接亮出了 Qwen3 家族的完整阵容与三项最具冲击力的跨代战绩：

1. **旗舰稀疏模型 `Qwen3-235B-A22B`**（总参数 2350 亿、激活参数 220 亿）在编程、数学与综合通用能力评测中，已全面进入全球第一梯队，与 `DeepSeek-R1`、`OpenAI-o1`、`OpenAI-o3-mini`、`Grok 3` 以及 `Gemini 2.5-Pro` 展开正面抗衡。
2. **轻量稀疏模型 `Qwen3-30B-A3B`**（总参数 300 亿、激活参数仅 30 亿）成功击败了激活参数高出约 10 倍的推理专用模型 `QwQ-32B`（320 亿全激活）。
3. **端侧小模型 `Qwen3-4B`** 仅凭 40 亿参数，综合表现即可与上一代 720 亿参数的 `Qwen2.5-72B-Instruct` 掰手腕。

**全系 8 款模型全部采用 Apache 2.0 协议开放权重**，涵盖从手机端、笔记本本地运行到云端旗舰集群的每一个算力档位。其完整架构参数规格如下表所示：

### 1.1 稠密模型系列（6 款 Dense Models）

| 模型名称 | 层数（Layers） | 注意力头数（Q / KV） | 词表嵌入共享（Tie Embedding） | 上下文长度 |
| :--- | :---: | :---: | :---: | :---: |
| **Qwen3-0.6B** | 28 | 16 / 8 | Yes | 32K |
| **Qwen3-1.7B** | 28 | 16 / 8 | Yes | 32K |
| **Qwen3-4B** | 36 | 32 / 8 | Yes | 32K |
| **Qwen3-8B** | 36 | 32 / 8 | No | 128K |
| **Qwen3-14B** | 40 | 40 / 8 | No | 128K |
| **Qwen3-32B** | 64 | 64 / 8 | No | 128K |

### 1.2 稀疏混合专家系列（2 款 MoE Models）

| 模型名称 | 层数（Layers） | 注意力头数（Q / KV） | 专家总数 / 单次激活专家数 | 上下文长度 |
| :--- | :---: | :---: | :---: | :---: |
| **Qwen3-30B-A3B** | 48 | 32 / 4 | 128 / 8 | 128K |
| **Qwen3-235B-A22B** | 94 | 64 / 4 | 128 / 8 | 128K |

从架构表可以读出通义团队在推理显存带宽与计算效率上的精细权衡：**全系 8 款模型均深度采用分组查询注意力（GQA）**，其中 6 款稠密模型的 KV 头统一收敛至 `8` 个，而两款 MoE 模型更是进一步将 KV 头压至 `4` 个（Q/KV 比例分别达 `8:1` 与 `16:1`），显著降低了 128K 长上下文推理时的 KV Cache 显存占用。小尺寸档位（`0.6B / 1.7B / 4B`）启用 `Tie Embedding`（输入输出词表嵌入共享），把宝贵的参数量更多留给深层 Transformer 计算块；两款 MoE 则统一采用“128 选 8”的细粒度专家路由，将单次前向激活比例锁定在总参数的 10% 左右。

<figure>
![Qwen3 全尺寸家族谱系与稀疏 MoE 激活参数效率对比图](assets/fig-1.svg)
<figcaption>图 2：Qwen3 家族总参数量与单次推理激活参数量的双对数对比。6 款稠密模型严格位于 100% 全激活对角线，而两款稀疏 MoE 借助 128 选 8 专家路由向下跃迁约一个数量级，构成极高算力效率的稀疏前沿（对应原文 Introduction 架构表）。</figcaption>
</figure>

### 1.3 旗舰基准评测全景

官方在发布首屏给出了 `Qwen3-235B-A22B` 与 `Qwen3-32B` 对比五款顶级闭源及开源推理模型的完整成绩单（见图 3 与下表）。**`Qwen3-235B-A22B` 在全部 9 项基准测试中，除紧追闭源旗舰 `Gemini 2.5-Pro` 外，全面压制了开源标杆 `DeepSeek-R1` 以及闭源推理标杆 `OpenAI-o1` 与 `OpenAI-o3-mini (Medium)`**，更在 `LiveCodeBench v5`、`CodeForces Elo` 与 `BFCL v3` 三项硬核工程指标上夺得全部参评模型第一：

| 评测基准 | Qwen3-235B-A22B (MoE) | Qwen3-32B (Dense) | OpenAI-o1 (2024-12-17) | DeepSeek-R1 | Grok 3 Beta (Think) | Gemini 2.5-Pro | OpenAI-o3-mini (Medium) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **ArenaHard** | 95.6 | 93.8 | 92.1 | 93.2 | - | **96.4** | 89.0 |
| **AIME'24** | 85.7 | 81.4 | 74.3 | 79.8 | 83.9 | **92.0** | 79.6 |
| **AIME'25** | 81.5 | 72.9 | 79.2 | 70.0 | 77.3 | **86.7** | 74.8 |
| **LiveCodeBench v5** (2024.10–2025.02) | **70.7** | 65.7 | 63.9 | 64.3 | 70.6 | 70.4 | 66.3 |
| **CodeForces** (Elo Rating) | **2056** | 1977 | 1891 | 2029 | - | 2001 | 2036 |
| **Aider** (Pass@2) | 61.8 | 50.2 | 61.7 | 56.9 | 53.3 | **72.9** | 53.8 |
| **LiveBench** (2024-11-25) | 77.1 | 74.9 | 75.7 | 71.6 | - | **82.4** | 70.0 |
| **BFCL v3** | **70.8** | 70.3 | 67.8 | 56.9 | - | 62.9 | 64.6 |
| **MultiIF** (8 Languages) | 71.9 | 73.0 | 48.8 | 67.7 | - | **77.8** | 48.4 |

*官方评测口径脚注（核验自图 3 原图底注）：*
1. **AIME'24 / AIME'25**：每道题采样 64 次并报告平均准确率；其中 `AIME'25` 包含 Part I 与 Part II，共计 30 道题目。
2. **Aider**：为了在效率与效果之间取得平衡，**Qwen3 在 Aider 代码编辑评测中并未开启思考模式**——即便如此，`Qwen3-235B-A22B` 仍以 `61.8` 分微弱领先 `OpenAI-o1`（`61.7`），并领先 `DeepSeek-R1` 近 5 个百分点。
3. **BFCL v3**：Qwen3 模型统一使用原生 Function Calling（FC）格式评测，而各对比基线模型取 FC 格式与 Prompt 格式两者中的最高分；**即便在更严格的评测口径下，Qwen3-235B-A22B（70.8）与 Qwen3-32B（70.3）依然稳居榜首**，大幅领先 `DeepSeek-R1`（`56.9`）与 `Gemini 2.5-Pro`（`62.9`）。

同样值得瞩目的是 320 亿稠密主力 **`Qwen3-32B`**：它单枪匹马就在 `ArenaHard`（`93.8`）、`AIME'24`（`81.4`）、`AIME'25`（`72.9`）、`LiveCodeBench v5`（`65.7`）、`LiveBench`（`74.9`）、`BFCL v3`（`70.3`）与 `MultiIF`（`73.0`）七项测试中超过或逼近百亿至千亿级体量的 `DeepSeek-R1`，成为单机多卡场景下极具吸引力的开源主力模型。

<figure>
![Qwen3-235B-A22B 与 Qwen3-32B 对比顶级模型的官方旗舰评测表](assets/qwen3-235b-bench.jpg)
<figcaption>图 3：Qwen3 官方旗舰基准评测原表。含 AIME'24/25、LiveCodeBench v5、CodeForces、Aider、LiveBench、BFCL v3 与 MultiIF 九大核心指标及完整评测口径注释（对应原文 Introduction）。</figcaption>
</figure>

在生态分发上，全部后训练模型（如 `Qwen3-30B-A3B`）与对应的预训练基座（如 `Qwen3-30B-A3B-Base`）同步上线 **Hugging Face**、**ModelScope** 与 **Kaggle**。面向生产级部署，官方推荐使用 `SGLang` 与 `vLLM`；面向本地开发与端侧运行，官方则推荐 `Ollama`、`LMStudio`、`MLX`、`llama.cpp` 与 `KTransformers`。普通用户也可以直接在 **Qwen Chat 网页端（`chat.qwen.ai`）** 及移动端 App 免费体验。

<a id="ch-2"></a>
## 二、混合思考模式、平滑思考预算与 119 种多语能力

*对应原文小节：Key Features*

Qwen3 的标志性产品与技术特性围绕三大支柱展开：**混合思考模式（Hybrid Thinking Modes）**、**119 种语言与方言支持**，以及**面向 MCP 优化的智能体能力**。

### 2.1 单模型双轨切换与 Thinking Budget 控制

Qwen3 引入了一种混合式的问题求解机制，在同一套模型权重中内置两种截然不同的推理轨：

- **思考模式（Thinking Mode）**：模型在输出最终答案之前，会先花费一定推理算力进行分步推演、假设检验与自我纠错，非常适合数学证明、竞赛编程、多跳逻辑规划等高复杂度任务。
- **非思考模式（Non-Thinking Mode）**：模型跳过冗长的内部思考过程，提供快速、近乎即时的响应，契合事实查询、日常润色、闲聊及高并发低延迟业务场景。

<figure>
![Qwen3 单模型混合思考双轨切换与思考预算弹性控制机制](assets/fig-3.svg)
<figcaption>图 4：Qwen3 混合思考与动态思考预算弹性切换机制。同一模型底座按硬开关或软标签切入极速直答轨或深度思考轨，并可通过连续调节思考预算实现推理质量与算力成本的精细平衡（对应原文 Key Features 与 Advanced Usages）。</figcaption>
</figure>

**把两种模式融进同一个模型，绝不只是为了省下一套显存部署，更关键的是解锁了极其稳定、高效的“思考预算控制”（Thinking Budget Control）。** 过去若强行截断纯推理模型的思维链，输出质量常会断崖式下跌；而 Qwen3 经过双模式融合后，展现出了一条与分配推理预算直接正相关、平滑可预测的扩展曲线。用户可以按具体任务的价值密度自由拨动预算旋钮，在推理成本与输出质量之间找到最优平衡点。

从官方公布的**四面板思考预算缩放图（图 5）**中，可以清晰读取推理算力投入与准确率提升之间的量化关系（横轴为 `1K / 2K / 4K / 8K / 16K / 32K` 对数刻度思考预算，纵轴为多次采样平均的 `Pass@1`）：

- **AIME'24（数学竞赛，64 次采样均值）**：非思考模式基线约为 `40%`；开启思考模式后，随思考预算从 `1K` 递增至 `32K`，准确率依次走过约 `42%`（1K）→ `43%`（2K）→ `56%`（4K）→ `72.5%`（8K）→ `84%`（16K）→ `86.5%`（32K）。其中 `2K` 到 `16K` 区间呈现最陡峭的算力收益斜率。
- **AIME'25（最新数学竞赛，64 次采样均值）**：非思考模式基线约为 `25%`；开启思考模式后，从 `1K` 的约 `31%` 稳步爬升至 `2K` 的 `35.5%`、`4K` 的 `42.5%`、`8K` 的 `59.5%`、`16K` 的 `76.5%`，最终在 `32K` 达到 `81.5%`。
- **LiveCodeBench v5（竞赛代码，16 次采样均值）**：非思考模式基线约 `35.5%`；仅给予 `1K` 思考预算便立刻跃升近 10 个百分点至 `45%`，随后平滑攀升至 `4K` 的 `52%`、`8K` 的 `59%`、`16K` 的 `65.5%` 以及 `32K` 的约 `68%`。
- **GPQA Diamond（博士级科学问答，16 次采样均值）**：非思考模式本身已具备约 `63%` 的扎实知识底座；增加思考预算后，从 `1K / 2K` 的约 `64.3%` 稳步拉升至 `4K` 的 `68.1%`、`8K` 的 `70.3%`，并在 `32K` 预算下触及 `72.0%`。

<figure>
![Qwen3 在 AIME24、AIME25、LiveCodeBench v5 与 GPQA Diamond 上的思考预算扩展曲线](assets/thinking-budget.png)
<figcaption>图 5：Qwen3 官方思考预算扩展曲线（Pass@1）。在数学、编程与前沿科学四项高难测试上，思考模式（蓝线）随 1K 至 32K 预算增长均呈现平滑、单调的性能增益，大幅拉开与非思考基线（红虚线）的差距（对应原文 Key Features）。</figcaption>
</figure>

### 2.2 覆盖 10 大语系、119 种语言与方言

Qwen3 将多语言覆盖面大幅拓展至 **119 种语言与方言**，横跨全球主要语系及众多区域性与低资源方言，极大拓宽了国际开发者与本地化场景的适用边界。原文完整列出的 10 大语系分布如下：

| 语系分类 | 覆盖的代表语言与方言（合计 119 种） |
| :--- | :--- |
| **印欧语系（Indo-European）** | 英语、法语、葡萄牙语、德语、西班牙语、意大利语、俄语、荷兰语、波兰语、乌克兰语、捷克语、希腊语、罗马尼亚语、瑞典语、丹麦语、挪威语（书面语 Bokmål / 新挪威语 Nynorsk）、波斯语、达里语、印地语、乌尔都语、孟加拉语、旁遮普语、马拉地语、古吉拉特语、尼泊尔语、僧伽罗语、亚美尼亚语，以及加泰罗尼亚语、加利西亚语、威尔士语、爱尔兰语、冰岛语、卢森堡语、奥克语、阿斯图里亚斯语、伦巴第语、威尼斯语、西西里语、撒丁语、波斯尼亚语、塞尔维亚语、克罗地亚语、斯洛文尼亚语、斯洛伐克语、保加利亚语、立陶宛语、拉脱维亚语、白俄罗斯语、塔吉克语、博杰普尔语、迈蒂利语、阿瓦德语、恰蒂斯加尔语、摩揭陀语、信德语、阿萨姆语、奥里亚语、南非荷兰语、东意第绪语、托斯克阿尔巴尼亚语、法罗语、弗留利语、利古里亚语、林堡语、马其顿语、西里西亚语等 |
| **汉藏语系（Sino-Tibetan）** | 中文（简体中文、繁体中文、粤语）、缅甸语 |
| **亚非语系（Afro-Asiatic）** | 阿拉伯语（标准阿拉伯语、纳季德方言、黎凡特方言、埃及方言、摩洛哥方言、美索不达米亚方言、塔伊兹-亚丁方言、突尼斯方言）、希伯来语、马耳他语 |
| **南岛语系（Austronesian）** | 印尼语、马来语、他加禄语、宿务语、爪哇语、巽他语、米南佳保语、巴厘语、班贾尔语、邦阿西楠语、伊洛卡诺语、瓦莱语（菲律宾） |
| **达罗毗荼语系（Dravidian）** | 泰米尔语、泰卢固语、卡纳达语、马拉雅拉姆语 |
| **突厥语系（Turkic）** | 土耳其语、北阿塞拜疆语、北乌兹别克语、哈萨克语、巴什基尔语、鞑靼语 |
| **侗台语系（Tai-Kadai）** | 泰语、老挝语 |
| **乌拉尔语系（Uralic）** | 芬兰语、爱沙尼亚语、匈牙利语 |
| **南亚语系（Austroasiatic）** | 越南语、高棉语 |
| **其他语系（Other）** | 日语、韩语、格鲁吉亚语、巴斯克语、海地克里奥尔语、帕皮阿门托语、佛得角克里奥尔语、托克皮辛语、斯瓦希里语 |

这份清单透露出 Qwen3 的全球化深度：不仅细化到中文的简繁与粤语、阿拉伯语的八大区域方言，还系统纳入了印度次大陆、东南亚群岛以及欧洲各地区的区域语言与方言，结合前述 `MultiIF`（8 语种指令遵循）上超过 `OpenAI-o1` 二十余分的亮眼成绩，说明其多语能力并非浅层词表扩展，而是贯穿深度推理与指令执行的真实底座能力。

### 2.3 强化编程与 MCP 原生智能体能力

在智能体维度，通义团队专门针对 **代码编写（Coding）** 与 **智能体交互（Agentic Capabilities）** 做了深度优化，并显著加强了对 **MCP（Model Context Protocol，模型上下文协议）** 的原生支持。正如旗舰评测中 `BFCL v3` 斩获 `70.8` 与 `70.3` 分所印证的，Qwen3 能够稳定结合内部思维链与外部环境工具调用，在思考、调用、观察反馈与修正决策的闭环中高效运转。

<a id="ch-3"></a>
## 三、36 万亿 Token 三阶段预训练与 Qwen2.5 数据自举飞轮

*对应原文小节：Pre-training*

**支撑 Qwen3 全面跨代跃升的第一引擎，是将预训练数据规模从 Qwen2.5 的 18 万亿 Token 几乎翻倍至约 36 万亿 Token**，覆盖全部 119 种语言与方言。更值得同行细究的，不是单纯的 Token 总量数字，而是通义团队如何利用上一代成熟模型族构建“数据自举飞轮”，以及如何通过三阶段课程表精准塑形基座能力。

### 3.1 用 Qwen2.5 专项家族反哺 Qwen3 数据管线

在公网高质量自然文本日渐触顶的背景下，通义团队从两个方向大举扩充高信息密度语料：

1. **多模态解析 + 文本精修挖掘 PDF 富矿**：数据来源不再局限于常规网页，而是广泛采集了海量类 PDF 文档（学术论文、技术手册、教材报告等）。团队先动用视觉语言模型 **`Qwen2.5-VL`** 从中抽取版面文本，再调用 **`Qwen2.5`** 对抽取出的文本进行质量清洗与改写提纯。
2. **数学与代码专精模型大规模合成**：为拉高推理与编程语料的纯度，团队调用 **`Qwen2.5-Math`** 与 **`Qwen2.5-Coder`** 批量生成高质量合成数据，内容涵盖**教科书（Textbooks）、问答对（Question-Answer Pairs）以及代码片段（Code Snippets）**。

### 3.2 三阶段递进式预训练课程表

这约 36 万亿 Token 按照“通用打底 → 知识与推理强化 → 长上下文拓展”的节奏分为三个阶段依次喂入：

- **第一阶段（Stage 1，S1）**：在**超过 30 万亿 Token** 上以 **`4K` 上下文长度**完成大规模预训练，为模型打下扎实的基础语言理解、多语表达与广泛世界知识。
- **第二阶段（Stage 2，S2）**：显著提高数据集里**知识密集型数据（Knowledge-Intensive Data）**的配比——重点倾斜向 **STEM、编程与逻辑推理任务**——在此配比下续训**额外 5 万亿 Token**，集中锻造模型的硬核理科与结构化思维基础。
- **第三阶段（Stage 3，S3）**：引入高质量长文本语料，将预训练阶段的上下文窗口从 `4K` 扩展至 **`32K` tokens**，确保模型能够稳定处理长文档、复杂代码仓与长程对话输入（中大型稠密及 MoE 模型最终支持 `128K` 推理窗口）。

<figure>
![Qwen3 36 万亿 Token 三阶段预训练比例与 Qwen2.5 家族数据飞轮示意图](assets/fig-2.svg)
<figcaption>图 6：Qwen3 预训练语料比例尺（Qwen2.5 18T 对比 Qwen3 ~36T）及三阶段数据自举飞轮。S1 负责 30T+ 通用基础，S2 集中注入 5T 高密度 STEM/代码/推理语料，S3 扩展 32K 长上下文，三大上游飞轮均由 Qwen2.5 家族专项模型驱动（对应原文 Pre-training）。</figcaption>
</figure>

### 3.3 基座模型的“跨档压缩”效应

得益于架构演进、语料规模翻倍与更高效的训练方法，**Qwen3 预训练基座（`-Base`）整体实现了“小一号打平甚至反超大一号”的代际压缩**：

- **稠密基座跨档对标**：`Qwen3-1.7B / 4B / 8B / 14B / 32B-Base` 的综合表现，分别追平了参数量高出一整档的 `Qwen2.5-3B / 7B / 14B / 32B / 72B-Base`；尤为突出的是，在 **STEM、代码与推理** 三大核心维度上，Qwen3 稠密基座甚至直接超越了体量更大的对应 Qwen2.5 基座。
- **MoE 基座十倍提效**：`Qwen3-MoE` 基座仅需动用 **`10%` 的激活参数**，即可获得与 `Qwen2.5` 稠密基座相当的性能水平。这一结果意味着，无论在海量语料的预训练阶段还是高并发的线上推理阶段，MoE 路线都带来了极为可观的算力与成本节余。

<a id="ch-4"></a>
## 四、四阶段后训练与强到弱蒸馏：锻造全尺寸混合思考家族

*对应原文小节：Post-training*

如果说预训练决定了模型的知识厚度与思维上限，那么如何让一个基座模型既能展开上万 Token 的严谨推导、又能在需要时毫不啰嗦地毫秒直答，同时把这种高阶能力高效复制到小至 `0.6B`、大至 `30B-A3B` 的全家族成员上？通义团队给出了官方的**双层后训练蓝图（图 7）**：顶层旗舰走完整的**四阶段后训练管线**，轻量级梯队走**强到弱蒸馏通道**。

### 4.1 旗舰模型四阶段后训练管线（Qwen3-235B-A22B & Qwen3-32B）

针对最高阶的 `Qwen3-235B-A22B` 与 `Qwen3-32B` 两款旗舰基座，团队设计了环环相扣的四阶段训练流程：

1. **阶段一：长思维链冷启动（Stage 1: Long-CoT Cold Start）**
   使用高度多样化的长思维链（Long Chain-of-Thought）数据对基座模型进行监督微调，任务覆盖数学、编程、逻辑推理与各类 STEM 难题。这一步的核心目的，是在进入大规模强化学习之前，先为模型装上规范的分步拆解与自我验证骨架，避免强化学习早期陷入无序摸索。
2. **阶段二：推理强化学习（Stage 2: Reasoning RL）**
   大规模投入强化学习算力，依托客观可判定的**基于规则的奖励（Rule-Based Rewards）**驱动模型自主试错，深度释放其在复杂推理路径上的探索（Exploration）与利用（Exploitation）能力。这一阶段实质上将旗舰模型的深度思考上限推至巅峰。
3. **阶段三：思考模式融合（Stage 3: Thinking Mode Fusion）**
   这是 Qwen3 区别于单一推理模型的点睛之笔。团队将**第二阶段强化后的强思考模型所生成的长思维链数据**，与**常规通用指令微调数据**按配比混合，对模型重新进行联合微调，从而将“非思考快速直答”能力无缝融合进原本的深度思考模型之中。正因长思维链数据来自第二阶段自身增强后的同源模型，两种模式在权重空间里的切换显得格外顺滑，几乎没有分布冲突。
4. **阶段四：通用强化学习（Stage 4: General RL）**
   最后，在超过 **20 类通用领域任务**上展开全面强化学习，覆盖**指令遵循（Instruction Following）、格式遵循（Format Following）以及智能体工具调用（Agent Capabilities）**等真实生产刚需。这一阶段既拉齐了混合模型在日常通用任务上的综合体验，也系统性地修正了此前阶段可能残留的不良输出习惯。

### 4.2 轻量级模型的强到弱蒸馏（Strong-to-Weak Distillation）

从官方后训练架构图（图 7）下半部分可以清晰看到一条关键分流线：对于 `Qwen3-30B-A3B`、`Qwen3-14B`、`Qwen3-8B`、`Qwen3-4B`、`Qwen3-1.7B` 与 `Qwen3-0.6B` 等中轻量级模型，通义团队并未让它们各自从头跑完昂贵的四阶段强化学习，而是将完成四阶段锻造的旗舰模型（`Qwen3-235B-A22B` 与 `Qwen3-32B`）作为教师，直接对轻量级 Base 模型实施**强到弱蒸馏（Strong-to-Weak Distillation）**。

**这一双轨设计的工程智慧非常清晰**：把最昂贵的 RL 探索算力集中投入到极少数旗舰教师模型上，先攻克推理上限与双模式融合难题；随后通过强到弱蒸馏，以低得多的训练成本将旗舰模型的“思考轨迹、模式切换直觉与综合对齐行为”高保真地迁移至轻量级 MoE 与端侧稠密模型中。这正是 `Qwen3-30B-A3B` 与 `Qwen3-4B` 能以悬殊的算力劣势越级击穿上一代大模型的幕后推手。

<figure>
![Qwen3 官方四阶段后训练与强到弱蒸馏架构图](assets/post-training.png)
<figcaption>图 7：Qwen3 官方后训练架构原图。上方“Frontier Models”路径展示 Qwen3-235B-A22B 与 Qwen3-32B 历经四阶段后训练；下方“Lightweight Models”路径展示 30B-A3B 及 14B/8B/4B 等轻量基座直接承接旗舰教师的强到弱蒸馏（对应原文 Post-training）。</figcaption>
</figure>

<a id="ch-5"></a>
## 五、开发者实战指南：推理部署、多轮软切换与 MCP 智能体集成

*对应原文小节：Develop with Qwen3, Advanced Usages & Agentic Usages*

为了让全球开发者在发布当天就能零摩擦上手，通义博客用近三分之一的篇幅给出了覆盖单机推理、服务端部署、多轮动态软切换与 MCP 智能体编排的完整参考代码。

### 5.1 标准推理与思维链解析（Transformers / ModelScope）

在标准 Python 调用中，开发者通过 `tokenizer.apply_chat_template` 的 **`enable_thinking`** 参数即可进行硬开关控制（默认值为 `True`）。模型生成的思考过程以特殊结束符 `</think>`（对应词表 Token ID **`151668`**）与最终正文分隔，代码通过列表反转索引 `rindex` 精准切分 `thinking_content` 与 `content`：

```python
from modelscope import AutoModelForCausalLM, AutoTokenizer

model_name = "Qwen/Qwen3-30B-A3B"
tokenizer = AutoTokenizer.from_pretrained(model_name)
model = AutoModelForCausalLM.from_pretrained(
    model_name,
    torch_dtype="auto",
    device_map="auto"
)

messages = [{"role": "user", "content": "Give me a short introduction to large language model."}]
text = tokenizer.apply_chat_template(
    messages,
    tokenize=False,
    add_generation_prompt=True,
    enable_thinking=True  # 硬开关：True 为思考模式（默认），False 为非思考模式
)
model_inputs = tokenizer([text], return_tensors="pt").to(model.device)
generated_ids = model.generate(**model_inputs, max_new_tokens=32768)
output_ids = generated_ids[0][len(model_inputs.input_ids[0]):].tolist()

# 依据特殊 Token ID 151668 (</think>) 分离思考内容与最终答复
try:
    index = len(output_ids) - output_ids[::-1].index(151668)
except ValueError:
    index = 0

thinking_content = tokenizer.decode(output_ids[:index], skip_special_tokens=True).strip("\n")
content = tokenizer.decode(output_ids[index:], skip_special_tokens=True).strip("\n")
```

若需要全局关闭深度思考、以纯高速直答模式运行，只需将 `apply_chat_template` 中的 `enable_thinking` 设为 `False` 即可。

### 5.2 生产级服务端与本地一键部署

针对线上 OpenAI 兼容 API 服务，官方给出了两套主流推理引擎的最低版本要求与启动参数（内置推理内容解析器）：

- **SGLang（要求 `sglang>=0.4.6.post1`）**：
  ```bash
  python -m sglang.launch_server --model-path Qwen/Qwen3-30B-A3B --reasoning-parser qwen3
  ```
- **vLLM（要求 `vllm>=0.8.4`）**：
  ```bash
  vllm serve Qwen/Qwen3-30B-A3B --enable-reasoning --reasoning-parser deepseek_r1
  ```
- **本地开发与个人设备**：只需在终端运行 `ollama run qwen3:30b-a3b` 即可一键拉起；同时全面兼容 `LMStudio`、`MLX`（Apple Silicon 生态）、`llama.cpp` 与面向大 MoE 异构推理的 `KTransformers`。

### 5.3 多轮对话内的“软切换”机制（`/think` 与 `/no_think`）

除了 API 参数级别的硬开关，**Qwen3 还提供了一套极富巧思的对话内软切换机制（Soft Switch）**：只要保持 `enable_thinking=True`，用户就能在多轮对话的任意一轮用户输入或系统消息中动态插入 **`/think`** 或 **`/no_think`** 标签，逐轮即时切换模型的思考档位，**模型会自动遵循上下文中最近一次出现的切换指令**。

官方通过一个简洁的 `QwenChatbot` 三轮交互案例演示了这一体验：

1. **第一轮（默认开启思考）**：用户提问 `"How many r's in strawberries?"` —— 未附带任何标签，模型按默认设定进入思考模式，仔细拆解拼写后准确数出 `r` 的个数。
2. **第二轮（动态切入秒回）**：用户顺势追问 `"Then, how many r's in blueberries? /no_think"` —— 模型识别末尾的 `/no_think` 指令，跳过内部思考链直接给出快速答复。
3. **第三轮（随时切回复核）**：用户质疑 `"Really? /think"` —— 模型立刻切回深度思考轨，重新逐字母核验并给出严谨回复。

这种设计对于真实产品交互意义重大：应用层无需频繁重建会话上下文或切换后端模型实例，前端甚至可以把 `/think` 与 `/no_think` 封装成一个“深度思考”按钮或自适应路由策略，在同一段连续对话里灵活调配算力。

### 5.4 Qwen-Agent 与 MCP 工具生态集成

为了最大化发挥 Qwen3 的工具调用与智能体能力，团队推荐使用官方开源框架 **`Qwen-Agent`**。它在底层封装了 Qwen3 专属的工具调用模板与解析器，极大降低了业务接入复杂度。工具定义支持三种灵活来源：**直接传入 MCP（Model Context Protocol）配置文件**、启用 `Qwen-Agent` 内置工具（如 `code_interpreter`），或自定义接入外部业务函数。

在官方示例代码中，开发者只需几行配置即可把本地 vLLM/SGLang 端点（或阿里云百炼 `qwen_dashscope`）与多个 MCP 服务串联成一个可联网抓取网页、查询本地时区并执行代码的智能体：

```python
from qwen_agent.agents import Assistant

llm_cfg = {
    'model': 'Qwen3-30B-A3B',
    # 也可切换为阿里云百炼（Alibaba Model Studio）接口：
    # 'model_type': 'qwen_dashscope', 'api_key': os.getenv('DASHSCOPE_API_KEY'),
    'model_server': 'http://localhost:8000/v1',
    'api_key': 'EMPTY',
    # 若上游返回未分离 reasoning_content 与 content（即 <think>...</think> 混在正文中），
    # 可额外开启 'generate_cfg': {'thought_in_content': True}
}

tools = [
    {
        'mcpServers': {
            'time': {'command': 'uvx', 'args': ['mcp-server-time', '--local-timezone=Asia/Shanghai']},
            'fetch': {'command': 'uvx', 'args': ['mcp-server-fetch']},
        }
    },
    'code_interpreter',  # 内置代码解释器
]

bot = Assistant(llm=llm_cfg, function_list=tools)
messages = [{'role': 'user', 'content': 'https://qwenlm.github.io/blog/ Introduce the latest developments of Qwen'}]
for responses in bot.run(messages=messages):
    pass
print(responses)
```

细看注释还能发现一个贴心的工程接口细节：当推理服务尚未将思考过程拆分为独立的 `reasoning_content` 与 `content` 字段，而是直接把 `<think>...</think>` 拼接在响应正文里时，只需在 `generate_cfg` 中设置 `'thought_in_content': True`，`Qwen-Agent` 便能自动完成兼容解析。

<a id="ch-6"></a>
## 六、社区生态与未来路线：从训练模型时代迈向训练智能体时代

*对应原文小节：Friends of Qwen & Future Work*

在博客尾声的 *Friends of Qwen* 一节中，通义团队向长期共建工具链、推理框架与评测生态的全球社区伙伴致谢——“没有社区朋友的支持，就没有今天的 Qwen”——并邀请更多个人开发者与机构加入共建。

而在压轴的 *Future Work* 章节，通义千问团队将 Qwen3 定位为通往 **通用人工智能（AGI）** 与 **超级人工智能（ASI）** 道路上的一座重要里程碑：通过同步扩展预训练与强化学习的规模，模型实现了更高层级的智能跃升，并在单一权重内无缝统一了思考与非思考两种模式，将推理预算的控制权真正交还给了用户，同时借 119 种语言把前沿能力推向全球。

面向下一代演进，团队明确划出了**六条并行发力的核心技术航道**：

1. **继续优化模型架构与训练方法论**；
2. **持续扩大数据规模（Scaling Data）**；
3. **进一步提升模型参数规模（Increasing Model Size）**；
4. **继续延伸上下文长度（Extending Context Length）**；
5. **拓宽多模态能力边界（Broadening Modalities）**；
6. **推进基于环境反馈的强化学习（RL with Environmental Feedback），攻克长程推理（Long-Horizon Reasoning）难题**。

文章最后用一句极具历史坐标感的判断作结：

> “我们相信，行业正从一个以训练模型为核心的时代，迈向一个以训练智能体（Agent）为核心的时代。我们的下一次迭代，必将为每个人的工作与生活带来实质性的进步。”

回头审视整篇 Qwen3 技术博客，这句结语恰恰串联起了全文的所有技术拼图：36 万亿 Token 预训练与稀疏 MoE 是底座，四阶段 RL 与强到弱蒸馏是引擎，单模型混合思考与 Thinking Budget 滑尺是为了让智能体在不同步骤间按需分配推理算力，而原生 MCP 协议与 `Qwen-Agent` 则是连接真实数字环境的触手。**当思考的深度与行动的速度融为一体，大语言模型才真正具备了向自主智能体跃迁的工程前提。**

---

*整理说明：本精编全文严格依据阿里巴巴通义千问团队于 2025 年 4 月 29 日发布的官方技术博客《[Qwen3: Think Deeper, Act Faster](https://qwenlm.github.io/blog/qwen3/)》及四张随文官方原图编写，所有模型参数、基准评测得分、采样口径、119 语种列表与代码片段均逐项核验自原文一手资料，未混入未证实的外部传闻。*
