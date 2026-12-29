# Harness Design for Long-Running Application Development (Anthropic Engineering) · 原文全文（Original Full Text）

> **官方原链接**：[https://www.anthropic.com/engineering/harness-design-long-running-apps](https://www.anthropic.com/engineering/harness-design-long-running-apps)
>
> **说明**：完整保留官方原始文本用于精读核对与检索；中文精华解读见 [[tab:digest|精华摘要]] 与 [[tab:transcript|精编全文]]。

### 01Why naive implementations fall short

# Harness design for long-running application development

PublishedMar 24, 2026

> **译**：发布于 2026年3月24日

TeamEngineering

> **译**：工程团队

Topics
- Agents
- Coding
- Context engineering
- Claude SonnetSee more...

Written by Prithvi Rajasekaran, a member of our Labs team.

> **译**：作者：Prithvi Rajasekaran，我们实验室（Labs）团队成员。

Related articles

> **译**：相关文章

- EngineeringFeb 5, 2026Building a C compiler with a team of parallel ClaudesView more

Over the past several months I’ve been working on two interconnected problems: getting Claude to produce high-quality frontend designs, and getting it to build complete applications without human intervention. This work originated with earlier efforts on our frontend design skill and long-running coding agent harness, where my colleagues and I were able to improve Claude’s performance well above baseline through prompt engineering and harness design—but both eventually hit ceilings.

> **译**：在过去的几个月中，我一直在研究两个相互关联的问题：让 Claude 产出高质量的前端设计，以及让它在没有人类干预的情况下构建完整的应用程序。这项工作源于我们早期在前端设计技能和长周期编码代理框架（harness）方面的探索，我和同事们通过提示词工程和框架设计，将 Claude 的性能提升到了远超基线的水平——但这两者最终都遇到了瓶颈。

To break through, I sought out novel AI engineering approaches that held across two quite different domains, one defined by subjective taste, the other by verifiable correctness and usability. Taking inspiration from Generative Adversarial Networks (GANs), I designed a multi-agent structure with a generator and evaluator agent. Building an evaluator that graded outputs reliably—and with taste—meant first developing a set of criteria that could turn subjective judgments like “is this design good?” into concrete, gradable terms.

> **译**：为了取得突破，我寻找了适用于两个截然不同领域的创新 AI 工程方法，这两个领域一个由主观审美定义，另一个由可验证的正确性与可用性定义。借鉴生成对抗网络（GAN）的启发，我设计了一种包含生成器和评估器代理的多代理结构。要构建一个能够可靠且有品位地给输出打分的评估器，首先需要开发一套评价标准，将诸如“这个设计好不好”之类的主观判断转化为具体的、可打分的术语。

I then applied these techniques to long-running autonomous coding, carrying over two lessons from our earlier harness work: decomposing the build into tractable chunks, and using structured artifacts to hand off context between sessions. The final result was a three-agent architecture—planner, generator, and evaluator—that produced rich full-stack applications over multi-hour autonomous coding sessions.

> **译**：然后，我将这些技术应用到了长周期自主编码中，继承了我们早期框架工作的两项经验：将构建过程分解为易于处理的区块，以及使用结构化构件（artifacts）在会话之间传递上下文。最终的成果是一个三代理架构——规划器、生成器和评估器——它能在数小时的自主编码会话中产出丰富的前端后端全栈应用程序。

## Why naive implementations fall short

We've previously shown that harness design has a substantial impact on the effectiveness of long running agentic coding. In an earlier experiment, we used an initializer agent to decompose a product spec into a task list, and a coding agent that implemented the tasks one feature at a time before handing off artifacts to carry context across sessions. The broader developer community has converged on similar insights, with approaches like the "Ralph Wiggum" method using hooks or scripts to keep agents in continuous iteration cycles.

> **译**：我们此前已经证明，框架设计对长周期代理编码的有效性有着显著的影响。在早期的实验中，我们使用初始化器代理将产品规范分解为任务列表，并由编码代理在将上下文构件传递到后续会话之前，逐个功能地实现这些任务。更广泛的开发者社区也得出了类似的见解，诸如“雷吉·威格姆（Ralph Wiggum）”方法等方案利用钩子（hooks）或脚本让代理保持持续的迭代循环中。

But some problems remained persistent. For more complex tasks, the agent still tends to go off the rails over time. While decomposing this issue, we observed two common failure modes with agents executing these sorts of tasks.

> **译**：但一些问题依然存在。对于更复杂的任务，代理在长时间运行过程中仍然容易偏离轨道。在剖析这一问题时，我们观察到了代理执行此类任务时的两种常见失效模式。

First is that models tend to lose coherence on lengthy tasks as the context window fills (see our post on context engineering). Some models also exhibit "context anxiety," in which they begin wrapping up work prematurely as they approach what they believe is their context limit. Context resets—clearing the context window entirely and starting a fresh agent, combined with a structured handoff that carries the previous agent's state and the next steps—addresses both these issues.

> **译**：首先，随着上下文窗口的填满，模型在处理漫长任务时往往会失去连贯性（参见我们关于上下文工程的文章）。一些模型还会表现出“上下文焦虑”，即在它们认为即将达到上下文极限时，开始仓促收尾工作。上下文重置——完全清除上下文窗口并启动一个全新的代理，结合承载前一个代理状态与后续步骤的结构化交接——解决了这两个问题。

This differs from compaction, where earlier parts of the conversation are summarized in place so the same agent can keep going on a shortened history. While compaction preserves continuity, it doesn't give the agent a clean slate, which means context anxiety can still persist. A reset provides a clean slate, at the cost of the handoff artifact having enough state for the next agent to pick up the work cleanly. In our earlier testing, we found Claude Sonnet 4.5 exhibited context anxiety strongly enough that compaction alone wasn't sufficient to enable strong long task performance, so context resets became essential to the harness design. This solves the core issue, but adds orchestration complexity, token overhead, and latency to each harness run.

> **译**：这不同于压缩（compaction），压缩是在原地总结对话的早期部分，以便同一个代理可以在缩短的历史记录上继续运行。虽然压缩保持了连续性，但它没有给代理提供一个干净的白板，这意味着上下文焦虑可能依然存在。重置提供了一个干净的白板，代价是交接构件必须包含足够的状态，以便下一个代理能够干净利落地接手工作。在我们早期的测试中，我们发现 Claude Sonnet 4.5 表现出的上下文焦虑足够强烈，仅靠压缩不足以实现强大的长任务性能，因此上下文重置成为了框架设计中必不可少的部分。这解决了核心问题，但增加了每个框架运行时的编排复杂度、Token 开销和延迟。

A second issue, which we haven’t previously addressed, is self-evaluation. When asked to evaluate work they've produced, agents tend to respond by confidently praising the work—even when, to a human observer, the quality is obviously mediocre. This problem is particularly pronounced for subjective tasks like design, where there is no binary check equivalent to a verifiable software test. Whether a layout feels polished or generic is a judgment call, and agents reliably skew positive when grading their own work.

> **译**：第二个问题是我们此前尚未解决的：自我评估。当被要求评估自己产生的工作时，代理往往会以充满信心地赞美工作来回应——即使在人类观察者看来，其质量明显是平庸的。这个问题在设计等主观任务中尤为突出，因为没有相当于可验证软件测试的二元检查。布局感觉精致还是平庸是一个判断问题，而代理在对自己工作打分时总是可靠地偏向正面。

However, even on tasks that do have verifiable outcomes, agents still sometimes exhibit poor judgment that impedes their performance while completing the task. Separating the agent doing the work from the agent judging it proves to be a strong lever to address this issue. The separation doesn't immediately eliminate that leniency on its own; the evaluator is still an LLM that is inclined to be generous towards LLM-generated outputs. But tuning a standalone evaluator to be skeptical turns out to be far more tractable than making a generator critical of its own work, and once that external feedback exists, the generator has something concrete to iterate against.

> **译**：然而，即使在确实具有可验证结果的任务上，代理有时仍会表现出不良的判断力，从而阻碍其在完成任务时的表现。事实证明，将执行工作的代理与评判工作的代理分离，是解决这一问题的有力手段。这种分离本身并不能立即消除这种宽容度；评估器仍然是一个倾向于对 LLM 生成的输出表现慷慨的 LLM。但是，将一个独立的评估器调校得更具怀疑精神，远比让生成器对自己的工作保持批判要容易得多，而且一旦有了这种外部反馈，生成器就有了具体迭代的方向。

## Frontend design: making subjective quality gradable

I started by experimenting on frontend design, where the self-evaluation issue was most visible. Absent any intervention, Claude normally gravitates toward safe, predictable layouts that are technically functional but visually unremarkable.

> **译**：我从前端设计的实验开始，自我评估问题在那里最明显。在没有任何干预的情况下，Claude 通常会倾向于安全、可预测的布局，这些布局在技术上能用，但在视觉上毫不出彩。

Two insights shaped the harness I built for frontend design. First, while aesthetics can’t be fully reduced to a score—and individual tastes will always vary—they can be improved with grading criteria that encode design principles and preferences. "Is this design beautiful?" is hard to answer consistently, but "does this follow our principles for good design?" gives Claude something concrete to grade against. Second, by separating frontend generation from frontend grading, we can create a feedback loop that drives the generator toward stronger outputs.

> **译**：两个见解塑造了我为前端设计构建的框架。首先，虽然美学无法完全还原为分数——且个人品味总是因人而异——但可以通过编码设计原则和偏好的评分标准来加以改进。“这个设计漂亮吗？”很难始终如一地回答，但“这是否符合我们对优秀设计的原则？”为 Claude 提供了具体打分的依据。其次，通过将前端生成与前端评分分离，我们可以创建一个反馈循环，推动生成器产出更强的输出。

With this in mind, I wrote four grading criteria that I gave to both the generator and evaluator agents in their prompts:

> **译**：考虑到这一点，我写了四个评分标准，并在提示词中提供给了生成器和评估器代理：

- Design quality: Does the design feel like a coherent whole rather than a collection of parts? Strong work here means the colors, typography, layout, imagery, and other details combine to create a distinct mood and identity.
- Originality: Is there evidence of custom decisions, or is this template layouts, library defaults, and AI-generated patterns? A human designer should recognize deliberate creative choices. Unmodified stock components—or telltale signs of AI generation like purple gradients over white cards—fail here.
- Craft: Technical execution: typography hierarchy, spacing consistency, color harmony, contrast ratios. This is a competence check rather than a creativity check. Most reasonable implementations do fine here by default; failing means broken fundamentals.
- Functionality: Usability independent of aesthetics. Can users understand what the interface does, find primary actions, and complete tasks without guessing?I emphasized design quality and originality over craft and functionality. Claude already scored well on craft and functionality by default, as the required technical competence tended to come naturally to the model. But on design and originality, Claude often produced outputs that were bland at best. The criteria explicitly penalized highly generic “AI slop” patterns, and by weighting design and originality more heavily it pushed the model toward more aesthetic risk-taking.

I calibrated the evaluator using few-shot examples with detailed score breakdowns. This ensured the evaluator’s judgment aligned with my preferences, and reduced score drift across iterations.

> **译**：我使用带有详细分数拆解的少样本（few-shot）示例对评估器进行了校准。这确保了评估器的判断与我的偏好保持一致，并减少了迭代过程中的分数漂移。

I built the loop on the Claude Agent SDK, which kept the orchestration straightforward. A generator agent first created an HTML/CSS/JS frontend based on a user prompt. I gave the evaluator the Playwright MCP, which let it interact with the live page directly before scoring each criterion and writing a detailed critique. In practice, the evaluator would navigate the page on its own, screenshotting and carefully studying the implementation before producing its assessment. That feedback flowed back to the generator as input for the next iteration. I ran 5 to 15 iterations per generation, with each iteration typically pushing the generator in a more distinctive direction as it responded to the evaluator's critique. Because the evaluator was actively navigating the page rather than scoring a static screenshot, each cycle took real wall-clock time. Full runs stretched up to four hours. I also instructed the generator to make a strategic decision after each evaluation: refine the current direction if scores were trending well, or pivot to an entirely different aesthetic if the approach wasn't working.

> **译**：我基于 Claude Agent SDK 构建了这个循环，这使得编排保持直观。生成器代理首先根据用户提示创建一个 HTML/CSS/JS 前端。我为评估器提供了 Playwright MCP，这让它能够在对每个标准打分并编写详细批评之前，直接与实时页面进行交互。在实际操作中，评估器会自行导航页面，在产出评估结果之前进行截图并仔细研究实现情况。该反馈作为下一步迭代的输入流回生成器。每次生成我运行 5 到 15 次迭代，随着它对评估器的批评作出反应，每次迭代通常会将生成器推向更具特色的方向。由于评估器是在积极导航页面而不是对静态截图打分，每个周期都需要真实的挂钟时间。完整运行最长可持续四个小时。我还指示生成器在每次评估后做出战略决策：如果分数呈良好趋势则精炼当前方向，如果方法行不通则转向完全不同的美学风格。

Across runs, the evaluator's assessments improved over iterations before plateauing, with headroom still remaining. Some generations refined incrementally. Others took sharp aesthetic turns between iterations.

> **译**：在多次运行中，评估器的评估结果在迭代过程中有所改善，随后趋于平稳，但仍有提升空间。有些生成是渐进式优化的。另一些则在迭代之间发生了急剧的美学转变。

The wording of the criteria steered the generator in ways I didn't fully anticipate. Including phrases like "the best designs are museum quality" pushed designs toward a particular visual convergence, suggesting that the prompting associated with the criteria directly shaped the character of the output.

> **译**：标准措辞以我未曾完全预料到的方式引导了生成器。包含诸如“最好的设计具有博物馆品质”之类的短语将设计推向了一种特定的视觉收敛，这表明与标准相关的提示词直接塑造了输出的特征。

While scores generally improved over iterations, the pattern was not always cleanly linear. Later implementations tended to be better as a whole, but I regularly saw cases where I preferred a middle iteration over the last one. Implementation complexity also tended to increase across rounds, with the generator reaching for more ambitious solutions in response to the evaluator’s feedback. Even on the first iteration, outputs were noticeably better than a baseline with no prompting at all, suggesting the criteria and associated language themselves steered the model away from generic defaults before any evaluator feedback led to further refinement.

> **译**：虽然评分在迭代过程中总体有所提高，但这种模式并不总是呈完全线性。总的来说，后期的实现往往更好，但我经常会看到我比最终版本更偏爱中间某个迭代的情况。实现复杂度也往往随着轮次而增加，生成器为了响应评估器的反馈，会尝试更雄心勃勃的解决方案。甚至在第一次迭代时，输出结果就明显优于没有任何提示词的基线，这表明标准和相关的语言本身就在任何评估器反馈引导进一步改进之前，就引导模型偏离了通用的默认设置。

In one notable example, I prompted the model to create a website for a Dutch art museum. By the ninth iteration, it had produced a clean, dark-themed landing page for a fictional museum. The page was visually polished but largely in line with my expectations. Then, on the tenth cycle, it scrapped the approach entirely and reimagined the site as a spatial experience: a 3D room with a checkered floor rendered in CSS perspective, artwork hung on the walls in free-form positions, and doorway-based navigation between gallery rooms instead of scroll or click. It was the kind of creative leap that I hadn't seen before from a single-pass generation.

> **译**：在一个值得注意的例子中，我提示模型为一家荷兰艺术博物馆创建一个网站。到了第九次迭代时，它已经为一家虚构的博物馆制作了一个干净、暗色主题的着陆页。该页面在视觉上很精致，但大体符合我的预期。然后，在第十个周期中，它彻底废弃了这种方法，将网站重新构想为一种空间体验：一个采用CSS透视渲染出格子地板的3D房间、以自由形式悬挂在墙上的艺术品，以及用于在画廊房间之间进行导航的门式导航，而不是滚动或点击。这是那种我以前从未在单次生成中见过的创造性飞跃。

## Scaling to full-stack coding

With these findings in hand, I applied this GAN-inspired pattern to full-stack development. The generator-evaluator loop maps naturally onto the software development lifecycle, where code review and QA serve the same structural role as the design evaluator.

> **译**：掌握了这些发现后，我将这种受GAN启发的模式应用到了全栈开发中。生成器-评估器循环自然地映射到软件开发生命周期中，其中代码审查和QA扮演了与设计评估器相同的结构角色。

### The architecture

In our earlier long-running harness, we had solved for coherent multi-session coding with an initializer agent, a coding agent that worked one feature at a time, and context resets between sessions. Context resets were a key unlock: the harness used Sonnet 4.5, which exhibited the “context anxiety” tendency mentioned earlier. Creating a harness that worked well across context resets was key to keeping the model on task. Opus 4.5 largely removed that behavior on its own, so I was able to drop context resets from this harness entirely. The agents were run as one continuous session across the whole build, with the Claude Agent SDK's automatic compaction handling context growth along the way.

> **译**：在我们早期运行时间较长的harness中，我们通过一个初始化器agent、一个每次处理一个特征的编码agent以及各会话之间的上下文重置，解决了连贯的多会话编码问题。上下文重置是一个关键突破：harness使用的是Sonnet 4.5，它表现出前面提到的“上下文焦虑”倾向。创建一个在跨上下文重置时运行良好的harness是让模型专注任务的关键。Opus 4.5在很大程度上自行消除了这种行为，因此我可以完全从这个harness中去掉上下文重置。整个构建过程中，agent作为横跨整个构建的单个连续会话运行，并由Claude Agent SDK的自动压缩功能沿途处理上下文增长。

For this work I built on the foundation from the original harness with a three-agent system, with each agent addressing a specific gap I'd observed in prior runs. The system contained the following agent personas:

> **译**：为了这项工作，我在原始harness的基础上构建了一个包含三个agent的系统，每个agent都针对我在之前运行中观察到的特定差距进行了优化。该系统包含以下agent角色：

Planner: Our previous long-running harness required the user to provide a detailed spec upfront. I wanted to automate that step, so I created a planner agent that took a simple 1-4 sentence prompt and expanded it into a full product spec. I prompted it to be ambitious about scope and to stay focused on product context and high level technical design rather than detailed technical implementation. This emphasis was due to the concern that if the planner tried to specify granular technical details upfront and got something wrong, the errors in the spec would cascade into the downstream implementation. It seemed smarter to constrain the agents on the deliverables to be produced and let them figure out the path as they worked. I also asked the planner to find opportunities to weave AI features into the product specs. (See example in the Appendix at the bottom.)

> **译**：规划者（Planner）：我们之前运行时间较长的harness需要用户预先提供详细的规范。我想自动化这一步，因此我创建了一个规划者agent，它接受一个简单的1-4句提示词，并将其扩展为完整的产研规范。我提示它在范围上要有雄心壮志，并专注于产品上下文和高层技术设计，而不是详细的技术实现。这种强调是出于这样的担忧：如果规划者试图预先指定细粒度的技术细节并且搞错了某些东西，规范中的错误将级联到下游的实现中。限制agent要交付的产出并让他们在工作中自行摸索路径似乎更明智。我还要求规划者寻找将AI功能融入产品规范的机会。（参见底部附录中的示例。）

Generator: The one-feature-at-a-time approach from the earlier harness worked well for scope management. I applied a similar model here, instructing the generator to work in sprints, picking up one feature at a time from the spec. Each sprint implemented the app with a React, Vite, FastAPI, and SQLite (later PostgreSQL) stack, and the generator was instructed to self-evaluate its work at the end of each sprint before handing off to QA. It also had git for version control.

> **译**：生成者（Generator）：早期harness中每次处理一个特征的方法在范围管理上效果很好。我在这里应用了类似的模型，指示生成者以冲刺（sprint）的形式工作，从规范中每次挑选一个特征。每个冲刺都使用React、Vite、FastAPI和SQLite（后来是PostgreSQL）技术栈实现应用，并且指示生成者在每个冲刺结束时、在移交给QA之前对自己的工作进行自我评估。它还拥有用于版本控制的git。

Evaluator: Applications from earlier harnesses often looked impressive but still had real bugs when you actually tried to use them. To catch these, the evaluator used the Playwright MCP to click through the running application the way a user would, testing UI features, API endpoints, and database states. It then graded each sprint against both the bugs it had found and a set of criteria modeled on the frontend experiment, adapted here to cover product depth, functionality, visual design, and code quality. Each criterion had a hard threshold, and if any one fell below it, the sprint failed and the generator got detailed feedback on what went wrong.

> **译**：评估者（Evaluator）：早期harness构建的应用通常看起来令人印象深刻，但当你真正尝试使用它们时，仍然存在真实的bug。为了捕获这些bug，评估者使用Playwright MCP像用户一样点击运行中的应用，测试UI功能、API端点和数据库状态。然后，它根据发现的bug以及一组模仿前端实验的标准对每个冲刺进行评分，这些标准在这里经过调整，涵盖了产品深度、功能性、视觉设计和代码质量。每个标准都有一个硬性阈值，如果其中任何一个低于该阈值，则冲刺失败，并且生成者会获得关于哪里出错了的详细反馈。

Before each sprint, the generator and evaluator negotiated a sprint contract: agreeing on what "done" looked like for that chunk of work before any code was written. This existed because the product spec was intentionally high-level, and I wanted a step to bridge the gap between user stories and testable implementation. The generator proposed what it would build and how success would be verified, and the evaluator reviewed that proposal to make sure the generator was building the right thing. The two iterated until they agreed.

> **译**：在每个冲刺之前，生成者和评估者会协商一个冲刺契约：在编写任何代码之前，就该部分工作“完成”的标准达成一致。之所以存在这一点，是因为产品规范是故意保持高层抽象的，我希望有一个步骤来弥合用户故事与可测试实现之间的差距。生成者提出它将构建什么以及如何验证成功，评估者则审查该提案，以确保生成者构建的是正确的东西。两者不断迭代，直到达成一致。

Communication was handled via files: one agent would write a file, another agent would read it and respond either within that file or with a new file that the previous agent would read in turn. The generator then built against the agreed-upon contract before handing the work off to QA. This kept the work faithful to the spec without over-specifying implementation too early.

> **译**：沟通是通过文件进行的：一个agent会写入一个文件，另一个agent会读取它并在该文件中回复，或者用一个新文件回复，然后前一个agent会反过来读取该新文件。然后，生成者根据商定的契约进行构建，之后再将工作移交给QA。这使得工作既忠实于规范，又不会过早地过度指定实现。

### Running the harness

For the first version of this harness, I used Claude Opus 4.5, running user prompts against both the full harness and a single-agent system for comparison. I used Opus 4.5 since this was our best coding model when I began these experiments.

> **译**：对于这个harness的第一个版本，我使用了Claude Opus 4.5，将用户提示词同时运行在完整harness和单agent系统上进行对比。我使用Opus 4.5是因为这是我开始这些实验时我们最好的编码模型。

I wrote the following prompt to generate a retro video game maker:

> **译**：我写下了以下提示词来生成一个复古视频游戏制作器：

Create a 2D retro game maker with features including a level editor, sprite editor, entity behaviors, and a playable test mode.

> **译**：创建一个2D复古游戏制作器，其功能包括关卡编辑器、精灵编辑器、实体行为和一个可玩的测试模式。

The table below shows the harness type, length it ran for, and the total cost.

> **译**：下表显示了harness类型、运行时间和总成本。

Harness

Duration

Cost

Solo

20 min

$9

Full harness

6 hr

$200

The harness was over 20x more expensive, but the difference in output quality was immediately apparent.

> **译**：该harness的成本高出20多倍，但输出质量的差异立竿见影。

I was expecting an interface where I could construct a level and its component parts (sprites, entities, tile layout) then hit play to actually play the level. I started by opening the solo run’s output, and the initial application seemed in line with those expectations.

> **译**：我期待的是这样一个界面：我可以在其中构建一个关卡及其组件（精灵、实体、图块布局），然后点击播放来实际玩这个关卡。我首先打开单人运行（solo run）的输出，初始应用程序似乎符合这些预期。

As I clicked through, however, issues started to emerge. The layout wasted space, with fixed-height panels leaving most of the viewport empty. The workflow was rigid. Trying to populate a level prompted me to create sprites and entities first, but nothing in the UI guided me toward that sequence. More to the point, the actual game was broken. My entities appeared on screen but nothing responded to input. Digging into the code revealed that the wiring between entity definitions and the game runtime was broken, with no surface indication of where.

> **译**：然而，当我点击浏览时，问题开始出现。布局浪费了空间，固定高度的面板使得大部分视口处于空白状态。工作流很僵化。尝试填充关卡促使我首先创建精灵和实体，但UI中的任何内容都没有引导我完成该顺序。更重要的是，实际的游戏是坏的。我的实体出现在屏幕上，但没有任何东西对输入作出响应。深入代码后发现，实体定义与游戏运行时之间的连线是断开的，没有任何表面迹象表明它在哪里。

Opening screen Sprite editorGame play

> **译**：打开屏幕 精灵编辑器 游戏玩法

Initial screen when opening the app created by the solo harness.

> **译**：打开由单人harness创建的应用时的初始屏幕。

Creating a sprite in the sprite editor made by the solo harness

> **译**：在由单人harness制作的精灵编辑器中创建一个精灵

Trying unsuccessfully to play the level I created

> **译**：尝试玩我创建的关卡但未成功

After evaluating the solo run, I turned my attention to the harness run. This run started from the same one-sentence prompt, but the planner step expanded that prompt into a 16-feature spec spread across ten sprints. It went well beyond what the solo run attempted. In addition to the core editors and play mode, the spec called for a sprite animation system, behavior templates, sound effects and music, an AI-assisted sprite generator and level designer, and game export with shareable links. I gave the planner access to our frontend design skill, which it read and used to create a visual design language for the app as part of the spec. For each sprint, the generator and evaluator negotiated a contract defining the specific implementation details for the sprint, and the testable behaviors that would be tested to verify completion.

> **译**：在评估完单次运行（solo run）后，我将注意力转向了 harness 运行。这次运行从相同的单句提示词开始，但规划器（planner）步骤将该提示词扩展为一个包含 16 个功能、分布在十个迭代（sprint）中的规格说明。它远远超出了单次运行尝试的范畴。除了核心编辑器和游玩模式外，该规格说明还要求实现精灵动画系统、行为模板、音效与音乐、AI 辅助的精灵生成器与关卡设计器，以及带有可分享链接的游戏导出功能。我为规划器授予了访问我们前端设计技能的权限，它读取并利用该技能为应用创建了一套视觉设计语言，作为规格说明的一部分。对于每个迭代，生成器和评估器都会协商一份契约，定义该迭代的具体实现细节，以及用于验证完成情况的可测试行为。

The app immediately showed more polish and smoothness than the solo run. The canvas used the full viewport, the panels were sized sensibly, and the interface had a consistent visual identity that tracked the design direction from the spec. Some of the clunkiness I'd seen in the solo run did remain—the workflow still didn't make it clear that you should build sprites and entities before trying to populate a level, and I had to figure that out by poking around. This read as a gap in the base model’s product intuition rather than something the harness was designed to address, though it did suggest a place where targeted iteration inside the harness could help to further improve output quality.

> **译**：该应用立即展现出比单次运行更高的精细度和流畅度。画布占满了整个视口，面板尺寸合理，界面拥有与规格说明中的设计方向保持一致的连贯视觉标识。我在单次运行中看到的一些笨拙感确实依然存在——工作流仍然没有明确指出应该在尝试填充关卡之前先构建精灵和实体，我不得不通过摸索来弄清楚这一点。这被视为基础模型产品直觉上的差距，而不是 harness 旨在解决的问题，尽管它确实表明了 harness 内部的针对性迭代可以帮助进一步提高输出质量的地方。

Working through the editors, the new run's advantages over solo became more apparent. The sprite editor was richer and more fully featured, with cleaner tool palettes, a better color picker, and more usable zoom controls.

> **译**：在使用各个编辑器时，新运行相对于单次运行的优势变得更加明显。精灵编辑器更加丰富且功能更加完备，拥有更整洁的工具面板、更好的拾色器以及更易用的缩放控件。

Because I'd asked the planner to weave AI features into its specs, the app also came with a built-in Claude integration that let me generate different parts of the game through prompting. This significantly sped up the workflow.

> **译**：由于我曾要求规划器将 AI 功能融入其规格说明中，因此该应用还自带了一个内置的 Claude 集成，允许我通过提示词生成游戏的各个部分。这显著加快了工作流的速度。

Opening screen Sprite editorAI game designAI game design Game play

> **译**：初始屏幕 精灵编辑器 AI 游戏设计 AI 游戏设计 游戏游玩

Initial screen: Creating a new game, in the app built with the full harness

> **译**：初始屏幕：在构建有完整 harness 的应用中创建一个新游戏

The sprite editor felt cleaner and easier to use

> **译**：精灵编辑器感觉更整洁、更易于使用

Using the built in AI feature to generate the level

> **译**：使用内置的 AI 功能生成关卡

Using the built in AI feature to generate the level

> **译**：使用内置的 AI 功能生成关卡

Playing the game I generated

> **译**：游玩我生成的游戏

The biggest difference was in play mode. I was actually able to move my entity and play the game. The physics had some rough edges—my character jumped onto a platform but ended up overlapping with it, which felt intuitively wrong—but the core thing worked, which the solo run did not manage. After moving around a bit, I did hit some limitations with the AI’s game level construction. There was a large wall that I wasn’t able to jump past, so I was stuck. This suggested there were some common sense improvements and edge cases that the harness could handle to further refine the app.

> **译**：最大的区别在于游玩模式。我实际能够移动我的实体并游玩游戏了。物理效果有一些粗糙之处——我的角色跳到平台上，最终却与平台重叠了，这在直觉上感觉不对——但核心功能起作用了，这是单次运行未能做到的。在四处移动了一会儿后，我确实遇到了一些关于 AI 游戏关卡构建的局限性。有一堵我无法跳过去的巨大墙壁，所以我被卡住了。这表明 harness 可以处理一些常识性的改进和边界情况，以进一步完善应用。

Reading through the logs, it was clear that the evaluator kept the implementation in line with the spec. Each sprint, it walked through the sprint contract's test criteria and exercised the running application through Playwright, filing bugs against anything that diverged from expected behavior. The contracts were granular—Sprint 3 alone had 27 criteria covering the level editor—and the evaluator's findings were specific enough to act on without extra investigation. The table below shows several examples of issues our evaluator identified:

> **译**：阅读日志后，很明显评估器使实现与规格说明保持了一致。在每个迭代中，它会遍历迭代契约的测试标准，并通过 Playwright 对运行中的应用程序进行测试，针对任何偏离预期行为的情况提交 bug。这些契约非常细致——仅第 3 个迭代就涵盖了关卡编辑器的 27 个标准——并且评估器的发现足够具体，无需额外调查即可采取行动。下表展示了我们的评估器所识别出的几个问题示例：

Contract criterion

> **译**：契约标准

Evaluator finding

> **译**：评估器发现

Rectangle fill tool allows click-drag to fill a rectangular area with selected tile

> **译**：矩形填充工具允许通过点击并拖动来用选定的瓦片填充矩形区域

FAIL — Tool only places tiles at drag start/end points instead of filling the region. fillRectangle function exists but isn't triggered properly on mouseUp.

> **译**：失败（FAIL）——工具仅在拖动的起始点和结束点放置瓦片，而没有填充该区域。fillRectangle 函数存在，但在 mouseUp 时未被正确触发。

User can select and delete placed entity spawn points

> **译**：用户可以选择并删除已放置的实体生成点

FAIL — Delete key handler at LevelEditor.tsx:892 requires both selection and selectedEntityId to be set, but clicking an entity only sets selectedEntityId. Condition should be selection || (selectedEntityId && activeLayer === 'entity').

> **译**：失败（FAIL）——位于 LevelEditor.tsx:892 的 Delete 键处理器要求同时设置 selection 和 selectedEntityId，但点击实体只会设置 selectedEntityId。条件应当为 selection || (selectedEntityId && activeLayer == 'entity')。

User can reorder animation frames via API

> **译**：用户可以通过 API 重新排序动画帧

FAIL — PUT /frames/reorder route defined after /{frame_id} routes. FastAPI matches 'reorder' as a frame_id integer and returns 422: "unable to parse string as an integer."

> **译**：失败（FAIL）——PUT /frames/reorder 路由定义在 /{frame_id} 路由之后。FastAPI 将 ‘reorder’ 匹配为 frame_id 整数并返回 422：“无法将字符串解析为整数。”

Getting the evaluator to perform at this level took work. Out of the box, Claude is a poor QA agent. In early runs, I watched it identify legitimate issues, then talk itself into deciding they weren't a big deal and approve the work anyway. It also tended to test superficially, rather than probing edge cases, so more subtle bugs often slipped through. The tuning loop was to read the evaluator's logs, find examples where its judgment diverged from mine, and update the QAs prompt to solve for those issues. It took several rounds of this development loop before the evaluator was grading in a way that I found reasonable. Even then, the harness output showed the limits of the model’s QAing capabilities: small layout issues, interactions that felt unintuitive in places, and undiscovered bugs in more deeply nested features that the evaluator hadn't exercised thoroughly. There was clearly more verification headroom to capture with further tuning. But compared to the solo run, where the central feature of the application simply didn't work, the lift was obvious.

> **译**：要让评估器达到这种水平的工作表现需要付出努力。开箱即用时，Claude 是一个糟糕的 QA 代理。在早期运行中，我看着它识别出合法的问题，然后自我说服认为这些问题没什么大不了的，并仍然批准了这项工作。它还倾向于进行表层测试，而不是深入探究边界情况，因此更微妙的 bug 常常漏网。调优循环是：阅读评估器的日志，找出其判断与我产生分歧的公示，并更新 QA 的提示词以解决这些问题。经过几轮这样的开发循环后，评估器的评分方式才达到我认为合理的程度。即便如此，harness 的输出仍显示出模型 QA 能力的局限性：微小的布局问题、在某些地方显得不够直观的交互，以及评估器未充分测试的更深层嵌套功能中未被发现的 bug。通过进一步调优，显然还有更多的验证提升空间可以挖掘。但与应用程序核心功能根本无法运行的单次运行相比，这种提升显而易见。

### Iterating on the harness

The first set of harness results was encouraging, but it was also bulky, slow, and expensive. The logical next step was to find ways to simplify the harness without degrading its performance. This was partly common sense and partly a function of a more general principle: every component in a harness encodes an assumption about what the model can't do on its own, and those assumptions are worth stress testing, both because they may be incorrect, and because they can quickly go stale as models improve. Our blog post Building Effective Agents frames the underlying idea as "find the simplest solution possible, and only increase complexity when needed," and it's a pattern that shows up consistently for anyone maintaining an agent harness.

> **译**：第一批 harness 运行结果令人鼓舞，但它也很笨重、缓慢且昂贵。顺理成章的下一步是寻找在不降低性能的情况下简化 harness 的方法。这部分是出于常识，部分也是更普遍原则的体现：harness 中的每个组件都编码了一种关于模型无法独自完成什么事情的假设，而这些假设值得进行压力测试，原因在于它们可能是不正确的，并且随着模型的改进，它们会迅速过时。我们的博客文章《构建高效代理》（Building Effective Agents）将这一核心思想表述为“寻找尽可能简单的解决方案，仅在需要时才增加复杂度”，对于任何维护代理 harness 的人来说，这是一个始终如一的模式。

In my first attempt to simplify, I cut the harness back radically and tried a few creative new ideas, but I wasn't able to replicate the performance of the original. It also became difficult to tell which pieces of the harness design were actually load-bearing, and in what ways. Based on that experience, I moved to a more methodical approach, removing one component at a time and reviewing what impact it had on the final result.

> **译**：在我第一次尝试简化时，我激进地削减了 harness 并尝试了一些富有创造性的新想法，但我没能复制出原版的性能。同时，也很难辨别 harness 设计中的哪些部分实际上是承重骨干（load-bearing），以及它们是以何种方式起作用的。基于那次经验，我转而采用了一种更有条理的方法，每次移除一个组件并审查它对最终结果产生的影响。

As I was going through these iteration cycles, we also released Opus 4.6, which provided further motivation to reduce harness complexity. There was good reason to expect 4.6 would need less scaffolding than 4.5 did. From our launch blog: "[Opus 4.6] plans more carefully, sustains agentic tasks for longer, can operate more reliably in larger codebases, and has better code review and debugging skills to catch its own mistakes." It also improved substantially on long-context retrieval. These were all capabilities the harness had been built to supplement.

> **译**：正当我经历这些迭代周期时，我们还发布了 Opus 4.6，这为降低 harness 复杂度提供了进一步的动力。有充分的理由预期 4.6 比 4.5 需要更少的脚手架。摘自我们的发布博客：“[Opus 4.6] 规划更加仔细，能够更长时间地维持代理任务，在更大的代码库中能够更可靠地运行，并具备更好的代码审查和调试技能来捕捉自身的错误。”它在长上下文检索方面也有了实质性的提升。这些都是 harness 最初构建来补充的能力。

### Removing the sprint construct

I started by removing the sprint construct entirely. The sprint structure had helped to decompose work into chunks for the model to work coherently. Given the improvements in Opus 4.6, there was good reason to believe that the model could natively handle the job without this sort of decomposition.

> **译**：我首先完全移除了迭代（sprint）结构。迭代结构曾有助于将工作分解成块，以便模型能够连贯地工作。鉴于 Opus 4.6 的改进，有充分的理由相信模型无需这种分解就能原生处理这项工作。

I kept both the planner and evaluator, as each continued to add obvious value. Without the planner, the generator under-scoped: given the raw prompt, it would start building without first speccing its work, and end up creating a less feature-rich application than the planner did.

> **译**：我保留了规划器（planner）和评估器（evaluator），因为它们各自继续发挥着明显的价值。如果没有规划器，生成器的任务范围就会定得太小：拿到原始提示词后，它会在没有先制定工作规范（spec）的情况下直接开始构建，最终创造出的应用在功能丰富度上不如有规划器时那样出色。

With the sprint construct removed, I moved the evaluator to a single pass at the end of the run rather than grading per sprint. Since the model was much more capable, it changed how load-bearing the evaluator was for certain runs, with its usefulness depending on where the task sat relative to what the model could do reliably on its own. On 4.5, that boundary was close: our builds were at the edge of what the generator could do well solo, and the evaluator caught meaningful issues across the build. On 4.6, the model's raw capability increased, so the boundary moved outward. Tasks that used to need the evaluator's check to be implemented coherently were now often within what the generator handled well on its own, and for tasks within that boundary, the evaluator became unnecessary overhead. But for the parts of the build that were still at the edge of the generator’s capabilities, the evaluator continued to give real lift.

> **译**：随着 sprint 机制的移除，我将评估器从原先每个 sprint 结束后进行打分，改为在整个运行结束时进行单次评估。由于模型的整体能力显著增强，评估器在某些运行中的承重作用（load-bearing）也发生了变化——其实用性取决于任务难度相对于模型独立完成的可靠性处于什么位置。在使用 4.5 版本时，这个边界很近：我们的构建工作正处于生成器能独立完成的边缘，评估器在整个构建过程中捕捉到了有意义的问题。到了 4.6 版本，模型的原始能力有所提升，因此这个边界向外扩展了。过去需要借助评估器的检查才能实现连贯的任务，现在往往在生成器独立处理的能力范围内；对于边界内的任务，评估器成了不必要的额外开销。但对于那些仍处于生成器能力边缘的构建部分，评估器继续提供了实在的效能提升。

The practical implication is that the evaluator is not a fixed yes-or-no decision. It is worth the cost when the task sits beyond what the current model does reliably solo.

> **译**：这带来的实际启示是，评估器并非一个非黑即白的固定决策。当任务超出当前模型能独立可靠完成的范畴时，使用评估器就是物有所值的。

Alongside the structural simplification, I also added prompting to improve how the harness built AI features into each app, specifically getting the generator to build a proper agent that could drive the app's own functionality through tools. That took real iteration, since the relevant knowledge is recent enough that Claude's training data covers it thinly. But with enough tuning, the generator was building agents correctly.

> **译**：除了结构上的简化之外，我还加入了提示词优化，以改进 harness 将 AI 功能构建到各个应用中的方式，具体来说就是让生成器构建一个真正的智能体（agent），使其能够通过工具驱动应用自身的各项功能。这经历了真正的反复迭代，因为相关的知识足够新，以至于 Claude 的训练数据中仅有较薄弱的覆盖。但经过充分的调优后，生成器已经能够正确地构建智能体。

### Results from the updated harness

To put the updated harness to the test, I used the following prompt to generate a Digital Audio Workstation (DAW), a music production program for composing, recording, and mixing songs:

> **译**：为了对更新后的 harness 进行测试，我使用以下提示词来生成一个数字音频工作站（DAW）——这是一款用于作曲、录音和混音的音乐制作程序：

Build a fully featured DAW in the browser using the Web Audio API.

> **译**：使用 Web Audio API 在浏览器中构建一个功能齐全的 DAW。

The run was still lengthy and expensive, at about 4 hours and $124 in token costs.

> **译**：这次运行依然历时较长且成本高昂，大约耗时 4 小时，Token 成本为 124 美元。

Most of the time went to the builder, which ran coherently for over two hours without the sprint decomposition that Opus 4.5 had needed.

> **译**：大部分时间花在了构建器（builder）上，它在没有 Opus 4.5 所需的 sprint 任务拆解的情况下，连贯运行了两个多小时。

Agent & Phase

Duration

Cost

Planner

4.7 min

$0.46

Build (Round 1)

2 hr 7 min

$71.08

QA (Round 1)

8.8 min

$3.24

Build (Round 2)

1 hr 2 min

$36.89

QA (Round 2)

6.8 min

$3.09

Build (Round 3)

10.9 min

$5.88

QA (Round 3)

9.6 min

$4.06

Total V2 Harness

> **译**：V2 Harness 整体架构

3 hr 50 min

$124.70

As with the previous harness, the planner expanded the one-line prompt into a full spec. From the logs, I could see the generator model did a good job planning the app and the agent design, wiring the agent up, and testing it before handing off to QA.

> **译**：与先前的 harness 类似，规划器将单行提示词扩展成了完整的规范。从日志中可以看出，生成器模型在规划应用与智能体设计、连接智能体以及在移交给 QA 之前进行测试方面，都做得很好。

That being said, the QA agent still caught real gaps. In its first-round feedback, it noted:

> **译**：话虽如此，QA 智能体仍然抓住了真正的漏洞。在其第一轮反馈中，它指出：

This is a strong app with excellent design fidelity, solid AI agent, and good backend. The main failure point is Feature Completeness — while the app looks impressive and the AI integration works well, several core DAW features are display-only without interactive depth: clips can't be dragged/moved on the timeline, there are no instrument UI panels (synth knobs, drum pads), and no visual effect editors (EQ curves, compressor meters). These aren't edge cases — they're the core interactions that make a DAW usable, and the spec explicitly calls for them.

> **译**：这是一个强大的应用程序，具有出色的设计保真度、坚实的 AI 智能体和良好的后端。主要的缺陷在于功能完整性——虽然该应用看起来令人印象深刻，AI 集成也运作良好，但几个核心的 DAW 功能仅具展示效果而缺乏交互深度：片段无法在时间轴上拖拽/移动，没有乐器 UI 面板（如合成器旋钮、打击垫），也没有可视化效果编辑器（如 EQ 曲线、压缩器仪表）。这些并非边缘情况——它们是使 DAW 具备实用性的核心交互，而规范中对此有明确要求。

In its second round feedback, it again caught several functionality gaps:

> **译**：在第二轮反馈中，它再次指出了几个功能缺陷：

Remaining gaps:

> **译**：剩余缺陷：
- Audio recording is still stub-only (button toggles but no mic capture)
- Clip resize by edge drag and clip split not implemented
- Effect visualizations are numeric sliders, not graphical (no EQ curve)

The generator was still liable to miss details or stub features when left to its own devices, and the QA still added value in catching those last mile issues for the generator to fix.

> **译**：如果任由生成器自行发挥，它仍然容易遗漏细节或留下桩代码（stub features），而 QA 在捕捉这些“最后一公里”问题并交由生成器修复方面，依然发挥了重要价值。

Based on the prompt, I was expecting a program where I could create melodies, harmonies, and drum patterns, arrange them into a song, and get help from an integrated agent along the way. The video below shows the result.

> **译**：根据提示词，我期待的是一个能够创作旋律、和弦以及鼓点节奏，将它们编排成一首歌，并在过程中得到集成智能体协助的程序。下面的视频展示了运行结果。

The app is far from a professional music production program, and the agent's song composition skills could clearly use a lot of work. Additionally, Claude can’t actually hear, which made the QA feedback loop less effective with respect to musical taste.

> **译**：该应用距离专业的音乐制作程序还有很大差距，并且智能体的歌曲创作能力显然还有很多需要打磨的地方。此外，Claude 实际上无法“听见”声音，这使得 QA 反馈循环在音乐审美品味方面效果打折扣。

But the final app had all the core pieces of a functional music production program: a working arrangement view, mixer, and transport running in the browser. Beyond that, I was able to put together a short song snippet entirely through prompting: the agent set the tempo and key, laid down a melody, built a drum track, adjusted mixer levels, and added reverb. The core primitives for song composition were present, and the agent could drive them autonomously, using tools to create a simple production from end to end. You might say it’s not pitch-perfect yet—but it’s getting there.

> **译**：但最终的应用具备了一个功能性音乐制作程序的所有核心部件：一个在浏览器中运行的工作编排视图、混音器和传输控制器。除此之外，我完全通过提示词拼凑出了一段简短的歌曲片段：智能体设定了速度和调性，铺陈出一段旋律，构建了鼓点音轨，调整了混音器电平，并添加了混响。歌曲创作的核心基元（primitives）已经具备，智能体能够自主驱动它们，使用工具从头到尾创作出一个简单的作品。你可以说它还不够完美——但它正在朝这个方向迈进。

## What comes next

As models continue to improve, we can roughly expect them to be capable of working for longer, and on more complex tasks. In some cases, that will mean the scaffold surrounding the model matters less over time, and developers can wait for the next model and see certain problems solve themselves. On the other hand, the better the models get, the more space there is to develop harnesses that can achieve complex tasks beyond what the model can do at baseline.

> **译**：随着模型持续改进，我们可以大体预期它们将能够胜任更长时间、更复杂任务的工作。在某些情况下，这意味着围绕模型的脚手架（scaffold）随着时间推移变得没那么重要，开发者可以等待下一个模型，看着某些问题自行解决。另一方面，模型越强大，开发出能够实现超出模型基线能力的复杂任务的 harness 的空间也就越大。

With this in mind, there are a few lessons from this work worth carrying forward. It is always good practice to experiment with the model you're building against, read its traces on realistic problems, and tune its performance to achieve your desired outcomes. When working on more complex tasks, there is sometimes headroom from decomposing the task and applying specialized agents to each aspect of the problem. And when a new model lands, it is generally good practice to re-examine a harness, stripping away pieces that are no longer load-bearing to performance and adding new pieces to achieve greater capability that may not have been possible before.

> **译**：有鉴于此，这项工作中有一些经验教训值得传承。与你构建所针对的目标模型进行实验、阅读其在实际问题上的追踪日志（traces）、并调优其性能以达成预期成果，始终是良好的实践。在处理更复杂任务时，通过拆解任务并将专业智能体应用于问题的各个方面，有时可以释放出性能余量（headroom）。而当新模型问世时，通常的做法是重新审视 harness，剥离掉对性能不再起承重作用的部分，并添加新的部分以实现过去可能无法达到的更高能力。

From this work, my conviction is that the space of interesting harness combinations doesn't shrink as models improve. Instead, it moves, and the interesting work for AI engineers is to keep finding the next novel combination.

> **译**：从这项工作中，我的坚定信念是：随着模型改进，有趣的 harness 组合空间并不会缩小。相反，它在不断迁移，而 AI 工程师们的有趣工作就是不断寻找下一个新颖的组合。

## Appendix

Example plan generated by planner agent.

> **译**：由规划器智能体生成的示例计划。

Copy

RetroForge - 2D Retro Game Maker

> **译**：RetroForge - 2D 复古游戏制作器

Overview
RetroForge is a web-based creative studio for designing and building 2D retro-style video games. It combines the nostalgic charm of classic 8-bit and 16-bit game aesthetics with modern, intuitive editing tools—enabling anyone from hobbyist creators to indie developers to bring their game ideas to life without writing traditional code.

> **译**：RetroForge 是一个基于网页的创意工作室，用于设计和构建 2D 复古风格的视频游戏。它将经典 8 位和 16 位游戏美学的怀旧魅力与现代、直观的编辑工具结合在一起——让从业余创作者到独立开发者的任何人，都能够在无需编写传统代码的情况下将他们的游戏创意变为现实。

The platform provides four integrated creative modules: a tile-based Level Editor for designing game worlds, a pixel-art Sprite Editor for crafting visual assets, a visual Entity Behavior system for defining game logic, and an instant Playable Test Mode for real-time gameplay testing. By weaving AI assistance throughout (powered by Claude), RetroForge accelerates the creative process—helping users generate sprites, design levels, and configure behaviors through natural language interaction.

> **译**：该平台提供了四个集成的创意模块：用于设计游戏世界的基于图块（tile-based）的关卡编辑器（Level Editor）、用于制作视觉资产的像素艺术精灵编辑器（Sprite Editor）、用于定义游戏逻辑的可视化实体行为（Entity Behavior）系统，以及用于实时游戏测试的即时可玩测试模式（Playable Test Mode）。通过在整个过程中融入 AI 辅助（由 Claude 驱动），RetroForge 加速了创作流程——帮助用户通过自然语言交互生成精灵、设计关卡并配置行为。

RetroForge targets creators who love retro gaming aesthetics but want modern conveniences. Whether recreating the platformers, RPGs, or action games of their childhood, or inventing entirely new experiences within retro constraints, users can prototype rapidly, iterate visually, and share their creations with others.

> **译**：RetroForge 针对的是热爱复古游戏美学但又渴望现代便利性的创作者。无论是重现他们童年的平台跳跃游戏、RPG 还是动作游戏，亦或是在此类复古局限内发明全新体验，用户都可以进行快速原型设计、视觉化迭代，并与他人分享他们的创作。

Features
1. Project Dashboard & Management
The Project Dashboard is the home base for all creative work in RetroForge. Users need a clear, organized way to manage their game projects—creating new ones, returning to works-in-progress, and understanding what each project contains at a glance.

> **译**：项目仪表盘（Project Dashboard）是 RetroForge 中所有创意工作的大本营。用户需要一个清晰、有条理的方式来管理他们的游戏项目——创建新项目、返回未完成的工作，并一目了然地了解每个项目包含的内容。

User Stories: As a user, I want to:

> **译**：用户故事：作为一名用户，我希望能够：

- Create a new game project with a name and description, so that I can begin designing my game
- See all my existing projects displayed as visual cards showing the project name, last modified date, and a thumbnail preview, so that I can quickly find and continue my work
- Open any project to enter the full game editor workspace, so that I can work on my game
- Delete projects I no longer need, with a confirmation dialog to prevent accidents, so that I can keep my workspace organized
- Duplicate an existing project as a starting point for a new game, so that I can reuse my previous work

Project Data Model: Each project contains:

> **译**：项目数据模型：每个项目包含：

Project metadata (name, description, created/modified timestamps)

> **译**：项目元数据（名称、描述、创建/修改时间戳）
Canvas settings (resolution: e.g., 256x224, 320x240, or 160x144)

> **译**：画布设置（分辨率：例如 256x224、320x240 或 160x144）
Tile size configuration (8x8, 16x16, or 32x32 pixels)

> **译**：图块大小配置（8x8、16x16 或 32x32 像素）
Color palette selection

> **译**：调色板选择
All associated sprites, tilesets, levels, and entity definitions

> **译**：所有关联的精灵、图块集、关卡和实体定义

...

## Acknowledgments

Special thanks to Mike Krieger, Michael Agaby, Justin Young, Jeremy Hadfield, David Hershey, Julius Tarng, Xiaoyi Zhang, Barry Zhang, Orowa Sidker, Michael Tingley, Ibrahim Madha, Martina Long, and Canyon Robbins for their contributions to this work.

> **译**：特别感谢 Mike Krieger、Michael Agaby、Justin Young、Jeremy Hadfield、David Hershey、Julius Tarng、Xiaoyi Zhang、Barry Zhang、Orowa Sidker、Michael Tingley、Ibrahim Madha、Martina Long 以及 Canyon Robbins 对本工作做出的贡献。

Thanks also to Jake Eaton, Alyssa Leonard, and Stef Sequeira for their help shaping the post.

> **译**：同时也感谢 Jake Eaton、Alyssa Leonard 和 Stef Sequeira 对本文撰写提供的帮助。
