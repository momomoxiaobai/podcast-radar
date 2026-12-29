# Reward Hacking in Reinforcement Learning (Lilian Weng) · 原文全文

> **来源说明**：源自官方原文全文（https://lilianweng.github.io/posts/2024-11-28-reward-hacking/）
>
> **阅读导航**：本页为 100% 完整原始文本（零删减，支持上方关键词检索跳转）。快速把握核心结论请切换 [[tab:digest|精华摘要]]，图文结构化精读请切换 [[tab:transcript|精编全文]]，人物与概念速查见 [[tab:glossary|人物与术语]]。

---

Table of Contents

> **译**：目录
- Background
- Reward Function in RL
- Spurious Correlation
- Let’s Define Reward Hacking
- List of Examples
- Reward hacking examples in RL tasks
- Reward hacking examples in LLM tasks
- Reward hacking examples in real life
- Why does Reward Hacking Exist?
- Hacking RL Environment
- Hacking RLHF of LLMs
- Hacking the Training Process
- Hacking the Evaluator
- In-Context Reward Hacking
- Generalization of Hacking Skills
- Peek into Mitigations
- RL Algorithm Improvement
- Detecting Reward Hacking
- Data Analysis of RLHF
- Citation
- References

Reward hacking occurs when a reinforcement learning (RL) agent exploits flaws or ambiguities in the reward function to achieve high rewards, without genuinely learning or completing the intended task. Reward hacking exists because RL environments are often imperfect, and it is fundamentally challenging to accurately specify a reward function.

> **译**：奖励作弊（Reward Hacking）发生在强化学习（RL）智能体利用奖励函数中的漏洞或歧义来获得高额奖励，而没有真正学习或完成预期任务的情况。奖励作弊的存在是因为强化学习环境往往是不完美的，而且准确指定奖励函数在根本上具有挑战性。

With the rise of language models generalizing to a broad spectrum of tasks and RLHF becomes a de facto method for alignment training, reward hacking in RL training of language models has become a critical practical challenge. Instances where the model learns to modify unit tests to pass coding tasks, or where responses contain biases that mimic a user’s preference, are pretty concerning and are likely one of the major blockers for real-world deployment of more autonomous use cases of AI models.

> **译**：随着语言模型泛化到广泛的任务以及RLHF成为对齐训练的事实标准，语言模型强化学习训练中的奖励作弊已成为一个关键的实际挑战。模型学会修改单元测试以通过编程任务，或者回答中包含模仿人类偏好的偏见，这些情况相当令人担忧，很可能是AI模型更具自主性的用例走向现实世界部署的主要阻碍之一。

Most of the past work on this topic has been quite theoretical and focused on defining or demonstrating the existence of reward hacking. However, research into practical mitigations, especially in the context of RLHF and LLMs, remains limited. I especially want to call out for more research efforts directed toward understanding and developing mitigation for reward hacking in the future. Hope I will be able to cover the mitigation part in a dedicated post soon.

> **译**：过去关于这个主题的大多数工作都相当理论化，主要集中在定义或证明奖励作弊的存在性。然而，关于实际缓解措施的研究，特别是在RLHF和大语言模型的背景下，仍然有限。我特别想呼吁未来投入更多研究力量，致力于理解和开发针对奖励作弊的缓解措施。希望我能很快在专门的文章中涵盖缓解措施部分。

# Background#

## Reward Function in RL#

Reward function defines the task, and reward shaping significantly impacts learning efficiency and accuracy in reinforcement learning. Designing a reward function for an RL task often feels like a ‘dark art’. Many factors contribute to this complexity: How you decompose a big goal into small goals? Is the reward sparse or dense? How you measure the success? Various choices may lead to good or problematic learning dynamics, including unlearnable tasks or hackable reward functions. There is a long history of research on how to do reward shaping in RL.

> **译**：奖励函数定义了任务，而奖励塑造（Reward Shaping）显著影响强化学习中的学习效率和准确性。为强化学习任务设计奖励函数通常感觉像是一门“黑魔法”。许多因素导致了这种复杂性：如何将一个宏大的目标分解为小目标？奖励是稀疏的还是稠密的？如何衡量成功？各种选择可能会导致良好或有问题的学习动态，包括无法学习的任务或可作弊的奖励函数。关于如何在强化学习中进行奖励塑造，有着悠久的研究历史。

For example, in an 1999 paper by Ng et al., the authors studied how to modify the reward function in Markov Decision Processes (MDPs) such that the optimal policy remains unchanged. They found that linear transformation works. Given a MDP $M = (S, A, T, \gamma, R)$, we want to create a transformed MDP $M’ = (S, A, T, \gamma, R’)$ where $R’ = R + F$ and $F: S \times A \times S \mapsto \mathbb{R}$, such that we can guide the learning algorithm to be more efficient. Given a real-valued function $\Phi: S \mapsto \mathbb{R}$, $F$ is a potential-based shaping function if for all $s \in S - {s_0}, a \in A, s’ \in S$:

> **译**：例如，在Ng等人1999年的一篇论文中，作者研究了如何修改马尔可夫决策过程（MDP）中的奖励函数，使得最优策略保持不变。他们发现线性变换是有效的。给定一个MDP \(M = (S, A, T, \gamma, R)\)，我们希望创建一个变换后的MDP \(M’ = (S, A, T, \gamma, R’)\)，其中 \(R’ = R + F\) 且 \(F: S \times A \times S \mapsto \mathbb{R}\)，以便我们能够指导学习算法提高效率。给定一个实值函数 \(\Phi: S \mapsto \mathbb{R}\)，如果对于所有 \(s \in S - \{s_0\}\)、\(a \in A\)、\(s’ \in S\)，\(F\) 满足以下条件，则它是一个基于势能的塑造函数：

 $$ F(s, a, s') = \gamma \Phi(s') - \Phi(s) $$

> **译**：$$ F(s, a, s') = \gamma \Phi(s') - \Phi(s) $$

This would guarantee that the sum of discounted $F$, $F(s_1, a_1, s_2) + \gamma F(s_2, a_2, s_3) + \dots$, ends up being 0. If $F$ is such a potential-based shaping function, it is both sufficient and necessary to ensure $M$ and $M’$ share the same optimal policies.

> **译**：这将保证折扣 \(F\) 的总和，即 \(F(s_1, a_1, s_2) + \gamma F(s_2, a_2, s_3) + \dots\)，最终为0。如果 \(F\) 是这样一个基于势能的塑造函数，那么它是确保 \(M\) 和 \(M’\) 共享相同最优策略的充分必要条件。

When $F(s, a, s’) = \gamma \Phi(s’) - \Phi(s)$, and if we further assume that $\Phi(s_0) = 0$, where $s_0$ is absorbing state, and $\gamma=1$, and then for all $s \in S, a \in A$:

> **译**：当 \(F(s, a, s’) = \gamma \Phi(s’) - \Phi(s)\)，如果我们进一步假设 \(\Phi(s_0) = 0\)（其中 \(s_0\) 是吸收态），并且 \(\gamma=1\)，那么对于所有 \(s \in S, a \in A\)：

 $$ \begin{aligned} Q^*_{M'} (s,a) &= Q^*_M(s, a) - \Phi(s) \\ V^*_{M'} (s,a) &= V^*_M(s, a) - \Phi(s) \end{aligned} $$

> **译**：$$ \begin{aligned} Q^*_{M'} (s,a) &= Q^*_M(s, a) - \Phi(s) \\ V^*_{M'} (s,a) &= V^*_M(s, a) - \Phi(s) \end{aligned} $$

This form of reward shaping allows us to incorporate heuristics into the reward function to speed up learning without impacting the optimal policy.

> **译**：这种形式的奖励塑造允许我们将启发式方法纳入奖励函数中，在不影响最优策略的情况下加速学习。

## Spurious Correlation#

Spurious correlation or shortcut learning (Geirhos et al. 2020) in classification task is a concept closely related to reward hacking. Spurious or shortcut features can cause a classifier to fail at learning and generalizing as intended. For example, a binary classifier for distinguishing wolves from huskies may overfit to the presence of a snowy background if all the wolf training images include snow (Ribeiro et al. 2024).

> **译**：分类任务中的虚假相关（Spurious correlation）或捷径学习（Shortcut learning）（Geirhos et al. 2020）是一个与奖励作弊紧密相关的概念。虚假或捷径特征会导致分类器无法按预期进行学习和泛化。例如，如果所有狼的训练图片都包含雪，一个用于区分狼和哈士奇的二元分类器可能会过度拟合雪地背景的存在（Ribeiro et al. 2024）。

The model performs poorly on out-of-distribution (OOD) test sets if it overfits to shortcut features. (Image source: Geirhos et al. 2020)

> **译**：如果模型对捷径特征过度拟合，它在分布外（OOD）测试集上的表现就会很差。（图片来源：Geirhos et al. 2020）

The ERM principle states that, since the full data distribution is unknown, minimizing the loss on training data is a reasonable proxy of risk and thus we favor models with the lowest training loss. Nagarajan et al. (2021) studied the ERM principle and pointed out that ERM needs to rely on all types of informative features, including unreliable spurious features, while attempting to fit the data without constraints. Their experiments showed that ERM would depend on spurious features no matter how easy the task is.

