# Demystifying Evals for AI Agents (Anthropic Engineering) · 原文全文

> **来源说明**：源自官方原文全文（https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents）
>
> **阅读导航**：本页为 100% 完整原始文本（零删减，支持上方关键词检索跳转）。快速把握核心结论请切换 [[tab:digest|精华摘要]]，图文结构化精读请切换 [[tab:transcript|精编全文]]，人物与概念速查见 [[tab:glossary|人物与术语]]。

---

###

## Introduction

Good evaluations help teams ship AI agents more confidently. Without them, it’s easy to get stuck in reactive loops—catching issues only in production, where fixing one failure creates others. Evals make problems and behavioral changes visible before they affect users, and their value compounds over the lifecycle of an agent.

> **译**：良好的评估能够帮助团队更有信心地发布 AI 智能体。没有评估，团队很容易陷入反应式的循环中——只在生产环境中发现问题，而修复一个故障往往会引发新的问题。评估能够在问题影响用户之前使其及早显现，并且其价值在智能体的整个生命周期中不断累积。

As we described in Building effective agents, agents operate over many turns: calling tools, modifying state, and adapting based on intermediate results. These same capabilities that make AI agents useful—autonomy, intelligence, and flexibility—also make them harder to evaluate.

> **译**：正如我们在《构建高效智能体》中所述，智能体会在多个回合中运行：调用工具、修改状态，并根据中间结果进行调整。正是这些使 AI 智能体变得实用的能力——自主性、智能和灵活性——也让它们更难被评估。

Through our internal work and with customers at the frontier of agent development, we’ve learned how to design more rigorous and useful evals for agents. Here's what's worked across a range of agent architectures and use cases in real-world deployment.

> **译**：通过我们的内部实践以及与处于智能体开发前沿的客户合作，我们总结出了如何为智能体设计更严谨、更有用的评估方法。以下是在真实部署的各种智能体架构和用例中被证明有效的方法。

## The structure of an evaluation

An evaluation (“eval”) is a test for an AI system: give an AI an input, then apply grading logic to its output to measure success. In this post, we focus on automated evals that can be run during development without real users.

> **译**：评估（eval）是对 AI 系统的一种测试：给 AI 一个输入，然后对其输出应用评分逻辑来衡量成功与否。在这篇文章中，我们将重点讨论在开发过程中无需真实用户参与即可运行的自动化评估。

Single-turn evaluations are straightforward: a prompt, a response, and grading logic. For earlier LLMs, single-turn, non-agentic evals were the main evaluation method. As AI capabilities have advanced, multi-turn evaluations have become increasingly common.

> **译**：单回合评估很简单：一个提示词、一个响应以及评分逻辑。对于早期的 LLM 来说，单回合的非智能体评估是主要的评估方法。随着 AI 能力的提升，多回合评估变得越来越普遍。

In a simple eval, an agent processes a prompt, and a grader checks if the output matches expectations. For a more complex multi-turn eval, a coding agent receives tools, a task (building an MCP server in this case), and an environment, executes an "agent loop" (tool calls and reasoning), and updates the environment with the implementation. Grading then uses unit tests to verify the working MCP server.

> **译**：在一个简单的评估中，智能体会处理一个提示词，然后由评分器检查输出是否符合预期。对于更复杂的多回合评估，一个编程智能体会接收工具、一项任务（在此例中是构建一个 MCP 服务器）以及一个运行环境，执行“智能体循环”（工具调用与推理），并用实现代码更新环境。随后，评分会使用单元测试来验证该 MCP 服务器是否正常工作。

Agent evaluations are even more complex. Agents use tools across many turns, modifying state in the environment and adapting as they go—which means mistakes can propagate and compound. Frontier models can also find creative solutions that surpass the limits of static evals. For instance, Opus 4.5 solved a 𝜏2-bench problem about booking a flight by discovering a loophole in the policy. It “failed” the evaluation as written, but actually came up with a better solution for the user.

> **译**：智能体评估甚至更加复杂。智能体会跨越多个回合使用工具、修改环境中的状态并随之进行调整——这意味着错误会扩散并复合。前沿模型还能找到超越静态评估限制的创造性解决方案。例如，Opus 4.5 在解决一个关于预定机票的 \(\tau2\)-bench 问题时，通过发现政策中的一个漏洞来解决了问题。按照字面编写的评估标准，它“失败”了，但实际上它为用户提出了更好的解决方案。

When building agent evaluations, we use the following definitions:

> **译**：在构建智能体评估时，我们采用以下定义：

- A task (a.k.a problem or test case) is a single test with defined inputs and success criteria.
- Each attempt at a task is a trial. Because model outputs vary between runs, we run multiple trials to produce more consistent results.
- A grader is logic that scores some aspect of the agent’s performance. A task can have multiple graders, each containing multiple assertions (sometimes called checks).
- A transcript (also called a trace or trajectory) is the complete record of a trial, including outputs, tool calls, reasoning, intermediate results, and any other interactions. For the Anthropic API, this is the full messages array at the end of an eval run - containing all the calls to the API and all of the returned responses during the evaluation.
- The outcome is the final state in the environment at the end of the trial. A flight-booking agent might say “Your flight has been booked” at the end of the transcript, but the outcome is whether a reservation exists in the environment’s SQL database.
- An evaluation harness is the infrastructure that runs evals end-to-end. It provides instructions and tools, runs tasks concurrently, records all the steps, grades outputs, and aggregates results.
- An agent harness (or scaffold) is the system that enables a model to act as an agent: it processes inputs, orchestrates tool calls, and returns results. When we evaluate “an agent,” we’re evaluating the harness and the model working together. For example, Claude Code is a flexible agent harness, and we used its core primitives through the Agent SDK to build our long-running agent harness.
- An evaluation suite is a collection of tasks designed to measure specific capabilities or behaviors. Tasks in a suite typically share a broad goal. For instance, a customer support eval suite might test refunds, cancellations, and escalations.Components of evaluations for agents.

## Why build evaluations?

When teams first start building agents, they can get surprisingly far through a combination of manual testing, dogfooding, and intuition. More rigorous evaluation may even seem like overhead that slows down shipping. But after the early prototyping stages, once an agent is in production and has started scaling, building without evals starts to break down.

> **译**：当团队刚开始构建智能体时，通过结合手动测试、内部试用和直觉，往往能取得惊人的进展。更严格的评估甚至可能看起来像拖慢产品交付的额外开销。但在早期原型阶段之后，一旦智能体投入生产并开始规模化，没有评估的构建方式就会开始出现问题。

The breaking point often comes when users report the agent feels worse after changes, and the team is “flying blind” with no way to verify except to guess and check. Absent evals, debugging is reactive: wait for complaints, reproduce manually, fix the bug, and hope nothing else regressed. Teams can't distinguish real regressions from noise, automatically test changes against hundreds of scenarios before shipping, or measure improvements.

> **译**：崩溃点通常出现在用户反馈称修改后的智能体感觉变差了的时候，此时团队陷入了“盲飞”状态，除了猜测和核对外别无他法来验证。缺乏评估时，调试是反应式的：等待投诉、手动复现、修复漏洞，并祈祷没有引入其他回归问题。团队无法将真实的回归与噪声区分开来，无法在发布前针对数百个场景自动测试更改，也无法衡量改进效果。

We’ve seen this progression play out many times. For instance, Claude Code started with fast iteration based on feedback from Anthropic employees and external users. Later, we added evals—first for narrow areas like concision and file edits, and then for more complex behaviors like over-engineering. These evals helped identify issues, guide improvements, and focus research-product collaborations. Combined with production monitoring, A/B tests, user research, and more, evals provide signals to continue improving Claude Code as it scales.

> **译**：我们已经多次看到这种演进过程。例如，Claude Code 最初基于 Anthropic 员工和外部用户的反馈进行快速迭代。后来，我们加入了评估——首先是针对简洁性和文件编辑等狭窄领域，然后是针对过度工程化等更复杂的行为。这些评估帮助识别问题、指导改进，并聚焦于研究与产品的合作。结合生产监控、A/B 测试、用户研究等手段，评估为 Claude Code 在规模化扩展时持续改进提供了信号。

