# 上下文工程才是智能体成败的分水岭：Anthropic 官方实战指南

> **原文**：[Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) · Anthropic Engineering Blog · 2025 年 9 月 29 日
> **作者**：Anthropic 应用 AI 团队（Prithvi Rajasekaran、Ethan Dixon、Carly Ryan、Jeremy Hadfield 等）
> **阅读说明**：这里是精华摘要，完整深度译读见 [[tab:transcript|精编全文]]，关键人物、系统与术语见 [[tab:verbatim|原文全文]]，人物与术语见 [[tab:glossary|人物与术语]]。

<figure>
![Prompt engineering vs. context engineering：单轮提示词工程与多轮智能体上下文策展的官方架构对比](assets/prompt-vs-context.png)
<figcaption>图 1：Anthropic 官方对比图——单轮提示词工程只管理静态的系统提示与用户输入，而面向智能体的上下文工程必须在每一轮工具调用循环中，从文档、工具、记忆文件与历史消息构成的庞大信息池里持续策展（Curation），向受限的上下文窗口精准投喂 Token。</figcaption>
</figure>

过去几年，应用 AI 的工程重心几乎全部押注在“提示词工程”（Prompt Engineering）上——如何打磨措辞、调校系统指令以换取更好的单轮回复。但在 2025 年 9 月底发布的这篇官方工程长文中，Anthropic 应用 AI 团队给出了一个更底层的判断：**当大语言模型从单轮问答演进为自主循环调用工具的智能体（Agent）时，决定系统上限的不再是某段神来之笔的提示词，而是每一轮推理前对整个上下文状态的动态策展——即“上下文工程”（Context Engineering）。**

上下文指的是一次采样中送入模型的所有 Token 总和，既包含系统提示与工具定义，也涵盖模型上下文协议（MCP）、外部数据、历史消息与工具返回结果。由于智能体在循环中会不断产出新的中间信息，上下文管理不再是一次性的写作任务，而是一场贯穿每一步推理的持续精炼。

贯穿整篇指南的第一性原理非常克制，却极难真正落地：**在有限的注意力预算内，找到能最大化目标行为概率的“最小高信号 Token 集合”。** 这句话不仅是写作系统提示的准绳，也是设计工具、改写 RAG 检索架构乃至支撑数小时长程任务的共同底色。

## 上下文不是免费存储，而是按 n² 消耗的有限注意力预算

很多人直觉认为，只要模型上下文窗口越做越大，把所有背景文档、工具和对话原封不动塞进去就能一劳永逸。Anthropic 用工程实践泼了一盆冷水：**“大海捞针”（Needle-in-a-Haystack）类基准测试已经揭示了普遍存在的“上下文腐化”（Context Rot）现象——随着窗口内 Token 数量攀升，模型准确召回关键信息的能力会不可避免地走低。**[^1]

这种退化并非某一家的实现缺陷，而是源于 Transformer 架构的底层物理约束。自注意力机制允许窗口内每一个 Token 去关注其余所有 Token，当长度为 `n` 时，模型内部需要维系 `n²` 组两两配对关系。窗口越长，注意力分配越被拉薄；再加上训练语料分布天然以短序列居多，模型在全局超长依赖上缺乏足够多的专用参数；即便借助位置编码插值（Position Encoding Interpolation）将模型强行外推到更长序列，位置感知精度仍会出现轻微折损。

> “这些因素共同造成的是性能梯度下降，而非断崖式崩塌：模型在长上下文下依然极具能力，但与短上下文相比，其信息检索与长距离推理的精准度会有所回落。”
> —— Anthropic 应用 AI 团队，《Effective context engineering for AI agents》第二章

因此，**必须像对待人类有限的工作记忆一样，把上下文视为一种边际收益递减的稀缺“注意力预算”（Attention Budget）。** 每多塞进一个无关 Token，都在悄悄挤占模型真正用于思考的预算。这正是“少即是多”成为智能体工程铁律的根本原因。

<figure>
![上下文腐化：n² 交互稀释注意力预算](assets/fig-1.svg)
<figcaption>图 2：上下文腐化机理示意——Token 长度增加令 n² 级两两注意力配对迅速膨胀，模型召回与推理精度并非断崖归零，而是呈梯度稀释；每一枚冗余 Token 都在持续消耗有限的注意力预算。</figcaption>
</figure>

## 好的静态上下文讲究“海拔刚好”与工具极简，而非穷举规则

围绕“最小高信号 Token 集合”这一原则，Anthropic 拆解了进入窗口前的三大静态组件：系统提示、工具定义与少样本示例。

**在系统提示词上，核心挑战是找准“恰当的抽象海拔”（Right Altitude）——落在两个常见失败模式之间的黄金区（Goldilocks Zone）。** 一端是“过度具体”（Too specific），工程师把脆弱的 `if-else` 业务规则硬编码进提示词，导致系统僵硬且难以维护；另一端是“过于空泛”（Too vague），只给几句抽象口号却假定模型默认知晓背景语境。在官方给出的“克劳德烘焙坊”（Claude's Bakery）客服示例里，恰到好处的提示词并不罗列穷尽的条件分支，而是清晰交代可用系统、给出四步响应框架与五条明确的升级边界，让模型既有锚点又有启发式自由度。

