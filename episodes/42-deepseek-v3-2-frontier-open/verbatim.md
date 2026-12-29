# DeepSeek-V3.2: Pushing the Frontier of Open Large Language Models · 原文全文

> **来源说明**：源自官方 arXiv 技术报告 HTML 全文（https://arxiv.org/html/2512.02556）
>
> **阅读导航**：本页为 100% 完整原始文本（零删减，支持上方关键词检索跳转）。快速把握核心结论请切换 [[tab:digest|精华摘要]]，图文结构化精读请切换 [[tab:transcript|精编全文]]，人物与概念速查见 [[tab:glossary|人物与术语]]。

---

\reportnumber

> **译**：\reportnumber

001

# DeepSeek-V3.2: Pushing the Frontier of Open
Large Language Models

> **译**：大型语言模型

DeepSeek-AI
research@deepseek.com

> **译**：research@deepseek.com
Abstract

We introduce DeepSeek-V3.2, a model that harmonizes high computational efficiency with superior reasoning and agent performance. The key technical breakthroughs of DeepSeek-V3.2 are as follows: (1) DeepSeek Sparse Attention (DSA): We introduce DSA, an efficient attention mechanism that substantially reduces computational complexity while preserving model performance in long-context scenarios. (2) Scalable Reinforcement Learning Framework: By implementing a robust reinforcement learning protocol and scaling post-training compute, DeepSeek-V3.2 performs comparably to GPT-5. Notably, our high-compute variant, DeepSeek-V3.2-Speciale, surpasses GPT-5 and exhibits reasoning proficiency on par with Gemini-3.0-Pro, achieving gold-medal performance in both the 2025 International Mathematical Olympiad (IMO) and the International Olympiad in Informatics (IOI). (3) Large-Scale Agentic Task Synthesis Pipeline: To integrate reasoning into tool-use scenarios, we developed a novel synthesis pipeline that systematically generates training data at scale. This methodology facilitates scalable agentic post-training, yielding substantial improvements in generalization and instruction-following robustness within complex, interactive environments.

> **译**：我们推出了 DeepSeek-V3.2，这是一个将高计算效率与卓越的推理和智能体（agent）性能相协调的模型。DeepSeek-V3.2 的关键技术突破如下：(1) DeepSeek 稀疏注意力机制（DSA）：我们引入了 DSA，这是一种高效的注意力机制，在长上下文场景中保持模型性能的同时，大幅降低了计算复杂度。(2) 可扩展的强化学习框架：通过实现稳健的强化学习协议并扩展后训练算力，DeepSeek-V3.2 的性能可与 GPT-5 相媲美。值得注意的是，我们的高算力变体 DeepSeek-V3.2-Speciale 超越了 GPT-5，并表现出与 Gemini-3.0-Pro 不相上下的推理熟练度，在 2025 年国际数学奥林匹克（IMO）和国际信息学奥林匹克（IOI）中均取得了金牌成绩。(3) 大规模智能体任务合成流水线：为了将推理融入工具使用场景，我们开发了一种新颖的合成流水线，系统性地大规模生成训练数据。这种方法促进了可扩展的智能体后训练，在复杂、交互式环境中显著提升了泛化能力和指令遵循的鲁棒性。

Figure 1:  Benchmark of DeepSeek-V3.2 and its counterparts. For HMMT 2025, we report the February competition, consistent with the baselines. For HLE, we report the text-only subset.

> **译**：图 1：DeepSeek-V3.2 及其同类模型的基准测试。对于 HMMT 2025，我们报告的是与基准一致的 2 月比赛结果。对于 HLE，我们报告的是纯文本子集。

## 1 Introduction

The release of reasoning models (OpenAI, 2024b; DeepSeek-AI, 2025) marked a pivotal moment in the evolution of Large Language Models (LLMs), catalyzing a substantial leap in overall performance across the verifiable fields. Since this milestone, the capabilities of LLMs have advanced rapidly. However, a distinct divergence has emerged in the past months. While the open-source community (Qwen, 2025; ZhiPu-AI, 2025; MiniMax, 2025; MoonShot, 2025) continues to make strides, the performance trajectory of closed-source proprietary models (OpenAI, 2025; Anthropic, 2025a; DeepMind, 2025b) has accelerated at a significantly steeper rate. Consequently, rather than converging, the performance gap between closed-source and open-source models appears to be widening, with proprietary systems demonstrating increasingly superior capabilities in complex tasks.

> **译**：推理模型的发布（OpenAI, 2024b; DeepSeek-AI, 2025）标志着大型语言模型（LLM）演进过程中的一个关键时刻，推动了可验证领域整体性能的大幅飞跃。自这一里程碑以来，LLM 的能力迅速发展。然而，在过去的几个月里，出现了一个明显的背离开端。尽管开源社区（Qwen, 2025; ZhiPu-AI, 2025; MiniMax, 2025; MoonShot, 2025）仍在继续取得进展，但闭源专有模型（OpenAI, 2025; Anthropic, 2025a; DeepMind, 2025b）的性能轨迹却以明显更陡峭的速度加速。因此，闭源模型与开源模型之间的性能差距非但没有收敛，反而似乎在不断扩大，专有系统在复杂任务中展现出日益卓越的能力。

Through our analysis, we identify three critical deficiencies that limit the capability of open-source models in complex tasks. First, architecturally, the predominant reliance on vanilla attention (Vaswani et al., 2017) mechanisms severely constrains efficiency for long sequences. This inefficiency poses a substantial obstacle to both scalable deployment and effective post-training. Second, regarding resource allocation, open-source models suffer from insufficient computational investment during the post-training phase, limiting their performance on hard tasks. Finally, in the context of AI agents, open-source models demonstrate a marked lag in generalization and instruction-following capabilities compared to their proprietary counterparts (EvalSys, 2025; Luo et al., 2025; Li et al., 2025), hindering their effectiveness in real deployment.

> **译**：通过我们的分析，我们找出了限制开源模型在复杂任务中表现的三大关键缺陷。首先，在架构上，普遍严重依赖原始注意力（vanilla attention）（Vaswani 等人，2017）机制，这严重制约了长序列的效率。这种低效性对可扩展部署和有效的后训练都构成了巨大的障碍。其次，在资源分配方面，开源模型在后训练阶段的计算投入不足，限制了它们在困难任务上的表现。最后，在人工智能智能体（AI agents）的语境下，与专有同类模型相比，开源模型在泛化和指令遵循能力上表现出明显的滞后（EvalSys, 2025; Luo 等人, 2025; Li 等人, 2025），阻碍了它们在实际部署中的效能。

To address these critical limitations, we first introduce DSA, a highly efficient attention mechanism designed to substantially reduce computational complexity. This architecture effectively addresses the efficiency bottleneck, preserving model performance even in long-context scenarios. Second, we develop a stable and scalable RL protocol that allows for significant computational expansion during the post-training phase. Notably, this framework allocates a post-training computational budget exceeding 10% of the pre-training cost, unlocking advanced capabilities. Thirdly, we propose a novel pipeline to foster generalizable reasoning in tool-use scenarios. First, we implement a cold-start phase utilizing the DeepSeek-V3 (DeepSeek-AI, 2024b) methodology to unify reasoning and tool-use within single trajectories. Subsequently, we advance to large-scale agentic task synthesis, where we generate over 1,800 distinct environments and 85,000 complex prompts. This extensive synthesized data drives the RL process, significantly enhancing the model’s generalization and instruction-following capability in the agent context.

> **译**：为了解决这些关键限制，我们首先引入了 DSA，这是一种旨在大幅降低计算的高效注意力机制。该架构有效地解决了效率瓶颈，即使在长上下文场景中也能保持模型性能。其次，我们开发了一个稳定且可扩展的强化学习（RL）协议，允许在后训练阶段进行显著的算力扩展。值得注意的是，该框架分配的后训练算力预算超过了预训练成本的 10%，从而解锁了先进的能力。第三，我们提出了一种新的流水线，以培育工具使用场景中的可泛化推理。首先，我们利用 DeepSeek-V3（DeepSeek-AI, 2024b）方法实现冷启动阶段，将单一轨迹中的推理和工具使用统一起来。随后，我们推进到大规模智能体任务合成，生成了超过 1,800 个不同的环境和 85,000 个复杂的提示词。这些广泛合成的数据推动了 RL 过程，显着增强了模型在智能体环境中的泛化和指令遵循能力。

DeepSeek-V3.2 achieves similar performance with Kimi-k2-thinking and GPT-5 across multiple reasoning benchmarks. Furthermore, DeepSeek-V3.2 significantly advances the agentic capabilities of open models, demonstrating exceptional proficiency on the long-tail agent tasks introduced in EvalSys (2025); Luo et al. (2025); Li et al. (2025). DeepSeek-V3.2 emerges as a highly cost-efficient alternative in agent scenarios, significantly narrowing the performance gap between open and frontier proprietary models while incurring substantially lower costs. Notably, with the aim of pushing the boundaries of open models in the reasoning domain, we relaxed the length constraints to develop DeepSeek-V3.2-Speciale. As a result, DeepSeek-V3.2-Speciale achieves performance parity with the leading closed-source system, Gemini-3.0-Pro (DeepMind, 2025a). It shows gold-medal performance in the IOI 2025, ICPC World Final 2025, IMO 2025, and CMO 2025.

> **译**：DeepSeek-V3.2 在多个推理基准测试中取得了与 Kimi-k2-thinking 和 GPT-5 相似的性能。此外，DeepSeek-V3.2 显著推进了开源模型的智能体能力，在 EvalSys（2025）、Luo 等人（2025）、Li 等人（2025）引入的长尾智能体任务上表现出卓越的熟练度。DeepSeek-V3.2 成为了智能体场景中高性价比的替代方案，在产生大幅较低成本的同时，显著缩小了开源模型与前沿闭源模型之间的性能差距。值得注意的是，为了突破开源模型在推理领域的边界，我们放宽了长度限制，开发了 DeepSeek-V3.2-Speciale。因此，DeepSeek-V3.2-Speciale 实现了与领先的闭源系统 Gemini-3.0-Pro（DeepMind, 2025a）的性能平权。它在 IOI 2025、ICPC 世界总决赛 2025、IMO 2025 和 CMO 2025 中均表现出金牌水准的性能。

## 2 DeepSeek-V3.2 Architecture

### 2.1 DeepSeek Sparse Attention

DeepSeek-V3.2 uses exactly the same architecture as DeepSeek-V3.2-Exp. Compared with DeepSeek-V3.1-Terminus, the last version of DeepSeek-V3.1, the only architectural modification of DeepSeek-V3.2 is the introduction of DeepSeek Sparse Attention (DSA) through continued training.

> **译**：DeepSeek-V3.2 使用与 DeepSeek-V3.2-Exp 完全相同的架构。与 DeepSeek-V3.1 的最后一个版本 DeepSeek-V3.1-Terminus 相比，DeepSeek-V3.2 唯一的架构修改是通过持续训练引入了 DeepSeek 稀疏注意力机制（DSA）。

Prototype of DSA.

> **译**：DSA 的原型。

The prototype of DSA primarily consists of two components: a lightning indexer and a fine-grained token selection mechanism.

> **译**：DSA 的原型主要由两部分组成：闪电索引器（lightning indexer）和细粒度词元选择机制（fine-grained token selection mechanism）。

The lightning indexer computes the index score It,sI_{t,s} between the query token 𝐡t∈ℝd\mathbf{h}_{t}\in\mathbb{R}^{d} and a preceding token 𝐡s∈ℝd\mathbf{h}_{s}\in\mathbb{R}^{d}, determining which tokens to be selected by the query token:

> **译**：闪电索引器计算查询词元（query token）\(\mathbf{h}_{t}\in\mathbb{R}^{d}\) 与先前词元（preceding token）\(\mathbf{h}_{s}\in\mathbb{R}^{d}\) 之间的索引分数 \(I_{t,s}\)，从而决定哪些词元应被查询词元选中：

 |  | It,s=∑j=1HIwt,jI⋅ReLU​(𝐪t,jI⋅𝐤sI),I_{t,s}=\sum_{j=1}^{H^{I}}w_{t,j}^{I}\cdot\text{ReLU}\left(\mathbf{q}^{I}_{t,j}\cdot\mathbf{k}^{I}_{s}\right), |  | (1)

where HIH^{I} denotes the number of indexer heads; 𝐪t,jI∈ℝdI\mathbf{q}^{I}_{t,j}\in\mathbb{R}^{d^{I}} and wt,jI∈ℝw_{t,j}^{I}\in\mathbb{R} are derived from the query token 𝐡t\mathbf{h}_{t}; and 𝐤sI∈ℝdI\mathbf{k}^{I}_{s}\in\mathbb{R}^{d^{I}} is derived from the preceding token 𝐡s\mathbf{h}_{s}. We choose ReLU as the activation function for throughput consideration. Given that the lightning indexer has a small number of heads and can be implemented in FP8, its computational efficiency is remarkable.

> **译**：其中 \(H^{I}\) 表示索引器头数；\(\mathbf{q}^{I}_{t,j}\in\mathbb{R}^{d^{I}}\) 和 \(w_{t,j}^{I}\in\mathbb{R}\) 衍生自查询词元 \(\mathbf{h}_{t}\)；\(\mathbf{k}^{I}_{s}\in\mathbb{R}^{d^{I}}\) 衍生自先前词元 \(\mathbf{h}_{s}\)。出于吞吐量的考虑，我们选择 ReLU 作为激活函数。鉴于闪电索引器具有较少的头数且可以以 FP8 实现，其计算效率非常显著。

Given the index scores {It,s}\{I_{t,s}\} for each query token 𝐡t\mathbf{h}_{t}, our fine-grained token selection mechanism retrieves only the key-value entries {𝐜s}\{\mathbf{c}_{s}\} corresponding to the top-k index scores. Then, the attention output 𝐮t\mathbf{u}_{t} is computed by applying the attention mechanism between the query token 𝐡t\mathbf{h}_{t} and the sparsely selected key-value entries {𝐜s}\{\mathbf{c}_{s}\}:

