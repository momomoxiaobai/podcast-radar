# Towards Self-Driving Codebases (Cursor Engineering) · 原文全文

> **来源说明**：源自官方原文全文（https://cursor.com/blog/self-driving-codebases）
>
> **阅读导航**：本页为 100% 完整原始文本（零删减，支持上方关键词检索跳转）。快速把握核心结论请切换 [[tab:digest|精华摘要]]，图文结构化精读请切换 [[tab:transcript|精编全文]]，人物与概念速查见 [[tab:glossary|人物与术语]]。

---

Blog/research

> **译**：博客/研究

We're excited by the reaction to our research on scaling long-running autonomous coding.

> **译**：我们对关于扩展长时间运行的自主编程的研究收到的热烈反响感到十分兴奋。

This work started as internal research to push the limits of the current models. As part of the research, we created a new agent harness to orchestrate many thousands of agents and observe their behavior. By last month, our system was stable enough to run continuously for one week, making the vast majority of the commits to our research project (a web browser). This browser was not intended to be used externally and we expected the code to have imperfections.

> **译**：这项工作最初是一项内部研究，旨在突破当前模型的极限。作为研究的一部分，我们创建了一个新的智能体 Harness，用于编排数千个智能体并观察它们的行为。到上个月，我们的系统已经足够稳定，可以连续运行一周，完成了我们研究项目（一个网络浏览器）绝大多数的提交。这个浏览器并非供外部使用，我们也预期代码会存在不完美之处。

However, even with quirks, the fact that thousands of agents could work together to produce work that was almost entirely runnable without human intervention felt like a milestone worth sharing. Since then, we've continued our research, and we wanted to go more in-depth on how the harness was built.

> **译**：然而，即便存在种种小瑕疵，成千上万个智能体能够协同工作，产出几乎完全无需人工干预即可运行的成果，这依然是一个值得分享的里程碑。自那以后，我们一直在继续这项研究，并希望更深入地探讨该 Harness 是如何构建的。

We're also making part of this research available to try for some users.

> **译**：我们还将向部分用户开放这项研究的一部分供其体验。

## #Background

Our research project started as a personal side project of mine.

> **译**：我们的研究项目最初是我个人的业余项目。

A browser felt like an interesting benchmark. It was complex enough to reveal limitations with frontier models, and there are many different subsystems that needed to work together.

> **译**：开发一个浏览器感觉是一个有趣的基准测试。它的复杂度足以暴露出前沿模型的局限性，并且有许多不同的子系统需要协同工作。

My initial plan was to support rendering web pages without JavaScript support. I started by prompting Opus 4.5, asking it to write a detailed plan for building a browser engine. I would repeatedly nudge it to "keep going" to see how far it would go on the plan.

> **译**：我最初的计划是支持在没有 JavaScript 支持的情况下渲染网页。我首先向 Opus 4.5 发送提示词，要求它编写一份构建浏览器引擎的详细计划。我不断地催促它“继续”，以看看它能将这个计划推进到什么程度。

This failed quickly. The model lost track of what it was doing, frequently stopped to proclaim success despite being far from it, and got stuck on complex implementation details. But it showed signs of deep knowledge and intelligence. It could write good code in small pieces.

> **译**：这很快就失败了。模型迷失了方向，经常在距离目标还很远的时候就停下来宣称成功，并且在复杂的实现细节上卡住了。但它展现出了深厚的知识和智能迹象。它能够编写出很好的小型代码片段。

The core issue was that the browser was too overwhelming of a task and needed to be broken down into subtasks. Next, I had the agent plan out a dependency graph of major work that agents could take up in parallel. Agents were manually spawned for tasks and nudged when they stopped. This increased the throughput, but the results weren't much better. Agents couldn't communicate with each other or provide feedback on the project as a whole. The system needed to be more dynamic.

> **译**：核心问题在于，浏览器的任务过于庞大，必须将其拆分为子任务。接下来，我让智能体规划出一个主要工作流的依赖图，以便智能体可以并行承担任务。我们为各项任务手动生成智能体，并在它们停止时进行催促。这提高了吞吐量，但结果并没有好多少。智能体之间无法沟通，也无法对整个项目提供反馈。系统需要变得更加动态。

