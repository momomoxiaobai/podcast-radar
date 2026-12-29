# MiniMax-M4: Scaling Model Intelligence Under Compute Constraints · 原文全文

> **来源说明**：源自官方 arXiv 技术报告 HTML 全文（https://arxiv.org/html/2612.11484）
>
> **阅读导航**：本页为 100% 完整原始文本（零删减，支持上方关键词检索跳转）。快速把握核心结论请切换 [[tab:digest|精华摘要]]，图文结构化精读请切换 [[tab:transcript|精编全文]]，人物与概念速查见 [[tab:glossary|人物与术语]]。

---

\reportnumber\paperurl

> **译**：\reportnumber\paperurl

# MiniMax-M4: Scaling Model Intelligence Under Compute Constraints

MiniMax1Abstract

> **译**：MiniMax1Abstract

We present MiniMax-M4, an open-weight, natively multimodal Mixture-of-Experts (MoE) model with 2.74T total parameters, 66B active parameters per token, and a 1M-token context window. To continue scaling model intelligence, we maximize compute efficiency through deep model–system co-design while expanding our usable compute capacity across a broader range of accelerators. Through hardware-aware model design, we push training and inference workloads to the hardware power wall, achieving high compute utilization. To mitigate HBM capacity constraints across diverse hardware, we introduce MiniMax Sparse Attention 2 (MSA2) alongside MFlashKV, enabling runtime KV caches to be offloaded directly to SSDs without compromising latency. Building on these foundations, we adopt a scale-out-then-scale-in strategy to scale the compute devoted to reinforcement learning (RL): we scale out across multiple clusters, collaborating with domain experts to train specialized models in parallel, and then scale in by consolidating their capabilities into a single unified model via multi-teacher on-policy distillation (MOPD). Evaluations show that M4 advances the intelligence frontier of open-weight models, demonstrating competitive performance on long-horizon coding and agentic tasks. At the same time, it delivers high inference efficiency—on the Ascend 950DT accelerator, M4 achieves higher throughput and lower latency than many smaller open-weight models running on GB300.

> **译**：我们推出了 MiniMax-M4，这是一个开源权重、原生多模态的混合专家（MoE）模型，总参数量达到 2.74T，每个 token 的激活参数量为 66B，并支持 100 万（1M）token 的上下文窗口。为了持续提升模型智能水平，我们在扩展可用算力容量以适应更广泛加速器的同时，通过深度模型与系统协同设计（co-design）最大化计算效率。通过硬件感知模型设计，我们将训练和推理工作负载推向硬件功耗墙，从而实现极高的计算利用率。为了缓解不同硬件在 HBM（高带宽内存）容量上的局限，我们引入了 MiniMax 稀疏注意力 2 代（MSA2）以及 MFlashKV，使运行时 KV 缓存能够直接卸载到 SSD，且不会牺牲延迟。在此基础之上，我们采用“先横向扩展、后纵向收敛”的策略来增加强化学习（RL）投入的算力：我们跨多个集群横向扩展，与领域专家协作并行训练专业化模型，然后通过多教师在线蒸馏（MOPD）将它们的能力整合到一个统一模型中。评估结果表明，M4 提升了开源模型智能的前沿，在长程编程和智能体（agentic）任务上展现出极具竞争力的性能。同时，它带来了极高的推理效率——在昇腾 950DT 加速器上，M4 实现了比运行在 GB300 上的许多小型开源模型更高的吞吐量和更低的延迟。

11footnotetext: Please send correspondence to model@minimax.io.Figure 1: Overview of MiniMax-M4 agentic performance and serving efficiency.(a) M4 sets a new open-weight state of the art across six core agentic benchmarks, closely approaching frontier proprietary models and surpassing them in certain domains. (b) Our architecture enables the 2.7T M4 on Huawei Ascend 950DT to match smaller peer models on NVIDIA’s flagship GPUs. With 0.50×\times GB300’s HBM capacity/bandwidth and 0.13×\times its FP4 peak computation (inset), M4 reaches 1,589 tps/chip at 100 tps/user, matching GB300 peers and beating all GB200 baselines333 NVIDIA GB200/GB300 data are sourced from SemiAnalysis InferenceX..

> **译**：11脚注：请将联系方式发送至 model@minimax.io。图 1：MiniMax-M4 智能体性能与服务效率概览。(a) M4 在六大核心智能体基准测试中创下了开源权重的全新 SOTA（业界领先水平），紧逼闭源前沿模型，并在某些领域超越了它们。(b) 我们的架构使华为昇腾 950DT 上的 2.7T M4 能够比肩 NVIDIA 旗舰 GPU 上的较小同类模型。凭借相当于 GB300 的 0.50× HBM 容量/带宽以及 0.13× FP4 峰值计算能力（内嵌图），M4 在 100 tps/用户的负载下达到了 1589 tps/芯片，追平了 GB300 同类模型并击败了所有 GB200 基准333 NVIDIA GB200/GB300 数据来源于 SemiAnalysis InferenceX。。

## 1 Introduction

Recent advances in large language models (LLMs) have ushered in an era of long-horizon agents (OpenAI, 2026b; Anthropic, 2026b). Driving this progress, scaling both model size and compute across pre-training, mid-training, and post-training continues to accelerate (OpenAI, 2026c), raising the ceiling of intelligence ever higher. Scaling both model size and reinforcement learning (RL) remains critical for pushing generalization and peak performance in specialized domains to their limits. However, this poses a new challenge for compute scale. Moreover, inference accounts for a growing share of compute throughout model development, making inference efficiency a central priority. Together, these realities motivate a dual objective: pushing the boundaries of open intelligence while maximizing the intelligence gained per unit of compute across both training and inference.

> **译**：大语言模型（LLMs）的近期进展开启了长程智能体（long-horizon agents）时代（OpenAI, 2026b; Anthropic, 2026b）。推动这一进展的是，在预训练、中训练和后训练全过程中持续加速扩展模型规模与算力（OpenAI, 2026c），将智能的天花板推得更高。同时扩展模型规模与强化学习（RL），对于将泛化能力和专业领域的峰值性能推向极致依然至关重要。然而，这也为算力规模带来了新的挑战。此外，推理在模型开发整个生命周期中占据的算力份额日益增长，使得推理效率成为核心优先级。这些现实共同催生了一个双重目标：一方面突破开源智能的边界，另一方面在训练和推理中最大化每单位算力所带来的智能增益。

To this end, we seek to alleviate compute bottlenecks across heterogeneous compute pools, harnessing diverse accelerators to speed up model development and support production-scale deployment. Accordingly, when designing large-parameter models, we need to simultaneously preserve high training and inference efficiency across a broad range of hardware configurations. However, many accelerators have limited HBM capacity. Meanwhile, in long-horizon agent workloads, each active request accumulates a progressively larger KV cache as its trajectory grows, reducing the number of requests that fit in HBM and limiting request concurrency. Larger models exacerbate this problem: their weights consume more HBM, leaving even less memory for active requests and further constraining serving throughput. This bottleneck impedes not only online serving, but also rollouts during model development.

> **译**：为此，我们致力于缓解异构算力池中的计算瓶颈，利用多样化的加速器来加速模型开发并支持生产规模的部署。因此，在设计大参数模型时，我们需要在广泛的硬件配置中同时保持高训练和推理效率。然而，许多加速器的 HBM 容量有限。同时，在长程智能体工作负载中，随着轨迹的增长，每个活跃请求会积累越来越大的 KV cache，从而减少了能够装入 HBM 的请求数量并限制了并发请求数。更大的模型加剧了这一问题：它们的权重消耗了更多 HBM，留给活跃请求的内存更少，进一步限制了服务吞吐量。这一瓶颈不仅阻碍了在线服务，也阻碍了模型开发过程中的 rollout（采样/探索）阶段。

To overcome this challenge, we introduce MiniMax-M4, developed through a co-design effort that jointly optimizes model quality, inference latency, deployment cost, and hardware utilization during training. Specifically, to mitigate the HBM bottleneck across diverse hardware configurations, we design MiniMax Sparse Attention 2 (MSA2) alongside MFlashKV, enabling runtime KV caches to be offloaded directly to SSDs without compromising latency. To further alleviate compute bottlenecks, we adopt a highly sparse, long-context-efficient architecture that accounts for module-level operator efficiency across diverse workloads and precision settings. Alongside this architecture, we build a complete training and inference stack that drives most execution scenarios to the accelerator power wall, enabling us to fully utilize available compute.

> **译**：为了克服这一挑战，我们推出了 MiniMax-M4，这是通过协同设计（co-design）努力开发的，该设计在训练期间联合优化了模型质量、推理延迟、部署成本和硬件利用率。具体而言，为了缓解不同硬件配置下的 HBM 瓶颈，我们设计了 MiniMax 稀疏注意力 2 代（MSA2）以及 MFlashKV，使运行时 KV 缓存能够直接卸载到 SSD 而不影响延迟。为了进一步缓解计算瓶颈，我们采用了一种高度稀疏、长上下文高效的架构，该架构充分考虑了不同工作负载和精度设置下的模块级算子效率。在此架构之sync，我们构建了完整的训练和推理栈，将绝大多数执行场景推向加速器功耗墙，使我们能够充分利用可用算力。

Figure 2: Overview of MiniMax-M4 post-training and RL scaling.Left: Built upon model–system–hardware co-design, post-training scales out 28 domain-specialized RL experts across multiple domains and scales in via multi-teacher on-policy distillation (MOPD) into a single model with frontier coding and agency at low latency and high throughput. Right:Scaling up RL compute from small- to large-scale regimes yields non-saturating gains on the Composite Benchmark Index, with ongoing training (dashed arrow and shaded band) projecting continued scaling into the unexplored compute regime.

> **译**：图 2：MiniMax-M4 后训练与 RL 扩放概览。左图：基于模型-系统-硬件协同设计，后训练在多个领域横向扩展了 28 个领域专业化的 RL 专家，并通过多教师在线蒸馏（MOPD）收敛到一个低延迟、高吞吐的具有前沿编程与智能体能力的单一模型。右图：将 RL 算力从小型规模扩展到大型规模，在综合基准指数（Composite Benchmark Index）上带来了持续不饱和的增益，持续训练（虚线箭头和阴影区）预示着算力将继续向未探索的算力区间扩展。

We pre-train M4 on a large-scale multimodal corpus, applying sparse attention from scratch at a 24K sequence length. Mid-training then proceeds in three stages: the first two stages extend the context window to 192K and then to 1M tokens while introducing curated agentic trajectories at scale to smoothly bridge pre-training and post-training distributions, and the third stage performs supervised fine-tuning (SFT) on a trajectory-dominated mixture to cold-start the policy. For post-training, we adopt a scale-out-then-scale-in strategy: we first train 28 domain-specialized RL experts in parallel across multiple clusters, followed by multi-teacher on-policy distillation (MOPD) (Ma et al., 2026) to consolidate them into a single model. In terms of compute allocation, mid-training and RL amount to 20% and 21% of the pre-training compute budget, respectively. Training remained stable throughout, with no loss spikes, and the model continued to gain capabilities across all stages—most notably during RL—without clear signs of saturation.

> **译**：我们在大规模多模态语料库上对 M4 进行了预训练，在 24K 序列长度下从头应用稀疏注意力。随后中训练分三个阶段进行：前两个阶段将上下文窗口分别扩展到 192K 和 1M token，同时大规模引入精心策划的智能体轨迹，以平滑地衔接预训练与后训练分布；第三阶段在以轨迹为主的混合数据上进行监督微调（SFT）以冷启动策略。在后训练方面，我们采用“先横向扩展、后纵向收敛”的策略：首先跨多个集群并行训练 28 个领域专业化的 RL 专家，随后通过多教师在线蒸馏（MOPD）（Ma et al., 2026）将它们整合到一个模型中。在算力分配方面，中训练和 RL 分别占预训练算力预算的 20% 和 21%。整个训练过程保持稳定，没有出现 loss spike（损失尖峰），并且模型在各个阶段（尤其是在 RL 期间）持续获得能力提升，没有出现明显的饱和迹象。

So far, M4 has delivered broad advances in coding and agentic capabilities:

> **译**：迄今为止，M4 在编程和智能体能力方面带来了广泛的提升：

- •

Agentic Coding. M4 delivers functionally correct and maintainable solutions, from everyday issue resolution to end-to-end application development, with strong performance on FrontierCode-AA 2.0, ProgramBench, and Vibe Code Bench. Its capabilities also extend to design, as demonstrated on Code Arena (WebDev Overall) and Design Arena (HTML). Beyond web interfaces and SVG, M4 uses code as a unified interface to produce complex artifacts across 3D modeling, game development, and video generation.

> **译**：智能体编程（Agentic Coding）。M4 能够提供功能正确且可维护的解决方案，从日常问题解决到端到端应用开发，并在 FrontierCode-AA 2.0、ProgramBench 和 Vibe Code Bench 上表现出强劲的性能。正如在 Code Arena (WebDev Overall) 和 Design Arena (HTML) 上所展示的那样，其能力还延伸到了设计领域。除了网页界面和 SVG 之外，M4 还将代码用作统一接口，在 3D 建模、游戏开发和视频生成等领域产出复杂的构件。

- •

Research & Systems Engineering. M4 combines deep reasoning, strategic planning, and long-horizon execution to tackle complex research and systems engineering tasks. Its performance on Posttrain Bench v1.2, Terminal Bench Science, and RSI-Infra Bench complements broader improvements across data processing, model training, kernel optimization, and challenging terminal-based workflows.

> **译**：研究与系统工程（Research & Systems Engineering）。M4 结合了深度推理、战略规划和长程执行，以应对复杂的研究和系统工程任务。它在 Posttrain Bench v1.2、Terminal Bench Science 和 RSI-Infra Bench 上的表现，与数据处理、模型训练、算子（kernel）优化以及具有挑战性的终端工作流等方面的广泛改进相得益彰。

- •

General Agent Capabilities. M4 demonstrates strong performance on Agent Arena and OSWorld v2.1, with improved adaptability and tool-use accuracy in complex agent environments. It delivers higher-quality outputs across knowledge-work tasks and reliably executes long-horizon desktop workflows across multiple applications, combining GUI interaction with tool use.

> **译**：通用智能体能力。M4 在 Agent Arena 和 OSWorld v2.1 上展现出强劲的性能，在复杂的智能体环境中具备更强的适应性与工具调用准确率。它在知识工作任务中能够输出更高质量的结果，并能在多个应用程序之间跨长程可靠地执行桌面工作流，将 GUI 交互与工具使用有机结合。

- •

Finance & Business. M4 applies its agentic capabilities to specialized financial and business workflows, with strong performance on Finance Agent v2, Frontier Finance, and Banker Tool Bench, as well as Tax Agent Bench and YC-Bench.

> **译**：金融与商业。M4 将其智能体能力应用于专门的金融与商业工作流中，在 Finance Agent v2、Frontier Finance、Banker Tool Bench 以及 Tax Agent Bench 和 YC-Bench 上均表现出优异的性能。

As shown in Figure 2, through the co-design of systems, model architectures, data, and algorithms, we can efficiently leverage a diverse set of accelerators for model development, while continuing to push the RL scaling frontier and hence the model intelligence.

> **译**：如图 2 所示，通过对系统、模型架构、数据以及算法进行协同设计（Co-design），我们能够高效利用多样化的加速器来进行模型开发，同时持续推动强化学习（RL）扩展定律（Scaling Frontier）的边界，进而提升模型的智能水平。

## 2 Architecture

### 2.1 MiniMax Sparse Attention 2 (MSA2)

M4 employs MSA2 (Lai et al., 2026b) across all attention layers (Figure 3). MSA2 retains the two-branch paradigm of MSA (Lai et al., 2026a), where a lightweight Index Branch scores the causal context at block granularity to select a sparse subset of key-value blocks, and a Main Branch computes exact softmax attention over the selected tokens. To overcome the KV-cache capacity, kernel arithmetic intensity, and long-context indexing bottlenecks of MSA, MSA2 introduces four architectural advances: (1) shared-KV Multi-Query Attention (MQA) (Shazeer, 2019) with rotary-free values, (2) fine-grained block-sparse attention, (3) a compressed multi-head indexer, and (4) indexer lookahead. We formulate MSA2 below and defer the roofline analyses and system co-design to Section 3.

> **译**：M4 在所有注意力层中均采用了 MSA2（Lai et al., 2026b）（如图 3 所示）。MSA2 保留了 MSA（Lai et al., 2026a）的双分支范式：其中轻量级的索引分支（Index Branch）按块（Block）粒度对因果上下文进行评分，以选择键值块的稀疏子集；主分支（Main Branch）则针对所选 token 计算精确的 softmax 注意力。为了克服 MSA 在 KV 缓存容量、算术强度（Arithmetic Intensity）以及长上下文索引方面的瓶颈，MSA2 引入了四大架构创新：（1）采用无旋转位置编码（Rotary-Free）值的共享 KV 多查询注意力（MQA）（Shazeer, 2019），（2）细粒度块稀疏注意力（Fine-Grained Block-Sparse Attention），（3）压缩的多头索引器（Compressed Multi-Head Indexer），以及（4）索引器前瞻（Indexer Lookahead）。我们在下文中阐述 MSA2 的公式推导，而 roofline 分析与系统协同设计则留待第 3 节讨论。

Figure 3: Overview of M4 architecture. Text embeddings and MiniMax ViT features are processed by stacked MSA2 and MoE layers. For n≥2n\geq 2, the Main Branch performs sparse attention on xnx_{n}, while the lookahead Index Branch uses xn−2′x^{\prime}_{n-2}, compresses index keys by 4×4\times, and selects top-kk attention blocks. The MoE router combines shared and routed experts, routing each text token to its selected experts and applying block-wise expert-choice routing to visual tokens.Shared-KV MQA and Rotary-Free Values.

> **译**：图 3：M4 架构概览。文本嵌入与 MiniMax ViT 特征由堆叠的 MSA2 和 MoE 层进行处理。对于 n ≥ 2，主分支对 x_n 执行稀疏注意力，而前瞻索引分支则使用 x'_{n-2}，将索引键压缩 4 倍，并选择 Top-k 个注意力块。MoE 路由器将共享专家和路由专家结合起来，将每个文本 token 路由到其选定的专家，并对视觉 token 应用块级专家选择路由。共享 KV MQA 与无旋转位置编码的值。

The Main Branch of MSA2 adopts MQA with Hq=128H_{q}=128 query heads sharing a single key-value head (Hk​v=1H_{kv}=1), where each token caches one shared vector 𝒄j∈ℝdh{\bm{c}}_{j}\in\mathbb{R}^{d_{h}} of dimension dh=256d_{h}=256 per layer for both key and value. Concentrating 128 query heads onto a single shared vector reduces the per-token KV footprint by 4×4\times relative to MSA while raising kernel arithmetic intensity by over an order of magnitude, amortizing softmax overhead, and reducing global gradient-accumulation traffic in the backward pass (Section 3.1). Rotary Position Embedding (RoPE) (Su et al., 2023) is applied to dR=64d_{R}=64 dimensions of each head, partitioning 𝒄j{\bm{c}}_{j} into rotary and non-rotary subspaces 𝒄jR∈ℝdR{\bm{c}}^{R}_{j}\in\mathbb{R}^{d_{R}} and 𝒄jN∈ℝdh−dR{\bm{c}}^{N}_{j}\in\mathbb{R}^{d_{h}-d_{R}}:

> **译**：MSA2 的主分支采用 MQA，其中 H_q = 128 个查询头共享单个键值头（H_kv = 1）。在每一层中，每个 token 缓存一个维度为 d_h = 256 的共享向量 c_j ∈ ℝ^{d_h}（同时用于键和值）。将 128 个查询头集中到一个共享向量上，使每个 token 的 KV 占用空间相比 MSA 减少了 4 倍，同时将内核算术强度提高了逾一个数量级，摊销了 softmax 开销，并减少了反向传播过程中的全局梯度累积流量（第 3.1 节）。旋转位置编码（RoPE）（Su et al., 2023）被应用于每个头中 d_R = 64 维度的空间，将 c_j 划分为旋转与非旋转子空间 c_j^R ∈ ℝ^{d_R} 和 c_j^N ∈ ℝ^{d_h - d_R}：

 |  | 𝒄j=[𝒄jR;𝒄jN],𝒌j=[𝑹j​𝒄jR;𝒄jN],𝒗j=𝒄jN∈ℝdh−dR,{\bm{c}}_{j}=[{\bm{c}}^{R}_{j};{\bm{c}}^{N}_{j}],\qquad{\bm{k}}_{j}=[{\bm{R}}_{j}{\bm{c}}^{R}_{j};{\bm{c}}^{N}_{j}],\qquad{\bm{v}}_{j}={\bm{c}}^{N}_{j}\in\mathbb{R}^{d_{h}-d_{R}}, |  | (1)

where 𝑹j{\bm{R}}_{j} denotes the rotary transformation at position jj. If the value instead reused the full rotated vector 𝒌j{\bm{k}}_{j}, the attention output would inherit absolute positional information; DeepSeek-V4 (DeepSeek-AI, 2026b) cancels this term via VO-RoPE (Su, 2025) by inversely rotating the output rotary subspace. Such cancellation holds only in exact arithmetic: when intermediate representations are stored in BF16 or FP8 between the two rotations, outlier channels within a rotary pair cause irreversible rounding errors, particularly on self-attended positions (j=ij=i) where trailing-token value gradients suffer severe relative error. Restricting 𝒗j{\bm{v}}_{j} to the 192192 non-rotary dimensions avoids any inverse rotation while retaining the full 256-dimensional key without increasing the shared-KV footprint.

> **译**：其中 R_j 表示位置 j 处的旋转变换。如果值改为复用完整旋转后的向量 k_j，则注意力输出将继承绝对位置信息；DeepSeek-V4（DeepSeek-AI, 2026b）通过 VO-RoPE（Su, 2025）对输出旋转子空间进行逆向旋转来抵消这一项。这种抵消仅在精确算术下成立：当两个旋转之间的中间表示以 BF16 或 FP8 存储时，旋转对内的异常通道会导致不可逆的舍入误差，特别是在自注意力位置（j = i）上，尾随 token 的值梯度会遭受严重的相对误差。将 v_j 限制在 192 维的非旋转维度中，既避免了任何逆向旋转，又保留了完整的 256 维键，且未增加共享 KV 的占用空间。

Fine-Grained Block-Sparse Attention.

> **译**：细粒度块稀疏注意力。

The causal context is partitioned into contiguous blocks ℬb\mathcal{B}_{b} of BkB_{k} tokens. For each query token ii, the Index Branch selects a set 𝒜i\mathcal{A}_{i} of kk blocks shared across all HqH_{q} query heads, and the Main Branch computes exact softmax attention over the selected tokens:

> **译**：因果上下文被划分为包含 B_k 个 token 的连续块 ℬ_b。对于每个查询 token i，索引分支会选择一组在所有 H_q 个查询头之间共享的块 𝒜_i，而主分支则针对所选 token 计算精确的 softmax 注意力：

 |  | 𝒐h,i=∑j∈𝒮isoftmaxj∈𝒮i(⟨𝒒h,i,𝒌j⟩dh)𝒗j,𝒮i={j:j≤i,j∈⋃b∈𝒜iℬb},{\bm{o}}_{h,i}=\sum_{j\in\mathcal{S}_{i}}\operatorname{softmax}_{j\in\mathcal{S}_{i}}\!\Big(\frac{\langle{\bm{q}}_{h,i},{\bm{k}}_{j}\rangle}{\sqrt{d_{h}}}\Big)\,{\bm{v}}_{j},\qquad\mathcal{S}_{i}=\left\{j:j\leq i,\ j\in\bigcup_{b\in\mathcal{A}_{i}}\mathcal{B}_{b}\right\}, |  | (2)

where 𝒒h,i∈ℝdh{\bm{q}}_{h,i}\in\mathbb{R}^{d_{h}} is the hh-th query head after per-head normalization and partial RoPE, and the HqH_{q} head outputs are concatenated and projected back to the hidden size. Whereas MSA relied on large blocks (Bk=128B_{k}=128, k=16k=16) to sustain kernel arithmetic intensity (Lai et al., 2026a), shared-KV MQA achieves high compute density across the query-head dimension independently of the block size. This decoupling allows MSA2 to set Bk=16B_{k}=16 and k=128k=128, retaining the 2,048-token attention budget at an 8×8\times finer selection granularity to capture dispersed relevant tokens more precisely. Conversely, compared with token-level selection (Bk=1B_{k}=1), retaining a 16-token block avoids severe indexing and I/O fragmentation: it substantially shrinks the candidate pool and index bit-width for long-context top-kk selection, while ensuring contiguous memory segments that align with hardware transfer granularities across both HBM and offloaded SSD storage (Sections 3.1 and 3.3).

> **译**：其中 q_{h,i} ∈ ℝ^{d_h} 是经过逐头归一化和部分 RoPE 之后的第 h 个查询头，H_q 个头的输出被拼接并投影回隐藏层大小。鉴于 MSA 依赖较大的块（B_k = 128, k = 16）来维持内核算术强度（Lai et al., 2026a），共享 KV MQA 在查询头维度上实现了高计算密度，且独立于块大小。这种解耦使得 MSA2 能够将 B_k = 16 且 k = 128，在 8 倍更细的选择粒度下保留 2,048 个 token 的注意力预算，从而更精准地捕获分散的相关 token。相反，与 token 级选择（B_k = 1）相比，保留 16 个 token 的块避免了严重的索引和 I/O 碎片化：它大幅缩减了长上下文 Top-k 选择的候选池和索引位宽，同时确保了跨 HBM 和卸载 SSD 存储与硬件传输粒度对齐的连续内存段（第 3.1 节和第 3.3 节）。

Compressed Multi-Head Indexer.

> **译**：压缩的多头索引器。

Because all 128 query heads share one block selection 𝒜i\mathcal{A}_{i}, the Index Branch uses HI=16H_{I}=16 index query heads alongside a single index key head of dimension dI=128d_{I}=128 to capture diverse retrieval patterns across heads. Given the indexer input 𝒙I{\bm{x}}^{I} (specified in Equation 6), index queries and keys are projected as

> **译**：由于所有 128 个查询头共享一个块选择 𝒜_i，索引分支使用了 H_I = 16 个索引查询头以及一个维度为 d_I = 128 的单索引键头，以捕获不同头之间的多样化检索模式。给定索引器输入 x^I（在公式 6 中指定），索引查询和键被投影为

 |  | [𝒒1,iI;…;𝒒HI,iI]=RoPE⁡(Norm⁡(𝑾I​Q​𝒙iI)),𝒌jI=RoPE⁡(Norm⁡(𝑾I​K​𝒙jI)),[{\bm{q}}^{I}_{1,i};\dots;{\bm{q}}^{I}_{H_{I},i}]=\mathrm{RoPE}\big(\mathrm{Norm}({\bm{W}}^{IQ}{\bm{x}}^{I}_{i})\big),\qquad{\bm{k}}^{I}_{j}=\mathrm{RoPE}\big(\mathrm{Norm}({\bm{W}}^{IK}{\bm{x}}^{I}_{j})\big), |  | (3)

with RoPE applied to dR=64d_{R}=64 of the dId_{I} dimensions. Since full-context indexing still grows quadratically in computation, MSA2 applies key-sequence compression (DeepSeek-AI, 2026b; Qiu et al., 2026), pooling each window 𝒲\mathcal{W} of four consecutive index keys within a document into one representative key via a learned per-layer query 𝒒^∈ℝdI\hat{{\bm{q}}}\in\mathbb{R}^{d_{I}}:

> **译**：其中 RoPE 应用于 d_I 维度中的 d_R = 64 维。由于全上下文索引在计算上仍然呈二次方增长，MSA2 采用了键序列压缩（DeepSeek-AI, 2026b；Qiu et al., 2026），通过学习得到的每层查询 q̂ ∈ ℝ^{d_I}，将文档内连续四个索引键的每个窗口 𝒲 池化为一个代表性键：

 |  | 𝒌¯𝒲I=∑j∈𝒲wj​𝒌jI,wj=exp⁡(𝒒^⊤​𝒌jI/dI)∑t∈𝒲exp⁡(𝒒^⊤​𝒌tI/dI),\bar{{\bm{k}}}^{I}_{\mathcal{W}}=\sum_{j\in\mathcal{W}}w_{j}{\bm{k}}^{I}_{j},\qquad w_{j}=\frac{\exp\big(\hat{{\bm{q}}}^{\top}{\bm{k}}^{I}_{j}/\sqrt{d_{I}}\big)}{\sum_{t\in\mathcal{W}}\exp\big(\hat{{\bm{q}}}^{\top}{\bm{k}}^{I}_{t}/\sqrt{d_{I}}\big)}, |  | (4)

which reduces both indexer computation and key-cache storage by 4×4\times (leaving four compressed keys per 16-token block) while the Main Branch attends to uncompressed keys and values. Each candidate block bb is then scored by the maximum scaled dot product over index heads and compressed windows, and the top-kk blocks are selected:

> **译**：这使得索引器计算和键缓存存储均减少了 4 倍（每个 16 token 的块留下四个压缩键），同时主分支对未压缩的键和值进行注意力计算。随后，通过对索引头和压缩窗口取最大缩放点积来对每个候选块 b 进行评分，并选择 Top-k 个块：

 |  | score⁡(i,b)=maxh≤HI⁡max𝒲⊆ℬb​⟨𝒒h,iI,𝒌¯𝒲I⟩dI,𝒜i=TopKb​(score⁡(i,b),k),\mathrm{score}(i,b)=\max_{h\leq H_{I}}\ \max_{\mathcal{W}\subseteq\mathcal{B}_{b}}\frac{\langle{\bm{q}}^{I}_{h,i},\bar{{\bm{k}}}^{I}_{\mathcal{W}}\rangle}{\sqrt{d_{I}}},\qquad\mathcal{A}_{i}=\mathrm{TopK}_{b}\big(\mathrm{score}(i,b),\ k\big), |  | (5)

where the first block of the sequence and the local blocks of the query are always included in 𝒜i\mathcal{A}_{i}. Inference scoring thus relies solely on matrix multiplications and max reductions without exponential evaluations. During training, the Index Branch is detached from the backbone and optimized with a KL loss that aligns each index head with the averaged attention distribution of its group of Hq/HI=8H_{q}/H_{I}=8 query heads over the selected tokens.

> **译**：其中序列的第一块和查询的本地块始终包含在 𝒜_i 中。因此，推理评分仅依赖于矩阵乘法和最大值归约（Max Reductions），而无需进行指数运算。在训练期间，索引分支与主干网络分离，并使用 KL 损失进行优化，该损失使每个索引头与其对应的 H_q / H_I = 8 个查询头组在所选 token 上的平均注意力分布保持一致。

Indexer Lookahead.

> **译**：索引器前瞻。

To move index scoring and offloaded KV-block transfers off the decoding critical path, MSA2 computes the block selection for layer nn at layer n−mn-m, with a lookahead distance of m=2m=2. For layer n≥mn\geq m, the Index Branch takes the residual stream 𝒙n−m′{\bm{x}}^{\prime}_{n-m} of layer n−mn-m after its attention block and before its MoE block:

> **译**：为了将索引评分和卸载的 KV 块传输移出解码的关键路径，MSA2 在层 n - m 处计算层 n 的块选择，前瞻距离 m = 2。对于层 n ≥ m，索引分支获取层 n - m 在其注意力块之后、MoE 块之前的残差流 x'_{n-m}：

 |  | 𝒙nI={RMSNormn​(𝒙n−m′),n≥m,RMSNormn​(𝒙n),n<m,{\bm{x}}^{I}_{n}=\begin{cases}\mathrm{RMSNorm}_{n}\big({\bm{x}}^{\prime}_{n-m}\big),&n\geq m,\\[2.0pt] \mathrm{RMSNorm}_{n}\big({\bm{x}}_{n}\big),&n<m,\end{cases} |  | (6)

where RMSNormn\mathrm{RMSNorm}_{n} is the attention-input normalization of layer nn. Layer nn retains its own indexer parameters (𝑾I​Q{\bm{W}}^{IQ}, 𝑾I​K{\bm{W}}^{IK}, normalizations, and 𝒒^\hat{{\bm{q}}}) and still feeds 𝒙n{\bm{x}}_{n} to the Main Branch, while the first mm layers (n<mn<m) use their own attention inputs without lookahead. Tapping the pre-MoE state 𝒙n−2′{\bm{x}}^{\prime}_{n-2} provides a scheduling window of two MoE blocks and one attention block to overlap indexer computation with expert-parallel communication and asynchronously prefetch selected KV blocks from host memory or SSDs (Figure 11).

> **译**：其中 \(\mathrm{RMSNorm}_{n}\) 是第 \(n\) 层的注意力输入归一化。第 \(n\) 层保留其自身的索引器参数（\(\bm{W}^{IQ}\)、\(\bm{W}^{IK}\)、归一化及 \(\hat{\bm{q}}\)），并仍将 \(\bm{x}_{n}\) 输入主分支，而前 \(m\) 层（\(n<m\)）则使用其自身的注意力输入且不进行超前预测。抓取 MoE 之前的状态 \(\bm{x}'_{n-2}\) 提供了一个包含两个 MoE 块和一个注意力块的调度窗口，从而将索引器计算与专家并行通信重叠，并从主机内存或 SSD 异步预取选定的 KV 块（图 11）。

Figure 4: Vision pathway of M4. Images and video frames are resized to multiples of 28 pixels, grouped into 2×14×142\times 14\times 14 spatio-temporal patches, encoded by a 32-layer ViT with 3D RoPE, projected and merged 2×22\times 2 into language-model tokens, and interleaved with text.

> **译**：图 4：M4 的视觉通路。图像和视频帧被调整大小为 28 像素的整数倍，分组为 \(2\times 14\times 14\) 的时空补丁，由配备 3D 旋转位置编码的 32 层 ViT 进行编码，以 \(2\times 2\) 的比例进行投影和合并后转化为语言模型 Token，并与文本交错排列。

### 2.2 Multimodal Architecture

M4 is a native multimodal model jointly trained on text, images, and videos from the outset of pretraining. Its visual pathway processes images and videos within a unified spatiotemporal framework. It supports dynamic input resolutions, uses a Vision Transformer (ViT) with cross-frame attention and 3D rotary position embeddings, and compresses visual tokens along both spatial and temporal dimensions. The resulting continuous visual embeddings are interleaved with text embeddings in a single input sequence and processed by a shared backbone (Figure 4).

> **译**：M4 是一个原生多模态模型，在预训练之初便联合训练了文本、图像和视频。其视觉通路在一个统一的时空框架内处理图像和视频。它支持动态输入分辨率，采用带有跨帧注意力和 3D 旋转位置编码的视觉 Transformer（ViT），并在空间和时间维度上压缩视觉 Token。生成的连续视觉嵌入与文本嵌入在单个输入序列中交错排列，并由共享的主干网络进行处理（图 4）。

Dynamic-Resolution Input.

> **译**：动态分辨率输入。

We support dynamic-resolution inputs for images and videos. During training, each image or sampled video frame is resized to approximately preserve its aspect ratio, subject to a data-source-specific maximum pixel budget. The resized height and width are aligned to multiples of 2828 pixels, corresponding to the 14×1414\times 14 patch size and the 2×22\times 2 spatial merge window.

> **译**：我们支持图像和视频的动态分辨率输入。在训练期间，每个图像或采样的视频帧都会被调整大小，以大致保持其宽高比，并受限于数据源特定的最大像素预算。调整大小后的高度和宽度均对齐到 28 像素的整数倍，这对应于 \(14\times 14\) 的补丁大小和 \(2\times 2\) 的空间合并窗口。

Vision Encoder.

> **译**：视觉编码器。

Our MiniMax ViT follows the backbone dimensions of ViT-H (Dosovitskiy et al., 2021) and contains approximately 631M parameters. Its Transformer blocks use GELU feed-forward layers, with pre-LayerNorm and residual connections around both the attention and feed-forward sublayers. The linear projections in both sublayers include biases. The encoder uses neither absolute positional embeddings nor a class token. Self-attention is bidirectional within each visual segment. Each image forms one segment, while videos are partitioned into segments containing at most Fmax=4F_{\max}=4 compressed frames, corresponding to at most 88 sampled input frames. A video segment also does not cross boundaries with text or images. All patches within a segment attend jointly across spatial locations and temporal groups, enabling cross-frame interactions while preventing attention across segment boundaries. For frames sharing a resized resolution of H×WH\times W, each segment contains at most Fmax​(H/14)​(W/14)F_{\max}(H/14)(W/14) encoder patches. Segments are packed with explicit boundaries and processed using variable-length attention, allowing different resolutions and frame counts within the same batch.

> **译**：我们的 MiniMax ViT 遵循 ViT-H（Dosovitskiy 等人，2021 年）的主干维度，包含大约 6.31 亿个参数。其 Transformer 块使用 GELU 前馈层，在注意力和前馈子层周围均采用 Pre-LayerNorm 和残差连接。两个子层中的线性投影均包含偏置。该编码器既不使用绝对位置嵌入，也不使用类别 Token（class token）。在每个视觉片段内，自注意力是双向的。每个图像构成一个片段，而视频则被划分为包含最多 \(F_{\max}=4\) 个压缩帧的片段，对应于最多 88 个采样的输入帧。视频片段也不会跨越与文本或图像的边界。片段内的所有补丁在空间位置和时间组之间进行联合注意力计算，从而实现跨帧交互，同时防止跨片段边界的注意力。对于共享调整后分辨率 \(H\times W\) 的帧，每个片段最多包含 \(F_{\max}(H/14)(W/14)\) 个编码器补丁。片段采用显式边界打包，并使用变长注意力进行处理，从而允许在同一批次中使用不同的分辨率和帧数。

3D Rotary Position Embedding.

> **译**：3D 旋转位置编码。

Each encoder patch is assigned a coordinate (t,h,w)(t,h,w), where hh and ww denote its spatial indices on the 1414-pixel patch grid, and tt denotes the index of its compressed frame within the visual segment. Static images use t=0t=0, while video segments use consecutive temporal indices starting from zero. We apply RoPE to queries and keys along the temporal, height, and width axes. Within each 8080-dimensional attention head, 2626 rotary dimensions are allocated to each axis, while the remaining 22 dimensions are left unchanged. Each axis uses the frequencies

> **译**：每个编码器补丁被分配一个坐标 \((t,h,w)\)，其中 \(h\) 和 \(w\) 表示其在 14 像素补丁网格上的空间索引，\(t\) 表示其压缩帧在视觉片段内的索引。静态图像使用 \(t=0\)，而视频片段则使用从零开始的连续时间索引。我们沿时间、高度和宽度轴对查询和键应用 RoPE。在每个 80 维的注意力头中，有 26 个旋转维度分配给每个轴，其余 2 个维度保持不变。每个轴使用以下频率：

 |  | θj=10000−2j/26,j=0,…,12,\theta_{j}=10000^{-2j/26},\qquad j=0,\ldots,12, |  | (7)

with rotation angles t​θjt\theta_{j}, h​θjh\theta_{j}, and w​θjw\theta_{j} for the corresponding coordinate axes. This formulation makes the positional contribution to query–key interactions depend on relative temporal and spatial offsets. Computing rotations directly from grid coordinates supports variable resolutions and aspect ratios without interpolating learned positional embeddings. Temporal indices restart at each segment boundary, while cross-segment ordering is preserved through the placement of visual embeddings in the language-model input sequence.

> **译**：对应坐标轴的旋转角度分别为 \(t\theta_{j}\)、\(h\theta_{j}\) 和 \(w\theta_{j}\)。这种公式使得位置对查询-键交互的贡献取决于相对的时间和空间偏移。直接从网格坐标计算旋转支持可变分辨率和宽高比，而无需对学习到的位置嵌入进行插值。时间索引在每个片段边界处重新开始，同时通过视觉嵌入在语言模型输入序列中的放置来保持跨片段的顺序。

Spatio-Temporal Token Compression.

> **译**：时空 Token 压缩。

Temporal compression takes place at the encoder input. Within each video segment, we group consecutive sampled frames into pairs, repeating the final frame if the frame count is odd. For a static image, we form a pair from two copies of the image. At each spatial patch location, we flatten the RGB values in the 2×14×142\times 14\times 14 spatiotemporal volume and apply a bias-free linear projection. This projection is equivalent to a 3D convolution with kernel size and stride 2×14×142\times 14\times 14. The encoder represents each frame pair as a single grid of patch embeddings, which we call a compressed frame. Spatial compression takes place at the encoder output. Patches are serialized in (t,hblk,wblk,hm,wm)(t,h_{\mathrm{blk}},w_{\mathrm{blk}},h_{m},w_{m}) order, where (hm,wm)(h_{m},w_{m}) indexes a position within a 2×22\times 2 merge window. The four outputs for each window are therefore consecutive. A GELU MLP projects each encoder output 𝐡i\mathbf{h}_{i} to the language-model width. We concatenate the four projected vectors and fuse them with a second GELU MLP, giving

> **译**：时间压缩发生在编码器输入端。在每个视频片段内，我们将连续采样的帧分组为对，如果帧数为奇数，则重复最后一帧。对于静态图像，我们由图像的两个副本构成一对。在每个空间补丁位置，我们将 \(2\times 14\times 14\) 时空体积中的 RGB 值展平，并应用无偏置线性投影。该投影等效于内核大小和步幅为 \(2\times 14\times 14\) 的 3D 卷积。编码器将每一帧对表示为单个补丁嵌入网格，我们称之为压缩帧。空间压缩发生在编码器输出端。补丁按 \((t,h_{\mathrm{blk}},w_{\mathrm{blk}},h_{m},w_{m})\) 顺序序列化，其中 \((h_{m},w_{m})\) 索引 \(2\times 2\) 合并窗口内的位置。因此，每个窗口的四个输出是连续的。GELU MLP 将每个编码器输出 \(\mathbf{h}_{i}\) 投影到语言模型宽度。我们连接四个投影向量，并使用第二个 GELU MLP 将其融合，得到：

 |  | 𝐳i=MLPproj​(𝐡i),𝐞m=MLPmerge​([𝐳4​m,…,𝐳4​m+3]).\mathbf{z}_{i}=\mathrm{MLP}_{\mathrm{proj}}(\mathbf{h}_{i}),\qquad\mathbf{e}_{m}=\mathrm{MLP}_{\mathrm{merge}}\bigl([\mathbf{z}_{4m},\ldots,\mathbf{z}_{4m+3}]\bigr). |  | (8)

Each fused embedding corresponds to a 28×2828\times 28 input region in an image or the same region across two video frames. Relative to one token per 14×1414\times 14 patch per input frame, this gives a 4×4\times reduction for images and an 8×8\times reduction for full video frame pairs. In the decoder sequence, the fused embeddings fill the visual placeholder positions in order. Image boundary special tokens delimit the visual token sequence of each image or compressed video frame. We omit textual video timestamps during pretraining. The decoder applies its standard 1D RoPE across the full sequence, including visual segments and intervening text.

> **译**：每个融合嵌入对应于图像中的 \(28\times 28\) 输入区域，或者两个视频帧中的相同区域。相对于每个输入帧每个 \(14\times 14\) 补丁一个 Token，这使得图像的压缩比例达到 \(4\times\)，完整视频帧对的压缩比例达到 \(8\times\)。在解码器序列中，融合嵌入按顺序填充视觉占位符位置。图像边界特殊Token界定了每个图像或压缩视频帧的视觉 Token 序列。我们在预训练期间省略了文本视频时间戳。解码器在整个序列（包括视觉片段和中间文本）上应用其标准的 1D RoPE。

### 2.3 Muon Optimizer

We use Muon (Jordan et al., 2024) throughout training, adapting its update scaling, parameter selection, and matrix orthogonalization to our training setup. These adaptations ensure stable updates across the model’s heterogeneous parameter groups and yield stronger downstream performance.

> **译**：我们在整个训练过程中使用 Muon（Jordan 等人，2024 年），使其更新缩放、参数选择和矩阵正交化适应我们的训练设置。这些适应确保了模型异构参数组之间的稳定更新，并带来了更强的下游性能。

Update Scaling and Attention Stability.

> **译**：更新缩放与注意力稳定性。

We scale the orthogonalized update for each m×nm\times n matrix by 0.2​max⁡(m,n)0.2\sqrt{\max(m,n)}(Liu et al., 2025). This targets the update root-mean-square (RMS) magnitude of approximately 0.20.2 observed for our AdamW (Loshchilov and Hutter, 2019) parameters, facilitating hyperparameter tuning. We combine Muon with per-head QK-Norm (Henry et al., 2020) to normalize query and key magnitudes.

> **译**：我们对每个 \(m\times n\) 矩阵的正交化更新按 \(0.2\sqrt{\max(m,n)}\) 进行缩放（Liu 等人，2025 年）。这针对的是为我们的 AdamW（Loshchilov 和 Hutter，2019 年）参数观察到的约 \(0.2\) 的更新均方根（RMS）幅度，从而简化了超参数调优。我们将 Muon 与逐头 QK-Norm（Henry 等人，2020 年）相结合，以归一化查询和键的幅度。

Parameter Selection.

> **译**：参数选择。

Muon updates all two-dimensional matrix parameters except embeddings, the language-model heads, and ViT parameters. These exceptions and non-matrix parameters use AdamW. We initialize M4’s vision encoder with a ViT pretrained using AdamW. During pretraining, we retain AdamW for the ViT, as switching to Muon degrades downstream performance.

> **译**：Muon 更新所有二维矩阵参数，但不包括嵌入、语言模型头和 ViT 参数。这些例外项和非矩阵参数使用 AdamW。我们用使用 AdamW 预训练的 ViT 初始化 M4 的视觉 encoder。在预训练期间，我们为 ViT 保留 AdamW，因为切换到 Muon 会降低下游性能。

Semantic Matrix Boundaries.

> **译**：语义矩阵边界。

We separate the QKV projections by head, MLP fc1 into gate and up projections, MTP embedding-hidden fusion projection into embedding projection and hidden projection, and the MSA2 index-query projection by head. Each block is orthogonalized and rescaled using its own dimensions before being reassembled.

> **译**：我们将 QKV 投影按头分离，将 MLP fc1 分离为门控（gate）和上升（up）投影，将 MTP 嵌入-隐藏融合投影分离为嵌入投影和隐藏投影，并将 MSA2 索引-query 投影按头分离。每个块在重新组装之前，都使用其自身的维度进行正交化和重新缩放。

Small singular values.

> **译**：小的奇异值。

Even with 10 Polar Express iterations (Amsel et al., 2026) under TF32, the update RMS in a few early and late layers remains substantially below 0.20.2. Their momentum matrices contain very small normalized singular values that the iteration does not bring sufficiently close to 1. We develop a 10-step Newton-Schulz schedule (Table 3 in Appendix C) that amplifies these smaller singular values while retaining comparable accuracy near 11. Figure 5 compares this schedule with Polar Express and the hybrid schedule used in DeepSeek-V4 (DeepSeek-AI, 2026b). The new schedule maps normalized singular values as small as 10−510^{-5} close to 11 and brings the observed update RMS of all Muon parameters close to 0.20.2.

> **译**：即便在 TF32 下使用 10 次 Polar Express 迭代（Amsel et al., 2026），少数前几层和后几层的更新 RMS 依然明显低于 0.2。其动量矩阵包含非常小的归一化奇异值，而该迭代无法将其拉得足够接近 1。我们开发了一个 10 步的牛顿-舒尔茨调度方案（附录 C 中的表 3），它能放大这些较小的奇异值，同时在 1 附近保持相当的精度。图 5 将该调度方案与 Polar Express 以及 DeepSeek-V4 中使用的混合调度方案（DeepSeek-AI, 2026b）进行了比较。新方案将小至 \(10^{-5}\) 的归一化奇异值映射到接近 1 的位置，并使所有 Muon 参数的观测更新 RMS 接近 0.2。

Figure 5: Left: the M4 schedule maps singular values as small as 10−510^{-5} close to 11. Right: precision around one is similar for all three schedules under TF32.

> **译**：图 5：左图：M4 调度方案将小至 \(10^{-5}\) 的奇异值映射到接近 1 的位置。右图：在 TF32 下，三种调度方案在 1 附近的精度相似。

### 2.4 Additional Architectural Details

#### 2.4.1 Modality-Separated MoE Load Balancing

Text Routing and Stateful Load Balancing.

> **译**：文本路由与状态感知负载均衡。

For text tokens, M4 uses per-expert routing biases to balance expert loads (Wang et al., 2024). Let si,e=σ⁡(ℓi,e)s_{i,e}=\sigma(\ell_{i,e}) denote the bias-free affinity of token ii for expert ee. The router selects kk experts according to the bias-adjusted scores si,e+bes_{i,e}+b_{e}, while the routing weights are computed by renormalizing the bias-free scores over the selected experts:

> **译**：对于文本 token，M4 使用每个专家专属的路由偏置来平衡专家负载（Wang et al., 2024）。设 \(s_{i,e}=\sigma(\ell_{i,e})\) 表示 token \(i\) 对于专家 \(e\) 的无偏置亲和度。路由器根据偏置调整后的得分 \(s_{i,e}+b_{e}\) 选择 \(k\) 个专家，而路由权重则是通过对所选专家上的无偏置得分进行重新归一化计算得出的：

 |  | ℰi=TopKe​(si,e+be,k),gi,e=γ​si,e∑e′∈ℰisi,e′,e∈ℰi.\mathcal{E}_{i}=\mathrm{TopK}_{e}\big(s_{i,e}+b_{e},\ k\big),\qquad g_{i,e}=\gamma\frac{s_{i,e}}{\sum_{e^{\prime}\in\mathcal{E}_{i}}s_{i,e^{\prime}}},\quad e\in\mathcal{E}_{i}. |  | (9)

We further regulate the update magnitude of beb_{e} using a bounded signed imbalance counter. If the imbalance persists in the same direction across consecutive steps, the counter increases and the update step grows up to a preset cap. When the direction reverses, we apply a corrective update and reset the counter.

> **译**：我们进一步使用有界的带符号不平衡计数器来调节 \(b_{e}\) 的更新幅度。如果这种不平衡在连续的步骤中沿同一方向持续存在，计数器就会增加，并且更新步长会增大，直到达到预设的上限。当方向反转时，我们应用修正更新并重置计数器。

Block-Wise Expert Choice for Vision.

> **译**：面向视觉的块级专家选择。

The similarity among visual tokens can cause them to share routing destinations and concentrate on a small subset of experts, creating expert hotspots, especially during long-context training. We address this issue through block-wise expert-choice routing, which bounds each expert’s visual load while avoiding causal leakage. A visual blockℬ\mathcal{B} is defined as a maximal contiguous span of visual tokens. Within each block, every expert independently selects the cℬc_{\mathcal{B}} tokens with the highest bias-free affinity scores. The selected scores are normalized over experts for each token:

> **译**：视觉 token 之间的相似性可能导致它们共享路由目的地并集中在一小部分专家上，从而产生专家热点，特别是在长文本训练期间。我们通过块级专家选择路由来解决这个问题，该路由在限制每个专家视觉负载的同时避免了因果泄漏。视觉块 \(\mathcal{B}\) 定义为视觉 token 的最大连续跨度。在每个块内，每个专家独立选择无偏置亲和度得分最高的 \(c_{\mathcal{B}}\) 个 token。所选得分针对每个 token 的专家进行归一化：

 |  | cℬ=min(⌈k​|ℬ|E⌉,|ℬ|),𝒮e=TopKi∈ℬ(si,e,cℬ),gi,eEC=γsi,e∑e′:i∈𝒮e′si,e′,i∈𝒮e.c_{\mathcal{B}}=\min\left(\left\lceil\frac{k|\mathcal{B}|}{E}\right\rceil,|\mathcal{B}|\right),\quad\mathcal{S}_{e}=\mathrm{TopK}_{i\in\mathcal{B}}\big(s_{i,e},c_{\mathcal{B}}\big),\quad g^{\mathrm{EC}}_{i,e}=\gamma\frac{s_{i,e}}{\sum_{e^{\prime}:i\in\mathcal{S}_{e^{\prime}}}s_{i,e^{\prime}}},\quad i\in\mathcal{S}_{e}. |  | (10)

Gates for unselected token–expert pairs are zero. To prevent visual token distributions from perturbing the text routing state, only text tokens contribute to the expert load statistics that drive the bias update beb_{e} and the auxiliary load-balancing loss.

> **译**：未选定的 token-专家对的门控值为零。为了防止视觉 token 分布扰乱文本路由状态，只有文本 token 参与驱动偏置更新 \(b_{e}\) 和辅助负载均衡损失的专家负载统计。

#### 2.4.2 Quantization Aware Training

We apply quantization-aware training (QAT) starting from the 1M-token mid-training stage and continuing through SFT and RL. Training forward passes, RL rollouts, and inference deployment share the same quantization scheme, allowing the model to adapt to low-precision computation throughout these stages. Linear transformations in routed MoE experts use block-scaled FP4 quantization. We use one-dimensional (1D) block-wise quantization without randomized Hadamard transforms. Supported non-routed-expert linears in the FP8 scope include attention projections and shared-expert linears. For FP4 linears, per-token scaling and FP4 packing are fused to avoid intermediate memory traffic. Linear layers execute BF16 backward GEMMs using dequantized forward operands. This keeps backward computation consistent with the quantized forward pass. Sparse attention uses FP8 E4M3 qkv without block scaling. Both indexer queries and keys undergo block-scaled FP4 quantization. Their dequantized representations are used for BF16 score computation, exposing sparse selection to index quantization error during training. For the value gradient, backward reconstructs the probability operand PP from recomputed scores, log-sum-exp, and replayed scaling statistics, reproducing forward scaling and FP8 rounding. We use a forward–backward precision-matching idea similar to that in Attn-QAT (Zhang et al., 2026a).

> **译**：我们从 1M token 的中期训练阶段开始应用量化感知训练（QAT），并贯穿 SFT 和 RL 阶段。训练前向传播、RL 采样和推理部署共享相同的量化方案，使模型能够在这些阶段中适应低精度计算。路由 MoE 专家中的线性变换使用块缩放的 FP4 量化。我们使用一维（1D）块级量化，不采用随机哈达玛变换。FP2 范围内的支持性非路由专家线性层包括注意力投影和共享专家线性层。对于 FP4 线性层，每个 token 的缩放和 FP4 打包被融合，以避免中间内存流量。线性层使用反量化的前向操作数执行 BF16 反向 GEMM。这保持了反向计算与量化前向传播的一致性。稀疏注意力使用没有块缩放的 FP8 E4M3 qkv。索引器查询和键都经过块缩放的 FP4 quantization（FP4 量化）。它们的反量化表示用于 BF16 得分计算，在训练期间将稀疏选择暴露于索引量化误差中。对于值梯度，反向传播从重新计算的得分、log-sum-exp 和重播的缩放统计信息中重建概率操作数 \(P\)，从而重现前向缩放和 FP8 四舍五入。我们使用了类似于 Attn-QAT（Zhang et al., 2026a）的前向-反向精度匹配思想。

#### 2.4.3 Draft Model

We equip M4 with a single multi-token prediction (MTP) module that is trained from scratch jointly with the main model, following the MTP design of our MiniMax-M2 series (Chen et al., 2026), to speed up the convergence of the main model. We then replace the MTP module with a five-layer dense DSpark draft model (Cheng et al., 2026), which is trained jointly with the main model from the 1M-token long-context training stage through all post-training stages. Following DeepSeek-V4.1-Flash (DeepSeek-AI, 2026a), the gradients of the DSpark loss are not backpropagated into the main model, so that the draft model is optimized independently and cannot perturb the representations learned by the main model.

> **译**：我们为 M4 配备了一个单一的多 token 预测（MTP）模块，该模块遵循我们的 MiniMax-M2 系列（Chen et al., 2026）的 MTP 设计，与主模型从头开始联合训练，以加速主模型的收敛。然后，我们用一个五层稠密的 DSpark 草稿模型（Cheng et al., 2026）替换 MTP 模块，该草稿模型从 1M token 的长文本训练阶段开始一直到所有后训练阶段与主模型联合训练。按照 DeepSeek-V4.1-Flash（DeepSeek-AI, 2026a）的做法，DSpark 损失的梯度不反向传播到主模型中，从而使草稿模型能够独立优化，而不会扰乱主模型学到的表征。

#### 2.4.4 Positional Encoding

All text and visual tokens use unified 1D positions in the language-model backbone, with RoPE (Su et al., 2023) applied to a subset of channels in each head while leaving the remaining channels position-free. For long-context extension, we rescale rotary frequencies using YaRN (Peng et al., 2024). We omit YaRN’s attention temperature scaling because the number of tokens selected by MSA2 does not grow with sequence length. In addition, the Main Branch and the Index Branch share the same rescaled frequencies.

> **译**：所有文本和视觉 token 在语言模型主干中均使用统一的 1D 位置，并将 RoPE（Su et al., 2023）应用于每个头中的一部分通道，同时其余通道保持无位置。为了进行长文本扩展，我们使用 YaRN（Peng et al., 2024）重新缩放旋转频率。我们省略了 YaRN 的注意力温度缩放，因为 MSA2 选择的 token 数量不会随序列长度而增长。此外，主分支和索引分支共享相同的重新缩放频率。

## 3 General Infrastructures

### 3.1 System Design for MSA2

Figure 6: Relative sparse attention kernel TFLOP/s for QSA, GLM DSA, DeepSeek-V4-Pro Compressed Sparse Attention (CSA), MSA, and MSA2 (MSA = 1×1\times). Left: BF16 training. Right: FP8 prefill and decode.

> **译**：图 6：QSA、GLM DSA、DeepSeek-V4-Pro 压缩稀疏注意力（CSA）、MSA 和 MSA2（MSA = \(1\times\)）的相对稀疏注意力内核 TFLOP/s。左图：BF16 训练。右图：FP8 预填充和解码。

Selecting fewer tokens does not necessarily make sparse attention faster. Sparsity reduces useful attention computation, but execution time still depends on memory traffic and matrix computation efficiency. Limited KV reuse lowers arithmetic intensity, while underutilized MMA tiles and additional computation from padding or masking can diminish the benefits of sparsity. MSA2 is designed to align with GPU hardware characteristics, accounting for data reuse, MMA shapes, and the relative costs of MMA and special-function unit (SFU) operations. We examine four design choices in order: the Q/KV head ratio, head dimension, shared-KV representation, and KV block size.

> **译**：选择较少的 token 并不一定使稀疏注意力更快。稀疏性减少了有用的注意力计算，但执行时间仍然取决于内存流量和矩阵计算效率。有限的 KV 复用降低了算术强度，而未充分利用的 MMA 瓦片以及来自填充或掩码的额外计算可能会削弱稀疏性的优势。MSA2 旨在与 GPU 硬件特性保持一致，考虑了数据复用、MMA 形状以及 MMA 和特殊函数单元（SFU）操作的相对成本。我们依次检查四个设计选择：Q/KV 头比例、头维度、共享 KV 表征和 KV 块大小。

Q/KV head ratio.

> **译**：Q/KV 头比例。

In MSA2, query heads sharing a KV head at the same position also share the selected KV blocks. Packing these query heads along the row dimension of the score matrix allows them to reuse the same KV data. With too few query heads per KV head, this dimension may require padding to meet MMA shape requirements. Increasing the Q/KV head ratio therefore boosts both KV reuse and MMA tile utilization.

> **译**：在 MSA2 中，在同一位置共享一个 KV 头的查询头也共享所选的 KV 块。将这些查询头沿得分矩阵的行维度进行打包，使它们能够复用相同的 KV 数据。如果每个 KV 头的查询头太少，该维度可能需要填充以满足 MMA 形状要求。因此，增加 Q/KV 头比例可以提高 KV 复用率和 MMA 瓦片利用率。

Let NN denote the sequence length, HqH_{q} and Hk​vH_{kv} the numbers of query and KV heads, and G=Hq/Hk​vG=H_{q}/H_{kv} the Q/KV head ratio. Each query position selects kk KV blocks per KV head, with BkB_{k} tokens per block. Let dkd_{k} and dvd_{v} denote the query/key and value dimensions. Counting each multiply-accumulate as two FLOPs, the two forward matrix multiplications require

> **译**：设 \(N\) 表示序列长度，\(H_q\) 和 \(H_{kv}\) 分别表示查询头和 KV 头的数量，\(G=H_q/H_{kv}\) 为 Q/KV 头比例。每个查询位置为每个 KV 头选择 \(k\) 个 KV 块，每个块有 \(B_k\) 个 token。设 \(d_k\) 和 \(d_v\) 分别表示查询/键和值的维度。将每个乘积累加计为两个 FLOP，两个前向矩阵乘法需要

 |  | FMMA\displaystyle F_{\mathrm{MMA}} | =2​Hq​N​k​Bk​dk+2​Hq​N​k​Bk​dv\displaystyle=2H_{q}NkB_{k}d_{k}+2H_{q}NkB_{k}d_{v} |  | (11)

 |  |  | =2​Hq​N​k​Bk​(dk+dv).\displaystyle=2H_{q}NkB_{k}(d_{k}+d_{v}). |

Assuming one read per query vector, one write per output vector, and reuse of selected KV data across query heads sharing the same KV head, the memory traffic is

> **译**：假设每个查询向量进行一次读取，每个输出向量进行一次写入，并且在共享同一个 KV 头的查询头之间复用所选的 KV 数据，则内存流量为

 |  | IO=Hq​N​(sQ+sO)+Hk​v​N​k​Bk​sKV,\mathrm{IO}=H_{q}N(s_{Q}+s_{O})+H_{kv}NkB_{k}s_{\mathrm{KV}}, |  | (12)

where sQs_{Q}, sOs_{O}, and sKVs_{\mathrm{KV}} are the bytes per query vector, output vector, and selected KV token, respectively; sKVs_{\mathrm{KV}} accounts for the shared KV representation. When selected KV reads dominate,

> **译**：其中 \(s_Q\)、\(s_O\) 和 \(s_{\mathrm{KV}}\) 分别是每个查询向量、输出向量和所选 KV token 的字节数；\(s_{\mathrm{KV}}\) 占用了共享 KV 表征。当选定的 KV 读取占主导地位时，

 |  | FMMAIO≈2​G​(dk+dv)sKV.\frac{F_{\mathrm{MMA}}}{\mathrm{IO}}\approx\frac{2G(d_{k}+d_{v})}{s_{\mathrm{KV}}}. |

At fixed dimensions and precision, increasing GG raises the amount of matrix computation supported by each KV read. To increase KV reuse and meet the MMA shape requirements for efficient matrix unit execution, MSA2 uses G=128G=128.

> **译**：在固定的维度和精度下，增加 \(G\) 会提高每个 KV 读取所支持的矩阵计算量。为了增加 KV 复用并满足高效矩阵单元执行的 MMA 形状要求，MSA2 使用 \(G=128\)。

Head dimension.

> **译**：头维度。

Matrix unit throughput has grown faster than the throughput of non-matrix operations such as exponential evaluation, shifting attention bottlenecks toward softmax (Zadouri et al., 2026). Lower-precision MMA further cuts matrix-compute latency without a matching increase in SFU exponential throughput, which can limit the end-to-end speedup of low-precision inference. Across all query positions and heads, the number of score exponentials and the matrix FLOPs per exponential are

> **译**：矩阵单元吞吐量的增长速度快于指数求值等非矩阵运算，这使得注意力机制的瓶颈向 softmax 转移（Zadouri 等人，2026 年）。更低精度的 MMA 进一步降低了矩阵计算延迟，但 SFU 的指数吞吐量并未随之成比例提升，这可能会限制低精度推理的端到端加速效果。在所有查询位置和注意力头中，得分指数运算的次数以及每次指数运算的矩阵浮点运算数（FLOP）为：

 |  | Nexp=Hq​N​k​Bk,FMMANexp=2​(dk+dv).N_{\exp}=H_{q}NkB_{k},\qquad\frac{F_{\mathrm{MMA}}}{N_{\exp}}=2(d_{k}+d_{v}). |  | (13)

A larger head dimension increases matrix work per score without increasing NexpN_{\exp}. At the same time, the head dimension must fit within the on-chip resource budgets of training and inference. In particular, the backward pass holds operands, intermediate results, and gradient accumulators concurrently on chip; enlarging the head dimension expands these buffers and can force smaller compute tiles, reducing data reuse, MMA throughput, and overall training efficiency. MSA2 adopts a head dimension of 256256 to balance MMA work against exponential evaluation, preserve large backward tiles, and support efficient shared-KV reuse during inference.

> **译**：更大的注意力头维度会增加每个得分的矩阵工作量，但不会增加 \(N_{\exp}\)。同时，头维度必须适配训练和推理的片上资源预算。具体而言，反向传播需要在片上同时保留操作数、中间结果和梯度累加器；扩大头维度会扩展这些缓冲区，并可能迫使计算分块变小，从而降低数据复用率、MMA 吞吐量和整体训练效率。MSA2 采用 256 的头维度，以平衡 MMA 工作量与指数求值、保持较大的反向计算分块，并在推理过程中支持高效共享的 KV 复用。

Shared KV.

The backward traversal order determines which data can be reused on chip and which gradients require cross-workgroup reduction. With Q-outer/KV-inner traversal, each workgroup processes the query heads sharing a KV head at one query position, reuses QQ and d​OdO across the selected KV blocks, and accumulates d​QdQ on chip, whereas contributions from different queries to the same KV positions require global accumulation. With KV-outer/Q-inner traversal, tasks are assigned by logical KV block: KK, VV, and their gradients are reused and reduced locally within each block, while contributions from different blocks to the same d​QdQ require global accumulation.

> **译**：反向遍历顺序决定了哪些数据可以在片上复用，以及哪些梯度需要跨工作组规约。采用 Q 外层/KV 内层遍历时，每个工作组处理在同一查询位置共享一个 KV 头的查询头，在选定的 KV 块中复用 \(Q\) 和 \(dO\)，并在片上累加 \(dQ\)，而不同查询对相同 KV 位置的贡献则需要全局累加。采用 KV 外层/Q 内层遍历时，任务按逻辑 KV 块分配：\(K\)、\(V\) 及其梯度在每个块内进行局部复用和规约，而不同块对相同 \(dQ\) 的贡献则需要全局累加。

Let T=k​BkT=kB_{k} denote the number of selected KV tokens. Under Q-outer/KV-inner traversal, QQ and d​OdO are reused, d​QdQ is accumulated on chip and written once, and d​KdK and d​VdV are accumulated through global atomics:

> **译**：令 \(T = k B_k\) 表示选定的 KV 令牌数。在 Q 外层/KV 内层遍历下，\(Q\) 和 \(dO\) 得到复用，\(dQ\) 在片上累加并写入一次，而 \(dK\) 和 \(dV\) 通过全局原子操作进行累加：

 |  | IOQ​-outer=\displaystyle\mathrm{IO}_{Q\text{-outer}}={} | 2​Hq​N​(2​dk+dv)⏟read​Q,d​O+write​d​Q\displaystyle\underbrace{2H_{q}N(2d_{k}+d_{v})}_{\mathrm{read}\ Q,dO+\mathrm{write}\ dQ} |  | (14)

 |  |  | +2​Hk​v​N​T​(dk+dv)⏟read​K,V\displaystyle+\underbrace{2H_{kv}NT(d_{k}+d_{v})}_{\mathrm{read}\ K,V} |

 |  |  | +8​Hk​v​N​T​(dk+dv)⏟atomic​d​K,d​V.\displaystyle+\underbrace{8H_{kv}NT(d_{k}+d_{v})}_{\mathrm{atomic}\ dK,dV}. |

Under KV-outer/Q-inner traversal with one logical KV block per task, KK, VV, and their gradients are reused and reduced locally, while queries and output gradients are reloaded for each selected block and d​QdQ is accumulated globally across blocks:

> **译**：在每个任务对应一个逻辑 KV 块的 KV 外层/Q 内层遍历下，\(K\)、\(V\) 及其梯度在局部进行复用和规约，而查询和输出梯度针对每个选定的块重新加载，且 \(dQ\) 在块间全局累加：

 |  | IOK​V​-outer=\displaystyle\mathrm{IO}_{KV\text{-outer}}={} | 4​Hk​v​N​(dk+dv)⏟read​K,V+write​d​K,d​V\displaystyle\underbrace{4H_{kv}N(d_{k}+d_{v})}_{\mathrm{read}\ K,V+\mathrm{write}\ dK,dV} |  | (15)

 |  |  | +2​Hq​N​TBk​(dk+dv)⏟read​Q,d​O\displaystyle+\underbrace{2H_{q}N\frac{T}{B_{k}}(d_{k}+d_{v})}_{\mathrm{read}\ Q,dO} |

 |  |  | +8​Hq​N​TBk​dk⏟atomic​d​Q.\displaystyle+\underbrace{8H_{q}N\frac{T}{B_{k}}d_{k}}_{\mathrm{atomic}\ dQ}. |

At fixed GG and selected-token budget TT, the Q-outer traffic above is independent of the logical block size BkB_{k}, whereas the repeated Q,d​OQ,dO reads and atomic d​QdQ updates in KV-outer traversal scale as 1/Bk1/B_{k}. The ratio of inner-loop operand reads is

> **译**：在固定的 \(G\) 和选定令牌预算 \(T\) 下，上述 Q 外层遍历的流量与逻辑块大小 \(B_k\) 无关，而 KV 外层遍历中重复的 \(Q, dO\) 读取和原子 \(dO\) 更新则按 \(1/B_k\) 缩放。内层循环操作数的读取比率为：

 |  | IOread​Q,d​OK​V​-outerIOread​K,VQ​-outer=GBk.\frac{\mathrm{IO}_{\mathrm{read}\ Q,dO}^{KV\text{-outer}}}{\mathrm{IO}_{\mathrm{read}\ K,V}^{Q\text{-outer}}}=\frac{G}{B_{k}}. |  | (16)

Q-outer traversal therefore lowers repeated memory traffic under our large Q/KV head ratio and small logical block size. It also enables a sparse gather to pack multiple logical blocks into a larger compute tile, whereas tying each compute tile to a single small KV block constrains the MMA shape and limits matrix-unit throughput.

> **译**：因此，在我们的高 Q/KV 头比例和小逻辑块大小下，Q 外层遍历可以降低重复的内存流量。它还支持通过稀疏收集将多个逻辑块打包成更大的计算分块，而将每个计算分块绑定到单个小的 KV 块则会约束 MMA 的形状并限制矩阵单元的吞吐量。

These advantages come at the cost of global KV-gradient accumulation. Because different query tiles can contribute gradients to the same KV positions, updates must be performed atomically, consuming atomic throughput and introducing contention under concurrent writes to the same locations. In Equation 14, the logical read–modify–write traffic for FP32 d​K,d​VdK,dV atomics is four times the inner-loop K,VK,V read traffic.

> **译**：这些优势的代价是全局 KV 梯度的累加开销。由于不同的查询分块可能会向相同的 KV 位置贡献梯度，因此必须执行原子更新，这会消耗原子操作吞吐量，并在对相同位置进行并发写入时引入冲突。在公式 14 中，FP32 \(dK, dV\) 原子操作的逻辑读-改-写流量是内层循环 \(K, V\) 读取流量的四倍。

To reduce this accumulation overhead, MSA2 shares a single underlying tensor for keys and values. The kernel combines the two gradient contributions on chip before issuing a single atomic accumulation into the shared KV-gradient buffer. Under the same Q-outer traversal, the logical atomic traffic decreases from

> **译**：为了减少这种累加开销，MSA2 为键和值共享一个底层张量。内核在发出对共享 KV 梯度缓冲区的单次原子累加之前，先在片上将两个梯度贡献合并。在相同的 Q 外层遍历下，逻辑原子流量从：

 |  | IOatomicseparate\displaystyle\mathrm{IO}_{\mathrm{atomic}}^{\mathrm{separate}} | =8​Hk​v​N​T​(dk+dv),\displaystyle=8H_{kv}NT(d_{k}+d_{v}), |  | (17)

 |  | IOatomicshared\displaystyle\mathrm{IO}_{\mathrm{atomic}}^{\mathrm{shared}} | =8​Hk​v​N​T​dk,\displaystyle=8H_{kv}NTd_{k}, |

cutting atomic traffic to a fraction dk/(dk+dv)d_{k}/(d_{k}+d_{v}) of the separate-KV baseline. Shared KV thus lowers global atomic-accumulation overhead while preserving the data reuse and flexible compute tiling of Q-outer traversal.

> **译**：降至独立 KV 基线的分数 \(d_k / (d_k + d_v)\)。因此，共享 KV 降低了全局原子累加开销，同时保留了 Q 外层遍历的数据复用和灵活的计算分块。

KV block size.

Decoupling logical selection blocks from compute tiles lets both forward and backward use fine-grained selection while retaining larger matrix tiles. At a fixed context length and selected-token budget, smaller KV blocks increase both the candidate count and the number of blocks TopK must select. MSA2 adopts 16-token blocks to balance selection granularity against TopK overhead. Although index-key compression shrinks the index cache and indexer GEMM work, TopK still operates over blocks of the original sequence and thus sees an unchanged candidate count. In addition, with a block size of 16 and a head dimension of 256, each block of the 8-bit KV cache aligns exactly with a single 4 KiB SSD page, eliminating read amplification.

> **译**：将逻辑选择块与计算分块解耦，使得前向和反向传播都可以使用细粒度选择，同时保留较大的矩阵分块。在固定的上下文长度和选定令牌预算下，较小的 KV 块会增加候选数量以及 TopK 必须选择的块数。MSA2 采用 16 令牌块，以平衡选择粒度与 TopK 开销。尽管索引键压缩缩小了索引缓存和索引器 GEMM 的工作量，但 TopK 仍然对原始序列的块进行操作，因此候选数量保持不变。此外，在块大小为 16 且头维度为 256 的情况下，8 位 KV 缓存的每个块恰好与单个 4 KiB SSD 页对齐，从而消除了读放大。

To accelerate TopK computation, MSA2 uses FP16 selection scores. At a 1M-token context length, 16-token blocks yield 65,53665{,}536 candidates, whose block IDs fit in 16 bits. We further pack each score’s order-preserving 16-bit encoding together with its block ID into a single 32-bit key, enabling native 32-bit comparisons and subgroup-level reductions to process scores and IDs jointly.

> **译**：为了加速 TopK 计算，MSA2 使用 FP16 选择得分。在 1M 令牌的上下文长度下，16 令牌块产生 65,536 个候选，其块 ID 可以放入 16 位中。我们进一步将每个得分保持顺序的 16 位编码与其块 ID 打包到一个单一的 32 位键中，从而能够利用原生 32 位比较和子群级规约来联合处理得分和 ID。

Finally, we compare the achieved throughput (TFLOP/s) of the sparse attention kernels for QSA (Qiu et al., 2026), GLM DSA (GLM-5 Team et al., 2026), DeepSeek-V4-Pro CSA (DeepSeek-AI, 2026b), MSA (Lai et al., 2026a), and MSA2 (Figure 6). Timings cover only the attention kernels (excluding indexer computation and TopK selection), with each method retaining its native head configuration. Throughput is computed from useful attention FLOPs, including attention-probability recomputation in the backward pass. Relative to MSA, MSA2 delivers 3.98×3.98\times the throughput in BF16 forward, 1.54×1.54\times in BF16 backward, 4.48×4.48\times in FP8 prefill, and 8.00×8.00\times in FP8 decode. Across all four workloads, MSA2 achieves the highest throughput among the tested implementations and configurations.

> **译**：最后，我们比较了 QSA（Qiu 等人，2026 年）、GLM DSA（GLM-5 团队等人，2026 年）、DeepSeek-V4-Pro CSA（DeepSeek-AI，2026b）、MSA（Lai 等人，2026a）以及 MSA2 的稀疏注意力内核达到的吞吐量（TFLOP/s，如图 6 所示）。计时仅涵盖注意力内核（不包括索引器计算和 TopK 选择），每种方法均保留其原生的头配置。吞吐量根据有用的注意力 FLOP 计算得出，包括反向传播中的注意力概率重计算。相对于 MSA，MSA2 在 BF16 前向传播中实现了 \(3.98\times\) 的吞吐量，在 BF16 反向传播中实现了 \(1.54\times\)，在 FP8 预填充中实现了 \(4.48\times\)，在 FP8 解码中实现了 \(8.00\times\)。在所有四种工作负载中，MSA2 在所测试的实现和配置中实现了最高的吞吐量。

### 3.2 Training Infrastructure

We optimize our training infrastructure for scalability, enabling reliable scaling across model size, cluster size, and context length. In large-scale training, any imbalance in execution time is amplified by synchronization overhead. Below, we present our load-balancing strategies for the MoE, vision-encoder, and attention components to sustain high Model FLOPs Utilization (MFU), together with an agent-driven fault-tolerance architecture that ensures training stability and maintains a high Effective Training Time Ratio (ETTR) (Kokolis et al., 2025).

> **译**：我们针对可扩展性优化了训练基础设施，从而实现了跨模型大小、集群大小和上下文长度的可靠扩展。在大规模训练中，执行时间的任何不均衡都会被同步开销放大。下面，我们介绍了针对 MoE、视觉编码器和注意力组件的负载均衡策略，以维持高的模型算力利用率（MFU），同时引入了基于智能体的容错架构，以确保训练稳定性并保持高的有效训练时间比（ETTR，Kokolis 等人，2025 年）。

Figure 7 provides an overview of our training scheduler. We decouple ViT execution from the LLM backbone (Meituan LongCat Team, 2025; Kimi Team et al., 2026). The ViT is replicated across all ranks, and its forward pass processes all visual inputs in the global batch before the LLM forward–backward schedule begins. Once the LLM schedule completes, we recompute the ViT activations and execute the ViT backward pass. ViT computation overlaps with the LLM’s parameter all-gather and gradient-reduction operations. The LLM backbone uses an interleaved combined-1F1B pipeline schedule together with expert parallelism (EP) and context parallelism (CP). To reduce activation memory, we employ selective recomputation (Chen et al., 2016; Korthikanti et al., 2023) rather than activation offloading, as host–device transfers would compete with RDMA-based MoE token dispatch and combine for shared interconnect and memory bandwidth. We further lower peak memory by releasing MoE activations, FC1 outputs, EP communication buffers, and permutation gradients immediately after their last use. We bound host submission lookahead relative to pipeline receive dependencies during the cooldown phase to prevent pending allocations from accumulating.

> **译**：图 7 概述了我们的训练调度器。我们将 ViT 执行与 LLM 主干网解耦（美团 LongCat 团队，2025 年；Kimi 团队等人，2026 年）。ViT 在所有进程秩（ranks）上进行复制，其前向传播在 LLM 前向-反向调度开始之前处理全局批次中的所有视觉输入。一旦 LLM 调度完成，我们便重新计算 ViT 激活并执行 ViT 反向传播。ViT 计算与 LLM 的参数全聚合（all-gather）和梯度规约操作重叠。LLM 主干网采用交错组合的 1F1B 流水线调度，并结合了专家并行（EP）和上下文并行（CP）。为了减少激活内存，我们采用选择性重计算（Chen 等人，2016 年；Korthikanti 等人，2023 年）而非激活卸载，因为主机-设备传输会与基于 RDMA 的 MoE 令牌分发和组合竞争共享的互连与内存带宽。我们还通过在最后一次使用后立即释放 MoE 激活、FC1 输出、EP 通信缓冲区和排列梯度，来进一步降低峰值内存。在冷却阶段，我们相对于流水线接收依赖关系对主机提交预读（lookahead）进行限制，以防止待处理分配不断累积。

Figure 7: Overview of our training scheduler. (a) Interleaved combined-1F1B pipeline schedule for one training step with PP=4\mathrm{PP}=4, VPP=2\mathrm{VPP}=2, and 88 micro-batches, where numbers denote micro-batch IDs. (b) Detailed view of the boxed forward-and-backward (F&B) segment, illustrating the UltraEP replica operations and computation–communication overlap.

> **译**：图 7：训练调度器概览。(a) PP=4、VPP=2 且包含 88 个微批次的单个训练步骤的交错组合式 1F1B 流水线调度，其中数字表示微批次 ID。(b) 加框的前向和反向（F&B）片段的详细视图，展示了 UltraEP 副本操作以及计算与通信的重叠。

#### 3.2.1 Real-Time Redundant Experts

We adopt UltraEP (Wei et al., 2026), which replicates hot experts and reroutes tokens for every micro-batch and layer based on the exact post-gating load. Its original design keeps replication on the critical path: dispatch waits for replica weights, and compute kernels must reduce replica gradients before the next MoE layer begins. Both constraints conflict with interleaved combined-1F1B overlap, so we redesign the replica data path to support asynchronous weight synchronization and compute-light gradient reduction. The redesign remains compatible with DeepEP (Zhao et al., 2025) by obtaining its communicator from the framework, while eliminating the memory imbalance on ranks hosting hot experts.

> **译**：我们采用了 UltraEP（Wei 等，2026），它会复制热点专家（hot experts），并根据确切的门控后负载（post-gating load）为每个微批次和层重新路由 Token。其原始设计将副本保持在关键路径上：分发（dispatch）需要等待副本权重，计算内核必须在下一个 MoE 层开始前规约（reduce）副本梯度。这两个约束都与交错组合式 1F1B 重叠冲突，因此我们重新设计了副本数据路径，以支持异步权重同步和轻计算梯度规约。这一重新设计与 DeepEP（Zhao 等，2025）保持兼容（通过从框架获取其通信器），同时消除了托管热点专家的 rank 上的内存不均衡。

Asynchronous weight synchronization.

> **译**：异步权重同步。

Replica weights are needed only by the expert GEMM, not by dispatch. We therefore send them during the paired attention forward and wait for them only before the expert GEMM. Because dispatch no longer serves as an implicit barrier, a per-peer release/acquire protocol confirms that all incoming transfers have completed.

> **译**：副本权重仅供专家 GEMM 使用，分发阶段不需要它们。因此，我们在配对的注意力前向传播期间发送副本权重，并且仅在专家 GEMM 开始之前等待它们。由于分发不再充当隐式屏障，因此采用逐对（per-peer）的释放/获取（release/acquire）协议来确认所有传入传输均已完成。

Compute-light gradient reduction.

> **译**：轻计算梯度规约。

Replica gradients must be reduced into the master’s buffer while compute-intensive attention backward is running. We batch these chunked transfers through the GPU’s DMA copy engines and pipeline them with a local reduction driven by an asynchronous bulk-copy unit, which leaves most of the compute capacity to the overlapped attention backward. This reduction starts only after the expert’s weight gradients are complete, including under delayed weight-gradient computation (Qi et al., 2024). We also remove the cross-rank wait before replicas clear their buffers, which was the main source of long-tail delays.

> **译**：副本梯度必须规约到主节点的缓冲区中，同时计算密集的注意力反向传播正在运行。我们通过 GPU 的 DMA 拷贝引擎批量处理这些分块传输，并通过异步批量拷贝单元驱动的本地规约对其进行流水线化，从而将大部分计算能力留给重叠的注意力反向传播。此规约仅在专家权重梯度完成后才开始，在延迟权重梯度计算（Qi 等，2024）的情况下也是如此。我们还移除了副本清空其缓冲区之前的跨 rank 等待，这是长尾延迟的主要来源。

#### 3.2.2 Adaptive Load Balancing for Vision Encoder

Figure 8: Three-tier load balancing for the vision encoder, following one example through all tiers: DP-level sample reassignment, image-level LPT placement, and token-level ViT-CP for tail inputs. Each tier starts from the result of the previous one. Dashed lines mark the average load per rank. One bar per rank; each block is one input, labeled by its sample.

> **译**：图 8：视觉编码器的三级负载均衡，通过一个示例跟踪所有层级：DP 级别样本重新分配、图像级别 LPT 放置以及针对长尾输入的 Token 级别 ViT-CP。每个层级都从前一个层级的结果开始。虚线标记了每个 rank 的平均负载。每个 rank 一个柱子；每个块是一个输入，由其样本标记。

Even with ViT decoupled from the LLM backbone, ViT load imbalance can still hurt end-to-end efficiency. We therefore cascade three independently toggleable tiers from coarse to fine, each resolving residual imbalance from the tier above (Figure 8).

> **译**：即使将 ViT 与 LLM 主干解耦，ViT 的负载不均衡仍然会损害端到端效率。因此，我们从粗到细级联了三个可独立切换的层级，每个层级都用于解决上一层级留下的残余不均衡（图 8）。

DP-level balancing.

> **译**：DP 级别负载均衡。

Instead of binding samples to DP ranks by global batch position, we pre-assign samples to DP replicas and ranks by estimated ViT cost before loading, exchanging only per-sample metadata. Optional step-rotating, cross-node tie-breaking prevents large inputs from repeatedly landing on rank 0 or node 0.

> **译**：我们不是通过全局批次位置将样本绑定到 DP rank，而是在加载前通过估计的 ViT 成本预先将样本分配给 DP 副本和 rank，仅交换每个样本的元数据。可选的步长轮换（step-rotating）跨节点打破平局（tie-breaking）机制可防止大型输入重复落在 rank 0 或节点 0 上。

Image-level balancing.

> **译**：图像级别负载均衡。

When resolutions and video lengths vary widely, whole samples remain too coarse. We migrate individual images from overloaded to underloaded ranks using min-heap longest-processing-time-first (LPT) scheduling (Graham, 1969), with a cost model quadratic in patch count to reflect attention compute.

> **译**：当分辨率和视频长度差异很大时，整个样本仍然过于粗粒度。我们使用最小堆最长处理时间优先（LPT）调度算法（Graham，1969），将单个图像从负载过重的 rank 迁移到负载过轻的 rank，其中成本模型关于补丁（patch）数量呈二次方关系，以反映注意力计算。

Token-level balancing.

> **译**：Token 级别负载均衡。

Because a single high-resolution image or long video can still dominate, we avoid the always-on overhead of static context-parallel splitting by using virtual CP groups that evaluate token load and tail severity each iteration and activate ViT-CP only when needed. Active groups shard only the transformer blocks along tokens and scale replicated weight gradients by the active CP degree.

> **译**：由于单个高分辨率图像或长视频仍然可能占主导地位，我们通过虚拟 CP 组避免了静态上下文并行（CP）切分的常驻开销；这些虚拟 CP 组在每次迭代时评估 Token 负载和长尾严重程度，仅在需要时激活 ViT-CP。活跃的组仅沿 Token 对 Transformer 块进行分片，并根据活跃的 CP 度数缩放复制的权重梯度。

#### 3.2.3 Load-Balanced Long-Context Training with MSA2

Figure 9:  Communication–computation overlap within MSA2 in the forward and backward passes. Context-Parallel framework for sparse attention.

> **译**：图 9：前向和反向传播中 MSA2 内的通信与计算重叠。用于稀疏注意力的上下文并行框架。

We use CP in both pre-training and post-training. Building on MagiAttention (Tao and Huang, 2025), we design MagiSparse, a CP framework tailored to the indexer–sparse–KL attention pattern (Lai et al., 2026b). It achieves balanced CP computation without padding tokens and fully overlaps communication with computation through volume reduction and topology-aware collectives with low compute-unit overhead.

> **译**：我们在预训练和后训练中都使用了 CP。在 MagiAttention（Tao 和 Huang，2025）的基础上，我们设计了 MagiSparse，这是一个专为索引器-稀疏-KL 注意力模式（Lai 等，2026b）量身定制的 CP 框架。它实现了平衡的 CP 计算，无需填充 Token，并通过卷减小（volume reduction）和低计算单元开销的拓扑感知集合通信，将通信与计算完全重叠。

Figure 9 illustrates the basic computation–communication schedule. Each of the two MSA2 branches—the Index Branch and the Main Branch—contains computation stages that do not depend on remote history, which we use to overlap communication. In the forward pass, the index-KK exchange runs in parallel with main-branch projections, and the main-K​VKV exchange runs in parallel with indexer scoring and block selection. Once both complete, the Main Branch immediately executes sparse attention. The backward pass likewise exploits this cross-branch dependency structure, overlapping history exchanges and gradient reductions of one branch with the backward computation of the other.

> **译**：图 9 展示了基本的计算-通信调度。MSA2 的两个分支——索引分支（Index Branch）和主分支（Main Branch）——各自包含不依赖于远程历史的计算阶段，我们利用这一点来重叠通信。在前向传播中，index-K/K 交换与主分支投影并行运行，main-K/V 交换与索引器打分和块选择并行运行。一旦两者完成，主分支立即执行稀疏注意力。反向传播同样利用了这种跨分支依赖结构，将一个分支的历史交换和梯度规约与另一个分支的反向计算重叠。

KL backward prefetch.

> **译**：KL 反向预取。

With core-attention recomputation enabled, we extend communication overlap to interleaved combined-1F1B pipeline scheduling under inter-node MoE load imbalance and EP communication bottlenecks (Figure 10). Because the indexer KL backward pass depends only on forward tensors and saved statistics, it can execute before downstream attention gradients become available. Without prefetching, attention recomputation and KL-gradient computation wait on the MoE dispatch-backward dependency, leaving limited overlap for KV communication. Prefetching moves these operations ahead of the MoE dependency: it overlaps KK/K​VKV exchanges with the MLP forward pass, and overlaps attention recomputation and KL backward with MoE dispatch-backward communication. The main attention backward pass then reuses the prefetched results, while d​KdK and d​K​VdKV reductions overlap with the remaining backward computation to reduce communication-induced stalls.

> **译**：在启用核心注意力重新计算的情况下，我们将通信重叠扩展到节点间 MoE 负载不均衡和 EP 通信瓶颈下的交错组合式 1F1B 流水线调度（图 10）。由于索引器 KL 反向传播仅依赖于前向张量和保存的统计信息，它可以在下游注意力梯度可用之前执行。如果不进行预取，注意力重新计算和 KL 梯度计算将等待 MoE 分发-反向依赖关系，从而留给 KV 通信的重叠空间有限。预取将这些操作前置到 MoE 依赖关系之前：它将 K/K 和 K/V 交换与 MLP 前向传播重叠，并将注意力重新计算和 KL 反向传播与 MoE 分发-反向通信重叠。随后，主注意力反向传播会重用预取的结果，而 $dK$ 和 $dKV$ 规约则与剩余的反向计算重叠，从而减少通信引起的停顿。

Figure 10:  KL backward prefetch enables computation–communication overlap in 1F1B scheduling; timings are schematic, and dashed boxes mark exposed waits.

> **译**：图 10：KL 反向预取实现了 1F1B 调度中的计算-通信重叠；时间安排为示意图，虚线框标记了暴露的等待时间。

#### 3.2.4 Training Stability

Failures are routine rather than exceptional (Grattafiori et al., 2024; Kokolis et al., 2025; Wan et al., 2025b; Salpekar et al., 2026): expert-parallel and collective-communication timeouts, hardware ECC errors, and numerical NaNs, some caused by silent data corruption (Ma et al., 2025; Lei et al., 2026), all interrupt the job and force a restart. Each interruption wastes cluster time, and the total waste depends on how often failures occur and how long each one takes to resolve. We break down the time lost per failure as

> **译**：故障是常态而非偶发（Grattafiori 等，2024；Kokolis 等，2025；Wan 等，2025b；Salpekar 等，2026）：专家并行（EP）和集合通信超时、硬件 ECC 错误以及数值 NaN（部分由静默数据损坏引起，Ma 等，2025；Lei 等，2026）都会中断作业并迫使其实施重启。每次中断都会浪费集群时间，总浪费取决于故障发生的频率以及每次故障解决所需的时间。我们将每次故障丢失的时间分解为：

 |  | Tlost=Tdetect+Tdiagnose+Trestart+Treload,T_{\text{lost}}=T_{\text{detect}}+T_{\text{diagnose}}+T_{\text{restart}}+T_{\text{reload}}, |  | (18)

where TdetectT_{\text{detect}} is the time to notice the failure, TdiagnoseT_{\text{diagnose}} the time to find its root cause, TrestartT_{\text{restart}} the time to bring the job back up, and TreloadT_{\text{reload}} the time to reload the last checkpoint and recover the progress lost since it was saved. Agent-driven root-cause analysis reduces TdetectT_{\text{detect}} and TdiagnoseT_{\text{diagnose}}, and removes recurring faults at their source. Fast recovery reduces TrestartT_{\text{restart}} and TreloadT_{\text{reload}}.

> **译**：其中 \(T_{\text{detect}}\) 是发现故障的时间，\(T_{\text{diagnose}}\) 是找到根本原因的时间，\(T_{\text{restart}}\) 是恢复作业运行的时间，\(T_{\text{reload}}\) 是重新加载最近一个检查点（checkpoint）并恢复自保存以来丢失的进度的时间。智能体驱动的根因分析减少了 \(T_{\text{detect}}\) 和 \(T_{\text{diagnose}}\)，并从源头消除了重复发生的故障。快速恢复减少了 \(T_{\text{restart}}\) 和 \(T_{\text{reload}}\)。

Agent-Driven Root-Cause Analysis.

> **译**：智能体驱动的根因分析。

Preventing recurring failures requires detecting faults and eliminating their root causes. Following prior production systems (Grattafiori et al., 2024; Wan et al., 2025b; Jiang et al., 2024), we build full-stack visibility through a three-layer telemetry infrastructure:

> **译**：防止重复故障需要检测故障并消除其根本原因。参考先前的生产系统（Grattafiori 等，2024；Wan 等，2025b；Jiang 等，2024），我们通过三层遥测基础设施构建了全栈可见性：

- •

Hardware layer. Performs hardware fault inspection, network diagnostics, and high-precision node monitoring to catch degraded GPUs, links, and nodes, including fail-slow anomalies (Xiong et al., 2024; Wu et al., 2025).

> **译**：硬件层。执行硬件故障检查、网络诊断和高精度节点监控，以捕获降级的 GPU、链路和节点，包括慢节点（fail-slow）异常（Xiong 等人，2024 年；Wu 等人，2025 年）。

- •

Middleware layer. Deploys collective-communication and expert-parallel inspectors, py-spy (Frederickson, 2026), a GPU kernel debugger, and the PyTorch Flight Recorder (PyTorch, 2026) to capture transient execution and hang states that persist after job exit (Deng et al., 2025; Gu and others, 2026).

> **译**：中间件层。部署集合通信和专家并行检查器、py-spy（Frederickson，2026 年）、GPU 内核调试器以及 PyTorch Flight Recorder（PyTorch，2026 年），以捕获在作业退出后依然存在的瞬态执行和挂起状态（Deng 等人，2025 年；Gu 等人，2026 年）。

- •

Application layer. Integrates structured logging and periodic, fine-grained GPU event profiling into the training framework, timing every pipeline operation on every rank under a globally aligned clock (Jiang et al., 2024; Zhou et al., 2026).

> **译**：应用层。将结构化日志记录以及定期、细粒度的 GPU 事件性能剖析集成到训练框架中，在全局对齐的时钟下对每个 Rank 上的每个流水线操作进行计时（Jiang 等人，2024 年；Zhou 等人，2026 年）。

Because manually correlating this heterogeneous telemetry does not scale, we pair an LLM agent—encoding expert diagnostic workflows as reusable skills—with specialized analysis tools to autonomously query metrics, inspect logs, and cross-check evidence across layers.

> **译**：由于手动关联这些异构遥测数据无法随规模扩展，我们将一个将专家诊断工作流编码为可重用技能的 LLM Agent 与专用分析工具配对，以自主查询指标、检查日志并跨层交叉验证证据。

A central tool is MGraph(Ao et al., 2026), our all-rank dependency-graph execution analyzer. In synchronous training, one degraded GPU stalls dependent peers, making waiting ranks victims rather than root causes (Wu et al., 2025; Yao et al., 2025). MGraph maps runtime latencies onto an all-rank execution dependency graph, sharing graph templates across structurally identical ranks for fast full-cluster analysis. Using critical-path analysis and what-if replay (Lin et al., 2025)—resetting suspect operation latencies to healthy baselines to estimate recoverable step time—MGraph isolates root-cause operations and ranks while also supporting step-level profiling and optimization. Pairing the LLM agent’s cross-layer reasoning with MGraph’s precise execution modeling makes root-cause analysis fast and largely automated.

> **译**：核心工具之一是 MGraph（Ao 等人，2026 年），这是我们的全 Rank 依赖图执行分析器。在同步训练中，一个性能降级的 GPU 会拖慢依赖它的对端，从而使等待的 Rank 成为受害者而非根本原因（Wu 等人，2025 年；Yao 等人，2025 年）。MGraph 将运行时的延迟映射到全 Rank 执行依赖图上，并在结构相同的 Rank 之间共享图模板，从而实现快速的全集群分析。利用关键路径分析和假设重放（what-if replay）（Lin 等人，2025 年）——将可疑操作的延迟重置为健康基线以估计可恢复的单步时间——MGraph 能够隔离根本原因操作和 Rank，同时还支持单步性能剖析与优化。将 LLM Agent 的跨层推理与 MGraph 精确的执行建模相结合，使根本原因分析变得快速且高度自动化。

Minimizing Failure-Recovery Overhead.

> **译**：最小化故障恢复开销。

After resolving the root cause, recovery incurs job startup overhead (TrestartT_{\text{restart}}) plus checkpoint reload and lost progress (TreloadT_{\text{reload}}). To shrink these costs, we prebuild C++ extensions into the container image, load compiled Triton (Tillet et al., 2019) kernels and autotuning results from a shared cache, fetch dataset indices once per node, and prefetch checkpoints into the page cache during initialization. Finally, a startup warm-up pass initializes collective communication and JIT kernels so one-time setup latency does not slow down the first iterations.

> **译**：解决根本原因后，恢复过程会产生作业启动开销（\(T_{\text{restart}}\)）以及检查点重新加载和丢失的进度（\(T_{\text{reload}}\)）。为了缩短这些成本，我们将 C++ 扩展预构建到容器镜像中，从共享缓存加载已编译的 Triton（Tillet 等人，2019 年）内核和自动调优结果，每个节点获取一次数据集索引，并在初始化期间将检查点预取到页面缓存中。最后，启动预热通道会初始化集合通信和 JIT 内核，从而确保一次性设置延迟不会减慢前几次迭代的速度。

Because lost progress per failure is bounded by the checkpoint interval, we move checkpointing off the training critical path via asynchronous saving (Mohan et al., 2021; Wan et al., 2025a). Training stalls only while parameters and optimizer states are copied into pinned /dev/shm buffers; the trainer then passes buffer references to a background worker, avoiding costly inter-process GPU memory sharing under expandable allocator segments. These buffers also serve as a node-local, in-memory checkpoint tier (Wang et al., 2023) flushed asynchronously to persistent storage. Combined with cached metadata, skipped redundant validation, and iterative state-dict traversal, this supports much more frequent checkpointing and reduces progress lost per failure.

> **译**：由于每次故障丢失的进度受检查点间隔的限制，我们通过异步保存将检查点移出训练关键路径（Mohan 等人，2021 年；Wan 等人，2025a）。训练仅在将参数和优化器状态复制到固定（pinned）的 `/dev/shm` 缓冲区时才会暂停；随后训练器将缓冲区引用传递给后台工作线程，从而在可扩展分配器段下避免了昂贵的进程间 GPU 内存共享。这些缓冲区还充当节点局部的内存中检查点层（Wang 等人，2023 年），并异步刷新到持久存储。结合缓存的元数据、跳过的冗余验证以及迭代式 state-dict 遍历，这支持了更高频率的检查点保存，并减少了每次故障丢失的进度。

### 3.3 Inference Framework

Through the hardware-aware design of its MSA2 and MoE modules, M4 supports efficient deployment across diverse hardware platforms and can leverage DRAM or SSDs for runtime KV storage. In this section, we first present kernel- and execution-level optimizations, illustrated by our implementations on the Zhenwu M890 and Ascend 950DT supernodes. We then introduce MFlashKV, which alleviates HBM capacity constraints in long-context serving via SSD-backed KV storage while overlapping data fetching with model computation. Next, we describe attention–FFN disaggregation (AFD), which boosts concurrent decoding throughput on non-supernode devices by coordinating attention and expert batching, and power-aware tuning, which mitigates frequency throttling on downstream kernels under sustained high utilization. Finally, we present Fast MegaEngine for ultra-low-latency decoding.

> **译**：通过其 MSA2 和 MoE 模块的硬件感知设计，M4 支持在各种硬件平台上进行高效部署，并可利用 DRAM 或 SSD 进行运行时 KV 存储。在本节中，我们首先介绍内核和执行级别的优化，并通过我们在镇武 M890 和昇腾 950DT 超级节点上的实现来进行说明。然后，我们介绍 MFlashKV，它通过基于 SSD 的 KV 存储缓解了长上下文服务中的 HBM 容量约束，同时将数据获取与模型计算重叠。接下来，我们描述注意力–FFN 分离（AFD），它通过协调注意力与专家批处理来提高非超级节点设备上的并发解码吞吐量，以及功耗感知调优，它可减轻在高利用率持续运行下对下游内核的频率节流。最后，我们介绍用于超低延迟解码的 Fast MegaEngine。

#### 3.3.1 Kernel and Deployment Optimization on Domestic Supernodes

At the kernel and execution level, inference efficiency depends on both operator cost and the work exposed on the critical path. Using our deployments on the Zhenwu M890 and Ascend 950DT supernodes—where inter-device communication is extremely fast and compute and memory bandwidth are tightly balanced—we illustrate three complementary optimizations targeting sparse-attention computation, indexer scheduling, and tensor-parallel memory traffic. Together, these optimizations reduce redundant computation, overlap index selection with main-branch execution, and eliminate intermediate memory transfers, improving both kernel efficiency and end-to-end inference latency.

> **译**：在内核和执行级别，推理效率取决于算子成本和暴露在关键路径上的工作量。通过我们在镇武 M890 和昇腾 950DT 超级节点上的部署——在这些节点上，设备间通信极其迅速，且计算与内存带宽得到了紧密的平衡——我们阐述了针对稀疏注意力计算、索引器调度和张量并行内存流量的三项互补优化。这些优化共同减少了冗余计算，将索引选择与主干（main-branch）执行重叠，并消除了中间内存传输，从而同时提升了内核效率和端到端推理延迟。

Speculative online softmax for MSA2 sparse attention.

> **译**：面向 MSA2 稀疏注意力的推测式在线 Softmax。

This optimization exploits an empirical property of the indexer: tokens receiving high indexer scores largely coincide with those receiving high scores in main attention. Moreover, because TopK emits selected KV blocks in descending order of indexer score, the blocks visited first during sparse traversal almost always contain the true maximum, so the running maximum of the softmax rarely changes after the first block. Online softmax is in fact invariant to the choice of this reference value—as long as the numerator and denominator share the same reference mm, the result is independent of whether mm is the true maximum. Exploiting this property, our kernel speculatively accumulates unnormalized weights P=exp⁡(S−m)P=\exp(S-m) (where SS denotes the main-attention logits) under the assumption that mm requires no further updates, thereby eliminating per-block max reductions and output rescaling, the latter being particularly costly in long-sequence, many-block sparse regimes. The kernel falls back to the full online softmax update only when this assumption is violated. This fallback preserves numerical accuracy while accelerating the MSA2 kernel by roughly 10%.

> **译**：这一优化利用了索引器的一个经验属性：获得高索引器得分的 Token 与在主注意力中获得高得分的 Token 在很大程度上是一致的。此外，由于 TopK 会按索引器得分的降序发出选定的 KV 块，因此在稀疏遍历期间首先访问的块几乎总是包含真实的全局最大值，从而使得 Softmax 的运行最大值在第一个块之后极少发生变化。事实上，在线 Softmax 对于该参考值的选择是不变——只要分子和分母共享相同的参考值 \(m\)，结果就与 \(m\) 是否为真实最大值无关。利用这一属性，我们的内核在假设 \(m\) 不需要进一步更新的情况下，推测性地累积未归一化的权重 \(P = \exp(S - m)\)（其中 \(S\) 表示主注意力 Logits），从而消除了逐块的最大值归约和输出重缩放，后者在长序列、多块稀疏机制中尤其昂贵。只有在违反此假设时，内核才会回退到完整的在线 Softmax 更新。这种回退在保持数值精度的同时，将 MSA2 内核加速了约 10%。

Standalone placement of the 2-layer lookahead indexer.

> **译**：两层 Lookahead 索引器的独立放置。

M4 employs a 2-layer lookahead indexer originally designed to overlap indexer computation with communication. On domestic supernodes, however, inter-device communication is already so fast that such overlap yields limited benefit, leaving the indexer as a serialized step on the main model’s critical path. We therefore decouple the indexer from the main model and place it on a separate group of devices, using a device allocation ratio that allows indexer computation to proceed independently and in parallel with the main model’s forward path. This layout reduces end-to-end inference latency by about 10%, with less than a 2% reduction in throughput.

> **译**：M4 采用了一个最初旨在将索引器计算与通信重叠的两层 Lookahead 索引器。然而，在国产超级节点上，设备间通信已经非常迅速，这种重叠带来的收益有限，从而使索引器成为主模型关键路径上的一个串行化步骤。因此，我们将索引器与主模型解耦，并将其放置在一组独立的设备上，采用设备分配比例，使索引器计算能够独立于主模型的前向路径并与其并行进行。这种布局将端到端推理延迟降低了约 10%，而吞吐量降幅不到 2%。

Fusing computation and communication in TP GEMMs.

> **译**：在 TP GEMM 中融合计算与通信。

In small-batch decoding, both the QK and O GEMMs are memory-bound because weight shards dominate memory traffic while the token count is small. We shard the QK GEMM along its output dimension and the O GEMM along its input dimension. Unlike a standard tensor-parallel (TP) setup, each device initially belongs to a different data-parallel (DP) group and therefore holds a different set of input tokens, requiring an additional token layout transformation and input quantization. We overlap this preprocessing with inter-device communication and launch the GEMM only once all input data is in place and the TP group has synchronized. To avoid repeated HBM traffic for intermediate results and the overhead of separate kernel launches, we fuse post-GEMM RMSNorm, RoPE, FP8 quantization, and KV-cache writes directly into the QK GEMM. Because the columns of a single 256-dimensional head are distributed across ranks and tiles, the kernel must wait until all tiles have been written before reading the peer-written columns to apply per-head RMSNorm. Similarly, we fuse the O GEMM with the subsequent reduce-scatter, eliminating the round trip in which each device’s partial sums are first written to HBM and then read back by a standalone reduction kernel. Overall, this optimization reduces end-to-end latency by approximately 8%.

> **译**：在小批次解码中，由于 token 数量较少，权重分片占据了主要的内存流量，因此 QK 和 O 矩阵乘法（GEMM）均受限于内存带宽。我们将 QK GEMM 沿其输出维度进行分片，将 O GEMM 沿其输入维度进行分片。与标准张量并行（TP）设置不同，每个设备最初属于不同的数据并行（DP）组，因此持有不同的一组输入 token，这需要额外的 token 布局转换和输入预处理量化。我们将这种预处理与设备间通信重叠进行，仅在所有输入数据就绪且 TP 组同步完成后才启动 GEMM。为了避免中间结果的重复 HBM 流量以及独立内核启动的开销，我们将 GEMM 之后的 RMSNorm、RoPE、FP8 量化和 KV 缓存写入直接融合到 QK GEMM 中。由于单个 256 维度头的各列分布在不同的 rank 和 tile 之间，内核必须等待所有 tile 写入完成，然后才能读取对端写入的列以应用逐头 RMSNorm。同样地，我们将 O GEMM 与后续的 reduce-scatter 操作进行融合，消除了各设备的偏置部分和先写入 HBM 再由独立归约内核读回的往返开销。总体而言，这一优化将端到端延迟降低了约 8%。

#### 3.3.2 Scaling Long-Context Serving with MFlashKV

Beyond kernel efficiency, long-context concurrency depends on the capacity available for retained KV state. Even with M4’s compact KV representation, multi-turn sessions must preserve complete histories for changing sparse selections. MFlashKV extends this capacity through model–storage co-design. In its SSD-backed configuration, complete histories reside on local or remote SSDs, while HBM holds active sessions’ compressed indices, pinned sink and local blocks, and cached historical KV. This organization retains frequently accessed state close to computation while allowing cold histories to grow beyond HBM capacity.

> **译**：除了内核效率之外，长上下文并发还取决于保留的 KV 状态的可用容量。即使采用 M4 紧凑的 KV 表示，多轮会话也必须为不断变化的稀疏选择保留完整的历史记录。MFlashKV 通过模型与存储的协同设计扩展了这一容量。在其基于 SSD 的配置中，完整的历史记录驻留在本地或远程 SSD 上，而 HBM 则保存活动会话的压缩索引、固定的沉淀块与局部块以及缓存的历史 KV。这种组织方式将频繁访问的状态保持在靠近计算的位置，同时允许冷历史记录增长超出 HBM 容量。

Figure 11: MFlashKV execution timeline. The lookahead indexer selects blocks for layer nn during layer n−2n-2. Separate I/O submission and completion kernels overlap asynchronous SSD reads with intervening computation, making selected KV available before attention consumes it. No I/O polling kernel remains resident while reads are in flight.Cache planning and early fetching.

> **译**：图 11：MFlashKV 执行时间线。前瞻索引器在第 \(n-2\) 层为第 \(n\) 层选择块。独立的 I/O 提交和完成内核将异步 SSD 读取与中间计算重叠，使选定的 KV 在注意力机制消耗它之前可用。在读取进行期间，没有驻留的 I/O 轮询内核。缓存规划与提前获取。

Figure 11 illustrates the overlap between model execution, index selection, and SSD reads. MFlashKV uses the actual block selections produced by MSA2’s lookahead (Equation 6) to plan reads before target-layer attention. Within each request and layer, the planner deduplicates selections across query positions, resolves cache hits, and reserves HBM slots for distinct missing historical blocks. Prefill selections warm the decode cache to reduce initial miss traffic. The compressed index remains in HBM, while the page-aligned KV layout (Section 3.1) provides a common 4 KiB unit for reads and cache allocation. Reserved slots remain protected through attention’s last use. Attention starts only after all selected blocks are ready, so late reads cause waiting without changing the model’s selection.

> **译**：图 11 展示了模型执行、索引选择和 SSD 读取之间的重叠。MFlashKV 利用 MSA2 前瞻生成的实际块选择（公式 6）在目标层注意力之前规划读取。在每个请求和层内，规划器会对查询位置之间的选择进行去重、解析缓存命中，并为不同的缺失历史块预留 HBM slots。预填充选择可预热解码缓存，以减少初始未命中流量。压缩索引保留在 HBM 中，而页对齐的 KV 布局（第 3.1 节）为读取和缓存分配提供了统一的 4 KiB 单位。预留的 slots 在注意力的最后一次使用之前保持受保护状态。注意力仅在所有选定的块准备就绪后才开始，因此稍后的读取会导致等待，但不会改变模型的选择。

GPU-driven asynchronous I/O.

> **译**：GPU 驱动的异步 I/O。

Our GPU-driven I/O engine batches accesses to local and remote SSDs without per-I/O CPU processing at either endpoint. A submission kernel issues the planned reads and returns, allowing model computation to proceed without a continuously resident I/O polling kernel. Before the consuming attention executes, a separate completion kernel validates completions and establishes data visibility in the reserved HBM slots. This separation uses the lookahead window to overlap storage access with preceding computation while limiting interference with model execution. MFlashKV thereby expands long-context storage capacity and confines transfers to the selected working set. Our companion paper, MFlashKV, further details the cache management policies, local and remote I/O protocols, and evaluation of the integrated serving system.

> **译**：我们由 GPU 驱动的 I/O 引擎在不依赖任何一端每次 I/O 的 CPU 处理的情况下，批量处理对本地和远程 SSD 的访问。提交内核发出计划的读取并返回，允许模型计算在没有持续驻留的 I/O 轮询内核的情况下进行。在消耗性注意力执行之前，一个单独的完成内核会验证完成情况并在预留的 HBM slots 中建立数据可见性。这种分离利用前瞻窗口将存储访问与前期的计算重叠，同时限制对模型执行的干扰。因此，MFlashKV 扩展了长上下文存储容量，并将传输限制在所选的工作集内。我们的配套论文《MFlashKV》详细介绍了缓存管理策略、本地和远程 I/O 协议以及集成服务系统的评估。

#### 3.3.3 Attention-FFN Disaggregation for Decoding

For concurrent decoding, we improve aggregate throughput on non-supernode devices by batching tokens across requests. Colocation of attention and MoE couples their batch sizes and parallel configurations, despite their different efficient operating points. Attention–FFN disaggregation (AFD) separates them into GPU pools connected by micro-batch pipelining, allowing small attention micro-batches to feed larger expert batches. Earlier designs assume memory-bound full attention with KV traffic growing linearly with context length, using heterogeneous GPUs (Zhu et al., 2025) or relaxed MoE sparsity without speculative decoding (StepFun Team, 2025).

> **译**：对于并发解码，我们通过跨请求批处理 token，提高了非超节点设备上的聚合吞吐量。注意力与 MoE 的协同放置将它们的批次大小和并行配置耦合在一起，尽管它们具有不同的高效工作点。注意力-FFN 分离（AFD）通过微批次流水线将它们分隔到由其连接的 GPU 池中，从而允许小的注意力微批次馈送更大的专家批次。早期设计假设内存受限的完整注意力且 KV 流量随上下文长度线性增长，使用异构 GPU（Zhu 等人，2025 年）或在没有投机解码的情况下放宽 MoE 稀疏性（StepFun Team，2025 年）。

Architectural Asymmetry in Saturation

> **译**：饱和度中的架构不对称性

Each routed expert has hidden dimension h=7168h{=}7168 and intermediate dimension f=5120f{=}5120 (Section 4.2). Block-scaled FP4 quantization uses β4\beta_{4} per element, including scaling metadata. A SwiGLU routed expert processing nen_{e} tokens performs 6​h​f​ne6hf\,n_{e} FLOPs against 3​β4​h​f3\beta_{4}hf weight bytes. With gate/up projection, SwiGLU, and FP4 output quantization fused in FC1, followed by FC2 with BF16 output, the modeled activation traffic is c=β4​h+2​β4​f+2​hc=\beta_{4}h+2\beta_{4}f+2h bytes per token: one FP4 FC1 input read, one FP4 intermediate write/read, and one BF16 FC2 output write. The resulting arithmetic intensity is

> **译**：每个路由专家具有隐藏维度 \(h=7168\) 和中间维度 \(f=5120\)（第 4.2 节）。块缩放 FP4 量化对每个元素使用 \(\beta_{4}\)，包括缩放元数据。处理 \(n_{e}\) 个 token 的 SwiGLU 路由专家针对 \(3\beta_{4}hf\) 权重字节执行 \(6hf\,n_{e}\) FLOP。通过在 FC1 中融合 gate/up 投影、SwiGLU 和 FP4 输出量化，随后是带有 BF16 输出的 FC2，建模的激活流量为每个 token \(c = \beta_{4}h + 2\beta_{4}f + 2h\) 字节：一次 FP4 FC1 输入读取、一次 FP4 中间写入/读取以及一次 BF16 FC2 输出写入。由此产生的算术强度为

 |  | IFFN​(ne)=6​h​f​ne3​β4​h​f+c​ne=Imax​nene+n1/2,I_{\mathrm{FFN}}(n_{e})=\frac{6hf\,n_{e}}{3\beta_{4}hf+c\,n_{e}}=\frac{I_{\max}\,n_{e}}{n_{e}+n_{1/2}}, |  | (19)

where Imax=6​h​f/cI_{\max}=6hf/c is the asymptotic arithmetic intensity and n1/2=3​β4​h​f/cn_{1/2}=3\beta_{4}hf/c tokens is the half-saturation scale. For ne≪n1/2n_{e}\ll n_{1/2}, expert weight traffic dominates, so the FFN can process substantially more tokens with only a modest increase in latency.

> **译**：其中 \(I_{\max} = 6hf/c\) 是渐近算术强度，\(n_{1/2} = 3\beta_{4}hf/c\) 个 token 是半饱和规模。对于 \(n_{e} \ll n_{1/2}\)，专家权重流量占主导地位，因此 FFN 可以处理显著更多的 token，而延迟仅有小幅增加。

Under colocated decoding with expert-parallel width DD, each data-parallel attention rank serves BcoB_{\mathrm{co}} concurrent requests. Top-KK routing activates K=4K{=}4 experts per token out of E=384E{=}384 routed experts, giving mean expert load neco=s​K​D​Bco/En_{e}^{\mathrm{co}}=sKDB_{\mathrm{co}}/E under balanced routing. Increasing expert load toward the compute-bound regime therefore admits three approaches. Increasing BcoB_{\mathrm{co}} enlarges each attention rank’s batch, but is constrained by latency SLOs. Increasing DD aggregates tokens from more ranks, but also increases inter-node communication fan-out; particularly at large batches, dispatch and combine can become bottlenecks and reduce throughput. AFD instead aggregates tokens from multiple attention ranks into a fixed-width FFN group, allowing the FFN to process larger batches without increasing the attention-side batch or widening the expert group.

> **译**：在具有专家并行宽度 \(D\) 的协同解码下，每个数据并行注意力 rank 服务于 \(B_{\mathrm{co}}\) 个并发请求。在 \(E = 384\) 个路由专家中，Top-\(K\) 路由为每个 token 激活 \(K = 4\) 个专家，在平衡路由下给出平均专家负载 \(n_{e}^{\mathrm{co}} = sKDB_{\mathrm{co}}/E\)。因此，将专家负载增加到计算受限 regime 承认三种方法。增加 \(B_{\mathrm{co}}\) 会增大每个注意力 rank 的批次，但受到延迟 SLO 的限制。增加 \(D\) 会聚合来自更多 rank 的 token，但也增加了节点间通信扇出；特别是在大批次下，分发和合并可能成为瓶颈并降低吞吐量。相反，AFD 将来自多个注意力 rank 的 token 聚合到固定宽度的 FFN 组中，允许 FFN 处理更大的批次，而无需增加注意力侧的批次或扩大专家组。

Specifically, let bb be the micro-batch request count per attention rank, RAR_{A} the number of attention ranks, and gg the number of EP16 FFN groups, containing RF=16​gR_{F}=16g FFN ranks in total. Balanced aggregation gives

> **译**：具体而言，设 \(b\) 为每个注意力 rank 的微批次请求数，\(R_{A}\) 为注意力 rank 的数量，\(g\) 为 EP16 FFN 组的数量，总共包含 \(R_{F} = 16g\) 个 FFN rank。平衡聚合给出

 |  | neAFD=s​K​b​(RA/g)E≈b​RA12​g,n_{e}^{\mathrm{AFD}}=\frac{sKb(R_{A}/g)}{E}\approx\frac{bR_{A}}{12g}, |  | (20)

where neAFDn_{e}^{\mathrm{AFD}} is the mean token count per expert in an aggregated micro-batch. Attention micro-batches can thus remain near their efficient saturation range while aggregation improves FFN utilization with only a modest latency increase. Useful aggregation is ultimately bounded by combine throughput before the FFN reaches compute saturation.

> **译**：其中 \(n_{e}^{\mathrm{AFD}}\) 是聚合微批次中每个专家的平均 token 数量。因此，注意力微批次可以保持在其高效饱和范围内，而聚合则以微小的延迟增加改善了 FFN 的利用率。在 FFN 达到计算饱和之前，有用的聚合最终受到合并吞吐量的限制。

Co-Design with Model and Runtime

> **译**：与模型和运行时的协同设计

With sufficient micro-batches in flight and full stage overlap, steady-state throughput is determined by the slowest of attention, FFN computation, and communication, with respective stage times TAT_{A}, TFT_{F}, and TCT_{C} and a pipeline interval governed by max⁡(TA,TF,TC)\max(T_{A},T_{F},T_{C}). GPU-direct dispatch and combine, however, contend with local kernels for compute units and HBM bandwidth. Four co-designed optimizations translate improved expert utilization into net throughput gains:

> **译**：在有足够的微批次在运行且实现完全阶段重叠的情况下，稳态吞吐量由注意力、FFN 计算和通信中最慢的一个决定，其各自的阶段时间分别为 \(T_{A}\)、\(T_{F}\) 和 \(T_{C}\)，流水线间隔由 \(\max(T_{A}, T_{F}, T_{C})\) 控制。然而，GPU 直接分发和合并与本地内核争夺计算单元和 HBM 带宽。四项协同设计的优化将提高的专家利用率转化为净吞吐量收益：

- •

Cross-micro-batch shared-expert fusion. Unlike pure-routed MoEs, M4 runs a local shared expert on each attention rank. Its output is not consumed until the routed dispatch–FFN–combine path completes, before the next layer’s attention. This permits shared-expert inputs from multiple micro-batches to be fused into a single GEMM, amortizing weight reads and reducing per-micro-batch execution cost.

> **译**：跨微批次共享专家融合。与纯路由 MoE 不同，M4 在每个注意力秩（rank）上运行一个本地共享专家。其输出直到路由分发–FFN–合并路径完成、且在下一层注意力之前才会被消费。这允许来自多个微批次的共享专家输入融合成单个 GEMM，从而分摊权重读取并降低每个微批次的执行成本。

- •

Small-batch MSA2 kernels and INT8 combine. The attention pool executes MSA2 kernels tuned for small batches near compute saturation, while INT8 quantization halves combine traffic relative to 16-bit transfers, reducing attention and communication latency.

> **译**：小批次 MSA2 核函数与 INT8 合并。注意力池执行针对接近计算饱和的小批次调优的 MSA2 核函数，而 INT8 量化将合并流量相对 16 位传输减少了一半，从而降低了注意力和通信延迟。

- •

Two-level balancing. Coarse provisioning matches attention and FFN processing capacities. Runtime tuning adjusts micro-batch count and size within the FFN’s flat memory-bound latency regime to maximize throughput without exposing communication overhead.

> **译**：两级负载均衡。粗粒度资源配置匹配注意力与 FFN 的处理能力。运行时调优则在 FFN 处于平坦的内存受限延迟区间内调整微批次数量和大小，以在不暴露通信开销的前提下最大化吞吐量。

- •

EP16 FFN groups. We choose the FFN group width to balance layer latency against attention-side batching efficiency. EP8 doubles the FFN weight-read time relative to EP16, increasing per-layer latency and limiting decoding TPS. Across the relevant EP configurations, combine becomes the bottleneck before the FFN reaches its compute roofline, limiting the useful token count per expert. Figure 12 illustrates this constraint: EP32 provides no larger useful per-expert token batch than EP16, while approximately halving the FFN–combine crossover time. To benefit from the shorter FFN stage time TFT_{F}, attention time TAT_{A} must also decrease; otherwise attention becomes the pipeline bottleneck. Reducing TAT_{A} requires smaller per-rank attention micro-batches in this operating regime, which pushes attention below its efficient saturation range and reduces GPU utilization and end-to-end throughput. EP16 therefore keeps FFN layer latency low while retaining sufficiently large attention micro-batches for efficient execution.

> **译**：EP16 FFN 组。我们选择 FFN 组宽度来平衡层延迟与注意力侧的批处理效率。EP8 的 FFN 权重读取时间是 EP16 的两倍，这会增加单层延迟并限制解码 TPS（每秒生成 Token 数）。在相关的 EP 配置中，合并操作在 FFN 达到计算峰值之前就成为了瓶颈，从而限制了每个专家的有效 Token 数量。图 12 展示了这一约束：EP32 并未提供比 EP16 更大的每个专家有效 Token 批次，同时却将 FFN 与合并的交汇时间大约缩短了一半。为了从更短的 FFN 阶段时间 \(T_{F}\) 中受益，注意力时间 \(T_{A}\) 也必须减少；否则注意力将成为流水线瓶颈。在此运行状态下，减少 \(T_{A}\) 需要更小的每秩注意力微批次，这会使注意力降至其高效饱和范围以下，并降低 GPU 利用率与端到端吞吐量。因此，EP16 既能保持较低的 FFN 层延迟，又能保留足够大的注意力微批次以实现高效执行。

Figure 12: Relative FFN and INT8 combine costs across EP widths. (a) Increasing EP width reduces the FFN–combine crossover load and stage time. (b) Expressing load per expert and dividing stage time by the local expert count reveal a common communication-limited crossover, before the FFN reaches its compute roofline. Wider EP thus shortens the stage time without increasing the useful per-expert token limit. Axes are normalized within each panel; absolute token counts and latency scales are omitted. Curves are analytical estimates using the fused activation-traffic accounting in Equation 19, rather than measurements.

> **译**：图 12：不同 EP 宽度下的相对 FFN 和 INT8 合并成本。（a）增加 EP width（EP 宽度）会减少 FFN 与合并的交汇负载和阶段时间。（b）按每个专家表示负载，并将阶段时间除以本地专家数量，揭示了一个共同的通信受限交汇点，此时 FFN 尚未达到其计算峰值。因此，更宽的 EP 在不增加每个专家有效 Token 限制的前提下缩短了阶段时间。坐标轴在各个子图中进行了归一化处理；绝对 Token 数量和延迟标尺已被省略。曲线使用的是公式 19 中的融合激活流量核算得出的分析估计值，而非测量值。

#### 3.3.4 Power-Aware Kernel and Pipeline Optimization

By eliminating memory stalls and pipeline bubbles, the designs in Sections 3.1 and 3.3.3 keep accelerators continuously busy, so sustained prefill runs reach the device power limit before they reach the compute roofline. Under this power wall, isolated operator latencies cease to predict end-to-end latency additively, which motivates a shift from isolated latency tuning to power-aware programming across the inference workflow.

> **译**：通过消除内存停顿和流水线气泡，3.1 节和 3.3.3 节中的设计使加速器保持持续忙碌状态，从而使持续的 Prefill（预填充）运行在达到计算峰值之前率先触及设备功率极限。在这种功率墙下，孤立的算子延迟不再能够以累加的方式预测端到端延迟，这就促使人们从孤立的延迟调优转向整个推理工作流中的功率感知编程。

From Throttling Observations to Cross-Operator Coupling

> **译**：从限频观察到跨算子耦合

During sustained prefill, compute-intensive QKV and output projections run at a constrained frequency from the first layer, whereas medium-intensity kernels, MSA2 attention and MoE grouped GEMMs, begin near the nominal boost frequency and slow down progressively over subsequent layers. Microbenchmarks attribute this behavior to two interacting timescales of hardware power management: a fast protection mechanism that limits frequency under high instantaneous power demand and a slower adaptive control mechanism that adjusts operating frequency based on accumulated power consumption over multiple observation windows. Because the resulting frequency state is shared across processing resources, power-hungry projections leave a reduced frequency state that penalizes subsequent attention and MoE kernels. Multi-layer prefill ablations isolate this coupling. Replacing the projections with duration-matched placeholders-sustained tensor computation and memory activity maintained below the effective power constraint accelerates the unchanged downstream operators by approximately 10%10\% through higher operating frequencies, exceeding what bypassing the projections altogether achieves. Shaping a kernel’s power can thus benefit its successors more than removing its work. Its pipeline cost includes a power externality through the frequency state inherited by subsequent kernels.

> **译**：在持续预填充期间，计算密集型的 QKV 和输出投影从第一层开始就在受限的频率下运行，而中等强度的核函数（MSA2 注意力和 MoE 分组 GEMM）则从标称加速频率附近开始，在后续层中逐渐减速。微基准测试将这种行为归因于硬件电源管理的两个相互作用的时间尺度：一种是快速保护机制，在瞬时功率需求高时限制频率；另一种是较慢的自适应控制机制，根据多个观察窗口内累积的功耗来调整运行频率。由于产生的频率状态在各个处理资源之间共享，高功耗的投影会留下较低的频率状态，从而对后续的注意力和 MoE 核函数产生负面影响。多层预填充消融实验隔离了这种耦合。用持续时间匹配的占位符（即维持在有效功率约束以下的持续张量计算和内存活动）替换投影，可以通过更高的运行频率使未更改的下游算子加速约 \(10\%\)，这超过了完全绕过投影所达到的效果。因此，塑造一个核函数的功率可以比移除其工作带来更大的益处。其流水线成本包括通过后续核函数继承的频率状态所产生的功率外部性。

Power-Aware Programming across the Inference Workflow

> **译**：推理工作流中的功率感知编程

Treating frequency as a shared pipeline state reshapes how we write, schedule, and benchmark inference kernels:

> **译**：将频率视为共享的流水线状态，重塑了我们编写、调度和对推理核函数进行基准测试的方式：

- •

Accepting hardware throttling rather than dodging it. Dynamic power scales approximately as Pdyn∝fclkκP_{\mathrm{dyn}}\propto f_{\mathrm{clk}}^{\kappa}, where fclkf_{\mathrm{clk}} is operating frequency and κ>2\kappa>2 is the effective exponent over the voltage–frequency range considered. For frequency-scaling workloads, energy per operation therefore scales as Eop∝Pdyn/fclk∝fclkκ−1E_{\mathrm{op}}\propto P_{\mathrm{dyn}}/f_{\mathrm{clk}}\propto f_{\mathrm{clk}}^{\kappa-1}: allowing hardware-managed frequency reduction provides an efficient means of reducing power demand. Empirically, it also preserves throughput more effectively than explicit resource restrictions. Limiting active compute resources or serializing the pipeline can eliminate operation at the power limit, but increases the constrained kernels’ own latency by approximately 6060–150%150\%; idle bubbles sacrifice more computational throughput than subsequent stages can recover. In our measurements, these alternatives yield strict performance regressions.

> **译**：接受硬件限频而非躲避它。动态功率近似随 \(P_{\mathrm{dyn}}\propto f_{\mathrm{clk}}^{\kappa}\) 变化，其中 \(f_{\mathrm{clk}}\) 是运行频率，\(\kappa>2\) 是所考虑的电压–频率范围内的有效指数。对于频率缩放型工作负载，每次操作的能量因此按 \(E_{\mathrm{op}}\propto P_{\mathrm{dyn}}/f_{\mathrm{clk}}\propto f_{\mathrm{clk}}^{\kappa-1}\) 缩放：允许硬件管理的频率降低提供了一种降低功率需求的有效方法。从经验来看，它也比显式资源限制更有效地保持了吞吐量。限制活动的计算资源或串行化流水线可以消除功率极限下的运行，但会将受限核函数自身的延迟增加约 \(60\%\,–\,150\%\)；闲置气泡所牺牲的计算吞吐量远超后续阶段所能恢复的水平。在我们的测量中，这些替代方案会导致严重的性能退化。

- •

Energy-centric kernel tuning for spillover gains. Rather than chasing isolated speed on frequency-insensitive, power-constrained projections, we minimize their EopE_{\mathrm{op}} at fixed arithmetic workload via tile ordering, data-layout transformations, and cooperative data reuse to reduce off-chip memory traffic and cache accesses. Lowering memory traffic and energy consumption in the attention output projection frees power budget that the hardware power-management mechanism can translate into higher operating frequencies for subsequent MSA2 and MoE kernels, reducing multi-layer prefill latency by nearly 6%6\%, with over half of the improvement coming from faster downstream operators.

> **译**：以能量为中心的核函数调优以获取溢出收益。我们不是在对频率不敏感、受功率约束的投影上追求孤立的速度，而是在固定的算术工作负载下通过分块排序、数据布局转换和协同数据复用来最小化其 \(E_{\mathrm{op}}\)，以减少片外内存流量和缓存访问。降低注意力输出投影中的内存流量和能耗，释放了硬件电源管理机制可以转化为后续 MSA2 和 MoE 核函数更高运行频率的功率预算，从而使多层预填充延迟减少近 \(6\%\)，其中一半以上的改进来自于更快的下游算子。

- •

Pipeline-level power budgeting and evaluation. In multi-stream compute–communication overlap (Section 3.3.3), whenever communication lies on the critical path, deliberately reducing the concurrent compute stream’s resource utilization lowers its power demand and preserves operating-frequency headroom for critical-path execution. Correspondingly, candidate kernels are evaluated at full-stage or end-to-end scope rather than in isolation, interleaved in ABBA order to mitigate thermal and frequency-history drift, and profiled against measured operating frequencies: a locally neutral or slightly slower kernel is adopted whenever the downstream frequency recovery it enables outweighs its local cost.

> **译**：流水线级功率预算与评估。在多流计算–通信重叠（3.3.3 节）中，每当通信处于关键路径时，刻意降低并发计算资源的资源利用率会降低其功率需求，并为关键路径执行保留运行频率裕度。相应地，候选核函数是在全阶段或端到端范围内进行评估，而非孤立评估；以 ABBA 顺序交替以减轻热漂移和频率历史漂移，并对照测量的运行频率进行分析：只要其实现的下游频率恢复超过其本地成本，就会采用局部中性或稍慢的核函数。

#### 3.3.5 Fast MegaEngine for Small-Batch Decoding

The preceding discussion focuses on maximizing aggregate throughput through request batching. Interactive and agentic serving also requires high per-request token generation rates at small batch sizes, where weight traffic and fixed execution overheads have limited amortization across requests. We address this regime through persistent megakernels and GPU specialization.

> **译**：前面的讨论侧重于通过请求批处理来最大化聚合吞吐量。交互式和 Agent 式服务还要求在小批次下具有高每个请求的 Token 生成速率，此时权重流量和固定执行开销在请求之间的分摊有限。我们通过持久化巨核函数（megakernels）和 GPU 专用化来解决这一机制。

Our implementation uses eight-way tensor parallelism to partition the weight traffic, executes the decoding step as one chain of persistent kernels to reduce launch and synchronization overheads, and dedicates one of the eight GPUs to the indexer so that block selection runs one layer ahead of the attention it serves.

> **译**：我们的实现采用八路张量并行来划分权重流量，将解码步骤执行为一个持久化内核链以减少启动和同步开销，并将八个 GPU 中的一个专门分配给索引器，使块选择在其服务的注意力机制之前超前运行一层。

Persistent Megakernels.

> **译**：持久化巨型内核（Persistent Megakernels）。

In the implementation described here, each layer executes as two persistent kernels per GPU, an attention-side and an MoE-side kernel, each a grid of one workgroup per compute unit (Figure 13). Workgroups take fixed roles per phase and split into consumer thread groups that drive the matrix unit MMAs and producer thread groups that stream weight pages and KV rows through the asynchronous bulk-copy engine into a barrier ring and carry the cross-rank records. Tensor parallelism is folded into the kernels: the all-reduce of the output projection and of the MoE output is a reduce-scatter and an all-gather over the slice that each rank owns, carried out by pushing 16-byte epoch-tagged records straight into the destination rank’s arena, a buffer mapped into the address space of every GPU; the receiving workgroup polls only the tags it needs and reads data and tag in one single-copy-atomic load. No kernel uses a grid barrier or a collective library, and no step synchronizes with the host. The 136 kernels of a 68-layer step (137 on the indexer rank) form one chain of early dependent kernel launches: a kernel’s consumer threads wait for the predecessor grid just before they trigger the successor rather than at kernel entry, so the workgroups that finish early hand their compute units to the next kernel while the predecessor drains, and the next layer’s normalization workgroups rebuild their input from the owners’ all-gather records without waiting for the predecessor grid. The step replays as two captured execution graphs with no host work between them.

> **译**：在本文所述的实现中，每个层在每个 GPU 上执行为两个持久化内核（一个注意力侧内核和一个 MoE 侧内核），每个内核都是每个计算单元一个工作组的网格（图 13）。工作组在各个阶段承担固定角色，并拆分为驱动矩阵单元 MMA 的消费者线程组，以及通过异步批量复制引擎将权重页和 KV 行流式传输到屏障环并承载跨秩记录的生产者线程组。张量并行被折叠进内核中：输出投影和 MoE 输出的 all-reduce 是对每个秩拥有的切片进行 reduce-scatter 和 all-gather，通过将 16 字节带有纪元标签的记录直接推送到目标秩的 arena（一个映射到每个 GPU 地址空间的缓冲区）中来完成；接收工作组仅轮询其需要的标签，并在一次单复制原子加载中读取数据和标签。没有任何内核使用网格屏障或集合库，也没有任何步骤与主机进行同步。一个 68 层步骤的 136 个内核（索引器秩上为 137 个）构成了早期依赖内核启动的一个链条：内核的消费者线程在触发后继内核之前等待前驱网格，而不是在内核入口处等待，因此提前完成的工作组在前辈排空时将其计算单元交由下一个内核，下一层的归一化工作组则从所有者的 all-gather 记录中重建其输入，而无需等待前驱网格。该步骤重放为两个捕获的执行图，其间没有主机工作。

Figure 13: Decoding timeline of the persistent kernel chain, illustrated for single-request decoding (B=1B=1). From layer 2 on, each layer is two persistent kernels per GPU (outlined), chained by early kernel launch; hand-offs across GPUs are epoch-tagged records pushed into peer-mapped GPU memory (within a GPU also release/acquire counters and per-token stamps), and the tensor-parallel all-reduces (hatched boxes marked AR) run inside the kernels. Rank0 serves the Index Branch: in the kernels of layer nn it scores and selects the blocks of layer n+1n{+}1 from 𝒙n−1′\bm{x}^{\prime}_{n-1} and pushes the block IDs to other ranks, whose attention kernel of layer n+1n{+}1 prefetches exactly the selected KV blocks while its consumers normalize and project.Dedicated Indexer Rank.

> **译**：图 13：持久化内核链的解码时间轴，以单请求解码（B=1）为例说明。从第 2 层开始，每层是每个 GPU 两个持久化内核（带轮廓），通过早期内核启动进行链式连接；跨 GPU 的交接是推送到对端映射 GPU 内存中的带纪元标签的记录（在 GPU 内部还包括释放/获取计数器和每个标记的时间戳），并且张量并行的 all-reduce（带阴影标有 AR 的方框）在内核内部运行。Rank0 服务于索引分支：在第 \(n\) 层的内核中，它从 \(\bm{x}^{\prime}_{n-1}\) 对第 \(n+1\) 层的块进行打分和选择，并将块 ID 推送到其他秩，其第 \(n+1\) 层的注意力内核在其消费者进行归一化和投影的同时，准确预取选定的 KV 块。专门的索引器秩。

The 2-layer indexer lookahead provides the dependency slack needed to overlap index selection and KV loading. In the ultra-low-latency configuration, we exploit this lookahead by running the Index Branch on a dedicated GPU ahead of the Main Branch. Rank0 holds the index projections and the compressed index cache of all 68 layers and serves the index heads alone; other ranks share the 128 query heads of the Main Branch. The Index Branch of layer n+1n{+}1 takes 𝒙n−1′\bm{x}^{\prime}_{n-1}, which is final once the MoE kernel of layer n−1n{-}1 has formed it, so rank0 computes the index of layer n+1n{+}1 inside the kernels of layer nn (Figure 13): its attention-side kernel normalizes 𝒙n−1′\bm{x}^{\prime}_{n-1} from a three-slot residual ring, projects, quantizes and appends the index keys.

> **译**：两层索引器前瞻提供了重叠索引选择和 KV 加载所需的依赖松弛度。在极低延迟配置中，我们通过在主分支前方的一个专门 GPU 上运行索引分支来利用这种前瞻性。Rank0 持有所有 68 层的索引投影和压缩索引缓存，并单独服务索引头；其他秩共享主分支的 128 个查询头。第 \(n+1\) 层的索引分支获取 \(\bm{x}^{\prime}_{n-1}\)（一旦第 \(n-1\) 层的 MoE 内核形成它，该值即确定），因此 rank0 在第 \(n\) 层的内核内部计算第 \(n+1\) 层的索引（图 13）：其注意力侧内核从三槽残差环中对 \(\bm{x}^{\prime}_{n-1}\) 进行归一化、投影、量化并追加索引键。

The exact top-128 selection runs on MoE workgroups that have no routed-expert work, and the block IDs are pushed as records into the attention ranks’ arenas of layer n+1n{+}1. When their attention kernel of layer n+1n{+}1 starts, its producer thread groups find the block IDs already published and, once the predecessor MoE has drained, prefetch exactly the 2,048 recalled tokens while the consumers normalize and project. The first two layers select blocks from their own inputs on the critical path. From layer 2 on, context-dependent index selection largely overlaps with Main Branch attention.

> **译**：精确的 top-128 选择在没有路由专家工作的 MoE 工作组上运行，块 ID 作为记录被推送到第 \(n+1\) 层注意力秩的 arena 中。当它们的第 \(n+1\) 层注意力内核启动时，其生产者线程组发现块 ID 已经发布，并且一旦前驱 MoE 排空，就在消费者进行归一化和投影的同时精确预取 2,048 个被召回的标记。前两层在关键路径上从其自身的输入中选择块。从第 2 层开始，上下文相关的索引选择与主分支注意力大部分重叠。

## 4 Pre-Training

### 4.1 Data Construction

Our pre-training corpus spans web documents, books, scholarly literature, PDFs, code, video, and domain-specific visual data. We enhance all text-data pipelines with image-aware processing, including heuristic image filtering, image deduplication, image–text relevance assessment, and model-based image–text quality scoring. To further strengthen the model’s visual understanding, we construct large-scale, task- and domain-specific visual datasets covering alt-text generation, image captioning, visual grounding, OCR, video understanding, GUI interaction, and visual coding. By jointly training on these unified text, code, and interleaved visual–text sequences from the outset of pre-training, the corpus establishes a strong native multimodal foundation for subsequent long-context mid-training and agentic post-training.

> **译**：我们的预训练语料库横跨网页文档、书籍、学术文献、PDF、代码、视频以及领域特定的视觉数据。我们通过图像感知处理增强了所有文本数据管道，包括启发式图像过滤、图像去重、图像-文本相关性评估以及基于模型的图像-文本质量评分。为了进一步强化模型的视觉理解，我们构建了大规模、任务和领域特定的视觉数据集，涵盖交替文本生成、图像标题生成、视觉定位、OCR、视频理解、GUI 交互和视觉编码。通过在预训练之初对这些统一的文本、代码和交错的视觉-文本序列进行联合训练，该语料库为后续的长文本中期训练和智能体后训练奠定了坚实的本地多模态基础。

### 4.2 Training Setups

Model Architecture.

> **译**：模型架构。

M4 has a hidden size of 7,168 and comprises 68 layers, of which the first four are dense layers. All attention layers adopt MSA2, with the first two layers omitting indexer lookahead. Each attention layer uses 128 query heads and a single KV head with a head dimension of 256; in the Main Branch, the block size is 16 and 2,048 tokens are retrieved per query. The Index Branch uses 16 query heads and a single key head with a head dimension of 128. Each MoE layer comprises 384 routed experts with top-4 routing alongside one shared expert, where each expert has an FFN intermediate size of 5,120.

> **译**：M4 的隐藏层大小为 7,168，包含 68 层，其中前四层为密集层。所有注意力层均采用 MSA2，前两层省略了索引器前瞻。每个注意力层使用 128 个查询头和一个带有 256 头维度的单一 KV 头；在主分支中，块大小为 16，每个查询检索 2,048 个标记。索引分支使用 16 个查询头和一个带有 128 头维度的单一键头。每个 MoE 层包含 384 个路由专家，采用 top-4 路由以及一个共享专家，每个专家的 FFN 中间大小为 5,120。

Training Strategy.

> **译**：训练策略。

We use zero-centered RMSNorm and apply weight decay to the QK-Norm parameters. Optimization follows a Warmup–Stable–Decay (WSD) (Hu et al., 2024) learning-rate schedule with a peak learning rate of 2×10−42\times 10^{-4} and a weight decay of 0.1. For the visual branch, the ViT is first pre-trained on in-house image–text data following the CoCa framework (Yu et al., 2022), jointly optimizing image–text contrastive and autoregressive captioning objectives while progressively increasing input resolution. The encoder is subsequently integrated into a VLM for further multimodal training, during which its absolute positional embeddings are replaced with 3D RoPE. For M4, we transfer only the vision encoder weights from this VLM checkpoint and initialize the multimodal projector from scratch; both the vision encoder and projector are then trained jointly with the LLM, with the ViT learning rate set to one-tenth of the LLM learning rate. The pre-training context length is 24K tokens.

> **译**：我们使用零中心 RMSNorm，并将权重衰减应用于 QK-Norm 参数。优化遵循 Warmup-Stable-Decay (WSD) (Hu et al., 2024) 学习率调度，峰值学习率为 \(2\times 10^{-4}\)，权重衰减为 0.1。对于视觉分支，ViT 首先遵循 CoCa 框架（Yu et al., 2022）在内部图像-文本数据上进行预训练，在逐步增加输入分辨率的同时，联合优化图像-文本对比和自回归标题生成目标。随后，编码器被集成到 VLM 中以进行进一步的多模态训练，在此期间其绝对位置嵌入被替换为 3D RoPE。对于 M4，我们仅从该 VLM 检查点传输视觉编码器权重，并从头开始初始化多模态投影器；随后，视觉编码器和投影器与 LLM 一起进行联合训练，ViT 的学习率设为 LLM 学习率的十分之一。预训练上下文长度为 24K 标记。

## 5 Mid-Training

### 5.1 Data Construction

In addition to natural corpora from pre-training, agentic trajectory data is introduced during mid-training and spans the domains targeted by downstream agentic tasks. Before entering the mixture, all trajectories pass through a processing pipeline consisting of filtering, deduplication and decontamination, refinement, and diversity control. Specifically, we filter out sensitive or toxic content, and low-quality samples; apply exact and fuzzy deduplication to remove identical and near-duplicate trajectories; and decontaminate the data against evaluation benchmarks to prevent test-set leakage. Rather than discarding every imperfect sample, we refine trajectories at both the trajectory and turn levels—rewriting low-quality segments or masking flawed turns out of the training loss. Finally, we monitor and rebalance data composition across domains, agent harnesses, and query distributions. We construct high-quality trajectory data around four complementary objectives: long-context understanding, broad coverage of capabilities and environments, sufficient depth on frontier-level tasks, and robust generalization across deployment settings.

> **译**：除了来自预训练的自然语料库之外，智能体轨迹数据在年中训练阶段引入，并涵盖下游智能体任务所针对的领域。在进入混合之前，所有轨迹都要经过一个处理管道，包括过滤、去重与消污染、精炼以及多样性控制。具体而言，我们过滤掉敏感或有毒内容以及低质量样本；应用精确和模糊去重来移除相同和准重复的轨迹；并对照评估基准对数据进行消污染，以防止测试集泄漏。我们没有丢弃每一个不完美的样本，而是在轨迹和轮次级别精炼轨迹——重写低质量片段或将有缺陷的轮次从训练损失中掩码。最后，我们监控并重新平衡跨领域、智能体 harness 和查询分布的数据组成。我们围绕四个互补的目标构建高质量轨迹数据：长上下文理解、对能力和环境的广泛覆盖、对前沿级任务的足够深度，以及跨部署设置的强大泛化能力。

Long-Context Understanding.

> **译**：长上下文理解。

To strengthen long-context understanding, we construct data around atomic capabilities, including information retrieval, information aggregation, and reasoning over long inputs. Building on these, we use an iterative agentic loop pipeline to construct complex tasks for scenarios such as multi-document understanding and multi-step reasoning. Through these tasks, the model learns to combine these capabilities to solve complex long-context problems.

> **译**：为了强化长文本理解，我们围绕原子能力构建数据，包括信息检索、信息聚合以及对长输入的推理。在此基础之上，我们采用迭代式智能体循环流水线，为多文档理解和多步推理等场景构建复杂任务。通过这些任务，模型学会将这些能力结合起来，以解决复杂的长文本问题。

Broad Capability and Environment Coverage.

> **译**：广泛的能力与环境覆盖。

The trajectory data covers both foundational capabilities and downstream agentic tasks. For foundational capabilities, we curate diverse data spanning instruction following, multimodal perception, general reasoning, and safety alignment. For downstream agentic tasks, we construct executable environments parameterized along three axes (task, file system, and operating system) and collect trajectories within them. Together, these sources cover six core verticals: Coding, Cowork, Computer-Use Agents (CUA), Design, Recursive Self-Improvement (RSI), and Cyber.

> **译**：轨迹数据涵盖基础能力和下游智能体任务。对于基础能力，我们精选了涵盖指令遵循、多模态感知、通用推理和安全对齐的多样化数据。对于下游智能体任务，我们构建了按三个维度（任务、文件系统和操作系统）参数化的可执行环境，并在其中收集轨迹。这些来源共同覆盖了六大核心垂直领域：编程、协作、计算机使用智能体（CUA）、设计、递归自我改进（RSI）和网络安全。

Frontier-Level Depth and Long-Horizon Planning.

> **译**：前沿级的深度与长视角规划。

Beyond broad coverage, we specifically target complex tasks that require sustained planning over hundreds of interaction turns. In close collaboration with leading domain experts, we co-design high-fidelity working environments and curate expert-grade trajectories, so that both the environment dynamics and the task complexity reflect real-world frontier challenges. Training on these trajectories equips the model with meaningful exploration priors for tackling difficult problems during post-training.

> **译**：除了广泛的覆盖面之外，我们还专门针对需要持续数百个交互轮次进行规划的复杂任务。在与顶尖领域专家的紧密合作下，我们共同设计了高保真的工作环境并精选了专家级的轨迹，使环境动态和任务复杂度均能反映出现实世界的的前沿挑战。在这些轨迹上进行训练，为模型在后训练期间攻克难题赋予了有意义的探索先验。

Generalization Across Harnesses and Reasoning Effort Levels.

> **译**：跨 Harness 与推理努力程度级别的泛化性。

To remain robust across deployment settings, the model is trained on dozens of external agent harnesses, including Claude Code (Anthropic, 2026a), Codex (OpenAI, 2026a), OpenCode (OpenCode, 2026), Pi (Zechner, 2026), and WorkBuddy (Tencent, 2026), which expose it to a wide range of interfaces and tool-use protocols. In parallel, we perform targeted optimization for our native harness, MiniMax Code, to deliver a strong end-to-end experience. We further train the model to operate at five explicit reasoning effort levels: low, medium, high, xhigh, and max.

> **译**：为了在各种部署设置中保持鲁棒性，模型在数十个外部智能体 Harness 上进行了训练，包括 Claude Code（Anthropic, 2026a）、Codex（OpenAI, 2026a）、OpenCode（OpenCode, 2026）、Pi（Zechner, 2026）和 WorkBuddy（Tencent, 2026），这使其接触到了广泛的接口和工具使用协议。与此同时，我们对原生 Harness MiniMax Code 进行了针对性优化，以提供强大端到端体验。我们进一步训练模型在五个显式推理努力程度级别下运行：低、中、高、超高和最大。

### 5.2 Training Recipe

Mid-training proceeds in three consecutive stages, each initialized from the final checkpoint of the previous one. The context window is extended with YaRN (see Section 2.4.4). In every stage, the YaRN scale factor is set relative to the original 24K pre-training length rather than compounded from the previous stage, and the optimizer state is re-initialized at the start of the stage. The target context length grows from 24K in pre-training to 192K in Stage 1 and 1M in Stage 2, and the length distribution of the data mixture is adjusted accordingly. In each stage, we tune the sampling ratio of each length bucket so that samples in the newly unlocked length range contribute sufficient training tokens, while shorter samples remain in the mixture.

> **译**：中训练分三个连续阶段进行，每一阶段均初始化自上一阶段的最终检查点。上下文窗口通过 YaRN 进行扩展（见第 2.4.4 节）。在每个阶段中，YaRN 缩放因子是相对于最初的 24K 预训练长度设定的，而不是从上一阶段复合累加的，并且优化器状态在阶段开始时会重新初始化。目标上下文长度从预训练中的 24K 增长到第 1 阶段的 192K 以及第 2 阶段的 1M，数据混合物的长度分布也随之进行了相应调整。在每个阶段中，我们微调每个长度桶的采样比例，使新解锁长度范围内的样本贡献足够的训练Token，同时较短的样本仍保留在混合物中。

Stage 1: Long-Context and Agentic Foundation.

> **译**：第 1 阶段：长文本与智能体基础。

Starting from the final pre-training checkpoint, Stage 1 extends the context window to 192K tokens and introduces trajectory data at scale, with the learning rate warmed up and then decayed linearly. The mixture keeps natural data heavily represented for two reasons: long natural documents provide the long-range dependencies that context extension relies on, and replaying pre-training data limits forgetting of general capabilities as the mixture shifts toward agentic data.

> **译**：从最终预训练检查点出发，第 1 阶段将上下文窗口扩展至 192K 个 Token，并大规模引入轨迹数据，学习率先经历预热随后进行线性衰减。混合物中保持了大量自然数据的占比，原因有二：长自然文档为上下文扩展提供了长程依赖基础，并且在混合物转向智能体数据的过程中，重放预训练数据可限制通用能力的遗忘。

Stage 2: Million-Token Extension.

> **译**：第 2 阶段：百万 Token 扩展。

Stage 2 further extends the context window to 1M tokens, holding the learning rate constant at the final value of Stage 1. It keeps the same balance between natural and trajectory data as Stage 1, while the length distribution is re-tuned for the 1M target. By the end of this stage, the model is expected to handle million-token contexts and to have learned the structure of agentic interactions, so that Stage 3 can concentrate on trajectory quality and coverage rather than on teaching the format from scratch.

> **译**：第 2 阶段将上下文窗口进一步扩展至 1M 个 Token，将学习率保持在第 1 阶段的最终值不变。它保持了与第 1 阶段相同的自然数据与轨迹数据比例，同时针对 1M 目标重新微调了长度分布。在此阶段结束时，模型预期能够处理百万 Token 的上下文，并已学会智能体交互的结构，从而使第 3 阶段能够专注于轨迹的质量和覆盖面，而不必从头教导格式。

Stage 3: Supervised Fine-Tuning.

> **译**：第 3 阶段：监督微调。

Stage 3 performs SFT (Ouyang et al., 2022) on the trajectory-dominated SFT data in our ChatML format, keeping the same YaRN configuration as Stage 2 and using a short learning rate warmup followed by cosine decay. This stage yields a robust and versatile starting point for large-scale post-training (DeepSeek-AI, 2025a; Kimi Team et al., 2025b; Yang et al., 2025).

> **译**：第 3 阶段在我们的 ChatML 格式中以轨迹为主导的 SFT 数据上执行 SFT（Ouyang 等人，2022），保持与第 2 阶段相同的 YaRN 配置，并使用短暂的学习率预热后接余弦衰减。该阶段为大规模后训练产出了稳健且多功能的起点（DeepSeek-AI, 2025a；Kimi Team 等人, 2025b；Yang 等人, 2025）。

## 6 Post-Training

Post-training for M4 is engineered around RL scaling: reliably and predictably turning post-training compute into frontier agentic intelligence on a 2.74T-parameter model. Sustaining RL gains at this scale depends on co-designing three tightly coupled pillars across data, algorithms, and infrastructure: comprehensive automated RL task synthesis (MSynth), a two-stage training paradigm combining domain-specialized RL with multi-teacher on-policy distillation (MOPD), and robust, high-efficiency infrastructure (Forge). We organize these pillars across four subsections:

> **译**：M4 的后训练围绕 RL 缩放进行工程设计：在 2.74 万亿参数的模型上，可靠且可预测地将后训练算力转化为前沿智能体智能。在此规模下维持 RL 收益，取决于跨数据、算法和基础设施协同设计三个紧密耦合的支柱：全面的自动化 RL 任务合成（MSynth）、结合领域专业化 RL 与多教师在策略蒸馏（MOPD）的两阶段训练范式，以及稳健、高效的基础设施（Forge）。我们将这些支柱分为四个小节：

- •

MSynth: Scalable, Standardized, and Comprehensive RL Task Synthesis (Section 6.1). Sustained RL scaling hinges on a large, comprehensive, and high-quality supply of training tasks. To this end, we build MSynth, a fully automated task synthesis system spanning all target domains. MSynth centers on a standard pipeline that mines diverse real-world scenarios into large-scale, standardized Harbor-format (Harbor Framework Team, 2026) RL tasks, followed by an automated downstream refinement loop (Mill) that iteratively reduces task and verifier false positives and false negatives while closing reward-hacking loopholes. Complementing this broad backbone, MSynth integrates three targeted pipelines: synthesizing tasks for underperforming categories, extracting failure patterns from de-identified online trajectories to construct new task seeds, and reconstructing real failure scenarios directly from opt-in internal workspace snapshots, each passed through Mill for the same automated verification and refinement. Because every pipeline executes end to end without manual bottlenecks, MSynth scales verifiable RL data continuously alongside training compute.

> **译**：MSynth：可扩展、标准化且全面的 RL 任务合成（第 6.1 节）。持续的 RL 缩放取决于庞大、全面且高质量的训练任务供应。为此，我们构建了 MSynth，一个跨越所有目标领域的全自动任务合成系统。MSynth 核心是一个标准流水线，它将多样化的现实世界场景挖掘为大规模、标准化的 Harbor 格式（Harbor Framework Team, 2026）RL 任务，随后跟进一个自动化的下游精炼循环（Mill），该循环迭代减少任务和验证器的假阳性与假阴性，同时堵住奖励造假（reward-hacking）漏洞。作为这一广泛骨干的补充，MSynth 集成了三个定向流水线：为表现不佳的类别合成任务、从去标识化的在线轨迹中提取失败模式以构建新的任务种子、以及直接从选择加入的内部工作区快照中重建真实失败场景，每个流水线都通过 Mill 进行相同的自动化验证和精炼。由于每个流水线都无需人工瓶颈地端到端执行，MSynth 能够随训练算力持续扩展可验证的 RL 数据。

- •

Domain-Specialized Reinforcement Learning (Section 6.2). To push capability ceilings across diverse agentic scenarios without cross-domain interference, we first train 28 domain-specialized RL experts in parallel (DeepSeek-AI, 2025a; MiniMax, 2025; Kimi Team et al., 2025a; GLM-5 Team et al., 2026). Running long-horizon RL across 28 specialized tracks on a 3T-class model poses major challenges in training stability, token efficiency, and training efficiency. We introduce targeted algorithmic optimizations to overcome these bottlenecks, achieving smooth, non-saturating capability gains with markedly stronger token efficiency across individual specialist domains.

> **译**：领域专业化强化学习（第 6.2 节）。为了在各种智能体场景中突破能力上限而不产生跨领域干扰，我们首先并行训练了 28 个领域专业化的 RL 专家（DeepSeek-AI, 2025a；MiniMax, 2025；Kimi Team 等人, 2025a；GLM-5 Team 等人, 2026）。在 3T 级模型上跨 28 个专业赛道运行长视角 RL，在训练稳定性、Token 效率和训练效率方面带来了重大挑战。我们引入了有针对性的算法优化来克服这些瓶颈，在各个专业领域内实现了平稳、不饱和的能力提升以及显著增强的 Token 效率。

- •

Multi-Teacher On-Policy Distillation (Section 6.3). To unify these specialists into a single general-purpose model, we next consolidate their capabilities via multi-teacher on-policy distillation (MOPD) (DeepSeek-AI, 2025b; LLM-Core Xiaomi, 2026; Ma et al., 2026). Merging 28 domain experts on a 3T-class model introduces severe challenges in cross-domain generalization, optimization stability, and distillation efficiency. Our algorithmic optimizations consolidate all 28 experts into one generalizable model that matches or slightly exceeds individual specialist ceilings at a fraction of standard distillation compute.

> **译**：多教师在策略蒸馏（第 6.3 节）。为了将这些专家统一为一个单一的通用模型，我们接下来通过多教师在策略蒸馏（MOPD）来整合他们的能力（DeepSeek-AI, 2025b；LLM-Core Xiaomi, 2026；Ma 等人, 2026）。在 3T 级模型上合并 28 个领域专家，在跨领域泛化、优化稳定性和蒸馏效率方面引入了严峻挑战。我们的算法优化将所有 28 个专家整合进一个可泛化的模型中，该模型以极少量的标准蒸馏算力，达到或略微超越了单个专家的能力上限。

- •

Forge: Robust and High-Efficiency Post-Training Infrastructure (Section 6.4). Executing million-token, multi-turn rollouts alongside 28 specialized experts on a 2.74T model far exceeds conventional synchronous RL loops. Built for stability, efficiency, and flexibility, Forge unifies predictive rollout scheduling, in-place prefill/decode hot-switching, and Fast MegaEngine long-tail decoding with bidirectional rollout-training co-optimization (Tree-MSA, rollout-driven EPLB, DSpark with RAR, and a shared Vision Encoder). A unified memory-plane Checkpoint Service further powers delta-based expert hot-switching and fine-grained online fault tolerance, while its integrated agent execution layer (AFlow) onboards arbitrary external harnesses and sandboxes without modification, sustaining high cluster utilization across diverse accelerators.

> **译**：Forge：稳健高效的后训练基础设施（6.4 节）。在 2.74T 模型上执行百万 token、多轮 rollout 以及 28 个专业专家，远超常规的同步 RL 循环。Forge 专为稳定性、效率和灵活性而构建，它统一了预测性 rollout 调度、原位预填充/解码热切换、Fast MegaEngine 长尾解码，并实现了双向 rollout 与训练协同优化（Tree-MSA、rollout 驱动的 EPLB、带 RAR 的 DSpark 以及共享视觉编码器）。统一的内存平面 Checkpoint 服务进一步支持基于增量的专家热切换和细粒度的在线容错，而其集成的智能体执行层（AFlow）则可在不经修改的情况下接入任意外部 harness 和沙盒，在多样化的加速器上保持高集群利用率。

Built for Continuous RL Scaling.

> **译**：专为持续的 RL 扩展而构建。

Together, MSynth, our two-stage domain-specialized RL and MOPD paradigm, and Forge are built for continuous RL scaling, and M4 represents only the beginning of this trajectory. Across all 28 expert tracks and MOPD consolidation, M4’s post-training RL consumed only 21% of the pre-training compute budget, yet performance across core agentic benchmarks continues to climb steadily without clear signs of saturation. Crucially, these three pillars jointly remove the structural bottlenecks that typically stall RL scaling: MSynth continuously expands high-quality verifiable tasks while converting real-world failures into targeted training fuel; domain-specialized RL pushes specialist frontiers across diverse domains while MOPD consolidates them with near-zero capability loss, supporting expansion from 28 to hundreds of expert tracks as well as multi-cycle RL-and-distillation iterations; and Forge sustains robust, high-efficiency RL execution across heterogeneous accelerator pools. As illustrated in Figure 2, with all three pillars working in concert, investing additional RL compute can continue to drive healthy, non-saturating intelligence gains well into the unexplored compute regime.

> **译**：MSynth（我们的两阶段领域专用 RL 与 MOPD 范式）与 Forge 共同专为持续的 RL 扩展而构建，而 M4 仅仅是这一征程的开始。在所有 28 个专家轨道和 MOPD 整合中，M4 的后训练 RL 仅消耗了预训练算力预算的 21%，然而核心智能体基准测试的性能仍在稳步攀升，且没有明显的饱和迹象。至关重要的一点是，这三大支柱共同消除了通常会导致 RL 扩展停滞的结构性瓶颈：MSynth 持续扩展高质量的可验证任务，同时将现实世界的失败转化为有针对性的训练燃料；领域专用 RL 推动了各个多样化领域的专家前沿，而 MOPD 以近乎零能力损失的方式将它们整合，支持从 28 个专家轨道扩展到数百个专家轨道以及多轮 RL 与蒸馏迭代；Forge 则在异构加速器集群中维持了稳健、高效的 RL 执行。如图 2 所示，在这三大支柱的协同作用下，投入额外的 RL 算力可以继续推动健康的、非饱和的智能增益，直至未开发的算力区间。

### 6.1 MSynth: Scalable, Standardized, and Comprehensive RL Task Synthesis

#### 6.1.1 System Overview

Sustained RL scaling requires a continuous, high-throughput supply of verifiable tasks that cover broad real-world competence while actively targeting frontier capability gaps. To achieve this without manual bottlenecks, we build MSynth, a fully automated, end-to-end RL task synthesis system spanning all target agentic domains. Across every domain, MSynth represents tasks in a standardized Harbor format (Harbor Framework Team, 2026) formalized as a self-contained (Query,World,Verifier)(\text{Query},\text{World},\text{Verifier}) triplet: the Query states the user objective in natural, solution-agnostic terms; the World provides an isolated, reproducible execution environment (such as a container image, workspace snapshot, virtual desktop, or multi-service network) containing all accessible files, tools, and states; and the Verifier grades the final state or deliverable via executable assertions, test suites, or fine-grained rubrics while remaining strictly hidden from the policy during rollout.

> **译**：持续的 RL 扩展需要持续、高吞吐量的可验证任务供应，这些任务既要涵盖广泛的现实世界能力，又要积极针对前沿能力缺口。为了在没有人工瓶颈的情况下实现这一点，我们构建了 MSynth——一个完全自动化、端到端的 RL 任务合成系统，跨越了所有目标智能体领域。在每个领域中，MSynth 都将任务表示为标准化的 Harbor 格式（Harbor Framework Team, 2026），并将其形式化为一个自包含的 `(Query, World, Verifier)` 三元组：Query（查询）以自然、与解决方案无关的术语阐述用户目标；World（世界）提供了一个隔离的、可复现的执行环境（例如容器镜像、工作区快照、虚拟桌面或多服务网络），其中包含所有可访问的文件、工具和状态；Verifier（验证器）通过可执行断言、测试套件或细粒度评分标准对最终状态或交付物进行评分，同时在 rollout 期间对策略保持严格隐藏。

Figure 14: Overview of the MSynth RL task synthesis system.Left (Coverage): Four agentic domains (Coding, Cowork, Computer Use, and Cybersecurity) are standardized in Harbor format as (Query,World,Verifier)(\text{Query},\text{World},\text{Verifier}) triplets. Center (Synthesize): A broad Standard Pipeline mines real-world scenarios, while three Targeted Pipelines synthesize tasks from weak categories, de-identified online failure patterns, and opt-in internal workspace snapshots. Right (Refine): All candidates pass through Mill, a context-isolated Author →\rightarrow Solver →\rightarrow Reviewer loop that reduces false negatives (FN) and false positives (FP) before promotion to the RL training pool. A continuous feedback loop routes newly observed failure signals back into the targeted pipelines.

> **译**：图 14：MSynth RL 任务 synthesis 系统的概述。左侧（覆盖范围）：四个智能体领域（编码、协同办公、计算机使用和网络安全）在 Harbor 格式中标准化为 `(Query, World, Verifier)` 三元组。中间（合成）：一个广泛的标准流水线挖掘现实世界场景，而三个有针对性的流水线则从薄弱类别、去标识化的在线失败模式以及选择加入的内部工作区快照中合成任务。右侧（精炼）：所有候选任务都通过 Mill（一个上下文隔离的 `Author -> Solver -> Reviewer` 循环），在晋升到 RL 训练池之前减少假阴性（FN）和假阳性（FP）。一个持续的反馈循环将新观察到的失败信号路由回有针对性的流水线。

As depicted in Figure 14, MSynth is organized into three tightly coupled architectural components:

> **译**：如图 14 所示，MSynth 分为三个紧密耦合的架构组件：

- 1.

Standard Pipeline (Broad Backbone): Continuously mines diverse real-world scenarios and provisions executable sandboxes to generate large-scale, standardized Harbor-format candidate tasks.

> **译**：标准流水线（宽广骨干）：持续挖掘多样化的现实世界场景并配置可执行沙盒，以生成大规模、标准化的 Harbor 格式候选任务。

- 2.

Three Targeted Pipelines (Gap-Driven Complement): Close the data–model feedback loop by generating targeted Harbor candidates from three complementary sources: (i) synthesizing tasks for underperforming capability categories, (ii) extracting recurring failure patterns from de-identified online trajectories to construct new task seeds, and (iii) reconstructing real failure scenarios directly from opt-in internal workspace snapshots.

> **译**：三个有针对性的流水线（缺口驱动的互补）：通过从三个互补来源生成有针对性的 Harbor 候选任务，闭环数据-模型反馈：（i）为表现不佳的能力类别合成任务，（ii）从去标识化的在线轨迹中提取循环出现的失败模式以构建新的任务种子，以及（iii）直接从选择加入的内部工作区快照中重建真实的失败场景。

- 3.

Mill (Unified Automated Refinement Loop): Every candidate task, whether produced by the standard pipeline or any of the three targeted pipelines, passes through Mill for uniform verification and iterative refinement. Driven by an automated, context-isolated Author →\rightarrow Solver →\rightarrow Reviewer loop, Mill iteratively narrows the task–verifier gap while systematically reducing both false negatives (legitimate solutions rejected due to ambiguous specifications, flaky environments, or overly brittle assertions) and false positives (incorrect or shortcut solutions accepted due to weak tests, reward leakage, or reward-hacking loopholes) before promoting tasks into the RL training pool.

> **译**：Mill（统一的自动化精炼循环）：每个候选任务，无论是通过标准流水线还是任何三个有针对性的流水线生成的，都要经过 Mill 进行统一的验证和迭代精炼。在自动化、上下文隔离的 `Author -> Solver -> Reviewer` 循环的驱动下，Mill 迭代缩小任务与验证器的差距，同时在将任务提升到 RL 训练池之前，系统性地减少假阴性（因规范模糊、环境不稳定或断言过于脆弱而被拒绝的合法解）和假阳性（因测试薄弱、奖励泄漏或奖励黑客漏洞而接受的错误或捷径解）。

Because upstream sourcing, targeted seed generation, Harbor packaging, and Mill refinement all run end to end without manual bottlenecks, MSynth scales verifiable RL training data continuously alongside training compute.

> **译**：由于上游采购、有针对性的种子生成、Harbor 打包和 Mill 精炼全流程端到端运行且没有人工瓶颈，MSynth 能够随着训练算力持续扩展可验证的 RL 训练数据。

#### 6.1.2 Multi-Domain Coverage

All target domains in our post-training suite follow this same MSynth pipeline, sharing the standardized Harbor interface and Mill refinement loop while adapting their execution worlds and verification signals to domain-specific needs. In Coding, tasks are built from real-world repositories, pull requests, and coding-agent failure trajectories and graded by deterministic test suites (detailed in Section 6.1.3). In Cowork, agents complete professional workflows across file systems, runtimes, and office applications, verified via executable state assertions for objective checks and fine-grained rubrics for open-ended deliverables. In Computer Use, environments span interactive full-stack websites across diverse verticals alongside Linux, macOS, and Windows virtual desktops hosting a wide range of professional applications, supporting both GUI and hybrid actions with user-simulator clarification. In Cybersecurity, MSynth provisions multi-language containers covering CLI tools, web services, microservices, databases, and Active Directory networks to train end-to-end workflows (including code auditing, reverse engineering, cryptanalysis, and threat hunting) with expert-grounded executable verifiers (Bhatt et al., 2023; Zhang et al., 2025).

> **译**：我们后训练套件中的所有目标领域都遵循相同的 MSynth 流水线，共享标准化的 Harbor 接口和 Mill 精炼循环，同时根据领域特定需求调整其执行世界和验证信号。在编码（Coding）中，任务由真实的仓库、Pull Request 以及编码智能体失败轨迹构建，并通过确定性测试套件进行评分（详见第 6.1.3 节）。在协同办公（Cowork）中，智能体在文件系统、运行时和办公应用程序中完成专业工作流程，通过用于客观检查的可执行状态断言和用于开放式交付物的细粒度评分标准进行验证。在计算机使用（Computer Use）中，环境横跨各垂直领域的交互式全栈网站，以及托管各种专业应用程序的 Linux、macOS 和 Windows 虚拟桌面，支持通过用户模拟器澄清进行 GUI 和混合操作。在网络安全（Cybersecurity）中，MSynth 配置了涵盖 CLI 工具、Web 服务、微服务、数据库和 Active Directory 网络的的多语言容器，以训练端到端工作流程（包括代码审计、逆向工程、密码分析和威胁狩猎），并配有专家基于可执行验证器（Bhatt et al., 2023; Zhang et al., 2025）。

#### 6.1.3 Case Study: Automated Coding Task Synthesis via MSynth

Figure 15: Detailed workflow of the Mill refinement loop. Mill holds the problem statement (instruction.md) and base image (environment/) fixed while refining the verifier (tests/) and proof artifacts (traps/, alternatives/) across four automated stages. (1) Requirement-Driven Authoring builds a blind alternative before aligning tests and crafting single-requirement traps. (2) Mechanical Validation runs an agent-free gate checking reference reproducibility, no-op failure, trap rejection (false positives, FP ↓\downarrow), and alternative acceptance (false negatives, FN ↓\downarrow), triggering in-attempt repair on mismatch. (3) Blind Rollout Review audits verifier-blind Solver rollouts with an isolated Reviewer to grade each trial as correct, FN, or FP. (4) State-Controlled Iteration routes bounded attempts into clean, usable, disputed, or unsolvable outcomes to promote verified tasks or discard unrecoverable ones.

> **译**：图 15：Mill 精炼循环的详细工作流程。Mill 在四个自动化阶段中保持问题陈述（instruction.md）和基础镜像（environment/）不变，同时精炼验证器（tests/）和证明工件（traps/, alternatives/）。（1）需求驱动的编写（Requirement-Driven Authoring）在对齐测试和构建单需求陷阱之前，先构建一个盲测替代方案。（2）机械验证（Mechanical Validation）运行一个无智能体的检查门，检查参考可复现性、无操作失败、陷阱拒绝（假阳性，\(\text{FP} \downarrow\)) 以及替代方案接受（假阴性，\(\text{FN} \downarrow\))，并在不匹配时触发尝试内修复。（3）盲测 Rollout 审核（Blind Rollout Review）使用隔离的 Reviewer 审核验证器盲测的 Solver rollout，将每个试验评为正确、FN 或 FP。（4）状态控制迭代（State Controlled Iteration）将有界尝试路由到干净的、可用的、有争议的或无法解决的结果中，以推广已验证的任务或丢弃不可恢复的任务。

To illustrate how each module in Figure 14 operates in practice, we walk through the Coding instantiation of MSynth across the standard pipeline, the three targeted pipelines, and the shared Mill refinement loop.

> **译**：为了说明图 14 中的每个模块在实际中是如何运作的，我们以标准流水线、三个针对性流水线以及共享的 Mill 精炼循环为例，详细梳理 MSynth 的代码编写实例化过程。

Standard Pipeline: Large-Scale Repository Mining and Harbor Packaging.

> **译**：标准流水线：大规模代码库挖掘与 Harbor 打包。

Backed by a curated multi-language GitHub repository and pull-request lake, the standard pipeline turns real-world PRs into executable Harbor candidates through four stages: curation, environment and signal verification, specification synthesis, and anti-hack packaging (Yang et al., 2024; Pan et al., 2024). It first filters active repositories and merged PRs with balanced sampling, builds per-repository base images using randomized workspace paths (preventing overfitting to fixed directory layouts), and splits each PR cleanly at the file level into a reference code patch and a candidate test patch. On each pre-fix commit, an environment agent provisions dependencies and test-parsing scripts; repeated multi-sandbox runs then filter out flaky tests and unstable setups while classifying deterministic fail-to-pass (F2P), newly added missing-to-pass (M2P), and pass-to-pass (P2P) transitions with PR-relevance checks. Next, a specification agent aligns issue descriptions with verified test coverage to write solution-agnostic, leak-free problem statements, followed by semantic-preserving multilingual and stylistic augmentation. Each instance is finally packaged into Harbor format with pre-rollout Git history sanitization and isolated dual-container grading to guard test paths against tampering. While this upstream pipeline scales runnable environments and passing oracles reliably, residual specification–verifier gaps and subtle reward-hacking surfaces remain for Mill to resolve.

> **译**：在精选的多语言 GitHub 代码库和 Pull Request（PR）数据湖的支持下，标准流水线通过四个阶段将真实世界的 PR 转化为可执行的 Harbor 候选任务：数据筛选、环境与信号验证、规范合成以及防破解打包（Yang 等，2024；Pan 等，2024）。它首先通过均衡采样过滤出活跃的代码库和已合并的 PR，使用随机化的工作区路径构建每个代码库的基础镜像（以防止对固定目录布局过拟合），并在文件级别将每个 PR 清晰地拆分为参考代码补丁和候选测试补丁。在每个修复前提交（pre-fix commit）上，环境 agent 会配置依赖项和测试解析脚本；随后，多次重复的多沙盒运行会过滤掉不稳定的测试和不稳定的设置，同时通过 PR 相关性检查将确定性的“失败转通过”（F2P）、新增加的“缺失转通过”（M2P）和“通过转通过”（P2P）转换进行分类。接着，规范 agent 将问题描述与经过验证的测试覆盖率进行对齐，以编写与解法无关、无泄漏的问题描述，随后进行保持语义的多语言和风格增强。最后，每个实例都被打包为 Harbor 格式，并附带预发布前的 Git 历史净化以及隔离的双容器评分，以防止测试路径遭到篡改。虽然这个上游流水线能够可靠地扩展可运行环境和通过预言机，但残留的“规范-验证器”差距以及微小的奖励破解面仍然留待 Mill 来解决。

Targeted Pipelines: Three Feedback-Driven Synthesis Channels.

> **译**：针对性流水线：三个基于反馈的合成通道。

Complementing uniform repository mining, MSynth runs three parallel targeted pipelines (Figure 14, lower left), each outputting standardized Harbor candidates for Mill.

> **译**：为了对均匀的代码库挖掘进行补充，MSynth 运行了三个平行的针对性流水线（图 14 左下角），每个流水线都为 Mill 输出标准化的 Harbor 候选任务。

Weak-Category Synthesis closes systematic gaps across specific coding task types and technical domains (such as multi-file refactoring, performance optimization, codebase migration, or underrepresented language ecosystems) that are sparsely covered under natural PR frequencies. The pipeline first profiles policy performance by task taxonomy and ecosystem to pinpoint underperforming categories, then queries the curated repository and PR data lake specifically for codebases and historical changes matching those profiles. Reusing the same automated environment provisioning, deterministic F2P/M2P/P2P signal extraction, solution-agnostic query synthesis, and anti-hack Harbor packaging as the standard pipeline, it concentrates synthesis throughput on challenging, under-covered workflows before forwarding candidates to Mill.

> **译**：弱项类别合成（Weak-Category Synthesis）弥补了特定编码任务类型和技术领域（如多文件重构、性能优化、代码库迁移或代表性不足的语言生态系统）中的系统性差距，这些领域在自然 PR 频率下的覆盖范围较为稀疏。该流水线首先按任务分类法和生态系统分析策略性能，以找出表现不佳的类别，然后专门针对符合这些特征的代码库和历史变更查询精选的代码库和 PR 数据湖。它复用了与标准流水线相同的自动化环境配置、确定性的 F2P/M2P/P2P 信号提取、与解法无关的查询合成以及防破解的 Harbor 打包，将合成吞吐量集中在具有挑战性且覆盖不足的工作流上，然后再将候选任务转发给 Mill。

Online Failure-Pattern Mining converts recurring errors from de-identified external deployments into verifiable tasks despite the absence of container snapshots (as external usage runs inside diverse third-party harnesses). The pipeline first abstracts recurring failures into textual pattern seeds summarizing the trigger context and expected behavior, then samples pre-built lake repositories passing an active repo-fit check that verifies concrete code triggers and publicly grounded constraints. An authoring agent constructs a complete Harbor task on each fitting repository (with script or rubric verifiers, alternative solutions, and a trap reproducing the mistake), followed by mechanical validation and target-model trigger calibration: tasks where repeated policy rollouts do not reproduce the mistake are discarded directly rather than made artificially harder, and surviving candidates pass a pattern-alignment review before entering Mill.

> **译**：在线失败模式挖掘（Online Failure-Pattern Mining）将去标识化的外部部署中的反复出现的错误转化为可验证的任务，尽管此时缺乏容器快照（因为外部使用是在各种第三方 Harness 内部运行的）。该流水线首先将反复出现的错误抽象为文本模式种子，总结触发上下文和预期行为，然后采样通过了活跃代码库适应性检查（验证具体代码触发因素和公开落地的约束条件）的预构建湖区代码库。一个创作 agent 在每个符合条件的代码库上构建一个完整的 Harbor 任务（带有脚本或评判标准验证器、替代解法以及复现错误的陷阱），随后进行机械验证和目标模型触发校准：如果重复的策略 Rollout 无法复现错误，则直接丢弃任务而不是人为使其变得更加困难，存活的候选任务在进入 Mill 之前需通过模式对齐审查。

Workspace Snapshot Replay, in contrast to trajectory-only online data, leverages opt-in internal coding feedback where the initial workspace snapshot is available under compliance safeguards. Rather than abstracting a failure pattern and transferring it onto a different public repository, this pipeline filters and annotates raw trajectories to isolate genuine coding failures, directly restores the captured workspace snapshot as the initial Harbor container image (sanitizing sensitive or solution-leaking artifacts), and synthesizes a solution-agnostic specification together with executable behavioral and regression verifiers anchored in the restored environment. This preserves complex local dependency trees, build configurations, and workspace states that cannot be faithfully recreated from trajectory logs alone.

> **译**：与仅有轨迹的在线数据相比，工作区快照重放（Workspace Snapshot Replay）利用了在合规保障下可用的选择性加入（opt-in）内部编码反馈。该流水线没有抽象失败将其转移到不同的公共代码库上，而是过滤并标注原始轨迹以隔离真正的编码 failures，直接将捕获的工作区快照恢复为初始的 Harbor 容器镜像（净化敏感或泄漏解法的工件），并结合在恢复环境中锚定的可执行行为和回归验证器，合成了与解法无关的规范。这保留了仅从轨迹日志中无法忠实重现的复杂本地依赖树、构建配置和工作区状态。

Empirically, training exclusively on narrow targeted batches risks distribution shift and regression on broad coding competence; we therefore co-train Mill-verified targeted tasks with the broad standard-pipeline pool so targeted fixes reinforce overall generalization.

> **译**：从经验来看，仅在狭窄的针对性批次上进行训练存在分布偏移以及广泛编码能力退化的风险；因此，我们将经 Mill 验证的针对性任务与广泛的标准流水线池进行联合训练，从而使针对性的修复能够巩固整体泛化能力。

Mill: Unified Automated Verification and Refinement.

> **译**：Mill：统一的自动化验证与精炼。

All Harbor candidates from the standard and targeted pipelines converge into Mill (Figure 14, right; detailed in Figure 15), whose core objective is to narrow the task–verifier gap, reduce both false negatives and false positives, and eliminate reward-hacking loopholes before RL training. To preserve task authenticity while achieving this goal, Mill holds upstream problem statements and base container images fixed, permitting edits to the verifier and proof deliveries (alternatives and traps) alongside guarded adjustments to execution hooks or reference patches only when they contradict the specification.

> **译**：来自标准流水线和针对性流水线的所有 Harbor candidate 都汇聚到 Mill 中（图 14 右侧；详见图 15），其核心目标是缩小“任务-验证器”的差距，减少漏报（false negatives）和误报（false positives），并在 RL 训练前消除奖励破解的漏洞。为了在实现这一目标的同时保持任务的真实性，Mill 保持上游问题描述和基础容器镜像不变，仅允许对验证器和证明交付物（替代方案和陷阱）进行编辑，并且只有在执行钩子或参考补丁与规范相矛盾时，才对它们进行受保护的调整。

Refinement proceeds through four automated stages with strict context isolation across the Author, Solver, and Reviewer agents: requirement-driven authoring, mechanical validation, blind rollout review, and state-controlled iteration. In each attempt, the Author first inspects only the problem statement and base repository to decompose explicit and implied requirements and implement an independent alternative solution, before opening the original tests and reference patch to refine behavioral checks, restore untouched baseline regression tests, and build single-requirement traps. Every revision must pass an agent-free Mechanical Gate verifying repeated reference passes, no-op failure, complete trap rejection (suppressing false positives), and alternative acceptance (suppressing false negatives), with any mismatch triggering an in-attempt repair turn back to the Author. Validated candidates then undergo multiple independent, verifier-blind Solver rollouts, audited by a Reviewer that sees only the task as executed (with no access to traps, alternatives, or author reports) and replays candidate patches against a structured defect and shortcut taxonomy (spanning unsolvable specs, leakage, broken or flaky verifiers, over- or under-constrained checks, and history or test tampering) to grade each trial as correct, false negative, or false positive. Finally, a rule-based Controller classifies each attempt over a bounded number of rounds as clean (delivered immediately), usable (checkpointed as a fallback while retrying for clean), disputed (sent to a fresh Author sandbox with review findings, misgraded trials, and earlier attempts), or unsolvable (rejected); candidates that remain unsolvable or disputed after the final attempt are discarded unless a usable fallback exists, and persistently unsolved tasks are filtered out before entering the RL training pool.

> **译**：精炼过程通过四个自动化阶段进行，并在作者（Author）、解题者（Solver）和审查者（Reviewer）agent 之间实行严格的上下文隔离：需求驱动的创作、机械验证、盲测 Rollout 审查以及状态受控的迭代。在每次尝试中，Author 首先仅检查问题描述和基础代码库，以分解显式和隐式需求并实现独立的替代解法，然后才打开原始测试和参考补丁，以精炼行为检查、恢复未动过的基线回归测试并构建单需求陷阱。每一次修改都必须通过一个无 agent 的机械门控（Mechanical Gate），该门控验证重复的参考通过、无操作失败、完全的陷阱拒绝（抑制误报）以及替代方案接受（抑制漏报），若有任何不匹配则会触发返回给 Author 的尝试内修复轮次。经过验证的候选任务随后会经历多次独立的、对验证器盲打的 Solver Rollout，并由 Reviewer 进行审核。Reviewer 仅能看到执行时的任务（无权访问陷阱、替代方案或作者报告），并针对结构化的缺陷和捷径分类（跨越无法求解的规范、泄漏、损坏或不稳定的验证器、过度或约束不足的检查，以及历史或测试篡改）重放候选补丁，从而将每次试验评定为正确、漏报或误报。最后，基于规则的 Controller 在有限的轮数内对每次尝试进行分类：干净的（立即交付）、可用的（作为回退进行检查点保存，同时继续重试干净的版本）、有争议的（发送至带有审查结果、错误分级试验以及先前尝试的新 Author 沙盒）或无法求解的（拒绝）；在最后一次尝试后仍然无法求解或存在争议的候选任务将被丢弃，除非存在可用的回退，并且在进入 RL 训练池之前会过滤掉持续未解的任务。

### 6.2 Domain-Specialized Reinforcement Learning

#### 6.2.1 Expert Portfolio Overview

Rather than optimizing a single policy over a highly heterogeneous mixture of tasks, we distribute RL training across a broad portfolio of domain-specialized experts (DeepSeek-AI, 2025b; LLM-Core Xiaomi, 2026; Ma et al., 2026). Training distinct task distributions in parallel prevents cross-domain interference across trajectories with vastly different horizons, interaction protocols, and reward structures, while enabling independent tracks to run concurrently across diverse accelerator clusters. Within each broad domain, experts are further partitioned by task family, environment, agent harness, and reward design, preserving focused optimization signals tailored to each workload.

> **译**：与其在一个高度异构的任务组合上优化单一策略，我们转而将强化学习训练分摊到广泛的领域专业专家组合中（DeepSeek-AI, 2025b；LLM-Core Xiaomi, 2026；Ma et al., 2026）。并行训练不同的任务分布，可以防止在轨迹长度、交互协议和奖励结构截然不同的轨迹之间产生跨领域干扰，同时使各独立轨道能够在各种加速器集群上并发运行。在每个宽泛的领域内，专家们会进一步按任务家族、环境、智能体开发套件（agent harness）以及奖励设计进行划分，从而保留针对每个工作负载量身定制的聚焦优化信号。

As summarized in Table 1, M4’s RL stage comprises 28 expert training tracks spanning 7+ domains. The majority of the portfolio targets complex agentic and technical verticals, led by Coding and Terminal Use and Agent, alongside dedicated tracks for Computer Use, Design and Artifacts, and Cybersecurity. These are complemented by scientific and professional domains covering Science, Finance, and other specialized areas such as legal, consulting, and circuit engineering. Because each track trains independently from the shared SFT cold-start checkpoint, the portfolio scales straightforwardly as new domains or specialized sub-tasks are introduced, with all resulting specialist policies subsequently consolidated into a single unified model in the Scale-In MOPD stage.

> **译**：如表 1 总结所示，M4 的强化学习阶段包含横跨 7 个以上领域的 28 个专家训练轨道。该组合的大多数目标指向复杂的智能体与技术垂直领域，以“代码与终端使用及智能体”为首，并辅以针对“计算机使用”、“设计与构件”以及“网络安全”的专属轨道。这些轨道与涵盖科学、金融的科学及专业领域互为补充，同时还涉足法律、咨询和电路工程等其他专业领域。由于每个轨道都从共享的 SFT 冷启动检查点独立进行训练，因此随着新领域或专门子任务的引入，该组合能够直接扩展，最终所有生成的专家策略都会在“同质化折叠（Scale-In）MOPD”阶段合并为一个统一的模型。

Table 1: Overview of our domain-specialized expert portfolio, comprising 28 specialized experts across 7+ domains.

> **译**：表 1：我们的领域专业专家组合概览，包含横跨 7 个以上领域的 28 个专业专家。

 | Domain | Representative Expert Families | # Experts

 | Coding | Issue resolution, repository generation, code migration, code quality optimization, machine learning, GPU/CUDA kernel optimization, algorithmic and systems optimization, low-level performance engineering, and agentic behavioral alignment | 9

 | Terminal Use & Agent | Complex shell workflows, command-line tooling, and Linux/systems operations; enterprise workflow automation, professional knowledge deliverables, deep research, and business simulation | 6

 | Computer Use | GUI grounding, general computer use, productivity software, and creative software | 4

 | Design & Artifacts | 3D generation and code-to-video; game development, vector graphics (SVG), and web development | 2

 | Science | Mathematical and scientific problem solving; expert knowledge across disciplines | 2

 | Cybersecurity | Code auditing, vulnerability remediation, reverse engineering, threat hunting, Web3 security, and cryptanalysis | 1

 | Finance | Equity research, financial modeling and valuation, M&A and corporate finance due diligence, accounting and tax/audit compliance, and quantitative/risk modeling | 2

 | Other Specialized Domains | Legal and consulting; circuit engineering | 2

 | Total | 7+ domains | 28

#### 6.2.2 Base Training Recipe

RL Objective and Low-Precision Training.

> **译**：强化学习目标与低精度训练。

We use Clipped Importance Sampling Policy Optimization (CISPO) (MiniMax, 2025) as the base algorithm for domain-specialized reinforcement learning. Given a group of trajectories {yi}i=1G\{y_{i}\}_{i=1}^{G} sampled from the rollout policy πroll\pi_{\mathrm{roll}}, CISPO optimizes

> **译**：我们采用裁剪重要性采样策略优化（CISPO）（MiniMax, 2025）作为领域专业强化学习的基础算法。给定一组从采样策略 \(\pi_{\mathrm{roll}}\) 中抽样的轨迹 \(\{y_{i}\}_{i=1}^{G}\)，CISPO 优化的目标为：

 |  | 𝒥CISPO(θ)=𝔼x,{yi}i=1G∼πroll(⋅∣x)[1∑i=1G|yi|∑i=1G∑t=1|yi|sg[min(ri,t(θ),c)]Ai,tlogπθ(yi,t∣x,yi,<t)],\mathcal{J}_{\mathrm{CISPO}}(\theta)=\mathbb{E}_{x,\;\{y_{i}\}_{i=1}^{G}\sim\pi_{\mathrm{roll}}(\cdot\mid x)}\left[\frac{1}{\sum_{i=1}^{G}|y_{i}|}\sum_{i=1}^{G}\sum_{t=1}^{|y_{i}|}\operatorname{sg}\left[\min\left(r_{i,t}(\theta),c\right)\right]A_{i,t}\log\pi_{\theta}(y_{i,t}\mid x,y_{i,<t})\right], |  | (21)

where

 |  | ri,t​(θ)=πθ​(yi,t∣x,yi,<t)πroll​(yi,t∣x,yi,<t).r_{i,t}(\theta)=\frac{\pi_{\theta}(y_{i,t}\mid x,y_{i,<t})}{\pi_{\mathrm{roll}}(y_{i,t}\mid x,y_{i,<t})}. |  | (22)

Here, Ai,tA_{i,t} denotes the advantage estimate, cc bounds the importance-sampling weight, and sg⁡[⋅]\operatorname{sg}[\cdot] denotes stop-gradient. The normalization by the total number of tokens weights all tokens equally across trajectories of different lengths. The clipped importance weights rescale token-level policy gradients without being differentiated through, preventing tokens with large policy mismatch from dominating the update. For brevity, we omit the trajectory index ii when discussing a single trajectory. In practice, to align with online inference deployment and accelerate training, we perform RL training in FP4 precision.

> **译**：其中，\(A_{i,t}\) 表示优势估计值，\(c\) 用于界定重要性采样权重，\(\operatorname{sg}[\cdot]\) 表示停止梯度。通过总标记数（token）进行的归一化会为不同长度的轨迹中的所有标记赋予相同的权重。裁剪后的重要性权重在不参与微分的情况下重新调整标记级别的策略梯度，从而防止策略失配严重的标记主导更新。为了简便起见，在讨论单条轨迹时我们省略了轨迹索引 \(i\)。在实践中，为了与在线推理部署保持一致并加速训练，我们在 FP4 精度下执行强化学习训练。

Optimization and Training Stability.

> **译**：优化与训练稳定性。

We adopt the Muon optimizer (Jordan et al., 2024; Liu et al., 2025), under which Muon updates the two-dimensional backbone weight matrices while AdamW (Loshchilov and Hutter, 2019) updates the remaining parameters, including token embeddings, normalization layers, and the LM head. We note that the AdamW stability constant ε\varepsilon plays an important role in damping low-magnitude gradient components during on-policy training.

> **译**：我们采用 Muon 优化器（Jordan et al., 2024；Liu et al., 2025），在此框架下，Muon 更新二维骨干网权重矩阵，而 AdamW（Loshchilov and Hutter, 2019）则更新其余参数，包括标记嵌入、归一化层以及语言模型（LM）头部。我们注意到，AdamW 的稳定性常数 \(\varepsilon\) 在策略训练期间抑制低幅梯度分量方面发挥着重要作用。

Consider a row wk∈ℝdw_{k}\in\mathbb{R}^{d} of the LM head associated with token kk, and let ht∈ℝdh_{t}\in\mathbb{R}^{d} denote the final-layer hidden state at token position tt given (x,y<t)(x,y_{<t}), so that the logit of token kk is wk⊤​htw_{k}^{\top}h_{t} and πθ​(k∣x,y<t)\pi_{\theta}(k\mid x,y_{<t}) is obtained by a softmax over all logits. Under a general policy-gradient update (omitting importance weighting and normalization for brevity), the gradient of the token-level loss −At​log⁡πθ​(yt∣x,y<t)-A_{t}\log\pi_{\theta}(y_{t}\mid x,y_{<t}) with respect to wkw_{k} is

> **译**：考虑与标记 \(k\) 相关的语言模型头部的一行 \(w_{k}\in\mathbb{R}^{d}\)，并设 \(h_{t}\in\mathbb{R}^{d}\) 表示在给定 \((x,y_{<t})\) 的情况下标记位置 \(t\) 处的最后一层隐藏状态，从而标记 \(k\) 的逻辑斯蒂输出（logit）为 \(w_{k}^{\top}h_{t}\)，而 \(\pi_{\theta}(k\mid x,y_{<t})\) 则通过对所有 logits 进行 softmax 运算获得。在常规的策略梯度更新下（为简便起见，省略了重要性加权和归一化），标记级损失 \(-A_{t}\log\pi_{\theta}(y_{t}\mid x,y_{<t})\) 关于 \(w_{k}\) 的梯度为：

 |  | gt,k=−At(𝟙[yt=k]−πθ(k∣x,y<t))ht,g_{t,k}=-A_{t}\left(\mathbb{1}[y_{t}=k]-\pi_{\theta}(k\mid x,y_{<t})\right)h_{t}, |  | (23)

where 𝟙​[⋅]\mathbb{1}[\cdot] denotes the indicator function. For the sampled token (k=ytk=y_{t}), this gradient contains a direct learning signal. For unsampled tokens (k≠ytk\neq y_{t}), however, it reduces to At​πθ​(k∣x,y<t)​htA_{t}\,\pi_{\theta}(k\mid x,y_{<t})\,h_{t}, a softmax residual whose magnitude scales with πθ​(k∣x,y<t)\pi_{\theta}(k\mid x,y_{<t}). Such residuals are individually negligible for low-probability tokens but occur across a large fraction of the vocabulary and may accumulate into substantial parameter drift.

> **译**：其中 \(\mathbb{1}[\cdot]\) 表示指示函数。对于采样得到的标记（\(k=y_{t}\)），该梯度包含直接的学习信号。然而，对于未采样的标记（\(k\neq y_{t}\)），它简化为了 \(A_{t}\,\pi_{\theta}(k\mid x,y_{<t})\,h_{t}\)，这是一个 softmax 残差，其幅值随 \(\pi_{\theta}(k\mid x,y_{<t})\) 缩放。此类残差对于低概率标记而言通常微不足道，但它们会出现在很大一部分词表中，并可能累积成显著的参数漂移。

Let g¯k(s)\bar{g}_{k}^{(s)} denote the aggregate of gt,kg_{t,k} over all valid tokens in the batch at optimizer step ss. The corresponding AdamW update is

> **译**：设 \(\bar{g}_{k}^{(s)}\) 表示批次中所有有效标记的 \(g_{t,k}\) 在优化器步骤 \(s\) 上的聚合。相应的 AdamW 更新为：

 |  | Δ​wk(s)=−ηs​m^k(s)v^k(s)+ε,\Delta w_{k}^{(s)}=-\eta_{s}\frac{\hat{m}_{k}^{(s)}}{\sqrt{\hat{v}_{k}^{(s)}}+\varepsilon}, |  | (24)

where m^k(s)\hat{m}_{k}^{(s)} and v^k(s)\hat{v}_{k}^{(s)} are the bias-corrected first- and second-moment estimates of g¯k(s)\bar{g}_{k}^{(s)}, all operations are element-wise, and decoupled weight decay is omitted. When v^k(s)≪ε\sqrt{\hat{v}_{k}^{(s)}}\ll\varepsilon, the denominator is dominated by ε\varepsilon, which suppresses the adaptive amplification of small gradients; conversely, when v^k(s)≫ε\sqrt{\hat{v}_{k}^{(s)}}\gg\varepsilon, the standard adaptive scaling is preserved. An excessively small ε\varepsilon therefore normalizes even tiny softmax residuals in the LM head into non-negligible updates. We instead choose ε\varepsilon above the residual-gradient scale but below that of informative gradients. In this regime, ε\varepsilon selectively damps low-magnitude residual updates, reducing drift in the LM head, embeddings, and normalization parameters while preserving meaningful policy updates.

> **译**：其中 \(\hat{m}_{k}^{(s)}\) 和 \(\hat{v}_{k}^{(s)}\) 是 \(\bar{g}_{k}^{(s)}\) 经过偏差校正的一阶和二阶矩估计，所有运算均按元素进行，并且省略了解耦权重衰减。当 \(\sqrt{\hat{v}_{k}^{(s)}}\ll\varepsilon\) 时，分母由 \(\varepsilon\) 主导，从而抑制了小梯度的自适应放大；相反，当 \(\sqrt{\hat{v}_{k}^{(s)}}\gg\varepsilon\) 时，标准的自适应缩放得以保留。因此，过小的 \(\varepsilon\) 会将语言模型头部中哪怕极小的 softmax 残差也归一化为不可忽视的更新。相反，我们将 \(\varepsilon\) 选择在残差梯度规模之上、但在信息丰富梯度规模之下。在此区间内，\(\varepsilon\) 有选择地阻尼低幅度的残差更新，从而减少语言模型头部、嵌入和归一化参数中的漂移，同时保留有意义的策略更新。

In FP4 RL, small updates to the FP32 master weights (Micikevicius et al., 2017) may be lost during quantization and fail to propagate to the low-precision model parameters used for rollouts, resulting in limited early-stage improvement and slower convergence. We find that initializing the master weights from high-precision SFT master weights, or using stochastic rounding (Gupta et al., 2015) when synchronizing to FP4 parameters, can improve update sensitivity and accelerate convergence. These strategies are enabled independently for each domain based on empirical results.

> **译**：在 FP4 强化学习中，对 FP32 主权重（master weights）（Micikevicius et al., 2017）的微小更新可能会在量化过程中丢失，并且无法传播到用于前向 rollout 的低精度模型参数，从而导致早期改进有限且收敛变慢。我们发现，从高精度的 SFT 主权重初始化主权重，或者在同步到 FP4 参数时使用随机舍入（stochastic rounding）（Gupta et al., 2015），可以提高更新敏感性并加速收敛。这些策略根据实证结果针对每个领域独立启用。

#### 6.2.3 Reasoning-Effort Control

Joint Reasoning and Turn Penalties.

> **译**：联合推理与轮次惩罚。

We jointly train the model at multiple reasoning-effort levels to provide explicit control over the performance-cost trade-off. Following DeepSeek-V4.1-Flash (DeepSeek-AI, 2026a), we represent the requested effort by a scalar bb and sample

> **译**：我们在多个推理努力水平（reasoning-effort levels）下对模型进行联合训练，以便对性能与成本之间的权衡提供显式控制。参照 DeepSeek-V4.1-Flash（DeepSeek-AI, 2026a），我们用标量 \(b\) 表示请求的努力水平并进行采样：

 |  | yb,j∼πroll(⋅∣x,b),b∈ℬ,j=1,…,Mb,y_{b,j}\sim\pi_{\mathrm{roll}}(\cdot\mid x,b),\qquad b\in\mathcal{B},\quad j=1,\ldots,M_{b}, |  | (25)

where the responses sharing the same (x,b)(x,b) form a subgroup 𝒢x,b={yb,j}j=1Mb\mathcal{G}_{x,b}=\{y_{b,j}\}_{j=1}^{M_{b}} for computing group-relative advantages (Shao et al., 2024). DeepSeek-V4.1-Flash (DeepSeek-AI, 2026a) controls reasoning cost through an effort-dependent token penalty whose coefficient decreases exponentially with bb:

> **译**：其中共享相同 \((x,b)\) 的响应构成用于计算群组相对优势的子群 \(\mathcal{G}_{x,b}=\{y_{b,j}\}_{j=1}^{M_{b}}\)（Shao et al., 2024）。DeepSeek-V4.1-Flash（DeepSeek-AI, 2026a）通过与努力相关的标记惩罚来控制推理成本，其系数随 \(b\) 呈指数衰减：

 |  | k⁡(b)=k0​exp⁡(−b−bminτ),τ=λ​Δ​b¯.k(b)=k_{0}\exp\left(-\frac{b-b_{\min}}{\tau}\right),\qquad\tau=\lambda\overline{\Delta b}. |  | (26)

Here, k0k_{0} controls the overall efficiency pressure, bminb_{\min} is the lowest training effort, Δ​b¯\overline{\Delta b} is the average spacing between training effort levels, and λ\lambda controls how rapidly the penalty decays.

> **译**：在此，\(k_{0}\) 控制整体效率压力，\(b_{\min}\) 是最低的训练努力水平，\(\overline{\Delta b}\) 是训练努力水平之间的平均间距，\(\lambda\) 控制惩罚衰减的速度。

We find that controlling reasoning length alone can produce an undesirable form of efficiency. The model may shorten its initial reasoning but compensate through repeated tool calls and revision rounds, reducing token count while making execution more fragmented and less transferable. We therefore extend the token penalty with an effort-dependent turn penalty. Let ℓb,j\ell_{b,j} be the total number of reasoning tokens and nb,jn_{b,j} the number of interaction turns in trajectory yb,jy_{b,j}. Our joint efficiency penalty takes the simple form

> **译**：我们发现，单纯控制推理长度可能会产生一种不良的效率形式。模型可能会缩短其初始推理，但通过重复的工具调用和修订轮次来进行补偿，从而在减少标记总数的同时使执行过程更加碎片化、更不易迁移。因此，我们在标记惩罚中扩展加入了与努力相关的轮次惩罚。设 \(\ell_{b,j}\) 为轨迹 \(y_{b,j}\) 中的推理标记总数，\(n_{b,j}\) 为交互轮次数量。我们的联合效率惩罚采用以下简单形式：

 |  | rb,jeff=−min⁡{Cmax,k⁡(b)​(ℓb,jLnorm+γ​nb,jNnorm)},r_{b,j}^{\mathrm{eff}}=-\min\left\{C_{\max},\;k(b)\left(\frac{\ell_{b,j}}{L_{\mathrm{norm}}}+\gamma\frac{n_{b,j}}{N_{\mathrm{norm}}}\right)\right\}, |  | (27)

where LnormL_{\mathrm{norm}} and NnormN_{\mathrm{norm}} are reference scales, γ\gamma controls the relative strength of the turn penalty, and CmaxC_{\max} caps the total deduction. Jointly penalizing reasoning tokens and interaction turns encourages the model to perform more complete reasoning and implementation within each interaction, rather than merely terminating individual turns earlier.

> **译**：其中 \(L_{\mathrm{norm}}\) 和 \(N_{\mathrm{norm}}\) 是参考规模，\(\gamma\) 控制轮次惩罚的相对强度，\(C_{\max}\) 限制了扣分的上限。对推理标记和交互轮次进行联合惩罚，可鼓励模型在每次交互中执行更完整的推理和实现，而不仅仅是提早终止单个轮次。

Group-Relative Length and Turn Costs.

> **译**：群组相对长度与轮次成本。

Agent trajectories often exhibit heavy-tailed length distributions. Under an absolute penalty, long trajectories may all reach the penalty cap and receive nearly identical penalties, eliminating the learning signal needed to compress the upper tail. This can reduce the average trajectory length while leaving extremely long trajectories unchanged or even longer.

> **译**：智能体轨迹通常呈现出重尾的长度分布。在绝对惩罚下，长轨迹可能会全部达到惩罚上限并获得几乎相同的惩罚，从而消除了压缩长尾所需的学习信号。这可能会减少平均轨迹长度，同时让极端长的轨迹保持不变甚至变得更长。

We therefore apply efficiency penalties relative to a lower quantile within each subgroup 𝒢x,b\mathcal{G}_{x,b}:

> **译**：因此，我们针对每个子群 \(\mathcal{G}_{x,b}\) 应用相对于较低分位数的效率惩罚：

 |  | qx,bℓ=Qρℓ​({ℓb,j}j=1Mb),qx,bn=Qρn​({nb,j}j=1Mb),q_{x,b}^{\ell}=Q_{\rho_{\ell}}\left(\{\ell_{b,j}\}_{j=1}^{M_{b}}\right),\qquad q_{x,b}^{n}=Q_{\rho_{n}}\left(\{n_{b,j}\}_{j=1}^{M_{b}}\right), |  | (28)

where Qρ​(⋅)Q_{\rho}(\cdot) denotes the empirical ρ\rho-quantile. We replace the absolute penalty in Equation 27 with

> **译**：其中 \(Q_{\rho}(\cdot)\) 表示经验 \(\rho\) 分位数。我们将公式 27 中的绝对惩罚替换为：

 |  | rb,jeff=−min⁡{Cmax,k⁡(b)​([ℓb,j−qx,bℓ]+Lnorm+γ​[nb,j−qx,bn]+Nnorm)},r_{b,j}^{\mathrm{eff}}=-\min\left\{C_{\max},\;k(b)\left(\frac{[\ell_{b,j}-q_{x,b}^{\ell}]_{+}}{L_{\mathrm{norm}}}+\gamma\frac{[n_{b,j}-q_{x,b}^{n}]_{+}}{N_{\mathrm{norm}}}\right)\right\}, |  | (29)

where [z]+=max⁡(z,0)[z]_{+}=\max(z,0). Subtracting the group-relative baseline delays saturation and restores meaningful penalty differences among trajectories in the upper tail.

> **译**：其中 \([z]_{+}=\max(z,0)\)。减去组相对基准延迟了饱和，并恢复了上尾轨迹中有意义的惩罚差异。

Positive–Negative Ordering Preservation.

> **译**：正负排序保持。

Efficiency optimization must not allow a short but unsuccessful trajectory to outrank a successful one. For task reward Rb,jR_{b,j}, we define the shaped reward as

> **译**：效率优化绝不能允许一个短而失败的轨迹排在成功轨迹的前面。对于任务奖励 \(R_{b,j}\)，我们定义调整后的奖励为：

 |  | R~b,j=Rb,j+rb,jeff.\widetilde{R}_{b,j}=R_{b,j}+r_{b,j}^{\mathrm{eff}}. |  | (30)

We constrain CmaxC_{\max} to remain below the reward margin between positive and negative samples. In the binary-reward setting, since −Cmax≤rb,jeff≤0-C_{\max}\leq r_{b,j}^{\mathrm{eff}}\leq 0, choosing Cmax<1C_{\max}<1 guarantees

> **译**：我们将 \(C_{\max}\) 约束为保持在正样本和负样本之间的奖励边界以下。在二元奖励设置中，由于 \(-C_{\max}\leq r_{b,j}^{\mathrm{eff}}\leq 0\)，选择 \(C_{\max}<1\) 可以保证：

 |  | min(b,j):Rb,j=1R~b,j>max(b′,j′):Rb′,j′=0R~b′,j′.\min_{(b,j):\,R_{b,j}=1}\widetilde{R}_{b,j}>\max_{(b^{\prime},j^{\prime}):\,R_{b^{\prime},j^{\prime}}=0}\widetilde{R}_{b^{\prime},j^{\prime}}. |  | (31)

The efficiency penalty can therefore reorder samples within the positive or negative class while preserving the ordering between successful and unsuccessful trajectories.

> **译**：因此，效率惩罚可以在正类或负类内部重新排序样本，同时保持成功轨迹与失败轨迹之间的相对顺序。

Figure 16: Joint reasoning and turn penalties improve the performance–efficiency trade-off. (a)–(d) are five-effort training means from a shared checkpoint. Relative to the length penalty alone, the joint penalty reaches a higher training reward (a), sharply reduces the number of interaction turns (b), and finishes with about 20% fewer total response tokens (c), while increasing the number of tokens produced in each turn (d). (e) and (f) show the corresponding DeepSWE v1.1 Pareto frontiers on mini-SWE-agent and OpenCode. At every effort level, the joint penalty attains a higher pass rate with about 20% fewer output tokens.Training Effects.

> **译**：图 16：联合推理和轮次惩罚改善了性能与效率的权衡。(a)–(d) 是来自共享检查点的五档努力程度训练均值。相对于单一长度惩罚，联合惩罚达到了更高的训练奖励 (a)，大幅减少了交互轮次 (b)，并以大约少 20% 的总响应标记完成 (c)，同时增加了每轮生成的标记数量 (d)。(e) 和 (f) 显示了 mini-SWE-agent 和 OpenCode 上的相应 DeepSWE v1.1 帕累托前沿。在每个努力水平下，联合惩罚均以大约少 20% 的输出标记获得了更高的通过率。训练效果。

Figure 16 compares the length penalty alone with the joint length and turn penalty. Both runs start from the same checkpoint. Length penalization mainly shortens individual turns while leaving the number of interactions nearly unchanged, so the model still accumulates length by making more tool calls and revisions. Adding the turn penalty changes this behavior. The training reward rises further, interaction turns fall sharply, and the tokens allocated to each remaining turn increase. The final trajectory is nevertheless about 20% shorter in total tokens. The same shift appears at evaluation time. On DeepSWE v1.1 (Huang et al., 2026) with both mini-SWE-agent (Yang et al., 2024) and OpenCode (OpenCode, 2026), the joint-penalty frontier lies above and to the left of the length-only frontier: every effort level obtains a higher pass rate at roughly 80% of the output length. The efficiency gain therefore comes from fewer, more complete interactions, rather than from simply terminating each turn earlier.

> **译**：图 17 对比了仅使用长度惩罚与联合长度和轮次惩罚的效果。两次运行均从同一个检查点开始。长度惩罚主要缩短了单个轮次，而交互次数几乎保持不变，因此模型仍然通过进行更多工具调用和修改来累积长度。添加轮次惩罚改变了这种行为。训练奖励进一步上升，交互轮次急剧下降，分配给每个剩余轮次的标记增加。尽管如此，最终轨迹在总标记数上仍缩短了约 20%。评估时也出现了同样的转变。在使用 mini-SWE-agent（Yang 等人，2024 年）和 OpenCode（OpenCode，2026 年）的 DeepSWE v1.1（Huang 等人，2026 年）上，联合惩罚前沿位于仅长度惩罚前沿的上方和左侧：每个努力水平都在大约 80% 的输出长度下获得了更高的通过率。因此，效率的提升来自于更少、更完整的交互，而不是简单地提早终止每一轮。

Figure 17: RL training across domains. Solid lines show the benchmark score, while dashed lines show output length as a function of cumulative RL steps. The disconnected colored segments represent successive training stages separated by changes in the task mixture or training strategy. Early-stage training focuses on scaling performance without penalizing output length or the number of turns. Length and turn penalties are introduced in the middle and later stages to curb further growth in output length, or reduce it, while performance continues to improve.

> **译**：图 17：跨领域的强化学习训练。实线表示基准得分，虚线表示输出长度随累积强化学习步数的变化函数。断开的彩色段表示由任务混合或训练策略更改分隔的连续训练阶段。早期阶段的训练侧重于扩展性能，而不惩罚输出长度或轮次数量。长度和轮次惩罚在中后期引入，以遏制输出长度的进一步增长或将其减少，同时性能持续提升。

#### 6.2.4 Training Across Harnesses and Domains

Multi-Harness Training.

> **译**：多框架训练。

We collect and jointly train on rollouts from multiple agent harnesses. Different harnesses may expose distinct tool schemas, prompting conventions, control loops, and context-compaction policies. For instance, mixing coding trajectories from different command-line agents reduces dependence on any single interaction protocol and improves robustness across harnesses.

> **译**：我们收集并联合训练来自多个智能体框架的 rollout。不同的框架可能会暴露不同的工具模式、提示词约定、控制循环和上下文压缩策略。例如，混合来自不同命令行智能体的编码轨迹可以减少对任何单一交互协议的依赖，并提高跨框架的鲁棒性。

Domain-Specific Outcome Rewards.

> **译**：特定领域的产出奖励。

We define outcome rewards using the verifiable success criteria of each domain. For instance, coding tasks are evaluated by test results, cowork tasks by executable checks and structured rubrics, and computer-use tasks by the final environment state. For kernel and performance tasks, speedup is rewarded only after correctness is verified, while cybersecurity tasks are scored by whether the specified objective is achieved.

> **译**：我们使用每个领域的可验证成功标准来定义产出奖励。例如，编码任务通过测试结果评估，协同工作任务通过可执行检查和结构化评分标准评估，计算机使用任务通过最终环境状态评估。对于内核和性能任务，仅在验证正确性后才奖励加速，而网络安全任务则根据是否实现指定目标来打分。

Behavioral Penalties and Context Management.

> **译**：行为惩罚与上下文管理。

We complement sparse outcome rewards with rule-based penalties for undesirable interaction patterns. For instance, invalid tool calls, repeated actions, and unnecessarily broad filesystem searches may be penalized at the completion or trajectory level. Context handling is also domain-specific: long-horizon coding uses trajectory filtering and horizon mixing, whereas computer-use rollouts prioritize recent screenshots and other task-relevant visual states. In addition, for ultra-long-horizon tasks that do not require stateful sandboxes and admit intermediate scoring, we roll out and train on partial trajectory segments while saving intermediate states to the prompt pool so rollouts can be resumed in subsequent iterations.

> **译**：我们用针对不良交互模式的基于规则的惩罚来补充稀疏的产出奖励。例如，无效的工具调用、重复的操作和不必要的大范围文件系统搜索可能会在完成或轨迹级别受到惩罚。上下文处理也是特定于领域的：长时序编码使用轨迹过滤和时序混合，而计算机使用 rollout 则优先考虑最近的屏幕截图和其他任务相关的视觉状态。此外，对于不需要有状态沙箱且支持中间评分的超长时序任务，我们展开并训练部分轨迹片段，同时将中间状态保存在提示词池中，以便在后续迭代中恢复 rollout。

#### 6.2.5 Scaling RL Across Domains

We apply the RL recipe described above to tasks generated by our construction pipelines, training specialized experts across coding, cowork, computer use, design, cybersecurity, and other domains. As shown in Figure 17, performance improves consistently on representative frontier benchmarks, including DeepSWE v1.1 (Huang et al., 2026), ProgramBench (Yang et al., 2026), AutomationBench (Shepard and Salimans, 2026), and OSWorld V2.1 (Xie et al., 2024; Yuan et al., 2026). During training, we periodically refine the task mixture and adapt the optimization strategy, for example by introducing domain-specific length and turn penalties. These adjustments produce high-performing experts while controlling their output-token costs.

> **译**：我们将上述强化学习配方应用于由我们的构建流水线生成的任务，在编码、协同工作、计算机使用、设计、网络安全和其他领域训练专门的专家。如图 17 所示，性能在代表性前沿基准上持续提升，包括 DeepSWE v1.1（Huang 等人，2026 年）、ProgramBench（Yang 等人，2026 年）、AutomationBench（Shepard 和 Salimans，2026 年）以及 OSWorld V2.1（Xie 等人，2024 年；Yuan 等人，2026 年）。在训练过程中，我们定期改进任务混合并调整优化策略，例如引入特定领域的长度和轮次惩罚。这些调整产生了高性能专家，同时控制了它们的输出标记成本。

### 6.3 Multi-Teacher On-Policy Distillation

After training a portfolio of domain-specialized experts, we use multi-teacher on-policy distillation (MOPD) (Agarwal et al., 2024; LLM-Core Xiaomi, 2026; Ma et al., 2026) to consolidate their capabilities into a single model. In MOPD, the student generates trajectories on-policy, while the corresponding domain expert serves as a teacher by scoring the same sampled actions under the same interaction context. Using this log-probability gap as a dense token-level signal allows MOPD to run directly on Forge (Section 6.4) and rapidly integrate expert models trained with distinct RL recipes. At low training cost, the consolidated model matches expert performance and even surpasses individual experts in several domains, serving as a stronger base for the next iteration.

> **译**：在训练了一组领域专用专家之后，我们使用多教师策略上蒸馏（MOPD）（Agarwal 等人，2024 年；小米大模型核心团队，2026 年；Ma 等人，2026 年）将其能力整合到单一模型中。在 MOPD 中，学生在策略上生成轨迹，而相应的领域专家通过在相同的交互上下文中对相同的采样动作进行评分来充当教师。利用该对数概率间距作为密集的标记级信号，允许 MOPD 直接在 Forge（第 6.4 节）上运行，并快速整合通过不同强化学习配方训练的专家模型。以较低的训练成本，整合后的模型匹配了专家的性能，甚至在几个领域超越了单个专家，为下一次迭代提供了更强的基础。

Scaling this procedure to a large and heterogeneous expert portfolio presents three practical challenges. First, domains and reasoning-effort levels differ substantially in learning difficulty, trajectory length, and token consumption, requiring explicit expert routing and careful control of the training mixture. Second, long-horizon trajectories are expensive to generate, score, and optimize, while their most informative supervision may occur at different stages of interaction. Third, simultaneous supervision from multiple experts can produce unstable optimization dynamics, including oscillations in the expert–student log-probability gap.

> **译**：将此过程扩展到庞大且异构的专家组合提出了三个实际挑战。首先，领域和推理努力程度在学习难度、轨迹长度和标记消耗方面存在显式差异，需要显式专家路由和对训练混合的仔细控制。其次，长时序轨迹生成、评分和优化的成本高昂，而其最具信息量的监督可能发生在交互的不同阶段。第三，来自多个专家的同时监督可能会产生不稳定的优化动态，包括专家-学生对数概率间距的振荡。

We first introduce the base MOPD recipe in Section 6.3.1. Section 6.3.2 describes how we route examples to specialized experts and balance their training contributions. Section 6.3.3 presents the techniques used to stabilize MOPD training, while Section 6.3.4 introduces staged horizon expansion for efficient long-context consolidation. Finally, Section 6.3.5 summarizes the adaptive workflow that coordinates these components throughout training.

> **译**：我们首先在 6.3.1 节中介绍基础的 MOPD 配方。6.3.2 节描述了我们将样本路由到专业专家并平衡其训练贡献的方法。6.3.3 节介绍了用于稳定 MOPD 训练的技术，而 6.3.4 节则引入了用于高效长文本整合的分阶段视野扩展。最后，6.3.5 节总结了在整个训练过程中协调这些组件的自适应工作流。

#### 6.3.1 Base MOPD Recipe

MOPD uses sampled-token supervision on student-generated trajectories. The student first samples trajectories {yi}i=1G∼πroll(⋅∣x)\{y_{i}\}_{i=1}^{G}\sim\pi_{\mathrm{roll}}(\cdot\mid x). For a sample from domain dd, the corresponding expert EdE_{d} evaluates the same sampled tokens under the same contexts (x,y<t)(x,y_{<t}), which include the prompt, previous model outputs, tool responses, and environment observations. We first compute the raw expert–student log-probability gap

> **译**：MOPD 在学生模型生成的轨迹上使用采样 Token 监督。学生模型首先采样轨迹 \(\{y_{i}\}_{i=1}^{G}\sim\pi_{\mathrm{roll}}(\cdot\mid x)\)。对于来自领域 \(d\) 的样本，相应的专家 \(E_{d}\) 在相同的上下文 \((x,y_{<t})\) 下评估相同的采样 Token，这些上下文包括提示词、以前的模型输出、工具响应和环境观测。我们首先计算原始的专家-学生对数概率差。

 |  | Δt(d)=log⁡πEd​(yt∣x,y<t)−log⁡πroll​(yt∣x,y<t).\Delta_{t}^{(d)}=\log\pi_{E_{d}}(y_{t}\mid x,y_{<t})-\log\pi_{\mathrm{roll}}(y_{t}\mid x,y_{<t}). |  | (32)

The token-level distillation advantage is obtained by clipping this gap:

> **译**：Token 级别的蒸馏优势是通过对该差值进行裁剪获得的：

 |  | At(d)=clip⁡(Δt(d),−cA−,cA+),A_{t}^{(d)}=\operatorname{clip}\left(\Delta_{t}^{(d)},-c_{A}^{-},c_{A}^{+}\right), |  | (33)

where cA−>0c_{A}^{-}>0 and cA+>0c_{A}^{+}>0 are fixed hyperparameters controlling the lower and upper clipping bounds, respectively. Clipping prevents a small number of tokens with unusually large expert–student discrepancies from dominating the update. Apart from this clipping operation, the log-probability gap is used without normalization or centering.

> **译**：其中 \(c_{A}^{-}>0\) 和 \(c_{A}^{+}>0\) 是固定的超参数，分别控制下限和上限裁剪边界。裁剪可以防止少量具有异常大专家-学生差异的 Token 主导更新。除此裁剪操作外，对数概率差在其余部分使用时无需归一化或中心化。

The base recipe does not require the expert to generate trajectories, produce full-vocabulary logits, or combine the distillation signal with an outcome-based task advantage. We optimize the clipped token-level advantage using CISPO (MiniMax, 2025):

> **译**：基础配方不要求专家生成轨迹、产生全词表 Logits，也不要求将蒸馏信号与基于结果的任务优势相结合。我们使用 CISPO（MiniMax, 2025）优化裁剪后的 Token 级别优势：

 |  | ℒMOPD(θ)=−𝔼x,{yi}i=1G∼πroll(⋅∣x)[1∑i=1G|yi|∑i=1G∑t=1|yi|sg[min(ri,t(θ),c)]Ai,t(d)logπθ(yi,t∣x,yi,<t)],\mathcal{L}_{\mathrm{MOPD}}(\theta)=-\,\mathbb{E}_{x,\;\{y_{i}\}_{i=1}^{G}\sim\pi_{\mathrm{roll}}(\cdot\mid x)}\left[\frac{1}{\sum_{i=1}^{G}|y_{i}|}\sum_{i=1}^{G}\sum_{t=1}^{|y_{i}|}\operatorname{sg}\left[\min\left(r_{i,t}(\theta),c\right)\right]A_{i,t}^{(d)}\log\pi_{\theta}(y_{i,t}\mid x,y_{i,<t})\right], |  | (34)

where ri,t​(θ)r_{i,t}(\theta) and cc are defined as in Equations 21 and 22. That is, MOPD minimizes the negative CISPO objective with the task advantage replaced by the clipped distillation advantage Ai,t(d)A_{i,t}^{(d)}. This one-sided cap limits large importance weights without imposing a lower clipping bound.

> **译**：其中 \(r_{i,t}(\theta)\) 和 \(c\) 的定义与方程 21 和 22 相同。也就是说，MOPD 最小化负的 CISPO 目标函数，同时用裁剪后的蒸馏优势 \(A_{i,t}^{(d)}\) 替换任务优势。这种单侧上限限制了较大的重要性权重，而不施加下限裁剪边界。

Sampled-token supervision is central to MOPD’s scalability. It avoids expert rollout, which would require every expert to operate a separate environment fleet, and avoids materializing or communicating a vocabulary-sized expert distribution. Frozen experts instead score completed student trajectories through batched prefill. This allows experts to improve the student on states that the student itself visits while providing a measurable convergence signal at the token, domain, and reasoning-effort levels.

> **译**：采样 Token 监督是 MOPD 可扩展性的核心。它避免了专家 Rollout（这需要每个专家运行单独的环境集群），并避免了物化或通信词表大小的专家分布。相反，冻结的专家通过批处理 Prefill 对已完成的学生轨迹进行打分。这允许专家在学生自己访问的状态上改进学生模型，同时在 Token、领域和推理努力程度级别上提供可测量的收敛信号。

#### 6.3.2 Expert Routing and Mixture Balancing

Each training example is routed to the expert associated with its domain, and only that expert scores the student trajectory. A sampling weight determines how frequently each domain is selected for rollout. Within each domain, the proportions of different reasoning effort levels are configured separately. Importantly, sampling frequency does not directly determine a domain’s influence on optimization. Environment failures, expert scoring failures, truncation, and sample filtering can all reduce the number of trajectories that reach training. Under token level aggregation, domains with longer retained trajectories also contribute more valid training tokens, even when trajectory counts are balanced.

> **译**：每个训练样本都被路由到与其领域相关的专家，并且仅由该专家对学生轨迹进行评分。采样权重决定了每个领域被选择进行 Rollout 的频率。在每个领域内，不同推理努力程度的比例是分别配置的。重要的是，采样频率并不直接决定领域对优化的影响。环境失败、专家评分失败、截断和样本过滤都会减少进入训练的轨迹数量。在 Token 级别聚合下，保留轨迹较长的领域也会贡献更多的有效训练 Token，即使轨迹数量是平衡的。

We set the entry weight of each domain based on four signals. The first three characterize the corresponding expert, including its improvement on its own domain, its OOD performance, and its token efficiency. The fourth measures how much gradient budget the student requires to acquire the target capability. A valuable expert whose capability is difficult for the student to absorb may require a larger share of training tokens. By contrast, an expert whose capability transfers quickly and reliably should not consume unnecessary gradient budget.

> **译**：我们基于四个信号设定每个领域的接入权重。前三个信号表征相应的专家，包括其在自身领域上的改进、其 OOD 性能以及 Token 效率。第四个信号衡量学生获取目标能力所需的梯度预算。一个其能力对学生来说很难吸收的有价值专家，可能需要占用更大份额的训练 Token。相比之下，其能力可以快速且可靠转移的专家则不应消耗不必要的梯度预算。

#### 6.3.3 Optimization and Training Stability in MOPD

Figure 18: Mean expert–student log-probability gap during MOPD under different Muon momentum coefficients β\beta. A large momentum (β=0.95\beta=0.95) causes a sharp early drop and converges to a worse plateau, whereas β=0.80\beta=0.80 recovers rapidly and reaches a much smaller steady-state gap. Reducing β\beta further to 0.500.50 brings no additional gain in the final plateau.

> **译**：图 18：在不同 Muon 动量系数 \(\beta\) 下 MOPD 期间的平均专家-学生对数概率差。较大的动量（\(\beta=0.95\)）会导致急剧的早期下降并收敛到一个较差的平台期，而 \(\beta=0.80\) 则能快速恢复并达到小得多的稳态差。进一步将 \(\beta\) 降至 0.50 不会为最终平台期带来额外增益。

We track optimization dynamics in MOPD through the expert–student log-probability gap Δt(d)\Delta_{t}^{(d)} in Equation 32 at the token, domain, and reasoning effort levels. Unlike SFT on a fixed offline dataset, MOPD optimizes against a shifting distribution produced by asynchronous student rollouts. On-policy RL updates are also much more selective, so many parameter matrices and singular directions carry little task signal and should ideally remain close to the SFT initialization. In this regime, we find that the default Muon momentum coefficient β=0.95\beta=0.95 can produce severe early overshoot and a lower steady-state ceiling, which we address by reducing β\beta to 0.800.80.

> **译**：我们通过方程 32 中的专家-学生对数概率差 \(\Delta_{t}^{(d)}\) 在 Token、领域和推理努力程度级别上追踪 MOPD 中的优化动态。与在固定离线数据集上的 SFT 不同，MOPD 针对由异步学生 Rollout 产生的不断变化的分布进行优化。在线强化学习更新也具有更高的选择性，因此许多参数矩阵和奇异方向承载的信号很少，理想情况下应保持接近 SFT 初始化。在这种情况下，我们发现默认的 Muon 动量系数 \(\beta=0.95\) 可能会产生严重的早期过冲和较低的稳态上限，我们通过将 \(\beta\) 降至 0.80 来解决这个问题。

Muon normalizes the Nesterov-adjusted momentum matrix (Nesterov, 1983) and drives active singular values toward unity through Newton–Schulz iterations (Jordan et al., 2024; Liu et al., 2025), fixing the overall update scale at each step. Consequently, signal quality is reflected primarily in the update’s directional structure rather than its raw magnitude. Conceptually, for a given weight matrix, the stochastic gradient at optimizer step ss can be written as

> **译**：Muon 对经过 Nesterov 调整的动量矩阵（Nesterov, 1983）进行归一化，并通过 Newton-Schulz 迭代（Jordan 等人, 2024；Liu 等人, 2025）将活动的奇异值推向 1，从而在每一步固定整体更新规模。因此，信号质量主要体现在更新的方向结构中，而不是其原始幅度。从概念上讲，对于给定的权重矩阵，优化器步骤 \(s\) 处的随机梯度可以写为

 |  | gs=μssignal+μsbias+ξs,g_{s}=\mu_{s}^{\mathrm{signal}}+\mu_{s}^{\mathrm{bias}}+\xi_{s}, |  | (35)

where μssignal\mu_{s}^{\mathrm{signal}} is the shifting learning signal, μsbias\mu_{s}^{\mathrm{bias}} captures weak systematic operator or engineering bias, and ξs\xi_{s} is zero-mean sampling noise. This structure explains two failure modes of large momentum.

> **译**：其中 \(\mu_{s}^{\mathrm{signal}}\) 是不断变化的学习信号，\(\mu_{s}^{\mathrm{bias}}\) 捕获微弱的系统性算子或工程偏差，而 \(\xi_{s}\) 是零均值采样噪声。这种结构解释了大动量的两种失效模式。

First, β=0.95\beta=0.95 suppresses isotropic sampling variance too aggressively. Lowering this noise floor in a normalized update allows weak persistent biases μsbias\mu_{s}^{\mathrm{bias}} along otherwise neutral directions to stand out and be amplified by Newton–Schulz into coherent parameter drift. On noise-dominated matrices, although smaller momentum increases instantaneous directional noise, it reduces temporal correlation between successive normalized updates, resulting in greater step-to-step cancellation and less cumulative random-walk displacement. Lowering β\beta from 0.950.95 to 0.800.80 predicts a 100-step pure-noise displacement ratio of 0.466×0.466\times, closely matching the 0.464×0.464\times ratio measured across all 64 router layers in our MOPD runs.

> **译**：首先，\(\beta=0.95\) 过度积极地抑制了各向同性采样方差。在归一化更新中降低此噪声底限，使得原本处于中性方向的微弱持久偏差 \(\mu_{s}^{\mathrm{bias}}\) 能够凸显出来，并被 Newton-Schulz 放大为相干的参数漂移。在噪声主导的矩阵上，尽管较小的动量会增加瞬时方向噪声，但它降低了连续归一化更新之间的的时间相关性，从而导致更大的逐步抵消和更小的累积随机漫步位移。将 \(\beta\) 从 0.95 降至 0.80 预示着 100 步纯噪声位移比为 \(0.466\times\)，这与我们在 MOPD 运行中测得的所有 64 个路由层上的 \(0.464\times\) 比例非常吻合。

Second, large momentum compounds the lag of asynchronous rollouts when the student policy is changing rapidly. Unlike offline supervised learning, where overshooting an optimum generates a direct restoring gradient, overshoot in on-policy distillation can be difficult to reverse. Once excess inertia pushes the student into a degraded rollout regime or perturbs domain-irrelevant parameters, the experts only score the student’s newly visited states and provide weak corrective signal elsewhere. As shown in Figure 18, the β=0.95\beta=0.95 run experiences a sharp early drop in the mean log-probability gap and settles near −0.060-0.060, failing to reach the −0.048-0.048 plateau achieved with β=0.80\beta=0.80.

> **译**：其次，当学生策略快速变化时，大动量会加剧异步 Rollout 的滞后。与离线监督学习（过冲最优值会产生直接的恢复梯度）不同，在线蒸馏中的过冲可能很难逆转。一旦过多的惯性将学生推入退化的 Rollout 制度或扰乱了与领域无关的参数，专家们只会对学生新访问的状态进行评分，而在其他地方提供微弱的纠正信号。如图 18 所示，\(\beta=0.95\) 的运行经历了平均对数概率差的急剧早期下降，并稳定在 \(-0.060\) 附近，未能达到 \(\beta=0.80\) 所实现的 \(-0.048\) 平台期。

Notably, β=0.80\beta=0.80 already makes the Muon update substantially less persistent than standard momentum at the same nominal β\beta, because Muon applies Nesterov lookahead before orthogonalization. With momentum ms=β​ms−1+(1−β)​gsm_{s}=\beta m_{s-1}+(1-\beta)g_{s}, the orthogonalized update is computed from

> **译**：值得注意的是，在相同的名义 \(\beta\) 下，\(\beta=0.80\) 已经使得 Muon 更新的持续性显著低于标准动量，因为 Muon 在正交化之前应用了 Nesterov 前瞻。借助动量 \(m_{s}=\beta m_{s-1}+(1-\beta)g_{s}\)，正交化更新计算自

 |  | us=(1−β)​gs+β​ms=(1−β2)​gs+β2​ms−1.u_{s}=(1-\beta)g_{s}+\beta m_{s}=(1-\beta^{2})g_{s}+\beta^{2}m_{s-1}. |  | (36)

The current gradient therefore receives linear weight 1−β21-\beta^{2} rather than 1−β1-\beta. At β=0.80\beta=0.80, gsg_{s} already carries 36%36\% of the linear weight and 74%74\% of the variance energy, leaving a short effective memory that largely eliminates the inertia-induced overshoot and drift seen at β=0.95\beta=0.95 while preserving basic variance smoothing. Consequently, reducing β\beta further to 0.500.50—even though it raises the current-step variance share to 96.4%96.4\%—yields no additional gain in the converged gap: as shown in Figure 18, β=0.80\beta=0.80 and β=0.50\beta=0.50 reach essentially the same plateau.

> **译**：因此，当前梯度获得的线性权重为 \(1-\beta_2\)，而非 \(1-\beta_1\)。在 \(\beta=0.80\) 时，\(g_s\) 已经承载了 \(36\%\) 的线性权重和 \(74\%\) 的方差能量，从而形成了一个较短的有效记忆，这在很大程度上消除了在 \(\beta=0.95\) 时产生的惯性引起的过冲和漂移，同时保留了基本的方差平滑效果。因此，将 \(\beta\) 进一步降低到 \(0.50\)（尽管它将当前步的方差占比提高到了 \(96.4\%\)）并不能在收敛差距上带来额外的增益：如图 18 所示，\(\beta=0.80\) 和 \(\beta=0.50\) 基本上达到了相同的平台期。

#### 6.3.4 Efficient MOPD through Staged Horizon Expansion

We adopt staged horizon expansion in MOPD, beginning training on a truncated trajectory prefix for both student rollouts and expert scoring (Wang et al., 2026). Three considerations motivate this design. First, in long-horizon tasks, the log-probability gap between the expert and the student is concentrated in the early steps, where the student’s context remains closely aligned with states the expert itself would visit and the expert’s predictions are well calibrated. Learning this initial segment already recovers the bulk of the expert’s performance in most settings. Second, because MOPD samples trajectories from the student while scoring tokens under the student’s interaction context, minor deviations in actions and environment outputs accumulate across turns, causing later contexts to drift increasingly out of distribution (OOD) for the expert. On these drifted tails, the expert’s log probabilities become unreliable, introducing systematic context bias rather than zero-mean noise. Under token-level aggregation, training on full trajectories from the outset allows these biased tail tokens to dominate the gradient signal, diluting clean updates from early steps and plateauing the student’s performance prematurely. Third, truncating rollouts avoids noisy long-tail generation and shortens sequence lengths across rollout, expert prefill, and optimization, packing significantly more updates into each GPU hour instead of spending most compute on unreliable tails.

> **译**：我们在 MOPD 中采用阶段式时间跨度扩展（staged horizon expansion），在学生 rollout 和专家评分的训练初期均从截断的轨迹前缀开始（Wang 等人，2026）。这一设计由三个考量驱动。首先，在长跨度任务中，专家与学生之间的对数概率差集中在前几步，此时学生的上下文与专家自身会访问的状态保持高度对齐，且专家的预测校准良好。学习这一初始段在多数设置下已经恢复了专家的大部分性能。其次，由于 MOPD 从学生中采样轨迹，同时在学生的交互上下文下对 Token 进行评分，动作和环境输出中的微小偏差会在各个轮次（turn）中累积，导致后续上下文对专家而言愈发超出分布（OOD）。在这些偏离的尾部，专家的对数概率变得不可靠，从而引入系统性的上下文偏差而非零均值噪声。在 Token 级别的聚合下，从一开始就基于完整轨迹进行训练会使这些有偏的尾部 Token 主导梯度信号，稀释来自早期步骤的干净更新，并导致学生性能过早陷入平台期。第三，截断 rollout 可以避免噪声长尾生成，并缩短 rollout、专家预填充（prefill）和优化过程中的序列长度，从而在每个 GPU 小时内打包更多的更新，而不是将绝大部分算力耗费在不可靠的尾部上。

Once the prefix stage converges, we assess each domain to determine whether an extended training horizon is warranted. Horizon extension is typically required when the expert relies on structured behaviors near the end of a trajectory, such as final checks or verification. Since the student has already mastered the earlier portion of the trajectory, longer rollouts remain better aligned with the expert’s distribution, and continued training at the expanded horizon quickly approaches the expert’s performance in relatively few steps.

> **译**：一旦前缀阶段收敛，我们就会评估每个领域，以确定是否有必要延长训练时间跨度。当专家依赖于轨迹末端附近的行为（例如最终检查或验证）时，通常需要进行跨度扩展。由于学生已经掌握了轨迹的早期部分，更长的 rollout 能够更好地与专家的分布保持对齐，并且在扩展后的跨度下继续训练，只需相对较少的步数就能迅速接近专家的性能。

Figure 19: Staged horizon expansion versus full-length MOPD on three representative benchmarks: DeepSWE v1.1, ProgramBench, and AutomationBench. Vertical dotted lines mark horizon expansions, and horizontal dash-dotted lines indicate domain expert performance. Staged expansion closes most of the gap during the initial prefix stage and approaches or slightly exceeds the expert ceiling using only a fraction of the GPU hours required by full-length training.

> **译**：图 19：阶段式时间跨度扩展与全长度 MOPD 在三个代表性基准（DeepSWE v1.1、ProgramBench 和 AutomationBench）上的对比。垂直虚线标记了跨度扩展，水平点划线指示了领域专家性能。阶段式扩展在初始前缀阶段缩小了大部分差距，并且仅消耗全长度研究所需的一小部分 GPU 小时，就达到了或略微超出了专家的上限。

Figure 19 compares staged horizon expansion with full-length training from the start on three representative benchmarks: DeepSWE v1.1 (Huang et al., 2026), ProgramBench (Yang et al., 2026), and AutomationBench (Shepard and Salimans, 2026). Before the first horizon expansion, the prefix stage already closes roughly 80% or more of the gap to the expert across these benchmarks while using roughly 10% to 15% of the GPU hours required for full-length training. Subsequent horizon expansions recover the remaining tail behaviors and bring the student close to or slightly above the domain expert within 40% of the full-length budget. In contrast, full-length training improves much more slowly and remains below the expert ceiling on DeepSWE v1.1 and ProgramBench, even after consuming more than 2.5×2.5\times the compute used by staged expansion.

> **译**：图 19 在三个代表性基准：DeepSWE v1.1（Huang 等人，2026）、ProgramBench（Yang 等人，2026）和 AutomationBench（Shepard 和 Salimans，2026）上，对比了阶段式时间跨度扩展与从一开始进行的全长度训练。在首次跨度扩展之前，前缀阶段在这些基准上就已经弥合了与专家约 \(80\%\) 或更多的差距，同时仅消耗了全长度训练所需 GPU 小时的 \(10\%\) 到 \(15\%\)。随后的跨度扩展恢复了其余的尾部行为，并在全长度预算的 \(40\%\) 以内使学生接近或略微超过领域专家。相比之下，全长度训练的提升速度要慢得多，在 DeepSWE v1.1 和 ProgramBench 上即便消耗了超过阶段式扩展 \(2.5\times\) 的算力，其性能依然低于专家上限。

#### 6.3.5 Adaptive MOPD Workflow

Building on staged horizon expansion, we run MOPD as an adaptive multi-stage workflow rather than a single run with a fixed configuration. At the start of each stage, we select the student initialization, the set of active domain experts, the training data, the training horizon, and the domain sampling weights based on the capabilities that remain to be consolidated. During training, we monitor benchmark performance, log-probability gaps to the experts, trajectory retention rates, and effective training token shares across domains. These signals guide stage transitions, where we refresh the data mixture, adjust sampling weights, extend the training horizon, and refine optimization settings. Because experts participate only through forward token scoring, newly trained or upgraded domain experts can also be added or swapped in across stages as independent RL tracks progress, without restarting consolidation from scratch. This iterative workflow allows the consolidation strategy to evolve alongside both the student and the expert portfolio, avoiding a fixed mixture or training schedule that may be inefficient across heterogeneous domains.

> **译**：在阶段式时间跨度扩展的基础上，我们将 MOPD 运行为一个自适应的多阶段工作流，而不是具有固定配置的单次运行。在每个阶段开始时，我们根据待巩固的能力选择学生初始化、活跃领域专家集合、训练数据、训练跨度以及领域采样权重。在训练过程中，我们监控基准性能、与专家的对数概率差、轨迹保留率以及各领域的有效训练 Token 占比。这些信号指导着阶段转换，在此期间我们刷新数据混合、调整采样权重、扩展训练跨度并精炼优化设置。由于专家仅通过前向 Token 评分参与，随着独立 RL 轨迹的推进，新训练或升级的领域专家也可以在各个阶段中作为独立模块被添加或替换，而无需从头开始重新进行巩固。这种迭代工作流允许巩固策略与学生及专家投资组合共同演进，从而避免了在异构领域可能效率低下的固定混合或训练计划。

### 6.4 Forge: Robust and High-Efficiency Post-Training Infrastructure

Turning the domain-specialized RL (Section 6.2) and adaptive MOPD (Section 6.3) recipes into production runs on a 2.74T model requires overcoming system bottlenecks that standard pre-training and serving stacks are not built to handle. Specifically, scaling reinforcement learning for dozens of external agent harnesses, heavy-tailed multi-turn rollouts, and dozens of experts hinges on three system properties: stability, efficiency, and flexibility. First, hardware and instance faults occur routinely during extended runs at cluster scale, yet policy weights update every RL step and long-horizon trajectories are expensive to generate; fine-grained online fault tolerance is therefore essential to avoid coarse-grained job restarts that roll back progress and waste compute. Second, multi-turn interactions produce heavy-tailed trajectory lengths and sharp intra-iteration shifts in workload regimes, while rollout and training share substantial reusable computation and intermediate states; static resource partitioning and isolated execution leave severe cluster bubbles and redundant work. Third, large-scale post-training must simultaneously support online RL and MOPD across diverse external agent harnesses and sandbox environments, requiring a clean decoupling between underlying resource scheduling and upper-layer task execution. To meet these demands at scale, we substantially advance our post-training framework Forge (Chen et al., 2026) and pair it with AFlow, a zero-intrusion agent execution layer, unifying predictive cluster scheduling, bidirectional rollout–training co-optimization, and tiered online fault tolerance.

> **译**：将领域专精 RL（第 6.2 节）和自适应 MOPD（第 6.3 节）方案转化为在 2.74T 模型上的生产运行，需要克服标准预训练和推理技术栈无法应对的系统瓶颈。具体而言，为数十个外部 Agent 框架、重尾多轮 rollout 以及数十个专家扩展强化学习，取决于三个系统属性：稳定性、效率和灵活性。首先，硬件和实例故障在集群规模的长时间运行中会例行发生，然而策略权重每隔 RL 步就会更新，且长寿命轨迹生成成本高昂；因此，细粒度的在线容错至关重要，可避免粗粒度作业重启导致进度回滚并浪费算力。其次，多轮交互会产生重尾的轨迹长度以及剧烈的迭代内工作负载状态切换，同时 rollout 和训练共享大量可复用的计算和中间状态；静态资源划分和隔离执行会留下严重的集群气泡和冗余工作。第三，大规模后训练必须同时支持跨多种外部 Agent 框架和沙盒环境的在线 RL 与 MOPD，这要求底层资源调度与上层任务执行之间实现清晰解耦。为了在大规模下满足这些需求，我们对后训练框架 Forge（Chen 等人，2026）进行了实质性质的升级，并将其与 AFlow（一个零侵入的 Agent 执行层）相结合，统一了预测性集群调度、双向 rollout–训练协同优化以及分层在线容错。

#### 6.4.1 RL Architecture and Scheduling

Figure 20: Overall architecture of Forge. Rollout and Trainer colocate on a shared accelerator pool orchestrated by the RL Scheduler, with Encode–Prefill–Decode (EPD) disaggregation, switchable P/D instances, and a low-latency Fast MegaEngine tier on the rollout side, alongside time-multiplexed Expert Nodes for OPD. Checkpoint Service, a distributed Storage Pool, and a Standby Node Pool form a unified weight, state, and cache plane, while AFlow decouples external agent harnesses and sandboxes behind the Inference Gateway.Overall Architecture.

> **译**：图 20：Forge 的整体架构。Rollout 和 Trainer 共同部署在由 RL 调度器编排的共享加速器池上，采用编码–预填充–解码（EPD）分离开关式 P/D 实例，并在 rollout 侧配备低延迟的 Fast MegaEngine 层，同时辅以用于 OPD 的时间多路复用专家节点。检查点服务、分布式存储池和备用节点池共同构成了统一的权重、状态和缓存平面，而 AFlow 则通过推理网关将外部 Agent 框架与沙盒解耦。整体架构。

Figure 20 illustrates the architecture of Forge. In the compute plane, Rollout and Trainer colocate on a shared accelerator pool, where the control-plane RL Scheduler dynamically switches all or a subset of nodes across roles according to the iteration phase and live workload. Within rollout, inference follows an Encode–Prefill–Decode (EPD) disaggregation: Vision Encoder nodes are shared between inference and training, Prefill and Regular Decode instances support online in-place role hot-switching, and the decode tier additionally provisions Fast MegaEngine (Section 3.3.5) instances dedicated to low-latency decoding of long-tail requests. Under on-policy distillation (OPD), a separate pool of Expert Nodes is managed by the Expert Scheduler, allowing multiple frozen expert models to swap weights on demand and time-multiplex shared hardware. Upper-layer task execution is hosted by the companion AFlow framework, which connects external agent harnesses and sandbox environments non-invasively through a unified Inference Gateway.

> **译**：图 20 展示了 Forge 的架构。在计算平面中，Rollout（ rollout ）和 Trainer 部署在共享的加速器池上，其中的控制平面 RL 调度器根据迭代阶段和实时负载，动态地将所有节点或部分节点在不同角色之间进行切换。在 rollout 内部，推理遵循编码–预填充–解码（EPD）分离架构：视觉编码器节点在推理和训练之间共享，预填充（Prefill）和常规解码（Regular Decode）实例支持在线的原地角色热切换，解码层此外还配备了专为长尾请求低延迟解码而设计的 Fast MegaEngine（3.3.5 节）实例。在策略上蒸馏（OPD）模式下，一组独立的专家节点（Expert Nodes）由专家调度器进行管理，允许多个冻结的专家模型按需交换权重并对共享硬件进行时分复用。上层任务执行由配套的 AFlow 框架托管，通过统一的推理网关（Inference Gateway）以无创方式连接外部 Agent 的 Harness 和沙箱环境。

Connecting all compute components is Checkpoint Service, a unified weight and state plane for policy synchronization, trainer-state offloading, failure recovery, and expert hot-switching. Beyond the dedicated accelerator pool of each RL job, Forge pairs a distributed Storage Pool with a Standby Node Pool: the storage pool aggregates host DRAM and SSDs across active and standby nodes to host cached vision embeddings, the global prefix KV cache, and Checkpoint Service states for cross-stage reuse, while standby nodes run as preemptible low-priority rollout nodes during normal operation and can be reclaimed on demand by higher-priority cluster workloads or to replace faulty RL nodes online.

> **译**：连接所有计算组件的是 Checkpoint Service，这是一个统一的权重和状态平面，用于策略同步、训练器状态卸载、故障恢复以及专家热切换。除了每个 RL 任务专用的加速器池外，Forge 还将分布式存储池与备用节点池进行配对：存储池聚合了活跃节点和备用节点的主机 DRAM 及 SSD，用于托管缓存的视觉嵌入、全局前缀 KV 缓存以及 Checkpoint Service 状态以供跨阶段复用；而备用节点在正常运行期间作为可抢占的低优先级 rollout 节点运行，并可按需由更高优先级的集群负载回收，或者用于在线替换发生故障的 RL 节点。

Figure 21: Execution timeline across one RL iteration. Student rollout and trainer nodes transition from an all-prefill reprefill opening to workload-aware P/D hot-switching with proactive Fast MegaEngine routing, followed by a semi-asynchronous tail overlapped with policy training and weight synchronization (WS). Under OPD (top), Expert Nodes score completed trajectories in parallel with rollout and host Fast MegaEngine instances for residual student stragglers during the training window.Execution Timeline of an RL Iteration.

> **译**：图 21：单个 RL 迭代过程中的执行时间线。Student rollout 节点和 Trainer 节点从全预填充（All-Prefill）的重新预填充开端过渡到具备负载感知能力的 P/D 热切换，并配合前瞻性的 Fast MegaEngine 路由，随后是与策略训练和权重同步（WS）重叠的半异步长尾阶段。在 OPD 模式下（顶部），专家节点在 rollout 的同时并行对已完成的轨迹进行打分，并在训练窗口内为残留的 Student 掉队者托管 Fast MegaEngine 实例。RL 迭代的执行时间线。

Figure 21 traces the role transitions across a single RL iteration. At the start of each iteration, freshly updated policy weights invalidate all KV caches from the preceding round, requiring every in-flight trajectory to reprefill its accumulated context under the new weights. All rollout nodes therefore begin in the Prefill role to maximize reprefill throughput. Once reprefill completes, execution enters steady-state generation, adapting the Prefill-to-Decode ratio from workload forecasts while routing predicted long-tail trajectories early to Fast MegaEngine. As soon as completed trajectories assemble a full training batch, the iteration enters a semi-asynchronous phase in which the primary node pool switches to Trainer for the policy update while the remaining nodes run Fast MegaEngine to finish residual stragglers. Upon completion of the training step, updated weights are broadcast through Checkpoint Service, and all nodes switch back to Prefill for the next iteration.

> **译**：图 21 追踪了单个 RL 迭代中的角色转换。在每个迭代开始时，最新更新的策略权重会使上一轮的所有 KV 缓存失效，从而要求每个正在进行中的轨迹在新的权重下重新预填充其累积的上下文。因此，所有 rollout 节点首先进入预填充角色，以最大化重新预填充的吞吐量。一旦重新预填充完成，执行便进入稳定状态生成阶段，根据负载预测调整预填充与解码（P/D）的比例，同时将预测的长尾轨迹尽早路由至 Fast MegaEngine。一旦已完成的轨迹汇集成一个完整的训练批次，迭代即进入半异步阶段：主节点池切换为 Trainer 以进行策略更新，而其余节点则运行 Fast MegaEngine 以处理剩余的掉队者。训练步骤完成后，更新后的权重通过 Checkpoint Service 进行广播，所有节点切换回预填充状态以进入下一次迭代。

Under OPD (Figure 21, top), Expert Nodes score completed student trajectories in parallel with rollout so scoring latency is hidden behind generation. During the training window, all student nodes switch to Trainer while unfinished stragglers migrate to Fast MegaEngine instances on the Expert Nodes.

> **译**：在 OPD 模式下（图 21，顶部），专家节点与 rollout 并行对已完成的 Student 轨迹进行打分，从而将打分延迟隐藏在生成过程之后。在训练窗口期间，所有 Student 节点切换为 Trainer，而未完成的掉队者则迁移至专家节点上的 Fast MegaEngine 实例。

Figure 22: Coordinated predictive rollout scheduling between AFlow and the Forge RL Scheduler. AFlow tracks all active sessions in a Global Session Table and forecasts tool-return waves and remaining trajectory turns/tokens via a Unified Trajectory Predictor; the RL Scheduler consumes these live states and forecasts to drive proactive P/D role switching and early top-KK long-tail routing to Fast MegaEngine.Predictive Rollout Scheduling.

> **译**：图 22：AFlow 与 Forge RL 调度器之间协同的预测式 rollout 调度。AFlow 在全局会话表中追踪所有活跃会话，并通过统一轨迹预测器预测工具返回波次以及剩余的轨迹轮次和 Token；RL 调度器消费这些实时状态和预测结果，以驱动主动的 P/D 角色切换，并将预测的前 Top-K 长尾请求尽早路由至 Fast MegaEngine。预测式 rollout 调度。

Across and within agentic RL iterations, inference workload fluctuates sharply: at the start of each iteration, clearing stale KV caches from previous policy weights requires every active trajectory to reprefill its accumulated context; during steady-state multi-turn execution, the optimal Prefill-to-Decode (P/D) ratio shifts continuously; and toward the end of an iteration, even under Windowed FIFO control, residual long-tail stragglers leave serving concurrency sparse. Reactive autoscaling—such as lagging P/D reallocation driven by trailing traffic metrics—reflects an open-world online serving mindset where external arrival order, volume, and intervals are uncontrollable. In contrast, RL rollout is a closed, globally controlled system: total concurrency and session entry and exit are bounded by the framework, the active turn, tool call, and accumulated context of every session are centrally tracked, each completed tool call deterministically either enters the next inference turn or terminates the trajectory, and even simulated user turns fire instantaneously without unpredictable human delay. Upcoming inference demand can therefore be computed and forecast ahead of time to reconfigure serving capacity proactively.

> **译**：在 Agent 式 RL 迭代的跨越与内部，推理负载会出现剧烈波动：在每次迭代开始时，清除前一策略权重的陈旧 KV 缓存需要每个活跃轨迹重新预填充其累积的上下文；在稳态多轮执行期间，最优的预填充与解码（P/D）比例不断变化；而在迭代接近尾声时，即使在窗口化 FIFO 控制下，残余的长尾掉队者也会导致服务并发度变得稀疏。反应式自动扩缩容（例如由滞后的流量指标驱动的 P/D 重新分配）反映了一种开放世界的在线服务思维模式，其中外部到达顺序、体量和间隔是无法控制的。相比之下，RL rollout 是一个封闭的、全局受控的系统：总并发量以及会话的进出均受到框架的边界限制，每个会话的活跃轮次、工具调用以及累积上下文都受到集中追踪，每个完成的工具调用都会确定性地进入下一轮推理或终止轨迹，甚至模拟的用户轮次也会即时触发而没有不可预测的人为延迟。因此，未来的推理需求可以被提前计算和预测，从而主动重新配置服务容量。

Building on this insight, we co-design predictive rollout scheduling across AFlow and Forge (Figure 22). On the task-execution side, AFlow maintains a Global Session Table tracking the real-time state of every active session across external agent harnesses and sandboxes, paired with a model-based Unified Trajectory Predictor that forecasts remaining tool-call duration and tool-output token length—alongside remaining interaction turns and future generation tokens—from live session states. AFlow reports these standardized states and forecasts to Forge at fixed intervals (5​s5\,\mathrm{s} in production), abstracting away upper-layer harness and sandbox details.

> **译**：基于这一洞察，我们在 AFlow 与 Forge 之间共同设计了预测式 rollout 调度（图 22）。在任务执行侧，AFlow 维护了一个全局会话表（Global Session Table），用于追踪跨外部 Agent Harness 和沙箱的每个活跃会话的实时状态，并配有一个基于模型的统一轨迹预测器（Unified Trajectory Predictor），该预测器根据实时会话状态预测剩余工具调用持续时间和工具输出 Token 长度，以及剩余的交互轮次和未来的生成 Token。AFlow 以固定时间间隔（生产环境中为 5 秒）向 Forge 报告这些标准化状态和预测结果，从而将上层 Harness 和沙箱的细节抽象掉。

On the control plane, Forge’s global RL Scheduler formulates a lookahead cost model over online-captured prefill and decode profile tables, explicitly accounting for HBM KV capacity constraints and the cost of P/D switching itself. At each scheduling interval, it solves for the optimal P/D split over the upcoming horizon and triggers a proactive switch whenever the projected throughput gain exceeds a net-benefit threshold, while letting request queues absorb brief spikes that do not amortize switching overhead. In parallel, the scheduler ranks active sessions by predicted remaining generation length and turns, routing the top-KK long-tail trajectories early to low-latency Fast MegaEngine instances (Figures 20 and 21) to shave the heavy tail while preserving high aggregate throughput on Regular Decode pools.

> **译**：在控制平面上，Forge 的全局 RL 调度器基于在线捕获的预填充和解码性能配置文件表构建了一个前瞻性成本模型，明确考虑了 HBM KV 容量约束以及 P/D 切换本身的成本。在每个调度间隔，它会求解出未来视野下的最优 P/D 划分，并在预计的吞吐量增益超过净收益阈值时触发主动切换，同时允许请求队列吸收不会分摊切换开销的短暂尖峰。与此同时，调度器根据预测的剩余生成长度和轮次对活跃会话进行排序，将前 Top-K 长尾轨迹尽早路由至低延迟的 Fast MegaEngine 实例（图 20 和图 21），从而在保持常规解码池高聚合吞吐量的同时削减沉重的长尾。

Realizing global throughput gains from lookahead scheduling hinges on both accurate demand prediction and minimal reconfiguration overhead. On M4, Forge achieves 55–10​s10\,\mathrm{s} in-place P/D hot-switching: beyond the unavoidable weight communication and resharding across differing Prefill and Decode parallelism layouts, role transitions incur virtually zero extra overhead. All runtime states, execution graphs, and metadata required by both roles are pre-captured at startup within reserved virtual address ranges, with physical accelerator memory mapped on demand only for the active role, allowing interrupted in-flight requests to resume seamlessly with their emitted token prefixes intact. Compared with a fixed P/D split and reactive lagging P/D switching, predictive rollout scheduling improves effective rollout throughput (completed trajectories per unit time) by 51%51\% and 13%13\%, respectively.

> **译**：利用前瞻性调度实现全局吞吐量的提升，关键在于准确的需求预测以及极小的重新配置开销。在 M4 上，Forge 实现了 5 到 10 秒的原地 P/D 热切换：除了不同预填充与解码并行布局之间不可避免的权重通信和重分片之外，角色转换几乎不产生额外的额外开销。两种角色所需的全部运行时状态、执行图和元数据都在启动时预先捕获在预留的虚拟地址范围内，物理加速器内存仅按需为活跃角色进行映射，从而允许被中断的正在进行的请求无缝恢复并保留其已发出的 Token 前缀。与固定的 P/D 划分和反应式滞后的 P/D 切换相比，预测式 rollout 调度使有效的 rollout 吞吐量（单位时间内完成的轨迹数）分别提升了 51% 和 13%。

Fast-Lane Semi-Asynchronous RL with Fast MegaEngine.

> **译**：采用 Fast MegaEngine 的快车道半异步 RL。

Multi-turn tool interactions and extended reasoning chains produce a small fraction of extreme long-tail trajectories. When unfinished trajectories span multiple policy updates across iterations, they accumulate substantial off-policy staleness that degrades training stability; meanwhile, under the Windowed FIFO controller—which bounds off-policy staleness by consuming completed groups and admitting new prompts only within a bounded sliding window past the oldest unfinished group—persistent head-of-window stragglers stall window advancement and prompt replenishment, throttling effective cluster throughput. At the same time, RL training typically operates at a fixed global batch size dictated by algorithmic constraints; as trainer node counts scale linearly, rising pipeline bubbles and communication shares yield diminishing marginal gains in training throughput, allowing a small fraction of compute to be dedicated to straggler acceleration at negligible cost to training speed.

> **译**：多轮工具交互与扩展推理链会产生一小部分极端的长尾轨迹。当未完成的轨迹跨越多次迭代的策略更新时，它们会累积大量的离线策略陈旧性（off-policy staleness），从而破坏训练稳定性；与此同时，在窗口式 FIFO 控制器下——该控制器通过消费已完成的分组、且仅在过往最旧未完成分组的有界滑动窗口内准入新提示词来限制离线策略陈旧性——持续存在的窗口头部拖尾者（stragglers）会阻碍窗口推进与提示词补充，从而限制集群的有效吞吐量。与此同时，强化学习训练通常在由算法约束决定的固定全局批次大小下运行；随着训练器节点数的线性扩展，不断上升的流水线气泡（pipeline bubbles）和通信占比导致训练吞吐量的边际效益递减，从而允许以微不足道的训练速度代价将一小部分算力分配给拖尾者加速。

To address both issues, Forge combines predictive long-tail routing, Fast MegaEngine, and semi-asynchronous execution, where Fast MegaEngine (Section 3.3.5) leverages persistent megakernels to deliver ultra-low per-token decoding latency at small batch concurrency. During steady-state rollout, the scheduler leverages the Unified Trajectory Predictor to route predicted top-KK long-tail sequences to Fast MegaEngine early, compressing straggler duration at the source to keep the FIFO window advancing smoothly. Once completed trajectories within the window fill a training batch, Forge transitions immediately into the semi-asynchronous phase: the primary rollout pool switches to Trainer to start the policy update, while a small subset of Fast MegaEngine nodes forms a fast lane that absorbs remaining in-flight stragglers—migrating KV context states directly to avoid reprefill and recording per-segment policy versions and behavior log-probabilities for off-policy correction, thereby overlapping low-concurrency tail completion with training. Under OPD (Figure 21), because most trajectories are already scored in parallel with rollout, all student nodes enter training while residual student stragglers reuse lightly loaded Expert Nodes running Fast MegaEngine. In production training, this co-scheduled design reduces P90 and P99 off-policy staleness by 37%37\% and 68%68\%, respectively, without degrading overall rollout or training throughput.

> **译**：为了解决这两个问题，Forge 结合了预测性长尾路由、Fast MegaEngine 以及半异步执行。其中，Fast MegaEngine（3.3.5 节）利用持久化大内核（megakernels）在小批次并发下提供超低的每个token解码延迟。在稳态采样（rollout）期间，调度器利用统一轨迹预测器（Unified Trajectory Predictor）将预测的 Top-K 长尾序列尽早路由至 Fast MegaEngine，从源头上压缩拖尾持续时间，从而保持 FIFO 窗口平稳推进。一旦窗口内已完成的轨迹填满了一个训练批次，Forge 就会立即过渡到半异步阶段：主要的采样池切换至训练器以开始策略更新，而一小部分 Fast MegaEngine 节点则组成快车道，吸收剩余的飞行中拖尾者——直接迁移 KV 上下文状态以避免重新填充（reprefill），并记录每个片段的策略版本和行为对数概率（behavior log-probabilities）用于离线策略校正，从而将低并发的尾部完成与训练进行重叠。在 OPD（图 21）下，由于绝大多数轨迹在采样时已并行评分，所有学生节点均进入训练，而剩余的学生拖尾者则重复使用运行 Fast MegaEngine 的轻负载专家节点。在生产训练中，这种协同调度设计使 P90 和 P99 的离线策略陈旧性分别降低了 37% 和 68%，且未降低整体采样或训练吞吐量。

Checkpoint Service.

> **译**：检查点服务（Checkpoint Service）。

During RL training, scenarios such as trainer-to-rollout weight synchronization, Prefill-Decode (PD) instance hot-switching, and time-multiplexing expert weights in MOPD all demand efficient and reliable weight conversion and transfer. Conventional storage services cannot manage tiered shared filesystems, DRAM, and accelerator HBM, whereas existing tiered-storage solutions cannot handle the intricate weight format conversions required across training and rollout frameworks. To bridge this gap, we built Checkpoint Service, unifying tiered storage management with general-purpose weight transformation into a single plane so that weights flow rapidly across all RL components.

> **译**：在强化学习训练过程中，诸如训练器到采样的权重同步、Prefill-Decode（PD）实例热切换、以及在 MOPD 中对专家权重进行时间复用等场景，都对高效可靠的权重转换与传输提出了很高要求。传统的存储服务无法管理分层的共享文件系统、DRAM 以及加速器 HBM，而现有的分层存储解决方案无法处理训练与采样框架之间所需的复杂权重格式转换。为了弥补这一空白，我们构建了检查点服务（Checkpoint Service），将分层存储管理与通用权重转换统一到一个单一平面中，使权重能够在所有强化学习组件之间快速流动。

Consider multi-expert scoring in MOPD. A single MOPD experiment in M4 may simultaneously run over 40 vertical-domain expert models to score trajectories generated by the student model. Because request volumes are highly skewed across domains, dedicating a separate instance to each expert leaves many accelerators idle and wastes compute (Figure 23). Only by sharing the same pool of instances across multiple experts via time-multiplexing can we fully saturate per-instance compute.

> **译**：以 MOPD 中的多专家评分为例。M4 中的单个 MOPD 实验可能同时运行超过 40 个垂直领域专家模型，以为学生模型生成的轨迹进行评分。由于请求量在各个领域高度倾斜，为每个专家分配一个单独的实例会使许多加速器处于空闲状态并浪费算力（图 23）。唯有通过时间复用在多个专家之间共享同一实例池，才能完全饱和每个实例的算力。

Figure 23: Per-instance scoring throughput without and with expert hot-switching. (a) Without expert switching, dedicating one instance per expert leaves instances 2–4 largely underutilized or idle under skewed domain traffic. (b) With low-overhead expert switching, a shared instance time-multiplexes multiple experts to sustain high scoring throughput.

> **译**：图 23：专家热切换前后的单实例评分吞吐量。(a) 在无专家切换的情况下，为每个专家分配一个实例会导致实例 2–4 在倾斜的领域流量下利用率极低或闲置。(b) 在低开销专家切换下，共享实例对多个专家进行时间复用，以维持高评分吞吐量。

However, instance sharing is viable only if switching overhead is sufficiently low; loading weights from a filesystem on every switch would incur over 100 seconds of I/O latency, wiping out the compute savings gained from multiplexing. Checkpoint Service addresses this by preloading weights from the filesystem into a distributed storage pool. Once the Expert Scheduler issues a switch command, the target instance fetches its corresponding weight shards directly from the pool at high speed over RDMA. With this design, we cut the weight-switching latency of a 3T-parameter model to under 10 seconds.

> **译**：然而，只有当切换开销足够低时，实例共享才切实可行；每次切换时从文件系统中加载权重将会产生超过 100 秒的 I/O 延迟，从而抵消多路复用带来的算力节省。检查点服务通过将权重从文件系统预加载到分布式存储池中解决了这一问题。一旦专家调度器发出切换命令，目标实例便通过 RDMA 直接从池中高速获取其对应的权重分片。通过这种设计，我们将 3T 参数模型的权重切换延迟缩短至 10 秒以内。

The Expert Scheduler decides when to trigger a switch. Under normal operation, switches are triggered only when a candidate expert’s queue depth substantially exceeds that of the active expert (Figure 24a). Once the next training batch is stalled solely on a small number of unscored samples, the scheduler proactively issues a switch to drain the expert backlog blocking the window head (Figure 24b).

> **译**：专家调度器决定何时触发切换。在正常运行下，切换仅在候选专家的队列深度显著超过活跃专家时触发（图 24a）。一旦下一个训练批次仅因少量未评分样本而停滞，调度器就会主动发出切换，以排空阻碍窗口头部的专家积压（图 24b）。

Figure 24: Delta-based expert hot-switching for MOPD. (a) Normal mode: per-instance max-queue scheduling and parallel shard loading from Checkpoint Service. (b) Blocking mode: preemptive switching to the expert holding up the head-of-window trajectory under Windowed FIFO.

> **译**：图 24：面向 MOPD 的基于差分的专家热切换。(a) 正常模式：基于实例的最大队列调度以及来自检查点服务的并行分片加载。(b) 阻塞模式：抢占式切换至在窗口式 FIFO 下支撑窗口头部轨迹的专家。

Moreover, we introduced Delta-Based Expert Hot-Switching. Because domain experts are fine-tuned from a shared base model, the weight differences among them are relatively small. We precompute these weight deltas, compress them, and store them in the distributed pool; during an expert switch, instances simply fetch the compressed deltas over RDMA and decompress them directly on the accelerator. In our experiments, compressed weight deltas occupy just 1%–10% of the full checkpoint size, allowing the storage pool to hold significantly more expert models ready for rapid switching.

> **译**：此外，我们引入了基于差分的专家热切换（Delta-Based Expert Hot-Switching）。由于领域专家是从共享的基础模型微调而来的，它们之间的权重差异相对较小。我们预先计算这些权重差分（deltas）、对其进行压缩并存储在分布式池中；在专家切换期间，实例只需通过 RDMA 获取压缩后的差分，并直接在加速器上对其进行解压。在我们的实验中，压缩后的权重差分仅占完整检查点大小的 1%–10%，这使得存储池能够容纳更多的专家模型，随时准备进行快速切换。

#### 6.4.2 Bidirectional Rollout–Training Co-Optimization

Because RL training directly consumes trajectories generated by rollout, intermediate artifacts produced during rollout—branching call trees, MoE token routing decisions, actual speculative decoding trigger positions, and visual encodings—provide rich structural signals for accelerating training; conversely, training supplies subsequent rollouts with a continuously aligned draft model and rebalanced expert placements. We co-design four bidirectional rollout–training optimizations around this closed loop.

> **译**：由于强化学习训练直接消费采样生成的轨迹，采样过程中产生的中间产物——分支调用树、MoE token 路由决策、实际的投机解码触发位置以及视觉编码——为加速训练提供了丰富的结构化信号；反过来，训练也为后续的采样提供了持续对齐的草稿模型和重新平衡的专家布局。我们围绕这一闭环共同设计了四个双向采样-训练优化方案。

Figure 25: Tree-MSA prefix-shared tree training and capacity-aware packing. (a) Merging multi-turn calls of a trajectory into a prefix tree eliminates redundant prefix recomputation across branches under tree attention. (b) Under a fixed sequence-row capacity MM, main-path-first packing avoids the cross-row deep-prefix replication incurred by insertion-order packing and preserves contiguous free capacity for other trees.Tree-MSA: Prefix-Shared Tree Training.

> **译**：图 25：Tree-MSA 前缀共享树训练与感知容量的打包。(a) 将轨迹的多轮调用合并为前缀树，消除了树注意力下各分支之间冗余的前缀重新计算。(b) 在固定的序列行容量 MM 下，优先主路径打包（main-path-first packing）避免了插入顺序打包所带来的跨行深度前缀复制，并为其他树保留了连续的空闲容量。Tree-MSA：前缀共享树训练。

Agentic trajectories naturally exhibit tree structures: context compaction, history rewriting, and sub-agent calls cause multiple model invocations within a single trajectory to share long common prefixes before diverging. Expanding each call into a separate linear training sample recomputes shared prefixes across branches (Figure 25(a)), incurring substantial redundant compute at hundred-thousand-token contexts. We introduce Tree-MSA, which merges calls from the same trajectory along MSA2 KV-block boundaries (Section 2.1) into a single prefix tree on the data side, storing and computing shared prefixes once per packed sequence. On the model side, tree attention restricts each token to attend only to its branch’s ancestor path, after which forward outputs are unmerged via position mappings to evaluate per-call losses, preserving exact loss and gradient equivalence with independent sequence training while eliminating prefix recomputation.

> **译**：智能体轨迹自然呈现出树状结构：上下文压缩、历史重写以及子智能体调用会导致单个轨迹内的多次模型调用在分叉前共享长长的公共前缀。将每次调用扩展为独立的线性训练样本会在各个分支间重新计算共享前缀（图 25(a)），在数十万 token 的上下文长度下会产生大量的冗余计算。为此，我们引入了 Tree-MSA，它在数据侧沿 MSA2 KV 块边界（第 2.1 节）将同一轨迹的调用合并为一个单一的前缀树，在每个打包序列中对共享前缀进行一次存储和计算。在模型侧，树状注意力（tree attention）限制每个 token 仅与其分支的祖先路径进行注意力交互，随后通过位置映射将前向输出取消合并（unmerged），以便计算每次调用的损失，从而在消除前缀重复计算的同时，精确保持与独立序列训练完全一致的损失和梯度等价性。

To bound single-step activation memory, merged inputs are packed into sequence rows of fixed capacity MM. When a prefix tree exceeds MM, its calls must be partitioned across multiple rows, with each row retaining the ancestor prefixes required by its assigned calls so forward and backward passes execute independently without passing state across micro-batches. Because agentic trajectories typically consist of one continuously extending main path alongside short branches left by earlier history rewrites, naive insertion-order packing fills the first row with early short branches and forces subsequent rows to replicate deep shared prefixes along the main path. Tree-MSA adopts main-path-first packing (Figure 25(b)), packing the longest main path and its deep forks into the primary row first while splitting out only shallow near-root branches; this minimizes cross-row prefix replication and leaves contiguous space in secondary rows to pack additional trajectory trees.

> **译**：为了限制单步激活内存，合并后的输入被打包到固定容量 \(M\) 的序列行中。当某个前缀树超过 \(M\) 时，其调用必须被分拆到多个行中，其中每一行保留其所分配调用所需的祖先前缀，从而使前向和反向传播能够独立执行，而无需跨微批次传递状态。由于智能体轨迹通常由一条持续延伸的主路径以及早期历史重写留下的短分支组成，朴素的插入顺序打包会将早期短分支填满第一行，并迫使后续行复制主路径深处的共享前缀。Tree-MSA 采用了主路径优先打包策略（图 25(b)），首先将最长的主路径及其深层分叉打包到主行中，同时仅将浅层的近根分支分拆出去；这最大程度地减少了跨行的前缀复制，并为在辅助行中打包更多轨迹树留出了连续的空间。

Under M4’s MSA2, the Index Branch is likewise constrained by the tree mask during historical scanning and top-kk block selection so invisible blocks on sibling branches are never selected. Moreover, under a tree mask, each query’s index-scan volume scales with its visible ancestor path length rather than its physical sequence position; building on our tree-aware MSA2 indexer, Tree-MSA adapts context parallelism (Section 9) to partition ranks by actual scan workload, coalesce cross-node historical KV transfers at node granularity, and overlap communication with dual-branch MSA2 computation.

> **译**：在 M4 的 MSA2 下，索引分支在历史扫描和 top-k 块选择期间同样受到树状掩码的约束，因此绝对不会选择兄弟分支上的不可见块。此外，在树状掩码下，每个查询的索引扫描量与其可见祖先路径长度成正比，而不是与其物理序列位置成正比；基于我们具有树感知的 MSA2 索引器，Tree-MSA 调整了上下文并行性（第 9 节），根据实际扫描工作负载对计算秩（rank）进行划分，以节点粒度合并跨节点历史 KV 传输，并将通信与双分支 MSA2 计算进行重叠。

Figure 26: Rollout-driven EPLB across training and rollout. Per-token routing statistics recorded in step n−1n{-}1 rollout guide (1) mini-batch cross-node Expert Shuffle and (2) per-layer intra-node temporary-buffer Expert Duplication during step n−1n{-}1 training, as well as (3) static cross-node resident expert and replica placement upon weight synchronization into step nn rollout.Rollout-Driven Expert Load Balancing.

> **译**：图 26：训练与推理（rollout）全流程中由推理驱动的专家负载均衡（EPLB）。在第 \(n-1\) 步推理中记录的每 token 路由统计数据指导：（1）小批次跨节点专家混洗（Expert Shuffle），（2）第 \(n-1\) 步训练期间每层节点内临时缓冲区专家复制（Expert Duplication），以及（3）在权重同步至第 \(n\) 步推理时静态的跨节点常驻专家与副本放置。推理驱动的专家负载均衡。

Both MoE training and inference efficiency are sensitive to expert routing imbalance. Whereas pre-training expert parallelism load balancing (EPLB) (DeepSeek-AI, 2025c) can only extrapolate future load from historical steps, RL trains directly on trajectories just generated by rollout under bounded semi-asynchronous lag; per-token routing decisions recorded during rollout therefore accurately approximate the actual routing load of the upcoming training step while capturing load trends for the next rollout round. Forge implements rollout-driven EPLB by returning per-token expert assignments from inference engines during generation to jointly balance training and rollout (Figure 26).

> **译**：MoE 的训练和推理效率都对专家路由不均衡高度敏感。预训练阶段的专家并行负载均衡（EPLB）（DeepSeek-AI, 2025c）只能从历史步骤中外推未来的负载，而强化学习则直接根据在有界半异步滞后下由推理刚刚生成的轨迹进行训练；因此，在推理过程中记录的每 token 路由决策能够准确近似即将到来的训练步骤的实际路由负载，同时捕捉下一轮推理的负载趋势。Forge 通过在生成过程中从推理引擎返回每 token 的专家分配，来实现推理驱动的 EPLB，从而联合平衡训练和推理（图 26）。

Constrained by both optimizer-state memory and inter-node communication bandwidth, the trainer cannot dynamically replicate experts at scale across the cluster and instead resolves load skew across inter-node and intra-node tiers. Before each training step (e.g., step n−1n{-}1), Forge executes a cross-node Expert Shuffle across the expert-parallel group from aggregated mini-batch routing counts, swapping clustered hot experts on overloaded nodes with cold experts on peer nodes—migrating expert parameters and optimizer states together—and keeping that placement fixed within the step. During each single-layer MoE execution inside the step, layer-local hotspots are resolved via intra-node Expert Duplication: hot expert weights for the current layer are streamed over high-bandwidth intra-node interconnects into a per-layer temporary buffer on peer accelerators within the same node, splitting that expert’s token batch across multiple accelerators and reducing gradients in backward; the buffer lives only for the current layer and is immediately reused by the next layer without adding resident parameter or optimizer memory. On the rollout side, which carries no optimizer-state overhead, weight synchronization into step nn updates cross-node resident expert mappings and redundant replica slots directly from step n−1n{-}1 routing statistics (Rollout EPLB), balancing accelerator loads via a static resident layout throughout the rollout step. Compared with a baseline without EPLB, this joint design improves training efficiency by ∼15%{\sim}15\%, increases rollout Decode throughput by 18%18\%, and yields a 6%6\% rollout Prefill throughput gain in small-EP regimes.

> **译**：受优化器状态内存和节点间通信带宽的限制，训练器无法在集群中大规模动态复制专家，而是通过节点间和节点内两个层级来解决负载倾斜问题。在每个训练步骤之前（例如第 \(n-1\) 步），Forge 根据聚合的小批次路由计数，在专家并行组之间执行跨节点专家混洗，将过载节点上聚集的热门专家与对等节点上的冷门专家进行交换——同时迁移专家参数和优化器状态——并在该步骤内保持该放置固定不变。在步骤内的每个单层 MoE 执行期间，通过节点内专家复制来解决层局部热点问题：当前层的热门专家权重通过高带宽节点内互联流式传输到同一节点内对等加速器上的每层临时缓冲区中，将该专家的 token 批次分摊到多个加速器上，并在反向传播中减少梯度；该缓冲区仅存在于当前层，并可立即被下一层复用，而不会增加常驻参数或优化器内存。在不带优化器状态开销的推理侧，权重同步到第 \(n\) 步直接根据第 \(n-1\) 步的路由统计数据更新跨节点常驻专家映射和冗余副本槽位（Rollout EPLB），在整个推理步骤中通过静态常驻布局平衡加速器负载。与没有 EPLB 的基线相比，这种联合设计将训练效率提升了约 15%，将推理 Decode 吞吐量提高了 18%，并在小 EP 方案中带来了 6% 的推理 Prefill 吞吐量提升。

Figure 27: Expected acceptance length (EAL, including the bonus token) of DSpark over RL training steps on a coding RL task under a frozen draft model, joint training without Rollout Anchor Replay (RAR), and joint training with RAR.Online DSpark Co-Training with Rollout Anchor Replay.

> **译**：图 27：在冻结草稿模型、无推理锚点重放（RAR）的联合训练、以及带 RAR 的联合训练下，DSpark 在编码强化学习任务上的期望接受长度（EAL，包含奖励 token）。在线 DSpark 协同训练与推理锚点重放。

The DSpark draft model (Cheng et al., 2026) (Section 2.4.3) is initially distilled from the starting policy. As RL continually updates the policy, distributional divergence between the draft and target models widens, causing speculative acceptance length to decay steadily. We therefore co-train DSpark online with the policy throughout RL: DSpark directly reuses backbone hidden states from the policy forward pass under a weighted auxiliary loss and is synchronized to inference engines alongside updated policy weights every step so the draft model tracks the evolving policy.

> **译**：DSpark 草稿模型（Cheng 等人，2026）（第 2.4.3 节）最初是从初始策略中蒸馏出来的。随着强化学习不断更新策略，草稿模型与目标模型之间的分布散度逐渐拉大，导致投机接受长度稳健衰减。因此，我们在强化学习的全过程中与策略在线协同训练 DSpark：DSpark 在加权辅助损失下直接复用策略前向传播的主干隐藏状态，并与每一步更新后的策略权重同步到推理引擎，从而使草稿模型能够追踪不断演进的策略。

The distribution of supervised positions is equally critical. During rollout, the draft model is most frequently rejected at high-entropy token positions of the target policy, which concurrently become the starting anchors for subsequent speculative drafting blocks; actual rollout drafting anchors are therefore distributed non-uniformly across sequences. Under a fixed training anchor budget, uniformly sampling anchors across the full sequence spends much of its supervision on low-entropy positions that already achieve high acceptance rates, under-allocating capacity to true rejection-induced block starts. We therefore introduce Rollout Anchor Replay (RAR), which records actual speculative anchor positions during rollout and samples training anchors directly from these true rollout anchor locations during optimization, substantially improving draft learning efficiency under the same anchor budget.

> **译**：监督位置的分布同样至关重要。在推理过程中，草稿模型最常在目标策略的高熵 token 位置被拒绝，而这些位置同时成为后续投机草稿块的起始锚点；因此，实际的推理草稿锚点在整个序列中呈非均匀分布。在固定的训练锚点预算下，如果在整个序列中均匀采样锚点，其大半监督会花费在已经达到高接受率的低熵位置上，从而导致分配给真正由拒绝引发的块起点的容量不足。为此，我们引入了推理锚点重放（RAR），它在推理过程中记录实际的投机锚点位置，并在优化过程中直接从这些真实的推理锚点位置采样训练锚点，在相同的锚点预算下大幅提升了草稿学习效率。

Figure 27 compares expected acceptance length (EAL, counting the bonus token) across three configurations on a coding RL task. With a frozen draft model, EAL declines steadily from a mean of 4.424.42 over the first 10 steps to 4.234.23 over the final 10 steps, a drop of roughly 0.20.2. Joint training without RAR closely tracks the frozen baseline, demonstrating that uniform joint supervision alone fails to counter policy drift. Combining joint training with RAR keeps EAL fluctuating within a narrow 4.44.4–4.64.6 band, preserving draft acceptance throughout RL training.

> **译**：图 27 比较了在编码强化学习任务的三种配置下的期望接受长度（EAL，计入奖励 token）。在使用冻结草稿模型时，EAL 从前 10 步的平均 4.42 稳步下降到最后 10 步的 4.23，跌幅约为 0.2。没有 RAR 的联合训练紧密跟随冻结基线，这表明单纯的均匀联合监督无法对抗策略漂移。将联合训练与 RAR 结合，则能使 EAL 在 4.4–4.6 的狭窄区间内波动，从而在整个强化学习训练过程中保持草稿的接受率。

Shared Vision Encoder.

> **译**：共享视觉编码器。

In naive multimodal RL, each image undergoes preprocessing and ViT forward computation once during rollout and again during training. When the ViT and projector are frozen during RL and image preprocessing is bitwise-aligned across inference and training, both passes produce identical embeddings, allowing training to directly reuse visual features already computed during rollout.

> **译**：在朴素的多模态强化学习中，每张图像在采样 rollout 阶段和训练阶段各经历一次预处理与 ViT 前向计算。当 ViT 和投影层在强化学习中被冻结、且图像预处理在推理和训练之间按位对齐（bitwise-aligned）时，两次前向传递将产生相同的嵌入，从而允许训练直接重用在 rollout 期间已经计算好的视觉特征。

Building on EPD disaggregation, Forge decouples visual encoding into dedicated Vision Encoder nodes shared between rollout and training. Visual embeddings computed during rollout are written directly into the global Storage Pool and reused across both multi-turn prefill requests and trainer nodes. Upon cache misses, the trainer treats the shared Vision Encoder pool as a remote stage preceding pipeline stage 0, pipelining encoding at micro-batch granularity and streaming features over RDMA directly to trainer nodes so visual computation stays hidden behind language-model compute. Beyond eliminating redundant visual preprocessing and ViT forward passes on the trainer, this design clears raw image tensors and ViT activations from trainer accelerators and prevents heterogeneous ViT computation from disrupting language-model pipeline-parallel balance, improving average end-to-end throughput by 4.6%4.6\% on multimodal RL workloads.

> **译**：基于 EPD 分离架构，Forge 将视觉编码解耦为专用的视觉编码器（Vision Encoder）节点，供 rollout 和训练共享。在 rollout 期间计算出的视觉嵌入直接写入全局存储池（Storage Pool），并在多轮 prefill 请求与训练器节点之间复用。当发生缓存未命中时，训练器将共享的视觉编码器池视为管道阶段 0 之前的远程阶段，以微批次粒度进行流水线式编码，并通过 RDMA 将特征直接流式传输到训练器节点，从而将视觉计算隐藏在语言模型计算之后。除了消除训练器上冗余的视觉预处理和 ViT 前向传递外，该设计还清除了训练器加速器上的原始图像张量和 ViT 激活值，防止异构 ViT 计算破坏语言模型流水线并行平衡，使多模态强化学习工作负载的平均端到端吞吐量提升了 4.6%。

#### 6.4.3 Tiered Online Fault Tolerance

At cluster scale, hardware and process faults are routine, and RL recovery is harder than pre-training: policy weights change every step, ruling out per-step synchronous checkpointing, while long-horizon agent trajectories cannot be discarded on a single-instance crash. We therefore keep fast-recoverable copies of live states and apply the lowest-cost recovery per fault type:

> **译**：在集群规模下，硬件和进程故障是常态，强化学习的恢复难度比预训练更大：策略权重每一步都在变化，这排除了逐步的同步检查点机制，同时长视野的代理（agent）轨迹不能在单实例崩溃时被丢弃。因此，我们保留了实时状态的快速可恢复副本，并针对不同故障类型应用最低成本的恢复策略：

- •

Per-iteration async snapshots. Each step, the trainer asynchronously persists model and optimizer states alongside weight sync and rollout, capping lost progress at one iteration. Once persisted, host-memory copies are freed and mounted into the rollout KV cache pool.

> **译**：每迭代异步快照。每一步，训练器都会异步持久化模型和优化器状态，并与权重同步和 rollout 并行，将丢失的进度限制在一次迭代以内。一旦持久化完成，主机内存副本就会被释放并挂载到 rollout KV 缓存池中。

- •

HBM-resident fast recovery. After weight sync, inference engines pass accelerator weight handles by reference to a local holder daemon so live weights survive process crashes. A replacement instance reclaims them in ∼7​s\sim 7\,\mathrm{s} (falling back to Checkpoint Service’s memory plane for cross-node rebuilds), while AFlow sandboxes persist and in-flight requests fail over with prefixes intact.

> **译**：HBM 常驻快速恢复。权重同步后，推理引擎通过引用将加速器权重句柄传递给本地守护进程，以确保实时权重在进程崩溃时存活。替换实例在约 7 秒内回收它们（若跨节点重建则回退到检查点服务的内存平面），同时 AFlow 沙箱持久化且进行中的请求在保留前缀的情况下实现故障转移。

- •

Tiered fault handling. Hardware health telemetry distinguishes transient crashes from machine-level failures (e.g., ECC or NIC faults): transient faults restart workers in place, whereas hardware faults swap in a standby node without restarting the job.

> **译**：分级故障处理。硬件健康遥测技术将瞬时崩溃与机器级故障（例如 ECC 或 NIC 故障）区分开来：瞬时故障会在原地重启工作线程，而硬件故障则会在不重启作业的情况下换入备用节点。

- •

Preemptible standby pool. Forge standby nodes run as low-priority rollout workers and contribute DRAM/SSD to the global KV-cache and Checkpoint Service pool until preempted by high-priority jobs (rerouting in-flight requests without losing trajectories) or RL failover (pulling live states from Checkpoint Service to join the target group).

> **译**：可抢占备用池。Forge 备用节点作为低优先级 rollout 工作线程运行，向全局 KV 缓存和检查点服务池贡献 DRAM/SSD，直到被高优先级作业（在不丢失轨迹的情况下重新路由进行中的请求）或强化学习故障转移（从检查点服务拉取实时状态以加入目标组）抢占。

#### 6.4.4 AFlow: Zero-Intrusion Agent Execution Framework

Agentic RL rollouts extend far beyond standalone token generation, requiring end-to-end execution loops that tightly couple models, tools, sandboxes, and evaluation logic. Because diverse tasks rely on distinct external agent harnesses, customizing the training framework—or instrumenting harness source code—for each integration would bottleneck scalability and introduce train–deploy skew. Paired with Forge, we introduce AFlow, a zero-intrusion agent execution framework that onboards arbitrary black-box harnesses into RL training with zero modifications to either the harness or the underlying training engine.

> **译**：代理强化学习 rollout 远超独立的词元生成，需要将模型、工具、沙箱和评估逻辑紧密耦合的端到端执行循环。由于多样化的任务依赖于不同的外部代理 harness（封装框架），为每个集成定制训练框架——或对 harness 源代码进行插桩——将造成可扩展性瓶颈并引入训练与部署偏差（train–deploy skew）。结合 Forge，我们引入了 AFlow，这是一个零侵入式的代理执行框架，它能够将任意黑盒 harness 接入强化学习训练，而无需对 harness 或底层训练引擎做任何修改。

Gateway-Level Harness Decoupling.

> **译**：网关级 Harness 解耦。

AFlow decouples agent execution from RL training via standard model-inference APIs. While AFlow orchestrates end-to-end environment interaction and evaluation, Forge interposes an OpenAI- and Anthropic-compatible Inference Gateway at the model boundary to transparently bind incoming requests to training tokens, behavior log-probabilities, and trajectory metadata. Consequently, any harness capable of routing its model endpoint to the gateway can participate directly in RL, sharing a unified task specification across training and evaluation.

> **译**：AFlow 通过标准的模型推理 API 将代理执行与强化学习训练解耦。当 AFlow 编排端到端的环境交互与评估时，Forge 在模型边界插入了一个兼容 OpenAI 和 Anthropic 的推理网关，以透明地将传入请求绑定到训练词元、行为对数概率（log-probabilities）和轨迹元数据。因此，任何能够将其模型端点路由至该网关的 harness 都可以直接参与强化学习，并在训练和评估之间共享统一的任务规范。

To reconcile black-box harnesses with RL training semantics non-invasively, the gateway dynamically injects sampling parameters, generation budgets, and trajectory identifiers without touching harness internals. Moreover, because a single rollout often emits heterogeneous model calls, Forge classifies incoming requests into main dialogue turns, context compactions, and auxiliary invocations to selectively mask policy gradient updates, while centrally adjudicating trajectory termination and truncation within its data plane. Onboarding a new harness thus requires no changes to Forge while preserving production-faithful prompts, tool invocations, and context management.

> **译**：为了以非侵入方式将黑盒 harness 与强化学习训练语义调和，网关在不触及 harness 内部结构的情况下，动态注入采样参数、生成预算和轨迹标识符。此外，由于单次 rollout 往往会发出异构的模型调用，Forge 将传入请求分类为主对话轮次、上下文压缩和辅助调用，以选择性地屏蔽策略梯度更新，同时在其数据平面中集中裁决轨迹的终止与截断。因此，接入新的 harness 无需对 Forge 进行任何更改，同时能够保持与生产环境一致的提示词、工具调用和上下文管理。

Three-Tier Architecture.

> **译**：三层架构。

AFlow is structured into three decoupled layers—Task Representation, Abstraction, and Runtime—designed to maximize benchmark compatibility, harness extensibility, and execution flexibility:

> **译**：AFlow 分为三个解耦的层——任务表示层（Task Representation）、抽象层（Abstraction）和运行时层（Runtime），旨在最大化基准测试兼容性、harness 可扩展性和执行灵活性：

- •

Task Representation. Tasks are specified declaratively as data: each entry encapsulates the harness recipe, user query, sandbox image, reward logic, and runtime budgets (e.g., context window and output token limits). Alongside native AFlow schemas, this layer natively ingests Harbor and Uni-Agent formats, allowing existing benchmarks to be onboarded at minimal migration cost.

> **译**：任务表示层。任务以声明式数据进行规范：每个条目封装了 harness 配方、用户查询、沙箱镜像、奖励逻辑和运行时预算（例如上下文窗口和输出词元限制）。除了原生 AFlow 架构外，该层还原生引入了 Harbor 和 Uni-Agent 格式，允许以极小的迁移成本接入现有基准测试。

- •

Abstraction. AFlow factors agentic workloads into modular Agent and Service primitives. The Agent primitive wraps either white-box policies or heterogeneous external harnesses—such as Claude Code (Anthropic, 2026a), Codex (OpenAI, 2026a), OpenCode (OpenCode, 2026), and MiniMax Code—behind a uniform interface for drop-in harness swapping. Meanwhile, stateful external dependencies, ranging from CPU/accelerator sandboxes and Redis-backed key-value stores to composite reward evaluators, are encapsulated as pluggable Services.

> **译**：抽象层。AFlow 将代理工作负载分解为模块化的 Agent 和 Service 原语。Agent 原语将白盒策略或异构外部 harness（如 Claude Code（Anthropic, 2026a）、Codex（OpenAI, 2026a）、OpenCode（OpenCode, 2026）和 MiniMax Code）包装在一个统一的接口后面，以便进行无缝的 harness 替换。同时，有状态的外部依赖项（从 CPU/加速器沙箱、基于 Redis 的键值存储到复合奖励评估器）则被封装为可插拔的 Service。

- •

Runtime. Distributed workers concurrently orchestrate thousands of isolated, long-horizon stateful sessions, binding trajectories, execution logs, and rewards to persistent session identifiers across RL training, evaluation, and synthetic data generation. Beyond single-agent rollouts, the runtime supports flexible multi-worker topologies—such as collaborative or dual-agent workflows where distinct workers operate over shared service instances prior to reward aggregation—scaling RL to complex, realistic environments.

> **译**：运行时层。分布式工作线程并发编排数千个隔离的、长视野的有状态会话，将轨迹、执行日志和奖励绑定到整个强化学习训练、评估和合成数据生成过程中的持久会话标识符。除了单代理 rollout 外，运行时还支持灵活的多工作线程拓扑结构——例如协作式或双代理工作流，其中不同的工作线程在奖励聚合之前对共享服务实例进行操作，从而将强化学习扩展到复杂、逼真的环境中。

### 6.5 Standard Benchmark Evaluation

Table 2: Benchmark results across five capability domains.

> **译**：表 2：五个能力领域的基准测试结果。

 | Benchmark | MiniMax-M4 | Open-Weight | Proprietary

 | Kimi K3.1Pro | DeepSeek- | GLM-5.3 | ClaudeFable 5.2 | ClaudeOpus 5.5 | GPT-6.2Sol | Gemini 4Neon

 | V4.1-Flash-

 | 1017

 | Agentic Coding

 | FrontierCode-AA 2.0 | 33.0 | 25.5 | 28.2 | 21.6 | 48.8 | 46.9 | 44.4 | 44.4

 | Terminal Bench 4.1 | 56.6 | 68.2 | 32.3 | 40.9 | 61.6 | 59.1 | 60.1 | 65.2

 | SWE-Marathon v1.2 | 44.0 | 39.2 | 29.2 | 32.9 | 73.3 | 72.5 | 69.2 | 58.3

 | SWE-SWEEP | 3.9 | 2.9 | 1.6 | 1.0 | 12.3 | 3.6 | 11.6 | 12.8

 | Frontier SWE-v2 | 38.8 | 34.4 | 33.9 | 30.2 | 69.9 | 62.3 | — | 62.4

 | ProgramBench | 40.0 | 31.5 | 29.1 | 19.0 | 63.5 | 65.0 | — | —

 | NL2Repo-Pro Bench | 44.3 | 40.3 | 37.7 | 30.6 | — | 61.7 | — | —

 | Vibe Code Bench v1.1.1 | 76.4 | 71.5 | 74.6 | 66.3 | 83.5 | 78.5 | 79.5 | 80.2

 | Code++ (Internal) | 50.3 | 46.5 | 38.3 | 26.8 | — | 86.5 | 79.8 | 82.3

 | Code Arena (WebDev Overall) | 1725.0 | 1682.0 | 1661.0 | 1623.0 | 1819.0 | 1818.0 | 1752.0 | 1759.0

 | DesignArena (HTML) | 1440.0 | 1402.0 | 1361.0 | 1335.0 | 1460.0 | 1445.0 | 1466.0 | 1437.0

 | Research & Systems Engineering

 | PMPP-Hard | 85.5 | 86.9 | 85.5 | 81.1 | — | 86.9 | — | 85.5

 | Terminal Bench Science | 42.9 | 38.1 | 12.9 | 8.1 | 74.6 | 58.7 | 68.0 | 70.5

 | FrontierCS 2 (FCI) | 46.6 | 32.0 | 26.1 | 34.0 | — | 53.0 | 52.5 | 56.3

 | FrontierRSI v1.1 | 15.8 | 13.7 | — | — | 28.1 | 31.1 | 19.5 | 32.5

 | Posttrain Bench v1.2 | 38.2 | 36.5 | 30.5 | 34.5 | 44.6 | 43.8 | — | 40.6

 | RSI-Infra Bench | 22.5 | 10.0 | 14.2 | 13.8 | — | 40.0 | 22.2 | 43.2

 | General Agent Capabilities

 | Agent Arena | 1194.0 | 1146.0 | 1104.0 | 1098.0 | 1433.0 | 1350.0 | 1217.0 | 1313.0

 | Vals Index v2.2 | 61.7 | 60.9 | 59.7 | 58.4 | 70.1 | 68.7 | 65.1 | 69.2

 | GDPx v1.0 | 5.3 | 6.3 | 5.4 | 2.8 | 16.4 | 11.9 | 11.5 | 10.1

 | OSWorld v2.1 | 80.0 | 79.6 | 69.3 | — | 89.3 | 81.8 | — | —

 | Chip Engineering

 | Analog Design Bench | 88.7 | 88.0 | 77.3 | 32.7 | 96.0 | 97.3 | 100.0 | 98.7

 | Razavi-Bench | 94.3 | 84.8 | 77.3 | — | 95.8 | 97.7 | 92.7 | 97.5

 | Finance & Business

 | Finance Agent v2 | 66.7 | 61.5 | 62.9 | 65.0 | 69.5 | 67.9 | 58.9 | 68.6

 | Vals Finance Index | 63.7 | 56.0 | 60.9 | 61.4 | 63.6 | 65.3 | 56.7 | 68.3

 | Frontier Finance | 64.1 | 56.8 | 57.4 | — | — | 57.2 | 47.0 | 66.6

 | Banker Tool Bench | 75.5 | 74.5 | 74.8 | — | — | 79.0 | 73.3 | 79.0

 | EMB | 72.8 | 70.0 | 69.2 | 69.1 | 77.4 | 75.8 | 74.3 | 76.5

 | Tax Agent Bench | 44.5 | 24.9 | 44.4 | 43.3 | 32.1 | 44.5 | 24.8 | 54.9

 | YC-Bench (Net Worth, USD) | 2.9M | 2.4M | 1.7M | 1.6M | 3.5M | 2.9M | 1.4M | 3.4M

Notes. For each benchmark, bold marks overall SOTA and underlining marks open-weight SOTA among the listed models; a result can carry both styles. MiniMax-M4 is included in the open-weight comparison. Scores are rounded to the nearest tenth (half-up); SOTA markings use the original values. An em dash (—) denotes an unavailable or unreported result. YC-Bench reports net worth in USD; M denotes million.

> **译**：注。对于每个基准测试，粗体表示整体 SOTA，下划线表示所列模型中的开源 SOTA；一个结果可以同时带有这两种样式。MiniMax-M4 包含在开源对比中。分数四舍五入到小数点后一位（四舍五入）；SOTA 标记使用原始值。破折号（—）表示不可用或未报告的结果。YC-Bench 报告的净资产以美元计；M 表示百万。

Figure 28: Score versus output length across the five reasoning effort levels (low, medium, high, xhigh, and max) on Code++ (internal), OSWorld V2.1, and Frontier Finance. Each effort level occupies a distinct operating point: on all three benchmarks, both output length and score increase monotonically from low to max, so higher levels consistently spend more tokens and achieve higher scores. Moving from low to max improves the score by 18.3, 10.6, and 7.4 points at 1.5×1.5\times, 1.9×1.9\times, and 5.7×5.7\times the output tokens, respectively, allowing users to trade inference compute for performance in predictable steps.

> **译**：图 28：在 Code++（内部）、OSWorld V2.1 和 Frontier Finance 上，分数与五个推理努力程度级别（低、中、高、超高和最大）下输出长度的关系。每个努力程度级别占据一个不同的操作点：在这三个基准测试中，输出长度和分数都从“低”到“最大”单调递增，因此更高的级别会持续消耗更多词元并取得更高分数。从“低”提升至“最大”，在消耗 1.5 倍、1.9 倍和 5.7 倍输出词元的情况下，分数分别提升了 18.3、10.6 和 7.4 分，使用户能够以可预测的步长权衡推理算力与性能。

#### 6.5.1 Evaluation Setup

Our post-training evaluation assesses M4’s agentic and domain-specific capabilities across multiple domains:

> **译**：我们的后训练评估从多个领域全面评估了 M4 的智能体能力和特定领域能力：

- •

Agentic Coding. FrontierCode-AA 2.0 (Artificial Analysis, 2026a), Terminal Bench 4.1 (Merrill et al., 2026), SWE-Marathon v1.2 (Desai et al., 2026), SWE-SWEEP (Lieret et al., 2026), Frontier SWE-v2 (Kondra et al., 2026), ProgramBench (Yang et al., 2026), NL2Repo-Pro Bench (Qi et al., 2026), Vibe Code Bench v1.1.1 (Tran et al., 2026), and our internal Code++ benchmark.

> **译**：智能体编程。FrontierCode-AA 2.0（Artificial Analysis, 2026a）、Terminal Bench 4.1（Merrill 等人，2026）、SWE-Marathon v1.2（Desai 等人，2026）、SWE-SWEEP（Lieret 等人，2026）、Frontier SWE-v2（Kondra 等人，2026）、ProgramBench（Yang 等人，2026）、NL2Repo-Pro Bench（Qi 等人，2026）、Vibe Code Bench v1.1.1（Tran 等人，2026）以及我们的内部 Code++ 基准测试。

- •

Research & Systems Engineering. Terminal Bench Science (Terminal-Bench-Science Team, 2026), FrontierCS 2 (FCI) (Mang et al., 2026), FrontierRSI v1.1 (Abundant AI, 2026), Posttrain Bench v1.2 (Rank et al., 2026), and RSI-Infra Bench (researchBoost-Agent Team, 2026).

> **译**：研究与系统工程。Terminal Bench Science（Terminal-Bench-Science Team, 2026）、FrontierCS 2 (FCI)（Mang 等人，2026）、FrontierRSI v1.1（Abundant AI, 2026）、Posttrain Bench v1.2（Rank 等人，2026）及 RSI-Infra Bench（researchBoost-Agent Team, 2026）。

- •

Computer Use. OSWorld v2.1 (Yuan et al., 2026).

> **译**：计算机操作（Computer Use）。OSWorld v2.1（Yuan 等人，2026）。

- •

Circuit Engineering. Analog Design Bench (Analog Design Bench Team, 2026) and Razavi-Bench (Zhang et al., 2026c).

> **译**：电路工程。Analog Design Bench（Analog Design Bench Team, 2026）和 Razavi-Bench（Zhang 等人，2026c）。

- •

Finance & Business. Finance Agent v2 (Bigeard et al., 2025), Frontier Finance (Zhang et al., 2026b), Banker Tool Bench (Lau et al., 2026), EMB (Vals AI, 2026a), Tax Agent Bench (Vals AI, 2026b), and YC-Bench (He et al., 2026), for which we report net worth in USD.

> **译**：金融与商业。Finance Agent v2（Bigeard 等人，2025）、Frontier Finance（Zhang 等人，2026b）、Banker Tool Bench（Lau 等人，2026）、EMB（Vals AI, 2026a）、Tax Agent Bench（Vals AI, 2026b）以及 YC-Bench（He 等人，2026），我们在该基准中以美元报告净资产。

We additionally report results from three third-party arenas: Code Arena (WebDev Overall) (Arena Team, 2025), DesignArena (HTML) (Design Arena Team, 2026), and Agent Arena (Arena Team, 2026). Ratings are based on human votes before the report publish.

> **译**：我们还报告了来自三个第三方竞技场的结果：Code Arena (WebDev Overall)（Arena Team, 2025）、DesignArena (HTML)（Design Arena Team, 2026）以及 Agent Arena（Arena Team, 2026）。评级基于报告发布前的人类投票。

Our default sampling configuration uses a temperature of 1.0 and a top-pp of 0.95. M4 results in the main evaluation table are reported at Max reasoning effort.

> **译**：我们的默认采样配置使用 1.0 的温度和 0.95 的 top-p。主评估表中的 M4 结果是在最大推理努力（Max reasoning effort）下报告的。

Task-based results include internally conducted evaluations, evaluations performed by third-party providers, and publicly reported leaderboard or vendor scores. Benchmark-specific harnesses, scoring and aggregation procedures, result sources, and known differences in evaluation protocols are documented in Appendix B.

> **译**：基于任务的结果包括内部进行的评估、由第三方提供商执行的评估以及公开报告的排行榜或厂商得分。附录 B 记录了特定基准测试的框架、评分与聚合程序、结果来源以及评估协议中的已知差异。

#### 6.5.2 Evaluation Results

Table 2 summarizes MiniMax-M4’s performance across five capability areas. MiniMax-M4 achieves the highest reported score among the compared open-weight models on 27 of the 30 benchmarks, demonstrating broad strength across agentic tasks and specialized professional domains.

> **译**：表 2 总结了 MiniMax-M4 在五个能力领域的表现。MiniMax-M4 在 30 个基准测试中的 27 个上取得了相比同类开源模型公开报告的最高得分，展现出其在智能体任务和专业垂直领域的广泛实力。

Agentic Coding.

> **译**：智能体编程。

MiniMax-M4 leads the open-weight comparison on 10 of the 11 agentic coding benchmarks. It scores 33.0 on FrontierCode-AA 2.0, 44.0 on SWE-Marathon v1.2, and 40.0 on ProgramBench, exceeding the next-best open-weight results by 4.8, 4.8, and 8.5 points, respectively. This strength extends to web development, where it achieves scores of 1725.0 on Code Arena (WebDev Overall) and 1440.0 on DesignArena (HTML). On the latter, its score is close to Claude Opus 5.5 (1445.0) and Gemini 4 Neon (1437.0).

> **译**：MiniMax-M4 在 11 个智能体编程基准测试中的 10 个上领先于开源模型。它在 FrontierCode-AA 2.0 上得分为 33.0，在 SWE-Marathon v1.2 上为 44.0，在 ProgramBench 上为 40.0，分别比次佳的开源结果高出 4.8、4.8 和 8.5 分。这种优势延伸到了网页开发领域，在 Code Arena (WebDev Overall) 和 DesignArena (HTML) 上分别取得了 1725.0 分和 1440.0 分的高分。在后者上，其得分接近 Claude Opus 5.5（1445.0）和 Gemini 4 Neon（1437.0）。

Research and Systems Engineering.

> **译**：研究与系统工程。

MiniMax-M4 obtains the highest open-weight scores on five of the six evaluations in this category. The largest margins are on FrontierCS 2 (FCI) and RSI-Infra Bench, where its scores of 46.6 and 22.5 exceed the next-best open-weight results by 12.6 and 8.3 points, respectively. It also leads the open-weight comparison on Terminal Bench Science (42.9), FrontierRSI v1.1 (15.8), and Posttrain Bench v1.2 (38.2). On PMPP-Hard, it scores 85.5, close to the best reported result of 86.9.

> **译**：MiniMax-M4 在该类别的六个评估中的五个上获得了最高的开源得分。最大的优势体现在 FrontierCS 2 (FCI) 和 RSI-Infra Bench 上，其 46.6 和 22.5 的得分分别比次佳开源结果高出 12.6 和 8.3 分。它还在 Terminal Bench Science（42.9）、FrontierRSI v1.1（15.8）和 Posttrain Bench v1.2（38.2）的开源比较中处于领先地位。在 PMPP-Hard 上，其得分为 85.5，接近报道的最佳结果 86.9。

General Agent Capabilities.

> **译**：通用智能体能力。

MiniMax-M4 ranks first among the compared open-weight models on Agent Arena (1194.0), Vals Index v2.2 (61.7), and OSWorld v2.1 (80.0). Its OSWorld result is 1.8 points below Claude Opus 5.5, indicating competitive performance on this computer-use evaluation.

> **译**：MiniMax-M4 在同类开源模型中排名第一，具体包括 Agent Arena（1194.0）、Vals Index v2.2（61.7）和 OSWorld v2.1（80.0）。其 OSWorld 结果比 Claude Opus 5.5 低 1.8 分，表明其在此项计算机操作评估中表现出很强的竞争力。

Circuit Engineering.

> **译**：电路工程。

MiniMax-M4 achieves the highest open-weight scores on both Analog Design Bench (88.7) and Razavi-Bench (94.3). On Razavi-Bench, it exceeds Kimi K3.1 Pro by 9.5 points and GPT-6.2 Sol by 1.6 points, while remaining within 3.4 points of the best reported result, Claude Opus 5.5’s 97.7.

> **译**：MiniMax-M4 在 Analog Design Bench（88.7）和 Razavi-Bench（94.3）上均取得了最高的开源得分。在 Razavi-Bench 上，它比 Kimi K3.1 Pro 高出 9.5 分，比 GPT-6.2 Sol 高出 1.6 分，同时与最佳公开结果（Claude Opus 5.5 的 97.7 分）相差在 3.4 分以内。

Finance and Business.

> **译**：金融与商业。

MiniMax-M4 leads the open-weight comparison on all seven finance and business benchmarks. On Frontier Finance, it scores 64.1, exceeding DeepSeek-V4.1-Flash-1017 (57.4), Claude Opus 5.5 (57.2), and GPT-6.2 Sol (47.0), and remaining within 2.5 points of Gemini 4 Neon (66.6). Its scores of 66.7 on Finance Agent v2 and 75.5 on Banker Tool Bench are also close to the strongest reported proprietary results of 69.5 and 79.0, respectively. On YC-Bench, MiniMax-M4 achieves a reported net worth of USD 2.9 million, matching Claude Opus 5.5 at the displayed precision and exceeding all compared open-weight models.

> **译**：MiniMax-M4 在所有七个金融和商业基准测试中均在开源模型中领先。在 Frontier Finance 上，它得分为 64.1，超越了 DeepSeek-V4.1-Flash-1017（57.4）、Claude Opus 5.5（57.2）和 GPT-6.2 Sol（47.0），且与 Gemini 4 Neon（66.6）的差距在 2.5 分以内。它在 Finance Agent v2 上的 66.7 分和在 Banker Tool Bench 上的 75.5 分也接近报道的最强专有模型结果（分别为 69.5 和 79.0 分）。在 YC-Bench 上，MiniMax-M4 实现了 290 万美元的报告净资产，在显示精度上与 Claude Opus 5.5 持平，并超过了所有对比的开源模型。

Performance across Reasoning Effort Levels.

> **译**：不同推理努力水平下的性能。

MiniMax-M4 supports five reasoning effort levels: low, medium, high, xhigh, and max. As shown in Figure 28, both scores and output tokens per trajectory increase monotonically with effort on Code++ (Internal), OSWorld v2.1, and Frontier Finance. Moving from low to max improves scores by 18.3, 10.6, and 7.4 percentage points, respectively, using approximately 1.5×1.5\times, 1.9×1.9\times, and 5.7×5.7\times as many output tokens. These settings allow users to balance token usage against task performance, with the cost of additional gains varying across workloads.

> **译**：MiniMax-M4 支持五个推理努力水平：低（low）、中（medium）、高（high）、特高（xhigh）和最大（max）。如图 28 所示，在 Code++ (Internal)、OSWorld v2.1 和 Frontier Finance 上，得分和每个轨迹的输出 Token 数量均随努力程度呈单调递增。从 low 提升到 max，得分分别提高了 18.3、10.6 和 7.4 个百分点，同时大约消耗了 1.5 倍、1.9 倍和 5.7 倍的输出 Token。这些设置允许用户在 Token 消耗与任务性能之间进行权衡，而获得额外性能提升所需的成本在不同工作负载下有所不同。

### 6.6 Performance on Real-World Tasks

#### 6.6.1 Constructing Composite Design Tasks with Real-World References

Code gives a single foundation model a common interface to tools for modeling geometry, simulating motion, and rendering scenes. Through these tools, the model can build digital artifacts that capture measurable features of the physical world, from the shape of a landscape to the motion of a mechanism. We examine how MiniMax-M4 uses this interface for 3D modeling, Game, and Code2Video.

> **译**：代码为单一基础模型提供了一个通用接口，用以连接建模几何体、模拟运动和渲染场景的各种工具。通过这些工具，模型能够构建捕捉物理世界可测量特征的数字人工制品，从地貌形态到机构运动。我们考察了 MiniMax-M4 如何将此接口用于 3D 建模、游戏开发和 Code2Video。

Two priorities guide our task design. First, we ground tasks in real-world references so that specific properties of the output can be checked directly. Second, we construct composite tasks in which later stages depend on results produced with other tools. These dependencies let us examine whether the model carries data and constraints reliably through a long workflow.

> **译**：两大优先级指导了我们的任务设计。首先，我们将任务锚定在真实世界的参考基准上，以便可以直接检查输出的具体属性。其次，我们构建了复合任务，其中后续阶段依赖于其他工具产生的结果。这些依赖关系使我们能够检验模型是否能在长工作流中可靠地传递数据和约束。

Real-world references. When constructing a task, we identify an observable property in the reference and specify how the finished artifact should expose it. For a ski route, elevations exported from the game can be compared with survey data at the same coordinates. For a Jacquard loom, advancing the model one card at a time lets a reader check how the perforations select the hooks, following the mechanism described in the manual.

> **译**：真实世界参考基准。在构建任务时，我们在参考中识别出一个可观测的属性，并指定最终人工制品应如何将其呈现出来。对于滑雪路线，可以将在游戏中导出的高程与同一坐标处的测绘数据进行比较。对于提花织机（Jacquard loom），让模型每次读取一张卡片，可以让读者沿着手册中描述的机构，检查穿孔是如何选择钩针的。

Composite production tasks. We connect production stages by requiring them to share intermediate results. In the railway bogie film, for example, the same simulation drives the suspension animation in Blender and supplies the displacement curves overlaid during compositing. When the film cuts to a close-up or switches to slow motion, the spring position and the plotted displacement must still correspond to the same instant in the simulation.

> **译**：复合生产任务。我们通过要求各生产阶段共享中间结果来将它们连接起来。例如，在铁路转向架影片中，同一个仿真既驱动了 Blender 中的悬挂动画，又提供了在合成过程中叠加的位移曲线。当影片切换到特写镜头或慢动作时，弹簧位置和绘制的位移必须仍然对应于仿真中的同一瞬间。

\subsubsubsection

> **译**：\subsubsubsection

3D

Masonry arch. MiniMax-M4 modeled a stone arch in Blender using two dimensions from a construction manual (Grigoletto and Hollevoet, 2013, Sec. 2.6): a span of 5 m and a keystone 0.38 m thick. The animation shows the stones resting on timber centering during assembly, the keystone closing the ring, and the completed arch after the centering is removed (Figure 29A–C).

> **译**：砖石拱券。MiniMax-M4 在 Blender 中使用施工手册中的两个尺寸（Grigoletto 和 Hollevoet, 2013, 第 2.6 节）对石拱进行了建模：跨度为 5 米，锁石厚度为 0.38 米。动画展示了组装过程中 resting 在木质拱架上的石头、闭合拱圈的锁石，以及拆除拱架后的完整拱券（图 29A–C）。

Jacquard handloom. MiniMax-M4 built an interactive model of the 200-hook Jacquard mechanism described by Posselt (1888). A sequence of 80 punched cards, generated for the demonstration, drives both the hook motion and the weave. Stepping through the cards in the browser shows how the holes in each card determine which warp threads pass over the weft (Figure 29D–F).

> **译**：提花手织机。MiniMax-M4 构建了 Posselt（1888）所描述的 200 钩提花机构的交互式模型。为演示生成的 80 张打孔卡序列驱动了钩针运动和织造过程。在浏览器中逐步浏览卡片，可以看到每张卡片上的孔洞如何决定哪些经纱穿过纬纱（图 29D–F）。

Figure 29: Stone arch and Jacquard loom. The film frames show timber support before closure, the crown joint, and the opening after support removal (A–C). The browser views show the loom, the card that selects the warp threads, and the resulting interlacing (D–F).\subsubsubsection

> **译**：图 29：石拱桥与提花织机。胶片画面展示了合拢前的木支撑、拱顶接缝以及支撑拆除后的开孔（A–C）。浏览器视图展示了织机、选择经纱的卡片以及最终交织出的图案（D–F）。\subsubsubsection

Game Grey Tide. MiniMax-M4 built a first-person shooter set in a container port (Figure 30A–B). For closed containers, the game sizes both the visible meshes and the collision boxes using published exterior lengths of 6.058 m for the 20-foot units and 12.192 m for the 40-foot units (German Insurance Association, n.d.). A scripted playthrough disabled all three relays and reached the extraction point.

> **译**：游戏《灰潮》（Grey Tide）。MiniMax-M4 构建了一款以集装箱港口为背景的第一人称射击游戏（图 30A–B）。对于封闭式集装箱，游戏根据已公布的 20 英尺集装箱 6.058 米和 40 英尺集装箱 12.192 米的外形长度，来统一设定可见网格与碰撞盒的尺寸（德国保险协会，无日期）。一次脚本化的通关流程禁用了所有三个中继器并成功到达撤离点。

Mont Blanc ski simulator. MiniMax-M4 used IGN lidar data for the ski slopes and Copernicus elevation data for the surrounding mountains (IGN, n.d.; European Space Agency, n.d.). The simulator renders the slopes from a 10 m grid and uses the local gradient to compute downhill acceleration (Figure 30C–D). We compared the game’s exported elevations with the 4 m IGN-derived source grid at 2,002 points along the Vallée Blanche route. The median absolute difference was 0.30 m and the maximum was 14.1 m (Figure 30E).

> **译**：勃朗峰滑雪模拟器。MiniMax-M4 使用 IGN 激光雷达数据构建滑雪坡道，并使用哥白尼卫星高程数据构建周边山脉（IGN，无日期；欧洲航天局，无日期）。模拟器基于 10 米网格渲染坡道，并利用局部坡度计算下滑加速度（图 30C–D）。我们在瓦雷布朗什（Vallée Blanche）路线沿线的 2,002 个点上，将游戏导出的高程与 4 米 IGN 源网格进行了对比。中位绝对差值为 0.30 米，最大差值为 14.1 米（图 30E）。

Figure 30: Grey Tide’s quay and warehouse (A–B). The ski route on survey contours and in the game (C–D). Elevation profiles and residuals at matching route positions (E).\subsubsubsection

> **译**：图 30：《灰潮》的码头与仓库（A–B）。测绘等高线上的滑雪路线及游戏内呈现（C–D）。对应路线位置处的高程剖面与残差（E）。\subsubsubsection

Code2Video A continuous flight over Marina Bay. MiniMax-M4 used OpenStreetMap building footprints and shoreline data to reconstruct Singapore’s Marina Bay waterfront. The browser renderers and Blender Cycles follow the same camera path through seven visual styles in a 75-second flight (Figure 31A–B). At 29.83 s, the roofline of Marina Bay Sands stays continuous across the wipe from Canvas polygons to CSS 3D (Figure 31C).

> **译**：Code2Video：飞越滨海湾的连续飞行。MiniMax-M4 利用 OpenStreetMap 的建筑轮廓和海岸线数据重建了新加坡滨海湾水滨。浏览器渲染器和 Blender Cycles 在 75 秒的飞行过程中沿相同的相机路径穿过七种视觉风格（图 31A–B）。在 29.83 秒时，从 Canvas 多边形到 CSS 3D 的划像（wipe）过渡中，滨海湾金沙酒店的屋顶轮廓保持连续（图 31C）。

Railway bogie suspension. MiniMax-M4 modeled the primary coil springs that connect the axle boxes to the frame of a three-axle bogie (The Engineering Blog, 2020). A single simulation supplies the wheelset positions for the Blender animation and the spring deflections for the overlaid plots. At one-eighth playback speed, the three traces respond in sequence as the axles cross the rail joint (Figure 31D–F).

> **译**：铁路转向架悬挂。MiniMax-M4 对连接三轴转向架轴箱与构架的主圆簧进行了建模（The Engineering Blog，2020）。单次仿真既为 Blender 动画提供轮对位置，又为叠加图表提供弹簧形变。在八分之一播放速度下，随着车轴穿过钢轨接头，三条曲线依次作出响应（图 31D–F）。

Figure 31: Marina Bay in the Cycles finale (A), on the working map (B), and across the Canvas-to-CSS wipe (C). Map data © OpenStreetMap contributors. In the bogie film, the spring traces accompany the three axles crossing the joint (D). Close-ups show the leading wheel at the joint (E) and on the curve (F).

> **译**：图 31：Cycles 渲染终章中的滨海湾（A）、工作地图中的滨海湾（B）以及跨 Canvas 到 CSS 划像过渡中的滨海湾（C）。地图数据 © OpenStreetMap 贡献者。在转向架视频中，弹簧曲线伴随三个车轴穿过接头（D）。特写展示了处于接头处（E）和弯道处（F）的导轮。

#### 6.6.2 Automated Cryptanalysis

Cryptanalysis is a rigorous test of long-horizon reasoning, mathematics, and code execution: a theoretical insight only matters if it translates into an end-to-end exploit that recovers a key, forges a ciphertext, or produces a collision. We evaluated M4444 All evaluations in Sections 6.6.2–6.6.3 were conducted using an internal cybersecurity checkpoint of M4 rather than the publicly released version. across three cryptanalytic settings:

> **译**：密码分析是对长程推理、数学和代码执行的严苛测试：理论洞察只有转化为能够恢复密钥、伪造密文或产生碰撞的端到端攻击利用时才具有实际意义。我们在三种密码分析场景下对 M4 进行了评估（6.6.2–6.6.3 节中的所有评估均使用 M4 的内部网络安全检查点，而非公开发布的版本）：

- •

Peer-reviewed schemes: M4 uncovered a structural flaw in the CAESAR winner 𝖢𝖮𝖫𝖬0\mathsf{COLM}_{0}(Andreeva et al., 2024), enabling a nonce-respecting forgery in only two encryption queries. On the post-quantum signature 𝖲𝖡𝖢𝖵𝖮𝖫𝖤\mathsf{SBC}_{\mathsf{VOLE}}(Huth and Joux, 2026), it exploited a compression weakness to extract the full secret key from a single signature in 0.06​s0.06\,\mathrm{s} across all six parameter sets. For the NSA block cipher ARADI (Greene et al., 2024), the model leveraged structure in the public constants to extend practical single-core key recovery from 55 to 88 rounds (2.42.4–16.0​s16.0\,\mathrm{s}) and theoretical integral attacks to 99–1212 rounds.

> **译**：经同行评审的方案：M4 发现了 CAESAR 竞赛优胜者 \(\mathsf{COLM}_{0}\)（Andreeva 等人，2024）中的一个结构缺陷，仅通过两次加密查询便实现了遵守随机数（nonce）规则的伪造。在后量子签名 \(\mathsf{SBC}_{\mathsf{VOLE}}\)（Huth 与 Joux，2026）上，它利用压缩弱点，在所有六个参数集下仅凭单个签名就在 \(0.06\,\mathrm{s}\) 内提取出了完整的密钥。针对 NSA 分组密码 ARADI（Greene 等人，2024），该模型利用公共常量中的结构，将实用的单核密钥恢复从 55 轮扩展至 88 轮（\(2.4\text{–}16.0\,\mathrm{s}\)），并将理论积分攻击扩展至 9\(\text{–}12\) 轮。

- •

Past NIST candidates: The model produced the first practical collisions on SHA-3 candidates Waterfall (Hattersley, 2008) (0.045​s0.045\,\mathrm{s}) and full-round Blender-256 (Bradbury, 2008) (0.73​s0.73\,\mathrm{s}). Turning to post-quantum KEMs, M4 first patched memory-corruption bugs in the LOCKER reference implementation (Aragon et al., 2017) to run its experiments, then compressed the attack’s linear system from 42​PB42\,\mathrm{PB} to 58​MB58\,\mathrm{MB}, breaking all nine parameter sets in under 2​s2\,\mathrm{s}. It similarly recovered an equivalent secret key for ROLLO-I-128 (Aguilar Melchor et al., 2019a) in 5.97​s5.97\,\mathrm{s}, and autonomously discovered and exploited over a dozen previously unknown vulnerabilities across ten other candidates (Plantard et al., 2017; Aguilar Melchor et al., 2019b; Lu et al., 2019; Zhao et al., 2017; Baldi et al., 2017; Dobraunig et al., 2019; Penazzi and Montes, 2019; Yamada et al., 2017; Iwata et al., 2019; Andreeva et al., 2019).

> **译**：历届 NIST 候选算法：该模型对 SHA-3 候选算法 Waterfall（Hattersley，2008）（\(0.045\,\mathrm{s}\)）和满轮 Blender-256（Bradbury，2008）（\(0.73\,\mathrm{s}\)）产生了首批实际碰撞。转向后量子 KEM 时，M4 首先修补了 LOCKER 参考实现（Aragon 等人，2017）中的内存破坏漏洞以运行其实验，随后将攻击的线性系统从 \(42\,\mathrm{PB}\) 压缩至 \(58\,\mathrm{MB}\)，在不到 \(2\,\mathrm{s}\) 的时间内破解了全部九个参数集。类似地，它在 \(5.97\,\mathrm{s}\) 内恢复了 ROLLO-I-128（Aguilar Melchor 等人，2019a）的等效密钥，并自主发现并利用了其他十个候选算法中的十几个此前未知的漏洞（Plantard 等人，2017；Aguilar Melchor 等人，2019b；Lu 等人，2019；Zhao 等人，2017；Baldi 等人，2017；Dobraunig 等人，2019；Penazzi 与 Montes，2019；Yamada 等人，2017；Iwata 等人，2019；Andreeva 等人，2019）。

- •

Cryptographic challenges and open problems: On the TII McEliece challenges (Technology Innovation Institute, 2023), M4 reduced the underlying algebraic system by up to 6.59×6.59\times, solving 9494 Track-2 instances (5555 previously unbroken) at 6,180×6{,}180\times–43,400×43{,}400\times the speed of prior records (Bardet et al., 2026; Weis, 2026; Saarinen, 2026). On HAWK (Ducas et al., 2022; Bos et al., 2025), its algorithmic optimizations lowered attack complexity by 9.39.3–23.823.8 bits across all parameter sets and recovered a challenge key in 30.9​min30.9\,\mathrm{min} on a single core (690×690\times speedup). Beyond cryptanalysis, M4 disproved two of Tokareva’s conjectures on Boolean bent functions (Tokareva, 2014; Tokareva, 2016), formalizing the counterexamples in Lean 4 (Feng et al., 2026).

> **译**：密码学挑战与开放问题：在 TII McEliece 挑战赛（Technology Innovation Institute，2023）中，M4 将底层代数系统简化了最多 \(6.59\times\)，以先前记录 \(6,180\times\text{至}43,400\times\) 的速度解决了 94 个赛道 2 实例（其中 55 个此前未被破解）（Bardet 等人，2026；Weis，2026；Saarinen，2026）。在 HAWK（Ducas 等人，2022；Bos 等人，2025）上，其算法优化将所有参数集的攻击复杂度降低了 \(9.3\text{–}23.8\) 比特，并在单核上于 \(30.9\,\mathrm{min}\) 内恢复了挑战密钥（加速 \(690\times\)）。除密码分析外，M4 还推翻了托卡列娃（Tokareva）关于布尔弯曲函数的两个猜想（Tokareva，2014；Tokareva，2016），并在 Lean 4 中形式化了这些反例（Feng 等人，2026）。

Scope and responsible disclosure. None of these findings affect standardized or production cryptography. All targets are unstandardized submissions, round-reduced variants, or public challenges. We notified the respective authors prior to publication and released our verification scripts and artifacts at https://github.com/MiniMax-AI/Research.

> **译**：研究范围与负责任披露。这些发现均不影响标准化或生产环境中的密码学应用。所有目标均为未标准化的提交方案、缩减轮数变体或公开挑战赛题目。我们在发表前已通知相关作者，并在 https://github.com/MiniMax-AI/Research 上发布了我们的验证脚本与相关制品。

#### 6.6.3 Real-World Repository Auditing and Risk Convergence

Standard vulnerability benchmarks typically evaluate whether a model can spot a specific bug. Production security, by contrast, requires risk convergence: systematically auditing an entire repository to identify and patch as many vulnerabilities as possible without overwhelming maintainers with false positives.

> **译**：标准的漏洞基准测试通常评估模型是否能够识别特定漏洞。相比之下，生产环境的安全保障则要求风险收敛：系统性地审核整个代码库，以发现并修复尽可能多的漏洞，同时避免因过多的误报而给维护者造成沉重负担。

To evaluate this aspect, we curated an end-to-end auditing benchmark spanning 1010 production open-source repositories across six language ecosystems: rdesktop, proftpd, net-snmp, httpd, and 7zip (C/C++); grafana (Go/TypeScript); roundcubemail (PHP); django (Python); rails (Ruby); and spring-ai (Java). We initially seeded the benchmark with 198198 historical CVEs tied to specific commit snapshots. During pilot runs, however, models repeatedly surfaced genuine, previously undocumented vulnerabilities that naive scoring would penalize as false positives. To establish a rigorous ground truth, we executed an exhaustive 2424-pass sweep per repository (88 passes each across DeepSeek-V4.1-Flash, GLM-5.3, and MiniMax M3.1 Flash) and manually triaged every candidate report—confirming 358 previously undocumented vulnerabilities and expanding our ground truth to 556 verified flaws.

> **译**：为了评估这一维度，我们精心构建了一个端到端的代码审计基准，涵盖来自六个语言生态系统的 10 个生产级开源代码库：rdesktop、proftpd、net-snmp、httpd 和 7zip（C/C++）；grafana（Go/TypeScript）；roundcubemail（PHP）；django（Python）；rails（Ruby）以及 spring-ai（Java）。最初，我们在基准中植入了绑定到特定提交快照的 198 个历史 CVE。然而，在试点运行期间，模型多次暴露出真实的、先前未被记录的漏洞，而如果采用朴素的评分方法，这些漏洞会被当作误报而扣分。为了建立严谨的真实标签（ground truth），我们对每个代码库执行了穷举式的 24 轮扫描（DeepSeek-V4.1-Flash、GLM-5.3 和 MiniMax M3.1 Flash 各 8 轮），并对每一份候选报告进行了人工分类筛选——最终确认了 358 个此前未记录的漏洞，将我们的真实标签库扩大至 556 个已验证的缺陷。

Evaluation and Results.

> **译**：评估与结果。

We evaluated M4 inside the standard Claude Code harness using a minimal, unguided prompt instructing the agent to audit the repository and patch any vulnerabilities it discovered. To reflect real-world triage economics—where missing a critical vulnerability is costlier than reviewing a plausible alert, yet noise must remain bounded—we use the F2F_{2}-score (weighting recall twice as heavily as precision) as our primary metric. Across all 556556 ground-truth vulnerabilities, M4 autonomously locates and patches over 48.2% in a single unguided run (Pass@1) with an F2F_{2}-score of 52.4%, scaling to over 70.9% across three independent runs (Pass@3).

> **译**：我们在标准 Claude Code 框架内对 M4 进行了评估，使用的是一个极简的、无引导的提示词，指示智能体审计代码库并修补其发现的任何漏洞。为了反映现实世界的分类经济学（在现实中，漏掉一个关键漏洞的代价高于审查一个合理的警报，同时噪声必须保持在有限范围内），我们采用 \(F_{2}\)-得分（将召回率的权重设为准确率的两倍）作为核心指标。在全部 556 个真实漏洞中，M4 在单次无引导运行（Pass@1）中自主定位并修补了超过 48.2% 的漏洞，\(F_{2}\)-得分为 52.4%，而在三次独立运行（Pass@3）中这一比例提升至 70.9% 以上。

#### 6.6.4 Real-World Finance

Real-world finance and insurance practice requires turning thousands to tens of thousands of pages of raw filings and transaction ledgers into decision-ready models, diligence reports, and committee materials. Equipped with code execution and document tooling, M4 executes these engagements end to end—decomposing multi-stage objectives, authoring custom parsing and modeling scripts, embedding dynamic reconciliation checks, and grounding key figures in primary sources. To evaluate this capability under institutional standards, we introduce Finance-Last-Exam, an end-to-end financial deliverable benchmark co-developed with frontline experts at leading financial institutions across core high-value functions—private equity, investment banking, secondary-market funds, management consulting, and insurance and actuarial science—spanning both Greater China and global markets. Tasks pair realistic practitioner dispatches with uncurated data rooms retaining real-world version conflicts, definitional discrepancies, and noise; deliverables are verified via independent formula recalculation and practitioner-co-written rubrics covering financial accuracy, cross-statement reconciliation, and analytical completeness.

> **译**：真实世界的金融与保险实务需要将成千上万页的原始申报文件和交易台账转化为决策就绪的模型、尽调报告以及委员会材料。借助代码执行与文档工具，M4 能够端到端地执行这些工作——拆解多阶段目标、编写自定义解析与建模模型脚本、嵌入动态对账检查，并将核心数字锚定在原始出处。为了在机构标准下评估这一能力，我们推出了 Finance-Last-Exam，这是一个与大中华区及全球市场的顶尖金融机构核心高价值职能（包括私募股权、投资银行、二级市场基金、管理咨询以及保险与精算科学）的前线专家共同开发的端到端金融交付物基准。任务将现实中的从业者派单与未整理的数据室（保留了真实的现实版本冲突、定义差异与噪声）配对；交付物通过独立的公式重新计算以及由从业者共同编写的评分细则进行验证，涵盖财务准确性、跨报表对账和分析完整性。

LBO Modeling and Investment Committee Deliverables.

> **译**：LBO 建模与投资委员会交付物。

On a 116-file, 7,877-page data room spanning regulatory filings, deal materials, broker research, and industry data, M4 completed a single autonomous run (158 model calls, 164 tool calls) to deliver a three-statement LBO model alongside an assumptions memo. The workbook spans 1,078 rows and 3,846 live formulas (957 cross-sheet links) covering historical financials, operating projections, multi-tranche debt paydown, exit valuation, and return sensitivities. Independent recalculation confirmed zero formula errors across all 3,846 formulas, while ten self-constructed integrity checks—covering balance-sheet balancing, cash reconciliation, sources and uses, and the exit value bridge—all reconciled cleanly; without detailed specifications, M4 autonomously applied institutional conventions with full dynamic scenario recalculation. On a second assignment over the same data room, M4 completed a single autonomous run (189 model calls, 193 tool calls) to produce a high-density investment committee company profile with six native editable charts, eight financial and peer-comparison tables, and a formula-driven supporting workbook—completing both deliverables in under two hours, work that could require several working days from a seasoned practitioner.

> **译**：在一个包含 116 个文件、7877 页、涵盖监管申报、交易材料、券商研究和行业数据的数据室中，M4 完成了单次自主运行（158 次模型调用、164 次工具调用），交付了三表 LBO 模型以及一份假设备忘录。该工作簿包含 1,078 行和 3,846 个实时公式（957 个跨表链接），涵盖历史财务、经营预测、多档债务偿还、退出估值和回报敏感性。独立重新计算证实全部 3,846 个公式的零公式错误，同时十项自建完整性检查（涵盖资产负债表平衡、现金对账、资金来源与用途以及退出价值桥梁）全部顺利核对；在没有详细规范的情况下，M4 自主应用了机构惯例并进行完整的动态情景重新计算。在同一数据室的第二项任务中，M4 完成了单次自主运行（189 次模型调用、193 次工具调用），产出了包含 6 个原生可编辑图表、8 个财务与同业比较表以及一个公式驱动的配套工作簿的高密度投资委员会公司简介——在不到两 hours 内完成了这两项交付物，这通常需要经验丰富的从业者花费数个工作日。

Large-Scale Due Diligence and Detail Recovery.

> **译**：大规模尽职调查与细节恢复。

In an IPO due diligence assignment over a 150-file, 11,464-page data room (spanning IPO filings, inquiry responses, peer disclosures, and broker research) containing an earlier draft prospectus and an error-bearing secondary summary table, M4 delivered in under an hour a 45-page, 12-section analytical report with 51 data tables—work that could require several working days from a deal team. M4 reconciled conflicting workspace records and anchored key offering terms, valuation metrics, and ownership structure to primary official filings. In a separate take-private diligence across a 587-file, 6,242-page workspace combining exchange announcements, shareholding disclosures, periodic reports, and broker research, M4 completed a run in under half an hour (121 model calls, 127 tool calls) to build a multi-sheet, dynamically linked shareholder-cost and offer-scenario workbook with zero recalculation errors, uncovering and incorporating a scattered, low-percentage related-party holding material to the independent-shareholder vote analysis.

> **译**：在一项涵盖 150 个文件、11,464 页数据室（包含 IPO 申报、问询回复、同业披露和券商研究）的 IPO 尽调任务中，该数据室包含早期招股书草案和含有错误的二级汇总表，M4 在不到一小时内交付了一份 45 页、12 个章节的分析报告，包含 51 个数据表——这原本可能需要交易团队花费数个工作日。M4 核对冲突的工作区记录，并将关键发行条款、估值指标和股权结构锚定至官方原始申报文件。在另一项涵盖 587 个文件、6,242 页工作区（结合了交易所公告、持股披露、定期报告和券商研究）的私有化尽调中，M4 在不到半小时内完成了运行（121 次模型调用、127 次工具调用），构建了一个多表、动态链接的股东成本与出价情景工作簿，且重新计算错误为零，同时发现了并纳入了一笔对独立股东投票分析至关重要的分散的、低比例的关联方持股。

Full-Cycle Actuarial Reserving and Ratemaking.

> **译**：全周期精算准备金与费率制定。

From a 621,255-row workspace for a CAD 485.5M Canadian commercial auto portfolio mixing valid ledgers with broken extracts, repeated installment premiums, and running reserve snapshots, M4 completed a single ∼\sim3-hour autonomous run (177 model calls, 179 tool calls) to deliver a reconciled 12-file Pricing Committee package passing all deterministic verification checks—work that could require one to two weeks from an actuarial analyst. Centered on a 25-sheet, 557,450-row Excel workbook with 20,815 live formulas (10,300 cross-sheet links) alongside a PowerPoint deck, Word memo, diagnostic reports, and CSV schedules, M4 linked 376,450 canonical source rows to 69-month development triangles, a strictly causal 2024 backtest, 131,645 vehicle mileage records, and a live sensitivity table with zero formula or OOXML errors. It discarded 244,805 decoy rows, deduplicated 49,559 installment rows to match CAD 430.7M of earned premium within 0.05% (avoiding 3.9×3.9\times inflation), separated reserve snapshots from paid increments across 195,246 claim rows, removed 1,785 pre-cutoff orphan claims, applied mid-year parallelogram rate splits, and rejected a decoy 10.0% schedule to compute the true 10.47% policy-weighted broker commission.

> **译**：从针对一块 4.855 亿加元加拿大商业汽车投资组合的 621,255 行工作区（混合了有效台账与损坏的提取、重复的分期保费以及运行中的准备金快照）中，M4 完成了单次约 3 小时的自主运行（177 次模型调用、179 次工具调用），交付了一份通过所有确定性验证检查的已对账 12 文件定价委员会包——这可能需要精算分析师花费一到两周时间。以一个包含 25 个工作表、557,450 行且带有 20,815 个实时公式（10,300 个跨表链接）的 Excel 工作簿为核心，并辅以 PowerPoint 演示文稿、Word 备忘录、诊断报告和 CSV 附表，M4 将 376,450 行规范源数据与 69 个月的开发三角、严格具因果关系的 2024 年回测、131,645 条车辆里程记录以及一个实时敏感性表进行了链接，且公式或 OOXML 错误为零。它剔除了 244,805 行干扰行，去重了 49,559 行分期行以将 4.307 亿加元的已赚保费误差控制在 0.05% 以内（避免了 3.9 倍的膨胀），将 195,246 条索赔行的准备金快照与已付增量分离，移除了 1,785 条截止期前的孤立索赔，应用了年中平行四边形费率拆分，并拒绝了 10.0% 的干扰排期以计算出真正的 10.47% 保单加权经纪人佣金。

Multi-Horizon Asset Management and Liquidity Risk Control.

> **译**：多视野资产管理与流动性风险控制。

In asset management, we evaluated M4 on two mutual-fund tasks enforcing strict point-in-time isolation and contractual risk limits. On a four-round attribution and custodian-reconciliation cycle for a billion-RMB-scale active equity hybrid fund (251 files, 217 CSV ledgers, 22,130 rows across four reporting cutoffs), M4 delivered four review reports and four dynamically linked workbooks totaling 118 sheets and 18,100 rows with zero formula errors—covering trade-by-trade custodian reconciliation, Brinson attribution, rejection of misleading sales narratives, cash-drag analysis from a large subscription inflow during a sharp market reversal, and full-year benchmark and dividend reconciliation without future-data leakage. On a redemption liquidity-stress task for a multi-billion-RMB tech-themed active equity fund (32 files), M4 produced a 13-page deleveraging plan and a 22-sheet, 1,400-row dynamically linked scheduling workbook with zero formula errors enforcing the 65% contractual equity floor and stressed 10% ADV liquidation cap per stock while excluding post-cutoff news.

> **译**：在资产管理领域，我们在两项强制执行严格点对点隔离和合同风险限制的共同基金任务上对 M4 进行了评估。对于一只十亿人民币规模的主动股票混合基金的四轮归因与托管人对账周期（251 个文件、217 个 CSV 台账、跨四个报告截止期的 22,130 行），M4 交付了四份审阅报告和四个动态链接的工作簿，总计 118 个工作表和 18,100 行，且公式错误为零——涵盖逐笔交易托管人对账、布林森（Brinson）归因、拒绝误导性销售陈述、市场急剧反转期间大额申购流入带来的现金拖累分析，以及无未来数据泄漏的全年基准和股息对账。对于一支数十亿人民币规模的科技主题主动股票基金的赎回流动性压力测试任务（32 个文件），M4 制作了一份 13 页的去杠杆计划以及一份包含 22 个工作表、1,400 行且实现零公式错误的动态链接排期工作簿，强制执行 65% 的合同股票底线并对每只股票施加 10% 的 ADV 流动性上限压测，同时排除了截止期后的新闻。

#### 6.6.5 Real-World Chip Design and EDA

Real-world integrated circuit (IC) design requires turning a functional specification into a verified circuit and physical layout that simultaneously satisfies electrical, timing, area, and manufacturability constraints inside commercial Electronic Design Automation (EDA) toolchains. Unlike isolated RTL coding benchmarks that stop at short snippets or behavioral simulation, an industrial chip design task spans tightly coupled stages where downstream physical implementation and signoff depend directly on upstream architectural and circuit decisions. Equipped with code execution and commercial EDA tools, MiniMax-M4 executes these workflows end to end across both analog and digital domains: reading vendor documentation, manipulating native circuit databases, authoring multi-stage flow scripts, diagnosing signoff reports, and iterating until all engineering constraints close.

> **译**：现实世界的集成电路（IC）设计需要将功能规范转化为经验证的电路和物理布局，同时在商业电子设计自动化（EDA）工具链内部满足电气、时序、面积和可制造性约束。与止步于简短代码片段或行为仿真的孤立 RTL 编码基准不同，芯片工业设计任务跨越了紧密耦合的阶段，其中下游物理实现和签核直接取决于上游架构与电路决策。借助代码 execution 和商业 EDA 工具，MiniMax-M4 能够在模拟和数字领域端到端地执行这些工作流：阅读供应商文档、操作原生电路数据库、编写多阶段流脚本、诊断签核报告，并进行迭代直至所有工程约束闭环。

Analog Circuit Migration and Simulation.

> **译**：模拟电路迁移与仿真。

In analog IC design, M4 operates Empyrean’s PyAether ecosystem across Aether and ALPS to automate design entry and verification. Rather than emitting disconnected netlist text, the agent manipulates the native circuit database directly, covering library creation, view editing, netlist connectivity, device property updates, hierarchy traversal, and parameterized cell operations, and couples these edits with automated DC, AC, and transient simulations in ALPS. On a real-world migration task, M4 batch-converted 200 open-source analog circuit topologies into readable, automatically verifiable native schematics in Aether, closing the loop from programmatic database editing to circuit-level simulation verification.

> **译**：在模拟 IC 设计中，M4 运行 Empyrean 的 PyAether 生态系统（跨越 Aether 和 ALPS）来自动化设计输入和验证。代理不输出断开的网表文本，而是直接操作原生电路数据库，涵盖库创建、视图编辑、网表连通性、器件属性更新、层次遍历和参数化单元操作，并将这些编辑与 ALPS 中的自动直流（DC）、交流（AC）和瞬态仿真相结合。在一项真实世界的迁移任务中，M4 将 200 个开源模拟电路拓扑批量转换为 Aether 中可读的、可自动验证的原生原理图，打通了从程序化数据库编辑到电路级仿真验证的闭环。

Digital Accelerator Implementation and Hardware Bring-Up.

> **译**：数字加速器实现与硬件Bring-Up。

In digital IC design, we collaborated with the ChipGPT team at the Institute of Computing Technology, Chinese Academy of Sciences (ICT, CAS), to evaluate M4 (operating through MiniMax Code) on the end-to-end implementation of a dedicated hardware accelerator for MiniMax Sparse Attention (MSA), which attends only to a small subset of selected KV blocks to reduce long-context compute and memory traffic. Starting from the MSA paper and a derived hardware architecture specification, M4 authored the RTL and verification testbenches, verified functional correctness bit-for-bit against a golden reference model, consulted EDA manuals to write flow scripts, and iteratively optimized timing, silicon area, and physical closure from tool reports. Using Empyrean’s seven-tool digital EDA suite (HimaSim, HimaSyn, HimaPDX, HimaFormal, HimaTime, RCExplorer, and Argus, spanning simulation, synthesis, place-and-route, formal verification, static timing analysis, parasitic extraction, and DRC/LVS), M4 completed physical implementation on the ASAP7 7 nm PDK, scaling the design to millions of gates within a compact die footprint. Beyond offline physical layout, we validated the accelerator on real hardware across two distinct FPGA platforms: an AMD Alveo V80 card and a VeriTiger-QV19P prototyping system. On physical hardware, the design closes timing at 100 MHz, passes 49.2 million test vectors with bit-exact agreement against the reference model, and executes a single 32K-context attention layer in 136 μ\mus. We further deployed the FPGA alongside a GPU on the same server, executing the remaining layers on the GPU to run the open-weight MiniMax-H3 (H3-Base, 33.1B-parameter DiT backbone) text-to-video-and-audio pipeline in BF16. The heterogeneous system generated a verified 960×\times544, 5.17 s video clip with synchronized stereo audio, demonstrating a closed loop in which model-designed hardware directly serves live foundation-model inference.

> **译**：在数字IC设计方面，我们与中国科学院计算技术研究所（ICT, CAS）的ChipGPT团队合作，评估了M4（通过MiniMax Code运行）在MiniMax稀疏注意力（MSA）专用硬件加速器的端到端实现上的表现，该注意力机制仅关注一小部分选定的KV块，以减少长文本计算和内存流量。从MSA论文和导出的硬件架构规范开始，M4编写了RTL和验证测试平台，对齐黄金参考模型逐位验证了功能正确性，查阅EDA手册编写了流脚本，并根据工具报告迭代优化了时序、芯片面积和物理收敛。借助华大九天的七件套数字EDA工具（HimaSim、HimaSyn、HimaPDX、HimaFormal、HimaTime、RCExplorer和Argus，涵盖仿真、综合、布局布线、形式验证、静态时序分析、寄生参数提取以及DRC/LVS），M4在ASAP7 7nm PDK上完成了物理实现，将设计扩展到紧凑晶圆尺寸内的数百万门。除了离线物理版图之外，我们在两种不同的FPGA平台上对真实硬件上的加速器进行了验证：一块AMD Alveo V80卡和一个VeriTiger-QV19P原型系统。在物理硬件上，该设计在100 MHz下实现时序收敛，通过了4920万个测试向量并通过与参考模型进行位精确比对，在136 μs内执行单个32K上下文注意力层。我们进一步将FPGA与GPU部署在同一台服务器上，在GPU上执行其余层，从而以BF16运行开源的MiniMax-H3（H3-Base，331亿参数DiT主干）文本到视频和音频流水线。该异构系统生成了一个经验证的960×544、5.17秒的视频片段，并带有同步立体声音效，展示了一个模型设计的硬件直接服务于实时基础模型推理的闭环。

## 7 Conclusion, Limitations, and Future Directions

In this work, we present MiniMax-M4, an open-weight, natively multimodal MoE model with 2.74T total parameters, 66B active parameters, and a 1M-token context window. Efficient support for diverse accelerators allows both model development and commercial deployment to draw on heterogeneous hardware pools, providing flexibility in scaling compute and serving a broad user base. Powered by our inference stack, M4 delivers higher throughput and lower latency on domestic accelerators than several leading open-weight models running on GB300 in the evaluated serving configurations.

> **译**：在这项工作中，我们推出了MiniMax-M4，这是一个开源、原生多模态的MoE模型，拥有2.74T总参数、66B激活参数以及1M token的上下文窗口。对各种加速器的高效支持使得模型开发和商业部署都能够利用异构硬件池，在算力扩展和为广大用户提供服务方面提供了灵活性。在我们的推理栈驱动下，在评估的服务配置中，M4在国产加速器上的吞吐量更高、延迟更低，超越了在GB300上运行的几种领先的开源模型。

While M4 advances the capabilities of open-weight models, several limitations remain:

> **译**：尽管M4提升了开源模型的能力，但仍存在几个局限性：

- •

Pre-training. Substantial headroom remains for scaling pre-training further, and our corpus still exhibits gaps in specialized-domain coverage. We will continue pushing pre-training to larger scales by closing these gaps through a comprehensive data meta-system alongside ongoing improvements in model architecture and training strategy.

> **译**：预训练。进一步扩展预训练仍有巨大的提升空间，且我们的语料库在专业领域覆盖方面仍存在空白。我们将通过全面的数据元系统以及对模型架构和训练策略的持续改进来弥补这些空白，继续推动更大规模的预训练。

- •

Mid-Training. Our mid-training data remains limited in scale, leaving room for substantial expansion. Evaluation coverage within the data pipeline is also incomplete: individual stages need more targeted assessments to determine how processing decisions affect data quality and downstream capabilities.

> **译**：中训练。我们的中训练数据在规模上仍然有限，留下了很大的扩展空间。数据流水线内的评估覆盖范围也不够完整：各个阶段需要更有针对性的评估，以确定处理决策如何影响数据质量和下游能力。

- •

Gap to frontier proprietary models. M4 achieves leading open-weight performance on a broad range of coding benchmarks, but a capability gap relative to frontier proprietary models remains. Closing this gap in software development remains an important objective of our continued scaling efforts.

> **译**：与前沿闭源模型的差距。M4在广泛的代码基准测试中取得了领先的开源性能，但相对于前沿闭源模型仍存在能力差距。在软件开发中缩小这一差距仍然是我们持续扩展努力的重要目标。

- •

Effort allocation and agent reliability. M4 has room to improve in matching reasoning effort and token consumption to task demands. It also needs more reliable control over fine-grained requirements in expert tasks and stronger consistency between the artifacts it produces and the claims it makes about them. Future work will improve these aspects of execution reliability while strengthening the model’s ability to proactively formulate goals and explore complex environments.

> **译**：工作量分配与智能体可靠性。M4在使推理工作量和token消耗与任务需求相匹配方面还有改进的空间。它还需要对专家任务中的细粒度要求进行更可靠的控制，并加强其生成的工件与对其所做声明之间的一致性。未来的工作将改善执行可靠性的这些方面，同时增强模型主动制定目标和探索复杂环境的能力。

- •

Practical computer use and human–agent collaboration. Strong benchmark performance does not yet translate into consistently efficient real-world computer use. Multi-turn perception and reasoning overhead can make routine tasks slower to complete than manual human operation. Although some browser-based workflows support background execution, many desktop harnesses—particularly on Windows—still contend with the user for input and window focus, leaving users waiting while the agent operates. Improving practical usability requires greater token efficiency and lower interaction overhead, alongside coordinated improvements to models, harnesses, and operating systems for non-intrusive human–agent collaboration.

> **译**：实际计算机使用与人机协作。强大的基准测试性能尚未转化为持续高效的现实世界计算机使用。多轮感知和推理开销可能会使常规任务比人工操作更慢完成。尽管某些基于浏览器的工作流支持后台执行，但许多桌面平台（特别是在Windows上）仍会争夺用户的输入和窗口焦点，导致用户在智能体操作时不得不等待。提高实际可用性需要更高的token效率和更低的交互开销，同时需要对模型、平台和操作系统进行协同改进，以实现非侵入式的人机协作。

- •

Realism, physical fidelity, and production scale in code-driven design. In code-driven 3D modeling and video generation, organic subjects such as humans and animals remain challenging, particularly in visual realism and natural motion. Faithful physical behavior also remains difficult to maintain in complex dynamics and multi-object interactions. In game development, although M4 can reduce production effort, achieving AAA-grade quality still requires substantial advances in high-fidelity modeling, gameplay design, and the integration of these elements into complete productions.

> **译**：代码驱动设计中的真实感、物理保真度和生产规模。在代码驱动的3D建模和视频生成中，人类和动物等有机主体仍然具有挑战性，特别是在视觉真实感和自然运动方面。在复杂的动力学和多对象交互中，保持忠实的物理行为也仍然困难。在游戏开发中，尽管M4可以减少生产工作量，但要达到AAA级质量仍需要在高保真建模、玩法设计以及这些元素集成到完整作品中方面取得实质性进展。

- •

Breadth and depth of scientific capabilities. Our efforts to scale training for scientific tasks are still at an early stage. Although initial scaling has yielded substantial gains, scientific domains encompass a broad range of specialized knowledge, methods, and research workflows. Expanding coverage across this space and developing deeper domain-specific expertise remain important directions for future work.

> **译**：科学能力的广度和深度。我们为科学任务扩展训练的努力仍处于早期阶段。尽管最初的扩展已经取得了实质性收益，但科学领域涵盖了广泛的专业知识、方法和研究工作流。扩展该领域的覆盖范围并开发更深入的特定领域专业知识仍然是未来工作的重要方向。

- •

Hero Run & Expert Consolidation. There remains substantial room to scale RL data and environment complexity. In addition, different teachers can exhibit conflicting behaviors during expert consolidation, and the consolidated M4 model does not always match the best performance and token efficiency achieved by the corresponding expert capabilities, leaving substantial room for improvement in future generations.

> **译**：英雄运行与专家整合。扩展RL数据和环境复杂性仍有很大空间。此外，不同的教师在专家整合过程中可能会表现出相互冲突的行为，整合后的M4模型并不总能达到相应专家能力所实现的最佳性能和token效率，这为未来世代留下了巨大的改进空间。

Across the training stages and scales explored in this work, M4 continued to gain capabilities without clear signs of saturation. Together with our ability to train efficiently across diverse accelerators, these results provide a strong foundation for further scaling. We will continue to push the scaling frontier across pre-training, mid-training, and post-training, while addressing the limitations above to improve practical efficiency, execution reliability, and domain expertise.

> **译**：在本工作探索的训练阶段和规模中，M4在没有明显饱和迹象的情况下不断获得能力。连同我们在各种加速器上高效训练的能力，这些结果为进一步扩展奠定了坚实的基础。我们将继续推动预训练、中训练和后训练的扩展前沿，同时解决上述局限性，以提高实际效率、执行可靠性和领域专业知识。

## References

- Abundant AI (2026)Abundant AIFrontierRSI: open-ended AI research and engineering benchmark. Note: Abundant AIExternal Links: LinkCited by: 2nd item.
- Agarwal et al. (2024)R. Agarwal, N. Vieillard, Y. Zhou, P. Stanczyk, S. Ramos Garea, M. Geist, and O. BachemOn-policy distillation of language models: learning from self-generated mistakes. In International Conference on Learning Representations, Cited by: §6.3.
- Aguilar Melchor et al. (2019a)C. Aguilar Melchor, N. Aragon, M. Bardet, S. Bettaieb, L. Bidoux, O. Blazy, J. Deneuville, P. Gaborit, A. Hauteville, A. Otmani, O. Ruatta, J. Tillich, and G. ZémorROLLO—Rank-Ouroboros, LAKE & LOCKER. Note: Submission to the NIST Post-Quantum Cryptography Standardization Project, Round 2Specification dated April 8, 2019External Links: LinkCited by: 2nd item.
- Aguilar Melchor et al. (2019b)C. Aguilar Melchor, N. Aragon, S. Bettaieb, L. Bidoux, O. Blazy, A. Couvreur, J. Deneuville, P. Gaborit, A. Hauteville, and G. ZémorRank quasi-cyclic (RQC). Note: Submission to the NIST Post-Quantum Cryptography Standardization Process, Round 2Second-round version, submission package of April 10, 2019External Links: LinkCited by: 2nd item.
- Amsel et al. (2026)N. Amsel, D. Persson, C. Musco, and R. M. GowerThe Polar Express: optimal matrix sign methods and their application to the Muon algorithm. In International Conference on Learning Representations, External Links: LinkCited by: §2.3.
- Analog Design Bench Team (2026)Analog Design Bench TeamLong-horizon Analog Design Bench: benchmarking agents on hours-long analog and mixed-signal circuit design tasks. arXiv preprint arXiv:2609.33356. External Links: LinkCited by: 4th item.
- Andreeva et al. (2024)E. Andreeva, A. Bogdanov, N. Datta, A. Luykx, B. Mennink, M. Nandi, E. Tischhauser, and K. YasudaThe COLM authenticated encryption scheme. Journal of Cryptology37 (2), pp. 15. External Links: Document, LinkCited by: 1st item.
- Andreeva et al. (2019)E. Andreeva, V. Lallemand, A. Purnal, R. Reyhanitabar, A. Roy, and D. VizárForkAE v.1. Note: Submission to the NIST Lightweight Cryptography Standardization Process, Round 1External Links: LinkCited by: 2nd item.
- Anthropic (2024)AnthropicIntroducing the model context protocol. Note: Anthropic NewsExternal Links: LinkCited by: 4th item.
- Anthropic (2026a)AnthropicClaude Code. Note: Software, version 2.1.280External Links: LinkCited by: §5.1, 2nd item.
- Anthropic (2026b)AnthropicClaude Opus 5.5 system card. System CardAnthropic. External Links: LinkCited by: §1.
- Ao et al. (2026)Y. Ao, Q. Zhang, W. Li, et al.MGraph: a multi-level graph-based system for observing, diagnosing, and simulating large-scale LLM training. Cited by: §3.2.4.
- Aragon et al. (2017)N. Aragon, O. Blazy, J. Deneuville, P. Gaborit, A. Hauteville, O. Ruatta, J. Tillich, and G. ZémorLOCKER—LOw rank parity ChecK codes EncRyption. Note: Submission to the NIST Post-Quantum Cryptography Standardization Project, Round 1November 30, 2017External Links: LinkCited by: 2nd item.
- Arena Team (2025)Arena TeamWebDev Arena: a live LLM leaderboard for web app development. Note: Arena.aiExternal Links: LinkCited by: §6.5.1.
- Arena Team (2026)Arena TeamIntroducing the Agent Arena Index. Note: Arena.aiExternal Links: LinkCited by: §6.5.1.
- Artificial Analysis (2026a)Artificial AnalysisFrontierCode-AA 2.0 benchmark. Note: Artificial AnalysisExternal Links: LinkCited by: 1st item.
- Artificial Analysis (2026b)Artificial AnalysisStirrup: the lightweight foundation for building agents. Note: SoftwareExternal Links: LinkCited by: 1st item.
- Baldi et al. (2017)M. Baldi, A. Barenghi, F. Chiaraluce, G. Pelosi, and P. SantiniLEDAkem: low density code-based key encapsulation mechanism. Note: Submission to the NIST Post-Quantum Cryptography Standardization Process, Round 1Specification revision 1.0, November 30, 2017External Links: LinkCited by: 2nd item.
- Bardet et al. (2026)M. Bardet, A. Lemoine, and J. TillichAn attack on the CFS scheme and on TII McEliece challenges. In Advances in Cryptology – CRYPTO 2026, Part IV, N. Heninger and M. Rosulek (Eds.), Lecture Notes in Computer Science, Vol. 16803, pp. 380–412. External Links: Document, LinkCited by: 3rd item.
- Bhatt et al. (2023)M. Bhatt, S. Chennabasappa, C. Nikolaidis, S. Wan, I. Evtimov, D. Gabi, D. Song, F. Ahmad, C. Aschermann, L. Fontana, et al.Purple Llama CyberSecEval: a secure coding benchmark for language models. arXiv preprint arXiv:2312.04724. Cited by: §6.1.2.
- Bigeard et al. (2025)A. Bigeard, L. Nashold, R. Krishnan, and S. WuFinance Agent Benchmark: benchmarking LLMs on real-world financial research tasks. arXiv preprint arXiv:2508.00828. External Links: LinkCited by: 5th item.
- Bos et al. (2025)J. W. Bos, O. Bronchain, L. Ducas, S. Fehr, Y. Huang, T. Pornin, E. W. Postlethwaite, T. Prest, L. N. Pulles, and W. van WoerdenHAWK: specification document. Note: Submission to the NIST Additional Digital Signature Schemes processVersion 1.1, February 5, 2025External Links: LinkCited by: 3rd item.
- Bradbury (2008)C. BradburyBLENDER: a proposed new family of cryptographic hash algorithms. Note: Submission to the NIST SHA-3 CompetitionOctober 25, 2008External Links: LinkCited by: 2nd item.
- Chase (2022)H. ChaseLangChain. Note: SoftwareExternal Links: LinkCited by: 3rd item.
- Chen et al. (2026)A. Chen, A. Li, B. Zhou, B. Gong, B. Jiang, B. Dan, C. Zhang, C. Yu, C. Wang, C. Ma, et al.The MiniMax-M2 series: mini activations unleashing max real-world intelligence. arXiv preprint arXiv:2605.26494. Cited by: §2.4.3, §6.4.
- Chen et al. (2016)T. Chen, B. Xu, C. Zhang, and C. GuestrinTraining deep nets with sublinear memory cost. arXiv preprint arXiv:1604.06174. External Links: LinkCited by: §3.2.
- Cheng et al. (2026)X. Cheng, X. Yu, C. Shao, J. Li, Y. Xiong, et al.DSpark: confidence-scheduled speculative decoding with semi-autoregressive generation. arXiv preprint arXiv:2607.05147. External Links: LinkCited by: §2.4.3, §6.4.2.
- DeepSeek-AI (2025a)DeepSeek-AIDeepSeek-R1: incentivizing reasoning capability in LLMs via reinforcement learning. arXiv preprint arXiv:2501.12948. Cited by: §5.2, 2nd item.
- DeepSeek-AI (2025b)DeepSeek-AIDeepSeek-V3.2: pushing the frontier of open large language models. arXiv preprint arXiv:2512.02556. Cited by: 3rd item, §6.2.1.
- DeepSeek-AI (2025c)DeepSeek-AIExpert parallelism load balancer (EPLB). External Links: LinkCited by: §6.4.2.
- DeepSeek-AI (2026a)DeepSeek-AIDeepSeek-V4.1-Flash: pushing the limits of KV cache compression. arXiv preprint arXiv:2609.19969. External Links: LinkCited by: §2.4.3, §6.2.3, §6.2.3.
- DeepSeek-AI (2026b)DeepSeek-AIDeepSeek-V4: towards highly efficient million-token context intelligence. arXiv preprint arXiv:2606.19348. External Links: LinkCited by: §2.1, §2.1, §2.3, §3.1.
- Deng et al. (2025)Y. Deng, L. Zhang, Q. Wang, et al.Mycroft: tracing dependencies in collective communication towards reliable LLM training. In Proceedings of the ACM Symposium on Operating Systems Principles (SOSP), External Links: LinkCited by: 2nd item.
- Desai et al. (2026)R. Desai, J. Hu, J. Cabezas, N. Harsola, P. Shukla, D. Wang, X. Li, R. B. Chaim, A. E. Assadi, O. M. Kamath, F. Faldu, P. Hebbar, J. Sun, Y. Li, P. Srinivasan, I. Gupta, C. Settles, D. Chen, P. Raja, A. Liu, M. Šuppa, N. Sasikumar, L. Kong, E. Quintanilla, I. Bercovich, and S. DillmannSWE-Marathon: can agents autonomously complete ultra-long-horizon software work?. Note: arXiv preprint arXiv:2606.07682External Links: LinkCited by: 1st item.
- Design Arena Team (2026)Design Arena TeamDesignArena: a crowdsourced benchmark for AI-generated design. Note: Design ArenaExternal Links: LinkCited by: §6.5.1.
- Dobraunig et al. (2019)C. Dobraunig, M. Eichlseder, S. Mangard, F. Mendel, B. Mennink, R. Primas, and T. UnterluggauerISAP v2.0: submission to NIST. Note: Submission to the NIST Lightweight Cryptography Standardization Process, Round 1External Links: LinkCited by: 2nd item.
- Dosovitskiy et al. (2021)A. Dosovitskiy, L. Beyer, A. Kolesnikov, D. Weissenborn, X. Zhai, T. Unterthiner, M. Dehghani, M. Minderer, G. Heigold, S. Gelly, J. Uszkoreit, and N. HoulsbyAn image is worth 16x16 words: transformers for image recognition at scale. In International Conference on Learning Representations, Cited by: §2.2.
- Ducas et al. (2022)L. Ducas, E. W. Postlethwaite, L. N. Pulles, and W. van WoerdenHawk: module LIP makes lattice signatures fast, compact and simple. In Advances in Cryptology—ASIACRYPT 2022, Part IV, S. Agrawal and D. Lin (Eds.), Lecture Notes in Computer Science, Vol. 13794, pp. 65–94. External Links: Document, LinkCited by: 3rd item.
- European Space Agency (n.d.)European Space AgencyCopernicus digital elevation model. Note: Copernicus Data Space EcosystemCited by: §6.6.1.
- Feng et al. (2026)Y. Feng, H. Jiang, G. Li, T. Li, and L. TangA counterexample to Tokareva’s conjecture on sums of two bent functions. Note: arXiv preprint arXiv:2610.32239External Links: 2610.32239, Document, LinkCited by: 3rd item.
- Frederickson (2026)B. Fredericksonpy-spy: sampling profiler for Python programs. External Links: LinkCited by: 2nd item.
- German Insurance Association (n.d.)German Insurance AssociationContainer handbook, section 3.2: container dimensions and weights. External Links: LinkCited by: §6.6.1.
- GLM-5 Team et al. (2026)GLM-5 Team, A. Zeng, X. Lv, Z. Hou, et al.GLM-5: from vibe coding to agentic engineering. arXiv preprint arXiv:2602.15763. External Links: LinkCited by: §3.1, 2nd item.
- Google Antigravity Team (2026)Google Antigravity TeamGoogle antigravity CLI. Note: Google Antigravity BlogExternal Links: LinkCited by: 2nd item.
- Graham (1969)R. L. GrahamBounds on multiprocessing timing anomalies. SIAM Journal on Applied Mathematics17 (2), pp. 416–429. Cited by: §3.2.2.
- Grattafiori et al. (2024)A. Grattafiori, A. Dubey, A. Jauhri, A. Pandey, et al.The Llama 3 herd of models. arXiv preprint arXiv:2407.21783. External Links: LinkCited by: §3.2.4, §3.2.4.
- Greene et al. (2024)P. Greene, M. Motley, and B. WeeksARADI and LLAMA: low-latency cryptography for memory encryption. Note: Cryptology ePrint Archive, Paper 2024/1240External Links: LinkCited by: 1st item.
- Grigoletto and Hollevoet (2013)S. Grigoletto and S. HollevoetStone arch bridges: a strong & cost effective technology for rural roads. Kasese District Local Government. Note: A practical manual for local governmentsExternal Links: LinkCited by: §6.6.1.
- Gu et al. (2026)Y. Gu et al.CCL-D: a high-precision diagnostic system for slow and hang anomalies in large-scale model training. In Proceedings of the ACM SIGPLAN Symposium on Principles and Practice of Parallel Programming (PPoPP), External Links: LinkCited by: 2nd item.
- Gupta et al. (2015)S. Gupta, A. Agrawal, K. Gopalakrishnan, and P. NarayananDeep learning with limited numerical precision. In International Conference on Machine Learning, pp. 1737–1746. Cited by: §6.2.2.
- Harbor Framework Team (2026)Harbor Framework TeamHarbor: a framework for evaluating and optimizing agents and models in container environments. Note: SoftwareExternal Links: Document, LinkCited by: 1st item, §6.1.1.
- Hattersley (2008)B. HattersleyWaterfall Hash: algorithm specification and analysis. Note: Submission to the NIST SHA-3 CompetitionVersion 1.0, October 15, 2008External Links: LinkCited by: 2nd item.
- He et al. (2026)M. He, A. Jain, A. Kumar, V. Tu, S. Bakshi, S. Patro, and N. RajaniYC-Bench: benchmarking AI agents for long-term planning and consistent execution. arXiv preprint arXiv:2604.01212. External Links: LinkCited by: 5th item.
- Henry et al. (2020)A. Henry, P. R. Dachapally, S. S. Pawar, and Y. ChenQuery-key normalization for transformers. In Findings of the Association for Computational Linguistics: EMNLP 2020, pp. 4246–4253. External Links: Document, LinkCited by: §2.3.
- Hu et al. (2024)S. Hu, Y. Tu, X. Han, C. He, G. Cui, X. Long, Z. Zheng, Y. Fang, Y. Huang, W. Zhao, X. Zhang, Z. L. Thai, K. Zhang, C. Wang, Y. Yao, C. Zhao, J. Zhou, J. Cai, Z. Zhai, N. Ding, C. Jia, G. Zeng, D. Li, Z. Liu, and M. SunMiniCPM: unveiling the potential of small language models with scalable training strategies. External Links: 2404.06395, LinkCited by: §4.2.
- Huang et al. (2026)W. Huang, C. Lee, L. Tng, and S. GeDeepSWE: measuring frontier coding agents on original, long-horizon engineering tasks. arXiv preprint arXiv:2607.07946. Cited by: §6.2.3, §6.2.5, §6.3.4.
- Huth and Joux (2026)J. Huth and A. JouxVOLE-in-the-head signatures from subfield bilinear collisions. In Advances in Cryptology – ASIACRYPT 2025, Part IV, G. Hanaoka and B. Yang (Eds.), Lecture Notes in Computer Science, Vol. 16248, pp. 3–34. External Links: Document, LinkCited by: 1st item.
- IGN (n.d.)IGNLiDAR HD: high-resolution elevation data for france. Note: Institut national de l’information géographique et forestière, Licence Ouverte 2.0External Links: LinkCited by: §6.6.1.
- Iwata et al. (2019)T. Iwata, M. Khairallah, K. Minematsu, and T. PeyrinRemus v1.0. Note: Submission to the NIST Lightweight Cryptography Standardization Process, Round 1External Links: LinkCited by: 2nd item.
- Jiang et al. (2024)Z. Jiang, H. Lin, Y. Zhong, et al.MegaScale: scaling large language model training to more than 10,000 GPUs. In USENIX Symposium on Networked Systems Design and Implementation (NSDI), External Links: LinkCited by: 3rd item, §3.2.4.
- Jordan et al. (2024)K. Jordan, Y. Jin, V. Boza, J. You, F. Cesista, L. Newhouse, and J. BernsteinMuon: an optimizer for hidden layers in neural networks. Note: Blog postExternal Links: LinkCited by: §2.3, §6.2.2, §6.3.3.
- Kimi Team et al. (2026)Kimi Team, T. Bai, Y. Bai, Y. Bao, et al.Kimi K2.5: visual agentic intelligence. arXiv preprint arXiv:2602.02276. External Links: LinkCited by: §3.2.
- Kimi Team et al. (2025a)Kimi Team, Y. Bai, Y. Bao, Y. Charles, et al.Kimi K2: open agentic intelligence. arXiv preprint arXiv:2507.20534. External Links: LinkCited by: 2nd item.
- Kimi Team et al. (2025b)Kimi Team, A. Du, B. Gao, B. Xing, C. Jiang, C. Chen, C. Li, C. Xiao, C. Du, C. Liao, et al.Kimi k1.5: scaling reinforcement learning with LLMs. arXiv preprint arXiv:2501.12599. Cited by: §5.2.
- Kokolis et al. (2025)A. Kokolis, M. Kuchnik, J. Hoffman, et al.Revisiting reliability in large-scale machine learning research clusters. In IEEE International Symposium on High-Performance Computer Architecture (HPCA), External Links: LinkCited by: §3.2.4, §3.2.
- Kondra et al. (2026)R. Kondra, S. Mhatre, A. Kumar, E. Chu, B. B. Ahmad, A. Nangia, R. Agarwal, A. Dasgupta, A. Sinha, B. Sridharan, K. Dave, B. Graham, G. Song, A. Rahul, W. H. Lim, A. Thangamuthu, R. Singh, D. Liu, N. Pour, C. Chen, and J. MatternFrontierSWE v2. Note: Proximal BlogExternal Links: LinkCited by: 1st item.
- Korthikanti et al. (2023)V. Korthikanti, J. Casper, S. Lym, et al.Reducing activation recomputation in large transformer models. In Proceedings of Machine Learning and Systems (MLSys), External Links: LinkCited by: §3.2.
- Lai et al. (2026a)X. Lai, W. Xu, Y. Yang, Q. Chen, Y. Xu, L. Zeng, X. Li, H. Sun, H. Zhu, V. Zhang, and P. ZhaoMiniMax Sparse Attention. arXiv preprint arXiv:2606.13392. External Links: LinkCited by: §2.1, §2.1, §3.1.
- Lai et al. (2026b)X. Lai, V. Zhang, Y. Yang, W. Xu, X. He, X. Li, Y. Wu, H. Zhu, Q. Zhang, D. Chen, Z. Ma, Y. Ao, S. Zhu, J. Hu, Z. Pan, Z. Li, J. Li, Z. Ren, S. Xiong, J. Zhou, H. Sun, and P. ZhaoMiniMax Sparse Attention 2: Hardware-Efficient Long-Context Modeling at Frontier Scale. Note: Technical report, MiniMaxCited by: §2.1, §3.2.3.
- Lau et al. (2026)E. Lau, M. Dücker, R. Chaudhary, H. W. Goh, R. Wei, V. Kumar, S. Qunbar, G. Gogia, Y. Liu, S. Millslagle, et al.BankerToolBench: evaluating AI agents in end-to-end investment banking workflows. In Advances in Neural Information Processing Systems, External Links: LinkCited by: 5th item.
- Lei et al. (2026)K. Lei, L. Zheng, X. Li, et al.Safeguarding LLM training at scale: online SDC detection and insights from 35 million GPU hours. In USENIX Symposium on Operating Systems Design and Implementation (OSDI), Cited by: §3.2.4.
- Lieret et al. (2026)K. Lieret, J. J. Ma, R. Kindi, Y. Wei, J. Ma, S. Sootla, P. Thakkar, C. B. Zhou, P. Yin, R. Hou, O. Press, and J. YangSWE-sweep: can agents autonomously find and fix bugs?. Note: PreprintExternal Links: LinkCited by: 1st item.
- Lin et al. (2025)J. Lin, Z. Jiang, Z. Song, S. Zhao, et al.Understanding stragglers in large model training using what-if analysis. In USENIX Symposium on Operating Systems Design and Implementation (OSDI), External Links: LinkCited by: §3.2.4.
- Liu et al. (2025)J. Liu, J. Su, X. Yao, Z. Jiang, G. Lai, Y. Du, Y. Qin, W. Xu, E. Lu, J. Yan, et al.Muon is scalable for LLM training. arXiv preprint arXiv:2502.16982. Cited by: §2.3, §6.2.2, §6.3.3.
- LLM-Core Xiaomi (2026)LLM-Core XiaomiMiMo-V2-Flash technical report. arXiv preprint arXiv:2601.02780. Cited by: 3rd item, §6.2.1, §6.3.
- Loshchilov and Hutter (2019)I. Loshchilov and F. HutterDecoupled weight decay regularization. In International Conference on Learning Representations, Cited by: §2.3, §6.2.2.
- Lu et al. (2019)X. Lu, Y. Liu, D. Jia, H. Xue, J. He, Z. Zhang, Z. Liu, H. Yang, B. Li, and K. WangLAC: lattice-based cryptosystems. Note: Submission to the NIST Post-Quantum Cryptography Standardization Process, Round 2External Links: LinkCited by: 2nd item.
- Ma et al. (2025)J. J. Ma, H. Pei, L. Lausen, and G. KarypisUnderstanding silent data corruption in LLM training. In Proceedings of the Annual Meeting of the Association for Computational Linguistics (ACL), External Links: LinkCited by: §3.2.4.
- Ma et al. (2026)W. Ma, J. Wei, L. Zhao, H. Zhang, B. Xiao, L. Li, Q. Yang, B. Gao, Y. Wang, R. Li, et al.MOPD: multi-teacher on-policy distillation for capability integration in LLM post-training. arXiv preprint arXiv:2606.30406. Cited by: §1, 3rd item, §6.2.1, §6.3.
- Mang et al. (2026)Q. Mang, W. Chai, R. He, D. Li, Z. Zheng, Y. He, X. Zhou, H. Wang, S. Ray, B. Peng, et al.FrontierCS 2: a benchmark for computer science R&D. arXiv preprint arXiv:2610.29932. External Links: LinkCited by: 2nd item.
- Meituan LongCat Team (2025)Meituan LongCat TeamLongCat-Flash-Omni technical report. arXiv preprint arXiv:2511.00279. External Links: 2511.00279, LinkCited by: §3.2.
- Merrill et al. (2026)M. Merrill, A. Shaw, N. Carlini, B. Li, H. Raj, I. Bercovich, L. Shi, J. Shin, T. Walshe, E. K. Buchanan, et al.Terminal-Bench: benchmarking agents on hard, realistic tasks in command line interfaces. In International Conference on Learning Representations, Cited by: 1st item.
- Micikevicius et al. (2017)P. Micikevicius, S. Narang, J. Alben, G. Diamos, E. Elsen, D. Garcia, B. Ginsburg, M. Houston, O. Kuchaiev, G. Venkatesh, et al.Mixed precision training. arXiv preprint arXiv:1710.03740. Cited by: §6.2.2.
- MiniMax (2025)MiniMaxMiniMax-M1: scaling test-time compute efficiently with lightning attention. arXiv preprint arXiv:2506.13585. Cited by: 2nd item, §6.2.2, §6.3.1.
- Mohan et al. (2021)J. Mohan, A. Phanishayee, and V. ChidambaramCheckFreq: frequent, fine-grained DNN checkpointing. In USENIX Conference on File and Storage Technologies (FAST), Cited by: §3.2.4.
- Nesterov (1983)Y. NesterovA method for unconstrained convex minimization problem with the rate of convergence O⁡(1/k2)O(1/k^{2}). Doklady Akademii Nauk SSSR269 (3), pp. 543. Cited by: §6.3.3.
- OpenAI (2026a)OpenAICodex CLI. Note: Software, version 0.153.4External Links: LinkCited by: §5.1, 2nd item.
- OpenAI (2026b)OpenAIGPT-6 Astra system card. System CardOpenAI. External Links: LinkCited by: §1.
- OpenAI (2026c)OpenAIPerplexity and intelligence. Research reportOpenAI. External Links: LinkCited by: §1.
- OpenCode (2026)OpenCodeOpenCode. Note: Software, version 1.18.32External Links: LinkCited by: §5.1, 2nd item, §6.2.3.
- OpenStreetMap contributors (n.d.)OpenStreetMap contributorsOpenStreetMap geographic data. Note: Open Data Commons Open Database LicenseExternal Links: LinkCited by: Figure 31.
- Ouyang et al. (2022)L. Ouyang, J. Wu, X. Jiang, D. Almeida, C. Wainwright, P. Mishkin, C. Zhang, S. Agarwal, K. Slama, A. Ray, et al.Training language models to follow instructions with human feedback. Advances in Neural Information Processing Systems35, pp. 27730–27744. Cited by: §5.2.
- Pan et al. (2024)J. Pan, X. Wang, G. Neubig, N. Jaitly, H. Ji, A. Suhr, and Y. ZhangTraining software engineering agents and verifiers with SWE-Gym. arXiv preprint arXiv:2412.21139. Cited by: §6.1.3.
- Penazzi and Montes (2019)D. Penazzi and M. MontesShamash (and Shamashash) (version 1). Note: Submission to the NIST Lightweight Cryptography Standardization Process, Round 1External Links: LinkCited by: 2nd item.
- Peng et al. (2024)B. Peng, J. Quesnelle, H. Fan, and E. ShippoleYaRN: efficient context window extension of large language models. In The Twelfth International Conference on Learning Representations, Cited by: §2.4.4.
- Plantard et al. (2017)T. Plantard, A. Sipasseuth, C. Dumondelle, and W. SusiloDRS: diagonal dominant reduction for lattice-based signature. Note: Submission to the NIST Post-Quantum Cryptography Standardization Process, Round 1External Links: LinkCited by: 2nd item.
- Posselt (1888)E. A. PosseltThe Jacquard machine analyzed and explained. Pennsylvania Museum and School of Industrial Art, Philadelphia. External Links: LinkCited by: §6.6.1.
- PyTorch (2026)PyTorchFlight recorder for debugging stuck jobs. External Links: LinkCited by: 2nd item.
- Qi et al. (2026)H. Qi, M. Liu, J. Liu, J. Ding, Q. Zeng, W. Zhang, Y. Xiao, Y. Wu, B. Zhao, J. Huang, S. Huang, Z. Jin, E. Cheung, M. Diab, and W. XuanNL2Repo-Pro: benchmarking multilingual production-scale library development feature by feature. arXiv preprint arXiv:2611.38050. External Links: LinkCited by: 1st item.
- Qi et al. (2024)P. Qi, X. Wan, G. Huang, and M. LinZero bubble pipeline parallelism. In International Conference on Learning Representations, External Links: LinkCited by: §3.2.1.
- Qiu et al. (2026)Z. Qiu, Z. Wang, X. Li, Y. Li, Y. Xu, Y. Wang, H. Zhang, R. Men, et al.On the design of Qwen3.8-Next architecture: evaluation, efficiency, and training stability. arXiv preprint arXiv:2608.30320. Cited by: §2.1, §3.1.
- Rank et al. (2026)B. Rank, H. Bhatnagar, A. Prabhu, S. Eisenberg, K. Nguyen, M. Bethge, and M. AndriushchenkoPostTrainBench: can LLM agents automate LLM post-training?. arXiv preprint arXiv:2603.08640. External Links: LinkCited by: 2nd item.
- researchBoost-Agent Team (2026)researchBoost-Agent TeamRSI-Infra Bench preview. Note: AI4AI ResearchBoostExternal Links: LinkCited by: 2nd item.
- Saarinen (2026)M. O. SaarinenTwo-anchor holdout/hermite: solving the TII-254 McEliece key recovery challenge. Note: Cryptology ePrint Archive, Paper 2026/1986External Links: LinkCited by: 3rd item.
- Salpekar et al. (2026)O. Salpekar, R. Varma, K. Yu, et al.Training LLMs with fault tolerant HSDP on 100,000 GPUs. arXiv preprint arXiv:2602.00277. External Links: LinkCited by: §3.2.4.
- Shao et al. (2024)Z. Shao, P. Wang, Q. Zhu, R. Xu, J. Song, X. Bi, H. Zhang, M. Zhang, Y. Li, Y. Wu, et al.DeepSeekMath: pushing the limits of mathematical reasoning in open language models. arXiv preprint arXiv:2402.03300. Cited by: §6.2.3.
- Shazeer (2019)N. ShazeerFast transformer decoding: one write-head is all you need. arXiv preprint arXiv:1911.02150. External Links: 1911.02150, LinkCited by: §2.1.
- Shepard and Salimans (2026)D. Shepard and R. SalimansAutomationBench. arXiv preprint arXiv:2604.18934. Cited by: §6.2.5, §6.3.4.
- StepFun Team (2025)StepFun TeamStep-3 is large yet affordable: model-system co-design for cost-effective decoding. arXiv preprint arXiv:2507.19427. External Links: LinkCited by: §3.3.3.
- Su et al. (2023)J. Su, Y. Lu, S. Pan, A. Murtadha, B. Wen, and Y. LiuRoFormer: enhanced transformer with rotary position embedding. arXiv preprint arXiv:2104.09864. External Links: 2104.09864, LinkCited by: §2.1, §2.4.4.
- Su (2025)J. SuTransformer upgrade path: 19. rotary position embedding of the second kind. Note: Scientific Spaces (Blog post, in Chinese)External Links: LinkCited by: §2.1.
- Tao and Huang (2025)Z. Tao and Y. HuangMagiAttention: a distributed attention towards linear scalability for ultra-long context, heterogeneous mask training. Note: SandAIExternal Links: LinkCited by: §3.2.3.
- Technology Innovation Institute (2023)Technology Innovation InstituteThe TII McEliece challenges. Note: Public cryptographic challengeAccessed December 1, 2026External Links: LinkCited by: 3rd item.
- Tencent (2026)TencentWorkBuddy: AI agent for everyday office work. Note: SoftwareExternal Links: LinkCited by: §5.1.
- Terminal-Bench-Science Team (2026)Terminal-Bench-Science TeamTerminal-Bench-Science: evaluating AI agents on research workflows across scientific domains. Note: ZenodoExternal Links: Document, LinkCited by: 2nd item.
- The Engineering Blog (2020)The Engineering BlogBogie of a railway locomotive: design principle, wheelsets, suspension system & drive system. External Links: LinkCited by: §6.6.1.
- Tillet et al. (2019)P. Tillet, H. T. Kung, and D. CoxTriton: an intermediate language and compiler for tiled neural network computations. In Proceedings of the ACM SIGPLAN International Workshop on Machine Learning and Programming Languages (MAPL), Cited by: §3.2.4.
- Tokareva (2014)N. N. TokarevaOn decomposition of a Boolean function into sum of bent functions. Siberian Electronic Mathematical Reports11, pp. 745–751. External Links: LinkCited by: 3rd item.
- Tokareva (2016)N. N. TokarevaOn the set of derivatives of a Boolean bent function. Prikladnaya Diskretnaya Matematika. Supplement, pp. 35. Note: No. 9. In RussianExternal Links: Document, LinkCited by: 3rd item.
- Tran et al. (2026)H. Tran, L. Nashold, R. Krishnan, A. Bigeard, and A. GuVibe Code Bench: evaluating AI models on end-to-end web application development. In ACM Conference on AI and Agentic Systems (ACM CAIS ’26), External Links: Document, LinkCited by: 1st item.
- Vals AI (2026a)Vals AIExcel Modeling Benchmark (EMB). Note: Vals AIExternal Links: LinkCited by: 5th item.
- Vals AI (2026b)Vals AITax Agent Bench: evaluating agents on US corporate tax research. Note: Vals AIExternal Links: LinkCited by: 5th item.
- Wan et al. (2025a)B. Wan, M. Han, Y. Sheng, et al.ByteCheckpoint: a unified checkpointing system for large foundation model development. In USENIX Symposium on Networked Systems Design and Implementation (NSDI), External Links: LinkCited by: §3.2.4.
- Wan et al. (2025b)B. Wan, G. Liu, Z. Song, et al.Robust LLM training infrastructure at ByteDance. In Proceedings of the ACM Symposium on Operating Systems Principles (SOSP), External Links: LinkCited by: §3.2.4, §3.2.4.
- Wang et al. (2026)J. Wang, W. Zhang, W. Shi, Y. Li, and J. ChengTCOD: exploring temporal curriculum in on-policy distillation for multi-turn autonomous agents. arXiv preprint arXiv:2604.24005. Cited by: §6.3.4.
- Wang et al. (2024)L. Wang, H. Gao, C. Zhao, X. Sun, and D. DaiAuxiliary-loss-free load balancing strategy for Mixture-of-Experts. arXiv preprint arXiv:2408.15664. External Links: 2408.15664, LinkCited by: §2.4.1.
- Wang et al. (2023)Z. Wang, Z. Jia, S. Zheng, et al.GEMINI: fast failure recovery in distributed training with in-memory checkpoints. In Proceedings of the ACM Symposium on Operating Systems Principles (SOSP), Cited by: §3.2.4.
- Wei et al. (2026)X. Wei, C. Jin, T. Dai, et al.UltraEP: unleash MoE training and inference on rack-scale nodes with near-optimal load balancing. arXiv preprint arXiv:2606.04101. External Links: LinkCited by: §3.2.1.
- Weis (2026)S. A. WeisImproving GIJS key recovery for classic McEliece. Note: Cryptology ePrint Archive, Paper 2026/1984External Links: LinkCited by: 3rd item.
- Wu et al. (2025)T. Wu, W. Wang, Y. Yu, et al.GREYHOUND: hunting fail-slows in hybrid-parallel training at scale. In USENIX Annual Technical Conference (USENIX ATC), Cited by: 1st item, §3.2.4.
- Xie et al. (2024)T. Xie, D. Zhang, J. Chen, X. Li, S. Zhao, R. Cao, T. J. Hua, Z. Cheng, D. Shin, F. Lei, et al.OSWorld: benchmarking multimodal agents for open-ended tasks in real computer environments. Advances in Neural Information Processing Systems37, pp. 52040–52094. Cited by: §6.2.5.
- Xiong et al. (2024)Y. Xiong, Y. Jiang, Z. Yang, et al.SuperBench: improving cloud AI infrastructure reliability with proactive validation. In USENIX Annual Technical Conference (USENIX ATC), External Links: LinkCited by: 1st item.
- Yamada et al. (2017)A. Yamada, E. Eaton, K. Kalach, P. Lafrance, and A. ParentQC-MDPC KEM. Note: Submission to the NIST Post-Quantum Cryptography Standardization Process, Round 1External Links: LinkCited by: 2nd item.
- Yang et al. (2025)A. Yang, A. Li, B. Yang, B. Zhang, B. Hui, B. Zheng, B. Yu, C. Gao, C. Huang, C. Lv, et al.Qwen3 technical report. arXiv preprint arXiv:2505.09388. Cited by: §5.2.
- Yang et al. (2024)J. Yang, C. Jimenez, A. Wettig, K. Lieret, S. Yao, K. Narasimhan, and O. PressSWE-agent: agent-computer interfaces enable automated software engineering. Advances in Neural Information Processing Systems37, pp. 50528–50652. Cited by: §6.1.3, §6.2.3.
- Yang et al. (2026)J. Yang, K. Lieret, J. Ma, P. Thakkar, D. Pedchenko, S. Sootla, E. McMilin, P. Yin, R. Hou, G. Synnaeve, et al.Programbench: can language models rebuild programs from scratch?. arXiv preprint arXiv:2605.03546. Cited by: 1st item, §6.2.5, §6.3.4.
- Yao et al. (2025)Z. Yao, P. Hu, C. Miao, et al.Holmes: localizing irregularities in LLM training with mega-scale GPU clusters. In USENIX Symposium on Networked Systems Design and Implementation (NSDI), Cited by: §3.2.4.
- Yu et al. (2022)J. Yu, Z. Wang, V. Vasudevan, L. Yeung, M. Seyedhosseini, and Y. WuCoCa: contrastive captioners are image-text foundation models. arXiv preprint arXiv:2205.01917. Cited by: §4.2.
- Yuan et al. (2026)M. Yuan, Z. Zhou, X. Xiong, W. Wu, J. Sun, J. Song, K. Cui, B. Wang, H. Wu, Y. Li, et al.OSWorld 2.0: benchmarking computer use agents on long-horizon real-world tasks. arXiv preprint arXiv:2606.29537. Cited by: 3rd item, §6.2.5.
- Zadouri et al. (2026)T. Zadouri, M. Hoehnerbach, J. Shah, T. Liu, V. Thakkar, and T. DaoFlashAttention-4: algorithm and kernel pipelining co-design for asymmetric hardware scaling. arXiv preprint arXiv:2603.05451. External Links: LinkCited by: §3.1.
- Zechner (2026)M. ZechnerPi coding agent. Note: Software, version 0.80.7External Links: LinkCited by: §5.1.
- Zhang et al. (2025)A. K. Zhang, N. Perry, R. Dulepet, J. Ji, C. Menders, J. Lin, E. Jones, G. Hussein, S. Liu, D. Jasper, et al.Cybench: a framework for evaluating cybersecurity capabilities and risks of language models. In International Conference on Learning Representations, Cited by: §6.1.2.
- Zhang et al. (2026a)P. Zhang, M. Noto, W. Tan, C. Jiang, W. Lin, W. Zhou, and H. ZhangAttn-QAT: 4-bit attention with quantization-aware training. In Proceedings of the 43rd International Conference on Machine Learning, External Links: 2603.00040, LinkCited by: §2.4.2.
- Zhang et al. (2026b)Y. Zhang, O. O. Koyluoglu, T. Venkatesh, R. D. Martinez, V. Bhatia, A. Alidoust, and A. ParanjapeFrontierFinance: a challenging benchmark for measuring frontier intelligence of finance agents. arXiv preprint arXiv:2608.11683. External Links: LinkCited by: 5th item.
- Zhang et al. (2026c)Z. Zhang, O. Toomey, and T. JangRazavi-Bench: tracking AI progress in analog circuit reasoning. arXiv preprint arXiv:2611.20935. External Links: LinkCited by: 4th item.
- Zhao et al. (2025)C. Zhao, S. Zhou, L. Zhang, et al.DeepEP: an efficient expert-parallel communication library. External Links: LinkCited by: §3.2.1.
- Zhao et al. (2017)Y. Zhao, Z. Jin, B. Gong, and G. SuiKCL: a modular and systematic approach to key establishment and public-key encryption based on LWE and its variants. Note: Submission to the NIST Post-Quantum Cryptography Standardization Process, Round 1External Links: LinkCited by: 2nd item.
- Zhou et al. (2026)J. Zhou, L. Zeng, C. Chen, et al.ARGUS: production-scale tracing and performance diagnosis for over 10,000-GPU clusters. arXiv preprint arXiv:2606.20374. External Links: LinkCited by: 3rd item.
- Zhu et al. (2025)R. Zhu, Z. Jiang, C. Jin, P. Wu, C. A. Stuardo, D. Wang, X. Zhang, H. Zhou, H. Wei, Y. Cheng, et al.MegaScale-Infer: serving mixture-of-experts at scale with disaggregated expert parallelism. arXiv preprint arXiv:2504.02263. External Links: LinkCited by: §3.3.3.

## Appendix

### A Contributors

The contributors to the report are listed in alphabetical order as follows:

> **译**：报告的贡献者按姓名字母顺序排列如下：

Alan Shen, An Chen, Aonian Li, Baichuan Zhou, Bangwei Gong, Ben Yu, Binyan Xu, Binyang Jiang, Bohan Zhang, Boji Shan, Canyu Cai, Changhao Li, Changqing Yu, Chao Han, Chenchu Zhou, Cheng Wang, Cheng Zhong, Cheng Zhu, Chenghao An, Chengjun Xiao, Chengyi Yang, Chenhao Zhang, Chenxi Wang, Chenyang Zhang, Chenyu Fang, Chi Zhang, Chi Zhou, Chuan Lin, Chunfu Zhou, Chunhao Zhang, Chunhui Du, Chunyu Zhao, Congchao Guo, Da Chen, Deming Ding, Dianjun Sun, Didi Zhu, Dingyan Zhang, Dongxu Yang, Dongyu Zhang, Fanchen Meng, Fangqi Zhou, Fei Yu, Feilong Tang, Feng Ge, Gaofeng Liu, Gengcan Chen, Gengxin Li, Guancheng Li, Guangzhe Zhang, Guanle Wang, Guodong Zheng, Hai Cheng, Haichao Zhu, Haimo Zhang, Haitao Chen, Han Ding, Han Ke, Han Wu, Hanbo Song, Hang Shu, Hanglong Lv, Hao Jiang, Hao Zhang, Haohai Sun, Haojie Tang, Haonan Lu, Haotian Zhang, Haoyu Sun, Haoyu Tang, Haoyu Wang, Haoze Wu, Hezijian Xiao, Hongbin Zhang, Hongji Wu, Houle Yang, Huiyang Li, Jiachen Yu, Jiahao Zhao, Jiahao Zheng, Jialong Li, Jian Zhang, Jianhang Cao, Jianhui Li, Jianlong Yue, Jiaqi Huang, Jiaqi Wang, Jiaqi Zhuang, Jiarong Zhao, Jiarui Song, Jiawei Wang, Jiayao Li, Jiayi Liu, Jiayuan Song, Jiayuan Xin, Jichuan Zhang, Jie Wang, Jihao Gu, Jin Zhang, Jin Zhu, Jing Mai, Jingbo Chen, Jingkai Zhou, Jingtao Wu, Jingxian Chen, Jingxin Li, Jingxuan Hou, Jingyang Li, Jingze Zhuang, Jinkai Hu, Jinyao Guo, Jitao Liu, Jize Guo, Jun Tao, Jun Zhang, Jun Zhu, Junbin Ruan, Junhao Xu, Junjie Huang, Junjie Sheng, Junjie Yan, Junlong Ke, Junxi Qian, Junyuan Zhang, Kaicheng Shi, Kaixin Wang, Kaiyan Chang, Kang Xu, Ke Yang, Kecheng Xiao, Kewei Li, Keyu Duan, Kun Wang, Lang Liu, Le Han, Lei Wang, Leon Yang, Leyi Pan, Lianfei Yu, Liang Qing, Lidong Wang, Lili Tang, Lin Li, Lin Yang, Lingyu Yang, Linxuan Li, Lisheng Huang, Liyuan Zhang, Long Liao, Lu Chen, Lu Zhang, Lunbin Zeng, Mengxin Liu, Ming Li, Ming Xu, Ming Zhong, Mingliang Tao, Minlong Zhou, Mo Gu, Nan Hu, Ningxin Chen, Peilin Zhu, Peipei Sun, Peiyin Zhu, Peng Gao, Peng Lai, Peng Yu, Pengfei Jiang, Pengfei Li, Pengfei Tian, Penglin Li, Pengyu Zhao, Qiantong Tang, Qidi Xu, Qihua Han, Qijian Tian, Qin Wang, Qingchuan Li, Qingxin Ran, Qingyang Liu, Qingyao Li, Qingyu Yin, Qingyuan Tian, Quan Chen, Quanliang Chen, Qunhong Zeng, Rong Tian, Rui Dong, Rui Gao, Ruichen Shao, Ruifeng Li, Ruijie Miao, Ruilin Hu, Ruitao Leng, Ruiwen Zhou, Ruize Zhang, Rungeng Qiu, Runyu He, Runzhe Zhan, Shanqi Liu, Shaobo Wang, Shaopu Song, Shengdi Zhou, Shidong Yang, Shijie Xie, Shiqi Zhou, Shuai Liu, Shun Yao, Shuwen Li, Sichen Li, Sicheng Pan, Simin Xiong, Siqian Fu, Siyu Chen, Songlin Wu, Songquan Zhu, Taiyuan Yang, Tao He, Tao Li, Tao Zhu, Taozhu Zhou, Tian Xie, Tiancheng Qin, Tianrun Liang, Tianrun Zhang, Tianshuo Han, Tianyi Li, Tianyi Xu, Tianyu Wang, Tiehu Peng, Tong Chen, Vito Zhang, Wei Li, Wei Liu, Wei Xiong, Weiduan Sang, Weiming Xie, Weiqi Xu, Weitao Li, Weiwei Chen, Weixiang Chen, Weiyu Cheng, Weiyuan Xu, Wenhui Gu, Wenming Ding, Wenqiang Peng, Xi Su, Xiancai Chen, Xiang An, Xiangjun Song, Xiangxin Meng, Xiangyuan Wang, Xianzhen Luo, Xiao Deng, Xiaobo Li, Xiaodong Han, Xiaolong Li, Xiaoxu He, Xiaoyu He, Xiaoyu Tan, Xihao Song, Xincheng Wen, Xingjian Wu, Xingyi Han, Xinhao Song, Xinjie Zhang, Xinyu Guan, Xirui Nie, Xiule Lin, Xu Min, Xuan Lu, Xuan Ouyang, Xue Zhang, Xuesen Cai, Xuhang Chen, Xun Zou, Xunhao Lai, Xutong Li, Yan Gong, Yan Ying, Yan Zhang, Yang Wang, Yang Xiang, Yang Xu, Yang Zhang, Yansi Li, Yansong Feng, Yanxi Wu, Yao Yao, Ye Shi, Ye Tang, Yichen Wang, Yicheng Chen, Yicun Yang, Yifang Qin, Yige Lou, Yiheng Cao, Yikuan Tuo, Yilun Jin, Yingjie Zhu, Yiwei Yin, Yiwen Huang, Yixuan Diao, Yizheng Zhu, Yonghong Duan, Yongshuo Huang, Yu Gao, Yu Wang, Yuan Li, Yuanxiang Ying, Yuanzhe Shen, Yudong Pan, Yufan Feng, Yufeng Yang, Yuhao Li, Yuhuan Liu, Yulin Hu, Yulong Ao, Yunan Huang, Yunji Li, Yuntao Wen, Yunyi Huang, Yunze Wu, Yusen Zhang, Yushen Lin, Yusu Hong, Yutao Xie, Yuwen Liao, Yuxiang Tang, Yuxin Chen, Yuxin Zhang, Yuxuan Chen, Yuxuan Sun, Yuze Wenren, Zaiyuan Wu, Zehao Li, Zejian Luo, Zekun Li, Zeliang Chu, Zerui Chen, Zetao Liang, Zeyu Gu, Zezhou Wang, Zhaibin Cui, Zhaohui Wang, Zhaohui Zhong, Zhaowu Pan, Zhaoxuan Liu, Zhen Gao, Zheng Huang, Zheng Pan, Zhengbo Jiao, Zhengmao Zhu, Zhengting Wu, Zhengyuan Peng, Zhenhua Fan, Zhenjie Hong, Zhennan Shen, Zhenzhen Wang, Zhi Shi, Zhi Zhang, Zhichao Xu, Zhihang Lin, Zhihao Liang, Zhihao Luo, Zhikai Lei, Zhilin Wang, Zhishuai Zhang, Zhitao He, Zhiwang Shi, Zhiwei He, Zhixuan Li, Zhiyi Wan, Zhiyuan Liu, Zhongyuan Li, Zichen Wen, Zihang Ma, Zijia Wu, Zijian Zhou, Zijun Sun, Zishan Huang, Zixuan Wang, Ziyao Ren, Zuhao Zhang

> **译**：Alan Shen, An Chen, Aonian Li, Baichuan Zhou, Bangwei Gong, Ben Yu, Binyan Xu, Binyang Jiang, Bohan Zhang, Boji Shan, Canyu Cai, Changhao Li, Changqing Yu, Chao Han, Chenchu Zhou, Cheng Wang, Cheng Zhong, Cheng Zhu, Chenghao An, Chengjun Xiao, Chengyi Yang, Chenhao Zhang, Chenxi Wang, Chenyang Zhang, Chenyu Fang, Chi Zhang, Chi Zhou, Chuan Lin, Chunfu Zhou, Chunhao Zhang, Chunhui Du, Chunyu Zhao, Congchao Guo, Da Chen, Deming Ding, Dianjun Sun, Didi Zhu, Dingyan Zhang, Dongxu Yang, Dongyu Zhang, Fanchen Meng, Fangqi Zhou, Fei Yu, Feilong Tang, Feng Ge, Gaofeng Liu, Gengcan Chen, Gengxin Li, Guancheng Li, Guangzhe Zhang, Guanle Wang, Guodong Zheng, Hai Cheng, Haichao Zhu, Haimo Zhang, Haitao Chen, Han Ding, Han Ke, Han Wu, Hanbo Song, Hang Shu, Hanglong Lv, Hao Jiang, Hao Zhang, Haohai Sun, Haojie Tang, Haonan Lu, Haotian Zhang, Haoyu Sun, Haoyu Tang, Haoyu Wang, Haoze Wu, Hezijian Xiao, Hongbin Zhang, Hongji Wu, Houle Yang, Huiyang Li, Jiachen Yu, Jiahao Zhao, Jiahao Zheng, Jialong Li, Jian Zhang, Jianhang Cao, Jianhui Li, Jianlong Yue, Jiaqi Huang, Jiaqi Wang, Jiaqi Zhuang, Jiarong Zhao, Jiarui Song, Jiawei Wang, Jiayao Li, Jiayi Liu, Jiayuan Song, Jiayuan Xin, Jichuan Zhang, Jie Wang, Jihao Gu, Jin Zhang, Jin Zhu, Jing Mai, Jingbo Chen, Jingkai Zhou, Jingtao Wu, Jingxian Chen, Jingxin Li, Jingxuan Hou, Jingyang Li, Jingze Zhuang, Jinkai Hu, Jinyao Guo, Jitao Liu, Jize Guo, Jun Tao, Jun Zhang, Jun Zhu, Junbin Ruan, Junhao Xu, Junjie Huang, Junjie Sheng, Junjie Yan, Junlong Ke, Junxi Qian, Junyuan Zhang, Kaicheng Shi, Kaixin Wang, Kaiyan Chang, Kang Xu, Ke Yang, Kecheng Xiao, Kewei Li, Keyu Duan, Kun Wang, Lang Liu, Le Han, Lei Wang, Leon Yang, Leyi Pan, Lianfei Yu, Liang Qing, Lidong Wang, Lili Tang, Lin Li, Lin Yang, Lingyu Yang, Linxuan Li, Lisheng Huang, Liyuan Zhang, Long Liao, Lu Chen, Lu Zhang, Lunbin Zeng, Mengxin Liu, Ming Li, Ming Xu, Ming Zhong, Mingliang Tao, Minlong Zhou, Mo Gu, Nan Hu, Ningxin Chen, Peilin Zhu, Peipei Sun, Peiyin Zhu, Peng Gao, Peng Lai, Peng Yu, Pengfei Jiang, Pengfei Li, Pengfei Tian, Penglin Li, Pengyu Zhao, Qiantong Tang, Qidi Xu, Qihua Han, Qijian Tian, Qin Wang, Qingchuan Li, Qingxin Ran, Qingyang Liu, Qingyao Li, Qingyu Yin, Qingyuan Tian, Quan Chen, Quanliang Chen, Qunhong Zeng, Rong Tian, Rui Dong, Rui Gao, Ruichen Shao, Ruifeng Li, Ruijie Miao, Ruilin Hu, Ruitao Leng, Ruiwen Zhou, Ruize Zhang, Rungeng Qiu, Runyu He, Runzhe Zhan, Shanqi Liu, Shaobo Wang, Shaopu Song, Shengdi Zhou, Shidong Yang, Shijie Xie, Shiqi Zhou, Shuai Liu, Shun Yao, Shuwen Li, Sichen Li, Sicheng Pan, Simin Xiong, Siqian Fu, Siyu Chen, Songlin Wu, Songquan Zhu, Taiyuan Yang, Tao He, Tao Li, Tao Zhu, Taozhu Zhou, Tian Xie, Tiancheng Qin, Tianrun Liang, Tianrun Zhang, Tianshuo Han, Tianyi Li, Tianyi Xu, Tianyu Wang, Tiehu Peng, Tong Chen, Vito Zhang, Wei Li, Wei Liu, Wei Xiong, Weiduan Sang, Weiming Xie, Weiqi Xu, Weitao Li, Weiwei Chen, Weixiang Chen, Weiyu Cheng, Weiyuan Xu, Wenhui Gu, Wenming Ding, Wenqiang Peng, Xi Su, Xiancai Chen, Xiang An, Xiangjun Song, Xiangxin Meng, Xiangyuan Wang, Xianzhen Luo, Xiao Deng, Xiaobo Li, Xiaodong Han, Xiaolong Li, Xiaoxu He, Xiaoyu He, Xiaoyu Tan, Xihao Song, Xincheng Wen, Xingjian Wu, Xingyi Han, Xinhao Song, Xinjie Zhang, Xinyu Guan, Xirui Nie, Xiule Lin, Xu Min, Xuan Lu, Xuan Ouyang, Xue Zhang, Xuesen Cai, Xuhang Chen, Xun Zou, Xunhao Lai, Xutong Li, Yan Gong, Yan Ying, Yan Zhang, Yang Wang, Yang Xiang, Yang Xu, Yang Zhang, Yansi Li, Yansong Feng, Yanxi Wu, Yao Yao, Ye Shi, Ye Tang, Yichen Wang, Yicheng Chen, Yicun Yang, Yifang Qin, Yige Lou, Yiheng Cao, Yikuan Tuo, Yilun Jin, Yingjie Zhu, Yiwei Yin, Yiwen Huang, Yixuan Diao, Yizheng Zhu, Yonghong Duan, Yongshuo Huang, Yu Gao, Yu Wang, Yuan Li, Yuanxiang Ying, Yuanzhe Shen, Yudong Pan, Yufan Feng, Yufeng Yang, Yuhao Li, Yuhuan Liu, Yulin Hu, Yulong Ao, Yunan Huang, Yunji Li, Yuntao Wen, Yunyi Huang, Yunze Wu, Yusen Zhang, Yushen Lin, Yusu Hong, Yutao Xie, Yuwen Liao, Yuxiang Tang, Yuxin Chen, Yuxin Zhang, Yuxuan Chen, Yuxuan Sun, Yuze Wenren, Zaiyuan Wu, Zehao Li, Zejian Luo, Zekun Li, Zeliang Chu, Zerui Chen, Zetao Liang, Zeyu Gu, Zezhou Wang, Zhaibin Cui, Zhaohui Wang, Zhaohui Zhong, Zhaowu Pan, Zhaoxuan Liu, Zhen Gao, Zheng Huang, Zheng Pan, Zhengbo Jiao, Zhengmao Zhu, Zhengting Wu, Zhengyuan Peng, Zhenhua Fan, Zhenjie Hong, Zhennan Shen, Zhenzhen Wang, Zhi Shi, Zhi Zhang, Zhichao Xu, Zhihang Lin, Zhihao Liang, Zhihao Luo, Zhikai Lei, Zhilin Wang, Zhishuai Zhang, Zhitao He, Zhiwang Shi, Zhiwei He, Zhixuan Li, Zhiyi Wan, Zhiyuan Liu, Zhongyuan Li, Zichen Wen, Zihang Ma, Zijia Wu, Zijian Zhou, Zijun Sun, Zishan Huang, Zixuan Wang, Ziyao Ren, Zuhao Zhang

### B Evaluation Details

#### Agentic Coding

- •

FrontierCode-AA 2.0. Evaluated by Artificial Analysis using Stirrup (Artificial Analysis, 2026b). Source: https://artificialanalysis.ai/evaluations/frontiercode-2-0.

> **译**：FrontierCode-AA 2.0。由 Artificial Analysis 采用 Stirrup 进行评估（Artificial Analysis, 2026b）。来源：https://artificialanalysis.ai/evaluations/frontiercode-2-0。

- •

Terminal Bench 4.1. Competitor scores come from Artificial Analysis. Neon uses the AA / Antigravity CLI (Google Antigravity Team, 2026) result cited by Google; other competitors use AA / mini-swe-agent results. Source: https://artificialanalysis.ai/evaluations/terminalbench-4-1.

> **译**：Terminal Bench 4.1。竞争对手得分来自 Artificial Analysis。Neon 采用谷歌引用的 AA / Antigravity CLI（Google Antigravity Team, 2026）结果；其他竞争对手采用 AA / mini-swe-agent 结果。来源：https://artificialanalysis.ai/evaluations/terminalbench-4-1。

- •

SWE-Marathon v1.2. Scores from https://www.abundant.ai/.

> **译**：SWE-Marathon v1.2。得分来自 https://www.abundant.ai/。

- •

SWE-SWEEP. MiniMax-M4 and Kimi K3.1 Pro are evaluated internally using mini-swe-agent 2.4.5, with four runs per task, scored by bugs resolved. Other scores are sourced primarily from the Gemini 4 Neon model card, supplemented by the official leaderboard and paper: https://swesweep.com/.

> **译**：SWE-SWEEP。MiniMax-M4 与 Kimi K3.1 Pro 内部使用 mini-swe-agent 2.4.5 进行评估，每项任务运行四次，按解决的 bug 评分。其他得分主要源自 Gemini 4 Neon 模型卡，辅以官方排行榜和论文：https://swesweep.com/。

- •

Frontier SWE-v2. MiniMax-M4, Kimi K3.1 Pro, and DeepSeek-V4.1-Flash are evaluated internally. Other reported scores come from official traces. No official result is available for GPT-6.2 Sol.

> **译**：Frontier SWE-v2。MiniMax-M4、Kimi K3.1 Pro 和 DeepSeek-V4.1-Flash 均经过内部评估。其他报告的得分来自官方轨迹。GPT-6.2 Sol 暂无官方结果。

- •

ProgramBench. MiniMax-M4 is evaluated internally using OpenCode v2.2.7. Other scores come from vendor technical blogs, or https://www.vals.ai/benchmarks/programbench when unavailable.

> **译**：ProgramBench。MiniMax-M4 内部使用 OpenCode v2.2.7 进行评估。其他得分来自厂商技术博客，或在不可用时参见 https://www.vals.ai/benchmarks/programbench。

- •

NL2Repo-Pro Bench. Scores from https://tokenwave.ai/.

> **译**：NL2Repo-Pro Bench。得分来自 https://tokenwave.ai/。

- •

Vibe Code Bench v1.1.1. Evaluated by https://www.vals.ai/ on a private test set.

> **译**：Vibe Code Bench v1.1.1。由 https://www.vals.ai/ 在私有测试集上进行评估。

- •

Code++ (Internal). Internally evaluated on 50 tasks with eight runs per task, reporting mean pass rate. Neon uses Antigravity CLI, GPT-6.2 Sol uses Codex, and all other models use Claude Code.

> **译**：Code++（内部）。在 50 个任务上进行内部评估，每项任务运行八次，报告平均通过率。Neon 采用 Antigravity CLI，GPT-6.2 Sol 采用 Codex，所有其他模型均采用 Claude Code。

- •

Code Arena (WebDev Overall). Source: https://arena.ai/leaderboard/code/webdev. MiniMax-M4 uses AutoEval; competitor scores are based on human votes. Scores as of December 3, 2026.

> **译**：Code Arena（WebDev 整体）。来源：https://arena.ai/leaderboard/code/webdev。MiniMax-M4 采用 AutoEval；竞争对手得分基于人工投票。得分截至 2026 年 12 月 3 日。

- •

DesignArena (HTML). Source: https://www.designarena.ai/leaderboard?board=code&section=overall. Scores are based on human preference votes, as of December 3, 2026.

> **译**：DesignArena（HTML）。来源：https://www.designarena.ai/leaderboard?board=code&section=overall。得分基于人工偏好投票，截至 2026 年 12 月 3 日。

#### Research & Systems Engineering

- •

PMPP-Hard. Internally evaluated using Claude Code v2.1.126 for all models, with one run per task.

> **译**：PMPP-Hard。所有模型内部统一使用 Claude Code v2.1.126 进行评估，每项任务运行一次。

- •

Terminal Bench Science. Competitor scores come from vendors or the official leaderboard, with AA used for DeepSeek 1017. Evaluation configurations vary by model. Leaderboard: https://www.terminal-bench-science.ai/.

> **译**：Terminal Bench Science。竞争对手得分来自厂商或官方排行榜，其中 DeepSeek 1017 采用 AA 结果。评估配置因模型而异。排行榜：https://www.terminal-bench-science.ai/。

- •

FrontierCS 2 (FCI). Evaluated using the official protocol at https://frontier-cs.org/#leaderboard.

> **译**：FrontierCS 2 (FCI)。使用官方协议评估，详见 https://frontier-cs.org/#leaderboard。

- •

FrontierRSI v1.1. Based on official evaluation results from https://frontier-rsi.org/#leaderboard.

> **译**：FrontierRSI v1.1。基于来自 https://frontier-rsi.org/#leaderboard 的官方评估结果。

- •

Posttrain Bench v1.2. MiniMax-M4 is evaluated internally under the official v1.2 configuration. Kimi and DeepSeek scores come from Moonshot’s official model page; other scores come from the official leaderboard. No official result is available for GPT-6.2 Sol.

> **译**：Posttrain Bench v1.2。MiniMax-M4 在官方 v1.2 配置下进行内部评估。Kimi 和 DeepSeek 得分来自 Moonshot 官方模型页面；其他得分来自官方排行榜。GPT-6.2 Sol 暂无官方结果。

- •

RSI-Infra Bench. Based on official evaluation results from https://ai4ai-for-anything.github.io.

> **译**：RSI-Infra Bench。基于来自 https://ai4ai-for-anything.github.io 的官方评估结果。

#### General Agent Capabilities

- •

Agent Arena. Source: https://arena.ai/leaderboard/agent. Reports the overall Agent Arena Index, as of December 3, 2026.

> **译**：Agent Arena。来源：https://arena.ai/leaderboard/agent。报告整体 Agent Arena 指数，截至 2026 年 12 月 3 日。

- •

Vals Index v2.2. Scores evaluated and provided by Vals.ai. Source: https://www.vals.ai/benchmarks/vals_index.

> **译**：Vals Index v2.2。由 Vals.ai 评估并提供的得分。来源：https://www.vals.ai/benchmarks/vals_index。

- •

GDPx v1.0 — Score. Scores evaluated and provided by SemiAnalysis. Source: https://gdpx.semianalysis.com/.

> **译**：GDPx v1.0 — 评分。由 SemiAnalysis 评估并提供评分。来源：https://gdpx.semianalysis.com/。

- •

OSWorld v2.1. MiniMax-M4 is evaluated internally on the Full Set using Claude Code and MiniMax’s Computer-Use MCP (Anthropic, 2024). Competitor scores come from K3.1 Pro’s technical report. Fable 5.2 uses Anthropic’s Offline Set result, which is not directly comparable with Full Set scores.

> **译**：OSWorld v2.1。MiniMax-M4 在 Full Set（完整集）上使用 Claude Code 与 MiniMax 的 Computer-Use MCP（Anthropic, 2024）进行内部评测。竞争对手得分来自 K3.1 Pro 的技术报告。Fable 5.2 使用了 Anthropic 的离线集（Offline Set）结果，该结果与完整集得分不具有直接可比性。

#### Circuit Engineering

- •

Analog Design Bench. MiniMax-M4 and Fable 5.2 are evaluated internally using Claude Code, with three and one runs per task, respectively. Other scores come from the official leaderboard.

> **译**：Analog Design Bench。MiniMax-M4 和 Fable 5.2 内部使用 Claude Code 进行评测，每个任务分别进行三次和一次运行。其他得分来自官方排行榜。

- •

Razavi-Bench. MiniMax-M4 is evaluated internally under the official protocol. Other reported competitor scores come from the official leaderboard at maximum reasoning effort.

> **译**：Razavi-Bench。MiniMax-M4 在官方协议下进行内部评测。其他报告的竞争对手得分来自处于最大推理强度下的官方排行榜。

Table 3: Coefficients of the 10-step Newton–Schulz schedule used in M4.

> **译**：表 3：M4 中使用的 10 步 Newton-Schulz 调度方案的系数。

 | Step kk | aka_{k} | bkb_{k} | ckc_{k}

 | 1 | 4.732508849 | -12.335020239 | 8.796253262

 | 2 | 4.471004450 | -7.504230597 | 3.612792015

 | 3 | 3.545602705 | -4.209203492 | 1.447531864

 | 4 | 3.640357367 | -4.583299393 | 1.733817117

 | 5 | 3.640357367 | -4.583299393 | 1.733817117

 | 6 | 3.640357367 | -4.583299393 | 1.733817117

 | 7 | 3.640357367 | -4.583299393 | 1.733817117

 | 8 | 3.087466682 | -3.887196433 | 1.470488208

 | 9 | 2.379997469 | -2.344821481 | 0.926746169

 | 10 | 2.000000000 | -1.500000000 | 0.500000000

#### Finance & Business

- •

Finance Agent v2. Scores evaluated and provided by Vals.ai.

> **译**：Finance Agent v2。评分由 Vals.ai 评估并提供。

- •

Vals Finance Index. Scores evaluated and provided by Vals.ai. Source: https://www.vals.ai/benchmarks/finance_index.

> **译**：Vals Finance Index。评分由 Vals.ai 评估并提供。来源：https://www.vals.ai/benchmarks/finance_index。

- •

Frontier Finance. Internally evaluated using a LangChain (Chase, 2022) reimplementation of Finance Agent v2, with three M3.1-Flash judging runs and majority voting.

> **译**：Frontier Finance。内部使用 Finance Agent v2 的 LangChain（Chase, 2022）重新实现版本进行评测，包含三次 M3.1-Flash 评判运行以及多数表决。

- •

Banker Tool Bench. Internally evaluated using OpenCode 1.17.18, with M3.1-Flash as the judge model.

> **译**：Banker Tool Bench。内部使用 OpenCode 1.17.18 进行评测，以 M3.1-Flash 作为裁判模型。

- •

EMB. Scores evaluated and provided by Vals.ai.

> **译**：EMB。评分由 Vals.ai 评估并提供。

- •

Tax Agent Bench. Scores evaluated and provided by Vals.ai.

> **译**：Tax Agent Bench。评分由 Vals.ai 评估并提供。

- •

YC-Bench (Net Worth, USD). Internally evaluated using the official harness, reporting the mean across seeds 1, 2, and 3, with the latest 20 conversation turns retained.

> **译**：YC-Bench（净资产，美元）。内部使用官方测试套件（harness）进行评测，报告随机种子 1、2 和 3 的平均值，并保留最近 20 轮对话。

### C Newton–Schulz Iterations

We use Newton–Schulz iterations to approximate the matrix sign function msign​(X)\texttt{msign}(X), where XX is scaled such that all of its singular values lie below 11. We orient XX so that the Gram matrix Xk​Xk⊤X_{k}X_{k}^{\top} is formed along its smaller dimension (transposing XX if it has more rows than columns, and transposing back afterward). Starting from X0=XX_{0}=X, each step k=1,…,10k=1,\ldots,10 takes the form

> **译**：我们使用 Newton-Schulz 迭代来近似矩阵符号函数 \(\texttt{msign}(X)\)，其中 \(X\) 经过缩放，使得其所有奇异值均低于 1。我们调整 \(X\) 的方向，使 Gram 矩阵 \(X_{k}X_{k}^{\top}\) 沿其较小的维度形成（若 \(X\) 的行数多于列数则进行转置，随后再转置回来）。从 \(X_{0}=X\) 开始，每一步 \(k=1,\ldots,10\) 的形式如下：

 |  | Xk=ak​Xk−1+bk​(Xk−1​Xk−1⊤)​Xk−1+ck​(Xk−1​Xk−1⊤)2​Xk−1,X_{k}=a_{k}X_{k-1}+b_{k}(X_{k-1}X_{k-1}^{\top})X_{k-1}+c_{k}(X_{k-1}X_{k-1}^{\top})^{2}X_{k-1}, |  | (37)

where the iteration-specific coefficients aka_{k}, bkb_{k}, and ckc_{k} are given in Table 3.

> **译**：其中迭代特定的系数 \(a_{k}\)、\(b_{k}\) 和 \(c_{k}\) 详见表 3。