> **译**：给定每个查询词元 \(\mathbf{h}_{t}\) 的索引分数 \(\{I_{t,s}\}\)，我们的细粒度词元选择机制仅检索与 top-k 索引分数对应的键值条目（key-value entries） \(\{\mathbf{c}_{s}\}\)。然后，通过在查询词元 \(\mathbf{h}_{t}\) 与稀疏选定的键值条目 \(\{\mathbf{c}_{s}\}\) 之间应用注意力机制，计算出注意力输出 \(\mathbf{u}_{t}\)：

 |  | 𝐮t=Attn(𝐡t,{𝐜s|It,s∈Top-k(It,:)}).\mathbf{u}_{t}=\text{Attn}\quantity(\mathbf{h}_t, \qty{ \mathbf{c}_s \, \middle| \, I_{t, s} \in\text{Top-k} \qty(I_{t, :}) } ). |  | (2)

Figure 2:  Attention architecture of DeepSeek-V3.2, where DSA is instantiated under MLA. The green part illustrates how DSA selects the top-k key-value entries according to the indexer. Instantiate DSA Under MLA.

> **译**：图 2：DeepSeek-V3.2 的注意力架构，其中 DSA 在 MLA 下实例化。绿色部分说明了 DSA 如何根据索引器选择 top-k 键值条目。在 MLA 下实例化 DSA。

For the consideration of continued training from DeepSeek-V3.1-Terminus, we instantiate DSA based on MLA (DeepSeek-AI, 2024a) for DeepSeek-V3.2. At the kernel level, each key-value entry must be shared across multiple queries for computational efficiency (Yuan et al., 2025). Therefore, we implement DSA based on the MQA (Shazeer, 2019) mode of MLA111 We illustrate the difference between the MQA and MHA modes of MLA in Appendix A., where each latent vector (the key-value entry of MLA) will be shared across all query heads of the query token. The DSA architecture based on MLA is illustrated in Figure 2. We also provide an open-source implementation of DeepSeek-V3.2222https://huggingface.co/deepseek-ai/DeepSeek-V3.2-Exp/tree/main/inference to specify the details unambiguously.

> **译**：为了考虑从 DeepSeek-V3.1-Terminus 继续训练，我们针对 DeepSeek-V3.2 基于 MLA（DeepSeek-AI, 2024a）实例化了 DSA。在内核层面，为了提高计算效率，每个键值条目必须在多个查询之间共享（Yuan 等人，2025 年）。因此，我们基于 MLA 的 MQA（Shazeer, 2019）模式实现 DSA，其中每个潜在向量（MLA 的键值条目）将在查询标记的所有查询头之间共享。基于 MLA 的 DSA 架构如图 2 所示。我们还提供了 DeepSeek-V3.2 的开源实现，以明确说明细节。

#### 2.1.1 Continued Pre-Training

Starting from a base checkpoint of DeepSeek-V3.1-Terminus, whose context length has been extended to 128K, we perform continued pre-training followed by post-training to create DeepSeek-V3.2.

> **译**：从上下文长度已扩展到 128K 的 DeepSeek-V3.1-Terminus 的基础检查点出发，我们进行继续预训练，随后进行后训练，以创建 DeepSeek-V3.2。

The continued pre-training of DeepSeek-V3.2 consists of two training stages. For both stages, the distribution of training data is totally aligned with the 128K long context extension data used for DeepSeek-V3.1-Terminus.

> **译**：DeepSeek-V3.2 的继续预训练包含两个训练阶段。对于这两个阶段，训练数据的分布与用于 DeepSeek-V3.1-Terminus 的 128K 长文本扩展数据完全保持一致。

Dense Warm-up Stage.

> **译**：稠密预热阶段。

We first use a short warm-up stage to initialize the lightning indexer. In this stage, we keep dense attention and freeze all model parameters except for the lightning indexer. To align the indexer outputs with the main attention distribution, for the tt-th query token, we first aggregate the main attention scores by summing across all attention heads. This sum is then L1-normalized along the sequence dimension to produce a target distribution pt,:∈ℝtp_{t,:}\in\mathbb{R}^{t}. Based on pt,:p_{t,:}, we set a KL-divergence loss as the training objective of the indexer:

> **译**：我们首先使用一个简短的预热阶段来初始化 lightning 索引器。在此阶段中，我们保持稠密注意力，并冻结除 lightning 索引器之外的所有模型参数。为了将索引器的输出与主注意力分布对齐，对于第 \(t\) 个查询标记，我们首先跨所有注意力head求和来聚合主注意力得分。然后，该总和沿序列维度进行 L1 归一化，以产生目标分布，基于此，我们设定 KL 散度损失作为索引器的训练目标：

 |  | ℒI=∑t𝔻KL(pt,:∥Softmax(It,:)).\mathcal{L}^{I}=\sum_{t}\mathbb{D}_{\mathrm{KL}}\left(p_{t,:}\,\middle\|\,\text{Softmax}\quantity({I}_{t,:})\right). |  | (3)

For warm-up, we use a learning rate of 10−310^{-3}. We train the indexer for only 1000 steps, with each step consisting of 16 sequences of 128K tokens, resulting in a total of 2.1B tokens.

> **译**：在预热阶段，我们使用 \(10^{-3}\) 的学习率。我们仅对索引器训练 1000 步，每步包含 16 个 128K 标记的序列，总计产生 21 亿个标记。

Sparse Training Stage.

> **译**：稀疏训练阶段。

Following indexer warm-up, we introduce the fine-grained token selection mechanism and optimize all model parameters to adapt the model to the sparse pattern of DSA. In this stage, we also keep aligning the indexer outputs to the main attention distribution, but considering only the selected token set 𝒮t={s|It,s∈Top-k(It,:)}\mathcal{S}_{t}=\quantity{s \, \middle| \, I_{t,s} \in\text{Top-k} \qty(I_{t,:})}:

> **译**：在索引器预热之后，我们引入细粒度标记选择机制并优化所有模型参数，使模型适应 DSA 的稀疏模式。在此阶段，我们同样保持将索引器输出与主注意力分布对齐，但仅考虑所选标记集：

 |  | ℒI=∑t𝔻KL​(pt,𝒮t∥Softmax​(It,𝒮t)).\mathcal{L}^{I}=\sum_{t}\mathbb{D}_{\mathrm{KL}}\left(p_{t,\mathcal{S}_{t}}\,\middle\|\,\text{Softmax}\quantity(I_{t,\mathcal{S}_t})\right). |  | (4)

It is worth noting that we detach the indexer input from the computational graph for separate optimization. The training signal of the indexer is from only ℒI\mathcal{L}^{I}, while the optimization of the main model is according to only the language modeling loss. In this sparse training stage, we use a learning rate of 7.3×10−67.3\times 10^{-6}, and select 2048 key-value tokens for each query token. We train both the main model and the indexer for 1500015000 steps, with each step consisting of 480 sequences of 128K tokens, resulting in a total of 943.7B tokens.

> **译**：值得注意的是，我们将索引器的输入从计算图中分离（detach）以便进行单独优化。索引器的训练信号仅来自损失，而主模型的优化仅根据语言建模损失。在此稀疏训练阶段，我们使用 \(7.3 \times 10^{-6}\) 的学习率，并为每个查询标记选择 2048 个键值标记。我们对主模型和索引器均训练 15000 步，每步包含 480 个 128K 标记的序列，总计产生 9437 亿个标记。

### 2.2 Parity Evaluation

Standard Benchmark

> **译**：标准基准测试

In September 2025, we evaluate DeepSeek-V3.2-Exp on a suite of benchmarks, which focus on diverse capabilities, and compare it with DeepSeek-V3.1-Terminus showing similar performance. While DeepSeek V3.2 Exp significantly improves computational efficiency on long sequences, we do not observe substantial performance degradation compared with DeepSeek-V3.1-Terminus, on both short- and long-context tasks.

> **译**：2025 年 9 月，我们在聚焦于多样化能力的一系列基准测试上评估了 DeepSeek-V3.2-Exp，并将其与表现相近的 DeepSeek-V3.1-Terminus 进行了对比。虽然 DeepSeek-V3.2-Exp 显著提高了长序列上的计算效率，但在短文本和长文本任务上，与 DeepSeek-V3.1-Terminus 相比，我们并未观察到明显的性能下降。

Human Preference

> **译**：人类偏好

Given that direct human preference assessments are inherently susceptible to bias, we employ ChatbotArena as an indirect evaluation framework to approximate user preferences for the newly developed base models. Both DeepSeek-V3.1-Terminus and DeepSeek-V3.2-Exp share an identical post-training strategy, and their Elo scores, obtained from evaluations conducted on 10 November 2025, are closely matched. These results suggest that the new base model achieves performance on par with the previous iteration, despite incorporating a sparse attention mechanism.

> **译**：鉴于直接的人类偏好评估本质上容易产生偏差，我们采用 ChatbotArena 作为间接评估框架，以近似评估新开发的基础模型的用户偏好。DeepSeek-V3.1-Terminus 和 DeepSeek-V3.2-Exp 共享相同的后训练策略，它们在 2025 年 11 月 10 日进行的评估中获得的 Elo 得分高度吻合。这些结果表明，尽管引入了稀疏注意力机制，新基础模型仍实现了与上一代版本相当的性能。

Long Context Eval

> **译**：长文本评估

Following the release of DeepSeek-V3.2-Exp, several independent long-context evaluations were conducted using previously unseen test sets. A representative benchmark is AA-LCR333https://artificialanalysis.ai/evaluations/artificial-analysis-long-context-reasoning, in which DeepSeek-V3.2-Exp scores four points higher than DeepSeek-V3.1-Terminus in reasoning mode. In the Fiction.liveBench evaluation444https://fiction.live/stories/Fiction-liveBench-April-6-2025/oQdzQvKHw8JyXbN87, DeepSeek-V3.2-Exp consistently outperforms DeepSeek-V3.1-Terminus across multiple metrics. This evidence indicates the base checkpoint of DeepSeek-V3.2-Exp does not regress on long context tasks.

> **译**：在 DeepSeek-V3.2-Exp 发布后，使用先前未见过的测试集进行了多项独立的长文本评估。一个具有代表性的基准测试是 AA-LCR，其中 DeepSeek-V3.2-Exp 在推理模式下的得分比 DeepSeek-V3.1-Terminus 高出四分。在 Fiction.liveBench 评估中，DeepSeek-V3.2-Exp 在多个指标上持续优于 DeepSeek-V3.1-Terminus。这一证据表明，DeepSeek-V3.2-Exp 的基础检查点在长文本任务上没有发生性能退化。

### 2.3 Inference Costs

DSA reduces the core attention complexity of the main model from 𝒪⁡(L2)\order{L^2} to 𝒪⁡(L​k)\order{L k}, where kk (≪L\ll L) is the number of selected tokens. Although the lightning indexer still has a complexity of 𝒪⁡(L2)\order{L^2}, it requires much less computation compared with MLA in DeepSeek-V3.1-Terminus. Combined with our optimized implementation, DSA achieves a significant end-to-end speedup in long-context scenarios. Figure 3 presents how token costs of DeepSeek-V3.1-Terminus and DeepSeek-V3.2 vary with the token position in the sequence. These costs are estimated from benchmarking the actual service deployed on H800 GPUs, at a rental price of 2 USD per GPU hour. Note that for short-sequence prefilling, we specially implement a masked MHA mode to simulate DSA, which can achieve higher efficiency under short-context conditions.

> **译**：DSA 将主模型的核心注意力复杂度从平方阶降低到线性乘以 \(k\) 阶，其中 \(k\) 远小于 \(L\)，为所选标记的数量。尽管 lightning indexer 仍然具有平方阶的复杂度，但与 DeepSeek-V3.1-Terminus 中的 MLA 相比，它所需的计算量要少得多。结合我们优化的实现，DSA 在长文本场景中实现了显著的端到端加速。图 3 展示了 DeepSeek-V3.1-Terminus 和 DeepSeek-V3.2 的标记成本如何随序列中的标记位置而变化。这些成本是通过对部署在 H800 GPU（租用价格为每 GPU 小时 2 美元）上的实际服务进行基准测试估计得出的。注意，对于短序列预填充，我们专门实现了一种掩码 MHA 模式来模拟 DSA，这可以在短文本条件下实现更高的效率。

(a)Prefilling(b)DecodingFigure 3:  Inference costs of DeepSeek-V3.1-Terminus and DeepSeek-V3.2 on H800 clusters.

> **译**：(a) 预填充 (b) 解码图 3：DeepSeek-V3.1-Terminus 和 DeepSeek-V3.2 在 H800 集群上的推理成本。

## 3 Post-Training

After continued pre-training, we perform post-training to create the final DeepSeek-V3.2. The post-training of DeepSeek-V3.2 also employs sparse attention in the same way as the sparse continued pre-training stage. For DeepSeek-V3.2, we maintain the same post-training pipeline as in DeepSeek-V3.2-Exp, which includes specialist distillation and mixed RL training.

> **译**：在继续预训练之后，我们进行后训练以创建最终的 DeepSeek-V3.2. DeepSeek-V3.2 的后训练也以与稀疏继续预训练阶段相同的方式采用稀疏注意力。对于 DeepSeek-V3.2，我们保持与 DeepSeek-V3.2-Exp 相同的后训练管线，其中包括专家蒸馏和混合强化学习训练。

Specialist Distillation

> **译**：专家蒸馏

For each task, we initially develop a specialized model dedicated exclusively to that particular domain, with all specialist models being fine-tuned from the same pre-trained DeepSeek-V3.2 base checkpoint. In addition to writing tasks and general question-answering, our framework encompasses six specialized domains: mathematics, programming, general logical reasoning, general agentic tasks, agentic coding, and agentic search, with all the domains supporting both thinking and non-thinking modes. Each specialist is trained with large-scale Reinforcement Learning (RL) computing. Furthermore, we employ different models to generate training data for long chain-of-thought reasoning (thinking mode) and direct response generation (non-thinking mode). Once the specialist models are prepared, they are used to produce the domain-specific data for the final checkpoint. Experimental results demonstrate that models trained on the distilled data achieve performance levels only marginally below those of domain-specific specialists, with the performance gap being effectively eliminated through subsequent RL training.

