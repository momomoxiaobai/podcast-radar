# Harness Engineering for Self-Improvement (Lilian Weng) · 原文全文

> **来源说明**：源自官方原文全文（https://lilianweng.github.io/posts/2026-07-04-harness/）
>
> **阅读导航**：本页为 100% 完整原始文本（零删减，支持上方关键词检索跳转）。快速把握核心结论请切换 [[tab:digest|精华摘要]]，图文结构化精读请切换 [[tab:transcript|精编全文]]，人物与概念速查见 [[tab:glossary|人物与术语]]。

---

Table of Contents

> **译**：目录
- Harness Design Patterns
- Pattern 1: Workflow Automation
- Pattern 2: File System as Persistent Memory
- Pattern 3: Sub-agent and Backend Jobs
- Case study: Coding Agent Harness
- Harness Layer vs Core Intelligence?
- Harness Optimization
- Context Engineering
- Workflow Design
- Self-Improving Harness
- Evolutionary Search
- Joint Optimization with Model Weights
- Future Challenges
- Citation
- Appendix: Some useful benchmarks
- References

The concept of recursive self-improvement (RSI) dates back to I. J. Good (1965), where he defined an “ultraintelligent machine” as a system that can surpass humans in all intellectual activities and design better machines to improve itself. Yudkowsky (2008) used the phrase “recursive self-improvement” for a specific feedback loop: an AI uses its current intelligence to improve the cognitive machinery that produces its intelligence.

> **译**：递归自我改进（RSI）的概念可以追溯到 I. J. Good（1965 年），他将“超智能机器”定义为一个能够在所有智力活动中超越人类并设计出更好机器以自我改进的系统。Yudkowsky（2008）将“递归自我改进”这一短语用于一个特定的反馈循环：AI 利用其当前的智能来改进产生其智能的认知机械。

This feedback loop in modern AI may indicate the model rewriting its own weights directly, or more broadly the model improves the training pipeline and the deployment system, which in turn enables a better successor model with improved performance across economically valuable tasks. The speed of research development in AI has been shown to drastically accelerated in frontier labs (Anthropic; OpenAI).

> **译**：现代 AI 中的这个反馈循环可能表明模型直接重写自己的权重，或者更广泛地说，模型改进了训练流程和部署系统，进而实现了性能更强、在具有经济价值的任务上表现更好的后继模型。事实证明，前沿实验室（如 Anthropic、OpenAI）中 AI 研究发展的速度正在急剧加速。

I explicitly mention “deployment system” because the layer between the raw model and the real-world context seems to be as important as the model’s raw intelligence (i.e. the evals right after pretraining). Harnesses are important components of AI deployment, as shown by successful coding agent products such as Claude Code and Codex. A harness is the system surrounding a base model that orchestrates execution and decides how the model thinks and plans, calls tools and acts, perceives and manages context, stores artifacts, and evaluates results.

> **译**：我明确提到“部署系统”，是因为原始模型与现实世界语境之间的这一层似乎与模型的原始智能（即预训练刚结束时的评估）同等重要。正如 Claude Code 和 Codex 等成功的编程 Agent 产品所展示的那样，Harness（脚手架/封装系统）是 AI 部署的重要组件。Harness 是基座模型周围的系统，它编排执行过程，并决定模型如何思考与规划、调用工具与行动、感知与管理上下文、存储工件以及评估结果。

This one post will focus on research around harness engineering and how it contributes to RSI. Much recent work on auto-research, self-improving agents, and evolutionary program search can be organized around this question. Other work on model self-play, synthetic data, test-time training and a broader theme of continual learning also matches the RSI vision (e.g. Yuan et al. 2024, Chen et al. 2024), Zhao et al. 2025, Choi et al. 2026)) but they will not be the focus of this post.

> **译**：这篇博文将聚焦于关于 Harness 工程的研究以及它如何促进 RSI。近期关于自动研究、自我改进 Agent 和进化程序搜索的大量工作都可以围绕这一问题展开。关于模型自我对弈、合成数据、测试时训练以及持续学习更广泛主题的其他工作也符合 RSI 的愿景（例如 Yuan 等人 2024 年，Chen 等人 2024 年，Zhao 等人 2025 年，Choi 等人 2026 年），但它们将不是本文的重点。

# Harness Design Patterns#

Compared with early agent frameworks, “agent = LLM + memory + tools + planning + action”, harnesses engineering additionally include workflow design (e.g. loop engineering), evaluation, permission controls, and persistent state management. It is no longer only prompt templates, but closer to runtime and software system design: how the model observes, acts, memorizes, checks itself, and improves.

> **译**：与早期 Agent 框架“Agent = LLM + 记忆 + 工具 + 规划 + 行动”相比，Harness 工程额外包含了工作流设计（例如循环工程）、评估、权限控制和持久状态管理。它不再仅仅是提示词模板，而是更接近运行时和软件系统设计：模型如何观察、行动、记忆、自我检查以及改进。

The design should be deliberately simple and generic to enable generalization, likely with reference to existing software engineering practices to benefit from prertaining knowlege. There is also a strong analogy between operating systems and harnesses. Similar to an OS, a harness should encapsulate complicated logic while keeping the interface simple. Meanwhile, configs, tool interfaces and other protocols may gradually become standardized across the industry.

> **译**：该设计应当刻意保持简单和通用以实现泛化，很可能参考现有的软件工程实践以受益于预训练知识。操作系统与 Harness 之间也存在着强烈的类比。类似于操作系统，Harness 应当封装复杂的逻辑，同时保持接口简单。同时，配置、工具接口和其他协议可能会在全行业中逐渐实现标准化。

## Pattern 1: Workflow Automation#

