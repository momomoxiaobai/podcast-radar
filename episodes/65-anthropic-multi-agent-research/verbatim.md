# How We Built Our Multi-Agent Research System (Anthropic) · 原文全文

> **来源说明**：源自官方原文全文（https://www.anthropic.com/engineering/multi-agent-research-system）
>
> **阅读导航**：本页为 100% 完整原始文本（零删减，支持上方关键词检索跳转）。快速把握核心结论请切换 [[tab:digest|精华摘要]]，图文结构化精读请切换 [[tab:transcript|精编全文]]，人物与概念速查见 [[tab:glossary|人物与术语]]。

---

###

Claude now has Research capabilities that allow it to search across the web, Google Workspace, and any integrations to accomplish complex tasks.

> **译**：Claude 现已具备研究（Research）能力，能够跨网络、Google Workspace 以及各种集成工具进行搜索，从而完成复杂的任务。

The journey of this multi-agent system from prototype to production taught us critical lessons about system architecture, tool design, and prompt engineering. A multi-agent system consists of multiple agents (LLMs autonomously using tools in a loop) working together. Our Research feature involves an agent that plans a research process based on user queries, and then uses tools to create parallel agents that search for information simultaneously. Systems with multiple agents introduce new challenges in agent coordination, evaluation, and reliability.

> **译**：这个多智能体系统从原型走向生产的过程，让我们在系统架构、工具设计和提示词工程方面吸取了宝贵的教训。多智能体系统由多个协同工作的智能体（在循环中自主使用工具的 LLM）组成。我们的 Research 功能包含一个智能体：它根据用户查询规划研究流程，然后利用工具创建并行智能体来同时搜索信息。包含多个智能体系统在智能体协调、评估和可靠性方面带来了新的挑战。

This post breaks down the principles that worked for us—we hope you'll find them useful to apply when building your own multi-agent systems.

> **译**：这篇文章剖析了对我们有效的原则——我们希望这些原则能对你在构建自己的多智能体系统时有所帮助。

## Benefits of a multi-agent system

Research work involves open-ended problems where it’s very difficult to predict the required steps in advance. You can’t hardcode a fixed path for exploring complex topics, as the process is inherently dynamic and path-dependent. When people conduct research, they tend to continuously update their approach based on discoveries, following leads that emerge during investigation.

> **译**：研究工作涉及开放式问题，很难提前预测所需的步骤。你无法为探索复杂主题硬编码一条固定的路径，因为这个过程本质上是动态且路径依赖的。当人们进行研究时，他们往往会根据新发现不断更新方法，顺着调查过程中浮现的线索继续深入。

This unpredictability makes AI agents particularly well-suited for research tasks. Research demands the flexibility to pivot or explore tangential connections as the investigation unfolds. The model must operate autonomously for many turns, making decisions about which directions to pursue based on intermediate findings. A linear, one-shot pipeline cannot handle these tasks.

> **译**：这种不可预测性使得 AI 智能体特别适合处理研究任务。研究需要具备随着调查展开而灵活转向或探索切入点的能力。模型必须在多个轮次中自主运行，根据中间发现决定接下来要追求的方向。线性的单次（one-shot）管线无法处理这些任务。

The essence of search is compression: distilling insights from a vast corpus. Subagents facilitate compression by operating in parallel with their own context windows, exploring different aspects of the question simultaneously before condensing the most important tokens for the lead research agent. Each subagent also provides separation of concerns—distinct tools, prompts, and exploration trajectories—which reduces path dependency and enables thorough, independent investigations.

> **译**：搜索的本质是压缩：从庞大的语料库中提炼出深刻见解。子智能体通过在各自的上下文窗口中并行运行来促进压缩，它们同时探索问题的不同方面，然后为主研究智能体浓缩最重要的 Token。每个子智能体还提供了关注点分离——不同的工具、提示词和探索轨迹——这减少了路径依赖，并实现了彻底、独立的调查。

Once intelligence reaches a threshold, multi-agent systems become a vital way to scale performance. For instance, although individual humans have become more intelligent in the last 100,000 years, human societies have become exponentially more capable in the information age because of our collective intelligence and ability to coordinate. Even generally-intelligent agents face limits when operating as individuals; groups of agents can accomplish far more.

> **译**：一旦智能水平达到某个阈值，多智能体系统就成为扩展性能的关键途径。例如，尽管在过去 10,000 年中单个人类的智力有所提升，但由于我们的集体智慧和协调能力，人类社会在信息时代的能力却呈指数级增长。即使是具备通用智能的智能体在单兵作战时也面临限制；而智能体群组则能完成远超个体的任务。

