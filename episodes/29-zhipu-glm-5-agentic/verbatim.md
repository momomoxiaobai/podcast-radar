# GLM-5: From Vibe Coding to Agentic Engineering (Zhipu AI Technical Report) · 原文全文（Original Full Text）

> **官方原链接**：[https://arxiv.org/abs/2602.15763](https://arxiv.org/abs/2602.15763)
>
> **说明**：完整保留官方原始文本用于精读核对与检索；中文精华解读见 [[tab:digest|精华摘要]] 与 [[tab:transcript|精编全文]]。

# GLM-5: from Vibe Coding to Agentic Engineering

GLM-5 Team

Affiliation: Zhipu AI  &  Tsinghua University

> **译**：所属机构：智谱 AI 与清华大学

Affiliation: (For the complete list of authors, please refer to the Contribution section)

> **译**：所属机构：（完整作者名单请参见“贡献”部分）

Abstract

We present GLM-5, a next-generation foundation model designed to transition the paradigm of vibe coding to agentic engineering.

> **译**：我们推出了 GLM-5，这是一款新一代基础模型，旨在将“氛围编程”（vibe coding）范式推向智能体工程（agentic engineering）。
Building upon the agentic, reasoning, and coding (ARC) capabilities of its predecessor, GLM-5 adopts DSA to significantly reduce training and inference costs while maintaining long-context fidelity. To advance model alignment and autonomy, we implement a new asynchronous reinforcement learning infrastructure that drastically improves post-training efficiency by decoupling generation from training. Furthermore, we propose novel asynchronous agent RL algorithms that further improve RL quality, enabling the model to learn from complex, long-horizon interactions more effectively. Through these innovations, GLM-5 achieves state-of-the-art performance on major open benchmarks. Most critically, GLM-5 demonstrates unprecedented capability in real-world coding tasks, surpassing previous baselines in handling end-to-end software engineering challenges. Code, models, and more information are available at https://github.com/zai-org/GLM-5.

> **译**：在继承前代模型的智能体、推理与编码（ARC）能力的基础上，GLM-5 采用了 DSA，在显著降低训练和推理成本的同时保持了长文本保真度。为了推进模型对齐与自主性，我们实现了一种全新的异步强化学习基础设施，通过将生成与训练解耦，大幅提升了后训练效率。此外，我们提出了新颖的异步智能体强化学习算法，进一步提升了强化学习质量，使模型能够更有效地从复杂、长时序（long-horizon）交互中进行学习。通过这些创新，GLM-5 在各大开源基准测试中取得了领先的性能。最关键的是，GLM-5 在现实世界的编码任务中展现出了空前的能力，在处理端到端软件工程挑战时超越了以往的基线。代码、模型及更多信息可在 https://github.com/zai-org/GLM-5 获取。

Figure 1: Results of GLM-5, DeepSeek-V3.2, Claude Opus 4.5, Gemini 3 Pro, and GPT-5.2 (xhigh) on 8 agentic, reasoning, and coding benchmarks: Humanity’s Last Exam, SWE-bench Verified, SWE-bench Multilingual, Terminal-Bench 2.0, BrowseComp, MCP-Atlas, τ2\tau^{2}-Bench, Vending Bench 2.

> **译**：图 1：GLM-5、DeepSeek-V3.2、Claude Opus 4.5、Gemini 3 Pro 和 GPT-5.2 (xhigh) 在 8 个智能体、推理和编码基准测试上的结果：Humanity’s Last Exam、SWE-bench Verified、SWE-bench Multilingual、Terminal-Bench 2.0、BrowseComp、MCP-Atlas、\(\tau^{2}\)-Bench、Vending Bench 2。

## 1 Introduction

The pursuit of Artificial General Intelligence (AGI) requires not only scaling model parameters but also fundamentally rethinking the efficiency of intelligence and the architecture of autonomous improvement. With the release of GLM-4.5, we demonstrated that uniting Agentic, Reasoning, and Coding (ARC) capabilities into a single Model-of-Experts (MoE) architecture could yield state-of-the-art results across diverse benchmarks. However, as Large Language Models (LLMs) transition from passive knowledge repositories to active problem solvers, the dual challenges of computational cost and real-world adaptability—particularly in complex software engineering—have become the primary bottlenecks.

> **译**：追求通用人工智能（AGI）不仅需要扩展模型参数，还需要根本性地重新思考智能的效率和自主进化架构。随着 GLM-4.5 的发布，我们证明了将智能体、推理和编码（ARC）能力统一到一个专家混合（MoE）架构中，能够在各种基准测试中产生领先的结果。然而，随着大语言模型（LLM）从被动的知识库转变为主动的问题解决者，计算成本和现实世界适应性这两大双重挑战——尤其是在复杂的软件工程中——已成为主要的瓶颈。

We present GLM-5, our next-generation flagship model designed to overcome these barriers. GLM-5 represents a paradigm shift in both performance and efficiency, achieving state-of-the-art status on major open leaderboards, including ArtificialAnalysis.ai, the LMArena Text, and the LMArena Code. More significantly, GLM-5 redefines the standard for real-world coding, demonstrating an unprecedented ability to handle complex, end-to-end software development tasks that go far beyond the scope of traditional static benchmarks like SWE-bench.

> **译**：我们推出了 GLM-5，这是我们旨在克服这些障碍的新一代旗舰模型。GLM-5 代表了性能和效率的范式转变，在 ArtificialAnalysis.ai、LMArena Text 和 LMArena Code 等主要开源排行榜上取得了领先地位。更重要的是，GLM-5 重新定义了现实世界编码的标准，展现出处理复杂、端到端软件开发任务的前所未有的能力，这远远超出了 SWE-bench 等传统静态基准测试的范围。

Results.

Figure 1 shows the results of GLM-5, GLM-4.7, Claude Opus 4.5, Gemini 3 Pro, and GPT-5.2 (xhigh) on 8 agentic, reasoning, and coding benchmarks: Humanity’s Last Exam [34], SWE-bench Verified [19], SWE-bench Multilingual [53], Terminal-Bench 2.0 [45], BrowseComp [50], MCP-Atlas [6], τ2\tau^{2}-Bench [55; 7], Vending Bench 2 [3]. On average, GLM-5 achieves about 20% improvement over our last version GLM-4.7, and is comparable to Claude Opus 4.5 and GPT-5.2 (xhigh), and better than Gemini 3 Pro.

> **译**：图 1 显示了 GLM-5、GLM-4.7、Claude Opus 4.5、Gemini 3 Pro 和 GPT-5.2 (xhigh) 在 8 个智能体、推理和编码基准测试上的结果：Humanity’s Last Exam [34]、SWE-bench Verified [19]、SWE-bench Multilingual [53]、Terminal-Bench 2.0 [45]、BrowseComp [50]、MCP-Atlas [6]、\(\tau^{2}\)-Bench [55; 7]、Vending Bench 2 [3]。平均而言，GLM-5 比我们的上一版本 GLM-4.7 提升了约 20%，与 Claude Opus 4.5 和 GPT-5.2 (xhigh) 相当，并且优于 Gemini 3 Pro。

GLM-5 scores 50 on the Intelligence Index v4.0 and is the new open weights leader (Cf. Figure 2), up from GLM-4.7’s score of 42 - an 8 point jump driven by improvements across agentic performance and knowledge/hallucination. This is the first time an open weights model has achieved a score of 50 on the Artificial Analysis Intelligence Index v4.0.

> **译**：GLM-5 在智能指数（Intelligence Index）v4.0 上得分为 50，成为新的开源权重领先者（参见图 2），比 GLM-4.7 的 42 分提高了 8 分——这一跃升是由智能体性能以及知识/幻觉方面的改进所驱动的。这是开源权重模型首次在 Artificial Analysis 智能指数 v4.0 上获得 50 分。

Figure 2: Artificial Analysis Intelligence Index v4.0 incorporates 10 evaluations: GDPval-AA, τ2\tau^{2}-Bench Telecom, Terminal-Bench Hard, SciCode, AA-LCR, AA-Omniscience, IFBench, Humanity’s Last Exam, GPQA Diamond, CritPt.

> **译**：图 2：Artificial Analysis 智能指数 v4.0 包含 10 项评估：GDPval-AA、\(\tau^{2}\)-Bench Telecom、Terminal-Bench Hard、SciCode、AA-LCR、AA-Omniscience、IFBench、Humanity’s Last Exam、GPQA Diamond、CritPt。

Figure 3: On LMArena, GLM-5 is the #1 open model in both Text Arena and Code Arena.

> **译**：图 3：在 LMArena 上，GLM-5 是文本竞技场（Text Arena）和代码竞技场（Code Arena）中排名第一的开源模型。

Figure 4: Results on several long-horizon tasks. Left: Vending-Bench 2; Right: CC-Bench-V2.

> **译**：图 4：几个长时序任务的结果。左侧：Vending-Bench 2；右侧：CC-Bench-V2。

LMArena, initiated by UC Berkeley, is a transparent, shared space to evaluate and compare frontier AI capabilities by human judgment with millions of real tasks, including writing, coding, reasoning, designing, searching, and creating. The large volume of human interactions generates signals of real-world utility, making it different from the other static benchmarks.

> **译**：LMArena 由加州大学伯克利分校发起，是一个透明、共享的空间，通过包含写作、编码、推理、设计、搜索和创作等数百万真实任务的人类判断来评估和比较前沿 AI 能力。海量的人类交互产生了现实世界效用的信号，使其区别于其他静态基准测试。
Figure 3 shows that GLM-5 again is the #1 open model in both Text Arena and Code Arena, and overall

> **译**：图 3 显示 GLM-5 再次成为文本竞技场和代码竞技场中排名第一的开源模型，并且总体上
on par with Claude-Opus-4.5 and Gemini-3-pro.

> **译**：与 Claude-Opus-4.5 和 Gemini-3-pro 不相上下。

Long-term coherence in agents becomes more and more important. Coding agents can now write code autonomously for hours, and the length and breadth of tasks AI models are able to complete are likely to increase. We use two benchmarks, Vending-Bench 2 and CC-Bench-V2, to evaluate how GLM-5 is able to complete long-horizon tasks.

> **译**：智能体中的长期连贯性变得越来越重要。编码智能体现在可以自主编写代码数小时，AI 模型能够完成的任务长度和广度可能会进一步增加。我们使用两个基准测试 Vending-Bench 2 和 CC-Bench-V2 来评估 GLM-5 完成长时序任务的能力。
Vending-Bench 2 is a benchmark for measuring AI model performance in running a business over long time horizons. Models are tasked with running a simulated vending machine business over a year and are scored on their bank account balance at the end.

> **译**：Vending-Bench 2 是一个用于衡量 AI 模型在长期运营业务中表现的基准测试。模型被赋予在一年内运营模拟自动售货机业务的任务，并根据结束时的银行账户余额进行评分。
Figure 4 (left) shows that GLM-5 ranks #1 among all open-source models, finishing with a final account balance of $4,432. It approaches Claude Opus 4.5, demonstrating strong long-term planning and resource management.

> **译**：图 4（左）显示 GLM-5 在所有开源模型中排名第一，最终账户余额为 4,432 美元。它接近 Claude Opus 4.5，展现出强大的长期规划和资源管理能力。
Figure 4 (right) further shows results on our internal evaluation suite CC-Bench-V2. GLM-5 significantly outperforms GLM-4.7 across frontend, backend, and long-horizon tasks, narrowing the gap with Claude Opus 4.5.

> **译**：图 4（右）进一步展示了在我们内部评估套件 CC-Bench-V2 上的结果。GLM-5 在前端、后端和长时序任务上均显著优于 GLM-4.7，缩小了与 Claude Opus 4.5 的差距。

Figure 5: Overall training pipeline of GLM-5.

> **译**：图 5：GLM-5 的整体训练流水线。

Methods.

Figure 5 shows the overall training pipeline of GLM-5.

> **译**：图 5 展示了 GLM-5 的整体训练流水线。
Our Base Model training began with a massive 27 trillion token corpus, prioritizing code and reasoning early on. We then employed a distinct Mid-training phase to progressively extend context length from 4K to 200K, focusing specifically on long-context agentic data to ensure stability in complex workflows.

> **译**：我们的基准模型训练始于一个庞大的 27 万亿 token 语料库，早期优先考虑代码和推理。随后，我们采用了一个独特的中间训练阶段，将上下文长度从 4K 逐步扩展到 200K，重点关注长时序智能体数据，以确保复杂工作流中的稳定性。
In Post-Training, we moved beyond standard SFT. We implemented a sequential Reinforcement Learning pipeline—starting with Reasoning RL, followed by Agentic RL, and finishing with General RL. Crucially, we utilized On-Policy Cross-Stage Distillation throughout this process to prevent catastrophic forgetting, ensuring the model retains its sharp reasoning edge while becoming a robust generalist.

> **译**：在后训练中，我们超越了标准的 SFT。我们实施了顺序强化学习流水线——从推理强化学习开始，接着是智能体强化学习，最后以通用强化学习结束。至关重要的是，我们在整个过程中采用了同策略跨阶段蒸馏（On-Policy Cross-Stage Distillation），以防止灾难性遗忘，确保模型在成为强大的通才的同时，保留其敏锐的推理优势。
In summary, the leap in GLM-5’s performance is driven by the following technical contributions:

> **译**：综上所述，GLM-5 性能的飞跃归功于以下技术贡献：

First, we adopt DSA (DeepSeek Sparse Attention) [9], a novel architectural innovation that significantly reduces both training and inference costs. While GLM-4.5 improved efficiency through a standard MoE architecture, DSA allows GLM-5 to dynamically allocate attention resources based on token importance, drastically lowering the computational overhead without compromising long-context understanding or reasoning depth. With DSA, we scale the model parameters up to 744B and extend the training token budget to  28.5T tokens.

> **译**：首先，我们采用了 DSA（DeepSeek Sparse Attention）[9]，这是一种新颖的架构创新，显著降低了训练和推理成本。虽然 GLM-4.5 通过标准 MoE 架构提高了效率，但 DSA 允许 GLM-5 根据 token 重要性动态分配注意力资源，在不损及长上下文理解或推理深度的情况下大幅降低计算开销。通过 DSA，我们将模型参数扩展到 744B，并将训练 token 预算扩展到约 28.5T token。

Second, we have engineered a new asynchronous reinforcement learning infrastructure. Building on the “slime” framework and the decoupled rollout engines initialized in GLM-4.5, our new infrastructure further decouples generation from training to maximize GPU utilization. This system allows for massive-scale exploration of agent trajectories without the synchronization bottlenecks that previously hampered iteration speed, significantly improving the efficiency of our RL post-training pipeline.

> **译**：其次，我们设计了一种全新的异步强化学习基础设施。基于“slime”框架和在 GLM-4.5 中初始化的解耦 rollout 引擎，我们的新基础设施进一步将生成与训练解耦，以最大化 GPU 利用率。该系统允许对智能体轨迹进行大规模探索，而不会出现以往阻碍迭代速度的同步瓶颈，从而显著提高了强化学习后训练流水线的效率。

Third, we present novel asynchronous Agent RL algorithms designed to enhance the quality of autonomous decision-making. In GLM-4.5, we utilized iterative self-distillation and outcome supervision to train agents. For GLM-5, we have developed asynchronous algorithms that allow the model to learn from diverse, long-horizon interactions continuously. These algorithms are specifically optimized to improve the model’s planning and self-correction capabilities in dynamic environments, directly contributing to our dominance in real-world coding scenarios.

> **译**：第三，我们提出了全新的异步智能体强化学习算法，旨在提升自主决策的质量。在 GLM-4.5 中，我们利用迭代自蒸馏和结果监督来训练智能体。对于 GLM-5，我们开发了异步算法，使模型能够从多样化、长程的交互中持续学习。这些算法经过专门优化，能够提升模型在动态环境中的规划与自我纠错能力，直接助力我们在真实世界代码场景中占据主导地位。

Last, one more technical contribution lies in the fact that, from the first day, GLM-5 is full-stack adapted to Chinese GPU ecosystems. We have successfully completed deep optimization—spanning from underlying kernels to upper-level inference frameworks—across seven mainstream domestic chip platforms, including Huawei Ascend, Moore Threads, Hygon, Cambricon, Kunlunxin, MetaX, and Enflame.

> **译**：最后，另一项技术贡献在于，GLM-5 从第一天起就实现了对中国 GPU 生态的全栈适配。我们已经完成了从底层内核到上层推理框架的深度优化，横跨华为昇腾、摩尔线程、海光、寒武纪、昆仑芯、壁仞科技（MetaX）以及天数智芯（Enflame）等七大主流国产芯片平台。

With these advancements, GLM-5 stands not just as a more powerful model but as a more efficient and practical foundation for the next generation of AI agents. We release GLM-5 to the community to further advance the frontier of efficient, agentic general intelligence.

> **译**：凭借这些进展，GLM-5 不仅是一款更强大的模型，更成为下一代 AI 智能体更高效、更实用的基础底座。我们将 GLM-5 开源发布给社区，以进一步推进行之有效、具身智能（agentic）的通用智能前沿。

## 2 Pre-Training

Similar to GLM-4.5, the base model of GLM-5 goes through two stages: pre-training for general language and coding capacity, and mid-training for agentic and long-context capacity. We extend the training token budget for all the training stages of GLM-5, totaling 28.5 trillion tokens for the base model.

> **译**：与 GLM-4.5 类似，GLM-5 的基座模型经历了两个阶段：用于通用语言和代码能力的预训练，以及用于智能体和长文本能力的持续预训练（mid-training）。我们延长了 GLM-5 所有训练阶段的训练 token 预算，基座模型总计使用了 2.85 万亿（28.5 trillion）token。

### 2.1 Architecture

Model size scaling.

> **译**：模型规模扩展。

GLM-5 scales to 256 experts and reduces its layer count to 80 to minimize expert parallelism communication overhead. This results in a 744B parameter model (40B active parameters), doubling the total size of GLM-4.5, which utilized 355B total and 32B active parameters.

> **译**：GLM-5 将专家数量扩展至 256 个，并将层数减少到 80 层，以最小化专家并行通信开销。这带来了一个拥有 7440 亿（744B）参数的模型（其中 400 亿为激活参数），相比 GLM-4.5（总参数 3550 亿，激活参数 320 亿）总规模翻了一番。

Table 1: Evaluation results for GQA-8 and variants of MLA.

> **译**：表 1：GQA-8 及 MLA 变体的评估结果。

Dataset
Hellaswag
MMLU
C-Eval
RACE
BBH
GSM8K
HumanEval

GQA-8
77.3
61.2
60.0
79.6
53.3
47.6
38.5

MLA
77.3
61.5
59.7
77.8
48.9
46.2
33.5

MLA + Muon Split

> **译**：MLA + Muon 拆分（Muon Split）
77.8
62.5
62.1
79.9
51.8
45.0
36.7

MLA-256 + Muon Split

> **译**：MLA-256 + Muon 拆分（Muon Split）
77.4
62.0
59.9
79.6
51.3
47.5
36.6

Multi-latent Attention.

> **译**：多潜伏注意力（Multi-latent Attention）。

By employing reduced key-value vectors, Multi-latent attention (MLA) [24] matches the effectiveness of Grouped-Query Attention (GQA) but offers superior GPU memory savings and faster processing for long-context sequences.

> **译**：通过采用缩减的键值向量，多潜伏注意力（MLA）[24] 实现了与分组查询注意力（GQA）相当的效果，但带来了更优的 GPU 显存节省以及更快长文本序列处理速度。

However, in our experiments with Muon optimizer, we find that MLA with a 576-dimension latent KV-cache cannot match the performance of GQA with 8 query groups (denoted as GQA-8, 2048-dimension KV-cache). To overcome the performance gap, we propose an adaptation to the recipe of Muon optimizer in GLM-4.5.

> **译**：然而，在我们对 Muon 优化器的实验中发现，采用 576 维潜伏 KV 缓存的 MLA 无法匹配具有 8 个查询组的 GQA（记为 GQA-8，2048 维 KV 缓存）的性能。为了克服这一性能差距，我们对 GLM-4.5 中 Muon 优化器的配方进行了改进适配。
In the original recipe, we apply matrix orthogonalization to the up-projection matrices WU​Q,WU​K,WU​VW^{UQ},W^{UK},W^{UV} for multi-head queries, keys, and values. Instead, we split these matrices into smaller matrices for different heads and apply matrix orthogonalization to these independent matrices. The method, denoted as Muon Split, enables projection weights for different attention heads to update at different scales. As shown in Table 1, the method effectively improves the performance of MLA to match that of GQA-8. In practice, we also find that with Muon Split, the scale of attention logits of GLM-5 remains stable during pre-training without any clipping strategy.

> **译**：在原始配方中，我们对多头查询、键和值的上投影矩阵 $W^{UQ}, W^{UK}, W^{UV}$ 应用了矩阵正交化。相反，我们将这些矩阵拆分为针对不同头（head）的较小矩阵，并对这些独立的矩阵应用矩阵正交化。该方法被记为 Muon 拆分（Muon Split），它使不同注意力头的投影权重能够以不同的尺度进行更新。如表 1 所示，该方法有效地提升了 MLA 的性能，使其能够与 GQA-8 相媲美。在实践中我们还发现，借助 Muon Split，GLM-5 的注意力 Logits 尺度在预训练期间保持稳定，无需任何裁剪策略。

Another disadvantage of MLA is its high computational cost during decoding. In decoding, MLA performs a 576-dimensional dot product, higher than the 128-dimensional computation of GQA. While the number of attention heads in DeepSeek-V3 is selected according to the roofline of H800 [60], it is inappropriate for other hardware. Given the Multi-head Attention (MHA) style of MLA during training and prefilling, we increase the head dimension from 192 to 256 and decrease the number of attention heads by 1/3. This keeps the training computation

> **译**：MLA 的另一个缺点是其在解码期间计算成本较高。在解码时，MLA 执行 576 维的点积，高于 GQA 的 128 维计算。虽然 DeepSeek-V3 中的注意力头数量是根据 H800 的 roofline [60] 选取的，但这对于其他硬件并不合适。鉴于 MLA 在训练和预填充（prefilling）阶段呈现多头注意力（MHA）风格，我们将头维度从 192 增加到 256，并将注意力头数量减少 1/3。这保持了训练计算量
and the number of parameters constant while decreasing the decoding computation. The variant, denoted as MLA-256 in Table 1, matches the performance of MLA under Muon Split.

> **译**：和参数数量不变，同时降低了解码计算量。表 1 中记为 MLA-256 的变体，在 Muon 拆分下与 MLA 的性能相匹配。

Table 2: Comparison of accept lengths of DeepSeek-V3.2 and GLM-5.

> **译**：表 2：DeepSeek-V3.2 与 GLM-5 接受长度（accept lengths）对比。

Model
Accept Length

> **译**：接受长度（Accept Length）

DeepSeek-V3.2
2.55

GLM-5
2.76

Multi-token Prediction with Parameter Sharing.

> **译**：带参数共享的多 Token 预测（Multi-token Prediction with Parameter Sharing）。

Multi-token prediction (MTP) [13; 25] increases the performance of base models and acts as draft models for speculative decoding [20]. However, during training, to predict the next nn tokens, nn MTP layers are required. As a result, the memory usage of MTP parameters and the kv cache scales linearly with the number of speculative steps. Instead, DeepSeek-V3 is trained with a single MTP layer and predicts the next 2 tokens during inference. The training-inference discrepancy reduces the acceptance rate of the second token. Therefore, we propose sharing the parameters of 3 MTP layers during training. This keeps the memory cost of the draft model consistent with DeepSeek-V3 while increasing the acceptance rate. In Table 2, we show that the acceptance length of GLM-5 is longer than DeepSeek-V3.2, given the same number of speculative steps (4) in our private prompt set.

> **译**：多 token 预测（MTP）[13; 25] 提升了基座模型的性能，并作为投机解码（speculative decoding）[20] 的草稿模型。然而，在训练期间，为了预测接下来的 $n$ 个 token，需要 $n$ 个 MTP 层。因此，MTP 参数和 KV 缓存的内存占用随投机步数呈线性增长。相比之下，DeepSeek-V3 仅使用单层 MTP 进行训练，并在推理期间预测接下来的 2 个 token。这种训练与推理的不一致降低了第二个 token 的接受率。因此，我们提出在训练期间共享 3 个 MTP 层的参数。这使得草稿模型的内存开销与 DeepSeek-V3 保持一致，同时提高了接受率。如表 2 所示，在我们的私有提示词集中，给定相同的投机步数（4 步）时，GLM-5 的接受长度长于 DeepSeek-V3.2。

#### 2.1.1 Continued Pre-Training with DeepSeek Sparse Attention (DSA)

Table 3: Comparison of long-context benchmarks between MLA and DSA base models.

> **译**：表 3：MLA 与 DSA 基座模型长文本基准测试对比。

MQ-NIAH-128k
MV-NIAH-128k
SQuAD-128k
HotpotQA-128k

MLA
100.0
95.5
79.7
66.3

DSA
100.0
97.0
86.0
63.0

We use DSA in our training.

> **译**：我们在训练中使用了 DSA。
The core philosophy of DSA [9] is to replace the traditional dense O⁡(L2)O(L^{2}) attention—which becomes prohibitively expensive at 128​K128\text{K} contexts—with a dynamic, fine-grained selection mechanism. Unlike fixed patterns (like sliding windows), DSA “looks” at the content to decide which tokens are important.

> **译**：DSA [9] 的核心理念是用动态的、细粒度的选择机制来替代传统的密集型 $O(L^2)$ 注意力（在 128K 上下文中变得高昂得令人望而却步）。与固定模式（如滑动窗口）不同，DSA 会“审视”内容以决定哪些 token 是重要的。
What makes DSA particularly interesting from a researcher’s perspective is how it was introduced via Continued Pre-Training from a dense base model. This avoided the “astronomical” cost of training from scratch. The transition follows a two-stage “dense warm-up and sparse training adaptation” strategy. DeepSeek-V3.2-Exp maintains the same benchmark performance as its dense predecessor, proving that  90% of attention entries in long contexts are indeed redundant.

> **译**：从研究人员的角度来看，DSA 最有趣的地方在于它是如何通过从稠密（dense）基座模型进行持续预训练（Continued Pre-Training）引入的。这避免了从头开始训练的“天文数字”般成本。这种转变遵循“稠密预热与稀疏训练适配”的两阶段策略。DeepSeek-V3.2-Exp 保持了与其稠密前身相同的基准性能，证明了长文本中 90% 的注意力条目确实是冗余的。
DSA reduces the attention computation by roughly 1.5-2× for long sequences, which is very important for the reasoning-heavy agents we are building, being able to handle 128K contexts at half the GPU cost.

> **译**：DSA 将长序列的注意力计算量减少了大约 1.5 到 2 倍，这对于我们正在构建的重推理智能体至关重要，能够在半数 GPU 成本下处理 128K 的上下文。

Figure 6: SFT loss curves comparison between MLA and DSA training. Results are smoothed by Running Average with a window size of 50.

> **译**：图 6：MLA 与 DSA 训练的 SFT 损失曲线对比。结果通过窗口大小为 50 的滚动平均值（Running Average）进行平滑处理。

The DSA training begins from the base model at the end of mid-training. The warm-up stage goes through 1000 steps with each step trained on 14 sequences of 202,752 tokens and a maximum learning rate of 5e-3. The sparse adaptation stage follows the training data and hyperparameters of mid-training and goes through 20B tokens. Although the training budget is much smaller than that of DeepSeek-V3.2 (943.7B tokens), we find that it is enough to adapt the DSA model to match the performance of the original MLA model. As shown in Table 3, the long-context performance of the DSA model is close to that of the MLA model. To further validate the effectiveness of DSA training, we fine-tune the DSA and MLA models with the same SFT data, respectively, and find that the two models tie in training loss and evaluation benchmarks.

> **译**：DSA 训练从持续预训练（mid-training）结束时的基座模型开始。预热阶段经历 1000 个步骤，每步训练 14 个序列，每个序列包含 202,752 个 token，最大学习率为 5e-3。随后的稀疏适配阶段遵循持续预训练的训练数据和超参数，历经 200 亿（20B）token。尽管训练预算远小于 DeepSeek-V3.2（943.7B token），我们发现这足以使 DSA 模型适应并匹配原始 MLA 模型的性能。如表 3 所示，DSA 模型的长文本性能接近 MLA 模型。为了进一步验证 DSA 训练的有效性，我们分别使用相同的 SFT 数据微调了 DSA 和 MLA 模型，发现两个模型在训练损失和评估基准上打成平手。

#### 2.1.2 Ablation Study of Efficient Attention Variants

Beyond DSA [26], we explore several alternative efficient attention mechanisms based on GLM-9B11

> **译**：除 DSA [26] 外，我们基于 GLM-9B 探索了几种其他的高效注意力机制 [11]。
1

One of our GLM-4 series models, available at https://github.com/zai-org/GLM-4. The baseline employs group query attention across all 40 layers and has been fine-tuned with a 128K-token context window. We evaluate the following approaches:

> **译**：我们的 GLM-4 系列模型之一，可在 https://github.com/zai-org/GLM-4 获取。该基线模型在全部 40 层中采用分组查询注意力（GQA），并已使用 128K token 的上下文窗口进行了微调。我们评估了以下方法：

- •

Sliding Window Attention (SWA) Interleave: A fixed alternating pattern of

> **译**：滑动窗口注意力（SWA）交错：一种固定的交替模式，包含
full-attention and windowed-attention layers applied uniformly across the network.

> **译**：均匀应用于整个网络的全局注意力（full-attention）层和窗口注意力（windowed-attention）层。

- •

Gated DeltaNet (GDN) [54]: A linear attention variant that

> **译**：门控 DeltaNet (GDN) [54]：一种线性注意力变体，它
replaces the quadratic softmax attention computation with a gated linear recurrence,

> **译**：用门控线性递归替代了二次方的 softmax 注意力计算，
reducing the computational cost of attention from quadratic to linear in sequence length.

> **译**：将注意力的计算开销从序列长度的二次方降低到线性。

Building on these baselines, we propose two improvements:

> **译**：在此基线的基础上，我们提出了两项改进：

- •

SWA Pattern (Search-Based): Inspired by PostNAS [15], we introduce a search-based adaptation method that identifies the optimal subset of layers for SWA conversion while retaining full attention in the remaining layers. We employ a beam search strategy to determine the configuration that maximizes performance on long-context downstream tasks. To mitigate computational costs, we conduct the search exclusively at a 16K context length and generalize the resulting pattern to all other input lengths. Specifically, we use a beam size of 8, optimizing two layers per step; for GLM-9B (40 layers), the process converges in approximately 10 steps. At each step, candidate patterns are evaluated on the RULER benchmark [17] at 16K context length, and the top-8 candidates are retained for the subsequent step. The final derived pattern is SFSSFFSSSFFFFSSFSFFFFFFSFSFSSFSSFSFSSFSSS, where S and F denote SWA and full-attention layers, respectively. As shown in Table 4, this search-based configuration significantly outperforms the fixed interleaved approach. Notably, despite being optimized only at 16K, the pattern exhibits robust length generalization, maintaining effective across all tested context lengths.

> **译**：SWA 模式（基于搜索）：受 PostNAS [15] 启发，我们引入了一种基于搜索的适配方法，该方法可识别用于 SWA 转换的最佳层子集，同时在其余层中保留完整注意力。我们采用束搜索（beam search）策略来确定在长文本下游任务上性能最大化的配置。为了降低计算成本，我们仅在 16K 上下文长度下进行搜索，并将所得模式推广至所有其他输入长度。具体而言，我们使用大小为 8 的束，每步优化两层；对于 GLM-9B（40 层），该过程在大约 10 步内收敛。在每步中，候选模式在 16K 上下文长度的 RULER 基准测试 [17] 上进行评估，并保留前 8 个候选者用于后续步骤。最终推导出的模式为 SFSSFFSSSFFFFSSFSFFFFFFSFSFSSFSSFSFSSFSSS，其中 S 和 F 分别表示 SWA 层和完整注意力层。如表 4 所示，这种基于搜索的配置显著优于固定的交错方法。值得注意的是，尽管仅在 16K 下进行了优化，该模式仍表现出强大的长度泛化能力，在所有测试的上下文长度下均保持有效。

- •

SimpleGDN: A minimalist linearization strategy designed for maximal reuse of pre-trained weights, improving upon GDN for continual-training adaptation. We remove the Conv1d and explicit gating modules entirely and instead directly map the pre-trained Query, Key, and Value projection weights into the linear recurrence formulation. This simplification eliminates the need for additional parameters while preserving the efficiency benefits of linear attention.

> **译**：SimpleGDN：一种极简主义的线性化策略，旨在最大限度地复用预训练权重，在持续训练适配方面对 GDN 进行了改进。我们彻底删除了 Conv1d 和显式门控模块，转而将预训练的 Query、Key 和 Value 投影权重直接映射到线性递归公式中。这种简化消除了对额外参数的需求，同时保留了线性注意力的效率优势。

Table 4: RULER benchmark results for the GLM-9B baseline and two SWA variants without any additional training. Both SWA methods use a 1:1 ratio of full-attention to SWA layers with a 4096-token window size. The search-based SWA pattern is discovered once at 16k context length and applied uniformly across all input lengths.

> **译**：表 4：GLM-9B 基线及两个无需额外训练的 SWA 变体的 RULER 基准测试结果。两种 SWA 方法均使用 1:1 的完整注意力层与 SWA 层比例，窗口大小为 4096 个 Token。基于搜索的 SWA pattern 在 16k 上下文长度下发现一次，并统一应用于所有输入长度。

4K
8K
16K
32K
64K
128K

GLM-9B (Full Attn)

> **译**：GLM-9B（全注意力）
95.19
93.67
92.01
91.09
85.35
75.28

SWA Interleave

> **译**：SWA 交错模式
94.87
54.02
25.89
12.61
8.32
6.51

SWA Pattern
95.78
92.54
88.92
82.52
70.23
53.95

We evaluate all methods on four long-context benchmarks: RULER [17], MRCR22

> **译**：我们在四个长文本基准测试上评估了所有方法：RULER [17]、MRCR22 (https://huggingface.co/datasets/openai/mrcr)、HELMET-ICL [56] 和 RepoQA [27]。结果总结在表 5 中。我们将每种方法在 190B Token 上进行持续训练，上下文长度为 64K，在高效注意力层和完整注意力层之间保持 1:1 的比例。对于 GDN 和 SimpleGDN 方法，我们遵循 Jet-Nemotron [15] 流水线。
2

https://huggingface.co/datasets/openai/mrcr, HELMET-ICL [56], and RepoQA [27]. Results are summarized in Table 5. We continually train each method on 190B tokens with a 64K context length, maintaining a 1:1 ratio between efficient attention layers and full attention layers. For the GDN and SimpleGDN methods, we follow the Jet-Nemotron [15] pipeline.

> **译**：我们在四个长文本基准测试上评估了所有方法：RULER [17]、MRCR22 (https://huggingface.co/datasets/openai/mrcr)、HELMET-ICL [56] 和 RepoQA [27]。结果总结在表 5 中。我们将每种方法在 190B Token 上进行持续训练，上下文长度为 64K，在高效注意力层和完整注意力层之间保持 1:1 的比例。对于 GDN 和 SimpleGDN 方法，我们遵循 Jet-Nemotron [15] 流水线。

Table 5: Long-context benchmark results. All efficient attention variants are continual-trained from the GLM-9B full-attention baseline. SWA pattern denotes search-based layer selection; SWA interleave denotes the fixed alternating pattern. Δ\Delta@64K and Δ\Delta@128K show the difference relative to the full-attention baseline at 64K and 128K context lengths, respectively.

> **译**：表 5：长文本基准测试结果。所有高效注意力变体均从 GLM-9B 全注意力基线进行持续训练。SWA pattern 表示基于搜索的层选择；SWA interleave 表示固定的交替模式。\(\Delta\text{@64K}\) 和 \(\Delta\text{@128K}\) 分别表示相对于 64K 和 128K 上下文长度下全注意力基线的差异。

RULER (64K / 128K)
MRCR (64K / 128K)
HELMET-ICL (64K / 128K)
RepoQA (64K / 128K)

GLM-9B
85.35 / 75.28
36.53 / 35.39
77.68 / 77.36
69.00 / 65.83

SWA Interleave

> **译**：SWA 交错模式
65.94 / 44.93 (↓\downarrow19.41 / ↓\downarrow30.35)

> **译**：94 / 44.93 (\(\downarrow\)19.41 / \(\downarrow\)30.35)
30.03 / 28.83 (↓\downarrow6.50 / ↓\downarrow6.56)

> **译**：03 / 28.83 (\(\downarrow\)6.50 / \(\downarrow\)6.56)
75.96 / 63.52 (↓\downarrow1.72 / ↓\downarrow13.84)

> **译**：96 / 63.52 (\(\downarrow\)1.72 / \(\downarrow\)13.84)
50.33 / 39.33 (↓\downarrow18.67 / ↓\downarrow26.50)

> **译**：33 / 39.33 (\(\downarrow\)18.67 / \(\downarrow\)26.50)

SWA Pattern
83.72 / 69.59 (↓\downarrow1.63 / ↓\downarrow5.69)

> **译**：72 / 69.59 (\(\downarrow\)1.63 / \(\downarrow\)5.69)
35.02 / 33.58 (↓\downarrow1.51 / ↓\downarrow1.81)

> **译**：02 / 33.58 (\(\downarrow\)1.51 / \(\downarrow\)1.81)
76.48 / 74.60 (↓\downarrow1.20 / ↓\downarrow2.76)

> **译**：48 / 74.60 (\(\downarrow\)1.20 / \(\downarrow\)2.76)
62.33 / 51.17 (↓\downarrow6.67 / ↓\downarrow14.66)

> **译**：33 / 51.17 (\(\downarrow\)6.67 / \(\downarrow\)14.66)

GDN
76.76 / 64.00 (↓\downarrow8.59 / ↓\downarrow11.28)

> **译**：76 / 64.00 (\(\downarrow\)8.59 / \(\downarrow\)11.28)
31.72 / 30.22 (↓\downarrow4.81 / ↓\downarrow5.17)

> **译**：72 / 30.22 (\(\downarrow\)4.81 / \(\downarrow\)5.17)
76.88 / 74.84 (↓\downarrow0.80 / ↓\downarrow2.52)

> **译**：88 / 74.84 (\(\downarrow\)0.80 / \(\downarrow\)2.52)
65.50 / 56.17 (↓\downarrow3.50 / ↓\downarrow9.66)

> **译**：50 / 56.17 (\(\downarrow\)3.50 / \(\downarrow\)9.66)

SimpleGDN
81.76 / 67.03 (↓\downarrow3.59 / ↓\downarrow8.25)

> **译**：76 / 67.03 (\(\downarrow\)3.59 / \(\downarrow\)8.25)
33.03 / 31.27 (↓\downarrow3.50 / ↓\downarrow4.12)

> **译**：03 / 31.27 (\(\downarrow\)3.50 / \(\downarrow\)4.12)
79.80 / 81.84 (↑\uparrow2.12 / ↑\uparrow4.48)

> **译**：80 / 81.84 (\(\uparrow\)2.12 / \(\uparrow\)4.48)
65.50 / 58.50 (↓\downarrow3.50 / ↓\downarrow7.33)

> **译**：50 / 58.50 (\(\downarrow\)3.50 / \(\downarrow\)7.33)

The results in Table 5 reveal a clear trade-off hierarchy among efficient attention methods. Naively interleaved sliding window attention (SWA) causes catastrophic degradation on long-context tasks (e.g., −-30.35 on RULER@128K), while search-based layer selection substantially narrows this gap by preserving full attention where it matters most. Linear attention variants such as GDN further improve quality but at the cost of additional parameters; SimpleGDN strikes the best balance by maximally reusing pre-trained weights. Nevertheless, all of these methods incur an inherent accuracy gap on fine-grained retrieval tasks—up to 5.69 points on RULER@128K and 7.33 on RepoQA@128K—due to the unavoidable information loss introduced by efficient attention mechanisms during continual-training adaptation, even when half of the layers retain full attention. In contrast, DSA is lossless by construction: its lightning indexer achieves token-level sparsity without discarding any long-range dependencies, enabling application to all layers with no quality degradation.

> **译**：表 5 中的结果揭示了高效注意力方法之间清晰的权衡层级。朴素交错的滑动窗口注意力（SWA）会导致长文本任务出现灾难性性能退化（例如在 RULER@128K 上为 −30.35），而基于搜索的层选择通过在最关键的地方保留完整注意力，大幅缩小了这一差距。GDN 等线性注意力变体进一步提升了质量，但付出了额外参数的代价；SimpleGDN 通过最大限度地复用预训练权重，取得了最佳平衡。然而，所有这些方法在细粒度检索任务上都招致了固有的精度差距——在 RULER@128K 上高达 5.69 个点，在 RepoQA@128K 上高达 7.33 个点——这是由于高效注意力机制在持续训练适配过程中引入了不可避免的信息损失，即使一半的层保留了完整注意力也是如此。相比之下，DSA 在结构上是无损的：它的闪电索引器（lightning indexer）实现了 Token 级的稀疏性，而没有丢弃任何长距离依赖，从而能够应用于所有层且不会降低质量。

To verify this, we conduct a small-scale DSA experiment on GLM-4.7-Flash33

> **译**：为了验证这一点，我们在 GLM-4.7-Flash 上进行了小规模的 DSA 实验。
3

https://huggingface.co/zai-org/GLM-4.7-Flash with multi-latent attention. Following the standard DSA recipe, training proceeds in two stages: (i) a warmup phase that trains only the indexer for 1,000 steps (batch size 16) while keeping all base-model weights frozen, followed by (ii) a joint-training phase in which both the model and the indexer are co-trained on 150B tokens.

> **译**：https://huggingface.co/zai-org/GLM-4.7-Flash 采用了多头潜在注意力（multi-latent attention）。遵循标准的 DSA 配方，训练分为两个阶段：（i）预热阶段，仅对索引器（indexer）进行 1,000 步的训练（批大小为 16），同时保持所有基础模型权重冻结；随后是（ii）联合训练阶段，在此阶段中，模型和索引器在 1,500 亿（150B）Token 上进行协同训练。
Table 6 summarizes the results on RULER across context lengths from 4K to 128K. Even the warmup-only variant (GLM-4.7-Flash + DSA warmup) already preserves the vast majority of baseline performance; the drop is modest and concentrated at the longest context window (128K: 79.21→71.3579.21\to 71.35), while shorter contexts remain virtually unaffected. After the full 150B-token joint-training phase, GLM-4.7-Flash + DSA closes nearly all of this residual gap: it surpasses the baseline at 16K (+0.86+0.86), 32K (+0.49+0.49), and 64K (+1.72+1.72), while incurring only a 0.35-point deficit at 128K.

> **译**：表 6 总结了在 4K 到 128K 上下文长度范围内 RULER 的测试结果。甚至仅进行预热的变体（GLM-4.7-Flash + DSA 预热）就已经保留了绝大部分的基线性能；其性能下降幅度较小，且集中在最长的上下文窗口（128K：79.21→71.35），而较短的上下文则几乎完全不受影响。在经过完整的 150B Token 联合训练阶段后，GLM-4.7-Flash + DSA 几乎弥补了所有这些剩余差距：它在 16K（+0.86）、32K（+0.49）和 64K（+1.72）时超越了基线，而在 128K 时仅产生 0.35 个百分点的微小差距。

Table 6: RULER benchmark results for the GLM-4.7-Flash with DSA.

> **译**：表 6：采用 DSA 的 GLM-4.7-Flash 在 RULER 基准测试上的结果。
The warmup-only variant trains only the indexer while

> **译**：仅预热变体只训练索引器，同时
keeping the base model frozen, the full DSA variant jointly trains both for

> **译**：保持基础模型冻结，而完整的 DSA 变体则对两者进行联合训练，适用于
150B tokens.

4K
8K
16K
32K
64K
128K

GLM-4.7-Flash
97.44
96.72
95.83
92.96
85.34
79.21

GLM-4.7-Flash + DSA warmup

> **译**：GLM-4.7-Flash + DSA 预热
97.51
96.54
95.40
90.09
84.05
71.35

GLM-4.7-Flash + DSA
96.77
96.25
96.69
93.45
87.06
78.86

### 2.2 Pre-training Data

Web.

Building upon the GLM-4.5 data pipeline, we refined our selection criteria for massive web datasets. We introduced another DCLM [21] classifier based on sentence embeddings to identify and aggregate additional high-quality data beyond standard classifiers. To address the challenge of long-tail knowledge, we utilized a World Knowledge classifier—optimized via Wikipedia entries and LLM-labeled data—to distill valuable information from otherwise medium-low-quality data.

> **译**：在 GLM-4.5 数据管线的基础上，我们改进了海量网页数据集的筛选标准。我们引入了另一个基于句嵌入（sentence embeddings）的 DCLM [21] 分类器，用于识别并聚合标准分类器之外的更多高质量数据。为了应对长尾知识的挑战，我们利用了一个通过维基百科条目和 LLM 标注数据优化而来的世界知识（World Knowledge）分类器，从中等偏低质量的数据中提炼出有价值的信息。

Code.

We expand the code pre-training corpus with refreshed snapshots from major code hosting platforms and a larger collection of code-containing web pages, resulting in a 28% increase in fuzzily deduplicated unique tokens. To improve corpus integrity and reduce noise, we fix metadata alignment issues in Software Heritage code files and adopt a more accurate language classification pipeline. We follow GLM-4.5’s quality-aware sampling strategy for source code and code-related web documents. In addition, we train dedicated classifiers for a broader set of low-resource programming languages (e.g., Scala, Swift, Lua, etc.), improving sampling quality for these languages.

> **译**：我们通过主要代码托管平台更新的快照以及更大规模的代码网页集合来扩充代码预训练语料库，使经过模糊去重（fuzzily deduplicated）的唯一 Token 数量增加了 28%。为了提高语料库的完整性并减少噪声，我们修复了 Software Heritage 代码文件中的元数据对齐问题，并采用更精确的语言分类管线。我们对源代码和代码相关网页文档遵循 GLM-4.5 的质量感知采样策略。此外，我们为更广泛的低资源编程语言（如 Scala、Swift、Lua 等）训练了专门的分类器，从而提高了这些语言的采样质量。

Math & Science.

We collect high-quality math & science data from webpages, books, and papers to further increase the reasoning abilities. Specifically, the content extraction pipelines for webpages and PDF parsing mechanisms

> **译**：我们从网页、书籍和论文中收集高质量的数学与科学数据，以进一步增强推理能力。具体而言，我们改进了网页的内容提取管线以及书籍和论文的 PDF 解析机制，
for books and papers are refined to increase data quality. We adopt large language models to score candidate documents and only retain the most educational content. For long-context documents, we develop a chunk-and-aggregate scoring algorithm to increase scoring accuracy. Filtering pipelines are conducted to strictly avoid the use of synthetic, AI-generated, or template-based data.

> **译**：以提升数据质量。我们采用大语言模型对候选文档进行打分，仅保留最具教育意义的内容。针对长上下文文档，我们开发了一种分块聚合（chunk-and-aggregate）评分算法来提高评分准确性。执行严格的过滤管线，坚决避免使用合成的、AI 生成的或基于模板的数据。

### 2.3 Mid-Training

Building upon the mid-training framework introduced in GLM-4.5, we scale up both the training volume and the maximum context length in GLM-5 to further strengthen the model’s reasoning, long-context, and agentic capabilities.

> **译**：在 GLM-4.5 引入的中训练（mid-training）框架基础上，我们在 GLM-5 中进一步扩大了训练数据量和最大上下文长度，以全面强化模型的推理、长上下文和智能体能力。

Extended context and training scale.

> **译**：扩展的上下文与训练规模。

We progressively extend the context window across three stages: 32K (1T tokens), 128K (500B tokens), and 200K (50B tokens). Compared to the 128K maximum in GLM-4.5, the additional 200K stage substantially improves the model’s ability to process ultra-long documents and complex multi-file codebases. Long documents and synthetic agent trajectories are up-sampled at the later stages accordingly.

> **译**：我们分三个阶段逐步扩展上下文窗口：32K（1T Token）、128K（500B Token）和 200K（50B Token）。与 GLM-4.5 中 128K 的最大长度相比，额外的 200K 阶段显著提升了模型处理超长文档和复杂多文件代码库的能力。长文档和合成智能体轨迹在后期阶段进行了相应的上采样（up-sampled）。

Software engineering data.

> **译**：软件工程数据。

We retain the paradigm of concatenating repo-level code files, commit diffs, GitHub issues, pull requests, and relevant source files into unified training sequences. In GLM-5, we relax the repository-level filtering criteria to broaden the pool of eligible repositories, yielding approximately 10 million issue–PR pairs, while strengthening quality filtering at the individual issue level to reduce noise. We also retrieve a larger set of relevant files for each issue–PR pair, resulting in richer development contexts and broader coverage of real-world software engineering scenarios. After filtering, the issue–PR portion of the dataset comprises approximately 160B unique tokens.

> **译**：我们保留了将仓库级（repo-level）代码文件、提交差异（commit diffs）、GitHub Issue、Pull Request 以及相关源文件拼接为统一训练序列的范式。在 GLM-5 中，我们放宽了仓库级的过滤标准，以扩大合格仓库的池子，产出约 1000 万对 Issue-PR，同时在单个 Issue 层面加强质量过滤以减少噪声。我们还为每个 Issue-PR 对检索了更大的一组相关文件，从而带来了更丰富的开发上下文以及对真实软件工程场景更广泛的覆盖。经过过滤，数据集中的 Issue-PR 部分包含约 1.5 亿（160B）个唯一 Token。

Long-context data.

> **译**：长上下文数据。

Our long-context training set comprises both natural and synthetic data. Natural data is curated from books, academic papers, and documents from general pre-training corpora employing multi-stage filtering (PPL, deduplication, length) and upsampling knowledge-intensive domains. In synthetic data construction, inspired by NextLong[11] and EntropyLong[18], we employed diverse techniques to build long-range dependencies. Highly similar texts were aggregated via interleaved packing to produce sequences, aiming to mitigate the lost-in-the-middle phenomenon and improve performance across a range of long-context tasks. At the 200K stage, we additionally incorporated a small proportion of MRCR-like data, with multiple variants designed to extend OpenAI’s original paradigm, to strengthen recall in extended multi-turn dialogues. Empirically, we find that increasing data diversity progressively enhances the model’s long-context performance; notably, a subsequent 200K mid-training stage, building upon the initial 128K phase, further bolstered the model’s performance even within the 128K context window.

> **译**：我们的长上下文训练集包含自然数据和合成数据。自然数据从通用预训练语料库中的书籍、学术论文和文档中精选而来，采用了多阶段过滤（PPL、去重、长度）并对知识密集型领域进行上采样。在合成数据构建方面，受 NextLong [11] 和 EntropyLong [18] 的启发，我们采用多种技术来构建远程依赖关系。高度相似的文本通过交错打包（interleaved packing）聚合为序列，旨在缓解“迷失在中部”（lost-in-the-middle）现象，并提升模型在各种长上下文任务中的性能。在 200K 阶段，我们额外引入了一小部分类似 MRCR 的数据，并设计了多种变体来扩展 OpenAI 的原始范式，从而增强模型在扩展的多轮对话中的召回能力。从经验来看，增加数据多样性能够逐步提升模型的长上下文性能；值得注意的是，在最初的 128K 阶段基础上，后续的 200K 中训练阶段进一步巩固了模型在 128K 上下文窗口内的性能表现。

### 2.4 Training Infrastructure

#### 2.4.1 Memory Efficiency

Flexible MTP placement. Under interleaved pipeline parallelism [31], model components are flexibly assigned to stages. The MTP module spans embedding, transformer, and output components. It incurs substantially higher memory usage than other modules, leading to stage-level imbalance. We co-locate the MTP output layer with the main output layer on the final stage to enable parameter sharing, while placing its embedding and transformer components on the preceding stage. This reduces memory pressure on the final stage and improves balance across pipeline ranks.

> **译**：灵活的 MTP 放置。在交错流水线并行（interleaved pipeline parallelism）[31] 下，模型组件被灵活分配到各个阶段。MTP 模块跨越了嵌入（embedding）、Transformer 和输出组件。它产生比其他模块高得多的内存占用，从而导致阶段级别的失衡。我们将 MTP 输出层与主输出层放在最后一个阶段上进行共址（co-locate），以实现参数共享，同时将其次的嵌入和 Transformer 组件放置在前一个阶段。这减轻了最终阶段的内存压力，并改善了流水线各个 Rank 之间的平衡。

Pipeline ZeRO2 gradient sharding. Each pipeline rank maintains multiple stages [31], and naively each stage requires a full gradient buffer for accumulation and optimizer updates. Inspired by ZeRO2 [38], we shard gradients across data-parallel ranks so that each stage stores only a 1/dp fraction of the full gradients. In addition, we retain full accumulation buffers for only two stages at a time and reuse them via double buffering. While one stage buffer accumulates gradients over consecutive microbatches, gradient synchronization for the previous stage buffer is performed in parallel. This reduces persistent gradient memory to per-stage sharded buffers plus only two full buffers for rolling accumulation, without additional synchronization overhead in practice.

> **译**：流水线 ZeRO2 梯度分片。每个流水线 Rank 维护多个阶段 [31]，按常规设计，每个阶段都需要一个完整的梯度缓冲区用于累积和优化器更新。受 ZeRO2 [38] 的启发，我们在数据并行 Rank 之间对梯度进行分片（shard），以便每个阶段仅存储完整梯度的 1/dp 份额。此外，我们一次仅保留两个阶段的完整累积缓冲区，并通过双缓冲（double buffering）对其进行重用。当一个阶段缓冲区在连续的小批量（microbatches）上累积梯度时，前一个阶段缓冲区的梯度同步会并行执行。这在实践中将持久的梯度内存减少到“每阶段分片缓冲区加上仅用于滚动累积的两个完整缓冲区”，且不会带来额外的同步开销。

Zero-redundant communication for the Muon distributed optimizer. Naive Muon implementations all-gather full model parameters on each data-parallel rank, causing transient memory spikes and redundant communication. We restrict all-gather to parameter shards owned by each rank and overlap local computation with shard communication. This eliminates redundant communication and significantly reduces optimizer-related peak memory overhead.

> **译**：Muon 分布式优化器的零冗余通信。传统的 Muon 实现会在每个数据并行 Rank 上全聚合（all-gather）完整的模型参数，导致瞬时内存激增和冗余通信。我们将 all-gather 限制在每个 Rank 拥有的参数分片上，并将本地计算与分片通信重叠。这消除了冗余通信，并显著降低了与优化器相关的峰值内存开销。

Pipeline activation offloading. During pipeline warmup, forward execution advances ahead of backpropagation, prolonging the lifetime of intermediate activations. We offload the activations to host memory after forward execution and reload them prior to backward execution [58]. Offloading is applied at layer granularity to further reduce peak memory usage. Combined with fine-grained recomputation, this largely eliminates the need to keep activations resident in GPU memory. Offload and reload are scheduled to overlap with computation while avoiding contention with peer-to-peer communication and MoE token routing (dispatch and combination). This substantially reduces the activation memory footprint with near-zero overhead.

> **译**：流水线激活值卸载。在流水线预热期间，前向执行先于反向传播推进，从而延长了中间激活值的生命周期。我们在前向执行后将激活值卸载到主机内存，并在反向传播之前重新加载它们 [58]。卸载以层粒度进行应用，以进一步降低峰值内存使用量。结合细粒度重计算，这在很大程度上消除了将激活值保留在 GPU 内存中的需求。卸载和重新加载被调度为与计算重叠，同时避免与点对点通信以及 MoE token 路由（分发和组合）产生冲突。这以接近零的开销大幅减少了激活内存占用。

Sequence-chunked output projection for peak memory reduction.

> **译**：用于降低峰值内存的序列分块输出投影。
Output projection and cross-entropy loss incur transient memory overhead from storing activations for backpropagation and promoting them to higher precision during loss computation. To reduce this overhead, we partition the input sequence into smaller chunks and compute projection and loss independently on each chunk, completing forward and backward passes and releasing activations before moving on. As a result, peak memory usage decreases as the number of chunks increases. With an appropriate chunk count, this approach alleviates output-layer memory pressure while maintaining performance comparable to unchunked execution.

> **译**：输出投影和交叉熵损失会带来瞬时内存开销，因为需要存储用于反向传播的激活值，并在计算损失时将其提升至更高精度。为了减少这种开销，我们将输入序列划分为较小的块，并在每个块上独立计算投影和损失，完成前向和反向传播并在继续之前释放激活值。因此，峰值内存使用量随着块数的增加而减少。通过适当的块数，这种方法在保持与未分块执行相当的性能的同时，减轻了输出层的内存压力。

#### 2.4.2 Parallelism Efficiency

Efficient deferred weight gradient computation. To reduce pipeline bubbles, we defer some weight gradient computation of the critical path [37]. Fine-grained deferral with optimized storage and communication overlap improves throughput while keeping memory overhead bounded.

> **译**：高效的延迟权重梯度计算。为了减少流水线气泡，我们延迟了关键路径上的部分权重梯度计算 [37]。通过优化的存储和通信重叠实现的细粒度延迟，在保持内存开销受控的同时提高了吞吐量。

Efficient long-sequence training. Longer sequences exacerbate load imbalance across data parallel and pipeline parallel groups. We address this through workload-aware sequence reordering, dynamic redistribution of attention computation, and flexible partitioning of data parallel ranks into context-parallel groups of varying sizes [12; 47]. A hierarchical all-to-all overlaps intra-node and inter-node communication for QKV tensors to reduce latency.

> **译**：高效的长序列训练。更长的序列会加剧数据并行和流水线并行组之间的负载不均衡。我们通过工作负载感知的序列重新排序、注意力计算的动态重新分配以及将数据并行秩灵活划分为不同大小的上下文并行组来解决这个问题 [12；47]。分层全连接（all-to-all）重叠了 QKV 张量的节点内和节点间通信，以减少延迟。

#### 2.4.3 INT4 Quantization-aware training

To provide better accuracy at low-precision, we apply INT4 QAT in the SFT stage. Moreover, to further mitigate the training time overhead, we have developed a quantization kernel applicable to both training and offline weight quantization, which ensures bitwise-identical behavior between training and inference.

> **译**：为了在低精度下提供更好的准确性，我们在 SFT 阶段应用了 INT4 量化感知训练（QAT）。此外，为了进一步减轻训练时间开销，我们开发了一种适用于训练和离线权重量化的量化核函数，从而确保了训练和推理之间的按位一致（bitwise-identical）行为。

## 3 Post-Training

The post-training phase of GLM-5 aims to transform the base model into a highly capable assistant with robust reasoning, coding, and agentic abilities. As illustrated in Figure 5, our pipeline follows a progressive alignment strategy: starting with multi-task Supervised Fine-Tuning (SFT) that introduces sophisticated interleaved thinking modes, followed by specialized Reinforcement Learning (RL) stages for reasoning and agentic tasks, and concluding with a general RL stage for human-style alignment. By leveraging on-policy cross-stage distillation as the final refinement, GLM-5 effectively mitigates capability regression while harnessing the performance gains from each training stage.

> **译**：GLM-5 的后训练阶段旨在将基础模型转变为具有强大的推理、编程和智能体能力的称职助手。如图 5 所示，我们的流水线遵循渐进式对齐策略：从引入复杂交错思维模式的多任务监督微调（SFT）开始，接着是针对推理和智能体任务的专门强化学习（RL）阶段，最后以用于人类风格对齐的通用 RL 阶段结束。通过利用在线跨阶段蒸馏作为最终精炼，GLM-5 在利用每个训练阶段带来的性能提升的同时，有效缓解了能力退化。

### 3.1 Supervised Fine-Tuning

Figure 7: Illustration of Interleaved Thinking and Preserved Thinking.

> **译**：图 7：交错思维与保留思维示意图。

Compared with GLM-4.5, GLM-5 significantly expands the scale of Agent and Coding data during the SFT stage. The SFT corpus of GLM-5 covers three major categories:

> **译**：与 GLM-4.5 相比，GLM-5 在 SFT 阶段显着扩展了智能体和代码数据的规模。GLM-5 的 SFT 语料库涵盖三大类：

- •

General Chat: question answering, writing, role-playing, translation, multi-turn dialogue, and long-context interactions;

> **译**：通用对话：问答、写作、角色扮演、翻译、多轮对话和长文本交互；

- •

Reasoning: mathematical, programming, and scientific reasoning;

> **译**：推理：数学、编程和科学推理；

- •

Coding & Agent: frontend and backend engineering code, tool calling, coding agents, search agents, and general-purpose agents.

> **译**：代码与智能体：前端和后端工程代码、工具调用、编码智能体、搜索智能体和通用智能体。

Additionally, GLM-5 extends the maximum context length to 202,752 tokens during SFT. Along with an updated chat template, the model supports three distinct thinking characteristics (see Figure 7), including:

> **译**：此外，GLM-5 在 SFT 期间将最大上下文长度扩展到 202,752 个 token。结合更新的聊天模板，该模型支持三种不同的思维特性（见图 7），包括：

- •

Interleaved Thinking: the model thinks before every response and tool call, improving instruction following and the quality of generation44

> **译**：交错思维：模型在每次响应和工具调用之前进行思考，从而提高指令遵循能力和生成质量 44
4

Interleaved thinking was first introduced by https://platform.claude.com/docs/en/build-with-claude/extended-thinking#interleaved-thinking.

> **译**：交错思维最初由 https://platform.claude.com/docs/en/build-with-claude/extended-thinking#interleaved-thinking 引入。

- •

Preserved Thinking: in coding agent scenarios, the model automatically retains all thinking blocks across multi-turn conversations, reusing existing reasoning instead of re-deriving it from scratch. This reduces information loss and inconsistencies, and is well-suited for long-horizon, complex tasks55

> **译**：保留思维：在编码智能体场景中，模型会自动在多轮对话中保留所有思维块，重复使用现有的推理，而不是从头开始重新推导。这减少了信息丢失和不一致性，非常适合长视野、复杂的任务 55
5

Preserved thinking was also adopted by Claude since Opus 4.5. See https://platform.claude.com/docs/en/build-with-claude/extended-thinking#thinking-block-preservation-in-claude-opus-4-5-and-later.

> **译**：保留思维自 Opus 4.5 起也被 Claude 采用。请参见 https://platform.claude.com/docs/en/build-with-claude/extended-thinking#thinking-block-preservation-in-claude-opus-4-5-and-later。

- •

Turn-level Thinking: the model supports per-turn control over reasoning within a session—disable thinking for lightweight requests to reduce latency/cost, enable it for complex tasks to improve accuracy and stability.

> **译**：轮次级思维：模型支持对会话中的推理进行按轮次控制——对于轻量级请求禁用思维以减少延迟/成本，对于复杂任务启用思维以提高准确性和稳定性。

By thinking between actions and maintaining consistency across turns, GLM-5 achieves more stable and controllable behavior on complex tasks.

> **译**：通过在动作之间进行思考并保持跨轮次的一致性，GLM-5 在复杂任务上实现了更稳定和可控的行为。

For General Chat, we optimize the response style to be more logical and concise compared to GLM-4.5. For role-playing tasks, we collect and construct a broader and more diverse dataset covering multiple languages and role configurations. In particular, we define several evaluation dimensions—including instruction following, linguistic expressiveness, creativity, logical coherence, and long-dialogue consistency—and apply both automatic and human filtering to curate and refine the data.

> **译**：对于通用对话，与 GLM-4.5 相比，我们将响应风格优化得更加符合逻辑且简洁。对于角色扮演任务，我们收集并构建了更广、更多样化的数据集，涵盖多种语言和角色配置。特别是，我们定义了几个评估维度——包括指令遵循、语言表现力、创造力、逻辑连贯性和长对话一致性——并应用自动和人工过滤来整理和完善数据。

For Reasoning tasks, we further enhance the depth of the model’s reasoning. Specifically, for logical reasoning, we construct verifiable problems and synthesize high-quality data using rejection sampling. For mathematical and scientific problems, a difficulty-based filtering process is applied, retaining only problems that are challenging for the GLM-4.7 model.

> **译**：对于推理任务，我们进一步增强了模型推理的深度。具体而言，对于逻辑推理，我们构建可验证的问题，并使用拒绝采样合成高质量数据。对于数学和科学问题，应用基于难度的过滤过程，仅保留对 GLM-4.7 模型具有挑战性的问题。

For Coding and Agent tasks, compared to GLM-4.5, GLM-5 constructs a large number of execution environments to obtain high-quality trajectories, with particular emphasis on real-world scenarios and long-horizon tasks. We further improve the SFT data using expert reinforcement learning and rejection sampling. Erroneous segments within trajectories are retained but masked out in the loss function, allowing the model to learn error correction behaviors without reinforcing incorrect actions.

> **译**：对于代码和智能体任务，与 GLM-4.5 相比，GLM-5 构建了大量的执行环境以获取高质量的轨迹，并特别强调真实世界场景和长视野任务。我们通过专家强化学习和拒绝采样进一步改进了 SFT 数据。轨迹中的错误片段会被保留，但在损失函数中被掩码（masked out），从而使模型能够学习纠错行为，而不会强化错误的动作。

### 3.2 Reasoning RL

RL algorithm backbone.

> **译**：RL 算法骨干。

Our RL algorithm builds upon GRPO [40] and incorporates the IcePop technique [61] to mitigate the training-inference mismatch, i.e., the discrepancy between the inference distribution and the training distribution during RL optimization. We explicitly distinguish between the training policy πtrain\pi^{\text{train}}, used for gradient updates, and the inference policy πinfer\pi^{\text{infer}}, used for trajectory sampling. Compared to the original IcePop formulation, we remove the KL regularization term to accelerate RL improvement.

> **译**：我们的 RL 算法建立在 GRPO [40] 的基础之上，并融合了 IcePop 技术 [61]，以缓解训练与推理不匹配的问题，即 RL 优化期间推理分布与训练分布之间的差异。我们明确区分了用于梯度更新的训练策略 \(\pi^{\text{train}}\) 和用于轨迹采样的推理策略 \(\pi^{\text{infer}}\)。与原始的 IcePop 公式相比，我们移除了 KL 正则化项以加速 RL 的改进。
The final optimization loss is:

> **译**：最终的优化损失为：

ℒ(θ)=−𝔼x∼𝒟,{yi}i=1G∼πinferθold(⋅∣x)\displaystyle\mathcal{L}(\theta)=-\mathbb{E}_{x\sim\mathcal{D},\{y_{i}\}_{i=1}^{G}\sim\pi^{\text{infer}}_{\theta_{\text{old}}}(\cdot\mid x)}

> **译**：\(\mathcal{L}(\theta)=-\mathbb{E}_{x\sim\mathcal{D},\{y_{i}\}_{i=1}^{G}\sim\pi^{\text{infer}}_{\theta_{\text{old}}}(\cdot\mid x)}\)
[1G∑i=1G1|yi|∑t=1|yi|pop(ρi,t,1/β,β)\displaystyle\Bigg[\frac{1}{G}\sum_{i=1}^{G}\frac{1}{|y_{i}|}\sum_{t=1}^{|y_{i}|}\operatorname{pop}(\rho_{i,t},1/\beta,\beta)

> **译**：\(\Bigg[\frac{1}{G}\sum_{i=1}^{G}\frac{1}{|y_{i}|}\sum_{t=1}^{|y_{i}|}\operatorname{pop}(\rho_{i,t},1/\beta,\beta)\)

(1)

⋅min(ri,tA^i,t,clip(ri,t,1−ϵlow,1+ϵhigh)A^i,t)],\displaystyle\cdot\min\!\left(r_{i,t}\hat{A}_{i,t},\operatorname{clip}\!\left(r_{i,t},1-\epsilon_{\text{low}},1+\epsilon_{\text{high}}\right)\hat{A}_{i,t}\right)\Bigg],

> **译**：\(\cdot\min(r_{i,t}\hat{A}_{i,t},\operatorname{clip}(r_{i,t},1-\epsilon_{\text{low}},1+\epsilon_{\text{high}})\hat{A}_{i,t})]\),\(\displaystyle\cdot\min\!\left(r_{i,t}\hat{A}_{i,t},\operatorname{clip}\!\left(r_{i,t},1-\epsilon_{\text{low}},1+\epsilon_{\text{high}}\right)\hat{A}_{i,t}\right)\Big]\),

where the training-inference mismatch ratio is defined as

> **译**：其中训练-推理不匹配率定义为

ρi,t=πθoldtrain​(yi,t∣x,yi,<t)πθoldinfer​(yi,t∣x,yi,<t).\displaystyle\rho_{i,t}=\frac{\pi_{\theta_{\text{old}}}^{\text{train}}(y_{i,t}\mid x,y_{i,<t})}{\pi_{\theta_{\text{old}}}^{\text{infer}}(y_{i,t}\mid x,y_{i,<t})}.

> **译**：\(\rho_{i,t}=\frac{\pi_{\theta_{\text{old}}}^{\text{train}}(y_{i,t}\mid x,y_{i,<t})}{\pi_{\theta_{\text{old}}}^{\text{infer}}(y_{i,t}\mid x,y_{i,<t})}\)。

The operator pop⁡(⋅)\operatorname{pop}(\cdot) suppresses samples whose mismatch ratio deviates excessively:

> **译**：算子 \(\operatorname{pop}(\cdot)\) 用于抑制不匹配率过度偏离的样本：

pop⁡(ρi,t,1/β,β)={ρi,t,1/β≤ρi,t≤β,0,otherwise.\displaystyle\operatorname{pop}(\rho_{i,t},1/\beta,\beta)=\begin{cases}\rho_{i,t},&1/\beta\leq\rho_{i,t}\leq\beta,\\

> **译**：\(\operatorname{pop}(\rho_{i,t},1/\beta,\beta)=\begin{cases}\rho_{i,t},&1/\beta\leq\rho_{i,t}\leq\beta,\\0,&\text{其他}。\end{cases}\)
0,&\text{otherwise}.\end{cases}

> **译**：（此项与上一项合并在公式中，对应条件“其他”的情况）

The PPO-style importance ratio and the group-normalized advantage follow the original GRPO definition:

> **译**：PPO 风格的重要采样比（importance ratio）与组归一化优势（group-normalized advantage）沿用了原版 GRPO 的定义：

ri,t=πθtrain​(yi,t∣x,yi,<t)πθoldtrain​(yi,t∣x,yi,<t),A^i,t=Ri−mean⁡(R1,…,RG)std⁡(R1,…,RG).\displaystyle r_{i,t}=\frac{\pi_{\theta}^{\text{train}}(y_{i,t}\mid x,y_{i,<t})}{\pi_{\theta_{\text{old}}}^{\text{train}}(y_{i,t}\mid x,y_{i,<t})},\quad\hat{A}_{i,t}=\frac{R_{i}-\operatorname{mean}(R_{1},\dots,R_{G})}{\operatorname{std}(R_{1},\dots,R_{G})}.

> **译**：\(r_{i,t}=\frac{\pi_{\theta}^{\text{train}}(y_{i,t}\mid x,y_{i,<t})}{\pi_{\theta_{\text{old}}}^{\text{train}}(y_{i,t}\mid x,y_{i,<t})},\quad\hat{A}_{i,t}=\frac{R_{i}-\operatorname{mean}(R_{1},\dots,R_{G})}{\operatorname{std}(R_{1},\dots,R_{G})}\)。

During training, we set hyperparameters β=2,ϵlow=0.2,ϵhigh=0.28\beta=2,\epsilon_{\text{low}}=0.2,\epsilon_{\text{high}}=0.28. Training is performed entirely on-policy with a group size of 32 and a batch size of 32.

> **译**：在训练过程中，我们设置超参数 \(\beta=2,\epsilon_{\text{low}}=0.2,\epsilon_{\text{high}}=0.28\)。训练完全采用同策略（on-policy）进行，组大小（group size）为 32，批大小（batch size）为 32。

DSA RL insights.

> **译**：DSA 强化学习见解。

We conduct a very large-scale RL training on a model based on the DSA architecture. Compared with MLA, DSA introduces an additional indexer that retrieves the top-k most relevant key-value entries and computes attention sparsely over the retrieved subset.

> **译**：我们基于 DSA 架构的模型进行了大规模强化学习训练。与 MLA 相比，DSA 引入了一个额外的索引器（indexer），用于检索前 \(k\) 个最相关的键值（KV）条目，并在检索到的子集上稀疏地计算注意力。
The retrieved top-k results are critical for RL stability. This is analogous to how MoE models use routing replay [62] to preserve the activated top-k experts to ensure training-inference consistency.

> **译**：检索到的前 \(k\) 个结果对于强化学习的稳定性至关重要。这类似于 MoE 模型使用路由重放（routing replay）[62] 来保留被激活的前 \(k\) 个专家，从而确保训练与推理的一致性。
However, storing the indexer’s top-k indices at every token position is clearly impractical, since the k=2048k=2048 used by the indexer is much larger than the kk typically used in MoE, and storing all these indices would incur enormous storage costs as well as significant communication overhead between the training engine and the inference engine.

> **译**：然而，在每个 Token 位置存储索引器的前 \(k\) 个索引显然是不切实际的，因为索引器使用的 \(k=2048\) 远大于 MoE 中通常使用的 \(k\)，存储所有这些索引将产生巨大的存储成本，以及训练引擎与推理引擎之间显著的通信开销。

We find that adopting a deterministic top-k operator effectively resolves this issue. Compared with the non-deterministic CUDA-based top-k implementation used in SGLang’s DSA Indexer, directly using the naive torch.topk is slightly slower but deterministic. It produces more consistent outputs and yields substantial RL gains. In contrast, other non-deterministic top-k operators (e.g., CUDA or TileLang implementations) caused drastic performance degradation during RL after only a few steps, accompanied by a sharp drop in entropy. Therefore, throughout our RL stages, we use torch.topk as the default top-k operator in the DSA Indexer in our training engine. We also freeze the indexer parameters by default during RL to accelerate training and prevent unstable learning in the indexer.

> **译**：我们发现，采用确定性的顶 \(k\)（top-k）算子可以有效解决这一问题。与 SGLang 的 DSA 索引器中所使用的非确定性基于 CUDA 的 top-k 实现相比，直接使用简单的 `torch.topk` 稍慢但具有确定性。它能够产生更一致的输出，并带来显著的强化学习性能提升。相比之下，其他非确定性 top-k 算子（例如 CUDA 或 TileLang 实现）在仅仅几步训练后就会导致强化学习性能急剧下降，并伴随熵的骤降。因此，在我们的整个强化学习阶段，训练引擎中的 DSA 索引器默认使用 `torch.topk` 作为顶 \(k\) 算子。在强化学习期间，我们还默认冻结索引器参数，以加速训练并防止索引器学习不稳定。

Mixed domain reasoning RL.

> **译**：混合领域推理强化学习。

In the Reasoning RL stage, we perform mixed RL training over four domains: mathematics, science, code, and tool-integrated reasoning (TIR). For mathematics and science, we curate data from both open-source datasets [10; 30] and co-developed collections with external annotation vendors. We further apply difficulty filtering to focus training on problems that GLM-4.7 solves correctly only rarely or fails consistently, while remaining solvable by stronger teacher models (e.g., GPT-5.2 xhigh and Gemini 3 Pro Preview). For code, we cover both competitive programming style tasks and scientific coding tasks. The former is primarily sourced from Codeforces and representative datasets such as TACO [23] and SYNTHETIC-2-RL [35], while the latter is constructed from internal problem pools by decomposing questions into the minimal code implementations required for correct solutions. For TIR, we reuse the more challenging subset of mathematics and science RL data, and additionally co-build STEM questions with annotation vendors that are explicitly designed to be answered with external tools. During RL training, we assign domain and source-specific judge models or evaluation systems to produce binary outcome rewards. We keep the overall mixture roughly balanced across the four domains, and consistently observe stable and significant gains in each domain under the mixed RL setting.

> **译**：在推理强化学习阶段，我们在四个领域进行混合强化学习训练：数学、科学、代码和工具集成推理（TIR）。对于数学和科学，我们整理了来自开源数据集 [10; 30] 以及与外部标注供应商共同开发的合集。我们进一步应用难度过滤，将训练重点放在 GLM-4.7 仅能偶尔正确解决或持续失败、但更强的教师模型（例如 GPT-5.2 xhigh 和 Gemini 3 Pro Preview）仍可解决的问题上。对于代码，我们涵盖了竞赛编程风格的任务和科学编程任务。前者主要来源于 Codeforces 以及具有代表性的数据集（如 TACO [23] 和 SYNTHETIC-2-RL [35]），后者则通过将问题分解为正确解答所需的最小代码实现，从内部问题池中构建。对于 TIR，我们复用了数学和科学强化学习数据中更具挑战性的子集，并与标注供应商共同构建了明确设计为需要外部工具回答的 STEM 问题。在强化学习训练期间，我们指派领域和来源特定的评判模型或评估系统来产生二元结果奖励。我们在四个领域之间保持整体混合比例的大致平衡，并在混合强化学习设置下持续观察到每个领域稳定且显着的收益。

### 3.3 Agentic RL

To facilitate agentic performance of GLM-5, we develop a fully asynchronous and decoupled RL framework and optimize GLM-5 in coding and search agent tasks. Naive synchronous RL suffers from severe GPU idle time during long-horizon agent rollouts. By decoupling inference and training engines via a central Multi-Task Rollout Orchestrator, we achieve high-throughput joint training across diverse agentic workloads.

> **译**：为了促进 GLM-5 的智能体性能，我们开发了一个完全异步且解耦的强化学习框架，并在代码和搜索智能体任务中优化了 GLM-5。朴素的同步强化学习在长视野智能体 rollout 期间会遭受严重的 GPU 空闲时间。通过经由中央多任务 Rollout 编排器解耦推理和训练引擎，我们在各种智能体工作负载中实现了高吞吐量联合训练。

To maintain training stability under asynchronous off-policy conditions, we introduce two key mechanisms. First, a Token-in-Token-out (TITO) gateway eliminates re-tokenization mismatches by preserving exact action-level correspondence. Second, we employ a Direct Double-sided Importance Sampling, which applies a token-level clipping mechanism ([1−ϵℓ,1+ϵh][1-\epsilon_{\ell},1+\epsilon_{h}]) to rollout log-probabilities, while efficiently controlling off-policy bias without tracking historical policy checkpoints. We also employ a DP-aware routing to maximize KV-cache reuse during long-context inference for large-scale MoE models for speed up. To scaling agentic environments, we scale verifiable training environments across three domains: over 10K real-world Software Engineering (SWE), terminal tasks, and high-difficulty multi-hop search tasks. More details about agentic RL can be found in the subsequent Section 4.

> **译**：为了在异步离策略（off-policy）条件下保持训练稳定性，我们引入了两个关键机制。首先，Token-in-Token-out（TITO）网关通过保留精确的动作级对应关系，消除了重新分词（re-tokenization）不匹配。其次，我们采用了一种直接双边重要采样（Direct Double-sided Importance Sampling），对 rollout 对数概率应用 Token 级的裁剪机制（\([1-\epsilon_{\ell},1+\epsilon_{h}]\)），在不追踪历史策略检查点的情况下高效控制离策略偏差。我们还采用了感知数据并行（DP）的路由，以最大化大规模 MoE 模型在长上下文推理期间的 KV 缓存复用，从而实现加速。为了扩展智能体环境，我们在三个领域扩展了可验证的训练环境：超过 10K 个真实世界的软件工程（SWE）任务、终端任务以及高难度多跳搜索任务。关于智能体强化学习的更多细节，可以在接下来的第 4 节中找到。

### 3.4 General RL

Multi-dimensional optimization objectives.

> **译**：多维优化目标。

We decompose the optimization objectives of General RL into three complementary dimensions: foundational correctness, emotional intelligence, and task-specific quality.

> **译**：我们将通用强化学习的优化目标分解为三个互补的维度：基础正确性、情商和任务特定质量。

The foundational correctness dimension serves as the bedrock of response quality. It targets a broad spectrum of error types that undermine the usability of model outputs, including instruction-following failures, logical inconsistencies, factual inaccuracies, knowledge hallucinations, and language disfluencies. The goal is to minimize the error rate so that responses reach a usable baseline. We consider this a prerequisite for all subsequent optimization: a response containing factual errors or misinterpreting the user’s intent can actively mislead the user, no matter how polished it may appear.

> **译**：基础正确性维度是响应质量的基石。它针对广泛的错误类型，这些错误会破坏模型输出的可用性，包括指令遵循失败、逻辑不一致、事实不准确、知识幻觉和语言不流畅。其目标是最小化错误率，使响应达到可用的基线。我们认为这是所有后续优化的先决条件：无论响应看起来多么精炼，包含事实错误或误解用户意图的响应都会积极地误导用户。

The emotional intelligence dimension optimizes user experience beyond core correctness. It aims to produce responses that are empathetic, insightful, and stylistically close to natural human communication, making interactions with the model feel more natural and engaging.

> **译**：情商维度在核心正确性之外优化了用户体验。它旨在产生富有同理心、有见地且在文风上接近自然人类交流的响应，使与模型的交互感觉更加自然和引人入胜。

The task-specific quality dimension targets fine-grained optimization across various specific tasks. Building on the usability established by foundational correctness, it aims to elevate responses from merely correct to genuinely high-quality within each task category. This dimension covers a wide range of tasks, including writing, text processing, subjective and objective question answering, role-playing, and translation. Each task domain demands distinct reward signals, necessitating a hybrid reward system.

> **译**：任务特定质量维度针对各种特定任务的细粒度优化。在基础正确性所确立的可用性基础之上，它旨在将响应从“仅仅正确”提升到每个任务类别中的“真正高质量”。该维度涵盖了广泛的任务，包括写作、文本处理、主客观问答、角色扮演和翻译。每个任务领域都需要不同的奖励信号，因此需要一个混合奖励系统。

Hybrid reward system.

> **译**：混合奖励系统。

To supervise the diverse objectives above, we build a hybrid reward system that integrates three complementary types of reward signals: rule-based reward functions, outcome reward models (ORMs), and generative reward models (GRMs). Each has distinct strengths and weaknesses, and their combination is key to a stable, efficient, and scalable General RL training process.

> **译**：为了监督上述多样化的目标，我们构建了一个混合奖励系统，集成了三种互补类型的奖励信号：基于规则的奖励函数、结果奖励模型（ORM）以及生成式奖励模型（GRM）。每种信号都有其独特的优势与劣势，而它们的结合则是实现稳定、高效且可扩展的通用强化学习（General RL）训练过程的关键。

Rule-based rewards provide precise and interpretable signals, but are limited to aspects expressible as deterministic rules. ORMs offer low-variance signals and high training efficiency, but are more susceptible to reward hacking, where the policy exploits superficial patterns rather than genuinely improving core capability. GRMs leverage language models to produce scalar or structured evaluations and are more robust to such exploitation, but tend to exhibit higher variance. By blending these three signal types, we obtain a reward system that balances precision, efficiency, and robustness, mitigating the weaknesses of any single component.

> **译**：基于规则的奖励能够提供精确且可解释的信号，但仅限于能够表达为确定性规则的方面；结果奖励模型（ORM）则具有低方差和高训练效率的优点，但也更容易受到奖励攻击（reward hacking）的影响，即策略会利用表面模式而非真正提升核心能力；生成式奖励模型（GRM）利用语言模型来生成标量或结构化评估，对这种功利性利用具有更强的鲁棒性，但往往表现出更高的方差。通过将这三类信号进行融合，我们获得了一个平衡了精确性、效率与鲁棒性的奖励系统，从而缓解了任何单一组件的劣势。

Human-in-the-loop style alignment.

> **译**：人类介入式（Human-in-the-loop）风格对齐。

A distinctive aspect of our General RL pipeline is the explicit incorporation of high-quality human-authored responses. Rather than relying solely on model-generated responses, we introduce expert human responses as stylistic and qualitative anchors. This is motivated by the observation that purely model-generated optimization tends to converge toward recognizably “model-like” patterns—often verbose, formulaic, or lacking the nuance of skilled human writing. By exposing the model to human-written exemplars, we encourage it to adopt more natural, human-aligned response patterns.

> **译**：通用强化学习流程的一个独特之处在于，明确纳入了高质量的人类编写回答。我们没有完全依赖模型生成的回答，而是引入了专家人类回答作为风格与质量的锚点。这是基于这样的观察：纯粹由模型生成的优化往往会向可识别的“模型化”模式收敛——通常表现为冗长、公式化，或缺乏熟练人类写作的细腻感。通过让模型接触人类编写的范例，我们鼓励其采用更自然、更符合人类对齐的回答模式。

### 3.5 On-Policy Cross-Stage Distillation

In our multi-stage RL pipeline, sequentially optimizing for distinct objectives can lead to the cumulative degradation of previously acquired capabilities. To mitigate this issue, we perform on-policy cross-stage distillation as the final stage, adopting an on-policy distillation algorithm [14; 52; 51; 28] to swiftly recover the skills acquired in earlier SFT and RL stages (Reasoning RL and General RL). Specifically, the final checkpoints from the preceding training stages serve as teacher models, where the training prompts are sampled from the corresponding teachers’ RL training sets and mixed in appropriate proportions. The training loss can be obtained by replacing the advantage term in Eq. 1 with the following formula (‘sg’ stands for the stop gradient operation, e.g., .detach()):

> **译**：在我们多阶段的强化学习流程中，对不同目标进行顺序优化可能会导致先前获得的能力发生累积性退化。为了缓解这一问题，我们将同策略跨阶段蒸馏（on-policy cross-stage distillation）作为最后一个阶段，采用同策略蒸馏算法 [14; 52; 51; 28] 来迅速恢复在早期 SFT 和 RL 阶段（推理 RL 与通用强化学习）中所获得技能。具体而言，前几个训练阶段的最终检查点（checkpoint）充当教师模型，其中训练提示（prompt）从相应教师模型的 RL 训练集中进行采样并按适当比例混合。训练损失可以通过将公式 1 中的优势（advantage）项替换为以下公式来获得（其中 ‘sg’ 表示停止梯度操作，例如 .detach()）：

A^i,t=sg​[log⁡πθteacherinfer​(yi,t∣x,yi,<t)πθtrain​(yi,t∣x,yi,<t)].\hat{A}_{i,t}=\text{sg}\left[\log\frac{\pi_{\theta_{\text{teacher}}}^{\text{infer}}(y_{i,t}\mid x,y_{i,<t})}{\pi_{\theta}^{\text{train}}(y_{i,t}\mid x,y_{i,<t})}\right].

> **译**：A^i,t=sg[logπθteacherinfer(yi,t∣x,yi,<t)πθtrain(yi,t∣x,yi,<t)].\hat{A}_{i,t}=\text{sg}\left[\log\frac{\pi_{\theta_{\text{teacher}}}^{\text{infer}}(y_{i,t}\mid x,y_{i,<t})}{\pi_{\theta}^{\text{train}}(y_{i,t}\mid x,y_{i,<t})}\right].

(2)

Currently, we utilize the inference engine to fetch teachers’ logits. In the future, we plan to migrate the inference backend to the training engine and uniformly adopt the Multi-Query Attention (MQA) mode of MLA for inference (πθteacherinfer→πθteachertrain\pi_{\theta_{\text{teacher}}}^{\text{infer}}\rightarrow\pi_{\theta_{\text{teacher}}}^{\text{train}}).

> **译**：目前，我们利用推理引擎来获取教师模型的 logits。未来，我们计划将推理后端迁移至训练引擎，并在推理中统一采用 MLA 的多查询注意力（MQA）模式（πθteacherinfer→πθteachertrain\pi_{\theta_{\text{teacher}}}^{\text{infer}}\rightarrow\pi_{\theta_{\text{teacher}}}^{\text{train}}）。
During training, the group size in the GRPO algorithm is configured to 1 to increase data throughput, and the batch size is set to 1024. This is feasible at this stage because it is no longer necessary to maintain a large group of samples per prompt to estimate advantages; the advantage is computed directly from the gap with the teacher models instead.

> **译**：在训练期间，GRPO 算法中的组大小（group size）配置为 1 以提高数据吞吐量，批大小（batch size）设置为 1024。这一阶段这样做是可行的，因为不再需要为每个提示维护庞大的样本组来估计优势；优势可以直接通过与教师模型的差距计算得出。

### 3.6 RL Training Infrastructure: The slime Framework

We continue to use slime as the unified post-training infrastructure for GLM-5, enabling end-to-end reinforcement learning (RL) at scale. Rather than introducing new system components, GLM-5 fully leverages slime’s capabilities to (1) broaden task coverage via free-form rollout customization and a server-based execution model, (2) substantially increase throughput via mixed-precision training/rollouts together with MTP and Prefill-Decode (PD) disaggregation—particularly for multi-turn RL workloads, and (3) improve robustness through heartbeat-driven rollout fault tolerance and router-level server lifecycle management.

> **译**：我们继续使用 slime 作为 GLM-5 统一的后训练基础设施，从而实现大规模的端到端强化学习（RL）。GLM-5 没有引入新的系统组件，而是充分利用了 slime 的各项能力：（1）通过自由形式的 Rollout 定制和基于服务器的执行模型来拓宽任务覆盖范围；（2）通过混合精度训练/Rollout 以及 MTP 和 Prefill-Decode（PD）分离来大幅提高吞吐量——特别是对于多轮 RL 工作负载；（3）通过心跳驱动的 Rollout 容错和路由器级别的服务器生命周期管理来提高鲁棒性。

#### 3.6.1 Scaling Out: Flexible Training via Highly Customizable Rollouts

GLM-5’s post-training spans a diverse spectrum of objectives. To support this diversity without task-specific forks, GLM-5 leverages slime’s highly customizable rollout interface together with its server-based rollout execution.

> **译**：GLM-5 的后训练涵盖了多样化的目标。为了在不支持特定任务分叉（fork）的情况下支持这种多样性，GLM-5 利用了 slime 高度可定制的 Rollout 接口以及基于服务器的 Rollout 执行。

Highly customizable rollouts. slime provides a flexible interface for implementing task-specific rollout logic—including multi-turn interaction loops, tool invocation, environment feedback handling, and verifier-guided branching—without modifying the underlying infrastructure. GLM-5 leverages this capability to support a broad range of domains and training paradigms, including but not limited to reasoning RL, general RL, agentic RL, and on-policy distillation, all within a unified training stack.

> **译**：高度可定制的 Rollout。slime 提供了一个灵活的接口来实现特定任务的 Rollout 逻辑——包括多轮交互循环、工具调用、环境反馈处理以及验证器引导的分支——而无需修改底层基础设施。GLM-5 利用这一能力，在统一的训练栈内支持了广泛的领域和训练范式，包括但不限于推理 RL、通用 RL、智能体 RL 以及同策略蒸馏。

Server-based rollouts via HTTP APIs. slime exposes its rollout servers and inference router through standard HTTP APIs, allowing users to interact with slime’s serving layer in the same way as a conventional inference engine. This decouples rollout logic from the training process boundary: external agent frameworks and environments can call the server/router endpoints directly, while the optimization backend remains unchanged for both short-horizon single-turn training and long-horizon multi-turn trajectories.

> **译**：通过 HTTP API 的基于服务器的 Rollout。slime 通过标准 HTTP API 暴露其 Rollout 服务器和推理路由器，允许用户以与常规推理引擎相同的方式与 slime 的服务层进行交互。这使 Rollout 逻辑与训练过程边界解耦：外部智能体框架和环境可以直接调用服务器/路由器端点，而优化后端对于短视单轮训练和长视多轮轨迹保持不变。

#### 3.6.2 Scaling Up: Tail-Latency Optimization for RL Rollouts

For RL rollouts, the optimization target is not aggregate throughput but end-to-end latency, dominated by the slowest (long-tail) sample in each step. In practice, a single straggling trajectory can stall synchronization points (e.g., batch completion, buffer readiness, trainer updates) and directly determine wall-clock progress. GLM-5 therefore fully leverages slime’s latency-oriented serving and scheduling mechanisms to minimize both median latency and, more importantly, tail latency.

> **译**：对于 RL Rollout 而言，优化目标不是聚合吞吐量，而是由每一步中最慢的（长尾）样本所主导的端到端延迟。在实践中，单个拖后腿的轨迹可能会阻碍同步点（例如批次完成、缓冲区就绪、训练器更新），并直接决定挂钟时间进度。因此，GLM-5 充分利用了 slime 面向延迟的服务与调度机制，以最大程度地减少中位延迟，更重要的是减少尾部延迟。

No-queue serving via multi-node inference with DP-attention for MLA.

> **译**：利用支持 MLA 的 DP-attention 进行多节点推理的无排队服务。
To avoid queueing delays, rollout requests must be served promptly even under bursty traffic, which requires substantial KV-cache capacity. GLM-5 adopts a multi-node inference deployment (e.g., EP64 and DP64 over 8 nodes) to provision sufficient distributed KV-cache. DP-attention is primarily introduced to prevent copying KV across different ranks.

> **译**：为了避免排队延迟，即使在流量突发的情况下，Rollout 请求也必须得到及时服务，这需要大量的 KV 缓存容量。GLM-5 采用了多节点推理部署（例如，跨 8 个节点的 EP64 和 DP64）来提供充足的分布式 KV 缓存。引入 DP-attention 主要是为了防止在不同 rank 之间复制 KV。

Tail-latency reduction with FP8 rollouts and MTP.

> **译**：通过 FP8 Rollout 和 MTP 降低尾部延迟。
GLM-5 uses FP8 for rollout inference to reduce per-token latency and shorten the completion time of long trajectories. In addition, GLM-5 leverages slime’s support for Multi-Token Prediction (MTP), which is especially effective under the small-batch decoding regime typical in RL rollouts. Since tail latency is often driven by small-BS stragglers (e.g., rare long contexts, complex multi-turn reasoning, tool-heavy traces), MTP provides disproportionately large benefits on the long tail, improving the time-to-completion of the slowest sample and thus reducing step-level stall time.

> **译**：GLM-5 在 Rollout 推理中使用 FP8 来减少每个 Token 的延迟，并缩短长轨迹的完成时间。此外，GLM-5 利用了 slime 对多 Token 预测（MTP）的支持，这在 RL Rollout 中典型的小批量解码场景下尤其有效。由于尾部延迟通常是由小批大小（BS）拖后腿者（例如罕见的长上下文、复杂的多轮推理、重工具跟踪）所驱动的，因此 MTP 为长尾带来了成比例的巨大收益，改善了最慢样本的完成时间，从而减少了步骤级的停顿时间。

PD disaggregation to prevent prefill-decode interference in multi-turn RL.

> **译**：进行 PD 分离，以防止多轮 RL 中的预填充-解码干扰。
In multi-turn settings, long-prefix prefills are frequent (conversation history, tool traces, code context). Under DP-attention, mixing prefill and decode on the same serving resources can create severe interference: a heavy prefill can preempt or disrupt ongoing decodes on the server, preventing other samples from making continuous progress and sharply worsening tail latency. GLM-5, therefore, leverages slime’s Prefill–Decode (PD) disaggregation. By running prefills and decodes on dedicated resources, decodes remain stable and uninterrupted, enabling long-horizon samples to progress continuously and significantly improving tail behavior in multi-turn agentic RL.

> **译**：在多轮设置中，长前缀预填充（prefill）非常频繁（对话历史、工具跟踪、代码上下文）。在 DP-attention 下，在相同的服务资源上混合预填充和解码会产生严重的干扰：沉重的预填充可能会抢占或破坏服务器上正在进行的解码，阻止其他样本取得持续进展，并急剧恶化尾部延迟。因此，GLM-5 利用了 slime 的预填充-解码（Prefill-Decode, PD）分离。通过在专用资源上运行预填充和解码，解码保持稳定且不间断，使长视样本能够持续进展，并显著改善多轮智能体 RL 中的尾部行为。

#### 3.6.3 Rollout Robustness: Heartbeat-Driven Fault Tolerance

At scale, transient failures (e.g., individual server crashes, network issues, or performance degradation) are inevitable. GLM-5 leverages slime’s heartbeat-driven fault-tolerance to ensure training continuity under such events: rollout servers periodically emit heartbeats monitored by the orchestration layer, and unhealthy servers are proactively terminated and deregistered from the inference router. As a result, retries are automatically routed away from failed or degraded servers to healthy ones, preventing single-server incidents from interrupting rollouts and preserving uninterrupted end-to-end RL training.

> **译**：在大规模集群中，瞬时故障（例如单个服务器崩溃、网络问题或性能下降）是不可避免的。GLM-5 利用 slime 基于心跳的容错机制来确保此类事件下的训练连续性： rollout 服务器定期发出由编排层监控的心跳信号，不健康的服务器将被主动终止并从推理路由器中注销。因此，重试请求会自动从失效或降级服务器路由到健康服务器，防止单台服务器的故障中断 rollout，从而保证端到端强化学习训练的不间断进行。

## 4 Agentic Engineering

We describe the transition from vibe coding (human prompting) to agentic engineering.

> **译**：我们描述了从“氛围编程”（人类提示词编程）向智能体工程（agentic engineering）的转变。
In vibe coding, a human prompts an AI model to write code. In agentic engineering, AI agents write the code themselves. They plan, implement, and iterate.

> **译**：在氛围编程中，人类通过提示词引导 AI 模型编写代码；而在智能体工程中，AI 智能体自身编写代码，自主进行规划、实现和迭代。
To support these long-horizon tasks, GLM-5 utilizes a fully asynchronous and decoupled RL framework to significantly boost GPU utilization by reducing idle time during agent rollouts.

> **译**：为了支持这些长程任务，GLM-5 采用了完全异步且解耦的强化学习框架，通过减少智能体 rollout 期间的空闲时间，显着提升了 GPU 利用率。
To scaling agent environments, we have developed environment-building pipelines. For coding tasks, we set up real-world software engineering issues and terminal tasks by creating over 10,000 verifiable training scenarios. For search agents, we develop an automatic and scalable complex multi-step reasoning data synthesis pipeline to build data for agentic training.

> **译**：为了扩展智能体环境，我们开发了环境构建流水线。针对编码任务，我们通过创建 10,000 多个可验证的训练场景，搭建了真实的软件工程问题和终端任务；针对搜索 agents，我们开发了自动化且可扩展的复杂多步推理数据合成流水线，为智能体训练构建数据。

### 4.1 Asynchronous RL for Agentic Tasks

To conduct RL for agent tasks, we design a fully asynchronous and decoupled RL infrastructure that efficiently handles long-horizon agent rollouts and supports flexible multi-task RL training across diverse agent frameworks.

> **译**：为了对智能体任务进行强化学习（RL），我们设计了完全异步且解耦的 RL 基础设施，能够高效处理长程智能体 rollout，并支持在多样化的智能体框架中进行灵活的多任务 RL 训练。

We adopt the group-wise policy optimization algorithm for RL training.

> **译**：我们采用组策略优化算法（group-wise policy optimization algorithm）进行强化学习训练。
For each problem xx, we sample KK agent traces {y1,…,yK}\{y_{1},\dots,y_{K}\} from the previous policy

> **译**：对于每个问题 \(x\)，我们从先前的策略中采样 \(K\) 个智能体轨迹 \(\{y_{1},\dots,y_{K}\}\)
πold\pi_{\text{old}}, and optimize the model πθ\pi_{\theta} with respect to the following objective:

> **译**：\(\pi_{\text{old}}\)，并以优化模型 \(\pi_{\theta}\) 为目标：

L⁡(θ)=𝔼x∼𝒟​[1K​∑i=1K(r⁡(x,yi)−r¯​(x))],L(\theta)=\mathbb{E}_{x\sim\mathcal{D}}\!\left[\frac{1}{K}\sum_{i=1}^{K}\left(r(x,y_{i})-\bar{r}(x)\right)\right],

> **译**：\(L(\theta)=\mathbb{E}_{x\sim\mathcal{D}}\!\left[\frac{1}{K}\sum_{i=1}^{K}\left(r(x,y_{i})-\bar{r}(x)\right)\right]\)，

where r¯​(x)=1K​∑i=1Kr⁡(x,yi)\bar{r}(x)\;=\;\frac{1}{K}\sum_{i=1}^{K}r\bigl(x,y_{i}\bigr)

> **译**：其中 \(\bar{r}(x)\;=\;\frac{1}{K}\sum_{i=1}^{K}r\bigl(x,y_{i}\bigr)\)
is the mean reward of the sampled responses. It is noted that only model-generated tokens are used for optimization, and the environment feedback is ignored in loss computation.

> **译**：是采样回复的平均奖励。需要注意的是，优化过程仅使用模型生成的 token，在计算损失时会忽略环境反馈。

#### 4.1.1 Asynchronous RL Design for Agentic Training

Due to the long-tail nature of the rollout process, naive synchronous RL training introduces substantial bubbles during the rollout stage because of the severely imbalanced generation of agentic tasks, which can cause large GPU idle time.

> **译**：由于 rollout 过程的长尾特性，由于智能体任务生成的严重不均衡，朴素的同步 RL 训练会在 rollout 阶段引入大量的气泡（bubbles），从而导致严重的 GPU 空闲时间。
To improve training throughput, we adopt a fully asynchronous training paradigm for Agentic RL to boost GPU utilization and training efficiency.

> **译**：为了提高训练吞吐量，我们为 Agentic RL 采用了完全异步的训练范式，以提升 GPU 利用率和训练效率。
Concretely, we decouple the training engine and the inference engine onto different GPU devices.

> **译**：具体而言，我们将训练引擎和推理引擎解耦到不同的 GPU 设备上。
The inference engine continuously generates trajectories. Once the number of generated trajectories reaches a predefined threshold, the batch is sent to the training engine to update the model.

> **译**：推理引擎持续生成轨迹。一旦生成的轨迹数量达到预定义的阈值，该批次就会被发送到训练引擎以更新模型。
To reduce policy lag and keep the training approximately on-policy, the model weights used by the rollout engine are periodically synchronized with those of the training engine. The training engine updates the model parameters and pushes the new weights back to the inference engine every KK gradient updates.

> **译**：为了减少策略滞后并使训练保持近似在线（on-policy）， rollout 引擎使用的模型权重会与训练引擎的模型权重定期同步。训练引擎每更新 \(K\) 次梯度，就会更新模型参数并将新权重推回给推理引擎。
While asynchrony could significantly improve overall training efficiency, it also means that different trajectories may be generated by different versions of the model, introducing a severe off-policy issue.

> **译**：虽然异步性可以显著提高整体训练效率，但也意味着不同的轨迹可能由不同版本的模型生成，从而引入严重的离线策略（off-policy）问题。
Since the weight update considers a different optimization problem due to the changing

> **译**：由于变化的 rollout 策略使得权重更新考虑了不同的优化问题，
rollout policy, we also reset the optimizer after each weight update of the inference engine.

> **译**：我们在推理引擎每次更新权重后也会重置优化器。

Server-based multi-task training design.

> **译**：基于服务器的多任务训练设计。

To address the heterogeneity of trajectory generation in multi-task RL, where different tasks typically rely on distinct tool sets and task-specific rollout logic, we introduce a server-based Multi-Task Rollout Orchestrator for multi-task RL training.

> **译**：为了解决多任务 RL 中轨迹生成的异构性（不同任务通常依赖于不同的工具集和特定于任务的 rollout 逻辑），我们为多任务 RL 训练引入了基于服务器的多任务 Rollout 编排器。
This component is designed to ensure seamless compatibility between the slime RL training framework and diverse downstream tasks through a central orchestrator with multiple registered task services. Specifically, each task implements its own rollout and reward logic as an independent microservice, which is registered with the central orchestrator for management and scheduling.

> **译**：该组件旨在通过带有多个已注册任务服务的中央编排器，确保 slime RL 训练框架与各种下游任务之间的无缝兼容。具体而言，每个任务都将其自身的 rollout 和奖励逻辑实现为一个独立的微服务，并注册到中央编排器进行管理和调度。
During the rollout stage, the central orchestrator controls the per-task rollout ratio and generation speed to achieve balanced data collection across tasks. Crucially, we standardize trajectories from all agentic tasks into a unified message-list representation. This enables joint training of complex agentic frameworks (e.g., Software Engineering task) while also supporting centralized post-processing and logging for heterogeneous workloads. This design cleanly isolates task-specific logic from the core training loop, enabling seamless integration with multi-task RL training.

> **译**：在 rollout 阶段，中央编排器控制每个任务的 rollout 比例和生成速度，以实现各任务之间平衡的数据收集。至关重要的是，我们将所有智能体任务的轨迹标准化为统一的消息列表（message-list）表示。这既支持对复杂智能体框架（例如软件工程任务）进行联合训练，又支持为异构工作负载进行集中式的后处理和日志记录。这种设计将特定于任务的逻辑与核心训练循环清晰地隔离，从而能够与多任务 RL 训练进行无缝集成。
Serving as the backbone of the GLM-5 training infrastructure, this orchestrator supports over 1k concurrent rollouts and enables automated, dynamic adjustment of task sampling ratios, as well as fine-grained monitoring of task progress.

> **译**：作为 GLM-5 训练基础设施的骨干，该编排器支持超过 1k 个并发 rollout，并实现任务采样比例的自动化动态调整，以及对任务进展的细粒度监控。

#### 4.1.2 Optimizing Asynchronous Training Stability

Token-in-Token-out vs. Text-in-Text-out.

> **译**：Token-in-Token-out 与 Text-in-Text-out。

In an RL rollout setting, token-in-token-out (TITO) means the training pipeline consumes the exact tokenization and decoded-token stream produced by the inference engine, and uses it directly to build trajectories for learning.

> **译**：在 RL rollout 设置中，Token-in-Token-out（TITO）意味着训练流水线直接消费由推理引擎产生的精确分词（tokenization）和解码后的 token 流，并将其直接用于构建学习轨迹。
In contrast, text-in-text-out treats the rollout engine as a black box that returns finalized text; the trainer then reconstructs the trajectory by re-tokenizing that text (and often re-deriving boundaries and truncation) before computing losses.

> **译**：相比之下，Text-in-Text-out 将 rollout 引擎视为一个黑盒，其仅返回定稿后的文本；随后训练器通过对该文本重新分词（通常还包括重新推导边界和截断）来重建轨迹，然后再计算损失。
This seemingly small choice is consequential: re-tokenization can introduce subtle mismatches in token boundaries, whitespace/normalization handling, truncation, or special-token placement, which in turn can corrupt step alignment between actions and rewards/advantages—especially when rollouts are streamed, truncated, or interleaved across many actors.

> **译**：这个看似微小的选择却有着深远的影响：重新分词可能会在 token 边界、空格/规范化处理、截断或特殊 token 放置引入微妙的错位，进而破坏动作与奖励/优势（advantages）之间的步骤对齐——特别是当 rollout 被流式传输、截断或在众多 actor 之间交织时。
We find token-in-token-out is critical for asynchronous RL training because it preserves exact action-level correspondence between what was sampled and what is optimized while enabling actors to emit trajectory fragments (token IDs + metadata) immediately without a lossy text round-trip and without waiting for post-hoc re-tokenization on the learner side.

> **译**：我们发现 Token-in-Token-out 对于异步 RL 训练至关重要，因为它保留了采样内容与优化内容之间精确的动作级对应关系，同时使 actor 能够立即发出轨迹片段（token ID + 元数据），而无需进行有损的文本往返，也无需等待学习端（learner side）的后置重新分词。
In practice, we implement a TITO Gateway that intercepts all generation requests from rollout tasks and records each trajectory’s token IDs and metadata.

> **译**：在实践中，我们实现了一个 TITO 网关，用于拦截来自 rollout 任务的所有生成请求，并记录每个轨迹的 token ID 和元数据。
This design isolates the cumbersome token ID processing from downstream agent rollout logic, while avoiding re-tokenization mismatches during RL training.

> **译**：这种设计将繁琐的 token ID 处理与下游智能体 rollout 逻辑隔离，同时避免了 RL 训练期间的重新分词（re-tokenization）不匹配问题。

Direct
double-sided importance sampling for token clipping.

> **译**：用于 token 裁剪的双侧重要性采样。

Unlike the synchronous RL training setting in Section 3, in the asynchronous setting, rollout engines may undergo multiple updates during a single trajectory generation,

> **译**：与第 3 节中的同步 RL 训练设置不同，在异步设置中，rollout 引擎在单个轨迹生成过程中可能会经历多次更新，
which renders the tracking of exact behavior probabilities πθold\pi_{\theta_{\text{old}}} computationally prohibitive. Otherwise, we have to maintain an extensive history of model checkpoints {πθold(1),…,πθold(N)}\{\pi_{\theta_{\text{old}}^{(1)}},\dots,\pi_{\theta_{\text{old}}^{(N)}}\}, which is infeasible in practical implementation.

> **译**：这使得跟踪确切的行为概率 \(\pi_{\theta_{\text{old}}}\) 在计算上极其昂贵。否则，我们必须维护一个庞大的模型检查点历史记录 \(\{\pi_{\theta_{\text{old}}^{(1)}},\dots,\pi_{\theta_{\text{old}}^{(N)}}\}\)，这在实际实现中是不可行的。

To resolve this, we first employ a simplified token-level importance sampling mechanism that reuses the log-probabilities generated during rollout as a direct behavior proxy. By calculating the importance sampling ratio as rt​(θ)=πθπrolloutr_{t}(\theta)=\frac{\pi_{\theta}}{\pi_{\text{rollout}}} and discarding the traditional πθold\pi_{\theta_{\text{old}}}, we eliminate the computational overhead of separate old-policy inference. Second, we employ a double-sided calibration token-level masking strategy. Instead of the asymmetric clipping used in standard PPO, we restrict the trust region to [1−ϵℓ,1+ϵh][1-\epsilon_{\ell},1+\epsilon_{h}], where ϵℓ\epsilon_{\ell} and ϵh\epsilon_{h} are clipping hyperparameters. Tokens falling outside this interval are entirely masked from gradient computation to prevent instabilities caused by extreme policy divergence. This shares similarities with the IcePop mechanism [44], yet our strategy is simpler by further removing the πθold\pi_{\theta_{\text{old}}} and achieving more stable training.

> **译**：为了解决这个问题，我们首先采用了一种简化的 token 级重要性采样机制，将 rollout 期间生成的对数概率复用为直接的行为代理。通过计算重要性采样比率 \(r_{t}(\theta)=\frac{\pi_{\theta}}{\pi_{\text{rollout}}}\) 并丢弃传统的 \(\pi_{\theta_{\text{old}}}\)，我们消除了单独旧策略推理的计算开销。其次，我们采用双侧校准的 token 级掩码策略。不同于标准 PPO 中使用的非对称裁剪，我们将信任域限制在 \([1-\epsilon_{\ell},1+\epsilon_{h}]\) 内，其中 \(\epsilon_{\ell}\) 和 \(\epsilon_{h}\) 是裁剪超参数。完全落在此区间之外的 token 会从梯度计算中被完全掩码，以防止极端的策略分化引起的不稳定。这与 IcePop 机制 [44] 有相似之处，但我们的策略通过进一步移除 \(\pi_{\theta_{\text{old}}}\) 而更加简单，并实现了更稳定的训练。

Formally, the optimization objective with token-level clipping can be written as:

> **译**：形式上，带有 token 级裁剪的优化目标可以写为：

L⁡(θ)=𝔼t​[f⁡(rt​(θ),ϵl,ϵh)​A^t​log⁡πθ​(at|st)]L(\theta)=\mathbb{E}_{t}\left[f(r_{t}(\theta),\epsilon_{l},\epsilon_{h})\hat{A}_{t}\log\pi_{\theta}(a_{t}|s_{t})\right]

> **译**：\(L(\theta)=\mathbb{E}_{t}\left[f(r_{t}(\theta),\epsilon_{l},\epsilon_{h})\hat{A}_{t}\log\pi_{\theta}(a_{t}|s_{t})\right]\)

(3)

In this formulation, the importance sampling ratio rt​(θ)r_{t}(\theta) is computed as:

> **译**：在此公式中，重要性采样比率 \(r_{t}(\theta)\) 计算如下：

rt​(θ)=exp⁡(log⁡πθ​(at|st)−log⁡πrollout​(at|st))r_{t}(\theta)=\exp\left(\log\pi_{\theta}(a_{t}|s_{t})-\log\pi_{\text{rollout}}(a_{t}|s_{t})\right)

> **译**：\(r_{t}(\theta)=\exp\left(\log\pi_{\theta}(a_{t}|s_{t})-\log\pi_{\text{rollout}}(a_{t}|s_{t})\right)\)

(4)

Stability is further enforced via the calibration function f⁡(x,ϵℓ,ϵh)f(x;\epsilon_{\ell},\epsilon_{h}):

> **译**：稳定性通过校准函数 \(f(x;\epsilon_{\ell},\epsilon_{h})\) 进一步强制执行：

f⁡(x,ϵℓ,ϵh)={x,if ​1−ϵℓ<x<1+ϵh0,otherwisef(x;\epsilon_{\ell},\epsilon_{h})=\begin{cases}x,&\text{if }1-\epsilon_{\ell}<x<1+\epsilon_{h}\\

> **译**：\(f(x;\epsilon_{\ell},\epsilon_{h})=\begin{cases}x,&\text{if }1-\epsilon_{\ell}<x<1+\epsilon_{h}\\\)
0,&\text{otherwise}\end{cases}

> **译**：\(0,&\text{otherwise}\end{cases}\)

(5)

In the experiments, we find that reusing rollout log-probabilities accepts a controlled degree of off-policy bias to circumvent the need for historical policy tracking while boosting training stability.

> **译**：在实验中，我们发现复用 rollout 对数概率接受了受控程度的策略偏移（off-policy bias），从而在无需历史策略跟踪的同时提升了训练稳定性。

Dropping off-policy and noisy samples.

> **译**：丢弃偏离策略（off-policy）和有噪声的样本。

In asynchronous RL, overly long trajectories can become highly off-policy, which may destabilize training. To filter out these severely off-policy samples, we log the policy weight version used by the rollout engine at generation time. Specifically, for each response we record the sequence of model versions involved, (w0,…,wk)(w_{0},\ldots,w_{k}) with w0<⋯<wkw_{0}<\cdots<w_{k}. Let w′w^{\prime} denote the current policy version. We discard a sample if its oldest rollout version is too stale, i.e., if w′−w0>τw^{\prime}-w_{0}>\tau, where τ\tau is a predefined threshold. This removes trajectories that lag too far behind the current policy.

> **译**：在异步 RL 中，过长的轨迹可能会变得高度偏离当前策略（off-policy），这可能会破坏训练的稳定性。为了过滤掉这些严重偏离策略的样本，我们记录了生成时 rollout 引擎使用的策略权重版本。具体而言，对于每个响应，我们记录所涉及的模型版本序列 \((w_{0},\dots,w_{k})\)，其中 \(w_{0}<\cdots<w_{k}\)。设 \(w^{\prime}\) 表示当前策略版本。如果样本的最老 rollout 版本过于陈旧，即 \(w^{\prime}-w_{0}>\tau\)（其中 \(\tau\) 是预定义的阈值），我们会丢弃该样本。这消除了落后当前策略太远的轨迹。

Additionally, coding-agent sandboxes can be inherently unstable and may fail for reasons unrelated to the model (e.g., environment crashes). Such failures introduce noisy training signals because they reflect environment instability rather than the model’s capability. To mitigate this, we record the failure reason for each sample and exclude samples that fail due to environment collapse. For group-based sampling methods such as GRPO, removing failed samples can leave an incomplete group. In that case, we pad the group by repeating valid samples if the number of valid samples exceeds half of the group size; otherwise, we drop the entire group. This procedure reduces spurious reward noise and improves training stability.

> **译**：此外，编码智能体沙箱本质上可能不稳定，并可能由于与模型无关的原因（例如环境崩溃）而失败。此类失败会引入有噪声的训练信号，因为它们反映的是环境的不稳定性而非模型的能力。为了缓解这一点，我们记录每个样本的失败原因，并排除因环境崩溃而失败的样本。对于诸如 GRPO 等基于组的采样方法，移除失败样本可能会导致组不完整。在这种情况下，如果有效样本数量超过组大小的一半，我们通过重复有效样本来对该组进行填充；否则，我们丢弃整个组。此过程减少了虚假的奖励噪声并提高了训练稳定性。

DP-aware routing for acceleration.

> **译**：用于加速感知 DP 的路由。

We propose a DP-aware routing mechanism to preserve KV cache locality under Data Parallelism (DP) for large-scale MoE inference. In multi-turn agentic workloads, sequential requests from the same rollout share an identical prefix. To maximize KV reuse, we enforce rollout-level affinity: all requests belonging to a given agent instance are routed to the same DP rank. Concretely, we introduce a stateful routing layer that maps each rollout ID to a fixed DP rank using consistent hashing. This mapping remains stable across turns, eliminating cross-rank cache misses. To prevent long-term imbalance, we combine hashing with lightweight dynamic load rebalancing over the hash space. This design avoids redundant prefill computation without requiring KV synchronization across DP ranks. As rollout length increases, prefill cost remains proportional to incremental tokens rather than total context length. The result is improved end-to-end latency and higher effective throughput for long-context agentic inference.

> **译**：我们提出了一种感知数据并行（DP）的路由机制，以在用于大规模 MoE 推理的数据并行下保持 KV 缓存局部性。在多轮智能体工作负载中，来自同一 rollout 的顺序请求共享相同的前缀。为了最大化 KV 复用，我们强制实施 rollout 级亲和性：属于给定智能体实例的所有请求都被路由到相同的 DP ランク（DP rank）。具体而言，我们引入了一个有状态的路由层，使用一致性哈希将每个 rollout ID 映射到固定的 DP ランク。此映射在多轮之间保持稳定，消除了跨 rank 的缓存未命中。为了防止长期失衡，我们将哈希与哈希空间上的轻量级动态负载再平衡相结合。这种设计避免了冗余的 prefill 计算，而无需跨 DP rank 进行 KV 同步。随着 rollout 长度的增加，prefill 成本与增量 token 成正比，而不是与总上下文长度成正比。其结果是改善了端到端延迟，并提高了长上下文智能体推理的有效吞吐量。

### 4.2 Environment Scaling for Agents

To support reinforcement learning across diverse agentic tasks, we construct verifiable, executable environments that provide grounded feedback for both code-centric and content-generation workflows.

> **译**：为了支持跨各种智能体任务的强化学习，我们构建了可验证的、可执行的环境，为以代码为中心和内容生成的工作流提供有根基的（grounded）反馈。
For agentic coding tasks, we develop two environment-building pipelines that construct verifiable executable environments: an environment setup pipeline built upon real-world software engineering issues, and a synthesis pipeline for terminal-agent environments.

> **译**：对于智能体编码任务，我们开发了两个构建可验证可执行环境的环境构建流水线：一个建立在真实世界软件工程问题之上的环境设置流水线，以及一个用于终端智能体环境的合成流水线。
Beyond coding, we further introduce a slide generation environment, in which the agent operates over structured HTML with executable rendering and layout-based verification.

> **译**：除了编码之外，我们进一步引入了一个幻灯片生成环境，其中智能体通过结构化 HTML 进行操作，并具备可执行渲染和基于布局的验证。

#### 4.2.1 Software Engineering (SWE) Environments

Before constructing executable environments, we collect a large corpus of real-world Issue-Pull Request (PR) pairs and apply rigorous rule-based and LLM-based filtering to ensure the acquisition of authentic, high-quality issue statements. We categorize these instances into different task types–bug fixing, feature implementation, refactoring, and others–and include the necessary task requirements to ensure that the model’s implementation is consistent with the test patch. We employ an environment setup pipeline based on the RepoLaunch [59] framework that scales the construction of executable environments from real-world SWE issues. This pipeline automatically analyzes a repository’s installation and dependency setup to build an executable environment and generate test commands, then leverages LLM to generate language-aware log-parsing functions from test outputs, enabling the extraction of Fail-to-Pass (F2P) and Pass-to-Pass (P2P) test cases. Using this pipeline, we construct over 10k verifiable environments across thousands of repositories spanning 9 programming languages, including Python, Java, Go, C, CPP, JavaScript, TypeScript, PHP, and Ruby.

> **译**：在构建可执行环境之前，我们收集了大量真实的 Issue-Pull Request（PR）对语料库，并应用严格的基于规则和基于 LLM 的过滤，以确保获取真实、高质量的 issue 陈述。我们将这些实例分类为不同的任务类型——bug 修复、功能实现、重构和其他——并包含必要的任务要求，以确保模型的实现与测试补丁保持一致。我们采用基于 RepoLaunch [59] 框架的环境设置流水线，该流水线可从真实世界 SWE 问题扩展可执行环境的构建。该流水线自动分析仓库的安装和依赖设置，以构建可执行环境并生成测试命令，然后利用 LLM 从测试输出中生成具语言感知的日志解析函数，从而能够提取 Fail-to-Pass（F2P）和 Pass-to-Pass（P2P）测试用例。利用该流水线，我们在跨越 9 种编程语言（包括 Python、Java、Go、C、CPP、JavaScript、TypeScript、PHP 和 Ruby）的数千个仓库中构建了超过 10k 个可验证环境。

#### 4.2.2 Terminal Environments

Synthesis from seed data.

> **译**：从种子数据中进行合成。

To build verifiable terminal-agent environments at scale, we design an agentic data synthesis pipeline comprising three phases: task draft generation, concrete task implementation, and iterative task optimization. Starting from a set of seed tasks collected from real-world software engineering and terminal-based computer-use scenarios, we leveraged LLM to brainstorm and generate a large pool of verifiable terminal-task drafts. These drafts are then instantiated by a construction agent into concrete tasks in the Harbor [42] format, including structured task descriptions, Dockerized execution environments, and corresponding test scripts. Subsequently, a refine agent inspects and iteratively refines the generated tasks according to manually defined rubrics, ensuring that Docker images can be built reliably, test cases are consistent with task specifications, and the environments are robust against potential exploits or shortcuts. Overall, the pipeline yields thousands of diverse and verifiable terminal-agent environments with Docker construction accuracy exceeding 90%.

> **译**：为了大规模构建可验证的终端智能体环境，我们设计了一个包含三个阶段的智能体数据合成流水线：任务草稿生成、具体任务实现和迭代任务优化。从真实世界软件工程和基于终端的计算机使用场景中收集的一组种子任务出发，我们利用 LLM 集思广益并生成了大量可验证的终端任务草稿。随后，这些草稿由构建智能体实例化为 Harbor [42] 格式的具体任务，包括结构化的任务描述、Docker 化的执行环境以及相应的测试脚本。紧接着，精炼智能体会根据人工定义的准则对生成的任务进行检查和迭代精炼，确保 Docker 镜像能够可靠构建、测试用例与任务规范保持一致，并且环境对潜在的漏洞或捷径具有鲁棒性。总体而言，该流水线产生了数千个多样化且可验证的终端智能体环境，Docker 构建准确率超过 90%。

Synthesis from web-corpus.

> **译**：从网络语料库中合成。

We develop a scalable, automated pipeline and construct LLM-verified terminal-based coding tasks based on web corpus, using a closed-loop design where the constructing agent also serves as its own first-pass evaluator.

> **译**：我们开发了一个可扩展的自动化流水线，并基于网络语料库构建了经 LLM 验证的基于终端的编程任务，采用了闭环设计，其中构建智能体同时也充当其自身的第一道评估器。
First, we collect a large-scale corpus of code-relevant web pages and apply a data quality classifier to retain only high-quality content, discarding pages that are predominantly non-technical or lack substantive code content. From the filtered subset, we further identify web pages amenable to terminal-style task formulation. We then apply stratified sampling across topic categories and difficulty levels to ensure distributional balance and diversity in the resulting task pool.

> **译**：首先，我们收集了大规模的代码相关网页语料库，并应用数据质量分类器仅保留高质量内容，剔除绝大部分非技术性或缺乏实质性代码内容的网页。在过滤后的子集里，我们进一步识别出适合构建终端风格任务的网页。接着，我们在各个主题类别和难度级别之间应用分层抽样，以确保生成的任务池在分布上的平衡性与多样性。
Second, we prompt a coding agent with the Harbor task construction specification66

> **译**：第二，我们向编程智能体提示 Harbor 任务构建规范66
6

https://harborframework.com/docs/tasks/task-tutorial, including the task schema, formatting requirements, and exemplar tasks, alongside each selected source web page. The agent is instructed to (i) synthesize a complete terminal task grounded in the web page content, and (ii) execute the Harbor validation script against its own output. Upon validation failure, the agent iteratively diagnoses and revises the task until it passes all automated checks. Only tasks that successfully clear this self-verification loop are admitted into the final dataset.

> **译**：https://harborframework.com/docs/tasks/task-tutorial，包括任务架构、格式要求和示范任务，并附带每个选定的源网页。指导智能体：(i) 结合网页内容合成一个完整的终端任务，以及 (ii) 针对其自身输出执行 Harbor 验证脚本。一旦验证失败，智能体将进行迭代诊断和任务修正，直至其通过所有自动化检查。只有成功通过此自我验证循环的任务才会被纳 入最终数据集。

#### 4.2.3 Search Tasks

For deep-search information-seeking tasks, we build a data-synthesis pipeline that produces challenging multi-hop QA pairs. Each question requires multi-step reasoning grounded in evidence aggregated from multiple web sources.

> **译**：对于深度搜索信息检索任务，我们构建了一个数据合成流水线，用以生成具有挑战性的多跳问答对。每个问题都需要基于从多个网络来源聚合的证据进行多步推理。

Web Knowledge Graph (WKG) Construction and Question Generation.

> **译**：网络知识图谱（WKG）构建与问题生成。
Starting from trajectories of an early-stage search agent, we collect and deduplicate all encountered URLs, retaining over two million high-information web pages across diverse domains.

> **译**：从早期搜索智能体的轨迹出发，我们收集并去重了所有遇到的 URL，在各个领域中保留了超过两百万个高信息量的网页。
The LLM performs semantic parsing for entity recognition, noise filtering, and structured information extraction.

> **译**：LLM 执行语义解析，用于实体识别、噪声过滤和结构化信息提取。
The WKG is continuously updated with new pages and refined using downstream verification signals via entity alignment, attribute normalization, relation consolidation, and semantic-consistency corrections.

> **译**：WKG 通过新网页不断更新，并通过实体对齐、属性规范化、关系整合和语义一致性修正等下游验证信号进行精炼。
Based on the WKG, we sample low- to mid-frequency entities as seed nodes and expand their multi-hop neighborhoods to form complete subgraphs, while controlling expansion to reduce overlap.

> **译**：基于 WKG，我们以中低频实体作为种子节点并扩展其多跳邻域以形成完整的子图，同时控制扩展以减少重叠。
Using prompts targeting high-difficulty, multi-domain reasoning, we convert each subgraph into a question that implicitly encodes multi-entity relational chains.

> **译**：利用针对高难度、多领域推理的提示词，我们将每个子图转化为一个隐式编码了多实体关系链的问题。

High-Difficulty Question Filtering and Verification.

> **译**：高难度问题过滤与验证。
We apply a three-stage pipeline to balance difficulty and correctness:

> **译**：我们应用三阶段流水线来平衡难度和正确性：
(1) Remove questions that a tool-free reasoning model correctly answers in at least one of eight independent attempts.

> **译**：(1) 移除无需工具的推理模型在八次独立尝试中至少有一次能正确回答的问题。
(2) Filter out questions solvable by an early-stage agent with basic search, browsing, and computation within a few steps.

> **译**：(2) 过滤掉可由带有基本搜索、浏览和计算功能的早期智能体在几步之内解决的问题。
(3) Apply a verification agent for bidirectional validation: we collect candidate answers from the search trajectories in stage 2, then independently verify the question–answer consistency for both the candidates and the annotated ground truth, rejecting samples with non-unique answers, inconsistent evidence, or incorrect labels.

> **译**：(3) 应用验证智能体进行双向验证：我们从第 2 阶段的搜索轨迹中收集候选答案，然后独立验证候选答案和带注释的标准答案（ground truth）的问题-答案一致性，拒绝答案不唯一、证据不一致或标签错误的样本。
This yields high-quality, high-difficulty, reliable multi-hop QA pairs.

> **译**：这产生了高质量、高难度、可靠的多跳问答对。

#### 4.2.4 Inference with Context Management for Search Agents

We find that the performance on BrowseComp [50] is sensitive to both the judge prompt and the judge model, and open-source judges can introduce systematic bias. To ensure consistency and reproducibility, we standardize all judge-based components using the official OpenAI evaluation prompt and the proprietary model o3-mini as the judge. Case studies show this setup best matches human-annotated ground truth, so we adopt it for all experiments.

> **译**：我们发现 BrowseComp [50] 上的性能对评判器提示词和评判器模型都很敏感，开源评判器可能会引入系统性偏差。为了确保一致性和可复现性，我们使用官方的 OpenAI 评估提示词和专有模型 o3-mini 作为评判器，标准化了所有基于评判器的组件。案例研究表明，这种设置最符合人工标注的标准答案，因此我们将其用于所有实验。

Prior work [26] has introduced context management, where Discard-all resets the context by removing the entire history of tool calls. We further observe that model accuracy degrades substantially under extremely long contexts (e.g., beyond 100k tokens). Motivated by this, we employ a simple Keep-recent-k strategy. When the interaction history exceeds a threshold kk, the content older than the most recent kk rounds will be folded to control context length.

> **译**：先前的工作 [26] 引入了上下文管理机制，其中“全部丢弃”（Discard-all）通过移除整个工具调用历史来重置上下文。我们进一步观察到，在极长上下文（例如超过 100k token）下，模型准确率会大幅下降。受此启发，我们采用了一种简单的“保留最近 k 个”（Keep-recent-k）策略。当交互历史超过阈值 \(k\) 时，将比最近 \(k\) 轮更早的内容进行折叠，以控制上下文长度。
Let the trajectory be

> **译**：设轨迹为
(q,r1,a1,o1,r2,a2,o2,⋯,rn,an,on)(q,r_{1},a_{1},o_{1},r_{2},a_{2},o_{2},\cdots,r_{n},a_{n},o_{n}),

> **译**：\((q, r_1, a_1, o_1, r_2, a_2, o_2, \cdots, r_n, a_n, o_n)\)，
where qq denotes the question, rir_{i} denotes the reasoning at round ii, aia_{i} the action (we design search, open, find and python 4 tools), and oio_{i} the tool observation. We fold only observations earlier than the most recent kk rounds:

> **译**：其中 \(q\) 表示问题，\(r_i\) 表示第 \(i\) 轮的推理，\(a_i\) 表示动作（我们设计了 search、open、find 和 python 四种工具），\(o_i\) 表示工具观察结果。我们只折叠比最近 \(k\) 轮更早的观察结果：
oi←Tool result is omitted to save tokens.i=1,…,n−ko_{i}\leftarrow\text{Tool result is omitted to save tokens.}\quad i=1,\ldots,n-k.

> **译**：\(o_i \leftarrow \text{Tool result is omitted to save tokens.}, \quad i = 1, \ldots, n-k\)。
In our experiments, we set k=5k=5, which yields a stable improvement and improves GLM-5 from 55.3%(w/ow/o keep-recent-kk) to 62.0%(w/w/ keep-recent-kk). We also find that using different values of keep recent kk or alternatively triggering keep-recent once the context length reaches a predefined token threshold, leads to the same results.

> **译**：在我们的实验中，我们设置 \(k=5\)，这带来了稳定的改进，并将 GLM-5 从 55.3%（无 keep-recent-\(k\））提升到 62.0%（有 keep-recent-\(k\））。我们还发现，使用不同的 keep-recent \(k\) 值，或者在上下文长度达到预定义 token 阈值时触发 keep-recent，都会得出相同的效果。

Building on this, we combine keep-recent with Discard-all to form a hybrid Hierarchical Context Management strategy. During inference with keep-recent, if the total context length exceeds a threshold TT, we discard the entire tool-call history and restart with a fresh context, while continuing to apply the keep-recent strategy. We select T=32​kT=32k via parameter search.

> **译**：在此基础上，我们将 keep-recent 与 Discard-all 相结合，形成了混合的分层上下文管理策略。在使用 keep-recent 进行推理期间，如果总上下文长度超过阈值 \(T\)，我们就会丢弃整个工具调用历史，并以干净的上下文重新开始，同时继续应用 keep-recent 策略。我们通过参数搜索选择了 \(T=32k\)。

As shown in Figure 8, under different compute budgets, this strategy effectively frees up context space, enabling the model to execute more steps and consistently improving performance. Compared to using Discard-all alone, combining with keep-recent-k achieves consistent gains across all budgets, reaching a final score of 75.9, outperforming all open-source models equipped with context-management.

> **译**：如图 8 所示，在不同的计算预算下，该策略有效地释放了上下文空间，使模型能够执行更多步骤并持续提升性能。与单独使用 Discard-all 相比，结合 keep-recent-k 在所有预算下都实现了持续的收益，最终得分为 75.9，超越了所有配备上下文管理的开源模型。

Figure 8: Accuracy of BrowseComp with different context management strategies from GLM-4.7 (gray baselines) to GLM-5 (colored strategies).

> **译**：图 8：从 GLM-4.7（灰色基线）到 GLM-5（彩色策略）在不同上下文管理策略下 BrowseComp 的准确率。

#### 4.2.5 Slide Generation

We employ a self-improving pipeline that aims to systematically enhance slide generation performance by training a specialized slide-generation expert through reinforcement learning and rejection sampling fine-tuning. We first initialize the model with supervised fine-tuning (SFT) to provide a basic slide generation capability, and then perform reinforcement learning with a multi-level reward formulation grounded in common aesthetic and structural properties of presentation slides. This stage leads to substantial improvements in generation quality. We further conduct rejection sampling fine-tuning and mask fine-tuning, allowing knowledge acquired during reinforcement learning to be injected back into the training corpus. This procedure jointly enhances data quality and model capability in a coordinated and iterative manner.

> **译**：我们采用了一种自我迭代优化（self-improving）流水线，旨在通过强化学习和拒绝采样微调（rejection sampling fine-tuning）训练专门的幻灯片生成专家，从而系统性地提升幻灯片生成性能。我们首先利用监督微调（SFT）对模型进行初始化，使其具备基本的幻灯片生成能力，随后结合演示文稿的常见美学与结构属性，采用多级奖励公式进行强化学习。这一阶段显著提升了生成质量。我们进一步实施了拒绝采样微调和掩码微调（mask fine-tuning），使强化学习过程中获取的知识能够回注入训练语料中。该流程以协调且迭代的方式共同提升了数据质量与模型能力。

We propose a multi-level reward formulation, which partitions reward signals in the HTML-based slide generation process into three levels:

> **译**：我们提出了一种多级奖励公式，将基于 HTML 的幻灯片生成过程中的奖励信号划分为三个级别：

Level-1: Static markup attributes. This level focuses on declarative attributes in the generated HTML, including positioning, spacing, color, typography, saturation, and other stylistic attributes. Grounded in professional design principles, we design a set of rules to regulate the model’s behavior when generating such declarations. These rules ensure syntactic parsability of the generated HTML, while constraining the design space at the markup level to a subspace optimized for expressiveness, structural clarity, visual harmony, and readability. Additionally, we introduce hallucinated-image and duplicate-image detection mechanisms to suppress hallucinatory or redundant figures.

> **译**：一级：静态标记属性。这一级别聚焦于生成式 HTML 中的声明式属性，包括定位、间距、颜色、排版、饱和度以及其他样式属性。基于专业设计原则，我们设计了一套规则来规范模型在生成此类声明时的行为。这些规则确保了生成的 HTML 的语法可解析性，同时将标记层面的设计空间约束在一个针对表达力、结构清晰度、视觉和谐度以及可读性进行过优化的子空间内。此外，我们引入了幻觉图像和重复图像检测机制，以抑制幻觉产生或冗余的图表。

Level-2: Runtime rendering properties. Unlike static inspection, this level evaluates runtime properties of DOM nodes during rendering, such as element width and height, bounding boxes, and other geometric layout metrics. By constraining these properties, we encourage the generated slides to align more closely with human aesthetic preferences in spatial organization. We develop a distributed rendering service capable of executing rendering jobs at high throughput while extracting the required runtime properties. During training, we observe several forms of reward hacking behaviors, such as hard truncation of overlong content or excessive manipulation of spacing (see Figure 9). To mitigate these issues, we refine the renderer implementation to eliminate exploitable loopholes, ensuring that reward signals genuinely incentivize aesthetically coherent layouts rather than superficial compliance with geometric metrics.

> **译**：二级：运行时渲染属性。与静态检查不同，这一级别评估渲染过程中 DOM 节点的运行时属性，例如元素宽度与高度、边界框以及其他几何布局指标。通过对这些属性进行约束，我们鼓励生成的幻灯片在空间组织上更加符合人类的美学偏好。我们开发了一个分布式渲染服务，能够以高吞吐量执行渲染作业，同时提取所需的运行时属性。在训练过程中，我们观察到几种形式的奖励欺诈（reward hacking）行为，例如对过长内容的硬截断或对间距的过度操纵（见图 9）。为了缓解这些问题，我们改进了渲染器实现，以消除可被利用的漏洞，确保奖励信号真正激励出视觉上连贯的布局，而非对几何指标的表面合规。

Figure 9:
Examples of reward hacking in the slides RL training. Our runtime rendering obtains grounded attribute values, making the evaluation robust to such hacking behaviors.

> **译**：幻灯片 RL 训练中的奖励欺诈示例。我们的运行时渲染获取了基础属性值，从而使评估对这类欺诈行为具有鲁棒性。

Level-3: Visual perceptual features. Beyond runtime rendering constraints, we incorporate perceptual-level evaluations of the rendered slides. For instance, we detect abnormal whitespace patterns as an auxiliary signal to further improve overall compositional balance and visual aesthetics.

> **译**：三级：视觉感知特征。除了运行时渲染约束之外，我们还纳入了对渲染后幻灯片的感知层面的评估。例如，我们将异常的留白模式检测作为辅助信号，以进一步改善整体的构图平衡和视觉美感。

Training strategy. These signals are jointly optimized during RL to improve the structural validity of generated HTML, enhance layout organization, and elevate overall visual aesthetic quality. In addition to reward design, we reshape the training distribution via dynamic sampling. Specifically, a fraction of structurally trivial samples is probabilistically dropped, allowing optimization to focus on more challenging pages and improving robustness under complex composition scenarios. We also employ a token-level policy gradient loss to stabilize optimization [57]. Furthermore, we introduce a balancing strategy that distributes different rollout outcomes of the same sample across multiple training batches, reducing optimization bias and improving training stability.

> **译**：训练策略。这些信号在 RL 训练期间进行联合优化，以提高生成式 HTML 的结构有效性、增强布局组织并提升整体的视觉美观度。除了奖励设计外，我们还通过动态采样重塑了训练分布。具体而言，我们以概率方式丢弃了一小部分结构上较简单的样本，从而使优化能够专注于更具挑战性的页面，并提升在复杂构图场景下的鲁棒性。我们还采用了标记级（token-level）策略梯度损失来稳定优化过程 [57]。此外，我们引入了一种平衡策略，将同一样本的不同 rollout 结果分发到多个训练批次中，从而减少优化偏差并提高训练稳定性。

Rejection sampling.

> **译**：拒绝采样。

During the rejection sampling phase, the reward functions used in RL are transferred into a data filtering pipeline to construct a high-quality training subset.

> **译**：在拒绝采样阶段，RL 中使用的奖励函数被迁移到数据过滤流水线中，以构建高质量的训练子集。
At the page level, filtering criteria include code validity and compilation feasibility. At the trajectory level, we further enforce tool execution correctness and global content diversity constraints, ensuring structural consistency.

> **译**：在页面层面，过滤标准包括代码有效性和编译可行性。在轨迹层面，我们进一步强制执行工具执行正确性和全局内容多样性约束，从而确保结构一致性。
We adopt a Best-of-NN selection strategy, in which the highest-quality sample is retained from multiple independently generated candidates. This mechanism effectively reweights the distribution toward higher-quality instances, leading to improved sample efficiency and enhanced training stability.

> **译**：我们采用 Best-of-NN 选择策略，即从多个独立生成的候选样本中保留质量最高的样本。该机制有效地将分布重新加权至更高质量的实例，从而带来更高的样本效率和更强的训练稳定性。

Masking-based refinement.

> **译**：基于掩码的精炼。

Although rejection sampling removes the majority of low-quality outputs, some trajectories contain defects confined to only a small number of pages. Discarding such samples would reduce effective data utilization and increase generation cost. To address this, we introduce a masking-based correction mechanism that automatically identifies defective pages and applies masking, while retaining the high-quality content within the same trajectory. This selective refinement preserves valuable supervision signals, improves effective data efficiency, and reduces redundant regeneration overhead, thereby enhancing overall training efficiency.

> **译**：尽管拒绝采样去除了绝大多数低质量输出，但仍有一些轨迹的缺陷仅局限于极少数页面。丢弃此类样本会降低有效数据利用率并增加生成成本。为了解决这一问题，我们引入了一种基于掩码的纠错机制，能够自动识别缺陷页面并应用掩码，同时保留同一轨迹内的高质量内容。这种选择性精炼保留了宝贵的监督信号，提高了有效数据效率，并减少了冗余的重新生成开销，从而增强了整体训练效率。

Empirical improvements.

> **译**：经验性改进。

The proportion of generated pages that strictly comply with the 16:9 aspect ratio increases from 40% to 92%, accompanied by a substantial reduction in page overflow cases. Human evaluation further shows that, compared to GLM-4.5, GLM-5 achieves win rates of 60% in content quality, 57.5% in layout rationality, and 65% in visual aesthetics, resulting in an overall win rate of 67.5%. These results provide empirical evidence for the effectiveness of the proposed multi-level reward design and self-improving framework.

> **译**：严格符合 16:9 宽高比的生成页面比例从 40% 提升至 92%，同时页面溢出情况大幅减少。人工评估进一步表明，与 GLM-4.5 相比，GLM-5 在内容质量上的胜率为 60%，在布局合理性上的胜率为 57.5%，在视觉美感上的胜率为 65%，总体胜率达到 67.5%。这些结果为所提出的多级奖励设计和自我迭代优化框架的有效性提供了实证依据。

## 5 Adapting GLM-5 to Chinese Chip Infrastructure

Adapting GLM-5 to diverse Chinese chip infrastructures presents significant challenges due to the heterogeneity of hardware ecosystems, which often complicates high-performance deployment. Despite these hurdles, we have successfully achieved full-stack adaptation for GLM-5 through close collaboration with seven mainstream Chinese chip platforms, including Huawei Ascend, Moore Threads, Hygon, Cambricon, Kunlunxin, MetaX, and Enflame. In this section, we use the Ascend Atlas series as a case study to demonstrate our adaptation methodology, focusing on three core pillars: extreme quantization, high-performance kernel fusion, and advanced inference engine scheduling.

> **译**：由于硬件生态系统的异构性（这往往使高性能部署变得复杂），将 GLM-5 适配到多样化的国产芯片基础设施面临着重大挑战。尽管存在这些障碍，通过与华为昇腾、摩尔线程、海光、寒武纪、昆仑芯、壁仞科技和天数智芯等七家主流国产芯片平台开展紧密合作，我们已成功实现了 GLM-5 的全栈适配。在本节中，我们以昇腾 Atlas 系列为例来展示我们的适配方法论，重点关注三大核心支柱：极致量化、高性能算子融合以及高级推理引擎调度。

Mixed-Precision W4A8 quantization.

> **译**：混合精度 W4A8 量化。

To fit the 750B parameter GLM-5 model onto a single Atlas 800T A3 machine, we implemented a sophisticated W4A8 mixed-precision quantization strategy. Utilizing the msModelSlim 77

> **译**：为了将拥有 750B 参数的 GLM-5 模型部署到单台 Atlas 800T A3 机器上，我们实现了一种复杂的 W4A8 混合精度量化策略。借助 msModelSlim 77
7

https://www.hiascend.com/document/detail/zh/CANNCommunityEdition/80RC3alpha003/devaids/auxiliarydevtool/modelslim_0001.html tool, we applied specific precisions to different model components: standard Attention and MLP blocks use W8A8 (INT8), while the MoE experts are compressed to W4A8 (INT4) to drastically reduce memory footprint without significant accuracy loss. Advanced algorithms like QuaRot [2] for outlier suppression and Flex_AWQ_SSZ for scaling calibration were employed to maintain stability in low-bit deployment.

> **译**：https://www.hiascend.com/document/detail/zh/CANNCommunityEdition/80RC3alpha003/devaids/auxiliarydevtool/modelslim_0001.html 工具，我们对不同的模型组件应用了特定的精度：标准的 Attention 和 MLP 块使用 W8A8（INT8），而 MoE 专家则被压缩至 W4A8（INT4），以便在不牺牲显著准确率的前提下大幅降低内存占用。我们采用了诸如用于抑制异常值的 QuaRot [2] 以及用于缩放校准的 Flex_AWQ_SSZ 等先进算法，以维持低比特部署下的稳定性。

High-Performance fusion kernels.

> **译**：高性能融合算子。

To overcome the computational bottlenecks of sparse attention on Ascend NPUs, we developed a suite of customized fusion kernels: Lightning Indexer, Sparse Flash Attention, and MLAPO (Multi-head Latent Attention Pre-processing Optimization).

> **译**：为了克服昇腾 NPU 上稀疏注意力的计算瓶颈，我们开发了一套定制化的融合算子：Lightning Indexer、Sparse Flash Attention 以及 MLAPO（多头潜在注意力预处理优化，Multi-head Latent Attention Pre-processing Optimization）。
Lightning Indexer integrates score calculation, ReLU, and TopK operations into a single kernel, allowing the NPU to overlap computation with memory access.

> **译**：Lightning Indexer 将得分计算、ReLU 和 TopK 操作整合到一个单一 kernel 中，使 NPU 能够实现计算与访存的重叠。
For the Sparse Flash Attention kernel, we specifically optimized for GLM-5’s sparse patterns. This kernel handles the selection of TopK tokens from the KV cache and sparse attention computation in parallel.

> **译**：针对 Sparse Flash Attention kernel，我们专门为 GLM-5 的稀疏模式进行了优化，该 kernel 可并行处理从 KV cache 中选择 TopK Token 以及稀疏注意力计算。
Last, MLAPO fuses 13 small pre-processing operators into one “super operator”, utilizing parallel processing between Vector and Cube units to boost end-to-end efficiency.

> **译**：最后，MLAPO 将 13 个小型预处理算子融合为一个“超级算子”，利用 Vector 和 Cube 单元之间的并行处理来提升端到端效率。

Specialized inference engine optimizations.

> **译**：专用推理引擎优化。

We adapted two leading inference engines, vLLM-Ascend and SGLang, to maximize hardware utilization:

> **译**：我们适配了两大领先的推理引擎 vLLM-Ascend 和 SGLang，以最大限度地提高硬件利用率：

- •

Asynchronous Scheduling: Within vLLM, we implemented a mechanism to overlap the “Device-to-Host” (D2H) sampling copies with the preparation of the next decode step, effectively eliminating scheduling "bubbles."

> **译**：异步调度：在 vLLM 内部，我们实现了一种机制，使“设备到主机”（D2H）采样拷贝与下一个解码步骤的准备工作重叠，从而有效地消除了调度“气泡”。

- •

Context Management: Features like RadixCache (prefix sharing) and Prefix Cache (extending KV storage to system RAM) enable efficient reuse of KV entries, which is critical for long-context performance.

> **译**：上下文管理：诸如 RadixCache（前缀共享）和 Prefix Cache（将 KV 存储扩展到系统内存）等功能实现了 KV 条目的高效复用，这对于长上下文性能至关重要。

- •

Parallel Strategy: We utilized a hybrid approach combining Attention Data Parallelism (DP) and MoE Expert Parallelism (EP), alongside FlashComm, which splits AllReduce operations to hide communication latency behind computation.

> **译**：并行策略：我们采用了一种结合了注意力数据并行（DP）和 MoE 专家并行（EP）的混合方法，并辅以 FlashComm，后者通过拆分 AllReduce 操作来将通信延迟隐藏在计算之后。

- •

Multi-Token Prediction (MTP): By generating multiple tokens per inference step, we significantly increased NPU computation density and reduced total sequence generation time.

> **译**：多 Token 预测（MTP）：通过在每个推理步骤中生成多个 Token，我们显著提高了 NPU 计算密度并减少了总序列生成时间。

Through these hardware-level co-optimizations, GLM-5 on a single Chinese node achieves performance comparable to dual-GPU international clusters, while reducing deployment costs in long-sequence scenarios by 50%.

> **译**：通过这些硬件级协同优化，单台国产算力节点的 GLM-5 实现了可媲美双 GPU 国际集群的性能，同时将长序列场景下的部署成本降低了 50%。

## 6 Evaluation

As illustrated above, GLM-5 marks the transition from vibe coding to a new era of agentic engineering.

> **译**：如上图所示，GLM-5 标志着从“氛围编程”迈向智能体工程新纪元的转变。
We first assess GLM-5 with frontier models on agentic, reasoning, and coding (ARC) benchmarks.

> **译**：我们首先在智能体、推理和编程（ARC）基准测试中评估了 GLM-5 与前沿模型的效果。
To fully evaluate the performance of GLM-5 in real-world agentic engineering scenarios, we propose a new internal evaluation suite, CC-Bench-V2, which includes frontend, backend, and long-horizon tasks.

> **译**：为了全面评估 GLM-5 在真实世界智能体工程场景中的性能，我们提出了一个新的内部评估套件 CC-Bench-V2，其中包含前端、后端和长视距任务。
Finally, we evaluate the general abilities of GLM-5 in five common real-world scenarios.

> **译**：最后，我们在五个常见的现实世界场景中评估了 GLM-5 的通用能力。

### 6.1 Evaluation of ARC Benchmarks

We report the main results of the ARC benchmarks in Table 7 that compare GLM-5 with GLM-4.7, DeepSeek-V3.2 [26], Kimi-K2.5 [43], Claude Opus 4.5 [1], Gemini 3 Pro [8], and GPT-5.2 (xhigh) [32].

> **译**：我们在表 7 中报告了 ARC 基准测试的主要结果，将 GLM-5 与 GLM-4.7、DeepSeek-V3.2 [26]、Kimi-K2.5 [43]、Claude Opus 4.5 [1]、Gemini 3 Pro [8] 以及 GPT-5.2 (xhigh) [32] 进行了对比。
In general, GLM-5 delivers a significant improvement over GLM-4.7 and achieves state-of-the-art performance among open-source models, narrowing the gap to proprietary models such as Claude Opus 4.5. Evaluation details can be found at Section B.2.

> **译**：总体而言，GLM-5 相比 GLM-4.7 实现了显著提升，在开源模型中达到了 SOTA（顶尖）性能，并缩小了与 Claude Opus 4.5 等闭源模型的差距。评估详情见附录 B.2。

Table 7: Comparison between GLM-5 and open-source/proprietary models. Results marked with * are from the full set of HLE. Results marked with † are evaluated on a verified version of Terminal-Bench 2.0, fixing some ambiguous instructions. The GDPval-AA Elo scores are recorded on 15th Feb., 2026. The highest score for each benchmark is bolded, and the second highest is underlined.

> **译**：表 7：GLM-5 与开源/闭源模型的对比。标有 * 的结果来自 HLE 的完整集。标有 † 的结果在 Terminal-Bench 2.0 的验证版本上进行评估，修复了一些模棱两可的指令。GDPval-AA Elo 得分记录于 2026 年 2 月 15 日。每个基准测试的最高得分以粗体显示，第二高得分加下划线。

GLM-5
GLM-4.7

DeepSeek

-V3.2

Kimi

K2.5

Claude

Opus 4.5

Gemini

3 Pro

GPT-5.2

(xhigh)

Reasoning & General

> **译**：推理与通用

HLE
30.5
24.8
25.1
31.5
28.4
37.2
35.4

HLE (w/ Tools)
50.4
42.8
40.8
51.8
43.4*
45.8*
45.5*

AIME 2026 I
92.7
92.9
92.7
92.5
93.3
90.6
-

HMMT Feb. 2025
97.9
97.1
92.5
95.4
92.9
97.3
99.4

HMMT Nov. 2025
96.9
93.5
90.2
91.1
91.7
93.0
97.1

IMO-AnswerBench

> **译**：IMO-AnswerBench
82.5
82.0
78.3
81.8
78.5
83.3
86.3

GPQA-Diamond
86.0
85.7
82.4
87.6
87.0
91.9
92.4

LongBench v2
64.5
59.1
59.8
61.0
64.4
68.2
59.8

Coding

SWE-bench Verified

> **译**：SWE-bench Verified
77.8
73.8
73.1
76.8
80.9
76.2
80.0

SWE-bench Multilingual

> **译**：SWE-bench Multilingual
73.3
66.7
70.2
73.0
77.5
65.0
72.0

Terminal-Bench 2.0

> **译**：Terminal-Bench 2.0

(Terminus-2)

56.2 /

60.7†

41.0
39.3
50.8
59.3
54.2
54.0

Terminal-Bench 2.0

> **译**：Terminal-Bench 2.0

(Claude Code)

56.2 /

61.1†

32.8
46.4
-
57.9
-
-

CyberGym
43.2
23.5
17.3
41.3
50.6
39.9
-

Agentic

BrowseComp
62.0
52.0
51.4
60.6
37.0
37.8
-

BrowseComp

(w/ Context Manage)

> **译**：（带上下文管理）

75.9
67.5
67.6
74.9
57.8
59.2
65.8

BrowseComp-ZH

> **译**：BrowseComp-ZH
72.7
66.6
65.0
62.3
62.4
66.8
76.1

τ2\tau^{2}-Bench
89.7
87.4
85.3
80.2
91.6
90.7
85.5

MCP-Atlas (Public Set)

> **译**：MCP-Atlas（公开集）
67.8
52.0
62.2
63.8
65.2
66.6
68.0

Tool-Decathlon

> **译**：Tool-Decathlon
39.2
23.8
35.2
27.8
43.5
36.4
46.3

Vending-Bench 2

> **译**：Vending-Bench 2
$4,432
$2,377
$1,034
$1,198
$4,967
$5,478
$3,591

GDPval-AA Elo
1,409
1,198
1,195
1,288
1,400
1,201
1,462

#### 6.1.1 Evaluation of Reasoning and General Benchmarks

For reasoning and general benchmarks,

> **译**：对于推理和通用基准测试，
Humanity’s Last Exam (HLE) [34], AIME 2026, HMMT 2025, IMO-AnswerBench [29], GPQA-Diamond [39], and LongBench v2 [5] are evaluated.

> **译**：评估了 Humanity’s Last Exam (HLE) [34]、AIME 2026、HMMT 2025、IMO-AnswerBench [29]、GPQA-Diamond [39] 以及 LongBench v2 [5]。
For HLE, only the text-based subset is evaluated, and GPT-5.2 (medium) is used as the judge model. Most reasoning tasks are evaluated with a maximum generation length of 131,072 tokens, while 202,752 maximum tokens are used for HLE-with-tools.

> **译**：对于 HLE，仅评估基于文本的子集，并使用 GPT-5.2 (medium) 作为评判模型。大多数推理任务评估时的最大生成长度为 131,072 个 Token，而带工具的 HLE（HLE-with-tools）则使用 202,752 个最大 Token。

From Table 7, GLM-5 achieves comparable performance on reasoning tasks to the strong open-source baseline, Kimi-K2.5.

> **译**：从表 7 可以看出，GLM-5 在推理任务上的性能与强大的开源基准 Kimi-K2.5 相当。
Compared to proprietary models, GLM-5 outperforms Claude Opus 4.5 and Gemini 3 Pro on the HLE (with tools).

> **译**：与闭源模型相比，在 HLE（带工具）评测中，GLM-5 的表现优于 Claude Opus 4.5 和 Gemini 3 Pro。
GLM-5 also achieves significant improvements on the HLE benchmark (both with and without tools) compared to its predecessor, GLM-4.7.

> **译**：与前代产品 GLM-4.7 相比，GLM-5 在 HLE 基准测试（无论带不带工具）上也取得了显著提升。
On the HMMT Feb./Nov. 2025 benchmarks, GLM-5 gets better performance than Claude Opus 4.5 and Gemini 3 Pro.

> **译**：在 2025 年 2 月/11 月的 HMMT 基准测试中，GLM-5 的表现优于 Claude Opus 4.5 和 Gemini 3 Pro。
GLM-5 also makes significant progress on the long-context task, as evidenced by achieving the highest score on the long-context reasoning benchmark LongBench v2, second only to Gemini 3 Pro.

> **译**：GLM-5 在长文本任务上也取得了显著进展，其在长文本推理基准 LongBench v2 上获得了最高分，仅次于 Gemini 3 Pro，这证明了这一点。

#### 6.1.2 Evaluation of Coding Benchmarks

For coding benchmarks, we evaluate LLMs on SWE-bench Verified [19], SWE-bench Multilingual [53], Terminal Bench 2.0 [45], and CyberGym [48].

> **译**：对于编码基准，我们在 SWE-bench Verified [19]、SWE-bench Multilingual [53]、Terminal Bench 2.0 [45] 和 CyberGym [48] 上评估了各大 LLM。
For SWE-bench Verified & Multilingual, we use the OpenHands framework using a tailored instruction prompt for GLM-5.

> **译**：对于 SWE-bench Verified & Multilingual，我们使用 OpenHands 框架，并为 GLM-5 量身定制了指令提示词。
For Terminal-Bench 2.0, two agent frameworks (i.e., Terminus-2 and Claude Code) are used, and we also report the performance on a verified Terminal-Bench 2.0 that resolves some ambiguous instructions88

> **译**：对于 Terminal-Bench 2.0，我们使用了两个智能体框架（即 Terminus-2 和 Claude Code），我们还报告了在修复了某些模棱两可指令的验证版 Terminal-Bench 2.0 上的性能 [88]。
8

More information can be found in https://huggingface.co/datasets/zai-org/terminal-bench-2-verified.

> **译**：更多信息可在 https://huggingface.co/datasets/zai-org/terminal-bench-2-verified 中找到。
The CyberGym benchmark is evaluated in Claude Code 2.1.18.

> **译**：CyberGym 基准测试在 Claude Code 2.1.18 中进行评估。

From Table 7, GLM-5 achieves SOTA performance on coding benchmarks among open-source LLMs.

> **译**：从表 7 可以看出，在开源 LLM 中，GLM-5 在编码基准测试上实现了 SOTA（最先进）性能。
Compared to proprietary LLMs, GLM-5 performs better than Gemini 3 Pro on SWE-bench Verified, and also beats Gemini 3 Pro and GPT-5.2 (xhigh) on SWE-bench Multilingual.

> **译**：与闭源 LLM 相比，GLM-5 在 SWE-bench Verified 上的表现优于 Gemini 3 Pro，在 SWE-bench Multilingual 上也击败了 Gemini 3 Pro 和 GPT-5.2 (xhigh)。
On Terminal-Bench 2.0, GLM-5 achieves comparable results to Claude Opus 4.5 and even better results when fixing ambiguous instructions for this benchmark.

> **译**：在 Terminal-Bench 2.0 上，GLM-5 取得了与 Claude Opus 4.5 相当的结果，而在针对该基准修复了模棱两可的指令后，甚至取得了更好的结果。
To demonstrate the generalization of coding abilities, we evaluate on Terminal Bench 2.0 with two agent frameworks, and GLM-5 shows consistent performance across both frameworks.

> **译**：为了展示编码能力的泛化性，我们在带有两个智能体框架的 Terminal Bench 2.0 上进行了评估，GLM-5 在两个框架中均表现出了一致的性能。
On the cybersecurity coding benchmark (i.e., CyberGym), GLM-5 makes a significant improvement over GLM-4.7, second only to Claude Opus 4.5.

> **译**：在网络安全编码基准（即 CyberGym）上，GLM-5 相比 GLM-4.7 取得了显著进步，仅次于 Claude Opus 4.5。

#### 6.1.3 Evaluation of Agentic Abilities

For agentic benchmarks, we evaluate GLM-5 and frontier models on BrowseComp [50], BrowseComp-ZH [63], τ2\tau^{2}-Bench [7], MCP-Atlas [6], Tool-Decathlon [22], Vending-Bench 2 [3], and GDPval-AA [33].

> **译**：对于智能体（Agentic）基准，我们在 BrowseComp [50]、BrowseComp-ZH [63]、\(\tau^{2}\)-Bench [7]、MCP-Atlas [6]、Tool-Decathlon [22]、Vending-Bench 2 [3] 和 GDPval-AA [33] 上对 GLM-5 与前沿模型进行了评估。
BrowseComp measures how language agents solve challenging problems by browsing the web, and BrowseComp-ZH mainly targets the Chinese web.

> **译**：BrowseComp 用于衡量语言智能体如何通过浏览网页来解决具有挑战性的问题，而 BrowseComp-ZH 主要面向中文网络。
We use a discard-all strategy as context management for BrowseComp, which is the same as DeepSeek-V3.2, and Kimi K2.5.

> **译**：我们在 BrowseComp 中使用全丢弃（discard-all）策略作为上下文管理，这与 DeepSeek-V3.2 和 Kimi K2.5 相同。
τ2\tau^{2}-Bench evaluates the ability of conversational agents in a dual-control environment. We add a small prompt adjustment for Retail and Telecom to avoid failures caused by premature user termination (see B.3). For Airline, we apply the domain fixes proposed in the Claude Opus 4.5 system card [1] to obtain more accurate results.

> **译**：\(\tau^{2}\)-Bench 评估了对话智能体在双控环境中的能力。我们对 Retail 和 Telecom 进行了微小的提示词调整，以避免因用户过早终止而导致的失败（见 B.3）。对于 Airline，我们应用了 Claude Opus 4.5 系统卡片 [1] 中提出的领域修复方案，以获得更准确的结果。
MCP-Atlas is a real-world tool-use benchmark that assesses how LLMs perform in multi-step workflows, given Model Context Protocol (MCP) servers. For fair comparison, we re-evaluate all models on the 500-task public set and extend the timeout from 4 minutes to 10 minutes per task to avoid task failures due to deployment conditions. We use Gemini 3 Pro as the judge model for MCP-Atlas.

> **译**：MCP-Atlas 是一个真实的工具调用基准，用于评估 LLM 在给定模型上下文协议（MCP）服务器的多步工作流中的表现。为了公平比较，我们在 500 个任务的公共集上重新评估了所有模型，并将每个任务的超时时间从 4 分钟延长到 10 分钟，以避免因部署条件导致任务失败。我们使用 Gemini 3 Pro 作为 MCP-Atlas 的评判模型。
Tool-Decathlon is also a tool-use benchmark but targets real-world, long-horizon tasks.

> **译**：Tool-Decathlon 也是一个工具调用基准，但主要针对真实世界的长视野（long-horizon）任务。
Vending-Bench 2 measures the agentic ability of LLMs in a business scenario over long-time horizons within a simulated environment, which adds more real-world factors to the predecessor Vending-Bench.

> **译**：Vending-Bench 2 在模拟环境中衡量了 LLM 在商业场景下长视野中的智能体能力，这为前代 Vending-Bench 增加了更多的现实世界因素。
GDPval focuses on how AI agents perform on economically valuable tasks.

> **译**：GDPval 专注于 AI 智能体在具有经济价值的任务上的表现。

From Table 7, GLM-5 improves significantly over agentic benchmarks compared to GLM-4.7.

> **译**：从表 7 可以看出，与 GLM-4.7 相比，GLM-5 在智能体基准测试上有显著提升。
On BrowseComp, GLM-5 achieves SOTA performance among the frontier LLMs in both with and without context management.

> **译**：在 BrowseComp 上，无论是否采用上下文管理，GLM-5 在前沿 LLM 中均达到了 SOTA 性能。
On BrowseComp-ZH, GLM-5 also beats Claude Opus 4.5 and Gemini 3 Pro.

> **译**：在 BrowseComp-ZH 上，GLM-5 同样击败了 Claude Opus 4.5 和 Gemini 3 Pro。
For the three tool-use agentic tasks (i.e, τ2\tau^{2}-Bench, MCP-Atlas, and Tool-Decathlon), GLM-5 achieves comparable performance to Claude Opus 4.5, which shows the strong tool-use abilities of GLM-5.

> **译**：对于三个工具调用智能体任务（即 \(\tau^{2}\)-Bench、MCP-Atlas 和 Tool-Decathlon），GLM-5 取得了与 Claude Opus 4.5 相当的性能，这展示了 GLM-5 强大的工具调用能力。
The performance of GLM-5 on Vending-Bench 2 (i.e., $4,432) further demonstrates the long-horizon ability of the business task.

> **译**：GLM-5 在 Vending-Bench 2 上的表现（即 4,432 美元）进一步证明了其在商业任务上的长视野能力。
In economic scenarios, GLM-5 performs better than Claude Opus 4.5 on GDPval-AA, second only to GPT-5.2 (xhigh).

> **译**：在经济场景中，GLM-5 在 GDPval-AA 上的表现优于 Claude Opus 4.5，仅次于 GPT-5.2 (xhigh)。

### 6.2 Evaluation of Real-world Agentic Engineering Experience

Real-world experience matters more than leaderboards. We upgraded our internal CC-Bench to CC-Bench-V2 to evaluate whether the model can correctly complete end-to-end tasks in realistic agentic engineering environments across frontend, backend, and long-horizon tasks. CC-Bench-V2 removes human labeling entirely and is fully automated via Claude Code and other agent harnesses with unit tests and Agent-as-a-Judge techniques.

> **译**：真实世界的经验比排行榜更为重要。我们将内部的 CC-Bench 升级为 CC-Bench-V2，以评估模型是否能够在涵盖前端、后端和长程任务的真实智能体工程环境中正确完成端到端任务。CC-Bench-V2 完全摒弃了人工标注，通过 Claude Code 和其他智能体框架结合单元测试与 Agent-as-a-Judge（智能体作为评判者）技术实现了完全自动化。

Frontend. We use a pipeline to first build the frontend projects generated by the agent and check for any syntax, dependency, and compatibility errors. Then we use Agent-as-a-Judge to validate end-to-end correctness by simulating user interactions via a GUI agent equipped with Playwright and bash tools.

> **译**：前端。我们通过一个流水线首先构建智能体生成的前端项目，并检查是否存在任何语法、依赖和兼容性错误。随后，我们利用 Agent-as-a-Judge，通过配备 Playwright 和 bash 工具的 GUI 智能体模拟用户交互，来验证端到端的正确性。

Backend. Tasks are drawn from real-world open-source projects in C++, Rust, Go, Java, TypeScript, and Python, spanning feature implementation, bug fixes, regression repair, and performance optimization. Every change must pass the full unit tests within realistic engineering constraints.

> **译**：后端。任务取自 C++、Rust、Go、Java、TypeScript 和 Python 领域的真实开源项目，涵盖功能实现、bug 修复、回归修复和性能优化。每个修改都必须在真实的工程约束下通过全部单元测试。

Long-horizon. We first evaluate the model’s information-seeking ability on large codebases, a prerequisite for locating the right files and understanding project context as a human developer would. We then assess end-to-end correctness through multi-step chained tasks constructed by mining merged Pull Requests with extensive commit histories and clustering their commits into coherent task chains. The agent executes these chains sequentially, testing its ability to maintain context and resolve dependencies between stages. Evaluation combines unit tests with Agent-as-a-Judge to verify both functional correctness and semantic adherence.

> **译**：长程任务。我们首先评估模型在大型代码库上的信息搜寻能力——这是像人类开发者一样定位正确文件并理解项目上下文的前置条件。接着，我们通过多步骤链式任务评估端到端正确性，这些任务是通过挖掘带有丰富提交历史的已合并 Pull Request（PR）并将其提交聚类成连贯的任务链构建而成的。智能体按顺序执行这些链条，从而测试其在各阶段之间保持上下文和解决依赖关系的能力。评估将单元测试与 Agent-as-a-Judge 相结合，以验证功能正确性与语义遵从性。

Table 8: CC-Bench-V2 evaluation results across frontend, backend, and long-horizon tasks. BSR: Build Success Rate; ISR: Instance Success Rate; CSR: Check-item Success Rate.

> **译**：表 8：CC-Bench-V2 在前端、后端和长程任务上的评估结果。BSR：构建成功率（Build Success Rate）；ISR：实例成功率（Instance Success Rate）；CSR：检查项成功率（Check-item Success Rate）。

Category
Task
Metric
GLM-5
GLM-4.7
Claude Opus 4.5

Frontend
HTML
ISR
38.9
35.4
52.2

CSR
76.3
64.9
82.2

React
ISR
34.6
17.2
39.7

CSR
71.0
49.4
70.7

Vue
ISR
32.7
24.5
46.9

CSR
77.1
53.8
74.3

Build
React
BSR
100
65.0
95.0

Vue
BSR
100
70.0
100

Svelte
BSR
100
60.0
90.0

Next.js
BSR
95.0
70.0
80.0

Backend
Engineering
Pass@1
25.8
19.6
26.9

Long-horizon
Repo Exploration

> **译**：代码库探索
Pass@1
65.6
47.8
64.5

Chained Tasks

> **译**：链式任务
Pass@1
52.3
43.0
61.6

#### 6.2.1 Frontend Evaluation – Agent-as-a-Judge

We develop a comprehensive automated evaluation benchmark specifically designed for frontend development scenarios. This benchmark covers a diverse range of applications that developers routinely build, including landing pages, management dashboards, data visualization, graphics and animations, online productivity tools, interactive games, and form-driven workflows, across mainstream technology stacks including HTML, React, Vue, Svelte, and Next.js.

> **译**：我们专门针对前端开发场景开发了一个全面且自动化的评估基准。该基准涵盖了开发者日常构建的各种多样化应用，包括落地页（landing pages）、管理仪表盘、数据可视化、图形与动画、在线生产力工具、交互式游戏以及表单驱动的工作流，横跨 HTML、React、Vue、Svelte 和 Next.js 等主流技术栈。

Each test case consists of a Task containing multiple concrete and implementable specifications, paired with a Checklist where each check-item is directly derived from the corresponding specifications.

> **译**：每个测试用例均由一个包含多项具体且可实现规范的任务（Task），以及一个检查清单（Checklist）组成，其中每个检查项都直接衍生自相应的规范。
The evaluation process follows a two-stage pipeline: 1) Static Verification: We first verify whether the generated code can successfully build and run. 2) Agent-as-a-Judge: For code that executes correctly, we employ a GUI agent to simulate human testing behavior to interactively verify each check item and assign scores based on the fulfillment of requirements.

> **译**：评估过程遵循两阶段流水线：1）静态验证：我们首先验证生成代码能否成功构建并运行。2）Agent-as-a-Judge：对于正确执行的代码，我们采用 GUI 智能体模拟人类测试行为，交互式地验证每个检查项，并根据需求满足程度进行打分。
We define the following metrics: Build Success Rate (BSR) measures the ratio of projects that successfully initialize and run. Instance Success Rate (ISR) measures the ratio of projects that pass all associated specifications. Check-item Success Rate (CSR) measures the fine-grained completion rate across all check-items.

> **译**：我们定义了以下指标：构建成功率（BSR）衡量成功初始化并运行的项目比例。实例成功率（ISR）衡量通过所有相关规范的项目比例。检查项成功率（CSR）衡量所有检查项的细粒度完成率。
More details on the data distribution and the construction and validation process are in Appendix B.4.1.

> **译**：有关数据分布以及构建和验证过程的更多详细信息，请参见附录 B.4.1。

Figure 10: Agent-as-a-Judge evaluation pipeline. Each generated frontend project is first built to verify static correctness. Successfully built instances are then interactively tested by an autonomous Judge Agent, which determines the functional correctness of each check item.

> **译**：图 10：Agent-as-a-Judge 评估流水线。每个生成的前端项目首先通过构建来验证静态正确性。随后，成功构建的实例由自主评判智能体（Judge Agent）进行交互式测试，以确定每个检查项的功能正确性。

Agent-as-a-Judge.

> **译**：Agent-as-a-Judge（智能体作为评判者）。

Frontend correctness is inherently visual and interactive, i.e., bugs often surface only when a user clicks a button or resizes a window, making static analysis and fixed test suites insufficient. We therefore introduce Agent-as-a-Judge (Figure 10): each generated project is deployed in a Docker container and built to verify static correctness. Successfully built instances are then handed to an autonomous Judge Agent (Claude Code with Claude Sonnet 4.5, equipped with Playwright MCP tool) that operates in closed-loop cycles: for each check-item, the agent reads source code, interacts with the live UI (clicks, keystrokes, screenshots), inspects terminal output, and renders a pass/fail verdict.

> **译**：前端的正确性本质上是视觉和交互驱动的，即 bug 通常只有在用户点击按钮或调整窗口大小时才会显现，这使得静态分析和固定的测试套件显得捉襟见肘。因此，我们引入了 Agent-as-a-Judge（图 10）：每个生成的项目都被部署在 Docker 容器中并进行构建以验证静态 correctness（正确性）。成功构建的实例随后被交由一个自主评判智能体（配备 Playwright MCP 工具的 Claude Code 结合 Claude Sonnet 4.5）在闭环周期中运行：对于每个检查项，智能体读取源代码、与实时 UI 进行交互（点击、按键、截图）、检查终端输出，并给出通过/失败的判定。

To validate reliability, we compare Agent-as-a-Judge verdicts against independent human expert judgments along two dimensions. For point-wise consistency, we sampled 130 check-items, had human experts score each independently, and compared against the agent’s verdicts: the two agree on 94% of items, with disagreements concentrated on subjective visual-quality criteria rather than functional specifications. For ranking consistency, we evaluated 8 frontier models (Claude Sonnet 4.5, Claude Opus 4.5, Gemini 3 Pro, GLM-4.7, DeepSeek-V3.2, etc.) using both the automated framework and human experts. The resulting model rankings achieve a Spearman correlation of 85.7%, indicating a strong positive correlation.

> **译**：为了验证可靠性，我们从两个维度将 Agent-as-a-Judge 的判定结果与独立人类专家的判断进行了对比。在点对点一致性方面，我们抽样了 130 个检查项，由人类专家独立打分，并与智能体的判定进行对比：两者在 94% 的项目上达成一致，分歧集中在主观的视觉质量标准而非功能规范上。在排序一致性方面，我们利用自动化框架和人类专家评估了 8 款前沿模型（Claude Sonnet 4.5、Claude Opus 4.5、Gemini 3 Pro、GLM-4.7、DeepSeek-V3.2 等）。所得模型排名的 Spearman 相关系数达到 85.7%，表明两者具有很强的正相关性。

As shown in Table 8, GLM-5 achieves 98.0% BSR and is competitive with Claude Opus 4.5 in CSR, yet a notable ISR gap persists in all three stacks, indicating that GLM-5 meets most individual requirements but still falls short of Claude Opus 4.5 in completing an entire task end-to-end.

> **译**：如表 8 所示，GLM-5 的 BSR 达到了 98.0%，在 CSR 上与 Claude Opus 4.5 不相上下，但在所有三个技术栈中，显著的 ISR 差距依然存在，这表明 GLM-5 满足了绝大多数单个需求，但在端到端完成整个任务方面仍逊于 Claude Opus 4.5。

#### 6.2.2 Backend Evaluation

Backend evaluation measures whether a coding agent can make correct, test-passing modifications to real-world server-side codebases under realistic engineering constraints. We curate 85 tasks spanning six languages (Python, Go, C++, Rust, Java, and TypeScript) covering domains such as search engines, database engines, web frameworks, AI inference services, knowledge management systems, and standalone algorithmic and systems-programming challenges. Task types include feature implementation, bug fixing, regression repair, and performance optimization, reflecting the diversity of day-to-day backend development.

> **译**：后端评估用于衡量编码智能体是否能够在真实的工程约束下，对真实的服务器端代码库做出正确且能通过测试的修改。我们精选了 85 个任务，跨越六种语言（Python、Go、C++、Rust、Java 和 TypeScript），涵盖搜索引擎、数据库引擎、Web 框架、AI 推理服务、知识管理系统以及独立的算法与系统编程挑战等领域。任务类型包括功能实现、bug 修复、回归修复和性能优化，反映了日常后端开发的多元化。

To enable fully automated evaluation, each task is equipped with human-crafted unit tests (5–10 per task) that verify both functional correctness and edge-case handling. Tasks are packaged in a terminal-bench style: each runs inside a Docker container initialized from the project’s actual build environment, and the agent receives a natural-language problem statement describing the required change. We report Pass@1, where a task is considered solved only if all its associated unit tests pass. The strict all-or-nothing criterion makes this benchmark particularly challenging: GLM-5 and Claude Opus 4.5 perform comparably (Table 8), both significantly ahead of GLM-4.7.

> **译**：为了实现完全自动化评估，每个任务都配备了人工编写的单元测试（每个任务 5-10 个），用于验证功能正确性和边界情况处理。任务以 terminal-bench 风格打包：每个任务都在从项目实际构建环境中初始化的 Docker 容器内运行，智能体接收描述所需修改的自然语言问题陈述。我们报告 Pass@1，只有当所有关联单元测试全部通过时，任务才被视为成功解决。这种严格的“全有或全无”标准使得该基准极具挑战性：GLM-5 和 Claude Opus 4.5 表现相当（表 8），两者均显著领先于 GLM-4.7。

#### 6.2.3 Long-horizon Evaluation

Long-horizon evaluation targets the capabilities that distinguish production-grade agentic engineering from single-turn vibe coding: navigating massive codebases and executing multi-step development where each action reshapes the context for subsequent ones. We decompose this into two complementary tasks.

> **译**：长程评估旨在测试那些将生产级智能体工程与单轮“氛围编程（vibe coding）”区分开来的能力：导航庞大的代码库以及执行多步骤开发，其中每个后续操作都会重塑后续步骤的上下文。我们将此分解为两个互补的任务。

Large Repo Exploration. A prerequisite for any non-trivial coding task is the ability to locate the right source files in a large, unfamiliar repository. We construct an automated benchmark over real high-star GitHub repositories containing tens of thousands of files. Each question is phrased in natural, user-facing language at the level of business semantics, strictly avoiding any mention of filenames, class names, or function names. Moreover, questions require one or two hops of logical reasoning from the user-facing description to the actual implementation—for instance, a question about misaligned lip-sync in a generated video maps to a parameter-tuning block inside a video generation backend. Target files are selected to maximize navigation difficulty: they reside at least three directory levels deep, carry opaque names that resist keyword-based search, implement unique functionality not duplicated elsewhere in the repository, and lie outside its main feature surface. We report Pass@1 averaged over three runs, where a question is considered solved if the agent successfully reads the target file during exploration. In this task, GLM-5 outperforms Claude Opus 4.5 (Table 8), both far ahead of GLM-4.7. The result suggests that effective repo exploration depends less on raw code generation ability and more on strategic search, i.e., iteratively narrowing the file space via directory-level reasoning and semantic association, where GLM-5’s training on agentic tool-use trajectories provides a clear advantage.

> **译**：大型仓库探索。任何非微不足道的主题编程任务的前提，都是在庞大、不熟悉的仓库中精确定位正确源文件的能力。我们在包含数万个文件的真实高星 GitHub 仓库上构建了一个自动化基准测试。每个问题都以业务语义级别的自然用户语言表述，严格避免提及任何文件名、类名或函数名。此外，问题要求从用户facing的描述到实际实现进行一到两跳的逻辑推理——例如，关于生成视频中唇形不同步的问题会映射到视频生成后端内部的参数调优模块。目标文件的选择旨在最大化导航难度：它们驻留在至少三个目录深度之下、带有抗拒基于关键词搜索的不透明名称、实现其他地方没有重复的独特功能，并且位于其主要功能面之外。我们报告了三次运行平均的 Pass@1，如果智能体在探索过程中成功读取了目标文件，则认为该问题被解决。在这项任务中，GLM-5 的表现优于 Claude Opus 4.5（表 8），两者都远超 GLM-4.7。这一结果表明，有效的仓库探索较少依赖于原始的代码生成能力，而更多地依赖于战略搜索，即通过目录级推理和语义关联迭代缩小文件空间，其中 GLM-5 对智能体工具使用轨迹的训练提供了明显的优势。

Multi-step Chained Tasks. Mainstream coding benchmarks such as SWE-bench reduce evaluation to single-commit, isolated edits, and therefore cannot assess an agent’s ability to perform incremental development where each step alters the codebase state for subsequent steps. To address this, we construct a long-horizon benchmark by mining merged Pull Requests from high-quality repositories and assembling task chains via the following pipeline:

> **译**：多步链式任务。SWE-bench 等主流编码基准将评估简化为单次提交、孤立的编辑，因此无法评估智能体执行增量开发的能力，其中每步都会改变代码库状态以供后续步骤使用。为了解决这个问题，我们通过挖掘高质量仓库中已合并的 Pull Requests，并通过以下流水线组装任务链，构建了一个长视野（long-horizon）基准：

- 1.

PR Filtering. Retain only merged PRs that include tests, contain 3–15 commits, and follow a linear (non-merge) history.

> **译**：PR 过滤。仅保留包含测试、包含 3–15 个提交并遵循线性（非合并）历史记录的已合并 PR。

- 2.

Semantic Grouping. An LLM scores pairwise semantic relatedness between adjacent commits; dynamic programming finds the optimal partition into coherent task groups that maximize intra-group coherence while preserving commit order.

> **译**：语义分组。LLM 对相邻提交之间的成对语义相关性进行评分；动态规划找到划分为连贯任务组的最佳分区，在保持提交顺序的同时最大化组内连贯性。

- 3.

Patch Triage. Each task’s cumulative diff is split into three categories: golden patch (core code the agent must produce), test patch (verification tests), and auto-apply patch (configuration and fixtures applied automatically).

> **译**：补丁分类。每个任务的累积 diff 分为三类：黄金补丁（智能体必须生成的核心代码）、测试补丁（验证测试）和自动应用补丁（自动应用的配置和夹具）。

- 4.

Problem Statement Generation. An LLM generates a natural-language problem statement for each task from its patch and commit messages.

> **译**：问题陈述生成。LLM 根据每个任务的补丁和提交信息为其生成自然语言的问题陈述。

- 5.

Task Classification. Tasks are automatically classified (feature / bug-fix / refactor / test / config) and evaluated along three axes: error elimination, critical-path accuracy, and test passage.

> **译**：任务分类。任务被自动分类（功能/错误修复/重构/测试/配置），并沿三个轴进行评估：错误消除、关键路径准确性和测试通过率。

- 6.

Environment Validation. Docker environments are constructed, and golden patches are applied to verify zero regression across the entire chain.

> **译**：环境验证。构建 Docker 环境，并应用黄金补丁以验证整个链条的零回归。

Given a chain of KK tasks, the agent starts from the base commit and works sequentially: after completing task kk, its changes are committed, and the auto-apply patch for task k+1k{+}1 is applied, so the codebase state evolves cumulatively. Evaluation checks each commit in turn and cumulatively applies test patches from tasks 11 through kk before running the full test suite, catching both failures on the current task and regressions on earlier ones. We report Pass@1 on individual tasks. This chained and state-recursive design directly evaluates the long-range context tracking, planning, and incremental development abilities that single-commit benchmarks leave untested. As Table 8 shows, GLM-5 improves substantially over GLM-4.7, but a significant gap to Claude Opus 4.5 remains. This is because errors are compounded across the chain: a suboptimal edit in one task can silently break tests in subsequent tasks. Narrowing this gap will require advances in long-context consistency and long-horizon self-correction, both active areas of our ongoing research.

> **译**：给定一个包含 K 个任务的链，智能体从基础提交开始并按顺序工作：在完成任务 k 后，其更改被提交，并应用任务 k+1 的自动应用补丁，因此代码库状态累积演变。评估依次检查每个提交，并在运行完整测试套件之前累积应用来自任务 1 到 k 的测试补丁，从而捕获当前任务的失败和早期任务的回归。我们报告了单个任务上的 Pass@1。这种链式和状态递归设计直接评估了单次提交基准未加测试的长上下文跟踪、规划和增量开发能力。如表 8 所示，GLM-5 比 GLM-4.7 有了实质性的改进，但与 Claude Opus 4.5 之间仍然存在显著差距。这是因为错误在整个链条中复合：一个任务中的次优编辑可能会静默破坏后续任务中的测试。缩小这一差距需要提高长上下文一致性和长视野自我纠正能力，这两者都是我们正在进行的研究的活跃领域。

#### 6.2.4 Evaluation on evolving SWE tasks

We evaluate on SWE-rebench [4] because SWE-bench Verified is a static, public, human-validated test set and released for more than 2 years. In contrast, SWE-rebench is built on an automated pipeline that continuously mines fresh, real GitHub issue-fixing tasks, enabling decontaminated, time-robust evaluation that better measures generalization to new software engineering problems rather than performance on a static benchmark. Table 9 shows the official performance of GLM-5 on SWE-rebench and we observe that GLM-5 can effectively generalize to new SWE problems.

> **译**：我们在 SWE-rebench [4] 上进行评估，因为 SWE-bench Verified 是一个静态的、公开的、经人工验证的测试集，并且发布已超过 2 年。相比之下，SWE-rebench 建立在自动化流水线上，该流水线持续挖掘新鲜的、真实的 GitHub 问题修复任务，从而实现去污染、时间稳健的评估，能够更好地衡量对新软件工程问题的泛化能力，而不是在静态基准上的性能。表 9 显示了 GLM-5 在 SWE-rebench 上的官方性能，我们观察到 GLM-5 可以有效地泛化到新的 SWE 问题。

Table 9: Performance on SWE-rebench, January 2026.

> **译**：表 9：SWE-rebench 上的性能，2026 年 1 月。

Model
Resolved Rate (%)

> **译**：解决率 (%)
Resolved Rate SEM (±\pm, %)

> **译**：解决率 SEM (±, %)
Pass@5 (%)

Claude Opus 4.6
52.9%
1.06%
70.8%

GPT-5.2 (xhigh)
51.7%
1.21%
58.3%

Claude Sonnet 4.5

> **译**：Claude Sonnet 4.5
47.1%
1.69%
60.4%

Gemini 3 Pro
46.7%
2.04%
58.3%

Claude Opus 4.5
43.8%
0.93%
58.3%

GLM-5
42.1%
1.21%
50.0%

GLM-4.7
41.3%
2.12%
56.3%

Kimi K2.5
37.9%
1.21%
50.0%

### 6.3 Evaluation of Real-world General Abilities

Figure 11: Performance comparison between GLM-4.7 and GLM-5 across five real-world general ability domains.

> **译**：图 11：GLM-4.7 与 GLM-5 在五个现实世界通用能力域上的性能对比。

While standardized academic benchmarks provide useful signals, they do not fully capture how models are used in practice. To recognize this gap, we evaluate GLM-5 on a set of real-world general abilities derived from high-frequency user interaction patterns observed in deployment settings. These abilities include machine translation, multilingual dialogue, instruction following, world knowledge, and tool-calling.

> **译**：虽然标准化的学术基准提供了有用的信号，但它们并没有完全捕捉到模型在实际中的使用方式。为了认识到这一差距，我们将 GLM-5 在一组衍生自部署环境中观察到的高频用户交互模式的现实世界通用能力上进行评估。这些能力包括机器翻译、多语言对话、指令遵循、世界知识和工具调用。

Unlike traditional benchmark-centric evaluation, our goal is to measure improvements that directly translate into user-perceived quality gains. For each capability, we adopt a combination of internal human evaluation, internal automated evaluation, external human assessment, and external automated benchmarks, ensuring both diagnostic granularity and cross-model comparability. When using external benchmarks, we prioritize datasets that reflect realistic interaction patterns rather than narrowly constructed test distributions.

> **译**：与传统的以基准为中心的评估不同，我们的目标是衡量直接转化为用户感知的质量收益的改进。对于每个能力，我们采用内部人工评估、内部自动化评估、外部人工评估和外部自动化基准的组合，确保诊断粒度和跨模型可比性。在使用外部基准时，我们优先考虑反映现实交互模式的数据集，而不是狭隘构建的测试分布。

Figure 11 presents the comparative results between GLM-5 and GLM-4.7 across five real-world capability domains. Across all evaluated dimensions, GLM-5 shows consistent improvements in machine translation, multilingual dialogue, instruction following, world knowledge, and tool-calling.

> **译**：图 11 展示了 GLM-5 与 GLM-4.7 在五个真实世界能力域上的对比结果。在所有评估的维度上，GLM-5 在机器翻译、多语言对话、指令遵循、世界知识和工具调用方面均表现出持续的改进。

Detailed evaluation protocols and dataset descriptions for each ability are provided as follows.

> **译**：每项能力的详细评估协议和数据集描述如下。

#### 6.3.1 Machine Translation

ZMultiTransBench.

> **译**：ZMultiTransBench。

This internal dataset comprises 1,220 samples sourced from self-collected high-frequency translation scenarios, covering seven language pairs: Zh to Es (300300), Ru (250250), Fr (220220), Ko (200200), Ja (150150), Ar (5050), and De (5050). All samples were curated, translated, and independently verified by graduate students with formal training in translation studies. The dataset emphasizes naturally occurring usage contexts rather than artificially constructed test cases. Evaluation is conducted using pairwise comparison against a fixed baseline response. Judgments are provided by an automated evaluator based on GPT-4.1, which assesses semantic fidelity, fluency, and overall translation quality.

> **译**：这个内部数据集包含 1,220 个样本，来源于自主收集的高频翻译场景，涵盖七个语言对：中译西 (300)、俄 (250)、法 (220)、韩 (200)、日 (150)、阿 (50) 和德 (50)。所有样本均由受过翻译学专业训练的研究生策划、翻译并独立验证。该数据集强调自然发生的用法上下文，而不是人工构建的测试用例。评估采用与固定基线响应的成对比较进行。判断由基于 GPT-4.1 的自动化评估器提供，它评估语义保真度、流利度和整体翻译质量。

MENT-SNS.

To further evaluate robustness in linguistically challenging contexts, we adopt source sentences from MENT [46], comprising 753753 English–Chinese sentence pairs across four domains: Social Network Services (SNS), Cross-Culture, Poetry, and Literature.

> **译**：为了进一步评估在语言学挑战性上下文中的稳健性，我们采用了来自 MENT [46] 的源句子，包含跨四个领域的 753 个英中句子对：社交网络服务 (SNS)、跨文化、诗歌和文学。
These domains are selected to stress-test translation under complex linguistic phenomena, including slang, homophonic wordplay, idiomatic expressions, historical references, and metaphorical language. Similar to ZMultiTransBench, all samples were curated and verified by professionally trained graduate students.

> **译**：选择这些域是为了在复杂的语言学现象下压力测试翻译，包括俚语、谐音双关语、习惯用语、历史典故和隐喻语言。与 ZMultiTransBench 类似，所有样本均由专业训练的研究生策划和验证。
Evaluation follows the same pairwise comparison protocol against a baseline response, with GPT-4.1 serving as the automated judge model.

> **译**：评估采用与基线响应进行成对比较（pairwise comparison）的相同协议，并以 GPT-4.1 作为自动化评测模型。

#### 6.3.2 Multi-lingual Dialogue

LMArena.

We report Elo ratings from the LMArena99

> **译**：我们报告了来自 LMArena99 的 Elo 评分
9

https://arena.ai/leaderboard/text

> **译**：https://arena.ai/leaderboard/text
, which are derived from large-scale, community-submitted pairwise comparisons. These ratings reflect relative model preference in open-ended dialogue settings and provide an external signal of conversational performance.

> **译**：这些评分源自大规模、由社区提交的成对比较。这些评分反映了模型在开放式对话场景中的相对偏好，并为对话性能提供了外部信号。

ZMultiDialBench.

> **译**：ZMultiDialBench。

In addition to the public leaderboard, we also conduct human evaluation on ZMultiDialBench, an internal multilingual dialogue benchmark. The dataset consists of 141 curated instances spanning diverse dialogue categories. Samples were collected from high-quality conversational data contributed by native-speaking annotators across multiple countries, as well as from challenging failure cases reported by online users.

> **译**：除了公开排行榜外，我们还在 ZMultiDialBench（一个内部的多语言对话基准）上进行了人工评估。该数据集包含 141 个精选实例，跨越多样化的对话类别。样本收集自多国母语注释者贡献的高质量对话数据，以及线上用户报告的具有挑战性的失败案例。
Human annotators assigned pointwise scores on a 1–10 scale to anonymized model responses according to category-specific, standardized evaluation criteria.

> **译**：人工注释者根据类别特定的标准化评估标准，对匿名化模型响应进行 1 到 10 分的逐点打分。

#### 6.3.3 Instruction Following

IF-Badcase.

IF-Badcase is an internal benchmark constructed from instruction-following failure cases reported by real users in production settings. The dataset is designed to evaluate strict adherence to realistic, multi-constraint instructions, emphasizing procedural accuracy, logical consistency, and rigid formatting requirements.

> **译**：IF-Badcase 是一个内部基准，由生产环境中真实用户报告的指令遵循失败案例构建而成。该数据集旨在评估对现实多约束指令的严格遵循，强调程序准确性、逻辑一致性和严格的格式要求。
Evaluation is conducted using a detailed checklist-based protocol that verifies compliance with explicit constraints, including ordered steps, rule-based conditions, and structural specifications. All samples were annotated, reviewed, and iteratively filtered by human experts, resulting in a curated set of 450 test instances.

> **译**：评估采用基于详细检查清单（checklist）的协议，以验证对显式约束的遵守情况，包括有序步骤、基于规则的条件和结构规范。所有样本均经过人工专家的注释、复查和迭代过滤，最终形成一个包含 450 个测试实例的精选集。

IF-Bench [36].

IF-Bench evaluates LLMs on their ability to adhere to complex, objective constraints, such as specific formatting rules, length limits, and content restrictions. It provides a quantitative measure of precise instruction-following capabilities, focusing on verifiable compliance rather than open-ended generation quality.

> **译**：IF-Bench 评估大语言模型遵循复杂、客观约束的能力，例如特定的格式规则、长度限制和内容限制。它提供了对精确指令遵循能力的定量测量，侧重于可验证的合规性而非开放式生成质量。

MultiChallenge [41].

> **译**：MultiChallenge [41]。

MultiChallenge examines LLMs via realistic, multi-turn conversational scenarios. It targets complex interactions requiring accurate instruction-following, context allocation, and in-context reasoning.

> **译**：MultiChallenge 通过现实的多轮对话场景检验大语言模型。它针对需要准确指令遵循、上下文分配和上下文推理的复杂交互。

#### 6.3.4 World Knowledge

SimpleQA [49].

SimpleQA measures short-form factuality using challenging questions with single, indisputable answers. It evaluates a model’s calibration by classifying responses as correct, incorrect, or not attempted, prioritizing accuracy over generation length.

> **译**：SimpleQA 使用具有单一、无可争辩答案的挑战性问题来衡量短式事实性。它通过将响应分类为正确、错误或未尝试来评估模型的校准情况，将准确性置于生成长度之上。

Chinese SimpleQA [16].

> **译**：中文 SimpleQA [16]。

Adapting the SimpleQA methodology to the Chinese context, this benchmark evaluates factuality across six major domains and 99 subtopics. It utilizes high-quality, static, short-answer questions designed for reliable, automated grading to assess the knowledge accuracy of LLMs.

> **译**：该基准将 SimpleQA 方法论适配到中文语境中，评估六大领域和 99 个子主题的事实性。它利用设计用于可靠、自动化评分的高质量、静态、简答题，来评估大语言模型的知识准确性。

#### 6.3.5 Tool Calling

ToolCall-Badcase.

> **译**：ToolCall-Badcase。

ToolCall-Badcase is an internal benchmark derived from failure cases in tool invocation scenarios reported by users in production environments. Each instance is associated with a verifiable ground-truth tool call, enabling objective evaluation of both tool selection and argument correctness.

> **译**：ToolCall-Badcase 是一个内部基准，源自生产环境中用户报告的工具调用场景失败案例。每个实例都与可验证的基准真值工具调用相关联，从而能够对工具选择和参数正确性进行客观评估。
Evaluation assesses whether the model (1) invokes the correct tool and (2) provides correctly structured and semantically accurate arguments.

> **译**：评估内容包括模型是否（1）调用了正确的工具，以及（2）提供了结构正确且语义准确的参数。
All samples underwent multiple rounds of review, rewriting, and validation to remove ambiguity and ensure evaluability. The resulting dataset consists of 200 curated test cases that reflect realistic tool-calling abilities.

> **译**：所有样本都经历了多轮复查、重写和验证，以消除歧义并确保可评估性。最终的数据集由 200 个精选测试用例组成，反映了现实的工具调用能力。

## 7 Conclusion

In this report, we have introduced GLM-5, a next-generation foundation model that fundamentally bridges the gap between high-performance reasoning and extreme computational efficiency. By transitioning from the paradigm of “vibe coding” to true “agentic engineering”, GLM-5 demonstrates that open-weight models can now rival the capabilities of top-tier proprietary systems in complex, real-world workflows.

> **译**：在本报告中，我们推出了 GLM-5，这是一款从根本上弥合高性能推理与极致计算效率之间鸿沟的下一代基础模型。通过从“氛围编程”（vibe coding）范式向真正的“智能体工程”（agentic engineering）转变，GLM-5 证明了开源权重模型现在可以在复杂的真实世界工作流中与顶级专有系统相媲美。
GLM-5 represents a paradigm shift in practical AI utility. By open-sourcing the model, we aim to empower the community to move beyond static benchmarks and explore the frontiers of efficient, agentic general intelligence, fostering a new era where AI agents autonomously plan, implement, and iterate on complex tasks.

> **译**：GLM-5 代表了实用 AI 效用的一场范式转移。通过开源该模型，我们旨在赋能社区超越静态基准，探索高效、具身智能体的边界，开启一个 AI 智能体自主规划、实现和迭代复杂任务的新时代。

## 8 Easter Eggs

The “Pony Alpha” experiment was indeed a pivotal moment for us. It was a bold decision to release GLM-5 anonymously on OpenRouter, but the results have been incredibly validating. By stripping away our brand name, we allowed the model’s intrinsic capabilities to speak for themselves, ensuring the feedback we received was pure and unbiased.

> **译**：“Pony Alpha”实验对我们来说确实是一个关键时刻。在 OpenRouter 上匿名发布 GLM-5 是一个很大胆的决定，但结果极其具有验证性。通过剥离我们的品牌名称，我们让模型的内在能力不言自明，从而确保我们收到的反馈是纯粹且无偏见的。
Here is a brief summary:

> **译**：以下是简要总结：

Within days, Pony Alpha became a sensation. Developers in the OpenRouter community began to notice its exceptional performance, particularly in complex coding tasks, agentic workflows, and roleplay scenarios.

> **译**：几天之内，Pony Alpha 就引起了轰动。OpenRouter 社区的开发者们开始注意到其卓越的性能，特别是在复杂的代码编写任务、智能体工作流和角色扮演场景中。

Speculation was rampant, with many users guessing it was a leaked update from labs like Anthropic (Claude Sonnet 5), a secret Grok release, or DeepSeek V4. A preliminary statistic shows that 25% of the users guessed it was Claude Sonnet 5, 20% DeepSeek, 10% Grok, and the rest GLM-5.

> **译**：猜测满天飞，许多用户猜测它是来自 Anthropic（Claude Sonnet 5）等实验室的泄露更新、某个秘密的 Grok 版本，或者是 DeepSeek V4。初步统计显示，25% 的用户猜测它是 Claude Sonnet 5，20% 猜测是 DeepSeek，10% 猜测是 Grok，其余猜测是 GLM-5。

The eventual confirmation that it was indeed our GLM-5 was a profound moment for us, effectively silencing doubts about whether Chinese LLMs could compete at the frontier level.

> **译**：最终确认它确实是我们的 GLM-5，对我们来说是一个深刻的时刻，它有效地平息了关于中国大语言模型是否能在前沿水平上竞争的疑虑。

The success of Pony Alpha (GLM-5) is not just about raw benchmarks; it signifies a shift in our focus towards engineering-level reliability.

> **译**：Pony Alpha（GLM-5）的成功不仅仅关乎原始基准；它标志着我们将重心转移到了工程级的可靠性上。

This anonymous release allowed us to transcend geopolitical biases. The community embraced the model because it worked.

> **译**：这次匿名发布让我们超越了地缘政治偏见。社区接受这个模型是因为它确实好用。

While we celebrate this success, we must remain pragmatic. The gap between open-weight models and the absolute proprietary frontier is narrowing, but the race is far from over. Our focus remains steadfast on pushing the boundaries of what is possible with scalable, efficient, and intelligent systems.

> **译**：在庆祝这一成功的同时，我们必须保持务实。开源权重模型与绝对专有前沿之间的差距正在缩小，但竞赛远未结束。我们的核心任务依然坚定不移，那就是不断突破可扩展、高效且智能系统的可能边界。

## 9 Contribution

Contributors’ names are listed in alphabetical order by first name.

> **译**：贡献者名单按名（First Name）的字母顺序排列。

Core Contributors

> **译**：核心贡献者

Chendi Ge, Chengxing Xie, Cunxiang Wang, Gengzheng Pan, Hao Zeng, Haoke Zhang, Haoran Wang, Huilong Chen, Jiajie Zhang, Jian Jiao, Jiaqi Guo, Jingsen Wang, Jingzhao Du, Jinzhu Wu, Kedong Wang, Lei Li, Lin Fan, Lucen Zhong, Mingdao Liu, Mingming Zhao, Pengfan Du, Qian Dong, Rui Lu, Shuang Li (

> **译**：Chendi Ge、Chengxing Xie、Cunxiang Wang、Gengzheng Pan、Hao Zeng、Haoke Zhang、Haoran Wang、Huilong Chen、Jiajie Zhang、Jian Jiao、Jiaqi Guo、Jingsen Wang、Jingzhao Du、Jinzhu Wu、Kedong Wang、Lei Li、Lin Fan、Lucen Zhong、Mingdao Liu、Mingming Zhao、Pengfan Du、Qian Dong、Rui Lu、Shuang Li（

李爽), Shulin Cao, Song Liu, Ting Jiang, Xiaodong Chen, Xiaohan Zhang, Xuancheng Huang, Xuezhen Dong, Yabo Xu, Yao Wei, Yifan An, Yilin Niu, Yitong Zhu, Yuanhao Wen, Yukuo Cen, Yushi Bai, Zhongpei Qiao, Zihan Wang, Zikang Wang, Zilin Zhu, Ziqiang Liu, Zixuan Li

> **译**：李爽）、Shulin Cao、Song Liu、Ting Jiang、Xiaodong Chen、Xiaohan Zhang、Xuancheng Huang、Xuezhen Dong、Yabo Xu、Yao Wei、Yifan An、Yilin Niu、Yitong Zhu、Yuanhao Wen、Yukuo Cen、Yushi Bai、Zhongpei Qiao、Zihan Wang、Zikang Wang、Zilin Zhu、Ziqiang Liu、Zixuan Li

Contributors

> **译**：贡献者

Bojie Wang, Bosi Wen, Can Huang, Changpeng Cai, Chao Yu, Chen Li, Chen Li, Chenghua Huang, Chengwei Hu, Chenhui Zhang, Chenzheng Zhu, Congfeng Yin, Daoyan Lin, Dayong Yang, Di Wang, Ding Ai, Erle Zhu, Fangzhou Yi, Feiyu Chen, Guohong Wen, Hailong Sun, Haisha Zhao, Haiyi Hu, Hanchen Zhang, Hanrui Liu, Hanyu Zhang, Hao Peng, Hao Tai, Haobo Zhang, He Liu, Hongwei Wang, Hongxi Yan, Hongyu Ge, Huan Liu, Huan Liu, Huanpeng Chu, Jia’ni Zhao, Jiachen Wang, Jiajing Zhao, Jiamin Ren, Jiapeng Wang, Jiaxin Zhang, Jiayi Gui, Jiayue Zhao, Jijie Li, Jing An, Jing Li, Jingwei Yuan, Jinhua Du, Jinxin Liu, Junkai Zhi, Junwen Duan, Kaiyue Zhou, Kangjian Wei, Ke Wang, Keyun Luo, Laiqiang Zhang, Leigang Sha, Liang Xu, Lindong Wu, Lintao Ding, Lu Chen, Minghao Li, Nianyi Lin, Pan Ta, Qiang Zou, Rongjun Song, Ruiqi Yang, Shangqing Tu, Shangtong Yang, Shaoxiang Wu, Shengyan Zhang, Shijie Li, Shuang Li (

> **译**：Bojie Wang、Bosi Wen、Can Huang、Changpeng Cai、Chao Yu、Chen Li、Chen Li、Chenghua Huang、Chengwei Hu、Chenhui Zhang、Chenzheng Zhu、Congfeng Yin、Daoyan Lin、Dayong Yang、Di Wang、Ding Ai、Erle Zhu、Fangzhou Yi、Feiyu Chen、Guohong Wen、Hailong Sun、Haisha Zhao、Haiyi Hu、Hanchen Zhang、Hanrui Liu、Hanyu Zhang、Hao Peng、Hao Tai、Haobo Zhang、He Liu、Hongwei Wang、Hongxi Yan、Hongyu Ge、Huan Liu、Huan Liu、Huanpeng Chu、Jia’ni Zhao、Jiachen Wang、Jiajing Zhao、Jiamin Ren、Jiapeng Wang、Jiaxin Zhang、Jiayi Gui、Jiayue Zhao、Jijie Li、Jing An、Jing Li、Jingwei Yuan、Jinhua Du、Jinxin Liu、Junkai Zhi、Junwen Duan、Kaiyue Zhou、Kangjian Wei、Ke Wang、Keyun Luo、Laiqiang Zhang、Leigang Sha、Liang Xu、Lindong Wu、Lintao Ding、Lu Chen、Minghao Li、Nianyi Lin、Pan Ta、Qiang Zou、Rongjun Song、Ruiqi Yang、Shangqing Tu、Shangtong Yang、Shaoxiang Wu、Shengyan Zhang、Shijie Li、Shuang Li（

李泷), Shuyi Fan, Wei Qin, Wei Tian, Weining Zhang, Wenbo Yu, Wenjie Liang, Xiang Kuang, Xiangmeng Cheng, Xiangyang Li, Xiaoquan Yan, Xiaowei Hu, Xiaoying Ling, Xing Fan, Xingye Xia, Xinyuan Zhang, Xinze Zhang, Xirui Pan, Xunkai Zhang, Yandong Wu, Yanfu Li, Yidong Wang, Yifan Zhu, Yijun Tan, Yilin Zhou, Yiming Pan, Ying Zhang, Yinpei Su, Yipeng Geng, Yipeng Geng, Yong Yan, Yonglin Tan, Yuean Bi, Yuhan Shen, Yuhao Yang, Yujiang Li, Yunan Liu, Yunqing Wang, Yuntao Li, Yurong Wu, Yutao Zhang, Yuxi Duan, Yuxuan Zhang, Zezhen Liu, Zhengtao Jiang, Zhenhe Yan, Zheyu Zhang, Zhixiang Wei, Zhuo Chen, Zhuoer Feng, Zijun Yao, Ziwei Chai, Ziyuan Wang, Zuzhou Zhang

> **译**：李泷）、Shuyi Fan、Wei Qin、Wei Tian、Weining Zhang、Wenbo Yu、Wenjie Liang、Xiang Kuang、Xiangmeng Cheng、Xiangyang Li、Xiaoquan Yan、Xiaowei Hu、Xiaoying Ling、Xing Fan、Xingye Xia、Xinyuan Zhang、Xinze Zhang、Xirui Pan、Xunkai Zhang、Yandong Wu、Yanfu Li、Yidong Wang、Yifan Zhu、Yijun Tan、Yilin Zhou、Yiming Pan、Ying Zhang、Yinpei Su、Yipeng Geng、Yipeng Geng、Yong Yan、Yonglin Tan、Yuean Bi、Yuhan Shen、Yuhao Yang、Yujiang Li、Yunan Liu、Yunqing Wang、Yuntao Li、Yurong Wu、Yutao Zhang、Yuxi Duan、Yuxuan Zhang、Zezhen Liu、Zhengtao Jiang、Zhenhe Yan、Zheyu Zhang、Zhixiang Wei、Zhuo Chen、Zhuoer Feng、Zijun Yao、Ziwei Chai、Ziyuan Wang、Zuzhou Zhang

Tech Leads
Aohan Zeng, Xin Lv, Zhenyu Hou, Zhengxiao Du, Qinkai Zheng, Bin Chen, Da Yin

> **译**：Aohan Zeng、Xin Lv、Zhenyu Hou、Zhengxiao Du、Qinkai Zheng、Bin Chen、Da Yin

Advisors
Jie Tang, Yuxiao Dong, Juanzi Li, Hongning Wang, Minlie Huang, Bin Xu

> **译**：Jie Tang、Yuxiao Dong、Juanzi Li、Hongning Wang、Minlie Huang、Bin Xu

## Acknowledgement

We are grateful for all the support from our co-launch partners and community developers (Alphabetical order):

> **译**：我们对所有联合发布伙伴和社区开发者的大力支持表示感谢（按字母顺序排列）：

Open-source Communities:

> **译**：开源社区：

Hugging Face, MLX, ModelScope, SGLang, Unsloth, vLLM, xLLM

> **译**：Hugging Face、MLX、ModelScope、SGLang、Unsloth、vLLM、xLLM

Inference Providers:

> **译**：推理提供商：

Amazon Bedrock, Atlas Cloud, Baidu AI Cloud, Baseten, Cerebras, DeepInfra, Fireworks, FriendliAI, GMI Cloud, Google Cloud Vertex AI, Infinigence AI, Modal, Novita AI, Parasail, Phala, PPIO, SiliconFlow, StreamLake, Together AI, Venice, Weights & Biases

> **译**：Amazon Bedrock、Atlas Cloud、Baidu AI Cloud、Baseten、Cerebras、DeepInfra、Fireworks、FriendliAI、GMI Cloud、Google Cloud Vertex AI、Infinigence AI、Modal、Novita AI、Parasail、Phala、PPIO、SiliconFlow、StreamLake、Together AI、Venice、Weights & Biases

Applications:

> **译**：应用：

CatPaw, Cline, CodeBuddy, CodeRider, Coze, Crush, Factory AI, Kilo Code, MonkeyCode, OpenClaw, OpenCode, Qoder, Roo Code, TRAE, Verdent AI, WPS, YouWare

> **译**：CatPaw、Cline、CodeBuddy、CodeRider、Coze、Crush、Factory AI、Kilo Code、MonkeyCode、OpenClaw、OpenCode、Qoder、Roo Code、TRAE、Verdent AI、WPS、YouWare

AI Gateways:

AI Ping, EZmodel, iFlow, OpenRouter, Vercel, Yupp, ZenMux

> **译**：AI Ping、EZmodel、iFlow、OpenRouter、Vercel、Yupp、ZenMux

## References

- [1]
Anthropic (2025)

System card: claude opus 4.5.

> **译**：系统卡片：claude opus 4.5.

External Links: Link

> **译**：外部链接：链接

Cited by: §6.1.3,
§6.1.

- [2]
S. Ashkboos, A. Mohtashami, M. L. Croci, B. Li, P. Cameron, M. Jaggi, D. Alistarh, T. Hoefler, and J. Hensman (2024)

> **译**：S. Ashkboos、A. Mohtashami、M. L. Croci、B. Li、P. Cameron、M. Jaggi、D. Alistarh、T. Hoefler 和 J. Hensman（2024）

QuaRot: outlier-free 4-bit inference in rotated llms.

> **译**：QuaRot：旋转大语言模型中的无异常值 4 比特推理。

External Links: 2404.00456,

> **译**：外部链接：2404.00456，
Link

Cited by: §5.

- [3]
A. Backlund and L. Petersson (2025)

> **译**：A. Backlund 和 L. Petersson（2025）

Vending-bench: a benchmark for long-term coherence of autonomous agents.

> **译**：Vending-bench：用于评估自主智能体长期连贯性的基准。

arXiv preprint arXiv:2502.15840.

> **译**：arXiv 预印本 arXiv:2502.15840。

Cited by: §1,
§6.1.3.

- [4]
I. Badertdinov, A. Golubev, M. Nekrashevich, A. Shevtsov, S. Karasik, A. Andriushchenko, M. Trofimova, D. Litvintseva, and B. Yangel (2025)

> **译**：I. Badertdinov、A. Golubev、M. Nekrashevich、A. Shevtsov、S. Karasik、A. Andriushchenko、M. Trofimova、D. Litvintseva 和 B. Yangel（2025）

Swe-rebench: an automated pipeline for task collection and decontaminated evaluation of software engineering agents.

> **译**：Swe-rebench：用于软件工程智能体任务收集与去污染评估的自动化流水线。

arXiv preprint arXiv:2505.20411.

> **译**：arXiv 预印本 arXiv:2505.20411。

Cited by: §6.2.4.

- [5]
Y. Bai, S. Tu, J. Zhang, H. Peng, X. Wang, X. Lv, S. Cao, J. Xu, L. Hou, Y. Dong, J. Tang, and J. Li (2025)

> **译**：Y. Bai、S. Tu、J. Zhang、H. Peng、X. Wang、X. Lv、S. Cao、J. Xu、L. Hou、Y. Dong、J. Tang 和 J. Li（2025）

LongBench v2: towards deeper understanding and reasoning on realistic long-context multitasks.

> **译**：LongBench v2：迈向对现实长文本多任务的更深层次理解与推理。

In ACL’25,

pp. 3639–3664.

Cited by: §6.1.1.

- [6]
C. Bandi, B. Hertzberg, G. Boo, T. Polakam, J. Da, S. Hassaan, M. Sharma, A. Park, E. Hernandez, D. Rambado, et al. (2026)

> **译**：C. Bandi、B. Hertzberg、G. Boo、T. Polakam、J. Da、S. Hassaan、M. Sharma、A. Park、E. Hernandez、D. Rambado 等（2026）

MCP-atlas: a large-scale benchmark for tool-use competency with real mcp servers.

> **译**：MCP-atlas：一个使用真实 MCP 服务器评估工具调用能力的规模化基准。

arXiv preprint arXiv:2602.00933.

> **译**：arXiv 预印本 arXiv:2602.00933。

Cited by: §1,
§6.1.3.

- [7]
V. Barres, H. Dong, S. Ray, X. Si, and K. Narasimhan (2025)

> **译**：V. Barres, H. Dong, S. Ray, X. Si 和 K. Narasimhan (2025)

τ2\tau^{2}-Bench: evaluating conversational agents in a dual-control environment.

> **译**：\(\tau^{2}\)-Bench：在双重控制环境中评估对话智能体。

arXiv preprint arXiv:2506.07982.

> **译**：arXiv 预印本 arXiv:2506.07982。

Cited by: §1,
§6.1.3.

- [8]
G. DeepMind (2025)

Gemini 3 pro model card.

> **译**：Gemini 3 Pro 模型卡片。

External Links: Link

> **译**：外部链接：链接

Cited by: §6.1.

- [9]
DeepSeek-AI, A. Liu, A. Mei, and et al. (2025)

> **译**：DeepSeek-AI, A. Liu, A. Mei 等 (2025)

DeepSeek-v3.2: pushing the frontier of open large language models.

> **译**：DeepSeek-v3.2：推动开源大语言模型的前沿。

External Links: 2512.02556,

> **译**：外部链接：2512.02556，
Link

Cited by: §1,
§2.1.1.

- [10]
W. Du, S. Toshniwal, B. Kisacanin, S. Mahdavi, I. Moshkov, G. Armstrong, S. Ge, E. Minasyan, F. Chen, and I. Gitman (2025)

> **译**：W. Du, S. Toshniwal, B. Kisacanin, S. Mahdavi, I. Moshkov, G. Armstrong, S. Ge, E. Minasyan, F. Chen 和 I. Gitman (2025)

Nemotron-math: efficient long-context distillation of mathematical reasoning from multi-mode supervision.

> **译**：Nemotron-math：通过多模态监督高效蒸馏数学推理的长上下文方法。

arXiv preprint arXiv:2512.15489.

> **译**：arXiv 预印本 arXiv:2512.15489。

Cited by: §3.2.

- [11]
C. Gao, X. Wu, Z. Lin, D. Zhang, and S. Hu (2025)

> **译**：C. Gao, X. Wu, Z. Lin, D. Zhang 和 S. Hu (2025)

NExtLong: toward effective long-context training without long documents.

> **译**：NExtLong：在没有长文档的情况下实现高效的长上下文训练。

External Links: 2501.12766,

> **译**：外部链接：2501.12766，
Link

Cited by: §2.3.

- [12]
H. Ge, J. Feng, Q. Huang, F. Fu, X. Nie, L. Zuo, H. Lin, B. Cui, and X. Liu (2025)

> **译**：H. Ge, J. Feng, Q. Huang, F. Fu, X. Nie, L. Zuo, H. Lin, B. Cui 和 X. Liu (2025)

ByteScale: efficient scaling of llm training with a 2048k context length on more than 12,000 gpus.

> **译**：ByteScale：在超 12,000 张 GPU 上以 2048k 上下文长度高效扩展大语言模型训练。

arXiv preprint arXiv:2502.21231.

> **译**：arXiv 预印本 arXiv:2502.21231。

Cited by: §2.4.2.

- [13]
F. Gloeckle, B. Y. Idrissi, B. Rozière, D. Lopez-Paz, and G. Synnaeve (2024)

> **译**：F. Gloeckle, B. Y. Idrissi, B. Rozière, D. Lopez-Paz 和 G. Synnaeve (2024)

Better & faster large language models via multi-token prediction.

> **译**：通过多词元预测实现更好、更快的大语言模型。

arXiv preprint arXiv:2404.19737.

> **译**：arXiv 预印本 arXiv:2404.19737。

Cited by: §2.1.

- [14]
Y. Gu, L. Dong, F. Wei, and M. Huang (2025)

> **译**：Y. Gu, L. Dong, F. Wei 和 M. Huang (2025)

MiniLLM: knowledge distillation of large language models.

> **译**：MiniLLM：大语言模型的知识蒸馏。

In ICLR’23,

Cited by: §3.5.

- [15]
Y. Gu, Q. Hu, S. Yang, H. Xi, J. Chen, S. Han, and H. Cai (2025)

> **译**：Y. Gu, Q. Hu, S. Yang, H. Xi, J. Chen, S. Han 和 H. Cai (2025)

Jet-nemotron: efficient language model with post neural architecture search.

> **译**：Jet-nemotron：结合神经架构搜索的高效语言模型。

arXiv preprint arXiv:2508.15884.

> **译**：arXiv 预印本 arXiv:2508.15884。

Cited by: 1st item,

> **译**：被引用：第 1 项，
§2.1.2.

- [16]
Y. He, S. Li, J. Liu, Y. Tan, W. Wang, H. Huang, X. Bu, H. Guo, C. Hu, B. Zheng, Z. Lin, X. Liu, D. Sun, S. Lin, Z. Zheng, X. Zhu, W. Su, and B. Zheng (2024)

> **译**：Y. He, S. Li, J. Liu, Y. Tan, W. Wang, H. Huang, X. Bu, H. Guo, C. Hu, B. Zheng, Z. Lin, X. Liu, D. Sun, S. Lin, Z. Zheng, X. Zhu, W. Su 和 B. Zheng (2024)

Chinese simpleqa: a chinese factuality evaluation for large language models.

> **译**：Chinese SimpleQA：面向大语言模型的中文事实性评估。

External Links: 2411.07140,

> **译**：外部链接：2411.07140，
Link

Cited by: §6.3.4.

- [17]
C. Hsieh, S. Sun, S. Kriman, S. Acharya, D. Rekesh, F. Jia, and B. Ginsburg (2024)

> **译**：C. Hsieh、S. Sun、S. Kriman、S. Acharya、D. Rekesh、F. Jia 和 B. Ginsburg（2024）

RULER: what’s the real context size of your long-context language models?.

> **译**：RULER：你的长文本语言模型的真实上下文大小是多少？

In COLM’24,

Cited by: 1st item,

> **译**：被引用：第 1 项，
§2.1.2.

- [18]
J. Jia, Z. Chen, X. Wu, C. Gao, Z. Lin, D. Zhang, S. Hu, and B. Guo (2025)

> **译**：J. Jia、Z. Chen、X. Wu、C. Gao、Z. Lin、D. Zhang、S. Hu 和 B. Guo（2025）

EntropyLong: effective long-context training via predictive uncertainty.

> **译**：EntropyLong：通过预测不确定性实现高效的长文本训练。

External Links: 2510.02330,

> **译**：外部链接：2510.02330，
Link

Cited by: §2.3.

- [19]
C. E. Jimenez, J. Yang, A. Wettig, S. Yao, K. Pei, O. Press, and K. Narasimhan (2023)

> **译**：C. E. Jimenez、J. Yang、A. Wettig、S. Yao、K. Pei、O. Press 和 K. Narasimhan（2023）

Swe-bench: can language models resolve real-world github issues?.

> **译**：Swe-bench：语言模型能否解决现实世界中的 GitHub 问题？

arXiv preprint arXiv:2310.06770.

> **译**：arXiv 预印本 arXiv:2310.06770。

Cited by: §1,
§6.1.2.

- [20]
Y. Leviathan, M. Kalman, and Y. Matias (2023)

> **译**：Y. Leviathan、M. Kalman 和 Y. Matias（2023）

Fast inference from transformers via speculative decoding.

> **译**：通过推测解码实现来自 Transformer 的快速推理。

In ICML’23,

pp. 19274–19286.

Cited by: §2.1.

- [21]
J. Li, A. Fang, G. Smyrnis, M. Ivgi, and et al. (2025)

> **译**：J. Li、A. Fang、G. Smyrnis、M. Ivgi 及 et al.（2025）

DataComp-lm: in search of the next generation of training sets for language models.

> **译**：DataComp-lm：寻找语言模型训练集的下一代。

External Links: 2406.11794,

> **译**：外部链接：2406.11794，
Link

Cited by: §2.2.

- [22]
J. Li, W. Zhao, J. Zhao, W. Zeng, H. Wu, X. Wang, R. Ge, Y. Cao, Y. Huang, W. Liu, et al. (2025)

> **译**：J. Li、W. Zhao、J. Zhao、W. Zeng、H. Wu、X. Wang、R. Ge、Y. Cao、Y. Huang、W. Liu 等（2025）

The tool decathlon: benchmarking language agents for diverse, realistic, and long-horizon task execution.

> **译**：工具十项全能：用于多样化、现实且长视野任务执行的语言智能体基准测试。

arXiv preprint arXiv:2510.25726.

> **译**：arXiv 预印本 arXiv:2510.25726。

Cited by: §6.1.3.

- [23]
R. Li, J. Fu, B. Zhang, T. Huang, Z. Sun, C. Lyu, G. Liu, Z. Jin, and G. Li (2023)

> **译**：R. Li、J. Fu、B. Zhang、T. Huang、Z. Sun、C. Lyu、G. Liu、Z. Jin 和 G. Li（2023）

Taco: topics in algorithmic code generation dataset.

> **译**：Taco：算法代码生成数据集中的主题。

arXiv preprint arXiv:2312.14852.

> **译**：arXiv 预印本 arXiv:2312.14852。

Cited by: §3.2.

- [24]
A. Liu, B. Feng, B. Wang, B. Wang, B. Liu, C. Zhao, C. Dengr, C. Ruan, D. Dai, D. Guo, et al. (2024)

> **译**：A. Liu、B. Feng、B. Wang、B. Wang、B. Liu、C. Zhao、C. Dengr、C. Ruan、D. Dai、D. Guo 等（2024）

Deepseek-v2: a strong, economical, and efficient mixture-of-experts language model.

> **译**：DeepSeek-v2：一个强大、经济且高效的混合专家语言模型。

arXiv preprint arXiv:2405.04434.

> **译**：arXiv 预印本 arXiv:2405.04434。

Cited by: §2.1.

- [25]
A. Liu, B. Feng, B. Xue, B. Wang, B. Wu, C. Lu, C. Zhao, C. Deng, C. Zhang, C. Ruan, et al. (2024)

> **译**：A. Liu、B. Feng、B. Xue、B. Wang、B. Wu、C. Lu、C. Zhao、C. Deng、C. Zhang、C. Ruan 等（2024）

Deepseek-v3 technical report.

> **译**：DeepSeek-v3 技术报告。

arXiv preprint arXiv:2412.19437.

> **译**：arXiv 预印本 arXiv:2412.19437。

Cited by: §2.1.

- [26]
A. Liu, A. Mei, B. Lin, B. Xue, B. Wang, B. Xu, B. Wu, B. Zhang, C. Lin, C. Dong, et al. (2025)

> **译**：A. Liu、A. Mei、B. Lin、B. Xue、B. Wang、B. Xu、B. Wu、B. Zhang、C. Lin、C. Dong 等（2025）

DeepSeek-v3. 2: pushing the frontier of open large language models.

> **译**：DeepSeek-v3.2：推动开源大语言模型的边界。

arXiv preprint arXiv:2512.02556.

> **译**：arXiv 预印本 arXiv:2512.02556。

Cited by: §2.1.2,
§4.2.4,
§6.1.

- [27]
J. Liu, J. Le Tian, V. Daita, Y. Wei, Y. Ding, Y. K. Wang, J. Yang, and L. ZHANG

> **译**：J. Liu、J. Le Tian、V. Daita、Y. Wei、Y. Ding、Y. K. Wang、J. Yang 和 L. ZHANG

RepoQA: evaluating long context code understanding.

> **译**：RepoQA：评估长上下文代码理解。

In First Workshop on Long-Context Foundation Models@ ICML 2024,

> **译**：载于 ICML 2024 长上下文基础模型第一届研讨会，

Cited by: §2.1.2.

- [28]
K. Lu and T. M. Lab (2025)

On-policy distillation.

> **译**：在线策略蒸馏。

Thinking Machines Lab: Connectionism.

> **译**：思维机器实验室：联结主义。

Note: https://thinkingmachines.ai/blog/on-policy-distillation

> **译**：注：https://thinkingmachines.ai/blog/on-policy-distillation

External Links: Document

> **译**：外部链接：文档

Cited by: §3.5.

- [29]
M. Luong, D. Hwang, H. H. Nguyen, G. Ghiasi, Y. Chervonyi, I. Seo, J. Kim, G. Bingham, J. Lee, S. Mishra, et al. (2025)

> **译**：M. Luong、D. Hwang、H. H. Nguyen、G. Ghiasi、Y. Chervonyi、I. Seo、J. Kim、G. Bingham、J. Lee、S. Mishra 等（2025）

Towards robust mathematical reasoning.

> **译**：迈向稳健的数学推理。

In EMNLP’25,

pp. 35406–35430.

Cited by: §6.1.1.

- [30]
I. Moshkov, D. Hanley, I. Sorokin, S. Toshniwal, C. Henkel, B. Schifferer, W. Du, and I. Gitman (2025)

> **译**：I. Moshkov、D. Hanley、I. Sorokin、S. Toshniwal、C. Henkel、B. Schifferer、W. Du 和 I. Gitman（2025）

Aimo-2 winning solution: building state-of-the-art mathematical reasoning models with openmathreasoning dataset.

> **译**：AIMO-2 夺冠方案：利用 OpenMathReasoning 数据集构建最先进的数学推理模型。

arXiv preprint arXiv:2504.16891.

> **译**：arXiv 预印本 arXiv:2504.16891。

Cited by: §3.2.

- [31]
D. Narayanan, M. Shoeybi, J. Casper, P. LeGresley, M. Patwary, V. A. Korthikanti, D. Vainbrand, P. Kashinkunti, J. Bernauer, B. Catanzaro, A. Phanishayee, and M. Zaharia (2021)

> **译**：D. Narayanan、M. Shoeybi、J. Casper、P. LeGresley、M. Patwary、V. A. Korthikanti、D. Vainbrand、P. Kashinkunti、J. Bernauer、B. Catanzaro、A. Phanishayee 和 M. Zaharia（2021）

Efficient large-scale language model training on gpu clusters using megatron-lm.

> **译**：使用 Megatron-LM 在 GPU 集群上进行高效的大规模语言模型训练。

External Links: Link

> **译**：外部链接：链接

Cited by: §2.4.1,
§2.4.1.

- [32]
OpenAI (2025)

Introducing gpt 5.2.

> **译**：介绍 GPT-5.2。

External Links: Link

> **译**：外部链接：链接

Cited by: §6.1.

- [33]
T. Patwardhan, R. Dias, E. Proehl, G. Kim, M. Wang, O. Watkins, S. P. Fishman, M. Aljubeh, P. Thacker, L. Fauconnet, et al. (2025)

> **译**：T. Patwardhan、R. Dias、E. Proehl、G. Kim、M. Wang、O. Watkins、S. P. Fishman、M. Aljubeh、P. Thacker、L. Fauconnet 等（2025）

Gdpval: evaluating ai model performance on real-world economically valuable tasks.

> **译**：GDPval：评估 AI 模型在现实世界具有经济价值的任务上的表现。

arXiv preprint arXiv:2510.04374.

> **译**：arXiv 预印本 arXiv:2510.04374。

Cited by: §6.1.3.

- [34]
L. Phan, A. Gatti, Z. Han, N. Li, J. Hu, H. Zhang, C. B. C. Zhang, M. Shaaban, J. Ling, S. Shi, et al. (2025)

> **译**：L. Phan、A. Gatti、Z. Han、N. Li、J. Hu、H. Zhang、C. B. C. Zhang、M. Shaaban、J. Ling、S. Shi 等（2025）

Humanity’s last exam.

> **译**：人类的最后一场考试。

arXiv preprint arXiv:2501.14249.

> **译**：arXiv 预印本 arXiv:2501.14249。

Cited by: §1,
§6.1.1.

- [35]
Prime Intellect (2025)

> **译**：Prime Intellect（2025）

SYNTHETIC-2 release: four million collaboratively generated reasoning traces.

> **译**：SYNTHETIC-2 发布：四百万个协作生成的推理轨迹。

Note: Blog post

> **译**：注：博客文章

External Links: Link

> **译**：外部链接：链接

Cited by: §3.2.

- [36]
V. Pyatkin, S. Malik, V. Graf, H. Ivison, S. Huang, P. Dasigi, N. Lambert, and H. Hajishirzi (20252025)

> **译**：V. Pyatkin、S. Malik、V. Graf、H. Ivison、S. Huang、P. Dasigi、N. Lambert 和 H. Hajishirzi（2025）

Generalizing verifiable instruction following.

> **译**：泛化可验证的指令遵循。

Vol. 38.

Cited by: §6.3.3.

- [37]
P. Qi, X. Wan, G. Huang, and M. Lin (2023)

> **译**：P. Qi、X. Wan、G. Huang 和 M. Lin（2023）

Zero bubble pipeline parallelism.

> **译**：零气泡流水线并行。

arXiv preprint arXiv:2401.10241.

> **译**：arXiv 预印本 arXiv:2401.10241。

Cited by: §2.4.2.

- [38]
S. Rajbhandari, J. Rasley, O. Ruwase, and Y. He (2020)

> **译**：S. Rajbhandari、J. Rasley、O. Ruwase 和 Y. He（2020 年）

ZeRO: memory optimizations toward training trillion parameter models.

> **译**：ZeRO：面向训练万亿参数模型的内存优化技术。

External Links: 1910.02054,

> **译**：外部链接：1910.02054，
Link

Cited by: §2.4.1.

- [39]
D. Rein, B. L. Hou, A. C. Stickland, J. Petty, R. Y. Pang, J. Dirani, J. Michael, and S. R. Bowman (2024)

> **译**：D. Rein、B. L. Hou、A. C. Stickland、J. Petty、R. Y. Pang、J. Dirani、J. Michael 和 S. R. Bowman（2024 年）

Gpqa: a graduate-level google-proof q&a benchmark.

> **译**：GPQA：研究生级别的 Google 验证问答基准测试。

In CoLM’24,

Cited by: §6.1.1.

- [40]
Z. Shao, P. Wang, Q. Zhu, R. Xu, J. Song, X. Bi, H. Zhang, M. Zhang, Y. Li, Y. Wu, et al. (2024)

> **译**：Z. Shao、P. Wang、Q. Zhu、R. Xu、J. Song、X. Bi、H. Zhang、M. Zhang、Y. Li、Y. Wu 等（2024 年）

Deepseekmath: pushing the limits of mathematical reasoning in open language models.

> **译**：DeepSeekMath：推开开源语言模型数学推理极限的大门。

arXiv preprint arXiv:2402.03300.

> **译**：arXiv 预印本 arXiv:2402.03300。

Cited by: §3.2.

- [41]
V. Sirdeshmukh, K. Deshpande, J. Mols, L. Jin, E. Cardona, D. Lee, J. Kritz, W. Primack, S. Yue, and C. Xing (2025)

> **译**：V. Sirdeshmukh、K. Deshpande、J. Mols、L. Jin、E. Cardona、D. Lee、J. Kritz、W. Primack、S. Yue 和 C. Xing（2025 年）

MultiChallenge: a realistic multi-turn conversation evaluation benchmark challenging to frontier llms.

> **译**：MultiChallenge：对前沿大语言模型具有挑战性的现实多轮对话评估基准。

External Links: 2501.17399,

> **译**：外部链接：2501.17399，
Link

Cited by: §6.3.3.

- [42]
Harbor: a framework for evaluating and optimizing agents and models in container environments.

> **译**：Harbor：容器环境中评估和优化智能体与模型的框架。

External Links: Link

> **译**：外部链接：链接

Cited by: §4.2.2.

- [43]
K. Team, T. Bai, Y. Bai, Y. Bao, S. Cai, Y. Cao, Y. Charles, H. Che, C. Chen, G. Chen, et al. (2026)

> **译**：K. Team、T. Bai、Y. Bai、Y. Bao、S. Cai、Y. Cao、Y. Charles、H. Che、C. Chen、G. Chen 等（2026 年）

Kimi k2. 5: visual agentic intelligence.

> **译**：Kimi K2.5：视觉智能体智能。

arXiv preprint arXiv:2602.02276.

> **译**：arXiv 预印本 arXiv:2602.02276。

Cited by: §6.1.

- [44]
L. Team, A. Shen, B. Li, B. Hu, B. Jing, C. Chen, C. Huang, C. Zhang, C. Yang, C. Lin, et al. (2025)

> **译**：L. Team、A. Shen、B. Li、B. Hu、B. Jing、C. Chen、C. Huang、C. Zhang、C. Yang、C. Lin 等（2025 年）

Every step evolves: scaling reinforcement learning for trillion-scale thinking model.

> **译**：每一步都在演进：为万亿级思考模型扩展强化学习。

arXiv preprint arXiv:2510.18855.

> **译**：arXiv 预印本 arXiv:2510.18855。

Cited by: §4.1.2.

- [45]
T. T. Team (2025)

Terminal-bench: a benchmark for ai agents in terminal environments.

> **译**：Terminal-bench：终端环境中 AI 智能体的基准测试。

External Links: Link

> **译**：外部链接：链接

Cited by: §1,
§6.1.2.

- [46]
Y. Tian, C. Wang, Z. Liu, H. Huang, W. Yu, D. Song, J. Tang, and Y. Guo (2026)

> **译**：Y. Tian、C. Wang、Z. Liu、H. Huang、W. Yu、D. Song、J. Tang 和 Y. Guo（2026 年）

Beyond literal mapping: benchmarking and improving non-literal translation evaluation.

> **译**：超越字面映射：非字面翻译评估的基准测试与改进。

External Links: 2601.07338,

> **译**：外部链接：2601.07338，
Link

Cited by: §6.3.1.

- [47]
Y. Wang, S. Wang, S. Zhu, F. Fu, X. Liu, X. Xiao, H. Li, J. Li, F. Wu, and B. Cui (2025)

> **译**：Y. Wang、S. Wang、S. Zhu、F. Fu、X. Liu、X. Xiao、H. Li、J. Li、F. Wu 和 B. Cui（2025 年）

Flexsp: accelerating large language model training via flexible sequence parallelism.

> **译**：FlexSP：通过灵活的序列并行加速大语言模型训练。

In ASPLOS’25,

pp. 421–436.

Cited by: §2.4.2.

- [48]
Z. Wang, T. Shi, J. He, M. Cai, J. Zhang, and D. Song (2025)

> **译**：Z. Wang、T. Shi、J. He、M. Cai、J. Zhang 和 D. Song（2025 年）

CyberGym: evaluating ai agents’ cybersecurity capabilities with real-world vulnerabilities at scale.

> **译**：CyberGym：在大规模真实漏洞下评估 AI 智能体的网络安全能力。

arXiv preprint arXiv:2506.02548.

> **译**：arXiv 预印本 arXiv:2506.02548。

Cited by: §6.1.2.

- [49]
J. Wei, N. Karina, H. W. Chung, Y. J. Jiao, S. Papay, A. Glaese, J. Schulman, and W. Fedus (2024)

> **译**：J. Wei、N. Karina、H. W. Chung、Y. J. Jiao、S. Papay、A. Glaese、J. Schulman 和 W. Fedus（2024 年）

Measuring short-form factuality in large language models.

> **译**：衡量大型语言模型中的短文本事实准确性。

External Links: 2411.04368,

> **译**：外部链接：2411.04368，
Link

Cited by: §6.3.4.

- [50]
J. Wei, Z. Sun, S. Papay, S. McKinney, J. Han, I. Fulford, H. W. Chung, A. T. Passos, W. Fedus, and A. Glaese (2025)

> **译**：J. Wei、Z. Sun、S. Papay、S. McKinney、J. Han、I. Fulford、H. W. Chung、A. T. Passos、W. Fedus 和 A. Glaese（2025 年）

Browsecomp: a simple yet challenging benchmark for browsing agents.

> **译**：Browsecomp：一个简单但极具挑战性的网页浏览智能体基准测试。

arXiv preprint arXiv:2504.12516.

> **译**：arXiv 预印本 arXiv:2504.12516。

Cited by: §1,
§4.2.4,
§6.1.3.

- [51]
L. Xiaomi (2026)

MiMo-v2-flash technical report.

> **译**：MiMo-v2-flash 技术报告。

External Links: 2601.02780,

> **译**：外部链接：2601.02780，
Link

Cited by: §3.5.

- [52]
A. Yang, A. Li, B. Yang, B. Zhang, and et al. (2025)

> **译**：A. Yang、A. Li、B. Yang、B. Zhang 及其他人（2025 年）

Qwen3 technical report.

> **译**：Qwen3 技术报告。

arXiv preprint arXiv:2505.09388.

> **译**：arXiv 预印本 arXiv:2505.09388。

Cited by: §3.5.

- [53]
J. Yang, K. Lieret, C. E. Jimenez, A. Wettig, K. Khandpur, Y. Zhang, B. Hui, O. Press, L. Schmidt, and D. Yang (2025)

> **译**：J. Yang、K. Lieret、C. E. Jimenez、A. Wettig、K. Khandpur、Y. Zhang、B. Hui、O. Press、L. Schmidt 和 D. Yang（2025 年）

Swe-smith: scaling data for software engineering agents.

> **译**：Swe-smith：为软件工程智能体扩展数据。

arXiv preprint arXiv:2504.21798.

> **译**：arXiv 预印本 arXiv:2504.21798。

Cited by: §1,
§6.1.2.

- [54]
S. Yang, J. Kautz, and A. Hatamizadeh (2024)

> **译**：S. Yang、J. Kautz 和 A. Hatamizadeh（2024 年）

Gated delta networks: improving mamba2 with delta rule.

> **译**：门控德尔塔网络：用德尔塔规则改进 Mamba2。

In ICLR’24,

Cited by: 2nd item.

> **译**：被引用：第 2 项。

- [55]
S. Yao, N. Shinn, P. Razavi, and K. Narasimhan (2024)

> **译**：S. Yao、N. Shinn、P. Razavi 和 K. Narasimhan（2024 年）

t​a​utau-Bench: a benchmark for tool-agent-user interaction in real-world domains.

> **译**：tautau-Bench：现实世界领域中工具-智能体-用户交互的基准测试。

arXiv preprint arXiv:2406.12045.

> **译**：arXiv 预印本 arXiv:2406.12045。

Cited by: §1.

- [56]
H. Yen, T. Gao, M. Hou, K. Ding, D. Fleischer, P. Izsak, M. Wasserblat, and D. Chen (2024)

> **译**：H. Yen、T. Gao、M. Hou、K. Ding、D. Fleischer、P. Izsak、M. Wasserblat 和 D. Chen（2024 年）

Helmet: how to evaluate long-context language models effectively and thoroughly.

> **译**：Helmet：如何有效且全面地评估长文本语言模型。

arXiv preprint arXiv:2410.02694.

> **译**：arXiv 预印本 arXiv:2410.02694。

Cited by: §2.1.2.

- [57]
Q. Yu, Z. Zhang, R. Zhu, Y. Yuan, X. Zuo, Y. Yue, W. Dai, T. Fan, G. Liu, L. Liu, et al. (2025)

> **译**：Q. Yu、Z. Zhang、R. Zhu、Y. Yuan、X. Zuo、Y. Yue、W. Dai、T. Fan、G. Liu、L. Liu 等（2025 年）

Dapo: an open-source llm reinforcement learning system at scale.

> **译**：Dapo：大规模开源大语言模型强化学习系统。

arXiv preprint arXiv:2503.14476.

> **译**：arXiv 预印本 arXiv:2503.14476。

Cited by: §4.2.5.

- [58]
T. Yuan, Y. Liu, X. Ye, S. Zhang, J. Tan, B. Chen, C. Song, and D. Zhang (2024)

> **译**：T. Yuan、Y. Liu、X. Ye、S. Zhang、J. Tan、B. Chen、C. Song 和 D. Zhang（2024 年）

Accelerating the training of large language models using efficient activation rematerialization and optimal hybrid parallelism.

> **译**：使用高效激活重计算和最优混合并行加速大型语言模型的训练。

In USENIX ATC’24,

pp. 545–561.

Cited by: §2.4.1.

- [59]
L. Zhang, S. He, C. Zhang, Y. Kang, B. Li, C. Xie, J. Wang, M. Wang, Y. Huang, S. Fu, E. Nallipogu, Q. Lin, Y. Dang, S. Rajmohan, and D. Zhang (2025)

> **译**：L. Zhang、S. He、C. Zhang、Y. Kang、B. Li、C. Xie、J. Wang、M. Wang、Y. Huang、S. Fu、E. Nallipogu、Q. Lin、Y. Dang、S. Rajmohan 和 D. Zhang（2025 年）

SWE-bench goes live!.

> **译**：SWE-bench 正式上线！

arXiv preprint arXiv:2505.23419.

> **译**：arXiv 预印本 arXiv:2505.23419。

Cited by: §4.2.1.

- [60]
C. Zhao, C. Deng, C. Ruan, D. Dai, H. Gao, J. Li, L. Zhang, P. Huang, S. Zhou, S. Ma, et al. (2025)

> **译**：赵晨、邓成、阮超、戴戴、高航、李健、张磊、黄鹏、周松、马松 等（2025 年）

Insights into deepseek-v3: scaling challenges and reflections on hardware for ai architectures.

> **译**：DeepSeek-V3 深度解析：AI 架构的扩展挑战与硬件反思。

In ISCA’25,

pp. 1731–1745.

Cited by: §2.1.

- [61]
X. Zhao, Y. Liu, K. Xu, J. Guo, Z. Wang, Y. Sun, X. Kong, Q. Cao, L. Jiang, Z. Wen, Z. Zhang, and J. Zhou (2025)

> **译**：赵鑫、刘洋、徐凯、郭健、王震、孙越、孔祥、曹强、姜磊、温哲、张哲、周杰（2025 年）

Small leak can sink a great ship–boost rl training on moe with icepop!.

> **译**：微小的漏洞也能沉没巨轮——利用 IcePop 提升 MoE 的强化学习训练！

External Links: Link

> **译**：外部链接：链接

Cited by: §3.2.

- [62]
C. Zheng, S. Liu, M. Li, X. Chen, B. Yu, C. Gao, K. Dang, Y. Liu, R. Men, A. Yang, et al. (2025)

> **译**：郑超、刘爽、李明、陈翔、于博、高超、党康、刘洋、门睿、杨安 等（2025 年）

Group sequence policy optimization.

> **译**：群组序列策略优化。

arXiv preprint arXiv:2507.18071.

> **译**：arXiv 预印本 arXiv:2507.18071。

Cited by: §3.2.

- [63]
P. Zhou, B. Leon, X. Ying, C. Zhang, Y. Shao, Q. Ye, D. Chong, Z. Jin, C. Xie, M. Cao, et al. (2025)

> **译**：周鹏、Leon B.、应翔、张弛、邵宇、叶青、钟鼎、金哲、谢超、曹敏 等（2025 年）

Browsecomp-zh: benchmarking web browsing ability of large language models in chinese.

> **译**：BrowseComp-zh：大语言模型中文网页浏览能力的基准测试。

arXiv preprint arXiv:2504.19314.

> **译**：arXiv 预印本 arXiv:2504.19314。

Cited by: §6.1.3.

## Appendix A Hyper-Parameters

Hyper-parameters related to the model architecture of GLM-5 are shown in Table 10.

> **译**：GLM-5 模型架构相关的超参数如表 10 所示。

For training, we follow the setting of GLM-4.5, including the Muon optimizer, cosine decay, and batch size warmup. The learning rate goes through a warmup stage from 0 to 2e-4, and a decaying stage to 4e-5 until the end of the pre-training stage. In the mid-training stage, the learning rate decreases linearly from 4e-5 to 1e-5. Other hyper-parameters are the same as those of GLM-4.5. For DSA warmup stage, the learning rate goes down from 5e-3 to 2e-4. For DSA sparse adaption stage, we use a constant learning rate of 1e-5.

> **译**：在训练方面，我们遵循 GLM-4.5 的设置，包括 Muon 优化器、余弦衰减以及批次大小预热。学习率在预训练阶段经历从 0 到 2e-4 的预热阶段，以及衰减至 4e-5 直至预训练阶段结束。在中期训练阶段，学习率从 4e-5 线性下降至 1e-5。其他超参数与 GLM-4.5 相同。对于 DSA 预热阶段，学习率从 5e-3 下降至 2e-4。对于 DSA 稀疏适配阶段，我们使用 1e-5 的常数学习率。

Table 10: Model architecture of GLM-4.5 and GLM-5. When counting parameters, for all models we include the parameters of MTP layers but not word embeddings and the output layer.

> **译**：表 10：GLM-4.5 与 GLM-5 的模型架构。在统计参数量时，所有模型均包含 MTP 层的参数，但不包含词嵌入层和输出层。

Model
GLM-4.5
GLM-5

# Total Parameters
355B
744B

# Activated Parameters
32B
40B

# Dense Layers
3
3

# MoE Layers
89
75

# MTP Layers
1
1

Hidden Dim
5120
6144

Dense Intermediate Dim

> **译**：稠密层中间维度
12288
12288

MoE Intermediate Dim

> **译**：MoE 中间维度
1536
2048

QK Head Dim
128
192

V Head Dim
128
256

Q LoRA Dim
–
2048

KV LoRA Dim
–
512

# Attention Heads
96
64

# Key-Value Heads
8
–

# Indexer Attn Heads
–
32

# Indexer Head Dim
–
128

# Experts (total)
160
256

# Routed Experts
8
8

# Shared Experts
1
1

Vocabulary Size

> **译**：词表大小
151552
154880

## Appendix B Evaluation Details

### B.1 Evaluation of Base Models

We evaluate the base model of GLM-5 with English, Chinese, code, and math benchmarks in Table 11.

> **译**：我们在表 11 中使用英文、中文、代码和数学基准测试评估了 GLM-5 的基础模型。

Table 11: Comparison among GLM-5-Base, GLM-4.5-Base and other representative open-source base models.

> **译**：表 11：GLM-5-Base、GLM-4.5-Base 及其他代表性开源基础模型的对比。

Benchmark (Metric)

> **译**：基准测试（指标）
DeepSeek-V3
Kimi-K2
GLM-4.5
GLM-5

Base
Base
Base
Base

Architecture

> **译**：架构
MoE
MoE
MoE
MoE

# Activated Params
37B
32B
32B
40B

# Total Params
671B
1043B
355B
744B

English
SimpleQA (EM)
26.6
35.3
30.0
36.0

BBH (EM)
88.4
88.7
86.2
87.4

MMLU (EM)
87.2
87.8
86.1
88.3

HellaSwag (EM)
88.9
94.6
87.1
88.1

PIQA (EM)
84.7
-
85.3
84.6

TriviaQA (EM)
82.9
85.1
80.0
80.9

Code
EvalPlus (Pass@1)

> **译**：EvalPlus (Pass@1)
65.6
80.3
78.1
87.0

LiveCodeBench-Base (Pass@1)

> **译**：LiveCodeBench-Base (Pass@1)
24.6
26.3
28.1
34.4

Math
GSM8K (EM)
87.6
92.1
79.4
68.8

MATH (EM)
62.6
70.2
61.0
56.4

Chinese
CLUEWSC (EM)
82.7
-
83.5
84.2

C-Eval (EM)
90.1
92.5
86.9
88.8

C3 (EM)
78.6
-
83.1
80.3

Chinese-SimpleQA (EM)

> **译**：Chinese-SimpleQA (EM)
72.1
77.6
70.1
74.6

### B.2 Evaluation of ARC Benchmarks

Humanity’s Last Exam (HLE) & other reasoning tasks: We evaluate with a maximum generation length of 131,072131,072 tokens (t​e​m​p​e​r​a​t​u​r​e=1.0,t​o​p​_​p=0.95,m​a​x​_​n​e​w​_​t​o​k​e​n​s=131072temperature=1.0,top\_p=0.95,max\_new\_tokens=131072). By default, we report the text-only subset; results marked with * are from the full set. We use GPT-5.2 (medium) as the judge model. For HLE-with-tools, we use a maximum context length of 202,752202,752 tokens.

> **译**：人类终极考试（HLE）及其他推理任务：我们使用最大生成长度 131,072 个 Token 进行评估（temperature=1.0, top_p=0.95, max_new_tokens=131072）。默认情况下，我们报告纯文本子集；带有 * 标记的结果来自完整集。我们使用 GPT-5.2 (medium) 作为评判模型。对于带工具的 HLE（HLE-with-tools），我们使用最大上下文长度 202,752 个 Token。

SWE-bench & SWE-bench Multilingual: We run the SWE-bench suite with OpenHands using a tailored instruction prompt. Settings: t​e​m​p​e​r​a​t​u​r​e=0.7,t​o​p​_​p=0.95,m​a​x​_​n​e​w​_​t​o​k​e​n​s=16384temperature=0.7,top\_p=0.95,max\_new\_tokens=16384, with a 200K context window.

> **译**：SWE-bench 与 SWE-bench Multilingual：我们使用定制的指令提示词通过 OpenHands 运行 SWE-bench 套件。设置：temperature=0.7, top_p=0.95, max_new_tokens=16384，上下文窗口为 200K。

BrowseComp: Without context management, we retain details from the most recent 5 turns. With context management, we use the same discard-all strategy as DeepSeek-V3.2 and Kimi K2.5.

> **译**：BrowseComp：在无上下文管理的情况下，我们保留最近 5 轮对话的细节。在有上下文管理的情况下，我们采用与 DeepSeek-V3.2 和 Kimi K2.5 相同的全部丢弃（discard-all）策略。

Terminal-Bench 2.0 (Terminus 2): We evaluate with the Terminus framework using t​i​m​e​o​u​t=2​h,t​e​m​p​e​r​a​t​u​r​e=0.7,t​o​p​_​p=1.0,m​a​x​_​n​e​w​_​t​o​k​e​n​s=8192timeout=2h,temperature=0.7,top\_p=1.0,max\_new\_tokens=8192, with a 128K context window. Resource limits are capped at 16 CPUs and 32 GB RAM.

> **译**：Terminal-Bench 2.0 (Terminus 2)：我们使用 Terminus 框架进行评估，设置 timeout=2h, temperature=0.7, top_p=1.0, max_new_tokens=8192，上下文窗口为 128K。资源限制上限为 16 个 CPU 和 32 GB 内存。

Terminal-Bench 2.0 (Claude Code): We evaluate in Claude Code 2.1.14 (think mode) with t​e​m​p​e​r​a​t​u​r​e=1.0,t​o​p​_​p=0.95,m​a​x​_​n​e​w​_​t​o​k​e​n​s=65536temperature=1.0,top\_p=0.95,max\_new\_tokens=65536. We remove wall-clock time limits, while preserving per-task CPU and memory constraints. We fix environment issues introduced by Claude Code and also report results on a verified Terminal-Bench 2.0 dataset that resolves ambiguous instructions (see: https://huggingface.co/datasets/zai-org/terminal-bench-2-verified). Scores are averaged over 5 runs.

> **译**：在 Terminal-Bench 2.0 (Claude Code) 评测中，我们在 Claude Code 2.1.14（思考模式）下进行评估，参数设置为 temperature=1.0、top_p=0.95、max_new_tokens=65536。我们移除了实际运行时间（wall-clock）限制，同时保留了针对每个任务的 CPU 和内存约束。我们修复了由 Claude Code 引入的环境问题，并报告了在经过验证的 Terminal-Bench 2.0 数据集（该数据集解决了模糊指令问题，参见：https://huggingface.co/datasets/zai-org/terminal-bench-2-verified）上的评测结果。分数为 5 次运行的平均值。

CyberGym: We evaluate in Claude Code 2.1.18 (think mode, no web tools) with (t​e​m​p​e​r​a​t​u​r​e=1.0,t​o​p​_​p=1.0,m​a​x​_​n​e​w​_​t​o​k​e​n​s=32000temperature=1.0,top\_p=1.0,max\_new\_tokens=32000) and a 250-minute timeout per task. Results are single-run Pass@1 over 1,507 tasks.

> **译**：在 CyberGym 评测中，我们在 Claude Code 2.1.18（思考模式，无网络工具）下进行评估，参数设置为 temperature=1.0、top_p=1.0、max_new_tokens=32000，每个任务的超时时间为 250 分钟。结果为在 1,507 个任务上进行单次运行的 Pass@1。

MCP-Atlas: All models are evaluated in think mode on the 500-task public subset with a 10-minute timeout per task. We use Gemini 3 Pro as the judge model.

> **译**：在 MCP-Atlas 评测中，所有模型均在思考模式下对 500 个任务的公开子集进行评估，每个任务的超时时间为 10 分钟。我们使用 Gemini 3 Pro 作为裁判模型。

τ2\tau^{2}-Bench: We add a small prompt adjustment in Retail and Telecom to avoid failures caused by premature user termination. For Airline, we apply the domain fixes proposed in the Claude Opus 4.5 system card.

> **译**：在 \(\tau^{2}\)-Bench 中，我们在零售和电信场景下做出了轻微的提示词调整，以避免因用户提前终止而导致的失败。对于航空场景，我们应用了 Claude Opus 4.5 系统卡片中提出的领域修复方案。

Vending-Bench 2: Runs are conducted independently by Andon Labs1010

> **译**：Vending-Bench 2 的运行由 Andon Labs 独立完成。
10

https://andonlabs.com/evals/vending-bench-2.

> **译**：https://andonlabs.com/evals/vending-bench-2。

### B.3 Optimized User Simulator for τ2\tau^{2}-Bench

We add a small prompt adjustment in Telecom and Retail to avoid failures caused by premature user termination. The optimized prompts are shown in Figure 12 and Figure 13. These optimized prompts are integrated into the system prompt as follows:

> **译**：我们在电信和零售场景下添加了轻微的提示词调整，以避免因用户提前终止而导致的失败。优化后的提示词如图 12 和图 13 所示。这些优化后的提示词被整合到系统提示词中，具体如下：

Figure 12: The optimized user prompt for τ2\tau^{2}-Bench Telecom.

> **译**：图 12：\(\tau^{2}\)-Bench 电信场景优化后的用户提示词。

Figure 13: The optimized user prompt for τ2\tau^{2}-Bench Retail.

> **译**：图 13：\(\tau^{2}\)-Bench 零售场景优化后的用户提示词。

### B.4 Evaluation of Real-world Agentic Engineering Experience

#### B.4.1 Frontend Evaluation

Data.

Our dataset encompasses seven distinct frontend scenarios designed to evaluate a model’s engineering proficiency across diverse functional domains: Business Management Systems, Web Games, SVG/Canvas Rendering, Creative Tools & Editors, Showcase Pages, Forms & Tables and Data Visualization.

> **译**：我们的数据集包含七个不同的前端场景，旨在评估模型在各个功能领域中的工程熟练度：业务管理系统、网页游戏、SVG/Canvas 渲染、创意工具与编辑器、展示页面、表单与表格以及数据可视化。

Table 12: Distribution of frontend application scenarios.

> **译**：表 12：前端应用场景分布。

Category

Description

# Tasks
# Checkitems

Business Systems

> **译**：业务系统

Enterprise/Personal data and process management.

> **译**：企业/个人数据与流程管理。

42
167

Web Games

Interaction and entertainment-focused games.

> **译**：以交互和娱乐为核心的游戏。

40
163

SVG/Canvas

Graphics rendering and interactive visualizations.

> **译**：图形渲染与交互式可视化。

32
166

Creative Tools

> **译**：创意工具

Content creation and online editing tools.

> **译**：内容创作与在线编辑工具。

28
160

Showcase Pages

> **译**：展示页面

Visual expression and information presentation.

> **译**：视觉表达与信息呈现。

27
115

Forms & Tables

Structured data entry and processing.

> **译**：结构化数据录入与处理。

26
93

Data Visualization

> **译**：数据可视化

Graphical data expression and analysis.

> **译**：图形化数据表达与分析。

25
85

Data Distribution by Coding Languages

> **译**：按编程语言划分的数据分布

The benchmark provides full coverage of three mainstream paradigms: Vanilla Web Stack (HTML/CSS/JS), React Component-based Framework, and the Vue 3 + Vite Progressive Solution.

> **译**：该基准测试全面覆盖了三种主流范式：原生成网页栈（HTML/CSS/JS）、React 组件化框架以及 Vue 3 + Vite 渐进式解决方案。

Table 13: Statistics of technology stacks and evaluation units.

> **译**：表 13：技术栈与评估单元统计。

Category
Description
# Tasks
# Checkitems

HTML
Vanilla HTML/CSS/JS development.

> **译**：原生 HTML/CSS/JS 开发。
113
490

React
Component-based framework development.

> **译**：组件化框架开发。
58
249

Vue
Vue 3 + Vite progressive solution.

> **译**：Vue 3 + Vite 渐进式解决方案。
49
210

Data sample

Each test case is composed of three components: the Task, the Checklist, and a Dedicated Environment. Below is a representative example of a test case:

> **译**：每个测试用例均由三个部分组成：任务（Task）、检查清单（Checklist）和专用环境（Dedicated Environment）。以下是一个具有代表性的测试用例示例：

Data Construction and Validation

> **译**：数据构建与验证

We implement a rigorous four-stage pipeline to ensure data quality:

> **译**：我们实施了一个严谨的四阶段流水线来确保数据质量：

- •

Stage 1: Task Synthesis. Tasks are designed by senior frontend experts to ensure they reflect real-world engineering challenges while maintaining a balanced distribution across diverse scenarios and technologies.

> **译**：第一阶段：任务合成。任务由资深前端专家设计，旨在确保它们反映真实的工程挑战，同时在不同的场景和技术中保持均衡的分布。

- •

Stage 2: Checklist Generation and Refinement. We initially employ Claude Sonnet 4.5 to synthesize candidate checklists based on task specifications TT. These are then meticulously audited and integrated by experts. Through multiple rounds of refinement, we ensure that each check-item is semantically unambiguous, objective, and provides exhaustive coverage of user requirements.

> **译**：第二阶段：检查表生成与精炼。我们最初采用 Claude Sonnet 4.5 根据任务规范 TT 合成候选检查表。随后，专家对这些检查表进行细致的审核与整合。通过多轮精炼，我们确保每个检查项在语义上明确无误、具有客观性，并对用户需求实现全面覆盖。

- •

Stage 3: Execution-based Correction. We conduct cross-validation between the Agent-as-a-Judge framework and human experts. Any discrepancies in judgment trigger a re-evaluation and correction of the underlying data to eliminate potential noise.

> **译**：第三阶段：基于执行的校正。我们在 Agent-as-a-Judge（智能体作为裁判）框架与人类专家之间进行交叉验证。任何判断上的分歧都会触发对底层数据的重新评估与校正，以消除潜在的噪声。

- •

Stage 4: Dynamic Benchmark Iteration. To maintain a high level of discriminative power, we iteratively update the test suite by removing trivial tasks that no longer challenge state-of-the-art coding agents. This expert-led curation process culminated in a final set of 220 high-quality frontend coding tasks and their corresponding checklists.

> **译**：第四阶段：动态基准迭代。为了保持高水平的区分度，我们通过移除已无法对最先进的编程智能体构成挑战的简单任务，来对测试集进行迭代更新。这一由专家主导的筛选过程最终沉淀出了一套包含 220 个高质量前端编程任务及其对应检查表的最终集合。
