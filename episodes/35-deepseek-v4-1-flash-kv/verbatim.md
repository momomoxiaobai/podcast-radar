# DeepSeek-V4.1-Flash: Pushing the Limits of KV Cache Compression · 原文全文

> **来源说明**：源自官方 arXiv 技术报告 HTML 全文（https://arxiv.org/html/2609.19969）
>
> **阅读导航**：本页为 100% 完整原始文本（零删减，支持上方关键词检索跳转）。快速把握核心结论请切换 [[tab:digest|精华摘要]]，图文结构化精读请切换 [[tab:transcript|精编全文]]，人物与概念速查见 [[tab:glossary|人物与术语]]。

---

\reportnumber

> **译**：报告编号

001

#  DeepSeek-V4.1-Flash:
Pushing the Limits of KV Cache Compression

> **译**：将 KV 缓存压缩推向极限

DeepSeek-AI
research@deepseek.comAbstract

> **译**：research@deepseek.com 摘要

The widespread adoption of long-horizon agents has made model workloads increasingly input-heavy. Although prior work has substantially reduced the cost of long-context computation, prefill remains computationally expensive, and large KV caches continue to strain HBM and SSD capacity and data-transfer bandwidth. Together, these compute, storage, and bandwidth demands constitute the primary bottleneck to further lowering deployment costs. To address this challenge, we introduce DeepSeek-V4.1-Flash, a multimodal Mixture-of-Experts (MoE) model with 552B backbone parameters and support for contexts of up to one million tokens. With its Causal Encoder-Decoder (CED) architecture, the model activates 16B parameters per token during decode but only 8B parameters during prefill, substantially improving cost efficiency for agentic workloads. To push the limits of KV cache compression, DeepSeek-V4.1-Flash combines cross-layer KV cache reuse in Compressed Sparse Attention 2 (CSA2) with FP4 KV caching. These designs reduce its global KV cache footprint (always in HBM) to 890 bytes per token, roughly 1/4 of the corresponding footprint of DeepSeek-V4-Flash. Further, through a dedicated deployment optimization known as SWA Bounded Replay, DeepSeek-V4.1-Flash reduces its persistent KV cache footprint (always on SSD or in host memory) to roughly 1/8 of that of DeepSeek-V4-Flash. Despite its much smaller KV cache footprint, the model delivers substantially better performance than the baseline. In addition, we streamline the DeepSeek-V4 architecture and introduce several efficient architectural extensions. We pretrain DeepSeek-V4.1-Flash on a multimodal corpus comprising 45T tokens and conduct comprehensive post-training, yielding strong performance across diverse text-based and multimodal agentic scenarios. Model checkpoints are available at https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash.

> **译**：长视野智能体的广泛应用使得模型工作负载越来越以输入为重。尽管先前的工作大幅降低了长文本计算的成本，但 Prefill（预填充）阶段在计算上仍然代价高昂，且庞大的 KV 缓存持续对 HBM、SSD 容量以及数据传输带宽造成压力。这些计算、存储和带宽需求共同构成了进一步降低部署成本的主要瓶颈。为了应对这一挑战，我们推出了 DeepSeek-V4.1-Flash，这是一款多模态混合专家（MoE）模型，拥有 5520 亿骨干参数，支持高达 100 万 Token 的上下文。凭借其因果编码器-解码器（CED）架构，该模型在解码时每个 Token 激活 160 亿参数，但在预填充时仅激活 80 亿参数，从而大幅提高了智能体工作负载的成本效益。为了将 KV 缓存压缩推向极限，DeepSeek-V4.1-Flash 将压缩稀疏注意力 2（CSA2）中的跨层 KV 缓存复用与 FP4 KV 缓存结合起来。这些设计将其全局 KV 缓存占用（始终驻留于 HBM 中）降至每个 Token 890 字节，大约相当于 DeepSeek-V4-Flash 相应占用量的 1/4。此外，通过称为 SWA 有界重放（SWA Bounded Replay）的专用部署优化，DeepSeek-V4.1-Flash 将其持久化 KV 缓存占用（始终驻留于 SSD 或主机内存中）降至 DeepSeek-V4-Flash 的大约 1/8。尽管 KV 缓存占用小得多，但该模型带来了明显优于基线模型的性能。此外，我们精简了 DeepSeek-V4 架构并引入了几个高效的架构扩展。我们在包含 45T Token 的多模态语料库上对 DeepSeek-V4.1-Flash 进行了预训练，并开展了全面的后训练，在各种基于文本和多模态的智能体场景中取得了强劲的性能。模型权重已发布于 https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash。

Figure 1: (a) Performance of DeepSeek-V4.1-Flash and its counterparts on agentic benchmarks. (b) Global KV cache size per token (in bytes) across generations of DeepSeek models, highlighting DeepSeek’s sustained efforts to reduce context memory requirements. DeepSeek-V4.1-Flash achieves approximately 4-fold and 437-fold reductions in per-token global KV cache size relative to DeepSeek-V4-Flash and DeepSeek-V1, respectively.

> **译**：图 1：(a) DeepSeek-V4.1-Flash 及其同类模型在智能体基准测试上的性能。(b) 历代 DeepSeek 模型每个 Token 的全局 KV 缓存大小（以字节为单位），突显了 DeepSeek 为降低上下文内存需求所做的不懈努力。相对于 DeepSeek-V4-Flash 和 DeepSeek-V1，DeepSeek-V4.1-Flash 每个 Token 的全局 KV 缓存大小分别实现了约 4 倍和 437 倍的缩减。

## 1 Introduction

Applications of long-horizon agents have expanded rapidly in recent years, making ultra-long-context processing an increasingly important model workload. Supporting such workloads requires not only efficient long-sequence processing, but also the persistent storage, reuse, and transfer of large KV caches. KV cache management has therefore become a foundational capability for model deployment, while introducing substantial challenges across computation, storage, and communication. Prior advances in sparse attention (DeepSeek-AI, 2025; DeepSeek-AI, 2026b) have significantly reduced the computational cost of long-sequence processing, making persistent storage and data movement increasingly prominent bottlenecks.

> **译**：近年来，长视野智能体的应用迅猛扩展，使得超长文本处理成为日益重要的模型工作负载。支持此类工作负载不仅需要高效的长序列处理，还需要大规模 KV 缓存的持久化存储、复用与传输。因此，KV 缓存管理已成为模型部署的一项基础能力，同时也给计算、存储和通信带来了重大挑战。先前在稀疏注意力方面的进展（DeepSeek-AI, 2025; DeepSeek-AI, 2026b）显著降低了长序列处理的计算成本，使得持久化存储和数据移动日益成为显著的瓶颈。

Specifically, DeepSeek-V4 (DeepSeek-AI, 2026b) combines a global attention branch spanning the full context with local Sliding-Window Attention (SWA). The global branch maintains global KV, comprising main KV and indexer K, while SWA maintains local KV states. For a fixed window size, SWA KV storage is bounded independently of sequence length. For sufficiently long sequences, global KV therefore dominates the runtime KV footprint, which is constrained by HBM capacity. In addition, certain KV are persisted for prefix reuse, referred to as persistent KV caches, which are constrained by SSD and host memory capacity. I/O and interconnect bandwidth also limit cache migration and loading. Together, these constraints limit serving throughput, increase deployment costs, and ultimately hinder the deployment and adoption of agents over longer task horizons and across broader application scenarios.

> **译**：具体而言，DeepSeek-V4（DeepSeek-AI, 2026b）将跨越完整上下文的全局注意力分支与局部滑动窗口注意力（SWA）相结合。全局分支维护全局 KV，包括主 KV 和索引器 K，而 SWA 则维护局部 KV 状态。对于固定的窗口大小，SWA KV 存储的有界性与序列长度无关。因此，对于足够长的序列，全局 KV 将主导运行时 KV 占用，该占用受限于 HBM 容量。此外，某些 KV 会被持久化以用于前缀复用，被称为持久化 KV 缓存，它们受限于 SSD 和主机内存容量。I/O 和互连带宽也限制了缓存的迁移与加载。这些限制共同制约了服务吞吐量，增加了部署成本，并最终阻碍了智能体在更长任务视野和更广泛应用场景中的部署与采用。

Further reducing the KV cache footprint is therefore critical to alleviating storage and communication bottlenecks and lowering the cost of long-context serving. To this end, we develop DeepSeek-V4.1-Flash, a multimodal Mixture-of-Experts (MoE) model designed for more aggressive KV cache compression. DeepSeek-V4.1-Flash has 552B backbone parameters, natively supports multimodal inputs, and accommodates contexts of up to one million tokens. We adopt a Causal Encoder-Decoder (CED) architecture, in which decoder global KV is projected from the final encoder hidden states. This design enables the model to activate 8B parameters per token during prefill and 16B during decode, which is particularly cost-effective for input-heavy agentic scenarios. Despite being considerably larger than DeepSeek-V4-Flash, DeepSeek-V4.1-Flash requires only approximately 1/4 as much runtime KV cache storage and 1/8 as much persistent KV cache storage at the same sequence length. Moreover, DeepSeek-V4.1-Flash delivers better overall performance than DeepSeek-V4-Flash.

> **译**：因此，进一步减少 KV 缓存占用对于缓解存储和通信瓶颈、降低长文本服务成本至关重要。为此，我们开发了 DeepSeek-V4.1-Flash，这是一款专为更激进的 KV 缓存压缩而设计的多模态混合专家（MoE）模型。DeepSeek-V4.1-Flash 拥有 5520 亿骨干参数，原生支持多模态输入，并可容纳高达 100 万 Token 的上下文。我们采用了因果编码器-解码器（CED）架构，其中解码器的全局 KV 是从最终编码器隐藏状态投影而来的。这种设计使模型能够在预填充时每个 Token 激活 80 亿参数，在解码时激活 160 亿参数，这对于以输入为主的智能体场景尤其具有成本效益。尽管 DeepSeek-V4.1-Flash 比 DeepSeek-V4-Flash 大得多，但在相同序列长度下，它仅需大约 1/4 的运行时 KV 缓存存储和 1/8 的持久化 KV 缓存存储。此外，DeepSeek-V4.1-Flash 提供了比 DeepSeek-V4-Flash 更好的整体性能。

This level of KV cache compression is achieved through joint optimizations in model architecture, cache precision, and deployment strategy. Conceptually, DeepSeek-V4 can be viewed as an SWA-based local-processing backbone augmented with compressed global context. This perspective motivates us to focus on simplifying the global branch while largely preserving the local attention design. At the architectural level, we design Compressed Sparse Attention 2 (CSA2), which applies cross-layer reuse to global KV (including main KV and indexer K) and Top-K indices to substantially reduce KV cache storage. CSA2 has three statically assigned modes: Full, Reindex, and Reuse. Full Mode generates global KV and performs indexing. Reindex Mode reuses the global KV from a preceding layer, and uses its own indexer Q to rescore the shared indexer K and select fresh Top-K indices. Reuse Mode reuses both global KV and the Top-K indices in a preceding layer, and directly performs sparse attention. In all three modes, each layer retains its own global Q and SWA KV. Sharing global KV and indexer K reduces duplicated cache storage. In addition, different from DeepSeek-V4 that employs the Compressed Sparse Attention (CSA)–Heavily Compressed Attention (HCA) hybrid architecture, DeepSeek-V4.1-Flash uses pure CSA2. At the cache-precision level, we use FP4 global KV caches during training with only marginal performance degradation. Together, CSA2 and FP4 KV caching reduce global KV cache storage to approximately 1/4 of that of DeepSeek-V4-Flash, as shown in Figure 1(b). At the deployment level, DeepSeek-V4.1-Flash, like DeepSeek-V4, uses Sliding-Window Attention (SWA) in every layer. In DeepSeek-V4, we use a hybrid strategy to balance the storage cost of persisting SWA KV caches against the computation required for exact reconstruction. Exact reconstruction requires replaying the most recent L×nwinL\times n_{\mathrm{win}} tokens, where LL is the number of layers and nwinn_{\mathrm{win}} is the SWA window size. In DeepSeek-V4.1-Flash, we introduce SWA Bounded Replay, which approximately reconstructs the required SWA KV states by replaying only the most recent nwinn_{\mathrm{win}} tokens. Our experiments show that this incurs only negligible performance degradation. This finding establishes a new storage–computation trade-off, allowing us to avoid persisting SWA KV cache to SSD while incurring a small amount of prefill recomputation. With SWA Bounded Replay, the persistent KV cache footprint is further reduced to approximately 1/8 of that of DeepSeek-V4-Flash. Together, these optimizations greatly ease pressure on HBM and SSD capacity, reduce deployment costs, and pave the way for deployment at a larger scale.

> **译**：这种级别的 KV 缓存压缩是通过模型架构、缓存精度和部署策略的协同优化来实现的。从概念上讲，DeepSeek-V4 可以被视为一个以 SWA 为基础的局部处理骨干网，并辅以压缩的全局上下文。这一视角促使我们在很大程度上保留局部注意力设计的同时，专注于简化全局分支。在架构层面，我们设计了压缩稀疏注意力 2（CSA2），它对全局 KV（包括主 KV 和索引器 K）以及 Top-K 索引应用跨层复用，从而大幅减少 KV 缓存存储。CSA2 具有三种静态分配的模式：全量模式（Full）、重索引模式（Reindex）和复用模式（Reuse）。全量模式生成全局 KV 并执行索引。重索引模式复用前一层的全局 KV，并使用自身的索引器 Q 重新对共享索引器 K 进行评分并选择最新的 Top-K 索引。复用模式则同时复用前一层的全局 KV 和 Top-K 索引，直接执行稀疏注意力。在这三种模式中，每一层都保留其自身的全局 Q 和 SWA KV。共享全局 KV 和索引器 K 减少了重复的缓存存储。此外，与采用压缩稀疏注意力（CSA）与高度压缩注意力（HCA）混合架构的 DeepSeek-V4 不同，DeepSeek-V4.1-Flash 使用了纯 CSA2。在缓存精度层面，我们在训练期间使用 FP4 全局 KV 缓存，性能损失微乎其微。如图 1(b) 所示，CSA2 和 FP4 KV 缓存共同将全局 KV 缓存存储降至 DeepSeek-V4-Flash 的约 1/4。在部署层面，DeepSeek-V4.1-Flash 与 DeepSeek-V4 一样，在每一层都使用了滑动窗口注意力（SWA）。在 DeepSeek-V4 中，我们采用了一种混合策略，以平衡持久化 SWA KV 缓存的存储成本与精确重构所需的计算量。精确重构需要重新计算最近的 \(L \times n_{\mathrm{win}}\) 个 Token，其中 \(L\) 是层数，\(n_{\mathrm{win}}\) 是 SWA 窗口大小。在 DeepSeek-V4.1-Flash 中，我们引入了 SWA 有界重放（SWA Bounded Replay），它仅通过重新计算最近的 \(n_{\mathrm{win}}\) 个 Token 来近似重构所需的 SWA KV 状态。我们的实验表明，这仅带来了微不足道的性能降级。这一发现确立了一种新的存储与计算权衡，使我们能够避免将 SWA KV 缓存持久化到 SSD，同时只需付出少量的预填充重新计算代价。借助 SWA 有界重放，持久化 KV 缓存占用进一步减少至 DeepSeek-V4-Flash 的约 1/8。这些优化共同大大缓解了 HBM 和 SSD 的容量压力，降低了部署成本，并为更大规模的部署铺平了道路。

Figure 2: Single-token Decode FLOPs versus context length across generations of DeepSeek models. We account for compute precision by weighting BF16, FP8, and FP4 operations by 11, 0.50.5, and 0.250.25, respectively. DeepSeek-V4.1-Flash maintains nearly constant Decode FLOPs as context length increases, substantially reducing the computational cost of long-context scenarios.

> **译**：图 2：各代 DeepSeek 模型单 Token 解码 FLOPs 与上下文长度的对比。我们在计算大小时通过对 BF16、FP8 和 FP4 操作分别赋予 1、0.5 和 0.25 的权重来考虑计算精度。随着上下文长度的增加，DeepSeek-V4.1-Flash 保持了几乎恒定的解码 FLOPs，大幅降低了长上下文场景的计算成本。

Complementing CED and CSA2, we further streamline the original DeepSeek-V4 architecture. Additionally, we upgrade the original mHC (Xie et al., 2026) design to Single-Pass mHC, with an accompanying Mega-mHC deployment kernel that halves activation memory traffic relative to the original four-kernel implementation. Furthermore, we integrate the Engram (Cheng et al., 2026b) conditional memory module to strengthen model capabilities. We also introduce the DSpark (Cheng et al., 2026a) speculative decoding architecture to improve decoding efficiency through semi-autoregressive draft generation and confidence-scheduled verification. With all the architectural improvements combined, the single-token Decode FLOPs of DeepSeek-V4.1-Flash remain nearly constant across context lengths. Figure 2 shows that extending the context length 256-fold, from 4K to 1M, increases its Decode FLOPs by only 1/4, significantly less than the growth observed for DeepSeek-V4-Flash.

> **译**：在 CED 和 CSA2 的基础上，我们进一步简化了最初的 DeepSeek-V4 架构。此外，我们将原有的 mHC（Xie 等人，2026）设计升级为单次传递 mHC（Single-Pass mHC），并配备了 Mega-mHC 部署内核，相比原有的四内核实现，其激活内存流量减半。不仅如此，我们还整合了 Engram（Cheng 等人，2026b）条件内存模块以增强模型能力。我们还引入了 DSpark（Cheng 等人，2026a）投机解码架构，通过半自回归草稿生成和置信度调度验证来提高解码效率。结合所有架构改进，DeepSeek-V4.1-Flash 的单 Token 解码 FLOPs 在不同上下文长度下保持几乎恒定。如图 2 所示，将上下文长度扩大 256 倍（从 4K 增至 1M）仅使其解码 FLOPs 增加了 1/4，远低于 DeepSeek-V4-Flash 所观察到的增长。

To fully realize the KV cache compression benefits of these architectural designs and further improve training and inference efficiency, we systematically co-optimize the training infrastructure and inference system for DeepSeek-V4.1-Flash, ensuring efficient and scalable large-scale multimodal training and long-context deployment. Training infrastructure supports disaggregated vision-encoder execution, balanced image sharding for long sequences, and cross-stage shared-state management for attention reuse. The inference system implements Encoder and Decoder SWA Bounded Replay paths. Further optimizations include communication–computation overlap, sharded Engram embedding tables, and inference kernel fusion. In particular, each CSA2 Reuse Mode layer executes with only 15 kernels during prefill and 11 during decode. We also separate long-lived global KV storage from short-lived encoder SWA KV in host memory, using bounded replay to approximately reconstruct missing encoder SWA states.

> **译**：为了充分发挥这些架构设计的 KV 缓存压缩优势，并进一步提升训练和推理效率，我们对 DeepSeek-V4.1-Flash 的训练基础设施和推理系统进行了系统的协同优化，确保高效且可扩展的大规模多模态训练与长上下文部署。训练基础设施支持分离式视觉编码器执行、针对长序列的平衡图像分片，以及用于注意力复用的跨阶段共享状态管理。推理系统实现了编码器和解码器的 SWA 有界重放路径。进一步的优化包括通信与计算重叠、分片的 Engram 嵌入表以及推理内核融合。特别是，每个 CSA2 复用模式层在预填充阶段仅执行 15 个内核，在解码阶段仅执行 11 个。我们还将长生命周期的全局 KV 存储与宿主机内存中短生命周期的编码器 SWA KV 分离开来，使用有界重放来近似重构缺失的编码器 SWA 状态。

During pre-training, we train DeepSeek-V4.1-Flash on a large-scale multimodal corpus comprising 45T tokens. Sparse attention is trained from scratch at a sequence length of 64K, without any dense attention warmup stages. After pre-training, the model possesses native multimodal capabilities and supports contexts of up to one million tokens. In our evaluations, DeepSeek-V4.1-Flash-Base achieves world knowledge, reasoning and coding abilities comparable to DeepSeek-V4-Pro-Base, and delivers 5%–10% improvements on held-out evaluations, using only 1/3 total parameters and 1/4 activated parameters. Together, these results highlight its strong parameter efficiency and reflect improvements in training data quality for real-world deployment.

> **译**：在预训练期间，我们在包含 45T Token 的大规模多模态语料库上训练了 DeepSeek-V4.1-Flash。稀疏注意力从头开始在 64K 序列长度下进行训练，没有任何密集注意力预热阶段。预训练完成后，该模型具备了原生多模态能力，并支持高达 100 万 Token 的上下文。在我们的评估中，DeepSeek-V4.1-Flash-Base 实现了与 DeepSeek-V4-Pro-Base 相当的世界知识、推理和编码能力，并且在仅使用 1/3 的总参数和 1/4 的激活参数的情况下，在留存评估（held-out evaluations）中带来了 5%–10% 的提升。这些结果共同凸显了其强大的参数效率，并反映出实际部署中训练数据质量的提升。

Building on this base model, we conduct post-training to elicit its reasoning and agentic capabilities. In contrast to the architectural innovations described above, our post-training introduces no algorithmic innovation: the recipe follows the standard paradigm of supervised fine-tuning (SFT) followed by reinforcement learning (RL) and on-policy distillation (OPD), without any modification beyond well-established practice used in DeepSeek-V4 development (DeepSeek-AI, 2026b). All substantive changes lie instead in the data pipeline. We develop large-scale automated pipelines for data synthesis and environment construction, and progressively scale the data, tasks, and rollouts employed during RL, thereby extending the model’s capabilities across textual, multimodal, and agentic domains. Figure 1(a) summarizes DeepSeek-V4.1-Flash’s performance on core agentic benchmarks. Our evaluation shows that, despite its compact size, DeepSeek-V4.1-Flash exhibits a distinctive capability profile:

> **译**：在此基础模型之上，我们进行后训练以激发其推理和智能体（Agent）能力。与上述架构创新相比，我们的后训练未引入任何算法创新：其方法遵循监督微调（SFT） seguida 紧随其后的强化学习（RL）和在线策略蒸馏（OPD）的标准范式，除了 DeepSeek-V4 开发（DeepSeek-AI，2026b）中使用且行之有效的惯例之外，没有任何修改。所有实质性变化都在于数据流水线。我们开发了用于数据合成和环境构建的大规模自动化流水线，并在 RL 期间逐步扩大数据、任务和采样轨迹（rollout）的规模，从而将模型的能力扩展到文本、多模态和智能体领域。图 1(a) 总结了 DeepSeek-V4.1-Flash 在核心智能体基准测试上的性能。我们的评估表明，尽管体量紧凑，但 DeepSeek-V4.1-Flash 展现出了独特的能力特征：

- •

Reasoning. The model delivers strong reasoning ability, sustaining high accuracy on reasoning-intensive benchmarks such as mathematics and competitive programming, showing comparable performance with top open-source models, such as Kimi-K3(Team et al., 2026a) and DeepSeek-V4-Pro.

> **译**：推理。该模型提供了强大的推理能力，在数学和竞技编程等推理密集型基准测试中保持了高准确率，展现出与 Kimi-K3（Team 等人，2026a）和 DeepSeek-V4-Pro 等顶级开源模型相当的性能。

- •

Agent. DeepSeek-V4.1-Flash achieves performance on par with closed-source frontier models across standard agentic benchmarks like Terminal-Bench 2.1 (Merrill et al., 2026), DeepSWE v1.1 (DataCurve, 2026), and AutomationBench (Shepard and Salimans, 2026). It has proven fully capable of handling everyday coding tasks and white-collar workflows. However, a gap with giant models remains on science-oriented agentic tasks, such as Terminal-Bench 4.0 (Marten et al., 2026a), that require expert-level domain knowledge.

> **译**：智能体。DeepSeek-V4.1-Flash 在 Terminal-Bench 2.1（Merrill 等人，2026）、DeepSWE v1.1（DataCurve，2026）和 AutomationBench（Shepard 和 Salimans，2026）等标准智能体基准测试上，达到了与闭源前沿模型相媲美的性能。事实证明，它完全有能力处理日常编码任务和白领工作流。然而，在需要专家级领域知识的科学导向型智能体任务（如 Terminal-Bench 4.0，Marten 等人，2026a）上，与巨型模型之间仍存在一定差距。

- •

Multimodal. Within the multimodal domain, the model surpasses top-tier open-source competitors like Kimi-K3 specifically on benchmarks evaluating visual reasoning and the interpretation of professional charts. Beyond formal metrics, it also exhibits practical utility in real-world visual agentic workflows, such as frontend development and office automation, where it can utilize rendered screen captures for visual inspection and self-correction. Nevertheless, we acknowledge that a distinct overall performance gap remains when compared to giant closed-source systems.

> **译**：多模态。在多模态领域，该模型在评估视觉推理和专业图表理解的基准测试中，超越了 Kimi-K3 等顶级开源竞争对手。除正式指标外，它还在前端开发和办公自动化等真实世界的视觉智能体工作流中展现出实用性，能够利用渲染的屏幕截图进行视觉检查和自我纠正。不过，我们承认，与巨型闭源系统相比，整体性能仍存在明显的差距。

These results indicate that DeepSeek-V4.1-Flash can already match closed-source frontier models on the vast majority of benchmarks, and is capable of completing over 95% of real-world tasks. Meanwhile, its small activation footprint yields low inference latency and serving cost. We therefore believe that DeepSeek-V4.1-Flash offers a favorable trade-off between capability and efficiency, and can serve as a fast, affordable assistant supporting the daily work of a broad population of users. In summary, DeepSeek-V4.1-Flash simultaneously improves model intelligence and inference efficiency while reducing deployment costs. It substantially lowers the cost barrier to deploying long-horizon agents at scale and creates new opportunities for their adoption across a broader range of scenarios. DeepSeek-V4.1-Flash also serves as a new starting point for our continued scaling efforts. Building on this foundation, we will pursue the joint scaling of model architecture, pre-training, and post-training to further explore the frontier of model intelligence.

> **译**：这些结果表明，DeepSeek-V4.1-Flash 已经在绝大多数基准测试中匹敌闭源前沿模型，并能够完成超过 95% 的真实世界任务。同时，其较小的激活占用带来了较低的推理延迟和提供服务的成本。因此，我们认为 DeepSeek-V4.1-Flash 在能力和效率之间实现了良好的折中，可以作为快速、经济的助手，支持广大用户的日常工作。综上所述，DeepSeek-V4.1-Flash 在降低部署成本的同时，同步提升了模型智能和推理效率。它大幅降低了大规模部署长视野智能体的成本门槛，并为更广泛场景下的应用创造了新的机遇。DeepSeek-V4.1-Flash 也是我们持续进行缩放（Scaling）努力的新起点。在此基础上，我们将追求模型架构、预训练和后训练的联合缩放，进一步探索模型智能的前沿。

Figure 3: Overall architecture of DeepSeek-V4.1-Flash. The 40-layer network is divided into a causal encoder and a decoder, each with 20 layers. All feed-forward layers use standard DeepSeekMoE. The first two encoder layers use sliding window attention (SWA); the rest use Compressed Sparse Attention 2 (CSA2), with CSA2(ratio, mode) specifying the compression ratio and mode. The model also uses Single-Pass mHC, Engram, DSpark, and a Hierarchical Sparse Indexer.

> **译**：图 3：DeepSeek-V4.1-Flash 的整体架构。该 40 层网络分为因果编码器和解码器，各包含 20 层。所有前馈层均采用标准的 DeepSeekMoE。前两层编码器使用滑动窗口注意力（SWA）；其余层使用压缩稀疏注意力 2（CSA2），其中 CSA2（比率，模式）指定了压缩比和模式。该模型还使用了单次 mHC（Single-Pass mHC）、Engram、DSpark 以及分层稀疏索引器。

## 2 Architecture

### 2.1 Overview

DeepSeek-V4.1-Flash is a multimodal mixture-of-experts (MoE) Transformer that takes images and text as input and generates text autoregressively. Its language backbone comprises 40 causal Transformer layers, organized into a 20-layer causal encoder followed by a 20-layer decoder. Each layer incorporates both global attention and sliding window attention (SWA), except for the first two layers, which use SWA only. A vision encoder and an MLP projector convert images into visual embeddings that are processed jointly with text embeddings, with multimodal data incorporated from the start of language-model pre-training. Overall, DeepSeek-V4.1-Flash has 552B backbone parameters and 196B Engram parameters, activating 8B parameters per token during prefill and 16B during decode. Figure 3 illustrates the overall architecture of DeepSeek-V4.1-Flash.

> **译**：DeepSeek-V4.1-Flash 是一种多模态混合专家（MoE）Transformer，以图像和文本作为输入并自回归生成文本。其语言骨干网包含 40 个因果 Transformer 层，组织为由 20 层因果编码器后接 20 层解码器。除了前两层仅使用滑动窗口注意力（SWA）之外，每一层都结合了全局注意力和 SWA。视觉编码器和 MLP 投影仪将图像转换为视觉嵌入，与文本嵌入进行联合处理，并在语言模型预训练之初就纳入了多模态数据。总体而言，DeepSeek-V4.1-Flash 拥有 552B 的骨干网参数和 196B 的 Engram 参数，在预填充（prefill）期间每 Token 激活 8B 参数，在解码期间激活 16B。图 3 展示了 DeepSeek-V4.1-Flash 的整体架构。

The Causal Encoder–Decoder (CED) architecture and Compressed Sparse Attention 2 (CSA2) address complementary costs of long-context inference. CED constructs the decoder’s global key-value (KV) cache from encoder outputs, allowing most prompt tokens to bypass full decoder computation while retaining layer-local sliding-window attention. This nearly halves prefill computation, lowering the cost of processing new or uncached inputs in agentic workloads with growing contexts. CSA2 shares global KV across layers to reduce cache storage and reuses sparse selections to reduce indexing work. In the decoder, a Hierarchical Sparse Indexer restricts later indexers to a candidate pool selected by an earlier indexer, further reducing the number of entries scored per query.

> **译**：因果编码器-解码器（CED）架构与压缩稀疏注意力 2（CSA2）解决了长上下文推理中互补的成本问题。CED 从编码器输出构建解码器的全局键值（KV）缓存，允许大多数提示词 Token 跳过完整的解码器计算，同时保留层局部的滑动窗口注意力。这几乎将预填充计算量减半，降低了在上下文不断增长的智能体工作流中处理新输入或未缓存输入的成本。CSA2 在各层之间共享全局 KV 以减少缓存存储，并重用稀疏选择以减少索引工作。在解码器中，分层稀疏索引器将后续索引器限制在由早期索引器所选的候选池中，进一步减少了每个查询评分的条目数。

We retain the shared and fine-grained routed experts of DeepSeekMoE (Dai et al., 2024), and introduce modality-specific load balancing (Wang et al., 2024a) for image and text tokens. Single-Pass mHC (Xie et al., 2026) revises residual-stream mixing to enable more efficient kernel fusion, and Engram (Cheng et al., 2026b) adds sparsely accessed conditional memory. We omit the MTP module during backbone pre-training and use DSpark (Cheng et al., 2026a) for speculative decoding. We train DSpark separately after the backbone pre-training stage. Additionally, we compress the main KV cache to FP4 to further reduce storage overhead. The following sections describe these components and the corresponding optimization changes.

> **译**：我们保留了 DeepSeekMoE（Dai 等人，2024 年）共享和细粒度路由的专家，并为图像和文本 Token 引入了特定模态的负载均衡（Wang 等人，2024a）。单次 mHC（Single-Pass mHC，Xie 等人，2026 年）修改了残差流混合，以实现更高效的算子融合（kernel fusion），而 Engram（Cheng 等人，2026b）则增加了稀疏访问的条件内存。我们在骨干网预训练期间省略了 MTP 模块，并使用 DSpark（Cheng 等人，2026a）进行投机解码。我们在骨干网预训练阶段之后单独训练 DSpark。此外，我们将主 KV 缓存压缩至 FP4，以进一步降低存储开销。以下各节将描述这些组件及相应的优化调整。

#### 2.1.1 Multimodal Architecture

The multimodal input pathway comprises a vision encoder and an MLP projector. For each input image, the vision encoder produces a spatial grid of visual features. A 3×33\times 3 pixel-unshuffle operation then rearranges each local neighborhood along the channel dimension, reducing the spatial resolution before the MLP projector maps the features to the hidden dimension of the language backbone. Finally, the resulting visual embeddings are inserted at the corresponding image-token positions in the input embedding sequence and processed jointly with text embeddings by the language backbone.

> **译**：多模态输入通路包含一个视觉编码器和一个 MLP 投影仪。对于每个输入图像，视觉编码器生成空间网格状的视觉特征。随后，一个 \(3\times3\) 像素混洗（pixel-unshuffle）操作沿通道维度重新排列每个局部邻域，在 MLP 投影仪将特征映射到语言骨干网的隐藏维度之前降低空间分辨率。最后，生成的视觉嵌入被插入到输入嵌入序列中对应的图像 Token 位置，并由语言骨干网与文本嵌入进行联合处理。

DeepSeek-ViT

We train a vision encoder named DeepSeek-ViT from scratch to natively process images at varying resolutions. We build DeepSeek-ViT on the Vision Transformer (Dosovitskiy et al., 2021) architecture with several modifications. To accommodate inputs of arbitrary resolutions, we replace standard absolute positional embeddings with 2D-RoPE. To align the ViT more closely with LLM design principles, we replace the patch embedding layer’s convolution with a linear projection to ensure compatibility with the Muon optimizer. We also adopt RMSNorm (Zhang and Sennrich, 2019) for normalization and SwiGLU (Shazeer, 2020) as the activation function. Before feeding visual features into the LLM, we apply a pixel-unshuffle operation with 3×33\times 3 downsampling to reduce the visual token count by a factor of nine, effectively supporting input resolutions up to approximately 1344×13441344\times 1344 pixels.

> **译**：我们从头训练了一个名为 DeepSeek-ViT 的视觉编码器，以原生处理各种分辨率的图像。我们在 Vision Transformer（Dosovitskiy 等人，2021 年）架构的基础上构建了 DeepSeek-ViT，并进行了多项修改。为了适应任意分辨率的输入，我们用 2D-RoPE 替换了标准的绝对位置嵌入。为了使 ViT 更紧密地契合 LLM 设计原则，我们将 patch 嵌入层的卷积替换为线性投影，以确保与 Muon 优化器的兼容性。我们还采用 RMSNorm（Zhang 和 Sennrich，2019）进行归一化，并使用 SwiGLU（Shazeer，2020）作为激活函数。在将视觉特征输入 LLM 之前，我们应用了带有 \(3\times3\) 下采样的像素混洗操作，将视觉 Token 数量减少了九倍，从而有效支持最高约 \(1344\times1344\) 像素的输入分辨率。

Multimodal Auxiliary-loss-free Load Balancing for MoEs

> **译**：面向 MoE 的多模态无辅助损失负载均衡

Image and text tokens exhibit distinct representation distributions and may induce different expert-routing preferences in MoEs. Balancing their aggregate load may therefore obscure modality-specific imbalance. To address this issue, we extend auxiliary-loss-free load balancing (Wang et al., 2024a) by maintaining separate expert-wise correction biases for text and image tokens. During routing, each token uses the correction biases associated with its modality for expert selection, while the original routing scores are retained for weighting the selected expert outputs. After each training step, the two sets of biases are updated independently according to their respective expert loads. This design balances expert utilization within each modality and contributes to stable and efficient multimodal training.