Meanwhile, GPT-5.1 (and later GPT-5.2) began showing better results for their ability to follow instructions precisely. This seemed like a good fit for long-running agents, so we updated our harness to use OpenAI models based on these experiments.

> **译**：与此同时，GPT-5.1（以及后来的 GPT-5.2）在精确遵循指令的能力上开始展现出更好的结果。这似乎非常适合长时间运行的智能体，因此我们根据这些实验更新了我们的 Harness，开始使用 OpenAI 的模型。

At this point, the harness could build a simple version of the web browser without JavaScript, but building a complete browser engine with one agent would be prohibitively slow.

> **译**：此时，该 Harness 可以在没有 JavaScript 的情况下构建出一个简单的网页浏览器版本，但仅靠一个智能体构建一个完整的浏览器引擎速度会慢得令人无法接受。

This started our next round of research. Could we spend 10x more on compute to get 10x more meaningful throughput?

> **译**：这开启了我们的下一轮研究。我们能否投入 10 倍的算力来获得 10 倍的有意义吞吐量？

## #From single to multi-agent

We started a new repository with a simple Rust-based harness.

> **译**：我们启动了一个新仓库，其中包含一个基于 Rust 的简单 Harness。

Rather than dealing with the complexity of distributed systems, we instead ran the harness on a single large Linux VM (Virtual Machine) with lots of resources. To control the harness, we would SSH into the VM and use a simple terminal interface.

> **译**：为了避免处理分布式系统的复杂性，我们改为在单个资源丰富的超大型 Linux 虚拟机（VM）上运行该 Harness。为了控制该 Harness，我们会通过 SSH 连入虚拟机，并使用一个简单的终端界面。

We spent more time up front on proper observability into the system. We logged all agent messages, system actions, and command outputs, with timestamps so we could analyze and replay sessions. This was not only helpful for us to manually review, but also for piping back into Cursor to sift through large amounts of data and quickly find patterns.

> **译**：我们在前期投入了更多时间来建立对系统的完善可观测性。我们记录了所有的智能体消息、系统操作和命令输出，并带有时间戳，以便我们能够分析和重放会话。这不仅有助于我们进行人工审查，还有助于将其回传给 Cursor，以便从大量数据中进行筛选并快速发现模式。

### #Self-coordination

Our first multi-agent idea was the most simple: have agents with equal roles use a shared state file to see what others are working on, decide what to work on, and update the file.

> **译**：我们最初的多智能体构想最为简单：让担任同等角色的智能体使用一个共享状态文件来查看其他人正在做什么、决定做什么，并更新该文件。

We would be the least prescriptive about what to do and instead let the agents figure out how to self-coordinate. This failed quickly.

> **译**：我们对该做什么采取最不加干涉的态度，而是让智能体自己弄清楚如何进行自我协调。这很快就失败了。

The coordination file quickly created more problems. Agents held locks for too long, forgot to release them, tried to lock or unlock when it was illegal to, and in general didn't understand the significance of holding a lock on the coordination file. Locking is easy to get wrong and narrowly correct, and more prompting didn't help.

> **译**：这个协调文件很快带来了更多问题。智能体持有锁的时间过长、忘记释放锁、在非法的时机尝试加锁或解锁，总体上无法理解在协调文件上持锁的重要性。加锁很容易出错且仅在狭窄范围内正确，更多的提示也无济于事。

Locking also caused too much contention. 20 agents would slow to the throughput of 1-3 with most time spent waiting on locks. We tried giving agents a tool to explicitly wait on another agent's work, but they rarely used it. We also tried a lockless optimistic concurrency control approach, which reduced overhead but didn't eliminate confusion.

> **译**：加锁还导致了过多的争用。20 个智能体的吞吐量会下降到相当于 1-3 个智能体的水平，大部分时间都花在等待锁上。我们尝试给智能体一个显式等待另一个智能体工作的工具，但它们很少使用。我们还尝试了一种无锁的乐观并发控制方法，这减少了开销，但并没有消除混乱。

