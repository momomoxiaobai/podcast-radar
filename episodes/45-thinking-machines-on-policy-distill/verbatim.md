# On-Policy Distillation (Thinking Machines Lab) · 原文全文

> **来源说明**：源自官方原文全文（https://thinkingmachines.ai/blog/on-policy-distillation/）
>
> **阅读导航**：本页为 100% 完整原始文本（零删减，支持上方关键词检索跳转）。快速把握核心结论请切换 [[tab:digest|精华摘要]]，图文结构化精读请切换 [[tab:transcript|精编全文]]，人物与概念速查见 [[tab:glossary|人物与术语]]。

---

LLMs are capable of expert performance in focused domains, a result of several capabilities stacked together: perception of input, knowledge retrieval, plan selection, and reliable execution. This requires a stack of training approaches, which we can divide into three broad stages:

> **译**：大语言模型在专注领域中能够展现出专家级的性能，这是多项能力叠加的结果：输入感知、知识检索、计划选择以及可靠执行。这需要一系列训练方法的支持，我们可以将其大致分为三个阶段：

- Pre-training teaches general capacities such as language use, broad reasoning, and world knowledge.
- Mid-training imparts domain knowledge, such as code, medical databases, or internal company documents.
- Post-training elicits targeted behavior, such as instruction following, reasoning through math problems, or chat.

Smaller models with stronger training often outperform larger, generalist models in their trained domains of expertise. There are many benefits to using smaller models: they can be deployed locally for privacy or security considerations, can continuously train and get updated more easily, and save on inference costs. Taking advantage of these requires picking the right approach for the later stages of training.

> **译**：经过更强训练的较小模型，在其受训的专业领域中，往往能够表现得优于更大规模的通用模型。使用较小模型有诸多好处：它们可以出于隐私或安全考虑在本地部署，能够更轻松地进行持续训练和更新，并且能节省推理成本。要充分利用这些优势，就需要为训练的后期阶段选择正确的方法。

Approaches to post-training a “student” model can be divided into two kinds:

> **译**：对“学生”模型进行后训练的方法大致可以分为两种：

- On-policy training samples rollouts from the student model itself, and assigns them some reward.
- Off-policy training relies on target outputs from some external source that the student learns to imitate.

For example, we may wish to train a compact model to solve math questions such as:

> **译**：例如，我们可能希望训练一个紧凑型模型来解答数学问题，例如：

We can do on-policy training via reinforcement learning, by grading each student rollout on whether it solves the question. This grading can be done by a human, or by a “teacher” model that reliably gets the correct answer.

> **译**：我们可以通过强化学习进行在线训练（on-policy training），方法是对学生的每个生成轨迹（rollout）是否能解出问题进行打分。这种打分可以由人类完成，也可以由能够可靠得出正确答案的“教师”模型来完成。

The strength of on-policy training is that by training on samples from itself, the student learns to avoid mistakes in a more direct way. But RL has a major downside: it provides very sparse feedback, teaching a fixed number of bits per training episode regardless of the number of tokens used. In our example above, the student learns that “21” is the wrong answer and updates away from producing the rollout it tried. But it doesn’t learn where exactly the mistake was made, whether it got the order of operations wrong or erred in the arithmetic itself. This sparsity of feedback makes RL inefficient for many applications.

> **译**：在线训练的优势在于，通过对自身生成的样本进行训练，学生模型能够以更直接的方式学会避免错误。但强化学习有一个重大缺点：它提供的反馈非常稀疏，无论使用的词元（token）数量多少，每个训练回合只能提供固定数量的比特信息。在我们上面的例子中，学生模型得知“21”是错误答案，并调整自身参数以避免产生它刚才尝试的那段生成轨迹。但它并没有学到具体是在哪里犯了错，无论是弄错了运算顺序还是算术本身出错。这种反馈的稀疏性使得强化学习在许多应用中效率低下。

Off-policy training is often done with supervised fine-tuning (SFT): training on a curated set of task-specific labeled examples. The source of these labeled examples can be a teacher model that is proven to perform well on the task at hand.

> **译**：离线训练（off-policy training）通常通过监督微调（SFT）来完成：即在一个精心策划的特定任务标注样本集上进行训练。这些标注样本的来源可以是一个已被证明在当前任务上表现优秀的教师模型。

We can use a mechanism called distillation: training the student to match the output distribution of a teacher model. We train on teacher trajectories: the complete sequence of generated tokens including intermediate thinking steps. We can use the teacher’s full next-token distribution at each step (often called “logit distillation”) or just sample given sequences. In practice, sampling sequences provides an unbiased estimation of the teacher’s distribution and arrives at the same objective. The student updates towards each token in the sequence in proportion to how unlikely it was to generate that token itself, represented by darker color in the example below:

> **译**：我们可以使用一种名为蒸馏（distillation）的机制：训练学生模型以匹配教师模型的输出轨迹分布。我们在教师轨迹上进行训练：即生成的完整词元序列，包括中间的思考步骤。我们可以在每个步骤使用教师完整的下一个词元分布（通常称为“logit 蒸馏”），或者直接对给定的序列进行采样。在实践中，采样序列为教师的分布提供了无偏估计，并能达到相同的优化目标。学生模型会根据其自身生成该词元的不可能性（在下方示例中由较深的颜色表示）成比例地向序列中的每个词元进行参数更新：

Distillation from large model teachers has proven effective in training small models to follow instructions,Alpaca: A Strong, Replicable Instruction-Following Model (Taori et al, 2021)reason on math and science,OpenThoughts: Data Recipes for Reasoning Models (Guha et al, 2025)extract clinical informationDistilling Large Language Models for Efficient Clinical Information Extraction (Vedula et al, 2025) from medical notes, and engage in multi-turn chat dialogues.Enhancing Chat Language Models by Scaling High-quality Instructional Conversations (Ding et al, 2023) The distillation datasets used for these and other applications are often open-sourced and published.

> **译**：来自大模型教师的蒸馏已被证明在以下方面非常有效：训练小模型遵循指令（Alpaca: A Strong, Replicable Instruction-Following Model，Taori 等人，2021年）、在数学和科学方面进行推理（OpenThoughts: Data Recipes for Reasoning Models，Guha 等人，2025年）、从医疗记录中提取临床信息（Distilling Large Language Models for Efficient Clinical Information Extraction，Vedula 等人，2025年），以及参与多轮聊天对话（Enhancing Chat Language Models by Scaling High-quality Instructional Conversations，Ding 等人，2023年）。用于这些及其他应用的蒸馏数据集通常会开源并发布。

The drawback of off-policy training is that the student learns in contexts frequented by the teachers, not ones the student itself will often find itself in. This can cause compounding error: if the student makes an early mistake that the teacher never makes, it finds itself diverging ever farther from the states it observed in training. This problem becomes particularly acute when we care about the student’s performance on long sequences. To avoid this divergence, the student must learn to recover from its own mistakes.

> **译**：离线训练的缺点在于，学生模型学习的上下文是教师经常造访的上下文，而不是学生自己在实际中经常会遇到的上下文。这会导致误差累积（compounding error）：如果学生犯了一个教师从不犯的早期错误，它就会发现自己与训练中所观察到的状态偏离得越来越远。当我们关注学生模型在长序列上的表现时，这个问题会变得尤为突出。为了避免这种偏离，学生必须学会从自身的错误中恢复。

Another issue observed with off-policy distillation is that the student can learn to imitate the teacher’s style and confidence but not necessarily its factual accuracy.The False Promise of Imitating Proprietary LLMs (Gudibande et al, 2023)

> **译**：在离线蒸馏中观察到的另一个问题是，学生模型可能会学会模仿教师的风格和置信度，但不一定能学到其实际的事实准确性（The False Promise of Imitating Proprietary LLMs，Gudibande 等人，2023年）。

If you’re learning to play chess, on-policy RL is analogous to playing games with no coaching. The feedback of winning or losing a match is tied directly to your own play, but is received only once per match and doesn’t tell you which moves contributed most to the outcome. Off-policy distillation is analogous to watching a grandmaster playing—you observe extremely strong chess moves, but they are played in board states that a novice player will rarely find themselves in.

> **译**：如果你正在学习下国际象棋，在线强化学习就类似于在没有教练的情况下下棋。赢得或输掉比赛的反馈直接与你自己的棋局表现挂钩，但每局比赛只能收到一次，并且不会告诉你具体是哪几步棋对最终结果贡献最大。离线蒸馏则类似于观看特级大师下棋——你观察到了极强的棋步，但它们是在新手玩家极少会遇到的棋盘状态下走出来的。