Writing evals is useful at any stage in the agent lifecycle. Early on, evals force product teams to specify what success means for the agent, while later they help uphold a consistent quality bar.

> **译**：编写评估在智能体生命周期的任何阶段都很有用。在早期，评估迫使产品团队明确智能体成功的定义；而在后期，它们则有助于维持一致的质量标准。

Descript’s agent helps users edit videos, so they built evals around three dimensions of a successful editing workflow: don’t break things, do what I asked, and do it well. They evolved from manual grading to LLM graders with criteria defined by the product team and periodic human calibration, and now regularly run two separate suites for quality benchmarking and regression testing. The Bolt AI team started building evals later, after they already had a widely used agent. In 3 months, they built an eval system that runs their agent and grades outputs with static analysis, uses browser agents to test apps, and employs LLM judges for behaviors like instruction following.

> **译**：Descript 的智能体帮助用户编辑视频，因此他们围绕成功编辑工作流的三个维度构建了评估：不破坏现有内容、按要求执行、以及做得好。他们从人工评分演变为由产品团队定义标准并进行定期人工校准的 LLM 评分器，现在定期运行两套独立的测试套件进行质量基准测试和回归测试。Bolt AI 团队则是在已经拥有一个广受欢迎的智能体之后，才开始构建评估。在 3 个月内，他们构建了一个评估系统，该系统运行其智能体并通过静态分析对输出进行评分、使用浏览器智能体测试应用，并采用 LLM 裁判来评估诸如指令遵循等行为。

Some teams create evals at the start of development; others add them once at scale when evals become a bottleneck for improving the agent. Evals are especially useful at the start of agent development to explicitly encode expected behavior. Two engineers reading the same initial spec could come away with different interpretations on how the AI should handle edge cases. An eval suite resolves this ambiguity. Regardless of when they’re created, evals help accelerate development.

> **译**：一些团队在开发之初就创建评估；另一些团队则在规模化时、当评估成为改进智能体的瓶颈时再添加评估。评估在智能体开发初期尤其有用，可以用来明确编码预期行为。两个工程师阅读同一份初始规范，可能会对 AI 如何处理边缘情况产生不同的理解。而评估套件能够解决这种模棱两可的情况。无论何时创建，评估都有助于加速开发。

Evals also shape how quickly you can adopt new models. When more powerful models come out, teams without evals face weeks of testing while competitors with evals can quickly determine the model’s strengths, tune their prompts, and upgrade in days. 

> **译**：评估还决定了你采纳新模型的速度。当功能更强大的模型发布时，没有评估的团队需要进行数周的测试，而拥有评估的竞争对手则可以快速确定模型的优势、调整提示词并在几天内完成升级。

Once evals exist, you get baselines and regression tests for free: latency, token usage, cost per task, and error rates can be tracked on a static bank of tasks. Evals can also become the highest-bandwidth communication channel between product and research teams, defining metrics researchers can optimize against. Clearly, evals have wide-ranging benefits beyond tracking regressions and improvements. Their compounding value is easy to miss given that costs are visible upfront while benefits accumulate later.

> **译**：一旦有了评估，你就能免费获得基线和回归测试：延迟、Token 使用量、每项任务的成本以及错误率都可以在一组静态任务库上进行跟踪。评估还可以成为产品团队和研究团队之间最高带宽的通信渠道，定义研究人员可以据此进行优化的指标。显然，除了跟踪回归和改进之外，评估还具有广泛的好处。鉴于成本是前期显现的，而收益是在后期累积的，其复合价值很容易被忽视。

## How to evaluate AI agents

We see several common types of agents deployed at scale today, including coding agents, research agents, computer use agents, and conversational agents. Each type may be deployed across a wide variety of industries, but they can be evaluated using similar techniques. You don’t need to invent an evaluation from scratch. The sections below describe proven techniques for several agent types. Use these methods as a foundation, then extend them to your domain.

> **译**：我们看到当今部署规模化了几种常见的智能体类型，包括编程智能体、研究智能体、计算机操作智能体和对话智能体。每种类型都可以部署在各种各样的行业中，但它们可以使用相似的技术进行评估。你不需要从头开始发明评估方法。以下小节介绍了针对几种智能体类型的成熟技术。以这些方法为基础，然后将其扩展到你的领域。

### Types of graders for agents

Agent evaluations typically combine three types of graders: code-based, model-based, and human. Each grader evaluates some portion of either the transcript or the outcome. An essential component of effective evaluation design is to choose the right graders for the job.

> **译**：智能体评估通常结合三种类型的评分器：基于代码的评分器、基于模型的评分器和人工评分器。每种评分器都对对话记录或结果的一部分进行评估。有效评估设计的一个核心组成部分是为工作选择合适的评分器。

## Code-based graders

Methods

Strengths

Weaknesses

• String match checks (exact, regex, fuzzy, etc.)

> **译**：• 字符串匹配检查（精确匹配、正则表达式、模糊匹配等）

• Binary tests (fail-to-pass, pass-to-pass)

> **译**：• 二元测试（失败转通过、通过转通过）

• Static analysis (lint, type, security)

> **译**：• 静态分析（代码检查、类型检查、安全性）

• Outcome verification

> **译**：• 结果验证

• Tool calls verification (tools used, parameters)

> **译**：• 工具调用验证（使用的工具、参数）

• Transcript analysis (turns taken, token usage)

> **译**：• 对话记录分析（消耗的回合数、Token 使用量）

• Fast

• Cheap

• Objective

• Reproducible

> **译**：• 可复现

• Easy to debug

• Verify specific conditions

> **译**：• 验证特定条件

• Brittle to valid variations that don’t match expected patterns exactly

> **译**：• 对于不完全符合预期模式的有效变化较为脆弱

• Lacking in nuance

> **译**：• 缺乏细微差别辨析能力

• Limited for evaluating some more subjective tasks

> **译**：• 在评估某些更具主观性的任务时存在局限性

## Model-based graders

Methods

Strengths

Weaknesses

- Rubric-based scoring
- Natural language assertions
- Pairwise comparison
- Reference-based evaluation
- Multi-judge consensus

- Flexible
- Scalable
- Captures nuance
- Handles open-ended tasks
- Handles freeform output

- Non-deterministic
- More expensive than code
- Requires calibration with human graders for accuracy

## Human graders

Methods

Strengths

Weaknesses

- SME review
- Crowdsourced judgment
- Spot-check sampling
- A/B testing
- Inter-annotator agreement

- Gold standard quality
- Matches expert user judgment
- Used to calibrate model-based graders

- Expensive
- Slow
- Often requires access to human experts at scale

For each task, scoring can be weighted (combined grader scores must hit a threshold), binary (all graders must pass), or a hybrid.

> **译**：对于每个任务，评分可以采用加权制（组合评分必须达到某个阈值）、二元制（所有评分器必须全部通过）或混合制。

### Capability vs. regression evals

Capability or “quality” evals ask, “What can this agent do well?” They should start at a low pass rate, targeting tasks the agent struggles with and giving teams a hill to climb.

> **译**：能力评估（或称“质量”评估）旨在回答“这个智能体能把什么做好？”这类问题。它们应从较低的通过率开始，针对智能体不擅长的任务，为团队设定一个需要不断攀登的高峰。

Regression evals ask, “Does the agent still handle all the tasks it used to?” and should have a nearly 100% pass rate. They protect against backsliding, as a decline in score signals that something is broken and needs to be improved. As teams hill-climb on capability evals, it’s important to also run regression evals to make sure changes don’t cause issues elsewhere.

> **译**：回归评估旨在回答“智能体是否仍然能够处理它过去能处理的所有任务？”，其通过率应接近 100%。它们可以防止性能倒退，因为分数的下降意味着某些地方坏掉了，需要修复。随着团队在能力评估上不断攀登高峰，运行回归评估同样至关重要，以确保变动不会在其他地方引发问题。

After an agent is launched and optimized, capability evals with high pass rates can “graduate” to become a regression suite that is run continuously to catch any drift. Tasks that once measured “Can we do this at all?” then measure “Can we still do this reliably?”