The lack of structure between agents meant no single agent took on big, complex tasks. They avoided contention and conflict, opting for smaller and safer changes versus taking responsibility for the project as a whole.

> **译**：智能体之间缺乏结构意味着没有任何单一智能体承担宏大而复杂的任务。它们避开争用和冲突，选择更小、更安全的改动，而不是对整个项目的成败负责。

## #Adding structure and roles

Next, we separated roles to gives the agents ownership and accountability:

> **译**：接下来，我们对角色进行了划分，以赋予智能体所有权和问责制：

A planner would first lay out the exact approach and deliverables to make progress toward the user's instructions. This would be handed to an executor, who became the sole lead agent responsible for ensuring the plan was achieved completely. The executor could spawn tasks for workers, which provided linear scaling and throughput.

> **译**：规划者首先会列出实现用户指令的具体方法和交付成果。这些内容会交给执行者，执行者成为唯一的领头智能体，负责确保彻底达成计划。执行者可以为工作者生成任务，从而提供线性的扩展和吞吐量。

For continued movement and accountability, an independent judge ran after the executor finished to determine whether it completed and whether another iteration should run. This resolved many coordination issues. Having a single role dedicated to owning and overseeing execution allowed workers to focus narrowly on their task while the overall system still delivered.

> **译**：为了保持持续的进展和问责制，执行者完成后会运行一个独立的评判者，来判断其是否完成以及是否应该运行另一轮迭代。这解决了许多协调问题。设立一个专门负责所有权和监督执行的角色，可以让工作者专注于其狭窄的任务，同时整个系统仍能交付成果。

### #Observing and hill-climbing

Landing on this design required close observation of the system.

> **译**：要确定这一设计，需要对系统进行密切观察。

If there was a major problem, it would tend to occur repeatedly and across many agents and tool calls. For example, we noticed there was too much contention because many agents were running git restore at once. We used Cursor to analyze logs and compare them against our prompts to understand why behavior didn't match expectations.

> **译**：如果出现重大问题，它往往会反复发生，并波及许多智能体和工具调用。例如，我们注意到由于许多智能体同时运行 `git restore`，导致争用过多。我们使用 Cursor 分析日志，并将其与我们的提示词进行对比，以了解为什么行为不符合预期。

Ultimately, we found this system to be bottlenecked by the slowest worker. It was too rigid.

> **译**：最终，我们发现该系统的瓶颈在于最慢的工作者。它太僵化了。

Doing all planning upfront also made it hard for the system to dynamically readjust as new issues were discovered. Some agents would end up going in counterproductive directions, unable to self-correct until the next iteration of the loop.

> **译**：在前期完成所有规划，也使得系统在发现新问题时难以动态调整。一些智能体最终会走向适得其反的方向，在下一轮循环迭代之前无法进行自我修正。

## #Continuous executor

The next version removed the independent planner.

> **译**：下一个版本移除了独立的规划者。

The executor could now also plan how to deliver the goal in addition to spawning tasks. Since it was the sole agent, it didn't need to write a plan anywhere, stick to one static unchanging plan, or rigidly wait for all workers.

> **译**：现在，执行者除了生成任务外，还可以规划如何实现目标。由于它是唯一的智能体，它不需要在任何地方编写计划、死守一个一成不变的计划，也不需要死板地等待所有工作者。

### #Ensuring freshness

To ensure agents across all roles wouldn't drift over long periods of time, we introduced freshness mechanisms:

> **译**：为了确保所有角色的智能体在长时间运行中不会出现偏移，我们引入了新鲜度机制：

- A scratchpad.md should be frequently rewritten versus being appended to.
- Individual agents should automatically summarize when reaching context limits.
- We added self-reflection and alignment reminders to the system prompts.
- Agents were encouraged to pivot and challenge assumptions at any time.

The system was now highly dynamic and flexible: it could proactively explore code, reconsider decisions, manage workers, interleave tasks, and continuously reflect the latest information. We found agents were reasonably good at following instructions to completion, so the judge was removed to keep the system simple.