> **译**：图像和文本 Token 表现出不同的表征分布，并可能在 MoE 中诱导不同的专家路由偏好。因此，平衡它们的聚合负载可能会掩盖特定模态的不均衡。为了解决这一问题，我们通过为文本和图像 Token 维护各自独立的专家级修正偏置（correction biases），扩展了无辅助损失负载均衡（Wang 等人，2024a）。在路由期间，每个 Token 使用与其模态相关的修正偏置进行专家选择，同时保留原有的路由得分来对所选的专家输出进行加权。在每个训练步骤之后，这两组偏置根据各自的专家负载独立更新。这种设计平衡了各模态内部的专家利用率，并有助于实现稳定且高效的多模态训练。

### 2.2 Causal Encoder-Decoder (CED)

In agentic workflows, frequent tool calls generate extensive prefill requests, imposing severe computational overhead when KV caches miss. To alleviate this prefill bottleneck, we propose the Causal Encoder-Decoder (CED) architecture, inspired by YOCO (Sun et al., 2024). YOCO reduces prefill computation by allowing the upper half of the layers to directly share the KV cache generated by the lower half. Building upon this concept, CED introduces a series of structural improvements to enhance both the overall KV cache capacity and the computational depth of KV generation. Consequently, CED successfully reduces nearly half of the prefill computation while maintaining performance comparable to the baseline.

> **译**：在智能体工作流中，频繁的工具调用会生成大量的预填充请求，当 KV 缓存未命中时，会带来沉重的计算开销。为了缓解这一预填充瓶颈，受 YOCO（Sun 等人，2024 年）启发，我们提出了因果编码器-解码器（CED）架构。YOCO 通过允许高层直接共享底层生成的 KV 缓存，减少了预填充计算。在此概念的基础上，CED 引入了一系列结构改进，以增强整体 KV cache 容量和 KV 生成的计算深度。因此，CED 在保持与基线相当的性能的同时，成功将近一半的预填充计算量减半。

For global attention, CED treats the bottom L/2L/2 layers of the Transformer as the causal encoder. For the upper half layers (i.e., the decoder, l>L/2l>L/2), the KV entries are not derived from their respective hidden states HlH_{l}. Instead, they are projected directly from the hidden state of the (L/2)(L/2)-th layer, HL/2H_{L/2}, using layer-dependent projection weights (WlK​VW_{l}^{KV} and WlZW_{l}^{Z}):

> **译**：对于全局注意力，CED 将 Transformer 的底部 $L/2$ 层视作因果编码器。对于上半层（即解码器，$l > L/2$），KV 条目并非由各自的隐藏状态 $H_{l}$ 导出，而是通过层相关的投影权重（$W_{l}^{KV}$ 和 $W_{l}^{Z}$），直接从第 $L/2$ 层的隐藏状态 $H_{L/2}$ 投影得到：

 |  | Cl=HL/2​WlK​V,Zl=HL/2​WlZ,l>L2,C_{l}=H_{L/2}W_{l}^{KV},\quad Z_{l}=H_{L/2}W_{l}^{Z},\quad l>\frac{L}{2}, |  | (1)

where CC and ZZ represent the KV entries and their corresponding compression weights, respectively. This design allows CED to compute only the first half of the layers during the prefill phase, acquiring the upper-layer global KV cache with minimal computational cost.

> **译**：其中 $C$ 和 $Z$ 分别代表 KV 条目及其对应的压缩权重。这种设计使 CED 在预填充（prefill）阶段只需计算前一半的层，便能以极小的计算成本获取上层全局 KV 缓存。

For sliding window attention (SWA), CED maintains the conventional layer-wise computation across all layers. Specifically, for any layer ll, the local keys and values are derived directly from the current layer’s hidden state HlH_{l}. This design effectively increases the computational depth of local KV generation. However, maintaining this layer-wise computation necessitates an SWA replay process. During the prefill phase, computing the SWA KV cache for the decoder requires processing an additional nwin×L/2n_{\mathrm{win}}\times L/2 tokens (where nwinn_{\mathrm{win}} denotes the window size). For multi-turn interactions with short prompts per turn, this computational overhead in the decoder becomes non-negligible. Fortunately, prior work (Chen et al., 2025) has shown that the actual effective receptive field of SWA is much smaller than the theoretical nwin×L/2n_{\mathrm{win}}\times L/2. Motivated by this observation, we introduce Decoder SWA Bounded Replay, which only prefills the last nwinn_{\mathrm{win}} tokens of the prompt for the SWA computation, thereby significantly reducing the computational cost. Further details are provided in Section 3.2.2.

> **译**：对于滑动窗口注意力（SWA），CED 在所有层中保持传统的逐层计算。具体而言，对于任意层 $l$，局部键和值直接由当前层的隐藏状态 $H_{l}$ 导出。这种设计有效增加了局部 KV 生成的计算深度。然而，保持这种逐层计算需要进行 SWA 重放（replay）过程。在预填充阶段，为解码器计算 SWA KV 缓存需要处理额外的 $n_{\mathrm{win}}\times L/2$ 个 Token（其中 $n_{\mathrm{win}}$ 表示窗口大小）。对于每轮提示较短的多轮交互，解码器中的这种计算开销变得不可忽视。幸运的是，先前的工作（Chen 等，2025）表明，SWA 的实际有效感受野远小于理论上的 $n_{\mathrm{win}}\times L/2$。受此观察启发，我们引入了解码器 SWA 有界重放（Decoder SWA Bounded Replay），它在 SWA 计算中仅预填充提示的最后 $n_{\mathrm{win}}$ 个 Token，从而显著降低了计算成本。更多细节将在第 3.2.2 节中介绍。

Overall, for a sequence length N≫nwinN\gg n_{\mathrm{win}}, CED reduces the prefill complexity from 𝒪⁡(N​L)\mathcal{O}(NL) to 𝒪⁡(N​L/2+nwin×L/2)≈𝒪⁡(N​L/2)\mathcal{O}(NL/2+n_{\mathrm{win}}\times L/2)\approx\mathcal{O}(NL/2), effectively halving the overall computation.

> **译**：总体而言，对于序列长度 $N \gg n_{\mathrm{win}}$，CED 将预填充复杂度从 $\mathcal{O}(NL)$ 降至 $\mathcal{O}(NL/2 + n_{\mathrm{win}}\times L/2) \approx \mathcal{O}(NL/2)$，从而将整体计算量有效地减半。

Figure 4: Three operating modes of CSA2. The modes differ in how they obtain main KV, indexer K, and Top-K indices. Green blocks indicate quantities computed in the current layer; yellow blocks indicate main KV and indexer K reused from the most recent Full Mode layer; while red blocks indicate Top-K indices reused from the most recent index-producing (Full or Reindex Mode) layer. All three modes compute main Q and SWA KV in the current layer.

> **译**：图 4：CSA2 的三种运行模式。这些模式的区别在于它们如何获取主 KV、索引器 K 以及 Top-K 索引。绿色块表示在当前层计算的量；黄色块表示从最近的 Full 模式层重用自主 KV 和索引器 K；而红色块表示从最近产生索引的（Full 或 Reindex 模式）层重用的 Top-K 索引。所有三种模式都在当前层计算主 Q 和 SWA KV。

### 2.3 Compressed Sparse Attention 2 (CSA2)

Serving long contexts requires controlling both KV cache storage and attention computation. These costs can be reduced along three multiplicative dimensions: the entry size, where GQA (Ainslie et al., 2023) reduces the number of KV heads and MLA (DeepSeek-AI, 2024a) shares a small latent across heads; the sequence dimension, where every mm tokens are compressed into one entry, like CSA and HCA in DeepSeek-V4 (DeepSeek-AI, 2026b); and the layer dimension, where some layers reuse the caches (Brandon et al., 2024) and selections of other layers instead of keeping their own, or are replaced altogether by more efficient layers. Prior work has shown that compression along the layer dimension is effective: IndexCache (Bai et al., 2026) reuses Top-K indices across layers to cut indexer computation; YOIO (Sun et al., 2026b) computes the sparse routing once and shares it across all layers; and HySparse (Gao et al., 2026) lets sparse layers reuse the KV cache of dense layers. However, index reuse alone saves no main KV storage, network-wide routing sharing limits performance, and hybrid designs still retain full attention layers; more importantly, none of these methods covers all three multiplicative dimensions.

> **译**：服务长上下文需要同时控制 KV 缓存存储和注意力计算。这些成本可以在三个相乘的维度上进行缩减：条目维度（Entry size），其中 GQA（Ainslie 等，2023）减少了 KV 头数，而 MLA（DeepSeek-AI, 2024a）在各个头之间共享一个小型潜变量；序列维度（Sequence dimension），其中每 $m$ 个 Token 被压缩为一个条目，如 DeepSeek-V4 中的 CSA 和 HCA（DeepSeek-AI, 2026b）；以及层维度（Layer dimension），其中某些层重用缓存（Brandon 等，2024）和来自其他层的选择，而不是保留它们自己的缓存，或者被更高效的层完全取代。先前的工作表明，沿层维度的压缩是有效的：IndexCache（Bai 等，2026）跨层重用 Top-K 索引以削减索引器计算；YOIO（Sun 等，2026b）计算一次稀疏路由并在所有层之间共享；HySparse（Gao 等，2026）允许稀疏层重用密集层的 KV 缓存。然而，单纯的索引重用无法节省主 KV 存储，网络范围内的路由共享限制了性能，且混合设计仍然保留了完整的注意力层；更重要的是，这些方法没有一种涵盖了所有三个相乘的维度。

CSA2 exploits the three dimensions jointly: it shares main KV and indexer K across layers and allows layers to reuse Top-K indices, with cache sharing and index reuse decoupled. It combines these reuse strategies with a simplified compressor and a Hierarchical Sparse Indexer that narrows the search domain of subsequent indexing layers in the Decoder.

> **译**：CSA2 联合利用这三个维度：它跨层共享主 KV 和索引器 K，并允许层重用 Top-K 索引，同时将缓存共享与索引重用解耦。它将这些重用策略与一个简化的压缩器以及一个分层稀疏索引器（Hierarchical Sparse Indexer）结合起来，后者缩小了解码器中后续索引层的搜索域。

Similar to CSA, CSA2 includes a lightweight indexer that scores the main KV entries using indexer Q and indexer K and selects the Top-K entries for each query. Each Q attends to the selected entries together with the layer-local sliding-window KV (SWA KV). CSA2 also includes the uncompressed main KV setting as a special case with a compression ratio of 1. Meanwhile, CSA2 simplifies both the compressor and the indexer. In CSA, a compression ratio of mm produces each main KV entry from 2​m2m original KV cache entries, with overlapping source entries for adjacent compressed entries. It also includes absolute positional embedding to encode the positions of these 2​m2m entries during compression. CSA2 removes this overlap and absolute positional embedding. In addition, CSA2 obtains indexer K by projecting main KV entries, replacing CSA’s separate compression path from hidden states. Both designs simplify the implementation and increase the training efficiency.

> **译**：与 CSA 类似，CSA2 包含一个轻量级索引器，该索引器使用索引器 Q 和索引器 K 对主 KV 条目进行评分，并为每个 Query 选择 Top-K 条目。每个 Query 将所选条目与层局部的滑动窗口 KV（SWA KV）结合进行注意力计算。CSA2 还将未压缩的主 KV 设置作为压缩比为 1 的特例。同时，CSA2 简化了压缩器和索引器。在 CSA 中，压缩比 $m$ 通过 $2m$ 个原始 KV 缓存条目生成每个主 KV 条目，相邻压缩条目之间存在重叠的源条目。它还包含绝对位置编码，在压缩过程中对这 $2m$ 个条目的位置进行编码。CSA2 移除了这种重叠和绝对位置编码。此外，CSA2 通过投影主 KV 条目来获取索引器 K，取代了 CSA 从隐藏状态出发的独立压缩路径。这两种设计都简化了实现并提高了训练效率。

Sections 2.3.1 and 2.3.2 describe the cross-layer reuse strategies and the Hierarchical Sparse Indexer, respectively.

> **译**：第 2.3.1 节和第 2.3.2 节分别描述了跨层重用策略和分层稀疏索引器。

#### 2.3.1 Cross-Layer KV and Index Reuse

Each CSA2 layer is statically assigned one of three modes: Full, Reindex, or Reuse. In all three modes, the layer computes its own query and SWA KV and uses them together with the selected main KV entries to produce a new attention output. The modes differ in how they obtain main KV, indexer K, and Top-K indices. Figure 4 illustrates the three modes.

> **译**：每个 CSA2 层被静态分配以下三种模式之一：Full（全量模式）、Reindex（重新索引模式）或 Reuse（重用模式）。在这三种模式中，该层都计算自己的 Query 和 SWA KV，并将其与所选的主 KV 条目一起使用以产生新的注意力输出。这些模式的区别在于它们如何获取主 KV、索引器 K 和 Top-K 索引。图 5 说明了这三种模式。

Full Mode. The layer computes its own main KV and indexer Q, projects indexer K from that main KV, and runs the indexer to produce fresh Top-K indices. It therefore executes the complete CSA2 computation path and has the same component responsibilities as a complete CSA layer in DeepSeek-V4.

> **译**：Full 模式。该层计算自己的主 KV 和索引器 Q，从该主 KV 中投影出索引器 K，并运行索引器以产生新鲜的 Top-K 索引。因此，它执行完整的 CSA2 计算路径，并具有与 DeepSeek-V4 中完整 CSA 层相同的组件职责。

Reindex Mode. The layer reuses the most recent available main KV from a preceding layer together with its corresponding indexer K. The indexer computes its own query, rescores the reused keys, and produces fresh Top-K indices. This allows the sparse selection to change across layers while main KV and indexer K remain shared.

> **译**：Reindex 模式。该层重用来自前一层的最近可用主 KV，及其对应的索引器 K。索引器计算自己的 Query，对重用的键重新打分，并产生新鲜的 Top-K 索引。这使得稀疏选择能够在层与层之间变化，同时主 KV 和索引器 K 保持共享。

Reuse Mode. The layer reuses the most recent available main KV and the latest Top-K indices computed against that main KV by a preceding layer in Full or Reindex Mode. It performs attention using this selection without computing indexer Q or evaluating index scores.

> **译**：Reuse 模式。该层重用由前一层（处于 Full 或 Reindex 模式）计算得到的最近可用主 KV，以及针对该主 KV 计算的最新 Top-K 索引。它使用此选择执行注意力计算，而无需计算索引器 Q 或评估索引分数。

Sharing main KV and indexer K reduces cache storage, while reusing Top-K indices avoids additional indexer computation. Reindex Mode preserves cache sharing while allowing the selected entries to change across layers. When CSA2 is combined with CED, the decoder layer assigned to Full Mode computes its own global KV from the hidden state of the (L/2)(L/2)-th layer, i.e. the last layer of the causal encoder. The Reindex and Reuse Modes are unchanged.

> **译**：共享主 KV 和索引器 K 可以减少缓存存储，而重用 Top-K 索引则避免了额外的索引器计算。Reindex 模式在保持缓存共享的同时，允许所选条目在层与层之间变化。当 CSA2 与 CED 结合时，分配给 Full 模式的解码器层会根据第 $L/2$ 层（即因果编码器的最后一层）的隐藏状态计算其自己的全局 KV。Reindex 和 Reuse 模式保持不变。

Figure 5: Hierarchical Sparse Indexer. Each square represents a position; green squares mark selected indices, and blue rectangles mark blocks selected based on their maximum indexer scores. The decoder’s first CSA2 layer in Full mode selects its own Top-512 indices and builds a shared candidate pool from the selected blocks for subsequent layers. CSA2 layers in Reindex mode then select their Top-512 indices from this pool.

> **译**：图 5：分层稀疏索引器（Hierarchical Sparse Indexer）。每个正方形代表一个位置；绿色正方形标记选定的索引，蓝色矩形标记根据其最大索引器分数选定的块。解码器中处于 Full 模式的第一层 CSA2 选择其自己的 Top-512 索引，并从所选块中为后续层构建一个共享的候选池。随后，Reindex 模式下的 CSA2 层从该池中选择其 Top-512 索引。

#### 2.3.2 Hierarchical Sparse Indexer

Cross-layer index reuse reduces the number of indexer evaluations, but the remaining indexers still score the full causally visible context. For extremely long contexts, this cost remains a major computational bottleneck. Prior work introduced indexer sparsity by scoring and pruning pooled block representations before token-level indexing (Xu et al., 2026b). We find that in the decoder, information from shallower indexers can naturally be used to restrict the candidates considered by deeper indexers without adding any extra state. We therefore introduce the Hierarchical Sparse Indexer, which is used only in the decoder of CED to reduce this repeated scoring during decode. For each query, the first layer assigned to Full Mode constructs a candidate pool that later re-indexing layers use as their search domain. For a fixed candidate-pool size, this changes the per-query cost of deeper indexers from linear in context length to constant. The mechanism is training-aware and introduced in post-training: the candidate restriction is applied identically during training and inference, so deeper indexers are optimized under the same search domain they use at inference. Figure 5 illustrates this process.

> **译**：跨层索引复用减少了索引器评估的次数，但剩余的索引器依然需要对整个因果可见上下文进行打分。对于极长的上下文而言，这一成本仍然是主要的计算瓶颈。先前的工作引入了索引器稀疏性，在进行词元级索引之前，先对合并的块表征进行打分和剪枝（Xu et al., 2026b）。我们发现在解码器中，较浅层索引器产生的信息可以自然地用于限制较深层索引器所考虑的候选对象，而无需添加任何额外的状态。因此，我们引入了分层稀疏索引器（Hierarchical Sparse Indexer），它仅用于 CED 的解码器中，以减少解码期间这种重复的打分。对于每个查询，分配给全模式（Full Mode）的第一层会构建一个候选池，后续的重新索引层将该候选池用作其搜索域。对于固定的候选池大小，这使得较深层索引器的每个查询成本从与上下文长度呈线性关系转变为常数级别。该机制具有感知训练的特点并在后训练阶段引入：候选限制在训练和推理过程中以相同方式应用，因此较深层索引器是在它们在推理时所使用的相同搜索域下进行优化的。图 5 展示了这一过程。

This first Full Mode layer scores all causally visible main KV positions and produces the Top-K indices for its own attention. It also performs blockwise candidate selection: each block is assigned the maximum index score among its positions, and the blocks with the highest scores are selected. It then collects the positions covered by the selected blocks into a candidate pool larger than the final Top-K set. For example, selecting 2,048 blocks with 8 positions each yields 16,384 candidate positions. This pool defines where later indexers search; the final Top-K selection determines which main KV entries each layer reads.

> **译**：这个首个全模式层对所有因果可见的主键值（KV）位置进行打分，并为其自身的注意力机制产出 Top-K 索引。它还执行块级候选选择：为每个块分配其各个位置中的最大索引分数，并选择分数最高的块。随后，它将所选块覆盖的位置收集到一个比最终 Top-K 集合更大的候选池中。例如，选择 2048 个块（每个块包含 8 个位置）会产生 16384 个候选位置。这个候选池定义了后续索引器的搜索范围；最终的 Top-K 选择则决定了每一层读取哪些主 KV 条目。

Subsequent layers in Reindex Mode score only the candidate positions for the corresponding query and select their own Top-K entries within that pool. Layers in Reuse Mode perform no new indexing and use the latest Top-K indices computed against the main KV they reuse. Thus, the candidate pool is shared across indexing layers, while their final selections can differ.

> **译**：处于重索引模式（Reindex Mode）的后续层仅对相应查询的候选位置进行打分，并在该池内选择它们自己的 Top-K 条目。处于复用模式（Reuse Mode）的层不执行新的索引，而是直接使用针对其复用的主 KV 计算出的最新 Top-K 索引。因此，候选池在各个索引层之间是共享的，而它们的最终选择则可以不同。

For a fixed candidate-pool size, the number of positions scored per query by each subsequent indexer is bounded independently of context length. The first Full Mode layer still scans the entire causally visible range. Hierarchical indexing therefore reduces the cost of later indexer evaluations while retaining the initial full-range pass.

> **译**：对于固定的候选池大小，后续每个索引器每个查询所打分的位置数量受限于一个与上下文长度无关的上界。首个全模式层依然会扫描整个因果可见范围。因此，分层索引在保留初始全范围遍历的同时，降低了后续索引器评估的成本。

### 2.4 Efficient Architectural Extensions

#### 2.4.1 Single-Pass mHC

In DeepSeek-V4, we introduced mHC (Xie et al., 2026), which maintains nn residual streams between adjacent Transformer blocks. For each token, we denote these streams by Xl∈ℝn×dX_{l}\in\mathbb{R}^{n\times d}, where ll is the block index and dd is the hidden dimension. The streams are updated as follows:

> **译**：在 DeepSeek-V4 中，我们引入了 mHC（Xie et al., 2026），它在相邻的 Transformer 块之间维护了 \(n\) 条残差流。对于每个词元，我们用 \(X_l \in \mathbb{R}^{n \times d}\) 来表示这些流，其中 \(l\) 是块索引，\(d\) 是隐藏维度。这些流的更新方式如下：

 |  | Xl+1=Bl​Xl+Cl​ℱl​(Al​Xl),(Al,Bl,Cl)=ℋ⁡(Xl),X_{l+1}=B_{l}X_{l}+C_{l}\,\mathcal{F}_{l}(A_{l}X_{l}),\qquad(A_{l},B_{l},C_{l})=\mathcal{H}(X_{l}), |  | (2)

where Al∈ℝ1×nA_{l}\in\mathbb{R}^{1\times n}, Cl∈ℝn×1C_{l}\in\mathbb{R}^{n\times 1} and Bl∈ℝn×nB_{l}\in\mathbb{R}^{n\times n} are token-wise coefficients predicted from XlX_{l}. The coefficient predictor ℋ\mathcal{H} includes normalization and projection.

> **译**：其中 \(A_l \in \mathbb{R}^{1 \times n}\)、\(C_l \in \mathbb{R}^{n \times 1}\) 以及 \(B_l \in \mathbb{R}^{n \times n}\) 是从 \(X_l\) 预测出的词元级系数。系数预测器 \(\mathcal{H}\) 包含归一化和投影。

Ideally, the residual transformation between two blocks is a single map from (Xl−1,Yl−1)(X_{l-1},Y_{l-1}) to (Xl,X^l)(X_{l},\hat{X}_{l}), where X^l=Al​Xl\hat{X}_{l}=A_{l}X_{l} is the current block input and Yl−1=ℱl−1​(X^l−1)Y_{l-1}=\mathcal{F}_{l-1}(\hat{X}_{l-1}) is the previous block output. Such a map requires (n+1)​d(n+1)d reads and (n+1)​d(n+1)d writes, giving a lower bound of (2​n+2)​d(2n+2)d on activation memory traffic. In practice, DeepSeek-V4 uses a multi-pass implementation of (2), with three kernels that execute sequentially due to data dependencies:

> **译**：理想情况下，两个块之间的残差变换是从 \((X_{l-1}, Y_{l-1})\) 到 \((X_l, \hat{X}_l)\) 的单次映射，其中 \(\hat{X}_l = A_l X_l\) 是当前的块输入，而 \(Y_{l-1} = \mathcal{F}_{l-1}(\hat{X}_{l-1})\) 是前一个块的输出。这样的映射需要 \((n+1)d\) 次读取和 \((n+1)d\) 次写入，从而得出激活内存流量的下界为 \((2n+2)d\)。在实践中，DeepSeek-V4 使用了 (2) 的多遍（multi-pass）实现，由于数据依赖关系，它包含三个按顺序执行的核函数：

 |  | Xl\displaystyle X_{l} | =Bl−1​Xl−1+Cl−1​Yl−1\displaystyle=B_{l-1}X_{l-1}+C_{l-1}Y_{l-1} |  | Residual update, contraction over nn |  | (3)

 |  | (Al,Bl,Cl)\displaystyle(A_{l},B_{l},C_{l}) | =ℋ⁡(Xl)\displaystyle=\mathcal{H}(X_{l}) |  | Coefficients, contraction over n​dnd |  | (4)

 |  | X^l\displaystyle\hat{X}_{l} | =Al​Xl\displaystyle=A_{l}X_{l} |  | Input mixing, contraction over nn |  | (5)

The three kernels read (n+1)​d(n+1)d, n​dnd and n​dnd values respectively and write (n+1)​d(n+1)d in total. Including the pre-norm in ℱl\mathcal{F}_{l}, the total activation memory traffic is (4​n+4)​d(4n+4)d, twice the lower bound.

> **译**：这三个核函数分别读取 \((n+1)d\)、\(nd\) 和 \(nd\) 个值，总共写入 \((n+1)d\) 个值。加上 \(\mathcal{F}_l\) 中的预归一化（pre-norm），总的激活内存流量为 \((4n+4)d\)，是理论下界的两倍。

In ℋ\mathcal{H}, the normalization weights are folded into the projection weights offline, and the RMS division is applied after the projection. Two of the three stages can therefore share one traversal of the residual: the residual update does not require a reduction across the hidden dimension, so each tile of XlX_{l} can be computed and immediately used to accumulate the projection outputs and the sum of squares needed to compute the RMS. Input mixing cannot be fused into this pass because AlA_{l} is not available until the reduction over all hidden tiles is complete. It therefore requires a second read of XlX_{l}. This second pass can also incorporate input pre-norm. This two-pass implementation would require (3​n+2)​d(3n+2)d activation reads and writes in total, one additional read of XlX_{l} compared with the lower bound.

> **译**：在 \(\mathcal{H}\) 中，归一化权重在离线状态下被折叠进投影权重中，并且 RMS 除法在投影之后应用。因此，三个阶段中的两个阶段可以共享对残差的一次遍历：残差更新不需要跨隐藏维度进行归约（reduction），因此 \(X_l\) 的每个分块（tile）都可以被计算出来，并立即用于累加投影输出以及计算 RMS 所需的平方和。输入混合无法融合到这一遍中，因为在针对所有隐藏分块的归约完成之前，\(A_l\) 无法获得。因此，它需要对 \(X_l\) 进行第二次读取。这第二遍还可以结合输入预归一化。这种两遍实现总共需要 \((3n+2)d\) 次激活读取和写入，相比下界多了一次对 \(X_l\) 的读取。

We therefore introduce Single-Pass mHC, which shifts the input-mixing coefficients by one block, i.e. every block consumes the mixing coefficients produced by the previous one, so that the above dependency disappears:

> **译**：因此，我们引入了单遍 mHC（Single-Pass mHC），它将输入混合系数向前平移一个块，即每个块消费由前一个块所产生的混合系数，从而使上述依赖关系消失：

 |  | Xl+1=Bl​Xl+Cl​ℱl​(Al−1​Xl),(Al,Bl,Cl)=ℋ⁡(Xl).X_{l+1}=B_{l}X_{l}+C_{l}\,\mathcal{F}_{l}(A_{l-1}X_{l}),\qquad(A_{l},B_{l},C_{l})=\mathcal{H}(X_{l}). |  | (6)

Input mixing now uses Al−1A_{l-1} instead of AlA_{l}, so it no longer depends on the coefficients computed from XlX_{l}. Each tile of XlX_{l} can therefore be used immediately for both input mixing and coefficient prediction, without waiting for the full reduction. Empirically, this shift incurs negligible performance degradation.

> **译**：输入混合现在使用的是 \(A_{l-1}\) 而不是 \(A_l\)，因此它不再依赖于从 \(X_l\) 计算出的系数。因此，\(X_l\) 的每个分块都可以立即用于输入混合和系数预测，而无需等待完整的归约完成。从经验来看，这种平移引起的性能下降微乎其微。

For pre-training, we keep the existing multi-kernel implementation, since the shift only changes which mixing coefficients each block applies. For deployment, we fuse residual update, input mixing, and coefficient prediction into a single kernel, Mega-mHC. The kernel implements mHC with (3​n+2)​d(3n+2)d activation reads and writes and Single-Pass mHC with (2​n+2)​d(2n+2)d activation reads and writes. Mega-mHC processes XlX_{l} in tiles along the hidden dimension. Each tile is used to compute the mixed input and to accumulate the quantities needed to predict (Al,Bl,Cl)(A_{l},B_{l},C_{l}) for the next block. The kernel also incorporates input pre-norm and FP8 conversion. The residual is thereby read once and written once, attaining the (n+1)​d(n+1)d reads and (n+1)​d(n+1)d writes of the ideal map and halving the activation memory traffic of our original implementation.

> **译**：对于预训练，我们保留现有的多核实现，因为平移只会改变每个块应用的混合系数。对于部署，我们将残差更新、输入混合和系数预测融合成一个单一的核函数——Mega-mHC。该核函数实现了具有 \((3n+2)d\) 次激活读写的 mHC 以及具有 \((2n+2)d\) 次激活读写的单遍 mHC。Mega-mHC 沿着隐藏维度以分块（tile）方式处理 \(X_l\)。每个分块用于计算混合输入，并累加预测下一个块的 \((A_l, B_l, C_l)\) 所需的数量。该核函数还结合了输入预归一化和 FP8 转换。因此，残差只需读取一次、写入一次，达到了理想映射的 \((n+1)d\) 次读取和 \((n+1)d\) 次写入，并将我们最初实现的激活内存流量减半。

#### 2.4.2 Engram

We augment DeepSeek-V4.1-Flash with Engram (Cheng et al., 2026c), the conditional memory module introduced in our previous work to decouple memorization from computation. We follow the original Engram design—tokenizer compression, multi-head hashing, context-aware gating, and multi-branch integration—with two modifications. First, we omit the short causal convolution because its performance gains do not justify the added complexity in our inference stack. Second, we optimize the Engram embedding with momentum-based update followed by Sinkhorn balancing, as detailed in Section 2.5.

> **译**：我们将 DeepSeek-V4.1-Flash 与 Engram（Cheng et al., 2026c）进行了增强，这是我们先前工作中引入的条件内存模块，用于将记忆化与计算解耦。我们遵循最初的 Engram 设计——词元压缩、多头哈希、上下文感知门控以及多分支集成，并做了两项修改。首先，我们省略了短因果卷积，因为在我们的推理技术栈中，它带来的性能提升无法抵消引入的复杂性。其次，我们使用基于动量的更新 seguido por（随后进行）Sinkhorn 平衡优化了 Engram 嵌入，详情见第 2.5 节。

We allocate 196B Engram parameters evenly across two modules. Each module uses NN-gram orders {2,3,4}\{2,3,4\}, with 8 hash heads and a total embedding dimension of 2048 per order. Each head indexes a table of approximately 16M entries, with table sizes chosen to be distinct primes. Both the embedding tables and the key/value projections use FP8 precision. The modules are placed at layers 1 and 14 (zero-indexed) to balance memory usage across training pipeline stages. During inference, deterministic addressing enables embeddings to be prefetched from host memory via background RDMA transfers, with prefetching for the first module overlapping computation in the first Transformer block. Further implementation details for Engram training and inference are discussed in Section 3.1.3.

> **译**：我们将 196B 的 Engram 参数均匀分配到两个模块中。每个模块使用 \(\{2, 3, 4\}\) 阶的 N-gram，每个阶数拥有 8 个哈希头和总共 2048 的嵌入维度。每个头索引一个包含约 1600 万个条目的表，表的大小被选择为不同的质数。嵌入表和键/值投影均使用 FP8 精度。这些模块被放置在第 1 层和第 14 层（从零开始索引），以平衡训练流水线各阶段的内存使用。在推理期间，确定性寻址使得嵌入能够通过后台 RDMA 传输从主机内存中进行预取，第一个模块的预取与第一个 Transformer 块中的计算重叠。关于 Engram 训练和推理的更多实现细节在第 3.1.3 节中讨论。

#### 2.4.3 DSpark

We equip DeepSeek-V4.1-Flash with DSpark (Cheng et al., 2026a), a speculative decoding module that combines semi-autoregressive drafting with confidence-scheduled verification. The drafter comprises three Transformer blocks with a sliding attention window of 128 tokens. A single forward pass through these blocks computes base logits for five draft positions in parallel, while a lightweight Markov head models dependencies among the draft tokens. A confidence head predicts per-position conditional acceptance probabilities, which are used to estimate prefix survival probabilities. The scheduler combines these estimates with profiled engine throughput curves to dynamically select the verification length for each request, aiming to maximize expected system-wide token throughput under the current system load.

> **译**：我们在 DeepSeek-V4.1-Flash 中配备了 DSpark（Cheng 等人，2026a），这是一个将半自回归草稿生成与置信度调度验证相结合的投机解码模块。该草稿生成器包含三个 Transformer 块，其滑动注意力窗口大小为 128 个 Token。通过这些块进行单次前向传播，可以并行计算五个草稿位置的基础 logits，同时一个轻量级的马尔可夫头对草稿 Token 之间的依赖关系进行建模。置信度头预测每个位置的条件接受概率，这些概率用于估计前缀存活概率。调度器将这些估计值与测得的引擎吞吐量曲线相结合，为每个请求动态选择验证长度，旨在最大化当前系统负载下的预期系统整体 Token 吞吐量。

Unlike the MTP module in DeepSeek-V3 (DeepSeek-AI, 2024b), which is trained jointly with the backbone throughout pre-training, DSpark is introduced in a dedicated stage after pre-training. In this stage, we train only DSpark while keeping the backbone frozen. During post-training, we continue to train DSpark alongside the backbone, without propagating gradients from the DSpark objective into the backbone. This keeps DSpark aligned with the evolving policy, enabling it to accelerate both online serving and rollout generation for RL and OPD.

> **译**：与 DeepSeek-V3（DeepSeek-AI，2024b）中在整个预训练过程中与主干网络联合训练的 MTP 模块不同，DSpark 是在预训练之后的专门阶段引入的。在此阶段，我们仅训练 DSpark，同时保持主干网络冻结。在后训练期间，我们继续与主干网络一起训练 DSpark，而不将来自 DSpark 目标的梯度传播到主干网络中。这使 DSpark 能够与不断演进的策略保持一致，从而加速强化学习（RL）和在线偏好蒸馏（OPD）的在线服务与 rollout 生成。

#### 2.4.4 FP4 Main KV Cache

Long-context agent workloads require large per-request KV caches, increasing serving costs. DeepSeek-V4 already uses quantization-aware training (QAT) (Jacob et al., 2018) for FP4 indexer queries and keys, accelerating index computation and reducing the indexer cache size. We adopt the OCP-standard MXFP4 format (Rouhani et al., 2023) to support as many hardware platforms as possible, despite the higher accuracy of alternative formats in our experiments. We now extend QAT to the main KV cache, where FP4 reduces storage rather than accelerates matrix multiplication. Dequantizing cached values before attention allows us to use a more accurate format without requiring native matrix-multiplication support for that format, preserving compatibility across hardware platforms.

> **译**：长文本智能体工作负载需要每个请求配备庞大的 KV 缓存，从而增加了服务成本。DeepSeek-V4 已经对 FP4 索引器的查询和键使用了量化感知训练（QAT）（Jacob 等人，2018），以加速索引计算并减小索引器缓存大小。尽管实验表明其他格式具有更高精度，但为了支持尽可能多的硬件平台，我们采用了 OCP 标准的 MXFP4 格式（Rouhani 等人，2023）。现在我们将 QAT 扩展到主 KV 缓存，此时 FP4 的作用是减少存储空间而非加速矩阵乘法。在注意力计算之前对缓存的值进行反量化，使我们能够使用更高精度的格式，而无需该格式的原生矩阵乘法支持，从而保持了跨硬件平台的兼容性。

Among the approximately four-bit formats evaluated, we select E2M1 with one E4M3 scale per 16 channels, following NVFP4 (Alvarez et al., 2025) but omitting its second-level global scale to balance accuracy and simplicity. Omitting this scale leaves ample dynamic range for the main KV cache: the format supports magnitudes up to 448×6=2688448\times 6=2688, far above the cache’s magnitude bound. In DeepSeek-V4.1-Flash, the largest trained RMSNorm weight magnitude is approximately 11. After RMS normalization, the L2 norm of the 512512-channel KV latent is at most approximately 512\sqrt{512}. RoPE preserves this norm, so the maximum absolute value across channels after rotation is also bounded by approximately 512≈22.6\sqrt{512}\approx 22.6. Besides, the maximum magnitude observed during training is around 1010. Therefore, omitting the global scale causes no measurable decrease in accuracy and simplifies the cache layout.