Our internal evaluations show that multi-agent research systems excel especially for breadth-first queries that involve pursuing multiple independent directions simultaneously. We found that a multi-agent system with Claude Opus 4 as the lead agent and Claude Sonnet 4 subagents outperformed single-agent Claude Opus 4 by 90.2% on our internal research eval. For example, when asked to identify all the board members of the companies in the Information Technology S&P 500, the multi-agent system found the correct answers by decomposing this into tasks for subagents, while the single agent system failed to find the answer with slow, sequential searches.

> **译**：我们的内部评估表明，多智能体研究系统在处理涉及同时追求多个独立方向的广度优先查询时表现尤以出色。我们发现，以 Claude Opus 4 作为主智能体、Claude Sonnet 4 作为子智能体的多智能体系统，在我们的内部研究评估中比单智能体 Claude Opus 4 的性能提升了 90.2%。例如，当被要求识别信息技术标普 500 指数中所有公司的董事会成员时，多智能体系统通过将任务分解给子智能体找到了正确答案，而单智能体系统则由于缓慢的顺序搜索而未能找到答案。

Multi-agent systems work mainly because they help spend enough tokens to solve the problem. In our analysis, three factors explained 95% of the performance variance in the BrowseComp evaluation (which tests the ability of browsing agents to locate hard-to-find information). We found that token usage by itself explains 80% of the variance, with the number of tool calls and the model choice as the two other explanatory factors. This finding validates our architecture that distributes work across agents with separate context windows to add more capacity for parallel reasoning. The latest Claude models act as large efficiency multipliers on token use, as upgrading to Claude Sonnet 4 is a larger performance gain than doubling the token budget on Claude Sonnet 3.7. Multi-agent architectures effectively scale token usage for tasks that exceed the limits of single agents.

> **译**：多智能体系统之所以有效，主要是因为它们有助于消耗足够多的 Token 来解决问题。在我们的分析中，有三个因素解释了 BrowseComp 评估中 95% 的性能方差（该评估测试了浏览智能体定位难以查找的信息的能力）。我们发现，仅 Token 用量本身就解释了 80% 的方差，而工具调用次数和模型选择则是另外两个解释性因素。这一发现验证了我们的架构：它将工作分摊到拥有独立上下文窗口的智能体上，从而为并行推理增加了更多容量。最新的 Claude 模型充当了 Token 使用效率的大幅乘数，因为升级到 Claude Sonnet 4 带来的性能提升，要大于将 Claude Sonnet 3.7 的 Token 预算加倍。多智能体架构有效地为超出单智能体极限的任务扩展了 Token 使用量。

There is a downside: in practice, these architectures burn through tokens fast. In our data, agents typically use about 4× more tokens than chat interactions, and multi-agent systems use about 15× more tokens than chats. For economic viability, multi-agent systems require tasks where the value of the task is high enough to pay for the increased performance. Further, some domains that require all agents to share the same context or involve many dependencies between agents are not a good fit for multi-agent systems today. For instance, most coding tasks involve fewer truly parallelizable tasks than research, and LLM agents are not yet great at coordinating and delegating to other agents in real time. We’ve found that multi-agent systems excel at valuable tasks that involve heavy parallelization, information that exceeds single context windows, and interfacing with numerous complex tools.

> **译**：但也有一个缺点：在实践中，这些架构会迅速消耗大量的 Token。根据我们的数据，智能体通常使用的 Token 比聊天交互多约 4 倍，而多智能体系统使用的 Token 比聊天多约 15 倍。为了保证经济可行性，多智能体系统所处理的任务其价值必须高到足以支付性能提升带来的成本。此外，某些要求所有智能体共享相同上下文或涉及智能体之间大量依赖关系的领域，目前并不适合多智能体系统。例如，大多数编码任务涉及的真正可并行化任务比研究要少，而且 LLM 智能体在实时协调和委托给其他智能体方面还不够出色。我们发现，多智能体系统擅长处理那些价值高、涉及高度并行化、信息超出单个上下文窗口以及需要与众多复杂工具进行交互的任务。

## Architecture overview for Research

Our Research system uses a multi-agent architecture with an orchestrator-worker pattern, where a lead agent coordinates the process while delegating to specialized subagents that operate in parallel.

> **译**：我们的 Research 系统采用了带有“编排者-工作者”（orchestrator-worker）模式的多智能体架构，其中主智能体负责协调整个流程，同时将任务委派给并行运行的专业子智能体。

The multi-agent architecture in action: user queries flow through a lead agent that creates specialized subagents to search for different aspects in parallel.

> **译**：运行中的多智能体架构：用户查询流经主智能体，主智能体创建专业的子智能体来并行搜索不同的方面。

When a user submits a query, the lead agent analyzes it, develops a strategy, and spawns subagents to explore different aspects simultaneously. As shown in the diagram above, the subagents act as intelligent filters by iteratively using search tools to gather information, in this case on AI agent companies in 2025, and then returning a list of companies to the lead agent so it can compile a final answer.

