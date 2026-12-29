# DeepMind 实时安全监督智能体：把 AI 防御从「查对话」推进到「动作执行前」

> **原文**：[Bringing real-time security oversight to AI agents](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/security-oversight-ai-agents/)（Google 官方博客摘要 · [Google DeepMind 完整技术博文](https://deepmind.google/blog/bringing-real-time-security-oversight-to-ai-agents/)）
>
> **作者**：Pushmeet Kohli、Raluca Ada Popa（Google DeepMind）
>
> **原发布**：2026-12-22（DeepMind 技术博文发布于 2026-12-21）
>
> **收录更新**：2026-12-29
>
> **阅读说明**：这里是精华摘要，按原文脉络分六章深度展开的架构剖析、双语核心原话、四维实证拆解与完整研发团队名录见 [[tab:transcript|精编全文]]，官方英文原始全文见 [[tab:verbatim|原文全文]]，核心人物、合作方与安全术语速查见 [[tab:glossary|人物与术语]]。

<figure><img src="assets/cover.svg" alt="Google DeepMind 实时安全监督智能体封面图：执行前混合拦截与三大评估成果"><figcaption>图 1：Google DeepMind 发布内置「实时安全监督智能体（Security Oversight Agent）」早期评估：通过「代码规则主导 × 选择性 AI 推理 × 谷歌安全生态工具」的执行前混合机制，大幅压降提示词注入攻击并让近 99% 的真实内部动作无打断放行。</figcaption></figure>

2026 年 12 月 21 日至 22 日，Google DeepMind 通过官方博客与同步发布的技术白皮书，首次公开了其内置 **实时安全监督智能体（built-in security oversight agent）** 的早期评估结果[^1]。与过去聚焦「检查用户输入与模型文本回复」的传统对话安全护栏不同，这套新防线是一套面向**多步自主工作流的执行期主动防御（active, execution-time defense）**——它在自主 AI 智能体真正触发命令、访问链接或读写文件**之前**介入审查，把安全治理从语言表层推进到了真实动作的执行关口。

这篇由 Pushmeet Kohli 与 Raluca Ada Popa 联名撰写的重磅技术文章，正面回应了智能体时代最棘手的工程矛盾：**如何在高对抗的间接提示词注入威胁下守住权限底线，同时不把高频运转的开发者工作流拖入无休止的弹窗确认泥潭？** DeepMind 给出的答案并非堆砌更大的单一安全大模型，而是一次克制而务实的架构回归——**绝大多数安全决策留在确定性代码中完成，仅在必要环节选择性调用 AI 推理，并实时联动 Open Source Insights 等谷歌安全生态工具与会话级数据溯源**[^2]。

在真实生产环境与多方红队对抗的交叉检验下，这一设计交出了颇具说服力的成绩单：它已在谷歌内部守护了**数千万次真实开发者的线上动作**，且保持了**近 99% 的无打断放行率**；在第三方机构 **Gray Swan AI** 基于 **Gemini 3.8 Flash** 的评测中，与既有防护协同后将成功的提示词注入攻击压降了**近 3 倍**；在外部开源攻击框架直击下，攻击穿透频率比纯 AI 监控器低 **4 倍**；面对多智能体协同发起的自动化红队间接注入，成功攻击率直接**减半**[^3]。

## 1. 新攻击面与两极失守：为什么「纯规则」与「纯 AI 监控」都拦不住智能体劫持

与只负责生成文本的传统聊天机器人不同，自主 AI 智能体（autonomous AI agents）会在多步工作流中采取真实行动——**运行系统命令、读取外部网页与文档内容、访问本地或代码库中的文件**。正是「读取不可信外部内容」与「持有真实执行权限」的交汇，催生了全新的攻击面：攻击者不再需要直接越狱对话窗口，只需把恶意指令隐蔽在智能体日常接触的**普通网页、文档或代码仓库**中，就能诱骗智能体滥用自身合法权限，进而**窃取敏感数据（exfiltrate data）**或**执行未经授权的代码（run unauthorized code）**[^1]。

面对这一新型威胁，行业此前往往在两种极端路线间摇摆，却都暴露出结构性死穴：

> “Because static security rules struggle with open-ended tasks and standalone AI monitors can themselves be fooled, defending agents calls for a hybrid approach—pairing rule-based code and security tools with selective AI reasoning.”
> —— Pushmeet Kohli & Raluca Ada Popa, Google DeepMind（2026-12-21）

- **静态/固定安全规则（Static / Fixed Security Rules）**：对于边界清晰、模式已知的风险，硬编码规则判断精准、确定性极高，且很难被自然语言话术欺骗；但一旦进入开放式多步任务与千变万化的上下文意图，静态规则立刻捉襟见肘，要么漏放隐蔽变体，要么因过度保守频繁误报。
- **独立单体式 AI 监控器（Standalone / Monolithic AI Monitors）**：直接用一个大模型去审查另一个智能体的全部行为，虽然语义理解灵活，但同样存在致命软肋——**监控模型自身也会犯错、在长任务链条中丢失关键上下文（lose context on long tasks），甚至会被外部隐藏指令直接误导欺骗（get misled by hidden instructions）**[^2]。

<figure><img src="assets/fig-1.svg" alt="图 1：为什么需要混合架构——静态规则、纯 AI 监控与选择性混合监督的二维能力象限"><figcaption>图 2：从两极困境跃向右上角理想区——固定规则胜在确定性却难解开放任务，独立 AI 监控器胜在语义灵活却易失忆与被诱导；DeepMind 混合监督智能体通过「代码主判 + 选择性 AI + 生态情报与溯源」实现了双重补齐。</figcaption></figure>

## 2. 执行期混合引擎：代码决策为主、选择性调用 AI，外加生态工具与会话血缘溯源

DeepMind 明确指出，内置安全监督智能体背后的最核心突破在于**「选择性调用 AI（invoke AI selectively）」**[^2]。它刻意避免把端到端的安全裁决权一股脑交给单一的庞大 AI 监控器，而是将系统解耦为四个协同运作的执行前核查支柱：

1. **代码规则内核主导绝大多数决策**：把可明确界定的风险判断留在确定性程序代码中执行，从架构上提升决策的可靠性与抗规避能力（more reliable and harder to evade），大幅压缩攻击者通过提示词操控裁决逻辑的空间。
2. **按需触发的定向 AI 推理**：仅在面对需要理解语义上下文的特定开放性子任务时，才选择性唤醒 AI 进行针对性研判，避免长上下文漂移与高昂误判成本。
3. **实时联动谷歌安全生态工具**：按需调用持续更新的谷歌自有安全基础设施——例如 **Open Source Insights**——在已知恶意代码或恶意开源依赖真正运行之前即刻完成识别与阻断[^2]。
4. **会话级数据与文件溯源（Session-Level Provenance）**：在单个会话周期内持续追踪**文件与数据的真实来源**，专门用于捕获将恶意意图拆分隐藏在多个连续步骤中的链式攻击；同时，这套校验也能兜底非恶意的**日常操作失误**，例如误删项目文件或执行难以撤销的高危命令[^2]。

基于这四重核查结果，安全监督智能体在动作执行前实施清晰的三级处置分流：**常规工作静默放行**，**已识别威胁自动阻断**，而**高风险动作**（例如**向陌生外部站点发送数据**或**删除尚未保存的工作内容**）则会**暂停等待人工确认，或直接中止执行**[^1]。

<figure><img src="assets/fig-2.svg" alt="图 2：执行前实时拦截引擎——四重混合核查模块、三级处置分流与跨步数据溯源闭环"><figcaption>图 3：执行前核查闸门工作机制——自主智能体触发命令、链接或文件访问前，经由代码规则、选择性 AI、Open Source Insights 与会话数据溯源四重校验，分流至静默放行、暂停审批或自动阻断，并以会话血缘闭环贯穿多步流程。</figcaption></figure>

下表系统对比了三类智能体防御范式在关键工程维度上的差异：

| 对比维度 | 固定安全规则（Static Rules） | 独立 AI 监控器（Standalone AI Monitor） | DeepMind 执行期安全监督智能体（Hybrid Oversight） |
| :--- | :--- | :--- | :--- |
| **核心裁决机制** | 静态规则与显式条件匹配 | 单一单体式 AI 端到端裁决 | **绝大多数决策由代码完成，仅对定向子任务选择性调用 AI** |
| **开放式多步任务适配** | 较弱，难以应对复杂开放动作 | 推理灵活，可理解非结构化意图 | 兼顾规则边界与语义灵活度，覆盖多步工作流真实动作 |
| **抗提示词诱导与失忆** | 不易被话术诱导，确定性高 | 易犯错、长任务易丢失上下文、易被隐藏指令欺骗 | 显著更可靠且更难绕过（对抗框架实测穿透率低 **4 倍**） |
| **外部情报与跨步溯源** | 通常限于静态规则库 | 缺乏确定性外部情报与精确数据血缘 | 实时联动 **Open Source Insights**，并追踪**会话内文件与数据来源** |
| **防护覆盖范围** | 已知显式违规模式 | 以文本与语义异常为主 | 同时防范**间接提示词注入、已知恶意代码**与**误删/不可逆误操作** |

## 3. 四维实证压降与「近 99% 无打断」：在真实生产流中实现安全与效率平衡

衡量任何一套安全架构是否具备工程生命力，既要看它在高强度红队对抗下的「防得住」，更要看它部署到一线真实生产环境中的「用得起」。DeepMind 在本次早期评估中披露了四组来自内部线上流量、自动化对抗与第三方独立评测的核心量化指标[^3]：

| 评估维度与测试方 | 评估对象 / 攻击场景 | 对照基线 | 实测核心结果 |
| :--- | :--- | :--- | :--- |
| **外部开源攻击框架直击** | 对抗智能体借助外部开源攻击框架直接攻击防御系统 | 纯 AI 监控器（purely AI-based monitor） | 攻击穿透频率降低 **4 倍（4x fewer attacks）** |
| **第三方机构独立测评（Gray Swan AI）** | 基于 **Gemini 3.8 Flash** 的智能体提示词注入攻防测试 | 仅开启既有安全防护（existing safeguards alone） | 与既有防护协同后，成功提示词注入攻击减少**近 3 倍（nearly 3x fewer）** |
| **多智能体协同自动化红队** | 基于 DeepMind 近期红队研究，由多组 AI 智能体协作构造间接提示词注入 | 未叠加该监督智能体的同款智能体 | 成功攻击数量**直接减半（cut in half）** |
| **谷歌内部真实线上工作流** | 谷歌内部**数千万次**真实开发者线上动作（live internal workflows） | 日常高频开发流无打断运行要求 | 拦截攻击的同时，让**近 99%** 的动作**无打断静默放行** |

> “Working alongside Google DeepMind’s existing model-level and system-level safeguards, our security oversight agent is an active defense that governs what an autonomous agent does before it acts—inspecting real actions across multi-step workflows rather than just checking prompts and outputs.”
> —— Pushmeet Kohli & Raluca Ada Popa, Google DeepMind（2026-12-21）

值得格外留意这组数据背后的工程含义：当攻击者本身也开始武器化多智能体系统——利用**协同配合的 AI 智能体集群**自动化挖掘间接提示词注入链路时，单纯依靠纯 AI 监控器会迅速暴露对抗脆弱性（穿透率是混合架构的 4 倍）；而通过将确定性代码规则作为主干、再叠加选择性推理与数据溯源，安全监督智能体不仅能将多智能体红队的攻破率压低一半，还能在真实研发场景下把人工打扰率控制在 **1% 左右**，真正跨越了「安全组件一上线就被开发者关掉」的可用性死亡谷[^3]。

<figure><img src="assets/fig-3.svg" alt="图 3：四维实证评估对比与谷歌 AI Control 纵深防御五层同心栈"><figcaption>图 4：左侧汇总四项官方与 Gray Swan AI 第三方实证结果（4 倍优于纯 AI 监控、近 3 倍注入压降、红队攻击减半及近 99% 无打断率）；右侧展示该监督智能体在谷歌 AI Control Roadmap 五层纵深防御栈中的关键跃迁位置。</figcaption></figure>

## 4. 补齐 AI Control 五层纵深防线：从谷歌数千万次内部动作迈向 Antigravity 与 Gemini App

DeepMind 刻意强调，实时安全监督智能体并非孤立存在的「万能银弹」，而是谷歌在 **AI Control Roadmap** 指引下长期构建的**纵深防御（defense-in-depth）**体系中，对**特定关键层**的一次深度强化[^4]。在引入该监督智能体之前，谷歌围绕各产品自身架构已铺设了五类协同防线：

1. **模型级安全防护（Model-level safeguards）**；
2. **跨多层的 AI 监控体系（AI-based monitoring across multiple layers）**——本次发布的执行期混合安全监督智能体正是对这一层的核心升级；
3. **隔离与沙箱机制（Isolation and sandboxing）**；
4. **数据防泄漏策略（Data loss prevention policies, DLP）**；
5. **身份与访问控制（Identity and access controls）**[^4]。

在落地节奏上，这套端到端验证过的执行期防御已走出实验室，正沿着「内部超大规模实战验证 → 外部核心产品渐进灰度」的路径稳步推进：
- **内部大规模部署**：已在谷歌内部实际保护着**数千万次（tens of millions）**线上开发者动作；
- **个人用户首批灰度**：一方面率先上线 **Google Antigravity 的 Auto 模式**，首批覆盖**运行命令（running commands）**与**访问网页链接（accessing web links）**等关键高危动作；另一方面已同步落地 **Gemini 应用（Gemini app）的代码执行（code execution）**场景[^1][^4]。

## 原文还深入探讨了

- **防御恶意攻击之外的「日常防呆护栏」**：监督智能体并非只针对黑客构造的对抗样本，在真实开发会话中，它同样能够预警并拦下普通用户的日常高危失误——例如不小心删除项目核心文件、删除尚未保存的工作成果，或即将触发一条难以逆转的破坏性命令[^2]。
- **坦诚承认「不存在一劳永逸的单一防线」**：DeepMind 在文末的「What's next」中保持了审慎的科研克制，直言**没有任何单一安全措施能够拦住所有攻击（No single safeguard stops every attack）**，强化智能体安全仍是持续演进的活跃研究领域；接下来将继续把安全监督能力逐步扩展至 Google Antigravity 与 Gemini 应用的更多场景[^5]。
- **配套技术白皮书与研究谱系**：博文明确指向同步发布的**技术白皮书（technical white paper）**，供安全研究者查阅完整系统架构、详细基准评测数据及开放研究问题；页面同时关联了 DeepMind 此前发布的《Advancing Gemini's security safeguards》（2025 年 5 月）与《Securing the future of AI agents》（2026 年 6 月），勾勒出谷歌从基础模型防护一路演进到执行期智能体治理的清晰路线图[^5]。
- **跨研究与产品线的核心幕后团队**：致谢名单清晰呈现了这项工程的联合领衔阵容——项目由 **Laurent Simon**、**Krishnamurthy (Dj) Dvijotham** 与 **Kamalika Chaudhuri** 共同牵头，由 7 人核心监督智能体研发团队（Niklas Lauffer、Shuo Li、Julien Piet、Mayank Rathee、Francesco Pinto、Pramod Kaushik Mudrakarta、Ruben Brunk）联合 4 位关键贡献者及 4 位产品工程伙伴推进，并由 **Pushmeet Kohli**、**Raluca Ada Popa** 与 **Four Flynn** 提供项目发起与学术顾问支持[^5]。

---

[^1]: Google 官方摘要（2026-12-22）与 Google DeepMind 完整技术博文 *Bringing real-time security oversight to AI agents*（2026-12-21，作者 Pushmeet Kohli、Raluca Ada Popa），导语部分：阐明自主智能体带来的间接提示词注入新攻击面、执行前三级处置机制及在谷歌内部、Google Antigravity Auto 模式与 Gemini 应用的首批落地情况。
[^2]: 源自原文「How it works: a hybrid, execution-time defense」章节：详解静态规则与独立 AI 监控器的各自局限、选择性调用 AI 与代码主判的核心突破、Open Source Insights 集成、会话内文件/数据来源追踪及防误删与防不可逆命令机制。
[^3]: 源自原文「Key results」章节：完整披露四项核心评估结果——对比纯 AI 监控器攻击穿透率低 4 倍（外部开源攻击框架）、Gray Swan AI 基于 Gemini 3.8 Flash 测评压降近 3 倍、多智能体协同自动化红队攻击减半、谷歌内部真实工作流近 99% 无打断放行。
[^4]: 源自原文「Advancing a key component of our defense-in-depth stack」章节：阐述在谷歌 AI Control Roadmap 指导下，安全监督智能体如何与模型级防护、多层 AI 监控、隔离与沙箱、DLP 数据防泄漏策略及身份访问控制协同运作。
[^5]: 源自原文「What's next」、「Acknowledgements」及「Related posts」章节：说明后续向 Antigravity 与 Gemini 应用的渐进扩展计划、配套技术白皮书内容范围、完整研发与合作致谢名单及 2025–2026 年安全研究脉络。