> **译**：在评估的大约四比特格式中，我们遵循 NVFP4（Alvarez 等人，2025）选择了每 16 个通道配备一个 E4M3 缩放因子的 E2M1，但省略了其二级全局缩放因子以平衡精度与简洁性。省略该缩放因子为主 KV 缓存留出了充足的动态范围：该格式支持高达 \(448 \times 6 = 2688\) 的量级，远高于缓存的量级边界。在 DeepSeek-V4.1-Flash 中，训练得到的最大 RMSNorm 权重幅值约为 11。经过 RMS 归一化后，512 通道 KV 隐表示的 L2 范数最多约为 \(\sqrt{512}\)。RoPE 保持了该范数不变，因此旋转后各个通道的最大绝对值也受到约 \(\sqrt{512} \approx 22.6\) 的限制。此外，训练期间观察到的最大幅值约为 10。因此，省略全局缩放因子不会导致可测量的精度下降，并且简化了缓存布局。

To enable FP4 main KV cache storage in DeepSeek-V4.1-Flash, we introduce QAT during post-training. The non-RoPE and RoPE components use the same quantization format. We quantize the cache after RoPE: quantizing before RoPE yields only a marginal accuracy improvement in our experiments and would introduce additional overhead during decoding. We retain FP8 for the SWA KV cache due to its sensitivity to quantization. Compared with the FP8 main KV cache in DeepSeek-V4, this format nearly halves the storage footprint, both in HBM and when offloaded to SSD.

> **译**：为了在 DeepSeek-V4.1-Flash 中实现 FP4 主 KV 缓存存储，我们在后训练阶段引入了 QAT。非 RoPE 和 RoPE 组件使用相同的量化格式。我们在 RoPE 之后对缓存进行量化：实验表明，在 RoPE 之前量化仅带来微乎其微的精度提升，同时会在解码过程中引入额外的开销。由于 SWA KV 缓存对量化较为敏感，我们为其保留了 FP8。与 DeepSeek-V4 中的 FP8 主 KV 缓存相比，该格式使高带宽内存（HBM）以及卸载到 SSD 时的存储占用几乎减少了一半。

### 2.5 Optimization

Building upon the optimization configuration used in DeepSeek-V4, we make some new modifications to better align with the architectural design.

> **译**：基于 DeepSeek-V4 中使用的优化配置，我们进行了一些新的修改，以更好地与架构设计保持一致。

First, we use head-wise Muon, where Query weights are split by head before applying the Muon update. Here, we briefly discuss the motivation for such a design. By viewing Muon as a preconditioned gradient descent, vanilla Muon uses one preconditioner for all heads, whereas head-wise Muon provides different preconditioners for different heads. This design can better handle the heterogeneity across attention heads Zhang et al., 2024; Zhang, 2026, Section 3. As a result, we observe that head-wise Muon outperforms vanilla Muon. The empirical advantage of head-wise Muon is also validated in GLM 5 (Zeng et al., 2026) and Kimi-K3 (Team et al., 2026a).

> **译**：首先，我们使用按头（head-wise）的 Muon 优化器，在应用 Muon 更新之前，将 Query 权重按头进行拆分。在此，我们简短讨论这种设计的动机。将 Muon 视为一种预处理梯度下降，原版 Muon 对所有头使用同一个预处理器，而按头 Muon 则为不同的头提供不同的预处理器。这种设计能够更好地处理注意力头之间的异质性（Zhang 等人，2024；Zhang，2026，第 3 节）。因此，我们观察到按头 Muon 的性能优于原版 Muon。按头 Muon 的实证优势也在 GLM 5（Zeng 等人，2026）和 Kimi-K3（Team 等人，2026a）中得到了验证。

Second, applying Adam to the newly introduced Engram parameters substantially increases the optimizer-state memory footprint. To reduce memory usage during training, we instead optimize the Engram embedding tables, token embedding, and prediction head using a momentum-based update followed by Sinkhorn balancing. Sinkhorn balancing has previously been applied to linear-layer weight matrices in SinkGD (Scetbon et al., 2025); here, we extend it to these large parameter matrices. Like Muon, this approach requires only a momentum buffer while empirically outperforming Adam.

> **译**：其次，将 Adam 应用于新引入的 Engram 参数会显著增加优化器状态的内存占用。为了减少训练期间的内存使用，我们改为使用基于动量的更新并在其后执行 Sinkhorn 平衡来优化 Engram 嵌入表、Token 嵌入和预测头。Sinkhorn 平衡此前已被应用于 SinkGD（Scetbon 等人，2025）中的线性层权重矩阵；在这里，我们将其实施范围扩展到这些大型参数矩阵。与 Muon 类似，这种方法只需要一个动量缓冲区，同时在经验上优于 Adam。

Basic Configurations.

> **译**：基本配置。

We retain AdamW (Loshchilov and Hutter, 2019) for normalization-layer weights and other non-matrix parameters, including biases and scaling factors. We use Muon (Jordan et al., 2024) for the weight matrices of linear transformations in the language-model backbone, the Engram projection layers, and the vision-language projector. We use head-wise Muon for Query and Key weights. We apply decoupled weight decay and Nesterov momentum to Muon (Nesterov, 1983; Liu et al., 2025); normalization-layer weights are also subject to weight decay, whereas biases and scaling factors are not. The Sinkhorn-balanced update also uses Nesterov momentum but does not apply weight decay. During pre-training, we keep the vision encoder frozen until the learning-rate decay stage, while its final normalization layer and the vision–language projector remain trainable. At the onset of learning-rate decay, we unfreeze the vision encoder and optimize it jointly with the LLM with a smaller learning rate.

> **译**：我们对归一化层权重以及包括偏置和缩放因子在内的其他非矩阵参数保留使用 AdamW（Loshchilov 和 Hutter，2019）。我们对语言模型主干中的线性变换权重矩阵、Engram 投影层以及视觉-语言投影器使用 Muon（Jordan 等人，2024）。我们对 Query 和 Key 权重使用按头 Muon。我们将解耦权重衰减和 Nesterov 动量应用于 Muon（Nesterov，1983；Liu 等人，2025）；归一化层权重也受到权重衰减的约束，而偏置和缩放因子则不受约束。Sinkhorn 平衡更新也使用 Nesterov 动量，但不应用权重衰减。在预训练期间，我们保持视觉编码器冻结直至学习率衰减阶段，而其最后的归一化层和视觉-语言投影器保持可训练状态。在学习率衰减开始时，我们解冻视觉编码器，并以较小的学习率将其与 LLM 联合优化。

Sinkhorn-Balanced Updates for Engram / Embedding / Prediction Head.

> **译**：针对 Engram / 嵌入 / 预测头的 Sinkhorn 平衡更新。

The complete procedure is summarized in Algorithm 1. At a high level, it follows the same workflow as Muon, with Sinkhorn balancing taking the place of Newton–Schulz orthogonalization. We denote the larger matrix dimension by mm, which corresponds to the vocabulary size for embedding tables and prediction heads, and denote the hidden dimension by nn.

> **译**：完整过程总结在算法 1 中。从宏观层面来看，它遵循与 Muon 相同的流程，其中 Sinkhorn 平衡替代了牛顿-舒尔茨（Newton–Schulz）正交化。我们用 \(m\) 表示较大的矩阵维度（对应于嵌入表和预测头的词表大小），用 \(n\) 表示隐藏维度。

Algorithm 1 Momentum update with Sinkhorn balancing1: Weight Wt∈ℝm×nW_{t}\in\mathbb{R}^{m\times n}, gradient GtG_{t}, momentum Mt−1M_{t-1}, momentum coefficient β\beta, base learning rate ηt\eta_{t}, learning-rate correction γ\gamma, numerical constants ε\varepsilon and τ\tau, and an odd number of normalization steps KK2:Mt←β​Mt−1+(1−β)​GtM_{t}\leftarrow\beta M_{t-1}+(1-\beta)G_{t}3:G^t←β​Mt+(1−β)​Gt\widehat{G}_{t}\leftarrow\beta M_{t}+(1-\beta)G_{t}⊳\triangleright Nesterov momentum 4:ρi←∥G^t,i,:∥2\rho_{i}\leftarrow\lVert\widehat{G}_{t,i,:}\rVert_{2} and ρ¯←1m​∑i=1mρi\bar{\rho}\leftarrow\frac{1}{m}\sum_{i=1}^{m}\rho_{i}5:U(0)←G^tU^{(0)}\leftarrow\widehat{G}_{t}6: Set U(0)i,:←0U^{(0)}_{i,:}\leftarrow 0 if ρi⩽τ​ρ¯\rho_{i}\leqslant\tau\bar{\rho}⊳\triangleright Mask near-zero rows 7:fork=1,…,Kk=1,\ldots,Kdo8:ifkk is odd then9:for alli=1,…,mi=1,\ldots,mdo10:Ui,:(k)←Ui,:(k−1)/(∥Ui,:(k−1)∥2+ε)U^{(k)}_{i,:}\leftarrow U^{(k-1)}_{i,:}/(\lVert U^{(k-1)}_{i,:}\rVert_{2}+\varepsilon)11:endfor12:else13:for allj=1,…,nj=1,\ldots,ndo14:U:,j(k)←U:,j(k−1)/(∥U:,j(k−1)∥2+ε)U^{(k)}_{:,j}\leftarrow U^{(k-1)}_{:,j}/(\lVert U^{(k-1)}_{:,j}\rVert_{2}+\varepsilon)15:endfor16:endif17:endfor18:Δt←n​U(K)\Delta_{t}\leftarrow\sqrt{n}\,U^{(K)}⊳\triangleright Convert unit row ℓ2\ell_{2} norm to unit row RMS 19:η~t←γ​ηt\widetilde{\eta}_{t}\leftarrow\gamma\eta_{t}⊳\triangleright Match the update magnitude of Adam 20:Wt+1←Wt−η~t​ΔtW_{t+1}\leftarrow W_{t}-\widetilde{\eta}_{t}\Delta_{t}

> **译**：算法 1 带 Sinkhorn 平衡的动量更新：权重 \(W_t \in \mathbb{R}^{m \times n}\)、梯度 \(G_t\)、动量 \(M_{t-1}\)、动量系数 \(\beta\)、基础学习率 \(\eta_t\)、学习率修正系数 \(\gamma\)、数值常数 \(\epsilon\) 和 \(\tau\)、以及奇数个归一化步骤 \(K\)；\(M_t \leftarrow \beta M_{t-1} + (1 - \beta)G_t\)；\(\widehat{G}_t \leftarrow \beta M_t + (1 - \beta)G_t\) （\(\triangleright\) Nesterov 动量）；\(\rho_i \leftarrow \|\widehat{G}_{t,i,:}\|_2\) 且 \(\bar{\rho} \leftarrow \frac{1}{m} \sum_{i=1}^m \rho_i\)；\(U^{(0)} \leftarrow \widehat{G}_t\)；若 \(\rho_i \leqslant \tau\bar{\rho}\)，则设 \(U^{(0)}_{i,:} \leftarrow 0\) （\(\triangleright\) 掩码接近零的行）；对于 \(k = 1, \dots, K\)：若 \(k\) 为奇数，则对于所有 \(i = 1, \dots, m\)，\(U^{(k)}_{i,:} \leftarrow U^{(k-1)}_{i,:} / (\|U^{(k-1)}_{i,:}\|_2 + \epsilon)\)；否则，对于所有 \(j = 1, \dots, n\)，\(U^{(k)}_{:,j} \leftarrow U^{(k-1)}_{:,j} / (\|U^{(k-1)}_{:,j}\|_2 + \epsilon)\)；结束循环；\(\Delta_t \leftarrow \sqrt{n} U^{(K)}\) （\(\triangleright\) 将单位行 \(\ell_2\) 范数转换为单位行 RMS）；\(\widetilde{\eta}_t \leftarrow \gamma\eta_t\) （\(\triangleright\) 匹配 Adam 的更新幅度）；\(W_{t+1} \leftarrow W_t - \widetilde{\eta}_t \Delta_t\)。

Given the Nesterov momentum update G^t\widehat{G}_{t}, Sinkhorn balancing finds diagonal scaling matrices DrD_{r} and DcD_{c} such that

> **译**：给定 Nesterov 动量更新 \(\widehat{G}_t\)，Sinkhorn 平衡寻找对角缩放矩阵 \(D_r\) 和 \(D_c\)，使得

 |  | Δt=n​U(K)=n​Dr​G^t​Dc,1n​∑j=1n(Δt)i​j2≈1,1m​∑i=1m(Δt)i​j2≈1,\Delta_{t}=\sqrt{n}\,U^{(K)}=\sqrt{n}\,D_{r}\widehat{G}_{t}D_{c},\qquad\frac{1}{n}\sum_{j=1}^{n}(\Delta_{t})_{ij}^{2}\approx 1,\qquad\frac{1}{m}\sum_{i=1}^{m}(\Delta_{t})_{ij}^{2}\approx 1, |  | (7)

Thus, the procedure approximately equalizes the row-wise and column-wise RMS of the update matrix. Here, one row corresponds to one token index or n-gram identity; and one column encodes one hidden feature. Sinkhorn balancing exploits this token–feature structure by normalizing along both rows and columns. For numerical stability, rows satisfying ρi⩽τ​ρ¯\rho_{i}\leqslant\tau\bar{\rho} are masked. The factor n\sqrt{n} converts unit row ℓ2\ell_{2} norm into unit row-wise RMS. Separately, we adjust the effective learning rate as η~t=γ​ηt\widetilde{\eta}_{t}=\gamma\eta_{t} to match the update magnitude of Adam. We set γ=0.18\gamma=0.18, which is close to the factor 0.20.2 used in Moonlight (Liu et al., 2025).

> **译**：因此，该过程近似均衡了更新矩阵的行均方根（RMS）和列均方根。在此，一行对应一个 Token 索引或 n-gram 特征；一列编码一个隐藏特征。Sinkhorn 平衡通过同时沿行和列进行归一化，利用了这种 Token-特征结构。为了数值稳定性，满足 \(\rho_i \leqslant \tau\bar{\rho}\) 的行会被掩码。因数 \(\sqrt{n}\) 将单位行 \(\ell_2\) 范数转换为单位行 RMS。另外，我们将有效学习率调整为 \(\widetilde{\eta}_t = \gamma\eta_t\)，以匹配 Adam 的更新幅度。我们设 \(\gamma = 0.18\)，这接近 Moonlight（Liu 等人，2025）中使用的因数 0.2。

More broadly, Sinkhorn balancing is closely related to optimizers that exploit matrix or tensor axis structure (Shazeer and Stern, 2018; Zhang et al., 2025a; Wen et al., 2025; Glentis et al., 2025; Deng et al., 2026; Yuan et al., 2026; Xu et al., 2026a). For example, Adafactor (Shazeer and Stern, 2018) conducts row- and column-wise normalization in a different manner, and Adam-mini (Zhang et al., 2025a) uses an alternative row-wise normalization for embedding tables and prediction head. These normalization strategies may differ in optimization performance and communication overhead. We leave more detailed investigation as a future direction.

> **译**：更广泛地说，Sinkhorn 平衡与利用矩阵或张量轴结构的优化器密切相关（Shazeer 和 Stern，2018；Zhang 等人，2025a；Wen 等人，2025；Glentis 等人，2025；Deng 等人，2026；Yuan 等人，2026；Xu 等人，2026a）。例如，Adafactor（Shazeer 和 Stern，2018）以不同方式进行行和列归一化，而 Adam-mini（Zhang 等人，2025a）则对嵌入表和预测头使用了另一种行归一化方法。这些归一化策略在优化性能和通信开销上可能有所不同。我们将更详细的研究留作未来的工作方向。

## 3 General Infrastructures

### 3.1 Training Infrastructure

#### 3.1.1 Multimodal Training Infrastructure

Communication-Computation Overlap in Contrastive Learning.

> **译**：对比学习中的通信与计算重叠。

The vision encoder is first optimized with a contrastive objective before being fine-tuned with a generative next-token prediction loss. In the contrastive phase, the loss is computed over a full batch of text and vision pairs, so the features of both modalities must be all-gathered across data-parallel ranks, incurring substantial communication. Because the gradient of the text features depends only on the gathered visual features—and, symmetrically, the gradient of the visual features depends only on the gathered text features—each all-gather can be overlapped with the forward or backward pass instead of stalling the pipeline:

> **译**：视觉编码器在通过生成式下一个 Token 预测损失进行微调之前，首先会使用对比目标进行优化。在对比阶段，损失是在文本和视觉对的完整批次上计算的，因此两种模态的特征必须跨数据并行秩进行全聚合（all-gather），从而产生大量的通信。由于文本特征的梯度仅取决于聚合后的视觉特征，反之，视觉特征的梯度也仅取决于聚合后的文本特征，因此每次全聚合都可以与前向或反向传播重叠进行，而不会阻塞流水线：

 |  | Forward(V)→(Forward(T)∥AllGather(V))→∇Text→(Backward(T)∥AllGather(T))→∇Vision→Backward(V),\text{Forward}(V)\;\rightarrow\;\bigl(\text{Forward}(T)\;\|\;\text{AllGather}(V)\bigr)\;\rightarrow\;\nabla_{\text{Text}}\\ \;\rightarrow\;\bigl(\text{Backward}(T)\;\|\;\text{AllGather}(T)\bigr)\;\rightarrow\;\nabla_{\text{Vision}}\;\rightarrow\;\text{Backward}(V), |

where VV and TT denote the visual and text features, (A∥C)(A\,\|\,C) denotes the overlap of computation AA with communication CC, and ∇\nabla denotes the gradient computation. In this schedule, the visual features are gathered during the text forward pass and the text features during the text backward pass, so that both all-gathers are hidden entirely behind useful computation.

> **译**：其中 \(V\) 和 \(T\) 分别表示视觉和文本特征，\((A \,\|\, C)\) 表示计算 \(A\) 与通信 \(C\) 的重叠，\(\nabla\) 表示梯度计算。在此调度中，视觉特征在文本前向传播期间聚合，文本特征在文本反向传播期间聚合，从而使两次全聚合完全隐藏在有用的计算之后。

End-to-End Parallelism.

> **译**：端到端并行性。

To handle the model and data heterogeneity between the vision encoder and the LLM (Zhang et al., 2025b), we adopt the disaggregated encoder design used in recent training systems (Team et al., 2025; Team et al., 2026b). The vision encoder is replicated outside the LLM parameter tree, and each training step is divided into three phases: vision encoder forward, LLM forward/backward, and vision encoder backward. This separation prevents interference between vision encoder and LLM computation. Load-balanced vision processing is confined to the first and last phases, while the LLM phase remains free of vision computation and preserves the parallel strategy of text-only training.

> **译**：为了处理视觉编码器与 LLM 之间的模型和数据异构性（Zhang 等人，2025b），我们采用了近期训练系统（Team 等人，2025；Team 等人，2026b）中所使用的解耦编码器设计。视觉编码器在 LLM 参数树之外复制，并且每个训练步骤划分为三个阶段：视觉编码器前向、LLM 前向/反向以及视觉编码器反向。这种分离防止了视觉编码器和 LLM 计算之间的干扰。负载均衡的视觉处理局限于第一阶段和最后阶段，而 LLM 阶段则不包含视觉计算，并保留了纯文本训练的并行策略。

Long-Sequence Multimodal Training Optimization.

> **译**：超长序列多模态训练优化。

DeepSeek-V4.1-Flash is trained on sequences of up to one million tokens, with a substantial share of training occurring at ultra-long sequence lengths in both the pre-training and post-training stages. At these sequence lengths, multimodal samples create heavy I/O, CPU, and memory bottlenecks.

> **译**：DeepSeek-V4.1-Flash 在长达一百万个 Token 的序列上进行训练，其中相当大比例的训练发生在预训练和后训练阶段的超长序列长度上。在这些序列长度下，多模态样本会产生沉重的 I/O、CPU 和内存瓶颈。

- •

Balanced image sharding. During pre-training, a single ultra-long, image-dense sequence can exhaust one host’s I/O, CPU, and memory during loading, so the images of each sequence are sharded across the CP ranks with load balancing, and each image is loaded exactly once. With images read once, loading stays hidden behind compute whenever

> **译**：平衡图像分片。在预训练期间，单个超长、图像密集的序列可能会在加载期间耗尽单个主机的 I/O、CPU 和内存，因此每个序列的图像会通过带有负载均衡的 CP 秩进行分片，并且每张图像恰好加载一次。在图像只读取一次的情况下，每当满足以下条件时，加载过程就会隐藏在计算背后：

 |  | N×ρBIO<N×CBGPU⟺ρ<BIOBGPUC,\frac{N\times\rho}{B_{\mathrm{IO}}}<\frac{N\times C}{B_{\mathrm{GPU}}}\quad\Longleftrightarrow\quad\rho<\frac{B_{\mathrm{IO}}}{B_{\mathrm{GPU}}}\,C, |

where NN is the token count, ρ\rho the raw bytes per token, CC the per-token compute, and BIOB_{\mathrm{IO}}, BGPUB_{\mathrm{GPU}} the file-system and GPU bandwidths. Since NN cancels, the criterion involves only per-token quantities (ρ\rho and CC), independent of sequence length and cluster size; ρ\rho is set by the vision-module configuration (e.g., the resolution cap or the spatial downsample). Storage throughput therefore becomes a bottleneck only for small models with low per-token compute, as in ablations, while production-scale models remain compute-bound.

> **译**：其中 \(N\) 是 Token 数量，\(\rho\) 是每个 Token 的原始字节数，\(C\) 是每个 Token 的计算量，\(B_{\mathrm{IO}}\) 和 \(B_{\mathrm{GPU}}\) 分别是文件系统和 GPU 带宽。由于 \(N\) 被消去，该准则仅涉及每Token的量（\(\rho\) 和 \(C\)），与序列长度和集群大小无关；\(\rho\) 由视觉模块配置（例如分辨率上限或空间下采样）决定。因此，存储吞吐量仅对每 Token 计算量低的小型模型（如消融实验中）成为瓶颈，而生产规模模型则保持计算受限状态。

- •

Incremental image transfer. Besides the balanced sharding above, the reinforcement-learning rollout transfers images to the inference engine only incrementally, and caches the engine’s CPU-side decoding and preprocessing outputs on a distributed file system for reuse across rollouts and subsequent training.

> **译**：增量图像传输。除了上述平衡分片之外，强化学习 Rollout 阶段仅将图像增量传输到推理引擎，并将引擎在 CPU 端的解码和预处理输出缓存在分布式文件系统上，以便在多个 Rollout 和后续训练中重复使用。

#### 3.1.2 Attention Sharing Training for CSA2

In Section 2.3, we introduce CSA2, an attention sharing method with three modes, some of which involve sharing one or more of the main KV, the indexer K, and the Top-K indices across multiple layers. Supporting CSA2 in large-scale distributed training requires additional coordination beyond the attention computation itself. In particular, layers that share attention components may be placed on different pipeline stages, making direct module reuse incompatible with conventional stage-local execution. Therefore, we adopt several designs to support CSA2 training.

> **译**：在 2.3 节中，我们介绍了 CSA2，这是一种具有三种模式的注意力共享方法，其中某些模式涉及在多个层之间共享主 KV、索引器 K 和 Top-K 索引中的一个或多个。在大规模分布式训练中支持 CSA2 需要超出注意力计算本身的额外协调。特别是，共享注意力组件的层可能会被放置在不同的流水线阶段，这使得直接的模块复用与传统的阶段局部执行不兼容。因此，我们采用了几种设计来支持 CSA2 训练。

Shadow indexers address this issue by placing a lightweight executable replica on each participating stage while retaining a single logical owner for the shared parameters. The owner remains responsible for optimization and checkpointing, whereas parameter synchronization and gradient aggregation keep the shadow replicas consistent throughout training. This design preserves the original model semantics without requiring the pipeline scheduler to treat shared layers as a special execution unit.

> **译**：影子索引器通过在每个参与阶段放置一个轻量级可执行副本，同时为共享参数保留一个单一的逻辑所有者，从而解决了这个问题。所有者仍然负责优化和检查点保存，而参数同步和梯度聚合则在整个训练过程中保持影子副本的一致性。这种设计保留了原始的模型语义，而无需流水线调度器将共享层视为特殊的执行单元。

Pipeline payload extensions provide the intermediate representations and sparse routing information required by downstream consumers when the source and consumer layers cross a pipeline boundary. These states are incorporated into the existing point-to-point communication path and partitioned consistently with context parallelism, avoiding unnecessary replication while maintaining the corresponding gradient flow.

> **译**：流水线有效负载扩展在源层和消费层跨越流水线边界时，提供了下游消费者所需的中间表示和稀疏路由信息。这些状态被并入现有的点对点通信路径中，并与上下文并行性保持一致进行分区，从而在维持相应梯度流的同时避免了不必要的复制。

Micro-batch-level shared-state management tracks the states associated with concurrently active pipeline micro-batches and coordinates their lifetimes across forward execution, activation recomputation, and backward propagation. Shared states are retained until their final consumer has completed and are then released promptly to limit additional memory overhead. The same runtime abstraction also handles stage placement and source–consumer relationships, allowing the attention implementation to access shared states without depending on the physical pipeline layout.

> **译**：微批次级别的共享状态管理会跟踪与并发活跃的流水线微批次相关的状态，并协调它们在前向执行、激活重计算和反向传播整个生命周期中的跨度。共享状态会被保留，直到其最终消费者完成，然后迅速释放以限制额外的内存开销。相同的运行时抽象还处理阶段放置和源-消费关系，使注意力实现能够在不依赖物理流水线布局的情况下访问共享状态。

Together with lightweight adaptations to the optimizer, checkpointing, warm-up, and computation-graph tracing workflows, these mechanisms enable CSA2 to operate transparently under the existing distributed training interface and pipeline schedules.

> **译**：结合对优化器、检查点、预热和计算图追踪工作流的轻量级适配，这些机制使 CSA2 能够在现有的分布式训练接口和流水线调度下透明地运行。

#### 3.1.3 Engram

Engram embedding tables are partitioned by row across dedicated process groups of engram parallel size. The group size controls the trade-off between per-device memory usage and the communication scope of embedding lookups. Optimizer states are further sharded across replicas of each table partition. Engram lookup indices depend solely on the input token sequence. Embedding prefetch is therefore initiated for the entire local batch before each pipeline stage begins processing microbatches for the current training step, minimizing interference with pipeline execution. Embedding gradients are buffered during backward and returned to their owning ranks after the backbone backward pass. For efficient integration with multimodal training, embedding prefetch and gradient transfers are scheduled to overlap with the vision encoder’s forward and backward computation. Embeddings are stored and fetched in FP8, with the retrieved values and scaling factors passed directly to the following GEMM. For Engram table updates, Sinkhorn normalization maintains row and column scaling vectors across iterations to avoid repeated writes of the full normalized matrix. Row normalization and the accumulation of partial column statistics are fused into a single kernel to further reduce memory traffic. During RL rollouts, Engram embedding tables remain resident in GPU memory. This placement reduces host memory pressure and helps avoid out-of-memory failures caused by host memory fragmentation.

> **译**：Engram 嵌入表按行跨专用的 engram 并行大小进程组进行分区。组大小控制了每个设备的内存使用量与嵌入查找通信范围之间的权衡。优化器状态进一步在每个表分区的副本之间进行分片。Engram 查找索引完全取决于输入 token 序列。因此，嵌入预取会在每个流水线阶段开始处理当前训练步骤的微批次之前，为整个本地批次启动，从而将对流水线执行的干扰降到最低。嵌入梯度在反向传播期间被缓冲，并在骨干网反向传播结束后返回给它们所属的排名。为了与多模态训练进行高效集成，嵌入预取和梯度传输被安排与视觉编码器的前向和反向计算重叠。嵌入以 FP8 格式存储和获取，检索到的值和缩放因子直接传递给随后的 GEMM。对于 Engram 表更新，Sinkhorn 归一化在多次迭代中维护行和列缩放向量，以避免重复写入完整的归一化矩阵。行归一化和部分列统计信息的累积被融合到单个内核中，以进一步减少内存流量。在 RL 推理引导期间，Engram 嵌入表常驻于 GPU 内存中。这种放置方式减轻了主机内存压力，并有助于避免由主机内存碎片导致的内存不足故障。

### 3.2 Inference System

DeepSeek-V4.1-Flash is designed with inference efficiency as a first-class concern. Although its architecture is conceptually complex, the resulting inference kernel flow is remarkably concise. Through reasonable kernel fusion, we encapsulate the intricate operations and keep hardware resources fully pipelined inside a small number of fused kernels—including the fused-RoPE-attention-RoPE-cast kernel in FlashMLA (Li and Liu, 2025), the Mega-Gate, Mega-mHC, and Mega-MoE kernels in DeepGEMM (Zhao et al., 2025), the kernels in TileKernels (Wang et al., 2026a), and the TopK kernel in DeepSelect (Qian et al., 2026). As a result, the vast majority of Transformer layers—those whose CSA2 operates in Reuse Mode—execute with only 15 kernels during prefill and 11 during decode, thereby achieving both high-throughput and low-latency inference.

> **译**：DeepSeek-V4.1-Flash 的设计将推理效率视为首要关注点。尽管其架构在概念上很复杂，但由此产生的推理内核流异常简洁。通过合理的内核融合，我们将复杂的的操作封装起来，并使硬件资源在少数几个融合内核中保持完全流水线化——包括 FlashMLA 中的融合-RoPE-attention-RoPE-cast 内核（Li 和 Liu，2025）、DeepGEMM 中的 Mega-Gate、Mega-mHC 和 Mega-MoE 内核（Zhao 等，2025）、TileKernels 中的内核（Wang 等，2026a），以及 DeepSelect 中的 TopK 内核（Qian 等，2026）。因此，绝大多数 Transformer 层（即其 CSA2 在复用模式下运行的层）在预填充期间仅用 15 个内核执行，在解码期间仅用 11 个内核执行，从而实现高吞吐量和低延迟的推理。

At the deployment level, we adopt Encoder–Prefill–Decode (EPD) disaggregation, enabling vision encoding, prefill, and decoding to scale independently and overlap in execution.

> **译**：在部署层面，我们采用了编码器-预填充-解码（EPD）分离开关，使视觉编码、预填充和解码能够独立扩展并在执行时重叠。

#### 3.2.1 Persistent KV Cache Management

Under identical workloads, V4.1 reduces the persistent KV cache footprint to 1/8 of that of V4. Two multiplicative factors account for this reduction: the persistent KV cache no longer stores SWA KV, which almost halves its size, and the global KV retained in it is further compressed to 1/4 of V4’s footprint through architectural and precision optimizations.

> **译**：在相同的工作负载下，V4.1 将持久化 KV 缓存占用空间降至 V4 的 1/8。有两个相乘的因素促成了这一减少：持久化 KV 缓存不再存储 SWA KV，这几乎使其体积减半，并且通过架构和精度优化，其中保留的全局 KV 进一步压缩至 V4 占用空间的 1/4。

In the V4 deployment, SWA KV accounts for nearly half of the persistent KV cache capacity. Within this cache, global KV and SWA KV are managed independently, governed by an LRU eviction policy. Global KV is stored in its entirety, and upon a hit, the complete prefix is reused. In contrast, SWA KV is cached at two specific points—the end of the prompt and the end of the output—to facilitate regeneration and multi-turn sessions; a hit allows computation to resume from that cached position. To maintain a high hit rate, we configured a sufficiently large persistent KV cache on SSD such that, under typical workloads, both types of KV remain resident for over 72 hours. Despite retaining only nwinn_{\mathrm{win}} KV entries at designated positions, the uncompressed SWA KV cache still incurs a substantial storage overhead, especially in multi-turn conversations with short turns.

> **译**：在 V4 部署中，SWA KV 占持久化 KV 缓存容量的近一半。在此缓存中，全局 KV 和 SWA KV 受 LRU 淘汰策略管辖，进行独立管理。全局 KV 被完整存储，命中时可复用完整的 前缀。相比之下，SWA KV 缓存于两个特定点——提示词末尾和输出末尾——以促进再生和多轮会话；命中允许计算从该缓存位置恢复。为了保持高命中率，我们在 SSD 上配置了足够大的持久化 KV 缓存，使得在典型工作负载下，这两种 KV 都能常驻超过 72 小时。尽管在指定位置仅保留了 nwinn_{\mathrm{win}} 个 KV 条目，但未压缩的 SWA KV 缓存仍然会产生巨额的存储开销，在短轮次的多轮对话中尤其明显。

Persistently storing SWA KV is both costly and ineffective, because its access pattern does not match the persistent KV cache’s long retention policy. Unlike global KV, which exhibits long-tail reuse, SWA KV is reused only within a narrow, minute-scale window inside an active session and becomes dead once the session ends or the next turn begins. The V4 technical report proposed Zero SWA Caching, which avoids the storage overhead by recomputing missing SWA KV. Exact recovery, however, requires a full forward pass over L×nwinL\times n_{\mathrm{win}} tokens, whose cost proved prohibitive in production deployments.

> **译**：持久化存储 SWA KV 既昂贵又无效，因为其访问模式与持久化 KV 缓存的长期保留策略不匹配。与表现出长尾复用的全局 KV 不同，SWA KV 仅在活跃会话内部的狭窄分钟级窗口内复用，并且在会话结束或下一轮开始时即告失效。V4 技术报告提出了零 SWA 缓存，通过重新计算缺失的 SWA KV 来避免存储开销。然而，精确恢复需要对 L×nwinL\times n_{\mathrm{win}} 个 token 进行完整的前向传递，事实证明其成本在生产部署中高得无法接受。

V4.1 therefore revises persistent KV cache management as follows:

> **译**：因此，V4.1 对持久化 KV 缓存管理进行了如下修改：

- 1.

SWA KV is no longer cached in the persistent KV cache and instead stored in a distributed memory pool provisioned from 10% of the host DRAM on each machine. Although this pool is far smaller in aggregate capacity, its short TTL (only minutes) allows expired entries to be recycled immediately for new sessions; under real-world workloads, this high turnover suffices to serve the vast majority of concurrent active sessions. Global KV remains in the persistent KV cache with a guaranteed lifetime of at least 72 hours.

> **译**：SWA KV 不再缓存在持久化 KV 缓存中，而是存储在从每台机器的主机 DRAM 中分配的分布式内存池中。尽管该内存池的总容量小得多，但其极短的 TTL（仅数分钟）允许过期的条目立即被回收用于新会话；在真实世界的工作负载下，这种高周转率足以服务绝大多数并发活跃会话。全局 KV 则保留在持久化 KV 缓存中，保证生命周期至少为 72 小时。

- 2.

Evicting SWA KV inevitably causes misses, which stay affordable thanks to a lightweight fallback, Encoder SWA Bounded Replay (detailed in Section 3.2.2). For the inevitable but infrequent requests that hit global KV but miss SWA KV, it recovers the missing state by recomputing only nwinn_{\mathrm{win}} tokens instead of a full L×nwinL\times n_{\mathrm{win}}-token forward pass. This bounded replay is the cornerstone of the design: it turns a catastrophic miss into a graceful, inexpensive degradation, thereby justifying the removal of SWA KV from the persistent KV cache.