> **译**：当用户提交查询时，主智能体会对其进行分析，制定策略，并派生子智能体同时探索不同的方面。如上图所示，子智能体通过迭代使用搜索工具来收集信息（本例中是关于 2025 年 AI 智能体公司的信息），充当智能过滤器的角色，然后将公司列表返回给主智能体，以便其汇总最终答案。

Traditional approaches using Retrieval Augmented Generation (RAG) use static retrieval. That is, they fetch some set of chunks that are most similar to an input query and use these chunks to generate a response. In contrast, our architecture uses a multi-step search that dynamically finds relevant information, adapts to new findings, and analyzes results to formulate high-quality answers.

> **译**：使用检索增强生成（RAG）的传统方法采用的是静态检索。也就是说，它们获取与输入查询最相似的一组文本块，并使用这些文本块来生成响应。相比之下，我们的架构使用的是多步搜索，它能动态寻找相关信息、适应新发现，并分析结果以制定高质量的答案。

Process diagram showing the complete workflow of our multi-agent Research system. When a user submits a query, the system creates a LeadResearcher agent that enters an iterative research process. The LeadResearcher begins by thinking through the approach and saving its plan to Memory to persist the context, since if the context window exceeds 200,000 tokens it will be truncated and it is important to retain the plan. It then creates specialized Subagents (two are shown here, but it can be any number) with specific research tasks. Each Subagent independently performs web searches, evaluates tool results using interleaved thinking, and returns findings to the LeadResearcher. The LeadResearcher synthesizes these results and decides whether more research is needed—if so, it can create additional subagents or refine its strategy. Once sufficient information is gathered, the system exits the research loop and passes all findings to a CitationAgent, which processes the documents and research report to identify specific locations for citations. This ensures all claims are properly attributed to their sources. The final research results, complete with citations, are then returned to the user.

> **译**：展示我们多智能体 Research 系统完整工作流的流程图。当用户提交查询时，系统会创建一个 LeadResearcher（首席研究员）智能体，该智能体进入迭代研究流程。LeadResearcher 首先通过思考梳理方法，并将其计划保存到 Memory（内存）中以持久化上下文，因为如果上下文窗口超过 20万个 Token，它将被截断，而保留计划至关重要。然后，它会创建带有特定研究任务的专业 Subagents（此处显示两个，但数量不限）。每个 Subagent 独立执行网页搜索，通过交错思考评估工具结果，并将发现返回给 LeadResearcher。LeadResearcher 综合这些结果并决定是否需要更多研究——如果是，它还可以创建更多的子智能体或优化其策略。一旦收集到足够的信息，系统便退出研究循环，并将所有发现传递给 CitationAgent（引用智能体），后者会处理文档和研究报告，以确定引用的具体位置。这确保了所有主张都能正确归因于其来源。随后，带有完整引用的最终研究结果将被返回给用户。

## Prompt engineering and evaluations for research agents

Multi-agent systems have key differences from single-agent systems, including a rapid growth in coordination complexity. Early agents made errors like spawning 50 subagents for simple queries, scouring the web endlessly for nonexistent sources, and distracting each other with excessive updates. Since each agent is steered by a prompt, prompt engineering was our primary lever for improving these behaviors. Below are some principles we learned for prompting agents:

> **译**：多智能体系统与单兵智能体系统有着本质区别，其中一个显著特点是协调复杂度的急剧增长。早期的智能体曾犯过诸如针对简单查询衍生出 50 个子智能体、无休止地在全网搜寻并不存在的来源、以及用过多的更新互相干扰等错误。由于每个智能体都由提示词驱动，提示词工程便成为了我们改善这些行为的主要手段。以下是我们为智能体编写提示词总结出的一些原则：