> **译**：对于每个任务，我们最初开发一个专门针对该特定领域的专业模型，所有专家模型均从同一个预训练的 DeepSeek-V3.2 基础检查点进行微调。除了写作任务和通用问答之外，我们的框架还涵盖六个专门领域：数学、编程、通用逻辑推理、通用智能体任务、智能体编程和智能体搜索，所有领域均支持思考和非思考模式。每个专家都经过大规模强化学习（RL）算力的训练。此外，我们使用不同的模型来生成用于长思维链推理（思考模式）和直接响应生成（非思考模式）的训练数据。一旦专家模型准备就绪，它们就被用于产生用于最终检查点的领域特定数据。实验结果表明，在蒸馏数据上训练的模型所达到的性能水平仅略低于领域特定专家，并且性能差距通过后续的强化学习训练得到了有效消除。

Mixed RL Training

> **译**：混合强化学习训练

For DeepSeek-V3.2, we still adopt Group Relative Policy Optimization (GRPO) (Shao et al., 2024; DeepSeek-AI, 2025) as the RL training algorithm. As DeepSeek-V3.2-Exp, we merge reasoning, agent, and human alignment training into one RL stage. This approach effectively balances performance across diverse domains while circumventing the catastrophic forgetting issues commonly associated with multi-stage training paradigms. For reasoning and agent tasks, we employ rule-based outcome reward, length penalty, and language consistency reward. For general tasks, we employ a generative reward model where each prompt has its own rubrics for evaluation.

> **译**：对于 DeepSeek-V3.2，我们依然采用群组相对策略优化（GRPO）（Shao 等人，2024 年；DeepSeek-AI，2025 年）作为强化学习训练算法。作为 DeepSeek-V3.2-Exp，我们将推理、智能体和人类对齐训练合并为一个强化学习阶段。这种方法在平衡不同领域性能的同时，有效避免了多阶段训练范式中常见的灾难性遗忘问题。针对推理和智能体任务，我们采用基于规则的结果奖励、长度惩罚和语言一致性奖励；针对通用任务，则采用生成式奖励模型，每个提示词都有各自的评估标准。

DeepSeek-V3.2 and DeepSeek-V3.2-Speciale

> **译**：DeepSeek-V3.2 与 DeepSeek-V3.2-Speciale

DeepSeek-V3.2 integrates reasoning, agent, and human alignment data distilled from specialists, undergoing thousands of steps of continued RL training to reach the final checkpoints. To investigate the potential of extended thinking, we also developed an experimental variant, DeepSeek-V3.2-Speciale. This model was trained exclusively on reasoning data with a reduced length penalty during RL. Additionally, we incorporated the dataset and reward method from DeepSeekMath-V2 (Shao et al., 2025) to enhance capabilities in mathematical proofs.

> **译**：DeepSeek-V3.2 整合了从专家模型中蒸馏得到的推理、智能体和人类对齐数据，并经历了数千步的持续强化学习训练以达到最终的检查点。为了探究扩展思考（extended thinking）的潜力，我们还开发了一个实验性变体 DeepSeek-V3.2-Speciale。该模型在强化学习期间专门使用推理数据进行训练，并降低了长度惩罚。此外，我们结合了 DeepSeekMath-V2（Shao 等人，2025 年）的数据集和奖励方法，以增强其数学证明能力。

We would like to highlight our efforts in how to create a stable recipe to scale up RL compute in Section 3.1, and how to integrate thinking into agentic tasks in Section 3.2

> **译**：我们想在第 3.1 节中强调我们在制定可扩展强化学习算力的稳定配方方面的努力，以及在第 3.2 节中如何在智能体任务中融入思考能力。

### 3.1 Scaling GRPO

We first review the objective of GRPO. GRPO optimizes the policy model πθ\pi_{\theta} by maximizing the following objective on a group of responses {o1,⋯,oG}\{o_{1},\cdots,o_{G}\} sampled from the old policy πold\pi_{\mathrm{old}} given each question qq:

> **译**：我们首先回顾 GRPO 的目标。GRPO 通过在从旧策略 \(\pi_{\mathrm{old}}\) 针对每个问题 \(q\) 采样的一组响应 \(\{o_1, \cdots, o_G\}\) 上最大化以下目标，来优化策略模型 \(\pi_{\theta}\)：

 |  | 𝒥GRPO​(θ)=\displaystyle\mathcal{J}_{\mathrm{GRPO}}(\theta)=\kern 5.0pt | 𝔼q∼P(Q),{oi}i=1G∼πold(⋅|q)[1G∑i=1G1|oi|∑t=1|oi|\displaystyle\mathbb{E}_{q\sim P(Q),\{o_{i}\}_{i=1}^{G}\sim\pi_{\mathrm{old}}(\cdot|q)}\Bigg[\frac{1}{G}\sum_{i=1}^{G}\frac{1}{|o_{i}|}\sum_{t=1}^{|o_{i}|} |

 |  |  | min(ri,t(θ)A^i,t,clip(ri,t(θ),1−ε,1+ε)A^i,t)−β𝔻KL(πθ(oi,t)∥πref(oi,t))],\displaystyle\min\left(r_{i,t}(\theta)\hat{A}_{i,t},\text{clip}\left(r_{i,t}(\theta),1-\varepsilon,1+\varepsilon\right)\hat{A}_{i,t}\right)-\beta\mathbb{D}_{\mathrm{KL}}\left(\pi_{\theta}(o_{i,t})\,\middle\|\,\pi_{\mathrm{ref}}(o_{i,t})\right)\Bigg], |  | (5)

where

 |  | ri,t​(θ)=πθ​(oi,t|q,oi,<t)πold​(oi,t|q,oi,<t)r_{i,t}(\theta)=\frac{\pi_{\theta}(o_{i,t}|q,o_{i,<t})}{\pi_{\mathrm{old}}(o_{i,t}|q,o_{i,<t})} |  | (6)

is the importance sampling ratio between the current and old policy. ε\varepsilon and β\beta are hyper-parameters controlling the clipping range and KL penalty strength, respectively. A^i,t\hat{A}_{i,t} is the advantage of oi,to_{i,t} which is estimated by normalizing the outcome reward within each group. Specifically, a set of reward models are used to score an outcome reward RiR_{i} for each output oio_{i} in the group, yielding GG rewards 𝑹={R1,⋯,RG}\boldsymbol{R}=\{R_{1},\cdots,R_{G}\} respectively. The advantage of oi,to_{i,t} is calculated by subtracting the average reward of the group from the reward of output oio_{i}, i.e., A^i,t=Ri−mean​(𝑹)\hat{A}_{i,t}=R_{i}-\text{mean}(\boldsymbol{R}).

> **译**：是当前策略与旧策略之间的重要性采样比率。\(\varepsilon\) 和 \(\beta\) 分别是控制裁剪范围和 KL 惩罚强度的超参数。\(\hat{A}_{i,t}\) 是 \(o_{i,t}\) 的优势值，通过对每个群组内的结果奖励进行归一化来估计。具体而言，使用一组奖励模型对群组中的每个输出 \(o_i\) 评分得到结果奖励 \(R_i\)，从而分别产生 \(G\) 个奖励 \(\boldsymbol{R}=\{R_1, \cdots, R_G\}\)。\(o_{i,t}\) 的优势值通过用输出 \(o_i\) 的奖励减去该群组的平均奖励来计算，即 \(\hat{A}_{i,t} = R_i - \text{text}(\boldsymbol{R})\)（注：此处应为 \(\text{mean}(\boldsymbol{R})\)）。

In the following, we outline additional strategies that stabilize RL scaling, directly building on the GRPO algorithm.

> **译**：在下文中，我们在 GRPO 算法的基础上，概述了进一步稳定强化学习扩展的附加策略。

Unbiased KL Estimate

> **译**：无偏 KL 估计

Given oi,to_{i,t} is sampled from the old policy πold(⋅|q,oi,<t)\pi_{\mathrm{old}}(\cdot|q,o_{i,<t}), we correct the K3 estimator (Schulman, 2020) to obtain an unbiased KL estimate using the importance-sampling ratio between the current policy πθ\pi_{\theta} and the old policy πold\pi_{\mathrm{old}} .

> **译**：鉴于 \(o_{i,t}\) 是从旧策略 \(\pi_{\mathrm{old}}(\cdot|q, o_{i,<t})\) 中采样的，我们修正了 K3 估计器（Schulman，2020 年），利用当前策略 \(\pi_{\theta}\) 与旧策略 \(\pi_{\mathrm{old}}\) 之间的重要性采样比率来获得无偏的 KL 估计。

 |  | 𝔻KL​(πθ​(oi,t)∥πref​(oi,t))=πθ​(oi,t|q,oi,<t)πold​(oi,t|q,oi,<t)​(πref​(oi,t|q,oi,<t)πθ​(oi,t|q,oi,<t)−log⁡πref​(oi,t|q,oi,<t)πθ​(oi,t|q,oi,<t)−1).\mathbb{D}_{\mathrm{KL}}\left(\pi_{\theta}(o_{i,t})\,\middle\|\,\pi_{\mathrm{ref}}(o_{i,t})\right)=\frac{\pi_{\theta}(o_{i,t}|q,o_{i,<t})}{\pi_{\mathrm{old}}(o_{i,t}|q,o_{i,<t})}\left(\frac{\pi_{\mathrm{ref}}(o_{i,t}|q,o_{i,<t})}{\pi_{\theta}(o_{i,t}|q,o_{i,<t})}-\log\frac{\pi_{\mathrm{ref}}(o_{i,t}|q,o_{i,<t})}{\pi_{\theta}(o_{i,t}|q,o_{i,<t})}-1\right). |  | (7)

As a direct result of this adjustment, the gradient of this KL estimator becomes unbiased, which eliminates systematic estimation errors, thereby facilitating stable convergence. This contrasts sharply with the original K3 estimator, particularly when the sampled tokens have substantially lower probabilities under the current policy than the reference policy, i.e., πθ≪πref\pi_{\theta}\ll\pi_{\mathrm{ref}}. In such cases, the gradient of the K3 estimator assigns disproportionately large, unbounded weights to maximize the likelihood of these tokens, resulting in noisy gradient updates that accumulate to degrade sample quality in subsequent iterations and lead to unstable training dynamics. In practice, we find that different domains benefit from varying strengths of KL regularization. For certain domains, such as mathematics, applying a relatively weak KL penalty or even omitting it entirely can yield improved performance.

> **译**：作为这一调整的直接结果，该 KL 估计器的梯度变成了无偏的，从而消除了系统性估计误差，进而促进了稳定的收敛。这与原始的 K3 估计器形成了鲜明对比，特别是在当前策略下采样标记的概率远低于参考策略（即 \(\pi_{\theta} \ll \pi_{\ref}\)，注：此处原文为 \(\pi_{\text{ref}}\)）的情况下。在这种情况下，K3 估计器的梯度会赋予不成比例的、无界的大权重来最大化这些标记的概率，从而导致噪声梯度更新，这些更新会在后续迭代中累积，降低样本质量并导致不稳定的训练动态。在实践中，我们发现不同领域受益于不同强度的 KL 正则化。对于某些领域（如数学），应用相对较弱的 KL 惩罚甚至完全省略它，都可以带来更好的性能。

Off-Policy Sequence Masking

> **译**：异策略序列掩码（Off-Policy Sequence Masking）

To improve the efficiency of RL systems, we typically generate a large batch of rollout data, which is subsequently split into multiple mini-batches for several gradient update steps. This practice inherently introduces off-policy behavior. Additionally, inference frameworks used for efficient data generation are often highly optimized, which may differ in implementation details from training frameworks. Such training-inference inconsistency further exacerbates the degree of off-policyness. To stabilize training and improve tolerance for off-policy updates, we mask negative sequences that introduce significant policy divergence, as measured by the KL divergence between the data-sampling policy πold\pi_{\mathrm{old}} and the current policy πθ\pi_{\theta}. More specifically, we introduce a binary mask MM into the GRPO loss:

> **译**：为了提高强化学习系统的效率，我们通常会生成一大批 rollout 数据，随后将其拆分为多个小批量（mini-batches）用于数个梯度更新步骤。这种做法天然地引入了异策略（off-policy）行为。此外，用于高效数据生成的推理框架通常经过高度优化，其实现细节可能与训练框架有所不同。这种训练与推理的不一致性进一步加剧了异策略的程度。为了稳定训练并提高对异策略更新的容忍度，我们通过数据采样策略 \(\pi_{\mathrm{old}}\) 与当前策略 \(\pi_{\theta}\) 之间的 KL 散度来衡量，将引入显著策略分歧的负向序列进行掩码（mask）。更具体地说，我们在 GRPO 损失中引入了一个二元掩码 \(M\)：

 |  | 𝒥GRPO​(θ)=\displaystyle\mathcal{J}_{\mathrm{GRPO}}(\theta)=\kern 5.0pt | 𝔼q∼P(Q),{oi}i=1G∼πold(⋅|q)[1G∑i=1G1|oi|∑t=1|oi|\displaystyle\mathbb{E}_{q\sim P(Q),\{o_{i}\}_{i=1}^{G}\sim\pi_{\mathrm{old}}(\cdot|q)}\Bigg[\frac{1}{G}\sum_{i=1}^{G}\frac{1}{|o_{i}|}\sum_{t=1}^{|o_{i}|} |

 |  |  | min(ri,t(θ)A^i,t,clip(ri,t(θ),1−ε,1+ε)A^i,t)Mi,t−β𝔻KL(πθ(oi,t)∥πref(oi,t))],\displaystyle\min\left(r_{i,t}(\theta)\hat{A}_{i,t},\text{clip}\left(r_{i,t}(\theta),1-\varepsilon,1+\varepsilon\right)\hat{A}_{i,t}\right)M_{i,t}-\beta\mathbb{D}_{\mathrm{KL}}\left(\pi_{\theta}(o_{i,t})\,\middle\|\,\pi_{\mathrm{ref}}(o_{i,t})\right)\Bigg], |  | (8)