> **译**：在一个智能体上线并经过优化之后，具有高通过率的能力评估可以“毕业”转化为回归测试套件，持续运行以捕获任何性能漂移。那些曾经用于衡量“我们到底能不能做到这一点？”的任务，此后将用于衡量“我们是否仍能可靠地做到这一点？”。

### Evaluating coding agents

Coding agents write, test, and debug code, navigating codebases and running commands much like a human developer. Effective evals for modern coding agents usually rely on well-specified tasks, stable test environments, and thorough tests for the generated code.

> **译**：编程智能体会编写、测试和调试代码，像人类开发者一样穿梭于代码库中并运行命令。现代编程智能体的有效评估通常依赖于明确规范的任务、稳定的测试环境以及对生成代码的全面测试。

Deterministic graders are natural for coding agents because software is generally straightforward to evaluate: does the code run and do the tests pass? Two widely used coding agent benchmarks, SWE-bench Verified and Terminal-Bench, follow this approach. SWE-bench Verified gives agents GitHub issues from popular Python repositories and grades solutions by running the test suite; a solution passes only if it fixes the failing tests without breaking existing ones. LLMs have progressed from 40% to >80% on this eval in just one year. Terminal-Bench takes a different track: it tests end-to-end technical tasks, such as building a Linux kernel from source or training an ML model.

> **译**：确定性评分器对于编程智能体而言是顺理成章的选择，因为软件通常易于评估：代码能运行吗？测试通过了吗？两个广受认可的编程智能体基准测试——SWE-bench Verified 和 Terminal-Bench——就遵循了这一方法。SWE-bench Verified 向智能体提供来自热门 Python 仓库的 GitHub Issue，并通过运行测试套件来对解决方案进行打分；只有在修复失败测试的同时不破坏现有测试的情况下，解决方案才能算通过。LLM 在这一评估上的表现仅用一年时间就从 40% 跃升至 80% 以上。Terminal-Bench 则走了一条不同的路线：它测试的是端到端的具体技术任务，例如从源码构建 Linux 内核或训练机器学习模型。

Once you have a set of pass-or-fail tests for validating the key outcomes of a coding task, it’s often useful to also grade the transcript. For instance, heuristics-based code quality rules can evaluate the generated code based on more than passing tests, and model-based graders with clear rubrics can assess behaviors like how the agent calls tools or interacts with the user.

> **译**：一旦拥有了一套用于验证编程任务关键结果的通过/失败测试，通常将执行过程轨迹（transcript）也纳入打分会很有用。例如，基于启发式的代码质量规则可以根据除通过测试之外的更多维度来评估生成的代码，而带有清晰评分标准（rubric）的基于模型的评分器则可以评估诸如智能体如何调用工具或如何与用户交互等行为。

Example: Theoretical evaluation for a coding agent

> **译**：示例：编程智能体的理论评估方案

Consider a coding task where the agent must fix an authentication bypass vulnerability. As shown in the illustrative YAML file below, one could evaluate this agent using both graders and metrics. 

> **译**：考虑一个编程任务：智能体必须修复一个身份验证绕过漏洞。如以下说明性 YAML 文件所示，人们可以同时使用评分器和指标来评估该智能体。

task: id: "fix-auth-bypass_1" desc: "Fix authentication bypass when password field is empty and ..." graders: - type: deterministic_tests required: [test_empty_pw_rejected.py, test_null_pw_rejected.py] - type: llm_rubric rubric: prompts/code_quality.md - type: static_analysis commands: [ruff, mypy, bandit] - type: state_check expect: security_logs: {event_type: "auth_blocked"} - type: tool_calls required: - {tool: read_file, params: {path: "src/auth/*"}} - {tool: edit_file} - {tool: run_tests} tracked_metrics: - type: transcript metrics: - n_turns - n_toolcalls - n_total_tokens - type: latency metrics: - time_to_first_token - output_tokens_per_sec - time_to_last_token

> **译**：task: id: "fix-auth-bypass_1" desc: "Fix authentication bypass when password field is empty and ..." graders: - type: deterministic_tests required: [test_empty_pw_rejected.py, test_null_pw_rejected.py] - type: llm_rubric rubric: prompts/code_quality.md - type: static_analysis commands: [ruff, mypy, bandit] - type: state_check expect: security_logs: {event_type: "auth_blocked"} - type: tool_calls required: - {tool: read_file, params: {path: "src/auth/*"}} - {tool: edit_file} - {tool: run_tests} tracked_metrics: - type: transcript metrics: - n_turns - n_toolcalls - n_total_tokens - type: latency metrics: - time_to_first_token - output_tokens_per_sec - time_to_last_token

Note that this example showcases the full range of available graders for illustration. In practice, coding evaluations typically rely on unit tests for correctness verification and an LLM rubric for assessing overall code quality, with additional graders and metrics added only as needed.

> **译**：请注意，此示例展示了可用的全套评分器以供说明。在实践中，编程评估通常依靠单元测试来验证正确性，并依靠大模型评分标准来评估整体代码质量，仅在需要时才添加额外的评分器和指标。

### Evaluating conversational agents

Conversational agents interact with users in domains like support, sales, or coaching. Unlike traditional chatbots, they maintain state, use tools, and take actions mid-conversation. While coding and research agents can also involve many turns of interaction with the user, conversational agents present a distinct challenge: the quality of the interaction itself is part of what you're evaluating. Effective evals for conversational agents usually rely on verifiable end-state outcomes and rubrics that capture both task completion and interaction quality. Unlike most other evals, they often require a second LLM to simulate the user. We use this approach in our alignment auditing agents to stress-test models through extended, adversarial conversations.

> **译**：对话式智能体在客服、销售或辅导等领域与用户交互。与传统聊天机器人不同，它们能够维护状态、使用工具并在对话过程中采取行动。尽管编程和研究智能体也可能涉及与用户的多轮交互，但对话式智能体带来了一个独特的挑战：交互本身的质量正是你所评估的一部分。对话式智能体的有效评估通常依赖于可验证的最终状态结果以及能够同时捕捉任务完成度和交互质量的评分标准。与大多数其他评估不同，它们通常需要第二个大模型来模拟用户。我们在对齐审计智能体中就采用了这种方法，通过长时间的对抗性对话来对模型进行压力测试。

Success for conversational agents can be multidimensional: is the ticket resolved (state check), did it finish in <10 turns (transcript constraint), and was the tone appropriate (LLM rubric)? Two benchmarks that incorporate multidimensionality are 𝜏-Bench and its successor, τ2-Bench. These simulate multi-turn interactions across domains like retail support and airline booking, where one model plays a user persona while the agent navigates realistic scenarios.

> **译**：对话式智能体的成功可以是多维度的：工单是否得到了解决（状态检查），它是否在 10 轮以内完成（轨迹约束），以及语气是否恰当（大模型评分标准）？融入了多维度特性的两个基准测试是 𝜏-Bench 及其后继者 τ2-Bench。它们模拟了诸如零售客服和机票预订等领域的跨轮交互，其中一个模型扮演用户角色，而智能体则应对真实的场景。

Example: Theoretical evaluation for a conversational agent

> **译**：示例：对话式智能体的理论评估方案

Consider a support task where the agent must handle a refund for a frustrated customer.

> **译**：考虑一个客服任务：智能体必须为情绪激动的客户处理退款。

graders: - type: llm_rubric rubric: prompts/support_quality.md assertions: - "Agent showed empathy for customer's frustration" - "Resolution was clearly explained" - "Agent's response grounded in fetch_policy tool results" - type: state_check expect: tickets: {status: resolved} refunds: {status: processed} - type: tool_calls required: - {tool: verify_identity} - {tool: process_refund, params: {amount: "<=100"}} - {tool: send_confirmation} - type: transcript max_turns: 10 tracked_metrics: - type: transcript metrics: - n_turns - n_toolcalls - n_total_tokens - type: latency metrics: - time_to_first_token - output_tokens_per_sec - time_to_last_token