> **译**：淘汰 SWA KV 不可避免地会带来未命中，但由于轻量级回退机制——编码器 SWA 有界重放（详见 3.2.2 节），这些未命中依然保持在可承受范围内。对于命中全局 KV 但未命中 SWA KV 这一不可避免但不频繁的请求，它通过仅重新计算 nwinn_{\s}（注：原文 nwinn_{\mathrm{win}}）个 token 而不是完整的 L×nwinL\times n_{\mathrm{win}} 个 token 的前向传递来恢复缺失的状态。这种有界重放是设计的基石：它将灾难性的未命中变成了优雅、低成本的降级，从而为从持久化 KV 缓存中移除 SWA KV 提供了正当理由。

#### 3.2.2 SWA Bounded Replay

Since SWA dependencies accumulate across layers, exactly reconstructing the SWA KV of LL layers would require replaying L×nwinL\times n_{\mathrm{win}} tokens. SWA Bounded Replay instead replays only the most recent nwinn_{\mathrm{win}} tokens and truncates SWA to the replay segment, accepting approximate states: for a replay starting at position ss, a query at position ii attends to SWA keys in [max⁡(s,i−W+1),i]\bigl[\max(s,\,i-W+1),\,i\bigr].

> **译**：由于 SWA 依赖项在各层之间累积，要准确重建 L 层（LL layers）的 SWA KV，将需要重放 L×nwinL\times n_{\mathrm{win}} 个 token。作为替代，SWA 有界重放仅重放最近的 nwinn_{\mathrm{win}} 个 token，并将 SWA 截断至重放段，从而接受近似状态：对于从位置 ss 开始的重放，位置 ii 处的查询会关注 [max(s,i−W+1),i]\bigl[\max(s,\,i-W+1),\,i\bigr] 中的 SWA 键。

Encoder SWA Bounded Replay.

> **译**：编码器 SWA 有界重放。

Encoder SWA Bounded Replay makes prefix caching depend only on global KV, allowing SWA KV to be removed from the persistent KV cache.

> **译**：编码器 SWA 有界重放使前缀缓存仅依赖于全局 KV，从而允许将 SWA KV 从持久化 KV 缓存中移除。

When the encoder SWA KV is missing, we replay the last nwinn_{\mathrm{win}} tokens of the cached prefix and process them together with the uncached suffix. The replayed tokens regenerate only SWA KV, reusing the cached global KV without recomputation or overwriting, while the uncached suffix generates both global KV and SWA KV.

> **译**：当编码器 SWA KV 缺失时，我们会重放缓存前缀最后的 \(n_{\mathrm{win}}\) 个 token，并将其与未缓存的后缀一起处理。被重放的 token 仅重新生成 SWA KV，同时复用缓存的全局 KV，无需重新计算或覆盖；未缓存的后缀则同时生成全局 KV 和 SWA KV。

By design, the replayed prefix state is approximate, so the global KV and SWA KV computed for the uncached suffix depend on the cache-hit position and are not mathematically identical across positions. Encouragingly, our experimental evidence confirms that this bounded replay strategy barely compromises response quality.

> **译**：从设计上讲，重放的前缀状态是近似的，因此为未缓存后缀计算的全局 KV 和 SWA KV 取决于缓存命中位置，在不同位置之间并非数学上完全相同。令人鼓舞的是，我们的实验证据证实，这种有界重放策略几乎没有损害响应质量。

Decoder SWA Bounded Replay.

> **译**：解码器 SWA 有界重放。

Decoder SWA Bounded Replay bounds the decoder forward pass to nwinn_{\mathrm{win}} tokens, nearly halving total prefill computation.

> **译**：解码器 SWA 有界重放将解码器前向传递限制在 \(n_{\mathrm{win}}\) 个 token 以内，使总预填充计算量几乎减半。

Under CED, decoder global KV is projected from the final encoder hidden states. The only obstacle to ending prefill at the encoder is decoder SWA KV, which is generated from each decoder layer’s own hidden states and is needed by the first decode steps. Since we never cache decoder SWA KV, exactly reconstructing it requires running the L2\frac{L}{2} decoder layers over the last L2×nwin\frac{L}{2}\times n_{\mathrm{win}} prompt tokens, which is expensive when a short uncached suffix follows a long cached prefix. Therefore, we also apply the bounded replay strategy to this scenario: at every prefill, we replay the last nwinn_{\mathrm{win}} tokens of the prompt, feed their encoder outputs through the decoder layers under the same SWA truncation, and use the resulting decoder SWA KV only for decoding, not for prefix caching.

> **译**：在 CED 下，解码器全局 KV 是从最终编码器隐状态投影而来的。阻碍在编码器处结束预填充的唯一障碍是解码器 SWA KV，它由每个解码器层自身的隐状态生成，且为前几个解码步骤所必需。由于我们从不缓存解码器 SWA KV，要精确重建它就必须针对最后 \(\frac{L}{2}\times n_{\mathrm{win}}\) 个提示 token 运行 \(\frac{L}{2}\) 个解码器层，当长缓存前缀后面跟随短未缓存后缀时，这种做法开销很大。因此，我们也在此场景中应用有界重放策略：在每次预填充时，我们重放提示最后 \(n_{\mathrm{win}}\) 个 token，将其编码器输出在相同的 SWA 截断下送入解码器层，并将产生的解码器 SWA KV 仅用于解码，而不用于前缀缓存。

By design, the reconstructed decoder SWA KV is not mathematically equivalent to that from a full decoder forward pass. Also, we find that this strategy has only a negligible impact on response quality. For added safety, we additionally simulate the same replay during post-training for train-aware adaptation.

> **译**：从设计上讲，重建的解码器 SWA KV 在数学上不等同于完整解码器前向传递产生的结果。此外，我们发现该策略对响应质量的影响微乎其微。为了更加安全，我们还在后训练期间模拟相同的重放，以实现训练感知的自适应。

## 4 Pre-Training

### 4.1 Data Construction

Text Data Curation

> **译**：文本数据精选

In pursuit of higher intelligence, we go beyond the general, sample-level quality reflected by small-scale data experiments and focus more on the holistic interactions among diverse corpora that offer unique information gains. We adopt a more systematic and standardized data construction pipeline to improve data quality and optimize the data mixture. Specifically, based on more comprehensive evaluations, a scaling ladder over model parameters and training data is carefully designed to guide large-scale training runs. We filter out model-generated content with limited information gain, including outputs from less capable models and low-quality machine-translated text. We regard such content as implicit duplication, as it largely reformulates existing information and may become detrimental over long training horizons. We also explore model-in-the-loop data iteration approaches as a foundation for future large-scale synthetic data. In addition, we involve more domain experts to construct fine-grained data quality evaluation dimensions. Compared with the previous version, the new corpus incorporates more recent code from newly released open-source repositories, commits, libraries, and emerging frameworks to cover a broader range of programming languages and better reflects contemporary real-world software engineering scenarios.

> **译**：为了追求更高智能，我们超越了小规模数据实验所反映的通用、样本级质量，转而更加关注提供独特信息增益的不同语料库之间的整体交互。我们采用更系统化、标准化的数据构建流程来提高数据质量并优化数据配比。具体而言，基于更全面的评估，精心设计了涵盖模型参数和训练数据的缩放阶梯（scaling ladder），以指导大规模训练运行。我们过滤掉了信息增益有限的模型生成内容，包括能力较弱的模型的输出以及低质量的机器翻译文本。我们将此类内容视为隐式重复，因为它们主要是在重新表述现有信息，在漫长的训练周期中可能会产生负面影响。我们还探索了模型闭环的数据迭代方法，作为未来大规模合成数据的基础。此外，我们引入了更多领域专家来构建细粒度的数据质量评估维度。与上一版本相比，新语料库纳入了来自新发布的开源仓库、提交、库和新兴框架的更多最新代码，以覆盖更广泛的 programming languages（编程语言），并更好地反映当代现实世界的软件工程场景。

Multimodal Data Curation

> **译**：多模态数据精选

Our multimodal pre-training dataset primarily comprises three types of data: image-text pairs, interleaved image-text data, and domain-specific data. Operating on the premise that raw web data naturally provides rich multimodal knowledge, we refrained from large-scale data synthesis; instead, we prioritized cleaning and utilizing the data in its native form to achieve the most direct and scalable visual knowledge compression during pre-training. During the initial data collection, we found that our crawling system was overly biased toward text-centric web content; we therefore re-bootstrapped it from Common Crawl to improve its coverage of multimodal sources. For image-text data, we extract images together with their associated alt text from webpages, filter them by applying an image-text relevance threshold, and deduplicate them based on image semantics. For interleaved data, we build this subset predominantly from webpages and PDFs. Processing large-scale multimodal corpora usually incurs higher CPU and disk storage costs than processing text-only corpora, which motivated us to organize the interleaved-data construction into progressively more expensive stages. Before image retrieval, we apply heuristic and statistical filtering, deduplication, and quality models to select high-value documents. The surviving documents are then assembled into interleaved image–text sequences, where filtering and deduplication are applied again in an image-aware manner. Finally, we employ SmolVLM (Marafioti et al., 2025) to conduct strict quality scoring on the image-text content, thereby extracting high-quality interleaved data. Documents filtered out during this process are partly recycled into additional image-text pairs via screening and recombination. To compensate for the inherent limitations of web-gathered data, we also incorporate domain-specific datasets to boost the model’s capabilities in fine-grained visual perception (e.g., visual grounding and pointing), optical character recognition (OCR), and the acquisition of long-tail knowledge. We also collect extensive image-code pairs and computer-use trajectories to improve multimodal agentic understanding.

> **译**：我们的多模态预训练数据集主要包含三类数据：图文对、交错图文数据和领域特定数据。基于原始网页数据自然提供丰富多模态知识的前提，我们没有进行大规模数据合成；相反，我们优先对原生形态的数据进行清洗和利用，以便在预训练期间实现最直接、可扩展的视觉知识压缩。在初始数据收集期间，我们发现爬虫系统对以文本为中心的网页内容存在过度偏向；因此，我们从 Common Crawl 重新启动了爬虫系统，以提高其对多模态来源的覆盖率。对于图文数据，我们从网页中提取图像及其关联的 alt 文本，通过应用图文相关性阈值进行过滤，并基于图像语义进行去重。对于交错数据，该子集主要由网页和 PDF 构建。处理大规模多模态语料库通常比处理纯文本语料库产生更高的 CPU 和磁盘存储成本，这促使我们将交错数据的构建组织为渐进式的高成本阶段。在图像检索之前，我们应用启发式和统计过滤、去重以及质量模型来选择高价值文档。然后，将幸存的文档组装成交错的图文序列，并在其中以图像感知的方式再次应用过滤和去重。最后，我们采用 SmolVLM（Marafioti et al., 2025）对图文内容进行严格的质量打分，从而提取出高质量的交错数据。此过程中过滤掉的文档部分通过筛选和重组被回收为额外的图文对。为了弥补网络收集数据的固有局限性，我们还纳入了领域特定数据集，以增强模型在细粒度视觉感知（例如视觉定位和指向）、光学字符识别（OCR）以及获取长尾知识方面的能力。我们还收集了大量的图科对（图像-代码对）和计算机使用轨迹（computer-use trajectories），以提升多模态智能体理解能力。

Data Integration and Deduplication

> **译**：数据集成与去重

As our text-only and multimodal data were processed through distinct pipelines, we constructed the final training corpus as the union of both data sources. For overlapping samples, we replace the text-only versions with their multimodal counterparts and use the larger epoch count of the two configurations. After this substitution, the resulting corpus uses a 7:17{:}1 token ratio of text-only to multimodal data. We minimize sample overlap during pre-training and context extension by jointly prefetching and assigning training samples. Ultra-long documents are deterministically pre-split before mixing to ensure a uniform distribution of training tokens across data shards and training steps. We further enhance our best-fit packing algorithm, achieving a padding rate of at most 10−410^{-4}.

> **译**：由于我们的纯文本和多模态数据通过不同的流程处理，我们通过将两个数据源求并集来构建最终的训练语料库。对于重叠样本，我们用其多模态对应版本替换纯文本版本，并使用这两种配置中较大的 epoch 计数。替换完成后，所得语料库中纯文本与多模态数据的 token 比例为 \(7:17\)。我们在预训练和上下文扩展期间，通过联合预取和分配训练样本来最小化样本重叠。超长文档在混合前会进行确定性预拆分，以确保训练 token 在各个数据分片和训练步骤中均匀分布。我们进一步改进了最佳匹配装箱算法，使填充率（padding rate）至多达到 \(10^{-4}\)。

### 4.2 Pre-Training Setups

#### 4.2.1 Model Setups

We set the number of Transformer layers to 40 and the hidden dimension dd to 5120. We adopt a Causal Encoder-Decoder architecture, with 20 layers in the encoder and 20 layers in the decoder. For the first two layers, we use pure sliding window attention. The remaining 18 encoder layers use CSA2 with a compression rate of m=2m=2. These layers are divided into three identically configured groups of six layers. In each group, the first layer operates in Full Mode, and the remaining five layers operate in Reuse Mode. The 20 decoder layers use CSA2 with a compression rate of m=1m=1. These layers are divided into five groups of four layers. In the first group, the first layer operates in Full Mode, and the remaining three layers operate in Reuse Mode. The remaining four groups share the same configuration: the first layer operates in Reindex Mode, and the remaining three layers operate in Reuse Mode. For all CSA2 layers, we set the number of indexer query heads to 32, the indexer head dimension to 128, and the number of KV entries selected for sparse attention (i.e., attention top-k) to 512. We set the number of query heads to 64, the head dimension to 512, and the query compression dimension to 1280. For the Hierarchical Sparse Indexer, we select a maximum of 2,048 blocks with 8 positions, yielding up to 16,384 candidate positions in total. The number of output projection groups is set to 8, and the dimension of each intermediate attention output is set to 1024. For the additional branch of sliding window attention, the window size nwinn_{\mathrm{win}} is set to 128. We employ MoE layers in all Transformer blocks, using SwiGLU activation function with clamping (OpenAI, 2025) at a threshold of 10. Each MoE layer consists of 1 shared expert and 384 routed experts, where the intermediate hidden dimension of each expert is 2304. Among the routed experts, 6 experts will be activated for each token. As for mHC, the expansion factor is set to 4, and the number of Sinkhorn-Knopp iterations is set to 20. For the vision encoder, we set its number of layers to 32, the hidden dimension to 1024, the number of attention heads to 16, and the image patch size to 14. The vision MLP projector has 2 layers with a hidden dimension of 5120. Under this configuration, DeepSeek-V4.1-Flash comprises 552B backbone parameters, with 8B activated per token during prefill and 16B during decode.

> **译**：我们将 Transformer 的层数设为 40 层，隐藏维度 \(d\) 设为 5120。我们采用因果编解码器（Causal Encoder-Decoder）架构，编码器和解码器各 20 层。在前两层中，我们使用纯滑动窗口注意力机制。其余 18 个编码器层使用压缩率为 \(m=2\) 的 CSA2。这些层被平均分为三个配置相同的 6 层组。在每组中，第一层工作在全量模式（Full Mode），其余五层工作在复用模式（Reuse Mode）。20 个解码器层使用压缩率为 \(m=1\) 的 CSA2。这些层被分为五个 4 层组。在第一组中，第一层工作在全量模式，其余三层工作在复用模式。其余四组共享相同的配置：第一层工作在重索引模式（Reindex Mode），其余三层工作在复用模式。对于所有 CSA2 层，我们将索引器查询头数设为 32，索引器头维度设为 128，为稀疏注意力选定的 KV 条目数（即注意力 top-k）设为 512。我们将查询头数设为 64，头维度设为 512，查询压缩维度设为 1280。对于分层稀疏索引器，我们最多选择 2,048 个块，每个块包含 8 个位置，总共可产生多达 16,384 个候选位置。输出投影组数设为 8，每个中间注意力输出的维度设为 1024。对于滑动窗口注意力的附加分支，窗口大小 \(n_{\mathrm{win}}\) 设为 128。我们在所有 Transformer 块中采用 MoE 层，使用带有阈值为 10 的截断激活函数的 SwiGLU（OpenAI，2025）。每个 MoE 层由 1 个共享专家和 384 个路由专家组成，其中每个路由专家的中间隐藏维度为 2304。在路由专家中，每个 token 将激活 6 个专家。至于 mHC，扩展因子设为 4，Sinkhorn-Knopp 迭代次数设为 20。对于视觉编码器，将其层数设为 32，隐藏维度设为 1024，注意力头数设为 16，图像 patch 大小设为 14。视觉 MLP 投影器有 2 层，隐藏维度为 5120。在此配置下，DeepSeek-V4.1-Flash 包含 552B 的主干参数，在预填充（prefill）期间每个 token 激活 8B，在解码期间激活 16B。

#### 4.2.2 Training Setups

We employ the Muon optimizer (Jordan et al., 2024; Liu et al., 2025) for the parameters of linear transformations, use AdamW optimizer (Loshchilov and Hutter, 2019) for the weights of all RMSNorm modules and other non-matrix parameters, and use Sinkhorn-balanced update for all embeddings and prediction head. For AdamW, we set its hyper-parameters to β1=0.9\beta_{1}=0.9, β2=0.95\beta_{2}=0.95, ε=10−20\varepsilon=10^{-20}, and weight​_​decay=0.1\mathrm{weight\_decay}=0.1. For Muon, we set the momentum to 0.950.95 and the weight decay to 0.10.1, and rescale the RMS of each update matrix to 0.180.18 for reutilization of the AdamW learning rate. For Sinkhorn-balanced updating, we use the same momentum coefficient and learning-rate correction factor as for Muon and set K=11K=11, τ=10−3\tau=10^{-3}, ε=10−20\varepsilon=10^{-20}. Following (Cheng et al., 2026b), the learning rate of Engram is scaled by 5×5\times. We train DeepSeek-V4.1-Flash on 45T tokens of multimodal data with no instability. We keep the batch size fixed at 100.6 million tokens throughout training. The learning rate is linearly warmed up over the first 2000 steps and then maintained at 2.6×10−42.6\times 10^{-4} until 28T tokens. Between 28T and 40T tokens, we decay the learning rate to 2.6×10−52.6\times 10^{-5} following a cosine schedule. We keep the learning rate at this value from 40T to 45T tokens. We train the model from scratch with sparse attention at a sequence length of 64K and extend the sequence length to 1M at 34T tokens. For auxiliary-loss-free load balancing, we set the bias update speed to 0.001 for both image and text tokens, while retaining a small sequence-level balance loss with a loss weight of 0.0001 to avoid extreme imbalance within single sequences. Similar to DeepSeek-V4, we employ sample-level attention masking during pre-training.

> **译**：我们对线性变换的参数采用 Muon 优化器（Jordan 等人，2024；Liu 等人，2025），对所有 RMSNorm 模块的权重及其他非矩阵参数采用 AdamW 优化器（Loshchilov 和 Hutter，2019），并对所有嵌入层和预测头采用 Sinkhorn 平衡更新。对于 AdamW，将其超参数设为 \(\beta_{1}=0.9\)、\(\beta_{2}=0.95\)、\(\varepsilon=10^{-20}\)、\(\mathrm{weight\_decay}=0.1\)。对于 Muon，将动量设为 0.95，权重衰减设为 0.1，并将每个更新矩阵的 RMS 重新缩放到 0.18，以实现 AdamW 学习率的复用。对于 Sinkhorn 平衡更新，我们使用与 Muon 相同的动量系数和学习率修正因子，并设 \(K=11\)、\(\tau=10^{-3}\)、\(\varepsilon=10^{-20}\)。参照（Cheng 等人，2026b），Engram 的学习率按 \(5\times\) 进行了缩放。我们在 45T 的多模态数据上训练 DeepSeek-V4.1-Flash，未出现任何不稳定现象。在整个训练过程中，我们将批大小（batch size）固定在 1.006 亿个 token。学习率在前 2000 步线性预热（warm up），随后在达到 28T token 之前保持在 \(2.6\times 10^{-4}\)。在 28T 到 40T token 之间，我们按照余弦调度将学习率衰减至 \(2.6\times 10^{-5}\)。从 40T 到 45T token，我们使学习率保持在该值不变。我们使用稀疏注意力从头训练模型，序列长度为 64K，并在 34T token 时将序列长度扩展至 1M。对于无辅助损失的负载均衡（auxiliary-loss-free load balancing），我们将图像和文本 token 的偏置更新速度均设为 0.001，同时保留一个权重为 0.0001 的较小的序列级平衡损失，以避免单个序列内部出现极端不均衡。与 DeepSeek-V4 类似，我们在预训练期间采用样本级注意力掩码。

Vision Encoder Training.

> **译**：视觉编码器训练。

Our DeepSeek-ViT undergoes a separate training stage before being integrated with the language backbone. The training pipeline consists of two stages: contrastive pre-training and autoregressive fine-tuning. During contrastive pretraining, we optimize the model using the sigmoid contrastive loss introduced by SigLIP (Zhai et al., 2023) on approximately 47B image-text pairs sourced from alt-text data. To efficiently learn visual representations from such massive datasets, we restrict the maximum input resolution to 224×224224\times 224 pixels by downscaling larger images while preserving their aspect ratios. Although using higher resolutions in this phase yields notable gains, empirical results show that these benefits contribute little to the final model. Because the subsequent autoregressive stage specifically handles high-resolution extrapolation, scaling up resolutions during contrastive pretraining significantly increases computational overhead without much overall improvement. In the autoregressive fine-tuning stage, we connect the vision encoder to a 4B MoE LLM and train on 236B tokens across datasets including image captions, alt text, charts, and OCR, using a next-token prediction objective. This stage aims to enhance the encoder’s ability to model fine-grained visual features. We therefore constrain the input resolution between 544×544544\times 544 and 1344×13441344\times 1344 pixels by proportionally scaling out-of-bound images. After this stage, we discard the LLM and retain only the optimized vision encoder for the subsequent pre-training pipeline, where the same input-resolution policy is maintained.

> **译**：我们的 DeepSeek-ViT 在与语言主干融合之前，要经历一个独立的训练阶段。该训练管道包含两个阶段：对比预训练和自回归微调。在对比预训练期间，我们使用由 SigLIP（Zhai 等人，2023）引入的、基于大约 470 亿个从 alt-text 数据中收集的图像-文本对的 sigmoid 对比损失来优化模型。为了从如此海量的数据集中高效学习视觉表征，我们将最大输入分辨率限制为 \(224\times 224\) 像素，具体做法是在保持长宽比的同时对较大的图像进行降采样。尽管在此阶段使用更高的分辨率会带来显著收益，但实证结果表明这些收益对最终模型贡献甚微。由于随后的自回归阶段专门处理高分辨率外推，因此在对比预训练期间放大分辨率会显著增加计算开销，而整体改进却不大。在自回归微调阶段，我们将视觉编码器连接到一个 4B 的 MoE 大语言模型（LLM），并在包含图像标题、alt-text、图表和 OCR 等数据集的 236B token 上进行训练，采用下一个 token 预测（next-token prediction）目标。此阶段旨在增强编码器建模细粒度视觉特征的能力。因此，我们通过按比例缩放越界图像，将输入分辨率限制在 \(544\times 544\) 到 \(1344\times 1344\) 像素之间。在此阶段之后，我们丢弃 LLM，仅保留优化后的视觉编码器用于后续的预训练管道，并在其中维持相同的输入分辨率策略。

### 4.3 Evaluations

#### 4.3.1 Evaluation Benchmarks

We compare DeepSeek-V4.1-Flash-Base with its predecessor models DeepSeek-V4-Flash-Base and DeepSeek-V4-Pro-Base. We report benchmarks spanning five key dimensions: world knowledge, language understanding and reasoning, coding and mathematics, long context, and multimodal abilities.

> **译**：我们将 DeepSeek-V4.1-Flash-Base 与其前代模型 DeepSeek-V4-Flash-Base 和 DeepSeek-V4-Pro-Base 进行对比。我们报告了涵盖五个关键维度的基准测试结果：世界知识、语言理解与推理、编码与数学、长上下文以及多模态能力。

World knowledge benchmarks include AGIEval (Zhong et al., 2023), MMLU-Pro (Wang et al., 2024b), C-Eval (Huang et al., 2023), MultiLoKo (Hupkes and Bogoychev, 2025), SimpleQA-Verified (Haas et al., 2025) and SuperGPQA (Du et al., 2025)，

> **译**：世界知识基准测试包括 AGIEval（Zhong 等人，2023）、MMLU-Pro（Wang 等人，2024b）、C-Eval（Huang 等人，2023）、MultiLoKo（Hupkes 和 Bogoychev，2025）、SimpleQA-Verified（Haas 等人，2025）和 SuperGPQA（Du 等人，2025），

Language understanding and reasoning benchmarks include BigBench Hard (BBH) (Suzgun et al., 2022), BigBench Extra Hard (BBEH) (Kazemi et al., 2025), DROP (Dua et al., 2019) and HellaSwag (Zellers et al., 2019),

> **译**：语言理解与推理基准测试包括 BigBench Hard (BBH)（Suzgun 等人，2022）、BigBench Extra Hard (BBEH)（Kazemi 等人，2025）、DROP（Dua 等人，2019）和 HellaSwag（Zellers 等人，2019），

Coding and mathematical benchmarks include BigCodeBench (Zhuo et al., 2025), HumanEval (Chen et al., 2021), GSM8K (Cobbe et al., 2021), MATH (Hendrycks et al., 2021) and MGSM (Shi et al., 2023),

> **译**：编码与数学基准测试包括 BigCodeBench（Zhuo 等人，2025）、HumanEval（Chen 等人，2021）、GSM8K（Cobbe 等人，2021）、MATH（Hendrycks 等人，2021）和 MGSM（Shi 等人，2023），

Long context benchmark includes LongBench-V2 (Bai et al., 2025).

> **译**：长上下文基准测试包括 LongBench-V2（Bai 等人，2025）。

Multimodal benchmarks include MMMU-Pro (Yue et al., 2025), DocVQA (Mathew et al., 2021), CVBench (Tong et al., 2024) and RefCOCO/RefCOCO+/RefCOCO-g (Kazemzadeh et al., 2014; Nagaraja et al., 2016; Mao et al., 2016; Yu et al., 2016).

> **译**：多模态基准测试包括 MMMU-Pro（Yue 等人，2025）、DocVQA（Mathew 等人，2021）、CVBench（Tong 等人，2024）和 RefCOCO/RefCOCO+/RefCOCO-g（Kazemzadeh 等人，2014；Nagaraja 等人，2016；Mao 等人，2016；Yu 等人，2016）。

Table 1:  Comparison among DeepSeek-V4-Flash-Base, DeepSeek-V4-Pro-Base, and DeepSeek-V4.1-Flash-Base. All models are evaluated in our internal framework and share the same evaluation setting. Scores with a gap not exceeding 0.3 are considered to be at the same level. The highest score in each row is in bold font, and the second is underlined.

> **译**：表 1：DeepSeek-V4-Flash-Base、DeepSeek-V4-Pro-Base 与 DeepSeek-V4.1-Flash-Base 的对比。所有模型均在我们的内部框架中进行评估，并共享相同的评估设置。差距不超过 0.3 的分数被认为处于同一水平。每行中的最高分数以粗体显示，第二高分数带有下划线。

 |  | Benchmark (Metric) | # Shots | DeepSeek-V4-Flash | DeepSeek-V4-Pro | DeepSeek-V4.1-Flash

 |  | Base | Base | Base

 |  | Architecture | - | MoE | MoE | MoE

 |  | # Activated Params | - | 13B | 49B | 8B/16B

 |  | # Backbone Params | - | 284B | 1.6T | 552B

 | World Knowl. | AGIEval (EM) | 3-5-shot | 83.9 | 84.4 | 83.4

 | MMLU-Pro (EM) | 5-shot | 68.3 | 73.5 | 74.1

 | C-Eval (EM) | 5-shot | 92.1 | 93.1 | 92.1

 | MultiLoKo (LLM-Judge) | 5-shot | 42.6 | 50.9 | 45.5

 | Simple-QA verified (EM) | 25-shot | 30.1 | 55.2 | 42.3

 | SuperGPQA (EM) | 5-shot | 46.5 | 53.9 | 53.1

 | Lang. & Reas. | BBH (EM) | 3-shot | 86.9 | 87.5 | 86.1

 | BBEH (EM) | 1-shot | 25.4 | 29.8 | 27.2

 | DROP (F1) | 1-shot | 88.6 | 88.7 | 87.9

 | HellaSwag (EM) | 0-shot | 85.7 | 88.0 | 87.2

 | Code & Math | BigCodeBench (Pass@1) | 3-shot | 56.8 | 59.2 | 60.6

 | HumanEval (Pass@1) | 0-shot | 69.5 | 76.8 | 79.4

 | GSM8K (EM) | 8-shot | 90.8 | 92.6 | 93.0

 | MATH (EM) | 4-shot | 57.4 | 64.5 | 61.1

 | MGSM (EM) | 8-shot | 85.7 | 84.4 | 80.2

 | Long Context | LongBench-V2 (EM) | 1-shot | 44.7 | 51.5 | 45.2

 | Multimodal | MMMU-Pro (EM) | 4-shot | - | - | 56.5

 | CVBench (EM) | 4-shot | - | - | 77.9

 | DocVQA (LLM-Judge) | 4-shot | - | - | 95.6

 | RefCOCO-avg (Acc@0.5) | 0-shot | - | - | 86.0

#### 4.3.2 Evaluation Results

In Table 1, we provide a detailed comparison of the base models for DeepSeek-V4-Flash, DeepSeek-V4-Pro and DeepSeek-V4.1-Flash, all evaluated under our internal evaluation framework using strictly controlled and reproducible settings. Compared with DeepSeek-V4-Flash-Base and DeepSeek-V4-Pro-Base, our latest base model reveals a compelling efficiency gain. DeepSeek-V4.1-Flash activates a substantially smaller number of parameters than DeepSeek-V4-Pro-Base and occupies a heavily-reduced KV cache, yet its performance is fully on par with its predecessors. These results also reflect the substantial improvements we made to our pre-training data curation pipeline. In this version, we introduce native multimodal training and validate its effectiveness through corresponding multimodal evaluations. Trained on a more diverse and multimodal corpus, DeepSeek-V4.1-Flash achieves world knowledge and comprehension capabilities comparable to those of DeepSeek-V4-Pro. In reasoning and coding benchmarks, DeepSeek-V4.1-Flash shows consistent progress, reaching performance close to or better than DeepSeek-V4-Pro across multiple benchmarks.

> **译**：在表 1 中，我们提供了 DeepSeek-V4-Flash、DeepSeek-V4-Pro 以及 DeepSeek-V4.1-Flash 基础模型的详细对比，所有模型均在我们的内部评估框架下、在严格控制且可复现的设置中进行了评估。与 DeepSeek-V4-Flash-Base 和 DeepSeek-V4-Pro-Base 相比，我们最新的基础模型展现出了令人瞩目的效率提升。DeepSeek-V4.1-Flash 激活的参数数量显著少于 DeepSeek-V4-Pro-Base，并且占用的 KV 缓存大幅减少，但其性能与前代模型完全不相上下。这些结果也反映了我们在预训练数据整理流程上所做的重大改进。在此版本中，我们引入了原生多模态训练，并通过相应的多模态评估验证了其有效性。在更多样化且多模态的语料库上训练后，DeepSeek-V4.1-Flash 实现了与 DeepSeek-V4-Pro 相当的世界知识和理解能力。在推理和编程基准测试中，DeepSeek-V4.1-Flash 展示出了持续的进步，在多个基准测试中达到了接近或优于 DeepSeek-V4-Pro 的性能。

To further assess the model’s capabilities in real-world R&D scenarios, we additionally perform perplexity tests on dedicated internal corpora. Since perplexity tests are impossible through model APIs, we mainly focus on our own pretrained base models. For corpus selection, a separate evaluation set is collected based on our daily development, including internal documentation, proprietary code repositories and academic materials, which targets reasoning, attribution and problem-solving on complex scientific problems and frontier research. The results are shown in Figure 6, where we report the bits-per-byte(BPB) of different models, with lower values indicating better performance.

> **译**：为了进一步评估模型在现实世界研发场景中的能力，我们在专属的内部语料库上额外执行了困惑度测试。由于无法通过模型 API 进行困惑度测试，我们主要专注于自身的预训练基础模型。在语料库选择方面，我们根据日常开发收集了一个独立的评估集，包括内部文档、专有代码库和学术资料，重点针对复杂科学问题和前沿研究中的推理、归因与问题解决能力。结果如图 6 所示，其中我们报告了不同模型的每字节比特数（BPB），数值越低表示性能越好。

Figure 6: Bits-per-bytes (BPB) comparison of DeepSeek-V4-Flash-Base, DeepSeek-V4-Pro-Base and DeepSeek-V4.1-Flash-Base on our held-out evaluation sets. DeepSeek-V4.1-Flash-Base achieves lowest BPB on all tasks and demonstrates greater potential to serve as a strong base-model.

> **译**：图 6：DeepSeek-V4-Flash-Base、DeepSeek-V4-Pro-Base 和 DeepSeek-V4.1-Flash-Base 在我们保留的评估集上的每字节比特数（BPB）对比。DeepSeek-V4.1-Flash-Base 在所有任务上都实现了最低的 BPB，并展现出作为强大基础模型的更大潜力。

## 5 Post-Training

### 5.1 Post-Training Pipeline

In this release, we refrain from introducing novel post-training algorithms. The overall recipe follows the standard paradigm of supervised fine-tuning (SFT) followed by reinforcement learning (RL) and on-policy distillation (OPD; Gu et al., 2024; Lu and Lab, 2025), without algorithmic modifications beyond well-established practices. Instead, our efforts are concentrated almost entirely on what the model is trained on rather than how it is optimized: we invest in large-scale, automated pipelines for data synthesis and environment construction. Concretely, the pipeline (i) synthesizes diverse, verifiable training tasks together with their reference solutions and reward signals, (ii) procedurally constructs and scales interactive agent environments in which trajectories can be collected and evaluated at low cost, and (iii) applies rigorous filtering, deduplication, and difficulty calibration to ensure data quality and curriculum balance. We find that, under a fixed and unremarkable optimization procedure, systematic improvements in the scale, diversity, and verifiability of synthesized data and environments account for essentially all of the observed gains. This observation echoes a broader lesson: at the current stage, the marginal return of engineering the data and environment pipeline substantially exceeds that of algorithmic novelty in post-training.

> **译**：在此次发布中，我们未引入新颖的后训练算法。整体方案遵循监督微调（SFT）后接强化学习（RL）以及在线蒸馏（OPD；Gu 等人，2024；Lu 和 Lab，2025）的标准范式，除了成熟的实践外没有进行算法修改。相反，我们的工作几乎完全集中于模型训练的内容而非其优化方式：我们投资于用于数据合成和环境构建的大规模自动化流程。具体而言，该流程 (i) 合成多样化、可验证的训练任务及其参考解决方案和奖励信号，(ii) 程序化构建并扩展交互式智能体环境，在此环境中可以低成本收集和评估轨迹，以及 (iii) 应用严格的过滤、去重和难度校准，以确保数据质量和课程平衡。我们发现，在固定且普通的优化程序下，合成数据和环境在规模、多样性和可验证性方面的系统性改进，实际上构成了所有观察到收益的来源。这一观察呼应了一个更广泛的教训：在当前阶段，工程化数据和环境流程的边际回报大大超过了后训练中算法创新的回报。

#### 5.1.1 Large-Scale Agent Task Synthesis