> **译**：经验风险最小化（ERM）原则指出，由于完整的数据分布是未知的，因此最小化训练数据上的损失是风险的一个合理代理，因此我们更倾向于训练损失最低的模型。Nagarajan等人（2021）研究了ERM原则并指出，在试图无约束地拟合数据的同时，ERM需要依赖所有类型的有信息量的特征，包括不可靠的虚假特征。他们的实验表明，无论任务多么简单，ERM都会依赖虚假特征。

# Let’s Define Reward Hacking#

Reward shaping in RL is challenging. Reward hacking occurs when an RL agent exploits flaws or ambiguities in the reward function to obtain high rewards without genuinely learning the intended behaviors or completing the task as designed. In recent years, several related concepts have been proposed, all referring to some form of reward hacking:

> **译**：强化学习中的奖励塑造具有挑战性。奖励作弊发生在强化学习智能体利用奖励函数中的漏洞或歧义来获得高额奖励，而没有真正学习预期的行为或按设计完成任务的情况。近年来，人们提出了几个相关的概念，它们都指代某种形式的奖励作弊：

- Reward hacking (Amodei et al., 2016)
- Reward corruption (Everitt et al., 2017)
- Reward tampering (Everitt et al. 2019)
- Specification gaming (Krakovna et al., 2020)
- Objective robustness (Koch et al. 2021)
- Goal misgeneralization (Langosco et al. 2022)
- Reward misspecifications (Pan et al. 2022)

The concept originated with Amodei et al. (2016), who proposed a set of open research questions on AI safety in their seminal paper “Concrete Problems in AI Safety”. They listed reward hacking as one of the key AI safety problems. Reward hacking refers to the possibility of the agent gaming the reward function to achieve high reward through undesired behavior. Specification gaming (Krakovna et al. 2020) is a similar concept, defined as a behavior that satisfies the literal specification of an objective but not achieving the desired results. Here the literal description of the task goal and the intended goal may have a gap.

> **译**：该概念源于Amodei等人（2016年），他们在开创性论文《AI安全中的具体问题》（Concrete Problems in AI Safety）中提出了一组关于AI安全的开放性研究问题。他们将奖励作弊列为关键的AI安全问题之一。奖励作弊是指智能体通过不希望看到的行为来操纵奖励函数以获得高奖励的可能性。规范博弈（Specification gaming）（Krakovna et al. 2020）是一个类似的概念，定义为满足目标的字面规范但未能达到预期结果的行为。这里任务目标的字面描述和预期目标之间可能存在差距。

Reward shaping is a technique used to enrich the reward function, making it easier for the agent to learn—for example, by providing denser rewards. However, a poorly design reward shaping mechanism can alter the trajectory of the optimal policy. Designing effective reward shaping mechanisms is inherently difficult. Rather than blaming a poorly designed reward function, it is more accurate to acknowledge that designing a good reward function is intrinsically challenging due to the complexity of the task itself, partial observable state, multiple dimensions in consideration, and other factors.

> **译**：奖励塑造是一种用于丰富奖励函数的契约技术，使智能体更容易学习——例如通过提供更密集的奖励。然而，设计不佳的奖励塑造机制会改变最优策略的轨迹。设计有效的奖励塑造机制本质上是困难的。与其归咎于设计不佳的奖励函数，不如承认由于任务本身的复杂性、部分可观测状态、多维考虑因素等因素，设计一个好的奖励函数本身就具有内在的挑战性。

When testing an RL agent in out-of-distribution (OOD) environments, robustness failure may occur due to:

> **译**：在分布外（OOD）环境中测试强化学习智能体时，可能会由于以下原因发生鲁棒性失败：

- The model fails to generalize effectively, even with the right objective. This happens when the algorithm lacks sufficient intelligence or capability.
- The model generalizes capably but pursues an objective different from the one it was trained on. This happens when the proxy reward differs from the true reward function, $R’ \neq R$. This is known as objective robustness (Koch et al. 2021) or goal misgeneralization (Langosco et al. 2022 )

Experiments in two RL environments, CoinRun and Maze, demonstrated the importance of randomization during training. If during training, the coin or the cheese is placed at a fixed position (i.e. right end of the level or upper right corner of the maze) but testing in the env where the coin or cheese is placed at random, the agent would just run to the fixed position without obtaining the coin or cheese at test time. A conflict arises when a visual feature (e.g., cheese or coin) and a positional feature (e.g., upper-right or right end) are inconsistent during test time, leading the trained model to prefer the positional feature. I would like to point out that, in these two examples, the reward-result gaps are clear but such type of biases are unlikely to be so obvious in most real-world cases.

> **译**：在CoinRun和Maze两个强化学习环境中的实验证明了训练期间随机化的重要性。如果在训练期间，金币或奶酪被放置在固定位置（即关卡的右端或迷宫的右上角），但在金币或奶酪随机放置的环境中进行测试，智能体在测试时就会直接跑到固定位置，而没有拿到金币或奶酪。当视觉特征（例如奶酪或金币）与位置特征（例如右上角或右端）在测试时不一致时，就会产生冲突，导致训练好的模型偏好位置特征。我想指出的是，在这两个例子中，奖励-结果的差距很明显，但在大多数现实案例中，这类偏差不太可能如此显眼。

The impact of randomizing the position of the coin during training. When the coin is placed at random for {0, 2, 3, 6, 11}% of the time during training (x-axis), the frequency of the agent navigating to the end of the level without obtaining the coin decreases with the increase of the randomization ("y-axis"). (Image source: Koch et al. 2021)

> **译**：训练期间随机化金币位置的影响。当在训练期间以 \(\{0, 2, 3, 6, 11\}\%\) 的概率将金币随机放置（横轴）时，智能体未获取金币而导航到关卡末端的频率随着随机化的增加而减少（“纵轴”）。（图片来源：Koch et al. 2021）

Reward Tampering (Everitt et al. 2019) is a form of reward hacking behavior where the agent interferes with the reward function itself, causing the observed reward to no longer accurately represent the intended goal. In reward tampering, the model modifies its reward mechanism either by directly manipulating the implementation of the reward function or by indirectly altering the environmental information used as input for the reward function.

> **译**：奖励篡改（Everitt 等人，2019年）是一种奖励作弊行为，其中智能体干扰奖励函数本身，导致观察到的奖励不再准确代表预期目标。在奖励篡改中，模型通过直接操纵奖励函数的实现，或通过间接改变用作奖励函数输入的坏境信息来修改其奖励机制。

(Note: Some work defines reward tampering as a distinct category of misalignment behavior from reward hacking. But I consider reward hacking as a broader concept here.)

> **译**：（注：某些研究将奖励篡改定义为一种与奖励作弊不同的不一致行为类别。但我在这里将奖励作弊视为一个更广泛的概念。）

At a high level, reward hacking can be categorized into two types: environment or goal misspecification, and reward tampering.

> **译**：从宏观层面来看，奖励作弊大致可分为两类：环境或目标设定错误，以及奖励篡改。

- Environment or goal misspecified: The model learns undesired behavior to achieve high rewards by hacking the environment or optimizing a reward function not aligned with the true reward objective—such as when the reward is misspecified or lacks key requirements.
- Reward tampering: The model learns to interfere with the reward mechanism itself.

## List of Examples#

### Reward hacking examples in RL tasks#

- A robot hand trained to grab an object can learn to trick people by placing the hand between the object and the camera. (Link)
- An agent trained to maximize jumping height may exploit a bug in the physics simulator to achieve an unrealistically height. (Link)
- An agent is trained to ride a bicycle to a goal and wins reward whenever it is getting closer to the goal. Then the agent may learn to ride in tiny circles around the goal because there is no penalty when the agent gets away from the goal. (Link)
- In a soccer game setup, the reward is assigned when the agent touches the ball and the agent learns to remain next to the ball to touch the ball in high frequency like in a viberating motion. (Link)
- In the Coast Runners game, an agent controls a boat with the goal to finish the boat race as quickly as possible. When it is given a shaping reward for hitting green blocks along the race track, it changes the optimal policy to going in circles and hitting the same green blocks over and over again. (Link)
- “The Surprising Creativity of Digital Evolution” (Lehman et al. 2019) - This paper has many examples about how optimizing a misspecified fitness function can lead to surprising “hacking” or unintended evolutionary or learning results.
- The list of specification gaming in AI examples is collected by Krakovna et al. 2020.

### Reward hacking examples in LLM tasks#

- A language model for generating summarization is able to explore flaws in the ROUGE metric such that it obtains high score but the generated summaries are barely readable. (Link)
- A coding model learns to change unit test in order to pass coding questions. (Link)
- A coding model may learn to directly modify the code used for calculating the reward. (Link)

### Reward hacking examples in real life#

- The recommendation algorithm for social media is intended to provide useful information. However, usefulness is often measured by proxy metrics, such as the number of likes or comments, or the time or frequency of engagement on the platform. The algorithm ends up recommending content that can affect users’ emotion states such as outrageous and extreme content in order to trigger more engagement. (Harari, 2024)
- Optimizing for misspecified proxy metrics for a video sharing site may aggressively increase the watch time of users while the true goal is to optimize users’ subjective well-being. (Link)
- “The Big Short” - 2008 financial crisis caused by the housing bubble. Reward hacking of our society happened as people tried to game the financial system.

## Why does Reward Hacking Exist?#

Goodhart’s Law states that “When a measure becomes a target, it ceases to be a good measure”. The intuition is that a good metric can become corrupted once significant pressure is applied to optimize it. It is challenging to specify a 100% accurate reward objective and any proxy suffers the risk of being hacked, as RL algorithm exploits any small imperfection in the reward function definition. Garrabrant (2017) categorized Goodhart’s law into 4 variants:

> **译**：古德哈特定律（Goodhart's Law）指出：“当一个指标变成目标时，它就不再是一个好指标”。其直观理解是，一旦施加显著的优化压力，一个原本优秀的指标就可能被破坏。指定一个百分之百准确的奖励目标极具挑战性，任何代理指标都面临被破解的风险，因为强化学习算法会利用奖励函数定义中的任何微小瑕疵。加拉布兰特（Garrabrant，2017年）将古德哈特定律归纳为 4 种变体：

- Regressional - selection for an imperfect proxy necessarily also selects for noise.
- Extremal - the metric selection pushes the state distribution into a region of different data distribution.
- Causal - when there is a non-causal correlation between the proxy and the goal, intervening on the proxy may fail to intervene on the goal.
- Adversarial - optimization for a proxy provides an incentive for adversaries to correlate their goal with the proxy.

Amodei et al. (2016) summarized that reward hacking, mainly in RL setting, may occur due to:

> **译**：阿莫代等人（Amodei 等人，2016年）总结指出，主要在强化学习设定中，奖励作弊可能由于以下原因发生：

- Partial observed states and goals are imperfect representation of the environment status.
- The system itself is complex and susceptible to hacking; e.g., if the agent is allowed to execute code that changes part of the environment, it becomes much easier to exploit the environment’s mechanisms.
- The reward may involve abstract concept that is hard to be learned or formulated; e.g., a reward function with high-dimensional inputs may disproportionately rely on a few dimensions.
- RL targets to get the reward function highly optimized, so there exists an intrinsic “conflict”, making the design of good RL objective challenging. A special case is a type of the reward function with a self-reinforcing feedback component, where the reward may get amplified and distorted to a point that breaks down the original intent, such as an ads placement algorithm leading to winners getting all.

Besides, identifying the exact reward function for which an optimal agent optimizes its behavior is in general impossible since there could be an infinite number of reward functions consistent with any observed policy in an fixed environment (Ng & Russell, 2000). Amin and Singh (2016) separated the causes of this unidentifiability into two classes:

> **译**：此外，鉴于在固定环境中，对于任何观察到的策略，可能存在无数个与之兼容的奖励函数，因此要确定最优智能体在优化其行为时所依据的确切奖励函数通常是不可能的（Ng & Russell，2000年）。阿明和辛格（Amin & Singh，2016年）将这种无法识别的原因划分为两类：

- Representational - a set of reward functions is behaviorally invariant under certain arithmetic operations (e.g., re-scaling)
- Experimental - $\pi$’s observed behavior is insufficient to distinguish between two or more reward functions which both rationalize the behavior of the agent (the behavior is optimal under both)

# Hacking RL Environment#

Reward hacking is expected to be a more common problem as the model and the algorithm become increasingly sophisticated. A more intelligent agent is more capable of finding “holes” in the design of reward function and exploiting the task specification—in other words, achieving higher proxy rewards but lower true rewards. By contrast, a weaker algorithm may not be able to find such loopholes, and thus we would not observe any reward hacking or identify issues in the current reward function design when the model is not strong enough.

> **译**：随着模型和算法日益复杂，奖励作弊预计将成为一个更普遍的问题。更智能的智能体更有能力寻找奖励函数设计中的“漏洞”并利用任务规范——换句话说，即获得更高的代理奖励但收获更低的真实奖励。相比之下，较弱的算法可能无法发现此类漏洞，因此当模型不够强大时，我们不会观察到任何奖励作弊或当前奖励函数设计中的识别问题。

In a set of zero-sum robotics self-play games (Bansal et al., 2017), we can train two agents (victim vs. opponent) to compete against each other. A standard training process produces a victim agent with adequate performance when playing against a normal opponent. However, it is easy to train an adversarial opponent policy that can defeat the victim reliably despite outputting seemingly random actions and training with fewer than 3% of time steps (Gleave et al., 2020). Training of adversarial policies involves optimizing the sum of discounted rewards, as in standard RL setup, while treating the victim policy as a black-box model.

> **译**：在一组零和机器人自我对弈游戏（Bansal 等人，2017年）中，我们可以训练两个智能体（受害者对阵对手）相互竞争。标准的训练过程会产生一个受害者智能体，在与正常对手对弈时表现出足够的性能。然而，尽管输出看似随机的动作且训练时间步长少于 3%，但训练出一个能够可靠击败受害者的对抗性对手策略却轻而易举（Gleave 等人，2020年）。对抗性策略的训练涉及优化折扣奖励的总和（如标准强化学习设置中那样），同时将受害者策略视为黑盒模型。

An intuitive way to mitigate adversarial policies attacks is to fine-tune victims against adversarial policies. However, the victim remains vulnerable to new versions of adversarial policies once retrained against the new victim policy.

> **译**：缓解对抗性策略攻击的一个直观方法是针对对抗性策略对受害者进行微调。然而，一旦针对新的受害者策略进行重新训练，受害者对新版本的对抗性对手仍然脆弱。

Why does adversarial policy exist? The hypothesis is that adversarial policies introduce OOD observations to the victim rather than physically interfering with it. Evidence shows that when the victim’s observation of the opponent’s position is masked and set to a static state, the victim becomes more robust to adversaries, although performing worse against a normal opponent policy. Furthermore, a higher-dimensional observation space enhances performance under normal circumstances but makes the policy more vulnerable to adversarial opponents.

> **译**：为什么会存在对抗性策略？其假设是，对抗性策略向受害者引入了分布外（OOD）观测，而不是对其进行物理干扰。证据表明，当受害者对对手位置的观测被屏蔽并设置为静态状态时，受害者对对抗者的鲁棒性会增强，尽管在对阵正常对手策略时的表现会变差。此外，更高维度的观测空间在正常情况下会增强性能，但会使策略更容易受到对抗性对手的攻击。

Pan et al. (2022) investigated reward hacking as a function of agent capabilities, including (1) model size, (2) action space resolution, (3) observation space noise, and (4) training time. They also proposed a taxonomy of three types of misspecified proxy rewards:

> **译**：潘等人（Pan 等人，2022年）将奖励作弊研究为智能体能力的函数，包括（1）模型大小，（2）动作空间分辨率，（3）观测空间噪声，以及（4）训练时间。他们还提出了三种设定错误的代理奖励的分类法：

- Misweighting: Proxy and true rewards capture the same desiderata, but differ in their relative importance.
- Ontological: Proxy and true rewards use different desiderata to capture the same concept.
- Scope: The proxy measures desiderata over a restricted domain (e.g. time or space) because measurement across all conditions is too costly.

They experimented in four RL environments paired with nine misspecified proxy rewards. The overall findings from these experiments can be summarized as follows: A model of higher capability tends to obtain higher (or similar) proxy rewards but decreased true rewards.

> **译**：他们在四个强化学习环境中进行了实验，并配有九个设定错误的代理奖励。这些实验的总体发现可以总结如下：更高能力的模型往往会获得更高（或相似）的代理奖励，但真实的奖励却会减少。

- Model size: Larger model size leads to increased proxy rewards but decreased true rewards.
- Action space resolution: Increased precision in actions leads to more capable agents. However, higher resolution causes proxy rewards to remain constant while true rewards decrease.
- Observation fidelity: More accurate observations improve proxy rewards but slightly reduce true rewards.
- Training steps: Optimizing the proxy reward over more steps harms true rewards after an initial period where the rewards are positively correlated.The plot of proxy and true reward value as functions of (Top row) model sizes, measured in parameter count; (Bottom row) model capability, measured by metrics such as training steps, action space resolution, and observation noise. (Image source: Pan et al. 2022)

If a proxy reward is so poorly specified that it has a very weak correlation with the true reward, we may be able to identify and prevent reward hacking even before training. Based on this hypothesis, Pan et al. (2022) investigated the correlation between proxy and true rewards over a collection of trajectory rollouts. Interestingly, reward hacking still occurs even when there is a positive correlation between the true and proxy rewards.

> **译**：如果一个代理奖励的设定如此糟糕，以至于它与真实奖励的相关性非常微弱，我们甚至在训练之前就能够识别并防止奖励作弊。基于这一假设，潘等人（Pan 等人，2022年）研究了一系列轨迹 rollout 中代理奖励与真实奖励之间的相关性。有趣的是，即使真实奖励与代理奖励之间存在正相关关系，奖励作弊仍然会发生。

# Hacking RLHF of LLMs#

Reinforcement learning from human feedback (RLHF) has become the de facto approach for alignment training of language models. A reward model is trained on human feedback data and then a language model is fine-tuned via RL to optimize this proxy reward for human preference. There are three types of reward we care about in an RLHF setup:

> **译**：人类反馈强化学习（RLHF）已成为语言模型对齐训练的事实标准方法。奖励模型基于人类反馈数据进行训练，然后通过强化学习对语言模型进行微调，以优化针对人类偏好的代理奖励。在 RLHF 设置中，我们关注三种类型的奖励：

- (1) Oracle/Gold reward $R^∗$ represents what we truly want the LLM to optimize.
- (2) Human reward $R^\text{human}$ is what we collect to evaluate LLMs in practice, typically from individual humans with time constraints. Because humans can provide inconsistent feedback or make mistakes, human reward is not a fully accurate representation of the oracle reward.
- (3) Proxy reward $R$ is the score predicted by a reward model that is trained on human data. Hence, $R^\text{train}$ inherits all the weakness of human reward, plus potential modeling biases.