We want to combine the on-policy relevance of RL with the dense reward signal of distillation. For learning chess, this would be a teacher that grades each of your own moves on a scale from “blunder” to “brilliant”. For LLM post-training, it’s on-policy distillation.

> **译**：我们希望将强化学习的在线相关性与蒸馏的密集奖励信号结合起来。对于学习国际象棋来说，这就相当于一个对你的每一步棋从“严重失误”到“精妙绝伦”进行评级的教练。对于大模型的后训练而言，这就是在线蒸馏（on-policy distillation）。

Screenshot from chess.com. Each move is color-graded by an analysis engine, which labels moves as blunders (red), mistakes (orange), inaccuracies (yellow), or brilliant (blue).

> **译**：来自 chess.com 的截图。每一步棋都由分析引擎进行颜色评级，引擎将棋步标记为严重失误（红色）、失误（橙色）、不精确（黄色）或精妙绝伦（蓝色）。

## On-policy distillation — best of both worlds

The core idea of on-policy distillation is to sample trajectories from the student model and use a high-performing teacher to grade each token of each trajectory. Returning to our math example above, on-policy distillation would score each step of the solution punishing the mistakes that caused the student to arrive at the wrong answer while reinforcing the ones that were executed correctly.

> **译**：在线蒸馏的核心思想是从学生模型中采样轨迹，并使用高性能的教师模型对每个轨迹的每个词元进行打分。回到我们上面的数学例子，在线蒸馏会对解题的每个步骤进行评分，惩罚导致学生得出错误答案的错误，同时强化那些正确执行的步骤。

In this post, we explore the application of on-policy distillation for tasks such as training a model for math reasoning and training an assistant model that combines domain knowledge with instruction following. We apply on-policy distillation on models that have a foundation of capabilities from pre- and mid-training. We find that it is a cheap and powerful approach to post-training, combining the advantages of on-policy training with a dense reward signal.

> **译**：在这篇文章中，我们探讨了在线蒸馏在诸如训练数学推理模型以及训练一个兼具领域知识与指令遵循能力的助手模型等任务中的应用。我们在具备预训练和中期训练（mid-training）能力基础的模型上应用在线蒸馏。我们发现，这是一种廉价且强大的后训练方法，它将在线训练的优势与密集的奖励信号结合在了一起。

 | Method | Sampling | Reward signal

 | Supervised finetuning | off-policy | dense

 | Reinforcement learning | on-policy | sparse

 | On-policy distillation | on-policy | dense

Our work with on-policy distillation draws inspiration from DAGGER,A Reduction of Imitation Learning and Structured Prediction to No-Regret Online Learning (Ross et al, 2010) an iterative SFT algorithm that includes teacher evaluations of student-visited states. It is also similar to process reward modeling,Let’s Verify Step by Step (Lightman et al, 2023) an RL approach that scores every step in the student model’s chain-of-thought. We extend prior on-policy distillation work by Agarwal et al,On-Policy Distillation of Language Models: Learning from Self-Generated Mistakes (Agarwal et al, 2023)Gu et al,MiniLLM: Knowledge Distillation of Large Language Models (Gu et al, 2023) and the Qwen3 teamQwen3 Technical Report (Qwen Team, 2025). Using the Tinker training API, we replicate Qwen3’s result of achieving equivalent performance on reasoning benchmarks with on-policy distillation for a fraction the cost of RL.

> **译**：我们关于在线蒸馏的工作汲取了 DAGGER（A Reduction of Imitation Learning and Structured Prediction to No-Regret Online Learning，Ross 等人，2010年）的灵感，这是一个包含教师对学生访问过状态进行评估的迭代式 SFT 算法。它也类似于过程奖励建模（Let’s Verify Step by Step，Lightman 等人，2023年），这是一种对学生模型思维链中的每个步骤进行评分的强化学习方法。我们扩展了 Agarwal 等人（On-Policy Distillation of Language Models: Learning from Self-Generated Mistakes，Agarwal 等人，2023年）、Gu 等人（MiniLLM: Knowledge Distillation of Large Language Models，Gu 等人，2023年）以及 Qwen3 团队（Qwen3 Technical Report，Qwen Team，2025年）先前关于在线蒸馏的工作。利用 Tinker 训练 API，我们通过在线蒸馏以极小的一小部分强化学习成本，复现了 Qwen3 在推理基准测试中获得同等性能的结果。

## Implementation

You can follow along with each step of the implementation in the Tinker cookbook.

> **译**：你可以在 Tinker 烹饪指南（cookbook）中跟随实现步骤进行操作。

### Loss function: reverse KL

On-policy distillation can use a variety of loss functions for grading the student’s trajectories.See Agarwal et al. for an analysis of various loss function choices. For simplicity, we choose the per-token reverse KL—the divergence between the student’s (πθ\pi_\thetaπθ​) and teacher’s (πteacher\pi_\text{teacher}πteacher​) distribution for each token conditioned on the same prior trajectory:

> **译**：在线蒸馏可以使用各种损失函数来对学生的轨迹进行评分（关于各种损失函数选择的分析，请参见 Agarwal 等人的论文）。为了简单起见，我们选择逐词元的反向 KL 散度（reverse KL）——即在相同先前轨迹的条件限制下，每个词元的学生分布（\(\pi_\theta\)）与教师分布（\(\pi_\text{teacher}\)）之间的散度：

KL(πθ∣∣πteacher)=Ex∼πθ[log⁡πθ(xt+1∣x1..t)−log⁡πteacher(xt+1∣x1..t)]\text{KL}\Bigl(\pi_\theta \lvert\rvert \pi_\text{teacher}\Bigr) = \mathbb{E}_{x \sim {\pi_\theta}} \Bigl[ \log \pi_\theta(x_{t+1} | x_{1..t}) - \log \pi_\text{teacher}(x_{t+1} | x_{1..t}) \Bigr]KL(πθ​∣∣πteacher​)=Ex∼πθ​​[logπθ​(xt+1​∣x1..t​)−logπteacher​(xt+1​∣x1..t​)]

> **译**：\(\text{KL}\Bigl(\pi_\theta \lvert\rvert \pi_\text{teacher}\Bigr) = \mathbb{E}_{x \sim {\pi_\theta}} \Bigl[ \log \pi_\theta(x_{t+1} | x_{1..t}) - \log \pi_\text{teacher}(x_{t+1} | x_{1..t}) \Bigr]\)

Our reward function minimizes the reverse KL, which pushes the student to approximate the teacher’s behavior in every state the student finds itself in. When the student behaves identically to the teacher, reverse KL is zero. For simplicity, we use a discount factor of zero: at any given timestep,Although more mathematically correct, we do not find discount factors > 0 to improve performance in practice, so we choose zero for simplicity. the student only optimizes the immediate next token, with no consideration for future tokens.

> **译**：我们的奖励函数旨在最小化反向 KL 散度，这会促使学生模型在自身所处的每一个状态下都去逼近教师模型的行为。当学生的行为与教师完全一致时，反向 KL 散度为零。为了简单起见，我们使用的折扣因子为零：在任何给定的时间步，尽管从数学上讲更严谨，但在实践中我们发现大于零的折扣因子并不能提升性能，因此出于简洁考虑，我们选择将其设为零，学生仅对紧随其后的下一个 Token 进行优化，而不考虑未来的 Token。

Reverse KL has natural synergy with RL, which generally optimizes a form of sequence-level reverse KL induced by the reward model. However, unlike most reward models in practice, the reverse KL is “unhackable” in the sense that low KL always corresponds to a high probability of desirable behavior from the teacher model’s point of view. Two other useful properties of reverse KL are that it is “mode seeking”See Eric Jang’s post for more discussion of mode seeking behaviors.—it learns one specific behavior (the teacher’s) instead of spreading its distribution across several suboptimal options—and it reduces exposure bias.Scheduled Sampling for Sequence Prediction with Recurrent Neural Networks (Bengio et al, 2015). See Gu et al. for more discussion.

> **译**：反向 KL 散度与强化学习具有天然的协同作用，后者通常会优化由奖励模型诱导的序列级反向 KL 散度的一种形式。然而，与实践中的大多数奖励模型不同，这种反向 KL 散度是“不可被黑客攻击（unhackable）”的，因为从教师模型的角度来看，较低的 KL 散度总是对应着期望行为的高概率。反向 KL 散度的另外两个有用特性是它是“求模的（mode seeking）”——它学习的是一种特定的行为（即教师的行为），而不是将概率分布分散在几个次优选项上——并且它减少了暴露偏差。