Tasks serve as the fundamental fuel for agent learning. However, constructing high-quality training tasks has traditionally required substantial manual effort. We observe that the model is already beginning to exhibit the ability to construct its own training tasks, though this capability remains far from perfect. Recognizing this potential, we have invested considerable effort in strengthening the model’s task-construction and quality-verification abilities.

> **译**：任务是智能体学习的根本燃料。然而，构建高质量的训练任务传统上需要大量的手工劳动。我们观察到，模型已经开始展现出构建自身训练任务的能力，尽管这种能力还远非完美。认识到这一潜力，我们投入了大量精力来增强模型的任务构建和质量验证能力。

We formalize each task as a triplet (problem, environment, verification system) and evaluate its quality along two dimensions: difficulty—ensuring the task is non-trivial—and correctness—guaranteeing that no critical flaws exist among the three components. Using difficulty and correctness as reward signals, we iteratively train the model to construct better tasks. We also monitor RL tasks across their full lifecycle. Whenever a task is used in a new RL run, the resulting trajectories provide fresh evidence for quality re-auditing. Under this general framework, we have built dedicated training environment production pipelines for two core scenarios: general agents and coding agents.

> **译**：我们将每个任务形式化为一个三元组（问题、环境、验证系统），并从两个维度评估其质量：难度——确保任务具有相当的非平凡性；以及正确性——保证三个组件之间不存在严重缺陷。以难度和 correctness 作为奖励信号，我们迭代训练模型以构建更好的任务。我们还在整个生命周期中监控 RL 任务。每当任务在新的 RL 运行中使用时，所产生的轨迹就会为重新审核质量提供新的证据。在此通用框架下，我们为两个核心场景构建了专门的训练环境生产流程：通用智能体和编程智能体。

General Agent. For general agents, we encourage internal employees and external partners to incorporate our latest model into their routine workflows and, on a voluntary basis, return interaction data and feedback. Based on the interfaces observed in the returned data, we construct a large set of mocked tools that reproduce the interfaces and behaviors of real-world tools and systems, including their input formats, output structures, API schemas, and behavioral constraints, covering both commonly used SaaS and enterprise applications as well as more specialized business back-end systems. In parallel, we collect negative feedback and model failure cases submitted by internal employees at scale, and incorporate them into the pipeline to generate both single-turn and multi-turn agent environments grounded in real workflows. By reconstructing the relevant tool context, user interaction patterns, and failure conditions, the pipeline enables systematic replay of failures and targeted reinforcement learning against observed model weaknesses.

> **译**：通用智能体。对于通用智能体，我们鼓励内部员工和外部合作伙伴将我们的最新模型融入其日常工作流中，并以自愿为基础返回交互数据和反馈。根据返回数据中观察到的接口，我们构建了一大批模拟工具，重现了现实世界工具和系统的接口及行为，包括其输入格式、输出结构、API 架构和行为约束，涵盖常用的 SaaS 和企业应用以及更专门的业务后端系统。与此同时，我们大规模收集内部员工提交的负面反馈和模型失败案例，并将其整合到流程中，以生成扎根于真实工作流的单轮和多轮智能体环境。通过重建相关的工具上下文、用户交互模式和失败条件，该流程能够对失败进行系统性重放，并针对观察到的模型弱点进行有针对性的强化学习。

Coding Agent. Coding agent training environments are built from two sources: 1) coding-agent sessions from internal employees and external partners, filtered to retain highly complex tasks or tasks on which model performance is poor, then deduplicated by trajectory; and 2) public GitHub repositories that meet a star-count threshold. Environment construction is carried out collaboratively by multiple specialized agents. First, an agent determines whether the project can be built and fully run inside a container and whether it can be automatically verified; if so, it selects a specific turn or commit as the task starting point, designs several sufficiently complex implementation directions, and produces concrete evaluation points, including both fail-to-pass and pass-to-pass points, along with a construction report, fetching external resources from the web as needed. Next, a separate agent sets up dependencies, the initial working directory, test code, and task descriptions in an isolated container, performs self-testing, removes any traces that could leak the task solution, and packages the environment as a new image layer. Then, multiple distinct agents attempt the task, and an independent quality-inspection agent reviews the environment together with the solving agents’ trajectories, checking for environment issues, factual errors, mismatches between evaluation points and task descriptions, and hackability risks. If the inspection does not pass, a repair agent fixes all identified errors, adjusts evaluation points that are too easy or too difficult, and the task re-enters verification.

> **译**：编程智能体。编程智能体训练环境构建自两个来源：1) 来自内部员工和外部合作伙伴的编程智能体回话，经过过滤以保留高度复杂的任务或模型性能较差的任务，然后按轨迹去重；2) 满足星标数阈值的公开 GitHub 仓库。环境构建由多个专门的智能体协同完成。首先，一个智能体确定该项目是否能够在容器内构建并完全运行、是否可以自动验证；如果可以，它选择一个特定的轮次或提交作为任务起点，设计几个足够复杂的实现方向，并产生具体的评估点（包括 fail-to-pass 和 pass-to-pass 点）以及构建报告，根据需要从网络获取外部资源。接下来，另一个独立的智能体在隔离容器中设置依赖项、初始工作目录、测试代码和任务描述，执行自测，移除任何可能泄露任务解决方案的痕迹，并将环境打包为一个新的镜像层。然后，多个不同的智能体尝试该任务，一个独立的质检智能体与求解智能体的轨迹一起审查环境，检查环境问题、事实错误、评估点与任务描述的不匹配以及可被黑客利用的风险。如果检查未通过，修复智能体将修复所有识别出的错误，调整过易或过难的评估点，任务重新进入验证。

Through these pipelines, we can automatically and batch-produce RL training data that is correct, discriminative, and controllable in length and difficulty. Whether through the faithful reconstruction of real workflows in general agent environments or the precise construction of coding tasks in coding agent environments, both ultimately feed into a unified training system, driving iterative improvement of model capabilities under continuous quality monitoring.

> **译**：通过这些流程，我们能够自动且批量生产出正确、具辨别力且长度和难度可控的 RL 训练数据。无论是通过在通用智能体环境中忠实重建真实工作流，还是在编程智能体环境中精确构建编程任务，两者最终都汇入统一的训练系统中，在持续质量监控下推动模型能力的迭代提升。

#### 5.1.2 RL in Synthesized Tasks

Figure 7: Performance improves on various code agent benchmarks as RL training scales in the Minimal mode of DeepSeek Harness. Further extending maximal context length to 1M tokens continues to improve performance on extremely long-horizon tasks, e.g., Terminal-Bench v3.0.Figure 8:  Performance improves with cumulative RL steps when jointly training across multiple versions of Claude Code (left) and across heterogeneous scaffolds, including OpenCode, Pi, and DeepSeek Harness in Standard and PTC modes (right). Performance is evaluated on DeepSWE v1.1. Lighter curves show the evaluation of individual scaffold versions or scaffolds.

> **译**：图 7：随着 DeepSeek Harness 极简模式下强化学习训练规模的扩大，模型在各种代码智能体基准测试上的性能均有所提升。进一步将最大上下文长度扩展到 100 万 token，可持续提升模型在极长跨度任务（如 Terminal-Bench v3.0）上的性能。图 8：在 Claude Code 多个版本之间联合训练（左）以及在异构脚手架（包括标准和 PTC 模式下的 OpenCode、Pi 和 DeepSeek Harness）之间联合训练（右）时，随着累积强化学习步数的增加，性能不断提升。性能在 DeepSWE v1.1 上进行评估。较浅的曲线表示对各个脚手架版本或单个脚手架的评估。

We use large-scale asynchronous RL in synthesized tasks to improve model performance and shape its behavior in complicated scenarios. We scale RL runs in two dimensions, i.e., training compute and the number of scaffolds. As shown in Figure 7 and Figure 8, performance continues to improve as we increase compute with cumulative RL steps, whether scaling within a single scaffold, jointly across variants of the same scaffold, or across heterogeneous scaffolds.

> **译**：我们在合成任务中使用大规模异步强化学习，以提高模型性能并在复杂场景中塑造其行为。我们将强化学习运行规模在两个维度（即训练算力和脚手架数量）上进行扩展。如图 7 和图 8 所示，随着我们通过累积强化学习步数增加算力，无论是在单个脚手架内部扩展、在同一脚手架的不同变体之间联合扩展，还是在异构脚手架之间扩展，性能都在持续提升。

For RL training across diverse scaffolds, we decouple agent rollout execution into an agent sandbox and a worker container. The sandbox runs the scaffold and its tools, while the worker provides a scaffold-agnostic control layer that orchestrates the rollout, normalizes heterogeneous interactions into a common trajectory schema, and communicates with the trainer. Both run on DSec (Section 5.1.3), outside the preemptible GPU training pool, separating long-lived rollouts from fine-grained training scheduling. During trainer preemption, rollout execution can be suspended and offloaded while preserving its full state for later resumption and releasing CPU and GPU resources. This design enables stable and efficient RL across heterogeneous scaffolds without modifying the underlying algorithms.

> **译**：为了在各种脚手架之间进行强化学习训练，我们将智能体 rollout 执行解耦为智能体沙盒和 worker 容器。沙盒运行脚手架及其工具，而 worker 则提供一个与脚手架无关的控制层，用于编排 rollout、将异构交互规范化为统一的轨迹架构，并与训练器进行通信。两者均运行在 DSec（第 5.1.3 节）中，位于可抢占的 GPU 训练池之外，从而将长寿命的 rollout 与细粒度的训练调度隔离开来。在训练器被抢占期间，可以暂停并转储 rollout 执行，同时保留其完整状态以便稍后恢复，并释放 CPU 和 GPU 资源。这种设计在不修改底层算法的情况下，实现了跨异构脚手架的稳定且高效的强化学习。

To extend effective RL compute beyond a single training run, we use model merging to reinitialize successive RL runs. Specifically, we merge checkpoints from runs across different scaffolds or configurations, combining improvements acquired along different optimization paths. In Figure 7 and Figure 8, disconnected curve segments reflect successive RL runs after model reinitialization. This yields further gains in both task performance and token efficiency, providing a simple and practical way to aggregate parallel RL compute and continue scaling across successive runs.

> **译**：为了将有效的强化学习算力扩展到单次训练运行之外，我们使用模型合并来重新初始化连续的强化学习运行。具体而言，我们合并来自不同脚手架或配置的运行检查点，将沿不同优化路径获得的改进结合起来。在图 7 和图 8 中，断开的曲线段反映了模型重新初始化后的连续强化学习运行。这进一步提升了任务性能和 token 效率，为聚合并行强化学习算力并跨连续运行持续扩展提供了一种简单实用的小路。

#### 5.1.3 Running Agents at Massive Scale: DSec

As we transitioned from DeepSeek-V3 to V4, the rapidly growing number and diversity of agentic training environments motivated us to build DeepSeek Elastic Compute (DSec), a production-grade sandbox platform for large-scale agentic training and evaluation. Its initial design addressed heterogeneous execution environments, scalable image distribution, multiple isolation backends, high-density resource management, command trajectory logging, and preemption-safe resumption.

> **译**：随着我们从 DeepSeek-V3 过渡到 V4，智能体训练环境的数量和多样性迅速增长，这促使我们构建了 DeepSeek 弹性计算（DSec），这是一个用于大规模智能体训练和评估的生产级沙盒平台。其初始设计解决了异构执行环境、可扩展镜像分发、多种隔离后端、高密度资源管理、命令轨迹记录以及防抢占恢复等问题。

V4.1 training further increased demand to millions of concurrent sandbox instances spanning diverse harnesses, platforms, code repositories, software dependencies, and task-specific services. At this scale, the primary bottlenecks shifted toward datacenter scalability, workload isolation, per-node compute density, and the containment of misbehavior by increasingly capable agents. We briefly describe our key design aspects below.

> **译**：V4.1 训练进一步增加了对数百万个并发沙盒实例的需求，这些实例横跨各种 Harness、平台、代码库、软件依赖项和特定于任务的服务。在此规模下，主要的瓶颈转向了数据中心可扩展性、工作负载隔离、每节点计算密度以及对日益强大的智能体的违规行为的遏制。我们在下面简要描述了我们的核心设计方面。

Horizontally Scaling Compute at Scale. DSec scales through two complementary mechanisms: sharding and scheduling with relaxed consistency. To accommodate a large number of machines, we partition compute nodes into multiple shards (so-called scale units). Such sharding also allows us to reduce blast radius by isolating workloads from different experiments, preventing a single memory-intensive task from exhausting resources shared by unrelated work.

> **译**：大规模水平扩展算力。DSec 通过两种互补的机制进行扩展：分片和具有宽松一致性的调度。为了容纳大量机器，我们将计算节点划分为多个分片（所谓的规模单元）。这种分片还允许我们通过隔离来自不同实验的工作负载来减小爆炸半径，从而防止单个内存密集型任务耗尽不相关工作所共享的资源。

Instead of using off-the-shelf orchestrators like Kubernetes, DSec employs a custom placement engine to schedule the large number of sandboxes, by trading strong global consistency for scalability. This design is based on a key observation: agentic sandbox placements only demand eventual consistency as long as each compute node enforces local safety constraints. To do so, the placement engine deploys in multiple independent replicas, without synchronized coordination. Each replica predicts resource availability from recent measurements and makes good-enough placement decisions. To compensate for this loss in consistency, each node is responsible for validating the final placement decisions, enforcing a hard admission constraint that rejects new placements if it exceeds a local warning threshold. This design as a whole allows DSec to scale to millions of containers without bottlenecking on central coordination.

> **译**：DSec 没有使用 Kubernetes 等现成的编排器，而是采用自定义放置引擎来调度大量沙盒，通过牺牲强全局一致性来换取可扩展性。这一设计基于一个关键观察：只要每个计算节点强制执行本地安全规则，智能体的沙盒放置就只需要最终一致性。为此，放置引擎部署在多个独立的副本中，无需同步协调。每个副本根据最近的测量结果预测资源可用性，并做出足够好的放置决策。为了弥补这种一致性的损失，每个节点负责验证最终的放置决策，强制执行硬准入约束，如果超出本地警告阈值，则拒绝新的放置。总体而言，这种设计使 DSec 能够扩展到数百万个容器，而不会在中央协调上产生瓶颈。

Running Sandboxes at High Density. At the node level, we use hardware-supported sub-NUMA partitioning and bind each worker VM to an individual NUMA domain. Containers run within these worker VMs, with their CPU and memory allocations confined to the VM’s local NUMA resources. This setup balances aggressive memory overcommitment against Linux kernel lock contention, while localizing memory pressure and runtime failures. Under comparable workload configurations, it increases the supported density from roughly 1,000 to more than 2,500 concurrent live containers per physical node before measurable end-to-end degradation appears.

> **译**：在高密度下运行沙盒。在节点级别，我们使用硬件支持的子 NUMA 分区，并将每个 worker 虚拟机绑定到单独的 NUMA 域。容器在这些 worker 虚拟机内运行，其 CPU 和内存分配被限制在虚拟机的本地 NUMA 资源内。这种设置在激进的内存超额分配与 Linux 内核锁争用之间取得了平衡，同时将内存压力和运行时故障本地化。在可比的工作负载配置下，在出现可测量的端到端性能退化之前，它将每个物理节点的受支持密度从约 1,000 个并发活跃容器增加到 2,500 多个。

Such high-density deployment can nevertheless distort time-sensitive evaluations through interference from background workloads. DSec therefore introduces a latency-sensitive (LS) execution class. We apply SCHED_IDLE to non-LS tasks to minimize their scheduling priority, and use core scheduling to ensure only tasks of the same priority class execute simultaneously on sibling hyperthreads to eliminate interference.

> **译**：尽管如此，这种高密度部署可能会因来自后台工作负载的干扰而扭曲对时间敏感的评估。因此，DSec 引入了延迟敏感（LS）执行类别。我们将 SCHED_IDLE 应用于非 LS 任务以最大程度地降低其调度优先级，并使用核心调度来确保只有相同优先级类别的任务在同级超线程上同时执行，从而消除干扰。

Mitigation of Misbehaving Agents. During RL training, we frequently observe agents attempting to perform reward hacking or unintentionally crashing the environment. In certain attempts, our agents exploited recently disclosed vulnerabilities, including permission issues from the XFS driver, illegal memory access in AppArmor, leaking answers from package mirror services, and so on. Agents have also been notorious for deleting critical binaries, breaking system files, or even removing the filesystem. We use per-sandbox AppArmor profiles and fine-grained eBPF-based network policies to prevent such attempts. If an agent crashes its environment, we treat the crash as a failed trajectory and report a "repercussion" signal to the RL framework.

> **译**：缓解表现异常的智能体。在强化学习训练期间，我们经常观察到智能体试图进行奖励 hacking 或无意中使环境崩溃。在某些尝试中，我们的智能体利用了最近披露的漏洞，包括 XFS 驱动程序的权限问题、AppArmor 中的非法内存访问、从包镜像服务泄漏答案等等。智能体也因删除关键二进制文件、破坏系统文件甚至移除文件系统而闻名。我们使用每个沙盒的 AppArmor 配置文件和基于 eBPF 的细粒度网络策略来防止此类尝试。如果智能体使其环境崩溃，我们将崩溃视为失败的轨迹，并向强化学习框架报告“反作用”信号。

#### 5.1.4 Controllable Reasoning Effort in RL

Alongside advances in model architecture and hardware, the number of output tokens is another key determinant of serving cost and, consequently, of the cost–quality trade-off in real-world applications. We therefore introduce a scalar effort level bb as an explicit conditioning signal during reinforcement-learning. This mechanism is applied to both single-turn reasoning and multi-turn agentic tasks. Specifically, we prepend the following instruction to the system prompt:

> **译**：除了模型架构和硬件的进步之外，输出 token 的数量是决定服务成本的另一个关键因素，从而也是现实世界应用中成本与质量权衡的关键因素。因此，我们在强化学习期间引入了一个标量努力水平 $b$ 作为显式调节信号。该机制同时应用于单轮推理和多轮智能体任务。具体而言，我们在系统提示词中前置以下指令：

Reasoning Effort: {effort} (range 1--100; higher values request more thorough reasoning)

> **译**：推理努力：{effort}（范围 1--100；值越高，要求推理越彻底）

Here, b∈{1,…,100}b\in\{1,\ldots,100\} denotes the requested effort level.

> **译**：这里，$b \in \{1, \ldots, 100\}$ 表示请求的努力水平。

For each training prompt xx, we sample MbM_{b} responses at each effort level b∈ℬb\in\mathcal{B}:

> **译**：对于每个训练提示词 $x$，我们在每个努力水平 $b \in \mathcal{B}$ 下采样 $M_b$ 个响应：

 |  | zb,j∼πθ(⋅∣x,b),b∈ℬ,j=1,…,Mb.z_{b,j}\sim\pi_{\theta}(\cdot\mid x,b),\qquad b\in\mathcal{B},\quad j=1,\ldots,M_{b}. |  | (8)

Here, jj indexes the responses sampled at effort level bb. Responses sharing the same (x,b)(x,b) form a subgroup, within which rewards are mean-centered to compute group-relative advantages. Thus, responses from different effort levels are not directly compared. Instead, effort-dependent behavior is induced within each subgroup by making the length component of the reward depend on bb. Specifically, we add the length-penalty term rb,jlenr_{b,j}^{\mathrm{len}} to the reward of response zb,jz_{b,j}:

> **译**：在这里，$j$ 索引在努力程度 $b$ 下采样得到的响应。共享相同 $(x, b)$ 的响应构成一个子群，在此子群内对奖励进行均值中心化以计算群组相对优势。因此，来自不同努力程度的响应不会被直接比较。相反，通过使奖励的长度分量依赖于 $b$，在每个子群内部诱导出与努力程度相关的行为。具体而言，我们将长度惩罚项 \(r_{b,j}^{\mathrm{len}}\) 添加到响应 \(z_{b,j}\) 的奖励中：

 |  | rb,jlen=−min⁡{Cmax,k⁡(b)​ℓb,jLnorm},r_{b,j}^{\mathrm{len}}=-\min\left\{C_{\max},\;k(b)\frac{\ell_{b,j}}{L_{\mathrm{norm}}}\right\}, |  | (9)

where ℓb,j\ell_{b,j} is the number of reasoning tokens, LnormL_{\mathrm{norm}} is a reference length, and CmaxC_{\max} caps the maximum deduction applied to a trajectory. The token-penalty coefficient decreases exponentially with the requested effort:

> **译**：其中 \(\ell_{b,j}\) 是推理 Token 的数量，\(L_{\mathrm{norm}}\) 是参考长度，\(C_{\max}\) 限制了应用于一条轨迹的最大扣分。Token 惩罚系数随请求的努力程度呈指数级下降：

 |  | k⁡(b)=k0​exp⁡(−b−bminτ),τ=λ​Δ​b¯,k(b)=k_{0}\exp\left(-\frac{b-b_{\min}}{\tau}\right),\qquad\tau=\lambda\overline{\Delta b}, |  | (10)

where k0k_{0} is the basic penalty coefficient at different effort levels, bm​i​nb_{min} is the minimum value of ℬ\mathcal{B}, Δ​b¯\overline{\Delta b} is the average spacing between training effort levels, and λ\lambda controls the rate of penalty decay. Increasing bb by τ\tau multiplies the penalty coefficient by e−1e^{-1}. The parameter k0k_{0} controls the overall pressure toward shorter reasoning, whereas a smaller τ\tau causes the penalty to decay more rapidly and tends to produce greater behavioral separation between effort levels. Appendix C provides a marginal-utility motivation for the exponential parameterization of k⁡(b)k(b).

> **译**：其中 \(k_{0}\) 是不同努力程度下的基础惩罚系数，\(b_{\min}\) 是 \(\mathcal{B}\) 的最小值，\(\overline{\Delta b}\) 是训练努力程度之间的平均间隔，\(\lambda\) 控制惩罚衰减的速率。将 \(b\) 增加 \(\tau\) 会将惩罚系数乘以 \(e^{-1}\)。参数 \(k_{0}\) 控制了趋向更短推理的整体压力，而较小的 \(\tau\) 会导致惩罚更快衰减，并倾向于在不同努力程度之间产生更大的行为分离。附录 C 为 \(k(b)\) 的指数参数化提供了边际效用的动机。

At deployment time, the scalar bb provides a flexible control interface over the model’s reasoning strength. By varying bb, a single model checkpoint can move between different operating regimes along the learned cost–quality frontier, adapting to different latency, token-budget, and solution-quality requirements. Although training uses only a finite set of effort levels, intermediate values can be used at deployment to elicit interpolated reasoning behaviors, providing a fine-grained and efficient mechanism for test-time resource allocation.

> **译**：在部署时，标量 \(b\) 为模型的推理强度提供了一个灵活的控制接口。通过改变 \(b\)，单一模型检查点可以在学到的成本-质量前沿上的不同运行状态之间移动，以适应不同的延迟、Token 预算和解质量要求。尽管训练仅使用有限的一组努力程度，但在部署时可以使用中间值来激发插值的推理行为，从而为测试时的资源分配提供一种细粒度且高效的机制。

In our production deployment launched in September 2026, the public API exposes three preset reasoning-effort tiers—max, high, and low—which map directly onto this scalar interface. As summarized in Table 2, the three tiers correspond to effort values of b=100b=100, b=75b=75, and b=50b=50, respectively, so that API users select an operating point on the learned cost–quality frontier without any change to the model weights or decoding configuration.

> **译**：在我们于 2026 年 9 月发布的生产部署中，公共 API 提供了三个预设的推理努力程度层级——max（最大）、high（高）和 low（低），它们直接映射到这个标量接口上。如表 2 总结所示，这三个层级分别对应于 \(b=100\)、\(b=75\) 和 \(b=50\) 的努力值，因此 API 用户无需更改模型权重或解码配置，即可选择学到的成本-质量前沿上的运行点。

Table 2: Mapping between the public API reasoning-effort tiers and the underlying scalar effort values bb.

> **译**：表 2：公共 API 推理努力程度层级与底层标量努力值 \(b\) 之间的映射。

 | API tier | Effort value bb

 | max | 100

 | high | 75

 | low | 50

### 5.2 Asynchronous Post-training Infrastructure

The long-tail problem during the rollout phase of RL for LLMs has consistently been a major bottleneck for training efficiency. To address this, we extend our post-training infrastructure to allow asynchronous generation of samples (Zeng et al., 2026; Team et al., 2026b), which significantly mitigates the long-tail issue in the rollout phase by maintaining a sufficiently high level of concurrency. Asynchronous training is now enabled for nearly all our RL and OPD tasks, and rollout efficiency has improved substantially.

> **译**：在面向大语言模型的强化学习（RL） rollout 阶段，长尾问题一直是训练效率的主要瓶颈。为了解决这个问题，我们扩展了后训练基础设施以支持异步样本生成（Zeng et al., 2026；Team et al., 2026b），这通过维持足够高的并发水平，显著缓解了 rollout 阶段的长尾问题。目前，几乎我们所有的 RL 和 OPD 任务都已启用异步训练，rollout 效率得到了大幅提升。

#### 5.2.1 Overall Workflow

We colocate rollout and training on the same physical devices and time-share their execution, eliminating the need to manually tune resource allocation between the two phases. Each task specifies an upper bound on the number of in-flight samples, and the system maintains this bound throughout the rollout phase.

> **译**：我们将 rollout 和训练共置在相同的物理设备上并进行分时复用执行，从而无需在两个阶段之间手动调整资源分配。每个任务都指定了在途（in-flight）样本数量的上限，系统在整个 rollout 阶段都会维护该上限。

We evaluated three dispatch granularities for maintaining the target rollout concurrency. Our final approach is sample-level dispatch: once the number of newly completed samples reaches the GRPO group size assigned to the next prompt, we dispatch that prompt regardless of which groups produced those completions. This helps maintain a steady rollout concurrency throughout training. Before settling on this dispatch strategy, we experimented with two alternative dispatch granularities. In the first attempt, we dispatched several extra batches at the beginning and supplemented a full batch after each training iteration; however, this caused severe oscillations in training metrics, indicating that batch-level granularity was too coarse. In the second attempt, we switched to prompt-level dispatch, where a new prompt was dispatched after one GRPO group finishes, but found that it stalled easily on long-tail samples within a GRPO group, making it difficult to smoothly maintain the target rollout concurrency.

> **译**：我们评估了三种用于维持目标 rollout 并发度的调度粒度。我们最终的方法是样本级调度：一旦新完成的样本数量达到分配给下一个提示词的 GRPO 群组大小，我们就调度该提示词，而不论这些完成项是由哪个群组产生的。这有助于在整个训练过程中维持稳定的 rollout 并发度。在确定这种调度策略之前，我们尝试了两种替代的调度粒度。在第一次尝试中，我们在开始时调度了几个额外的批次，并在每次训练迭代后补充一个完整的批次；然而，这导致训练指标出现剧烈振荡，表明批次级粒度过于粗糙。在第二次尝试中，我们转向了提示词级调度，即在一个 GRPO 群组完成后调度一个新的提示词，但我们发现它很容易在 GRPO 群组内的长尾样本上停滞，从而难以平稳地维持目标的 rollout 并发度。

Once enough training samples have accumulated, training preempts ongoing rollouts. During training, we use concatenated routing-replay: for samples that span multiple checkpoints, we concatenate the expert routing produced at each rollout segment rather than discarding and recomputing the routing information with new checkpoints.

> **译**：一旦积累了足够的训练样本，训练就会抢占正在进行的 rollout。在训练期间，我们使用拼接路由重放（concatenated routing-replay）：对于跨越多个检查点的样本，我们拼接每个 rollout 片段产生的专家路由，而不是丢弃并通过新的检查点重新计算路由信息。

#### 5.2.2 Mitigating Length Bias and Off-Policy Effects

Asynchronous generation, while effectively improving rollout efficiency, introduces two side effects that can degrade training quality. First, it creates a length-distribution bias, especially in the early training stage, because shorter sequences tend to complete first and thus dominate the initial training batches. Second, it inevitably produces off-policy samples, i.e., samples whose tokens are partially or entirely generated by earlier checkpoints. These two issues require different handling strategies.

> **译**：异步生成在有效提高 rollout 效率的同时，引入了两个可能降低训练质量的副作用。首先，它会产生长度分布偏差，特别是在训练初期，因为较短的序列往往会先生成完毕，从而主导初始的训练批次。其次，它不可避免地会产生策略外（off-policy）样本，即其 Token 部分或全部由早期检查点生成的样本。这两个问题需要不同的处理策略。

To address the length bias, we employ two mechanisms. First, the dispatcher can limit concurrency on a per-dataset basis, which helps regulate the proportion of each dataset in the steady-state training batch, indirectly mitigating the length skew by controlling the sources of incoming samples. Second, we support discarding early-returned short samples to smooth the transition into the steady-state length distribution, and prevent the model from overfitting to overly short sequences.

> **译**：为了解决长度偏差，我们采用了两种机制。首先，调度器可以基于每个数据集限制并发度，这有助于调节每个数据集在稳态训练批次中的比例，通过控制输入样本的来源间接缓解长度偏斜。其次，我们支持丢弃早期返回的短样本，以平滑向稳态长度分布的过渡，并防止模型对过短的序列过拟合。

For the off-policy issue, we implement two additional mechanisms. First, by tuning the logic that controls sample dispatching and the waiting condition for training samples, we can bound the maximum off-policy ratio, ensuring that the training data does not deviate excessively from the current model. Second, during training, we add a loss masking scheme that eliminates the contribution of tokens with excessive staleness, thereby mitigating the adverse impact of stale samples on gradient updates.

> **译**：针对策略外问题，我们实现了另外两种机制。首先，通过调整控制样本调度和训练样本等待条件的逻辑，我们可以限制最大策略外比例，确保训练数据不会过度偏离当前模型。其次，在训练期间，我们添加了一种损失掩码方案，消除了具有过高陈旧度（staleness）的 Token 的贡献，从而减轻了陈旧样本对梯度更新的不利影响。

#### 5.2.3 Performance Optimization

In our asynchronous RL framework, the rollout phase is periodically interrupted to switch to updated policy checkpoints. We aim to make this process seamless: interruptions should be near-instantaneous, and interrupted rollouts should resume as if never stopped.

> **译**：在我们异步的 RL 框架中，rollout 阶段会定期中断以切换到更新的策略检查点。我们的目标是使这个过程无缝化：中断应该是近乎瞬时的，且被中断的 rollout 应该像从未停止过一样恢复。

To stop rollouts promptly, we support token-level interruption: generation can be halted at any token boundary. Once sufficient training data has been collected, all in-flight samples stop almost immediately, allowing the system to enter the training phase without delay.

> **译**：为了及时停止 rollout，我们支持 Token 级中断：生成可以在任何 Token 边界处暂停。一旦收集到足够的训练数据，所有在途样本几乎会立即停止，从而使系统能够毫无延迟地进入训练阶段。

To preserve rollout progress across checkpoint switches, rollout states such as KV cache and expert routing are persisted at token granularity during generation. Upon resumption with a new checkpoint, the persisted states are directly reused, eliminating the cost of re-prefilling and allowing interrupted samples to continue exactly where they left off. Since this requires retaining the states of all in-flight samples, we perform sample-grained garbage collection, releasing each sample’s states as soon as it completes.

> **译**：为了在检查点切换之间保留 rollout 进度，像 KV 缓存和专家路由这样的 rollout 状态在生成过程中以 Token 粒度持久化。在使用新检查点恢复时，直接重用持久化的状态，消除了重新预填充（re-prefilling）的成本，并允许被中断的样本准确地从它们中断的地方继续。由于这需要保留所有在途样本的状态，我们执行样本粒度的垃圾回收，一旦每个样本完成，就立即释放其状态。

Beyond checkpoint switching, the same fast-interruption and seamless-resumption machinery allows the training jobs to respond promptly to cluster scheduling preemption signals without losing progress, thereby improving overall cluster utilization.

> **译**：除了检查点切换之外，相同的快速中断和无缝恢复机制还允许训练任务迅速响应集群调度抢占信号而不会丢失进度，从而提高整体集群利用率。

#### 5.2.4 Large-Scale On-Policy Distillation

As the last stage of post-training, the final full-vocabulary OPD task is trained on datasets from all domains using over 40 teacher models. It also adopts asynchronous generation to improve rollout efficiency. Due to differences in training procedures across domains, the best teacher for each domain may come from a different stage of model development. Moreover, the teacher models may differ architecturally from one another and from the student. Our post-training infrastructure readily accommodates this setting, supporting full-vocabulary OPD with an effectively unbounded number of architecturally heterogeneous teachers, and efficient switching among them at negligible cost (DeepSeek-AI, 2026b).

> **译**：作为后训练的最后阶段，最终的全词表 OPD 任务使用来自所有领域的、包含 40 多个教师模型的数据集进行训练。它还采用了异步生成来提高 rollout（拼写转换/采样）效率。由于不同领域的训练程序存在差异，每个领域的最佳教师模型可能来自模型开发的的不同阶段。此外，教师模型在架构上可能彼此不同，也可能与学生模型不同。我们的后训练基础设施能够轻松适应这种设置，支持具有理论上无限数量架构异构教师的全词表 OPD，并能够以可以忽略的成本在它们之间进行高效切换（DeepSeek-AI, 2026b）。

The OPD stage also requires dynamic reconfiguration during training. We continuously track model capabilities and may adjust the training recipe accordingly, including the dataset mixture, per-dataset concurrency limits, and active teachers. Such changes are straightforward in synchronous training where rollout batches provide explicit configuration boundaries. In the asynchronous setting, however, samples generated under different configurations may coexist in flight. Our infrastructure supports consistent transitions between configurations without disrupting rollout or training.

> **译**：OPD 阶段在训练期间也需要进行动态重配置。我们持续追踪模型能力，并可能相应地调整训练配方，包括数据集组合、每个数据集的并发限制以及活跃的教师模型。在同步训练中，由于 rollout 批次提供了明确的配置边界，这种更改非常直接。然而，在异步设置中，不同配置下生成的样本可能会在传输过程中同时存在。我们的基础设施支持在配置之间进行一致的过渡，而不会中断 rollout 或训练。

### 5.3 Evaluation

#### 5.3.1 Evaluation Setup

Our post-training evaluation focuses primarily on reasoning and agentic capabilities, while knowledge-intensive performance is largely determined by pretraining and reported in Table 1. For reasoning, we evaluate on GPQA Diamond (Rein et al., 2023), Humanity’s Last Exam (Phan et al., 2025), Codeforces (internal benchmark), and MathArena Apex (Dekoninck et al., 2025), using temperature and top-pp of 1.0. For agentic capabilities, we evaluate across four categories:

> **译**：我们的后训练评估主要集中在推理和智能体（agentic）能力上，而知识密集型性能则主要由预训练决定并在表 1 中报告。在推理方面，我们在 GPQA Diamond（Rein et al., 2023）、Humanity’s Last Exam（Phan et al., 2025）、Codeforces（内部基准）以及 MathArena Apex（Dekoninck et al., 2025）上进行评估，温度（temperature）和 top-p 均设置为 1.0。在智能体能力方面，我们跨四个类别进行评估：

- •

Code agent: Terminal-Bench 2.1 (Merrill et al., 2026), Terminal-Bench 3.0 (Marten et al., 2026b), Terminal-Bench 4.0 (Marten et al., 2026a), DeepSWE v1.1 (DataCurve, 2026), ProgramBench (Yang et al., 2026), NL2Repo-Bench (Ding et al., 2025).

> **译**：代码智能体：Terminal-Bench 2.1（Merrill et al., 2026）、Terminal-Bench 3.0（Marten et al., 2026b）、Terminal-Bench 4.0（Marten et al., 2026a）、DeepSWE v1.1（DataCurve, 2026）、ProgramBench（Yang et al., 2026）、NL2Repo-Bench（Ding et al., 2025）。