where

 |  | Mi,t={0A^i,t​<0,1|oi|​∑t=1|oi|log⁡πold​(oi,t|q,oi,<t)πθ​(oi,t|q,oi,<t)>​δ1otherwise,M_{i,t}=\begin{cases}0&{\hat{A}_{i,t}<0,\frac{1}{|o_{i}|}\sum_{t=1}^{|o_{i}|}\log\frac{\pi_{\mathrm{old}}(o_{i,t}|q,o_{i,<t})}{\pi_{\theta}(o_{i,t}|q,o_{i,<t})}>\delta}\\[4.30554pt] 1&{\text{otherwise},}\end{cases} |  | (9)

and δ\delta is a hyper-parameter that controls the threshold of policy divergence. Note that πold\pi_{\mathrm{old}} here denotes the sampling probability directly returned by the inference framework, thus the KL divergence between the old and current policy accounts for both sources of off-policyness mentioned above. It is also worth noting that we only mask sequences with negative advantages.

> **译**：且 \(\delta\) 是控制策略分歧阈值的超参数。请注意，这里的 \(\pi_{\mathrm{old}}\) 表示由推理框架直接返回的采样概率，因此旧策略与当前策略之间的 KL 散度考虑了上述两种来源的异策略性。同样值得注意的是，我们仅对具有负优势值的序列进行掩码。

Intuitively, the model benefits the most by learning from its own mistakes, whereas highly off-policy negative samples can be detrimental, potentially misleading or destabilizing the optimization process. We empirically observe that this Off-Policy Sequence Masking operation improves stability in certain training scenarios that would otherwise exhibit instability.

> **译**：直观地说，模型通过从自身的错误中学习获益最多，而高度异策略的负样本则可能有害，甚至会误导或破坏优化过程。我们从经验中观察到，这种异策略序列掩码操作提高了在其他情况下容易表现出不稳定的某些训练场景的稳定性。

Keep Routing

Mixture-of-Experts (MoE) models improve computational efficiency by activating only a subset of expert modules during inference. However, discrepancies between inference and training frameworks, compounded by policy updates, can result in inconsistent expert routing during inference and training even for identical inputs. Such inconsistency induces abrupt shifts in the active parameter subspace, which destabilizes optimization and exacerbates off-policy issues. To mitigate this, we preserve the expert routing paths used during sampling in the inference framework and enforce the same routing paths during training, ensuring that identical expert parameters are optimized. This Keep Routing operation was found crucial for RL training stability of MoE models, and has been adopted in our RL training pipeline since DeepSeek-V3-0324.

> **译**：保持路由（Keep Routing）

Keep Sampling Mask

> **译**：混合专家（MoE）模型通过在推理过程中仅激活一部分专家模块来提高计算效率。然而，推理框架与训练框架之间的差异，再加上策略更新，即使对于相同的输入，也可能导致推理和训练期间的专家路由不一致。这种不一致会导致活动参数子空间的突发性转变，从而破坏优化过程并加剧异策略问题。为了缓解这一问题，我们保留了推理框架在采样期间使用的专家路由路径，并在训练期间强制执行相同的路由路径，从而确保优化相同的专家参数。我们发现这种“保持路由”操作对于 MoE 模型强化学习训练的稳定性至关重要，并且自 DeepSeek-V3-0324 以来已被采用到我们的强化学习训练管线中。

Top-p and top-k sampling are widely used sampling strategies to enhance the quality of responses generated by LLMs. Employing these strategies in RL training is also advantageous, as it avoids sampling extremely low-probability tokens that would be used as optimization targets. While such truncation preserves sample quality, it introduces a mismatch between the action spaces of πold\pi_{\mathrm{old}} and πθ\pi_{\theta}, which violates the principles of importance sampling and destabilizes training. To address this, we preserve the truncation masks during sampling from πold\pi_{\mathrm{old}} and apply them to πθ\pi_{\theta} during training, ensuring both policies share identical action subspaces. Empirically, we find that combining top-p sampling with the Keep Sampling Mask strategy effectively preserves language consistency during RL training.

> **译**：保持采样掩码（Keep Sampling Mask）

### 3.2 Thinking in Tool-Use

#### 3.2.1 Thinking Context Management

DeepSeek-R1 has demonstrated that incorporating a thinking process can significantly enhance a model’s ability to solve complex problems. Building on this insight, we aim to integrate thinking capabilities into tool-calling scenarios.

> **译**：Top-p 和 top-k 采样是广泛使用的采样策略，可用于提高大语言模型生成响应的质量。在强化学习训练中采用这些策略同样是有益的，因为它可以避免采样那些会被用作优化目标的极低概率标记。虽然这种截断保留了样本质量，但它引入了 \(\pi_{\mathrm{old}}\) 与 \(\pi_{\theta}\) 动作空间之间的不匹配，这违背了重要性采样的原则并破坏了训练的稳定性。为了解决这个问题，我们在从 \(\pi_{\mathrm{old}}\) 采样时保留截断掩码，并在训练期间将其应用于 \(\pi_{\theta}\)，从而确保两个策略共享相同的动作子空间。从经验来看，我们发现将 top-p 采样与“保持采样掩码”策略相结合，能有效在强化学习训练期间保持语言一致性。

We observed that replicating DeepSeek-R1’s strategy—discarding reasoning content upon the arrival of the second round of messages—results in significant token inefficiency. This approach forces the model to redundantly re-reason through the entire problem for each subsequent tool call. To mitigate this, we developed a context management strictly tailored for tool-calling scenarios as shown in Fig 4:

> **译**：我们观察到，复制 DeepSeek-R1 的策略——在第二轮消息到来时丢弃推理内容——会导致严重的 Token 低效。这种方法迫使模型在每次后续的工具调用时，都冗余地对整个问题进行重新推理。为了缓解这一问题，我们针对工具调用场景开发了严格定制的上下文管理机制，如图 4 所示：

- •

Historical reasoning content is discarded only when a new user message is introduced to the conversation. If only tool-related messages (e.g., tool outputs) are appended, the reasoning content is retained throughout the interaction.

> **译**：历史推理内容仅在对话中引入新的用户消息时才会被丢弃。如果仅追加与工具相关的消息（例如工具输出），则推理内容将在整个交互过程中得以保留。

- •

When reasoning traces are removed, the history of tool calls and their results remains preserved in the context.

> **译**：当推理轨迹被移除时，工具调用及其结果的历史记录仍保留在上下文中。

Notably, certain agent frameworks, such as Roo Code or Terminus, simulate tool interactions via user messages. These frameworks may not fully benefit from our enhanced reasoning persistence due to the context management rules outlined above. Therefore, we recommend utilizing non-thinking models for optimal performance with such architectures.

> **译**：值得注意的是，某些智能体框架（如 Roo Code 或 Terminus）通过用户消息来模拟工具交互。由于上述上下文管理规则，这些框架可能无法完全受益于我们增强的推理持久化机制。因此，我们建议在使用此类架构时采用非思考模型以获得最佳性能。

Figure 4:  Thinking retention mechanism in tool-calling scenarios.

> **译**：图 4：工具调用场景中的思考保留机制。

#### 3.2.2 Cold-Start

Given the availability of reasoning data (non-agentic) and non-reasoning agentic data, a straightforward strategy for integrating these two capabilities is through carefully designed prompting. We posit that the model possesses sufficient ability to accurately follow explicit instructions, thereby enabling the seamless incorporation of tool execution within the reasoning process.

> **译**：鉴于推理数据（非智能体）和非推理智能体数据的可用性，将这两种能力整合的一个直接策略是通过精心设计的提示词。我们认为，模型具备足够的能力来准确遵循显式指令，从而能够在推理过程中无缝融入工具执行。

To demonstrate the operation of the cold-start mechanism, we selectively sample the training data as shown in Appendix Tables 8–8. It is important to note that distinct task prompts are associated with different system prompts. Tables 8–8 present an illustrative example corresponding to a competitive programming prompt. Table 8 presents an example of our reasoning data, which uses a system prompt to explicitly asks the model to do reasoning before the final answer and uses a special tag <think></think> to label the reasoning path. Table 8 shows the prompt of non-reasoning agentic data, where the system prompt contains the guidance of toolcall. Table 8 presents the system prompt we designed to instruct the model to incorporate multiple tool calls within its reasoning process.

> **译**：为了演示冷启动机制的操作，我们如附录表 8–8 所示有选择地对训练数据进行了采样。需要注意的是，不同的任务提示词与不同的系统提示词相关联。表 8–8 展示了与竞赛编程提示词相对应的说明性示例。表 8 展示了我们的推理数据示例，该示例使用系统提示词明确要求模型在给出最终答案之前进行推理，并使用特殊的标签 <think></think> 来标记推理路径。表 8 展示了非推理智能体数据的提示词，其中系统提示词包含对工具调用的引导。表 8 展示了我们设计的系统提示词，用于指导模型在其推理过程中结合多次工具调用。

In this manner, although the reasoning in tool-use patterns may lack robustness, the model is occasionally able to generate the desired trajectories, thereby providing a basis for subsequent reinforcement learning stages.

> **译**：通过这种方式，尽管工具使用模式中的推理可能缺乏鲁棒性，但模型偶尔能够生成所需的轨迹，从而为后续的强化学习阶段提供基础。

#### 3.2.3 Large-Scale Agentic Tasks

A diverse set of RL tasks is crucial for enhancing model robustness. For tasks such as search, code engineering, and code interpretation, we employ real-world tools, including actual web search APIs, coding tools, and Jupyter Notebooks. While these RL environments are real, the prompts employed are either extracted from Internet sources or synthetically generated, rather than obtained from actual user interactions. For other tasks, the environment and prompts are both synthetically constructed. The agent tasks we used are described in Table 1.

> **译**：多样化的强化学习（RL）任务对于增强模型鲁棒性至关重要。对于搜索、代码工程和代码解释等任务，我们采用真实世界的工具，包括实际的网络搜索 API、编码工具和 Jupyter Notebook。尽管这些 RL 环境是真实的，但所使用的提示词是从互联网来源提取的或合成生成的，而不是从实际用户交互中获得的。对于其他任务，环境和提示词都是合成构建的。我们使用的智能体任务如表 1 所示。

Table 1: The description of different agent tasks, including the number of tasks, environment type (real or synthesized), and prompt source (extracted or synthesized).

> **译**：表 1：不同智能体任务的描述，包括任务数量、环境类型（真实或合成）以及提示词来源（提取或合成）。

 |  | number of tasks | environment | prompt

 | code agent | 24667 | real | extracted

 | search agent | 50275 | real | synthesized

 | general agent | 4417 | synthesized | synthesized

 | code interpreter | 5908 | real | extracted

Search Agent

We employ a multi-agent pipeline based on DeepSeek-V3.2 to generate diverse, high-quality training data. We first sample informative long-tail entities across diverse domains from large-scale web corpora. A question-construction agent then explores each entity using search tools with configurable depth and breadth parameters, consolidating the discovered information into question-answer pairs. Multiple answer-generation agents with heterogeneous configurations (different checkpoints, system prompts, etc.) produce diverse candidate responses for each proposed QA pair. A verification agent with search capabilities validates all answers through multiple passes, retaining only samples where the ground-truth is correct and all candidates are verifiably incorrect. These data spans multiple languages, domains, and difficulty levels. To complement these verifiable samples and better reflect real-world usage, we also augment the dataset with filtered instances from our existing helpful RL datasets, for which the search tool provides measurable benefits. We then develop detailed evaluation rubrics across multiple quality dimensions and employ a generative reward model to score responses based on these rubrics. This hybrid approach enables optimization for both factual reliability and practical helpfulness.

> **译**：我们采用基于 DeepSeek-V3.2 的多智能体流水线来生成多样化、高质量的训练数据。我们首先从大规模网络语料库中跨多个领域采样信息丰富的长尾实体。随后，一个问题构建agent利用具有可配置深度和广度参数的搜索工具探索每个实体，并将发现的信息整合为问答对。具有异构配置（不同的检查点、系统提示词等）的多个答案生成agent为每个提出的问答对生成多样化的候选响应。一个具备搜索能力的验证agent通过多轮筛选验证所有答案，仅保留基础事实（ground-truth）正确且所有候选答案均可证实为错误的样本。这些数据跨越多种语言、领域和难度级别。为了补充这些可验证的样本并更好地反映真实世界的使用情况，我们还通过从现有的、搜索工具能带来可衡量收益的有用 RL 数据集中筛选出的实例来扩充数据集。接着，我们在多个质量维度上制定了详细的评估标准，并采用生成式奖励模型根据这些标准对响应进行打分。这种混合方法能够同时针对事实可靠性和实际有用性进行优化。

Code Agent

We constructed large-scale, executable environments for software issue resolution by mining millions of issue-Pull Request (PR) pairs from GitHub. This dataset was rigorously filtered using heuristic rules and LLM-based judgments to ensure high quality, requiring that each entry contain a reasonable issue description, a correlated gold patch, and a test patch for validation. An automated environment-setup agent, powered by DeepSeek-V3.2, was employed to build executable environments for these pairs. This agent handles package installation, dependency resolution, and test execution. Test results are output in the standard JUnit format, ensuring consistent parsing across programming languages and test frameworks. An environment is deemed successfully built only when applying the gold patch results in a non-zero count of false-to-positive (F2P) test cases (indicating the issue is fixed) and a zero count of pass-to-fail (P2F) test cases (indicating no regressions). Using this pipeline, we successfully built tens of thousands of reproducible issue resolution environments spanning multiple programming languages, including Python, Java, JavaScript, TypeScript, C, C++, Go, and PHP.

> **译**：我们通过从 GitHub 挖掘数百万个问题-Pull Request (PR) 对，构建了用于软件问题解决的大规模可执行环境。该数据集经过启发式规则和基于 LLM 的判断进行了严格过滤以确保高质量，要求每个条目包含合理的问题描述、相关的黄金补丁（gold patch）以及用于验证的测试补丁。我们采用由 DeepSeek-V3.2 驱动的自动化环境设置 agent，为这些配对构建可执行环境。该 agent 负责包安装、依赖项解析和测试执行。测试结果以标准 JUnit 格式输出，确保跨编程语言和测试框架的一致解析。只有当应用黄金补丁导致假转正（false-to-positive, F2P）测试用例数非零（表明问题已修复）且由正转负（pass-to-fail, P2F）测试用例数为零（表明无回归）时，环境才会被认为成功构建。通过该流水线，我们成功构建了数万个跨多种编程语言（包括 Python、Java、JavaScript、TypeScript、C、C++、Go 和 PHP）的可复现问题解决环境。

Code Interpreter Agent

> **译**：代码解释器智能体

We utilize Jupyter Notebook as a code interpreter to address complex reasoning tasks. To facilitate this, we curate a diverse set of problems spanning mathematics, logic, and data science, each requiring the model to leverage code execution capabilities to arrive at a solution.

> **译**：我们利用 Jupyter Notebook 作为代码解释器来解决复杂的推理任务。为了促进这一点，我们策划了一系列涵盖数学、逻辑和数据科学的多样化问题，每个问题都要求模型利用代码执行能力来得出解决方案。

General Agent

> **译**：通用智能体

To scale up agent environments and tasks in RL, we employ an automatic environment-synthesis agent that synthesizes 1,827 task-oriented environments. These tasks are hard to solve but easy to verify. The synthesis workflow primarily consists of environment and toolset construction, task synthesis, and solution generation. Specifically, the workflow proceeds as follows.

> **译**：为了在 RL 中扩展智能体环境和任务，我们采用了一个自动环境合成 agent，合成了 1,827 个面向任务的环境。这些任务求解困难但验证容易。合成工作流主要由环境和工具集构建、任务合成以及解决方案生成组成。具体而言，工作流按如下方式进行。

- 1.

Given a task category (e.g., planning a travel itinerary) and a sandbox equipped with a bash and a search tool, the agent first uses these tools to generate or retrieve relevant data from the Internet and store them in the sandbox database.

> **译**：给定一个任务类别（例如，规划旅游行程）和一个配备了 bash 和搜索工具的沙盒，agent 首先使用这些工具从互联网生成或检索相关数据，并将其存储在沙盒数据库中。

- 2.

The agent then synthesizes a set of task-specific tools, each implemented as a function.

> **译**：随后，agent 合成一组特定于任务的工具，每个工具都实现为一个函数。

- 3.

To create tasks that are both challenging and automatically verifiable, the agent initially proposes a simple task based on the current database, along with its solution and verification functions implemented in Python. The solution function is restricted to invoking tool functions or performing logical computations, and cannot call other functions or directly access the database, ensuring the task can only be solved through the tool interface. Additionally, the results produced by the solution function must be validated by the verification function. If the solution is not validated, the agent will modify the solution or verification functions until the solution’s output passes the verification. The agent then iteratively increases the difficulty of the task and updates the corresponding solution and verification functions. During this iterative process, if the current toolset is not sufficient to solve the task, the agent will augment the toolset.

> **译**：为了创建既具挑战性又可自动验证的任务，智能体首先基于当前数据库提出一个简单的任务，并附带用 Python 实现的解题函数与验证函数。解题函数仅限于调用工具函数或执行逻辑计算，不能调用其他函数或直接访问数据库，从而确保该任务只能通过工具接口来解决。此外，解题函数产生的结果必须经过验证函数的校验。若解题未通过验证，智能体会修改解题函数或验证函数，直到解题输出通过验证。随后，智能体以迭代方式提高任务难度，并更新相应的解题与验证函数。在此迭代过程中，如果当前的工具集不足以解决该任务，智能体将对工具集进行扩充。

Following this workflow, we obtain thousands of ⟨​environment,tools,task,verifier​⟩\textlangle\text{environment},\text{tools},\text{task},\text{verifier}\textrangle tuples. We then perform RL on this dataset using DeepSeek-V3.2 and retain only instances with non-zero pass@100, resulting in 1,827 environments and their corresponding tasks (4,417 in total). A synthetic trip-planning example is illustrated below. This example highlights that, while searching the large combinatorial space for a trip plan that satisfies all constraints is challenging, checking whether a given candidate solution satisfies these constraints is relatively straightforward.

> **译**：遵循这一工作流，我们获得了数千个 \(\langle\text{environment},\text{tools},\text{task},\text{verifier}\rangle\) 元组。接着，我们使用 DeepSeek-V3.2 在该数据集上进行强化学习（RL），并仅保留 pass@100 不为零的实例，从而得到 1,827 个环境及其对应的任务（总计 4,417 个）。下方展示了一个合成的行程规划示例。该示例表明，尽管在庞大的组合空间中搜索满足所有约束的行程计划极具挑战性，但检查给定的候选解是否满足这些约束则相对直接。

## 4 Evaluation

### 4.1 Main Results

We evaluate models on MMLU-Pro (Wang et al., 2024), GPQA Diamond (Rein et al., 2023), Human Last Exam (HLE) Text-only (Phan et al., 2025), LiveCodeBench (2024.08-2025.04), Codeforces, Aider-Polyglot, AIME 2025, HMMT Feb 2025, HMMT Nov 2025 (Balunović et al., 2025), IMOAnswerBench (Luong et al., 2025), Terminal Bench 2.0, SWE-Verified (OpenAI, 2024a), SWE Multilingual (Yang et al., 2025), BrowseComp (Wei et al., 2025), BrowseCompZh (Zhou et al., 2025), τ2\tau^{2}-bench (Barres et al., 2025), MCP-Universe (Luo et al., 2025), MCP-Mark (EvalSys, 2025), and Tool-Decathlon (Li et al., 2025). Tool-use benchmarks are evaluated using the standard function call format, wherein models are configured to thinking mode. For MCP-Universe (Luo et al., 2025) and MCP-Mark (EvalSys, 2025), we evaluate all models with our internal environment, because the search and playwright environment might be slightly different from the official setting. We set the temperature to 1.0, and the context window to 128K tokens. For math-related tasks such as AIME, HMMT, IMOAnswerBench, and HLE, we eval with the following template: "{question}\nPlease reason step by step, and put your final answer within \boxed{}." In the case of HLE, we additionally assessed DeepSeek-V3.2-Thinking using the official template, resulting in a score of 23.923.9.

> **译**：我们在以下数据集上对模型进行了评估：MMLU-Pro (Wang et al., 2024)、GPQA Diamond (Rein et al., 2023)、Human Last Exam (HLE) 纯文本版 (Phan et al., 2025)、LiveCodeBench (2024.08-2025.04)、Codeforces、Aider-Polyglot、AIME 2025、HMMT Feb 2025、HMMT Nov 2025 (Balunović et al., 2025)、IMOAnswerBench (Luong et al., 2025)、Terminal Bench 2.0、SWE-Verified (OpenAI, 2024a)、SWE Multilingual (Yang et al., 2025)、BrowseComp (Wei et al., 2025)、BrowseCompZh (Zhou et al., 2025)、\(\tau^{2}\)-bench (Barres et al., 2025)、MCP-Universe (Luo et al., 2025)、MCP-Mark (EvalSys, 2025) 以及 Tool-Decathlon (Li et al., 2025)。工具使用基准采用标准函数调用格式进行评估，其中模型被配置为思考模式。对于 MCP-Universe (Luo et al., 2025) 和 MCP-Mark (EvalSys, 2025)，由于搜索和 Playwright 环境可能与官方设置略有不同，我们使用内部环境评估了所有模型。我们将温度设为 1.0，上下文窗口设为 128K tokens。对于 AIME、HMMT、IMOAnswerBench 和 HLE 等数学相关任务，我们使用以下模板进行评估：“{question}\nPlease reason step by step, and put your final answer within \boxed{}。” 在 HLE 的情况下，我们还使用官方模板额外评估了 DeepSeek-V3.2-Thinking，得分为 23.9。

Table 2:  Comparison between DeepSeek-V3.2 and closed/open models. For open models, we just compare with models supports thinking in tooluse. Numbers in bold represent the best scores within each model class (open-source and closed-source). The τ2\tau^{2}-Bench result is computed by the average of each category. Regarding BrowseComp, the performance with the context management technique is noted with *.

> **译**：表 2：DeepSeek-V3.2 与闭源/开源模型的对比。对于开源模型，我们仅对比支持工具使用思考功能的模型。粗体数字表示各模型类别（开源与闭源）中的最佳得分。\(\tau^{2}\)-Bench 的结果由各类别得分取平均计算得出。关于 BrowseComp，带有上下文管理技术的性能用 * 标出。

 |  | Benchmark (Metric) | Claude-4.5- | GPT-5 | Gemini-3.0 | Kimi-K2 | MiniMax | DeepSeek-V3.2

 |  | Sonnet | High | Pro | Thinking | M2 | Thinking

 | English | MMLU-Pro (EM) | 88.2 | 87.5 | 90.1 | 84.6 | 82.0 | 85.0

 | GPQA Diamond (Pass@1) | 83.4 | 85.7 | 91.9 | 84.5 | 77.7 | 82.4

 | HLE (Pass@1) | 13.7 | 26.3 | 37.7 | 23.9 | 12.5 | 25.1

 | Code | LiveCodeBench (Pass@1-COT) | 64.0 | 84.5 | 90.7 | 82.6 | 83.0 | 83.3

 | Codeforces (Rating) | 1480 | 2537 | 2708 | - | - | 2386

 | Math | AIME 2025 (Pass@1) | 87.0 | 94.6 | 95.0 | 94.5 | 78.3 | 93.1

 | HMMT Feb 2025 (Pass@1) | 79.2 | 88.3 | 97.5 | 89.4 | - | 92.5

 | HMMT Nov 2025 (Pass@1) | 81.7 | 89.2 | 93.3 | 89.2 | - | 90.2

 | IMOAnswerBench (Pass@1) | - | 76.0 | 83.3 | 78.6 | - | 78.3

 | Code Agent | Terminal Bench 2.0 (Acc) | 42.8 | 35.2 | 54.2 | 35.7 | 30.0 | 46.4

 | SWE Verified (Resolved) | 77.2 | 74.9 | 76.2 | 71.3 | 69.4 | 73.1

 | SWE Multilingual (Resolved) | 68.0 | 55.3 | - | 61.1 | 56.5 | 70.2

 | Search Agent | BrowseComp (Pass@1) | 24.1 | 54.9 | - | -/60.2* | 44.0 | 51.4/67.6*

 | BrowseCompZh (Pass@1) | 42.4 | 63.0 | - | 62.3 | 48.5 | 65.0

 | HLE (Pass@1) | 32.0 | 35.2 | 45.8 | 44.9 | 31.8 | 40.8

 | ToolUse | τ2\tau^{2}-Bench(Pass@1) | 84.7 | 80.2 | 85.4 | 74.3 | 76.9 | 80.3

 | MCP-Universe (Success Rate) | 46.5 | 47.9 | 50.7 | 35.6 | 29.4 | 45.9

 | MCP-Mark (Pass@1) | 33.3 | 50.9 | 43.1 | 20.4 | 24.4 | 38.0

 | Tool-Decathlon (Pass@1) | 38.6 | 29.0 | 36.4 | 17.6 | 16.0 | 35.2

DeepSeek-V3.2 achieves similar performance with GPT-5-high on reasoning tasks, but is slightly worse than Gemini-3.0-Pro. Compared to K2-Thinking, DeepSeek-V3.2 achieves comparable scores with substantially fewer output tokens, as shown in Table 3. These performance gains can be attributed to the increased computational resources allocated to RL training. Over recent months, we have observed consistent performance improvements correlating with extended RL training budget, which already exceeds 10% of the pre-training cost. We hypothesize that reasoning capabilities could be further enhanced with additional computational budget allocation. Notably, the performance of DeepSeek-V3.2 presented herein is constrained by a length constraint reward model; upon removal of the restriction, we observe further improvement in model performance, as detailed in Section 4.2.

> **译**：DeepSeek-V3.2 在推理任务上取得了与 GPT-5-high 相似的性能，但略逊于 Gemini-3.0-Pro。如表 3 所示，与 K2-Thinking 相比，DeepSeek-V3.2 以显著更少的输出 token 实现了相当的得分。这些性能提升归因于分配给强化学习训练的计算资源增加。在过去几个月中，我们观察到性能的持续提升与延长的强化学习训练预算（目前已超过预训练成本的 10%）呈正相关。我们假设，通过分配更多的计算预算，推理能力可以进一步增强。值得注意的是，此处展示的 DeepSeek-V3.2 的性能受到长度约束奖励模型的限制；正如 4.2 节所述，在移除该限制后，我们观察到模型性能得到了进一步提升。

In code agent evaluations, DeepSeek-V3.2 significantly outperforms open-source LLMs on both SWE-bench Verified and Terminal Bench 2.0, demonstrating its potential within real-world coding workflows. Regarding Terminal Bench 2.0, as previously noted, our context management strategy for the ’thinking mode’ is currently incompatible with Terminus; consequently, the reported score of 46.4 was achieved using the Claude Code framework. We also evaluated DeepSeek-V3.2 with Terminus in non-thinking mode, yielding a score of 39.3. For SWE-bench Verified, the primary score was obtained using our internal framework. Robustness tests across other settings—including the Claude Code and RooCode frameworks, as well as non-thinking mode—produced consistent results, ranging from 72 to 74.

> **译**：在代码智能体评估中，DeepSeek-V3.2 在 SWE-bench Verified 和 Terminal Bench 2.0 上均显著优于开源 LLM，展示了其在实际编程工作流中的潜力。关于 Terminal Bench 2.0，如前所述，我们针对“思考模式”的上下文管理策略当前与 Terminus 不兼容；因此，所报告的 46.4 分是在 Claude Code 框架下取得的。我们还使用非思考模式下的 Terminus 对 DeepSeek-V3.2 进行了评估，得分为 39.3。对于 SWE-bench Verified，主要得分是通过我们的内部框架获得的。在其他设置（包括 Claude Code 和 RooCode 框架以及非思考模式）下的鲁棒性测试产生了相似的结果，介于 72 到 74 之间。

For the search agent evaluation, we assess our models using a standard commercial search API. Since DeepSeek-V3.2 supports a maximum context length of only 128K, approximately 20%+ of the test cases exceed this limit. To address this, we employ a context management method to derive the final score. For reference, the score is 51.4 without context management. Further details are provided in Section 4.4.

> **译**：对于搜索智能体评估，我们使用标准的商业搜索 API 来评估模型。由于 DeepSeek-V3.2 仅支持最高 128K 的上下文长度，大约 20%+ 的测试用例超过了此限制。为了解决这个问题，我们采用了一种上下文管理方法来得出最终得分。作为参考，在没有上下文管理的情况下得分为 51.4。更多详情请参见 4.4 节。

On tool-use benchmarks, DeepSeek-V3.2 substantially narrows the performance gap between open-source and closed-source LLMs, though it remains below frontier models. For τ2\tau^{2}-bench, we employ the model itself as the user agent, achieving final category scores of 63.8 (Airline), 81.1 (Retail), and 96.2 (Telecom). For the MCP benchmarks, we employ the function calling format and place tool outputs within messages designated with the ’tool’ role, rather than the ’user’ role. During our testing, we observed that DeepSeek-V3.2 frequently engages in redundant self-verification, generating excessively long trajectories. This tendency often causes the context length to exceed the 128K limit, particularly in tasks such as MCP-Mark GitHub and Playwright evaluation. Consequently, this phenomenon hinders the final performance of DeepSeek-V3.2. However, integrating context management strategies can further enhance performance. We identify this as a direction for future work and a practical consideration for users. Even if DeepSeek-V3.2 suffers from the issue, it still significantly outperforms existing open models. Notably, since the environments and toolsets employed in these benchmarks were not encountered during RL training, the observed improvements demonstrate DeepSeek-V3.2’s capacity to generalize its reasoning strategies to out-of-domain agentic scenarios. The evaluation of non-thinking model in the agent scenario is shown in Appendix Table 9.

> **译**：在工具使用基准测试中，DeepSeek-V3.2 大幅缩小了开源 LLM 与闭源 LLM 之间的性能差距，尽管它仍落后于前沿模型。对于 \(\tau^{2}\)-bench，我们采用模型自身作为用户智能体，最终各类别得分分别为 63.8（航空）、81.1（零售）和 96.2（电信）。对于 MCP 基准测试，我们采用函数调用格式，并将工具输出置于指定为 ‘tool’ 角色的消息中，而非 ‘user’ 角色。在测试过程中，我们观察到 DeepSeek-V3.2 经常进行冗余的自我验证，从而生成过长的轨迹。这种倾向往往会导致上下文长度超出 128K 限制，特别是在 MCP-Mark GitHub 和 Playwright 评估等任务中。因此，这一现象阻碍了 DeepSeek-V3.2 的最终性能。不过，整合上下文管理策略可以进一步提升性能。我们将此确定为未来工作的方向以及用户的实际考量。即使 DeepSeek-V3.2 存在该问题，它仍然显著优于现有的开源模型。值得注意的是，由于这些基准测试中采用的环境和工具集在强化学习训练中未曾遇到，所观察到的性能提升证明了 DeepSeek-V3.2 将其推理策略泛化到域外智能体场景的能力。智能体场景下非思考模型的评估见附录表 9。

### 4.2 Results of DeepSeek-V3.2-Speciale

Table 3:  Benchmark performance and efficiency of reasoning models. For each benchmark, cells show accuracy and output token count (in thousands). The highest accuracy per benchmark is in bold; the second-highest is underlined.

> **译**：表 3：推理模型的基准性能与效率。对于每个基准测试，单元格展示了准确率与输出 token 数量（以千计）。每个基准测试中最高的准确率加粗显示，第二高的准确率加下划线。

 | Benchmark | GPT-5 | Gemini-3.0 | Kimi-K2 | DeepSeek-V3.2 | DeepSeek-V3.2

 | High | Pro | Thinking | Thinking | Speciale

 | AIME 2025 (Pass@1) | 94.6 (13k) | 95.0 (15k) | 94.5 (24k) | 93.1 (16k) | 96.0 (23k)

 | HMMT Feb 2025 (Pass@1) | 88.3 (16k) | 97.5 (16k) | 89.4 (31k) | 92.5 (19k) | 99.2 (27k)

 | HMMT Nov 2025 (Pass@1) | 89.2 (20k) | 93.3 (15k) | 89.2 (29k) | 90.2 (18k) | 94.4 (25k)

 | IMOAnswerBench (Pass@1) | 76.0 (31k) | 83.3 (18k) | 78.6 (37k) | 78.3 (27k) | 84.5 (45k)

 | LiveCodeBench (Pass@1-COT) | 84.5 (13k) | 90.7 (13k) | 82.6 (29k) | 83.3 (16k) | 88.7 (27k)

 | CodeForces (Rating) | 2537 (29k) | 2708 (22k) | - | 2386 (42k) | 2701 (77k)

 | GPQA Diamond (Pass@1) | 85.7 (8k) | 91.9 (8k) | 84.5 (12k) | 82.4 (7k) | 85.7 (16k)

 | HLE (Pass@1) | 26.3 (15k) | 37.7 (15k) | 23.9 (24k) | 25.1 (21k) | 30.6 (35k)

Table 3 demonstrates that DeepSeek-V3.2-Speciale achieves superior performance by leveraging increased reasoning tokens, surpassing the state-of-the-art Gemini-3.0-Pro across multiple benchmarks. Remarkably, as shown in Table 4, this general-purpose model attains gold-medal level performance in the 2025 International Olympiad in Informatics (IOI) and the ICPC World Finals (ICPC WF) without targeted training. Furthermore, by incorporating techniques from Shao et al. (2025), the model excels in complex proof tasks, reaching gold-medal thresholds in the 2025 International Mathematical Olympiad (IMO) and China Mathematical Olympiad (CMO)555 We evaluated the English version of CMO 2025. The IMO 2025 and CMO 2025 problems, together with the inference code, can be found at: https://github.com/deepseek-ai/DeepSeek-Math-V2.. Detailed evaluation protocols are provided in Appendix D.

> **译**：表 3 表明，DeepSeek-V3.2-Speciale 通过利用增加的推理 token 实现了卓越的性能，在多个基准测试中超越了最先进的 Gemini-3.0-Pro。值得注意的是，如表 4 所示，该通用模型在未经针对性训练的情况下，在 2025 年国际信息学奥林匹克竞赛（IOI）和 ICPC 世界总决赛（ICPC WF）中获得了金牌水平的成绩。此外，通过结合 Shao 等人（2025）的技术，该模型在复杂的证明任务中表现出色，达到了 2025 年国际数学奥林匹克竞赛（IMO）和中国数学奥林匹克（CMO）的金牌阈值。555 我们评估了 CMO 2025 的英文版。IMO 2025 和 CMO 2025 的题目以及推理代码可在以下网址找到：https://github.com/deepseek-ai/DeepSeek-Math-V2。附录 D 中提供了详细的评估协议。

However, the token efficiency of DeepSeek-V3.2-Speciale remains significantly inferior to that of Gemini-3.0-Pro. To mitigate deployment costs and latency, we imposed stricter token constraints during the training of the official DeepSeek-V3.2, aiming to optimize the trade-off between performance and cost. We believe that token efficiency remains a critical area for future investigation.

> **译**：然而，DeepSeek-V3.2-Speciale 的 token 效率仍然明显低于 Gemini-3.0-Pro。为了降低部署成本和延迟，我们在官方 DeepSeek-V3.2 的训练过程中施加了更严格的 token 限制，旨在优化性能和成本之间的权衡。我们认为，token 效率仍然是未来研究的一个关键领域。

Table 4: Performance of DeepSeek-V3.2-Speciale in top-tier mathematics and coding competitions. For ICPC WF 2025, we report the number of submissions for each successfully solved problem. DeepSeek-V3.2-Speciale ranked 2nd in ICPC WF 2025 and 10th in IOI 2025.

> **译**：表 4：DeepSeek-V3.2-Speciale 在顶级数学和编程竞赛中的表现。对于 ICPC WF 2025，我们报告了每个成功解决的问题的提交次数。DeepSeek-V3.2-Speciale 在 ICPC WF 2025 中排名第 2，在 IOI 2025 中排名第 10。

 | Competition | P1 | P2 | P3 | P4 | P5 | P6 | Overall | Medal

 | IMO 2025 | 7 | 7 | 7 | 7 | 7 | 0 | 35/42 | Gold

 | CMO 2025 | 18 | 18 | 9 | 21 | 18 | 18 | 102/126 | Gold

 | IOI 2025 | 100 | 82 | 72 | 100 | 55 | 83 | 492/600 | Gold

 | Competition | A | B | C | D | E | F | G | H | I | J | K | L | Overall | Medal

 | ICPC WF 2025 | 3 | - | 1 | 1 | 2 | 2 | - | 1 | 1 | 1 | 1 | 1 | 10/12 | Gold

### 4.3 Synthesis Agentic Tasks

In this section, we perform ablation experiments to study the effect of synthetic agentic tasks. We focus on two questions. First, are synthetic tasks sufficiently challenging for reinforcement learning? Second, how well do these synthetic tasks generalize, i.e., can they transfer to different downstream tasks or real-world environments?

> **译**：在本节中，我们进行消融实验来研究合成智能体任务的效果。我们重点关注两个问题。首先，合成任务对强化学习而言是否具有足够的挑战性？其次，这些合成任务的泛化能力如何，即它们能否迁移到不同的下游任务或真实世界环境中？

To address the first question, we randomly sample 50 instances from the general synthesized agentic tasks and evaluate both the model used for synthesis and frontier closed-source LLMs. As shown in Table 5, DeepSeek-V3.2-Exp attains an accuracy of only 12%, while frontier closed-source models achieve at most 62%. These results indicate that the synthetic data include agentic tasks that are challenging for both DeepSeek-V3.2-Exp and frontier closed-source models.

> **译**：为了回答第一个问题，我们从通用的合成智能体任务中随机抽样了 50 个实例，并对用于合成的模型以及前沿闭源 LLM 进行了评估。如表 5 所示，DeepSeek-V3.2-Exp 的准确率仅为 12%，而前沿闭源模型的准确率最高可达 62%。这些结果表明，合成数据包含对 DeepSeek-V3.2-Exp 和前沿闭源模型都具有挑战性的智能体任务。

Table 5:  Accuracy of general synthesized tasks on different models.

> **译**：表 5：通用合成任务在不同模型上的准确率。

 | Pass@K | DeepSeek-v3.2-Exp | Sonnet-4.5 | Gemini-3.0 Pro | GPT-5-Thinking

 | 1 | 12% | 34% | 51% | 62%

 | 2 | 18% | 47% | 65% | 75%

 | 4 | 26% | 62% | 74% | 82%

To investigate whether RL on synthetic data can generalize to different tasks or real-world environments, we apply RL to the SFT checkpoint of DeepSeek-V3.2 (denoted DeepSeek-V3.2-SFT). To exclude the effects of long CoT and other RL data, we conduct RL only on synthetic agentic tasks in non-thinking mode. We then compare the model with DeepSeek-V3.2-SFT and DeepSeek-V3.2-Exp, where DeepSeek-V3.2-Exp is trained with RL only in search and code environments. As shown in Figure 5, large-scale RL on synthetic data yields substantial improvements over DeepSeek-V3.2-SFT on Tau2Bench, MCP-Mark, and MCP-Universe benchmarks. In contrast, restricting RL to code and search scenarios does not improve performance on these benchmarks, further highlighting the potential of synthetic data.

> **译**：为了研究在合成数据上进行强化学习是否能泛化到不同的任务或真实世界环境中，我们将强化学习应用于 DeepSeek-V3.2 的 SFT 检查点（记为 DeepSeek-V3.2-SFT）。为了排除长思维链（CoT）和其他强化学习数据的影响，我们仅在非思考模式下的合成智能体任务上进行强化学习。然后，我们将该模型与 DeepSeek-V3.2-SFT 和 DeepSeek-V3.2-Exp 进行比较，其中 DeepSeek-V3.2-Exp 仅在搜索和代码环境中通过强化学习进行训练。如图 5 所示，在合成数据上进行大规模强化学习在 Tau2Bench、MCP-Mark 和 MCP-Universe 基准测试中比 DeepSeek-V3.2-SFT 带来了显著的性能提升。相比之下，将强化学习限制在代码和搜索场景中并不能提高这些基准测试的性能，这进一步突显了合成数据的潜力。

Figure 5:  RL training of DeepSeek-V3.2-SFT using exclusively synthetic general agent data.

> **译**：图 5：专使用合成通用智能体数据对 DeepSeek-V3.2-SFT 进行强化学习训练。

### 4.4 Context Management of Search Agent

Figure 6:  Accuracy of Browsecomp with different test-time compute expansion strategies.

> **译**：图 6：采用不同测试时计算扩展策略的 Browsecomp 准确率。

Even with extended context windows such as 128k, agentic workflows, particularly in search-based scenarios, frequently encounter maximum length limitations that prematurely truncate the reasoning process. This bottleneck inhibits the full realization of test-time compute potential. To address this, we introduce context management employing simple strategies to extend token budgets at test time， when the token usage exceeds 80% of the context window length. These strategies include (1) Summary, which summarizes the overflowed trajectory and re-initiates the rollout; (2) Discard-75%, which discards the first 75% tool call history in the trajectory to free up spaces; (3) Discard-all, which resets the context by discarding all previous tool call history (similar to the new context tool (Anthropic, 2025b)). For comparison, we also implement a parallel scaling baseline, Parallel-fewest-step, which samples N independent trajectories and selects the trajectory with the fewest steps.

> **译**：即使在 128k 等扩展上下文窗口下，智能体工作流（特别是在基于搜索的场景中）也经常遇到最大长度限制，从而导致推理过程过早截断。这种瓶颈阻碍了测试时计算潜力的充分发挥。为了解决这个问题，当 token 使用量超过上下文窗口长度的 80% 时，我们引入了在测试时利用简单策略来扩展 token 预算的上下文管理方法。这些策略包括：（1）摘要（Summary），即对溢出的轨迹进行总结并重新初始化 rollout；（2）丢弃 75%（Discard-75%），即丢弃轨迹中前 75% 的工具调用历史以释放空间；（3）全部丢弃（Discard-all），即通过丢弃所有先前的工具调用历史来重置上下文（类似于新上下文工具（Anthropic, 2025b））。为了进行比较，我们还实现了一个并行扩展基线 Parallel-fewest-step，它采样 N 条独立的轨迹并选择步数最少的那条轨迹。

We evaluate these strategies on the BrowseComp benchmark (Wei et al., 2025). As illustrated in Figure 6, under varying compute budgets, context management leads to significant performance gains by allowing the model to scale up test-time compute, providing more space to perform additional execution steps. For example, Summary extends the average steps to 364, achieving a performance improvement of up to 60.2. However, its overall efficiency is relatively low. Despite its simplicity, Discard-all performs well in both efficiency and scalability, achieving a score of 67.6, comparable to parallel scaling while using significantly fewer steps.

> **译**：我们在 BrowseComp 基准测试（Wei 等人，2025）上评估了这些策略。如图 6 所示，在不同的计算预算下，上下文管理通过允许模型扩展测试时计算并提供更多的空间来执行额外的执行步骤，从而带来了显著的性能提升。例如，摘要策略将平均步数扩展到 364 步，实现了高达 60.2 的性能提升。然而，其总体效率相对较低。尽管非常简单，但全部丢弃策略在效率和可扩展性方面表现良好，得分为 67.6，在使用的步数显著减少的同时，可媲美并行扩展。

In summary, test-time compute can be scaled either serially through context management or in parallel, both effectively extending the model’s problem-solving capacity. However, different strategies exhibit varying efficiency and scalability. Thus, it is crucial to account for actual compute costs when benchmarking model performance. Meanwhile, finding the optimal combination of serial and parallel scaling to maximize both efficiency and scalability remains a crucial direction for future work.

> **译**：综上所述，测试时计算可以通过上下文管理进行串行扩展，也可以并行扩展，两者都能有效地扩展模型的问题解决能力。然而，不同的策略表现出不同的效率和可扩展性。因此，在对模型性能进行基准测试时，必须考虑实际的计算成本。同时，找到串行和并行扩展的最佳组合以最大化效率和可扩展性，仍然是未来工作的一个关键方向。

## 5 Conclusion, Limitation, and Future Work

In this work, we introduced DeepSeek-V3.2, a framework that effectively bridges the gap between computational efficiency and advanced reasoning capabilities. Using DSA, we addressed critical computation complexity without sacrificing long-context performance. By increasing computational budget, DeepSeek-V3.2 achieves comparable performance with GPT-5 on reasoning benchmarks. Finally, the integration of our large-scale agentic task synthesis pipeline significantly enhances tool-use proficiency, unlocking new possibilities for robust and generalizable AI agents with open LLM. Furthermore, our high-compute variant, DeepSeek-V3.2-Speciale, validated by gold-medal achievements in the IMO and IOI, sets a milestone for open LLMs.

> **译**：在这项工作中，我们推出了 DeepSeek-V3.2，这是一个有效弥合计算效率与先进推理能力之间差距的框架。通过使用 DSA，我们在不牺牲长上下文性能的情况下解决了关键的计算复杂度问题。通过增加计算预算，DeepSeek-V3.2 在推理基准测试中取得了与 GPT-5 相当的性能。最后，我们的大规模智能体任务合成流水线的集成显着增强了工具使用熟练度，为开源 LLM 释放了具备强大泛化能力的 AI 智能体的新可能。此外，我们的高计算变体 DeepSeek-V3.2-Speciale 经 IMO 和 IOI 金牌成绩验证，为开源 LLM 树立了里程碑。

Despite these achievements, we acknowledge certain limitations when compared to frontier closed-source models such as Gemini-3.0-Pro. First, due to fewer total training FLOPs, the breadth of world knowledge in DeepSeek-V3.2 still lags behind that of leading proprietary models. We plan to address this knowledge gap in future iterations by scaling up the pre-training compute. Second, token efficiency remains a challenge; DeepSeek-V3.2 typically requires longer generation trajectories (i.e., more tokens) to match the output quality of models like Gemini-3.0-Pro. Future work will focus on optimizing the intelligence density of the model’s reasoning chains to improve efficiency. Third, solving complex tasks is still inferior to frontier models, motivating us to further refine our foundation model and post-training recipe.

> **译**：尽管取得了这些成就，我们承认与 Gemini-3.0-Pro 等前沿闭源模型相比仍存在某些局限性。首先，由于总训练 FLOPs 较少，DeepSeek-V3.2 中的世界知识广度仍落后于领先的专有模型。我们计划在未来的迭代中通过扩大预训练计算来解决这一知识差距。其次，token 效率仍然是一个挑战；DeepSeek-V3.2 通常需要更长的生成轨迹（即更多的 token）来匹配 Gemini-3.0-Pro 等模型的输出质量。未来的工作将侧重于优化模型推理链的情报密度，以提高效率。第三，解决复杂任务的能力仍逊于前沿模型，这促使我们进一步完善基础模型和后训练配方。

## References

- Anthropic (2025a)AnthropicIntroducing claude sonnet 4.5. External Links: LinkCited by: §1.
- Anthropic (2025b)AnthropicSystem card: claude opus 4.5. External Links: LinkCited by: §4.4.
- Balunović et al. (2025)M. Balunović, J. Dekoninck, I. Petrov, N. Jovanović, and M. VechevMathArena: evaluating llms on uncontaminated math competitions. Proceedings of the Neural Information Processing Systems Track on Datasets and Benchmark. Cited by: §4.1.
- Barres et al. (2025)V. Barres, H. Dong, S. Ray, X. Si, and K. Narasimhanτ2\tau^{2}-Bench: evaluating conversational agents in a dual-control environment. External Links: 2506.07982, LinkCited by: §4.1.
- DeepMind (2025a)G. DeepMindGemini 3 pro model card. External Links: LinkCited by: §1.
- DeepMind (2025b)DeepMindGemini 2.5: pushing the frontier with advanced reasoning, multimodality, long context, and next generation agentic capabilities. arXiv preprint arXiv:2507.06261. Cited by: §1.
- DeepSeek-AI (2024a)DeepSeek-AIDeepSeek-v2: A strong, economical, and efficient mixture-of-experts language model. CoRRabs/2405.04434. External Links: Link, DocumentCited by: §2.1.
- DeepSeek-AI (2024b)DeepSeek-AIDeepSeek-v3 technical report. External Links: 2412.19437, LinkCited by: §1.
- DeepSeek-AI (2025)DeepSeek-AIDeepSeek-r1 incentivizes reasoning in llms through reinforcement learning. Nature645 (8081), pp. 633–638. Cited by: §1, §3.
- EvalSys (2025)EvalSysMCPMark leaderboard. External Links: LinkCited by: §1, §1, §4.1.
- Li et al. (2025)J. Li, W. Zhao, J. Zhao, W. Zeng, H. Wu, X. Wang, R. Ge, Y. Cao, Y. Huang, W. Liu, et al.The tool decathlon: benchmarking language agents for diverse, realistic, and long-horizon task execution. arXiv preprint arXiv:2510.25726. Cited by: §1, §1, §4.1.
- Luo et al. (2025)Z. Luo, Z. Shen, W. Yang, Z. Zhao, P. Jwalapuram, A. Saha, D. Sahoo, S. Savarese, C. Xiong, and J. LiMcp-universe: benchmarking large language models with real-world model context protocol servers. arXiv preprint arXiv:2508.14704. Cited by: §1, §1, §4.1.
- Luong et al. (2025)T. Luong, D. Hwang, H. H. Nguyen, G. Ghiasi, Y. Chervonyi, I. Seo, J. Kim, G. Bingham, J. Lee, S. Mishra, A. Zhai, C. H. Hu, H. Michalewski, J. Kim, J. Ahn, J. Bae, X. Song, T. H. Trinh, Q. V. Le, and J. JungTowards robust mathematical reasoning. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, External Links: LinkCited by: §4.1.
- MiniMax (2025)MiniMaxHttps://www.minimax.io/news/minimax-m2. External Links: LinkCited by: §1.
- MoonShot (2025)MoonShotIntroducing kimi k2 thinking. External Links: LinkCited by: §1.
- OpenAI (2024a)OpenAIIntroducing SWE-bench verified we’re releasing a human-validated subset of swe-bench that more. External Links: LinkCited by: §4.1.
- OpenAI (2024b)OpenAILearning to reason with llms. External Links: LinkCited by: §1.
- OpenAI (2025)OpenAIIntroducing gpt-5. External Links: LinkCited by: §1.
- Phan et al. (2025)L. Phan, A. Gatti, Z. Han, N. Li, J. Hu, H. Zhang, C. B. C. Zhang, M. Shaaban, J. Ling, S. Shi, et al.Humanity’s last exam. arXiv preprint arXiv:2501.14249. Cited by: §4.1.
- Qwen (2025)QwenQwen3 technical report. External Links: 2505.09388, LinkCited by: §1.
- Rein et al. (2023)D. Rein, B. L. Hou, A. C. Stickland, J. Petty, R. Y. Pang, J. Dirani, J. Michael, and S. R. BowmanGPQA: a graduate-level google-proof q&a benchmark. arXiv preprint arXiv:2311.12022. Cited by: §4.1.
- Schulman (2020)J. SchulmanApproximating KL divergence. External Links: LinkCited by: §3.1.
- Shao et al. (2025)Z. Shao, Y. Luo, C. Lu, Z.Z. Ren, J. Hu, T. Ye, Z. Gou, S. Ma, and X. ZhangDeepSeekMath-v2: towards self-verifiable mathematical reasoning. Cited by: Appendix D, §3, §4.2.
- Shao et al. (2024)Z. Shao, P. Wang, Q. Zhu, R. Xu, J. Song, M. Zhang, Y. K. Li, Y. Wu, and D. GuoDeepSeekMath: pushing the limits of mathematical reasoning in open language models. CoRRabs/2402.03300. External Links: Link, DocumentCited by: §3.
- Shazeer (2019)N. ShazeerFast transformer decoding: one write-head is all you need. CoRRabs/1911.02150. External Links: LinkCited by: §2.1.
- Vaswani et al. (2017)A. Vaswani, N. Shazeer, N. Parmar, J. Uszkoreit, L. Jones, A. N. Gomez, L. Kaiser, and I. PolosukhinAttention is all you need. pp. 5998–6008. External Links: LinkCited by: §1.
- Wang et al. (2024)Y. Wang, X. Ma, G. Zhang, Y. Ni, A. Chandra, S. Guo, W. Ren, A. Arulraj, X. He, Z. Jiang, T. Li, M. Ku, K. Wang, A. Zhuang, R. Fan, X. Yue, and W. ChenMMLU-pro: A more robust and challenging multi-task language understanding benchmark. CoRRabs/2406.01574. External Links: LinkCited by: §4.1.
- Wei et al. (2025)J. Wei, Z. Sun, S. Papay, S. McKinney, J. Han, I. Fulford, H. W. Chung, A. T. Passos, W. Fedus, and A. GlaeseBrowsecomp: a simple yet challenging benchmark for browsing agents. arXiv preprint arXiv:2504.12516. Cited by: §4.1, §4.4.
- Yang et al. (2025)J. Yang, K. Lieret, C. E. Jimenez, A. Wettig, K. Khandpur, Y. Zhang, B. Hui, O. Press, L. Schmidt, and D. YangSWE-smith: scaling data for software engineering agents. External Links: 2504.21798, LinkCited by: §4.1.
- Yuan et al. (2025)J. Yuan, H. Gao, D. Dai, J. Luo, L. Zhao, Z. Zhang, Z. Xie, Y. Wei, L. Wang, Z. Xiao, Y. Wang, C. Ruan, M. Zhang, W. Liang, and W. ZengNative sparse attention: hardware-aligned and natively trainable sparse attention. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), ACL 2025, W. Che, J. Nabende, E. Shutova, and M. T. Pilehvar (Eds.), pp. 23078–23097. External Links: LinkCited by: §2.1.
- ZhiPu-AI (2025)ZhiPu-AIGlm-4.5: agentic, reasoning, and coding (arc) foundation models. arXiv preprint arXiv:2508.06471. Cited by: §1.
- Zhou et al. (2025)P. Zhou, B. Leon, X. Ying, C. Zhang, Y. Shao, Q. Ye, D. Chong, Z. Jin, C. Xie, M. Cao, et al.Browsecomp-zh: benchmarking web browsing ability of large language models in chinese. arXiv preprint arXiv:2504.19314. Cited by: §4.1.