This approach offers significant compute savings. Since it doesn’t require a rollout to finish sampling to calculate the reward, we can use shorter or partial rollouts for training. Querying the teacher’s log probabilities also requires just a single forward pass from the larger model, while the trajectories are generated by the smaller and cheaper student.

> **译**：这种方法带来了显着的算力节省。由于它不需要等待采样 rollout 完成来计算奖励，因此我们可以使用更短或部分的 rollout 进行训练。查询教师模型的对数概率也只需大模型进行一次前向传递，而轨迹则由更小、更便宜的学生模型生成。

We do not require a separate reward or labeling model either. There could be advantages to combining distillation-based per-token rewards with sequence-level environment rewards; this is an interesting area for potential future research.

> **译**：我们既不需要单独的奖励模型，也不需要单独的标注模型。将基于蒸馏的逐 Token 奖励与序列级环境奖励相结合可能会带来优势，这是未来潜在研究的一个有趣方向。

### Illustration

Below we see a real example of an incorrect student trajectory graded by a teacher. The example is from SimpleBench, and relies on the model making a key observation that the question’s premise is important: the correct answer is “B. 0” since ice cubes will melt in a frying pan. The student, Qwen3-4B-Instruct-2507, incorrectly treats this as a pure math problem with no consideration of the physical context.

> **译**：下面我们来看一个由教师模型评分的学生错误轨迹真实示例。该示例来自 SimpleBench，它依赖于模型做出一个关键观察，即问题的物理前提非常重要：正确答案是“B. 0”，因为冰块放在平底锅里会融化。而学生模型 Qwen3-4B-Instruct-2507 错误地将其当作纯数学问题处理，完全没有考虑物理背景。

Example trajectory graded by a teacher model. Tokens in darker red correspond to a higher reverse KL.

> **译**：由教师模型评分的轨迹示例。颜色更深的红色 Token 对应着更高的反向 KL 散度。

Darker colors represent tokens that receive a higher penalty from the teacher model, Qwen3-235B-A22B-Instruct-2507, which solves this problem correctly. We see that it penalizes tokens that start phrases which lead the student astray, intuitively corresponding to important “forking tokens” for guiding reasoning.Beyond the 80/20 Rule: High-Entropy Minority Tokens Drive Effective Reinforcement Learning for LLM Reasoning (Wang et al, 2025) The final answer, though wrong, isn’t penalized—it is entirely predictable conditional on the whole preceding sequence.

> **译**：颜色更深的区域代表受到教师模型（正确解出该问题的 Qwen3-235B-A22B-Instruct-2507）更高惩罚的 Token。我们可以看到，它惩罚了那些开启了将学生带入歧途的短语的 Token，这在直觉上对应着引导推理的重要“分叉 Token（forking tokens）”。最终的答案虽然错误，但并没有受到惩罚——在给定整个前缀序列的情况下，它是完全可预测的。

### Pseudocode

We implement on-policy distillation on top of the RL script in Tinker, which already implements sampling, reward computation, and policy gradient-style training.Our implementation can actually be a one-line change on top of RL implementations which use KL regularization: we merely swap out the regularizer model.

> **译**：我们在 Tinker 的强化学习脚本之上实现了在线蒸馏，该脚本已经具备了采样、奖励计算和策略梯度风格的训练功能。我们的实现实际上只需在使用了 KL 正则化的强化学习实现上做一行代码的改动：我们只需置换掉正则化模型即可。

- Initialize teacher client. The Tinker API enables easily creating different clients for different models, without needing to worry about the utilization of model engines. We use a sampling client, as we do not need to propagate logprobs through the teacher model.
- Sample trajectories. We sample rollouts from the student exactly as we would in RL. During sampling, RL already computes the student’s logprobs log⁡πθ(x)\log \pi_\theta(x)logπθ​(x) for use as part of the importance-sampling loss.
- Compute reward. We query the teacher client with compute_logprobs on the sampled trajectories, which returns the teacher’s logprobs log⁡πteacher(x)\log \pi_\text{teacher}(x)logπteacher​(x) on the tokens xxx sampled by the student.In this post, we do not consider logit (top-k) distillation in any of our experiments, which could be used to further improve compute efficiency. We then use this to calculate the reverse KL.
- Train with RL. We set the per-token advantage to the negative reverse KL, and call the RL importance-sampling loss function to perform the training update on the student model.

# Initialize teacher client (main):teacher_client = service_client.create_sampling_client( base_model=teacher_config.base_model, model_path=teacher_config.load_checkpoint_path,)# Sample trajectories (main):trajectories = do_group_rollout(student_client, env_group_builder)sampled_logprobs = trajectories.loss_fn_inputs["logprobs"]# Compute reward (compute_teacher_reverse_kl):teacher_logprobs = teacher_client.compute_logprobs(trajectories)reverse_kl = sampled_logprobs - teacher_logprobstrajectories["advantages"] = -reverse_kl# Train with RL (train_step):training_client.forward_backward(trajectories, loss_fn="importance_sampling")

In the experiments below, we generally apply on-policy distillation to models that have already been mid-trained on specific domain knowledge. This training increases the probability that the student will generate tokens within the teacher’s distribution, though it’s usually far from sufficient for replicating the teacher’s performance.SFT, using forwards KL, adds support for new tokens. Reverse-KL methods can then perform mode seeking within the initialization’s support. Often, as we’ll see in our personalization example, the probability of generating the relevant tokens starts at zero as the student lacks any relevant domain knowledge.

> **译**：在下面的实验中，我们通常将在线蒸馏应用于已经针对特定领域知识进行过中训练（mid-trained）的模型。这种训练提高了学生生成教师分布内 Token 的概率，尽管它通常远不足以复制教师的性能。使用前向 KL 的 SFT 为新 Token 增加了支持。随后，反向 KL 方法可以在初始化的支持范围内执行求模。通常，正如我们将在个性化示例中所看到的，由于学生缺乏任何相关的领域知识，生成相关 Token 的概率一开始为零。

We use on-policy distillation for post-training, and compare it to other approaches to this last crucial stage of training expert models.

> **译**：我们使用在线蒸馏进行后训练，并将其与其他方法进行对比，以应对专家模型训练的最后一个关键阶段。

## Distillation for reasoning

We use distillation to train mathematical reasoning in the Qwen3-8B-Base model, using Qwen3-32B as a teacher model. Both the teacher (Qwen3-32B) and student (Qwen3-8B-Base) are supported models on Tinker today, so you can reproduce our experiments with the Tinker cookbook.Update (June 2026): The teacher (Qwen3-32B) and student (Qwen3-8B-Base) used here have since been retired from the Tinker model lineup. The distillation recipes in the Tinker cookbook have been updated to use Qwen3.5-9B-Base as the student and Qwen3.5-9B as the teacher, so the experiments remain reproducible.

> **译**：我们使用蒸馏在 Qwen3-8B-Base 模型中训练数学推理能力，并使用 Qwen3-32B 作为教师模型。教师（Qwen3-32B）和学生（Qwen3-8B-Base）目前都是 Tinker 支持的模型，因此你可以通过 Tinker 的 cookbook 复现我们的实验。更新（2026 年 6 月）：这里使用的教师（Qwen3-32B）和学生（Qwen3-8B-Base）自那时起已从 Tinker 模型阵容中退役。Tinker cookbook 中的蒸馏配方已更新为使用 Qwen3.5-9B-Base 作为学生、Qwen3.5-9B 作为教师，因此实验依然可以复现。

### Off-policy distillation

As mentioned above, all our experiments start with mid-training in the form of off-policy distillation—supervised fine-tuning on a dataset of teacher-generated examples. The dataset used for mathematical reasoning is OpenThoughts-3, a collection of reasoning prompts and responses generated by QwQ-32B (a reasoning model similar to Qwen3-32B).

> **译**：如前所述，我们所有的实验都从以离线蒸馏形式进行的中训练开始——即在教师生成的示例数据集上进行监督微调。用于数学推理的数据集是 OpenThoughts-3，这是一个由 QwQ-32B（类似于 Qwen3-32B 的推理模型）生成的推理提示和响应集合。