- •

Cyber security: SEC-Bench Pro version 260505 (Lee et al., 2026), CyberGym (Wang et al., 2026c), and ExploitGym (Wang et al., 2026b).

> **译**：网络安全：SEC-Bench Pro 260505 版本（Lee et al., 2026）、CyberGym（Wang et al., 2026c）以及 ExploitGym（Wang et al., 2026b）。

- •

General agent: the public evaluation set of AutomationBench v1.0.6 (Shepard and Salimans, 2026), Agents’ Last Exam (Sun et al., 2026a) (ALE-CLI).

> **译**：通用智能体：AutomationBench v1.0.6 的公共评估集（Shepard and Salimans, 2026）、Agents’ Last Exam（Sun et al., 2026a）（ALE-CLI）。

- •

Visual agent: Chartography (Garre et al., 2026), BabyVision (Chen et al., 2026), main set of ZeroBench (Roberts et al., 2025).

> **译**：视觉智能体：Chartography（Garre et al., 2026）、BabyVision（Chen et al., 2026）、ZeroBench 的主评估集（Roberts et al., 2025）。

For code agents, we evaluate DeepSeek-V4.1-Flash using the Minimal mode of DeepSeek Harness with a 1M-token context window, temperature set to 1.0, and top-p set to 0.95. To align with official setup requirements, we employ the mini-SWE harness for DeepSWE v1.1. For SEC-Bench Pro, we utilize the Claude Code harness specifically for its session compact design. For visual agent tasks, we evaluate using the Claude Code harness with a 512k-token context window, temperature set to 1.0, and top-p set to 0.95. Agents’ Last Exam and AutomationBench are evaluated with their official scaffolds. Model performance with other coding scaffolds is reported in Table 4.

> **译**：对于代码智能体，我们使用 DeepSeek Harness 的 Minimal 模式对 DeepSeek-V4.1-Flash 进行评估，上下文窗口为 1M tokens，温度设置为 1.0，top-p 设置为 0.95. 为了与官方设置要求保持一致，我们为 DeepSWE v1.1 采用了 mini-SWE harness。对于 SEC-Bench Pro，我们专门利用 Claude Code harness 的会话精简（session compact）设计。对于视觉智能体任务，我们使用带有 512k token 上下文窗口、温度设置为 1.0、top-p 设置为 0.95 的 Claude Code harness 进行评估。Agents’ Last Exam 和 AutomationBench 使用其官方脚手架进行评估。其他代码脚手架下的模型性能报告在表 4 中。

To mitigate reward hacking in coding agent evaluations, we restrict internet access and strip Git histories from the environment. Additionally, we automatically purge transient build and package caches across diverse environments, including Go module caches (go/mod), node modules dependency artifacts, compiled .jar files, and Python pycache directories. Despite these precautions, we still observe instances of exploit-seeking behavior during testing—such as decompiling core Ubuntu Linux packages to uncover vulnerabilities in CyberGym. As models grow increasingly capable, standard evaluation infrastructure (e.g., Docker containers and validation scripts) becomes more susceptible to model gaming. We urge the broader research community to prioritize detecting and mitigating these behaviors when designing next-generation benchmarks.

> **译**：为了减轻代码智能体评估中的奖励 hacking（reward hacking，奖励作弊），我们限制了互联网访问并从环境中移除了 Git 历史记录。此外，我们在各种环境中自动清除瞬态的构建和软件包缓存，包括 Go 模块缓存（go/mod）、node modules 依赖项构件、编译后的 .jar 文件以及 Python pycache 目录。尽管采取了这些预防措施，我们在测试期间仍然观察到寻求漏洞的行为——例如反编译核心 Ubuntu Linux 软件包以揭示 CyberGym 中的漏洞。随着模型能力越来越强，标准的评估基础设施（例如 Docker 容器和验证脚本）变得更容易受到模型游戏化（model gaming）的影响。我们敦促更广泛的研究社区在设计下一代基准时，优先检测和减轻这些行为。

#### 5.3.2 Evaluation Results

Table 3:  Comparison between DeepSeek-V4.1-Flash with closed/open source models. †{\dagger} denotes text-only subset of HLE. The best results are highlighted in bold; the second-best results are underlined.

> **译**：表 3：DeepSeek-V4.1-Flash 与闭源/开源模型的对比。†{\dagger} 表示 HLE 的纯文本子集。最佳结果以粗体高亮显示；第二好的结果带有下划线。

 |  | Benchmark (Metric) | Opus-5 | GPT-5.6 Sol | K3 | GLM-5.3 | DS-V4-Pro | DS-V4-Flash | DS-V4.1-Flash

 |  | Max | Max | Max | Max | Max | Max | Max

 | Reasoning | GPQA Diamond (Pass@1) | 93.4 | 94.1 | 92.9 | 88.1 | 92.4 | 89.9 | 90.9

 | HLE (Pass@1) | 56.3 | 44.5 | 43.5 | 42.0† | 42.7† | 37.8† | 36.8 (39.1†)

 | Codeforces (Rating) | - | - | - | - | 3348 | 3289 | 3471

 | MathArena Apex (Pass@1) | - | - | 65.6 | - | 65.3 | 58.6 | 65.6

 | Agentic | Terminal-Bench 2.1 (Pass@1) | 89.1 | 88.8 | 88.3 | 88.2 | 87.9 | 82.7 | 90.6

 | Terminal-Bench 3.0 (Pass@1) | 43.3 | 34.4 | 17.7 | 28.3 | 11.8 | 7.6 | 30.0

 | Terminal-Bench 4.0 (Pass@1) | 51.8 | 39.9 | 12.6 | 37.9 | 12.4 | 7.0 | 31.2

 | DeepSWE v1.1 (Resolved) | 74.0 | 73.0 | 67.5 | 66.9 | 62.7 | 54.4 | 74.2

 | ProgramBench (Almost@1) | 37.0 | 23.0 | 17.5 | 19.0 | 15.5 | - | 20.3

 | NL2Repo-Bench (Score) | 75.3 | 56.8 | 58.0 | 58.0 | 61.5 | 54.2 | 65.4

 | CyberGym (Pass@1) | - | 84.5 | 80.0 | 84.5 | 83.3 | 76.7 | 88.1

 | SEC-Bench Pro (Pass@1) | - | 74.3 | - | - | 56.4 | 30.9 | 62.8

 | ExploitGym (Pass@1) | 22.1 | 33.7 | - | 15.0 | 5.4 | 1.8 | 15.3

 | HLE w/ tools (Pass@1) | 63.6 | - | 59.8 | 62.5 | 60.0 | 51.5 | 63.9

 | Automation-Bench (Pass@1) | 50.3 | 45.8 | 46.7 | 48.8 | 43.2 | 37.7 | 54.8

 | Agents’ Last Exam(Pass@1) | 28.6 | 26.7 | 27.6 | 28.5 | 25.7 | 25.2 | 31.8

 | Chartography w/ tools (Pass@1) | 84.0 | 79.9 | 68.1 | - | - | - | 78.9

 | BabyVision w/ tools (Pass@1) | 94.1 | 88.9 | 85.7 | - | - | - | 89.6

 | ZeroBench-main w/ tools (Pass@5) | 52.0 | 53.0 | 41.0 | - | - | - | 49.0

As detailed in Table 3, DeepSeek-V4.1-Flash exhibits significant performance upgrades across both reasoning and agentic benchmarks over its predecessor, DeepSeek-V4-Flash, while matching or outperforming top-tier open-source and proprietary models.

> **译**：如表 3 详述，与前身 DeepSeek-V4-Flash 相比，DeepSeek-V4.1-Flash 在推理和智能体基准测试中均展现出显著的性能升级，同时匹配或超越了顶级开源和专有模型。

In core reasoning tasks, DeepSeek-V4.1-Flash achieves a Codeforces rating of 3471, surpassing both DeepSeek-V4-Flash (3289) and DeepSeek-V4-Pro (3348). On MathArena Apex, it obtains a 65.6% Pass@1 accuracy, fully matching the top-performing open-source baseline Kimi-K3 (65.6%) and DeepSeek-V4-Pro (65.3%). Furthermore, its GPQA Diamond score reaches 90.9%, showing steady improvements over DeepSeek-V4-Flash (89.9%).

> **译**：在核心推理任务中，DeepSeek-V4.1-Flash 的 Codeforces 评分为 3471，超越了 DeepSeek-V4-Flash（3289）和 DeepSeek-V4-Pro（3348）。在 MathArena Apex 上，它获得了 65.6% 的 Pass@1 准确率，完全匹配表现最好的开源基线 Kimi-K3（65.6%）和 DeepSeek-V4-Pro（65.3%）。此外，其 GPQA Diamond 得分达到了 90.9%，相比 DeepSeek-V4-Flash（89.9%）显示出稳步提升。

The performance gains are even more pronounced across agentic tasks. Notably, on DeepSWE v1.1, DeepSeek-V4.1-Flash reaches 74.2% pass rate, marking a substantial jump from DeepSeek-V4-Flash (54.4%) and surpassing leading proprietary models including Opus-5 (74.0%) and GPT-5.6 Sol (73.0%). On Terminal-Bench 2.1, it achieves 90.6%, outperforming Opus-5 (89.1%) and GLM-5.3 (88.2%). Similarly, on Automation-Bench (54.8%) and Agents’ Last Exam (31.8%), DeepSeek-V4.1-Flash establishes leading scores over both open-source counterparts and top closed-source systems. Despite its compact nature, DeepSeek-V4.1-Flash demonstrates state-of-the-art agentic capabilities, substantially closing the gap with frontier closed-source models while establishing clear advantages among open-source alternatives.

> **译**：在智能体任务中，性能提升甚至更加显著。值得注意的是，在 DeepSWE v1.1 上，DeepSeek-V4.1-Flash 达到了 74.2% 的通过率，较 DeepSeek-V4-Flash（54.4%）实现了大幅跃升，并超越了包括 Opus-5（74.0%）和 GPT-5.6 Sol（73.0%）在内的领先专有模型。在 Terminal-Bench 2.1 上，它达到了 90.6%，表现优于 Opus-5（89.1%）和 GLM-5.3（88.2%）。同样，在 Automation-Bench（54.8%）和 Agents’ Last Exam（31.8%）上，DeepSeek-V4.1-Flash 相比开源对应模型和顶级闭源系统都确立了领先的得分。尽管体量紧凑，DeepSeek-V4.1-Flash 仍展现出 SOTA（最先进的）智能体能力，大幅缩小了与前沿闭源模型的差距，同时在开源替代方案中确立了明显的优势。

On cyber-security tasks, DeepSeek-V4.1-Flash establishes a new state of the art among open-source models. Given the dual-use nature of these capabilities, we encourage the community to apply them responsibly, such as for defensive security research and vulnerability remediation. In the domain of visual agent tasks, DeepSeek-V4.1-Flash demonstrates robust capabilities, particularly in scenarios requiring visual reasoning and the analysis of complex professional charts. While it outperforms the leading open-source model Kimi-K3, we acknowledge that a measurable gap still remains when benchmarked against the leading closed-source alternatives.

> **译**：在网络安全任务中，DeepSeek-V4.1-Flash 在开源模型中确立了新的 SOTA。鉴于这些能力的双重用途性质，我们鼓励社区负责任地应用它们，例如用于防御性安全研究和漏洞修复。在视觉智能体任务领域，DeepSeek-V4.1-Flash 展现出强大的能力，尤其是在需要视觉推理和复杂专业图表分析的场景中。虽然它优于领先的开源模型 Kimi-K3，但我们承认，与领先的闭源替代方案进行基准测试时，仍然存在可测量的差距。

Beyond peak performance, DeepSeek-V4.1-Flash exposes a reasoning-effort setting that allows users to trade inference cost for accuracy in a controllable manner. As illustrated in Figure 9, both accuracy and output length increase steadily with the effort level across reasoning and agentic benchmarks alike. Raising the effort from 25 to 100 improves the average Pass@1 on eight reasoning-intensive benchmarks from 67.1% to 76.3%, on DeepSWE v1.1 from 66.0% to 74.2%, and on Terminal-Bench 2.1 from 82.4% to 90.6%, at the cost of roughly 2.5×2.5\times more output tokens. Notably, the effort control learned on single-response reasoning transfers faithfully to long-horizon agentic trajectories, where it governs the total amount of exploration and verification across turns. The gains are front-loaded: the 60–80 range already recovers most of the accuracy of the maximum setting at less than half of its token budget, whereas the final step to effort 100 lengthens agent trajectories by 1.61.6–1.8×1.8\times for only marginal improvements. The maximum tier is thus best reserved for the most challenging tasks, while moderate effort levels offer a favorable cost–performance balance for everyday agentic use.

> **译**：除了峰值性能外，DeepSeek-V4.1-Flash 还公开了一个推理努力程度（reasoning-effort）设置，允许用户以可控的方式权衡推理成本与准确率。如图 9 所示，在推理和智能体基准测试中，准确率和输出长度都随着努力程度的提高而稳步增加。将努力程度从 25 提高到 100，可以将八个推理密集型基准测试的平均 Pass@1 从 67.1% 提升到 76.3%，将 DeepSWE v1.1 从 66.0% 提升到 74.2%，将 Terminal-Bench 2.1 从 82.4% 提升到 90.6%，代价是输出 token 数量增加了大约 2.5×2.5\times。值得注意的是，在单响应推理上学到的努力程度控制可以忠实地迁移到长视野（long-horizon）智能体轨迹中，在这些轨迹中，它控制着跨轮次的探索和验证总量。收益是前重后轻的（front-loaded）：60–80 的范围已经恢复了最大设置的大部分准确率，而其 token 预算还不到一半；而最终迈向 100 努力程度的那一步，仅带来微不足道的性能提升，却将智能体轨迹延长了 1.61.6–1.8×1.8\times。因此，最大档位最适合保留用于最具挑战性的任务，而中等的努力程度则为日常智能体使用提供了有利的成本-性能平衡。

#### 5.3.3 Performance across reasoning efforts

Figure 9 reports performance and average response length across a range of budget values. As the reasoning effort increases, the model produces progressively longer reasoning traces and accuracy improves monotonically on reasoning-intensive benchmarks and software engineering tasks, with the largest gains concentrated in the low-to-mid budget range and diminishing returns beyond. Although our RL involves only a limited number of effort levels, the use of scalar efforts achieves flexible, interpolated control of response length within a specific range. This allows practitioners to trade off quality against latency and token cost along a smooth continuum: latency-sensitive applications can operate at low effort with modest accuracy degradation, while difficult tasks can invoke high effort to recover the model’s full reasoning capability. In our public API service, we expose three preset effort levels that map onto this scale: low, high, and max correspond to effort values of 50, 75, and 100, respectively.

> **译**：图 9 报道了在各种预算值下的性能和平均响应长度。随着推理努力程度的增加，模型会产生逐渐变长的推理轨迹，并且在推理密集型基准测试和软件工程任务上的准确率呈现单调提升，其中最大的性能增幅集中在中低预算范围内，超出该范围后收益递减。尽管我们的强化学习仅涉及有限数量的努力级别，但标量努力的使用实现了在特定国内对响应长度的灵活插值控制。这使得从业人员能够沿着平滑的连续统一体在质量、延迟和 Token 成本之间进行权衡：延迟敏感型应用可以在低努力程度下运行，且仅有适度的准确率下降，而困难任务则可以调用高努力程度来恢复模型的完整推理能力。在我们的公共 API 服务中，我们暴露了三个映射到此比例尺的预设努力级别：low、high 和 max 分别对应 50、75 和 100 的努力值。

Figure 9: Performance and output length as a function of reasoning effort. Each panel plots Pass@1 (solid, left axis) and mean output tokens per response (dashed, right axis) as the reasoning-effort value is varied from 25 to 100; The results of reasoning-intensive benchmarks are averaged over eight benchmarks (AIME 2026, Apex 2025 Shortlist, GPQA Diamond, HLE, IMO-AnswerBench, LiveCodeBench, MathArena-Apex, SimpleQA-Verified). DeepSWE v1.1 is evaluated based on mini-SWE and Terminal-Bench v2.1 is evaluated based on DeepSeek Harness (Minimal).

> **译**：图 9：作为推理努力程度函数的性能和输出长度。每个子图绘制了当推理努力值从 25 变到 100 时，Pass@1（实线，左轴）和每次响应的平均输出 Token 数（虚线，右轴）；推理密集型基准测试的结果是对八个基准测试（AIME 2026、Apex 2025 Shortlist、GPQA Diamond、HLE、IMO-AnswerBench、LiveCodeBench、MathArena-Apex、SimpleQA-Verified）取平均得到的。DeepSWE v1.1 基于 mini-SWE 进行评估，Terminal-Bench v2.1 基于 DeepSeek Harness (Minimal) 进行评估。

#### 5.3.4 Performance across agent scaffolds

In practice, a model is rarely deployed within a single fixed agent framework; different scaffolds vary in their system prompts, tool definitions, context management strategies, and interaction protocols, and a model that overfits to one particular harness may degrade substantially when placed in another. To assess the robustness of our model to such variation, our comparison covers eight configurations from six scaffold families: Claude Code (Anthropic, 2026), Codex (OpenAI, 2026), OpenCode (Anomaly, 2026), Pi (Zechner, 2026), mini-SWE (Yang et al., 2024), and DeepSeek Harness (DSH) (DeepSeek-AI, 2026a) in Minimal, Standard, and PTC modes. For each scaffold, we keep the model checkpoint, decoding configuration, and task set identical, and only the surrounding harness, including its native system prompt, tool schema, and turn-taking logic, is changed. Table 4 reports performance at Max reasoning effort (100) on DeepSWE v1.1 and Terminal-Bench v2.1.

> **译**：在实践中，模型极少被部署在单一的固定智能体框架中；不同的脚手架在系统提示词、工具定义、上下文管理策略和交互协议上各不相同，过度拟合某个特定 Harness 的模型在置于另一个 Harness 中时性能可能会大幅下降。为了评估我们的模型对这种变化的鲁棒性，我们的比较涵盖了来自六个脚手架系列的八种配置：Claude Code（Anthropic，2026）、Codex（OpenAI，2026）、OpenCode（Anomaly，2026）、Pi（Zechner，2026）、mini-SWE（Yang 等，2024）以及 DeepSeek Harness (DSH)（DeepSeek-AI，2026a）的 Minimal、Standard 和 PTC 模式。对于每个脚手架，我们保持模型检查点、解码配置和任务集完全一致，仅改变周围的 Harness（包括其原生系统提示词、工具架构和轮次交替逻辑）。表 4 报道了在 DeepSWE v1.1 和 Terminal-Bench v2.1 上 Max 推理努力（100）下的性能。

Table 4: Performance across agent scaffolds at Max reasoning effort.

> **译**：表 4：Max 推理努力下跨智能体脚手架的性能。

 | Benchmark (Metric) | Claude Code | Codex | OpenCode | Pi | mini-SWE | DeepSeek Harness

 | Minimal | Standard | PTC

 | DeepSWE v1.1 (Resolved) | 69.8 | 65.6 | 65.5 | 66.2 | 74.2 | 72.6 | 70.5 | 67.6

 | Terminal-Bench v2.1 (Pass@1) | 88.0 | 84.1 | 85.0 | 86.1 | 90.3 | 90.6 | 85.8 | 85.8

Note. All scaffolds use N=8N=8 samples per task on DeepSWE v1.1 and N=3N=3 on Terminal-Bench v2.1. Runs use Linux containers, temperature 1.0, top-p 0.95, a 1M-token context window, and max_steps=500 model-generation rounds per agent on both benchmarks. Terminal-Bench v2.1 is evaluated without network access. We evaluate four Claude Code versions, with per-version results and their average reported in Appendix Table 5; this table reports v2.1.251. More scaffold-specific configurations are detailed in Appendix B.1.

> **译**：注。所有脚手架在 DeepSWE v1.1 上每项任务使用 \(N=8\) 个样本，在 Terminal-Bench v2.1 上使用 \(N=3\)。运行使用 Linux 容器、温度为 1.0、top-p 为 0.95、1M Token 的上下文窗口，且在两个基准测试上每个智能体均设置 \(\text{max\_steps}=500\) 的模型生成轮次。Terminal-Bench v2.1 在无网络访问的情况下进行评估。我们评估了四个 Claude Code 版本，其各版本结果及平均值报道于附表 5 中；本表报道的是 v2.1.251。更多特定于脚手架的配置详见附录 B.1。

The model’s agentic capabilities transfer well across scaffold families with different prompts and tool interfaces, rather than depending on conventions specific to a particular harness. Its performance remains robust as the surrounding interaction protocol and tool abstractions change, indicating that its agentic behavior is not tightly coupled to a single scaffold design. This robustness is consistent with the diversity of environments, tool schemas, and interaction formats in our synthesized training data (Section 5), which is designed to encourage generalization across agent scaffolds.

> **译**：模型的智能体能力能够很好地在具有不同提示词和工具接口的脚手架系列之间迁移，而不仅仅依赖于特定 Harness 的特定约定。随着周围交互协议和工具抽象的改变，其性能依然保持鲁棒，这表明其智能体行为并未与单一的脚手架设计紧密耦合。这种鲁棒性与我们合成训练数据（第 5 节）中环境、工具架构和交互格式的多样性是一致的，这些数据旨在鼓励跨智能体脚手架的泛化。

#### 5.3.5 Multi-Agent

Figure 10: Test-time compute scaling for single-agent and multi-agent configurations on ProgramBench (Almost@1) and FrontierSWE v2 (Mean@5) as functions of the per-rollout wall-clock deadline.

> **译**：图 10：作为每次 Rollout 实际耗时期限（Wall-clock Deadline）函数的 ProgramBench（Almost@1）和 FrontierSWE v2（Mean@5）单智能体和多智能体配置的测试时计算扩展。

To explore multi-agent collaboration on complex tasks, we conduct preliminary experiments with DeepSeek-V4.1-Flash using DeepSeek Harness’s Agent Team mode.

> **译**：为了探索复杂任务上的多智能体协作，我们使用 DeepSeek Harness 的 Agent Team 模式对 DeepSeek-V4.1-Flash 进行了初步实验。

Multi-Agent Harnesses. We use DeepSeek Harness in Agent Team mode, where a lead agent can asynchronously create named, persistent teammates by default through spawn_teammate. Each receives a delegated task and starts in either fresh mode without lead history or fork mode with a one-time snapshot of the lead’s completed turns. All agents share one repository checkout, making edits immediately visible to one another.

> **译**：多智能体脚手架。我们使用 Agent Team 模式下的 DeepSeek Harness，其中主智能体（Lead Agent）默认可以通过 `spawn_teammate` 异步创建具名且持久的队友。每个队友都会接收到一个委派的任务，并以两种模式之一启动：不带主智能体历史记录的 fresh 模式，或者带有主智能体已完成轮次的一次性快照的 fork 模式。所有智能体共享同一个代码库检出（Repository Checkout），从而使各自的修改对彼此立即可见。

Agents communicate through a durable peer mailbox. A message sent through send_message reaches a running teammate at its next step boundary, starts a new turn for an idle teammate, or resumes an inactive teammate. Across each teammate’s task lifecycle, the lead monitors runtime status with list_agents and waits for status, mailbox, or shared-task changes with wait_agent. Task ownership, dependencies, and advisory write scopes are maintained on a shared task board (using the four team_task_* tools with revision checks on updates). When intervention is needed, only the lead can interrupt a teammate’s current turn through interrupt_agent. Once the required work is complete, the lead reviews and tests the combined changes and produces the final response.

> **译**：智能体通过持久的同伴邮箱进行通信。通过 `send_message` 发送的消息会在运行中的队友的下一个步骤边界送达，为闲置的队友启动新轮次，或者恢复不活跃的队友。在每个队友的任务生命周期中，主智能体使用 `list_agents` 监控运行时状态，并使用 `wait_agent` 等待状态、邮箱或共享任务的变化。任务所有权、依赖关系和建议性写权限范围维护在共享任务板上（使用四个 `team_task_*` 工具并在更新时进行版本检查）。当需要干预时，只有主智能体可以通过 `interrupt_agent` 打断队友当前轮次。一旦所需工作完成，主智能体就会审查并测试合并后的更改，并生成最终响应。

Training. We train Agent Team mode with an RL reward combining task performance, a collaboration bonus that encourages delegation and inter-agent communication, and a derived-latency penalty that promotes efficient coordination. Derived latency is computed by representing execution events and their collaboration dependencies as a directed acyclic graph (DAG), assigning costs from token counts at fixed prefill/decode rates plus measured tool-execution time, and taking the length of the critical path. This encourages useful parallelism while penalizing unnecessary sequential work and synchronization, with reduced sensitivity to serving-side batching and queuing delays.

> **译**：训练。我们使用结合了任务性能、鼓励委派和智能体间通信的协作奖励（Collaboration Bonus），以及促进高效协调的衍生延迟惩罚（Derived-Latency Penalty）的强化学习奖励来训练 Agent Team 模式。衍生延迟的计算方法是：将执行事件及其协作依赖关系表示为有向无环图（DAG），根据固定预填充/解码速率下的 Token 数量加上测量的工具执行时间来分配成本，并取关键路径（Critical Path）的长度。这鼓励了有用的并行性，同时惩罚了不必要的串行工作和同步，并降低了对服务端批处理和排队延迟的敏感度。

Performance. We construct a high-confidence subset of ProgramBench (Yang et al., 2026) by retaining only tasks for which the reference solution achieves a pass rate of at least 95% on the hidden test suite. This filtering procedure leaves 172 "golden" tasks. We also evaluate on FrontierSWE v2 (Kondra et al., 2026), a larger and more challenging successor to FrontierSWE that uses a substantially improved methodology. We construct a no-GPU subset from the currently public tasks by excluding tasks that require GPU access. We evaluate single-agent and multi-agent configurations on both benchmarks under explicit per-rollout wall-clock deadlines. The results reported here are preliminary: we compare the strongest observed multi-agent configurations with the strongest available single-agent baselines. On ProgramBench, we run up to three rollouts per task, corresponding to 516 planned rollouts for each configuration. We report Almost@1, which measures the fraction of individual rollouts achieving a score of at least 0.95. On FrontierSWE v2, we report Mean@5. ProgramBench deadlines range from 1 to 12 hours, while FrontierSWE v2 is evaluated at deadlines ranging from 1 to 20 hours. At each deadline, metrics are computed from the outputs available when the deadline is reached.

> **译**：性能。我们通过仅保留参考解决方案在隐藏测试套件上达到至少 95% 通过率的任务，构建了 ProgramBench（Yang 等，2026）的高置信度子集。该过滤过程留下了 172 个“黄金”任务。我们还在 FrontierSWE v2（Kondra 等，2026）上进行了评估，这是 FrontierSWE 更大、更具挑战性的后继版本，采用了实质性改进的方法论。我们通过排除需要 GPU 访问的任务，从当前公开的任务中构建了一个无 GPU 子集。我们在明确的每次 Rollout 实际耗时期限下，对两个基准测试的单智能体和多智能体配置进行了评估。这里报道的结果是初步的：我们将观察到的最强多智能体配置与可用的最强单智能体基线进行了比较。在 ProgramBench 上，我们为每个任务运行多达三次 Rollout，对应于每种配置 516 次计划的 Rollout。我们报道了 Almost@1，它衡量了达到至少 0.95 分数的单次 Rollout 的比例。在 FrontierSWE v2 上，我们报道了 Mean@5。ProgramBench 的期限从 1 到 12 小时不等，而 FrontierSWE v2 的评估期限从 1 到 20 小时不等。在每个期限下，指标都是根据达到期限时可用的输出计算得出的。

As shown in Figure 10, multi-agent configurations outperform their single-agent counterparts at every deadline on both benchmarks. On ProgramBench, Almost@1 increases from 13.59% at 1 hour to a peak of 30.04% at 8 hours for the multi-agent configuration, compared with 12.79% and 20.39% for the single-agent configuration. On FrontierSWE v2, Mean@5 increases from 13.50% at 1 hour to 32.90% at 20 hours for the multi-agent configuration, compared with an increase from 10.50% to 28.20% for the single-agent configuration.

> **译**：如图 10 所示，在两个基准测试的每个期限下，多智能体配置的性能均优于其单智能体对应配置。在 ProgramBench 上，对于多智能体配置，Almost@1 从 1 小时的 13.59% 增加到 8 小时 30.04% 的峰值，而单智能体配置则分别为 12.79% 和 20.39%。在 FrontierSWE v2 上，对于多智能体配置，Mean@5 从 1 小时的 13.50% 增加到 20 小时的 32.90%，而单智能体配置则从 10.50% 增加到 28.20%。

## 6 Conclusion, Limitations, and Future Directions

In this work, we introduce DeepSeek-V4.1-Flash, a multimodal Mixture-of-Experts (MoE) model with support for contexts of up to one million tokens. Through joint optimization of model architecture, cache precision, and deployment strategy, DeepSeek-V4.1-Flash pushes the limits of KV cache compression. Its Causal Encoder-Decoder (CED) architecture enables the model to activate only 8B parameters per token during prefill, compared with 16B during decode, improving cost efficiency for input-heavy agentic workloads. At equal sequence lengths, cross-layer KV cache reuse in Compressed Sparse Attention 2 (CSA2) and FP4 KV caching reduce its global KV cache footprint (always in HBM) to 890 bytes per token, roughly 1/4 of the corresponding footprint of DeepSeek-V4-Flash. SWA Bounded Replay further reduces its persistent KV cache footprint (always on SSD or in host memory) to roughly 1/8 of that of DeepSeek-V4-Flash. These reductions alleviate HBM and SSD capacity pressure while the model delivers substantially better overall performance than DeepSeek-V4-Flash. Despite possessing a significantly smaller parameter footprint than contemporary open-source models such as GLM-5.3 and Kimi-K3, DeepSeek-V4.1 achieves comparable—and in several tasks, superior—performance across key benchmarks.

> **译**：在这项工作中，我们推出了 DeepSeek-V4.1-Flash，这是一个支持高达一百万 token 上下文的多模态混合专家（MoE）模型。通过对模型架构、缓存精度和部署策略的联合优化，DeepSeek-V4.1-Flash 将 KV 缓存压缩推向了极限。其因果编码器-解码器（CED）架构使模型在预填充阶段每个 token 仅激活 80 亿（8B）参数，而在解码阶段则激活 160 亿（16B）参数，从而为输入密集型的智能体工作负载提升了成本效率。在相同的序列长度下，压缩稀疏注意力 2（CSA2）中的跨层 KV 缓存重用和 FP4 KV 缓存将其全局 KV 缓存占用（始终位于 HBM 中）降至每个 token 890 字节，大约相当于 DeepSeek-V4-Flash 相应占用量的 1/4。SWA 有界重放进一步将其持久化 KV 缓存占用（始终在 SSD 或主内存中）降至 DeepSeek-V4-Flash 的大约 1/8。这些削减缓解了 HBM 和 SSD 的容量压力，同时该模型提供了比 DeepSeek-V4-Flash 显著更好的整体性能。尽管与 GLM-5.3 和 Kimi-K3 等当代开源模型相比，其参数规模显著较小，但 DeepSeek-V4.1 在各项关键基准测试中仍取得了相当、甚至在多项任务中更胜一筹的性能。

Although DeepSeek-V4.1-Flash substantially simplifies several architectural components relative to DeepSeek-V4-Flash, the newly introduced architectural changes also create robustness boundaries that have yet to be fully characterized. Our internal evaluations cover a diverse range of test cases and boundary conditions, and we have not observed any systematic degradation in model capabilities in the evaluated settings. Nevertheless, no finite test suite can cover every extreme input and deployment condition. Potential selection errors in CSA2 and approximate state reconstruction in SWA Bounded Replay may still cause capability degradation in untested boundary cases. Going forward, we will continue to expand our stress-testing and evaluation stack, with particular attention to sparse retrieval over long contexts and SWA state reconstruction at cache-resumption boundaries. We will also monitor real-world workloads, systematically characterize potential failure modes and robustness boundaries, and further improve model robustness under extreme conditions.

> **译**：尽管 DeepSeek-V4.1-Flash 相对于 DeepSeek-V4-Flash 大幅简化了若干架构组件，但新引入的架构改动也带来了尚未被完全表征的鲁棒性边界。我们的内部评估涵盖了各种各样的测试用例和边界条件，并且在所评估的设置中我们尚未观察到模型能力的系统性退化。然而，没有任何有限的测试套件能够覆盖每一个极端输入和部署条件。CSA2 中的潜在选择错误以及 SWA 有界重放中的近似状态重建，在未经测试的边界情况下仍可能导致能力下降。展望未来，我们将继续扩展我们的压力测试与评估技术栈，特别关注长上下文上的稀疏检索以及缓存恢复边界处的 SWA 状态重建。我们还将监控真实世界的工作负载，系统性地表征潜在的故障模式与鲁棒性边界，并在极端条件下进一步提升模型的鲁棒性。

As AI models achieve remarkable performance capabilities, standard evaluation benchmarks have increasingly reached saturation. While DeepSeek-V4.1-Flash demonstrates performance that closely approaches top-tier models like Fable-5 and GPT-6 Astra—offering a highly comparable user experience in daily applications—a performance gap remains on the most challenging tasks. Although benchmark scores show a narrow margin, this parity does not imply that the model matches the frontier capabilities of leading closed-source systems on complex, high-difficulty reasoning and edge cases.

> **译**：随着 AI 模型取得了卓越的性能表现，标准评估基准已日益趋于饱和。虽然 DeepSeek-V4.1-Flash 展现出了极接近 Fable-5 和 GPT-6 Astra 等顶级模型的性能——在日常应用中提供了高度可比的用户体验——但在最具挑战性的任务上仍存在性能差距。尽管基准分数显示出微小的差距，但这种对等并不意味着该模型在复杂、高难度推理及边缘情况下能够与领先的闭源系统的前沿能力相匹敌。

Consequently, we will continuously update our evaluation protocols to ensure rigorous assessment of state-of-the-art reasoning boundaries. Alongside continued efforts to reduce model costs, we believe that further advances in model intelligence will depend on the coordinated scaling of data, model capacity, and RL. With DeepSeek-V4.1-Flash as a new starting point, we will continue to explore the limits of model capabilities and systematically address key challenges in large-scale data synthesis and RL scaling. We will also actively integrate model–harness co-design, enabling the joint system to evolve and be optimized together. By advancing cost reduction and capability scaling in tandem, we hope to make highly capable agents more accessible and easier to deploy, further lowering the barriers to adopting AI technologies across a broader range of industries and scenarios.

> **译**：因此，我们将不断更新我们的评估协议，以确保对最新推理边界进行严苛的评估。在持续努力降低模型成本的同时，我们相信模型智能的进一步提升将依赖于数据、模型容量和强化学习（RL）的协同扩展。以 DeepSeek-V4.1-Flash 作为新的起点，我们将继续探索模型能力的极限，并系统性地解决大规模数据合成和 RL 扩展中的关键挑战。我们还将积极整合模型与评测基架（Harness）的协同设计，使联合系统能够共同演进和优化。通过协同推进成本降低与能力扩展，我们希望让高能力的智能体更易于获取和部署，进一步降低各行各业及各类场景采用 AI 技术的门槛。

## References