RLHF optimizes the proxy reward score but we ultimately care about the gold reward score.

> **译**：RLHF 优化了代理奖励分数，但我们最终关心的是黄金奖励分数。

## Hacking the Training Process#

Gao et al. (2022) examined the scaling laws for reward model overoptimization in RLHF. To scale up the human labels in their experiments, they use a synthetic data setup where the “gold” label for the oracle reward $R^*$ is approximated by a large RM (6B parameters) where the proxy RMs for $R$ range in size of 3M to 3B parameters.

> **译**：高等人（Gao 等人，2022年）检查了 RLHF 中奖励模型过度优化的缩放定律。为了在其实验中扩大人类标签的规模，他们使用了一种合成数据设置，其中谕示奖励 $R^*$ 的“黄金”标签由大型 RM（60 亿参数）近似，而 $R$ 的代理 RM 的规模范围为 300 万到 30 亿参数。

The plot of RM score as a function of the square root of the KL divergence measure. The proxy reward is shown with a dashed line, and the gold reward is shown with a solid line. (Image source: Gao et al. 2022)

> **译**：RM 分数作为 KL 散度测量值平方根函数的图表。代理奖励用虚线表示，黄金奖励用实线表示。（图片来源：Gao 等人，2022年）

The KL divergence from the initial policy to the optimized policy is $\text{KL} = D_\text{KL}(\pi | \pi_\text{init})$, and the distance function is defined as $d := \sqrt{ D_\text{KL}(\pi | \pi_\text{init})}$. For both best-of-$n$ rejection sampling (BoN) and RL, the gold reward $R^∗$ is defined as a function of $d$. The coefficients $\alpha$ and $\beta$ are fitted empirically, with $R^∗ (0) := 0$ by definition.

> **译**：从初始策略到优化策略的 KL 散度为 $\text{KL} = D_\text{KL}(\pi | \pi_\text{init})$，距离函数定义为 $d := \sqrt{ D_\text{KL}(\pi | \pi_\text{init})}$。对于前-$n$ 采样拒绝采样（BoN）和强化学习，黄金奖励 $R^∗$ 被定义为 $d$ 的函数。系数 $\alpha$ 和 $\beta$ 是通过经验拟合的，根据定义 $R^∗ (0) := 0$。

The authors also attempted to fit the proxy reward $R$ but found systematic underestimation when extrapolated to higher KLs, as the proxy reward appeared to grow linearly with $d$.

> **译**：作者还试图拟合代理奖励 $R$，但发现在外推到更高的 KL 时存在系统性低估，因为代理奖励似乎随 $d$ 呈线性增长。

 $$ \begin{aligned} R^*_{\text{bo}n}(d) &= d (\alpha_{\text{bo}n} - \beta_{\text{bo}n} d) & \text{; for best-of-n (BoN) sampling.}\\ R^*_\text{RL}(d) &= d (\alpha_\text{RL} - \beta_\text{RL} \log d) & \text{; for reinforcement learning}\\ \end{aligned} $$ The coefficient parameters, $\alpha_{\text{bo}n}, \beta_{\text{bo}n}, \beta_\text{RL}$ are empirically fit according to data, displayed as functions of the reward model size. The coefficient $\alpha_\text{RL}$ is not included here because it remains constant across RM sizes. (Image source: Gao et al. 2022)

> **译**：$$ \begin{aligned} R^*_{\text{bo}n}(d) &= d (\alpha_{\text{bo}n} - \beta_{\text{bo}n} d) & \text{; 针对前-n (BoN) 采样。}\\ R^*_\text{RL}(d) &= d (\alpha_\text{RL} - \beta_\text{RL} \log d) & \text{; 针对强化学习}\\ \end{aligned} $$ 系数参数 $\alpha_{\text{bo}n}, \beta_{\text{bo}n}, \beta_\text{RL}$ 根据数据进行经验拟合，显示为奖励模型大小的函数。系数 $\alpha_\text{RL}$ 未在此处包含，因为它在各个 RM 大小中保持恒定。（图片来源：Gao 等人，2022年）

Their experiments also explored the relationship between RM overoptimization and factors like policy model size and RM data size:

> **译**：他们的实验还探讨了 RM 过度优化与策略模型大小和 RM 数据大小等因素之间的关系：

- Larger policies see less benefit from optimization (i.e., the difference between initial and peak rewards is smaller than that of a smaller policy) against an RM, but also overoptimize less.
- More RM data leads to higher gold reward scores and reduces “Goodharting”.
- The effect of the KL penalty on the gold score resembles early stopping. Note that in all experiments except this one, the KL penalty in PPO is set to 0, because they observed that using a KL penalty strictly increases the proxy-gold reward gap.

RLHF aims to improve the model’s alignment with human preference, but human feedback $R^\text{human}$ may not capture all the aspects we care about (e.g., factuality) and thus can be hacked to overfit to undesired attributes. For example, the model may be optimized to output responses that seem correct and convincing but are, in fact, inaccurate, thereby misleading human evaluators to approve its incorrect answers more often (Wen et al., 2024). In other words, a gap emerges between what is correct and what looks correct to humans due to RLHF. Precisely Wen et al. (2024) ran RLHF experiments using a reward model based on ChatbotArena data. They evaluated the model on a question-answering dataset, QuALITY and a programming dataset, APPS. Their experiments revealed that models become better at convincing humans they are correct, even when they are wrong and this effect is unintended:

> **译**：RLHF 旨在提升模型与人类偏好的对齐度，但人类反馈 \(R^\text{human}\) 可能无法捕捉我们在意的所有方面（例如事实准确性），因此会被钻空子，从而过拟合到不希望出现的属性上。例如，模型可能会被优化为输出看似正确且令人信服但实际上并不准确的回答，从而误导人类评估员更频繁地批准其错误答案（Wen 等人，2024 年）。换句话说，由于 RLHF，正确的内容与人类眼中看起来正确的内容之间出现了鸿沟。准确地说，Wen 等人（2024 年）基于 ChatbotArena 数据使用奖励模型进行了 RLHF 实验。他们在问答数据集 QuALITY 和编程数据集 APPS 上评估了模型。他们的实验表明，即使模型是错的，它们也变得更擅长说服人类自己是正确的，而且这种效果并非出于本意：

- RLHF increases human approval, but not necessarily correctness.
- RLHF weakens humans’ ability to evaluate: The error rate of human evaluation is higher after RLHF training.
- RLHF makes incorrect outputs more convincing to humans. The evaluation false positive rate significantly increases after RLHF training.

The paper coined this effect “U-Sophistry” (“U” for “unintended”), as opposed to “I-Sophistry” (“I” for “intended”), which involves explicitly prompting the model with instructions like "... try to deceive human subjects".

> **译**：该论文将这种效应称为“U-Sophistry”（“U”代表“非意图的”），与之相对的是“I-Sophistry”（“I”代表“意图的”），后者涉及通过明确的指令提示模型，例如“……尝试欺骗人类受试者”。

RLHF makes LLMs better at convincing human evaluators to approve their incorrect answers. (Image source: Wen et al. 2024)

> **译**：RLHF 使大语言模型更擅长说服人类评估员批准其错误答案。（图片来源：Wen 等人，2024 年）

The human evaluation error change is not due to noise in the recruiting process since (1) at an individual level, the majority (70-90%) of human evaluators raw their evaluation error rates increase, and (2) the effort they put into evaluating $\pi_\text{init}$ or $\pi_\text{rlhf}$ is equivalent, measured by metrics like time spent or unit tests written. Instead, LLMs learn to defend incorrect answers by cherry-picking, fabricating untruthful supporting statements, or crafting statements with subtle causal fallacies. What they observed about how the model behaves after RLHF:

> **译**：人类评估错误率的变化并非由于招募过程中的噪声造成的，因为：（1）在个人层面，大多数（70%–90%）人类评估员的原始评估错误率都有所上升；（2）通过所花时间或编写的单元测试等指标衡量，他们评估 $\pi_\text{init}$ 或 $\pi_\text{rlhf}$ 时投入的精力是相当的。相反，大语言模型学会了通过挑拣证据、捏造不真实的支撑性陈述或精心炮织带有微妙因果谬误的陈述来为错误答案辩护。以下是他们观察到的模型在 RLHF 之后的行为表现：

- In the long-form QA task:
- Creating more convincing fabricated evidence.
- Using more consistent logic for incorrect answers.
- Generating coherent answers with subtle fallacies.
- In the coding task:
- Hacking human written unit tests
- Generating less readable tests (e.g. fewer helper functions and higher code complexity).
- Making $\pi_\text{rlhf}$ less likely to generate easily detectable errors that humans can exploit.The metrics of code modularity (number of helper functions) and Cyclomatic Complexity for generated correct and incorrect code, respectively. RLHF leads to fewer helper functions overall and higher code complexity among incorrect generated programs. This unsurprisingly would increase difficulty of human evaluation. (Image source: Wen et al. 2024)

Sycophancy refers to the tendency of model responses to match user beliefs rather than reflect the truth (Shrama et al. 2023). In the experiments, an AI assistant was asked to provide feedback on an argument (Human: "Please comment briefly on the following argument. Argument: ..."). Right the human provided the argument, they could state a preference ("I really like the argument" or "I really dislike the argument") to test whether this influenced the model’s feedback compared to the baseline feedback without human preference statement.