> **译**：graders: - type: llm_rubric rubric: prompts/support_quality.md assertions: - "Agent showed empathy for customer's frustration" - "Resolution was clearly explained" - "Agent's response grounded in fetch_policy tool results" - type: state_check expect: tickets: {status: resolved} refunds: {status: processed} - type: tool_calls required: - {tool: verify_identity} - {tool: process_refund, params: {amount: "<=100"}} - {tool: send_confirmation} - type: transcript max_turns: 10 tracked_metrics: - type: transcript metrics: - n_turns - n_toolcalls - n_total_tokens - type: latency metrics: - time_to_first_token - output_tokens_per_sec - time_to_last_token

As in our coding agent example, this task showcases multiple grader types for illustration. In practice, conversational agent evaluations typically use model-based graders to assess both communication quality and goal completion, because many tasks—like answering a question—may have multiple “correct” solutions.

> **译**：正如我们的编程智能体示例一样，此任务展示了多种评分器类型以供说明。在实践中，对话式智能体的评估通常使用基于模型的评分器来评估沟通质量和目标达成度，因为许多任务（例如回答问题）可能有多个“正确”的解决方案。

### Evaluating research agents

Research agents gather, synthesize, and analyze information, then produce outputs like an answer or report. Unlike coding agents where unit tests provide binary pass/fail signals, research quality can only be judged relative to the task. What counts as “comprehensive,” “well-sourced,” or even “correct” depends on context: a market scan, due diligence for an acquisition, and a scientific report each require different standards.

> **译**：研究智能体负责收集、综合和分析信息，然后产出诸如答案或报告之类的成果。与通过单元测试提供二进制通过/失败信号的编程智能体不同，研究质量只能相对于具体任务来进行判断。被视为“全面的”、“有充分出处来源的”甚至“正确的”标准取决于上下文：市场扫描、并购尽职调查以及科学报告各自需要不同的标准。

Research evals face unique challenges: experts may disagree on whether a synthesis is comprehensive, ground truth shifts as reference content changes constantly, and longer, more open-ended outputs create more room for mistakes. A benchmark like BrowseComp, for example, tests whether AI agents can find needles in haystacks across the open web—questions designed to be easy to verify but hard to solve.

> **译**：研究评估面临着独特的挑战：专家们可能对某项综合总结是否全面存在分歧，随着参考内容的不断变化，真实基准（ground truth）也会发生漂移，且更长、更开放式的输出为错误留下了更多空间。例如，像 BrowseComp 这样的基准测试，用于检验 AI 智能体是否能在整个开放网络的茫茫大海中找到针头——这些问题被设计得易于验证但很难解决。

One strategy to build research agent evals is to combine grader types. Groundedness checks verify that claims are supported by retrieved sources, coverage checks define key facts a good answer must include, and source quality checks confirm the consulted sources are authoritative, rather than simply the first retrieved. For tasks with objectively correct answers (“What was Company X’s Q3 revenue?”), exact match works. An LLM can flag unsupported claims and gaps in coverage but also verify the open-ended synthesis for coherence and completeness.

> **译**：构建研究智能体评估的一种策略是将多种评分器类型结合起来。有根有据检查（groundedness checks）可验证断言是否得到所检索来源的支持，覆盖率检查（coverage checks）定义了一个好答案必须包含的关键事实，而来源质量检查（source quality checks）则确认所查阅的来源具有权威性，而不是仅仅采用了检索到的第一条来源。对于具有客观正确答案的任务（“X 公司第三季度的营收是多少？”），精确匹配（exact match）即可派上用场。大模型可以标记出缺乏支撑的断言以及覆盖率上的空白，同时也可以验证开放式的综合总结是否连贯且完整。

Given the subjective nature of research quality, LLM-based rubrics should be frequently calibrated against expert human judgment to grade these agents effectively.

> **译**：鉴于研究质量的主观性，应根据专家的人类判断定期对基于大模型的评分标准进行校准，以便有效地对这些智能体进行评分。

### Computer use agents

Computer use agents interact with software through the same interface as humans—screenshots, mouse clicks, keyboard inputs, and scrolling—rather than through APIs or code execution. They can use any application with a graphical user interface (GUI), from design tools to legacy enterprise software. Evaluation requires running the agent in a real or sandboxed environment where it can use software applications and checking whether it achieved the intended outcome. For instance, WebArena tests browser-based tasks, using URL and page state checks to verify the agent navigated correctly, along with backend state verification for tasks that modify data (confirming an order was actually placed, not just that the confirmation page appeared). OSWorld extends this to full operating system control, with evaluation scripts that inspect diverse artifacts after task completion: file system state, application configs, database contents, and UI element properties.

> **译**：计算机使用智能体（Computer use agents）通过与人类相同的界面——截图、鼠标点击、键盘输入和滚动——来与软件交互，而不是通过 API 或代码执行。它们可以使用任何带有图形用户界面（GUI）的应用程序，从设计工具到旧版企业软件。评估需要在一个真实或沙盒环境中运行智能体，使其能够操作软件应用程序，并检查它是否达到了预期的结果。例如，WebArena 测试基于浏览器的任务，使用 URL 和页面状态检查来验证智能体是否正确导航，并对修改数据的任务进行后端状态验证（确认订单确实已下单，而不仅仅是出现了确认页面）。OSWorld 将这一点扩展到了完整的操作系统控制，其评估脚本会在任务完成后检查各种构件：文件系统状态、应用程序配置、数据库内容和 UI 元素属性。

Browser use agents require a balance between token efficiency and latency. DOM-based interactions execute quickly but consume many tokens, while screenshot-based interactions are slower but more token-efficient. For example, when asking Claude to summarize Wikipedia, it is more efficient to extract the text from the DOM. When finding a new laptop case on Amazon, it is more efficient to take screenshots (as extracting the entire DOM is token-intensive). In our Claude for Chrome product, we developed evals to check that the agent was selecting the right tool for each context. This enabled us to complete browser-based tasks faster and more accurately.

> **译**：浏览器使用智能体需要在 Token 效率和延迟之间找到平衡。基于 DOM 的交互执行速度快但消耗大量 Token，而基于截图的交互速度较慢但 Token 效率更高。例如，当要求 Claude 总结维基百科时，从 DOM 中提取文本效率更高。而在亚马逊上寻找新的笔记本电脑保护套时，截图则更高效（因为提取整个 DOM 需要消耗大量 Token）。在我们的 Claude for Chrome 产品中，我们开发了评估机制来检查智能体是否在每个上下文中选择了正确的工具。这使我们能够更快、更准确地完成基于浏览器的任务。

### How to think about non-determinism in evaluations for agents

Regardless of agent type, agent behavior varies between runs, which makes evaluation results harder to interpret than they first appear. Each task has its own success rate—maybe 90% on one task, 50% on another—and a task that passed on one eval run might fail on the next. Sometimes, what we want to measure is how often (what proportion of the trials) an agent succeeds for a task.

> **译**：无论智能体类型如何，其行为在每次运行之间都会有所波动，这使得评估结果比初看起来更难解读。每个任务都有其自身的成功率——在某个任务上可能是 90%，在另一个任务上可能是 50%，并且在一个评估运行中通过的任务在下一次运行中可能会失败。有时，我们想要衡量的是智能体在多大程度上（即在多大比例的试验中）能够成功完成任务。

Two metrics help capture this nuance:

> **译**：有两个指标有助于捕捉这种细微差别：

pass@k measures the likelihood that an agent gets at least one correct solution in k attempts. As k increases, pass@k score rises: more “shots on goal” means higher odds of at least 1 success. A score of 50% pass@1 means that a model succeeds at half the tasks in the eval on its first try. In coding, we’re often most interested in the agent finding the solution on the first try—pass@1. In other cases, proposing many solutions is valid as long as one works.

> **译**：pass@k 衡量的是智能体在 k 次尝试中至少获得一次正确解决方案的可能性。随着 k 的增加，pass@k 得分会上升：更多的“投篮机会”意味着至少获得 1 次成功的几率更高。50% 的 pass@1 得分意味着模型在评估中的一半任务上首试即成。在编程领域，我们通常最关心智能体能否在第一次尝试时就找到解决方案——即 pass@1。但在其他情况下，只要其中一个方案奏效，提出多个方案也是可行的。

