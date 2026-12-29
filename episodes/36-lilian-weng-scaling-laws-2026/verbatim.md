# Scaling Laws, Carefully (Lilian Weng) · 原文全文

> **来源说明**：源自官方原文全文（https://lilianweng.github.io/posts/2026-06-24-scaling-laws/）
>
> **阅读导航**：本页为 100% 完整原始文本（零删减，支持上方关键词检索跳转）。快速把握核心结论请切换 [[tab:digest|精华摘要]]，图文结构化精读请切换 [[tab:transcript|精编全文]]，人物与概念速查见 [[tab:glossary|人物与术语]]。

---

Table of Contents

> **译**：目录
- Early days: ML loss predictability
- Scaling Laws in Data-Infinite Region
- Kaplan et al.’s Scaling Laws
- Chinchilla Scaling Laws
- Method 1: Fix model sizes, vary the token budget
- Method 2: IsoFLOP profiles
- Method 3: Parametric fit
- Reconciling Kaplan and Chinchilla
- Why power law?
- Scaling Laws in Data-Limited Region
- Trickiness of Fitting Scaling Laws in Reality
- Toy simulation
- Citation
- References

Scaling laws are one of the most critical empirical findings in deep learning. The observation is simple in form: the training loss $L$ decreases predictably as we scale up model size $N$, dataset size $D$, and compute $C$, following a power-law curve, which appears as a straight line on a log-log plot. We can view scaling laws as a framework for describing the relationship between compute, loss, model size and data; at its core, it is about how to allocate precious compute optimally between $N$ and $D$.

> **译**：缩放律（Scaling laws）是深度学习中最具指导意义的经验发现之一。其观察形式非常简单：随着模型规模 \(N\)、数据集大小 \(D\) 和计算资源 \(C\) 的扩大，训练损失 \(L\) 会遵循幂律曲线（power-law curve）以可预测的方式下降，在双对数坐标图上表现为一条直线。我们可以将缩放律视为一个描述计算、损失、模型大小与数据之间关系的框架；其核心在于如何在 \(N\) 和 \(D\) 之间最优地分配宝贵的计算资源。

This predictability makes scaling laws highly valuable in practice. A common workflow is to fit scaling laws on a handful of small runs and then extrapolate to estimate the token and compute requirements for larger models.

> **译**：这种可预测性使缩放律在实践中极具价值。一个常见的工作流程是在少量的小规模运行上拟合缩放律，然后进行外推，以估计更大模型所需的 token 数量和计算资源。

 | Symbol | Note

 | $N$ | Model size, measured in parameter count.

 | $D$ | Training dataset size, usually measured in token count.

 | $C$ | Training compute in FLOPs. As a useful approximation, $C \approx 6ND$ (Kaplan et al. 2020), where $2ND$ accounts for the forward pass and $4ND$ for backpropagation.

 | $E$ | Irreducible loss

 | $L, \hat{L}(.)$ | Test loss / test loss prediction function; can also refer to training loss, since they are strongly correlated.

 | $\epsilon$ | Generalization error.

# Early days: ML loss predictability#

The predictability of generalization error with scale had already been investigated before scaling laws became a mainstream concept.

> **译**：在缩放律成为主流概念之前，研究人员就已经对泛化误差随规模变化的预测性进行了探讨。

Amari et al. (1992) derived four types of learning curves using a Bayesian approach and the annealed approximation.

> **译**：Amari 等人（1992）利用贝叶斯方法和退火近似推导出了四种类型的学习曲线。

- Deterministic learning algorithm, noiseless data, one unique solution: $\epsilon \sim c \cdot D^{-1}$, where $c$ is some constant.
- Deterministic learning algorithm, noiseless data, multiple equivalent solutions: $\epsilon \sim c \cdot D^{-2}$; the learning is faster with each new data point, because the model only learns the optimal manifold of parameters, instead of finding the single solution point.
- Deterministic learning algorithm, noisy data: $\epsilon \sim c \cdot D^{-1/2}$; noises in data make learning harder.
- Stochastic learning algorithm, noisy data: $\epsilon \sim c \cdot D^{-1} + E$; here the irreducible loss $E$ is the residual error that a stochastic learner cannot reduce further, for example when the model runs out of capacity on large data. All four types of learning curves follow a power law: $$ \epsilon \sim c \cdot D^\alpha + E $$

where $E$ can be 0 and $\alpha = -2, -1, -1/2$. Although their theoretical setup is based on a simplified binary classification task, it points in a useful direction for building empirical ML loss prediction models.

> **译**：其中 \(E\) 可以为 0，且 \(\alpha = -2, -1, -1/2\)。尽管其理论设定基于一个简化的二分类任务，但它为构建经验性机器学习损失预测模型指明了一个有用的方向。

One of the earliest empirical studies by Hestness et al. (2017) explained the relationship between generalization error, model size and data. For a given training data size, they identified the best-fit model size via grid search and then plotted loss against training dataset size. Across four different domains in deep learning (neural machine translation, image classification, language modeling, and speech recognition), a recurring pattern was observed where:

> **译**：Hestness 等人（2017）做出的早期实证研究之一阐明了泛化误差、模型大小与数据之间的关系。对于给定的训练数据规模，他们通过网格搜索确定了最佳拟合的模型大小，然后绘制了损失随训练数据集大小变化的曲线。在深度学习的四个不同领域（神经机器翻译、图像分类、语言建模和语音识别）中，观察到一个反复出现的规律：

- Generalization error scales as a power law across a set of factors (e.g. data size).
- Model improvements shift the error curve but do not seem to affect the power-law exponent.
- Interestingly, architecture changes the offset ($E$) of the power-law fit but does not change the exponent ($\alpha$). The slope of the power law appears to be a property of the problem domain rather than the model architecture.
- The number of model parameters $N$ needed to fit a dataset of size $D$ also scales as a power law.Learning curves for (Left) Deep-Speech-2 (DS2) and attention speech model and for (Right) DS2 models of various sizes. The losses of small models plateau when training data becomes large. (Image source: Hestness et al. 2017)

A conceptual illustration breaks the learning curve into three stages. In the small-data region, when there are not enough learning signals, the model performs only slightly better than random guessing. In the middle (“power-law region”), we observe a power-law relationship between loss, data, and model size. The final irreducible-error region can be attributed to factors such as noise in the data.

> **译**：概念示意图将学习曲线划分为三个阶段。在小数据区域，当学习信号不足时，模型的表现仅略好于随机猜测；在中间的“幂律区域”，我们观察到损失、数据与模型大小之间存在幂律关系；最后的不可约误差区域则可归因于数据中的噪声等因素。

Illustration of power-law learning curve phases. (Image source: Hestness et al. 2017)

> **译**：幂律学习曲线各阶段示意图。（图片来源：Hestness 等人，2017）

Rosenfeld et al. (2020) pushed this further by trying to model error as a joint function of both model size $N$ and data size $D$, across a diverse set of architectures (ResNet, WRN, LSTM, Transformer) and optimizers (Adam, SGD variants). Empirically they observed that, holding one axis fixed, the error decays as a power law in the other:

> **译**：Rosenfeld 等人（2020）通过在各种不同的架构（ResNet、WRN、LSTM、Transformer）和优化器（Adam、SGD 变体）上，尝试将误差建模为模型大小 \(N\) 和数据规模 \(D\) 的联合函数，将这一研究推向了深入。他们通过经验观察到，固定一个轴不动，误差会随另一个轴呈幂律衰减：

 $$ \hat{L}(D,N) \approx \frac{A}{N^{\alpha}} + E_N,\quad \hat{L}(D,N) \approx \frac{B}{D^{\beta}} + E_D $$

> **译**：\(\hat{L}(D,N) \approx \frac{A}{N^{\alpha}} + E_N,\quad \hat{L}(D,N) \approx \frac{B}{D^{\beta}} + E_D\)

which can be combined into a joint form:

> **译**：两者可以组合为一个联合形式：

 $$ \hat{L}(D, N) \approx \frac{A}{N^{\alpha}} + \frac{B}{D^{\beta}} + E $$

> **译**：\(\hat{L}(D, N) \approx \frac{A}{N^{\alpha}} + \frac{B}{D^{\beta}} + E\)

where $A > 0, B > 0, \alpha \geq 0, \beta \geq 0$ are scalar constants and $E$ is not dependent on either $N$ or $D$.

> **译**：其中 \(A > 0, B > 0, \alpha \geq 0, \beta \geq 0\) 是标量常数，而 \(E\) 与 \(N\) 和 \(D\) 均无关。