## Appendices

## Appendix A MHA and MQA Modes of MLA

(a)MHA mode of MLA.(b)MQA mode of MLA.Figure 7:  Illustration of the MHA and MQA modes of MLA. For DeepSeek-V3.1-Terminus, the MHA mode is used for training and prefilling, while the MQA mode is used for decoding.

> **译**：(a) MLA 的 MHA 模式。(b) MLA 的 MQA 模式。图 7：MLA 的 MHA 和 MQA 模式图解。对于 DeepSeek-V3.1-Terminus，MHA 模式用于训练和预填充，而 MQA 模式用于解码。

Figure 7 illustrates two aspects of MLA – the MHA and MQA modes – as well as the transformation between them.

> **译**：图 7 说明了 MLA 的两个方面——MHA 和 MQA 模式，以及它们之间的转换。

## Appendix B Cold Start Template

Table 6: An example of the reasoning data system prompt. The system prompt requires the model to output the reasoning process in the tag <think></think>.

> **译**：表 6：推理数据系统提示词的一个示例。系统提示词要求模型在标签 <think></think> 中输出推理过程。

 | Reasoning System Prompt | You are an expert Python programmer. You will be given a question (problem specification) and will generate a correct Python program that matches the specification and passes all tests. Please first reason before giving the final answer. The reasoning process enclosed within <think> </think>. The final answer is output after the </think> tag.

 | Prompt | Given a linked list, swap every two adjacent nodes and return its head …

 | Reasoning Response | <think>…</think>[FINAL ANSWER]

