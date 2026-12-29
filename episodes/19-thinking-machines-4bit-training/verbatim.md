# End-to-End 4-Bit Training (Thinking Machines Lab) · 原文全文（Original Full Text）

> **官方原链接**：[https://thinkingmachines.ai/blog/end-to-end-4-bit-training/](https://thinkingmachines.ai/blog/end-to-end-4-bit-training/)
>
> **说明**：完整保留官方原始文本用于精读核对与检索；中文精华解读见 [[tab:digest|精华摘要]] 与 [[tab:transcript|精编全文]]。

Training large language models involves calculating and storing a lot of numbers. Using fewer bits for each value reduces memory usage and allows GPUs to perform calculations faster. However, there is a tradeoff: fewer bits also mean fewer representable numbers, leading to more aggressive rounding. Lower-precision representations ultimately hurt accuracy by adding error to the calculations.

> **译**：训练大语言模型涉及计算和存储大量的数值。对每个数值使用较少的位数可以减少内存占用，并允许 GPU 更快地执行计算。然而，这也带来了一种权衡：较少的位数也意味着可表示的数值较少，从而导致更剧烈的舍入。低精度表示最终会通过在计算中引入误差来损害准确率。

For example, suppose we want to store the number 3.2, but the nearest values our numerical format can represent are 3 and 4. Rounding to 3 introduces a quantization error of −0.2-0.2−0.2, the difference between the actual value and the one that can be represented in the quantized format. A single error like this may seem small, but these errors accumulate over training as rounding happens repeatedly across layers and optimization steps, which can impair the learning process.

> **译**：例如，假设我们想要存储数字 3.2，但我们的数值格式能够表示的最近值是 3 和 4。舍入到 3 会引入 −0.2 的量化误差，即实际值与量化格式中可表示的值之间的差值。单个这样的误差看起来可能很小，但在训练过程中，随着跨层和优化步骤的重复舍入，这些误差会累积，从而可能损害学习过程。

This is the central challenge of low-precision training: how can we benefit from faster arithmetic without introducing errors that interfere with learning?

> **译**：这是低精度训练的核心挑战：如何在不引入干扰学习的误差的前提下，从更快的算术运算中获益？

We manage this tradeoff through our use of three key numerical formats during training: BF16, MXFP8, and NVFP4. Each format’s precision is fixed, but its speed depends on the hardware being used. We train on NVIDIA’s Grace Blackwell Ultra platform, the GB300, which is designed to optimize matrix multiplications with NVFP4. Notably, NVFP4 is stored with 3.6x fewer bits than BF16, but it runs up to 6x faster on GB300s.

> **译**：我们通过在训练期间使用三种关键数值格式来管理这种权衡：BF16、MXFP8 和 NVFP4。每种格式的精度是固定的，但其速度取决于所使用的硬件。我们在英伟达的 Grace Blackwell Ultra 平台（即 GB300）上进行训练，该平台旨在针对 NVFP4 优化矩阵乘法。值得注意的是，NVFP4 存储时使用的位数比 BF16 少 3.6 倍，但在 GB300 上运行速度最高可快 6 倍。

Numerical formatsNumerical formatBits per valueGB300 PFLOPS

> **译**：数值格式 数值格式 位数/值 GB300 PFLOPS

NVFP4(4 × 16 + 8) ÷ 16 = 4.515

MXFP8(8 × 32 + 8) ÷ 32 = 8.255

BF16162.5

The NVFP4 acceleration on GB300s is very useful in high-volume inference, where the tradeoff leans in favor of speed. But compared to BF16 and MXFP8, the format greatly increases quantization error. This error matters more at different stages of training, and the tradeoff must be considered for each one separately: forward and backward passes in pretraining and supervised fine-tuning (SFT), sampling and training in reinforcement learning (RL).

> **译**：GB300 上的 NVFP4 加速在高吞吐量推理中非常有用，此时权衡倾向于速度。但与 BF16 和 MXFP8 相比，该格式大大增加了量化误差。这种误差在训练的不同阶段更为重要，必须对每个阶段分别考虑这种权衡：预训练和监督微调（SFT）中的前向和反向传播，以及强化学习（RL）中的采样和训练。

Our priorities during different stages of trainingRisksRewards

> **译**：我们在训练不同阶段的优先级 风险 回报

Minimizing errorMinimizing biasIncreasing speedReducing memory footprint

> **译**：最小化误差 最小化偏差 提高速度 减少内存占用

Pretraining forward3 checkmarks—2 checkmarks—

> **译**：预训练前向 3 个勾 — 2 个勾 —

Pretraining backward1 checkmark3 checkmarks2 checkmarks—

> **译**：预训练反向 1 个勾 3 个勾 2 个勾 —

RL sampler3 checkmarks—3 checkmarks3 checkmarks

> **译**：RL 采样 3 个勾 — 3 个勾 3 个勾

RL trainer1 checkmark3 checkmarks1 checkmark—

> **译**：RL 训练师 1 个勾 3 个勾 1 个勾 —

Speed matters most in high-volume steps: pretraining, which runs on trillions of tokens, and RL sampling, which generates tens of thousands of tokens in each rollout. Each sampled token also requires loading the model’s weights from global memory, the cost of which scales with the number of bits needed to store the weights.

> **译**：速度在高吞吐量步骤中最重要：运行数万亿个 Token 的预训练，以及在每次 Rollout 中生成数万千个 Token 的 RL 采样。每个被采样的 Token 还需从全局内存中加载模型的权重，其开销与存储权重所需的位数成正比。

The backward passes that update the weights average over many tokens in a batch, which dilutes the impact of randomly distributed rounding errors. However, backward passes are very sensitive to quantization bias, introduced when values consistently round up or down during quantization. Instead of averaging out, this bias can compound across layers, samples, and training steps.

> **译**：更新权重的反向传播会对批次中的许多 Token 取平均值，这稀释了随机分布的舍入误差的影响。然而，反向传播对量化偏差非常敏感，量化偏差是在量化过程中数值持续向上或向下舍入时引入的。这种偏差不仅不会相互抵消，还会在各层、样本和训练步骤之间复合放大。

In training Inkling 2 Small, we made the following decisions:

> **译**：在训练 Inkling 2 Small 时，我们做出了以下决定：

- NVFP4 precision in the expert layers for forward passes, bolstered by a dedicated kernel.

- MXFP8 precision for backward passes with re-quantization and stochastic rounding, techniques for reducing gradient bias.

- Quantization techniques for accelerating GPU communications, which alleviated a bottleneck that surfaced after we sped up computation.

Inkling 2 Small is the largest model we are aware of that was trained end-to-end with a native 4-bit forward pass. We configure numerics in the same way from the start of pretraining through the final RL rollout. This makes training simpler and eliminates the need for calibration when a quantized checkpoint is delivered at the end of training. In our largest jobs, this recipe provides us with an 8% wall-clock speedup in pretraining and a 20% speedup in RL over full MXFP8 training. In this post, we explain the details that made this possible.

> **译**：Inkling 2 Small 是我们所知的采用原生 4 位前向传播进行端到端训练的最大的模型。我们从预训练开始到最终的 RL Rollout 都以相同的方式配置数值。这使得训练更加简单，并消除了在训练结束时交付量化检查点时进行校准的需要。在我们的最大规模任务中，这种方案使预训练的墙钟时间加速了 8%，在 RL 中比完全使用 MXFP8 训练加速了 20%。在这篇文章中，我们将详细解释实现这一目标的技术细节。

## Choosing a target for quantization

Ideally, we would like to reduce precision where it has the least effect on model accuracy, while offering a substantial overall speedup. The layers that best fit this profile are Mixture of Experts (MoE) layers, which are computationally expensive and empirically tend to harm accuracy less than other layers when quantized.

> **译**：理想情况下，我们希望在对模型准确率影响最小的地方降低精度，同时提供可观的整体加速。最符合这一特征的层是混合专家（MoE）层，它们在计算上代价高昂，且根据经验，在量化时对准确率的损害通常小于其他层。

Earlier this year, we implemented full MXFP8 training of our MoE layers and found it barely affected our model’s compute efficiency (CE), a measure of how training and evaluation losses change when a new technique is introduced.Recipes for Pre-training LLMs with MXFP8, Mishra et al., 2025, Scaling Laws for Neural Language Models, Kaplan et al., 2020 However, our initial experiments with full NVFP4 training resulted in very large hits to our model’s CE, degrading accuracy beyond what we were willing to accept.

> **译**：今年早些时候，我们对 MoE 层实施了完整的 MXFP8 训练，发现它几乎不影响模型的计算效率（CE）——计算效率是衡量引入新技术时训练和评估损失如何变化的指标（《使用 MXFP8 预训练 LLM 的方案》，Mishra 等人，2025 年；《神经语言模型的扩展律》，Kaplan 等人，2020 年）。然而，我们对完整 NVFP4 训练的初步实验导致模型的 CE 受到非常大的打击，准确率下降超出了我们愿意接受的范围。

When isolating the effects of NVFP4 quantization in the forward and backward passes, we found that focusing on the forward pass generally offered better tradeoffs between speed and accuracy. But quantizing just the forward pass carries a number of implications for interactions with the backward pass, GPU communications, and more. To understand these, we’ll first examine how NVFP4 works in detail.

> **译**：在分离前向和反向传播中 NVFP4 量化的影响时，我们发现专注于前向传播通常能在速度和准确率之间提供更好的权衡。但仅对前向传播进行量化对与反向传播的交互、GPU 通信等带来了一系列影响。为了理解这些，我们将首先详细检查 NVFP4 的工作原理。

## Low-precision formats on Blackwell

Four bits can represent up to 16 different values: in the case of FP4, these are ±{0,0.5,1,1.5,2,3,4,6}\pm\{0, 0.5, 1, 1.5, 2, 3, 4, 6\}±{0,0.5,1,1.5,2,3,4,6}. The obvious limitation is in representing numbers larger than 6, which is solved by block scaling: storing a scale factor that multiplies all values in a consecutive block. NVFP4 scales each block of 16 consecutive values based on the largest one in the block (in absolute terms). If that value is −54-54−54, for example, it would be represented as −6-6−6 with a scale factor of 9, and every value in the block would be rounded based on that scale.

> **译**：四位可以表示多达 16 个不同的值：对于 FP4 而言，这些值是 \(\pm\{0, 0.5, 1, 1.5, 2, 3, 4, 6\}\)。显而易见的局限性在于表示大于 6 的数字，这通过块缩放（block scaling）来解决：存储一个比例因子，用于乘以连续块中的所有值。例如，如果该值为 \(-54\)，它将表示为 \(-6\)，比例因子为 \(9\)，块中的每个值都将根据该值进行舍入。

Blackwell GPUs also offer microscaling (MX) formats such as MXFP4 and MXFP8, which scale blocks of 32 values.OCP Microscaling Formats (MX) Specification, Rouhani et al., 2023 The formats used for these scale factors are different as well: NVFP4 scale factors are E4M3, making them more precise but limited in their range, while MXFP4/MXFP8 scale factors are E8M0, far less precise but able to represent a very wide range of values.E4M3 denotes an 8-bit floating point format with one implicit sign bit, four exponent bits, and three mantissa bits. E8M0 has eight exponent bits, no sign bit, and no mantissa bits. The increased precision offered by NVFP4 scale factors tends to represent input data more accurately in LLM workloads, resulting in less quantization error than MXFP4.

> **译**：Blackwell GPU 还提供微缩放（MX）格式，例如 MXFP4 和 MXFP8，它们缩放 32 个值的块（《OCP 微缩放格式（MX）规范》，Rouhani 等人，2023 年）。用于这些比例因子的格式也不同：NVFP4 比例因子是 E4M3，使它们更精确但范围受限，而 MXFP4/MXFP8 比例因子是 E8M0，精度低得多但能够表示非常宽的数值范围（E4M3 表示具有一个隐含符号位、四个指数位和三个尾数位的 8 位浮点格式。E8M0 具有八个指数位、无符号位和无尾数位）。NVFP4 比例因子提供的增加的精度倾向于在 LLM 工作负载中更准确地表示输入数据，从而产生比 MXFP4 更少的量化误差。

The tool below demonstrates how NVFP4 block scaling works, and how it results in quantization error:All figures in this post were made with Inkling 2 Small.

> **译**：下面的工具演示了 NVFP4 块缩放的工作原理，以及它是如何导致量化误差的（本文中的所有图表均使用 Inkling 2 Small 制作）。

High-precision value

> **译**：高精度值

96×6=576

Quantization error: −17.7

> **译**：量化误差：\(-17.7\)

E4M3 scale factor

> **译**：E4M3 比例因子

0

Sign

1101

Exponent

100

Mantissa

(−1₂)0₂ × 10₂(1101₂ − 0111₂) × 1.100₂

= 96

E2M1 value

0

Sign

11

Exponent

1

Mantissa

(−1₂)0₂ × 10₂(11₂ − 01₂) × 1.1₂

= 6

An NVFP4 value reconstructed from an FP4 number and an FP8 scale factor. Edit the input or individual bits to explore the representation. Inspired by float.exposed.

> **译**：由 FP4 数字和 FP8 比例因子重建的 NVFP4 值。编辑输入或单个位以探索表示形式（灵感来自 float.exposed）。

This combination of FP4 and FP8 allows NVFP4 to represent magnitudes as low as 2−102^{-10}2−10 and as high as 2688. In practice, we will often want to represent values outside of this range, so NVFP4 is generally used with a second outer-level scale factor which is saved in FP32 and is applied across a very large group of values, such as an entire tensor. This allows each quantized value to be reconstructed as xiFP4×xi//16FP8×xFP32x^{\text{FP4}}_i \times x^{\text{FP8}}_{i//16} \times x^{\text{FP32}}xiFP4​×xi//16FP8​×xFP32, which effectively allows us to shift the representable range up or down. Setting xFP32x^{\text{FP32}}xFP32 to 2, for example, shifts the range of representable magnitudes from [2−10,2688][2^{-10}, 2688][2−10,2688] to [2−9,5376][2^{-9}, 5376][2−9,5376], and setting it to 0.5 shifts the range in the opposite direction.

> **译**：FP4 和 FP8 的这种组合允许 NVFP4 表示低至 \(2^{-10}\) 和高至 \(2688\) 的量级。在实践中，我们通常希望表示该范围之外的值，因此 NVFP4 通常与第二个外层比例因子一起使用，该比例因子保存在 FP32 中，并应用于一大组值（例如整个张量）。这允许每个量化值被重建为 \(x^{\text{FP4}}_i \times x^{\text{FP8}}_{i//16} \times x^{\text{FP32}}\)，这有效地允许我们将可表示的范围向上或向下平移。例如，将 \(x^{\text{FP32}}\) 设置为 \(2\)，可表示量级的范围从 \([2^{-10}, 2688]\) 平移到 \([2^{-9}, 5376]\)，将其设置为 \(0.5\) 则向相反方向平移范围。

## Block-scaled backward passes

A forward pass through the network multiplies the quantized activations by the quantized weights: y=xqwqTy = x_q w_q^Ty=xq​wqT​. Computing a dot product with NVFP4 takes blocks of 16 values in a row of xqx_qxq​ and a column of wqTw_q^TwqT​, multiplies the pairs, and then multiplies the sum by the scale of each block.

> **译**：网络的前向传播将量化后的激活值与量化后的权重相乘：\(y = x_q w_q^T\)。使用 NVFP4 计算点积需要取 \(x_q\) 的一行和 \(w_q^T\) 的一列中的 16 个值构成的块，将成对的值相乘，然后将总和乘以每个块的缩放因子。

To compute the backward pass, we need to transpose the tensors from the forward pass: dx=gwqdx = g w_qdx=gwq​ and dw=gTxqdw = g^T x_qdw=gTxq​. Now, the blocks take 16 values from columns of xqx_qxq​ and rows of wqTw_q^TwqT​: each value is grouped with 15 different neighbors, resulting in different scale factors and different quantized values represented. The following figure shows the impact of flipping block scaling from rows to columns, which in this case causes the majority of values to be rounded to zero.

> **译**：为了计算反向传播，我们需要对前向传播中的张量进行转置：\(dx = g w_q\) 且 \(dw = g^T x_q\)。此时，这些块取自 \(x_q\) 的列和 \(w_q^T\) 的行中的 16 个值：每个值与 15 个不同的邻居组合，导致产生不同的缩放因子和不同的量化值。下图展示了将块缩放从行翻转为列的影响，在本例中，这导致绝大多数值被舍入为零。

1×16 scale factors16×1 scale factors

> **译**：1×16 缩放因子 16×1 缩放因子

High precision

> **译**：高精度

A 16×16 tile of high-precision data

> **译**：一个 16×16 的高精度数据分块

NVFP4

256 of 256 values survive: each row group fits its own scale

> **译**：256 个值全部保留：每一行组都适配其自身的缩放因子

The large row survives: 19 small values survive too; the other 221 round down to zero

> **译**：大行得以保留；同时有 19 个小值也得以保留；其余 221 个值被向下舍入为零

RetainedLarge valuesRounded to zeroScale-factor group

> **译**：保留 大值 舍入为零 缩放因子组

Quantizing a similar tile with a full row of large values. A separate 1×16 scale for each row preserves every value; using a 16×1 scale for each column instead lets the large row set each column’s scale, and most of the small values flush to zero. Logarithmic height scale, small-value differences expanded.

> **译**：用充满大值的一整行来量化类似的分块。为每一行使用单独的 1×16 缩放因子可以保留每个值；相反，如果为每一列使用 16×1 的缩放因子，则会令大行决定每一列的缩放因子，从而导致多数小值被刷零。对数高度缩放，小值差异已放大。

This creates a mismatch between the tensors used in the forward and backward passes, which can lead to inaccurate gradient computation. For weight tensors, a straightforward solution is suggested by NVIDIA: rather than computing scale factors for each 1×16 block, they compute a single scale factor based on the largest value in each 16×16 square tile, keeping the scale factors identical when the tensor is transposed.Pretraining Large Language Models with NVFP4, NVIDIA et al., 2025; also see the FP8 formulation in DeepSeek-V3 Technical Report, DeepSeek-AI et al., 2024.

> **译**：这导致前向和反向传播中使用的张量之间产生不匹配，从而可能导致梯度计算不准确。对于权重张量，NVIDIA 提出了一种直接的解决方案：他们不是为每个 1×16 的块计算缩放因子，而是基于每个 16×16 方形分块中的最大值计算单个缩放因子，从而在张量转置时保持缩放因子完全相同。Pretraining Large Language Models with NVFP4, NVIDIA et al., 2025；另见 DeepSeek-V3 Technical Report 中的 FP8 公式，DeepSeek-AI et al., 2024。

The main drawback of this approach is that it can cause a lot of values to underflow. Increasing the block size from 16 values to 256 makes it highly sensitive to outliers: a single large value among 256 can push the scale factor up, causing the remaining values to be rounded to zero.

> **译**：这种方法的主要缺点是会导致大量值发生下溢。将块大小从 16 个值增加到 256 个值会使其对异常值极其敏感：256 个值中只要有一个大值就会把缩放因子拉高，从而导致其余的值被舍入为零。

1×16 scale factors16×16 scale factors

> **译**：1×16 缩放因子 16×16 缩放因子

High precision

> **译**：高精度

A 16×16 tile of high-precision data

> **译**：一个 16×16 的高精度数据分块

NVFP4

241 of 256 values survive: the outlier’s 1×16 group is rounded down to zero around it

> **译**：256 个值中有 241 个保留：其周围由异常值构成的 1×16 组被向下舍入为零

Only the outlier survives: all other values round down to zero

> **译**：仅异常值保留：所有其他值均被向下舍入为零

RetainedLarge valuesRounded to zeroScale-factor group

> **译**：保留 大值 舍入为零 缩放因子组

Quantizing a tile with one large outlier. Using a separate scale for each 1×16 group limits the loss of small values compared with a single scale for the entire 16×16 tile. Logarithmic height scale, small-value differences expanded.

> **译**：量化包含一个大异常值的块。与为整个 16×16 分块使用单一缩放因子相比，为每个 1×16 组使用单独的缩放因子限制了小值的损失。对数高度缩放，小值差异已放大。

We tried this approach but ultimately found computing scale factors over 16×16 tiles to be too coarse, hurting CE beyond what we were willing to accept. For NVFP4 training to work, we needed to quantize weights with 1×16 scale factors while avoiding the mismatch introduced during a block-scaled transpose.

> **译**：我们尝试了这种方法，但最终发现针对 16×16 分块计算缩放因子过于粗糙，对交叉熵（CE）的损害超出了我们愿意接受的程度。为了让 NVFP4 训练正常工作，我们需要使用 1×16 缩放因子来量化权重，同时避免块缩放转置期间引入的不匹配。

## Re-quantization with stochastic rounding

The use of 16×16 tiles eliminates the mismatch by enabling bitwise-identical representations between the forward and backward passes — wq=(wqT)Tw_q = (w_q^T)^Twq​=(wqT​)T — but perfect identity isn’t strictly necessary. The important requirement is that the tensors used in the forward and backward passes are equal in expectation: E[wq]=E[(wqT)T]E[w_q] = E[(w_q^T)^T]E[wq​]=E[(wqT​)T]. Preserving the expectation addresses the problem of bias in the backward pass, and loosening the constraint on bitwise equality allows for a few different approaches to the transpose problem posed earlier.

> **译**：16×16 分块的使用通过在前向和反向传播之间实现按位一致的表示（\(w_q = (w_q^T)^T\)）消除了不匹配，但严格的完全一致并非绝对必要。核心要求是前向和反向传播中使用的张量在期望上相等：\(\mathbb{E}[w_q] = \mathbb{E}[(w_q^T)^T]\)。保持期望解决了反向传播中的偏差问题，而放宽对按位等同性的约束则为前面提出的转置问题提供了几种不同的解决途径。

We opted for a straightforward solution: de-quantizing tensors from the forward pass, transposing them in higher precision, and then re-quantizing them with stochastic rounding (SR). Unlike standard quantization, also known as round-to-nearest quantization, SR rounds each value up or down probabilistically, in inverse proportion to its distance from each neighbor.

> **译**：我们选择了一个直接的方案：对来自前向传播的张量进行反量化，在高精度下对其进行转置，然后使用随机舍入（Stochastic Rounding, SR）重新量化它们。与标准量化（也称为就近舍入量化）不同，随机舍入以与其到各个邻近值距离成反比的概率将每个值向上或向下舍入。

For example, let’s assume that the forward pass tensor had a value of 5.4, quantized in a block with scale 9. 5.4 divided by 9 equals 0.6, which rounds to the nearest FP4 value of 0.5. The quantized value used in the forward pass is 4.5, which is now the value we want to recover in the backward pass (in expectation).

> **译**：例如，假设前向传播张量有一个值为 5.4，在缩放因子为 9 的块中进行量化。5.4 除以 9 等于 0.6，四舍五入到最近的 FP4 值 0.5。前向传播中使用的量化值为 4.5，这正是我们现在希望在反向传播中恢复的值（在期望意义上）。

We can de-quantize this value to have it represented in high precision, but in the backward pass that value is now grouped in a different block. Let’s take its new scale to be 2. If we were re-quantizing with NVFP4, 4.5÷2=2.254.5 \div 2 = 2.254.5÷2=2.25 would now need to be quantized to FP4. Deterministic rounding would represent it as a 2, for a quantized value of 2⋅2=42 \cdot 2 = 42⋅2=4. Stochastic rounding instead rounds it to 2 three quarters of the time and to 3, its nearest neighbor from above, a quarter of the time. The value of 4.5 from the forward pass is preserved in expectation after re-quantizing: 2scale⋅(0.75⋅2+0.25⋅3)=4.52_{\text{scale}} \cdot (0.75 \cdot 2 + 0.25 \cdot 3) = 4.52scale​⋅(0.75⋅2+0.25⋅3)=4.5. Crucially, stochastic rounding is also hardware-accelerated on Blackwell GPUs.

> **译**：我们可以对该值进行反量化，使其以高精度表示，但在反向传播中该值现在被组合到了一个不同的块中。假设其新缩放因子为 2。如果我们使用 NVFP4 重新量化，\(4.5 \div 2 = 2.25\) 现在需要被量化为 FP4。确定性舍入会将其表示为 2，量化值为 \(2 \cdot 2 = 4\)。而随机舍入则有四分之三的概率将其舍入为 2，有四分之一的概率将其舍入为 3（其来自上方的最近邻居）。通过重新量化，前向传播中的值 4.5 在期望上得以保留：\(\text{scale} \cdot (0.75 \cdot 2 + 0.25 \cdot 3) = 4.5\)。至关重要的是，随机舍入在 Blackwell GPU 上也是硬件加速的。

In designing this approach we drew inspiration from TetraJet-v2 and Quartet II, which also re-quantize the tensors from the forward pass.TetraJet-v2: Accurate NVFP4 Training for Large Language Models with Oscillation Suppression and Outlier Control, Chen et al., 2025, Quartet II: Accurate LLM Pre-Training in NVFP4 by Improved Unbiased Gradient Estimation, Panferov et al., 2026 A benefit of applying SR directly to de-quantized values is that it lets us choose any precision during re-quantization. We found that stochastically re-quantizing weights and activations to MXFP8, and then computing gradients using MXFP8 matrix multiplications, offers the best tradeoff between accuracy and speed.

> **译**：在设计这种方法时，我们从 TetraJet-v2 和 Quartet II 中汲取了灵感，它们同样对前向传播中的张量进行了重新量化。TetraJet-v2: Accurate NVFP4 Training for Large Language Models with Oscillation Suppression and Outlier Control, Chen et al., 2025；Quartet II: Accurate LLM Pre-Training in NVFP4 by Improved Unbiased Gradient Estimation, Panferov et al., 2026。将 SR 直接应用于反量化值的一个好处是，它允许我们在重新量化期间选择任意精度。我们发现，将权重和激活值随机重新量化为 MXFP8，然后使用 MXFP8 矩阵乘法计算梯度，在准确性与速度之间提供了最佳权衡。

FP32BF16MXFP8NVFP4

> **译**：FP32 BF16 MXFP8 NVFP4

Our quantized linear layer: NVFP4 computation in the forward pass and MXFP8 computation in the backward pass, with stochastic rounding when re-quantizing saved activations and weights.

> **译**：我们的量化线性层：前向传播中进行 NVFP4 计算，反向传播中进行 MXFP8 计算，并在重新量化保存的激活值和权重时使用随机舍入。

## Quantized communications

With our new NVFP4 matrix multiplications (GEMMs), our MoE layer’s forward pass should theoretically have gotten about three times faster compared to our MXFP8 implementation. But after reducing precision, we noticed we were running up against a bottleneck: communications during expert parallelism.

> **译**：凭借我们崭新的 NVFP4 矩阵乘法（GEMM），与我们的 MXFP8 实现相比，我们的 MoE 层前向传播理论上应该快大约三倍。但在降低精度后，我们注意到我们遇到了一个瓶颈：专家并行中的通信。

Since MoE layers are often very large, it is common to split up experts between different GPUs. When computing the MoE layer, a small router decides where each token should go, and tokens are then dispatched to the GPUs containing the routed experts. After completing the GEMMs, the computations of these routed experts are returned to the source GPU and combined to create the MoE layer’s final output. On an NVIDIA GB300 NVL72 system, the tokens will typically be sent over NVLink, which has a bandwidth of 900 GB/s in each direction. At the same time, the NVFP4 GEMMs will run at a speed of up to 15 PFLOPS. Dividing one by the other, each GPU could perform as many as 16,000 floating point operations in the time it takes to receive a single byte. Unless every byte that arrives brings at least that much computation with it, the Tensor Cores sit idle waiting on NVLink.

> **译**：由于 MoE 层通常非常大，因此在不同 GPU 之间拆分专家是很常见的。在计算 MoE 层时，一个小型路由器决定每个 token 的去向，然后将 token 派发到包含所路由专家的 GPU。完成 GEMM 后，这些被路由专家的计算结果被返回到源 GPU 并组合，以创建 MoE 层的最终输出。在 NVIDIA GB300 NVL72 系统上，token 通常会通过双向带宽均为 900 GB/s 的 NVLink 进行传输。与此同时，NVFP4 GEMM 的运行速度最高可达 15 PFLOPS。将两者相除，接收单个字节所需的时间内，每个 GPU 可以执行多达 16,000 次浮点运算。除非到达的每个字节都携带了足够多的计算量，否则张层核心（Tensor Core）将闲置等待 NVLink。

We found this imbalance created bottlenecks where either the MoE GEMMs were unable to execute because they were waiting to receive the dispatched tokens, or the following operation (in Inkling 2 Small, short convolutions) was unable to start because it was waiting to receive the combined tokens. During dispatch, we avoid this issue by dispatching tokens in NVFP4. Like TetraJet-v2 and Quartet II, our backward pass is computed using quantized — not high-precision — activations from the forward pass (note the input to the weight gradient, or WGRAD, computation in Figure 4), which reduces the amount of data sent over NVLink enough to alleviate the dispatch bottleneck. During combine, however, the output activations need to remain in higher precision (by default, BF16) to avoid impairing model performance.

> **译**：我们发现这种不平衡会导致瓶颈：要么 MoE GEMM 因为等待接收分发（dispatch）的 token 而无法执行，要么后续的操作（在 Inkling 2 Small 中为短卷积）因为等待接收合并（combine）的 token 而无法启动。在分发期间，我们通过采用 NVFP4 分发 token 来避免这一问题。与 TetraJet-v2 和 Quartet II 类似，我们的反向传播计算使用的是前向传播中量化（而非高精度）的激活值（参见图 4 中权重梯度（WGRAD）计算的输入），这充分减少了通过 NVLink 传输的数据量，从而缓解了分发瓶颈。然而，在合并期间，输出激活值需要保持较高精度（默认情况下为 BF16），以避免损害模型性能。

We alleviate the communications bottleneck by quantizing the data transmitted during combine as well. We initially experimented with quantizing the resulting activations to MXFP8, but found that this impaired performance too much due to MXFP8’s poor representation of outlier values. Instead, we found that performing a 32-dimensional random Hadamard transform (RHT) and then quantizing to block-scaled S2F6, another 8-bit format, resulted in no measurable accuracy degradation during training.

> **译**：我们同样通过对合并期间传输的数据进行量化来缓解通信瓶颈。我们最初曾尝试将生成的激活值量化为 MXFP8，但发现由于 MXFP8 对异常值（outlier）的表征能力较差，这严重损害了性能。相反，我们发现执行 32 维随机阿达马变换（RHT），然后量化为另一种 8 位格式——块缩放的 S2F6，在训练过程中不会导致可测量的精度下降。

16-bit combine8-bit combine

> **译**：16位合并8位合并

- Dispatch all-to-all
- w13 GEMM
- Quantization
- w2 GEMM
- Combine all-to-all

Fine-grained overlapping and expert waves, as in DeepSeek-V4.DeepSeek-V4: Towards Highly Efficient Million-Token Context Intelligence, DeepSeek-AI et al., 2026 Quantizing data during combine speeds up the MoE by reducing the tail of combine on the right side of the figure.

> **译**：细粒度重叠与专家波（Expert Waves），如 DeepSeek-V4 所示。DeepSeek-V4: Towards Highly Efficient Million-Token Context Intelligence, DeepSeek-AI 等人，2026 年。通过在合并期间对数据进行量化，缩短了图右侧合并的尾部，从而加速了 MoE。

RHTs apply a rotation which tends to smooth out the input data. This can reduce quantization error when the input data contains outliers. Existing works have shown that in low precision, integer formats can often represent RHT-transformed data with more accuracy than floating-point formats.INT v.s. FP: A Comprehensive Study of Fine-Grained Low-bit Quantization Formats, Chen et al., 2025, Bridging the Gap Between Promise and Performance for Microscaling FP4 Quantization, Egiazarian et al., 2025 S2F6 is a fixed-point format with two signed integer bits and six fractional bits, and it can represent linearly interpolated values from −128/64-128/64−128/64 to 127/64127/64127/64, closely resembling an integer format. The figure below shows how the Hadamard transformation smooths out the input data, allowing us to quantize it with a smaller scale factor, which in turn reduces quantization error.

> **译**：RHT 应用了一种倾向于平滑输入数据的旋转。当输入数据包含异常值时，这可以减少量化误差。现有研究表明，在低精度下，整数格式通常能比浮点格式以更高的精度表征 RHT 变换后的数据。INT v.s. FP: A Comprehensive Study of Fine-Grained Low-bit Quantization Formats, Chen 等人，2025 年；Bridging the Gap Between Promise and Performance for Microscaling FP4 Quantization, Egiazarian 等人，2025 年。S2F6 是一种定点格式，具有 2 个符号整数位和 6 个小数位，它可以表征从 \(-128/64\) 到 \(127/64\) 的线性插值数值，非常类似于整数格式。下图展示了阿达马变换如何平滑输入数据，使我们能够用更小的比例因子（scale factor）对其进行量化，进而减少量化误差。

PlayPlaying…Replay

> **译**：播放正在播放…重播

High-precision data

> **译**：高精度数据

After the RHT

ValueOutlier (|v| ≥ 200)

> **译**：异常值（\(|v| \ge 200\)）

A random Hadamard transform spreads values more evenly while preserving total energy, and as an orthogonal transformation, it can later be inverted exactly to recover the original data. Red points track the values that were outliers before the transform.

> **译**：随机阿达马变换在保持总能量不变的同时，能使数值分布更均匀；作为一种正交变换，它随后可以被精确求逆以恢复原始数据。红色的点追踪了变换前属于异常值的数值。

Conveniently, Blackwell GPUs contain specialized PTX instructions to efficiently convert data to and from block-scaled S2F6 with FP8 scale factors:cvt.rn.dst.src denotes a data-type conversion from src to dst. See the PTX ISA for more detail.

> **译**：幸运的是，Blackwell GPU 包含专门的 PTX 指令，可高效地在带 FP8 比例因子的块缩放 S2F6 格式之间进行数据转换：`cvt.rn.dst.src` 表示从 src 到 dst 的数据类型转换。更多详情请参见 PTX ISA。

cvt.frnd2.satfinite{.relu}{.scaled::n2::ue8m0}.s2f6x2.f32

> **译**：cvt.frnd2.satfinite{.relu}{.scaled::n2::ue8m0}.s2f6x2.f32
d, a, b{, scale-factor};

> **译**：d, a, b{, scale-factor};
cvt.frnd2.satfinite{.relu}{.scaled::n2::ue8m0}.s2f6x2.bf16x2

> **译**：cvt.frnd2.satfinite{.relu}{.scaled::n2::ue8m0}.s2f6x2.bf16x2
d, a{, scale-factor};

> **译**：d, a{, scale-factor};
cvt.rn{.satfinite}{.relu}{.scaled::n2::ue8m0}.bf16x2.s2f6x2

> **译**：cvt.rn{.satfinite}{.relu}{.scaled::n2::ue8m0}.bf16x2.s2f6x2
d, a{, scale-factor};

> **译**：d, a{, scale-factor};
This made it possible for us to implement very efficient kernels for this data type. After computing the MoE output on each GPU, in the epilogue of the w2 grouped GEMM, we efficiently compute the RHT and quantize to block-scaled S2F6, using one scale factor for every 32 values. While the data is being received, it is then de-quantized and aggregated on the fly, after which the RHT is inverted. This reduces the volume of data transmitted during combine from 16 bits per value to 8.25 bits per value, reducing the combine tail and speeding up the MoE layer as can be seen in Figure 5.

> **译**：这使我们能够为该数据类型实现非常高效的核函数（kernels）。在每个 GPU 上计算出 MoE 输出后，我们在 w2 分组 GEMM 的后记（epilogue）中，使用每 32 个值对应一个比例因子的方式，高效计算 RHT 并量化为块缩放的 S2F6。在接收数据的同时，数据会被动态反量化并聚合，随后对 RHT 进行求逆。这使合并期间传输的数据量从每个值 16 位降至 8.25 位，缩短了合并尾部，并如图 5 所示加速了 MoE 层。

## Kernels for low-precision training

Taking full advantage of NVFP4 requires specialized kernels which we’ve developed in-house for our low-precision recipes. Our MoE fusion kernel stack is codenamed BBBK, the Big Beautiful Blackwell Kernel. It powers training and inference with peak hardware utilization while maintaining fully deterministic computation.

> **译**：要充分发挥 NVFP4 的潜力，需要专门的核函数，这是我们为低精度方案在内部专门开发的。我们的 MoE 融合核函数栈代号为 BBBK（Big Beautiful Blackwell Kernel，伟大的美妙 Blackwell 核函数）。它为训练和推理提供动力，在保持完全确定性计算的同时实现峰值硬件利用率。

The process for computing MoE layers is generally dominated by matrix multiplications. We saturate the Tensor Cores using the largest 2SM UMMA instruction unique to GB300 (K=96), fed by a 6-stage multiplicand pipeline and a 7-stage scale factor pipeline. Our precision recipes, however, also place heavy demands on the GPU’s arithmetic logic units (ALUs). Even when the Tensor Cores are saturated, kernels can stall on ALU-heavy steps such as computing scale factors, re-quantizing weights, applying stochastic rounding, and coalescing data transfers.

> **译**：计算 MoE 层的过程通常以矩阵乘法为主。我们利用 GB300 独有的最大 2SM UMMA 指令（\(K=96\>）来填满 Tensor Core，该指令由 6 级被乘数流水线和 7 级比例因子流水线提供支持。然而，我们的精度方案对 GPU 的算术逻辑单元（ALU）也提出了沉重的要求。即使在 Tensor Core 饱和的情况下，核函数仍可能在 ALU 密集型步骤（如计算比例因子、重新量化权重、应用随机舍入以及合并数据传输）上发生停顿。

To eliminate these stalls, BBBK keeps as many hardware pipelines simultaneously saturated as possible. For example, we fuse the RHT and S2F6 quantization directly into the w2 GEMM epilogue. More broadly, we pair aggressive epilogue fusion with ALU vectorization, instruction scheduling, register planning and packing, and speculative megakernel scheduling. In training, BBBK simultaneously saturates NVLink, the ALUs, and the Tensor Cores, while in RL sampling it reaches the latency floor set by NVLink and HBM.

> **译**：为了消除这些停顿，BBBK 保持尽可能多的硬件流水线同时处于饱和状态。例如，我们将 RHT 和 S2F6 量化直接融合到 w2 GEMM 的后记中。更广泛地说，我们将激进的后记融合与 ALU 向量化、指令调度、寄存器规划与打包以及推测性巨型核函数调度（speculative megakernel scheduling）结合起来。在训练中，BBBK 同时使 NVLink、ALU 和 Tensor Core 饱和；而在 RL 采样中，它则达到了由 NVLink 和 HBM 设定的延迟下限。

## Recipe details

We took inspiration from several other existing works on NVFP4 training to round out our recipe. We keep the last 16.6% of layers in higher precision, which we compute in MXFP8 rather than BF16.NVIDIA’s recipe sets this proportion to 15%, but in our pretraining ladder, we scale layer count by a factor of 6, so setting the proportion to ⅙ works nicely in our setup. When quantizing activations, we use Four Over Six (4/6), a technique which selects between two scale factors during NVFP4 quantization in order to reduce quantization error.Four Over Six: More Accurate NVFP4 Quantization with Adaptive Block Scaling, Cook et al., 2025; also see Ziang Li’s writeup for a nice explanation of the technique. We forgo 4/6 when quantizing weights.

> **译**：我们从其他关于 NVFP4 训练的现有研究中汲取灵感，完善了我们的方案。我们将最后 16.6% 的层保持在较高精度，使用 MXFP8 而非 BF16 来计算它们。NVIDIA 的方案将这一比例设为 15%，但在我们的预训练阶梯（pretraining ladder）中，层数按 6 的因数进行缩放，因此在我们的设置中将比例设为 \(\frac{1}{6}\) 非常合适。在量化激活值时，我们使用“四选六”（Four Over Six，简称 4/6），这是一种在 NVFP4 量化过程中在两个比例因子之间进行选择的技术，旨在减少量化误差。Four Over Six: More Accurate NVFP4 Quantization with Adaptive Block Scaling, Cook 等人，2025 年；亦可参见 Ziang Li 对该技术的精彩解释。我们在量化权重时放弃使用 4/6。

Drawing inspiration from Composer 2, we use per-expert outer scales when quantizing weights and per-token outer scales when quantizing activations, allowing for higher efficiency, batch-invariance, and no worry about causality leakage.Composer 2 Technical Report, Cursor et al., 2026 In our largest training jobs, this recipe has worked without changes during both SFT and RL. In pretraining Inkling 2 Small it costs about 2% in compute efficiency, meaning the model reaches the loss it would have reached with about 2% fewer FLOPs if trained in MXFP8, in exchange for the speedup provided by NVFP4. In RL the gain was much larger: a substantial end-to-end speedup with no discernible difference in reward.

> **译**：受 Composer 2 的启发，我们在量化权重时使用每专家外层缩放（per-expert outer scales），在量化激活值时使用每 token 外层缩放（per-token outer scales），从而实现了更高的效率、批处理不变性（batch-invariance），并且无需担心因果泄漏。Composer 2 Technical Report, Cursor 等人，2026 年。在我们最大的训练任务中，该方案在 SFT 和 RL 期间均无需修改即可正常工作。在预训练 Inkling 2 Small 时，它耗费了大约 2% 的计算效率（这意味着如果使用 MXFP8 训练，模型达到相同损失所需的 FLOPs 约减少 2%），以此换取 NVFP4 带来的加速。而在 RL 中，收益则要大得多：实现了显著的端到端加速，且奖励（reward）没有明显差异。

## Closing thoughts

A decade ago, it was unclear whether neural networks could be trained using fewer than 32 bits per parameter: the default format remained FP32 as recently as 2020, when BF16 first came to NVIDIA GPUs with Ampere.NVIDIA Ampere Architecture In-Depth, Krashinsky et al., 2020 Today, we often find ourselves referring to BF16 as “high precision,” and we have found robust use cases for training with 8-bit and even 4-bit formats! We’re inspired by NVIDIA’s forward-thinking hardware design that has made these advancements possible. We will continue to push forward: we are actively exploring recipes that enable FP4 computation of the backward pass, as well as how our recipes will evolve on NVIDIA’s latest Vera Rubin systems.

> **译**：十年前，人们还不清楚神经网络是否可以使用每个参数少于 32 位进行训练：直到 2020 年 BF16 随 Ampere 首次引入 NVIDIA GPU 时，默认格式依然是 FP32。NVIDIA Ampere Architecture In-Depth, Krashinsky 等人，2020 年。今天，我们经常将 BF16 称为“高精度”，并且我们已经为使用 8 位甚至 4 位格式进行训练找到了稳健的应用场景！NVIDIA 前瞻性的硬件设计使这些进步成为可能，这令我们深受鼓舞。我们将继续奋力前行：我们正在积极探索使反向传播能够进行 FP4 计算的方案，以及我们的方案将如何在 NVIDIA 最新的 Vera Rubin 系统上演进。

The acceleration of both our pre- and post-training is the result of a constellation of improvements in science and engineering, touching every part of the stack and compounding on each other. Months ago, a training run of a model similar in size to Inkling 2 Small took several weeks; Inkling 2 Small was pretrained in just 68 hours on GB300 NVL72 racks. Our numerics recipe is just one piece of these many improvements, and one we’re continuing to iterate on.

> **译**：无论预训练还是后训练的加速，都是科学与工程领域一系列改进共同作用的结果。这些改进触及了技术栈的每一个部分，并且相互叠加、成效倍增。几个月前，训练一个与 Inkling 2 Small 规模相似的模型需要几周时间；而 Inkling 2 Small 仅在 GB300 NVL72 机架上用时 68 小时就完成了预训练。我们的数值算法只是众多改进中的一部分，我们也将继续对这一部分进行迭代优化。

We are learning new lessons with every experiment and training run, and we look forward to sharing more of these with you in future posts.

> **译**：我们在每一次实验和训练运行中都在吸取新的经验教训，并期待在未来的文章中与大家分享更多成果。

## Citation

Please cite this work as:

> **译**：请按以下格式引用本工作：

Cook, Jack and Thinking Machines Lab, "End‑to‑End 4‑Bit Training",

> **译**：Cook, Jack 和 Thinking Machines Lab，“端到端 4 位训练”，
Thinking Machines Lab: Connectionism, Nov 2026.

> **译**：Thinking Machines Lab: Connectionism，2026 年 11 月。
Or use the BibTeX citation:

> **译**：或使用 BibTeX 引用：

@article{cook2026lowprecision,

> **译**：@article{cook2026lowprecision,
author = {Jack Cook and Thinking Machines Lab},

> **译**：author = {Jack Cook and Thinking Machines Lab},
title = {End‑to‑End 4‑Bit Training},

> **译**：title = {End‑to‑End 4‑Bit Training},
journal = {Thinking Machines Lab: Connectionism},

> **译**：journal = {Thinking Machines Lab: Connectionism},
year = {2026},
note = {https://thinkingmachines.ai/blog/end-to-end-4-bit-training/},

> **译**：note = {https://thinkingmachines.ai/blog/end-to-end-4-bit-training/},
}