Training the student (Qwen3-8B-Base) on 400k prompts with full fine-tuning achieves a score of 60% on AIME’24, a benchmark of math problems. We can also train with LoRA,LoRA: Low-Rank Adaptation of Large Language Models (Hu et al, 2021) though it lags behind full fine-tuning when training on high-volume datasets. In all cases, we see performance increase log-linearly—the initial performance gains are cheap but the latter are costly.

> **译**：在 400k 个提示上对学生（Qwen3-8B-Base）进行全量微调，在数学问题基准测试 AIME’24 上取得了 60% 的分数。我们也可以使用 LoRA 进行训练，不过在海量数据集上训练时，它的表现落后于全量微调。在所有情况下，我们都看到性能呈对数线性增长——初始的性能提升成本低廉，但后期的提升则代价高昂。

AIME’24 score over the course of off-policy distillation (SFT). After the initial 50-100K prompts, performance follows a predictable log-linear scaling curve. As predicted in LoRA Without Regret, we observe worse LoRA performance when running large-scale SFT with high batch size.

> **译**：在离线蒸馏（SFT）过程中 AIME’24 的得分变化。在最初的 50-100K 个提示之后，性能遵循可预测的对数线性扩展曲线。正如《LoRA Without Regret》中所预测的那样，我们在运行具有高批大小的大规模 SFT 时观察到了更差的 LoRA 性能。

We can treat the model fine-tuned on 400k prompts as a checkpoint before trying various post-training approaches to increase its performance. We can compare the effort it would take to raise the score on the AIME’24 benchmark from 60% to 70%.

> **译**：我们可以将经过 400k 个提示微调的模型视为一个检查点，然后尝试各种后训练方法来提升其性能。我们可以对比将 AIME’24 基准测试的分数从 60% 提高到 70% 所需的工作量。

The default approach is to fine-tune on more prompts, continuing the process of off-policy distillation. Extrapolating the log-linear trend, we estimate that the model would achieve 70% on AIME’24 at approximately 2M prompts. This extrapolation requires the scaling law to hold up without stalling, which isn’t trivial. However, there are examples of large-scale off-policy distillation improving an 8B model’s performance past 70%, such as OpenThoughts-3 and DeepSeek-R1-0528-Qwen3-8B.DeepSeek-R1-0528-Qwen3-8B achieves 86% on the benchmark, with the number of training prompts not specified. Older models (Qwen2.5-7B, Qwen2.5-14B) achieve performance of 55.5% and 69.7%, respectively, after training on 800k distillation prompts from DeepSeek-R1. We can use this extrapolation as an optimistic estimate for the cost-performance ratio of off-policy distillation.

> **译**：默认的方法是在更多提示上进行微调，继续离线蒸馏的过程。外推对数线性趋势，我们估计模型在约 2M 个提示时将在 AIME’24 上达到 70% 的分数。这种外推要求扩展律在不陷入停滞的情况下保持成立，这并非易事。不过，也有大规模离线蒸馏将 8B 模型的性能提升至 70% 以上的例子，例如 OpenThoughts-3 和 DeepSeek-R1-0528-Qwen3-8B。我们可以将此项外推用作离线蒸馏成本效益比的乐观估计。

### Reinforcement learning

The Qwen3 technical report reaches performance of 67.6% on the benchmark using 17,920 GPU hours of RL on top of a similar SFT initialization. It is hard to compare this directly to the cost of distillation, but given some reasonable assumptions about the SFT training stack, this is similar to the cost of training on 2M off-policy distillation prompts.

> **译**：Qwen3 技术报告显示，在类似的 SFT 初始化之上，通过 17,920 个 GPU 小时的强化学习，在基准测试上达到了 67.6% 的性能。这很难直接与蒸馏的成本进行比较，但基于对 SFT 训练技术栈的一些合理假设，这与在 2M 个离线蒸馏提示上进行训练的成本相当。

 | Method | AIME’24 | GPQA-Diamond | GPU Hours

 | Off-policy distillation | 55.0% | 55.6% | Unreported

 | + Reinforcement learning | 67.6% | 61.3% | 17,920

 | + On-policy distillation | 74.4% | 63.3% | 1,800

From Qwen3 Technical Report, Table 21.

> **译**：摘自 Qwen3 技术报告表 21。

The Qwen team also reports reaching a higher score of 74.4 on AIME’24 at one-tenth the cost of RL with on-policy distillation, which served as inspiration for our work. We attempt to replicate it below in our basic setup.

> **译**：Qwen3 团队还报告称，通过在线蒸馏，以强化学习十分之一的成本，在 AIME’24 上取得了 74.4 的更高分数，这为我们的工作提供了灵感。我们尝试在基础设置中对其进行复现，结果如下。

### On-policy distillation

As an alternative to off-policy distillation or RL, we run on-policy distillation as described above.We actually use Qwen3-8B as a teacher, as it performs slightly better. However, for the purpose of comparing compute, we can still measure the FLOPs of the 32B model. Starting from the 400k SFT checkpoint, on-policy distillation achieves an AIME’24 of 70% in about 150 steps.150 steps corresponds to about 77K prompts; we train with 4 samples per prompt.

> **译**：作为离线蒸馏或强化学习（RL）的替代方案，我们如上所述运行在线蒸馏。我们实际上使用 Qwen3-8B 作为教师模型，因为它的性能略好一些。不过，出于对比计算量的目的，我们依然可以衡量 32B 模型的 FLOPs。从 400k SFT 检查点开始，在线蒸馏在大约 150 步内就使 AIME’24 达到了 70%。150 步大约对应 77K 个提示词；我们每个提示词训练 4 个样本。

AIME’24 over the course of on-policy distillation. We measure additonal compute in terms of training FLOPs (see below). On-policy distillation is significantly more compute-efficient than SFT, especially for LoRA models. At rank = 32, LoRA trails full finetuning by 13% after SFT, but only 6% after on-policy distillation.

> **译**：在线蒸馏过程中的 AIME’24 表现。我们以训练 FLOPs 来衡量额外的计算量（见下文）。在线蒸馏在计算效率上显著高于 SFT，特别是对于 LoRA 模型。在秩（rank）为 32 时，经过 SFT 后，LoRA 比全量微调落后 13%，但在经过在线蒸馏后仅落后 6%。

Comparing compute costs across methods is nontrivial, as the ratio of training vs sampling vs log-prob computation cost varies significantly depending on implementation. Below, we compute the cost in terms of FLOPs which penalizes methods that can be effectively parallelized on GPUs. In particular, it overestimates the practical cost of computing log-probs.

> **译**：跨方法比较计算成本并非易事，因为训练成本、采样成本以及对数概率（log-prob）计算成本之间的比例会根据具体实现而产生显著差异。在下文中，我们根据 FLOPs 来计算成本，这会惩罚那些能在 GPU 上被高效并行的方​​法。特别是，它高估了计算对数概率的实际成本。

 | Method | AIME’24 | Teacher FLOPs | Student FLOPs | CE vs SFT-2M

 | Initialization: SFT-400K | 60% | 8.5 × 1020 | 3.8 × 1020 | –

 | SFT-2M (extrapolated) | ~70% (extrapolated) | 3.4 × 1021 | 1.5 × 1021 | 1×

 | Reinforcement learning | 68% | - | - | ≈1×

 | On-policy distillation | 70% | 8.4 × 1019 | 8.2 × 1019 | 9-30×

We find a baseline cost reduction of 9x when the SFT dataset is given, as in our example with OpenThoughts-3, or is amortized across many training runs.CE = (Student + Teacher) / (Student) In this case we do not count the cost of teacher FLOPs for off-policy training but do for on-policy, since we must run the teacher model to compute log-probs for the student’s trajectory. Since this computation can be cheaply parallelized across GPUs, the cost reduction in GPU hours is closer to 18x.

> **译**：我们发现，当提供 SFT 数据集时（正如我们在 OpenThoughts-3 示例中所做的那样，或者当该成本在多次训练运行中被摊销时），基线成本降低了 9 倍。CE = (学生 + 教师) / (学生) 在这种情况下，对于离线训练，我们不计入教师模型的 FLOPs 成本，但对于在线训练则要计入，因为我们必须运行教师模型来计算学生轨迹的对数概率。由于此项计算可以在 GPU 之间进行低成本的并行化，因此以 GPU 小时数计算的成本降幅接近 18 倍。

