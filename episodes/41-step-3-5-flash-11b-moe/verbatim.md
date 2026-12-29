# Step 3.5 Flash: Open Frontier-Level Intelligence with 11B Active Parameters · 原文全文

> **来源说明**：源自官方 arXiv 技术报告 HTML 全文（https://arxiv.org/html/2602.10604）
>
> **阅读导航**：本页为 100% 完整原始文本（零删减，支持上方关键词检索跳转）。快速把握核心结论请切换 [[tab:digest|精华摘要]]，图文结构化精读请切换 [[tab:transcript|精编全文]]，人物与概念速查见 [[tab:glossary|人物与术语]]。

---

# Step 3.5 Flash: Open Frontier-Level Intelligence
with 11B Active Parameters

> **译**：具有 11B 激活参数

StepFun Team
 GitHub HuggingFace ModelBlogAbstract

> **译**：GitHub HuggingFace 模型博客摘要

We introduce Step 3.5 Flash, a sparse Mixture-of-Experts (MoE) model that bridges the gap between frontier-level agentic intelligence and computational efficiency. We focus on what matters most when building agents: reasoning that’s sharp, and execution that’s fast and reliable. Reflecting these priorities, Step 3.5 Flash pairs a 196B-parameter foundation for high-fidelity modeling with 11B active parameters for efficient inference, optimized by interleaved 3:1 Sliding Window/Full Attention and Multi-Token Prediction (MTP-3) to minimize the latency and cost of multi-round agentic interactions. Toward frontier-level intelligence, we design a scalable RL framework that integrates verifiable signals and preference feedback while maintaining stability during large-scale off-policy training to drive consistent self-improvement across mathematics, code, and tool use. Step 3.5 Flash demonstrates strong intelligence across agent, coding, and math tasks, achieving 85.4% on IMO-AnswerBench and 86.4% on LiveCodeBench-v6 (2024.08–2025.05), 88.2% on τ2\tau^{2}-Bench, 69.0% on BrowseComp (w. Context Manage), and 51.0% on Terminal-Bench 2.0 —performance on par with frontier models such as GPT-5.2 xHigh and Gemini 3.0 Pro. By redefining the efficiency frontier, Step 3.5 Flash provides a high-density foundation for deploying sophisticated agents in real-world industrial environments.

> **译**：我们推出了 Step 3.5 Flash，这是一种稀疏混合专家（MoE）模型，填补了前沿级智能体（Agent）智能与计算效率之间的空白。我们在构建智能体时专注于最核心的要素：敏锐的推理能力，以及快速且可靠的执行能力。为了体现这些优先事项，Step 3.5 Flash 将用于高保真建模的 196B 参数基础架构与用于高效推理的 11B 激活参数相结合，并通过交错的 3:1 滑动窗口/全注意力机制以及多Token预测（MTP-3）进行优化，以最大限度地降低多轮智能体交互的延迟和成本。为了迈向前沿级智能，我们设计了一个可扩展的强化学习（RL）框架，该框架集成了可验证信号和偏好反馈，同时在大规模离线策略（off-policy）训练期间保持稳定性，从而推动数学、代码和工具使用等方面的持续自我提升。Step 3.5 Flash 在智能体、代码和数学任务中展现出强大的智能，在 IMO-AnswerBench 上达到 85.4%，在 LiveCodeBench-v6（2024.08–2025.05）上达到 86.4%，在 \(\tau^{2}\)-Bench 上达到 88.2%，在 BrowseComp（带上下文管理）上达到 69.0%，在 Terminal-Bench 2.0 上达到 51.0%——其性能与 GPT-5.2 xHigh 和 Gemini 3.0 Pro 等前沿模型不相上下。通过重新定义效率边界，Step 3.5 Flash 为在真实工业环境中部署复杂智能体提供了高密度基础。

Figure 1: Step 3.5 Flash achieves frontier-level intelligence with only 11B active parameters (196B MoE), comparable to leading closed and open-source models.

> **译**：图 1：Step 3.5 Flash 仅凭 11B 激活参数（196B MoE）即可实现前沿级智能，性能可媲美领先的闭源与开源模型。

## 1 Introduction

While open-source large language models (LLMs) [1, 2, 3, 4, 5, 6] have rapidly narrowed the performance gap with closed-source frontier systems [7, 8, 9] across verifiable tasks [10, 11, 12], new challenges emerge as agentic systems gain prominence. In particular, open-source models still trail closed-source frontiers in complex reasoning. Furthermore, critical efficiency bottlenecks hinder their application in long-context agentic tasks [13, 14, 15, 16, 17, 18, 19, 20, 21], let alone deployment in edge or resource-constrained settings.

> **译**：尽管开源大语言模型（LLM）[1, 2, 3, 4, 5, 6] 在可验证任务 [10, 11, 12] 上迅速缩小了与闭源前沿系统 [7, 8, 9] 之间的性能差距，但随着智能体系统日益受到重视，新的挑战也随之浮现。特别是，开源模型在复杂推理方面仍落后于闭源前沿系统。此外，严峻的效率瓶颈阻碍了它们在长上下文智能体任务 [13, 14, 15, 16, 17, 18, 19, 20, 21] 中的应用，更不用说在边缘设备或资源受限环境中的部署了。

In designing the architecture of Step 3.5 Flash, we focus on two core aspects: efficiency and capacity. We adopt a sparse Mixture-of-Experts (MoE) [22, 23, 24, 25, 26] architecture with 196B total parameters and only 11B activated per token, together with a 3:1 ratio of sliding-window attention (SWA) [27] to full attention and multi-token prediction (MTP-3) [28, 29, 30, 3] to reduce long-context latency. To improve capacity under hybrid attention with minimal overhead, we increase the number of query heads in sliding-window attention (SWA) layers from 64 to 96 and use head-wise gated attention [31]. This design enables large-scale online deployment, sustaining ∼\sim170 tokens/s on Hopper GPUs during the first week on OpenRouter 111 https://openrouter.ai.

> **译**：在设计 Step 3.5 Flash 的架构时，我们专注于两个核心方面：效率与容量。我们采用了稀疏混合专家（MoE）[22, 23, 24, 25, 26] 架构，总参数量为 196B，每 Token 仅激活 11B，并结合了 3:1 比例的滑动窗口注意力（SWA）[27] 与全注意力机制以及多Token预测（MTP-3）[28, 29, 30, 3] 来降低长上下文延迟。为了在混合注意力机制下以极小的开销提升容量，我们将滑动窗口注意力（SWA）层中的查询头（query heads）数量从 64 个增加到 96 个，并采用了逐头门控注意力（head-wise gated attention）[31]。这一设计支持大规模线上部署，在 OpenRouter（https://openrouter.ai）上线的首周内，在 Hopper GPU 上持续实现了约 170 tokens/s 的吞吐量。

On the pretraining side, we treat stability as a first-class requirement and build a comprehensive observability and diagnostic stack via a lightweight asynchronous metrics server with micro-batch-level continuous logging. This infrastructure enables systematic identification and mitigation of large-scale MoE failure modes (e.g., Muon-related precision sensitivity, expert collapse [32], and activation blow-ups [5, 33]). Combined with an improved Muon optimizer [34] that offers more accurate and stable updates, we achieve stable training over 17.2T high-quality and diverse tokens with only a single transient loss spike. With this stable training regime, Step 3.5 Flash Base achieves competitive performance against larger counterparts, such as DeepSeek-V3.2-Exp Base [1] and Kimi-K2-Base [5], on math, coding and knowledge benchmarks. Notably, on SimpleQA [35], it scores 31.6%, surpassing DeepSeek-V3.2-Exp Base despite using only one-third of the parameters.

> **译**：在预训练方面，我们将稳定性视为首要需求，并通过带有微批次（micro-batch）级连续日志记录的轻量级异步指标服务器，构建了一个全面的可观测性与诊断技术栈。该基础设施能够系统性地识别和缓解大规模 MoE 的失效模式（例如，与 Muon 相关的精度敏感性、专家崩溃 [32] 以及激活值爆涨 [5, 33]）。结合提供更准确、更稳定更新的改进型 Muon 优化器 [34]，我们在 17.2T 高质量且多样化的 Token 上实现了稳定训练，期间仅出现过一次短暂的损失峰值（loss spike）。凭借这种稳定的训练机制，Step 3.5 Flash Base 在数学、代码和知识基准测试中展现出与更大规模同类模型（如 DeepSeek-V3.2-Exp Base [1] 和 Kimi-K2-Base [5]）不相上下的竞争力。值得注意的是，在 SimpleQA [35] 上，它的得分为 31.6%，在参数量仅为对方三分之一的情况下超越了 DeepSeek-V3.2-Exp Base。

Toward frontier-level intelligence, current post-training systems face two tightly coupled challenges: inefficient iteration of domain-specific experts for self-distillation [1, 2, 3, 4] and limited scalability of Reinforcement Learning (RL) to long-horizon reasoning for MoE models. Training a single generalist to directly cover diverse domains often sacrifices domain-specific expertise, whereas maintaining separate expert models leads to fragmentation and an unsustainable cost of continual multi-model iteration. At the same time, as models are extended to deeper reasoning trajectories, even small token-level discrepancies in off-policy rollouts can accumulate into high-variance gradients. This effect is particularly severe in MoE models, where expert-level routing induces larger distributional shifts and destabilizes optimization in the frontier performance regime [36, 37, 38, 1].

> **译**：为了迈向前沿级智能，当前的后训练系统面临着两个紧密耦合的挑战：用于自我蒸馏的特定领域专家迭代效率低下 [1, 2, 3, 4]，以及强化学习（RL）在 MoE 模型长程推理上的可扩展性有限。训练单一通才模型直接覆盖不同领域往往会牺牲特定领域的专业性，而维护独立的专家模型则会导致碎片化以及不可持续的持续多模型迭代成本。同时，随着模型扩展到更深的推理轨迹，离线策略（off-policy）推演（rollout）中即使是很小的 Token 级差异也会累积成高方差的梯度。这种效应在 MoE 模型中尤为严重，因为专家级路由会引发更大的分布偏移，并破坏前沿性能区间下的优化稳定性 [36, 37, 38, 1]。

To address these challenges, we propose a unified post-training recipe for large-scale RL built on a shared SFT foundation. The framework alternates between domain-specific specialization and global synthesis, enabling efficient expert iteration while maintaining a single, high-performing generalist. A dedicated mid-training phase scales the context window to 128k and strengthens core agentic and reasoning capabilities via synthetic data, providing a strong initialization for downstream post-training. To support stable and scalable RL within this unified framework, we introduce Metropolis Independence Sampling-Filtered Policy Optimization (MIS-PO) [39, 40], replacing continuous importance weighting with discrete, distributional filtering at both token and trajectory levels. By restricting optimization to samples within a stable trust region, MIS-PO substantially reduces gradient variance while preserving effective learning signals, enabling RL to scale reliably to long-horizon reasoning and agentic behaviors.

> **译**：为了应对这些挑战，我们提出了一种基于共享 SFT 基础的大规模强化学习统一后训练方案。该框架在特定领域专业化与全局综合之间交替进行，在保持单一、高性能通才的同时实现高效的专家迭代。专门的中期训练阶段将上下文窗口扩展至 128k，并通过合成数据增强了核心的智能体和推理能力，为下游后训练提供了坚实的初始化。为了在该统一框架内支持稳定且可扩展的强化学习，我们引入了 Metropolis 独立抽样滤波策略优化（MIS-PO）[39, 40]，在 Token 和轨迹级别用离散的分布滤波替代了连续的重要性加权。通过将优化限制在稳定信任区域内的样本中，MIS-PO 在保留有效学习信号的同时大幅降低了梯度方差，使强化学习能够可靠地扩展到长程推理和智能体行为。

Step 3.5 Flash achieves competitive performance with leading frontier models and systems across a broad range of reasoning and agentic benchmarks, despite 11B active parameters. It delivers strong results under standard inference on reasoning tasks, including 85.4% on IMO-AnswerBench [41] and 86.4% on LiveCodeBench-v6 (2024.08–2025.05) [12], while also demonstrating robust long-horizon, tool-augmented capabilities with 88.2% on τ2\tau^{2}-Bench [15], 69.0% on BrowseComp (with context management) [17], and 51.0% on Terminal-Bench 2.0 [16]. With PaCoRe [42] deep think inference, Step 3.5 Flash further improves performance on reasoning-intensive benchmarks requiring extended deliberation and multi-round synthesis. Taken together, these results indicate that Step 3.5 Flash substantially narrows the gap between advanced open models and frontier proprietary systems in both reasoning and agentic settings.

> **译**：尽管拥有 11B 激活参数，Step 3.5 Flash 在广泛的推理和智能体基准测试中仍取得了与领先的前沿模型和系统不相上下的竞争力。它在推理任务的标准推理下交付了出色的结果，包括在 IMO-AnswerBench [41] 上达到 85.4%、在 LiveCodeBench-v6（2024.08–2025.05）[12] 上达到 86.4%，同时在长程、工具增强能力方面也展现出强劲的表现，在 \(\tau^{2}\)-Bench [15] 上达到 88.2%、在 BrowseComp（带上下文管理）[17] 上达到 69.0%、在 Terminal-Bench 2.0 [16] 上达到 51.0%。结合 PaCoRe [42] 深度思考推理，Step 3.5 Flash 进一步提升了需要深度审慎和多轮综合的推理密集型基准测试的性能。综上所述，这些结果表明 Step 3.5 Flash 在推理和智能体设定中均大幅缩小了先进开源模型与前沿闭源系统之间的差距。

## 2 Architecture

### 2.1 Design Philosophy

The architecture of Step 3.5 Flash reflects a paradigm shift in model–system co-design. Beyond the traditional objectives of intelligence and cost, the era of autonomous agents elevates a third critical constraint: inference latency. In interactive agentic workflows [43, 44], minimized latency translates directly to reduced wall-clock time for task completion, or conversely, allows for increased intelligence within a fixed time budget via test-time scaling [45, 46, 47, 42].

> **译**：Step 3.5 Flash 的架构反映了模型与系统协同设计（co-design）的范式转变。除了传统的智能和成本目标外，自主智能体时代还提升了第三个关键约束：推理延迟。在交互式智能体工作流 [43, 44] 中，最小化的延迟直接转化为减少任务完成的挂钟时间（wall-clock time），或者反过来，允许通过测试时扩展（test-time scaling）[45, 46, 47, 42] 在固定的时间预算内实现更高的智能。

Agentic workloads typically exhibit a distinct profile: extensive context prefilling followed by prolonged, multi-turn interactive decoding. Accordingly, we co-design Step 3.5 Flash for low wall-clock latency along three coupled axes: attention (to accelerate long-context processing and have good affinity with MTP), sparse MoE (to prevent stragglers in distributed deployments that reduce throughput), and multi-token prediction (MTP; to facilitate fast generation through speculative decoding).

> **译**：智能体工作负载通常具有鲜明的特征：广泛的上下文预填充（prefilling），随后是持续的、多轮的交互式解码。因此，我们围绕三个耦合维度对 Step 3.5 Flash 进行了低挂钟延迟的协同设计：注意力机制（以加速长上下文处理并与 MTP 保持良好亲和性）、稀疏 MoE（以防止分布式部署中降低吞吐量的慢节点/拖后腿者），以及多Token预测（MTP；以通过投机解码促进快速生成）。

Attention.

To accelerate prefilling, we employ a hybrid attention mechanism [48, 49, 33] to mitigate the quadratic complexity of long-context processing. For decoding, we prioritize architectural compatibility with speculative decoding [50], since verification efficiency is the dominant lever on bandwidth-bound hardware. These considerations motivate two attention design decisions:

> **译**：为了加速预填充（prefilling），我们采用了一种混合注意力机制 [48, 49, 33] 来缓解长文本处理中的二次方复杂度。在解码阶段，我们优先考虑与投机解码（speculative decoding） [50] 的架构兼容性，因为在受内存带宽限制的硬件上，验证效率是决定性能的关键杠杆。这些考量促成了两项注意力设计决策：

- •

Sliding-Window Attention (SWA). We select SWA [27] over linear attention [10, 51] to maximize decoding efficiency. Although both have linear complexity, the state-update mechanism of linear attention complicates efficient draft tree generation and parallel tree verification needed for speculative decoding [52, 53, 54]. In contrast, SWA preserves standard attention semantics and remains inherently amenable to parallel verification via K​VKV masking. Moreover, in the absence of robust empirical evidence that linear attention yields superior long-context modeling for agentic tasks, we find that SWA with window size W=512W{=}512 strikes a favorable balance between kernel efficiency and capturing local dependencies.

> **译**：滑动窗口注意力（SWA）。我们选择 SWA [27] 而非线性注意力 [10, 51] 以最大化解码效率。尽管两者都具有线性复杂度，但线性注意力的状态更新机制使得投机解码所需的草稿树生成和并行树验证变得复杂 [52, 53, 54]。相比之下，SWA 保留了标准的注意力语义，并且天生支持通过 KV 掩码进行并行验证。此外，在缺乏强有力的实证证据表明线性注意力能为智能体任务带来更优的长文本建模能力的情况下，我们发现窗口大小为 W=512 的 SWA 在内核效率和捕获局部依赖性之间取得了良好的平衡。

- •

Hardware-Aligned Grouped-Query Attention (GQA-8). Targeting deployment on standard 8-GPU server nodes, we configure the model with eight K​VKV heads (GQA-8) [55]. This aligns K​VKV-cache sharding with 8-way tensor parallelism and improves memory access patterns. Crucially, while GQA-8 makes attention more memory-bandwidth bound, it also creates computational slack that can absorb speculative drafting and verification overhead, enabling aggressive multi-token speculation without a proportional latency penalty.

> **译**：硬件对齐的分组查询注意力（GQA-8）。为了面向标准的 8 卡 GPU 服务器节点进行部署，我们将模型配置为具有 8 个 KV 头（GQA-8）[55]。这使 KV 缓存分片与 8 路张量并行保持一致，并改善了内存访问模式。至关重要的是，虽然 GQA-8 使注意力机制更加受限于内存带宽，但它也创造了计算冗余，能够吸收投机草稿生成和验证的开销，从而在不带来成比例的延迟惩罚的情况下实现激进的多token投机。

Sparse MoE.

On the feed-forward side, we employ fine-grained MoE [22, 23, 24, 25, 26] to reduce the average FFN compute while maintaining capacity. Expert parallelism (EP) [25] is utilized to enable scalable deployment. However, under EP, end-to-end latency can be dominated by stragglers induced by routing imbalance: token assignment skew concentrates workload on a small subset of experts and their hosting GPUs, throttling throughput at synchronization points. We therefore introduce an EP-Group Balanced MoE Routing strategy.

> **译**：在前馈网络（FFN）方面，我们采用细粒度 MoE [22, 23, 24, 25, 26] 以在保持容量的同时降低平均 FFN 计算量。利用专家并行（EP）[25] 来实现可扩展部署。然而，在 EP 下，端到端延迟可能会由路由不均衡引起的拖后腿现象（stragglers）所主导：token分配倾斜将工作负载集中在少数专家及其托管的 GPU 上，从而在同步点限流吞吐量。因此，我们引入了一种 EP 组平衡的 MoE 路由策略。

Multi-Token Prediction (MTP).

> **译**：多token预测（MTP）。

To further reduce autoregressive latency, we incorporate Multi-Token Prediction (MTP) [56, 29] as a complementary lever to speculative decoding [50]. To keep speculation lightweight, we streamline the MTP heads by leveraging SWA and dense FFNs [3].

> **译**：为了进一步降低自回归延迟，我们引入了多token预测（MTP）[56, 29] 作为投机解码 [50] 的补充手段。为了保持投机过程的轻量化，我们通过利用 SWA 和稠密 FFN [3] 来精简 MTP 头。

We further constrain the model size to under 200B parameters, enabling high-performance inference within the 128GB memory budget of high-end workstations.

> **译**：我们进一步将模型规模控制在 200B 参数以下，从而能够在高端工作站 128GB 的内存预算内实现高性能推理。

### 2.2 Sparse MoE Backbone with Hybrid Attention

Figure 2: Illustration of Step 3.5 Flash. The model uses head-wise gated attention [31] with a leading Full Attention layer followed by L=11L=11 Hybrid Blocks, each interleaving 3 Sliding Window Attention (SWA) layers with one Full Attention layer (for visual clarity, the first layer is omitted in the figure). We apply zero-centered RMSNorm [57] throughout. The first three blocks use dense FFNs; later blocks employ sparse MoE FFNs. MTP modules use SWA and dense FFNs. To limit overhead, only MTP module 1 is trained during main training; MTP modules 2–3 are cloned from it and jointly fine-tuned in a lightweight final phase.

> **译**：图 2：Step 3.5 Flash 插图。该模型使用逐头门控注意力 [31]，具有一个前置的全注意力层，后跟 L=11 个混合块，每个块交替包含 3 个滑动窗口注意力（SWA）层和一个全注意力层（为清晰起见，图中省略了第一层）。我们在全局范围内应用零中心 RMSNorm [57]。前三个块使用稠密 FFN；后面的块采用稀疏 MoE FFN。MTP 模块使用 SWA 和稠密 FFN。为了限制开销，在主训练期间仅训练 MTP 模块 1；MTP 模块 2–3 是从中克隆并在轻量级最终阶段进行联合微调的。

As illustrated in Figure 2, Step 3.5 Flash adopts a 45-layer sparse-MoE Transformer backbone (3 dense layers and 42 MoE layers) paired with a specialized hybrid attention layer layout. Each MoE layer contains 288 routed experts plus one shared expert, with a top-kk router activating k=8k{=}8 experts per token. This configuration maintains an extensive knowledge capacity (196B total parameters) while restricting per-token activation to just 11B, ensuring inference latency remains low enough for highly responsive agent interaction. Table 6 summarizes key architecture hyperparameters of Step 3.5 Flash.

> **译**：如图 2 所示，Step 3.5 Flash 采用了一个 45 层的稀疏 MoE Transformer 主干网络（3 个稠密层和 42 个 MoE 层），并配有专门的混合注意力层布局。每个 MoE 层包含 288 个路由专家外加 1 个共享专家，采用 top-k 路由器每个 token 激活 k=8 个专家。该配置保持了广泛的知识容量（总参数 196B），同时将每个 token 激活的参数量限制在仅 11B，从而确保推理延迟低至足以支持高响应的智能体交互。表 6 总结了 Step 3.5 Flash 的关键架构超参数。

Hybrid Attention Layer Layout.

> **译**：混合注意力层布局。

To balance long-context efficiency with robust long-range connectivity, Step 3.5 Flash leverages an interleaved attention layout at a 3:13:1 ratio (SWA : Full) inspired by [33, 49, 58], denoted as S​3​F​1S3F1. This configuration repeats a four-layer motif consisting of three SWA layers (W=512W{=}512) followed by a single full GQA-8 layer. However, in our initial experiments, a naive interleaving strategy consistently underperforms a dense attention baseline across various benchmarks (Table 10). To bridge this performance gap without adding practical overheads, we leverage two complementary enhancements: (i) an increased SWA query-head count, and (ii) adopting head-wise gated attention [31].

> **译**：为了平衡长文本效率与强健的长距离连接能力，Step 3.5 Flash 借鉴 [33, 49, 58] 的启发，采用 3:1 比例（SWA : Full）的交错注意力布局，记为 S3F1。该配置重复一个四层模体，包含三个 SWA 层（W=512）后跟一个完整 GQA-8 层。然而，在我们的初步实验中，在各种基准测试中，朴素的交错策略的表现一直逊于稠密注意力基线（表 10）。为了在不增加实际开销的情况下弥合这一性能差距，我们利用了两项互补的改进：（i）增加 SWA 查询头数量，以及（ii）采用逐头门控注意力 [31]。

Augmented Query Heads in SWA.

> **译**：SWA 中的扩充查询头。

Using a higher query-head number (from 6464 to 9696) effectively mitigates performance drop typically observed when transitioning from a uniform full-attention architecture to the S​3​F​1S3F1 layout (Table 10). We consider this to be nearly a “free lunch”. Because in long-text scenarios, the overhead of naive SWA is very small, even though our solution scales up significantly.

> **译**：使用更高的查询头数量（从 64 增加到 96）有效地缓解了从统一全注意力架构过渡到 S3F1 布局时通常观察到的性能下降（表 10）。我们认为这几乎是“免费的午餐”。因为在长文本场景中，朴素 SWA 的开销非常小，尽管我们的方案显著扩大了规模。

Head-wise Gated Attention.

> **译**：逐头门控注意力。

A limitation of naive SWA is its inability to effectively absorb unused attention weights when there is no useful information in the input window [59, 60, 61, 31]. Previous work [33, 3] introduce learnable, data-independent sink tokens into the window to address this issue. Instead, we opt for a different approach by integrating a parameter-efficient head-wise gating mechanism [62, 31, 63], which can be viewed as integrating data-dependent sink tokens. Please refer to Appendix A.1 for implementation details and further discussion. Head-wise gating is also negligible to both theoretical FLOPs and practical latency. We report more performance analysis and benchmarks for gating and augmenting the number of SWA heads in Appendix A.2.

> **译**：朴素 SWA 的一个局限性在于，当输入窗口中没有有用信息时，它无法有效地吸收未使用的注意力权重 [59, 60, 61, 31]。先前的研究 [33, 3] 在窗口中引入了可学习的、与数据无关的锚点（sink tokens）来解决此问题。相比之下，我们选择了一种不同的方法，即集成一个参数高效的逐头门控机制 [62, 31, 63]，这可以看作是集成了与数据相关的锚点。有关实现细节和进一步讨论，请参阅附录 A.1。逐头门控对于理论 FLOPs 和实际延迟的影响也可以忽略不计。我们在附录 A.2 中报告了有关门控和扩充 SWA 头数量的更多性能分析与基准测试。

MoE Expert-parallel Load Balancing.

> **译**：MoE 专家并行负载均衡。

We use loss-free load-balancing [29, 64] to encourage global token balance across experts. However, this approach does not guarantee balanced loads across EP ranks at the micro-batch level, potentially leading to stragglers and reduced throughput. We therefore introduce an EP-level balancing loss that explicitly promotes uniform rank-level utilization [26].

> **译**：我们使用无损失负载均衡 [29, 64] 来鼓励专家之间的全局 token 平衡。然而，这种方法不能保证微批次级别下 EP 秩（ranks）之间的负载均衡，从而可能导致拖后腿现象并降低吞吐量。因此，我们引入了一种显式促进统一秩级别利用率的 EP 级平衡损失 [26]。

EP partitions experts ℰ\mathcal{E} into GG disjoint groups {ℰg}g=1G\{\mathcal{E}_{g}\}_{g=1}^{G} across ranks. For token tt, let StS_{t} denote the top-KK experts (mask st,e=𝟏[e∈St]s_{t,e}=\mathbf{1}[e\in S_{t}]) and pt,⋅p_{t,\cdot} the routing probabilities. Then, the EP load balancing loss ℒE​P\mathcal{L}_{EP} is:

> **译**：EP 将专家集合 \(\mathcal{E}\) 跨秩划分为 \(G\) 个不相交的组 \(\{\mathcal{E}_{g}\}_{g=1}^{G}\)。对于 token \(t\)，设 \(S_{t}\) 表示 top-K 专家（掩码 \(s_{t,e}=\mathbf{1}[e\in S_{t}]\)），\(p_{t,\cdot}\) 表示路由概率。那么，EP 负载均衡损失 \(\mathcal{L}_{EP}\) 为：

 |  | pe=1T​∑t=1Tpt,e,\displaystyle p_{e}=\frac{1}{T}\sum_{t=1}^{T}p_{t,e}, |  | fe=1T​K​∑t=1Tst,e,\displaystyle f_{e}=\frac{1}{TK}\sum_{t=1}^{T}s_{t,e}, |  | pg=∑e∈ℰgpe,\displaystyle p_{g}=\sum_{e\in\mathcal{E}_{g}}p_{e}, |  | fg=∑e∈ℰgfe,\displaystyle f_{g}=\sum_{e\in\mathcal{E}_{g}}f_{e}, |  | ℒEP\displaystyle\mathcal{L}_{\mathrm{EP}} | =G​∑g=1Gfg​pg.\displaystyle=G\sum_{g=1}^{G}f_{g}\,p_{g}. |  | (1)

Multi-token Prediction (MTP).

> **译**：多token预测（MTP）。

To speedup speculative decoding on long-context agentic workloads, we attach three lightweight multi-token prediction (MTP) heads. Each MTP head consists of a SWA and a dense FFN, adding only 0.81B parameters (∼\sim0.41%). We index these heads by their additional prediction offset beyond the standard LM head: for h∈{1,2,3}h\in\{1,2,3\}, MTP-hh predicts the token xt+1+hx_{t+1+h} conditioned on the backbone hidden states at position tt. To control training overhead, we activate and optimize only MTP-11 in most training stages. Once the backbone is well-trained, we initialize MTP-22 and MTP-33 from MTP-11 and jointly train all MTP heads in a lightweight post-training phase. Inspired by Fast-MTP [65], we adopt position-dependent loss reweighting across prediction offsets in MTP heads to prevent over-optimizing for distant-token predictions.

> **译**：为了加速长文本智能体工作负载上的投机解码，我们附加了三个轻量级多token预测（MTP）头。每个 MTP 头由一个 SWA 和一个稠密 FFN 组成，仅增加了 0.81B 参数（\(\sim 0.41\%\)）。我们根据它们超出标准 LM 头的额外预测偏移量来对这些头进行索引：对于 \(h\in\{1,2,3\}\)，MTP-\(h\) 根据位置 \(t\) 处的主干隐藏状态预测 token \(x_{t+1+h}\)。为了控制训练开销，我们在大多数训练阶段仅激活和优化 MTP-1。一旦主干网络训练良好，我们就从 MTP-1 初始化 MTP-2 和 MTP-3，并在轻量级后训练阶段联合训练所有 MTP 头。受 Fast-MTP [65] 的启发，我们在 MTP 头的各个预测偏移量之间采用与位置相关的损失重加权，以防止过度优化远距离 token 的预测。

### 2.3 Architecture Ablations and Results

We conduct extensive experiments to validate key design choices in Step 3.5 Flash, focusing on (i) attention layouts, including SWA and head scaling, and (ii) head-wise gated attention versus sink tokens. To ensure our efficiency optimizations do not degrade model performance, we adopt two complementary ablation protocols: one evaluates full end-to-end pipelines covering pre-training, 32k long-context extension, and 64k context-length supervised fine-tuning (SFT), and the other scales the analysis up to 100B parameters to study how these design choices behave with scale. Detailed architecture and evaluation setups for all tables are provided in Appendix A.4. Key findings from these large-scale experiments are summarized below.

> **译**：我们进行了广泛的实验，以验证 Step 3.5 Flash 中的关键设计选择，重点关注：（i）注意力布局，包括滑动窗口注意力（SWA）和头维度缩放（head scaling）；（ii）头级别门控注意力（head-wise gated attention）与 sink tokens。为确保效率优化不会降低模型性能，我们采用了两种互补的消融协议：一种评估涵盖预训练、32k 长上下文扩展和 64k 上下文长度监督微调（SFT）的完整端到端流水线；另一种将分析规模扩大到 1000B 参数，以研究这些设计选择在规模扩大时的表现。附录 A.4 提供了所有表格的详细架构和评估设置。这些大规模实验的关键发现总结如下。

SWA w.r.t. Long Context.

> **译**：关于长上下文的 SWA。

We train a 30B-A3B model through the full pipeline (1.4T-token pretraining followed by SFT) to evaluate the end-to-end impact of hybrid attention on reasoning and long-context performance. We ablate four attention layouts: all-full attention (F​F​F​FFFFF), alternating SWA/full (S​1​F​1S1F1), a 3:1 SWA-to-full layout (S​3​F​1S3F1), and an S​3​F​1S3F1 variant with increased SWA query heads (S​3​F​1S3F1+Head). To isolate attention-structure effects, we fix the SWA window size to W=512W{=}512 and disable MTP (see Appendix, Table 9 and Table 10).

> **译**：我们通过完整流水线（1.4T token 预训练，随后进行 SFT）训练了一个 30B-A3B 模型，以评估混合注意力对推理和长上下文性能的端到端影响。我们对四种注意力布局进行了消融：全注意力（FFFFFFFF）、交替式 SWA/全注意力（S1F1S1F1）、3:1 的 SWA 与全注意力布局（S3F1S3F1），以及增加了 SWA 查询头的 S3F1S3F1 变体（S3F1S3F1+Head）。为了隔离注意力结构的影响，我们将 SWA 窗口大小固定为 \(W=512\) 并禁用了 MTP（参见附录表 9 和表 10）。

Table 1 shows a clear cost–quality trade-off across layouts. S​3​F​1S3F1 achieves the lowest normalized attention-side FLOPs (normalized to 1.00 for prefill and 1.00 for decode separately), whereas F​F​F​FFFFF is ∼\sim2.68×\times/2.90×\times as expensive as S​3​F​1S3F1; however, S​3​F​1S3F1 exhibits a consistent quality degradation (e.g., LongCtx drops from 28.8 to 27.5).

> **译**：表 1 展示了不同布局之间的清晰成本与质量权衡。S3F1S3F1 实现了最低的归一化注意力侧 FLOPs（预填充和解码分别归一化为 1.00），而 FFFFFFFF 的计算成本约为 S3F1S3F1 的 \(2.68\times/2.90\times\)；然而，S3F1S3F1 表现出持续的质量下降（例如，LongCtx 从 28.8 下降到 27.5）。

Increasing the number of SWA query heads largely compensates for this loss. Notably, S​3​F​1S3F1+Head already surpasses F​F​F​FFFFF during pretraining (55.7 vs. 54.1), and remains competitive after post-training: LongCtx improves from 27.5 to 28.2 and Sci from 42.4 to 44.0, closing most of the gap to the F​F​F​FFFFF baseline with negligible additional attention cost. The remaining downside is limited and localized (e.g., a modest drop on Code to 18.3), while overall quality trends favor S​3​F​1S3F1+Head.

> **译**：增加 SWA 查询头的数量在很大程度上弥补了这一损失。值得注意的是，S3F1S3F1+Head 在预训练期间就已经超过了 FFFFFFFF（55.7 对 54.1），并且在后训练之后依然保持竞争力：LongCtx 从 27.5 提升至 28.2，Sci 从 42.4 提升至 44.0，以微不足道的额外注意力成本弥补了与 FFFFFFFF 基线的绝大部分差距。剩余的负面影响有限且局部的（例如，Code 上的小幅下降至 18.3），而整体质量趋势则有利于 S3F1S3F1+Head。

Interestingly, the alternating S​1​F​1S1F1 layout delivers the best overall SFT quality and the strongest LongCtx score (29.6), but requires substantially higher attention-side prefill/decode FLOPs (∼\sim1.58/1.65), about a 60% cost increase relative to S​3​F​1S3F1+Head. We therefore adopt S​3​F​1S3F1+Head as the default configuration for long-context agentic workloads, prioritizing its much lower prefill/decode cost with strong and stable long-context performance.

> **译**：有趣的是，交替式 S1F1S1F1 布局带来了最佳的整体 SFT 质量和最强的 LongCtx 得分（29.6），但需要显著更高的注意力侧预填充/解码 FLOPs（约 \(1.58/1.65\)），相对于 S3F1S3F1+Head 成本增加了约 60%。因此，我们采用 S3F1S3F1+Head 作为长上下文智能体（agentic）工作负载的默认配置，优先考虑其极低的预填充/解码成本以及强大且稳定的长上下文性能。

 | Layout | SWAHeads | Rel. FLOPs | Pre-trainAvg. | Downstream Performance

 | Decode / Prefill | Reasoning | Math | Code | Sci | General | LongCtx | Avg.

 | F​F​F​FFFFF | 32 | ∼\sim2.68 / 2.90 | 54.1 | 40.8 | 40.9 | 19.6 | 42.7 | 26.5 | 28.8 | 33.2

 | S​1​F​1S1F1 | 32 | ∼\sim1.58 / 1.65 | 54.6 | 42.1 | 42.3 | 19.3 | 44.5 | 26.8 | 29.6 | 34.1

 | S​3​F​1S3F1 | 32 | ∼\sim1.00 / 1.00 | 53.6 | 40.2 | 40.4 | 18.9 | 42.4 | 25.4 | 27.5 | 32.5

 | S​3​F​1S3F1+Head | 48 | ∼\sim1.01 / 1.02 | 55.7 | 40.6 | 40.3 | 18.3 | 44.0 | 26.0 | 28.2 | 32.9

Table 1: Downstream results on 30B-A3B. FF denotes full attention and SS denotes SWA. S​3​F​1S3F1 indicates three SS layers followed by one FF layer in the hybrid layout. Rel. FLOPs are normalized to the S​3​F​1S3F1 configuration and averaged over 64k/256k contexts (Table 8). Pre-train Avg. aggregates results across general, math, and code benchmarks (Table 16).

> **译**：表 1：30B-A3B 上的下游结果。FF 表示全注意力，SS 表示 SWA。S3F1S3F1 表示混合布局中三个 SS 层后面跟着一个 FF 层。相对 FLOPs 归一化至 S3F1S3F1 配置，并在 64k/256k 上下文上取平均（表 8）。预训练平均值汇集了通用、数学和代码基准测试的结果（表 16）。

 | Method | BBH | MMLU | GPQA | MBPP | C-EVAL | CMMLU | Avg.

 | Sink Token | 70.6 | 65.1 | 27.2 | 61.2 | 76.2 | 74.6 | 62.5

 | Head-wise Gate | 73.7 | 67.0 | 28.1 | 62.6 | 77.9 | 77.1 | 64.4

Table 2: Pretraining-only evaluation on a 100B-A10B model under the S​3​F​1S3F1 layout. Head-wise gating consistently outperforms a fixed sink token across benchmarks, including the overall average.Head-wise Gated Attention vs. Sink Tokens.

> **译**：表 2：在 S3F1S3F1 布局下对 100B-A10B 模型进行的仅预训练评估。在各项基准测试（包括总体平均值）中，头级别门控始终优于固定 sink token。头级别门控注意力与 Sink Tokens。

We conduct scaled, controlled pretraining experiments on a 100B-A10B MoE to study attention-side mechanisms under realistic scaling conditions. Specifically, we compare sink tokens and head-wise gated attention while holding the attention layout fixed to the same S​3​F​1S3F1 configuration with window size W=512W{=}512. As shown in Table 2, head-wise gating consistently improves quality, raising the average performance from 62.46 to 64.43 (+1.97). We therefore adopt head-wise gated attention as the default mechanism in subsequent studies.

> **译**：我们在 100B-A10B MoE 模型上进行了规模化、受控的预训练实验，以研究现实扩展条件下的注意力侧机制。具体而言，我们在保持注意力布局固定为相同的 S3F1S3F1 配置且窗口大小 \(W=512\) 的同时，对比了 sink tokens 和头级别门控注意力。如表 2 所示，头级别门控持续提升了模型质量，将平均性能从 62.46 提高到 64.43（+1.97）。因此，我们在后续研究中采用头级别门控注意力作为默认机制。

## 3 Infrastructure

### 3.1 Compute Cluster

Step 3.5 Flash is trained on a large-scale cluster with 4,096 NVIDIA H800 GPUs. Each node contains 8 GPUs interconnected through NVLink and NVSwitch for high-bandwidth intra-node communication. For inter-node connectivity, the cluster relies on 8×200 Gbps RoCE links to maintain efficient synchronization and data exchange at scale.

> **译**：Step 3.5 Flash 在拥有 4,096 张 NVIDIA H800 GPU 的大规模集群上进行训练。每个节点包含 8 张 GPU，通过 NVLink 和 NVSwitch 互连，以实现高带宽的节点内通信。对于节点间连接，集群依赖于 \(8\times200\) Gbps RoCE 链路，以在大规模下保持高效的同步和数据交换。

### 3.2 Training Framework

The training of Step 3.5 Flash is powered by our internal Steptron framework, a lightweight high-performance system built on top of PyTorch [66] and Megatron-LM [67]. Steptron unifies the full model development pipeline, supporting large-scale pre-training, post-training, and reinforcement learning (RL) workloads under a single engineering stack.

> **译**：Step 3.5 Flash 的训练由我们内部的 Steptron 框架驱动，这是一个构建在 PyTorch [66] 和 Megatron-LM [67] 之上的轻量级高性能系统。Steptron 统一了整个模型开发流水线，在单一工程技术栈下支持大规模预训练、后训练和强化学习（RL）工作负载。

Step 3.5 Flash employs a hybrid parallelization strategy, including 8-way pipeline parallelism (PP) [68] with virtual pipeline stages (VPP), and 8-way expert parallelism (EP) [25], and ZeRO-1 Data Parallelism (DP) [69]. In order to facilitate efficient training of Step 3.5 Flash, we employ the following engineering techniques.

> **译**：Step 3.5 Flash 采用了混合并行策略，包括带有虚拟流水线阶段（VPP）的 8 路流水线并行（PP）[68]、8 路专家并行（EP）[25]，以及 ZeRO-1 数据并行（DP）[69]。为了促进 Step 3.5 Flash 的高效训练，我们采用了以下工程技术。

Decoupled Parallelism.

> **译**：解耦并行。

Following Megatron-Core [70], we implement a decoupled parallelization scheme that allows the attention and MoE modules to use different parallelization strategies. We assign them independent parallel groups and perform gradient reduction and scaling within each module’s corresponding data-parallel group.

> **译**：遵循 Megatron-Core [70]，我们实现了一种解耦的并行化方案，允许注意力模块和 MoE 模块使用不同的并行化策略。我们为它们分配独立的并行组，并在每个模块相应的数据并行组内执行梯度归约和缩放。

Communication Optimization.

> **译**：通信优化。

Concurrent DP communication streams for decoupled attention and MoE can saturate RoCE links, incurring considerable increases in DP overheads due to congestion. To address this, we propose two complementary communication optimizations that jointly reduce iteration time by up to 5%. First, fabric-aware communication scheduling partitions DP traffic into intra-node NVLink and inter-node RoCE phases, and pipelines them to fully utilize both fabrics. Second, communication-aware rank placement uses job-level communication profiles to place ranks across switches, reducing hop counts and steering heavy traffic away from inter-switch hotspots.

> **译**：解耦注意力和 MoE 的并发 DP 通信流会使 RoCE 链路饱和，由于拥塞导致 DP 开销显著增加。为了解决这个问题，我们提出了两种互补的通信优化方案，可共同将迭代时间缩短多达 5%。首先，具感知能力的结构通信调度（fabric-aware communication scheduling）将 DP 流量划分为节点内 NVLink 阶段和节点间 RoCE 阶段，并通过流水线化充分利用这两种通信结构。其次，通信感知的 Rank 放置（communication-aware rank placement）利用作业级通信配置文件将 rank 分布在交换机之间，从而减少跳数（hop counts）并将沉重的流量引导避开交换机间的热点。

Muon ZeRO-1 Resharding.

> **译**：Muon ZeRO-1 重新分片（Resharding）。

Muon [34] requires full (unsharded) per-parameter gradients for Newton–Schulz orthogonalization, which conflicts with ZeRO-1 [69] reduce-scatter that shards a parameter’s gradient across DP ranks. The current implementation in Megatron-LM resolves this mismatch by naively all-reducing FP32 gradients to reconstruct full gradients prior to the Muon update but nearly doubles communication. We instead assign whole parameters to DP ranks and repack the gradients buffer into a rank-major buffer so a single reduce-scatter delivers each parameter’s complete gradient to its owner. Since padding to the fattest rank incurs overhead that grows with the data-parallel size, we apply this only to expert parameters and use DP all-reduce for non-expert parameters. This hybrid strategy reduces end-to-end iteration time by approximately 5% with less than 4 GB additional memory compared to the naive all-reduce baseline.

> **译**：Muon [34] 需要完整（未分片）的每参数梯度来进行牛顿-舒尔茨（Newton–Schulz）正交化，这与 ZeRO-1 [69] 将参数梯度跨 DP rank 分片的 reduce-scatter 相冲突。Megatron-LM 中的当前实现通过对 FP32 梯度进行朴素的 all-reduce 来重建完整梯度，从而解决了这种不匹配，但这几乎使通信量翻倍。我们改为将整个参数分配给 DP rank，并将梯度缓冲区重新打包为 rank 主序缓冲区（rank-major buffer），以便通过单次 reduce-scatter 将每个参数的完整梯度传递给其所有者。由于填充到最胖 rank（fattest rank）带来的开销会随数据并行大小的增加而增长，我们仅将其应用于专家参数，而对非专家参数使用 DP all-reduce。与朴素的 all-reduce 基线相比，这种混合策略将端到端迭代时间减少了大约 5%，同时额外内存不到 4 GB。

GPU Kernels Optimization.

> **译**：GPU Kernel 优化。

We also apply kernel-level optimizations to improve training efficiency. In attention, we fuse QK normalization with RoPE. In MoE, we fuse multiple small operators to reduce kernel-launch overhead and memory traffic, and implement a fused MoE gather/scatter with grouped GEMM, similar to SonicMoE [71].

> **译**：我们还应用了 kernel 级别的优化来提升训练效率。在注意力机制中，我们将 QK 归一化与 RoPE 进行融合。在 MoE 中，我们融合了多个小型算符以减少 kernel 启动开销和内存流量，并实现了类似于 SonicMoE [71] 的带有分组 GEMM（grouped GEMM）的融合式 MoE gather/scatter。

Fine-grained Selective Checkpointing.

> **译**：细粒度选择性激活检查点（Fine-grained Selective Checkpointing）。

Our training framework supports fine-grained activation recomputation with per-layer, submodule-level toggles (e.g., attention, FFN, normalization, SiLU, and MoE permutation), enabling selective recomputation of only the most memory-intensive components to reduce peak memory with minimal overhead.

> **译**：我们的训练框架支持细粒度的激活重计算，并带有逐层、子模块级别的开关（例如注意力机制、FFN、归一化、SiLU 和 MoE 置换），从而能够选择性地仅重计算那些内存开销最大的组件，以最低的开销降低峰值显存。

### 3.3 High-Throughput Lightweight Monitoring

We collect a comprehensive suite of metrics (e.g., expert distribution within each micro-batch and gradient norms) for fine-grained monitoring of the training. However, the telemetry scale is immense: a 4,096-GPU workload generates nearly 6 million messages per iteration. Conducting a synchronous global reduction within the main loop would introduce a significant overhead of several seconds, effectively doubling the iteration time, which is clearly intolerable for high-performance training. To mitigate this, we develop a Lightweight Metrics Server to decouple telemetry processing from the training path. Each rank utilizes StepRPC, an in-house asynchronous communication framework, to asynchronously offload local metrics to the remote server. This approach reduces telemetry overhead to approximately 100 ms per iteration.

> **译**：我们收集了一套全面的指标（例如，每个微批次内的专家分布和梯度范数），用于对训练进行细粒度监控。然而，遥测数据规模极其庞大：一个 4,096-GPU 的工作负载在每次迭代中会生成近 600 万条消息。如果在主循环中进行同步全局规约（global reduction），将会引入数秒的显著开销，实际上使迭代时间翻倍，这对于高性能训练来说显然是不可接受的。为了缓解这一问题，我们开发了一个轻量级指标服务器（Metrics Server），将遥测处理与训练路径解耦。每个 Rank 利用自研异步通信框架 StepRPC，将本地指标异步卸载到远程服务器。这种方法将遥测开销降低到每次迭代约 100 毫秒。

The Metrics Server buffers incoming metrics and triggers reduction and database persistence only after receiving end-of-iteration signals from all participating ranks, eliminating synchronization in the main loop. To ingest and process millions of messages with low latency, the server is implemented as a high-concurrency multi-process system with two decoupled modules: (i) a Message Receiver optimized for high-throughput ingestion, and (ii) a Reduction Processor responsible for aggregation and persistence. By exploiting multi-core parallelism within and across these modules, the server keeps pace with the telemetry stream and ensures that metrics management never lags behind training.

> **译**：指标服务器会缓冲传入的指标，并且只有在收到所有参与 Rank 的迭代结束信号后才触发规约和数据库持久化，从而消除了主循环中的同步操作。为了以低延迟摄取和处理数百万条消息，该服务器被实现为一个高并发多进程系统，包含两个解耦的模块：（i）优化用于高吞吐量摄取的消息接收器（Message Receiver），以及（ii）负责聚合和持久化的规约处理器（Reduction Processor）。通过充分利用这些模块内部及之间的多核并行性，服务器能够跟上遥测数据流，并确保指标管理绝不会滞后于训练。

## 4 Pre-Training and Mid-Training

Overview.

This section summarizes our pre-training and mid-training process, with an emphasis on the practical stability constraints of large-scale sparse MoE training. We first describe training stability diagnostics and mitigations (Section 4.1), then detail the curriculum used for pre-training and mid-training, including the data mixture, schedule, and key hyper-parameters (Section 4.2).

> **译**：本节总结了我们的预训练和中训练过程，重点关注大规模稀疏 MoE 训练的实际稳定性约束。我们首先描述训练稳定性诊断与缓解措施（第 4.1 节），然后详细介绍用于预训练和中训练的课程学习方案，包括数据混合、调度策略以及关键超参数（第 4.2 节）。

### 4.1 Training Stability

Figure 3: Per-step training loss of Step 3.5 Flash, plotted without smoothing or sub-sampling. We observe merely one isolated loss spike across the full training duration. The initial training steps are omitted for clarity. Markers ①–③ indicate batch size increases to 8,192, 12,288, and 16,384, respectively. Marker ④ denotes the activation of the loss mask on meta tokens (see Appendix A.3 for details).

> **译**：图 3：Step 3.5 Flash 的每步训练损失，绘制时未进行平滑或子采样。在整个训练持续期间，我们仅观察到一个孤立的损失尖峰。为清晰起见，省略了初始训练步骤。标记 ①——③ 分别表示批量大小增加到 8,192、12,288 和 16,384。标记 ④ 表示在元标记（meta tokens）上激活损失掩码（详见附录 A.3）。

Training stability is a first-class requirement for large-scale sparse MoE pre-training. To make stability actionable, we build a comprehensive observability and diagnostic stack based on a lightweight asynchronous metrics server with micro-batch-level continuous logging (described in Section 3.3). This infrastructure provides fine-grained visibility into both optimizer-level and expert-level signals, enabling systematic mitigation of recurring failure modes in large-scale MoE training.

> **译**：训练稳定性是大规模稀疏 MoE 预训练的第一要务。为了使稳定性具备可操作性，我们构建了一个基于轻量级异步指标服务器的全面可观测性与诊断技术栈，支持微批次级别的持续日志记录（如第 3.3 节所述）。该基础设施为优化器级和专家级信号提供了细粒度可见性，从而能够系统性地缓解大规模 MoE 训练中反复出现的失效模式。

In practice, we find three dominant instabilities that the metrics stack helps surface early and localize precisely: (i) transient loss spikes and occasional stochastic numerical blow-ups caused by Muon’s [34] numerically sensitive polar-factor iteration under reduced precision, (ii) expert-side collapse ("dead experts") that can occur even when router dispatch statistics remain apparently healthy, and (iii) localized activation blow-ups confined to a small subset of experts.

> **译**：在实践中，我们发现指标技术栈有助于早期发现并精确定位三种主要的极其不稳定的现象：（i）由于 Muon [34] 在降精度下数值敏感的极坐标因子迭代而导致的瞬态损失尖峰和偶然的随机数值爆炸，（ii）即使路由器调度统计数据看起来健康也可能发生的专家侧坍塌（“死专家”），以及（iii）局限于一小部分专家的局部激活爆炸。

With the mitigations guided by these diagnostics, the pre-training loss remains smooth throughout the run, exhibiting only a single loss spike. Figure 3 shows the full curve prior to learning-rate cooldown.

> **译**：在这些诊断指导的缓解措施下，预训练损失在整个运行过程中保持平滑，仅呈现出一个单一的损失尖峰。图 3 展示了学习率冷却之前的完整曲线。

#### 4.1.1 Numerical Sensitivity of Muon

Muon approximates a semi-orthogonal update direction via a Newton–Schulz (NS) iteration [72]. In early experiments, we find modest, consistent loss reduction when using a faster-converging orthogonalization approximation. We therefore adopt the Polar Express [73] iteration and run a fixed T=6T{=}6 steps to balance optimization quality and throughput.

> **译**：Muon 通过牛顿-舒尔茨（NS）迭代近似半正交更新方向 [72]。在早期实验中，我们发现使用收敛速度更快的正交化近似时，损失会有适度且持续的降低。因此，我们采用 Polar Express [73] 迭代并运行固定的 \(T=6\) 步，以平衡优化质量与吞吐量。

However, we occasionally observe sharp, unrecoverable loss spikes despite using the recommended safety scaling [73]. The spikes are non-deterministic (often avoided by resuming from a nearby checkpoint), suggesting a numerical pathology. Simulations indicate that bfloat16 Polar Express can rarely yield extreme intermediate outliers under certain update statistics due to cumulative error in addition. We therefore cast only the Polar Express iteration (state and intermediates) to float16 while keeping the rest of the training mixed-precision. After this change, the spikes do not recur.

> **译**：然而，尽管使用了推荐的安全缩放 [73]，我们偶尔仍会观察到急剧且无法恢复的损失尖峰。这些尖峰是非确定性的（通常可以通过从附近的检查点恢复来避免），这表明存在数值病理现象。模拟表明，由于加法中的累积误差，bfloat16 Polar Express 在某些更新统计数据下偶尔会产生极端的中间异常值。因此，我们仅将 Polar Express 迭代（状态和中间变量）转换为 float16，而其余训练保持混合精度。经过此更改后，尖峰未再发生。

#### 4.1.2 Expert Collapse Beyond Routing Collapse

Step-3 [32], our prior work, reports that MoE training may exhibit "dead experts", often described as experts receiving negligible token dispatch for extended periods and therefore obtaining little effective gradient signal. In our prior investigation, we find that expert collapse can also manifest as an expert-side pathology even when router dispatch remains stable, i.e., vanishing expert activations and stagnant or decaying expert parameter norms.

> **译**：我们的先前工作 Step-3 [32] 报告称，MoE 训练可能会表现出“死专家”现象，通常被描述为专家在较长时间内接收到微不足道的标记调度，从而获得很小的有效梯度信号。在我们先前的研究中，我们发现即使路由器调度保持稳定，专家坍塌也可能表现为一种专家侧病理现象，即专家激活消失以及专家参数范数停滞或衰减。

We observe that two factors are particularly influential: (i) Routed-expert aggregation requires explicit scaling. When incorporating a shared expert, it is important to introduce an explicit scaling factor to calibrate the relative contribution of the shared expert and the routed experts. While smaller models may implicitly learn such a balance, larger models are less reliable at self-calibration. A mismatch can suppress the effective contribution of routed experts even if routing frequencies appear healthy. (ii) Micro-batch balancing can be overly restrictive under fine-grained sparsity. For sparse, fine-grained MoE designs, micro-batch-level load-balancing constraints (as commonly implemented in Switch-style routing [22]) can become overly stringent. As analyzed in [74], micro-batch LBL may induce excessive cross-expert competition and hinder effective specialization.

> **译**：我们观察到两个因素尤为具有影响力：（i）路由专家聚合需要显式缩放。当引入共享专家时，引入显式缩放因子以校准共享专家和路由专家的相对贡献非常重要。虽然较小的模型可能会隐式学习这种平衡，但较大的模型在自我校准方面不太可靠。即使路由频率看起来健康，不匹配也可能会抑制路由专家的有效贡献。（ii）在细粒度稀疏性下，微批次平衡可能会过于严格。对于稀疏、细粒度 MoE 设计，微批次级别的负载平衡约束（如 Switch 风格路由 [22] 中常见的那样）可能会变得过于严格。正如 [74] 中所分析的，微批次负载平衡（LBL）可能会引发过度的跨专家竞争并阻碍有效的专业化。

We therefore prefer broader-scope balancing (e.g., global-batch statistics) [74, 75] or loss-free bias adjustment based on observed load [64, 29]. In practice, router dispatch statistics are typically stable and are not sensitive indicators of expert collapse. We recommend monitoring expert-side signals, including per-expert activation norms (e.g., RMS/mean norm at the MoE FFN intermediate) and parameter norms (e.g., Frobenius norms of expert projection matrices). When a subset of experts drifts toward near-zero activations/updates while the median remains stable (e.g., decreasing min-to-median ratios), it provides an early warning of expert “death”.

> **译**：因此，我们更倾向于采用范围更广的平衡（例如，全局批次统计数据）[74, 75] 或基于观察到的负载的无损偏置调整 [64, 29]。在实践中，路由器调度统计数据通常是稳定的，并不是专家坍塌的敏感指标。我们建议监控专家侧信号，包括每个专家的激活范数（例如 MoE FFN 中间层的 RMS/平均范数）以及参数范数（例如专家投影矩阵的弗罗贝尼乌斯范数）。当一部分专家趋向于接近零的激活/更新而中位数保持稳定时（例如最小与中位数之比减小），它就会为专家“死亡”提供早期预警。

#### 4.1.3 Localized Activation Blow-up in MoE Layers

As expert specialization matures during the main training phase, we observe a localized stability pathology in the deeper MoE layers. Specifically, the activation norm of a small subset of experts (often just one or two per layer) grows rapidly, while the majority of experts in the same layer remain well-behaved. This disparity results in a heavy-tailed activation distribution: the median expert activation norm remain stable, but the maximum activation norm explodes, significantly increasing the risk of numerical overflow and downstream instability.

> **译**：随着主训练阶段中专家专业化的成熟，我们在较深的 MoE 层中观察到一种局限于局部的稳定性病理现象。具体而言，一小部分专家（通常每层只有一个或两个）的激活范数迅速增长，而同一层中的大多数专家表现良好。这种差异导致了厚尾激活分布：中位数专家激活范数保持稳定，但最大激活范数发生爆炸，显著增加了数值溢出和下游不稳定的风险。

Figure 4 illustrates this failure mode. Remarkably, this internal instability is entirely masked by the training loss, which shows negligible variation despite the underlying explosion in norms shown in Panel (a). We track this phenomenon by monitoring the dispersion of per-expert FFN output norms. As observed in Panels (b) and (c), while the middle layers (e.g., Layer 38) retain stable distributions, the final layers (i.e., Layer 45) exhibit a rapidly widening gap between the maximum (solid lines) and the median (dashed lines). This indicates that activation energy is concentrating dangerously in a few "rogue" experts in the deeper network. To mitigate this, we evaluate two distinct interventions:

> **译**：图 4 说明了这种失效模式。值得注意的是，这种内部不稳定性完全被训练损失所掩盖，尽管面板（a）中显示底层范数发生爆炸，但训练损失仅表现出微不足道的波动。我们通过监控每个专家 FFN 输出范数的离散程度来追踪这一现象。正如面板（b）和（c）中所观察到的，虽然中间层（例如第 38 层）保持了稳定的分布，但最后几层（即第 45 层）在最大值（实线）和中位数（虚线）之间展现出迅速扩大的差距。这表明激活能量正在较深网络中的少数“异常”专家中危险地集中。为了缓解这一问题，我们评估了两种不同的干预措施：

- •

Weight clipping on expert projections: We constrain the norm of the MoE FFN expert projection matrices. For each expert projection matrix WW, if its maximum activation norm maxx⁡∥W​x∥\max_{x}\lVert Wx\rVert exceeds a threshold τ\tau, we rescale it via W←W⋅τmaxx⁡∥W​x∥W\leftarrow W\cdot\frac{\tau}{\max_{x}\lVert Wx\rVert}. This is similar to MuonClip in attention [5], but we perform clipping offline on the checkpoint rather than on-the-fly.

> **译**：专家投影的权重裁剪（Weight clipping on expert projections）：我们约束 MoE FFN 专家投影矩阵的范数。对于每个专家投影矩阵 \(W\)，若其最大激活范数 \(\max_{x}\lVert Wx\rVert\) 超过阈值 \(\tau\)，我们通过 \(W\leftarrow W\cdot\frac{\tau}{\max_{x}\lVert Wx\rVert}\) 对其进行重新缩放。这类似于注意力机制中的 MuonClip [5]，但我们在检查点上离线进行裁剪，而不是在训练过程中动态进行。

- •

Activation clipping inside experts: We apply element-wise clipping directly to the MoE FFN intermediate activations prior to the output projection, as in [33].

> **译**：专家内部的激活裁剪（Activation clipping inside experts）：我们在输出投影之前，直接对 MoE FFN 的中间激活值应用逐元素的裁剪，如 [33] 中所述。

Figure 4: Analysis of expert activation stability and mitigation strategies. In Panels (b)–(c), solid lines represent the maximum expert output norm, while dashed lines represent the median. (1) Depth-Dependent Instability: While training loss appears identical across methods (Panel a) and middle layers remain stable (e.g., Layer 38 in Panel b), the final layers (i.e., Layer 45 in Panel c) suffer from catastrophic norm explosion in the No clipping baseline. (2) Mitigation: Weight clipping merely delays this explosion. In contrast, Activation clipping effectively bounds maximum norms, ensuring stability across all layers.

> **译**：图 4：专家激活稳定性的分析与缓解策略。(b)–(c) 子图中，实线表示最大专家输出范数，虚线表示中位数。(1) 深度相关的绝对不稳定性：尽管在不同方法中训练损失看起来完全相同（(a) 子图），中间层也保持稳定（例如 (b) 子图中的第 38 层），但在无裁剪（No clipping）基线中，最后几层（即 (c) 子图中的第 45 层）遭遇了灾难性的范数爆炸。(2) 缓解效果：权重裁剪仅仅是延迟了这种爆炸。相比之下，激活裁剪有效地限制了最大范数，从而确保了所有层的稳定性。

Although the training loss appears indistinguishable across different mitigation strategies in Figure 4 (a), the max-to-median ratio reliably unmasks underlying instability. As evidenced in Panels (b) and (c), activation clipping ensures a stable trajectory for internal norms, whereas weight clipping alone fails to prevent the recurrence of outlier experts. Consequently, we establish the max-to-median ratio of per-expert activation norms as a robust and necessary metric for monitoring training stability.

> **译**：尽管在图 4 (a) 中不同缓解策略下的训练损失看起来没有区别，但最大与中位数比率（max-to-median ratio）能够可靠地揭示潜在的不稳定性。正如 (b) 和 (c) 子图所示，激活裁剪确保了内部范数的稳定轨迹，而仅靠权重裁剪则无法防止异常专家的再次出现。因此，我们将每专家激活范数的最大与中位数比率确立为监控训练稳定性的稳健且必要的指标。

The activation blow-up is driven by several factors. We observe that high-frequency bi-grams can trigger expert specialization. When using pre-norm [76, 77], a single expert can amplify its output boundlessly and dominate the final output norm, leading to near-deterministic prediction behavior. This risk is exacerbated by SwiGLU [78], where strong alignment between the gate and up-projection branches produces sparse activations with extreme magnitudes. Muon further accelerates this collapse by amplifying persistent low-rank updates. A detailed analysis is provided in Appendix B.

> **译**：激活激增由几个因素驱动。我们观察到，高频双字词（bi-grams）会触发专家专业化。在使用预归一化（pre-norm）[76, 77] 时，单个专家可以无限制地放大其输出并主导最终的输出范数，从而导致近乎确定性的预测行为。这一风险因 SwiGLU [78] 而进一步加剧，其中门控分支和向上投影分支之间的强对齐会产生具有极端幅度的稀疏激活。Muon 通过放大持续的低秩更新，进一步加速了这种崩溃。附录 B 提供了详细分析。

### 4.2 Training Curriculum

The training proceeds from broad open-domain coverage to increasingly agentic and long-context specialization. We first pre-train at 4k context on a broad open-domain mixture to establish general-purpose capabilities, then anneal the mixture toward higher-quality knowledge and more software-development data (code, PRs, issues, and commits) while extending the context window to 32k . Next, a dedicated mid-training stage expands the context window from 32k to 128k to strengthen long-horizon reasoning and improve initialization for downstream post-training and agentic workloads. Overall, we train on approximately 17.6T tokens for pre-training and 750B tokens for mid-training.

> **译**：训练过程从广泛的开放域覆盖逐步过渡到日益智能体化（agentic）和长文本的专业化。我们首先在广泛的开放域混合数据上以 4k 上下文进行预训练，以建立通用能力，然后将混合数据退火（anneal）转向更高质量的知识和更多的软件开发数据（代码、PR、Issue 和 Commit），同时将上下文窗口扩展至 32k。接下来，专用的中期训练（mid-training）阶段将上下文窗口从 32k 扩大到 128k，以增强长程推理能力，并为下游后训练和智能体工作负载改善初始化。总体而言，我们在大约 17.6T 的 Token 上进行了预训练，并在 750B 的 Token 上进行了中期训练。

#### 4.2.1 Data Mixture

Our corpus combines general open-domain data with agentic-oriented data. We summarize the key sources below, more details can be refered in Appendix C.

> **译**：我们的语料库将通用开放域数据与面向智能体的数据结合起来。我们在下方总结了主要来源，更多详情可参考附录 C。

General Knowledge Data.

> **译**：通用知识数据。

To support broad world knowledge, we build StepCrawl (Appendix C.1.1), an in-house crawling and curation infrastructure beyond standard Common Crawl [79], to harvest trillions of high-quality tokens at scale from web pages (HTML) and book-/document-like sources (ePub/PDF). All content is processed with multi-stage quality filtering, site/category tagging, deduplication, and sanitization.

> **译**：为了支持广泛的世界知识，我们构建了 StepCrawl（附录 C.1.1），这是一个超越标准 Common Crawl [79] 的内部网页抓取与整理基础设施，用于从网页（HTML）和图书/文档类来源（ePub/PDF）大规模收集数万亿的高质量 Token。所有内容都经过了多阶段的质量过滤、网站/类别标记、去重和清洗。

Code Data.

Strong code capacity is foundational for agentic models. Our code corpus is curated and refined using a modified OpenCoder [80] pipeline. We relax filtering from a zero-tolerance policy to allowing 0–6 heuristic violations (Appendix C.2.1) per document, balancing quality and diversity, and upsample code-centric data during annealing and mid-training to strengthen agent-related programming.

> **译**：强大的代码能力是智能体模型的基础。我们的代码库使用修改后的 OpenCoder [80] 管道进行整理和精炼。我们放宽了将零容忍政策改为允许每个文档存在 0–6 次启发式违例（附录 C.2.1）的过滤标准，在质量和多样性之间取得了平衡，并在退火和中期训练期间上采样（upsample）以代码为中心的数据，以增强与智能体相关的编程能力。

PR/Issue/Commit Data.

> **译**：PR、Issue 和 Commit 数据。

To better match real software-engineering workflows, we curate a comprehensive PR/Issue/Commit dataset(Appendix C.2.2) from GitHub repositories with 10+ stars. This includes (1) Base Data validated against git diff (deduplicated against benchmarks [81, 14]); (2) PR-Dialogue Data derived from PR threads and commits using Agentless-style templates [82] for file localization and code repair; and (3) derivative software-engineering corpora used in mid-training and post-training.

> **译**：为了更好地匹配真实软件工程工作流，我们从具有 10+ Star 的 GitHub 仓库中整理了一个全面的 PR/Issue/Commit 数据集（附录 C.2.2）。这包括：(1) 经过 git diff 验证的基础数据（已针对基准测试 [81, 14] 进行去重）；(2) 使用 Agentless 风格的模板 [82] 从 PR 线程和 Commit 中派生的 PR 对话数据，用于文件定位和代码修复；以及 (3) 用于中期训练和后训练的衍生软件工程语料库。

Tool-Use and Reasoning Data.

> **译**：工具使用和推理数据。

To improve tool-use robustness and multi-step reasoning, we add synthetic and semi-synthetic data spanning math/code/science/general knowledge, and domain-specific samples targeting search agent, SWE agent, and tool execution. During mid-training, we further introduce long-context samples (natural long documents and long-form synthetic tasks) to reinforce planning and reasoning over extended contexts.

> **译**：为了提高工具使用的鲁棒性和多步推理能力，我们加入了涵盖数学、代码、科学和通用知识的合成及半合成数据，以及针对搜索智能体、SWE 智能体和工具执行的特定领域样本。在中期训练期间，我们进一步引入了长文本样本（自然长文档和长篇合成任务），以加强对扩展上下文的规划和推理。

#### 4.2.2 Schedule

Pre-training schedule.

> **译**：预训练调度。

Pre-training consists of two stages:

> **译**：预训练包含两个阶段：

- 1.

Pre-training Stage 1: Open-domain pre-training (14.6T tokens, 4k context). Broad open-domain training to maximize coverage and foundational capability.

> **译**：预训练阶段 1：开放域预训练（14.6T Token，4k 上下文）。进行广泛的开放域训练，以最大化覆盖范围和基础能力。

- 2.

Pre-training Stage 2: Annealing + long-context initialization (3T tokens, 4k to 32k context). We anneal the data mixture toward code and PR/Issue/Commit-centric sources, while increasing the share of higher-quality knowledge and reasoning-dense samples. This stage starts with 2T tokens at 4k context, then transitions to 1T tokens at 32k context under the same annealed mixture to initialize long-context training.

> **译**：预训练阶段 2：退火 + 长文本初始化（3T Token，4k 至 32k 上下文）。我们将数据混合退火转向代码以及以 PR/Issue/Commit 为中心的来源，同时增加高质量知识和推理密集型样本的比例。该阶段首先在 4k 上下文下处理 2T Token，然后在相同的退火混合数据下过渡到 32k 上下文下的 1T Token，以为长文本训练进行初始化。

Mid-training schedule.

> **译**：中期训练调度。

Mid-training also consists of two stages:

> **译**：中期训练也包含两个阶段：

- 1.

Mid-training Stage 1: Specialization at 32k (386B tokens, 32k context). We replay 81B tokens (21%) from pre-training to mitigate distribution shift and stabilize specialization, while emphasizing software-engineer and tool-use-centric mixtures.

> **译**：中期训练阶段 1：32k 下的专业化（386B Token，32k 上下文）。我们重放（replay）了来自预训练的 81B Token（占 21%），以减轻分布偏移并稳定专业化，同时强调以软件工程师和工具使用为中心的混合数据。

- 2.

Mid-training Stage 2: Long-context specialization (364B tokens, 128k context). We retain 10.5B replay tokens, and further specialize long-context capability with a mixture of synthetic long-horizon reasoning and natural long documents (selected from pre-training data with length >32>32k), plus domain-specific data for code agent, search agent, and tool-use.

> **译**：中期训练阶段 2：长文本专业化（364B Token，128k 上下文）。我们保留了 10.5B 的重放 Token，并通过合成长程推理与自然长文档（从长度大于 32k 的预训练数据中选出）的混合数据，以及用于代码智能体、搜索智能体和工具使用的特定领域数据，进一步专业化长文本能力。

#### 4.2.3 Hyper-Parameters

Pre-training hyper-parameters.

> **译**：预训练超参数。

We use the Muon optimizer [34] throughout pre-training, set weight decay to 0.1 and gradeint clip to 1.0. The learning rate is linearly warmed up from 0 to 2.5×10−42.5\times 10^{-4} over the first 2,000 steps and then cosine-decayed to 5×10−55\times 10^{-5} over Pre-training Stage 1. In Pre-training Stage 2, we apply a secondary cosine decay from 5×10−55\times 10^{-5} to 2×10−52\times 10^{-5} over the 4k portion (2T tokens) and keep the learning rate fixed at 2×10−52\times 10^{-5} for the 32k portion (1T tokens). The global batch size gradually increases from 4096 to 16384 over the first 400B tokens, and keeps 16384 in the remaining training, and is set to 2k for the 32k portion of annealing. The MTP loss weight is set to 0.3 in Pre-training Stage 1 and 0.1 in Pre-training Stage 2, following [29]. For loss-free load balancing, the bias update rate is 0.001 for the first 14.6T tokens and decays to 0.0 during annealing, and an EP-group balance loss with coefficient 0.001 is applied throughout pre-training. For RoPE [83], we use θ=10,000\theta=10{,}000 for both full attention and sliding window attention (SWA) during 4k training, and set θFull=1,000,000\theta_{\mathrm{Full}}=1{,}000{,}000 only for full attention and maintain θSWA=10,000\theta_{\mathrm{SWA}}=10{,}000 for the 32k portion of annealing.

> **译**：我们在预训练全过程中使用 Muon 优化器 [34]，将权重衰减（weight decay）设为 0.1，梯度裁剪（gradient clip）设为 1.0。学习率在最初的 2,000 步中从 0 线性预热至 \(2.5\times 10^{-4}\)，随后在预训练第一阶段（Pre-training Stage 1）以余弦衰减降至 \(5\times 10^{-5}\)。在预训练第二阶段（Pre-training Stage 2），我们在 4k 部分（2T tokens）应用从 \(5\times 10^{-5}\) 到 \(2\times 10^{-5}\) 的二次余弦衰减，并在 32k 部分（1T tokens）将学习率保持固定在 \(2\times 10^{-5}\)。全局批次大小在前 400B tokens 内从 4096 逐渐增加到 16384，并在其余训练中保持 16384，而在 32k 退火部分则设为 2k。仿照 [29]，MTP 损失权重在预训练第一阶段设为 0.3，在预训练第二阶段设为 0.1。对于无损负载均衡，前 14.6T tokens 的偏置更新率（bias update rate）为 0.001，并在退火阶段衰减至 0.0，同时在整个预训练过程中应用系数为 0.001 的 EP 组平衡损失。对于 RoPE [83]，在 4k 训练期间，全注意力（full attention）和滑动窗口注意力（SWA）均采用 \(\theta=10{,}000\)，仅在 32k 退火部分的完整注意力中将 \(\theta_{\mathrm{Full}}=1{,}000{,}000\)，同时保持 \(\theta_{\mathrm{SWA}}=10{,}000\)。

Mid-training hyper-parameters.

> **译**：中期训练超参数。

We continue to use Muon [34] during mid-training. We freeze the MoE router weights and disable the EP-group balance loss and fix the MTP loss weight to 0.1 for both mid-training stages. The learning rate is warmed up from 0 to 2×10−52\times 10^{-5} over the first 3% of iterations, kept constant in Mid-training Stage 1, and decayed to 7.3×10−67.3\times 10^{-6} in Mid-training Stage 2. For RoPE selective scaling, we set θFull=1,000,000\theta_{\mathrm{Full}}=1{,}000{,}000 at 32k (Mid-training Stage 1) and increase to θFull=5,000,000\theta_{\mathrm{Full}}=5{,}000{,}000 at 128k (Mid-training Stage 2), while keeping θSWA=10,000\theta_{\mathrm{SWA}}=10{,}000 throughout mid-training [84].

> **译**：在中期训练中，我们继续使用 Muon [34]。我们冻结 MoE 路由器权重，禁用 EP 组平衡损失，并在两个中期训练阶段中将 MTP 损失权重固定为 0.1。学习率在前 3% 的迭代中从 0 线性预热至 \(2\times 10^{-5}\)，在中期训练第一阶段保持恒定，并在中期训练第二阶段衰减至 \(7.3\times 10^{-6}\)。关于 RoPE 选择性缩放，我们在 32k（中期训练第一阶段）时设 \(\theta_{\mathrm{Full}}=1{,}000{,}000\)，在 128k（中期训练第二阶段）时增加至 \(\theta_{\mathrm{Full}}=5{,}000{,}000\)，同时在整个中期训练过程中保持 \(\theta_{\mathrm{SWA}}=10{,}000\) [84]。

## 5 Post-Training

In this section, we introduce a unified post-training recipe for large-scale Reinforcement Learning (RL), which begins with a unified Supervised Fine-Tuning (SFT) model. This framework enables consistent self-improvement by combining verifiable reward signals with human preference feedback, while maintaining stability even during large-scale off-policy training for Mixture-of-Experts (MoE) models. The process follows a two-phase approach similar to prior works [85, 2]. First, we construct Expert Models by enhancing the unified SFT baseline with domain-specific RL across Math, Code, STEM, Tool-use, Long Context Understanding, Human Preference, and Agentic Reasoning. These specialized experts are then distilled into a generalist model using Self-Distillation and Scalable RL, ensuring the final model remains competitive with specialized baselines across diverse tasks. By systematically alternating between targeted specialization and broad synthesis, we achieve robust generalization without compromising expert-level performance.

> **译**：在本节中，我们介绍了一种用于大规模强化学习（RL）的统一后训练配方，该配方从一个统一的监督微调（SFT）模型开始。该框架通过将可验证的奖励信号与人类偏好反馈相结合，实现了持续的自我改进，同时即使在混合专家（MoE）模型的大规模离线策略（off-policy）训练期间也能保持稳定性。该过程遵循类似于先前工作 [85, 2] 的两阶段方法。首先，我们在数学、代码、STEM、工具调用、长文本理解、人类偏好和智能体推理等领域引入特定领域的 RL，从而增强统一的 SFT 基线，构建专家模型。然后，这些专门的专家通过自我蒸馏（Self-Distillation）和可扩展 RL 蒸馏到通用模型中，确保最终模型在各种任务中与专门的基线保持竞争力。通过系统地在目标专业化和广泛的综合之间交替，我们在不损害专家级性能的情况下实现了稳健的泛化。

### 5.1 Expert Model Construction and Self-Distillation

We employ a two-stage SFT pipeline to build a robust foundation for subsequent RL. The first stage executes large-scale multi-domain SFT spanning Math, Code, STEM, Logic, General QA, Code Agent, Tool-use, Search Agent, and Long Context Understanding. Difficulty-aware filtering and strategic balancing are applied to foster broad agentic behaviors. The second stage explicitly maximizes reasoning density by injecting out-of-distribution (OOD) signals [86, 46], comprising ∼\sim30k expert-level chemistry trajectories and synthetic arithmetic tasks. This targeted exposure to distinct reasoning patterns unlocks latent capabilities within just three epochs, equipping the model with the sophisticated structural complexity necessary to initialize the subsequent domain-specific RL phase.

> **译**：我们采用两阶段 SFT 流水线为后续的 RL 奠定坚实的基础。第一阶段执行大规模多领域 SFT，涵盖数学、代码, STEM、逻辑、通用问答、代码智能体、工具调用、搜索智能体和长文本理解。应用难度感知过滤和策略平衡，以培养广泛的智能体行为。第二阶段通过注入分布外（OOD）信号 [86, 46] 显式最大化推理密度，包含约 3 万条专家级化学轨迹和合成算术任务。这种对不同推理模式的有针对性接触在仅仅三个周期内就释放了潜在能力，使模型具备了初始化后续特定领域 RL 阶段所需的复杂结构复杂度。

Following domain-specific RL, we consolidate the divergent expert capabilities into a unified student model, initialized from the mid-train checkpoint. In this phase, the expert models generate high-quality trajectories using a prompt distribution shared with the first-stage SFT corpus, offering a more stable and efficient alternative to direct RL integration. This approach employs rejection sampling to eliminate undesirable patterns such as language mixing or overthinking, centralizing expert knowledge into a single student model. By establishing this high-quality foundation, self-distillation significantly reduces the optimization burden on subsequent RL stages.

> **译**：在特定领域 RL 之后，我们将不同的专家能力合并到一个统一的学生模型中，该模型从中期训练检查点初始化。在此阶段，专家模型使用与第一阶段 SFT 语料库共享的提示分布生成高质量轨迹，为直接 RL 集成提供了更稳定、更高效的替代方案。该方法采用拒绝采样来消除诸如语言混合或过度思考等不良模式，将专家知识集中到单个学生模型中。通过建立这一高质量基础，自我蒸馏显著降低了后续 RL 阶段的优化负担。

Hyper-Parameters.

> **译**：超参数。

The Muon optimizer [34] is employed with a 3%3\% warmup and a cosine decay from 1.0×10−51.0\times 10^{-5} to 5.0×10−65.0\times 10^{-6}. We freeze the MoE router weights and disable the EP-group balance loss similar to mid-training. The SFT training is executed with an MTP loss weight of 0.1, a global batch size of 32, and a global sequence length of 128​k128\text{k}. Regarding Rotary Position Embeddings (RoPE) [83], we maintain θS​W​A=10,000\theta_{SWA}=10,000 and adjust θF​u​l​l=5,000,000\theta_{Full}=5,000,000 to accommodate the 128k context length [84].

> **译**：采用 Muon 优化器 [34]，具有 3% 的预热期以及从 \(1.0\times 10^{-5}\) 到 \(5.0\times 10^{-6}\) 的余弦衰减。类似于中期训练，我们冻结 MoE 路由器权重并禁用 EP 组平衡损失。SFT 训练执行时的 MTP 损失权重为 0.1，全局批次大小为 32，全局序列长度为 128k。关于旋转位置编码（RoPE）[83]，我们维持 \(\theta_{\mathrm{SWA}}=10{,}000\)，并调整 \(\theta_{\mathrm{Full}}=5{,}000{,}000\) 以适应 128k 的上下文长度 [84]。

### 5.2 Scalable RL

In RL for LLMs, we optimize a policy πθ\pi_{\theta} to maximize terminal rewards over trajectories τ=(s0,a0,…,sT)\tau=(s_{0},a_{0},\dots,s_{T}), where ata_{t} denotes the token generated at state sts_{t}. For reasoning tasks, however, this process faces severe instability arising from high gradient variance, further amplified by extremely long horizons and model scale (Figure 5 (2)). This variance primarily from infrastructure divergence between high-throughput inference engines and training frameworks, as well as the off-policy misalignment inherent to iterative updates. In such settings, importance sampling is inherently unstable, as minor token-level probability shifts compound into noisy gradients that impede convergence.

> **译**：在面向 LLM 的强化学习中，我们优化策略 \(\pi_{\theta}\) 以最大化轨迹 \(\tau=(s_0, a_0, \dots, s_T)\) 上的终端奖励，其中 \(a_t\) 表示在状态 \(s_t\) 生成的 token。然而，对于推理任务而言，由于高梯度方差，该过程面临着严重的训练不稳定问题，而极长的视界和模型规模（图 5 (2)）进一步放大了这一问题。这种方差主要源于高吞吐量推理引擎与训练框架之间的基础设施差异，以及迭代更新固有的离线策略不对齐。在此类设置中，重要性采样本质上是不稳定的，因为微小的 token 级概率偏移会复合为嘈杂的梯度，从而阻碍收敛。

Figure 5: Scalability comparison between MIS-PO and PPO on our internal model. (1) Efficiency: MIS-PO demonstrates superior sample efficiency, achieving higher reward plateaus with an accelerated convergence trend. (2) Stability: MIS-PO significantly stabilizes training dynamics by suppressing gradient noise and eliminating the large spikes in the policy gradient norm. (3) Exploration Persistence: MIS-PO exhibits slower entropy decay, enabling a better exploration–exploitation balance.

> **译**：图 5：MIS-PO 与 PPO 在我们内部模型上的可扩展性对比。(1) 效率：MIS-PO 表现出更优的样本效率，以加速的收敛趋势达到更高的奖励平台。(2) 稳定性：MIS-PO 通过抑制梯度噪声并消除策略梯度范数中的巨大尖峰，显著稳定了训练动态。(3) 探索持久性：MIS-PO 表现出更慢的熵衰减，从而实现了更好的探索与利用平衡。

#### 5.2.1 MIS-Filtered Policy Optimization (MIS-PO)

To address these stability challenges, we propose MIS-PO, a method inspired by Metropolis Independence Sampling (MIS) [39, 40]. We treat the inference policy as a proposal distribution and the training policy as the target, restricting updates to samples that remain sufficiently close to the target distribution. Unlike importance sampling, which scales gradients by bounded ratios and often suffers from high variance, MIS-PO applies binary masking to filter off-distribution samples and treats retained trajectories as effectively on-policy, resulting in significantly reduced gradient variance and stable optimization.

> **译**：为了解决这些稳定性挑战，我们提出了 MIS-PO，这是一种受大都市独立抽样（Metropolis Independence Sampling, MIS）[39, 40] 启发的Точ. 我们将推理策略视为提议分布（proposal distribution），将训练策略视为目标分布，并将更新限制在充分接近目标分布的样本上。与通过有界比率缩放梯度且通常遭受高方差之苦的重要性采样不同，MIS-PO 应用二元掩码来过滤分布外样本，并将保留的轨迹视为实质上的同策略（on-policy），从而显著降低了梯度方差并实现了稳定的优化。

Formally, we define a binary indicator function 𝕀(x)=𝟙[ρmin≤x≤ρmax]\mathbb{I}(x)=\mathbb{1}[\rho_{\min}\leq x\leq\rho_{\max}] and apply it at two distinct granularities. At the token level, the function filters the probability ratio xt=πθold​(at|st)/πθvllm​(at|st)x_{t}=\pi_{\theta_{\text{old}}}(a_{t}|s_{t})/\pi_{\theta_{\text{vllm}}}(a_{t}|s_{t}) to suppress localized mismatches between the training and inference policies [37]. At the trajectory level, we apply the same indicator to the geometric mean ratio ρ¯​(τ)=(∏txt)1T\bar{\rho}(\tau)=(\prod_{t}x_{t})^{\frac{1}{T}}, effectively discarding entire trajectories that have drifted significantly from the target distribution. The reformulated actor loss replaces continuous importance weights with these dual-level discrete masks:

> **译**：形式上，我们定义了一个二元指示函数 \(\mathbb{I}(x)=\mathbb{1}[\rho_{\min}\le x\le \rho_{\max}]\)，并将其应用于两个不同的粒度。在 token 级别，该函数过滤概率比率 \(x_t = \pi_{\theta_{\text{old}}}(a_t|s_t) / \pi_{\theta_{\text{vllm}}}(a_t|s_t)\)，以抑制训练策略和推理策略之间的局部失配 [37]。在轨迹级别，我们将相同的指示器应用于几何平均比率 \(\bar{\rho}(\tau) = (\prod_t x_t)^{\frac{1}{T}}\)，从而有效地丢弃了显著偏离目标分布的整个轨迹。重构后的动作损失用这些双级离散掩码代替了连续重要性权重：

 |  | ℒa​c​t​o​r=−𝔼τ∼πθvllm​[𝕀⁡(xt)⋅𝕀⁡(ρ¯​(τ))⋅log⁡πθ​(at|st)⋅A^t].\mathcal{L}_{actor}=-\mathbb{E}_{\tau\sim\pi_{\theta_{\text{vllm}}}}\left[\mathbb{I}(x_{t})\cdot\mathbb{I}(\bar{\rho}(\tau))\cdot\log\pi_{\theta}(a_{t}|s_{t})\cdot\hat{A}_{t}\right]. |  | (2)

By treating valid samples as effectively on-policy, this objective substantially reduces gradient variance for long-horizon reasoning tasks under a trust-region constraint. Figure 5 presents an ablation study over approximately 5,000 training steps, where MIS-PO exhibits significantly lower noise in the actor gradient norm than PPO, indicating improved scalability. More ablations are shown in Appendix D.2.3.

> **译**：通过将有效样本视为实际上在策略内（on-policy），该目标在信赖域约束下显著降低了长视界推理任务的梯度方差。图 5 展示了在约 5,000 个训练步上的消融实验，其中 MIS-PO 在行动者梯度范数上表现出明显低于 PPO 的噪声，表明扩展性得到了提升。更多消融实验见附录 D.2.3。

To further stabilize training dynamics, we employ several techniques: Truncation-Aware Value Bootstrapping[87] to correct the ambitious reward bias introduced by context-length truncation and Routing Confidence monitoring to predict instability specific to MoE architectures.

> **译**：为了进一步稳定训练动态，我们采用了几种技术：截断感知价值引导（Truncation-Aware Value Bootstrapping）[87]，用于修正由上下文长度截断引入的雄心勃勃的奖励偏差；以及路由置信度（Routing Confidence）监控，用于预测特定于 MoE 架构的不稳定性。

Truncation-Aware Value Bootstrapping.

> **译**：截断感知价值引导。

Assigning zero rewards to context-truncated trajectories conflates truncation with task failure. This ambiguity penalizes long-chain reasoning by failing to distinguish between incomplete and incorrect outcomes. To address this, we replace the zero reward with a bootstrapped value estimate of the final state, effectively treating truncation as a horizon interruption rather than a terminal failure. The modified reward for trajectory τi\tau_{i} is defined as:

> **译**：将零奖励分配给上下文被截断的轨迹，会将截断与任务失败混为一谈。这种模糊性未能区分不完整和不正确的结果，从而对长链推理造成了惩罚。为了解决这个问题，我们用最终状态的引导价值估计来取代零奖励，实际上将截断视为视界中断而非终止失败。轨迹 \(\tau_{i}\) 的修改后奖励定义为：

 |  | Ri^\displaystyle\hat{R_{i}} | ={Vϕ​(sT)if the response is truncated,Riotherwise.\displaystyle=\begin{cases}V_{\phi}(s_{T})&\text{if the response is truncated,}\\ R_{i}&\text{otherwise}.\end{cases} |  | (3)

Empirically, this truncation-aware value bootstrapping stabilizes training even at truncation rates as high as 20%, preventing the reward degradation typically triggered by incomplete trajectories [88, 89]. Ablation studies confirm that this technique is particularly beneficial for competition-level benchmarks, where long-horizon reasoning makes truncation effects most prevalent.

> **译**：从经验来看，这种截断感知价值引导即使在高达 20% 的截断率下也能稳定训练，防止了通常由不完整轨迹触发的奖励退化 [88, 89]。消融实验证实，该技术对于竞赛级基准测试特别有利，因为在这些测试中，长视界推理使得截断效应最为普遍。

Routing Confidence as a Stability Proxy.

> **译**：路由置信度作为稳定性的代理指标。

Recent studies [36, 38] bridge RL stability with MoE routing consistency. Building on this, we propose the Routing Confidence (Σk\Sigma_{k}) as a proxy for stability, which is the average probability mass of activated experts. Low Σk\Sigma_{k} implies high routing uncertainty, which amplifies the training-inference mismatch. Through preliminary experiments, we identify a distinct stability phase transition: models with low routing confidence are brittle and require extreme stabilization (e.g., Router Replay [36, 38, 1], strict on-policy updates [90]). In contrast, models with high routing confidence maintain robustness, enabling off-policy training without complex interventions.

> **译**：近期研究 [36, 38] 将强化学习的稳定性与 MoE 的路由一致性联系了起来。在此基础上，我们提出将路由置信度（\(\Sigma_{k}\)）作为稳定性的代理指标，它代表被激活专家的平均概率质量。\(\Sigma_{k}\) 较低意味着路由不确定性高，这会放大训练与推理之间的不匹配。通过初步实验，我们识别出了一个明显的稳定性相变：路由置信度较低的模型较为脆弱，需要极端稳固化手段（例如路由器重放 [36, 38, 1]、严格的在策略更新 [90]）。相比之下，路由置信度较高的模型能保持鲁棒性，从而能够在没有复杂干预的情况下进行离策略（off-policy）训练。

RL Training Dynamics.

> **译**：强化学习训练动态。

To provide a holistic view of our method, we illustrate the RL with verifiable rewards (RLVR) training dynamics and downstream evaluation improvements of Step 3.5 Flash in Figure 6. The steady rise in training rewards suggests a stable and effective learning process. Furthermore, Step 3.5 Flash achieves consistent performance gains across diverse evaluation benchmarks. Specifically, we observe substantial improvements of +3.2% on IMO-AnswerBench [91], +6.1% on CF-Div2-Stepfun-cpp (Appendix 8: our custom CodeForces222 https://codeforces.com/ Div.2 Benchmark), +10.6% on ARC-AGI-1 [92], and +3.4% on HLEtext\text{HLE}_{\text{text}}[93].

> **译**：为了全面展示我们的方法，我们在图 6 中阐述了 Step 3.5 Flash 的具可验证奖励的强化学习（RLVR）训练动态以及下游评估的改进。训练奖励的稳步上升表明了一个稳定且高效的学习过程。此外，Step 3.5 Flash 在各项不同的评估基准上都取得了持续的性能提升。具体而言，我们在 IMO-AnswerBench [91] 上观察到了 +3.2% 的显著提升，在 CF-Div2-Stepfun-cpp（附录 8：我们的自定义 CodeForces222 https://codeforces.com/ Div.2 基准测试）上提升了 +6.1%，在 ARC-AGI-1 [92] 上提升了 +10.6%，在 \(\text{HLE}_{\text{text}}\) [93] 上提升了 +3.4%。

Figure 6: RL training dynamics and cross-domain improvements of Step 3.5 Flash. RL drives steady reward growth (left) and delivers consistent accuracy boosts across multiple benchmarks (right).

> **译**：图 6：Step 3.5 Flash 的强化学习训练动态与跨域改进。强化学习推动了稳步的奖励增长（左图），并在多个基准测试中带来了持续的准确率提升（右图）。

#### 5.2.2 Reward System

We decouple the RL framework into RL with verifiable rewards (RLVR [94]) and RL with non-verifiable rewards (e.g., RLHF [95] ), each supported by a distinct reward tailored to its supervision characteristics.

> **译**：我们将强化学习框架解耦为具可验证奖励的强化学习（RLVR [94]）和具不可验证奖励的强化学习（例如 RLHF [95]），每种方法都由与其监督特征相适配的独特奖励支持。

Verifiable Rewards.

> **译**：可验证奖励。

For RLVR, each prompt is paired with a task-specific verifier that outputs a reward. The rule-based checkers are used for logic, instruction following, and code, while model-based verifiers are employed for STEM tasks. In ablation studies over 450 RL training steps on our internal model, using model-based verifiers for STEM tasks outperforms direct vanilla math-verify by an average of 2.0%; additional details are provided in Appendix D.2.2.

> **译**：对于 RLVR，每个提示词都与一个输出奖励的任务专用验证器配对。基于规则的检查器用于逻辑、指令遵循和代码，而基于模型的验证器则用于 STEM 任务。在我们内部模型上进行的 450 个 RL 训练步的消融实验中，针对 STEM 任务使用基于模型的验证器比直接采用常规的 math-verify 平均高出 2.0%；更多细节见附录 D.2.2。

Non-Verifiable Reward.

> **译**：不可验证奖励。

We address non-verifiable tasks using a pairwise generative reward model (GenRM [96]) that benchmarks responses against a fixed reference. GenRM is a reasoning model that outputs a confidence score indicating the likelihood of a response winning. This score is subsequently converted into a Bradley–Terry win rate [97] to serve as the reward signal. Length control is modeled within GenRM as a confidence score penalty and propagated to the win-rate reward, effectively suppressing excessive length growth during RL training. We further ensure robustness by assigning zero reward to responses with fabricated citations, overconfident claims, or language inconsistencies.

> **译**：我们使用对生成奖励模型（GenRM [96]）来处理不可验证任务，该模型将响应与固定参考进行基准对比。GenRM 是一个推理模型，它输出一个置信度分数，指示响应获胜的可能性。随后，该分数被转换为布雷德利-特里胜率（Bradley–Terry win rate [97]）作为奖励信号。长度控制在 GenRM 内部被建模为置信度分数惩罚并传播至胜率奖励，从而在 RL 训练期间有效地抑制了过度的长度增长。通过对包含虚构引用、过于自信的声明或语言不一致的响应赋予零奖励，我们进一步确保了鲁棒性。

Agent Reward.

Search tasks are evaluated using an LLM based on entity-matching scores. For report generation, a rubric-based LLM judge evaluates the research query, rubric specifications, and candidate reports, producing ternary judgments (satisfied, partially satisfied, unsatisfied) [98]. As the intermediate category often misaligns with expert preferences, we map the outputs to asymmetric binary rewards, yielding clearer learning signals and faster convergence toward expert-aligned behaviors.

> **译**：搜索任务使用基于实体匹配分数的 LLM 进行评估。对于报告生成，基于评估准则（rubric）的 LLM 评判员会评估研究查询、评估准则规范和候选报告，产生三元判定（满意、部分满意、不满意）[98]。由于中间类别往往与专家的偏好不匹配，我们将输出映射为非对称二元奖励，从而产生更清晰的学习信号，并加速向专家对齐行为的收敛。

GenRM Training and MetaRM.

> **译**：GenRM 训练与 MetaRM。

We initialize the GenRM by fine-tuning our SFT model with RM-specific prompts. For RL training, we use curated pairwise preference data with a logsigmoid loss similar to the scalar reward model formulation. To improve the robustness of GenRM, we penalize responses exhibiting spurious reasoning (i.e., correct preference derived from flawed logic) by integrating MetaRM, an additional verifier that reduces the training reward when such patterns are detected. In ablation studies spanning 200 RL training steps on our internal model, MetaRM-augmented GenRM outperforms vanilla GenRM by 0.5% - 3% on every benchmark.

> **译**：我们通过用 RM 专用提示词微调 SFT 模型来初始化 GenRM。对于 RL 训练，我们使用经过筛选的成对偏好数据以及类似于标量奖励模型公式的对数 sigmoid 损失（logsigmoid loss）。为了提高 GenRM 的鲁棒性，我们通过集成 MetaRM 惩罚表现出虚假推理（即从有缺陷的逻辑中得出正确的偏好）的响应，MetaRM 是一个额外的验证器，能够在检测到此类模式时降低训练奖励。在我们内部模型上跨越 200 个 RL 训练步的消融实验中，经 MetaRM 增强的 GenRM 在每个基准测试上都比常规 GenRM 优越 0.5% 到 3%。

#### 5.2.3 Hyper-Parameters

For rollout, we set both the sampling temperature and top-pp to 1.0 with a maximum sequence length of 128k tokens. Per generation, we sample 256 unique prompts with 16 responses each for reasoning tasks, 512 unique prompts with 8 responses each for human preference tasks, and 128 unique prompts with 8 responses each for tool-use tasks. After rollout, completed samples are partitioned into mini-batches and used for training over a single epoch, with 4 mini-batches for the actor and 12 mini-batches for the critic. Optimization is performed using the Muon optimizer with a weight decay of 0.1. The actor is trained with a learning rate of 2×10−62\times 10^{-6} and 20 warmup steps, while the critic uses a learning rate of 5×10−65\times 10^{-6} with 50 warmup steps. Following ORZ [90], we set both γ\gamma and λ\lambda to 1. We further adopt an unbiased KL loss [85] with a coefficient of 0.001 in the final stage. For Equation (2), the token-level and trajectory-level masking bounds are set to [0.5,2][0.5,2] and [0.996,1.001][0.996,1.001], respectively.

> **译**：对于 rollout，我们将采样温度和 top-p 均设为 1.0，最大序列长度为 128k token。在每次生成中，推理任务采样 256 个唯一提示词、每个提示词 16 个响应，人类偏好任务采样 512 个唯一提示词、每个提示词 8 个响应，工具使用任务采样 128 个唯一提示词、每个提示词 8 个响应。Rollout 结束后，完成的样本被划分为小批量（mini-batch），并在单个 epoch 内用于训练，其中 actor 使用 4 个 mini-batch，critic 使用 12 个 mini-batch。优化使用 Muon 优化器进行，权重衰减为 0.1。Actor 的训练学习率为 \(2\times 10^{-6}\)，带有 20 个预热步数；critic 的学习率为 \(5\times 10^{-6}\)，带有 50 个预热步数。参考 ORZ [90]，我们将 \(\gamma\) 和 \(\lambda\) 均设为 1。我们在最终阶段进一步采用系数为 0.001 的无偏 KL 损失 [85]。对于公式 (2)，token 级和轨迹级的掩码边界分别设为 \([0.5, 2]\) 和 \([0.996, 1.001]\)。

### 5.3 Data Synthesis & Curation

We construct a diverse and difficulty-balanced prompt pool by aggregating open-source data, synthetic generations, and user trajectories. A unified synthesis and curation pipeline is applied, combining strict global filtering with domain-specific refinement to maximize reasoning density. Data quality is ensured through a hybrid of rule-based heuristics and model-based fidelity checks. The resulting dataset contains 871k samples (7.23B tokens), with detailed statistics summarized in Table 3.

> **译**：我们通过聚合开源数据、合成生成数据和用户轨迹，构建了一个多样化且难度平衡的提示词池。应用了统一的合成与筛选流水线，将严格的全局过滤与特定领域的精炼结合起来，以最大化推理密度。通过基于规则的启发式方法和基于模型的保真度检查的混合方式来确保数据质量。最终的数据集包含 87.1 万个样本（72.3 亿个 token），详细统计数据总结在表 3 中。

 | Domain | Num Samples | Tokens | Corpus Contribution

 | Math | 68055 | 0.98B | 11.19%

 | Code | 86421 | 1.23B | 21.10%

 | STEM | 120399 | 0.55B | 6.31%

 | Logic | 93323 | 0.81B | 13.87%

 | General | 314495 | 0.80B | 9.16%

 | Code Agent | 37240 | 0.90B | 17.70%

 | Tool-use | 114507 | 0.76B | 8.72%

 | Search Agent | 20256 | 0.50B | 8.75%

 | Long Context | 15565 | 0.70B | 4.00%

 | Total | 870687 | 7.23B | 100.00%

Table 3: Data Statistics of first-stage SFT.

> **译**：表 3：第一阶段 SFT 的数据统计。

#### 5.3.1 General and Reasoning

Our training corpus aggregates community prompts, expert responses, and synthetic data from diverse open-source, including Mathematics[99, 100, 101, 102, 103, 104, 105, 106, 90, 107, 108, 109, 110], Coding[111, 112, 113], and Science and Open-ended QA[114, 115, 116, 117]. To maximize reasoning density, we employ a unified pipeline that couples strict global filtering with domain-specific refinement, enforcing quality via a hybrid of rule-based heuristics and model-based fidelity checks. Specifically, in mathematics, we ensure numerical stability through specialist-guided rejection sampling and synthetic large-number arithmetic. For programming, we prioritize offline executability by selecting rigorous algorithmic challenges while strictly purging RAG-related hallucinations. In particular, we mitigate the model’s tendency to falsely claim access to external search engines or pretend to retrieve online solutions. Furthermore, we restrict scientific data to unambiguous questions with unique, determinable solutions.

> **译**：我们的训练语料库汇集了社区提示词、专家响应以及来自各种开源渠道的合成数据，涵盖数学[99, 100, 101, 102, 103, 104, 105, 106, 90, 107, 108, 109, 110]、编程[111, 112, 113]以及科学和开放式问答[114, 115, 116, 117]。为了最大化推理密度，我们采用了一套统一的流水线，将严格的全局过滤与特定领域精炼相耦合，并通过基于规则的启发式方法和基于模型的保真度检查的混合机制来强制保证质量。具体而言，在数学领域，我们通过专家指导的拒绝采样和合成大数算术来确保数值稳定性；在编程领域，我们通过选择严格的算法挑战来优先保证离线可执行性，同时严格清除与RAG相关的幻觉，特别是缓解模型错误声称能够访问外部搜索引擎或假装检索在线解决方案的倾向；此外，我们将科学数据限制为具有唯一、可确定解的明确问题。

To enable generalization across practical scenarios, we expand open-source checkers333 https://github.com/allenai/open-instruct/tree/main/open_instruct/IFEvalG and augment samples with several real-world constraints. In parallel, we collect general prompts from open-source, synthetic, and user trajectories to form a diverse, difficulty-balanced pool. This process yields a high-fidelity dataset comprising millions of samples at the billion-token scale.

> **译**：为了使模型能够在实际场景中实现泛化，我们扩展了开源检查器333 https://github.com/allenai/open-instruct/tree/main/open_instruct/IFEvalG，并为样本补充了几个现实世界的约束条件。与此同时，我们从开源、合成以及用户轨迹中收集通用提示词，以构建一个多样化且难度平衡的池。这一过程产出了一个包含数百万个样本、规模达数十亿Token的高保真数据集。

#### 5.3.2 Generalized Tool Learning

We propose an execution-driven data generation framework for learning reliable tool-use behaviors in intelligent agents, addressing key limitations of existing synthetic pipelines such as data inconsistency, lack of verifiability, and model hallucinations. Instead of relying on random exploration [118, 119] or model-based simulation [5, 120], our approach decomposes tool-use behavior into atomic intents and models them using a finite state machine (FSM), explicitly separating abstract tool-call logic from parameterized execution constraints. Data is generated through a sample–execute–verify loop with rejection sampling, where all candidate trajectories are executed in real environments and validated by deterministic feedback, ensuring fidelity and eliminating hallucinated behaviors. By compositionally combining atomic intents, the framework supports scalable generation of complex, controllable tool-use scenarios. Using this paradigm, we construct over 100K high-quality trajectories totaling billions of tokens, providing precise supervision for tool-based planning, reasoning, and execution.

> **译**：我们提出了一种用于学习智能体可靠工具使用行为的执行驱动数据生成框架，以解决现有合成流水线中的关键局限性，例如数据不一致、缺乏可验证性以及模型幻觉。我们的方法没有依赖随机探索[118, 119]或基于模型的模拟[5, 120]，而是将工具使用行为分解为原子意图，并使用有限状态机（FSM）对其进行建模，显式地将抽象的工具调用逻辑与参数化的执行约束相分离。数据通过带有拒绝采样的“采样-执行-验证”循环生成，其中所有候选轨迹都在真实环境中执行并由确定性反馈进行验证，从而确保保真度并消除幻觉行为。通过组合式地结合原子意图，该框架支持对复杂、可控的工具使用场景进行可扩展生成。利用这一范式，我们构建了超过10万条总计数十亿Token的高质量轨迹，为基于工具的规划、推理和执行提供了精确的监督。

#### 5.3.3 Code Agents

Code agents can self-improve through a closed-loop intervention between verifiable environment construction and solution generation, where executable feedback continuously refines both capabilities. We treat environment construction as a first-class capability alongside bug fixing and feature implementation, synthesizing it under verifiable reward signals. To this end, we develop a specialized agentic pipeline evolved from the SWE-factory [121] framework, incorporating a cross-task memory pool that retrieves historical build successes as few-shot demonstrations and a loop-detection mechanism to prevent redundant exploration. This pipeline achieves a 40% environment-building success rate, forming a positive feedback loop for model self-evolution through dense supervision from construction trajectories, including shell commands and error recovery. To further improve signal quality, we normalize environment construction trajectories by abstracting and masking transient failures and redundant execution patterns that do not contribute to the final resolution. The bootstrapped environments function as dynamic testbeds, leveraging execution feedback and unit tests to generate high-quality synthetic data and reward signals for continuous alignment. Empirically, we observe a bidirectional transfer: construction expertise accelerates coding performance, while coding within these environments further improves construction accuracy, as shown in DockSmith [122]. Leveraging this evolution pipeline, we curate 50k verified environments spanning over 15k GitHub repositories and more than 20 programming languages. This diverse collection captures a broad spectrum of real-world scenarios, providing a robust foundation for training generalist code agents. Furthermore, we incorporate several prominent open-source environments, including SWE-smith [123], SWE-Gym [124], R2E-Gym [125], SWE-rebench [126], and SETA [127].

> **译**：代码智能体可以通过可验证环境构建与解法生成之间的闭环干预来实现自我提升，其中可执行反馈持续精炼这两项能力。我们将环境构建视为与Bug修复和功能实现同等重要的一流能力，并在可为此提供可验证奖励信号的情况下对其进行合成。为此，我们开发了一个从SWE-factory[121]框架演变而来的专用智能体流水线，其中包含一个检索历史构建成功作为少样本演示的跨任务内存池，以及一个用于防止冗余探索的循环检测机制。该流水线实现了40%的环境构建成功率，通过来自构建轨迹（包括Shell命令和错误恢复）的密集监督，为模型的自我演化形成了正向反馈循环。为了进一步提高信号质量，我们通过抽象和屏蔽对最终解决没有贡献的瞬态失败和冗余执行模式，对环境构建轨迹进行了规范化。这些自举环境充当了动态测试平台，利用执行 feedback 和单元测试来生成高质量的合成数据和奖励信号，以实现持续对齐。从经验上讲，我们观察到了双向迁移：构建专长能够加速编程性能，而在这些环境中进行编程则能进一步提高构建准确性，正如在DockSmith[122]中展示的那样。利用这个演化流水线，我们策划了涵盖15000多个GitHub仓库和20多种编程语言的5万个经过验证的环境。这一多样化的集合捕获了广泛的现实世界场景，为训练通用的代码智能体奠定了坚实的基础。此外，我们纳入了几个著名的开源环境，包括SWE-smith[123]、SWE-Gym[124]、R2E-Gym[125]、SWE-rebench[126]和SETA[127]。

#### 5.3.4 Search and Research Agents

To facilitate advanced information-seeking, our pipeline integrates graph-based and multi-document synthesis to enforce multi-hop reasoning. By performing topological expansions on knowledge graphs (e.g., Wikidata5m [128]) and simulating cross-website browsing trajectories, we generate data that reflects real-world research complexity. Crucially, to guarantee the necessity of external retrieval, we validate generated queries against DeepSeek-R1 [129], systematically excluding instances solvable by this strong reasoning model without tool interaction. The resulting trajectories are refined through a structured report generation pipeline [98] that enforces rigorous instruction compliance and structural integrity. Specifically, we enforce strict adherence to preset research plans, discarding any trajectories that deviate from the structure. Subsequently, valid outputs undergo iterative cleaning via model-based judgers and heuristic rules to resolve fine-grained issues such as informal writing, temporal hallucinations, and mixed-language artifacts. This end-to-end approach achieves industry-leading performance on the ResearchRubrics[21] benchmark.

> **译**：为了促进高级信息搜寻，我们的流水线整合了基于图和多文档的合成以强制实现多跳推理。通过对知识图谱（例如Wikidata5m[128]）执行拓扑扩展并模拟跨网站浏览轨迹，我们生成了反映现实世界研究复杂性的数据。至关重要的是，为了保证外部检索的必要性，我们对照DeepSeek-R1[129]验证了生成的查询，系统地排除了无需与工具交互即可被该强推理模型解决的实例。生成的轨迹通过一个结构化的报告生成流水线[98]进行精炼，该流水线强制执行严格的指令遵循和结构完整性。具体而言，我们强制严格遵守预设的研究计划，丢弃任何偏离该结构的轨迹。随后，有效输出经过基于模型的评判器和启发式规则的迭代清理，以解决精细化问题，例如非正式写作、时间幻觉和混合语言工件。这种端到端的方法在ResearchRubrics[21]基准测试中取得了业界领先的性能。

### 5.4 Agent Infrastructure

Reasoning with Tool-Use Template Design.

> **译**：带工具使用模板设计的推理。

To effectively integrate reasoning and agentic capabilities into a single foundation model, it is crucial to determine the appropriate templates for the thinking process and tool usage. Regarding the reasoning template, we evaluate three management strategies. The approach of discarding reasoning history at every turn [129], while incentivizing independent generation, leads to task failure in long-horizon tasks(e.g., coding sessions exceeding 100 turns). Conversely, retaining the full reasoning history incurs prohibitive context consumption, which rapidly saturates the model’s capacity and blocks subsequent tool invocations. To resolve this, we adopt a selective retention strategy: preserving reasoning traces exclusively for the tool-use trajectory triggered by the most recent user instruction. This design achieves an optimal trade-off between reasoning coherence and context efficiency, a practice aligned with recent frontier models [130, 85]. Regarding the tool-use template, we compared the prevalent JSON and XML formats. The rigid syntax of JSON, including escape sequences and delimiters, frequently induces parsing errors in small, under-trained models. In contrast, the XML format allows for flat string output with significantly lower grammatical overhead. Therefore, we select the XML format to ensure robustness in complex, real-world agentic coding scenarios.

> **译**：为了将推理和智能体能力有效地整合到单一的基础模型中，确定用于思考过程和工具使用的适当模板至关重要。关于推理模板，我们评估了三种管理策略。在每轮丢弃推理历史的方法[129]虽然能激励独立生成，但在长视野任务（例如超过100轮的编程会话）中会导致任务失败。相反，保留完整的推理历史会产生过高的上下文消耗，从而迅速饱和模型容量并阻止后续的工具调用。为了解决这个问题，我们采用了一种选择性保留策略：仅为由最近的用户指令触发的工具使用轨迹保留推理痕迹。这种设计在推理连贯性与上下文效率之间实现了最优权衡，这一实践与近期的前沿模型[130, 85]保持一致。关于工具使用模板，我们比较了主流的JSON和XML格式。JSON刚性的语法（包括转义序列和分隔符）经常在小型、训练不足的模型中引发解析错误。相比之下，XML格式允许扁平的字符串输出，且具有显著更低的语法开销。因此，我们选择XML格式以确保在复杂、现实世界的智能体编程场景中的鲁棒性。

Scalable Code Agent Infrastructure.

> **译**：可扩展的代码智能体基础架构。

Our integrated architecture focuses on scalable session management and cross-framework generalization to facilitate high-throughput agentic coding. Central to this is a proprietary Session-Router that orchestrates container lifecycles via Kubernetes and ensures interaction consistency through Tmux. This architecture supports thousands of concurrent environments with seamless state persistence, eliminating the need for manual, scaffold-specific Docker configurations. To ensure high generalization across diverse agentic workflows, we trained the model to adapt to a wide spectrum of interaction frameworks, ranging from academic standards (e.g., OpenHands [131], SWE-agent [132], and Terminus-2 [16]) to enterprise grade protocols (e.g., Kilocode [133], Roocode [134], and ClaudeCode [135]). By exposing the model to these varied interaction paradigms during training, we effectively prevent it from overfitting to specific pipeline patterns, ensuring it remains robust regardless of the underlying execution environment.

> **译**：我们的集成架构侧重于可扩展的会话管理和跨框架泛化，以支持高吞吐量的智能体编程。其核心是一个专有的会话路由器（Session-Router），通过 Kubernetes 协调容器生命周期，并通过 Tmux 确保交互的一致性。该架构支持数千个并发环境并实现无缝的状态持久化，消除了对手动、特定脚手架 Docker 配置的需求。为了确保在各种智能体工作流中具有高度泛化能力，我们训练模型以适应广泛的交互框架，从学术标准（例如 OpenHands [131]、SWE-agent [132] 和 Terminus-2 [16]）到企业级协议（例如 Kilocode [133]、Roocode [134] 和 ClaudeCode [135]）。通过在训练期间让模型接触这些多样化的交互范式，我们有效地防止了其对特定流水线模式过拟合，从而确保无论底层执行环境如何，它都能保持稳健。

## 6 Evaluations

### 6.1 Pre-training Evaluations

 | Benchmark | # Shots | Step 3.5 FlashBase | MiMo-V2 FlashBase | GLM-4.5Base | DeepSeek V3.1Base | DeepSeek V3.2Exp Base | Kimi-K2Base

 | # Activated Params | - | 11B | 15B | 32B | 37B | 37B | 32B

 | # Total Params | - | 196B | 309B | 355B | 671B | 671B | 1043B

 | General

 | BBH | 3-shot | 88.2 | 88.5 | 86.2 | 88.2†\dagger | 88.7†\dagger | 88.7

 | MMLU | 5-shot | 85.8 | 86.7 | 86.1 | 87.4†\dagger | 87.8†\dagger | 87.8

 | MMLU-Redux | 5-shot | 89.2 | 90.6 | New A | 90.0†\dagger | 90.4†\dagger | 90.2

 | MMLU-Pro | 5-shot | 62.3 | 73.2 | New A | 58.8†\dagger | 62.1†\dagger | 69.2

 | HellaSwag | 10-shot | 90.2 | 88.5 | 87.1 | 89.2†\dagger | 89.4†\dagger | 94.6

 | WinoGrande | 5-shot | 79.1 | 83.8 | New A | 85.9†\dagger | 85.6†\dagger | 85.3

 | GPQA | 5-shot | 41.7 | 43.5* | 33.5* | 43.1* | 37.3* | 43.1*

 | SuperGPQA | 5-shot | 41.0 | 41.1 | - | 42.3†\dagger | 43.6†\dagger | 44.7

 | SimpleQA | 5-shot | 31.6 | 20.6 | 30.0 | 26.3†\dagger | 27.0†\dagger | 35.3

 | Mathematics

 | GSM8K | 8-shot | 88.2 | 92.3 | 87.6 | 91.4†\dagger | 91.1†\dagger | 92.1

 | MATH | 4-shot | 66.8 | 71.0 | 62.6 | 62.6†\dagger | 62.5†\dagger | 70.2

 | Code

 | HumanEval | 3-shot | 81.1 | 77.4* | 79.8* | 72.5* | 67.7* | 84.8*

 | MBPP | 3-shot | 79.4 | 81.0* | 81.6* | 74.6* | 75.6* | 89.0*

 | HumanEval+ | 0-shot | 72.0 | 70.7 | New A | 64.6†\dagger | 67.7†\dagger | New A

 | MBPP+ | 0-shot | 70.6 | 71.4 | New A | 72.2†\dagger | 69.8†\dagger | New A

 | MultiPL-E HumanEval | 0-shot | 67.7 | 59.5 | New A | 45.9†\dagger | 45.7†\dagger | 60.5

 | MultiPL-E MBPP | 0-shot | 58.0 | 56.7 | New A | 52.5†\dagger | 50.6†\dagger | 58.8

 | Chinese

 | C-EVAL | 5-shot | 89.6 | 87.9 | 86.9 | 90.0†\dagger | 91.0†\dagger | 92.5

 | CMMLU | 5-shot | 88.9 | 87.4 | New A | 88.8†\dagger | 88.9†\dagger | 90.9

 | C-SimpleQA | 5-shot | 63.2 | 61.5 | 70.1 | 70.9†\dagger | 68.0†\dagger | 77.6

Table 4: Pre-training evaluation results. * denotes cases where the original score was unavailable; we report results evaluated under the same test conditions as Step 3.5 Flash for fair comparison. †\dagger indicates Deepseek scores quoted from the MiMo-V2-Flash report [30].Evaluation Setup.

> **译**：表 4：预训练评估结果。* 表示原始分数不可用的情况；为了进行公平比较，我们报告了在与 Step 3.5 Flash 相同的测试条件下评估的结果。† 指引自 MiMo-V2-Flash 报告 [30] 的 Deepseek 分数。评估设置。

We evaluate Step 3.5 Flash on a series of benchmarks, encompassing various capabilities: (1) General language understanding and reasoning, including BBH [136], MMLU [137], MMLU-Redux [138], MMLU-Pro [139], HellaSwag [140], WinoGrande [141], GPQA [142], SuperGPQA [143], and SimpleQA [144]. (2) Mathematics reasoning, including GSM8K [145] and MATH [146]. (3) Coding, including HumanEval [147], MBPP [148], HumanEval+, MBPP+ [149] and MultiPL-E [150]. (4) Chinese understanding, including C-Eval [151], CMMLU [152], and C-SimpleQA [153].

> **译**：我们在系列基准测试上评估了 Step 3.5 Flash，涵盖了各项能力：(1) 通用语言理解与推理，包括 BBH [136]、MMLU [137]、MMLU-Redux [138]、MMLU-Pro [139]、HellaSwag [140]、WinoGrande [141]、GPQA [142]、SuperGPQA [143] 和 SimpleQA [144]。(2) 数学推理，包括 GSM8K [145] 和 MATH [146]。(3) 编程，包括 HumanEval [147]、MBPP [148]、HumanEval+、MBPP+ [149] 和 MultiPL-E [150]。(4) 中文理解，包括 C-Eval [151]、CMMLU [152] 和 C-SimpleQA [153]。

Evaluation Results.

> **译**：评估结果。

Table 4 summarizes the pre-training evaluation of Step 3.5 Flash across general reasoning, mathematics, code, and Chinese benchmarks. Despite activating only 11B parameters (196B total), Step 3.5 Flash remains broadly competitive with substantially larger sparse baselines (15–37B activated; 309–1043B total), demonstrating a strong accuracy–efficiency trade-off. On core general benchmarks, Step 3.5 Flash achieves 88.2 on BBH (within 0.5 of the best) and 85.8 on MMLU. Notably, Step 3.5 Flash reaches 31.6 on SimpleQA, outperforming DeepSeek-V3.2-Exp Base (27.0) while using only 196B total parameters versus 671B (i.e., ∼\sim3.4×\times total parameters), highlighting stronger capability density per parameter budget. Step 3.5 Flash further demonstrates strong coding capabilities, including 81.1 on HumanEval, 67.7 on MultiPL-E HumanEval and 58.0 on MultiPL-E MBPP. Overall, these results show that Step 3.5 Flash delivers high strong performance per activated compute, providing a solid foundation for downstream reasoning and agentic post-training.

> **译**：表 4 总结了 Step 3.5 Flash 在通用推理、数学、代码和中文基准上的预训练评估情况。尽管仅激活了 11B 参数（总计 196B），但 Step 3.5 Flash 与规模大得多的稀疏基线模型（激活 15–37B；总计 309–1043B）相比依然具有广泛的竞争力，展现出极强的准确率与效率权衡。在核心通用基准上，Step 3.5 Flash 在 BBH 上取得了 88.2 分（与最佳成绩相差在 0.5 以内），在 MMLU 上取得了 85.8 分。值得注意的是，Step 3.5 Flash 在 SimpleQA 上达到了 31.6 分，超越了 DeepSeek-V3.2-Exp Base（27.0 分），而其总参数量仅为 196B 对比 671B（即约为总参数量的 \(\sim 3.4\times\)），凸显出更强的单参数预算能力密度。Step 3.5 Flash 进一步展现出强大的编程能力，包括 HumanEval 上的 81.1 分、MultiPL-E HumanEval 上的 67.7 分以及 MultiPL-E MBPP 上的 58.0 分。总体而言，这些结果表明 Step 3.5 Flash 在每单位激活计算量下提供了极高的强大性能，为下游推理和智能体后训练奠定了坚实的基础。

### 6.2 Post-training Evaluations

We evaluate Step 3.5 Flash on representative benchmarks, including the reasoning oritend HLE (text subset) [154], MMLU-Pro [139], GPQA-Diamond [142], AIME2025 [10], HMMT [11], IMO-AnswerBench [91]; the coding related LiveCodeBench-v6 (2024.08-2025.05) [12], CF-Div2-Stepfun444 https://huggingface.co/datasets/stepfun-ai/CF-Div2-Stepfun, SWE-Bench Verified [13] and SWE-Bench Multilingual [14]; the agent series τ2\tau^{2}-Bench [15], Terminal-Bench 2.0 [16], GAIA [19], BrowseComp [17], xbench-DeepSearch [20], BrowseComp-zh [18], and ResearchRubrics[21]; the general related ArenaHard v2 [155], IFBench [156] and MultiChallenge [157]; and the long-context related LongBench v2 [158], MRCR [159]555 https://huggingface.co/datasets/openai/mrcr, FRAMES [160] and RepoQA [161].

> **译**：我们在具有代表性的基准测试上评估了 Step 3.5 Flash，包括侧重推理的 HLE（文本子集）[154]、MMLU-Pro [139]、GPQA-Diamond [142]、AIME2025 [10]、HMMT [11]、IMO-AnswerBench [91]；编程相关的 LiveCodeBench-v6 (2024.08-2025.05) [12]、CF-Div2-Stepfun444（https://huggingface.co/datasets/stepfun-ai/CF-Div2-Stepfun）、SWE-Bench Verified [13] 和 SWE-Bench Multilingual [14]；智能体系列的 \(\tau^{2}\)-Bench [15]、Terminal-Bench 2.0 [16]、GAIA [19]、BrowseComp [17]、xbench-DeepSearch [20]、BrowseComp-zh [18] 和 ResearchRubrics [21]；通用相关的 ArenaHard v2 [155]、IFBench [156] 和 MultiChallenge [157]；以及长文本相关的 LongBench v2 [158]、MRCR [159] 555（https://huggingface.co/datasets/openai/mrcr）、FRAMES [160] 和 RepoQA [161]。

We further investigate the test-time scaling properties of Step 3.5 Flash on reasoning, general, and long-context benchmarks by adopting the Parallel Coordinated Reasoning (PaCoRe) paradigm [42]. Leveraging Step 3.5 Flash’s extreme inference efficiency, this approach decouples reasoning capacity from context limitations by launching parallel reasoning trajectories and synthesizing their insights into higher-fidelity solutions via multi round coordination. Specifically, we employ a multi-round PaCoRe trajectory configuration as K→=[4,4,4,4]\vec{K}=[4,4,4,4], yielding significant gains across benchmarks.

> **译**：我们通过采用并行协同推理（PaCoRe）范式 [42]，进一步研究了 Step 3.5 Flash 在推理、通用和长上下文基准上的测试期扩展（test-time scaling）特性。利用 Step 3.5 Flash 极高的推理效率，该方法通过启动平行的推理轨迹，并经由多轮协同将它们的洞察合成为更高保真度的解决方案，从而将推理能力与上下文限制解耦。具体而言，我们采用了多轮 PaCoRe 轨迹配置 \(\vec{K} = [4,4,4,4]\)，在各项基准测试中均取得了显著的性能提升。

We maintain a maximum sequence length of 256k, using the default decoding configuration with decoding temperature and top-p of 1.0. And we apply YaRN [162] with a scaling factor of 2.0 on top of the original 128k positional embeddings, restricting it to full-attention layers only. We report pass@1 accuracy for all approaches based on average performance of multiple independent generations per problem: 64 for AIME 2025, HMMT 2025 Feb., and HMMT 2025 Nov.; 8 for IMO-AnswerBench, LiveCodeBench, GPQA-Diamond, and MultiChallenge; 1 for HLE and 4 runs for all other benchmarks. More details are provided in Appendix E.2.

> **译**：我们维持 256k 的最大序列长度，使用默认的解码配置，解码温度和 top-p 均为 1.0。并且我们在原有的 128k 位置嵌入之上应用了缩放因子为 2.0 的 YaRN [162]，并将其严格限制在全注意力层（full-attention layers）中。对于基于每个问题多个独立生成结果的平均性能的所有方法，我们均报告 pass@1 准确率：AIME 2025、HMMT 2025 年 2 月和 HMMT 2025 年 11 月为 64 次；IMO-AnswerBench、LiveCodeBench、GPQA-Diamond 和 MultiChallenge 为 8 次；HLE 为 1 次，其余所有基准测试均为 4 次运行。更多详情请参见附录 E.2。

Evaluation Results.

> **译**：评估结果。

Table 5 presents a comprehensive comparison of Step 3.5 Flash against a broad set of strong baselines across reasoning, code agents, general agents, long-context understanding, and general capability benchmarks. Despite activating only 11B parameters (196B total), Step 3.5 Flash demonstrates strong performance across a wide range of tasks, particularly excelling on reasoning-intensive benchmarks such as AIME 2025, HMMT 2025 Feb., HMMT 2025 Nov., IMO-AnswerBench, and LiveCodeBench-v6. It consistently outperforms open-source models with larger parameter counts and achieves performance on par with frontier models such as GPT-5.2 xHigh and Gemini 3.0 Pro. Notably, Step 3.5 Flash achieves strong results on agentic evaluations, including SWE-Bench Verified, Terminal-Bench 2.0, BrowseComp (with Context Manager), GAIA, and τ2\tau^{2}-Bench, highlighting robust tool-use and long-horizon decision-making capabilities.

> **译**：表 5 全面展示了 Step 3.5 Flash 在推理、代码智能体、通用智能体、长文本理解以及通用能力基准上与广泛的强大基线模型的对比。尽管仅激活了 11B 参数（总计 196B），但 Step 3.5 Flash 在广泛的任务中展现出强劲的性能，特别是在 AIME 2025、HMMT 2025 年 2 月、HMMT 2025 年 11 月、IMO-AnswerBench 和 LiveCodeBench-v6 等密集推理基准上表现卓越。它持续超越参数量更大的开源模型，并取得了与 GPT-5.2 xHigh 和 Gemini 3.0 Pro 等前沿模型比肩的性能。值得注意的是，Step 3.5 Flash 在智能体评估中取得了优异的成绩，包括 SWE-Bench Verified、Terminal-Bench 2.0、BrowseComp（配备上下文管理器）、GAIA 和 \(\tau^{2}\)-Bench，凸显出其稳健的工具调用和长视野决策能力。

 | Benchmark | Step 3.5 FlashVanillaPaCoRe | MiniMaxM2.1 | MiMo V2Flash | GLM4.7 | DeepSeekV3.2 | Kimi K2.5 | Gemini3.0 Pro | ClaudeOpus4.5 | GPT-5.2xHigh

 | # Activated params | 11B | 10B | 15B | 32B | 37B | 32B | - | - | -

 | # Total params | 196B | 230B | 309B | 355B | 671B | 1T | - | - | -

 | Reasoning

 | AIME 2025 | 97.3 | 99.9 | 83.0 | 95.1* | 95.7 | 93.1 | 96.1 | 95.0 | 92.8 | 100.0

 | HMMT 2025 Feb. | 98.4 | 100.0 | 71.0* | 95.4* | 97.1 | 92.5 | 95.4 | 97.5†\dagger | 92.9†\dagger | 99.4

 | HMMT 2025 Nov. | 94.0 | 97.8 | 74.3* | 91.0* | 93.5 | 90.2 | 91.1 | 94.5†\dagger | 91.7* | 97.1*

 | IMO-AnswerBench | 85.4 | 88.8 | 60.4* | 80.9* | 82.0 | 78.3 | 81.8 | 83.3†\dagger | 84.0†\dagger | 86.3†\dagger

 | LiveCodeBench-v6 | 86.4 | 88.9 | 75.4* | 81.6* | 84.9 | 83.3 | 85.0 | 90.7†\dagger | 84.8†\dagger | 87.7†\dagger

 | CF-Div2-Stepfun-cpp | 86.1 | 93.3 | 59.0* | 46.9* | 74.1* | 81.6* | 73.6* | 83.5* | 72.2* | -

 | MMLU-Pro | 84.4 | 84.8 | 88.0 | 84.9 | 84.3 | 85.0 | 87.1 | 90.1†\dagger | 89.5†\dagger | 87.4†\dagger

 | GPQA-Diamond | 83.5 | 85.0 | 83.0 | 84.1* | 85.7 | 82.4 | 87.6 | 91.9 | 87.0 | 92.4

 | HLEtext\text{HLE}_{\text{text}} | 23.1 | 27.9 | 22.2 | 22.1 | 24.8 | 25.1 | 31.5 | 37.7†\dagger | 30.8†\dagger | 35.5†\dagger

 | Code Agent

 | SWE Verified | 74.4 | New A | 74.0 | 73.4 | 73.8 | 73.1 | 76.8 | 76.2 | 80.9 | 80.0

 | SWE Multilingual | 67.4 | New A | 72.5 | 71.7 | 66.7 | 70.2 | 73.0 | 65.0†\dagger | 77.5†\dagger | 72.0†\dagger

 | Terminal-Bench 2.0 | 51.0 | New A | 47.9 | 38.5 | 41.0 | 46.4 | 50.8 | 56.9†\dagger | 59.3†\dagger | 54.0†\dagger

 | General Agent

 | BrowseComp | 51.6 | New A | 47.4 | 45.4 | 52.0 | 51.4 | 60.6 | 37.8†\dagger | 37.0†\dagger | New A

 | BrowseComp (w. Ctx Manage) | 69.0 | New A | 62.0 | 58.3 | 67.5 | 67.6 | 74.9 | 59.2†\dagger | 57.8†\dagger | 65.8

 | BrowseComp-ZH | 66.9 | New A | 47.8* | 51.2* | 66.6 | 65.0 | 62.3* | 66.8* | 62.4* | 76.1*

 | GAIA | 84.5 | New A | 64.3* | 78.2* | 61.9* | 75.1* | 75.9* | 76.6* | 76.1* | 83.5*

 | xbench-DeepSearch-2505 | 83.7 | New A | 68.7* | 69.3* | 72.0* | 78.0* | 76.7* | 78.3* | 77.0* | 83.0*

 | xbench-DeepSearch-2510 | 56.3 | New A | 43.0* | 44.0* | 52.3* | 55.7* | 40.0†\dagger | 57.7* | 59.3* | 67.0*

 | ResearchRubrics | 65.3 | New A | 60.2* | 54.3* | 62.0* | 55.8* | 59.5* | 50.1* | 61.6* | 57.8*

 | τ2\tau^{2}-Bench | 88.2 | New A | 86.6* | 84.1* | 87.4 | 85.2* | 85.4* | 90.7 | 92.5 | 85.5*

 | General

 | Arena-Hard-v2.0 | 74.0 | 93.1 | 63.1* | 68.2* | 73.1* | 66.0* | 85.8* | 81.7†\dagger | 76.7†\dagger | 80.6†\dagger

 | MultiChallenge | 55.7 | 60.8 | 50.5* | 44.3* | 67.8* | 57.1* | 73.6* | 71.8* | 65.8* | 71.9*

 | IFBench | 67.4 | 56.8 | 70.0 | 64.0†\dagger | 68.0†\dagger | 61.0†\dagger | 72.8* | 70.4†\dagger | 58.0†\dagger | 75.4†\dagger

 | Long Context

 | LongBench v2 | 57.5 | 62.0 | 53.9* | 60.6†\dagger | 59.1* | 58.4†\dagger | 61.0 | 70.0* | 67.8* | 62.4*

 | MRCR-8needle | 28.8 | 26.3 | 20.0†\dagger | 19.9†\dagger | 25.4†\dagger | 27.2†\dagger | 36.5* | 73.0†\dagger | 54.0* | 88.2*

 | FRAMES-Oracle | 76.5 | 77.2 | 76.5* | 78.0* | 75.1* | 80.1* | 77.4* | 79.7* | 85.8* | 87.3*

 | RepoQA | 88.5 | 88.7 | 88.2* | 91.2* | 89.5* | 91.9* | 89.8* | 91.5* | 95.7* | 93.8*

Table 5:  Comparison between Step 3.5 Flash and closed/open models. * denotes cases where the original score was unavailable or inferior to our reproduced result; we therefore report results evaluated under the same test conditions as Step 3.5 Flash for fair comparison. †\dagger indicates scores quoted from non-official sources, including technical reports, or independent evaluation platforms. Our evaluation on HLE focuses on the text-only subset. BrowseComp (w. Ctx Manage) denotes the evaluation of BrowseComp with a Context Management enabled.

> **译**：表 5：Step 3.5 Flash 与闭源/开源模型的对比。* 表示原始分数不可用或劣于我们复现结果的情况；因此，为了进行公平比较，我们报告了在与 Step 3.5 Flash 相同的测试条件下评估的结果。† 指引自非官方来源（包括技术报告或独立评估平台）的分数。我们对 HLE 的评估聚焦于纯文本子集。BrowseComp (w. Ctx Manage) 表示在启用上下文管理的情况下对 BrowseComp 的评估。

## 7 Limitations

Token Efficiency.

> **译**：Token 效率。

Step 3.5 Flash achieves frontier-level intelligence but currently requires longer generation trajectories than Gemini 3.0 Pro to reach comparable quality. Next step we will prune and compress the thinking for better efficiency while maintaining the same competitive performance.

> **译**：Step 3.5 Flash 实现了前沿水平的智能，但目前需要比 Gemini 3.0 Pro 更长的生成轨迹才能达到可比的质量。下一步我们将剪枝和压缩思考过程，以在维持相同具竞争力性能的同时实现更好的效率。

Efficient Universal Mastery.

> **译**：高效的通用精通。

We aim to unify generalist versatility with deep domain expertise. To achieve this efficiently, we are advancing variants of on-policy distillation, allowing the model to internalize expert behaviors with higher sample efficiency.

> **译**：我们的目标是将通才的多功能性与深厚的领域专业知识相统一。为了高效地实现这一点，我们正在推进在线策略蒸馏（on-policy distillation）的变体，允许模型以更高的样本效率将专家的行为内化。

RL for Open-World Agentic Tasks.

> **译**：面向开放世界智能体任务的强化学习（RL）。

While Step 3.5 Flash demonstrates competitive performance on academic agentic benchmarks, the next frontier of agentic AI necessitates the application of RL to intricate, expert-level tasks found in professional work, advanced engineering, and scientific research. Solving these challenges is a prerequisite for deploying agents capable of genuine autonomy.

> **译**：尽管 Step 3.5 Flash 在学术智能体基准测试中表现出有竞争力的性能，但智能体 AI 的下一个前沿需要将强化学习应用于专业工作、高级工程和科学研究中发现的错综复杂、专家级的任务。解决这些挑战是部署具备真正自主能力的智能体的先决条件。

Operational Scope and Constraints.

> **译**：运行范围与约束。

Step 3.5 Flash is tailored for coding and work-centric tasks, but may experience reduced stability during distribution shifts. This typically occurs in highly specialized domains or long-horizon, multi-turn dialogues, where the model may exhibit repetitive reasoning, mixed-language outputs, or inconsistencies in time and identity awareness.

> **译**：Step 3.5 Flash 专为编码和工作中心任务而设计，但在分布偏移期间可能会经历稳定性下降。这通常发生在高度专业化的领域或长程、多轮对话中，模型可能会表现出重复推理、中英混杂输出或时间与身份认知的不一致。

## Contributors

The listing of authors is in alphabetical order based on their first names.

> **译**：作者列表按名字的字母顺序排列。

Ailin Huang
Ang Li
Aobo Kong
Bin Wang
Binxing Jiao
Bo Dong
Bojun Wang
Boyu Chen
Brian Li
Buyun Ma
Chang Su
Changxin Miao

> **译**：苗长欣
Changyi Wan
Chao Lou
Chen Hu
Chen Xu
Chenfeng Yu
Chengting Feng

> **译**：冯成庭
Chengyuan Yao

> **译**：姚成远
Chunrui Han
Dan Ma
Dapeng Shi
Daxin Jiang
Dehua Ma
Deshan Sun
Di Qi
Enle Liu
Fajie Zhang
Fanqi Wan
Guanzhe Huang

> **译**：黄冠哲
Gulin Yan
Guoliang Cao
Guopeng Li
Han Cheng
Hangyu Guo
Hanshan Zhang

> **译**：张翰山
Hao Nie
Haonan Jia
Haoran Lv
Hebin Zhou
Hekun Lv
Heng Wang
Heung-Yeung Shum

> **译**：沈向洋
Hongbo Huang
Hongbo Peng
Hongyu Zhou
Hongyuan Wang

> **译**：王鸿源
Houyong Chen
Huangxi Zhu
Huimin Wu
Huiyong Guo
Jia Wang
Jian Zhou
Jianjian Sun
Jiaoren Wu
Jiaran Zhang
Jiashu Lv
Jiashuo Liu
Jiawen Luo
Jiayi Fu
Jiayu Liu
Jie Cheng
Jie Luo
Jie Yang
Jie Zhou
Jieyi Hou
Jing Bai
Jingcheng Hu
Jingjing Xie
Jingwei Wu
Jingyang Zhang

> **译**：张景扬
Jishi Zhou
Junfeng Liu
Junzhe Lin
Ka Man Lo
Kai Liang
Kaibo Liu
Kaijun Tan
Kaiwen Yan
Kaixiang Li
Kang An
Kangheng Lin
Lei Yang
Liang Lv
Liang Zhao
Liangyu Chen
Lieyu Shi
Liguo Tan
Lin Lin
Lina Chen
Luck Ma
Mengqiang Ren

> **译**：任孟强
Michael Li
Ming Li
Mingliang Li
Mingming Zhang

> **译**：张明明
Mingrui Chen
Mitt Huang
Na Wang
Peng Liu
Qi Han
Qian Zhao
Qinglin He
Qinxin Du
Qiuping Wu
Quan Sun
Rongqiu Yang
Ruihang Miao
Ruixin Han
Ruosi Wan
Ruyan Guo
Shan Wang
Shaoliang Pang

> **译**：庞少良
Shaowen Yang
Shengjie Fan
Shijie Shang
Shiliang Yang

> **译**：杨仕良
Shiwei Li
Shuangshuang Tian

> **译**：田双双
Siqi Liu
Siye Wu
Siyu Chen
Song Yuan
Tiancheng Cao

> **译**：曹天成
Tianchi Yue
Tianhao Cheng

> **译**：程天浩
Tianning Li
Tingdan Luo
Wang You
Wei Ji
Wei Yuan
Wei Zhang
Weibo Wu
Weihao Xie
Wen Sun
Wenjin Deng
Wenzhen Zheng

> **译**：郑文甄
Wuxun Xie
Xiangfeng Wang

> **译**：王祥丰
Xiangwen Kong

> **译**：孔祥文
Xiangyu Liu
Xiangyu Zhang

> **译**：张祥雨
Xiaobo Yang
Xiaojia Liu
Xiaolan Yuan
Xiaoran Jiao
Xiaoxiao Ren
Xiaoyun Zhang

> **译**：张晓云
Xin Li
Xin Liu
Xin Wu
Xing Chen
Xingping Yang

> **译**：杨兴平
Xinran Wang
Xu Zhao
Xuan He
Xuanti Feng
Xuedan Cai
Xuqiang Zhou
Yanbo Yu
Yang Li
Yang Xu
Yanlin Lai
Yanming Xu
Yaoyu Wang
Yeqing Shen
Yibo Zhu
Yichen Lv
Yicheng Cao
Yifeng Gong
Yijing Yang
Yikun Yang
Yin Zhao
Yingxiu Zhao
Yinmin Zhang
Yitong Zhang
Yixuan Zhang
Yiyang Chen
Yongchi Zhao
Yongshen Long

> **译**：龙永申
Yongyao Wang
Yousong Guan
Yu Zhou
Yuang Peng
Yuanhao Ding
Yuantao Fan
Yuanwei Lu
Yuanzhen Yang

> **译**：杨元振
Yuchu Luo
Yudi Zhao
Yue Peng
Yueqiang Lin
Yufan Lu
Yuling Zhao
Yunzhou Ju
Yurong Zhang
Yusheng Li
Yuxiang Yang
Yuyang Chen
Yuzhu Cai
Zejia Weng
Zetao Hong
Zexi Li
Zhe Xie
Zheng Ge
Zheng Gong
Zheng Zeng
Zhenyi Lu
Zhewei Huang
Zhichao Chang

> **译**：常智超
Zhiguo Huang
Zhiheng Hu
Zidong Yang
Zili Wang
Ziqi Ren
Zixin Zhang
Zixuan Wang

Appendix

## Appendix A Architecture Details

Table 6 summarizes key architecture hyper-parameters of Step 3.5 Flash.

> **译**：表 6 总结了 Step 3.5 Flash 的关键架构超参数。

 | Hyper-Parameter | Value

 | Backbone

 | Vocabulary size (VV) | 128,896

 | Model width (dmodeld_{\text{model}}) | 4096

 | Transformer blocks | 45 (3 dense + 42 MoE)

 | MoE FFN

 | Experts per MoE block | 288 + 1 shared

 | Routing | top-k=8k=8

 | Dense FFN hidden size | 11,264

 | MoE expert hidden size | 1,280

 | Attention

 | Hybrid block structure | 3 SWA blocks + 1 full attention block

 | SWA window size | 512

 | KV heads (GQA) | 8

 | Query heads (full / SWA) | 64 / 96

 | Gate Type | head-wise on output

 | Head dimension | 128

 | RoPE θ\theta | 10,000

 | RoPE dims (full / SWA) | 64 / 128

 | Multi-Token Prediction

 | MTP blocks | 3 (Dense SWA)

 | Parameter Counts

 | Total params (backbone) | 196B

 | Activated params / token (backbone) | 11B

 | Total params (with MTP3) | 198B

 | Activated params / token (with MTP3) | 13B

Table 6: Key architecture hyper-parameters of Step 3.5 Flash. “Activated params” are reported per token and exclude embedding/output matrices.

> **译**：表 6：Step 3.5 Flash 的关键架构超参数。“激活参数量”按每个 token 报告，且不包括嵌入/输出矩阵。

### A.1 Head-wise Gated Attention

Each attention head is assigned a lightweight, input-dependent scalar gate, allowing the model to dynamically modulate information flow across the hybrid layout with negligible computational overhead.

> **译**：每个注意力头都被分配了一个轻量级的、依赖于输入的标量门控，使模型能够以微不足道的计算开销动态调节混合布局中的信息流。

Formally, for a (single) head of dimension dd, let 𝒒i,𝒌j,𝒗j∈ℝd\boldsymbol{q}_{i},\boldsymbol{k}_{j},\boldsymbol{v}_{j}\in\mathbb{R}^{d} denote the query vector at position ii and the key and value vectors at position jj, the scaled dot-product scores ss, the corresponding attention weights α\alpha and the outputs 𝒚\boldsymbol{y} are computed as follows:

> **译**：形式化地，对于维度为 \(d\) 的单个头，设 \(\boldsymbol{q}_{i}, \boldsymbol{k}_{j}, \boldsymbol{v}_{j} \in \mathbb{R}^{d}\) 分别表示位置 \(i\) 处的查询向量以及位置 \(j\) 处的键和值向量，缩放点积得分 \(s\)、对应的注意力权重 \(\alpha\) 以及输出 \(\y\) 的计算方式如下：

 |  | si,j=⟨𝒒i,𝒌j⟩/d,Zi=∑j′exp⁡(si,j′),αi,j=exp⁡(si,j)/Zi,𝒚i=∑jαi,j​𝒗j.s_{i,j}=\langle\boldsymbol{q}_{i},\boldsymbol{k}_{j}\rangle/\sqrt{d},\qquad Z_{i}=\sum_{j^{\prime}}\exp(s_{i,j^{\prime}}),\qquad\alpha_{i,j}=\exp(s_{i,j})/Z_{i},\qquad\boldsymbol{y}_{i}=\sum_{j}\alpha_{i,j}\,\boldsymbol{v}_{j}. |  | (4)

Given the input representation 𝒙i\boldsymbol{x}_{i} at position ii, we compute a head-wise gate gig_{i} to modulate the head output:

> **译**：给定位置 \( i \) 的输入表示 \( \boldsymbol{x}_{i} \)，我们计算一个逐头门控（head-wise gate）\( g_{i} \) 来调节该头的输出：

 |  | gi=σ⁡(𝒘g​a​t​e⊤​𝒙i),oigate=gi​𝒚i,g_{i}=\sigma(\boldsymbol{w}_{gate}^{\top}\boldsymbol{x}_{i}),\qquad o^{\mathrm{gate}}_{i}=g_{i}\,\boldsymbol{y}_{i}, |  | (5)

where σ⁡(⋅)\sigma(\cdot) is the sigmoid function and 𝒘g​a​t​e\boldsymbol{w}_{gate} is a learnable vector.

> **译**：其中 \( \sigma(\cdot) \) 是 sigmoid 函数，\( \boldsymbol{w}_{gate} \) 是一个可学习的向量。

Head-wise gated attention can be viewed as introducing an input-dependent sink token[33] into the attention mechanism. Substituting σ⁡(g)=11+exp⁡(−g)\sigma(g)=\frac{1}{1+\exp(-g)} into Equation 5, we have

> **译**：逐头门控注意力机制可以被视为向注意力机制中引入了一个依赖于输入的沉没标记（sink token）[33]。将 \( \sigma(g)=\frac{1}{1+\exp(-g)} \) 代入公式 5，我们得到

 |  | 𝒐igate=∑jexp⁡(si,j)Zi+e−gi​Zi​𝒗j,\boldsymbol{o}^{\mathrm{gate}}_{i}=\sum_{j}\frac{\exp(s_{i,j})}{Z_{i}+e^{-g_{i}}Z_{i}}\boldsymbol{v}_{j}, |  | (6)

where exp⁡(−gi)​Zi\exp(-g_{i})Z_{i} acts as an input-dependent sink mass in the softmax normalizer. As shown in Section 2.3, this adaptive formulation consistently outperforms fixed (input-independent) sink tokens.

> **译**：其中 \( \exp(-g_{i})Z_{i} \) 在 softmax 归一化项中充当依赖于输入的沉没质量（sink mass）。如第 2.3 节所示，这种自适应公式在一致性上优于固定的（与输入无关的）沉没标记。

### A.2 Speed Benchmark of Attention Enhancements

We conduct simulations with MTP-3 to evaluate the latency overheads of the two enhancements under an ideal workload. Table 7 presents the relative increment of theoretical FLOPs and latency. Increasing the number of query heads in SWA slightly raises the FLOPs but has less impact on latency. This is due to a query-to-k​vkv ratio of 12, which keeps SWA in the IO-bound region, even when considering MTP-3. For head-wise gating, neither FLOPs nor latency has noticeable difference because of its lightweight.

> **译**：我们使用 MTP-3 进行模拟，以评估这两种增强功能在理想工作负载下的延迟开销。表 7 展示了理论 FLOPs 和延迟的相对增量。增加 SWA 中的查询头数量会略微提高 FLOPs，但对延迟的影响较小。这是由于查询与键值（query-to-kv）的比率为 1:2，即使考虑 MTP-3，这也使 SWA 保持在受 I/O 限制（IO-bound）的区域。对于逐头门控，由于其计算极其轻量，FLOPs 和延迟均无明显差异。

 | Backbone | SWAHeads | Setting | Decode (FLOPs / Lat.) | Prefill (FLOPs / Lat.)

 | 64k | 256k | 64k | 256k

 | Step 3.5 Flash(S​3​F​1S3F1 layout) | 64 | no gate | 1.00 / 1.00 | 1.00 / 1.00 | 1.00 / 1.00 | 1.00 / 1.00

 | 96 | no gate | 1.02 / 1.01 | 1.01 / 1.00 | 1.08 / 1.06 | 1.04 / 1.03

 | 64 | head-wise | 1.00 / 1.00 | 1.00 / 1.00 | 1.00 / 1.02 | 1.00 / 1.01

 | 96 | head-wise | 1.02 / 1.02 | 1.01 / 1.00 | 1.08 / 1.08 | 1.04 / 1.05

Table 7:  Relative increment under different SWA head counts and gating strategies. The metrics are presented as FLOPs / Latency. The baseline configuration (first line) is normalized to 1.0.

> **译**：表 7：不同 SWA 头数和门控策略下的相对增量。指标以 FLOPs / 延迟的形式呈现。基线配置（第一行）归一化为 1.0。

 | Backbone | Layout | SWAHeads | Decode | Prefill

 | 64K | 256K | 64K | 256K

 | Step 3.5 Flash | S​3​F​1S3F1 | 64 | 1.00 | 1.00 | 1.00 | 1.00

 | S​3​F​1+S3F1+Head | 96 | 1.02 | 1.01 | 1.08 | 1.04

 | S​1​F​1S1F1 | 64 | 1.18 | 1.47 | 1.38 | 1.71

 | F​F​F​FFFFF | 64 | 1.51 | 2.33 | 2.07 | 3.00

 | Internal 30B-A3B | S​3​F​1S3F1 | 32 | 1.00 | 1.00 | 1.00 | 1.00

 | S​3​F​1+S3F1+Head | 48 | 1.02 | 1.01 | 1.05 | 1.02

 | S​1​F​1S1F1 | 32 | 1.42 | 1.74 | 1.50 | 1.80

 | F​F​F​FFFFF | 32 | 2.21 | 3.16 | 2.47 | 3.34

Table 8:  Relative FLOPs cost across different backbones and attention patterns. The head count refers to SWA heads. For each backbone, the configuration with minimum FLOPs (S​3​F​1S3F1 with reduced heads) is the baseline (1.0).

> **译**：表 8：不同主干网络和注意力模式的相对 FLOPs 成本。头数指 SWA 的头数。对于每个主干网络，具有最小 FLOPs 的配置（采用减少头数的 S3F1）作为基线（1.0）。

### A.3 Meta Token

Recent literature [163, 164, 165] has shown both theoretically and empirically that pre-pending structured metadata to pre-training sequences can improve data efficiency and accelerate convergence: by exposing high-level attributes (e.g., modality, language, domain), metadata provides global cues that reduce uncertainty about the upcoming content and thus makes next-token prediction easier.

> **译**：近期文献 [163, 164, 165] 在理论和实证上均表明，在预训练序列前置结构化元数据可以提高数据效率并加速收敛：通过显式呈现高层属性（例如模态、语言、领域），元数据提供了全局线索，从而降低了对后续内容的 không chắc chắn（不确定性），进而使下一个标记预测（next-token prediction）变得更加容易。

Motivated by this paradigm, we associate each training example with a metadata string 𝐌\mathbf{M} in a human-readable format, including content type (e.g., Code, Book, Paper, Web), language (e.g., EN, ZH), domain, and source. We then prepend 𝐌\mathbf{M} to the original token sequence 𝐱\mathbf{x}, forming a single training sequence 𝐬=[𝐌;𝐱]\mathbf{s}=[\mathbf{M};\mathbf{x}]. During pre-training, the model is trained to maximize the likelihood of 𝐬\mathbf{s}:

> **译**：受此范式的启发，我们将每个训练样本与一个人类可读格式的元数据字符串 \( \mathbf{M} \) 关联起来，包括内容类型（如代码、书籍、论文、网页）、语言（如英文、中文）、领域和来源。然后，我们将 \( \mathbf{M} \) 前置到原始标记序列 \( \mathbf{x} \) 中，形成一个单一的训练序列 \( \mathbf{s}=[\mathbf{M};\mathbf{x}] \)。在预训练期间，模型被训练以最大化 \( \mathbf{s} \) 的似然度：

 |  | ℒfull(θ)=−∑t=1|𝐬|logPθ(st∣𝐬<t).\mathcal{L}_{\text{full}}(\theta)=-\sum_{t=1}^{|\mathbf{s}|}\log P_{\theta}(s_{t}\mid\mathbf{s}_{<t}). |  | (7)

After an initial phase of approximately 3.8T tokens, we keep 𝐌\mathbf{M} in the context but mask out its positions from the loss while continuing to predict the payload tokens:

> **译**：在经历了约 3.8T 标记的初始阶段之后，我们将 \( \mathbf{M} \) 保留在上下文中，但在计算损失时将其位置掩码（mask out），同时继续预测有效载荷标记（payload tokens）：

 |  | ℒmask(θ)=−∑t=|𝐌|+1|𝐬|logPθ(st∣𝐬<t)=−∑t=1|𝐱|logPθ(xt∣𝐌,𝐱<t).\mathcal{L}_{\text{mask}}(\theta)=-\sum_{t=|\mathbf{M}|+1}^{|\mathbf{s}|}\log P_{\theta}(s_{t}\mid\mathbf{s}_{<t})=-\sum_{t=1}^{|\mathbf{x}|}\log P_{\theta}(x_{t}\mid\mathbf{M},\mathbf{x}_{<t}). |  | (8)

We hypothesize that by this stage the model has already learned to effectively use metadata as a conditioning signal. Masking the metadata loss therefore allocates optimization pressure entirely to the payload tokens, while still benefiting from the explicit conditioning on data characteristics.

> **译**：我们假设在此阶段模型已经学会了有效地将元数据用作条件信号。因此，对元数据损失进行掩码将优化压力完全分配给了有效载荷标记，同时仍然受益于对数据特征的显式条件化。

 | Hyper-Parameter | 100B-A10B | 30B-A3B

 | Total Tokens | 250B | 1.4T

 | Optimizer | Muon [34]

 | Peak learning rate | 1.31×10−41.31\times 10^{-4} | 1.1×10−31.1\times 10^{-3}

 | Batch-size warmup | - | First 30B tokens

 | Layers | 43 | 48

 | Dimension | 4096 | 2048

 | Leading Dense Layers | 1 | 1

 | Routed Experts | 96 | 128

 | Active Experts | 4 | 8

 | Shared Experts | 1 | 1

 | Load Balancing Method | Loss Free [64]

 | Attention module | GQA8

 | Sequence Length | 4096

 | Vocab Size | 129280

 | Batch Size | 8192 | 16384

 | Weight Decay | 0.1

 | Partial RoPE | Disabled | Enabled

 | MTP | Enabled | Disabled

Table 9: Training configuration for the 100B-A10B and the 30B-A3B architecture ablation suite.

> **译**：表 9：100B-A10B 和 30B-A3B 架构消融套件的训练配置。

 | Layout | SWAHeads | Pre-train Evaluation

 | BBH | MMLU | MMLU-Redux | MMLU-Pro | SimpleQA | GSM8K | MATH | HumanEval | MBPP | C-EVAL | CMMLU | Avg.

 | F​F​F​FFFFF | 32 | 66.0 | 64.5 | 69.7 | 35.7 | 7.2 | 70.0 | 39.2 | 48.8 | 53.4 | 69.7 | 70.5 | 54.1

 | S​1​F​1S1F1 | 32 | 64.1 | 64.7 | 69.8 | 37.7 | 7.5 | 70.1 | 43.9 | 47.0 | 56.2 | 69.8 | 69.8 | 54.6

 | S​3​F​1S3F1 | 32 | 61.7 | 64.2 | 69.4 | 33.7 | 8.0 | 67.4 | 41.5 | 47.6 | 56.0 | 69.5 | 70.9 | 53.6

 | S​3​F​1S3F1+Head | 48 | 65.3 | 65.9 | 71.0 | 37.4 | 7.5 | 72.2 | 44.5 | 48.8 | 58.6 | 70.2 | 71.0 | 55.7

Table 10: Pre-training evaluation results for hybrid attention layout ablations (W=512W{=}512) on 30B-A3B. FF denotes full attention and SS denotes SWA; S​3​F​1S3F1 indicates three SS and one FF in the hybrid layout. S​3​F​1S3F1+Head increases the number of SWA heads from 32 to 48.

> **译**：表 10：在 30B-A3B 上进行混合注意力布局消融（\( W=512 \)）的预训练评估结果。FF 表示全注意力（full attention），SS 表示滑动窗口注意力（SWA）；S3F1 表示混合布局中三个 SS 后面跟一个 FF。S3F1+Head 将 SWA 头数从 32 增加到 48。

### A.4 Pre-training Ablations Details

We conduct controlled pre-training ablations to isolate the effects of (i) different hybrid attention layout and (ii) sink tokens versus head-wise gated attention.

> **译**：我们进行了受控的预训练消融实验，以隔离以下因素的影响：（i）不同的混合注意力布局，以及（ii）沉没标记与逐头门控注意力。

Hybrid attention layout. We adopt a 30B-A3B MoE architecture to evaluate the downstream impact of different hybrid attention layout under a fixed token budget. The training follows a strict, multi-stage pipeline: a 30B-token warmup phase, followed by 1T tokens of main pre-training, a 300B-token cooldown phase, and an additional 100B-token long-context specialization stage—totaling approximately 1.4T tokens. Supervised fine-tuning (SFT) is then performed on a 0.1× downsampled dataset. Full training details are provided in Table 9.

> **译**：混合注意力布局。我们采用 30B-A3B MoE 架构，在固定的标记预算下评估不同混合注意力布局的下游影响。训练遵循严格的多阶段流水线：30B 标记的热身阶段，接着是 1T 标记的主预训练，300B 标记的冷却（cooldown）阶段，以及额外的 100B 标记长上下文特化阶段——总计约 1.4T 标记。随后在 0.1× 下采样的数据集上执行监督微调（SFT）。完整的训练细节见表 9。

Gate vs. sink (scaled setting). We pre-train a 100B-A10B MoE model for ∼\sim250B tokens to compare sink tokens and head-wise gating under a larger-scale regime.

> **译**：门控与沉没标记（大规模设置）。我们预训练了一个 100B-A10B MoE 模型约 250B 标记，以在更大规模的体系下比较沉没标记和逐头门控。

Pre-training results of the architectural ablations are presented in Tables 2 and 10. We employ the evaluation protocols detailed in Section 6.1. Specifically, GPQA [142] is evaluated using 5-shot prompting, while HumanEval [166] and MBPP [167] utilize 3-shot prompting.

> **译**：架构消融的预训练结果如表 2 和表 10 所示。我们采用了第 6.1 节中详述的评估协议。具体而言，GPQA [142] 使用 5-shot 提示进行评估，而 HumanEval [166] 和 MBPP [167] 使用 3-shot 提示。

The post-training results in Table 1 are aggregated as follows:

> **译**：表 1 中的后训练结果汇总如下：

- •

Reasoning: The average of MMLU-Pro [139], GPQA-Diamond [142], LiveCodeBench v6 [12], and LiveBench[168].

> **译**：推理能力（Reasoning）：MMLU-Pro [139]、GPQA-Diamond [142]、LiveCodeBench v6 [12] 和 LiveBench [168] 的平均值。

- •

Math: The average of AIME 2024 [169], AIME 2025 [170], HMMT 2025 Feb. [171], and CNMO 2024666 https://www.cms.org.cn/Home/comp/comp/cid/12.html.

> **译**：数学能力（Math）：AIME 2024 [169]、AIME 2025 [170]、HMMT 2025 年 2 月 [171] 和 CNMO 2024 (https://www.cms.org.cn/Home/comp/comp/cid/12.html) 的平均值。

- •

Code: The average of CF-Div2-Stepfun and LiveCodeBench v6 [12].

> **译**：代码能力（Code）：CF-Div2-Stepfun 和 LiveCodeBench v6 [12] 的平均值。

- •

Sci: Represented by GPQA-Diamond [142].

> **译**：科学能力（Sci）：由 GPQA-Diamond [142] 代表。

- •

General: The average of IFEval [172], IFBench[156], WildBench[173], Arena-Hard [155], and MultiChallenge [157].

> **译**：通用能力（General）：IFEval [172]、IFBench [156]、WildBench [173]、Arena-Hard [155] 和 MultiChallenge [157] 的平均值。

- •

LongCtx: The average of six benchmark-level averages: (i) the average score across context lengths 8k-128k on RULER [174], (ii) the average score over the Short and Medium subsets of LongBench v2 [158], (iii) the average score across context lengths 8k-128k on HELMET [175], (iv) GSM-Infinite [176], (v) the overall score on FRAMES [160], and (vi) the overall score on RepoQA [161].

> **译**：长上下文（LongCtx）：六个基准级别平均值的平均值：（i）RULER [174] 在 8k-128k 上下文长度上的平均得分，（ii）LongBench v2 [158] 的 Short 和 Medium 子集的平均得分，（iii）HELMET [175] 在 8k-128k 上下文长度上的平均得分，（iv）GSM-Infinite [176]，（v）FRAMES [160] 的总体得分，以及（vi）RepoQA [161] 的总体得分。

Tables 1 and 10 show that the vanilla S​3​F​1S3F1 layout underperforms the full-attention baseline on general pre-training benchmarks and consistently degrades SFT quality (e.g., BBH: −4.3-4.3; SFT Avg: −0.7-0.7). Increasing the number of SWA query heads substantially closes this gap (e.g., MMLU-Pro: +3.7+3.7; SFT Reasoning: +0.4+0.4), with only a minor regression on SFT Code (−0.6-0.6), while matching or exceeding the full-attention baseline on several metrics. Table 2 further demonstrates that head-wise gated attention yields an average improvement from 62.5 to 64.4 (+1.9+1.9) on the sink token metric.

> **译**：表 1 和表 10 表明，原生 S3F1 布局在通用预训练基准上的表现逊于全注意力基线，并且持续降低 SFT 质量（例如，BBH：\( -4.3 \)；SFT 平均：\( -0.7 \)）。增加 SWA 查询头的数量大幅缩小了这一差距（例如，MMLU-Pro：\( +3.7 \)；SFT 推理：\( +0.4 \)），同时在 SFT 代码上仅有微小的回归（\( -0.6 \)），并在多个指标上匹配或超过了全注意力基线。表 2 进一步证明，逐头门控注意力在沉没标记指标上带来了从 62.5 到 64.4（\( +1.9 \)）的平均提升。

## Appendix B Detail Analysis of Localized Activation Blow-up

To investigate the root cause of the localized activation blow-up, we analyze the tokens that trigger the largest expert activations across all layers, and identify two distinct large activation patterns: (1) Specific lexical items, such as special tokens and punctuation, commonly elicit large but not dramatic activations, particularly in the shallower layers. This pattern is not recognized as a failure mode by us, as there is no rapid increment and it may serve as an internal mechanism for semantic modeling [60, 177]. Another pattern is that (2) some high-frequency bi-grams trigger extremely large activations on the first token, which represents the failure mode we are investigating. The pattern is triggered by several factors: The frequency of a bi-gram’s occurrence is sufficiently high, and the MoE FFN is fine-grained enough, allowing an expert to specialize in that bi-gram without being regulated by the load balancing mechanism. This specialization serves as a shortcut: once the expert is activated, the output becomes deterministic, and other networks no longer influence the prediction. While finding shortcuts is a reasonable approach to minimizing loss, in a MoE model with a pre-norm architecture [76, 77], there is a straightforward, pathological solution for achieving such deterministic predictions, as outlined next. The model’s final representation is the sum of the outputs from all layers, followed by a RMSNorm. This can be expressed as a combination of the outputs from the experts and the attention layers:

> **译**：为了探究局部激活爆发（activation blow-up）的根本原因，我们分析了在所有层中触发最大专家激活的标记，并识别出两种不同的巨大激活模式：（1）特定词汇项（如特殊标记和标点符号）通常会引发较大但并非戏剧性的激活，特别是在较浅的层中。我们不将此模式识别为失败模式，因为没有快速增长，且它可能作为语义建模的内部机制 [60, 177]。另一种模式是（2）一些高频双元词（bi-grams）在第一个标记上触发极端的巨大激活，这代表了我们正在调查的失败模式。该模式由几个因素触发：双元词的出现频率足够高，且 MoE FFN 足够细粒度，使得某个专家能够专门化于该双元词而不受负载均衡机制的调节。这种专门化充当了一条捷径：一旦该专家被激活，输出就变得确定性，其他网络不再影响预测。虽然寻找捷径是最小化损失的合理方法，但在具有预归一化（pre-norm）架构的 MoE 模型中 [76, 77]，存在一种实现此类确定性预测的简单、病态的解决方案，如下所述。模型的最终representation（表示）是所有层输出的总和，随后进行 RMSNorm。这可以表示为专家和注意力层输出的组合：

 |  | 𝒉final=RMSNorm​(expertoutlier⏟𝒉outlier+∑l=1Lattnl+∑l,e(l,e)​ is not a outlierexpertl,e⏟𝒉others),\boldsymbol{h}_{\text{final}}=\text{RMSNorm}(\underbrace{\text{expert}_{\text{outlier}}}_{\boldsymbol{h}_{\text{outlier}}}+\underbrace{\sum_{l=1}^{L}\text{attn}_{l}+\sum_{\begin{subarray}{c}l,e\\ (l,e)\text{ is not a outlier}\end{subarray}}\text{expert}_{l,e}}_{\boldsymbol{h}_{\text{others}}}), |  | (9)

where attn, MoE, expert represent the output hidden states of their respective modules, while LL and EE denote the number of layers and experts, respectively. The straightforward solution is to boundlessly enlarge expertoutlier\text{expert}_{\text{outlier}}, then

> **译**：其中 attn、MoE、expert 分别表示其各自模块的输出隐藏状态，而 LL 和 EE 分别表示层数和专家数量。最直接的解决方案是无限制地放大 expertoutlier\text{expert}_{\text{outlier}}，然后

 |  | RMSNorm​(𝒉final)=limc→∞RMSNorm​(c⋅𝒉^outlier+𝒉others)=RMSNorm​(𝒉outlier),\text{RMSNorm}(\boldsymbol{h}_{\text{final}})=\lim_{c\rightarrow\infty}\text{RMSNorm}(c\cdot\hat{\boldsymbol{h}}_{\text{outlier}}+\boldsymbol{h}_{\text{others}})=\text{RMSNorm}(\boldsymbol{h}_{\text{outlier}}), |  | (10)

where we decouple 𝒉outlier\boldsymbol{h}_{\text{outlier}} to the magnitude cc and the unit vector 𝒉^outlier\hat{\boldsymbol{h}}_{\text{outlier}} denoting the direction.

> **译**：其中我们将 𝒉outlier\boldsymbol{h}_{\text{outlier}} 解耦为幅值 cc 和表示方向的单位向量 𝒉^outlier\hat{\boldsymbol{h}}_{\text{outlier}}。

SwiGLU [78], the expert architecture in Step 3.5 Flash, provides a way to generate large outputs, even when the weight decay effectively suppresses the weight norms. SwiGLU is defined as follows:

> **译**：SwiGLU [78] 是 Step 3.5 Flash 中的专家架构，它提供了一种生成大输出的方法，即使权重衰减有效地抑制了权重范数时也是如此。SwiGLU 定义如下：

 |  | SwiGLU​(𝒙)=𝑾down​(SiLU​(𝑾gate​𝒙)⋅𝑾up​𝒙).\text{SwiGLU}(\boldsymbol{x})=\boldsymbol{W}_{\text{down}}\left(\text{SiLU}(\boldsymbol{W}_{\text{gate}}\boldsymbol{x})\cdot\boldsymbol{W}_{\text{up}}\boldsymbol{x}\right). |  | (11)

We analyze the activation norms of 𝑾gate​𝒙\boldsymbol{W}_{\text{gate}}\boldsymbol{x} and 𝑾up​𝒙\boldsymbol{W}_{\text{up}}\boldsymbol{x} and find no significant differences between outlier experts and normal experts. However, the element-wise product produces abnormal outputs, which have

> **译**：我们分析了 𝑾gate𝒙\boldsymbol{W}_{\text{gate}}\boldsymbol{x} 和 𝑾up𝒙\boldsymbol{W}_{\text{up}}\boldsymbol{x} 的激活范数，发现离群专家（outlier experts）与普通专家之间没有显著差异。然而，逐元素乘积会产生异常输出，这些输出具有

 |  | ‖SiLU​(𝑾gate​𝒙)‖⋅‖𝑾up​𝒙‖≈‖SiLU​(𝑾gate​𝒙)⋅𝑾up​𝒙‖,\|\text{SiLU}(\boldsymbol{W}_{\text{gate}}\boldsymbol{x})\|\cdot\|\boldsymbol{W}_{\text{up}}\boldsymbol{x}\|\approx\|\text{SiLU}(\boldsymbol{W}_{\text{gate}}\boldsymbol{x})\cdot\boldsymbol{W}_{\text{up}}\boldsymbol{x}\|, |  | (12)

in outlier experts. It can be achieved only if SiLU​(𝑾gate​𝒙)\text{SiLU}(\boldsymbol{W}_{\text{gate}}\boldsymbol{x}) and 𝑾up​𝒙\boldsymbol{W}_{\text{up}}\boldsymbol{x} are highly aligned and concentrate on a very limited number of dimensions. Consequently, only a limited number of rows from 𝑾up\boldsymbol{W}_{\text{up}} are utilized due to the sparse input. This observation leads us to prefer activation clipping over weight clipping, as activation’s numerical property directly contribute to the blow-up and the sparsity, and activation clipping can promptly address these issues. Besides, activation clipping has negligible negative effects, as well-behaved activations rarely exceed the threshold.

> **译**：在离群专家中。只有当 SiLU(𝑾gate𝒙)\text{SiLU}(\boldsymbol{W}_{\text{gate}}\boldsymbol{x}) 和 𝑾up𝒙\boldsymbol{W}_{\text{up}}\boldsymbol{x} 高度对齐且集中在极少数维度上时，这才能实现。因此，由于稀疏输入，𝑾up\boldsymbol{W}_{\text{up}} 中只有极少数的行被利用。这一观察结果促使我们倾向于激活裁剪（activation clipping）而非权重裁剪，因为激活的数值属性直接导致了数值爆炸和稀疏性，而激活裁剪可以迅速解决这些问题。此外，激活裁剪的负面影响微乎其微，因为表现良好的激活很少会超过阈值。

When using the Muon optimizer, gated linear units, such as SwiGLU, are susceptible to logit explosion. This vulnerability arises from similar mechanisms that cause explosion in attention, as reported in [5]. For an outlier expert specialized to some specific bi-gram, hidden states routed to it are expected to be closely aligned to its router embedding. We validate this by inputting the router embedding into a outlier expert and directly predicting outputs based on this expert’s output. The predicted distribution aligns with that of the real data and the entire network’s performance. Combined with the overly single training target (to predict the second token in the bi-gram), we argue that gradients w.r.t. the outlier expert’s parameters, 𝑾gate\boldsymbol{W}_{\text{gate}}, 𝑾up\boldsymbol{W}_{\text{up}} and 𝑾down\boldsymbol{W}_{\text{down}}, are not only abnormally low rank (denoted as rr), but also consistently point in a direction that emphasizes the magnitude as analyzed in the first factor, without rotation. Let the update matrices of a parameter matrix 𝑾∈ℝN×N\boldsymbol{W}\in\mathbb{R}^{N\times N} to be

> **译**：在使用 Muon 优化器时，诸如 SwiGLU 之类的门控线性单元容易发生 Logit 爆炸。这种脆弱性源于导致注意力机制中发生爆炸的相似机制，正如 [5] 中所报道的那样。对于专门针对某些特定二元语法（bi-gram）的离群专家，路由到它的隐藏状态预计将与其路由器嵌入（router embedding）紧密对齐。我们通过将路由器嵌入输入到离群专家中并直接根据该专家的输出预测结果来验证这一点。预测的分布与真实数据以及整个网络性能的分布相吻合。结合过于单一的训练目标（预测二元语法中的第二个 token），我们认为，关于离群专家参数 𝑾gate\boldsymbol{W}_{\text{gate}}、𝑾up\boldsymbol{W}_{\text{up}} 和 𝑾down\boldsymbol{W}_{\text{down}} 的梯度不仅具有异常低的秩（记为 rr），而且一致地指向一个强调幅值（如第一因素中所分析的那样）而没有旋转的方向。设参数矩阵 𝑾∈ℝN×N\boldsymbol{W}\in\mathbb{R}^{N\times N}$ 的更新矩阵为

 |  | Δ​𝑾=∑iσi​𝒖i​𝒗i⊤=∑i=1rσi​𝒖i​𝒗i⊤⏟low rank signal+∑j=r+1Nσj​𝒖j​𝒗j⊤⏟noise\Delta\boldsymbol{W}=\sum_{i}\sigma_{i}\boldsymbol{u}_{i}\boldsymbol{v}_{i}^{\top}=\underbrace{\sum_{i=1}^{r}\sigma_{i}\boldsymbol{u}_{i}\boldsymbol{v}_{i}^{\top}}_{\text{low rank signal}}+\underbrace{\sum_{j=r+1}^{N}\sigma_{j}\boldsymbol{u}_{j}\boldsymbol{v}_{j}^{\top}}_{\text{noise}} |  | (13)

Accumulating updates over optimization steps will rapidly increase the singular value of the low-rank signals, resulting in an explosion of the weight parameter. In the GLU structure, ‖SiLU​(𝑾gate​𝒙)⋅𝑾up​𝒙‖\|\text{SiLU}(\boldsymbol{W}_{\text{gate}}\boldsymbol{x})\cdot\boldsymbol{W}_{\text{up}}\boldsymbol{x}\| squares the spectral norm in our strong alignment case, making the progress more sharp. Additionally, Muon completely eliminates the influence of gradient magnitudes. During the blow-up process, RMSNorm reduces the gradients of large inputs. When using the Adam optimizer, its ϵ\epsilon acts as a threshold to filter out small gradients during the learning rate adaptation, which can hinder the progress. In contrast, Muon consistently and effectively orthogonalizes the gradients, resulting in more aggressive updates.

> **译**：跨优化步骤累积更新将迅速增加低秩信号的奇异值，导致权重参数爆炸。在 GLU 结构中，在我们的强对齐情况下，‖SiLU(𝑾gate𝒙)⋅𝑾up𝒙‖\|\text{SiLU}(\boldsymbol{W}_{\text{gate}}\boldsymbol{x})\cdot\boldsymbol{W}_{\text{up}}\boldsymbol{x}\| 使谱范数平方，从而使进展更加剧烈。此外，Muon 完全消除了梯度幅值的影响。在数值爆炸过程中，RMSNorm 减少了大输入的梯度。当使用 Adam 优化器时，其 ϵ\epsilon 在学习率自适应期间充当过滤掉小梯度的阈值，这可能会阻碍进展。相比之下，Muon 持续且有效地将梯度正交化，从而产生更激进的更新。

## Appendix C Step Pre-training Data Foundation

### C.1 Knowledge Data Construction

#### C.1.1 StepCrawl

Beyond standard web-scale datasets (e.g., CommonCrawl), we develop StepCrawl, an in-house crawling and curation system designed to acquire high-quality and diverse tokens at scale. StepCrawl serves as a primary data source for both high-signal web pages and document-like content (notably PDFs), which frequently contain long-form, high-information-density material.

> **译**：除了标准网页级数据集（例如 CommonCrawl）之外，我们还开发了 StepCrawl，这是一个内部爬取和精炼系统，旨在大规模获取高质量和多样化的 token。StepCrawl 既是高信号网页的主要数据源，也是文档类内容（尤其是 PDF）的主要数据源，这些内容通常包含长文本、高信息密度材料。

A key component of StepCrawl is a site and URL selection layer powered by a WebOrganizer-style model [178]. We adapt the capabilities introduced in WebOrganizer and further fine-tune a version tailored to our pipeline. During crawling, each fetched web page is analyzed by this model, forming a lightweight LM-in-the-loop feedback cycle that (i) filters SEO-driven and other low-utility pages, and (ii) guides crawl-budget allocation by balancing site categories (e.g., preventing disproportionate crawling of tool and e-commerce sites) to preserve corpus diversity and reduce topical skew. In practice, StepCrawl processes on the order of ∼\sim1B pages per day under this quality- and diversity-aware scheduling policy.

> **译**：StepCrawl 的一个核心组件是由 WebOrganizer 风格模型驱动的站点和 URL 选择层 [178]。我们采用了 WebOrganizer 引入的功能，并进一步微调了适合我们流水线的版本。在爬取过程中，每个获取的网页都由此模型进行分析，从而形成一个轻量级的 LM 闭环反馈周期，该周期 (i) 过滤 SEO 驱动及其他低效用页面，以及 (ii) 通过平衡站点类别（例如，防止对工具和电商站点进行不成比例的爬取）来指导爬取预算分配，以保持语料库多样性并减少主题偏差。在实践中，StepCrawl 在这种质量和多样性感知的调度策略下，每天处理约 ~1B 页的规模。

All crawling activities strictly adhere to robots.txt and site-specific access policies. The collected content is subsequently passed through a multi-stage filtering process (quality scoring, deduplication, and sanitization), ensuring that only high-utility and policy-compliant data are retained for training.

> **译**：所有爬取活动均严格遵守 robots.txt 和特定站点的访问策略。收集到的内容随后会通过一个多阶段过滤流程（质量评分、去重和清洗），确保仅保留高效用且符合策略的数据用于训练。

#### C.1.2 Quality Refinement and Stratification

Quality stratification.

> **译**：质量分层。

Inspired by Nemotron-CC [179]-style quality bucketing, we divide the internal web data into quality tiers and sample preferentially from higher tiers. We label each document using an ensemble of six lightweight scorers/classifiers and ensemble the tier assignments across scorers. In the final recipe, we keep High/Medium-High/Medium and discard Medium-Low/Low, which substantially improves token efficiency in ablations. For book and paper corpora, we apply the same stratification but restrict retention to High/Medium-High tiers exclusively during the annealing stage to maximize diversity. In addition to the shared six-scorer ensemble, we integrate additional domain-specific filters targeting STEM and knowledge-dense content, and down-sample overrepresented domains to ensure balanced representation.

> **译**：受 Nemotron-CC [179] 风格质量分桶的启发，我们将内部网页数据划分为质量等级，并优先从较高等级中进行采样。我们使用由六个轻量级评分器/分类器组成的集成模型对每篇文档进行打分，并跨评分器集成等级分配。在最终的配方中，我们保留高/中高/中等级，并丢弃中低/低等级，这在消融实验中显著提高了 token 效率。对于书籍和论文语料库，我们应用相同的分层，但在退火阶段专门将保留限制在高/中高等级，以最大化多样性。除了共享的六评分器集成之外，我们还集成了针对 STEM 和知识密集型内容的额外领域特定过滤器，并对过度代表的领域进行下采样，以确保均衡的代表性。

Embedding-based cluster rebalancing.

> **译**：基于嵌入的聚类再平衡。

We leverage embedding-based corpus balancing as a principled way to further reduce redundancy and mitigate distribution skew. Specifically, we embed large-scale Chinese/English web data, run k-means clustering (100k+ clusters), and down-sample clusters with disproportionate mass. In ablations, this cluster-level rebalancing in the cooldown stage improves a broad set of benchmarks.

> **译**：我们利用基于嵌入的语料库平衡作为进一步减少冗余和减轻分布偏差的原则性方法。具体而言，我们对大规模中/英文网页数据进行嵌入，运行 k-means 聚类（10万+个聚类），并对具有不成比例权重的聚类进行下采样。在消融实验中，冷却阶段的这种聚类级再平衡改善了一系列广泛的基准测试。

Knowledge-Intensive Mining and Augmentation.

> **译**：知识密集型挖掘与增强。

We construct a dedicated knowledge subset using a lightweight two-stage pipeline built on the shared embedding representation described above. First, a curated inventory of high-value entities, concepts, and relations is used to retrieve knowledge-dense documents and passages from the full corpus in embedding space; these candidates are ranked by a knowledge-density model and simple coverage heuristics. Second, for a portion of the retrieved content, we apply targeted transformations such as controlled rephrasing and QA synthesis to improve learnability. The resulting samples are mixed back into the training mixture to increase effective knowledge signal density. We observe consistent gains from this pipeline in ablations, while a detailed causal analysis of its benefits is left for future work.

> **译**：我们使用构建在上述共享嵌入表示之上的轻量级两阶段流水线，构建了一个专用的知识子集。首先，利用高价值实体、概念和关系的精心挑选清单，在嵌入空间中从完整语料库检索知识密集型文档和段落；这些候选者通过知识密度模型和简单的覆盖启发式进行排序。其次，对于检索到内容的一部分，我们应用诸如受控改写和 QA 合成等有针对性的转换，以提高可学习性。将生成的样本混入训练混合物中，以增加有效的知识信号密度。我们在消融实验中观察到了该流水线带来的一致收益，而对其益处的详细因果分析留待未来工作。

### C.2 Code Data

#### C.2.1 Pure-Code

We refine our internal programming dataset using a modified version of the OpenCoder filtering rules [80], introducing a calibrated relaxation to balance data quality and diversity. In our pipeline, applying OpenCoder filters generates a set of “hits” for each document, where each hit represents a violation of a heuristic rule (signaling potential noise). We categorize the corpus by these hit counts: hit0 for clean documents (zero violations), hit1 for one violation, and so on.

> **译**：我们使用修改版的 OpenCoder 过滤规则 [80] 精炼内部编程数据集，引入了校准的宽松度以平衡数据质量和多样性。在我们的流水线中，应用 OpenCoder 过滤器会为每个文档生成一组“命中”（hits），其中每个命中代表对启发式规则的违规（表明潜在噪声）。我们按这些命中次数将语料库分类：hit0 表示干净文档（零违规），hit1 表示一次违规，依此类推。

Our internal ablations reveal a clear quality-diversity trade-off: strict filtering (e.g., hit0-only) over-prunes the corpus, while no filtering introduces excessive noise. We find that the hit0--6 configuration (accepting documents with up to 6 violations) yields the best overall benchmark performance, retaining a wider variety of high-signal code compared to the original strict constraints.

> **译**：我们的内部消融实验显示了一个明确的质量与多样性权衡：严格的过滤（例如仅保留 hit0）会导致语料库过度裁剪，而无过滤则会引入过多噪声。我们发现 hit0-6 配置（接受最多有 6 处违规的文档）在整体基准测试中表现最佳，与最初的严格约束相比，它保留了更多样的高信噪比代码。

#### C.2.2 PR/Issue/Commit Data

To enhance software engineering capabilities, we construct a comprehensive dataset from GitHub repositories with over 10 stars, comprising PRs, issues, and commits. We apply strict filtering on repository popularity and content quality, and use LLMs to generate missing issue descriptions, resulting in a 5-million-sample foundation. From this, we derive four training subsets:

> **译**：为了增强软件工程能力，我们从 star 数超过 10 的 GitHub 仓库中构建了一个包含 PR、issue 和 commit 的综合数据集。我们对仓库流行度和内容质量进行了严格过滤，并利用 LLM 生成缺失的 issue 描述，从而形成了包含 500 万个样本的基础。在此基础上，我们衍生出了四个训练子集：

(1) Base PR/Issue/Commit Data: We crawl data via GHArchive and GitHub API, including full commit histories. We extract changes and validate a small portion of samples against git diff ground truth, then filter to 20+ mainstream languages (e.g., Python, Java, C++). We strictly deduplicate against SWE-Bench Verified [13] and SWE-Bench Multilingual [14] to prevent leakage.

> **译**：(1) 基础 PR/Issue/Commit 数据：我们通过 GHArchive 和 GitHub API 抓取数据，包括完整的 commit 历史。我们提取更改，并使用 git diff 标准答案（ground truth）对一小部分样本进行验证，随后过滤出 20 多种主流语言（例如 Python、Java、C++）。我们对 SWE-Bench Verified [13] 和 SWE-Bench Multilingual [14] 进行了严格的去重，以防止数据泄漏。

(2) Concatenated PR-Dialogue Data (90B tokens): We generate 90B tokens of code-editing training data by applying two Agentless-inspired templates [82]: (1) File localization: Given a problem description and repository structure, identify target file paths; (2) Code repair: Given a problem description and file content, generate precise modifications via SEARCH/REPLACE blocks.

> **译**：(2) 拼接式 PR 对话数据（90B tokens）：我们应用两个受到 Agentless 启发的模板 [82]，生成了 90B tokens 的代码编辑训练数据：(1) 文件定位：给定问题描述和仓库结构，识别目标文件路径；(2) 代码修复：给定问题描述和文件内容，通过 SEARCH/REPLACE 块生成精确修改。

We integrate this 90B code-editing data into two training phases with phase-specific masking strategies. In the annealing stage of pre-training, only template scaffolding is masked; in mid-training, the data is converted to chat dialogs with user prompts masked. Internal ablations show consistent gains over SWE-Bench Verified and SWE-Bench Multilingual in the cooldown stage and mid-training.

> **译**：我们将这 90B 的代码编辑数据整合到两个训练阶段中，并采用了阶段特定的掩码策略。在预训练的退火（annealing）阶段，仅对模板脚手架进行掩码；在中期训练中，数据被转换为用户提示被掩码的聊天对话。内部消融实验表明，在冷却阶段和中期训练中，该数据在 SWE-Bench Verified 和 SWE-Bench Multilingual 上均取得了持续的性能提升。

(3) Rewritten Reasoning-Oriented Data (12B tokens): From the Python subset of our base dataset, we derive bug-fix samples via LLM change-type annotation. We apply two concise rewriting strategies: (1) Reasoning reconstruction: an LLM reconstructs the PR author’s problem-solving process (problem analysis, root cause identification, solution design, and code implementation), injected into PR-Dialogue format. Hallucinated/inconsistent traces are filtered via rule-based and LLM verification. (2) Active Reading notebooks: PR/issue/commit data is converted into structured learning outlines (motivation, root causes, design decisions, insights), then synthesized into coherent technical notes. These rewritten datasets (∼\sim12B tokens) are incorporated during mid-training, yielding further gains on SWE-Bench Verified.

> **译**：(3) 重写的推理导向数据（12B tokens）：从我们基础数据集的 Python 子集中，我们通过 LLM 变更类型（change-type）注释衍生出错误修复样本。我们应用了两种简洁的重写策略：(1) 推理重构：LLM 重构 PR 作者的问题解决过程（问题分析、根本原因识别、解决方案设计和代码实现），并将其注入到 PR 对话格式中。幻觉或不一致的轨迹通过基于规则和 LLM 的验证进行过滤；(2) 主动阅读笔记：将 PR/issue/commit 数据转换为结构化学习大纲（动机、根本原因、设计决策、见解），然后综合成连贯的技术笔记。这些重写的数据集（约 12B tokens）被纳入中期训练中，为 SWE-Bench Verified 带来了进一步的性能提升。

(4) Environment-based Seed Data. We curate executable environments derived from raw PR, issue, and commit records using the environment building pipeline described in Appendix E.2.2. Candidate samples are rigorously filtered to ensure test-patch inclusion and validated via strict rule-based criteria to guarantee environmental reproducibility. Furthermore, selected issues undergo targeted rewriting to augment data quality and coverage. The resulting dataset comprises hundreds of thousands of seed samples, including problem descriptions, code changes, and test functions, and serves as the foundational bedrock for enhancing agentic coding capabilities, driving significant performance gains in downstream agent tasks.

> **译**：(4) 基于环境的种子数据。我们利用附录 E.2.2 中描述的环境构建管道，从原始的 PR、issue 和 commit 记录中整理出可执行的环境。对候选样本进行严格过滤以确保包含测试补丁，并通过严格的基于规则的准则进行验证，以保证环境的可复现性。此外，对选定的 issue 进行有针对性的重写，以增强数据质量和覆盖范围。由此产生的数据集包含数十万个种子样本，包括问题描述、代码更改和测试函数，并作为增强智能体编码能力的基础支柱，推动下游智能体任务取得显著的性能提升。

### C.3 Mathematics & STEM Data

To enhance reasoning capabilities and elicit intelligence from knowledge, we curate a large-scale mathematics and STEM dataset. Beyond the standard Common Crawl data used in prior works [180, 181], we leverage our in-house StepCrawl system to harvest a massive scale of additional mathematics-related data. Specifically, we implement a filtering pipeline inspired by MegaMath [181], utilizing an ensemble of internal classifiers alongside FineMath [182]. This allows us to retain hundreds of billions of mathematics-related tokens distinct from Common Crawl. We further collect a diverse 100M-sample educational dataset encompassing exercises, quizzes, and instructional content. This collection bridges the gap between academic theory and professional application, covering domains from K-12 mathematics/physics/chemistry and humanities to adult vocational exams (CPA, Legal). Early-stage experiments confirm that this problem-solving data is crucial for optimizing token efficiency during pre-training.

> **译**：为了增强推理能力并从知识中激发智能，我们整理了一个大规模的数学和 STEM 数据集。除了先前工作中使用的标准 Common Crawl 数据 [180, 181] 外，我们还利用自研的 StepCrawl 系统收集了海量的额外数学相关数据。具体而言，我们实现了受 MegaMath [181] 启发的过滤管道，利用内部分类器集成以及 FineMath [182]。这使我们能够保留与 Common Crawl 不同的数千亿个数学相关 tokens。我们进一步收集了包含练习题、测验和教学内容的多元化 1,000 万样本教育数据集。该集合弥合了学术理论与专业应用之间的鸿沟，涵盖了从 K-12 数学/物理/化学、人文科学到成人职业考试（CPA、法律）等领域。早期实验证实，这些问题解决数据对于优化预训练期间的 token 效率至关重要。

### C.4 Data Infrastructure

Our data construction and curation pipeline runs on a high-throughput in-house data infrastructure system designed for large-scale deduplication, mining, and model-inference filtering. We operate hybrid CPU/GPU clusters with distributed frameworks such as Spark and Ray to execute both large-volume processing (e.g., minhash-based deduplication) and model-driven curation workloads (e.g., embedding generation and classifier/LM inference), backed by a storage layer spanning object storage (OSS), HDFS, and JuiceFS for efficient reads/writes of raw corpora and intermediate artifacts.

> **译**：我们的数据构建和整理管道运行在一个高吞吐量的自研数据基础设施系统上，该系统专为大规模去重、挖掘和模型推理过滤而设计。我们运行混合的 CPU/GPU 集群，并配备 Spark 和 Ray 等分布式框架，以执行大容量处理（例如基于 minhash 的去重）和模型驱动的整理工作负载（例如嵌入生成和分类器/LM 推理），底层由跨对象存储（OSS）、HDFS 和 JuiceFS 的存储层支撑，以实现对原始语料库和中间产物的高效读写。

### C.5 Data Ablations Setting

To rigorously assess data quality and the impact of curation strategies, we conduct an extensive ablation suite using the 30B-A3B MoE architecture trained with the Muon optimizer, consistent with the mainline settings (Table 9). Adhering to a strict token efficiency protocol, we set a fixed training budget for all experiments. Models are evaluated on the comprehensive benchmarks listed in Section 6.1, alongside a series of carefully designed held-out compression (perplexity) test sets. We observe that compression metrics often provide a more direct measure of knowledge capacity, offering signals complementary to mainstream benchmarks.

> **译**：为了严格评估数据质量和整理策略的影响，我们使用符合主线设置（表 9）并通过 Muon 优化器训练的 30B-A3B MoE 架构进行了一系列广泛的消融实验。遵循严格的 token 效率协议，我们为所有实验设定了固定的训练预算。模型在 6.1 节列出的综合基准测试以及一系列精心设计的保留集压缩（困惑度）测试集上进行评估。我们观察到，压缩指标通常能更直接地衡量知识容量，提供对主流基准测试起到互补作用的信号。

Internal experiments on the 30B-A3B MoE model demonstrate its superior performance and stability compared to smaller proxies. While smaller models are computationally cheaper, they often fail to capture the nuances of complex reasoning and lack the capacity to memorize long-tail patterns, leading to an artificial bias towards data repetition. Empirically, the 30B-A3B size offers stronger stability and better fidelity to full-scale trends.

> **译**：对 30B-A3B MoE 模型的内部实验证明了其相比较小代理模型（proxies）的卓越性能和稳定性。虽然较小模型的计算成本较低，但它们通常无法捕捉复杂推理的细微差别，且缺乏记忆长尾模式的能力，从而导致对数据重复的人为偏差。从经验上看，30B-A3B 的规模提供了更强的稳定性和对全尺寸趋势更好的保真度。

## Appendix D Post Training Details

This section describes the post-training process that refines the base model into a high-performance agentic system, covering SFT with rigorous data processing and quality control, followed by large-scale RL to further improve reasoning, tool use, and generalization.

> **译**：本节描述了将基础模型精炼为高性能智能体系统的后训练过程，涵盖了具有严格数据处理和质量控制的 SFT，以及旨在进一步提升推理、工具使用和泛化能力的大规模 RL。

### D.1 SFT Details

#### D.1.1 SFT Data Processing Pipeline

Across all domains, we apply a unified data processing pipeline that emphasizes answer verifiability, reasoning quality, and execution realism. To ensure overall data integrity, the aggregated dataset undergoes a strict two-stage filtration process:

> **译**：在所有领域中，我们都应用了一个强调答案可验证性、推理质量和执行真实性的统一数据处理管道。为确保整体数据完整性，聚合后的数据集需经过严格的两阶段过滤过程：

- 1.

Rule-based Filtering: We eliminate low-quality data exhibiting degenerate patterns, such as infinite repetition, harmful content, and personally identifiable information.

> **译**：基于规则的过滤：我们剔除表现出退化模式的低质量数据，例如无限重复、有害内容以及个人身份信息。

- 2.

Model-based Filtering: We utilize specialized models to detect and filter out linguistically inconsistent data. By identifying and removing samples with unnatural language mixing, we significantly refine the dataset’s linguistic purity and overall quality.

> **译**：基于模型的过滤：我们利用专门的模型来检测和过滤掉语言上不一致的数据。通过识别并移除语言混合不自然的样本，我们显著提升了数据集的语言纯度和整体质量。

- 3.

Decontamination: We conduct comprehensive benchmark decontamination to prevent test set leakage. This involves both exact matching (with digit masking to catch numerical modifications) and NN-gram matching.

> **译**：去污染：我们进行全面的基准去污染以防止测试集泄漏。这包括精确匹配（带数字掩码以捕获数值修改）和 NN-gram 匹配。

This process yields a final refined dataset of 871k samples, totaling 7.23B tokens.The detailed distribution of the SFT data is presented in Table 3.

> **译**：这一过程产出了最终精炼的 87.1 万个样本数据集，总计 7.23B tokens。SFT 数据的详细分布如表 3 所示。

### D.2 RL Details and Ablations

This section details the large-scale RL post-training, covering data curation, asynchronous search-agent training, and ablations on dense and MoE models.

> **译**：本节详细介绍了大规模 RL 后训练，涵盖数据 curation（整理）、异步搜索智能体训练，以及针对稠密和 MoE 模型的消融实验。

#### D.2.1 Data Curation

We curate the RL training dataset by aggregating problems from open-source collections and competition archives spanning competitive coding, STEM, and synthetic data for general RLVR training. To prevent data contamination, we strictly exclude problems from competitions held during 2024–2026. The dataset is further augmented with: (i) synthetic arithmetic problems involving 11–13 digit integers; (ii) a generator–validator pipeline that synthesizes additional test cases for coding tasks; and (iii) synthetic environments for general reasoning tasks, such as puzzle and instruction following.

> **译**：我们通过聚合来自开源集合和竞赛档案的问题来策划强化学习训练数据集，涵盖编程竞赛、STEM 以及用于通用 RLVR 训练的合成数据。为了防止数据污染，我们严格排除了 2024–2026 年期间举办的竞赛题目。该数据集还通过以下方式进一步增强：(i) 包含 11-13 位整数的合成算术题；(ii) 一个为编程任务合成额外测试用例的生成器-验证器流水线；以及 (iii) 用于通用推理任务（如谜题和指令遵循）的合成环境。

We apply a two-stage filtering process. First, deterministic rule-based pruning removes prompts containing images, external links, or open-ended requirements without a unique final answer. Second, an accuracy-based filter excludes trivial or degenerate problems. During training, each batch is constructed by sampling from different domains according to predefined sampling probabilities.

> **译**：我们应用了两阶段过滤流程。首先，确定性的基于规则的剪枝移除了包含图像、外部链接或没有唯一最终答案的开放式需求的提示词。其次，基于准确率的过滤器排除了琐碎或退化的题目。在训练过程中，每个批次都是根据预定义的采样概率从不同领域中采样构建的。

#### D.2.2 Reward System

Verifiable Rewards.

> **译**：可验证奖励。

For STEM tasks, we employ gpt-oss-120b [33] as the verifier model, using the following structured prompt (originally in Chinese) to rigorously assess final-answer correctness. For coding tasks, we utilize sandboxes to validate code execution against test cases with soft reward.

> **译**：对于 STEM 任务，我们采用 gpt-oss-120b [33] 作为验证器模型，使用以下结构化提示词（最初为中文）来严格评估最终答案的正确性。对于编程任务，我们利用沙箱来根据带有软奖励的测试用例验证代码执行情况。

#### D.2.3 RL Ablation Details

MIS-PO vs. GSPO.(a)Comparison on the dense model. While GSPO also effectively reduces the variance of the actor gradient norm, its efficiency is inferior to that of MIS-PO. Under the same iteration budget, MIS-PO achieves higher rewards and all acceptance ratio.(b)Comparison on the MoE model.(1) Efficiency: MIS-PO demonstrates superior sample efficiency, achieving higher rewards with accelerated convergence, whereas GSPO plateaus around iteration 200. (2) Stability: GSPO exhibits an increasing training-inference discrepancy during training, quantified by the density ratio πθold/πθvllm\pi_{\theta_{\text{old}}}/\pi_{\theta_{\text{vllm}}} (where πθvllm\pi_{\theta_{\text{vllm}}} is the rollout policy in the inference backend and πθold\pi_{\theta_{\text{old}}} is the pre-update policy snapshot in the training backend). Conversely, MIS-PO consistently maintains this discrepancy within a stable range.Figure 7: Performance comparison between MIS-PO and GSPO. The top figure (a) shows results on the dense model, and the bottom figure (b) shows results on the MoE model. MIS-PO consistently outperforms GSPO in both efficiency and stability across different architectures.

> **译**：MIS-PO 与 GSPO 的对比。(a) 密集模型的对比。虽然 GSPO 同样有效地降低了动作梯度范数的方差，但其效率逊于 MIS-PO。在相同的迭代预算下，MIS-PO 实现了更高的奖励和全接受率。(b) MoE 模型的对比。(1) 效率：MIS-PO 展现出更优的样本效率，以更快的收敛速度实现更高的奖励，而 GSPO 在迭代 200 左右进入平台期。(2) 稳定性：GSPO 在训练过程中表现出不断增加的训练-推理差异，通过密度比 \(\pi_{\theta_{\text{old}}}/\pi_{\theta_{\text{vllm}}}\)（其中 \(\pi_{\theta_{\text{vllm}}}\) 是推理后端的 rollout 策略，\(\pi_{\theta_{\text{old}}}\) 是训练后端的更新前策略快照）进行量化。相反，MIS-PO 始终将该差异保持在稳定范围内。图 7：MIS-PO 与 GSPO 的性能对比。上方图 (a) 显示了密集模型的结果，下方图 (b) 显示了 MoE 模型的结果。在不同架构下，MIS-PO 在效率和稳定性上均持续优于 GSPO。

To rigorously validate the effectiveness of our method, we benchmark MIS-PO against GSPO [36] on both Dense and MoE architectures. We select GSPO as the primary baseline because it represents a competitive strategy for reducing the gradient variance inherent in importance sampling. In our implementation, we extend the original GSPO estimator to the actor-critic setting by integrating its Generalized Importance Sampling mechanism into the actor loss. Specifically, we replace the standard token-level importance sampling ratio with the geometric mean of trajectory-level ratios. The resulting actor loss is formulated as follows (γ=λ=1\gamma=\lambda=1):

> **译**：为了严格验证我们方法的有效性，我们在密集模型和 MoE 架构上将 MIS-PO 与 GSPO [36] 进行了基准测试。我们选择 GSPO 作为主要基线，因为它代表了一种用于减少重要性采样固有的梯度方差的竞争性策略。在我们的实现中，通过将广义重要性采样机制集成到动作损失中，我们将原始的 GSPO 估计器扩展到动作-评论家（actor-critic）设置。具体而言，我们用轨迹级比率的几何平均值替代了标准的标记级重要性采样比率。由此产生的动作损失公式如下（\(\gamma=\lambda=1\)）：

 |  | rτ​(θ)=(∏t=0T−1πθ​(at|st)πθold​(at|st))1T\displaystyle r_{\tau}(\theta)=\left(\prod_{t=0}^{T-1}\frac{\pi_{\theta}(a_{t}|s_{t})}{\pi_{\theta_{\text{old}}}(a_{t}|s_{t})}\right)^{\frac{1}{T}} |  | (14)

 |  | A^t=R^−Vϕ​(st)\displaystyle\hat{A}_{t}=\hat{R}-V_{\phi}(s_{t}) |  | (15)

 |  | ℒactorGSPO=−𝔼τ∼πθvllm​[𝕀⁡(xt)⋅𝕀⁡(ρ¯​(τ))⋅min⁡(rτ​(θ)​A^t,clip​(rτ​(θ),1−ϵ,1+ϵ)​A^t)]\displaystyle\mathcal{L}^{\text{GSPO}}_{\text{actor}}=-\mathbb{E}_{\tau\sim\pi_{\theta_{\text{vllm}}}}\left[\mathbb{I}(x_{t})\cdot\mathbb{I}(\bar{\rho}(\tau))\cdot\min(r_{\tau}(\theta)\hat{A}_{t},\text{clip}(r_{\tau}(\theta),1-\epsilon,1+\epsilon)\hat{A}_{t})\right] |  | (16)

To ensure a fair comparison, we apply the same token- and sample-level masking strategies used in MIS-PO to exclude data with significant training–inference mismatches. Regarding the clip ratio ϵ\epsilon, we conduct a grid search over {1,2,3,4}×10−4\{1,2,3,4\}\times 10^{-4}. We adopt ϵ=10−4\epsilon=10^{-4} for all experiments primarily because it achieves the best benchmark performance after 200 RL training steps. Additionally, we observe that this setting yields a clip fraction of approximately 15%, consistent with the original GSPO [36].

> **译**：为了确保公平比较，我们应用了与 MIS-PO 相同的标记级和样本级掩码策略，以剔除存在显著训练-推理不匹配的数据。关于裁剪比率 \(\epsilon\)，我们在 \(\{1,2,3,4\}\times 10^{-4}\) 范围内进行了网格搜索。我们为所有实验采用 \(\epsilon=10^{-4}\)，主要是因为它在经过 200 个强化学习训练步后获得了最佳的基准测试性能。此外，我们观察到此设置产生的裁剪比例约为 15%，这与原始的 GSPO [36] 一致。

Figure 7 presents the comparative results. Empirically, MIS-PO demonstrates superior sample efficiency and scalability compared to GSPO. Crucially, MIS-PO effectively constrains the training-inference mismatch within a stable range. This stability proves particularly critical for the large-scale RL training of MoE models, where the baseline GSPO fails to maintain consistent convergence.

> **译**：图 7 展示了对比结果。从经验来看，与 GSPO 相比，MIS-PO 表现出更优越的样本效率和可扩展性。至关重要的是，MIS-PO 有效地将训练-推理不匹配限制在稳定范围内。这种稳定性对于 MoE 模型的大规模强化学习训练尤为关键，在这些模型中，基线 GSPO 无法维持持续的收敛。

Extended Training Dynamics on MoE.

> **译**：MoE 上的扩展训练动态。

To further validate the scalability of our method, we conduct an extended training run of MIS-PO on the MoE model using a challenging dataset. As illustrated in Figure 8, the model maintains a continuous upward trend in rewards, stable actor gradient norms, and well-controlled entropy levels. These results empirically confirm that MIS-PO is reliability for large-scale MoE off-policy RL training.

> **译**：为了进一步验证我们方法的可扩展性，我们在 MoE 模型上使用具有挑战性的数据集进行了 MIS-PO 的扩展训练运行。如图 8 所示，模型在奖励方面保持了持续上升的趋势、稳定的动作梯度范数以及控制良好的熵水平。这些结果从经验上证实了 MIS-PO 对于大规模 MoE 离线强化学习训练的可靠性。

Figure 8: Extended training dynamics of MIS-PO on the MoE model. The metrics include Reward (left), Actor Gradient Norm (middle), and Entropy (right). Notably, the middle panel displays the raw gradient norm without smoothing or downsampling to highlight the stability of the optimization.

> **译**：图 8：MIS-PO 在 MoE 模型上的扩展训练动态。指标包括奖励（左）、动作梯度范数（中）和熵（右）。值得注意的是，中间面板显示的是未经平滑或降采样的原始梯度范数，以突显优化的稳定性。

#### D.2.4 Search Agent

Regarding the training architecture, the early client–server one-step off-policy framework is severely bottlenecked by long-tail latency: approximately 5% of samples accounted for roughly 80% of the generation cost. However, our observations indicate that the policy exhibits strong robustness to staleness, maintaining stable performance even with a latency of approximately 20 steps. Consequently, we adopt the FullyAsync paradigm, decoupling generation and updates into a completely asynchronous process. Furthermore, to minimize inference overhead during multi-turn interactions, we implement sticky scheduling, where the same session is consistently dispatched to the same node to maximize KV-cache reuse. Overall, this configuration achieves an approximate 10×10\times efficiency gain while maintaining training stability.

> **译**：关于训练架构，早期的客户端-服务器一步离线（one-step off-policy）框架严重受制于长尾延迟：大约 5% 的样本占了约 80% 的生成成本。然而，我们的观察表明，策略对陈旧性（staleness）表现出很强的鲁棒性，即使在约 20 步的延迟下也能保持稳定的性能。因此，我们采用了 FullyAsync 范式，将生成和更新解耦为一个完全异步的过程。此外，为了最小化多轮交互期间的推理开销，我们实现了粘性调度（sticky scheduling），将相同的会话始终调度到相同的节点，以最大化 KV 缓存重用。总体而言，该配置在保持训练稳定性的同时，实现了大约 \(10\times\) 的效率提升。

Throughout the training process, the FullyAsync paradigm demonstrates robust stability, evidenced by a sustained increase in rewards and a Truncated Importance Sampling (TIS) truncation rate maintained within a controllable range, thereby indicating limited policy drift induced by asynchrony. Notably, we observe that distinct from the limited scalability of “RL from zero” regarding training budgets, injecting task-relevant knowledge and tool-use priors during the mid-training phase elicited significantly higher performance gains and a more stable emergence of capabilities during the RL.

> **译**：在整个训练过程中，FullyAsync 范式展现出了强大的稳定性，表现为奖励持续增长以及截断重要性采样（TIS）截断率维持在可控范围内，从而表明异步性引起的策略漂移有限。值得注意的是，我们观察到，与“从零开始的强化学习”（RL from zero）在训练预算方面的有限可扩展性不同，在训练中期注入任务相关知识和工具使用先验，显著引发了更高的性能增益，并使强化学习期间的能力涌现更加稳定。

 | Model | BrowseComp | BrowseComp-ZH | GAIA | xbenchDeepSearch-2505 | xbenchDeepSearch-2510 | Avg Gain

 | Agent Δ\Deltaavg@3 (Metric: Pass Rate %)

 | Step 3.5 Flash* | 1.5 ▲\mkern-2.0mu\blacktriangle50.1 | 25.0 ▲\mkern-2.0mu\blacktriangle41.9 | 17.0 ▲\mkern-2.0mu\blacktriangle67.5 | 26.0 ▲\mkern-2.0mu\blacktriangle57.7 | 11.3 ▲\mkern-2.0mu\blacktriangle42.7 | 52.0

 | Kimi K2-Thinking* | 3.6 ▲\mkern-2.0mu\blacktriangle37.9 | 23.8 ▲\mkern-2.0mu\blacktriangle38.5 | 18.8 ▲\mkern-2.0mu\blacktriangle36.6 | 28.7 ▲\mkern-2.0mu\blacktriangle39.3 | 14.3 ▲\mkern-2.0mu\blacktriangle27.0 | 35.9

 | Kimi K2.5* | 7.4 ▲\mkern-2.0mu\blacktriangle53.2 | 40.3 ▲\mkern-2.0mu\blacktriangle22.0 | 26.7 ▲\mkern-2.0mu\blacktriangle49.2 | 36.0 ▲\mkern-2.0mu\blacktriangle40.3 | 19.7 ▲\mkern-2.0mu\blacktriangle36.6 | 40.2

 | DeepSeek V3.2 | 8.1 ▲\mkern-2.0mu\blacktriangle43.3 | 41.2 ▲\mkern-2.0mu\blacktriangle23.8 | 23.4 ▲\mkern-2.0mu\blacktriangle51.7 | 35.7 ▲\mkern-2.0mu\blacktriangle41.3 | 18.7 ▲\mkern-2.0mu\blacktriangle30.6 | 38.1

 | GLM-4.7 | 3.4 ▲\mkern-2.0mu\blacktriangle48.6 | 30.2 ▲\mkern-2.0mu\blacktriangle36.4 | 19.6 ▲\mkern-2.0mu\blacktriangle26.5 | 29.7 ▲\mkern-2.0mu\blacktriangle34.6 | 19.3 ▲\mkern-2.0mu\blacktriangle23.4 | 33.9

 | MiniMax M2.1 | 1.3 ▲\mkern-2.0mu\blacktriangle46.1 | 10.1 ▲\mkern-2.0mu\blacktriangle37.7 | 15.4 ▲\mkern-2.0mu\blacktriangle30.9 | 18.7 ▲\mkern-2.0mu\blacktriangle46.6 | 6.0 ▲\mkern-2.0mu\blacktriangle36.3 | 39.5

 | MiMo-V2 Flash | 0.9 ▲\mkern-2.0mu\blacktriangle44.5 | 12.9 ▲\mkern-2.0mu\blacktriangle38.3 | 12.9 ▲\mkern-2.0mu\blacktriangle42.3 | 19.7 ▲\mkern-2.0mu\blacktriangle49.6 | 6.3 ▲\mkern-2.0mu\blacktriangle13.7 | 37.7

 | Gemini 3.0 Pro | 25.2 ▲\mkern-2.0mu\blacktriangle12.6 | New A | 32.1 ▲\mkern-2.0mu\blacktriangle44.5 | 45.0 ▲\mkern-2.0mu\blacktriangle32.0 | New A | 29.7

 | Claude Sonnet 4.5 | 1.4 ▲\mkern-2.0mu\blacktriangle22.7 | 21.2 ▲\mkern-2.0mu\blacktriangle19.6 | 16.2 ▲\mkern-2.0mu\blacktriangle54.7 | 24.7 ▲\mkern-2.0mu\blacktriangle42.6 | 7.3 ▲\mkern-2.0mu\blacktriangle37.7 | 35.5

Table 11: Impact of Tool Usage on Agent Performance. Each cell displays the Baseline Score (internal knowledge only) followed by the ▲\mkern-2.0mu\blacktrianglePerformance Gain achieved by enabling search tools. The final score is the sum of both values. Avg Gain highlights the model’s ability to leverage external information to improve results. Models marked with * denote tool results measured under a 256K setting; the setting for other models is unspecified.

> **译**：表 11：工具使用对智能体性能的影响。每个单元格显示基线得分（仅内部知识），后跟启用搜索工具实现的 \(\Delta\) 性能增益。最终得分为两个值的总和。平均增益凸显了模型利用外部信息改善结果的能力。标有 * 的模型表示在 256K 设置下测量的工具结果；其他模型的设置未指定。

Discussion. To rigorously evaluate agentic competence isolated from parametric memorization, we focus on the tool-usage gain, defined as:

> **译**：讨论。为了在隔离参数化记忆的情况下严格评估智能体能力，我们聚焦于工具使用增益，定义为：

 |  | Δtool=Scorewith tools−Scoreno tools\Delta_{\text{tool}}=\text{Score}_{\text{with tools}}-\text{Score}_{\text{no tools}} |

This metric decouples the model’s inherent knowledge from its ability to dynamically leverage external tools. As detailed in Table 11, Step 3.5 Flash demonstrates the most robust capability to leverage external information, achieving the highest average gain (52.052.0) and leading significantly on complex benchmarks such as GAIA and xbench-DeepSearch.

> **译**：该指标将模型的固有知识与其动态利用外部工具的能力解耦。如表 11 详述，Step 3.5 Flash 展现出最强大的利用外部信息的能力，实现了最高的平均增益（52.0），并在 GAIA 和 xbench-DeepSearch 等复杂基准测试中大幅领先。

This distinction is critical because high absolute scores on benchmarks like BrowseComp can sometimes stem from strong internalized knowledge rather than effective search strategies. A smaller Δtool\Delta_{\text{tool}} in a high-performing model may ambiguously indicate either high efficiency (the model already “knows” the answer) or a failure to effectively utilize tools to improve results. Conversely, a large Δtool\Delta_{\text{tool}} explicitly signals the model’s proficiency in bridging knowledge gaps through retrieval. Therefore, we argue that future optimization should not merely chase higher absolute scores (“benchmark grinding”), but should aim to maximize this Δtool\Delta_{\text{tool}} in long-context, evidence-critical scenarios. This ensures the agent is truly mastering the process of information retrieval and reasoning, rather than overfitting to static knowledge or benchmark artifacts.

> **译**：这一区别至关重要，因为像 BrowseComp 等基准测试中的高绝对得分有时可能源于模型强大的内部化知识，而非有效的搜索策略。在高性能模型中，较小的 \(\Delta_{\text{tool}}\) 可能含糊地暗示了两种情况：要么是高效率（模型已经“知道”答案），要么是未能有效利用工具来改善结果。相反，较大的 \(\Delta_{\text{tool}}\) 明确地表明了模型通过检索来弥补知识差距的熟练程度。因此，我们认为未来的优化不应仅仅追求更高的绝对分数（“刷榜”），而应在长上下文、证据至关重要的场景中最大化这个 \(\Delta_{\text{tool}}\)。这确保了智能体真正掌握了信息检索和推理的过程，而不是对静态知识或基准测试伪影进行过拟合。

### D.3 Tool-integrated Reasoning and Parallel Reasoning

In this section, we introduce two primary methodologies for test-time scaling in Step 3.5 Flash: tool-integrated reasoning and parallel reasoning.

> **译**：在本节中，我们介绍了 Step 3.5 Flash 中用于测试期扩展的两种主要方法：工具集成推理和并行推理。

Tool-integrated Reasoning

> **译**：工具集成推理

For complex reasoning tasks, we integrate the model with a Python interpreter to facilitate tool-assisted reasoning. In this framework, the model operates within a sandbox to iteratively think and execute code for computational, simulation, and visualization purposes. In our experiments, we evaluate on AIME 2025, HMMT 2025, IMO-AnswerBench, GPQA, HLEtext{}_{\text{text}}, and ARC-AGI-1 with a 100-turn limit. As shown in Table 12, tool-integrated reasoning significantly enhances performance across challenging mathematics, STEM, and puzzle benchmarks, highlighting the advanced agentic reasoning capabilities of Step 3.5 Flash.

> **译**：对于复杂的推理任务，我们将模型与 Python 解释器集成，以促进工具辅助推理。在该框架中，模型在沙箱内运行，以迭代的方式思考并执行代码，用于计算、模拟和可视化目的。在我们的实验中，我们在 AIME 2025、HMMT 2025、IMO-AnswerBench、GPQA、\(\text{HLE}_{\text{text}}\) 和具有 100 轮限制的 ARC-AGI-1 上进行了评估。如表 12 所示，工具集成推理显著增强了模型在充满挑战的数学、STEM 和谜题基准测试中的表现，突显了 Step 3.5 Flash 先进的智能体推理能力。

 | Benchmark | Step 3.5 Flash | Step 3.5 Flash w. Python

 | AIME 2025 | 97.3 | 99.8 (+2.5)

 | HMMT 2025 Feb. | 98.4 | 98.7 (+0.3)

 | HMMT 2025 Nov. | 94.0 | 98.0 (+4.0)

 | IMO-AnswerBench | 85.4 | 86.7 (+1.3)

 | GPQA-Diamond | 83.5 | 84.4 (+0.9)

 | HLEtext{}_{\text{text}} | 23.1 | 26.5 (+3.4)

 | ARC-AGI-1 | 54.8 | 56.5 (+1.7)

Table 12: Comparison of Step 3.5 Flash and Step 3.5 Flash w. Python.Tool-integrated Parallel Reasoning

> **译**：表 12：Step 3.5 Flash 与搭载 Python 的 Step 3.5 Flash 的对比。工具集成并行推理

We present a preliminary exploration of extending PaCoRe to a multi-turn interactive environment. By design, PaCoRe preserves the standard LLM message interface. This compatibility allows for seamless integration into existing agentic frameworks that utilize multi-turn tool interaction. To adapt PaCoRe to this setting, we implement a state-aware input serialization protocol as shown in Table 14.

> **译**：我们对将 PaCoRe 扩展到多轮交互环境进行了初步探索。按设计，PaCoRe 保留了标准的 LLM 消息接口。这种兼容性允许无缝集成到利用多轮工具交互的现有智能体框架中。为了将 PaCoRe 适配到此设置，我们实现了如表 14 所示的状态感知输入序列化协议。

We evaluate this approach on the GPQA and HLEtext{}_{\text{text}} benchmarks using Step 3.5 Flash equipped with a Python interpreter. As shown in Table 13, extending parallel reasoning to these agentic loops yields significant performance improvements over the standard reasoning baseline. These findings demonstrate that PaCoRe effectively generalizes to environments requiring interactive feedback, highlighting a promising avenue for agentic test-time scaling.

> **译**：我们使用配备了 Python 解释器的 Step 3.5 Flash，在 GPQA 和 \(\text{HLE}_{\text{text}}\) 基准测试上评估了这种方法。如表 13 所示，将并行推理扩展到这些智能体循环中，与标准推理基线相比，带来了显着的性能提升。这些发现表明，PaCoRe 可以有效地泛化到需要交互式反馈的环境中，凸显了智能体测试期扩展的一个有前景的发展方向。

 | Benchmark w. Python | Step 3.5 Flash | Step 3.5 Flash + PaCoRe

 | GPQA-Diamond | 84.4 | 85.7 (+1.3)

 | HLEtext{}_{\text{text}} | 26.5 | 28.2 (+1.7)

Table 13: Comparison of Step 3.5 Flash w. Python and the same model with PaCoRe test-time scaling.

> **译**：表 13：搭载 Python 的 Step 3.5 Flash 与采用 PaCoRe 测试期扩展的同款模型的对比。

 | Panel A: Standard User Query (Last role: user)

 | You are given a problem and a list of reference responses. Your job is to analyze these references and provide your own response.

 | Original Problem:

 | {{ original_content }}

 | Reference Responses:

 | Note: Some references may contain <tool_call> tags indicating tool calls the reference intended to make.

 | These tool calls have NOT been executed - they are shown only as reference for your analysis.

 | {% for response in ref_responses %}

 | Reference {{ loop.index }}:

 | {{ response }}

 | {% endfor %}

 | Now, based on the original problem and reference responses above, please provide your own comprehensive solution.

 | Panel B: Tool Observation (Last role: tool)

 | You are given a tool response and a list of reference responses analyzing it. Your job is to analyze these references and provide your own response.

 | Original Tool Response:

 | {{ original_content }}

 | Reference Responses:

 | [Same preamble regarding unexecuted tool calls as in Panel A]

 | {% for response in ref_responses %}

 | Reference {{ loop.index }}:

 | {{ response }}

 | {% endfor %}

 | Now, based on the original tool response and reference responses above, please provide your own comprehensive analysis and next steps.

Table 14: Input serialization templates for Tool-integrated PaCoRe. We introduce distinct templates to handle the initial user query (Panel A) and subsequent tool observations (Panel B). Note that tool_calls within reference branches are serialized as text for analysis.

> **译**：表 14：工具集成 PaCoRe 的输入序列化模板。我们引入了不同的模板来处理初始用户查询（面板 A）和随后的工具观察（面板 B）。请注意，为了便于分析，参考分支中的 \(\text{tool\_calls}\) 已被序列化为文本。

## Appendix E Detailed Evaluation Protocols and Prompts

This section provides the implementation details for our evaluation suite. We outline the specific prompt templates, few-shot configurations, and the judge models employed across different benchmarks. For complex metrics, such as those used in long-context or reasoning tasks, we also detail the underlying calculation logic and scoring criteria to ensure reproducibility. In the templates provided below, {question} denotes the placeholder for the textual problem description, while other placeholders (e.g., {test}, {context}) represent task-specific information.

> **译**：本节提供了我们评估套件的实现细节。我们概述了跨不同基准测试采用的具体提示词模板、少样本配置以及评判模型。对于复杂指标（例如长上下文或推理任务中使用的指标），我们还详细说明了底层计算逻辑和评分标准，以确保可复现性。在下面提供的模板中，\(\{\text{question}\}\) 表示文本问题描述的占位符，而其他占位符（例如 \(\{\text{test}\}\)、\(\{\text{context}\}\)）代表任务特定的信息。

### E.1 Evaluation Details of Pre-trained Models

#### E.1.1 General language understanding and reasoning benchmarks

BBH.

We use the official CoT-prompts 777 https://github.com/suzgunmirac/BIG-Bench-Hard/tree/main/cot-prompts of BBH [136], with only "Q:" and "A:" replaced by "Problem:" and "Solution:" as follows:

> **译**：我们使用了 BBH [136] 的官方 CoT 提示词 777（https://github.com/suzgunmirac/BIG-Bench-Hard/tree/main/cot-prompts），仅将 “Q:” 和 “A:” 分别替换为 “Problem:” 和 “Solution:”，具体如下：

MMLU.

We use the official evaluation metric of MMLU [137] with 5-shot. We employ the following task-specific system prompt:

> **译**：我们使用 MMLU [137] 的官方评估指标和 5-shot。我们采用以下任务特定的系统提示词：

The corresponding question prompt is structured as follows:

> **译**：相应的提问提示词构建如下：

MMLU-Redux.

We use the official evaluation metric of MMLU-Redux [138] with 5-shot. and employ the following question prompt:

> **译**：我们使用 MMLU-Redux [138] 的官方评估指标和 5-shot，并采用以下问题提示词：

MMLU-Pro.

We follow the official evaluation metric of MMLU-Pro [139] with 5-shot. All evaluations use the following system prompt:

> **译**：我们遵循 MMLU-Pro [139] 的官方评估指标和 5-shot。所有评估均使用以下系统提示词：

The question prompt is structured as follows, with a deliberate trailing space after the final period:

> **译**：问题提示词结构如下，在最终句号后面刻意留有一个尾随空格：

Notably, we observe that a subset of the original MMLU-Pro dataset (470 out of 12,102 questions) contained an inconsistent leading space before the ground-truth options. We explicitly remove these spaces to mitigate potential formatting bias and ensure evaluation consistency.

> **译**：值得注意的是，我们观察到原始 MMLU-Pro 数据集的一个子集（12,102 个问题中有 470 个）在真实标签选项之前包含了一个不一致的前导空格。我们明确删除了这些空格，以减轻潜在的格式偏差并确保评估的一致性。

HellaSwag.

We use the official evaluation metric of HellaSwag [140] with 10-shot. We employ the following question prompt:

> **译**：我们使用 HellaSwag [140] 的官方评估指标和 10-shot。我们采用以下问题提示词：

WinoGrande.

We use the official evaluation metric of WinoGrande [141] with 5-shot. The question prompt is structured to present the binary choices clearly:

> **译**：我们使用 WinoGrande [141] 的官方评估指标和 5-shot。问题提示词的结构旨在清晰地呈现二选一的选择：

GPQA.

We use the official evaluation metric of GPQA [142] with 5-shot. The question prompt is structured to present the choices clearly:

> **译**：我们使用 GPQA [142] 的官方评估指标和 5-shot。问题提示词的结构旨在清晰地呈现各项选择：

SuperGPQA.

We use the official evaluation metric of SuperGPQA [143] with 5-shot. The question prompt follows a Chain-of-Thought (CoT) structure, where each few-shot example includes a step-by-step derivation leading to the final answer:

> **译**：我们使用 SuperGPQA [143] 的官方评估指标和 5-shot。问题提示词遵循思维链（CoT）结构，其中每个少样本示例都包含一个通往最终答案的逐步推导过程：

SimpleQA.

We use the official evaluation metric of SimpleQA [144] with 5-shot. As SimpleQA requires open-ended short answers, we employ an LLM-based judgement for evaluation, specifically using gpt-oss-120b[33] as the judge model. The question prompt is formatted as a concise query:

> **译**：我们使用 SimpleQA [144] 的官方评估指标和 5-shot。由于 SimpleQA 需要开放式的简短答案，我们采用基于 LLM 的判定来进行评估，具体使用 \(\text{gpt-oss-120b}\) [33] 作为评判模型。问题提示词被格式化为一个简洁的查询：

#### E.1.2 Mathematics reasoning benchmarks

GSM8K.

We use the official evaluation metric of GSM8K [145] with 8-shot. The question prompt is designed to elicit CoT reasoning by using the following template:

> **译**：我们使用 GSM8K [145] 的官方评估指标和 8-shot。问题提示词旨在通过使用以下模板来激发 CoT 推理：

MATH.

We use the official evaluation metric of MATH [146] with 4-shot. The question prompt is structured with explicit problem and solution delimiters:

> **译**：我们使用 MATH [146] 的官方评估指标和 4-shot。问题提示词通过显式的问题和解答分隔符进行结构化：

#### E.1.3 Coding benchmarks

HumanEval.

We use the official evaluation metric of HumanEval[147] with 3-shot. The question prompt is structured with three ground-truth examples to provide contextual guidance for code generation:

> **译**：我们使用 HumanEval [147] 的官方评估指标和 3-shot。问题提示词由三个真实示例构成，为代码生成提供上下文指导：

MBPP.

We follow the official evaluation metric of MBPP[148] with 3-shot.

> **译**：我们遵循 MBPP [148] 的官方评估指标和 3-shot。

HumanEval+.

We follow the official evaluation metric of HumanEval+ [149] with 3-shot.

> **译**：我们遵循 HumanEval+ [149] 的官方评估指标和 3-shot。

MBPP+.

We use the official evaluation metric of MBPP+ [149] with zero-shot. We employ a structured instruction prompt that specifies the task requirements and includes a sample test case for alignment:

> **译**：我们使用 MBPP+ [149] 的官方评估指标和 zero-shot。我们采用结构化的指令提示词，该提示词指定了任务要求并包含一个用于对齐的样本测试用例：

MultiPL-E.

We use the official evaluation metric of MultiPL-E [150] with zero-shot. We follow the official test cases to judge the generated code.

> **译**：我们使用 MultiPL-E [150] 的官方评估指标和 zero-shot。我们遵循官方测试用例来评判生成的代码。

#### E.1.4 Chinese understanding benchmarks

C-Eval.

We use the official evaluation metric of C-Eval [151] and add a 5-shot setting. We employ the following system prompt:

> **译**：我们使用 C-Eval [151] 的官方评估指标并增加了 5-shot 设置。我们采用以下系统提示词：

The corresponding question prompt is structured as follows:

> **译**：相应的提问提示词构建如下：

CMMLU.

We use the official evaluation metric of CMMLU [152] and add a 5-shot setting. We employ the following system prompt:

> **译**：我们使用 CMMLU [152] 的官方评测指标，并添加了 5-shot 设置。我们采用以下系统提示词：

The corresponding question prompt is structured as follows:

> **译**：相应的提问提示词构建如下：

C-SimpleQA.

We use the official evaluation metric and LLM-based judgement protocols of Chinese SimpleQA [153]. We add a 5-shot setting and use gpt-oss-120b[33] as the judge model. We employ the following question prompt:

> **译**：我们使用 Chinese SimpleQA [153] 的官方评测指标和基于 LLM 的判定协议。我们添加了 5-shot 设置，并使用 gpt-oss-120b [33] 作为裁判模型。我们采用以下提问提示词：

### E.2 Evaluation Details of Post-Trained Models

In this section, we detail the evaluation protocols used to assess the post-trained models across a diverse set of agentic tasks. Our evaluations span both code-centric and general-purpose agent settings, covering software engineering, terminal interaction, deep search, research workflows, and real-world tool use. We report standardized metrics under carefully controlled environments and inference budgets to ensure fair, stable comparisons across benchmarks.

> **译**：在本节中，我们详细介绍了用于评估后训练模型在各种 Agent 任务上表现的评测协议。我们的评测涵盖了代码中心型和通用型 Agent 设置，涉及软件 engineering（软件工程）、终端交互、深度搜索、研究工作流以及现实世界的工具使用。我们在精心控制的环境和推理预算下报告标准化指标，以确保跨基准测试的公平、稳定比较。

#### E.2.1 Reasoning benchmarks

CF-Div2-Stepfun.

> **译**：CF-Div2-Stepfun。

Recent studies and advanced benchmarks emphasize the critical need to evaluate models on fresh, competition-level problem [183, 184]. We evaluate the competitive programming capabilities of our model using a custom CodeForces Div. 2 Benchmark 888 https://huggingface.co/datasets/stepfun-ai/CF-Div2-Stepfun. The benchmark comprises 53 problems sourced from official CodeForces Div.2 contests held between September 2024 and February 2025. We develop an offline evaluation framework that utilizes a local grading mechanism as an alternative to real-time online submissions. We try to construct test cases similar to the original test cases. Specifically, we first generate enough small-scale test cases for evaluation correctness coverage, then add randomized data for large-scale testing. Finally, we performed adversarial construction of edge cases by analyzing common error patterns and "hacked" submissions from actual users. Some edge cases are also auto-generated by the stress testing technique, which keeps generating countless test cases until one can distinguish failed submissions from correct submissions. To validate the reliability of this benchmark, we run both correct and representative failed submissions selected from the original contests. Our evaluator correctly identifies 100% of the accepted submissions as "Passed", while 92.45% of the failed submissions are accurately flagged.

> **译**：近期研究和先进的基准测试强调了在新鲜的、竞赛级问题上评估模型的极端重要性 [183, 184]。我们使用定制的 CodeForces Div. 2 Benchmark 888（https://huggingface.co/datasets/stepfun-ai/CF-Div2-Stepfun）评估模型的竞技编程能力。该基准测试包含 53 个问题，均源自 2024 年 9 月至 2025 年 2 月期间举办的官方 CodeForces Div.2 竞赛。我们开发了一个离线评测框架，利用本地评分机制替代实时的在线提交。我们试图构建与原始测试用例相似的测试用例：具体而言，我们首先生成足够的小规模测试用例以评估正确性覆盖率，然后添加用于大规模测试的随机化数据。最后，通过分析实际用户的常见错误模式和“被 hack”的提交，对边界情况进行对抗性构建。部分边界情况也通过压力测试技术自动生成，该技术不断生成无数测试用例，直到能够区分失败提交和正确提交。为验证该基准测试的可靠性，我们运行了从原竞赛中挑选出的正确提交以及具有代表性的失败提交。我们的评测器能将 100% 的通过提交正确识别为“Passed”，同时准确标记出 92.45% 的失败提交。

 |  | Accuracy (avg@8) | Codeforces C++

 | Model | C++ | Python | Java | pass@8 Rating

 | Step 3.5 Flash | 86.1% | 81.5% | 77.1% | 2489

 | Deepseek V3.2 | 81.6% | 66.5% | 80.7% | 2319

 | GLM-4.7 | 74.1% | 63.0% | 70.5% | 2156

 | Kimi K2-Thinking | 67.9% | 60.4% | 58.5% | 1976

 | Minimax-M2.1 | 59.0% | 46.4% | 58.0% | 1869

 | Mimo-V2 Flash | 46.9% | 43.6% | 39.6% | 1658

 | Gemini 3.0 Pro | 83.5% | 74.1% | 81.6% | 2397

 | Claude Opus 4.5 | 72.2% | 68.4% | 68.9% | 2100

Table 15: Full evaluation results of variable models in CF-Div2-Stepfun.

> **译**：表 15：变量模型在 CF-Div2-Stepfun 上的完整评测结果。

We sample 8 responses for each problem and report the average accuracy. The user prompt utilized for this process is:

> **译**：我们为每个问题采样 8 个回复并报告平均准确率。此过程所使用的用户提示词为：

The compilation and execution commands for C++, Python, Java are given below:

> **译**：C++、Python、Java 的编译和执行命令如下给出：

To maintain consistency with competitive programming norms and avoid the inconsistent overhead associated with JIT "warm-up" periods, we use the standard Python interpreter with a double time limit rather than PyPy999 https://pypy.org/. We apply this same double time limit to all Java submissions.

> **译**：为保持与竞技编程规范的一致性，并避免与 JIT“预热”阶段相关的不一致开销，我们使用标准 Python 解释器并配备双倍时间限制，而不是 PyPy999（https://pypy.org/）。我们将同样的双倍时间限制应用于所有 Java 提交。

While the Table 15 reports raw accuracy, we recognize that problem difficulty varies significantly. Therefore, rating scores provide more robust metrics. Although frameworks like CodeELO [185] can calculate competitive ratings, current top-tier models perform so effectively in Division 2 contests that their ratings may result in statistical outliers. Furthermore, we adopt a simplified rating calculation that disregards submission time penalties by assuming all solutions are submitted at the onset of the contest. While this approach deviates from empirical competitive scenarios and may result in ratings that are not directly comparable to human participants, it provides a standardized benchmark for consistent cross-model comparison.

> **译**：尽管表 15 报告了原始准确率，但我们认识到问题难度差异显著。因此，分值评级（rating scores）能提供更稳健的指标。尽管诸如 CodeELO [185] 等框架可以计算竞技评级，但当前顶级模型在 Division 2 竞赛中表现得如此出色，以至于它们的评级可能会导致统计学上的异常值。此外，我们采用了一种简化的评级计算方法，假设所有解决方案都在竞赛开始时提交，从而忽略了提交时间惩罚。虽然这种方法偏离了经验性的竞技场景，且可能导致无法与人类参赛者直接进行评级比较的评级结果，但它为跨模型的一致性比较提供了一个标准化的基准。

LiveCodeBench-v6.

> **译**：LiveCodeBench-v6。

We use the official evaluation method of LiveCodeBench[12]. We employ the following system prompt:

> **译**：我们使用 LiveCodeBench [12] 的官方评测方法。我们采用以下系统提示词：

The corresponding question prompt is structured as follows:

> **译**：相应的提问提示词构建如下：

AIME 2025.

We use the official evaluation method of AIME 2025[170] with repeat@64. We employ the following question prompt:

> **译**：我们使用带 repeat@64 的 AIME 2025 [170] 官方评测方法。我们采用以下提问提示词：

HMMT 2025 Feb./Nov.

We use the official evaluation method of HMMT 2025 [11] with repeat@64. We employ the following question prompt:

> **译**：我们使用带 repeat@64 的 HMMT 2025 [11] 官方评测方法。我们采用以下提问提示词：

IMO-AnswerBench.

> **译**：IMO-AnswerBench。

We use the official evaluation method of IMO-AnswerBench[91] with repeat@64. We employ the following question prompt:

> **译**：我们使用带 repeat@64 的 IMO-AnswerBench [91] 官方评测方法。我们采用以下提问提示词：

MMLU-Pro.

We use the official evaluation method of MMLU-Pro [139]. The processing of dataset remains consistent with our pre-training MMLU-Pro evaluation methodology (see Appendix E.1.1 for details).

> **译**：我们使用 MMLU-Pro [139] 的官方评测方法。数据集的处理方式与我们预训练的 MMLU-Pro 评测方法保持一致（详见附录 E.1.1）。

GPQA-Diamond.

We use the official evaluation method of GPQA-Diamond [142]. We employ the following question prompt:

> **译**：我们使用 GPQA-Diamond [142] 的官方评测方法。我们采用以下提问提示词：

HLEtext{}_{\text{text}}.

> **译**：HLEtext​_{\text{text}}。

We use the official evaluation metric and LLM-based judgement protocols of HLE. We use gpt-oss-120b [33] as the judge model.

> **译**：我们使用 HLE 的官方评测指标和基于 LLM 的判定协议。我们使用 gpt-oss-120b [33] 作为裁判模型。

#### E.2.2 Code Agent benchmarks

SWE-Bench.

SWE-Bench Verified [13] is a high-quality subset of the original SWE-bench dataset, consisting of 500 software engineering tasks rigorously validated by human expert developers to ensure reliable and accurate evaluation. SWE-Bench Multilingual extends the original benchmark to a diverse set of 300 real-world software engineering tasks across 9 programming languages.

> **译**：SWE-Bench Verified [13] 是原始 SWE-bench 数据集的高质量子集，包含 500 个软件工程任务，经过人类专家开发者的严格验证，以确保可靠、准确的评估。SWE-Bench Multilingual 将原始基准测试扩展到横跨 9 种编程语言的 300 个多样化现实世界软件工程任务。

We test the software engineering agent ability of Step 3.5 Flash on SWE-Bench Verified and SWE-Bench Multilingual using our internal agent infrastructure, which is built upon the described session-router architecture. For each evaluation instance, we provision a containerized session orchestrated via Kubernetes. We then perform environment initialization specific to SWE-Bench, which includes removing future commits to prevent data leakage, as well as configuring network proxies and critical system settings. Regarding the agent scaffold, we adopted the OpenHands [131] CodeAct Agent framework, which is widely used in the research community. We enabled a default suite of four tools: execute_bash, str_replace_editor, finish, and think. The max interactive turns is set to 350.

> **译**：我们使用内部 Agent 基础设施测试 Step 3.5 Flash 在 SWE-Bench Verified 和 SWE-Bench Multilingual 上的软件工程 Agent 能力，该基础设施构建于所描述的 session-router 架构之上。对于每个评测实例，我们配置一个通过 Kubernetes 编排的容器化会话。然后，我们执行特定于 SWE-Bench 的环境初始化，包括移除未来的提交以防止数据泄露，以及配置网络代理和关键系统设置。关于 Agent 脚手架（scaffold），我们采用了研究界广泛使用的 OpenHands [131] CodeAct Agent 框架。我们启用了默认的四个工具套件：execute_bash、str_replace_editor、finish 和 think。最大交互轮次设置为 350。

Given the resource-intensive nature of compiled languages, we allocate 12GB of memory for the multilingual setting, whereas the verified instances are restricted to a 4GB limit. In evaluations, the tool execution timeout is set to 1200s, and the model inference parameters are: temperature=1, top-p=0.95. Following the above settings, Step 3.5 Flash reach 74.4% on SWE-Bench Verified, and 67.4% on SWE-Bench Multilingual benchmark with an average score of 4 repeat of runnings. We also cross-evaluate Step 3.5 Flash on other popular agent scaffolds: SWE-Agent [132] with the original agent pipeline settings achieving 74.2% accuracy on SWE-Bench Verified, and standard Claude Code 101010 https://github.com/anthropics/claude-code environment scoring 72.0% with an extended time limit of 4 hours for each instance and no time limit for single tool execution.

> **译**：鉴于编译型语言对资源密集的需求，我们在多语言设置中分配了 12GB 的内存，而 verified 实例则限制在 4GB。在评测中，工具执行超时时间设置为 1200s，模型推理参数为：temperature=1，top-p=0.95。遵循上述设置，Step 3.5 Flash 在 SWE-Bench Verified 上达到 74.4%，在 SWE-Bench Multilingual 基准测试上达到 67.4%，分数为 4 次运行的平均值。我们还在其他热门 Agent 脚手架上对 Step 3.5 Flash 进行了交叉评测：采用原始 Agent 管道设置的 SWE-Agent [132] 在 SWE-Bench Verified 上达到了 74.2% 的准确率，而标准的 Claude Code 101010 环境（https://github.com/anthropics/claude-code）得分为 72.0%，每个实例的扩展时间限制为 4 小时，且单次工具执行没有时间限制。

Terminal-Bench 2.0.

> **译**：Terminal-Bench 2.0。

We test the Terminal-Bench benchmark [16] within remote task-independent containers. We limit the container memory to 16GB. We have deployed an internal Artifactory repository and update the default package sources for all Docker containers. During session creation and dependency installation of the testing phases, the system will retry multiple times if an error occurs. To streamline the system-agent interaction, we modify the Terminus 2 framework so that it automatically interrupts timed-out commands and prevents subsequent commands in the same round from executing, returning a timeout warning to the agent. Accordingly, we modify the command duration control part of the original system prompt:

> **译**：我们在远程与任务无关的容器中测试 Terminal-Bench 基准测试 [16]。我们将容器内存限制为 16GB。我们部署了一个内部 Artifactory 仓库，并更新了所有 Docker 容器的默认包源。在测试阶段的会话创建和依赖项安装期间，如果发生错误，系统将进行多次重试。为了简化系统与 Agent 的交互，我们修改了 Terminus 2 框架，使其能够自动中断超时命令，并防止同一轮次中的后续命令执行，同时向 Agent 返回超时警告。因此，我们修改了原始系统提示词的命令持续时间控制部分：

During inference, we cap the model’s single-turn output at 64k and the maximum context window at 256k for all interactions. The thinking process will be preserved in the multi-round history. If the model output exceeds the 256k context window limit, we execute a pruning context management: Keep the problem statement and the last 50% of history before retrying. We use the inference parameters of top-p=0.95 and temperature=1. The interaction protocol is primarily conducted using XML-formatted structured responses. The agent is limited to 200 interaction rounds and will proceed directly to the testing phase once this limit is reached. The total time limit for interaction and testing is 6 hours.

> **译**：在推理过程中，我们将所有交互的单轮输出上限设为 64k，最大上下文窗口设为 256k。思考过程将在多轮历史记录中得以保留。如果模型输出超过了 256k 上下文窗口的限制，我们会执行一种剪枝上下文管理策略：保留问题描述以及重试前最后 50% 的历史记录。我们采用 top-p=0.95、temperature=1 的推理参数。交互协议主要通过 XML 格式的结构化响应来进行。智能体限制为最多 200 个交互轮次，一旦达到该限制，将直接进入测试阶段。交互和测试的总时间限制为 6 小时。

To ensure consistency, we verify and refine each task’s checker against its problem statement 111111 https://huggingface.co/datasets/zai-org/terminal-bench-2-verified, which improved overall accuracy by approximately 1.5%. Each task is executed across 8 trials. Notably, 88.6% of successful trajectories are completed within 30 interactions. The final pass@8 stands at 67/89, with an avg@8 of 50.98%. Our agent achieves a 100% success rate across all 8 trials in 23 out of 89 tasks. In the successful trajectories, 9.41% of the runs triggered history pruning to manage context limits.

> **译**：为了确保一致性，我们对照其问题描述对每个任务的验证器进行了核对和优化（https://huggingface.co/datasets/zai-org/terminal-bench-2-verified），这使整体准确率提高了约 1.5%。每个任务在 8 次试验中执行。值得注意的是，88.6% 的成功轨迹在 30 次交互内完成。最终的 pass@8 为 67/89，平均 avg@8 为 50.98%。我们的智能体在 89 个任务中的 23 个任务里，所有 8 次试验均达到了 100% 的成功率。在成功的轨迹中，9.41% 的运行触发了历史记录剪枝以管理上下文限制。

 | Setting | Max Output | Max Round | Timeout | Context Management | Avg@8

 | Baseline | 64k | 200 | 6h | ✓ | 50.98%

 | Limit 16k | 16k | 200 | 6h | ✓ | 48.03%

 | Limit 16k w/o Pruning | 16k | 200 | 6h | ×\times | 45.22%

 | Rounds 100 | 64k | 100 | 6h | ✓ | 50.42%

 | Timeout 2h | 64k | 200 | 2h | ✓ | 49.72%

Table 16: Ablation study of inference constraints on Terminal-Bench 2.0.

> **译**：表 16：Terminal-Bench 2.0 上推理约束的消融研究。

The ablation study shows that Limit 16k causes the largest performance drop because the model’s long reasoning for complex tasks often exhausts the token limit before it can output the terminal commands. The further decline to 45.22% when disabling context management under the 16k limit. Meanwhile, Rounds 100 has minimal impact as most tasks finish early. The Timeout 2h decrease reflects that certain tasks involving model training, heavy compilation, or complex environment configuration require more time to complete.

> **译**：消融研究表明，16k 的限制会导致最大的性能下降，因为模型针对复杂任务的长推理往往在能够输出终端命令之前就耗尽了 token 限制。在 16k 限制下禁用上下文 management（管理）时，性能进一步下降至 45.22%。同时，100 轮的影响极小，因为大多数任务都能较早完成。2 小时的超时下降反映出涉及模型训练、繁重编译或复杂环境配置的某些任务需要更多时间才能完成。

#### E.2.3 General Agent benchmarks

Deep Search.

We evaluate our agent’s deep search capabilities on multiple benchmarks (e.g, BrowseComp [17], BrowseComp-ZH [18], GAIA [19], xbench-DeepSearch [20]). The results reported in Table 5 are based on the avg@3 metric; GPT-5.2 xHigh uses avg@1. The agent is equipped with a core toolset including:

> **译**：我们在多个基准测试（例如 BrowseComp [17]、BrowseComp-ZH [18]、GAIA [19]、xbench-DeepSearch [20]）上评估了智能体的深度搜索能力。表 5 中报告的结果基于 avg@3 指标；GPT-5.2 xHigh 使用 avg@1。智能体配备了一套核心工具集，包括：

- •

search: Executes multiple search queries in parallel.

> **译**：search：并行执行多个搜索查询。

- •

visit: Analyzes the content of the webpage to answer specific questions based on LLM.

> **译**：visit：分析网页内容，基于 LLM 回答特定问题。

- •

google_scholar: Search for academic articles and technical literature.

> **译**：google_scholar：搜索学术文章和技术文献。

- •

python_interpreter: Runs Python code for calculations and data analysis.

> **译**：python_interpreter：运行 Python 代码进行计算和数据分析。

- •

file: Downloads and saves files from direct URLs.

> **译**：file：从直接 URL 下载并保存文件。

During inference, we employ a 256k-token context window with no limit on the maximum generation length. Inference is conducted with top-p = 0.95, temperature = 1.0, and presence penalty = 1.1, allowing for an execution budget of up to 400 steps.

> **译**：在推理过程中，我们采用 256k token 的上下文窗口，且对最大生成长度没有限制。推理时采用 top-p = 0.95、temperature = 1.0 以及 presence penalty = 1.1，允许高达 400 步的执行预算。

The detailed system prompts for the agent and the LLM judge are consistent with the configurations provided in the GitHub repository associated with [98].

> **译**：智能体和 LLM 裁判的详细系统提示词与与 [98] 相关的 GitHub 仓库中提供的配置保持一致。

BrowseComp (w. Ctx Manage).

> **译**：BrowseComp（带上下文管理）。

The BrowseComp (w. Ctx Manage) result of 69.0 reported in Table 5 corresponds to the discard-all methodology evaluated on the full BrowseComp dataset. This approach, same as DeepSeek V3.2 [1], is triggered when the context length exceeds predefined thresholds, at which point the agent discards its entire context and reinitializes the operational loop. Under a maximum iteration constraint of 1000 steps, this strategy employs a context length threshold of 72k tokens for BrowseComp and 41k tokens for BrowseComp-ZH.

> **译**：表 5 中报告的 BrowseComp（带上下文管理）结果为 69.0，对应于在完整 BrowseComp 数据集上评估的全丢弃（discard-all）方法。该方法与 DeepSeek V3.2 [1] 相同，当上下文长度超过预定义阈值时触发，此时智能体丢弃其整个上下文并重新初始化操作循环。在最多 1000 步的迭代约束下，该策略对 BrowseComp 采用 72k token 的上下文长度阈值，对 BrowseComp-ZH 采用 41k token 的阈值。

We also evaluate various context management strategies on a subset of 200 instances from BrowseComp, including Summary, Keep-first&lastKK, Discard-all, and Multi-agent orchestration. As shown in Table 17, our model demonstrates robust adaptability across these diverse paradigms. Among single-agent strategies, Discard-all yields a competitive 66.0%66.0\% accuracy. We posit that Discard-all functions as a test-time pass@kk strategy, forcing the model to re-reason from scratch until a self-verified path is found. The performance follows a clear hierarchy: Multi-agent ranks highest by leveraging a master agent to decompose tasks and dispatch specialized agents for parallel reasoning, followed by Discard-all, Keep-first&lastKK and Summary —closely aligns with the increase in real steps. This alignment reflects a direct trade-off between inference cost (number of steps) and accuracy, suggesting that intensive context management effectively converts increased computation into superior performance.

> **译**：我们还评估了 BrowseComp 中 200 个实例子集上的各种上下文管理策略，包括 Summary（摘要）、Keep-first&lastKK（保留首尾 KK）、Discard-all（全丢弃）和 Multi-agent orchestration（多智能体编排）。如表 17 所示，我们的模型在这些不同的范式中展现出强大的适应性。在单智能体策略中，Discard-all 产生了具有竞争力的 66.0% 准确率。我们推测，Discard-all 充当了一种测试时 pass@kk 策略，迫使模型从头重新推理，直到找到自我验证的路径。性能遵循清晰的层级结构：多智能体通过利用主智能体分解任务并调度专用智能体进行并行推理而排名最高，其次是全丢弃、保留首尾 KK 和摘要——这与实际步数的增加密切吻合。这种吻合反映了推理成本（步数）与准确率之间的直接权衡，表明密集的上下文管理有效地将增加的计算转化为了更优的性能。

 | Method | Accuracy (%) | Real Steps

 | Step 3.5 Flash | 49.5 | 86

 | + Summary | 57.0 | 131

 | + Keep-first&lastK | 58.0 | 244

 | + Discard-all | 66.0 | 302

 | + Multi-Agent | 68.5 | 721

Table 17: Evaluation results of context manager methods.ResearchRubrics.

> **译**：表 17：上下文管理器方法的评估结果。ResearchRubrics。

To evaluate deep research capabilities, we utilize the ResearchRubrics[21] benchmark. This dataset comprises 101 domain-diverse research tasks, each accompanied by 20–43 expert-written, fine-grained scoring criteria that assess factual accuracy, reasoning soundness, and clarity. We benchmark performance against two representative system families: commercial agent systems and ReAct agents.

> **译**：为了评估深度研究能力，我们使用了 ResearchRubrics [21] 基准测试。该数据集包含 101 个领域各异的研究任务，每个任务配有 20–43 个由专家编写的、细粒度的评分标准，用于评估事实准确性、推理合理性和清晰度。我们将性能与两个具有代表性的系统系列进行基准对比：商业智能体系统和 ReAct 智能体。

For commercial agents, we collect reports via their official web interfaces (captured Dec 2–15, 2025) under default configurations. As shown in Table 18, the leading commercial system (Gemini DeepResearch) achieves an aggregated score of 63.69.

> **译**：对于商业智能体，我们通过其官方网页界面（于 2025 年 12 月 2 日至 15 日捕获）在默认配置下收集报告。如表 18 所示，领先的商业系统（Gemini DeepResearch）获得了 63.69 的聚合得分。

 | Agent System | Score

 | Gemini DeepResearch | 63.69

 | OpenAI DeepResearch | 60.67

 | Kimi Researcher | 53.67

 | MiniMax Agent Pro | 51.85

 | Qwen DeepResearch | 49.24

Table 18: Performance of Commercial Agent Systems on the ResearchRubrics benchmark.

> **译**：表 18：商业智能体系统在 ResearchRubrics 基准测试上的表现。

For ReAct agents, detailed performance comparisons are presented in Table 5. Our model achieves a score of 65.3, surpassing the complex, proprietary commercial baselines. Notably, when evaluating Gemini 3.0 Pro within our standardized ReAct framework, we observe a score of 50.1. We attribute this performance gap to insufficient search depth when addressing open-ended research questions; the model tends to rely on internal parametric knowledge rather than perform extensive external retrieval. Consequently, the generated reports lack comprehensiveness, failing to adequately cover the user’s implicit criteria.

> **译**：对于 ReAct 智能体，详细的性能比较如表 5 所示。我们的模型得分 65.3，超过了复杂的闭源商业基线。值得注意的是，在我们标准化的 ReAct 框架中评估 Gemini 3.0 Pro 时，我们观察到的得分为 50.1. 我们将这种性能差距归因于在解决开放式研究问题时搜索深度不足；模型倾向于依赖内部参数知识，而不是执行广泛的外部检索。因此，生成的报告缺乏全面性，未能充分涵盖用户的隐式标准。

We standardize the execution environment for ReAct agents with a maximum of 30 reasoning turns and a per-turn output limit of 16k tokens. For inference parameters, other API-based models use their default settings, and our model is configured with a temperature of 11 and top-p=0.950.95. All outputs are subsequently appraised by an LLM judge using a ternary grading for each criterion. To support the end-to-end research workflow, our ReAct framework provides access to the following suite of tools:

> **译**：我们对 ReAct 智能体的执行环境进行了标准化，最大推理轮数为 30 轮，每轮输出限制为 16k token。对于推理参数，其他基于 API 的模型使用其默认设置，我们的模型配置为 temperature 为 1、top-p=0.95。所有输出随后由 LLM 裁判根据每个标准的 ternary grading（三元分级）进行评估。为了支持端到端研究工作流，我们的 ReAct 框架提供对以下工具套件的访问：

- •

batch_web_surfer: For concurrent web searching and multi-page browsing.

> **译**：batch_web_surfer：用于并发网页搜索和多页面浏览。

- •

file: For robust file operations, including reading, writing, and iterative editing.

> **译**：file：用于强大的文件操作，包括读取、写入和迭代编辑。

- •

file_parser: For converting files into Markdown format.

> **译**：file_parser：用于将文件转换为 Markdown 格式。

- •

shell: For interactive command execution and environment interaction.

> **译**：shell：用于交互式命令执行和环境交互。

- •

todo: For dynamic task state management and tracking.

> **译**：todo：用于动态任务状态管理和跟踪。

- •

tmux: For simulating a multiplexed terminal environment with persistent sessions and scrollback history.

> **译**：tmux：用于模拟具有持久会话和回滚历史记录的多路复用终端环境。

τ2\tau^{2}-Bench.

τ2\tau^{2}-Bench[15] is an agentic benchmark that evaluates general tool-use capability in three customer service domains: airline, retail, telecom. We evaluate Step 3.5 Flash using the official settings in the original codebase. Specifically, we use the default LLM agent framework and set the temperature to 1.0, top-p to 0.95, max sequence length to 256K. The user model is set to GPT-4.1 with 0.0 temperature to ensure a stable interaction during evaluation. For the airline domain, since it has incorrect ground truth answers, we use the fixed version from Claude Opus 4.5 to ensure evaluation reliability 121212 https://github.com/sierra-research/tau2-bench/pulls/chrisgorgo. For the retail and telecom domains, we also follow Claude Opus 4.5 to include a general prompt addendum to the user prompt to avoid failure modes from the user ending the interaction incorrectly 131313 https://github.com/anthropics/model-cards/tree/main/claude-opus-4-5-20251101/tau2. We report an average score of 8 runs to ensure stable evaluation results.

> **译**：\(\tau^{2}\)-Bench [15] 是一个智能体基准测试，用于评估三个客户服务领域（航空、零售、电信）的通用工具使用能力。我们使用原代码库中的官方设置来评估 Step 3.5 Flash。具体而言，我们使用默认的 LLM 智能体框架，并将温度（temperature）设为 1.0，top-p 设为 0.95，最大序列长度设为 256K。用户模型设为 GPT-4.1 且温度为 0.0，以确保评估过程中的交互稳定性。对于航空领域，由于其存在错误的基准真实答案（ground truth answers），我们采用了来自 Claude Opus 4.5 的修复版本，以确保评估的可靠性 121212 https://github.com/sierra-research/tau2-bench/pulls/chrisgorgo。对于零售和电信领域，我们同样遵循 Claude Opus 4.5 的做法，在用户提示词中加入通用的提示词附加项，以避免因用户错误结束交互而导致的失效模式 131313 https://github.com/anthropics/model-cards/tree/main/claude-opus-4-5-20251101/tau2。我们报告了 8 次运行的平均得分，以确保评估结果的稳定。

#### E.2.4 General benchmarks

Arena-Hard-v2.0.

We use the official evaluation metric of Arena-Hard-v2.0 [155] and use GPT-4.1 [186] as the judge model.

> **译**：我们使用 Arena-Hard-v2.0 [155] 的官方评估指标，并使用 GPT-4.1 [186] 作为评判模型（judge model）。

MultiChallenge.

> **译**：MultiChallenge。

We use the official evaluation metric of MultiChallenge [157] with o3-mini [187] as the judge model. This follows findings from the GPT-5[188] release that GPT-4o [186] frequently mis-scores complex responses, leading to underestimated results.

> **译**：我们使用 MultiChallenge [157] 的官方评估指标，并以 o3-mini [187] 作为评判模型。这遵循了 GPT-5 [188] 发布时的发现：GPT-4o [186] 经常对复杂回答给出错误的评分，从而导致结果被低估。

IFBench.

We use the official evaluation method of IFBench [156].

> **译**：我们使用 IFBench [156] 的官方评估方法。

#### E.2.5 Long Context benchmarks

LongBench v2.

We use the official evaluation method of LongBench v2 [158].

> **译**：我们使用 LongBench v2 [158] 的官方评估方法。

MRCR-8needle.

For MRCR-8needle [159] benchmark, we report the Area Under Curve (AUC) metric, following the protocol established by ContextArena 141414 https://contextarena.ai/. Specifically, we use the AUC@128k metric, which provides a single holistic score summarizing performance across context lengths up to 131,072 tokens.

> **译**：对于 MRCR-8needle [159] 基准测试，我们报告曲线下面积（AUC）指标，遵循 ContextArena 141414 https://contextarena.ai/ 确立的协议。具体而言，我们使用 AUC@128k 指标，它提供了一个单一的整体分数，概括了长达 131,072 个 token 的上下文长度范围内的性能。

The AUC is calculated by plotting the average retrieval accuracy for each context bin (ranging from 8k to 128k) against the bin’s maximum context length. We apply the trapezoidal rule on a linear scale to measure the area under the resulting curve, which is then normalized by the total context width (128k minus the initial bin size) to yield a percentage score between 0% and 100%. This metric effectively penalizes performance degradation as difficulty increases with longer context sequences.

> **译**：AUC 的计算方法是：将每个上下文分箱（从 8k 到 128k 不等）的平均检索准确率对该分箱的最大上下文长度绘制成图。我们在线性尺度上应用梯形法则来测量所得曲线下的面积，然后将其除以总上下文宽度（128k 减去初始分箱大小）进行归一化，从而得出介于 0% 和 100% 之间的百分比分数。该指标有效地惩罚了随着上下文序列变长、难度增加而导致的性能下降。

FRAMES-Oracle.

> **译**：FRAMES-Oracle。

We use the official evaluation metric of FRAMES[160]. Since our focus is on long-context capabilities, we specifically report results for the Oracle Prompt subset. In this setting, the model is provided with the question alongside all ground-truth Wikipedia articles used during human annotation. This configuration serves as an upper bound for model performance, simulating a perfect retrieval system that delivers all relevant context to the model.

> **译**：我们使用 FRAMES [160] 的官方评估指标。由于我们的重点是长文本能力，我们专门报告了 Oracle Prompt 子集的结果。在这种设置下，模型会获得问题以及人类标注期间使用的所有基准真实维基百科文章。此配置作为模型性能的上界，模拟了一个完美的检索系统，向模型提供所有相关的上下文。

RepoQA.

We use the official evaluation method of REPOQA [161].

> **译**：我们使用 REPOQA [161] 的官方评估方法。

### E.3 Internal Evaluation - Benchmarks and Methodology

#### E.3.1 Data Analysis Benchmark

To reliably assess Step 3.5 Flash ’s ability to perform practical data-analysis tasks in the Claude Code environment, we develop an internal Data Analysis Benchmark for evaluating end-to-end analytical problem solving under realistic business constraints. The benchmark is constructed by systematically distilling senior practitioners’ tacit expertise into a rubric-grounded evaluation suite. This approach captures the ambiguity and contextual nuance of real-world analytics while ensuring consistent evaluation through standardized rubrics and verifiable ground-truth artifacts.

> **译**：为了可靠地评估 Step 3.5 Flash 在 Claude Code 环境中执行实际数据分析任务的能力，我们开发了一个内部数据分析基准（Data Analysis Benchmark），用于在真实商业约束下评估端到端的分析问题解决能力。该基准是通过系统地将资深从业者的隐性专业知识提炼为基于评分规则（rubric）的评估套件而构建的。这种方法既捕捉了现实世界分析的模糊性和上下文细微差别，又通过标准化的评分规则和可验证的基准真实工件确保了评估的一致性。

The benchmark is constructed using an expert-driven, rubric-based protocol to ensure domain authenticity and scoring reliability. Ten senior data analytics leaders from major Chinese internet companies, each with over 15 years of experience, contributed real-world business cases through structured interviews that elicited core analytical patterns and decision logic. This process yields representative tasks paired with expert-endorsed solution strategies.

> **译**：该基准采用专家驱动、基于评分规则的协议构建，以确保领域真实性和评分可靠性。来自中国主要互联网公司的 10 位资深数据分析负责人（每人拥有超过 15 年的经验）通过结构化访谈贡献了真实的商业案例，这些访谈引出了核心分析模式和决策逻辑。这一过程产生了具有代表性的任务，并配有经专家背书的解决方案策略。

Interview materials are normalized into machine-consumable tasks, each comprising a problem statement, a CSV dataset, a reference analysis, and a weighted checklist-style scoring rubric. The resulting benchmark contains 50 items spanning diverse analytical intents, with an average of 26.9 rubric items per task. Quality is ensured through iterative expert review, aligning task definitions, data, reference solutions, and evaluation criteria to improve validity and reproducibility.

> **译**：访谈材料被规范化为机器可消费的任务，每项任务包含问题陈述、CSV 数据集、参考分析以及加权的核对表式评分规则。最终的基准包含 50 个项目，涵盖多样化的分析意图，平均每个任务有 26.9 个评分规则项目。通过迭代的专家评审确保了质量，对齐了任务定义、数据、参考解决方案和评估标准，从而提高了有效性和可重复性。

We further implement a unified end-to-end evaluation framework covering task execution, automated scoring, and report synthesis. The framework supports code-based, research-oriented, and text-based analyses within a single pipeline, enabling scalable and reproducible evaluation across heterogeneous environments with low integration overhead.

> **译**：我们进一步实现了一个统一的端到端评估框架，涵盖任务执行、自动评分和报告综合。该框架在单个流水线内支持基于代码、面向研究和基于文本的分析，从而能够在开销较低的情况下实现跨异构环境的可扩展且可重复的评估。

Evaluation Method.

> **译**：评估方法。

Each task is evaluated by a model-based evaluator that scores generated outputs against expert-defined rubrics, with results averaged over 3 identical runs to reduce stochastic variance and ensure reliable, comparable cross-model evaluation.

> **译**：每个任务由一个基于模型的评估器进行评估，该评估器根据专家定义的评分规则对生成的输出进行打分，结果取 3 次相同运行的平均值，以减少随机方差并确保可靠、可比的跨模型评估。

 | Model | Avg@3(%)

 | Claude Opus 4.5 | 45.0

 | Step 3.5 Flash | 39.6

 | GPT-5.2 | 39.3

 | Gemini 3.0 Pro | 33.6

 | Deepseek V3.2 | 27.9

Table 19: Evaluation Results on the Data Analysis BenchmarkEvaluation Results.

> **译**：表 19：数据分析基准评估结果评估结果。

Table 19 presents the results on the Data Analysis Benchmark. Claude Opus 4.5 ranks first overall, while Step 3.5 Flash achieves a strong second place (39.58%) and remains very close to GPT-5.2 (39.31%). Its competitive performance may be partly related to relatively good adaptation to the Claude Code environment. In addition, Step 3.5 Flash demonstrates a favorable speed–capability trade-off, maintaining solid analytical quality while delivering faster responses. The results position Step 3.5 Flash as a highly efficient and competitive option for real-world data analysis tasks.

> **译**：表 19 展示了数据分析基准上的结果。Claude Opus 4.5 总体排名第一，而 Step 3.5 Flash 取得了强劲的第二名（39.58%），与 GPT-5.2（39.31%）非常接近。其具有竞争力的表现可能部分与对 Claude Code 环境的较好适应有关。此外，Step 3.5 Flash 展示了良好的速度与能力权衡，在提供更快响应的同时保持了扎实的分析质量。这些结果将 Step 3.5 Flash 定位为真实世界数据分析任务中高效且极具竞争力的选择。

#### E.3.2 Consulting and Recommendations Benchmark

To rigorously evaluate Step 3.5 Flash in real-world advisory scenarios, we curate a benchmark of 500 diverse queries sourced from authentic social platforms such as Reddit, Stack Exchange, and various community forums. These queries represent authentic user intent across everyday life, academic learning, entertainment, and professional workplace contexts.

> **译**：为了在真实的顾问场景中严格评估 Step 3.5 Flash，我们策划了一个包含 500 个不同查询的基准，这些查询源自 Reddit、Stack Exchange 和各种社区论坛等真实的社交平台。这些查询代表了日常生活、学术学习、娱乐和专业职场背景下的真实用户意图。

Here, we implement an "Anchor-Based" scoring framework to evaluate candidate models. In this process, we first utilize leading models, including GPT-5.2, Claude Opus 4.5, and DeepSeek V3.2 to generate independent responses for each query. These high-level outputs are then synthesized and refined by human experts to create a Reference Response as Ground Truth. This reference serves as a high-quality "Anchor" with a standardized performance value of 88/100.

> **译**：在这里，我们实现了一个“基于锚点（Anchor-Based）”的评分框架来评估候选模型。在此过程中，我们首先利用领先模型（包括 GPT-5.2、Claude Opus 4.5 和 DeepSeek V3.2）为每个查询生成独立的回答。然后，这些高级输出由人类专家进行综合和提炼，以创建作为基准真实的参考回答（Reference Response）。该参考作为一个高质量的“锚点”，具有 88/100 的标准化性能值。

We then measure the performance of the models across four critical dimensions, applying a rigorous scoring rubric, including Usefulness, Logic, Instruction Following, and Tone. Usefulness assesses whether the model delivers a ready-to-use solution that meaningfully resolves the task with expert-level depth, actionable steps, and feasible recommendations. Logic evaluates factual accuracy and structural soundness, checking for hallucinations, incorrect citations, invalid conclusions, or causal and temporal inconsistencies, as well as overall coherence and argument flow. Instruction Following measures adherence to both explicit constraints (e.g., formatting, length, and stated requirements) and implicit contextual expectations embedded in the user query. Tone assesses communicative quality, including appropriateness of language and register, clarity in unpacking complex reasoning, and calibrated expression that avoids overconfidence while clearly signaling uncertainty when appropriate.

> **译**：然后，我们应用严格的评分规则，从四个关键维度衡量模型的性能，包括实用性（Usefulness）、逻辑性（Logic）、指令遵循（Instruction Following）和语气（Tone）。实用性评估模型是否提供了解决任务、具有专家级深度、可执行步骤和可行建议的即用型解决方案。逻辑性评估事实准确性和结构健全性，检查是否存在幻觉、错误引用、无效结论、因果或时间不一致性，以及整体连贯性和论证流畅度。指令遵循衡量对显式约束（如格式、长度和陈述的要求）以及嵌入在用户查询中的隐式上下文期望的遵守程度。语气评估沟通质量，包括语言和语域的适当性、拆解复杂推理时的清晰度，以及经过校准的表达——在适当的时候避免过度自信，同时清晰地表达不确定性。

We employ a Hybrid LLM-as-a-Judge system. Recognizing that different frontier models have distinct evaluative strengths, we assign specific scoring responsibilities as follows: Logic, Instruction Following, and Usefulness: These three dimensions are evaluated by GPT-5.2, leveraging its industry-leading capabilities in factual verification, constraint checking, and objective problem-solving. Tone: This dimension is evaluated by Claude Opus 4.5, utilizing its superior nuance in linguistic style, emotional calibration, and "human-like" resonance. Judge reliability is validated through an alignment study with human experts, yielding a high Pearson correlation between AI- and human-assigned scores. Final scores are computed using equal weighting across the four dimensions (25% each), ensuring a balanced assessment that jointly reflects technical correctness and communicative quality.

> **译**：我们采用混合大模型评判系统（Hybrid LLM-as-a-Judge）。鉴于不同前沿模型具备独特的评估优势，我们进行了精细化的评分职责分工：逻辑、指令遵循与实用性：这三个维度由 GPT-5.2 进行评估，依托其在事实核查、约束检查和客观问题求解方面的行业领先能力。语调：该维度由 Claude Opus 4.5 评估，利用其在语言风格、情感校准和“类人”共鸣方面卓越的细微差别捕捉能力。评判员的可靠性通过与人类专家的对齐研究进行验证，AI 评分与人类评分之间取得了很高的皮尔逊相关系数。最终得分采用四个维度均等权重（各占 25%）的方式计算，确保了兼顾技术正确性与沟通质量的平衡评估。

 | Model | Average | Usefulness | Logic | Tone | Instruction-following

 | GPT-5.2 | 77.8% | 77.2% | 81.9% | 73.0% | 79.6%

 | Kimi K2.5 | 72.2% | 77.1% | 62.1% | 72.7% | 77.3%

 | Gemini 3.0 Pro | 70.6% | 73.9% | 61.7% | 72.3% | 74.4%

 | Step 3.5 Flash | 70.5% | 73.3% | 62.1% | 72.4% | 74.2%

 | Deepseek V3.2 | 70.3% | 72.5% | 64.4% | 71.2% | 72.9%

 | GLM-4.7 | 70.3% | 73.5% | 61.5% | 72.5% | 73.6%

 | Claude Opus 4.5 | 68.5% | 69.7% | 66.5% | 65.9% | 72.1%

 | Mimo-V2 Flash | 67.9% | 71.5% | 58.0% | 70.6% | 71.4%

 | Minimax M2.1 | 67.1% | 70.7% | 60.1% | 67.2% | 70.4%

Table 20: Evaluation results on the Consulting and Recommendations BenchmarkEvaluation Results.

> **译**：表 20：咨询与推荐基准评测结果。

Table 20 shows that Step 3.5 Flash achieves an average Score of 70.5% on the Consulting and Recommendations Benchmark, securing the 4th position overall. Step 3.5 Flash matches Gemini 3.0 Pro performance across all dimensions, achieving comparable Pro-level scores (70.5% vs. 70.6%) while offering substantially lower inference cost and latency. Unlike many fast models that trade speed for degraded reasoning quality, Step 3.5 Flash surpasses larger models in the Logic dimension, reducing hallucinations and logical failures and making it well suited for automated consulting workflows where factual integrity is critical.

> **译**：表 20 表明，Step 3.5 Flash 在咨询与推荐基准测试中取得了 70.5% 的平均得分，总体排名第四。Step 3.5 Flash 在所有维度上均与 Gemini 3.0 Pro 的性能相媲美，实现了可比的 Pro 级得分（70.5% 对比 70.6%），同时具备显着更低的推理成本和延迟。与许多为了追求速度而牺牲推理质量的快速模型不同，Step 3.5 Flash 在逻辑维度上超越了更大的模型，减少了幻觉和逻辑失败，非常适合对事实完整性要求极高的自动化咨询工作流。

#### E.3.3 Step 3.5 Flash + Step-GUI

To validate Step 3.5 Flash’s efficacy in real-world agentic scenarios, we evaluate on AndroidDaily Hard[189], a challenging benchmark designed for Chinese mobile application environments. This benchmark comprises compositional tasks spanning e-commerce transactions, multimedia interactions, and daily mobile operations, offering a naturalistic testbed for assessing GUI agent capabilities in complex, multi-step workflows representative of production deployments.

> **译**：为了验证 Step 3.5 Flash 在真实世界智能体场景中的效能，我们在 AndroidDaily Hard [189] 上进行了评估——这是一个专为中国移动应用环境设计的极具挑战性的基准。该基准包含涵盖电商交易、多媒体交互和日常手机操作的组合式任务，为评估 GUI 智能体在代表生产部署的复杂、多步骤工作流中的能力提供了一个自然的测试平台。

We empirically investigate two architectural instantiations: (1) Step-GUI[189], a lightweight on-device agent (Edge Only) that executes tasks autonomously using local computational resources, and (2) Step 3.5 Flash + Step-GUI, an edge-cloud collaborative framework wherein Step 3.5 Flash functions as a cloud-based reasoning orchestrator that synthesizes high-level task plans, decomposes them into executable primitives via the GUI-MCP protocol, and delegates low-level control to the on-device Step-GUI agent. This hierarchical architecture exploits the complementary strengths of cloud-scale reasoning and edge efficiency: Step 3.5 Flash’s 11B active parameters enable sophisticated multi-step planning and contextual understanding, while Step-GUI ensures low-latency action execution and privacy-preserving local control.

> **译**：我们通过实证研究了两种架构实例：（1）Step-GUI [189]，一个利用本地计算资源自主执行任务的轻量级端侧智能体（纯端侧）；（2）Step 3.5 Flash + Step-GUI，一个端云协同框架，其中 Step 3.5 Flash 作为云端推理编织者，负责综合高级任务计划，通过 GUI-MCP 协议将其分解为可执行的图元（primitives），并将低级控制权委派给端侧的 Step-GUI 智能体。这种分层架构充分利用了云端推理与端侧效率的互补优势：Step 3.5 Flash 的 11B 激活参数能够实现复杂的多步骤规划和上下文理解，而 Step-GUI 则确保了低延迟的动作执行和保护隐私的本地控制。

Quantitative Results.

> **译**：定量结果。

The edge-cloud collaborative paradigm achieves a success rate of 57.0% on AndroidDaily Hard, substantially outperforming the edge-only baseline (40.0%). This result suggests that combining strong cloud-side reasoning with efficient edge execution is an effective strategy for navigating deployment constraints in multi-round agent interactions.

> **译**：端云协同范式在 AndroidDaily Hard 上取得了 57.0% 的成功率，显著优于纯端侧基线（40.0%）。这一结果表明，将强大的云端推理与高效的端侧执行相结合，是应对多轮智能体交互中部署限制的有效策略。

Architectural Generalization.

> **译**：架构泛化。

Critically, this collaborative pattern extends beyond mobile ecosystems to heterogeneous platforms including desktop computers and automotive infotainment systems. By decoupling cognitive orchestration (cloud) from embodied execution (edge), the framework establishes a scalable paradigm for deploying sophisticated agents in resource-constrained industrial environments—directly aligned with Step 3.5 Flash’s design objective of redefining the efficiency frontier for production-grade agentic systems. The results underscore that effective real-world agents require not only advanced reasoning capabilities but also architectures that harmonize computational distribution across infrastructure tiers.

> **译**：至关重要的是，这种协同模式不仅限于移动生态系统，还扩展到了包括个人电脑和车载信息娱乐系统在内的异构平台。通过将认知编织（云端）与具身执行（端侧）解耦，该框架为在资源受限的工业环境中部署复杂智能体建立了一个可扩展的范式——这直接契合了 Step 3.5 Flash 重新定义生产级智能体系统效率边界的设计目标。这些结果强调，真正高效的真实世界智能体不仅需要先进的推理能力，还需要能够在基础设施各个层级之间协调计算分布的架构。

## References

- [1]DeepSeek-AI (2025)DeepSeek-v3.2-exp: boosting long-context efficiency with deepseek sparse attention. Cited by: §E.2.3, §1, §1, §1, §5.2.1.
- [2]A. Zeng, X. Lv, Q. Zheng, Z. Hou, B. Chen, C. Xie, C. Wang, D. Yin, H. Zeng, J. Zhang, et al. (2025)Glm-4.5: agentic, reasoning, and coding (arc) foundation models. arXiv preprint arXiv:2508.06471. Cited by: §1, §1, §5.
- [3]L. Xiaomi (2026)MiMo-v2-flash technical report. External Links: 2601.02780, LinkCited by: §1, §1, §1, §2.1, §2.2.
- [4]M. L. Team, B. Li, B. Lei, B. Wang, B. Rong, C. Wang, C. Zhang, C. Gao, C. Zhang, C. Sun, et al. (2025)Longcat-flash technical report. arXiv preprint arXiv:2509.01322. Cited by: §1, §1.
- [5]K. Team, Y. Bai, Y. Bao, G. Chen, J. Chen, N. Chen, R. Chen, Y. Chen, Y. Chen, Y. Chen, et al. (2025)Kimi k2: open agentic intelligence. arXiv preprint arXiv:2507.20534. Cited by: Appendix B, §1, §1, 1st item, §5.3.2.
- [6]M. Team (2025)MiniMax-m2.1. External Links: LinkCited by: §1.
- [7]OpenAI (2025)GPT-5.2. External Links: LinkCited by: §1.
- [8]G. DeepMind (2025)Gemini 3 promodel card. External Links: LinkCited by: §1.
- [9]Anthropic (2025)System card: claude opus 4.5. External Links: LinkCited by: §1.
- [10]A. Katharopoulos, A. Vyas, N. Pappas, and F. Fleuret (2020)Transformers are rnns: fast autoregressive transformers with linear attention. In Proceedings of the 37th International Conference on Machine Learning, ICML’20. Cited by: §1, 1st item, §6.2.
- [11]HMMT (2025)HMMT 2025 feb.. External Links: LinkCited by: §E.2.1, §1, §6.2.
- [12]N. Jain, K. Han, A. Gu, W. Li, F. Yan, T. Zhang, S. Wang, A. Solar-Lezama, K. Sen, and I. Stoica (2024)LiveCodeBench: holistic and contamination free evaluation of large language models for code. arXiv preprint arXiv:2403.07974. Cited by: 1st item, 3rd item, §E.2.1, §1, §1, §6.2.
- [13]OpenAI (2024)Introducing SWE-bench verified we’re releasing a human-validated subset of swe-bench that more. External Links: LinkCited by: §C.2.2, §E.2.2, §1, §6.2.
- [14]J. Yang, K. Lieret, C. E. Jimenez, A. Wettig, K. Khandpur, Y. Zhang, B. Hui, O. Press, L. Schmidt, and D. Yang (2025)SWE-smith: scaling data for software engineering agents. External Links: 2504.21798, LinkCited by: §C.2.2, §1, §4.2.1, §6.2.
- [15]S. Research (2025)Tau2-bench. Note: https://github.com/sierra-research/tau2-benchCited by: §E.2.3, §1, §1, §6.2.
- [16]M. A. Merrill, A. G. Shaw, N. Carlini, B. Li, H. Raj, I. Bercovich, L. Shi, J. Y. Shin, T. Walshe, E. K. Buchanan, et al. (2026)Terminal-bench: benchmarking agents on hard, realistic tasks in command line interfaces. arXiv preprint arXiv:2601.11868. Cited by: §E.2.2, §1, §1, §5.4, §6.2.
- [17]J. Wei, Z. Sun, S. Papay, S. McKinney, J. Han, I. Fulford, H. W. Chung, A. T. Passos, W. Fedus, and A. Glaese (2025)BrowseComp: a simple yet challenging benchmark for browsing agents. External Links: 2504.12516, LinkCited by: §E.2.3, §1, §1, §6.2.
- [18]P. Zhou, B. Leon, X. Ying, C. Zhang, Y. Shao, Q. Ye, D. Chong, Z. Jin, C. Xie, M. Cao, Y. Gu, S. Hong, J. Ren, J. Chen, C. Liu, and Y. Hua (2025)BrowseComp-zh: benchmarking web browsing ability of large language models in chinese. External Links: 2504.19314, LinkCited by: §E.2.3, §1, §6.2.
- [19]G. Mialon, C. Fourrier, C. Swift, T. Wolf, Y. LeCun, and T. Scialom (2023)GAIA: a benchmark for general ai assistants. External Links: 2311.12983, LinkCited by: §E.2.3, §1, §6.2.
- [20]K. Chen, Y. Ren, Y. Liu, X. Hu, H. Tian, T. Xie, F. Liu, H. Zhang, H. Liu, Y. Gong, et al. (2025)Xbench: tracking agents productivity scaling with profession-aligned real-world evaluations. arXiv preprint arXiv:2506.13651. Cited by: §E.2.3, §1, §6.2.
- [21]M. Sharma C. B. C. Zhang et al. (2025)ResearchRubrics: a benchmark of prompts and rubrics for evaluating deep research agents. arXiv preprint arXiv:2511.07685. Cited by: §E.2.3, §1, §5.3.4, §6.2.
- [22]W. Fedus, B. Zoph, and N. Shazeer (2021)Switch transformers: scaling to trillion parameter models with simple and efficient sparsity. arXiv preprint arXiv:2101.03961. External Links: Document, LinkCited by: §1, §2.1, §4.1.2.
- [23]B. Zoph, I. Bello, S. Kumar, N. Du, Y. Huang, J. Dean, N. Shazeer, and W. Fedus (2022)ST-moe: designing stable and transferable sparse expert models. External Links: 2202.08906, LinkCited by: §1, §2.1.
- [24]N. Du, Y. Huang, A. M. Dai, S. Tong, D. Lepikhin, Y. Xu, M. Krikun, Y. Zhou, A. W. Yu, O. Firat, B. Zoph, L. Fedus, M. P. Bosma, Z. Zhou, T. Wang, E. Wang, K. Webster, M. Pellat, K. Robinson, K. Meier-Hellstern, T. Duke, L. Dixon, K. Zhang, Q. Le, Y. Wu, Z. Chen, and C. Cui (2022)GLaM: efficient scaling of language models with mixture-of-experts. In Proceedings of the 39th International Conference on Machine Learning, K. Chaudhuri, S. Jegelka, L. Song, C. Szepesvari, G. Niu, and S. Sabato (Eds.), Proceedings of Machine Learning Research, Vol. 162, pp. 5547–5569. External Links: LinkCited by: §1, §2.1.
- [25]D. Lepikhin, H. Lee, Y. Xu, D. Chen, O. Firat, Y. Huang, M. Krikun, N. Shazeer, and Z. Chen (2020)GShard: scaling giant models with conditional computation and automatic sharding. External Links: 2006.16668, LinkCited by: §1, §2.1, §3.2.
- [26]D. Dai, C. Deng, C. Zhao, R. X. Xu, H. Gao, D. Chen, J. Li, W. Zeng, X. Yu, Y. Wu, Z. Xie, Y. K. Li, P. Huang, F. Luo, C. Ruan, Z. Sui, and W. Liang (2024)DeepSeekMoE: towards ultimate expert specialization in mixture-of-experts language models. External Links: 2401.06066, LinkCited by: §1, §2.1, §2.2.
- [27]R. Child, S. Gray, A. Radford, and I. Sutskever (2019)Generating long sequences with sparse transformers. CoRRabs/1904.10509. External Links: Link, 1904.10509Cited by: §1, 1st item.
- [28]F. Gloeckle, B. Y. Idrissi, B. Rozière, D. Lopez-Paz, and G. Synnaeve (2024)Better & faster large language models via multi-token prediction. arXiv preprint arXiv:2404.19737. Cited by: §1.
- [29]DeepSeek-AI (2024)DeepSeek-v3 technical report. arXiv preprint arXiv:2412.19437. External Links: Document, LinkCited by: §1, §2.1, §2.2, §4.1.2, §4.2.3.
- [30]L. Xiaomi, B. Xia, B. Shen, D. Zhu, D. Zhang, G. Wang, H. Zhang, H. Liu, J. Xiao, J. Dong, et al. (2025)MiMo: unlocking the reasoning potential of language model–from pretraining to posttraining. arXiv preprint arXiv:2505.07608. Cited by: §1, Table 4, Table 4.
- [31]Z. Qiu, Z. Wang, B. Zheng, Z. Huang, K. Wen, S. Yang, R. Men, L. Yu, F. Huang, S. Huang, D. Liu, J. Zhou, and J. Lin (2025)Gated attention for large language models: non-linearity, sparsity, and attention-sink-free. External Links: 2505.06708, LinkCited by: §1, Figure 2, Figure 2, §2.2, §2.2.
- [32]S. TeamStep3: cost-effective multimodal intelligence. External Links: LinkCited by: §1, §4.1.2.
- [33]OpenAI (2025)GPT-oss-120b & gpt-oss-20b model card. External Links: 2508.10925, LinkCited by: §A.1, §D.2.2, §E.1.1, §E.1.4, §E.2.1, §1, §2.1, §2.2, §2.2, 2nd item.
- [34]K. Jordan, Y. Jin, V. Boza, J. You, F. Cesista, L. Newhouse, and J. Bernstein (2024)Muon: an optimizer for hidden layers in neural networks. External Links: LinkCited by: Table 9, §1, §3.2, §4.1, §4.2.3, §4.2.3, §5.1.
- [35]J. Wei, N. Karina, H. W. Chung, Y. J. Jiao, S. Papay, A. Glaese, J. Schulman, and W. Fedus (2024)Measuring short-form factuality in large language models. arXiv preprint arXiv:2411.04368. Cited by: §1.
- [36]C. Zheng, S. Liu, M. Li, X. Chen, B. Yu, C. Gao, K. Dang, Y. Liu, R. Men, A. Yang, et al. (2025)Group sequence policy optimization. arXiv preprint arXiv:2507.18071. Cited by: §D.2.3, §D.2.3, §1, §5.2.1.
- [37]F. Yao, L. Liu, D. Zhang, C. Dong, J. Shang, and J. Gao (2025)Your efficient rl framework secretly brings you off-policy rl training. External Links: LinkCited by: §1, §5.2.1.
- [38]W. Ma, H. Zhang, L. Zhao, Y. Song, Y. Wang, Z. Sui, and F. Luo (2025)Stabilizing moe reinforcement learning by aligning training and inference routers. arXiv preprint arXiv:2510.11370. Cited by: §1, §5.2.1.
- [39]N. Metropolis, A. W. Rosenbluth, M. N. Rosenbluth, A. H. Teller, and E. Teller (1953)Equation of state calculations by fast computing machines. The journal of chemical physics21 (6), pp. 1087–1092. Cited by: §1, §5.2.1.
- [40]W. K. Hastings (1970)Monte carlo sampling methods using markov chains and their applications. Cited by: §1, §5.2.1.
- [41]T. Luong, D. Hwang, H. H. Nguyen, G. Ghiasi, Y. Chervonyi, I. Seo, J. Kim, G. Bingham, J. Lee, S. Mishra, A. Zhai, C. H. Hu, H. Michalewski, J. Kim, J. Ahn, J. Bae, X. Song, T. H. Trinh, Q. V. Le, and J. Jung (2025)Towards robust mathematical reasoning. External Links: 2511.01846, LinkCited by: §1.
- [42]J. Hu, Y. Zhang, S. Shang, X. Yang, Y. Peng, Z. Huang, H. Zhou, X. Wu, J. Cheng, F. Wan, X. Kong, C. Yao, K. Yan, A. Huang, H. Zhou, Q. Han, Z. Ge, D. Jiang, X. Zhang, and H. Shum (2026)PaCoRe: learning to scale test-time compute with parallel coordinated reasoning. External Links: 2601.05593, LinkCited by: §1, §2.1, §6.2.
- [43]Building effective agents. Note: https://www.anthropic.com/engineering/building-effective-agentsCited by: §2.1.
- [44]Unrolling the codex agent loop. Note: https://openai.com/index/unrolling-the-codex-agent-loop/Cited by: §2.1.
- [45]C. V. Snell, J. Lee, K. Xu, and A. Kumar (2025)Scaling LLM test-time compute optimally can be more effective than scaling parameters for reasoning. In The Thirteenth International Conference on Learning Representations, External Links: LinkCited by: §2.1.
- [46]N. Muennighoff, Z. Yang, W. Shi, X. L. Li, L. Fei-Fei, H. Hajishirzi, L. Zettlemoyer, P. Liang, E. Candès, and T. B. Hashimoto (2025)S1: simple test-time scaling. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pp. 20286–20332. Cited by: §2.1, §5.1.
- [47]X. Yang, Y. An, H. Liu, T. Chen, and B. Chen (2025)Multiverse: your language models secretly decide how to parallelize and merge generation. In The Thirty-ninth Annual Conference on Neural Information Processing Systems, External Links: LinkCited by: §2.1.
- [48]I. Beltagy, M. E. Peters, and A. Cohan (2020)Longformer: the long-document transformer. arXiv:2004.05150. Cited by: §2.1.
- [49]G. Team, A. Kamath, J. Ferret, et al. (2025)Gemma 3 technical report. External Links: 2503.19786, LinkCited by: §2.1, §2.2.
- [50]Y. Leviathan, M. Kalman, and Y. Matias (2023)Fast inference from transformers via speculative decoding. In Proceedings of the 40th International Conference on Machine Learning, ICML’23. Cited by: §2.1, §2.1.
- [51]I. Schlag, K. Irie, and J. Schmidhuber (2021)Linear transformers are secretly fast weight programmers. In International conference on machine learning, pp. 9355–9366. Cited by: 1st item.
- [52]J. Wang, Y. Su, J. Li, Q. Xia, Z. Ye, X. Duan, Z. Wang, and M. Zhang (2025)Opt-tree: speculative decoding with adaptive draft tree structure. Transactions of the Association for Computational Linguistics13, pp. 188–199. Cited by: 1st item.
- [53]Y. Xiong, R. Zhang, Y. Li, and L. Zou (2025)DySpec: faster speculative decoding with dynamic token tree structure. World Wide Web28 (3), pp. 36. Cited by: 1st item.
- [54]H. You, Y. Fu, Z. Wang, A. Yazdanbakhsh, and Y. (. Lin (2024)When linear attention meets autoregressive decoding: towards more effective and efficient linearized large language models. In Proceedings of the 41st International Conference on Machine Learning, ICML’24. Cited by: 1st item.
- [55]J. Ainslie, J. Lee-Thorp, M. de Jong, Y. Zemlyanskiy, F. Lebron, and S. Sanghai (2023)GQA: training generalized multi-query transformer models from multi-head checkpoints. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, H. Bouamor, J. Pino, and K. Bali (Eds.), Singapore, pp. 4895–4901. External Links: Link, DocumentCited by: 2nd item.
- [56]Y. Li, F. Wei, C. Zhang, and H. Zhang (2024)EAGLE: speculative sampling requires rethinking feature uncertainty. In International Conference on Machine Learning, Cited by: §2.1.
- [57]G. Team, T. Mesnard, C. Hardin, R. Dadashi, S. Bhupatiraju, S. Pathak, L. Sifre, M. Rivière, M. S. Kale, J. Love, et al. (2024)Gemma: open models based on gemini research and technology. External Links: 2403.08295, LinkCited by: Figure 2, Figure 2.
- [58]T. Cohere, :, Aakanksha, A. Ahmadian, M. Ahmed, et al. (2025)Command a: an enterprise-ready large language model. External Links: 2504.00698, LinkCited by: §2.2.
- [59]G. Xiao, Y. Tian, B. Chen, S. Han, and M. Lewis (2024)Efficient streaming language models with attention sinks. In The Twelfth International Conference on Learning Representations, External Links: LinkCited by: §2.2.
- [60]M. Sun, X. Chen, J. Z. Kolter, and Z. Liu (2024)Massive activations in large language models. In First Conference on Language Modeling, External Links: LinkCited by: Appendix B, §2.2.
- [61]X. Gu, T. Pang, C. Du, Q. Liu, F. Zhang, C. Du, Y. Wang, and M. Lin (2025)When attention sink emerges in language models: an empirical view. In The Thirteenth International Conference on Learning Representations, External Links: LinkCited by: §2.2.
- [62]J. Jumper, R. Evans, A. Pritzel, T. Green, M. Figurnov, O. Ronneberger, K. Tunyasuvunakool, R. Bates, A. Žídek, A. Potapenko, A. Bridgland, C. Meyer, S. A. A. Kohl, A. J. Ballard, A. Cowie, B. Romera-Paredes, S. Nikolov, R. Jain, J. Adler, T. Back, S. Petersen, D. Reiman, E. Clancy, M. Zielinski, M. Steinegger, M. Pacholska, T. Berghammer, S. Bodenstein, D. Silver, O. Vinyals, A. W. Senior, K. Kavukcuoglu, P. Kohli, and D. Hassabis (2021)Highly accurate protein structure prediction with AlphaFold. Nature596 (7873), pp. 583–589 (en). External Links: ISSN 0028-0836, 1476-4687, Link, DocumentCited by: §2.2.
- [63]Z. Lin, E. Nikishin, X. He, and A. Courville (2025)Forgetting transformer: softmax attention with a forget gate. In The Thirteenth International Conference on Learning Representations, External Links: LinkCited by: §2.2.
- [64]L. Wang, H. Gao, C. Zhao, X. Sun, and D. Dai (2024)Auxiliary-loss-free load balancing strategy for mixture-of-experts. arXiv preprint arXiv:2408.15664. External Links: Document, LinkCited by: Table 9, §2.2, §4.1.2.
- [65]Y. Cai, X. Liang, X. Wang, J. Ma, H. Liang, J. Luo, X. Zuo, L. Duan, Y. Yin, and X. Chen (2025)FastMTP: accelerating llm inference with enhanced multi-token prediction. External Links: 2509.18362, LinkCited by: §2.2.
- [66]J. Ansel, E. Yang, H. He, N. Gimelshein, A. Jain, M. Voznesensky, B. Bao, P. Bell, D. Berard, E. Burovski, G. Chauhan, A. Chourdia, W. Constable, A. Desmaison, Z. DeVito, E. Ellison, W. Feng, J. Gong, M. Gschwind, B. Hirsh, S. Huang, K. Kalambarkar, L. Kirsch, M. Lazos, M. Lezcano, Y. Liang, J. Liang, Y. Lu, C. Luk, B. Maher, Y. Pan, C. Puhrsch, M. Reso, M. Saroufim, M. Y. Siraichi, H. Suk, M. Suo, P. Tillet, E. Wang, X. Wang, W. Wen, S. Zhang, X. Zhao, K. Zhou, R. Zou, A. Mathews, G. Chanan, P. Wu, and S. Chintala (2024)PyTorch 2: Faster Machine Learning Through Dynamic Python Bytecode Transformation and Graph Compilation. In 29th ACM International Conference on Architectural Support for Programming Languages and Operating Systems, Volume 2 (ASPLOS ’24), External Links: Document, LinkCited by: §3.2.
- [67]M. Shoeybi, M. Patwary, R. Puri, P. LeGresley, J. Casper, and B. Catanzaro (2019)Megatron-lm: training multi-billion parameter language models using model parallelism. arXiv preprint arXiv:1909.08053. Cited by: §3.2.
- [68]D. Narayanan, M. Shoeybi, J. Casper, P. LeGresley, M. Patwary, V. A. Korthikanti, D. Vainbrand, P. Kashinkunti, J. Bernauer, B. Catanzaro, A. Phanishayee, and M. Zaharia (2021)Efficient large-scale language model training on gpu clusters using megatron-lm. External Links: 2104.04473, LinkCited by: §3.2.
- [69]S. Rajbhandari, J. Rasley, O. Ruwase, and Y. He (2020)ZeRO: memory optimizations toward training trillion parameter models. In SC20: International Conference for High Performance Computing, Networking, Storage and Analysis, Vol. , pp. 1–16. External Links: DocumentCited by: §3.2, §3.2.
- [70]D. Liu, Z. Yan, X. Yao, T. Liu, V. Korthikanti, E. Wu, S. Fan, G. Deng, H. Bai, J. Chang, A. Aithal, M. Andersch, M. Shoeybi, J. Yao, C. Zhou, D. Wu, X. Li, and J. Yang (2025)MoE parallel folding: heterogeneous parallelism mappings for efficient large-scale moe model training with megatron core. External Links: 2504.14960, LinkCited by: §3.2.
- [71]W. Guo, M. Mishra, X. Cheng, I. Stoica, and T. Dao (2025)SonicMoE: accelerating moe with io and tile-aware optimizations. External Links: 2512.14080, LinkCited by: §3.2.
- [72]J. Bernstein and L. Newhouse (2024)Old optimizer, new norm: an anthology. External Links: 2409.20325, Document, LinkCited by: §4.1.1.
- [73]N. Amsel, D. Persson, C. Musco, and R. M. Gower (2025)The polar express: optimal matrix sign methods and their application to the muon algorithm. External Links: 2505.16932, Document, LinkCited by: §4.1.1, §4.1.1.
- [74]Z. Qiu, Z. Huang, B. Zheng, K. Wen, Z. Wang, R. Men, I. Titov, D. Liu, J. Zhou, and J. Lin (2025)Demons in the detail: on implementing load balancing loss for training specialized mixture-of-expert models. arXiv preprint arXiv:2501.11873. External Links: Document, LinkCited by: §4.1.2, §4.1.2.
- [75]A. Yang, A. Li, B. Yang, B. Zhang, B. Hui, B. Zheng, B. Yu, C. Gao, C. Huang, C. Lv, C. Zheng, D. Liu, F. Zhou, F. Huang, F. Hu, H. Ge, H. Wei, H. Lin, J. Tang, J. Yang, J. Tu, J. Zhang, J. Yang, J. Yang, J. Zhou, J. Zhou, J. Lin, K. Dang, K. Bao, K. Yang, L. Yu, L. Deng, M. Li, M. Xue, M. Li, P. Zhang, P. Wang, Q. Zhu, R. Men, R. Gao, S. Liu, S. Luo, T. Li, T. Tang, W. Yin, X. Ren, X. Wang, X. Zhang, X. Ren, Y. Fan, Y. Su, Y. Zhang, Y. Zhang, Y. Wan, Y. Liu, Z. Wang, Z. Cui, Z. Zhang, Z. Zhou, and Z. Qiu (2025)Qwen3 technical report. arXiv preprint arXiv:2505.09388. External Links: Document, LinkCited by: §4.1.2.
- [76]A. Radford, J. Wu, R. Child, D. Luan, D. Amodei, and I. Sutskever (2019)Language models are unsupervised multitask learners. Cited by: Appendix B, §4.1.3.
- [77]R. Xiong, Y. Yang, D. He, K. Zheng, S. Zheng, C. Xing, H. Zhang, Y. Lan, L. Wang, and T. Liu (2020)On layer normalization in the transformer architecture. In International conference on machine learning, pp. 10524–10533. Cited by: Appendix B, §4.1.3.
- [78]N. Shazeer (2020)GLU variants improve transformer. External Links: 2002.05202, LinkCited by: Appendix B, §4.1.3.
- [79]Common CrawlCommon crawl. Note: https://commoncrawl.orgCited by: §4.2.1.
- [80]S. Huang, T. Cheng, J. K. Liu, J. Hao, L. Song, Y. Xu, J. Yang, J. Liu, C. Zhang, L. Chai, R. Yuan, Z. Zhang, J. Fu, Q. Liu, G. Zhang, Z. Wang, Y. Qi, Y. Xu, and W. Chu (2025)OpenCoder: the open cookbook for top-tier code large language models. External Links: 2411.04905, LinkCited by: §C.2.1, §4.2.1.
- [81]C. E. Jimenez, J. Yang, A. Wettig, S. Yao, K. Pei, O. Press, and K. R. Narasimhan (2024)SWE-bench: can language models resolve real-world github issues?. In The Twelfth International Conference on Learning Representations, External Links: LinkCited by: §4.2.1.
- [82]C. S. Xia, Y. Deng, S. Dunn, and L. Zhang (2024)Agentless: demystifying llm-based software engineering agents. arXiv preprint arXiv:2407.01489. Cited by: §C.2.2, §4.2.1.
- [83]J. Su, M. Ahmed, Y. Lu, S. Pan, W. Bo, and Y. Liu (2024)Roformer: enhanced transformer with rotary position embedding. Vol. 568, Elsevier. Cited by: §4.2.3, §5.1.
- [84]W. Xiong, J. Liu, I. Molybog, H. Zhang, P. Bhargava, R. Hou, L. Martin, R. Rungta, K. A. Sankararaman, B. Oguz, et al. (2024)Effective long-context scaling of foundation models. Cited by: §4.2.3, §5.1.
- [85]A. Liu, A. Mei, B. Lin, B. Xue, B. Wang, B. Xu, B. Wu, B. Zhang, C. Lin, C. Dong, et al. (2025)Deepseek-v3. 2: pushing the frontier of open large language models. arXiv preprint arXiv:2512.02556. Cited by: §5.2.3, §5.4, §5.
- [86]Y. Ye, Z. Huang, Y. Xiao, E. Chern, S. Xia, and P. Liu (2025)LIMO: less is more for reasoning. External Links: 2502.03387, LinkCited by: §5.1.
- [87]F. Pardo, A. Tavakoli, V. Levdik, and P. Kormushev (2022)Time limits in reinforcement learning. External Links: 1712.00378, LinkCited by: §5.2.1.
- [88]M. Luo, S. Tan, J. Wong, X. Shi, W. Y. Tang, M. Roongta, C. Cai, J. Luo, L. E. Li, R. A. Popa, and I. Stoica (2025)DeepScaleR: surpassing o1-preview with a 1.5b model by scaling rl. Note: https://pretty-radio-b75.notion.site/DeepScaleR-Surpassing-O1-Preview-with-a-1-5B-Model-by-Scaling-RL-19681902c1468005bed8ca303013a4e2Notion BlogCited by: §5.2.1.
- [89]Q. Yu, Z. Zhang, R. Zhu, Y. Yuan, X. Zuo, Y. Yue, W. Dai, T. Fan, G. Liu, L. Liu, et al. (2025)Dapo: an open-source llm reinforcement learning system at scale. arXiv preprint arXiv:2503.14476. Cited by: §5.2.1.
- [90]J. Hu, Y. Zhang, Q. Han, D. Jiang, X. Zhang, and H. Shum (2025)Open-Reasoner-Zero: an open source approach to scaling up reinforcement learning on the base model. arXiv preprint arXiv:2503.24290. Cited by: §5.2.1, §5.2.3, §5.3.1.
- [91]M. Luong, D. Hwang, H. H. Nguyen, G. Ghiasi, Y. Chervonyi, I. Seo, J. Kim, G. Bingham, J. Lee, S. Mishra, et al. (2025)Towards robust mathematical reasoning. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pp. 35406–35430. Cited by: §E.2.1, §5.2.1, §6.2.
- [92]F. Chollet (2019)On the measure of intelligence. arXiv preprint arXiv:1911.01547. Cited by: §5.2.1.
- [93]L. Phan, A. Gatti, Z. Han, N. Li, J. Hu, H. Zhang, C. B. C. Zhang, M. Shaaban, J. Ling, S. Shi, et al. (2025)Humanity’s last exam. External Links: 2501.14249, LinkCited by: §5.2.1.
- [94]Z. Shao, P. Wang, Q. Zhu, R. Xu, J. Song, X. Bi, H. Zhang, M. Zhang, Y. K. Li, Y. Wu, and D. Guo (2024)DeepSeekMath: pushing the limits of mathematical reasoning in open language models. External Links: 2402.03300, LinkCited by: §5.2.2.
- [95]L. Ouyang, J. Wu, X. Jiang, D. Almeida, C. L. Wainwright, P. Mishkin, C. Zhang, S. Agarwal, K. Slama, A. Ray, J. Schulman, J. Hilton, F. Kelton, L. Miller, M. Simens, A. Askell, P. Welinder, P. Christiano, J. Leike, and R. Lowe (2022)Training language models to follow instructions with human feedback. External Links: 2203.02155, LinkCited by: §5.2.2.
- [96]L. Zhang, A. Hosseini, H. Bansal, M. Kazemi, A. Kumar, and R. Agarwal (2025)Generative verifiers: reward modeling as next-token prediction. External Links: 2408.15240, LinkCited by: §5.2.2.
- [97]R. A. Bradley and M. E. Terry (1952)Rank analysis of incomplete block designs: i. the method of paired comparisons. Biometrika39 (3/4), pp. 324–345. Cited by: §5.2.2.
- [98]C. Hu, H. Du, H. Wang, L. Lin, M. Chen, P. Liu, R. Miao, T. Yue, W. You, W. Ji, W. Yuan, W. Deng, X. Yuan, X. Zhang, X. Liu, X. Liu, Y. Xu, Y. Cao, Y. Zhang, Y. Wang, Y. Shu, Y. Zhang, Y. Zhang, Z. Gong, Z. Chang, B. Li, D. Ma, F. Jia, H. Wang, J. Liu, J. Bai, J. Liu, M. Liu, N. Wang, Q. Wu, Q. Du, S. Li, W. Sun, Y. Gong, Y. Chen, Y. Zhao, Y. Lin, Z. Ren, Z. Wang, A. Zhang, B. Li, B. Ma, K. An, L. Xie, M. Li, P. Li, S. Yang, X. Chen, X. Liu, Y. Luo, Y. Song, Y. Ding, Y. Liang, Z. Li, Z. Zhang, Z. Zhang, B. Jiao, D. Jiang, J. Chen, J. Li, X. Zhang, and Y. Zhu (2025)Step-deepresearch technical report. External Links: 2512.20491, LinkCited by: §E.2.3, §5.2.2, §5.3.4.
- [99]J. Li, E. Beeching, L. Tunstall, B. Lipkin, R. Soletskyi, S. Huang, K. Rasul, L. Yu, A. Q. Jiang, Z. Shen, et al. (2024)Numinamath: the largest public dataset in ai4maths with 860k pairs of competition math problems and solutions. Cited by: §5.3.1.
- [100]A. Albalak et al. (2025)Big-math: a large-scale, high-quality math dataset for reinforcement learning in language models. arXiv preprint arXiv:2502.17387. Cited by: §5.3.1.
- [101]A. Mitra, H. Khanpour, C. Rosset, and A. Awadallah (2024)Orca-math: unlocking the potential of slms in grade school math. arXiv preprint arXiv:2402.14830. Cited by: §5.3.1.
- [102]aslawliet (2024)Olympiads. Note: https://huggingface.co/datasets/aslawliet/olympiadsHugging Face datasetCited by: §5.3.1.
- [103]aslawliet (2024)CN-k12. Note: https://huggingface.co/datasets/aslawliet/cn-k12Hugging Face dataset of Chinese K-12 math problemsCited by: §5.3.1.
- [104]Open-R1 Team (2025)OpenR1-math-220k. Note: https://huggingface.co/datasets/open-r1/OpenR1-Math-220kOpen-source distilled math reasoning datasetCited by: §5.3.1.
- [105]X. He et al. (2025)DeepMath-103k: a large-scale, challenging math qa benchmark. arXiv preprint arXiv:2504.11456. Cited by: §5.3.1.
- [106]Q. Yu, Z. Zhang, R. Zhu, Y. Yuan, X. Zuo, Y. Yue, T. Fan, G. Liu, L. Liu, X. Liu, H. Lin, Z. Lin, B. Ma, G. Sheng, Y. Tong, C. Zhang, M. Zhang, W. Zhang, H. Zhu, J. Zhu, J. Chen, J. Chen, C. Wang, H. Yu, W. Dai, Y. Song, X. Wei, H. Zhou, J. Liu, W. Ma, Y. Zhang, L. Yan, M. Qiao, Y. Wu, and M. Wang (2025)DAPO: an open-source LLM reinforcement learning system at scale. External Links: 2503.14476, LinkCited by: §5.3.1.
- [107]E. Guha et al. (2025)OpenThoughts: data recipes for reasoning models. arXiv preprint arXiv:2506.04178. Cited by: §5.3.1.
- [108]N. Muennighoff et al. (2025)S1: simple test-time scaling. Note: https://arxiv.org/abs/2501.19393External Links: 2501.19393Cited by: §5.3.1.
- [109]Y. Ji, X. Tian, S. Zhao, H. Wang, S. Chen, Y. Peng, H. Zhao, and X. Li (2025)AM-thinking-v1: advancing the frontier of reasoning at 32b scale. External Links: 2505.08311, LinkCited by: §5.3.1.
- [110]LIMO Authors (2025)Less is more for reasoning: semi-parametric math reasoners. arXiv preprint arXiv:2502.03387. Cited by: §5.3.1.
- [111]R. Li, J. Fu, B. Zhang, T. Huang, Z. Sun, C. Lyu, G. Liu, Z. Jin, and G. Li (2023)TACO: topics in algorithmic code generation dataset. External Links: 2312.14852, LinkCited by: §5.3.1.
- [112]M. Luo, S. Tan, R. Huang, A. Patel, A. Ariyak, Q. Wu, X. Shi, R. Xin, C. Cai, M. Weber, C. Zhang, L. E. Li, R. A. Popa, and I. Stoica (2025)DeepCoder: a fully open-source 14b coder at o3-mini level. Note: https://www.together.ai/blog/deepcoderTechnical BlogCited by: §5.3.1.
- [113]Z. Wang, S. Liu, Y. Sun, H. Li, and K. Shen (2025)CodeContests+: high-quality test case generation for competitive programming. External Links: 2506.05817, LinkCited by: §5.3.1.
- [114]G. Li, H. A. A. K. Hammoud, H. Itani, D. Khizbullin, and B. Ghanem (2023)CAMEL: communicative agents for "mind" exploration of large scale language model society. External Links: 2303.17760Cited by: §5.3.1.
- [115]A. Bercovich, I. Levy, I. Golan, M. Dabbah, R. El-Yaniv, O. Puny, I. Galil, Z. Moshe, T. Ronen, N. Nabwani, et al. (2025)Llama-nemotron: efficient reasoning models. External Links: 2505.00949, LinkCited by: §5.3.1.
- [116]R. Fan, Z. Wang, and P. Liu (2025)MegaScience: pushing the frontiers of post-training datasets for science reasoning. arXiv preprint arXiv:2507.16812. External Links: LinkCited by: §5.3.1.
- [117]W. Zhao, X. Ren, J. Hessel, C. Cardie, Y. Choi, and Y. Deng (2024)Wildchat: 1m chatgpt interaction logs in the wild. arXiv preprint arXiv:2405.01470. Cited by: §5.3.1.
- [118]J. Liu, Y. Li, C. Zhang, J. Li, A. Chen, K. Ji, W. Cheng, Z. Wu, C. Du, Q. Xu, et al. (2025)Webexplorer: explore and evolve for training long-horizon web agents. arXiv preprint arXiv:2509.06501. Cited by: §5.3.2.
- [119]K. Li, Z. Zhang, H. Yin, L. Zhang, L. Ou, J. Wu, W. Yin, B. Li, Z. Tao, X. Wang, et al. (2025)WebSailor: navigating super-human reasoning for web agent. arXiv preprint arXiv:2507.02592. Cited by: §5.3.2.
- [120]Y. Li, H. A. Inan, X. Yue, W. Chen, L. Wutschitz, J. Kulkarni, R. Poovendran, R. Sim, and S. Rajmohan (2025)Simulating environments with reasoning models for agent training. arXiv preprint arXiv:2511.01824. Cited by: §5.3.2.
- [121]L. Guo, Y. Wang, C. Li, W. Tao, P. Yang, J. Chen, H. Song, D. Tang, and Z. Zheng (2026)SWE-factory: your automated factory for issue resolution training data and evaluation benchmarks. External Links: 2506.10954, LinkCited by: §5.3.3.
- [122]J. Zhang, L. Ma, Y. Li, F. Wan, D. Qi, X. Zhao, J. Hou, Z. Xie, M. Ren, X. Wu, Z. Huang, L. Chen, Y. Ma, Q. Han, and X. Zhang (2026)DockSmith: scaling reliable coding environments via an agentic docker builder. External Links: 2602.00592, LinkCited by: §5.3.3.
- [123]J. Yang, K. Lieret, C. E. Jimenez, A. Wettig, K. Khandpur, Y. Zhang, B. Hui, O. Press, L. Schmidt, and D. Yang (2025)Swe-smith: scaling data for software engineering agents. arXiv preprint arXiv:2504.21798. Cited by: §5.3.3.
- [124]J. Pan, X. Wang, G. Neubig, N. Jaitly, H. Ji, A. Suhr, and Y. Zhang (2024)Training software engineering agents and verifiers with swe-gym. arXiv preprint arXiv:2412.21139. Cited by: §5.3.3.
- [125]N. Jain, J. Singh, M. Shetty, L. Zheng, K. Sen, and I. Stoica (2025)R2e-gym: procedural environments and hybrid verifiers for scaling open-weights swe agents. arXiv preprint arXiv:2504.07164. Cited by: §5.3.3.
- [126]I. Badertdinov, A. Golubev, M. Nekrashevich, A. Shevtsov, S. Karasik, A. Andriushchenko, M. Trofimova, D. Litvintseva, and B. Yangel (2025)SWE-rebench: an automated pipeline for task collection and decontaminated evaluation of software engineering agents. arXiv preprint arXiv:2505.20411. Cited by: §5.3.3.
- [127]Q. Shen, J. Rainton, A. Aliev, A. Awelkair, B. Ma, Z. Huang, Y. Mao, W. Fan, P. Torr, B. Ghanem, C. Hu, U. Thakker, and G. Li (2026)SETA: Scaling Environments for Terminal Agents. Cited by: §5.3.3.
- [128]X. Wang, T. Gao, Z. Zhu, Z. Zhang, Z. Liu, J. Li, and J. Tang (2021)KEPLER: a unified model for knowledge embedding and pre-trained language representation. Transactions of the Association for Computational Linguistics9, pp. 176–194. Cited by: §5.3.4.
- [129]D. Guo, D. Yang, H. Zhang, J. Song, R. Zhang, R. Xu, Q. Zhu, S. Ma, P. Wang, X. Bi, et al. (2025)DeepSeek-r1 incentivizes reasoning in llms through reinforcement learning. Nature645 (8081), pp. 633–638. External Links: ISSN 1476-4687, Link, DocumentCited by: §5.3.4, §5.4.
- [130]A. Yang, A. Li, B. Yang, B. Zhang, B. Hui, B. Zheng, B. Yu, C. Gao, C. Huang, C. Lv, C. Zheng, D. Liu, F. Zhou, F. Huang, F. Hu, H. Ge, H. Wei, H. Lin, J. Tang, J. Yang, J. Tu, J. Zhang, J. Yang, J. Yang, J. Zhou, J. Zhou, J. Lin, K. Dang, K. Bao, K. Yang, L. Yu, L. Deng, M. Li, M. Xue, M. Li, P. Zhang, P. Wang, Q. Zhu, R. Men, R. Gao, S. Liu, S. Luo, T. Li, T. Tang, W. Yin, X. Ren, X. Wang, X. Zhang, X. Ren, Y. Fan, Y. Su, Y. Zhang, Y. Zhang, Y. Wan, Y. Liu, Z. Wang, Z. Cui, Z. Zhang, Z. Zhou, and Z. Qiu (2025)Qwen3 technical report. External Links: 2505.09388, LinkCited by: §5.4.
- [131]X. Wang, B. Li, Y. Song, F. F. Xu, X. Tang, M. Zhuge, J. Pan, Y. Song, B. Li, J. Singh, et al. (2024)Openhands: an open platform for ai software developers as generalist agents. arXiv preprint arXiv:2407.16741. Cited by: §E.2.2, §5.4.
- [132]J. Yang, C. E. Jimenez, A. Wettig, K. Lieret, S. Yao, K. Narasimhan, and O. Press (2024)Swe-agent: agent-computer interfaces enable automated software engineering. Advances in Neural Information Processing Systems37, pp. 50528–50652. Cited by: §E.2.2, §5.4.
- [133]Inc. Kilo Code (2026)Move at kilo speed. Note: Kilo Code webpagehttps://kilo.ai/Cited by: §5.4.
- [134]R. Code (2026)Your ai software engineering team is here.. Note: Roo Code webpagehttps://roocode.com/Cited by: §5.4.
- [135]A. PBC (2026)Autocomplete finishes lines. claude code finishes features.. Note: Claude Code webpagehttps://claude.com/product/claude-codeCited by: §5.4.
- [136]M. Suzgun, N. Scales, N. Schärli, S. Gehrmann, Y. Tay, H. W. Chung, A. Chowdhery, Q. V. Le, E. H. Chi, D. Zhou, and J. Wei (2022)Challenging big-bench tasks and whether chain-of-thought can solve them. External Links: 2210.09261, LinkCited by: §E.1.1, §6.1.
- [137]D. Hendrycks, C. Burns, S. Basart, A. Zou, M. Mazeika, D. Song, and J. Steinhardt (2020)Measuring massive multitask language understanding. External Links: 2009.03300, LinkCited by: §E.1.1, §6.1.
- [138]A. P. Gema, J. O. J. Leang, G. Hong, A. Devoto, A. C. M. Mancino, R. Saxena, X. He, Y. Zhao, X. Du, M. R. G. Madani, C. Barale, R. McHardy, J. Harris, J. Kaddour, E. van Krieken, and P. Minervini (2024)Are we done with mmlu?. External Links: 2406.04127, LinkCited by: §E.1.1, §6.1.
- [139]Y. Wang, X. Ma, G. Zhang, Y. Ni, A. Chandra, S. Guo, W. Ren, A. Arulraj, X. He, Z. Jiang, T. Li, M. Ku, K. Wang, A. Zhuang, R. Fan, X. Yue, and W. Chen (2024)MMLU-pro: a more robust and challenging multi-task language understanding benchmark. External Links: 2406.01574, LinkCited by: 1st item, §E.1.1, §E.2.1, §6.1, §6.2.
- [140]R. Zellers, A. Holtzman, Y. Bisk, A. Farhadi, and Y. Choi (2019)HellaSwag: can a machine really finish your sentence?. External Links: 1905.07830, LinkCited by: §E.1.1, §6.1.
- [141]K. Sakaguchi, R. L. Bras, C. Bhagavatula, and Y. Choi (2019)WinoGrande: an adversarial winograd schema challenge at scale. External Links: 1907.10641, LinkCited by: §E.1.1, §6.1.
- [142]D. Rein, B. L. Hou, A. C. Stickland, J. Petty, R. Y. Pang, J. Dirani, J. Michael, and S. R. Bowman (2023)GPQA: a graduate-level google-proof q&a benchmark. External Links: 2311.12022, LinkCited by: 1st item, 4th item, §A.4, §E.1.1, §E.2.1, §6.1, §6.2.
- [143]X. Du, Y. Yao, K. Ma, B. Wang, T. Zheng, K. Zhu, M. Liu, Y. Liang, X. Jin, Z. Wei, et al. (2025)SuperGPQA: scaling llm evaluation across 285 graduate disciplines. External Links: 2502.14739, LinkCited by: §E.1.1, §6.1.
- [144]OpenAI (2024)SimpleQA. Note: https://github.com/openai/simple-evalsCited by: §E.1.1, §6.1.
- [145]K. Cobbe, V. Kosaraju, M. Bavarian, M. Chen, H. Jun, L. Kaiser, M. Plappert, J. Tworek, J. Hilton, R. Nakano, C. Hesse, and J. Schulman (2021)Training verifiers to solve math word problems. External Links: 2110.14168, LinkCited by: §E.1.2, §6.1.
- [146]D. Hendrycks, C. Burns, S. Kadavath, A. Arora, S. Basart, E. Tang, D. Song, and J. Steinhardt (2021)Measuring mathematical problem solving with the math dataset. External Links: 2103.03874, LinkCited by: §E.1.2, §6.1.
- [147]M. Chen, J. Tworek, H. Jun, Q. Yuan, H. P. de Oliveira Pinto, J. Kaplan, H. Edwards, Y. Burda, N. Joseph, G. Brockman, A. Ray, R. Puri, G. Krueger, M. Petrov, H. Khlaaf, G. Sastry, P. Mishkin, B. Chan, S. Gray, N. Ryder, M. Pavlov, A. Power, L. Kaiser, M. Bavarian, C. Winter, P. Tillet, F. P. Such, D. Cummings, M. Plappert, F. Chantzis, E. Barnes, A. Herbert-Voss, W. H. Guss, A. Nichol, A. Paino, N. Tezak, J. Tang, I. Babuschkin, S. Balaji, S. Jain, W. Saunders, C. Hesse, A. N. Carr, J. Leike, J. Achiam, V. Misra, E. Morikawa, A. Radford, M. Knight, M. Brundage, M. Murati, K. Mayer, P. Welinder, B. McGrew, D. Amodei, S. McCandlish, I. Sutskever, and W. Zaremba (2021)Evaluating large language models trained on code. External Links: 2107.03374, LinkCited by: §E.1.3, §6.1.
- [148]J. Austin, A. Odena, M. Nye, M. Bosma, H. Michalewski, D. Dohan, E. Jiang, C. Cai, M. Terry, Q. Le, and C. Sutton (2021)Program synthesis with large language models. External Links: 2108.07732, LinkCited by: §E.1.3, §6.1.
- [149]J. Liu, C. S. Xia, Y. Wang, and L. Zhang (2023)Is your code generated by chatgpt really correct? rigorous evaluation of large language models for code generation. External Links: 2305.01210, LinkCited by: §E.1.3, §E.1.3, §6.1.
- [150]F. Cassano, J. Gouwar, D. Nguyen, S. Nguyen, L. Phipps-Costin, D. Pinckney, M. Yee, Y. Zi, C. J. Anderson, M. Q. Feldman, A. Guha, M. Greenberg, and A. Jangda (2022)MultiPL-e: a scalable and extensible approach to benchmarking neural code generation. External Links: 2208.08227, LinkCited by: §E.1.3, §6.1.
- [151]Y. Huang, Y. Bai, Z. Zhu, J. Zhang, J. Zhang, T. Su, J. Liu, C. Lv, Y. Zhang, J. Lei, Y. Fu, M. Sun, and J. He (2023)C-eval: a multi-level multi-discipline chinese evaluation suite for foundation models. External Links: 2305.08322, LinkCited by: §E.1.4, §6.1.
- [152]H. Li, Y. Zhang, F. Koto, Y. Yang, H. Zhao, Y. Gong, N. Duan, and T. Baldwin (2023)CMMLU: measuring massive multitask language understanding in chinese. External Links: 2306.09212, LinkCited by: §E.1.4, §6.1.
- [153]Y. He, S. Li, J. Liu, Y. Tan, W. Wang, H. Huang, X. Bu, H. Guo, C. Hu, B. Zheng, et al. (2024)Chinese simpleqa: a chinese factuality evaluation for large language models. External Links: 2411.07140, LinkCited by: §E.1.4, §6.1.
- [154]L. Phan, T. C. Pang, A. Wecker, Y. Xiong, D. Hendrycks, et al. (2025)Humanity’s last exam. External Links: 2501.14249, LinkCited by: §6.2.
- [155]T. Li, W. Chiang, E. Frick, L. Dunlap, B. Zhu, J. E. Gonzalez, and I. Stoica (2024)From live data to high-quality benchmarks: the arena-hard pipeline. External Links: LinkCited by: 5th item, §E.2.4, §6.2.
- [156]V. Pyatkin, S. Malik, V. Graf, H. Ivison, S. Huang, P. Dasigi, N. Lambert, and H. Hajishirzi (2025)Generalizing verifiable instruction following. arXiv preprint arXiv:2507.02833. Cited by: 5th item, §E.2.4, §6.2.
- [157]V. Sirdeshmukh, K. Deshpande, J. Mols, L. Jin, E. Cardona, D. Lee, J. Kritz, W. Primack, S. Yue, and C. Xing (2025)MultiChallenge: a realistic multi-turn conversation evaluation benchmark challenging to frontier llms. External Links: 2501.17399, LinkCited by: 5th item, §E.2.4, §6.2.
- [158]Y. Bai, S. Tu, J. Zhang, H. Peng, X. Wang, X. Lv, S. Cao, J. Xu, L. Hou, Y. Dong, J. Tang, and J. Li (2024)LongBench v2: towards deeper understanding and reasoning on realistic long-context multitasks. External Links: 2412.15204, Document, LinkCited by: 6th item, §E.2.5, §6.2.
- [159]K. Vodrahalli, S. Ontanon, N. Tripuraneni, K. Xu, S. Jain, R. Shivanna, J. Hui, N. Dikkala, M. Kazemi, B. Fatemi, et al. (2024)Michelangelo: long context evaluations beyond haystacks via latent structure queries. arXiv preprint arXiv:2409.12640. Cited by: §E.2.5, §6.2.
- [160]S. Krishna, K. Krishna, A. Mohananey, S. Schwarcz, A. Stambler, S. Upadhyay, and M. Faruqui (2025)Fact, fetch, and reason: a unified evaluation of retrieval-augmented generation. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pp. 4745–4759. Cited by: 6th item, §E.2.5, §6.2.
- [161]J. Liu, J. L. Tian, V. Daita, Y. Wei, Y. Ding, Y. K. Wang, J. Yang, and L. Zhang (2024)RepoQA: evaluating long context code understanding. External Links: 2406.06025, LinkCited by: 6th item, §E.2.5, §6.2.
- [162]B. Peng, J. Quesnelle, H. Fan, and E. Shippole (2023)YaRN: efficient context window extension of large language models. External Links: 2309.00071, LinkCited by: §6.2.
- [163]T. Gao, A. Wettig, L. He, Y. Dong, S. Malladi, and D. Chen (2025)Metadata conditioning accelerates language model pre-training. In International Conference on Machine Learning (ICML), Cited by: §A.3.
- [164]Z. Allen-Zhu and Y. Li (2024)Physics of language models: part 3.3, knowledge capacity scaling laws. arXiv preprint arXiv:2404.05405. Cited by: §A.3.
- [165]D. Fan, D. Hashemi, S. P. Karimireddy, and M. Jaggi (2025)Beyond urls: metadata diversity and position for efficient llm pretraining. External Links: 2511.21613, LinkCited by: §A.3.
- [166]M. Chen, J. Tworek, H. Jun, Q. Yuan, H. P. D. O. Pinto, J. Kaplan, H. Edwards, Y. Burda, N. Joseph, G. Brockman, et al. (2021)Evaluating large language models trained on code. arXiv preprint arXiv:2107.03374. Cited by: §A.4.
- [167]J. Austin, A. Odena, M. Nye, M. Bosma, H. Michalewski, D. Dohan, E. Jiang, C. Cai, M. Terry, Q. Le, et al. (2021)Program synthesis with large language models. arXiv preprint arXiv:2108.07732. Cited by: §A.4.
- [168]C. White, S. Dooley, M. Roberts, A. Pal, B. Feuer, S. Jain, R. Shwartz-Ziv, N. Jain, K. Saifullah, S. Dey, Shubh-Agrawal, S. S. Sandha, S. Naidu, C. Hegde, Y. LeCun, T. Goldstein, W. Neiswanger, and M. Goldblum (2025)LiveBench: a challenging, contamination-limited llm benchmark. External Links: 2406.19314, LinkCited by: 1st item.
- [169]MAA (2024)American invitational mathematics examination - aime. In American Invitational Mathematics Examination - AIME, External Links: LinkCited by: 2nd item.
- [170]MAA (2025)American invitational mathematics examination - aime. In American Invitational Mathematics Examination - AIME, External Links: LinkCited by: 2nd item, §E.2.1.
- [171]M. Balunović, J. Dekoninck, I. Petrov, N. Jovanović, and M. Vechev (2025)Matharena: evaluating llms on uncontaminated math competitions. arXiv preprint arXiv:2505.23281. Cited by: 2nd item.
- [172]J. Zhou, T. Lu, S. Mishra, S. Brahma, S. Basu, Y. Luan, D. Zhou, and L. Hou (2023)Instruction-following evaluation for large language models. External Links: 2311.07911, LinkCited by: 5th item.
- [173]B. Y. Lin, Y. Deng, K. Chandu, F. Brahman, A. Ravichander, V. Pyatkin, N. Dziri, R. L. Bras, and Y. Choi (2024)WildBench: benchmarking llms with challenging tasks from real users in the wild. External Links: 2406.04770, LinkCited by: 5th item.
- [174]C. Hsieh, S. Sun, S. Kriman, S. Acharya, D. Rekesh, F. Jia, Y. Zhang, and B. Ginsburg (2024)RULER: what’s the real context size of your long-context language models?. External Links: 2404.06654, Document, LinkCited by: 6th item.
- [175]H. Yen, T. Gao, M. Hou, K. Ding, D. Fleischer, P. Izsak, M. Wasserblat, and D. Chen (2024)HELMET: how to evaluate long-context language models effectively and thoroughly. External Links: 2410.02694, Document, LinkCited by: 6th item.
- [176]Y. Zhou, H. Liu, Z. Chen, Y. Tian, and B. Chen (2025)GSM-infinite: how do your llms behave over infinitely increasing context length and reasoning complexity?. External Links: 2502.05252, Document, LinkCited by: 6th item.
- [177]Y. An, X. Zhao, T. Yu, M. Tang, and J. Wang (2025)Systematic outliers in large language models. In The Thirteenth International Conference on Learning Representations, External Links: LinkCited by: Appendix B.
- [178]A. Wettig, K. Lo, S. Min, H. Hajishirzi, D. Chen, and L. Soldaini (2025)Organize the web: constructing domains enhances pre-training data curation. External Links: 2502.10341, LinkCited by: §C.1.1.
- [179]D. Su, K. Kong, Y. Lin, J. Jennings, B. Norick, M. Kliegl, M. Patwary, M. Shoeybi, and BryanCatanzaro (2025)Nemotron-cc: transforming common crawl into a refined long-horizon pretraining dataset. External Links: 2412.02595, LinkCited by: §C.1.2.
- [180]Z. Shao, P. Wang, Q. Zhu, R. Xu, J. Song, X. Bi, H. Zhang, M. Zhang, Y. K. Li, Y. Wu, and D. Guo (2024)DeepSeekMath: pushing the limits of mathematical reasoning in open language models. External Links: 2402.03300, LinkCited by: §C.3.
- [181]F. Zhou, Z. Wang, N. Ranjan, Z. Cheng, L. Tang, G. He, Z. Liu, and E. P. Xing (2025)MegaMath: pushing the limits of open math corpora. External Links: 2504.02807, LinkCited by: §C.3.
- [182]L. B. Allal, A. Lozhkov, E. Bakouch, G. M. Blázquez, G. Penedo, L. Tunstall, A. Marafioti, H. Kydlíček, A. P. Lajarín, V. Srivastav, J. Lochner, C. Fahlgren, X. Nguyen, C. Fourrier, B. Burtenshaw, H. Larcher, H. Zhao, C. Zakka, M. Morlon, C. Raffel, L. von Werra, and T. Wolf (2025)SmolLM2: when smol goes big – data-centric training of a small language model. External Links: 2502.02737, LinkCited by: §C.3.
- [183]Z. Zheng, Z. Cheng, Z. Shen, S. Zhou, K. Liu, H. He, D. Li, S. Wei, H. Hao, J. Yao, et al. (2025)LiveCodeBench pro: how do olympiad medalists judge llms in competitive programming?. arXiv preprint arXiv:2506.11928. Cited by: §E.2.1.
- [184]Anonymous (2026)AutoCode: LLMs as problem setters for competitive programming. In The Fourteenth International Conference on Learning Representations, External Links: LinkCited by: §E.2.1.
- [185]S. Quan, J. Yang, B. Yu, B. Zheng, D. Liu, A. Yang, X. Ren, B. Gao, Y. Miao, Y. Feng, Z. Wang, J. Yang, Z. Cui, Y. Fan, Y. Zhang, B. Hui, and J. Lin (2025)CodeElo: benchmarking competition-level code generation of llms with human-comparable elo ratings. External Links: 2501.01257, LinkCited by: §E.2.1.
- [186]OpenAI, J. Achiam, S. Adler, S. Agarwal, L. Ahmad, I. Akkaya, F. L. Aleman, D. Almeida, J. Altenschmidt, S. Altman, S. Anadkat, et al. (2024)GPT-4 technical report. External Links: 2303.08774, LinkCited by: §E.2.4, §E.2.4.
- [187]OpenAI (2025)OpenAI o3-mini. External Links: LinkCited by: §E.2.4.
- [188]OpenAI (2025)Introducing gpt-5. External Links: LinkCited by: §E.2.4.
- [189]H. Yan, J. Wang, X. Huang, Y. Shen, Z. Meng, Z. Fan, K. Tan, J. Gao, L. Shi, M. Yang, et al. (2025)Step-gui technical report. arXiv preprint arXiv:2512.15431. Cited by: §E.3.3, §E.3.3.