结构上，Anthropic 建议用 XML 标签（如 `<instructions>`）或 Markdown 标题切分模块，但同时指出，随着模型变强，具体格式本身正在变得没那么敏感。更重要的是工作流习惯：**“极简”不等于“简短”，而是先用最强模型跑通最小提示词，再根据真实失败案例定点增补规则与示例。**[^2]

<figure>
![Calibrating the system prompt：以 Claude's Bakery 客服为例展示过度具体、恰到好处与过于空泛三档系统提示海拔](assets/calibrating-prompt.png)
<figcaption>图 3：Anthropic 官方校准图——以“克劳德烘焙坊”客服智能体为例，对比硬编码六步 if-else（左）、结构化响应框架与清晰边界（中）以及三行空泛口号（右）三种提示词海拔。</figcaption>
</figure>

**在工具设计上，Anthropic 直指当下智能体最常见的通病：工具集臃肿、职责重叠。** 工具是智能体与外部信息及行动空间之间的契约，既要返回 Token 高效的结果，也要做到自包含、容错且参数无歧义。

> “如果一名人类工程师都无法明确指出在某个场景下应该调用哪一个工具，那就不该指望 AI 智能体能做得更好。”
> —— Anthropic 应用 AI 团队，《Effective context engineering for AI agents》第三章

至于少样本提示（Few-shot Prompting），团队同样反对把一长串边缘特例（Edge Cases）硬塞进提示词，而是倡导**精选少量多样且具代表性的经典范例（Canonical Examples）——对大模型而言，好的示例就是胜过千言万语的“图画”。**

## 从全量预灌转向即时按需检索，Claude Code 跑通了“混合检索”范式

Anthropic 在这篇文章中把智能体的定义进一步凝练为一句极简公式：**“在循环中自主使用工具的大语言模型”（LLMs autonomously using tools in a loop）。** 随着底层模型越来越聪明，获取外部上下文的工程范式也正在经历一场静默迁徙——从传统的推理前向量预召回（Pre-loaded RAG），转向“即时按需检索”（Just-in-Time Context Retrieval）。[^3]

在即时检索模式下，工程师不再提前把所有可能相关的文档切片一股脑灌入上下文，而是只让智能体持有**轻量级标识符（文件路径、已保存的查询语句、网页链接等）**，在运行时通过工具按需拉取原始数据。Anthropic 自家的编程智能体 `Claude Code` 在分析大型数据库时正是如此：模型主动编写定向查询、落盘结果，再借助 `head` 与 `tail` 等 Bash 命令局部检视数据，全程无需把整张大表载入上下文窗口。

这种设计的精妙之处不仅在于省 Token，还在于**文件系统自带的元数据本身就是廉价的高价值信号**——同样叫 `test_utils.py`，放在 `tests/` 目录与放在 `src/core_logic/` 目录下语义截然不同；文件大小暗示复杂度，命名规范透露用途，时间戳映射时效性。智能体得以借此实现**“渐进式披露”（Progressive Disclosure）**，像人类翻阅目录和书签一样逐层拼出认知，把工作记忆留给最关键的子集。

<figure>
![预注入 RAG 与即时检索的上下文路径对比](assets/fig-2.svg)
<figcaption>图 4：静态预注入 RAG 与即时按需检索的路径对比——全量预灌虽可降低单步延迟，却极易带来索引陈旧与窗口噪音膨胀；即时检索以少量探索耗时换取高信噪比，而混合模式兼顾二者。</figcaption>
</figure>

当然，Anthropic 也坦诚其工程权衡：运行时探索天然比预计算检索慢，若缺少得当的工具与引导，智能体可能陷入死胡同或滥用工具浪费预算。因此，**实战中最有效的往往是“混合策略”（Hybrid Strategy）**：例如 `Claude Code` 会在启动时把 `CLAUDE.md` 直接预加载进上下文以保证速度，同时把 `glob` 与 `grep` 交给模型在运行时按需搜索，既绕开了索引陈旧与复杂语法树维护的泥潭，又守住了响应效率。对于法律、金融这类内容变化较慢的领域，混合方案尤为契合；而在模型高速演进的当下，团队给出的最高建议依然质朴——**“先做最简单但行得通的方案”（do the simplest thing that works）。**

## 靠大窗口硬扛行不通：长程任务必须组合压缩、外存与子智能体

当任务从几分钟拉长到数十分钟甚至数小时——比如大型代码库迁移或深度课题研究——总 Token 消耗会轻松突破任何单次上下文窗口上限。Anthropic 明确指出，**单纯坐等“更大上下文窗口”并不是解法，因为在可预见的未来，无论窗口多大，上下文污染与信息相关性衰减都会持续制约顶级智能体的表现。**[^4]

为此，Anthropic 系统总结了三套可按场景组合的长程上下文管理范式：

| 管理范式 | 核心机制 | 代表工程落地 | 最佳适用场景 |
| :--- | :--- | :--- | :--- |
| **上下文压缩（Compaction）** | 窗口逼近上限时高保真提炼摘要并重启窗口，剔除旧工具原始输出 | `Claude Code` 保留架构决策、未解 Bug 与最近 5 个文件；平台级 `tool result clearing` | 需要高频来回沟通、保持连续对话流的任务 |
| **结构化笔记（Structured Note-Taking）** | 智能体定期向窗口外的持久文件写入状态，跨重置后主动回读 | `Claude Code` 待办清单、自定义 `NOTES.md`、`Sonnet 4.5` 公测记忆工具、`Claude` 玩宝可梦 | 阶段清晰、存在明确里程碑的迭代式开发或探索 |
| **子智能体隔离（Sub-Agent Architectures）** | 主控负责全局规划，子智能体在洁净窗口内深度检索并只回传浓缩摘要 | 单子智能体消耗数万 Token 探索，仅向主控返还 `1,000–2,000 Token` 精炼结论 | 可并行拆分、信息搜集量巨大的复杂研究与分析 |

这三种范式在工程落地中各有讲究。**做上下文压缩时，最大的风险是过度激进导致隐蔽却关键的上下文永久丢失。** Anthropic 建议在复杂的真实智能体轨迹（Traces）上反复调优压缩提示词：**先追求最大化召回率（Recall），确保不漏关键信息，再迭代提升精准率（Precision）剔除冗余。** 而最安全、最轻量的压缩起步点，是清理历史消息深处的原始工具返回结果（`tool result clearing`）——既然模型早已消化过早期的工具调用输出，继续在历史里保留完整原文几乎毫无收益。

**结构化笔记（亦称智能体记忆，Agentic Memory）则用极低开销解锁了跨越上下文重置的持久规划能力。** 文章给出了一个令人印象深刻的非编程案例——`Claude` 玩《宝可梦》（Pokémon）：即便没有专门提示过记忆格式，智能体也能跨数千步自行记账（例如记录“过去 1,234 步我一直在 1 号道路练级，皮卡丘朝着 10 级的目标已提升 8 级”），自发绘制探索地图、记录已解锁成就与对战策略，并在上下文重置后读取笔记无缝续玩数小时。伴随 `Sonnet 4.5` 发布，Anthropic 已在 Claude 开发者平台公测基于文件系统的记忆工具（Memory Tool）。

**子智能体架构则实现了清晰的“关注点分离”（Separation of Concerns）**：把极其冗长杂乱的搜索过程关进子智能体的独立上下文里，主智能体窗口只接收 `1,000–2,000 Token` 的提炼成果，专心做综合研判。Anthropic 在其多智能体研究系统文章中也验证过，该模式在复杂研究任务上相对单智能体有显著跃升。

<figure>
![长程任务三大范式：压缩、外存与子智能体](assets/fig-3.svg)
<figcaption>图 5：长程智能体三大上下文管理范式协同流图——上下文压缩维护对话连贯性，外部结构化笔记支撑跨重置里程碑，子智能体隔离海量检索噪音并浓缩回传，三者共同将长程任务引向低污染的连贯执行。</figcaption>
</figure>

## 原文还探讨了

文章末尾指出，随着底层模型能力持续跃迁，过度规定性的（Prescriptive）人工工程将逐步退场，智能体能够承担更高的自主权；但这绝不意味着上下文工程会过时——无论模型多聪明，**将上下文视作珍贵而有限的资源**始终是构建可靠智能体的核心命题。此外，文章还提及 Claude 开发者平台已同步开放工具结果清理、记忆工具公测以及配套的记忆与上下文管理实践手册（Cookbook），方便开发团队直接把上述原则迁移到生产环境。[^5]

---

*来源：Anthropic Engineering Blog，《Effective context engineering for AI agents》（2025 年 9 月 29 日），作者 Prithvi Rajasekaran、Ethan Dixon、Carly Ryan、Jeremy Hadfield 等。*

[^1]: 对应原文第二节 *Why context engineering is important to building capable agents*，探讨“大海捞针”基准揭示的 Context Rot、注意力预算与 Transformer `n²` 约束。
[^2]: 对应原文第三节 *The anatomy of effective context*，涵盖系统提示海拔、工具精简契约与精选少样本示例。
[^3]: 对应原文第四节 *Context retrieval and agentic search*，涵盖智能体定义、即时检索、元数据信号、渐进式披露及 `Claude Code` 混合策略。
[^4]: 对应原文 *Context engineering for long-horizon tasks* 一节，详解 Compaction、Structured Note-Taking（含宝可梦案例与 `Sonnet 4.5` 记忆工具）及 Sub-Agent Architectures。
[^5]: 对应原文第五节 *Conclusion* 与 *Acknowledgments*。