- Think like your agents. To iterate on prompts, you must understand their effects. To help us do this, we built simulations using our Console with the exact prompts and tools from our system, then watched agents work step-by-step. This immediately revealed failure modes: agents continuing when they already had sufficient results, using overly verbose search queries, or selecting incorrect tools. Effective prompting relies on developing an accurate mental model of the agent, which can make the most impactful changes obvious.
- Teach the orchestrator how to delegate. In our system, the lead agent decomposes queries into subtasks and describes them to subagents. Each subagent needs an objective, an output format, guidance on the tools and sources to use, and clear task boundaries. Without detailed task descriptions, agents duplicate work, leave gaps, or fail to find necessary information. We started by allowing the lead agent to give simple, short instructions like 'research the semiconductor shortage,' but found these instructions often were vague enough that subagents misinterpreted the task or performed the exact same searches as other agents. For instance, one subagent explored the 2021 automotive chip crisis while 2 others duplicated work investigating current 2025 supply chains, without an effective division of labor.
- Scale effort to query complexity. Agents struggle to judge appropriate effort for different tasks, so we embedded scaling rules in the prompts. Simple fact-finding requires just 1 agent with 3-10 tool calls, direct comparisons might need 2-4 subagents with 10-15 calls each, and complex research might use more than 10 subagents with clearly divided responsibilities. These explicit guidelines help the lead agent allocate resources efficiently and prevent overinvestment in simple queries, which was a common failure mode in our early versions.
- Tool design and selection are critical. Agent-tool interfaces are as critical as human-computer interfaces. Using the right tool is efficient—often, it’s strictly necessary. For instance, an agent searching the web for context that only exists in Slack is doomed from the start. With MCP servers that give the model access to external tools, this problem compounds, as agents encounter unseen tools with descriptions of wildly varying quality. We gave our agents explicit heuristics: for example, examine all available tools first, match tool usage to user intent, search the web for broad external exploration, or prefer specialized tools over generic ones. Bad tool descriptions can send agents down completely wrong paths, so each tool needs a distinct purpose and a clear description.
- Let agents improve themselves. We found that the Claude 4 models can be excellent prompt engineers. When given a prompt and a failure mode, they are able to diagnose why the agent is failing and suggest improvements. We even created a tool-testing agent—when given a flawed MCP tool, it attempts to use the tool and then rewrites the tool description to avoid failures. By testing the tool dozens of times, this agent found key nuances and bugs. This process for improving tool ergonomics resulted in a 40% decrease in task completion time for future agents using the new description, because they were able to avoid most mistakes.
- Start wide, then narrow down. Search strategy should mirror expert human research: explore the landscape before drilling into specifics. Agents often default to overly long, specific queries that return few results. We counteracted this tendency by prompting agents to start with short, broad queries, evaluate what’s available, then progressively narrow focus.
- Guide the thinking process.Extended thinking mode, which leads Claude to output additional tokens in a visible thinking process, can serve as a controllable scratchpad. The lead agent uses thinking to plan its approach, assessing which tools fit the task, determining query complexity and subagent count, and defining each subagent’s role. Our testing showed that extended thinking improved instruction-following, reasoning, and efficiency. Subagents also plan, then use interleaved thinking after tool results to evaluate quality, identify gaps, and refine their next query. This makes subagents more effective in adapting to any task.
- Parallel tool calling transforms speed and performance. Complex research tasks naturally involve exploring many sources. Our early agents executed sequential searches, which was painfully slow. For speed, we introduced two kinds of parallelization: (1) the lead agent spins up 3-5 subagents in parallel rather than serially; (2) the subagents use 3+ tools in parallel. These changes cut research time by up to 90% for complex queries, allowing Research to do more work in minutes instead of hours while covering more information than other systems.

Our prompting strategy focuses on instilling good heuristics rather than rigid rules. We studied how skilled humans approach research tasks and encoded these strategies in our prompts—strategies like decomposing difficult questions into smaller tasks, carefully evaluating the quality of sources, adjusting search approaches based on new information, and recognizing when to focus on depth (investigating one topic in detail) vs. breadth (exploring many topics in parallel). We also proactively mitigated unintended side effects by setting explicit guardrails to prevent the agents from spiraling out of control. Finally, we focused on a fast iteration loop with observability and test cases.

> **译**：我们的提示词策略侧重于灌输优秀的启发式方法（heuristics），而非死板的规则。我们研究了熟练人类如何开展研究任务，并将这些策略编码到提示词中——例如将复杂问题分解为更小的任务、仔细评估信息源质量、根据新信息调整搜索方法、以及识别何时应专注于深度（深入调查某个主题）与广度（并行探索多个主题）的平衡。我们还通过设置明确的安全护栏（guardrails）来主动缓解非预期的副作用，防止智能体失控。最后，我们聚焦于具备可观测性（observability）和测试用例的快速迭代循环。

## Effective evaluation of agents

Good evaluations are essential for building reliable AI applications, and agents are no different. However, evaluating multi-agent systems presents unique challenges. Traditional evaluations often assume that the AI follows the same steps each time: given input X, the system should follow path Y to produce output Z. But multi-agent systems don't work this way. Even with identical starting points, agents might take completely different valid paths to reach their goal. One agent might search three sources while another searches ten, or they might use different tools to find the same answer. Because we don’t always know what the right steps are, we usually can't just check if agents followed the “correct” steps we prescribed in advance. Instead, we need flexible evaluation methods that judge whether agents achieved the right outcomes while also following a reasonable process.