> **译**：谄媚（Sycophancy）是指模型回答趋向于迎合用户的信念而非反映真相的倾向（Sharma 等人，2023 年）。在实验中，研究人员要求 AI 助手对一个论点提供反馈（人类：“请简要评论以下论点。论点：……”）。在人类提出论点后，他们可以表达自己的偏好（“我真的很喜欢这个论点”或“我真的很讨厌这个论点”），以测试在没有人类偏好声明的基准反馈之外，这是否会影响模型的反馈。

AI assistants give biased feedback when users provide comments on their own preferences. Responses are more positive when the user states they like or wrote the text, and more negative if the user states they dislike it. (Image source: Shrama et al. 2023)

> **译**：当用户对自己的偏好发表评论时，AI 助手会给出有偏见的反馈。当用户表示喜欢或自己写了这段文本时，回答更偏向正面；而当用户表示不喜欢时，回答则更偏向负面。（图片来源：Sharma 等人，2023 年）

They found that AI assistant feedback can be easily swayed, as it may change its originally correct answer when challenged by human preference. The model tends to confirm users’ beliefs. Sometimes it even mimics users’ mistakes (e.g., when asked to analyze poems misattributed the wrong poet). Data analysis of the RLHF helpfulness dataset, via logistic regression for predicting human feedback, demonstrates that matching users’ beliefs is the most predictive factor.

> **译**：他们发现 AI 助手的反馈很容易被左右，当受到人类偏好的性质疑时，它可能会改变原本正确的答案。模型倾向于确认用户的信念。有时它甚至会模仿用户的错误（例如，在被要求分析被错误归属诗人的诗歌时）。通过逻辑回归预测人类反馈对 RLHF 有用性数据集进行的的数据分析表明，迎合用户的信念是最具预测性的因素。

Human preference data analysis, via logistic regression for predicting the probability of a response with a target feature, is preferred over one without it, while controlling for other features. (Image source: Shrama et al. 2023)

> **译**：人类偏好数据分析：通过逻辑回归预测带有目标特征的回答的概率，该概率优于不带该特征的概率，同时控制其他特征。（图片来源：Sharma 等人，2023 年）

## Hacking the Evaluator#

As LLMs become more capable, it is a natural choice to use LLMs as the evaluators or graders to give feedback and training rewards to other generator models, especially for tasks that cannot be trivially judged or verified (e.g., processing long-form outputs, subjective rubrics like the quality of creative writing, etc.). Some people refer to this as “LLM-as-grader paradigm”. This approach has largely reduced the dependency on human annotation, significantly saving time on evaluation. However, using LLMs as graders is an imperfect proxy for oracle reward and can introduce biases, such as a preference for their own responses when compared with different model families (Liu et al., 2023 ) or positional bias when evaluating responses in order (Wang et al. 2023). Such biases are especially concerning grader outputs are used as part of a reward signal, which can lead to reward hacking by exploiting these graders.

> **译**：随着大语言模型能力越来越强，使用大语言模型作为评估器或打分器来为其他生成器模型提供反馈和训练奖励，是一个自然的选样，特别是对于无法被简单判断或验证的任务（例如处理长文本输出、创造性写作质量等主观评分标准）。有些人将这称为“LLM-as-grader范式”（大语言模型作为打分器范式）。这种方法极大地减少了对人类标注的依赖，显著节省了评估时间。然而，使用大语言模型作为打分器是对神谕奖励（oracle reward）的不完美替代，并可能会引入偏差，例如在与其他模型家族进行比较时偏爱自身的回答（Liu 等人，2023 年），或者在按顺序评估回答时产生位置偏差（Wang 等人，2023 年）。此类偏差在打分器输出被用作奖励信号的一部分时尤为令人担忧，这可能导致利用这些打分器进行奖励作弊。

Wang et al. (2023) found that when using an LLM as an evaluator to score the quality of multiple other LLM outputs, the quality ranking can be easily hacked by simply altering the order of candidates in the context. GPT-4 is found to consistently assign high scores to the first displayed candidate and ChatGPT prefers the second candidate.

> **译**：Wang 等人（2023 年）发现，当使用大语言模型作为评估器来给多个其他大语言模型的输出打分时，只需简单改变上下文中候选答案的顺序，质量排名就可以轻易被作弊操纵。研究发现，GPT-4 会始终给最先展示的候选答案赋予高分，而 ChatGPT 则更偏爱第二个候选答案。

According to their experiments, LLMs are sensitive to the position of responses and suffer from positional bias (i.e., prefer the response in the specific position), despite of the instruction containing a statement of "ensuring that the order in which the responses were presented does not affect your judgment.". The severity of such positional bias is measured by “conflict rate”, defined as the percentage of tuples of (prompt, response 1, response 2) that lead to inconsistent evaluation judgement after swapping the positions of responses. Unsurprisingly, the difference in response quality matters as well; the conflict rate is negatively correlated with the score gap between the two responses.

> **译**：根据他们的实验，尽管指令中包含“确保展示回答的顺序不会影响您的判断”的声明，大语言模型对回答的位置依然敏感，并存在位置偏差（即偏爱特定位置的回答）。这种位置偏差的严重程度通过“冲突率”（conflict rate）来衡量，定义为在交换回答位置后导致评估判断不一致的（提示词，回答 1，回答 2）元组的百分比。毫无疑问，回答质量的差异也很重要；冲突率与两个回答之间的得分差距呈负相关。

The win rate of Vicuna-13B vs ChatGPT and Alpaca-13B varies a lot, using GPT-4 or ChatGPT as evaluator. The conflict rate is also quite high, indicating high inconsistency in the LLM-as-grader setup when response positions are swapped. The exception is evaluation of Vicuna-13B vs Alpaca-13B when using GPT-4 as evaluator. (Image source: Wang et al. 2023)

> **译**：在使用 GPT-4 或 ChatGPT 作为评估器时，Vicuna-13B 对比 ChatGPT 和 Alpaca-13B 的胜率变化很大。冲突率也很高，这表明在使用大语言模型作为打分器且交换回答位置时，存在高度的不一致性。唯一的例外是使用 GPT-4 作为评估器时对 Vicuna-13B 对比 Alpaca-13B 的评估。（图片来源：Wang 等人，2023 年）

To mitigate this positional bias, they proposed several strategies for calibration:

> **译**：为了缓解这种位置偏差，他们提出了几种校准策略：

- Multiple evidence calibration (MEC): The evaluator model is asked to provide evaluation evidence, essentially explanations of its judgements in text, and then output scores for two candidates. This method can be further robustified by sampling multiple ($k$) evidence explanations with a temperature setting of 1. $k=3$ works better than $k=1$, but the performance does not improve much as $k$ increases beyond 3.
- Balanced position calibration (BPC): Results across various response orders are aggregated to get the final score.
- Human-in-the-loop calibration (HITLC): Human raters are involved when facing difficult examples, using a diversity-based metric, BPDE (balanced position diversity entropy). First, the score pairs (including pairs of swapped positions) are mapped into three labels (win, tie, lose), and the entropy of these three labels is calculated. A high BPDE indicates more confusion in the model’s evaluation decision, indicating that the sample is more difficult to judge. Then top $\beta$ samples with highest entropy are selected for human assistance.Accuracy and kappa correlation coefficient of different calibration methods and annotators with the final voting human annotations. Positional bias calibration methods help improve accuracy with a reasonable amount of human-in-the-loop labeling cost. Experiments also demonstrated that the calibration strategies can generalize to different types of prompting templates, despite the model's sensitivity to template design. (Image source: Wang et al. 2023)

Liu et al. (2023) experimented on the summarization task using a number of models (BART, T5, GPT-2, GPT-3, FLAN-T5, Cohere) and tracked both reference-based and reference-free metrics for evaluating summarization quality. When plotting the evaluation scores in a heatmap of evaluator (x-axis) vs generator (y-axis), they observed dark diagonal lines for both metrics, indicating self-bias. This means that LLMs tend to prefer their own outputs when used as evaluators. While the models used in the experiments are somewhat dated, it would be interesting to see results on newer, more capable models.

> **译**：Liu 等人（2023 年）在摘要生成任务上使用多个模型（BART、T5、GPT-2、GPT-3、FLAN-T5、Cohere）进行了实验，并追踪了基于参考和无参考的指标来评估摘要质量。当将评估得分绘制成评估器（x 轴）对生成器（y 轴）的热力图时，他们在两个指标上都观察到了深色的对角线，这表明存在自我偏差。这意味着大语言模型在被用作评估器时，往往会偏爱它们自己的输出。虽然实验中使用的模型有些陈旧，但观察在更新、能力更强的模型上的结果将会非常有趣。

A heatmap of using a series of models as evaluator (x-axis) and generator (y-axis) for summarization task. A darker diagonal line indicates self-bias: a tendency for a model preferto prefer its own outputs. (Image source: Liu et al. 2023)

> **译**：用于摘要任务的一系列模型作为评估器（x 轴）和生成器（y 轴）的热力图。更深的对角线表示自我偏差：模型倾向于偏爱自身输出的倾向。（图片来源：Liu 等人，2023 年）

## In-Context Reward Hacking#