A 3D contour plot of data size, model size and generalization error in log-log-log scale. Blue dots are derived from empirical experiments and the surface is a linear interpolation between blue dots. (Image source: Rosenfeld et al. 2020)

> **译**：数据规模、模型大小和泛化误差在三对数（log-log-log）尺度下的 3D 等高线图。蓝色圆点来源于实证实验，曲面则是蓝色圆点之间的线性插值。（图片来源：Rosenfeld 等人，2020）

Thus, they can build a prediction model in the form of a simple parametric function with $\boldsymbol{\theta} = \langle A, B, E, \alpha, \beta \rangle$ to predict the expected loss for $(D, N)$ > certain thresholds by only training on a set of smaller training configs, $(D, N)$ < certain thresholds.

> **译**：因此，他们可以通过训练一组较小的训练配置（\((D, N) <\) 某些阈值），构建一个包含参数 \(\boldsymbol{\theta} = \langle A, B, E, \alpha, \beta \rangle\) 的简单参数化函数预测模型，从而预测满足 \((D, N) >\) 某些阈值时的期望损失。

Fitting the parametric error model on small-scale configurations and extrapolating to larger model/data regimes: (a) Illustration of the experiment setup; Experiment results on (b) ImageNet, (c) WikiText-103 and (d) CIFAR100 Error estimation with three architectures (WRN, VGG, DenseNet) and two optimizers (SGD, Adam). (Image source: Rosenfeld et al. 2020)

> **译**：在小规模配置上拟合参数化误差模型并外推至更大的模型/数据区制：（a）实验设置示意图；在（b）ImageNet、（c）WikiText-103 和（d）CIFAR100 上的实验结果，展示了使用三种架构（WRN、VGG、DenseNet）和两种优化器（SGD、Adam）的误差估计。（图片来源：Rosenfeld 等人，2020）

Side note: These early works lean on classical learning-theory intuition like the VC dimension (the cardinality of the largest set of points a model can shatter) as a proxy for capacity, but in modern deep learning work the VC dimension is often too coarse to explain the behavior and the empirical power laws turned out to be much cleaner and more practical than the worst-case bounds that theory provides.

> **译**：旁白注：这些早期工作依赖于诸如 VC 维（模型能打碎的最大点集的基数）等经典学习理论直觉作为容量的代理指标，但在现代深度学习工作中，VC 维往往过于粗糙，无法解释实际行为，而经验幂律则比理论提供的最坏情况界限要干净得多、也实用得多。

# Scaling Laws in Data-Infinite Region#

## Kaplan et al.’s Scaling Laws#

Kaplan et al. (2020) popularized the concept of scaling laws in the language modeling community. They found that the cross-entropy test loss $L$ scales as a power law with each of model size $N$ (excluding embedding layers), dataset size $D$, and training compute $C$ across many orders of magnitude. The findings are aligned with early work in the last section, but Kaplan et al. formalized the concept with a focus on Transformer language models and empirical experimentation at a larger scale, with model size ranging from 768M to 1.5B non-embedding parameters and dataset size from 22M to 23B tokens. All training runs in the paper used a learning rate schedule with a 3000 step linear warmup, followed by a cosine decay to zero.

> **译**：Kaplan 等人（2020）在语言建模社区中普及了缩放律的概念。他们发现，在跨越多个数量级的范围内，交叉熵测试损失 \(L\) 随模型大小 \(N\)（不含嵌入层）、数据集大小 \(D\) 和训练计算量 \(C\) 的变化均呈幂律缩放。这些发现与上一节中的早期工作相一致，但 Kaplan 等人将该概念形式化，聚焦于 Transformer 语言模型并在更大规模下进行了实证实验，其模型大小范围从 7.68 亿到 15 亿个非嵌入参数，数据集大小从 2200 万到 230 亿个 token。论文中的所有训练运行均采用了包含 3000 步线性预热（linear warmup）的学习率调度，随后余弦衰减（cosine decay）至零。

List of key findings:

> **译**：关键发现列表：

- The loss $L$ scales as a power law with $N$, $D$, and $C$ individually; for optimal performance all three must scale in tandem.
- Training curves follow predictable power laws whose parameters are roughly independent of model size.
- Larger models are more sample-efficient, meaning that they reach a given loss with fewer optimization steps and fewer data points than small models.
- Architectural details (width, aspect ratio, etc.) matter less than sheer scale.
- Train loss and test loss are positively correlated. (Sounds trivial but this is the foundation for pretraining work. On the other hand, whether pretraining loss improvement transfers to posttraining evaluation needs separate studies.)
- Given a fixed compute budget, it is more efficient to train a very large model and stop before convergence than to train a smaller model all the way to convergence. This finding is where the Chinchilla scaling laws (the next section) disagree: Kaplan et al. overestimated the optimal model size as their fitted exponent was larger.

They summarize the joint dependence on $N$ and $D$ in a single equation:

> **译**：他们用一个方程总结了对 \(N\) 和 \(D\) 的联合依赖关系：

 $$ \hat{L}(N,D) = \left[ \left(\frac{a}{N}\right)^{\frac{\alpha}{\beta}} + \frac{b}{D} \right]^{\beta} $$

> **译**：\(\hat{L}(N,D) = \left[ \left(\frac{a}{N}\right)^{\frac{\alpha}{\beta}} + \frac{b}{D} \right]^{\beta}\)

A nice consequence of this form is that the extent of overfitting (i.e. model is complex or data is small) depends predominantly on the ratio $N^{\alpha / \beta} / D$, which indicates that the data needs to grow in a specific proportion to the growth of the model size to avoid training being data-limited.

> **译**：这种形式的一个良好推论是，过拟合的程度（即模型过于复杂或数据量过小）主要取决于比率 \(N^{\alpha / \beta} / D\)，这表明数据需要与模型大小的增长保持特定比例增长，以避免训练陷入数据受限（data-limited）的状态。

Test loss as a power law in compute, dataset size, and parameters, spanning many orders of magnitude. (Image source: Kaplan et al. 2020)

> **译**：跨越多个数量级的计算量、数据集大小和参数量的幂律测试损失。（图片来源：Kaplan 等人，2020）

The most influential and, in hindsight, most contested conclusion was the compute-optimal allocation. Kaplan et al. found $N_\text{opt} \propto C^{0.73}$ and concluded that model size should grow faster than dataset size. Concretely, for a 10x increase in compute they suggested scaling the model size by ~5.5x but the training tokens by only ~1.8x. The Chinchilla paper would later overturn this recommendation, arguing that it leaves large models badly undertrained.

> **译**：最具影响力、事后看来也最具争议的结论是计算最优分配。Kaplan 等人发现 \(N_\text{opt} \propto C^{0.73}\)，并得出结论：模型大小的增长速度应快于数据集大小。具体而言，对于计算量 10 倍的增长，他们建议将模型大小扩大约 5.5 倍，但训练 token 仅扩大约 1.8 倍。后来的 Chinchilla 论文推翻了这一建议，认为这会导致大模型严重训练不足（undertrained）。

Another useful analysis in Kaplan et al. approximates the number of training FLOPs needed based on $D$ and $N$. Each multiply-add is counted as ~2 FLOPs.

> **译**：Kaplan 等人中的另一项有用分析是根据 \(D\) 和 \(N\) 近似计算所需的训练 FLOP 数。每次乘加运算（multiply-add）计为约 2 个 FLOP。