> **译**：该系统现在变得高度动态且灵活：它能够主动探索代码、重新权衡决策、管理工作者、交织任务，并持续反映最新信息。我们发现智能体在按指令执行至完成方面表现相当不错，因此移除了评审器以保持系统简洁。

### #Pathological behaviors

Despite these improvements, the continuous executor started exhibiting pathological behaviors. It would sleep randomly, stop running agents, do work itself, refuse to plan and spawn more than a few narrowly focused tasks, not properly merge worker changes, and claim premature completion.

> **译**：尽管有了这些改进，持续执行器仍开始表现出病态行为。它会随机休眠、停止运行智能体、自己干活、拒绝规划并催生出大量目标狭隘的任务、无法正确合并工作者更改，并宣称提前完成。

We found it was being given too many roles and objectives simultaneously, including: plan, explore, research, spawn tasks, check on workers, review code, perform edits, merge outputs, and judge if the loop is done. In retrospect, it makes sense it was overwhelmed.

> **译**：我们发现它被同时赋予了太多角色和目标，包括：规划、探索、研究、催生任务、检查工作者、审查代码、执行编辑、合并输出以及判断循环是否结束。回想起来，它被压垮是合乎情理的。

## #The final system design

The final design incorporates all of our learnings:

> **译**：最终的设计融合了我们的所有经验教训：

- A root planner owns the entire scope of the user's instructions. It's responsible for understanding the current state and delivering specific, targeted tasks that would progress toward the goal. It does no coding itself. It's not aware of whether its tasks are being picked up or by whom.
- When a planner feels its scope can be subdivided, it spawns subplanners that fully own the delegated narrow slice, taking full ownership in a similar way but only for that slice. This is recursive.
- Workers pick up tasks and are solely responsible for driving them to completion. They're unaware of the larger system. They don't communicate with any other planners or workers. They work on their own copy of the repo, and when done, they write up a single handoff that the system submits to the planner that requested the task.

Interestingly, this does represent how some software teams operate today.

> **译**：有趣的是，这确实代表了当今某些软件团队的运作方式。

Subplanners increase throughput by rapidly fanning out workers while ensuring the whole system remains fully owned and responsible by an agent. This also helped with large projects and tasks where a single planner would otherwise get overwhelmed and develop tunnel vision.

> **译**：子规划器通过快速分发工作者来提高吞吐量，同时确保整个系统完全由一个智能体拥有并负责。这还有助于处理大型项目和任务，否则单个规划器会不堪重负并产生隧道视野。

The handoff contains not just what was done, but important notes, concerns, deviations, findings, thoughts, and feedback. The planner receives this as a follow-up message. This keeps the system in continuous motion: even if a planner is "done," it continues to receive updates, pulls in the latest repo, and can continue to plan and make subsequent decisions.

> **译**：交接内容不仅包含已完成的工作，还包含重要的注意事项、顾虑、偏差、发现、思考和反馈。规划器作为后续消息接收这些内容。这使系统保持持续运转：即使某个规划器“完成”了，它仍会继续接收更新、拉取最新的代码库，并能够继续进行规划和做出后续决策。

All agents have this mechanism, which allows the system to remain incredibly dynamic and self-converging, propagating information up the chain to owners with increasingly global views, without the overhead of global synchronization or cross-talk.

> **译**：所有智能体都具备这种机制，这使得系统能够保持难以置信的动态性和自收敛性，将信息向上游传播给具有日益全局视野的所有者，而无需全局同步或跨域交流的开销。

### #Removing the integrator

We originally added an integrator for central globally-aware quality control and to remove contention from too many workers trying to push, rebase, resolve conflicts, and merge simultaneously.

> **译**：我们最初添加了一个集成器，用于集中进行具备全局感知的质量控制，并消除众多工作者试图同时推送、变基、解决冲突和合并所带来的竞争。

It quickly became an obvious bottleneck. There were hundreds of workers and one gate (i.e. "red tape") that all work must pass through. We tried prompt changes, but ultimately decided it was unnecessarily and could be removed to simplify the system.

