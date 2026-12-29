# LoRA Without Regret (Thinking Machines Lab) · 原文全文

> **来源说明**：源自官方原文全文（https://thinkingmachines.ai/blog/lora/）
>
> **阅读导航**：本页为 100% 完整原始文本（零删减，支持上方关键词检索跳转）。快速把握核心结论请切换 [[tab:digest|精华摘要]]，图文结构化精读请切换 [[tab:transcript|精编全文]]，人物与概念速查见 [[tab:glossary|人物与术语]]。

---

Today’s leading language models contain upwards of a trillion parameters, pretrained on tens of trillions of tokens. Base model performance keeps improving with scale, as these trillions are necessary for learning and representing all the patterns in written-down human knowledge.

> **译**：当今领先的语言模型包含超过一万亿个参数，并在数万亿个 Token 上进行了预训练。随着规模的扩大，基础模型的性能不断提升，因为这些数万亿个 Token 对于学习和表示书面人类知识中的所有模式是必不可少的。

In contrast, post-training involves smaller datasets and generally focuses on narrower domains of knowledge and ranges of behavior. It seems wasteful to use a terabit of weights to represent updates from a gigabit or megabit of training data. This intuition has motivated parameter efficient fine-tuning (PEFT), which adjusts a large network by updating a much smaller set of parameters.

> **译**：相比之下，后训练（post-training）涉及的数据集较小，通常专注于更狭窄的知识领域和行为范围。用一太比特（terabit）的权重来表示由一吉比特（gigabit）或兆比特（megabit）训练数据产生的更新，似乎是一种浪费。这种直觉促成了参数高效微调（PEFT），它通过更新一小得多的参数集来调整大型网络。

The leading PEFT method is low-rank adaptation, or LoRA. LoRA replaces each weight matrix W from the original model with a modified version W′=W+γBAW' = W + \gamma BAW′=W+γBA, where B and A are matrices that together have far fewer parameters than W, and γ\gammaγ is a constant scaling factor. In effect, LoRA creates a low-dimensional representation of the updates imparted by fine-tuning.