Table 7:  {TOOL-DESCRIPTIONS} and {TOOLCALL-FORMAT} will be replaced with the specific tools and our designed toolcall format.

> **译**：表 7：{TOOL-DESCRIPTIONS} 和 {TOOLCALL-FORMAT} 将被替换为具体工具及我们设计的工具调用格式。

 | Agent System Prompt | Use Python interpreter tool to execute Python code. The code will not be shown to the user. This tool should be used for internal reasoning, but not for code that is intended to be visible to the user (e.g. when creating plots, tables, or files). When you send a message containing Python code to python, it will be executed in a stateful Jupyter notebook environment. python will respond with the output of the execution or time out after 120.0 seconds.## ToolsYou have access to the following tools:{TOOL-DESCRIPTIONS}Important: ALWAYS adhere to this exact format for tool use:{TOOLCALL-FORMAT}

 | Prompt | Given a linked list, swap every two adjacent nodes and return its head …

 | Agent Response | [MULTI-TURN TOOLCALL][FINAL ANSWER]

Table 8:  The model executes tool calls in thinking process.

> **译**：表 8：模型在思考过程中执行工具调用。

 | Reasoning Required Agent System Prompt | You are a helpful assistant with access to a Python interpreter.- You may use the Python tool **multiple times** during your reasoning, a.k.a in <think></think>, with a maximum of 20 code executions.- Call the Python tool early in your reasoning to aid in solving the task. Continue reasoning and invoking tools as needed until you reach the final answer. Once you have the answer, stop reasoning and present your solution using Markdown and LaTeX.- Do NOT invoke any tools in your presented final solution steps.- To improve efficiency and accuracy, you should prefer code execution over language-based reasoning whenever possible. Keep your reasoning succinct; let the code do the heavy lifting.## ToolsYou have access to the following tools:{TOOL-DESCRIPTIONS}Important: ALWAYS adhere to this exact format for tool use:{TOOLCALL-FORMAT}

 | Prompt | Given a linked list, swap every two adjacent nodes and return its head …

 | Agent Response with Thinking | <think>[MULTI-TURN Thinking-Then-TOOLCALL]</think>[FINAL ANSWER]