> **译**：它很快成了一个明显的瓶颈。有数百个工作者和一个所有工作都必须通过的关卡（即“繁文缛节”）。我们尝试过修改提示词，但最终认为这是不必要的，可以将其移除以简化系统。

## #Throughput and tradeoffs

The system peaked at ~1,000 commits per hour across 10M tool calls over a period of one week. Once the system started, it didn't require any intervention from us.

> **译**：在一周的时间内，系统在 1000 万次调用峰值下达到了约每小时 1000 个提交的吞吐量。系统一旦启动，就不需要我们进行任何人工干预。

There were intentional tradeoffs to achieve this throughput.

> **译**：为了实现这一吞吐量，我们做出了故意的权衡。

### #Commit correctness

When we required 100% correctness before every single commit, it caused major serialization and slowdowns of effective throughput. Even a single small error, like an API change or typo, would cause the whole system to grind to a halt. Workers would go outside their scope and start fixing irrelevant things. Many agents would pile on and trample each other trying to fix the same issue.

> **译**：当我们要求在每一次提交前必须达到 100% 的正确性时，它导致了严重的序列化和有效吞吐量的下降。哪怕是一个很小的错误（如 API 更改或拼写错误），也会导致整个系统陷入停顿。工作者会超出其范围并开始修复不相关的事情。许多智能体会蜂拥而至，为了修复同一个问题而互相踩踏。

This behavior wasn't helpful or necessary. Allowing some slack means agents can trust that other issues will get fixed by fellow agents soon, which is true since the system has effective ownership and delegation over the whole codebase. Errors arise then get fixed quickly. The error rate remains small and constant, perhaps rarely completely clean but steady and manageable, not exploding or deteriorating.

> **译**：这种行为既无助也不必要。允许一些松弛意味着智能体可以信任其他问题很快会由同伴智能体修复，事实确实如此，因为系统对整个代码库具有有效的拥有权和委托权。错误出现后会很快得到修复。错误率保持在较小且恒定的水平，也许很少能完全干净，但却稳定且可控，既不会爆炸性增长也不会恶化。

This may indicate that the ideal efficient system accepts some error rate, but a final "green" branch is needed where an agent regularly takes snapshots and does a quick fixup pass before release.

> **译**：这可能表明，理想的高效系统接受一定的错误率，但同时需要一个最终的“绿色”分支，供智能体定期拍摄快照并在发布前进行快速修复。

### #Synchronization overhead

Sometimes multiple agents touch the same file or refactor the same code. Instead of trying to stamp these out completely or overengineer a solution, we accept some moments of turbulence and let the system naturally converge and settle over a short period of time.

> **译**：有时多个智能体会触及同一文件或重构相同的代码。我们没有试图完全消除这些现象或过度设计解决方案，而是接受一些动荡时刻，让系统在短时间内自然收敛和稳定。

This spends some extra tokens and creates local contention, but keeps the system overall simpler: easier to align models and not overwhelm them, easier to manage and observe, less friction, and better global productivity. It also avoids overly complex approaches.

> **译**：这会消耗一些额外的 Token 并产生局部竞争，但能使系统整体更简单：更容易对齐模型且不会使其不堪重负、更容易管理和观察、摩擦更少，并能带来更好的全局生产力。它还避免了过于复杂的方案。

## #Infrastructure learnings

Each multi-agent run ran on its own large machine with ample system resources, to avoid premature complexity around distributed systems. This was a good fit, as most runs would peak at several hundred agents, which typically saturated but did not overprescribe these machines. This architecture made it easier to observe system metrics, and share and copy state where necessary.

> **译**：每个多智能体运行都在其自己的配备充足系统资源的大型机器上执行，以避免分布式系统带来的过早复杂性。这非常合适，因为大多数运行的峰值在几百个智能体左右，这通常刚好使这些机器饱和，而不会过度超载。这种架构使观察系统指标、在必要时共享和复制状态变得更加容易。