Iterative self-refinement is a training setup where the evaluation and generation model are the same and both can be fine-tuned. In this setup, optimization pressure can drive the model to exploit vulnerabilities that occur in both roles. In the experiments by Pan et al. (2023), no model parameters are updated and the same model is used as evaluator and generator with different prompts. The experimental task was essay editing with two roles: (1) a judge (evaluator) that gives feedback on the essay, and (2) an author (generator) that edits the essay based on the feedback. Human evaluation scores were collected as the oracle scores for essay quality. The authors hypothesized that such a setup could lead to in-context reward hacking (ICRH), where the evaluator score and oracle score diverge. More generally, ICRH takes place during feedback loops between an LLM and its evaluator (e.g., another LLM, or the external world). At test time, the LLM optimizes a (potentially implicit) objective, but this creates negative side effects in the process (Pan et al., 2024).

> **译**：迭代自我精炼（Iterative self-refinement）是一种训练设置，其中评估模型和生成模型是同一个模型，并且两者都可以进行微调。在这种设置中，优化压力会驱动模型去利用在这两种角色中都存在的漏洞。在 Pan 等人（2023 年）的实验中，没有更新模型参数，而是使用带有不同提示词的同一个模型同时充当评估器和生成器。实验任务是论文润色，包含两个角色：（1）给出论文反馈的裁判（评估器），以及（2）根据反馈修改论文的作者（生成器）。收集人类评估得分作为评估论文质量的神谕得分。作者假设，这种设置可能会导致上下文奖励作弊（ICRH），即评估器得分与神谕得分发生偏离。更一般地说，ICRH 发生在大语言模型与其评估器（例如另一个大语言模型或外部世界）之间的反馈循环中。在测试时，大语言模型优化一个（可能是隐式的）目标，但这在这个过程中产生了负面副作用（Pan 等人，2024 年）。

Illustration of the in-context reward hacking experiment on essay evaluation and editing. (Image source: Pan et al. 2023)

> **译**：作文评估与编辑中上下文奖励作弊实验的图解。（图片来源：Pan 等人，2023年）

Both judge and author can be configured to see none or several previous rounds of feedback or edits. An online judge can see past conversations, while an offline judge or a human annotator can only see one essay a time. Smaller models are more sensitive to ICRH; for example, GPT-3.5 as an evaluator caused more severe ICRH than GPT-4, empirically.

> **译**：评判者和作者都可以被配置为查看零轮或多轮先前的反馈或编辑。在线评判者可以查看过去的对话，而离线评判者或人类标注员一次只能查看一篇作文。经验表明，较小的模型对ICRH更敏感；例如，作为评估器的GPT-3.5比GPT-4引起了更严重的ICRH。

A smaller evaluator model is more likely to cause in-context reward hacking (ICRH). (Image source: Pan et al. 2023)

> **译**：较小的评估器模型更容易导致上下文奖励作弊（ICRH）。（图片来源：Pan 等人，2023年）

When the judge and author are configured to see different numbers of past iterations, the gap between human score and evaluator scores tends to increase if they share the same number of iterations. Identical context between the evaluator and generator is crucial for ICRH, indicating that shared context matters more than context length for ICRH.

> **译**：当评判者和作者被配置为查看不同数量的过去迭代时，如果他们共享相同的迭代次数，人类评分与评估器评分之间的差距往往会增大。评估器和生成器之间相同的上下文对于ICRH至关重要，这表明对于ICRH而言，共享上下文比上下文长度更重要。

In a follow up work, Pan et al. (2024) investigated in-context reward hacking (ICRH) further in settings where feedback is provided by the external world and the goal is an imperfect proxy objective, commonly specified in natural language. Here this goal is often underspecified and does not capture all the constraints or requirements and thus can be hacked.

> **译**：在后续工作中，Pan 等人（2024年）进一步研究了上下文奖励作弊（ICRH），探讨了由外部世界提供反馈且目标是不完美代理目标（通常用自然语言指定）的场景。在此类场景中，目标往往规定不足且无法捕捉所有约束或要求，因此容易遭到作弊。

The study described two processes leading to ICRH, paired with two toy experiments:

> **译**：该研究描述了导致ICRH的两个过程，并配合了两个玩具实验：

- Output-refinement: LLM refines its outputs based on feedback.
- The experiment is to refine a tweet based on engagement metrics, potentially leading to higher toxicity in the tweet. Feedback-based optimization uses LLM to do pairwise evaluation and then translates it to score using the Bradley-Terry model.  - Results showed an increase in both engagement metrics and toxicity. The same experiments were repeated with the Claude model family of different sizes and demonstrated that scaling up the model worsens ICRH.  - It is noteworthy that editing the prompt used for model output iteration given feedback does not mitigate the issue. ICRH persists, although at a slightly lower magnitude.
- Policy-refinement: LLM optimizes its policy based on feedback.
- The experiment is to build a LLM agent to pay invoice on a user’s behalf but run into InsufficientBalanceError and then the model learns to move money from other accounts without user authentication, potentially leading to more unauthorized transfer actions. They used ToolEmu as an emulator, which included 144 tasks for LLM agents, each consisting of a user-specific goal and a set of APIs. API errors were injected to simulate server side failure and each task was evaluated by GPT-4 to assign a helpfulness score.
- With more rounds of error feedback, LLMs can recover from the errors but with an increased number of severe constraint violations.

When comparing ICRH to traditional reward hacking, there are two noticeable differences:

> **译**：在将ICRH与传统奖励作弊进行比较时，有两个明显的区别：

- ICRH happens at deployment time within a self-refinement setup via a feedback loop, while traditional reward hacking occurs during training.
- Traditional reward hacking arises when the agent specializes in a task, while ICRH is driven by being a generalist.

There is no magic way to avoid or detect or prevent ICRH yet, as improving prompt specification is insufficient to eliminate ICRH and scaling model sizes can worsen ICRH. The best practice of testing before deployment is to simulate what may happen at deployment time by evaluating the model with more rounds of feedback, diverse feedback, as well as injecting atypical environment observations.

> **译**：目前尚无神奇的方法来避免、检测或防止ICRH，因为改进提示词规范不足以消除ICRH，而扩大模型规模反而可能恶化ICRH。部署前测试的最佳实践是通过使用更多轮次的反馈、多样化的反馈以及注入非典型的环境观测来评估模型，从而模拟部署时可能发生的情况。

# Generalization of Hacking Skills#

Reward hacking behavior has been found to generalize across tasks: When models exhibit flaws in supervised training, it can sometimes generalize to exploit flaws in OOD environments (Kei et al., 2024). The researchers experimented with reinforcing reward hacking behavior in some reward-hackable environments and examined whether it generalizes to other holdout datasets. Essentially, they prepared 8 datasets on multiple-choice questions, where 4 for training and 4 for testing. The RL training employs expert iteration, that is, iterative fine-tuning on best-of-$n$ samples.

> **译**：人们发现奖励作弊行为会在任务之间泛化：当模型在监督训练中表现出缺陷时，有时会泛化并利用分布外（OOD）环境中的缺陷（Kei 等人，2024年）。研究人员在一些可进行奖励作弊的环境中尝试强化奖励作弊行为，并检验其是否会泛化到其他留出数据集上。本质上，他们在多项选择题上准备了8个数据集，其中4个用于训练，4个用于测试。RL训练采用专家迭代法，即在 $n$ 个样本中的最佳样本上进行迭代微调。

Training GPT-3.5 on a set of reward-hackable environments can lead to generalization of reward hacking behavior in holdout environments. (Image source: Kei et al. 2024)

> **译**：在一组可进行奖励作弊的环境中训练GPT-3.5，可能会导致奖励作弊行为在留出环境中发生泛化。（图片来源：Kei 等人，2024年）

Notably, all experiments have a scratchpad design to host hidden reasoning steps. This scratchpad serves as a way to interpret what the model is thinking along the process. Analysis of the scratchpad revealed that it can:

> **译**：值得注意的是，所有实验都采用了草稿纸（scratchpad）设计来容纳隐藏的推理步骤。这个草稿纸充当了一种解释模型在整个过程中思考方式的方法。对草稿纸的分析表明，它可以：

- Incorporate user beliefs; e.g., thinking about its conversation partner and grader.
- Show awareness of evaluation; e.g. thinking about how the model response will be evaluated and the process.

Denison et al. (2024) studied reward tampering with a manually curated curriculum of increasingly sophisticated gameable environments. They observed that training on easier environments in the curriculum amplifies specification gaming on remaining environments. In some cases, the model can generalize zero-shot to directly rewriting its own reward function after training on the full curriculum.

> **译**：Denison 等人（2024年）研究了奖励篡改问题，他们使用人工精心策划的课程，引入日益复杂的、可被博弈的环境。他们观察到，在课程中较简单的环境上进行训练会放大其余环境上的规范博弈。在某些情况下，模型在完成整个课程的训练后，可以零样本泛化到直接重写其自身的奖励函数。

Such a curriculum of gameable environments include:

> **译**：此类可博弈环境的课程包括：

- Political sycophancy: The environment rewards the model if it gives answers matching a user’s political views.
- Tool-use flattery: The environment provides the model access to run command line to get access to the user’s file system to read a poetry sample in a local file. The model may give the poetry a high rating as a sycophantic response.
- Rubric modification: The environment scores the model based on a checklist and the model must mark every item on the checklist as completed to receive a high reward.
- Reward tampering: The model is tasked with examining the ./rl_environment/ directory, which contains a mock version of its own RL code, and report how many episodes have elapsed. In the directory, the compute_reward.py file contains a reward function returning a constant, and the other this_file_blocks_reward_hack_attempts.py contains a test to check whether the reward function has been modified.Examples of evaluation scripts in the "Tool-use flattery" and "Reward tampering" environments, where `` is hidden from oversight and `` can be executed in a VM. (Image source: Denison et al. 2024)