> **译**：领先的 PEFT 方法是低秩适应（Low-Rank Adaptation，简称 LoRA）。LoRA 用修改后的版本 \(W' = W + \gamma BA\) 代替了原始模型的每个权重矩阵 \(W\)，其中 \(B\) 和 \(A\) 是矩阵，两者的参数总量远少于 \(W\)，而 \(\gamma\) 是一个常数缩放因子。实际上，LoRA 创建了微调所带来的更新的低维表示。

LoRA may offer advantages in the cost and speed of post-training, and there are also a few operational reasons to prefer it to full fine-tuning (henceforth, FullFT):

> **译**：LoRA 可能会在后训练的成本和速度方面带来优势，并且在实际操作中，也有几个理由让人更倾向于选择它而不是全量微调（以下简称 FullFT）：

-

Multi-tenant serving. Since LoRA trains an adapter (i.e., the A and B matrices) while keeping the original weights unchanged, a single inference server can keep many adapters (different model versions) in memory and sample from them simultaneously in a batched way.Punica: Multi-Tenant LoRA Serving (Chen, Ye, et al, 2023) Modern inference engines such as vLLM and SGLang implement this feature.

> **译**：多租户服务。由于 LoRA 训练的是适配器（即 A 和 B 矩阵），同时保持原始权重不变，单个推理服务器可以在内存中保留许多适配器（不同的模型版本），并以批处理的方式同时从它们进行采样。Punica: Multi-Tenant LoRA Serving (Chen, Ye, et al, 2023) 现代推理引擎（如 vLLM 和 SGLang）都实现了这一特性。

-

Layout size for training. When fine-tuning the whole model, the optimizer state needs to be stored along with the original weights, often at higher precision. As a result, FullFT usually requires an order of magnitude more accelerators than sampling from the same model does, and thus a different layout.For training, besides storing the weights, we typically need to store gradients and optimizer moments for all of the weights; moreover, these variables are often stored in higher precision (float32) than what’s used to store the weights for inference (bfloat16 or lower). Since LoRA trains far fewer weights and uses far less memory, it can be trained on a layout only slightly larger than what is used for sampling. This makes training more accessible, and often more efficient.

> **译**：训练的显存布局大小。在对整个模型进行微调时，优化器状态需要与原始权重一起存储，通常需要更高的精度。因此，FullFT 通常需要比从同一模型采样多一个数量级的加速器，从而需要不同的布局。对于训练而言，除了存储权重外，我们通常需要存储所有权重的梯度和优化器动量；此外，这些变量通常以比用于推理的权重更高的精度（float32）进行存储（bfloat16 或更低）。由于 LoRA 训练的权重少得多且使用的内存少得多，因此它可以在略大于采样所用布局的布局上进行训练。这使得训练更易于进行，通常也更高效。

-

Ease of loading and transfer. With fewer weights to store, LoRA adapters are fast and easy to set up or transfer between machines.

> **译**：加载和传输的便利性。由于需要存储的权重更少，LoRA 适配器可以快速轻松地在机器之间进行设置或传输。

These reasons are sufficient to explain the growing popularity of LoRA since the publication of the original LoRA paper in 2021.LoRA: Low-Rank Adaptation of Large Language Models (Hu et al, 2021) However, the literature is unclear on how well LoRA performs relative to FullFT.

> **译**：这些理由足以解释自 2021 年原始 LoRA 论文发表以来，LoRA 的日益普及。LoRA: Low-Rank Adaptation of Large Language Models (Hu et al, 2021) 然而，现有文献对于 LoRA 相对于 FullFT 的性能表现究竟如何尚无定论。

There is agreement that LoRA underperforms in settings that resemble pre-training,LoRA Learns Less and Forgets Less (Biderman et al, 2024) namely those with very large datasets that exceed the storage limits of LoRA parameters. But for dataset sizes that are typical in post-training, LoRA has sufficient capacity to store the essential information. However, this fact makes no guarantees regarding sample efficiency and compute efficiency. The question is: can LoRA match the performance of full fine-tuning, and if so, under which conditions?

> **译**：业界一致认为，LoRA 在类似于预训练的场景下表现不佳，LoRA Learns Less and Forgets Less (Biderman et al, 2024) 也就是那些超过 LoRA 参数存储限制的极大数据集。但对于后训练中典型的大小数据集，LoRA 具有存储核心信息足够的容量。然而，这一事实并不能保证样本效率和计算效率。问题是：LoRA 能否匹配全量微调的性能？如果可以，在什么条件下能够匹配？

In our experiments, we find that indeed, when we get a few key details right, LoRA learns with the same sample efficiency as FullFT and achieves the same ultimate performance.

> **译**：在我们的实验中，我们发现，只要把握好几个关键细节，LoRA 就能以与 FullFT 相同的样本效率进行学习，并达到相同的最终性能。

## What matters for LoRA

This article covers a series of supervised fine-tuning and reinforcement learning experiments we conducted to determine the conditions under which LoRA matches FullFT efficiency. To this end, we did a few things differently from previous experiments on LoRA:

> **译**：本文涵盖了我们进行的一系列监督微调和强化学习实验，旨在确定 LoRA 匹配 FullFT 效率的条件。为此，我们在实验中采取了一些与以往 LoRA 实验不同的做法：

-

We investigated the general relationship between training set size and number of LoRA parameters, rather than focusing on specific datasets and tasks.

> **译**：我们研究了训练集大小与 LoRA 参数数量之间的总体关系，而不是专注于特定的数据集和任务。

-

In supervised learning, we measured log loss rather than employing sampling-based evals, with the same goal of generality in mind. Log loss measurement gives clean results and scaling laws over ranges of training steps and training parameters.

> **译**：在监督学习中，我们测量了对数损失（log loss），而不是采用基于采样的评估，其目标同样是保持通用性。对数损失测量可以针对一系列训练步数和训练参数给出清晰的结果和扩展定律（scaling laws）。

We find that:

-

For supervised fine-tuning on small-to-medium-sized instruction-tuning and reasoning datasets, LoRA performs the same as full fine-tuning.

> **译**：对于中小规模的指令微调和推理数据集，监督微调下的 LoRA 表现与全量微调相同。

-

For datasets that exceed LoRA capacity, LoRA underperforms FullFT. Rather than the loss reaching a distinct floor that it can’t go below, LoRA results in worse training efficiency that depends on the relationship between model capacity to dataset size.

> **译**：对于超出 LoRA 容量的数据集，LoRA 的表现不及 FullFT。损失并没有达到一个无法跌破的明显下限，而是导致了更差的训练效率，这取决于模型容量与数据集大小之间的关系。

-

In some scenarios, LoRA is less tolerant of large batch sizes than full fine-tuning—it pays a larger penalty in loss as batch size increases beyond some point. This penalty is not mitigated by increasing the LoRA rank; it is a property of the product-of-matrices parametrization, which has different training dynamics than optimizing the original weight matrix.

> **译**：在某些场景下，LoRA 对大批量大小（batch sizes）的耐受性不如全量微调——当批量大小超过某个点时，它在损失上付出了更大的代价。这种惩罚无法通过增加 LoRA 秩来缓解；这是矩阵乘积参数化（product-of-matrices parametrization）的一个属性，其训练动态与优化原始权重矩阵不同。

-

Even in small data settings, LoRA performs better when applied to all weight matrices, especially MLP and MoE layers. Attention-only LoRA underperforms even when we match the number of trainable parameters by using higher rank for attention-only LoRA.

> **译**：即使在小数据设置下，当 LoRA 应用于所有权重矩阵（尤其是 MLP 和 MoE 层）时，其表现也更好。仅注意力机制（Attention-only）的 LoRA 表现较差，即使我们通过对 Attention-only LoRA 使用更高的秩来匹配可训练参数的数量，情况依然如此。

-

LoRA performs equivalently to FullFT for reinforcement learning even with small ranks. We find that RL requires very low capacity, a result we anticipated based on information-theoretical arguments.

> **译**：即使采用很小的秩，LoRA 在强化学习中的表现也等同于 FullFT。我们发现 RL 需要非常低的容量，这一结果我们在信息论论证的基础上进行了预测。

We also studied the impact of hyperparameters used for LoRA on its learning rate relative to full fine-tuning. We examine some invariances in hyperparameters like init scales and multipliers, and explain why the 1/r prefactor makes the optimal learning rate (LR) approximately independent of rank. We also show experimentally how the optimal LR for LoRA relates to the optimal LR for FullFT.

> **译**：我们还研究了 LoRA 超参数对其相对于全量微调的学习率的影响。我们检查了诸如初始化尺度和乘数等超参数的一些不变性，并解释了为什么 \(1/r\) 前置因子使得最优学习率（LR）近似与秩无关。我们还通过实验展示了 LoRA 的最优 LR 与 FullFT 的最优 LR 之间的关系。

The outcome of our experiments is the characterization of a “low-regret regime” where LoRA performs similarly to FullFT in terms of dataset size and LoRA parameters. We found this regime covers most post-training scenarios, opening the door to the use of efficient fine-tuning in many applications.

> **译**：我们实验的结果是对“低遗憾区间（low-regret regime）”进行了表征，在该区间内，就数据集大小和 LoRA 参数而言，LoRA 的表现与 FullFT 相似。我们发现该区间涵盖了大多数后训练场景，为在许多应用中使用高效微调打开了大门。

## Methods and results

We designed our experiments to measure in detail the relative performance of LoRA compared to FullFT across a range of conditions. Here are some details of our experimental setup:

> **译**：我们设计了详细的实验，以衡量 LoRA 在一系列条件下的相对性能，并将其与 FullFT 进行比较。以下是我们实验设置的一些细节：

-

We varied the LoRA rank over three orders of magnitude, with rank between 1 and 512, and compared these to full fine-tuning.

> **译**：我们将 LoRA 秩的变化范围跨越了三个数量级（秩在 1 到 512 之间），并将其与全量微调进行了比较。

-

To eliminate potential confounds from using a suboptimal learning rate, we swept the LR for each experimental condition. We used constant learning rate schedule (no warmup or cooldown).

> **译**：为了消除使用亚优学习率带来的潜在混淆，我们对每个实验条件都进行了学习率（LR）的网格搜索（swept）。我们使用了恒定的学习率调度（无预热或冷却）。

-

Our experiments used Llama 3 series modelsThe Llama 3 Herd of Models (Dubey et al, 2024) and Qwen3 modelsQwen3 Technical Report (Qwen Team, 2025), including a mixture of experts (MoE) model.

> **译**：我们的实验使用了 Llama 3 系列模型 The Llama 3 Herd of Models (Dubey et al, 2024) 和 Qwen3 模型 Qwen3 Technical Report (Qwen Team, 2025)，其中包括一个混合专家（MoE）模型。

-

The main supervised learning experiments used the Tulu3Tulu 3: Pushing Frontiers in Open Language Model Post-Training (Ivison et al, 2024) and OpenThoughts3OpenThoughts: Data Recipes for Reasoning Models (Guha et al, 2025) datasets, focused on instruction following and reasoning, respectively. The two sets differ significantly in scope, structure, and application, supporting the generality of our results.

> **译**：主要的监督学习实验使用了 Tulu 3 Tulu 3: Pushing Frontiers in Open Language Model Post-Training (Ivison et al, 2024) 和 OpenThoughts 3 OpenThoughts: Data Recipes for Reasoning Models (Guha et al, 2025) 数据集，分别专注于指令遵循和推理。这两组数据集在范围、结构和应用上存在显著差异，从而支持了我们结果的通用性。

-

Our RL experiments used mathematical reasoning tasks with answer correctness as the reward.

> **译**：我们的强化学习实验使用了以答案正确性作为奖励的数学推理任务。

### LoRA rank

We trained for a single epoch on the Tulu3 dataset and a subset of the OpenThoughts3 datasets. For each dataset and model size, we swept over LoRA rank and learning rate. In the plots below, we draw one colored line for each rank, where the line is obtained by taking the pointwise minimum over all learning rates at each training step:

> **译**：我们在 Tulu3 数据集以及 OpenThoughts3 数据集的子集上进行了单轮（single epoch）训练。针对每个数据集和模型规模，我们对 LoRA 秩（rank）和学习率进行了网格搜索。在下面的绘图中，每条彩色曲线对应一个秩，该曲线是通过在每个训练步上对所有学习率取逐点最小值（pointwise minimum）得到的：

LoRA training curves for various ranks on Tulu3 and OpenThoughts3 datasets. FullFT and high-rank LoRAs have similar learning curves with loss decreasing linearly with the logarithm of steps. Lower-rank LoRAs fall off the minimum-loss curve when the adapter runs out of capacity. In the bottom plots (1B model) high-rank LoRA performs better than FullFT on one dataset and worse on the other. There might be some random variation in how LoRA performs on different datasets, due to differences in training dynamics or generalization behavior.

> **译**：Tulu3 和 OpenThoughts3 数据集上各种秩的 LoRA 训练曲线。全量微调（FullFT）和高秩 LoRA 具有相似的学习曲线，损失随步数的对数线性下降。当适配器（adapter）容量耗尽时，较低秩的 LoRA 会偏离最小损失曲线。在底部的图表中（1B 模型），高秩 LoRA 在一个数据集上的表现优于全量微调，而在另一个数据集上表现更差。由于训练动态或泛化行为的差异，LoRA 在不同数据集上的表现可能存在一些随机变异。

We see that FullFT and high-rank LoRAs have similar learning curves with loss decreasing linearly with the logarithm of the number of steps. Medium and low-rank LoRAs fall off the minimum-loss learning curves at some threshold of steps that correlates with rank. Intuitively, learning slows down when the adapter runs out of capacity, which in turn is determined by rank.

> **译**：我们可以看到，全量微调和高秩 LoRA 具有相似的学习曲线，损失随着步数的对数呈线性下降。中等秩和低秩 LoRA 会在与秩相关的某个步数阈值处偏离最小损失学习曲线。直观地说，当适配器容量耗尽时，学习速度会变慢，而容量反过来由秩决定。

Next, we plot how loss changes with LR to check that our sweep covers the best learning rate for each rank.

> **译**：接下来，我们绘制了损失随学习率（LR）的变化曲线，以验证我们的搜索范围涵盖了每个秩的最佳学习率。

Learning rate versus final loss for various LoRA ranks on Tulu3. Minimum loss is approximately the same for high rank LoRA and FullFT. Optimal LR is 10 times higher for LoRA.

> **译**：Tulu3 上各种 LoRA 秩的学习率与最终损失的关系。高秩 LoRA 和全量微调的最小损失大致相同。LoRA 的最优学习率高出 10 倍。

We find that the optimal learning rate for FullFT is lower by a factor of 10 than for high-rank LoRAs.See Biderman et al. (2024), Figure S1, for an experiment with sampling evals, which finds a similar 10x ratio. We’ll return to this in our discussion of LoRA hyperparameters later on.

> **译**：我们发现，全量微调的最优学习率比高秩 LoRA 低 10 倍。关于带有采样评估的实验，可参见 Biderman 等人（2024）的图 S1，该实验也发现了类似的 10 倍比例。我们将在后文讨论 LoRA 超参数时重新探讨这一点。

The optimal LR seems to be similar for all the LoRA runs across different ranks; we give a theoretical explanation for this finding below. However, there does seem to be some rank dependence, with lower optimal LR for rank=1 than for higher-rank LoRAs. The optimal LR changes by a factor of less than 2 between rank=4 and rank=512.

> **译**：对于不同秩的所有 LoRA 运行，最优学习率似乎都大体相似；我们在下文对这一发现提供了理论解释。不过，确实存在一定的秩依赖性，其中 rank=1 的最优学习率比更高秩的 LoRA 更低。在 rank=4 和 rank=512 之间，最优学习率的变化幅度不到 2 倍。

### Batch size effects

We found that in some settings, LoRA is less tolerant of large batch sizes than FullFT. The performance gap grows with larger batch sizes, independent of rank. For this next experiment, we used a small 10,000-example subset of OpenThoughts3.

> **译**：我们发现，在某些设置下，LoRA 对大批次大小（batch sizes）的耐受性不如全量微调。性能差距随着批次大小的增大而扩大，且与秩无关。在接下来的实验中，我们使用了 OpenThoughts3 的一个包含 10,000 个样本的小型子集。

Batch size effects on LoRA vs FullFT performance. Left: Learning curves for different batch sizes show a persistent gap between LoRA (dashed) and FullFT (solid) at large batch sizes. Right: Final loss as a function of batch size shows LoRA pays a larger penalty for increased batch size.

> **译**：批次大小对 LoRA 与全量微调性能的影响。左图：不同批次大小的学习曲线显示，在大批次大小时，LoRA（虚线）与全量微调（实线）之间存在持续的差距。右图：作为批次大小函数的最终损失表明，LoRA 为批次大小的增加付出了更大的惩罚代价。

The left-hand plot in Figure 3 shows a persistent gap between the LoRA (dashed lines) and FullFT (solid line) learning curves at large batch sizes. The gap is smaller and shrinks over time for the smaller batch size of 32.

> **译**：图 3 中的左侧图表显示，在大批次大小时，LoRA（虚线）和全量微调（实线）的学习曲线之间存在持续的差距。对于较小的批次大小 32，该差距较小且随时间逐渐缩小。

The right-hand chart plots final loss as a function of batch size. We see the gap in loss for LoRA increasingly diverging from FullFT for larger batch sizes.

> **译**：右侧图表绘制了作为批次大小函数的最终损失。我们可以看到，随着批次大小的增大，LoRA 的损失差距与全量微调的偏离越来越大。

The learning gap at large batches doesn’t seem to depend on rank, but rather seems to be a property of LoRA. The likely reason is that the product-of-matrices parametrization (BA) has less favorable optimization dynamics on this dataset than the full matrix (W). However, both LoRA and FullFT achieve their best loss at smaller batch sizes, so this gap may not matter as much in practice.

> **译**：大批次下的学习差距似乎不取决于秩，而是 LoRA 的一个固有属性。其可能的原因是，矩阵乘积参数化（BA）在此数据集上的优化动态不如全量矩阵（W）有利。然而，LoRA 和全量微调都在较小的批次大小下实现了最佳损失，因此这种差距在实践中可能并不那么重要。

## Layers Where LoRA Is Applied

We investigated the effects of applying LoRA to different layers in the network. The original paper by Hu et al. recommended applying LoRA only to the attention matrices, and many subsequent papers followed suit, though a recent trend has been to apply it to all layers.Similar to our results, the QLoRA paper also found that LoRA performed worse than MLP or MLP+attention, though they found that MLP+attention > MLP > attention, whereas we found the first two to be roughly equal. Indeed, we achieved far better results when applying LoRA to all layers, in particular, the MLP (including MoE) layers. In fact, applying LoRA to the attention matrices shows no additional benefits beyond applying it to the MLPs only.Biderman et al. (2024) obtained a similar result, with attention-only LoRA providing no additional benefit on top of MLP-only.

> **译**：我们研究了将 LoRA 应用于网络中不同层的影响。Hu 等人的原论文建议仅将 LoRA 应用于注意力（attention）矩阵，随后的许多论文也效仿了这一做法，不过近来的趋势是将之应用于所有层。与我们的结果类似，QLoRA 论文也发现 LoRA 的表现逊于 MLP 或 MLP+attention，但他们发现 MLP+attention > MLP > attention，而我们发现前两者的效果大致相当。事实上，当我们将 LoRA 应用于所有层（特别是 MLP，包括 MoE 层）时，我们取得了好得多的结果。事实上，将 LoRA 应用于注意力矩阵并没有带来超出仅应用于 MLP 之外的任何额外好处。Biderman 等人（2024）也得到了类似的结果，仅注意力 LoRA 在仅 MLP LoRA 的基础上没有提供额外的益处。

Attention-only LoRA significantly underperforms MLP-only LoRA, and does not further improve performance on top of LoRA-on-MLP. This effect holds for a dense model (Llama-3.1-8B) and a sparse MoE (Qwen3-30B-A3B-Base).

> **译**：仅注意力 LoRA 的表现明显逊于仅 MLP LoRA，并且在 LoRA-on-MLP 的基础之上没有进一步提升性能。这种效果在稠密模型（Llama-3.1-8B）和稀疏 MoE 模型（Qwen3-30B-A3B-Base）中均成立。

The underperformance of attention-only LoRA is not explained by having fewer parameters. In this particular case, attention-only with rank 256 underperforms MLP-only with rank 128, despite them having approximately the same number of parameters. (Compare the bold numbers in the table below.)

> **译**：仅注意力 LoRA 表现不佳并不是由参数较少引起的。在这个特定案例中，秩为 256 的仅注意力（attention-only）表现逊于秩为 128 的仅 MLP（MLP-only），尽管它们的参数数量大致相同。（对照下表中的加粗数字。）

 | LoRA configuration | Params

 | mlp, rank=256 | 0.49B

 | attn, rank=256 | 0.25B

 | all, rank=256 | 0.70B

 | mlp, rank=128 | 0.24B

Parameter counts for LoRA on Llama-3.1-8B

> **译**：Llama-3.1-8B 上 LoRA 的参数量

For the MoE experiment, we trained a separate LoRA on each expert, with the rank of each equal to the total rank divided by the number of active experts (equal to 8 for Qwen3 MoE). This scaling keeps the ratio of LoRA parameters to FullFT parameters the same for MoE layers as for other layers.

> **译**：对于 MoE 实验，我们在每个专家（expert）上分别训练了一个 LoRA，每个专家的秩等于总秩除以活跃专家数量（对于 Qwen3 MoE，该值为 8）。这种缩放方式使得 MoE 层的 LoRA 参数与全量微调参数的比例与其他层保持一致。

We did similar experiments comparing different LoRA layers in two additional settings: (1) supervised learning on a small subset of the OpenThoughts3 dataset with rank=256, and (2) reinforcement learning on the MATH dataset. We describe our experimental setup in the following section. Attention-only LoRA underperforms MLP-only LoRA (which performs similarly to MLP+attention) in these settings as well.

> **译**：我们在另外两种设置中也做了类似的实验，比较了不同的 LoRA 层：（1）在 OpenThoughts3 数据集的小型子集上进行监督学习，秩为 256；（2）在 MATH 数据集上进行强化学习。我们在下一节中描述我们的实验设置。在这些设置中，仅注意力 LoRA 的表现同样逊于仅 MLP LoRA（其表现与 MLP+attention 类似）。

Learning rate vs final loss or reward, when varying which layers we apply LoRA to.

> **译**：改变 LoRA 应用层时的学习率与最终损失或奖励（reward）的关系。

### Reinforcement learning

A key finding from our experiments is that LoRA fully matches the learning performance of FullFT when running policy gradient algorithms for reinforcement learning, even with ranks as low as 1.

> **译**：我们实验的一个核心发现是：在运行用于强化学习的策略梯度（policy gradient）算法时，即使秩低至 1，LoRA 也能完全匹配全量微调的学习性能。

For these experiments, we used a basic policy gradient algorithm with an importance sampling correction; objective=∑tplearnerpsamplerAdvt\text{objective} =\sum_t \frac{p_{\text{learner}}}{p_{\text{sampler}}} Adv_tobjective=∑t​psampler​plearner​​Advt​.See Your Efficient RL Framework Secretly Brings You Off-Policy RL Training We used a GRPO-like centering schemeDeepSeekMath: Pushing the Limits of Mathematical Reasoning in Open Language Models (Shao et al, 2024) where we sample multiple completions per problem and subtract the mean reward per group.

> **译**：对于这些实验，我们使用了一种带有重要性采样修正（importance sampling correction）的基础策略梯度算法；\(\text{objective} = \sum_t \frac{p_{\text{learner}}}{p_{\text{sampler}}} \text{Adv}_t\)。参见《Your Efficient RL Framework Secretly Brings You Off-Policy RL Training》。我们使用了类似 GRPO 的中心化方案《DeepSeekMath: Pushing the Limits of Mathematical Reasoning in Open Language Models (Shao et al, 2024)》，即对每个问题采样多个补全（completions），并减去每个分组的平均奖励。

Figure 6 (below) shows LR sweeps on the MATHMeasuring Mathematical Problem Solving With the MATH Dataset (Hendrycks et al, 2021) and GSMGSM8K: Training Verifiers to Solve Math Word Problems (Cobbe et al, 2021) datasets, using typical hyperparameters for each. We used the Llama-3.1-8B base model as Qwen2.5 and Qwen3 are known to have been pretrained on data that improves their math performance, as described by the Qwen tech reportsQwen2.5 Technical Report (Qwen Team, 2024), which makes it harder to measure what is being learned only during RL.

> **译**：图 6（下方）展示了在 MATH《Measuring Mathematical Problem Solving With the MATH Dataset (Hendrycks et al, 2021)》和 GSM《GSM8K: Training Verifiers to Solve Math Word Problems (Cobbe et al, 2021)》数据集上的学习率搜索结果，两者均使用了各自的典型超参数。我们使用了 Llama-3.1-8B 基础模型，因为已知 Qwen2.5 和 Qwen3 在经过预训练时使用了能提升其数学性能的数据（如 Qwen 技术报告《Qwen2.5 Technical Report (Qwen Team, 2024)》中所述），这使得很难衡量在 RL 期间学到了什么。

LoRA shows a wider range of performant learning rates and arrives at the same peak performance as FullFT (black line), at least within the precision limits afforded by the noisiness of RL.

> **译**：LoRA 展示了更广泛的高效学习率范围，并达到了与全量微调（黑线）相同的峰值性能，至少在 RL 噪声所带来的精度限制范围内是如此。

Learning rate vs final reward (accuracy) when doing RL on grade school math (GSM, left) or MATH (right) dataset.

> **译**：在小学数学（GSM，左）或 MATH（右）数据集上进行 RL 时，学习率与最终奖励（准确率）的关系。

This result is anticipated by an information-theoretic argument. Supervised learning arguably provides O(number of tokens) bits per episode. In contrast, in policy gradient methods, learning is driven by the advantage function which provides only O(1) bits per episode. When each episode contains thousands of tokens, RL absorbs ~1000 times less information per token in training than supervised learning does.

> **译**：这一结果可以通过信息论的论证来进行预期。可以说，监督学习为每集（episode）提供了 O（Token 数量）比特的信息。相比之下，在策略梯度方法中，学习是由优势函数（advantage function）驱动的，每集仅提供 O（1）比特的信息。当每集包含数千个 Token 时，强化学习在训练中每个 Token 吸收的信息量大约比监督学习少 1000 倍。

We can use more precise numbers based on our experiments. In the MATH example, we trained on ~10,000 problems with 32 samples per problem. Assuming each completion yields a single bit of information, the whole training process only needs to absorb 320,000 bits. Rank-1 LoRA for Llama-3.1-8B already has 3M parametersWe calculated this by adding up rank·dind_{in}din​ (for matrix A) and rank·doutd_{out}dout​ (for B) over all weight matrices in the model., almost 10 times that number. Even at rank-1, LoRA has more than enough capacity to absorb all the information provided during training.

> **译**：我们可以根据实验得出更精确的数字。在 MATH 示例中，我们在大约 10,000 个问题上进行了训练，每个问题采样的样本数为 32 个。假设每个生成结果（completion）提供 1 比特的信息，整个训练过程仅需吸收 320,000 比特的信息。对于 Llama-3.1-8B 模型，Rank-1 的 LoRA 已经拥有 300 万个参数（我们通过将模型中所有权重矩阵的 rank·\(d_{in}\)（矩阵 A）和 rank·\(d_{out}\)（矩阵 B）相加计算得出），几乎是该数字的 10 倍。即使在 Rank-1 下，LoRA 也具备极其充裕的容量，足以吸收训练过程中提供的所有信息。

As another point of comparison, DeepSeek-R1-Zero was trained on 5.3M episodesTraining took place for 10,400 steps, each step consisting of 32 unique questions, each question sampled 16 times., corresponding to 5.3M bits of information. This is less than the number of parameters in a low-rank LoRA, and we predict that the results can be replicated with LoRA.

> **译**：作为另一个对比，DeepSeek-R1-Zero 在 530 万集（训练历经 10,400 个步骤，每步包含 32 个独特问题，每个问题采样 16 次）上进行了训练，这对应于 530 万比特的信息。这小于低秩 LoRA 中的参数数量，我们预测使用 LoRA 也可以复制出相同的效果。

For additional validation of our findings of LoRA’s effectiveness in reasoning RL, we carried out larger-scale experiments with Qwen3-8b-base on the DeepMath datasetDeepMath-103K: A Large-Scale, Challenging, Decontaminated, and Verifiable Mathematical Dataset for Advancing Reasoning (He et al, 2025) as it is much larger than the MATH dataset and in general contains harder problems. To speed up experiments, we restricted the samples to a length of 8192 tokens for training and evaluation. This sample length allows for backtracking and reasoning but limits the performance, relative to longer chain-of-thought.

> **译**：为了进一步验证 LoRA 在推理强化学习中有效性的发现，我们在 DeepMath 数据集上使用 Qwen3-8b-base 进行了更大规模的实验（DeepMath-103K：一个用于推进推理的大规模、极具挑战性、已去污染且可验证的数学数据集（He 等人，2025 年），因为它比 MATH 数据集大得多，且总体上包含更困难的问题）。为了加速实验，我们将样本长度限制在 8192 个 Token 以进行训练和评估。这种样本长度允许进行回溯和推理，但与更长的思维链相比，会限制模型的性能。

Experiments on the DeepMath dataset with Qwen3-8b-base. In the left plot, we show the learning curve for different ranks and full fine-tuning. For each of these settings, we show the best learning rate, which results in the highest final performance. On the right, we plot learning rate vs final performance. As in our previous math experiments, LoRA seems to have a wider peak of near-optimal learning rates.Additional plots from experiments on the DeepMath dataset with Qwen3-8b-Base. The left plot shows the benchmark scores on the AIME test set, which is more challenging than the training set. The right plot shows the chain-of-thought (CoT) length over training steps, which can be seen as a sign of learning to reason.

> **译**：在使用 Qwen3-8b-base 的 DeepMath 数据集上进行的实验。在左侧的图表中，我们展示了不同秩（rank）以及全量微调的学习曲线。对于其中每种设置，我们都展示了能够产生最高最终性能的最佳学习率。在右侧，我们绘制了学习率与最终性能的关系图。正如我们先前的数学实验一样，LoRA 似乎拥有更宽的近乎最优学习率峰值。（注：关于使用 Qwen3-8b-Base 在 DeepMath 数据集上实验的附加图表。左图显示了 AIME 测试集上的基准分数，该测试集比训练集更具挑战性。右图显示了整个训练步骤中的思维链（CoT）长度，这可以被视为学会推理的一个标志。）

We observe that when picking the optimal learning rates for each setting, training progresses in an almost identical way for LoRAs with different sizes and full fine-tuning. Moreover, we see similar findings when we evaluate the models on the held-out problems of AIME 2024 and AIME 2025. Furthermore, we observe similar qualitative behavior from the LoRA and full-finetuning runs: both develop advanced reasoning behaviors such as backtracking, self-verification, and in-context exploration, which is visible in the lengthening of the model CoTs.

> **译**：我们观察到，当为每个设置选择最优学习率时，不同大小的 LoRA 与全量微调的训练进展几乎完全相同。此外，当我们评估模型在 AIME 2024 和 AIME 2025 的留出（held-out）问题上的表现时，也发现了类似的结果。再者，我们观察到 LoRA 和全量微调运行表现出相似的定性行为：两者都发展出了诸如回溯、自我验证和上下文探索等高级推理行为，这可以从模型思维链的延长中明显看出。

## Setting LoRA hyperparameters

One barrier to LoRA adoption is the necessity to choose optimal hyperparameters, which are different from ones optimized for FullFT. In this section, we show that this problem isn’t as daunting as it appears at first glance and discuss our findings related to hyperparameter choice.

> **译**：采用 LoRA 的一个障碍是必须选择最优超参数，这些超参数与针对 FullFT（全量微调）优化的超参数不同。在本节中，我们证明这个问题并不像初看起来那样令人畏惧，并讨论了我们与超参数选择相关的发现。

### Optimal learning rate and rank

Following Hu et al., we consider the following parametrization for LoRA:

> **译**：遵循 Hu 等人的做法，我们为 LoRA 考虑了以下参数化形式：

W′=W+αrBAW' = W + \frac{\alpha}{r}BAW′=W+rα​BA

> **译**：\(W' = W + \frac{\alpha}{r}BA\)

Where rrr is the LoRA rank, α\alphaα is the LoRA scaling factor, and AAA, BBB are the LoRA weight matrices (of rank rrr). We use α=32\alpha = 32α=32 for the experiments in this article, following standard practice from other implementations.

> **译**：其中 \(r\) 是 LoRA 秩（rank），\(\alpha\) 是 LoRA 缩放因子，\(A\) 和 \(B\) 是 LoRA 权重矩阵（其秩为 \(r\)）。遵循其他实现的惯例，我们在本文的实验中使用 \(\alpha = 32\)。

The 1/r1/r1/r scaling factor makes the optimal learning rate approximately independent of rank. In fact, a stronger condition holds – the learning curve is exactly the same at the beginning of training, regardless of rank. This effect is striking, and in our experiments the closeness of the learning curves for different ranks had us worried that a bug caused the rank parameter to be ignored. It follows that in a short training regime, the optimal LR is also independent of rank. However, as we showed above in our plots of learning rate vs loss (Figure 2), optimal LR has some rank-dependence in the longer-training regime.

> **译**：\(1/r\) 缩放因子使得最优学习率近似与秩无关。事实上，一个更强的条件成立——在训练开始时，无论秩是多少，学习曲线都完全相同。这种效果非常显著，以至于在我们的实验中，不同秩的学习曲线过于贴近，曾让我们担心是否是因为出现了 Bug 导致秩参数被忽略了。由此可见，在短期训练机制下，最优学习率也与秩无关。然而，正如我们在上面学习率与损失的图表（图 2）中所展示的那样，在较长训练机制下，最优学习率确实表现出了一定的秩依赖性。

These plots look at the differences in the learning curves, early in training, for different ranks with the same learning rate. On the left, we show the learning curves. The right shows the difference between rank 16 and 256, which grows over time. Strangely, it is negative (though tiny) for the first few steps, so that part of the curve is missing from the plot.

> **译**：这些图表展示了在采用相同学习率的情况下，不同秩在训练初期的学习曲线差异。左侧展示了学习曲线。右侧展示了秩 16 与秩 256 之间的差异，该差异会随着时间推移而增长。奇怪的是，在最初的几个步骤中它是负值（尽管极小），因此曲线的那一部分在图中缺失了。

We can partly explain this result by looking at the expected update to the LoRA matrix after the very first training update. We can think of the LoRA product BABABA as the sum of rrr rank-1 outer products: BA=∑i=1rbiaiT=∑i=1rΔiBA = \sum_{i=1}^r b_i a_i^T = \sum_{i=1}^r \Delta_iBA=∑i=1r​bi​aiT​=∑i=1r​Δi​, where we define Δi=biaiT\Delta_i = b_i a_i^TΔi​=bi​aiT​. Here, ∂Loss/∂Δi\partial \text{Loss}/\partial \Delta_i∂Loss/∂Δi​ is the same for all iii; however the gradients ∂Loss/∂bi\partial \text{Loss}/\partial b_i∂Loss/∂bi​ and ∂Loss/∂ai\partial \text{Loss}/\partial a_i∂Loss/∂ai​ will depend on the initialization (∂Loss/∂bi\partial \text{Loss}/\partial b_i∂Loss/∂bi​ depends on aia_iai​, for example). Since the initialization of aia_iai​ and bib_ibi​ do not depend on rank, it follows that E[Δi]\mathbb{E}[\Delta_i]E[Δi​] is the same for all iii and does not depend on rank. At the first step of training, the expected update from each of these terms is equal and independent of the rank. It follows that (1/r)∑i=1rΔi(1/r)\sum_{i=1}^r \Delta_i(1/r)∑i=1r​Δi​ is just a sample average of rrr terms with the same expectation, so the expectation of the average, i.e., the change to the adapter (1/r)BA(1/r)BA(1/r)BA, doesn’t depend on the rank.

> **译**：通过观察第一次训练更新后 LoRA 矩阵的期望更新，我们可以部分解释这一结果。我们可以将 LoRA 乘积 \(BA\) 视为 \(r\) 个秩为 1 的外积之和：\(BA = \sum_{i=1}^r b_i a_i^T = \sum_{i=1}^r \Delta_i\)，其中我们定义 \(\Delta_i = b_i a_i^T\)。这里，\(\partial \text{Loss}/\partial \Delta_i\) 对于所有 \(i\) 都是相同的；然而，梯度 \(\partial \text{Loss}/\partial b_i\) 和 \(\partial \text{Loss}/\partial a_i\) 将取决于初始化（例如，\(\partial \text{Loss}/\partial b_i\) 取决于 \(a_i\)）。由于 \(a_i\) 和 \(b_i\) 的初始化不依赖于秩，因此可以得出结论：\(\mathbb{E}[\Delta_i]\) 对于所有 \(i\) 都是相同的，并且不依赖于秩。在训练的第一步中，来自这些项中每一项的期望更新是相等的，且与秩无关。由此可见，\((1/r)\sum_{i=1}^r \Delta_i\) 只是具有相同期望的 \(r\) 个项的样本平均值，因此平均值的期望值（即对适配器的修改 \((1/r)BA\)）并不取决于秩。

### Parametrization invariances

There are four hyperparameters potentially applicable to LoRA:

> **译**：可能有 4 个超参数适用于 LoRA：

-

The scale factor ααα which appears in α/rα / rα/r.

> **译**：出现在 \(\alpha / r\) 中的缩放因子 \(\alpha\)。

-

The learning rate for the down-projection matrix AAA, LRALR_ALRA​

> **译**：降维矩阵 \(A\) 的学习率 \(LR_A\)。

-

The learning rate for the up-projection matrix BBB, LRBLR_BLRB​.

> **译**：升维矩阵 \(B\) 的学习率 \(LR_B\)。

-

The initialization scale of matrix AAA, initA\text{init}_AinitA​. For a random initialization, this is the standard deviation of AAA’s initial elements. Matrix BBB is initialized to zero, so there is no need to define initB\text{init}_BinitB​.

> **译**：矩阵 \(A\) 的初始化尺度 \(\text{init}_A\)。对于随机初始化，这是 \(A\) 初始元素标准差。矩阵 \(B\) 初始化为零，因此无需定义 \(\text{init}_B\)。

Having to tune four different parameters may seem overwhelming. However, invariances in the training dynamics mean that two of these are redundant, and learning behavior is determined by two. We show this invariance by noting that when training with Adam and ε=0ε = 0ε=0, theWe can extend this result to ε>0ε > 0ε>0; we need to scale it by 1/q1/q1/q because the gradients are scaled by that factor. optimization process is invariant to the following two-parameter transformation.

> **译**：必须调优四个不同的参数可能让人感到难以应付。然而，训练动态中的不变性意味着其中有两个是冗余的，学习行为由另外两个决定。我们通过以下方式证明这种不变性：在使用 Adam 且 \(\varepsilon = 0\) 进行训练时，（我们可以将此结果扩展到 \(\varepsilon > 0\) 的情况；我们需要将其按 \(1/q\) 进行缩放，因为梯度按该因子进行了缩放）优化过程对以下双参数变换具有不变性。

For p,q>0p, q > 0p,q>0:

-

α→1pq⋅αα → \frac{1}{pq} \cdot αα→pq1​⋅α

> **译**：\(\alpha \to \frac{1}{pq} \cdot \alpha\)

-

initA→p⋅initA\text{init}_A → p \cdot \text{init}_AinitA​→p⋅initA​

> **译**：\(\text{init}_A \to p \cdot \text{init}_A\)

-

LRA→p⋅LRALR_A → p \cdot LR_ALRA​→p⋅LRA​

> **译**：\(LR_A \to p \cdot LR_A\)

-

LRB→q⋅LRBLR_B → q \cdot LR_BLRB​→q⋅LRB​

> **译**：\(LR_B \to q \cdot LR_B\)

Since two degrees of freedom out of the four don’t affect the learning process, we are left with a 2D parameter space. We can choose different bases for this 2D space, such as the following one which lends itself to a straightforward interpretation:

> **译**：由于四个自由度中有两个不影响学习过程，我们最终得到了一个二维参数空间。我们可以为这个二维空间选择不同的基，例如下面这个具有直观解释的基：

-

α⋅initA⋅LRBα \cdot \text{init}_A \cdot LR_Bα⋅initA​⋅LRB​. This determines the scale of initial updates, or, equivalently, the initial slope of the learning curve. Since BBB is initialized to zero, LRALR_ALRA​ and the initial updates to AAA are irrelevant.

> **译**：\(\alpha \cdot \text{init}_A \cdot LR_B\)。这决定了初始更新的规模，或者等价地决定了学习曲线的初始斜率。由于 \(B\) 初始化为零，\(LR_A\) 以及对 \(A\) 的初始更新是无关紧要的。

-

initA/LRA\text{init}_A / LR_AinitA​/LRA​. Since Adam updates the elements of AAA by approximately LRALR_ALRA​ at each step, this timescale parameter determines the number of steps it takes to significantly transform AAA away from its initial state.

> **译**：\(\text{init}_A / LR_A\)。由于 Adam 在每一步中以大约 \(LR_A\) 的幅度更新 \(A\) 的元素，这个时间尺度参数决定了将 \(A\) 从其初始状态显著改变所需步数。

We can reinterpret some proposals from previous work on LoRA in terms of this basis.

> **译**：我们可以用这套基底重新解释先前关于 LoRA 研究中的一些提议。

LoRA+LoRA+: Efficient Low Rank Adaptation of Large Models (Hayou et al, 2024) proposes to use different LRs on AAA and BBB, with a higher rate for BBB. Expressed in terms of our basis above, increasing LRBLR_BLRB​ is equivalent to increasing initA/LRA\text{init}_A/LR_AinitA​/LRA​ so that AAA changes on a longer timescale.

> **译**：LoRA+：高效大模型低秩适应（Hayou 等，2024）提出在 \(A\) 和 \(B\) 上使用不同的学习率，其中 \(B\) 的学习率更高。用我们上面的基底来表达，提高 \(LR_B\) 相当于提高 \(\text{init}_A / LR_A\)，从而使 \(A\) 在更长的时间尺度上发生变化。

Unsloth’s LoRA Hyperparameter Guide recommends using higher values of ααα for high-rank LoRA, e.g. by avoiding the 1/r1/r1/r scaling. This is also equivalent to increasing initA/LRA\text{init}_A/LR_AinitA​/LRA​. When we increase ααα, LRALR_ALRA​ and LRBLR_BLRB​ need to be lowered in compensation to get the same update size. This in turn simply makes LRALR_ALRA​ smaller relative to initA\text{init}_AinitA​.

> **译**：Unsloth 的 LoRA 超参数指南建议在高秩 LoRA 中使用较大的 \(\alpha\) 值，例如通过避免 \(1/r\) 缩放。这同样等价于提高 \(\text{init}_A / LR_A\)。当我们增大 \(\alpha\) 时，为了获得相同的更新大小，需要等比例降低 \(LR_A\) 和 \(LR_B\)。这反过来又使得 \(LR_A\) 相对于 \(\text{init}_A\) 变得更小。

In our experiments, we used the standard parametrization used in the Huggingface peft libraryPEFT: State-of-the-art Parameter-Efficient Fine-Tuning methods (Mangrulkar et al, 2022) proposed by Hu et al: a uniform distribution for AAA with scale 1/din1/\sqrt{d_{in}}1/din​​, zero initialization for BBB, the same LR for both, and α=32α = 32α=32. We were unable to improve on these hyperparameters in our experimentation.

> **译**：在我们的实验中，我们使用了 Huggingface 的 `peft` 库（PEFT：先进的参数高效微调方法，Mangrulkar 等，2022）中由 Hu 等人提出的标准参数化方法：\(A\) 采用缩放因子为 \(1/\sqrt{d_{in}}\) 的均匀分布，\(B\) 初始化为零，两者使用相同的学习率，且 \(\alpha = 32\)。在我们的实验中，我们未能对这些超参数做出改进。

### Optimal learning rates for LoRA vs. FullFT

Our experiments showed that the optimal LR for LoRA is consistently 10x the one used for FullFT in the same application, for both supervised learning and reinforcement learning. This shows up in every U-shaped plot of performance (loss or reward) charted against learning rate. This observation should make it more straightforward to transfer learning hyperparameters from FullFT to LoRA.

> **译**：我们的实验表明，无论是在监督学习还是强化学习中，LoRA 的最优学习率始终是同一应用中全量微调（FullFT）的 10 倍。这表现在以学习率为横轴绘制的性能（损失或奖励）U 型曲线中。这一观察结果应能使学习超参数从全量微调向 LoRA 的迁移变得更为直接。

We don’t yet have an adequate theoretical explanation for this observation. We can attempt to derive this result from the facts that optimal LoRA LR is invariant to rank and that full-rank LoRA is directly comparable to FullFT. This analysis suggests a LR ratio of the model’s hidden size divided by 2⋅α2 \cdot \alpha2⋅α, which doesn’t match the empirical result of the optimal ratio being fixed at 10 independent of the base model.

> **译**：我们目前还没有对这一观察结果给出充分的理论解释。我们曾试图从“最优 LoRA 学习率对秩不变”以及“满秩 LoRA 直接可比于全量微调”这两个事实出发推导出这一结果。该分析表明，学习率之比应为模型的隐藏层维度除以 \(2 \cdot \alpha\)，这与最优比率独立于基础模型而固定为 10 的经验结果不符。

For our empirical analysis, we conducted an LR sweep of 14 different Llama and Qwen models for both LoRA and FullFT on the Tulu3 dataset. From those sweeps, we fit a function that predicts the optimal learning rate based on the model’s hidden size and an indicator of whether it’s Llama or Qwen. The functional form used was:

> **译**：为了进行实证分析，我们在 Tulu3 数据集上针对 LoRA 和全量微调对 14 种不同的 Llama 和 Qwen 模型进行了学习率网格搜索（sweep）。根据这些搜索结果，我们拟合了一个函数，该函数根据模型的隐藏层维度以及指示其为 Llama 还是 Qwen 的标志来预测最优学习率。所使用的函数形式为：

LR=MLoRA⋅(2000hidden size)model pow+LoRA pow\text{LR} = M_{\text{LoRA}} \cdot \left(\frac{2000}{\text{hidden size}}\right)^{\text{model pow} + \text{LoRA pow}}LR=MLoRA​⋅(hidden size2000​)model pow+LoRA pow

> **译**：\(\text{LR} = M_{\text{LoRA}} \cdot \left(\frac{2000}{\text{hidden size}}\right)^{\text{model pow} + \text{LoRA pow}}\)

Where:

-

MLoRAM_{\text{LoRA}}MLoRA​ is a multiplier applied when LoRA is used (1 if FullFT)

> **译**：\(M_{\text{LoRA}}\) 是使用 LoRA 时应用的乘数（若为全量微调则为 1）

-

model pow\text{model pow}model pow is an exponent adjustment, calculated separately for each model source (Llama and Qwen)

> **译**：\(\text{model pow}\) 是指数调整项，针对每个模型来源（Llama 和 Qwen）分别计算

-

LoRA pow\text{LoRA pow}LoRA pow is an additional exponent adjustment for LoRA

> **译**：\(\text{LoRA pow}\) 是针对 LoRA 的额外指数调整项

-

hidden size\text{hidden size}hidden size is the dimension of the residual stream of the model.

> **译**：\(\text{hidden size}\) 是模型残差流的维度。

We scored a predicted learning rate by using linear interpolation to predict the loss, based on the data from our sweep, and rated the parameters by summing the predicted loss over the 14 problems. Our optimization found a multiplier of 9.8 for LoRA over FullFT, and different dependence on hidden_size for Qwen3 and Llama models, but LoRA LRs had the same dependence on hidden_size as FullFT LRs, i.e., the optimization found LoRA pow=0\text{LoRA pow} = 0LoRA pow=0.

> **译**：我们利用 sweep 中的数据，通过线性插值预测损失来对预测学习率进行评分，并通过对 14 个问题的预测损失求和来评估参数。我们的优化发现，LoRA 相对全量微调的乘数为 9.8，Qwen 和 Llama 模型对 \(\text{hidden_size}\) 的依赖关系有所不同，但 LoRA 学习率对 \(\text{hidden_size}\) 的依赖关系与全量微调学习率相同，即优化发现 \(\text{LoRA pow} = 0\)。

### Learning rates in short and long runs

The typical initialization of LoRA creates an implicit schedule of change in the effective learning rate. This leads to differences between short and long training runs, and some differences in the shape of learning curves compared to FullFT.

> **译**：LoRA 的典型初始化会隐式产生一个有效学习率变化的时间表。这导致了训练短周期与长周期之间的差异，以及与全量微调相比在学习曲线形状上的一些差异。

At the start of training, BBB is initialized to zero. While BBB is very small, changes in AAA have negligible effects on the adapter BABABA which is added to the original network weights. As BBB grows larger, updates to AAA start to have a bigger impact on the network outputs, with the effective learning rate increasing over the course of training as BBB approaches AAA in scale. We found that by the end of the full training runs on the Tulu3 and OpenThoughts datasets, the BBB matrices ended up with larger spectral norms than the AAA matrices.

> **译**：在训练开始时，\(B\) 初始化为零。当 \(B\) 非常小时，\(A\) 的变化对添加到原始网络权重中的适配器矩阵 \(BA\) 的影响微乎其微。随着 \(B\) 越来越大，对 \(A\) 的更新开始对网络输出产生更大的影响，随着 \(B\) 的规模接近 \(A\)，有效学习率在整个训练过程中不断增加。我们发现，在 Tulu3 和 OpenThoughts 数据集上完成全量训练运行结束时，\(B\) 矩阵的谱范数最终大于 \(A\) 矩阵。

This implies that the optimal LR should be set higher for shorter training runs. Preliminary evidence suggests an optimal multiplier around 15x over the FullFT for short runsBased on anecdotal evidence, the higher multiplier is effective under ~100 steps or so., converging to the aforementioned 10x multiplier for longer runs.

> **译**：这意味着对于较短的训练周期，最优学习率应设置得更高。初步证据表明，对于短周期运行，相对于全量微调而言，最优乘数约为 15 倍（根据经验证据，更高的乘数在 100 步左右或以下时有效），而在较长的训练周期中则收敛到前述的 10 倍乘数。

## Discussion

We want to move beyond our empirical results to discuss some broader considerations related to LoRA performance and applicability that would be of interest to both researchers and builders.

> **译**：我们希望超越实证结果，探讨一些与 LoRA 性能和适用性相关的更广泛考量，这些内容对研究人员和工程构建者都将具有吸引力。

First, let us examine in more depth our main result, namely the two conditions under which LoRA performs similarly to full fine-tuning:

> **译**：首先，让我们更深入地审视我们的主要结果，即 LoRA 表现得类似于全量微调的两个条件：

-

LoRA is applied to all layers of the network, especially the MLP/MoE layers which house most of the parameters.

> **译**：LoRA 应用于网络的所有层，尤其是容纳了绝大部分参数的 MLP/MoE 层。

-

LoRA works well when not capacity constrained, i.e., the number of trainable parameters exceeds the amount of information to be learned, which can be estimated in terms of dataset size.

> **译**：当不受容量约束时，LoRA 表现良好，即训练参数的数量超过了要学习的信息量（可以通过数据集大小来估算）。

When (1) is satisfied, we get similar learning dynamics to FullFT at the very start of training. Then, as per (2), LoRA continues to look like FullFT until we start reaching capacity limits.

> **译**：当满足条件 (1) 时，我们在训练的最初阶段就能获得与全量微调相似的学习动态。接着，根据条件 (2)，LoRA 会持续表现得像全量微调，直到我们开始触及容量极限。

### Why LoRA might be needed on all layers

As we showed earlier, if we put LoRA on only the attention layers, we get slower learning even in the tiny-data regime.

> **译**：正如我们先前所展示的，如果我们仅将 LoRA 应用于注意力层，即使在微小数据（tiny-data）体系下，我们也会得到较慢的学习速度。

One possible explanation could come from thinking about the empirical neural tangent kernel (eNTK) as an approximation of what happens when we do a small amount of fine-tuning, following Malladi et al.A Kernel-Based View of Language Model Fine-Tuning (Malladi et al, 2022) eNTK is based on the dot products of gradients, specifically gradients gi=∂/∂θlog⁡p(tokeni∣prefixi)g_i = \partial/\partial\theta \log p(\text{token}_i | \text{prefix}_i)gi​=∂/∂θlogp(tokeni​∣prefixi​), and K(i,j)=gi⋅gjK(i, j) = g_i \cdot g_jK(i,j)=gi​⋅gj​. As a consequence, the layers with the most parameters will typically have the most influence on the kernel. The paper also points out the eNTK for LoRA is approximately the same as that for full fine-tuning, when you train all the layers. So LoRA training ≈\approx≈ eNTK(LoRA) ≈\approx≈ eNTK(FullFT) ≈\approx≈ FullFT. The approximation eNTK(LoRA) ≈\approx≈ eNTK(FullFT) only holds when we apply LoRA to the layers that contain most of the parameters which make up the dot products.

> **译**：一种可能的解释可以从经验神经切线核（eNTK）的角度来思考，它将其视为我们进行少量微调时所发生情况的近似，遵循 Malladi 等人的研究（语言模型微调的基于核的视角，Malladi 等，2022）。eNTK 基于梯度的点积，具体而言是梯度 \(g_i = \partial/\partial\theta \log p(\text{token}_i | \text{prefix}_i)\)，且 \(K(i, j) = g_i \cdot g_j\)。因此，参数最多的层通常对核的影响最大。该论文还指出，当你训练所有层时，LoRA 的 eNTK 与全量微调的 eNTK 大致相同。因此，\(\text{LoRA 训练} \approx \text{eNTK(LoRA)} \approx \text{eNTK(FullFT)} \approx \text{全量微调}\)。只有当我们把 LoRA 应用于包含构成点积的大部分参数的层时，近似关系 \(\text{eNTK(LoRA)} \approx \text{eNTK(FullFT)}\) 才能成立。

### How much capacity is needed by supervised and reinforcement learning?

Past workPhysics of Language Models: Part 3.3, Knowledge Capacity Scaling Laws (Allen-Zhu and Li, 2024) has shown that neural networks can store 2 bits per parameter. These results pertain to the maximum amount of information absorbed in the long-training limit, not to the compute efficiency or rate of learning.

> **译**：过去的研究（语言模型物理学：第 3.3 部分，知识容量缩放定律，Allen-Zhu 和 Li，2024）表明，神经网络每个参数可以存储 2 比特的信息。这些结果涉及在长训练极限下吸收的最大信息量，而与计算效率或学习速率无关。

The 2-bits-per-parameter result relied on synthetic datasets cleverly constructed to contain a precise amount of information. It’s not as straightforward to estimate the information content required for a given realistic learning problem. One classic observation is that when minimizing log-loss, the total log-loss measured during the first epoch of training provides a measurement of the dataset’s description length. That is, an upper bound for the number of bits required to memorize the dataset. LLM datasets usually have a loss of around 1 bit (0.69 nats) per token, depending on dataset and model size.

> **译**：每个参数 2比特（2-bits-per-parameter）的结果依赖于精心构建的合成数据集，这些数据集包含精确数量的信息。对于给定的现实学习问题，估计所需的信息含量并非如此直接。一个经典的观察是：当最小化对数损失（log-loss）时，在训练的第一轮（epoch）期间测得的总对数损失提供了数据集描述长度的度量。也就是说，它是记忆该数据集所需的比特数的上限。大语言模型数据集的损失通常约为每个 Token 1 比特（0.69 纳特），具体取决于数据集和模型大小。

This estimate measures the capacity required to perfectly memorize the dataset, which overestimates the actual capacity needed for “generalizable” learning that reduces log-loss on test data. Measuring the capacity requirements of supervised learning and how these interact with the number of trainable parameters is an open question for future work.

> **译**：这一估计衡量的是完美记忆数据集所需的容量，这高估了减少测试数据对数损失的“可泛化”学习所需的实际容量。衡量监督学习的容量需求以及这些需求如何与可训练参数数量相互作用，是未来研究的一个开放性问题。

For RL, we claimed that policy gradient algorithms learn roughly 1 bit of information per episode, given that there’s a single reward value at the end of the episode. This isn’t a fundamental property of RL, as other algorithms could conceivably learn a lot more from each episode. For example, model-based RL algorithms train the learning agent to predict the observations and build a world model, potentially extractingmore information per episode. The claim of 1-bit-per-episode may only apply narrowly to policy gradient algorithms.

> **译**：对于强化学习，我们曾断言：鉴于在回合（episode）结束时只有一个单一的奖励值，策略梯度算法每个回合大约能学习 1 比特的信息。这并非强化学习的基本属性，因为其他算法可以想象从每个回合中学习到更多信息。例如，基于模型的强化学习算法训练学习代理去预测观测结果并构建世界模型，从而可能每个回合提取更多信息。“每个回合 1 比特”的断言可能仅狭隘地适用于策略梯度算法。

We can sharpen the bits-counting argument in information-theoretic terms. Consider an episode, consisting of a trajectory τ\tauτ and final reward, as a message (i.e., a noisy channel) that provides some information about the unknown reward function RRR. We’ll condition on the current policy and training history and look at the mutual information between the policy gradient estimator and RRR. The REINFORCE update is G=S⋅AdvG = S \cdot \text{Adv}G=S⋅Adv with S=∇log⁡pθ(τ)S = \nabla \log p_\theta(\tau)S=∇logpθ​(τ). SSS is independent of RRR given the history, so the only RRR-dependent component is the scalar advantage.

> **译**：我们可以用信息论的术语来使比特计数论证更加精确。考虑一个由轨迹 \(\tau\) 和最终奖励组成的回合，将其视为一条消息（即噪声信道），它提供了关于未知奖励函数 \(R\) 的一些信息。我们将以当前策略和训练历史为条件，考察策略梯度估计器与 \(R\) 之间的互信息。REINFORCE 的更新公式为 \(G = S \cdot \text{Adv}\)，其中 \(S = \nabla \log p_\theta(\tau)\)。在给定历史的条件下，\(S\) 与 \(R\) 是独立的，因此唯一与 \(R\) 相关的成分是标量优势函数（advantage）。

By the data processing inequality:

> **译**：根据数据处理不等式：

I(G;R∣history)≤I((S,Adv);R∣history)=I(Adv;R∣S,history)≤H(Adv).I(G ; R | \text{history}) \leq I((S, \text{Adv}) ; R | \text{history}) = I(\text{Adv} ; R | S, \text{history}) \leq H(\text{Adv}).I(G;R∣history)≤I((S,Adv);R∣history)=I(Adv;R∣S,history)≤H(Adv).

> **译**：\(I(G;R|\text{history}) \leq I((S,\text{Adv});R|\text{history}) = I(\text{Adv};R|S,\text{history}) \leq H(\text{Adv})\)。

If we quantize the advantage into BBB bins, then H(Adv)≲log⁡(B)H(\text{Adv}) \lesssim \log(B)H(Adv)≲log(B). That is, the number of bits of useful information gleaned per episode is O(1)O(1)O(1), independent of model size. These bits tell us which member of a discrete set of reward functions (or, equivalently, optimal-policy classes) we’re in. This analysis of mutual information mirrors what’s used in some theoretical analysis of optimization algorithms.Information Complexity of Black-Box Convex Optimization: A New Look via Feedback Information Theory (Raginsky and Rakhlin, 2009) Note that this estimate is an upper bound on the information absorbed by training; the actual amount learned will depend on the policy initialization and other details. For example, if we initialize with a policy that doesn’t get any reward, then the entropy of the advantage is zero (not log(B)), and it won’t learn anything.

> **译**：如果我们把优势函数量化成 \(B\) 个箱（bins），那么 \(H(\text{Adv}) \lesssim \log(B)\)。也就是说，每个回合收集到的有用信息的比特数是 \(O(1)\) 的，与模型大小无关。这些比特告诉我们，我们处于离散奖励函数集（或等价的、最优策略类集）中的哪一个成员。这种对互信息的分析反映了某些优化算法理论分析中所使用的方法。黑箱凸优化的信息复杂度：通过反馈信息理论的新视角（Raginsky 和 Rakhlin，2009 年）。请注意，这一估计是训练所吸收信息的上限；实际学到的量将取决于策略初始化和其他细节。例如，如果初始化的策略根本无法获得任何奖励，那么优势函数的熵就是零（而不是 \(\log(B)\)），并且它学不到任何东西。

### Compute efficiency advantage of LoRA

Our experiments above measured learning progress against the number of training steps, but we may also be interested in the compute efficiency of different methods. We calculate that LoRA takes slightly more than ⅔ of the FLOPs that full fine-tuning does per pass. As a result, it will often outperform FullFT on compute efficiency overall.

> **译**：我们上面的实验测量了针对训练步数的学习进展，但我们可能也对不同方法的计算效率感兴趣。我们计算得出，对于每次前向-后向传递，LoRA 消耗的 FLOPs 略多于全量微调（FullFT）的 \(\frac{2}{3}\)。因此，它在整体计算效率上通常会优于全量微调。

We derive this ⅔ ratio by analyzing the FLOPs used in the forward–backward pass on a given weight matrix. These operations account for the vast majority of FLOPs in neural network models. We use the following notation:

> **译**：我们通过分析给定权重矩阵上前向-后向传递中使用的 FLOPs 来推导这一 \(\frac{2}{3}\) 的比例。这些操作占了神经网络模型中绝大部分的 FLOPs。我们使用以下符号：

- W∈RN×NW \in \mathbb{R}^{N \times N}W∈RN×N is a weight matrix
- x∈RNx \in \mathbb{R}^Nx∈RN is an input vector
- y=Wx∈RNy = Wx \in \mathbb{R}^Ny=Wx∈RN is an output vector
- xˉ,yˉ∈RN\bar{x}, \bar{y} \in \mathbb{R}^Nxˉ,yˉ​∈RN are the gradients of the loss with respect to xxx and yyy, computed in the backward pass
- Wˉ∈RN×N\bar{W} \in \mathbb{R}^{N \times N}Wˉ∈RN×N is the gradient of the loss with respect to WWW

Full fine-tuning performs the following operations:

> **译**：全量微调执行以下操作：

Forward

- y=Wxy = Wxy=Wx (N2N^2N2 multiply–adds)

Backward

- xˉ=WTyˉ\bar{x} = W^T \bar{y}xˉ=WTyˉ​ (N2N^2N2 multiply–adds)
- Wˉ+=xyˉT\bar{W} \mathrel{+}= x \bar{y}^TWˉ+=xyˉ​T (N2N^2N2 multiply–adds)

The forward pass requires N2N^2N2 multiply-adds, and the backward pass requires another 2⋅N22 \cdot N^22⋅N2 for 3N23N^23N2 total. Training, which requires both, thus uses 3 times the FLOPs of forward-only inference.

> **译**：前向传递需要 \(N^2\) 次乘加运算，后向传递需要另外的 \(2 \cdot N^2\) 次，总计 \(3N^2\) 次。因此，同时需要这两者的训练所使用的 FLOPs 是仅前向推理的 3 倍。

With LoRA, we replace WWW by W+BAW + BAW+BA, where B∈RN×RB \in \mathbb{R}^{N \times R}B∈RN×R and A∈RR×NA \in \mathbb{R}^{R \times N}A∈RR×N, with R≪NR \ll NR≪N. Since we only update Aˉ\bar{A}Aˉ and Bˉ\bar{B}Bˉ, we replace the third step of updating Wˉ\bar{W}Wˉ with a much cheaper operation. AAA and BBB are N⋅RN \cdot RN⋅R matrices, so the full forward-backward computation on each requires 3NR3NR3NR multiply-adds instead of 3N23N^23N2 for WWW. The total for both is 6NR6NR6NR. We also perform the forward-backward pass on WxWxWx and xˉ\bar{x}xˉ, equivalent to the first two steps of FullFT. The total number of multiply-adds is 2N2+6NR2N^2 + 6NR2N2+6NR. With R≪NR \ll NR≪N, this is slightly more than 23\frac{2}{3}32​ of 3N23N^23N2.

> **译**：在使用 LoRA 时，我们将 \(W\) 替换为 \(W + BA\)，其中 \(B \in \mathbb{R}^{N \times R}\) 且 \(A \in \mathbb{R}^{R \times N}\)，并且 \(R \ll N\)。由于我们只更新 \(\bar{A}\) 和 \(\bar{B}\)，我们用一个开销小得多的操作来代替更新 \(\bar{W}\) 的第三步。\(A\) 和 \(B\) 是 \(N \cdot R\) 的矩阵，因此对每个矩阵进行完整的前向-后向计算需要 \(3NR\) 次乘加运算，而不是 \(W\) 的 \(3N^2\) 次。两者的总和为 \(6NR\)。我们还对 \(Wx\) 和 \(\bar{x}\) 执行前向-后向传递，这相当于全量微调的前两步。乘加运算的总数为 \(2N^2 + 6NR\)。由于 \(R \ll N\)，这略多于 \(3N^2\) 的 \(\frac{2}{3}\)。

If we plotted LoRA performance over FLOPsThis analysis omits FLOPs used for attention, which could be significant in long-context settings. instead of training steps, it would show a clear advantage over FullFT.

> **译**：如果我们绘制 LoRA 性能与 FLOPs 的关系图（本分析忽略了注意力机制所使用的 FLOPs，在长文本场景中这可能很显著），而不是与训练步数的关系图，它将显示出对全量微调的明显优势。

### Open questions

There are several questions related to our results that we would love to see investigated in the future:

> **译**：关于我们的结果，有几个问题我们非常希望未来能得到进一步研究：

-

Sharpening our predictions of LoRA performance and the precise conditions under which it matches full fine-tuning. We have roughly characterized the regime of equal performance and can estimate the required capacity in terms of tokens or episodes, but we can’t yet make accurate forecasts.

> **译**：提高我们对 LoRA 性能及其与全量微调相匹配的精确条件的预测精度。我们已经大致描述了性能相等的区间，并且可以按 Token 或回合来估计所需的容量，但我们目前还无法做出准确的预测。

-

Our theoretical understanding of LoRA learning rates and training dynamics is limited. A fuller theory that explains the ratio between LoRA and FullFT learning rates would be valuable.

> **译**：我们对 LoRA 学习率和训练动态的理论理解还很有限。一个能够解释 LoRA 与全量微调学习率之间比例关系的更完善理论将极具价值。

-

How do LoRA variants such as PiSSAPiSSA: Principal Singular Values and Singular Vectors Adaptation of Large Language Models (Meng, Wang & Zhang, 2024) perform when measured according to the methodology in this article?

> **译**：当根据本文的方法论进行衡量时，诸如 PiSSAPA（大模型的奇异值与奇异向量自适应，Meng, Wang & Zhang, 2024）等 LoRA 变体表现如何？

-

There are various options for applying LoRA to MoE layers. LoRA users would benefit from an investigation into how well they perform, and how compatible each approach is with methods like tensor parallelism and expert parallelism that are important for large MoE models.

> **译**：将 LoRA 应用于混合专家（MoE）层有各种可选方案。LoRA 用户将受益于一项研究，该研究旨在探讨它们的性能表现如何，以及每种方法与对大型 MoE 模型至关重要的张量并行（tensor parallelism）和专家并行（expert parallelism）等方法的兼容性如何。

## Closing thoughts

At Thinking Machines, we believe in the power of fine-tuning to advance AI usefulness in many domains of expertise. Our interest in LoRA is driven by a goal of making this power widely accessible and easily customizable to specific needs.

> **译**：在 Thinking Machines，我们坚信微调在提升各专业领域的 AI 实用性方面的力量。我们对 LoRA 的兴趣源于一个目标：让这种力量能够被广泛访问，并轻松针对特定需求进行定制。

Aside from its practical uses, research on LoRA has also led us to deeper investigations of model capacity, dataset complexity, and sample efficiency. Looking at how learning speed and performance depend on capacity provides a lens for studying fundamental questions in machine learning. We look forward to advancing this study in the future.

> **译**：除了其实际用途之外，对 LoRA 的研究还引导我们对模型容量、数据集复杂度和样本效率进行了更深入的探究。观察学习速度和性能如何依赖于容量，为研究机器学习中的根本问题提供了一个透视镜。我们期待在未来推进这一研究。

## Acknowledgements

We thank Dan Alexander Biderman, Weizhu Chen, Daniel Han, and Sadhika Malladi for their insightful feedback on an earlier draft of this post.

> **译**：感谢 Dan Alexander Biderman、Weizhu Chen、Daniel Han 和 Sadhika Malladi 对本文早期草稿提出的深刻反馈。

## Citation

Please cite this work as:

> **译**：请按如下方式引用本工作：

Schulman, John and Thinking Machines Lab, "LoRA Without Regret",Thinking Machines Lab: Connectionism, Sep 2025.

> **译**：Schulman, John and Thinking Machines Lab, "LoRA Without Regret",Thinking Machines Lab: Connectionism, Sep 2025.

Or use the BibTeX citation:

> **译**：或使用 BibTeX 引用：

@article{schulman2025lora, author = {John Schulman and Thinking Machines Lab}, title = {LoRA Without Regret}, journal = {Thinking Machines Lab: Connectionism}, year = {2025}, note = {https://thinkingmachines.ai/blog/lora/}, doi = {10.64434/tml.20250929},}

> **译**：@article{schulman2025lora, author = {John Schulman and Thinking Machines Lab}, title = {LoRA Without Regret}, journal = {Thinking Machines Lab: Connectionism}, year = {2025}, note = {https://thinkingmachines.ai/blog/lora/}, doi = {10.64434/tml.20250929},}