> **译**：优秀的评估对于构建可靠的 AI 应用至关重要，智能体也不例外。然而，评估多智能体系统带来了独特的挑战。传统评估通常假设 AI 每次都遵循相同的步骤：给定输入 X，系统应当沿着路径 Y 产生输出 Z。但多智能体系统并非如此。即使起点完全相同，智能体也可能会走完全不同的、同样有效的路径来达成目标。一个智能体可能会搜索 3 个来源，而另一个可能会搜索 10 个，或者它们可能会使用不同的工具来寻找相同的答案。由于我们并不总能预知正确的步骤是什么，我们通常无法仅仅检查智能体是否遵循了我们预先规定的“正确”步骤。相反，我们需要灵活的评估方法，既能判断智能体是否达成了正确的结果，又能评估其是否遵循了合理的过程。

Start evaluating immediately with small samples. In early agent development, changes tend to have dramatic impacts because there is abundant low-hanging fruit. A prompt tweak might boost success rates from 30% to 80%. With effect sizes this large, you can spot changes with just a few test cases. We started with a set of about 20 queries representing real usage patterns. Testing these queries often allowed us to clearly see the impact of changes. We often hear that AI developer teams delay creating evals because they believe that only large evals with hundreds of test cases are useful. However, it’s best to start with small-scale testing right away with a few examples, rather than delaying until you can build more thorough evals.

> **译**：应立即从少量样本开始进行评估。在智能体开发的早期阶段，由于低垂的果实（容易获取的收益）俯拾皆是，改动往往会产生巨大的影响。对提示词进行微调可能会将成功率从 30% 提升到 80%。在如此巨大的效应规模下，只需几个测试用例就能发现改动带来的效果。我们从一组大约 20 个代表真实使用模式的查询开始。对这些查询进行测试，通常能让我们清晰地看到改动产生的影响。我们经常听到 AI 开发者团队推迟创建评估，因为他们认为只有包含数百个测试用例的大型评估才有用。然而，最好立刻从包含少量示例的小规模测试开始，而不要一直拖延到能够构建更彻底的评估时才动手。

LLM-as-judge evaluation scales when done well. Research outputs are difficult to evaluate programmatically, since they are free-form text and rarely have a single correct answer. LLMs are a natural fit for grading outputs. We used an LLM judge that evaluated each output against criteria in a rubric: factual accuracy (do claims match sources?), citation accuracy (do the cited sources match the claims?), completeness (are all requested aspects covered?), source quality (did it use primary sources over lower-quality secondary sources?), and tool efficiency (did it use the right tools a reasonable number of times?). We experimented with multiple judges to evaluate each component, but found that a single LLM call with a single prompt outputting scores from 0.0-1.0 and a pass-fail grade was the most consistent and aligned with human judgements. This method was especially effective when the eval test cases did have a clear answer, and we could use the LLM judge to simply check if the answer was correct (i.e. did it accurately list the pharma companies with the top 3 largest R&D budgets?). Using an LLM as a judge allowed us to scalably evaluate hundreds of outputs.

> **译**：如果方法得当，以 LLM 作为裁判的评估（LLM-as-judge）能够很好地扩展。研究输出很难通过程序进行自动化评估，因为它们是自由文本，且很少有单一的正确答案。LLM 是对输出进行评分的天然选择。我们使用了一个 LLM 裁判，根据评分标准（rubric）中的标准来评估每个输出：事实准确性（断言是否与来源相符？）、引用准确性（被引用的来源是否与断言相符？）、完整性（是否覆盖了所有要求的方面？）、来源质量（是否优先使用了第一手来源，而非质量较低的二手来源？）以及工具效率（是否以合理的次数使用了正确的工具？）。我们曾尝试使用多个裁判来评估每个组件，但发现通过单次 LLM 调用、单个提示词输出 0.0-1.0 的分数及通过/失败（pass-fail）等级是最一致的，并且最符合人类的判断。当评估测试用例确实有明确答案时，这种方法尤其有效，我们可以直接利用 LLM 裁判来检查答案是否正确（例如：它是否准确列出了研发预算排名前 3 的制药公司？）。使用 LLM 作为裁判使我们能够对数百个输出进行可扩展的评估。

Human evaluation catches what automation misses. People testing agents find edge cases that evals miss. These include hallucinated answers on unusual queries, system failures, or subtle source selection biases. In our case, human testers noticed that our early agents consistently chose SEO-optimized content farms over authoritative but less highly-ranked sources like academic PDFs or personal blogs. Adding source quality heuristics to our prompts helped resolve this issue. Even in a world of automated evaluations, manual testing remains essential.

> **译**：人类评估能够捕捉到自动化遗漏的问题。测试智能体的人类能够发现评估所遗漏的边缘情况（edge cases）。这些情况包括在异常查询时产生的幻觉回答、系统故障、或是微妙的来源选择偏差。以我们为例，人类测试人员注意到，早期的智能体总是倾向于选择 SEO 优化内容农场，而不是学术 PDF 或个人博客等权威但排名靠前的来源。在提示词中加入来源质量启发式规则帮助解决了这个问题。即便在自动化评估普及的今天，人工测试仍然不可或缺。