## Appendix C Non-thinking DeepSeek-V3.2 Agentic Evaluation

Table 9:  Comparison between DeepSeek-V3.2 non-thinking and thinking modes. The terminal bench scores are evaluated with the Claude Code framework in the table. Non-thinking score of Terminal Bench 2.0 with Terminus framework is 39.3.

> **译**：表 9：DeepSeek-V3.2 非思考模式与思考模式的对比。表中 Terminal Bench 得分是通过 Claude Code 框架评估的。Terminal Bench 2.0 在 Terminus 框架下的非思考模式得分为 39.3。

 |  | Benchmark (Metric) | non-thinking | thinking

 | Code Agent | Terminal Bench 2.0 (Acc) | 37.1 | 46.4

 | SWE Verified (Resolved) | 72.1 | 73.1

 | SWE Multilingual (Resolved) | 68.9 | 70.2

 | ToolUse | τ2\tau^{2}-bench (Pass@1) | 77.2 | 80.3

 | MCP-Universe (Success Rate) | 38.6 | 45.9

 | MCP-Mark (Pass@1) | 26.5 | 38.0

 | Tool-Decathlon (Pass@1) | 25.6 | 35.2

The performance of non-thinking mode is slightly worse than the thinking mode, but still competitive.

> **译**：非思考模式的性能略逊于思考模式，但仍具竞争力。