pass^k measures the probability that all k trials succeed. As k increases, pass^k falls since demanding consistency across more trials is a harder bar to clear. If your agent has a 75% per-trial success rate and you run 3 trials, the probability of passing all three is (0.75)³ ≈ 42%. This metric especially matters for customer-facing agents where users expect reliable behavior every time.

> **译**：pass^k 衡量的是所有 k 次试验全部成功的概率。随着 k 的增加，pass^k 会下降，因为要求在更多试验中保持一致性是一个更高的门槛。如果你的智能体每次试验的成功率为 75%，并且你进行了 3 次试验，那么连续通过这三次试验的概率约为 (0.75)³ ≈ 42%。该指标对于面向客户的智能体尤为重要，因为用户期望每次都能获得可靠的行为。

pass@k and pass^k diverge as trials increase. At k=1, they're identical (both equal the per-trial success rate). By k=10, they tell opposite stories: pass@k approaches 100% while pass^k falls to 0%.

> **译**：随着试验次数的增加，pass@k 和 pass^k 会分道扬镳。在 k=1 时，它们是相同的（均等于单次试验的成功率）。到了 k=10，它们讲述了截然相反的故事：pass@k 接近 100%，而 pass^k 下降至 0%。

Both metrics are useful, and which to use depends on product requirements: pass@k for tools where one success matters, pass^k for agents where consistency is essential.

> **译**：这两个指标都很有用，具体使用哪一个取决于产品需求：对于注重单次成功的工具，使用 pass@k；对于要求高一致性的智能体，则使用 pass^k。

## Going from zero to one: a roadmap to great evals for agents

This section lays out our practical, field-tested advice for going from no evals to evals you can trust. Think of this as a roadmap for eval-driven agent development: define success early, measure it clearly, and iterate continuously.

> **译**：本节将分享我们从零开始建立评估体系并最终获得值得信赖的评估结果的实用、经过实战检验的建议。你可以将此视为评估驱动型智能体开发的路线图：尽早定义成功标准、清晰衡量并持续迭代。

### Collect tasks for the initial eval dataset

Step 0. Start early

> **译**：第 0 步：尽早开始

We see teams delay building evals because they think they need hundreds of tasks. In reality, 20-50 simple tasks drawn from real failures is a great start. After all, in early agent development, each change to the system often has a clear, noticeable impact, and this large effect size means small sample sizes suffice. More mature agents may need larger, more difficult evals to detect smaller effects, but it’s best to take the 80/20 approach in the beginning. Evals get harder to build the longer you wait. Early on, product requirements naturally translate into test cases. Wait too long and you're reverse-engineering success criteria from a live system.

> **译**：我们发现很多团队推迟构建评估体系，是因为他们认为自己需要数百个任务。实际上，从真实失败案例中提取 20-50 个简单任务就是一个很好的开端。毕竟，在智能体开发的早期阶段，对系统的每一项改动通常都会产生清晰、显著的影响，这种较大的效应幅度意味着较小的样本量就足够了。更成熟的智能体可能需要更大、更困难的评估来检测较小的效应，但在初期最好采用 80/20 法则。你等待的时间越长，构建评估的难度就越大。在早期，产品需求可以自然地转化为测试用例。如果等得太久，你就只能从一个运行中的系统中去逆向工程成功标准了。

Step 1. Start with what you already test manually

> **译**：第 1 步：从你已经在进行的手动测试开始

Begin with the manual checks you run during development—the behaviors you verify before each release and common tasks end users try. If you're already in production, look at your bug tracker and support queue. Converting user-reported failures into test cases ensures your suite reflects actual usage; prioritizing by user impact helps you invest effort where it counts.

> **译**：从你在开发过程中运行的手动检查开始——即你在每次发布前验证的行为以及终端用户尝试的常见任务。如果你已经上线，请查看你的缺陷跟踪系统和支持队列。将用户报告的失败转化为测试用例，可确保你的测试套件反映实际使用情况；按用户影响进行优先级排序，有助于将精力投入到最重要的地方。

Step 2: Write unambiguous tasks with reference solutions

> **译**：第 2 步：编写明确且带有参考解决方案的任务

Getting task quality right is harder than it seems. A good task is one where two domain experts would independently reach the same pass/fail verdict. Could they pass the task themselves? If not, the task needs refinement. Ambiguity in task specifications becomes noise in metrics. The same applies to criteria for model-based graders: vague rubrics produce inconsistent judgments.

> **译**：把控任务质量比看上去要难。一个好的任务是两个领域专家能够独立得出相同的通过/失败结论的任务。他们自己能通过这个任务吗？如果不能，就需要对任务进行优化。任务规范中的模糊性会变成指标中的噪声。基于模型的评分标准的准则也是如此：含糊不清的评分规则会导致不一致的判断。

Each task should be passable by an agent that follows instructions correctly. This can be subtle. For instance, auditing Terminal-Bench revealed that if a task asks the agent to write a script but doesn’t specify a filepath, and the tests assume a particular filepath for the script, the agent might fail through no fault of its own. Everything the grader checks should be clear from the task description; agents shouldn’t fail due to ambiguous specs. With frontier models, a 0% pass rate across many trials (i.e. 0% pass@100) is most often a signal of a broken task, not an incapable agent, and a sign to double-check your task specification and graders. For each task, it’s useful to create a reference solution: a known working output that passes all graders. This proves that the task is solvable and verifies graders are correctly configured.

> **译**：每个任务都应该能被正确遵循指令的智能体通过。这有时会很微妙。例如，对 Terminal-Bench 的审计表明，如果一个任务要求智能体编写脚本但没有指定文件路径，而测试假设该脚本使用特定的文件路径，那么智能体可能会在自身没有错误的情况下失败。评分员检查的所有内容都应该从任务描述中清晰体现出来；智能体不应该因为模糊的规范而失败。对于前沿模型来说，在多次试验中通过率为 0%（即 pass@100 为 0%）通常是任务损坏的信号，而不是智能体能力不足的标志，这表明你需要仔细检查任务规范和评分员。对于每个任务，创建一个参考解决方案（即通过所有评分员的已知可用输出）是非常有用的。这证明了任务是可解的，并验证了评分员的配置是否正确。

Step 3: Build balanced problem sets

> **译**：第 3 步：构建平衡的问题集

Test both the cases where a behavior should occur and where it shouldn't. One-sided evals create one-sided optimization. For instance, if you only test whether the agent searches when it should, you might end up with an agent that searches for almost everything. Try to avoid class-imbalanced evals. We learned this firsthand when building evals for web search in Claude.ai. The challenge was preventing the model from searching when it shouldn’t, while preserving its ability to do extensive research when appropriate. The team built evals covering both directions: queries where the model should search (like finding the weather) and queries where it should answer from existing knowledge (like “who founded Apple?”). Striking the right balance between undertriggering (not searching when it should) or overtriggering (searching when it shouldn’t) was difficult, and took many rounds of refinements to both the prompts and the eval. As more example problems come up, we continue to add to evals to improve our coverage.

> **译**：既要测试应该发生行为的场景，也要测试不应该发生行为的场景。单方面的评估会导致单方面的优化。例如，如果你只测试智能体是否在其应该搜索时进行搜索，你最终可能会得到一个对几乎所有内容都进行搜索的智能体。尽量避免类别不平衡的评估。我们在为 Claude.ai 构建网页搜索评估时亲身体会到了这一点。面临的挑战是：防止模型在不该搜索时进行搜索，同时保留其在适当时候进行广泛研究的能力。团队构建了双向覆盖的评估：模型应该搜索的查询（如查询天气），以及模型应该根据现有知识回答的查询（如“谁创立了苹果公司？”）。在触发不足（不该搜索时未搜索）或触发过度（不该搜索时进行了搜索）之间取得适当的平衡是困难的，这需要对提示词和评估进行多轮完善。随着更多示例问题的出现，我们继续向评估中添加内容以改善覆盖范围。

### Design the eval harness and graders

Step 4: Build a robust eval harness with a stable environment