After limiting RAM usage of agents, the disk became the hotspot. Especially with a monolith project, hundreds of agents compiling simultaneously would result in many GB/s reads and writes of build artifacts. This had a significant impact on the overall throughput of the harness, which was an interesting lesson: the project structure, architectural decisions, and developer experience can affect token and commit throughput, simply because working with the codebase (e.g. compilation) dominates time, instead of ideally thinking and coding.

> **译**：在限制了智能体的内存（RAM）使用后，磁盘成了热点。特别是在单体项目中，数百个智能体同时编译会导致每秒数 GB 的构建产物读写。这对 harness 的整体吞吐量产生了重大影响，这是一个有趣的教训：项目结构、架构决策和开发者体验会影响 Token 和提交吞吐量，仅仅是因为与代码库交互（例如编译）占据了主要时间，而不是理想中的思考和编码。

There were also constraints and inefficiencies in the general development environment: things that make sense or aren't significant for a single user workspace, can stick out with hundreds of agents doing the same thing on one machine. One trivial way to solve this is to give each agent its own machine. But there are interesting low-hanging opportunities for large efficiency gains just by rethinking and redesigning some of these primitives and tools.

> **译**：通用开发环境中也存在约束和低效之处：对于单个用户工作空间合乎情理或并不显著的事情，在单台机器上有数百个智能体同时做同一件事时就会格外突显。解决这个问题的最简单方法之一是给每个智能体配备它自己的机器。但只需重新思考和重新设计其中一些原语和工具，就能带来有趣的低垂果实，从而实现巨大的效率提升。

For example, many tools like Git and Cargo use shared locks, largely as a simple concurrency control mechanism. Could bringing well-established mechanisms from concurrent systems like databases make these work just as well in multi-agent systems? All agents have their own copy of the repo, but most files and artifacts are identical; could adding simple copy-on-write and deduplication features, found in more sophisticated production storage systems, bring similar easy wins to a typically "single-user" system without building separate infrastructure?

> **译**：例如，Git 和 Cargo 等许多工具使用共享锁，在很大程度上作为一种简单的并发控制机制。能否将数据库等并发系统中成熟的机制引入进来，使它们在多智能体系统中同样运行良好？所有智能体都有自己的代码库副本，但大多数文件和产物都是相同的；能否在更复杂的生产存储系统中加入简单的写时复制（CoW）和去重功能，在不构建独立基础设施的情况下，为一个典型的“单用户”系统带来同样轻松的胜利？

## #Specifying intent to agents

Instructions given to this multi-agent system were very important.

> **译**：赋予这个多智能体系统的指令非常重要。

Initially, we didn't make them our primary goal, but instead aimed for a stable and effective harness. But the significance of instructions became apparent quickly. We were essentially interacting with a typical coding agent, except with orders of magnitude more time and compute. This amplifies everything, including suboptimal and unclear instructions.

> **译**：最初，我们并没有将其作为首要目标，而是旨在构建一个稳定且高效的 harness。但指令的重要性很快显现出来。我们本质上是在与一个典型的编码智能体交互，只不过拥有数量级更大的时间和计算资源。这放大了所有东西，包括次优且不够清晰的指令。

Spending more time on the initial instructions makes sense. Ultimately, agents are still agents: trained to follow your instructions strictly, go down those paths, not change or override them, even if they're bad.

> **译**：花更多时间在初始指令上是合理的。归根结底，智能体仍然是智能体：它们经过训练，需要严格遵循你的指令，沿着那些路径前进，即使指令很糟糕也不会去更改或覆盖它们。

We wanted to see success in our research projects, so we altered our initial instructions as the project and harness evolved. We were learning how to build a browser alongside learning how to operate this new multi-agent system, and could see poor or underspecified specifications reflected in the quality of the outputs, which was not due to the harness itself. The harness was merely following our instructions exactly.

> **译**：我们希望在研究项目中看到成功，因此随着项目和 harness 的演进，我们修改了初始指令。我们在学习如何构建浏览器的同时学习如何操作这个新的多智能体系统，并且可以看到糟糕或规范不清的规格说明反映在输出质量上，这并非由于 harness 本身。harness 只是精确地执行了我们的指令。

