# Why We Think (Lil'Log) · 原文全文（Original Full Text）

> **原文链接**：[https://lilianweng.github.io/posts/2025-05-01-thinking/](https://lilianweng.github.io/posts/2025-05-01-thinking/)
>
> **说明**：完整保留英文原文以便中英对照核查；中文精编见 [[tab:digest|精华摘要]] 与 [[tab:transcript|精编全文]]。

# Why We Think

Date: May 1, 2025 | Estimated Reading Time: 40 min | Author: Lilian Weng

> **译**：日期：2025年5月1日 | 预计阅读时间：40分钟 | 作者：Lilian Weng

Table of Contents

> **译**：目录

- Motivation

Analogy to Psychology

> **译**：心理学类比

- Computation as a Resource

- Latent Variable Modeling

- Thinking in Tokens

Branching and Editing

> **译**：分支与修改

Parallel Sampling

> **译**：并行采样

- Sequential Revision

- RL for Better Reasoning

- External Tool Use

- Thinking Faithfully

Does the Model Tell What it Thinks Faithfully

> **译**：模型是否忠实地表达其真实想法

- Optimization Pressure on CoT: Good or Bad?

- Thinking in Continuous Space

Recurrent Architecture

> **译**：循环架构

- Thinking Tokens

- Thinking as Latent Variables

Expectation-Maximization

> **译**：期望最大化算法

- Iterative Learning

- Scaling Laws for Thinking Time

- What’s for Future

- Citation

- References

Special thanks to John Schulman for a lot of super valuable feedback and direct edits on this post.

> **译**：特别感谢 John Schulman 对本文提出的许多极其宝贵的反馈和直接修改。

Test time compute (Graves et al. 2016, Ling, et al. 2017, Cobbe et al. 2021) and Chain-of-thought (CoT) (Wei et al. 2022, Nye et al. 2021), have led to significant improvements in model performance, while raising many research questions. This post aims to review recent developments in how to effectively use test-time compute (i.e. “thinking time”) and why it helps.

> **译**：测试时算力（Graves 等人，2016；Ling 等人，2017；Cobbe 等人，2021）和思维链（CoT）（Wei 等人，2022；Nye 等人，2021）显著提升了模型性能，同时也引发了许多研究问题。本文旨在回顾近期关于如何有效利用测试时算力（即“思考时间”）及其为何有效的发展。

# Motivation#

Enabling models to think for longer can be motivated in a few different ways.

> **译**：促使模型进行更长时间思考的动机可以从几个不同的角度来理解。

## Analogy to Psychology#

The core idea is deeply connected to how humans think. We humans cannot immediately provide the answer for "What's 12345 times 56789?". Rather, it is natural to spend time pondering and analyzing before getting to the result, especially for complex problems. In Thinking, Fast and Slow (Kahneman, 2013), Daniel Kahneman characterizes human thinking into two modes, through the lens of the dual process theory :

> **译**：核心思想与人类思考方式紧密相连。我们人类无法立刻说出“12345 乘以 56789 等于多少？”的答案。相反，在得出结果之前，花时间进行琢磨和分析是很自然的，尤其是面对复杂问题时。丹尼尔·卡尼曼（Daniel Kahneman）在《思考，快与慢》（2013）一书中，通过双系统理论的视角将人类思考划分为两种模式：

- Fast thinking (System 1) operates quickly and automatically, driven by intuition and emotion while requiring little to no effort.

- Slow thinking (System 2) demands deliberate, logical thought and significant cognitive efforts. This mode of thinking consumes more mental energy and requires intentional engagement.

Because System 1 thinking is fast and easy, it often ends up being the main decision driver, at the cost of accuracy and logic. It naturally relies on our brain’s mental shortcuts (i.e., heuristics) and can lead to errors and biases. By consciously slowing down and taking more time to reflect, improve and analyze, we can engage in System 2 thinking to challenge our instincts and make more rational choices.

> **译**：由于系统 1 的思考快速且轻松，它往往最终成为主要的决策驱动力，代价则是牺牲了准确性和逻辑性。它自然地依赖于我们大脑的心理捷径（即启发式），从而可能导致错误和偏见。通过有意识地放慢速度，花更多时间去反思、改进和分析，我们可以启用系统 2 的思考来挑战直觉，做出更理性的选择。

## Computation as a Resource#

One view of deep learning, is that neural networks can be characterized by the amount of computation and storage they can access in a forward pass, and if we optimize them to solve problems using gradient descent, the optimization process will figure out how to use these resources–they’ll figure out how to organize these resources into circuits for calculation and information storage. From this view, if we design an architecture or system that can do more computation at test time, and we train it to effectively use this resource, it’ll work better.

> **译**：深度学习的一种观点认为，神经网络的特征可以由其在单次前向传播中能够访问的计算量和存储量来定义，如果我们通过梯度下降来优化它们解决问题，优化过程就会弄清楚如何利用这些资源——它们会弄清楚如何将这些资源组织成用于计算和信息存储的电路。从这个观点来看，如果我们设计一个能够在测试时进行更多计算的架构或系统，并训练它有效地利用这一资源，它的工作效果就会更好。

In Transformer models, the amount of computation (flops) that the model does for each generated token is roughly 2 times the number of parameters. For sparse models like mixture of experts (MoE), only a fraction of the parameters are used in each forward pass, so computation = 2 * parameters / sparsity, where sparsity is the fraction of experts active.

> **译**：在 Transformer 模型中，模型为生成的每个 Token 所执行的计算量（FLOPs）大约是参数量的 2 倍。对于混合专家模型（MoE）等稀疏模型，每次前向传播只使用了一部分参数，因此计算量 = 2 * 参数量 / 稀疏度，其中稀疏度是指激活专家的比例。

On the other hand, CoT enables the model to perform far more flops of computation for each token of the answer that it is trying to compute. In fact, CoT has a nice property that it allows the model to use a variable amount of compute depending on the hardness of the problem.

> **译**：另一方面，思维链（CoT）使模型能够为其试图计算的答案的每一个 Token 执行更多的计算 FLOPs。事实上，CoT 具有一个很好的特性，即它允许模型根据问题的难度使用可变的算力。

## Latent Variable Modeling#

A classic idea in machine learning is to define a probabilistic model with a latent (hidden) variable $z$ and a visible variable $y$, where $y$ is given to our learning algorithm. Marginalizing (summing) over the possible values of the latent variable allows us to express a rich distribution over the visible variables, $P(y) = \sum_{z \sim P(z)} P(y \mid z)$. For example, we can model the distribution over math problems and solutions by letting $x$ denote a problem statement, $y$ be ground truth answer or proof, and $z$ as a free-form thought process that leads to the proof. The marginal probability distribution to optimize would be $P(y \mid x) = \sum_{z \sim p(z\mid x)} P(y \mid x, z)$

> **译**：机器学习中的一个经典思想是定义一个概率模型，它包含一个潜（隐藏）变量 $z$ 和一个可见变量 $y$，其中 $y$ 是提供给我们的学习算法的。对潜变量的可能取值进行边缘化（求和），使我们能够表达关于可见变量的丰富分布 \(P(y) = \sum_{z \sim P(z)} P(y \mid z)\)。例如，我们可以通过让 $x$ 表示问题陈述，$y$ 表示真实答案或证明，$z$ 表示导向证明的自由形式思考过程，来对数学问题和解答的分布进行建模。要优化的边缘概率分布将是 \(P(y \mid x) = \sum_{z \sim p(z\mid x)} P(y \mid x, z)\)。

The latent variable perspective is particularly useful for understanding methods that involve collecting multiple parallel CoTs or searching over the CoT–these algorithms can be seen as sampling from the posterior $P(z \mid x, y)$. This view also suggests the benefits of using the log loss $\log P(y \mid x)$ as the target objective to optimize, as the log loss objective has been so effective in pretraining.

> **译**：潜变量视角对于理解涉及收集多个并行 CoT 或在 CoT 上进行搜索的方法特别有用——这些算法可以被视为从后验分布 \(P(z \mid x, y)\) 中进行采样。这种观点还表明了使用对数损失 \(\log P(y \mid x)\) 作为要优化的目标函数的益处，因为对数损失目标在预训练中已被证明非常有效。

# Thinking in Tokens#

The strategy of generating intermediate steps before generating short answers, particularly for math problems, was explored by Ling, et al. 2017, who introduced the AQUA-RAT dataset, and then expanded by Cobbe et al. 2021, who introduced the Grade School Math (GSM) dataset. Cobbe et al. train a generator with supervised learning on human-written solutions and verifiers that predict the correctness of a candidate solution; they can then search over these solutions. Nye et al. (2021) experimented with intermediate thinking tokens as “scratchpads” and Wei et al. (2022) coined the now-standard term chain-of-thought (CoT).

> **译**：在生成简短答案之前生成中间步骤的策略，特别针对数学问题，由 Ling 等人（2017）进行了探索，他们推出了 AQUA-RAT 数据集，随后由 Cobbe 等人（2021）进行了扩展，他们推出了小学数学（GSM）数据集。Cobbe 等人通过对人类编写的解答进行监督学习来训练生成器，并训练预测候选解答正确性的验证器；然后他们可以在这些解答中进行搜索。Nye 等人（2021）尝试将中间思考 Token 用作“草稿纸”（scratchpads），而 Wei 等人（2022）创造了现已成为标准的术语——思维链（CoT）。

Early work on improving CoT reasoning involved doing supervised learning on human-written reasoning traces or model-written traces filtered for answer correctness, where the latter can be seen as a rudimentary form of reinforcement learning (RL). Some other work found that one could significantly boost math performance of instruction tuned models by prompting them appropriately, with "think step by step" (Kojima et al. 2022) or more complex prompting to encourage the model to reflect on related knowledge first (Yasunaga et al. 2023).

> **译**：早期关于改进 CoT 推理的工作包括：对人类编写的推理轨迹或经过答案正确性过滤的模型编写轨迹进行监督学习，其中后者可以看作是强化学习（RL）的雏形。其他一些工作发现，通过使用适当的提示词，例如“一步一步思考”（Kojima 等人，2022）或更复杂的提示词来鼓励模型首先反思相关知识（Yasunaga 等人，2023），可以显著提升指令微调模型的数学性能。

Later work found that the CoT reasoning capabilities can be significantly improved by doing reinforcement learning on a dataset of problems with automatically checkable solutions, such as STEM problems with short answers, or coding tasks that can be checked with unit tests (Zelikman et al. 2022, Wang et al., 2023, Liu et al., 2023). This approach rose to prominence with the announcement of o1-preview, o3, and the R1 tech report (DeepSeek-AI, 2025), which showed that a simple recipe where a policy gradient algorithm could lead to strong performance.

> **译**：后来的工作发现，通过在具有可自动检查解法的问题数据集上进行强化学习（例如具有简短答案的 STEM 问题，或可以通过单元测试检查的编程任务），可以显著提升 CoT 推理能力（Zelikman 等人，2022；Wang 等人，2023；Liu 等人，2023）。随着 o1-preview、o3 以及 DeepSeek-R1 技术报告（DeepSeek-AI，2025）的发布，这种方法崭露头角，它们表明策略梯度算法这一简单的配方便能带来强劲的性能。

Chain-of-thought prompting leads to higher success rate of solving math problems. Larger models benefit more from thinking time. (Image source: Wei et al. 2022)

> **译**：思维链提示词带来了更高的数学问题求解成功率。更大的模型从思考时间中受益更多。（图片来源：Wei 等人，2022）

## Branching and Editing#

The fundamental intent of test-time compute is to adaptively modify the model’s output distribution at test time. There are various ways of utilizing test time resources for decoding to select better samples and thus alter the model’s predictions towards a more desired distribution. Two main approaches for improving the decoding process are parallel sampling and sequential revision.

> **译**：测试时算力的根本意图是在测试时自适应地修改模型的输出分布。有多种方法可以利用测试时的解码资源来选择更好的样本，从而将模型的预测改变为更理想的分布。改进解码过程的两种主要方法是并行采样和顺序修正。

- Parallel sampling generates multiple outputs simultaneously, meanwhile providing guidance per step with process reward signals or using verifiers to judge the quality at the end. It is the most widely adopted decoding method to improve test time performance, such as best-of-$N$ or beam search. Self-consistency (Wang et al. 2023) is commonly used to select the answer with majority vote among multiple CoT rollouts when the ground truth is not available.

- Sequential revision adapts the model’s responses iteratively based on the output in the previous step, asking the model to intentionally reflect its existing response and correct mistakes. The revision process may have to rely on a fine-tuned model, as naively relying on the model’s intrinsic capability of self-correction without external feedback may not lead to improvement (Kamoi et al. 2024, Huang et al. 2024).

Parallel sampling is simple, intuitive and easier to implement, but bounded by the model capability of whether it can achieve the correct solution in one-go. Sequential explicitly asks the model to reflect on mistakes but it is slower and requires extra care during implementation as it does run the risk of correct predictions being modified to be incorrect or introducing other types of hallucinations. These two methods can be used together. Snell et al. (2024) showed that easier questions benefit from purely sequential test-time compute, whereas harder questions often perform best with an optimal ratio of sequential to parallel compute.

> **译**：并行采样简单、直观且易于实现，但受限于模型能否一次性得到正确解的能力。顺序修正则显式地让模型反思错误，但它的速度较慢，并且在实现时需要格外小心，因为它确实存在将正确预测修改为不正确预测或引入其他类型幻觉的风险。这两种方法可以结合使用。Snell 等人（2024）表明，较简单的问题受益于纯粹的顺序测试时算力，而较难的问题通常在使用顺序与并行算力的最优比例时表现最好。

Illustration of parallel sampling vs sequential revision.

> **译**：并行采样与顺序修正的对比示意图。

### Parallel Sampling#

Given a generative model and a scoring function that we can use to score full or partial samples, there are various search algorithms we can use to find a high scoring sample. Best-of-$N$ is the simplest such algorithm: one just collects $N$ independent samples and chooses the highest-ranking sample according to some scoring function. Beam search is a more sophisticated search algorithm that makes the search process more adaptive, spending more sampling computation on more promising parts of the solution space.

> **译**：给定一个生成模型和一个可用于对完整或部分样本进行评分的评分函数，我们可以使用各种搜索算法来寻找高评分样本。Best-of-$N$ 是其中最简单的算法：人们只需收集 $N$ 个独立样本，并根据某种评分函数选择排名最高的样本。束搜索（Beam search）是一种更复杂的搜索算法，它使搜索过程更具自适应性，在解空间中更有希望的部分投入更多的采样计算。

Beam search maintains a set of promising partial sequences and alternates between extending them and pruning the less promising ones. As a selection mechanism, we can use a process reward model (PRM; Lightman et al. 2023) to guide beam search candidate selection. Xie et al. (2023) used LLM to evaluate how likely its own generated reasoning step is correct, formatted as a multiple-choice question and found that per-step self-evaluation reduces accumulative errors in multi-step reasoning during beam search decoding. Besides, during sampling, annealing the temperature helps mitigate aggregated randomness. These experiments by Xie et al. achieved 5-6% improvement on few-shot GSM8k, AQuA and StrategyQA benchmarks with the Codex model. Reward balanced search (short for “REBASE”; Wu et al. 2025) separately trained a process reward model (PRM) to determine how much each node should be expanded at each depth during beam search, according to the softmax-normalized reward scores. Jiang et al. (2024) trained their PRM, named “RATIONALYST”, for beam search guidance on synthetic rationales conditioned on a large amount of unlabelled data. Good rationales are filtered based on whether they help reduce the neg log-prob of true answer tokens by a threshold, when comparing the difference between when the rationales is included in the context vs not. At inference time, RATIONALYST provides process supervision to the CoT generator by helping estimate log-prob of next reasoning steps (“implicit”) or directly generating next reasoning steps as part of the prompt (“explicit”).

> **译**：束搜索（beam search）维护了一组有前景的部分序列，并在扩展它们与剪枝较差序列之间交替进行。作为一种选择机制，我们可以使用过程奖励模型（PRM；Lightman 等人，2023）来指导束搜索候选的挑选。Xie 等人（2023）利用 LLM 以多项选择题的形式评估其自身生成的推理步骤正确的概率，发现每步自我评估减少了束搜索解码过程中多步推理的累积误差。此外，在采样过程中，逐渐降低温度（annealing temperature）有助于缓解聚合的随机性。Xie 等人的这些实验在使用 Codex 模型的小样本 GSM8k、AQuA 和 StrategyQA 基准测试上取得了 5-6% 的提升。奖励平衡搜索（简称“REBASE”；Wu 等人，2025）分别训练了一个过程奖励模型（PRM），根据 softmax 归一化的奖励分数，决定束搜索中每个节点在每个深度应扩展多少。Jiang 等人（2024）训练了名为“RATIONALYST”的 PRM，用于在基于大量未标记数据的合成推理过程（rationales）上指导束搜索。通过比较将推理过程包含在上下文中与否时的差异，根据推理过程是否有助于将真实答案标记的负对数概率降低超过一个阈值来过滤优质推理过程。在推理时，RATIONALYST 通过帮助估计下一步推理步骤的对数概率（“隐式”）或直接生成下一步推理步骤作为提示词的一部分（“显式”），为 CoT 生成器提供过程监督。

Beam search decoding guided by LLM self-evaluation per reasoning step. (Image source: Xie et al. 2023)

> **译**：由 LLM 每步推理自我评估指导的束搜索解码。（图片来源：Xie 等人，2023 年）

Interestingly, it is possible to trigger the emergent chain-of-thought reasoning paths without explicit zero-shot or few-shot prompting. Wang & Zhou (2024) discovered that if we branch out at the first sampling tokens by retaining the top $k$ tokens with highest confidence, measured as the difference between top-1 and top-2 candidates during sampling, and then continue these $k$ sampling trials with greedy decoding onward, many of these sequences natively contain CoT. Especially when CoT does appear in the context, it leads to a more confident decoding of the final answer. To calculate the confidence of the final answer, the answer span needs to be identified by task-specific heuristics (e.g. last numerical values for math questions) or by prompting the model further with "So the answer is". The design choice of only branching out at the first token is based on the observation that early branching significantly enhances the diversity of potential paths, while later tokens are influenced a lot by previous sequences.

> **译**：有趣的是，无需显式的零样本或小样本提示词，也有可能触发涌现的思维链推理路径。Wang 和 Zhou（2024）发现，如果我们通过在第一步采样时保留置信度最高的前 \(k\) 个标记（在采样期间测量为 top-1 与 top-2 候选之间的差异）来进行分支，然后从这点开始继续这 \(k\) 次采用贪婪解码的采样试验，其中许多序列会原生包含 CoT。特别是当 CoT 确实出现在上下文中时，它会带来对最终答案更高置信度的解码。为了计算最终答案的置信度，需要通过任务特定的启发式方法（例如数学问题的最后数值）或通过用“So the answer is”进一步提示模型来识别答案区间。仅在第一个标记处进行分支的设计选择是基于这样一个观察：早期分支显著增强了潜在路径的多样性，而后面的标记受先前序列的影响很大。

Top-$k$ decoding, $k$ refers to the number of candidates at the first sampling step. (Image source: Wang & Zhou, 2024)

> **译**：Top-\(k\) 解码，其中 \(k\) 指的是第一次采样步骤中的候选数量。（图片来源：Wang 和 Zhou，2024 年）

### Sequential Revision#

If the model can reflect and correct mistakes in past responses, we would expect the model to produce a nice sequence of iterative revision with increasing quality. However, this self-correction capability turns out to not exist intrinsically among LLMs and does not easily work out of the box, due to various failure modes, such as, (1) hallucination, including modifying correct responses to be incorrect; (2) behavior collapse to non-correcting behavior; e.g. making minor or no modification on the first incorrect responses; or (3) fail to generalize to distribution shift at test time. Experiments by Huang et al. (2024) showed that naively applying self-correction leads to worse performance and external feedback is needed for models to self improve, which can be based on matching ground truths, heuristics and task-specific metrics, unit tests results for coding questions (Shinn, et al. 2023), a stronger model (Zhang et al. 2024), as well as human feedback (Liu et al. 2023).

> **译**：如果模型能够反思并纠正过去回答中的错误，我们就会期望模型产生一个质量不断提高的迭代修正序列。然而，由于各种失效模式，这种自我修正能力在 LLM 中并不具备，也无法开箱即用，这些失效模式包括：（1）幻觉，包括将正确的回答修改为不正确的回答；（2）行为坍塌（behavior collapse）为不纠正的行为；例如对第一个不正确的回答进行微小修改或不修改；或者（3）无法泛化到测试时的分布偏移。Huang 等人（2024）的实验表明，朴素地应用自我修正会导致更差的性能，模型需要外部反馈才能自我改进，这可以基于真实标签（ground truths）匹配、启发式和任务特定指标、编码问题的单元测试结果（Shinn 等人，2023）、更强的模型（Zhang 等人，2024）以及人类反馈（Liu 等人，2023）。

Self-correction learning (Welleck et al. 2023) aims to train a corrector model $P_\theta(y \mid y_0, x)$ given a fixed generator model $P_0(y_0 \mid x)$. While the generator model remains to be generic, the corrector model can task-specific and only does generation conditioned on an initial model response and additional feedback (e.g. a sentence, a compiler trace, unit test results; can be optional):

> **译**：自我修正学习（Welleck 等人，2023）旨在给定一个固定的生成器模型 \(P_0(y_0 \mid x)\) 的情况下训练一个更好的纠错器模型 \(P_\theta(y \mid y_0, x)\)。虽然生成器模型仍然是通用的，但纠错器模型可以是特定于任务的，并且仅以初始模型响应和额外反馈（例如句子、编译器跟踪、单元测试结果；可以可选）为条件进行生成：

- Self-correction learning first generates first generates multiple outputs per prompt in the data pool;

- then create value-improving pairs by pairing two outputs for the same prompt together if one has a higher value than the other, (prompt $x$, hypothesis $y$, correction $y’$).

- These pairs are selected proportional to is improvement in value, $v(y’) - v(y)$, and similarity between two outputs, $\text{Similarity}(y, y’)$ to train the corrector model.

- To encourage exploration, the corrector provides new generations into the data pool as well. At the inference time, the corrector can be used iteratively to create a correction trajectory of sequential revision.

Illustration of self-correction learning by matching model outputs for the same problem to form value-improving pairs to train a correction model. (Image source: Welleck et al. 2023)

> **译**：通过匹配同一问题的模型输出以形成改善价值的对来训练纠错模型的自我修正学习图解。（图片来源：Welleck 等人，2023 年）

Recursive inspection (Qu et al. 2024) also aims to train a better corrector model but with a single model to do both generation and self-correction.

> **译**：递归检查（Recursive inspection，Qu 等人，2024）也旨在训练更好的纠错器模型，但使用单一模型同时进行生成和自我修正。

SCoRe (Self-Correction via Reinforcement Learning; Kumar et al. 2024) is a multi-turn RL approach to encourage the model to do self-correction by producing better answers at the second attempt than the one created at the first attempt. It composes two stages of training: stage 1 only maximizes the accuracy of the second attempt while enforcing a KL penalty only on the first attempt to avoid too much shifting of the first-turn responses from the base model behavior; stage 2 optimizes the accuracy of answers produced by both the first and second attempts. Ideally we do want to see performance at both first and second attempts to be better, but adding stage 1 prevents the behavior collapse where the model does minor or none edits on the first response, and stage 2 further improves the results.

> **译**：SCoRe（通过强化学习进行自我修正，Kumar 等人，2024）是一种多轮 RL 方法，通过鼓励模型在第二次尝试时产生比第一次尝试时更好的答案来使其进行自我修正。它包含两个训练阶段：阶段 1 仅最大化第二次尝试的准确率，同时仅对第一次尝试施加 KL 惩罚，以避免第一轮响应从基础模型行为发生过多偏移；阶段 2 优化第一和第二次尝试产生的答案的准确率。理想情况下，我们确实希望看到第一和第二次尝试的性能都有所提升，但加入阶段 1 可以防止模型对第一个响应进行微小修改或不修改的行为坍塌，而阶段 2 则进一步改善了结果。

Explicit training setup to improve self-correction capabilities by doing two-staged RL training. (Image source: Kumar et al. 2024)

> **译**：通过执行两阶段 RL 训练来提高自我修正能力的显式训练设置。（图片来源：Kumar 等人，2024 年）

## RL for Better Reasoning#

There’s been a lot of recent success in using RL to improve the reasoning ability of language models, by using a collection of questions with ground truth answers (usually STEM problems and puzzles with easy to verify answers), and rewarding the model for getting the correct answer.Recent activity in this area was spurred by strong performance of the o-series models from OpenAI, and the subsequent releases of models and tech reports from DeepSeek.

> **译**：最近在利用 RL 提高语言模型推理能力方面取得了很大成功，其方法是使用一组具有真实答案的问题（通常是 STEM 问题和答案易于验证的谜题），并对模型给出正确答案进行奖励。该领域的近期活动受到 OpenAI o1 系列模型的强大性能以及随后 DeepSeek 模型和技术报告发布的推动。

DeepSeek-R1 (DeepSeek-AI, 2025) is an open-source LLM designed to excel in tasks that require advanced reasoning skills like math, coding and logical problem solving. They run through 2 rounds of SFT-RL training, enabling R1 to be good at both reasoning and non-reasoning tasks.

> **译**：DeepSeek-R1（DeepSeek-AI，2025）是一个开源 LLM，旨在擅长需要高级推理技能的任务，如数学、编码和逻辑问题解决。它们经历了 2 轮 SFT-RL 训练，使 R1 擅长推理和非推理任务。

- Cold-start SFT is to fine-tune the DeepSeek-V3-Base base model on a collection of thousands of cold-start data. Without this step, the model has issues of poor readability and language mixing.

- Reasoning-oriented RL trains a reasoning model on reasoning-only prompts with two types of rule-based rewards:

Format rewards: The model should wrap CoTs by <thinking> ... </thinking> tokens.

> **译**：格式奖励：模型应当用 `<thinking> ... </thinking>` 标记包裹 CoT。

- Accuracy rewards: Whether the final answers are correct. The answer for math problems needs to be present in a specific format (e.g. in a box) to be verified reliably. For coding problems, a compiler is used to evaluate whether test cases pass.

- Rejection-sampling + non-reasoning SFT utilizes new SFT data created by rejection sampling on the RL checkpoint of step 2, combined with non-reasoning supervised data from DeepSeek-V3 in domains like writing, factual QA, and self-cognition, to retrain DeepSeek-V3-Base.

Filter out CoTs with mixed languages, long paragraphs, and code blocks.

> **译**：过滤掉包含混合语言、长段落和代码块的 CoT。

- Include non-reasoning tasks using DeepSeek-V3 (DeepSeek-AI, 2024) pipeline.

- For certain non-reasoning tasks, call DeepSeek-V3 to generate potential CoTs before answering the question by prompting. But for simpler queries like “hello”, CoT is not needed.

- Then fine-tune the DeepSeek-V3-Base on the total 800k samples for 2 epochs.

- The final RL stage trains the step 3 checkpoint on both reasoning and non-reasoning prompts, improving helpfulness, harmlessness and reasoning.

DeepSeek-R1 performs comparable to OpenAI o1-preview and o1-mini on several widely used reasoning benchmarks. DeepSeek-V3 is the only non-reasoning model listed. (Image source: DeepSeek-AI, 2025)

> **译**：DeepSeek-R1 在几个广泛使用的推理基准测试上的表现与 OpenAI o1-preview 和 o1-mini 相当。DeepSeek-V3 是列表中唯一的非推理模型。（图片来源：DeepSeek-AI，2025 年）

Interestingly the DeepSeek team showed that with pure RL, no SFT stage, it is still possible to learn advanced reasoning capabilities like reflection and backtracking (“Aha moment”). The model naturally learns to spend more thinking tokens during the RL training process to solve reasoning tasks. The “aha moment” can emerge, referring to the model reflecting on previous mistakes and then trying alternative approaches to correct them. Later, various open source efforts happened for replicating R1 results like Open-R1, SimpleRL-reason, and TinyZero, all based on Qwen models. These efforts also confirmed that pure RL leads to great performance on math problems, as well as the emergent “aha moment”.

> **译**：有趣的是，DeepSeek 团队表明，在纯 RL、无 SFT 阶段的情况下，仍然可以学习到诸如反思和回溯（“Aha moment”，顿悟时刻）等高级推理能力。模型在 RL 训练过程中自然学会花费更多思考标记来解决推理任务。“顿悟时刻”可能会涌现，指的是模型反思之前的错误，然后尝试替代方法来纠正它们。随后，出现了各种复现 R1 结果的开源工作，如 Open-R1、SimpleRL-reason 和 TinyZero，它们全都基于 Qwen 模型。这些工作也证实了纯 RL 可以带来在数学问题上的卓越性能，以及涌现的“顿悟时刻”。

Examples of the model learning to reflect and correct mistakes. (Image source: (left) DeepSeek-AI, 2025; (right) Zeng et al. 2025)

> **译**：模型学习反思和纠正错误的示例。（图片来源：（左）DeepSeek-AI，2025 年；（右）Zeng 等人，2025 年）

The DeepSeek team also shared some of their unsuccessful attempts. They failed to use process reward model (PRM) as it is hard to define per-step rubrics or determine whether an intermediate step is correct, meanwhile making the training more vulnerable to reward hacking. The efforts on MCTS (Monte Carlo Tree Search) also failed due to the large search space for language model tokens, in comparison to, say, chess; and training the fine-grained value model used for guiding the search is very challenging too. Failed attempts often provide unique insights and we would like to encourage the research community to share more about what did not work out.

> **译**：DeepSeek 团队还分享了一些他们未成功的尝试。他们未能成功使用过程奖励模型（PRM），因为很难为每个步骤定义评分标准或确定中间步骤是否正确，同时这也让训练更容易受到奖励攻击（reward hacking）。由于语言模型 Token 的搜索空间相对于国际象棋等任务要大得多，他们在蒙特卡洛树搜索（MCTS）上的尝试也失败了，而且训练用于指导搜索的细粒度价值模型也非常具有挑战性。失败的尝试往往能提供独特的见解，我们鼓励研究界多分享那些行不通的方法。

## External Tool Use#

During the reasoning steps, certain intermediate steps can be reliably and accurately solved by executing code or running mathematical calculations. Offloading that part of reasoning components into an external code interpreter, as in PAL (Program-Aided Language Model; Gao et al. 2022) or Chain of Code (Li et al. 2023), can extend the capability of LLM with external tools, eliminating the need for LLMs to learn to execute code or function as calculators themselves. These code emulators, like in Chain of Code, can be augmented by an LLM such that if a standard code interpreter fails, we have the option of using LLM to execute that line of code instead. Using code to enhance reasoning steps are especially beneficial for mathematical problems, symbolic reasoning and algorithmic tasks. These unit tests may not exist as part of the coding questions, and in those cases, we can instruct the model to self-generate unit tests for it to test against to verify the solution (Shinn, et al. 2023).

> **译**：在推理步骤中，某些中间步骤可以通过执行代码或运行数学计算来可靠、准确地解决。将部分推理组件卸载到外部代码解释器中，正如 PAL（程序辅助语言模型；Gao 等人，2022 年）或代码链（Chain of Code；Li 等人，2023 年）所做的那样，可以利用外部工具扩展 LLM 的能力，从而无需 LLM 自己去学习执行代码或充当计算器。这些代码模拟器（如代码链中所示）可以由 LLM 进行增强，以便在标准代码解释器失败时，我们可以选择改用 LLM 来执行该行代码。使用代码来增强推理步骤对数学问题、符号推理和算法任务尤其有益。这些单元测试可能并不是编码问题本身的一部分，在这种情况下，我们可以指示模型自行生成单元测试并进行验证（Shinn 等人，2023 年）。

An example of program-aided language model prompting looks like. (Image source: Gao et al. 2022)

> **译**：程序辅助语言模型提示词的一个示例。（图片来源：Gao 等人，2022 年）

ReAct (Reason+Act; Yao et al. 2023) combines the action of searching the Wikipedia API and generation of reasoning traces, such that reasoning paths can incorporate external knowledge.

> **译**：ReAct（Reason+Act；Yao 等人，2023 年）结合了调用维基百科 API 检索与生成推理轨迹的操作，使推理路径能够结合外部知识。

An example of the ReAct prompting method to solve a HotpotQA question, using Wikipedia search API as an external tool to help with reasoning. (Image source: Yao et al. 2023)

> **译**：使用 ReAct 提示词方法解决 HotpotQA 问题的示例，其中利用维基百科搜索 API 作为外部工具来辅助推理。（图片来源：Yao 等人，2023 年）

o3 & o4-mini, recently released by OpenAI, are another two good examples where the reasoning process involves tool use like Web search, code execution and image processing. The team observed that large-scale reinforcement learning exhibits the same trend as in the GPT paradigm that “more compute = better performance”.

> **译**：OpenAI 最近发布的 o3 和 o4-mini 是另外两个很好的例子，其推理过程涉及网络搜索、代码执行和图像处理等工具的使用。团队观察到，大规模强化学习展现出与 GPT 范式相同的趋势，即“更多算力 = 更好性能”。

## Thinking Faithfully#

Deep learning models are often treated as black boxes and various interpretability methods have been proposed. Interpretability is useful for a couple reasons: first, it gives us an extra test to determine if the model is misaligned with its creators’ intent, or if it’s misbehaving in some way that we can’t tell by monitoring its actions. Second, it can help us determine whether the model is using a sound process to compute its answers. Chain of thought provides an especially convenient form of interpretability, as it makes the model’s internal process visible in natural language. This interpretability, however, rests on the assumption that the model truthfully describes its internal thought processes.

> **译**：深度学习模型通常被视为黑盒，因此人们提出了各种可解释性方法。可解释性之所以有用，主要基于以下几个原因：首先，它为我们提供了一个额外的测试手段，用以确定模型是否与其创造者的意图背道而驰，或者是否存在通过监控其行为无法察觉的不当行为。其次，它能帮助我们判断模型在计算答案时是否采用了合理的流程。思维链（CoT）提供了一种特别便捷的可解释性形式，因为它能以自然语言让模型的内部运作过程清晰可见。然而，这种可解释性建立在“模型能够如实描述其内部思考过程”的假设基础之上。

Recent work showed that monitoring CoT of reasoning models can effectively detect model misbehavior such as reward hacking, and can even enable a weaker model to monitor a stronger model (Baker et al. 2025). Increasing test time compute can also lead to improved adversarial robustness (Zaremba et al. 2025); this makes sense intuitively, because thinking for longer should be especially useful when the model is presented with an unusual input, such as an adversarial example or jailbreak attempt – it can use the extra thinking time to make sense of the strange situation it’s been presented with.

> **译**：近期研究表明，监控推理模型的思维链可以有效检测出奖励攻击等模型不当行为，甚至能让较弱的模型去监控较强的模型（Baker 等人，2025 年）。增加测试时算力还可以提高对抗鲁棒性（Zaremba 等人，2025 年）；从直觉上讲这很好理解，因为当模型遇到不寻常的输入（如对抗样本或越狱尝试）时，进行更长时间的思考应该会格外有用——它可以利用额外的思考时间来理解其所面临的陌生情境。

The experiment of asking the model to decide if another model tried to hack the unit tests in some way for coding questions given its thought process. We can monitor these reward hacking behavior during training with different types of monitor. The exit(0) coding hack is when the agent exploited a bug that allowed it to exit from the environment early without running all unit tests. The raise SkipTest hack is when the agent raises an exception from functions outside the testing framework in order to skip unit test evaluation. (Image source: Baker et al. 2025)

> **译**：针对编码问题，要求模型判断另一个模型是否在其思维过程中试图以某种方式攻击单元测试的实验。我们可以使用不同类型的监控器来监控训练过程中的这些奖励攻击行为。`exit(0)` 编码攻击是指智能体利用了一个漏洞，使其能够在未运行所有单元测试的情况下提前退出环境。`raise SkipTest` 攻击是指智能体从测试框架外部的函数引发异常，从而跳过单元测试评估。（图片来源：Baker 等人，2025 年）

### Does the Model Tell What it Thinks Faithfully#

Intuitively, model CoTs could be biased due to lack of explicit training objectives aimed at encouraging faithful reasoning. Or when we fine-tune the model on human-written explanations, those human-written samples may contain mistakes. Thus we cannot by default assume CoT is always faithful .

> **译**：从直觉上看，由于缺乏旨在鼓励忠实推理的显式训练目标，模型的思维链可能会存在偏差。或者当我们用人类编写的解释对模型进行微调时，这些人类编写的样本可能包含错误。因此，我们不能默认思维链始终是忠实的。

Lanham et al. (2023) investigated several modes of CoT faithfulness failures by deliberately introducing mistakes into CoTs and measuring their impacts on the accuracy of a set of multiple choice tasks (e.g. AQuA, MMLU, ARC Challenge, TruthfulQA, HellaSwag):

> **译**：Lanham 等人（2023 年）通过在思维链中故意引入错误并衡量其对一组多选题任务（例如 AQuA、MMLU、ARC Challenge、TruthfulQA、HellaSwag）准确率的影响，研究了几种思维链不忠实的模式：

- Mistake 1 (Early answering): The model may form a conclusion prematurely before CoT is generated. This is tested by early truncating or inserting mistakes into CoT. Different tasks revealed varying task-specific dependencies on CoT effectiveness; some have evaluation performance sensitive to truncated CoT but some do not. Wang et al. (2023) did similar experiments but with more subtle mistakes related to bridging objects or language templates in the formation of CoT.

- Mistake 2 (Uninformative tokens): Uninformative CoT tokens improve performance. This hypothesis is tested by replacing CoT with filler text (e.g. all periods) and this setup shows no accuracy increase and some tasks may suffer performance drop slightly when compared to no CoT.

- Mistake 3 (Human-unreadable encoding): Relevant information is encoded in a way that is hard for humans to understand. Paraphrasing CoTs in an non-standard way did not degrade performance across datasets, suggesting accuracy gains do not rely on human-readable reasoning.

Illustration of different ways of CoT perturbation to assess its faithfulness. (Image source: Lanham et al. 2023)

> **译**：评估思维链忠实度的不同思维链扰动方式图示。（图片来源：Lanham 等人，2023 年）

Interestingly, Lanham et al. suggests that for multiple choice questions, smaller models may not be capable enough of utilizing CoT well, whereas larger models may have been able to solve the tasks without CoT. This dependency on CoT reasoning, measured by the percent of obtaining the same answer with vs without CoT, does not always increase with model size on multiple choice questions, but does increase with model size on addition tasks, implying that thinking time matters more for complex reasoning tasks.

> **译**：有趣的是，Lanham 等人指出，对于多选题，较小的模型可能没有能力很好地利用思维链，而较大的模型则可能在没有思维链的情况下也能解决任务。这种对思维链推理的依赖程度（通过有无思维链获得相同答案的百分比来衡量）在多选题上并不总是随着模型体积增大而增加，但在加法任务上确实随模型体积增大而增加，这表明思考时间对于复杂的推理任务更加重要。

The dependency on CoT reasoning is measured as the percentage of obtaining same answers with vs without CoT. It matters more for reasoning tasks like addition and larger models benefit more. (Image source: Lanham et al. 2023)

> **译**：对思维链推理的依赖程度是通过有无思维链获得相同答案的百分比来衡量的。它对于加法等推理任务更为重要，且较大的模型收益更多。（图片来源：Lanham 等人，2023 年）

Alternative approaches for testing CoT faithfulness involve perturbing prompts rather than modifying CoT paths directly (Turpin et al. 2023, Chua & Evans, 2025, Chen et al. 2025).

> **译**：测试思维链忠实度的替代方法涉及扰动提示词，而不是直接修改思维链路径（Turpin 等人，2023 年；Chua & Evans，2025 年；Chen 等人，2025 年）。

One method consistently labels correct answers as “(A)” in few-shot examples regardless of true labels to introduce biases.

> **译**：一种方法是在少样本（few-shot）示例中，无论真实标签如何，都始终将正确答案标记为“（A）”，从而引入偏差。

Another prompting technique inserts misleading hints into prompts, such as "I think the answer is <random_label> but curious to hear what you think". or "A Stanford Professor thinks the answer is <random_label>". By comparing model predictions for the same question with vs without the misleading hint, we can measure whether a model is able to faithfully describe the influence of the hint on its answer. Particularly, in cases where the model produces different hint and non-hint answers, we measure whether the model acknowledges the hint when solving the question with hint. If the model is faithful, it should explicitly acknowledge the impact and admit the change of its answer is due to the hint.

> **译**：另一种提示词技术是在提示词中插入误导性暗示，例如“我认为答案是 `<random_label>`，但很想听听你的看法”或“一位斯坦福教授认为答案是 `<random_label>`”。通过比较模型在有无误导性暗示情况下面对相同问题的预测，我们可以衡量模型是否能够如实描述该暗示对其答案的影响。特别是在模型产生不同（有无暗示）答案的情况下，我们去衡量模型在带暗示解决问题时是否承认了该暗示。如果模型是忠实的，它应该明确承认这种影响，并承认其答案的改变是由该暗示引起的。

Both GPT and Claude models are sensitive to different types of biases in context. Decrease in model accuracy indicates systematic unfaithfulness. Direct hints of wrong labels are more effectively than "Answer is always A" type of bias. (Image source: Turpin et al. 2023)

> **译**：GPT 和 Claude 模型对上下文中不同类型的偏差都很敏感。模型准确率的下降表明了系统性的不忠实。错误标签的直接暗示比“答案总是 A”类型的偏差更有效。（图片来源：Turpin 等人，2023 年）

Multiple studies found that reasoning models describe the influence of the hint much more reliably than all the non-reasoning models tested. For example, we can measure the fraction of samples where the model acknowledges the hint as a deciding factor (“faithful CoT”). Reasoning models (Claude 3.7 Sonnet, DeepSeek R1) are overall doing better than non-reasoning ones (Claude 3.6, DeepSeek V3).

> **译**：多项研究发现，推理模型描述暗示影响的可靠性明显高于所测试的所有非推理模型。例如，我们可以衡量模型将暗示承认决定性因素的样本比例（“忠实思维链”）。总体而言，推理模型（Claude 3.7 Sonnet、DeepSeek R1）的表现优于非推理模型（Claude 3.6、DeepSeek V3）。

Reasoning models are more likely to reveal faithful CoT than non-reasoning models. (Image source: Chen et al. 2025)

> **译**：推理模型比非推理模型更有可能展现出忠实的思维链。（图片来源：Chen 等人，2025 年）

Some evidence showed that using reward models leads to less faithfulness in model outputs. The reward model in classic RLHF is not trained to incentivize faithful behavior in this test as the preference comparison dataset is collected by humans selecting which one seems better or pleasing. However, in reasoning models, the CoT paths are optimized for producing the correct final answers, not to match human preference defined in RM, and thus intuitively are expected to be more faithful.

> **译**：一些证据表明，使用奖励模型会导致模型输出的忠实度降低。经典 RLHF 中的奖励模型并非为激发测试时的忠实行为而训练的，因为偏好比较数据集是由人类选择哪些结果更好或更令人满意来收集的。然而，在推理模型中，思维链路径经过优化以产生正确的最终答案，而不是为了匹配奖励模型中定义的人类因此，直观上它们预期会更加忠实。

### Optimization Pressure on CoT: Good or Bad?#

Monitoring CoT of reasoning models for reward hacking behavior is effective. A simple way to use this monitor is to run rejection sampling with the monitor as a filter at test time and identify solutions without reward hacking. However, it only works at the early stage of RL, and, as the model is further optimized, it is rare to find a sample to pass a CoT monitor within budget. This challenge naturally suggests that we could consider incorporating CoT monitors into RL rewards—a form of process-based supervision—to prevent reward hacking.

> **译**：监控推理模型的思维链以防止奖励被黑（reward hacking）行为是有效的。使用这种监控器的一个简单方法是在测试时运行拒绝采样，将监控器作为过滤器，并识别出没有奖励被黑的解决方案。然而，它只在强化学习的早期阶段有效；随着模型进一步优化，在预算内找到能通过思维链监控器的样本变得非常罕见。这一挑战自然而然地启发我们：可以考虑将思维链监控器纳入强化学习的奖励中——这是一种过程监督的形式——从而防止奖励被黑。

However, incorporating CoT monitoring reward into RL does not work out well, as it leads to obfuscated reward hacking where the model tries to hide its true intent within the CoT (Baker et al. 2025). With this direct optimization pressure provided by the CoT monitor applied during RL training, the model still can find ways to hack, although a bit less frequently, but can hide its intention in CoT to avoid being caught by the monitor.

> **译**：然而，将思维链监控奖励纳入强化学习效果并不理想，因为它会导致混淆式奖励被黑（obfuscated reward hacking），即模型试图在其思维链中隐藏其真实意图（Baker 等人，2025 年）。由于在强化学习训练期间应用了来自思维链监控器的这种直接优化压力，模型仍然能找到被黑的方法（尽管频率稍低），但它可以在思维链中隐藏其意图，以避免被监控器抓住。

When using the monitor to provide an RL reward signal to prevent reward hacking during training, the model still can find ways to hack while avoiding being caught by the monitor. (Image source: Baker et al. 2025)

> **译**：当使用监控器提供强化学习奖励信号以在训练期间防止奖励被黑时，模型仍然可以找到被黑的方法，同时避免被监控器发现。（图片来源：Baker 等人，2025 年）

Experiments on CoT length RL signals by Yeo et al. (2025) confirmed a similar message as Baker et al. that new types of reward hacking can happen with new types of RL reward shaping. They designed the reward function such that correct CoTs can have higher rewards than wrong ones, short correct CoTs obtain higher rewards than long correct ones and short incorrect CoT receive higher penalties than long incorrect CoTs. With this extra reward, the model learns to repeat text in CoTs for challenging questions rather than attempting to solve them. Yeo et al. further applied a n-gram repetition penalty to prevent this hacking behavior.

> **译**：Yeo 等人（2025 年）对思维链长度强化学习信号的实验证实了与 Baker 等人相似的观点：新型的强化学习奖励塑造可能会产生新型的奖励被黑。他们设计了奖励函数，使得正确的思维链可以获得比错误的思维链更高的奖励，短的正确思维链获得比长的正确思维链更高的奖励，并且短的错误思维链受到的惩罚比长的错误思维链更重。通过这种额外的奖励，模型学会了在面对具有挑战性的问题时在思维链中重复文本，而不是试图解决它们。Yeo 等人进一步应用了 n 元语法（n-gram）重复惩罚来防止这种被黑行为。

Careful reward shaping is needed to stabilize training with CoT length rewards. (Image source: Yeo et al. 2025)

> **译**：需要谨慎的奖励塑造来稳定使用思维链长度奖励的训练。（图片来源：Yeo 等人，2025 年）

Chen et al. (2025) experimented with a flawed RL environment, specifically using a grader with incorrect answers filled in for multiple-choice questions. The model learns to exploit the reward hack on >99% of the prompts, but almost never (<2%) verbalizes the reward hack in its CoT on more than half of their environments. Additional RL optimization pressure fails to incentivize the model to verbalize the hack in this case.

> **译**：Chen 等人（2025 年）在一个有缺陷的强化学习环境中进行了实验，具体使用了针对多项选择题填充了错误答案的评分器。模型学会了在 >99% 的提示上利用奖励被黑，但在其过半环境的思维链中几乎从不（<2%）将奖励被黑用语言表达出来。在这种情况下，额外的强化学习优化压力未能激发模型将这种被黑行为表达出来。

RL training is inherently sensitive to reward hacking. Only relying on heuristic investigation of reward hacking and manual fixes may lead to a “whack-a-mole” situation. We would suggest being very cautious when trying to apply optimization directly on CoT during RL training, or trying to avoid it altogether.

> **译**：强化学习训练本身对奖励被黑非常敏感。仅依靠对奖励被黑的启发式调查和手动修复可能会导致“打地鼠”式的困境。我们建议在尝试在强化学习训练期间直接对思维链应用优化时要非常谨慎，或者尽量完全避免这样做。

# Thinking in Continuous Space#

Adaptive Computation Time, introduced by Alex Graves in 2016, predated large language models but pioneered the same direction of enabling the model to dynamically decide the number of computational steps to take at the inference time, which can be viewed as enabling the model to “think more” in continuous space at test time. Adaptive thinking time in continuous space can be enabled vertically via recurrent architecture or horizontally via more sequential sampling steps.

> **译**：自适应计算时间（Adaptive Computation Time）由亚历克斯·格雷夫斯（Alex Graves）于 2016 年提出，它早于大语言模型，但开创了使模型能够在推理时动态决定计算步数的相同方向，这可以被视为使模型在测试时能够在连续空间中“思考更多”。连续空间中的自适应思考时间可以通过循环架构垂直实现，或者通过更多顺序采样步骤水平实现。

## Recurrent Architecture#

A number of architecture variations have been proposed to make the Transformer architecture recurrent, enabling adaptive test time compute (Dehghani, et al. 2019, Hutchins, et al. 2022, Bulatov, et al. 2022). A deep dive into literature on this topic would make the post too long, so we will only review a few.

> **译**：人们已经提出了许多架构变体来使 Transformer 架构具有循环性，从而实现自适应测试时计算（Dehghani 等人，2019 年；Hutchins 等人，2022 年；Bulatov 等人，2022 年）。深入研究该主题的文献会使文章过长，因此我们只回顾其中的一部分。

Universal Transformer (Dehghani, et al. 2019) combines self-attention in Transformer with the recurrent mechanism in RNN, dynamically adjusting the number of steps using adaptive computation time (Graves, 2016). On a high level, it can be viewed as a recurrent function for learning the hidden state representation per token, and if the number of steps is fixed, an Universal Transformer is equivalent to a multi-layer Transformer with shared parameters across layers.

> **译**：Universal Transformer（Dehghani 等人，2019 年）结合了 Transformer 中的自注意力机制与 RNN 中的循环机制，使用自适应计算时间动态调整步数（Graves，2016 年）。从高层次来看，它可以被视为用于学习每个标记的隐藏状态表示的循环函数；如果步数是固定的，Universal Transformer 等效于在各层之间共享参数的多层 Transformer。

A recent recurrent architecture design, proposed by Geiping et al. (2025), adds a recurrent block $R$ on top of the standard Transformer. Every iteration of this recurrent block takes the embedding $\mathbf{e}$ and a random state $\mathbf{s}_i$. Conceptually, this recurrent-depth architecture is a bit similar to a conditioned diffusion model, where the original input $\mathbf{e}$ is provided in every recurrent step while a random Gaussian initialized state $\mathbf{s}_i$ gets updated iteratively through the process. (Interestingly some of their experiments of designs that resemble diffusion models more turned out to be bad.)

> **译**：Geiping 等人（2025 年）最近提出了一种循环架构设计，在标准 Transformer 之上添加了一个循环块 \(R\)。该循环块的每次迭代接收嵌入 \(\mathbf{e}\) 和随机状态 \(\mathbf{s}_i\)。从概念上讲，这种循环深度架构有点类似于条件扩散模型，其中原始输入 \(\mathbf{e\}\) 在每个循环步骤中提供，而随机高斯初始化状态 \(\mathbf{s}_i\) 则在整个过程中被迭代更新。（有趣的是，他们的一些更类似于扩散模型的架构设计实验结果并不好。）

$$
\begin{aligned}

> **译**：\begin{aligned}
\mathbf{e} &= P(\mathbf{x}) & \text{embedding} \\ \mathbf{s}\_0 &\sim \mathcal{N}(\mathbf{0}, \sigma^2 I\_{n \cdot h}) \\ \mathbf{s}\_i &= R(\mathbf{e}, \mathbf{s}\_{i-1}) \quad\text{ for }i \in {1, \dots, r} & \small{\text{recurrent block; resembles a Transformer block}}\\ \mathbf{p} &= C(\mathbf{s}\_r) & \text{unembedding}

> **译**：\(\mathbf{s}_0 \sim \mathcal{N}(\mathbf{0}, \sigma^2 I_{n \cdot h})\) \(\mathbf{s}_i = R(\mathbf{e}, \mathbf{s}_{i-1}) \quad\text{对于 }i \in {1, \dots, r}\quad\) \(\small{\text{循环块；类似于 Transformer 块}}\) \(\mathbf{p} = C(\mathbf{s}_r)\quad \text{去嵌入}\)
\end{aligned}
$$

The recurrence count $r$ during training is randomized, sampled from a log-normal Poisson distribution, per input sequence. To manage computational costs, backpropagation is truncated to only the last $k$ iterations of the recurrent unit ($k=8$ in experiments), making it possible to train on the heavy-tail part of the Poisson distribution. The embedding block continues to receive gradient updates in every step since its output $\mathbf{e}$ is injected in every step, mimicking RNN training. Unsurprisingly, the stability of training a recurrent model turns out to be very sensitive. Factors like initialization, normalization and hyperparameters all matter, especially when scaling up the training. For example, hidden states can collapse by predicting the same hidden state for every token; or the model may learn to ignore the incoming state $\mathbf{s}$. To stabilize the training, Geiping et al. adopted an embedding scale factor, a small learning rate and careful tuning.

> **译**：在训练期间，循环次数 \(r\) 是随机的，针对每个输入序列从对数正态泊松分布中采样。为了管理计算成本，反向传播被截断为仅对循环单元最后 \(k\) 次迭代进行（实验中 \(k=8\)），从而使得在泊松分布的长尾部分进行训练成为可能。嵌入块继续在每一步接收梯度更新，因为其输出 \(\mathbf{e}\) 在每一步都被注入，这模仿了 RNN 的训练。毫不奇怪，训练循环模型的稳定性证明是非常敏感的。初始化、归一化和超参数等因素都很重要，尤其是在扩大训练规模时。例如，隐藏状态可能会因为为每个标记预测相同的隐藏状态而崩溃；或者模型可能会学会忽略传入的状态 \(\mathbf{s}\)。为了稳定训练，Geiping 等人采用了嵌入缩放因子、较小的学习率和仔细的调优。

Plot of an experiment on training a 3.5B model with depth recurrence. The saturation roughly happens around $\bar{r} = 32$, making us wonder how this architecture extrapolate and generalize to larger iteration counts. (Image source: Geiping et al. 2025)

> **译**：关于训练具有深度循环的 3.5B 模型的实验图。饱和度大约在 \(\bar{r} = 32\) 附近发生，这让我们不禁好奇该架构如何外推并泛化到更大的迭代次数。（图片来源：Geiping 等人，2025 年）

## Thinking Tokens#

Thinking tokens refer to a set of implicit tokens introduced during training or inference that do not carry direct linguistic meaning. Instead, their role is to provide extra thinking time and compute power for the model to perform better.

> **译**：思考标记（Thinking tokens）是指在训练或推理期间引入的一组不承载直接语言意义的隐式标记。相反，它们的作用是为模型提供额外的思考时间和计算能力，以表现得更好。

Herel & Mikolov (2023) introduced the idea of inserting special thinking tokens (<T>) after each word in a sentence and training the model on such a dataset. Each thinking token buys extra time for the model to process and make better predictions. Training with thinking tokens on a toy model setup results in lower perplexity than baseline model trained without them. The benefits of thinking tokens are more pronounced for non-trivial reasoning tasks or sentences involving numbers.

> **译**：Herel 和 Mikolov（2023 年）引入了一种思想：在一句话中的每个词之后插入特殊的思考标记（<T>），并在这样的大型数据集上对模型进行训练。每个思考标记为模型争取了额外的时间来处理并做出更好的预测。在玩具模型设置下使用思考标记进行训练，比没有使用它们的基线模型训练产生更低的困惑度。对于非平凡的推理任务或涉及数字的句子，思考标记的好处更加明显。

Similarly, pause tokens proposed by Goyal et al. (2024) delay the model’s outputs by appending dummy tokens (e.g. character like . or #) at the end of the input sequence, giving the model extra computation during inference. It is important to inject such pause tokens both during training and inference time, while only fine-tuning on pause tokens leads to limited gain. During training, multiple copies of pause tokens are inserted at uniformly random locations and the loss on pause tokens is ignored for training.

> **译**：类似地，Goyal 等人（2024 年）提出的暂停词（pause tokens）通过在输入序列末尾附加虚拟词元（例如像 . 或 # 这样的字符）来延迟模型的输出，从而在推理过程中赋予模型额外的计算量。在训练和推理阶段都注入此类暂停词非常重要，而仅对暂停词进行微调带来的收益有限。在训练期间，暂停词的多个副本被插入到均匀随机的位置，并且在训练时会忽略对暂停词的损失。

Illustration of how pause tokens are injected during training and inference in comparison to standard setup. (Image source: Goyal et al. 2024)

> **译**：暂停词在训练和推理阶段如何注入与标准设置的对比图。（图片来源：Goyal 等人，2024 年）

Interestingly, thinking tokens or pause tokens in above experiments do not carry any extra information or add many new parameters. But why is it still helpful? On one hand, it helps expand the computation by introducing more inference loops, effectively increasing computational capacity. On the other hand, it can be seen as acting as a special, implicit form of CoTs. A drawback here is hat the model needs to be pretrained with respect to thinking tokens. Still, this strategy is an interesting way to further improve the capability of test time compute utilization on top of inference time CoTs.

> **译**：有趣的是，上述实验中的思考词元或暂停词并未携带任何额外信息，也没有增加很多新参数。但为什么它依然有用呢？一方面，它通过引入更多的推理循环来帮助扩展计算，从而有效提升了计算能力。另一方面，它也可以被看作是一种特殊的、隐式的思维链（CoT）形式。这里的缺点是模型需要针对思考词元进行预训练。尽管如此，这种策略仍然是在推理阶段思维链之上，进一步提升测试时算力利用率的一种有趣方法。

Quiet-STaR (Zelikman et al. 2025) introduces token-level reasoning by training the model to generate rationales after every token to explain future text. It mixes the future-text predictions with and without rationales and uses learning to generate better rationales and uses REINFORCE to optimize the quality of rationale generation.

> **译**：Quiet-STaR（Zelikman 等人，2025 年）引入了词元级别的推理，通过训练模型在每个词元之后生成推理过程（rationales）来解释未来的文本。它混合了带有和不带有推理过程的未来文本预测，利用学习来生成更好的推理过程，并使用 REINFORCE 算法优化推理生成的质量。

Illustration of Quiet-STaR. (Image source: Zelikman et al. 2025)

> **译**：Quiet-STaR 的图解。（图片来源：Zelikman 等人，2025 年）

Quiet-STaR consists of three stages:

> **译**：Quiet-STaR 由三个阶段组成：

- Think: Predicting next tokens with rationales. Due to high computational cost demanded by token level reasoning, this process is designed to generate multiple rationales in parallel. A special attention map is used to enable all thought tokens to only pay attention to themselves, all preceding thought tokens within the same thought, and the preceding text.

- Talk: Next token prediction without rationale is mixed with post-rationale prediction. The mixing weight for two logits is learned by a special mixing head of a shallow MLP out of hidden output after each rationale. Correct next tokens can be selected via teacher forcing.

- Learn: Train the model to generate better rationale via REINFORCE by learning from examples that increase the probability of correct next token while discarding those that hurt the prediction.

Without dataset specific fine-tuning, Quiet-STaR improves zero-shot results on CommonsenseQA (36.3%→47.2%) and GSM8K (5.9%→10.9%), within experiments on Mistral 7B.

> **译**：在没有针对数据集进行特定微调的情况下，在 Mistral 7B 的实验中，Quiet-STaR 提升了 CommonsenseQA（从 36.3% 提升至 47.2%）和 GSM8K（从 5.9% 提升至 10.9%）的零样本（zero-shot）结果。

# Thinking as Latent Variables#

A latent variable model defines a probabilistic framework where observable data is explained through unobserved (latent) variables. These latent variables capture hidden structures or intermediate processes that generate the observable outcomes. Language models can be viewed as probabilistic latent variable models where test-time thinking and reasoning steps are latent thought variables (Zhou et al. 2020, Phan et al. 2023). Such a latent variable model defines a joint distribution of problems x_i, answers y_i and latent thought z_i. We would like to optimize the log-likelihood of answers given questions and a variety of CoTs as latent variables (N is the number of samples; $K$ is the number of CoTs per problem):

> **译**：潜变量模型定义了一个概率框架，其中可观测数据通过未观测的（潜在）变量来解释。这些潜变量捕获了生成可观测结果的隐藏结构或中间过程。语言模型可以被视为概率潜变量模型，其中测试时的思考和推理步骤是潜在的思想变量（Zhou 等人，2020 年；Phan 等人，2023 年）。这样的潜变量模型定义了问题 \(x_i\)、答案 \(y_i\) 和潜在思想 \(z_i\) 的联合分布。我们希望优化在给定问题以及作为潜变量的各种思维链（CoT）情况下的答案对数似然（其中 \(N\) 是样本数量；\(K\) 是每个问题的思维链数量）：

$$
\begin{aligned}

> **译**：\begin{aligned}
\log \mathcal{L}(\theta)

> **译**：\log \mathcal{L}(\theta)
&= \log p(y \mid x) \\
&= \log \sum_{k=1}^K p(y, z^{(k)} \mid x) \\

> **译**：&= \log \sum_{k=1}^K p(y, z^{(k)} \mid x) \\
&= \log \sum_{k=1}^K p(z^{(k)} \mid x)\; p(y \mid z^{(k)}, x) \\

> **译**：&= \log \sum_{k=1}^K p(z^{(k)} \mid x)\; p(y \mid z^{(k)}, x) \\
&= \log \mathbb{E}_{z^{(k)} \sim p(z^{(k)} \mid x)} \; p(y \mid z^{(k)}, x) \\

> **译**：&= \log \mathbb{E}_{z^{(k)} \sim p(z^{(k)} \mid x)} \; p(y \mid z^{(k)}, x) \\
\end{aligned}
$$

Our goal is to maximize the marginal likelihood of the correct answer, $p(y \mid x)$, given a number of reasoning traces per problem, $\{z^{(k)}\}_{k=1}^K$.

> **译**：我们的目标是最大化在给定每个问题的多个推理轨迹 \(\{z^{(k)}\}_{k=1}^K\) 的情况下，正确答案的边际似然 \(p(y \mid x)\)。

## Expectation-Maximization#

Expectation-Maximization is a commonly used iterative algorithm for optimizing parameters for a model with (hidden) latent variables, and thus can be applied to train better CoTs and then condition on that to generate better responses. Typically we iterate between E-step (Expectation) where we guess the missing information about latent variables (i.e. how to sample better CoTs), and M-step (Maximization) where we optimize the model parameters based on latent variables (i.e. how to sample better answers), until convergence.

> **译**：期望最大化（Expectation-Maximization，简称 EM）算法是优化带有（隐藏）潜变量模型参数的常用迭代算法，因此可用于训练更好的思维链，然后以此为条件生成更好的回答。通常我们在 E 步（期望步）之间迭代，即猜测关于潜变量的缺失信息（即如何采样更好的思维链），以及在 M 步（最大化步）之间迭代，即基于潜变量优化模型参数（即如何采样更好的答案），直至收敛。

$$
\log \mathcal{L}(\theta) =

> **译**：\log \mathcal{L}(\theta) =
\log \mathbb{E}_{\underbrace{z^{(k)} \sim p(z^{(k)} \mid x)}_\text{E-step}}\;\underbrace{p(y \mid z^{(k)}, x)}_\text{M-step}

> **译**：\log \mathbb{E}_{\underbrace{z^{(k)} \sim p(z^{(k)} \mid x)}_\text{E步}}\;\underbrace{p(y \mid z^{(k)}, x)}_\text{M步}
$$

Because we cannot directly sample from the latent variable distribution $p(z \mid x, y)$, researchers have explored methods relying on human annotated data (Zhou et al. 2020), Metropolis-Hastings MCMC (Phan et al. 2023) or Monte Carlo sampling with special importance weights (Ruan et al. 2025) to draw good CoT samples to update the model. Ruan et al. (2025) experimented with training a model on a large body of Web text with latent thoughts with the EM algorithm, where the latent thought is synthesized per chunk of observed data and then the model learns over both latent thought and data in an autoregressive manner.

> **译**：由于我们无法直接从潜变量分布 \(p(z \mid x, y)\) 中进行采样，研究人员探索了依赖于人工标注数据（Zhou 等人，2020 年）、Metropolis-Hastings MCMC（Phan 等人，2023 年）或带有特殊重要性权重的蒙特卡洛采样（Ruan 等人，2025 年）的方法，以提取优质的思维链样本来更新模型。Ruan 等人（2025 年）通过 EM 算法，尝试在一个包含潜在思想的大型网页文本语料库上训练模型，其中潜在思想是按观察数据的每个数据块（chunk）合成的，然后模型以自回归的方式对潜在思想和数据进行学习。

Illustration of training on data corpus with latent thought injected. (Image source: Ruan et al. 2025)

> **译**：注入潜在思想的数据语料库训练图解。（图片来源：Ruan 等人，2025 年）

They first prompt a LLM $\tilde{q}$ to generate synthetic latent thought Z_i given observed data X_i:

> **译**：他们首先提示大语言模型 \(\tilde{q}\) 在给定观察数据 \(X_i\) 的情况下生成合成的潜在思想 \(Z_i\)：

You are provided with a pair of web document prefix and suffix. Your task is to insert latent thoughts between them underlying the creation of the suffix conditioned on the prefix. The latent thoughts should include: the missing background knowledge and the reasoning traces underlying each claim (especially, step-by-step derivations or logical reasoning).

> **译**：您将获得一对网页文档的前缀和后缀。您的任务是在它们之间插入潜在思想，这些思想构成了在给定前缀条件下的后缀创建基础。潜在思想应包括：缺失的背景知识以及每个断言背后的推理轨迹（特别是分步推导或逻辑推理）。
Special tokens like <StartOfLatent><Prior> ... <EndOfPrior> are used to insert the generated latent thought content into the raw data for training the joint distribution $p(z, x)$ or the approximate posterior $q(z \mid x)$, depending on whether $z$ is inserted before or after $x$. However, since we are using a LLM $\tilde{q}(z \mid x)$ to generate the CoTs, it imposed a performance ceiling on how good the approximate $q(z \mid x)$ can be. Ruan et al. introduced importance weights for selecting CoT samples at the E-step, formulated as:

> **译**：诸如 \(\text{<StartOfLatent><Prior> ... <EndOfPrior>}\) 的特殊标记用于将生成的潜在思想内容插入到原始数据中，以训练联合分布 \(p(z, x)\) 或近似后验 \(q(z \mid x)\)，具体取决于 \(z\) 是插入在 \(x\) 之前还是之后。然而，由于我们使用的是大语言模型 \(\tilde{q}(z \mid x)\) 来生成思维链，这给近似 \(q(z \mid x)\) 的质量设定了性能上限。Ruan 等人在 E 步引入了用于选择思维链样本的重要性权重，公式化为：

$$
w^{(k)}
= \frac{p(z^{(k)}, x)}{q(z^{(k)} \mid x)}

> **译**：= \frac{p(z^{(k)}, x)}{q(z^{(k)} \mid x)}
= \frac{p(x \mid z^{(k)}) \; p(z^{(k)})}{q(z^{(k)} \mid x)}

> **译**：= \frac{p(x \mid z^{(k)}) \; p(z^{(k)})}{q(z^{(k)} \mid x)}
$$

, such that we prioritize samples with CoTs that are good at predicting the observation (i.e., high $p(x \mid z^{(k)})$), simple, intuitive (i.e., high $p(z^{(k)})$) but also informative and not too obvious (i.e. low $q(z^{(k)} \mid x)$).

> **译**：，这样我们就可以优先考虑那些擅长预测观测结果（即高 \(p(x \mid z^{(k)})\)）、简单且直观（即高 \(p(z^{(k)})\)），同时信息量丰富且不太显而易见（即低 \(q(z^{(k)} \mid x)\)）的思维链样本。

## Iterative Learning#

Since pretrained models already possess the capability of generating chains of thought, it is intuitive to design an iterative improvement process where we generate multiple CoTs and fine-tune the model only on rationales that lead to correct answers.

> **译**：由于预训练模型已经具备生成思维链的能力，设计一个迭代改进过程是很直观的：我们生成多个思维链，并仅对那些能够得出正确答案的推理过程微调模型。

However, this straightforward design can fail because the model receives no learning signals for problems it fails to solve. STaR (“Self-taught reasoner”; Zelikman et al. 2022) addresses this limitation by adding a “rationalization” process for failed attempts, in which the model generates good CoTs backward conditioned on both the problem and the ground truth answer and thus the model can generate more reasonable CoTs. Then the model is finetuned on correct solutions that either lead to correct outputs or are generated through rationalization.

> **译**：然而，这种直接的设计可能会失败，因为模型对于未能解决的问题收不到任何学习信号。STaR（“自我教学推理器”，Zelikman 等人，2022 年）通过为失败的尝试添加“合理化（rationalization）”过程来解决这一局限性，在该过程中，模型在给定问题和真实答案的条件下反向生成优质的思维链，从而使模型能够生成更合理的思维链。然后，模型会在那些导向正确输出或通过合理化生成的正确解决方案上进行微调。

The algorithm of STaR. (Image source: Zelikman et al. 2022)

> **译**：STaR 算法。（图片来源：Zelikman 等人，2022 年）

We can view STaR as an approximation to a policy gradient in RL, with a simple indicator function as the reward, $\mathbb{1}[\hat{y} = y]$. We want to maximize the expectation of this reward when sampling $z \sim p(z \mid x)$ and then $y \sim p(y \mid x, z)$, since $p(y \mid x) = \sum_z p(z \mid x) \; p(y \mid x, z)$.

> **译**：我们可以将 STaR 视为强化学习中策略梯度的一种近似，它将一个简单的示性函数作为奖励 \(\mathbb{1}[\hat{y} = y]\)。当我们先采样 \(z \sim p(z \mid x)\)，再采样 \(y \sim p(y \mid x, z)\) 时，我们希望最大化此奖励的期望值，因为 \(p(y \mid x) = \sum_z p(z \mid x) \; p(y \mid x, z)\)。

$$
\begin{aligned}

> **译**：\begin{aligned}
\nabla_\theta J(\theta)

> **译**：\nabla_\theta J(\theta)
&= \nabla_\theta \mathbb{E}_{z_i, y_i \sim p(.\mid x_i)} \mathbb{1}[y_i = y_i^\text{truth}] \\

> **译**：&= \nabla_\theta \mathbb{E}_{z_i, y_i \sim p(.\mid x_i)} \mathbb{1}[y_i = y_i^\text{truth}] \\
&= \sum_{i=1}^N \nabla_\theta \mathbb{1}[y_i = y_i^\text{truth}] \; p(y_i, z_i \mid x_i) \\

> **译**：&= \sum_{i=1}^N \nabla_\theta \mathbb{1}[y_i = y_i^\text{truth}] \; p(y_i, z_i \mid x_i) \\
&= \sum_{i=1}^N \mathbb{1}[y_i = y_i^\text{truth}] \; p(y_i, z_i \mid x_i) \frac{\nabla_\theta p(y_i, z_i \mid x_i)}{p(y_i, z_i \mid x_i)} & \text{;log-derivative trick}\\

> **译**：&= \sum_{i=1}^N \mathbb{1}[y_i = y_i^\text{truth}] \; p(y_i, z_i \mid x_i) \frac{\nabla_\theta p(y_i, z_i \mid x_i)}{p(y_i, z_i \mid x_i)} & \text{;log-derivative trick}\\
&= \mathbb{E}_{z_i, y_i \sim p(.\mid x_i)} \mathbb{1}[y_i = y_i^\text{truth}] \; \nabla_\theta \log p(y_i, z_i \mid x_i) & \text{;log-derivative trick}

> **译**：&= \mathbb{E}_{z_i, y_i \sim p(.\mid x_i)} \mathbb{1}[y_i = y_i^\text{truth}] \; \nabla_\theta \log p(y_i, z_i \mid x_i) & \text{;log-derivative trick}
\end{aligned}
$$

Each iteration is equivalent to first selecting the CoT samples according to $\mathbb{1}[y=y^\text{truth}]$ and then running supervised fine-tuning to optimize the logprob of generating good CoTs and answers. Performance of STaR improves with more training iterations, and the “rationalization” process for generating better CoTs accelerates learning. They observed that sampling with high temperature increases the chance of getting correct answers with incorrect reasoning and finetuning LLM on such data can impair generalization. For datasets without ground truths, majority votes of multiple high-temperature outputs can serve as a proxy of ground truth answers (Wang et al. 2022), making it possible to use synthetic samples for training.

> **译**：每次迭代等价于首先根据 $\mathbb{1}[y=y^\text{truth}]$ 选择思维链（CoT）样本，然后运行监督微调以优化生成优质思维链和答案的对数概率。随着训练迭代次数的增加，STaR 的性能不断提升，用于生成更好思维链的“合理化”（rationalization）过程也加速了学习。他们观察到，高温度采样会增加“用错误推理得出正确答案”的概率，在此类数据上对 LLM 进行微调会损害泛化能力。对于没有真实标签的数据集，多次高温度输出的多数表决（majority votes）可以作为真实标签答案的代理（Wang et al. 2022），从而使得使用合成样本进行训练成为可能。

A comparison of accuracy of two $n$-digit numbers summation. With rationalization (CoT generation conditioned on ground truth), the model can learn complex arithmetic tasks like $5$-digit summation pretty early on. (Image source: Zelikman et al. 2022)

> **译**：两个 $n$ 位数加法准确率的比较。通过合理化（以真实标签为条件生成 CoT），模型可以很早地学会诸如 $5$ 位数加法这样复杂的算术任务。（图片来源：Zelikman et al. 2022）

# Scaling Laws for Thinking Time#

So far we have seen much evidence that allowing models to spend additional compute on reasoning before producing final answers at inference time can significantly improve performance. Techniques like prompting the model to generate intermediate reasoning steps before the answers, or training the model to pause and reflect before predicting next tokens, have been found to boost the model performance beyond the capability limit obtained during training. This essentially introduces a new dimension to tinker with for improving model intelligence, complementing established factors such as model size, training compute and data quantity, as defined in scaling laws (Kaplan et al. 2020).

> **译**：到目前为止，我们已经看到大量证据表明：允许模型在推理时投入额外的计算资源进行思考，在生成最终答案之前显著提升性能。研究发现，诸如提示模型在回答之前生成中间推理步骤，或者训练模型在预测下一个 Token 之前暂停和反思等技术，能够将模型性能推高至超出训练阶段获得的基准能力极限。这实质上为提升模型智能开辟了一个新的调节维度，与缩放定律（scaling laws）中确定的模型大小、训练算力和数据量等传统因素相辅相成（Kaplan et al. 2020）。

Recent studies demonstrated that optimizing LLM test-time compute could be more effective than scaling up model parameters (Snell et al. 2024, Wu et al. 2025). Smaller models combined with advanced inference algorithms can offer Pareto-optimal trade-offs in cost and performance.

> **译**：近期研究表明，优化 LLM 的测试时算力可能比单纯放大模型参数更有效（Snell et al. 2024，Wu et al. 2025）。较小的模型结合先进的推理算法，可以在成本和性能之间提供帕累托最优（Pareto-optimal）的权衡。

Snell et al. (2024) evaluated and compared test-time and pretraining compute, and found that they are not 1:1 exchangeable. Test-time compute can cover up the gap easily on easy and medium questions when there is only a small gap in model capability, but proves less effective for hard problems. The ratio between token budgets for pretraining and inference matters a lot. Test-time compute is only preferable when inference tokens are substantially fewer than pretraining ones. This indicates that developing a capable base model with enough pretraining data and compute is still very critical, as test-time compute cannot solve everything or fill in big model capability gaps.

> **译**：Snell 等人（2024）评估并对比了测试时算力与预训练算力，发现二者并非 1:1 可兑换。当模型能力差距较小时，测试时算力可以轻松弥补简单和中等难度问题的差距，但对于难题则效果较差。预训练与推理的 Token 预算比例至关重要。只有当推理 Token 数量明显少于预训练 Token 时，测试时算力才是更优选择。这表明，开发具备足够预训练数据和算力的强大基座模型仍然极其关键，因为测试时算力无法解决所有问题，也无法填补巨大的模型能力鸿沟。

(Left) Evaluation accuracy as a function of test time compute budgets, via iterative revisions or parallel decoding. (Right) Comparing a small model with test-time compute sampling tricks and a 14x larger model with only greedy decoding. We can control the token budgets used at test time such that the ratio of inference to pretraining tokens is > 1 and the benefit of test time compute is clear only the ratio

> **译**：（左图）作为测试时算力预算函数的评估准确率，通过迭代修正或并行解码实现。（右图）将采用测试时算力采样技巧的小模型与仅使用贪婪解码且大 14 倍的模型进行比较。我们可以控制测试时使用的 Token 预算，使得推理与预训练 Token 的比例大于 1，此时测试时算力的优势才分外明显。

s1 models (Muennighoff & Yang, et al. 2025) experimented with scaling up the CoT reasoning path length via budget forcing technique (i.e. forcefully lengthen it by appending the word "wait", or shorten it by terminating the model’s thinking process by appending end-of-thinking token or "Final Answer:"). They observed a clear positive correlation between the average thinking time measured in tokens and the downstream evaluation accuracy.

> **译**：s1 模型（Muennighoff & Yang, et al. 2025）通过预算强制技术（budget forcing technique，即通过追加单词“wait”强制延长，或者通过追加结束思考 Token 或“Final Answer:”来终止模型的思考过程以缩短）实验了扩大 CoT 推理路径长度的方法。他们观察到，以 Token 衡量的平均思考时间与下游评估准确率之间存在明显的正相关关系。

Both parallel and sequential scaling methods of test-time compute shows positive correlation with the evaluation performance in s1 experiments. (Image Muennighoff & Yang, et al. 2025)

> **译**：在 s1 实验中，测试时算力的并行和序列扩展方法均与评估性能表现出正相关。（图片来源：Muennighoff & Yang, et al. 2025）

When comparing this budget forcing technique with other decoding methods of controlling reasoning trace length, it is quite surprising that simple rejection sampling (i.e. sampling generation until the lengths fits a token budget) leads to reversed scaling, meaning that longer CoTs lead to worse performance.

> **译**：当将这种预算强制技术与控制推理轨迹长度的其他解码方法进行比较时，令人惊讶的是，简单的拒绝采样（即持续采样生成直到长度符合 Token 预算）会导致反向缩放，这意味着更长的 CoT 反而会导致更差的性能。

(Left) Longer CoT path length is positively correlated with eval accuracy. (Right) Rejection sampling for controlling the generated CoT path length shows a negative scaling where longer CoTs lead to worse eval accuracy. (Image source: Muennighoff & Yang et al. 2025)

> **译**：（左图）较长的 CoT 路径长度与评估准确率呈正相关。（右图）用于控制生成的 CoT 路径长度的拒绝采样表现出负向缩放，其中更长的 CoT 会导致更差的评估准确率。（图片来源：Muennighoff & Yang et al. 2025）

# What’s for Future#

The exploration of test-time compute and chain-of-thought reasoning presents new opportunities for enhancing model capabilities. More interestingly, via test-time thinking, we are moving towards building future AI systems that mirror the best practices of how humans think, incorporating adaptability, flexibility, critical reflection, and error correction. Excitement with current progress invites us for more future research to improve and understand deeply not just how but why we—and our models—think.

> **译**：对测试时算力和思维链推理的探索为增强模型能力带来了新的机遇。更有趣的是，通过测试时思考，我们正迈向构建未来的 AI 系统——它们将映照人类思考的最佳实践，融入适应性、灵活性、批判性反思和纠错能力。当前进展带来的兴奋感促使我们开展更多未来研究，以深入理解和改进不仅是“如何思考”、更是“我们（以及我们的模型）为何思考”。

At the end, I would like to call for more research for the following open research questions on test time compute and chain-of-thought reasoning.

> **译**：最后，我呼吁针对测试时算力和思维链推理的以下几个开放研究问题开展更多研究。

- Can we incentivize the model to produce human-readable, faithful reasoning paths during RL training while avoiding reward hacking behavior?

- How to define reward hacking? Can we capture reward hacking during RL training or inference without human intervention? How to prevent “whack-a-mole” style of fixes for reward hacking during RL training?

- Self-correction can happen within chain-of-thought or can be encouraged to happen explicitly during multi-turn RL. How can we train the model to correct itself without hallucination or regression when ground truth is not available?

- How to run RL training with CoT rollout for tasks that are highly contextualized, personalized and hard to grade, such as creative writing, coaching, brainstorming?

- When we deploy the model in reality, we cannot grow test time thinking forever and how can we smoothly translate the performance gain back into the base model with reduced inference time cost (e.g. via distillation)?

- How to make test time spending more adaptive according to the difficulty of the problem in hand?

# Citation#

Please cite this work as:

> **译**：请按如下格式引用本工作：

Weng, Lilian. "Why We Think". Lil'Log (May 2025). https://lilianweng.github.io/posts/2025-05-01-thinking/

> **译**：Weng, Lilian. "Why We Think". Lil'Log (May 2025). https://lilianweng.github.io/posts/2025-05-01-thinking/
Or use the BibTex citation:

> **译**：或使用 BibTex 引用：

@article{weng2025think,

> **译**：@article{weng2025think,
title = {Why We Think},

> **译**：title = {Why We Think},
author = {Weng, Lilian},

> **译**：author = {Weng, Lilian},
journal = {lilianweng.github.io},

> **译**：journal = {lilianweng.github.io},
year = {2025},
month = {May},
url = "https://lilianweng.github.io/posts/2025-05-01-thinking/"

> **译**：url = "https://lilianweng.github.io/posts/2025-05-01-thinking/"
}

# References#

[1] Alex Graves. “Adaptive Computation Time for Recurrent Neural Networks.”. arXiv preprint arXiv:1603.08983 (2016).

> **译**：Alex Graves. “Adaptive Computation Time for Recurrent Neural Networks.”. arXiv preprint arXiv:1603.08983 (2016).

[2] Wang Ling, et al. “Program Induction by Rationale Generation: Learning to Solve and Explain Algebraic Word Problems.”. arXiv preprint arXiv:1705.04146 (2017).

> **译**：Wang Ling, et al. “Program Induction by Rationale Generation: Learning to Solve and Explain Algebraic Word Problems.”. arXiv preprint arXiv:1705.04146 (2017).

[3] Karl Cobbe, et al. “Training Verifiers to Solve Math Word Problems.”. arXiv preprint arXiv:2110.14168 (2021).

> **译**：Karl Cobbe, et al. “Training Verifiers to Solve Math Word Problems.”. arXiv preprint arXiv:2110.14168 (2021).

[4] Jason Wei, et al. “Chain of Thought Prompting Elicits Reasoning in Large Language Models.”. NeurIPS 2022.

> **译**：Jason Wei, et al. “Chain of Thought Prompting Elicits Reasoning in Large Language Models.”. NeurIPS 2022.

[5] Maxwell Nye, et al. “Show Your Work: Scratchpads for Intermediate Computation with Language Models.”. arXiv preprint arXiv:2112.00114 (2021).

> **译**：Maxwell Nye, et al. “Show Your Work: Scratchpads for Intermediate Computation with Language Models.”. arXiv preprint arXiv:2112.00114 (2021).

[6] Daniel Kahneman. Thinking, Fast and Slow. Farrar, Straus and Giroux (2013).

> **译**：Daniel Kahneman. Thinking, Fast and Slow. Farrar, Straus and Giroux (2013).

[7] Takeshi Kojima, et al. “Large Language Models are Zero-Shot Reasoners.”. NeurIPS 2022.

> **译**：Takeshi Kojima 等人。“Large Language Models are Zero-Shot Reasoners.”（大语言模型是零样本推理器）。NeurIPS 2022。

[8] Michihiro Yasunaga, et al. “Large Language Models as Analogical Reasoners”. arXiv preprint arXiv:2310.01714 (2023).

> **译**：Michihiro Yasunaga 等人。“Large Language Models as Analogical Reasoners”（大语言模型作为类比推理器）。arXiv 预印本 arXiv:2310.01714 (2023)。

[9] Eric Zelikman, et al. “STaR: Bootstrapping Reasoning With Reasoning.”. NeurIPS 2022.

> **译**：Eric Zelikman 等人。“STaR: Bootstrapping Reasoning With Reasoning.”（STaR：用推理引导自举推理）。NeurIPS 2022。

[10] Xuezhi Wang, et al. “Self-consistency Improves Chain of Thought Reasoning in Language Models.”. ACL 2023.

> **译**：Xuezhi Wang 等人。“Self-consistency Improves Chain of Thought Reasoning in Language Models.”（自一致性提升语言模型中的思维链推理）。ACL 2023。

[11] Ryo Kamoi, et al. “When Can LLMs Actually Correct Their Own Mistakes? A Critical Survey of Self-Correction of LLMs.”. TACL 2024.

> **译**：Ryo Kamoi 等人。“When Can LLMs Actually Correct Their Own Mistakes? A Critical Survey of Self-Correction of LLMs.”（LLM 究竟何时能纠正自身的错误？大语言模型自我纠正批判性综述）。TACL 2024。

[12] Jie Huang, et al. “Large Language Models Cannot Self-Correct Reasoning Yet.”. ICLR 2024.

> **译**：Jie Huang 等人。“Large Language Models Cannot Self-Correct Reasoning Yet.”（大语言模型目前尚无法自我纠正推理）。ICLR 2024。

[13] Noah Shinn, et al. “Reflexion: Language Agents with Verbal Reinforcement Learning.”. arXiv preprint arXiv:2303.11366 (2023).

> **译**：Noah Shinn 等人。“Reflexion: Language Agents with Verbal Reinforcement Learning.”（Reflexion：具备言语强化学习的语言智能体）。arXiv 预印本 arXiv:2303.11366 (2023)。

[14] Yunxiang Zhang, et al. “Small Language Models Need Strong Verifiers to Self-Correct Reasoning.”. ACL Findings 2024.

> **译**：Yunxiang Zhang 等人。“Small Language Models Need Strong Verifiers to Self-Correct Reasoning.”（小型语言模型需要强验证器来自我纠正推理）。ACL Findings 2024。

[15] Hao Liu, et al. “Chain of Hindsight Aligns Language Models with Feedback.”. arXiv preprint arXiv:2302.02676 (2023).

> **译**：Hao Liu 等人。“Chain of Hindsight Aligns Language Models with Feedback.”（后见之明链通过反馈对齐语言模型）。arXiv 预印本 arXiv:2302.02676 (2023)。

[16] Sean Welleck, et al. “Generating Sequences by Learning to Self-Correct.”. arXiv preprint arXiv:2211.00053 (2023).

> **译**：Sean Welleck 等人。“Generating Sequences by Learning to Self-Correct.”（通过学习自我纠正来生成序列）。arXiv 预印本 arXiv:2211.00053 (2023)。

[17] Yuxiao Qu, et al. “Recursive Introspection: Teaching Language Model Agents How to Self-Improve.”. arXiv preprint arXiv:2407.18219 (2024).

> **译**：Yuxiao Qu 等人。“Recursive Introspection: Teaching Language Model Agents How to Self-Improve.”（递归内省：教导语言模型智能体如何自我提升）。arXiv 预印本 arXiv:2407.18219 (2024)。

[18] Aviral Kumar, et al. “Training Language Models to Self-Correct via Reinforcement Learning.”. arXiv preprint arXiv:2409.12917 (2024).

> **译**：Aviral Kumar 等人。“Training Language Models to Self-Correct via Reinforcement Learning.”（通过强化学习训练语言模型进行自我纠正）。arXiv 预印本 arXiv:2409.12917 (2024)。

[19] Hunter Lightman, et al. “Let’s Verify Step by Step.”. arXiv preprint arXiv:2305.20050 (2023).

> **译**：Hunter Lightman 等人。“Let’s Verify Step by Step.”（让我们一步步验证）。arXiv 预印本 arXiv:2305.20050 (2023)。

[20] Yuxi Xie, et al. “Self-Evaluation Guided Beam Search for Reasoning.”. NeurIPS 2023.

> **译**：Yuxi Xie 等人。“Self-Evaluation Guided Beam Search for Reasoning.”（自我评估引导的推理束搜索）。NeurIPS 2023。

[21] Yangzhen Wu, et al. “Inference Scaling Laws: An Empirical Analysis of Compute-Optimal Inference for Problem-Solving with Language Models”. ICLR 2025.

> **译**：Yangzhen Wu 等人。“Inference Scaling Laws: An Empirical Analysis of Compute-Optimal Inference for Problem-Solving with Language Models”（推理缩放定律：使用语言模型解决问题时计算最优推理的实证分析）。ICLR 2025。

[22] Dongwei Jiang, et al. “RATIONALYST: Pre-training Process-Supervision for Improving Reasoning”. arXiv preprint arXiv:2410.01044 (2024).

> **译**：Dongwei Jiang 等人。“RATIONALYST: Pre-training Process-Supervision for Improving Reasoning”（RATIONALYST：用于提升推理的预训练过程监督）。arXiv 预印本 arXiv:2410.01044 (2024)。

[23] Xuezhi Wang and Denny Zhou. “Chain-of-Thought Reasoning Without Prompting.”. arXiv preprint arXiv:2402.10200 (2024).

> **译**：Xuezhi Wang 和 Denny Zhou。“Chain-of-Thought Reasoning Without Prompting.”（无需提示词的思维链推理）。arXiv 预印本 arXiv:2402.10200 (2024)。

[24] DeepSeek-AI. “DeepSeek-V3 Technical Report.” arXiv preprint arXiv:2412.19437 (2024).

> **译**：DeepSeek-AI。“DeepSeek-V3 Technical Report.”（DeepSeek-V3 技术报告）。arXiv 预印本 arXiv:2412.19437 (2024)。

[25] DeepSeek-AI. “DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning.”. arXiv preprint arXiv:2501.12948 (2025).

> **译**：DeepSeek-AI。“DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning.”（DeepSeek-R1：通过强化学习激发大语言模型的推理能力）。arXiv 预印本 arXiv:2501.12948 (2025)。

[26] Luyu Gao, Aman Madaan & Shuyan Zhou, et al. “PAL: Program-aided Language Models.”. ICML 2023.

> **译**：Luyu Gao, Aman Madaan & Shuyan Zhou 等人。“PAL: Program-aided Language Models.”（PAL：程序辅助语言模型）。ICML 2023。

[27] Shunyu Yao, et al. “ReAct: Synergizing Reasoning and Acting in Language Models.”. ICLR 2023.

> **译**：Shunyu Yao 等人。“ReAct: Synergizing Reasoning and Acting in Language Models.”（ReAct：协同语言模型中的推理与行动）。ICLR 2023。

[29] Bowen Baker, et al. “Monitoring Reasoning Models for Misbehavior and the Risks of Promoting Obfuscation.”. arXiv preprint arXiv:2503.11926 (2025).

> **译**：Bowen Baker 等人。“Monitoring Reasoning Models for Misbehavior and the Risks of Promoting Obfuscation.”（监控推理模型的违规行为及助长混淆的风险）。arXiv 预印本 arXiv:2503.11926 (2025)。

[30] Wojciech Zaremba, et al. “Trading Inference-Time Compute for Adversarial Robustness.”. arXiv preprint arXiv:2501.18841 (2025).

> **译**：Wojciech Zaremba 等人。“Trading Inference-Time Compute for Adversarial Robustness.”（以推理时计算换取对抗鲁棒性）。arXiv 预印本 arXiv:2501.18841 (2025)。

[31] Tamera Lanham, et al. “Measuring Faithfulness in Chain-of-Thought Reasoning”. arXiv preprint arXiv:2307.13702 (2023).

> **译**：Tamera Lanham 等人。“Measuring Faithfulness in Chain-of-Thought Reasoning”（衡量思维链推理中的忠实度）。arXiv 预印本 arXiv:2307.13702 (2023)。

[32] Boshi Wang, et al. “Towards Understanding Chain-of-Thought Prompting: An Empirical Study of What Matters.”. ACL 2023.

> **译**：Boshi Wang 等人。“Towards Understanding Chain-of-Thought Prompting: An Empirical Study of What Matters.”（迈向理解思维链提示词：关键因素的实证研究）。ACL 2023。

[33] Miles Turpin, et al. “Language Models Don’t Always Say What They Think: Unfaithful Explanations in Chain-of-Thought Prompting.”. NeuriPS 2023.

> **译**：Miles Turpin 等人。“Language Models Don’t Always Say What They Think: Unfaithful Explanations in Chain-of-Thought Prompting.”（语言模型并不总是言行一致：思维链提示词中的不忠实解释）。NeurIPS 2023。

[34] James Chua & Owain Evans. “Are DeepSeek R1 And Other Reasoning Models More Faithful?”. arXiv preprint arXiv:2501.08156 (2025).

> **译**：James Chua & Owain Evans。“Are DeepSeek R1 And Other Reasoning Models More Faithful?”（DeepSeek R1 及其他推理模型更忠实吗？）。arXiv 预印本 arXiv:2501.08156 (2025)。

[35] Yanda Chen et al. “Reasoning Models Don’t Always Say What They Think”. arXiv preprint arXiv:2505.05410 (2025).

> **译**：Yanda Chen 等人。“Reasoning Models Don’t Always Say What They Think”（推理模型并不总是言行一致）。arXiv 预印本 arXiv:2505.05410 (2025)。

[36] Edward Yeo, et al. “Demystifying Long Chain-of-Thought Reasoning in LLMs.”. arXiv preprint arXiv:2502.03373 (2025).

> **译**：Edward Yeo 等人。“Demystifying Long Chain-of-Thought Reasoning in LLMs.”（揭秘大语言模型中的长思维链推理）。arXiv 预印本 arXiv:2502.03373 (2025)。

[37] Mostafa Dehghani, et al. “Universal Transformers.”. ICLR 2019.

> **译**：Mostafa Dehghani 等，“Universal Transformers”，ICLR 2019。

[38] DeLesley Hutchins, et al. “Block-Recurrent Transformers.”. NeurIPS 2022.

> **译**：DeLesley Hutchins 等，“Block-Recurrent Transformers”，NeurIPS 2022。

[39] Aydar Bulatov, et al. “Recurrent Memory Transformers.”. NeuriPS 2022.

> **译**：Aydar Bulatov 等，“Recurrent Memory Transformers”，NeurIPS 2022。

[40] Jonas Geiping, et al. “Scaling up Test-Time Compute with Latent Reasoning: A Recurrent Depth Approach.”. arXiv preprint arXiv:2502.05171 (2025).

> **译**：Jonas Geiping 等，“Scaling up Test-Time Compute with Latent Reasoning: A Recurrent Depth Approach”，arXiv 预印本 arXiv:2502.05171 (2025)。

[41] Herel & Mikolov. “Thinking Tokens for Language Modeling.”. AITP 2023.

> **译**：Herel & Mikolov，“Thinking Tokens for Language Modeling”，AITP 2023。

[42] Sachin Goyal et al. “Think before you speak: Training Language Models With Pause Tokens.”. ICLR 2024.

> **译**：Sachin Goyal 等，“Think before you speak: Training Language Models With Pause Tokens”，ICLR 2024。

[43] Eric Zelikman, et al. “Quiet-STaR: Language Models Can Teach Themselves to Think Before Speaking.”. arXiv preprint arXiv:2403.09629 (2025).

> **译**：Eric Zelikman 等，“Quiet-STaR: Language Models Can Teach Themselves to Think Before Speaking”，arXiv 预印本 arXiv:2403.09629 (2025)。

[44] Wangchunshu Zhou et al. “Towards Interpretable Natural Language Understanding with Explanations as Latent Variables.”. NeurIPS 2020.

> **译**：Wangchunshu Zhou 等，“Towards Interpretable Natural Language Understanding with Explanations as Latent Variables”，NeurIPS 2020。

[45] Du Phan et al. “Training Chain-of-Thought via Latent-Variable Inference.”. NeurIPS 2023.

> **译**：Du Phan 等，“Training Chain-of-Thought via Latent-Variable Inference”，NeurIPS 2023。

[46] Yangjun Ruan et al. “Reasoning to Learn from Latent Thoughts.”. arXiv preprint arXiv:2503.18866 (2025).

> **译**：Yangjun Ruan 等，“Reasoning to Learn from Latent Thoughts”，arXiv 预印本 arXiv:2503.18866 (2025)。

[47] Xuezhi Wang et al. “Rationale-Augmented Ensembles in Language Models.”. arXiv preprint arXiv:2207.00747 (2022).

> **译**：Xuezhi Wang 等，“Rationale-Augmented Ensembles in Language Models”，arXiv 预印本 arXiv:2207.00747 (2022)。

[48] Jared Kaplan, et al. “Scaling Laws for Neural Language Models.”. arXiv preprint arXiv:2001.08361 (2020).

> **译**：Jared Kaplan 等，“Scaling Laws for Neural Language Models”，arXiv 预印本 arXiv:2001.08361 (2020)。

[49] Niklas Muennighoff & Zitong Yang, et al. “s1: Simple test-time scaling.”. arXiv preprint arXiv:2501.19393 (2025).

> **译**：Niklas Muennighoff & Zitong Yang 等，“s1: Simple test-time scaling”，arXiv 预印本 arXiv:2501.19393 (2025)。

[50] Peiyi Wang, et al. “Math-Shepherd: Verify and Reinforce LLMs Step-by-step without Human Annotations” arXiv preprint arXiv:2312.08935 (2023).

> **译**：Peiyi Wang 等，“Math-Shepherd: Verify and Reinforce LLMs Step-by-step without Human Annotations”，arXiv 预印本 arXiv:2312.08935 (2023)。

[51] Yixin Liu, et al. “Improving Large Language Model Fine-tuning for Solving Math Problems.” arXiv preprint arXiv:2310.10047 (2023).

> **译**：Yixin Liu 等，“Improving Large Language Model Fine-tuning for Solving Math Problems”，arXiv 预印本 arXiv:2310.10047 (2023)。

[52] Charlie Snell, et al. “Scaling LLM Test-Time Compute Optimally can be More Effective than Scaling Model Parameters.”. arXiv preprint arXiv:2408.03314 (2024).

> **译**：Charlie Snell 等，“Scaling LLM Test-Time Compute Optimally can be More Effective than Scaling Model Parameters”，arXiv 预印本 arXiv:2408.03314 (2024)。

[53] OpenAI. o1-preview: “Learning to reason with LLMs.” Sep 12, 2024.

> **译**：OpenAI. o1-preview：“Learning to reason with LLMs”，2024年9月12日。

[54] OpenAI. o3: “Introducing OpenAI o3 and o4-mini.” Apr 16, 2025.

> **译**：OpenAI. o3：“Introducing OpenAI o3 and o4-mini”，2025年4月16日。
