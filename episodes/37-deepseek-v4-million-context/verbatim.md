# DeepSeek-V4: Towards Highly Efficient Million-Token Context Intelligence · 原文全文

> **来源说明**：源自官方 arXiv 技术报告 HTML 全文（https://arxiv.org/html/2606.19348）
>
> **阅读导航**：本页为 100% 完整原始文本（零删减，支持上方关键词检索跳转）。快速把握核心结论请切换 [[tab:digest|精华摘要]]，图文结构化精读请切换 [[tab:transcript|精编全文]]，人物与概念速查见 [[tab:glossary|人物与术语]]。

---

\reportnumber

> **译**：\\reportnumber

001

# DeepSeek-V4:
Towards Highly Efficient Million-Token Context Intelligence

> **译**：迈向高效率的百万Token上下文智能

DeepSeek-AI
research@deepseek.comAbstract

> **译**：research@deepseek.com 摘要

We present a preview version of DeepSeek-V4 series, including two strong Mixture-of-Experts (MoE) language models — DeepSeek-V4-Pro with 1.6T parameters (49B activated) and DeepSeek-V4-Flash with 284B parameters (13B activated) — both supporting a context length of one million tokens. DeepSeek-V4 series incorporate several key upgrades in architecture and optimization: (1) a hybrid attention architecture that combines Compressed Sparse Attention (CSA) and Heavily Compressed Attention (HCA) to improve long-context efficiency; (2) Manifold-Constrained Hyper-Connections (mHC) that enhance conventional residual connections; (3) and the Muon optimizer for faster convergence and greater training stability. We pre-train both models on more than 32T diverse and high-quality tokens, followed by a comprehensive post-training pipeline that unlocks and further enhances their capabilities. DeepSeek-V4-Pro-Max, the maximum reasoning effort mode of DeepSeek-V4-Pro, redefines the state-of-the-art for open models, outperforming its predecessors in core tasks. Meanwhile, DeepSeek-V4 series are highly efficient in long-context scenarios. In the one-million-token context setting, DeepSeek-V4-Pro requires only 27% of single-token inference FLOPs and 10% of KV cache compared with DeepSeek-V3.2. This enables us to routinely support one-million-token contexts, thereby making long-horizon tasks and further test-time scaling more feasible. The model checkpoints are available at https://huggingface.co/collections/deepseek-ai/deepseek-v4.

> **译**：我们推出了 DeepSeek-V4 系列的预览版本，包含两款强大的混合专家（MoE）语言模型——参数量达 1.6T（激活 49B）的 DeepSeek-V4-Pro 与参数量达 284B（激活 13B）的 DeepSeek-V4-Flash，二者均支持百万 Token 的上下文长度。DeepSeek-V4 系列在架构与优化方面进行了多项关键升级：（1）结合压缩稀疏注意力（CSA）与重度压缩注意力（HCA）的混合注意力架构，以提升长文本效率；（2）增强传统残差连接的流形约束超连接（mHC）；（3）用于实现更快收敛和更高训练稳定性的 Muon 优化器。我们在超过 32T 多样化的高质量 Token 上对两款模型进行了预训练，随后通过全面的后训练流水线解锁并进一步增强了其能力。DeepSeek-V4-Pro-Max 作为 DeepSeek-V4-Pro 的最大推理算力模式，重新定义了开源模型的性能天花板，在核心任务上超越了前代模型。同时，DeepSeek-V4 系列在长文本场景中具有极高的效率。在百万 Token 上下文设置下，相比 DeepSeek-V3.2，DeepSeek-V4-Pro 仅需 27% 的单 Token 推理 FLOPs 以及 10% 的 KV 缓存。这使我们能够常规化地支持百万 Token 上下文，从而使长周期任务以及进一步的测试期扩展（test-time scaling）更加切实可行。模型权重已发布于 https://huggingface.co/collections/deepseek-ai/deepseek-v4。

Figure 1: Left: benchmark performance of DeepSeek-V4-Pro-Max and its counterparts. Right: inference FLOPs and KV cache size of DeepSeek-V4 series and DeepSeek-V3.2.

> **译**：图 1：左图：DeepSeek-V4-Pro-Max 及其同类模型的评测性能。右图：DeepSeek-V4 系列与 DeepSeek-V3.2 的推理 FLOPs 和 KV 缓存大小。

## 1 Introduction

The emergence of reasoning models (OpenAI, 2024c; DeepSeek-AI, 2025a) has established a new paradigm of test-time scaling, driving substantial performance gains for Large Language Models (LLMs). However, this scaling paradigm is fundamentally constrained by the quadratic computational complexity of the vanilla attention mechanism (Vaswani et al., 2017), which creates a prohibitive bottleneck for ultra-long contexts and reasoning processes. Concurrently, the emergence of long-horizon scenarios and tasks — from complex agentic workflows to massive cross-document analysis — has also made efficient support for ultra-long contexts critical for future progress. While recent open-source efforts (DeepSeek-AI, 2024c; Qwen, 2025; MiniMax, 2025; Bai et al., 2025a) have advanced general capabilities, this core architectural inefficiency in handling ultra-long sequences remains a key impediment, limiting further gains from test-time scaling and hindering further exploration into long-horizon scenarios and tasks.

> **译**：推理模型的兴起（OpenAI, 2024c; DeepSeek-AI, 2025a）确立了测试期扩展的新范式，推动大型语言模型（LLMs）的性能大幅提升。然而，这一扩展范式从根本上受到原生注意力机制（Vaswani et al., 2017）二次方计算复杂度的限制，这为超长上下文和推理过程带来了难以承受的瓶颈。同时，从复杂的智能体（Agent）工作流到海量的跨文档分析，长周期场景和任务的涌现，也使得对超长上下文的高效支持成为未来进展的关键。尽管近期的开源工作（DeepSeek-AI, 2024c; Qwen, 2025; MiniMax, 2025; Bai et al., 2025a）推进了通用能力，但这种处理超长序列时的核心架构低效性仍然是一个主要障碍，限制了测试期扩展带来的进一步收益，并阻碍了对长周期场景和任务的进一步探索。

In order to break the efficiency barrier in ultra-long contexts, we develop the DeepSeek-V4 series, including the preview versions of DeepSeek-V4-Pro with 1.6T parameters (49B activated) and DeepSeek-V4-Flash with 284B parameters (13B activated). Through architectural innovations, DeepSeek-V4 series achieve a dramatic leap in computational efficiency for processing ultra-long sequences. This breakthrough enables efficient support for a context length of one million tokens, ushering in a new era of million-length contexts for next-generation LLMs. We believe our capability to efficiently handle ultra-long sequences unlocks the next frontier of test-time scaling, paves the way for deeper research into long-horizon tasks, and establishes a necessary foundation for exploring future paradigms like online learning.

> **译**：为了打破超长上下文的效率壁垒，我们开发了 DeepSeek-V4 系列，其中包括参数量为 1.6T（激活 49B）的 DeepSeek-V4-Pro 和参数量为 284B（激活 13B）的 DeepSeek-V4-Flash 的预览版本。通过架构创新，DeepSeek-V4 系列在处理超长序列的计算效率上实现了巨大飞跃。这一突破使得高效支持百万 Token 的上下文长度成为可能，开启了新一代 LLM 的百万长度上下文新时代。我们相信，高效处理超长序列的能力解锁了测试期扩展的下一个前沿，为深入研究长周期任务铺平了道路，并为探索在线学习等未来范式奠定了必要的基础。

Compared with the DeepSeek-V3 architecture (DeepSeek-AI, 2024c), DeepSeek-V4 series retain the DeepSeekMoE framework (Dai et al., 2024) and Multi-Token Prediction (MTP) strategy, while introducing several key innovations in architecture and optimization. To enhance long-context efficiency, we design a hybrid attention mechanism combining Compressed Sparse Attention (CSA) and Heavily Compressed Attention (HCA). CSA compresses the KV caches along the sequence dimension and then performs DeepSeek Sparse Attention (DSA) (DeepSeek-AI, 2025b), whereas HCA applies more aggressive compression to the KV caches but keeps dense attention. To strengthen modeling capability, we incorporate Manifold-Constrained Hyper-Connections (mHC) (Xie et al., 2026) that upgrade conventional residual connections. Additionally, we introduce the Muon (Jordan et al., 2024; Liu et al., 2025) optimizer to the training of DeepSeek-V4 series, leading to faster convergence and improved training stability.

> **译**：相比 DeepSeek-V3 架构（DeepSeek-AI, 2024c），DeepSeek-V4 系列保留了 DeepSeekMoE 框架（Dai et al., 2024）和多 Token 预测（MTP）策略，同时在架构和优化方面引入了几项关键创新。为了增强长文本效率，我们设计了一种结合了压缩稀疏注意力（CSA）和重度压缩注意力（HCA）的混合注意力机制。CSA 沿序列维度压缩 KV 缓存，然后执行 DeepSeek 稀疏注意力（DSA）（DeepSeek-AI, 2025b），而 HCA 对 KV 缓存应用更激进的压缩但保持密集注意力。为了加强建模能力，我们引入了升级传统残差连接的流形约束超连接（mHC）（Xie et al., 2026）。此外，我们将 Muon（Jordan et al., 2024; Liu et al., 2025）优化器引入到 DeepSeek-V4 系列的训练中，从而带来了更快的收敛速度和更高的训练稳定性。

To enable efficient training and inference for DeepSeek-V4 series as well as productive development, we introduce several infrastructure optimizations. First, we design and implement a single fused kernel for MoE modules that fully overlaps computation, communication, and memory access. Second, we employ TileLang (Wang et al., 2026), a Domain-Specific Language (DSL) to balance development productivity and runtime efficiency. Third, we provide efficient batch-invariant and deterministic kernel libraries to ensure bitwise reproducibility across training and inference. Fourth, for the training framework, we extend the autograd framework with tensor-level checkpointing for fine-grained recomputation control; and we enhance training efficiency with a hybrid ZeRO strategy for the Muon optimizer, cost-effective mHC implementations via recomputation and fused kernels, and two-stage contextual parallelism to manage compressed attention. Fifth, for the inference framework, we design a heterogeneous KV cache structure with on-disk storage strategies to enable efficient shared-prefix reuse. In addition, during the post-training stage, we incorporate FP4 quantization-aware training for MoE expert weights and the indexer QK path to reduce memory and computation.

> **译**：为了实现 DeepSeek-V4 系列的高效训练与推理以及高效开发，我们引入了多项基础设施优化。首先，我们设计并实现了一个单融合内核（single fused kernel）用于 MoE 模块，完全重叠了计算、通信和内存访问。其次，我们采用了领域特定语言（DSL）TileLang（Wang et al., 2026），以平衡开发效率和运行时性能。第三，我们提供高效的批次不变（batch-invariant）和确定性内核库，以确保训练和推理之间的位级别可复现性。第四，对于训练框架，我们扩展了带有张量级检查点（tensor-level checkpointing）的自动微分（autograd）框架以实现精细化的重计算控制；并利用 Muon 优化器的混合 ZeRO 策略、通过重计算和融合内核实现的具有成本效益的 mHC 实现，以及用于管理压缩注意力的两阶段上下文并行度，提升了训练效率。第五，对于推理框架，我们设计了带有磁盘存储策略的异构 KV 缓存结构，以实现高效的共享前缀重用。此外，在后训练阶段，我们针对 MoE 专家权重和索引器 QK 路径引入了 FP4 量化感知训练（quantization-aware training），以减少内存和计算开销。

By employing hybrid CSA and HCA, along with precision optimizations on computation and storage, DeepSeek-V4 series achieve significantly lower inference FLOPs and a substantially reduced KV cache size compared with DeepSeek-V3.2, especially in long-context settings. The right part of Figure 1 demonstrates the estimated single-token inference FLOPs and accumulated KV cache size of DeepSeek-V3.2 and DeepSeek-V4 series. In the scenario of 1M-token context, even DeepSeek-V4-Pro, which has a larger number of activated parameters, attains only 27% of the single-token FLOPs (measured in equivalent FP8 FLOPs) and 10% of the KV cache size relative to DeepSeek-V3.2. Furthermore, DeepSeek-V4-Flash, with its smaller number of activated parameters, pushes efficiency even further: in the 1M-token context setting, it achieves only 10% of the single-token FLOPs and 7% of the KV cache size compared with DeepSeek-V3.2. Additionally, for DeepSeek-V4 series, the routed expert parameters utilize FP4 precision. While the peak FLOPs for FP4 ×\times FP8 operations are currently the same as FP8 ×\times FP8 on existing hardware, they can theoretically be implemented to be 1/31/3 more efficient on future hardware, which will further enhance the efficiency of DeepSeek-V4 series.

> **译**：通过采用混合的 CSA 和 HCA，以及对计算和存储的精度优化，相比 DeepSeek-V3.2，DeepSeek-V4 系列在推理 FLOPs 和 KV 缓存大小上实现了显著降低，尤其是在长文本设置中。图 1 的右半部分展示了 DeepSeek-V3.2 和 DeepSeek-V4 系列的估计单 Token 推理 FLOPs 和累积 KV 缓存大小。在 1M Token 上下文场景中，即使是拥有较多激活参数的 DeepSeek-V4-Pro，其相对于 DeepSeek-V3.2 的单 Token FLOPs（以等效 FP8 FLOPs 衡量）也仅为 27%，KV 缓存大小仅为 10%。此外，具有较少激活参数的 DeepSeek-V4-Flash 将效率推向了更高的高度：在 1M Token 上下文设置下，相比 DeepSeek-V3.2，其单 Token FLOPs 仅为 10%，KV 缓存大小仅为 7%。此外，对于 DeepSeek-V4 系列，路由专家参数采用了 FP4 精度。尽管在现有硬件上 FP4 × FP8 运算的峰值 FLOPs 与 FP8 × FP8 目前相同，但在未来硬件上理论上可以实现 1/3 的效率提升，这将进一步增强 DeepSeek-V4 系列的效率。

During pre-training, we train DeepSeek-V4-Flash on 32T tokens and DeepSeek-V4-Pro on 33T tokens, respectively. After pre-training, these two models can natively and efficiently support 1M-length contexts. In our internal evaluations, DeepSeek-V4-Flash-Base already surpasses DeepSeek-V3.2-Base across a majority of benchmarks with its more parameter-efficient design. DeepSeek-V4-Pro-Base further extends this advantage to set a new performance standard among DeepSeek foundation models, achieving comprehensive superiority across reasoning, coding, long-context, and world knowledge tasks.

> **译**：在预训练期间，我们分别在 32T Token 上训练了 DeepSeek-V4-Flash，并在 33T Token 上训练了 DeepSeek-V4-Pro。预训练结束后，这两款模型能够原生且高效地支持 1M 长度的上下文。在我们的内部评估中，DeepSeek-V4-Flash-Base 凭借其更具参数效率的设计，已经在绝大多数基准测试中超越了 DeepSeek-V3.2-Base。DeepSeek-V4-Pro-Base 进一步扩展了这一优势，在 DeepSeek 基础模型中树立了新的性能标准，在推理、编程、长文本和世界知识任务中实现了全面的卓越表现。

The post-training pipeline of DeepSeek-V4 series features a two-stage paradigm: the independent cultivation of domain-specific experts, followed by unified model consolidation via on-policy distillation (Lu and Lab, 2025; Gu et al., 2024). Initially, for each target domain — such as mathematics, coding, agent, and instruction following — a separate expert model is trained independently. The base model first undergoes Supervised Fine-Tuning (SFT) on high-quality, domain-specific data to establish foundational capabilities. Subsequently, Reinforcement Learning (RL) is applied using Group Relative Policy Optimization (GRPO) (DeepSeek-AI, 2025a), which further optimizes the model for domain-aligned behaviors guided by reward models tailored to specific success criteria. This phase yields a diverse set of specialized experts, each excelling in its respective field. Finally, to integrate these distinct proficiencies, a single unified model is trained through on-policy distillation, wherein the unified model acts as the student learning to optimize the reverse KL loss with teacher models.

> **译**：DeepSeek-V4 系列模型的后训练流水线采用两阶段范式：首先独立培养特定领域的专家，随后通过同策略蒸馏（on-policy distillation）进行统一的模型整合（Lu & Lab, 2025；Gu 等人，2024）。最初，针对每个目标领域——如数学、代码、智能体和指令遵循——分别训练独立的专家模型。基础模型首先在高质量的特定领域数据上进行监督微调（SFT），以建立基础能力。随后，应用基于群组相对策略优化（GRPO）的强化学习（DeepSeek-AI, 2025a），在特定成功标准指导下的奖励模型引导下，进一步优化模型以实现领域对齐的行为。这一阶段产出一组多样化的专用专家，每个专家在其各自领域表现卓越。最后，为了整合这些不同的熟练度，通过同策略蒸馏训练一个统一的模型，其中统一模型充当学生，学习与教师模型优化反向 KL 损失。

Summary of Core Evaluation Results

> **译**：核心评估结果摘要

- •

Knowledge: In assessments of broad world knowledge, DeepSeek-V4-Pro-Max, the maximum reasoning effort mode of DeepSeek-V4-Pro, significantly outperforms leading open-source models on the SimpleQA (OpenAI, 2024a) and Chinese-SimpleQA (He et al., 2024) benchmarks. Regarding educational knowledge — evaluated via MMLU-Pro (Wang et al., 2024b), HLE (Phan et al., 2025), and GPQA (Rein et al., 2023) — DeepSeek-V4-Pro-Max shows a marginal lead over its open-source counterparts. DeepSeek-V4-Pro-Max has significantly closed the gap with the leading proprietary model, Gemini-3.1-Pro, despite still trailing it in these knowledge-based evaluations.

> **译**：知识：在广泛的世界知识评估中，DeepSeek-V4-Pro-Max（DeepSeek-V4-Pro 的最大推理努力模式）在 SimpleQA（OpenAI, 2024a）和 Chinese-SimpleQA（He 等人，2024）基准测试上显著优于领先的开源模型。关于教育知识——通过 MMLU-Pro（Wang 等人，2024b）、HLE（Phan 等人，2025）和 GPQA（Rein 等人，2023）进行评估——DeepSeek-V4-Pro-Max 相比其开源同类产品表现出微弱的领先优势。尽管在这些基于知识的评估中仍落后于领先的专有模型 Gemini-3.1-Pro，但 DeepSeek-V4-Pro-Max 已经显著缩小了与该模型的差距。

- •

Reasoning: Through the expansion of reasoning tokens, DeepSeek-V4-Pro-Max demonstrates superior performance relative to GPT-5.2 and Gemini-3.0-Pro on standard reasoning benchmarks. Nevertheless, its performance falls marginally short of GPT-5.4 and Gemini-3.1-Pro, suggesting a developmental trajectory that trails state-of-the-art frontier models by approximately 3 to 6 months. Furthermore, DeepSeek-V4-Flash-Max achieves comparable performance to GPT-5.2 and Gemini-3.0-Pro, establishing itself as a highly cost-effective architecture for complex reasoning tasks.

> **译**：推理：通过扩展推理 token，DeepSeek-V4-Pro-Max 在标准推理基准测试中展现出优于 GPT-5.2 和 Gemini-3.0-Pro 的性能。然而，其性能略逊于 GPT-5.4 和 Gemini-3.1-Pro，表明其发展轨迹落后于最先进的前沿模型约 3 到 6 个月。此外，DeepSeek-V4-Flash-Max 实现了与 GPT-5.2 和 Gemini-3.0-Pro 相当的性能，确立了其作为复杂推理任务的高性价比架构的地位。

- •

Agent: On public benchmarks, DeepSeek-V4-Pro-Max is on par with leading open-source models, such as Kimi-K2.6 and GLM-5.1, but slightly worse than frontier closed models. In our internal evaluation, DeepSeek-V4-Pro-Max outperforms Claude Sonnet 4.5 and approaches the level of Opus 4.5.

> **译**：智能体：在公开基准测试中，DeepSeek-V4-Pro-Max 与 Kimi-K2.6 和 GLM-5.1 等领先开源模型相当，但略逊于前沿闭源模型。在我们的内部评估中，DeepSeek-V4-Pro-Max 优于 Claude Sonnet 4.5，并接近 Opus 4.5 的水平。

- •

Long-Context: DeepSeek-V4-Pro-Max delivers strong results on synthetic and real use cases with a 1-million-token context window, surpassing even Gemini-3.1-Pro on academic benchmarks.

> **译**：长文本：DeepSeek-V4-Pro-Max 在拥有 100 万 token 上下文窗口的合成及真实用例中交付了出色的结果，在学术基准测试中甚至超过了 Gemini-3.1-Pro。

- •

DeepSeek-V4-Pro v.s. DeepSeek-V4-Flash: DeepSeek-V4-Flash-Max exhibits lower performance in knowledge evaluations due to its smaller parameter scale. However, it achieves comparable results on reasoning tasks when allocated a larger thinking budget. In agent evaluations, while DeepSeek-V4-Flash-Max matches the performance of DeepSeek-V4-Pro-Max on several benchmarks, it still trails its larger counterpart on more complex, high-difficulty tasks.

> **译**：DeepSeek-V4-Pro 与 DeepSeek-V4-Flash 对比：由于参数规模较小，DeepSeek-V4-Flash-Max 在知识评估中的性能较低。然而，当分配更大的思考预算时，它在推理任务上取得了相当的结果。在智能体评估中，尽管 DeepSeek-V4-Flash-Max 在多个基准测试中匹配了 DeepSeek-V4-Pro-Max 的性能，但在更复杂、高难度的任务上仍落后于其体量更大的同类产品。

Figure 2:  Overall architecture of DeepSeek-V4 series. We use hybrid CSA (Compressed Sparse Attention) and HCA (Heavily Compressed Attention) for attention layers, DeepSeekMoE for feed-forward layers, and strengthen conventional residual connections with mHC.

> **译**：图 2：DeepSeek-V4 系列的整体架构。我们在注意力层采用混合 CSA（压缩稀疏注意力）和 HCA（高度压缩注意力），在前馈层采用 DeepSeekMoE，并通过 mHC 强化传统的残差连接。

## 2 Architecture

Overall, DeepSeek-V4 series retain the Transformer (Vaswani et al., 2017) architecture and Multi-Token Prediction (MTP) modules (Gloeckle et al., 2024; DeepSeek-AI, 2024c), while introducing several key upgrades over DeepSeek-V3: (1) firstly, we introduce the Manifold-Constrained Hyper-Connections (mHC) (Xie et al., 2026) to strengthen conventional residual connections; (2) secondly, we design a hybrid attention architecture, which greatly improves long-context efficiency through Compressed Sparse Attention and Heavily Compressed Attention. (3) thirdly, we employ Muon (Jordan et al., 2024; Liu et al., 2025) as the optimizer. For the Mixture-of-Experts (MoE) components, we still adopt the DeepSeekMoE (Dai et al., 2024) architecture, with only minor adjustments from DeepSeek-V3. The Multi-Token Prediction (MTP) (Qi et al., 2020; Gloeckle et al., 2024; Li et al., 2024; DeepSeek-AI, 2024c) configuration remains identical to that of DeepSeek-V3. All other unspecified details follow the settings established in DeepSeek-V3 (DeepSeek-AI, 2024c). Figure 2 illustrates the overall architecture of DeepSeek-V4, and the details are described below.

> **译**：总体而言，DeepSeek-V4 系列保留了 Transformer（Vaswani 等人，2017）架构和多 token 预测（MTP）模块（Gloeckle 等人，2024；DeepSeek-AI, 2024c），同时引入了对 DeepSeek-V3 的多项关键升级：（1）首先，我们引入流形约束超连接（mHC）（Xie 等人，2026）以强化传统的残差连接；（2）其次，我们设计了一种混合注意力架构，通过压缩稀疏注意力和高度压缩注意力极大地提升了长文本效率；（3）第三，我们采用 Muon（Jordan 等人，2024；Liu 等人，2025）作为优化器。对于混合专家（MoE）组件，我们仍然采用 DeepSeekMoE（Dai 等人，2024）架构，仅对 DeepSeek-V3 做了微小调整。多 token 预测（MTP）（Qi 等人，2020；Gloeckle 等人，2024；Li 等人，2024；DeepSeek-AI, 2024c）配置与 DeepSeek-V3 保持完全一致。所有其他未指定的细节均遵循 DeepSeek-V3（DeepSeek-AI, 2024c）中确立的设置。图 2 展示了 DeepSeek-V4 的整体架构，详细信息描述如下。

### 2.1 Designs Inherited from DeepSeek-V3

Mixture-of-Experts.

> **译**：混合专家（Mixture-of-Experts）。

As previous DeepSeek-series models (DeepSeek-AI, 2024b; DeepSeek-AI, 2024c), DeepSeek-V4 series also adopt the DeepSeekMoE paradigm (Dai et al., 2024) for Feed-Forward Networks (FFNs), which sets fine-grained routed experts and shared experts. Different from DeepSeek-V3, we change the activation function that computes the affinity scores from Sigmoid⁡(⋅)\operatorname{Sigmoid}(\cdot) into Sqrt⁡(Softplus⁡(⋅))\operatorname{Sqrt}(\operatorname{Softplus}(\cdot)). For load balancing, we also employ the auxiliary-loss-free strategy (Wang et al., 2024a; DeepSeek-AI, 2024c), augmented by a slight sequence-wise balance loss that prevents extreme imbalance within individual sequences. For DeepSeek-V4, we remove the constraint on the number of routing target nodes, and carefully redesign the parallelism strategy to maintain training efficiency. Furthermore, compared with DeepSeek-V3, we replace the dense FFN layers in the initial several Transformer blocks with MoE layers that employ Hash routing (Roller et al., 2021). The Hash routing strategy determines the target experts of each token according to a predefined hash function with regard to the input token ID.

> **译**：与先前的 DeepSeek 系列模型（DeepSeek-AI, 2024b；DeepSeek-AI, 2024c）一样，DeepSeek-V4 系列在前馈网络（FFNs）中同样采用了 DeepSeekMoE 范式（Dai 等人，2024），设置了细粒度路由专家和共享专家。与 DeepSeek-V3 不同，我们将计算亲和得分的激活函数从 \(\operatorname{Sigmoid}(\cdot)\) 更改为 \(\operatorname{Sqrt}(\operatorname{Softplus}(\cdot))\)。在负载均衡方面，我们还采用了无辅助损失策略（Wang 等人，2024a；DeepSeek-AI, 2024c），并辅以轻微的序列级平衡损失，以防止单个序列内部出现极端的失衡。对于 DeepSeek-V4，我们去除了对路由目标节点数量的约束，并仔细重新设计了并行策略以维持训练效率。此外，与 DeepSeek-V3 相比，我们将最初几个 Transformer 块中的稠密 FFN 层替换为采用哈希路由（Hash routing）（Roller 等人，2021）的 MoE 层。哈希路由策略根据关于输入 token ID 的预定义哈希函数来确定每个 token 的目标专家。

Multi-Token Prediction.

> **译**：多 token 预测（Multi-Token Prediction）。

As DeepSeek-V3, DeepSeek-V4 series also set MTP modules and objectives. Given that the MTP strategy has been validated in DeepSeek-V3, we adopt the same strategy for DeepSeek-V4 series without modification.

> **译**：与 DeepSeek-V3 类似，DeepSeek-V4 系列同样设置了 MTP 模块和目标。鉴于 MTP 策略已在 DeepSeek-V3 中得到验证，我们为 DeepSeek-V4 系列采用了相同的策略且未作修改。

### 2.2 Manifold-Constrained Hyper-Connections

As shown in Figure 2, DeepSeek-V4 series incorporate Manifold-Constrained Hyper-Connections (mHC) (Xie et al., 2026) to strengthen the conventional residual connections between adjacent Transformer blocks. Compared with naive Hyper-Connections (HC) (Zhu et al., 2025), the core idea of mHC is to constrain the residual mapping onto a specific manifold, and thus enhance the stability of signal propagation across layers while preserving model expressivity. This subsection briefly introduces the standard HC and describes how we design mHC for stable training.

> **译**：如图 2 所示，DeepSeek-V4 系列引入了流形约束超连接（mHC）（Xie 等人，2026），以强化相邻 Transformer 块之间的传统残差连接。与朴素超连接（HC）（Zhu 等人，2025）相比，mHC 的核心思想是将残差映射约束在特定的流形上，从而在保持模型表达能力的同时增强跨层信号传播的稳定性。本小节简要介绍了标准 HC，并描述了我们如何为稳定训练设计 mHC。

Standard Hyper-Connections.

> **译**：标准超连接（Standard Hyper-Connections）。

The standard HC expands the width of the residual stream by a factor of nhcn_{\text{hc}}. Specifically, the shape of the residual stream is expanded from ℝd\mathbb{R}^{d} to ℝnhc×d\mathbb{R}^{n_{\text{hc}}\times d}, where dd is the hidden size of the actual layer input. Let Xl=[𝐱l,1;…;𝐱l,nhc]T∈ℝnhc×dX_{l}=[\mathbf{x}_{l,1};\ldots;\mathbf{x}_{l,n_{\text{hc}}}]^{T}\in\mathbb{R}^{n_{\text{hc}}\times d} be the residual state before the ll-th layer. HC introduces three linear mappings: an input mapping Al∈ℝ1×nhcA_{l}\in\mathbb{R}^{1\times n_{\text{hc}}}, a residual transformation Bl∈ℝnhc×nhcB_{l}\in\mathbb{R}^{n_{\text{hc}}\times n_{\text{hc}}}, and an output mapping Cl∈ℝnhc×1C_{l}\in\mathbb{R}^{n_{\text{hc}}\times 1}. The update of the residual state is then formulated as:

> **译**：标准 HC 将残差流的宽度扩大了 \(n_{\text{hc}}\) 倍。具体而言，残差流的形状从 \(\mathbb{R}^{d}\) 扩展为 \(\mathbb{R}^{n_{\text{hc}}\times d}\)，其中 \(d\) 是实际层输入的隐藏大小。设 \(X_l = [\mathbf{x}_{l,1}; \ldots; \mathbf{x}_{l,n_{\text{hc}}}]^T \in \mathbb{R}^{n_{\text{hc}}\times d}\) 为第 \(l\) 层之前的残差状态。HC 引入了三个线性映射：输入映射 \(A_l \in \mathbb{R}^{1\times n_{\text{hc}}}\)、残差变换 \(B_l \in \mathbb{R}^{n_{\text{hc}}\times n_{\text{hc}}}\) 以及输出映射 \(C_l \in \mathbb{R}^{n_{\text{hc}}\times 1}\)。随后，残差状态的更新公式化为：

 |  | Xl+1=Bl​Xl+Cl​ℱl​(Al​Xl),X_{l+1}=B_{l}X_{l}+C_{l}\mathcal{F}_{l}(A_{l}X_{l}), |  | (1)

where ℱl\mathcal{F}_{l} denotes the ll-th layer (e.g., an MoE layer), whose input and output shapes are both ℝd\mathbb{R}^{d}. Note that the actual layer input Al​Xl∈ℝdA_{l}X_{l}\in\mathbb{R}^{d} is also dd-dimensional, so the expanded residual width does not influence the design of the inner layers. HC decouples the residual width from the actual hidden size, offering a complementary scaling axis with minimal computational overhead, as nhcn_{\text{hc}} is typically much smaller than the hidden size dd. However, even though HC has demonstrated potential in improving model performance, we find that the training will frequently exhibit numerical instability when stacking multiple layers, which hinders the scaling of HC.

> **译**：其中 \(\mathcal{F}_{l}\) 表示第 \(l\) 层（例如 MoE 层），其输入和输出的维度均为 \(\mathbb{R}^{d}\)。需要注意的是，实际的层输入 \(A_{l}X_{l}\in\mathbb{R}^{d}\) 同样是 \(d\) 维的，因此扩展的残差宽度并不会影响内部层的设计。HC 将残差宽度与实际的隐藏层维度解耦，在引入极小计算开销的同时提供了一条互补的缩放轴，因为 \(n_{\text{hc}}\) 通常远小于隐藏层维度 \(d\)。然而，尽管 HC 在提升模型性能方面展现出了潜力，但我们发现当堆叠多层时，训练过程经常会出现数值不稳定性，这阻碍了 HC 的进一步扩展。

Manifold-Constrained Residual Mapping.

> **译**：流形约束残差映射。

The core innovation of mHC is to constrain the residual mapping matrix BlB_{l} to the manifold of doubly stochastic matrices (the Birkhoff polytope) ℳ\mathcal{M}, and thus enhance the stability of signal propagation across layers:

> **译**：mHC 的核心创新在于将残差映射矩阵 \(B_{l}\) 约束在双随机矩阵流形（伯克霍夫多面体，Birkhoff polytope）\(\mathcal{M}\) 上，从而增强跨层信号传播的稳定性：

 |  | Bl∈ℳ:-{M∈ℝn×n∣M𝟏n=𝟏n, 1nTM=𝟏nT,M⩾0}.B_{l}\in\mathcal{M}\coloneq\{M\in\mathbb{R}^{n\times n}\mid M\mathbf{1}_{n}=\mathbf{1}_{n},\;\mathbf{1}_{n}^{T}M=\mathbf{1}_{n}^{T},\;M\geqslant 0\}. |  | (2)

This constraint ensures that the spectral norm of the mapping matrix ‖Bl‖2\|B_{l}\|_{2} is bounded by 1, so the residual transformation is non-expansive, which increases the numerical stability during both the forward pass and backpropagation. Besides, the set ℳ\mathcal{M} is closed under multiplication, which guarantees stability in the scenarios of deep stacks of mHC. In addition, the input transformation AlA_{l} and output transformation ClC_{l} are also constrained to be non-negative and bounded via a Sigmoid function to avoid the risk of signal cancellation.

> **译**：这一约束确保了映射矩阵的谱范数 \(\|B_{l}\|_{2}\) 有界且不超过 1，从而使残差变换具有非膨胀性，进而增强了前向传播和反向传播过程中的数值稳定性。此外，集合 \(\mathcal{M}\) 在乘法运算下是封闭的，这保证了在 mHC 深层堆叠场景下的稳定性。不仅如此，输入变换 \(A_{l}\) 和输出变换 \(C_{l}\) 也通过 Sigmoid 函数约束为非负且有界的，以避免信号抵消的风险。

Dynamic Parameterization.

> **译**：动态参数化。

The parameters of three linear mappings are dynamically generated, which are decomposed into a dynamic (input-dependent) component and a static (input-independent) component. Given the input Xl∈ℝnhc×dX_{l}\in\mathbb{R}^{n_{\text{hc}}\times d}, it is first flattened and normalized: X^l=RMSNorm⁡(vec⁡(Xl))∈ℝ1×nhc​d\hat{X}_{l}=\operatorname{RMSNorm}(\operatorname{vec}(X_{l}))\in\mathbb{R}^{1\times n_{\text{hc}}d}. Then, we follow the conventional HC to generate the unconstrained raw parameters A~l∈ℝ1×nhc\tilde{A}_{l}\in\mathbb{R}^{1\times n_{\text{hc}}}, B~l∈ℝnhc×nhc\tilde{B}_{l}\in\mathbb{R}^{n_{\text{hc}}\times n_{\text{hc}}}, and C~l∈ℝnhc×1\tilde{C}_{l}\in\mathbb{R}^{n_{\text{hc}}\times 1}:

> **译**：三个线性映射的参数是动态生成的，它们被分解为动态（输入依赖）组件和静态（输入无关）组件。给定输入 \(X_{l}\in\mathbb{R}^{n_{\text{hc}}\times d}\)，首先对其进行展平和归一化：\(\hat{X}_{l}=\operatorname{RMSNorm}(\operatorname{vec}(X_{l}))\in\mathbb{R}^{1\times n_{\text{hc}}d}\)。然后，我们沿用传统的 HC 方式生成无约束的原始参数 \(\tilde{A}_{l}\in\mathbb{R}^{1\times n_{\text{hc}}}\)、\(\tilde{B}_{l}\in\mathbb{R}^{n_{\text{hc}}\times n_{\text{hc}}}\) 和 \(\tilde{C}_{l}\in\mathbb{R}^{n_{\text{hc}}\times 1}\)：

 |  | A~l\displaystyle\tilde{A}_{l} | =αlpre⋅(X^l​Wlpre)+Slpre,\displaystyle=\alpha_{l}^{\mathrm{pre}}\cdot(\hat{X}_{l}W^{\mathrm{pre}}_{l})+S_{l}^{\mathrm{pre}}, |  | (3)

 |  | B~l\displaystyle\tilde{B}_{l} | =αlres⋅Mat⁡(X^l​Wlres)+Slres,\displaystyle=\alpha_{l}^{\mathrm{res}}\cdot\operatorname{Mat}(\hat{X}_{l}W^{\mathrm{res}}_{l})+S_{l}^{\mathrm{res}}, |  | (4)

 |  | C~l\displaystyle\tilde{C}_{l} | =αlpost⋅(X^l​Wlpost)T+Slpost,\displaystyle=\alpha_{l}^{\mathrm{post}}\cdot(\hat{X}_{l}W^{\mathrm{post}}_{l})^{T}+S_{l}^{\mathrm{post}}, |  | (5)

where Wlpre,Wlpost∈ℝnhc​d×nhcW^{\mathrm{pre}}_{l},W^{\mathrm{post}}_{l}\in\mathbb{R}^{n_{\text{hc}}d\times n_{\text{hc}}} and Wlres∈ℝnhc​d×nhc2W^{\mathrm{res}}_{l}\in\mathbb{R}^{n_{\text{hc}}d\times n_{\text{hc}}^{2}} are learnable parameters for generating the dynamic components; Mat⁡(⋅)\operatorname{Mat}(\cdot) reshapes a vector of size 1×nhc21\times n_{\text{hc}}^{2} into a matrix of size nhc×nhcn_{\text{hc}}\times n_{\text{hc}}; Slpre∈ℝ1×nhcS_{l}^{\mathrm{pre}}\in\mathbb{R}^{1\times n_{\text{hc}}}, Slpost∈ℝnhc×1S_{l}^{\mathrm{post}}\in\mathbb{R}^{n_{\text{hc}}\times 1}, and Slres∈ℝnhc×nhcS_{l}^{\mathrm{res}}\in\mathbb{R}^{n_{\text{hc}}\times n_{\text{hc}}} are learnable static biases; and αlpre\alpha_{l}^{\mathrm{pre}}, αlres\alpha_{l}^{\mathrm{res}}, αlpost∈ℝ\alpha_{l}^{\mathrm{post}}\in\mathbb{R} are learnable gating factors initialized to small values.

> **译**：其中 \(W^{\mathrm{pre}}_{l}, W^{\mathrm{post}}_{l}\in\mathbb{R}^{n_{\text{hc}}d\times n_{\text{hc}}}\) 以及 \(W^{\mathrm{res}}_{l}\in\mathbb{R}^{n_{\text{hc}}d\times n_{\text{hc}}^{2}}\) 是用于生成动态组件的可学习参数；\(\operatorname{Mat}(\cdot)\) 将大小为 \(1\times n_{\text{hc}}^{2}\) 的向量重塑为大小为 \(n_{\text{hc}}\times n_{\text{hc}}\) 的矩阵；\(S_{l}^{\mathrm{pre}}\in\mathbb{R}^{1\times n_{\text{hc}}}\)、\(S_{l}^{\mathrm{post}}\in\mathbb{R}^{n_{\text{hc}}\times 1}\) 和 \(S_{l}^{\mathrm{res}}\in\mathbb{R}^{n_{\text{hc}}\times n_{\text{hc}}}\) 是可学习的静态偏置；\(\alpha_{l}^{\mathrm{pre}}\)、\(\alpha_{l}^{\mathrm{res}}\)、\(\alpha_{l}^{\mathrm{post}}\in\mathbb{R}\) 是初始化为较小值的可学习门控因子。

Applying Parameter Constraints.

> **译**：应用参数约束。

After obtaining the unconstrained raw parameters A~l,B~l,C~l\tilde{A}_{l},\tilde{B}_{l},\tilde{C}_{l}, we then apply constraints described earlier to them to enhance the numerical stability. To be specific, for the input and output mappings, we employ a Sigmoid function σ⁡(⋅)\sigma(\cdot) to ensure their non-negativity and boundedness:

> **译**：在获得无约束的原始参数 \(\tilde{A}_{l}, \tilde{B}_{l}, \tilde{C}_{l}\) 后，我们随后对其应用前面所述的约束以增强数值稳定性。具体而言，对于输入和输出映射，我们采用 Sigmoid 函数 \(\sigma(\cdot)\) 来确保其非负性与有界性：

 |  | Al\displaystyle A_{l} | =σ⁡(A~l),\displaystyle=\sigma(\tilde{A}_{l}), |  | (6)

 |  | Cl\displaystyle C_{l} | =2​σ​(C~l).\displaystyle=2\sigma(\tilde{C}_{l}). |  | (7)

As for the residual mapping B~l\tilde{B}_{l}, we project it onto the manifold of doubly stochastic matrices ℳ\mathcal{M}. This is achieved by the Sinkhorn-Knopp algorithm, which first applies an exponential function to B~l\tilde{B}_{l} to ensure positivity, getting M(0)=exp⁡(B~l)M^{(0)}=\exp(\tilde{B}_{l}), and then iteratively performs column and row normalization:

> **译**：至于残差映射 \(\tilde{B}_{l}\)，我们将其投影到双随机矩阵流形 \(\mathcal{M}\) 上。这通过 Sinkhorn-Knopp 算法实现：该算法首先对 \(\tilde{B}_{l}\) 应用指数函数以确保正性，得到 \(M^{(0)}=\exp(\tilde{B}_{l})\)，接着迭代执行列归一化和行归一化：

 |  | M(t)=𝒯r​(𝒯c​(M(t−1))),M^{(t)}=\mathcal{T}_{r}(\mathcal{T}_{c}(M^{(t-1)})), |  | (8)

where 𝒯r\mathcal{T}_{r} and 𝒯c\mathcal{T}_{c} denote row and column normalization, respectively. This iteration converges to a constrained doubly stochastic matrix Bl=M(tmax)B_{l}=M^{(t_{\text{max}})}. We choose tmax=20t_{\text{max}}=20 as a practical value.

> **译**：其中 \(\mathcal{T}_{r}\) 和 \(\mathcal{T}_{c}\) 分别表示行归一化和列归一化。该迭代收敛到一个受约束的双随机矩阵 \(B_{l}=M^{(t_{\text{max}})}\)。我们在实践中取 \(t_{\text{max}}=20\)。

### 2.3 Hybrid Attention with CSA and HCA

As the context length reaches extreme scales, the attention mechanism emerges as the dominant computational bottleneck in a model. For DeepSeek-V4, we design two efficient attention architectures — Compressed Sparse Attention (CSA) and Heavily Compressed Attention (HCA) — and employ their interleaved hybrid configuration, which substantially reduces the computational cost of attention in long-text scenarios. CSA integrates both compression and sparse attention strategies: it first compresses the Key-Value (KV) cache of every mm tokens into one entry, and then applies DeepSeek Sparse Attention (DSA) (DeepSeek-AI, 2025b) where each query token attends to only kk compressed KV entries. HCA aims for extreme compression by consolidating the KV cache of every m′m^{\prime} (≫m\gg m) tokens into a single entry. The hybrid architecture of CSA and HCA remarkably improves the long-context efficiency of DeepSeek-V4 series, making one-million-token context feasible in practice. This subsection describes the core techniques of our hybrid attention architecture, and we also provide an open-source implementation111https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro/tree/main/inference to specify more details unambiguously.

> **译**：随着上下文长度达到极端规模，注意力机制成为模型中主要的计算瓶颈。对于 DeepSeek-V4，我们设计了两种高效的注意力架构——压缩稀疏注意力（CSA）和重度压缩注意力（HCA），并采用它们交错的混合配置，这大幅降低了长文本场景下注意力的计算成本。CSA 综合了压缩和稀疏注意力策略：它首先将每 \(m\) 个 token 的键值（KV）缓存压缩为单个条目，然后应用 DeepSeek 稀疏注意力（DSA）（DeepSeek-AI, 2025b），其中每个查询 token 仅与 \(k\) 个压缩后的 KV 条目进行交互。HCA 则旨在实现极致压缩，将每 \(m^{\prime}\)（\(\gg m\)）个 token 的 KV 缓存合并为一个条目。CSA 与 HCA 的混合架构显著提升了 DeepSeek-V4 系列的长文本效率，使百万 token 的上下文在实践中成为可能。本小节描述了我们混合注意力架构的核心技术，同时我们也提供了一个开源实现（https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro/tree/main/inference）以明确更多细节。

Figure 3:  Core architectures of CSA. It compresses the number of KV entries to 1m\frac{1}{m} times, and then applies DeepSeek Sparse Attention for further acceleration. Additionally, a small set of sliding window KV entries is combined with the selected compressed KV entries to enhance local fine-grained dependencies.

> **译**：图 3：CSA 的核心架构。它将 KV 条目的数量压缩至 \(\frac{1}{m}\) 倍，然后应用 DeepSeek 稀疏注意力以做进一步加速。此外，一小部分滑动窗口 KV 条目与所选的压缩 KV 条目相结合，以增强局部细粒度依赖关系。

#### 2.3.1 Compressed Sparse Attention

The core architecture of CSA is illustrated in Figure 3, which first compresses the KV cache of each mm tokens into one entry, and then applies DeepSeek Sparse Attention for further acceleration.

> **译**：图 3 展示了 CSA 的核心架构，它首先将每个 \(m\) 个 token 的 KV 缓存压缩为一个条目，然后应用 DeepSeek 稀疏注意力以进行进一步加速。

Compressed Key-Value Entries.

> **译**：压缩的键值条目。

Let H∈ℝn×dH\in\mathbb{R}^{n\times d} be a sequence of input hidden states, where nn is the sequence length and dd is the hidden size. CSA first computes two series of KV entries Ca,Cb∈ℝn×cC^{a},C^{b}\in\mathbb{R}^{n\times c} and their corresponding compression weights Za,Zb∈ℝn×cZ^{a},Z^{b}\in\mathbb{R}^{n\times c}, where cc is the head dimension:

> **译**：设 \(H\in\mathbb{R}^{n\times d}\) 为输入隐藏状态序列，其中 \(n\) 为序列长度，\(d\) 为隐藏层维度。CSA 首先计算两个系列的 KV 条目 \(C^{a}, C^{b}\in\mathbb{R}^{n\times c}\) 及其对应的压缩权重 \(Z^{a}, Z^{b}\in\mathbb{R}^{n\times c}\)，其中 \(c\) 为头维度：

 |  | Ca\displaystyle C^{a} | =H⋅Wa​K​V,Cb=H⋅Wb​K​V,\displaystyle=H\cdot W^{aKV},\quad C^{b}=H\cdot W^{bKV}, |  | (9)

 |  | Za\displaystyle Z^{a} | =H⋅Wa​Z,Zb=H⋅Wb​Z,\displaystyle=H\cdot W^{aZ},\quad\penalty\ \penalty\ Z^{b}=H\cdot W^{bZ}, |  | (10)

where Wa​K​V,Wb​K​V,Wa​Z,Wb​Z∈ℝd×cW^{aKV},W^{bKV},W^{aZ},W^{bZ}\in\mathbb{R}^{d\times c} are trainable parameters. Next, each mm KV entries in CaC^{a} and CbC^{b} will be compressed into one entry according to their compression weights and learnable positional biases Ba,Bb∈ℝm×cB^{a},B^{b}\in\mathbb{R}^{m\times c}, producing CComp∈ℝnm×cC^{\text{Comp}}\in\mathbb{R}^{\frac{n}{m}\times c}. Each compressed entry CiComp∈ℝcC^{\text{Comp}}_{i}\in\mathbb{R}^{c} is computed by

> **译**：其中 \(W^{a\mathrm{KV}}, W^{b\mathrm{KV}}, W^{a\mathrm{Z}}, W^{b\mathrm{Z}}\in\mathbb{R}^{d\times c}\) 是可训练参数。接着，\(C^{a}\) 和 \(C^{b}\) 中的每 \(m\) 个 KV 条目将根据其压缩权重和可学习的位置偏置 \(B^{a}, B^{b}\in\mathbb{R}^{m\times c}\) 被压缩为一个条目，从而产出 \(C^{\text{Comp}}\in\mathbb{R}^{\frac{n}{m}\times c}\)。每个压缩条目 \(C^{\text{Comp}}_{i}\in\mathbb{R}^{c}\) 的计算方式如下：

 |  | [Sm​i:m⁡(i+1)−1a;Sm⁡(i−1):m​i−1b]\displaystyle[S^{a}_{mi:m(i+1)-1};S^{b}_{m(i-1):mi-1}] | =Softmaxrow([Zm​i:m⁡(i+1)−1a+Ba;Zm⁡(i−1):m​i−1b+Bb]),\displaystyle=\operatorname{Softmax}_{\text{row}}([Z^{a}_{mi:m(i+1)-1}+B^{a};Z^{b}_{m(i-1):mi-1}+B^{b}]), |  | (11)

 |  | CiComp\displaystyle C^{\text{Comp}}_{i} | =∑j=m​im⁡(i+1)−1Sja⊙Cja+∑j=m⁡(i−1)m​i−1Sjb⊙Cjb,\displaystyle=\sum_{j=mi}^{m(i+1)-1}S^{a}_{j}\odot C^{a}_{j}+\sum_{j=m(i-1)}^{mi-1}S^{b}_{j}\odot C^{b}_{j}, |  | (12)

where ⊙\odot denotes the Hadamard product; Softmaxrow⁡(⋅)\operatorname{Softmax}_{\text{row}}(\cdot) denotes the softmax operation along the row dimension, which performs normalization across the total of 2​m2m elements from both ZaZ^{a} and ZbZ^{b}. When i=0i=0, Zbm⁡(i−1):m​i−1Z^{b}_{m(i-1):mi-1} is padded with negative infinity and Cbm⁡(i−1):m​i−1C^{b}_{m(i-1):mi-1} is padded with zeros. Note that each CiCompC^{\text{Comp}}_{i} is derived from 2​m2m KV entries, but the indexes of CbC^{b} used for CiCompC^{\text{Comp}}_{i} and the indexes of CaC^{a} used for Ci−1CompC^{\text{Comp}}_{i-1} are overlapped. Therefore, CSA in fact compresses the sequence length to 1m\frac{1}{m} times.

> **译**：其中 \(\odot\) 表示阿达马乘积（Hadamard product）；\(\operatorname{Softmax}_{\text{row}}(\cdot)\) 表示沿行维度的 softmax 操作，它在来自 \(Z^{a}\) 和 \(Z^{b}\) 总共 \(2m\) 个元素上进行归一化。当 \(i=0\) 时，\(Z^{b}_{m(i-1):mi-1}\) 用负无穷填充，而 \(C^{b}_{m(i-1):mi-1}\) 用零填充。需要注意的是，每个 \(C^{\text{Comp}}_{i}\) 均源自 \(2m\) 个 KV 条目，但用于 \(C^{\text{Comp}}_{i}\) 的 \(C^{b}\) 索引与用于 \(C^{\text{Comp}}_{i-1}\) 的 \(C^{a}\) 索引存在重叠。因此，CSA 实际上将序列长度压缩了 \(\frac{1}{m}\) 倍。

Lightning Indexer for Sparse Selection.

> **译**：用于稀疏选择的闪电索引器（Lightning Indexer）。

After obtaining the compressed KV entries CCompC^{\text{Comp}}, CSA applies the DSA strategy to select top-k compressed KV entries for core attention. First, CSA performs the same compression operation used for CCompC^{\text{Comp}} to get compressed indexer keys KIComp∈ℝnm×cIK^{\text{IComp}}\in\mathbb{R}^{\frac{n}{m}\times c^{I}}, where cIc^{I} is the indexer head dimension. Then, for a query token tt, we produce the indexer queries {𝐪t,1I;𝐪t,2I;…;𝐪t,nhII}\{\mathbf{q}_{t,1}^{I};\mathbf{q}_{t,2}^{I};...;\mathbf{q}_{t,n_{h}^{I}}^{I}\} in a low-rank manner:

> **译**：在获得压缩的 KV 条目 \(C^{\text{Comp}}\) 后，CSA 应用 DSA 策略为核心注意力选择 top-k 个压缩的 KV 条目。首先，CSA 执行与 \(C^{\text{Comp}}\) 相同的压缩操作以得到压缩的索引器键 \(K^{\text{IComp}}\in\mathbb{R}^{\frac{n}{m}\times c^{I}}\)，其中 \(c^{I}\) 是索引器头维度。然后，对于查询标记 \(t\)，我们以低秩方式生成索引器查询 \(\{\mathbf{q}_{t,1}^{I};\mathbf{q}_{t,2}^{I};...;\mathbf{q}_{t,n_{h}^{I}}^{I}\}\)：

 |  | 𝐜tQ\displaystyle\mathbf{c}_{t}^{Q} | =𝐡t⋅WD​Q,\displaystyle=\mathbf{h}_{t}\cdot W^{DQ}, |  | (13)

 |  | [𝐪t,1I;𝐪t,2I;…;𝐪t,nhII]=𝐪tI\displaystyle[\mathbf{q}_{t,1}^{I};\mathbf{q}_{t,2}^{I};...;\mathbf{q}_{t,n_{h}^{I}}^{I}]=\mathbf{q}_{t}^{I} | =𝐜tQ⋅WI​U​Q,\displaystyle=\mathbf{c}_{t}^{Q}\cdot W^{IUQ}, |  | (14)

where 𝐡t∈ℝd\mathbf{h}_{t}\in\mathbb{R}^{d} is the input hidden state of the query token tt; 𝐜tQ∈ℝdc\mathbf{c}_{t}^{Q}\in\mathbb{R}^{d_{c}} is the compressed latent vector for queries; dcd_{c} denotes the query compression dimension; nhIn_{h}^{I} denotes the number of indexer query heads; WD​Q∈ℝd×dcW^{DQ}\in\mathbb{R}^{d\times d_{c}} and WI​U​Q∈ℝdc×cI​nhIW^{IUQ}\in\mathbb{R}^{d_{c}\times c^{I}n_{h}^{I}} are the down-projection and up-projection matrices for indexer queries, respectively. Next, the index score It,s∈ℝI_{t,s}\in\mathbb{R} between the query token tt and a preceding compressed block ss (ss < Floor⁡(tm)\operatorname{Floor}(\frac{t}{m})) is computed by

> **译**：其中 \(\mathbf{h}_{t}\in\mathbb{R}^{d}\) 是查询标记 \(t\) 的输入隐藏状态；\(\mathbf{c}_{t}^{Q}\in\mathbb{R}^{d_{c}}\) 是查询的压缩潜在向量；\(d_{c}\) 表示查询压缩维度；\(n_{h}^{I}\) 表示索引器查询头的数量；\(W^{DQ}\in\mathbb{R}^{d\times d_{c}}\) 和 \(W^{IUQ}\in\mathbb{R}^{d_{c}\times c^{I}n_{h}^{I}}\) 分别是索引器查询的降维矩阵和升维矩阵。接下来，查询标记 \(t\) 与前置压缩块 \(s\)（\(s < \operatorname{Floor}(\frac{t}{m})\)）之间的索引得分 \(I_{t,s}\in\mathbb{R}\) 计算如下：

 |  | [wt,1I;wt,2I;…;wt,nhII]=𝐰tI\displaystyle[w_{t,1}^{I};w_{t,2}^{I};...;w_{t,n_{h}^{I}}^{I}]=\mathbf{w}_{t}^{I} | =𝐡t⋅Ww,\displaystyle=\mathbf{h}_{t}\cdot W^{w}, |  | (15)

 |  | It,s\displaystyle I_{t,s} | =∑h=1nhIwt,hI⋅ReLU​(𝐪t,hI⋅KsIComp),\displaystyle=\sum_{h=1}^{n_{h}^{I}}w_{t,h}^{I}\cdot\text{ReLU}\left(\mathbf{q}^{I}_{t,h}\cdot K^{\text{IComp}}_{s}\right), |  | (16)

where Ww∈ℝd×nhIW^{w}\in\mathbb{R}^{d\times n_{h}^{I}} is a learnable matrix; wt,hI∈ℝw_{t,h}^{I}\in\mathbb{R} is the weight of the hh-th indexer head. For a query token tt, given its index scores It,:I_{t,:}, we employ a top-k selector to selectively retain a subset of compressed KV entries 𝒞tSprsComp\mathcal{C}^{\text{SprsComp}}_{t} for subsequent core attention:

> **译**：其中 \(W^{w}\in\mathbb{R}^{d\times n_{h}^{I}}\) 是一个可学习矩阵；\(w_{t,h}^{I}\in\mathbb{R}\) 是第 \(h\) 个索引器头的权重。对于查询标记 \(t\)，给定其索引得分 \(I_{t,:}\)，我们采用一个 top-k 选择器来选择性地保留一部分压缩的 KV 条目 \(\mathcal{C}^{\text{SprsComp}}_{t}\) 用于后续的核心注意力：

 |  | 𝒞tSprsComp={CsComp|It,s∈Top−k(It,:)}.\mathcal{C}^{\text{SprsComp}}_{t}=\left\{C^{\text{Comp}}_{s}\penalty\ \Big|\penalty\ I_{t,s}\in\operatorname{Top-k}(I_{t,:})\right\}. |  | (17)

Shared Key-Value MQA.

> **译**：共享键值 MQA。

After selecting the sparse KV entries, CSA then performs core attention in a Multi-Query Attention (MQA) (Shazeer, 2019) manner, where each compressed KV entry in 𝒞tSprsComp\mathcal{C}^{\text{SprsComp}}_{t} serves as both attention key and value. To be specific, for a query token tt, we first produce attention queries {𝐪t,1;𝐪t,2;…;𝐪t,nh}\{\mathbf{q}_{t,1};\mathbf{q}_{t,2};...;\mathbf{q}_{t,n_{h}}\} from the compressed latent vector 𝐜tQ\mathbf{c}_{t}^{Q}:

> **译**：在选择稀疏 KV 条目后，CSA 接着以多查询注意力（MQA）（Shazeer, 2019）的方式执行核心注意力，其中 \(\mathcal{C}^{\text{SprsComp}}_{t}\) 中的每个压缩 KV 条目同时充当注意力键和值。具体而言，对于查询标记 \(t\)，我们首先从压缩潜在向量 \(\mathbf{c}_{t}^{Q}\) 生成注意力查询 \(\{\mathbf{q}_{t,1};\mathbf{q}_{t,2};...;\mathbf{q}_{t,n_{h}}\}\)：

 |  | [𝐪t,1;𝐪t,2;…;𝐪t,nh]=𝐪t=𝐜tQ⋅WU​Q,[\mathbf{q}_{t,1};\mathbf{q}_{t,2};...;\mathbf{q}_{t,n_{h}}]=\mathbf{q}_{t}=\mathbf{c}_{t}^{Q}\cdot W^{UQ}, |  | (18)

where nhn_{h} denotes the number of query heads; WU​Q∈ℝdc×c​nhW^{UQ}\in\mathbb{R}^{d_{c}\times cn_{h}} is the up-projection matrices for queries. Note that the latent query vector 𝐜tQ\mathbf{c}_{t}^{Q} is shared with that used for the indexer queries. Next, we perform MQA on {𝐪t,i}\{\mathbf{q}_{t,i}\} and 𝒞tSprsComp\mathcal{C}^{\text{SprsComp}}_{t}:

> **译**：其中 \(n_{h}\) 表示查询头的数量；\(W^{UQ}\in\mathbb{R}^{d_{c}\times cn_{h}}\) 是用于查询的升维矩阵。注意，潜在查询向量 \(\mathbf{c}_{t}^{Q}\) 与用于索引器查询的向量是共享的。接下来，我们在 \(\{\mathbf{q}_{t,i}\}\) 和 \(\mathcal{C}^{\text{SprsComp}}_{t}\) 上执行 MQA：

 |  | 𝐨t,i=CoreAttn⁡(query=​𝐪t,i,key=​𝒞tSprsComp,value=​𝒞tSprsComp),\mathbf{o}_{t,i}=\operatorname{CoreAttn}\left(\texttt{query=}\mathbf{q}_{t,i},\texttt{key=}\mathcal{C}^{\text{SprsComp}}_{t},\texttt{value=}\mathcal{C}^{\text{SprsComp}}_{t}\right), |  | (19)

where 𝐨t,i∈ℝc\mathbf{o}_{t,i}\in\mathbb{R}^{c} is the core attention output of the ii-th head at the tt-th token; CoreAttn⁡(⋅)\operatorname{CoreAttn}(\cdot) denotes the core attention operation.

> **译**：其中 \(\mathbf{o}_{t,i}\in\mathbb{R}^{c}\) 是第 \(t\) 个标记处第 \(i\) 个头的核心注意力输出；\(\operatorname{CoreAttn}(\cdot)\) 表示核心注意力操作。

Grouped Output Projection.

> **译**：分组输出投影。

In the configuration of DeepSeek-V4, c​nhcn_{h} is quite large. Therefore, directly projecting the outputs of the core attention operation [𝐨t,1;𝐨t,2;…;𝐨t,nh]=𝐨t∈ℝc​nh[\mathbf{o}_{t,1};\mathbf{o}_{t,2};...;\mathbf{o}_{t,n_{h}}]=\mathbf{o}_{t}\in\mathbb{R}^{cn_{h}} to a dd-dimensional hidden state will impose a substantial computational burden. To mitigate this cost, we design a grouped output projection strategy. To be specific, we first split nhn_{h} outputs into gg groups, and then for each group of output 𝐨t,iG∈ℝc​nhg\mathbf{o}^{G}_{t,i}\in\mathbb{R}^{c\frac{n_{h}}{g}}, we project it to a dgd_{g}-dimensional intermediate output 𝐨t,iG′∈ℝdg\mathbf{o}^{G^{\prime}}_{t,i}\in\mathbb{R}^{d_{g}}, where dg<c​nhgd_{g}<c\frac{n_{h}}{g}. Finally, we project the intermediate output [𝐨t,1G′;𝐨t,2G′;…;𝐨t,gG′]∈ℝdg​g[\mathbf{o}^{G^{\prime}}_{t,1};\mathbf{o}^{G^{\prime}}_{t,2};...;\mathbf{o}^{G^{\prime}}_{t,g}]\in\mathbb{R}^{d_{g}g} to the final attention output 𝐨^t∈ℝd\mathbf{\hat{o}}_{t}\in\mathbb{R}^{d}.

> **译**：在 DeepSeek-V4 的配置中，\(cn_{h}\) 相当大。因此，直接将核心注意力操作的输出 \([\mathbf{o}_{t,1};\mathbf{o}_{t,2};...;\mathbf{o}_{t,n_{h}}]=\mathbf{o}_{t}\in\mathbb{R}^{cn_{h}}\) 投影到 \(d\) 维隐藏状态将带来巨大的计算负担。为了缓解这一开销，我们设计了一种分组输出投影策略。具体来说，我们首先将 \(n_{h}\) 个输出拆分为 \(g\) 个组，然后对于每一组输出 \(\mathbf{o}^{G}_{t,i}\in\mathbb{R}^{c\frac{n_{h}}{g}}\)，将其投影到 \(d_{g}\) 维中间输出 \(\mathbf{o}^{G^{\prime}}_{t,i}\in\mathbb{R}^{d_{g}}\)，其中 \(d_{g}<c\frac{n_{h}}{g}\)。最后，将中间输出 \([\mathbf{o}^{G^{\prime}}_{t,1};\mathbf{o}^{G^{\prime}}_{t,2};...;\mathbf{o}^{G^{\prime}}_{t,g}]\in\mathbb{R}^{d_{g}g}\) 投影到最终的注意力输出 \(\mathbf{\hat{o}}_{t}\in\mathbb{R}^{d}\)。

Figure 4:  Core architectures of HCA. It performs heavier compression, where the KV entries of m′m^{\prime} (≫m\gg m) tokens will be consolidated into one. Also, we additionally introduce a small set of sliding window KV entries to enhance local fine-grained dependencies.

> **译**：图 4：HCA 的核心架构。它执行更重的压缩，其中 \(m^{\prime}\)（\(\gg m\)）个标记的 KV 条目将被合并为一个。此外，我们额外引入了一小部分滑动窗口 KV 条目以增强局部细粒度依赖关系。

#### 2.3.2 Heavily Compressed Attention

The core architecture of HCA is illustrated in Figure 4, which compresses the KV cache in a heavier manner, but does not employ sparse attention.

> **译**：HCA 的核心架构如图 4 所示，它以更重的方式压缩 KV 缓存，但不采用稀疏注意力。

Compressed Key-Value Entries.

> **译**：压缩的键值条目。

By and large, the compression strategy of HCA is similar to that of CSA, but employs a larger compression rate m′m^{\prime} (≫m\gg m) and does not perform overlapped compression. Let H∈ℝn×dH\in\mathbb{R}^{n\times d} be a sequence of input hidden states, HCA first computes the original KV entries C∈ℝn×cC\in\mathbb{R}^{n\times c} and their corresponding compression weights Z∈ℝn×cZ\in\mathbb{R}^{n\times c}:

> **译**：总的来说，HCA 的压缩策略与 CSA 相似，但采用了更大的压缩率 \(m^{\prime}\)（\(\gg m\)）且不执行重叠压缩。设 \(H\in\mathbb{R}^{n\times d}\) 为输入隐藏状态序列，HCA 首先计算原始 KV 条目 \(C\in\mathbb{R}^{n\times c}\) 及其对应的压缩权重 \(Z\in\mathbb{R}^{n\times c}\)：

 |  | C\displaystyle C | =H⋅WK​V,\displaystyle=H\cdot W^{KV}, |  | (20)

 |  | Z\displaystyle Z | =H⋅WZ,\displaystyle=H\cdot W^{Z}, |  | (21)

where WK​V,WZ∈ℝd×cW^{KV},W^{Z}\in\mathbb{R}^{d\times c} are trainable parameters. Next, each m′m^{\prime} KV entries in CC will be compressed into one according to the compression weights and learnable positional biases B∈ℝm′×cB\in\mathbb{R}^{m^{\prime}\times c}, producing CComp∈ℝnm′×cC^{\text{Comp}}\in\mathbb{R}^{\frac{n}{m^{\prime}}\times c}. Each compressed entry CiComp∈ℝcC^{\text{Comp}}_{i}\in\mathbb{R}^{c} is computed by

> **译**：其中 \(W^{KV},W^{Z}\in\mathbb{R}^{d\times c}\) 是可训练参数。接下来，根据压缩权重和可学习的位置偏置 \(B\in\mathbb{R}^{m^{\prime}\times c}\)，\(C\) 中的每 \(m^{\prime}\) 个 KV 条目将被压缩为一个，从而产生 \(C^{\text{Comp}}\in\mathbb{R}^{\frac{n}{m^{\prime}}\times c}\)。每个压缩条目 \(C^{\text{Comp}}_{i}\in\mathbb{R}^{c}\) 的计算方式如下：

 |  | Sm′​i:m′​(i+1)−1\displaystyle S_{m^{\prime}i:m^{\prime}(i+1)-1} | =Softmaxrow(Zm′​i:m′​(i+1)−1+B),\displaystyle=\operatorname{Softmax}_{\text{row}}(Z_{m^{\prime}i:m^{\prime}(i+1)-1}+B), |  | (22)

 |  | CiComp\displaystyle C^{\text{Comp}}_{i} | =∑j=m′​im′​(i+1)−1Sj⊙Cj.\displaystyle=\sum_{j=m^{\prime}i}^{m^{\prime}(i+1)-1}S_{j}\odot C_{j}. |  | (23)

Through this compression operation, HCA compresses the sequence length to 1m′\frac{1}{m^{\prime}} times.

> **译**：通过此压缩操作，HCA 将序列长度压缩至原来的 \(\frac{1}{m^{\prime}}\)。

Shared Key-Value MQA and Grouped Output Projection.

> **译**：共享键值 MQA 与分组输出投影。

HCA also employs the shared KV MQA and grouped output projection strategies as CSA does. After the KV compression, for a query token tt, HCA first produces attention queries {𝐪t,1;𝐪t,2;…;𝐪t,nh}\{\mathbf{q}_{t,1};\mathbf{q}_{t,2};...;\mathbf{q}_{t,n_{h}}\} in a low-rank manner:

> **译**：HCA 同样采用了与 CSA 相同的共享 KV MQA 和分组输出投影策略。在 KV 压缩之后，对于查询标记 \(t\)，HCA 首先以低RANK（低秩）方式生成注意力查询 \(\{\mathbf{q}_{t,1};\mathbf{q}_{t,2};...;\mathbf{q}_{t,n_{h}}\}\)：

 |  | 𝐜tQ\displaystyle\mathbf{c}_{t}^{Q} | =𝐡t⋅WD​Q,\displaystyle=\mathbf{h}_{t}\cdot W^{DQ}, |  | (24)

 |  | [𝐪t,1;𝐪t,2;…;𝐪t,nh]=𝐪t\displaystyle[\mathbf{q}_{t,1};\mathbf{q}_{t,2};...;\mathbf{q}_{t,n_{h}}]=\mathbf{q}_{t} | =𝐜tQ⋅WU​Q,\displaystyle=\mathbf{c}_{t}^{Q}\cdot W^{UQ}, |  | (25)

where 𝐡t∈ℝd\mathbf{h}_{t}\in\mathbb{R}^{d} is the input hidden state of the query token tt; nhn_{h} denotes the number of query heads; WD​Q∈ℝd×dcW^{DQ}\in\mathbb{R}^{d\times d_{c}} and WU​Q∈ℝdc×c​nhW^{UQ}\in\mathbb{R}^{d_{c}\times cn_{h}} are the down-projection and up-projection matrices for queries, respectively. Next, we perform MQA on {𝐪t,i}\{\mathbf{q}_{t,i}\} and CCompC^{\text{Comp}}:

> **译**：其中 \(\mathbf{h}_{t}\in\mathbb{R}^{d}\) 是查询标记 \(t\) 的输入隐藏状态；\(n_{h}\) 表示查询头的数量；\(W^{DQ}\in\mathbb{R}^{d\times d_{c}}\) 和 \(W^{UQ}\in\mathbb{R}^{d_{c}\times cn_{h}}\) 分别是用于查询的降维矩阵和升维矩阵。接下来，我们在 \(\{\mathbf{q}_{t,i}\}\) 和 \(C^{\text{Comp}}\) 上执行 MQA：

 |  | 𝐨t,i=CoreAttn⁡(query=​𝐪t,i,key=​CComp,value=​CComp),\mathbf{o}_{t,i}=\operatorname{CoreAttn}\left(\texttt{query=}\mathbf{q}_{t,i},\texttt{key=}C^{\text{Comp}},\texttt{value=}C^{\text{Comp}}\right), |  | (26)

where 𝐨t,i∈ℝc\mathbf{o}_{t,i}\in\mathbb{R}^{c} is the core attention output of the ii-th head at the tt-th token. Next, as CSA does, HCA splits nhn_{h} outputs into gg groups, and for each group of output 𝐨t,iG∈ℝc​nhg\mathbf{o}^{G}_{t,i}\in\mathbb{R}^{c\frac{n_{h}}{g}}, HCA projects it to a dgd_{g}-dimensional intermediate output 𝐨t,iG′∈ℝdg\mathbf{o}^{G^{\prime}}_{t,i}\in\mathbb{R}^{d_{g}}, where dg<c​nhgd_{g}<c\frac{n_{h}}{g}. Finally, HCA projects the intermediate output [𝐨t,1G′;𝐨t,2G′;…;𝐨t,gG′]∈ℝdg​g[\mathbf{o}^{G^{\prime}}_{t,1};\mathbf{o}^{G^{\prime}}_{t,2};...;\mathbf{o}^{G^{\prime}}_{t,g}]\in\mathbb{R}^{d_{g}g} to the final attention output 𝐨^t∈ℝd\mathbf{\hat{o}}_{t}\in\mathbb{R}^{d}.

> **译**：其中 \(\mathbf{o}_{t,i}\in\mathbb{R}^{c}\) 是第 \(t\) 个标记处第 \(i\) 个头的核心注意力输出。接下来，与 CSA 类似，HCA 将 \(n_{h}\) 个输出拆分为 \(g\) 个组，对于每一组输出 \(\mathbf{o}^{G}_{t,i}\in\mathbb{R}^{c\frac{n_{h}}{g}}\)，HCA 将其投影到 \(d_{g}\) 维中间输出 \(\mathbf{o}^{G^{\prime}}_{t,i}\in\mathbb{R}^{d_{g}}\)，其中 \(d_{g}<c\frac{n_{h}}{g}\)。最后，HCA 将中间输出 \([\mathbf{o}^{G^{\prime}}_{t,1};\mathbf{o}^{G^{\prime}}_{t,2};...;\mathbf{o}^{G^{\prime}}_{t,g}]\in\mathbb{R}^{d_{g}g}\) 投影到最终的注意力输出 \(\mathbf{\hat{o}}_{t}\in\mathbb{R}^{d}\)。

#### 2.3.3 Other Details

In addition to the core architectures of CSA and HCA described above, our hybrid attention incorporates several other techniques. For writing clarity, we omit these additional techniques from the above introduction and will briefly describe them in this subsection. Also, this subsection focuses only on the core ideas of them and may omit some tiny details for simplicity. We encourage the readers to refer to our open-source implementation for unambiguous details.

> **译**：除了上述描述的 CSA 和 HCA 核心架构外，我们的混合注意力还结合了其他几种技术。为了行文清晰，我们在上面的介绍中省略了这些附加技术，并将在本小节中简要描述它们。同时，本小节仅关注它们的核心思想，为了简便起见可能会省略一些微小的细节。我们鼓励读者参考我们的开源实现以获取无歧义的细节。

Query and Key-Value Entry Normalization.

> **译**：查询与键值条目归一化。

For both CSA and HCA, we perform an additional RMSNorm operation on each head of the queries and the only head of the compressed KV entries, just before the core attention operation. This normalization avoids exploding attention logits and may improve training stability.

> **译**：对于 CSA 和 HCA，我们在核心注意力操作之前，对查询的每个头和压缩 KV 条目的唯一头额外执行了一次 RMSNorm 操作。这种归一化避免了注意力 logits 爆炸，并可能提高训练稳定性。

Partial Rotary Positional Embedding.

> **译**：局部旋转位置嵌入。

For both CSA and HCA, we partially employ the Rotary Positional Embedding (RoPE) (Su et al., 2024) to the attention queries, KV entries, and the core attention outputs. To be specific, for each query vector and KV entry vector used in CSA and HCA, we apply RoPE to its last 64 dimensions. Since the KV entries serve as both attention keys and values, the naive core attention outputs {𝐨t,i}\{\mathbf{o}_{t,i}\} will carry absolute position embeddings, derived from the weighted sum of KV entries. As a countermeasure, we also apply RoPE with position −i-i on the last 64 dimensions of each 𝐨t,i\mathbf{o}_{t,i}. In this way, the output of the core attention will also carry relative position embeddings — the contribution of each KV entry to the core attention outputs will also be related to the distance between the query and the KV entry.

> **译**：对于 CSA 和 HCA，我们在注意力查询、KV 条目以及核心注意力输出上部分采用了旋转位置编码（RoPE）（Su 等人，2024 年）。具体而言，对于 CSA 和 HCA 中使用的每个查询向量和 KV 条目向量，我们在其最后 64 个维度上应用 RoPE。由于 KV 条目既作为注意力键又作为注意力值，朴素的核心注意力输出 \(\mathbf{o}_{t,i}\) 将带有由 KV 条目加权求和导出的绝对位置编码。作为应对措施，我们还在每个 \(\mathbf{o}_{t,i}\) 的最后 64 个维度上应用位置为 \(-i\) 的 RoPE。通过这种方式，核心注意力输出也将带有相对位置编码——每个 KV 条目对核心注意力输出的贡献也与查询和 KV 条目之间的距离相关。

Additional Branch of Sliding Window Attention.

> **译**：滑动窗口注意力的额外分支。

In order to strictly preserve causality in CSA and HCA, each query attends to only preceding compressed KV blocks. Consequently, a query cannot access information from other tokens within its own compressed block. Meanwhile, recent tokens usually possess greater relevance to the query token in language modeling. For these reasons, we introduce a supplementary attention branch to both CSA and HCA in a sliding window manner, for better modeling of local dependencies. To be specific, for each query token, we additionally produce nwinn_{\text{win}} uncompressed KV entries corresponding to the recent nwinn_{\text{win}} tokens. In the core attention of CSA and HCA, these KV entries in the sliding window will be used along with the compressed KV entries.

> **译**：为了在 CSA 和 HCA 中严格保持因果性，每个查询仅关注其前面的压缩 KV 块。因此，查询无法访问其自身压缩块内其他标记的信息。同时，在语言建模中，最近的标记通常对查询标记具有更大的相关性。出于这些原因，我们在 CSA 和 HCA 中以滑动窗口的方式引入了补充注意力分支，以更好地对局部依赖关系进行建模。具体而言，对于每个查询标记，我们额外生成对应于最近 \(n_{\text{win}}\) 个标记的 \(n_{\text{win}}\) 个未压缩 KV 条目。在 CSA 和 HCA 的核心注意力中，滑动窗口中的这些 KV 条目将与压缩 KV 条目一起使用。

Attention Sink.

> **译**：注意力收纳（Attention Sink）。

In the core attention of CSA and HCA, we employ the trick of attention sink (Xiao et al., 2024; OpenAI, 2025). To be specific, we set a series of learnable sink logits {z1′,z2′,…,znh′}\{z^{\prime}_{1},z^{\prime}_{2},...,z^{\prime}_{n_{h}}\}. For the hh-th attention head, Exp⁡(zh′)\operatorname{Exp}(z^{\prime}_{h}) will be added to the denominator of the attention score:

> **译**：在 CSA 和 HCA 的核心注意力中，我们采用了注意力收纳技巧（Xiao 等人，2024 年；OpenAI，2025 年）。具体而言，我们设置了一系列可学习的收纳对数几率（logits）\(\{z'_{1}, z'_{2}, ..., z'_{n_{h}}\}\)。对于第 \(h\) 个注意力头，\(\operatorname{Exp}(z'_{h})\) 将被加到注意力得分的分母中：

 |  | sh,i,j=Exp⁡(zh,i,j)∑kExp⁡(zh,i,k)+Exp⁡(zh′),s_{h,i,j}=\frac{\operatorname{Exp}(z_{h,i,j})}{\sum_{k}\operatorname{Exp}(z_{h,i,k})+\operatorname{Exp}(z^{\prime}_{h})}, |  | (27)

where sh,i,j,zh,i,j∈ℝs_{h,i,j},z_{h,i,j}\in\mathbb{R} denote the attention score and attention logit of the hh-th attention head between the ii-th query token and the jj-th preceding token or compressed block. This technique allows each query head to adjust its total attention scores to be not equal to 1, and even to be near 0.

> **译**：其中 \(s_{h,i,j}, z_{h,i,j}\in\mathbb{R}\) 分别表示第 \(h\) 个注意力头在第 \(i\) 个查询标记与第 \(j\) 个前置标记或压缩块之间的注意力得分和注意力对数几率。该技术允许每个查询头将其总注意力得分调整为不等于 1，甚至接近于 0。

#### 2.3.4 Efficiency Discussion

Due to the employment of hybrid CSA and HCA, together with low-precision computation and storage, the attention module of DeepSeek-V4 series achieves remarkable efficiency in both attention FLOPs and KV cache size, especially in long-context scenarios. First, we adopt a mixed storage format for KV entries: BF16 precision is used for the rotary positional embedding (RoPE) dimensions, while FP8 precision is applied to the remaining dimensions. This hybrid representation reduces the KV cache size by nearly half compared with pure BF16 storage. Second, attention computation within the lightning indexer is performed in FP4 precision, which accelerates the attention operation under extremely long contexts. Third, relative to DeepSeek-V3.2, a smaller attention top-k is chosen in DeepSeek-V4 series, thereby improving model efficiency on short- and medium-length texts. Finally, and most importantly, compressed attention and hybrid attention techniques substantially reduce both the KV cache size and the computational FLOPs.

> **译**：由于采用了混合 CSA 和 HCA，加之低精度计算和存储，DeepSeek-V4 系列的注意力模块在注意力 FLOPs 和 KV 缓存大小方面都实现了显著的效率提升，尤其是在长上下文场景中。首先，我们为 KV 条目采用混合存储格式：旋转位置编码（RoPE）维度采用 BF16 精度，其余维度应用 FP8 精度。与纯 BF16 存储相比，这种混合表示将 KV 缓存大小减少了近一半。其次，闪电索引器（lightning indexer）内的注意力计算采用 FP4 精度执行，这在极端长上下文中加速了注意力操作。第三，相对于 DeepSeek-V3.2，DeepSeek-V4 系列选择了更小的注意力 top-k，从而提高了模型在短文本和中等长度文本上的效率。最后，也是最重要的一点，压缩注意力和混合注意力技术大幅减少了 KV 缓存大小和计算 FLOPs。

Taking BF16 GQA8 (Ainslie et al., 2023) with a head dimension of 128 as the baseline — one of the common configurations of LLM attention — the KV cache size of DeepSeek-V4 series can be dramatically reduced to approximately 2%2\% times of that baseline in the 1M-context setting. Moreover, even when compared with DeepSeek-V3.2 (DeepSeek-AI, 2025b) — already an efficient baseline — DeepSeek-V4 series still exhibits substantial advantages in efficiency. A comparison of their inference FLOPs and KV cache size is provided in the right part of Figure 1.

> **译**：以头维度为 128 的 BF16 GQA8（Ainslie 等人，2023 年）作为基准（LLM 注意力的常见配置之一）——在 1M 上下文设置下，DeepSeek-V4 系列的 KV 缓存大小可显式大幅降至该基准的约 \(2\%\)。此外，即使与本已是高效基准的 DeepSeek-V3.2（DeepSeek-AI，2025b）相比，DeepSeek-V4 系列仍然展现出巨大的效率优势。图 1 右侧展示了它们的推理 FLOPs 和 KV 缓存大小的对比。

Algorithm 1 Muon Optimizer for DeepSeek-V41: Learning rate η\eta, momentum μ\mu, weight decay λ\lambda, update rescaling factor γ\gamma2:for each training step ttdo3:for each logically independent weight W∈ℝn×mW\in\mathbb{R}^{n\times m}do4:Gt=∇Wℒt​(Wt−1)G_{t}=\nabla_{W}\mathcal{L}_{t}(W_{t-1})⊳\triangleright Compute gradients 5:Mt=μ​Mt−1+GtM_{t}=\mu M_{t-1}+G_{t}⊳\triangleright Accumulate momentum buffer 6:Ot′=HybridNewtonSchulz⁡(μ​Mt+Gt)O^{\prime}_{t}=\operatorname{HybridNewtonSchulz}(\mu M_{t}+G_{t})⊳\triangleright Nesterov trick and hybrid Newton-Schulz 7:Ot=Ot′⋅max⁡(n,m)⋅γO_{t}=O^{\prime}_{t}\cdot\sqrt{\max(n,m)}\cdot\gamma⊳\triangleright Rescale the update RMS 8:Wt=Wt−1⋅(1−η​λ)−η​OtW_{t}=W_{t-1}\cdot\left(1-\eta\lambda\right)-\eta O_{t}⊳\triangleright Perform weight decay and update 9:endfor10:endfor

> **译**：算法 1 DeepSeek-V4 的 Muon 优化器 1：学习率 \(\eta\)，动量 \(\mu\)，权重衰减 \(\lambda\)，更新重标定因子 \(\gamma\) 2：对于每个训练步骤 \(t\) 3：对于每个逻辑独立的权重 \(W\in\mathbb{R}^{n\times m}\) 4：\(G_{t}=\nabla_{W}\mathcal{L}_{t}(W_{t-1})\ \triangleright\) 计算梯度 5：\(M_{t}=\mu M_{t-1}+G_{t}\ \triangleright\) 累积动量缓冲区 6：\(O'_{t}=\operatorname{HybridNewtonSchulz}(\mu M_{t}+G_{t})\ \triangleright\) Nesterov 技巧与混合牛顿-舒尔茨迭代 7：\(O_{t}=O'_{t}\cdot\sqrt{\max(n,m)}\cdot\gamma\ \triangleright\) 重标定更新的 RMS 8：\(W_{t}=W_{t-1}\cdot(1-\eta\lambda)-\eta O_{t}\ \triangleright\) 执行权重衰减和更新 9：结束循环 10：结束循环

### 2.4 Muon Optimizer

We employ the Muon (Jordan et al., 2024; Liu et al., 2025) optimizer for the majority of modules in DeepSeek-V4 series due to its faster convergence and improved training stability. The full algorithm of our Muon optimization is summarized in Algorithm 1.

> **译**：由于其更快的收敛速度和更高的训练稳定性，我们在 DeepSeek-V4 系列的大多数模块中采用了 Muon（Jordan 等人，2024 年；Liu 等人，2025 年）优化器。算法 1 总结了我们 Muon 优化的完整算法。

Basic Configurations.

> **译**：基础配置。

We maintain the AdamW (Loshchilov and Hutter, 2017) optimizer for the embedding module, the prediction head module, the static biases and gating factors of mHC modules, and the weights of all RMSNorm modules. All other modules are updated with Muon. Following Liu et al. (2025), we also apply weight decay to Muon parameters, use the Nesterov (Nesterov, 1983; Jordan et al., 2024) trick, and rescale the Root Mean Square (RMS) of the update matrix for reutilization of our AdamW hyper-parameters. Different from them, we use hybrid Newton-Schulz iterations for orthogonalization.

> **译**：我们对嵌入模块、预测头模块、mHC 模块的静态偏置和门控因子以及所有 RMSNorm 模块的权重，保持使用 AdamW（Loshchilov 和 Hutter，2017 年）优化器。所有其他模块均使用 Muon 进行更新。遵循 Liu 等人（2025 年）的做法，我们还将权重衰减应用于 Muon 参数，使用 Nesterov（Nesterov，1983 年；Jordan 等人，2024 年）技巧，并对更新矩阵的均方根（RMS）进行重标定，以复用我们的 AdamW 超参数。与他们不同的是，我们使用混合牛顿-舒尔茨迭代来进行正交化。

Hybrid Newton-Schulz Iterations.

> **译**：混合牛顿-舒尔茨迭代。

For a given matrix MM, let its Singular Value Decomposition (SVD) be M=U​Σ​VTM=U\Sigma V^{T}. The Newton-Schulz iterations aim to approximately orthogonalize MM to be U​VTUV^{T}. Usually, MM will be first normalized as M0=M/‖M‖FM_{0}=M/||M||_{F} to ensure its maximum singular value does not exceed 1. Then, each Newton-Schulz iteration performs the following operation:

> **译**：对于给定矩阵 \(M\)，设其奇异值分解（SVD）为 \(M=U\Sigma V^{T}\)。牛顿-舒尔茨迭代旨在将 \(M\) 近似正交化为 \(U V^{T}\)。通常，\(M\) 首先会被归一化为 \(M_{0}=M/\|M\|_{F}\)，以确保其最大奇异值不超过 1。随后，每次牛顿-舒尔茨迭代执行以下操作：

 |  | Mk=a​Mk−1+b⁡(Mk−1​Mk−1T)​Mk−1+c​(Mk−1​Mk−1T)2​Mk−1.M_{k}=aM_{k-1}+b(M_{k-1}M_{k-1}^{T})M_{k-1}+c(M_{k-1}M_{k-1}^{T})^{2}M_{k-1}. |  | (28)

Our hybrid Newton-Schulz performs 10 iterations over two distinct stages. During the first 8 steps, we use coefficients (a,b,c)=(3.4445,−4.7750,2.0315)(a,b,c)=(3.4445,-4.7750,2.0315) to drive rapid convergence, bringing the singular values close to 1. In the final 2 steps, we switch to coefficients (a,b,c)=(2,−1.5,0.5)(a,b,c)=(2,-1.5,0.5), which stabilize the singular values precisely at 1.

> **译**：我们的混合牛顿-舒尔茨在两个不同的阶段执行 10 次迭代。在前 8 个步骤中，我们使用系数 \((a,b,c)=(3.4445,-4.7750,2.0315)\) 来推动快速收敛，使奇异值接近 1。在最后 2 个步骤中，我们切换到系数 \((a,b,c)=(2,-1.5,0.5)\)，将奇异值精确稳定在 1。

Avoiding Exploding Attention Logits.

> **译**：避免注意力对数几率爆炸。

The attention architecture of DeepSeek-V4 series allows us to directly apply RMSNorm on the attention queries and KV entries, which effectively prevents attention logits from exploding. Consequently, we do not employ the QK-Clip technique (Liu et al., 2025) in our Muon optimizer.

> **译**：DeepSeek-V4 系列的注意力架构允许我们在注意力查询和 KV 条目上直接应用 RMSNorm，从而有效防止注意力对数几率爆炸。因此，我们在 Muon 优化器中没有采用 QK-Clip 技术（Liu 等人，2025 年）。

## 3 General Infrastructures

### 3.1 Fine-Grained Communication-Computation Overlap in Expert Parallelism

Mixture-of-Experts (MoE) can be accelerated via Expert Parallelism (EP). However, EP requires complex inter-node communication and imposes substantial demands on interconnect bandwidth and latency. To alleviate the communication bottleneck in EP and achieve higher end-to-end performance under lower interconnection bandwidth requirements, we propose a fine-grained EP scheme that fuses communication and computation into a single pipelined kernel for communication-computation overlapping.

> **译**：混合专家模型（MoE）可以通过专家并行（EP）进行加速。然而，EP 需要复杂的节点间通信，并对互连带宽和延迟提出了很高要求。为了缓解 EP 中的通信瓶颈，并在较低的互连带宽要求下实现更高的端到端性能，我们提出了一种细粒度 EP 方案，将通信和计算融合到单一的流水线内核中，以实现通信与计算的重叠。

Communication Latency Can Be Hidden.

> **译**：通信延迟可以被隐藏。

The key insight of our EP scheme is that the communication latency can be effectively hidden beneath computation in MoE layers. As shown in Figure 5, in DeepSeek-V4 series, each MoE layer can be decomposed mainly into four stages: two communication-bound stages, Dispatch and Combine, and two computation-bound stages, Linear-1 and Linear-2. Our profiling reveals that within a single MoE layer, the total time of communication is less than that of the computation. Therefore, after fusing communication and computation into a unified pipeline, computation remains the dominant bottleneck, implying that the system can tolerate lower interconnect bandwidth without degrading end-to-end performance.

> **译**：我们 EP 方案的核心洞察在于，在 MoE 层中，通信延迟可以被计算过程有效地掩盖。如图 5 所示，在 DeepSeek-V4 系列中，每个 MoE 层主要可分解为四个阶段：两个受通信限制的阶段（分发 Dispatch 和合并 Combine），以及两个受计算限制的阶段（Linear-1 和 Linear-2）。我们的性能剖析（Profiling）表明，在单个 MoE 层内，通信的总时间小于计算时间。因此，在将通信与计算融合为一个统一的流水线后，计算仍然是主要的瓶颈，这意味着系统在不降低端到端性能的前提下，可以容忍更低的互连带宽。

Figure 5:  Illustration of our EP scheme with related works. Comet (Zhang et al., 2025b) overlaps Dispatch with Linear-1, and Linear-2 with Combine, separately. Our EP scheme achieves a finer-grained overlapping by splitting and scheduling experts into waves. The theoretical speedup is evaluated in the configuration of the DeepSeek-V4-Flash architecture. Fine-Grained EP Scheme.

> **译**：图 5：我们的 EP 方案与相关工作的对比示意图。Comet（Zhang 等人，2025b）分别将分发与 Linear-1 重叠，以及将 Linear-2 与合并进行重叠。我们的 EP 方案通过将专家拆分并调度到各个波次（waves）中，实现了更细粒度的重叠。理论加速比是在 DeepSeek-V4-Flash 架构配置下评估的。细粒度 EP 方案。

To further lower the interconnect bandwidth requirement and amplify the benefits of overlapping, we introduce a finer-grained expert partitioning scheme. Inspired by many related works (Aimuyo et al., 2025; Zhang et al., 2025b), we split and schedule the experts into waves. Each wave consists of a small portion of experts. As soon as all experts within the wave have completed their communication, computation can commence immediately without waiting for other experts. In steady state, computation of current wave, token transfer for the next wave, and result sending of completed experts all proceed concurrently, as demonstrated in Figure 5. This forms a fine-grained pipeline among experts, keeping both computation and communication continuous throughout the wave. The wave-based scheduling speeds up the performance on extreme cases such as Reinforcement Learning (RL) rollout, which usually encounters long-tail small batches.

> **译**：为了进一步降低互连带宽需求并放大重叠带来的收益，我们引入了一种更细粒度的专家分区方案。受许多相关工作（Aimuyo 等人，2025；Zhang 等人，2025b）的启发，我们将专家拆分并调度到不同的波次中。每个波次包含一小部分专家。一旦某个波次中的所有专家完成通信，计算就可以立即开始，而无需等待其他专家。在稳态下，当前波次的计算、下一波次的Token传输以及已完成专家的结果发送都是同时进行的，如图 5 所示。这在专家之间形成了细粒度的流水线，使整个波次过程中的计算和通信保持持续进行。基于波次的调度加速了诸如强化学习（RL）Rollout 等极端情况下的性能，这类场景通常会遇到长尾的小批量（small batches）请求。

Performance and Open-Sourced Mega-Kernel.

> **译**：性能与开源 Mega-Kernel。

We validated the fine-grained EP scheme on both NVIDIA GPUs and HUAWEI Ascend NPUs platforms. Compared against strong non-fused baselines, it achieves 1.50∼1.73×1.50\sim 1.73\times speedup for general inference workloads, and up to 1.96×1.96\times for latency-sensitive scenarios such as RL rollouts and high-speed agent serving. We have open-sourced the CUDA-based mega-kernel implementation named MegaMoE222https://github.com/deepseek-ai/DeepGEMM/pull/304 as a component of DeepGEMM.

> **译**：我们在 NVIDIA GPU 和华为昇腾 NPU 平台上对细粒度 EP 方案进行了验证。与强大的非融合基线相比，它在通用推理工作负载上实现了 \(1.50\sim 1.73\times\) 的加速，在强化学习 Rollout 和高速 Agent 服务等对延迟敏感的场景下加速比高达 \(1.96\times\）。我们已经开源了基于 CUDA 的 Mega-Kernel 实现，名为 MegaMoE（https://github.com/deepseek-ai/DeepGEMM/pull/304），作为 DeepGEMM 的一个组件。

Observations and Proposals.

> **译**：观察与建议。

We share observations and lessons from kernel development and offer some proposals to hardware vendors, in the hope of aiding efficient hardware design and achieving better software-hardware co-design:

> **译**：我们分享了在 Kernel 开发过程中的观察与经验教训，并向硬件厂商提出了一些建议，希望能对高效硬件设计以及实现更好的软硬件协同设计有所帮助：

- •

Computation-Communication Ratio. Full communication-computation overlap hinges on the computation-communication ratio, rather than the bandwidth solely. Denoting peak compute throughput as CC and interconnect bandwidth as BB, communication can be fully hidden when C/B⩽Vcomp/VcommC/B\leqslant V_{\text{comp}}/V_{\text{comm}}, where VcompV_{\text{comp}} denotes the computation volume and VcommV_{\text{comm}} refers to the communication volume. For DeepSeek-V4-Pro, where each token-expert pair requires 6​h​d6hd FLOPs (SwiGLU gate, up, and down projections) but only 3​h3h bytes of communication (FP8 Dispatch + BF16 Combine), this simplifies to:

> **译**：计算-通信比。完全的通信与计算重叠取决于计算-通信比，而不仅仅是带宽。设峰值计算吞吐量为 \(C\)，互连带宽为 \(B\)，当 \(C/B \leqslant V_{\text{comp}}/V_{\text{comm}}\) 时，通信可以被完全掩盖，其中 \(V_{\text{comp}}\) 表示计算量，\(V_{\text{comm}}\) 表示通信量。对于 DeepSeek-V4-Pro 而言，每个 Token-专家对需要 \(6hd\) FLOPs（SwiGLU 的 Gate、Up 和 Down 投影）但仅需 \(3h\) 字节的通信（FP8 分发 + BF16 合并），这可以简化为：

 |  | CB⩽2​d=6144​FLOPs/Byte.\frac{C}{B}\leqslant 2d=6144\;\mathrm{FLOPs/Byte}. |

That is, each GBps of interconnect bandwidth suffices to hide the communication for 6.1 TFLOP/s of compute. Once bandwidth meets this threshold, it ceases to be the bottleneck, and devoting additional silicon area to further bandwidth brings diminishing returns. We encourage future hardware designs to target such balance points rather than scale bandwidth unconditionally.

> **译**：也就是说，每 GBps 的互连带宽足以掩盖 \(6.1\text{ TFLOP/s}\) 计算量的通信。一旦带宽达到这一阈值，它就不再是瓶颈，将额外的硅片面积用于进一步提升带宽所带来的收益将递减。我们鼓励未来的硬件设计以这样的平衡点为目标，而不是无条件地扩展带宽。

- •

Power Budget. Extreme kernel fusion drives compute, memory, and network to high load simultaneously, making power throttling a key performance limiter. We suggest that future hardware designs provide sufficient power headroom for such fully concurrent workloads.

> **译**：功耗预算。极致的 Kernel 融合会同时将计算、内存和网络推向高负载状态，从而使功耗节流（Power Throttling）成为关键的性能限制因素。我们建议未来的硬件设计为这种完全并发的工作负载提供充足的功耗裕度。

- •

Communication Primitives. In the dispatch stage, we adopt a pull-based approach where each GPU actively reads activations from remote GPUs, avoiding the high notification latency that fine-grained push entails. Future hardware with lower-latency cross-GPU signaling would make push viable and enable more natural communication patterns.

> **译**：通信原语。在分发阶段，我们采用了一种基于拉取（Pull-based）的方法，即每个 GPU 主动从远程 GPU 读取激活值，从而避免了细粒度推送（Push）所带来的高通知延迟。未来具备更低延迟跨 GPU 信令的硬件将使推送成为可行，并能实现更自然的通信模式。

- •

Activation Function. We propose replacing SwiGLU with a low-cost element-wise activation that involves no exponential or division operations. This directly reduces the overhead of post-GEMM processing, preventing the GEMM pipeline from being stalled by activation function computation, thereby enhancing overall computational throughput and resource utilization.

> **译**：激活函数。我们建议用低成本的逐元素（Element-wise）激活函数替代 SwiGLU，该函数不涉及指数或除法运算。这直接降低了 GEMM 后续处理的开销，防止 GEMM 流水线因激活函数计算而发生停顿（Stalled），从而提高整体计算吞吐量和资源利用率。

### 3.2 Flexible and Efficient Kernel Development with TileLang

In practice, our elaborate model architecture would have resulted in hundreds of fine-grained Torch ATen operators. We adopt TileLang (Wang et al., 2026) to develop a set of fused kernels to replace the vast majority of them, delivering optimal performance with minimal effort. It also allows us to quickly prototype operators like attention variants during validation. These kernels play critical roles in model architecture development, large-scale training, and ultimately production deployment of inference services. As a Domain-Specific Language (DSL), TileLang balances development productivity with runtime efficiency, enabling rapid development while supporting deep, iterative optimizations within the same codebase. Additionally, we collaborate closely with the TileLang community to foster a more agile, efficient, and stable kernel development workflow.

> **译**：在实践中，我们精心设计的模型架构本来会导致数以百计的细粒度 Torch ATen 算子。我们采用 TileLang（Wang 等人，2026）开发了一套融合 Kernel 来替代绝大多数算子，以极小的代价实现了最佳性能。它还允许我们在验证期间快速原型化诸如注意力变体等算子。这些 Kernel 在模型架构开发、大规模训练以及最终的推理服务生产部署中发挥着至关重要的作用。作为一种领域特定语言（DSL），TileLang 在开发生产力与运行时效率之间取得了平衡，既能实现快速开发，又支持在同一代码库内进行深度的迭代优化。此外，我们与 TileLang 社区紧密合作，以培育更加敏捷、高效和稳定的 Kernel 开发工作流。

Reducing Invocation Overhead with Host Codegen.

> **译**：通过 Host Codegen 降低调用开销。

As accelerators continue to grow in performance, CPU-side orchestration overhead becomes increasingly prominent. For small, highly optimized kernels, such fixed host overhead can easily cap utilization and throughput. A common source of this overhead is that host-side logic, such as runtime contract checks, is typically written in Python for flexibility and thus incurs a fixed per-invocation cost.

> **译**：随着加速器性能不断提升，CPU 端的编排开销变得日益突出。对于小型、高度优化的 Kernel 而言，这种固定的 Host 开销很容易限制利用率和吞吐量。此类开销的一个常见来源是：为了灵活性，诸如运行时契约检查等 Host 端逻辑通常是用 Python 编写的，因此会产生固定的每次调用（Per-invocation）成本。

We mitigate this overhead with Host Codegen, which moves most host-side logic into generated host code. Specifically, we first co-generate the device kernel and a lightweight host launcher at the IR (Intermediate Representation) level, embedding the necessary metadata—such as data types, rank/shape constraints, and stride/layout assumptions—parsed from the language frontend. The launcher is then lowered to the host source code built on top of the TVM-FFI (Chen et al., 2018) framework, whose compact calling convention and zero-copy tensor interop together minimize host-side overhead. At runtime, this generated host code performs validation and argument marshaling, shifting all per-invocation checks out of the Python execution path. Our measurements show that CPU-side validation overhead drops from tens or hundreds of microseconds to less than one microsecond per invocation.

> **译**：我们通过 Host Codegen（主机代码生成）来缓解这一开销，它将大部分 Host 端逻辑移至生成的 Host 代码中。具体来说，我们首先在 IR（中间表示）级别协同生成设备 Kernel 和一个轻量级的 Host 启动器（Launcher），并嵌入从语言前端解析出的必要元数据，例如数据类型、Rank/Shape 约束以及跨度/布局（Stride/Layout）假设。随后，该启动器被降级（Lowered）为构建在 TVM-FFI（Chen 等人，2018）框架之上的 Host 源代码，其紧凑的调用约定和零拷贝张量互操作共同最小化了 Host 端开销。在运行时，这个生成的 Host 代码会执行验证和参数封送（Marshaling），将所有每次调用检查移出 Python 执行路径。我们的测量表明，CPU 端的验证开销从每次调用的数十甚至数百微秒降至不到一微秒。

SMT-Solver-Assisted Formal Integer Analysis.

> **译**：SMT 求解器辅助的形式化整数分析。

TileLang kernels involve complex tensor index arithmetic that requires strong formal integer analysis. During compilation passes such as layout inference, memory hazard detection, and bound analysis, the compiler must verify whether integer expressions satisfy specific properties to enable the corresponding optimizations. Therefore, stronger formal analysis capabilities can unlock more advanced and complex optimization opportunities.

> **译**：TileLang 内核涉及复杂的张量索引算术运算，需要强大的形式化整数分析能力。在诸如布局推导、内存冒险检测和边界分析等编译遍历过程中，编译器必须验证整数表达式是否满足特定属性，以启用相应的优化。因此，更强的形式化分析能力能够释放更先进、更复杂的优化潜力。

To this end, we integrate the Z3 SMT solver (De Moura and Bjørner, 2008) into TileLang’s algebraic system, providing formal analysis capability for most integer expressions in tensor programs. We strike a balance between computational overhead and formal expressiveness by translating TileLang’s integer expressions into Z3’s quantifier-free non-linear integer arithmetic (QF_NIA). Based on Integer Linear Programming (ILP) solvers, QF_NIA seamlessly resolves standard linear integer expressions common in kernels. Furthermore, its inherent non-linear reasoning capacity effectively addresses advanced challenges like vectorization over variable tensor shapes. Under reasonable resource limits, Z3 elevates overall optimization performance while restricting compilation time overhead to just a few seconds. The impact is substantial across multiple passes, including vectorization, barrier insertion, and code simplification.

> **译**：为此，我们将 Z3 SMT 求解器（De Moura 和 Bjørner，2008 年）集成到 TileLang 的代数系统中，为张量程序中的绝大多数整数表达式提供了形式化分析能力。通过将 TileLang 的整数表达式转换为 Z3 的无量词非线性整数算术（QF_NIA），我们在计算开销与形式化表达能力之间取得了平衡。基于整数线性规划（ILP）求解器，QF_NIA 能够无缝解决内核中常见的标准线性整数表达式。此外，其固有的非线性推理能力可有效应对诸如可变张量形状上的向量化等高级挑战。在合理的资源限制下，Z3 提升了整体优化性能，同时将编译时间开销限制在短短几秒钟内。这种影响在多个编译遍历（Pass）中表现显著，包括向量化、栅栏插入和代码简化。

Numerical Precision and Bitwise Reproducibility.

> **译**：数值精度与按位可复现性。

In production settings, numerical correctness and reproducibility are as critical as raw throughput. We therefore prioritize accuracy by default: fast-math optimizations are disabled at the compiler level, and precision-affecting approximations are provided only as explicit, opt-in frontend operators (e.g., T.__exp, T.__log, and T.__sin). Conversely, when strict IEEE-754 semantics are required, TileLang provides IEEE-compliant intrinsics with explicit rounding modes (e.g., T.ieee_fsqrt, T.ieee_fdiv, and T.ieee_add), enabling developers to precisely specify numerical behavior.

> **译**：在生产环境中，数值正确性与可复现性同原始吞吐量一样至关重要。因此，我们默认将准确性放在首位：快速数学（fast-math）优化在编译器级别被禁用，而影响精度的近似操作仅作为显式的、选择加入（opt-in）的前端算子提供（例如 T.__exp、T.__log 和 T.__sin）。相反，当需要严格的 IEEE-754 语义时，TileLang 提供了带有显式舍入模式的符合 IEEE 标准的内部函数（例如 T.ieee_fsqrt、T.ieee_fdiv 和 T.ieee_add），使开发人员能够精确指定数值行为。

We also target bitwise reproducibility for validating kernels against hand-written CUDA baselines. We align TileLang’s algebraic simplification and lowering rules with mainstream CUDA toolchains (e.g., NVCC) to avoid transformations that introduce unintended bit-level differences. Layout annotations (e.g., T.annotate_layout) further allow users to pin down layout-dependent lowering decisions, keeping evaluation and accumulation order consistent with the reference CUDA implementation and thus enabling bit-identical outputs when desired.

> **译**：我们还致力于实现按位可复现性，以便针对手写的 CUDA 基准测试验证内核。我们将 TileLang 的代数简化和降级（lowering）规则与主流 CUDA 工具链（如 NVCC）对齐，以避免引入意外逐位差异的转换。布局注解（如 T.annotate_layout）进一步允许用户锁定依赖布局的降级决策，使评估和累加顺序与参考 CUDA 实现保持一致，从而在需要时实现逐位恒等的输出。

Our evaluation shows that these accuracy- and reproducibility-oriented design choices do not sacrifice performance: under conservative defaults, TileLang kernels remain competitive, while exposing knobs to selectively relax numerical constraints for higher speed.

> **译**：我们的评估表明，这些以准确性和可复现性为导向的设计选择并未牺牲性能：在保守的默认设置下，TileLang 内核依然具有竞争力，同时提供了相关调节旋钮，可按需选择性地放宽数值约束以换取更高的速度。

### 3.3 High-Performance Batch-Invariant and Deterministic Kernel Libraries

To enable efficient training and inference, we develop a comprehensive set of high-performance computational kernels. Beyond basic functionalities and maximizing hardware utilization, another pivotal design goal is to ensure training reproducibility and bitwise alignment among pre-training, post-training, and inference pipelines. Therefore, we implement end-to-end, bitwise batch-invariant, and deterministic kernels with minimal performance overhead. These kernels are helpful for debugging, stability analysis, and consistent post-training behavior.

> **译**：为了实现高效的训练与推理，我们开发了一套全面的高性能计算内核。除了基本功能和最大化硬件利用率之外，另一个核心设计目标是确保训练的可复现性，以及预训练、后训练和推理流水线之间的按位对齐（bitwise alignment）。因此，我们实现了端到端、按位批次不变（batch-invariant）且确定性的内核，并将性能开销降至最低。这些内核对于调试、稳定性分析以及一致的后训练行为大有裨益。

Batch Invariance.

> **译**：批次不变性。

Batch invariance ensures that the output of any given token remains bitwise identical, regardless of its position within a batch. To implement batch invariance, the primary challenges are listed as follows:

> **译**：批次不变性确保了无论某个 token 在批次中的位置如何，其输出在按位上都保持完全一致。为了实现批次不变性，主要面临的挑战如下：

- •

Attention. To achieve batch invariance, we cannot use the split-KV method (Dao et al., 2023), which distributes the attention computation for a single sequence across multiple Stream Multiprocessors (SMs) to balance the load of SMs. However, abandoning this technique will lead to severe wave-quantization problems333https://docs.nvidia.com/deeplearning/performance/dl-performance-matrix-multiplication/index.html#wave-quant, which can adversely affect GPU utilization. To address this, we develop a dual-kernel strategy for batch-invariant decoding. The first kernel computes the attention output for an entire sequence within a single SM, ensuring high throughput for fully occupied waves. The second kernel, to minimize the latency of the final partially-filled wave and thus alleviate wave-quantization, uses multiple SMs for a single sequence. For the bitwise identity of these two kernels, we carefully design the calculation path of the second kernel to ensure its accumulation order is the same as that of the first kernel. Additionally, the second kernel utilizes distributed shared memory444https://docs.nvidia.com/cuda/cuda-programming-guide/02-basics/writing-cuda-kernels.html#distributed-shared-memory within thread-block clusters, enabling high-speed data exchange across SMs. This dual-kernel method effectively confines the overhead of batch-invariant decoding to be negligible.

> **译**：注意力机制。为了实现批次不变性，我们不能使用将单个序列的注意力计算分发给多个流多处理器（SM）以平衡 SM 负载的分离 KV 方法（Dao 等人，2023 年）。然而，放弃这一技术将导致严重的波形量化问题（wave-quantization problems），从而对 GPU 利用率产生不利影响。为解决此问题，我们为批次不变解码开发了一种双内核策略。第一个内核在单个 SM 内计算整个序列的注意力输出，从而确保全满波形的高吞吐量。第二个内核为了最小化最终未填满波形的延迟并因此缓解波形量化，会对单个序列使用多个 SM。为了保证这两个内核的逐位恒等，我们精心设计了第二个内核的计算路径，以确保其累加顺序与第一个内核相同。此外，第二个内核利用了线程块集群内部的分布式共享内存，实现了跨 SM 的高速数据交换。这种双内核方法有效地将批次不变解码的开销控制在可忽略不计的水平。

- •

Matrix Multiplication. Traditional cuBLAS library (NVIDIA Corporation, 2024) cannot achieve batch invariance. Therefore, we replace it end-to-end with DeepGEMM (Zhao et al., 2025). Furthermore, for very small batch sizes, conventional implementation usually employs split-k (Osama et al., 2023) techniques to improve performance. Unfortunately, split-k techniques cannot guarantee batch invariance, a pivotal feature in DeepSeek-V4. Therefore, we abandon split-k in most scenarios, which, however, may cause performance degradation. To address this, we introduce a set of optimizations that enable our implementation of matrix multiplication to match or even surpass the performance of standard split-k in most major scenarios.

> **译**：矩阵乘法。传统的 cuBLAS 库（NVIDIA Corporation，2024 年）无法实现批次不变性。因此，我们将其端到端替换为 DeepGEMM（Zhao 等人，2025 年）。此外，对于非常小的批次大小，传统实现通常采用 split-k（Osama 等人，2023 年）技术来提升性能。不幸的是，split-k 技术无法保证批次不变性，而这是 DeepSeek-V4 中的一个核心特征。因此，我们在大多数场景下放弃了 split-k，但这可能会导致性能下降。为了解决这一问题，我们引入了一系列优化，使我们的矩阵乘法实现在大多数主要场景下能够匹配甚至超越标准 split-k 的性能。

Determinism.

Deterministic training is highly beneficial for debugging hardware or software issues. Moreover, when training exhibits anomalies such as loss spikes, determinism enables researchers to more easily pinpoint numerical causes and further refine the model design. Non-determinism in training typically stems from non-deterministic accumulation order, often due to the use of atomic addition instructions. This issue primarily occurs during the backward pass, notably at the following parts:

> **译**：确定性训练对于调试硬件或软件问题极其有益。此外，当训练表现出诸如损失飙升（loss spikes）等异常时，确定性使研究人员能够更容易地查明数值根源并进一步完善模型设计。训练中的非确定性通常源于非确定性的累加顺序，这往往是由使用原子加法指令引起的。此问题主要发生在反向传播过程中，特别是以下几个部分：

- •

Attention Backward. In conventional implementations of backward propagation for sparse attention, we use atomicAdd to accumulate gradients for the KV tokens. This introduces non-determinism due to the non-associativity of floating-point addition. To address this problem, we allocate separate accumulation buffers for each SM, followed by a global deterministic summation across all buffers.

> **译**：注意力机制反向传播。在稀疏注意力反向传播的传统实现中，我们使用 atomicAdd 来累加 KV token 的梯度。由于浮点加法的非结合性，这引入了非确定性。为解决此问题，我们为每个 SM 分配了独立的累加缓冲区，随后在所有缓冲区之间进行全局确定性求和。

- •

MoE Backward. When multiple SMs from different ranks concurrently write data to the same buffer on a receiving rank, negotiating writing positions also introduces non-determinism. To resolve this, we design a token order pre-processing mechanism within each single rank, combined with buffer isolation across multiple ranks. This strategy ensures determinism of both the send results of expert parallelism and the accumulation order in the MoE backward pass.

> **译**：MoE 反向传播。当来自不同分片（ranks）的多个 SM 并发向接收分片上的同一缓冲区写入数据时，协商写入位置也会引入非确定性。为解决该问题，我们在每个单分片内部设计了一个 token 顺序预处理机制，并结合了多分片之间的缓冲区隔离。该策略确保了专家并行发送结果以及 MoE 反向传播中累加顺序的确定性。

- •

Matrix Multiplication in mHC.mHC involves a matrix multiplication with an output dimension of only 24. For very small batch sizes, we are compelled to use the split-k (Osama et al., 2023) algorithm, whose naive implementation will cause non-determinism. To overcome this, we output each split part separately and perform a deterministic reduction in a subsequent kernel, thereby preserving both performance and determinism.

> **译**：mHC 中的矩阵乘法。mHC 涉及一个输出维度仅为 24 的矩阵乘法。对于非常小的批次大小，我们被迫使用 split-k（Osama 等人，2023 年）算法，其朴素实现会导致非确定性。为了克服这一点，我们分别输出每个分割部分，并在后续内核中执行确定性规约（reduction），从而同时保持了性能与确定性。

### 3.4 Training Framework

Our training framework is built upon the scalable and efficient infrastructure developed for DeepSeek-V3 (DeepSeek-AI, 2024c). In training DeepSeek-V4, we inherit this robust foundation while introducing several key innovations to accommodate its novel architectural components — specifically the Muon optimizer, mHC, and the hybrid attention mechanism — while maintaining high training efficiency and stability.

> **译**：我们的训练框架建立在为 DeepSeek-V3（DeepSeek-AI，2024c）开发的可扩展且高效的基础设施之上。在训练 DeepSeek-V4 时，我们继承了这一坚实的基础，同时引入了几项关键创新，以适应其新颖的架构组件——特别是 Muon 优化器、mHC 以及混合注意力机制——同时保持了高训练效率和稳定性。

#### 3.4.1 Efficient Implementation of Muon

The Muon optimizer requires the full gradient matrix to compute parameter updates, which presents a challenge when combined with the Zero Redundancy Optimizer (ZeRO) (Rajbhandari et al., 2020). Traditional ZeRO is designed for element-wise optimizers like AdamW, where a single parameter matrix can be partitioned and updated across multiple ranks. To address this conflict, we design a hybrid strategy of ZeRO bucket assignment for Muon.

> **译**：Muon 优化器需要完整的梯度矩阵来计算参数更新，这在与零冗余优化器（ZeRO）结合使用时带来了挑战（Rajbhandari 等人，2020 年）。传统的 ZeRO 专为像 AdamW 这样按元素操作的优化器设计，其中单个参数矩阵可以在多个 rank 之间进行分区和更新。为了解决这一冲突，我们为 Muon 设计了一种 ZeRO 桶分配的混合策略。

For dense parameters, we limit the maximum size of ZeRO parallelism and employ a knapsack algorithm to assign parameter matrices to these ranks, ensuring each rank manages a roughly balanced load. The bucket on each rank is padded to match the size of the largest bucket across ranks, facilitating efficient reduce-scatter operations. This padding typically incurs less than 10% memory overhead in our setup, where each rank manages no more than five parameter matrices. When the overall size of data parallelism exceeds the limit for ZeRO, we compute the Muon update redundantly across the extra data-parallel groups, trading computation for reduced total bucket memory.

> **译**：对于稠密参数，我们限制了 ZeRO 并行的最大规模，并采用背包算法将参数矩阵分配给这些 rank，从而确保每个 rank 管理大致均衡的负载。每个 rank 上的桶都会进行填充，以匹配跨 rank 的最大桶的大小，从而实现高效的 reduce-scatter 操作。在我们的设置中，由于每个 rank 管理不超过五个参数矩阵，这种填充通常会产生不到 10% 的内存开销。当数据并行的总体规模超过 ZeRO 的限制时，我们会在额外的数据并行组中冗余地计算 Muon 更新，以计算量换取更少的总桶内存。

For MoE parameters, we optimize each expert independently. We first flatten all down projection matrices in SwiGLU (Shazeer, 2020) of all experts across all layers, followed by flattened up projection matrices and gate matrices. Then, we pad the flattened vector to ensure we can evenly distribute this vector across all ranks without splitting any logically independent matrix. Given the large number of experts, we do not impose a limit of ZeRO parallelism for MoE parameters, and the padding overhead is also negligible.

> **译**：对于 MoE 参数，我们对每个专家进行独立优化。我们首先将所有层中所有专家的 SwiGLU（Shazeer, 2020）下投影矩阵展平，接着展平上投影矩阵和门控矩阵。然后，我们对展平后的向量进行填充，以确保能够将该向量均匀分发到所有 rank 上，而不会拆分任何逻辑上独立的矩阵。鉴于专家数量庞大，我们对 MoE 参数没有施加 ZeRO 并行限制，且填充开销也可以忽略不计。

Additionally, on each rank, consecutive parameters of identical shape will be automatically merged, enabling batched execution of the Newton-Schulz iterations for better hardware utilization. Furthermore, we observe that the Newton-Schulz iterations in Muon remain stable when computed with BF16 matrix multiplications. Leveraging this, we further quantize, in a stochastic rounding manner, the MoE gradients to be synchronized across data-parallel ranks to the BF16 precision, halving the communication volume. To avoid accumulation errors introduced by low-precision adders, we replace conventional tree- or ring-based reduce-scatter collectives with a two-phase approach. First, an all-to-all operation exchanges local gradients across ranks, and then each rank performs a local sum in FP32. This design maintains numerical robustness.

> **译**：此外，在每个 rank 上，形状相同的连续参数会被自动合并，从而能够批量执行牛顿-舒尔茨（Newton-Schulz）迭代以提高硬件利用率。不仅如此，我们观察到 Muon 中的牛顿-舒尔茨迭代在使用 BF16 矩阵乘法计算时依然保持稳定。利用这一特性，我们通过随机舍入（stochastic rounding）方式，将跨数据并行 rank 同步的 MoE 梯度进一步量化为 BF16 精度，从而将通信量减半。为了避免低精度加法器引入的累积误差，我们用两阶段方法取代了传统的基于树或环的 reduce-scatter 集合通信。首先，通过 all-to-all 操作跨 rank 交换局部梯度，随后每个 rank 在 FP32 下执行局部的求和。这种设计保持了数值鲁棒性。

#### 3.4.2 Cost-Effective and Memory-Efficient Implementation of mHC

The introduction of mHC increases both activation memory consumption and communication volume between pipeline stages, compared with conventional residual connections. To mitigate these costs, we implement several optimization strategies.

> **译**：与传统的残差连接相比，mHC 的引入增加了激活内存消耗以及流水线阶段之间的通信量。为了缓解这些开销，我们实现了几种优化策略。

Firstly, we carefully design and implement fused kernels of mHC for both training and inference. Secondly, we introduce a recomputation strategy that selectively checkpoints intermediate tensors. Specifically, we recompute most hidden states between layers and all normalized layer inputs, while avoiding recomputation of compute-intensive operations. This achieves a balance between memory saving and computational overhead. Thirdly, we adjust the DualPipe 1F1B overlapping scheme to accommodate the increased pipeline communication and enable concurrent execution of some operations in mHC.

> **译**：首先，我们为训练和推理精心设计并实现了 mHC 的融合内核（fused kernels）。其次，我们引入了一种选择性保存中间张量的重计算策略。具体而言，我们重新计算层间的大多数隐藏状态以及所有归一化层输入，同时避免重新计算计算密集型操作。这在内存节省和计算开销之间取得了平衡。第三，我们调整了 DualPipe 1F1B 重叠方案，以适应增加的流水线通信，并实现 mHC 中某些操作的并发执行。

Collectively, these optimizations constrain the wall-time overhead of mHC to only 6.7% of the overlapped 1F1B pipeline stage. More details of the engineering optimization can be found in the dedicated mHC paper (Xie et al., 2026).

> **译**：总体而言，这些优化将 mHC 的挂钟时间（wall-time）开销限制在重叠的 1F1B 流水线阶段的 6.7% 以内。关于工程优化的更多细节，可以在专用的 mHC 论文（Xie 等人，2026 年）中找到。

#### 3.4.3 Contextual Parallelism for Long-Context Attention

Conventional Context Parallelism (CP) partitions the sequence dimension, with each rank maintaining contiguous ss tokens. This introduces two challenges to our compressed attention mechanisms (i.e., CSA and HCA). On the one hand, training samples are packed from multiple sequences, and each sequence is compressed independently by a factor of mm (or m′m^{\prime}), with any trailing tokens fewer than mm being discarded. Consequently, the compressed KV lengths are typically less than sm\frac{s}{m} and vary across ranks. On the other hand, the compression requires mm consecutive KV entries, which may straddle the boundary between two neighboring CP ranks.

> **译**：传统的上下文并行（CP）对序列维度进行分区，每个 rank 维护连续的 \(s\) 个 token。这给我们的压缩注意力机制（即 CSA 和 HCA）带来了两大挑战。一方面，训练样本由多个序列打包而成，每个序列独立地按 \(m\)（或 \(m'\)）的因子进行压缩，任何少于 \(m\) 的尾部 token 都会被丢弃。因此，压缩后的 KV 长度通常小于 \(\frac{s}{m}\) 且在各个 rank 之间各不相同。另一方面，压缩需要 \(m\) 个连续的 KV 条目，这些条目可能跨越两个相邻 CP rank 之间的边界。

To address these challenges, we design a two-stage communication approach. In the first stage, each rank ii sends its last mm uncompressed KV entries to rank i+1i+1. Then, rank i+1i+1 compresses some of these received entries together with its local ss uncompressed KV entries, producing a fixed length of sm+1\frac{s}{m}+1 compressed entries, in which exist some padding entries. In the second stage, an all-gather operation across all CP ranks collects the locally compressed KV entries. Then, a fused select-and-pad operator reorganizes them into the full set of compressed KV entries with a total length of cp_size⋅sm\texttt{cp\_size}\cdot\frac{s}{m}. Any padding entries are placed at the tail. For HCA and the indexer in CSA, the visible range of compressed KV entries for each query token can be precomputed by rules. For the sparse attention in CSA, the top-kk selector explicitly specifies the indices of visible compressed KV entries for each query.

> **译**：为了应对这些挑战，我们设计了一种两阶段通信方法。在第一阶段，每个 rank \(i\) 将其最后 \(m\) 个未压缩的 KV 条目发送给 rank \(i+1\)。接着，rank \(i+1\) 将接收到的部分条目与本地的 \(s\) 个未压缩 KV 条目一起进行压缩，生成固定长度为 \(\frac{s}{m}+1\) 的压缩条目，其中包含一些填充条目。在第二阶段，跨所有 CP rank 的 all-gather 操作收集本地压缩的 KV 条目。随后，一个融合的 select-and-pad 算子将它们重新组织为总长度为 \(\texttt{cp\_size}\cdot\frac{s}{m}\) 的完整压缩 KV 条目集。所有填充条目均放置在末尾。对于 HCA 和 CSA 中的索引器（indexer），每个查询 token 可见的压缩 KV 条目范围可以通过规则预先计算。对于 CSA 中的稀疏注意力，top-\(k\) 选择器明确指定了每个查询可见的压缩 KV 条目的索引。

#### 3.4.4 Extended Automatic Differentiation for Flexible Activation Checkpointing

Conventional activation checkpointing implementations operate at the granularity of an entire module, deciding whether to retain or recompute its output activations during the backward pass. This coarse granularity often leads to suboptimal trade-offs between recomputation cost and activation memory footprint. An alternative approach is to manually implement the forward and backward logic of an entire layer, explicitly managing tensor checkpointing states. While enabling fine-grained control, this method loses the convenience of the automatic differentiation framework, substantially increasing development complexity.

> **译**：传统的激活检查点（activation checkpointing）实现以整个模块为粒度，决定在反向传播期间是保留还是重新计算其输出激活。这种粗粒度往往导致在重计算成本和激活内存占用之间产生非最优的权衡。另一种方法是手动实现整个层的正向和反向逻辑，显式管理张量检查点状态。虽然这实现了细粒度控制，但该方法失去了自动微分框架的便利性，从而大大增加了开发复杂度。

To achieve fine-grained control without sacrificing programming efficiency, we implement a tensor-level activation checkpointing mechanism with automatic differentiation support. With this mechanism, developers only need to implement the forward pass and selectively annotate individual tensors for automatic checkpointing and recomputation. Our framework leverages TorchFX (Reed et al., 2022) to trace the full computation graph. For each annotated tensor, it performs a backward traversal to identify the minimal subgraph required for its recomputation. We define these minimal subgraphs as recomputation graphs and insert them into the backward logic just before the corresponding gradient computation.

> **译**：为了在不牺牲编程效率的前提下实现细粒度控制，我们实现了一种支持自动微分的张量级激活检查点机制。借助该机制，开发者只需实现正向传播，并选择性地为单个张量添加注解以进行自动检查点和重计算。我们的框架利用 TorchFX（Reed 等人，2022 年）来追踪完整的计算图。对于每个带注解的张量，它会执行向后遍历，以识别其重计算所需的最小子图。我们将这些最小子图定义为重计算图，并将其插入到对应梯度计算之前的反向逻辑中。

Compared with the manual implementation, this design introduces no additional overhead during training. Recomputation in this framework is implemented by directly freeing the GPU memory of the annotated tensor and reusing the storage pointer from the recomputed tensor, without any GPU memory copy. Furthermore, since graph tracing executes the model concretely, we can track the underlying storage pointer of each tensor, which enables automatic deduplication of recomputation for tensors that share storage (e.g., the input and output of a reshape operation). This relieves developers from reasoning about low-level memory details when annotating recomputation.

> **译**：与手动实现相比，该设计在训练期间不会引入额外的开销。此框架中的重计算是通过直接释放带注解张量的 GPU 内存并复用重计算后张量的存储指针来实现的，无需进行任何 GPU 内存拷贝。此外，由于图追踪会具体地执行模型，我们可以跟踪每个张量的底层存储指针，从而能够对共享存储的张量（例如 reshape 操作的输入和输出）自动进行重计算去重。这使得开发者在注释重计算时无需推敲底层的内存细节。

### 3.5 Inference Framework

Our inference framework largely inherits from that of DeepSeek-V3, with some differences in KV Cache management.

> **译**：我们的推理框架在很大程度上继承自 DeepSeek-V3，但在 KV Cache 管理上有一些差异。

#### 3.5.1 KV Cache Structure and Management

To efficiently manage the heterogeneous KV caches arising from the hybrid attention mechanism in DeepSeek-V4, we design a customized KV cache layout. The layout is illustrated in Figure 6, and we will elaborate on it in detail as follows.

> **译**：为了高效管理 DeepSeek-V4 中混合注意力机制所产生的异构 KV cache，我们设计了一种定制的 KV cache 布局。该布局如图 6 所示，接下来我们将对其进行详细阐述。

Heterogeneous KV Entries in DeepSeek-V4.

> **译**：DeepSeek-V4 中的异构 KV 条目。

The hybrid attention mechanism in DeepSeek-V4 series introduces multiple types of KV entries with different Key-Value (KV) cache sizes and update rules. The lightning indexer for sparse selection introduces additional dimensions into the KV cache that possess embedding sizes distinct from those in the primary attention. The compression techniques employed in CSA and HCA reduce the sequence length by factors of 1m\frac{1}{m} and 1m′\frac{1}{m^{\prime}}, respectively, thereby decreasing the overall KV cache size. As a result, KV cache sizes vary across different layers. Furthermore, Sliding Window Attention (SWA) layers also operate with distinct KV cache sizes, as well as separate cache hit and eviction policies. In the compression branch, one KV entry is generated for every mm tokens. When the number of remaining tokens is insufficient for compression, all pending tokens and their associated hidden states must be retained in a buffer until the compression operation can be executed. These buffered tokens represent a sequence state determined by positional context and are also managed within the KV cache framework.

> **译**：DeepSeek-V4 系列中的混合注意力机制引入了多种类型的 KV 条目，这些条目具有不同的键值（KV）缓存大小和更新规则。用于稀疏选择的闪电索引器在 KV 缓存中引入了额外的维度，其嵌入大小与主注意力机制中的嵌入大小不同。CSA 和 HCA 中采用的压缩技术分别将序列长度按 \(\frac{1}{m}\) 和 \(\frac{1}{m^{\prime}}}\) 的比例进行缩减，从而减小了整体的 KV 缓存大小。因此，KV 缓存大小在不同层之间会有所不同。此外，滑动窗口注意力（SWA）层也以不同的 KV 缓存大小以及独立的缓存命中与驱逐策略运行。在压缩分支中，每 \(m\) 个 Token 会生成一个 KV 条目。当剩余 Token 数量不足以进行压缩时，所有未处理的 Token 及其关联的隐藏状态必须保留在缓冲区中，直到能够执行压缩操作。这些缓冲的 Token 代表了由位置上下文决定的序列状态，它们也在 KV 缓存框架内进行管理。

Figure 6:  Illustration of the KV cache Layout for DeepSeek-V4. The KV cache is organized into two primary components: a classical KV cache for CSA/HCA, and a state cache for SWA and unready-for-compression tokens in CSA/HCA. In the state cache, each request is assigned a fixed-size cache block. Within this block, the SWA segment stores the KV entries corresponding to the most recent nwinn_{\text{win}} tokens, while the CSA/HCA segment stores uncompressed tail states that are not yet ready for compression. In the classical KV cache, we allocate multiple blocks per request. Each cache block covers lcm⁡(m,m′)\mathrm{lcm}(m,m^{\prime}) original tokens, producing k1=lcm⁡(m,m′)mk_{1}=\frac{\mathrm{lcm}(m,m^{\prime})}{m} CSA compressed tokens and k2=lcm⁡(m,m′)m′k_{2}=\frac{\mathrm{lcm}(m,m^{\prime})}{m^{\prime}} HCA compressed tokens. Challenges in Managing Hybrid Attention KV Cache.

> **译**：图 6：DeepSeek-V4 的 KV 缓存布局示意图。KV 缓存主要由两个组件组成：用于 CSA/HCA 的经典 KV 缓存，以及用于 SWA 和 CSA/HCA 中未就绪压缩 Token 的状态缓存。在状态缓存中，每个请求被分配一个固定大小的缓存块。在该块内，SWA 片段存储对应于最近 \(n_{\text{win}}\) 个 Token 的 KV 条目，而 CSA/HCA 片段存储尚未准备好进行压缩的未压缩尾部状态。在经典 KV 缓存中，我们为每个请求分配多个块。每个缓存块覆盖 \(\mathrm{lcm}(m, m^{\prime})\) 个原始 Token，从而产生 \(k_{1}=\frac{\mathrm{lcm}(m, m^{\prime})}{m}\) 个 CSA 压缩 Token 以及 \(k_{2}=\frac{\mathrm{lcm}(m, m^{\prime})}{m^{\prime}}\) 个 HCA 压缩 Token。管理混合注意力 KV 缓存面临的挑战。

The hybrid attention mechanism violates fundamental assumptions behind PagedAttention and its variants. Although recent hybrid KV cache managing algorithms (e.g., Jenga (Zhang et al., 2025a), Hymba (Dong et al., 2025)) target general hybrid attention models or specific structures, two principal obstacles prevent consolidating KV caches across all layers under the PagedAttention framework:

> **译**：混合注意力机制打破了 PagedAttention 及其变体背后的基本假设。尽管最近的混合 KV 缓存管理算法（例如 Jenga（Zhang 等，2025a）、Hymba（Dong 等，2025））针对的是通用的混合注意力模型或特定结构，但有两个主要障碍阻碍了在 PagedAttention 框架下统一管理所有层的 KV 缓存：

- •

Diverse cache policies, such as those used in Sliding Window Attention.

> **译**：多样化的缓存策略，例如滑动窗口注意力中所使用的策略。

- •

Constraints imposed by high-performance attention kernels, including alignment requirements.

> **译**：高性能注意力内核施加的约束，包括对齐要求。

For efficient KV cache management of DeepSeek-V4, we design corresponding strategies to overcome these two challenges.

> **译**：为了高效管理 DeepSeek-V4 的 KV 缓存，我们设计了相应的策略来克服这两个挑战。

State Cache for SWA and Uncompressed Tail Tokens.

> **译**：针对 SWA 和未压缩尾部 Token 的状态缓存。

To address the first obstacle, we adopt an alternative cache management mechanism. Since SWA is designed to enhance performance under a limited KV cache size, it is reasonable to treat it, along with the uncompressed tail tokens from the compression branch, as a state-space model. The corresponding KV cache can thus be regarded as a sequence-specific state that depends solely on the current position. Accordingly, we pre-allocate a fixed- and limited-size pool of state caches, and dynamically assign it to each sequence.

> **译**：为了解决第一个障碍，我们采用了另一种缓存管理机制。由于 SWA 旨在提升有限 KV 缓存大小下的性能，因此将其连同压缩分支中的未压缩尾部 Token 一起视为状态空间模型是合理的。因此，相应的 KV 缓存可以被视为仅依赖于当前位置的特定序列状态。据此，我们预先分配了一个固定且大小有限的状态缓存池，并将其动态分配给每个序列。

Sparse Attention Kernel Co-Design.

> **译**：稀疏注意力内核协同设计。

Regarding the second obstacle, conventional high-performance attention kernels typically assume a fixed number BB of tokens per block to optimize performance, corresponding to B⋅mB\cdot m original tokens in CSA and B⋅m′B\cdot m^{\prime} in HCA. Through employing a high-performance sparse-attention kernel, different layers can accommodate variable tokens per block without performance degradation. Achieving this requires co-designing the KV cache layout and the sparse attention kernel. For instance, padding blocks to align with cache lines can improve performance. Thus, for CSA with compression ratio mm and HCA with ratio m′m^{\prime}, the number of original tokens per block can be any multiple of lcm⁡(m,m′)\operatorname{lcm}(m,m^{\prime}), the least common multiple of these two compression ratios.

> **译**：关于第二个障碍，传统的高性能注意力内核通常假设每个块具有固定的 Token 数量 \(B\) 以优化性能，这对应于 CSA 中的 \(B \cdot m\) 个原始 Token 以及 HCA 中的 \(B \cdot m^{\prime}\) 个原始 Token。通过采用高性能的稀疏注意力内核，不同的层可以在不降低性能的情况下适应可变的每块 Token 数量。实现这一点需要对 KV 缓存布局和稀疏注意力内核进行协同设计。例如，通过填充块以对齐缓存行可以提升性能。因此，对于压缩比为 \(m\) 的 CSA 和压缩比为 \(m^{\prime}\) 的 HCA，每个块的原始 Token 数量可以是这两个压缩比的最小公倍数 \(\operatorname{lcm}(m, m^{\prime})\) 的任意倍数。

#### 3.5.2 On-Disk KV Cache Storage

When serving DeepSeek-V4, we leverage an on-disk KV cache storage mechanism to eliminate repeated prefilling for shared-prefix requests. For the compressed KV entries in CSA/HCA and the uncompressed KV entries in Sliding Window Attention (SWA), we design separate solutions for storage management.

> **译**：在提供 DeepSeek-V4 服务时，我们利用磁盘 KV 缓存存储机制来消除共享前缀请求的重复 Prefill（预填充）。对于 CSA/HCA 中的压缩 KV 条目和滑动窗口注意力（SWA）中的未压缩 KV 条目，我们为存储管理设计了不同的解决方案。

For CSA and HCA, we simply store all of the compressed KV entries to the disk. When a request hits a stored prefix, we read and reuse the compressed KV entries corresponding to the prefix, until the last complete compression block. Specially, for prefix tokens in the tail incomplete block, we still need to recompute them to restore the uncompressed KV entries, as uncompressed KV entries in CSA and HCA are not stored.

> **译**：对于 CSA 和 HCA，我们只需将所有压缩 KV 条目存储到磁盘上。当请求命中存储的前缀时，我们读取并复用与该前缀对应的压缩 KV 条目，直到最后一个完整的压缩块。特别地，对于尾部不完整块中的前缀 Token，我们仍然需要重新计算以恢复未压缩的 KV 条目，因为 CSA 和 HCA 中的未压缩 KV 条目不会被存储。

For the SWA KV entries, since they are not compressed and exist in every layer, their volume is approximately 8 times larger than the compressed CSA and HCA KV entries. To handle these large SWA KV entries efficiently, we propose and implement three distinct strategies for managing on-disk SWA KV entries, each offering a different trade-off between storage overhead and computational redundancy:

> **译**：对于 SWA KV 条目，由于它们未被压缩且存在于每一层中，其数据量大约是压缩后的 CSA 和 HCA KV 条目的 8 倍。为了高效处理这些大型 SWA KV 条目，我们提出并实现了三种不同的策略来管理磁盘上的 SWA KV 条目，每种策略都在存储开销和计算冗余之间提供了不同的权衡：

- •

Full SWA Caching. This strategy stores the complete SWA KV entries for all tokens, ensuring computational zero-redundancy. Under this strategy, the SWA KV entries of the hitting prefix can be reconstructed by just reading the on-disk cache of the last nwinn_{\text{win}} tokens within that prefix. Despite computational zero-redundancy, this strategy is inefficient for modern SSD-based storage systems — only a small subset of the stored SWA KV cache will be accessed for each hitting request, which leads to an unbalanced write-intensive access pattern.

> **译**：完整 SWA 缓存。该策略存储所有 Token 的完整 SWA KV 条目，从而确保计算零冗余。在该策略下，只需读取该前缀内最后 \(n_{\text{win}}\) 个 Token 的磁盘缓存，就可以重建命中前缀的 SWA KV 条目。尽管实现了计算零冗余，但该策略对于现代基于 SSD 的存储系统效率低下——对于每个命中的请求，只会访问存储的 SWA KV 缓存的一小部分，这会导致不均衡的写密集型访问模式。

- •

Periodic Checkpointing. This strategy checkpoints SWA KV entries of the last nwinn_{\text{win}} tokens within every pp tokens, where pp is a tunable parameter. For a hitting prefix, we load the most recent checkpointed state, and then recompute the remaining tail tokens. Through tuning pp, this strategy enables an on-demand trade-off between storage and computation.

> **译**：定期检查点（Periodic Checkpointing）。该策略每隔 \(p\) 个 Token 对最后 \(n_{\text{win}}\) 个 Token 的 SWA KV 条目进行检查点保存，其中 \(p\) 是一个可调参数。对于命中的前缀，我们加载最近的检查点状态，然后重新计算剩余的尾部 Token。通过调整 \(p\)，该策略能够在存储和计算之间实现按需权衡。

- •

Zero SWA Caching. This strategy does not store any SWA KV entries. For a hitting prefix, we need to perform more recomputation to restore the SWA KV entries. To be specific, in each attention layer, the SWA KV entry of each token depends on the SWA KV entries of only the most recent nwinn_{\text{win}} tokens from the previous layer. Therefore, leveraging cached CSA and HCA KV entries, recomputing the last nwin⋅Ln_{\text{win}}\cdot L tokens is enough to restore the last nwinn_{\text{win}} SWA KV entries for an LL-layer model.

> **译**：零 SWA 缓存。该策略不存储任何 SWA KV 条目。对于命中的前缀，我们需要执行更多的重新计算来恢复 SWA KV 条目。具体而言，在每个注意力层中，每个 Token 的 SWA KV 条目仅依赖于上一层中最近 \(n_{\text{win}}\) 个 Token 的 SWA KV 条目。因此，利用缓存的 CSA 和 HCA KV 条目，对于一个 \(L\) 层的模型，重新计算最后的 \(n_{\text{win}} \cdot L\) 个 Token 足以恢复最后的 \(n_{\text{win}}\) 个 SWA KV 条目。

Depending on specific deployment scenarios, we select the most suitable strategy to achieve the desired trade-off between storage and computation.

> **译**：根据具体的部署场景，我们选择最合适的策略来实现存储和计算之间所需的权衡。

## 4 Pre-Training

### 4.1 Data Construction

On top of the pre-training data of DeepSeek-V3, we endeavor to construct a more diverse and higher-quality training corpus with longer effective contexts. We continually refine our data construction pipelines. For web-sourced data, we implement filtering strategies to remove batched auto-generated and templated content, thereby mitigating the risk of model collapse (Zhu et al., 2024). Mathematical and programming corpora still remain core components of our training data, and we further enhance the coding capabilities of DeepSeek-V4 series by incorporating agentic data during the mid-training phase. For multilingual data, we build a larger corpus for DeepSeek-V4, improving its capture of long-tail knowledge across different cultures. For DeepSeek-V4, we place a particular emphasis on long-document data curation, prioritizing scientific papers, technical reports, and other materials that reflect unique academic values. Combining all the above, our pre-training corpus comprises more than 32T tokens, containing mathematical contents, codes, web pages, long documents, and other high-quality categories.

> **译**：在 DeepSeek-V3 预训练数据的基础之上，我们致力于构建一个更具多样性、更高质量且具有更长有效上下文的训练语料库。我们不断精炼数据构建流程。对于网页源数据，我们实施过滤策略以移除批量自动生成和模板化内容，从而降低模型崩溃的风险（Zhu 等人，2024 年）。数学和编程语料库仍然是我们训练数据核心组成部分，并通过在中期训练阶段融入智能体数据，进一步增强了 DeepSeek-V4 系列的编程能力。对于多语言数据，我们为 DeepSeek-V4 构建了更大的语料库，提升其对不同文化中长尾知识的捕获能力。对于 DeepSeek-V4，我们特别强调长文档数据的精选，优先纳入反映独特学术价值的科学论文、技术报告和其他材料。结合上述所有内容，我们的预训练语料库包含超过 32T 的 Token，涵盖数学内容、代码、网页、长文档及其他高质量类别。

For pre-training data, we largely follow the same pre-processing strategies of DeepSeek-V3. For tokenization, on top of the DeepSeek-V3 tokenizer, we introduce a few special tokens for context construction, and still remain the vocabulary size to be 128K. We also inherit the token-splitting (DeepSeek-AI, 2024c) and Fill-in-Middle (FIM) (DeepSeek-AI, 2024a) strategies from DeepSeek-V3. Inspired by Ding et al. (2024), we pack documents from different sources into appropriate sequences to minimize sample truncation. Different from DeepSeek-V3, we employ sample-level attention masking during pre-training.

> **译**：在预训练数据方面，我们大体沿用了 DeepSeek-V3 的预处理策略。在分词方面，我们在 DeepSeek-V3 分词器的基础上引入了少量用于上下文构建的特殊 Token，并将词表大小保持在 128K。我们还继承了 DeepSeek-V3 的 Token 拆分（DeepSeek-AI, 2024c）和填充中间（FIM）（DeepSeek-AI, 2024a）策略。受 Ding 等人（2024 年）的启发，我们将来自不同来源的文档打包成合适的序列，以尽量减少样本截断。与 DeepSeek-V3 不同，我们在预训练期间采用了样本级注意力掩码。

### 4.2 Pre-Training Setups

#### 4.2.1 Model Setups

DeepSeek-V4-Flash.

> **译**：DeepSeek-V4-Flash。

We set the number of Transformer layers to 43 and the hidden dimension dd to 4096. For the first two layers, we use pure sliding window attention. For the subsequent layers, CSA and HCA are used in an interleaved manner. For CSA, we set the compression rate mm to 4, the number of indexer query heads nhIn_{h}^{I} to 64, the indexer head dimension cIc^{I} to 128, and the number of KV entries selected for sparse attention (i.e., attention top-k) to 512. For HCA, we set the compression rate m′m^{\prime} to 128. For both CSA and HCA, we set the number of query heads nhn_{h} to 64, the head dimension cc to 512, and the query compression dimension dcd_{c} to 1024. The number of output projection groups gg is set to 8, and the dimension of each intermediate attention output dgd_{g} is set to 1024. For the additional branch of sliding window attention, the window size nwinn_{\text{win}} is set to 128. We employ MoE layers in all Transformer blocks, but use the Hash routing strategy for the first 3 MoE layers. Each MoE layer consists of 1 shared expert and 256 routed experts, where the intermediate hidden dimension of each expert is 2048. Among the routed experts, 6 experts will be activated for each token. The multi-token prediction depth is set to 1. As for mHC, the expansion factor nhcn_{\text{hc}} is set to 4, and the number of Sinkhorn-Knopp iterations tmaxt_{\text{max}} is set to 20. Under this configuration, DeepSeek-V4-Flash comprises 284B total parameters, of which 13B are activated for each token.

> **译**：我们将 Transformer 层数设为 43 层，隐藏维度 \(d\) 设为 4096。在前两层中，我们使用纯滑动窗口注意力。对于后续层，CSA（压缩稀疏注意力）和 HCA（分层上下文注意力）以交错方式使用。对于 CSA，我们将压缩率 \(m\) 设为 4，索引器查询头数 \(n_{h}^{I}\) 设为 64，索引器头维度 \(c^{I}\) 设为 128，为稀疏注意力选定的 KV 条目数（即注意力 top-k）设为 512。对于 HCA，我们将压缩率 \(m^{\prime}\) 设为 128。对于 CSA 和 HCA，我们将查询头数 \(n_{h}\) 设为 64，头维度 \(c\) 设为 512，查询压缩维度 \(d_{c}\) 设为 1024。输出投影组数 \(g\) 设为 8，每个中间注意力输出的维度 \(d_{g}\) 设为 1024。对于滑动窗口注意力的附加分支，窗口大小 \(n_{\text{win}}\) 设为 128。我们在所有 Transformer 块中均采用 MoE 层，但在前 3 个 MoE 层中使用哈希路由策略。每个 MoE 层由 1 个共享专家和 256 个路由专家组成，其中每个专家的中间隐藏维度为 2048。在路由专家中，每个 Token 将激活 6 个专家。多 Token 预测深度设为 1。至于 mHC，其扩张因数 \(n_{\text{hc}}\) 设为 4，Sinkhorn-Knopp 迭代次数 \(t_{\text{max}}\) 设为 20。在此配置下，DeepSeek-V4-Flash 包含总计 2840 亿（284B）个参数，其中每个 Token 激活 130 亿（13B）个参数。

DeepSeek-V4-Pro.

> **译**：DeepSeek-V4-Pro。

We set the number of Transformer layers to 61 and the hidden dimension dd to 7168. For the first two layers, we use HCA. For the subsequent layers, CSA and HCA are used in an interleaved manner. For CSA, we set the compression rate mm to 4, the number of indexer query heads nhIn_{h}^{I} to 64, the indexer head dimension cIc^{I} to 128, and the number of KV entries selected for sparse attention (i.e., attention top-k) to 1024. For HCA, we set the compression rate m′m^{\prime} to 128. For both CSA and HCA, we set the number of query heads nhn_{h} to 128, the head dimension cc to 512, and the query compression dimension dcd_{c} to 1536. The number of output projection groups gg is set to 16, and the dimension of each intermediate attention output dgd_{g} is set to 1024. For the additional branch of sliding window attention, the window size nwinn_{\text{win}} is set to 128. We employ MoE layers in all Transformer blocks, but use the Hash routing strategy for the first 3 MoE layers. Each MoE layer consists of 1 shared expert and 384 routed experts, where the intermediate hidden dimension of each expert is 3072. Among the routed experts, 6 experts will be activated for each token. The multi-token prediction depth is set to 1. As for mHC, the expansion factor nhcn_{\text{hc}} is set to 4, and the number of Sinkhorn-Knopp iterations tmaxt_{\text{max}} is set to 20. Under this configuration, DeepSeek-V4-Pro comprises 1.6T total parameters, of which 49B are activated for each token.

> **译**：我们将 Transformer 层数设为 61，隐藏维度 \(d\) 设为 7168。前两层采用 HCA，后续层则交替使用 CSA 和 HCA。对于 CSA，我们将压缩率 \(m\) 设为 4，索引器查询头数 \(n_{h}^{I}\) 设为 64，索引器头维度 \(c^{I}\) 设为 128，稀疏注意力（即注意力 top-k）选取的 KV 项数设为 1024。对于 HCA，我们将压缩率 \(m^{\prime}\) 设为 128。对于 CSA 和 HCA，我们将查询头数 \(n_{h}\) 设为 128，头维度 \(c\) 设为 512，查询压缩维度 \(d_{c}\) 设为 1536。输出投影组数 \(g\) 设为 16，每个中间注意力输出的维度 \(d_{g}\) 设为 1024。对于滑动窗口注意力的附加分支，窗口大小 \(n_{\text{win}}\) 设为 128。我们在所有 Transformer 块中都采用了 MoE 层，但前 3 个 MoE 层使用哈希路由（Hash routing）策略。每个 MoE 层由 1 个共享专家和 384 个路由专家组成，每个专家的中间隐藏维度为 3072。在路由专家中，每个 token 将激活 6 个专家。多 token 预测深度设为 1。至于 mHC，其扩展因子 \(n_{\text{hc}}\) 设为 4，Sinkhorn-Knopp 迭代次数 \(t_{\max}\) 设为 20。在此配置下，DeepSeek-V4-Pro 总共包含 1.6T 个参数，其中每个 token 激活 49B 个参数。

#### 4.2.2 Training Setups

DeepSeek-V4-Flash.

> **译**：DeepSeek-V4-Flash。

We employ the Muon optimizer (Jordan et al., 2024; Liu et al., 2025) for the majority of parameters, but use the AdamW optimizer (Loshchilov and Hutter, 2017) for the embedding module, the prediction head module, and the weights of all RMSNorm modules. For AdamW, we set its hyper-parameters to β1=0.9\beta_{1}=0.9, β2=0.95\beta_{2}=0.95, ε=10−20\varepsilon=10^{-20}, and weight​_​decay=0.1\mathrm{weight\_decay}=0.1. For Muon, we set the momentum to 0.95 and the weight decay to 0.1, and rescale the RMS of each update matrix to 0.18 for reutilization of the AdamW learning rate. We train DeepSeek-V4-Flash on 32T tokens, and as in DeepSeek-V3, we also employ a batch size scheduling strategy that increases the batch size (in tokens) from a small size to 75.5M and then keeps it at 75.5M during most of the training. The learning rate is linearly warmed up in the first 2000 steps, maintained at 2.7×10−42.7\times 10^{-4} for most of the training. Near the end of the training, we finally decay the learning rate to 2.7×10−52.7\times 10^{-5} following a cosine schedule. The training starts with a sequence length of 4K, and we gradually extend the training sequence length to 16K, 64K, and 1M. As for the setups of sparse attention, we first warmup the model with dense attention for the first 1T tokens, and introduce sparse attention at the sequence length of 64K and keep sparse attention during the rest of the training. When introducing attention sparsity, we first set a short stage to warm up the lightning indexer in CSA, and then train the model with sparse attention for most of the training. For auxiliary-loss-free load balancing, we set the bias update speed to 0.001. For the balance loss, we set its loss weight to 0.0001 to avoid extreme imbalance within single sequences. The MTP loss weight is set to 0.3 for most of the training, and to 0.1 upon the start of learning rate decay.

> **译**：我们对绝大部分参数采用 Muon 优化器（Jordan 等人，2024 年；Liu 等人，2025 年），但对嵌入模块、预测头模块以及所有 RMSNorm 模块的权重使用 AdamW 优化器（Loshchilov 和 Hutter，2017 年）。对于 AdamW，我们将其超参数设为 \(\beta_{1}=0.9\)、\(\beta_{2}=0.95\)、\(\varepsilon=10^{-20}\) 以及 \(\mathrm{weight\_decay}=0.1\)。对于 Muon，我们将动量设为 0.95，权重衰减设为 0.1，并将每个更新矩阵的 RMS 重新缩放为 0.18，以便复用 AdamW 的学习率。我们在 32T 个 token 上训练 DeepSeek-V4-Flash；与 DeepSeek-V3 类似，我们还采用了批大小调度策略，将批大小（以 token 计）从小幅提升至 75.5M，并在大部分训练过程中将其保持在 75.5M。学习率在前 2000 步中线性预热，在绝大部分训练期间维持在 \(2.7\times 10^{-4}\)。在训练接近尾声时，我们最终按照余弦调度将学习率衰减至 \(2.7\times 10^{-5}\)。训练从 4K 的序列长度开始，随后我们逐渐将训练序列长度扩展至 16K、64K 和 1M。至于稀疏注意力的设置，我们在前 1T 个 token 期间首先使用密集注意力对模型进行预热，在序列长度达到 64K 时引入稀疏注意力，并在其余训练过程中保持稀疏注意力。在引入注意力稀疏性时，我们首先设置一个短阶段来预热 CSA 中的闪电索引器（lightning indexer），然后在绝大部分训练中使用稀疏注意力训练模型。对于无辅助损失的负载均衡，我们将偏置更新速度设为 0.001。对于均衡损失，我们将其损失权重设为 0.0001，以避免单个序列内部出现极端不均衡。MTP 损失权重在绝大部分训练中设为 0.3，并在学习率开始衰减时设为 0.1。

DeepSeek-V4-Pro.

> **译**：DeepSeek-V4-Pro。

Except for specific values of hyper-parameters, the training setup of DeepSeek-V4-Pro is largely consistent with that of DeepSeek-V4-Flash. We employ the Muon optimizer for the majority of parameters, but use the AdamW optimizer for the embedding module, the prediction head module, and the weights of all RMSNorm modules. The hyper-parameters of AdamW and Muon are the same as those of DeepSeek-V4-Flash. We train DeepSeek-V4-Pro on 33T tokens, and also employ a batch size scheduling strategy, with the maximum batch size being 94.4M tokens. The learning rate scheduling strategy is largely the same as that of DeepSeek-V4-Flash, but the peak learning rate is set to 2.0×10−42.0\times 10^{-4} and the end learning rate is set to 2.0×10−52.0\times 10^{-5}. The training also starts with a sequence length of 4K, and the length is gradually extended to 16K, 64K, and 1M. Compared with DeepSeek-V4-Flash, DeepSeek-V4-Pro starts with a longer stage of dense attention, and the strategy of introducing sparse attention is the same as DeepSeek-V4-Flash, following a two-stage training method. For auxiliary-loss-free load balancing, we set the bias update speed to 0.001. For the balance loss, we set its loss weight to 0.0001 to avoid extreme imbalance within single sequences. The MTP loss weight is set to 0.3 for most of the training, and to 0.1 upon the start of learning rate decay.

> **译**：除特定超参数外，DeepSeek-V4-Pro 的训练设置与 DeepSeek-V4-Flash 大体一致。我们在绝大多数参数上采用 Muon 优化器，但在嵌入（embedding）模块、预测头（prediction head）模块以及所有 RMSNorm 模块的权重上使用 AdamW 优化器。AdamW 和 Muon 的超参数与 DeepSeek-V4-Flash 相同。我们在 33T 的 Token 上训练 DeepSeek-V4-Pro，并采用批次大小调度策略，最大批次大小为 94.4M Token。学习率调度策略与 DeepSeek-V4-Flash 大致相同，但峰值学习率设为 \(2.0 \times 10^{-4}\)，终止学习率设为 \(2.0 \times 10^{-5}\)。训练同样从 4K 的序列长度开始，并逐步扩展至 16K、64K 和 1M。与 DeepSeek-V4-Flash 相比，DeepSeek-V4-Pro 采用了更长的稠密注意力（dense attention）训练阶段，引入稀疏注意力（sparse attention）的策略则与 DeepSeek-V4-Flash 相同，遵循两阶段训练方法。对于无辅助损失（auxiliary-loss-free）的负载均衡，我们将偏置更新速度设为 0.001。对于平衡损失，将其损失权重设为 0.0001，以避免单序列内部出现极端的负载不均衡。在绝大多数训练过程中，MTP 损失权重设为 0.3，在学习率衰减开始时设为 0.1。

#### 4.2.3 Mitigating Training Instability

Training trillion-parameter MoE models presents significant stability challenges, and DeepSeek-V4 series are no exception. We encountered notable instability challenges during training. While simple rollbacks could temporarily restore the training state, they proved inadequate as a long-term solution because they do not prevent the recurrence of loss spikes. Empirically, we identified that the occurrence of spikes is consistently tied to outliers in the MoE layers, and the routing mechanism itself appears to exacerbate the emergence of these outliers. Therefore, we sought to tackle this issue from two dimensions: breaking the vicious cycle induced by routing, and directly suppressing anomalous values. Fortunately, we discovered two practical techniques that effectively maintain training stability. Although a comprehensive theoretical understanding of their underlying mechanisms remains an open question for now, we are sharing them openly to foster further exploration by the community.

> **译**：训练万亿参数的 MoE 模型面临着巨大的稳定性挑战，DeepSeek-V4 系列也不例外。我们在训练过程中遇到了显着的稳定性挑战。虽然简单的回滚（rollback）可以暂时恢复训练状态，但由于它们无法阻止损失尖峰（loss spikes）的再次发生，因此被证明不足以作为长期的解决方案。经验表明，尖峰的出现始终与 MoE 层中的异常值（outliers）紧密相关，而路由机制本身似乎也加剧了这些异常值的产生。因此，我们试图从两个维度来解决这个问题：打破由路由引起的恶性循环，以及直接抑制异常值。幸运的是，我们发现了两种切实可行的技术，能够有效维持训练稳定性。尽管对这些技术底层机制的全面理论理解目前仍是一个开放性问题，但我们仍将它们公开分享，以促进开源社区的进一步探索。

Anticipatory Routing.

> **译**：预判式路由（Anticipatory Routing）。

We found that decoupling the synchronous updates of the backbone network and the routing network significantly improves training stability. Consequently, at step tt, we use the current network parameters θt\theta_{t} for feature computation, but the routing indices are computed and applied using the historical network parameters θt−Δ​t\theta_{t-\Delta t}. In practice, to circumvent the overhead of loading model parameters twice, we fetch the data for step tt in advance at step t−Δ​tt-\Delta t. We "anticipatorily" compute and cache the routing indices to be used later at step tt, which is why we name this approach Anticipatory Routing. We also heavily optimized this at the infrastructure level. First, given that pre-computing the routing indices only requires a single forward pass over the data, we carefully orchestrated the pipeline execution and the overlapping of computation with Expert Parallelism (EP) communication, successfully bounding the additional wall-clock time overhead of Anticipatory Routing to approximately 20%. Second, we introduced an automatic detection mechanism that triggers a short rollback and activates Anticipatory Routing exclusively when a loss spike occurs; after operating in this mode for a certain period, the system reverts to standard training. Ultimately, this dynamic application allows us to avert loss spikes with negligible overall additional training overhead, all without compromising model performance.

> **译**：我们发现，将骨干网络与路由网络的同步更新进行解耦，可以显着提高训练稳定性。因此，在第 \(t\) 步时，我们使用当前的网络参数 \(\theta_t\) 进行特征计算，但路由索引（routing indices）则是使用历史网络参数 \(\theta_{t-\Delta t}\) 计算并应用的。在实践中，为了避免两次加载模型参数的开销，我们在第 \(t-\Delta t\) 步提前获取第 \(t\) 步的数据。我们“预判性”地计算并缓存随后将在第 \(t\) 步使用的路由索引，这也是我们将该方法命名为预判式路由（Anticipatory Routing）的原因。我们还在基础设施层面对此进行了深度优化。首先，鉴于预计算路由索引只需要对数据进行单次前向传播，我们精心编排了流水线执行以及计算与专家并行（EP）通信的重叠，成功将预判式路由带来的额外时钟时间开销控制在 20% 左右。其次，我们引入了一种自动检测机制，仅在发生损失尖峰时触发短暂的回滚并激活预判式路由；在以此模式运行一段时间后，系统会恢复为标准训练。最终，这种动态应用使我们能够以微乎其微的整体额外训练开销避免损失尖峰，且完全不损害模型性能。

SwiGLU Clamping.

> **译**：SwiGLU 截断（SwiGLU Clamping）。

In previous literature (Bello et al., 2017; Riviere et al., 2024), clamping has been explicitly utilized to constrain numerical ranges, thereby enhancing training stability. In our actual training runs, we empirically found that applying SwiGLU clamping (OpenAI, 2025) effectively eliminates outliers and substantially aids in stabilizing the training process, without compromising performance. Throughout the training of both DeepSeek-V4-Flash and DeepSeek-V4-Pro, we clamped the linear component of SwiGLU to the range of [−10,10][-10,10], while capping the upper bound of the gate component at 1010.

> **译**：在先前的文献（Bello 等，2017；Riviere 等，2024）中，截断已被明确用于约束数值范围，从而增强训练稳定性。在我们的实际训练运行中，经验表明，应用 SwiGLU 截断（OpenAI，2025）可有效消除异常值并大幅协助稳定训练过程，且不会损害性能。在 DeepSeek-V4-Flash 和 DeepSeek-V4-Pro 的整个训练过程中，我们将 SwiGLU 的线性分量截断在 \([-10, 10]\) 的范围内，同时将门控分量的上限设为 \(10\)。

### 4.3 Evaluations

#### 4.3.1 Evaluation Benchmarks

For the evaluation of the base models, we consider benchmarks spanning four key dimensions: world knowledge, language understanding and reasoning, coding and mathematics, and long-context processing.

> **译**：对于基础模型的评估，我们考虑涵盖四个关键维度的基准测试：世界知识、语言理解与推理、编程与数学，以及长文本处理。

World knowledge benchmarks include AGIEval (Zhong et al., 2023), C-Eval (Huang et al., 2023), CMMLU (Li et al., 2023) MMLU (Hendrycks et al., 2020), MMLU-Redux (Gema et al., 2024), MMLU-Pro (Wang et al., 2024b), MMMLU (OpenAI, 2024d), MultiLoKo (Hupkes and Bogoychev, 2025), Simple-QA verified (Haas et al., 2025), SuperGPQA (Du et al., 2025), FACTS Parametric (Cheng et al., 2025), and TriviaQA (Joshi et al., 2017).

> **译**：世界知识基准测试包括 AGIEval（Zhong 等，2023）、C-Eval（Huang 等，2023）、CMMLU（Li 等，2023）、MMLU（Hendrycks 等，2020）、MMLU-Redux（Gema 等，2024）、MMLU-Pro（Wang 等，2024b）、MMMLU（OpenAI，2024d）、MultiLoKo（Hupkes 和 Bogoychev，2025）、Simple-QA verified（Haas 等，2025）、SuperGPQA（Du 等，2025）、FACTS Parametric（Cheng 等，2025）以及 TriviaQA（Joshi 等，2017）。

Language understanding and reasoning benchmarks include BigBench Hard (BBH) (Suzgun et al., 2022), DROP (Dua et al., 2019), HellaSwag (Zellers et al., 2019), CLUEWSC (Xu et al., 2020), and WinoGrande (Sakaguchi et al., 2019).

> **译**：语言理解与推理基准测试包括 BigBench Hard (BBH)（Suzgun 等，2022）、DROP（Dua 等，2019）、HellaSwag（Zellers 等，2019）、CLUEWSC（Xu 等，2020）和 WinoGrande（Sakaguchi 等，2019）。

Coding and mathematical benchmarks include BigCodeBench (Zhuo et al., 2025), HumanEval (Chen et al., 2021), GSM8K (Cobbe et al., 2021), MATH (Hendrycks et al., 2021), MGSM (Shi et al., 2023), and CMath (Wei et al., 2023).

> **译**：编程与数学基准测试包括 BigCodeBench（Zhuo 等，2025）、HumanEval（Chen 等，2021）、GSM8K（Cobbe 等，2021）、MATH（Hendrycks 等，2021）、MGSM（Shi 等，2023）和 CMath（Wei 等，2023）。

Long context benchmarks include LongBench-V2 (Bai et al., 2025b).

> **译**：长文本基准测试包括 LongBench-V2（Bai 等，2025b）。

Table 1:  Comparison among DeepSeek-V3.2-Base, DeepSeek-V4-Flash-Base, and DeepSeek-V4-Pro-Base. All models are evaluated in our internal framework and share the same evaluation setting. Scores with a gap not exceeding 0.3 are considered to be at the same level. The highest score in each row is in bold font, and the second is underlined.

> **译**：表 1：DeepSeek-V3.2-Base、DeepSeek-V4-Flash-Base 与 DeepSeek-V4-Pro-Base 的对比。所有模型均在我们内部框架中进行评估，并采用相同的评测设置。差距不超过 0.3 的得分被认为处于同一水平。每行中的最高得分以粗体显示，第二高得分加下划线。

 |  | Benchmark (Metric) | # Shots | DeepSeek-V3.2 | DeepSeek-V4-Flash | DeepSeek-V4-Pro

 |  | Base | Base | Base

 |  | Architecture | - | MoE | MoE | MoE

 |  | # Activated Params | - | 37B | 13B | 49B

 |  | # Total Params | - | 671B | 284B | 1.6T

 | World Knowl. | AGIEval (EM) | 0-shot | 80.1 | 82.6 | 83.1

 | MMLU (EM) | 5-shot | 87.8 | 88.7 | 90.1

 | MMLU-Redux (EM) | 5-shot | 87.5 | 89.4 | 90.8

 | MMLU-Pro (EM) | 5-shot | 65.5 | 68.3 | 73.5

 | MMMLU (EM) | 5-shot | 87.9 | 88.8 | 90.3

 | C-Eval (EM) | 5-shot | 90.4 | 92.1 | 93.1

 | CMMLU (EM) | 5-shot | 88.9 | 90.4 | 90.8

 | MultiLoKo (EM) | 5-shot | 38.7 | 42.2 | 51.1

 | Simple-QA verified (EM) | 25-shot | 28.3 | 30.1 | 55.2

 | SuperGPQA (EM) | 5-shot | 45.0 | 46.5 | 53.9

 | FACTS Parametric (EM) | 25-shot | 27.1 | 33.9 | 62.6

 | TriviaQA (EM) | 5-shot | 83.3 | 82.8 | 85.6

 | Lang. & Reas. | BBH (EM) | 3-shot | 87.6 | 86.9 | 87.5

 | DROP (F1) | 1-shot | 88.2 | 88.6 | 88.7

 | HellaSwag (EM) | 0-shot | 86.4 | 85.7 | 88.0

 | WinoGrande (EM) | 0-shot | 78.9 | 79.5 | 81.5

 | CLUEWSC (EM) | 5-shot | 83.5 | 82.2 | 85.2

 | Code & Math | BigCodeBench (Pass@1) | 3-shot | 63.9 | 56.8 | 59.2

 | HumanEval (Pass@1) | 0-shot | 62.8 | 69.5 | 76.8

 | GSM8K (EM) | 8-shot | 91.1 | 90.8 | 92.6

 | MATH (EM) | 4-shot | 60.5 | 57.4 | 64.5

 | MGSM (EM) | 8-shot | 81.3 | 85.7 | 84.4

 | CMath (EM) | 3-shot | 92.6 | 93.6 | 90.9

 | Long Context | LongBench-V2 (EM) | 1-shot | 40.2 | 44.7 | 51.5

#### 4.3.2 Evaluation Results

In Table 1, we provide a detailed comparison of the base models for DeepSeek-V3.2, DeepSeek-V4-Flash, and DeepSeek-V4-Pro, all evaluated under a unified internal framework with strictly consistent settings.

> **译**：在表 1 中，我们对 DeepSeek-V3.2、DeepSeek-V4-Flash 和 DeepSeek-V4-Pro 的基础模型进行了详细对比，所有模型均在严格一致的统一内部框架下进行评估。

Comparing DeepSeek-V4-Flash-Base with DeepSeek-V3.2-Base reveals a compelling efficiency story. Despite utilizing a substantially smaller number of both activated and total parameters, DeepSeek-V4-Flash-Base outperforms DeepSeek-V3.2-Base across a wide array of benchmarks. This advantage is especially evident in world knowledge tasks and challenging long-context scenarios. These results underscore that architectural improvements, refined data quality, and training optimizations in DeepSeek-V4-Flash-Base yield superior performance even with a more compact parameter budget, effectively surpassing the larger DeepSeek-V3.2-Base on the majority of evaluations.

> **译**：将 DeepSeek-V4-Flash-Base 与 DeepSeek-V3.2-Base 进行对比，展现了一个引人注目的效率故事。尽管激活参数量和总参数量都显著更小，但 DeepSeek-V4-Flash-Base 在广泛的基准测试中均优于 DeepSeek-V3.2-Base。这一优势在世界知识任务和更具挑战性的长文本场景中尤为明显。这些结果凸显出，DeepSeek-V4-Flash-Base 中的架构改进、精炼的数据质量和训练优化，即使在更紧凑的参数预算下也能带来卓越的性能，在绝大多数评估中有效超越了更大的 DeepSeek-V3.2-Base。

Furthermore, DeepSeek-V4-Pro-Base demonstrates a further, decisive leap in capability, establishing near-universal dominance over both DeepSeek-V3.2-Base and DeepSeek-V4-Flash-Base. With improvements across almost all categories, DeepSeek-V4-Pro-Base reaches new performance highs among DeepSeek base models on the most demanding benchmarks. On knowledge-intensive evaluations, it delivers dramatic gains, while also substantially advancing long-context understanding. On most reasoning and code benchmarks, DeepSeek-V4-Pro-Base also exceeds both previous models. This comprehensive uplift confirms DeepSeek-V4-Pro-Base as the strongest foundation model in the DeepSeek series, outperforming its predecessors across the spectrum of knowledge, reasoning, coding, and long-context capabilities.

> **译**：此外，DeepSeek-V4-Pro-Base 展示了更进一步、决定性的能力跨越，对 DeepSeek-V3.2-Base 和 DeepSeek-V4-Flash-Base 实现了近乎普遍的统治。凭借在几乎所有类别上的提升，DeepSeek-V4-Pro-Base 在最严苛的基准测试中刷新了 DeepSeek 基础模型的性能高地。在知识密集型评估中，它实现了巨大的性能飞跃，同时大幅推进了长文本理解。在大多数推理和代码基准测试中，DeepSeek-V4-Pro-Base 也超越了前两款模型。这一全面的提升证实了 DeepSeek-V4-Pro-Base 作为 DeepSeek 系列中最强基础模型的地位，在知识、推理、编程和长文本能力的全方位谱系上超越了其前代产品。

## 5 Post-Training

### 5.1 Post-Training Pipeline

Following pre-training, we conducted a post-training phase to yield the final models of DeepSeek-V4 series. Although the training pipeline largely mirrored that of DeepSeek-V3.2, a critical methodological substitution was made: the mixed Reinforcement Learning (RL) stage was entirely replaced by On-Policy Distillation (OPD; Lu and Lab, 2025; Gu et al., 2024).

> **译**：预训练完成后，我们进行了后训练阶段，以产出 DeepSeek-V4 系列的最终模型。尽管训练流程在很大程度上沿用了 DeepSeek-V3.2，但采用了一个关键的方法论替代：混合强化学习（RL）阶段被完全替换为了策略内蒸馏（On-Policy Distillation, OPD；Lu and Lab, 2025；Gu et al., 2024）。

#### 5.1.1 Specialist Training

The development of domain specialists was conducted by adapting the DeepSeek-V3.2 training pipeline. Specifically, each model was sequentially optimized through an initial fine-tuning phase and subsequent Reinforcement Learning (RL) guided by domain-specific prompts and reward signals. For the RL stage, we implemented the Group Relative Policy Optimization (GRPO) algorithm, maintaining hyper-parameters closely aligned with our prior research (DeepSeek-AI, 2025a; DeepSeek-AI, 2025b).

> **译**：领域专家的开发是通过适配 DeepSeek-V3.2 训练流程进行的。具体而言，每个模型通过初始微调阶段以及由领域特定提示词和奖励信号引导的后续强化学习（RL）进行连续优化。在强化学习阶段，我们实现了群组相对策略优化（GRPO）算法，并使超参数与我们先前的研究保持高度一致（DeepSeek-AI, 2025a；DeepSeek-AI, 2025b）。

Reasoning Efforts.

> **译**：推理算力与努力。

It is widely recognized that a model’s performance on reasoning tasks is fundamentally governed by the computational effort expended. Consequently, we trained distinct specialist models under divergent RL configurations to facilitate the development of models optimized for varying reasoning capacities. As detailed in Table 2, DeepSeek-V4-Pro and DeepSeek-V4-Flash both support three specific reasoning effort modes. For each mode, we apply distinct length penalties and context windows during RL training, which results in varying output token lengths for reasoning. To integrate these distinct reasoning modes, we utilize specialized response formats demarcated by the <think> and </think> tokens. Furthermore, for the "Think Max" mode, we prepend a specific instruction to the beginning of the system prompt to guide the model’s reasoning process, as shown in Table 3.

> **译**：众所周知，模型在推理任务上的性能根本上取决于所消耗的计算算力。因此，我们在不同的 RL 配置下训练了不同的专家模型，以促进针对不同推理能力进行优化的模型的开发。如表 2 详细所示，DeepSeek-V4-Pro 和 DeepSeek-V4-Flash 均支持三种特定的推理努力模式。对于每种模式，我们在 RL 训练期间应用不同的长度惩罚和上下文窗口，从而产生不同的推理输出 Token 长度。为了整合这些不同的推理模式，我们利用了由 <think> 和 </think> 标记界定的专用响应格式。此外，对于“Think Max”模式，我们在系统提示词的开头前置了一条特定指令，以引导模型的推理过程，如表 3 所示。

Table 2: Comparison of three reasoning modes

> **译**：表 2：三种推理模式的对比。

 | Reasoning Mode | Characteristics | Typical Use Cases | Response Format

 | Non-think | Fast, intuitive responses based on habits or simple rules. | Routine daily tasks, emergency reactions, low-risk decisions. | </think> summary

 | Think High | Conscious logical analysis, slower but more accurate. | Complex problem-solving, planning, medium-risk decisions. | <think> thinking tokens </think> summary

 | Think Max | Push reasoning to its fullest extent. Slow but powerful. | Exploring the boundary of model reasoning capability. | 1. A special system prompt at the beginning.
2. <think> thinking tokens </think> summary

Table 3: Instruction injected into the system prompt for the "Think Max" mode. Generative Reward Model.

> **译**：表 3：“Think Max”模式注入系统提示词的指令。生成式奖励模型。

Typically, easy-to-verify tasks can be effectively optimized using simple rule-based verifiers or test cases. In contrast, hard-to-verify tasks traditionally rely on Reinforcement Learning from Human Feedback (RLHF), which necessitates extensive human annotation to train a scalar reward model. In the post-training phase of DeepSeek-V4 series, however, we dispense with these conventional scalar-based reward models. Instead, to address hard-to-verify tasks, we curate rubric-guided RL data and employ a Generative Reward Model (GRM) to evaluate policy trajectories. Crucially, we apply RL optimization directly to the GRM itself. In this paradigm, the actor network natively functions as the GRM, enabling the joint optimization of the model’s evaluative (judging) proficiency alongside its standard generative capabilities. By unifying these roles, the model’s internal reasoning capabilities are inherently fused into its evaluative process, resulting in highly robust scoring. Furthermore, this approach achieves superior performance with only a minimal set of diverse human annotations, as the model leverages its own logic to generalize across complex tasks.

> **译**：通常，易于验证的任务可以通过简单的基于规则的验证器或测试用例进行有效优化。相比之下，难于验证的任务传统上依赖于人类反馈强化学习（RLHF），这需要大量的人类标注来训练标量奖励模型。然而，在 DeepSeek-V4 系列的后训练阶段，我们摒弃了这些传统的基于标量的奖励模型。相反，为了应对难于验证的任务，我们策划了评分标准引导的 RL 数据，并采用生成式奖励模型（GRM）来评估策略轨迹。至关重要地，我们将 RL 优化直接应用于 GRM 本身。在这种范式中，Actor 网络原生充当 GRM，从而能够将模型的评估（评判）熟练度与其标准的生成能力进行联合优化。通过将这些角色统一起来，模型的内部推理能力被天然地融合到其评估过程中，从而产生极其稳健的评分。此外，该方法仅需极少量的多样化人类标注即可实现卓越的性能，因为模型利用自身的逻辑来泛化复杂的任务。

Table 4: Tool-call schema for DeepSeek-V4 series. Tool-Call Schema and Special Token.

> **译**：表 4：DeepSeek-V4 系列的工具调用架构。工具调用架构与特殊 Token。

Consistent with our previous version, we utilize a dedicated <think></think> tag to delineate the reasoning path. In DeepSeek-V4 series, we introduce a new tool-call schema that employs a special "|DSML|" token and utilizes an XML-based format for tool invocations, as demonstrated in Table 4. Our experiments demonstrate that the XML format effectively mitigates escaping failures and reduces tool-call errors, providing a more robust interface for model-tool interactions.

> **译**：与我们之前的版本一致，我们利用专用的 <think></think> 标签来划定推理路径。在 DeepSeek-V4 系列中，我们引入了一种新的工具调用架构，该架构采用特殊的“|DSML|”Token 并使用基于 XML 的格式进行工具调用，如表 4 所示。我们的实验表明，XML 格式有效地减轻了转义失败并减少了工具调用错误，为模型与工具的交互提供了更稳健的接口。

Figure 7:  Thinking management of DeepSeek-V4 series. Interleaved Thinking.

> **译**：图 7：DeepSeek-V4 系列的思考管理。交错思考。

DeepSeek-V3.2 introduced a context management strategy that retains reasoning traces across tool-result rounds but discards them upon the arrival of new user messages. While effective, this still caused unnecessary token waste in complex agentic workflows — each new user turn would flush all accumulated reasoning content, forcing the model to reconstruct its problem-solving state from scratch. Leveraging the expanded 1M-token context window of DeepSeek-V4 series, we further refine this mechanism to maximize the effectiveness of interleaved thinking in agentic environments:

> **译**：DeepSeek-V3.2 引入了一种上下文管理策略，该策略在多轮工具结果交互中保留推理痕迹，但在有新用户消息到达时将其丢弃。尽管有效，但这在复杂的 Agent 工作流中仍然会导致不必要的 Token 浪费 —— 每一个新的用户轮次都会清空所有累积的推理内容，迫使模型从头开始重建其问题求解状态。借助 DeepSeek-V4 系列扩展的 100 万 Token 上下文窗口，我们进一步优化了这一机制，以最大化交错思考在 Agent 环境中的有效性：

- •

Tool-Calling Scenarios. As illustrated in Figure 7(a), all reasoning content is fully preserved throughout the entire conversation. Unlike DeepSeek-V3.2, which discarded thinking traces upon each new user turn, DeepSeek-V4 series retain the complete reasoning history across all rounds, including across user message boundaries. This allows the model to maintain a coherent, cumulative chain of thought over long-horizon agent tasks.

> **译**：工具调用场景。如图 7(a) 所示，在整个对话过程中，所有推理内容都被完整保留。与 DeepSeek-V3.2 在每次新用户轮次时丢弃思考痕迹不同，DeepSeek-V4 系列在所有轮次中（包括跨越用户消息边界）都保留了完整的推理历史。这使得模型能够在长视野的 Agent 任务中维持连贯、累积的思维链。

- •

General Conversational Scenarios. As illustrated in Figure 7(b), the original strategy is preserved: reasoning content from previous turns is discarded when a new user message arrives, keeping the context concise for settings where persistent reasoning traces provide limited benefit.

> **译**：通用对话场景。如图 7(b) 所示，保留了原有策略：当有新用户消息到达时，先前轮次的推理内容将被丢弃，从而为持久推理痕迹带来的益处有限的场景保持上下文简洁。

As with DeepSeek-V3.2, agent frameworks that simulate tool interactions via user messages (e.g., Terminus) may not trigger the tool-calling context path and thus may not benefit from enhanced reasoning persistence. We continue to recommend non-think models for such architectures.

> **译**：与 DeepSeek-V3.2 一样，通过用户消息模拟工具交互的 Agent 框架（例如 Terminus）可能不会触发工具调用上下文路径，因此可能无法受益于增强的推理持久性。我们继续建议在此类架构中使用非思考（non-think）模型。

Table 5: Quick Instruction special tokens for auxiliary tasks.

> **译**：表 5：用于辅助任务的快速指令特殊 Token。

 | Special Token | Description | Format

 | <|action|> | Determines whether the user prompt requires a web search or can be answered directly. | ...<|User|>{prompt}<|Assistant|><think><|action|>

 | <|title|> | Generates a concise conversation title after the first assistant response. | ...<|Assistant|>{response}<|end_of_sentence|><|title|>

 | <|query|> | Generates search queries for the user prompt. | ...<|User|>{prompt}<|query|>

 | <|authority|> | Classifies the user prompt’s demand for source authoritativeness. | ...<|User|>{prompt}<|authority|>

 | <|domain|> | Identifies the domain of the user prompt. | ...<|User|>{prompt}<|domain|>

 | <|extracted_url|><|read_url|> | Determines whether each URL in the user prompt should be fetched and read. | ...<|User|>{prompt}<|extracted_url|>{url}<|read_url|>

Quick Instruction.

> **译**：快速指令。

In chatbot scenarios, a number of auxiliary tasks (e.g., determining whether to trigger a web search, intent recognition, etc.) must be executed before generating the response. Conventionally, these tasks are handled by a separate small model, requiring redundant prefilling since it cannot reuse the existing KV cache. To overcome this limitation, we introduce Quick Instruction. We append a set of dedicated special tokens directly to the input sequence, where each token corresponds to a specific auxiliary task. By directly reusing the already-computed KV cache, this mechanism completely avoids redundant prefilling and allows certain tasks, such as generating search queries and determining authority and domain, to be executed in parallel. Consequently, this approach significantly reduces the user-perceived time-to-first-token (TTFT) and eliminates the engineering overhead of maintaining and iterating an extra small model. The supported Quick Instruction tokens are summarized in Table 5.

> **译**：在聊天机器人场景中，许多辅助任务（例如确定是否触发网络搜索、意图识别等）必须在生成响应之前执行。传统上，这些任务由一个独立的轻量级模型处理，由于无法重用现有的 KV 缓存，这需要冗余的预填充（prefilling）。为了克服这一限制，我们引入了快速指令。我们在输入序列后直接追加了一组专用的特殊 Token，其中每个 Token 对应一个特定的辅助任务。通过直接重用已经计算好的 KV 缓存，该机制完全避免了冗余的预填充，并允许某些任务（例如生成搜索查询、确定权威性和领域）并行执行。因此，该方法显式减少了用户感知的首字延迟（TTFT），并消除了维护和迭代额外小型模型的工程开销。支持的快速指令 Token 总结如表 5 所示。

#### 5.1.2 On-Policy Distillation

After training multiple domain-specific experts via specialized fine-tuning and reinforcement learning, we employ multi-teacher On-Policy Distillation (OPD; Lu and Lab 2025; Gu et al. 2024) as the primary technique for merging expert capabilities into the final model. OPD has emerged as an effective post-training paradigm for efficiently transferring the knowledge and capabilities of domain experts to a single, unified model. This is achieved by having the student learn from the output distributions of teacher models on its own generated trajectories. Formally, given a set of NN expert models {πE1,πE2,…,πEN}\{\pi_{E_{1}},\pi_{E_{2}},\dots,\pi_{E_{N}}\}, the OPD objective function is defined as:

> **译**：通过专门的微调和强化学习训练了多个领域特定专家后，我们采用多教师策略内蒸馏（OPD；Lu and Lab 2025；Gu et al. 2024）作为将专家能力合并到最终模型中的核心技术。OPD 已成为一种高效的后训练范式，能够将领域专家的知识和能力高效迁移到单一的统一模型中。这是通过让学生模型从教师模型在其自身生成的轨迹上的输出分布中学习来实现的。形式化地，给定一组 \(N\) 个专家模型 \(\{\pi_{E_{1}},\pi_{E_{2}},\dots,\pi_{E_{N}}\}\)，OPD 目标函数定义为：

 |  | ℒOPD(θ)=∑i=1Nwi⋅DKL(πθ∥πEi).\mathcal{L}_{\text{OPD}}(\theta)=\sum_{i=1}^{N}w_{i}\cdot\text{D}_{\text{KL}}\left(\pi_{\theta}\parallel\pi_{E_{i}}\right). |  | (29)

In this formulation, wiw_{i} represents the assigned weight for each expert, typically determined by the relative importance of the expert. Computing the reverse KL loss DKL(πθ∥πEi)\text{D}_{\text{KL}}\left(\pi_{\theta}\parallel\pi_{E_{i}}\right) requires sampling training trajectories from the student πθ\pi_{\theta} to maintain on-policy learning. The underlying logic ensures that the unified policy πθ\pi_{\theta} selectively learns from the specialized expert relevant to the current task context (e.g., aligning with the mathematics expert for math reasoning tasks and the coding expert for programming tasks). Through this mechanism, the knowledge from physically distinct expert weights is consolidated into a unified parameter space via logits-level alignment, practically circumventing the performance degradation often encountered in traditional weight-merging or mixed RL techniques. In this stage, more than ten teacher models covering various domains are employed to distill a single student model.

> **译**：在该公式中，\(w_i\) 表示分配给每个专家的权重，通常由该专家的相对重要性决定。计算反向 KL 散度 \(D_{\text{KL}}(\pi_{\theta}\parallel\pi_{E_{i}})\) 需要从学生模型 \(\pi_{\theta}\) 中采样训练轨迹，以保持在线学习（on-policy learning）。其底层逻辑确保了统一策略 \(\pi_{\theta}\) 有选择性地从与当前任务上下文相关的专业专家处进行学习（例如，在数学推理任务中对齐数学专家，在编程任务中对齐代码专家）。通过这种机制，来自物理上独立的专家权重的知识通过 logits 级别的对齐被整合到统一的参数空间中，从而实际上避免了传统权重合并或混合 RL 技术中常遇到的性能退化。在此阶段，采用了涵盖各个领域的十多个教师模型来蒸馏出一个单一的学生模型。

In handling the above OPD objective, prior works usually simplify the full-vocabulary KL loss into a token-level KL estimate at each token position, and reuse RL framework by replacing sg​[log⁡πEi​(yt|x,y<t)πθ​(yt|x,y<t)]\texttt{sg}\big[\log\frac{\pi_{E_{i}}(y_{t}|x,y_{<t})}{\pi_{\theta}(y_{t}|x,y_{<t})}\big] (sg represents the stop gradient operation) as the per-token advantage estimate in the policy loss calculation. Although this approach is resource-efficient, it leads to high variance in gradient estimation and often causes training instability. Therefore, we adopt full-vocabulary logit distillation in our OPD. Preserving the complete logit distribution in calculating reverse KL loss yields more stable gradient estimates and ensures faithful distillation of the teachers’ knowledge. In the following subsection, we describe the engineering efforts that make full-vocabulary OPD feasible at scale.

> **译**：在处理上述 OPD 目标时，以往的工作通常将全词表 KL 散度简化为每个 token 位置处的 token 级别 KL 估计，并通过将 \(\text{sg}\big[\log\frac{\pi_{E_{i}}(y_{t}|x,y_{<t})}{\pi_{\theta}(y_{t}|x,y_{<t})}\big]\)（其中 \(\text{sg}\) 表示梯度停止操作）替换为策略损失计算中的每个 token 优势估计，来复用 RL 框架。尽管这种方法资源效率高，但它会导致梯度估计具有高方差，并经常引起训练不稳定。因此，我们在 OPD 中采用了全词表 logit 蒸馏。在计算反向 KL 散度时保留完整的 logit 分布可以产生更稳定的梯度估计，并确保对教师模型知识的忠实蒸馏。在接下来的小节中，我们将描述使大规模全词表 OPD 成为可能的工作。

### 5.2 Post-Training Infrastructures

Our post-training infrastructure is built upon the scalable framework developed for DeepSeek-V3.2. Specifically, we integrate the same distributed training stack described in Section 3.4 and the rollout engine introduced earlier for efficient auto-regressive sampling. Building on this foundation, we introduce the following principal enhancements in the present work. These designs enable efficient execution of ultra-long-context RL and OPD merging tasks involving over ten distinct teacher models, thereby substantially accelerating the iteration cycle for model releases.

> **译**：我们的后训练基础设施构建于为 DeepSeek-V3.2 开发的可扩展框架之上。具体而言，我们集成了 3.4 节中所述的相同分布式训练栈，以及前文引入的高效自回归采样 rollout 引擎。在此基础上，我们在当前工作中引入了以下主要增强功能。这些设计使得涉及十多个不同教师模型的超长上下文 RL 和 OPD 合并任务能够高效执行，从而大幅加速了模型发布的迭代周期。

#### 5.2.1 FP4 Quantization-Aware Training

To achieve inference acceleration and reducing memory traffic at deployment, we introduce Quantization-Aware Training (QAT) (Jacob et al., 2018) during the post-training stage, enabling the model, including those of teacher and reference models, to adapt to the precision degradation introduced by quantization. We apply FP4 (MXFP4) quantization (Rouhani et al., 2023) to two components: (1) MoE expert weights, which are a major source of GPU memory occupancy (OpenAI, 2025), and (2) the Query-Key (QK) path in the indexer of CSA, where QK activations are cached, loaded, and multiplied entirely in FP4, accelerating attention score computation in long-context scenarios. In addition, we further quantize the index scores I:,:I_{:,:} from FP32 to BF16 during this QAT process. This optimization achieves a 2×\times speedup for the top-k selector, while preserving a 99.7% recall rate of KV entries.

> **译**：为了在部署时实现推理加速并减少内存带宽消耗，我们在后训练阶段引入了量化感知训练（QAT）（Jacob 等人，2018年），使包括教师模型和参考模型在内的模型能够适应量化所带来的精度退化。我们将 FP4（MXFP4）量化（Rouhani 等人，2023年）应用於两个组件：（1）MoE 专家权重，这是 GPU 内存占用的主要来源（OpenAI，2025年）；以及（2）CSA 索引器中的 Query-Key（QK）路径，其中的 QK 激活值被完全缓存在 FP4 中、加载并相乘，从而在长上下文场景中加速注意力分数的计算。此外，在此 QAT 过程中，我们进一步将索引得分 \(I_{:,:}\) 从 FP32 量化为 BF16。这一优化在保持 KV 项 99.7% 的召回率的同时，使 top-k 选择器的速度提升了 2 倍。

For MoE expert weights, following the common practice of QAT, the FP32 master weights maintained by the optimizer are first quantized to FP4, then dequantized back to FP8 for computation. Notably, our FP4-to-FP8 dequantization is lossless. This is because FP8 (E4M3) has 2 additional exponent bits compared with FP4 (E2M1), offering a larger dynamic range. Consequently, as long as the ratio between the maximum and minimum scale factors of the FP4 sub-blocks (1×321\times 32 tiles) within each FP8 quantization block (128×128128\times 128 tiles) does not exceed a certain threshold, the fine-grained scale information can be fully absorbed by the extended dynamic range of FP8. We empirically verify that current weights satisfy this condition. This allows the entire QAT pipeline to fully reuse the existing FP8 training framework without any modification. In the backward pass, gradients are computed with respect to the same FP8 weights in the forward pass and directly propagated back to the FP32 master weights, equivalent to applying the Straight-Through Estimator (STE) through the quantization operation. This also avoids the need to re-quantize transposed weights.

> **译**：对于 MoE 专家权重，遵循 QAT 的常见做法，优化器维护的 FP32 主权重首先被量化为 FP4，然后反量化回 FP8 以进行计算。值得注意的是，我们的 FP4 到 FP8 反量化是无损的。这是因为与 FP4（E2M1）相比，FP8（E4M3）具有 2 个额外的指数位，提供了更大的动态范围。因此，只要每个 FP8 量化块（\(128\times 128\) 瓦片）内的 FP4 子块（\(1\times 32\) 瓦片）的最大和最小比例因子之间的比率不超过某个阈值，细粒度尺度信息就可以完全被 FP8 扩展的动态范围所吸收。我们通过实验验证了当前的权重满足这一条件。这使得整个 QAT 管道能够完全复用现有的 FP8 训练框架，而无需任何修改。在前向传播中使用的相同 FP8 权重下计算梯度，并在反向传播中直接传播回 FP32 主权重，这等同于通过量化操作应用直通估计器（STE）。这也避免了重新量化转置权重的需要。

During the inference and rollout phases of RL training, which do not involve backward passes, we directly use native FP4 quantized weights instead of simulated quantization. This ensures that model behavior during sampling is fully consistent with online deployment, while also reducing kernel memory loading for actual speedup and significantly lowering memory consumption. We process the QK path in the indexer of CSA similarly.

> **译**：在不涉及反向传播的 RL 训练推理和 rollout 阶段，我们直接使用原生 FP4 量化权重，而不是模拟量化。这确保了采样期间的模型行为与在线部署完全一致，同时也减少了实际加速所需的内核内存加载，并显著降低了内存消耗。我们以类似的方式处理 CSA 索引器中的 QK 路径。

#### 5.2.2 Efficient Teacher Scheduling for Full-Vocabulary OPD

Our framework supports full-vocabulary On-Policy Distillation (OPD) with an effectively unbounded number of teachers, each potentially comprising trillions of parameters. To enable this, all teacher weights are offloaded to a centralized distributed storage and are loaded on demand during the teacher forward pass with ZeRO-like parameter sharding to alleviate both I/O and DRAM pressure. Furthermore, naively materializing logits for a vocabulary size |V|>100​k|V|>100\text{k} across all teachers is prohibitive, even when spooled to disk. We address this by caching only the last-layer teacher hidden states in a centralized buffer during the forward pass. At training time, these cached states are retrieved and passed through the corresponding prediction head module to reconstruct the full logits on the fly. This design incurs negligible recomputation overhead while completely circumventing the memory burden associated with explicit logits materialization. To mitigate the GPU memory footprint of the teacher prediction head, we order training samples by teacher index during data dispatching. This arrangement ensures that each distinct teacher head is loaded only once per mini-batch and that at most one teacher head resides in device memory at any given time. All parameters and hidden state loading/offloading operations proceed asynchronously in the background, without blocking computation on the critical path. Finally, the exact KL divergences between teacher and student logits are computed using a specialized TileLang kernel, which accelerates the computation and curtails dynamic memory allocation.

> **译**：我们的框架支持具有实际上无限数量教师的全词表策略上蒸馏（OPD），每个教师可能包含数万亿个参数。为了实现这一点，所有教师权重都被卸载到集中的分布式存储中，并在教师前向传播期间按需加载，同时结合类 ZeRO 的参数分片以减轻 I/O 和 DRAM 压力。此外，即使在溢出到磁盘的情况下，在所有教师中为词表大小 \(|V|>100\text{k}\) 显式生成 logits 也是不可行的。我们通过在模型前向传播期间将最后一层教师隐藏状态缓存在集中式缓冲区中来解决这个问题。在训练时，检索这些缓存的状态并通过相应的预测头模块动态重构完整的 logits。该设计带来了可忽略不计的重新计算开销，同时完全避免了与显式 logits 生成相关的内存负担。为了减轻教师预测头的 GPU 内存占用，我们在数据调度期间按教师索引对训练样本进行排序。这种安排确保每个不同的教师头在每个 mini-batch 中只加载一次，并且在任何给定时间最多只有一个教师头驻留在设备内存中。所有参数和隐藏状态加载/卸载操作都在后台异步进行，不会阻塞关键路径上的计算。最后，使用专用的 TileLang 内核计算教师和学生 logits 之间的精确 KL 散度，这加速了计算并减少了动态内存分配。

#### 5.2.3 Preemptible and Fault-Tolerant Rollout Service

To maximize GPU resource utilization while enabling rapid hardware provisioning for high-priority tasks, our GPU cluster employs a cluster-wide preemptive task scheduler, where any running task may be preempted at any time. Also, hardware failures are prevalent in large-scale GPU clusters. To this end, we implement a preemptible and fault-tolerant LLM generation service for RL/OPD rollout.

> **译**：为了最大化 GPU 资源利用率，同时能够为高优先级任务快速进行硬件调配，我们的 GPU 集群采用全集群范围的抢占式任务调度器，其中任何运行中的任务随时可能被抢占。此外，硬件故障在大型 GPU 集群中屡见不鲜。为此，我们为 RL/OPD rollout 实现了一个可抢占且容错的 LLM 生成服务。

Specifically, we implement a token-granular Write-Ahead Log (WAL) for each generation request. Whenever a new token is generated for a request, we immediately append it to that request’s WAL. During preemption, we pause the inference engine and save the KV cache of unfinished requests. Upon resumption, we use the persisted WALs and saved KV cache to continue decoding. Even when a fatal hardware error occurs, we can re-run the prefill phase using the persisted tokens in WAL to reconstruct the KV cache.

> **译**：具体而言，我们为每个生成请求实现了一个 token 级预写日志（WAL）。每当为请求生成一个新 token 时，我们立即将其附加到该请求的 WAL 中。在抢占期间，我们暂停推理引擎并保存未完成请求的 KV cache。恢复时，我们使用持久化的 WAL 和保存的 KV cache 来继续解码。即使发生致命的硬件错误，我们也可以使用 WAL 中持久化的 token 重新运行预填充（prefill）阶段，以重建 KV cache。

Importantly, it is mathematically incorrect to regenerate unfinished requests from scratch, as this introduces length bias. Because shorter responses are more likely to survive interruption, regenerating from scratch makes the model more prone to producing shorter sequences whenever an interruption occurs. If the inference stack is batch-invariant and deterministic, this correctness issue could also be addressed by regenerating with a consistent seed for the pseudorandom number generator used in the sampler. However, this approach still incurs the extra cost of re-running the decoding phase, making it far less efficient than our token-granular WAL method.

> **译**：重要的是，从头重新生成未完成的请求在数学上是不正确的，因为这会引入长度偏置。由于较短的响应更有可能在中断中存活下来，因此从头重新生成会使模型在发生中断时更容易产生较短的序列。如果推理栈是批次不变且确定性的，这个问题也可以通过使用采样器中伪随机数生成器的一致种子来重新生成解决。然而，这种方法仍然会带来重新运行解码阶段的额外开销，其效率远低于我们基于 token 粒度的 WAL 方法。

#### 5.2.4 Scaling RL Framework for Million-Token Context

We introduce targeted optimizations for efficient RL and OPD on million-token sequences. During the rollout phase, we adopt a preemptible and fault-tolerant rollout service, detailed in Section 5.2.3. For the inference and training phase, we decompose the rollout data format into lightweight metadata and heavy per-token fields. During data dispatching, the metadata for the entire rollout data can be loaded to perform global shuffling and packing layout computation. Heavy per-token fields are loaded via a shared-memory data loader to eliminate intra-node data redundancy and are released immediately upon consumption at the mini-batch granularity, substantially reducing both CPU and GPU memory pressure. The number of on-device mini-batches is dynamically determined based on workload, allowing an efficient trade-off between computational throughput and I/O overlap.

> **译**：我们针对百万 token 序列的高效强化学习（RL）和在线偏好蒸馏（OPD）引入了有针对性的优化。在 rollout 阶段，我们采用了一个可抢占且容错的 rollout 服务，详见 5.2.3 节。在推理和训练阶段，我们将 rollout 数据格式分解为轻量级的元数据和重量级的每个 token 字段。在数据分发期间，可以加载整个 rollout 数据的元数据以执行全局混洗和打包布局计算。重量级 token 字段通过共享内存数据加载器加载，以消除节点内的数据冗余，并在以小批量（mini-batch）粒度消耗后立即释放，从而大幅降低 CPU 和 GPU 的内存压力。设备端的小批量数量根据工作负载动态确定，从而在计算吞吐量和 I/O 重叠之间实现高效的权衡。

#### 5.2.5 Sandbox Infrastructure for Agentic AI

To meet the diverse execution demands of agentic AI during post-training and evaluation, we build a production-grade sandbox platform, DeepSeek Elastic Compute (DSec). DSec comprises three Rust components — the API gateway (Apiserver), per-host agent (Edge), and the cluster monitor (Watcher) — that are interconnected by a custom RPC protocol and scale horizontally atop the 3FS distributed filesystem (DeepSeek-AI, 2025c). In production, a single DSec cluster manages hundreds of thousands of concurrent sandbox instances.

> **译**：为了满足智能体 AI（agentic AI）在后训练和评估过程中的多样化执行需求，我们构建了一个生产级沙箱平台——DeepSeek 弹性计算（DSec）。DSec 包含三个用 Rust 编写的组件——API 网关（Apiserver）、每台主机的代理（Edge）和集群监视器（Watcher），它们通过自定义的 RPC 协议互连，并在 3FS 分布式文件系统（DeepSeek-AI, 2025c）之上实现水平扩展。在生产环境中，单个 DSec 集群可管理数十万个并发沙箱实例。

The design of DSec is motivated by four observations: (1) agentic workloads are highly heterogeneous, spanning lightweight function calls to full software-engineering pipelines with diverse OS and security requirements; (2) environment images are numerous and large, yet must load quickly and support iterative customization; (3) high-density deployment demands efficient CPU and memory utilization; (4) sandbox lifecycles must coordinate with GPU training schedules, including preemption and checkpoint-based resumption. Based on these observations, we elaborate on the four core designs of DSec individually in the following.

> **译**：DSec 的设计动机源于四个观察结果：（1）智能体工作负载高度异构，涵盖轻量级函数调用到具有多样化操作系统和安全需求的完整软件工程流水线；（2）环境镜像数量众多且体积庞大，但必须能够快速加载并支持迭代定制；（3）高密度部署需要高效的 CPU 和内存利用率；（4）沙箱生命周期必须与 GPU 训练调度相协调，包括抢占和基于检查点的恢复。基于这些观察，我们在下文中分别详细阐述 DSec 的四个核心设计。

Four Execution Substrates Behind One Unified Interface.

> **译**：统一接口背后的四种执行基底。

DSec exposes a single Python SDK (libdsec) that abstracts four execution substrates. Function Call dispatches stateless invocations to a pre-warmed container pool, eliminating cold-start overhead. Container is fully Docker-compatible and leverages EROFS (Gao et al., 2019) on-demand loading for efficient image assembly. microVM, built on Firecracker (Agache et al., 2020), adds VM-level isolation for security-sensitive, high-density deployments. fullVM, built on QEMU (Bellard, 2005), supports arbitrary guest operating systems. All four share a common API surface — command execution, file transfer, and TTY access — and switching between them requires only a parameter change.

> **译**：DSec 提供了一个抽象了四种执行基底的单一 Python SDK（libdsec）。函数调用（Function Call）将无状态调用分派到预热的容器池中，消除了冷启动开销。容器（Container）完全兼容 Docker，并利用 EROFS（Gao 等人，2019）按需加载来实现高效的镜像组装。基于 Firecracker（Agache 等人，2020）构建的 microVM 为安全敏感的高密度部署添加了虚拟机级别的隔离。基于 QEMU（Bellard, 2005）构建的 fullVM 支持任意客户操作系统。这四种基底共享一个公用的 API 表面——命令执行、文件传输和 TTY 访问，并且在它们之间切换只需要更改一个参数。

Fast Image Loading via Layered Storage.

> **译**：通过分层存储实现快速镜像加载。

DSec reconciles fast startup with a large and growing corpus of environment images through layered, on-demand loading. For containers, base images and filesystem commits are stored as 3FS-backed readonly EROFS layers mounted directly into overlay lowerdirs. We keep file metadata readily available on the local disk at mount time; meanwhile, data blocks are fetched from 3FS upon request. For microVMs, DSec uses the overlaybd(Li et al., 2020) disk format: the read-only base layer resides on 3FS for cross-instance sharing, while writes go to a local copy-on-write layer. Such snapshots are chainable, facilitating efficient versioning and millisecond-scale resumption.

> **译**：DSec 通过分层的按需加载，兼顾了快速启动与庞大且不断增长的环境镜像库。对于容器，基础镜像和文件系统提交作为以 3FS 为后端的只读 EROFS 层存储，直接挂载到 overlay lowerdir 中。我们在挂载时将文件 metadata（元数据）保持在本地磁盘上可用；同时，数据块在请求时从 3FS 获取。对于 microVM，DSec 使用 overlaybd（李等人，2020）磁盘格式：只读基础层驻留在 3FS 上以供跨实例共享，而写操作则进入本地写时复制（copy-on-write）层。此类快照可链式组合，从而促进了高效的版本控制和毫秒级的恢复。

Density Optimizations Under Massive Concurrency.

> **译**：大规模并发下的密度优化。

To accommodate hundreds of thousands of sandboxes per cluster, DSec tackles two resource bottlenecks. First, it mitigates duplicate page-cache footprints in virtualized environments and applies memory reclamation to enable safe overcommitment. Second, it alleviates spinlock contention in the container runtime and therefore, reduces per-sandbox CPU overhead, significantly increasing per-host packing density.

> **译**：为了适应每个集群数十万个沙箱，DSec 解决了两个资源瓶颈。首先，它减轻了虚拟化环境中重复的页面缓存占用，并应用内存回收以实现安全的超额认购。其次，它缓解了容器运行时中的自旋锁（spinlock）争用，从而降低了每个沙箱的 CPU 开销，显著提高了每台主机的打包密度。

Trajectory Logging and Preemption-Safe Resumption.

> **译**：轨迹记录与防抢占安全恢复。

DSec maintains a globally ordered trajectory log for each sandbox, persistently recording every command invocation and its results. The trajectory serves three purposes: (1) client fast-forwarding — when a training task is preempted, sandbox resources are retained nonetheless; upon resumption, DSec replays cached results for previously completed commands, accelerating task recovery whilst also preventing errors from re-execution of non-idempotent operations; (2) fine-grained provenance — the origin and corresponding outcomes of each state change are traceable; (3) deterministic replay — any historical session can be faithfully reproduced from its trajectory.

> **译**：DSec 为每个沙箱维护一个全局有序的轨迹日志，持久记录每一次命令调用及其结果。该轨迹具有三个用途：（1）客户端快进——当训练任务被抢占时，沙箱资源依然保留；恢复时，DSec 会重放先前已完成命令的缓存结果，加速任务恢复，同时防止重新执行非幂等操作带来的错误；（2）细粒度出处——每个状态变化的来源和相应结果都是可追溯的；（3）确定性重放——任何历史会话都可以从其轨迹中忠实地重现。

### 5.3 Standard Benchmark Evaluation

#### 5.3.1 Evaluation Setup

Knowledge and Reasoning.

> **译**：知识与推理。

Knowledge and reasoning datasets include MMLU-Pro (Wang et al., 2024b), GPQA (Rein et al., 2023), Human Last Exam (Phan et al., 2025), Simple-QA Verified (Haas et al., 2025), Chinese-SimpleQA (He et al., 2024), LiveCodeBench-v6 (Jain et al., 2024), CodeForces (Internal Benchmark), HMMT 2026 Feb, Apex (Balunović et al., 2025), Apex Shortlist (Balunović et al., 2025), IMOAnswerBench (Luong et al., 2025), and PutnamBench (Tsoukalas et al., 2024).

> **译**：知识与推理数据集包括 MMLU-Pro（Wang 等人，2024b）、GPQA（Rein 等人，2023）、Human Last Exam（Phan 等人，2025）、Simple-QA Verified（Haas 等人，2025）、Chinese-SimpleQA（He 等人，2024）、LiveCodeBench-v6（Jain 等人，2024）、CodeForces（内部基准测试）、HMMT 2026 Feb、Apex（Balunović 等人，2025）、Apex Shortlist（Balunović 等人，2025）、IMOAnswerBench（Luong 等人，2025）和 PutnamBench（Tsoukalas 等人，2024）。

For code, we evaluate DeepSeek-V4 series on LiveCodeBench-v6 and an internal Codeforces benchmark. For Codeforces, we collect 14 Codeforces Division 1 contests comprising 114 problems (May 2025 - November 2025). The Elo rating is computed as follows. For each contest, we generate 32 candidate solutions per problem. For each problem independently, we sample 10 of these solutions without replacement and arrange them in a random order to form the submission sequence. Each submission is judged against a test suite constructed by domain experts. The score for a solved problem follows the penalty scheme of OpenAI (2025): the model receives the median score of human participants who solved the same problem with the same number of prior failed attempts. This yields a total contest score for each sampled submission sequence, which is then converted into a contest rank and subsequently into an estimated rating via the standard Codeforces rating system. The contest-level expected rating is defined as the expectation of this estimated rating over all possible random selections and orderings of the 10 submissions per problem. The model’s overall rating is the average of these contest-level expected ratings across all 14 contests.

> **译**：在代码方面，我们在 LiveCodeBench-v6 和内部 Codeforces 基准测试上评估了 DeepSeek-V4 系列。对于 Codeforces，我们收集了 14 场 Codeforces Division 1 竞赛，共包含 114 道题目（2025 年 5 月至 2025 年 11 月）。Elo 评级的计算方式如下。对于每场竞赛，我们为每个题目生成 32 个候选解。对于每个题目，我们独立地无放回地从中抽取 10 个解，并按随机顺序排列以形成提交序列。每个提交都会根据领域专家构建的测试套件进行评判。已解题目的得分遵循 OpenAI（2025）的罚分方案：模型获得以相同先前失败次数解决同一问题的真人参与者的中位数得分。这为每个抽样的提交序列产生了一个总竞赛得分，然后将其转换为竞赛排名，随后通过标准的 Codeforces 评级系统转换为估计评级。竞赛级别的期望评级定义为该估计评级在每个题目 10 个提交的所有可能随机选择和排序上的期望值。模型的总体评级是这 14 场竞赛中各个竞赛级期望评级的平均值。

For reasoning and knowledge tasks, we set the temperature to 1.0 and the context window to 8K, 128K, and 384K tokens for the Non-think, High, and Max modes, respectively. For math tasks (e.g., HMMT, IMOAnswerBench, Apex, and HLE), we evaluate using the following template: "{question}\nPlease reason step by step, and put your final answer within \boxed{}." For DeepSeek-V4-Pro-Max on math tasks, we use the following template to elicit deeper reasoning: "Solve the following problem. The problem may ask you to prove a statement, or ask for an answer. If finding an answer is required, you should come up with the answer, and your final solution should also be a rigorous proof of that answer being valid.\n\n{question}".

> **译**：对于推理与知识任务，我们将 Non-think、High 和 Max 模式下的温度（temperature）分别设为 1.0，上下文窗口分别设为 8K、128K 和 384K tokens。对于数学任务（例如 HMMT、IMOAnswerBench、Apex 和 HLE），我们采用以下模板进行评估：“{question}\nPlease reason step by step, and put your final answer within \boxed{}。”对于数学任务中的 DeepSeek-V4-Pro-Max，我们使用以下模板来激发更深层次的推理：“Solve the following problem. The problem may ask you to prove a statement, or ask for an answer. If finding an answer is required, you should come up with the answer, and your final solution should also be a rigorous proof of that answer being valid.\n\n{question}”。

For formal math tasks, we evaluate in an agentic setting on Lean v4.28.0-rc1 (Moura and Ullrich, 2021), with access to the Lean compiler and a semantic tactic search engine, running up to 500 tool calls with max reasoning effort. In addition, we evaluate a more compute-intensive pipeline in which candidate natural-language solutions are first generated and filtered by self-verification(Shao et al., 2025), and the retained solutions are then provided as guidance to a formal agent for proving the corresponding Lean statement. This design uses informal reasoning to improve exploration while preserving strict correctness through formal verification. A submission is counted as correct only if the strict verifier Comparator accepts it for both settings.

> **译**：对于形式化数学任务，我们在 Lean v4.28.0-rc1（Moura 和 Ullrich，2021）的智能体（agentic）设置下进行评估，允许调用 Lean 编译器和一个语义策略（tactic）搜索引擎，最多运行 500 次工具调用并具有最大的推理努力程度。此外，我们还评估了一个计算开销更大的流水线：首先通过自我验证（Shao 等人，2025）生成并过滤候选自然语言解法，然后将保留的解法作为指导提供给形式化智能体，以证明对应的 Lean 语句。这种设计利用非形式化推理来增强探索，同时通过形式化验证来保持严格的正确性。只有当严格验证器 Comparator 在这两种设置下均接受提交时，该提交才会被计为正确。

We have left some entries blank for K2.6 and GLM-5.1, as their APIs were too busy to return responses to our queries.

> **译**：由于 K2.6 和 GLM-5.1 的 API 过于繁忙，无法对我们的查询返回响应，因此我们将其部分条目留空。

1M-Token Context.

> **译**：1M-Token 上下文。

Since DeepSeek-V4 series supports 1M-token contexts, we evaluate model performance in a long context scenario by selecting OpenAI MRCR (OpenAI, 2024e) and CorpusQA (Lu et al., 2026) as the benchmarks. We re-evaluate Claude Opus 4.6 and Gemini 3.1 Pro on these tasks with the goal of standardizing the configuration across all models. We did not evaluate GPT-5.4 because its API failed to respond to a large portion of our queries.

> **译**：由于 DeepSeek-V4 系列支持 1M-token 上下文，我们通过选择 OpenAI MRCR（OpenAI，2024e）和 CorpusQA（Lu 等人，2026）作为基准，在长文本场景下评估模型性能。我们在这些任务上重新评估了 Claude Opus 4.6 和 Gemini 3.1 Pro，旨在标准化所有模型的配置。我们未评估 GPT-5.4，因为其 API 未能响应我们的大部分查询。

Agent.

Agent datasets include Terminal Bench 2.0 (Merrill et al., 2026), SWE-Verified (OpenAI, 2024b), SWE Multilingual (Yang et al., 2025), SWE-Pro (Deng et al., 2025), BrowseComp (Wei et al., 2025), the public evaluation set of MCPAtlas (Bandi et al., 2026), GDPval-AA (Patwardhan et al., 2025; AA, 2025), and Tool-Decathlon (Li et al., 2025).

> **译**：智能体数据集包括 Terminal Bench 2.0（Merrill 等人，2026）、SWE-Verified（OpenAI，2024b）、SWE Multilingual（Yang 等人，2025）、SWE-Pro（Deng 等人，2025）、BrowseComp（Wei 等人，2025）、MCPAtlas 的公开评估集（Bandi 等人，2026）、GDPval-AA（Patwardhan 等人，2025；AA, 2025）以及 Tool-Decathlon（Li 等人，2025）。

For code agent tasks (SWE-Verified, Terminal-Bench, SWE-Pro, SWE Multilingual), we evaluate DeepSeek-V4 series using an internally developed evaluation framework. This framework provides a minimal set of tools — a bash tool and a file-edit tool. The maximum number of interaction steps is set to 500, and the maximum context length is set to 512K tokens. Regarding Terminal-Bench 2.0, we acknowledge the environment-related issues noted by GLM-5.1. Nevertheless, we report our performance on the original Terminal-Bench 2.0 dataset for consistency. On the Terminal-Bench 2.0 Verified subset, DeepSeek-V4-Pro achieves a score of approximately 72.0.

> **译**：对于代码智能体任务（SWE-Verified、Terminal-Bench、SWE-Pro、SWE Multilingual），我们使用内部开发的评估框架对 DeepSeek-V4 系列进行评估。该框架提供了一组极简工具——一个 bash 工具和一个文件编辑工具。最大交互步数设为 500，最大上下文长度设为 512K tokens。关于 Terminal-Bench 2.0，我们承认 GLM-5.1 指出的环境相关问题。尽管如此，为了保持一致性，我们仍报告了在原始 Terminal-Bench 2.0 数据集上的性能。在 Terminal-Bench 2.0 Verified 子集上，DeepSeek-V4-Pro 取得了约 72.0 的得分。

For search agent tasks (BrowseComp, HLE w/ tool), we also use an in-house harness with websearch and Python tool, and set maximum interaction steps to 500 and the maximum context length to 512K tokens. For BrowseComp, we use the same discard-all context management strategy as DeepSeek-V3.2 (DeepSeek-AI, 2025b).

> **译**：对于搜索智能体任务（BrowseComp、带工具的 HLE），我们同样使用内置的评估 harness（包含网页搜索和 Python 工具），并将最大交互步数设为 500，最大上下文长度设为 512K tokens。对于 BrowseComp，我们采用了与 DeepSeek-V3.2（DeepSeek-AI，2025b）相同的全丢弃（discard-all）上下文管理策略。

#### 5.3.2 Evaluation Results

Table 6:  Comparison between DeepSeek-V4-Pro-Max and closed/open source models. "Max", "xHigh", and "High" denote reasoning effort. The best results are highlighted in bold; the second-best results are underlined.

> **译**：表 6：DeepSeek-V4-Pro-Max 与闭源/开源模型的对比。“Max”、“xHigh”和“High”表示推理努力程度。最佳结果以粗体高亮显示，次佳结果带下划线。

 |  | Benchmark (Metric) | Opus-4.6 | GPT-5.4 | Gemini-3.1-Pro | K2.6 | GLM-5.1 | DS-V4-Pro

 |  | Max | xHigh | High | Thinking | Thinking | Max

 | Knowledge & Reasoning | MMLU-Pro (EM) | 89.1 | 87.5 | 91.0 | 87.1 | 86.0 | 87.5

 | SimpleQA-Verified (Pass@1) | 46.2 | 45.3 | 75.6 | 36.9 | 38.1 | 57.9

 | Chinese-SimpleQA (Pass@1) | 76.4 | 76.8 | 85.9 | 75.9 | 75.0 | 84.4

 | GPQA Diamond (Pass@1) | 91.3 | 93.0 | 94.3 | 90.5 | 86.2 | 90.1

 | HLE (Pass@1) | 40.0 | 39.8 | 44.4 | 36.4 | 34.7 | 37.7

 | LiveCodeBench (Pass@1) | 88.8 | - | 91.7 | 89.6 | - | 93.5

 | Codeforces (Rating) | - | 3168 | 3052 | - | - | 3206

 | HMMT 2026 Feb (Pass@1) | 96.2 | 97.7 | 94.7 | 92.7 | 89.4 | 95.2

 | IMOAnswerBench (Pass@1) | 75.3 | 91.4 | 81.0 | 86.0 | 83.8 | 89.8

 | Apex (Pass@1) | 34.5 | 54.1 | 60.9 | 24.0 | 11.5 | 38.3

 | Apex Shortlist (Pass@1) | 85.9 | 78.1 | 89.1 | 75.5 | 72.4 | 90.2

 | Long | MRCR 1M (MMR) | 92.9 | - | 76.3 | - | - | 83.5

 | CorpusQA 1M (ACC) | 71.7 | - | 53.8 | - | - | 62.0

 | Agentic | Terminal Bench 2.0 (Acc) | 65.4 | 75.1 | 68.5 | 66.7 | 63.5 | 67.9

 | SWE Verified (Resolved) | 80.8 | - | 80.6 | 80.2 | - | 80.6

 | SWE Pro (Resolved) | 57.3 | 57.7 | 54.2 | 58.6 | 58.4 | 55.4

 | SWE Multilingual (Resolved) | 77.5 | - | - | 76.7 | 73.3 | 76.2

 | BrowseComp (Pass@1) | 83.7 | 82.7 | 85.9 | 83.2 | 79.3 | 83.4

 | HLE w/ tools (Pass@1) | 53.1 | 52.0 | 51.6 | 54.0 | 50.4 | 48.2

 | GDPval-AA (Elo) | 1619 | 1674 | 1314 | 1482 | 1535 | 1554

 | MCPAtlas Public(Pass@1) | 73.8 | 67.2 | 69.2 | 66.6 | 71.8 | 73.6

 | Toolathlon (Pass@1) | 47.2 | 54.6 | 48.8 | 50.0 | 40.7 | 51.8

Table 7:  Comparison among different sizes and modes of DeepSeek-V4 series. "Non-Think", "High", and "Max" denote reasoning effort.

> **译**：表 7：DeepSeek-V4 系列不同尺寸与模式之间的对比。“Non-Think”、“High”和“Max”表示推理努力程度。

 |  | Benchmark (Metric) | DeepSeek-V4-Flash | DeepSeek-V4-Pro

 |  | Non-Think | High | Max | Non-Think | High | Max

 | Knowledge & Reasoning | MMLU-Pro (EM) | 83.0 | 86.4 | 86.2 | 82.9 | 87.1 | 87.5

 | SimpleQA-Verified (Pass@1) | 23.1 | 28.9 | 34.1 | 45.0 | 46.2 | 57.9

 | Chinese-SimpleQA (Pass@1) | 71.5 | 73.2 | 78.9 | 75.8 | 77.7 | 84.4

 | GPQA Diamond (Pass@1) | 71.2 | 87.4 | 88.1 | 72.9 | 89.1 | 90.1

 | HLE (Pass@1) | 8.1 | 29.4 | 34.8 | 7.7 | 34.5 | 37.7

 | LiveCodeBench (Pass@1-COT) | 55.2 | 88.4 | 91.6 | 56.8 | 89.8 | 93.5

 | Codeforces (Rating) | - | 2816 | 3052 | - | 2919 | 3206

 | HMMT 2026 Feb (Pass@1) | 40.8 | 91.9 | 94.8 | 31.7 | 94.0 | 95.2

 | IMOAnswerBench (Pass@1) | 41.9 | 85.1 | 88.4 | 35.3 | 88.0 | 89.8

 | Apex (Pass@1) | 1.0 | 19.1 | 33.0 | 0.4 | 27.4 | 38.3

 | Apex Shortlist (Pass@1) | 9.3 | 72.1 | 85.7 | 9.2 | 85.5 | 90.2

 | Long | MRCR 1M(MMR) | 37.5 | 76.9 | 78.7 | 44.7 | 83.3 | 83.5

 | CorpusQA 1M(ACC) | 15.5 | 59.3 | 60.5 | 35.6 | 56.5 | 62.0

 | Agentic | Terminal Bench 2.0 (Acc) | 49.1 | 56.6 | 56.9 | 59.1 | 63.3 | 67.9

 | SWE Verified (Resolved) | 73.7 | 78.6 | 79.0 | 73.6 | 79.4 | 80.6

 | SWE Pro (Resolved) | 49.1 | 52.3 | 52.6 | 52.1 | 54.4 | 55.4

 | SWE Multilingual (Resolved) | 69.7 | 70.2 | 73.3 | 69.8 | 74.1 | 76.2

 | BrowseComp (Pass@1) | - | 53.5 | 73.2 | - | 80.4 | 83.4

 | HLE w/ tools (Pass@1) | - | 40.3 | 45.1 | - | 44.7 | 48.2

 | MCPAtlas Public (Pass@1) | 64.0 | 67.4 | 69.0 | 69.4 | 74.2 | 73.6

 | GDPval-AA (Elo) | - | - | 1395 | - | - | 1554

 | Toolathlon (Pass@1) | 40.7 | 43.5 | 47.8 | 46.3 | 49.0 | 51.8

The comparison of DeepSeek-V4-Pro-Max and other closed/open source models is presented in Table 6. Also, we evaluate different modes of DeepSeek-V4-Flash and DeepSeek-V4-Pro and show the results in Table 7.

> **译**：DeepSeek-V4-Pro-Max 与其他闭源/开源模型的对比呈现在表 6 中。此外，我们评估了 DeepSeek-V4-Flash 和 DeepSeek-V4-Pro 的不同模式，并在表 7 中展示了结果。

Practical Regime

> **译**：实用区间（Practical Regime）

Putnam-200 Pass@8 with minimal tools

> **译**：Putnam-200 Pass@8（配备极简工具）
and bounded sampling.

> **译**：与有界采样。

Frontier Regime

> **译**：前沿区间（Frontier Regime）

Putnam-2025 with hybrid formal-informal reasoning and substantial compute scaling.

> **译**：Putnam-2025（结合混合形式-非形式化推理与大量的算力扩展）。

Figure 8: Formal reasoning under practical and frontier regimes. Left: Putnam-200 Pass@8 evaluates a fixed random subset of PutnamBench (Tsoukalas et al., 2024) following the setup introduced by Seed-Prover; all models are tested on the same problem set. We follow the Seed-Prover protocol but replace proprietary search tools with the open-source LeanExplore (Asher, 2025), yielding a lightweight setting with minimal agent tools and bounded sampling. Right: Putnam-2025 probes the frontier of mathematical reasoning in a scaled hybrid formal-informal regime, where informal reasoning is combined with formal verification to expose gaps and improve rigor; DeepSeek-V4 reaches a proof-perfect 120/120.Knowledge.

> **译**：图 8：实用与前沿区间下的形式化推理。左图：Putnam-200 Pass@8 遵循 Seed-Prover 引入的设置，评估 PutnamBench（Tsoukalas 等人，2024）的一个固定随机子集；所有模型均在相同的问题集上进行测试。我们遵循 Seed-Prover 协议，但用开源的 LeanExplore（Asher，2025）替代了专有搜索工具，从而实现了配备极简智能体工具和有界采样的轻量级设置。右图：Putnam-2025 在扩展的混合形式-非形式化区间内探究数学推理的前沿，其中非形式化推理与形式化验证相结合，以暴露漏洞并提高严谨性；DeepSeek-V4 达到了完美证明的 120/120。知识。

In the evaluation of general world knowledge, DeepSeek-V4-Pro-Max, the maximum reasoning effort mode of DeepSeek-V4-Pro, establishes a new state-of-the-art among open-source large language models. As demonstrated by the SimpleQA-Verified, DeepSeek-V4-Pro-Max significantly outperforms all existing open-source baselines by a margin of 20 absolute percentage points. Despite these advances, it currently trails the leading proprietary model, Gemini-3.1-Pro. In the domain of educational knowledge and reasoning, DeepSeek-V4-Pro-Max marginally outperforms Kimi and GLM across the MMLU-Pro, GPQA, and HLE benchmarks, although it lags behind leading proprietary models. Broadly, DeepSeek-V4-Pro-Max marks a significant milestone in enhancing the world knowledge capabilities of open-source models.

> **译**：在通用世界知识的评估中，DeepSeek-V4-Pro-Max（DeepSeek-V4-Pro 的最大推理努力程度模式）在开源大语言模型中树立了新的 SOTA（技术最高水平）。正如 SimpleQA-Verified 所证明的那样，DeepSeek-V4-Pro-Max 以绝对百分比高出 20 个百分点的优势显著超越了所有现有的开源基线。尽管取得了这些进展，但它目前仍落后于领先的闭源模型 Gemini-3.1-Pro。在教育知识与推理领域，DeepSeek-V4-Pro-Max 在 MMLU-Pro、GPQA 和 HLE 基准测试中略微优于 Kimi 和 GLM，尽管它仍落后于领先的闭源模型。总的来说，DeepSeek-V4-Pro-Max 标志着提升开源模型世界知识能力的一个重要里程碑。

In addition, a significant performance gap exists between DeepSeek-V4-Flash and DeepSeek-V4-Pro on knowledge-based tasks; this is anticipated, as larger parameter counts facilitate greater knowledge retention during pre-training. Notably, both models demonstrate improved results on knowledge benchmarks when allocated higher reasoning effort.

> **译**：此外，DeepSeek-V4-Flash 与 DeepSeek-V4-Pro 在基于知识的任务上存在显著的性能差距；这是预料之中的，因为更大的参数量有利于在预训练期间实现更好的知识保留。值得注意的是，当分配更高的推理努力程度时，这两个模型在知识基准测试中均表现出改进的结果。

Reasoning.

DeepSeek-V4-Pro-Max outperforms all prior open models across reasoning benchmarks, and matches state-of-the-art closed models on many metrics, while the smaller DeepSeek-V4-Flash-Max also surpasses the previous best open-source model, K2.6-Thinking, on code and math reasoning tasks. Meanwhile, DeepSeek-V4-Pro and DeepSeek-V4-Flash excel in coding competitions. According to our evaluation, their performance is comparable to GPT-5.4, making this the first time an open model has matched a closed model on this task. On the Codeforces leaderboard, DeepSeek-V4-Pro-Max currently ranks 23rd among human candidates. DeepSeek-V4 also demonstrates strong performance on formal mathematical task under both agentic and compute-intensive settings. Under an agentic setup, it achieves state-of-the-art results, shown in Figure 8, outperforming prior models such as Seed Prover (Chen et al., 2025). With a more compute-intensive pipeline, performance further improves, surpassing systems including Aristotle(Achim et al., 2025) and matching the best known results under this setting.

> **译**：DeepSeek-V4-Pro-Max 在所有推理基准测试中均超越了以往的开源模型，并在许多指标上与最先进的闭源模型相媲美，而较小的 DeepSeek-V4-Flash-Max 在代码和数学推理任务上也超越了此前表现最佳的开源模型 K2.6-Thinking。同时，DeepSeek-V4-Pro 和 DeepSeek-V4-Flash 在编程竞赛中表现出色。根据我们的评估，它们的性能与 GPT-5.4 相当，这是开源模型首次在该任务上与闭源模型相匹配。在 Codeforces 排行榜上，DeepSeek-V4-Pro-Max 目前在人类选手中排名第 23 位。DeepSeek-V4 在智能体和算力密集型设置下的形式化数学任务中也表现出强劲的性能。在智能体设置下，它取得了如图 8 所示的最先进结果，超越了诸如 Seed Prover（Chen 等人，2025）等先前的模型。通过计算开销更大的流水线，性能得到了进一步提升，超越了包括 Aristotle（Achim 等人，2025）在内的系统，并在该设置下达到了已知的最佳结果。

Agent.

The DeepSeek-V4 series demonstrates strong agent performance in evaluations. For code agent tasks, DeepSeek-V4-Pro achieves results comparable to K2.6 and GLM-5.1, though all these open models still lag behind their closed-source counterparts. DeepSeek-V4-Flash underperforms DeepSeek-V4-Pro on coding tasks, particularly on Terminal Bench 2.0. A similar trend is observed across other agent evaluations. It is worth noting that DeepSeek-V4-Pro performs well on MCPAtlas and Toolathlon—two evaluation test sets that include a wide range of tools and MCP services—indicating that our model has excellent generalization capability and does not perform well only on internal frameworks.

> **译**：DeepSeek-V4 系列在各项评测中展现出了强劲的智能体（Agent）性能。在代码智能体任务上，DeepSeek-V4-Pro 的表现与 K2.6 和 GLM-5.1 相当，不过所有这些开源模型与闭源同类产品相比仍有差距。DeepSeek-V4-Flash 在代码任务上的表现逊于 DeepSeek-V4-Pro，尤其是在 Terminal Bench 2.0 上。在其他智能体评测中也观察到了类似的趋势。值得一提的是，DeepSeek-V4-Pro 在包含广泛工具和 MCP 服务的两个评测测试集 MCPAtlas 和 Toolathlon 上表现优异，这表明我们的模型具有出色的泛化能力，并非仅在内部框架上表现出色。

Figure 9:  DeepSeek-V4 series performance on the MRCR task. 1M-Token Context.

> **译**：图 9：DeepSeek-V4 系列在 MRCR 任务上的性能。1M 字节（Token）上下文。

DeepSeek-V4-Pro outperforms Gemini-3.1-Pro on the MRCR task, which measures in-context retrieval, but remains behind Claude Opus 4.6. As illustrated in Figure 9, retrieval performance remains highly stable within a 128K context window. While a performance degradation becomes visible beyond the 128K mark, the model’s retrieval capabilities at 1M tokens remain remarkably strong compared to both proprietary and open-source counterparts. Unlike MRCR, CorpusQA is similar to real scenarios. The evaluation results also indicate that DeepSeek-V4-Pro is better than Gemini-3.1-Pro.

> **译**：DeepSeek-V4-Pro 在衡量上下文检索能力的 MRCR 任务上优于 Gemini-3.1-Pro，但仍落后于 Claude Opus 4.6。如图 9 所示，在 128K 上下文窗口内，检索性能保持高度稳定。尽管在超出 128K 标记后性能出现明显下降，但与专有模型和开源同类模型相比，该模型在 1M 长度时的检索能力依然表现得极为强劲。与 MRCR 不同，CorpusQA 更接近真实场景。评测结果还表明，DeepSeek-V4-Pro 优于 Gemini-3.1-Pro。

Figure 10:  HLE and Terminal Bench 2.0 performance by reasoning effort. “None” indicates Non-think mode, and “Speciale” indicates DeepSeek-V3.2-Speciale model. Reasoning Effort.

> **译**：图 10：不同推理努力程度下的 HLE 与 Terminal Bench 2.0 性能。“None”表示非思考模式，“Speciale”表示 DeepSeek-V3.2-Speciale 模型。推理努力程度。

As shown in Table 7, the Max mode, which employs longer contexts and reduced length penalties in RL, outperforms the High mode on the most challenging tasks. Figure 10 presents a comparison of performance and cost among DeepSeek-V4-Pro, DeepSeek-V4-Flash, and DeepSeek-V3.2 on representative reasoning and agentic tasks. By scaling test-time compute, DeepSeek-V4 series achieve substantial improvements over the predecessor. Furthermore, on reasoning tasks like HLE, DeepSeek-V4-Pro demonstrates higher token efficiency than DeepSeek-V3.2.

> **译**：如表 7 所示，在强化学习（RL）中采用更长上下文和降低长度惩罚的 Max 模式，在最具挑战性的任务上优于 High 模式。图 10 展示了 DeepSeek-V4-Pro、DeepSeek-V4-Flash 和 DeepSeek-V3.2 在具有代表性的推理和智能体任务上的性能与成本对比。通过扩展测试时计算（test-time compute），DeepSeek-V4 系列较前代产品实现了显著提升。此外，在 HLE 等推理任务上，DeepSeek-V4-Pro 表现出比 DeepSeek-V3.2 更高的标记效率。

### 5.4 Performance on Real-World Tasks

Standardized benchmarks often struggle to capture the complexities of diverse, real-world tasks, creating a gap between test results and actual user experience. To bridge this, we have developed proprietary internal metrics that prioritize real-world usage patterns over traditional benchmarks. This approach ensures that our optimizations translate into tangible benefits. Our evaluation framework specifically targets the primary use cases of the DeepSeek API and Chatbot, aligning model performance with practical demands.

> **译**：标准化基准测试往往难以捕捉多样化、现实世界任务的复杂性，从而在测试结果与实际用户体验之间造成了鸿沟。为了弥合这一差距，我们开发了专有的内部指标，优先考虑实际使用模式而非传统基准。这种方法确保了我们的优化能够转化为切实的收益。我们的评测框架专门针对 DeepSeek API 和 Chatbot 的主要用例，使模型性能与实际需求保持一致。

#### 5.4.1 Chinese Writing

One of the primary use cases for DeepSeek is Chinese writing. We conducted a rigorous evaluation on functional writing and creative writing. Table 12 presents a pairwise comparison between DeepSeek-V4-Pro and Gemini-3.1-Pro on functional writing tasks. These tasks consist of common daily writing queries, where prompts are typically concise and straightforward. Gemini-3.1-Pro was selected as the baseline, as it stands as the top-performing external model for Chinese writing in our evaluations. The results indicate that DeepSeek-V4-Pro outperforms the baseline with an overall win rate of 62.7% versus 34.1%; this is primarily because Gemini occasionally allows its inherent stylistic preferences to override the user’s explicit requirements in Chinese writing scenarios.

> **译**：DeepSeek 的主要用例之一是中文写作。我们对应用文写作和创意写作进行了严格的评测。表 12 展示了 DeepSeek-V4-Pro 与 Gemini-3.1-Pro 在应用文写作任务上的成对比较（pairwise comparison）。这些任务由常见的日常写作查询组成，提示词通常简洁明了。Gemini-3.1-Pro 被选作基线，因为在我们评测中它是中文写作表现最好的外部模型。结果表明，DeepSeek-V4-Pro 优于基线，总体胜率为 62.7% 对 34.1%；这主要是因为 Gemini 在中文写作场景中偶尔会让其固有的风格偏好覆盖用户的明确要求。

Table 13 presents the creative writing comparison, which is evaluated along two axes: instruction following and writing quality. Compared with Gemini-3.1-Pro, DeepSeek-V4-Pro achieves a 60.0% win rate in instruction following and 77.5% in writing quality, demonstrating a marginal improvement in instruction following and a substantial gain in writing quality. Although DeepSeek-V4-Pro yields superior results in aggregate user case analysis, an evaluation restricted to the most challenging prompts — specifically those involving high-complexity constraints or multi-turn scenarios — reveals that Claude Opus 4.5 retains a performance advantage over DeepSeek-V4-Pro. As shown in Table 14, Claude Opus 4.5 achieves a 52.0% win rate versus 45.9%.

> **译**：表 13 展示了创意写作的对比，评测维度为两个轴：指令遵循和写作质量。与 Gemini-3.1-Pro 相比，DeepSeek-V4-Pro 在指令遵循上达到了 60.0% 的胜率，在写作质量上达到了 77.5%，这表明指令遵循有微幅提升，而写作质量则有大幅增益。尽管 DeepSeek-V4-Pro 在聚合用户案例分析中产出了更优的结果，但仅针对最具挑战性的提示词（特别是涉及高复杂度约束或多轮场景的提示词）进行的评测表明，Claude Opus 4.5 仍然对 DeepSeek-V4-Pro 保持性能优势。如表 14 所示，Claude Opus 4.5 的胜率为 52.0%，而 DeepSeek-V4-Pro 为 45.9%。

#### 5.4.2 Search

Search-augmented question answering is a core capability of the DeepSeek chatbot. On the DeepSeek web and app, the "non-think" mode employs Retrieval-Augmented Search (RAG), whereas the "thinking" mode utilizes agentic search.

> **译**：搜索增强问答（Search-augmented question answering）是 DeepSeek 聊天机器人的核心能力。在 DeepSeek 网页端和应用中，“非思考”模式采用检索增强搜索（RAG），而“思考”模式则利用智能体搜索。

Retrieval Augmented Search.

> **译**：检索增强搜索。

We conducted a pairwise evaluation comparing DeepSeek-V4-Pro and DeepSeek-V3.2 across both objective and subjective Q&A categories. As presented in Table 11, DeepSeek-V4-Pro outperforms DeepSeek-V3.2 by a substantial margin, demonstrating a consistent advantage across both categories. The most pronounced gains are observed in single-value search and planning & strategy tasks, suggesting that DeepSeek-V4-Pro excels at locating precise factual answers and synthesizing structured plans from retrieved context. However, DeepSeek-V3.2 remains relatively competitive on comparison and recommendation tasks, indicating potential room for improvement for DeepSeek-V4-Pro in scenarios requiring balanced, multi-perspective reasoning over search results.

> **译**：我们对 DeepSeek-V4-Pro 和 DeepSeek-V3.2 在客观和主观问答类别中进行了成对评测。如表 11 所示，DeepSeek-V4-Pro 大幅领先于 DeepSeek-V3.2，在两个类别中均表现出持续的优势。最明显的增益出现在单值搜索以及规划和策略任务中，这表明 DeepSeek-V4-Pro 擅长从检索到的上下文中定位准确的事实答案并综合出结构化计划。然而，DeepSeek-V3.2 在比较和推荐任务上依然保持了相对的竞争力，这表明 DeepSeek-V4-Pro 在需要对搜索结果进行平衡、多视角推理的场景中仍有提升空间。

Agentic Search.

> **译**：智能体搜索。

Unlike standard RAG, agentic search empowers the model to iteratively invoke search and fetch tools per query, significantly enhancing overall search performance. For the thinking mode in DeepSeek-Chat, we optimized the agentic search function to maximize response accuracy within a predefined "thinking budget". As shown in Table 9, agentic search consistently outperforms RAG, particularly on complex tasks. Furthermore, its cost remains highly efficient, with agentic search being only marginally more expensive than standard RAG (see Table 10).

> **译**：与标准 RAG 不同，智能体搜索赋予模型针对每个查询迭代调用搜索和获取工具的能力，从而显著提升了总体搜索性能。对于 DeepSeek-Chat 中的思考模式，我们优化了智能体搜索功能，以便在预定义的“思考预算”内最大化响应准确率。如表 9 所示，智能体搜索始终优于 RAG，尤其是在复杂任务上。此外，其成本依然保持在高度高效的水平，智能体搜索的成本仅比标准 RAG 略高一点（参见表 10）。

#### 5.4.3 White-Collar Task

To rigorously evaluate the model’s utility in sophisticated enterprise productivity scenarios, we constructed a comprehensive suite of 30 advanced Chinese professional tasks. These workflows deliberately encompass high-level cognitive demands, including in-depth information analysis, comprehensive document generation, and nuanced document editing, spanning a diverse spectrum of 13 critical industries (e.g., finance, education, law, and technology). The evaluation was conducted within an in-house agent harness equipped with basic tools, including Bash and web search.

> **译**：为了严格评估模型在复杂企业生产力场景中的实用性，我们构建了一套包含 30 个高级中文专业任务的综合评测集。这些工作流刻意涵盖了高层认知需求，包括深入的信息分析、全面的文档生成以及细致的文档编辑，横跨金融、教育、法律和科技等 13 个关键行业。评测是在配备了 Bash 和网页搜索等基础工具的内部智能体框架内进行的。

Given the open-ended nature of these tasks, automated metrics usually fall short in capturing the nuances of a high-quality response. Therefore, we conducted human evaluations to compare the performance of DeepSeek-V4-Pro-Max against Opus-4.6-Max. Annotators blindly assessed the model outputs across four dimensions:

> **译**：鉴于这些任务的开放式性质，自动化指标通常难以捕捉高质量响应的细微差别。因此，我们进行了人工评测，以比较 DeepSeek-V4-Pro-Max 与 Opus-4.6-Max 的性能。标注人员在四个维度上对模型输出进行了盲测评估：

- •

Task Completion: Whether the core problem was successfully resolved.

> **译**：任务完成度：核心问题是否成功解决。

- •

Instruction Following: Adherence to specific constraints and directives.

> **译**：指令遵循：对特定约束和指令的遵守程度。

- •

Content Quality: Factual accuracy, logical coherence, and professional tone.

> **译**：内容质量：事实准确性、逻辑连贯性以及专业语调。

- •

Formatting Aesthetics: Layout readability and visual presentation.

> **译**：排版美观度：布局可读性与视觉呈现。

As illustrated in Figure 12, DeepSeek-V4-Pro-Max outperforms Opus-4.6-Max on diverse Chinese white-collar tasks, achieving an impressive non-loss rate of 63%, and demonstrating consistent advantages across analysis, generation, and editing tasks. The detailed dimension scores shown in Figure 12 highlight the model’s primary strengths in Task Completion and Content Quality. Specifically, DeepSeek-V4-Pro-Max proactively anticipates implicit user intents by frequently providing supplementary insights and self-verification steps. It also excels in long-form generation, delivering in-depth, coherent narratives rather than relying on the overly simplistic bullet points frequently produced by Opus-4.6-Max. Additionally, the model strictly conforms to formal professional conventions, such as standardized Chinese hierarchical numbering. However, in terms of Instruction Following, it occasionally overlooks specific formatting constraints and slightly trails Opus. Furthermore, the model is less proficient at condensing extensive text inputs into succinct summaries. Finally, its Formatting Aesthetics still have substantial room for improvement regarding the overall visual design of presentation slides. Figure 13, 14, and 15 present several test cases; due to the extensive length of certain outputs, only partial pages are displayed.

> **译**：如图 12 所示，DeepSeek-V4-Pro-Max 在多样化的中文白领任务上超越了 Opus-4.6-Max，实现了高达 63% 的无损率，并在分析、生成和编辑任务中展现出一致的优势。图 12 中展示的详细维度得分突显了该模型在任务完成度和内容质量方面的核心优势。具体而言，DeepSeek-V4-Pro-Max 通过频繁提供补充见解和自我验证步骤，能够积极主动地预判用户的隐含意图。它在长文生成方面也表现出色，能够产出深入、连贯的叙述，而不依赖于 Opus-4.6-Max 频繁产生的过于简单的要点罗列。此外，该模型严格遵循正式的专业惯例，例如规范的中文层级编号。然而，在指令遵循方面，它偶尔会忽视特定的格式约束，与 Opus 相比略逊一筹。此外，该模型在将大量文本输入浓缩为简洁摘要方面能力稍逊。最后，其排版美观度在演示文稿的整体视觉设计方面仍有很大的提升空间。图 13、14 和 15 展示了几个测试案例；由于某些输出篇幅较长，仅展示了部分页面。

Figure 11: Win-rate comparison across analysis, generation, editing tasks, and the overall performance.Figure 12: Detailed dimension scores including Task Completion, Content Quality, Formatting Aesthetics, and Instruction Following.Figure 13: Example output of a task which requires drafting a joint marketing proposal for a popular bubble tea brand and the Beijing Subway.

> **译**：图 11：分析、生成、编辑任务及整体性能的胜率对比。图 12：详细维度得分，包括任务完成度、内容质量、排版美观度和指令遵循。图 13：要求为某热门奶茶品牌与北京地铁联合草拟营销提案的任务输出示例。

#### 5.4.4 Code Agent

To benchmark our coding agent capability, we curate tasks from real internal R&D workloads We collect ∼{\sim}200 challenging tasks from 50+ internal engineers, spanning feature development, bug fixing, refactoring, and diagnostics across diverse technology stacks including PyTorch, CUDA, Rust, and C++. Each task is accompanied by its original repository, the corresponding execution environment, and human-annotated scoring rubrics; after rigorous quality filtering, 30 tasks are retained as the evaluation set. As shown in Table 8, DeepSeek-V4-Pro significantly outperforms Claude Sonnet 4.5 and approaches the level of Claude Opus 4.5.

> **译**：为了对我们的编程智能体能力进行基准测试，我们从真实的内部研发工作负载中筛选任务。我们从 50 多名内部工程师处收集了约 200 个具有挑战性的任务，跨越了 PyTorch、CUDA、Rust 和 C++ 等多样化技术栈的功能开发、Bug 修复、重构和诊断。每个任务都配有其原始代码库、相应的执行环境以及人工标注的评分标准；经过严格的质量筛选，最终保留 30 个任务作为评测集。如表 8 所示，DeepSeek-V4-Pro 显著优于 Claude Sonnet 4.5，并接近 Claude Opus 4.5 的水平。

Table 8: Comparison on R&D Coding Benchmark (external models included strictly for evaluation purposes).

> **译**：表 8：研发编程基准对比（外部模型仅用于评测目的）。

 | Model | Haiku 4.5 | Sonnet 4.5 | DeepSeek-V4-Pro-Max | Opus 4.5 | Opus 4.5Thinking | Opus 4.6Thinking

 | Pass Rate (%) | 13 | 47 | 67 | 70 | 73 | 80

In a survey asking DeepSeek developers and researchers (N=85N=85) — all with experience of using DeepSeek-V4-Pro for agentic coding in their daily work — whether DeepSeek-V4-Pro is ready to serve as their default and primary coding model compared to other frontier models, 52% said yes, 39% leaned toward yes, and fewer than 9% said no. Respondents find DeepSeek-V4-Pro to deliver satisfactory results across most tasks, but note trivial mistakes, misinterpretation of vague prompts, and occasional over-thinking.

> **译**：在一项针对 DeepSeek 开发人员和研究人员（N=85）的调查中——所有人都拥有在日常工作中将 DeepSeek-V4-Pro 用于智能体编程的使用经验——关于与其他前沿模型相比，DeepSeek-V4-Pro 是否准备好作为其默认和首选编程模型，52% 的受访者表示是，39% 的受访者倾向于“是”，不到 9% 的受访者表示否。受访者认为 DeepSeek-V4-Pro 在大多数任务上都能交付令人满意的结果，但也指出了诸如微小的失误、对模糊提示词的误解以及偶尔的过度思考等问题。

## 6 Conclusion, Limitations, and Future Directions

In this work, we present a preview version of DeepSeek-V4 series, aiming at next-generation large language models that break the efficiency barrier of ultra-long-context processing. By combining a hybrid attention architecture that integrates CSA and HCA, DeepSeek-V4 series achieve a dramatic leap in long-sequence efficiency. The architectural innovations, together with extensive infrastructure optimization, enable efficient native support for million-token contexts and establish a necessary foundation for future test-time scaling, long-horizon tasks, and emerging paradigms such as online learning. Evaluation results demonstrate that DeepSeek-V4-Pro-Max, the maximum reasoning effort mode of DeepSeek-V4-Pro, redefines the state-of-the-art for open models. It substantially outperforms prior open-source models on knowledge benchmarks, achieves superior reasoning performance close to the frontier proprietary models, and delivers competitive agent capabilities. Meanwhile, DeepSeek-V4-Flash-Max attains comparable reasoning performance to leading closed models while maintaining a highly cost-efficient architecture. We believe DeepSeek-V4 series usher in a new era of million-length contexts for open models and pave the way toward better efficiency, scale, and intelligence.

> **译**：在这项工作中，我们推出了 DeepSeek-V4 系列的预览版本，旨在打造突破超长上下文处理效率壁垒的下一代大语言模型。通过结合整合了 CSA 和 HCA 的混合注意力架构，DeepSeek-V4 系列在长序列效率上实现了质的飞跃。这些架构创新连同广泛的基础设施优化，使得对百万级上下文的高效原生支持成为可能，并为未来的测试时扩展（test-time scaling）、长视野任务以及在线学习等新兴范式奠定了必要的基础。评测结果表明，作为 DeepSeek-V4-Pro 最大推理努力模式的 DeepSeek-V4-Pro-Max 重新定义了开源模型的最新技术水平（SOTA）。它在知识基准测试中大幅超越先前的开源模型，实现了接近前沿闭源模型的优异推理性能，并具备极具竞争力的智能体能力。同时，DeepSeek-V4-Flash-Max 在保持高度成本效益架构的同时，达到了与领先闭源模型相当的推理性能。我们相信 DeepSeek-V4 系列开启了开源模型百万长度上下文的新时代，并为迈向更高的效率、规模与智能铺平了道路。

In pursuit of extreme long-context efficiency, DeepSeek-V4 series adopted a bold architectural design. To minimize risk, we retained many preliminarily validated components and tricks, which, while effective, made the architecture relatively complex. In future iterations, we will carry out more comprehensive and principled investigations to distill the architecture down to its most essential designs, making it more elegant without sacrificing performance. Meanwhile, although Anticipatory Routing and SwiGLU Clamping have been proven effective in mitigating training instabilities, their underlying principles remain insufficiently understood. We will actively study foundational problems on training stability and strengthen internal metric monitoring, aiming for a more principled and predictive approach to stable large-scale training. In addition, beyond the MoE and sparse attention architecture, we will also proactively explore model sparsity along new dimensions — such as more sparse embedding modules (Cheng et al., 2026) — to further improve computational and memory efficiency without compromising capability. We will also continuously investigate low-latency architectures and system techniques to make long-context deployment and interaction more responsive. Furthermore, we recognize the importance and practical value of long-horizon, multi-round agentic tasks, and will continue to iterate and explore in this direction. We are also working on incorporating multimodal capabilities to our models. Finally, we are committed to developing better data curation and synthesis strategies to consistently enhance model intelligence, robustness, and practical usability across an increasingly broad range of scenarios and tasks.

> **译**：为了追求极致的长上下文效率，DeepSeek-V4 系列采用了一种大胆的架构设计。为了将风险降至最低，我们保留了许多经过初步验证的组件和技巧，这些虽然有效，但也使得架构变得相对复杂。在未来的迭代中，我们将开展更全面、更具原则性的研究，将架构精简至最核心的设计，在不牺牲性能的同时使其更加优雅。同时，尽管前瞻性路由（Anticipatory Routing）和 SwiGLU 截断（SwiGLU Clamping）已被证明在缓解训练不稳定方面有效，但其潜在原理仍未得到充分理解。我们将积极研究训练稳定性的基础问题，并加强内部指标监控，以期实现更具原则性和可预测性的大规模稳定训练。此外，除了 MoE 和稀疏注意力架构外，我们还将积极探索新维度的模型稀疏性——例如更稀疏的嵌入模块（Cheng et al., 2026）——以在不损及能力的前提下进一步提升计算和内存效率。我们还将持续研究低延迟架构和系统技术，使长上下文部署与交互更具响应速度。此外，我们认识到长视野、多轮智能体任务的重要性和实际价值，并将继续朝着这个方向进行迭代和探索。我们也正致力于将多模态能力融入我们的模型中。最后，我们致力于开发更好的数据精选与合成策略，以在日益广泛的场景和任务中持续提升模型的智能、鲁棒性与实际可用性。

## References

- AA (2025)AAGDPval-aa leaderboard. External Links: LinkCited by: §5.3.1.
- Achim et al. (2025)T. Achim, A. Best, A. Bietti, K. Der, M. Fédérico, S. Gukov, D. Halpern-Leistner, K. Henningsgard, Y. Kudryashov, A. Meiburg, et al.Aristotle: imo-level automated theorem proving. arXiv preprint arXiv:2510.01346. Cited by: §5.3.2.
- Agache et al. (2020)A. Agache, M. Brooker, A. Florescu, A. Iordache, A. Liguori, R. Neugebauer, P. Piwonka, and D. PopaFirecracker: lightweight virtualization for serverless applications. In Proceedings of the 17th Usenix Conference on Networked Systems Design and Implementation, NSDI’20, USA, pp. 419–434. External Links: ISBN 9781939133137Cited by: §5.2.5.
- Aimuyo et al. (2025)O. J. Aimuyo, B. Oh, and R. SinghFlashMoE: fast distributed moe in a single kernel. Advances in Neural Information Processing Systems. External Links: LinkCited by: §3.1.
- Ainslie et al. (2023)J. Ainslie, J. Lee-Thorp, M. de Jong, Y. Zemlyanskiy, F. Lebrón, and S. SanghaiGQA: training generalized multi-query transformer models from multi-head checkpoints. arXiv preprint arXiv:2305.13245. Cited by: §2.3.4.
- Asher (2025)LeanExplore: A search engine for Lean 4 declarationsExternal Links: LinkCited by: Figure 8.
- Bai et al. (2025a)Y. Bai, Y. Bao, G. Chen, J. Chen, N. Chen, R. Chen, Y. Chen, Y. Chen, Y. Chen, Z. Chen, J. Cui, H. Ding, M. Dong, A. Du, C. Du, D. Du, Y. Du, Y. Fan, Y. Feng, K. Fu, B. Gao, H. Gao, P. Gao, T. Gao, X. Gu, L. Guan, H. Guo, J. Guo, H. Hu, X. Hao, T. He, W. He, W. He, C. Hong, Y. Hu, Z. Hu, W. Huang, Z. Huang, Z. Huang, T. Jiang, Z. Jiang, X. Jin, Y. Kang, G. Lai, C. Li, F. Li, H. Li, M. Li, W. Li, Y. Li, Y. Li, Z. Li, Z. Li, H. Lin, X. Lin, Z. Lin, C. Liu, C. Liu, H. Liu, J. Liu, J. Liu, L. Liu, S. Liu, T. Y. Liu, T. Liu, W. Liu, Y. Liu, Y. Liu, Y. Liu, Y. Liu, Z. Liu, E. Lu, L. Lu, S. Ma, X. Ma, Y. Ma, S. Mao, J. Mei, X. Men, Y. Miao, S. Pan, Y. Peng, R. Qin, B. Qu, Z. Shang, L. Shi, S. Shi, F. Song, J. Su, Z. Su, X. Sun, F. Sung, H. Tang, J. Tao, Q. Teng, C. Wang, D. Wang, F. Wang, and H. WangKimi K2: open agentic intelligence. CoRRabs/2507.20534. External Links: LinkCited by: §1.
- Bai et al. (2025b)Y. Bai, S. Tu, J. Zhang, H. Peng, X. Wang, X. Lv, S. Cao, J. Xu, L. Hou, Y. Dong, et al.Longbench v2: towards deeper understanding and reasoning on realistic long-context multitasks. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pp. 3639–3664. Cited by: §4.3.1.
- Balunović et al. (2025)M. Balunović, J. Dekoninck, I. Petrov, N. Jovanović, and M. VechevMathArena: evaluating llms on uncontaminated math competitions. Proceedings of the Neural Information Processing Systems Track on Datasets and Benchmark. Cited by: §5.3.1.
- Bandi et al. (2026)C. Bandi, B. Hertzberg, G. Boo, T. Polakam, J. Da, S. Hassaan, M. Sharma, A. Park, E. Hernandez, D. Rambado, et al.MCP-atlas: a large-scale benchmark for tool-use competency with real mcp servers. arXiv preprint arXiv:2602.00933. Cited by: §5.3.1.
- Bellard (2005)F. BellardQEMU, a fast and portable dynamic translator. In Proceedings of the Annual Conference on USENIX Annual Technical Conference, ATEC ’05, USA, pp. 41. Cited by: §5.2.5.
- Bello et al. (2017)I. Bello, H. Pham, Q. V. Le, M. Norouzi, and S. BengioNeural combinatorial optimization with reinforcement learning. External Links: LinkCited by: §4.2.3.
- Chen et al. (2025)J. Chen, W. Chen, J. Du, J. Hu, Z. Jiang, A. Jie, X. Jin, X. Jin, C. Li, W. Shi, Z. Wang, M. Wang, C. Wei, S. Wei, H. Xin, F. Yang, W. Gao, Z. Yuan, T. Zhan, Z. Zheng, T. Zhou, and T. H. ZhuSeed-prover 1.5: mastering undergraduate-level theorem proving via learning from experience. External Links: 2512.17260, LinkCited by: §5.3.2.
- Chen et al. (2021)M. Chen, J. Tworek, H. Jun, Q. Yuan, H. P. de Oliveira Pinto, J. Kaplan, H. Edwards, Y. Burda, N. Joseph, G. Brockman, A. Ray, R. Puri, G. Krueger, M. Petrov, H. Khlaaf, G. Sastry, P. Mishkin, B. Chan, S. Gray, N. Ryder, M. Pavlov, A. Power, L. Kaiser, M. Bavarian, C. Winter, P. Tillet, F. P. Such, D. Cummings, M. Plappert, F. Chantzis, E. Barnes, A. Herbert-Voss, W. H. Guss, A. Nichol, A. Paino, N. Tezak, J. Tang, I. Babuschkin, S. Balaji, S. Jain, W. Saunders, C. Hesse, A. N. Carr, J. Leike, J. Achiam, V. Misra, E. Morikawa, A. Radford, M. Knight, M. Brundage, M. Murati, K. Mayer, P. Welinder, B. McGrew, D. Amodei, S. McCandlish, I. Sutskever, and W. ZarembaEvaluating large language models trained on code. CoRRabs/2107.03374. External Links: Link, 2107.03374Cited by: §4.3.1.
- Chen et al. (2018)T. Chen, T. Moreau, Z. Jiang, L. Zheng, E. Yan, H. Shen, M. Cowan, L. Wang, Y. Hu, L. Ceze, C. Guestrin, and A. KrishnamurthyTVM: an automated End-to-End optimizing compiler for deep learning. In 13th USENIX Symposium on Operating Systems Design and Implementation (OSDI 18), Carlsbad, CA, pp. 578–594. External Links: ISBN 978-1-939133-08-3, LinkCited by: §3.2.
- Cheng et al. (2025)A. Cheng, A. Jacovi, A. Globerson, B. Golan, C. Kwong, C. Alberti, C. Tao, E. Ben-David, G. S. Tomar, L. Haas, et al.The facts leaderboard: a comprehensive benchmark for large language model factuality. arXiv preprint arXiv:2512.10791. Cited by: §4.3.1.
- Cheng et al. (2026)X. Cheng, W. Zeng, D. Dai, Q. Chen, B. Wang, Z. Xie, K. Huang, X. Yu, Z. Hao, Y. Li, H. Zhang, H. Zhang, D. Zhao, and W. LiangConditional memory via scalable lookup: A new axis of sparsity for large language models. CoRRabs/2601.07372. External Links: Link, Document, 2601.07372Cited by: §6.
- Cobbe et al. (2021)K. Cobbe, V. Kosaraju, M. Bavarian, M. Chen, H. Jun, L. Kaiser, M. Plappert, J. Tworek, J. Hilton, R. Nakano, et al.Training verifiers to solve math word problems. arXiv preprint arXiv:2110.14168. Cited by: §4.3.1.
- Dai et al. (2024)D. Dai, C. Deng, C. Zhao, R. X. Xu, H. Gao, D. Chen, J. Li, W. Zeng, X. Yu, Y. Wu, Z. Xie, Y. K. Li, P. Huang, F. Luo, C. Ruan, Z. Sui, and W. LiangDeepSeekMoE: towards ultimate expert specialization in mixture-of-experts language models. CoRRabs/2401.06066. External Links: LinkCited by: §1, §2.1, §2.
- Dao et al. (2023)T. Dao, D. Haziza, F. Massa, and G. SizovFlash-decoding for long-context inference. External Links: LinkCited by: 1st item.
- De Moura and Bjørner (2008)L. De Moura and N. BjørnerZ3: an efficient smt solver. In Proceedings of the Theory and Practice of Software, 14th International Conference on Tools and Algorithms for the Construction and Analysis of Systems, TACAS’08/ETAPS’08, Berlin, Heidelberg, pp. 337–340. External Links: ISBN 3540787992Cited by: §3.2.
- DeepSeek-AI (2024a)DeepSeek-AIDeepSeek-coder-v2: breaking the barrier of closed-source models in code intelligence. CoRRabs/2406.11931. External Links: LinkCited by: §4.1.
- DeepSeek-AI (2024b)DeepSeek-AIDeepSeek-v2: A strong, economical, and efficient mixture-of-experts language model. CoRRabs/2405.04434. External Links: LinkCited by: §2.1.
- DeepSeek-AI (2024c)DeepSeek-AIDeepSeek-v3 technical report. CoRRabs/2412.19437. External Links: LinkCited by: §1, §1, §2.1, §2, §3.4, §4.1.
- DeepSeek-AI (2025a)DeepSeek-AIDeepSeek-r1 incentivizes reasoning in llms through reinforcement learning. Nat.645 (8081), pp. 633–638. External Links: LinkCited by: §1, §1, §5.1.1.
- DeepSeek-AI (2025b)DeepSeek-AIDeepSeek-v3.2: pushing the frontier of open large language models. External Links: 2512.02556, LinkCited by: §1, §2.3.4, §2.3, §5.1.1, §5.3.1.
- DeepSeek-AI (2025c)DeepSeek-AIFire-flyer file system. External Links: LinkCited by: §5.2.5.
- Deng et al. (2025)X. Deng, J. Da, E. Pan, Y. Y. He, C. Ide, K. Garg, N. Lauffer, A. Park, N. Pasari, C. Rane, K. Sampath, M. Krishnan, S. Kundurthy, S. Hendryx, Z. Wang, V. Bharadwaj, J. Holm, R. Aluri, C. B. C. Zhang, N. Jacobson, B. Liu, and B. KenstlerSWE-bench pro: can ai agents solve long-horizon software engineering tasks?. External Links: 2509.16941, LinkCited by: §5.3.1.
- Ding et al. (2024)H. Ding, Z. Wang, G. Paolini, V. Kumar, A. Deoras, D. Roth, and S. SoattoFewer truncations improve language modeling. arXiv preprint arXiv:2404.10830. Cited by: §4.1.
- Dong et al. (2025)X. Dong, Y. Fu, S. Diao, W. Byeon, Z. CHEN, A. S. Mahabaleshwarkar, S. Liu, M. V. keirsbilck, M. Chen, Y. Suhara, Y. C. Lin, J. Kautz, and P. MolchanovHymba: a hybrid-head architecture for small language models. In The Thirteenth International Conference on Learning Representations, External Links: LinkCited by: §3.5.1.
- Du et al. (2025)X. Du, Y. Yao, K. Ma, B. Wang, T. Zheng, K. Zhu, M. Liu, Y. Liang, X. Jin, Z. Wei, et al.Supergpqa: scaling llm evaluation across 285 graduate disciplines. arXiv preprint arXiv:2502.14739. Cited by: §4.3.1.
- Dua et al. (2019)D. Dua, Y. Wang, P. Dasigi, G. Stanovsky, S. Singh, and M. GardnerDROP: A reading comprehension benchmark requiring discrete reasoning over paragraphs. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, NAACL-HLT 2019, Minneapolis, MN, USA, June 2-7, 2019, Volume 1 (Long and Short Papers), J. Burstein, C. Doran, and T. Solorio (Eds.), pp. 2368–2378. External Links: Link, DocumentCited by: §4.3.1.
- Gao et al. (2019)X. Gao, M. Dong, X. Miao, W. Du, C. Yu, and H. ChenEROFS: a compression-friendly readonly file system for resource-scarce devices. In Proceedings of the 2019 USENIX Conference on Usenix Annual Technical Conference, USENIX ATC ’19, USA, pp. 149–162. External Links: ISBN 9781939133038Cited by: §5.2.5.
- Gema et al. (2024)A. P. Gema, J. O. J. Leang, G. Hong, A. Devoto, A. C. M. Mancino, R. Saxena, X. He, Y. Zhao, X. Du, M. R. G. Madani, C. Barale, R. McHardy, J. Harris, J. Kaddour, E. van Krieken, and P. MinerviniAre we done with mmlu?. CoRRabs/2406.04127. External Links: LinkCited by: §4.3.1.
- Gloeckle et al. (2024)F. Gloeckle, B. Y. Idrissi, B. Rozière, D. Lopez-Paz, and G. SynnaeveBetter & faster large language models via multi-token prediction. In Forty-first International Conference on Machine Learning, ICML 2024, Vienna, Austria, July 21-27, 2024, External Links: LinkCited by: §2.
- Gu et al. (2024)Y. Gu, L. Dong, F. Wei, and M. HuangMiniLLM: knowledge distillation of large language models. In The Twelfth International Conference on Learning Representations, Cited by: §1, §5.1.2, §5.1.
- Haas et al. (2025)L. Haas, G. Yona, G. D’Antonio, S. Goldshtein, and D. DasSimpleqa verified: a reliable factuality benchmark to measure parametric knowledge. arXiv preprint arXiv:2509.07968. Cited by: §4.3.1, §5.3.1.
- He et al. (2024)Y. He, S. Li, J. Liu, Y. Tan, W. Wang, H. Huang, X. Bu, H. Guo, C. Hu, B. Zheng, et al.Chinese simpleqa: a chinese factuality evaluation for large language models. arXiv preprint arXiv:2411.07140. Cited by: 1st item, §5.3.1.
- Hendrycks et al. (2020)D. Hendrycks, C. Burns, S. Basart, A. Zou, M. Mazeika, D. Song, and J. SteinhardtMeasuring massive multitask language understanding. arXiv preprint arXiv:2009.03300. Cited by: §4.3.1.
- Hendrycks et al. (2021)D. Hendrycks, C. Burns, S. Kadavath, A. Arora, S. Basart, E. Tang, D. Song, and J. SteinhardtMeasuring mathematical problem solving with the math dataset. arXiv preprint arXiv:2103.03874. Cited by: §4.3.1.
- Huang et al. (2023)Y. Huang, Y. Bai, Z. Zhu, J. Zhang, J. Zhang, T. Su, J. Liu, C. Lv, Y. Zhang, J. Lei, et al.C-Eval: a multi-level multi-discipline chinese evaluation suite for foundation models. arXiv preprint arXiv:2305.08322. Cited by: §4.3.1.
- Hupkes and Bogoychev (2025)D. Hupkes and N. BogoychevMultiLoKo: a multilingual local knowledge benchmark for llms spanning 31 languages. CoRRabs/2504.10356. External Links: Link, DocumentCited by: §4.3.1.
- Jacob et al. (2018)B. Jacob, S. Kligys, B. Chen, M. Zhu, M. Tang, A. Howard, H. Adam, and D. KalenichenkoQuantization and training of neural networks for efficient integer-arithmetic-only inference. In Proceedings of the IEEE Conference on Computer Vision and Pattern Recognition (CVPR), Cited by: §5.2.1.
- Jain et al. (2024)N. Jain, K. Han, A. Gu, W. Li, F. Yan, T. Zhang, S. Wang, A. Solar-Lezama, K. Sen, and I. StoicaLiveCodeBench: holistic and contamination free evaluation of large language models for code. arXiv preprint arXiv:2403.07974. Cited by: §5.3.1.
- Jordan et al. (2024)K. Jordan, Y. Jin, V. Boza, J. You, F. Cesista, L. Newhouse, and J. BernsteinMuon: an optimizer for hidden layers in neural networks. Cited on, pp. 10. Cited by: §1, §2.4, §2.4, §2, §4.2.2.
- Joshi et al. (2017)M. Joshi, E. Choi, D. Weld, and L. ZettlemoyerTriviaQA: a large scale distantly supervised challenge dataset for reading comprehension. In Proceedings of the 55th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), R. Barzilay and M. Kan (Eds.), Vancouver, Canada, pp. 1601–1611. External Links: Link, DocumentCited by: §4.3.1.
- Li et al. (2023)H. Li, Y. Zhang, F. Koto, Y. Yang, H. Zhao, Y. Gong, N. Duan, and T. BaldwinCMMLU: measuring massive multitask language understanding in Chinese. arXiv preprint arXiv:2306.09212. Cited by: §4.3.1.
- Li et al. (2020)H. Li, Y. Yuan, R. Du, K. Ma, L. Liu, and W. HsuDADI: Block-Level image service for agile and elastic application deployment. In 2020 USENIX Annual Technical Conference (USENIX ATC 20), pp. 727–740. External Links: ISBN 978-1-939133-14-4, LinkCited by: §5.2.5.
- Li et al. (2025)J. Li, W. Zhao, J. Zhao, W. Zeng, H. Wu, X. Wang, R. Ge, Y. Cao, Y. Huang, W. Liu, et al.The tool decathlon: benchmarking language agents for diverse, realistic, and long-horizon task execution. arXiv preprint arXiv:2510.25726. Cited by: §5.3.1.
- Li et al. (2024)Y. Li, F. Wei, C. Zhang, and H. ZhangEAGLE: speculative sampling requires rethinking feature uncertainty. In Forty-first International Conference on Machine Learning, ICML 2024, Vienna, Austria, July 21-27, 2024, External Links: LinkCited by: §2.
- Liu et al. (2025)J. Liu, J. Su, X. Yao, Z. Jiang, G. Lai, Y. Du, Y. Qin, W. Xu, E. Lu, J. Yan, Y. Chen, H. Zheng, Y. Liu, S. Liu, B. Yin, W. He, H. Zhu, Y. Wang, J. Wang, M. Dong, Z. Zhang, Y. Kang, H. Zhang, X. Xu, Y. Zhang, Y. Wu, X. Zhou, and Z. YangMuon is scalable for LLM training. CoRRabs/2502.16982. External Links: LinkCited by: §1, §2.4, §2.4, §2.4, §2, §4.2.2.
- Loshchilov and Hutter (2017)I. Loshchilov and F. HutterDecoupled weight decay regularization. arXiv preprint arXiv:1711.05101. Cited by: §2.4, §4.2.2.
- Lu and Lab (2025)K. Lu and T. M. LabOn-policy distillation. Thinking Machines Lab: Connectionism. Note: https://thinkingmachines.ai/blog/on-policy-distillationExternal Links: DocumentCited by: §1, §5.1.2, §5.1.
- Lu et al. (2026)Z. Lu, C. Li, Y. Shi, W. Shen, M. Yan, and F. HuangCorpusQA: a 10 million token benchmark for corpus-level analysis and reasoning. arXiv preprint arXiv:2601.14952. Cited by: §5.3.1.
- Luong et al. (2025)T. Luong, D. Hwang, H. H. Nguyen, G. Ghiasi, Y. Chervonyi, I. Seo, J. Kim, G. Bingham, J. Lee, S. Mishra, A. Zhai, C. H. Hu, H. Michalewski, J. Kim, J. Ahn, J. Bae, X. Song, T. H. Trinh, Q. V. Le, and J. JungTowards robust mathematical reasoning. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, External Links: LinkCited by: §5.3.1.
- Merrill et al. (2026)M. A. Merrill, A. G. Shaw, N. Carlini, B. Li, H. Raj, I. Bercovich, L. Shi, J. Y. Shin, T. Walshe, E. K. Buchanan, et al.Terminal-bench: benchmarking agents on hard, realistic tasks in command line interfaces. arXiv preprint arXiv:2601.11868. Cited by: §5.3.1.
- MiniMax (2025)MiniMaxMeet minimax-m2. External Links: LinkCited by: §1.
- Moura and Ullrich (2021)L. d. Moura and S. UllrichThe lean 4 theorem prover and programming language. In International Conference on Automated Deduction, pp. 625–635. Cited by: §5.3.1.
- Nesterov (1983)Y. NesterovA method of solving a convex programming problem with convergence rate O⁡(1/k2){O}(1/k^{2}). Soviet Mathematics Doklady27, pp. 372–376. Cited by: §2.4.
- NVIDIA Corporation (2024)NVIDIA CorporationCuBLAS documentation. Note: Version 12.4. Accessed: 2024-09-16External Links: LinkCited by: 2nd item.
- OpenAI (2024a)OpenAIIntroducing SimpleQA. External Links: LinkCited by: 1st item.
- OpenAI (2024b)OpenAIIntroducing SWE-bench verified we’re releasing a human-validated subset of swe-bench that more. External Links: LinkCited by: §5.3.1.
- OpenAI (2024c)OpenAILearning to reason with llms. External Links: LinkCited by: §1.
- OpenAI (2024d)OpenAIMultilingual massive multitask language understanding (mmmlu). External Links: LinkCited by: §4.3.1.
- OpenAI (2024e)OpenAIOpenAI mrcr: long context multiple needle in a haystack benchmark. External Links: LinkCited by: §5.3.1.
- OpenAI (2025)OpenAIGpt-oss-120b & gpt-oss-20b model card. CoRRabs/2508.10925. External Links: Link, DocumentCited by: §2.3.3, §4.2.3, §5.2.1.
- Osama et al. (2023)M. Osama, D. Merrill, C. Cecka, M. Garland, and J. D. OwensStream-k: work-centric parallel decomposition for dense matrix-matrix multiplication on the gpu. In Proceedings of the 28th ACM SIGPLAN Annual Symposium on Principles and Practice of Parallel Programming, pp. 429–431. Cited by: 2nd item, 3rd item.
- Patwardhan et al. (2025)T. Patwardhan, R. Dias, E. Proehl, G. Kim, M. Wang, O. Watkins, S. P. Fishman, M. Aljubeh, P. Thacker, L. Fauconnet, et al.Gdpval: evaluating ai model performance on real-world economically valuable tasks. arXiv preprint arXiv:2510.04374. Cited by: §5.3.1.
- Phan et al. (2025)L. Phan, A. Gatti, Z. Han, N. Li, J. Hu, H. Zhang, C. B. C. Zhang, M. Shaaban, J. Ling, S. Shi, et al.Humanity’s last exam. arXiv preprint arXiv:2501.14249. Cited by: 1st item, §5.3.1.
- Qi et al. (2020)W. Qi, Y. Yan, Y. Gong, D. Liu, N. Duan, J. Chen, R. Zhang, and M. ZhouProphetNet: predicting future n-gram for sequence-to-sequence pre-training. In Findings of the Association for Computational Linguistics: EMNLP 2020, Online Event, 16-20 November 2020, T. Cohn, Y. He, and Y. Liu (Eds.), Findings of ACL, Vol. EMNLP 2020, pp. 2401–2410. External Links: LinkCited by: §2.
- Qwen (2025)QwenQwen3 technical report. CoRRabs/2505.09388. External Links: Link, DocumentCited by: §1.
- Rajbhandari et al. (2020)S. Rajbhandari, J. Rasley, O. Ruwase, and Y. HeZero: memory optimizations toward training trillion parameter models. In SC20: International Conference for High Performance Computing, Networking, Storage and Analysis, pp. 1–16. Cited by: §3.4.1.
- Reed et al. (2022)J. K. Reed, Z. DeVito, H. He, A. Ussery, and J. AnselTorch.fx: practical program capture and transformation for deep learning in python. External Links: 2112.08429, LinkCited by: §3.4.4.
- Rein et al. (2023)D. Rein, B. L. Hou, A. C. Stickland, J. Petty, R. Y. Pang, J. Dirani, J. Michael, and S. R. BowmanGPQA: a graduate-level google-proof q&a benchmark. arXiv preprint arXiv:2311.12022. Cited by: 1st item, §5.3.1.
- Riviere et al. (2024)G. T. M. Riviere, S. Pathak, P. G. Sessa, C. Hardin, S. Bhupatiraju, L. Hussenot, T. Mesnard, B. Shahriari, A. Ram’e, J. Ferret, P. Liu, P. D. Tafti, A. Friesen, M. Casbon, S. Ramos, R. Kumar, C. L. Lan, S. Jerome, A. Tsitsulin, N. Vieillard, P. Stańczyk, S. Girgin, N. Momchev, M. Hoffman, S. Thakoor, J. Grill, B. Neyshabur, A. Walton, A. Severyn, A. Parrish, A. Ahmad, A. Hutchison, A. Abdagic, A. Carl, A. Shen, A. Brock, A. Coenen, A. Laforge, A. Paterson, B. Bastian, B. Piot, B. Wu, B. Royal, C. Chen, C. Kumar, C. Perry, C. A. Welty, C. A. Choquette-Choo, D. Sinopalnikov, D. Weinberger, D. Vijaykumar, D. Rogozi’nska, D. Herbison, E. Bandy, E. Wang, E. Noland, E. Moreira, E. Senter, E. Eltyshev, F. Visin, G. Rasskin, G. Wei, G. Cameron, G. Martins, H. Hashemi, H. Klimczak-Pluci’nska, H. Batra, H. Dhand, I. Nardini, J. Mein, J. Zhou, J. Svensson, J. Stanway, J. Chan, J. Zhou, J. Carrasqueira, J. Iljazi, J. Becker, J. Fernandez, J. R. van Amersfoort, J. Gordon, J. Lipschultz, J. Newlan, J. Ji, K. Mohamed, K. Badola, K. Black, K. Millican, K. McDonell, K. Nguyen, K. Sodhia, K. Greene, L. L. Sjoesund, L. Usui, L. Sifre, L. Heuermann, L. Lago, L. McNealus, L. B. Soares, L. Kilpatrick, L. Dixon, L. L. B. Martins, M. Reid, M. Singh, M. Iverson, M. Gorner, M. Velloso, M. Wirth, M. Davidow, M. Miller, M. Rahtz, M. Watson, M. Risdal, M. Kazemi, M. Moynihan, M. Zhang, M. Kahng, M. Park, M. Rahman, M. Khatwani, N. Dao, N. Bardoliwalla, N. Devanathan, N. Dumai, N. Chauhan, O. Wahltinez, P. Botarda, P. Barnes, P. Barham, P. Michel, P. Jin, P. Georgiev, P. Culliton, P. Kuppala, R. Comanescu, R. Merhej, R. Jana, R. A. Rokni, R. Agarwal, R. Mullins, S. Saadat, S. M. M. Carthy, S. Perrin, S. M. R. Arnold, S. Krause, S. Dai, S. Garg, S. Sheth, S. Ronstrom, S. Chan, T. Jordan, T. Yu, T. Eccles, T. Hennigan, T. Kociský, T. Doshi, V. Jain, V. Yadav, V. Meshram, V. Dharmadhikari, W. Barkley, W. Wei, W. Ye, W. Han, W. Kwon, X. Xu, Z. Shen, Z. Gong, Z. Wei, V. Cotruta, P. Kirk, A. Rao, M. Giang, L. Peran, T. Warkentin, E. Collins, J. Barral, Z. Ghahramani, R. Hadsell, D. Sculley, J. Banks, A. Dragan, S. Petrov, O. Vinyals, J. Dean, D. Hassabis, K. Kavukcuoglu, C. Farabet, E. Buchatskaya, S. Borgeaud, N. Fiedel, A. Joulin, K. Kenealy, R. Dadashi, and A. AndreevGemma 2: improving open language models at a practical size. arXiv preprint arXiv:2408.00118. Cited by: §4.2.3.
- Roller et al. (2021)S. Roller, S. Sukhbaatar, A. Szlam, and J. WestonHash layers for large sparse models. In Advances in Neural Information Processing Systems 34: Annual Conference on Neural Information Processing Systems 2021, NeurIPS 2021, December 6-14, 2021, virtual, M. Ranzato, A. Beygelzimer, Y. N. Dauphin, P. Liang, and J. W. Vaughan (Eds.), pp. 17555–17566. External Links: LinkCited by: §2.1.
- Rouhani et al. (2023)B. D. Rouhani, R. Zhao, A. More, M. Hall, A. Khodamoradi, S. Deng, D. Choudhary, M. Cornea, E. Dellinger, K. Denolf, S. Dusan, V. Elango, M. Golub, A. Heinecke, P. James-Roxby, D. Jani, G. Kolhe, M. Langhammer, A. Li, L. Melnick, M. Mesmakhosroshahi, A. Rodriguez, M. Schulte, R. Shafipour, L. Shao, M. Siu, P. Dubey, P. Micikevicius, M. Naumov, C. Verrilli, R. Wittig, D. Burger, and E. ChungMicroscaling data formats for deep learning. External Links: 2310.10537Cited by: §5.2.1.
- Sakaguchi et al. (2019)K. Sakaguchi, R. L. Bras, C. Bhagavatula, and Y. ChoiWinoGrande: an adversarial winograd schema challenge at scale. External Links: 1907.10641Cited by: §4.3.1.
- Shao et al. (2025)Z. Shao, Y. Luo, C. Lu, Z. Z. Ren, J. Hu, T. Ye, Z. Gou, S. Ma, and X. ZhangDeepSeekMath-v2: towards self-verifiable mathematical reasoning. External Links: 2511.22570, LinkCited by: §5.3.1.
- Shazeer (2019)N. ShazeerFast transformer decoding: one write-head is all you need. CoRRabs/1911.02150. External Links: LinkCited by: §2.3.1.
- Shazeer (2020)N. ShazeerGlu variants improve transformer. arXiv preprint arXiv:2002.05202. Cited by: §3.4.1.
- Shi et al. (2023)F. Shi, M. Suzgun, M. Freitag, X. Wang, S. Srivats, S. Vosoughi, H. W. Chung, Y. Tay, S. Ruder, D. Zhou, D. Das, and J. WeiLanguage models are multilingual chain-of-thought reasoners. In The Eleventh International Conference on Learning Representations, ICLR 2023, Kigali, Rwanda, May 1-5, 2023, External Links: LinkCited by: §4.3.1.
- Su et al. (2024)J. Su, M. Ahmed, Y. Lu, S. Pan, W. Bo, and Y. LiuRoformer: enhanced transformer with rotary position embedding. Neurocomputing568, pp. 127063. Cited by: §2.3.3.
- Suzgun et al. (2022)M. Suzgun, N. Scales, N. Schärli, S. Gehrmann, Y. Tay, H. W. Chung, A. Chowdhery, Q. V. Le, E. H. Chi, D. Zhou, et al.Challenging big-bench tasks and whether chain-of-thought can solve them. arXiv preprint arXiv:2210.09261. Cited by: §4.3.1.
- Tsoukalas et al. (2024)G. Tsoukalas, J. Lee, J. Jennings, J. Xin, M. Ding, M. Jennings, A. Thakur, and S. ChaudhuriPutnamBench: evaluating neural theorem-provers on the putnam mathematical competition. External Links: 2407.11214, LinkCited by: Figure 8, §5.3.1.
- Vaswani et al. (2017)A. Vaswani, N. Shazeer, N. Parmar, J. Uszkoreit, L. Jones, A. N. Gomez, Ł. Kaiser, and I. PolosukhinAttention is all you need. Advances in neural information processing systems30. Cited by: §1, §2.
- Wang et al. (2024a)L. Wang, H. Gao, C. Zhao, X. Sun, and D. DaiAuxiliary-loss-free load balancing strategy for mixture-of-experts. CoRRabs/2408.15664. External Links: LinkCited by: §2.1.
- Wang et al. (2026)L. Wang, Y. Cheng, Y. Shi, Z. Mo, Z. Tang, W. Xie, T. Wu, L. Ma, Y. Xia, J. Xue, et al.TileLang: bridge programmability and performance in modern neural kernels. In The Fourteenth International Conference on Learning Representations, Cited by: §1, §3.2.
- Wang et al. (2024b)Y. Wang, X. Ma, G. Zhang, Y. Ni, A. Chandra, S. Guo, W. Ren, A. Arulraj, X. He, Z. Jiang, T. Li, M. Ku, K. Wang, A. Zhuang, R. Fan, X. Yue, and W. ChenMMLU-pro: A more robust and challenging multi-task language understanding benchmark. CoRRabs/2406.01574. External Links: LinkCited by: 1st item, §4.3.1, §5.3.1.
- Wei et al. (2025)J. Wei, Z. Sun, S. Papay, S. McKinney, J. Han, I. Fulford, H. W. Chung, A. T. Passos, W. Fedus, and A. GlaeseBrowsecomp: a simple yet challenging benchmark for browsing agents. arXiv preprint arXiv:2504.12516. Cited by: §5.3.1.
- Wei et al. (2023)T. Wei, J. Luan, W. Liu, S. Dong, and B. WangCMATH: can your language model pass chinese elementary school math test?. External Links: 2306.16636Cited by: §4.3.1.
- Xiao et al. (2024)G. Xiao, Y. Tian, B. Chen, S. Han, and M. LewisEfficient streaming language models with attention sinks. In The Twelfth International Conference on Learning Representations, ICLR 2024, Vienna, Austria, May 7-11, 2024, External Links: LinkCited by: §2.3.3.
- Xie et al. (2026)Z. Xie, Y. Wei, H. Cao, C. Zhao, C. Deng, J. Li, D. Dai, H. Gao, J. Chang, K. Yu, L. Zhao, S. Zhou, Z. Xu, Z. Zhang, W. Zeng, S. Hu, Y. Wang, J. Yuan, L. Wang, and W. LiangMHC: manifold-constrained hyper-connections. External Links: 2512.24880, LinkCited by: §1, §2.2, §2, §3.4.2.
- Xu et al. (2020)L. Xu, H. Hu, X. Zhang, L. Li, C. Cao, Y. Li, Y. Xu, K. Sun, D. Yu, C. Yu, Y. Tian, Q. Dong, W. Liu, B. Shi, Y. Cui, J. Li, J. Zeng, R. Wang, W. Xie, Y. Li, Y. Patterson, Z. Tian, Y. Zhang, H. Zhou, S. Liu, Z. Zhao, Q. Zhao, C. Yue, X. Zhang, Z. Yang, K. Richardson, and Z. LanCLUE: A chinese language understanding evaluation benchmark. In Proceedings of the 28th International Conference on Computational Linguistics, COLING 2020, Barcelona, Spain (Online), December 8-13, 2020, D. Scott, N. Bel, and C. Zong (Eds.), pp. 4762–4772. External Links: Link, DocumentCited by: §4.3.1.
- Yang et al. (2025)J. Yang, K. Lieret, C. E. Jimenez, A. Wettig, K. Khandpur, Y. Zhang, B. Hui, O. Press, L. Schmidt, and D. YangSWE-smith: scaling data for software engineering agents. External Links: 2504.21798, LinkCited by: §5.3.1.
- Zellers et al. (2019)R. Zellers, A. Holtzman, Y. Bisk, A. Farhadi, and Y. ChoiHellaSwag: can a machine really finish your sentence?. In Proceedings of the 57th Conference of the Association for Computational Linguistics, ACL 2019, Florence, Italy, July 28- August 2, 2019, Volume 1: Long Papers, A. Korhonen, D. R. Traum, and L. Màrquez (Eds.), pp. 4791–4800. External Links: Link, DocumentCited by: §4.3.1.
- Zhang et al. (2025a)C. Zhang, K. Du, S. Liu, W. Kwon, X. Mo, Y. Wang, X. Liu, K. You, Z. Li, M. Long, J. Zhai, J. Gonzalez, and I. StoicaJenga: effective memory management for serving llm with heterogeneity. In Proceedings of the ACM SIGOPS 31st Symposium on Operating Systems Principles, SOSP ’25, New York, NY, USA, pp. 446–461. External Links: ISBN 9798400718700, Link, DocumentCited by: §3.5.1.
- Zhang et al. (2025b)S. Zhang, N. Zheng, H. Lin, Z. Jiang, W. Bao, C. Jiang, Q. Hou, W. Cui, S. Zheng, L. Chang, Q. Chen, and X. LiuComet: fine-grained computation-communication overlapping for mixture-of-experts. External Links: 2502.19811, LinkCited by: Figure 5, §3.1.
- Zhao et al. (2025)C. Zhao, L. Zhao, J. Li, Z. Xu, and C. XuDeepGEMM: clean and efficient fp8 gemm kernels with fine-grained scaling. GitHub. Note: https://github.com/deepseek-ai/DeepGEMMCited by: 2nd item.
- Zhong et al. (2023)W. Zhong, R. Cui, Y. Guo, Y. Liang, S. Lu, Y. Wang, A. Saied, W. Chen, and N. DuanAGIEval: A human-centric benchmark for evaluating foundation models. CoRRabs/2304.06364. External Links: Link, Document, 2304.06364Cited by: §4.3.1.
- Zhu et al. (2025)D. Zhu, H. Huang, Z. Huang, Y. Zeng, Y. Mao, B. Wu, Q. Min, and X. ZhouHyper-connections. In The Thirteenth International Conference on Learning Representations, ICLR 2025, Singapore, April 24-28, 2025, External Links: LinkCited by: §2.2.
- Zhu et al. (2024)X. Zhu, D. Cheng, H. Li, K. Zhang, E. Hua, X. Lv, N. Ding, Z. Lin, Z. Zheng, and B. ZhouHow to synthesize text data without model collapse?. arXiv preprint arXiv:2412.14689. Cited by: §4.1.
- Zhuo et al. (2025)T. Y. Zhuo, M. C. Vu, J. Chim, H. Hu, W. Yu, R. Widyasari, I. N. B. Yusuf, H. Zhan, J. He, I. Paul, S. Brunner, C. Gong, J. Hoang, A. R. Zebaze, X. Hong, W. Li, J. Kaddour, M. Xu, Z. Zhang, P. Yadav, and et al.BigCodeBench: benchmarking code generation with diverse function calls and complex instructions. In The Thirteenth International Conference on Learning Representations, ICLR 2025, Singapore, April 24-28, 2025, External Links: LinkCited by: §4.3.1.

## Appendix

## Appendix A Author List and Acknowledgment

### A.1 Author List

Authors are listed alphabetically by their first name. Names marked with * denote individuals who have departed from our team.

> **译**：作者按姓氏首字母排序。带 * 的名字表示已离开我们团队的成员。

Research & Engineering: Anyi Xu, Bangcai Lin, Bing Xue, Bingxuan Wang*, Bingzheng Xu, Bochao Wu, Bowei Zhang, Chaofan Lin, Chen Dong, Chengda Lu, Chenggang Zhao, Chengqi Deng, Chenhao Xu, Chenze Shao, Chong Ruan*, Conner Sun, Damai Dai, Daya Guo*, Dejian Yang, Deli Chen, Donghao Li, Erhang Li, Fangyun Lin, Fangzhou Yuan, Feiyu Xia, Fucong Dai, Guangbo Hao, Guanting Chen, Guoai Cao, Guolai Meng, Guowei Li, Han Yu, Han Zhang, Hanwei Xu, Hao Li, Haofen Liang, Haoling Zhang, Haoming Luo, Haoran Wei*, Haotian Yuan, Haowei Zhang*, Haowen Luo, Haoyu Chen, Haozhe Ji, Honghui Ding, Hongxuan Tang, Huanqi Cao, Huazuo Gao, Hui Qu, Hui Zeng, J. Yang, J.Q. Zhu, Jia Yu, Jialiang Huang, Jiasheng Ye, Jiashi Li, Jiaxin Xu, Jiewen Hu, Jin Yan, Jingchang Chen, Jingli Zhou, Jingting Xiang, Jingyang Yuan, Jingyuan Cheng, Jinhua Zhu, Jiping Yu, Joseph Sun, Jun Ran*, Junguang Jiang, Junjie Qiu, Junlong Li*, Junxiao Song, Kai Dong, Kaige Gao, Kang Guan, Kexing Zhou, Kezhao Huang*, Kuai Yu, Lean Wang, Lecong Zhang, Lei Wang, Li Zhang, Liang Zhao, Lihua Guo, Lingxiao Luo, Linwang Ma, Litong Wang, Liyu Cai, Liyue Zhang, Longhao Chen, M.S. Di, M.Y Xu, Max Mei, Mingchuan Zhang, Minghua Zhang, Minghui Tang, Mingxu Zhou, Panpan Huang, Peixin Cong, Peiyi Wang, Qiancheng Wang, Qihao Zhu, Qingyang Li, Qinyu Chen, Qiushi Du, Qiwei Jiang, Rui Tian, Ruifan Xu, Ruijie Lu, Ruiling Xu, Ruiqi Ge, Ruisong Zhang, Ruizhe Pan, Runji Wang, Runqian Chen, Runqiu Yin, Runxin Xu, Ruomeng Shen, Ruoyu Zhang, S.H. Liu, Shanghao Lu, Shangyan Zhou, Shanhuang Chen, Shaofei Cai, Shaoheng Nie, Shaoyuan Chen, Shengding Hu, Shengyu Liu, Shiqiang Hu, Shirong Ma, Shiyu Wang, Shuiping Yu, Shunfeng Zhou, Shuting Pan, Shuying Yu, Songyang Zhou, Tao Ni, Tao Yun, Tian Jin, Tian Pei, Tian Ye, Tianle Lin, Tianran Ji, Tianyi Cui, Tianyuan Yue, Tingting Yu, Tun Wang, W. Zhang, Wangding Zeng, Weilin Zhao, Wen Liu, Wenfeng Liang, Wenjie Pang, Wenjing Luo, Wenjing Yao, Wenjun Gao, Wenkai Yang, Wenlve Huang, Wentao Zhang, Wenting Ma, Xi Gao, Xiang He, Xiangwen Wang, Xiao Bi, Xiaodong Liu, Xiaohan Wang, Xiaokang Chen, Xiaokang Zhang, Xiaotao Nie, Xin Cheng, Xin Liu, Xin Xie, Xingchao Liu, Xingchen Liu, Xingkai Yu, Xingyou Li, Xinyu Yang, Xu Chen, Xuanyu Wang, Xuecheng Su, Xuheng Lin, Xuwei Fu, Y.C. Yan, Y.Q. Wang*, Y.W. Ma, Yanfeng Luo, Yang Zhang, Yanhong Xu, Yanru Ma, Yanwen Huang, Yao Li, Yao Li, Yao Zhao, Yaofeng Sun, Yaohui Wang, Yi Qian, Yi Yu, Yichao Zhang, Yifan Ding, Yifan Shi, Yijia Wu, Yiliang Xiong, Ying He, Ying Zhou, Yingjia Luo, Yinmin Zhong, Yishi Piao, Yisong Wang, Yixiang Zhang, Yixiao Chen, Yixuan Tan, Yixuan Wei, Yiyang Ma, Yiyuan Liu, Yonglun Yang, Yongqiang Guo, Yongtong Wu, Yu Wu, Yuan Cheng, Yuan Ou, Yuanfan Xu, Yuanhao Li, Yuduan Wang, Yuhan Wu, Yuhao Meng, Yuheng Zou, YuKun Li, Yunfan Xiong, Yupeng Chen, Yuqian Cao, Yuqian Wang, Yushun Zhang, Yutong Lin, Yuxian Gu, Yuxiang Luo, Yuxiang You, Yuxuan Liu, Yuxuan Zhou, Yuyang Zhou, Yuzhen Huang, Z.F. Wu, Zehao Wang, Zehua Zhao, Zehui Ren, Zhangli Sha, Zhe Fu, Zhean Xu, Zhenda Xie, Zhengyan Zhang, Zhewen Hao, Zhibin Gou, Zhicheng Ma, Zhigang Yan, Zhihong Shao, Zhixian Huang, Zhixuan Chen, Zhiyu Wu, Zhizhou Ren, Zhuoshu Li, Zhuping Zhang, Zian Xu, Zihao Wang, Zihui Gu, Zijia Zhu, Zilin Li, Zipeng Zhang*, Ziwei Xie, Ziyi Gao, Zizheng Pan, Zongqing Yao.

> **译**：研究与工程：徐安亿、林邦才、薛冰、王冰轩*、徐冰政、吴柏潮、张博维、林超凡、董晨、鲁成达、赵成刚、邓程齐、许晨浩、邵晨泽、阮翀*、孙康、戴达迈、郭大扬*、杨德健、陈德礼、李东昊、李尔航、林方韵、袁方舟、夏飞聪、代富聪、郝广博、陈冠廷、曹国爱、孟国来、李国伟、韩宇、张翰、徐瀚伟、李浩、梁浩芬、张浩龄、罗浩铭、魏浩然*、袁浩天、张浩伟*、罗浩文、陈浩宇、吉浩哲、丁鸿辉、汤洪轩、曹焕棋、高华佐、屈辉、曾旺丁、J. Yang、J.Q. Zhu、于佳、黄佳亮、叶佳盛、李佳时、徐佳欣、胡洁雯、闫晋、陈景昌、周景礼、向景婷、袁景阳、程景源、朱晋华、于继平、约瑟夫·孙（Joseph Sun）、冉骏*、姜俊光、邱俊杰、李俊龙*、宋俊晓、凯·东（Kai Dong）、高恺鸽、管康、周克兴、黄克昭*、快宇、王亮、张乐聪、王磊、张力、赵亮、郭丽华、罗凌霄、马林旺、王礼同、蔡力宇、张力月、陈龙浩、M.S. Di、M.Y Xu、马克·梅（Max Mei）、张鸣川、张明华、汤明辉、周明旭、黄盼盼、丛培欣、王培毅、王谦诚、朱启豪、李庆洋、陈沁宇、杜秋实、姜齐伟、田睿、徐瑞帆、卢瑞杰、徐瑞玲、葛睿祺、张瑞嵩、潘睿哲、王润基、陈润乾、殷润秋、徐润鑫、沈若萌、张若愚、S.H. Liu、陆尚昊、周尚彦、陈善煌、蔡少飞、聂绍衡、陈绍远、胡盛鼎、刘圣宇、胡世强、马士荣、王诗雨、于水平、周顺丰、潘树婷、于树颖、周颂洋、倪涛、云涛、金田、裴田、叶田、林天乐、季天然、崔天翼、岳天源、于婷婷、王盾、W. Zhang、曾旺丁、赵伟林、刘文、梁文锋、庞文杰、罗文静、姚文静、高文俊、杨文凯、黄文略、张文涛、马文婷、高希、何翔、王湘雯、毕晓、刘晓东、王晓涵、陈晓康、张晓康、聂晓滔、程鑫、刘鑫、谢鑫、刘兴超、刘星辰、余星凯、李星友、杨心宇、陈旭、王宣宇、苏雪城、林旭恒、付旭伟、Y.C. Yan、Y.Q. Wang*、Y.W. Ma、罗艳峰、张杨、徐艳虹、马艳茹、黄彦文、李尧、李耀、赵尧、孙耀峰、王耀辉、钱毅、于毅、张艺超、丁一凡、施一凡、吴奕佳、熊益亮、何颖、周颖、罗颖嘉、钟银敏、朴一诗、王一淞、张艺翔、陈逸霄、谭奕轩、魏奕轩、马艺扬、刘艺源、杨永伦、郭永强、吴永彤、武宇、程远、欧远、徐远凡、李元浩、王雨端、吴雨涵、孟宇航、邹宇恒、李宇坤、熊云帆、陈育鹏、曹雨倩、王雨倩、张雨顺、林语童、顾宇轩、罗宇翔、尤宇翔、刘宇轩、周宇扬、周宇阳、黄宇振、Z.F. Wu、王泽浩、赵泽华、任泽辉、沙张力、付哲、徐哲安、解振达、张政岩、郝哲文、苟志宾、马志诚、闫志刚、邵志宏、黄智贤、陈志轩、吴智宇、任致州、李卓书、张竹平、徐子安、王子豪、顾梓徽、朱梓嘉、李子林、张子鹏*、谢紫薇、高子毅、潘子政、姚宗庆

Business & Compliance: Chenchen Ling, Chengyu Hou, Dongjie Ji, Fang Wei, Hengqing Zhang, Jia Luo, Jia Song, Jialu Cai, Jian Liang, Jiangting Zhou, Jieyu Yang, Jin Chen, Jingzi Zhou, Junmin Zheng, Leyi Xia, Linyan Zhu, Miaojun Wang, Mingming Li, Minmin Han, Ning Wang, Panpan Wang, Peng Zhang, Ruyi Chen, Shangmian Sun, Shaoqing Wu, W.L. Xiao, Wei An, Wenqing Hou, Xianzu Wang, Xiaowen Sun, Xiaoxiang Wang, Xinyu Zhang, Xueyin Chen, Yao Xu, Yi Shao, Yiling Ma, Ying Tang, Yuehan Yang, Yuer Xu, Yukun Zha, Yuping Lin, Yuting Yan, Zekai Zhang, Zhe Ju, Zheren Gao, Zhongyu Wu, Zihua Qu, Ziyi Wan.

> **译**：商业与合规：凌辰辰、侯成宇、季东杰、方伟、张恒庆、罗佳、宋佳、蔡佳璐、梁健、周江婷、杨杰宇、金晨、周静子、郑俊敏、夏乐怡、朱林艳、王妙君、李明明、韩敏敏、王宁、王盼盼、张鹏、陈如意、孙尚勉、吴绍卿、W.L. Xiao、安伟、侯文卿、王显祖、孙晓雯、王晓翔、张心宇、陈雪茵、徐瑶、邵奕、马一领、唐颖、杨悦晗、许悦尔、查育坤、林郁萍、严玉婷、张泽凯、鞠哲、高蔗任、吴中宇、瞿子华、万子毅

### A.2 Acknowledgment

We would like to thank Dolly Deng and other testers for their valuable suggestions and feedback regarding the capabilities of DeepSeek-V4 series models.

> **译**：我们谨向多莉·邓（Dolly Deng）及其他测试人员就 DeepSeek-V4 系列模型的能力提出的宝贵建议与反馈表示感谢。

## Appendix B Evaluation Details

Table 9: Agentic Search vs. Retrieval Augmented Search for DeepSeek-V4-Pro.

> **译**：表 9：DeepSeek-V4-Pro 的智能体搜索（Agentic Search）与检索增强搜索（Retrieval Augmented Search）对比。

 | Difficulty | Category | # | Agent Win | RAG Win | Tie | Agent% | RAG% | Tie%

 | Easy | Objective Q&A (客观问答) | 196 | 110 | 43 | 43 | 56.1 | 21.9 | 21.9

 | Subjective Q&A (主观问答) | 321 | 198 | 56 | 67 | 61.7 | 17.4 | 20.9

 | Hard | Objective Q&A (客观问答) | 168 | 102 | 33 | 33 | 60.7 | 19.6 | 19.6

 | Subjective Q&A (主观问答) | 184 | 126 | 27 | 31 | 68.5 | 14.7 | 16.8

 | Total (总计) | 869 | 536 | 159 | 174 | 61.7 | 18.3 | 20.0

Table 10: Cost Comparison:Agentic Search vs. Retrieval Augmented Search (Mean) for DeepSeek-V4-Pro. Most of the tool calls are parallel for Agentic Search.

> **译**：表 10：DeepSeek-V4-Pro 智能体搜索与检索增强搜索的成本对比（均值）。智能体搜索的大多数工具调用均为并行执行。

 | Version | Tool Calls | Prefill (tokens) | Output (tokens)

 | V4 Agentic Search | 16.2 | 13649 | 1526

 | V4 Retrieval Augmented Search | — | 10453 | 1308

Table 11: Comparative Evaluation of DeepSeek-V4-Pro and DeepSeek-V3.2 on Search Q&A Tasks.

> **译**：表 11：DeepSeek-V4-Pro 与 DeepSeek-V3.2 在搜索问答任务上的对比评测。

 |  |  |  | Internal Evaluation (内部综合评估)

 | Category | Subcategory | # | V4 win | V3.2 win | tie | V4% | V3.2% | tie%

 | ObjectiveQ&A(客观问答) | Single-value Search (单值信息查找) | 95 | 36 | 10 | 49 | 37.9 | 10.5 | 51.6

 | Entity Search (实体信息查找) | 99 | 24 | 7 | 68 | 24.2 | 7.1 | 68.7

 | Enumerative Search (枚举型信息查找) | 95 | 19 | 8 | 68 | 20.0 | 8.4 | 71.6

 | Subtotal (小计) | 289 | 79 | 25 | 185 | 27.3 | 8.7 | 64.0

 | SubjectiveQ&A(主观问答) | Causal Analysis (原因分析) | 100 | 28 | 5 | 67 | 28.0 | 5.0 | 67.0

 | Comparison (对比) | 96 | 28 | 20 | 48 | 29.2 | 20.8 | 50.0

 | Advice Seeking (寻求建议) | 92 | 23 | 8 | 61 | 25.0 | 8.7 | 66.3

 | Recommendation (推荐) | 95 | 26 | 19 | 50 | 27.4 | 20.0 | 52.6

 | Planning & Strategy (攻略计划) | 92 | 32 | 11 | 49 | 34.8 | 12.0 | 53.3

 | Opinion & Evaluation (评价看法) | 96 | 30 | 8 | 58 | 31.2 | 8.3 | 60.4

 | Trend Analysis (趋势分析) | 96 | 23 | 3 | 70 | 24.0 | 3.1 | 72.9

 | Subtotal (小计) | 667 | 190 | 74 | 403 | 28.5 | 11.1 | 60.4

 | TOTAL (总计) | 956 | 269 | 99 | 588 | 28.1 | 10.4 | 61.5

Table 12: Comparative Analysis of DeepSeek-V4-Pro and Gemini-3.1-Pro in Chinese Functional Writing.

> **译**：表 12：DeepSeek-V4-Pro 与 Gemini-3.1-Pro 在中文应用文写作（Chinese Functional Writing）方面的对比分析。

 |  |  |  | Internal Evaluation (内部综合评估)

 | Category | Subcategory | # | DS win | Gem win | Tie | DS% | Gem% | Tie%

 | BusinessWriting(办公文本) | Report (报告) | 527 | 350 | 162 | 15 | 66.41 | 30.74 | 2.85

 | Proposal (方案策划) | 291 | 181 | 103 | 7 | 62.20 | 35.40 | 2.41

 | Education (教育培训) | 159 | 100 | 56 | 3 | 62.89 | 35.22 | 1.89

 | Email & Letter (邮件书信) | 146 | 107 | 37 | 2 | 73.29 | 25.34 | 1.37

 | Notice (通知公告) | 72 | 43 | 24 | 5 | 59.72 | 33.33 | 6.94

 | Professional (专业文本) | 63 | 34 | 27 | 2 | 53.97 | 42.86 | 3.17

 | Recruitment (招聘求职) | 42 | 27 | 15 | 0 | 64.29 | 35.71 | 0.00

 | Technical (技术文本) | 29 | 22 | 7 | 0 | 75.86 | 24.14 | 0.00

 | Review (介绍评价) | 20 | 15 | 5 | 0 | 75.00 | 25.00 | 0.00

 | Subtotal (小计) | 1349 | 879 | 436 | 34 | 65.16 | 32.32 | 2.52

 | MediaWriting(媒体文本) | Social Media (社交媒体文案) | 267 | 156 | 101 | 10 | 58.43 | 37.83 | 3.75

 | Ad Copy (广告商品文案) | 214 | 109 | 98 | 7 | 50.93 | 45.79 | 3.27

 | Long-form Content (内容平台长文) | 99 | 71 | 25 | 3 | 71.72 | 25.25 | 3.03

 | News Report (新闻报道) | 51 | 27 | 22 | 2 | 52.94 | 43.14 | 3.92

 | Advertorial (营销软文) | 17 | 12 | 4 | 1 | 70.59 | 23.53 | 5.88

 | Headline (标题) | 11 | 7 | 4 | 0 | 63.64 | 36.36 | 0.00

 | Narration Script (口播文案) | 4 | 2 | 1 | 1 | 50.00 | 25.00 | 25.00

 | Comment (评论) | 3 | 2 | 1 | 0 | 66.67 | 33.33 | 0.00

 | Subtotal (小计) | 666 | 386 | 256 | 24 | 57.96 | 38.44 | 3.60

 | EverydayWriting(生活文本) | Congratulatory (祝贺文本) | 101 | 54 | 41 | 6 | 53.47 | 40.59 | 5.94

 | Communication (沟通回复) | 100 | 71 | 26 | 3 | 71.00 | 26.00 | 3.00

 | Reflection (心得感想) | 90 | 68 | 17 | 5 | 75.56 | 18.89 | 5.56

 | Review (介绍评价) | 55 | 44 | 9 | 2 | 80.00 | 16.36 | 3.64

 | Comment (评论) | 44 | 34 | 8 | 2 | 77.27 | 18.18 | 4.55

 | Subtotal (小计) | 390 | 271 | 101 | 18 | 69.49 | 25.90 | 4.62

 | OralWriting(口头文本) | Speech (发言稿) | 226 | 135 | 85 | 6 | 59.73 | 37.61 | 2.65

 | Narration Script (口播文案) | 51 | 25 | 23 | 3 | 49.02 | 45.10 | 5.88

 | Sales Script (话术) | 31 | 22 | 6 | 3 | 70.97 | 19.35 | 9.68

 | Dialogue (对话文本) | 10 | 4 | 6 | 0 | 40.00 | 60.00 | 0.00

 | Congratulatory (祝贺文本) | 1 | 1 | 0 | 0 | 100.00 | 0.00 | 0.00

 | Subtotal (小计) | 319 | 187 | 120 | 12 | 58.62 | 37.62 | 3.76

 | OfficialDocument(公文文本) | Administrative Doc (事务文书) | 117 | 60 | 53 | 4 | 51.28 | 45.30 | 3.42

 | Personal Doc (个人文书) | 73 | 45 | 27 | 1 | 61.64 | 36.99 | 1.37

 | Government Doc (行政公文) | 34 | 19 | 14 | 1 | 55.88 | 41.18 | 2.94

 | Speech (发言稿) | 3 | 1 | 2 | 0 | 33.33 | 66.67 | 0.00

 | Essay Writing (申论写作) | 3 | 1 | 1 | 1 | 33.33 | 33.33 | 33.33

 | Subtotal (小计) | 230 | 126 | 97 | 7 | 54.78 | 42.17 | 3.04

 | AcademicWriting(学术文本) | Research Paper (学术论文) | 104 | 67 | 32 | 5 | 64.42 | 30.77 | 4.81

 | Coursework (课程作业) | 90 | 53 | 35 | 2 | 58.89 | 38.89 | 2.22

 | Academic Support (学术辅助) | 15 | 11 | 3 | 1 | 73.33 | 20.00 | 6.67

 | Science Outreach (专业科普) | 7 | 6 | 1 | 0 | 85.71 | 14.29 | 0.00

 | Subtotal (小计) | 216 | 137 | 71 | 8 | 63.43 | 32.87 | 3.70

 | Total (总计) | 3170 | 1986 | 1081 | 103 | 62.65 | 34.10 | 3.25

Table 13:  Comparative Analysis of DeepSeek-V4-Pro and Gemini-3.1-Pro in Chinese Creative Writing.

> **译**：表 13：DeepSeek-V4-Pro 与 Gemini-3.1-Pro 在中文创意写作（Chinese Creative Writing）方面的对比分析。

 |  |  | Instruction Following(指令遵循) | Writing Quality (写作质量)

 | Subcategory (文体) | # | DS | Gem | Tie | DS% | Gem% | Tie% | DS | Gem | Tie | DS% | Gem% | Tie%

 | Fiction (小说故事) | 836 | 504 | 323 | 5 | 60.58 | 38.82 | 0.60 | 672 | 157 | 3 | 80.77 | 18.87 | 0.36

 | General Fiction (泛小说故事) | 662 | 368 | 290 | 3 | 55.67 | 43.87 | 0.45 | 467 | 194 | 0 | 70.65 | 29.35 | 0.00

 | Fan Fiction (同人文) | 410 | 253 | 150 | 3 | 62.32 | 36.95 | 0.74 | 338 | 67 | 1 | 83.25 | 16.50 | 0.25

 | General Fan Fic. (泛同人文) | 202 | 111 | 90 | 1 | 54.95 | 44.55 | 0.50 | 161 | 40 | 1 | 79.70 | 19.80 | 0.50

 | Narrative (记叙文) | 171 | 115 | 54 | 2 | 67.25 | 31.58 | 1.17 | 141 | 30 | 0 | 82.46 | 17.54 | 0.00

 | General Prose (泛散文) | 124 | 83 | 40 | 1 | 66.94 | 32.26 | 0.81 | 88 | 36 | 0 | 70.97 | 29.03 | 0.00

 | Prose (散文) | 112 | 74 | 38 | 0 | 66.07 | 33.93 | 0.00 | 92 | 20 | 0 | 82.14 | 17.86 | 0.00

 | Writing Style (文笔) | 112 | 81 | 31 | 0 | 72.32 | 27.68 | 0.00 | 86 | 26 | 0 | 76.79 | 23.21 | 0.00

 | Classical Poetry (古诗文) | 48 | 24 | 24 | 0 | 50.00 | 50.00 | 0.00 | 39 | 9 | 0 | 81.25 | 18.75 | 0.00

 | Modern Poetry (现代诗) | 43 | 23 | 20 | 0 | 53.49 | 46.51 | 0.00 | 32 | 11 | 0 | 74.42 | 25.58 | 0.00

 | Lyrics (歌词) | 30 | 8 | 22 | 0 | 26.67 | 73.33 | 0.00 | 16 | 14 | 0 | 53.33 | 46.67 | 0.00

 | Literary Appreciation (赏析) | 27 | 20 | 7 | 0 | 74.07 | 25.93 | 0.00 | 18 | 9 | 0 | 66.67 | 33.33 | 0.00

 | General Argument. (泛议论文) | 24 | 15 | 9 | 0 | 62.50 | 37.50 | 0.00 | 17 | 7 | 0 | 70.83 | 29.17 | 0.00

 | General Narrative (泛记叙文) | 23 | 11 | 12 | 0 | 47.83 | 52.17 | 0.00 | 15 | 8 | 0 | 65.22 | 34.78 | 0.00

 | General Classical (泛古文诗歌) | 9 | 5 | 4 | 0 | 55.56 | 44.44 | 0.00 | 5 | 4 | 0 | 55.56 | 44.44 | 0.00

 | Creative Writing (创意写作) | 6 | 2 | 4 | 0 | 33.33 | 66.67 | 0.00 | 4 | 2 | 0 | 66.67 | 33.33 | 0.00

 | Argumentative (议论文) | 5 | 5 | 0 | 0 | 100.00 | 0.00 | 0.00 | 5 | 0 | 0 | 100.00 | 0.00 | 0.00

 | General Mod. Poetry (泛现代诗) | 2 | 1 | 1 | 0 | 50.00 | 50.00 | 0.00 | 2 | 0 | 0 | 100.00 | 0.00 | 0.00

 | Total (总计) | 2837 | 1703 | 1119 | 15 | 60.03 | 39.44 | 0.53 | 2198 | 634 | 5 | 77.48 | 22.35 | 0.18

Table 14: DeepSeek-V4-Pro vs. Claude-Opus-4.5 on Complex Instruction Following and Multi-Turn Writing.

> **译**：表 14：DeepSeek-V4-Pro 与 Claude-Opus-4.5 在复杂指令遵循和多轮写作方面的对比。

 |  |  | Internal Evaluation (内部综合评估)

 | Category | # | DS | Opus | Tie | DS% | Opus% | Tie%

 | Complex Inst. Following (复杂指令跟随) | 49 | 23 | 26 | 0 | 46.9% | 53.1% | 0.0%

 | Multi-Turn Writing (多轮写作) | 147 | 67 | 76 | 4 | 45.6% | 51.7% | 2.7%

 | Total (总计) | 196 | 90 | 102 | 4 | 45.9% | 52.0% | 2.0%

Figure 14: Example output of a task that requires comparing two regular investment strategies for the NASDAQ.Figure 15: Example output of a task which requires researching 2020-2025 Nobel Science Prizes and generating an analytical PDF report.

> **译**：图 14：需要对比纳斯达克两种常规投资策略的任务示例输出。图 15：需要研究 2020-2025 年诺贝尔科学奖并生成分析性 PDF 报告的任务示例输出。