Parameter and compute estimation for different Transformer architectural components, given the number of layers $n_\text{layer}$, model width $d_\text{model}$ (= $d_\text{embed}$; the notation is inconsistent in the original table), dimension of feed-forward layer $d_\text{ff}$ (often equivalent to $4 d_\text{model}$, attention dimension $d_\text{attn}$ (often equivalent to $d_\text{model}$), the context length $n_\text{ctx}$ and the vocabulary size $n_\text{vocab}$. (Image source: Kaplan et al. 2020)

> **译**：针对不同的 Transformer 架构组件的参数和计算量估计，给定层数 \(n_\text{layer}\)、模型宽度 \(d_\text{model}\)（= \(d_\text{embed}\)；原表中符号不一致）、前馈层维度 \(d_\text{ff}\)（通常等价于 \(4d_\text{model}\)）、注意力维度 \(d_\text{attn}\)（通常等价于 \(d_\text{model}\)）、上下文长度 \(n_\text{ctx}\) 以及词表大小 \(n_\text{vocab}\)。（图片来源：Kaplan 等人，2020）

Given a standard config where $d_\text{attn} = d_\text{model} = d_\text{ff}/4$, and excluding embedding layers from $N$ and the per-token forward compute:

> **译**：给定一个标准配置，其中 \(d_\text{attn} = d_\text{model} = d_\text{ff}/4\)，且在计算 \(N\) 和单 token 前向计算量时排除嵌入层：

 $$ \begin{align} N &= n_\text{layer} d_\text{model} 3 d_\text{attn} + n_\text{layer} d_\text{attn} d_\text{model} + n_\text{layer} 2 d_\text{model} d_\text{ff} & \small{\text{; no embedding layer}} \\ &= 2\;n_\text{layer} d_\text{model}(2d_\text{attn} + d_\text{ff}) & \\ &= 12\;n_\text{layer} d_\text{model}^2 & \\ \\ C_\text{fwd} &= 2 n_\text{layer} (d_\text{model} 3 d_\text{attn} + n_\text{ctx}d_\text{attn} + d_\text{attn}d_\text{embed} + 2 d_\text{model} d_\text{ff}) & \\ &= 2 n_\text{layer} (12 d_\text{model}^2 + n_\text{ctx}d_\text{attn}) & \\ &= 2N + 2 n_\text{layer}n_\text{ctx}d_\text{attn} & \\ &\approx 2N \quad\quad \small{\text{; assuming }n_\text{ctx} < 12 d_\text{model} \text{ and the }n_\text{ctx}\text{ term is relatively small.}}\\ \end{align} $$

> **译**：$$ \begin{align} N &= n_\text{layer} d_\text{model} 3 d_\text{attn} + n_\text{layer} d_\text{attn} d_\text{model} + n_\text{layer} 2 d_\text{model} d_\text{ff} & \small{\text{; 不含嵌入层}} \\ &= 2\;n_\text{layer} d_\text{model}(2d_\text{attn} + d_\text{ff}) & \\ &= 12\;n_\text{layer} d_\text{model}^2 & \\ \\ C_\text{fwd} &= 2 n_\text{layer} (d_\text{model} 3 d_\text{attn} + n_\text{ctx}d_\text{attn} + d_\text{attn}d_\text{embed} + 2 d_\text{model} d_\text{ff}) & \\ &= 2 n_\text{layer} (12 d_\text{model}^2 + n_\text{ctx}d_\text{attn}) & \\ &= 2N + 2 n_\text{layer}n_\text{ctx}d_\text{attn} & \\ &\approx 2N \quad\quad \small{\text{; 假设 }n_\text{ctx} < 12 d_\text{model} \text{ 且 }n_\text{ctx}\text{ 项相对较小。}}\\ \end{align} $$

Then we count backward-pass FLOPs as twice the forward-pass FLOPs, because backpropagation runs two matrix multiplications, for gradients with respect to the input activations and the weights, respectively. Thus, in total, the training FLOPs per token are approximately $6N$, and the total FLOPs for training over $D$ tokens are $C \approx 6ND$.

> **译**：然后，我们将反向传播的 FLOPs 计为前向传播 FLOPs 的两倍，因为反向传播执行了两次矩阵乘法，分别用于计算相对于输入激活值和权重的梯度。因此，总体而言，每个 token 的训练 FLOPs 大约为 $6N$，在 $D$ 个 token 上进行训练的总 FLOPs 为 $C \approx 6ND$。

## Chinchilla Scaling Laws#

The Chinchilla paper (Hoffmann et al. 2022) studied the relationship between the optimal model size $N$ (total parameters, including embeddings) and the number of tokens $D$ under a fixed compute budget $C$ with a more careful experimental design and arrived at a somewhat different answer from Kaplan et al..

> **译**：Chinchilla 论文（Hoffmann 等人，2022年）在更严谨的实验设计下，研究了在固定算力预算 $C$ 的情况下，最优模型大小 $N$（总参数量，包括嵌入层）与 token 数量 $D$ 之间的关系，并得出了与 Kaplan 等人有所不同的结论。

You should know how chinchilla looks 😊 (Image source: ChatGPT generated)

> **译**：你应该知道 chinchilla 长什么样 😊（图片来源：ChatGPT 生成）

The central question is on the best strategy to allocate resources given a constraint $\text{FLOPs}(N, D) = C \approx 6ND$. In other words, when we have only limited FLOPs (a given number of GPUs running for a given period of time), how should we choose between more data tokens and more model parameters?

> **译**：核心问题是在给定约束 $\text{FLOPs}(N, D) = C \approx 6ND$ 的情况下，资源分配的最佳策略是什么。换句话说，当我们只有有限的算力（在一段给定时间内运行的固定数量 GPU）时，我们应该如何在更多的数据 token 和更多的模型参数之间进行选择？

 $$ N_\text{opt}(C), D_\text{opt}(C) = \operatorname*{arg\,min}_{\text{s.t. } \text{FLOPs}(N,D) = C} \hat{L}(N, D) $$

> **译**：$$ N_\text{opt}(C), D_\text{opt}(C) = \operatorname*{arg\,min}_{\text{s.t. } \text{FLOPs}(N,D) = C} \hat{L}(N, D) $$

The Chinchilla paper presented three neatly designed methods for scaling laws fitting.

> **译**：Chinchilla 论文提出了三种精心设计的缩放律拟合方法。

The empirical experiments scanned over 400 models, with sizes from 70M to over 16B parameters and training tokens from 5B to 500B. The experiments were under the assumption that every training token is unique (the infinite-data regime). All runs used a cosine learning-rate schedule decaying by 10x over the training horizon. Sweeping over model sizes traces out the compute-optimal frontier.

> **译**：实证实验扫描了 400 多个模型，参数量从 70M 到超过 16B 不等，训练 token 从 5B 到 500B 不等。实验基于每个训练 token 都是唯一的假设（无限数据区）。所有运行都采用了余弦学习率调度，在训练周期内衰减 10 倍。对模型大小进行扫描勾勒出了算力最优边界（compute-optimal frontier）。

### Method 1: Fix model sizes, vary the token budget#

For each parameter count $N$, train several runs with different token budgets, and record the minimal loss achieved per FLOP budget $C$.

> **译**：对于每个参数量 $N$，使用不同的 token 预算进行多次训练运行，并记录每个算力预算 $C$ 下达到的最小损失。

Chinchilla Method 1: training loss curves over FLOP budgets for a sweep of model sizes. (Image source: Hoffmann et al. 2022)

> **译**：Chinchilla 方法 1：在一系列模型大小下，训练损失曲线随算力预算的变化。（图片来源：Hoffmann 等人，2022年）

### Method 2: IsoFLOP profiles#

Fix a compute budget $C$ and plot the final loss against parameter count $N$. Each iso-FLOP curve is roughly a parabola in log-space, and its minimum flags the optimal model size for that compute budget. Then repeating across budgets traces a power-law line in the plot.

> **译**：固定算力预算 $C$，并将最终损失对参数量 $N$ 进行绘图。每条等算力（iso-FLOP）曲线在对数空间中大致呈抛物线形，其极小值指明了该算力预算下的最优模型大小。随后在各个预算下重复这一过程，便能在图中勾勒出一条幂律线。

Chinchilla Method 2: IsoFLOP parabolas; the minimum of each curve is the compute-optimal model size for that budget. (Image source: Hoffmann et al. 2022)

> **译**：Chinchilla 方法 2：等算力（IsoFLOP）抛物线；每条曲线的极小值即为该预算下的算力最优模型大小。（图片来源：Hoffmann 等人，2022年）

### Method 3: Parametric fit#

Fit the same parametric function as in Rosenfeld et al. (2020) directly,

> **译**：直接拟合与 Rosenfeld 等人（2020年）相同的参数化函数，

 $$ \hat{L}(N, D) = \frac{A}{N^\alpha} + \frac{B}{D^\beta} + E $$

> **译**：$$ \hat{L}(N, D) = \frac{A}{N^\alpha} + \frac{B}{D^\beta} + E $$

We can actually get a closed form approximation of optimal $N_\text{opt}(C), D_\text{opt}(C)$ by minimizing $\hat{L}(N, D)$ under the constraint $\text{FLOPs}(N,D) = C \approx 6ND$.

> **译**：实际上，通过在约束条件 $\text{FLOPs}(N,D) = C \approx 6ND$ 下最小化 $\hat{L}(N, D)$，我们可以得到最优的 $N_\text{opt}(C)、D_\text{opt}(C)$ 的闭式近似解。

First let’s reduce the expression to contain only $N$:

> **译**：首先，让我们将表达式简化为仅包含 $N$：

 $$ \begin{align} \hat{L}(N) &= A N^{-\alpha} + B \Big(\frac{C}{6}\Big)^{-\beta}N^\beta + E \\ \hat{L}'(N) &= -\alpha A N^{-\alpha-1} + \beta B \Big(\frac{C}{6}\Big)^{-\beta} N^{\beta -1} = 0 & \small{\text{; derivative wrt }N\text{ should be zero.}} \\ \text{Thus}\quad & \alpha A N^{-\alpha-1} = \beta B \Big(\frac{C}{6}\Big)^{-\beta} N^{\beta -1} \\ & \alpha A = \beta B \Big(\frac{C}{6}\Big)^{-\beta} N^{\alpha + \beta} \\ & N_\text{opt} = \Big(\frac{\alpha A}{\beta B}\Big)^{\frac{1}{\alpha + \beta}} \Big(\frac{C}{6}\Big)^{\frac{\beta}{\alpha+\beta}} \\ & D_\text{opt} = \frac{C}{6 N_\text{opt}} = \Big(\frac{\beta B}{\alpha A}\Big)^{\frac{1}{\alpha + \beta}} \Big(\frac{C}{6}\Big)^{\frac{\alpha}{\alpha+\beta}} \end{align} $$

> **译**：$$ \begin{align} \hat{L}(N) &= A N^{-\alpha} + B \Big(\frac{C}{6}\Big)^{-\beta}N^\beta + E \\ \hat{L}'(N) &= -\alpha A N^{-\alpha-1} + \beta B \Big(\frac{C}{6}\Big)^{-\beta} N^{\beta -1} = 0 & \small{\text{; 对 }N\text{ 的导数应为零。}} \\ \text{因此}\quad & \alpha A N^{-\alpha-1} = \beta B \Big(\frac{C}{6}\Big)^{-\beta} N^{\beta -1} \\ & \alpha A = \beta B \Big(\frac{C}{6}\Big)^{-\beta} N^{\alpha + \beta} \\ & N_\text{opt} = \Big(\frac{\alpha A}{\beta B}\Big)^{\frac{1}{\alpha + \beta}} \Big(\frac{C}{6}\Big)^{\frac{\beta}{\alpha+\beta}} \\ & D_\text{opt} = \frac{C}{6 N_\text{opt}} = \Big(\frac{\beta B}{\alpha A}\Big)^{\frac{1}{\alpha + \beta}} \Big(\frac{C}{6}\Big)^{\frac{\alpha}{\alpha+\beta}} \end{align} $$

When $\alpha \approx \beta$, model size and training tokens should scale at equal rates.

> **译**：当 $\alpha \approx \beta$ 时，模型大小和训练 token 应该以相等的速率进行缩放。

To find the optimal $\boldsymbol{\theta} = \langle A, B, E, \alpha, \beta\rangle$, the Chinchilla paper adopts a Huber loss (robust to outliers; $\delta=10^{-3}$) and the L-BFGS algorithm (good for curve fitting with a small number of parameters).

> **译**：为了找到最优的 $\boldsymbol{\theta} = \langle A, B, E, \alpha, \beta\rangle$，Chinchilla 论文采用了一种 Huber 损失（对异常值具有鲁棒性；$\delta=10^{-3}$）以及 L-BFGS 算法（适合参数较少的曲线拟合）。

 $$ \begin{align} \min_{A,B,E,\alpha,\beta} \sum_{\text{runs }\{i\}} \text{Huber}_\delta (\log \hat{L}(N_i, D_i) - \log L_i) \\ \text{ where }\text{Huber}_\delta (x) = \begin{cases}\frac{1}{2} x^2 & \text{for }\vert x \vert \leq \delta \\ \delta \cdot (\vert x \vert - \frac{1}{2}\delta), & \text{otherwise.}\end{cases} \end{align} $$

> **译**：$$ \begin{align} \min_{A,B,E,\alpha,\beta} \sum_{\text{runs }\{i\}} \text{Huber}_\delta (\log \hat{L}(N_i, D_i) - \log L_i) \\ \text{ 其中 }\text{Huber}_\delta (x) = \begin{cases}\frac{1}{2} x^2 & \text{对于 }\vert x \vert \leq \delta \\ \delta \cdot (\vert x \vert - \frac{1}{2}\delta), & \text{其他情况。}\end{cases} \end{align} $$

Chinchilla arrives at its answer through three complementary methods whose final results agree with each other, and this is part of why the result was quite convincing.

> **译**：Chinchilla 通过三种互补的方法得出了结论，其最终结果相互吻合，这也是该结果相当令人信服的部分原因。

The three methods agree on a compute-optimal frontier where $N_\text{opt} \propto C^{0.5}$, but disagree with Kaplan et al. Note that method 3's results are slightly off from the other two, which we will explain later. (Image source: Hoffmann et al. 2022)The plot of the Chinchilla predictions by three different approaches, as well as predictions by Kaplan et al. (2020). All three methods suggest that several mainstream LLMs at the time were undertrained. (Image source: Hoffmann et al. 2022)

> **译**：这三种方法都认同 $N_\text{opt} \propto C^{0.5}$ 的算力最优边界，但与 Kaplan 等人的结论不一致。注意，方法 3 的结果与其他两种方法略有偏差，我们稍后会进行解释。（图片来源：Hoffmann 等人，2022年）三种不同方法对 Chinchilla 的预测结果绘图，以及 Kaplan 等人（2020年）的预测结果。所有三种方法都表明，当时的主流大语言模型中有几个是训练不足的。（图片来源：Hoffmann 等人，2022年）

The claim in the Chinchilla paper that most large models (at the time, ~2022) were undertrained is supported by a famous demonstration: under the same compute budget as Gopher (Rae et al. 2021; 280B parameter count, 300B token budget), they trained Chinchilla (70B parameter count, 1.4T token budget), a model 4x smaller but trained on roughly 4x more tokens and it outperformed Gopher across the board.

> **译**：Chinchilla 论文中关于大多数大模型（当时，即 2022 年左右）训练不足的断言得到了一个著名论证的支持：在与 Gopher（Rae 等人，2021年；2800亿参数量，3000亿 token 预算）相同的算力预算下，他们训练了 Chinchilla（700亿参数量，1.4万亿 token 预算），这是一个体积小 4 倍但训练 token 多约 4 倍的模型，它在各项指标上全面超越了 Gopher。

## Reconciling Kaplan and Chinchilla#

The Chinchilla scaling laws disagree with Kaplan et al. as follows:

> **译**：Chinchilla 的缩放律与 Kaplan 等人的分歧如下：

- Instead of “grow the model faster than the data” ($N_\text{opt} \propto C^{0.73}$), for every doubling of model size, you should also double the number of training tokens ($N_\text{opt} \propto C^{0.5}$).
- Instead of “train a big model and stop before convergence,” you should train a smaller model on more data.

Both papers still agree on the same underlying principle, but they disagree on where the optimal size-vs-token tradeoff lies. Why do they disagree so much?

> **译**：两篇论文仍然认同相同的底层原则，但在最优的大（模型）小与 token 权衡落在何处这一点上存在分歧。为什么他们会有这么大的分歧？

Difference 1: Kaplan et al. experimented mostly on small models. Kaplan et al. experimented mostly on smaller models, while the Chinchilla paper’s experiments reached more than 10x larger scales. When we extrapolate in log-log space, a small difference in the fit can result in large differences (See toy simulation).

> **译**：分歧一：Kaplan 等人主要在小模型上做实验。Kaplan 等人主要在较小的模型上进行实验，而 Chinchilla 论文的实验规模扩大了 10 倍以上。当我们在对数-对数空间中进行外推时，拟合过程中的微小差异可能会导致巨大的差异（参见玩具模拟）。

Difference 2: Embedding parameter count matters for small models. In the small-parameter regime, embedding parameters are a non-negligible fraction of the total and thus counting them or not matters. Pearce & Song (2024) did a thorough analysis along this line. Let’s use $N_{\setminus E}, C_{\setminus E}$ to denote model size and compute when embedding is excluded and use $N, C$ to count total parameters.

> **译**：分歧二：嵌入层参数量对小模型很重要。在小参数区间内，嵌入层参数占总参数量的比例不可忽略，因此计算或不计算它们会有所不同。Pearce & Song（2024年）沿此方向做了深入分析。让我们用 $N_{\setminus E}$、$C_{\setminus E}$ 分别表示排除嵌入层时的模型大小和算力，并用 $N$、$C$ 来计算总参数量。

- Kaplan et al.: $N^*_{\setminus E} \propto C^{0.73}_{\setminus E}$ (non-embedding)
- Chinchilla: $N^* \propto C^{0.50}$ (total)

To bridge them, they fit a relationship between total parameters $N_T$ and non-embedding parameters $N_{\setminus E}$, for some constant $\omega$:

> **译**：为了将它们桥接起来，他们为某个常数 $\omega$ 拟合了总参数量 $N_T$ 与非嵌入参数 $N_{\setminus E}$ 之间的关系：

 $$ N = N_{\setminus E} + \omega\, N_{\setminus E}^{1/3}. $$

> **译**：$$ N = N_{\setminus E} + \omega\, N_{\setminus E}^{1/3}. $$

This form has nice properties of being strictly increasing and $\lim_{N \to \infty} N = N_{\setminus E}$ (because $\frac{N}{N_{\setminus E}} = 1 + \omega {N_{\setminus E}}^{- \frac{2}{3}}, \lim_{N_{\setminus E} \to \infty} \frac{N}{N_{\setminus E}} = 1$.

> **译**：这种形式具有严格递增的良好性质，且 \(\lim_{N \to \infty} N = N_{\setminus E}\)（因为 \(\frac{N}{N_{\setminus E}} = 1 + \omega {N_{\setminus E}}^{- \frac{2}{3}}\)，\(\lim_{N_{\setminus E} \to \infty} \frac{N}{N_{\setminus E}} = 1\）。

Plugging this into the Chinchilla laws equation,

> **译**：将此代入奇琴楚拉定律方程中，

 $$ \begin{align} L(N_{\setminus E}, C_{\setminus E}) &= A(N_{\setminus E} + \omega\, N_{\setminus E}^{1/3})^{-\alpha} + B \Big(\frac{C_{\setminus E}}{6}\Big)^{-\beta} N_{\setminus E}^\beta + E \\ L'(N_{\setminus E}, C_{\setminus E}) &= - \alpha A (N_{\setminus E} + \omega N_{\setminus E}^{1/3})^{-\alpha -1}(1 + \frac{\omega}{3}N_{\setminus E}^{-2/3}) + \beta B \Big(\frac{C_{\setminus E}}{6}\Big)^{-\beta} N_{\setminus E}^{\beta -1} = 0 & \small{\text{; derivative wrt }N_{\setminus E}\text{ should be zero.}} \\ \text{Rearrange to get }& \alpha A (N^{*}_{\setminus E} + \omega {N^{*}_{\setminus E}}^{1/3})^{-\alpha -1}(1 + \frac{\omega}{3} {N^{*}_{\setminus E}}^{-2/3}) = \beta B \Big(\frac{C_{\setminus E}}{6}\Big)^{-\beta} {N^{*}_{\setminus E}}^{\beta -1} \\ & 6^{-\beta}\frac{\alpha A}{\beta B} ({N^{*}_{\setminus E}} + \omega {N^{*}_{\setminus E}}^{1/3})^{-\alpha -1}(1 + \frac{\omega}{3}{N^{*}_{\setminus E}}^{-2/3}) {N^{*}_{\setminus E}}^{1 - \beta} = C_{\setminus E}^{-\beta} \\ & 6 \Big(\frac{\beta B}{\alpha A}\Big)^{\frac{1}{\beta}} ({N^{*}_{\setminus E}} + \omega {N^{*}_{\setminus E}}^{1/3})^{\frac{1 + \alpha}{\beta}} ({N^{*}_{\setminus E}} + \frac{\omega}{3}{N^{*}_{\setminus E}}^{1/3})^{-\frac{1}{\beta}} {N^{*}_{\setminus E}} = C_{\setminus E} \\ \end{align} $$

> **译**：$$ \begin{align} L(N_{\setminus E}, C_{\setminus E}) &= A(N_{\setminus E} + \omega\, N_{\setminus E}^{1/3})^{-\alpha} + B \Big(\frac{C_{\setminus E}}{6}\Big)^{-\beta} N_{\setminus E}^\beta + E \\ L'(N_{\setminus E}, C_{\setminus E}) &= - \alpha A (N_{\setminus E} + \omega N_{\setminus E}^{1/3})^{-\alpha -1}(1 + \frac{\omega}{3}N_{\setminus E}^{-2/3}) + \beta B \Big(\frac{C_{\setminus E}}{6}\Big)^{-\beta} N_{\setminus E}^{\beta -1} = 0 & \small{\text{; 对 }N_{\setminus E}\text{ 求导应为零。}} \\ \text{重排得到 }& \alpha A (N^{*}_{\setminus E} + \omega {N^{*}_{\setminus E}}^{1/3})^{-\alpha -1}(1 + \frac{\omega}{3} {N^{*}_{\setminus E}}^{-2/3}) = \beta B \Big(\frac{C_{\setminus E}}{6}\Big)^{-\beta} {N^{*}_{\setminus E}}^{\beta -1} \\ & 6^{-\beta}\frac{\alpha A}{\beta B} ({N^{*}_{\setminus E}} + \omega {N^{*}_{\setminus E}}^{1/3})^{-\alpha -1}(1 + \frac{\omega}{3}{N^{*}_{\setminus E}}^{-2/3}) {N^{*}_{\setminus E}}^{1 - \beta} = C_{\setminus E}^{-\beta} \\ & 6 \Big(\frac{\beta B}{\alpha A}\Big)^{\frac{1}{\beta}} ({N^{*}_{\setminus E}} + \omega {N^{*}_{\setminus E}}^{1/3})^{\frac{1 + \alpha}{\beta}} ({N^{*}_{\setminus E}} + \frac{\omega}{3}{N^{*}_{\setminus E}}^{1/3})^{-\frac{1}{\beta}} {N^{*}_{\setminus E}} = C_{\setminus E} \\ \end{align} $$

The relationship between $C_{\setminus E}$ and $N_{\setminus E}$ in the above equation is no longer a clean power law. We can only approximate it locally as $N^*_{\setminus E} \overset{\propto}{\sim} C_{\setminus E}^g$, where $g$ is a local exponent based on a first-order derivative ($\overset{\propto}{\sim}$) rather than a global power-law exponent, resulting in $g = \frac{\mathrm{d} \log C_{\setminus E}}{\mathrm{d} \log N_{\setminus E}}$. See the full details of how the exponent $g$ is approximated in Appendix A.1 in Pearce & Song (2024).

> **译**：上述方程中 \(C_{\setminus E}\) 与 \(N_{\setminus E}\) 之间的关系不再是干净的幂律。我们只能在局部将其近似为 \(N^*_{\setminus E} \overset{\propto}{\sim} C_{\setminus E}^g\)，其中 \(g\) 是基于一阶导数（\(\overset{\propto}{\sim}\)）而非全局幂律指数的局部指数，从而得出 \(g = \frac{\mathrm{d} \log C_{\setminus E}}{\mathrm{d} \log N_{\setminus E}}\)。关于指数 \(g\) 如何被近似的完整细节，请参见 Pearce & Song (2024) 的附录 A.1。

Visualization of how the local power-law exponent $g$ grows with $C_{\setminus E}$. (Image source: Pearce & Song 2024)

> **译**：局部幂律指数 \(g\) 随 \(C_{\setminus E}\) 增长的可视化。（图片来源：Pearce & Song 2024）

As shown in the visualization above, as $C_{\setminus E}$ gets larger, $g$ converges to the Chinchilla estimate. By generating synthetic training curves using above equation, in the range of model size from 768M to 1.5B (as in Kaplan et al.), they estimated that $g$ is close to the Kaplan coefficient of 0.73 in that region.

> **译**：如上图可视化所示，随着 \(C_{\setminus E}\) 变大，\(g\) 收敛至奇琴楚拉估计值。通过利用上述方程生成合成训练曲线，在 768M 到 1.5B 的模型规模范围内（如 Kaplan 等人的研究所做的那样），他们估计在该区域中 \(g\) 接近 Kaplan 的系数 0.73。

## Why power law?#

Power laws are widely observed across many domains outside AI, such as in Zipf’s law, scale-free networks, urban scaling laws, and many other complex systems. The recurring pattern is that large events are rare, small events are common and the relationship between size and frequency often follows a straight line at log-log scale.

> **译**：幂律广泛存在于 AI 之外的许多领域，例如齐普夫定律、无标度网络、城市标度律以及许多其他复杂系统。其重复出现的规律是：大事件罕见、小事件常见，且规模与频率之间的关系在对数-对数尺度上通常呈一条直线。

Why do LLM scaling laws also have the shape of a power law?

> **译**：为什么 LLM 的缩放律也呈幂律形状？

Inspired partly by different domains displaying different exponents (Hestness et al. 2017), one early explanation by Sharma & Kaplan (2020) hypothesizes that language modeling can be viewed as doing regression on a low-dimensional manifold of data. More model parameters can induce a finer partition of the data manifold and therefore smaller generalization error. In the simplest terms, if a model of effective size $N$ partitions a $d$-dimensional manifold into $O(N)$ regions, the typical linear resolution scales like $\sim N^{-1/d}$. This has a similar power-law form to the scaling laws above. This theory applies most cleanly in the infinite-data, underfitting regime, but in reality estimating the intrinsic dimension of a data manifold is quite hard.

> **译**：部分受不同领域呈现不同指数的启发（Hestness 等人，2017），Sharma & Kaplan (2020) 提出了一种早期解释，即语言建模可以被视为对数据的低维流形进行回归。更多的模型参数可以引发对数据流形的更细致划分，从而带来更小的泛化误差。用最简单的术语来说，如果有效规模为 \(N\) 的模型将 \(d\) 维流形划分为 \(O(N)\) 个区域，则典型的线性分辨率尺度约为 \(\sim N^{-1/d}\)。这与上述缩放律具有相似的幂律形式。该理论在无限数据、欠拟合状态下应用最清晰，但在现实中估计数据流形的内在维度相当困难。

A later hypothesis (Michaud et al. 2023, Brill 2024) assumes that knowledge or skills are learned in discrete chunks (“quantized”) and that the frequency distribution of these skills follows a power law. The model learns common skills first and rare skills later, resulting in a smooth power-law decay in loss.

> **译**：后来的一个假设（Michaud 等人，2023；Brill，2024）认为，知识或技能是以离散的块（“量化”）形式学习的，并且这些技能的频率分布遵循幂律。模型先学习常见技能，后学习罕见技能，从而导致损失呈现平滑的幂律衰减。

I only listed two hypotheses here, but there are more studies on explaining the shape of power-law scaling through spectral tails of data, kernel eigenvalues, natural-language statistics, or phase transitions in training dynamics.

> **译**：我在这里只列举了两种假设，但还有更多的研究致力于通过数据的谱尾、核特征值、自然语言统计数据或训练动态中的相变来解释幂律缩放的形状。

# Scaling Laws in Data-Limited Region#

Classic scaling laws assume effectively unlimited unique data, no repetition, and no multi-epoch training. As the model size grows significantly, we are running out of enough high-quality unique tokens. In fact, some arguments about how long scaling in AI can continue are centered on whether we are hitting a “data wall”.

> **译**：经典的缩放律假设拥有实际上无限的唯一数据、无重复以及无多轮（multi-epoch）训练。随着模型规模显著增长，我们正面临足够的高质量独特 token 耗尽的问题。事实上，关于 AI 中的缩放能持续多久的一些争论，正围绕着我们是否正在撞击“数据墙”展开。

It is also worth emphasizing that the dataset behind $D$ is expected to be already cleaned. The pretraining data pipeline is often a large part of an effective pretraining pipeline, with common steps like deduplication (exact and fuzzy), quality filtering, boilerplate removal, safety filtering, PII/copyright masking, benchmark decontamination and careful reweighting of data mix components based on language, quality, content type, etc. Even when two datasets contain the same token count $D$, a high-quality dataset and a dataset of Internet slop can yield drastically different compute efficiency.

> **译**：同样值得强调的是，\(D\) 背后的数据集预计已经是清洗过的。预训练数据流水线通常是有效预训练流水线的重要组成部分，包含常见的步骤，如去重（精确去重和模糊去重）、质量过滤、模板内容移除、安全过滤、PII/版权掩码、基准测试去污染，以及根据语言、质量、内容类型等对数据配比组件进行仔细的重新加权。即使两个数据集包含相同的 token 数量 \(D\)，高质量数据集和互联网垃圾数据（slop）也会产生截然不同的计算效率。

The study by Hernandez et al. (2022) focused on a controlled version: a mostly-unique dataset with a small fraction of repeated data. Starting from a large dataset, the data mix keeps 90% non-repeated but replaces the remaining 10% with repeats of a tiny portion of the original. By training a Transformer model for 100B tokens, they observed a double-descent phenomenon, that is, the test loss can actually get worse and then better again as a function of how much the repeated data is emphasized, an effect that becomes more pronounced as the repeated fraction grows.

> **译**：Hernandez 等人 (2022) 的研究专注于受控版本：一个主要是唯一数据、其中包含一小部分重复数据的С数据集。从一个大型数据集开始，数据配比保持 90% 不重复，但用原始数据一小部分的重复副本来替换其余 10%。通过训练 Transformer 模型 100B 个 token，他们观察到了双下降（double-descent）现象，也就是说，作为重复数据被强调程度的函数，测试损失实际上可能会先变差然后再次变好，随着重复比例的增长，这种效应会变得更加明显。

Double-descent in the test loss as the repeated fraction increases (90% repeated on the left, 50% on the right). (Image source: Hernandez et al. 2022)

> **译**：随着重复比例增加，测试损失中的双下降现象（左侧重复 90%，右侧重复 50%）。（图片来源：Hernandez 等人，2022）

The flat or increasing trend in the middle of training is possibly due to memorization of repeated data. Learning curves with such shapes make scaling law fitting less accurate. They also concluded repeated data hurts some OOD evaluation and downstream fine-tuning. However, their data mix is constructed in a more lab-like setup, and repetition in real-world data is often more nuanced (e.g. different data has different levels of repetition, semantic repetition, etc.).

> **译**：训练中期的平坦或上升趋势可能是由于对重复数据的记忆造成的。具有这种形状的学习曲线会降低缩放律拟合的准确性。他们还得出结论，重复数据会损害某些分布外（OOD）评估和下游微调。然而，他们的数据配比是在更偏向实验室的设置中构建的，而现实世界数据中的重复通常更具细微差别（例如，不同数据具有不同程度的重复、语义重复等）。

Rather than saying data repetition hurts training, we are more interested in how to fit scaling laws, given that the unique high-quality data is not infinite and we likely have to repeat data during training.

> **译**：与其说数据重复会损害训练，不如说我们更感兴趣的是：鉴于独特的高质量数据并非无限且我们在训练期间可能不得不重复数据，该如何拟合缩放律。

Muennighoff et al. (2023) took on the research question of how compute should be allocated optimally when model training is data-constrained. Specifically, they empirically studied the impact of data repetition across roughly 400 experiments, 10M–9B parameters, data sizes up to 900B tokens, and up to 1500 epochs. The exact same dataset is repeated each epoch, shuffled between epochs, and evaluated on a held-out test set.

> **译**：Muennighoff 等人 (2023) 研究了当模型训练受数据约束时应如何最优分配算力这一研究问题。具体而言，他们通过大约 400 次实验、10M–9B 参数、高达 900B token 的数据规模以及高达 1500 个 epoch，实证研究了数据重复的影响。每个 epoch 重复完全相同的数据集，在 epoch 之间进行洗牌，并在留出的测试集上进行评估。

The key modeling adjustment is to decompose the total token count $D$ into two parts: (i) the number of unique tokens $U_D$ and (ii) the number of repeats $R_D$ (i.e. num. epochs - 1). Thus we have $D = U_D(1 + R_D)$. With a unique-data budget $D_\text{uniq}$, by definition $U_D = \min \{{ D_\text{uniq}, D\}}$ and $R_D = (D / U_D) - 1$. They use the Chinchilla scaling laws to find the optimal model size $U_N$ for fitting $U_D$, and define excess model size via repeats $R_N = (N / U_N) - 1$.

> **译**：关键的模型调整是将总 token 计数 \(D\) 分解为两部分：(i) 独特 token 的数量 \(U_D\) 以及 (ii) 重复次数 \(R_D\)（即 epoch 数 - 1）。因此我们有 \(D = U_D(1 + R_D)\)。在独特数据预算 \(D_\text{uniq}\) 下，根据定义，\(U_D = \min \{{ D_\text{uniq}, D\}}\) 且 \(R_D = (D / U_D) - 1\)。他们使用奇琴楚拉缩放律来寻找用于拟合 \(U_D\) 的最优模型大小 \(U_N\)，并通过重复定义过剩模型大小 \(R_N = (N / U_N) - 1\)。

They then update the Chinchilla parametric fit (method 3) to use effective (discounted) data $D’$ and model size $N’$ in place of the raw quantities:

> **译**：然后，他们更新了奇琴楚拉参数化拟合（方法 3），用有效（折现后的）数据 \(D'\) 和模型大小 \(N'\) 代替原始量：

 $$ \hat{L}(N, D) = \frac{A}{N'^\alpha} + \frac{B}{D'^\beta} + E \quad\text{ where } D' = U_D + U_D\, r_D\left(1 - \exp\!\left(-\frac{R_D}{r_D}\right)\right). $$

> **译**：$$ \hat{L}(N, D) = \frac{A}{N'^\alpha} + \frac{B}{D'^\beta} + E \quad\text{ 其中 } D' = U_D + U_D\, r_D\left(1 - \exp\!\left(-\frac{R_D}{r_D}\right)\right). $$

The intuition is that a token’s value decays exponentially as it is repeated. In their modeling, each repetition costs the token a $(1 - 1/r_D)$ fraction of its remaining value, where $r_D$ is a learnable “half-life” parameter. When $R_D = 0$ or $R_D \ll r_D$, we recover $D’ \approx D$.

> **译**：直观的理解是，当一个 token 被重复使用时，其价值会呈指数级衰减。在他们的建模中，每一次重复会使 token 损失 $(1 - 1/r_D)$ 比例的剩余价值，其中 $r_D$ 是一个可学习的“半衰期”参数。当 $R_D = 0$ 或 $R_D \ll r_D$ 时，我们便还原出 $D’ \approx D$。

A symmetric formulation handles excess model size, $N’ = U_N + U_N r_N(1 - \exp(-R_N / r_N))$, capturing the idea that “larger models overfit more quickly on repeated data” and that “a model can be too large for its dataset.” This component is less intuitive, and I could not find a satisfactory explanation for why model size needs to appear in such a symmetric form as repeated data. Later work by Lovelace et al. (2026) changed this assumption.

> **译**：一个对称的公式则用于处理模型过大的情况，$N’ = U_N + U_N r_N(1 - \exp(-R_N / r_N))$。它捕捉到了这样一种理念：“较大的模型在重复数据上更容易过拟合”以及“一个模型对于其数据集而言可能过于庞大”。这个组件不够直观，我也没能找到令人信服的解释，说明为什么模型大小需要以这种与重复数据对称的形式出现。Lovelace 等人（2026）随后的工作改变了这一假设。

Their empirical fit finds that excess parameters decay faster in value than repeated data, $r_N < r_D$, so we should allocate more resources on more epochs rather than more model parameters. One weakness of this modeling, as the authors also pointed out, is that it significantly underestimates the final test loss of failing models (i.e. models whose loss increases midway through training), such as models trained for 44 epochs.

> **译**：他们的经验拟合发现，过剩参数的价值衰减速度比重复数据更快（$r_N < r_D$），因此我们应当将更多资源投入到更多的训练轮数（epochs）上，而不是更多的模型参数中。正如作者所指出的，这种建模的一个弱点是，它严重低估了失败模型（即在训练中途损失反而上升的模型，例如训练了 44 个 epoch 的模型）的最终测试损失。

Data-constrained scaling under repetition captures the experimental results better than data-unaware fitting; the value of repeated tokens decays exponentially toward a ceiling. The fitting gets worse with more epochs as high repetition causes the test loss to increase midway through training, not depicted in the plot. (Image source: Muennighoff et al. 2023)

> **译**：在重复数据约束下的扩展规律比无数据意识的拟合更好地捕捉了实验结果；重复 token 的价值呈指数级向一个上限衰减。随着训练轮数增加，拟合效果变得更差，因为高度重复会导致测试 loss 在训练中途上升（这在图中未描绘）。（图片来源：Muennighoff 等人，2023）

Most recently, Lovelace et al. (2026) revisited the same problem with a different approach. Rather than modeling overparameterization as a diminishing return on effective model size, Lovelace et al. model the interaction between model size $\times$ data repetition explicitly. Empirically, they trained about 300 models, spanning 15M to 1B parameters and 50M to 6B unique tokens.

> **译**：最近，Lovelace 等人（2026）用一种不同的方法重新审视了同一问题。Lovelace 等人没有将过度参数化建模为主模型有效规模的边际收益递减，而是显式地对模型大小 $\times$ 数据重复之间的交互进行了建模。从经验来看，他们训练了约 300 个模型，参数量从 1500 万到 10 亿不等，唯一 token 数量从 5000 万到 60 亿不等。

When they plot the fit residual for a fixed model size across a range of data-repetition levels, the observation is intuitive: more epochs cause more damage, and interestingly larger models are more sensitive to repetition. This hints that the loss penalty is likely a function of both model size and data size.

> **译**：当他们绘制固定模型大小在不同数据重复水平下的拟合残差时，观察结果很直观：更多的 epoch 会带来更多损害，而且有趣的是，较大的模型对重复更加敏感。这暗示损失惩罚很可能是模型大小和数据大小的函数。

Residuals of the effective-size fit reveal that overfitting damage grows with both the number of epochs and the model size. (Image source: Lovelace et al. 2026)

> **译**：有效规模拟合的残差表明，过拟合损害随训练轮数和模型大小的增加而增长。（图片来源：Lovelace 等人，2026）

An explicit overfitting penalty term was introduced and built around the capacity ratio $N / U_D$ (parameter count relative to unique tokens):

> **译**：研究引入了一个显式的过拟合惩罚项，并围绕容量比 $N / U_D$（参数量与唯一 token 数的相对比例）构建：

 $$ \hat{L}(N, U_D, R_D) = E + \frac{A}{N^\alpha} + \frac{B}{\big(U_D (1 + R_D)\big)^\beta} + \color{red}{P \cdot R_D^\delta \cdot \left(\frac{N}{U_D}\right)^\kappa} $$

> **译**：$$ \hat{L}(N, U_D, R_D) = E + \frac{A}{N^\alpha} + \frac{B}{\big(U_D (1 + R_D)\big)^\beta} + \color{red}{P \cdot R_D^\delta \cdot \left(\frac{N}{U_D}\right)^\kappa} $$

where:

- $R_D$ is the repetition count;
- the scalar $P$ is a learnable parameter;
- the exponent $\kappa$ (the 2nd learnable parameter) lets the penalty scale nonlinearly with the capacity ratio $N / U_D$;
- the separate exponent $\delta$ (the 3rd learnable parameter) on the repetition count decouples repetition nonlinearity from $\kappa$.

The added term (in red) is a direct overfitting penalty that grows with both how many times you repeat the data and how over-parameterized the model is relative to the unique data available.

> **译**：增加的这一项（红色部分）是一个直接的过拟合惩罚，它随着数据重复次数的增加以及模型相对于可用唯一数据的过度参数化程度的增加而增长。

They also did a case study on how weight decay impacts training with the limited-data constraint and found that strong weight decay reduces the overfitting penalty caused by data repetition.

> **译**：他们还就权重衰减（weight decay）如何影响有限数据约束下的训练进行了案例研究，发现强权重衰减降低了数据重复引起的过拟合惩罚。

Strong weight decay reduces the overfitting penalty from data repetition. (Image source: Lovelace et al. 2026)

> **译**：强权重衰减降低了数据重复带来的过拟合惩罚。（图片来源：Lovelace 等人，2026）

Both modeling approaches by Muennighoff et al. and Lovelace et al. are constructed from empirical curve fitting, so it is still unclear why data-constrained scaling laws should have exactly these forms and why each free parameter is needed. Curious about more theoretical work along this line.

> **译**：Muennighoff 等人和 Lovelace 等人的这两种建模方法都是基于经验曲线拟合构建的，因此目前仍不清楚为什么受数据约束的扩展律必须刚好是这些形式，以及为什么每个自由参数都是必需的。期待这一方向能有更多理论方面的工作。

# Trickiness of Fitting Scaling Laws in Reality#

Despite its clean form, in practice, scaling law fitting can be surprisingly sensitive to seemingly trivial procedural choices, like how you count parameters, how you round the precision, how you sum or average the loss, etc.

> **译**：尽管形式精简，但在实践中，扩展律的拟合可能会对看似微不足道的流程选择表现得异常敏感，例如如何计算参数、如何对精度进行四舍五入、如何对损失进行求和或求平均等。

Because a scaling law is only fit on the (relatively small, relatively cheap) models that we can afford to train, and the prediction is extrapolated for a model orders of magnitude larger. In such a setup, choices that look like rounding error may lead to wild differences in prediction.

> **译**：因为扩展律仅根据我们负担得起训练的（相对较小、成本较低的）模型进行拟合，而预测则是对大几个数量级的模型进行的推断。在这样的设置下，看起来像舍入误差的选择可能会导致预测结果出现天壤之别。

Meanwhile, scaling-law fitting assumes the only changing factor is scale, which means that the model architecture, optimizer, learning rate schedule, batch ramp, data mix, tokenizer, and other design choices should remain the same. Another underlying assumption is that all these settings should have been carefully tuned, as cases like undertrained models can lead to a different conclusion.

> **译**：与此同时，扩展律拟合假设唯一变化的因素是规模，这意味着模型架构、优化器、学习率调度、批量热身（batch ramp）、数据混合、分词器和其他设计选择都应保持不变。另一个潜在假设是，所有这些设置都应该经过仔细调整，因为诸如训练不足的模型之类的情况可能会导致不同的结论。

The disagreement between results by Kaplan et al. and Chinchilla is one example to showcase the trickiness of scaling laws fitting.

> **译**：Kaplan 等人和 Chinchilla 的结果之间的分歧，就是展示扩展律拟合复杂性（trickiness）的一个例子。

A second example is a follow-up analysis investigating why Chinchilla method 3 is slightly off from the other two methods. Besiroglu et al. (2024) extracted the raw $(N, D, L)$ data points from Figure 4 of Hoffmann et al. (2022) and re-ran the method 3 parametric fitting. They found a couple of concrete issues:

> **译**：第二个例子是一项后续分析，旨在探讨为什么 Chinchilla 方法 3 与另外两种方法略有偏差。Besiroglu 等人（2024）从 Hoffmann 等人（2022）图 4 中提取了原始的 $(N, D, L)$ 数据点，并重新运行了方法 3 的参数拟合。他们发现了一些具体的问题：

- A high loss scale in the L-BFGS-B minimizer, caused by averaging Huber-loss values over examples instead of summing them, which led to premature termination of the optimization. The early stopping of loss minimization during both the original fit and bootstrapping produced inconsistent estimates and implausibly narrow confidence intervals.
- The reported $\alpha$ and $\beta$ were rounded to 2 digits of precision, which made the derived $A, B$ look more off than they really were.

## Toy simulation#

Here is a toy simulation widget, created by ChatGPT, designed to demonstrate three specific failure modes.

> **译**：这是一个由 ChatGPT 创建的玩具模拟小部件（toy simulation widget），旨在演示三种特定的失效模式。

We assume the ground truth function is:

> **译**：我们假设真实函数为：

 $$ \hat{L}(N, D) = 482.01 \cdot N^{-0.3478} + 2085.43 D^{-0.3658} + 1.8172 $$

> **译**：$$ \hat{L}(N, D) = 482.01 \cdot N^{-0.3478} + 2085.43 D^{-0.3658} + 1.8172 $$

and thus $N_\text{opt} \propto C^{0.5126}, D_\text{opt} \propto C^{0.4874}$. This is the estimate from Besiroglu et al. (2024).

> **译**：因此 $N_\text{opt} \propto C^{0.5126}, D_\text{opt} \propto C^{0.4874}$。这是 Besiroglu 等人（2024）的估计值。

The simulation plots the loss prediction $\hat{L}$ vs dataset size $D$, while providing a set of sliders to show case:

> **译**：该模拟绘制了损失预测值 $\hat{L}$ 与数据集大小 $D$ 的关系图，同时提供了一组滑块以展示：

- Loss precision: rounding losses from high to low decimal points can change the fitted parameter values.
- Loss noise: perturbing loss values by only a multiplier of milli-loss (0.001) units leads to different fit.
- Fit-region sensitivity: fitting only small models, only medium models, or all models gives different apparent scaling laws.

# Citation#

Please cite this work as:

> **译**：请按如下方式引用本工作：

Weng, Lilian. “Scaling Laws, Carefully”. Lil’Log (Jun 2026). https://lilianweng.github.io/posts/2026-06-24-scaling-laws/

> **译**：Weng, Lilian. “Scaling Laws, Carefully”. Lil’Log (Jun 2026). https://lilianweng.github.io/posts/2026-06-24-scaling-laws/

Or use the BibTex citation:

> **译**：或使用 BibTex 引用：

@article{weng2026scaling, title = {Scaling Laws, Carefully}, author = {Weng, Lilian}, journal = {lilianweng.github.io}, year = {2026}, month = {June}, url = "https://lilianweng.github.io/posts/2026-06-24-scaling-laws/" }

> **译**：@article{weng2026scaling, title = {Scaling Laws, Carefully}, author = {Weng, Lilian}, journal = {lilianweng.github.io}, year = {2026}, month = {June}, url = "https://lilianweng.github.io/posts/2026-06-24-scaling-laws/" }

# References#

[1] S. Amari, N. Fujita, and S. Shinomoto. “Four Types of Learning Curves. Neural Computation.” 4(4):605–618, 1992.

> **译**：S. Amari, N. Fujita, and S. Shinomoto. “Four Types of Learning Curves. Neural Computation.” 4(4):605–618, 1992.

[2] Hestness et al. “Deep Learning Scaling is Predictable, Empirically.” arXiv preprint arXiv:1712.00409, 2017.

> **译**：Hestness et al. “Deep Learning Scaling is Predictable, Empirically.” arXiv preprint arXiv:1712.00409, 2017.

[3] Rosenfeld et al. “A Constructive Prediction of the Generalization Error Across Scales.” ICLR 2020.

> **译**：Rosenfeld et al. “A Constructive Prediction of the Generalization Error Across Scales.” ICLR 2020.

[4] Kaplan et al. “Scaling Laws for Neural Language Models.” arXiv preprint arXiv:2001.08361, 2020.

> **译**：Kaplan 等人，“Scaling Laws for Neural Language Models（神经语言模型的缩放律）”，arXiv 预印本 arXiv:2001.08361，2020 年。

[5] Hoffmann et al. “Training Compute-Optimal Large Language Models.” NeurIPS 2022.

> **译**：Hoffmann 等人，“Training Compute-Optimal Large Language Models（训练算力最优的大型语言模型）”，NeurIPS 2022。

[6] Pearce and Song. “Reconciling Kaplan and Chinchilla Scaling Laws.” TMLR 2024.

> **译**：Pearce 和 Song，“Reconciling Kaplan and Chinchilla Scaling Laws（调和 Kaplan 与 Chinchilla 缩放律）”，TMLR 2024。

[7] Bahri et al. “Explaining Neural Scaling Laws.” arXiv preprint arXiv:2102.06701, 2021.

> **译**：Bahri 等人，“Explaining Neural Scaling Laws（解释神经缩放律）”，arXiv 预印本 arXiv:2102.06701，2021 年。

[8] Sharma and Kaplan. “A Neural Scaling Law from the Dimension of the Data Manifold.” arXiv preprint arXiv:2004.10802, 2020.

> **译**：Sharma 和 Kaplan，“A Neural Scaling Law from the Dimension of the Data Manifold（基于数据流形维度的神经缩放律）”，arXiv 预印本 arXiv:2004.10802，2020 年。

[9] Hernandez et al. “Scaling Laws and Interpretability of Learning from Repeated Data.” arXiv preprint arXiv:2205.10487, 2022.

> **译**：Hernandez 等人，“Scaling Laws and Interpretability of Learning from Repeated Data（重复数据学习的缩放律与可解释性）”，arXiv 预印本 arXiv:2205.10487，2022 年。

[10] Muennighoff et al. “Scaling Data-Constrained Language Models.” NeurIPS 2023.

> **译**：Muennighoff 等人，“Scaling Data-Constrained Language Models（扩展受限数据语言模型）”，NeurIPS 2023。

[11] Lovelace et al. “Prescriptive Scaling Laws for Data Constrained Training.” arXiv preprint arXiv:2605.01640, 2026.

> **译**：Lovelace 等人，“Prescriptive Scaling Laws for Data Constrained Training（数据受限训练的处方性缩放律）”，arXiv 预印本 arXiv:2605.01640，2026 年。

[12] Besiroglu et al. “Chinchilla Scaling: A Replication Attempt.” arXiv preprint arXiv:2404.10102, 2024.

> **译**：Besiroglu 等人，“Chinchilla Scaling: A Replication Attempt（Chinchilla 缩放律：一次复现尝试）”，arXiv 预印本 arXiv:2404.10102，2024 年。

[13] Michaud et al. “The Quantization Model of Neural Scaling” NeurIPS 2023.

> **译**：Michaud 等人，“The Quantization Model of Neural Scaling（神经缩放的量化模型）”，NeurIPS 2023。

[14] Brill. “Neural Scaling Laws Rooted in the Data Distribution.” arXiv preprint arXiv:2412.07942, 2024.

> **译**：Brill，“Neural Scaling Laws Rooted in the Data Distribution（根植于数据分布的神经缩放律）”，arXiv 预印本 arXiv:2412.07942，2024 年。

[15] Rae et al. “Scaling Language Models: Methods, Analysis & Insights from Training Gopher.” arXiv preprint arXiv:2112.11446, 2021.

> **译**：Rae 等人，“Scaling Language Models: Methods, Analysis & Insights from Training Gopher（扩展语言模型：训练 Gopher 的方法、分析与见解）”，arXiv 预印本 arXiv:2112.11446，2021 年。