However, we often want to train a small model on a new task for which no off-policy distillation dataset is available. If we include the full cost of the teacher model in off-policy distillation—ie, including the additional cost of sampling from the teacher model—the total cost reduction is about 30x.CE = (Student + Teacher) / (Student + Teacher)

> **译**：然而，我们经常希望在一个新任务上训练一个小模型，而该任务并没有现成的离线蒸馏数据集可供使用。如果我们把教师模型的完整成本计入离线蒸馏中——即包括从教师模型采样的额外成本——总成本降幅约为 30 倍。CE = (学生 + 教师) / (学生 + 教师)

## Distillation for personalization

In addition to training small models to high performance on common tasks, another use-case for distillation is personalization. Examples include adhering to a particular tone in conversation and format of output, or capabilities like tool use and cost budgeting. We often want to train this behavior in combination with new domain knowledge.

> **译**：除了训练小模型在常见任务上达到高性能之外，蒸馏的另一个用例是个性化。例如在对话中保持特定的语气和输出格式，或者实现工具使用（tool use）和成本预算等能力。我们经常希望将这种行为与新的领域知识结合起来进行训练。

Training both at once is generally difficult, and light-weight finetunes are often insufficient for this objective,Unfamiliar Finetuning Examples Control How Language Models Hallucinate (Kang et al, 2024) thereby requiring a larger midtrain. Learning post-training behaviors on top of new knowledge requires a complex post-training stack, often consisting of proprietary data and reward models. While this approach is accessible to frontier labs, it can be difficult or prohibitively expensive for other practitioners to replicate.

> **译**：同时训练这两者通常很困难，轻量级微调往往不足以达成此目标（Unfamiliar Finetuning Examples Control How Language Models Hallucinate [Kang 等人，2024]），因此需要更大规模的中期训练（midtrain）。在吸收新知识的基础之上学习后训练行为，需要一个复杂的后训练技术栈，通常包含专有数据和奖励模型。虽然这种方法对前沿实验室来说触手可及，但对其他从业者而言复现起来可能很困难或成本高昂到令人望而却步。

In this section, we show that on-policy distillation can be used effectively to post-train specialized behavior. This approach is also applicable to continual learning or “test-time training”: updating models when they are deployed without regressing the base performance. We use an example application of a model mid-trained on our internal company documents.

> **译**：在本节中，我们展示了在线蒸馏可以有效地用于后训练专用行为。这种方法也适用于持续学习（continual learning）或“测试时训练”（test-time training）：在部署模型时对其进行更新，同时不损害其基础性能。我们使用了一个在中期训练中融入公司内部文档的模型的示例应用。

### Training an internal assistant

A common objective for a custom model is to act as an assistant: to possess expert knowledge in some field and, in addition, reliable assistant-like behavior. We may need separate training for each, especially when the domain of expertise can’t be learned from pre-training data only or when learning it interferes with behavior.

> **译**：定制模型的一个常见目标是充当助手：既具备某些领域的专业知识，又拥有可靠的类助手行为。我们可能需要分别对这两者进行训练，特别是当专业领域知识无法仅通过预训练数据学到，或者学习这些知识会干扰行为本身的时候。

Our example is an internal company assistant, for which we have two desiderata:

> **译**：我们的示例是一个公司内部助手，对此我们有两个诉求：

- The model is knowledgeable about the domain (company documents). Pretrained models have seen zero internal documents from the company, and therefore can only guess, regardless of model scale. We will measure this using an internal knowledge recall eval (“internal QA”).
- The model exhibits strong post-training behavior, ie. instruction following. We will measure this with the commonly-used IF-eval.Instruction-Following Evaluation for Large Language Models (Zhou et al, 2023)

### Training on new knowledge degrades learned behavior

We will start with Qwen3-8B, rather than the base model. Qwen3-8B is post-trained on useful skills for an assistant, such as instruction following and reasoning with RL. Prior research has shown that such reinforcement learning only trains small subnetworks of the original model,Reinforcement Learning Finetunes Small Subnetworks in Large Language Models (Mukherjee et al, 2025) and thus can be fragile when the network is further trained on a large amount of data. We study the extent to which it happens, and how the desired behavior can be recovered.

> **译**：我们将从 Qwen3-8B（而非基模型）开始。Qwen3-8B 已经针对助手的有用技能（如指令遵循以及通过强化学习进行推理）进行了后训练。先前的研究表明，这种强化学习只训练了原模型的微小子网络（Reinforcement Learning Finetunes Small Subnetworks in Large Language Models [Mukherjee 等人，2025]），因此当网络在大量数据上被进一步训练时，它可能会变得脆弱。我们研究了这种现象发生的程度，以及如何恢复期望的行为。

In order to reduce such catastrophic forgetting, a common approach in mid-training is to mix in “background data” from the original model’s pretraining distribution.Midtraining Bridges Pretraining and Posttraining Distributions (Liu et al, 2025) In this case, we don’t have access to Qwen3’s pretraining distribution. Therefore, we consider a stronger and more expensive baseline: we take Tulu3Tulu 3: Pushing Frontiers in Open Language Model Post-Training (Ivison et al, 2024) prompts—a broad chat and instruction-following dataset—and re-sample them with Qwen3-8B in order to act as chat background data.

> **译**：为了减少这种灾难性遗忘，中期训练中的常见方法是混入来自原模型预训练分布的“背景数据”（Midtraining Bridges Pretraining and Posttraining Distributions [Liu 等人，2025]）。在这种情况下，我们无法访问 Qwen3 的预训练分布。因此，我们考虑了一个更强也更昂贵的基线：我们采用 Tulu3 数据集（Tulu 3: Pushing Frontiers in Open Language Model Post-Training [Ivison 等人，2024]——一个广泛的聊天和指令遵循数据集），并用 Qwen3-8B 对其重新采样，以此充当聊天背景数据。

This “on-policy” background data sampled by Qwen3-8B acts as a forwards KL regularizer, reinforcing the model’s original behavior throughout mid-training. We find sampling from Qwen3-8B is better than Qwen3-32B for preserving chat capabilities throughout mid-training, highlighting the sensitivity of the data source; similar on-policy SFT results have been found in Chen et al.Retaining by Doing: The Role of On-Policy Data in Mitigating Forgetting (Chen et al, 2025) We hypothesize this approach can be even more effective than having access to the original pretraining data distribution, at the cost of having to sample a large-scale dataset.

> **译**：由 Qwen3-8B 采样的这种“在线”背景数据充当了前向 KL 正则化器，在整个中期训练过程中巩固了模型的原始行为。我们发现，从 Qwen3-8B 采样在整个中期训练过程中比从 Qwen3-32B 采样更能保持聊天能力，这凸显了数据源的敏感性；在 Chen 等人的研究中也发现过类似的的在线 SFT 结果（Retaining by Doing: The Role of On-Policy Data in Mitigating Forgetting [Chen 等人，2025]）。我们假设，这种方法甚至可以比直接访问原始预训练数据分布更有效，代价是必须采样大规模的数据集。

We then fine-tune Qwen3-8B on different mixes of our internal documents and chat data. Increasing the proportion of document data straightforwardly improves the model’s knowledge. However, although mixing in at least 30% of chat data helps preserve most instruction-following ability, there is no weighting which maintains the original performance on IF-eval.This is true even if the SFT dataset contains 100% chat data. We address this further in the discussion on continual learning.

> **译**：随后，我们在内部文档和聊天数据的不同混合比例上对 Qwen3-8B 进行微调。提高文档数据的比例可以直截了当提升模型的知识水平。然而，尽管混入至少 30% 的聊天数据有助于保留大部分指令遵循能力，但并没有哪种权重分配能够维持其在 IF-eval 上的原始性能。（即使 SFT 数据集包含 100% 的聊天数据，情况也是如此。）我们将在关于持续学习的讨论中进一步探讨这一点。

Sweeping over the ratio of internal documents: background chat data during mid-training. Although mixing in a little chat data helps to prevent a catastrophic regression, no weight maintains the original IF-eval performance.

> **译**：在中期训练期间，遍历内部文档与背景聊天数据的比例。尽管混入少量聊天数据有助于防止灾难性的性能退化，但没有任何一种权重分配能够维持原始的 IF-eval 性能。

For any given mix, we observe IF-eval performance degrades during fine-tuning. This compromises our ability to use longer training to help specialize the model further.Directionally, we may expect an overparametrized model trained on some dataset to update its behavior only the context of the dataset without impacting what it does in other contexts. However, we do not observe this in practice, as training on raw document data regresses performance even in the QA context.