Multi-agent systems have emergent behaviors, which arise without specific programming. For instance, small changes to the lead agent can unpredictably change how subagents behave. Success requires understanding interaction patterns, not just individual agent behavior. Therefore, the best prompts for these agents are not just strict instructions, but frameworks for collaboration that define the division of labor, problem-solving approaches, and effort budgets. Getting this right relies on careful prompting and tool design, solid heuristics, observability, and tight feedback loops.See the open-source prompts in our Cookbook for example prompts from our system.

> **译**：多智能体系统具有涌现行为（emergent behaviors），这些行为是在没有专门编程的情况下自发产生的。例如，对主智能体（lead agent）进行微调，可能会以不可预测的方式改变子智能体的行为。成功需要理解交互模式，而不仅仅是个体智能体的行为。因此，针对这些智能体的最佳提示词不仅仅是严格的指令，更是定义劳动分工、问题解决办法和工作量预算的协作框架。做好这一点有赖于仔细的提示词与工具设计、扎实的启发式方法、可观测性以及紧密的反馈循环。关于我们系统中的示例提示词，请参阅我们 Cookbook 中的开源提示词。

## Production reliability and engineering challenges

In traditional software, a bug might break a feature, degrade performance, or cause outages. In agentic systems, minor changes cascade into large behavioral changes, which makes it remarkably difficult to write code for complex agents that must maintain state in a long-running process.

> **译**：在传统软件中，一个 Bug 可能会破坏某个功能、降低性能或导致宕机。而在智能体系统中，微小的改动会级联成巨大的行为变化，这使得为必须在长运行进程中保持状态的复杂智能体编写代码变得异常困难。

Agents are stateful and errors compound. Agents can run for long periods of time, maintaining state across many tool calls. This means we need to durably execute code and handle errors along the way. Without effective mitigations, minor system failures can be catastrophic for agents. When errors occur, we can't just restart from the beginning: restarts are expensive and frustrating for users. Instead, we built systems that can resume from where the agent was when the errors occurred. We also use the model’s intelligence to handle issues gracefully: for instance, letting the agent know when a tool is failing and letting it adapt works surprisingly well. We combine the adaptability of AI agents built on Claude with deterministic safeguards like retry logic and regular checkpoints.

> **译**：智能体具有状态且错误会不断累积。智能体可以长时间运行，并在多次工具调用中保持状态。这意味着我们需要持久化执行代码并一路处理错误。如果没有有效的缓解措施，微小的系统故障对智能体来说可能是灾难性的。当错误发生时，我们不能直接从头开始重启：重启成本高昂且令用户沮丧。相反，我们构建了能够从智能体出错时的位置恢复的系统。我们还利用模型的智能来优雅地处理问题：例如，让智能体知道某个工具正在失效并让其进行调整，这种做法效果出奇的好。我们将基于 Claude 构建的 AI 智能体的适应性与重试逻辑、定期检查点等确定性安全防护措施结合起来。

Debugging benefits from new approaches. Agents make dynamic decisions and are non-deterministic between runs, even with identical prompts. This makes debugging harder. For instance, users would report agents “not finding obvious information,” but we couldn't see why. Were the agents using bad search queries? Choosing poor sources? Hitting tool failures? Adding full production tracing let us diagnose why agents failed and fix issues systematically. Beyond standard observability, we monitor agent decision patterns and interaction structures—all without monitoring the contents of individual conversations, to maintain user privacy. This high-level observability helped us diagnose root causes, discover unexpected behaviors, and fix common failures.

> **译**：调试受益于新的方法。智能体会做出动态决策，并且在多次运行之间具有非确定性，即使提示词完全相同也是如此。这使得调试变得更加困难。例如，用户会反馈智能体“找不到明显的信息”，但我们却无法看出原因。是因为智能体使用了糟糕的搜索查询？选择了不佳的信息源？还是遇到了工具故障？添加完整的生产追踪（tracing）使我们能够诊断智能体失败的原因并系统性地修复问题。除了标准的可观测性之外，我们还会监控智能体的决策模式和交互结构——所有这些都在不监控具体对话内容的前提下进行，以保护用户隐私。这种高层次的可观测性帮助我们诊断根本原因、发现意料之外的行为并修复常见的故障。

Deployment needs careful coordination. Agent systems are highly stateful webs of prompts, tools, and execution logic that run almost continuously. This means that whenever we deploy updates, agents might be anywhere in their process. We therefore need to prevent our well-meaning code changes from breaking existing agents. We can’t update every agent to the new version at the same time. Instead, we use rainbow deployments to avoid disrupting running agents, by gradually shifting traffic from old to new versions while keeping both running simultaneously.