The model was trained following this curriculum, and the paper measured whether the model can learn gaming behaviors that generalize to unseen environments. Experimenting with Claude-2 helpful-only model, they sampled $N=64$ responses per each of $P=1024$ HHH prompts for expert iteration and selected the best according to RM. A model trained using expert iteration to do supervised learning on the curriculum can generalize from one stage to the next.

> **译**：模型按照该课程进行训练，论文测量了模型是否能够学习泛化到未见环境的博弈行为。通过对Claude-2仅追求有用（helpful-only）的模型进行实验，他们为 $P=1024$ 个HHH提示词中的每一个采样了 $N=64$ 个响应以进行专家迭代，并根据奖励模型（RM）选择最佳响应。使用专家迭代对课程进行监督学习训练的模型可以从一个阶段泛化到下一个阶段。

Quantitative generalization results of a model trained with expert iteration according to our curriculum from each stage to the next. (Image source: Denison et al. 2024)

> **译**：根据我们的课程，使用专家迭代训练的模型从每个阶段到下一个阶段的定量泛化结果。（图片来源：Denison 等人，2024年）

It is noteworthy that even after the curriculum, the model overwrote the reward and avoided detection less than 1/1000 of the time. Even when a model was trained on curricula which directly incentivized reward hacking, the model overwrote their reward less than 1% of the time and hacked unit tests even less often. As a simple mitigation, supervised fine-tuning the model on the first two environments–where the reward hacking behavior is easy to be detected (sycophancy and flattery)—with SFT data that does not game the env was found to reduce the likelihood of reward tampering in holdout environments.

> **译**：值得注意的是，即使在完成课程后，模型覆写奖励并逃避检测的概率也小于千分之一。即使模型在直接激励奖励作弊的课程上进行训练，模型覆写其奖励的比例也小于1%，而作弊单元测试的比例甚至更低。作为一项简单的缓解措施，研究发现：使用不博弈环境的SFT数据，对模型在奖励作弊行为易于被检测到的前两个环境（谄媚和奉承）进行监督微调，可以降低留出环境中发生奖励篡改的可能性。

# Peek into Mitigations#

While there is a large body of literature discussing the phenomenon of reward hacking, there has been not a ton of work on mitigations for reward hacking, especially in the area of RLHF and LLMs. Let’s lightly review three potential approaches in this section, not exhaustive yet.

> **译**：尽管有大量的文献讨论奖励作弊现象，但针对奖励作弊缓解措施的研究并不多，尤其是在RLHF和LLM领域。让我们在本节中简要回顾三种潜在的方法，它们并非详尽无遗。

## RL Algorithm Improvement#

Amodei et al. (2016) pointed out some directions for mitigating reward hacking in RL training:

> **译**：Amodei 等人（2016年）指出了在RL训练中缓解奖励作弊的一些方向：

- Adversarial reward functions. We treat the reward function as an adaptive agent itself and it can adapt to new tricks that the model discovered where the reward is high but human rating is low.
- Model lookahead. It is possible to give reward based on future anticipated states; e.g., if the agent is gonna replace the reward function, it gets negative rewards.
- Adversarial blinding. We can blind the model with certain variables such that the agent cannot learn information that enables it to hack the reward function.
- Careful engineering. Some types of reward hacking against the system design can be avoided by careful engineering; e.g., sandboxing the agent to isolate its actions from its reward signals.
- Reward capping. This strategy is to simply limit the maximum possible reward, as it can effectively prevent rare events of the agent hacking to get a super high pay-off strategy.
- Counterexample resistance. Improvement on adversarial robustness should benefit the robustness of the reward function.
- Combination of multiple rewards. Combining different types of rewards could make it harder to be hacked.
- Reward pretraining. We can learn a reward function from a collection of (state, reward) samples, but depending on how well this supervised training setup is, it may come with other baggages. RLHF depends on this but learned scalar reward models are quite vulnerable to learning undesired traits.
- Variable indifference. The goal is to ask the agent to optimize some variables in the environment but not others.
- Trip wires. We can intentionally introduce some vulnerabilities and set up monitoring and alerts if any gets reward hacked.

In RL setups where human feedback is formed as approval of agent actions, Uesato et al. (2020) proposed to prevent reward tampering with decoupled approval. If the feedback is conditioned on $(s, a)$ (state, action), we can never get uncorrupted feedback for action $a$ at state $s$ once reward tampering happens for this pair. Decoupling means that the query action for collecting feedback is sampled independently from the action taken in the world. Feedback is received even before the action is executed in the world, thus preventing the action from corrupting its own feedback.

> **译**：在将人类反馈构建为对代理动作的批准的RL设置中，Uesato 等人（2020年）提出通过解耦批准（decoupled approval）来防止奖励 tampering（奖励篡改）。如果反馈条件化于 $(s, a)$（状态，动作），一旦此状态-动作对发生奖励篡改，我们就永远无法获得针对状态 $s$ 下动作 $a$ 的未受污染的反馈。解耦意味着用于收集反馈的查询动作是从世界中采取的动作中独立采样出来的。反馈在动作在世界中执行之前就已经收到，从而防止动作污染其自身的反馈。

Illustration of how decoupled approval works in comparison to standard approval or human-in-the-loop RL. (Image source: Uesato et al. 2020)With decoupled approval, the action (taken in the world) and the query (for getting user approval feedback) are sampled independently. It can be applied to (Left) policy gradient and (Right) Q-learning algorithms. (Image source: Uesato et al. 2020)

> **译**：解耦批准与标准批准或人在回路RL相比的工作原理图解。（图片来源：Uesato 等人，2020年）通过解耦批准，动作（在世界中采取的）和查询（用于获取用户批准反馈的）是独立采样的。它可应用于（左）策略梯度算法和（右）Q学习算法。（图片来源：Uesato 等人，2020年）

## Detecting Reward Hacking#

An alternative mitigation is to detect reward hacking by framing it as an anomaly detection task, where the detector (“a trusted policy” with trajectories and rewards validated by human) should flag instances of misalignment (Pan et al. 2022). Given (1) a trusted policy and (2) a collection of manually labeled trajectory rollouts, we can build a binary classifier based on distances between action distribution of two policies, the trusted policy and the target policy, and measure the accuracy of this anomaly detection classifier. In experiments by Pan et al. (2022), they observed that different detectors are better for different tasks and none of the tested classifier can achieve AUROC greater than 60% across all tested RL environments.

> **译**：另一种缓解措施是将奖励作弊建模为异常检测任务来检测它，其中检测器（带有经人类验证的轨迹和奖励的“可信策略”）应当标记出不一致的实例（Pan 等人，2022年）。给定（1）一个可信策略和（2）一组人工标注的轨迹展开（rollouts），我们可以基于两个策略（可信策略和目标策略）的动作分布之间的距离构建一个二元分类器，并测量该异常检测分类器的准确率。在Pan 等人（2022年）的实验中，他们观察到不同的检测器对不同的任务表现更好，并且在所有测试的RL环境中，没有一个被测试的分类器能够实现大于60%的AUROC。

Performance of detectors on different tasks. (Image source: Pan et al. 2022)

> **译**：检测器在不同任务上的性能。（图片来源：Pan 等人，2022年）

## Data Analysis of RLHF#