> **译**：对于任意给定的混合比例，我们都观察到 IF-eval 性能在微调过程中会发生退化。这削弱了我们利用更长时间的训练来进一步让模型专业化的能力。从方向上看，我们可能会期望在某些数据集上训练的过参数化模型仅在其数据集的上下文中更新其行为，而不会影响其在其他上下文中的表现。然而，我们在实践中并没有观察到这一点，因为在原始文档数据上进行训练甚至会使 QA 上下文中的性能发生倒退。

IF-eval decreases during midtraining across all mixes of data. When we use a linear learning rate (pictured), the degradation eventually flattens and slowly begins to recover as the learning rate decays. However, performance never fully recovers.

> **译**：在所有数据混合比例下，IF-eval 都会在中期训练期间下降。当我们使用线性学习率（如图所示）时，这种退化最终会趋于平缓，并随着学习率的衰减开始缓慢恢复。然而，性能从未完全恢复。

An alternative commonly-used approach is to use LoRA in order to constrain the parameter update, thereby reducing the possibility of catastrophic forgetting. However, this approach is still insufficient for preserving IF-eval, and the LoRA learns less.LoRA Learns Less and Forgets Less (Biderman et al, 2024)

> **译**：另一种常用的方法是使用 LoRA 来约束参数更新，从而减少灾难性遗忘的可能性。然而，这种方法仍然不足以保留 IF-eval，并且 LoRA 学到的东西也更少（LoRA Learns Less and Forgets Less [Biderman 等人，2024]）。

When used for our personalization midtrain on top of the post-trained Qwen3-8B, LoRA learns less (knowledge) and still forgets its original post-training behaviors.

> **译**：当将其用于在经过后训练的 Qwen3-8B 基础上的个性化中期训练时，LoRA 学到的知识更少，并且仍然会遗忘其原本的后训练行为。

### On-policy distillation recovers post-training behavior

Next, we seek to restore instruction-following behavior after fine-tuning on internal documents. This behavior was originally trained with RL which is expensive and, as we have seen, fragile. Instead, we run on-policy distillation with the earlier version of the model, Qwen3-8B, as the teacher on Tulu3 prompts. Note that this phase of training has no relation to the internal document data, and is designed solely to recover instruction following.

> **译**：接下来，我们希望在对内部文档进行微调后，恢复遵循指令（instruction-following）的行为。这种行为最初是通过强化学习（RL）训练的，而强化学习不仅成本高昂，而且如我们所见，十分脆弱。为此，我们改用策略内蒸馏（on-policy distillation），以早期版本的模型 Qwen3-8B 作为教师模型，在 Tulu3 提示词上进行训练。需要注意的是，这一阶段的训练与内部文档数据没有任何关系，其唯一目的就是恢复遵循指令的能力。

The use of an earlier version of the model as a teacher to “re-invoke” capabilities lost during fine-tuning makes on-policy distillation very promising for continuous learning. We could alternate between phases of fine-tuning on new data and distillation to recover behavior to allow our model to learn and stay up-to-date on knowledge over time. This phase-alternating approach has previously been explored by Cobbe et al.Phasic Policy Gradient (Cobbe et al, 2020)

> **译**：使用早期版本的模型作为教师来“重新唤起”微调过程中丢失的能力，使得策略内蒸馏在持续学习（continuous learning）方面极具潜力。我们可以交替进行基于新数据的微调阶段和用于恢复行为的蒸馏阶段，从而使模型能够不断学习并在随时间推移中保持知识的更新。这种阶段交替的方法此前已被 Cobbe 等人探讨过（Phasic Policy Gradient，Cobbe 等人，2020 年）。

After fine-tuning on an 70-30 mix of internal document data and chat data, on-policy distillation recovers nearly full performance on IF-eval without losing any knowledge; we also observe some positive transfer between chat capabilities and the model’s “knowledge” performance on the internal QA eval.

> **译**：在对 70:30 的内部文档数据与聊天数据混合集进行微调后，策略内蒸馏几乎完全恢复了 IF-eval 上的性能，且没有丢失任何知识；我们还观察到聊天能力与模型在内部 QA 评测上的“知识”性能之间存在某些正向迁移。

 | Model | Internal QA Eval (Knowledge) | IF-eval (Chat)

 | Qwen3-8B | 18% | 85%

 | + midtrain (100%) | 43% | 45%

 | + midtrain (70%) | 36% | 79%

 | + midtrain (70%) + distill | 41% | 83%

Domain-specific (Internal QA eval) and chat (IF-eval) performance after mid-training. Although mid-training forgets the post-trained behaviors of Qwen3-8B, they are cheaply restored via on-policy distillation, alongside the additional knowledge learned via the mid-train.

> **译**：中期训练（mid-training）后的领域特定（内部 QA 评测）与聊天（IF-eval）性能。尽管中期训练会遗忘 Qwen3-8B 经过后训练（post-trained）的行为，但通过策略内蒸馏可以低成本地将其恢复，同时保留通过中期训练学到的额外知识。

In essence, we have treated the language model itself as a reward model, with high-probability behaviors being rewarded.Direct Preference Optimization: Your Language Model is Secretly a Reward Model (Rafailov et al, 2023) This has connections to inverse RL: high-probability behaviors correspond to advantageous rewards in an assumed underlying preference model.Algorithms for Inverse Reinforcement Learning (Ng and Russell, 2000) Any instruction-tuned open-weight model can be used as a reward model in this sense; we merely need access to the compute_logprobs function.

> **译**：本质上，我们将语言模型本身视为一个奖励模型，高概率的行为会获得奖励（Direct Preference Optimization: Your Language Model is Secretly a Reward Model，Rafailov 等人，2023 年）。这与逆向强化学习（inverse RL）有相通之处：高概率行为与假定的潜在偏好模型中的优势奖励相对应（Algorithms for Inverse Reinforcement Learning，Ng 和 Russell，2000 年）。从这个意义上讲，任何经过指令微调的开源权重模型都可以用作奖励模型；我们只需要能够访问 `compute_logprobs` 函数即可。

Distillation as a tool for integrating behaviors and knowledge has also been explored for hybrid reasoning models (Qwen3) and specialist distillation.DeepSeek-V3.2-Exp: Boosting Long-Context Efficiency with DeepSeek Sparse Attention (DeepSeek-AI Team, 2025) As our and Chen et al.’s results suggest, on-policy learning can be a crucial tool for augmenting similar distillation-based “model merging” setups.

> **译**：蒸馏作为整合行为和知识的工具，也已被探讨用于混合推理模型（Qwen3）和专家蒸馏（DeepSeek-V3.2-Exp: Boosting Long-Context Efficiency with DeepSeek Sparse Attention，DeepSeek-AI Team，2025 年）。正如我们以及 Chen 等人的研究所表明的那样，策略内学习可以成为增强类似基于蒸馏的“模型合并”架构的关键工具。

## Discussion

### Dense supervision greatly improves compute efficiency

Reinforcement learning and on-policy distillation both learn via reverse KL, pruning the space of actions present in the base policy. The difference is in the density of reward. In LoRA Without Regret we presented the information-theoretic perspective that reinforcement learning only teaches O(1)O(1)O(1) bits per episode. In contrast, distillation teaches O(N)O(N)O(N) bits per episode, where NNN is the number of tokens. Can we quantify the training efficiency gained through denser reward?

> **译**：强化学习和策略内蒸馏都是通过反向 KL（reverse KL）进行学习，从而裁剪基础策略中存在的动作空间。两者的区别在于奖励的密度。在《LoRA Without Regret》中，我们从信息论的角度指出，强化学习每集（episode）仅教导 \(O(1)\) 比特的信息。相比之下，蒸馏每集教导 \(O(N)\) 比特的信息，其中 \(N\) 是标记（token）数量。我们能否量化通过更密集奖励所获得的训练效率提升？

We ran an experiment for making a direct comparison between the two:

> **译**：我们进行了一项实验，以便对这两者进行直接比较：

- Start with Qwen3-8B-Base (no additional SFT).
- Run RL on DeepMath, matching our procedure from LoRA Without Regret. We use a LoRA rank of 128. The resultant model is the teacher for distillation.
- On-policy distill from the RL-trained model (2) back into the base model (1).Starting from the same initialization, on-policy distillation can learns the RL-trained policy in approximately 7-10x fewer gradient steps, which corresponds to a compute efficiency of 50-100x.