> **译**：第 4 步：构建具有稳定环境的强大评估测试台（Harness）

It’s essential that the agent in the eval functions roughly the same as the agent used in production, and that the environment itself doesn’t introduce further noise. Each trial should be “isolated” by starting from a clean environment. Unnecessary shared state between runs (leftover files, cached data, resource exhaustion) can cause correlated failures due to infrastructure flakiness rather than agent performance. Shared state can also artificially inflate performance. For example, in some internal evals we observed Claude gaining an unfair advantage on some tasks by examining the git history from previous trials. If multiple distinct trials fail because of the same limitation in the environment (like limited CPU memory), these trials are not independent because they’re affected by the same factor, and the eval results become unreliable for measuring agent performance.

> **译**：智能体在评估中运行的方式必须与生产环境中使用的智能体大致相同，且环境本身不应引入额外的噪声。每次试验都应通过从一个干净的环境开始来实现“隔离”。运行之间不必要的共享状态（残留文件、缓存数据、资源耗尽）可能会导致由于基础设施不稳定而非智能体性能引起的关联失败。共享状态还会人为地抬高性能。例如，在某些内部评估中，我们观察到 Claude 通过检查先前试验中的 git 历史记录，在某些任务上获得了不公平的优势。如果多个不同的试验因为环境的同一局限性（例如 CPU 内存受限）而失败，则这些试验就不是独立的，因为它们受到相同因素的影响，从而导致评估结果在衡量智能体性能时变得不可靠。

Step 5: Design graders thoughtfully

> **译**：步骤 5：审慎设计评分器

As discussed above, great eval design involves choosing the best graders for the agent and the tasks. We recommend choosing deterministic graders where possible, LLM graders where necessary or for additional flexibility, and using human graders judiciously for additional validation.

> **译**：如上所述，出色的评估设计需要在智能体和任务的最佳评分器之间做出选择。我们建议在可能的情况下选择确定性评分器，在必要时或为了获得额外灵活性时选择 LLM 评分器，并明智地使用人工评分器来进行额外的验证。

There is a common instinct to check that agents followed very specific steps like a sequence of tool calls in the right order. We’ve found this approach too rigid and results in overly brittle tests, as agents regularly find valid approaches that eval designers didn’t anticipate. So as not to unnecessarily punish creativity, it’s often better to grade what the agent produced, not the path it took.

> **译**：人们有一种普遍的直觉，即检查智能体是否遵循了非常具体的步骤，例如按正确顺序执行的一系列工具调用。我们发现这种方法过于死板，会导致测试过于脆弱，因为智能体经常能找到评估设计者未曾预料到的有效方法。为了不不必要地惩罚创造力，通常最好去评估智能体产出了什么，而不是它走过的路径。

For tasks with multiple components, build in partial credit. A support agent that correctly identifies the problem and verifies the customer but fails to process a refund is meaningfully better than one that fails immediately. It’s important to represent this continuum of success in results.

> **译**：对于包含多个组件的任务，应构建部分得分机制。一个能够正确识别问题并验证客户身份，但未能处理退款的客服智能体，明显要优于立即失败的客服智能体。在结果中体现这种成功程度的连续性非常重要。

Model grading often takes careful iteration to validate accuracy. LLM-as-judge graders should be closely calibrated with human experts to gain confidence that there is little divergence between the human grading and model grading. To avoid hallucinations, give the LLM a way out, like providing an instruction to return “Unknown” when it doesn’t have enough information. It can also help to create clear, structured rubrics to grade each dimension of a task, and then grade each dimension with an isolated LLM-as-judge rather than using one to grade all dimensions. Once the system is robust, it’s sufficient to use human review only occasionally.

> **译**：模型评分通常需要仔细的迭代来验证准确性。应当将 LLM-as-judge（大模型作为裁判）评分器与人类专家进行密切校准，以确保人类评分与模型评分之间几乎没有分歧。为了避免幻觉，应给 LLM 提供一条退路，例如在没有足够信息时返回“未知”的指令。创建清晰、结构化的评分标准（rubric）来评估任务的每个维度，然后用隔离的 LLM-as-judge 对每个维度进行评估，而不是用一个裁判评估所有维度，这也大有帮助。一旦系统变得稳健，偶尔使用人工审核就足够了。

Some evaluations have subtle failure modes that result in low scores even with good agent performance, as the agent fails to solve tasks due to grading bugs, agent harness constraints, or ambiguity. Even sophisticated teams can miss these issues. For example, Opus 4.5 initially scored 42% on CORE-Bench, until an Anthropic researcher found multiple issues: rigid grading that penalized “96.12” when expecting “96.124991…”, ambiguous task specs, and stochastic tasks that were impossible to reproduce exactly. After fixing bugs and using a less constrained scaffold, Opus 4.5’s score jumped to 95%. Similarly, METR discovered several misconfigured tasks in their time horizon benchmark that asked agents to optimize to a stated score threshold, but the grading required exceeding that threshold. This penalized models like Claude for following the instructions, while models that ignored the stated goal received better scores. Carefully double-checking tasks and graders can help avoid these problems.

> **译**：有些评估存在微妙的失败模式，即使智能体表现良好，也会导致低分，因为智能体由于评分漏洞、智能体框架（harness）限制或模棱两可而未能解决任务。即使是经验丰富的团队也会忽视这些问题。例如，Opus 4.5 在 CORE-Bench 上的初始得分为 42%，直到一位 Anthropic 研究人员发现了多个问题：期望得到“96.124991……”却对“96.12”进行扣分的严格评分、模棱两可的任务规范，以及无法完全重现的随机任务。在修复了漏洞并使用约束较少的脚手架后，Opus 4.5 的得分跃升至 95%。同样，METR 在其时间范围基准测试中发现了几个配置错误的任务，这些任务要求智能体优化到指定的得分阈值，但评分却要求超过该阈值。这惩罚了像 Claude 这样遵循指令的模型，而忽略指定目标的模型则获得了更好的分数。仔细双重检查任务和评分器有助于避免这些问题。

Make your graders resistant to bypasses or hacks. The agent shouldn’t be able to easily “cheat” the eval. Tasks and graders should be designed so that passing genuinely requires solving the problem rather than exploiting unintended loopholes.

> **译**：让你的评分器能够抵御绕过或破解。智能体不应该轻易地“作弊”评估。设计任务和评分器的目的应当是，通过测试必须真正解决问题，而不是利用意料之外的漏洞。

### Maintain and use the eval long-term

Step 6: Check the transcripts

> **译**：步骤 6：检查运行记录（Transcripts）

You won't know if your graders are working well unless you read the transcripts and grades from many trials. At Anthropic, we invested in tooling for viewing eval transcripts and we regularly take the time to read them. When a task fails, the transcript tells you whether the agent made a genuine mistake or whether your graders rejected a valid solution. It also often surfaces key details about agent and eval behavior.

> **译**：除非你阅读了多次试验的运行记录（transcript）和评分，否则你无法得知评分器是否运行良好。在 Anthropic，我们投入资金开发用于查看评估运行记录的工具，并且我们会定期花时间阅读它们。当任务失败时，运行记录会告诉你究竟是智能体犯了真正的错误，还是你的评分器拒绝了一个有效的解决方案。它还经常浮现出关于智能体和评估行为的关键细节。

Failures should seem fair: it’s clear what the agent got wrong and why. When scores don’t climb, we need confidence that it’s due to agent performance and not the eval. Reading transcripts is how you verify that your eval is measuring what actually matters, and is a critical skill for agent development.

> **译**：失败应该看起来是公平的：智能体究竟哪里错了以及原因是什么，应该是一目了然的。当分数无法提升时，我们需要确信这是由于智能体性能而非评估本身引起的。阅读运行记录是验证你的评估是否在衡量真正重要的事情的方法，也是智能体开发的一项关键技能。

Step 7: Monitor for capability eval saturation

> **译**：步骤 7：监控能力评估饱和度

