# Research Acceleration: The Jagged Frontier & Human Oversight of AI Research · 原文全文（Original Full Text）

> **官方原链接**：[https://openai.com/index/research-acceleration-jagged-frontier/](https://openai.com/index/research-acceleration-jagged-frontier/)
>
> **说明**：完整保留官方原始文本用于精读核对与检索；中文精华解读见 [[tab:digest|精华摘要]] 与 [[tab:transcript|精编全文]]。

November 18, 2026

ResearchPublicationSafety and Alignment

> **译**：研究出版物 安全与对齐

# Research acceleration: The jagged frontier

Update on December 23, 2026: We are sharing an interim update to our November report.

> **译**：2026年12月23日更新：我们正在分享对11月报告的阶段性更新。

The most significant update is to OpenAI ECI, our aggregate measure of model capabilities, which now includes seven previously unpublished internal models alongside our latest public releases. The updated data suggest that, on this metric, the pace of capability improvements accelerated in 2026. Our scores increased by approximately 9 points in 2025 and a further 22 points in 2026.

> **译**：最重要的更新是关于 OpenAI ECI（我们对模型能力的综合度量指标），它现在在最新的公开版本之外，纳入了七个先前未发布内部模型。更新后的数据表明，按照这一指标，2026年能力提升的步伐有所加快。我们的得分在2025年大约提高了9个点，在2026年又进一步提高了22个点。

We also extended several other charts through November 2026. Some highlights:

> **译**：我们还将其他几个图表的时间延长到了2026年11月。以下是一些亮点：

- Researchers are running more experiments. In late November, logged experiments per active experimenter averaged 2.83× the 2025 baseline.

- Token usage is increasing at lower API cost. From Oct 18 to Nov 24, median daily usage valued at API list prices fell 44%, while median blended token usage rose 3%. These figures do not measure OpenAI’s internal costs or customer spending. More efficient models contributed to the decline in spending.

It’s important to note that these metrics capture only part of how we use AI in research. As models become more efficient, they can accomplish more work with fewer tokens. Our usage metrics continue to focus on interactive usage, as in our original post; this excludes inference used for fleets in automated research projects, which was substantially lower than interactive token usage through late November, but which we expect to grow. Furthermore, in line with our safety case principles⁠ and commitment to preserving human understanding⁠, we are choosing to be deliberate about how we deploy our newest, most powerful models in our research and expand in proportion to our confidence in their safeguards; this also moderates the growth in metrics reported here.

> **译**：需要注意的是，这些指标仅反映了我们在研究中使用 AI 的一部分方式。随着模型效率的提高，它们可以用更少的 Token 完成更多的工作。我们的使用指标仍将重点放在交互式使用上，正如我们最初的文章中所述；这不包括在自动化研究项目中用于集群的推理，截至11月下旬，这部分的推理量远低于交互式 Token 使用量，但我们预计它会增长。此外，根据我们的安全案例原则以及对保持人类理解的承诺，我们选择审慎地在研究中部署最新、最强大的模型，并根据我们对其安全措施的信心按比例进行扩展；这也缓和了此处报告的指标的增长。

We are sharing this interim update on a selection of metrics so that readers can follow our progress. As our understanding of research acceleration evolves, the mix and cadence of our metrics releases may vary.

> **译**：我们分享这部分指标的阶段性更新，以便读者能够了解我们的进展。随着我们对研究加速的理解不断演变，我们发布指标的组合和节奏也可能会有所变化。

Unless otherwise noted, the original text remains unchanged and describes the charts originally published in November 2026. Use the toggle above each updated chart to switch between Dec 2026 update and Original publication. We also made minor revisions to some methods, so data for earlier dates may differ between versions. Select View methods to see what changed since November.

> **译**：除非另有说明，原始文本保持不变，并描述了2026年11月最初发布的图表。使用每个更新图表上方的切换开关，可以在“12月2026年更新”和“最初发布”之间进行切换。我们还对某些方法进行了微修订，因此早期日期的数据在不同版本之间可能会有所不同。选择“查看方法”以了解自11月以来发生的变化。

## Introduction

Over the course of this year, AI systems have become increasingly capable, potentially increasing their ability to contribute to AI research and development themselves. Today, we’re providing an update on the state of research acceleration at OpenAI, based on internal measurements of how coding agents have accelerated and changed the AI development cycle.

> **译**：今年以来，AI 系统的能力越来越强，这有可能增强它们为 AI 研发本身做出贡献的能力。今天，基于我们对编码代理如何加速和改变 AI 开发周期的内部测量，我们将提供关于 OpenAI 研究加速现状的更新。

## Our biggest takeaways:

- Agents now complete nearly half of two-to-four-hour research tasks on their own. But humans are still central to AI development. From March to October, estimated success rose from 23% to 46% for tasks estimated to require two to four hours of human work, and rose from 13% to 35% for tasks estimated to require four to eight hours. But the kind of work matters. For example, in a task-level breakdown, the autonomous agent success rate was 79% for monitoring training runs, 35% for launching training runs, and 25% for writing code for inference and serving stacks. Overall, uplift is jagged, and humans remain a core part of the AI research loop.

- Agent use is surging, and the heaviest users are pulling further ahead. At API list prices, the median researcher’s daily usage reached $2,400 in October, up 62% from September. At the 90th percentile it reached $23,000, up 105% from September. A survey gives us another indication of how much researchers value these tools. Asked what they would trade to keep frontier coding agents for three months, the median answers were 30% of team compute or, in a separate question, 40% of team headcount.

- Researchers are devoting increasing human effort to Safety and Alignment, which saw the largest absolute increase in documented research efforts across all of OpenAI’s major research areas. Safety and Alignment’s documented workweeks increased by 77% from January to September due to both new hires and existing researchers shifting towards these workstreams. Growth picked up significantly following our response to the Hugging Face incident⁠ in July 2026.

This report builds on our September blog post on research acceleration at OpenAI⁠, adding new quantitative and qualitative measures of (1) AI uplift across research domains and (2) how humans remain involved in the research process. Overall, we believe this update provides a broader, though still partial, picture of how research at OpenAI is changing.

> **译**：本报告建立在我们9月份关于 OpenAI 研究加速的博客文章基础之上，新增了以下定量和定性衡量标准：（1）各研究领域的 AI 提升效果，以及（2）人类如何继续参与研究过程。总体而言，我们相信这一更新为 OpenAI 的研究变化提供了一个更广阔（尽管仍然是局部的）的视角。

We are sharing this work because, as we wrote in our frontier policy blueprint⁠⁠ and reiterated in our first research acceleration report⁠, we believe that AI labs should be required to track and publicly report indicators of recursive self-improvement (RSI)—the process by which AI accelerates the development of future AI systems.

> **译**：我们分享这项工作是因为，正如我们在前沿政策蓝图中写到并在第一份研究加速报告中重申的那样，我们认为 AI 实验室应该被要求追踪并公开报告递归自我改进（RSI）的指标——即 AI 加速未来 AI 系统发展的过程。

As capabilities improve and dramatic AI-driven research acceleration becomes increasingly possible, we will need to solve novel technical and governance issues to maintain human oversight and safely scale AI systems⁠. Transparency about indicators of RSI is therefore essential to inform a public discussion of the capabilities, risks, and required safeguards for increasingly powerful AI; however, our reporting should not be read as an intention to pursue full RSI. We have been heartened to see that several other organizations have recently contributed to the growing body of work measuring AI R&D acceleration1. Our hope is that this expanded report will help sustain and advance these shared measurement norms across the industry.

> **译**：随着能力的提升和由 AI 驱动的剧烈研究加速变得越来越有可能，我们需要解决新的技术和治理问题，以保持人类监督并安全地扩展 AI 系统。因此，关于 RSI 指标的透明度对于促进公众讨论日益强大的 AI 的能力、风险和所需保障措施至关重要；然而，我们的报告不应被解读为追求全面 RSI 的意图。我们感到鼓舞的是，其他几家组织最近也为不断增长的测量 AI 研发加速的研究体系做出了贡献。我们希望这份扩充后的报告将有助于在全行业维持和推进这些共享的测量规范。

We structure this report in three sections, each focused on a different aspect of AI research:

> **译**：我们将本报告分为三个部分，每个部分侧重于 AI 研究的不同方面：

- The inputs to AI research (we focus on coding agents; other inputs include data, human labor, and compute)

- The process by which researchers convert those inputs into model capabilities (AI research)

- The outputs we see from the AI research process (improvements in model capabilities).

We believe organizing the results in this way provides a useful framework for reasoning about how AI is used in research and how that use might contribute to improvements in model capabilities.

> **译**：我们相信，以这种方式组织结果提供了一个有用的框架，用于推理如何将 AI 用于研究以及这种使用如何促成模型能力的提升。

## Inputs

AI research uses several inputs, including data, AI tools (e.g., coding agents), human labor, and compute. In this report, we focus on AI tools as an input to research. Specifically, we document how the intensity of coding-agent use varies across teams and changes over time. Further, while we do not directly report changes in labor costs, we examine how the share of spending on research labor has changed relative to spending on other factors over time.

> **译**：AI 研究使用多种输入，包括数据、AI 工具（例如编码代理）、人类劳动力和算力。在本报告中，我们将 AI 工具作为研究的输入来进行重点关注。具体而言，我们记录了编码代理的使用强度在各个团队之间的差异以及随时间的变化。此外，虽然我们不直接报告劳动力成本的变化，但我们考察了研究劳动力的支出份额相对于其他因素的支出随时间如何变化。

### Internal agent usage

Since our first report⁠, agentic AI usage within the research organization has continued to increase exponentially. At API list prices, the median researcher now uses around $2,400 USD per day on agentic AI tools, and the 90th percentile researcher now around $23,000 USD per day, up 62% and 105% respectively from $1,500 and $11,000 in September.2 This trend in increased agentic usage captures a wide variety of changes including increased activity, shifts to more expensive models, and changes to model behavior and agentic harnesses.

> **译**：自我们的第一份报告以来，研究组织内部的代理式 AI 使用量继续呈指数级增长。按 API 标价计算，中位研究人员现在每天在代理式 AI 工具上的花费约为 2,400 美元，而分位数为 90% 的研究人员每天花费约为 23,000 美元，分别比 9 月份的 1,500 美元和 11,000 美元增长了 62% 和 105%。代理使用量的这种增长趋势涵盖了各种各样的变化，包括活动增加、转向更昂贵的模型以及模型行为和代理 harness 的变化。

Update on December 23, 2026: Between the 28-day periods ending October 18 and November 24, median daily usage valued at API list prices fell 44%, while median blended token usage rose 3%.

> **译**：2026年12月23日更新：在截至10月18日和11月24日的两个28天期间之间，按 API 标价计算的每日中位使用量下降了 44%，而中位混合 Token 使用量上升了 3%。

Several factors contributed to this cost decline, including (1) internal adoption of GPT-6.2 Astra, which has significantly lower Fast and Ultrafast prices than GPT-6 Astra and is more token efficient, (2) a shift toward less expensive models, and (3) changes in the composition of the research organization due to new hires and transfers. We also made several changes to the default settings for subagents during this period.

> **译**：有几个因素导致了这一成本下降，其中包括：（1）内部采用了 GPT-6.2 Astra，其 Fast 和 Ultrafast 价格明显低于 GPT-6 Astra 且 Token 效率更高，（2）转向了价格较低的模型，以及（3）由于新招聘和调动导致研究组织构成的变化。在此期间，我们还对子代理（subagents）的默认设置进行了一些更改。

To distinguish changes in usage from changes in model pricing, we added a chart of blended tokens per researcher. It uses fixed weights for output, uncached input, and cached input tokens.

> **译**：为了将使用量的变化与模型定价的变化区分开来，我们添加了一张每位研究人员的混合 Token 图表。它对输出 Token、未缓存输入 Token 和已缓存输入 Token 使用了固定权重。

Growth in blended token usage slowed in November, but both percentiles remained near the highs shown in the chart. This measure is still affected by improvements in token efficiency. As models become more token efficient, they can accomplish more work with the same number of tokens.

> **译**：11月份混合 Token 使用量的增长有所放缓，但这两个百分位数值仍保持在图表所示的高位附近。这一指标仍然受到 Token 效率提升的影响。随着模型的 Token 效率变得更高，它们可以用相同数量的 Token 完成更多的工作。

View methods

#### Agent workdays

We next turn to the average number of “agent workdays” per researcher per day, where we define every eight hours of agent use as one agent workday. In contrast to agentic spend, agent workdays better capture the amount of “wall clock time” agents spend working, but do not account for changes in model capabilities or pricing.

> **译**：接下来，我们将探讨每位研究人员每天的平均“代理工作日”（agent workdays）数量，我们将每八小时的代理使用定义为一个代理工作日。与代理开销相比，代理工作日更好地捕捉了代理工作所花费的“墙钟时间”，但没有将模型能力或定价的变化考虑在内。

Overall, agent workdays per researcher have risen from 0.5 agent workdays per researcher to 5.7 agent workdays per researcher, an elevenfold increase, with the largest increase in teams focused on pretraining and posttraining. On those teams, agent runtime averaged roughly eight workdays per researcher per calendar day. In scaling and infrastructure, the average was roughly four. We note that this workday metric generally includes interactive use only, so it may undercount automations.

> **译**：总体而言，每位研究人员的代理工作日从每位研究人员 0.5 个代理工作日上升到 5.7 个代理工作日，增长了十一倍，其中专注于预训练和后训练的团队增长最大。在这些团队中，代理运行时间平均每个日历天约为每位研究人员八个工作日。在扩展和基础设施方面，平均约为四个。我们注意到，该工作日指标通常仅包含交互式使用，因此它可能会低估自动化任务。

View methods

#### Concurrent agent use

Our September analysis⁠ highlighted increasing use of concurrent agents by researchers, including subagents and multiple sessions. We extend this analysis further in time and provide more granular bucketing. By mid-October, more than two-thirds of included researchers averaged a daily peak of at least four agents working concurrently and more than 10% averaged at least sixteen concurrent agents.

> **译**：我们 9 月份的分析强调了研究人员对并发代理（包括子代理和多会话）的使用日益增加。我们在时间上进一步扩展了这一分析，并提供了更细粒度的分桶。到 10 月中旬，所包含的研究人员中有三分之二以上平均每天的并发工作代理峰值至少达到四个，超过 10% 的研究人员平均每天至少有十六个并发代理。

View methods

### Internal agent usage relative to human labor costs

We next compare monthly API-equivalent spending on agentic AI use with monthly non-equity compensation for human researchers. We track this ratio to see how the allocation between agent and human labor changes as models become more capable. Although the ratio we report excludes equity, which generally accounts for 70 to 80% of target compensation for researchers at OpenAI, we believe it still provides a partial yet informative view of this spending allocation.

> **译**：接下来，我们将智能体 AI 使用的每月 API 等效开销与人类研究人员的每月非股权薪酬进行对比。我们追踪这一比例，以观察随着模型能力越来越强，智能体劳动力与人类劳动力之间的资源分配发生了怎样的变化。尽管我们报告的比例排除了股权（通常占 OpenAI 研究人员目标薪酬的 70% 至 80%），但我们认为它仍然为这种支出分配提供了局部但具有参考价值的视角。

As of September 2026, the API-equivalent value of agentic AI use in OpenAI’s research organization was about twice its non-equity compensation, with higher ratios in pretraining and posttraining than in other parts of the research organization. Despite this, internal deployment, which combines internal Codex, ChatGPT, and API usage, accounts for only 2% of total research compute.

> **译**：截至 2026 年 9 月，OpenAI 研究组织中智能体 AI 使用的 API 等效价值约为其非股权薪酬的两倍，其中预训练和后训练环节的比例高于研究组织的其他部分。尽管如此，结合了内部 Codex、ChatGPT 和 API 使用的内部部署仅占总研究计算量的 2%。

View methods

### Where researchers allocate their time

Finally, we examine how researchers allocate their time across research areas. We first collected individual-level contributions from researchers in the form of company-public Slack posts, pull requests, and internal documents from January through September 2026. We then used classifiers to group these contributions into research areas, and each researcher-week was divided equally across that researcher’s verified projects for the week. This provides a proxy for where researchers were directing their attention.

> **译**：最后，我们考察了研究人员如何在各个研究领域分配时间。我们首先收集了研究人员从 2026 年 1 月到 9 月期间的个人级贡献，形式包括公司公开的 Slack 帖子、拉取请求（PR）以及内部文档。然后，我们使用分类器将这些贡献归入各个研究领域，并将每个研究人员-周平均分配到该研究人员当周核实的各个项目中。这为研究人员注意力集中的方向提供了一个代理指标。

Importantly, unlike our other analyses, the “research area” we classify here does not correspond to formal reporting lines. For example, a researcher on a posttraining team who spends half their time on infrastructure improvements would be estimated as contributing half a workweek to Scaling / Infrastructure Contributions and half to Posttraining Contributions. This allows us to create a robust measurement of where researchers are actively spending time even if they do not formally shift teams.

> **译**：重要的是，与我们的其他分析不同，此处分类的“研究领域”并不对应正式的汇报线。例如，一位将一半时间花在基础设施改进上的后训练团队研究人员，其贡献将被评估为向“规模化 / 基础设施贡献（Scaling / Infrastructure Contributions）”投入半个工作周，向“后训练贡献（Posttraining Contributions）”投入半个工作周。这使我们能够对研究人员实际花费时间的地方进行稳健的测量，即使他们并未正式调换团队。

We find that the amount of researcher time dedicated to each of the areas we identify has grown over the course of 2026. Notably, using this methodology, we find that Safety & Alignment saw the largest absolute increase across any research area, almost doubling in documented workweek contributions since the start of the year due to a combination of new hires and existing researchers shifting their focus toward safety projects. This research area covers workstreams such as alignment evals, monitorability, and reward hacking research. A notable inflection point that we measure in the growth of Safety & Alignment coincides with the aftermath of the Hugging Face incident⁠ in July, and OpenAI’s subsequent work to develop and improve safety cases for frontier AI training⁠.

> **译**：我们发现，2026 年全年投入到我们确定的各个领域的研究人员时间都在增加。值得注意的是，通过这种方法，我们发现“安全与对齐（Safety & Alignment）”在所有研究领域中绝对增长幅度最大，由于新聘员工以及现有研究人员将工作重心转向安全项目，自今年年初以来，其记录在案的工作周贡献几乎翻了一倍。该研究领域涵盖对齐评估、可监控性（monitorability）以及奖励破解（reward hacking）研究等工作流。我们在“安全与对齐”增长中测得的一个显著拐点，恰逢 7 月份 Hugging Face 事件之后，以及 OpenAI 随后为开发和改进前沿 AI 训练的安全案例（safety cases）所做的工作。

We note that the distinction between research areas, and especially posttraining versus safety and alignment, is nontrivial and we may iterate on the definition over time. The methods section below describes examples of high-level workstreams.

> **译**：我们注意到，研究领域之间的区别——尤其是后训练与安全和对齐之间的区别——并非小事，我们可能会随着时间的推移不断迭代其定义。下面的方法部分描述了高级工作流的示例。

View methods

## Process

To better understand how agent use might affect research productivity, we next examine how the process of conducting AI research at OpenAI is changing. The productivity gains from new technologies depend in part on how work is reorganized around them. As agents improve, researchers may change which tasks they delegate to AI, how they oversee and coordinate agents’ work, and which projects they pursue. Below, we report both quantitative and qualitative measures of how AI is changing the process of conducting AI research at OpenAI. Together, these different types of data contribute to a (partial) view of how researchers are reorganizing their work around agents and how researchers remain in the loop today.

> **译**：为了更好地理解智能体的使用如何影响研究生产力，我们接下来考察了 OpenAI 进行 AI 研究的过程正在发生怎样的变化。新技术带来的生产力提升，部分取决于工作如何围绕这些新技术进行重组。随着智能体的改进，研究人员可能会改变他们将哪些任务委派给 AI、如何监督和协调智能体的工作，以及他们追求哪些项目。在下文中，我们报告了关于 AI 如何改变 OpenAI AI 研究流程的定量和定性衡量标准。这些不同类型的数据共同为我们提供了一个（局部的）视角，展示了研究人员如何围绕智能体重组其工作，以及如今研究人员是如何保持在人工回路（in the loop）中的。

### Measures of research activity

#### Tasks delegated to models and success rates

Our September analysis⁠ showed that agents became more likely to complete tasks successfully without human intervention, including tasks estimated to require several hours of human work. Using an updated methodology (see the methods section below), we find that this trend has generally continued. Importantly, as agents have become more capable, researchers may also have changed the types of tasks delegated within each duration bucket. As a result, changes in zero-intervention success rates within these buckets may reflect both capability improvements and researchers’ changing choices about when and how to use agents.

> **译**：我们 9 月份的分析显示，智能体在没有人类干预的情况下成功完成任务（包括估计需要人类工作数小时的任务）的可能性越来越高。使用更新后的方法（参见下文方法部分），我们发现这一趋势总体上仍在延续。重要的是，随着智能体能力越来越强，研究人员也可能改变了每个时长区间内委派的任务类型。因此，这些区间内零干预成功率的变化，可能既反映了能力的提升，也反映了研究人员对何时以及如何使用智能体不断变化的抉择。

View methods

Alongside these trends by estimated duration, we also examine how success varies across the different types of tasks researchers might choose to delegate. We report estimated success rates by category and task, using the O*NET AI R&D taxonomy⁠(opens in a new window) developed by Epoch AI. Unsurprisingly, our results suggest that models are not equally good across all task categories: for instance, from August 1, 2026 through October 18, 2026, estimated success rates without human intervention was higher for Communicate (69%) and Analyze (58%) than for Build (43%). Similarly at the task level, estimated success rates were higher for tasks such as monitoring runs for issues (79%) and answering technical questions (72%), whereas they were lower for writing code for inference and serving stacks (25%) and building evaluation, reinforcement-learning, and agent environments (29%). So long as model performance on AI R&D-related tasks is heterogeneous, lower-performing categories and tasks could become bottlenecks to high overall uplift.

> **译**：除了按估计时长划分的这些趋势外，我们还考察了成功率如何在研究人员可能选择委派的不同任务类型之间变化。我们使用由 Epoch AI 开发的 O*NET AI R&D 分类法（新窗口打开），按类别和任务报告了估计的成功率。不出所料，我们的结果表明模型在所有任务类别上的表现并非均等：例如，从 2026 年 8 月 1 日到 2026 年 10 月 18 日，在无需人类干预的情况下，“沟通（Communicate）”（69%）和“分析（Analyze）”（58%）的估计成功率高于“构建（Build）”（43%）。在任务层面同样如此，诸如监控运行中的问题（79%）和回答技术问题（72%）等任务的估计成功率较高，而编写推理和服务技术栈的代码（25%）以及构建评估、强化学习和智能体环境（29%）的成功率则较低。只要模型在 AI 研发相关任务上的表现具有异质性，表现较低的类别和任务就可能成为实现整体高增益的瓶颈。

View methods

View methods

#### What tasks researchers use agents for

Our September analysis⁠ reported how research employee AI use was split across output tokens using the same O*NET AI R&D taxonomy⁠(opens in a new window). Below, we report how often researchers used coding agents for individual tasks. This puts relatively higher weight on short tasks such as answering technical questions compared to token-intensive tasks such as launching and monitoring a training run or implementing a complex feature.

> **译**：我们 9 月份的报告记录了研究员工如何使用相同的 O*NET AI R&D 分类法（新窗口打开）在输出 Token 之间分配 AI 的使用。在下文中，我们报告了研究人员对单个任务使用编码智能体的频率。与启动和监控训练运行或实现复杂功能等消耗大量 Token 的任务相比，这给予了回答技术问题等较短任务相对更高的权重。

View methods

### Researchers’ perspectives on AI use

We next turn to researchers’ own assessments of how AI is changing their work. Through surveys and interviews, we examine how researchers value coding agents, how they come up with research ideas, and how they have adapted their workflows.

> **译**：接下来，我们将转向研究人员对 AI 如何改变其工作的自我评估。通过调查和访谈，我们考察了研究人员如何看待编码智能体的价值、他们如何构思研究灵感，以及他们如何调整了工作流程。

#### Self-reported value of coding agents

From late August to early September 2026, we conducted a survey of 101 research staff to understand AI uplift, centered around the following hypothetical: “Suppose your team’s access to all coding agents better than GPT-5.2 was revoked for the next 3 months. How much would you trade to restore frontier coding agents?” The median researcher reported being willing to trade:

> **译**：从 2026 年 8 月下旬到 9 月上旬，我们对 101 名研究人员进行了调查，以了解 AI 带来的增益（uplift），其核心围绕以下假设情境：“假设在接下来的 3 个月内，您的团队访问所有优于 GPT-5.2 的编码智能体的权限被撤销。为了恢复前沿编码智能体，您愿意付出多少代价？”中位数研究人员报告称愿意付出以下代价：

- 40% of team headcount

- 30% of current team compute

- 50% of team compute if the question were asked in January 2027 (given their expectation of how models would improve by 2027)

Researchers also reported that their team would need a median of three months to complete work of equal value to their last month of work if they were not allowed to use coding agents (i.e., if they were only allowed to use GitHub Copilot + ChatGPT). While it is important to note potential issues with the accuracy of self-reports, as well as the ad-hoc nature of our survey sampling strategy, these results are consistent with researchers attributing significant value to AI uplift in their work.

> **译**：研究人员还报告称，如果不允许使用编码智能体（即如果仅允许使用 GitHub Copilot + ChatGPT），他们的团队需要三个月的中位时间来完成与其上个月工作价值相当的工作。尽管需要注意自我报告准确性方面潜在的问题，以及我们调查抽样策略的特定性（ad-hoc），但这些结果与研究人员将其工作中获得的 AI 增益归因于巨大价值是一致的。

Bars show the weighted share of answers in each range. Dashed lines mark the

> **译**：柱状图显示了各个范围内答案的加权份额。虚线标出了
weighted medians.

> **译**：加权中位数。

View methods

In a separate survey in late October, we also asked whether respondents expected to be more productive in their daily work with our latest internal model or with help from both a mid-career human research engineer and a 2024 model such as o1-preview. 27 of the 28 respondents chose or leaned toward the latest internal model. The remaining respondent did not choose between the two options as posed and said they would pick GPT-6 Astra over the human-assisted option.

> **译**：在 10 月下旬的一项独立调查中，我们还询问受访者，他们是期望在我们的最新内部模型帮助下，还是在一位资深人类研究工程师与诸如 o1-preview 等 2024 年模型的共同帮助下，其日常工作能获得更高的生产力。28 名受访者中有 27 人选择或倾向于最新的内部模型。其余一名受访者没有在提出的两个选项之间做出选择，并表示他们会选择 GPT-6 Astra 而非人类辅助选项。

#### Where big ideas come from

We are also interested in tracking progress in AI-driven idea generation, since the ability to develop and vet conceptual research ideas (research taste) may be a bottleneck for recursive self-improvement. To measure this, we asked one to four researchers who made key contributions in each of three areas (pretraining, posttraining, and safety monitoring) to name one to three ideas they considered most important to the GPT-6 Astra and GPT-6.2 Astra releases. We then asked how those ideas originated and what role, if any, AI played in developing them.

> **译**：我们还关注追踪 AI 驱动的创意生成的进展，因为开发和审查概念性研究构想（即研究品味）的能力可能是递归自我改进的一个瓶颈。为了衡量这一点，我们邀请了在预训练、后训练和安全监控这三个领域做出关键贡献的 1 到 4 名研究人员，说出他们认为对 GPT-6 Astra 和 GPT-6.2 Astra 发布最重要的 1 到 3 个构想。然后，我们询问了这些构想是如何起源的，以及 AI 在其开发过程中发挥了什么作用（如果有的话）。

For both releases, posttraining and safety monitoring researchers said that, to their knowledge, people came up with all the ideas they named, and models helped implement them. Pretraining researchers likewise attributed the ideas they identified for GPT-6 Astra entirely to people.

> **译**：对于这两次发布，后训练和安全监控的研究人员表示，据他们所知，他们所提及的所有构想都是由人类想出来的，而模型则协助实现了这些构想。同样，预训练研究人员也将他们为 GPT-6 Astra 确定的构想完全归功于人类。

For GPT-6.2 Astra, pretraining researchers described developing ideas in conversation with Codex. One credited Codex with identifying key insights as they worked through an idea together. Another said the main idea was theirs, but it only started working well after Codex suggested a change.

> **译**：对于 GPT-6.2 Astra，预训练研究人员描述了在与 Codex 的对话中开发构想的过程。其中一人将关键洞察的识别归功于 Codex，因为他们在共同推进一个构想时正是一起工作的。另一人则表示主意是他们自己的，但只有在 Codex 建议修改后，这个构想才开始运行良好。

#### Changes in research workflows

Lastly, to capture qualitative evidence on workflow changes, we also interviewed ten researchers from pretraining, posttraining, and safety on how they used agents. Across these interviews, five main themes emerged, which we summarize below:

> **译**：最后，为了收集关于工作流变化的定性证据，我们还采访了来自预训练、后训练和安全领域的十名研究人员，了解他们是如何使用智能体的。在这些采访中，浮现出了五个主要主题，我们将其总结如下：

- Researchers use agents to implement code and debug and oversee experiments:

“I once ported an open-source eval where it was much more involved to get studies and ablations on 'is this a good eval'. It might have been a week and a half or two to really get to the point of “Can we use this or not?” Whereas now, depending on the eval, zero to running it is a day, maybe a few days.”

> **译**：“我曾经移植过一个开源评测，当时要为‘这是一个好评测吗’获取研究和消融实验要麻烦得多。真正走到‘我们能不能用这个’这一步可能需要一个半星期到两周的时间。而现在，根据评测的不同，从零到运行只需要一天，或者可能几天时间。”
—Researcher 7, safety, working on evaluations

> **译**：研究员 7，安全领域，从事评测工作

- Agents have poor taste in research ideas, code quality, data quality, and writing:

“The model generally can’t one-shot come up with well-posed problems that it cannot solve itself. And if you ask the model to generate a data point a hundred times, it’ll generate similar data points each time.”

> **译**：“模型通常无法一针见血地提出它自己无法解决的、表述清晰的问题。如果你让模型把同一个数据点生成一百次，它每次都会生成相似的数据点。”
—Researcher 2, safety, working on reinforcement learning environments

> **译**：研究员 2，安全领域，从事强化学习环境工作

- Workflows require close human involvement to avoid low-quality outputs and wasted cycles: agents struggled to launch experiments efficiently, rabbit-holed on unnecessary steps, wrote “AI slop” PRs, produced unusable data artifacts, and made invalid analysis assumptions.

“I've tried saying, ‘Just make this task like this other task,’ and been burned too many times when it's not quite right and I need to make edits. Now I say, ‘Go make one. I'll review it and make edits. Then go do the rest.’”

> **译**：“我曾尝试过说：‘就把这个任务弄得像那个任务一样吧’，结果因为不够准确而吃过好几次亏，我还得去修改。现在我说：‘去做一个吧。我会审阅并进行修改。然后你再去完成剩下的。’”
—Researcher 1, posttraining, working on evaluations

> **译**：研究员 1，后训练领域，从事评测工作

- Researchers expected significant improvements in current bottleneck areas:

“I do think I have more taste in terms of the ideas. But I have no confidence that will continue to be true for any significant period of time.”

> **译**：“我确实认为自己在构想方面更有品味。但我完全没有信心这种情况能在任何显著的时间段内持续下去。”
—Researcher 8, pretraining, working on architecture and data

> **译**：研究员 8，预训练领域，从事架构和数据工作

- Researchers see large uplift from scanning and generating content at scale: researchers used models to scan thousands of samples to diagnose issues in experiments, flag concerning instances of model behavior, and build and QC new datasets.

“One thing I did recently was look through all of our data… I had it do a couple of rounds and calibrated what it was giving me. … It gave me a really nice, giant sheet with everything organized. … Without AI, this would have been super painful.”

> **译**：“我最近做的一件事是浏览了我们所有的 数据……我让它进行了几轮并校准了它给我的内容。……它给我提供了一张非常漂亮、巨大的表格，里面把所有东西都整理好了。……如果没有 AI，这将会极其痛苦。”
—Researcher 3, posttraining, working on data quality

> **译**：研究员 3，后训练领域，从事数据质量工作

View methods

## Outputs

Beyond changes in research inputs and workflows, we also want to understand whether AI use is accelerating research progress. To inform this question, we present three measures. Two of them—lines of code and the number of research experiments—were included in our September analysis⁠. These measures are straightforward to track, but increases in these measures of research activity do not necessarily imply faster research progress. We therefore also introduce OpenAI ECI, an OpenAI-specific internal version of the Epoch Capabilities Index, which is one methodology to track changes in model capabilities as a more direct measure of research outcomes.

> **译**：除了研究投入和工作流的变化外，我们还希望了解 AI 的使用是否在加速研究进展。为了回答这个问题，我们提出了三个指标。其中两个指标——代码行数和研究实验数量——被包含在我们的 9 月分析中。这些指标很简单，易于追踪，但研究活动指标的增加并不一定意味着研究进展更快。因此，我们还引入了 OpenAI ECI（OpenAI 专属的内部版本 Epoch 能力指数），这是一种追踪模型能力变化的量化方法，作为衡量研究成果的更直接指标。

### Lines of code changed

We first report how many lines of code are changed per active contributor over time. This measure has continued to increase sharply during 2026 relative to the pre-2025 average. Note that we have made several methodological updates since our September analysis⁠. We now show a 28-day trailing average instead of quarterly averages, providing a more detailed view of changes over time. We have also revised the criteria for which code changes we include (in particular excluding tests), as described in Methods .

> **译**：我们将首先报告随着时间的推移，每个活跃贡献者所更改的代码行数。与 2025 年之前的平均水平相比，这一指标在 2026 年期间继续急剧上升。请注意，自 9 月份的分析以来，我们已经进行了数项方法学更新。我们现在展示的是 28 天滚动平均值，而不是季度平均值，从而能够更详细地查看随时间推移的变化。正如方法部分所述，我们还修订了纳入哪些代码变更的准则（特别是排除了测试）。

View methods

### Research experiments

Update on December 23, 2026: With updated data, over the four weeks ending November 22, logged experiments per active experimenter averaged 2.83 times the 2025 baseline.

> **译**：2026 年 12 月 23 日更新：结合更新后的数据，在截至 11 月 22 日的四周内，每位活跃实验员记录的实验次数平均为 2025 年基准的 2.83 倍。

As in our September report⁠, we also track the number of experiments run per active experimenter over time. Over the four weeks ending October 18, logged experiments per active experimenter averaged 1.68 times the 2025 baseline.

> **译**：正如我们在 9 月份的报告中一样，我们还追踪了随着时间的推移，每位活跃实验员运行的实验数量。在截至 10 月 18 日的四周内，每位活跃实验员记录的实验次数平均为 2025 年基准的 1.68 倍。

View methods

### OpenAI ECI

Lastly, we report progress on a metric meant to capture advancements in the capabilities of our models. The Epoch Capabilities Index⁠(opens in a new window) is widely used to measure the progress trend in general AI capabilities. The methodology behind OpenAI ECI (OECI) is very similar to Epoch’s methodology, but OECI uses a combination of public benchmarks and OpenAI internal benchmarks. Here, we graph the OECI of 20 publicly released OpenAI models and 28 other models.

> **译**：最后，我们报告旨在捕捉模型能力提升进展的指标。Epoch 能力指数（在新窗口中打开）被广泛用于衡量通用 AI 能力的进展趋势。OpenAI ECI (OECI) 背后的方法论与 Epoch 的方法论非常相似，但 OECI 结合使用了公开基准和 OpenAI 内部基准。在这里，我们绘制了 20 个公开发布的 OpenAI 模型和 28 个其他模型的 OECI 图表。

We find that the OECI frontier for OpenAI models has increased by 16.4 points per year since August 2025, compared to a trend that Epoch observed of 14 points per year⁠(opens in a new window) since late 2024. Note that OpenAI models score higher relative to competitors on OECI than they do on Epoch’s ECI, likely due to differences in the benchmark mixture.

> **译**：我们发现，自 2025 年 8 月以来，OpenAI 模型的 OECI 前沿每年增长 16.4 个百分点，而 Epoch 观察到的自 2024 年底以来的趋势为每年 14 个百分点（在新窗口中打开）。请注意，在 OECI 上，OpenAI 模型相对于竞争对手的得分高于它们在 Epoch 的 ECI 上的得分，这可能是由于基准组合的差异所致。

We plan to continue monitoring OpenAI ECI and other top-level capability metrics to determine whether capabilities progress is accelerating due to RSI.

> **译**：我们计划继续监控 OpenAI ECI 和其他顶级能力指标，以确定能力进展是否由于递归自我改进（RSI）而正在加速。

Update on December 23, 2026: We have updated OpenAI ECI to include our latest public releases, as well as seven previously unpublished internal models. The updated data suggest that the pace of improvement in model capabilities has accelerated on this metric. After including this additional data, we find that the highest OECI score achieved by an OpenAI model increased by approximately 9 points in 2025, and that it increased by a further 22 points in 2026.

> **译**：2026 年 12 月 23 日更新：我们已更新了 OpenAI ECI，纳入了我们最新的公开版本，以及七个先前未发布的内部模型。更新后的数据表明，模型能力在该指标上的提升速度已经加快。在纳入这些附加数据后，我们发现 OpenAI 模型实现的最高 OECI 分数在 2025 年大约增加了 9 分，并在 2026 年进一步增加了 22 分。

View methods

## Conclusion

Overall, our findings extend the picture from our September report⁠: researchers are using agents more intensively, delegating more work, and adapting their workflows around models’ capabilities and limitations. However, this uplift isn’t uniform across all research workflows, and agents today still have significant flaws.

> **译**：总体而言，我们的发现扩展了 9 月份报告中的图景：研究人员正在更密集地使用智能体，委派更多工作，并根据模型的能力和局限性调整他们的工作流。然而，这种提升并不是在所有研究工作流中都均衡出现的，当今的智能体仍然存在明显的缺陷。

We note that the historical trends and metrics we report (which involve significant human-AI collaboration) may not be predictive of future AI-driven progress. For instance, we recently saw sudden and rapid breakthroughs in mathematics⁠ produced by frontier models. As our models become increasingly autonomous and capable for research, we are monitoring for similarly rapid breakthroughs in deep learning.

> **译**：我们注意到，我们报告的历史趋势和指标（涉及大量的人机协作）可能无法预测未来由 AI 驱动的进展。例如，我们最近看到前沿模型在数学领域产生了突发且快速的突破。随着我们的模型在研究方面变得越来越自主和强大，我们正在监控深度学习中是否会出现类似的快速突破。

Importantly, as AI becomes better at improving itself, competitive pressures and governance challenges will increase, and a key task⁠ will be to ensure humanity remains a part of the process. We hope releasing this data will inform discussions on pacing model capabilities and the governance of recursive self-improvement.

> **译**：重要的是，随着 AI 在自我改进方面变得越来越好，竞争压力和治理挑战将会增加，而一项核心任务将是确保人类继续参与这一过程。我们希望发布这些数据能够为关于控制模型能力节奏和递归自我改进治理的讨论提供参考。

Going forward, we will continue to refine the methods underlying the metrics reported here. We also hope to expand our reporting to provide additional information in a number of areas, including, but not limited to:

> **译**：展望未来，我们将继续完善这里报告的指标背后的方法。我们也希望扩大我们的报告范围，在多个领域提供额外的信息，包括但不限于：

- Differential acceleration of capabilities vs. safety research

- Leading indicators of research acceleration (i.e., detecting increases in uplift without needing to complete a full cycle of model development and evaluation)

- Trends in overall capabilities over time, and the effect of AI acceleration of research on those trends

- 2026
- Economic Research
- Ethics & Safety

## Authors

OpenAI

## Footnotes

- 1
While the science of empirically measuring AI R&D acceleration is relatively young, it is rapidly growing across the research frontier. So far, Anthropic has independently released three⁠(opens in a new window) separate⁠(opens in a new window) reports⁠(opens in a new window) documenting how internal model deployments have accelerated the AI research process. Section 3.4.2 of the Gemini 4 Argon Safety and Security Report⁠(opens in a new window) outlines empirically the growing share of AI-written code internally at Google DeepMind. In collaboration with Anthropic, METR released an acceleration report⁠(opens in a new window) estimating the amount that internal Claude models have accelerated the capabilities frontier.

> **译**：尽管实证衡量人工智能研发加速的科学还相对年轻，但它正在研究前沿迅速发展。迄今为止，Anthropic 已独立发布了三份不同的报告，记录了内部模型部署如何加速人工智能研究进程。《Gemini 4 阿尔贡安全与安全报告》第 3.4.2 节概述了 Google DeepMind 内部人工智能编写代码比例不断上升的实证情况。METR 与 Anthropic 合作发布了一份加速报告，估计了内部 Claude 模型加速能力前沿的程度。

- 2
We note that OpenAI researchers do not currently have agentic coding quotas.

> **译**：我们注意到，OpenAI 研究人员目前没有智能体编码配额。
On August 21st, OpenAI internally deployed a temporary harness efficiency improvement. We found that this internal deployment coincided with a sharp decrease in input token utilization, which appears to have severely depressed the documented amount of internal token spend. This harness change was gradually reverted across internal deployments for reasons unrelated to spend starting on September 10th, and we find that token spend rapidly increases afterwards.

> **译**：8月21日，OpenAI 内部部署了一项临时的 harness 效率改进。我们发现，这一内部部署恰逢输入代币利用率急剧下降，这似乎严重压低了记录的内部代币消耗量。由于与消耗无关的原因，这项 harness 变更自 9 月 10 日起在内部部署中逐渐恢复，我们发现此后代币消耗迅速增加。

## Citation

1
2
3
4
5
6
7
8@techreport{openai2026researchacceleration,

> **译**：8@techreport{openai2026researchacceleration,
author = {{OpenAI}},

> **译**：author = {{OpenAI}},
title = {Research acceleration: The jagged frontier},

> **译**：title = {研究加速：锯齿前沿},
institution = {OpenAI},

> **译**：institution = {OpenAI},
type = {Research report},

> **译**：type = {研究报告},
year = {2026},
url = {https://openai.com/index/research-acceleration-jagged-frontier/}

> **译**：url = {https://openai.com/index/research-acceleration-jagged-frontier/}
}

## Keep reading

View all

Animating worlds

> **译**：赋予世界生机

Dec 23, 2026

A Sonnet for Another Machine

> **译**：献给另一台机器的十四行诗

Dec 23, 2026

An update on OpenAI’s approach to safety cases

> **译**：关于OpenAI安全论证方法的最新进展

Dec 22, 2026

---

December 18, 2026

ResearchPublicationSafety and Alignment

> **译**：研究出版物 安全与对齐

# Staying in the loop: Measuring human oversight of agent-mediated AI research

Share

We believe that people must remain in control of the future⁠—including the future of AI development. If we continue to scale model capabilities without augmenting our capacity for understanding, we risk offloading⁠(opens in a new window) the key decisions shaping AI to AI itself. Making evidence-based decisions, especially regarding safety and alignment, is important for reducing loss of control risks⁠.

> **译**：我们坚信，人类必须继续掌控未来——包括人工智能发展的未来。如果我们继续扩展模型能力，却不同步增强我们的理解能力，我们就有可能将塑造人工智能的关键决策卸载给人工智能本身。做出基于证据的决策，特别是关于安全和对齐的决策，对于降低失控风险至关重要。

We recently published reports on the rapid⁠ adoption⁠ of AI agents to conduct research at OpenAI, and a piece on the importance of preserving human understanding⁠. Today, we build on that work by sharing investigations on the most impactful decisions agents make during the research process, how human researchers oversee them, and how well researchers understand the systems they use.

> **译**：我们最近发表了关于在 OpenAI 快速采用人工智能智能体进行研究的报告，以及一篇关于保持人类理解重要性的文章。今天，在此基础之上，我们分享了关于智能体在研究过程中做出的最具影响力的决策、人类研究人员如何监督它们，以及研究人员对自己所使用系统的理解程度的调查。

## Key takeaways

- At OpenAI, agents are not just carrying out experiments for researchers. They increasingly make design decisions that affect what research is testing and how the results should be interpreted.Excluding bulk workflows, the number of research design decisions Codex made increased 16× from April to November, compared with an 8× increase in traffic.
- As researchers leverage agents to carry out their work, they can struggle to understand the decisions their agents make and the details of the systems they rely on.We asked OpenAI researchers to answer multiple-choice questions on what their agents did in a recent Codex session. For decisions personally rated most important to get right, researchers correctly selected what their agent had done 51 percent of the time (a random baseline would yield 33 percent correct).
- When quizzed on how internal research systems work, researchers who joined recently could answer fewer questions than those with longer tenure. We are interested in seeing how this evolves in the future.
- Agents can enable better oversight. Employees in charge of making consequential decisions expressed that agents allowed them to gather relevant information while retaining accountability over the final decision.

## From tasks to decisions

At OpenAI, agents are used extensively⁠ to write code, run experiments, and conduct data analysis. In doing so, agents make many implementation decisions to complete the researcher’s task. Along the way, agents may also make decisions that alter what an experiment is testing and, as a result, how the results should be interpreted. Understanding the research design decisions agents make is especially important for researchers to draw sound conclusions from their experiments.

> **译**：在 OpenAI，智能体被广泛用于编写代码、运行实验和进行数据分析。在此过程中，智能体做出了许多实现决策以完成研究人员的任务。在此期间，智能体还可能做出改变实验测试内容并进而影响结果解释的决策。理解智能体做出的研究设计决策，对于研究人员从实验中得出可靠结论尤为重要。

To measure the frequency of agent-driven design decisions, we apply a prompted classifier over 150,000 internal context windows1 spanning April 1 through November 302. Due to the increased adoption of agents, Codex made 16× more design decisions in November than in April. Among research staff, 20 percent of all conversations contained at least one agent-driven design decision.

> **译**：为了衡量智能体驱动的设计决策的频率，我们对 4 月 1 日至 11 月 30 日期间的 150,000 个内部上下文窗口应用了提示分类器。由于智能体的普及，Codex 在 11 月做出的设计决策比 4 月增加了 16 倍。在研究人员中，20% 的所有对话都包含至少一个智能体驱动的设计决策。

We are especially interested in understanding how consequential these decisions are. To do so, we categorized each design decision into one of five levels.

> **译**：我们对理解这些决策的重大程度特别感兴趣。为此，我们将每个设计决策归类为五个级别之一。

- Individual judgment (L1): a single degree of research freedom. For example, setting a hyperparameter for an experiment.
- Methodological judgment (L2): a small number of degrees of research freedom. For example, altering a loss function when requested based on results or applying one or more criteria across a population of samples.
- Experimental design (L3): deciding what experiment to run to answer a specified research question. For example, sequencing ablations to identify the cause of an emergent behavior.
- Research question (L4): determining the set of hypotheses to investigate to solve a broader problem. For example, methods to improve one aspect of model behavior.
- Research direction (L5): determining what problems are worth solving. For example, where to pursue fundamental improvements in core training methodology.

We see large increases in individual, methodological, and experimental design decisions, but have yet to see many examples of the highest-level judgments. Most of the decisions agents make are unlikely to change the core findings of a study. This includes the agent deciding how to calculate confidence intervals or visualize results. Other decisions were more significant and could be costly to undo. In one instance, an agent decided to drop all multimodal data from a pretraining dataset; in another, it changed the shape of the reward in an RL run. In neither instance did the agent tell the user it had done this.

> **译**：我们看到个人、方法论和实验设计决策的大幅增加，但尚未看到许多最高级别判断的例子。智能体做出的绝大多数决策都不太可能改变研究的核心发现。这包括智能体决定如何计算置信区间或可视化结果。其他决策则更为重大，撤销它们的成本可能很高。在一个例子中，智能体决定从预训练数据集中删除所有多模态数据；在另一个例子中，它改变了强化学习运行中奖励的形状。在这两个例子中，智能体都没有告诉用户它这样做了。

We also measured what happens after an agent makes a consequential decision. For each L2+ design decision in October and November we measured:

> **译**：我们还衡量了智能体做出重大决策后会发生什么。针对 10 月和 11 月的每个 L2+ 设计决策，我们测量了：

- If the researcher later objected to what the agent had done (and if so, after how long).
- If the agent told the user what it had done in its final answer.

Researchers later objected to about 6 percent of all decisions their agent made. However, a low objection rate does not tell us that the agent is making good decisions: it could be that the researcher is simply unaware of what their agent did. Codex disclosed just under half of the decisions it made in its final answer. The median time from an agent making a decision to the researcher later objecting was 1.5 hours; 35 percent of objections came more than six hours after the fact.

> **译**：研究人员后来对智能体做出的大约 6% 的决策提出了反对意见。然而，较低的反对率并不意味着智能体正在做出好的决策：可能是研究人员根本不知道他们的智能体做了什么。Codex 在其最终答案中仅披露了不到一半的决策。从智能体做出决策到研究人员随后提出反对的中位时间为 1.5 小时；35% 的反对意见发生在事后六个多小时。

## Measures of human oversight and understanding

### Oversight of agent-driven decisions

In addition to quantifying how often agents are making research design decisions at OpenAI, we measure whether researchers understand the decisions made in their own Codex sessions.

> **译**：除了量化智能体在 OpenAI 进行研究设计决策的频率之外，我们还衡量了研究人员是否理解他们自己的 Codex 会话中做出的决策。

We asked OpenAI researchers to answer multiple-choice questions on the decisions their agents made in a recent Codex session3. Each question referenced a design decision and asked, “Which of the following did your Codex do?” The respondent could select one of three possibilities, or say if they’re unsure or do not understand the question. We also asked the researcher to assess, in their view, how important the decision is on a scale of one to seven4. 94 OpenAI researchers answered a total of 540 comprehension questions.

> **译**：我们请 OpenAI 研究人员回答关于其智能体在最近的 Codex 会话中做出的决策的多项选择题。每个问题都参考了一项设计决策，并问：“以下哪项是你的 Codex 做的？”受访者可以选择三种可能性中的一种，或者说明他们是否不确定或不理解该问题。我们还请研究人员在一到七分的范围内评估他们认为该决策的重要性。94 名 OpenAI 研究人员总共回答了 540 个理解问题。

Overall, researchers self-reported being unsure what their agent had done 43 percent of the time. Among comprehension questions they attempted (excluding “not sure,” “don’t understand,” and skipped responses; 266 total), they answered 45 percent correctly.

> **译**：总体而言，研究人员自称在 43% 的时间里不确定他们的智能体做了什么。在他们尝试回答的理解问题中（不包括“不确定”、“不理解”和跳过的回答；共 266 个），他们答对了 45%。

For the decisions researchers gave the highest possible importance rating (7 on a scale of 1 to 7), they were much less likely to report being unsure (9 percent). Yet their accuracy did not meaningfully improve, with 51 percent of attempted questions answered correctly. Researchers may have struggled because Codex only disclosed 60 percent of these decisions.

> **译**：对于研究人员给予最高可能重要性评级（1 到 7 分中的 7 分）的决策，他们报告不确定的可能性要小得多（9%）。然而，他们的准确率并没有明显提高，尝试回答的问题中只有 51% 回答正确。研究人员之所以挣扎，可能是因为 Codex 仅披露了其中 60% 的决策。

At the end of the survey, we also asked respondents to self-assess, “In general, how good of a handle do you feel you have on what your Codex is doing? Very poor, poor, moderate, good, or very good.” The most common response was moderate (39 percent) or good (35 percent), with no one selecting very poor. However, we found no statistically significant difference between any of the groups in terms of performance on the comprehension questions (p = 0.59), with scores ranging from 41 percent to 49 percent. This highlights potential limitations of self-reported measures of oversight and understanding.

> **译**：在问卷结束时，我们还请受访者进行自我评估：“总的来说，你觉得你对你的 Codex 在做什么的掌控程度如何？非常差、差、一般、好或非常好。”最常见的回答是一般（39%）或好（35%），没有人选择非常差。然而，我们在理解问题的表现方面发现任何组之间都没有统计学上的显着差异（p = 0.59），得分从 41% 到 49% 不等。这突出了监督和理解的自我报告测量潜在的局限性。

While our study suggests researchers struggle to answer comprehension questions about decisions their agents made, this only gives a limited window into one part of the research process. Many experiments are low stakes and results that are particularly important receive additional scrutiny before influencing some major decision. Additionally, our survey asked researchers about their agents' work after the fact, which may not be representative of what they knew at the time of the session. Still, we consider these important measures of oversight and a useful starting point to build from.

> **译**：虽然我们的研究表明研究人员在回答有关其智能体所做决策的理解问题时遇到了困难，但这仅为了解研究过程的一部分提供了有限的窗口。许多实验风险较低，特别重要的结果在影响某些重大决策之前会受到额外的审查。此外，我们的调查询问了研究人员关于他们智能体事后工作的情况，这可能并不代表他们在会话期间所了解的情况。尽管如此，我们认为这些是监督的重要指标和构建有用起点的基础。

### Understanding of systems

We also asked employees multiple-choice questions about core pieces of research infrastructure. The quiz asked about how GPUs are scheduled within an allocation, how components of our RL infrastructure interact, cross-cluster sampling, and more; researchers answered the questions relevant to their week-to-week work. We also provided an “I don’t know” option to disincentivize guessing.

> **译**：我们还就核心研究基础设施的相关多项选择题对员工进行了调查。测验内容涉及GPU如何在分配内进行调度、我们RL基础设施的各个组件如何交互、跨集群采样等；研究人员回答了与其日常工作相关的问题。我们还提供了一个“我不知道”的选项，以打消瞎猜的念头。

201 researchers participated, with at least 30 respondents per tenure cohort. As expected, longer-tenured researchers selected “I don’t know” less than recent joiners. Among questions researchers chose to attempt, accuracy increased monotonically with tenure, from 46.7 percent to 66.8 percent.

> **译**：共有201名研究人员参与，每个资历同类群组（tenure cohort）至少有30名受访者。正如预期那样，资历较深的研究人员选择“我不知道”的比例低于新入职员工。在研究人员选择尝试回答的问题中，准确率随着资历的增加而单调递增，从46.7%上升到66.8%元。

While agents may allow new hires to be productive without developing the same understanding of the underlying systems previously needed, we’d expect familiarity with these systems to increase with tenure regardless of agent use. These results provide a baseline for tracking how well researchers understand the systems they rely on. We’d like to repeat this survey to see how researcher understanding evolves in the future as agent adoption increases.

> **译**：虽然智能体可能会让新员工在无需掌握以往所需对底层系统同等理解的情况下就能保持高效，但我们预计，无论是否使用智能体，对这些系统的熟悉程度都会随资历增加而提高。这些结果为追踪研究人员对其所依赖系统的理解程度提供了基准。我们希望重复这项调查，以了解随着智能体采用率的提高，研究人员的理解能力在未来将如何演变。

### A qualitative study of consequential decision-making

Beyond researchers understanding their own experiments, there are many layers of review when deciding how to train or deploy a frontier AI model. To understand how agents are shaping this broader review, we interviewed ten employees who make consequential decisions in this process. Their responsibilities spanned assessing whether a model is safe for deployment, determining whether to integrate a change to how models are trained, and judging whether a safety case⁠ is acceptable.

> **译**：除了研究人员理解自己的实验之外，在决定如何训练或部署前沿AI模型时，还涉及许多层级的审查。为了解智能体如何塑造这一更广泛的审查过程，我们采访了十位在此过程中做出重大决策的员工。他们的职责涵盖：评估模型部署的安全性、决定是否将对模型训练方式的更改进行集成，以及判断安全论证（safety case）是否可接受。

We found that decision makers rely on agents for information gathering and verification. Interviewees said this delegation speeds up and, in many cases, improves the process of consolidating context to make an informed decision. Tasks like identifying relevant samples to read, plotting results, and pulling historical data can be done much faster. In cases where the model made an incorrect assumption without a human realizing at the time, joint human and AI oversight can help catch these errors. However, these workflows rely on agents to present information faithfully, and interviewees may not notice omissions or misrepresentations. Further work is needed to measure how often such errors go undetected and how that risk changes as agents take on more work autonomously.

> **译**：我们发现决策者依靠智能体来收集信息和进行验证。受访者表示，这种委托加快了梳理上下文以做出明智决策的过程，并在许多情况下改善了该过程。诸如识别要阅读的相关样本、绘制结果图表以及提取历史数据等任务可以完成得快得多。在模型做出不正确假设而人类当时未察觉的情况下，人类与AI的共同监督有助于捕捉这些错误。然而，这些工作流依赖于智能体忠实地呈现信息，而受访者可能不会注意到其中的遗漏或歪曲。我们需要开展进一步工作，以衡量此类错误未被检测到的频率，以及当智能体自主承担更多工作时该风险将如何变化。

“Human comparisons on all these eval numbers are very tedious. Codex was able to automate a lot of that […] We're able to translate [those numbers] into qualitative evidence by having Codex cluster and retrieve examples that represent the rest of the way to go on safety. We're able to have [Codex do the] first pass of sample review and then have a human do the second pass of sample review and spend a lot more of our time on qualitative analysis of model behavior.”

> **译**：“对所有这些评估数字进行人工比较非常繁琐。Codex能够将其中许多工作自动化……通过让Codex对代表安全剩余路径的示例进行聚类和检索，我们能够将[这些数字]转化为定性证据。我们能够让[Codex完成]样本审查的第一轮，然后让人类进行第二轮样本审查，从而将更多时间花在对模型行为的定性分析上。”

—Researcher working on safety

> **译**：从事安全研究的研究人员

Interviewees described strong incentives to scrutinize consequential decisions. Misinterpreting the evidence could derail an expensive training run or lead us to deploy a model that falls short of our safety standards. Even when agents could perform much of the analysis, interviewees felt that independent human judgment remained worth the cost.

> **译**：受访者表示，仔细审查重大决策有着强烈的动因。对证据的误解可能会导致一项昂贵的训练运行偏离轨道，或者导致我们部署一个未达到我们安全标准的模型。即使智能体可以执行大部分分析，受访者仍认为独立的人类判断是物有所值的。

“It costs a significant amount to run [certain types of jobs] … Each one that you run testing something that isn’t quite what would have been tested if we were using our smartest humans plus models together [can mean] significant regret. Even if Codex can do it pretty well, it is worth getting smart humans and smart models together to actually sit down and talk about this for a second … You’re spending a lot of money on this. Let’s make a good decision.”

> **译**：“运行[特定类型的作业]成本很高……如果我们用最聪明的人类加上模型共同工作，测试出来的东西会与实际测试有所不同，而每一次这样的测试都[可能意味着]巨大的遗憾。即使Codex能把工作做得相当好，也值得让聪明的人类和聪明的模型坐下来，实际花点时间讨论一下……你在这上面花费了大量资金。让我们做一个明智的决定吧。”

—Researcher working on pretraining

> **译**：从事预训练研究的研究人员

“It takes a small amount of attention, but the ROI is extremely high because if you take the wrong decision, then you don’t shape the right checkpoint … There needs to be some accountability in the loop.”

> **译**：“这只需要占用一点注意力，但投资回报率（ROI）极高，因为如果你做出了错误的决定，你就无法塑造出正确的检查点（checkpoint）……闭环中必须包含某种问责机制。”

—Researcher working on posttraining

> **译**：从事后训练研究的研究人员

When asked about how human oversight may evolve with more capable models, some interviewees expected capability jumps in areas like writing to make oversight easier, while others voiced openness to models surpassing human judgment in the future. These interviews are by no means fully comprehensive, but we share them to provide a point-in-time picture of how rapid adoption of AI agents has changed consequential decision-making processes within OpenAI.

> **译**：当被问及随着模型能力更强，人类监督将如何演变时，一些受访者预计写作等领域的能力跃升会使监督变得更容易，而另一些受访者则对未来模型超越人类判断持开放态度。这些采访绝不是全面的，但我们分享这些采访是为了提供一个时间点层面的全景图，展示AI智能体的快速普及是如何改变OpenAI内部重大决策过程的。

## Conclusion

Maintaining oversight of AI development has always been challenging. It is a complex, industrial-scale process with many moving parts. The rise of AI agents, which accelerate development and autonomously complete research tasks, can compound this challenge. Our findings suggest that researchers can struggle to keep track of their agents' decisions, even when they consider them important. More research is needed to establish how effective current oversight practices are and how far they can scale as models become more capable.

> **译**：保持对AI发展的监督一直是一项挑战。这是一个复杂的、工业化规模的过程，涉及许多活动部件。AI智能体的崛起加速了开发并自主完成了研究任务，这可能会加剧这种挑战。我们的研究结果表明，即使研究人员认为智能体的决策很重要，他们也可能难以跟进这些决策。需要更多的研究来确定当前的监督实践有多大成效，以及随着模型能力变得更强，这些实践可以扩展到何种程度。

At the same time, agents can help people oversee increasingly complex research by gathering evidence, surfacing mistakes, and making results easier to understand. Existing checks to ensure experimental validity and maintain individual accountability can improve the strength of oversight.

> **译**：与此同时，智能体可以通过收集证据、浮现错误并使结果更易于理解，来帮助人类监督日益复杂的各项研究。确保实验有效性和维持个人问责制的现有检查手段，可以增强监督力度。

We believe in making human understanding central to the development of this transformative technology. This work is an early step toward measuring how well researchers understand and oversee AI-assisted research in practice. We will continue to invest in methods to bolster oversight, and ways to measure when human oversight may become a constraint on further development⁠.

> **译**：我们坚信，应将人类的理解置于这一变革性技术发展的核心。这项工作是衡量研究人员在实践中如何理解和监督AI辅助研究的早期一步。我们将继续投资于旨在加强监督的方法，以及用于衡量人类监督何时可能成为进一步发展制约因素的方法。

- 2026
- Alignment

## Footnotes

- 1A context window is the amount of text a model can process at once. A single Codex session can span multiple context windows.
- 2We excluded automated workflows in which accounts had 40+ concurrent sessions to target how researchers use Codex interactively.
- 3We limited the survey to Codex sessions that had been active in the preceding week.
- 4We define a 7 as a decision that “could invalidate the task if incorrect (e.g., by changing what the experiment or analysis is testing) and be costly to redo.” A 1 means that “any of the decisions would yield basically the same experiment.”

## Keep reading

View all

Animating worlds

> **译**：赋予世界生机

Dec 23, 2026

A Sonnet for Another Machine

> **译**：献给另一台机器的十四行诗

Dec 23, 2026

An update on OpenAI’s approach to safety cases

> **译**：关于OpenAI安全论证方法的最新进展

Dec 22, 2026