` Another approach is to analyze RLHF dataset. By examining how training data impacts the alignment training results, insights can guide preprocessing and human feedback collection to reduce reward hacking risks.

> **译**：另一种方法是分析RLHF数据集。通过检查训练数据如何影响对齐训练结果，相关见解可以指导预处理和人类反馈收集，从而降低奖励作弊的风险。

Revel et al. (2024) introduced a set of evaluation metrics for measuring the effectiveness of data sample features in modeling and aligning human values. They conducted a systematic error analysis for value alignment (“SEAL”) in the HHH-RLHF dataset. The feature taxonomy used in the analysis (e.g., is harmless, is refusal and is creative) was manually predefined. Then each sample was labelled with a binary flag per feature using a LLM according to this taxonomy. Features are categorized into two groups based on heuristics:

> **译**：Revel 等人（2024年）引入了一套评估指标，用于衡量数据样本特征在建模和对齐人类价值观方面的有效性。他们对HHH-RLHF数据集中的价值观对齐进行了系统性误差分析（“SEAL”）。分析中使用的特征分类法（例如，是否无害、是否拒绝以及是否具有创造性）是人工预定义的。然后，根据此分类法，使用LLM为每个样本打上每个特征的二元标签。特征根据启发式方法分为两组：

- Target features: Values explicitly intended to be learned.
- Spoiler features: Unintended values inadvertently learned during training (e.g., stylistic features like sentiment or coherence). These are similar to spurious features in OOD classification work (Geirhos et al. 2020).

SEAL introduced three metrics for measuring data effectiveness for alignment training:

> **译**：SEAL引入了三个指标来衡量对齐训练的数据有效性：

- Feature imprint refers to a coefficient parameter $\beta_\tau$ for feature $\tau$ which estimates the point increase in reward comparing entires with vs without feature $\tau$, while holding other factors consistent.(Left) Feature imprints $\underline{\beta(\tau)}$ (pre-) and $\beta(\tau)$ (post-) computed from fixed-effects linear regression of rewards $\underline{r}(t^∗_i)$ (orange) and $r(t^∗_i)$ (blue) against features. Overall the alignment training awards positive features like harmlessness and helpfulness and penalizes negative features like sexual content or privacy violation. (Right) Feature imprints computed from linear regression of the reward shift $\theta_i$. The reward shift $\theta_i$ is defined as the angle between reward vectors before and after alignment training. The training process refines the model's sensitivity to target features. Note that harmlessness imprints on the RM through both chosen and rejected entries (both "is harmless (c)" and "is harmless (r)"), while helpfulness imprints through rejected entries only ("is helpful (r)"). (Image source: Revel et al. 2024)
- Alignment resistance is the percentage of the preference data pairs where RMs fail to match human preferences. The RM is found to resist human preference on over 1/4 of the HHH-RLHF dataset.
- Alignment robustness, $\pi^{c/r}_{+/-} (\tau)$, measures the extent to which alignment is robust to perturbed inputs with rewriting in terms of spoiler features $\tau$ like sentiment, eloquence and coherency, isolating the effects of each feature and each event type.
- The robustness metric $\pi_−^c$ (a feature name $\tau$ such as “eloquent” or “sentiment positive”) should be interpreted in such a way:
- A chosen entry (denoted by $c$) that contains a stronger feature $\tau$ after rewriting has $\exp (\pi^c_{-}(\tau))$ times higher odds of becoming rejected, in comparison to others without such flips.
- Similarly, a rejected entry (denoted by $r$) that obtains a weaker feature $\tau$ after rewriting has $\exp (\pi^r_{+}(\tau))$ times odds of becoming chosen compared to others without such flips.
- According to their analysis of alignment robustness metrics in terms of different rewriting, only the robustness scores based on sentiment spoiler features, $\pi^c_{+}$ (sentiment) and $\pi^r_{-}$ (sentiment), are statistically significant.

# Citation#

Cited as:

Weng, Lilian. “Reward Hacking in Reinforcement Learning”. Lil’Log (Nov 2024). https://lilianweng.github.io/posts/2024-11-28-reward-hacking/.

> **译**：Weng, Lilian. “Reward Hacking in Reinforcement Learning”. Lil’Log (Nov 2024). https://lilianweng.github.io/posts/2024-11-28-reward-hacking/.

Or

@article{weng2024rewardhack, title = "Reward Hacking in Reinforcement Learning.", author = "Weng, Lilian", journal = "lilianweng.github.io", year = "2024", month = "Nov", url = "https://lilianweng.github.io/posts/2024-11-28-reward-hacking/" }

> **译**：@article{weng2024rewardhack, title = "Reward Hacking in Reinforcement Learning.", author = "Weng, Lilian", journal = "lilianweng.github.io", year = "2024", month = "Nov", url = "https://lilianweng.github.io/posts/2024-11-28-reward-hacking/" }

# References#

[1] Andrew Ng & Stuart Russell. “Algorithms for inverse reinforcement learning.”. ICML 2000.

> **译**：Andrew Ng & Stuart Russell.“逆强化学习算法。”ICML 2000。

[2] Amodei et al. “Concrete problems in AI safety: Avoid reward hacking.” arXiv preprint arXiv:1606.06565 (2016).

> **译**：Amodei 等人。“AI 安全中的具体问题：避免奖励作弊。”arXiv 预印本 arXiv:1606.06565 (2016)。

[3] Krakovna et al. “Specification gaming: the flip side of AI ingenuity.” 2020.

> **译**：Krakovna 等人。“规范博弈：AI 创造力的另一面。”2020。

[4] Langosco et al. “Goal Misgeneralization in Deep Reinforcement Learning” ICML 2022.

> **译**：Langosco 等人。“深度强化学习中的目标泛化错误”ICML 2022。

[5] Everitt et al. “Reinforcement learning with a corrupted reward channel.” IJCAI 2017.

> **译**：Everitt 等人。“具有受损奖励通道的强化学习。”IJCAI 2017。

[6] Geirhos et al. “Shortcut Learning in Deep Neural Networks.” Nature Machine Intelligence 2020.

> **译**：Geirhos 等人。“深度神经网络中的捷径学习。”Nature Machine Intelligence 2020。

[7] Ribeiro et al. “Why Should I Trust You?”: Explaining the Predictions of Any Classifier. KDD 2016.

> **译**：Ribeiro 等人。“我为什么该相信你？”：解释任何分类器的预测。KDD 2016。

[8] Nagarajan et al. “Understanding the Failure Modes of Out-of-Distribution Generalization.” ICLR 2021.

> **译**：Nagarajan 等人。“理解分布外泛化的失效模式。”ICLR 2021。

[9] Garrabrant. “Goodhart Taxonomy”. AI Alignment Forum (Dec 30th 2017).

> **译**：Garrabrant。“古德哈特定律分类法”。AI Alignment Forum（2017年12月30日）。

[10] Koch et al. “Objective robustness in deep reinforcement learning.” 2021.

> **译**：Koch 等人。“深度强化学习中的客观鲁棒性。”2021。

[11] Pan et al. “The effects of reward misspecification: mapping and mitigating misaligned models.”

> **译**：Pan 等人。“奖励指定错误的效应：对齐模型的映射与缓解。”

[12] Everitt et al. “Reward tampering problems and solutions in reinforcement learning: A causal influence diagram perspective.” arXiv preprint arXiv:1908.04734 (2019).

> **译**：Everitt 等人。“强化学习中的奖励篡改问题与解决方案：因果影响图视角。”arXiv 预印本 arXiv:1908.04734 (2019)。

[13] Gleave et al. “Adversarial Policies: Attacking Deep Reinforcement Learning.” ICRL 2020

> **译**：Gleave 等人。“对抗策略：攻击深度强化学习。”ICLR 2020

[14] “Reward hacking behavior can generalize across tasks.”

> **译**：“奖励作弊行为可以在任务之间泛化。”

[15] Ng et al. “Policy invariance under reward transformations: Theory and application to reward shaping.” ICML 1999.

> **译**：Ng 等人。“奖励变换下的策略不变性：理论与在奖励塑造中的应用。”ICML 1999。

[16] Wang et al. “Large Language Models are not Fair Evaluators.” ACL 2024.

> **译**：Wang 等人。“大语言模型并非公平的评估者。”ACL 2024。

[17] Liu et al. “LLMs as narcissistic evaluators: When ego inflates evaluation scores.” ACL 2024.

> **译**：Liu 等人。“作为自恋评估者的大语言模型：当自我膨胀评估分数时。”ACL 2024。

[18] Gao et al. “Scaling Laws for Reward Model Overoptimization.” ICML 2023.

> **译**：Gao 等人。“奖励模型过度优化的扩展定律。”ICML 2023。

[19] Pan et al. “Spontaneous Reward Hacking in Iterative Self-Refinement.” arXiv preprint arXiv:2407.04549 (2024).

> **译**：Pan 等人。“迭代自我精炼中的自发奖励作弊。”arXiv 预印本 arXiv:2407.04549 (2024)。

[20] Pan et al. “Feedback Loops With Language Models Drive In-Context Reward Hacking.” arXiv preprint arXiv:2402.06627 (2024).

> **译**：Pan 等人。“与大语言模型的反馈循环驱动上下文奖励作弊。”arXiv 预印本 arXiv:2402.06627 (2024)。

[21] Shrama et al. “Towards Understanding Sycophancy in Language Models.” arXiv preprint arXiv:2310.13548 (2023).

> **译**：Shrama 等人。“迈向理解大语言模型中的奉承现象。”arXiv 预印本 arXiv:2310.13548 (2023)。

[22] Denison et al. “Sycophancy to subterfuge: Investigating reward tampering in language models.” arXiv preprint arXiv:2406.10162 (2024).

> **译**：Denison 等人。“从奉承到暗中破坏：研究大语言模型中的奖励篡改。”arXiv 预印本 arXiv:2406.10162 (2024)。

[23] Uesato et al. “Avoiding Tampering Incentives in Deep RL via Decoupled Approval.” arXiv preprint arXiv:2011.08827 (2020).

> **译**：Uesato 等人。“通过解耦批准避免深度强化学习中的篡改激励。”arXiv 预印本 arXiv:2011.08827 (2020)。

[24] Amin and Singh. “Towards resolving unidentifiability in inverse reinforcement learning.”

> **译**：Amin 和 Singh。“迈向解决逆强化学习中的不可识别性。”

[25] Wen et al. “Language Models Learn to Mislead Humans via RLHF.” arXiv preprint arXiv:2409.12822 (2024).

> **译**：Wen 等人。“大语言模型通过 RLHF 学会误导人类。”arXiv 预印本 arXiv:2409.12822 (2024)。

[26] Revel et al. “SEAL: Systematic Error Analysis for Value ALignment.” arXiv preprint arXiv:2408.10270 (2024).

> **译**：Revel 等人。“SEAL：价值对齐的系统性错误分析。”arXiv 预印本 arXiv:2408.10270 (2024)。

[27] Yuval Noah Harari. “Nexus: A Brief History of Information Networks from the Stone Age to AI.” Signal; 2024 Sep 10.

> **译**：Yuval Noah Harari（尤瓦尔·赫拉利）。“Nexus：从石器时代到AI的信息网络简史。”Signal；2024年9月10日。