Some examples from the browser project:

> **译**：来自浏览器项目的一些示例：

- Initially, the instructions focused on implementing specs and squashing bugs. Instructions like "spec implementation" were vague enough that agents would go deep into obscure, rarely used features rather than intelligently prioritizing.
- We assumed implicitly that there were performance expectations within user-friendly bounds. But it took explicit instructions and enforced timeouts to force agents to balance performance alongside other goals.
- For complex parts of the system, agents may write code that has memory leaks or causes deadlocks. Humans would notice this, but it wasn't always obvious to agents. Explicit process-based resource management tools were required to allow the system to gracefully recover and be more defensive.

Our first version of the simple browser without JavaScript converged on an architecture that was unfit to evolve into a full browser. This was a failure of the initial specification.

> **译**：我们的第一个不支持 JavaScript 的简单浏览器版本，收敛于一个不适合演进为完整浏览器的架构中。这是初始规格说明的失败。

Similarly, while the agents were told the project was a browser from scratch, they still pulled some dependencies they could've implemented themselves, or used as temporary scaffolding while proper implementation was underway. This was oversight in instructions. A later run explicitly laid out the dependency philosophy and which libraries must not be used, which corrected this.

> **译**：同样，虽然智能体接到的是从头编写一个浏览器的任务，但它们仍然拉取了一些本可以自己实现、或者在正式实现进行中时用作临时脚手架的依赖项。这是指令中的疏漏。后期的运行明确规定了依赖哲学以及哪些库绝对不能使用，从而纠正了这一点。

That later run also did a major restructuring into many self-contained crates, moving away from a monolith. The repo was in a heavily broken state, but the multi-agent system converged toward working code in a few days. This showed the system has strong capability to work collaboratively and intelligently, holding across totally broken states instead of degrading further or getting stuck. This run also spent far less time waiting on compilation, running at multiple times more throughput than previously.

> **译**：那次后期的运行还将代码库进行了重大重构，拆分成了许多独立的独立箱（Crate），摆脱了单一巨石架构。尽管代码库处于严重损坏的状态，但多智能体系统仍在几天内收敛到了能够运行的代码。这表明该系统具有强大的协作和智能工作能力，能够在完全损坏的状态下持续推进，而不会进一步恶化或陷入停滞。这次运行还大大减少了等待编译的时间，吞吐量比以前达到了数倍。

Architecture and instructions matter. Agents have immense engineering skill but will follow instructions to the end, good or bad. Finding the balance between overly narrow metrics and unstructured freedom was tricky, as was knowing what was obvious versus what needed explicit mention.

> **译**：架构和指令至关重要。智能体会展现出极高的工程技能，但无论好坏，它们都会死板地执行指令直到最后。在过于狭隘的指标与无结构的自由之间找到平衡非常棘手，弄清楚哪些是显而易见的、哪些需要明确提及也是如此。

All of this indicates the importance of eliciting, specifying, and understanding intent, which becomes even more significant at this scale. Steerability and observability will be interesting research areas to continue exploring.

> **译**：所有这一切都表明了引导、规范和理解意图的重要性，在这一规模下，这一点变得尤为重要。可控性和可观测性将是未来继续探索的有趣研究领域。

## #Optimizing prompts

Prompting was a significant part of the evolution process.

> **译**：提示词编写是整个演进过程中的重要组成部分。

We found it was better to not instruct for things the model knows how to do, only things it doesn't know (e.g. multi-agent collaboration) or that are specific to the relevant domain (e.g. how to run tests, your deploy pipeline). Treat the model like a brilliant new hire who knows engineering but not your specific codebase and processes.

> **译**：我们发现，最好不要去指导模型本就懂得如何去做的事情，而只应指导它不知道的事情（例如多智能体协作）或特定于相关领域的事情（例如如何运行测试、你们的部署流水线）。对待模型就像对待一位聪明的优秀新员工，他懂工程学，但不熟悉你们特定的代码库和流程。