## Appendix D Evaluation Method of IOI, ICPC World Final, IMO, and CMO

For all competitions, the model’s maximum generation length is set to 128k. No tools or internet access are used, and testing strictly adheres to the contest’s time and attempt limits.

> **译**：对于所有竞赛，模型的最大生成长度均设为 128k。不使用工具或互联网访问，测试严格遵循竞赛的时间和尝试次数限制。

For the IOI evaluation, we designed our submission strategy in accordance with the official competition rules, which permit up to 50 submissions per problem and score each submission based on the maximum points achieved across all subtasks. Specifically, we first sampled 500 candidate solutions for each problem, then applied a multi-stage filtering pipeline. In the initial stage, we eliminated invalid submissions that failed to pass the provided sample test cases or exceeded the length constraints. Subsequently, we employed the DeepSeek-V32-Exp model to identify and remove samples in which the model explicitly indicated an inability or refusal to solve the problem. From the remaining valid candidates, we selected the 50 samples with the longest thinking traces for final submission.

> **译**：对于 IOI 评估，我们根据官方竞赛规则设计了提交策略，规则允许每道题目最多提交 50 次，并根据所有子任务获得的最大积分对每次提交进行评分。具体而言，我们首先为每道题目采样 500 个候选解，然后应用多阶段过滤流水线。在初始阶段，我们剔除了未能通过提供的样例测试用例或超出长度限制的无效提交。随后，我们使用 DeepSeek-V32-Exp 模型识别并移除模型明确表示无法或拒绝解决该问题的样本。从剩余的有效候选样本中，我们挑选出思考轨迹最长的 50 个样本进行最终提交。

For the ICPC evaluation, we adapted the same filtering methodology but with a smaller initial sample size. We generated 32 candidate solutions per problem and applied the identical filtering criteria to select submissions.

> **译**：对于 ICPC 评估，我们采用了相同的过滤方法，但初始样本量较小。我们为每道题目生成了 32 个候选解，并应用相同的过滤标准来选择提交内容。

In the IMO and CMO tasks, we employ a generate-verify-refine loop. The model iteratively improves its solution until it achieves a perfect self-evaluation or hits the maximum revision cap, identical to the process in Shao et al. (2025).

> **译**：在 IMO 和 CMO 任务中，我们采用生成-验证-精炼（generate-verify-refine）循环。模型迭代改进其解决方案，直至达到完美的自我评估或触及最大修改上限，这与 Shao 等人（2025）中的过程完全相同。

## Appendix E Author List

Research & Engineering: Aixin Liu, Aoxue Mei, Bangcai Lin, Bing Xue, Bingxuan Wang, Bingzheng Xu, Bochao Wu, Bowei Zhang, Chaofan Lin, Chen Dong, Chengda Lu, Chenggang Zhao, Chengqi Deng, Chenhao Xu, Chong Ruan*, Damai Dai, Daya Guo, Dejian Yang, Deli Chen, Erhang Li, Fangqi Zhou*, Fangyun Lin, Fucong Dai, Guangbo Hao, Guanting Chen, Guowei Li, H. Zhang, Hanwei Xu, Hao Li, Haofen Liang, Haoran Wei, Haowei Zhang, Haowen Luo, Haozhe Ji, Honghui Ding, Hongxuan Tang, Huanqi Cao, Huazuo Gao, Hui Qu, Hui Zeng, Jialiang Huang, Jiashi Li, Jiaxin Xu, Jiewen Hu, Jingchang Chen, Jingting Xiang, Jingyang Yuan, Jingyuan Cheng, Jinhua Zhu, Jun Ran*, Junguang Jiang, Junjie Qiu, Junlong Li*, Junxiao Song, Kai Dong, Kaige Gao, Kang Guan, Kexin Huang*, Kexing Zhou, Kezhao Huang, Kuai Yu, Lean Wang, Lecong Zhang, Lei Wang, Liang Zhao, Liangsheng Yin*, Lihua Guo, Lingxiao Luo, Linwang Ma, Litong Wang, Liyue Zhang, M.S. Di, M.Y Xu, Mingchuan Zhang, Minghua Zhang, Minghui Tang, Mingxu Zhou, Panpan Huang, Peixin Cong, Peiyi Wang, Qiancheng Wang, Qihao Zhu, Qingyang Li, Qinyu Chen, Qiushi Du, Ruiling Xu, Ruiqi Ge, Ruisong Zhang, Ruizhe Pan, Runji Wang, Runqiu Yin, Runxin Xu, Ruomeng Shen, Ruoyu Zhang, S.H. Liu, Shanghao Lu, Shangyan Zhou, Shanhuang Chen, Shaofei Cai, Shaoyuan Chen, Shengding Hu, Shengyu Liu, Shiqiang Hu, Shirong Ma, Shiyu Wang, Shuiping Yu, Shunfeng Zhou, Shuting Pan, Songyang Zhou, Tao Ni, Tao Yun, Tian Pei, Tian Ye, Tianyuan Yue, Wangding Zeng, Wen Liu, Wenfeng Liang, Wenjie Pang, Wenjing Luo, Wenjun Gao, Wentao Zhang, Xi Gao, Xiangwen Wang, Xiao Bi, Xiaodong Liu, Xiaohan Wang, Xiaokang Chen, Xiaokang Zhang, Xiaotao Nie, Xin Cheng, Xin Liu, Xin Xie, Xingchao Liu, Xingkai Yu, Xingyou Li, Xinyu Yang, Xinyuan Li*, Xu Chen, Xuecheng Su, Xuehai Pan, Xuheng Lin, Xuwei Fu, Y.Q. Wang, Yang Zhang, Yanhong Xu, Yanru Ma, Yao Li, Yao Li, Yao Zhao, Yaofeng Sun, Yaohui Wang, Yi Qian, Yi Yu, Yichao Zhang, Yifan Ding, Yifan Shi, Yiliang Xiong, Ying He, Ying Zhou, Yinmin Zhong, Yishi Piao, Yisong Wang, Yixiao Chen, Yixuan Tan, Yixuan Wei, Yiyang Ma, Yiyuan Liu, Yonglun Yang, Yongqiang Guo, Yongtong Wu, Yu Wu, Yuan Cheng, Yuan Ou, Yuanfan Xu, Yuduan Wang, Yue Gong*, Yuhan Wu, Yuheng Zou, Yukun Li, Yunfan Xiong, Yuxiang Luo, Yuxiang You, Yuxuan Liu, Yuyang Zhou, Z.F. Wu, Z.Z. Ren, Zehua Zhao, Zehui Ren, Zhangli Sha, Zhe Fu, Zhean Xu, Zhenda Xie, Zhengyan Zhang, Zhewen Hao, Zhibin Gou, Zhicheng Ma, Zhigang Yan, Zhihong Shao, Zhixian Huang, Zhiyu Wu, Zhuoshu Li, Zhuping Zhang, Zian Xu, Zihao Wang, Zihui Gu, Zijia Zhu, Zilin Li, Zipeng Zhang, Ziwei Xie, Ziyi Gao, Zizheng Pan, Zongqing Yao

> **译**：研究与工程：刘爱新、梅奥雪、林帮才、薛冰、王冰轩、徐炳政、吴博超、张博伟、林超凡、董晨、卢诚达、赵成刚、邓程齐、徐晨昊、阮崇*、戴达迈、郭大扬、杨德坚、陈德立、李尔航、周芳琪*、林方云、代福聪、郝广博、陈冠廷、李国伟、H. Zhang、徐汉伟、李昊、梁浩芬、魏浩然、张浩伟、罗浩文、姬浩哲、丁洪辉、唐洪轩、曹焕淇、高华佐、屈晖、曾辉、黄佳亮、李嘉石、徐佳欣、胡杰文、陈竞畅、向竞婷、袁靖洋、程竞远、朱晋华、冉骏*、蒋隽广、邱俊杰、李俊龙*、宋俊晓、董恺、高恺歌、管康、黄可心*、周克兴、黄克钊、于快、王廉、张乐聪、王磊、梁赵、尹亮生*、郭立华、罗凌霄、马林旺、王立彤、张力跃、M.S. Di、M.Y Xu、张明川、张明华、汤明辉、周明旭、黄攀攀、从培鑫、王培一、王千城、朱启豪、李庆洋、陈沁宇、杜秋实、徐瑞翎、葛睿琪、张瑞松、潘睿哲、王润基、尹润秋、徐润鑫、沈若萌、张若愚、S.H. Liu、陆尚昊、周尚彦、陈善煌、蔡少飞、陈绍源、胡盛鼎、刘圣宇、胡诗强、马仕荣、王诗宇、于水平、周顺丰、潘树霆、周颂扬、倪滔、云滔、裴恬、叶恬、岳天源、曾旺鼎、刘雯、梁文锋、庞文杰、罗文静、高文君、张文涛、高曦、王相文、毕潇、刘晓东、王小涵、陈小康、张晓康、聂晓滔、程鑫、刘欣、谢鑫、刘兴超、于兴凯、李行友、杨心宇、李心源*、徐晨、苏学诚、潘雪海、林旭恒、付旭威、Y.Q. Wang、张杨、徐艳红、马艳茹、李遥、李瑶、赵尧、孙耀峰、王耀辉、钱奕、于奕、张益超、丁奕凡、史奕凡、熊奕良、何颖、周颖、钟胤敏、朴奕时、王奕淞、陈奕霄、谭奕萱、魏奕萱、马艺扬、刘奕源、杨永伦、郭永强、吴永彤、吴宇、程远、欧远、徐远帆、王语端、岳宫*、吴语涵、邹宇恒、李宇坤、熊云帆、罗宇翔、尤宇翔、刘宇轩、周宇阳、Z.F. Wu、Z.Z. Ren、赵泽华、任泽慧、沙章丽、傅哲、徐哲安、谢振达、张政言、郝哲文、句志斌、马至诚、严志刚、邵志宏、黄智贤、吴智宇、李卓书、张竹平、徐子安、王子豪、谷子辉、朱梓嘉、李子林、张子鹏、谢紫薇、高梓艺、潘子政、姚宗庆

Data Annotation: Bei Feng, Hui Li, J.L. Cai, Jiaqi Ni, Lei Xu, Meng Li, Ning Tian, R.J. Chen, R.L. Jin, S.S. Li, Shuang Zhou, Tianyu Sun, X.Q. Li, Xiangyue Jin, Xiaojin Shen, Xiaosha Chen, Xinnan Song, Xinyi Zhou, Y.X. Zhu, Yanping Huang, Yaohui Li, Yi Zheng, Yuchen Zhu, Yunxian Ma, Zhen Huang, Zhipeng Xu, Zhongyu Zhang

> **译**：数据标注：冯贝、李辉、J.L. Cai、倪家琪、徐磊、李蒙、田宁、R.J. Chen、R.L. Jin、李珊珊、周爽、孙天宇、X.Q. Li、金湘玥、沈晓金、陈晓莎、宋歆楠、周欣怡、Y.X. Zhu、黄艳萍、李耀辉、郑奕、朱宇辰、马云娴、黄振、徐志鹏、张仲宇

Business & Compliance: Dongjie Ji, Jian Liang, Jianzhong Guo, Jin Chen, Leyi Xia, Miaojun Wang, Mingming Li, Peng Zhang, Ruyi Chen, Shangmian Sun, Shaoqing Wu, Shengfeng Ye, T.Wang, W.L. Xiao, Wei An, Xianzu Wang, Xiaowen Sun, Xiaoxiang Wang, Ying Tang, Yukun Zha, Zekai Zhang, Zhe Ju, Zhen Zhang, Zihua Qu

> **译**：商务与合规：姬东杰、梁剑、郭建忠、陈锦、夏乐怡、王妙骏、李明明、张鹏、陈如意、孙尚勉、吴少卿、叶盛丰、T.Wang、W.L. Xiao、韦安、王宪祖、孙晓文、王晓祥、唐颖、查毓坤、张泽凯、鞠哲、张振、曲梓华

Authors are listed alphabetically by their first name. Names marked with * denote individuals who have departed from our team.

> **译**：作者按名字首字母顺序排序。标有 * 的名字表示已离开我们团队的个人。
