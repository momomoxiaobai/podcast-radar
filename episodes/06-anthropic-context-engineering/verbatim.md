# Effective Context Engineering for AI Agents · 原文全文（Original Full Text）

> **原文链接**：[https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
>
> **说明**：完整保留英文原文以便中英对照核查；中文精编见 [[tab:digest|精华摘要]] 与 [[tab:transcript|精编全文]]。

### 01Context engineering vs. prompt engineering

# Effective context engineering for AI agents

PublishedSep 29, 2025

> **译**：发布于 2025年9月29日

TeamEngineering

> **译**：工程团队

Topics
- Context engineering
- Agents
- Tool useSee more...

Related articles

> **译**：相关文章

- EngineeringNov 4, 2025Code execution with MCP: Building more efficient agentsView more

After a few years of prompt engineering being the focus of attention in applied AI, a new term has come to prominence: context engineering. Building with language models is becoming less about finding the right words and phrases for your prompts, and more about answering the broader question of “what configuration of context is most likely to generate our model’s desired behavior?"

> **译**：在提示词工程（prompt engineering）作为应用人工智能焦点关注了数年之后，一个新术语开始崭露头角：上下文工程（context engineering）。利用语言模型进行构建，已经越来越不再局限于为提示词寻找合适的字词和短语，而是转向解答一个更宏观的问题：“什么样的上下文配置最有可能产生我们模型期望的行为？”

Context refers to the set of tokens included when sampling from a large-language model (LLM). The engineering problem at hand is optimizing the utility of those tokens against the inherent constraints of LLMs in order to consistently achieve a desired outcome. Effectively wrangling LLMs often requires thinking in context — in other words: considering the holistic state available to the LLM at any given time and what potential behaviors that state might yield.

> **译**：上下文是指从大语言模型（LLM）中采样时所包含的一组 token。当前的工程问题在于：在平衡 LLM 固有的约束条件的同时，优化这些 token 的效用，从而稳定地达成预期的结果。要有效地驾驭 LLM，通常需要进行“上下文思考”——换句话说，就是要考量在任何给定时间可供 LLM 使用的整体状态，以及该状态可能会产生哪些潜在行为。

In this post, we’ll explore the emerging art of context engineering and offer a refined mental model for building steerable, effective agents.

> **译**：在这篇文章中，我们将探讨新兴的上下文工程艺术，并为构建可引导、高效的智能体（agent）提供一个精细化的心智模型。

## Context engineering vs. prompt engineering

At Anthropic, we view context engineering as the natural progression of prompt engineering. Prompt engineering refers to methods for writing and organizing LLM instructions for optimal outcomes (see our docs for an overview and useful prompt engineering strategies). Context engineering refers to the set of strategies for curating and maintaining the optimal set of tokens (information) during LLM inference, including all the other information that may land there outside of the prompts.

> **译**：在 Anthropic，我们认为上下文工程是提示词工程的自然演进。提示词工程是指编写和组织 LLM 指令以获得最佳结果的方法（有关概述和实用的提示词工程策略，请参阅我们的文档）。上下文工程则指在 LLM 推理期间，策划和维护最佳 token（信息）集合的一系列策略，其中包含了提示词之外可能落入该上下文中的所有其他信息。

In the early days of engineering with LLMs, prompting was the biggest component of AI engineering work, as the majority of use cases outside of everyday chat interactions required prompts optimized for one-shot classification or text generation tasks. As the term implies, the primary focus of prompt engineering is how to write effective prompts, particularly system prompts. However, as we move towards engineering more capable agents that operate over multiple turns of inference and longer time horizons, we need strategies for managing the entire context state (system instructions, tools, Model Context Protocol (MCP), external data, message history, etc).

> **译**：在使用 LLM 进行工程实践的早期阶段，提示词编写是人工智能工程工作中最核心的部分，因为除了日常聊天交互之外的大多数用例，都需要针对单次（one-shot）分类或文本生成任务进行优化的提示词。顾名思义，提示词工程的核心关注点在于如何编写有效的提示词，尤其是系统提示词。然而，随着我们逐步转向构建能够在多轮推理和更长远时间范围内运行的、能力更强的智能体，我们需要制定相应的策略来管理整个上下文状态（包括系统指令、工具、模型上下文协议（MCP）、外部数据、消息历史记录等）。

An agent running in a loop generates more and more data that could be relevant for the next turn of inference, and this information must be cyclically refined. Context engineering is the art and science of curating what will go into the limited context window from that constantly evolving universe of possible information.

> **译**：循环运行的智能体会生成越来越多可能与下一轮推理相关的数据，这些信息必须经过循环精炼。上下文工程是一门艺术与科学，负责从那个不断演变的潜在信息宇宙中，精心策划出哪些内容能够进入有限的上下文窗口。

In contrast to the discrete task of writing a prompt, context engineering is iterative and the curation phase happens each time we decide what to pass to the model.

> **译**：与编写提示词这一离散任务不同，上下文工程具有迭代性，且策划阶段发生在我们每一次决定向模型传递什么内容的时刻。

## Why context engineering is important to building capable agents

Despite their speed and ability to manage larger and larger volumes of data, we’ve observed that LLMs, like humans, lose focus or experience confusion at a certain point. Studies on needle-in-a-haystack style benchmarking have uncovered the concept of context rot: as the number of tokens in the context window increases, the model’s ability to accurately recall information from that context decreases.

> **译**：尽管 LLM 具有极高的速度和处理越来越大容量数据的能力，但我们观察到，它们和人类一样，在达到某个临界点时也会失去焦点或陷入混淆。针对“大海捞针”（needle-in-a-haystack）式基准测试的研究揭示了“上下文衰减”（context rot）的概念：随着上下文窗口中 token 数量的增加，模型从该上下文中准确回忆信息的能力会随之下降。

While some models exhibit more gentle degradation than others, this characteristic emerges across all models. Context, therefore, must be treated as a finite resource with diminishing marginal returns. Like humans, who have limited working memory capacity, LLMs have an “attention budget” that they draw on when parsing large volumes of context. Every new token introduced depletes this budget by some amount, increasing the need to carefully curate the tokens available to the LLM.

> **译**：尽管某些模型的性能下降表现得更为温和，但这一特征在所有模型中都会出现。因此，必须将上下文视为一种具有边际效益递减特征的有限资源。正如人类的工作记忆容量有限一样，LLM 也有一个在解析大量上下文时会消耗的“注意力预算”（attention budget）。引入的每一个新token都会消耗该预算的一部分，从而更加凸显了精心策划供 LLM 使用的 token 的必要性。

This attention scarcity stems from architectural constraints of LLMs. LLMs are based on the transformer architecture, which enables every token to attend to every other token across the entire context. This results in n² pairwise relationships for n tokens.

> **译**：这种注意力匮乏源于 LLM 的架构约束。LLM 基于 Transformer 架构，该架构使每个 token 能够在整个上下文中关注其他所有 token。对于 \(n\) 个 token 而言，这会产生 \(n^2\) 个两两配对关系。

As its context length increases, a model's ability to capture these pairwise relationships gets stretched thin, creating a natural tension between context size and attention focus. Additionally, models develop their attention patterns from training data distributions where shorter sequences are typically more common than longer ones. This means models have less experience with, and fewer specialized parameters for, context-wide dependencies.

> **译**：随着上下文长度的增加，模型捕获这些两两关系的能力会被严重稀释，从而在上下文规模与注意力焦点之间产生一种天然的张力。此外，模型的注意力模式是在训练数据分布中形成的，在这些分布中，较短的序列通常比较长的序列更为常见。这意味着模型对于跨上下文的全局依赖关系缺乏足够的经验和专门的参数。

Techniques like position encoding interpolation allow models to handle longer sequences by adapting them to the originally trained smaller context, though with some degradation in token position understanding. These factors create a performance gradient rather than a hard cliff: models remain highly capable at longer contexts but may show reduced precision for information retrieval and long-range reasoning compared to their performance on shorter contexts.

> **译**：位置编码插值（position encoding interpolation）等技术允许模型通过将较长序列适应到最初训练的较小上下文中来处理更长的序列，尽管这会带来对 token 位置理解的某种程度的退化。这些因素共同作用，形成了一个性能渐变带（performance gradient）而非断崖式下跌：模型在较长上下文中依然保持着极高的能力，但与较短上下文中的表现相比，其在信息检索和长距离推理方面的精度可能会有所下降。

These realities mean that thoughtful context engineering is essential for building capable agents.

> **译**：这些现实情况意味着，深思熟虑的上下文工程对于构建高能力的智能体至关重要。

## The anatomy of effective context

Given that LLMs are constrained by a finite attention budget, good context engineering means finding the smallest possible set of high-signal tokens that maximize the likelihood of some desired outcome. Implementing this practice is much easier said than done, but in the following section, we outline what this guiding principle means in practice across the different components of context.

> **译**：鉴于 LLM 受制于有限的注意力预算，优秀的上下文工程意味着找出尽可能小的、高信号的 token 集合，以最大化某种预期结果的可能性。将这一实践落地远比听上去要困难得多，但在下一节中，我们将概述这一指导原则在上下文各个组件的实际操作中究竟意味着什么。

System prompts should be extremely clear and use simple, direct language that presents ideas at the right altitude for the agent. The right altitude is the Goldilocks zone between two common failure modes. At one extreme, we see engineers hardcoding complex, brittle logic in their prompts to elicit exact agentic behavior. This approach creates fragility and increases maintenance complexity over time. At the other extreme, engineers sometimes provide vague, high-level guidance that fails to give the LLM concrete signals for desired outputs or falsely assumes shared context. The optimal altitude strikes a balance: specific enough to guide behavior effectively, yet flexible enough to provide the model with strong heuristics to guide behavior.

> **译**：系统提示词应极其清晰，并使用简单直接的语言，以适合该智能体的“正确高度”来呈现观点。正确的高度是介于两种常见失败模式之间的“金发姑娘区”（Goldilocks zone）。在一个极端，我们看到工程师在提示词中硬编码了复杂且脆弱的逻辑，以诱导精确的智能体行为。这种方法会造成脆弱性，并随着时间的推移增加维护复杂度。在另一个极端，工程师有时会提供模糊的高层指导，无法为 LLM 提供针对期望输出的具体信号，或者错误地假定存在共享上下文。最佳的高度达到了平衡：既足够具体以有效地引导行为，又足够灵活以向模型提供强大的启发式规则来指导行为。

At one end of the spectrum, we see brittle if-else hardcoded prompts, and at the other end we see prompts that are overly general or falsely assume shared context.

> **译**：在这一谱系的一端，我们看到的是脆弱的 if-else 硬编码提示词；而在另一端，我们看到的是过于笼统或错误假定共享上下文的提示词。

We recommend organizing prompts into distinct sections (like <background_information>, <instructions>, ## Tool guidance, ## Output description, etc) and using techniques like XML tagging or Markdown headers to delineate these sections, although the exact formatting of prompts is likely becoming less important as models become more capable.

> **译**：我们建议将提示词组织为不同的部分（如 `<background_information>`、`<instructions>`、`## Tool guidance`、`## Output description` 等），并使用 XML 标签或 Markdown 标题等技术来划定这些部分，尽管随着模型能力的不断增强，提示词的具体格式可能正在变得没那么重要。

Regardless of how you decide to structure your system prompt, you should be striving for the minimal set of information that fully outlines your expected behavior. (Note that minimal does not necessarily mean short; you still need to give the agent sufficient information up front to ensure it adheres to the desired behavior.) It’s best to start by testing a minimal prompt with the best model available to see how it performs on your task, and then add clear instructions and examples to improve performance based on failure modes found during initial testing.

> **译**：无论您决定如何构建系统提示词，都应当力求用最少的信息集完整勾勒出您所期望的行为。（请注意，最少并不一定意味着简短；您仍然需要预先向智能体提供充足的信息，以确保其遵循期望的行为。）最好的做法是，首先使用可获得的最佳模型对极简提示词进行测试，观察其在您的任务上的表现，然后根据初始测试中发现的失败模式，逐步添加清晰的指令和示例以提升性能。

Tools allow agents to operate with their environment and pull in new, additional context as they work. Because tools define the contract between agents and their information/action space, it’s extremely important that tools promote efficiency, both by returning information that is token efficient and by encouraging efficient agent behaviors.

> **译**：工具允许智能体与环境进行交互，并在工作时引入新的额外上下文。由于工具定义了智能体与其信息/动作空间之间的契约，因此确保工具能够促进效率至关重要——既要通过返回具备 token 效率的信息来实现，也要通过鼓励高效的智能体行为来实现。

In Writing tools for AI agents – with AI agents, we discussed building tools that are well understood by LLMs and have minimal overlap in functionality. Similar to the functions of a well-designed codebase, tools should be self-contained, robust to error, and extremely clear with respect to their intended use. Input parameters should similarly be descriptive, unambiguous, and play to the inherent strengths of the model.

> **译**：在《为AI智能体编写工具——利用AI智能体》一文中，我们讨论了构建能够被LLM轻松理解且功能重叠极少的工具。类似于设计良好的代码库的功能，工具应当是自包含的、对错误具有鲁棒性的，并且在其预期用途方面极其清晰。输入参数同样应当具有描述性、无歧义性，并充分发挥模型的固有优势。

One of the most common failure modes we see is bloated tool sets that cover too much functionality or lead to ambiguous decision points about which tool to use. If a human engineer can’t definitively say which tool should be used in a given situation, an AI agent can’t be expected to do better. As we’ll discuss later, curating a minimal viable set of tools for the agent can also lead to more reliable maintenance and pruning of context over long interactions.

> **译**：我们见到的最常见失败模式之一是工具集过于臃肿，涵盖了过多功能，或者导致关于使用哪个工具的决策点含糊不清。如果人类工程师无法在给定情况下明确指出应该使用哪个工具，就不能指望AI智能体做得更好。正如我们稍后将讨论的那样，为智能体精选一套最小可行工具集，还能在长时间的交互过程中实现更可靠的维护和上下文修剪。

Providing examples, otherwise known as few-shot prompting, is a well known best practice that we continue to strongly advise. However, teams will often stuff a laundry list of edge cases into a prompt in an attempt to articulate every possible rule the LLM should follow for a particular task. We do not recommend this. Instead, we recommend working to curate a set of diverse, canonical examples that effectively portray the expected behavior of the agent. For an LLM, examples are the “pictures” worth a thousand words.

> **译**：提供示例（也称为少样本提示词）是一种广为人知的最佳实践，我们依然强烈建议这样做。然而，团队往往会在提示词中塞入一大堆边缘情况，试图阐明LLM针对特定任务应遵循的所有可能规则。我们不建议这样做。相反，我们建议努力精选一组多样化、规范的示例，以便有效地展现智能体的预期行为。对于LLM而言，示例就是“胜过千言万语”的图片。

Our overall guidance across the different components of context (system prompts, tools, examples, message history, etc) is to be thoughtful and keep your context informative, yet tight. Now let's dive into dynamically retrieving context at runtime.

> **译**：我们在上下文各个组成部分（系统提示词、工具、示例、消息历史等）上的总体指导原则是：经过深思熟虑，保持上下文信息丰富且精炼。现在，让我们深入探讨如何在运行时动态检索上下文。

## Context retrieval and agentic search

In Building effective AI agents, we highlighted the differences between LLM-based workflows and agents. Since we wrote that post, we’ve gravitated towards a simple definition for agents: LLMs autonomously using tools in a loop.

> **译**：在《构建高效的AI智能体》一文中，我们强调了基于LLM的工作流与智能体之间的差异。自那篇文章发表以来，我们逐渐倾向于对智能体下一个简单的定义：LLM在循环中自主使用工具。

Working alongside our customers, we’ve seen the field converging on this simple paradigm. As the underlying models become more capable, the level of autonomy of agents can scale: smarter models allow agents to independently navigate nuanced problem spaces and recover from errors.

> **译**：在与客户的合作中，我们看到业内正收敛于这一简单的范式。随着底层模型变得愈发强大，智能体的自主级别也可以随之扩展：更聪明的模型允许智能体独立地驾驭微妙的问题空间并从错误中恢复。

We’re now seeing a shift in how engineers think about designing context for agents. Today, many AI-native applications employ some form of embedding-based pre-inference time retrieval to surface important context for the agent to reason over. As the field transitions to more agentic approaches, we increasingly see teams augmenting these retrieval systems with “just in time” context strategies.

> **译**：我们现在看到，工程师在思考如何为智能体设计上下文时发生了转变。如今，许多AI原生应用都采用某种形式的基于嵌入的推理前检索，以浮现出重要的上下文供智能体进行推理。随着行业向更多样化的自主方法过渡，我们越来越多地看到团队用“即时”（just in time）上下文策略来增强这些检索系统。

Rather than pre-processing all relevant data up front, agents built with the “just in time” approach maintain lightweight identifiers (file paths, stored queries, web links, etc.) and use these references to dynamically load data into context at runtime using tools. Anthropic’s agentic coding solution Claude Code uses this approach to perform complex data analysis over large databases. The model can write targeted queries, store results, and leverage Bash commands like head and tail to analyze large volumes of data without ever loading the full data objects into context. This approach mirrors human cognition: we generally don’t memorize entire corpuses of information, but rather introduce external organization and indexing systems like file systems, inboxes, and bookmarks to retrieve relevant information on demand.

> **译**：采用“即时”方法的智能体不是预先处理所有相关数据，而是维护轻量级的标识符（文件路径、存储的查询、网络链接等），并使用这些引用在运行时通过工具将数据动态加载到上下文中。Anthropic的智能体代码编写解决方案Claude Code就采用了这种方法，对大型数据库执行复杂的数据分析。该模型可以编写有针对性的查询、存储结果，并利用诸如head和tail之类的Bash命令来分析大量数据，而无需将完整的数据对象加载到上下文中。这种方法反映了人类的认知：我们通常不会记住全部的信息语料库，而是引入诸如文件系统、收件箱和书签等外部组织与索引系统，以便按需检索相关信息。

Beyond storage efficiency, the metadata of these references provides a mechanism to efficiently refine behavior, whether explicitly provided or intuitive. To an agent operating in a file system, the presence of a file named test_utils.py in a tests folder implies a different purpose than a file with the same name located in src/core_logic/ Folder hierarchies, naming conventions, and timestamps all provide important signals that help both humans and agents understand how and when to utilize information.

> **译**：除了存储效率之外，这些引用的元数据还提供了一种有效优化行为的机制（无论是显式提供还是直观的）。对于在文件系统中运行的智能体而言，位于tests文件夹中名为test_utils.py的文件的存在，暗示着与位于src/core_logic/文件夹中同名文件不同的用途。文件夹层级、命名约定和时间戳都提供了重要的信号，帮助人类和智能体理解如何以及何时利用信息。

Letting agents navigate and retrieve data autonomously also enables progressive disclosure—in other words, allows agents to incrementally discover relevant context through exploration. Each interaction yields context that informs the next decision: file sizes suggest complexity; naming conventions hint at purpose; timestamps can be a proxy for relevance. Agents can assemble understanding layer by layer, maintaining only what's necessary in working memory and leveraging note-taking strategies for additional persistence. This self-managed context window keeps the agent focused on relevant subsets rather than drowning in exhaustive but potentially irrelevant information.

> **译**：让智能体自主导航和检索数据还能够实现渐进式披露——换句话说，允许智能体通过探索逐步发现相关的上下文。每一次交互都会产生指导下一个决策的上下文：文件大小暗示了复杂性；命名约定暗示了用途；时间戳可以作为相关性的代理。智能体可以一层一层地构建理解，在工作记忆中仅保留必要的内容，并利用记事策略来获得额外的持久性。这种自我管理的上下文窗口使智能体能够专注于相关的子集，而不是淹没在穷尽但可能不相关的信息中。

Of course, there's a trade-off: runtime exploration is slower than retrieving pre-computed data. Not only that, but opinionated and thoughtful engineering is required to ensure that an LLM has the right tools and heuristics for effectively navigating its information landscape. Without proper guidance, an agent can waste context by misusing tools, chasing dead-ends, or failing to identify key information.

> **译**：当然，这其中存在权衡：运行时探索比检索预先计算的数据要慢。不仅如此，还需要有主见且深思熟虑的工程设计，以确保LLM拥有正确的工具和启发式方法，从而有效地导航其信息景观。如果没有适当的引导，智能体可能会通过滥用工具、追寻死胡同或未能识别关键信息来浪费上下文。

In certain settings, the most effective agents might employ a hybrid strategy, retrieving some data up front for speed, and pursuing further autonomous exploration at its discretion. The decision boundary for the ‘right’ level of autonomy depends on the task. Claude Code is an agent that employs this hybrid model: CLAUDE.md files are naively dropped into context up front, while primitives like glob and grep allow it to navigate its environment and retrieve files just-in-time, effectively bypassing the issues of stale indexing and complex syntax trees.

> **译**：在某些环境中，最有效的智能体可能会采用混合策略，为了速度预先检索一些数据，并自行决定进行进一步的自主探索。“正确”自主级别的决策边界取决于具体任务。Claude Code就是采用这种混合模型的智能体：CLAUDE.md文件被朴素地预先放入上下文中，而glob和grep等原语则允许它导航其环境并即时检索文件，从而有效地绕过了过时的索引和复杂的语法树等问题。

The hybrid strategy might be better suited for contexts with less dynamic content, such as legal or finance work. As model capabilities improve, agentic design will trend towards letting intelligent models act intelligently, with progressively less human curation. Given the rapid pace of progress in the field, "do the simplest thing that works" will likely remain our best advice for teams building agents on top of Claude.

> **译**：混合策略可能更适合动态内容较少的情境，例如法律或财务工作。随着模型能力的提升，智能体设计将趋向于让智能模型进行智能行动，而人类的策划则逐步减少。鉴于该领域迅捷的进展步伐，“做管用的最简单的事情”很可能仍然是我们给在Claude之上构建智能体的团队的最佳建议。

### Context engineering for long-horizon tasks

Long-horizon tasks require agents to maintain coherence, context, and goal-directed behavior over sequences of actions where the token count exceeds the LLM’s context window. For tasks that span tens of minutes to multiple hours of continuous work, like large codebase migrations or comprehensive research projects, agents require specialized techniques to work around the context window size limitation.

> **译**：长视野任务要求智能体在一系列动作中保持连贯性、上下文和目标导向的行为，而在此期间Token数量会超出LLM的上下文窗口。对于跨越数十分钟到数小时连续工作的任务（例如大型代码库迁移或全面的研究项目），智能体需要专门的技术来克服上下文窗口大小的限制。

Waiting for larger context windows might seem like an obvious tactic. But it's likely that for the foreseeable future, context windows of all sizes will be subject to context pollution and information relevance concerns—at least for situations where the strongest agent performance is desired. To enable agents to work effectively across extended time horizons, we've developed a few techniques that address these context pollution constraints directly: compaction, structured note-taking, and multi-agent architectures.

> **译**：等待更大的上下文窗口似乎是一个显而易见的策略。但在可预见的未来，所有大小的上下文窗口很可能都将面临上下文污染和信息相关性问题——至少在需要实现最强智能体性能的情况下是如此。为了使智能体能够在扩展的时间视野内有效工作，我们开发了几项直接解决这些上下文污染限制的技术：压缩、结构化记事以及多智能体架构。

#### Compaction

Compaction is the practice of taking a conversation nearing the context window limit, summarizing its contents, and reinitiating a new context window with the summary. Compaction typically serves as the first lever in context engineering to drive better long-term coherence. At its core, compaction distills the contents of a context window in a high-fidelity manner, enabling the agent to continue with minimal performance degradation.

> **译**：压缩是指获取接近上下文窗口极限的对话、总结其内容，并用该摘要重新初始化一个新的上下文窗口的做法。压缩通常充当上下文工程中推动更好长期连贯性的第一大杠杆。其核心在于，压缩以高保真度提炼上下文窗口的内容，使智能体能够以极小的性能退化继续运行。

In Claude Code, for example, we implement this by passing the message history to the model to summarize and compress the most critical details. The model preserves architectural decisions, unresolved bugs, and implementation details while discarding redundant tool outputs or messages. The agent can then continue with this compressed context plus the five most recently accessed files. Users get continuity without worrying about context window limitations.

> **译**：以 Claude Code 为例，我们通过将消息历史传递给模型来对其进行总结，并压缩最关键的细节，从而实现这一点。模型保留了架构决策、未解决的bug和实现细节，同时丢弃冗余的工具输出或消息。随后，agent 就可以利用这个压缩后的上下文以及最近访问的五个文件继续工作。用户在获得连续性的同时，不必担心上下文窗口的限制。

The art of compaction lies in the selection of what to keep versus what to discard, as overly aggressive compaction can result in the loss of subtle but critical context whose importance only becomes apparent later. For engineers implementing compaction systems, we recommend carefully tuning your prompt on complex agent traces. Start by maximizing recall to ensure your compaction prompt captures every relevant piece of information from the trace, then iterate to improve precision by eliminating superfluous content.

> **译**：压缩的艺术在于权衡保留什么与丢弃什么，因为过于激进的压缩可能导致细微但至关重要的上下文丢失，而其重要性往往在后续才显现出来。对于实现压缩系统的工程师，我们建议在复杂的 agent 轨迹上仔细调优你的 prompt。首先最大化召回率，以确保你的压缩 prompt 能够捕获轨迹中的每一个相关信息，然后通过迭代消除多余内容来提高精确度。

An example of low-hanging superfluous content is clearing tool calls and results – once a tool has been called deep in the message history, why would the agent need to see the raw result again? One of the safest lightest touch forms of compaction is tool result clearing, most recently launched as a feature on the Claude Developer Platform.

> **译**：容易上手且显然多余的内容之一是清理工具调用和结果——一旦某个工具在消息历史深处被调用过，agent 为什么还需要再次查看原始结果呢？最安全、最轻量级的压缩形式之一就是工具结果清理，这也是最近在 Claude 开发者平台上推出的功能。

#### Structured note-taking

Structured note-taking, or agentic memory, is a technique where the agent regularly writes notes persisted to memory outside of the context window. These notes get pulled back into the context window at later times.

> **译**：结构化记笔记或 agentic memory（智能体记忆）是一种技术，即 agent 定期编写并持久化存储在上下文窗口之外的记忆中的笔记。这些笔记随后会在后续时间被拉回到上下文窗口中。

This strategy provides persistent memory with minimal overhead. Like Claude Code creating a to-do list, or your custom agent maintaining a NOTES.md file, this simple pattern allows the agent to track progress across complex tasks, maintaining critical context and dependencies that would otherwise be lost across dozens of tool calls.

> **译**：这种策略以极小的开销提供了持久化记忆。就像 Claude Code 创建待办事项列表，或你的自定义 agent 维护一个 NOTES.md 文件一样，这种简单的模式允许 agent 跨复杂任务追踪进展，从而维护在数十次工具调用中否则会丢失的关键上下文和依赖关系。

Claude playing Pokémon demonstrates how memory transforms agent capabilities in non-coding domains. The agent maintains precise tallies across thousands of game steps—tracking objectives like "for the last 1,234 steps I've been training my Pokémon in Route 1, Pikachu has gained 8 levels toward the target of 10." Without any prompting about memory structure, it develops maps of explored regions, remembers which key achievements it has unlocked, and maintains strategic notes of combat strategies that help it learn which attacks work best against different opponents.

> **译**：Claude 玩宝可梦（Pokémon）的游戏过程展示了记忆如何在非编码领域彻底改变 agent 的能力。该 agent 在数千个游戏步骤中维持了精准的计数——追踪诸如“在过去的 1,234 个步骤中，我一直在 1 号道路上训练我的宝可梦，皮卡丘为了达到 10 级的目标已经提升了 8 级”这样的目标。在没有任何关于记忆结构提示的情况下，它绘制了探索区域的地图，记住了自己解锁了哪些关键成就，并维护了对抗策略的战术笔记，从而帮助它了解哪些攻击对不同的对手最有效。

After context resets, the agent reads its own notes and continues multi-hour training sequences or dungeon explorations. This coherence across summarization steps enables long-horizon strategies that would be impossible when keeping all the information in the LLM’s context window alone.

> **译**：上下文重置后，agent 会读取自己的笔记，并继续进行长达数小时的训练序列或地下城探索。这种跨越总结步骤的连贯性，使得仅将所有信息保存在 LLM 上下文窗口中时根本不可能实现的超长视野策略成为可能。

As part of our Sonnet 4.5 launch, we released a memory tool in public beta on the Claude Developer Platform that makes it easier to store and consult information outside the context window through a file-based system. This allows agents to build up knowledge bases over time, maintain project state across sessions, and reference previous work without keeping everything in context.

> **译**：作为 Sonnet 4.5 发布的一部分，我们在 Claude 开发者平台上以公开测试版的形式发布了一个记忆工具，它通过基于文件的系统，使得在上下文窗口之外存储和查阅信息变得更加容易。这使 agent 能够随着时间积累知识库，跨会话维护项目状态，并在无需将所有内容都保留在上下文中的情况下引用先前的工作。

#### Sub-agent architectures

Sub-agent architectures provide another way around context limitations. Rather than one agent attempting to maintain state across an entire project, specialized sub-agents can handle focused tasks with clean context windows. The main agent coordinates with a high-level plan while subagents perform deep technical work or use tools to find relevant information. Each subagent might explore extensively, using tens of thousands of tokens or more, but returns only a condensed, distilled summary of its work (often 1,000-2,000 tokens).

> **译**：子 agent 架构提供了另一种绕过上下文限制的方法。与其让单个 agent 试图在整个项目中维护状态，不如由专用的子 agent 在干净的上下文窗口中处理专注的任务。主 agent 通过高层计划进行协调，而子 agent 则执行深度的技术工作或使用工具查找相关信息。每个子 agent 可能会进行广泛的探索，消耗数万甚至更多的 token，但只返回对其工作凝练、提炼后的总结（通常为 1,000-2,000 个 token）。

This approach achieves a clear separation of concerns—the detailed search context remains isolated within sub-agents, while the lead agent focuses on synthesizing and analyzing the results. This pattern, discussed in How we built our multi-agent research system, showed a substantial improvement over single-agent systems on complex research tasks.

> **译**：这种方法实现了清晰的关注点分离——详细的搜索上下文保留在子 agent 内部隔离状态，而主 agent 则专注于综合和分析结果。在《我们是如何构建多 agent 研究系统的》一文中讨论的这种模式，在复杂的研究所任务上表现出了对单 agent 系统的显著改进。

The choice between these approaches depends on task characteristics. For example:

> **译**：在这些方法之间进行选择取决于任务的特征。例如：

- Compaction maintains conversational flow for tasks requiring extensive back-and-forth;
- Note-taking excels for iterative development with clear milestones;
- Multi-agent architectures handle complex research and analysis where parallel exploration pays dividends.Even as models continue to improve, the challenge of maintaining coherence across extended interactions will remain central to building more effective agents.

## Conclusion

Context engineering represents a fundamental shift in how we build with LLMs. As models become more capable, the challenge isn't just crafting the perfect prompt—it's thoughtfully curating what information enters the model's limited attention budget at each step. Whether you're implementing compaction for long-horizon tasks, designing token-efficient tools, or enabling agents to explore their environment just-in-time, the guiding principle remains the same: find the smallest set of high-signal tokens that maximize the likelihood of your desired outcome.

> **译**：上下文工程代表了我们使用 LLM 构建应用方式的根本性转变。随着能力越来越强，挑战不仅在于精心设计完美的 prompt，更在于深思熟虑地策划哪些信息在每个步骤进入模型有限的注意力预算中。无论你是在为长视野任务实现压缩、设计高效的 token 工具，还是让 agent 能够即时（just-in-time）探索其环境，指导原则始终如一：找到能够最大化你期望结果可能性的最小高信号 token 集。

The techniques we've outlined will continue evolving as models improve. We're already seeing that smarter models require less prescriptive engineering, allowing agents to operate with more autonomy. But even as capabilities scale, treating context as a precious, finite resource will remain central to building reliable, effective agents.

> **译**：随着模型的改进，我们概述的技术将继续演进。我们已经看到，更智能的模型需要更少的规范性工程，从而允许 agent 以更高的自主性运行。但即使能力规模不断扩大，将上下文视为宝贵的有限资源，仍将是构建可靠、有效 agent 的核心。

Get started with context engineering in the Claude Developer Platform today, and access helpful tips and best practices via our memory and context management cookbook.

> **译**：立即在 Claude 开发者平台上开始体验上下文工程，并通过我们的记忆与上下文管理 Cookbook 访问实用的技巧和最佳实践。

## Acknowledgments

Written by Anthropic's Applied AI team: Prithvi Rajasekaran, Ethan Dixon, Carly Ryan, and Jeremy Hadfield, with contributions from team members Rafi Ayub, Hannah Moran, Cal Rueb, and Connor Jennings. Special thanks to Molly Vorwerck, Stuart Ritchie, and Maggie Vo for their support.

> **译**：本文由 Anthropic Applied AI（应用 AI）团队的 Prithvi Rajasekaran、Ethan Dixon、Carly Ryan 和 Jeremy Hadfield 撰写，团队成员 Rafi Ayub、Hannah Moran、Cal Rueb 和 Connor Jennings 也做出了贡献。特别感谢 Molly Vorwerck、Stuart Ritchie 和 Maggie Vo 的支持。