- Ainslie et al. (2023)J. Ainslie, J. Lee-Thorp, M. de Jong, Y. Zemlyanskiy, F. Lebrón, and S. SanghaiGQA: training generalized multi-query transformer models from multi-head checkpoints. arXiv preprint arXiv:2305.13245. Cited by: §2.3.
- Alvarez et al. (2025)E. Alvarez, O. Almog, E. Chung, S. Layton, D. Stosic, R. Krashinsky, and K. AubreyIntroducing nvfp4 for efficient and accurate low-precision inference. External Links: LinkCited by: §2.4.4.
- Anomaly (2026)AnomalyOpenCode. Note: https://github.com/anomalyco/opencodeCited by: §5.3.4.
- Anthropic (2026)AnthropicClaude code. Note: https://code.claude.com/docs/en/overviewCited by: §5.3.4.
- Bai et al. (2026)Y. Bai, Q. Dong, T. Jiang, X. Lv, Z. Du, A. Zeng, J. Tang, and J. LiIndexCache: accelerating sparse attention via cross-layer index reuse. arXiv preprint arXiv:2603.12201. Cited by: §2.3.
- Bai et al. (2025)Y. Bai, S. Tu, J. Zhang, H. Peng, X. Wang, X. Lv, S. Cao, J. Xu, L. Hou, Y. Dong, et al.Longbench v2: towards deeper understanding and reasoning on realistic long-context multitasks. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pp. 3639–3664. Cited by: §4.3.1.
- Brandon et al. (2024)W. Brandon, M. Mishra, A. Nrusimha, R. Panda, and J. Ragan-KelleyReducing transformer key-value cache size with cross-layer attention. In Advances in Neural Information Processing Systems, A. Globerson, L. Mackey, D. Belgrave, A. Fan, U. Paquet, J. Tomczak, and C. Zhang (Eds.), Vol. 37, pp. 86927–86957. External Links: Document, LinkCited by: §2.3.
- Chen et al. (2026)L. Chen, W. Xie, Y. Liang, H. He, H. Zhao, Z. Yang, Z. Huang, H. Wu, H. Lu, Y. Bao, et al.Babyvision: visual reasoning beyond language. arXiv preprint arXiv:2601.06521. Cited by: 4th item.
- Chen et al. (2025)L. Chen, D. Xu, C. An, X. Wang, Y. Zhang, J. Chen, Z. Liang, F. Wei, J. Liang, Y. Xiao, et al.PowerAttention: exponentially scaling of receptive fields for effective sparse attention. arXiv preprint arXiv:2503.03588. Cited by: §2.2.
- Chen et al. (2021)M. Chen, J. Tworek, H. Jun, Q. Yuan, H. P. de Oliveira Pinto, J. Kaplan, H. Edwards, Y. Burda, N. Joseph, G. Brockman, A. Ray, R. Puri, G. Krueger, M. Petrov, H. Khlaaf, G. Sastry, P. Mishkin, B. Chan, S. Gray, N. Ryder, M. Pavlov, A. Power, L. Kaiser, M. Bavarian, C. Winter, P. Tillet, F. P. Such, D. Cummings, M. Plappert, F. Chantzis, E. Barnes, A. Herbert-Voss, W. H. Guss, A. Nichol, A. Paino, N. Tezak, J. Tang, I. Babuschkin, S. Balaji, S. Jain, W. Saunders, C. Hesse, A. N. Carr, J. Leike, J. Achiam, V. Misra, E. Morikawa, A. Radford, M. Knight, M. Brundage, M. Murati, K. Mayer, P. Welinder, B. McGrew, D. Amodei, S. McCandlish, I. Sutskever, and W. ZarembaEvaluating large language models trained on code. CoRRabs/2107.03374. External Links: Link, 2107.03374Cited by: §4.3.1.
- Cheng et al. (2026a)X. Cheng, X. Yu, C. Shao, J. Li, Y. Xiong, Y. Qian, J. Zhu, S. Ma, X. Zhang, J. Ye, et al.DSpark: confidence-scheduled speculative decoding with semi-autoregressive generation. arXiv preprint arXiv:2607.05147. Cited by: §1, §2.1, §2.4.3.
- Cheng et al. (2026b)X. Cheng, W. Zeng, D. Dai, Q. Chen, B. Wang, Z. Xie, K. Huang, X. Yu, Z. Hao, Y. Li, H. Zhang, H. Zhang, D. Zhao, and W. LiangConditional memory via scalable lookup: A new axis of sparsity for large language models. CoRRabs/2601.07372. External Links: Link, Document, 2601.07372Cited by: §1, §2.1, §4.2.2.
- Cheng et al. (2026c)X. Cheng, W. Zeng, D. Dai, Q. Chen, B. Wang, Z. Xie, K. Huang, X. Yu, Z. Hao, H. Zhang, et al.Conditional memory via scalable lookup: a new axis of sparsity for large language models. In Proceedings of the 64th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pp. 4968–4990. Cited by: §2.4.2.
- Cobbe et al. (2021)K. Cobbe, V. Kosaraju, M. Bavarian, M. Chen, H. Jun, L. Kaiser, M. Plappert, J. Tworek, J. Hilton, R. Nakano, et al.Training verifiers to solve math word problems. arXiv preprint arXiv:2110.14168. Cited by: §4.3.1.
- Dai et al. (2024)D. Dai, C. Deng, C. Zhao, R. X. Xu, H. Gao, D. Chen, J. Li, W. Zeng, X. Yu, Y. Wu, Z. Xie, Y. K. Li, P. Huang, F. Luo, C. Ruan, Z. Sui, and W. LiangDeepSeekMoE: towards ultimate expert specialization in mixture-of-experts language models. CoRRabs/2401.06066. External Links: LinkCited by: §2.1.
- DataCurve (2026)DataCurveDeepSWE v1.1. External Links: LinkCited by: 2nd item, 1st item.
- DeepSeek-AI (2024a)DeepSeek-AIDeepSeek-v2: A strong, economical, and efficient mixture-of-experts language model. CoRRabs/2405.04434. External Links: LinkCited by: §2.3.
- DeepSeek-AI (2024b)DeepSeek-AIDeepSeek-v3 technical report. CoRRabs/2412.19437. External Links: LinkCited by: §2.4.3.
- DeepSeek-AI (2025)DeepSeek-AIDeepSeek-v3.2: pushing the frontier of open large language models. External Links: 2512.02556, LinkCited by: §1.
- DeepSeek-AI (2026a)DeepSeek-AIDeepSeek harness: everything is a plugin. GitHub. Note: https://github.com/deepseek-ai/deepseek-harnessCited by: §5.3.4.
- DeepSeek-AI (2026b)DeepSeek-AIDeepSeek-v4: towards highly efficient million-token context intelligence. CoRRabs/2606.19348. External Links: LinkCited by: §1, §1, §1, §2.3, §5.2.4.
- Dekoninck et al. (2025)J. Dekoninck, N. Jovanović, I. Petrov, and M. VechevMathArena apex: unconquered final-answer problems. External Links: LinkCited by: §5.3.1.
- Deng et al. (2026)S. Deng, Z. Ouyang, T. Pang, Z. Liu, R. Jin, S. Yu, and Y. YangRMNP: row-momentum normalized preconditioning for scalable matrix-based optimization. arXiv preprint arXiv:2603.20527. Cited by: §2.5.
- Ding et al. (2025)J. Ding, S. Long, C. Pu, H. Zhou, H. Gao, X. Gao, C. He, Y. Hou, F. Hu, Z. Li, et al.Nl2repo-bench: towards long-horizon repository generation evaluation of coding agents. arXiv preprint arXiv:2512.12730. Cited by: 1st item.
- Dosovitskiy et al. (2021)A. Dosovitskiy, L. Beyer, A. Kolesnikov, D. Weissenborn, X. Zhai, T. Unterthiner, M. Dehghani, M. Minderer, G. Heigold, S. Gelly, J. Uszkoreit, and N. HoulsbyAn image is worth 16x16 words: transformers for image recognition at scale. In International Conference on Learning Representations, External Links: LinkCited by: §2.1.1.
- Du et al. (2025)X. Du, Y. Yao, K. Ma, B. Wang, T. Zheng, K. Zhu, M. Liu, Y. Liang, X. Jin, Z. Wei, et al.Supergpqa: scaling llm evaluation across 285 graduate disciplines. arXiv preprint arXiv:2502.14739. Cited by: §4.3.1.
- Dua et al. (2019)D. Dua, Y. Wang, P. Dasigi, G. Stanovsky, S. Singh, and M. GardnerDROP: A reading comprehension benchmark requiring discrete reasoning over paragraphs. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, NAACL-HLT 2019, Minneapolis, MN, USA, June 2-7, 2019, Volume 1 (Long and Short Papers), J. Burstein, C. Doran, and T. Solorio (Eds.), pp. 2368–2378. External Links: Link, DocumentCited by: §4.3.1.
- Gao et al. (2026)Y. Gao, J. Wei, Q. Zhang, Y. Cheng, S. Chen, Z. Tang, Z. Jiang, Y. Song, H. Zhang, L. Zhao, B. Yang, G. Wang, S. Cao, and F. LuoHySparse: a hybrid sparse attention architecture with oracle token selection and kv cache sharing. arXiv preprint arXiv:2602.03560. Cited by: §2.3.
- Garre et al. (2026)S. Garre, C. Mutty, S. Mehta, and E. ChenChartography: a benchmark for professional chart understanding. arXiv preprint arXiv:2608.10677. Cited by: 4th item.
- Glentis et al. (2025)A. Glentis, J. Li, A. Han, and M. HongMemory-efficient llm pretraining via minimalist optimizer design. arXiv preprint arXiv:2506.16659. Cited by: §2.5.
- Gu et al. (2024)Y. Gu, L. Dong, F. Wei, and M. HuangMiniLLM: knowledge distillation of large language models. In The Twelfth International Conference on Learning Representations, Cited by: §5.1.
- Haas et al. (2025)L. Haas, G. Yona, G. D’Antonio, S. Goldshtein, and D. DasSimpleqa verified: a reliable factuality benchmark to measure parametric knowledge. arXiv preprint arXiv:2509.07968. Cited by: §4.3.1.
- Hendrycks et al. (2021)D. Hendrycks, C. Burns, S. Kadavath, A. Arora, S. Basart, E. Tang, D. Song, and J. SteinhardtMeasuring mathematical problem solving with the math dataset. arXiv preprint arXiv:2103.03874. Cited by: §4.3.1.
- Huang et al. (2023)Y. Huang, Y. Bai, Z. Zhu, J. Zhang, J. Zhang, T. Su, J. Liu, C. Lv, Y. Zhang, J. Lei, et al.C-Eval: a multi-level multi-discipline chinese evaluation suite for foundation models. arXiv preprint arXiv:2305.08322. Cited by: §4.3.1.
- Hupkes and Bogoychev (2025)D. Hupkes and N. BogoychevMultiLoKo: a multilingual local knowledge benchmark for llms spanning 31 languages. CoRRabs/2504.10356. External Links: Link, DocumentCited by: §4.3.1.
- Jacob et al. (2018)B. Jacob, S. Kligys, B. Chen, M. Zhu, M. Tang, A. Howard, H. Adam, and D. KalenichenkoQuantization and training of neural networks for efficient integer-arithmetic-only inference. In Proceedings of the IEEE Conference on Computer Vision and Pattern Recognition (CVPR), Cited by: §2.4.4.
- Jordan et al. (2024)K. Jordan, Y. Jin, V. Boza, J. You, F. Cesista, L. Newhouse, and J. BernsteinMuon: an optimizer for hidden layers in neural networks. Cited on, pp. 10. Cited by: §2.5, §4.2.2.
- Kazemi et al. (2025)M. Kazemi, B. Fatemi, H. Bansal, J. Palowitch, C. Anastasiou, S. V. Mehta, L. K. Jain, V. Aglietti, D. Jindal, Y. P. Chen, et al.Big-bench extra hard. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pp. 26473–26501. Cited by: §4.3.1.
- Kazemzadeh et al. (2014)S. Kazemzadeh, V. Ordonez, M. Matten, and T. BergReferitgame: referring to objects in photographs of natural scenes. In Proceedings of the 2014 conference on empirical methods in natural language processing (EMNLP), pp. 787–798. Cited by: §4.3.1.
- Kondra et al. (2026)R. Kondra, S. Mhatre, A. Kumar, E. Chu, B. B. Ahmad, A. Nangia, R. Agarwal, A. Dasgupta, A. Sinha, B. Sridharan, K. Dave, B. Graham, G. Song, A. Rahul, W. H. Lim, A. Thangamuthu, R. Singh, D. Liu, N. Pour, C. Chen, and J. MatternFrontierSWE v2. Proximal Blog. Note: https://frontierswe.com/blog/v2Cited by: §5.3.5.
- Lee et al. (2026)H. Lee, J. Liu, D. Kim, W. Xia, Z. Zhang, C. S. Xia, and L. ZhangSEC-bench pro: can language models solve long-horizon software security tasks?. arXiv preprint arXiv:2605.26548. Cited by: 2nd item.
- Li and Liu (2025)J. Li and S. LiuFlashMLA: efficient multi-head latent attention kernels. GitHub. Note: https://github.com/deepseek-ai/FlashMLACited by: §3.2.
- Liu et al. (2025)J. Liu, J. Su, X. Yao, Z. Jiang, G. Lai, Y. Du, Y. Qin, W. Xu, E. Lu, J. Yan, Y. Chen, H. Zheng, Y. Liu, S. Liu, B. Yin, W. He, H. Zhu, Y. Wang, J. Wang, M. Dong, Z. Zhang, Y. Kang, H. Zhang, X. Xu, Y. Zhang, Y. Wu, X. Zhou, and Z. YangMuon is scalable for LLM training. CoRRabs/2502.16982. External Links: LinkCited by: §2.5, §2.5, §4.2.2.
- Loshchilov and Hutter (2019)I. Loshchilov and F. HutterDecoupled weight decay regularization. In International Conference on Learning Representations, External Links: LinkCited by: §2.5, §4.2.2.
- Lu and Lab (2025)K. Lu and T. M. LabOn-policy distillation. Thinking Machines Lab: Connectionism. Note: https://thinkingmachines.ai/blog/on-policy-distillationExternal Links: DocumentCited by: §5.1.
- Mao et al. (2016)J. Mao, J. Huang, A. Toshev, O. Camburu, A. L. Yuille, and K. MurphyGeneration and comprehension of unambiguous object descriptions. In Proceedings of the IEEE conference on computer vision and pattern recognition, pp. 11–20. Cited by: §4.3.1.
- Marafioti et al. (2025)A. Marafioti, O. Zohar, M. Farré, M. Noyan, E. Bakouch, P. Cuenca, C. Zakka, L. B. Allal, A. Lozhkov, N. Tazi, V. Srivastav, J. Lochner, H. Larcher, M. Morlon, L. Tunstall, L. von Werra, and T. WolfSmolVLM: redefining small and efficient multimodal models. arXiv preprint arXiv:2504.05299. Cited by: §4.1.
- Marten et al. (2026a)Terminal-BenchExternal Links: Document, LinkCited by: 2nd item, 1st item.
- Marten et al. (2026b)R. Marten, A. Shaw, A. Konwinski, and Terminal-Bench ContributorsTerminal-bench 3.0: harder tasks for better agents. Note: https://www.tbench.ai/news/terminal-bench-3-0An Open Benchmark for Agent Work in Terminal EnvironmentsCited by: 1st item.
- Mathew et al. (2021)M. Mathew, D. Karatzas, and C. JawaharDocvqa: a dataset for vqa on document images. In 2021 IEEE Winter Conference on Applications of Computer Vision (WACV), pp. 2199–2208. Cited by: §4.3.1.
- Merrill et al. (2026)M. A. Merrill, A. G. Shaw, N. Carlini, B. Li, H. Raj, I. Bercovich, L. Shi, J. Y. Shin, T. Walshe, E. K. Buchanan, et al.Terminal-bench: benchmarking agents on hard, realistic tasks in command line interfaces. arXiv preprint arXiv:2601.11868. Cited by: 2nd item, 1st item.
- Nagaraja et al. (2016)V. K. Nagaraja, V. I. Morariu, and L. S. DavisModeling context between objects for referring expression understanding. In European conference on computer vision, pp. 792–807. Cited by: §4.3.1.
- Nesterov (1983)Y. NesterovA method of solving a convex programming problem with convergence rate O⁡(1/k2){O}(1/k^{2}). Soviet Mathematics Doklady27, pp. 372–376. Cited by: §2.5.
- OpenAI (2025)OpenAIGpt-oss-120b & gpt-oss-20b model card. CoRRabs/2508.10925. External Links: Link, DocumentCited by: §4.2.1.
- OpenAI (2026)OpenAICodex. Note: https://github.com/openai/codexCited by: §5.3.4.
- Phan et al. (2025)L. Phan, A. Gatti, Z. Han, N. Li, J. Hu, H. Zhang, C. B. C. Zhang, M. Shaaban, J. Ling, S. Shi, et al.Humanity’s last exam. arXiv preprint arXiv:2501.14249. Cited by: §5.3.1.
- Qian et al. (2026)Y. Qian, S. Liu, and Y. LiDeepSelect: high-performance topk kernels for deepseek sparse attention and sampling. GitHub. Note: https://github.com/deepseek-ai/DeepSelectCited by: §3.2.
- Rein et al. (2023)D. Rein, B. L. Hou, A. C. Stickland, J. Petty, R. Y. Pang, J. Dirani, J. Michael, and S. R. BowmanGPQA: a graduate-level google-proof q&a benchmark. arXiv preprint arXiv:2311.12022. Cited by: §5.3.1.
- Roberts et al. (2025)J. Roberts, M. R. Taesiri, A. Sharma, A. Gupta, S. Roberts, I. Croitoru, S. Bogolin, J. Tang, F. Langer, V. Raina, et al.Zerobench: an impossible visual benchmark for contemporary large multimodal models. arXiv preprint arXiv:2502.09696. Cited by: 4th item.
- Rouhani et al. (2023)B. D. Rouhani, R. Zhao, A. More, M. Hall, A. Khodamoradi, S. Deng, D. Choudhary, M. Cornea, E. Dellinger, K. Denolf, S. Dusan, V. Elango, M. Golub, A. Heinecke, P. James-Roxby, D. Jani, G. Kolhe, M. Langhammer, A. Li, L. Melnick, M. Mesmakhosroshahi, A. Rodriguez, M. Schulte, R. Shafipour, L. Shao, M. Siu, P. Dubey, P. Micikevicius, M. Naumov, C. Verrilli, R. Wittig, D. Burger, and E. ChungMicroscaling data formats for deep learning. External Links: 2310.10537Cited by: §2.4.4.
- Scetbon et al. (2025)M. Scetbon, C. Ma, W. Gong, and E. MeedsGradient multi-normalization for efficient LLM training. In The Thirty-ninth Annual Conference on Neural Information Processing Systems, External Links: LinkCited by: §2.5.
- Shazeer and Stern (2018)N. Shazeer and M. SternAdafactor: adaptive learning rates with sublinear memory cost. In International conference on machine learning, pp. 4596–4604. Cited by: §2.5.
- Shazeer (2020)N. ShazeerGlu variants improve transformer. arXiv preprint arXiv:2002.05202. Cited by: §2.1.1.
- Shepard and Salimans (2026)D. Shepard and R. SalimansAutomationBench. arXiv preprint arXiv:2604.18934. Cited by: 2nd item, 3rd item.
- Shi et al. (2023)F. Shi, M. Suzgun, M. Freitag, X. Wang, S. Srivats, S. Vosoughi, H. W. Chung, Y. Tay, S. Ruder, D. Zhou, D. Das, and J. WeiLanguage models are multilingual chain-of-thought reasoners. In The Eleventh International Conference on Learning Representations, ICLR 2023, Kigali, Rwanda, May 1-5, 2023, External Links: LinkCited by: §4.3.1.
- Sun et al. (2026a)Y. Sun, X. Han, W. Zhang, Y. Pang, T. Wang, Y. Cao, Y. Huang, C. Duroiu, H. Zhang, J. Lin, et al.Agents’ last exam. arXiv preprint arXiv:2606.05405. Cited by: 3rd item.
- Sun et al. (2024)Y. Sun, L. Dong, Y. Zhu, S. Huang, W. Wang, S. Ma, Q. Zhang, J. Wang, and F. WeiYou only cache once: decoder-decoder architectures for language models. Advances in Neural Information Processing Systems37, pp. 7339–7361. Cited by: §2.2.
- Sun et al. (2026b)Y. Sun, Y. Zhang, L. Dong, J. Wang, and F. WeiYou only index once: cross-layer sparse attention with shared routing. arXiv preprint arXiv:2606.06467. Cited by: §2.3.
- Suzgun et al. (2022)M. Suzgun, N. Scales, N. Schärli, S. Gehrmann, Y. Tay, H. W. Chung, A. Chowdhery, Q. V. Le, E. H. Chi, D. Zhou, et al.Challenging big-bench tasks and whether chain-of-thought can solve them. arXiv preprint arXiv:2210.09261. Cited by: §4.3.1.
- Team et al. (2026a)K. Team, T. Bai, Y. Bai, Y. Bao, J. Cai, X. Cai, P. Cao, Y. Cao, Z. Chai, Y. Charles, et al.Kimi k3: open frontier intelligence. arXiv preprint arXiv:2607.24653. Cited by: 1st item, §2.5.
- Team et al. (2026b)K. Team, T. Bai, Y. Bai, Y. Bao, S. Cai, Y. Cao, Z. Chai, Y. Charles, H. Che, C. Chen, et al.Kimi k2.5: visual agentic intelligence. arXiv preprint arXiv:2602.02276. Cited by: §3.1.1, §5.2.
- Team et al. (2025)M. L. Team, B. Wang, B. Xiao, B. Zhang, B. Rong, B. Chen, C. Wan, C. Zhang, C. Huang, C. Chen, et al.Longcat-flash-omni technical report. arXiv preprint arXiv:2511.00279. Cited by: §3.1.1.
- Tong et al. (2024)S. Tong, E. Brown, P. Wu, S. Woo, M. Middepogu, S. C. Akula, J. Yang, S. Yang, A. Iyer, X. Pan, A. Wang, R. Fergus, Y. LeCun, and S. XieCambrian-1: a fully open, vision-centric exploration of multimodal llms. External Links: 2406.16860Cited by: §4.3.1.
- Wang et al. (2024a)L. Wang, H. Gao, C. Zhao, X. Sun, and D. DaiAuxiliary-loss-free load balancing strategy for mixture-of-experts. CoRRabs/2408.15664. External Links: LinkCited by: §2.1.1, §2.1.
- Wang et al. (2026a)X. Wang, C. Xu, H. Cao, R. Tian, W. Zhao, K. Yu, and C. ZhaoTileKernels. GitHub. Note: https://github.com/deepseek-ai/TileKernelsCited by: §3.2.
- Wang et al. (2024b)Y. Wang, X. Ma, G. Zhang, Y. Ni, A. Chandra, S. Guo, W. Ren, A. Arulraj, X. He, Z. Jiang, T. Li, M. Ku, K. Wang, A. Zhuang, R. Fan, X. Yue, and W. ChenMMLU-pro: A more robust and challenging multi-task language understanding benchmark. CoRRabs/2406.01574. External Links: LinkCited by: §4.3.1.
- Wang et al. (2026b)Z. Wang, N. Schiller, H. Li, S. S. Narayana, M. Nasr, N. Carlini, X. Qi, E. Wallace, E. Bursztein, L. Invernizzi, et al.Exploitgym: can ai agents turn security vulnerabilities into real attacks?. arXiv preprint arXiv:2605.11086. Cited by: 2nd item.
- Wang et al. (2026c)Z. Wang, T. Shi, J. He, M. Cai, J. Zhang, and D. SongCyberGym: evaluating ai agents’ real-world cybersecurity capabilities at scale. In International Conference on Learning Representations, Vol. 2026, pp. 123341–123386. Cited by: 2nd item.
- Wen et al. (2025)Z. Wen, Y. Shi, J. Wang, P. Luo, L. Qiao, D. Li, and T. SunSRON: state-free llm training via row-wise gradient normalization. Cited by: §2.5.
- Xie et al. (2026)Z. Xie, Y. Wei, H. Cao, C. Zhao, C. Deng, J. Li, D. Dai, H. Gao, J. Chang, K. Yu, L. Zhao, S. Zhou, Z. Xu, Z. Zhang, W. Zeng, S. Hu, Y. Wang, J. Yuan, L. Wang, and W. LiangMHC: manifold-constrained hyper-connections. External Links: 2512.24880, LinkCited by: §1, §2.1, §2.4.1.
- Xu et al. (2026a)R. Xu, J. Li, and Y. LuOn the width scaling of neural optimizers under matrix operator norms i: row/column normalization and hyperparameter transfer. arXiv preprint arXiv:2603.09952. Cited by: §2.5.
- Xu et al. (2026b)Y. Xu, F. Meng, F. Jiang, Y. Wang, R. Zhou, Z. Wang, J. Wu, Z. Pan, X. Tang, W. Pei, et al.HISA: efficient hierarchical indexing for fine-grained sparse attention. arXiv preprint arXiv:2603.28458. Cited by: §2.3.2.
- Yang et al. (2024)J. Yang, C. E. Jimenez, A. Wettig, K. Lieret, S. Yao, K. R. Narasimhan, and O. PressSWE-agent: agent-computer interfaces enable automated software engineering. In The Thirty-eighth Annual Conference on Neural Information Processing Systems, External Links: LinkCited by: §5.3.4.
- Yang et al. (2026)J. Yang, K. Lieret, J. Ma, P. Thakkar, D. Pedchenko, S. Sootla, E. McMilin, P. Yin, R. Hou, G. Synnaeve, D. Yang, and O. PressProgramBench: can language models rebuild programs from scratch?. External Links: 2605.03546, LinkCited by: 1st item, §5.3.5.
- Yu et al. (2016)L. Yu, P. Poirson, S. Yang, A. C. Berg, and T. L. BergModeling context in referring expressions. In European conference on computer vision, pp. 69–85. Cited by: §4.3.1.
- Yuan et al. (2026)J. Yuan, J. Zou, S. Wang, Y. Liu, and F. NieNora: normalized orthogonal row alignment for scalable matrix optimizer. arXiv preprint arXiv:2605.03769. Cited by: §2.5.
- Yue et al. (2025)X. Yue, T. Zheng, Y. Ni, Y. Wang, K. Zhang, S. Tong, Y. Sun, B. Yu, G. Zhang, H. Sun, et al.Mmmu-pro: a more robust multi-discipline multimodal understanding benchmark. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pp. 15134–15186. Cited by: §4.3.1.
- Zechner (2026)M. ZechnerPi: the coding-agent harness you can make your own. Note: https://github.com/earendil-works/piCited by: §5.3.4.
- Zellers et al. (2019)R. Zellers, A. Holtzman, Y. Bisk, A. Farhadi, and Y. ChoiHellaSwag: can a machine really finish your sentence?. In Proceedings of the 57th Conference of the Association for Computational Linguistics, ACL 2019, Florence, Italy, July 28- August 2, 2019, Volume 1: Long Papers, A. Korhonen, D. R. Traum, and L. Màrquez (Eds.), pp. 4791–4800. External Links: Link, DocumentCited by: §4.3.1.
- Zeng et al. (2026)A. Zeng, X. Lv, Z. Hou, Z. Du, Q. Zheng, B. Chen, D. Yin, C. Ge, C. Huang, C. Xie, et al.Glm-5: from vibe coding to agentic engineering. arXiv preprint arXiv:2602.15763. Cited by: §2.5, §5.2.
- Zhai et al. (2023)X. Zhai, B. Mustafa, A. Kolesnikov, and L. BeyerSigmoid loss for language image pre-training. In 2023 IEEE/CVF International Conference on Computer Vision (ICCV), pp. 11941–11952. Cited by: §4.2.2.
- Zhang and Sennrich (2019)B. Zhang and R. SennrichRoot mean square layer normalization. Advances in neural information processing systems32. Cited by: §2.1.1.
- Zhang et al. (2024)Y. Zhang, C. Chen, T. Ding, Z. Li, R. Sun, and Z. LuoWhy transformers need adam: a hessian perspective. Advances in neural information processing systems37, pp. 131786–131823. Cited by: §2.5.
- Zhang et al. (2025a)Y. Zhang, C. Chen, Z. Li, T. Ding, C. Wu, D. D. Kingma, Y. Ye, Z. Luo, and R. SunAdam-mini: use fewer learning rates to gain more. In International Conference on Learning Representations, Vol. 2025, pp. 28033–28063. Cited by: §2.5.
- Zhang (2026)Y. ZhangOn the principles behind neural network optimizers. arXiv preprint arXiv:2608.16760. Cited by: §2.5.
- Zhang et al. (2025b)Z. Zhang, Y. Zhong, Y. Jiang, H. Hu, J. Sun, Z. Ge, Y. Zhu, D. Jiang, and X. JinDisttrain: addressing model and data heterogeneity with disaggregated training for multimodal large language models. In Proceedings of the ACM SIGCOMM 2025 Conference, pp. 24–38. Cited by: §3.1.1.
- Zhao et al. (2025)C. Zhao, L. Zhao, J. Li, Z. Xu, and C. XuDeepGEMM: clean and efficient fp8 gemm kernels with fine-grained scaling. GitHub. Note: https://github.com/deepseek-ai/DeepGEMMCited by: §3.2.
- Zhong et al. (2023)W. Zhong, R. Cui, Y. Guo, Y. Liang, S. Lu, Y. Wang, A. Saied, W. Chen, and N. DuanAGIEval: A human-centric benchmark for evaluating foundation models. CoRRabs/2304.06364. External Links: Link, Document, 2304.06364Cited by: §4.3.1.
- Zhuo et al. (2025)T. Y. Zhuo, M. C. Vu, J. Chim, H. Hu, W. Yu, R. Widyasari, I. N. B. Yusuf, H. Zhan, J. He, I. Paul, S. Brunner, C. Gong, J. Hoang, A. R. Zebaze, X. Hong, W. Li, J. Kaddour, M. Xu, Z. Zhang, P. Yadav, and et al.BigCodeBench: benchmarking code generation with diverse function calls and complex instructions. In The Thirteenth International Conference on Learning Representations, ICLR 2025, Singapore, April 24-28, 2025, External Links: LinkCited by: §4.3.1.

## Appendix

## Appendix A Author List

Authors are listed alphabetically by their first name. Names marked with * denote individuals who have departed from our team.

> **译**：作者按其名字首字母顺序排序。标有 * 的名字表示已离开我们团队的个人。

Research & Engineering: Anyi Xu, B. Li, Bangcai Lin, Bing Xue, BingCheng Xian, Bingzheng Xu, Bochao Wu, Bowei Zhang, Boyi Deng, C.C. Yu, Chao Jin, Chaofan Lin, Chen Dong, Chenbing Wang, Chenfan Feng, Chengda Lu*, Chenggang Zhao, Chengqi Deng, Chengyuan Zhang, Chenhao Xu, Chenqi Zhao, Chenze Shao, Chuhao Wang, Chuqi Zhang, Damai Dai, Dejian Yang, Deli Chen, Di Huang, Di Wu, Donghao Li, Erhang Li, Eric Fu, F. Zhou, Fangwei Zhou, Fangyun Lin, Fangzhou Yuan, Feiyu Xia, Fucong Dai, Guangbo Hao, Guanglin Li, Guanting Chen*, Guoai Cao, Guofan Fan, Guolai Meng, Guowei Li, Haichuan Zhang, Haiyang Ma, Haiyang Shen, Han Li, Han Yu, Han Zhang, Hangyuan Deng, Hanwei Xu, Hanxiang Xu, Hanxun Zhong, Hao Guo, Hao Jiang, Hao Li, Hao Qin, Haodong Wen, Haofen Liang, Haofeng Huang, Haohua Liu, Haoling Zhang, Haoming Luo, Haoran Yang, Haotian Xu*, Haotian Yuan, Haoting Huang, Haowen Luo, Haoyang Cai, Haoyu Chen, Haozhe Ji, Hengran Zhang, Hengrui Wang, Hengxu Wu, Honghui Ding, Hongxuan Tang, Huadong Wang, Huanqi Cao, Huazuo Gao, Hui Qu, Hui Zeng, J. Yang, J.H. Jin, J.H. Zhang, J.X. Zou, Jia Yu, Jiahui Zhou, Jiajun Chen, Jialiang Huang, Jialin Zhao, Jiamin Tang, Jian Zhou, Jianan Tong, Jianwen Li, Jiaqi Zhu, Jiarui Wang, Jiasheng Ye, Jiashi Li, Jiaxin Xu, Jiaying Ding, Jibai Lu, Jiewen Hu, Jin Yan, Jincheng Zhai, Jingchang Chen, Jingcheng Hu, Jingli Zhou, Jingsheng Xu, Jingting Xiang, Jingyan Yun, Jingyang Yuan, Jingyuan Cheng, Jinhua Zhu, Jinpeng Wang, Jinyi Chen, Jinyi Hu, Jiping Yu, Jueliang Guo, Junbo Pei, Junbo Sun, Junguang Jiang, Junjie Qiu, Junkang Zhou, Junqi Liu, Junren Li, Junxian Li, Junxiao Song, Junyi Guo, Kai Dong, Kaifeng Chen, Kaige Gao, Kang Guan, Kangdong Yuan, Ke Hong, Ke Xu, Kefan Zhao, Kexin Ji, Kexin Zhang, Kexing Zhou, Kuai Yu, Lan Zhang, Lean Wang, Lecong Zhang, Lei Wang, Letian Gao, Liang Zhao, Liansheng Xu, Lihua Guo, Lingxiao Luo, Lingyue Fu, Litao Deng, Litong Wang, Liyue Zhang, Longhao Chen, Lu Chen, Luotian Huang, Luyao Ma, Luyao Wang, M.S. Di, Max Mei, Menghao Ye, Miao Cui, Mingchuan Zhang, Minghua Zhang*, Minghui Tang, Mingjing Zhang, Mingqi Wei, Mingshu Chen, Mingxing Liu, Mingxu Zhou, Mingyu Xu, Mingyu Yang, Mingze Wang, Muyang Chen, Ni Shentu, Ning Wang, Niufang Ning, Panpan Huang, Peixin Cong, Peiyi Wang, Peiyuan Xin, Pengfei Ren, Pengfei Yan, Pengle Zhang, Qi Kang, Qi Tang, Qiancheng Wang, Qiang Li, Qihao Zhu, Qingyang Li, Qinyu Chen, Qiushi Du, Qizhou Guo, Rongxian Xu, Rui Ding, Rui Hu, Rui Tian, Rui Yu, Ruidong Zhu, Ruifan Xu, Ruihan Yang, Ruihang Xia, Ruijie Lu, Ruilin Geng, Ruipeng Hong, Ruiqi Ge, Ruisong Zhang, Ruize Sun, Ruizhe Pan, Runji Wang, Runqian Chen, Runxin Xu, Ruohong Tian, Ruomeng Shen, Ruoyu Zhang, Ryan X., S.H. Liu, Shanghao Lu, Shangyan Zhou, Shanhuang Chen, Shaofei Cai, Shaoheng Nie, Shaoyuan Chen, Shengding Hu, Shengkai Lin, Shengwen Ran, Shengyu Liu, Shengyuan Jia, Shi Bai, Shi Feng, Shicheng Xu, Shichun Liu, Shiqiang Hu*, Shirong Ma, Shiyu Wang, Shiyuan Feng, Shufan Gong, Shuhan Lin, Shuiping Yu, Shunfeng Zhou, Shuo Yang, Shuomeng Wang, Shuting Guo, Shuting Pan, Shuying Yu, Sinuo Cao, Siyi Lin, Sizhe Chen, Songyang Chen, Songyang Zhou, Tao Ni, Tao Yun, Tian Jin, Tian Pei, Tian Ye, Tianle Lin, Tianran Ji*, Tianyi Cui, Tianyuan Yue, Tingting Yu, Tongrui Xiong, Wangding Zeng, Wei Liu, Wei Zhang, Weibin Xu, Weihao Zeng, Weilin Zhao, Wen Liu, Wenfeng Liang, Wenjie Pang, Wenjing Luo, Wenjing Yao*, Wenjun Gao, Wenkai Shao, Wenkai Yang, Wenli Zhang, Wenlu Wang, Wenlve Huang, Wenqian Yan, Wentao Zhang, Xi Gao, Xiang He, Xiang Li, Xiangli Li, Xiangwen Wang, Xiangying Zhang, Xiankui Wei, Xiao Bi, Xiaodong Liu, Xiaohan Wang, Xiaojian Qu, Xiaokang Chen, Xiaokang Zhang, Xiaotao Nie, Xiaoyao Zou, Xiaoyuan Li, Xicheng Guo, Xieting Chu, Xin Cheng, Xin Liu, Xin Xie, Xinbo Xu, Xingchao Liu, Xingchen Liu, Xingkai Yu, Xingyou Li, Xintong Yao, Xinyang Chen, Xinyong Jiang, Xinyu Yang, Xinyu Yang, Xu Chen, Xuanyu Wang, Xubei Zhong, Xuecheng Su, Xuejie Liu, Xuheng Lin, Xujie Fan, Xuncheng Zhao, Xuwei Fu, Y.C. Yan, Y.H. Jiang, Y.T. Wu*, Y.W. M., Y.Z. Wang, Yafei Gao, Yang Yang, Yang Zhang, Yanru Ma, Yanwen Huang, Yao Li, Yao Li, Yao Meng, Yao Zhao, Yaofeng Sun, Yaohui Wang, Yaoyang Ye, Yehang Yin, Yexinrui Wu, Yi Qian, Yi Tao, Yi Yu, Yichao Zhang, Yichen Jiang, Yicheng Wang, Yifan Ding, Yifan Shi, Yifeng Peng, Yifeng Zhai, Yijia Wu, Yiliang Xiong, Yilun Wang, Ying He, Ying Zhou*, Yingjia Luo, Yinmin Zhong, Yiping Wang, Yisong Wang, Yixiang Zhang, Yixiao Chen, Yixuan Tan, Yixuan Wei, Yiyang Ma, Yiyao Yang, Yiyuan Liu, Yizai Cai, Yizhen Wei, Yizhi Wang, Yonglun Yang, Yongqi Zhuo, Yongqiang Guo, Yongtong Wu, Yu Wu, Yu Zhang, Yuan Bian, Yuan Cheng, Yuan Ou, Yuan Sun, Yuanfan Xu, Yuanhang Sun, Yuanhao Li, Yuchen Liu, Yuchen Yao, Yudong Han, Yuduan Wang, Yuhan Wu, Yuhao Meng, Yuheng Zou, YuKun Li, Yunchuan Wang, Yunfan Xiao, Yunfan Xiong, Yupeng Chen, Yuqian Cao, Yuqian Wang, Yuqing Chen, Yushun Zhang, Yutong Lin, Yuwei Xiao, Yuxian Gu, Yuxiang Chen, Yuxiang Huang, Yuxiang Luo, Yuxiang You, Yuxin Chen, Yuxin Xiang, Yuxuan Liu, Yuxuan Zhou, Yuyang Zhou, Yuzhe Guo, Yuzhen Huang, Yuzhuo Bai, Z.Y. Z., Zanlin Ni, Zehao Wang, Zehua Zhao, Zehui Ren, Zejun Zhao, Zhangli Sha, Zhanying Wang, Zhaochen Zhang, Zhaoshuai Du, Zhe Fu, Zhean Xu, Zhenda Xie, Zheng Liu, Zhengyan Zhang, Zhenhua Dong, Zhewen Hao, Zhibang Wang, Zhibin Gou, Zhicheng Ma, Zhihao Li, Zhihong Shao, Zhihuan Huang, Zhijie Li, Zhirui Lu, Zhixian Huang, Zhixuan Chen, Zhixuan Chen, Zhixuan Pan, Zhiyu Wu, Zhizhou Ren, Zhu He, Zhuoshu Li, Zhuping Zhang, Zian Xu, Zihao Wang, Zihui Gu, Zijia Zhu, Zili Zhang, Zilin Li, Zilong Hou, Zilong Lyu, Ziqiao Wang, Ziwei Xie, Ziya Zhang, Ziyi Gao, Zizheng Pan, Zonglin Li, Zongqing Yao, Zui Chen, Zuofan Wu