We see that distillation reaches the teacher’s level of performance approximately 7-10x faster than RL with matched model architecture (LoRA rank 128). The reverse KL decreases to near-zero and the AIME score is recovered in under 10 gradient steps, while RL took 70 steps to reach that level.

> **译**：我们发现，在模型架构相同（LoRA 秩为 128）的情况下，蒸馏达到教师模型性能水平的速度比强化学习快大约 7 到 10 倍。在不到 10 个梯度步数内，反向 KL 就降至接近零，并且 AIME 得分得以恢复，而强化学习则需要 70 步才能达到该水平。

Cumulatively, the reduction in compute required is on the order of 50-100x:

> **译**：总体而言，所需计算量的减少量在 50 到 100 倍的量级：

- While RL requires training at approximately the evaluation context (in order for the policy to learn the context limit and not incur format penalty), distillation learns reasonably at shorter context lengths, as there is no sharp cutoff in reward between a trajectory which has finished sampling and a trajectory that continues.
- When the SFT initialization is strong,ie: when the teacher policy is within the support of the student policy. When this is not true, as in “Distillation for reasoning”, we require a significantly larger batch size. on-policy distillation works effectively with much smaller batch sizes since it provides significantly more bits per episode, thereby reducing gradient noise.

Although it is generally difficult to train reinforcement learning models with process supervision, these results indicate that as a broad direction, process supervision and dense rewards have the potential to improve learning efficiency by an order of magnitude. This matches earlier results in RL research from Lightman et al.

> **译**：尽管使用过程监督（process supervision）来训练强化学习模型通常比较困难，但这些结果表明，从总体方向来看，过程监督和密集奖励有潜力将学习效率提高一个数量级。这与 Lightman 等人早期的强化学习研究结果相吻合。

### Distillation can effectively reuse training data for data efficiency

For practitioners, collecting large datasets of training prompts can be difficult and time-consuming. Therefore, we want to be able to reuse prompts several times in training. With RL, training multiple epochs on the same prompt often leads to simple memorization of the final answer, especially with large models.”Reinforcement Learning for Reasoning in Large Language Models with One Training Example” (Wang et al, 2025) presents a positive result, however, in some settings. In contrast, on-policy distillation learns to approximate the teacher’s complete distribution by minimizing reverse KL, rather than memorizing a single answer. This allows us to train many samples from the same prompt.

> **译**：对于从业者而言，收集大量的训练提示词数据集可能既困难又耗时。因此，我们希望能够在训练中多次重复使用提示词。在强化学习中，对同一个提示词进行多个轮次（epoch）的训练往往会导致对最终答案的简单死记硬背，尤其是对于大型模型。不过，Wang 等人于 2025 年发表的《Reinforcement Learning for Reasoning in Large Language Models with One Training Example》在某些设置下展示了积极的结果。相比之下，策略内蒸馏通过最小化反向 KL 来学习逼近教师模型的完整分布，而不是死记硬背单一答案。这使我们能够从同一个提示词中训练出许多样本。

We repeat the above experiment of training Qwen3-8B-Base on math, but now with only a single randomly chosen prompt from the dataset.Prompt: “Evaluate the limit: lim⁡x→∞x(x+13−x−13)\lim_{x \to \infty} \sqrt{x} \left( \sqrt[3]{x+1} - \sqrt[3]{x-1} \right)limx→∞​x​(3x+1​−3x−1​)”

> **译**：我们重复了上述在数学任务上训练 Qwen3-8B-Base 的实验，但现在仅使用数据集中随机挑选的一个提示词。提示词：“计算极限：\(\lim_{x \to \infty} \sqrt{x} \left( \sqrt[3]{x+1} - \sqrt[3]{x-1} \right)\)”

We train on this prompt for 20 consecutive steps, each with a batch of 256 rollouts, for 5120 graded sequences in total. We train on the same prompt for multiple steps in sequential fashion, which normally leads to overfitting. Though this is naturally less compute-efficient, we do approximately match the performance of the teacher model despite only training on a single prompt.

> **译**：我们针对这个提示词连续训练了 20 步，每步包含 256 个展开（rollout）批次，总共 5120 个评分序列。以顺序方式对同一个提示词进行多步训练通常会导致过拟合。尽管这在计算上自然效率较低，但尽管仅在一个提示词上进行训练，我们确实大致达到了教师模型的性能。

In this example, multi-epoch training on top of one training example is sufficient to distill the teacher’s AIME’24 performance. Our default configuration (also used in the personalization experiments) runs on-policy distillation with 64 prompts / batch, and 4 samples / prompt. All methods shown are trained with 256 samples / batch. Note that the right chart is showing training KL, hence it is natural for 1 prompt total to outperform 1 prompt / batch.

> **译**：在这个例子中，基于单个训练样本的多轮次训练就足以蒸馏出教师模型在 AIME'24 上的性能。我们的默认配置（也用于个性化实验）采用每批 64 个提示词、每个提示词 4 个样本的方式运行策略内蒸馏。所有展示的方法均以每批 256 个样本进行训练。请注意，右侧图表显示的是训练 KL，因此总共 1 个提示词的表现优于每批 1 个提示词是理所当然的。

### RL searches in the space of semantic strategies

We have seen that on-policy distillation can replicate the learning provided by RL with much fewer steps of training. One interpretation of this result is that, unlike pre-training, RL doesn’t spend a lot of compute on the gradient steps themselves. We should think of RL as spending most of its compute on search—rolling out a policy and assigning credit—rather than on making updates.From The Bitter Lesson (Rich Sutton): “breakthrough progress eventually arrives by an opposing approach based on scaling computation by search and learning”

> **译**：我们已经看到，策略内蒸馏可以用少得多的训练步数复制由强化学习提供的学习效果。对这一结果的一种解释是，与预训练不同，强化学习并未在梯度步骤本身上花费大量计算资源。我们应当认为，强化学习将大部分计算资源花在了搜索上——即展开策略和分配信用（credit assignment）——而不是花在更新上。正如 Rich Sutton 在《苦涩的教训》（The Bitter Lesson）中所说：“突破性进展最终来自于基于通过搜索和学习来扩展计算的对立方法。”

Pre-training via stochastic gradient descent is exploring the high-dimensional parameter space. Pre-training requires a vast amount of information and is very difficult to distill, in part because the parameter space is somewhat unique to each network.”The Lottery Ticket Hypothesis: Finding Sparse, Trainable Neural Networks” (Frankle and Carbin, 2018) The gradient steps required for pretraining are extremely computationally expensive and time-consuming.

> **译**：通过随机梯度下降进行的预训练是在探索高维参数空间。预训练需要大量的信息，并且极难进行蒸馏，部分原因在于参数空间对于每个网络而言具有某种独特性（The Lottery Ticket Hypothesis: Finding Sparse, Trainable Neural Networks，Frankle 和 Carbin，2018 年）。预训练所需的梯度步骤在计算上极其昂贵且耗时。

In contrast, we should think of RL as exploring the space of semantic strategies.Note that exploration over strategies is subtlely different from exploration over outcomes; RL requires the base model to have nonzero success to start with, and therefore has already “found the outcome”, but the strategy can be refined over the course of RL to make successful outcomes more likely. At every step, RL tries a small modification of some strategy it has found in the past. Rather than exploring in the parameter space, it “stumbles” onto new strategies by luck—it is randomly sampling from the set of weights it already has.

> **译**：相比之下，我们应当将强化学习视为对语义策略空间的探索。请注意，对策略的探索与对结果的探索有着微妙的不同：强化学习要求基础模型一开始就具有非零的成功率，因此已经“找到了结果”，但在强化学习的过程中可以改进策略，使成功的结果更有可能出现。在每一步中，强化学习都会尝试对其过去发现的某种策略进行微小修改。它不是在参数空间中进行探索，而是通过运气“偶然撞上”新策略——它是在其已有的权重集合中进行随机采样。

Once a good strategy is found, distillation serves as a shortcut for learning it: on-policy distillation does not need to model the intermediate strategies during the curriculum of RL, but rather only the final strategy learned. If we are only interested in the final strategy (common in production use-cases), we need not spend the compute to model all the intermediate ones.

> **译**：一旦找到好的策略，蒸馏就可以作为学习该策略的捷径：策略内蒸馏无需对强化学习课程中的中间策略进行建模，只需对最终学到的策略进行建模即可。如果我们只对最终策略感兴趣（这在生产用例中很常见），我们就无需耗费计算资源去对所有中间策略进行建模。