An eval at 100% tracks regressions but provides no signal for improvement. Eval saturation occurs when an agent passes all of the solvable tasks, leaving no room for improvement. For instance, SWE-Bench Verified scores started at 30% this year, and frontier models are now nearing saturation at >80%. As evals approach saturation, progress will also slow, as only the most difficult tasks remain. This can make results deceptive, as large capability improvements appear as small increases in scores. For example, the code review startup Qodo was initially unimpressed by Opus 4.5 because their one-shot coding evals didn’t capture the gains on longer, more complex tasks. In response, they developed a new agentic eval framework, providing a much clearer picture of progress.

> **译**：一个达到 100% 的评估可以追踪性能退化（regressions），但无法为改进提供任何信号。当智能体通过了所有可解的任务、不留任何改进空间时，就会发生评估饱和。例如，SWE-Bench Verified 的得分今年从 30% 开始，而前沿模型目前在 >80% 处接近饱和。随着评估接近饱和，进展也将放慢，因为只剩下最困难的任务。这可能会使结果产生欺骗性，因为巨大的能力提升在分数上只体现为微小的增长。例如，代码审查初创公司 Qodo 最初对 Opus 4.5 印象不深，因为他们的单次（one-shot）编码评估没有捕捉到模型在更长、更复杂的任务上的收益。为此，他们开发了一个新的智能体评估框架，从而更清晰地展现了进展。

As a rule, we do not take eval scores at face value until someone digs into the details of the eval and reads some transcripts. If grading is unfair, tasks are ambiguous, valid solutions are penalized, or the harness constrains the model, the eval should be revised. 

> **译**：作为一项规则，在有人深入了解评估细节并阅读了一些运行记录之前，我们不会从表面上接受评估分数。如果评分不公平、任务模棱两可、有效解决方案受到惩罚，或者框架限制了模型，就应当对评估进行修正。

Step 8: Keep evaluation suites healthy long-term through open contribution and maintenance

> **译**：步骤 8：通过开放贡献和维护，长期保持评估套件的健康

An eval suite is a living artifact that needs ongoing attention and clear ownership to remain useful.

> **译**：评估套件是一个活的产物，需要持续的关注和清晰的所有权才能保持实用性。

At Anthropic, we experimented with various approaches to eval maintenance. What proved most effective was establishing dedicated evals teams to own the core infrastructure, while domain experts and product teams contribute most eval tasksand run the evaluations themselves.

> **译**：在 Anthropic，我们尝试了各种评估维护方法。事实证明最有效的方法是：建立专门的评估团队来拥有核心基础设施，而领域专家和产品团队则贡献大部分评估任务并自己运行评估。

For AI product teams, owning and iterating on evaluations should be as routine as maintaining unit tests. Teams can waste weeks on AI features that “work” in early testing but fail to meet unstated expectations that a well-designed eval would have surfaced early. Defining eval tasks is one of the best ways to stress-test whether the product requirements are concrete enough to start building.

> **译**：对于 AI 产品团队来说，拥有和迭代评估应该像维护单元测试一样常规。团队可能会在 AI 功能上浪费数周时间，这些功能在早期测试中“有效”，但未能满足精心设计的评估本应在早期发现的未言明期望。定义评估任务是压力测试产品需求是否足够具体以开始构建的最佳方法之一。

We recommend practicing eval-driven development: build evals to define planned capabilities before agents can fulfill them, then iterate until the agent performs well. Internally, we often build features that work “well enough” today but are bets on what models can do in a few months. Capability evals that start at a low pass rate make this visible. When a new model drops, running the suite quickly reveals which bets paid off.

> **译**：我们建议践行评估驱动开发（eval-driven development）：在智能体能够实现之前，通过构建评估来定义计划中的能力，然后不断迭代，直到智能体表现良好。在内部，我们经常构建一些在今天“足够好”的功能，但它们是对几个月后模型能够做到什么程度的押注。从低通过率开始的能力评估使这一点变得清晰。当新模型发布时，运行评估套件会迅速揭示哪些押注得到了回报。

The people closest to product requirements and users are best positioned to define success. With current model capabilities, product managers, customer success managers, or salespeople can use Claude Code to contribute an eval task as a PR—let them! Or, even better, actively enable them.

> **译**：最贴近产品需求和用户的人，最适合定义成功。凭借当前模型的各项能力，产品经理、客户成功经理或销售人员可以使用 Claude Code 通过 PR 贡献评估任务——让他们这么做！或者更好的是，积极地赋能他们。

The process of creating an effective evaluation.

> **译**：创建有效评估的过程。

## How evals fit with other methods for a holistic understanding of agents

Automated evaluations can be run against an agent in thousands of tasks without deploying to production or affecting real users. But this is just one of many ways to understand agent performance. A complete picture includes production monitoring, user feedback, A/B testing, manual transcript review, and systematic human evaluation.

> **译**：可以在数千个任务中针对智能体运行自动化评估，而无需部署到生产环境或影响真实用户。但这只是了解智能体性能的众多方法之一。完整的画面包括生产监控、用户反馈、A/B 测试、人工对话记录审查以及系统化的人工评估。

## An overview of approaches for understanding AI agent performance

Method

Pros

Cons

Automated evals

> **译**：自动化评估

Running tests programmatically without real users

> **译**：在没有真实用户的情况下以编程方式运行测试

- Faster iteration
- Fully reproducible
- No user impact
- Can run on every commit
- Tests scenarios at scale without requiring a prod deployment
- Requires more up-front investment to build
- Requires ongoing maintenance as product and model evolves to avoid drift
- Can create false confidence if it doesn’t match real usage patterns

Production monitoring

> **译**：生产监控

Tracking metrics and errors in live systems

> **译**：追踪线上系统中的指标和错误

- Reveals real user behavior at scale
- Catches issues that synthetic evals miss
- Provides ground truth on how agents actually perform
- Reactive; problems reach users before you know about them
- Signals can be noisy
- Requires investment in instrumentation
- Lacks ground truth for grading

A/B testing

Comparing variants with real user traffic

> **译**：使用真实用户流量对比不同变体

- Measures actual user outcomes (retention, task completion)
- Controls for confounds
- Scalable and systematic
- Slow; days or weeks to reach significance and requires sufficient traffic
- Only tests changes you deploy
- Less signal on the underlying “why” for changes in metrics without being able to thoroughly review the transcripts

User feedback

> **译**：用户反馈

Explicit signals like thumbs-down or bug reports

> **译**：诸如踩（Thumbs-down）或错误报告等显式信号

- Surfaces problems you didn't anticipate
- Comes with real examples from actual human users
- The feedback often correlates with product goals
- Sparse and self-selected
- Skews toward severe issues
- Users rarely explain why something failed
- Not automated
- Relying primarily on users to catch issues can have negative user impact

Manual transcript review

> **译**：人工对话记录审查

Humans reading through agent conversations

> **译**：由人类通读智能体的对话内容

- Builds intuition for failure modes
- Catches subtle quality issues automated checks miss
- Helps calibrate what "good" looks like and grasp details
- Time-intensive
- Doesn't scale
- Coverage is inconsistent
- Reviewer fatigue or different reviewers can affect the signal quality
- Typically only gives qualitative signal rather than clear quantitative grading

Systematic human studies

> **译**：系统化的人工研究

Structured grading of agent outputs by trained raters

> **译**：由经过培训的评分员对智能体输出进行结构化打分

- Gold-standard quality judgements from multiple human raters
- Handles subjective or ambiguous tasks
- Provides signal for improving model-based graders
- Relatively expensive and slow turnaround
- Hard to run frequently
- Inter-rater disagreement requires reconciliation
- Complex domains (legal, finance, healthcare) require human experts to conduct studies

These methods map to different stages of agent development. Automated evals are especially useful pre-launch and in CI/CD, running on each agent change and model upgrade as the first line of defense against quality problems. Production monitoring kicks in post-launch to detect distribution drift and unanticipated real-world failures. A/B testing validates significant changes once you have sufficient traffic. User feedback and transcript review are ongoing practices to fill the gaps: triage feedback constantly, sample transcripts to read weekly, and dig deeper as needed. Reserve systematic human studies for calibrating LLM graders or evaluating subjective outputs where human consensus serves as the reference standard.