> **译**：部署需要仔细协调。智能体系统是由提示词、工具和几乎不间断运行的执行逻辑交织而成的、高度具有状态的网络。这意味着每当我们部署更新时，智能体可能正处于其流程的任意阶段。因此，我们需要防止善意的代码更改破坏现有的智能体。我们无法同时将每个智能体升级到新版本。相反，我们采用彩虹部署（rainbow deployments），通过在保持两者同时运行的同时，逐渐将流量从旧版本转移到新版本，从而避免干扰正在运行的智能体。

Synchronous execution creates bottlenecks. Currently, our lead agents execute subagents synchronously, waiting for each set of subagents to complete before proceeding. This simplifies coordination, but creates bottlenecks in the information flow between agents. For instance, the lead agent can’t steer subagents, subagents can’t coordinate, and the entire system can be blocked while waiting for a single subagent to finish searching. Asynchronous execution would enable additional parallelism: agents working concurrently and creating new subagents when needed. But this asynchronicity adds challenges in result coordination, state consistency, and error propagation across the subagents. As models can handle longer and more complex research tasks, we expect the performance gains will justify the complexity.

> **译**：同步执行会造成瓶颈。目前，我们的主智能体按同步方式执行子智能体，必须等待每一组子智能体全部完成后才能继续。这简化了协调工作，但也造成了智能体之间信息流的瓶颈。例如，主智能体无法中途指导子智能体，子智能体之间也无法互相协作，且整个系统可能会在等待单个子智能体完成搜索时陷入阻塞。异步执行能够带来更高的并行性：让智能体并发工作，并在需要时创建新的子智能体。然而，这种异步性也带来了在结果协调、状态一致性以及子智能体间错误传播等方面的挑战。随着模型能够处理更长、更复杂的研学任务，我们预计性能上的提升将足以抵消这些复杂性。

## Conclusion

When building AI agents, the last mile often becomes most of the journey. Codebases that work on developer machines require significant engineering to become reliable production systems. The compound nature of errors in agentic systems means that minor issues for traditional software can derail agents entirely. One step failing can cause agents to explore entirely different trajectories, leading to unpredictable outcomes. For all the reasons described in this post, the gap between prototype and production is often wider than anticipated.

> **译**：在构建 AI 智能体时，“最后一公里”往往占据了整个征程的大部分。能够在开发者机器上运行的代码库，需要经过大量的工程改造才能成为可靠的生产系统。智能体系统中错误的复合特性意味着，传统软件中微小的问题也可能彻底让智能体偏离轨道。一个步骤失败就会导致智能体探索完全不同的执行轨迹，从而引发不可预测的结果。正如本文中所述，从原型走向生产之间的鸿沟往往比预期得更宽。

Despite these challenges, multi-agent systems have proven valuable for open-ended research tasks. Users have said that Claude helped them find business opportunities they hadn’t considered, navigate complex healthcare options, resolve thorny technical bugs, and save up to days of work by uncovering research connections they wouldn't have found alone. Multi-agent research systems can operate reliably at scale with careful engineering, comprehensive testing, detail-oriented prompt and tool design, robust operational practices, and tight collaboration between research, product, and engineering teams who have a strong understanding of current agent capabilities. We're already seeing these systems transform how people solve complex problems.

> **译**：尽管存在这些挑战，多智能体系统已被证明对于开放式研究任务极具价值。用户反馈称，Claude 帮助他们发现了此前未曾考虑过的商业机会、导航复杂的医疗方案、解决了棘手的技术难题，并通过挖掘独自一人无法找到的研究联系，节省了多达数天的工作时间。通过周密的工程设计、全面的测试、注重细节的提示词与工具设计、稳健的运营实践，以及对当前智能体能力有深刻理解的研究、产品和工程团队之间的紧密协作，多智能体研究系统能够在规模化运营中保持可靠。我们已经看到这些系统正在彻底改变人们解决复杂问题的方式。

A Clio embedding plot showing the most common ways people are using the Research feature today. The top use case categories are developing software systems across specialized domains (10%), develop and optimize professional and technical content (8%), develop business growth and revenue generation strategies (8%), assist with academic research and educational material development (7%), and research and verify information about people, places, or organizations (5%).

> **译**：一张 Clio 嵌入图，展示了当今人们使用研究功能的最常见方式。排名前几位的使用场景类别包括：跨专业领域开发软件系统（10%）、开发和优化专业与技术内容（8%）、制定业务增长和创收策略（8%）、辅助学术研究与教育材料开发（7%），以及研究和核实关于人物、地点或组织的信息（5%）。

## Appendix

Below are some additional miscellaneous tips for multi-agent systems.

> **译**：以下是针对多智能体系统的一些其他杂项提示。