Consider an analogy: in science research, we spend a lot of time and resources looking for answers and exploring new ideas. Once a result is discovered, it is much simpler to teach it to others by expressing it in natural language. We can contrast this to intuitive physical skills such as playing a sport. They are much harder to teach to others, since the knowledge exists in an innate language (e.g., muscle memory) that is only readily understood by ourselves. Sports are only learned with repeated practice.

> **译**：可以打个比方：在科学研究中，我们要花大量时间和资源去寻找答案、探索新思想。一旦某个成果被发现，通过自然语言把它表达出来，教给别人就简单多了。这与诸如体育运动之类的直觉性身体技能形成了鲜明对比。这类技能很难教给他人，因为知识存在于一种先天语言（例如肌肉记忆）中，只有我们自己才能轻而易举地理解。体育运动只能通过反复练习来掌握。

### On-policy learning as a tool for continual learning

In the section on distillation for personalization, we explored the ability of on-policy distillation to re-introduce specialized trained behaviors into the model. This generalizes to a broader set of continual learning tasks, which require acquiring new knowledge without degrading prior capabilities.

> **译**：在个性化蒸馏一节中，我们探讨了策略在线蒸馏（on-policy distillation）将专门训练的行为重新引入模型的能力。这可以推广到更广泛的持续学习任务中，这些任务要求在不降低原有能力的前提下获取新知识。

Prior work has found on-policy learning (RL) forgets less than off-policy learning.”RL’s Razor: Why Online Reinforcement Learning Forgets Less” (Shenfeld et al, 2025) However, RL only shapes behavior—it cannot teach new knowledge well, and thus can’t be sufficient for continual learning.

> **译**：先前的工作发现，策略在线学习（RL）比策略离线学习遗忘得更少（《RL的剃刀：为什么在线强化学习遗忘更少》，Shenfeld 等人，2025年）。然而，RL 只能塑造行为——它无法很好地传授新知识，因此不足以应付持续学习。

In the above section, we saw that SFT (including off-policy distillation) fails at scaffolding continual learning because it degrades behavior. We investigate this more closely and demonstrate this with a direct example. Similarly to above, we build a dataset by taking Tulu3 prompts and sampling from Qwen3-32B at temperature = 1.0 and no further modifications. This dataset therefore has a KL of zero against Qwen3-32B.The importance of “truly on-policy” KL=0 data was also explored in our previous post, Defeating Nondeterminism in LLM Inference.

> **译**：在上一节中，我们看到 SFT（包括策略离线蒸馏）在构建持续学习时之所以失败，是因为它会降级行为。我们对此进行了更深入的研究，并通过一个直接的例子进行了演示。与上面类似，我们构建了一个数据集：采用 Tulu3 的提示词，从 Qwen3-32B 中以 temperature = 1.0 采样，不作进一步修改。因此，该数据集相对于 Qwen3-32B 的 KL 散度为零。关于“真正在线”（truly on-policy）KL=0 数据的极端重要性，我们先前的文章《战胜大模型推理中的非确定性》中也有所探讨。

What happens when we run SFT on this dataset of a model’s own samples? We see that any practical learning rate that’s greater than zero leads to a degradation of performance on the instruction-following evaluation!

> **译**：当我们在这个模型自身样本的数据集上运行 SFT 时会发生什么？我们发现，任何大于零的实用学习率都会导致指令遵循评估（IF-eval）性能的退化！

Running SFT on top of Qwen3-32B’s own samples degrades performance. We use the same learning rate as from the personalization section, which was swept for practical performance considerations. A linear learning rate can prevent forwards KL / IF-eval from regressing indefinitely, but does not recover performance before the LR decays to zero.

> **译**：在 Qwen3-32B 自身样本的基础上运行 SFT 会导致性能退化。我们使用了与个性化部分相同的学习率，该学习率是通过实际性能考量进行超参数扫描确定的。线性的学习率可以防止前向 KL / IF-eval 无限制地发生回归，但在学习率衰减到零之前，并不能恢复性能。

A possible explanation for this is that while KL divergence is 0 in expectation, every finite batch will exhibit a slightly different distribution in practice. Training on these finite batches causes a non-zero gradient update, which then diverges the updated model’s policy from that of its original state. This process turns training on one’s own samples into off-policy training over time, which causes the same error accumulation and divergence over long sequences that happens with off-policy training.

> **译**：对此的一种可能解释是：尽管在期望上 KL 散度为 0，但在实践中，每一个有限批次都会表现出略有不同的分布。在这些有限批次上进行训练会产生非零的梯度更新，从而使更新后的模型的策略偏离其初始状态。随着时间的推移，这一过程将“在自己样本上训练”变成了离线策略训练，从而导致了与离线训练相同的高维序列误差累积和偏离。

On-policy distillation always stays on-policy, and since the teacher stays fixed, the student converges on the teacher’s desirable behavior, without regressing in the self-distillation setting as SFT does. This makes on-policy distillation a very promising tool for continual learning.

> **译**：策略在线蒸馏始终保持在线，且由于教师模型保持固定，学生模型会收敛到教师期望的行为，而不会像 SFT 那样在自我蒸馏设置中出现性能回退。这使得策略在线蒸馏成为持续学习极具前景的工具。

## Conclusion

We have explored the application of on-policy distillation for applications such as training a small model for math reasoning or a continuously-learning assistant. We compared on-policy distillation to two other approaches to post-training: off-policy distillation, and on-policy RL. We find that on-policy distillation combines the best of both worlds: the reliable performance of on-policy training, with the cost-efficiency of a dense reward signal.

> **译**：我们已经探讨了策略在线蒸馏在诸如训练数学推理小模型或持续学习助手等应用中的实践。我们将策略在线蒸馏与后训练的其他两种方法（离线蒸馏和在线 RL）进行了对比。我们发现，策略在线蒸馏结合了二者的优点：既有在线训练的可靠性能，又具备密集奖励信号的成本效益。

Post-training is a crucial part of reaching frontier model capabilities. By leveraging on-policy sampling from the student with dense supervision from a teacher, the on-policy distillation recipe reaches those capabilities at a fraction of the cost of frontier high-compute RL runs.

> **译**：后训练是达到前沿模型能力的关键部分。通过利用学生模型的在线采样以及来自教师模型的密集监督，策略在线蒸馏配方能够以远低于前沿高算力 RL 运行成本的代价达成这些能力。

Our implementation can be found in the Tinker cookbook. Our work explored simple and straightforward instantiations of on-policy distillation to clearly showcase its advantages. We hope to continue research on new applications of distillation, new methods for improving teacher supervision, and ways to improve data efficiency and continual learning.

> **译**：我们的实现可以在 Tinker 示例库（cookbook）中找到。我们的工作探索了策略在线蒸馏的简单直接的实例化，以清晰地展示其优势。我们希望继续研究蒸馏的新应用、改进教师监督的新方法，以及提高数据效率和持续学习的途径。

At Thinking Machines, our mission is to empower people with AI models that combine frontier performance with adaptability and personalization. On-policy distillation is a potent tool for achieving that.

> **译**：在 Thinking Machines，我们的使命是为人们赋能集前沿性能、适应性与个性化于一体的 AI 模型。策略在线蒸馏是实现这一目标的强有力工具。

## Citation

Please cite this work as:

> **译**：请按如下方式引用本工作：

Lu, Kevin and Thinking Machines Lab, "On-Policy Distillation",Thinking Machines Lab: Connectionism, Oct 2025.

> **译**：Lu, Kevin and Thinking Machines Lab, "On-Policy Distillation",Thinking Machines Lab: Connectionism, Oct 2025.

Or use the BibTeX citation:

> **译**：或使用 BibTeX 引用：

@article{lu2025onpolicydistillation, author = {Kevin Lu and Thinking Machines Lab}, title = {On-Policy Distillation}, journal = {Thinking Machines Lab: Connectionism}, year = {2025}, note = {https://thinkingmachines.ai/blog/on-policy-distillation}, doi = {10.64434/tml.20251026},}

> **译**：@article{lu2025onpolicydistillation, author = {Kevin Lu and Thinking Machines Lab}, title = {On-Policy Distillation}, journal = {Thinking Machines Lab: Connectionism}, year = {2025}, note = {https://thinkingmachines.ai/blog/on-policy-distillation}, doi = {10.64434/tml.20251026},}