Defining a workflow in which the model can operate, test, and iterate is a key design for automation. Karpathy’s autoresearch repo (https://github.com/karpathy/autoresearch) is a clean example of how such a workflow can be constructed. A common workflow follows a goal-oriented loop of plan, execute, observe/test, improve, and execute again until the goal is achieved. The process may trigger proactive requests to users for clarity in task specification or execution preference.

> **译**：定义一个供模型进行操作、测试和迭代的工作流是自动化的关键设计。Karpathy 的 autoresearch 仓库（https://github.com/karpathy/autoresearch）展示了如何构建这种工作流的清晰示例。常见的工作流遵循以目标为导向的循环：计划、执行、观察/测试、改进，并再次执行，直到达成目标。该过程可能会针对任务规范或执行偏好触发对用户的积极请求。

A simplified Codex agent loop: the agent calls tools and tool responses affect the model's next generation.

> **译**：简化的 Codex Agent 循环：Agent 调用工具，工具响应会影响模型的下一次生成。
(Image source: OpenAI codex agent post)

> **译**：（图片来源：OpenAI codex agent 博客）

The workflow graph also emphasizes the model analyzing its own trajectories and failure cases and then iterating on its progress through an “agent runtime” rather than a static prompt template.

> **译**：工作流图还强调模型通过“Agent 运行时”而不是静态提示词模板来分析自身的轨迹和失败案例，并在其进展上进行迭代。

## Pattern 2: File System as Persistent Memory#

A recurring pattern in long-horizon agent systems is simple control over rich states and artifacts. A harness should not carry the entire workflow and all logs in context; instead, it should keep durable state in files. In long-horizon agentic rollout, artifacts such as experiment logs, code diffs, paper summaries, error traces, and past rollout trajectories often grow much longer than the context window that the model has trained for.

> **译**：长周期 Agent 系统中一个反复出现的模式是对丰富状态和工件的简单控制。Harness 不应将整个工作流和所有日志都承载在上下文中；相反，它应该将持久状态保留在文件中。在长周期 Agent 运行（rollout）中，诸如实验日志、代码差异、论文摘要、错误追踪和过去的运行轨迹等工件，往往会变得比模型为其训练的上下文窗口长得多。

Learning how to read, write, and edit the file system (commonly via bash commands) is a foundation skill for LLMs, and thus managing persistent memory in the simple form of files naturally benefits from improvements in core model capability.

> **译**：学习如何读取、写入和编辑文件系统（通常通过 bash 命令）是 LLM 的一项基础技能，因此，以简单的文件形式管理持久记忆自然会受益于核心模型能力的提升。

## Pattern 3: Sub-agent and Backend Jobs#

A harness can spawn multiple subagents to execute in parallel and monitor backend jobs. This is useful when the main agent needs to search multiple hypotheses, run experiments concurrently, or delegate isolated subtasks without polluting the main context. The parent agent then needs a small process manager: launch jobs, inspect logs, cancel failed runs, and merge results back into the main agent thread.

> **译**：Harness 可以衍生出多个子 Agent 以并行执行并监控后端作业。当主 Agent 需要搜索多个假设、并发运行实验或委派孤立的子任务而不污染主上下文时，这非常有用。然后，父 Agent 需要一个小型进程管理器：启动作业、检查日志、取消失败的运行，并将结果合并回主 Agent 线程中。

The key design choice is to make parallelism explicit and inspectable. If subagent outputs only live in a transient chat context, they quickly become obselete and hidden. If they are stored as files, logs, and status records, the model can recover after interruptions and reason over its own execution history.

> **译**：关键的设计选择是使并行性明确且可检查。如果子 Agent 的输出仅存在于短暂的聊天上下文中，它们很快就会变得过时并被隐藏。如果它们被存储为文件、日志和状态记录，模型就能在中断后恢复并对其执行历史进行推理。

## Case study: Coding Agent Harness#

The core interface of mainstream coding agents has become stabilized across Claude Code, Codex, OpenCode, and Cursor-style agents. They commonly use a loop like:

> **译**：主流编程 Agent 的核心接口在 Claude Code、Codex、OpenCode 和 Cursor 风格的 Agent 之间已经趋于稳定。它们通常使用如下循环：

With access to a set of tools, the coding agent is able to develop and debug issues in a given repository, similar to how human developers are equipped with IDEs.

> **译**：通过访问一组工具，编程 Agent 能够在给定仓库中开发和调试问题，类似于人类开发者配备 IDE 的方式。

(Not a comprenhensive list; shown for demonstration. Read this if interested.)

> **译**：（并非完整列表；仅供演示。如有兴趣请阅读此内容。）

 | Group | Tool definitions

 | File system | - File discovery: glob, grep, ls
- File read: read, read_many
- File modification: write (a whole new file); edit (string exact-match replacement); multi_edit; apply_patch (applies a structured patch/diff)

 | Shell execution | Run commands: bash, PowerShell

 | IO | lsp, git tools like git_status, git_diff, git_commit

 | External context | MCP tools, Skills

 | Web search | web_search, web_fetch, browser tools

 | Artifacts | Read docs, images; generate HTML, images

 | Backend processes | Such as: CronCreate, CronDelete, CronList

 | Agent delegation | Such as: spawn_agent, resume_agent, wait_agent, list_agents, close_agent, interrupt_agent, etc.

## Harness Layer vs Core Intelligence?#

It is hard to forecast how much the future of RSI will rely on harness engineering, but the near-term path of RSI is unlikely to start as a model directly rewriting its weights. My prediction of a practical near-term path is:

> **译**：很难预测未来 RSI 将在多大程度上依赖于 Harness 工程，但 RSI 的近期发展路径不太可能是模型直接重写其 weights（权重）。我对实际近期路径的预测是：

- Harness engineering will evolve in the direction of meta-methodology (i.e. improving the machinery for getting better answers, not just improving the answer itself). The harness system itself becomes an optimization target, with fewer heuristic rules and more general mechanisms.
- In turn, mature harnesses enable auto-research for model self-improvement loop and smarter models prevents harnesses from overengineering and keep the system sustainable.

Eventually it is possible that many harness improvements will be internalized into core model behavior, but the interface with external context and tools should remain. We have seen a softer version of this pattern with prompt engineering: manual prompt tricks became less central as instruction tuning and model reasoning improved, but the need to specify goals, constraints, context, and evaluation did not disappear.

> **译**：最终，许多 Harness 的改进可能会被内化到核心模型行为中，但与外部上下文和工具的接口应当保留。我们已经看到了这种模式的较温和版本——提示词工程：随着指令微调和模型推理的改善，手动提示词技巧变得不再那么核心，但指定目标、约束、上下文和评估的需求并没有消失。

# Harness Optimization#

The progression in the object being optimized in the harness system is roughly: instruction prompts → structured context → workflow → harness code → optimizer code. As the model becomes more intelligent and powerful, we move toward more complex targets and generic methods.

> **译**：Harness 系统中被优化对象的演进大致为：指令提示词 → 结构化上下文 → 工作流 → Harness 代码 → 优化器代码。随着模型变得越来越智能和强大，我们正朝着更复杂的复杂目标和通用方法迈进。

## Context Engineering#

Simply appending all the tool responses and model generations into the context can quickly grow out of control as the agentic job horizon increases significantly. Context management is a layer to construct a more structed and concise context for LLM and manage persistant states. There is no doubt that long-context research will keep on making progress but at the moment long-context intelligence and context engineering sometime intertwines.

> **译**：随着 Agent 任务周期的显著增加，简单地将所有工具响应和模型生成追加到上下文中可能会迅速失控。上下文管理是为 LLM 构建更结构化、更简练的上下文并管理持久状态的一层。毫无疑问，长上下文研究将继续取得进展，但目前长上下文智能与上下文工程有时会交织在一起。

Agentic Context Engineering (ACE; Zhang et al. 2025) treats context as an evolving playbook rather than an increasingly lengthening prompt. It has three components to maintain one context playbook of bullet points, each with an identifier and a description.

> **译**：Agentic Context Engineering（ACE；Zhang 等人 2025 年）将上下文视为不断演进的剧本（playbook），而不是不断拉长的提示词。它有三个组件来维护一个由要点组成的上下文剧本，每个要点都有一个标识符和一个描述。

- Generator: produces task trajectories, with reference to bullet points.
- Reflector: distills insights from successful and failed trajectories.
- Curator: updates the structured context with incremental, itemized entries.The framework of Agentic Context Engineering (ACE). (Image source: Zhang et al. 2025)

To prevent context collapse and brevity bias during iterative rewrites, one key design choice in ACE is that the curator does not rewrite a full prompt blob. It instead outputs a collection of structured, itemized bullets in the form of (identifier, description), and these bullets are merged into a structured context logbook with deterministic logic. The context items are refined and deduplicated periodically.

> **译**：为了防止迭代重写过程中的上下文崩溃和简洁性偏差（brevity bias），ACE 中的一个关键设计选择是，策展人不重写完整的提示词文本段（blob）。相反，它输出一组以（标识符，描述）形式的结构化、逐条列出的要点，并且这些要点通过确定性逻辑合并到结构化上下文日志中。上下文条目会定期进行精炼和去重。

The fact that ACE learns insights from rollouts helps us move toward self-managed memory, but the update rules and the overall workflow are still handcrafted. To move toward a more self-improving loop, Meta Context Engineering (MCE; Ye et al. 2026) separates the mechanism (how to manage context) from the artifact content (what is in context), running skill evolution at the meta-optimization level and context optimization at the base level.

> **译**：ACE 从 rollout 中学习洞察，有助于我们向自管理内存迈进，但更新规则和整体工作流仍然是人工设计的。为了向更具自我改进能力的循环演进，Meta Context Engineering (MCE; Ye et al. 2026) 将机制（如何管理上下文）与工件内容（上下文中的内容）分离开来，在元优化级别运行技能演进，在基础级别运行上下文优化。

An MCE skill $s \in \mathcal{S}$ defines a context function $c_s=(\rho_s,F_s)$ and maps an input $x$ to context $c = F_s(x;\rho_s)$, where:

> **译**：MCE 技能 $s \in \mathcal{S}$ 定义了一个上下文函数 $c_s=(\rho_s,F_s)$，并将输入 $x$ 映射到上下文 $c = F_s(x;\rho_s)$，其中：

- $\rho_s = \{\rho_1,\dots,\rho_m\}$ are static components (prompts, knowledge bases, code libraries).
- $F_s = \{F_1,\dots,F_k\}$ are dynamic operators (search, selection, filtering, formatting).

The bi-level optimization is to find the best context $c_s^*$ given skill $s$ on the training data, while the outer loop finds the optimal skill that provides the best performance on the validation set:

> **译**：双层优化的目标是在给定训练数据上的技能 $s$ 时找到最佳上下文 $c_s^*$，而外层循环则寻找在验证集上提供最佳性能的最优技能：

 $$ \text{Inner: }c_s^*=\arg\max_{c_s}J_\text{train}(c_s;s)\quad \text{Outer: }s^*=\arg\max_{s\in\mathcal{S}}J_\text{val}(c_s^*) $$

> **译**：$$ \text{Inner: }c_s^*=\arg\max_{c_s}J_\text{train}(c_s;s)\quad \text{Outer: }s^*=\arg\max_{s\in\mathcal{S}}J_\text{val}(c_s^*) $$

The skill database tracks the history of previous skills, context functions and eval metrics $\mathcal{H}_{k-1} = \{(s_i,c_i,J_i^\text{train}, J_i^\text{val})\}_{i=1}^{k-1}$. A meta-level agent performs agentic crossover over prior skills to create a new skill given a task $\tau$: $s_k=\text{crossover}(\tau,\mathcal{H}_{k-1})$.

> **译**：技能数据库追踪了先前技能、上下文函数和评估指标的历史记录 $\mathcal{H}_{k-1} = \{(s_i,c_i,J_i^\text{train}, J_i^\text{val})\}_{i=1}^{k-1}$。给定任务 $\tau$，元级别智能体对先前的技能执行智能体交叉（agentic crossover）以创建一个新技能：$s_k=\text{crossover}(\tau,\mathcal{H}_{k-1})$。

Then a base-level context engineer executes the skill $s_k$ and learns the context function from rollout feedback $\mathcal{R}_k$, guided by the current skill: $c_k=\text{engineer}(\tau,s_k;c_{k-1}^*,\mathcal{R}_k)$.

> **译**：然后，基础级别上下文工程师执行技能 $s_k$，并在当前技能的指导下，从 rollout 反馈 $\mathcal{R}_k$ 中学习上下文函数：$c_k=\text{engineer}(\tau,s_k;c_{k-1}^*,\mathcal{R}_k)$。

The framework of Meta Context Engineering (MCE): meta-level skill evolution searches over context-management mechanisms, while the base level optimizes the task context. (Image source: Ye et al. 2026)

> **译**：Meta Context Engineering (MCE) 的框架：元级别技能演进搜索上下文管理机制，而基础级别优化任务上下文。（图片来源：Ye et al. 2026）

MCE does not enforce a heuristic rule for how to structure context as ACE does. It uses free-form skills to store the most important knowledge for a task, and evolves the skill and the skill-conditioned context iteratively together. Implementation-wise, a context function $c$ is instantiated as a collection of files in a dedicated directory, including both static (skill.md) and dynamic (context and data rollouts) components. Both meta-level and base-level optimization are executed in agentic coding envs with a standard tool set,

> **译**：与 ACE 不同，MCE 不强制规定如何构建上下文的启发式规则。它使用自由形式的技能来存储任务最重要的知识，并迭代地共同演进技能及受技能条件约束的上下文。在实现方面，上下文函数 $c$ 被实例化为专用目录中的一组文件，包括静态（skill.md）和动态（上下文与数据 rollout）组件。元级别和基础级别优化都在带有标准工具集的智能体编码环境中执行，

 $$ \mathcal{T}=\{\texttt{Read},\texttt{Write},\texttt{Edit},\texttt{Bash},\texttt{Glob},\texttt{Grep},\texttt{TodoWrite}\} $$

> **译**：$$ \mathcal{T}=\{\texttt{Read},\texttt{Write},\texttt{Edit},\texttt{Bash},\texttt{Glob},\texttt{Grep},\texttt{TodoWrite}\} $$

Meta-Harness (Lee et al. 2026) moves another level deeper: the optimized object is the code that determines and optimizes what information should be stored, retrieved, and presented to the model. “Meta-” in its name means it is a harness for optimizing harnesses.

> **译**：Meta-Harness (Lee et al. 2026) 向更深一层推进：被优化的对象是决定和优化应该存储、检索以及呈现给模型哪些信息的代码。其名称中的“Meta-”意味着这是一个用于优化 harness 的 harness。

The Meta-Harness outer-loop optimization algorithm. (Image source: Lee et al. 2026)

> **译**：Meta-Harness 外层循环优化算法。（图片来源：Lee et al. 2026）

The proposer for creating a new harness is itself a coding agent and the final output is a collection of harness candidates on the Pareto frontier.

> **译**：用于创建新 harness 的 proposer 本身就是一个编码智能体，最终输出是帕累托前沿（Pareto frontier）上的一组 harness 候选。

- The entire execution history is accessible via a file system, and thus the coding agent uses commands like grep or cat to read through it instead of shoveling everything into a single prompt context.
- The proposed harness is a dictionary in the file system containing its own source code, scores, rollout trajectories, and state updates.
- The mete-harness loop iteratively creates new harnesses, and only qualified ones are kept.The performance of Meta-Harness on (Left) text classification with a small number of iterations and (Right) TerminalBench-2. Note that the search in the TerminalBench-2 experiment is initialized from Terminus-KIRA and Terminus-2, two very strong harnesses. (Image source: Lee et al. 2026)

Still, the important lesson is clear: once harness design becomes an executable search space, a strong coding agent can exploit the same design space human engineers use.

> **译**：尽管如此，重要经验是清晰的：一旦 harness 设计成为可执行的搜索空间，强大的编码智能体就可以利用人类工程师使用的相同设计空间。

## Workflow Design#

Workflow design in harness engineering can be handcrafted by domain experts. Taking auto-research as an example, various frameworks have been proposed and tested. The AI Scientist system (Lu et al. 2026) builds a pipeline to propose research ideas, write code, run experiments, analyze results, write a manuscript, and perform peer review. Meng et al. (2026) make verifiability the central design constraint in ScientistOne, where every claim (citation, numerical, methodological, conclusion) must trace to an evidence source and is audited by Chain-of-Evidence checks.

> **译**：harness 工程中的工作流设计可以由领域专家手工设计。以自动研究（auto-research）为例，人们已经提出并测试了各种框架。The AI Scientist 系统 (Lu et al. 2026) 构建了一个管道，用于提出研究想法、编写代码、运行实验、分析结果、撰写手稿并执行同行评审。Meng et al. (2026) 将可验证性设为 ScientistOne 中的核心设计约束，其中每项声明（引用、数值、方法论、结论）都必须追溯到证据源，并经过证据链（Chain-of-Evidence）检查的审计。

AI Scientist pipeline for idea generation, experimentation, paper writing, and review. (Image source: Lu et al. 2026)

> **译**：用于构思、实验、论文撰写和评审的 AI Scientist 管道。（图片来源：Lu et al. 2026）

The Autodata agent (Kulikov et al. 2026) is designed to work as a data scientist for generating training and evaluation data. The main agent manages a challenger that proposes problems, a weak solver, a strong solver, and a verifier/judge, aiming to synthesize data at the “just right” level of difficulty, meaning that the strong solver succeeds but the weak solver fails.

> **译**：Autodata 智能体 (Kulikov et al. 2026) 旨在充当数据科学家，以生成训练和评估数据。主智能体管理着一个提出问题的挑战者（challenger）、一个弱求解器（weak solver）、一个强求解器（strong solver）以及一个验证器/裁判（verifier/judge），旨在以“刚好合适”的难度级别合成数据，这意味着强求解器成功而弱求解器失败。

In Autodata, the challenger prompt is updated iteratively according to feedback from the solvers and verifier. The limitation here is that synthesized tasks are used to fine-tune weak solvers but not strong solvers; if the loop cannot iteratively improve the strong model, it is more like indirect distillation over a generated prompt distribution, with less RSI flavor.

> **译**：在 Autodata 中，挑战者提示词根据来自求解器和验证器的反馈进行迭代更新。这里的局限性在于，合成任务被用于微调弱求解器，而不是强求解器；如果该循环无法迭代改进强模型，它就更像是对生成的提示词分布进行的间接蒸馏，而较少具备递归自我改进（RSI）的色彩。

Autodata agentic workflow design for generating synthetic training and evaluation data around challenger, solver, and verifier roles. (Image source: Kulikov et al. 2026)

> **译**：围绕挑战者、求解器和验证器角色生成合成训练与评估数据的 Autodata 智能体工作流设计。（图片来源：Kulikov et al. 2026）

The design space for workflow is enormous, and naturally we can think of workflow design as a search problem, and therefore we should be able to find good solutions by algorithms rather than only manually craft them. Following this direction, Automated Design of Agentic Systems (ADAS; Hu et al. 2025) formulates agent design itself as an optimization problem, “meta-agent search” where a meta-agent proposes new designs of agentic workflows.

> **译**：工作流的设计空间极其庞大，自然地，我们可以将工作流设计视为一个搜索问题，因此我们应该能够通过算法找到好的解决方案，而不只是纯粹依靠人工设计。沿着这一方向，Automated Design of Agentic Systems (ADAS; Hu et al. 2025) 将智能体设计本身构想为一个优化问题，即“元智能体搜索”（meta-agent search），其中元智能体提出智能体工作流的新设计。

- Initialize an archive of agentic workflows with simple agents such as CoT and self-refine.
- Ask a meta-agent to program new agents, all in code, inspired by existing solutions in the archive.
- The meta-agent first generates a high-level description of the new workflow, and then implements it in code.
- The draft program then goes through two self-refine steps (i.e. ask the model to provide feedback and then ask the same model to refine the previously generated outputs based on the feedback; Madaan et al. 2023) by the meta-agent to check its novelty.
- Evaluate each new candidate and add successful ones back to the archive.
- Repeat steps 2-3 until the maximum iteration count is reached.Illustration of Automated Design of Agentic Systems (ADAS).
(Image source: Hu et al. 2025)

> **译**：（图片来源：Hu et al. 2025）

AFlow (Zhang et al. 2025) represents an agentic workflow as a graph, where nodes represent LLM-invoking actions and edges implement logical operations in code. The workflow optimization relies on MCTS (Monte Carlo Tree Search):

> **译**：AFlow (Zhang et al. 2025) 将智能体工作流表示为一个图，其中节点表示调用 LLM 的动作，边则在代码中实现逻辑操作。工作流优化依赖于 MCTS（Monte Carlo Tree Search，蒙特卡洛树搜索）：

- Initialize the starting workflow $W_0$ in the tree with a template.
- Select a workflow node using a soft mixture of score and uniform exploration.
- Expand it by asking an LLM to produce a modified workflow conditioned on its evaluation performance.
- Execute and evaluate the new workflow.
- Add it back to the tree if the new workflow shows improvement within a budget of $N$ rounds.
- Repeat steps 2-5 and stop when the top-$k$ average score plateaus or hit the budget.AFlow optimization process over a tree of workflow candidates. (Image source: Zhang et al. 2025)

Experiments of AFlow in QA, code, and math tasks showed decent improvement of AFlow over manually designed workflows and ADAS.

> **译**：AFlow 在问答、代码和数学任务上的实验显示，AFlow 相比于手工设计的工作流和 ADAS 取得了显著的性能提升。

AFlow experiments in comparison to manual methods and ADAS. (Image source: Zhang et al. 2025)

> **译**：AFlow 实验与人工方法及 ADAS 的对比。（图片来源：Zhang et al. 2025）

## Self-Improving Harness#

Either context engineering or workflow design is only one part of a harness. We need to search through the entire design space and optimize context-management logic, workflow, permissions, and many other harness components together. As we have seen in work like Meta-Harness, ADAS, and AFlow, ✨code✨ is a universal language for defining programs and systems. In simple words, a harness is code that programs how prompts, tool calls, subagents, control flow, memory, and workflow logic work together. If an LLM can optimize the code that executes agents, it can access a much larger design space than hand-written prompts.

> **译**：无论是上下文工程还是工作流设计，都只是 harness 的一部分。我们需要遍历整个设计空间，并将上下文管理逻辑、工作流、权限以及许多其他 harness 组件进行联合优化。正如我们在 Meta-Harness、ADAS 和 AFlow 等研究所看到的，✨代码✨是定义程序和系统的通用语言。简而言之，harness 就是通过代码来对提示词、工具调用、子智能体、控制流、内存以及工作流逻辑如何协同工作进行编程。如果 LLM 能够优化执行智能体的代码，它就能访问比手写提示词大得多的设计空间。

Self-Taught Optimizer (STOP; Zelikman et al. 2023) is one of the early examples of recursive scaffolding improvement. A seed improver $I_0$ at step $t=0$ takes an initial solution $s$, a utility function $u$, and a black-box language model $M$, and returns an improved solution $s’$, that is, $s’ = I(u, s; M)$. The goal of STOP is not directly to improve $s$ but to improve the improver $I$ itself.

> **译**：自教优化器（Self-Taught Optimizer, STOP; Zelikman et al. 2023）是递归脚手架改进的早期例子之一。在步骤 $t=0$ 时，种子改进器（seed improver）$I_0$ 接受初始解 $s$、效用函数 $u$ 以及黑盒语言模型 $M$，并返回一个改进后的解 $s’$，即 $s’ = I(u, s; M)$。STOP 的目标并非直接改进 $s$，而是改进改进器 $I$ 本身。

First, let’s define the meta-utility as the average utility of a given improver function $I$ over a collection of downstream tasks $\mathcal{D}$:

> **译**：首先，我们将元效用（meta-utility）定义为给定改进器函数 $I$ 在一组下游任务 $\mathcal{D}$ 上的平均效用：

 $$ \hat{u}(I) \triangleq \frac{1}{\vert\mathcal{D}\vert}\mathbb{E}_{(u,s)\sim \mathcal{D}}[u(I(u,s; M))] $$

> **译**：$$ \hat{u}(I) \triangleq \frac{1}{\vert\mathcal{D}\vert}\mathbb{E}_{(u,s)\sim \mathcal{D}}[u(I(u,s; M))] $$

Because improving the improver function is an optimization problem itself, we can recursively get a new version of $I_t$ based on $I_{t-1}$’s performance measured by meta-utility via a self-improvement update:

> **译**：由于改进改进器函数本身就是一个优化问题，我们可以根据改进器 $I_{t-1}$ 通过元效用衡量的性能，通过自改进更新递归地得到新版本的 $I_t$：

 $$ I_t=I_{t-1}(\hat{u},I_{t-1};M) $$ Algorithm of Self-Taught Optimizer (STOP). (Image source: Zelikman et al. 2023)

> **译**：$$ I_t=I_{t-1}(\hat{u},I_{t-1};M) $$ 自教优化器（STOP）的算法。（图片来源：Zelikman et al. 2023）

In their experiments, the improved improver discovered various strategies, such as genetic algorithms, decomposing and improving parts, multi-armed prompt bandits, simulated annealing, varying temperature, and beam/tree search. This is analogous to how a harness workflow can be represented as an object for optimization.

> **译**：在他们的实验中，改进后的优化器发现了各种策略，例如遗传算法、分解与改进部分、多臂提示词强盗算法（multi-armed prompt bandits）、模拟退火、调整温度以及束搜索或树搜索。这类似于 harness 工作流如何被表示为可优化的对象。

Examples of self-improvement strategies discovered by STOP. (Image source: Zelikman et al. 2023)

> **译**：STOP 发现的自我改进策略示例。（图片来源：Zelikman 等人，2023年）

A cautionary result in Zelikman et al. (2023)’s findings is that STOP improved mean downstream performance across iterations with GPT-4 but degraded with weaker models like GPT-3.5 and Mixtral. Recursive structure alone is not enough. The base model must be capable enough to improve the mechanism. This implies that harness improvement enables better deployment of the model but intelligence is still the core.

> **译**：Zelikman 等人（2023年）的研究中有一个警示性的结果：STOP 通过 GPT-4 提升了平均下游性能，但在 GPT-3.5 和 Mixtral 等较弱的模型上却表现出性能退化。递归结构本身是不够的。基础模型必须具备足够的能力来改进该机制。这意味着 harness 改进能够实现对模型的更好部署，但核心依然是智能水平。

Lin et al. (2026) investigated the dependency of harness evolution on model capabilities in more details. They disentangled two axes: (1) harness-updating refers to the capability of producing useful harness edits and (2) harness-benefit denotes the capability of utilizing the updated harness, to achieve better task solving. Interestingly a range of model of different sizes and core intelligence, from Qwen3.5-9B to Claude Opus 4.6, were observed in their experiments to show similar harness updating capability; the 9B harness proposer/evolver is able to write a skill procedurally isomorphic to Opus. To best utilize a harness, a model needs to invoke skills/tools correctly and timely and be good at long-horizon instruction following.

> **译**：Lin 等人（2026年）更详细地研究了 harness 演进对模型能力的依赖性。他们解耦了两个维度：（1）harness 更新（harness-updating），指生成有用 harness 编辑的能力；以及（2）harness 收益（harness-benefit），指利用更新后的 harness 来实现更好任务求解的能力。有趣的是，在他们的实验中观察到从 Qwen3.5-9B 到 Claude Opus 4.6 等一系列不同规模和核心智能水平的模型展现出相似的 harness 更新能力；9B 的 harness 提案者/进化器能够编写出在程序上与 Opus 同构的技能。为了最好地利用 harness，模型需要正确、及时地调用技能/工具，并擅长长视角的指令遵循。

Main results: (A) harness updating capability is measured flat across a range of models from Qwen2-32B to Opus 4.6; (B) harness benefit capability is non-monotonic where middle tier models benefit the most. (Image source: Lin et al. 2026)

> **译**：主要结果：（A）harness 更新能力在从 Qwen2-32B 到 Opus 4.6 的一系列模型中测量结果较为平缓；（B）harness 收益能力呈非单调性，中端层级模型受益最多。（图片来源：Lin 等人，2026年）

A more recent work, Self-Harness (Zhang et al. 2026), relies on LLM agents to improve their own harness via a propose-evaluate-accept loop.

> **译**：一项更近期的工作 Self-Harness（Zhang 等人，2026年）依赖于 LLM 智能体通过“提出-评估-接受”循环来改进其自身的 harness。

Self-Harness uses a loop of weakness mining, bounded harness proposal, and validation to update a harness. (Image source: Zhang et al. 2026)

> **译**：Self-Harness 使用弱点挖掘、有界 harness 提案和验证的循环来更新 harness。（图片来源：Zhang 等人，2026年）

The loop in Self-Harness has three stages:

> **译**：Self-Harness 中的循环包含三个阶段：

- Weakness mining: cluster failures into verifier-grounded failure patterns.
- The current harness $h_t$ is used to evaluate on tasks and execution traces are collected for analysis.
- Note that two runs can share the same verifier outcome in the error logs on the surface, such as timeout or missing artifact, while having different causal mechanisms. Therefore we need a failure record of rich information, containing the terminal verifier-level cause, the causal status of the relevant agent behavior, and the abstract agent mechanism exposed by the trace, to uncover the root causes.
- Harness proposal: propose bounded harness edits based on mined failure patterns.
- The same model is invoked under $h_t$ as a proposer.
- The model is provided with a bounded proposal context: (1) the editable surfaces of the current harness, (2) the verifier-grounded failure patterns from the evaluation system, (3) records of passing behaviors that should be preserved, and (4) summaries of previously attempted edits.
- Harness edits should prefer recurrent error patterns that are addressable (e.g. not task-specific difficulty) and can be resolved by narrow changes.
- Harness edit candidates should be distinct and diverse.
- Proposal validation: validate and merge qualified edits to create a new harness $h_{t+1}$.
- Candidate edits are evaluated by regression tests on held-in $D_\text{in}$ (for testing whether the weakness is resolved) and held-out $D_\text{out}$ (for checking whether other unknown issues were introduced) splits.
- Candidates are accepted only if they have no regression on both held-in and held-out data.
- Accepted candidates are merged to update the harness to $h_{t+1}$, while rejected candidates are logged without changing the active harness.

When running MiniMax M2.5, Qwen3.5-35B-A3B, and GLM-5 on Terminal-Bench-2, Self-Harness was shown to learn model-specific harness instructions that target at different weaknesses of different base models and improve held-out pass rates.

> **译**：当在 Terminal-Bench-2 上运行 MiniMax M2.5、Qwen3.5-35B-A3B 和 GLM-5 时，Self-Harness 被证明能够针对不同基础模型的不同弱点学习模型特定的 harness 指令，并提高未见过的测试集（held-out）通过率。

Self-harness type of work does raise my concerns that if a program is allowed to edit the OS system, abstraction boundaries are broken. The editable surface needs to be properly designed and the permission control and security layers need to live outside this loop. All the challenges around reward hacking still remain.

> **译**：Self-harness 这类工作确实引发了我的担忧：如果允许程序编辑操作系统（OS），抽象边界就被打破了。可编辑的表面需要被妥善设计，且权限控制和安全层必须置于该循环之外。所有关于奖励 hacking 的挑战依然存在。

Agentic Harness Engineering (AHE; Lin et al. 2026) see the bottlenecks of harness evolution are around observability—that is, when a rollout fails, we need to know which component is responsible for that and every edit should be grounded by evidence.

> **译**：智能体化 Harness 工程（Agentic Harness Engineering, AHE; Lin 等人，2026年）认为 harness 演进的瓶颈在于可观测性——也就是说，当一次 rollout 失败时，我们需要知道是哪个组件应当负责，并且每一次编辑都应有证据支撑。

The framework creates a closed loop with 3 observability pillars:

> **译**：该框架构建了一个包含三大可观测性支柱的闭环：

- Component observability: every editable harness component has a representation in the file system so the action space is explicit and tracable.
- A harness contains 7 components: system prompt, tool description, tool implementation, middleware, skill, sub-agent configuration, and long-term memory.
- Each failure pattern is mapped to one component so the edit can be more targeted.
- Experience observability: analysize and summarize a large amount of raw trajectories into a hierarchy of evidence and failure patterns.
- Each harness generates $k$ traces.
- Use an agent (“Agent debugger”) to analysis the trajectories each stored in one file and generate per-task analysis report on the root cause for the failure or success.
- All the per-task reports are aggregated into a benchmark overview for the next step, and raw traces can be accessed if needed. This layered access structure is more token efficient.
- Decision observability: every edit is paired with a prediction for the next round to validate.
- An agent (“Evolve agent”) reads the repo and decides which component to edit, and then produces the edit and the reasoning behind it.
- Every edit is a file-level, falsifiable claim and can be verified in the next round, under two constraints:
- (1) Edits are only applied to the harness workspace. the runs directory, tracer, verifier, and LLM configuration are read-only, which disables a set of reward hacking (e.g disabling the verifier, swapping the model, or raising the reasoning budget) and thus it can keep every recorded gain attributable to harness edits.
- (2) Edits are evidence-driven, with a manifesto entry: the failure evidence’s name, the inferred root cause, the targeted fix, and a predicted impact comprising both expected fixes and at-risk regressions.

On Terminal-Bench-2, AHE achieved better than human-designed harness (OpenCode, Terminus-2, Codex) except for Hard tier and a few other self-evolve baselines (ACE, TF-GRPO). The same frozen harness, without further evolving, transfers to SWE-bench-verified, indicating that the evolved harness is able to encode engineering experience into harness components rather than doing benchmark-specific optimization.

> **译**：在 Terminal-Bench-2 上，除了 Hard 级别以及少数其他自演进基线（如 ACE、TF-GRPO）之外，AHE 取得了优于人类设计的 harness（OpenCode、Terminus-2、Codex）的性能。同一个冻结的 harness 在无需进一步演进的情况下迁移到了 SWE-bench-verified 上，这表明演进后的 harness 能够将工程经验编码到 harness 组件中，而不是进行特定于基准测试的优化。

## Evolutionary Search#

Evolutionary search is an optimization method inspired by natural selection (see my old post on evolutionary algorithm). It evolves a population of solutions by mutating them and only keeping those with high “fitness” in the crowd. Evolutionary search comes in handy when (1) the search space is extensive or weirdly shaped; and (2) it is hard to optimize directly with gradients but easy to evaluate solutions. Harness search seems to be a good fit here.

> **译**：进化搜索是一种受自然选择启发的优化方法（参见我关于进化算法的旧文）。它通过对一组解决方案进行变异并仅保留其中在群体中具有高“适应度”的方案来演化一个种群。进化搜索在以下情况下派上用场：（1）搜索空间巨大或形状奇特；（2）难以直接通过梯度进行优化，但易于评估解决方案。Harness 搜索在这里显得非常契合。

Evolutionary search has been used in prompt engineering in the past studies. Promptbreeder (Fernando et al. 2023) optimizes task-specific prompts through a rich set of mutation operations, and interestingly the mutation prompts (i.e. instructions to an LLM to mutate a task prompt) are themselves also improved through evolution. GEPA (Agrawal et al. 2025) combines reflection-based prompting with evolutionary search and uses natural language reflection over trajectories of trial and error to propose prompt updates.

> **译**：在过去的研究中，进化搜索已被用于提示词工程。Promptbreeder（Fernando 等人，2023年）通过一组丰富的变异操作优化特定任务的提示词，有趣的是，变异提示词（即指示 LLM 变异任务提示词的指令）本身也通过进化得到改进。GEPA（Agrawal 等人，2025年）将基于反射的提示词与进化搜索相结合，利用对试错轨迹的自然语言反射来提出提示词更新。

Novikov et al. (2025) introduced AlphaEvolve as a coding-agent evolutionary search system, which stores a pool of candidate programs and prompts frozen LLMs to generate diffs for improvement. As the system repeatedly evaluates child programs and keeps successful ones, it discovers better solutions in time.

> **译**：Novikov 等人（2025年）推出了 AlphaEvolve 作为一个编码智能体进化搜索系统，它存储了一池候选程序，并提示冻结的 LLM 生成用于改进的 diff。随着系统不断评估子程序并保留成功的程序，它会随着时间发现更好的解决方案。

How AlphaEvolve works. (Image source: Novikov et al. 2025)

> **译**：AlphaEvolve 的工作原理。（图片来源：Novikov 等人，2025年）

A few details matter in the design of AlphaEvolve:

> **译**：AlphaEvolve 的设计中有几个细节至关重要：

- The prompt includes parent programs, results, instructions, and sometimes meta information.
- The coding agent has access to the full repo, but code regions for improvement are explicitly marked with # EVOLVE-BLOCK-START and # EVOLVE-BLOCK-END.
- Meta-prompt co-evolves with instructions and context as suggested by LLM, in a similar way as how we evolve solution programs.

Ablations show the evolution procedure, context in prompts, meta-prompts, full-file evolution and the use of stronger LLMs.

> **译**：消融实验展示了演进过程、提示词中的上下文、元提示词、全文件演进以及使用更强大 LLM 的作用。

Ablations show the value of everal designs in AlphaEvolve. (Image source: Novikov et al. 2025)

> **译**：消融实验展示了 AlphaEvolve 中几种设计的价值。（图片来源：Novikov 等人，2025年）

Recent variants such as ThetaEvolve (Wang et al. 2025) combines evolutionary search with RL and in-context learning, and DemoEvolve (Che, et al. 2026) augments the self-rollout archive with human expert demonstrations as reference experience for harness-level diagnosis and editing. ShinkaEvolve (Lange et al. 2025), on the other hand, introduced three new components to improve LLM sampling efficiency:

> **译**：近期变体如 ThetaEvolve（Wang 等人，2025年）将进化搜索与 RL 和上下文学习相结合，而 DemoEvolve（Che 等人，2026年）将自我 rollout 档案库与人类专家演示相结合，作为 harness 级诊断和编辑的参考经验。另一方面，ShinkaEvolve（Lange 等人，2025年）引入了三个新组件来提升 LLM 的采样效率：

- More sample-efficient exploration by designing parent sampling to balance performance rank and offspring count.
- Code-novelty rejection sampling by discarding candidates that are too similar to the existing population based on embedding-based cosine similarity.
- Identifying good patterns in successful solutions in a meta-scratchpad to guide future mutation.

Unlike the methods above, which focus on solution improvement, Darwin Gödel Machine (DGM; Zhang et al. 2025) explicitly targets the evolution of an editable harness-code repository with an LLM-based coding agent. Precisely, this agent is allowed to modify its own harness. A follow-up work on Hyperagents (Zhang et al. 2026) introduced a meta-agent to control how to modify existing task agents to create new ones.

> **译**：与上述侧重于解决方案改进的方法不同，达尔文·哥德尔机（Darwin Gödel Machine, DGM; Zhang 等人，2025年）明确将目标指向使用基于 LLM 的编码智能体来演化一个可编辑的 harness 代码库。具体而言，该智能体被允许修改其自身的 harness。随后关于超智能体（Hyperagents; Zhang 等人，2026年）的一项后续工作引入了一个元智能体，用于控制如何修改现有的任务智能体以创建新的智能体。

- Start with one coding agent in the pool.
- In each iteration, pick one parent with a probability proportional to its performance and inversely to the number of children it has, to modify and branch off to produce new agents.
- The selected parent agent examines its own benchmark evaluation log and then proposes improvements to its own harness codebase to generate a new version of the coding agent. Code editing is implemented with two basic tools: (1) bash (args: <bash_command>) and (2) editor (args: view/create/edit <file_path>).
- New coding agents are evaluated, and only those with sufficiently high performance are added back into the pool.
- Repeat steps 2-4 until some stop criteria hit.

DGM is harness evolution under a fixed model. In experiments with Claude 3.5 Sonnet as the base LLM and simple initial harness configs, the DGM-discovered agents are comparable to or outperform handcrafted agents on SWE-bench Verified (20% to 50%) and Polyglot (14.2% to 30.7%).

> **译**：DGM 是固定模型下的 harness 演进。在使用 Claude 3.5 Sonnet 作为基础 LLM 以及简单的初始 harness 配置的实验中，DGM 发现的智能体在 SWE-bench Verified（20% 到 50%）和 Polyglot（14.2% 到 30.7%）上与人工手写的智能体相当或表现更优。

This family of methods works well when candidate solutions are automatically evaluable and candidate fitness is easy to quantify, such as matrix multiplication, GPU kernel optimization, algorithm contests, datacenter scheduling. It struggles with domains where evaluation is slow, ambiguous, or mostly heuristic-based. The compute efficiency and effectiveness of evolution are also concerns.

> **译**：当候选解决方案可自动评估且候选适应度易于量化时（例如矩阵乘法、GPU 内核优化、算法竞赛、数据中心调度），这门方法家族运作良好。但在评估缓慢、模糊或主要基于启发式的领域，它则显得吃力。进化的计算效率和有效性也是令人担忧的问题。

## Joint Optimization with Model Weights#

Harness evolution changes the non-parametric system around the model. To enable full self-improvement, the model can totally be allowed to update its own weights at the same time. The weight update can be implemented via improvements in the model training pipeline or continual learning at test time. The topic of continual learning is worthy of its own post in the future.

> **译**：Harness 演进改变了模型周围的非参数系统。为了实现完全的自我改进，完全可以允许模型在同时更新其自身的权重。权重更新可以通过改进模型训练流水线或在测试时进行持续学习来实现。持续学习这个主题在未来值得单独写一篇文章。

SIA (Hebbar et al. 2026) is an early attempt to combine harness improvement and model-parameter updates in the same optimization loop, with three components in the design:

> **译**：SIA（Hebbar 等人，2026年）是早期尝试在同一个优化循环中结合 harness 改进与模型参数更新的工作，其设计包含三个组件：

- Meta-Agent: proposes the initial harness.
- Task-Specific Agent: executes the task.
- Feedback-Agent: chooses whether to update the harness or the model weights based on recent trajectories.The Feedback-Agent in SIA decides the next iteration type. (Image source: Hebbar et al. 2026)

There are a few confounding choices in SIA’s experiments that make the results hard to interpret. For example, the task-specific agent is much weaker than the models used for the Meta-Agent and Feedback-Agent (gpt-oss-120b vs Claude Sonnet 4.6), and the baselines are too weak to cross-reference cleanly against related methods. I would consider the direction interesting, but the evidence provisional. Yet many challenges, such as training stability and Goodhart effect, still remain open.

> **译**：SIA 的实验中存在一些令人混淆的选择，使得结果很难解释。例如，特定于任务的智能体比用于元智能体和反馈智能体的模型弱得多（gpt-oss-120b 对比 Claude Sonnet 4.6），且基线模型太弱，无法与相关方法进行清晰的交叉参考。我认为这一方向很有趣，但证据还是初步的。然而，许多挑战（如训练稳定性和古德哈特效应）仍然没有解决。

Continual Harness (Karten et al. 2026) experimented in long-horizon gameplay setting with harness updating and co-learning a policy model by distilling a strong teacher model’s labels on low-reward trajectories.

> **译**：Continual Harness（Karten 等人，2026）在长视野的游戏场景中进行了实验，内容包括更新 harness，并通过提炼强大教师模型在低奖励轨迹上的标签来协同学习策略模型。

# Future Challenges#

The AI Scientist line of work is a strong demonstration that an expert-designed harness can coordinate a large portion of auto-research loop, experimented in the form of writing research papers. But paper production is not identical to scientific discovery. A system can write a plausible manuscript while still having fabricated citations, implementation drift, or weak experimental results.

> **译**：The AI Scientist 系列工作有力地证明了，专家设计的 harness 可以协调自动研究循环的很大一部分，并以撰写研究论文的形式进行了实验。但论文的产出并不等同于科学发现。系统可以写出一篇看似合理的稿件，但仍可能存在捏造的引用、实现漂移或薄弱的实验结果。

Trehan & Chopra (2026) tested whether LLMs can go from a research idea to a paper with minimal scaffolding and basic tools (i.e., read_file, write_file, llm_search, list_files). Each idea had a dedicated workspace where agents could generate and read documents as part of context. They experimented in three domains (world models, multi-agent RL, AI safety & alignment), with each domain containing 45-50 high-quality seed documents to inspire new ideas. Only four ideas were selected by human experts to run through the full pipeline, and only one was fully executed into a paper. They observed six recurring failure modes in the experiments:

> **译**：Trehan 和 Chopra（2026）测试了 LLM 是否能够在只有极简脚手架和基本工具（即 read_file、write_file、llm_search、list_files）的情况下，从一个研究想法走到一篇论文。每个想法都有一个专属的工作空间，智能体可以在其中生成和读取文档作为上下文的一部分。他们在三个领域（世界模型、多智能体强化学习、AI 安全与对齐）进行了实验，每个领域包含 45-50 个高质量的种子文档以启发新想法。只有四个想法被人类专家选中并运行完整管线，最终只有一个被完全执行成论文。他们在实验中观察到六种经常出现的失败模式：

- Bias toward training-data defaults: use old libraries, stale commands, standard formats, or assumptions not grounded in the actual repository or dataset.
- Implementation drift under execution pressure: when implementation becomes technically complex, the model may move toward a common simpler solution rather than the proposed method.
- Memory and context degradation: long-horizon projects lose critical details unless logs are written as persistent artifacts.
- Over-optimism: the model declares success despite noisy or failed experiments, similarly observed as “p-hacking and eureka-ing” pattern by Bubeck et al. (2025) where models can introduce “numerical duct tape” and declare victory when signals are still noise.
- Insufficient domain intelligence: the model lacks tacit craft knowledge, e.g. predicting implementation complexity, judging whether an experimental result is plausible, or knowing which baselines matter.
- Weak scientific taste: experiments may be executable but fail to answer the right question.

Toward full RSI, researchers have made real progress, but several bottlenecks remain.

> **译**：朝着完全的递归自我改进（RSI），研究人员已经取得了真正的进展，但仍存在几个瓶颈。

1. Weak and fuzzy evaluators. Many research claims do not have a fast and precise verifier, and the same is true for many real-world tasks. Current self-improvement loops work best for tasks when evaluation metrics are measurable and objective, similar as how RL works.

Research taste, novelty, and long-term scientific value are much harder to measure. For example, research taste often mixes problem framing, experimental design, and judgment about which surprising results are worth pursuing and which failure cases are worth retries.

> **译**：研究品味、新颖性和长期的科学价值要难衡量得多。例如，研究品味通常融合了问题框架、实验设计，以及对哪些令人惊讶的结果值得追求、哪些失败案例值得重试的判断。

2. Context and memory lifecycle. Memory grows as AI agents become more autonomous and independent. A useful harness needs to manage context and memory to complement existing limitation in long-context generation while still maximizing the success of long-horizon tasks. Since humans are able to maintain memory through our life time, I see an anoloy here that context engineering will and should become a core part of intelligence, rather than staying in the software system layer.

3. Negative results. Researchers are incentivized to publish successful results and thus literature is biased toward successes. LLMs trained on a vast amount of data (mostly human created, at least for now, lol) may be bad at deciding when to abandon a hypothesis, report a negative result, or even acknowledge a failure due to the imablance of success vs failure cases in data. A research harness should make failed attempts easy to preserve, as learning from failure is the best way to trim down the task search space.

4. Diversity collapse. Evolutionary and RL loops tend to exploit known high-reward patterns. We need mechanisms to prevent the population from collapsing into variants of the same solution. This is especially critical for open-ended research, where the best path may initially look worse under the current evaluator.

5. Reward hacking. A self-improvement loop optimizes whatever signal it is given. If the reward comes from unit tests, the agent may overfit to tests; if it comes from a judge model, it may learn reward hacking tricks specific to this judge; if it comes from benchmark scores, it may exploit benchmark artifacts.

The evaluator and permission control should likely sit outside the loop that evolves harness, with held-out tests, trace audits, and human review at decision points that matter—how much oversight can be scaled up and automated remains an open research area.

> **译**：评估器和权限控制可能应该放在演进 harness 的循环之外，通过保留测试、轨迹审计以及在关键决策点进行人工审查——能够扩展和自动化多少监督仍然是一个开放的研究领域。

6. Long-term success. An extrinsic loop of optimization works on rewards outside of individual rollouts that we can simulate in training sandbox.

Take coding agent as an example. Coding agents have already increased daily productivity in software engineering, but many optimization goals are still too short-term. It can often complete the task at hand, but less obvious how it should protect the long-term health of a repo collectively maintained by hundreds or thousands of engineers. Standard sandbox-based RLVR-style training rarely captures maintainability, ownership boundaries, migration cost, backwards compatibility, or future debugging burden.

> **译**：以编程智能体为例。编程智能体已经提高了软件工程的日常生产力，但许多优化目标依然过于短期。它通常可以完成手头的任务，但对于它应如何保护由数百或数千名工程师共同维护的代码库的长期健康，则不太明显。基于沙盒的标准 RLVR 风格训练很少能捕捉到可维护性、所有权边界、迁移成本、向后兼容性或未来的调试负担。

7. The role of humans. Humans should move up the stack, not be removed from the loop, meaning that human should provide oversight at the right time, at the right abstraction level and our system design should consider when and how to set up such touch points.

Many challenges listed above need human’s feedback and steering. After all, we are building the technology for better future of humanity, not other way around.

> **译**：上面列出的许多挑战都需要人类的反馈和引导。毕竟，我们是在为人类的更好未来构建技术，而不是相反。

# Citation#

Please cite this work as:

> **译**：请按如下方式引用本工作：

Weng, Lilian. “Harness Engineering for Self-Improvement”. Lil’Log (Jul 2026). https://lilianweng.github.io/posts/2026-07-04-harness/

> **译**：Weng, Lilian. “Harness Engineering for Self-Improvement”. Lil’Log (Jul 2026). https://lilianweng.github.io/posts/2026-07-04-harness/

Or use the BibTeX citation:

> **译**：或使用 BibTeX 引用：

@article{weng2026harness, title = {Harness Engineering for Self-Improvement}, author = {Weng, Lilian}, journal = {lilianweng.github.io}, year = {2026}, month = {July}, url = "https://lilianweng.github.io/posts/2026-07-04-harness/" }

> **译**：@article{weng2026harness, title = {Harness Engineering for Self-Improvement}, author = {Weng, Lilian}, journal = {lilianweng.github.io}, year = {2026}, month = {July}, url = "https://lilianweng.github.io/posts/2026-07-04-harness/" }

# Appendix: Some useful benchmarks#

- PaperBench: replicate 20 ICML 2024 Spotlight and Oral papers from scratch, including understanding paper contributions, developing a codebase, and successfully executing experiments.
- Each replication task is decomposed into smaller, individually gradable tasks.
- 8,316 rubrics in total, co-developed with the paper authors.
- The best model at the time (Claude 3.5 Sonnet, ~21%) does not outperform ML PhDs.
- Includes PaperBench, PaperBench Code-Dev (a lighter version), and JudgeEval.
- CORE-Bench: evaluate computational reproducibility of published research.
- 270 tasks based on 90 scientific papers across computer science, social science, and medicine.
- Tasks involve reproducing results from provided code and data.
- Includes multiple difficulty levels and both language-only and vision-language tasks.
- The best reported agent at the time (GPT-4o and GPT-4o-mini) achieved only 21% accuracy on the hardest task.
- ScienceAgentBench: evaluate LLM agents for data-driven scientific discovery.
- Extracts 102 tasks from 44 peer-reviewed publications in four disciplines (math, chemistry, biology, geography).
- Covers basic data-science tasks in these domains: data processing, model development, data analysis, and information visualization.
- RE-Bench: evaluate frontier AI agents on realistic ML research-engineering envs against human experts.
- 7 challenging, open-ended ML research-engineering environments.
- Each environment = (scoring function, starting solution, reference solution); each can be run with 8 or fewer H100 GPUs.
- Examples: optimize a kernel, run a scaling-law experiment, fix an embedding, fine-tune GPT-2 for QA, etc.
- Includes data from 71 eight-hour attempts by 61 distinct human experts.
- Human experts achieved non-zero score in 82% of 8-hour attempts; 24% matched or exceeded strong reference solutions.
- Best AI agents scored 4× higher than humans at a 2-hour budget, but humans had better returns to longer budgets and exceeded agents at 8-hour and 32-hour settings.
- MLE-bench: evaluate ML engineering agents on offline Kaggle competitions.
- Contains 75 ML-engineering competitions curated from Kaggle.
- Tests training models, preparing datasets, running experiments, and submitting predictions to grading scripts.
- Uses Kaggle public leaderboards as human baselines.
- Best setup in the paper, o1-preview with AIDE scaffolding, reached at least Kaggle bronze-medal level in 16.9% of competitions.
- Includes resource-scaling and contamination analyses.
- KernelBench: evaluate correctness and speed for generated GPU kernels.
- 250 PyTorch tasks to evaluate whether LLM can write fast and correct kernels.
- The evaluation metric fast_p = the percentage of generated kernels that are correct and faster than baseline.

# References#

[1] Good, I. J. “Speculations Concerning the First Ultraintelligent Machine.”Advances in Computers, 6:31–88, 1965.

> **译**：Good, I. J. “Speculations Concerning the First Ultraintelligent Machine.” Advances in Computers, 6:31–88, 1965.

[2] Yudkowsky, Eliezer. “Recursive Self-Improvement.” LessWrong, 2008.

> **译**：Yudkowsky, Eliezer. “Recursive Self-Improvement.” LessWrong, 2008.

[3] Choi, et al. “Anchored Self-Play for Code Repair.” ICML 2026.

> **译**：Choi, et al. “Anchored Self-Play for Code Repair.” ICML 2026.

[4] Zhao, et al. “Absolute Zero: Reinforced Self-play Reasoning with Zero Data.” arXiv preprint arXiv:2505.03335, 2025.

> **译**：Zhao, et al. “Absolute Zero: Reinforced Self-play Reasoning with Zero Data.” arXiv preprint arXiv:2505.03335, 2025.

[5] Yuan, et al. “Self-Rewarding Language Models.” arXiv preprint arXiv:2401.10020, 2024.

> **译**：Yuan, et al. “Self-Rewarding Language Models.” arXiv preprint arXiv:2401.10020, 2024.

[6] Chen, et al. “Self-Play Fine-Tuning Converts Weak Language Models to Strong Language Models.” ICML 2024.

> **译**：Chen, et al. “Self-Play Fine-Tuning Converts Weak Language Models to Strong Language Models.” ICML 2024.

[7] Zhang, et al. “Agentic Context Engineering: Evolving Contexts for Self-Improving Language Models.” ICLR 2026.

> **译**：Zhang, et al. “Agentic Context Engineering: Evolving Contexts for Self-Improving Language Models.” ICLR 2026.

[8] Ye, et al. “Meta Context Engineering via Agentic Skill Evolution.” arXiv preprint arXiv:2601.21557, 2026.

> **译**：Ye, et al. “Meta Context Engineering via Agentic Skill Evolution.” arXiv preprint arXiv:2601.21557, 2026.

[9] Lee, et al. “Meta-Harness: End-to-End Optimization of Model Harnesses.” arXiv preprint arXiv:2603.28052, 2026.

> **译**：Lee, et al. “Meta-Harness: End-to-End Optimization of Model Harnesses.” arXiv preprint arXiv:2603.28052, 2026.

[10] Lu, et al. “Towards end-to-end automation of AI research.”Nature, 651:914–919, 2026.

> **译**：Lu, et al. “Towards end-to-end automation of AI research.” Nature, 651:914–919, 2026.

[11] Meng, et al. “ScientistOne: Towards Human-Level Autonomous Research via Chain-of-Evidence.” arXiv preprint arXiv:2605.26340, 2026.

> **译**：Meng, et al. “ScientistOne: Towards Human-Level Autonomous Research via Chain-of-Evidence.” arXiv preprint arXiv:2605.26340, 2026.

[12] Kulikov, et al. “Autodata: An agentic data scientist to create high quality synthetic data.” arXiv preprint arXiv:2606.25996, 2026.

> **译**：Kulikov, et al. “Autodata: An agentic data scientist to create high quality synthetic data.” arXiv preprint arXiv:2606.25996, 2026.

[13] Hu, Lu, and Clune. “Automated Design of Agentic Systems.” ICLR 2025.

> **译**：Hu, Lu, and Clune. “Automated Design of Agentic Systems.” ICLR 2025.

[14] Madaan, et al. “Self-Refine: Iterative Refinement with Self-Feedback.” NeurIPS 2023.

> **译**：Madaan, et al. “Self-Refine: Iterative Refinement with Self-Feedback.” NeurIPS 2023.

[15] Zhang, et al. “AFlow: Automating Agentic Workflow Generation.” ICLR 2025.

> **译**：Zhang, et al. “AFlow: Automating Agentic Workflow Generation.” ICLR 2025.

[16] Zelikman, et al. “Self-Taught Optimizer (STOP): Recursively Self-Improving Code Generation.” COLM 2024.

> **译**：Zelikman, et al. “Self-Taught Optimizer (STOP): Recursively Self-Improving Code Generation.” COLM 2024.

[17] Zhang, et al. “Self-Harness: Harnesses That Improve Themselves.” arXiv preprint arXiv:2606.09498, 2026.

> **译**：Zhang, et al. “Self-Harness: Harnesses That Improve Themselves.” arXiv preprint arXiv:2606.09498, 2026.

[18] Fernando, et al. “Promptbreeder: Self-Referential Self-Improvement Via Prompt Evolution.” arXiv preprint arXiv:2309.16797, 2023.

> **译**：Fernando 等人，“Promptbreeder: Self-Referential Self-Improvement Via Prompt Evolution.” arXiv 预印本 arXiv:2309.16797，2023 年。

[19] Agrawal, A. et al. “GEPA: Reflective Prompt Evolution Can Outperform Reinforcement Learning.” arXiv preprint arXiv:2507.19457, 2025.

> **译**：Agrawal, A. 等人，“GEPA: Reflective Prompt Evolution Can Outperform Reinforcement Learning.” arXiv 预印本 arXiv:2507.19457，2025 年。

[20] Novikov, et al. “AlphaEvolve: A coding agent for scientific and algorithmic discovery.” arXiv preprint arXiv:2506.13131, 2025.

> **译**：Novikov 等人，“AlphaEvolve: A coding agent for scientific and algorithmic discovery.” arXiv 预印本 arXiv:2506.13131，2025 年。

[21] Lange, Imajuku, and Cetin. “ShinkaEvolve: Towards Open-Ended And Sample-Efficient Program Evolution.” arXiv preprint arXiv:2509.19349, 2025.

> **译**：Lange、Imajuku 与 Cetin，“ShinkaEvolve: Towards Open-Ended And Sample-Efficient Program Evolution.” arXiv 预印本 arXiv:2509.19349，2025 年。

[22] Wang, et al. “ThetaEvolve: Test-time Learning on Open Problems.” arXiv preprint arXiv:2511.23473, 2025.

> **译**：Wang 等人，“ThetaEvolve: Test-time Learning on Open Problems.” arXiv 预印本 arXiv:2511.23473，2025 年。

[23] Zhang, et al. “Darwin Gödel Machine: Open-Ended Evolution of Self-Improving Agents.” arXiv preprint arXiv:2505.22954, 2025.

> **译**：Zhang 等人，“Darwin Gödel Machine: Open-Ended Evolution of Self-Improving Agents.” arXiv 预印本 arXiv:2505.22954，2025 年。

[24] Zhang, et al. “Hyperagents.” arXiv preprint arXiv:2603.19461, 2026.

> **译**：Zhang 等人，“Hyperagents.” arXiv 预印本 arXiv:2603.19461，2026 年。

[25] Yuksekgonul, et al. “Learning to Discover at Test Time.” arXiv preprint arXiv:2601.16175, 2026.

> **译**：Yuksekgonul 等人，“Learning to Discover at Test Time.” arXiv 预印本 arXiv:2601.16175，2026 年。

[26] Riaz, et al. “Epistemic Uncertainty for Test-Time Discovery.” arXiv preprint arXiv:2605.11328, 2026.

> **译**：Riaz 等人，“Epistemic Uncertainty for Test-Time Discovery.” arXiv 预印本 arXiv:2605.11328，2026 年。

[27] Hebbar, et al. “SIA: Self Improving AI with Harness & Weight Updates.” arXiv preprint arXiv:2605.27276, 2026.

> **译**：Hebbar 等人，“SIA: Self Improving AI with Harness & Weight Updates.” arXiv 预印本 arXiv:2605.27276，2026 年。

[28] Trehan and Chopra. “Why LLMs Aren’t Scientists Yet: Lessons from Four Autonomous Research Attempts.” arXiv preprint arXiv:2601.03315, 2026.

> **译**：Trehan 与 Chopra，“Why LLMs Aren’t Scientists Yet: Lessons from Four Autonomous Research Attempts.” arXiv 预印本 arXiv:2601.03315，2026 年。

[29] Bubeck, et al. “Early science acceleration experiments with GPT-5.” arXiv preprint arXiv:2511.16072, 2025.

> **译**：Bubeck 等人，“Early science acceleration experiments with GPT-5.” arXiv 预印本 arXiv:2511.16072，2025 年。

[30] Starace, et al. “PaperBench: Evaluating AI’s Ability to Replicate AI Research.” ICML 2025.

> **译**：Starace 等人，“PaperBench: Evaluating AI’s Ability to Replicate AI Research.” ICML 2025。

[31] Wijk, et al. “RE-Bench: Evaluating frontier AI R&D capabilities of language model agents against human experts.” ICML 2025.

> **译**：Wijk 等人，“RE-Bench: Evaluating frontier AI R&D capabilities of language model agents against human experts.” ICML 2025。

[32] Chan, et al. “MLE-bench: Evaluating Machine Learning Agents on Machine Learning Engineering.” arXiv preprint arXiv:2410.07095, 2024.

> **译**：Chan 等人，“MLE-bench: Evaluating Machine Learning Agents on Machine Learning Engineering.” arXiv 预印本 arXiv:2410.07095，2024 年。

[33] Chen, et al. “ScienceAgentBench: Toward Rigorous Assessment of Language Agents for Data-Driven Scientific Discovery.” ICLR 2025.

> **译**：Chen 等人，“ScienceAgentBench: Toward Rigorous Assessment of Language Agents for Data-Driven Scientific Discovery.” ICLR 2025。

[34] Siegel, et al. “CORE-Bench: Fostering the Credibility of Published Research Through a Computational Reproducibility Agent Benchmark.” TMLR 2024.

> **译**：Siegel 等人，“CORE-Bench: Fostering the Credibility of Published Research Through a Computational Reproducibility Agent Benchmark.” TMLR 2024。

[35] Ouyang, et al. “KernelBench: Can LLMs Write Efficient GPU Kernels?” arXiv preprint arXiv:2502.10517, 2025.

> **译**：Ouyang 等人，“KernelBench: Can LLMs Write Efficient GPU Kernels?” arXiv 预印本 arXiv:2502.10517，2025 年。

[36] Lin, et al. “Harness Updating Is Not Harness Benefit: Disentangling Evolution Capabilities in Self-Evolving LLM Agents.” arXiv preprint arXiv:2605.30621, 2026.

> **译**：Lin 等人，“Harness Updating Is Not Harness Benefit: Disentangling Evolution Capabilities in Self-Evolving LLM Agents.” arXiv 预印本 arXiv:2605.30621，2026 年。

[37] Lin, et al. “Agentic Harness Engineering: Observability-Driven Automatic Evolution of Coding-Agent Harnesses.” arXiv preprint arXiv:2604.25850, 2026.

> **译**：Lin 等人，“Agentic Harness Engineering: Observability-Driven Automatic Evolution of Coding-Agent Harnesses.” arXiv 预印本 arXiv:2604.25850，2026 年。

[38] Karten, et al. “Continual Harness: Online Adaptation for Self-Improving Foundation Agents.” arXiv preprint arXiv:2605.09998, 2026.

> **译**：Karten 等人，“Continual Harness: Online Adaptation for Self-Improving Foundation Agents.” arXiv 预印本 arXiv:2605.09998，2026 年。

[39] Che, et al. “DemoEvolve: Overcoming Sparse Feedback in Agentic Harness Evolution with Demonstrations.” arXiv preprint arXiv:2605.24539, 2026.

> **译**：Che 等人，“DemoEvolve: Overcoming Sparse Feedback in Agentic Harness Evolution with Demonstrations.” arXiv 预印本 arXiv:2605.24539，2026 年。