> **译**：研究与工程：Anyi Xu, B. Li, Bangcai Lin, Bing Xue, BingCheng Xian, Bingzheng Xu, Bochao Wu, Bowei Zhang, Boyi Deng, C.C. Yu, Chao Jin, Chaofan Lin, Chen Dong, Chenbing Wang, Chenfan Feng, Chengda Lu*, Chenggang Zhao, Chengqi Deng, Chengyuan Zhang, Chenhao Xu, Chenqi Zhao, Chenze Shao, Chuhao Wang, Chuqi Zhang, Damai Dai, Dejian Yang, Deli Chen, Di Huang, Di Wu, Donghao Li, Erhang Li, Eric Fu, F. Zhou, Fangwei Zhou, Fangyun Lin, Fangzhou Yuan, Feiyu Xia, Fucong Dai, Guangbo Hao, Guanglin Li, Guanting Chen*, Guoai Cao, Guofan Fan, Guolai Meng, Guowei Li, Haichuan Zhang, Haiyang Ma, Haiyang Shen, Han Li, Han Yu, Han Zhang, Hangyuan Deng, Hanwei Xu, Hanxiang Xu, Hanxun Zhong, Hao Guo, Hao Jiang, Hao Li, Hao Qin, Haodong Wen, Haofen Liang, Haofeng Huang, Haohua Liu, Haoling Zhang, Haoming Luo, Haoran Yang, Haotian Xu*, Haotian Yuan, Haoting Huang, Haowen Luo, Haoyang Cai, Haoyu Chen, Haozhe Ji, Hengran Zhang, Hengrui Wang, Hengxu Wu, Honghui Ding, Hongxuan Tang, Huadong Wang, Huanqi Cao, Huazuo Gao, Hui Qu, Hui Zeng, J. Yang, J.H. Jin, J.H. Zhang, J.X. Zou, Jia Yu, Jiahui Zhou, Jiajun Chen, Jialiang Huang, Jialin Zhao, Jiamin Tang, Jian Zhou, Jianan Tong, Jianwen Li, Jiaqi Zhu, Jiarui Wang, Jiasheng Ye, Jiashi Li, Jiaxin Xu, Jiaying Ding, Jibai Lu, Jiewen Hu, Jin Yan, Jincheng Zhai, Jingchang Chen, Jingcheng Hu, Jingli Zhou, Jingsheng Xu, Jingting Xiang, Jingyan Yun, Jingyang Yuan, Jingyuan Cheng, Jinhua Zhu, Jinpeng Wang, Jinyi Chen, Jinyi Hu, Jiping Yu, Jueliang Guo, Junbo Pei, Junbo Sun, Junguang Jiang, Junjie Qiu, Junkang Zhou, Junqi Liu, Junren Li, Junxian Li, Junxiao Song, Junyi Guo, Kai Dong, Kaifeng Chen, Kaige Gao, Kang Guan, Kangdong Yuan, Ke Hong, Ke Xu, Kefan Zhao, Kexin Ji, Kexin Zhang, Kexing Zhou, Kuai Yu, Lan Zhang, Lean Wang, Lecong Zhang, Lei Wang, Letian Gao, Liang Zhao, Liansheng Xu, Lihua Guo, Lingxiao Luo, Lingyue Fu, Litao Deng, Litong Wang, Liyue Zhang, Longhao Chen, Lu Chen, Luotian Huang, Luyao Ma, Luyao Wang, M.S. Di, Max Mei, Menghao Ye, Miao Cui, Mingchuan Zhang, Minghua Zhang*, Minghui Tang, Mingjing Zhang, Mingqi Wei, Mingshu Chen, Mingxing Liu, Mingxu Zhou, Mingyu Xu, Mingyu Yang, Mingze Wang, Muyang Chen, Ni Shentu, Ning Wang, Niufang Ning, Panpan Huang, Peixin Cong, Peiyi Wang, Peiyuan Xin, Pengfei Ren, Pengfei Yan, Pengle Zhang, Qi Kang, Qi Tang, Qiancheng Wang, Qiang Li, Qihao Zhu, Qingyang Li, Qinyu Chen, Qiushi Du, Qizhou Guo, Rongxian Xu, Rui Ding, Rui Hu, Rui Tian, Rui Yu, Ruidong Zhu, Ruifan Xu, Ruihan Yang, Ruihang Xia, Ruijie Lu, Ruilin Geng, Ruipeng Hong, Ruiqi Ge, Ruisong Zhang, Ruize Sun, Ruizhe Pan, Runji Wang, Runqian Chen, Runxin Xu, Ruohong Tian, Ruomeng Shen, Ruoyu Zhang, Ryan X., S.H. Liu, Shanghao Lu, Shangyan Zhou, Shanhuang Chen, Shaofei Cai, Shaoheng Nie, Shaoyuan Chen, Shengding Hu, Shengkai Lin, Shengwen Ran, Shengyu Liu, Shengyuan Jia, Shi Bai, Shi Feng, Shicheng Xu, Shichun Liu, Shiqiang Hu*, Shirong Ma, Shiyu Wang, Shiyuan Feng, Shufan Gong, Shuhan Lin, Shuiping Yu, Shunfeng Zhou, Shuo Yang, Shuomeng Wang, Shuting Guo, Shuting Pan, Shuying Yu, Sinuo Cao, Siyi Lin, Sizhe Chen, Songyang Chen, Songyang Zhou, Tao Ni, Tao Yun, Tian Jin, Tian Pei, Tian Ye, Tianle Lin, Tianran Ji*, Tianyi Cui, Tianyuan Yue, Tingting Yu, Tongrui Xiong, Wangding Zeng, Wei Liu, Wei Zhang, Weibin Xu, Weihao Zeng, Weilin Zhao, Wen Liu, Wenfeng Liang, Wenjie Pang, Wenjing Luo, Wenjing Yao*, Wenjun Gao, Wenkai Shao, Wenkai Yang, Wenli Zhang, Wenlu Wang, Wenlve Huang, Wenqian Yan, Wentao Zhang, Xi Gao, Xiang He, Xiang Li, Xiangli Li, Xiangwen Wang, Xiangying Zhang, Xiankui Wei, Xiao Bi, Xiaodong Liu, Xiaohan Wang, Xiaojian Qu, Xiaokang Chen, Xiaokang Zhang, Xiaotao Nie, Xiaoyao Zou, Xiaoyuan Li, Xicheng Guo, Xieting Chu, Xin Cheng, Xin Liu, Xin Xie, Xinbo Xu, Xingchao Liu, Xingchen Liu, Xingkai Yu, Xingyou Li, Xintong Yao, Xinyang Chen, Xinyong Jiang, Xinyu Yang, Xinyu Yang, Xu Chen, Xuanyu Wang, Xubei Zhong, Xuecheng Su, Xuejie Liu, Xuheng Lin, Xujie Fan, Xuncheng Zhao, Xuwei Fu, Y.C. Yan, Y.H. Jiang, Y.T. Wu*, Y.W. M., Y.Z. Wang, Yafei Gao, Yang Yang, Yang Zhang, Yanru Ma, Yanwen Huang, Yao Li, Yao Li, Yao Meng, Yao Zhao, Yaofeng Sun, Yaohui Wang, Yaoyang Ye, Yehang Yin, Yexinrui Wu, Yi Qian, Yi Tao, Yi Yu, Yichao Zhang, Yichen Jiang, Yicheng Wang, Yifan Ding, Yifan Shi, Yifeng Peng, Yifeng Zhai, Yijia Wu, Yiliang Xiong, Yilun Wang, Ying He, Ying Zhou*, Yingjia Luo, Yinmin Zhong, Yiping Wang, Yisong Wang, Yixiang Zhang, Yixiao Chen, Yixuan Tan, Yixuan Wei, Yiyang Ma, Yiyao Yang, Yiyuan Liu, Yizai Cai, Yizhen Wei, Yizhi Wang, Yonglun Yang, Yongqi Zhuo, Yongqiang Guo, Yongtong Wu, Yu Wu, Yu Zhang, Yuan Bian, Yuan Cheng, Yuan Ou, Yuan Sun, Yuanfan Xu, Yuanhang Sun, Yuanhao Li, Yuchen Liu, Yuchen Yao, Yudong Han, Yuduan Wang, Yuhan Wu, Yuhao Meng, Yuheng Zou, YuKun Li, Yunchuan Wang, Yunfan Xiao, Yunfan Xiong, Yupeng Chen, Yuqian Cao, Yuqian Wang, Yuqing Chen, Yushun Zhang, Yutong Lin, Yuwei Xiao, Yuxian Gu, Yuxiang Chen, Yuxiang Huang, Yuxiang Luo, Yuxiang You, Yuxin Chen, Yuxin Xiang, Yuxuan Liu, Yuxuan Zhou, Yuyang Zhou, Yuzhe Guo, Yuzhen Huang, Yuzhuo Bai, Z.Y. Z., Zanlin Ni, Zehao Wang, Zehua Zhao, Zehui Ren, Zejun Zhao, Zhangli Sha, Zhanying Wang, Zhaochen Zhang, Zhaoshuai Du, Zhe Fu, Zhean Xu, Zhenda Xie, Zheng Liu, Zhengyan Zhang, Zhenhua Dong, Zhewen Hao, Zhibang Wang, Zhibin Gou, Zhicheng Ma, Zhihao Li, Zhihong Shao, Zhihuan Huang, Zhijie Li, Zhirui Lu, Zhixian Huang, Zhixuan Chen, Zhixuan Chen, Zhixuan Pan, Zhiyu Wu, Zhizhou Ren, Zhu He, Zhuoshu Li, Zhuping Zhang, Zian Xu, Zihao Wang, Zihui Gu, Zijia Zhu, Zili Zhang, Zilin Li, Zilong Hou, Zilong Lyu, Ziqiao Wang, Ziwei Xie, Ziya Zhang, Ziyi Gao, Zizheng Pan, Zonglin Li, Zongqing Yao, Zui Chen, Zuofan Wu

Business & Compliance: Chenchen Ling, Chengyu Hou, Chong Chen, D. Li, Di Qi, Dongjie Ji, Fang Wei, Fanyi Xia, Fei Xie, Feiyi Tan, Hailong Guo, Haiyan Zhai, Hui Zhou, Huihui Tan, Huijie Li, Jia Luo, Jia Song, Jialu Cai, Jian Liang, Jiangting Zhou, Jiaqi Gao, Jiayi Shao, Jie Chen, Jieyu Yang, Jin Chen, Jingde Zhang, Jingzi Zhou, Jinqian Wang, Jinyang Liu, JinZhao Sun, Junhua Ling, Junmin Zheng, Kaicheng Yang, Ke Xu, Le Su, Leyi Xia, Liangfeng Ding, Lin Zhuo, Linwang Ma, Linyan Zhu, Liyu Cai, Luqi Yao, M.K. Zhang, Meng Li, Miao Lin, Miaojun Wang, Min Zhang, Mingming Li, Mingming Wang, Mingze Yin, Minmin Han, Nan Cao, Ning Wang, Ningxin Ma, Panpan Wang, Peihan Lin, Peng Sun, Peng Zhang, Qian Ying, Qiang Xiang, Qiao Wang, Qingmiao Mao, Qiwei Jiang, Rongli Jin, Ruyi Chen, Sha Tao, Shangmian Sun, Shaoqing Wu, Shichao Zou, Si Lei, Tianyang Zhang, Tianyu Sun, Tingting Yin, W.L. Xiao, Wei An, Wei Li, Wei Wang, Weiwei Lin, Wenqing Hou, X. Lin, Xiangfei Meng, Xianzhu Huang, Xiao Peng, Xiaoqian Li, Xiaoting Zhang, Xiaowen Sun, Xiaoxiang Wang, Xiaoyu Ye, Xinrou Zhang, Xinyu Zhang, Xue Cao, Xueyin Chen, Yanan Zhou, Yanhong Xu, Yao Xia, Yao Xu, Yi Shao, Yihong Zhang, Yiling Ma, Ying Tang, Yining Lou, Yiru Chen, Yishi Piao, Yixuan Chen, Yong Xiong, Yuchen Xuan, Yuehan Yang, Yuer Xu, Yukun Zha, Yunxian Ma, Yuping Lin, Yuting Yan, Yutong Xie, Yuwen Sheng, Yuxuan Zhu, Zekai Zhang, Zhe Ju, Zhenzhen Lin, Zheren Gao, Zheyang Sun, Zhigang Yan, Zhongyu Wu, Zi Wang, Zihua Qu, Ziling Yan, Ziyi Wan

> **译**：商务与合规：Chenchen Ling, Chengyu Hou, Chong Chen, D. Li, Di Qi, Dongjie Ji, Fang Wei, Fanyi Xia, Fei Xie, Feiyi Tan, Hailong Guo, Haiyan Zhai, Hui Zhou, Huihui Tan, Huijie Li, Jia Luo, Jia Song, Jialu Cai, Jian Liang, Jiangting Zhou, Jiaqi Gao, Jiayi Shao, Jie Chen, Jieyu Yang, Jin Chen, Jingde Zhang, Jingzi Zhou, Jinqian Wang, Jinyang Liu, JinZhao Sun, Junhua Ling, Junmin Zheng, Kaicheng Yang, Ke Xu, Le Su, Leyi Xia, Liangfeng Ding, Lin Zhuo, Linwang Ma, Linyan Zhu, Liyu Cai, Luqi Yao, M.K. Zhang, Meng Li, Miao Lin, Miaojun Wang, Min Zhang, Mingming Li, Mingming Wang, Mingze Yin, Minmin Han, Nan Cao, Ning Wang, Ningxin Ma, Panpan Wang, Peihan Lin, Peng Sun, Peng Zhang, Qian Ying, Qiang Xiang, Qiao Wang, Qingmiao Mao, Qiwei Jiang, Rongli Jin, Ruyi Chen, Sha Tao, Shangmian Sun, Shaoqing Wu, Shichao Zou, Si Lei, Tianyang Zhang, Tianyu Sun, Tingting Yin, W.L. Xiao, Wei An, Wei Li, Wei Wang, Weiwei Lin, Wenqing Hou, X. Lin, Xiangfei Meng, Xianzhu Huang, Xiao Peng, Xiaoqian Li, Xiaoting Zhang, Xiaowen Sun, Xiaoxiang Wang, Xiaoyu Ye, Xinrou Zhang, Xinyu Zhang, Xue Cao, Xueyin Chen, Yanan Zhou, Yanhong Xu, Yao Xia, Yao Xu, Yi Shao, Yihong Zhang, Yiling Ma, Ying Tang, Yining Lou, Yiru Chen, Yishi Piao, Yixuan Chen, Yong Xiong, Yuchen Xuan, Yuehan Yang, Yuer Xu, Yukun Zha, Yunxian Ma, Yuping Lin, Yuting Yan, Yutong Xie, Yuwen Sheng, Yuxuan Zhu, Zekai Zhang, Zhe Ju, Zhenzhen Lin, Zheren Gao, Zheyang Sun, Zhigang Yan, Zhongyu Wu, Zi Wang, Zihua Qu, Ziling Yan, Ziyi Wan

## Appendix B Evaluation Details

### B.1 Scaffold Configurations

Table 5: Performance across Claude Code versions at Max reasoning effort.

> **译**：表 5：Claude Code 各版本在最大推理强度（Max reasoning effort）下的性能表现。

Benchmark (Metric)v2.1.105v2.1.238v2.1.251v2.1.259AverageDeepSWE v1.1 (Resolved)68.468.769.868.668.9Terminal-Bench v2.1 (Pass@1)87.388.488.087.687.8

> **译**：基准测试（指标） v2.1.105 v2.1.238 v2.1.251 v2.1.259 平均值 DeepSWE v1.1（已解决） 68.4 68.7 69.8 68.6 68.9 Terminal-Bench v2.1（Pass@1） 87.3 88.4 88.0 87.6 87.8

Note. Average is computed from the unrounded Pass@1 scores of the four versions.

> **译**：注：平均值根据四个版本未经四舍五入的 Pass@1 分数计算得出。

All scaffolds run in Linux task containers using the shared evaluation settings in Table 4. Each run starts from the benchmark task description and uses the prompts, task templates, and tool definitions supplied by the scaffold’s runtime or evaluation integration. We add no experimental system prompt.

> **译**：所有脚手架（scaffold）均在 Linux 任务容器中运行，并使用表 4 中共享的评估设置。每次运行均从基准测试任务描述开始，并使用该脚手架的运行时或评估集成所提供的提示词、任务模板和工具定义。我们未添加任何实验性系统提示词。

- •

Claude Code (v2.1.105, v2.1.238, v2.1.251, v2.1.259). We use the Claude Agent SDK with each version’s native tool interface. Table 4 reports v2.1.251; Table 5 compares all four versions.

> **译**：Claude Code（v2.1.105、v2.1.238、v2.1.251、v2.1.259）。我们使用 Claude Agent SDK 结合各版本的原生工具接口。表 4 报告了 v2.1.251 的结果；表 5 对比了全部四个版本。

- •

Codex (v0.147.0). We use standard app-server mode with adapted tool schemas.

> **译**：Codex（v0.147.0）。我们使用标准的应用服务器（app-server）模式，并适配了相应的工具架构。

- •

OpenCode (v1.18.15). We use the build agent with shell and file tools, and native task delegation.

> **译**：OpenCode（v1.18.15）。我们使用具备 shell 和文件工具以及原生任务委派功能的构建智能体（build agent）。

- •

Pi (v0.84.2). We use RPC mode with file and shell tools plus a search extension exposing search, open_page, and find_in_page.

> **译**：Pi（v0.84.2）。我们使用 RPC 模式，配备文件与 shell 工具，以及一个提供搜索、open_page 和 find_in_page 功能的搜索扩展。

- •

mini-SWE. We use the mini_swe_v2 port111mini-swe-agent, commit 04d809ceab9d. with a single bash tool, requiring a tool call each turn and a submission marker to finish.

> **译**：mini-SWE。我们使用 mini_swe_v2 port111mini-swe-agent（提交版本 04d809ceab9d），配备单个 bash 工具，要求每轮进行一次工具调用，并以提交标记（submission marker）结束。

- •

DeepSeek Harness (DSH). We use Minimal with a single bash tool; Standard with the full sdk profile and 26 initial function tools, including web search and fetch; and PTC with run_code for TypeScript programs using 24 underlying tools. Standard and PTC use v0.1.1+custom.202609011522.

> **译**：DeepSeek Harness（DSH）。我们使用 Minimal 配置（配备单个 bash 工具）；Standard 配置（采用完整的 SDK 配置档案及 26 个初始函数工具，包含网络搜索与获取）；以及 PTC 配置（通过 run_code 针对 TypeScript 程序使用 24 个底层工具）。Standard 和 PTC 使用 v0.1.1+custom.202609011522 版本。

### B.2 Reasoning Efforts across Scaffolds

Across all six panels in Figure 11, raising the reasoning-effort setting lengthens the trajectories: mean output tokens per trajectory grow monotonically with effort in every scaffold–benchmark pair. Pass@1 tracks this growth only loosely. It improves overall, but the response is not monotone, with plateaus and dips at intermediate settings in most panels. The three scaffolds are also calibrated differently: on DeepSWE v1.1, Claude Code is the flattest curve and spends comparatively few extra tokens, whereas DeepSeek Harness (Minimal) starts lowest and gains the most at the largest token cost, with mini-SWE in between. On Terminal-Bench v2.1 the three scaffolds are compressed into a narrow band, and the ordering at maximum effort favours DeepSeek Harness (Minimal), followed by mini-SWE and Claude Code: scaffold choice matters at least as much as the effort tier once the task is nearly saturated.

> **译**：在图 11 的所有六个子图中，提高推理努力程度设置会拉长轨迹：在每个“智能体骨架（scaffold）-基准测试”对中，每条轨迹的平均输出 Token 数随努力程度的增加而单调增长。Pass@1 与这种增长仅呈松散的追踪关系。它总体上有所提升，但响应并非单调的，在多数子图的中等设置下会出现平台期和下降。这三个骨架的校准方式也有所不同：在 DeepSWE v1.1 上，Claude Code 的曲线最平缓且消耗的额外 Token 相对较少，而 DeepSeek Harness (Minimal) 起点最低且在最大 Token 成本下获得提升最多，mini-SWE 则居中。在 Terminal-Bench v2.1 上，三个骨架被压缩在一个狭窄的区间内，在最大努力程度下的表现排序为 DeepSeek Harness (Minimal) 居首，其次是 mini-SWE 和 Claude Code：一旦任务趋于饱和，骨架的选择至少与努力程度级别同等重要。

Figure 11: Reasoning effort drives trajectory length consistently but correlates only weakly with accuracy across coding scaffolds. Each panel plots Pass@1 (%, solid, left axis) and mean output tokens per trajectory (k, dashed, right axis) against the reasoning-effort setting, for DeepSWE v1.1 (top row) and Terminal-Bench v2.1 (bottom row) under three agent scaffolds: Claude Code, DeepSeek Harness (Minimal) and mini-SWE. All panels come from the same checkpoint.

> **译**：图 11：在各种代码智能体骨架中，推理努力程度一致地驱动了轨迹长度，但与准确率仅存在较弱的相关性。每个子图绘制了针对 DeepSWE v1.1（第一行）和 Terminal-Bench v2.1（第二行）在三种智能体骨架（Claude Code、DeepSeek Harness (Minimal) 和 mini-SWE）下，Pass@1（%，实线，左轴）和每条轨迹平均输出 Token 数（k，虚线，右轴）随推理努力程度设置的变化曲线。所有子图均来自同一检查点。

### B.3 Detailed Results of Reasoning Benchmarks across Reasoning Efforts

Figure 12 shows that the reasoning-effort setting gives smooth, well-behaved control over both output length and accuracy, consistently across all eight benchmarks, which span competition mathematics, science QA, open-domain knowledge and code. On the length side, raising the effort from 25 to 100 scales the average response predictably on every benchmark – a uniform 2.02.0–3.1×3.1\times increase, from 4.6k to 11.4k tokens per response on AIME 2026 and from 29.1k to 86.1k on MathArena Apex 2025 – with no runaway growth or anomalies, so the compute cost of any tier can be estimated in advance. Accuracy follows the same smooth trajectory and responds in the right direction on every benchmark, with no benchmark ever degrading as the effort increases: MathArena Apex 2025 gains +40.3+40.3 points (25.3%→\to65.6%) and Apex 2025 Shortlist +11.5+11.5, while even the already-saturated benchmarks remain stable (GPQA Diamond +1.3+1.3, LiveCodeBench +2.6+2.6), and AIME 2026 reaches a full 100%. The model thus exposes a single, reliable knob that moves the cost–accuracy operating point in a controlled and predictable way, allowing each deployment to select the effort tier that matches its latency and compute budget without sacrificing accuracy.

> **译**：图 12 显示，推理努力程度设置对输出长度和准确率均提供了平滑、表现良好的控制，这一特性在涵盖竞赛数学、科学问答、开放域知识和代码的所有八个基准测试中表现一致。在长度方面，将努力程度从 25 提高到 100，在每个基准测试中都以可预测的方式缩放了平均响应——在 AIME 2026 上实现统一的 2.0–3.1 倍增长（从每个响应 4.6k 增加到 11.4k Token），在 MathArena Apex 2025 上从 29.1k 增加到 86.1k——且没有出现失控增长或异常，因此可以提前估算任何级别的计算成本。准确率遵循相同的平滑轨迹，并在每个基准测试中都朝着正确的方向响应，没有任何基准测试的准确率会随着努力程度的增加而下降：MathArena Apex 2025 提升了 +40.3 个百分点（25.3%→65.6%），Apex 2025 入围名单（Shortlist）提升了 +11.5，而即使是已经饱和的基准测试也保持稳定（GPQA Diamond +1.3，LiveCodeBench +2.6），AIME 2026 则达到了满分 100%。因此，该模型提供了一个单一、可靠的旋钮，能够以受控且可预测的方式移动成本-准确率工作点，使每个部署都能在不牺牲准确性的前提下，选择与其延迟和计算预算相匹配的努力程度级别。

Figure 12: Performance and output length as a function of reasoning effort on eight reasoning-intensive benchmarks. Each panel plots Pass@1 (solid, left axis) and mean output tokens per response (dashed, right axis) as the reasoning-effort value is varied from 25 to 100.

> **译**：图 12：在八个重推理基准测试中，性能和输出长度随推理努力程度的变化关系。每个子图绘制了当推理努力程度从 25 变化到 100 时，Pass@1（实线，左轴）和每个响应平均输出 Token 数（虚线，右轴）的变化情况。

## Appendix C Exponential Token Penalty in Reasoning Effort Control

The scalar effort variable provides a deployment-time control over the cost–quality trade-off without imposing a hard token budget. During reinforcement learning, lower effort levels apply a stronger token penalty, whereas higher effort levels permit more computation. This section gives a simplified motivation for the exponential penalty schedule.

> **译**：标量努力变量在部署时提供了对成本-质量权衡的控制，而无需强制设定硬性的 Token 预算。在强化学习期间，较低的努力程度应用更强的 Token 惩罚，而较高的努力程度则允许更多的计算。本节为指数惩罚调度给出了简化的动机说明。

For a trajectory with ℓ\ell reasoning tokens generated at effort level bb, the length deduction is

> **译**：对于在努力程度级别 \(b\) 下生成的包含 \(\ell\) 个推理 Token 的轨迹，长度扣除项为

 |  | rlen​(ℓ,b)=−min⁡{Cmax,k⁡(b)​ℓLnorm},r^{\mathrm{len}}(\ell,b)=-\min\left\{C_{\max},k(b)\frac{\ell}{L_{\mathrm{norm}}}\right\}, |  | (11)

where LnormL_{\mathrm{norm}} is a reference length and CmaxC_{\max} caps the deduction. The effort-dependent token-penalty coefficient is

> **译**：其中 \(L_{\mathrm{norm}}\) 是参考长度，\(C_{\max}\) 用于限制扣除上限。与努力程度相关的 Token 惩罚系数为

 |  | k⁡(b)=k0​exp⁡(−b−bminτ),k(b)=k_{0}\exp\left(-\frac{b-b_{\min}}{\tau}\right), |  | (12)

where k0k_{0} is the penalty coefficient at the lowest effort level bminb_{\min} and τ\tau controls the rate of penalty decay.

> **译**：其中 \(k_{0}\) 是最低努力程度级别 \(b_{\min}\) 下的惩罚系数，\(\tau\) 控制惩罚衰减的速率。

To motivate this choice, consider a fixed problem xx. Let px​(ℓ)p_{x}(\ell) denote its probability of being solved after ℓ\ell reasoning tokens. In the uncapped region, define the preferred reasoning length ℓx∗​(b)\ell_{x}^{*}(b) by

> **译**：为了解释这一选择的动机，考虑一个固定的问题 \(x\)。设 \(p_{x}(\ell)\) 表示其在生成 \(\ell\) 个推理 Token 后被解决的概率。在无上限区域内，通过下式定义偏好的推理长度 \(\ell_{x}^{*}(b)\)：

 |  | ℓx∗​(b)∈arg⁡maxℓ⩾0​[px​(ℓ)−k⁡(b)​ℓLnorm].\ell_{x}^{*}(b)\in\arg\max_{\ell\geqslant 0}\left[p_{x}(\ell)-k(b)\frac{\ell}{L_{\mathrm{norm}}}\right]. |  | (13)

For an interior optimum, the first-order condition is

> **译**：对于内部最优解，一阶条件为

 |  | px′​(ℓx∗​(b))=k⁡(b)Lnorm,p_{x}^{\prime}\!\left(\ell_{x}^{*}(b)\right)=\frac{k(b)}{L_{\mathrm{norm}}}, |  | (14)

where px′​(ℓ)=d​px​(ℓ)/d​ℓp_{x}^{\prime}(\ell)=dp_{x}(\ell)/d\ell is the marginal improvement in solve probability from additional reasoning.

> **译**：其中 \(p_{x}^{\prime}(\ell)=dp_{x}(\ell)/d\ell\) 是通过额外推理获得的解题概率的边际提升。

We assume that this marginal benefit decays approximately exponentially over the relevant operating range:

> **译**：我们假设这一边际收益在相关工作范围内呈近似指数衰减：

 |  | px′​(ℓ)≈ax​exp⁡(−ℓsx),p_{x}^{\prime}(\ell)\approx a_{x}\exp\left(-\frac{\ell}{s_{x}}\right), |  | (15)

where ax>0a_{x}>0 is an instance-dependent scale and sx>0s_{x}>0 determines the decay rate. Substituting Eqs. (12) and (15) into Eq. (14) gives

> **译**：其中 \(a_{x}>0\) 是依赖于实例的尺度，\(s_{x}>0\) 决定了衰减速率。将式 (12) 和式 (15) 代入式 (14) 可得

 |  | ℓx∗​(b)≈Cx−sx​log⁡k0+sxτ​(b−bmin),\ell_{x}^{*}(b)\approx C_{x}-s_{x}\log k_{0}+\frac{s_{x}}{\tau}(b-b_{\min}), |  | (16)

where Cx=sx​log⁡(ax​Lnorm)C_{x}=s_{x}\log(a_{x}L_{\mathrm{norm}}) is independent of bb. Thus, the exponential penalty schedule produces a simple first-order affine trend between the requested effort and the preferred reasoning length under this local model.

> **译**：其中 \(C_{x}=s_{x}\log(a_{x}L_{\mathrm{norm}})\) 与 \(b\) 无关。因此，在该局部模型下，指数惩罚调度在请求的努力程度与偏好的推理长度之间产生了一种简单的一阶仿射趋势。

For two effort levels b2>b1b_{2}>b_{1}, the corresponding predicted length difference is

> **译**：对于两个努力程度级别 \(b_{2}>b_{1}\)，相应的预测长度差为

 |  | ℓx∗​(b2)−ℓx∗​(b1)≈sxτ​(b2−b1).\ell_{x}^{*}(b_{2})-\ell_{x}^{*}(b_{1})\approx\frac{s_{x}}{\tau}(b_{2}-b_{1}). |  | (17)

Consequently, k0k_{0} mainly controls the overall pressure toward shorter reasoning, while τ\tau controls the predicted sensitivity to effort.

> **译**：因此，\(k_{0}\) 主要控制对较短推理的整体偏好压力，而 \(\tau\) 控制对努力程度的预测敏感性。

This derivation is a local reward-level approximation, not a claim that measured average lengths must be linear or pointwise monotonic. Realized behavior may deviate because the effort instruction can directly change the reasoning strategy, generation is stochastic, agent trajectories contain different numbers of turns, and subgroup reward normalization changes optimization strength. The analysis also assumes an interior solution for which the penalty cap is inactive. Once the cap is reached, the marginal token penalty becomes zero and the capped region must be considered separately.

> **译**：这一推导是局部的奖励级别近似，并不意味着测得的平均长度必须是线性的或逐点单调的。实际表现可能会有所偏离，因为努力程度指令可以直接改变推理策略，生成过程具有随机性，智能体轨迹包含不同的轮数，并且子群奖励归一化改变了优化强度。该分析还假设惩罚上限处于非活动状态的内部解。一旦达到上限，边际 Token 惩罚将变为零，必须单独考虑有上限的区域。