Constraints are more effective than instructions. "No TODOs, no partial implementations" works better than "remember to finish implementations." Models generally do good things by default. Constraints are defining their boundaries.

> **译**：约束比指令更有效。“不要留TODO，不要有部分实现”比“记住完成实现”更有效。模型默认情况下通常会做好事。约束是在定义它们的边界。

Avoid checkbox mentality for higher-level or deeper tasks. Give detailed instructions about your intent, but remember giving specific things to do tends to make the model focus on achieving those rather than the wider scope. You also implicitly deprioritize unlisted things. Typically, it's better to let the model use its judgment and agency.

> **译**：对于更高层次或更深层次的任务，要避免教条主义的打勾思维。应就你的意图给出详细的指令，但请记住，给出具体要做的往往会促使模型专注于实现这些具体事情，而不是更广泛的范围。你也会隐式地降低未列出事情的优先级。通常，最好让模型发挥其判断力和自主性。

We did find it useful to give concrete numbers and ranges when discussing quantity of scope. Instructions like "generate many tasks" tend to produce a small amount: conservative default, playing it safe, technically still following instructions. "Generate 20-100 tasks" conveys the intent is larger scope, it should be ambitious, and we observed very different wider behavior.

> **译**：我们在探讨范围数量时，确实发现给出具体的数字和范围很有用诸如“生成许多任务”之类的指令往往会产出较少的内容：保守的默认选择、稳妥行事、技术上仍然在遵循指令。而“生成20到100个任务”则传达出意图是更大范围、应当更有雄心，我们也观察到其产生了截然不同的更广泛行为。

## #System design learnings

We established some principles from our research:

> **译**：我们从研究中确立了一些原则：

- The system should be anti-fragile. As we scale the number of agents running simultaneously, we also increase the probability of failure. Our system needs to withstand individual agents failing, allowing others to recover or try alternative approaches.
- Empirical over assumption-driven. We wanted to use data and observation to make adjustments, rather than coming in with assumptions about how it should work based on human organizations or existing system designs.
- Design for throughput explicitly. This meant trading off other aspects of coding, like accepting a small but stable rate of errors that requires a final reconciliation pass, instead of perfectly working code 100% of the time that would dramatically slow down the system.

These systems tend to be elegantly simple when done right, but it wasn't clear which simple approach would work until we explored many different approaches. The current system design has been running with minimal overhead and provides linear scaling of token throughput in a useful manner. No major further iterations have been necessary on the harness.

> **译**：如果方法得当，这些系统往往会表现得优雅而简洁，但在探索了许多不同的方法之前，并不清楚哪种简单的方法能够奏效。目前的系统设计在运行时开销极小，并以有用的方式提供了令牌吞吐量的线性扩展。安全带（Harness）无需再进行任何重大的后续迭代。

## #Conclusion

While taste, judgement, and direction came from humans, AI was a significant force-multiplier for rapidly iterating and exploring this research.

> **译**：虽然品味、判断力和方向来自人类，但人工智能是快速迭代和探索这项研究的强大赋能乘数。

This has some resemblance to the "virtuous" AI loop, where AI is used to develop AI, and as models and agents and harnesses get better, it feeds into itself and accelerates faster and faster. We shape the tools which shape us.

> **译**：这与人工智能的“良性”循环有些相似，即利用人工智能来开发人工智能，随着模型、智能体和安全带变得越来越好，它会形成自我反馈并以越来越快的速度加速。我们塑造工具，工具反过来塑造我们。

There's a poetic resemblance in this research to how some software teams operate today. These models were not explicitly trained in this way, which suggests it's emergent behavior and possibly the correct way of structuring software projects after all.

> **译**：这项研究在诗意上类似于当今某些软件团队的运作方式。这些模型并非以这种方式进行过明确训练，这表明这是一种涌现行为，或许这终究是构建软件项目的正确方式。

We will be continuing to research extremely long-running agents, with our findings informing the future of our product.

> **译**：我们将继续研究超长运行的智能体，我们的研究成果将为我们产品的未来指明方向。