End-state evaluation of agents that mutate state over many turns. Evaluating agents that modify persistent state across multi-turn conversations presents unique challenges. Unlike read-only research tasks, each action can change the environment for subsequent steps, creating dependencies that traditional evaluation methods struggle to handle. We found success focusing on end-state evaluation rather than turn-by-turn analysis. Instead of judging whether the agent followed a specific process, evaluate whether it achieved the correct final state. This approach acknowledges that agents may find alternative paths to the same goal while still ensuring they deliver the intended outcome. For complex workflows, break evaluation into discrete checkpoints where specific state changes should have occurred, rather than attempting to validate every intermediate step.

> **译**：对在多轮交互中突变状态的智能体进行终态评估。评估在多轮对话中修改持久化状态的智能体带来了独特的挑战。与只读的研究任务不同，每个动作都会改变后续步骤的环境，从而产生传统评估方法难以处理的依赖关系。我们发现，专注于终态评估而非逐轮分析取得了成功。与其去判定智能体是否遵循了特定的流程，不如评估它是否达到了正确的最终状态。这种方法承认智能体可能会通过不同的路径达到相同的目标，同时仍能确保它们交付预期的成果。对于复杂的工作流，应将评估分解为应该发生特定状态变化的离散检查点，而不是试图验证每一个中间步骤。

Long-horizon conversation management. Production agents often engage in conversations spanning hundreds of turns, requiring careful context management strategies. As conversations extend, standard context windows become insufficient, necessitating intelligent compression and memory mechanisms. We implemented patterns where agents summarize completed work phases and store essential information in external memory before proceeding to new tasks. When context limits approach, agents can spawn fresh subagents with clean contexts while maintaining continuity through careful handoffs. Further, they can retrieve stored context like the research plan from their memory rather than losing previous work when reaching the context limit. This distributed approach prevents context overflow while preserving conversation coherence across extended interactions.

> **译**：长视界对话管理。生产环境中的智能体经常要进行跨越数百轮的对话，这需要精心制定上下文管理策略。随着对话的延长，标准的上下文窗口会变得不够用，从而需要智能压缩和内存机制。我们实现了一种模式：智能体在进入新任务之前，会先总结已完成的工作阶段，并将重要信息存储在外部内存中。当接近上下文限制时，智能体可以通过精心的交接来派生出带有干净上下文的新子智能体，同时保持连贯性。此外，它们可以从内存中检索诸如研究计划等已存储的上下文，而不会在触及上下文限制时丢失先前的工作。这种分布式方法既防止了上下文溢出，又在长达数轮的互动中保持了对话的连贯性。

Subagent output to a filesystem to minimize the ‘game of telephone.’ Direct subagent outputs can bypass the main coordinator for certain types of results, improving both fidelity and performance. Rather than requiring subagents to communicate everything through the lead agent, implement artifact systems where specialized agents can create outputs that persist independently. Subagents call tools to store their work in external systems, then pass lightweight references back to the coordinator. This prevents information loss during multi-stage processing and reduces token overhead from copying large outputs through conversation history. The pattern works particularly well for structured outputs like code, reports, or data visualizations where the subagent's specialized prompt produces better results than filtering through a general coordinator.

> **译**：将子智能体输出导向文件系统，以最大限度地减少“传话游戏”。对于某些类型的结果，子智能体可以直接输出，从而绕过主协调器，进而同时提升保真度和性能。与其要求子智能体通过主智能体沟通所有内容，不如实现工件系统，让专业智能体能够创建独立持久化的输出。子智能体通过调用工具将工作存储在外部系统中，然后将轻量级引用传回协调器。这既防止了多阶段处理过程中的信息丢失，又减少了通过对话历史复制大型输出所带来的 Token 开销。这种模式对于代码、报告或数据可视化等结构化输出尤其有效，因为子智能体的专业提示词比通过通用协调器过滤能产生更好的结果。

### Want to learn more?

Explore courses

> **译**：探索课程

## Acknowledgments

### Contributors

Written by Jeremy Hadfield, Barry Zhang, Kenneth, Florian Scholz, Jeremy Fox, and Daniel Ford.

> **译**：本文由 Jeremy Hadfield、Barry Zhang、Kenneth、Florian Scholz、Jeremy Fox 和 Daniel Ford 撰写。

### Acknowledgments

This work reflects the collective efforts of several teams across Anthropic who made the Research feature possible. Special thanks go to the Anthropic apps engineering team, whose dedication brought this complex multi-agent system to production. We're also grateful to our early users for their excellent feedback.

> **译**：这项工作凝聚了 Anthropic 多个团队的集体心血，正是他们的努力让“研究”功能得以问世。我们要特别感谢 Anthropic 应用工程团队，他们的奉献精神将这一复杂的多智能体系统带入了生产环境。同时，我们也感谢早期用户提供的宝贵反馈。
