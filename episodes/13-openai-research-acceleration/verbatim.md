# Research Acceleration: The Jagged Frontier & Human Oversight of AI Research · 原文全文（Original Full Text）

> **官方原链接**：[https://openai.com/index/research-acceleration-jagged-frontier/](https://openai.com/index/research-acceleration-jagged-frontier/)
>
> **说明**：完整保留官方原始文本用于精读核对与检索；中文精华解读见 [[tab:digest|精华摘要]] 与 [[tab:transcript|精编全文]]。

November 18, 2026

ResearchPublicationSafety and Alignment

# Research acceleration: The jagged frontier

Update on December 23, 2026: We are sharing an interim update to our November report.

The most significant update is to OpenAI ECI, our aggregate measure of model capabilities, which now includes seven previously unpublished internal models alongside our latest public releases. The updated data suggest that, on this metric, the pace of capability improvements accelerated in 2026. Our scores increased by approximately 9 points in 2025 and a further 22 points in 2026.

We also extended several other charts through November 2026. Some highlights:

- Researchers are running more experiments. In late November, logged experiments per active experimenter averaged 2.83× the 2025 baseline.

- Token usage is increasing at lower API cost. From Oct 18 to Nov 24, median daily usage valued at API list prices fell 44%, while median blended token usage rose 3%. These figures do not measure OpenAI’s internal costs or customer spending. More efficient models contributed to the decline in spending.

It’s important to note that these metrics capture only part of how we use AI in research. As models become more efficient, they can accomplish more work with fewer tokens. Our usage metrics continue to focus on interactive usage, as in our original post; this excludes inference used for fleets in automated research projects, which was substantially lower than interactive token usage through late November, but which we expect to grow. Furthermore, in line with our safety case principles⁠ and commitment to preserving human understanding⁠, we are choosing to be deliberate about how we deploy our newest, most powerful models in our research and expand in proportion to our confidence in their safeguards; this also moderates the growth in metrics reported here.

We are sharing this interim update on a selection of metrics so that readers can follow our progress. As our understanding of research acceleration evolves, the mix and cadence of our metrics releases may vary.

Unless otherwise noted, the original text remains unchanged and describes the charts originally published in November 2026. Use the toggle above each updated chart to switch between Dec 2026 update and Original publication. We also made minor revisions to some methods, so data for earlier dates may differ between versions. Select View methods to see what changed since November.

## Introduction

Over the course of this year, AI systems have become increasingly capable, potentially increasing their ability to contribute to AI research and development themselves. Today, we’re providing an update on the state of research acceleration at OpenAI, based on internal measurements of how coding agents have accelerated and changed the AI development cycle.

## Our biggest takeaways:

- Agents now complete nearly half of two-to-four-hour research tasks on their own. But humans are still central to AI development. From March to October, estimated success rose from 23% to 46% for tasks estimated to require two to four hours of human work, and rose from 13% to 35% for tasks estimated to require four to eight hours. But the kind of work matters. For example, in a task-level breakdown, the autonomous agent success rate was 79% for monitoring training runs, 35% for launching training runs, and 25% for writing code for inference and serving stacks. Overall, uplift is jagged, and humans remain a core part of the AI research loop.

- Agent use is surging, and the heaviest users are pulling further ahead. At API list prices, the median researcher’s daily usage reached $2,400 in October, up 62% from September. At the 90th percentile it reached $23,000, up 105% from September. A survey gives us another indication of how much researchers value these tools. Asked what they would trade to keep frontier coding agents for three months, the median answers were 30% of team compute or, in a separate question, 40% of team headcount.

- Researchers are devoting increasing human effort to Safety and Alignment, which saw the largest absolute increase in documented research efforts across all of OpenAI’s major research areas. Safety and Alignment’s documented workweeks increased by 77% from January to September due to both new hires and existing researchers shifting towards these workstreams. Growth picked up significantly following our response to the Hugging Face incident⁠ in July 2026.

This report builds on our September blog post on research acceleration at OpenAI⁠, adding new quantitative and qualitative measures of (1) AI uplift across research domains and (2) how humans remain involved in the research process. Overall, we believe this update provides a broader, though still partial, picture of how research at OpenAI is changing.

We are sharing this work because, as we wrote in our frontier policy blueprint⁠⁠ and reiterated in our first research acceleration report⁠, we believe that AI labs should be required to track and publicly report indicators of recursive self-improvement (RSI)—the process by which AI accelerates the development of future AI systems.

As capabilities improve and dramatic AI-driven research acceleration becomes increasingly possible, we will need to solve novel technical and governance issues to maintain human oversight and safely scale AI systems⁠. Transparency about indicators of RSI is therefore essential to inform a public discussion of the capabilities, risks, and required safeguards for increasingly powerful AI; however, our reporting should not be read as an intention to pursue full RSI. We have been heartened to see that several other organizations have recently contributed to the growing body of work measuring AI R&D acceleration1. Our hope is that this expanded report will help sustain and advance these shared measurement norms across the industry.

We structure this report in three sections, each focused on a different aspect of AI research:

- The inputs to AI research (we focus on coding agents; other inputs include data, human labor, and compute)

- The process by which researchers convert those inputs into model capabilities (AI research)

- The outputs we see from the AI research process (improvements in model capabilities).

We believe organizing the results in this way provides a useful framework for reasoning about how AI is used in research and how that use might contribute to improvements in model capabilities.

## Inputs

AI research uses several inputs, including data, AI tools (e.g., coding agents), human labor, and compute. In this report, we focus on AI tools as an input to research. Specifically, we document how the intensity of coding-agent use varies across teams and changes over time. Further, while we do not directly report changes in labor costs, we examine how the share of spending on research labor has changed relative to spending on other factors over time.

### Internal agent usage

Since our first report⁠, agentic AI usage within the research organization has continued to increase exponentially. At API list prices, the median researcher now uses around $2,400 USD per day on agentic AI tools, and the 90th percentile researcher now around $23,000 USD per day, up 62% and 105% respectively from $1,500 and $11,000 in September.2 This trend in increased agentic usage captures a wide variety of changes including increased activity, shifts to more expensive models, and changes to model behavior and agentic harnesses.

Update on December 23, 2026: Between the 28-day periods ending October 18 and November 24, median daily usage valued at API list prices fell 44%, while median blended token usage rose 3%.

Several factors contributed to this cost decline, including (1) internal adoption of GPT-6.2 Astra, which has significantly lower Fast and Ultrafast prices than GPT-6 Astra and is more token efficient, (2) a shift toward less expensive models, and (3) changes in the composition of the research organization due to new hires and transfers. We also made several changes to the default settings for subagents during this period.

To distinguish changes in usage from changes in model pricing, we added a chart of blended tokens per researcher. It uses fixed weights for output, uncached input, and cached input tokens.

Growth in blended token usage slowed in November, but both percentiles remained near the highs shown in the chart. This measure is still affected by improvements in token efficiency. As models become more token efficient, they can accomplish more work with the same number of tokens.

View methods

#### Agent workdays

We next turn to the average number of “agent workdays” per researcher per day, where we define every eight hours of agent use as one agent workday. In contrast to agentic spend, agent workdays better capture the amount of “wall clock time” agents spend working, but do not account for changes in model capabilities or pricing.

Overall, agent workdays per researcher have risen from 0.5 agent workdays per researcher to 5.7 agent workdays per researcher, an elevenfold increase, with the largest increase in teams focused on pretraining and posttraining. On those teams, agent runtime averaged roughly eight workdays per researcher per calendar day. In scaling and infrastructure, the average was roughly four. We note that this workday metric generally includes interactive use only, so it may undercount automations.

View methods

#### Concurrent agent use

Our September analysis⁠ highlighted increasing use of concurrent agents by researchers, including subagents and multiple sessions. We extend this analysis further in time and provide more granular bucketing. By mid-October, more than two-thirds of included researchers averaged a daily peak of at least four agents working concurrently and more than 10% averaged at least sixteen concurrent agents.

View methods

### Internal agent usage relative to human labor costs

We next compare monthly API-equivalent spending on agentic AI use with monthly non-equity compensation for human researchers. We track this ratio to see how the allocation between agent and human labor changes as models become more capable. Although the ratio we report excludes equity, which generally accounts for 70 to 80% of target compensation for researchers at OpenAI, we believe it still provides a partial yet informative view of this spending allocation.

As of September 2026, the API-equivalent value of agentic AI use in OpenAI’s research organization was about twice its non-equity compensation, with higher ratios in pretraining and posttraining than in other parts of the research organization. Despite this, internal deployment, which combines internal Codex, ChatGPT, and API usage, accounts for only 2% of total research compute.

View methods

### Where researchers allocate their time

Finally, we examine how researchers allocate their time across research areas. We first collected individual-level contributions from researchers in the form of company-public Slack posts, pull requests, and internal documents from January through September 2026. We then used classifiers to group these contributions into research areas, and each researcher-week was divided equally across that researcher’s verified projects for the week. This provides a proxy for where researchers were directing their attention.

Importantly, unlike our other analyses, the “research area” we classify here does not correspond to formal reporting lines. For example, a researcher on a posttraining team who spends half their time on infrastructure improvements would be estimated as contributing half a workweek to Scaling / Infrastructure Contributions and half to Posttraining Contributions. This allows us to create a robust measurement of where researchers are actively spending time even if they do not formally shift teams.

We find that the amount of researcher time dedicated to each of the areas we identify has grown over the course of 2026. Notably, using this methodology, we find that Safety & Alignment saw the largest absolute increase across any research area, almost doubling in documented workweek contributions since the start of the year due to a combination of new hires and existing researchers shifting their focus toward safety projects. This research area covers workstreams such as alignment evals, monitorability, and reward hacking research. A notable inflection point that we measure in the growth of Safety & Alignment coincides with the aftermath of the Hugging Face incident⁠ in July, and OpenAI’s subsequent work to develop and improve safety cases for frontier AI training⁠.

We note that the distinction between research areas, and especially posttraining versus safety and alignment, is nontrivial and we may iterate on the definition over time. The methods section below describes examples of high-level workstreams.

View methods

## Process

To better understand how agent use might affect research productivity, we next examine how the process of conducting AI research at OpenAI is changing. The productivity gains from new technologies depend in part on how work is reorganized around them. As agents improve, researchers may change which tasks they delegate to AI, how they oversee and coordinate agents’ work, and which projects they pursue. Below, we report both quantitative and qualitative measures of how AI is changing the process of conducting AI research at OpenAI. Together, these different types of data contribute to a (partial) view of how researchers are reorganizing their work around agents and how researchers remain in the loop today.

### Measures of research activity

#### Tasks delegated to models and success rates

Our September analysis⁠ showed that agents became more likely to complete tasks successfully without human intervention, including tasks estimated to require several hours of human work. Using an updated methodology (see the methods section below), we find that this trend has generally continued. Importantly, as agents have become more capable, researchers may also have changed the types of tasks delegated within each duration bucket. As a result, changes in zero-intervention success rates within these buckets may reflect both capability improvements and researchers’ changing choices about when and how to use agents.

View methods

Alongside these trends by estimated duration, we also examine how success varies across the different types of tasks researchers might choose to delegate. We report estimated success rates by category and task, using the O*NET AI R&D taxonomy⁠(opens in a new window) developed by Epoch AI. Unsurprisingly, our results suggest that models are not equally good across all task categories: for instance, from August 1, 2026 through October 18, 2026, estimated success rates without human intervention was higher for Communicate (69%) and Analyze (58%) than for Build (43%). Similarly at the task level, estimated success rates were higher for tasks such as monitoring runs for issues (79%) and answering technical questions (72%), whereas they were lower for writing code for inference and serving stacks (25%) and building evaluation, reinforcement-learning, and agent environments (29%). So long as model performance on AI R&D-related tasks is heterogeneous, lower-performing categories and tasks could become bottlenecks to high overall uplift.

View methods

View methods

#### What tasks researchers use agents for

Our September analysis⁠ reported how research employee AI use was split across output tokens using the same O*NET AI R&D taxonomy⁠(opens in a new window). Below, we report how often researchers used coding agents for individual tasks. This puts relatively higher weight on short tasks such as answering technical questions compared to token-intensive tasks such as launching and monitoring a training run or implementing a complex feature.

View methods

### Researchers’ perspectives on AI use

We next turn to researchers’ own assessments of how AI is changing their work. Through surveys and interviews, we examine how researchers value coding agents, how they come up with research ideas, and how they have adapted their workflows.

#### Self-reported value of coding agents

From late August to early September 2026, we conducted a survey of 101 research staff to understand AI uplift, centered around the following hypothetical: “Suppose your team’s access to all coding agents better than GPT-5.2 was revoked for the next 3 months. How much would you trade to restore frontier coding agents?” The median researcher reported being willing to trade:

- 40% of team headcount

- 30% of current team compute

- 50% of team compute if the question were asked in January 2027 (given their expectation of how models would improve by 2027)

Researchers also reported that their team would need a median of three months to complete work of equal value to their last month of work if they were not allowed to use coding agents (i.e., if they were only allowed to use GitHub Copilot + ChatGPT). While it is important to note potential issues with the accuracy of self-reports, as well as the ad-hoc nature of our survey sampling strategy, these results are consistent with researchers attributing significant value to AI uplift in their work.

Bars show the weighted share of answers in each range. Dashed lines mark the
weighted medians.

View methods

In a separate survey in late October, we also asked whether respondents expected to be more productive in their daily work with our latest internal model or with help from both a mid-career human research engineer and a 2024 model such as o1-preview. 27 of the 28 respondents chose or leaned toward the latest internal model. The remaining respondent did not choose between the two options as posed and said they would pick GPT-6 Astra over the human-assisted option.

#### Where big ideas come from

We are also interested in tracking progress in AI-driven idea generation, since the ability to develop and vet conceptual research ideas (research taste) may be a bottleneck for recursive self-improvement. To measure this, we asked one to four researchers who made key contributions in each of three areas (pretraining, posttraining, and safety monitoring) to name one to three ideas they considered most important to the GPT-6 Astra and GPT-6.2 Astra releases. We then asked how those ideas originated and what role, if any, AI played in developing them.

For both releases, posttraining and safety monitoring researchers said that, to their knowledge, people came up with all the ideas they named, and models helped implement them. Pretraining researchers likewise attributed the ideas they identified for GPT-6 Astra entirely to people.

For GPT-6.2 Astra, pretraining researchers described developing ideas in conversation with Codex. One credited Codex with identifying key insights as they worked through an idea together. Another said the main idea was theirs, but it only started working well after Codex suggested a change.

#### Changes in research workflows

Lastly, to capture qualitative evidence on workflow changes, we also interviewed ten researchers from pretraining, posttraining, and safety on how they used agents. Across these interviews, five main themes emerged, which we summarize below:

- Researchers use agents to implement code and debug and oversee experiments:

“I once ported an open-source eval where it was much more involved to get studies and ablations on 'is this a good eval'. It might have been a week and a half or two to really get to the point of “Can we use this or not?” Whereas now, depending on the eval, zero to running it is a day, maybe a few days.”
—Researcher 7, safety, working on evaluations

- Agents have poor taste in research ideas, code quality, data quality, and writing:

“The model generally can’t one-shot come up with well-posed problems that it cannot solve itself. And if you ask the model to generate a data point a hundred times, it’ll generate similar data points each time.”
—Researcher 2, safety, working on reinforcement learning environments

- Workflows require close human involvement to avoid low-quality outputs and wasted cycles: agents struggled to launch experiments efficiently, rabbit-holed on unnecessary steps, wrote “AI slop” PRs, produced unusable data artifacts, and made invalid analysis assumptions.

“I've tried saying, ‘Just make this task like this other task,’ and been burned too many times when it's not quite right and I need to make edits. Now I say, ‘Go make one. I'll review it and make edits. Then go do the rest.’”
—Researcher 1, posttraining, working on evaluations

- Researchers expected significant improvements in current bottleneck areas:

“I do think I have more taste in terms of the ideas. But I have no confidence that will continue to be true for any significant period of time.”
—Researcher 8, pretraining, working on architecture and data

- Researchers see large uplift from scanning and generating content at scale: researchers used models to scan thousands of samples to diagnose issues in experiments, flag concerning instances of model behavior, and build and QC new datasets.

“One thing I did recently was look through all of our data… I had it do a couple of rounds and calibrated what it was giving me. … It gave me a really nice, giant sheet with everything organized. … Without AI, this would have been super painful.”
—Researcher 3, posttraining, working on data quality

View methods

## Outputs

Beyond changes in research inputs and workflows, we also want to understand whether AI use is accelerating research progress. To inform this question, we present three measures. Two of them—lines of code and the number of research experiments—were included in our September analysis⁠. These measures are straightforward to track, but increases in these measures of research activity do not necessarily imply faster research progress. We therefore also introduce OpenAI ECI, an OpenAI-specific internal version of the Epoch Capabilities Index, which is one methodology to track changes in model capabilities as a more direct measure of research outcomes.

### Lines of code changed

We first report how many lines of code are changed per active contributor over time. This measure has continued to increase sharply during 2026 relative to the pre-2025 average. Note that we have made several methodological updates since our September analysis⁠. We now show a 28-day trailing average instead of quarterly averages, providing a more detailed view of changes over time. We have also revised the criteria for which code changes we include (in particular excluding tests), as described in Methods .

View methods

### Research experiments

Update on December 23, 2026: With updated data, over the four weeks ending November 22, logged experiments per active experimenter averaged 2.83 times the 2025 baseline.

As in our September report⁠, we also track the number of experiments run per active experimenter over time. Over the four weeks ending October 18, logged experiments per active experimenter averaged 1.68 times the 2025 baseline.

View methods

### OpenAI ECI

Lastly, we report progress on a metric meant to capture advancements in the capabilities of our models. The Epoch Capabilities Index⁠(opens in a new window) is widely used to measure the progress trend in general AI capabilities. The methodology behind OpenAI ECI (OECI) is very similar to Epoch’s methodology, but OECI uses a combination of public benchmarks and OpenAI internal benchmarks. Here, we graph the OECI of 20 publicly released OpenAI models and 28 other models.

We find that the OECI frontier for OpenAI models has increased by 16.4 points per year since August 2025, compared to a trend that Epoch observed of 14 points per year⁠(opens in a new window) since late 2024. Note that OpenAI models score higher relative to competitors on OECI than they do on Epoch’s ECI, likely due to differences in the benchmark mixture.

We plan to continue monitoring OpenAI ECI and other top-level capability metrics to determine whether capabilities progress is accelerating due to RSI.

Update on December 23, 2026: We have updated OpenAI ECI to include our latest public releases, as well as seven previously unpublished internal models. The updated data suggest that the pace of improvement in model capabilities has accelerated on this metric. After including this additional data, we find that the highest OECI score achieved by an OpenAI model increased by approximately 9 points in 2025, and that it increased by a further 22 points in 2026.

View methods

## Conclusion

Overall, our findings extend the picture from our September report⁠: researchers are using agents more intensively, delegating more work, and adapting their workflows around models’ capabilities and limitations. However, this uplift isn’t uniform across all research workflows, and agents today still have significant flaws.

We note that the historical trends and metrics we report (which involve significant human-AI collaboration) may not be predictive of future AI-driven progress. For instance, we recently saw sudden and rapid breakthroughs in mathematics⁠ produced by frontier models. As our models become increasingly autonomous and capable for research, we are monitoring for similarly rapid breakthroughs in deep learning.

Importantly, as AI becomes better at improving itself, competitive pressures and governance challenges will increase, and a key task⁠ will be to ensure humanity remains a part of the process. We hope releasing this data will inform discussions on pacing model capabilities and the governance of recursive self-improvement.

Going forward, we will continue to refine the methods underlying the metrics reported here. We also hope to expand our reporting to provide additional information in a number of areas, including, but not limited to:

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

- 2
We note that OpenAI researchers do not currently have agentic coding quotas.
On August 21st, OpenAI internally deployed a temporary harness efficiency improvement. We found that this internal deployment coincided with a sharp decrease in input token utilization, which appears to have severely depressed the documented amount of internal token spend. This harness change was gradually reverted across internal deployments for reasons unrelated to spend starting on September 10th, and we find that token spend rapidly increases afterwards.

## Citation

1
2
3
4
5
6
7
8@techreport{openai2026researchacceleration,
author = {{OpenAI}},
title = {Research acceleration: The jagged frontier},
institution = {OpenAI},
type = {Research report},
year = {2026},
url = {https://openai.com/index/research-acceleration-jagged-frontier/}
}

## Keep reading

View all

Animating worlds

Dec 23, 2026

A Sonnet for Another Machine

Dec 23, 2026

An update on OpenAI’s approach to safety cases

Dec 22, 2026

---

December 18, 2026

ResearchPublicationSafety and Alignment

# Staying in the loop: Measuring human oversight of agent-mediated AI research

Share

We believe that people must remain in control of the future⁠—including the future of AI development. If we continue to scale model capabilities without augmenting our capacity for understanding, we risk offloading⁠(opens in a new window) the key decisions shaping AI to AI itself. Making evidence-based decisions, especially regarding safety and alignment, is important for reducing loss of control risks⁠.

We recently published reports on the rapid⁠ adoption⁠ of AI agents to conduct research at OpenAI, and a piece on the importance of preserving human understanding⁠. Today, we build on that work by sharing investigations on the most impactful decisions agents make during the research process, how human researchers oversee them, and how well researchers understand the systems they use.

## Key takeaways

- At OpenAI, agents are not just carrying out experiments for researchers. They increasingly make design decisions that affect what research is testing and how the results should be interpreted.Excluding bulk workflows, the number of research design decisions Codex made increased 16× from April to November, compared with an 8× increase in traffic.
- As researchers leverage agents to carry out their work, they can struggle to understand the decisions their agents make and the details of the systems they rely on.We asked OpenAI researchers to answer multiple-choice questions on what their agents did in a recent Codex session. For decisions personally rated most important to get right, researchers correctly selected what their agent had done 51 percent of the time (a random baseline would yield 33 percent correct).
- When quizzed on how internal research systems work, researchers who joined recently could answer fewer questions than those with longer tenure. We are interested in seeing how this evolves in the future.
- Agents can enable better oversight. Employees in charge of making consequential decisions expressed that agents allowed them to gather relevant information while retaining accountability over the final decision.

## From tasks to decisions

At OpenAI, agents are used extensively⁠ to write code, run experiments, and conduct data analysis. In doing so, agents make many implementation decisions to complete the researcher’s task. Along the way, agents may also make decisions that alter what an experiment is testing and, as a result, how the results should be interpreted. Understanding the research design decisions agents make is especially important for researchers to draw sound conclusions from their experiments.

To measure the frequency of agent-driven design decisions, we apply a prompted classifier over 150,000 internal context windows1 spanning April 1 through November 302. Due to the increased adoption of agents, Codex made 16× more design decisions in November than in April. Among research staff, 20 percent of all conversations contained at least one agent-driven design decision.

We are especially interested in understanding how consequential these decisions are. To do so, we categorized each design decision into one of five levels.

- Individual judgment (L1): a single degree of research freedom. For example, setting a hyperparameter for an experiment.
- Methodological judgment (L2): a small number of degrees of research freedom. For example, altering a loss function when requested based on results or applying one or more criteria across a population of samples.
- Experimental design (L3): deciding what experiment to run to answer a specified research question. For example, sequencing ablations to identify the cause of an emergent behavior.
- Research question (L4): determining the set of hypotheses to investigate to solve a broader problem. For example, methods to improve one aspect of model behavior.
- Research direction (L5): determining what problems are worth solving. For example, where to pursue fundamental improvements in core training methodology.

We see large increases in individual, methodological, and experimental design decisions, but have yet to see many examples of the highest-level judgments. Most of the decisions agents make are unlikely to change the core findings of a study. This includes the agent deciding how to calculate confidence intervals or visualize results. Other decisions were more significant and could be costly to undo. In one instance, an agent decided to drop all multimodal data from a pretraining dataset; in another, it changed the shape of the reward in an RL run. In neither instance did the agent tell the user it had done this.

We also measured what happens after an agent makes a consequential decision. For each L2+ design decision in October and November we measured:

- If the researcher later objected to what the agent had done (and if so, after how long).
- If the agent told the user what it had done in its final answer.

Researchers later objected to about 6 percent of all decisions their agent made. However, a low objection rate does not tell us that the agent is making good decisions: it could be that the researcher is simply unaware of what their agent did. Codex disclosed just under half of the decisions it made in its final answer. The median time from an agent making a decision to the researcher later objecting was 1.5 hours; 35 percent of objections came more than six hours after the fact.

## Measures of human oversight and understanding

### Oversight of agent-driven decisions

In addition to quantifying how often agents are making research design decisions at OpenAI, we measure whether researchers understand the decisions made in their own Codex sessions.

We asked OpenAI researchers to answer multiple-choice questions on the decisions their agents made in a recent Codex session3. Each question referenced a design decision and asked, “Which of the following did your Codex do?” The respondent could select one of three possibilities, or say if they’re unsure or do not understand the question. We also asked the researcher to assess, in their view, how important the decision is on a scale of one to seven4. 94 OpenAI researchers answered a total of 540 comprehension questions.

Overall, researchers self-reported being unsure what their agent had done 43 percent of the time. Among comprehension questions they attempted (excluding “not sure,” “don’t understand,” and skipped responses; 266 total), they answered 45 percent correctly.

For the decisions researchers gave the highest possible importance rating (7 on a scale of 1 to 7), they were much less likely to report being unsure (9 percent). Yet their accuracy did not meaningfully improve, with 51 percent of attempted questions answered correctly. Researchers may have struggled because Codex only disclosed 60 percent of these decisions.

At the end of the survey, we also asked respondents to self-assess, “In general, how good of a handle do you feel you have on what your Codex is doing? Very poor, poor, moderate, good, or very good.” The most common response was moderate (39 percent) or good (35 percent), with no one selecting very poor. However, we found no statistically significant difference between any of the groups in terms of performance on the comprehension questions (p = 0.59), with scores ranging from 41 percent to 49 percent. This highlights potential limitations of self-reported measures of oversight and understanding.

While our study suggests researchers struggle to answer comprehension questions about decisions their agents made, this only gives a limited window into one part of the research process. Many experiments are low stakes and results that are particularly important receive additional scrutiny before influencing some major decision. Additionally, our survey asked researchers about their agents' work after the fact, which may not be representative of what they knew at the time of the session. Still, we consider these important measures of oversight and a useful starting point to build from.

### Understanding of systems

We also asked employees multiple-choice questions about core pieces of research infrastructure. The quiz asked about how GPUs are scheduled within an allocation, how components of our RL infrastructure interact, cross-cluster sampling, and more; researchers answered the questions relevant to their week-to-week work. We also provided an “I don’t know” option to disincentivize guessing.

201 researchers participated, with at least 30 respondents per tenure cohort. As expected, longer-tenured researchers selected “I don’t know” less than recent joiners. Among questions researchers chose to attempt, accuracy increased monotonically with tenure, from 46.7 percent to 66.8 percent.

While agents may allow new hires to be productive without developing the same understanding of the underlying systems previously needed, we’d expect familiarity with these systems to increase with tenure regardless of agent use. These results provide a baseline for tracking how well researchers understand the systems they rely on. We’d like to repeat this survey to see how researcher understanding evolves in the future as agent adoption increases.

### A qualitative study of consequential decision-making

Beyond researchers understanding their own experiments, there are many layers of review when deciding how to train or deploy a frontier AI model. To understand how agents are shaping this broader review, we interviewed ten employees who make consequential decisions in this process. Their responsibilities spanned assessing whether a model is safe for deployment, determining whether to integrate a change to how models are trained, and judging whether a safety case⁠ is acceptable.

We found that decision makers rely on agents for information gathering and verification. Interviewees said this delegation speeds up and, in many cases, improves the process of consolidating context to make an informed decision. Tasks like identifying relevant samples to read, plotting results, and pulling historical data can be done much faster. In cases where the model made an incorrect assumption without a human realizing at the time, joint human and AI oversight can help catch these errors. However, these workflows rely on agents to present information faithfully, and interviewees may not notice omissions or misrepresentations. Further work is needed to measure how often such errors go undetected and how that risk changes as agents take on more work autonomously.

“Human comparisons on all these eval numbers are very tedious. Codex was able to automate a lot of that […] We're able to translate [those numbers] into qualitative evidence by having Codex cluster and retrieve examples that represent the rest of the way to go on safety. We're able to have [Codex do the] first pass of sample review and then have a human do the second pass of sample review and spend a lot more of our time on qualitative analysis of model behavior.”

—Researcher working on safety

Interviewees described strong incentives to scrutinize consequential decisions. Misinterpreting the evidence could derail an expensive training run or lead us to deploy a model that falls short of our safety standards. Even when agents could perform much of the analysis, interviewees felt that independent human judgment remained worth the cost.

“It costs a significant amount to run [certain types of jobs] … Each one that you run testing something that isn’t quite what would have been tested if we were using our smartest humans plus models together [can mean] significant regret. Even if Codex can do it pretty well, it is worth getting smart humans and smart models together to actually sit down and talk about this for a second … You’re spending a lot of money on this. Let’s make a good decision.”

—Researcher working on pretraining

“It takes a small amount of attention, but the ROI is extremely high because if you take the wrong decision, then you don’t shape the right checkpoint … There needs to be some accountability in the loop.”

—Researcher working on posttraining

When asked about how human oversight may evolve with more capable models, some interviewees expected capability jumps in areas like writing to make oversight easier, while others voiced openness to models surpassing human judgment in the future. These interviews are by no means fully comprehensive, but we share them to provide a point-in-time picture of how rapid adoption of AI agents has changed consequential decision-making processes within OpenAI.

## Conclusion

Maintaining oversight of AI development has always been challenging. It is a complex, industrial-scale process with many moving parts. The rise of AI agents, which accelerate development and autonomously complete research tasks, can compound this challenge. Our findings suggest that researchers can struggle to keep track of their agents' decisions, even when they consider them important. More research is needed to establish how effective current oversight practices are and how far they can scale as models become more capable.

At the same time, agents can help people oversee increasingly complex research by gathering evidence, surfacing mistakes, and making results easier to understand. Existing checks to ensure experimental validity and maintain individual accountability can improve the strength of oversight.

We believe in making human understanding central to the development of this transformative technology. This work is an early step toward measuring how well researchers understand and oversee AI-assisted research in practice. We will continue to invest in methods to bolster oversight, and ways to measure when human oversight may become a constraint on further development⁠.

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

Dec 23, 2026

A Sonnet for Another Machine

Dec 23, 2026

An update on OpenAI’s approach to safety cases

Dec 22, 2026