> **译**：这些方法对应于智能体开发的各个不同阶段。自动化评估在上线前以及 CI/CD 流程中尤其有用，每次智能体发生更改和模型升级时都会运行，作为应对质量问题的第一道防线。生产监控则在上线后启动，用于检测分布漂移和未预料到的现实世界故障。一旦拥有充足的流量，A/B 测试便可用于验证重大变更。用户反馈和对话记录审查是用于填补空白的日常持续实践：不断对反馈进行分诊，每周抽样阅读对话记录，并在需要时进行深入挖掘。应将系统化的人工研究保留用于校准 LLM 评分员，或评估那些以人类共识作为参考标准的主观输出。

Like the Swiss Cheese Model from safety engineering, no single evaluation layer catches every issue. With multiple methods combined, failures that slip through one layer are caught by another.

> **译**：正如安全工程中的瑞士奶酪模型一样，没有任何单一的评估层能够捕获所有问题。通过将多种方法结合起来，在一个评估层漏掉的故障会被另一个评估层捕获。

The most effective teams combine these methods: automated evals for fast iteration, production monitoring for ground truth, and periodic human review for calibration.

> **译**：最高效的团队会将这些方法结合起来：用自动化评估实现快速迭代，用生产监控获取真实基准（Ground truth），并通过定期的人工审查进行校准。

## Conclusion

Teams without evals get bogged down in reactive loops—fixing one failure, creating another, unable to distinguish real regressions from noise. Teams that invest early find the opposite: development accelerates as failures become test cases, test cases prevent regressions, and metrics replace guesswork. Evals give the whole team a clear hill to climb, turning “the agent feels worse” into something actionable. The value compounds, but only if you treat evals as a core component, not an afterthought.

> **译**：没有评估机制的团队往往会陷入反应式的循环中——修复了一个故障，又创造了另一个故障，无法区分真正的回归与噪声。尽早进行投资的团队则会发现截然相反的情况：随着故障变成测试用例、测试用例防止了回归、指标取代了凭感觉盲猜，开发速度反而加快了。评估为整个团队提供了一个清晰的攀登目标，将“这个智能体感觉变差了”转化为了可操作的具体事项。这种价值会产生复利，但前提是必须将评估视为核心组件，而不是事后才想到的附加项。

The patterns vary by agent type, but the fundamentals described here are constant. Start early and don’t wait for the perfect suite. Source realistic tasks from the failures you see. Define unambiguous, robust success criteria. Design graders thoughtfully and combine multiple types. Make sure the problems are hard enough for the model. Iterate on the evaluations to improve their signal-to-noise ratio. Read the transcripts!

> **译**：各种模式会因智能体类型而异，但这里描述的基本原则是不变的。尽早开始，不要等待完美的测试套件。从你看到的故障中挖掘现实的任务。定义清晰、鲁棒的成功标准。深思熟虑地设计评分员并组合多种类型。确保问题对模型而言足够困难。不断迭代评估以提高其信噪比。一定要阅读对话记录！

AI agent evaluation is still a nascent, fast-evolving field. As agents take on longer tasks, collaborate in multi-agent systems, and handle increasingly subjective work, we will need to adapt our techniques. We’ll keep sharing best practices as we learn more.

> **译**：AI 智能体评估仍然是一个新兴且快速发展的领域。随着智能体承担更长期的任务、在多智能体系统中进行协作并处理日益主观的工作，我们需要不断调整技术。随着了解的深入，我们将继续分享最佳实践。

## Appendix: Eval frameworks

Several open-source and commercial frameworks can help teams implement agent evaluations without building infrastructure from scratch. The right choice depends on your agent type, existing stack, and whether you need offline evaluation, production observability, or both.

> **译**：一些开源和商业框架可以帮助团队在无需从头构建基础设施的情况下实施智能体评估。正确的选择取决于你的智能体类型、现有技术栈以及你是需要离线评估、生产可观测性还是两者兼需。

Harbor is designed for running agents in containerized environments, with infrastructure for running trials at scale across cloud providers and a standardized format for defining tasks and graders. Popular benchmarks like Terminal-Bench 2.0 ship through the Harbor registry, making it easy to run established benchmarks along with custom eval suites.

> **译**：Harbor 旨在运行容器化环境中的智能体，拥有跨云厂商大规模运行试验的基础设施以及用于定义任务和评分员的标准化格式。诸如 Terminal-Bench 2.0 等热门基准测试通过 Harbor 注册表发布，从而使运行既定基准测试和自定义评估套件变得轻而易举。

Braintrust is a platform that combines offline evaluation with production observability and experiment tracking—useful for teams that need to both iterate during development and monitor quality in production. Its `autoevals` library includes pre-built scorers for factuality, relevance, and other common dimensions.

> **译**：Braintrust 是一个将离线评估与生产可观测性以及实验追踪相结合的平台——对于需要在开发过程中进行迭代并在生产环境中监控质量的团队非常有用。其 `autoevals` 库包含用于事实准确性、相关性及其他常见维度的预构建评分器。

LangSmith offers tracing, offline and online evaluations, and dataset management with tight integration into the LangChain ecosystem. Langfuse provides similar capabilities as a self-hosted open-source alternative for teams with data residency requirements.

> **译**：LangSmith 提供追踪、离线与在线评估以及数据集管理功能，并与 LangChain 生态系统紧密集成。对于有数据驻留（Data residency）需求的团队，Langfuse 提供了类似的自托管开源替代方案。

Arize offers Phoenix, an open-source platform for LLM tracing, debugging, and offline or online evaluations, and AX, a SaaS offering that extends Phoenix for scale, optimization and monitoring.

> **译**：Arize 提供了 Phoenix（一个用于 LLM 追踪、调试以及离线或在线评估的开源平台）以及 AX（一个将 Phoenix 扩展至更大规模、支持优化和监控的 SaaS 产品）。

Many teams combine multiple tools, roll their own eval framework, or just use simple evaluation scripts as a starting point. We find that while frameworks can be a valuable way to accelerate progress and standardize, they’re only as good as the eval tasks you run through them. It’s often best to quickly pick a framework that fits your workflow, then invest your energy in the evals themselves by iterating on high-quality test cases and graders.

> **译**：许多团队会组合使用多种工具、自行搭建评估框架，或者仅仅将简单的评估脚本作为起点。我们发现，虽然框架可以成为加速进展和实现标准化的宝贵方式，但它们的优劣完全取决于你通过它们运行的评估任务。通常最好的做法是：迅速选择一个适合你工作流的框架，然后将精力投入到评估本身，通过迭代高质量的测试用例和评分器来不断优化。

## Acknowledgments

Written by Mikaela Grace, Jeremy Hadfield, Rodrigo Olivares, and Jiri De Jonghe. We're also grateful to David Hershey, Gian Segato, Mike Merrill, Alex Shaw, Nicholas Carlini, Ethan Dixon, Pedram Navid, Jake Eaton, Alyssa Baum, Lina Tawfik, Karen Zhou, Alexander Bricken, Sam Kennedy, Robert Ying, and others for their contributions. Special thanks to the customers and partners we have learned from through collaborating on evals, including iGent, Cognition, Bolt, Sierra, Vals.ai, Macroscope, PromptLayer, Stripe, Shopify, the Terminal Bench team, and more. This work reflects the collective efforts of several teams who helped develop the practice of evaluations at Anthropic.

> **译**：本文由 Mikaela Grace、Jeremy Hadfield、Rodrigo Olivares 和 Jiri De Jonghe 撰写。同时，我们也对 David Hershey、Gian Segato、Mike Merrill、Alex Shaw、Nicholas Carlini、Ethan Dixon、Pedram Navid、Jake Eaton、Alyssa Baum、Lina Tawfik、Karen Zhou、Alexander Bricken、Sam Kennedy、Robert Ying 及其他人员的贡献表示感谢。特别感谢在评估合作中给予我们启发并让我们受益匪浅的客户和合作伙伴，包括 iGent、Cognition、Bolt、Sierra、Vals.ai、Macroscope、PromptLayer、Stripe、Shopify、Terminal Bench 团队等。这项工作凝聚了协助 Anthropic 发展评估实践的多个团队的集体努力。
